const ACTIVITES = {
  /* a rotor with twelve places, seen from above: the student touches the places. Each tube of 15 g pulls the rotor outward with 222 N; the sum is an arrow. The arrow keys and the space bar do the same */
  equilibre(root) {
    const n = (q, d = 0) => Dc.nb(q, d), P = i => i * Math.PI / 6, F1 = 222, somme = S => [S.T.reduce((a, i) => a + Math.cos(P(i)), 0), S.T.reduce((a, i) => a + Math.sin(P(i)), 0)], G = d => d.v ? [0, 1.95, 3.1] : [-4.6, 0, 3.7];
    const S = Dc.sim(root, {
      cadre: [22, 10], tel: [10.6, 12.6], nom: ['Un rotor à douze places, vu d’en haut. Touche une place pour y mettre un tube.', 'A rotor with twelve places, seen from above. Tap a place to put a tube in it.'],
      boutons: { marche: [['Démarrer', 'Start'], S => { if (!S.T.length) return dire(S); S.k = 0; S.fini = 0; S.go = 1; S.zero(true); dire(S); }], vide: [['Tout enlever', 'Remove all'], S => { S.T = []; arret(S); dire(S); }] },
      etat: { T: [0], k: 0, go: 0, fini: 0, sel: -1, bons: [] }, langue: S => dire(S),
      tic: (S, dt) => { if (!S.go) return; S.k += Math.min(dt, .05); const [a, b] = somme(S), R = Math.hypot(a, b); if (R > .01 ? S.k > 2.2 : S.k > 4) { S.go = 0; S.marche = false; S.fini = R > .01 ? 2 : 1; if (R <= .01 && !S.bons.includes(S.T.length)) S.bons.push(S.T.length); dire(S); } },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, [x, y, R] = G(d), [a, c] = somme(S), M = Math.hypot(a, c), w = S.go ? Math.min(1, S.k / .8) : 0, ph = S.go || S.fini === 2 ? 9 * S.k * Math.min(1, S.k / .8) * .6 : 0, sh = S.go && M > .01 ? Math.min(.3, .10 + .06 * M) * w : 0; D.plaque(0, 0, 2 * b.r + 1, b.h - b.b + 1, '#eaf1fa', 1, 0);
        const X = x + sh * Math.cos(ph * 3), Y = y + sh * Math.sin(ph * 3); if (!S.go && S.sel >= 0) D.ring(X + R * .64 * Math.cos(P(S.sel)), Y + R * .64 * Math.sin(P(S.sel)), R * .30, 1, '#e86400', .09); CE.rotor(X, Y, R, ph, S.T, { k: S.fini === 1 ? 1 : S.go && M < .01 ? S.k / 4 : .02 });
        for (const i of S.T) Dc.vec(X + R * .96 * Math.cos(P(i) + ph), Y + R * .96 * Math.sin(P(i) + ph), R * .24 * Math.cos(P(i) + ph), R * .24 * Math.sin(P(i) + ph), Dc.C.Fa, { w: .16 });
        if (M > .01) Dc.vec(X, Y, R * .42 * a * Math.cos(ph) - R * .42 * c * Math.sin(ph), R * .42 * a * Math.sin(ph) + R * .42 * c * Math.cos(ph), Dc.C.F, { w: .24 });
        const [tx, ty, z] = v ? [0, -2.7, .5] : [5.6, 2.9, .6]; big_(S.T.length + ' ' + (S.T.length > 1 ? 'tubes' : 'tube'), v ? -3.2 : tx, ty, z * 1.25, '#23293c'); big_(Dc.tr('somme des forces', 'sum of the forces'), v ? 1.7 : tx, v ? ty + .1 : ty - 1.25, z * .82, '#59607a'); big_(M < .01 ? '0 N' : n(Math.round(M * F1)) + ' N', v ? 1.7 : tx, v ? ty - .75 : ty - 2.2, z * 1.7, M < .01 ? '#12884f' : '#d8322a');
        const B = [2, 3, 4, 5, 6, 7], u = v ? 1.45 : 1.5, bx = v ? 0 : tx, by = v ? -5.45 : -3.0; big_(Dc.tr('placements équilibrés trouvés', 'balanced arrangements found'), bx, by + (v ? .78 : 1.0), z * .76, '#59607a'); B.forEach((q, i) => { const px = bx + (i - 2.5) * u, ok = S.bons.includes(q); D.ball_([px, by], v ? .46 : .54, ok ? '#12884f' : '#ffffff', 1); D.ring(px, by, v ? .46 : .54, 1, ok ? '#12884f' : '#aeb7c6', .06); big_(String(q), px, by, v ? .5 : .56, ok ? '#ffffff' : '#59607a'); });
      }
    });
    function big_(s, x, y, z, c) { D.big(s, x, y, z, 1, { c, w: 800, note: false }); }
    function arret(S) { S.go = 0; S.fini = 0; S.k = 0; S.marche = false; }
    function bascule(i) { arret(S); S.T = S.T.includes(i) ? S.T.filter(q => q !== i) : [...S.T, i].sort((a, b) => a - b); dire(S); S.peindre(); }
    const c = root.querySelector('canvas'); c.tabIndex = 0; c.style.cursor = 'pointer';
    c.addEventListener('click', e => { const r = c.getBoundingClientRect(), d = S.d, b = d.bords, X = b.l + (e.clientX - r.left) / r.width * (b.r - b.l), Y = b.h - (e.clientY - r.top) / r.height * (b.h - b.b), [x, y, R] = G(d), l = Math.hypot(X - x, Y - y); if (l < R * .22 || l > R * 1.25) return; S.sel = -1; bascule(((Math.round(Math.atan2(Y - y, X - x) / (Math.PI / 6)) % 12) + 12) % 12); });
    c.addEventListener('keydown', e => { const q = { ArrowRight: -1, ArrowDown: -1, ArrowLeft: 1, ArrowUp: 1 }[e.key]; if (q) { e.preventDefault(); S.sel = S.sel < 0 ? 0 : (S.sel + q + 12) % 12; S.peindre(); } else if ((e.key === ' ' || e.key === 'Enter') && S.sel >= 0) { e.preventDefault(); bascule(S.sel); } });
    function dire(S) {
      const k = S.T.length, [a, b] = somme(S), M = Math.hypot(a, b) > .01, f = n(Math.round(Math.hypot(a, b) * F1));
      if (S.go) return S.dit('Le rotor accélère.', 'The rotor speeds up.');
      if (S.fini === 2) return S.dit(...(k === 1 ? ['La machine tremble et s’arrête. Un tube seul n’est jamais équilibré : ajoutes-en un en face.', 'The machine shakes and stops. A tube on its own is never balanced: add one opposite.'] : k === 11 ? ['La machine tremble. Avec onze tubes, il reste une seule place vide, comme s’il y avait un tube seul : c’est impossible à équilibrer.', 'The machine shakes. With eleven tubes, a single place is empty, as if there were one tube on its own: it cannot be balanced.'] : [`La machine tremble : l’axe est tiré avec ${f} N. La flèche rouge montre de quel côté.`, `The machine shakes: the axle is pulled with ${f} N. The red arrow shows which way.`]));
      if (S.fini === 1) return S.dit(...(k === 5 || k === 7 ? [`Réussi avec ${k} tubes! Un triangle, plus ${k === 5 ? 'une paire' : 'deux paires'} face à face : chaque groupe a une somme nulle.`, `It works with ${k} tubes! A triangle, plus ${k === 5 ? 'one pair' : 'two pairs'} facing each other: each group has a sum of zero.`] : [`Ça tourne sans trembler, avec ${k} tubes. ${S.bons.includes(5) ? 'Essaie maintenant avec 7 tubes.' : 'Essaie maintenant avec 5 tubes.'}`, `It spins without shaking, with ${k} tubes. ${S.bons.includes(5) ? 'Now try with 7 tubes.' : 'Now try with 5 tubes.'}`]));
      S.dit(...(!k ? ['Touche une place du rotor pour y mettre un tube.', 'Tap a place on the rotor to put a tube in it.'] : M ? [`Les forces ne s’annulent pas. Il reste ${f} N.`, `The forces do not cancel. ${f} N are left.`] : ['La somme est nulle. Tu peux démarrer.', 'The sum is zero. You can start.']));
    }
    dire(S);
  },
  /* a protocol in g, a radius to read, a frequency to set: too slow and the blood is not separated in ten minutes, too fast and the cells break */
  reglage(root) {
    const n = (q, d = 0) => Dc.nb(q, d), g = 9.8, f0 = S => 60 / (2 * Math.PI) * Math.sqrt(S.gg * g / (S.r / 100)), aG = (S, N) => 4 * Math.PI ** 2 * (S.r / 100) * (N / 60) ** 2 / g;
    const neuve = S => { let a, b, i = 0; do { a = [8, 9, 10, 12, 14, 16, 18][Math.floor(Math.random() * 7)]; b = [1000, 1200, 1300, 1500, 1800, 2000][Math.floor(Math.random() * 6)]; } while (a === S.r && b === S.gg && i++ < 20); S.r = a; S.gg = b; S.k = 0; S.go = 0; S.fini = 0; S.vu = 0; S.marche = false; };
    const S = Dc.sim(root, {
      cadre: [22, 10.4], tel: [10.6, 13.0], nom: ['Une centrifugeuse, son rayon et le tube de sang après dix minutes', 'A centrifuge, its radius and the tube of blood after ten minutes'],
      curseurs: { tours: { nom: ['Fréquence', 'Frequency'], min: 1000, max: 6000, pas: 10, val: 2000, texte: q => [n(q) + ' tr/min', n(q) + ' rpm'] } },
      boutons: { demarre: [['Démarrer', 'Start'], S => { S.k = 0; S.go = 1; S.fini = 0; S.N = S.tours; S.zero(true); dire(S); }], autre: [['Autre protocole', 'Another protocol'], S => { neuve(S); rep.vide(); dire(S); }] },
      etat: { r: 12, gg: 1300, k: 0, go: 0, fini: 0, N: 2000, vu: 0 }, debut: S => neuve(S), langue: S => dire(S), change: S => { if (S.go || S.fini) { S.go = 0; S.fini = 0; S.k = 0; S.marche = false; } dire(S); },
      tic: (S, dt) => { if (!S.go) return; S.k = Math.min(1, S.k + Math.min(dt, .05) / 4); if (S.k >= 1) { S.go = 0; S.marche = false; const q = aG(S, S.N) / S.gg; S.fini = q < .94 ? 2 : q > 1.06 ? 3 : 1; dire(S); } },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, G = D.g, q = aG(S, S.N) / S.gg, [x, y, R] = v ? [0, 3.0, 2.9] : [-6.3, .2, 3.9], z = v ? .46 : .56, sp = S.go || S.fini ? cl(q * S.k, 0, 1) : 0, casse = S.go || S.fini ? seg(q, 1.06, 1.9) * S.k : 0; D.plaque(0, 0, 2 * b.r + 1, b.h - b.b + 1, '#eaf1fa', 1, 0);
        const ph = S.go ? -(S.N / 700) * S.k * 9 : 0; CE.rotor(x, y, R, ph, [0, 6], { k: sp }); Dc.cote(x, y - R - (v ? .45 : .5), x + R * .92, y - R - (v ? .45 : .5), '', 1, {}); D.ligne([[x, y], [x, y - R - .6]], '#8a93a8', .05, 1, { tirets: 1 }); D.ligne([[x + R * .92, y], [x + R * .92, y - R - .6]], '#8a93a8', .05, 1, { tirets: 1 }); Dc.lab('r = ' + S.r + ' cm', x + R * .46, y - R - (v ? .45 : .5), 1, '#ffffff', z);
        const [cx, cy, cw, ch] = v ? [-1.55, -3.55, 6.7, 5.0] : [2.1, .1, 8.2, 8.6]; D.carte(cx, cy, cw, ch, 1); const t0 = cy + ch / 2; big_(Dc.tr('Protocole', 'Protocol'), cx, t0 - (v ? .62 : .95), z * 1.05, '#59607a'); big_(n(S.gg) + ' × g', cx, t0 - (v ? 1.45 : 2.2), z * 1.9, '#b84a00'); big_('10 minutes', cx, t0 - (v ? 2.15 : 3.35), z * 1.05, '#23293c'); D.ligne([[cx - cw * .4, t0 - (v ? 2.65 : 4.3)], [cx + cw * .4, t0 - (v ? 2.65 : 4.3)]], '#d5dbe6', .05, 1); big_(Dc.tr('Obtenu', 'You got'), cx, t0 - (v ? 3.1 : 5.2), z * 1.05, '#59607a'); big_(S.fini || S.vu ? n(Math.round(aG(S, S.fini ? S.N : S.tours) / 10) * 10) + ' × g' : '\u00a0?', cx, t0 - (v ? 3.95 : 6.5), z * 1.9, S.fini === 1 ? '#12884f' : S.fini ? '#d8322a' : '#23293c');
        const [tx, ty, tl, th] = v ? [3.65, -1.35, 4.9, .62] : [8.6, 4.35, 8.5, .95]; CE.tube(tx, ty, -Math.PI / 2, tl, th, { f: (p, q_, r, h) => { CE.liquide(p, q_, r, h, sp); if (casse > .01) { const l = q_ - p; D.plaque(p + l * .27, r, l * .54, 2 * h, '#d2434a', casse * .85, 0); } } });
      }
    });
    function big_(s, x, y, z, c) { D.big(s, x, y, z, 1, { c, w: 800, note: false }); }
    const rep = Dc.reponse(root, ['Fréquence à régler', 'Frequency to set'], ['tr/min', 'rpm'], () => f0(S), .02, () => { S.vu = 1; const a = S.gg * g, f = f0(S) / 60; return [`a = ${n(S.gg)} × 9,8 = ${n(a)} m/s². f = √(${n(a)} ÷ (4π² × ${n(S.r / 100, 2)})) = ${n(f, 1)} tours par seconde. × 60 : ${n(Math.round(f0(S) / 10) * 10)} tours par minute. Règle maintenant la machine, et démarre.`, `a = ${n(S.gg)} × 9.8 = ${n(a)} m/s². f = √(${n(a)} ÷ (4π² × ${n(S.r / 100, 2)})) = ${n(f, 1)} turns per second. × 60: ${n(Math.round(f0(S) / 10) * 10)} turns per minute. Now set the machine, and start.`]; }, ['Trouve d’abord a en m/s², isole f dans a = 4π²rf², puis multiplie par 60.', 'First find a in m/s², isolate f in a = 4π²rf², then multiply by 60.']);
    function dire(S) {
      if (S.go) return S.dit('Dix minutes passent, en accéléré.', 'Ten minutes go by, sped up.'); const a = n(Math.round(aG(S, S.N) / 10) * 10);
      if (S.fini === 1) return S.dit(`Trois couches bien nettes, à ${a} × g. Le protocole est respecté.`, `Three clear layers, at ${a} × g. The protocol is respected.`);
      if (S.fini === 2) return S.dit(`Seulement ${a} × g. Après dix minutes, le sang n’est pas tout à fait séparé.`, `Only ${a} × g. After ten minutes, the blood is not completely separated.`);
      if (S.fini === 3) return S.dit(`${a} × g : c’est trop. Des globules se brisent, et le plasma devient rouge.`, `${a} × g: this is too much. Some cells break, and the plasma turns red.`);
      S.dit(`Il faut ${n(S.gg)} × g, avec un rayon de ${S.r} cm. À combien de tours par minute?`, `You need ${n(S.gg)} × g, with a radius of ${S.r} cm. How many turns per minute?`);
    }
    dire(S);
  }
};
