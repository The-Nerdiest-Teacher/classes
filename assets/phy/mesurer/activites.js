const ACTIVITES = {
  /* the virtual lab: loads, trials, a sensor that is not at zero, a line and its slope */
  labo(root) {
    const BOTTES = [{ n: ['botte bleue', 'blue boot'], c: '#2f6fd6', s: .27, k: .20 }, { n: ['botte rouge', 'red boot'], c: '#c9482f', s: .12, k: .10 }, { n: ['botte verte', 'green boot'], c: '#12884f', s: .25, k: .15 }], n = (q, d = 1) => Dc.nb(q, d), DEC = .8, DUREE = 5;
    const FN = S => (S.m + 1) * 9.8, bruit = (g, a) => (hasard(g * 7 + 3) + hasard(g * 13 + 5) + hasard(g * 29 + 11) - 1.5) * a;
    const fk = S => BOTTES[S.b].k * FN(S) * (1 + bruit(S.g, .09)) + bruit(S.g + 40, .22), fs = S => BOTTES[S.b].s * FN(S) * (1 + bruit(S.g + 80, .06));
    const lit = (S, t) => { const z = S.regle ? 0 : DEC, r = .05 * Math.sin(t * 31) + .04 * Math.sin(t * 53 + 1); return Math.max(0, z + (t < .3 ? 0 : t < 1.6 ? fs(S) * (t - .3) / 1.3 : t < 1.72 ? L(fs(S), fk(S), (t - 1.6) / .12) : fk(S) + r)); };
    const pts = S => S.P.filter(p => p.b === S.b && p.z === S.regle), reg = S => { const P = pts(S); if (P.length < 3 || new Set(P.map(p => p.x)).size < 3) return null; const mx = P.reduce((a, p) => a + p.x, 0) / P.length, my = P.reduce((a, p) => a + p.y, 0) / P.length, sx = P.reduce((a, p) => a + (p.x - mx) ** 2, 0), m = P.reduce((a, p) => a + (p.x - mx) * (p.y - my), 0) / sx; return { m, o: my - m * mx }; };
    const S = Dc.sim(root, {
      cadre: [19, 9.4], tel: [10.6, 14.6], nom: ['Une botte tirée sur la glace par un capteur de force, et un graphique du frottement selon la force normale', 'A boot pulled on ice by a force sensor, and a graph of friction against normal force'],
      curseurs: { m: { nom: ['Masses ajoutées', 'Added masses'], min: 0, max: 4, pas: 1, val: 0, u: 'kg' } }, choix: { b: { options: BOTTES.map(b => b.n), val: 2 } },
      boutons: { tirer: [['Tirer', 'Pull'], S => { if (S.marche) return; S.g++; S.dit('…', '…'); S.zero(true); }], regle0: [['Mettre à zéro', 'Set to zero'], S => { S.regle = 1; S.zero(); S.dit('Le capteur indique maintenant 0,0 N quand rien ne tire. Les anciens points ne comptent plus : recommence.', 'The sensor now reads 0.0 N when nothing is pulling. The old points no longer count: start again.'); }], droite: [['Tracer la droite', 'Draw the line'], S => { S.droite = 1; S.peindre(); droite(S); }] }, etat: { P: [], g: 0, regle: 0, droite: 0 },
      change: (S, q) => { S.zero(); if (q === 'b') S.droite = 0; dire(S); }, langue: S => S.droite ? droite(S) : dire(S),
      tic: S => { if (S.t >= DUREE) { S.t = DUREE; S.marche = false; const y = fk(S) + (S.regle ? 0 : DEC); S.P.push({ b: S.b, z: S.regle, x: FN(S), y }); mesure(S, y); } },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, W = v ? 10.2 : 9.4, H = v ? 3.9 : 4.0, X = v ? 0 : b.l + .2 + W / 2, Y = v ? b.h - .2 - H / 2 : b.h - .2 - H / 2, y = -H / 2 + .85, z = v ? 2.2 : 2.2, t = S.t, val = t ? lit(S, t) : S.regle ? 0 : DEC, dx = Math.max(0, t - 1.65) * 1.1, B = BOTTES[S.b];
        Dc.vue(X, Y, W, H, 1, () => { D.plaque(0, 0, W, H, '#dfe9f6', 1, 0); const h = 1.8; D.plaque(0, y + h / 2, W, h, '#fbfcfe', 1, 0); D.plaque(0, y + h - .05, W, .14, '#1f55e0', 1, 0); D.plaque(0, y + .14, W, .28, '#ffd23f', 1, 0); for (let i = 0; i < 4; i++) { const x = mod(i * 5 - dx, 20) - 10; D.ligne([[x, y + .28], [x, y + h - .12]], '#cdd6e4', .05, 1); } Dc.sol(y, 'glace', 1, { dx }); const q = Dy.botte(-2.9, y, z, { c: B.c, masses: S.m }), [a, c] = q.crochet, e = Dy.capteur(a + .8, c, n(val) + ' N', 2.7); Dc.corde([[a, c], [a + .8, c]], 1); D.ligne([e, [e[0] + .9, e[1]]], '#59607a', .09, 1, { fleche: 1, tete: .3 }); });
        D.big('F~N~ = ' + n(FN(S)) + ' N', X + W / 2 - .3, Y + H / 2 - .5, .46, 1, { al: 'right', w: 750, c: '#0a7d8c' });
        /* the curve of this trial */
        const mx = Math.max(6, Math.ceil(BOTTES[S.b].s * FN(S) * 1.25)), gx = v ? .45 : X + .3, g1 = Dc.graphe({ x: gx, y: v ? 1.05 : b.b + 2.15, w: v ? 8.2 : 7.8, h: v ? 2.3 : 2.4, xmin: 0, xmax: DUREE, ymin: 0, ymax: mx, xs: [0, 1, 2, 3, 4, 5], ys: mx > 10 ? [0, 5, 10] : [0, 2, 4, 6].filter(q => q <= mx), fx: String, fy: String, xt: 't (s)', yt: Dc.tr('capteur (N)', 'sensor (N)'), size: .4 }); g1.axes(1); if (t > 0) g1.trace(q => lit(S, q), '#a0522d', t, 1, { w: .09, n: 260 });
        /* all the trials */
        const G = Dc.graphe({ x: v ? .45 : b.r - 4.1, y: v ? b.b + 3.0 : -.25, w: v ? 8.2 : 6.6, h: v ? 4.2 : 6.6, xmin: 0, xmax: 55, ymin: 0, ymax: 12, xs: [0, 10, 20, 30, 40, 50], ys: [0, 2, 4, 6, 8, 10, 12], fx: String, fy: String, xt: 'F~N~ (N)', yt: Dc.tr('plateau (N)', 'plateau (N)'), size: .42 }), r = S.droite && reg(S); G.axes(1); if (r) { G.trace([[0, r.o], [55, r.o + 55 * r.m]], '#1f55e0', 99, 1, { w: .1 }); if (Math.abs(r.o) > .35) D.ring(...G.P(0, Math.max(0, r.o)), .22, 1, '#e86400', .07); }
        for (const p of S.P) { const ici = p.b === S.b && p.z === S.regle; D.ball(ici ? BOTTES[p.b].c : '#c3cad8', ...G.P(p.x, p.y), ici ? .13 : .08, ici ? 1 : .7); }
      }
    });
    function dire(S) { const k = pts(S).length; S.dit(`${BOTTES[S.b].n[0][0].toUpperCase() + BOTTES[S.b].n[0].slice(1)}, force normale de ${n(FN(S))} N. ${k ? `${k} point${k > 1 ? 's' : ''} pour l’instant.` : 'Aucun point pour l’instant.'} Tire, puis change la charge.`, `${BOTTES[S.b].n[1][0].toUpperCase() + BOTTES[S.b].n[1].slice(1)}, normal force of ${n(FN(S))} N. ${k ? `${k} point${k > 1 ? 's' : ''} so far.` : 'No points yet.'} Pull, then change the load.`); }
    function mesure(S, y) { const k = pts(S).length; S.dit(`Plateau : ${n(y)} N. ${k < 5 ? 'Change la charge, ou répète la même pour voir la dispersion.' : 'Tu as assez de points pour tracer la droite.'}`, `Plateau: ${n(y)} N. ${k < 5 ? 'Change the load, or repeat the same one to see the spread.' : 'You have enough points to draw the line.'}`); }
    function droite(S) { const r = reg(S); if (!r) return S.dit('Il faut au moins trois charges différentes pour tracer la droite.', 'At least three different loads are needed to draw the line.'); S.dit(`Pente : ${n(r.m, 3)}. La droite coupe l’axe à ${n(r.o, 1)} N. ${Math.abs(r.o) > .45 ? 'Elle devrait passer par l’origine : que faut-il régler?' : `${pts(S).length < 8 ? 'Ajoute des essais pour réduire l’incertitude.' : 'Avec autant d’essais, la pente est fiable.'}`}`, `Slope: ${n(r.m, 3)}. The line crosses the axis at ${n(r.o, 1)} N. ${Math.abs(r.o) > .45 ? 'It should go through the origin: what needs to be set?' : `${pts(S).length < 8 ? 'Add trials to reduce the uncertainty.' : 'With this many trials, the slope is reliable.'}`}`); }
    Dc.reponse(root, ['μ~k~ de la botte verte :', 'μ~k~ of the green boot:'], ['', ''], () => .15, .09, () => ['La vraie valeur est 0,15. Ta pente peut en différer de 0,01 : c’est l’incertitude.', 'The true value is 0.15. Your slope can differ from it by 0.01: that is the uncertainty.'], ['C’est la pente de la droite, pas la force.', 'It is the slope of the line, not the force.']);
    dire(S);
  },

  /* launch the green boot so that it stops on the line */
  cible(root) {
    const MU = .15, BUTS = [2, 3, 4], n = (q, d = 2) => Dc.nb(q, d), v0 = S => S.v * (1 + (hasard(S.g * 17 + 3) + hasard(S.g * 31 + 7) - 1) * .035), dist = S => v0(S) ** 2 / (2 * MU * 9.8), but = S => BUTS[S.but], duree = S => v0(S) / (MU * 9.8);
    const S = Dc.sim(root, {
      cadre: [19, 6.6], tel: [10.6, 8.6], nom: ['Une botte lancée sur la glace et une ligne à atteindre', 'A boot launched on the ice and a line to reach'],
      curseurs: { v: { nom: ['Vitesse de départ', 'Starting speed'], min: 1, max: 5, pas: .05, val: 2, u: 'm/s', d: 2 } }, choix: { but: { options: BUTS.map(b => [`ligne à ${b} m`, `line at ${b} m`]), val: 1 } },
      boutons: { lancer: [['Lancer', 'Launch'], S => { S.g++; S.dit('…', '…'); S.fini = 0; S.zero(true); }] }, etat: { g: 0, T: [], fini: 0 }, change: (S, q) => { if (q === 'but') S.T = []; S.fini = 0; S.zero(); dire(S); }, langue: S => S.fini ? bilan(S) : dire(S),
      tic: S => { if (S.t >= duree(S)) { S.t = duree(S); S.marche = false; S.fini = 1; S.T.push({ d: dist(S), v: S.v }); bilan(S); } },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, x0 = b.l + (v ? 1.5 : 1.9), k = (b.r - .8 - x0) / 6.2, y = v ? -1.6 : -1.5, h = 2.6; D.plaque(0, 0, 2 * b.r + 1, b.h - b.b + 1, '#dfe9f6', 1, 0); D.plaque(0, y + h / 2, 2 * b.r + 1, h, '#fbfcfe', 1, 0); D.plaque(0, y + h, 2 * b.r + 1, .18, '#1f55e0', 1, 0); D.plaque(0, y + .16, 2 * b.r + 1, .32, '#ffd23f', 1, 0); Dc.sol(y, 'glace', 1, {});
        for (let m = 0; m <= 6; m++) { D.ligne([[x0 + m * k, y - .05], [x0 + m * k, y - .45]], '#59607a', .05, 1); D.big(m + ' m', x0 + m * k, y - .85, v ? .38 : .46, 1, { c: '#3d4560', w: 650, note: false }); } const X = x0 + but(S) * k; D.ligne([[X, y + .02], [X, y - .6]], '#d8322a', .16, 1); D.ligne([[X, y], [X, y + h * .92]], '#d8322a', .06, .8, { tirets: 1 }); D.plaque(X + .5, y + h * .92 - .25, .95, .5, '#d8322a', 1, .03);
        const q = S.t, a = MU * 9.8, w = v0(S), x = q ? w * q - a * q * q / 2 : 0, z = v ? 1.7 : 2.2; Dy.botte(x0 + x * k - .47 * z, y, z, { c: '#12884f' }); if (S.marche) { const vit = w - a * q; Dc.vec(x0 + x * k - .4 * z, y + z * 1.25, .35 + vit * .5, 0, Dc.C.v, { w: .18, nom: 'v', size: .5 }); }
        S.T.slice(-12).forEach((e, i, l) => D.ball(Math.abs(e.d - but(S)) < .15 ? '#12884f' : '#8a93a8', x0 + Math.min(6.4, e.d) * k, y - 1.45 - (v ? .0 : 0), .13, .4 + .6 * (i + 1) / l.length)); if (S.fini) Dc.lab(n(dist(S)) + ' m', cl(x0 + dist(S) * k, b.l + 1.2, b.r - 1.2), y + z * 1.3 + .3, 1, '#c4ecd2', .5);
      }
    });
    const ref = S => Math.sqrt(2 * MU * 9.8 * but(S));
    function dire(S) { S.dit(`Si seul le frottement la freine, a = μ~k~g. Trouve la vitesse qui donne ${but(S)} m, puis lance.`, `If friction alone slows it down, a = μ~k~g. Find the speed that gives ${but(S)} m, then launch.`); }
    function bilan(S) {
      const e = dist(S) - but(S), l = S.T.slice(-3), ok = Math.abs(e) < .15, trois = l.length === 3 && l.every(q => Math.abs(q.d - but(S)) < .15 && Math.abs(q.v - S.v) < 1e-6);
      if (trois) return S.dit(`Trois fois de suite à moins de 15 cm. Ta prédiction tient! v = √(2μ~k~gd) = ${n(ref(S))} m/s. Essaie une autre distance.`, `Three times in a row within 15 cm. Your prediction holds! v = √(2μ~k~gd) = ${n(ref(S))} m/s. Try another distance.`);
      if (ok) return S.dit(`${n(dist(S))} m : à moins de 15 cm de la ligne. Relance à la même vitesse : une seule réussite ne prouve rien.`, `${n(dist(S))} m: within 15 cm of the line. Launch again at the same speed: a single success proves nothing.`);
      S.dit(`La botte s’arrête à ${n(dist(S))} m, ${e > 0 ? 'trop loin' : 'trop court'}. Doubler la distance demande une vitesse √2 fois plus grande.`, `The boot stops at ${n(dist(S))} m, ${e > 0 ? 'too far' : 'too short'}. Doubling the distance takes a speed √2 times greater.`);
    }
    dire(S);
  }
};
