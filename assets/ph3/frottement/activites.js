const FRfr = (v, d = 0) => v.toFixed(d).replace('.', ',').replace('-', '−'), FRen = (v, d = 0) => v.toFixed(d).replace('-', '−');
/* wood on wood, rubber on concrete, waxed wood on wet snow: [static, kinetic] */
const FRMU = [[.5, .3], [1, .7], [.14, .10]], FRINC = [[.62, .41], [.35, .22], [.74, .53], [.28, .17], [.45, .36], [.86, .58]], FRbout = 6;
/* a winch: (x, y) = its foot, a = angle of the drum. The cable arrives at the height .55 m */
function FRtreuil(x, y, z, a) {
  Dc.plume(x, y, z, {}, (g, p) => {
    p('M-.42 0 H1.0 V.12 H-.42 Z', '#4a5168'); p('M-.30 .12 L-.10 .55 H.10 L.30 .12 Z', '#6b7386'); p('M.30 .12 H.95 V.62 C.95 .66 .92 .69 .88 .69 H.37 C.33 .69 .30 .66 .30 .62 Z', ['#f3b52e', '#d1901a', .69, .12]); p('M.42 .28 H.83 M.42 .40 H.83 M.42 .52 H.83', null, '#a87112', .03);
    g.save(); g.translate(0, .42); g.rotate(a); g.fillStyle = '#3b4157'; g.beginPath(); g.arc(0, 0, .30, 0, 7); g.fill(); g.fillStyle = '#d9b27c'; g.beginPath(); g.arc(0, 0, .22, 0, 7); g.fill(); g.strokeStyle = '#b98a4e'; g.lineWidth = .018; for (const r of [.10, .14, .18]) { g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); } g.fillStyle = '#c3cad9'; g.beginPath(); g.arc(0, 0, .06, 0, 7); g.fill(); g.strokeStyle = '#8b93a8'; g.lineWidth = .035; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(Math.cos(i * 2.094) * .23, Math.sin(i * 2.094) * .23); g.lineTo(Math.cos(i * 2.094) * .29, Math.sin(i * 2.094) * .29); g.stroke(); } g.restore();
  });
}
const FRplan = v => v ? { W: [0, 3.72, 10.6, 5.9], G: { x: .35, y: -3.05, w: 8.4, h: 5.0, size: .42 }, z: 1.62, y: -1.75, c: -1.35, s: .46 } : { W: [-4.55, 0, 8.7, 8.3], G: { x: 4.95, y: -.05, w: 6.8, h: 6.2, size: .40 }, z: 1.62, y: -2.35, c: -1.35, s: .48 };

