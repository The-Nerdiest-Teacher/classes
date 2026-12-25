const TP = { HA: '#0f6f55', A: '#5cbf95', H: '#c2262e', O: '#1f55e0', K: '#8a6400', SANG: '#c8323a' };

function creerFilm({ at, SC, _, LG }) {
  const { lab, vu, sc, tot, BLEU, ROUGE, VERT, OR } = Eq, dbt = (n, i = 0) => SC[n].beats[i].t0, N = (v, d) => Ch.nombre(v, d), KAC = 1.8e-5;
  const boite = (x, y, w, h, c, al, f = .28) => { D.plaque(x, y, w, h, 'rgba(255,255,255,.7)', al, .35); D.plaque(x, y, w, h, c, al * f, .35); D.cadreFin(x, y, w, h, al, '#8fa3c0', .05); };
  const grain = (x, y, r, i, k, al) => Eq.ha(x, y, r, i * 2.4, k, al, { c: melange(TP.A, TP.HA, k), n: k > .5 ? 'A' : 'A⁻', ts: k > .5 ? 1 : .86 });
  /* 2n particles that wander, half HA and half A⁻; f(i) = 1 for HA, 0 for A⁻. Gives back their places */
  const foule = (x, y, w, h, n, r, t, al, f) => { const P = Eq.ecarte(Array.from({ length: n }, (_, i) => Eq.vol(i + 5, t, w - 2.6 * r, h - 2.6 * r, .32)), r * 3.3, 14).map(p => [x + cl(p[0], -w / 2 + 1.7 * r, w / 2 - 1.7 * r), y + cl(p[1], -h / 2 + 1.9 * r, h / 2 - 1.9 * r)]); P.forEach((p, i) => grain(p[0], p[1], r, i, f(i), al)); return P; };
  /* scenes 2 and 3: ions fall into the buffer, one species reacts */
  const attaque = (t, n, base, deb, reag, fin) => {
    const v = D.v, a = sc(t, SC[n].t0), w = v ? 10.2 : 10.6, h = v ? 5.2 : 6.6, x = v ? 0 : -4.7, y = v ? 2.2 : -.1, r = v ? .37 : .46, idx = base ? [0, 4, 8] : [1, 5, 9], T = j => reag - .5 + j * .5, k = i => { const j = idx.indexOf(i), d = i % 2 ? 0 : 1; if (j < 0) return d; const q = seg(t, T(j) + .1, T(j) + .5); return base ? 1 - q : q; };
    boite(x, y, w, h, Eq.EAU, a); const P = foule(x, y, w, h, 14, r, t, a, k);
    idx.forEach((i, j) => { const de = [x + (v ? j * .22 - .36 : (j - 1) * .3) * w, y + h / 2 - .55], c = P[i], s = c[0] > x ? -1 : 1, but = [c[0] + s * r * 2.3, c[1] + .1], q = ez(cl((t - deb + .3 - j * .15) / Math.max(.8, T(j) - deb - j * .15))), z = mix(de, but, q), fait = seg(t, T(j) + .1, T(j) + .5), al = a * seg(t, deb - .4 + j * .15, deb + j * .15), part = seg(t, fin + .4, fin + 1.6), Q = [z[0], z[1] + .0]; if (al < .01) return; base ? Eq.oh(Q[0], Q[1], r * .8, 1.2 + t * .4, al * (1 - fait)) : Eq.h3o(Q[0], Q[1], r * .8, 1.2 + t * .4, al * (1 - fait)); Eq.eau(Q[0], Q[1], r * .8, 1.2 + t * .4, al * fait * (1 - .72 * part)); if (fait > 0 && fait < 1) D.ring(Q[0] - s * r * 1.1, Q[1], r * (1 + fait), a * (1 - fait), OR === '' ? '' : TP.K, .08); });
    const cnt = Array.from({ length: 14 }, (_, i) => k(i)).reduce((p, q) => p + q, 0), X = v ? 0 : 5.8, Z = v ? .6 : .72, ey = v ? -1.35 : 2.6; Ch.eq(base ? 'HA + OH⁻ → A⁻ + H₂O' : 'A⁻ + H₃O⁺ → HA + H₂O', X, ey, Z, a * tot(t, reag), { c: { HA: TP.HA, 'A⁻': '#23855f', 'OH⁻': TP.O, 'H₃O⁺': TP.H } });
    Eq.barres(X, v ? -4.6 : -2.6, v ? 6.4 : 6.0, v ? 1.7 : 3.4, 11, [['HA', cnt, TP.HA], ['A⁻', 14 - cnt, TP.A]], a, { f: q => N(q, 0), size: v ? .5 : .56, l: .4 }); lab(base ? _('plus de OH⁻ libre', 'no more free OH⁻') : _('HA garde ses protons', 'HA keeps its protons'), x, v ? y + h / 2 : y - h / 2 + .02, a * tot(t, fin), VERT, v ? .44 : .5);
    lab(base ? 'OH⁻' : 'H₃O⁺', v ? x + w / 2 - 1.1 : x, y + h / 2 + (v ? 0 : .18), a * vu(t, deb, v ? fin : 1e9), base ? BLEU : ROUGE, .5);
  };

  return {
    0(t) {
      const v = D.v, a = sc(t, SC[0].t0), ta = at(0, 0, 'tampon'), na = at(0, 1, 'naoh'), on = at(0, 2, 'onze'), pa = at(0, 2, 'pas'), P = v ? 2.75 : 5.0, h = v ? 3.8 : 4.4, y = v ? -3.1 : -2.7;
      [[-1, _('eau pure', 'pure water'), 7, 11, on, BLEU, SC[0].t0 + .3], [1, _('tampon', 'buffer'), 4.74, 4.75, pa, VERT, ta]].forEach(([s, n, p0, p1, m, bg, ap]) => { const x = s * P - (v ? 0 : 1.6), k = seg(t, m - .9, m + .1), p = L(p0, p1, k), q = a * tot(t, ap); Ch.verre('becher', x, y, h, { al: q, niveau: .62, couleur: Eq.couleurPH(p), opaque: .62, dans: s > 0 ? P => { for (let i = 0; i < 10; i++) { const z = Eq.vol(i + 3, t, h * .5, h * .34, .22), c = P(0, 0); grain(c[0] + z[0], c[1] + h * .28 + z[1], v ? .15 : .17, i, i % 2, q); } } : null }); Eq.phmetre(x + (v ? 1.1 : 4.2), v ? y + h + 1.55 : -.5, v ? 2.0 : 2.6, p, [x + (v ? .75 : .9), y + h * .2], q); lab(n, x, y - .85, q, bg, v ? .5 : .56);
        const g = a * vu(t, na - .5, on + .2), yb = y + h + (v ? 1.5 : .75); Eq.pipette(x - (v ? .7 : .6), yb - .6, '#8fb4f2', g); Eq.chute(x - (v ? .7 : .6), yb - .7, y + h * .6, t, na, na + 1.8, '#8fb4f2', .13); if (g > .02) D.big('NaOH', x - (v ? 1.75 : 1.9), yb + .7, .46, g, { w: 750, c: TP.O }); });
      D.big('+ 4', v ? -P : -P + 2.6, v ? -4.9 : -2.0, v ? .56 : .72, a * tot(t, on), { w: 800, c: TP.H }); D.big(_('+ 0,01', '+ 0.01'), v ? P : P + 2.6, v ? -4.9 : -2.0, v ? .56 : .72, a * tot(t, pa), { w: 800, c: TP.HA });
    },

    1(t) {
      const v = D.v, a = sc(t, SC[1].t0), ac = at(1, 0, 'acide'), ba = at(1, 0, 'base'), be = at(1, 1, 'beaucoup'), se = at(1, 2, 'sel'), b2 = dbt(1, 2), w = v ? 10.2 : 11.6, h = v ? 5.4 : 6.8, x = v ? 0 : -4.2, y = v ? 2.2 : -.0, r = v ? .38 : .46;
      const k = i => i % 2 ? 0 : 1, vis = i => i < 2 ? 1 : tot(t, be - .3 + i * .05); boite(x, y, w, h, Eq.EAU, a); const n = 18, P = Eq.ecarte(Array.from({ length: n }, (_, i) => Eq.vol(i + 5, t, w - 2.6 * r, h - 2.6 * r, .3)), r * 3.1, 14).map(p => [x + cl(p[0], -w / 2 + 1.7 * r, w / 2 - 1.7 * r), y + cl(p[1], -h / 2 + 1.7 * r, h / 2 - 1.7 * r)]); P.forEach((p, i) => grain(p[0], p[1], r, i, k(i), a * vis(i) * (i ? i === 1 ? tot(t, ba) : 1 : tot(t, ac))));
      const X = v ? -2.6 : 6.6, X2 = v ? 2.6 : 6.6, Y = v ? -2.2 : 2.6, Y2 = v ? -2.2 : -1.2, R = v ? .7 : .85; grain(X, Y, R, .4, 1, a * tot(t, ac)); lab(_('acide faible', 'weak acid'), X, Y - (v ? 1.25 : 1.4), a * tot(t, ac), VERT, v ? .46 : .5); grain(X2, Y2, R, 1, 0, a * tot(t, ba)); lab(_('base conjuguée', 'conjugate base'), X2, Y2 - (v ? 1.25 : 1.4), a * tot(t, ba), BLEU, v ? .46 : .5);
      D.big('CH₃COOH', X, Y - (v ? 2.2 : 2.3), v ? .5 : .54, a * tot(t, b2 + .5), { w: 750, c: TP.HA }); D.big('CH₃COO⁻', X2, Y2 - (v ? 2.2 : 2.25), v ? .5 : .54, a * tot(t, se), { w: 750, c: '#23855f' });
    },

    2(t) { attaque(t, 2, true, at(2, 0, 'oh'), at(2, 1, 'proton'), at(2, 2, 'disparu')); },
    3(t) { attaque(t, 3, false, at(3, 0, 'h'), at(3, 1, 'prend'), at(3, 2, 'garde')); },

    4(t) {
      const v = D.v, a = sc(t, SC[4].t0), ra = at(4, 0, 'rapport'), eg = at(4, 1, 'egal'), ph = at(4, 1, 'ph'), pe = at(4, 2, 'peine'), b2 = dbt(4, 2), k = seg(t, b2 + .2, b2 + 1.1), A = L(.1, .11, k), H = .2 - A, p = 4.745 + Math.log10(A / H), X = v ? 0 : -5.2, X2 = v ? 0 : 5.4;
      Ch.frac('[HA]', '[A⁻]', X2, v ? 4.35 : 2.4, v ? .66 : .86, a * tot(t, SC[4].t0 + .8), { avant: '[H₃O⁺] = K~a~ ×', ch: TP.HA, cb: '#23855f' }); D.ring(X2 + (v ? 2.02 : 2.62), v ? 4.35 : 2.4, v ? 1.05 : 1.3, a * vu(t, ra, eg - .2), OR === '' ? '' : TP.K, .08);
      Eq.barres(X, v ? -.6 : -2.4, v ? 6.4 : 7.6, v ? 2.8 : 4.6, .12, [['[HA]', H, TP.HA], ['[A⁻]', A, TP.A]], a, { f: q => N(q, t > b2 ? 3 : 2), size: v ? .5 : .6, l: .46 });
      const Y = i => v ? -2.2 - i * 1.05 : .2 - i * 1.25, Z = v ? .54 : .68; D.big(_('rapport = 1', 'ratio = 1'), X2, Y(0), Z, a * vu(t, eg - .5, b2), { w: 750, c: TP.K }); D.big('[H₃O⁺] = K~a~ = ' + Eq.sci(KAC), X2, Y(1), Z, a * vu(t, eg, b2), { w: 750, c: TP.H }); const q = a * tot(t, b2 + 1); D.big(_('rapport = 0,82', 'ratio = 0.82'), X2, Y(0), Z, q, { w: 750, c: TP.K }); D.big('[H₃O⁺] = ' + Eq.sci(1.473e-5), X2, Y(1), Z, q, { w: 750, c: TP.H });
      lab('pH = ' + N(t > b2 ? p - .005 + .0045 * k : 4.74, 2), X2, Y(2) - .15, a * tot(t, ph), ROUGE, v ? .66 : .84);
    },

    5(t) {
      const v = D.v, a = sc(t, SC[5].t0), en = at(5, 0, 'encore'), bo = at(5, 1, 'bondit'), b1 = dbt(5, 1), co = at(5, 2, 'concentre'), b2 = dbt(5, 2), G = D.graphe({ x: v ? .5 : 2.6, y: v ? 1.6 : .25, w: v ? 9.0 : 14.2, h: v ? 6.0 : 5.6, xmax: 14, ymin: 3, ymax: 13, xs: [0, 5, 10], ys: [4, 6, 8, 10, 12], xt: _('NaOH ajouté (mmol)', 'NaOH added (mmol)'), yt: 'pH', size: .44 }), f = c => x => Eq.pH((c * 100 + x) / 100, [[2 * c, KAC, 0]]); G.axes(a); const F = f(.05), Q = f(.1);
      const u = t < b1 + .3 ? 3.6 * ez(cl((t - SC[5].t0 - .7) / (b1 - SC[5].t0 - .8))) : L(3.6, 8, ez(cl((t - b1 - .3) / (bo + 1.0 - b1 - .3)))); G.trace(F, TP.HA, u, a * L(1, .45, tot(t, b2 + .2)), { w: .15 }); if (t < b2 + .3) G.point(u, F(u), TP.HA, a, .2); const u2 = 13 * ez(cl((t - b2 - .3) / Math.max(1.4, co + 1.4 - b2 - .3))); G.trace(Q, TP.O, u2, a * tot(t, b2 + .2), { w: .15 }); if (u2 > 0) G.point(u2, Q(u2), TP.O, a, .2);
      const [px, py] = G.P(5, 8.6); D.ligne([[px, G.P(0, 3)[1]], [px, G.P(0, 12.4)[1]]], TP.H, .06, a * vu(t, bo, b2 + .2), { tirets: 1 }); lab(_('HA épuisé', 'HA used up'), px + (v ? 1.9 : 2.2), G.P(0, 6.4)[1], a * vu(t, bo, b2 + .2), ROUGE, .5);
      const X = v ? 0 : -7.9; if (v) { lab(_('0,050 mol/L de chaque', '0.050 mol/L of each'), -2.4, -3.4, a, VERT, .4); lab(_('0,10 mol/L de chaque', '0.10 mol/L of each'), 2.8, -4.5, a * tot(t, co), BLEU, .4); } else { const n = Math.min(8, u / 5 * 8), h = 4.2; Ch.verre('becher', X, -2.6, h, { al: a, niveau: .66, couleur: Eq.couleurPH(t < b2 + .3 ? F(u) : Q(u2)), opaque: .6 }); const m = t < b2 + .3 ? 12 : 24, g = t < b2 + .3 ? u / 5 : u2 / 10; for (let i = 0; i < m; i++) { const z = Eq.vol(i + 3, t, 2.3, 1.9, .2); grain(X + z[0], -1.2 + z[1], .17, i, i % 2 ? 0 : (i / m > 1 - g ? 0 : 1), a); } lab(t < b2 + .3 ? _('0,050 mol/L de chaque', '0.050 mol/L of each') : _('0,10 mol/L de chaque', '0.10 mol/L of each'), X, -3.35, a, t < b2 + .3 ? VERT : BLEU, .4); Eq.pipette(X, 2.3, '#8fb4f2', a); const T0 = SC[5].t0 + .6; Eq.chute(X, 2.2, .3, t, T0, t < b2 ? bo + 1 : co + 1.4, '#8fb4f2', .13); }
    },

    6(t) {
      const v = D.v, a = sc(t, SC[6].t0), un = at(6, 0, 'unite'), M = [at(6, 1, 'ac'), at(6, 2, 'ph'), at(6, 2, 'nh')], w = v ? 10 : 18, y = v ? -3.6 : -2.2, X = Eq.echelle(0, y, w, v ? .8 : .9, a, { pas: v ? 2 : 1, size: .46 });
      [[4.74, 'CH₃COOH', 'CH₃COO⁻', TP.HA, VERT], [7.21, 'H₂PO₄⁻', 'HPO₄²⁻', '#8a6400', OR], [9.25, 'NH₄⁺', 'NH₃', TP.O, BLEU]].forEach(([p, A, B, c, bg], i) => { const m = i ? M[i] : un, q = a * tot(t, i ? m : SC[6].t0 + .5), z = tot(t, i ? m : un), yy = v ? y + 1.5 + i * 2.35 : y + 1.6 + i * .0, x = X(p), l = (X(1) - X(0)) * z; const H = v ? 1.0 : 3.6 - (i === 1 ? 0 : 0); D.plaque(x, v ? yy : y + 1.05, Math.max(.1, 2 * l), .42, c, q, .12); D.ligne([[x, y + .5], [x, v ? yy - .2 : y + .84]], c, .08, q, { tirets: v && i ? 1 : 0 }); if (v) { D.big(A + _(' et ', ' and ') + B, [-2.75, -1.15, 1.6][i], yy + .74, .48, q, { w: 750, c }); lab(N(p, 1), x - 1.6, yy, a * tot(t, M[i]), bg, .46); } else { D.big(A, x, y + 3.5, .56, q, { w: 750, c }); D.big(B, x, y + 2.7, .56, q, { w: 750, c }); lab(N(p, 1), x, y + 4.6, a * tot(t, M[i]), bg, .6); } });
      if (!v) { const x = X(4.74), d = X(1) - X(0); lab(_('− 1', '− 1'), x - d, y + 1.75, a * vu(t, un, M[1] - .4), '#ffffff', .42); lab('+ 1', x + d, y + 1.75, a * vu(t, un, M[1] - .4), '#ffffff', .42); }
    },

    7(t) {
      const v = D.v, a = sc(t, SC[7].t0), se = at(7, 0, 'sept'), bi = at(7, 1, 'bic'), b1 = dbt(7, 1), b2 = dbt(7, 2), ca = at(7, 2, 'capte'), co = at(7, 3, 'co'), ex = at(7, 3, 'expire'), w = v ? 10.6 : 13.4, h = v ? 4.6 : 4.6, x = v ? 0 : -3.6, y = v ? -.7 : -1.1;
      D.plaque(x, y, w, h, TP.SANG, a * .2, .3); for (const s of [-1, 1]) D.plaque(x, y + s * h / 2, w, .28, '#c8323a', a * .75, .12); for (let i = 0; i < 5; i++) { const X = x - w / 2 + 1 + mod(i * w / 5 + t * .5, w - 2), Y = y + (hasard(i + 2) - .5) * (h - 2.2), k = cl(Math.min(X - (x - w / 2 + .9), x + w / 2 - .9 - X) * 2); D.ball('#d6474e', X, Y, .62, a * .4 * k, ''); D.ball_([X, Y], .3, '#b83239', a * .3 * k); }
      const r = v ? .54 : .6, H = Array.from({ length: 6 }, (_, i) => { const z = Eq.vol(i + 21, t, w - 2.4, h - 1.8, .3); return [x + z[0], y + z[1]]; }), E = Eq.ecarte(H, 1.5, 8).map(p => [cl(p[0], x - w / 2 + 1.0, x + w / 2 - 1.0), cl(p[1], y - h / 2 + .8, y + h / 2 - .8)]), idx = [0, 2, 4];
      E.forEach((p, i) => { const j = idx.indexOf(i), al = a * tot(t, b1 + .3 + i * .1); if (j < 0) { Ch.ion('HCO₃⁻', p[0], p[1], r, al, '#1f8f9a'); return; } const T = ca - .3 + j * .35, k = seg(t, T, T + .35), g = seg(t, co - .4 + j * .15, co + .1 + j * .15), s = p[0] > x ? -1 : 1, q = ez(cl((t - b2 - .1 - j * .15) / Math.max(.6, T - b2 - .1 - j * .15))), de = [x - w / 2 + .5 + j * 1.3, y + h / 2 - .3], z = mix(de, [p[0] + s * 1.0, p[1]], q), m = a * seg(t, b2 - .1 + j * .1, b2 + .3 + j * .1); Ch.ion('HCO₃⁻', p[0], p[1], r, al * (1 - k), '#1f8f9a'); Ch.ion('H₂CO₃', p[0], p[1], r, a * k * (1 - g), '#7a5aa8'); Eq.h3o(z[0], z[1], .34, t * .4, m * (1 - k)); Eq.eau(z[0], z[1], .34, t * .4, m * k * (1 - g));
        if (g > 0) { const f = ez(cl((t - ex + .7 - j * .25) / 1.4)), c = mix(p, v ? [x - 2.4 + j * 2.4, -4.0] : [7.6, 2.9], f), al2 = a * g * (1 - seg(f, .75, 1)); for (const s of [-1, 1]) D.ball('O', c[0] + s * .42, c[1], .27, al2, ''); D.ball('C', c[0], c[1], .3, al2, ''); } });
      const px = v ? -2.6 : -7.2, Y = v ? 4.4 : 2.7, dp = .06 * vu(t, b2 + .6, ca + .6); lab('pH ' + N(7.4 - dp, 1 + (dp > .004 ? 1 : 0)), px, Y, a * tot(t, se), ROUGE, v ? .6 : .72); if (!v) Ch.eq('H₃O⁺ + HCO₃⁻ → H₂CO₃ + H₂O', .6, 2.7, .62, a * vu(t, ca, null), { c: { 'H₃O⁺': TP.H, 'HCO₃⁻': '#0f7480' } }); else Ch.eq('H₃O⁺ + HCO₃⁻ → H₂CO₃ + H₂O', 0, 2.9, .5, a * vu(t, ca, co - .2), { c: { 'H₃O⁺': TP.H, 'HCO₃⁻': '#0f7480' } });
      if (!v) Ch.eq('H₂CO₃ → CO₂ + H₂O', 7.4, -.6, .54, a * tot(t, co), {}); else Ch.eq('H₂CO₃ → CO₂ + H₂O', 0, 2.9, .54, a * tot(t, co), {}); lab(_('CO₂ expiré', 'CO₂ breathed out'), v ? 0 : 7.4, v ? -4.7 : -2.2, a * tot(t, ex), BLEU, .5);
    },

    bilan(t) {
      const v = D.v, a = sc(t, SC.bilan.t0), M = [at('bilan', 0, 'avec'), at('bilan', 1, 'oh'), at('bilan', 2, 'rapport')], m2 = at('bilan', 1, 'h'), Y = i => v ? 3.7 - i * 3.7 : 2.35 - i * 2.45, w = v ? 10.4 : 18, h = v ? 3.3 : 2.15, Z = v ? .52 : .74; [VERT, BLEU, OR].forEach((b, i) => D.plaque(0, Y(i), w, h, b, a * L(.3, .85, tot(t, M[i])), .3));
      const q = a * tot(t, M[0]); grain(v ? -1.6 : -3.2, Y(0), v ? .8 : .66, .4, 1, q); D.big('+', 0, Y(0), .8, q, { w: 750 }); grain(v ? 1.6 : 3.2, Y(0), v ? .8 : .66, 1, 0, q);
      const c = { c: { HA: TP.HA, 'A⁻': '#23855f', 'OH⁻': TP.O, 'H₃O⁺': TP.H } }; Ch.eq('HA + OH⁻ → A⁻ + H₂O', v ? 0 : -4.5, Y(1) + (v ? .65 : 0), Z * (v ? 1 : .84), a * tot(t, M[1]), c); Ch.eq('A⁻ + H₃O⁺ → HA + H₂O', v ? 0 : 4.5, Y(1) - (v ? .65 : 0), Z * (v ? 1 : .84), a * tot(t, m2), c);
      Ch.frac('[HA]', '[A⁻]', 0, Y(2), Z, a * tot(t, M[2]), { avant: '[H₃O⁺] = K~a~ ×', ch: TP.HA, cb: '#23855f' });
    }
  };
}
