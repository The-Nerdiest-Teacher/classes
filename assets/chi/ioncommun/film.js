const IC = { AG: '#5b6785', CL: '#12884f', IO: '#7b3fb8', S: '#c9187a', MG: '#6b7a14', OH: '#1f55e0' };

function creerFilm({ at, SC, _, LG }) {
  const { lab, vu, sc, tot, BLEU, ROUGE, VERT, OR } = Eq, dbt = (n, i = 0) => SC[n].beats[i].t0, KS = _('K~ps~', 'K~sp~'), CO = { 'Ag⁺': IC.AG, 'Cl⁻': IC.CL, 'Pb²⁺': IC.AG, 'I⁻': IC.IO, 'Mg²⁺': IC.MG, 'OH⁻': IC.OH };
  const eqn = (s, x, y, z, al) => Ch.eq(s, x, y, z, al, { c: CO }), rep = (n, a, b) => Array.from({ length: n }, (_, i) => i % 2 ? b : a);

  return {
    0(t) {
      const v = D.v, a = sc(t, SC[0].t0), sa = at(0, 0, 'saturee'), ta = at(0, 1, 'table'), bl = at(0, 1, 'blanc'), ar = at(0, 2, 'argent'), h = v ? 6.6 : 5.6, x = v ? 0 : -4.4, y = v ? -5.0 : -3.4, k = seg(t, bl - .5, bl + 1.4);
      Eq.bec(x, y, h, .16 * k, '#f4f6fb', a, { niv: .62 + .08 * seg(t, ta - .3, bl), eau: melange('#9fd3f5', '#e6edf6', k * .8), op: .42 + .32 * k, dans: () => Eq.grains(x, y + h * .36, h * .62, h * .56, 60, '#ffffff', a * k, t, { r: v ? .11 : .1 }) });
      const p = a * vu(t, ta - 1.1, bl + .6); Eq.pipette(x, y + h * .97, '#cfe3f3', p); if (p > .1) Eq.chute(x, y + h * .95, y + h * .7, t, ta - .6, bl + .2, '#bcd9f0');
      lab(_('AgCl saturé', 'saturated AgCl'), v ? -3.2 : x - h * .4 - 2.0, v ? 3.4 : -.4, a * vu(t, sa, v ? ta - 1 : null), BLEU, .46); lab(_('NaCl dissous', 'dissolved NaCl'), v ? 2.8 : x + 2.6, v ? 4.2 : 3.4, a * tot(t, ta), OR, .46);
      const X = v ? 0 : 5.0; if (!v) { D.loupe([x + h * .12, y + h * .4], X, -.4, 2.8, a * tot(t, bl + .6), () => { Eq.grains(0, 0, 4.6, 4.8, 16, '#ffffff', a, t, { r: .3 }); Eq.errants(rep(4, 'Ag', 'Cl'), 0, 0, 3.6, 3.6, t, .9, a); }); }
      lab(_('aucun argent ajouté', 'no silver added'), v ? 0 : X, v ? 2.9 : 3.55, a * tot(t, ar), ROUGE, .48); 
    },

    1(t) {
      const v = D.v, a = sc(t, SC[1].t0), cl_ = at(1, 0, 'cl'), so = at(1, 1, 'solide'), co = at(1, 2, 'commun'), mo = at(1, 2, 'moins'), c = v ? 10 : 14, l = 3, p = v ? .92 : .96, z = v ? .9 : 1, W = v ? 10.6 : 14.6, yb = v ? -4.4 : -3.1, X = v ? 0 : -2.6, top = yb + (l - .5) * p, H = v ? 5.0 : 4.0, I = Eq.ION;
      D.plaque(X, (yb - .7 + top + H + .1) / 2, W, top + H + .1 - yb + .7, '#cfe8fa', a * .7, .2); const n = L(5, 1.4, seg(t, so - .8, so + 1.6)), o = { n1: I.Ag[0], n2: I.Cl[0], c1: I.Ag[1], c2: I.Cl[1], r1: I.Ag[2] * z, r2: I.Cl[2] * z, X, Y: top + H / 2 + .25, W: W - .5, H: H - .5, t, ph: Math.max(0, t - SC[1].t0) * .16, al: a, v: .5 };
      const N = ['Cl', 'Na', 'Cl', 'Na', 'Cl', 'Na', ...(v ? [] : ['Cl', 'Na'])]; Eq.satur(X, yb, l, c, p, n, { ...o, z, plus: N.map((m, i) => ({ n: m, de: [X + (i - N.length / 2 + .5) * .9, top + H + 1.2], k: seg(t, cl_ - .7 + i * .12, cl_ + .3 + i * .12), al: seg(t, cl_ - .8 + i * .12, cl_ - .5 + i * .12) * (m === 'Na' ? .55 : 1) })) });
      const x = v ? 0 : 7.7; if (v) eqn('AgCl(s) ⇌ Ag⁺ + Cl⁻', 0, 5.0, .54, a); else { D.big('AgCl(s)', x, -2.4, .62, a, { w: 700 }); D.tourne(x, 0, Math.PI / 2, () => Ch.fleche(x - 1.2, x + 1.2, 0, '⇌', a, .1)); D.mots([['Ag⁺', IC.AG, 750], [' + ', INK], ['Cl⁻', IC.CL, 750]], x, 2.4, .62, a); }
      const f = a * tot(t, so); if (f > 0) { const g = seg(t, so - .3, so + .5); if (v) D.ligne([[1.6, 4.25], [1.6 - 3.2 * g, 4.25]], '#c2262e', .2, f, { fleche: 1 }); else D.ligne([[x + 1.1, 1.5], [x + 1.1, 1.5 - 3 * g]], '#c2262e', .2, f, { fleche: 1 }); }
      lab(_('ion commun : Cl⁻', 'common ion: Cl⁻'), v ? -2.6 : x - .1, v ? 3.5 : 3.4, a * tot(t, co), VERT, v ? .42 : .48); lab(_('moins soluble', 'less soluble'), v ? 2.9 : x - .1, v ? 3.5 : -3.4, a * tot(t, mo), ROUGE, v ? .42 : .48);
    },

    2(t) {
      const v = D.v, a = sc(t, SC[2].t0), d = at(2, 0, 'dix'), de = at(2, 1, 'deja'), s = at(2, 2, 's'), so = at(2, 2, 'somme'), Z = v ? .5 : .62, zero = _('0,10', '0.10'); eqn('AgCl(s) ⇌ Ag⁺ + Cl⁻', v ? 0 : 3.2, v ? 4.7 : 2.9, v ? .58 : .76, a);
      const h = v ? 3.1 : 5.4, x = v ? 0 : -7.2, y = v ? .45 : -3.2; Eq.bec(x, y, h, .8, '#f4f6fb', a, { dans: () => Eq.errants(['Cl', 'Na', 'Cl', 'Na', 'Cl', 'Na'], x, y + h * .5, h * .56, h * .32, t, v ? .62 : .82, a * tot(t, d), { al: i => i % 2 ? .6 : 1 }) }); lab(_('NaCl 0,10 mol/L', '0.10 mol/L NaCl'), v ? 0 : x, v ? 3.8 : y + h + .65, a * tot(t, d), OR, v ? .42 : .46);
      Eq.tableau({ x: v ? 0 : 3.4, y: v ? -2.2 : -.7, w: v ? 10.2 : 12, l: v ? 3 : 3.6, h: v ? 1.08 : 1.25, size: Z, cols: ['[Ag⁺]', '[Cl⁻]'], c: [IC.AG, IC.CL], rows: [[_('Initiale', 'Initial'), '0', zero], [_('Variation', 'Change'), '+s', '+s'], [_('Équilibre', 'Equilibrium'), 's', zero + ' + s']], tout: a, al: (r, c) => c < 0 || r < 0 ? 1 : r === 0 ? tot(t, c ? de : de + 1.1) : r === 1 ? tot(t, s - .8) : tot(t, c ? so : s), fonds: [[0, 1, '#ffe6b8', tot(t, de) * (1 - seg(t, s - .5, s))], [2, -1, '#ffe3f2', tot(t, s)]], coul: (r, c) => r ? IC.S : INK });
    },

    3(t) {
      const v = D.v, a = sc(t, SC[3].t0), p = at(3, 0, 'petit'), pr = at(3, 0, 'presque'), s = at(3, 1, 's'), hu = at(3, 2, 'huit'), X = v ? 0 : -4.6, Z = v ? .58 : .78, Y = i => v ? 4.5 - i * 1.25 : 2.7 - i * 1.55, z = _('0,10', '0.10');
      D.mots([[KS + ' = ', INK, 700], ['s', IC.S, 800], [' × (' + z + ' + ', INK, 700], ['s', IC.S, 800], [')', INK, 700]], X, Y(0), Z, a); D.mots([[KS + ' ≈ ', INK, 700], ['s', IC.S, 800], [' × ' + z, INK, 700]], X, Y(1), Z, a * tot(t, pr)); D.mots([['s', IC.S, 800], [_(' = 1,6 × 10⁻¹⁰ ÷ 0,10', ' = 1.6 × 10⁻¹⁰ ÷ 0.10'), INK, 700]], X, Y(2), Z * .92, a * tot(t, dbt(3, 1) + .5)); lab(_('s = 1,6 × 10⁻⁹ mol/L', 's = 1.6 × 10⁻⁹ mol/L'), X, Y(3) - .1, a * tot(t, s), '#ffe3f2', Z * .92);
      /* the two solubilities, on a scale where the second would be too thin to see */
      const x = v ? 0 : 5.6, y0 = v ? -4.3 : -2.6, H = v ? 3.2 : 4.6, w = v ? 1.5 : 1.7, e = v ? 2.6 : 2.4, q = a * tot(t, dbt(3, 2) + .2), g = seg(t, dbt(3, 2) + .2, hu); D.ligne([[x - e - 1.6, y0], [x + e + 1.6, y0]], INK, .06, q); D.plaque(x - e, y0 + H * g / 2, w, Math.max(.04, H * g), '#7cc3f2', q, .06); D.plaque(x + e, y0 + .02, w, .04, IC.S, q, 0);
      D.big(_('eau pure', 'pure water'), x - e, y0 - .6, .44, q, { w: 650 }); D.big(_('NaCl 0,10 mol/L', '0.10 mol/L NaCl'), x + e, y0 - .6, .44, q, { w: 650 }); if (!v) D.big(_('1,3 × 10⁻⁵', '1.3 × 10⁻⁵'), x - e, y0 + H + .5, .5, q * g, { w: 700 }); else D.big(_('1,3 × 10⁻⁵', '1.3 × 10⁻⁵'), x - e, y0 + H + .4, .42, q * g, { w: 700 }); D.big(_('1,6 × 10⁻⁹', '1.6 × 10⁻⁹'), x + e, y0 + .7, v ? .4 : .5, q * g, { w: 700, c: IC.S });
      lab(_('8000 fois moins', '8000 times less'), x + e, y0 + (v ? 1.9 : 2.1), a * tot(t, hu), ROUGE, v ? .42 : .5);
    },

    4(t) {
      const v = D.v, a = sc(t, SC[4].t0), q = at(4, 0, 'q'), pe = at(4, 1, 'petit'), g = at(4, 2, 'grand'), e = at(4, 3, 'egal'), b1 = dbt(4, 1), b2 = dbt(4, 2), b3 = dbt(4, 3), KSV = 1.6e-10; D.mots([['Q = ', INK, 750], ['[Ag⁺]', IC.AG, 750], ['[Cl⁻]', IC.CL, 750]], v ? 0 : 5.2, v ? 4.7 : 2.8, v ? .7 : .9, a * tot(t, q));
      const lg = L(L(L(-12, -11.4, seg(t, b1, pe)), -8, seg(t, b2 - .3, g)), Math.log10(KSV), seg(t, b3 - .2, e + .6)), Q = 10 ** lg, X0 = v ? 0 : 5.2, ya = v ? -3.1 : -.6, X = Eq.axe(X0, ya, v ? 9 : 9, -13, -7, a, { pas: v ? 2 : 1, size: v ? .4 : .42 }); Eq.repere(KS, X(KSV), ya, v ? 1.3 : 1.4, a, VERT); const qa = a * tot(t, q + .3); D.ball(IC.S, X(Q), ya, .24, qa, ''); D.big('Q', X(Q), ya + .7, .56, qa * (Math.abs(lg - Math.log10(KSV)) < .75 ? 0 : 1), { c: IC.S, w: 800 });
      const h = v ? 5.0 : 6.2, x = v ? 0 : -5.4, y = v ? -1.05 : -3.4, part = seg(t, b2 - .3, g - .3), sol = seg(t, g, e + .8), G = 8; const N = rep(4 + 2 * G, 'Ag', 'Cl');
      Eq.bec(x, y, h, .55 * sol, '#f4f6fb', a, { niv: .8, eau: melange('#9fd3f5', '#dfe9f4', .6 * seg(t, g - .2, g + .8) * (1 - .7 * seg(t, e, e + 1))), dans: () => { Eq.grains(x, y + h * .42, h * .6, h * .66, 40, '#ffffff', a * seg(t, g - .2, g + .8) * (1 - seg(t, e, e + 1.4)), t); Eq.errants(N, x, y + h * .47, h * .6, h * .5, t, v ? .72 : .84, a, { d: .8, v: .5, al: i => i < 4 ? 1 : part * (1 - seg(t, g - .2 + (i >> 1) * .22, g + .4 + (i >> 1) * .22)) }); } });
      const L3 = [[_('tout reste dissous', 'everything stays dissolved'), pe, b2 - .3, BLEU], [_('précipité', 'precipitate'), g, b3, ROUGE], ['Q = ' + KS, e, null, VERT]]; L3.forEach(([m, u, w, c]) => lab(m, X0, v ? -4.7 : -2.7, a * vu(t, u - .1, w), c, v ? .5 : .6));
    },

    5(t) {
      const v = D.v, a = sc(t, SC[5].t0), pl = at(5, 0, 'plomb'), po = at(5, 0, 'potassium'), de = at(5, 1, 'deux'), q = at(5, 2, 'q'), ja = at(5, 3, 'jaune'), b1 = dbt(5, 1), g = seg(t, b1 - .4, b1 + .9), jn = seg(t, ja - .3, ja + 1.2), h = v ? 3.6 : 4.6, P = v ? 2.75 : 3.4, X0 = v ? 0 : -5.2, y = v ? .3 : -3.0;
      const H = v ? 4.4 : 5.4; for (const [d, m, c, n] of [[-1, pl, _('Pb²⁺ : 0,0020', 'Pb²⁺: 0.0020'), ['Pb', 'N', 'N', 'Pb', 'N', 'N']], [1, po, _('I⁻ : 0,020', 'I⁻: 0.020'), ['I', 'K', 'I', 'K', 'I', 'K']]]) { const al = a * tot(t, m) * (1 - seg(t, b1 + .1, b1 + .8)), x = X0 + d * P * (1 - .55 * g); Eq.bec(x, y, h, 0, '', al, { niv: .45, dans: () => Eq.errants(n, x, y + h * .24, h * .56, h * .22, t, v ? .5 : .62, al, { d: .8, al: i => n[i] === 'N' || n[i] === 'K' ? .5 : 1 }) }); lab(c, x, y + h + .7, a * tot(t, m) * (1 - seg(t, b1 - .5, b1)), d < 0 ? '#dfe4ee' : '#e6d8f6', v ? .42 : .48); lab('50 mL', x, y - .75, a * tot(t, m) * (1 - seg(t, b1 - .5, b1)), '#ffffff', .42); }
      const al = a * seg(t, b1 + .1, b1 + .9), y2 = v ? -.1 : -3.2; if (al > 0) { const N = ['Pb', 'I', 'K', 'Pb', 'I', 'N', 'I', 'K', 'I', 'N']; Eq.bec(X0, y2, H, .8 * seg(t, ja + .2, ja + 2.6), '#f2c21f', al, { niv: .72, eau: melange('#9fd3f5', '#f7dc62', jn), op: .42 + .3 * jn, dans: () => { Eq.errants(N, X0, y2 + H * .4, H * .6, H * .42, t, v ? .54 : .74, al * (1 - .6 * jn), { d: .84, al: i => 'NK'.includes(N[i]) ? .5 : 1 - jn }); Eq.grains(X0, y2 + H * .4, H * .62, H * .62, 60, '#f2b80f', al * jn, t, { r: .11 }); } }); lab('100 mL', X0 + (v ? H * .4 + .9 : 0), v ? y2 + H * .75 : y2 + H + .6, al, '#ffffff', .46); }
      const X = v ? 0 : 5.0, Y = i => v ? -1.35 - i * 1.05 : 2.6 - i * 1.5, Z = v ? .5 : .66; D.mots([['[Pb²⁺]', IC.AG, 750], [_(' = 0,0010 mol/L', ' = 0.0010 mol/L'), INK, 700]], X, Y(0), Z, a * tot(t, de)); D.mots([['[I⁻]', IC.IO, 750], [_(' = 0,010 mol/L', ' = 0.010 mol/L'), INK, 700]], X, Y(1), Z, a * tot(t, de + .4)); D.mots([[_('Q = 0,0010 × (0,010)² = 1,0 × 10⁻⁷', 'Q = 0.0010 × (0.010)² = 1.0 × 10⁻⁷'), IC.S, 750]], X, Y(2), Z * (v ? .92 : .86), a * tot(t, q)); lab('Q > ' + KS + _(' = 1,4 × 10⁻⁸', ' = 1.4 × 10⁻⁸'), X, Y(3) - .1, a * tot(t, dbt(5, 3) + .6), ROUGE, Z);
    },

    6(t) {
      const v = D.v, a = sc(t, SC[6].t0), ag = at(6, 0, 'ag'), pr = at(6, 1, 'premier'), f = at(6, 2, 'filtre'), h = v ? 5.4 : 5.8, x = v ? 0 : -5.6, y = v ? -.6 : -3.3, k = seg(t, pr - 1.2, pr + .8), ft = seg(t, f - .2, f + 1), N = ['Cl', 'I', 'Cl', 'I', 'Cl', 'I', 'Cl', 'I', 'Cl', 'I'];
      Eq.bec(x, y, h, .55 * k * (1 - ft), '#e8c62c', a, { niv: .7, eau: melange('#9fd3f5', '#f4e27a', .55 * k * (1 - ft)), dans: () => { Eq.errants(N, x, y + h * .42, h * .6, h * .42, t, v ? .74 : .88, a, { al: i => N[i] === 'Cl' ? 1 : 1 - seg(t, pr - 1.1 + i * .14, pr - .5 + i * .14) }); Eq.grains(x, y + h * .36, h * .6, h * .56, 46, '#e8c62c', a * k * (1 - ft), t); } });
      const p = a * vu(t, ag - 1, f - .3); Eq.pipette(x, y + h * 1.0, '#c7cedb', p); if (p > .1) Eq.chute(x, y + h * .98, y + h * .72, t, ag - .4, pr + .6, '#b9c4d6'); lab('Ag⁺', x + 1.7, y + h + .8, a * vu(t, ag - .1, f - .3), '#dfe4ee', .48);
      /* how much Ag⁺ each solid needs */
      const X0 = v ? 0 : 4.8, ya = v ? -3.0 : -.9, lg = L(-16, -8.9, seg(t, ag, pr + 1.4)), X = Eq.axe(X0, ya, v ? 9.4 : 10, -16, -6, a * tot(t, ag), { pas: 2, size: v ? .4 : .42 }); const q = a * tot(t, dbt(6, 1)); Eq.repere('AgI', X(1.5e-14), ya, v ? 1.3 : 1.6, q, '#fbeb9a'); Eq.repere('AgCl', X(1.6e-8), ya, v ? 1.3 : 1.6, q, '#ffffff'); D.ball(IC.AG, X(10 ** lg), ya, .22, a * tot(t, ag), ''); D.big(_('[Ag⁺] dans la solution', '[Ag⁺] in the solution'), X0, ya - 1.35, v ? .42 : .46, a * tot(t, ag), { w: 650, c: IC.AG });
      lab(_('AgI : précipité jaune', 'AgI: yellow precipitate'), X0, v ? 5.0 : 2.8, a * vu(t, pr, f - .2) * (v ? 0 : 1), '#fbeb9a', .52); lab(_('Cl⁻ encore dissous', 'Cl⁻ still dissolved'), v ? 0 : X0, v ? 5.0 : 2.8, a * tot(t, at(6, 2, 'filtre') + 1.4), VERT, .5);
      if (ft > 0) { const px = v ? 3.9 : x + h * .4 + 1.9, py = v ? 3.6 : -2.5, q2 = a * ft; if (!v) { D.pic('ombre', px, py - .1, 3, q2 * .4, 0, .16); Eq.poudre(px, py, 2.0, .7, '#e8c62c', q2); D.big('AgI', px, py - .6, .46, q2, { w: 700 }); } }
    },

    7(t) {
      const v = D.v, a = sc(t, SC[7].t0), tr = at(7, 0, 'trouble'), pr = at(7, 1, 'prennent'), di = at(7, 2, 'dissout'), k = seg(t, pr + .4, di + .8), h = v ? 5.6 : 6.0, x = v ? 0 : -6.0, y = v ? -1.0 : -3.4, b1 = dbt(7, 1);
      Eq.bec(x, y, h, .9 * (1 - k), '#f1f4fa', a, { niv: .72, eau: melange('#eef2f8', '#9fd3f5', k), op: .85 - .43 * k, dans: () => Eq.grains(x, y + h * .36, h * .6, h * .56, 70, '#ffffff', a * (1 - k), t) }); const p = a * vu(t, b1 - .2, di + .6); Eq.pipette(x, y + h * 1.0, '#f3b7b7', p); if (p > .1) Eq.chute(x, y + h * .98, y + h * .74, t, b1 + .3, di, '#f0a3a3'); lab(_('acide', 'acid'), x + 1.8, y + h + .8, a * vu(t, b1, di + .6), ROUGE, .48);
      const X = v ? 0 : 4.6; eqn('Mg(OH)₂(s) ⇌ Mg²⁺ + 2 OH⁻', X, v ? -2.0 : 2.7, v ? .54 : .74, a);
      /* H₃O⁺ + OH⁻ → 2 H₂O seen from very close */
      const Yc = v ? -3.6 : -.55, Q = a * tot(t, b1 + .4), n = v ? 2 : 3; for (let i = 0; i < n; i++) { const Yi = Yc + (v ? 0 : (1 - i) * 1.75), xi = v ? X + (i - .5) * 5.4 : X, u = seg(t, pr - .5 + i * .3, pr + .5 + i * .3), e = 1.9 * (1 - u) * (v ? .75 : 1), r = v ? .42 : .52, w = u > .72 ? 1 : 0; if (!w) { Eq.h3o(xi - e - .55, Yi, r, t * .6 + i, Q); Eq.oh(xi + e + .55, Yi, r, -t * .5 + i, Q); } else { Eq.eau(xi - .75 - .7 * u, Yi, r, t * .4 + i, Q); Eq.eau(xi + .75 + .7 * u, Yi, r, 2 - t * .4 + i, Q); } }
      lab(_('H₃O⁺ + OH⁻ → 2 H₂O', 'H₃O⁺ + OH⁻ → 2 H₂O'), X, v ? -4.9 : -3.4, a * tot(t, pr + .3), BLEU, v ? .46 : .54); lab('Q < ' + KS, v ? -3.6 : X, 5.0, v ? a * tot(t, dbt(7, 2) + .5) : 0, OR, .5);
    },

    bilan(t) {
      const v = D.v, a = sc(t, SC.bilan.t0), M = [at('bilan', 0, 'commun'), at('bilan', 1, 'prec'), at('bilan', 2, 'enlever')], Y = i => v ? 3.7 - i * 3.7 : 2.35 - i * 2.45, w = v ? 10.4 : 18, h = v ? 3.3 : 2.15, B = [BLEU, ROUGE, VERT], X1 = v ? 0 : -4.0, X2 = v ? 0 : 5.0, dy = v ? .72 : 0, Z = v ? .52 : .66;
      B.forEach((b, i) => D.plaque(0, Y(i), w, h, b, a * L(.3, .85, tot(t, M[i])), .3)); const T = [['AgCl(s) ⇌ Ag⁺ + Cl⁻', _('+ Cl⁻ : moins soluble', '+ Cl⁻: less soluble')], [null, _('précipité', 'precipitate')], ['Mg(OH)₂(s) ⇌ Mg²⁺ + 2 OH⁻', _('− OH⁻ : il se dissout', '− OH⁻: it dissolves')]];
      T.forEach(([e, m], i) => { const q = a * tot(t, M[i]); if (e) eqn(e, X1, Y(i) + dy, Z, q); else D.mots([['Q > ' + KS, IC.S, 800]], X1, Y(i) + dy, Z * 1.35, q); D.big(m, X2, Y(i) - dy, Z, q, { w: 700 }); });
    }
  };
}
