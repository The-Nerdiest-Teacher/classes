/* the ride of the lesson: 60 kg, +1.0 m/s² for 4 s, 8 s at 4.0 m/s, −1.0 m/s² for 4 s. q = time of the ride, in seconds */
const AS = {
  a: q => q >= 0 && q < 4 ? 1 : q >= 12 && q < 16 ? -1 : 0,
  v: q => q < 0 ? 0 : q < 4 ? q : q < 12 ? 4 : q < 16 ? 16 - q : 0,
  h: q => q < 0 ? 0 : q < 4 ? q * q / 2 : q < 12 ? 8 + 4 * (q - 4) : q < 16 ? 40 + 4 * (q - 12) - (q - 12) ** 2 / 2 : 48,
  lu: q => 588 + 60 * AS.a(q),
  PF: [[-1.2, 588], [0, 588], [0, 648], [4, 648], [4, 588], [12, 588], [12, 528], [16, 528], [16, 588], [17.2, 588]],
  PA: [[-1.2, 0], [0, 0], [0, 1], [4, 1], [4, 0], [12, 0], [12, -1], [16, -1], [16, 0], [17.2, 0]],
  /* the graph of the reading (F), the acceleration (a), the velocity (v) or the height (h) against time; (x, y) = its middle */
  graphe(n, x, y, w, h, o = {}) {
    const K = { F: { ymin: 505, ymax: 672, ys: [528, 588, 648], yt: 'F~N~ (N)' }, a: { ymin: -1.45, ymax: 1.45, ys: [-1, 1], yt: 'a (m/s²)', fy: q => Dc.nb(q, 1) }, v: { ymin: 0, ymax: 4.9, ys: [4], yt: 'v (m/s)', fy: q => Dc.nb(q, 1) }, h: { ymin: 0, ymax: 56, ys: [8, 40, 48], yt: Dc.tr('hauteur (m)', 'height (m)') } }[n];
    return Dc.graphe({ x, y, w, h, xmin: -1.2, xmax: 17.2, xs: [0, 4, 12, 16], xt: 't (s)', fx: q => String(q), ...K, ...o });
  },
  /* the cabin in its shaft, in a window: q = time of the ride. o.lit = 0: nothing on the screen */
  monte(x, y, w, h, z, q, o = {}) {
    const y0 = y + (o.y0 ?? -1.35 * z), haut = o.haut ?? AS.h(q); Dy.puits(x, y, w, h, y0, haut, z, o.al ?? 1, { max: o.max, cotes: o.cotes, f: () => { Dy.cabine(x, y0, z, { lecture: o.lit === 0 ? '– – –' : Math.round(o.lu ?? AS.lu(q)) + ' N', size: o.size, flotte: o.flotte, bras: o.bras, cable: o.cable, qui: o.qui }); if (o.f) o.f(y0); } }); return y0;
  }
};

