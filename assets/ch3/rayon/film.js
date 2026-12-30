function creerFilm({ at, SC, _, LG }) {
  const { lab, vu, sc, tot, ROUGE, BLEU, VERT, OR, EAU, MAUVE, GRIS, ROSE: ROSE_ } = S3, dbt = (n, i = 0) => SC[n].beats[i].t0, PI = Math.PI, ANN = '#8f9cc0', ROSE = '#c9187a', cB = '#157a45', cR = '#c2262e', cU = '#1f55e0';
  const elec = (p, al = 1, r = .17) => D.ball('E', p[0], p[1], r, al, '−', { ts: 1.7 }), bord = ([x, y], r, a) => [x + r * Math.cos(a), y + r * Math.sin(a)], rond = (x, y, r, c, w, al, tirets) => D.ligne(Array.from({ length: 73 }, (q, k) => [x + r * Math.cos(k * PI / 36), y + r * Math.sin(k * PI / 36)]), c, w, al, { tirets });
  const pm = s => Ma.rayon(s) + ' pm', cote = (a, b, y, al, c = INK, w = .06) => { D.ligne([[a, y], [b, y]], c, w, al); for (const x of [a, b]) D.ligne([[x, y - .16], [x, y + .16]], c, w, al); };
  /* sodium and potassium ions, the salt */
  const JAUNE = '#f2b63c', VIOL = '#9a6fe0', ion = (s, x, y, r, al) => D.ball(s === 'K⁺' ? VIOL : s === 'Na⁺' ? JAUNE : '#7fb3e8', x, y, r, al, s, { tc: s === 'K⁺' ? '#fff' : INK, ts: .82 });
  /* a sheet of glass, (x, y) = its middle, and a phone behind it */
  const vitre = (x, y, w, h, al) => { D.plaque(x, y, w, h, '#7fb4d8', al * .45, .16 * w); D.plaque(x, y, w * .955, h * .975, '#d3ecfb', al * .55, .14 * w); for (const [a, b] of [[-.30, .10], [-.10, .045]]) D.ligne([[x + a * w, y - .34 * h], [x + (a + .34) * w, y + .38 * h]], '#ffffff', b * w, al * .75); };
  const tel = (x, y, w, h, al) => { D.pic('ombre', x + .1, y - h * .5, w * 1.5, al * .6, 0, .2); D.plaque(x, y, w * 1.07, h * 1.035, '#262c40', al, .17 * w); D.plaque(x, y, w * .97, h * .965, '#3b6fd6', al, .13 * w); D.ball_([x + .18 * w, y - .16 * h], w * .30, '#6fa0ef', al * .7); D.ball_([x - .20 * w, y + .06 * h], w * .24, '#f3b0c6', al * .75); const C = ['#ffd35c', '#ff8f70', '#8fd6a8', '#f7f9ff', '#c4adf7', '#ffb7d2', '#9fdcf5', '#ffffff']; for (let i = 0; i < 8; i++) D.plaque(x + (i % 4 - 1.5) * w * .215, y + h * .33 - Math.floor(i / 4) * h * .125, w * .15, w * .15, C[i], al, .04 * w); for (let i = 0; i < 4; i++) D.plaque(x + (i - 1.5) * w * .215, y - h * .39, w * .15, w * .15, C[7 - i], al, .04 * w); D.plaque(x, y + h * .455, w * .24, h * .022, '#262c40', al, .05); };
  /* a steel tank cut in two, full of molten salt. (x, y) = middle of its bottom */
  const cuve = (x, y, w, h, t, al, f) => { D.pic('ombre', x, y - .1, w * 1.2, al * .6, 0, .16); D.plaque(x, y + h / 2, w + .5, h + .02, '#8a93a8', al, .16); D.plaque(x, y + h / 2 + .2, w, h - .05, '#eef2fa', al, .08); D.plaque(x, y + h * .40 + .2, w, h * .80, '#f6c777', al, .08); f && f(); D.plaque(x, y + h * .40 + .2, w, h * .80, '#f6b95a', al * .42, .08); D.ligne(Array.from({ length: 40 }, (q, i) => [x - w / 2 + i * w / 39, y + h * .80 + .2 + .05 * Math.sin(i * .7 + t * 1.5)]), '#e79a2f', .08, al); for (let i = 0; i < 5; i++) { const u = mod(t * .35 + i * .37, 1), X = x + (i - 2) * w * .19; D.ligne(D.lisse([[X, y + h + .1 + u * .8], [X + .14, y + h + .38 + u * .8], [X - .10, y + h + .66 + u * .8], [X + .08, y + h + .95 + u * .8]], 6), '#e9a45a', .07, al * .55 * Math.sin(u * PI)); } };
  /* the surface of the glass, seen as ions: glass on the left of X, molten salt on the right. k = 0 to 1: potassium takes the place of sodium */
  const surface = (X, k, serre, t, al) => {
    const v = D.v, G = v ? 6 : 12.4, e = 1.62, h0 = v ? 4.35 : 2.75, h1 = v ? -5.9 : -4.5, nc = v ? 4 : 10, nl = v ? 7 : 5, hy = l => h0 - .78 - l * e, ns = v ? 4 : 6; D.plaque((X - G) / 2, (h0 + h1) / 2, X + G, h0 - h1, '#d9ecf8', al, 0); D.plaque((X + G) / 2, (h0 + h1) / 2, G - X, h0 - h1, '#fbe2b6', al, 0);
    const P = [], C = []; for (let c = 0; c < nc; c++) for (let l = 0; l < nl; l++) P.push([X - .92 - c * e, hy(l) + (c % 2 ? -.16 : .10), c, l]); for (let c = 0; c < ns; c++) for (let l = 0; l < nl; l++) C.push([X + 1.05 + c * 1.5, hy(l) + (c % 2 ? .12 : -.10), (c + l) % 2]);
    for (const [x, y] of P) { const Q = Array.from({ length: 6 }, (q, i) => { const a = i * PI / 3 + PI / 6, j = hasard(Math.round(x * 31 + y * 17) + i); return [x + (.92 + .10 * j) * Math.cos(a), y + (.92 + .10 * j) * Math.sin(a)]; }); D.ligne([...Q, Q[0]], '#9db4c8', .09, al * .85); for (const [i, q] of Q.entries()) if (q[1] < h0) D.ball_(q, i % 2 ? .10 : .14, i % 2 ? '#7d90a8' : '#e0695c', al); }
    D.ligne([[X, h1], [X, h0]], '#5f9cc4', .08, al); const cat = C.filter(q => !q[2]), w = i => Ch.errer(i, t, .16), pr = P.filter(q => q[2] < 2);
    C.filter(q => q[2]).forEach(([x, y], i) => { const a = w(i + 50); ion('NO₃⁻', x + a[0], y + a[1], .70, al); }); P.filter(q => q[2] > 1).forEach(([x, y], i) => ion('Na⁺', x, y, .63, al));
    cat.forEach(([x, y], i) => { const a = w(i), g = pr[i], q = g ? ez(cl(k * 1.9 - g[2] * .45 - (g[3] % 3) * .22)) : 0, h = .9 * Math.sin(q * PI) * (i % 2 ? 1 : -1); if (!g) { ion('K⁺', x + a[0], y + a[1], .855, al); return; } const n = mix(g, [x + a[0], y + a[1]], q), m = mix([x + a[0], y + a[1]], g, q); ion('Na⁺', n[0], n[1] + h, .63, al); ion('K⁺', m[0], m[1] - h, .855, al); });
    const ym = (h0 + h1) / 2; for (const u of [1, -1]) for (const c of [0, 1]) D.arrow(X - .92 - c * e, ym + u * .35, X - .92 - c * e, ym + u * ((h0 - h1) / 2 - .35), al * serre * .95, '#c2262e', .13);
  };

  /* chlorine: a cloud of dots with no edge. u = 100 pm */
  const GR = Array.from({ length: 420 }, (q, i) => { const r = 1.02 * Math.sqrt(-Math.log(1 - .975 * hasard(i * 3 + 5))) * .78, a = 2 * PI * hasard(i * 3 + 6); return [r * Math.cos(a), r * Math.sin(a), hasard(i * 3 + 7)]; });
  const nuage = (x, y, u, t, al, n = 420) => { for (const [f, a] of [[1.35, .20], [1.05, .28], [.72, .34], [.40, .4]]) D.ball_([x, y], f * u, '#bfe6c0', al * a); for (let i = 0; i < n; i++) { const [a, b, h] = GR[i], w = t * (.25 + .3 * h), c = Math.cos(w), s = Math.sin(w); D.ball_([x + (a * c - b * s) * u, y + (a * s + b * c) * u], .045, '#2f8a49', al * .62); } };
  const noyau = (x, y, r, al, s = '') => D.ball('#d8433a', x, y, r, al, s, { tc: '#fff', ts: .95 });

  const GRP = [['Li', 3], ['Na', 11], ['K', 19]], PER = [['Li', 3], ['Be', 4], ['B', 5], ['C', 6], ['N', 7], ['O', 8], ['F', 9]], DIX = [['O²⁻', 8], ['F⁻', 9], ['Na⁺', 11], ['Mg²⁺', 12], ['Al³⁺', 13]], NOB = [2, 10, 18, 36, 54], LISTE = Array.from({ length: 53 }, (q, i) => i + 1).filter(z => !NOB.includes(z)), CP = ['', '#8b93a8', '#d9731a', '#157a45', '#1f55e0', '#a5278f'], rang = z => St.lieu(z)[1] + 1;
  const inte = (p, c, al, l = .55, w = .09) => { const d = Math.hypot(c[0] - p[0], c[1] - p[1]) || 1, u = [(c[0] - p[0]) / d, (c[1] - p[1]) / d]; D.arrow(p[0] + u[0] * .26, p[1] + u[1] * .26, p[0] + u[0] * (.26 + l), p[1] + u[1] * (.26 + l), al, cR, w); }, exte = (p, c, al, l = .8, w = .11) => { const d = Math.hypot(c[0] - p[0], c[1] - p[1]) || 1, u = [(p[0] - c[0]) / d, (p[1] - c[1]) / d]; D.arrow(p[0] + u[0] * .24, p[1] + u[1] * .24, p[0] + u[0] * (.24 + l), p[1] + u[1] * (.24 + l), al, '#6a3fc4', w); };

  return {
    0(t) {
      const v = D.v, b1 = dbt(0, 1), b2 = dbt(0, 2), a = sc(t, SC[0].t0, b1), b = sc(t, b1, b2), c = sc(t, b2), M = { ve: at(0, 0, 'verre'), se: at(0, 0, 'sel'), po: at(0, 1, 'potassium'), so: at(0, 1, 'sodium'), ca: at(0, 1, 'casse'), ta: at(0, 2, 'taille') };
      if (a > 0) {                                                                                  // the phone, its glass, the bath of salt
        const w = v ? 2.5 : 3.0, h = v ? 4.6 : 5.6, T = v ? [-2.5, 2.7] : [-5.6, .2], B = v ? [1.5, -5.0] : [5.0, -3.4], q = ez(seg(t, M.ve - .2, M.ve + .8)), bas = ez(seg(t, M.se - .9, M.se + .4)); tel(...T, w, h, a);
        const L0 = [T[0], T[1]], L1 = v ? [1.5, .7] : [5.0, 1.9], L2 = [L1[0], L1[1] - (v ? 3.35 : 3.05)], p = bas > 0 ? mix(L1, L2, bas) : [L(L0[0], L1[0], q), L(L0[1], L1[1], q) + 1.1 * Math.sin(q * PI) * (v ? .4 : 1)], ech = L(1, v ? .74 : .66, q); cuve(...B, v ? 5.2 : 5.8, v ? 3.5 : 3.7, t, a, () => bas > .02 && vitre(...p, w * ech, h * ech, a));
        if (bas <= .02) vitre(...p, w * ech, h * ech, a * 1); else { D.ligne([[p[0], p[1] + h * ech / 2], [p[0], v ? 1.9 : 4.6]], '#7a8296', .07, a); }
        lab(_('bain de sel fondu', 'bath of molten salt'), B[0], B[1] - .55 + (v ? .1 : 0), a * tot(t, M.se), OR, .5); if (!v) lab(_('le verre', 'the glass'), 0, 2.9, a * vu(t, M.ve, M.se - .6), EAU, .52);
      }
      if (b > 0) {                                                                                  // potassium takes the place of sodium
        const X = v ? -.4 : 3.0; surface(X, seg(t, M.po - .4, M.so + 1.0), seg(t, M.ca - 1.0, M.ca), t, b); lab(_('verre', 'glass'), v ? -3.9 : -6.0, v ? 5.05 : 3.45, b, EAU, .56); lab(_('sel fondu', 'molten salt'), v ? 3.2 : 7.4, v ? 5.05 : 3.45, b * (v ? 1 - tot(t, M.ca) : 1), OR, .56); lab(_('surface serrée', 'tight surface'), v ? 2.2 : 1.2, v ? 5.05 : 3.45, b * tot(t, M.ca), ROUGE, .54);
      }
      if (c > 0) {                                                                                  // two ions of the same column
        const k = v ? .0165 : .0195, y = v ? 1.0 : .55, x = v ? 2.7 : 4.0, r1 = 102 * k, r2 = 138 * k, s = seg(t, b2, b2 + .7); Ma.taille(-x, y, r1, [2, 8], { t, z: '11+', al: c, te: .19, rn: .5 }); Ma.taille(x, y, r2, [2, 8, 8], { t, z: '19+', al: c, te: .19, rn: .5 }); D.big('Na⁺', -x, y - r2 - .85, .95, c, { w: 700 }); D.big('K⁺', x, y - r2 - .85, .95, c, { w: 700 });
        rond(x, y, L(r1, r1 + .001, s), ROSE, .07, c * tot(t, M.ta), 1); D.big('?', v ? 0 : 0, y + (v ? 3.3 : .1), (v ? 1.5 : 2.0) * pop(seg(t, M.ta - .1, M.ta + .4)) + .01, c * tot(t, M.ta), { c: ROSE, w: 750 });
      }
    },

    1(t) {
      const v = D.v, b1 = dbt(1, 1), a = sc(t, SC[1].t0, b1), c = sc(t, b1), M = { nu: at(1, 0, 'nuage'), bo: at(1, 0, 'bord'), di: at(1, 1, 'distance'), mo: at(1, 2, 'moitie'), ra: at(1, 2, 'rayon') };
      if (a > 0) { const u = v ? 2.9 : 2.75, y = v ? .3 : 0; nuage(0, y, u, t, a); noyau(0, y, .42, a, '17+'); const q = a * tot(t, M.bo - .2); [.62, .98, 1.32].forEach((f, i) => { rond(0, y, f * u, ROSE, .075, q * seg(t, M.bo - .2 + i * .22, M.bo + .1 + i * .22), 1); D.big('?', ...bord([0, y], f * u, PI * (.27 - i * .07)).map((e, j) => e + (j ? .22 : .34)), .7, q * seg(t, M.bo - .1 + i * .22, M.bo + .2 + i * .22), { c: ROSE, w: 750, note: false }); }); lab(_('nuage d’électrons', 'electron cloud'), v ? 0 : -7.2, v ? -5.0 : -2.6, a * tot(t, M.nu), VERT, .54); }
      if (c > 0) {                                                                                  // two bonded chlorine atoms
        const u = v ? 2.25 : 2.42, k = ez(seg(t, b1 + .05, b1 + 1.1)), y = v ? 1.2 : .5, d = L(v ? 8 : 13, 1.99 * u, k), A = [-d / 2, y], B = [d / 2, y]; nuage(...A, u, t, c, 330); nuage(...B, u, t + 9, c, 330); const m = c * tot(t, M.mo), r = c * tot(t, M.ra); for (const q of [A, B]) rond(...q, .995 * u, cB, .09, m); noyau(...A, .40, c, '17+'); noyau(...B, .40, c, '17+');
        const Y = y - 1.35 * u - (v ? .25 : .1), g = seg(t, M.di - .5, M.di + .3); for (const q of [A, B]) D.ligne([[q[0], y - .5], [q[0], Y - .2]], INK, .05, c * g, { tirets: 1 }); if (g > .01) cote(A[0], L(A[0], B[0], g), Y, c, INK, .07); lab('199 pm', 0, Y - .55, c * tot(t, M.di) * (1 - tot(t, M.mo) * .0), '#ffffff', .58);
        const yr = y + .02, e = seg(t, M.mo - .1, M.mo + .6); if (e > .01) { D.ligne([[A[0] + .4, yr], [L(A[0] + .4, 0, e), yr]], ROSE, .13, m); D.ligne([[0, yr - .3], [0, yr + .3]], ROSE, .1, m * seg(e, .9, 1)); }
        D.nom(_('rayon : 199 ÷ 2 ≈ 100 pm', 'radius: 199 ÷ 2 ≈ 100 pm'), 0, v ? 4.95 : 3.68, [-.5 * u, yr + .08], { al: r, bg: ROSE_, size: v ? .5 : .56 });
      }
    },

    2(t) {
      const v = D.v, al = sc(t, SC[2].t0), M = { l: at(2, 0, 'li'), n: at(2, 0, 'na'), k: at(2, 0, 'k'), ni: at(2, 1, 'niveau'), it: at(2, 2, 'internes'), ec: at(2, 2, 'ecran'), au: at(2, 3, 'augmente') }, b1 = dbt(2, 1), b2 = dbt(2, 2), b3 = dbt(2, 3);
      const k = v ? .0094 : .0126, C = v ? [[-1.1, 3.9], [-1.1, 1.0], [-1.1, -2.65]] : [[-5.6, .95], [-.25, .95], [6.0, .95]], T = v ? [[-4.35, 3.9], [-4.35, 2.62], [-4.35, 1.34]] : [[-9.35, 2.6], [-9.35, 1.2], [-9.35, -.2]], w = v ? 1.2 : 1.32, m3 = [M.l, M.n, M.k], ec = al * vu(t, M.it - .3, b3 + .2);
      GRP.forEach(([s, z], i) => {
        const a = al * tot(t, m3[i]), c = C[i], r = Ma.rayon(s) * k, N = Ma.niveaux(z); Ma.carreau(z, ...T[i], w, al * (.35 + .65 * tot(t, m3[i])), { nom: false }); if (t < b1) D.cadreDe(...T[i], w + .06, w * 1.06 + .06, a * vu(t, m3[i], i < 2 ? m3[i + 1] : b1)); if (a < .01) return;
        const gn = seg(t, M.ni - .2 + i * .25, M.ni + .2 + i * .25), S = Ma.taille(...c, r, N, { t, z: z + '+', al: a, te: v ? .145 : .165, rn: v ? .34 : .40, valence: '#ffd35c', kv: .85 * gn, ecran: vu(t, M.it - .3, b3 + .2) }), p = S[S.length - 1]; if (gn > .01) D.ligne([c, p], ROSE, .06, a * gn * vu(t, b1, b2 + .1), { tirets: 1 });
        if (ec > .01) { inte(p, c, ec * a, L(.75, .42, i / 2), .10); const e = a * tot(t, M.it + .3) * vu(t, M.it, b3 + .2); exte(p, c, e, .45 + i * .24, .13); }
        const xl = v ? 3.25 : c[0], yl = v ? c[1] : -2.3, n = _(N.length + ' niveaux', N.length + ' levels'); lab(n, xl, yl + (v ? .45 : 0), a * seg(t, M.ni + i * .25, M.ni + .3 + i * .25) * (v ? 1 : vu(t, b1, b3 + .2)), OR, .5); lab(pm(s), xl, yl - (v ? .45 : .1), a * tot(t, M.au - .5 + i * .15), '#ffffff', v ? .5 : .56);
        if (t > b3 - .3) { const q = a * seg(t, b3 + .1, b3 + .6); D.ligne([bord(c, v ? .34 : .40, 0), bord(c, r, 0)], ROSE, .10, q); }
      });
      const e3 = al * tot(t, M.au); lab(_('effet d’écran', 'shielding'), v ? 0 : 2.6, v ? -5.15 : 3.5, al * vu(t, M.ec, b3 + .2), MAUVE, .56); if (!v) D.arrow(-7.0, -3.5, 8.4, -3.5, e3, ROSE, .12); lab(_('le rayon augmente', 'the radius increases'), v ? 0 : -.25, v ? -5.15 : -3.5, e3, ROSE_, .54);
    },

    3(t) {
      const v = D.v, al = sc(t, SC[3].t0), M = { f: at(3, 0, 'fluor'), m: at(3, 0, 'meme'), p: at(3, 1, 'proton'), fo: at(3, 1, 'fort'), di: at(3, 2, 'diminue') }, b0 = SC[3].t0, b1 = dbt(3, 1), b2 = dbt(3, 2), k = v ? .0094 : .0103, R = 128 * k, gr = ez(seg(t, b2 + .1, M.di + .4));
      const C = v ? [[-3.95, 2.35], [-1.3, 2.35], [1.35, 2.35], [4.0, 2.35], [-2.9, -2.45], [0, -2.45], [2.9, -2.45]] : PER.map((q, i) => [(i - 3) * 2.86, .55]);
      PER.forEach(([s, z], i) => {
        const a = al * seg(t, b0 + i * (M.f - b0 - .2) / 7, b0 + .35 + i * (M.f - b0 - .2) / 7), c = C[i], r = L(R, Ma.rayon(s) * k, gr); if (a < .01) return; const pr = seg(t, M.p - .3 + i * .16, M.p + .1 + i * .16), fo = seg(t, M.fo - .5, M.fo + .2) * (1 - seg(t, b2, b2 + .3) * .0);
        if (gr > .01) rond(...c, R, ANN, .055, a * gr * .9, 1); D.pic('halo', ...c, (.9 + .16 * i) * pr + .01, a * pr * .9); const S = Ma.taille(...c, r, Ma.niveaux(z), { t: t * .8, z: z + '+', al: a, te: .125, rn: v ? .25 : .27, valence: '#ffd35c', kv: .8 * vu(t, M.m - .3, b1 + .3) }), n = S.length;
        if (fo > .01) for (let e = 2; e < n; e += n > 6 ? 2 : 1) inte(S[e], c, a * fo * vu(t, M.fo - .5, M.di + .8), Math.min(r * .34, .12 + .055 * i), .075);
        D.big(s, c[0], c[1] + R + (v ? .58 : .50), .62, a, { w: 700 }); if (!v) for (let e = 0; e < z; e++) D.ball(Ma.P, c[0] + (e % 3 - 1) * .40, c[1] - R - .46 - Math.floor(e / 3) * .40, .165, a * pr * cl(pr * 3 - e * .2), '+', { tc: '#fff', ts: 1.35 }); lab(pm(s), c[0], c[1] - R - (v ? .55 : 1.80), a * seg(t, M.di - .4 + i * .08, M.di + i * .08), '#ffffff', v ? .42 : .46);
      });
      const n = _('même niveau : 2 niveaux partout', 'same level: 2 levels everywhere'); lab(n, 0, v ? 5.1 : 3.55, al * vu(t, M.m, b1 + .3), OR, .52); lab(_('un proton de plus à chaque case', 'one more proton in each square'), 0, v ? 5.1 : 3.55, al * vu(t, M.p, b2), ROUGE, .52); lab(_('le rayon diminue', 'the radius decreases'), 0, v ? 5.1 : 3.55, al * tot(t, M.di), ROSE_, .54); D.arrow(v ? -4.6 : -8.6, v ? -5.15 : -3.55, v ? 4.6 : 8.6, v ? -5.15 : -3.55, al * tot(t, M.di), ROSE, .12);
    },

    4(t) {
      const v = D.v, b2 = dbt(4, 2), a = sc(t, SC[4].t0, b2), c = sc(t, b2), M = { g: at(4, 0, 'graphique'), so: at(4, 1, 'sommet'), re: at(4, 1, 'redescend'), ba: at(4, 2, 'bas'), ha: at(4, 2, 'haut') }, b1 = dbt(4, 1);
      if (a > 0) {
        const G = D.graphe({ x: v ? .55 : .45, y: v ? .55 : .45, w: v ? 8.7 : 17.6, h: v ? 7.6 : 6.2, xmin: 0, xmax: 54, ymin: 0, ymax: 240, xs: v ? [0, 10, 20, 30, 40, 50] : [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50], ys: [0, 50, 100, 150, 200], xt: _('Numéro atomique', 'Atomic number'), yt: _('Rayon (pm)', 'Radius (pm)'), size: v ? .38 : .42 }); G.axes(a);
        const n = seg(t, SC[4].t0 + .3, b1 - .2) * LISTE.length, P = LISTE.map(z => G.P(z, RAYON_COV[z])); if (n > 1) D.ligne([...P.slice(0, Math.floor(n)), n < P.length ? mix(P[Math.floor(n) - 1], P[Math.floor(n)] || P[Math.floor(n) - 1], n % 1) : P[P.length - 1]], '#aab3c8', .06, a); P.forEach((p, i) => { if (i < n) D.ball(CP[rang(LISTE[i])], ...p, v ? .13 : .17, a * cl(n - i)); });
        [[3, 'Li'], [11, 'Na'], [19, 'K'], [37, 'Rb']].forEach(([z, s], i) => { const p = G.P(z, RAYON_COV[z]), q = a * seg(t, M.so - .3 + i * .15, M.so + i * .15); D.pic('halo', ...p, 1.5, q); D.big(s, p[0], p[1] + .48, .58, q, { w: 750, c: cR }); });
        const r = a * tot(t, M.re); [[3, 9, 'F'], [11, 17, 'Cl'], [19, 35, 'Br'], [37, 53, 'I']].forEach(([z0, z1, s], i) => { const p = G.P(z0, RAYON_COV[z0]), q = G.P(z1, RAYON_COV[z1]), dx = v ? .30 : .55, dy = v ? .25 : .35; if (i > (v ? 0 : -1)) D.arrow(p[0] + dx, p[1] + dy * .3, L(p[0], q[0], .82) + dx * .5, L(p[1], q[1], .62) + dy, r, ROSE, .1); D.big(s, q[0] + (v ? .02 : .05), q[1] - .46, .5, r, { w: 700 }); });
      }
      if (c > 0) {
        const q = v ? .58 : .98, y = v ? 1.2 : .25, GP = [1, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 19, 20, 31, 32, 33, 34, 35, 37, 38, 49, 50, 51, 52, 53], P = St.tableau(0, y, q, { f: false, texte: false, al: c, couleur: z => (z > 54 ? '#f3f5fa' : NOB.includes(z) ? '#f3f5fa' : '#e6ebf6'), cache: z => (z > 54 ? .55 : 1) });
        LISTE.forEach(z => { const p = P(z), g = GP.includes(z), r = RAYON_COV[z] / 220 * q * .48; D.ball(CP[rang(z)], ...p, r, c * (g ? 1 : .55) * seg(t, b2 + .1 + z * .012, b2 + .4 + z * .012)); }); { const e = c * seg(t, M.ba - .8, M.ba); if (v) D.arrow(1.5, 2.95, -3.5, 2.0, e, ROSE, .12); else D.arrow(3.0, 2.95, -5.9, 1.35, e, ROSE, .13); } const b = P(37), h = P(9); D.pic('halo', ...b, q * 3.2, c * tot(t, M.ba) * .9); D.pic('halo', ...h, q * 3.2, c * tot(t, M.ha) * .9); D.nom(_('les plus gros', 'the largest'), v ? -2.7 : -5.3, v ? -3.4 : -3.5, [b[0] + .1, b[1] - q * .55], { al: c * tot(t, M.ba), bg: ROSE_, size: .54 }); D.nom(_('les plus petits', 'the smallest'), v ? 1.6 : 4.6, v ? 4.6 : 3.6, [h[0] - .05, h[1] + q * .3], { al: c * tot(t, M.ha), bg: ROSE_, size: .54 });
      }
    },

    5(t) {
      const v = D.v, al = sc(t, SC[5].t0), M = { ni: at(5, 0, 'niveau'), vi: at(5, 0, 'vide'), pr: at(5, 1, 'protons'), dx: at(5, 1, 'dix'), ra: at(5, 2, 'rayon'), ca: at(5, 2, 'cation') }, b0 = SC[5].t0, b1 = dbt(5, 1), b2 = dbt(5, 2), k = v ? .0135 : .0178, c = v ? [0, 2.15] : [-4.6, .25], R0 = 166 * k, R1 = 102 * k;
      const part = ez(seg(t, b0 + .7, M.ni - .1)), g = ez(seg(t, M.pr - .2, M.ra)), r = L(R0, R1 / .61 * .61, 1), rin = L(R0 * .61, R1, g), vide = tot(t, M.vi), q = 1 - seg(t, b1 + .1, M.pr + .4);
      D.ball_(c, R0, '#dfe6fb', al * .8 * (1 - g * .75)); rond(...c, R0, vide > .5 ? ANN : ANN, .055, al, vide > .5 ? 1 : undefined); const S = Ma.taille(...c, rin, [2, 8], { t, z: '11+', al, te: .18, rn: .46, f: [.44, 1], fond: '#dfe6fb' }), w = PI / 2 + .3 * t, e0 = bord(c, R0, PI * .22), e1 = v ? [6.4, 6.4] : [2.6, 5.4]; elec(mix(e0, e1, part), al * (1 - seg(part, .85, 1)), .2); if (part < .02) D.ring(...e0, .32, al * (1 - part * 50), ROSE, .07);
      if (part < .6) D.arrow(e0[0] + .3, e0[1] + .25, e0[0] + 1.25, e0[1] + 1.1, al * seg(t, b0 + .1, b0 + .5) * (1 - seg(part, .1, .6)), ROSE, .11);
      const fl = al * vu(t, M.pr, M.ra + .6); for (let i = 2; i < S.length; i++) inte(S[i], c, fl, Math.min(.6, rin * .30), .10); D.nom(_('niveau vide', 'empty level'), v ? 3.4 : c[0], v ? 5.1 : 3.72, bord(c, R0, v ? PI * .28 : PI * .5), { al: al * vu(t, M.vi, b2 + .1), bg: GRIS, size: .5 });
      const X = v ? 0 : 4.9, Y = v ? -1.0 : 2.2, z = v ? .43 : .52, n = L(11, 10, part), rangee = (y, N, f, s) => { for (let i = 0; i < 11; i++) { const a = cl(N - i); f([X + (i - 5) * z * (v ? 1.75 : 1.62), y], a); } lab(s, X, y - (v ? .68 : .82), al, '#ffffff', v ? .48 : .52); };
      rangee(Y, 11, (p, a) => D.ball(Ma.P, ...p, z * .62, al * a, '+', { tc: '#fff', ts: 1.35 }), _('11 protons', '11 protons')); rangee(Y - (v ? 1.65 : 2.15), n, (p, a) => { if (a < 1) rond(...p, z * .5, ANN, .05, al * (1 - a), 1); D.ball('E', ...p, z * .55, al * a, '−', { ts: 1.6 }); }, part > .5 ? _('10 électrons', '10 electrons') : _('11 électrons', '11 electrons'));
      const m = al * tot(t, M.ra); D.ligne([bord(c, .46, 0), bord(c, rin, 0)], ROSE, .11, m); D.big('166 → 102 pm', X, v ? -4.2 : -1.95, v ? .74 : .82, m, { w: 750, c: ROSE }); lab(_('cation Na⁺', 'Na⁺ cation'), X, v ? -5.15 : -3.2, al * tot(t, M.ca), BLEU, v ? .5 : .56);
    },

    6(t) {
      const v = D.v, al = sc(t, SC[6].t0), M = { ga: at(6, 0, 'gagne'), pr: at(6, 0, 'protons'), re: at(6, 1, 'repoussent'), go: at(6, 1, 'gonfle'), ra: at(6, 2, 'rayon'), an: at(6, 2, 'anion') }, b0 = SC[6].t0, b1 = dbt(6, 1), k = v ? .0125 : .0172, c = v ? [0, 2.5] : [-4.6, .15], R0 = 102 * k, R1 = 181 * k;
      const e = ez(seg(t, M.ga - .9, M.ga + .4)), g = ez(seg(t, M.go - .5, M.go + .8)), r = L(R0, R1, g); rond(...c, R1, ANN, .05, al * .0); const S = Ma.taille(...c, r, [2, 8, 7 + e], { t, z: '17+', al, te: L(.155, .18, g), rn: .42, f: [.30, .60, 1], de: v ? [-3.5, 2.5] : [-4.5, 2.6], v: .22 }); if (g > .01) rond(...c, R0, ANN, .055, al * g, 1);
      if (e > .01 && e < .99) D.pic('halo', S[S.length - 1][0], S[S.length - 1][1], 1.3, al * .8); const f = al * vu(t, M.re - .3, M.go + 1.2); if (f > .01) { const V = S.slice(10); V.forEach(p => exte(p, c, f, .42, .10)); }
      const X = v ? 0 : 5.1, Y = v ? -1.0 : 2.2, z = v ? .285 : .335, rangee = (y, N, f_, s) => { for (let i = 0; i < 18; i++) f_([X + (i - 8.5) * z * (v ? 1.98 : 1.72), y], cl(N - i), i); lab(s, X, y - (v ? .60 : .74), al, '#ffffff', v ? .48 : .52); };
      rangee(Y, 17, (p, a) => D.ball(Ma.P, ...p, z * .72, al * a, '+', { tc: '#fff', ts: 1.35 }), _('17 protons', '17 protons')); rangee(Y - (v ? 1.45 : 1.95), 17 + e, (p, a, i) => D.ball('E', ...p, z * .66, al * a, '−', { ts: 1.6 }), e > .5 ? _('18 électrons', '18 electrons') : _('17 électrons', '17 electrons'));
      const m = al * tot(t, M.ra); D.ligne([bord(c, .42, 0), bord(c, r, 0)], ROSE, .11, m); D.big('102 → 181 pm', X, v ? -4.0 : -1.8, v ? .74 : .82, m, { w: 750, c: ROSE }); lab(_('anion Cl⁻', 'Cl⁻ anion'), X, v ? -5.05 : -3.05, al * tot(t, M.an), ROUGE, v ? .5 : .56);
    },

    7(t) {
      const v = D.v, al = sc(t, SC[7].t0), M = { dx: at(7, 0, 'dix'), pr: at(7, 1, 'protons'), h: at(7, 1, 'huit'), tr: at(7, 1, 'treize'), pe: at(7, 2, 'petit') }, b0 = SC[7].t0, k = v ? .0121 : .0134, R = 140 * k, C = v ? [[-2.5, 2.8], [2.5, 2.8], [-3.6, -1.95], [0, -1.95], [3.6, -1.95]] : [-8.2, -4.1, 0, 4.1, 8.2].map(x => [x, .6]);
      DIX.forEach(([s, z], i) => {
        const a = al * seg(t, b0 + i * .22, b0 + .4 + i * .22), c = C[i], m = L(M.h, M.tr, i / 4), g = ez(seg(t, m - .15, m + .55)), r = L(R, Ma.rayon(s) * k, g), n = seg(t, m - .25, m + .1); if (a < .01) return; if (i && g > .01) rond(...c, L(R, Ma.rayon(s) * k, .0), ANN, .05, a * g * .55, 1); D.pic('halo', ...c, 1.7, a * bump(t, m - .2, m + 1.0));
        if (i === 4) D.pic('halo', ...c, 2.8, al * tot(t, M.pe) * .9); Ma.taille(...c, r, [2, 8], { t, z: n > .5 ? z + '+' : '?', al: a, te: v ? .15 : .17, rn: v ? .36 : .42, f: [L(.38, .46, i / 4), 1], fond: i < 2 ? '#fbdfe0' : '#dce6ff' }); const q = a * seg(t, dbt(7, 2) + i * .12, dbt(7, 2) + .4 + i * .12); D.big(s, c[0] - (v ? .85 * q : 0), c[1] - R - .60, v ? .66 : .82, a, { w: 700, c: i < 2 ? cR : cU }); lab(pm(s), c[0] + (v ? .75 : 0), c[1] - R - (v ? .60 : 1.45), q, '#ffffff', v ? .42 : .5);
      });
      lab(_('10 électrons pour chacun', '10 electrons for each one'), 0, v ? 5.2 : 3.5, al * vu(t, M.dx, dbt(7, 1) + .2), OR, .54); lab(_('8, 9, 11, 12, 13 protons', '8, 9, 11, 12, 13 protons'), 0, v ? 5.2 : 3.5, al * vu(t, M.pr, dbt(7, 2) + .1), ROUGE, .54); const p = al * tot(t, M.pe), A = C[4]; if (v) lab(_('le plus petit', 'the smallest'), 3.4, -5.25, p, ROSE_, .5); else D.nom(_('le plus petit', 'the smallest'), 8.0, 3.45, [A[0], A[1] + 54 * k + .1], { al: p, bg: ROSE_, size: .54 });
    },

    bilan(t) {
      const v = D.v, al = sc(t, SC.bilan.t0), b1 = dbt('bilan', 1), M = { n: at('bilan', 0, 'niveaux'), g: at('bilan', 0, 'gros'), p: at('bilan', 1, 'protons'), s: at('bilan', 1, 'serrent') }, k = v ? .0098 : .0128, A = v ? [[-2.9, 3.0], [1.6, 3.0]] : [[-8.5, .75], [-3.95, .75]], B = v ? [[-2.3, -2.35], [2.3, -2.35]] : [[3.0, .75], [7.6, .75]], y0 = v ? 0 : -2.05, q = al * seg(t, b1, b1 + .5);
      [['Li', 3], ['Na', 11]].forEach(([s, z], i) => { const r = Ma.rayon(s) * k; Ma.taille(...A[i], r, Ma.niveaux(z), { t, z: z + '+', al, te: .16, rn: v ? .34 : .4, valence: '#ffd35c', kv: .85 * tot(t, M.n) }); D.big(s, A[i][0] - (v ? r + .5 : 0), A[i][1] - (v ? -r * .8 : 166 * k + .6), .72, al, { w: 700 }); });
      [['Na', 11], ['Cl', 17]].forEach(([s, z], i) => { const r = Ma.rayon(s) * k, S = Ma.taille(...B[i], r, Ma.niveaux(z), { t: t + 3, z: z + '+', al: q, te: .16, rn: v ? .34 : .4 }); const f = q * tot(t, M.s); for (let e = 10; e < S.length; e += 2) inte(S[e], B[i], f, i ? .32 : .3, .09); D.pic('halo', ...B[i], 1.4, q * bump(t, M.p - .2, M.p + 1.1)); D.big(s, B[i][0] - (v ? r + .5 : 0), B[i][1] - (v ? -r * .8 : 166 * k + .6), .72, q, { w: 700 }); });
      lab(_('un niveau de plus : plus gros', 'one more level: larger'), v ? 0 : -6.0, v ? .45 : -3.35, al * tot(t, M.g), OR, v ? .5 : .54); lab(_('plus de protons : plus petit', 'more protons: smaller'), v ? 0 : 5.4, v ? -4.95 : -3.35, al * tot(t, M.s), ROUGE, v ? .5 : .54); if (!v) D.ligne([[-.4, -3], [-.4, 3]], '#c9cfdd', .05, al);
    }
  };
}
