/* Shapes of molecules. A model is a centre and a list of directions, so that one shape can turn into another; the free pairs are lobes (St.lobe) */
const RP = {
  u(v) { const l = Math.hypot(...v) || 1; return v.map(q => q / l); },
  /* the best directions for 2 to 6 domains */
  DIR: { 2: [[-1, 0, 0], [1, 0, 0]], 3: [[0, 1, 0], [-.866, -.5, 0], [.866, -.5, 0]], 4: [[0, 1, 0], [-.816, -.333, -.471], [.816, -.333, -.471], [0, -.333, .943]], 5: [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-.5, 0, .866], [-.5, 0, -.866]], 6: [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]] },
  /* the same directions, still bunched together (k = 0) or spread (k = 1) */
  ouvre(n, k) { return this.DIR[n].map((d, i) => { const a = i / n * 6.283 + .6, b = [.34 * Math.cos(a), 1, .34 * Math.sin(a)]; return this.u(d.map((q, j) => L(b[j], q, k))); }); },
  /* a centre c with an atom x[i] at the end of each direction */
  modele(c, x, dirs, l, n) { return { a: [[c, 0, 0, 0], ...dirs.map((d, i) => [Array.isArray(x) ? x[i] : x, ...d.map(q => q * (Array.isArray(l) ? l[i] : l))])], b: dirs.map((_, i) => [0, i + 1, Array.isArray(n) ? n[i] : n || 1]) }; },
  /* four domains, the bonds make the angle a (degrees). The free pairs come first, on top */
  quatre(a, libres) { const w = a * Math.PI / 360; if (libres === 2) return [[-Math.sin(w), -Math.cos(w), 0], [Math.sin(w), -Math.cos(w), 0]]; const s = 2 / Math.sqrt(3) * Math.sin(w), c = Math.sqrt(1 - s * s); return [[-.866, -.5], [.866, -.5], [0, 1]].map(([x, z]) => [x * s, -c, z * s]); },
  /* balloons or electron pairs tied to the point (x, y). e = 0 balloons, 1 electron pairs */
  bouquet(x, y, dirs, l, o, al, e = 0) {
    if (al < .01) return; const C = ['#e2483a', '#3f7ee8', '#f0b429', '#2fa866'], Q = dirs.map((d, i) => [St.tourner(d, o), i]).sort((a, b) => a[0][2] - b[0][2]);
    for (const [v, i] of Q) { St.lobe(x, y, v, l, e ? melange(C[i], '#a884f2', e) : C[i], al * (1 - .22 * e), .42); if (e > 0) { const h = Math.hypot(v[0], v[1]) || 1; for (const s of [-1, 1]) D.ball('E', x + v[0] * l * .7 - v[1] / h * s * .12 * l, y + v[1] * l * .7 + v[0] / h * s * .12 * l, .075 * l, al * e, ''); } else D.ball_([x + v[0] * l * .74 - .10 * l, y + v[1] * l * .74 + .14 * l], .05 * l, '#ffffff', al * (1 - e) * .75); }
    if (e < 1) D.ball(GREY, x, y, .07 * l, al * (1 - e), ''); if (e > 0) D.ball('C', x, y, .19 * l, al * e, 'A');
  },
  /* a pale band over a bond or a free pair: one domain */
  domaine(p, q, w, al, n, dx = 0, dy = 0) { if (al < .01) return; D.ligne([p, q], '#ffb81c', w, al * .42); if (n) D.big(n, (p[0] + q[0]) / 2 + dx, (p[1] + q[1]) / 2 + dy, .8, al, { c: '#9c5f00', note: false }); },
  /* a round plate seen in space, to show that some atoms are in one plane. n = its normal */
  plan(x, y, r, z, o, al, axe = 'z') { if (al < .01) return; const P = Array.from({ length: 49 }, (_, i) => { const a = i * Math.PI / 24, c = r * Math.cos(a), s = r * Math.sin(a), v = St.tourner(axe === 'z' ? [c, s, 0] : axe === 'y' ? [c, 0, s] : [0, c, s], o); return [x + v[0] * z, y + v[1] * z]; }); D.ligne(P, '#6f9bf2', .05, al * .8, { ferme: 1, plein: 'rgba(111,155,242,.22)' }); },
  /* the edges of a solid between atoms given by mol3 */
  aretes(P, E, al, c = '#7a4fd6') { if (al < .01) return; for (const [i, j] of E) D.ligne([[P[i].x, P[i].y], [P[j].x, P[j].y]], c, .06, al * .75, { tirets: 1 }); }
};

