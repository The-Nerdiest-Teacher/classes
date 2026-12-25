/* The drawings of the lesson on the light reactions */
charger({ ...IMG_THYLACOIDE, coureur: 'glycolyse/coureur.webp', mito: 'chaine/mito.webp' });
const NADP = ['NADP⁺', 'NADPH'];

function creerFilm({ at, SC, _, LG }) {
  const P = (large, haut) => D.v ? haut : large, b0 = (s, i) => SC[s].beats[i].t0;
  /* the H⁺ that wait in the lumen: n of them between x0 and x1, y0 and y1. n can be a number with decimals */
  const lumen = (t, n, x0, x1, y0, y1, al = 1, z = 1) => { for (let i = 0; i < Math.ceil(n); i++) D.proton(L(x0, x1, hasard(i * 3 + 1)) + .12 * Math.sin(t * 1.3 + i * 2), L(y0, y1, hasard(i * 7 + 2)) + .12 * Math.sin(t * 1.7 + i), al * cl(n - i), z); };
  const lieux = (al, ys, yl, x = 0, o = {}) => { D.pill('stroma', x, ys, { al, size: .42, bg: '#e4f5dc', w: 700, ...o }); D.pill('lumen', x, yl, { al, size: .42, bg: '#ffd9ea', w: 700, ...o }); };
  const COUL = [430, 465, 495, 530, 580, 610, 660];

  return {
    0(t) {
      const o = at(0, 0, 'o2'), e = at(0, 0, 'eau'), c = at(0, 1, 'casse'), l = at(0, 1, 'lumiere'), f = at(0, 2, 'comment'), j = seg(t, e - .7, e + .5), k = seg(t, l + .1, l + 1.3), z = P(1.25, 1.15), X = P(0, 0), Y = P(-.2, -.4), fin = seg(t, f - .7, f + .3);
      D.feuille(P(0, 0), P(-.9, -1.5), L(P(15, 10.6), P(17, 11.6), fin), show(t, c - .9) * L(.42, 1, fin), .06); const al = (1 - fin) * show(t, o - .9); D.pic('soleil', P(-9, -3.6), P(2.5, 4.0), 3, show(t, c - .3));
      for (let i = 0; i < 3; i++) { const u = lin(t, l - 1.0 + i * .28, l + .1 + i * .28); if (u > 0 && u < 1) D.photon(L(P(-7.4, -2.6), X - .9, u), L(P(2.0, 3.0), Y + .4, u) + (i - 1) * .4, Math.atan2(Y + .4 - P(2.0, 3.0), X - .9 - P(-7.4, -2.6)), 1, 1.1); }
      /* two O that belong to two molecules of water, then to one of O₂ */
      if (al > .01) D.groupe(al, () => { const d = L(.46, P(2.6, 2.3), j * (1 - k)), h = j * (1 - k), y = Y + k * .6; if (h < .05) for (const s of [0]) D.bond([X - d * z, y], [X + d * z, y], 2, 1, .2 * z); for (const s of [-1, 1]) { const x = X + s * d * z, q = j * (1 + k * 3.2); for (const r of [-1, 1]) { const p = [x + r * .58 * z * L(1, 2.4, k), Y - .42 * z - k * 1.9], a = j * (1 - .0 * k); if (a > .02) { if (h > .5) D.bond([x, y], p, 1, a, .2 * z); D.ball('H', ...p, .30 * z, a, 'H'); } } D.shade(x, y, .5 * z, .8); D.ball('O', x, y, .52 * z, 1, 'O'); } });
      D.pill('O₂', X, Y + P(1.6, 1.7), { al: show(t, o, e - .6) * (1 - j), size: .52, bg: '#ffd9d5', w: 750 }); D.pill(_('2 molécules d’eau', '2 water molecules'), X, Y + P(1.6, 1.7), { al: show(t, e, l + .2), size: .48, bg: '#c6e6f5', w: 700 }); D.pill('O₂', X, Y + 2.3, { al: show(t, l + 1.1) * (1 - fin), size: .52, bg: '#ffd9d5', w: 750 });
    },
    1(t) {
      const c = at(1, 0, 'chloro'), p = at(1, 1, 'pile'), th = at(1, 1, 'thyla'), st = at(1, 1, 'stroma'), m = at(1, 2, 'membrane'), lu = at(1, 2, 'lumen'), a = 1 - seg(t, b0(1, 1) - .5, b0(1, 1) + .3), z1 = seg(t, m - 1.3, m - .1);
      if (a > .01) D.groupe(a, () => { const F = P([-6.4, .6], [-1.6, 3.4]), Q = P([4.6, 0], [.4, -1.6]), R = P(3.7, 3.7); D.feuille(...F, P(9, 7.4), 1, .1); D.loupe([F[0] + .6, F[1] - .2], ...Q, R, show(t, .7), () => {
        D.plaque(0, 0, 6.6, 6.0, '#8cc46a', 1, .9); D.plaque(0, 0, 6.0, 5.4, '#eef7df', 1, .7); D.plaque(.3, .1, 3.0, 2.5, '#cfe9f4', 1, .8); D.ball(VIOLET, -1.9, 1.6, .62, 1); [[-2.1, -.2, .9], [-1.9, -1.8, .5], [-.2, -2.0, .1], [1.6, -1.9, -.4], [2.25, -.5, 1.4], [2.1, 1.3, 1.9], [.4, 2.05, .1]].forEach(([x, y, r], i) => { D.shade(x, y, .5, .5); D.pic('chloro', x + .06 * Math.sin(t + i), y, 1.55, show(t, .9 + i * .1), r); }); });
        D.pill(_('chloroplastes', 'chloroplasts'), Q[0], Q[1] - P(3.6, 3.5), { al: show(t, c), size: .46, bg: '#dff3d2', w: 700 }); });
      const b = (1 - a) * (1 - seg(z1, .45, .95)), W = P(12.6, 10.6), y0 = P(0, .6);
      if (b > .01) D.groupe(b, () => { const k = 1 + 3.2 * z1; D.camera(0, 0, 1, () => { const X = -.098 * W * (k - 1), Y = y0 - .119 * W * (k - 1) * z1; D.shade(X, Y - .6, W * .3 * k, .4); D.pic('chloro', X, Y, W * k); if (z1 < .05) { const q = (u, v) => [u * W, y0 + v * W]; D.nom(_('pile de thylacoïdes', 'stack of thylakoids'), P(-8.6, -3.0), P(2.9, 4.6), q(-.225, .12), { al: show(t, p + .2), size: .42 }); D.nom(_('thylacoïde', 'thylakoid'), P(8.4, 2.9), P(3.1, 4.6), q(.13, .119), { al: show(t, th), size: .44, bg: '#bfe6b0' }); D.nom('stroma', P(8.8, 2.0), P(-3.1, -4.2), q(.20, -.12), { al: show(t, st), size: .44 }); } }); });
      if (z1 > .4) D.groupe(seg(z1, .5, 1), () => D.camera(0, 0, L(.55, 1.45, seg(z1, .4, 1)), () => D.thylacoide(t, { vu: {} })));
      const f = show(t, m - .1); D.pill(_('stroma (le liquide autour)', 'stroma (the fluid around)'), 0, P(2.9, 3.4), { al: show(t, m + .6), size: .46, bg: '#e4f5dc', w: 700 }); D.pill(_('lumen (l’intérieur du sac)', 'lumen (the inside of the sac)'), 0, P(-2.9, -3.4), { al: show(t, lu - .3), size: .46, bg: '#ffd9ea', w: 700 }); D.pill(_('membrane du thylacoïde', 'thylakoid membrane'), 0, 0, { al: f * (1 - 0), size: .44 });
    },
    2(t) {
      const c = at(2, 0, 'couleurs'), b = at(2, 1, 'bleu'), r = at(2, 1, 'rouge'), v = at(2, 1, 'vert'), re = at(2, 2, 'reste'), au = at(2, 3, 'automne'), F = P([-6.4, -1.9], [-1.4, .55]), G = D.graphe({ x: P(5.6, .3), y: P(.45, -3.05), w: P(10.4, 9.6), h: P(4.6, 3.0), xmin: 400, xmax: 700, ymax: 1.12, xs: [400, 500, 600, 700], xt: _('Longueur d’onde (nm)', 'Wavelength (nm)'), yt: _('Lumière absorbée', 'Light absorbed'), size: P(.36, .34) }), gone = seg(t, au - .4, au + 2.2);
      D.feuille(...F, P(9.4, 7.2), 1, .04, { c: melange('#4fae3d', '#e8931c', gone) });
      /* the waves: blue and red go into the leaf, green bounces off to the eye */
      const E = P([-1.6, 2.6], [4.0, 3.9]), H = P([-11.2, 4.0], [-5.2, 5.4]); D.oeil(...E, P(1, .9), show(t, v - .8));
      COUL.forEach((n, i) => { const T0 = c - .5 + i * .16, al = show(t, T0), k = (i - 3) * P(.95, .72), A = [H[0] + k * .55 + P(2.2, 1.9), H[1]], B = [F[0] + k * .8, F[1] + P(.75, .6)], C = couleurLumiere(n), vert = n >= 495 && n <= 580, cible = n < 480 ? b : n > 600 ? r : v, dim = t > b - .3 ? L(1, .35, seg(t, b - .3, b)) : 1, on = show(t, cible), O = al * (t < b - .3 ? 1 : Math.max(dim, on)) * (1 - gone * .0); const f = mod(t * .55 + i * .13, 1);
        for (let q = 0; q < 2; q++) { const u = mod(f + q / 2, 1), p = mix(A, B, u), a = O * Math.min(1, u * 6, (1 - u) * 6); const d = Math.atan2(B[1] - A[1], B[0] - A[0]); D.onde(p[0] - Math.cos(d) * 1.1, p[1] - Math.sin(d) * 1.1, p[0], p[1], .13, 2, a, C, .10, true); if (gone > .5 ? n > 560 : vert && n > 495) { const g = mix(B, [E[0] - P(1.1, 1.0), E[1] - .2], u), w = Math.atan2(E[1] - B[1], E[0] - B[0]); D.onde(g[0] - Math.cos(w) * 1.1, g[1] - Math.sin(w) * 1.1, ...g, .13, 2, show(t, v) * Math.min(1, u * 6, (1 - u) * 6), C, .10, true); } } });
      /* the graph */
      const g = show(t, b - 1.3); if (g > .01) { D.groupe(g, () => { for (let i = 0; i < 60; i++) { const [x0, y0] = G.P(400 + i * 5, 0), [x1] = G.P(405 + i * 5, 0); D.plaque((x0 + x1) / 2, y0 + .17, x1 - x0 + .03, .30, couleurLumiere(402 + i * 5), 1, 0); } G.axes(1); }); const S = n => (SPECTRES.a(n) + .8 * SPECTRES.b(n)) / 1.2 * (1 - .93 * gone); G.trace(S, '#1c7a34', L(400, 700, lin(t, b - .7, v + .2)), g, { w: .13, aire: 1 }); D.pill(_('chlorophylles', 'chlorophylls'), ...(q => [q[0] + P(0, 0), q[1]])(G.P(P(560, 560), .62)), { al: show(t, b) * (1 - gone), size: .42, bg: '#dff3d2', w: 700 }); G.trace(n => SPECTRES.car(n) * .92 + .0, '#e87a10', L(400, 700, lin(t, re - .8, re + .8)), show(t, re - .8), { w: .11, aire: 1 }); const q = G.P(P(505, 520), .98); D.pill(_('caroténoïdes', 'carotenoids'), q[0] + P(1.1, 1.1), q[1], { al: show(t, re), size: .42, bg: '#ffe0bd', w: 700 }); }
    },
    3(t) {
      const ph = at(3, 1, 'photon'), sa = at(3, 1, 'saute'), ce = at(3, 1, 'centre'), e = at(3, 2, 'electron'), q = at(3, 2, 'quitte'), po = at(3, 3, 'portee'), z = P(1.85, 1.72), C = [TH.ps2 + P(.9, .3), P(.15, .1)];
      D.camera(...C, z, () => {
        D.thylacoide(t, { vu: { ps2: 1 } }); const A = [...TH.ant2, TH.c2], B = A.map(([x, y]) => [2 * TH.ps2 - x, y]), arrive = (a, from, to) => { const u = lin(t, a, a + .9); if (u > 0 && u < 1) D.photon(L(from[0], to[0], u), L(from[1], to[1], u), Math.atan2(to[1] - from[1], to[0] - from[0]), Math.min(1, u * 5), .75); };
        arrive(ph - .7, [TH.ps2 - 3, 2.6], TH.ant2[0]); D.saut(A, lin(t, ph + .2, Math.max(ce, ph + 1.4)), 1, .62); arrive(e - 1.5, [TH.ps2 + 3, 2.6], B[0]); D.saut(B, lin(t, e - .6, e + .3), 1, .62);
        const k = seg(t, q - .1, q + 1.3), p = surRoute([TH.c2, [TH.ps2 + .8, .55], [TH.ps2 + 1.7, .5], [TH.ps2 + 3.0, .5]], k); if (t > ce - .2) { D.pic('halo', ...p, L(1.0, 2.0, seg(t, ce, e)) * (1 + .08 * Math.sin(t * 6)), 1); D.electron(...p, show(t, ce - .1), .95); } if (k > .1) D.place(TH.c2[0], TH.c2[1] + .0, .16, seg(k, .1, .4));
      });
      const X = P(0, 0); D.pill(_('photosystème II', 'photosystem II'), P(-1.7, -.5), P(-3.75, -4.3), { al: show(t, .5) * (1 - 0), size: .46, bg: '#cfeed6', w: 750 }); D.nom(_('pigments', 'pigments'), P(-8.6, -3.6), P(1.4, 4.4), ((a) => [(a[0] - C[0]) * z, (a[1] - C[1]) * z])(TH.ant2[1]), { al: show(t, b0(3, 0) + 2.2, ph - .9), size: .42 }); D.pill(_('énergie de la lumière', 'energy of light'), P(4.6, 2.4), P(2.6, 3.0), { al: show(t, po), size: .46, bg: '#ffe7ad', w: 750 });
    },
    4(t) {
      const re = at(4, 0, 'reprend'), e = at(4, 0, 'eau'), q = at(4, 1, 'quatre'), p = at(4, 1, 'protons'), o = at(4, 1, 'o2'), so = at(4, 2, 'sort'), rs = at(4, 2, 'respires'), fin = seg(t, so - .9, so), z = P(1.7, 1.6), C = [TH.ps2, -1.25];
      if (fin < .99) D.groupe(1 - fin, () => { D.camera(...C, z, () => {
        D.thylacoide(t, { vu: { ps2: 1 }, acide: seg(t, p, p + 1) * .4 }); const S = TH.site, k = [0, 1].map(i => seg(t, e - .6 + i * .5, e + .5 + i * .5)), c = seg(t, q - 1.0, q - .1), po = seg(t, o - .3, o + 1.1), Q = [[-1, 0], [1, 0]];
        /* the electrons climb to the centre, then leave for the carriers */
        for (let i = 0; i < 4; i++) { const u = lin(t, q - .7 + i * .55, q + 1.1 + i * .55); if (u > 0 && u < 1) D.electron(...surRoute([S, TH.c2, [TH.ps2 + 1.7, .5], [TH.ps2 + 4, .5]], u), Math.min(1, u * 9), .8); } if (t < q + .1) D.place(...TH.c2, .17, 1 - seg(t, q - .3, q)); else { const libre = mod((t - q) / .55, 1); }
        [0, 1].forEach(i => { const s = i ? 1 : -1, dep = [TH.ps2 + s * P(3.2, 2.4), -3.0], w = mix(mix(dep, [S[0] + s * .33, S[1] - .0], k[i]), [S[0] + s * .20 + po * P(3.3, 2.3), S[1] - po * P(1.0, 1.75)], po), a = show(t, e - .7 + i * .4); if (!i && c > .6) D.bond([w[0], w[1]], [w[0] + .40, w[1]], 2, 1, .13);
          for (const r of [-1, 1]) { const rep = [S[0] + s * P(1.5, 1.35) + r * P(.55, .5), S[1] - P(1.35, 1.25) + .2 * r * s], h = mix([w[0] + r * .25, w[1] - .20], rep, c); if (c < .5) D.bond(w, h, 1, a, .10); if (c < .5) D.ball('H', ...h, .16, a, 'H'); else D.proton(...h, a, .8); } D.shade(...w, .25, a * .6); D.ball('O', ...w, .26, a, 'O'); }); });
        const Y = (y) => (y - C[1]) * z; D.pill(_('2 molécules d’eau', '2 water molecules'), P(-6.2, 0), P(Y(-3.0), Y(-3.55)), { al: show(t, e, q - .6), size: .42, bg: '#c6e6f5', w: 700 }); D.pill(_('4 électrons', '4 electrons'), P(4.6, 3.4), P(3.55, 3.85), { al: show(t, q), size: .46, bg: '#fff3a8', w: 750 }); D.pill('4 H⁺', P(-6.3, -4.2), P(-1.6, -3.1), { al: show(t, p), size: .46, bg: '#ffd9ea', w: 750 }); D.pill('O₂', P(7.6, 2.6), P(-1.9, -4.0), { al: show(t, o + .5), size: .50, bg: '#ffd9d5', w: 750 }); });
      if (fin > .01) D.groupe(fin, () => { const F = P([-6, -.8], [-1.2, 3.0]), R = P([6.6, -.2], [1.4, -2.5]); D.feuille(...F, P(9, 7.4), 1, .15); D.pic('coureur', R[0], R[1] + .12 * Math.abs(Math.sin(t * 5)), P(5.4, 4.6)); for (let i = 0; i < 6; i++) { const u = mod(t * .22 + i / 6, 1), a = P([L(-4, 6.4, u), .4 + 2.2 * Math.sin(Math.PI * (.12 + .75 * u)) - .1], [L(-.6, 1.9, u) + 2.0 * Math.sin(Math.PI * u), L(2.6, -.9, u)]); D.dioxygene(...a, .72, Math.min(1, u * 6, (1 - u) * 6) * seg(t, so - .3 + i * .15, so + .3 + i * .15), .4 + i); } D.pill('O₂', P(0, 4.0), P(3.6, 1.2), { size: .5, bg: '#ffd9d5', w: 750 }); });
    },
    5(t) {
      const tr = at(5, 0, 'transporteur'), en = at(5, 1, 'energie'), cy = at(5, 2, 'cyto'), po = at(5, 2, 'pompe'), ac = at(5, 3, 'acide'), z = P(1.28, 1.12), C = [P(-3.6, -4.6), P(-.35, -.4)], n = 3 + 15 * lin(t, po, ac + 1.5);
      D.camera(...C, z, () => {
        D.thylacoide(t, { vu: { ps2: 1, cyt: 1, ps1: 1 }, acide: seg(t, po, ac + 1) }); lumen(t, n, P(-10.8, -8.9), P(3.6, -.4), P(-3.35, -4.8), P(-2.15, -2.25), 1, .95); const R = TH.route.slice(1, 10), N = 4, T = 5.2;
        for (let i = 0; i < N; i++) { const u = mod(t / T + i / N, 1), p = surRoute(R, u), a = Math.min(1, u * 14, (1 - u) * 14); D.pic('halo', ...p, L(2.0, .7, u), a * .7); D.electron(...p, a, .85); }
        /* one H⁺ crosses with each electron that goes by */
        for (let i = 0; i < N; i++) { const u = mod(t / T + i / N - .30, 1) / .42; if (u < 1 && t > cy - .4) { const p = surRoute([[TH.cyt + .9, 2.9], [TH.cyt + .62, 1.2], [TH.cyt + .62, -1.0], [TH.cyt + 1.0, -2.5]], u); D.proton(...p, Math.min(1, u * 8, (1 - u) * 8)); } }
      });
      const Y = y => (y - C[1]) * z, X = x => (x - C[0]) * z; D.pill(_('photosystème II', 'photosystem II'), X(TH.ps2), Y(2.35), { al: show(t, .3), size: .40, bg: '#cfeed6' }); D.pill(_('cytochromes', 'cytochromes'), X(TH.cyt) - P(.8, .4), Y(2.35), { al: show(t, cy - .1), size: .42, bg: '#ddd2fb', w: 700 }); if (!D.v) D.pill(_('photosystème I', 'photosystem I'), X(TH.ps1), Y(2.35), { al: show(t, .5), size: .40, bg: '#e6f0b8' });
      D.pill(_('pleins d’énergie', 'full of energy'), X(P(-6.0, -6.1)), Y(P(1.5, 1.55)), { al: show(t, en - .5, cy - .3), size: .38, bg: '#ffe7ad' }); D.pill(_('presque à plat', 'nearly run down'), X(P(-1.3, -1.9)), Y(P(-.6 - 1.9, -2.6)), { al: show(t, en, cy - .3), size: .38, bg: '#e4e6ee' });
      const a = show(t, ac - .5); D.pill(_('stroma : pH 8', 'stroma: pH 8'), P(10.1, 0), P(3.7, 4.9), { al: a, size: .46, bg: '#e4f5dc', w: 750 }); D.pill(_('lumen : pH 5', 'lumen: pH 5'), P(10.1, 0), P(-3.7, -5.3), { al: a, size: .46, bg: '#ffb6d5', w: 750 });
    },
    6(t) {
      const pl = at(6, 0, 'plat'), ph = at(6, 1, 'photon'), re = at(6, 1, 'recharge'), na = at(6, 2, 'nadp'), nh = at(6, 2, 'nadph'), co = at(6, 3, 'construire'), z = P(1.5, 1.28), C = [P(2.4, 2.35), P(.75, .8)];
      D.camera(...C, z, () => {
        D.thylacoide(t, { vu: { ps1: 1, fnr: 1 }, acide: .8 }); const arr = lin(t, pl - 1.9, pl - .2), A = [...TH.ant1, TH.c1], v = nh - .1, R = TH.route.slice(9);
        const u1 = lin(t, ph - .7, ph + .2); if (u1 > 0 && u1 < 1) D.photon(L(TH.ps1 - 3.2, TH.ant1[0][0], u1), L(3.4, TH.ant1[0][1], u1), -.95, 1, .85); D.saut(A, lin(t, ph + .2, re), 1, .7);
        for (const s of [0, 1]) { const p1 = surRoute(TH.route.slice(6, 10), cl(arr * 1.15 - s * .15)), k = lin(t, na - 1.7 + s * .25, nh - .4 + s * .25), pos = t < na - 1.7 ? [p1[0] + (s - .5) * .34 * seg(arr, .7, 1), p1[1]] : surRoute([[TH.c1[0] + (s - .5) * .34, TH.c1[1]], ...R.slice(1)], k), fort = seg(t, re - .1, re + .5); D.pic('halo', ...pos, L(.6, 2.1, fort), 1 - seg(k, .95, 1)); D.electron(...pos, show(t, pl - 2.0) * (1 - seg(t, nh - .3, nh)), .85); }
        const pl_ = [TH.fnr[0] + P(2.65, .25), TH.fnr[1] + P(.35, 1.5)]; D.porteur(NADP, ...pl_, t > nh - .15 ? 1 : 0, show(t, na - 1.0) * 1, .74); const h = lin(t, nh - 1.1, nh - .1); if (h > 0 && h < 1) D.proton(L(TH.fnr[0] + 3.4, pl_[0] + .6, h), L(P(3.4, 1.2), pl_[1], h), Math.min(1, h * 6, (1 - h) * 8)); D.land(...pl_, lin(t, nh - .1, nh + .7));
      });
      const X = x => (x - C[0]) * z, Y = y => (y - C[1]) * z; D.pill(_('photosystème I', 'photosystem I'), X(TH.ps1), Y(P(-2.45, -2.6)), { al: show(t, .3, D.v ? co - 1.8 : null), size: .44, bg: '#e6f0b8', w: 750 }); D.pill(_('presque à plat', 'nearly run down'), P(-7.6, -2.9), P(-.9, 4.4), { al: show(t, pl, ph), size: .42, bg: '#e4e6ee' }); D.pill(_('rechargé', 'recharged'), P(-6.9, -3.3), P(-.9, 4.4), { al: show(t, re, na - 1.4), size: .44, bg: '#ffe7ad', w: 750 });
      if (!D.v) lieux(show(t, .4), 3.6, -3.7, 9.2); const a = show(t, co - 1.6); if (a) { const x = P(8.4, 0), y = P(.15, -4.6); D.pill(_('NADH : pour brûler', 'NADH: to burn'), x, y + .45, { al: a, size: .40, bg: '#e4e6ee' }); D.pill(_('NADPH : pour construire', 'NADPH: to build'), x, y - P(.45, .6), { al: show(t, co - .2), size: .40, bg: '#c9efd9', w: 750 }); }
    },
    7(t) {
      const en = at(7, 0, 'entasses'), so = at(7, 1, 'sortie'), to = at(7, 1, 'tourner'), at_ = at(7, 2, 'atp'), st = at(7, 2, 'stroma'), ma = at(7, 3, 'machine'), z = P(1.0, 1.22), C = [TH.syn + P(0, .1), P(.15, .3)], w = Math.max(0, t - to + .3), tour = 95 * (w * w / (w + 1.2));
      D.camera(...C, z, () => {
        D.thylacoide(t, { vu: { syn: 1 }, acide: 1, tour }); lumen(t, 24, C[0] - P(9.5, 4.2), C[0] + P(9.5, 4.2), P(-3.7, -4.3), -1.75, show(t, SC[7].t0, null, .6), 1); const T = .62;
        /* each H⁺ goes up by half a channel, rides on the wheel, and leaves by the other half */
        if (t > so - .2) for (let i = Math.max(0, Math.floor((t - so) / T) - 4); i <= (t - so) / T; i++) { const u = (t - so - i * T) / (T * 3.6); if (u > 0 && u < 1) D.proton(...surRoute([[TH.syn + .7, -2.7], [TH.syn + .72, -.05], [TH.syn + .15, 0], [TH.syn + .72, .1], [TH.syn + .82, 1.25], [TH.syn + 2.4, 2.2]], u), Math.min(1, u * 9, (1 - u) * 7), .9); }
        /* ADP and P go into the head, ATP comes out */
        const H = [TH.syn - .4 * .84, 2.95], N = 3; for (let i = 0; i < 4; i++) { const a = at_ - 1.5 + i * 2.2, s = i % 2 ? 1 : -1, S = [H[0] + s * .80, H[1] - .03], u = seg(t, a, a + .9), v = seg(t, a + 1.5, a + 2.6); if (t < a || v >= 1) continue; const dep = [S[0] + s * P(4.5, 2.4), S[1] + P(.6, .4)], f = [S[0] + s * P(5.2, 2.2), S[1] - P(1.0, 1.0)]; if (t < a + 1.4) { D.atp(...mix([dep[0], dep[1]], [S[0] + .02, S[1]], u), 0, 2, Math.min(1, u * 6 + .2), .36); D.ball('P', ...mix([dep[0] + s * .3, dep[1] - .9], [S[0] - .48, S[1]], u), .17, 1, 'P'); } else { D.atp(...mix(S, f, v), 0, 3, 1 - seg(v, .85, 1), L(.36, .62, v)); if (v < .3) D.land(...S, v / .3); } }
      });
      const X = x => (x - C[0]) * z, Y = y => (y - C[1]) * z; D.pill('ATP synthase', P(-3.9, -3.2), P(Y(.0), Y(-.0)), { al: show(t, at(7, 1, 'synthase'), P(ma - .8, null)), size: .46, bg: '#c6d4ff', w: 750 }); lieux(show(t, .5), P(3.7, 5.0), P(-3.8, -5.2), P(9.6, 3.8)); D.pill(_('ATP dans le stroma', 'ATP in the stroma'), P(-7.0, -2.8), P(3.5, 5.0), { al: show(t, st, P(ma - .8, null)), size: .44, bg: '#dfe7ff', w: 750 });
      const a = show(t, ma - .8); if (a > .01 && !D.v) { D.pic('chloro', -8.6, 2.5, 4.0, a); D.pic('mito', -8.6, -.9 - 1.7, 3.6, a); D.pill(_('chloroplaste', 'chloroplast'), -8.6, .95, { al: a, size: .40 }); D.pill(_('mitochondrie', 'mitochondrion'), -8.6, -3.85, { al: a, size: .40 }); D.arrow(-6.2, 2.4, -3.0, 2.5, a, INK, .10); D.arrow(-6.5, -2.0, -3.0, 1.2, a, INK, .10); } else if (a > .01) D.pill(_('comme dans la mitochondrie', 'as in the mitochondrion'), 0, -3.4, { al: a, size: .42, bg: '#fff3cf', w: 700 });
    },
    bilan(t) {
      const S = SC.bilan, e = at('bilan', 1, 'eau'), n = at('bilan', 1, 'chaine'), en = at('bilan', 2, 'entre'), so = at('bilan', 2, 'sort'), ap = at('bilan', 2, 'atp'), nh = at('bilan', 2, 'nadph'), su = at('bilan', 3, 'sucre'), z = P(.99, 1.0), cx = D.v ? keys(t, -6.4, [[e + .6, n + .2, 2.2], [so - .8, so + .4, -7.0], [so + 1.0, ap + .3, 7.2], [ap + .8, nh + .5, 4.6]]) : .15, C = [cx, 0];
      D.camera(...C, z, () => {
        D.thylacoide(t, { acide: 1, tour: t * 110 }); lumen(t, 26, -11, 11.5, P(-3.9, -4.6), -2.2, 1, .9); const N = 7, T = 9;
        for (let i = 0; i < N; i++) { const u = mod(t / T + i / N, 1), p = surRoute(TH.route, u), a = Math.min(1, u * 20, (1 - u) * 20), fort = u < .09 ? .6 : u < .62 ? L(1.9, .7, (u - .09) / .53) : 1.8; D.pic('halo', ...p, fort, a * .8); D.electron(...p, a, .75); }
        for (let i = 0; i < N; i++) { const u = mod(t / T + i / N - .28, 1) / .2; if (u < 1) D.proton(...surRoute([[TH.cyt + .7, 2.6], [TH.cyt + .62, 1.0], [TH.cyt + .62, -1.0], [TH.cyt + .9, -2.6]], u), Math.min(1, u * 8, (1 - u) * 8), .9); }
        for (let i = 0; i < 4; i++) { const u = mod(t / 2.4 + i / 4, 1); D.proton(...surRoute([[TH.syn + .7, -2.7], [TH.syn + .72, -.05], [TH.syn + .15, 0], [TH.syn + .72, .1], [TH.syn + .82, 1.25], [TH.syn + 2.2, 2.0]], u), Math.min(1, u * 9, (1 - u) * 7), .9); }
        for (const [q, c] of [[TH.ps2, TH.ant2], [TH.ps1, TH.ant1]]) for (let i = 0; i < 2; i++) { const u = mod(t / 2.6 + i / 2 + (q > 0 ? .3 : 0), 1), to = c[0]; D.photon(L(q - 2.6, to[0], u), L(P(3.6, 4.2), to[1], u), -1.05, Math.min(1, u * 6, (1 - u) * 9), .8); }
        for (let i = 0; i < 2; i++) { const u = mod(t / 4.5 + i / 2, 1); if (u < .5) D.eau(L(TH.ps2 - 2.6, TH.site[0] - .1, seg(u, 0, .45)), L(-3.0, TH.site[1] - .1, seg(u, 0, .45)), .52, Math.min(1, u * 9, (.5 - u) * 12)); else D.dioxygene(L(TH.site[0], TH.ps2 + 2.3, seg(u, .5, 1)), L(TH.site[1], -3.4, seg(u, .5, 1)), .55, Math.min(1, (u - .5) * 12, (1 - u) * 9)); }
        const F = [TH.fnr[0], TH.fnr[1] + 1.15], cal = [P(-1.2, 2.6), P(3.55, 4.6)], v = show(t, su - 1.2); D.porteur(NADP, F[0] + .1, F[1], mod(t, 2.6) > 1.3 ? 1 : 0, 1, .56); const H = [TH.syn - .34, 2.95], u = mod(t / 2.6, 1); D.atp(L(H[0] - .6, H[0] - P(2.5, 2.6), u), L(H[1], H[1] + P(.35, 1.0), u), 0, 3, Math.min(1, u * 6, (1 - u) * 5), .42);
      });
      const X = x => (x - cx) * z, vis = x => !D.v || Math.abs(X(x)) < 4.8; const E = (s, x, y, a, bg) => vis(x) && D.pill(s, X(x), y, { al: a, size: .42, bg, w: 750 });
      E(_('eau', 'water'), TH.ps2 - 2.3, P(-3.75, -4.4), show(t, e), '#c6e6f5'); E(_('lumière', 'light'), TH.ps2 - 2.4, P(3.3, 3.4), show(t, en), '#ffe7ad'); E('O₂', TH.ps2 + 3.2, P(-3.6, -4.2), show(t, so), '#ffd9d5'); E('ATP', TH.syn + P(2.4, 0), P(3.1, 4.5), show(t, ap), '#dfe7ff'); E('NADPH', TH.fnr[0] + P(-2.0, -.2), P(3.15, 4.1), show(t, nh), '#c9efd9'); D.pill(_('vers le cycle de Calvin : le sucre', 'on to the Calvin cycle: sugar'), P(X(-3.6), 0), P(3.75, 5.2), { al: show(t, su - .8), size: .46, bg: '#fff3cf', w: 750 });
    }
  };
}
