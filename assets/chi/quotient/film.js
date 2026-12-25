/* N₂O₄ ⇌ 2 NO₂ at 100 °C */
const QK = .211, qFin = (a, b) => { const T = 2 * a + b, m = (-QK / 2 + Math.sqrt(QK * QK / 4 + 2 * QK * T)) / 2; return [(T - m) / 2, m]; }, qQ = (a, b) => b * b / Math.max(1e-6, a);

function creerFilm({ at, SC, _, LG }) {
  const { lab, vu, sc, tot, BLEU, ROUGE, VERT, OR } = Eq, dbt = (n, i = 0) => SC[n].beats[i].t0, nb = Ch.nombre.bind(Ch), P = '#a34a12', R = '#1f55e0', KC = '#12884f', QC = '#c9187a', RQ = '#ffc9e0';
  /* the gas in its tube, 100 pairs for one mol/L */
  const gaz = (x, y, w, h, a, b, t, al, ph = t * .5) => { const N = Math.round((2 * a + b) / 2 * 100); Eq.gazNO2(x, y, w, h, N, a * 100, { al, t, ph, r: D.v ? .19 : .21, teinte: .75 }); };
  /* the line with K~c~ standing still and Q moving */
  const droite = (x, y, w, a, b, q, al, aq, o = {}) => { const X = Eq.axe(x, y, w, a, b, al, { size: .36 }), xk = X(o.K || QK); D.ligne([[xk, y], [xk, y + .95]], KC, .09, al); lab(o.nk || 'K~c~ = ' + nb(QK, 2), xk, y + 1.3, al, VERT, .46); if (aq > .01) { const xq = X(q); D.ball(QC, xq, y, .27, aq, 'Q', { tc: '#fff' }); lab(o.nq || 'Q = ' + Eq.sig(q, q < 1 ? 2 : 3), xq, y - 1.35, aq, RQ, .46); } return X; };
  const sens = (x, y, l, s, al) => { if (al > .01) D.ligne(s > 0 ? [[x - l / 2, y], [x + l / 2, y]] : [[x + l / 2, y], [x - l / 2, y]], GREEN, .2, al, { fleche: 1 }); };

  /* the three tubes of steps 2, 3 and 4 */
  const cas = (n, t, A, B, u, s, m) => {
    const v = D.v, a = sc(t, SC[n].t0), F = qFin(A, B), ca = L(A, F[0], u), cb = L(B, F[1], u), q = qQ(ca, cb), kq = tot(t, at(n, 0, 'calc')), X = v ? 0 : -6.0, bw = v ? 10 : 8, bh = v ? 3.1 : 3.9, by = v ? 3.6 : 1.9; gaz(X, by, bw, bh, ca, cb, t, a);
    D.mots([['[N₂O₄] = ' + nb(ca, 3), R], ['     [NO₂] = ' + nb(cb, 3), P]], X, by - bh / 2 - .55, v ? .46 : .46, a); const xf = v ? 0 : 4.9;
    if (!v) { Ch.eq('N₂O₄ ⇌ 2 NO₂', xf, 3.4, .74, a, { c: { 'N₂O₄': R, 'NO₂': P } }); } const yf = v ? -.25 : 1.15, z = v ? .56 : .64, f = seg(t, at(n, 0, 'calc') - 1.3, at(n, 0, 'calc') - .7);
    Ch.frac(nb(cb, 3) + '²', nb(ca, 3), xf, yf, z, a * f, { avant: 'Q =', apres: '= ' + nb(q, q < .1 ? 3 : 2), ch: P, cb: R }); const w = v ? 9.6 : 17; droite(0, v ? -3.3 : -2.35, w, -2, 1, q, a * tot(t, at(n, 0, 'calc') - .2), a * kq);
    if (s) sens(xf, v ? -5.5 : 2.45, v ? 3.4 : 4.2, s, a * tot(t, m)); return { v, a, X, by, bh, bw, xf, q };
  };

  return {
    0(t) {
      const v = D.v, a = sc(t, SC[0].t0), y = v ? 1.4 : .6, w = v ? 9.6 : 11, h = v ? 5.4 : 4.6; gaz(0, y, w, h, .07, .13, t, a, t * .2); const s = tot(t, at(0, 1, 'sens')), d = tot(t, at(0, 2, 'dit')), yy = y - h / 2 - (v ? 1.3 : 1.05);
      Ch.eq('N₂O₄ ⇌ 2 NO₂', 0, yy, v ? .7 : .74, a, { c: { 'N₂O₄': R, 'NO₂': P } }); const e = v ? 0 : 0, k = 1 - d, q = Math.sin(t * 1.6); D.big('?', v ? 4.4 : 7.6, v ? yy : y, 1.6 + .1 * q, a * s * k, { c: QC, w: 800, note: false }); D.big('?', v ? -4.4 : -7.6, v ? yy : y, 1.6 + .1 * q, a * s * k, { c: QC, w: 800, note: false });
      lab(_('le quotient réactionnel, Q', 'the reaction quotient, Q'), 0, v ? yy - 1.5 : y + 3.0, a * d, RQ, .54);
    },

    1(t) {
      const v = D.v, a = sc(t, SC[1].t0), xf = v ? -2.7 : -7.0, z = v ? .56 : .72, k1 = tot(t, at(1, 0, 'eq') - .4), k2 = tot(t, at(1, 1, 'q')), y1 = v ? 4.2 : 2.3, y2 = v ? 4.2 : -1.3, x2 = v ? 2.8 : xf;
      Ch.frac('[NO₂]²', '[N₂O₄]', xf, y1, z, a * k1, { avant: 'K~c~ =', ch: P, cb: R, c: KC }); Ch.frac('[NO₂]²', '[N₂O₄]', x2, y2, z, a * k2, { avant: 'Q =', ch: P, cb: R, c: QC }); lab(_('à l’équilibre', 'at equilibrium'), xf, y1 - (v ? 1.55 : 1.6), a * tot(t, at(1, 0, 'eq')), VERT, .44); lab(_('en ce moment', 'right now'), x2, y2 - (v ? 1.55 : 1.6), a * tot(t, at(1, 1, 'moment')), RQ, .44);
      const G = D.graphe({ x: v ? .45 : 4.4, y: v ? -2.2 : .1, w: v ? 8.6 : 10.4, h: v ? 4.6 : 5.6, xmax: 10, ymax: .3, ys: [0, .1, .2, .3], xt: _('Temps', 'Time'), yt: 'Q', size: v ? .36 : .4 }), g = seg(t, at(1, 1, 'moment') + .4, at(1, 1, 'moment') + 1.2), A = .1, F = qFin(A, 0), Qx = x => { const u = 1 - Math.exp(-x * .55); return qQ(L(A, F[0], u), L(0, F[1], u)); }, n = L(0, 10, lin(t, at(1, 2, 'zero') + .2, at(1, 2, 'k') + .5));
      G.axes(a * g); const p = G.P(0, QK), q = G.P(10, QK); D.ligne([p, q], KC, .07, a * g, { tirets: 1 }); lab('K~c~', q[0] - .6, p[1] + .6, a * g, VERT, .44); const o = tot(t, at(1, 2, 'zero')); G.trace(Qx, QC, n, a * o); const e = G.P(n, Qx(n)); D.ball(QC, e[0], e[1], .24, a * o, 'Q', { tc: '#fff' });
    },

    2(t) { const m = at(2, 2, 'droite'), u = 1 - Math.exp(-4 * seg(t, m, at(2, 2, 'k') + .6)) * (1 - seg(t, m, at(2, 2, 'k') + .6)), c = cas(2, t, .10, .05, u, 1, m); lab('Q < K~c~', c.v ? 3.6 : c.xf, c.v ? -4.65 : -.55, c.a * vu(t, at(2, 1, 'petit') - .2, null), OR, .52); },
    3(t) { const m = at(3, 2, 'gauche'), u = 1 - Math.exp(-4 * seg(t, m, at(3, 2, 'k') + .6)) * (1 - seg(t, m, at(3, 2, 'k') + .6)), c = cas(3, t, .05, .15, u, -1, m), e = tot(t, at(3, 3, 'pareil')); lab('Q > K~c~', c.v ? 3.6 : c.xf, c.v ? -4.65 : -.55, c.a * vu(t, at(3, 1, 'grand') - .2, at(3, 2, 'k') + .2), OR, .52); if (e > 0) lab(_('comme l’autre tube', 'just like the other tube'), c.X, c.by + c.bh / 2 - .5, c.a * e, '#ffffff', .46); },
    4(t) { const F = qFin(.1, .05), c = cas(4, t, F[0], F[1], 0, 0, 0); lab(_('à l’équilibre', 'at equilibrium'), c.v ? 3.6 : c.xf, c.v ? -4.65 : -.55, c.a * tot(t, at(4, 1, 'eq')), VERT, .52); Eq.vitesses(c.xf, c.v ? 100 : 2.5, 1, 1, 2.6, c.v ? 0 : c.a * tot(t, at(4, 2, 'reagir')), { e: .15, w: .13 }); if (c.v) lab(_('les deux sens continuent', 'both directions go on'), 0, c.by + c.bh / 2 - .5, c.a * tot(t, at(4, 2, 'reagir')), '#ffffff', .44); },

    5(t) {
      const v = D.v, a = sc(t, SC[5].t0), w = v ? 9.4 : 17, y1 = v ? 1.9 : 1.3, k = tot(t, at(5, 0, 'droite') - .3), T = at(5, 1, 'q'), S = at(5, 1, 'sens'), D1 = at(5, 2, 'd'), G1 = at(5, 2, 'g'), fx = at(5, 3, 'fixe'), b3 = dbt(5, 3);
      /* Q starts at the left, comes to K, then starts again from the right */
      const go1 = seg(t, D1 - .1, D1 + 1.1), re = seg(t, D1 + 1.2, G1 - .5), go2 = seg(t, G1 - .1, G1 + 1.3), lq = L(L(-1.8, Math.log10(QK), go1), .75, re), lf = go2 > 0 ? L(.75, Math.log10(QK), go2) : lq, q = 10 ** lf, X = Eq.axe(0, y1, w, -2, 1, a * k, { size: .38 }), xk = X(QK), xq = X(q);
      D.ligne([[xk, y1], [xk, y1 + 1.0]], KC, .1, a * k); lab('K~c~', xk, y1 + 1.4, a * k, VERT, .54); if (t > fx - .3) D.ring(xk, y1 + 1.4, v ? .95 : .85, a * vu(t, fx - .3, SC[5].t0 + 1e4), GOLD, .09);
      D.ball(QC, xq, y1, .36, a * k, 'Q', { tc: '#fff' }); const dv = Math.abs(xk - xq), fl = a * tot(t, S - .4) * cl((dv - .7) / .5), s = Math.sign(xk - xq); if (fl > .01) { const y = y1 - 1.45; D.ligne([[xq, y], [xk, y]], GREEN, .2, fl, { fleche: 1 }); }
      const z = v ? .84 : 1.0, y2 = v ? -2.0 : -1.8, E = Ch.eq('N₂O₄ ⇌ 2 NO₂', 0, y2, z, a, { c: { 'N₂O₄': R, 'NO₂': P } }), d = vu(t, D1 - .2, G1 - .6), g = vu(t, G1 - .2, b3 + 1), yy = y2 - 1.35; sens(0, yy, 4, 1, a * d); sens(0, yy, 4, -1, a * g); lab(_('produits', 'products'), v ? 3.2 : 6.0, v ? yy - 1.3 : y2, a * d, '#f0c4a2', .52); lab(_('réactifs', 'reactants'), v ? -3.2 : -6.0, v ? yy - 1.3 : y2, a * g, BLEU, .52); lab(_('K~c~ ne bouge pas', 'K~c~ does not move'), 0, v ? yy - 1.3 : yy, a * tot(t, fx), VERT, .52);
    },

    6(t) {
      const v = D.v, a = sc(t, SC[6].t0), C = [['H₂', .20, .10, R], ['I₂', .20, .10, R], ['HI', .40, .20, P]], d = seg(t, at(6, 1, 'divise') - .1, at(6, 1, 'divise') + .8), xb = v ? -3.4 : -7.6, yb = v ? .7 : -2.7, h = v ? 3.8 : 5.6; Ch.eq('H₂ + I₂ ⇌ 2 HI', v ? 0 : 3.0, v ? 5.1 : 3.4, v ? .64 : .8, a, { c: { 'H₂': R, 'I₂': R, HI: P } });
      const cy = yb + h * .325, r0 = h * .325; D.ball_([xb, cy], r0 * .97, 'rgba(150,80,200,.20)', a); const gz = []; for (let i = 0; i < 16; i++) { const p = Eq.vol(i, t, r0 * 1.25, r0 * 1.25, .7); gz.push([xb + p[0], cy + p[1]]); } Eq.ecarte(gz, v ? .42 : .6).forEach((p, i) => { { const l = Math.hypot(p[0] - xb, p[1] - cy), m = r0 * .72; if (l > m) p = [xb + (p[0] - xb) * m / l, cy + (p[1] - cy) * m / l]; } const e = i % 4, r = t + i * 1.3, l = v ? .11 : .16, z = v ? .72 : 1, [m, n, s1, s2] = e === 0 ? ['H', 'H', .15, .15] : e === 1 ? ['I', 'I', .25, .25] : ['H', 'I', .15, .25]; D.ball(m, p[0] + Math.cos(r) * l, p[1] + Math.sin(r) * l, s1 * z, a, ''); D.ball(n, p[0] - Math.cos(r) * l, p[1] - Math.sin(r) * l, s2 * z, a, ''); });
      Ch.verre('ballon', xb, yb, h, { al: a, bouchon: 1 }); lab('2,0 L'.replace(',', LG === 'en' ? '.' : ','), xb, yb - .55, a * tot(t, at(6, 0, 'ballon')), '#ffffff', .48);
      const x0 = v ? 2.2 : 2.9, y0 = v ? 3.5 : 1.95, p = v ? 1.15 : 1.05; C.forEach(([n, m, c, co], i) => { const y = y0 - i * p, k = seg(t, at(6, 0, 'quantites') - .7 + i * .2, at(6, 0, 'quantites') - .2 + i * .2); D.plaque(x0, y, v ? 6.4 : 11, p - .14, i > 1 ? '#f8dcc6' : '#dbe4ff', a * k, .14);
        if (v) D.mots([[n + ' : ', co, 750], [d < .5 ? nb(m, 2) + ' mol' : nb(c, 2) + ' mol/L', INK, 700]], x0, y, .5, a * k * Math.abs(1 - 2 * d) ** .5); else { D.big(n, x0 - 5.0, y, .54, a * k, { c: co, al: 'left' }); D.big(nb(m, 2) + ' mol', x0 - 1.7, y, .52, a * k, { w: 650 }); D.big('÷ ' + nb(2, 1) + ' L', x0 + .7, y, .46, a * d, { w: 600, c: GREY }); D.big(nb(c, 2) + ' mol/L', x0 + 3.6, y, .52, a * d, { w: 700 }); } });
      const f = tot(t, at(6, 2, 'q')), q4 = tot(t, at(6, 2, 'quatre')), y3 = v ? -2.0 : -2.2, k = tot(t, at(6, 3, 'k')), hi = tot(t, at(6, 3, 'hi')); Ch.frac(nb(.2, 2) + '²', nb(.1, 2) + ' × ' + nb(.1, 2), v ? -1.0 : 0, y3, v ? .66 : .72, a * f, { avant: 'Q =', ch: P, cb: R }); D.big('= ' + nb(4, 1), v ? 3.4 : 3.9, y3, v ? .8 : .9, a * q4, { c: QC }); lab('K~c~ = 54', v ? -2.9 : 7.6, v ? -4.2 : -1.75, a * k, VERT, .52); lab(_('il se forme du HI', 'HI forms'), v ? 2.3 : 7.6, v ? -4.2 : -2.85, a * hi, '#f0c4a2', v ? .44 : .48);
    },

    7(t) {
      const v = D.v, a = sc(t, SC[7].t0), F0 = qFin(.1, .05), J = at(7, 1, 'ajout') + .1, B = .10, F1 = qFin(F0[0], F0[1] + B), t2 = dbt(7, 2) + .1, fin = at(7, 2, 'neuf') + .4, x = t < J ? 0 : t, ent = seg(t, J, J + .8), u = t < t2 ? 0 : 1 - Math.exp(-4.2 * (t - t2) / (fin - t2)), ca = L(F0[0], F1[0], u), cb = L(F0[1] + B * ent, F1[1], u), X = v ? 0 : -6.2, y = v ? 3.0 : .5, w = v ? 9.4 : 7.6, h = v ? 4.0 : 5.4;
      /* the gas: the ten molecules that are added come in from the valve on the left */
      const N0 = Math.round((2 * F0[0] + F0[1]) / 2 * 100), N = N0 + 5, r = v ? .19 : .21; D.plaque(X - w / 2 - .5, y + h * .25, 1.1, .42, '#8d97ad', a, .06); D.plaque(X - w / 2 - .55, y + h * .25 + .42, .22, .5, '#6f7a93', a, .05); D.plaque(X - w / 2 - .55, y + h * .25 + .72, .8, .18, '#c2262e', a, .08);
      if (ent <= 0) Eq.gazNO2(X, y, w, h, N0, F0[0] * 100, { al: a, t, r, teinte: .8 }); else { Eq.gazNO2(X, y, w, h, N0, ca * 100 * N0 / N, { al: a, t, r, teinte: L(.8, .8 * N / N0, ent) * 1 }); const S = Eq.foule(w, h, 5, ca * 100 * 5 / N, { t: t + 40, v: 1.3, d: r * 1.64, ra: r * 2.05, ph: t * .3 }); S.P.forEach((p, i) => ['a', 'b'].forEach((c, j) => { const e = seg(t, J + (2 * i + j) * .06, J + .5 + (2 * i + j) * .08), q = mix([X - w / 2 + .3, y + h * .25], [X + p[c][0], y + p[c][1]], e); if (e > 0) Eq.no2(q[0], q[1], r, p.q > .5 ? p.r + (j ? 0 : Math.PI) : 6 * hasard(i * 2 + j) + t, a); })); }
      D.mots([['[N₂O₄] = ' + nb(ca, 3), R], ['     [NO₂] = ' + nb(cb, 3), P]], X, y - h / 2 - .6, v ? .46 : .44, a);
      const s0 = SC[7].t0, W0 = Math.max(0, t2 - J - .8), clock = T => T < J + .8 ? T : T < t2 ? J + .8 : T - W0, dur = fin + 1 - s0 - W0, G = D.graphe({ x: v ? .5 : 4.8, y: v ? -2.75 : .2, w: v ? 8.6 : 9.8, h: v ? 3.2 : 5.6, xmax: dur, ymax: .8, ys: [0, .2, .4, .6, .8], xt: _('Temps', 'Time'), yt: 'Q', size: v ? .36 : .4 }), Qx = z => { const T = z + s0, e = seg(T, J, J + .8), uu = T < J + .8 ? 0 : 1 - Math.exp(-4.2 * (T - J - .8) / (fin - t2)); return qQ(L(F0[0], F1[0], uu), L(F0[1] + B * e, F1[1], uu)); }, n = cl(clock(t) - s0, 0, dur); G.axes(a); const p = G.P(0, QK), q = G.P(dur, QK); D.ligne([p, q], KC, .07, a, { tirets: 1 }); lab('K~c~', q[0] - .5, p[1] - .55, a * tot(t, at(7, 0, 'egaux') - .5), VERT, .44); G.trace(z => Qx(z), QC, n, a); const e = G.P(n, Qx(n)); D.ball(QC, e[0], e[1], .24, a, 'Q', { tc: '#fff' }); lab(_('+ NO₂', '+ NO₂'), G.P(J - s0, 0)[0] - 1.3, G.P(0, .62)[1], a * vu(t, J - .1, null), '#f0c4a2', .46);
      lab(_('nouvel|équilibre', 'new|equilibrium'), G.P(dur * .86, 0)[0], G.P(0, .5)[1], a * tot(t, at(7, 2, 'neuf')), VERT, .46);
    },

    bilan(t) {
      const v = D.v, a = sc(t, SC.bilan.t0), K = [[at('bilan', 0, 'petit'), 'Q < K~c~', _('vers les produits', 'toward the products'), 1, '#f8dcc6'], [at('bilan', 1, 'egal'), 'Q = K~c~', _('équilibre', 'equilibrium'), 0, '#c9efd9'], [at('bilan', 1, 'grand'), 'Q > K~c~', _('vers les réactifs', 'toward the reactants'), -1, '#dbe4ff']];
      K.forEach(([T, s, m, d, c], i) => { const k = seg(t, T - .4, T + .2), x = v ? 0 : (i - 1) * 7.0, y = v ? 3.6 - i * 3.6 : .2, w = v ? 9.6 : 6.5, h = v ? 3.1 : 5.4; D.plaque(x, y, w, h, c, a * L(.25, 1, k), .3); D.big(s, x, y + (v ? .85 : 1.55), v ? .86 : .96, a * L(.3, 1, k)); const yf = y - (v ? .1 : .05), l = v ? 3.6 : 3.8; if (d) D.ligne(d > 0 ? [[x - l / 2, yf], [x + l / 2, yf]] : [[x + l / 2, yf], [x - l / 2, yf]], GREEN, .2, a * k, { fleche: 1 }); else Ch.fleche(x - l / 2, x + l / 2, yf, '⇌', a * k, v ? .075 : .11, GREEN); D.big(m, x, y - (v ? .95 : 1.6), v ? .5 : .5, a * k, { w: 650 }); });
    }
  };
}
