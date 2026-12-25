/* H₂ + I₂ ⇌ 2 HI at 425 °C, K = 54: 0.100 and 0.100 mol/L give x = 0.0786. One pair in the picture = 0.01 mol/L */
function creerFilm({ at, SC, _, LG }) {
  const { lab, vu, sc, tot, BLEU, ROUGE, VERT, OR } = Eq, dbt = (n, i = 0) => SC[n].beats[i].t0, nb = Ch.nombre.bind(Ch), P = '#8a3fc4', R = '#1f55e0', XC = '#d1127a', MAUVE = '#e2d2f7', CO = { 'H₂': R, 'I₂': R, HI: P };
  const NOMS = () => [_('Initiale', 'Initial'), _('Variation', 'Change'), _('Équilibre', 'Equilibrium')], A0 = () => [nb(.1, 3), nb(.1, 3), '0'], V0 = ['−x', '−x', '+2x'], E0 = () => [nb(.1, 3) + ' − x', nb(.1, 3) + ' − x', '2x'];
  /* the table on H₂, I₂, HI. al(r, c) = what is already written */
  const table = (x, y, w, h, s, a, al, rows, o = {}) => Eq.tableau({ x, y, w, l: D.v ? 2.65 : w * .24, h, size: s, tout: a, cols: ['H₂', 'I₂', 'HI'], c: { 0: R, 1: R, 2: P }, rows: NOMS().map((n, r) => [n, ...rows[r]]), al, ...o });
  /* steps 1, 2, 3: the flask on the left, the table on the right */
  const page = (n, t, k, al, rows, o = {}) => { const v = D.v, a = sc(t, SC[n].t0), bx = v ? 0 : -6.8, by = v ? 2.75 : .3, bw = v ? 9.6 : 6.8, bh = v ? 3.5 : 5.8, x = v ? 0 : 3.9, y = v ? -2.75 : -.35, w = v ? 10.9 : 12.6; Eq.gazHI(bx, by, bw, bh, 10, k, { al: a * (o.gaz ?? 1), t, r: v ? .23 : .27 }); const E = Ch.eq('H₂ + I₂ ⇌ 2 HI', x, v ? 5.2 : 3.35, v ? .62 : .78, a, { c: CO }); const T = table(x, y, w, v ? 1.12 : 1.22, v ? .44 : .56, a, al, rows, o); return { v, a, bx, by, bw, bh, x, y, w, E, T }; };

  return {
    0(t) {
      const v = D.v, a = sc(t, SC[0].t0), k = tot(t, at(0, 0, 'k')), e = tot(t, at(0, 1, 'eq') - .5), l = tot(t, at(0, 2, 'lignes') - .4), X = v ? 0 : 5.8, w = v ? 7.4 : 6.8, h = v ? 2.9 : 4.2, y1 = v ? 3.6 : .9, y2 = v ? -2.1 : .9; Eq.gazHI(-X, y1, w, h, 10, 0, { al: a, t, r: v ? .22 : .27 }); lab(_('départ', 'start'), v ? 0 : -X, y1 - h / 2 - (v ? .55 : .7), a * tot(t, at(0, 0, 'ballon')), '#ffffff', .48);
      if (v) D.arrow(0, .95, 0, -.45, a * k, INK, .12); else D.arrow(-1.5, y1, 1.5, y1, a * k, INK, .12); lab('K~c~ = 54', v ? 2.3 : 0, v ? .25 : y1 + .85, a * k, OR, .5);
      const b = a * e; D.plaque(X, y2, w, h, 'rgba(255,255,255,.6)', b, .45); D.cadreFin(X, y2, w, h, b, '#5f6d8a', .06); D.big('?', X, y2, 2.0 + .1 * Math.sin(t * 2), b * (1 - l), { c: XC, w: 800, note: false }); lab(_('équilibre', 'equilibrium'), X, y2 - h / 2 - (v ? .55 : .7), b, VERT, .48);
      ['I', 'V', 'É'].forEach((q, i) => { const m = seg(t, at(0, 2, 'lignes') - .4 + i * .25, at(0, 2, 'lignes') + .1 + i * .25), yy = y2 + (1 - i) * h * .29; D.plaque(X, yy, w * .86, h * .25, i > 1 ? '#c9efd9' : i ? '#ffe0ee' : '#dbe4ff', b * m, .1); D.big(LG === 'en' ? 'ICE'[i] : q, X - w * .36, yy, h * .13 + .1, b * m, { w: 750 }); });
    },

    1(t) {
      const n = at(1, 0, 'h2'), m = at(1, 0, 'i2'), c = at(1, 1, 'col'), i = at(1, 2, 'init'), h = at(1, 2, 'hi');
      const { v, a, bx, by, bh, x } = page(1, t, 0, (r, q) => r < 0 ? seg(t, c - .5 + q * .2, c - .1 + q * .2) : r === 0 ? q < 0 ? seg(t, i - .4, i) : q < 2 ? seg(t, i - .2 + q * .2, i + .2 + q * .2) : seg(t, h - .5, h) : 0, [A0(), V0, E0()], { fonds: [[0, -1, '#dbe4ff', seg(t, i - .5, i)]], gaz: seg(t, SC[1].t0, SC[1].t0 + 1) });
      lab(_('H₂ : ', 'H₂: ') + nb(.1, 3) + ' mol/L', v ? -2.7 : bx, v ? .45 : by - bh / 2 - .5, a * vu(t, n - .2, null) * (v ? 1 : 1 - seg(t, m - .4, m - .1)), BLEU, v ? .4 : .48); lab(_('I₂ : ', 'I₂: ') + nb(.1, 3) + ' mol/L', v ? 2.7 : bx, v ? .45 : by - bh / 2 - .5, a * vu(t, m - .1, null), BLEU, v ? .4 : .48);
    },

    2(t) {
      const w = at(2, 0, 'var'), X = at(2, 0, 'x'), u = at(2, 1, 'une'), d = at(2, 1, 'deux'), m = at(2, 2, 'moins'), p = at(2, 2, 'plus'), k = seg(t, u - .9, d + .3);
      const V = [0, 1, 2].map(c => t < (c < 2 ? m - .15 : p - .15) ? '?' : V0[c]), Q = page(2, t, k + .999 * 0, (r, q) => r < 1 ? 1 : r === 1 ? q < 0 ? seg(t, w - .4, w) : t < m - .15 ? seg(t, X - .4, X) : q < 2 ? seg(t, m - .2 + q * .5, m + .15 + q * .5) : t < p - .15 ? 1 : seg(t, p - .2, p + .15) : 0, [A0(), V, E0()], { fonds: [[1, -1, '#ffe0ee', seg(t, w - .5, w)]], coul: (r) => r === 1 ? XC : undefined });
      const { v, a, E } = Q; D.ring(E['2'][0], E['2'][1], v ? .4 : .48, a * vu(t, d - .3, p - .3), GOLD, .09); const y = E['H₂'][1] - (v ? .72 : .85), q = vu(t, u - .5, m - .5), s = v ? .4 : .46; if (!v) { D.big('1', E['H₂'][0], y, s, a * q, { c: XC }); D.big('1', E['I₂'][0], y, s, a * q, { c: XC }); D.big('2', E['HI'][0], y, s, a * q * seg(t, d - .3, d), { c: XC }); }
    },

    3(t) {
      const e = at(3, 0, 'eq'), ad = at(3, 0, 'add'), r1 = at(3, 1, 'reste'), h = at(3, 1, 'hi'), k = 1 + 6.86 * seg(t, r1 - 1, h + 1.4);
      const { v, a, T } = page(3, t, k, (r, q) => r < 2 ? 1 : q < 0 ? seg(t, e - .4, e) : q < 2 ? seg(t, r1 - .2 + q * .3, r1 + .2 + q * .3) : seg(t, h - .3, h + .1), [A0(), V0, E0()], { fonds: [[2, -1, '#c9efd9', seg(t, e - .5, e)]], coul: r => r === 1 ? XC : undefined });
      const g = vu(t, ad - .3, r1 + 1.2); [0, 1, 2].forEach(c => { const p = T(0, c), q = T(1, c), l = v ? 1.12 : 1.22, dx = v ? 1.12 : 1.4; D.big('+', p[0] - dx, (p[1] + q[1]) / 2, .5, a * g, { c: GREEN, w: 800, note: false }); D.ligne([[p[0] - (v ? 1.2 : 1.45), q[1] - l / 2], [p[0] + (v ? 1.2 : 1.45), q[1] - l / 2]], GREEN, .08, a * g); });
    },

    4(t) {
      const v = D.v, a = sc(t, SC[4].t0), e = tot(t, at(4, 0, 'expr')), r = tot(t, at(4, 1, 'racine')), x = tot(t, at(4, 2, 'val')), q = at(4, 3, 'remplace'), z = seg(t, q - .1, q + .3), X = v ? 0 : 5.0, xe = v ? 0 : -6.0, s = v ? .58 : .68, y = v ? [-.35, -2.65, -4.75] : [2.4, -.35, -2.85];
      const rows = [A0(), V0, z > .5 ? [nb(.0214, 4), nb(.0214, 4), nb(.157, 3)] : E0()], w = Math.abs(1 - 2 * z); table(X, v ? 3.35 : 0, v ? 10.9 : 10.8, v ? 1.02 : 1.3, v ? .44 : .54, a, (i, j) => i === 2 && j >= 0 && t > q - .1 && t < q + .3 ? w : i === 1 && j >= 0 ? L(1, .35, z) : 1, rows, { fonds: [[2, -1, '#c9efd9', 1], ...[0, 1, 2].map(c => [2, c, '#ffe08a', z])], coul: i => i === 1 ? XC : undefined });
      if (!v) lab('mol/L', X + 4.4, -3.3, a * z, '#ffffff', .42); Ch.frac('(2x)²', '(' + nb(.1, 3) + ' − x)²', xe, y[0], s, a * e, { avant: '54 =', ch: P, cb: R }); Ch.frac('2x', nb(.1, 3) + ' − x', xe, y[1], s, a * r, { avant: nb(7.35, 2) + ' =', ch: P, cb: R }); D.big('x = ' + nb(.0786, 4), xe, y[2], s * 1.25, a * x, { c: XC });
      if (r > 0 && !v) { D.ligne(D.lisse([[xe - 3.9, y[0]], [xe - 4.6, (y[0] + y[1]) / 2], [xe - 3.9, y[1]]], 8), GREEN, .09, a * r, { fleche: 1 }); lab('√', xe - 4.6, (y[0] + y[1]) / 2, a * r, VERT, .5); }
    },

    5(t) {
      const v = D.v, a = sc(t, SC[5].t0), bx = v ? 0 : -6.6, by = v ? 3.75 : 1.65, bw = v ? 9.6 : 7.4, bh = v ? 2.6 : 3.8, q = tot(t, at(5, 0, 'q')), g = at(5, 1, 'gauche'), c = at(5, 2, 'changent'), x = at(5, 3, 'x'), z = seg(t, x - .1, x + .3), k = 10 - .57 * 2 * seg(t, x - .5, x + 1.4);
      Eq.gazHI(bx, by, bw, bh, 12, k, { al: a, t, r: v ? .2 : .25 }); const E = Ch.eq('H₂ + I₂ ⇌ 2 HI', v ? 0 : 4.6, v ? 5.45 : 3.35, v ? .54 : .76, a, { c: CO }); if (t > g - .4) D.ligne(v ? [[2.2, 1.95 - 0], [-2.2, 1.95 - 0]] : [[6.4, 2.45], [2.8, 2.45]], GREEN, .17, a * tot(t, g), { fleche: 1 });
      const yq = v ? .55 : -1.75, xq = v ? -1.0 : -6.9; Ch.frac(nb(1, 1) + '²', nb(.1, 2) + ' × ' + nb(.1, 2), xq, yq, v ? .5 : .6, a * q, { avant: 'Q =', apres: '= 100', ch: P, cb: R }); lab('> 54', v ? 4.2 : -2.3, yq, a * tot(t, dbt(5, 1) + .5), ROUGE, .5);
      const V = ['+x', '+x', '−2x'], rows = [[nb(.1, 3), nb(.1, 3), nb(1, 2)], V, z > .5 ? [nb(.128, 3), nb(.128, 3), nb(.943, 2)] : [nb(.1, 3) + ' + x', nb(.1, 3) + ' + x', nb(1, 2) + ' − 2x']], w = Math.abs(1 - 2 * z); table(v ? 0 : 4.6, v ? -3.1 : -.75, v ? 10.9 : 11.4, v ? 1.06 : 1.2, v ? .43 : .54, a, (r, i) => r < 1 ? 1 : r === 1 ? i < 0 ? 1 : seg(t, c - .3 + i * .3, c + .1 + i * .3) : i < 0 ? 1 : t > x - .1 && t < x + .3 ? w : seg(t, dbt(5, 3), dbt(5, 3) + .5), rows, { fonds: [[1, -1, '#ffe0ee', vu(t, c - .4, dbt(5, 3))], ...[0, 1, 2].map(i => [2, i, '#ffe08a', z])], coul: r => r === 1 ? XC : undefined });
    },

    6(t) {
      const v = D.v, a = sc(t, SC[6].t0), e = tot(t, at(6, 0, 'expr')), s2 = tot(t, at(6, 1, 'second')), d = at(6, 1, 'deux'), n = at(6, 2, 'neg'), x = at(6, 2, 'x'), xe = v ? 0 : -6.0, z = v ? .6 : .72; Ch.eq('PCl₅ ⇌ PCl₃ + Cl₂', xe, v ? 5.1 : 3.35, z, a);
      const M = v ? .42 : .5, ym = v ? 3.45 : 1.6; [['pcl5', -3.6], ['pcl3', .3], ['dichlore', 3.3]].forEach(([m, dx]) => Ch.mol3(m, xe + dx * (v ? 1.05 : 1.1), ym, { z: M, al: a, ry: t * .35, rx: .35, lettres: false })); Ch.frac('x²', nb(1, 2) + ' − x', xe, v ? 1.35 : -.85, z, a * e, { avant: nb(.0211, 4) + ' =' }); D.big('x² + ' + nb(.0211, 4) + ' x − ' + nb(.0211, 4) + ' = 0', xe, v ? -.35 : -2.9, v ? .54 : .6, a * s2);
      const G = D.graphe({ x: v ? .3 : 5.6, y: v ? -3.0 : .1, w: v ? 9.4 : 9.6, h: v ? 3.2 : 5.8, xmin: -.25, xmax: .25, ymin: -.03, ymax: .05, xs: v ? [-.2, 0, .2] : [-.2, -.1, 0, .1, .2], size: v ? .34 : .38, xt: v ? '' : 'x' }), g = a * seg(t, dbt(6, 1) + .3, dbt(6, 1) + .9), f = q => q * q + .0211 * q - .0211; G.axes(g); D.ligne([G.P(-.25, 0), G.P(.25, 0)], INK, .05, g); G.trace(f, BLUE, L(-.25, .25, lin(t, dbt(6, 1) + .6, d)), g, { de: -.21 });
      const A = G.P(-.156, 0), B = G.P(.135, 0), k = a * tot(t, d); D.ball(XC, A[0], A[1], .2, k, ''); D.ball(XC, B[0], B[1], .2, k, ''); lab(nb(-.156, 3), A[0] - (v ? .2 : .2), A[1] + 1.0, k, ROUGE, .46); lab('x = ' + nb(.135, 3), B[0] - (v ? .3 : .3), B[1] + 1.0, k, t > x - .3 ? VERT : '#ffffff', .46); D.croix(A[0], A[1], .34, a * tot(t, n)); if (t > x - .3) D.ring(B[0], B[1], .42, a * tot(t, x), GREEN, .1);
    },

    7(t) {
      const v = D.v, a = sc(t, SC[7].t0), w = v ? 9.6 : 17, x0 = -w / 2, y = v ? 3.1 : 1.5, h = v ? 1.0 : 1.15, k = tot(t, at(7, 0, 'k')), r = at(7, 1, 'rien'), ap = seg(t, at(7, 1, 'approx') - .3, at(7, 1, 'approx') + .3), c = tot(t, at(7, 2, 'court')), val = tot(t, at(7, 2, 'val')), f = tot(t, at(7, 3, 'cinq'));
      Ch.eq('HCN + H₂O ⇌ H₃O⁺ + CN⁻', 0, v ? 5.2 : 3.4, v ? .56 : .74, a); D.plaque(0, y, w, h, '#b9cbff', a, .12); D.big('[HCN] = ' + nb(.15, 2), v ? -.6 : -2, y, v ? .5 : .56, a, { w: 700 });
      const p = [w / 2 - .03, y]; D.plaque(w / 2 - .02, y, .04, h, XC, a * k, 0); const m = vu(t, r - .7, at(7, 2, 'court') + .2) * a; if (m > 0) D.loupe(p, v ? 3.5 : 7.4, v ? .75 : -1.5, v ? 1.35 : 1.6, m, d => { d.plaque(-1.5, 0, 3, 5, '#b9cbff', 1, 0); d.plaque(.12, 0, .24, 5, XC, 1, 0); d.big('x', .7, 0, .6, 1, { c: XC, note: false }); }); lab(_('x : 17 000 fois plus petit', 'x: 17,000 times smaller'), v ? -2.0 : 2.0, v ? 1.5 : -.05, m * tot(t, r), '#ffe0ee', v ? .4 : .46);
      const yf = v ? -1.1 : -1.9, xf = v ? -1.8 : -5.6, z = v ? .56 : .68; Ch.frac('x²', ap > .5 ? nb(.15, 2) : nb(.15, 2) + ' − x', xf, yf, z, a * k, { avant: Eq.sci(4.9e-10, 1) + ' =', cb: ap > .5 ? GREEN : INK }); if (ap > .02 && ap < .98) D.ring(xf + (v ? 2 : 2.8), yf - .5, 1.2 * ap, a * bump(ap, 0, 1), GREEN, .08);
      D.big('x = ' + Eq.sci(8.6e-6, 1), v ? 0 : 3.4, v ? -3.15 : yf, v ? .66 : .76, a * val, { c: XC }); const g = v ? -4.75 : -3.55; lab(_('x ÷ 0,15 = 0,006 %, bien moins que 5 %', 'x ÷ 0.15 = 0.006%, much less than 5%'), 0, g, a * f, VERT, v ? .42 : .5);
    },

    bilan(t) {
      const v = D.v, a = sc(t, SC.bilan.t0), I = tot(t, at('bilan', 0, 'i')), V = tot(t, at('bilan', 0, 'v')), E = tot(t, at('bilan', 0, 'e')), k = tot(t, at('bilan', 1, 'k')), c = tot(t, at('bilan', 1, 'verifie')), X = v ? 0 : -3.4;
      table(X, v ? 2.4 : .2, v ? 10.9 : 12.4, v ? 1.35 : 1.35, v ? .46 : .58, a, (r, q) => r < 0 ? 1 : [I, V, E][r], [A0(), V0, E0()], { fonds: [[0, -1, '#dbe4ff', I], [1, -1, '#ffe0ee', V], [2, -1, '#c9efd9', E]], coul: r => r === 1 ? XC : undefined }); const x = v ? 0 : 7.1, y = v ? -2.6 : .9; if (!v) D.arrow(3.1, -1.85, 5.0, -.3, a * k, GREEN, .12); else D.arrow(0, -.45, 0, -1.3, a * k, GREEN, .12); Ch.frac('[HI]²', '[H₂] [I₂]', x, y, v ? .58 : .66, a * k, { avant: 'K~c~ =', ch: P, cb: R }); lab(_('on retrouve 54', 'we get 54 back'), x, v ? -4.55 : -1.5, a * c, VERT, .5);
    }
  };
}
