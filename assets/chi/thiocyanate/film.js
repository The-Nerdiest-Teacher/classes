/* [FeSCN²⁺] at equilibrium (K = 140), absorbance (4500 × concentration) and colour of the solution */
const TX = (f, s, K = 140) => { const b = K * (f + s) + 1; return (b - Math.sqrt(b * b - 4 * K * K * f * s)) / (2 * K); }, TA = x => 4500 * x, TC = (x, j = 1) => melange(j ? '#f6dc9a' : '#e6eefb', '#a81a0c', 1 - Math.exp(-x / 8e-5)), T5 = [1, 2, 3, 4, 5].map(i => TX(1e-3, i * 2e-4));
const To = {
  /* a tube in its rack: volumes v = [Fe, SCN, water] in mL out of 10, melange = 0 (just poured) to 1 (mixed), c = its colour in the end */
  tube(x, y, h, v, m, c, al = 1, L_ = 1.5) { const n = v[0] + v[1] + v[2]; Ch.verre('eprouvette', x, y, h, { al, larg: L_, niveau: n / 10 * .8, couleur: melange(v[1] > .02 ? '#f0c987' : '#f3d27a', c, m), opaque: .72 }); },
  portoir(x, y, w, h, al = 1) { if (al < .01) return; D.pic('ombre', x, y - .1, w * 1.2, al * .4, 0, .12); D.plaque(x, y + .12, w, .3, '#b98a56', al, .08); D.plaque(x, y + h, w, .26, '#c99b66', al, .08); for (const s of [-1, 1]) D.plaque(x + s * (w / 2 - .14), y + h / 2, .26, h, '#a87b49', al, .06); },
  /* colorimeter: lamp, tube seen from the side, detector with its number. w = whole width */
  appareil(x, y, w, A, c, t, al = 1, o = {}) {
    if (al < .01) return; const h = w * .34, T = 10 ** -A, xl = x - w * .40, xr = x + w * .36, b = '#3f7dff'; D.pic('ombre', x, y - h * .62, w * 1.2, al * .4, 0, .14); D.plaque(x, y - h * .52, w, h * .16, '#7d8aa6', al, .08); D.plaque(xl, y, w * .16, h * .9, '#4a5670', al, .15); D.plaque(xl + w * .085, y, w * .03, h * .34, '#dbe7ff', al, .04);
    D.plaque((xl + w * .1 + x) / 2, y, x - xl - w * .1, h * .22, b, al * .42, .02); D.plaque((x + xr - w * .12) / 2, y, xr - w * .12 - x, h * .22, b, al * .42 * T + al * .02, .02); const n = 12; for (let i = 0; i < n; i++) { const u = mod(t * .45 + i / n, 1), ok = (mod(i * 7, n) + .5) / n < T, X = L(xl + w * .1, xr - w * .13, u), Y = y + (hasard(i + 4) - .5) * h * .16; const stop = x + (hasard(i) - .5) * w * .07; if (ok || X < stop) D.ball_([X, Y], w * .008, '#ffffff', al); }
    Ch.verre('eprouvette', x, y - h * .46, h * 1.25, { al, larg: 1.55, niveau: .78, couleur: c, opaque: .75 }); D.plaque(xr + w * .005, y, w * .25, h * .9, '#4a5670', al, .15); D.plaque(xr + w * .005, y + h * .10, w * .20, h * .42, '#dff0e4', al, .06); D.big(o.dit ?? Ch.nombre(A, 2), xr + w * .005, y + h * .10, w * .062, al, { w: 750 }); D.big(_t('absorbance', 'absorbance'), xr + w * .005, y - h * .28, w * .030, al, { c: '#fff', w: 600, note: false });
  }
};
const _t = (f, e) => LG === 'en' ? e : f;

