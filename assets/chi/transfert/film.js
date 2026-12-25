function creerFilm({ at, SC, _, LG }) {
  const T = {
    zinc: at(0, 0, 'zinc'), bleue: at(0, 0, 'bleue'), passe: at(0, 1, 'passe'), e0: at(0, 2, 'e'),
    brune: at(1, 0, 'brune'), cuivre: at(1, 0, 'cuivre'), bleu: at(1, 1, 'bleu'), ions: at(1, 1, 'ions'), ronge: at(1, 2, 'ronge'), legere: at(1, 2, 'legere'),
    atomes: at(2, 0, 'atomes'), deux: at(2, 1, 'deux'), ion: at(2, 1, 'ion'), oxy: at(2, 2, 'oxy'), demi: at(2, 3, 'demi'), droite: at(2, 3, 'droite'),
    ion3: at(3, 0, 'ion'), manque: at(3, 0, 'manque'), gagne: at(3, 1, 'gagne'), atome: at(3, 1, 'atome'), red: at(3, 2, 'red'), gauche: at(3, 2, 'gauche'), charge: at(3, 3, 'charge'),
    ensemble: at(4, 0, 'ensemble'), redox: at(4, 0, 'redox'), barres: at(4, 1, 'barres'), seul: at(4, 1, 'seul'), spect: at(4, 2, 'spect'), nette: at(4, 2, 'nette'), al: at(4, 3, 'al'), cu: at(4, 3, 'cu'),
    zinc5: at(5, 0, 'zinc'), reducteur: at(5, 0, 'reducteur'), cuivre5: at(5, 1, 'cuivre'), oxydant: at(5, 1, 'oxydant'), croisent: at(5, 2, 'croisent'),
    mg: at(6, 0, 'mg'), o: at(6, 0, 'o'), avec: at(6, 1, 'avec'), na: at(6, 2, 'na'), cl: at(6, 2, 'cl'), sel: at(6, 2, 'sel'),
    ag: at(7, 0, 'ag'), cl7: at(7, 0, 'cl'), blanc: at(7, 0, 'blanc'), collent: at(7, 1, 'collent'), memes: at(7, 1, 'memes'), avant: at(7, 2, 'avant'), trans: at(7, 2, 'trans')
  };
  const dbt = (n, i = 0) => SC[n].beats[i].t0, scene = (t, a, b) => seg(t, a - .1, a + .45) * (b == null ? 1 : 1 - seg(t, b - .35, b + .05)), lab = El.label.bind(El), CU2 = '#2f86e0';
  /* the plate in its solution. k = how far the reaction has gone, e = the plate goes down */
  const bain = (t, x, y, h, k, al, o = {}) => {
    const e = o.e ?? 1, w = h * .24, Y = y + .12 * h + (1 - e) * h * .75, c = melange('#2f8eea', '#dbe8f5', .82 * k), P = { m: 'Zn', x: x + .02 * h };
    const Q = { al, niveau: e < 1 ? 0 : .60, ronge: .55 * k, depot: k * (o.net ? 0 : 1), cd: o.net ? null : '#9a5636', grains: 90, nom: 'Zn', nomY: .84 }; El.plaque('Zn', P.x, Y, w, h * 1.12, Q);
    return Ch.verre('becher', x, y, h, { al, niveau: .70, couleur: c, opaque: .62, larg: 1.05, dans: (p, r) => { El.plaque('Zn', P.x, Y, w, h * 1.12, { ...Q, al: al * .62, nom: '' }); if (o.ions > 0) for (let i = 0; i < 9; i++) { const vu = i < 9 * (1 - .75 * k), a = Ch.errer(i, t, .16), s = i % 2 ? 1 : -1; Ch.ion(vu ? 'Cu²⁺' : 'Zn²⁺', P.x + s * (w / 2 + .5 + .62 * hasard(i + 3) * (h / 4.6)) + a[0], y + h * (.13 + .11 * Math.floor(i / 2)) + a[1], .30 * h / 4.6 * (D.v ? 1.1 : 1), al * o.ions, vu ? CU2 : undefined); } } });
  };
  /* the surface of the plate, close up: metal on the left, water on the right. Gives back the place of the atom that leaves */
  const mur = (t, al, o = {}) => {
    const v = D.v, b = D.bords, r = v ? .62 : .66, xs = v ? -.35 : -1.6, nx = Math.max(v ? 4 : 6, Math.ceil((xs - b.l) / (r * 2.04) + 1)), ny = v ? 10 : 7, x0 = xs - (nx - .5) * r * 2.04, y0 = b.b + (v ? .1 : -.1);
    if (al < .01) return { r, xs, at: (i, j) => El.place(x0, y0, r, i, j), nx, ny };
    D.plaque((xs + b.r) / 2 + .6, 0, b.r - xs + 1.2, b.h - b.b + 1, o.eau || '#cfe3fa', al, 0); El.reseau('Zn', x0, y0, nx, ny, r, { al, op: o.op });
    return { r, xs, at: (i, j) => El.place(x0, y0, r, i, j), nx, ny };
  };

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, b2 = dbt(0, 2), al = scene(t, s), e = seg(t, T.zinc - .3, T.bleue + .6), k = .32 * seg(t, T.passe - 2.2, T.passe + 1.2), h = v ? 6.2 : 5.6, y = v ? -4.4 : -3.8; bain(t, 0, y, h, k, al, { e });
      lab(_('zinc', 'zinc'), v ? -3.6 : -4.2, v ? 3.1 : 2.5, al * seg(t, T.zinc - .1, T.zinc + .3) * (1 - seg(e, .1, .5)), '#e4e6ee', .54); lab(_('ions cuivre', 'copper ions'), v ? 0 : 4.9, v ? -5.1 : -1.6, al * seg(t, T.bleue - .1, T.bleue + .3) * (1 - seg(t, b2, b2 + .4)), El.EAU, .52);
      const q = seg(t, T.e0 - .3, T.e0 + .3); if (q > 0) for (let i = 0; i < 7; i++) { const f = mod(t * .34 + i / 7, 1), a = i % 2 ? 1 : -1, X = .1; El.saut([X + a * .2, y + 1.6 + hasard(i) * 2], [X + a * (h * .26), y + 1.0 + hasard(i + 5) * 2.2], f, al * q, a * -.4, 1.1); }
    },

    1(t) {
      const v = D.v, s = SC[1].t0, b1 = dbt(1, 1), b2 = dbt(1, 2), fin = SC[1].t1, al = scene(t, s), k = L(.32, 1, lin(t, s, b2 + 1)), h = v ? 5.4 : 5.8, x = v ? 0 : -4.2, y = v ? -4.9 : -3.8, c = scene(t, b2);
      bain(t, x, y, h, k, al);
      const n = seg(t, T.cuivre - .2, T.cuivre + .2) * (1 - seg(t, b1 - .2, b1 + .2)); D.nom(_('cuivre solide', 'solid copper'), v ? 3.0 : x + 4.3, v ? 2.7 : .9, [x + .15 * h, y + .52 * h], { al: al * n, size: .5, bg: '#ffd9bd' });
      if (!v || c < .5) { const a = al * seg(t, T.bleu - .5, T.bleu) * (v ? 1 - c : 1); if (a > 0) { const X = v ? 0 : 5.0, Y = v ? 3.6 : 1.1, W = v ? 7.4 : 7.0; for (let i = 0; i < 5; i++) { const q = i / 4, vu = seg(t, T.bleu - .3 + i * .25, T.bleu + i * .25), xx = X + (i - 2) * W / 5; D.plaque(xx, Y, W / 5 - .18, 1.5, melange('#2f8eea', '#dbe8f5', .82 * q), a * vu, .16); Ch.ion('Cu²⁺', xx, Y + 1.35, .36, a * vu * (1 - q * .92), CU2); } D.arrow(X - W / 2, Y - 1.15, X + W / 2, Y - 1.15, a, INK, .07); D.big(_('temps', 'time'), X, Y - 1.55, .42, a, { w: 600 }); } }
      if (c > 0) { const X = v ? 0 : 5.0, Y = v ? 2.6 : -2.2, u = seg(t, T.legere - .5, T.legere + .1), m = L(24.60, 21.33, u), w = v ? 3.2 : 3.0; Ch.balance(X, Y + .1, w, Ch.nombre(m, 2) + ' g', c); D.tourne(X, Y + .55, Math.PI / 2, () => El.plaque('Zn', X, Y + .55 - 1.3, .8, 2.6, { al: c, ronge: .7 * u, niveau: .7, nom: '' })); lab(u > .5 ? _('après', 'after') : _('avant', 'before'), X + (v ? 3.2 : 3.3), Y + .5, c, '#ffffff', .46); }
    },

    2(t) {
      const v = D.v, s = SC[2].t0, b1 = dbt(2, 1), b3 = dbt(2, 3), al = scene(t, s), j0 = v ? 5 : 3, i0 = Math.max(v ? 4 : 6, Math.ceil(((v ? -.35 : -1.6) - D.bords.l) / ((v ? .62 : .66) * 2.04) + 1)) - 1, k = seg(t, T.deux + .2, T.ion + .4), M = mur(t, al, { op: (i, j) => i === i0 && j === j0 ? 0 : 1 }), p0 = M.at(i0, j0), p1 = v ? [3.2, 1.0] : [3.3, .7], p = mix(p0, p1, k), n = seg(t, T.deux - .4, T.deux + .1) * al;
      const z = seg(t, s, s + .9); D.ring(p0[0], p0[1], M.r + .1, al * n * (1 - k), GOLD, .1); D.ball(k > .1 ? 'Zn' : 'Zn', p[0], p[1], M.r * L(1, .86, k), al, k > .12 ? 'Zn²⁺' : 'Zn', { ts: .8 });
      const E = [M.at(i0 - 1, j0 + 1), M.at(i0 - 1, j0 - 1)].map((q, i) => [q[0] + (i ? .1 : .1) + M.r, q[1]]); E.forEach((q, i) => { const u = seg(t, T.deux - .3 + i * .15, T.deux + .5 + i * .15), P = mix([p0[0] + .1, p0[1] + (i ? -.2 : .2)], q, u); if (n > .02) El.e(P[0], P[1], n, v ? 1.5 : 1.6); });
      lab(_('métal', 'metal'), v ? -3.1 : -6.2, v ? 5.1 : 3.4, al * (1 - seg(t, T.oxy - .5, T.oxy)), '#e4e6ee', .5); lab(_('eau', 'water'), v ? 3.4 : 5.4, v ? 5.1 : 3.4, al * (1 - seg(t, T.oxy - .5, T.oxy)), '#ffffff', .5);
      if (k > .5) for (let i = 0; i < 3; i++) Ch.mol3('eau', p1[0] + Math.cos(i * 2.1 + .4) * 1.55, p1[1] + Math.sin(i * 2.1 + .4) * 1.45, { z: .62, rz: i * 2.1 + .4 - Math.PI / 2 + (i === 2 ? 0 : 0), al: al * seg(k, .5, 1) * (1 - seg(t, T.oxy - .4, T.oxy)), lettres: false, ombre: false });
      const f = seg(t, T.oxy - .2, T.oxy + .3), X = v ? 2.6 : 4.6; lab(_('oxydation', 'oxidation'), X, v ? 4.6 : 3.2, al * f, El.OX, .62); lab(_('perte d’électrons', 'loss of electrons'), X, v ? 3.55 : 2.25, al * f, '#ffffff', .46);
      const d = seg(t, T.demi - .2, T.demi + .3), g = seg(t, T.droite - .2, T.droite + .3); if (d > 0) { const Xq = v ? 0 : 4.6, Yq = v ? -3.9 : -2.5; D.plaque(Xq, Yq, v ? 9.6 : 9.2, 1.7, 'rgba(255,255,255,.93)', al * d, .3); const q = Ch.eq('Zn → Zn²⁺ + 2 e⁻', Xq, Yq, v ? .78 : .82, al * d, { larg: v ? 9 : 8.6, c: { 'e⁻': '#b07400' } }); if (q['e⁻']) D.cadreDe(q['e⁻'][0] - .45, Yq, 1.9, 1.15, al * g); }
    },

    3(t) {
      const v = D.v, s = SC[3].t0, al = scene(t, s), j0 = v ? 5 : 3, i0 = Math.max(v ? 4 : 6, Math.ceil(((v ? -.35 : -1.6) - D.bords.l) / ((v ? .62 : .66) * 2.04) + 1)) - 1, M = mur(t, al, {}), ps = M.at(i0, j0), pf = [ps[0] + M.r * 2.02, ps[1]], k = seg(t, s + .3, T.ion3 + .5), g = seg(t, T.gagne - .2, T.atome - .1), p = mix(v ? [4.2, 3.6] : [6.5, 2.4], [pf[0] + .75, pf[1]], k), P = mix(p, pf, g), fini = g > .62, d = seg(t, T.gauche - .4, T.gauche + .1);
      const E = [M.at(i0 - 1, j0 + 1), M.at(i0 - 1, j0 - 1)].map(q => [q[0] + .1 + M.r, q[1]]); E.forEach((q, i) => { const u = seg(t, T.gagne - .1 + i * .12, T.gagne + .75 + i * .12), S = D.surCourbe(q, [P[0], P[1] + (i ? -.2 : .2)], i ? -.3 : .3, u); El.e(S[0], S[1], al * (1 - seg(u, .85, 1)), v ? 1.5 : 1.6); });
      D.ball(fini ? 'Cu' : CU2, P[0], P[1], M.r * 1.0, al, fini ? 'Cu' : 'Cu²⁺', { ts: .8 }); D.land(P[0], P[1], seg(t, T.atome - .3, T.atome + .7), GOLD, 1.3);
      for (const i of [0, 1]) D.place(P[0] + 1.05, P[1] + (i ? -.32 : .32), .22, al * seg(t, T.manque - .3, T.manque) * (1 - seg(g, 0, .3)), t);
      for (let i = 0; i < 3; i++) { const a = Ch.errer(i + 4, t, .25), q = v ? [[2.0, 2.6], [4.3, .9], [3.0, -2.2]][i] : [[2.6, -1.1], [9.0, 1.4], [7.6, -.4]][i]; Ch.ion('Cu²⁺', q[0] + a[0], q[1] + a[1], .52, al * .8 * (1 - seg(t, T.red - .4, T.red)), CU2); }
      const f = seg(t, T.red - .2, T.red + .3), X = v ? 2.7 : 4.9, h = seg(t, dbt(3, 3), dbt(3, 3) + .4); lab(_('réduction', 'reduction'), X, v ? 4.6 : 3.2, al * f, El.RE, .62); lab(_('gain d’électrons', 'gain of electrons'), X, v ? 3.55 : 2.25, al * f, '#ffffff', .46);
      if (d > 0) { const Xq = v ? 0 : 4.6, Yq = v ? -3.9 : -2.5; D.plaque(Xq, Yq, v ? 9.6 : 9.2, 1.7, 'rgba(255,255,255,.93)', al * d, .3); const q = Ch.eq('Cu²⁺ + 2 e⁻ → Cu', Xq, Yq, v ? .78 : .82, al * d, { larg: v ? 9 : 8.6, c: { 'e⁻': '#b07400' } }); if (q['e⁻']) D.cadreDe(q['e⁻'][0] - .45, Yq, 1.9, 1.15, al * d * (1 - h)); }
      if (h > 0) { const Y = v ? 2.0 : .1, u = seg(t, T.charge - .3, T.charge + 1.4), X2 = v ? 2.75 : 4.9; D.plaque(X2, Y, v ? 4.6 : 6.4, 1.5, 'rgba(255,255,255,.93)', al * h, .3); D.big(_('charge', 'charge'), X2 - (v ? 1.25 : 1.9), Y, v ? .46 : .52, al * h, { w: 600 }); D.big('2+', X2 + (v ? .35 : .2), Y, .72, al * h, { c: '#1f55e0' }); D.arrow(X2 + (v ? .9 : .9), Y, X2 + (v ? 1.45 : 1.7), Y, al * h * u, INK, .08); D.big('0', X2 + (v ? 1.9 : 2.4), Y, .78, al * h * u); }
    },

    4(t) {
      const v = D.v, s = SC[4].t0, b1 = dbt(4, 1), b2 = dbt(4, 2), b3 = dbt(4, 3), a = scene(t, s, b1), c = scene(t, b1, b3), d = scene(t, b3);
      if (a > 0) { const Z = v ? [0, 2.4] : [-5, .4], C = v ? [0, -2.6] : [5, .4], k = mod((t - s) * .42, 1); D.ball('Zn', Z[0], Z[1], 1.15, a, k > .25 ? 'Zn²⁺' : 'Zn', { ombre: 1, ts: .7 }); D.ball(k > .75 ? 'Cu' : CU2, C[0], C[1], 1.15, a, k > .75 ? 'Cu' : 'Cu²⁺', { ombre: 1, ts: .7 }); for (const i of [0, 1]) El.saut([Z[0] + (v ? .5 : 1), Z[1] + (v ? -1 : .3 - i * .6)], [C[0] + (v ? .5 : -1), C[1] + (v ? 1 : .3 - i * .6)], cl((k - .14 - i * .06) / .55), a, v ? -.25 : -.18, 2);
        lab(_('oxydation', 'oxidation'), v ? -3.3 : -5, v ? 2.4 : -1.7, a, El.OX, .54); lab(_('réduction', 'reduction'), v ? -3.3 : 5, v ? -2.6 : -1.7, a, El.RE, .54); lab(_('réaction redox', 'redox reaction'), 0, v ? 4.8 : 3.3, a * seg(t, T.redox - .1, T.redox + .3), El.OR, .6); }
      if (c > 0) { const k = seg(t, T.barres - .3, T.barres + .2), f = seg(t, T.seul - .3, T.seul + .3), z = v ? .66 : .86, Y = v ? 3.6 : 2.9, m = seg(t, b2 - .1, b2 + .4); Ch.eq('Zn → Zn²⁺ + 2 e⁻', 0, Y, z, c, { c: { 'e⁻': '#b07400' }, larg: 10 }); Ch.eq('Cu²⁺ + 2 e⁻ → Cu', 0, Y - z * 1.75, z, c, { c: { 'e⁻': '#b07400' }, larg: 10 }); 
        if (k > 0) for (const [str, y] of [['Zn → Zn²⁺ + 2 e⁻', Y], ['Cu²⁺ + 2 e⁻ → Cu', Y - z * 1.75]]) { const q = Ch.eq(str, 0, y, z, 0, { larg: 10 })['e⁻']; D.ligne([[q[0] - z * 1.15, y - z * .42], [q[0] + z * .62, y + z * .42]], RED, .11, c, { k }); }
        D.ligne([[v ? -4.4 : -6, Y - z * 2.85], [v ? 4.4 : 6, Y - z * 2.85]], INK, .07, c * f); const q = Ch.eq('Zn + Cu²⁺ → Zn²⁺ + Cu', 0, Y - z * 4.05, z * 1.08, c * f, { larg: v ? 10.4 : 14 });
        if (m > 0) { const Ys = v ? -2.6 : -2.6, u = seg(t, T.spect - .3, T.spect + .2); for (let i = 0; i < 3; i++) { const a_ = Ch.errer(i, t, .18); Ch.ion('SO₄²⁻', (i - 1) * (v ? 2.6 : 3.2) + a_[0], Ys + a_[1], .72, c * m, '#c9a21f'); } lab(_('ions spectateurs', 'spectator ions'), 0, Ys - 1.45, c * u, '#ffe7ad', .5); } }
      if (d > 0) { /* aluminium: 2 x 3 = 3 x 2 */
        const r = v ? .62 : .78, XA = v ? -3.6 : -6.4, XB = v ? 3.6 : 6.4, n = seg(t, T.al - .3, T.al + .2), m = seg(t, T.cu - .3, T.cu + .2), g = seg(t, T.cu + .3, T.cu + 1.9), y0 = v ? 2.2 : .6;
        for (const i of [0, 1]) { const y = y0 + (i ? -1 : 1) * (v ? 1.5 : 1.35); D.ball('Al', XA, y, r, d * n, g > .3 ? 'Al³⁺' : 'Al', { ombre: 1, ts: .75 }); } for (const i of [0, 1, 2]) { const y = y0 + (1 - i) * (v ? 2.05 : 1.95), col = seg(g, .5 + i * .15, .6 + i * .15) > .5; D.ball(col ? 'Cu' : CU2, XB, y, r * .95, d * m, col ? 'Cu' : 'Cu²⁺', { ombre: 1, ts: .75 }); }
        for (let i = 0; i < 6; i++) { const A = Math.floor(i / 3), y = y0 + (A ? -1 : 1) * (v ? 1.5 : 1.35) + ((i % 3) - 1) * -.45, C = Math.floor(i / 2), y2 = y0 + (1 - C) * (v ? 2.05 : 1.95) + (i % 2 ? -.24 : .24), u = seg(g, .04 * i, .72 + .04 * i), p = mix([XA + r + .45, y], [XB - r - .15, y2], u); El.e(p[0], p[1], d * n * (1 - seg(u, .9, 1)), v ? 1.15 : 1.3); }
        const f = seg(t, T.cu + 1.6, T.cu + 2.2), Y = v ? -3.4 : -2.9; lab(_('2 × 3 électrons', '2 × 3 electrons'), XA + (v ? .9 : 0), y0 - (v ? 3.6 : 2.75), d * n, El.OX, .46); lab(_('3 × 2 électrons', '3 × 2 electrons'), XB - (v ? .9 : 0), y0 - (v ? 3.6 : 3.2), d * m, El.RE, .46); Ch.eq('2 Al + 3 Cu²⁺ → 2 Al³⁺ + 3 Cu', 0, v ? -3.3 : -3.6, v ? .66 : .8, d * f, { larg: v ? 10.4 : 16 }); }
    },

    5(t) {
      const v = D.v, s = SC[5].t0, al = scene(t, s), Z = v ? [0, 3.0] : [-5.2, .9], C = v ? [0, -2.4] : [5.2, .9], k = mod((t - s) * .36, 1), n1 = seg(t, T.reducteur - .2, T.reducteur + .3), n2 = seg(t, T.oxydant - .2, T.oxydant + .3), x = seg(t, T.croisent - .3, T.croisent + .4), r = v ? 1.15 : 1.4;
      D.ball('Zn', Z[0], Z[1], r, al, k > .25 ? 'Zn²⁺' : 'Zn', { ombre: 1, ts: .7 }); D.ball(k > .75 ? 'Cu' : CU2, C[0], C[1], r, al, k > .75 ? 'Cu' : 'Cu²⁺', { ombre: 1, ts: .7 }); for (const i of [0, 1]) El.saut([Z[0] + (v ? .4 - i * .8 : r), Z[1] - (v ? r : .3 - i * .6)], [C[0] + (v ? .4 - i * .8 : -r), C[1] + (v ? r : -.3 + i * .6)], cl((k - .14 - i * .06) / .55), al, v ? 0 : -.18, 2);
      if (v) { lab(_('agent réducteur', 'reducing agent'), 0, 4.95, al * n1, El.OX, .54); lab(_('agent oxydant', 'oxidizing agent'), 0, -4.4, al * n2, El.RE, .54); lab(_('il est oxydé', 'it is oxidized'), 3.6, 3.0, al * x, '#ffffff', .44); lab(_('il est réduit', 'it is reduced'), 3.6, -2.4, al * x, '#ffffff', .44); lab(_('il donne', 'it gives'), -3.6, 3.0, al * n1, '#ffe08a', .44); lab(_('il prend', 'it takes'), -3.6, -2.4, al * n2, '#ffe08a', .44); }
      else { lab(_('agent réducteur', 'reducing agent'), -5.2, 3.15, al * n1, El.OX, .62); lab(_('agent oxydant', 'oxidizing agent'), 5.2, 3.15, al * n2, El.RE, .62); lab(_('il donne des électrons', 'it gives electrons'), -5.2, -1.3, al * n1, '#ffe08a', .48); lab(_('il prend des électrons', 'it takes electrons'), 5.2, -1.3, al * n2, '#ffe08a', .48); lab(_('il est donc oxydé', 'so it is oxidized'), -5.2, -2.6, al * x, '#ffffff', .52); lab(_('il est donc réduit', 'so it is reduced'), 5.2, -2.6, al * x, '#ffffff', .52); }
    },

    6(t) {
      const v = D.v, s = SC[6].t0, b2 = dbt(6, 2), a = scene(t, s, b2), c = scene(t, b2);
      const paire = (A, B, nA, nB, cA, cB, ne, x, y, r, k, al, dx) => { D.ball(cA, x - dx, y, r * (k > .5 ? .8 : 1), al, k > .4 ? nA[1] : nA[0], { ombre: 1, ts: .72 }); D.ball(cB, x + dx, y, r * (k > .5 ? 1.12 : .9), al, k > .7 ? nB[1] : nB[0], { ombre: 1, ts: .72 }); for (let i = 0; i < ne; i++) { const o = (i - (ne - 1) / 2) * .55; const u = cl((k - .15 - i * .06) / .5); El.saut([x - dx + r, y + o], [x + dx - r, y + o], u, al, -.2, 1.8); if (k < .15) El.e(x - dx + r + .2, y + o, al, 1.5); } };
      if (a > 0) { const k = seg(t, T.o - .2, T.o + 1.8), y = v ? -1.6 : -.6, X = v ? 0 : 3.6, f = seg(t, T.mg - .5, T.mg); Ch.flamme(v ? 0 : -7.2, v ? 2.4 : -1.6, v ? 2.6 : 4.2, t, a * f); D.pic('halo', v ? 0 : -7.2, v ? 3.4 : -.4, v ? 5 : 7.4, a * f * .8); D.ligne(v ? [[-2.4, 1.6], [-.2, 2.7]] : [[-10, -3.2], [-7.4, -1.3]], '#aeb6c4', .22, a); lab(_('ruban de magnésium', 'magnesium ribbon'), v ? 0 : -7.2, v ? .95 : -3.5, a * f, '#e4e6ee', .46); paire('Mg', 'O', ['Mg', 'Mg²⁺'], ['O', 'O²⁻'], '#7f9e6a', '#e0241c', 2, X, y, v ? 1.05 : 1.3, k, a, v ? 2.5 : 3.0); Ch.eq('2 Mg + O₂ → 2 MgO', X, y - (v ? 2.2 : 2.4), v ? .62 : .72, a * seg(k, .7, 1), { larg: 9.5 }); lab(_('oxydation, d’abord « avec l’oxygène »', 'oxidation, first “with oxygen”'), X, v ? 5.0 : 3.0, a * seg(t, T.avec - .1, T.avec + .3), El.OX, v ? .42 : .5); }
      if (c > 0) { const k = seg(t, T.cl - .1, T.cl + 1.4), y = v ? 2.0 : .9, X = v ? 0 : -3.6, f = seg(t, T.sel - .4, T.sel + .2); paire('Na', 'Cl', ['Na', 'Na⁺'], ['Cl', 'Cl⁻'], '#8a4fe0', '#1fa855', 1, X, y, v ? 1.05 : 1.3, k, c, v ? 2.5 : 3.0); Ch.eq('2 Na + Cl₂ → 2 NaCl', X, y - (v ? 2.2 : 2.7), v ? .62 : .72, c * seg(k, .7, 1), { larg: 9.5 }); lab(_('sans oxygène', 'without oxygen'), X, v ? 4.9 : 3.2, c * seg(k, .7, 1), El.OR, .52);
        const x0 = v ? -1.4 : 5.8, y0 = v ? -4.5 : -2.1, r = v ? .46 : .58; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const n = (i + j) % 2, e = seg(f, .05 * i, .5 + .1 * j); D.ball(n ? 'Cl' : 'Na', x0 + i * r * 1.75, y0 + j * r * 1.75, n ? r : r * .74, c * e, n ? 'Cl⁻' : 'Na⁺', { ts: .72 }); } if (!v) lab(_('sel de table', 'table salt'), x0 + r * 2.6, y0 - 1.25, c * f, '#ffffff', .46); }
    },

    7(t) {
      const v = D.v, s = SC[7].t0, b1 = dbt(7, 1), b2 = dbt(7, 2), a = scene(t, s, b1), c = scene(t, b1, b2), d = scene(t, b2);
      if (a > 0) { const h = v ? 4.8 : 4.9, y = v ? -4.4 : -3.6, x = 0, k = seg(t, T.cl7 - .2, T.blanc + .6), u = seg(t, T.blanc - .4, T.blanc + 2); Ch.verre('becher', x, y, h, { al: a, niveau: .34 + .16 * k, couleur: melange('#d6e6f6', '#eef0f4', u), opaque: .5 + .3 * u, dans: (P, r) => { for (let i = 0; i < 46; i++) { const f = cl(u * 1.6 - hasard(i) * .6), X = x + (hasard(i + 9) - .5) * r * 1.8, Y = L(y + .48 * h, y + .06 * h + .12 * h * hasard(i + 3), mod(t * .1 + hasard(i + 5), 1) * f); D.ball_([X, Y], .10 + .10 * hasard(i + 1), '#ffffff', a * f * .95); } } });
        const V = Ch.verre.bind(Ch); if (k > .15 && k < .9) for (let i = 0; i < 4; i++) { const f = mod(t * 1.3 + i / 4, 1); Ch.goutte(.95 - .1 * f, L(v ? 2.0 : 2.2, y + .48 * h, f * f), .13, '#a9c9ea', a * bump(f, -.05, 1.03)); } if (k < 1) D.tourne(2.6, v ? 2.4 : 2.6, 1.72 * seg(t, T.ag, T.cl7), () => V('eprouvette', 2.6, 1.2, 3.0, { al: a * (1 - seg(k, .8, 1)), niveau: L(.55, .12, k), couleur: '#a9c9ea' })); lab('Ag⁺, NO₃⁻', v ? -3.4 : -4.6, v ? -2.2 : -2.0, a * seg(t, T.ag - .1, T.ag + .3), '#e4e6ee', .5); lab('Na⁺, Cl⁻', v ? 3.6 : 6.6, v ? 1.4 : 2.4, a * seg(t, T.cl7 - .1, T.cl7 + .3) * (1 - seg(u, .5, .9)), El.VERT, .5); lab(_('AgCl solide', 'solid AgCl'), v ? 0 : 4.6, v ? -5.1 : -2.4, a * seg(u, .3, .6), '#ffffff', .52); }
      if (c > 0) { const k = seg(t, T.collent - .4, T.collent + .5), y = v ? 1.2 : .5, r = 1.25, x = L(v ? 2.9 : 4.2, 1.18, k); D.ball('Ag', -x, y, r, c, 'Ag⁺', { ombre: 1, ts: .75 }); D.ball('Cl', x, y, r * 1.05, c, 'Cl⁻', { ombre: 1, ts: .75 }); const f = seg(t, T.memes - .2, T.memes + .3); lab(_('charge : 1+, toujours', 'charge: 1+, still'), v ? -2.7 : -3.9, y - 2.3, c * f, '#e4e6ee', v ? .42 : .48); lab(_('charge : 1−, toujours', 'charge: 1−, still'), v ? 2.7 : 3.9, y - 2.3, c * f, El.VERT, v ? .42 : .48); lab(_('pas de transfert d’électrons', 'no electron transfer'), 0, y + 2.7, c * f, '#ffffff', .52); }
      if (d > 0) { const L_ = [['Zn + Cu²⁺ → Zn²⁺ + Cu', 1, _('0 devient 2+, et 2+ devient 0', '0 becomes 2+, and 2+ becomes 0')], ['Ag⁺ + Cl⁻ → AgCl', 0, _('1+ et 1− ne changent pas', '1+ and 1− do not change')]]; L_.forEach(([e, r, m], i) => { const y = v ? 2.6 - i * 5.0 : 1.9 - i * 3.9, q = seg(t, T.avant - .3 + i * .7, T.avant + .2 + i * .7); D.carte(0, y, v ? 10.6 : 16.4, v ? 4.1 : 3.2, d); Ch.eq(e, v ? 0 : -2.6, y + (v ? 1.05 : .55), v ? .66 : .74, d, { larg: v ? 9.6 : 10.4 }); D.big(m, v ? 0 : -2.6, y - (v ? .15 : .75), v ? .42 : .48, d * q, { w: 600 }); lab(r ? _('redox', 'redox') : _('pas redox', 'not redox'), v ? 0 : 5.6, v ? y - 1.25 : y, d * seg(t, T.trans - .2 + i * .5, T.trans + .2 + i * .5), r ? El.VERT : '#e4e6ee', .56); }); }
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, al = scene(t, s), o = at('bilan', 0, 'oxy'), r = at('bilan', 0, 'red'), n = at('bilan', 1, 'nombre'), Z = v ? [0, 2.7] : [-5.2, .6], C = v ? [0, -2.3] : [5.2, .6], k = mod((t - s) * .4, 1), R = v ? 1.15 : 1.4;
      D.ball('Zn', Z[0], Z[1], R, al, k > .25 ? 'Zn²⁺' : 'Zn', { ombre: 1, ts: .7 }); D.ball(k > .75 ? 'Cu' : CU2, C[0], C[1], R, al, k > .75 ? 'Cu' : 'Cu²⁺', { ombre: 1, ts: .7 }); for (const i of [0, 1]) El.saut([Z[0] + (v ? .4 - i * .8 : R), Z[1] - (v ? R : .3 - i * .6)], [C[0] + (v ? .4 - i * .8 : -R), C[1] + (v ? R : -.3 + i * .6)], cl((k - .14 - i * .06) / .55), al, v ? 0 : -.18, 2);
      lab(_('oxydation', 'oxidation'), Z[0], v ? 4.7 : 2.8, al * seg(t, o - .1, o + .3), El.OX, .6); lab(_('réduction', 'reduction'), C[0], v ? -4.3 : 2.8, al * seg(t, r - .1, r + .3), El.RE, .6); lab(_('2 électrons perdus = 2 électrons gagnés', '2 electrons lost = 2 electrons gained'), 0, v ? -5.2 : -2.6, al * seg(t, n - .1, n + .3), '#ffe08a', v ? .42 : .56);
    }
  };
}
