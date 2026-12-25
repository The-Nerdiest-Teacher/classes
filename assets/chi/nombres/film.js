/* an oxidation number on its plate: red above zero, blue below, grey for zero */
const noTexte = n => typeof n === 'string' ? n : n > 0 ? '+' + n : n < 0 ? '−' + -n : '0';
const etiq = (n, x, y, al = 1, size = .5, o = {}) => { if (al < .02) return; const c = n === '?' ? '#ffe08a' : n > 0 ? '#ffb3aa' : n < 0 ? '#a9c2ff' : '#d5d9e4'; D.pill(noTexte(n), x, y, { al, size, bg: c, w: 750, ...o }); };

function creerFilm({ at, SC, _, LG }) {
  const T = {
    gaz: at(0, 0, 'gaz'), ion0: at(0, 0, 'ion'), partages: at(0, 1, 'partages'), no: at(0, 2, 'no'),
    neutre: at(1, 0, 'neutre'), zero1: at(1, 0, 'zero'), charge1: at(1, 1, 'charge'), mg: at(1, 1, 'mg'), cl: at(1, 1, 'cl'), avant1: at(1, 2, 'avant'),
    eau: at(2, 0, 'eau'), part: at(2, 0, 'part'), tire: at(2, 1, 'tire'), o2: at(2, 2, 'o'), h2: at(2, 2, 'h'), vraie: at(2, 3, 'vraie'), tenir: at(2, 3, 'tenir'),
    element: at(3, 0, 'element'), oo: at(3, 0, 'o2'), h3: at(3, 1, 'h'), o3: at(3, 1, 'o'), exc: at(3, 2, 'exc'), per: at(3, 2, 'peroxydes'), hyd: at(3, 3, 'hydrures'),
    zero4: at(4, 0, 'zero'), acide: at(4, 1, 'acide'), h4: at(4, 1, 'h'), o4: at(4, 1, 'o'), soufre: at(4, 2, 'soufre'), six4: at(4, 2, 'six'), charge4: at(4, 3, 'charge'), mn: at(4, 3, 'mn'),
    brule: at(5, 0, 'brule'), avant5: at(5, 0, 'avant'), apres5: at(5, 0, 'apres'), moins: at(5, 1, 'moins'), plus: at(5, 1, 'plus'), monte: at(5, 1, 'monte'), zero5: at(5, 2, 'zero'), descend: at(5, 2, 'descend'), redox: at(5, 3, 'redox'),
    plusieurs: at(6, 0, 'plusieurs'), couleur: at(6, 0, 'couleur'), K: ['sept', 'six', 'quatre', 'deux'].map(m => at(6, 1, m)), romains: at(6, 2, 'romains'), fe: at(6, 2, 'fe'),
    orange: at(7, 0, 'orange'), six7: at(7, 0, 'six'), donne: at(7, 1, 'donne'), trois: at(7, 1, 'trois'), vert: at(7, 1, 'vert'), longue: at(7, 2, 'longue')
  };
  const dbt = (n, i = 0) => SC[n].beats[i].t0, scene = (t, a, b) => seg(t, a - .1, a + .45) * (b == null ? 1 : 1 - seg(t, b - .35, b + .05)), lab = El.label.bind(El), a_ = (t, m) => seg(t, m - .2, m + .25);
  /* a formula in big letters, with a number above each element. P = [[text, number, moment], ...] */
  const formule = (P, x, y, size, t, al, o = {}) => { const w = P.map(([s]) => D.width(s, size * D.u, 700) / D.u), W = w.reduce((a, b) => a + b, 0) + (P.length - 1) * (o.e ?? .12) * size; let X = x - W / 2; const R = []; P.forEach(([s, n, m], i) => { const c = X + w[i] / 2; D.big(s, c, y, size, al, { note: false }); R.push(c); if (n != null) etiq(n, c - (/[₀-₉]/.test(s) ? size * .14 : 0), y + size * 1.12, al * (m == null ? 1 : a_(t, m)), o.te || size * .52); X += w[i] + (o.e ?? .12) * size; }); if (o.charge) D.big(o.charge, X + size * .1, y + size * .42, size * .62, al, { note: false }); return R; };

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, al = scene(t, s), z = v ? 1.1 : 1.15, y1 = v ? 1.2 : .5, r = .3 * Math.sin(t * .7), f = 1 - .75 * a_(t, T.partages), X = v ? [-3.6, -.9, 2.6, 0] : [-4.8, -.7, 4.6, 8.0], q = a_(t, T.no);
      Ch.flamme(v ? 0 : -9, v ? 2.7 : -2.6, v ? 2.4 : 4.6, t, al, true); D.pic('halo', v ? 0 : -9, v ? 3.5 : -1.4, 4, al * .25);
      Ch.mol3('methane', X[0], v ? .4 : .6, { z, ry: t * .5, al }); for (const i of [0, 1]) Ch.mol3('dioxygene', v ? -3.4 + i * 0 : X[1], v ? -2.6 - i * 1.7 : 1.9 - i * 2.8, { z, ry: .5 + r, al }); 
      Ch.fleche(v ? -1.2 : 1.5, v ? .6 : 2.9, v ? -1.4 : .5, '→', al, .10); Ch.mol3('co2', v ? 3.2 : 5.0, v ? .4 : .5, { z: z * .95, ry: .5 + r, al }); for (const i of [0, 1]) Ch.mol3('eau', v ? 3.2 : 8.6, v ? -2.4 - i * 1.8 : 1.8 - i * 2.8, { z: z * .95, ry: r, al });
      lab(_('pas d’ions', 'no ions'), v ? 0 : 1.1, v ? -5.2 : -3.4, al * vuEntre(t, T.ion0, dbt(0, 1) + .2), '#ffffff', .52); lab(_('électrons partagés', 'shared electrons'), v ? 0 : 1.1, v ? -5.2 : -3.4, al * vuEntre(t, T.partages, T.no - .3), '#ffe08a', .52); lab(_('nombre d’oxydation', 'oxidation number'), v ? 0 : 1.1, v ? -5.2 : -3.4, al * q, El.OR, .6);
      etiq('?', v ? -3.6 : X[0], v ? 2.1 : 2.6, al * q, .56); etiq('?', v ? 3.2 : 5.0, v ? 1.9 : 2.0, al * q, .56);
    },

    1(t) {
      const v = D.v, s = SC[1].t0, al = scene(t, s), b1 = dbt(1, 1), P = v ? [[0, 3.4], [-2.7, -1.0], [2.7, -1.0]] : [[-6.6, .6], [0, .6], [6.6, .6]], r = v ? 1.05 : 1.35, m = a_(t, T.mg), c = a_(t, T.cl), k = seg(t, b1 - .1, b1 + .4);
      D.ball('Mg', P[0][0], P[0][1], r, al, 'Mg', { ombre: 1, ts: .7 }); etiq(0, v ? 2.6 : P[0][0], v ? 3.4 : P[0][1] + 2.3, al * a_(t, T.zero1), .72); lab(_('atome neutre', 'neutral atom'), v ? -3.4 : P[0][0], v ? 3.4 : P[0][1] - 2.2, al, '#ffffff', .46);
      D.ball('Mg', P[1][0], P[1][1], r * .85, al * k, 'Mg²⁺', { ombre: 1, ts: .7 }); D.ball('Cl', P[2][0], P[2][1], r * 1.1, al * k, 'Cl⁻', { ombre: 1, ts: .7 }); etiq(2, P[1][0], P[1][1] + (v ? 1.9 : 2.3), al * m, .72); etiq(-1, P[2][0], P[2][1] + (v ? 1.9 : 2.3), al * c, .72); lab(_('il lui manque 2 électrons', 'it is missing 2 electrons'), P[1][0], P[1][1] - (v ? 1.7 : 2.2), al * m, '#ffffff', v ? .36 : .46); lab(_('il en a 1 de plus', 'it has 1 extra'), P[2][0], P[2][1] - (v ? 1.7 : 2.2), al * c, '#ffffff', v ? .36 : .46);
      const n = a_(t, T.avant1); if (n > 0) { const Y = v ? -4.4 : -3.3; lab(_('nombre d’oxydation : +2', 'oxidation number: +2'), v ? 0 : -4.2, v ? -3.9 : Y, al * n, '#ffb3aa', .5); lab(_('charge de l’ion : 2+', 'charge of the ion: 2+'), v ? 0 : 4.2, v ? -5.1 : Y, al * n, '#e4e6ee', .5); }
    },

    2(t) {
      const v = D.v, s = SC[2].t0, al = scene(t, s), k = seg(t, T.tire - .5, T.tire + .6), f = seg(t, T.vraie - .3, T.vraie + .3), O = [0, v ? 1.3 : .9], H = v ? [[-3.3, -1.2], [3.3, -1.2]] : [[-4.3, -1.5], [4.3, -1.5]], R = v ? 1.45 : 1.5, rh = .95;
      for (const h of H) { D.bond(O, h, 1, al, .22); } D.ball('O', O[0], O[1], R, al, 'O', { ombre: 1, ts: .8 }); H.forEach(h => D.ball('H', h[0], h[1], rh, al, 'H', { ombre: 1, ts: .8 }));
      H.forEach((h, i) => { const l = Math.hypot(h[0] - O[0], h[1] - O[1]), ux = (h[0] - O[0]) / l, uy = (h[1] - O[1]) / l, d = L((R + l - rh) / 2, R + .32, k), n = a_(t, T.part) * al; for (const q of [-1, 1]) El.e(O[0] + ux * d - uy * q * .30, O[1] + uy * d + ux * q * .30, n, 1.5); });
      const nuage = seg(t, T.tire, T.tire + .6) * (1 - seg(t, T.o2 + 1.4, T.o2 + 2)); if (nuage > 0) D.place(O[0], O[1], R + .75, al * nuage * .6, t);
      etiq(-2, O[0], O[1] + (v ? 2.35 : 2.3), al * a_(t, T.o2), .74); H.forEach((h, i) => etiq(1, h[0] + (v ? 0 : (i ? 1 : -1) * 1.9), h[1] - (v ? 1.6 : 0), al * a_(t, T.h2 + i * .2), .74));
      lab(_('2 électrons de plus', '2 extra electrons'), O[0] + (v ? 0 : 4.6), v ? 4.9 : 2.6, al * a_(t, T.o2 + .3) * (1 - f), '#ffffff', .46); lab(_('1 de moins', '1 fewer'), v ? 0 : 0, v ? -2.9 : -2.9, al * a_(t, T.h2 + .4) * (1 - f), '#ffffff', .46);
      lab(_('pas une vraie charge, un compte', 'not a real charge, a tally'), 0, v ? -4.3 : -3.3, al * f, El.OR, .54);
    },

    3(t) {
      const v = D.v, s = SC[3].t0, b1 = dbt(3, 1), b2 = dbt(3, 2), b3 = dbt(3, 3), a = scene(t, s, b1), c = scene(t, b1, b2), d = scene(t, b2);
      if (a > 0) { const r = v ? .8 : .95, q = a_(t, T.oo), P = v ? [[-2.6, 3.0], [2.6, 3.0], [0, -1.8]] : [[-6.9, .5], [-1.0, .5], [6.1, .3]]; for (const [i, n] of [[0, 'O'], [1, 'H']]) { for (const e of [-1, 1]) D.ball(n, P[i][0] + e * r * (i ? .68 : .92), P[i][1], i ? r * .78 : r, a, n, { ombre: 1, ts: .8 }); etiq(0, P[i][0], P[i][1] + 1.75, a * q, .6); } for (let i = 0; i < 8; i++) { const w = i / 8 * 6.2832 + .2, R = v ? 1.75 : 1.8; D.ball('S', P[2][0] + Math.cos(w) * R, P[2][1] + Math.sin(w) * R * (i % 2 ? .88 : 1.08), v ? .66 : .7, a, 'S', { ombre: 1, ts: .85 }); } etiq(0, P[2][0], P[2][1], a * q, .6); D.big('O₂', P[0][0], P[0][1] - 1.6, .56, a); D.big('H₂', P[1][0], P[1][1] - 1.6, .56, a); D.big('S₈', P[2][0] + (v ? 3.2 : 3.4), P[2][1], .56, a); }
      if (c > 0) { const h = a_(t, T.h3), o = a_(t, T.o3), M = v ? [[-2.8, 2.6, 'methane', 'CH₄'], [2.8, 2.6, 'ammoniac', 'NH₃'], [-2.8, -2.4, 'eau', 'H₂O'], [2.8, -2.4, 'co2', 'CO₂']] : [[-7.8, .9, 'methane', 'CH₄'], [-2.7, .9, 'ammoniac', 'NH₃'], [2.7, .9, 'eau', 'H₂O'], [7.8, .9, 'co2', 'CO₂']]; M.forEach(([x, y, n, f], i) => { const P = Ch.mol3(n, x, y, { z: v ? 1.2 : 1.35, ry: .3 * Math.sin(t * .8 + i), al: c, marque: h > .02 && o < .5 ? [P_(n, 'H'), '#ff8f84', .6 * h] : o > .02 ? [P_(n, 'O'), '#7f9dff', .6 * o] : null }); D.big(f, x, y - 2.3, .54, c); if (i < 3 && !(i === 2 && o > .5)) etiq(1, x + (v ? 1.6 : 1.7), y + 1.35, c * h * (i === 2 ? 1 - o : 1), .5); if (i > 1) etiq(-2, x + (i === 2 ? (v ? 1.6 : 1.7) : 0), y + (i === 2 ? 1.35 : 1.4), c * o, .5); }); lab(_('hydrogène : +1', 'hydrogen: +1'), v ? 0 : -4, v ? 5.1 : -3.3, c * h, '#ffb3aa', .54); lab(_('oxygène : −2', 'oxygen: −2'), v ? 0 : 5.2, v ? -5.2 : -3.3, c * o, '#a9c2ff', .54); }
      if (d > 0) { const p = seg(t, b2 - .1, b2 + .4), pn = a_(t, T.per), h0 = seg(t, b3 - .1, b3 + .4), h = a_(t, T.hyd), r = v ? .95 : 1.05, X = v ? 0 : -5.2, Y = v ? 2.6 : .5, X2 = v ? 0 : 5.4, Y2 = v ? -2.6 : .5; lab(_('exceptions', 'exceptions'), 0, v ? 5.2 : 3.5, d * a_(t, T.exc), El.OR, .58);
        const O = [[X - r * .92, Y], [X + r * .92, Y]], H = [[X - r * 2.2, Y + r * .95], [X + r * 2.2, Y - r * .95]]; O.forEach((o, i) => D.bond(o, H[i], 1, d * p, .2)); H.forEach(q => D.ball('H', q[0], q[1], r * .62, d * p, 'H', { ombre: 1 })); O.forEach(q => D.ball('O', q[0], q[1], r, d * p, 'O', { ombre: 1, ts: .8 })); O.forEach((q, i) => etiq(-1, q[0], q[1] + 1.55, d * pn, .6)); lab(_('peroxyde, H₂O₂', 'peroxide, H₂O₂'), X, Y - 2.1, d * p, '#ffffff', .5);
        D.ball('Na', X2 - r * .95, Y2, r * .85, d * h0, 'Na⁺', { ombre: 1, ts: .75 }); D.ball('H', X2 + r * .95, Y2, r * 1.0, d * h0, 'H⁻', { ombre: 1, ts: .8 }); etiq(1, X2 - r * .95, Y2 + 1.55, d * h, .6); etiq(-1, X2 + r * .95, Y2 + 1.55, d * h, .6); lab(_('hydrure, NaH', 'hydride, NaH'), X2, Y2 - 2.1, d * h0, '#ffffff', .5); }
    },

    4(t) {
      const v = D.v, s = SC[4].t0, b1 = dbt(4, 1), b3 = dbt(4, 3), a = scene(t, s, b1), c = scene(t, b1, b3), d = scene(t, b3);
      /* columns that go up (+) and down (−) from a line: they must balance */
      const bilan_ = (x, y, w, h, cols, al, fin, max) => { D.ligne([[x - w / 2, y], [x + w / 2, y]], INK, .07, al); const u = h / max; let hp = 0, hm = 0; const X1 = x - w * .2, X2 = x + w * .2, bw = w * .30; for (const [n, val, k, c, tc] of cols) { if (k < .01) continue; const H = Math.abs(val) * u * k, up = val > 0, y0 = up ? y + hp : y - hm, X = up ? X1 : X2; D.plaque(X, y0 + (up ? 1 : -1) * H / 2, bw, H - .05, c, al, .08); if (H > .42) D.big(n, X, y0 + (up ? 1 : -1) * H / 2, .42, al * seg(k, .5, 1), { c: tc || '#fff', note: false, w: 700 }); if (up) hp += H; else hm += H; } };
      if (a > 0) { const q = a_(t, T.zero4), M = v ? 1.25 : 1.6; Ch.mol3('eau', v ? 0 : -4.6, v ? 2.0 : .5, { z: M * 1.3, ry: .3 * Math.sin(t * .8), al: a }); etiq(1, v ? -2.6 : -8.0, v ? .6 : -1.0, a, .56); etiq(1, v ? 2.6 : -1.2, v ? .6 : -1.0, a, .56); etiq(-2, v ? 0 : -4.6, v ? 4.6 : 3.0, a, .56); D.big(_('1 + 1 − 2 = 0', '1 + 1 − 2 = 0'), v ? 0 : 4.9, v ? -2.9 : .5, v ? .8 : 1.0, a * q); }
      if (c > 0) { const X = v ? 0 : -4.6, Y = v ? 3.2 : .9, s1 = a_(t, T.six4); formule([['H₂', 1, T.h4], ['S', s1 > .5 ? 6 : '?', T.h4 - .6], ['O₄', -2, T.o4]], X, Y, v ? 1.35 : 1.7, t, c, { e: .42, te: v ? .62 : .8 }); const k1 = seg(t, T.h4 - .2, T.h4 + .5), k2 = seg(t, T.o4 - .2, T.o4 + .7), k3 = seg(t, T.soufre - .2, T.six4 + .3); if (!v) { lab('2 × (+1) = +2', X - 2.4, -1.4, c * k1, '#ffb3aa', .48); lab('4 × (−2) = −8', X + 2.4, -1.4, c * k2, '#a9c2ff', .48); lab('+6', X, -2.7, c * k3, '#ffb3aa', .56); }
        bilan_(v ? 0 : 5.0, v ? -2.0 : 0, v ? 7 : 6.4, v ? 3.0 : 3.4, [['H : +2', 2, k1, '#e28a80', INK], ['S : +6', 6, k3, '#d9a514', INK], ['O : −8', -8, k2, '#5b7fe0']], c, 0, 8); lab(_('somme = 0', 'sum = 0'), v ? 3.7 : 8.6, v ? .3 : 2.6, c * a_(t, T.six4 + .4), El.VERT, .46); }
      if (d > 0) { const X = v ? 0 : -4.6, Y = v ? 3.2 : .6, m = a_(t, T.mn), k1 = seg(t, b3 + .2, T.charge4), k2 = seg(t, T.mn - .2, T.mn + .6); formule([['Mn', m > .5 ? 7 : '?'], ['O₄', -2]], X - .2, Y, v ? 1.35 : 1.7, t, d, { charge: '−', e: .3, te: v ? .62 : .8 }); bilan_(v ? 0 : 5.0, v ? -2.0 : 0, v ? 7 : 6.4, v ? 3.0 : 3.4, [['Mn : +7', 7, k2, '#a02fb0'], ['O : −8', -8, k1, '#5b7fe0']], d, -1, 8); lab(_('somme = −1', 'sum = −1'), v ? 3.7 : 8.6, v ? .3 : 2.6, d * a_(t, T.mn + .5), El.VERT, .46); lab(_('la charge de l’ion', 'the charge of the ion'), X, Y - (v ? 1.6 : 2.0), d * a_(t, T.charge4), '#ffffff', .48); }
    },

    5(t) {
      const v = D.v, s = SC[5].t0, al = scene(t, s), z = v ? .74 : 1.05, Y = v ? 3.2 : 2.0, a1 = a_(t, T.avant5), a2 = a_(t, T.apres5), pb = [['CH₄', [[-4, -.42], [1, .30]], a1], ['+', null, 1], ['2 O₂', [[0, .15]], a1], ['→', null, 1], ['CO₂', [[4, -.40], [-2, .28]], a2], ['+', null, 1], ['2 H₂O', [[1, -.05], [-2, .75]], a2]];
      const w = pb.map(([m]) => m === '→' ? 2.0 * z : D.width(m, z * D.u, 650) / D.u), W = w.reduce((a, b) => a + b, 0) + 6 * .34 * z; let X = -W / 2; const place = {}; pb.forEach(([m, n, k], i) => { if (m === '→') Ch.fleche(X + .1, X + w[i] - .1, Y, '→', al, z * .085); else D.big(m, X + w[i] / 2, Y, z, al, { w: 650, note: false }); if (n) n.forEach(([q, d], j) => { const x = X + w[i] / 2 + d * w[i] * (v ? 1.35 : 1.05); place[m + j] = [x, Y + z * 1.15]; etiq(q, x, Y + z * (v ? 1.4 : 1.2), al * k, v ? .36 : .46); }); X += w[i] + .34 * z; });
      /* the scale: carbon climbs, oxygen goes down */
      const x0 = v ? 0 : 0, yb = v ? -4.7 : -3.6, h = v ? 6.0 : 4.3, Yn = n => yb + (n + 4) / 8 * h, k0 = seg(t, dbt(5, 1) - .2, dbt(5, 1) + .4) * al; for (let n = -4; n <= 4; n++) { D.ligne([[x0 - (v ? 3.6 : 4.6), Yn(n)], [x0 + (v ? 3.6 : 4.6), Yn(n)]], n ? '#c3cadb' : INK, n ? .035 : .06, k0); if (n % 2 === 0) D.big(noTexte(n), x0 - (v ? 4.2 : 5.3), Yn(n), .44, k0, { w: 650, note: false }); }
      const c = seg(t, T.moins + .3, T.monte), o = seg(t, T.zero5 + .2, T.descend), xc = x0 - (v ? 1.7 : 2.2), xo = x0 + (v ? 1.7 : 2.2), ko = seg(t, dbt(5, 2) - .2, dbt(5, 2) + .3); if (c > .02) D.arrow(xc - .8, Yn(-4), xc - .8, Yn(L(-4, 4, c)) - .1, k0, '#c2262e', .13); D.ball('C', xc, Yn(L(-4, 4, c)), .5, k0, 'C', { ombre: 1 }); if (o > .02) D.arrow(xo + .85, Yn(0), xo + .85, Yn(L(0, -2, o)) + .05, k0 * ko, '#1f55e0', .13); D.ball('O', xo, Yn(L(0, -2, o)), .5, k0 * ko, 'O', { ombre: 1 });
      lab(_('oxydé', 'oxidized'), v ? xc + .1 : -8.0, v ? Yn(1) : Yn(1), k0 * a_(t, T.monte), El.OX, .54); lab(_('réduit', 'reduced'), v ? xo - .4 : 8.0, v ? Yn(1.6) : Yn(1), k0 * ko * a_(t, T.descend), El.RE, .54); lab(_('réaction redox', 'redox reaction'), v ? 0 : 8.0, v ? -5.4 : Yn(-3), al * a_(t, T.redox), El.OR, .54);
    },

    6(t) {
      const v = D.v, s = SC[6].t0, b2 = dbt(6, 2), a = scene(t, s, b2), c = scene(t, b2);
      if (a > 0) { const M = [[7, '#8e2aa8', 'MnO₄⁻'], [6, '#1f8f4e', 'MnO₄²⁻'], [4, '#e6dccb', 'MnO₂'], [2, '#f8e9ef', 'Mn²⁺']]; M.forEach(([n, col, f], i) => { const x = v ? -2.7 + (i % 2) * 5.4 : -7.8 + i * 5.2, y = v ? (i < 2 ? .6 : -4.6) : -2.5, h = v ? 3.6 : 4.4, k = Math.max(.16 * seg(t, s + i * .15, s + .5 + i * .15), a_(t, T.K[i])); Ch.verre('erlen', x, y, h, { al: a * k, niveau: .5, couleur: col, opaque: n > 5 ? .86 : .5, dans: (P, r) => { if (n === 4) for (let j = 0; j < 60; j++) { D.ball_([x + (hasard(j) - .5) * r * 2.5, y + (.02 + .13 * hasard(j + 7) * (1 - Math.abs(hasard(j) - .5))) * h], .09 + .08 * hasard(j + 2), j % 3 ? '#5a3a22' : '#3e2716', a * k); } } }); etiq(n, x + (v ? 1.6 : 1.8), y + h * .80, a * k, .6); D.big(f, x, y - .55, .5, a * k, { note: false }); }); }
      if (c > 0) { const x = v ? 0 : -4.8, y = v ? 1.2 : -1.0, n = v ? 90 : 90; D.pic('ombre', x, y - .75, 6.6, c * .4, 0, .2); for (let i = 0; i < n; i++) { const q = hasard(i + 3) - .5, r = .5 - Math.abs(q); D.ball_([x + q * 4.8, y - .6 + r * 2.6 * hasard(i + 40) + .1], .17 + .16 * hasard(i + 9), ['#a03a22', '#b9482a', '#8c2f1c', '#c65a36'][i % 4], c); } lab(_('oxyde de fer(III)', 'iron(III) oxide'), v ? 0 : 4.6, v ? -1.4 : 1.6, c, '#ffffff', v ? .66 : .74); const k = a_(t, T.romains); lab(_('III = +3', 'III = +3'), v ? 0 : 4.6, v ? -2.8 : .1, c * k, '#ffb3aa', .54); formule([['Fe₂', 3, T.fe], ['O₃', -2, T.fe]], v ? 0 : 4.6, v ? -5.0 : -2.4, v ? .95 : 1.05, t, c); }
    },

    7(t) {
      const v = D.v, s = SC[7].t0, al = scene(t, s), w = v ? 9.4 : 13, x = v ? 0 : 1.6, y = v ? 1.4 : .5, h = v ? 1.7 : 1.9, k = seg(t, T.donne - .4, T.vert), g = L(-.03, .34, k) + .40 * seg(t, T.longue - .8, T.longue + .5), N = 260;
      D.plaque(x, y, w, h, 'rgba(255,255,255,.75)', al, .8); D.coupe(() => D.rr(D.X(x - w / 2 + .06), D.Y(y + h / 2 - .06), (w - .12) * D.u, (h - .12) * D.u, .74 * D.u), () => { for (let i = 0; i < N; i++) { const a = hasard(i + 2), b = hasard(i + 500), X = x + (a - .5) * w * .97, vert = a < g + .05 * (hasard(i + 90) - .5); D.ball_([X, y + (b - .5) * h * .96], .15 + .07 * hasard(i + 30), vert ? ['#3f9a5c', '#2f8650', '#58ad70'][i % 3] : ['#ee7d1b', '#f4932f', '#dd6a10'][i % 3], al * .96); } }); D.cadreFin(x, y, w, h, al); D.plaque(x, y + h * .32, w * .9, .14, 'rgba(255,255,255,.55)', al, .07);
      for (let i = 0; i < 4; i++) { const f = mod(t * .22 + i / 4, 1), X0 = v ? -5.6 : -9.6, X = L(X0, x - w / 2 + g * w + .3, f), q = seg(t, dbt(7, 1) - .3, dbt(7, 1) + .4); Ch.mol3('ethanol', X, v ? 4.1 - .2 * i % 2 : y + (i % 2 ? .5 : -.5), { z: v ? .62 : .66, ry: t + i, al: al * q * bump(f, -.05, 1.05) * (v ? .95 : .95), lettres: false, ombre: false }); }
      if (v) D.arrow(-4.9, 3.0, L(-4.0, -1.5, .5), 3.0, al * seg(t, dbt(7, 1), dbt(7, 1) + .4), INK, .08); lab(_('éthanol de l’haleine', 'ethanol in the breath'), v ? -1.6 : -8.2, v ? 5.2 : 2.6, al * seg(t, dbt(7, 1) - .2, dbt(7, 1) + .3), '#ffffff', .44);
      const X1 = x - w / 2 + g * w / 2, X2 = x - w / 2 + (g + 1) / 2 * w; etiq(6, X2, y - h / 2 - .8, al * a_(t, T.six7), .6); etiq(3, X1, y - h / 2 - .8, al * a_(t, T.trois), .6); D.big('Cr₂O₇²⁻', X2, y - h / 2 - 1.8, .52, al * a_(t, T.six7), { note: false }); D.big('Cr³⁺', X1, y - h / 2 - 1.8, .52, al * a_(t, T.trois), { note: false });
      lab(_('le chrome est réduit, l’éthanol est oxydé', 'chromium is reduced, ethanol is oxidized'), 0, v ? -3.6 : -3.6, al * a_(t, T.vert) * (1 - a_(t, T.longue - .3)), El.OR, v ? .38 : .5); lab(_('davantage d’alcool, davantage de vert', 'more alcohol, more green'), 0, v ? -3.6 : -3.6, al * a_(t, T.longue + .1), El.VERT, v ? .38 : .5);
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, al = scene(t, s), m = x => at('bilan', 0, x), b1 = SC.bilan.beats[1].t0, up = at('bilan', 1, 'monte'), dn = at('bilan', 1, 'descend');
      const I = [[_('élément pur', 'pure element'), 0, m('z')], [_('hydrogène', 'hydrogen'), 1, m('h')], [_('oxygène', 'oxygen'), -2, m('o')], [_('la somme', 'the sum'), null, m('somme')]]; I.forEach(([n, q, mm], i) => { const y = v ? 4.6 - i * 1.35 : 2.8 - i * 1.6, x = v ? -1.2 : -6.0, k = al * a_(t, mm); D.big(n, x, y, .56, k, { al: 'right' }); if (q != null) etiq(q, x + 1.4, y, k, .58); else lab(_('= la charge', '= the charge'), x + 2.4, y, k, '#ffe08a', .5); });
      const X = v ? 0 : 5.4, Y = v ? -3.0 : -.2, H = v ? 1.7 : 2.6, k = seg(t, b1 - .1, b1 + .4) * al; for (const [e, mm, c, bg, n] of [[-1, up, '#c2262e', El.OX, _('oxydé', 'oxidized')], [1, dn, '#1f55e0', El.RE, _('réduit', 'reduced')]]) { const x = X + e * (v ? 2.4 : 2.4), q = seg(t, mm - .3, mm + .5); D.arrow(x, Y - (-e) * H * .8, x, Y + (-e) * L(-.8, .8, q) * H, k * seg(q, .12, .3), c, .26); lab(n, x, Y + (e < 0 ? -1 : -1) * (H * .8 + .9), k * a_(t, mm), bg, .56); }
    }
  };
}
/* shown between a and b */
const vuEntre = (t, a, b) => seg(t, a - .2, a + .2) * (1 - seg(t, b - .3, b));
/* the atoms of a molecule that have this name */
const P_ = (n, e) => MOL[n].a.map((q, i) => q[0] === e ? i : -1).filter(i => i >= 0);
