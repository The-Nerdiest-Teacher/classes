const ACTIVITES = {
  /* pull the sled: the best angle on wet snow is not 0 */
  tirer(root) {
    const g = 9.8, M = 40, L_ = 10, MU = [.03, .10, .25], calc = S => { const a = Ph.rad(S.a), N = Math.max(0, M * g - S.F * Math.sin(a)), f = MU[S.neige] * N, W = S.F * L_ * Math.cos(a), q = Math.min(f, S.F * Math.cos(a)); return { N, f, W, Wf: -f * L_, net: W - f * L_, part: S.F * Math.cos(a) > f, acc: (S.F * Math.cos(a) - f) / M, q }; };
    let meilleur = [0, 0, 0];
    const S = Dc.sim(root, {
      cadre: [18, 8.6], tel: [10.6, 12.2], nom: ['On tire un toboggan sur la neige', 'A toboggan is pulled over the snow'],
      curseurs: { F: { nom: ['Tension', 'Tension'], min: 60, max: 160, pas: 10, val: 120, u: 'N' }, a: { nom: ['Angle de la corde', 'Angle of the rope'], min: 0, max: 80, pas: 1, val: 45, u: '°' } },
      choix: { neige: { nom: ['Surface', 'Surface'], options: [['Glace', 'Ice'], ['Neige froide', 'Cold snow'], ['Neige mouillée', 'Wet snow']], val: 2 } },
      boutons: { tirer: [['Tirer', 'Pull'], S => { S.fini = 0; S.x = 0; S.v = 0; S.zero(true); S.dit('…', '…'); }] }, etat: { x: 0, v: 0, fini: 0 },
      change: (S, n) => { S.x = 0; S.v = 0; S.fini = 0; if (n !== 'a') meilleur = [0, 0, 0]; S.zero(); dire(S); }, langue: S => S.fini ? bilan(S) : dire(S),
      tic: (S, dt) => { const q = calc(S); if (!q.part) { if (S.t > .8) { S.marche = false; S.fini = 2; bilan(S); } return; } const k = 1.6; S.v += q.acc * dt * k; S.x += S.v * dt * k; if (S.x >= L_) { S.x = L_; S.marche = false; S.fini = 1; bilan(S); } },
      dessin: (d, S) => {
        const v = d.v, q = calc(S), y0 = v ? 1.75 : -2.45, z = v ? 1.05 : 1.15, x0 = v ? -3.1 : -6.6, x = x0 + S.x * z * (v ? .42 : .62), b = d.bords, a = Ph.rad(S.a), k = S.fini === 1 ? 1 : S.x / L_; Dc.ciel('jour', 1, { y: y0 }); Dc.collines(y0, 1.3, 1, { c: '#e6eef8', c2: '#d5e1ef' }); for (const [i, X] of (v ? [-4.9, -1.8, 2.7, 4.8] : [-8.4, -5.2, .4, 4.9, 8.2]).entries()) Dc.sapin(X, y0, .30 + .07 * (i % 3)); Dc.sol(y0, S.neige ? 'neige' : 'glace', 1, { h: v ? 1.9 : null });
        TRA_luge(x, y0, z, S.x, S.a); const A = [x + z, y0 + .3 * z], l = .019 * S.F; Dc.vec(...A, l * Math.cos(a), l * Math.sin(a), Dc.C.T, { nom: 'F~T~', cote: 1, ou: .9, size: .46 }); if (q.f > 6) Dc.vec(x - .7 * z, y0 - .13, -.019 * Math.min(q.f, 1e9) - .001, 0, Dc.C.Ff, { nom: 'F~f~', cote: 1, ou: .95, size: .46 }); Dc.vec(x, y0 + .25, 0, .0045 * q.N, Dc.C.FN, { nom: 'F~N~', cote: 1, ou: .9, size: .46 });
        const Y = v ? -2.95 : 2.3, X = v ? .1 : 3.9; if (v) d.plaque(0, -3.4, 12, 6.6, '#f4f7fc', 1, 0); else d.carte(X, 2.2, 9.4, 3.9, 1); const max = v ? 1700 : 1700, h = v ? 1.75 : 1.2; TRA_barres(X, Y, v ? 9.4 : 8.6, h, [[Math.round(q.W * k), Dc.C.T, Dc.tr('tension', 'tension')], [Math.round((q.part ? q.Wf : -q.W) * k), Dc.C.Ff, Dc.tr('frottement', 'friction')], [q.part ? Math.round(q.net * k) : 0, Dc.C.F, Dc.tr('total', 'total')]], max, v ? .46 : .42);
        Dc.cote(x0, y0 - 1.12, x0 + L_ * z * (v ? .42 : .62), y0 - 1.12, '10 m', 1, { size: .44, cote: -1 });
      }
    });
    function TRA_luge(x, y, z, d, ang) { const a = Ph.rad(ang), A = [x + 1.0 * z, y + .30 * z], h = Math.min(1.45, .30 + 1.25 * Math.sin(a) + (ang < 25 ? .28 : .1)), l = ang < 4 ? 1.7 : Math.min(1.9, (h - .30) / Math.sin(a)), Mn = [A[0] + l * Math.cos(a) * z, A[1] + l * Math.sin(a) * z]; En.toboggan(x, y, z, {}); Dc.perso(x - .22 * z, y + .13 * z, z, { h: 1.22, ombre: 0, pose: { t: -6, te: 2 }, hanche: [-.05, .10], pieds: [[.66, .06], [.70, .08]], mains: [[.52, .34], [.54, .34]], qui: 5, coiffure: 'tuque', cheveux: '#1f55e0', haut: '#c9187a', manches: 1 }); const bas = Math.max(0, .75 - (Mn[1] - y) / z); Dc.perso(Mn[0] + .5 * z, y, z, { pose: { ...Dc.poses('marche', d / 1.35), t: 13 + bas * 60, te: -8 - bas * 30 }, qui: 3, coiffure: 'tuque', cheveux: '#e23b2e', haut: '#e86400', manches: 1, mains: [[-.5, (Mn[1] - y) / z], [-.47, (Mn[1] - y) / z + .02]], coude: 1 }); Dc.corde([A, Mn], 1, { w: .07 }); }
    function TRA_barres(x, y, w, h, E, max, s) { const p = w / E.length; D.ligne([[x - w / 2, y], [x + w / 2, y]], INK, .05, 1); E.forEach(([val, c, n], i) => { const X = x - w / 2 + p * (i + .5), H = cl(val / max, -1, 1) * h, b_ = val < 0 ? -1 : 1; if (Math.abs(H) > .01) D.plaque(X, y + H / 2, p * .42, Math.abs(H), c, 1, .04); D.big('W ' + n, X, y - b_ * .36, s, 1, { c: sombre(c, .1), w: 700 }); D.big((val > 0 ? '+' : '') + Dc.nb(val) + ' J', X, y + H + b_ * .34, s, 1, { w: 700 }); }); }
    function dire(S) { S.dit('Choisis l’angle et la surface, puis tire. Compare les trois travaux.', 'Choose the angle and the surface, then pull. Compare the three amounts of work.'); }
    function bilan(S) {
      const q = calc(S), n = Dc.nb(Math.round(q.net)), i = S.neige; if (S.fini === 2) return S.dit(`La partie horizontale de la tension, ${Dc.nb(S.F * Math.cos(Ph.rad(S.a)))} N, ne suffit pas à vaincre le frottement. Le toboggan ne bouge pas : aucun travail.`, `The horizontal part of the tension, ${Dc.nb(S.F * Math.cos(Ph.rad(S.a)))} N, cannot overcome friction. The toboggan does not move: no work is done.`);
      meilleur[i] = Math.max(meilleur[i], q.net); const best = Math.round(Math.atan(MU[i]) * 57.2958), top = calc({ ...S, a: best }).net, v = Math.sqrt(2 * q.net / M);
      if (q.net > top - 1.2) S.dit(`Travail total : ${n} J, le plus grand possible ici. ${best < 3 ? 'Sur la glace, la corde doit être presque horizontale.' : 'En soulevant un peu le toboggan, la corde réduit la normale, donc le frottement.'}`, `Total work: ${n} J, the greatest possible here. ${best < 3 ? 'On ice, the rope should be almost horizontal.' : 'By lifting the toboggan a little, the rope reduces the normal force, and so reduces friction.'}`);
      else S.dit(`Travail total : ${n} J. Le toboggan arrive à ${Dc.q(v, 1, 'm/s')}. Essaie un angle ${S.a > best ? 'plus petit' : 'plus grand'}.`, `Total work: ${n} J. The toboggan arrives at ${Dc.q(v, 1, 'm/s')}. Try a ${S.a > best ? 'smaller' : 'larger'} angle.`);
    }
    dire(S);
  },

  /* the area under a graph of force against position: five graphs */
  aire(root) {
    const G5 = [{ P: [[0, 40], [6, 40]], m: 80, e: ['Un rectangle : 40 × 6,0 = 240 J.', 'A rectangle: 40 × 6.0 = 240 J.'] }, { P: [[0, 0], [4, 60], [6, 60]], m: 80, e: ['Un triangle, ½ × 4,0 × 60 = 120 J, et un rectangle, 2,0 × 60 = 120 J : 240 J en tout.', 'A triangle, ½ × 4.0 × 60 = 120 J, and a rectangle, 2.0 × 60 = 120 J: 240 J in all.'] }, { P: [[0, 20], [6, 70]], m: 80, e: ['Un trapèze : la moyenne de 20 et 70 est 45, et 45 × 6,0 = 270 J.', 'A trapezoid: the average of 20 and 70 is 45, and 45 × 6.0 = 270 J.'] }, { P: [[0, 50], [2, 50], [6, -50]], m: 80, e: ['Un rectangle de 100 J et un triangle de 50 J au-dessus de l’axe, un triangle de −50 J au-dessous : 100 J.', 'A rectangle of 100 J and a triangle of 50 J above the axis, a triangle of −50 J below it: 100 J.'] }, { P: [[0, -30], [2, -30], [2, 60], [5, 60], [6, 0]], m: 80, e: ['−60 J au-dessous de l’axe, puis 180 J et 30 J au-dessus : 150 J.', '−60 J below the axis, then 180 J and 30 J above it: 150 J.'] }];
    const W = q => { let a = 0; for (let i = 1; i < q.P.length; i++) a += (q.P[i][0] - q.P[i - 1][0]) * (q.P[i][1] + q.P[i - 1][1]) / 2; return a; }, val = (q, x) => { for (let i = 1; i < q.P.length; i++) if (x < q.P[i][0] || i === q.P.length - 1) { const [a, b] = [q.P[i - 1], q.P[i]]; return L(a[1], b[1], b[0] === a[0] ? 1 : cl((x - a[0]) / (b[0] - a[0]))); } return 0; };
    let R = null; const S = Dc.sim(root, {
      cadre: [18, 8.4], tel: [10.6, 10.5], nom: ['Graphique de la force selon la position', 'Graph of force against position'],
      boutons: { suivant: [['Autre graphique', 'Another graph'], S => { S.n = (S.n + 1) % G5.length; S.vu = 0; R.vide(); S.zero(); dire(S); }], voir: [['Faire avancer l’objet', 'Move the object'], S => { S.zero(true); }] }, etat: { n: 0 },
      tic: S => { if (S.t >= 5) { S.t = 5; S.marche = false; } }, langue: S => dire(S),
      dessin: (d, S) => {
        const v = d.v, q = G5[S.n], neg = q.P.some(p => p[1] < 0), x = S.t / 5 * 6, G = Dc.graphe({ x: .4, y: v ? 1.0 : .75, w: v ? 8.2 : 13.5, h: v ? 6.4 : 5.4, xmin: 0, xmax: 6.6, ymin: neg ? -60 : 0, ymax: 80, xs: [0, 1, 2, 3, 4, 5, 6], ys: neg ? [-40, -20, 0, 20, 40, 60] : [0, 20, 40, 60], xt: 'Δd (m)', yt: 'F (N)' }); d.plaque(0, 0, 20, 14, '#ffffff', 1, 0);
        if (x > .02) { for (let i = 0; i < 120; i++) { const a = i / 120 * 6; if (a > x) break; const f = val(q, a + .025), [x0, y0] = G.P(a, 0), [x1, y1] = G.P(a + .05, f); D.plaque((x0 + x1) / 2, (y0 + y1) / 2, x1 - x0 + .01, Math.max(.01, Math.abs(y1 - y0)), f < 0 ? '#e8572a' : '#c9187a', .32, 0); } }
        G.axes(1); d.ligne(q.P.map(p => G.P(...p)), Dc.C.Fa, .13, 1); const y = v ? -4.35 : -3.55, X = L(v ? -3.9 : -6.0, v ? 3.4 : 5.8, x / 6), f = val(q, Math.min(5.99, x + .001)); D.ligne([[v ? -5 : -8, y - .38], [v ? 5 : 8, y - .38]], '#aab2c2', .06, 1); Dc.bloc(X, y - .36, .9, .7, { c: '#8a93a8' }); if (Math.abs(f) > 1) Dc.vec(X, y, f * (v ? .026 : .032), 0, f < 0 ? '#e8572a' : Dc.C.Fa, { nom: 'F', cote: 1, ou: .9, size: .46 }); if (x > .02) G.point(x, f, Dc.C.Fa, 1, .15);
      }
    });
    const dire = S => { S.n === 0 ? S.dit('Compte l’aire entre la courbe et l’axe, de 0 à 6 m.', 'Work out the area between the curve and the axis, from 0 to 6 m.') : S.n < 3 ? S.dit('Coupe l’aire en rectangles et en triangles.', 'Split the area into rectangles and triangles.') : S.dit('Attention : ici, une partie de l’aire est sous l’axe.', 'Careful: here, part of the area is below the axis.'); };
    R = Dc.reponse(root, ['Travail :', 'Work:'], ['J', 'J'], () => W(G5[S.n]), .02, () => G5[S.n].e, ['Rectangle : base × hauteur. Triangle : la moitié.', 'Rectangle: base × height. Triangle: half of that.']); dire(S);
  }
};
