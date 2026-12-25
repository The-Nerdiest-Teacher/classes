const PX = { H: '#c2262e', O: '#1f55e0', K: '#8a6400' };

function creerFilm({ at, SC, _, LG }) {
  const { lab, vu, sc, tot, BLEU, ROUGE, VERT, OR } = Eq, dbt = (n, i = 0) => SC[n].beats[i].t0, KE = _('K~eau~', 'K~w~'), N = (v, d) => Ch.nombre(v, d), dix = n => '10' + Eq.exp(n);
  /* a marker that points down at a scale */
  const pointe = (x, y, al, s, bg) => { if (al < .01) return; D.ligne([[x, y + .9], [x, y + .12]], INK, .1, al, { fleche: 1 }); lab(s, x, y + 1.35, al, bg || '#ffffff', .5); };
  const boite = (x, y, w, h, c, al) => { D.plaque(x, y, w, h, 'rgba(255,255,255,.7)', al, .35); D.plaque(x, y, w, h, c, al * .3, .35); D.cadreFin(x, y, w, h, al, '#8fa3c0', .05); };

  return {
    0(t) {
      const v = D.v, a = sc(t, SC[0].t0), l = at(0, 0, 'lime'), m = at(0, 0, 'menager'), u = at(0, 1, 'unites'), mi = at(0, 2, 'milliards'), w = v ? 10 : 18, ye = v ? -2.6 : -2.2, h = v ? 3.4 : 3.6, X = Eq.echelle(0, ye, w, v ? .8 : .9, a, { pas: v ? 2 : 1, size: .46 }), y = ye + (v ? 1.4 : 1.2);
      for (const [p, k, n, c] of [[2, l, _('jus de lime', 'lime juice'), '#dfe88a'], [12, m, _('ammoniac', 'ammonia'), '#dfe9fb']]) { const q = a * tot(t, k), x = v ? cl(X(p), -3.4, 3.4) : X(p); D.ligne([[x, y - .05], [X(p), ye + (v ? .5 : .55)]], INK, .1, q, { fleche: 1 }); Ch.verre('erlen', x, y + .15, h, { al: q, niveau: .5, couleur: c, opaque: .75 }); lab(n, x, y + h + .7, q, p < 7 ? ROUGE : BLEU, v ? .44 : .5); }
      const q = a * tot(t, u), yb = v ? 2.2 : .4; D.ligne([[X(v ? 4.2 : 3.6), yb], [X(v ? 9.8 : 10.4), yb]], INK, .1, q, { fleche: 1 }); lab(_('10 unités', '10 units'), 0, yb + .75, q, '#ffffff', .5); D.big('× 10 000 000 000', 0, v ? 4.9 : yb - 1.1, v ? .72 : .6, a * tot(t, mi), { c: PX.H, w: 800 }); if (v) D.big(_('de H₃O⁺', 'in H₃O⁺'), 0, 4.1, .44, a * tot(t, mi), { c: PX.H, w: 700 });
    },

    1(t) {
      const v = D.v, a = sc(t, SC[1].t0), vo = at(1, 0, 'voisine'), oh = at(1, 1, 'oh'), pe = at(1, 2, 'peu'), au = at(1, 2, 'autre'), b2 = dbt(1, 2), r = v ? .95 : 1.3, y = v ? 1.1 : .5, k = t < oh + 1.1 ? cl((t - vo + 2.2) / (oh - .3 - vo + 2.2)) : 1 - cl((t - oh - 1.1) / 2.2);
      Eq.transfert(0, y, 'oh', 'eau', k, r, a, { qa: [0, -1], qb: [0, 1], na: ['H₂O', 'OH⁻'], nb: ['H₂O', 'H₃O⁺'], c: [k > .55 ? PX.O : INK, k > .55 ? PX.H : INK], loin: v ? 3.3 : 4.2, size: v ? .6 : .72 });
      Ch.eq('H₂O + H₂O ⇌ OH⁻ + H₃O⁺', 0, v ? 4.3 : 3.2, v ? .58 : .78, a * tot(t, oh), { c: { 'OH⁻': PX.O, 'H₃O⁺': PX.H } }); const Z = v ? .5 : .58; lab(_('environ 1 molécule sur 550 millions', 'about 1 molecule in 550 million'), 0, v ? -2.6 : -3.2, a * vu(t, pe, au - .2), OR, v ? .4 : .5); lab(_('[H₃O⁺] = [OH⁻] = 1,0 × 10⁻⁷ mol/L', '[H₃O⁺] = [OH⁻] = 1.0 × 10⁻⁷ mol/L'), 0, v ? -2.6 : -3.2, a * tot(t, au), VERT, v ? .4 : .56);
    },

    2(t) {
      const v = D.v, a = sc(t, SC[2].t0), co = at(2, 0, 'constante'), mo = at(2, 1, 'monte'), de = at(2, 2, 'descend'), me = at(2, 2, 'meme'), k = seg(t, mo - .5, mo + .9), k2 = seg(t, de - .5, de + .9), h = L(-7, -3, k), o = L(-7, -11, k2), x0 = v ? 0 : -4.2, H = v ? 6.6 : 6.4, y0 = v ? -4.6 : -3.4, Y = e => y0 + (e + 14) / 14 * H, e = v ? 2.6 : 3.4;
      D.ligne([[x0, y0], [x0, y0 + H]], '#8a93a8', .07, a); for (let i = -14; i <= 0; i += v ? 7 : 7) { D.ligne([[x0 - .15, Y(i)], [x0 + .15, Y(i)]], '#8a93a8', .07, a); D.big(i ? dix(i) : '1', x0 + .8, Y(i) + (i === -7 ? .42 : 0), .42, a, { w: 600, c: '#5f6d8a', note: false }); }
      D.ligne([[x0 - e, Y(h)], [x0 + e, Y(o)]], '#c9a45a', .16, a); D.ball(OR === '' ? '' : '#8a6400', x0, Y((h + o) / 2), .2, a, ''); Eq.h3o(x0 - e, Y(h), v ? .5 : .56, t * .3, a); Eq.oh(x0 + e, Y(o), v ? .5 : .56, -t * .3, a);
      D.big('[H₃O⁺] = ' + dix(Math.round(h)), x0 - e - (v ? .3 : .2), Y(h) + (v ? 1.0 : 1.05), v ? .46 : .52, a, { c: PX.H, w: 750 }); D.big('[OH⁻] = ' + dix(Math.round(o)), x0 + e + (v ? .3 : .2), Y(o) - (v ? 1.0 : 1.05), v ? .46 : .52, a, { c: PX.O, w: 750 });
      const X = v ? 0 : 5.4, Z = v ? .56 : .74; D.mots([[KE + ' = ', PX.K, 800], ['[H₃O⁺]', PX.H, 750], ['[OH⁻]', PX.O, 750]], X, v ? 4.8 : 1.6, Z, a * tot(t, co)); D.mots(t < me - .4 ? [[_('= 1,0 × 10⁻¹⁴', '= 1.0 × 10⁻¹⁴'), INK, 750]] : [['10⁻³', PX.H, 800], [' × ', INK], ['10⁻¹¹', PX.O, 800], [' = 10⁻¹⁴', INK, 800]], X, v ? 3.8 : .2, Z, a * (t < me - .4 ? tot(t, co + .5) * (1 - seg(t, me - .8, me - .45)) : tot(t, me))); lab(_('acide ajouté', 'acid added'), X, v ? -99 : -1.5, a * tot(t, mo - .6), ROUGE, .5);
    },

    3(t) {
      const v = D.v, a = sc(t, SC[3].t0), M = [at(3, 0, 'acide'), at(3, 1, 'neutre'), at(3, 2, 'basique')], w = v ? 6.4 : 6.0, h = v ? 2.75 : 4.6, S = [[_('acide', 'acidic'), 8, 2, ROUGE, 3], [_('neutre', 'neutral'), 5, 5, VERT, 7], [_('basique', 'basic'), 2, 8, BLEU, 11]];
      S.forEach(([n, x1, x2, bg, p], i) => { const q = a * L(.22, 1, tot(t, M[i])), x = v ? 1.9 : (i - 1) * 6.7, y = v ? 3.75 - i * 3.55 : -.1; boite(x, y, w, h, Eq.couleurPH(p), q); const P = Eq.ecarte(Array.from({ length: 10 }, (_, j) => Eq.vol(j + 11 * i, t, w - 1.7, h - 1.5, .5)), v ? 1.0 : 1.25, 6); P.forEach((z, j) => { const X = x + cl(z[0], -w / 2 + .8, w / 2 - .8), Y = y + cl(z[1], -h / 2 + .7, h / 2 - .7), r = v ? .36 : .44; j < x1 ? Eq.h3o(X, Y, r, j + t * .4, q) : Eq.oh(X, Y, r, j - t * .4, q); });
        if (v) { lab(n, -3.5, y + .5, a * tot(t, M[i]), bg, .5); D.big(['[H₃O⁺] > [OH⁻]', '[H₃O⁺] = [OH⁻]', '[H₃O⁺] < [OH⁻]'][i], -3.5, y - .5, .4, a * tot(t, M[i]), { w: 650 }); } else { lab(n, x, y + h / 2 + .75, a * tot(t, M[i]), bg, .56); D.big(['[H₃O⁺] > [OH⁻]', '[H₃O⁺] = [OH⁻]', '[H₃O⁺] < [OH⁻]'][i], x, y - h / 2 - .7, .54, a * tot(t, M[i]), { w: 700 }); } });
    },

    4(t) {
      const v = D.v, a = sc(t, SC[4].t0), ex = at(4, 0, 'exposant'), si = at(4, 1, 'signe'), tr = at(4, 2, 'trois'), x0 = v ? 0 : -4.6, R = [[-1, 1], [-3, 3], [-7, 7], [-11, 11]], dy = v ? 1.35 : 1.4, y0 = v ? 1.9 : 1.7, e = v ? 2.7 : 3.0, Z = v ? .6 : .72; D.big(_('[H₃O⁺] (mol/L)', '[H₃O⁺] (mol/L)'), x0 - e, y0 + 1.2, v ? .46 : .52, a, { c: PX.H, w: 700 }); D.big('pH', x0 + e, y0 + 1.2, v ? .46 : .52, a * tot(t, si), { w: 700, c: PX.K });
      R.forEach(([n, p], i) => { const y = y0 - i * dy, c = Eq.couleurPH(p), q = a * L(1, i === 1 ? 1 : .35, seg(t, dbt(4, 2), dbt(4, 2) + .4)); D.plaque(x0, y, v ? 10 : 10.6, dy - .16, c, q * .22, .2); D.mots([[_('1,0 × ', '1.0 × '), INK, 650], ['10', INK, 650], [Eq.exp(n), t > ex - .2 ? PX.H : INK, 800]], x0 - e, y, Z, q); const s = tot(t, si + .1 + i * .15); D.ligne([[x0 - .3, y], [x0 + (v ? 1.2 : 1.4), y]], INK, .09, q * s, { fleche: 1 }); D.big(String(p), x0 + e, y, Z * 1.15, q * s, { w: 800, c: PX.K }); });
      const X = v ? 0 : 5.6; lab('pH = −log [H₃O⁺]', X, v ? 4.6 : 1.2, a * tot(t, si), OR, v ? .6 : .74); D.mots([[_('−log (1,0 × 10⁻³) = ', '−log (1.0 × 10⁻³) = '), INK, 700], ['3', PX.K, 800]], X, v ? -4.3 : -1.0, v ? .54 : .64, a * tot(t, tr));
    },

    5(t) {
      const v = D.v, a = sc(t, SC[5].t0), d = at(5, 0, 'dix'), c = at(5, 1, 'cent'), p = at(5, 2, 'petit'), ac = at(5, 2, 'acide'), s = v ? 3.3 : 4.3, P = v ? 3.7 : 6.4, y = v ? .3 : -.35; [[5, 1, SC[5].t0 + .3], [4, 10, d], [3, 100, c]].forEach(([ph, n, m], i) => { const x = (i - 1) * P, q = a * tot(t, m); boite(x, y, s, s, Eq.couleurPH(ph), q); for (let j = 0; j < n; j++) { const g = n === 100 ? [(j % 10 - 4.5) * s * .09, (Math.floor(j / 10) - 4.5) * s * .09] : n === 10 ? [(hasard(j * 3 + 1) - .5) * s * .76, (j - 4.5) * s * .082] : [0, 0], z = [g[0] + .05 * Math.sin(t * 1.3 + j * 2), g[1] + .05 * Math.cos(t * 1.1 + j * 1.7)]; D.ball('O', x + z[0], y + z[1], v ? .13 : .18, a * tot(t, m + (n > 1 ? j / n * .5 : 0)), ''); } lab('pH ' + ph, x, y + s / 2 + .75, q, '#ffffff', .56); });
      const f = (i, m) => { const x = (i - .5) * P, q = a * tot(t, m); D.big('× 10', x, y - s / 2 - (v ? 1.3 : .85), v ? .5 : .62, q, { w: 800, c: PX.H }); D.ligne([[x - .9, y - s / 2 - .4], [x + .9, y - s / 2 - .4]], PX.H, .1, q, { fleche: 1 }); }; f(0, d); f(1, c); lab(_('pH plus petit, solution plus acide', 'smaller pH, more acidic solution'), 0, v ? 4.3 : 3.6, a * tot(t, ac), ROUGE, v ? .42 : .5);
    },

    6(t) {
      const v = D.v, a = sc(t, SC[6].t0), po = at(6, 0, 'poh'), qu = at(6, 1, 'quatorze'), ph = at(6, 2, 'ph'), di = at(6, 2, 'dix'), w = v ? 10 : 17.2, y = v ? -.4 : -.5, h = v ? 1.0 : 1.1, X = Eq.echelle(0, y, w, h, a, { pas: v ? 2 : 1, size: v ? .42 : .48 }); const b1 = dbt(6, 1), p = t < b1 ? 7 : t < qu + .4 ? L(7, 11, ez((t - b1) / (qu + .4 - b1))) : L(11, 4, seg(t, qu + .5, ph + .1));
      D.big('pH', v ? 0 : -w / 2 - 1.2, v ? y - h / 2 - 1.35 : y - h / 2 - .52, .54, a, { w: 800, c: PX.H }); const q = a * tot(t, po); for (let i = 0; i <= 14; i += v ? 2 : 1) { D.ligne([[X(i), y + h / 2 + .04], [X(i), y + h / 2 + .2]], INK, .05, q); D.big(String(14 - i), X(i), y + h / 2 + .52, v ? .42 : .48, q, { w: 600, c: PX.O, note: false }); } D.big('pOH', v ? 0 : -w / 2 - 1.2, v ? y + h / 2 + 1.35 : y + h / 2 + .52, .54, q, { w: 800, c: PX.O });
      const m = a * tot(t, b1), x = X(p); D.plaque(x, y, .16, h + .3, INK, m, .05); const yp = v ? -3.6 : -2.9, yo = v ? 3.2 : 1.8; lab('pH = ' + N(p, t > ph ? 0 : 1), cl(x, -w / 2 + 1.2, w / 2 - 1.2), yp, m, ROUGE, .56); lab('pOH = ' + N(14 - p, t > ph ? 0 : 1), cl(x, -w / 2 + 1.2, w / 2 - 1.2), yo, m * (t > ph - .5 ? tot(t, di) : 1), BLEU, .56);
      lab('pH + pOH = 14', 0, v ? 4.7 : 3.3, a * tot(t, qu), OR, v ? .6 : .76);
    },

    7(t) {
      const v = D.v, a = sc(t, SC[7].t0), c1 = at(7, 0, 'ca'), d2 = at(7, 0, 'deux'), po = at(7, 1, 'poh'), c2 = at(7, 2, 'cb'), do_ = at(7, 2, 'douze'), P = v ? 2.75 : 5.0, h = v ? 3.6 : 4.0, y = v ? -1.6 : -2.6, b1 = dbt(7, 1), W = v ? 1.9 : 2.2; for (const [s, n, p, m, z, bg] of [[-1, 'HCl', 2, SC[7].t0 + .2, d2, ROUGE], [1, 'NaOH', 12, b1, do_, BLEU]]) { const x = s * P - (v ? 0 : 1.2), q = a * tot(t, m); Ch.verre('becher', x, y, h, { al: q, niveau: .6, couleur: Eq.couleurPH(p), opaque: .6 }); const k = seg(t, z - .7, z + .2); Eq.phmetre(x + (v ? .3 : 3.6), v ? y + h + 1.35 : 1.5, W, L(7, p, k), [x + (v ? .5 : .7), y + h * .22], q); lab(n + _(' 0,010 mol/L', ' 0.010 mol/L'), x, y - .8, a * tot(t, s < 0 ? c1 : c2 - .2), bg, v ? .4 : .5); }
      const Z = v ? .42 : .52, ys = v ? -3.5 : -.5; D.big('[H₃O⁺] = 10⁻²', v ? -P : -P + 2.6, ys, Z, a * tot(t, c1 + .4), { c: PX.H, w: 700 }); D.big('pH = 2', v ? -P : -P + 2.6, ys - (v ? .85 : 1.0), Z * 1.15, a * tot(t, d2), { w: 800 }); D.big('[OH⁻] = 10⁻²', v ? P : P + 2.6, ys, Z, a * tot(t, po), { c: PX.O, w: 700 }); D.big('pOH = 2', v ? P : P + 2.6, ys - (v ? .85 : 1.0), Z * 1.15, a * tot(t, c2 + 1.2), { w: 800, c: PX.O }); D.big(_('pH = 14 − 2 = 12', 'pH = 14 − 2 = 12'), v ? P : P + 3.0, ys - (v ? 1.7 : 2.0), Z * 1.05, a * tot(t, do_), { w: 800 });
    },

    bilan(t) {
      const v = D.v, a = sc(t, SC.bilan.t0), M = [at('bilan', 0, 'keau'), at('bilan', 1, 'exposant'), at('bilan', 2, 'quatorze')], Y = i => v ? 3.7 - i * 3.7 : 2.35 - i * 2.45, w = v ? 10.4 : 18, h = v ? 3.3 : 2.15, Z = v ? .54 : .78; [BLEU, OR, VERT].forEach((b, i) => D.plaque(0, Y(i), w, h, b, a * L(.3, .85, tot(t, M[i])), .3));
      const dy = v ? .6 : 0, q0 = a * tot(t, M[0]); if (v) { D.mots([[KE + ' = ', PX.K, 800], ['[H₃O⁺]', PX.H, 750], ['[OH⁻]', PX.O, 750]], 0, Y(0) + dy, Z, q0); D.big(_('= 1,0 × 10⁻¹⁴', '= 1.0 × 10⁻¹⁴'), 0, Y(0) - dy, Z, q0, { w: 700 }); } else D.mots([[KE + ' = ', PX.K, 800], ['[H₃O⁺]', PX.H, 750], ['[OH⁻]', PX.O, 750], [_(' = 1,0 × 10⁻¹⁴', ' = 1.0 × 10⁻¹⁴'), INK, 700]], 0, Y(0), Z, q0);
      const q1 = a * tot(t, M[1]); D.big('pH = −log [H₃O⁺]', v ? 0 : -3.6, Y(1) + dy, Z, q1, { w: 750 }); D.big(_('1 unité : × 10', '1 unit: × 10'), v ? 0 : 5, Y(1) - dy, Z, q1, { w: 750, c: PX.H }); D.big('pH + pOH = 14', 0, Y(2), Z * 1.15, a * tot(t, M[2]), { w: 800 });
    }
  };
}
