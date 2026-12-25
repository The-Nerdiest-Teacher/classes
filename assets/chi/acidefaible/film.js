const AF = { H: '#c2262e', A: '#0f6f55', O: '#1f55e0', X: '#c9187a', K: '#8a6400' };

function creerFilm({ at, SC, _, LG }) {
  const { lab, vu, sc, tot, BLEU, ROUGE, VERT, OR } = Eq, dbt = (n, i = 0) => SC[n].beats[i].t0, N = (v, d) => Ch.nombre(v, d), KE = _('K~eau~', 'K~w~'), pc = (v, d = 1) => N(v, d) + (LG === 'en' ? '%' : '\u00a0%'), Ka = 1.8e-5, ion = C => (-Ka + Math.sqrt(Ka * Ka + 4 * Ka * C)) / 2;
  const boite = (x, y, w, h, c, al) => { D.plaque(x, y, w, h, 'rgba(255,255,255,.7)', al, .3); D.plaque(x, y, w, h, c, al * .28, .3); D.cadreFin(x, y, w, h, al, '#8fa3c0', .05); };
  /* 75 molecules in a box, n of them have given their proton */
  const peuple = (x, y, w, h, t, al, don, c, r) => { boite(x, y, w, h, Eq.EAU, al); const col = 15, dx = (w - .9) / (col - 1), dy = (h - .9) / 4; for (let i = 0; i < 75; i++) { const a = i % col, b = Math.floor(i / col), X = x + (a - 7) * dx + .05 * Math.sin(t * 1.4 + i * 2.1), Y = y + (b - 2) * dy + .05 * Math.cos(t * 1.2 + i * 1.3), k = don(i); Eq.ha(X, Y, r, i * 2.4 + .3 * Math.sin(t + i), 1 - k, al, { c, n: '' }); if (k > .02) { const g = i * 2.4, u = .5 * dx; D.ball(Eq.PROTON, cl(X + Math.cos(g) * L(r * 1.1, u, k), x - w / 2 + .2, x + w / 2 - .2), cl(Y + Math.sin(g) * L(r * 1.1, u, k), y - h / 2 + .2, y + h / 2 - .2), r * .62, al, ''); } } };

  return {
    0(t) {
      const v = D.v, a = sc(t, SC[0].t0), co = at(0, 0, 'conc'), u = at(0, 1, 'un'), d = at(0, 1, 'deux'), pe = at(0, 2, 'peu'), P = v ? 2.75 : 5.0, h = v ? 4.2 : 4.8, y = v ? -2.6 : -2.7;
      [[-1, 'HCl', 1, u, ROUGE], [1, 'CH₃COOH', 2.87, d, VERT]].forEach(([s, n, p, m, bg]) => { const x = s * P - (v ? 0 : 1.3), k = seg(t, m - .5, m + .2); Ch.verre('becher', x, y, h, { al: a, niveau: .6, couleur: Eq.couleurPH(L(7, p, k)), opaque: .62 }); Eq.phmetre(x + (v ? .3 : 4.0), v ? y + h + 1.5 : 1.7, v ? 2.0 : 2.5, L(7, p, k), [x + (v ? .5 : .8), y + h * .2], a); lab(n, x, y - .85, a, bg, v ? .5 : .56); D.big(_('0,10 mol/L', '0.10 mol/L'), x + (v ? 0 : 4.0), v ? y - 1.75 : -.6, v ? .46 : .58, a * tot(t, co), { w: 750 }); if (!v) D.big('pH ' + N(p, s < 0 ? 0 : 1), x + 4.0, -1.6, .7, a * tot(t, m), { w: 800, c: AF.H }); });
      const q = a * tot(t, pe); for (let i = 0; i < 2; i++) { const x = (i ? 1 : -1) * P - (v ? 0 : 1.3); for (let j = 0; j < (i ? 1 : 8); j++) { const z = Eq.vol(j + 9 * i, t, v ? 1.5 : 1.9, v ? 1.0 : 1.3, .4); Eq.h3o(x - (v ? .3 : .3) + z[0], y + h * .3 + z[1], v ? .2 : .24, t + j, q); } } if (v) lab('H₃O⁺', 0, -1.2, q, '#ffffff', .5); else for (const s of [-1, 1]) D.big('H₃O⁺', s * P - 1.8, y + h * .74, .5, q, { w: 750, c: AF.H });
    },

    1(t) {
      const v = D.v, a = sc(t, SC[1].t0), to = at(1, 0, 'toutes'), un = at(1, 1, 'une'), di = at(1, 2, 'dilue'), b1 = dbt(1, 1), w = v ? 10.4 : 11.8, h = v ? 3.1 : 3.2, y1 = v ? 2.7 : 2.1, y2 = v ? -2.4 : -1.95, x = v ? 0 : -3.6, r = v ? .19 : .21;
      peuple(x, y1, w, h, t, a, i => ez(cl((t - to + .4 - i * .012) / .8)), '#3fae5a', r); peuple(x, y2, w, h, t, a * L(.3, 1, tot(t, b1 + .3)), i => i === 37 ? ez(cl((t - un + .3) / .8)) : 0, '#1fa07a', r);
      const q = a * tot(t, un); D.ring(x, y2, v ? .52 : .66, q, AF.H, .09); const X = v ? 0 : 6.2;
      if (v) { lab('HCl : ' + pc(100, 0), 0, y1 + 2.1, a * tot(t, to), ROUGE, .5); lab(_('CH₃COOH : 1 sur 75', 'CH₃COOH: 1 out of 75'), 0, y2 + 2.1, a * tot(t, un), VERT, .5); } else { lab('HCl', X, y1 + .8, a, ROUGE, .64); D.big(_('75 sur 75', '75 out of 75'), X, y1 - .4, .62, a * tot(t, to), { w: 750 }); lab('CH₃COOH', X, y2 + .8, a * tot(t, b1 + .3), VERT, .64); D.big(_('1 sur 75', '1 out of 75'), X, y2 - .4, .62, q, { w: 750 }); }
      lab(_('même concentration : 0,10 mol/L', 'same concentration: 0.10 mol/L'), v ? 0 : x, v ? -4.75 : .08, a * tot(t, di), OR, v ? .44 : .5);
    },

    2(t) {
      const v = D.v, a = sc(t, SC[2].t0), e = at(2, 0, 'eq'), k = at(2, 1, 'ka'), ba = at(2, 1, 'bas'), p = at(2, 2, 'petite'), b2 = dbt(2, 2), Z = v ? .5 : .74, c = { c: { 'CH₃COOH': AF.A, 'H₃O⁺': AF.H, 'CH₃COO⁻': AF.A } }; const Q = Ch.eq(v ? 'CH₃COOH + H₂O ⇌ H₃O⁺ + CH₃COO⁻' : 'CH₃COOH + H₂O ⇌ H₃O⁺ + CH₃COO⁻', 0, v ? 4.6 : 3.1, v ? .47 : .78, a * tot(t, e), c);
      const f = a * tot(t, k); Ch.frac('[H₃O⁺] [CH₃COO⁻]', '[CH₃COOH]', 0, v ? 2.2 : .8, v ? .6 : .82, f, { avant: 'K~a~ =', ch: t > k ? AF.H : INK, cb: t > ba - .2 ? AF.A : INK }); const g = a * vu(t, SC[2].t0 + .1, dbt(2, 1)), u = mod((t - e + 1.2) / 5.2, 2), R = v ? .68 : .85; Eq.transfert(v ? .9 : .9, v ? 0 : -.6, 'ac', 'eau', u < 1 ? cl(u * 1.3) : cl((2 - u) * 1.3), R, g, { qa: [0, -1], qb: [0, 1], na: ['CH₃COOH', 'CH₃COO⁻'], nb: ['H₂O', 'H₃O⁺'], c: [AF.A, AF.H], loin: v ? 2.9 : 3.6, size: v ? .48 : .6 }); lab(_('les ions', 'the ions'), v ? 0 : 6.9, v ? 3.55 : 1.45, a * vu(t, k + .5, v ? b2 : null) , ROUGE, .46); lab(_('l’acide', 'the acid'), v ? 0 : 6.9, v ? .8 : .1, a * vu(t, ba, v ? b2 : null), VERT, .46);
      const q = a * tot(t, b2 + .1), w = v ? 9.6 : 17, y = v ? -2.6 : -2.55, X = Eq.axe(0, y, w, -10, -2, q, { pas: v ? 2 : 1, size: .42 }); [['HF', 6.4e-4, 1], ['HCOOH', 1.8e-4, v ? -1 : -1], ['CH₃COOH', 1.8e-5, 1], ['HCN', 4.9e-10, 1]].forEach(([n, K, s], i) => { const z = q * tot(t, b2 + .3 + i * .3), up = s > 0; D.ball('#1fa07a', X(K), y, .17, z, ''); D.ligne([[X(K), y + .2], [X(K), y + (up ? .75 : 1.75)]], '#8a93a8', .05, z); lab(n, X(K) + (v && n === 'HF' ? .5 : v && n === 'CH₃COOH' ? -.8 : 0), y + (up ? 1.0 : 2.0), z, '#ffffff', v ? .42 : .46); });
      const z = a * tot(t, p + .2); D.ligne([[X(3e-7), y - 1.25], [X(3e-9), y - 1.25]], AF.X, .1, z, { fleche: 1 }); lab(_('plus faible', 'weaker'), X(1e-6) + (v ? .6 : .6), y - 1.25, z, '#ffffff', .46); D.big('K~a~', v ? w / 2 - .1 : w / 2 + 1, v ? y - 1.3 : y, v ? .46 : .56, q, { w: 750 });
    },

    3(t) {
      const v = D.v, a = sc(t, SC[3].t0), d = at(3, 0, 'dix'), x = at(3, 1, 'x'), xx = at(3, 2, 'xx'), re = at(3, 3, 'reste'), w = v ? 10.6 : 15.6, h = v ? 1.25 : 1.12, y = v ? .7 : -.1, s = v ? .5 : .62, o = _('0,10', '0.10');
      Ch.eq('CH₃COOH + H₂O ⇌ H₃O⁺ + CH₃COO⁻', 0, v ? 4.6 : 3.1, v ? .47 : .74, a, { c: { 'CH₃COOH': AF.A, 'H₃O⁺': AF.H, 'CH₃COO⁻': AF.A } });
      Eq.tableau({ x: 0, y, w, h, l: v ? 2.7 : 4.0, size: s, tout: a, cols: ['[CH₃COOH]', '[H₃O⁺]', '[CH₃COO⁻]'], c: { 0: AF.A, 1: AF.H, 2: AF.A }, rows: [[_('Initiale', 'Initial'), o, '0', '0'], [_('Variation', 'Change'), '−x', '+x', '+x'], [_('Équilibre', 'Equilibrium'), o + ' − x', 'x', 'x']], fonds: [[2, 0, '#ffe08a', seg(t, re - .3, re + .2)], [2, 1, '#ffe08a', seg(t, re - .3, re + .2)], [2, 2, '#ffe08a', seg(t, re - .3, re + .2)]],
        al: (r, c) => r < 0 ? 1 : r === 0 ? tot(t, d + c * .5) : r === 1 ? (c ? tot(t, xx + (c - 1) * .7) : tot(t, x)) : tot(t, re + (c ? .5 + c * .2 : 0)), coul: (r, c) => r === 1 ? AF.X : undefined });
      Ch.frac('x²', _('0,10 − x', '0.10 − x'), 0, v ? -3.7 : -3.25, v ? .6 : .58, a * tot(t, re + 1.3), { avant: 'K~a~ =', ch: AF.X });
    },

    4(t) {
      const v = D.v, a = sc(t, SC[4].t0), re = at(4, 0, 'reste'), k = at(4, 1, 'ka'), ra = at(4, 2, 'racine'), ph = at(4, 3, 'ph'), b1 = dbt(4, 1), x0 = v ? 0 : -5.6, w = v ? 9.6 : 8.4, yb = v ? 3.6 : 1.2, n = v ? .5 : .56;
      D.plaque(x0, yb, w, v ? 1.1 : 1.5, '#1fa07a', a, .12); const f = w * .0133; D.plaque(x0 + w / 2 - f / 2, yb, f, v ? 1.1 : 1.5, AF.X, a * seg(t, SC[4].t0 + .6, SC[4].t0 + 1.2), .02); D.big(_('0,10 mol/L', '0.10 mol/L'), x0, yb, n, a, { c: '#fff', w: 750, note: false }); lab(_('x : 1,3 % de la barre', 'x: 1.3% of the bar'), x0 + w / 2 - (v ? 2.4 : 2.2), yb + (v ? 1.15 : 1.45), a * tot(t, SC[4].t0 + 1), '#ffffff', .46); lab(_('0,10 − x ≈ 0,10', '0.10 − x ≈ 0.10'), x0, yb - (v ? 1.2 : 1.6), a * tot(t, re), OR, v ? .52 : .6);
      const X = v ? 0 : 4.9, Y = i => v ? 1.0 - i * 1.25 : 2.7 - i * 1.55, Z = v ? .54 : .66, o = { w: 750 }; D.mots([['x²', AF.X, 800], [_(' = K~a~ × 0,10', ' = K~a~ × 0.10'), INK, 750]], X, Y(0), Z, a * tot(t, k)); D.mots([['x²', AF.X, 800], [' = ' + Eq.sci(1.8e-6), INK, 750]], X, Y(1), Z, a * tot(t, k + 1.2)); D.mots([['x', AF.X, 800], [' = √(' + Eq.sci(1.8e-6) + ') = ' + Eq.sci(1.342e-3), INK, 750]], X, Y(2), Z * (v ? .96 : .96), a * tot(t, ra)); D.mots([[_('pH = −log x', 'pH = −log x'), INK, 750]], X, Y(3), Z, a * tot(t, ra + 1.4)); lab(_('pH = 2,87', 'pH = 2.87'), X, Y(4) - .1, a * tot(t, ph), ROUGE, v ? .66 : .84);
      if (!v) { Ch.frac('x²', '0' + (LG === 'en' ? '.' : ',') + '10', x0, -2.6, .66, a * tot(t, re + .8), { avant: 'K~a~ =', ch: AF.X }); }
    },

    5(t) {
      const v = D.v, a = sc(t, SC[5].t0), x = at(5, 0, 'x'), u = at(5, 1, 'un'), d = at(5, 2, 'dilue'), do_ = at(5, 2, 'treize'), io = at(5, 3, 'ions'), lg = L(-1, -3, cl((t - d) / Math.max(.6, do_ - d - .1))), C = 10 ** lg, P = 100 * ion(C) / C, G = D.graphe({ x: v ? .5 : 4.6, y: v ? -2.9 : -.1, w: v ? 8.6 : 9.6, h: v ? 2.9 : 4.8, xmin: 0, xmax: 2.15, ymax: 14, xs: [0, 1, 2], ys: [0, 5, 10], fx: q => [_('0,10', '0.10'), _('0,010', '0.010'), _('0,0010', '0.0010')][q], fy: q => pc(q, 0), xt: v ? '' : _('Concentration de départ (mol/L)', 'Starting concentration (mol/L)'), yt: _('Pourcentage d’ionisation', 'Percent ionization'), size: .42 }), q = a * tot(t, u - .5); G.axes(q);
      G.trace(z => { const c = 10 ** (-1 - z); return 100 * ion(c) / c; }, AF.X, -1 - lg, q * (t > d ? 1 : 0), { w: .13 }); G.point(-1 - lg, P, AF.X, q, .2); const [gx, gy] = G.P(-1 - lg, P); lab(pc(P, P > 10 ? 0 : 1), gx - (v ? 1.1 : 1.3) + (t < d ? (v ? 2.2 : 2.6) : 2.4 * (1 - seg(t, d, d + .8))), gy + .1 + (t < d ? .4 : .3), q, ROUGE, .54);
      const X = v ? 0 : -6.0; Ch.frac('x', _('C de départ', 'starting C'), X, v ? 4.3 : 2.5, v ? .56 : .72, a * tot(t, x), { avant: '% =', apres: '× 100', ch: AF.X });
      const gr = L(.62, 1, seg(t, d - .2, do_)), bx = v ? 0 : -6.0, by = v ? .95 : -1.9, bw = (v ? 9.6 : 8.4) * gr, bh = (v ? 2.4 : 3.6) * gr, a0 = a * tot(t, SC[5].t0 + .5); boite(bx, by, bw, bh, Eq.EAU, a0); for (let i = 0; i < 24; i++) { const c = i % 8, r = Math.floor(i / 8), s = Math.cos(i * 2.7) * .05, X2 = bx + (c - 3.5) * bw / 8.4 + .06 * Math.sin(t + i), Y2 = by + (r - 1) * bh / 3.3 + .06 * Math.cos(t * 1.2 + i), k = [9, 14, 19].includes(i) ? ez(cl((t - d - (do_ - d) * [.2, .5, .8][[9, 14, 19].indexOf(i)]) / .7)) : 0, z = a0; Eq.ha(X2, Y2, v ? .21 : .28, i * 2.4, 1 - k, z, { c: '#1fa07a', n: '' }); if (k > .01) { D.ball(Eq.PROTON, X2 + (v ? .5 : .6) * k, Y2 + .2 * k, v ? .13 : .17, z, ''); D.ring(X2 + .2, Y2 + .08, v ? .5 : .62, z * tot(t, io), AF.H, .07); } }
      lab(_('1,3 %, soit 1 molécule sur 75', '1.3%, so 1 molecule out of 75'), bx, by + bh / 2 + (v ? .55 : .6), a * vu(t, u, d), BLEU, .44); lab(_('plus d’eau : 3 molécules sur 24', 'more water: 3 molecules out of 24'), bx, by + bh / 2 + (v ? .5 : .55), a * vu(t, do_ + .2), BLEU, .44);
    },

    6(t) {
      const v = D.v, a = sc(t, SC[6].t0), p = at(6, 0, 'peu'), kb = at(6, 1, 'kb'), oh = at(6, 1, 'oh'), po = at(6, 2, 'poh'), on = at(6, 2, 'onze'), r = v ? .62 : .78, y = v ? 2.6 : 1.9, k = cl((t - SC[6].t0 - .6) / 4.4);
      Eq.transfert(v ? 0 : -5.2, y, 'eau', 'nh3', k, r, a, { qa: [0, -1], qb: [0, 1], na: ['H₂O', 'OH⁻'], nb: ['NH₃', 'NH₄⁺'], c: [k > .5 ? AF.O : INK, k > .5 ? '#5b6fd0' : INK], loin: v ? 3.6 : 3.3, size: v ? .5 : .6 });
      Ch.eq('NH₃ + H₂O ⇌ NH₄⁺ + OH⁻', v ? 0 : -5.2, v ? 4.75 : -1.1, v ? .56 : .66, a * tot(t, p), { c: { 'OH⁻': AF.O } }); if (!v) lab(_('à 0,10 mol/L : 1 molécule sur 75', 'at 0.10 mol/L: 1 molecule out of 75'), -5.2, -2.3, a * tot(t, p), BLEU, .5);
      const X = v ? 0 : 5.3; Ch.frac('[NH₄⁺] [OH⁻]', '[NH₃]', X, v ? -.2 : 2.4, v ? .54 : .68, a * tot(t, kb), { avant: 'K~b~ =', apres: '= ' + Eq.sci(1.8e-5), ch: t > oh - .2 ? AF.O : INK }); const Z = v ? .5 : .62, Y = i => v ? -1.95 - i * .98 : .45 - i * 1.2;
      D.mots([['x = [OH⁻]', AF.O, 800], [' = √(K~b~ × C) = ' + Eq.sci(1.342e-3), INK, 700]], X, Y(0), Z * (v ? 1.04 : .96), a * tot(t, oh)); D.big(_('pOH = −log x = 2,87', 'pOH = −log x = 2.87'), X, Y(1), Z, a * tot(t, po), { w: 750, c: AF.O }); lab(_('pH = 14 − 2,87 = 11,13', 'pH = 14 − 2.87 = 11.13'), X, Y(2) - .15, a * tot(t, on), BLEU, Z * 1.05);
    },

    7(t) {
      const v = D.v, a = sc(t, SC[7].t0), ke = at(7, 0, 'keau'), g = at(7, 1, 'grande'), pe = at(7, 1, 'petite'), ka = at(7, 2, 'ka'), di = at(7, 2, 'division'), b2 = dbt(7, 2), k = seg(t, g - .5, g + .5), k2 = seg(t, b2 - .2, b2 + .6), pa = L(L(7, 3.19, k), 9.25, 0), P = L(pa, 4.74, k2), x0 = v ? 0 : -5.2, e = v ? 2.9 : 3.6, H = v ? 4.6 : 5.0, y0 = v ? -1.7 : -2.7, Y = p => y0 + (12 - p) / 10 * H;
      const nom = t < g - .3 ? ['HA', 'A⁻'] : t < b2 ? ['HF', 'F⁻'] : ['CH₃COOH', 'CH₃COO⁻'], va = t < g - .3 ? ['K~a~', 'K~b~'] : t < b2 ? [Eq.sci(6.4e-4), Eq.sci(1.6e-11)] : [Eq.sci(1.8e-5), t > di + .8 ? Eq.sci(5.6e-10) : '?'];
      D.ligne([[x0, y0 - .5], [x0, Y(7) - .1]], '#8a93a8', .12, a); D.ligne([[x0 - 1, y0 - .5], [x0 + 1, y0 - .5]], '#8a93a8', .12, a); D.ligne([[x0 - e, Y(P)], [x0 + e, Y(14 - P)]], '#c9a45a', .18, a); D.ball_([x0, Y(7)], .2, '#8a6400', a);
      const ch = seg(t, g - .3, g) * (1 - vu(t, b2 - .1, b2 + .4)); [[-1, P, '#1fa07a', nom[0], va[0], AF.A], [1, 14 - P, '#5b6fd0', nom[1], va[1], AF.O]].forEach(([s, p, c, n, z, cc]) => { const X = x0 + s * e, r = v ? .66 : .74; s < 0 ? Eq.ha(X, Y(p), r, 1.2, 1, a, { n: 'A', c }) : D.ball('#1fa07a', X, Y(p), r, a, 'A⁻', { ts: .8, tc: '#fff' }); D.big(n, X, Y(p) - (v ? 1.15 : 1.25), v ? .48 : .56, a, { w: 750 }); D.big((s < 0 ? 'K~a~' : 'K~b~') + (z[0] === 'K' ? '' : ' = ' + z), X, Y(p) + (v ? 1.35 : 1.5), v ? .46 : .52, a, { w: 750, c: cc }); });
      const X = v ? 0 : 6.0; lab('K~a~ × K~b~ = ' + _('1,0 × 10⁻¹⁴', '1.0 × 10⁻¹⁴'), X, v ? 4.75 : 2.6, a * tot(t, ke), OR, v ? .54 : .68); Ch.frac(_('1,0 × 10⁻¹⁴', '1.0 × 10⁻¹⁴'), Eq.sci(1.8e-5), X, v ? -4.05 : .3, v ? .52 : .7, a * tot(t, di - .1), { avant: 'K~b~ =', apres: '= ' + Eq.sci(5.6e-10), cb: AF.A }); lab(_('CH₃COO⁻ : une base très faible', 'CH₃COO⁻: a very weak base'), X, v ? -99 : -1.6, a * tot(t, di + 1.2), BLEU, .48);
    },

    bilan(t) {
      const v = D.v, a = sc(t, SC.bilan.t0), M = [at('bilan', 0, 'partie'), at('bilan', 1, 'x'), at('bilan', 2, 'keau')], Y = i => v ? 3.7 - i * 3.7 : 2.35 - i * 2.45, w = v ? 10.4 : 18, h = v ? 3.3 : 2.15, Z = v ? .56 : .78; [VERT, OR, BLEU].forEach((b, i) => D.plaque(0, Y(i), w, h, b, a * L(.3, .85, tot(t, M[i])), .3));
      const q = a * tot(t, M[0]); if (v) { Ch.eq('HA + H₂O ⇌ H₃O⁺ + A⁻', 0, Y(0) + .85, .52, q, { c: { 'H₃O⁺': AF.H, HA: AF.A, 'A⁻': AF.A } }); Ch.frac('[H₃O⁺] [A⁻]', '[HA]', 0, Y(0) - .55, .5, q, { avant: 'K~a~ =' }); } else { Ch.eq('HA + H₂O ⇌ H₃O⁺ + A⁻', -3.8, Y(0), .72, q, { c: { 'H₃O⁺': AF.H, HA: AF.A, 'A⁻': AF.A } }); Ch.frac('[H₃O⁺] [A⁻]', '[HA]', 5.2, Y(0), .62, q, { avant: 'K~a~ =' }); }
      const p = a * tot(t, M[1]); D.mots([['x', AF.X, 800], [' = √(K~a~ × C)', INK, 750]], v ? 0 : -4, Y(1) + (v ? .65 : 0), Z, p); D.mots([['pH = −log ', INK, 750], ['x', AF.X, 800]], v ? 0 : 4.6, Y(1) - (v ? .65 : 0), Z, p); D.big('K~a~ × K~b~ = ' + _('1,0 × 10⁻¹⁴', '1.0 × 10⁻¹⁴'), 0, Y(2), Z * 1.1, a * tot(t, M[2]), { w: 800 });
    }
  };
}