function creerFilm({ at, SC, _, LG }) {
  const T = {
    ascenseur: at(0, 0, 'ascenseur'), balance: at(0, 0, 'balance'), graphique: at(0, 1, 'graphique'), hauteur: at(0, 1, 'hauteur'),
    poids: at(1, 0, 'poids'), normale: at(1, 0, 'normale'), affiche: at(1, 1, 'affiche'), apparent: at(1, 1, 'apparent'), eq: at(1, 2, 'eq'),
    debut: at(2, 0, 'debut'), a1: at(2, 0, 'a1'), milieu: at(2, 1, 'milieu'), nulle: at(2, 1, 'nulle'), fin: at(2, 2, 'fin'), a3: at(2, 2, 'a3'), ralentit: at(2, 2, 'ralentit'),
    aire: at(3, 0, 'aire'), quatre: at(3, 0, 'quatre'), meme: at(3, 1, 'meme'), zero: at(3, 1, 'zero'),
    vitesse: at(4, 0, 'vitesse'), triangle: at(4, 0, 'triangle'), total: at(4, 1, 'total'), etages: at(4, 1, 'etages'), loi: at(4, 2, 'loi'), telephone: at(4, 2, 'telephone'),
    commence: at(5, 0, 'commence'), descend: at(5, 0, 'descend'), lent: at(5, 1, 'lent'), meme5: at(5, 1, 'meme'), instant: at(5, 2, 'instant'), arret: at(5, 2, 'arret'),
    tension: at(6, 0, 'tension'), corps: at(6, 0, 'corps'), interne: at(6, 1, 'interne'), diagramme: at(6, 1, 'diagramme'), val: at(6, 2, 'val'), arret6: at(6, 2, 'arret'),
    tombe: at(7, 0, 'tombe'), zero7: at(7, 0, 'zero'), avion: at(7, 1, 'avion'), parabole: at(7, 1, 'parabole'), attire: at(7, 2, 'attire'), appui: at(7, 2, 'appui'),
    formule: at('bilan', 0, 'formule'), acc: at('bilan', 0, 'acc'), a: at('bilan', 1, 'a'), v: at('bilan', 1, 'v'), h: at('bilan', 1, 'h')
  };
  const C = Dc.C, lab = Dc.lab, vu = Dc.vu, dbt = (n, i = 0) => SC[n].beats[i].t0, fin = (n, i) => i == null ? SC[n].t1 : SC[n].beats[i + 1] ? SC[n].beats[i + 1].t0 : SC[n].t1, un = (t, a, d = .4) => seg(t, a - d / 2, a + d / 2);
  const de = (t, a, b, q0, q1) => L(q0, q1, lin(t, a, b)), nb = (q, d = 1) => Dc.nb(q, d);

  return {
    0(t) {
      const v = D.v, g = seg(t, T.graphique - .9, T.graphique - .1), q = de(t, T.balance - .3, fin(0) - .6, -1.2, 17.2), x = v ? 0 : L(0, -7.6, g), y = v ? L(0, 2.75, g) : 0, w = v ? 9.4 : L(11, 7.6, g), h = v ? L(10.6, 5.6, g) : 8, z = v ? L(2.5, 1.35, g) : L(2.0, 1.85, g);
      AS.monte(x, y, w, h, z, q, { lit: t > T.balance - .3 ? 1 : 0 }); D.ring(x, y - 1.35 * z - .40 * z, .75 * z, bump(t, T.balance - .4, T.balance + .7), '#e86400', .09);
      if (g > 0) { const G = AS.graphe('F', v ? .55 : 4.6, v ? -2.95 : -.2, v ? 8.6 : 12.4, v ? 3.7 : 6.0, { size: v ? .4 : .46 }); G.axes(g); G.trace([[-1.2, 588], [17.2, 588]], '#8a93a8', 99, g, { w: .05, tirets: 1 }); G.trace(AS.PF, C.FN, q, g, { bout: 1, w: .13 }); }
      const f = un(t, T.hauteur); if (f > 0) { const X = x + (v ? 3.2 : 0) * 1, k = v ? 3.6 : 0; if (v) Dc.cote(x + 3.75, y - 2.2, x + 3.75, y + 2.3, '', f, { c: C.d }); else Dc.cote(x + 3.0, -3.2, x + 3.0, 3.2, '', f, { c: C.d }); lab('? m', v ? x + 3.75 : x + 3.0, v ? y + .05 : 0, f, '#c4ecd2', .62); }
    },

    1(t) {
      const v = D.v, b2 = dbt(1, 2), g = seg(t, b2 - .5, b2 + .3), z = v ? L(1.75, 1.5, g) : L(2.35, 2.1, g), x = v ? -2.85 : L(-4.9, -8.6, g), yc = v ? L(0, 2.6, g) : 0, y0 = yc - 1.05 * z - (v ? 0 : .15), p = un(t, T.poids), n = un(t, T.normale), a = un(t, T.affiche), ap = un(t, T.apparent);
      Dy.cabine(x, y0, z, { lecture: a > .5 ? '588 N' : '– – –', cable: v ? yc + (g > .5 ? 3.0 : L(5.9, 3.0, g)) : undefined }); D.ring(x, y0 - .40 * z, .72 * z, bump(t, T.affiche - .5, T.affiche + 1.1), C.FN, .09);
      const X = v ? 2.65 : L(4.7, -.9, g), W = v ? 5.5 : L(8.4, 6.4, g), H = v ? L(8.4, 5.6, g) : 7.6, l = v ? L(2.4, 1.75, g) : 2.55, X0 = X - (v ? .1 : .2); D.carte(X, yc, W, H, 1);
      const pos = un(t, b2 + .5); D.arrow(X - W / 2 + .65, yc - 1.0, X - W / 2 + .65, yc - 1.0 + 2.0 * pos, pos, '#59607a', .09); D.big('+', X - W / 2 + .65, yc + 1.45, .6, pos, { c: '#59607a', w: 800, note: false });
      Dc.vec(X0, yc, 0, -l, C.Fg, { al: p, k: p, w: .2 }); Dc.vec(X0, yc, 0, l, C.FN, { al: n, k: n, w: .2 }); D.ball('#23222e', X0, yc, .17, 1); D.big('60 kg', X0 + .4, yc, .5, 1, { al: 'left', c: '#59607a', w: 650, note: false });
      Dc.mot('F~g~', X0 - .72, yc - l * .62, .62, p, { c: C.Fg, fleche: 1 }); lab('588 N', X0 + 1.25, yc - l * .72, p, '#e6dcfb', .54); Dc.mot('F~N~', X0 - .72, yc + l * .62, .62, n, { c: C.FN, fleche: 1 }); lab(a > .5 ? '588 N' : '?', X0 + 1.25, yc + l * .72, n * Math.abs(1 - 2 * a), '#d3f1f3', .54);
      if (g < .98) lab(_('poids apparent', 'apparent weight'), X, yc + (v ? 3.55 : 3.3), ap * (1 - seg(t, b2 - .7, b2 - .4)), '#d3f1f3', .56);
      if (g > 0) Ph.feuille(v ? 0 : 7.6, v ? -3.4 : 0, v ? 10.8 : 8.2, v ? 4.2 : 4.6, [[['F~N~ − mg = ma'], un(t, b2 + 1.6, .5), .64], [['F~N~ = mg + ma'], un(t, T.eq - .7, .5), .64], [[{ t: 'F~N~ = m(g + a)', c: C.FN, w: 800 }], un(t, T.eq + .2, .5), .72, .1]], { al: g, e: .32 });
    },

    2(t) {
      const v = D.v, b1 = dbt(2, 1), b2 = dbt(2, 2), q = t < b1 ? de(t, T.debut - .5, b1 - .1, 0, 3.98) : t < b2 ? de(t, b1, b2 - .1, 4, 11.98) : de(t, T.fin - .2, fin(2) - .5, 12, 15.98), i = q < 4 ? 0 : q < 12 ? 1 : 2, x = v ? -2.75 : -8.7, y = v ? 2.95 : 0, w = v ? 5.0 : 6.0, h = v ? 5.4 : 8.1, z = v ? 1.32 : 1.72;
      const vis = t < T.debut - .5 ? 0 : 1, y0 = AS.monte(x, y, w, h, z, q, { lit: vis, y0: v ? -1.35 : -2.0, cotes: v ? 0 : 1 }), e = [un(t, T.a1), 0, un(t, T.a3)][i], s = AS.a(q), l = v ? 1.25 : 1.6; if (e > 0 && s) Dc.vec(x + (v ? 1.52 * z : 3.5), y0 + 1.25 * z - s * l / 2, 0, s * l, C.a, { al: e, k: e, w: .22, nom: 'a', cote: (s > 0 ? -1 : 1), size: .6 });
      const G = AS.graphe('F', v ? .55 : 3.75, v ? -3.1 : 1.35, v ? 8.7 : 13.6, v ? 3.6 : 4.5, { size: v ? .4 : .46 }), P = G.P; G.axes(1); const pl = [un(t, T.debut) * (1 - .55 * un(t, b1)), un(t, T.milieu) * (1 - .55 * un(t, b2)), un(t, T.fin)], B = [[0, 4], [4, 12], [12, 16]]; B.forEach(([a, b], j) => { const c = (P(a, 0)[0] + P(b, 0)[0]) / 2; D.plaque(c, G.o.y, P(b, 0)[0] - P(a, 0)[0], G.o.h, ['#ffe0cc', '#e3e7f0', '#ffe0cc'][j], pl[j] * .75, .04); });
      G.trace([[-1.2, 588], [17.2, 588]], '#8a93a8', 99, 1, { w: .05, tirets: 1 }); G.trace(AS.PF, C.FN, Math.max(q, vis ? 0 : -1.2), 1, { w: .14 }); G.trace(AS.PF, C.FN, 99, .22, { w: .1 }); if (vis) D.ball(C.FN, ...P(q, AS.lu(q)), .19, 1);
      const m1 = un(t, T.debut + 1.2), m3 = un(t, T.fin + .9), dy = P(0, 648)[1] - P(0, 588)[1]; D.arrow(P(1.2, 0)[0], P(0, 588)[1], P(1.2, 0)[0], P(0, 588)[1] + dy * .9 * m1, m1, C.a, .1); Dc.mot('+60 N', P(1.2, 0)[0] + .2, P(0, 588)[1] + dy * .45, v ? .42 : .5, m1, { c: C.a, w: 750, al: 'left' }); D.arrow(P(13.2, 0)[0], P(0, 588)[1], P(13.2, 0)[0], P(0, 588)[1] - dy * .9 * m3, m3, C.a, .1); Dc.mot('−60 N', P(13.2, 0)[0] + .2, P(0, 588)[1] - dy * .45, v ? .42 : .5, m3, { c: C.a, w: 750, al: 'left' });
      /* the calculation, under each phase (or beside the cabin on a phone) */
      const cal = [[['a = ', { f: ['+60 N', '60 kg'] }], _('+1,0 m/s²', '+1.0 m/s²'), T.a1], [['a = ', { f: ['0 N', '60 kg'] }], '0', T.nulle], [['a = ', { f: ['−60 N', '60 kg'] }], _('−1,0 m/s²', '−1.0 m/s²'), T.a3]];
      if (v) { D.carte(2.75, 2.95, 5.2, 5.4, 1); cal.forEach(([f, r, a], j) => { const k = (j === i ? 1 : 0) * vis; Dc.eq(f, 2.75, 3.95, .58, k * un(t, Math.min(a - .8, j ? dbt(2, j) + .5 : 1e9))); D.big(r, 2.75, 1.95, .72, k * un(t, a), { c: C.a, w: 800, note: false }); }); }
      else cal.forEach(([f, r, a], j) => { const c = (P(B[j][0], 0)[0] + P(B[j][1], 0)[0]) / 2; Dc.eq(f, c, -2.35, .52, un(t, a - .8)); D.big(r, c, -3.55, .6, un(t, a), { c: C.a, w: 800, note: false }); });
      const ra = un(t, T.ralentit); lab(_('v diminue', 'v decreases'), x, y + h / 2 - .55, ra, '#dbe4ff', .5);
    },

    3(t) {
      const v = D.v, b1 = dbt(3, 1), q = t < b1 ? de(t, T.aire - .1, T.quatre + .4, 0, 4) : t < T.zero - 1.0 ? de(t, b1 + .1, T.zero - 1.1, 4, 12) : de(t, T.zero - 1.0, T.zero + .9, 12, 16), s = v ? .4 : .46, gx = v ? .55 : 3.75, gw = v ? 8.7 : 13.6; if (!v) AS.monte(-8.7, 0, 6.0, 8.1, 1.72, q, { y0: -2.0 });
      const A = AS.graphe('a', gx, v ? 3.0 : 2.05, gw, v ? 3.9 : 2.8, { size: s }), V = AS.graphe('v', gx, v ? -2.75 : -2.0, gw, v ? 3.9 : 2.8, { size: s }); A.axes(1); V.axes(1); const fa = x => AS.a(x), a1 = un(t, T.aire), a3 = seg(t, T.zero - 1.0, T.zero - .8);
      A.aire(() => 1, 0, Math.min(q, 4), C.a, a1, '', { fort: .45 }); if (q > 12) A.aire(() => -1, 12, Math.min(q, 16), C.a, a3, '', { fort: .45 }); A.trace(AS.PA, C.a, 99, 1, { w: .13 }); V.trace(AS.v, C.v, Math.max(0, q), 1, { w: .15, bout: 1, de: -1.2 });
      const x = A.P(q, 0)[0]; D.ligne([[x, A.o.y + A.o.h / 2], [x, V.o.y - V.o.h / 2]], '#59607a', .05, .8 * a1, { tirets: 1 });
      const w1 = un(t, T.quatre), w3 = un(t, T.zero + .7), sz = v ? .42 : .52; Dc.mot(_('4,0 m/s', '4.0 m/s'), A.P(2, 0)[0], A.P(0, .5)[1], sz, w1, { c: '#8f3e00', w: 800 }); Dc.mot(_('−4,0 m/s', '−4.0 m/s'), A.P(14, 0)[0], A.P(0, -.5)[1], sz, w3, { c: '#8f3e00', w: 800 });
      lab(_('1,0 m/s² × 4,0 s', '1.0 m/s² × 4.0 s'), A.P(v ? 8.1 : 7.0, 0)[0], A.P(0, .95)[1], un(t, T.quatre - 1.0) * (1 - un(t, b1)), '#ffe0cc', v ? .46 : .5); lab('8 s', V.P(8, 0)[0], V.P(0, 2.4)[1], un(t, T.meme + .4), '#dbe4ff', .52);
    },

    4(t) {
      const v = D.v, b1 = dbt(4, 1), b2 = dbt(4, 2), out = seg(t, b2 - .3, b2 + .1), q = de(t, T.vitesse - .2, T.triangle + 1.1, 0, 16), sz = v ? .5 : .62;
      if (out < 1) D.groupe(1 - out, () => {
        const G = AS.graphe('v', v ? .55 : -3.2, v ? -2.95 : -.55, v ? 8.7 : 14.2, v ? 3.8 : 5.2, { size: v ? .4 : .46 }); G.axes(1); const f = AS.v;
        G.aire(f, 0, Math.min(q, 4), C.d, 1, '', { fort: .55 }); if (q > 4) G.aire(f, 4, Math.min(q, 12), C.d, 1, '', { fort: .32 }); if (q > 12) G.aire(f, 12, Math.min(q, 16), C.d, 1, '', { fort: .55 }); G.trace(f, C.v, 99, 1, { w: .15 }); const p = [vu(q, 3.6, 1e9, .5), vu(q, 11, 1e9, .9), vu(q, 15.4, 1e9, .5)];
        Dc.mot('8 m', G.P(2.75, 0)[0], G.P(0, 1.05)[1], sz, p[0], { c: '#0a5c33', w: 800 }); Dc.mot('32 m', G.P(8, 0)[0], G.P(0, 2)[1], sz * 1.25, p[1], { c: '#0a5c33', w: 800 }); Dc.mot('8 m', G.P(13.25, 0)[0], G.P(0, 1.05)[1], sz, p[2], { c: '#0a5c33', w: 800 }); if (q > 0 && q < 16) D.ball(C.v, ...G.P(q, f(q)), .19, 1);
        /* the tower, 3 m for a floor */
        const X = v ? -2.6 : 8.4, y0 = v ? -.25 : -3.5, k = (v ? 5.3 : 6.9) / 51, W = v ? 3.6 : 3.8, H = 51 * k; if (v) D.ligne([[-5.4, y0], [5.4, y0]], '#8a93a8', .08, 1); D.plaque(X, y0 + H / 2, W, H, '#7d879c', 1, .06); for (let i = 0; i < 17; i++) { D.plaque(X, y0 + (i + .5) * 3 * k, W - .16, 3 * k - .07, '#dfe5f0', 1, .02); for (const s of [-1, 1]) for (const e of [.62, 1.05, 1.48]) if (e < W / 2 - .15) D.plaque(X + s * e, y0 + (i + .55) * 3 * k, .26, 1.6 * k, '#a9cdf0', 1, .02); }
        D.plaque(X, y0 + H / 2, .74, H, '#59607a', 1, 0); const yc = y0 + AS.h(q) * k; D.ligne([[X, y0 + H], [X, yc]], '#23222e', .05, 1); D.plaque(X, yc + 1.5 * k, .60, 2.9 * k, '#ffd66b', 1, .04); D.plaque(X, y0 + 1.5 * k * 0 - .06, W + .7, .14, '#59607a', 1, .02);
        const xr = X + W / 2 + .45, d = un(t, T.vitesse + .2); D.arrow(xr, y0, xr, Math.max(y0 + .3, yc), d, C.d, .16); const tt = un(t, T.total); if (v) { D.carte(2.75, 2.45, 5.0, 4.4, 1); Dc.eq([['8', '8 + 32', '8 + 32 + 8'][q < 11.4 ? 0 : q < 15.6 ? 1 : 2] + (q < 15.6 ? ' + …' : '')], 2.75, 3.3, .62, p[0]); D.big('48 m', 2.75, 1.95, 1.0, tt, { c: C.d, w: 800, note: false }); D.big(_('16 étages de 3 m', '16 floors of 3 m'), 2.75, .85, .44, un(t, T.etages), { c: '#59607a', w: 650 }); }
        else { Dc.eq(['8 + 32 + 8 = ', { t: '48 m', c: C.d, w: 800 }], -3.2, 3.55, .74, tt); lab('48 m', X + W / 2 + .45, y0 + 48 * k + .55, tt, '#c4ecd2', .54); lab(_('16 étages', '16 floors'), X - W / 2 - 1.65, 2.2, un(t, T.etages), '#ffffff', .5); }
      });
      if (out > .01) D.groupe(out, () => {
        const Q = [['F~N~', C.FN], ['a', C.a], ['v', C.v], [_('hauteur', 'height'), C.d]], M = [[{ f: ['F~N~', 'm'] }, ' − g'], [_('aire', 'area')], [_('aire', 'area')]], g = seg(t, T.telephone - .7, T.telephone), s = b2 + .1, dt = Math.max(.25, (T.telephone - 1.0 - s) / 6);
        const X = i => v ? 0 : -9 + 6 * i, Y = i => v ? L(3.9, 4.6, g) - (L(2.6, 1.55, g)) * i : L(0, 2.35, g); if (!v || g < 1) Q.forEach(([n, c], i) => { const a = un(t, s + dt * 2 * i * .8) * (v ? 1 - g : 1); D.carte(X(i), Y(i), v ? 4.6 : 3.3, v ? 1.35 : 1.7, a); Dc.mot(n, X(i), Y(i), n.length > 5 ? .56 : .85, a, { c, w: 800 }); if (i < 3) { const b = un(t, s + dt * (2 * i + 1) * .8) * (v ? 1 - g : 1); if (v) { D.arrow(X(i) - .9, Y(i) - .78, X(i) - .9, Y(i + 1) + .78, b, '#59607a', .1); Dc.eq(M[i], X(i) + (i ? .45 : .75), (Y(i) + Y(i + 1)) / 2, .46, b); } else { D.arrow(X(i) + 1.8, Y(i), X(i + 1) - 1.8, Y(i), b, '#59607a', .1); Dc.eq(M[i], (X(i) + X(i + 1)) / 2, Y(i) + (i ? .55 : 1.0), .5, b); } } });
        /* the phone and its sensor: a small mass between two springs */
        const w = .55 * Math.sin((t - T.telephone) * 3.1) * Math.exp(-.12 * Math.max(0, t - T.telephone)); if (g > 0) { const px = v ? -2.9 : -5.2, py = (v ? 0 : -1.35) + .5 * w, cx = v ? 2.2 : 3.2, cy = v ? 0 : -1.35, R = v ? 2.5 : 2.45; Dc.telephone(px, py, v ? 7.4 : 4.9, (a, b) => { const P = []; for (let i = 0; i <= 60; i++) { const u = t - (60 - i) * .05; P.push([(i / 60 - .5) * a * .84, .9 * -Math.sin((u - T.telephone) * 3.1) * Math.exp(-.12 * Math.max(0, u - T.telephone)) * (u > T.telephone ? 1 : 0)]); } D.ligne([[-a * .42, 0], [a * .42, 0]], '#8a93a8', .04, 1); D.ligne(P, C.a, .1, 1); D.big('a', -a * .34, b * .30, .6, 1, { c: C.a, w: 800, note: false }); }, { al: g });
          const ex = px + (v ? .75 : .55), ey = py - (v ? 2.2 : 1.45); D.plaque(ex, ey, .42, .42, C.FN, g, .06); D.ligne([[ex + .24, ey + .2], [cx - R * .72, cy + R * .69]], '#8a93a8', .05, g); D.ligne([[ex + .24, ey - .2], [cx - R * .72, cy - R * .69]], '#8a93a8', .05, g); D.ball_([cx, cy], R, '#ffffff', g); D.ring(cx, cy, R, g, '#59607a', .09); const m = -.75 * w, yy = cy + m; for (const e of [-1, 1]) D.ligne([[cx - 1.1, cy + e * 1.75], [cx + 1.1, cy + e * 1.75]], '#59607a', .16, g); Dc.ressort([cx, cy + 1.7], [cx, yy + .45], 5, .6, g); Dc.ressort([cx, cy - 1.7], [cx, yy - .45], 5, .6, g); D.plaque(cx, yy, 1.9, .9, C.FN, g, .1); D.big('m', cx, yy, .55, g, { c: '#ffffff', w: 800, note: false }); }
      });
    },

    5(t) {
      const v = D.v, b1 = dbt(5, 1), b2 = dbt(5, 2), g1 = seg(t, b1 - .5, b1 + .2), g2 = seg(t, b2 - .5, b2 + .3), P = 4.2, tau = Math.max(0, t - T.commence + .3) % P, k = v ? .42 : .46;
      const w = v ? 5.2 : L(L(12, 11, g1), 6.0, g2), h = v ? L(L(10.8, 10.8, g1), 5.6, g2) : 8.1, y = v ? L(0, 2.85, g2) : 0, xa = v ? L(0, -2.8, g1) : L(L(0, -5.9, g1), -8.8, g2), xb = v ? 2.8 : L(5.9, -2.4, g2), z = v ? L(L(1.75, 1.25, g1), 1.2, g2) : L(2.0, 1.45, g2), W = v ? L(9.4, w, g1) : w;
      const cab = (x, al, desc) => { const vit = desc ? -tau : P - tau, haut = desc ? 40 - tau * tau / 2 : 20 + P * tau - tau * tau / 2, y0 = AS.monte(x, y, W, h, z, 0, { al, haut, lu: 528, qui: desc ? 2 : 5, y0: -1.0 * z, max: g2 > .3 || v && g1 > .3 ? 0 : 99 }), xv = x + 1.62 * z, xc = x - 1.62 * z; D.groupe(al, () => { Dc.vec(xv, y0 + 1.25 * z - vit * k * .5, 0, vit * k, C.v, { w: .2, nom: 'v', cote: vit > 0 ? -1 : 1, size: .58 }); Dc.vec(xc, y0 + 1.25 * z + .75, 0, -1.5, C.a, { al: 1, w: .22, nom: 'a', cote: -1, size: .58 }); lab(desc ? _('descend plus vite', 'going down faster') : _('monte moins vite', 'going up slower'), x, y + h / 2 - .55, 1, '#ffffff', v ? .42 : .5); }); };
      cab(xa, 1, true); if (g1 > 0) cab(xb, g1, false); const m = bump(t, T.meme5 - .4, T.meme5 + 1.0); for (const x of [xa, xb]) D.ring(x - 1.62 * z, y - 1.0 * z + 1.25 * z, 1.25, m, C.a, .09);
      if (g2 > 0) { const gx = v ? .55 : 6.95, gy = v ? -3.0 : -.25, G = Dc.graphe({ x: gx, y: gy, w: v ? 8.6 : 7.6, h: v ? 4.4 : 6.2, xmin: 0, xmax: 4.6, ymin: -4.9, ymax: 4.9, xs: [4], ys: [-4, 4], fy: q => Dc.nb(q, 1), xt: 't (s)', yt: 'v (m/s)', size: v ? .4 : .46 }); G.axes(g2); const e = seg(t, b2 + .3, b2 + 1.8), f = un(t, T.instant), r = un(t, T.arret); G.trace([[0, 0], [4, -4]], C.v, 4 * e, g2, { w: .14 }); G.trace([[0, 4], [4, 0]], C.v, 4 * e, g2, { w: .14 }); lab(_('même pente', 'same slope'), G.P(2.3, 0)[0], G.P(0, 0)[1] + (v ? .05 : 0), un(t, b2 + 1.6) * (1 - f), '#ffe0cc', .48);
        D.ring(...G.P(0, 0), .22, f, C.d, .1); D.ring(...G.P(4, 0), .22, f, C.d, .1); lab(_('arrêt : v = 0', 'at rest: v = 0'), G.P(2, 0)[0], G.P(0, 0)[1] + .05, r, '#c4ecd2', .5); }
    },

    6(t) {
      const v = D.v, b1 = dbt(6, 1), b2 = dbt(6, 2), g = seg(t, b2 - .5, b2 + .3), z = v ? L(1.75, 1.45, g) : L(2.0, 1.75, g), x = v ? -2.85 : L(-5.4, -8.7, g), yc = v ? L(0, 2.6, g) : 0, y0 = yc - 1.35 * z, f = un(t, T.tension), s = un(t, T.corps, .6), it = seg(t, b1, b1 + .5), nx = un(t, T.interne + .5, .5);
      Dy.cabine(x, y0, z, { cable: v ? yc + (g > .02 ? 3.0 : 5.6) : undefined }); if (s > 0) D.groupe(s, () => D.ligne([[x - 1.45 * z, y0 - .28 * z], [x + 1.45 * z, y0 - .28 * z], [x + 1.45 * z, y0 + 2.8 * z], [x - 1.45 * z, y0 + 2.8 * z]], '#e86400', .09, 1, { tirets: 1, ferme: 1 })); lab('1 800 kg'.replace(' ', _('\u00a0', ',')), x, y0 - .78 * z, s, '#ffe0cc', .56);
      /* the forces between the person and the floor: internal */
      const al = it * (1 - .7 * nx) * (1 - g); if (it > 0) { Dc.vec(x - .62 * z, y0 + .16 * z, 0, .95 * z, C.FN, { al, w: .17 }); Dc.vec(x + .62 * z, y0 + 1.1 * z, 0, -.95 * z, C.FN, { al, w: .17 }); D.croix(x - .62 * z, y0 + .62 * z, .30, nx * (1 - g)); D.croix(x + .62 * z, y0 + .62 * z, .30, nx * (1 - g)); }
      const X = v ? 2.65 : L(4.7, -.8, g), W = v ? 5.5 : L(8.4, 6.6, g), H = v ? L(9.0, 5.6, g) : 7.8, l = v ? L(2.7, 1.7, g) : 2.6, X0 = X; D.carte(X, yc, W, H, 1); D.big(_('cabine|et contenu', 'cabin and|contents'), X0 + .4, yc, v ? .4 : .44, s, { al: 'left', c: '#59607a', w: 650 }); const te = L(1, 1.12, g);
      Dc.vec(X0, yc, 0, l * te, C.T, { al: f, k: f, w: .22 }); Dc.mot('F~T~', X0 - .72, yc + l * .62, .62, f, { c: C.T, fleche: 1 }); const w = un(t, T.corps + .6); Dc.vec(X0, yc, 0, -l, C.Fg, { al: w, k: w, w: .22 }); Dc.mot('F~g~', X0 - .72, yc - l * .62, .62, w, { c: C.Fg, fleche: 1 }); lab(_('17 640 N', '17,640 N'), X0 + 1.45, yc - l * .74, w, '#e6dcfb', .5); const r = un(t, T.val); lab(r > .5 ? _('19 440 N', '19,440 N') : '?', X0 + 1.45, yc + l * .74, f * Math.abs(1 - 2 * r), '#ffe7ad', .5); D.ball('#e86400', X0, yc, .2, 1);
      if (g > 0) Ph.feuille(v ? 0 : 7.7, v ? -3.4 : 0, v ? 10.8 : 8.2, v ? 4.3 : 5.6, [[['F~T~ = m(g + a)'], un(t, b2 + .5, .5), .62], [[_('= 1 800 × (9,8 + 1,0)', '= 1,800 × (9.8 + 1.0)')], un(t, T.val - 1.6, .5), .56], [[{ t: _('= 19 440 N', '= 19,440 N'), c: '#8a5f00', w: 800 }], r, .68], [[_('à l’arrêt : 17 640 N', 'at rest: 17,640 N')], un(t, T.arret6), .46, .1]], { al: g, e: .3 });
    },

    7(t) {
      const v = D.v, b1 = dbt(7, 1), b2 = dbt(7, 2), o1 = seg(t, b1 - .4, b1), o2 = seg(t, b2 - .35, b2 + .05), z = v ? 2.3 : 2.05, z0 = t - T.tombe + .2, fl = seg(t, T.tombe, T.zero7), n = v ? 11 : 13;
      if (o1 < 1) D.groupe(1 - o1, () => { const d = z0 > 0 ? .5 * 9.8 * (z0 * .55) ** 2 : 0, y0 = AS.monte(0, 0, n, v ? 11 : 8.1, z, 0, { haut: 150 - d, lu: t < T.tombe ? 588 : 588 * (1 - seg(t, T.tombe, T.tombe + .5)), flotte: .42 * fl, bras: .8 * fl, cable: z0 > 0 ? 0 : undefined, y0: -1.25 * z }); const a = un(t, T.tombe + .5); Dc.vec(v ? 4.2 : 1.95 * z, y0 + 1.55 * z, 0, -1.25 * z, C.a, { al: a, k: a, w: .24 }); lab(_('−9,8 m/s²', '−9.8 m/s²'), v ? 4.2 : 1.95 * z, y0 + 1.95 * z, a, '#ffe0cc', v ? .42 : .54); });
      if (o1 > 0 && o2 < 1) D.groupe(o1 * (1 - o2), () => {
        const W = 2 * D.bords.r + .2; Dc.ciel('jour', 1, { y: D.bords.b - 1 }); const fz = x => (v ? 3.6 : 3.1) - x * x * (v ? .155 : .062), u = L(v ? -7 : -13, v ? 7 : 13, lin(t, b1 - .2, fin(7, 1) + .3)), y = v ? 1.2 : 0, X0 = v ? 3.6 : 7.2, cou = x => { const a = Math.abs(x); return a <= X0 ? fz(x) : fz(X0) - (v ? .155 : .062) * 2 * X0 * (a - X0); }, Q = []; for (let i = 0; i <= 60; i++) { const x = L(-X0, X0, i / 60); Q.push([x, cou(x) + (v ? 1.1 : 0) - .0]); } const p = un(t, T.parabole, .8), dy = v ? 1.1 : 0; D.ligne(Q, '#ffffff', .16, p, { tirets: 1 }); lab('15 à 20 s'.replace('à', _('à', 'to')), 0, fz(0) + dy - (v ? 1.6 : 1.5), p, '#ffffff', .54);
        const e = .05, pen = Math.atan2(cou(u + e) - cou(u - e), 2 * e); Dy.jet(u, cou(u) + dy, v ? .15 : .22, { rot: pen });
        /* inside the plane */
        const cx = 0, cy = v ? -2.9 : -2.05, w = v ? 9.6 : 11.4, h = v ? 4.6 : 3.7, a = un(t, T.avion + .4, .7), li = Math.abs(u) < X0 ? 1 : 0, f = .5 + .5 * Math.sin(t * 1.1); D.groupe(a, () => { D.plaque(cx, cy, w + .3, h + .3, '#59607a', 1, .5); Dc.vue(cx, cy, w, h, 1, () => { D.plaque(0, 0, w, h, '#eef2f9', 1, 0); for (let i = -2; i <= 2; i++) D.plaque(i * w * .2, h * .20, .8, 1.0, '#a9d3f5', 1, .35); D.plaque(0, -h / 2 + .2, w, .4, '#aeb8cc', 1, 0); const zz = v ? 1.75 : 1.5; Dc.face(-w * .26, -h / 2 + .7 + .35 * f * li, zz, { qui: 5, ombre: 0, bras: .75 * li, rot: .25 * Math.sin(t * .7) * li }); Dc.face(w * .20, -h / 2 + .75 + .35 * (1 - f) * li, zz, { qui: 3, ombre: 0, bras: .9 * li, rot: -.2 * Math.sin(t * .6) * li }); Dc.balle('tennis', -.3 + .4 * Math.sin(t * .5), .1 + .4 * Math.sin(t * .8), .26, t); }); });
      });
      if (o2 > 0) D.groupe(o2, () => {
        const w = v ? 11 : 23.4, h = v ? 11.2 : 8.1; Dc.vue(0, 0, w, h, 1, () => { D.plaque(0, 0, w, h, '#eef2f9', 1, 0); for (let i = -3; i <= 3; i++) D.plaque(i * (v ? 2.9 : 3.6), v ? 2.9 : 1.7, 1.5, 2.0, '#a9d3f5', 1, .6); D.plaque(0, -h / 2 + .45, w, .9, '#aeb8cc', 1, 0); });
        const f = .25 * Math.sin(t * 1.1), x = v ? 0 : -1, zz = v ? 2.9 : 2.5, y0 = v ? -2.6 : -2.05; Dc.face(x, y0 + f, zz, { qui: 5, ombre: 0, bras: .8, rot: .08 * Math.sin(t * .7) }); const a = un(t, T.attire), b = un(t, T.appui), cy = y0 + f + 1.0 * zz; Dc.vec(x, cy, 0, -2.6, C.Fg, { al: a, k: a, w: .26 }); Dc.mot('F~g~', x - .75, cy - 2.0, .7, a, { c: C.Fg, fleche: 1 }); lab(_('mg, comme au sol', 'mg, as on the ground'), v ? 2.9 : x + 4.0, cy - (v ? 2.0 : 1.1), a, '#e6dcfb', v ? .46 : .54); const yb = -h / 2 + 1.05; lab('F⃗~N~ = 0', v ? 2.9 : x + 4.0, yb + .55, b, '#d3f1f3', .6);
      });
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, b1 = dbt('bilan', 1), q = mod((t - s) * 1.55, 20) - 1.2, f = un(t, T.formule), ac = bump(t, T.acc - .3, T.acc + 1.2), g = seg(t, b1 - .4, b1 + .2), k = [un(t, T.a), un(t, T.v), un(t, T.h)];
      const x0 = v ? -3.5 : -8.9, y = v ? 3.0 : 0, z = v ? 1.12 : 1.6, y0 = AS.monte(x0, y, v ? 3.9 : 5.4, v ? 5.3 : 8.1, z, q, { y0: v ? -1.15 : -1.9, size: v ? .42 : undefined, cotes: 0 }), A = AS.a(q); if (A) Dc.vec(x0 + 1.42 * z, y0 + 1.25 * z - A * .7, 0, A * 1.4, C.a, { w: .2 });
      const X = v ? 2.0 : 2.9, Y = v ? L(3.0, 4.6, g) : L(2.35, 3.05, g), H = v ? L(3.0, 2.0, g) : L(2.4, 1.8, g), sz = v ? .72 : L(1.0, .84, g); D.carte(X, Y, v ? 6.6 : 17.2, H, 1); Dc.eq(['F~N~ = m(g + ', { t: 'a', c: C.a, w: 800 }, ')'], X, Y, sz, f); if (ac > 0) D.ring(X + (v ? 1.55 : 2.05 * sz + .3), Y, .5 * sz / .8, ac, C.a, .08);
      const o = un(t, T.acc + .2, .6) * (1 - seg(t, b1 - .5, b1 - .2)); [[_('a⃗ vers le haut', 'a⃗ upwards'), 'F~N~ > mg'], ['a = 0', 'F~N~ = mg'], [_('a⃗ vers le bas', 'a⃗ downwards'), 'F~N~ < mg']].forEach(([a, b], i) => { const yy = (v ? -1.35 : -.35) - i * (v ? 1.5 : 1.35), cx = v ? 0 : 2.9, w = (i === 1 ? A === 0 : i ? A < 0 : A > 0) ? 1 : 0; D.plaque(cx, yy, v ? 10 : 12, 1.1, '#ffe0cc', o * w, .12); D.big(a, cx - .5, yy, .56, o, { al: 'right', c: C.a, w: 750 }); D.big(b, cx + .7, yy, .56, o, { al: 'left', w: 750 }); });
      const P = v ? [[2.35, 1.75, 5.4, 2.0], [.45, -1.55, 9.2, 2.0], [.45, -4.55, 9.2, 1.75]] : [[-2.7, -1.0, 4.3, 4.0], [3.15, -1.0, 4.3, 4.0], [9.1, -1.0, 4.3, 4.0]];
      [['a', AS.PA, C.a], ['v', AS.v, C.v], ['h', AS.h, C.d]].forEach(([n, F, c], i) => { const G = AS.graphe(n, ...P[i], { size: .4, xs: v ? [0, 4, 12, 16] : [0, 8, 16], ...(n === 'h' ? { ys: v ? [48] : [8, 40, 48] } : {}), ...(i ? {} : { fx: q => q === 8 ? '' : String(q) }) }); G.axes(k[i]); G.trace(F, c, 99, k[i] * .25, { w: .1, de: -1.2 }); G.trace(F, c, Math.max(q, -1.2), k[i], { w: .13, bout: 1, de: -1.2 }); });
    }
  };
}
const PLANCHES = {};