function creerFilm({ at, SC, _, LG }) {
  const A = (n, L_) => Object.fromEntries(L_.map(([i, m]) => [m, at(n, i, m)])), dbt = (n, i = 0) => SC[n].beats[i].t0;
  const T0 = A(0, [[0, 'ballons'], [0, 'ecarte'], [1, 'repousse'], [2, 'theorie'], [2, 'forme']]), T1 = A(1, [[0, 'domaines'], [0, 'central'], [1, 'un'], [1, 'double'], [2, 'libre'], [3, 'co'], [3, 'ch'], [3, 'nh']]), T2 = A(2, [[0, 'lineaire'], [0, 'cent'], [1, 'vingt'], [1, 'trigonale'], [2, 'so'], [2, 'libre'], [2, 'coudee']]), T3 = A(3, [[0, 'methane'], [0, 'ecartent'], [1, 'tetra'], [2, 'libre'], [2, 'pyramide'], [3, 'deux'], [3, 'coudee']]),
    T4 = A(4, [[0, 'seul'], [0, 'pousse'], [1, 'methane'], [1, 'ammoniac'], [1, 'eau'], [2, 'fort']]), T5 = A(5, [[0, 'pcl'], [0, 'autour'], [0, 'haut'], [1, 'sf'], [1, 'quatre'], [2, 'xe'], [2, 'face'], [2, 'plane']]), T6 = A(6, [[0, 'simple'], [1, 'plein'], [1, 'hachure'], [2, 'deux'], [2, 'un'], [2, 'autre']]), T7 = A(7, [[0, 'chacun'], [1, 'tetra'], [1, 'plan'], [2, 'oxygene'], [2, 'coude']]), TB = A('bilan', [[0, 'domaines'], [0, 'ecarte'], [0, 'atomes'], [1, 'gillespie'], [1, 'hamilton']]);
  const deg = s => LG === 'en' ? s.replace(',', '.') : s, nom = (s, x, y, al, bg = P_.vert, z = .54) => lab(s, x, y, al, bg, z), DROIT = '#1f55e0';

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, b1 = dbt(0, 1), al = fen(t, s), l = v ? 2.0 : 2.75, G = v ? [[0, 3.9, 2], [-2.9, -.7, 3], [2.9, -.7, 4]] : [[-7.6, -.6, 2], [0, -.6, 3], [7.6, -.6, 4]], e = seg(t, b1 - .1, b1 + .9), re = seg(t, T0.repousse - .4, T0.repousse + 1.2), f = seg(t, T0.forme - .7, T0.forme + .3);
      const ec = seg(t, T0.ecarte - .3, T0.ecarte + 1.2), k = t < b1 ? ec : L(1 - .62 * seg(t, b1, T0.repousse - .5), 1, re) - (t < T0.repousse - .4 ? 0 : 0), N = { 2: ['CO₂', _('linéaire', 'linear')], 3: ['BF₃', _('trigonale plane', 'trigonal planar')], 4: ['CH₄', _('tétraédrique', 'tetrahedral')] };
      G.forEach(([x, y, n], i) => {
        const o = n === 4 ? { ry: .45 + .35 * Math.sin(t * .6), rx: .22 } : { ry: .10 * Math.sin(t * .8 + i), rx: .04 }, a = al * seg(t, T0.ballons - 1.0 + i * .35, T0.ballons - .5 + i * .35), D_ = RP.ouvre(n, k);
        RP.bouquet(x, y, D_, l, o, a * (1 - f), e); if (f > 0) { const z = v ? 1.25 : 1.7, M = n === 2 ? RP.modele('C', 'O', RP.DIR[2], 1.2, 2) : n === 3 ? RP.modele('B', 'F', RP.DIR[3], 1.32) : RP.modele('C', 'H', RP.DIR[4], 1.1); Ch.mol3(M, x, y, { z, ...o, al: a * f }); nom(N[n][1], x, y - (v ? n === 2 ? 1.4 : 2.35 : 2.95), a * app(t, T0.forme + .1 + i * .3), P_.vert, v ? .46 : .52); }
      });
      if (!v || true) lab(_('RPEV : répulsion des paires|d’électrons de valence', 'VSEPR: valence shell|electron pair repulsion'), 0, v ? -4.75 : 3.45, al * app(t, T0.theorie), P_.or, v ? .46 : .5);
    },

    1(t) {
      const v = D.v, s = SC[1].t0, b2 = dbt(1, 2), b3 = dbt(1, 3), a = fen(t, s, b2), b = fen(t, b2, b3), c = fen(t, b3);
      const dom = (F, x, y, z, i, j) => [[x + F.a[i][1] * z, y + F.a[i][2] * z], [x + F.a[j][1] * z, y + F.a[j][2] * z]].map((p, q, A_) => { const w = A_[1 - q], k = q ? .12 : .30; return [L(p[0], w[0], k), L(p[1], w[1], k)]; }), libre = (F, x, y, z, i, g) => { const r = g * Math.PI / 180, p = [x + F.a[i][1] * z, y + F.a[i][2] * z]; return [[p[0] + Math.cos(r) * z * .26, p[1] + Math.sin(r) * z * .26], [p[0] + Math.cos(r) * z * .42, p[1] + Math.sin(r) * z * .42]]; };
      if (a > 0) { const F = LEWIS.ch2o, z = v ? 3.0 : 3.1, x = 0, y = v ? -.2 : -.7, w = z * .30; D.ball_([x, y], z * .28, '#c6d4ff', a * app(t, T1.central - .2)); [1, 2, 3].forEach((j, i) => { const q = dom(F, x, y, z, 0, j), k = Math.max(app(t, T1.domaines + i * .25) * .8, 0), d = j === 1 ? app(t, T1.double - .1) : app(t, T1.un - .1 + i * .12); RP.domaine(...q, w * (j === 1 ? 1.15 : 1), a * k, null); if (d > 0) D.big('1', q[0][0] / 2 + q[1][0] / 2 + (j === 1 ? .95 : j === 2 ? -.65 : .65) * (v ? .95 : 1), q[0][1] / 2 + q[1][1] / 2 + (j === 1 ? 0 : .62), .85, a * d, { c: '#9c5f00', note: false }); }); St.lewis(F, x, y, { z, al: a }); }
      if (b > 0) { const F = LEWIS.nh3, z = v ? 3.0 : 3.1, x = 0, y = v ? .1 : .1, w = z * .30; [1, 2, 3].forEach(j => RP.domaine(...dom(F, x, y, z, 0, j), w, b * .8)); const g = (F.a[0][3] || [90])[0], q = libre(F, x, y, z, 0, g), k = app(t, T1.libre - .1); RP.domaine(...q, w * 1.25, b * k); D.big('1', q[1][0] + 1.3, q[1][1] + .1, .85, b * k, { c: '#9c5f00', note: false }); lab(_('paire libre', 'lone pair'), q[1][0] - (v ? 2.6 : 3.0), q[1][1] + .1, b * k, P_.violet, .5); St.lewis(F, x, y, { z, al: b }); }
      if (c > 0) [['co2', 'CO₂', T1.co, 2], ['ch2o', 'CH₂O', T1.ch, 3], ['nh3', 'NH₃', T1.nh, 4]].forEach(([n, f, m, k], i) => {
        const F = LEWIS[n], z = v ? 1.6 : 2.15, x = v ? -2.0 : [-7.8, 0, 7.6][i], y = v ? 4.2 - i * 3.9 - (i === 1 ? .3 : 0) : .35, q = c * app(t, m - .5), w = z * .32; if (q < .01) return; let e = 0; const B = F.b.map(([p, r]) => dom(F, x, y, z, p, r)); if (n === 'nh3') B.push(libre(F, x, y, z, 0, F.a[0][3][0])); B.forEach((p, j) => RP.domaine(...p, w * (n === 'co2' || (n === 'ch2o' && j === 0) ? 1.15 : 1), q * app(t, m + .1 + j * .2))); St.lewis(F, x, y, { z, al: q });
        if (v) { D.big(String(k), 2.6, y, 1.3, q * app(t, m + .7), { c: '#9c5f00', note: false }); D.big(_('domaines', 'domains'), 2.6, y - 1.05, .5, q * app(t, m + .7), { w: 600, note: false }); } else D.big(_(k + ' domaines', k + ' domains'), x, -3.35, .66, q * app(t, m + .7), { c: '#9c5f00', note: false });
      });
    },

    2(t) {
      const v = D.v, s = SC[2].t0, b1 = dbt(2, 1), b2 = dbt(2, 2), al = fen(t, s), z = v ? 2.2 : 1.85, X = v ? [0, 0, 0] : [-7.6, 0, 7.5], Y = v ? [.6, .6, .6] : [.5, .3, .1], a = v ? [fen(t, s, b1), fen(t, b1, b2), fen(t, b2)] : [al, al * app(t, b1 + .1), al * app(t, b2 + .1)];
      if (a[0] > 0) { const k = seg(t, T2.lineaire - .9, T2.lineaire + .4), w = L(100, 180, k) * Math.PI / 360, M = RP.modele('C', 'O', [[-Math.sin(w), -Math.cos(w), 0], [Math.sin(w), -Math.cos(w), 0]], 1.3, 2), o = { z, ry: .25 * Math.sin(t * .7) * k }; Ch.mol3(M, X[0], Y[0], { ...o, al: a[0] }); St.angle(M, 1, 0, 2, X[0], Y[0], o, '180°', a[0] * app(t, T2.cent - .2), { r: .62, d: .75, size: .6 }); nom(_('linéaire', 'linear'), X[0], v ? -3.4 : -3.3, a[0] * app(t, T2.lineaire)); D.big('CO₂', X[0], v ? 4.4 : 3.3, .7, a[0], { note: false }); }
      if (a[1] > 0) { const q = seg(t, b1, b1 + 1.1), M = RP.modele('B', 'F', RP.DIR[3].map((d, i) => RP.u([d[0], L([.6, -.2, .2][i], d[1], q), L([.6, .9, .9][i], 0, q)])), 1.35), pl = seg(t, T2.trigonale - .4, T2.trigonale + .6), fin_ = v ? 1 : 1 - app(t, b2 + .4), o = { z, ry: 0, rx: -1.02 * bump(t, T2.trigonale - .3, T2.trigonale + 2.6) }; RP.plan(X[1], Y[1], 1.85, z, o, a[1] * pl * (.35 + .65 * fin_)); Ch.mol3(M, X[1], Y[1], { ...o, al: a[1] }); if (Math.abs(o.rx) < .5) [[1, 2], [2, 3], [3, 1]].forEach(([i, j], n) => St.angle(M, i, 0, j, X[1], Y[1], o, n === 1 ? '120°' : '', a[1] * app(t, T2.vingt - .2 + n * .15) * (1 - seg(Math.abs(o.rx), .1, .45)), { r: .60, d: .62, size: .56 })); nom(_('trigonale plane', 'trigonal planar'), X[1], v ? -4.3 : -3.3, a[1] * app(t, T2.trigonale)); D.big('BF₃', X[1] - (v ? 3.6 : 2.7), v ? 4.4 : 3.3, .7, a[1], { note: false }); }
      if (a[2] > 0) { const M = RP.modele('S', 'O', [[-.866, -.5, 0], [.866, -.5, 0]], 1.4, 2), o = { z, ry: .22 * Math.sin(t * .7) }, g = app(t, T2.libre - .2), h = app(t, T2.coudee - .4); if (h > 0) { const P = Ch.mol3(M, X[2], Y[2], { ...o, al: 0 }); D.ligne([[P[1].x, P[1].y], [P[0].x, P[0].y], [P[2].x, P[2].y]], '#12884f', 1.5, a[2] * h * .16); } St.espace(M, X[2], Y[2], { ...o, al: a[2], libres: [[0, 1]], lob: (.55 + .45 * g) * (1 - .82 * h), l: 1.35 }); lab(_('paire libre', 'lone pair'), X[2] + (v ? 2.9 : 2.7), Y[2] + 1.9, a[2] * g * (1 - h), P_.violet, .46); nom(_('coudée', 'bent'), X[2], v ? -4.3 : -3.3, a[2] * h); D.big('SO₂', X[2] - (v ? 3.6 : 2.7), v ? 4.4 : 3.3, .7, a[2], { note: false }); }
    },

    3(t) {
      const v = D.v, s = SC[3].t0, b2 = dbt(3, 2), b3 = dbt(3, 3), al = fen(t, s), m1 = v ? 0 : seg(t, b2 - .2, b2 + .9), z = v ? 2.55 : L(2.7, 2.0, m1), X = v ? [0, 0, 0] : [L(0, -7.6, m1), 0, 7.6], Y = v ? .3 : L(.1, .2, m1), a = v ? [fen(t, s, b2), fen(t, b2, b3), fen(t, b3)] : [al, al * app(t, b2 + .5), al * app(t, b3 + .1)], yn = v ? -4.5 : -3.35;
      if (a[0] > 0) {
        const k = seg(t, T3.ecartent - .4, T3.ecartent + 1.3), plat = [[0, 1, 0], [-1, 0, 0], [1, 0, 0], [0, -1, 0]], M = RP.modele('C', 'H', RP.DIR[4].map((d, i) => RP.u(d.map((q, j) => L(plat[i][j], q, k)))), 1.12), o = { z, ry: k * (.35 + .9 * Math.sin(Math.max(0, t - T3.ecartent) * .45)), rx: .18 * k }, kt = app(t, T3.tetra - .3) * (1 - .55 * m1), P = Ch.mol3(M, X[0], Y, { ...o, al: 0 });
        RP.plan(X[0], Y, v ? 1.6 : 1.46, z, o, a[0] * (1 - k)); RP.aretes(P, [[1, 2], [1, 3], [1, 4], [2, 3], [3, 4], [2, 4]], a[0] * kt); Ch.mol3(M, X[0], Y, { ...o, al: a[0] });
        St.angle(M, 1, 0, 2, X[0], Y, o, '90°', a[0] * app(t, T3.methane + .6) * (1 - seg(k, 0, .3)), { r: .55, d: .75, size: .66, col: DROIT }); St.angle(M, 1, 0, 2 + (o.ry > .1 ? 0 : 1), X[0], Y, o, '', a[0] * seg(k, .75, 1), { r: .55 }); D.big(deg('109,5°'), X[0] + (v ? 2.9 : L(3.0, 2.2, m1)), Y + (v ? 1.7 : L(1.6, 1.35, m1)), v ? .7 : L(.72, .58, m1), a[0] * seg(k, .75, 1), { c: '#b8360d', note: false });
        nom(_('tétraédrique', 'tetrahedral'), X[0], yn, a[0] * app(t, T3.tetra)); D.big('CH₄', X[0] - (v ? 3.8 : L(4.6, 2.6, m1)), v ? 4.2 : 3.2, .74, a[0], { note: false });
      }
      const pair = (i, M0, c, form, n, mt, mn, nomf) => { if (a[i] < .01) return; const q = seg(t, mt - .5, mt + .5), an = n === 1 ? 106.8 : 104.5, dirs = RP.quatre(an, n), M = RP.modele(c, 'H', dirs, 1.08), h = app(t, mn - .3) * .62, o = { z, ry: n === 2 ? .5 + .18 * Math.sin(t * .6) : .35 * Math.sin(t * .55 + i), rx: n === 1 ? .20 : .06 }; St.espace(M, X[i], Y + (v ? 0 : .1), { ...o, al: a[i], libres: [[0, n]], lob: q * (1 - h), l: 1.25 }); if (n === 1 && h > 0) { const P = Ch.mol3(M, X[i], Y + (v ? 0 : .1), { ...o, al: 0 }); RP.aretes(P, [[0, 1], [0, 2], [0, 3], [1, 2], [2, 3], [1, 3]].slice(3), a[i] * h * 1.4, '#12884f'); } nom(nomf, X[i], yn, a[i] * app(t, mn)); D.big(form, X[i] - (v ? 3.8 : 2.6), v ? 4.2 : 3.2, .74, a[i], { note: false }); };
      pair(1, 'methane', 'N', 'NH₃', 1, T3.libre, T3.pyramide, _('pyramidale trigonale', 'trigonal pyramidal')); pair(2, 'methane', 'O', 'H₂O', 2, T3.deux, T3.coudee, _('coudée', 'bent'));
    },

    4(t) {
      const v = D.v, s = SC[4].t0, b1 = dbt(4, 1), a = fen(t, s, b1), b = fen(t, b1);
      if (a > 0) {
        /* a bonding pair stays between two nuclei; a free pair has only one */
        const y1 = v ? 4.3 : .3, x1 = v ? 0 : -6.4, x2 = v ? 0 : 5.4, y2 = v ? -3.0 : -.9, r = v ? .55 : .62, d = v ? 2.0 : 2.3, k = app(t, T4.seul - .3), p = seg(t, T4.pousse - .4, T4.pousse + .6);
        const g = D.g; g.save(); g.globalAlpha = a * .75; g.fillStyle = '#c9b3f7'; g.beginPath(); g.ellipse(D.X(x1), D.Y(y1), (d - .1) * D.u, .62 * D.u, 0, 0, 7); g.fill(); g.restore(); D.ball('N', x1 - d, y1, r, a, 'N'); D.ball('H', x1 + d, y1, r * .8, a, 'H'); for (const q of [-1, 1]) D.ball('E', x1, y1 + q * .26, .17, a, ''); D.arrow(x1 - .35, y1, x1 - .95, y1, a * k, VIOLET, .08); D.arrow(x1 + .35, y1, x1 + .95, y1, a * k, VIOLET, .08); lab(_('paire liante : 2 noyaux', 'bonding pair: 2 nuclei'), x1, y1 - (v ? 1.5 : 1.75), a, P_.gris, v ? .46 : .5);
        const an = L(109.5, 106.8, p) - 2.5 * p, M = RP.modele('N', 'H', RP.quatre(an, 1), 1.08), o = { z: v ? 1.75 : 2.05, ry: .3 + .12 * Math.sin(t * .6), rx: .12 }; St.espace(M, x2, y2, { ...o, al: a, libres: [[0, 1]], l: L(1.05, 1.62, Math.max(k * .7, p)), gros: L(.34, .50, Math.max(k * .7, p)) }); lab(_('paire libre : 1 noyau', 'lone pair: 1 nucleus'), x2, y2 + (v ? 3.75 : 4.4), a * k, P_.violet, v ? .46 : .5);
        for (const q of [-1, 1]) D.courbe([x2 + q * 1.35 * (v ? .85 : 1), y2 + 1.7 * (v ? .85 : 1)], [x2 + q * 2.15 * (v ? .85 : 1), y2 + .25], q > 0 ? -.25 : .25, p, a * p, RED, .12, { fleche: 1 });
      }
      if (b > 0) {
        const E = [['C', 'CH₄', 0, 109.5, T4.methane, '109,5°'], ['N', 'NH₃', 1, 106.8, T4.ammoniac, '107°'], ['O', 'H₂O', 2, 104.5, T4.eau, '104,5°']], z = v ? 1.45 : 1.95, X = v ? [-2.9, 2.9, 0] : [-7.6, 0, 7.6], Y = v ? [2.9, 2.9, -2.4] : [.3, .4, .5], fo = seg(t, T4.fort - .5, T4.fort + .5);
        E.forEach(([c, f, n, an, m, txt], i) => { const q = b * app(t, m - .7), o = { z, ry: n === 2 ? .46 : .12 * Math.sin(t * .5 + i), rx: n === 2 ? .0 : .15 }, M = n === 0 ? RP.modele(c, 'H', [[0, 1, 0], ...RP.quatre(an, 1)], 1.08) : RP.modele(c, 'H', RP.quatre(an, n), 1.08), dy = Y[i] + (n === 0 ? -.05 : 0); St.espace(M, X[i], dy, { ...o, al: q, libres: n ? [[0, n]] : [], l: 1.3, gros: .46 }); const [u, w] = n === 0 ? [2, 3] : [1, 2]; St.angle(M, u, 0, w, X[i], dy, o, '', q * app(t, m), { r: .62 }); D.big(deg(txt), X[i], dy - (v ? 2.35 : 3.25), v ? .72 : .84, q * app(t, m), { c: '#b8360d', note: false }); D.big(f, X[i] - (v ? 1.9 : 2.7), dy + (v ? 1.6 : 2.6), v ? .54 : .7, q, { note: false }); });
        if (fo > 0) { const x = X[2], y = Y[2] + (v ? 1.75 : 2.45), w = v ? .62 : .8; for (const q of [-1, 1]) D.arrow(x + q * .1, y, x + q * w * (1 + .1 * Math.sin(t * 5)), y, b * fo, RED, .11); }
      }
    },

    5(t) {
      const v = D.v, s = SC[5].t0, b1 = dbt(5, 1), b2 = dbt(5, 2), al = fen(t, s), z = v ? 1.7 : 1.34, X = v ? [0, 0, 0] : [-7.7, 0, 7.7], Y = v ? .4 : .45, a = v ? [fen(t, s, b1), fen(t, b1, b2), fen(t, b2)] : [al, al * app(t, b1 + .1), al * app(t, b2 + .1)], yn = v ? -4.6 : -3.45, ry = .45 + .22 * Math.sin(t * .5), rx = .24;
      if (a[0] > 0) { const M = RP.modele('P', 'Cl', RP.DIR[5], 1.75), o = { z, ry: -.2 + .13 * Math.sin(t * .5), rx }, k1 = app(t, T5.autour - .3), k2 = app(t, T5.haut - .3), seul = v ? 1 : 1 - app(t, b1 + .3); RP.plan(X[0], Y, 1.95, z, o, a[0] * k1 * (.3 + .7 * seul), 'y'); Ch.mol3(M, X[0], Y, { ...o, al: a[0], r: 1.05, marque: k2 > .05 && seul > .05 ? [[1, 2], GOLD, .6 * k2 * seul] : k1 > .05 && seul > .05 ? [[3, 4, 5], '#6f9bf2', .6 * k1 * (1 - k2)] : null }); St.angle(M, 3, 0, 4, X[0], Y, o, '120°', a[0] * app(t, T5.autour + .5), { r: .95, d: .55, dx: .55, dy: -.30, size: .54 }); St.angle(M, 1, 0, 3, X[0], Y, o, '90°', a[0] * app(t, T5.haut + .4), { r: .95, d: .62, size: .54, col: DROIT }); nom(_('bipyramidale trigonale', 'trigonal bipyramidal'), X[0], yn, a[0] * app(t, T5.pcl + .6), P_.vert, .5); D.big('PCl₅', X[0] - (v ? 4 : 2.9), v ? 4.6 : 3.4, .7, a[0], { note: false }); }
      if (a[1] > 0) { const M = RP.modele('S', 'F', RP.DIR[6], 1.7), o = { z, ry, rx }, P = Ch.mol3(M, X[1], Y, { ...o, al: 0 }), k = app(t, T5.quatre - .3); RP.aretes(P, [[1, 3], [1, 4], [1, 5], [1, 6], [2, 3], [2, 4], [2, 5], [2, 6], [3, 5], [5, 4], [4, 6], [6, 3]], a[1] * app(t, T5.sf + .5) * .75); Ch.mol3(M, X[1], Y, { ...o, al: a[1] }); St.angle(M, 1, 0, 3, X[1], Y, o, '90°', a[1] * k, { r: .9, d: .62, size: .54, col: DROIT }); St.angle(M, 3, 0, 2, X[1], Y, o, '', a[1] * k, { r: .9, col: DROIT }); nom(_('octaédrique', 'octahedral'), X[1], yn, a[1] * app(t, T5.sf + .6), P_.vert, .5); D.big('SF₆', X[1] - (v ? 4 : 2.9), v ? 4.6 : 3.4, .7, a[1], { note: false }); }
      if (a[2] > 0) { const M = RP.modele('Xe', 'F', RP.DIR[6].slice(2), 1.75), o = { z, ry, rx: .30 }, q = seg(t, T5.xe - .2, T5.xe + .6), h = app(t, T5.plane - .3); RP.plan(X[2], Y, 2.15, z, o, a[2] * h, 'y'); St.espace(M, X[2], Y, { ...o, al: a[2], libres: [[0, 2]], lob: q * (.75 + .25 * app(t, T5.face)) * (1 - .75 * h), l: 1.55 }); nom(_('plane carrée', 'square planar'), X[2], yn, a[2] * app(t, T5.plane), P_.vert, .5); D.big('XeF₄', X[2] - (v ? 4 : 2.9), v ? 4.6 : 3.4, .7, a[2], { note: false }); }
    },

    6(t) {
      const v = D.v, s = SC[6].t0, b2 = dbt(6, 2), al = fen(t, s), z = v ? 1.75 : 2.35, x = v ? 0 : -5.6, y = v ? 2.5 : .1, M = RP.modele('C', 'H', [[0, 1, 0], [-.943, -.333, 0], [.471, -.333, .816], [.471, -.333, -.816]], 1.15), o = { z, ry: -.30 - .16 * Math.sin(t * .6), rx: .22 };
      const k0 = app(t, T6.simple - .3), k1 = app(t, T6.plein - .3), k2 = app(t, T6.hachure - .3), d = [app(t, T6.deux - .2), app(t, T6.un - .2), app(t, T6.autre - .2)], c = fen(t, b2), act = t < b2 ? [k0 * (1 - k1), k1 * (1 - k2), k2] : [d[0] * (1 - d[1]), d[1] * (1 - d[2]), d[2] * (1 - app(t, T6.autre + 1.4))];
      /* the page, and the molecule across it */
      const C_ = [[-1.55, -1.25, 0], [1.45, -1.25, 0], [1.45, 1.6, 0], [-1.55, 1.6, 0]].map(p => { const q = St.tourner(p, o); return [x + q[0] * z, y + q[1] * z]; }); D.ligne(C_, '#b9c6e6', .05, al, { ferme: 1, plein: '#ffffff' });
      const der = act[2], q4 = Ch.mol3(M, x, y, { ...o, al: 0 }); if (der > .02) D.ball_([q4[4].x, q4[4].y], q4[4].r + .3, GOLD, al * der * .6); if (act[0] > .02) for (const i of [1, 2]) D.ball_([q4[i].x, q4[i].y], q4[i].r + .3, GOLD, al * act[0] * .6); if (act[1] > .02) D.ball_([q4[3].x, q4[3].y], q4[3].r + .3, GOLD, al * act[1] * .6); Ch.mol3(M, x, y, { ...o, al });
      /* the three signs, then the whole drawing */
      const a = fen(t, s, b2), xs = v ? -2.9 : 2.6, ys = v ? [-1.7, -3.2, -4.7] : [2.2, 0, -2.2]; [[0, k0, _('dans le plan', 'in the plane')], [1, k1, _('vers toi', 'toward you')], [-1, k2, _('derrière', 'behind')]].forEach(([so, k, n], i) => { St.coin([xs - 1.1, ys[i]], [xs + 1.5, ys[i]], so, a * k, .72); D.big(n, xs + 2.3, ys[i], .6, a * k, { al: 'left', w: 650, note: false }); });
      if (c > 0) { const X = v ? 0 : 5.6, Y = v ? -2.9 : 0, l = v ? 1.75 : 2.35, S = v ? .78 : .95, E = [[0, 1, 0, 0], [-.92, -.40, 0, 0], [.40, -.92, 1, 1], [.98, -.18, -1, 2]]; D.big('C', X, Y, S, c, { note: false }); for (const [p, q, so, i] of E) { St.coin([X + p * S * .62, Y + q * S * .62], [X + p * l, Y + q * l], so, c * d[i], S * .55); D.big('H', X + p * (l + S * .62), Y + q * (l + S * .62), S, c * d[i], { note: false }); } }
    },

    7(t) {
      const v = D.v, s = SC[7].t0, al = fen(t, s), z = v ? 2.05 : 2.1, x = v ? -.6 : -.7, y = v ? -.1 : -.45, o = { z, ry: .34 * Math.sin(t * .42), rx: .12 }, M = 'ethanoique', k = [app(t, T7.tetra - 2.2), app(t, T7.plan - 1.6), app(t, T7.oxygene - .2)], ch = [0, 1, 3].map((_x, i) => bump(t, T7.chacun - .2 + i * .45, T7.chacun + .7 + i * .45)), P = Ch.mol3(M, x, y, { ...o, al: 0 });
      const on = [Math.max(ch[0], k[0] * (1 - k[1])), Math.max(ch[1], k[1] * (1 - k[2])), Math.max(ch[2], k[2])]; [0, 1, 3].forEach((i, j) => D.ball_([P[i].x, P[i].y], P[i].r + .38, GOLD, al * on[j] * .6));
      const N = [[0, _('4 domaines :|tétraédrique', '4 domains:|tetrahedral'), T7.tetra, v ? -2.7 : -7.3, v ? -3.9 : -.2, P_.or], [1, _('3 domaines :|plan', '3 domains:|planar'), T7.plan, v ? -2.4 : 6.2, v ? 4.2 : 1.7, P_.bleu], [3, _('4 domaines, dont|2 paires libres : coudé', '4 domains, including|2 lone pairs: bent'), T7.coude, v ? 2.7 : 7.4, v ? -5.0 : -3.1, P_.violet]];
      N.forEach(([i, , m, X, Y]) => D.ligne([[X, Y], [P[i].x, P[i].y]], INK, .05, al * app(t, m) * .7)); St.espace(M, x, y, { ...o, al, libres: [[3, 2]], lob: k[2], l: 1.05 });
      N.forEach(([, n, m, X, Y, c]) => lab(n, X, Y, al * app(t, m), c, v ? .44 : .5));
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, b1 = dbt('bilan', 1), a = fen(t, s, b1), b = fen(t, b1);
      if (a > 0) {
        const X = v ? [-1.9, -1.9, -1.9] : [-7.6, 0, 7.6], Y = v ? [4.0, .1, -3.8] : [.4, .4, .4], z = v ? 1.35 : 2.0, k = [app(t, TB.domaines - .5), app(t, TB.ecarte - .5), app(t, TB.atomes - .8)], F = LEWIS.nh3, zl = z * 1.12, o = { ry: .3 * Math.sin(t * .6), rx: .2 }, W = [_('1. compter', '1. count'), _('2. écarter', '2. spread'), _('3. nommer', '3. name')];
        [1, 2, 3].forEach(j => { const p = [X[0], Y[0] + F.a[0][2] * zl], q = [X[0] + F.a[j][1] * zl, Y[0] + F.a[j][2] * zl]; RP.domaine(mix(p, q, .3), mix(p, q, .85), zl * .3, a * k[0] * app(t, TB.domaines + j * .15)); }); RP.domaine([X[0], Y[0] + F.a[0][2] * zl + zl * .28], [X[0], Y[0] + F.a[0][2] * zl + zl * .42], zl * .36, a * app(t, TB.domaines + .6)); St.lewis('nh3', X[0], Y[0], { z: zl, al: a * k[0] });
        RP.bouquet(X[1], Y[1], RP.ouvre(4, seg(t, TB.ecarte - .4, TB.ecarte + .8)), z * 1.25, o, a * k[1], 1);
        const M = RP.modele('N', 'H', RP.quatre(106.8, 1), 1.08); St.espace(M, X[2], Y[2] + (v ? 0 : .1), { z, ...o, al: a * k[2], libres: [[0, 1]], lob: 1 - .7 * app(t, TB.atomes), l: 1.2 });
        W.forEach((n, i) => v ? D.big(n, .9, Y[i], .58, a * k[i], { al: 'left', note: false }) : D.big(n, X[i], -3.2, .7, a * k[i], { note: false }));
        lab(_('pyramidale trigonale', 'trigonal pyramidal'), v ? 1.7 : X[2], v ? Y[2] - 1.35 : 3.4, a * app(t, TB.atomes + .3), P_.vert, v ? .42 : .5);
      }
      if (b > 0) {
        const G = v ? [[-3.2, 3.6], [3.2, 3.6], [-3.2, -2.6], [3.2, -2.6]] : [[-8.2, 1.7], [8.2, 1.7], [-8.2, -2.2], [8.2, -2.2]], z = v ? .9 : .82, M = [RP.modele('B', 'F', RP.DIR[3], 1.3), RP.modele('C', 'H', RP.DIR[4], 1.1), RP.modele('P', 'Cl', RP.DIR[5], 1.7), RP.modele('S', 'F', RP.DIR[6], 1.6)];
        G.forEach(([x, y], i) => Ch.mol3(M[i], x, y, { z, ry: t * .45 + i, rx: .22, al: b * seg(t, b1 + .1 + i * .15, b1 + .7 + i * .15), lettres: false })); D.big('Ronald Gillespie', 0, v ? .75 : .85, v ? .8 : 1.0, b * app(t, TB.gillespie), { note: false }); D.big('1924–2021', 0, v ? -.1 : -.2, v ? .5 : .6, b * app(t, TB.gillespie), { w: 600, c: '#5a5570', note: false }); lab(_('Université McMaster, Hamilton', 'McMaster University, Hamilton'), 0, v ? -5.2 : -1.6, b * app(t, TB.hamilton - .8), P_.or, v ? .48 : .54);
      }
    }
  };
}
const PLANCHES = {};
