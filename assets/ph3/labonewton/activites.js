/* numbers in the sentences under the pictures */
const LNfr = (v, d = 2) => v.toFixed(d).replace('.', ',').replace('-', '−'), LNen = (v, d = 2) => v.toFixed(d).replace('-', '−');
/* a small error of measurement, between -1 and 1, most often near 0 */
const LNalea = () => (Math.random() + Math.random() + Math.random()) / 1.5 - 1;
/* the three parts of the picture: the bench in its window, the velocity below it, the graph of the accelerations */
const LNplan = v => v ? { F: [0, 4.85, 10.6, 4.5], v: { x: .35, y: .60, w: 8.3, h: 2.2, size: .42 }, a: { x: .35, y: -3.95, w: 8.3, h: 4.5, size: .44 }, t: [5.0, -1.33], s: .48 } : { F: [-4.55, 2.62, 8.7, 5.0], v: { x: -4.2, y: -3.02, w: 6.7, h: 2.55, size: .38 }, a: { x: 4.95, y: -.72, w: 6.7, h: 6.5, size: .40 }, t: [8.75, 4.35], s: .46 };

const ACTIVITES = {
  /* the whole experiment: part A, the force changes; part B, the mass changes. In part A a closed box lies on the cart: its mass is found from the slope */
  labo(root) {
    const f = LNfr, g = LNen, BOITES = [.5, .55, .65, .7, .75, .8], DD = .52; let M = 0, RA = null, RB = null;
    const boite = () => { let m; do m = BOITES[Math.floor(Math.random() * BOITES.length)]; while (m === M); M = m; }, tot = S => S.partie ? .4 + .2 * S.p : M, force = S => (S.partie ? 5 : S.n) * .01 * LNg, pts = S => S.partie ? S.B : S.A, absc = (S, q) => S.partie ? 1 / q.x : q.x, droite = S => !S.partie || S.axe === 1;
    /* how many different settings, and how far the student's line is from the points */
    const reglages = S => new Set(pts(S).map(q => q.x)).size, ecart = S => { const P = pts(S); let a = 0, b = 0; for (const q of P) { a += absc(S, q) * q.a; b += absc(S, q) ** 2; } return b ? S.k / (a / b) - 1 : 9; };
    const dire = S => {
      const n = reglages(S), e = ecart(S);
      if (n < 4) return S.partie ? S.dit(`${n} réglage${n > 1 ? 's' : ''} sur 5. Change le nombre de plaques, puis lâche encore le chariot.`, `${n} setting${n > 1 ? 's' : ''} out of 5. Change the number of slabs, then release the cart again.`) : S.dit(`${n} réglage${n > 1 ? 's' : ''} sur 5. Déplace une petite masse vers le crochet ou vers le chariot, puis lâche encore.`, `${n} setting${n > 1 ? 's' : ''} out of 5. Move a small mass to the hook or to the cart, then release again.`);
      if (!droite(S)) return S.dit('Les points forment une courbe. Choisis l’axe 1 ÷ m pour la redresser.', 'The points form a curve. Choose the 1 ÷ m axis to straighten it.');
      if (Math.abs(e) > .035) return S.dit(e > 0 ? 'Ta droite monte trop vite : diminue sa pente.' : 'Ta droite ne monte pas assez : augmente sa pente.', e > 0 ? 'Your line rises too fast: make its slope smaller.' : 'Your line does not rise enough: make its slope larger.');
      S.partie ? S.dit(`Ta droite suit les points. Sa pente est ${f(S.k)}. Que représente ce nombre?`, `Your line follows the points. Its slope is ${g(S.k)}. What does this number stand for?`) : S.dit(`Ta droite suit les points. Sa pente est ${f(S.k)}. Trouve maintenant la masse totale.`, `Your line follows the points. Its slope is ${g(S.k)}. Now find the total mass.`);
    };
    const montrer = S => { const C = root.querySelectorAll('.reglages label'), N = root.querySelectorAll('.nom_choix'), B = root.querySelectorAll('.rang.caches'), q = (e, k) => { if (e) e.style.display = k ? '' : 'none'; }; q(C[0], !S.partie); q(C[1], S.partie); q(C[2], droite(S)); q(N[1], S.partie); q(B[1], S.partie); if (RA) { RA.montre(!S.partie); RB.montre(!!S.partie); } };
    const S_ = Dc.sim(root, {
      cadre: [18, 10.4], tel: [10.8, 14.4], nom: ['Un chariot tiré par une masse suspendue, le graphique de sa vitesse et celui des accélérations mesurées', 'A cart pulled by a hanging mass, the graph of its velocity and that of the measured accelerations'], etat: { A: [], B: [], a: 0, vu: 0 },
      choix: { partie: { nom: ['Ce qu’on change', 'What we change'], options: [['Partie A : la force', 'Part A: the force'], ['Partie B : la masse', 'Part B: the mass']], val: 0 }, axe: { nom: ['Axe horizontal du graphique', 'Horizontal axis of the graph'], options: [['masse m', 'mass m'], ['1 ÷ m', '1 ÷ m']], val: 0 } },
      curseurs: { n: { nom: ['Masse au crochet', 'Mass on the hook'], min: 1, max: 5, pas: 1, val: 1, texte: x => Dc.nb(x * .01, 3) + ' kg' }, p: { nom: ['Plaques de 0,200 kg sur le chariot', 'Slabs of 0.200 kg on the cart'], min: 0, max: 4, pas: 1, val: 0 }, k: { nom: ['Pente de ta droite', 'Slope of your line'], min: .2, max: 2.4, pas: .01, val: .9 } },
      boutons: { lacher: [['Lâcher le chariot', 'Release the cart'], S => { S.a = force(S) / tot(S); S.vu = 0; S.dit('Le capteur trace la vitesse du chariot…', 'The sensor plots the velocity of the cart…'); S.zero(true); }], neuf: [['Recommencer', 'Start over'], S => { if (S.partie) S.B = []; else { S.A = []; boite(); RA.vide(); } S.a = 0; S.vu = 0; S.zero(); accueil(S); }] },
      change(S, k) { if (k === 'k') return dire(S); if (k === 'axe') { montrer(S); return dire(S); } S.a = 0; S.vu = 0; S.zero(); if (k === 'partie') { S.regler_k(S.partie ? .9 : .9); montrer(S); accueil(S); } },
      tic(S) { const fin = Math.sqrt(2 * DD / S.a); if (S.t >= fin) { S.t = fin; S.marche = false; S.vu = Math.round(S.a * (1 + .014 * LNalea()) * 100) / 100; pts(S).push({ x: S.partie ? tot(S) : force(S), a: S.vu }); dire(S); } },
      dessin(d, S) {
        const v = d.v, P_ = LNplan(v), F = force(S), m = tot(S), a = S.a || F / m, fin = Math.sqrt(2 * DD / a), t = Math.min(S.t, fin), { C, P } = Dc, tr = Dc.tr, [wx, wy, W, H] = P_.F, c = v ? { x0: -1.35, y: .68, z: 3.1, w: 1.4, l: -6, sol: -2.02, D: DD, xs: -4.55 } : { x0: -.9, y: .74, z: 3.7, w: 1.35, l: -5, sol: -2.25, D: DD, xs: -3.6 };
        D.plaque(wx + .05, wy - .08, W + .16, H + .16, 'rgba(38,66,74,.16)', 1, .24); Dc.vue(wx, wy, W, H, 1, () => {
          B4.salle(c.sol, 1, { x0: -W / 2, x1: W / 2, haut: H / 2 + .1 }); const Q = LNbanc(c, S.a ? LNdist(a, t) : 0, 1, { n: S.partie ? 5 : S.n, nc: S.partie ? null : 5 - S.n, p: S.partie ? S.p : 0, onde: S.marche ? S.t : null });
          if (!S.partie) { D.plaque(Q.X - .13 * c.w, c.y + .56 * c.w, .52 * c.w, .42 * c.w, '#7c5a2c', 1, .03); D.plaque(Q.X - .13 * c.w, c.y + .56 * c.w, .48 * c.w, .38 * c.w, '#c79a5b', 1, .02); D.big('?', Q.X - .13 * c.w, c.y + .56 * c.w, .34 * c.w, 1, { c: '#ffffff', w: 800, note: false }); }
          const y = v ? -.62 : -.55, x = -W / 2 + .45; Dc.mot(tr('force : ', 'force: ') + Dc.q(F, 3, 'N'), x, y - .78, P_.s, 1, { al: 'left', c: LNcF, w: 750 }); Dc.mot(S.partie ? tr('masse totale : ', 'total mass: ') + Dc.q(m, 3, 'kg') : tr('masse totale inconnue', 'unknown total mass'), x, y, P_.s, 1, { al: 'left', c: LNcm, w: 750 });
        }, { r: .2 });
        const G = Dc.graphe({ ...P_.v, xmax: 3.2, ymax: 1.25, xs: [0, 1, 2, 3], ys: [0, .5, 1], xt: 't (s)', yt: 'v (m/s)' }); G.axes(1); if (S.a) for (let i = 0; i * .05 <= t + 1e-6; i++) G.point(i * .05, Math.max(0, a * i * .05 + (hasard(i + 7 + Math.round(a * 500)) - .5) * .05 * (i ? 1 : 0)), C.v, 1, .075);
        if (S.vu) { G.trace(x => a * x, '#1a49bd', fin, 1, { w: .07 }); Dc.mot(tr('pente = ', 'slope = ') + Dc.q(S.vu, 2, 'm/s²'), P_.v.x + P_.v.w / 2 + .1, P_.v.y + P_.v.h / 2 + .36, P_.s, 1, { al: 'right', c: LNca, w: 750 }); }
        const Ga = S.partie ? (S.axe ? LNgi : LNgm) : LNga, q = P_.a, K = Ga(q.x, q.y, q.w, q.h, q.size, { fond: 'rgba(255,255,255,.72)', ...(S.partie ? {} : { ymax: 1.1, xmax: .56 }) }); K.axes(1); if (droite(S)) { K.trace(x => S.k * x, '#7a4fd6', S.partie ? 2.75 : .55, 1, { w: .10 }); Dc.mot(tr('pente de ta droite : ', 'slope of your line: ') + Dc.nb(S.k, 2), P_.t[0], P_.t[1], P_.s, 1, { al: 'right', c: '#5b35b5', w: 750 }); }
        pts(S).forEach((e, i, T) => K.point(S.partie && S.axe ? 1 / e.x : e.x, e.a, '#e86400', 1, i === T.length - 1 && S.vu ? .19 : .14));
      }
    });
    const accueil = S => S.partie ? S.dit('Le crochet garde 0,050 kg : la force ne change pas. Choisis un nombre de plaques et lâche le chariot.', 'The hook keeps 0.050 kg: the force does not change. Choose a number of slabs and release the cart.') : S.dit('Une boîte fermée est posée sur le chariot. Mesure l’accélération avec plusieurs forces pour trouver la masse totale.', 'A closed box sits on the cart. Measure the acceleration with several forces to find the total mass.');
    boite();
    RA = Dc.reponse(root, ['Masse totale en mouvement :', 'Total mass in motion:'], ['kg', 'kg'], () => M, .035, () => [`La pente est 1 ÷ m, donc m = 1 ÷ ${f(1 / M)} = ${f(M)} kg. La balance donne ${f(M, 3)} kg.`, `The slope is 1 ÷ m, so m = 1 ÷ ${g(1 / M)} = ${g(M)} kg. The balance reads ${g(M, 3)} kg.`], ['La pente du graphique de a selon F est 1 ÷ m.', 'The slope of the graph of a against F is 1 ÷ m.']);
    RB = Dc.reponse(root, ['Force qui tire le système :', 'Force that pulls the system:'], ['N', 'N'], () => .49, .035, () => ['La pente du graphique de a selon 1 ÷ m est la force : 0,49 N. C’est bien le poids du crochet : 0,050 × 9,8.', 'The slope of the graph of a against 1 ÷ m is the force: 0.49 N. This is indeed the weight of the hook: 0.050 × 9.8.'], ['Mets 1 ÷ m sur l’axe horizontal et lis la pente.', 'Put 1 ÷ m on the horizontal axis and read the slope.']);
    montrer(S_); accueil(S_); S_.peindre();
  },

  /* friction cancelled by a slope: shims under the left end of a dusty track of 1.0 m */
  cale(root) {
    const f = LNfr, g = LNen, V0 = .4, MT = .6; let h0 = 12, compte = 0; const a_ = h => LNg * (h - h0) / 1000, noter = (S, k) => { S.fait = k; };
    const pose = S => S.dit('Ajoute des cales sous le rail, puis donne un petit élan au chariot.', 'Add shims under the track, then give the cart a small push.');
    Dc.sim(root, {
      cadre: [18, 10.4], tel: [10.8, 14.4], nom: ['Un rail poussiéreux soulevé par des cales, le graphique de la vitesse et celui des cinq mesures', 'A dusty track raised by shims, the graph of the velocity and that of the five measurements'], etat: { lance: 0, cinq: null, q: 0, T: [], hc: 0, x: 0, w: 0, u: V0, arret: 0 },
      curseurs: { h: { nom: ['Hauteur des cales', 'Height of the shims'], min: 0, max: 30, pas: 1, val: 0, u: 'mm' } },
      boutons: {
        elan: [['Donner un petit élan', 'Give a small push'], S => { S.lance = 1; S.x = 0; S.u = V0; S.T = [V0]; S.arret = 0; S.w = 0; S.dit('Le chariot roule sans crochet. Regarde sa vitesse.', 'The cart rolls without a hook. Watch its velocity.'); S.zero(true); }],
        cinq: [['Faire les cinq mesures', 'Take the five measurements'], S => { S.cinq = [1, 2, 3, 4, 5].map(n => { const F = n * .01 * LNg; return [F, Math.max(0, F / MT + a_(S.h) + .008 * LNalea())]; }); S.hc = S.h; S.lance = 2; S.q = 0; S.x = 0; S.T = []; S.zero(true); S.dit('Le chariot repart cinq fois, avec cinq forces.', 'The cart starts five times, with five forces.'); }],
        rail: [['Changer de rail', 'Change the track'], S => { let k; do k = 8 + Math.floor(Math.random() * 14); while (Math.abs(k - h0) < 3); h0 = k; S.lance = 0; S.cinq = null; S.T = []; S.x = 0; S.zero(); S.dit('Voici un autre rail, avec une autre poussière. Combien de cales faut-il?', 'Here is another track, with other dust. How many shims does it take?'); }] },
      debut: pose,
      change(S) { S.lance = 0; S.T = []; S.x = 0; S.zero(); },
      tic(S, dt) {
        if (S.lance === 1) { const a = a_(S.h); if (S.u > 0) { S.u = Math.max(0, S.u + a * dt); S.x += S.u * dt; } while (S.T.length * .05 <= S.t) S.T.push(Math.max(0, S.u + (S.u ? .008 * LNalea() : 0))); const bout = S.x >= .74; if (bout || S.u <= 0 && S.t > .5) { S.marche = false; const e = S.h - h0; if (Math.abs(e) <= 1) S.dit('La vitesse ne change presque pas : la pente compense le frottement. Fais maintenant les cinq mesures.', 'The velocity hardly changes: the tilt makes up for friction. Now take the five measurements.'); else if (e < 0) S.dit(S.u <= 0 ? 'Le chariot s’est arrêté : le frottement gagne. Ajoute des cales.' : 'La vitesse baisse : le frottement gagne encore. Ajoute quelques cales.', S.u <= 0 ? 'The cart stopped: friction wins. Add shims.' : 'The velocity drops: friction still wins. Add a few shims.'); else S.dit('La vitesse augmente : la pente est trop forte. Enlève quelques cales.', 'The velocity increases: the tilt is too steep. Remove a few shims.'); } }
        if (S.lance === 2) { S.q = S.t / .55; const i = Math.min(4, Math.floor(S.q)), r = S.q - Math.floor(S.q); S.x = S.q < 5 && S.cinq[i][1] > .01 ? .62 * (r < .75 ? (r / .75) ** 2 : 1 - (r - .75) / .25) : 0; if (S.q >= 5.4) { S.marche = false; S.x = 0; const e = S.hc - h0, F0 = -a_(S.hc) * MT; if (Math.abs(e) <= 1) S.dit('La droite passe par l’origine : on mesure maintenant l’effet du crochet seul.', 'The line goes through the origin: we now measure the effect of the hook alone.'); else if (e < 0) S.dit(`La droite coupe l’axe des forces à ${f(F0)} N : il reste du frottement à compenser.`, `The line crosses the force axis at ${g(F0)} N: some friction is still left.`); else S.dit('La droite coupe l’axe des accélérations : le chariot partirait même sans crochet.', 'The line crosses the acceleration axis: the cart would start even without a hook.'); } }
      },
      dessin(d, S) {
        const v = d.v, P_ = LNplan(v), tr = Dc.tr, [wx, wy, W, H] = P_.F, { C } = Dc, L_ = v ? 8.6 : 7.4, e = S.h * .030, x0 = -L_ / 2 - (v ? .2 : .15), y0 = -.95, A = [x0, y0 + e], B = [x0 + L_, y0], w = v ? 1.35 : 1.3, yt = y0 - .42;
        D.plaque(wx + .05, wy - .08, W + .16, H + .16, 'rgba(38,66,74,.16)', 1, .24); Dc.vue(wx, wy, W, H, 1, () => {
          D.plaque(0, 0, W, H, '#dfeaf0', 1, 0); D.plaque(0, (yt - H / 2) / 2, W, yt + H / 2, '#e7c795', 1, 0); D.ligne([[-W / 2, yt], [W / 2, yt]], '#c39a62', .07, 1); D.plaque(B[0] - .55, yt + .1, .5, .22, '#59607a', 1, .02); const n = S.h; for (let i = 0; i < n; i++) D.plaque(A[0] + .55, yt + .015 + i * .030, .9, .027, i % 2 ? '#d8322a' : '#f08a4b', 1, 0); D.plaque(A[0] + .55, yt + n * .030 + .1, .5, .22, '#59607a', 1, .02);
          const R = Dc.rail(A, B, 1, { h: .22, n: 20 }), Pt = x => R.P(x / L_); for (let i = 0; i < 60; i++) { const p = Pt(.3 + hasard(i + 90 + h0) * (L_ - .6)); D.ball_([p[0], p[1] + .02], .02 + .03 * hasard(i + 5), ['#8f7152', '#b59a78', '#6f573d', '#a3876a'][i % 4], 1); }
          const p = Pt((v ? 1.35 : 1.25) + S.x * (L_ - 2.5) / .78); Dc.chariot(p[0], p[1], w, { rot: R.a, masses: 1 }); if (S.lance === 1 && S.t > 0) { const l = S.u / V0 * 1.3; Dc.vec(p[0] - .2 * w, p[1] + .82 * w, l * Math.cos(R.a), l * Math.sin(R.a), C.v, { w: .16, nom: 'v⃗', size: .52 }); }
          Dc.mot(tr('cales : ', 'shims: ') + Dc.q(S.h, 0, 'mm'), -W / 2 + .3, -H / 2 + .42, P_.s, 1, { al: 'left', c: '#a3341d', w: 750 }); Dc.mot(tr('rail de 1,0 m, pente exagérée', '1.0 m track, tilt exaggerated'), -W / 2 + .3, H / 2 - .45, P_.s * .92, 1, { al: 'left', c: '#5b6784', w: 600 });
        }, { r: .2 });
        const G = Dc.graphe({ ...P_.v, xmax: 3.2, ymax: .85, xs: [0, 1, 2, 3], ys: [0, .4, .8], xt: 't (s)', yt: 'v (m/s)' }); G.axes(1); S.T.forEach((y, i) => G.point(i * .05, Math.min(y, .85), C.v, 1, .075));
        const q = P_.a, K = LNga(q.x, q.y, q.w, q.h, q.size, { fond: 'rgba(255,255,255,.72)', xmax: .56, ymax: 1.1 }); K.axes(1); K.trace(x => x / MT, '#9aa5bd', .55, 1, { w: .07, tirets: 1 }); Dc.mot(tr('sans frottement', 'without friction'), K.X(.40), K.Y(.40 / MT) + (v ? .62 : .95), P_.s * .95, 1, { al: 'right', c: '#6d7a95', w: 650 });
        if (S.cinq) { const n = S.marche && S.lance === 2 ? Math.floor(S.q + .3) : 5, i0 = Math.max(0, -a_(S.hc) * MT); S.cinq.slice(0, n).forEach(([x, y]) => K.point(x, y, '#e86400', 1, .15)); if (n >= 5) { K.trace(x => x / MT + a_(S.hc), LNcf, .55, 1, { w: .10, de: i0 }); D.ring(...K.P(i0, Math.max(0, a_(S.hc))), .26, 1, LNcf, .09); } }
      }
    });
  }
};