const ACTIVITES = {
  /* a crate pulled harder and harder by a winch: friction against the pull, live */
  tirer(root) {
    let my = 0, RS = null, RK = null; const mu = S => S.sol === 3 ? FRINC[my] : FRMU[S.sol], N = S => S.m * 9.8, lim = S => mu(S)[0] * N(S), kin = S => mu(S)[1] * N(S);
    const montrer = S => { const k = S.sol === 3; RS && (RS.montre(k), RK.montre(k)); S.bouton_autre.style.display = k ? '' : 'none'; };
    const depart = (S, garde) => { if (garde && S.T.length > 1 && S.haut) S.vieux = [...S.vieux.filter(q => q.m !== S.Tm), { m: S.Tm, T: S.T }].slice(-3); S.x = 0; S.vv = 0; S.T = [[0, 0]]; S.Tm = S.m; S.haut = 0; S.auto = 0; S.fin = 0; S.regler_F(0); S.zero(); };
    const dire = S => {
      if (S.fin) return S.dit('La caisse est arrivée au treuil. Relâche-la, puis recommence avec une autre masse ou une autre surface.', 'The crate has reached the winch. Let go, then start again with another mass or another surface.');
      if (S.vv > 0) return S.F < kin(S) - 1 ? S.dit('La traction est plus petite que le frottement cinétique : la caisse ralentit.', 'The pull is smaller than kinetic friction: the crate slows down.') : S.dit(`La caisse glisse. Le frottement ne change plus : ${FRfr(kin(S))} N.`, `The crate slides. Friction no longer changes: ${FRen(kin(S))} N.`);
      if (S.F < 1) return S.dit('Personne ne tire, donc il n’y a pas de frottement. Augmente la traction.', 'Nobody pulls, so there is no friction. Increase the pull.'); S.dit(`La caisse reste au repos : le frottement est égal à la traction, ${FRfr(S.F)} N.`, `The crate stays at rest: friction is equal to the pull, ${FRen(S.F)} N.`);
    };
    const S_ = Dc.sim(root, {
      cadre: [18, 8.7], tel: [10.8, 13.6], nom: ['Une caisse tirée par un treuil, et le graphique du frottement en fonction de la traction', 'A crate pulled by a winch, and the graph of friction against the pull'], etat: { x: 0, vv: 0, T: [[0, 0]], Tm: 40, vieux: [], haut: 0, auto: 0, fin: 0 },
      curseurs: { F: { nom: ['Traction', 'Pull'], min: 0, max: 400, pas: 2, val: 0, u: 'N' }, m: { nom: ['Masse de la caisse', 'Mass of the crate'], min: 10, max: 40, pas: 5, val: 40, u: 'kg' } },
      choix: { sol: { nom: ['Surfaces', 'Surfaces'], options: [['bois sur bois', 'wood on wood'], ['caoutchouc sur béton', 'rubber on concrete'], ['bois ciré sur neige mouillée', 'waxed wood on wet snow'], ['tapis mystère', 'mystery mat']], val: 0 } },
      boutons: { monter: [['Tirer de plus en plus fort', 'Pull harder and harder'], S => { depart(S, 1); S.auto = 1; S.zero(true); }], lacher: [['Relâcher', 'Let go'], S => { depart(S, 1); dire(S); }], autre: [['Changer de tapis', 'Change the mat'], S => { let k; do k = Math.floor(Math.random() * FRINC.length); while (k === my); my = k; S.vieux = []; S.haut = 0; depart(S); RS.vide(); RK.vide(); S.dit('Voici un autre tapis. Trouve ses deux coefficients.', 'Here is another mat. Find its two coefficients.'); }] },
      change(S, k) { if (k === 'm') { depart(S, 1); return dire(S); } if (k === 'sol') { S.vieux = []; S.haut = 0; depart(S); montrer(S); if (S.sol === 3) return S.dit('Deux nombres à trouver : le sommet du graphique donne le premier, le palier donne le second.', 'Two numbers to find: the peak of the graph gives the first one, the plateau gives the second one.'); return dire(S); } if (S.fin) return; S.auto = 0; if (!S.marche) S.zero(true); },
      tic(S, dt) {
        if (S.auto) { const q = S.vv > 0 ? Math.min(400, S.F + lim(S) * .10 * dt) : Math.min(400, S.F + lim(S) * .20 * dt); S.regler_F(Math.round(q / 2) * 2); S.F = q; } let f;
        if (S.vv <= 0 && S.F <= lim(S)) { S.vv = 0; f = S.F; if (!S.auto) S.marche = false; } else { S.vv = Math.max(0, S.vv + (S.F - kin(S)) / S.m * dt); S.x += S.vv * dt; f = kin(S); if (!S.haut) { S.haut = 1; S.T.push([lim(S), lim(S)]); } }
        const q = S.T[S.T.length - 1]; if (Math.hypot(q[0] - S.F, q[1] - f) > .4) S.T.push([S.F, f]); if (S.x >= FRbout) { S.x = FRbout; S.fin = 1; S.vv = 0; S.auto = 0; S.marche = false; const g = S.F; S.regler_F(0); S.dernier = [g, f]; } dire(S);
      },
      dessin(d, S) {
        const v = d.v, p = FRplan(v), [wx, wy, W, H] = p.W, tr = Dc.tr, f = S.vv > 0 ? kin(S) : S.fin ? 0 : Math.min(S.F, lim(S)), k = .66 + .34 * S.m / 40, z = p.z, y = p.y, c = p.c, w = 1.12 * z * k, h = 1.0 * z * k, sol = S.sol, ec = sol === 2 ? 80 : 400, pas = [0, 1, 2, 3, 4].map(i => i * ec / 4);
        Dc.vue(wx, wy, W, H, 1, () => {
          if (sol === 2) { Dc.ciel('jour', 1, { y }); Dc.collines(y, 1.5, 1, { dx: S.x, c: '#dbe8f4', c2: '#c9dcee' }); for (let i = -2; i < 9; i++) Dc.sapin(-5 + i * 2.5 - S.x * z * .5, y + .02, z * .5, { h: 4.4 + 1.8 * hasard(i + 5), neige: 1 }); Dc.sol(y, 'neige', 1, { dx: S.x, z }); } else FRsalle(y, z, .55 + S.x, 1, { sol: sol === 1 ? 'beton' : 'bois' });
          if (sol === 3) { D.plaque(0, (y - H / 2) / 2 - .02, W + 1, H / 2 + y + .04, '#cfc3ea', 1, 0); D.ligne([[-W, y], [W, y]], '#9a86cc', .12, 1); for (let i = -1; i < 12; i++) D.big('?', i * 2.2 - mod(S.x * z, 2.2) - W / 2, y - .85, .62, 1, { c: '#9a86cc', w: 800, note: false }); }
          const H0 = y + .55 * z, xd = c + w / 2, xt = c + (FRbout + 1.55) * z - S.x * z, a = xd + .35, b = Math.min(xt - .1, a + 2.3); FRtreuil(xt, y, z, -S.x / .22); Dc.corde([[b, H0], [xt, y + .64 * z]], 1, { w: .09 }); Dc.corde([[xd, H0], [a, H0]], 1, { w: .09 }); Dc.dynamometre([b, H0], [a, H0], S.fin ? 0 : S.F, 400, { w: .40, txt: Dc.q(S.fin ? 0 : S.F, 0, 'N'), dy: .72, size: .42 });
          Dc.ombre(c, y, w * 1.08, 1); Dc.caisse(c, y, w, h, { txt: S.m + ' kg', size: .40 }); const e = 2 / ec; if (!S.fin) { if (S.F > ec * .02) Dc.vec(xd + .04, y + .26, S.F * e, 0, FRca, { w: .16 }); if (f > ec * .02) Dc.vec(c - w / 2 - .04, y + .16, -f * e, 0, FRcf, { w: .16 }); }
          const X = -W / 2 + .4, Y = H / 2 - .55, s = p.s; D.plaque(-W / 2 + 2.6, H / 2 - 1.27, 5.3, 2.7, 'rgba(255,255,255,.82)', 1, .2); Dc.mot(`${tr('traction', 'pull')} : ${Dc.q(S.fin ? 0 : S.F, 0, 'N')}`.replace(' :', tr(' :', ':')), X, Y, s, 1, { al: 'left', c: FRca, w: 750 }); Dc.mot(`${tr('frottement', 'friction')} : ${Dc.q(f, 0, 'N')}`.replace(' :', tr(' :', ':')), X, Y - .72, s, 1, { al: 'left', c: FRcf, w: 750 }); Dc.mot(S.vv > 0 ? tr('elle glisse à ', 'it slides at ') + Dc.q(S.vv, 1, 'm/s') : tr('au repos', 'at rest'), X, Y - 1.44, s, 1, { al: 'left', c: FRgris, w: 700 });
        }, { r: .2, fond: '#e4eae8' });
        const G = Dc.graphe({ ...p.G, xmax: ec * 1.05, ymax: ec * 1.05, xs: pas, ys: pas, xt: tr('traction (N)', 'pull (N)'), yt: tr('frottement (N)', 'friction (N)') }); G.axes(1);
        for (const q of S.vieux) { G.trace(q.T, '#b9a08c', 1e9, 1, { w: .08 }); const [a, b] = G.P(...q.T[q.T.length - 1]); Dc.mot(q.m + ' kg', a + .1, b - .02, p.G.size, 1, { al: 'left', c: '#8a6f58', w: 650 }); }
        G.trace(S.T, FRcf, 1e9, 1, { w: .13 }); if (!S.fin) { if (S.F <= ec * 1.04) G.point(S.F, f, FRcf, 1, .19); } else if (S.dernier) G.point(...S.dernier, FRcf, 1, .15); if (S.sol !== 3 && S.haut) { const [a, b] = G.P(lim(S), lim(S)); Dc.mot(Dc.q(lim(S), 0, 'N'), a - .2, b + .28, p.G.size, 1, { al: 'right', c: FRcf, w: 740 }); }
      }
    });
    RS = Dc.reponse(root, ['Coefficient statique du tapis :', 'Static coefficient of the mat:'], ['', ''], () => FRINC[my][0], .04, () => [`Au sommet, le frottement vaut ${FRfr(lim(S_))} N, et F~N~ = ${S_.m} × 9,8 = ${FRfr(N(S_))} N. Donc μ~s~ = ${FRfr(FRINC[my][0], 2)}.`, `At the peak, friction is ${FRen(lim(S_))} N, and F~N~ = ${S_.m} × 9.8 = ${FRen(N(S_))} N. So μ~s~ = ${FRen(FRINC[my][0], 2)}.`], ['Divise la hauteur du sommet par la force normale, mg.', 'Divide the height of the peak by the normal force, mg.']);
    RK = Dc.reponse(root, ['Coefficient cinétique du tapis :', 'Kinetic coefficient of the mat:'], ['', ''], () => FRINC[my][1], .04, () => [`Sur le palier, le frottement vaut ${FRfr(kin(S_))} N, et F~N~ = ${FRfr(N(S_))} N. Donc μ~k~ = ${FRfr(FRINC[my][1], 2)}.`, `On the plateau, friction is ${FRen(kin(S_))} N, and F~N~ = ${FRen(N(S_))} N. So μ~k~ = ${FRen(FRINC[my][1], 2)}.`], ['Divise la hauteur du palier par la force normale, mg.', 'Divide the height of the plateau by the normal force, mg.']);
    my = Math.floor(Math.random() * FRINC.length); montrer(S_); dire(S_); S_.peindre();
  },

  /* bricks pulled at a constant speed: the area does not matter, the load and the surface do */
  briques(root) {
    const SOL = [{ mu: .30, c: '#a0522d' }, { mu: .56, c: '#7a4fd6' }, { mu: .19, c: '#1f55e0' }], FACE = [[20, 10, 5, 200], [20, 5, 10, 100], [5, 10, 20, 50]], TAB = [null, ['#b9ab98', '#94836c', '#b0a18d', '#a59580'], ['#dfe8f4', '#a9bbd3', '#d0dcec', '#f4f8fd']], DU = 2.4; let R = null;
    const alea = () => (Math.random() + Math.random() + Math.random()) / 1.5 - 1, efface = S => { S.v = 0; S.zero(); }, accueil = S => S.dit('Une brique a une masse de 2,0 kg. Choisis une face, une surface et un nombre de briques, puis tire.', 'One brick has a mass of 2.0 kg. Choose a face, a surface and a number of bricks, then pull.');
    const S_ = Dc.sim(root, {
      cadre: [18, 8.7], tel: [10.8, 13.6], nom: ['Des briques tirées sur une table, et le graphique du frottement en fonction de la force normale', 'Bricks pulled on a table, and the graph of friction against the normal force'], etat: { P: [], v: 0, dep: 0, but: 0 },
      choix: { face: { nom: ['Face posée sur la table', 'Face on the table'], options: [['grande : 200 cm²', 'large: 200 cm²'], ['moyenne : 100 cm²', 'medium: 100 cm²'], ['petite : 50 cm²', 'small: 50 cm²']], val: 0 }, sol: { nom: ['Surface de la table', 'Surface of the table'], options: [['bois', 'wood'], ['papier de verre', 'sandpaper'], ['plastique lisse', 'smooth plastic']], val: 0 } },
      curseurs: { n: { nom: ['Nombre de briques', 'Number of bricks'], min: 1, max: 4, pas: 1, val: 1 } },
      boutons: { tirer: [['Tirer à vitesse constante', 'Pull at a constant speed'], S => { S.but = Math.round(SOL[S.sol].mu * S.n * 19.6 * (1 + .018 * alea()) * 10) / 10; S.v = 0; S.dit('Le dynamomètre se stabilise…', 'The spring scale settles…'); S.zero(true); }], neuf: [['Effacer les points', 'Clear the points'], S => { S.P = []; efface(S); accueil(S); }] },
      change(S, k) { efface(S); if (k === 'sol') { R.vide(); } if (!S.P.length) accueil(S); },
      tic(S, dt) {
        S.dep += dt * 1.5; if (S.t < DU) return; S.t = DU; S.marche = false; S.v = S.but; const N = S.n * 19.6, q = S.P.find(p => p.sol === S.sol && p.n === S.n && p.face !== S.face); S.P = S.P.filter(p => !(p.sol === S.sol && p.n === S.n && p.face === S.face)); S.P.push({ sol: S.sol, n: S.n, face: S.face, f: S.v });
        q ? S.dit(`Frottement : ${FRfr(S.v, 1)} N. Avec une autre face, tu avais ${FRfr(q.f, 1)} N : l’aire de contact ne change presque rien.`, `Friction: ${FRen(S.v, 1)} N. With another face, you had ${FRen(q.f, 1)} N: the contact area changes almost nothing.`) : S.dit(`Force normale : ${FRfr(N, 1)} N. Frottement : ${FRfr(S.v, 1)} N.`, `Normal force: ${FRen(N, 1)} N. Friction: ${FRen(S.v, 1)} N.`);
      },
      dessin(d, S) {
        const v = d.v, tr = Dc.tr, [wx, wy, W, H] = v ? [0, 3.72, 10.6, 5.9] : [-4.55, 0, 8.7, 8.3], s = v ? .122 : .142, [l, w, h] = FACE[S.face], X = v ? -2.9 : -2.35, y = v ? -2.05 : -2.95, u = S.marche ? S.t : S.v ? DU : 0, lu = S.marche ? S.but * Math.min(1, u / .5) * (1 + .05 * Math.sin(u * 11) * Math.exp(-u * 1.4)) : S.v;
        Dc.vue(wx, wy, W, H, 1, () => {
          FRtable(v ? -.1 : -.2, S.dep, { c: TAB[S.sol] || undefined }); if (S.sol === 1) for (let i = 0; i < 260; i++) { const a = hasard(i) * (W + 2), b = hasard(i + 300); D.ball_([mod(a - S.dep, W + 2) - W / 2 - 1, -.25 - b * (H / 2 - .1)], .025 + .02 * hasard(i + 70), i % 2 ? '#8b7a63' : '#d8ccba', .9); }
          const h0 = FRbrique(X, y, s, 0, 1, { l, W: w, H: h }), y1 = y + h * s; for (let i = 1; i < S.n; i++) FRbrique(X + (w - 10) / 2 * FRdep[0] * s, y1 + (i - 1) * 5 * s + (w - 10) / 2 * FRdep[1] * s, s, 0, 1, { l: 20, W: 10, H: 5, dessus: 1 });
          const a = Math.max(h0[0] + .5, X + 10 * s + 1.0), b = a + 2.4; Dc.corde([h0, [a, h0[1]]], 1, { w: .07 }); Dc.corde([[b, h0[1]], [b + 5, h0[1]]], 1, { w: .07 }); Dc.dynamometre([b, h0[1]], [a, h0[1]], lu, 50, { w: .40, txt: Dc.q(lu, 1, 'N'), dy: .80, size: v ? .46 : .50 });
          const t0 = W / 2 - .4; Dc.mot(tr('force normale : ', 'normal force: ') + Dc.q(S.n * 19.6, 1, 'N'), t0, H / 2 - .55, v ? .46 : .48, 1, { al: 'right', c: FRcn, w: 750 }); Dc.mot(tr('aire de contact : ', 'contact area: ') + FACE[S.face][3] + ' cm²', t0, H / 2 - 1.27, v ? .46 : .48, 1, { al: 'right', c: FRgris, w: 700 });
        }, { r: .2, fond: '#e6ecea' });
        const G = Dc.graphe({ ...(v ? { x: .35, y: -3.05, w: 8.4, h: 5.0, size: .42 } : { x: 4.95, y: -.05, w: 6.8, h: 6.2, size: .40 }), xmax: 88, ymax: 50, xs: [0, 20, 40, 60, 80], ys: [0, 10, 20, 30, 40, 50], xt: tr('force normale (N)', 'normal force (N)'), yt: tr('frottement (N)', 'friction (N)') }); G.axes(1);
        SOL.forEach((q, i) => { const E = S.P.filter(p => p.sol === i); if (new Set(E.map(p => p.n)).size > 1) { let a = 0, b = 0; for (const p of E) { a += p.n * 19.6 * p.f; b += (p.n * 19.6) ** 2; } G.trace(x => a / b * x, q.c, 88, .55, { w: .08 }); } });
        S.P.forEach((p, i) => { const [a, b] = G.P(p.n * 19.6, p.f), c = SOL[p.sol].c, r = i === S.P.length - 1 && !S.marche ? .20 : .15; if (p.face === 0) D.ball_([a, b], r, c, 1); else if (p.face === 1) D.plaque(a, b, r * 1.8, r * 1.8, c, 1, .02); else D.ligne([[a, b + r * 1.2], [a - r * 1.15, b - r * .8], [a + r * 1.15, b - r * .8]], c, .02, 1, { ferme: true, plein: c }); });
      }
    });
    R = Dc.reponse(root, ['Coefficient cinétique de cette surface :', 'Kinetic coefficient of this surface:'], ['', ''], () => SOL[S_.sol].mu, .05, () => [`Exemple avec quatre briques : ${FRfr(SOL[S_.sol].mu * 78.4, 1)} ÷ 78,4 = ${FRfr(SOL[S_.sol].mu, 2)}.`, `Example with four bricks: ${FRen(SOL[S_.sol].mu * 78.4, 1)} ÷ 78.4 = ${FRen(SOL[S_.sol].mu, 2)}.`], ['Divise le frottement par la force normale, pour un des points.', 'Divide friction by the normal force, for one of the points.']); accueil(S_); S_.peindre();
  }
};