function creerFilm({ at, SC, _, LG }) {
  const { lab, vu, sc, tot, BLEU, ROUGE, VERT, OR } = Eq, dbt = (n, i = 0) => SC[n].beats[i].t0, F = '#9a5b00', S = '#23756d', R = '#a3170c', CE = { 'Fe³⁺': F, 'SCN⁻': S, 'FeSCN²⁺': R }, E = 'Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺', nb = (v, d) => Ch.nombre(v, d);
  /* a stream poured from a tilted small tube */
  const verse = (x, y, y0, c, al) => { if (al < .02) return; D.ligne([[x, y], [x, y0]], c, .13, al); Ch.goutte(x, y + .1, .14, c, al); };

  return {
    0(t) {
      const v = D.v, a = sc(t, SC[0].t0), th = at(0, 0, 'thio'), ro = at(0, 0, 'rouge'), tr = at(0, 1, 'trois'), vo = at(0, 2, 'voir'), k = seg(t, th - .1, ro + .5), h = v ? 5.4 : 5.6, X = v ? 0 : -5.6, Y = v ? -4.9 : -3.3;
      Ch.verre('becher', X, Y, h, { al: a, niveau: .44 + .14 * k, couleur: melange('#f3d27a', '#b3200f', ez(cl(k * 1.4 - .4))), opaque: .72 }); if (k > 0 && k < 1) verse(X + h * .16, Y + h * 1.12, Y + h * .55, '#cfe3df', a * bump(k, 0, 1) ** .4);
      const Z = v ? .62 : .84, ex = v ? 0 : 4.4, ey = v ? 4.5 : 2.2; Ch.eq(E, ex, ey, Z, a * tot(t, at(0, 0, 'fer')), { c: CE, al: i => i === 0 ? 1 : i < 3 ? tot(t, th) : tot(t, ro) }); const q = tot(t, tr), n = ['Fe³⁺', 'SCN⁻', 'FeSCN²⁺']; n.forEach((m, i) => { const x = ex + (i - 1) * (v ? 3.4 : 3.7), y = v ? 2.5 : -.1; lab('[' + m + '] = ?', x, y, a * tot(t, tr + i * .3), [OR, '#d3e9e5', ROUGE][i], v ? .42 : .5); }); if (t > vo - .5) D.big('?', X, Y + h * .28, 1.6, a * tot(t, vo), { c: '#ffffff', w: 800, note: false });
    },

    1(t) {
      const v = D.v, a = sc(t, SC[1].t0), fe = at(1, 0, 'fer'), sn = at(1, 0, 'scn'), pr = at(1, 1, 'prod'), fo = at(1, 2, 'foncee'), b2 = dbt(1, 2), g = seg(t, b2 - .3, b2 + .3), h = v ? 3.1 : 4.2, y = v ? .8 : -2.2, P = v ? 3.6 : 6.4;
      [['Fe³⁺', '#f3cf6b', fe, _('jaune pâle', 'pale yellow'), OR], ['SCN⁻', '#e9f1fb', sn, _('incolore', 'colourless'), '#d3e9e5'], ['FeSCN²⁺', '#b3200f', pr, _('rouge', 'red'), ROUGE]].forEach(([n, c, m, s, bg], i) => { const x = (i - 1) * P, q = a * L(.25, 1, tot(t, m)) * (1 - g); Ch.verre('becher', x, y, h, { al: q, niveau: .6, couleur: c, opaque: .68 }); lab(n, x, y + h + .75, a * tot(t, m) * (1 - g), bg, v ? .5 : .6); D.big(s, x, y - .75, v ? .42 : .5, a * tot(t, m) * (1 - g), { w: 600 }); });
      if (!v && g < 1) { D.big('+', -P / 2, y + h * .45, .8, a * (1 - g)); Ch.fleche(P / 2 - .55, P / 2 + .55, y + h * .45, '⇌', a * (1 - g), .07); } if (v) Ch.eq(E, 0, -1.9, .56, a * (1 - g), { c: CE });
      if (g > 0) { const W = v ? 5.2 : 8.8, H = v ? 4.6 : 5.0; [[2, -1], [7, 1]].forEach(([n, s]) => { const X = s * (v ? 2.8 : 5.0), Yb = v ? 1.9 : .5; Eq.ionsFe(X, Yb, W, H, 8, n, { al: a * g, t, ph: 0, r: v ? .28 : .34, fond: TC(n * 1.6e-5) }); D.plaque(X, v ? -1.4 : -2.75, W, .55, TC(n * 2.4e-5), a * g, .2); }); lab(_('peu de produit : pâle', 'little product: pale'), v ? -2.8 : -5, v ? -2.4 : -3.5, a * g * tot(t, fo - .4), '#ffffff', v ? .38 : .46); lab(_('beaucoup : foncé', 'a lot: dark'), v ? 2.8 : 5, v ? -2.4 : -3.5, a * g * tot(t, fo), ROUGE, v ? .38 : .46); if (v) D.ball_([-2, -4.6], .22, Eq.FER, a * g), D.big('Fe³⁺', -1.2, -4.6, .42, a * g), D.ball_([.6, -4.6], .22, Eq.THIO, a * g), D.big('SCN⁻', 1.5, -4.6, .42, a * g); }
    },

    2(t) {
      const v = D.v, a = sc(t, SC[2].t0), fe = at(2, 0, 'fer'), sn = at(2, 1, 'scn'), ea = at(2, 1, 'eau'), pa = at(2, 2, 'partout'), P = v ? 2.1 : 2.9, h = v ? 5.4 : 5.2, Y = v ? -.7 : -1.6, X = i => (i - 2) * P; To.portoir(0, Y - .12, P * 5 + .1, h * .62, a);
      for (let i = 0; i < 5; i++) { const kf = seg(t, fe - .9 + i * .16, fe - .1 + i * .16), ks = seg(t, sn - .8 + i * .18, sn + i * .18), ke = seg(t, ea - .4 + i * .16, ea + .5 + i * .16), V = [5 * kf, (i + 1) * ks, (4 - i) * ke], m = ez(cl(ks * 1.2 - .2)), c0 = TC(T5[i] * 10 / Math.max(6, V[0] + V[1] + V[2]) * .96); To.tube(X(i), Y, h, V, m, c0, a); for (const [k, c] of [[kf, '#f3c24a'], [ks, '#bcd9d4'], [ke, '#8ecbf5']]) if (k > .02 && k < .98) verse(X(i), Y + h + .5, Y + h * .08 * (V[0] + V[1] + V[2]) , c, a); }
      const s = v ? .42 : .48, r0 = v ? -1.55 : -2.3, dy = v ? .85 : .65, L0 = v ? -5.35 : -8.6; [['Fe³⁺', F, () => 5, fe], ['SCN⁻', S, i => i + 1, sn], [_('eau', 'water'), '#1f6fc0', i => 4 - i, ea]].forEach(([n, c, f, m], j) => { const q = a * tot(t, m), y = r0 - j * dy; if (!v) D.big(n, L0, y, s, q, { c, w: 750 }); for (let i = 0; i < 5; i++) D.big((v ? '' : '') + f(i) + (v ? '' : ' mL'), X(i), y, s, q, { c, w: 650 }); if (v) D.big(n + ' (mL)', 0, y - 0, 0.01, 0); });
      if (v) { [['Fe³⁺', F, fe], ['SCN⁻', S, sn], [_('eau', 'water'), '#1f6fc0', ea]].forEach(([n, c, m], j) => lab(n + ', mL', (j - 1) * 3.6, -4.55, a * tot(t, m), [OR, '#d3e9e5', BLEU][j], .42)); }
      const q = a * tot(t, pa), yl = Y + h * .8; D.ligne([[-P * 2.5, yl], [P * 2.5, yl]], '#c9187a', .07, q, { tirets: 1 }); lab('10 mL', v ? 0 : P * 2.5 + 1.0, v ? Y + h + .55 : yl, q, '#ffffff', .5);
    },

    3(t) {
      const v = D.v, a = sc(t, SC[3].t0), dj = at(3, 0, 'deja'), ex = at(3, 1, 'exces'), dr = at(3, 1, 'droite'), pr = at(3, 2, 'produit'), k = seg(t, ex - .5, ex + .8), n = L(2, 6, seg(t, ex, dr + .6)), W = v ? 10.2 : 11.5, H = v ? 5.0 : 5.2, X = v ? 0 : 4.2, Y = v ? 1.0 : .05;
      const N = 6, al2 = a * seg(t, dbt(3, 1) - .5, dbt(3, 1)); D.groupe(al2, () => { Eq.ionsFe(X, Y, W, H, N, n, { t, ph: 0, r: v ? .30 : .34, fond: TC(n * 2.2e-5), al: 1, ka: 0 }); for (let i = 0; i < 20; i++) { const p = Eq.vol(40 + i, t, W - 1, H - 1, .7), z = seg(t, ex - .6 + i * .05, ex + .1 + i * .05); if (z > 0) D.ball(Eq.FER, X + p[0], Y + L(H / 2 + 1, p[1], z), v ? .26 : .3, z * .8, ''); } });
      const xt = v ? 0 : -6.8, yt = v ? -4.9 : -3.2, h = v ? 0 : 5.8; if (!v) { To.portoir(xt, yt, 2.4, h * .6, a); To.tube(xt, yt + .1, h, [L(5, 9, k), 1, 0], 1, TC(L(6e-5, 2e-4, seg(t, ex, dr + .6))), a, 1.7); lab(_('étalon', 'standard'), xt, 3.25, a * tot(t, dj), OR, .5); } else { const q = 1 - seg(t, dbt(3, 1) - .5, dbt(3, 1)); To.portoir(0, -3.4, 2.6, 3.6, a * q); To.tube(0, -3.3, 6.2, [5, 1, 0], 1, TC(6e-5), a * q, 1.7); lab(_('étalon', 'standard'), 0, 4.1, a * tot(t, dj) * q, OR, .5); }
      const y = v ? 4.7 : 3.4; if (v) Ch.eq(E, 0, y - .1, .56, al2, { c: CE }); else Ch.eq(E, X, y - .15, .62, al2, { c: CE }); D.ligne([[X - 1.4, v ? -2.2 : -3.2], [X + 1.4, v ? -2.2 : -3.2]], GREEN, .2, a * vu(t, dr - .3, v ? null : dbt(3, 2) - .1), { fleche: 1 });
      const s = _('[FeSCN²⁺] ≈ 2,0 × 10⁻⁴ mol/L', '[FeSCN²⁺] ≈ 2.0 × 10⁻⁴ mol/L'); lab(_('quantité de produit connue', 'known amount of product'), X, v ? -4.6 : .3, a * vu(t, dj + .1, dbt(3, 1) - .1), ROUGE, v ? .46 : .54); lab(s, X, v ? -3.5 : -3.3, a * tot(t, pr), ROUGE, v ? .46 : .5);
    },

    4(t) {
      const v = D.v, a = sc(t, SC[4].t0), lu = at(4, 0, 'lumiere'), mo = at(4, 1, 'moins'), ab = at(4, 2, 'abs'), pp = at(4, 2, 'prop'), b1 = dbt(4, 1), k = seg(t, b1 - .1, mo + .2), c = L(T5[0], 2e-4, k), W = v ? 10.4 : 10.8, g = seg(t, dbt(4, 2) - .1, dbt(4, 2) + .5), X = v ? 0 : L(0, -4.8, g), Y = v ? L(.2, 2.6, g) : -.2, z = v ? 1 : L(1.35, 1, g); To.appareil(X, Y, W * z, TA(c), TC(c), t, a, { dit: t < ab - .3 ? '' : nb(TA(c), 2) });
      const h = W * z * .34; lab(_('lumière bleue', 'blue light'), X - W * z * (v ? .28 : .2), Y + h * .5 + (v ? .55 : .4), a * vu(t, lu - .1, dbt(4, 2) - .2), BLEU, v ? .44 : .5); lab(_('moins de lumière', 'less light'), X + W * z * (v ? .28 : .22), Y + h * .5 + (v ? .55 : .4), a * vu(t, mo - .2, dbt(4, 2) - .2), ROUGE, v ? .44 : .5);
      if (g > 0) { const G = D.graphe({ x: v ? .7 : 6.0, y: v ? -2.5 : .2, w: v ? 7.6 : 7.0, h: v ? 3.6 : 4.8, xmax: 2.4, ymax: 1.1, xs: [0, 1, 2], ys: [0, .5, 1], xt: v ? _('[FeSCN²⁺], 10⁻⁴ mol/L', '[FeSCN²⁺], 10⁻⁴ mol/L') : '[FeSCN²⁺], 10⁻⁴ mol/L', yt: _('Absorbance', 'Absorbance'), size: .4 }), q = a * g; G.axes(q); G.trace(x => .45 * x, R, 2.4 * lin(t, pp - .7, pp + .6), q, { w: .12 }); [T5[0], T5[2], T5[4], 2e-4].forEach((x, i) => G.point(x * 1e4, TA(x), TC(x), q * tot(t, ab + i * .2), .2)); }
    },

    5(t) {
      const v = D.v, a = sc(t, SC[5].t0), et = at(5, 0, 'etalon'), tu = at(5, 0, 'tube'), ra = at(5, 1, 'rapport'), tr = at(5, 2, 'trouve'), w = v ? 5.3 : 9.6, X = v ? 2.75 : 5.2, Y = v ? 3.1 : 1.35, x5 = T5[4]; [[-1, 2e-4, .9, _('étalon', 'standard'), OR, et], [1, x5, .5, _('tube 5', 'tube 5'), '#ffffff', tu]].forEach(([s, c, A, n, bg, m]) => { To.appareil(s * X, Y, w, A, TC(c), t, a * L(.3, 1, tot(t, m)), { dit: t < m - .3 ? '' : nb(A, 2) }); lab(n, s * X, Y + w * .34 * .9 + (v ? .5 : -.05), a * tot(t, m), bg, .46); });
      const yb = v ? -.2 : -1.4, W = v ? 8.6 : 13, bh = v ? .6 : .6, k1 = a * seg(t, dbt(5, 1) - .2, dbt(5, 1) + .4), k = seg(t, dbt(5, 1) + .2, ra + .2); if (k1 > 0) { for (let i = 0; i < 9; i++) { D.plaque(-W / 2 + (i + .5) * W / 9, yb, W / 9 - .1, bh, TC(2e-4), k1, .06); D.plaque(-W / 2 + (i + .5) * W / 9, yb - .85, W / 9 - .1, bh, i < 5 ? TC(x5) : '#e4e8f1', k1 * cl(k * 9 - i), .06); } }
      const q = a * tot(t, tr), e = v ? .5 : .66, y = v ? -3.0 : -3.3; if (v) { Ch.frac(nb(.5, 2), nb(.9, 2), -.5, -2.7, .56, q, { avant: '[FeSCN²⁺] =', apres: _('× 2,0 × 10⁻⁴', '× 2.0 × 10⁻⁴') }); lab(_('= 1,1 × 10⁻⁴ mol/L', '= 1.1 × 10⁻⁴ mol/L'), 0, -4.5, a * tot(t, tr + .6), ROUGE, .54); } else { D.mots([['[FeSCN²⁺]', R, 750], [' = ' + nb(.5, 2) + ' ÷ ' + nb(.9, 2) + _(' × 2,0 × 10⁻⁴ = ', ' × 2.0 × 10⁻⁴ = '), INK, 650], [_('1,1 × 10⁻⁴ mol/L', '1.1 × 10⁻⁴ mol/L'), R, 800]], 0, y, .62, q); }
    },

    6(t) {
      const v = D.v, a = sc(t, SC[6].t0), i0 = at(6, 0, 'init'), un = at(6, 1, 'un'), va = at(6, 1, 'var'), so = at(6, 2, 'soustrait'), eq = at(6, 2, 'eq'), f = x => nb(x, 1), w = v ? 10.8 : 15.5; const P = Eq.tableau({ x: 0, y: v ? .6 : .1, w, l: v ? 2.9 : 4.0, h: v ? 1.35 : 1.25, size: v ? .5 : .66, cols: ['Fe³⁺', 'SCN⁻', 'FeSCN²⁺'], c: [F, S, R], tout: a, rows: [[_('Initiale', 'Initial'), f(10), f(10), '0'], [_('Variation', 'Change'), '−1,1'.replace(',', LG === 'en' ? '.' : ','), '−1,1'.replace(',', LG === 'en' ? '.' : ','), '+1,1'.replace(',', LG === 'en' ? '.' : ',')], [_('Équilibre', 'Equilibrium'), f(8.9), f(8.9), f(1.1)]],
        al: (r, c) => r < 0 ? 1 : r === 0 ? (c < 0 ? 1 : tot(t, i0 + c * .15)) : r === 1 ? (c < 0 ? 1 : c === 2 ? tot(t, un - .3) : tot(t, va - .1)) : c < 0 ? 1 : c === 2 ? tot(t, SC[6].t0 + .5) : tot(t, so + c * .25), fonds: [[2, -1, '#e3f5ea', tot(t, eq)], [2, 2, '#ffd9d3', tot(t, SC[6].t0 + .5)]] });
      lab(_('en 10⁻⁴ mol/L', 'in 10⁻⁴ mol/L'), v ? 0 : 5.6, v ? 4.6 : 3.3, a, '#ffffff', .46); const q = a * tot(t, SC[6].t0 + .8) * (1 - seg(t, eq - .3, eq)); lab(_('par la couleur', 'from the colour'), v ? 3.4 : 5.9, v ? -2.9 : -3.1, q, ROUGE, .46); lab(_('les trois sont connues', 'all three are known'), v ? 0 : 1.9, v ? -3.4 : -3.2, a * tot(t, eq), VERT, .5); lab(_('dilution : 5 mL dans 10 mL', 'dilution: 5 mL in 10 mL'), v ? 0 : -3.6, v ? -4.7 : 3.3, a * tot(t, i0), OR, v ? .44 : .46);
    },

    7(t) {
      const v = D.v, a = sc(t, SC[7].t0), ex = at(7, 0, 'expr'), ce = at(7, 1, 'cent'), au = at(7, 2, 'autres'), my = at(7, 3, 'moyenne'), g = seg(t, dbt(7, 2) - .1, dbt(7, 2) + .5), y = v ? L(1.6, 3.6, g) : L(.6, 2.6, g), z = v ? .56 : .76, V = [146, 137, 141, 138, 139];
      Ch.frac(_('1,1 × 10⁻⁴', '1.1 × 10⁻⁴'), _('(8,9 × 10⁻⁴) (8,9 × 10⁻⁴)', '(8.9 × 10⁻⁴) (8.9 × 10⁻⁴)'), v ? 0 : -.2, y, z, a * tot(t, ex - .2), { avant: 'K~c~ =', ...(t > ce - .3 ? { apres: '≈ 140' } : {}) });
      if (g > 0) { const x = v ? .4 : 0, w = v ? 9.4 : 12, h = v ? 4.2 : 3.6, y0 = v ? -3.9 : -3.0, B = V.map((q, i) => [v ? String(i + 1) : 'tube ' + (i + 1), q * (i === 4 ? 1 : seg(t, au - .5 + i * .12, au + .2 + i * .12)), TC(T5[i])]); Eq.barres(x, y0, w, h, 170, B, a * g, { size: .42, f: q => String(Math.round(q)) }); if (v) D.big(_('tubes 1 à 5', 'tubes 1 to 5'), x, y0 - 1.0, .4, a * g, { w: 600 }); const ym = y0 + h * 140 / 170; D.ligne([[x - w / 2, ym], [x + w / 2, ym]], '#c9187a', .07, a * tot(t, my), { tirets: 1 }); lab(_('moyenne : 140', 'average: 140'), v ? 0 : x + w / 2 + 1.6, v ? y0 + h * .45 : ym, a * tot(t, my), '#ffd9ec', .46); }
    },

    bilan(t) {
      const v = D.v, a = sc(t, SC.bilan.t0), T = [at('bilan', 0, 'couleur'), at('bilan', 1, 'tableau'), at('bilan', 2, 'k')], X = i => v ? 0 : (i - 1) * 7.2, Y = i => v ? 3.7 - i * 3.7 : .1, w = v ? 10.4 : 6.3, h = v ? 3.2 : 6.2; [OR, BLEU, VERT].forEach((c, i) => D.plaque(X(i), Y(i), w, h, c, a * L(.3, .85, tot(t, T[i])), .3)); if (!v) for (const i of [0, 1]) D.arrow(X(i) + w / 2 + .1, .1, X(i + 1) - w / 2 - .1, .1, a * tot(t, T[i + 1]), INK, .12);
      const q = i => a * tot(t, T[i]); To.appareil(v ? -2.0 : X(0), v ? Y(0) - .1 : .4, v ? 5.4 : 5.6, .5, TC(T5[4]), t, a * L(.3, 1, tot(t, T[0]))); D.big('[FeSCN²⁺]', v ? 3.2 : X(0), v ? Y(0) : -2.0, v ? .44 : .56, q(0), { c: R, w: 750 });
      Eq.tableau({ x: v ? -1.9 : X(1), y: v ? Y(1) : .5, w: v ? 5.6 : 5.5, l: .1, h: v ? .62 : .78, size: v ? .36 : .42, cols: ['Fe³⁺', 'SCN⁻', 'FeSCN²⁺'], c: [F, S, R], rows: [['', nb(10, 1), nb(10, 1), '0'], ['', '−1,1', '−1,1', '+1,1'].map(s => LG === 'en' ? s.replace(',', '.') : s), ['', nb(8.9, 1), nb(8.9, 1), nb(1.1, 1)]], tout: q(1) }); D.big(_('tableau IVÉ', 'ICE table'), v ? 3.2 : X(1), v ? Y(1) : -2.0, v ? .44 : .5, q(1), { w: 700 });
      if (v) { Ch.frac('[FeSCN²⁺]', '[Fe³⁺] [SCN⁻]', 0, Y(2), .56, q(2), { avant: 'K~c~ =', apres: '≈ 140' }); } else { Ch.frac('[FeSCN²⁺]', '[Fe³⁺] [SCN⁻]', X(2), .6, .52, q(2), { avant: 'K~c~ =' }); D.big('≈ 140', X(2), -2.0, .62, q(2), { w: 750 }); }
    }
  };
}
