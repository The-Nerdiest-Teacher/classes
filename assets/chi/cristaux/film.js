/* Ionic and metallic solids. Purple = positive ion, green = negative ion, orange = copper, blue dots = free electrons, everywhere in the lesson */
const CR = {
  NA: '#9a63e0', CL: '#35a35c', CU: '#c9713a', SN: '#c3cad8', FE: '#8b95a9', C: '#3a3f4d', PLUS: '#6f2fbf', MOINS: '#157a45',
  /* a flat ionic lattice, nx by ny, d = gap. o.dx(j), o.dy(j) = shift of a row, o.rot = [first row that turns, angle], o.chaud = how much it shakes, o.txt = false hides the signs, o.al(i, j) */
  ions(x, y, nx, ny, d, t, o = {}) { const al = o.al ?? 1, P = []; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const p = mod(i + j, 2) === 0, q = o.chaud ?? .025, X = x + (i - (nx - 1) / 2) * d + (o.dx ? o.dx(j, i) : 0) + q * Math.sin(t * 9 + i * 2 + j * 5), Y = y + (j - (ny - 1) / 2) * d + (o.dy ? o.dy(j, i) : 0) + q * Math.cos(t * 8 + i * 3 + j), k = typeof al === 'function' ? al(i, j) : al; P.push([X, Y, p]); if (k > .01) D.ball(p ? this.NA : this.CL, X, Y, d * (p ? .37 : .52), k, o.txt === false ? '' : p ? '+' : '−', { tc: '#fff', ts: 1.25 }); } return P; },
  /* a flat metal lattice without electrons. etrange = { 'i,j': colour } , trous = [[i, j]] small atoms between four others */
  atomes(x, y, nx, ny, d, t, c, o = {}) { const al = o.al ?? 1; if (al < .01) return; const X = (i, j) => x + (i - (nx - 1) / 2) * d + (o.dx ? o.dx(j) : 0) + .02 * Math.sin(t * 8 + i * 2 + j * 5), Y = j => y + (j - (ny - 1) / 2) * d; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const e = o.etrange && o.etrange(i, j) || 0; D.ball(e > .5 ? o.ce : c, X(i, j), Y(j), d * (e > .5 ? L(.47, .58, seg(e, .5, 1)) : .47), al, ''); } if (o.trous) for (const [i, j, k] of o.trous) if (k > .01) D.ball(this.C, (X(i, j) + X(i + 1, j + 1)) / 2, (Y(j) + Y(j + 1)) / 2 + (1 - k) * 2.2, d * .22, al * cl(k * 3), ''); },
  /* the crystal in space and the neighbours of one ion */
  voisins(M, i) { const a = M.a[i]; return M.a.map((b, j) => [j, Math.hypot(a[1] - b[1], a[2] - b[2], a[3] - b[3])]).filter(q => q[1] > .1 && q[1] < 1.4).map(q => q[0]); },
  /* a tank with ions: e = 0 crystal, 1 melted */
  bain(x, y, w, h, t, o) { const al = o.al, nx = o.nx || 6, ny = o.ny || 3, d = (w - .5) / nx; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const p = mod(i + j, 2) === 0, a = [(i - (nx - 1) / 2) * d, -h / 2 + (j + .55) * d], n = j * nx + i, b = [cl(a[0] + .85 * d * Math.sin(t * 1.1 + n * 2.4) + .3 * d * Math.sin(t * 1.9 + n), -w / 2 + d * .55, w / 2 - d * .55), cl(a[1] + .6 * d * Math.sin(t * 1.3 + n * 1.7 + 1), -h / 2 + d * .5, h / 2 - d * .5)], q = mix(a, b, o.e), s = .02 + .05 * o.e; D.ball(p ? CR.NA : CR.CL, x + q[0] + s * Math.sin(t * 9 + n * 2), y + q[1] + s * Math.cos(t * 8 + n), d * (p ? .36 : .50), al, p ? '+' : '−', { tc: '#fff', ts: 1.2 }); } }
};

function creerFilm({ at, SC, _, LG }) {
  const A = (n, L_) => Object.fromEntries(L_.map(([i, m]) => [m, at(n, i, m)])), dbt = (n, i = 0) => SC[n].beats[i].t0;
  const T0 = A(0, [[0, 'sel'], [0, 'casse'], [1, 'cuivre'], [1, 'aplatit'], [2, 'cristaux'], [2, 'tient']]), T1 = A(1, [[0, 'donne'], [0, 'na'], [0, 'cl'], [1, 'toutes'], [1, 'reseau'], [2, 'six'], [2, 'na6'], [3, 'molecule'], [3, 'proportion']]), T2 = A(2, [[0, 'fort'], [0, 'chauffer'], [1, 'proches'], [1, 'naf'], [1, 'nacl'], [2, 'charge'], [2, 'deux'], [3, 'mgo']]), T3 = A(3, [[0, 'dur'], [1, 'glisser'], [1, 'cran'], [2, 'face'], [2, 'repoussent'], [3, 'rangees'], [3, 'plates']]),
    T4 = A(4, [[0, 'solide'], [0, 'eteinte'], [1, 'fond'], [1, 'allume'], [2, 'eau'], [2, 'entourent']]), T5 = A(5, [[0, 'quittent'], [0, 'tout'], [1, 'mer'], [1, 'liaison'], [2, 'pile'], [2, 'avancent'], [3, 'sodium'], [3, 'magnesium']]), T6 = A(6, [[0, 'cuivre'], [0, 'glisse'], [1, 'casse'], [2, 'mall'], [2, 'alu'], [3, 'duct'], [3, 'fil']]), T7 = A(7, [[0, 'bronze'], [0, 'etain'], [1, 'acier'], [1, 'carbone'], [2, 'bloquent'], [2, 'alliage']]), TB = A('bilan', [[0, 'ionique'], [0, 'cassant'], [1, 'metal'], [1, 'plie']]);
  const CUBE = St.cristal('nacl', { n: 4 }), iNa = 2 * 16 + 1 * 4 + 1, iCl = 1 * 16 + 1 * 4 + 1, ptFr = n => LG === 'en' ? n.replace(/(\d) (\d)/, '$1,$2') : n;

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, b2 = dbt(0, 2), a = fen(t, s, b2), b = fen(t, b2);
      if (a > 0) {
        const G = v ? [[-.6, 1.0], [-.6, -4.0]] : [[-5.6, -2.0], [5.0, -2.0]], z = v ? .95 : 1.15, k = seg(t, T0.casse - .45, T0.casse - .1), e = seg(t, T0.casse - .1, T0.casse + .7), k2 = seg(t, T0.aplatit - .45, T0.aplatit - .1), e2 = seg(t, T0.aplatit - .12, T0.aplatit + .15), ac = a * app(t, T0.cuivre - .5);
        for (const [i, [x, y]] of G.entries()) D.plaque(x + .4, y - 1.45 * z, 7.2 * z, .32, '#aeb8cc', i ? ac : a, .1);
        { const [x, y] = G[0], c = '#dfe8f6'; if (e <= 0) St.brique(x, y - .05, 2.4 * z, 2.4 * z, 1.5 * z, c, a); else for (let i = 0; i < 9; i++) { const u = (i % 3 - 1), w = Math.floor(i / 3), r = .42 + .25 * hasard(i + 4), q = ez(e), X = x + u * L(.8, 1.45 + .4 * w, q) * z + (w - 1) * .5 * z, Y = L(y + (w - 1) * .8 * z, y - 1.25 * z + r * .45 * z + (w === 2 && u === 0 ? .55 : 0), q) + 1.4 * q * (1 - q) * hasard(i); D.tourne(X, Y, (1 - q) * 0 + q * (hasard(i + 9) - .5) * .5, () => St.brique(X, Y, r * 1.7 * z, r * 1.25 * z, r * .8 * z, c, a)); } St.marteau(x + .15 * z, y + (1.45 - .55 * e) * z, k, a, 1.25 * z); D.big(_('sel', 'salt'), x - (v ? 3.6 : 3.4), y, .56, a * app(t, T0.sel), { note: false }); }
        { const [x, y] = G[1], w = L(2.4, 4.6, e2), h = L(1.5, .62, e2); if (ac > 0) { St.brique(x, y - 1.3 * z + h * z / 2, w * z, h * z, 1.5 * z, '#d5834a', ac); St.marteau(x + .15 * z, y + (-1.3 + h + .3) * z, k2, ac, 1.25 * z); D.big(_('cuivre', 'copper'), x - (v ? 3.6 : 3.8), y + (v ? 0 : .2), .56, ac, { note: false }); } }
      }
      if (b > 0) {
        const G = v ? [[0, 2.9], [0, -2.9]] : [[-5.4, 0], [5.4, 0]], d = v ? .98 : 1.12, nx = v ? 8 : 7, ny = v ? 4 : 5; CR.ions(...G[0], nx, ny, d, t, { al: b }); St.mer(...G[1], nx, ny, d, t, { al: b });
        const k = b * app(t, T0.tient - .3); lab(_('des ions contraires', 'opposite ions'), G[0][0], G[0][1] - (v ? 2.45 : 3.45), k, P_.violet, .52); lab(_('une mer d’électrons', 'a sea of electrons'), G[1][0], G[1][1] - (v ? 2.45 : 3.45), k, P_.or, .52);
      }
    },

    1(t) {
      const v = D.v, s = SC[1].t0, b1 = dbt(1, 1), b2 = dbt(1, 2), b3 = dbt(1, 3), a = fen(t, s, b1), b = fen(t, b1, b2), c = fen(t, b2, b3), d = fen(t, b3);
      if (a > 0) {
        const k = seg(t, T1.donne - .5, T1.donne + .7), q = ez(k), x = v ? 2.75 : 4.2, y = v ? .3 : 0, z = v ? .78 : 1, r1 = L(1.95, 1.15, ez(seg(t, T1.donne, T1.na))) * z, r2 = L(1.45, 2.0, ez(seg(t, T1.donne + .3, T1.cl))) * z;
        D.ball(CR.NA, -x, y, r1, a, ''); D.ball(CR.CL, x, y, r2, a, ''); D.big(k > .6 ? 'Na⁺' : 'Na', -x, y, 1.0 * z, a, { c: '#fff', note: false }); D.big(k > .9 ? 'Cl⁻' : 'Cl', x, y, 1.0 * z, a, { c: '#fff', note: false });
        for (let i = 0; i < 7; i++) { const w = i * .8976 + .45 + t * .25, R = r2 + .32; St.e(x + R * Math.cos(w), y + R * Math.sin(w), a, .17 * z); }
        { const w = t * .9 + .4, R = r1 + .32, p = [-x + R * Math.cos(w), y + R * Math.sin(w)], w2 = 7 * .8976 + .45 + t * .25, R2 = r2 + .32, f = [x + R2 * Math.cos(w2), y + R2 * Math.sin(w2)], m = mix(p, f, q); St.e(m[0], m[1] + 2.6 * q * (1 - q) * 2, a, .22 * z); if (k > 0 && k < 1) D.ball_([m[0], m[1] + 5.2 * q * (1 - q)], .42, GOLD, a * .35); }
        lab(_('ion positif', 'positive ion'), -x, y - 2.8 * z - .3, a * app(t, T1.na), P_.violet, .5); lab(_('ion négatif', 'negative ion'), x, y - 2.8 * z - .3, a * app(t, T1.cl), P_.vert, .5);
      }
      if (b > 0) {
        const g = seg(t, T1.reseau - 1.0, T1.reseau + .5), d_ = v ? 1.2 : 1.25, nx = v ? 7 : 13, ny = v ? 7 : 5, m = [(nx - 1) / 2, (ny - 1) / 2], far = Math.hypot(...m) + .5, par = (m[0] + m[1]) % 2 === 0; const o = i => mod(i, 2); const k0 = 1 - seg(g, 0, .3);
        CR.ions(0, 0, nx, ny, d_, t, { al: (i, j) => { const r = Math.hypot(i - m[0], j - m[1]); return b * (r < .1 ? 1 : seg(g * far, r - .8, r)); } });
        if (k0 > 0) for (let i = 0; i < 8; i++) { const w = i * .7854, e = b * k0 * seg(t, T1.toutes - .5 + i * .05, T1.toutes + i * .05); D.arrow(.75 * Math.cos(w), .75 * Math.sin(w), (2.3 + .15 * Math.sin(t * 4)) * Math.cos(w), (2.3 + .15 * Math.sin(t * 4)) * Math.sin(w), e, par ? CR.PLUS : CR.MOINS, .15); }
      }
      if (c > 0) {
        const f = seg(t, T1.na6 - .5, T1.na6 + .1), z = v ? 1.32 : 1.06, x = 0, y = v ? .5 : 0, ry = .55 + .30 * Math.sin((t - b2) * .55), foc = i => i === iNa ? 1 - f : i === iCl ? f : 0, vN = CR.voisins(CUBE, iNa), vC = CR.voisins(CUBE, iCl), k = seg(t, T1.six - 1.4, T1.six - .6), al = i => { const q = Math.max(foc(i), vN.includes(i) ? 1 - f : 0, vC.includes(i) ? f : 0); return c * L(1, L(.10, 1, q), k); };
        const P = Ch.mol3(CUBE, x, y, { z, ry, rx: .32, al, r: 1.35, lettres: false, ombre: false, brume: k > .5 ? .1 : .34, liens: () => 0 });
        if (k > 0) { const de = (i, V, a) => { if (a < .02) return; for (const j of V) D.ligne([[P[i].x, P[i].y], [P[j].x, P[j].y]], '#c9187a', .09, a * .9, { tirets: 1 }); }; de(iNa, vN, c * k * (1 - f)); de(iCl, vC, c * k * f); for (const [i, q, n] of [[iNa, 1 - f, 'Na⁺'], [iCl, f, 'Cl⁻']]) if (q > .02) { D.ball(i === iNa ? CR.NA : CR.CL, P[i].x, P[i].y, P[i].r, c * k * q, '', {}); D.big(n, P[i].x, P[i].y, i === iNa ? .52 : .66, c * k * q, { c: '#fff', note: false }); } }
        lab(f > .5 ? _('6 voisins Na⁺', '6 Na⁺ neighbours') : _('6 voisins Cl⁻', '6 Cl⁻ neighbours'), v ? 0 : 7.0, v ? -4.7 : 0, c * app(t, T1.six - .1) * Math.abs(1 - 2 * f), f > .5 ? P_.violet : P_.vert, .56);
      }
      if (d > 0) {
        const k = app(t, T1.proportion - .6), G = v ? [[0, 3.0], [0, -1.6]] : [[L(0, -6.4, ez(k)), .2], [3.6, .2]], x = G[0][0], y = G[0][1], z = v ? 1 : L(1.25, .95, k); D.ligne([[x - .9 * z, y], [x + .9 * z, y]], '#6a7388', .26 * z, d); D.ball(CR.NA, x - 1.05 * z, y, .85 * z, d, 'Na', { tc: '#fff' }); D.ball(CR.CL, x + 1.05 * z, y, 1.2 * z, d, 'Cl', { tc: '#fff' }); const q = d * app(t, T1.molecule + .1); D.croix(x + .1, y, 1.7 * z, q);
        CR.ions(...G[1], v ? 8 : 9, v ? 4 : 5, v ? 1.12 : 1.2, t, { al: d * k }); lab(_('1 Na⁺ pour 1 Cl⁻', '1 Na⁺ for 1 Cl⁻'), G[1][0], v ? -4.9 : -3.75, d * app(t, T1.proportion), P_.or, .54);
      }
    },

    2(t) {
      const v = D.v, s = SC[2].t0, b1 = dbt(2, 1), a = fen(t, s, b1), b = fen(t, b1);
      if (a > 0) {
        const h = seg(t, T2.chauffer - .7, T2.chauffer + 1.6), f = seg(t, T2.chauffer + .5, T2.chauffer + 2.6), nx = v ? 7 : 12, ny = 4, d = v ? 1.25 : 1.3, y = v ? .9 : .7, w = v ? 10 : 18; CR.ions(0, y, nx, ny, d, t, { al: a, chaud: .025 + .13 * h, dx: (j, i) => f * 1.1 * Math.sin(t * 1.1 + i * 1.7 + j * 2.3) * (.3 + j * .25), dy: (j, i) => f * .5 * Math.sin(t * 1.3 + i * 2.9 + j) - f * .12 * j });
        const n = v ? 3 : 5; for (let i = 0; i < n; i++) Ch.flamme((i - (n - 1) / 2) * w / n * .9, v ? -4.3 : -3.9, v ? 2.0 : 1.7, t + i * .37, a * h);
        const q = a * app(t, T2.fort - .4) * (1 - app(t, T2.chauffer - .5)); if (q > 0) for (let j = 0; j < ny; j++) for (let i = 0; i < nx - 1; i++) LQt([(i - (nx - 1) / 2 + .39) * d, y + (j - 1.5) * d], [(i - (nx - 1) / 2 + .61) * d, y + (j - 1.5) * d], q);
        function LQt(p, r, al) { D.ligne([p, r], '#c9187a', .13, al); }
      }
      if (b > 0) {
        const R = [['NaF', '#9a63e0', 102, '#6fcf5a', 133, 996, T2.naf, '+', '−'], ['NaCl', '#9a63e0', 102, CR.CL, 181, 801, T2.nacl, '+', '−'], ['MgO', '#3f7fd8', 72, '#e2483a', 140, 2825, T2.mgo, '2+', '2−']], tw = [T2.proches - .8, T2.proches - .5, T2.deux - 1.2], u = v ? .0062 : .0068;
        R.forEach(([n, c1, r1, c2, r2, T, m, q1, q2], i) => { const y = v ? 4.1 - i * 3.55 : 2.75 - i * 2.75, x = v ? -2.7 : -7.0, k = b * app(t, tw[i]), D_ = (r1 + r2) * u, x1 = x - D_ / 2, x2 = x + D_ / 2; D.ball(c1, x1 - (r2 - r1) * u / 2, y, r1 * u, k, q1, { tc: '#fff', ts: 1.15 }); D.ball(c2, x2 - (r2 - r1) * u / 2, y, r2 * u, k, q2, { tc: '#fff', ts: .9 }); D.big(n, v ? 3.0 : -3.5, v ? y + .4 : y, .72, k, { note: false });
          const e = seg(t, m - .5, m + (i === 2 ? 1.0 : .4)), W = T / 2825 * (v ? 9.4 : 10.2) * ez(e), X = v ? -4.9 : -2.2, yb = v ? y - 1.65 : y; if (e > 0) { D.plaque(X + W / 2, yb, W, v ? .6 : .85, melange('#f3b44a', '#d8322a', cl((T - 700) / 2100)), k, .12); D.big(ptFr(i === 2 ? '2 825 °C' : T + ' °C'), v && i === 2 ? X + W - 1.3 : X + W + .25, yb + (v && i === 2 ? .75 : 0), .56, k * app(t, m), v && i === 2 ? { note: false } : { al: 'left', note: false }); } });
        const q = b * app(t, T2.deux) * (1 - app(t, T2.mgo - .2)); lab(_('charges doubles', 'double charges'), v ? 2.9 : 1.4, v ? 4.1 - 7.1 - .75 : -2.75, q, P_.or, .52);
      }
    },

    3(t) {
      const v = D.v, s = SC[3].t0, b3 = dbt(3, 3), a = fen(t, s, b3), c = fen(t, b3);
      if (a > 0) {
        const nx = v ? 6 : 10, ny = v ? 5 : 5, d = v ? 1.2 : 1.32, x0 = v ? .1 : .7, y0 = v ? -.6 : -.3, g = seg(t, T3.glisser - .2, T3.cran), k = seg(t, T3.glisser - .7, T3.glisser - .2), r = ez(seg(t, T3.repoussent - .3, T3.repoussent + .9)), J = 3, gl = ez(g) * d, up = j => j >= J ? 1 : 0, hy = y0 + (3.5 - (ny - 1) / 2) * d;
        const P = CR.ions(x0, y0, nx, ny, d, t, { al: a, dx: j => up(j) * (gl + r * .7), dy: (j, i) => up(j) * r * (.85 + .05 * (i - nx / 2)) });
        const f = a * app(t, T3.face - .4) * (1 - .3 * r); if (f > 0) for (let i = 1; i < nx; i++) { const p = P[(J - 1) * nx + i], q = P[J * nx + i - 1], w = .16 + .05 * Math.sin(t * 8); D.ball_([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], w + .12, '#ffffff', f * (1 - r)); D.ball_([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], w + .05, '#ff3b2e', f * (1 - r)); }
        if (r > .05 || f > 0) for (const i of v ? [1, 3, 5] : [2, 5, 8]) { const p = P[(J - 1) * nx + i], q = P[J * nx + i - 1], e = a * app(t, T3.repoussent - .3); D.arrow(q[0], q[1] + .3, q[0], q[1] + 1.7, e, '#c2262e', .22); D.arrow(p[0], p[1] - .3, p[0], p[1] - 1.7, e, '#c2262e', .22); }
        const u = a * app(t, T3.dur - .3) * (1 - app(t, T3.glisser - 1.2)); if (u > 0) { const i = v ? 2 : 4, p = P[2 * nx + i]; D.ball_(p, d * .37 + .2, GOLD, u * .6); D.ball(CR.NA, p[0], p[1], d * .37, u, '+', { tc: '#fff', ts: 1.25 }); for (const [e, h] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) D.ligne([[p[0] + e * d * .33, p[1] + h * d * .33], [p[0] + e * d * .62, p[1] + h * d * .62]], '#c9187a', .17, u); }
        St.coup(x0 - (nx - 1) / 2 * d - .42 * d + Math.min(gl, .6 * d), hy, k, a * app(t, T3.glisser - 1.2) * (1 - app(t, T3.face + .3)), v ? .8 : 1.05);
      }
      if (c > 0) {
        const k = ez(seg(t, T3.rangees - .8, T3.plates)), M = St.cristal('nacl', { t: [4, 2, 4] }), z = v ? 1.22 : .88, y = .1, o = { z, ry: .62 + .12 * Math.sin((t - b3) * .6), rx: .34, al: c, r: 1.5, lettres: false, ombre: false, liens: () => 0 }, dy = z * 1.35 + 1.1 * k; Ch.mol3(M, -.5 * k, y - dy, { ...o, c: undefined }); Ch.mol3(M, .7 * k, y + dy, o); if (!v) { const e = c * app(t, T3.plates - .2); lab(_('faces plates', 'flat faces'), 7.2, .1, e, P_.or, .54); D.arrow(5.4, .1, 3.4, .1, e, INK, .1); }
      }
    },

    4(t) {
      const v = D.v, s = SC[4].t0, b1 = dbt(4, 1), b2 = dbt(4, 2), X = v ? [0, 0, 0] : [-6.9, 0, 6.9], W = v ? 7.6 : 5.7, H = v ? 3.7 : 2.9, y = v ? -2.0 : -1.2, al = v ? [fen(t, s, b1), fen(t, b1, b2), fen(t, b2)] : [fen(t, s), fen(t, b1), fen(t, b2)], K = [0, seg(t, T4.allume - .4, T4.allume), app(t, T4.eau + .9)], h = v ? 4.2 : 2.9;
      al.forEach((a, i) => { if (a < .01) return; const x = X[i], hh = i ? H : H * .98; Ch.boite(x, y, W, H, a, i === 2 ? 'rgba(170,214,250,.65)' : i === 1 ? 'rgba(255,214,150,.45)' : '#ffffff');
        const e = i === 1 ? seg(t, T4.fond - .4, T4.fond + 1.0) : 0; if (i < 2) { CR.bain(x, y, W, hh, t, { al: a, e, nx: 6, ny: 3 }); if (i === 1) for (const q of [-1, 0, 1]) Ch.flamme(x + q * W * .3, y - H / 2 - (v ? 1.35 : 1.3), v ? 1.25 : 1.15, t + q, a * seg(t, b1 + .1, T4.fond), true); }
        else { const N = v ? [[-2.6, .9], [-.9, -.95], [.9, .9], [2.6, -.9]] : [[-1.95, .62], [-.68, -.55], [.68, .60], [1.95, -.55]], z = v ? .42 : .32, en = seg(t, T4.eau - .3, T4.entourent + .3); N.forEach(([p, q], n) => { const pos = n % 2 === 0, Q = Ch.vol(n + 40, t, .5, .35, .25), xx = x + p + Q[0], yy = y + q + Q[1], r = pos ? .27 : .38; for (let m = 0; m < 4; m++) { const w = m * 1.5708 + .5 + n * .2 + .15 * Math.sin(t + n + m), rr = L(1.0, r + .38, ez(en)) * (v ? 1.15 : 1); Ch.mol3('eau', xx + rr * Math.cos(w), yy + rr * Math.sin(w), { z, rz: pos ? w - Math.PI / 2 : w + Math.PI / 2, al: a * seg(en, .1, .6), lettres: false, ombre: false }); } D.ball(pos ? CR.NA : CR.CL, xx, yy, r * (v ? 1.15 : 1), a, pos ? '+' : '−', { tc: '#fff', ts: 1.2 }); }); }
        St.testeur(x, y + H / 2 - .75, h, W * .27, K[i], a, t); lab([_('solide', 'solid'), _('fondu', 'molten'), _('dissous', 'dissolved')][i], x, i === 1 ? y + H / 2 + (v ? .75 : .6) : y - H / 2 - (v ? .8 : .7), i === 1 ? a * app(t, T4.fond) : a, [P_.gris, P_.or, P_.eau][i], .5); });
    },

    5(t) {
      const v = D.v, s = SC[5].t0, b2 = dbt(5, 2), b3 = dbt(5, 3), a = fen(t, s, b3), c = fen(t, b3);
      if (a > 0) {
        const nx = v ? 6 : 10, ny = v ? 4 : 4, d = v ? 1.55 : 1.42, w = nx * d, h = ny * d, y0 = v ? 1.2 : L(0, .7, ez(app(t, b2 - .1))), k = seg(t, T5.quittent - .5, T5.tout + .2), pl = app(t, b2), cu = seg(t, T5.pile, T5.avancent), dr = t < T5.pile ? 0 : (t - T5.pile) * .9 * cu;
        D.plaque(0, y0, w + .25, h + .2, '#ffeeb0', a * app(t, T5.mer - .4) * .85, .15);
        for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) D.ball(CR.CU, (i - (nx - 1) / 2) * d + .03 * Math.sin(t * 9 + i * 2 + j * 5), y0 + (j - (ny - 1) / 2) * d + .03 * Math.cos(t * 8 + i * 3 + j), d * .31, a, k > .5 ? '+' : '', { tc: '#fff' });
        for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const n = j * nx + i, w0 = t * 2 + n * 1.7, p = [(i - (nx - 1) / 2) * d + d * .43 * Math.cos(w0), (j - (ny - 1) / 2) * d + d * .43 * Math.sin(w0)], q = Ch.vol(n + 5, t, w, h, 1.5), e = ez(seg(k, n % 7 * .06, .6 + n % 7 * .06)), f = [mod(q[0] + w / 2 + dr, w) - w / 2, q[1]], m = mix(p, f, e); St.e(m[0], y0 + m[1], a, .15); }
        lab(_('liaison métallique', 'metallic bond'), 0, v ? 5.0 : 3.75, a * app(t, T5.liaison - .2) * (1 - pl), P_.or, .54);
        if (pl > 0) { const q = a * pl, Y = v ? -4.4 : -3.45, X = w / 2 + (v ? .4 : .7), F = [[X, y0], [X, Y], [-X, Y], [-X, y0]]; D.ligne([[w / 2 + .1, y0], [X, y0], [X, Y], [0, Y]], '#4a5268', .10, q); D.ligne([[-w / 2 - .1, y0], [-X, y0], [-X, Y], [0, Y]], '#4a5268', .10, q); St.pile(0, Y, v ? 2.4 : 2.6, q); if (cu > 0) for (const e of [-1, 1]) for (let i = 0; i < 4; i++) { const u = mod(i / 4 + dr * .12, 1), xx = e > 0 ? L(X, 1.6, u) : L(-1.6, -X, u); St.e(xx, Y, q * cu, .12); } if (!v) for (const xx of [-1, 1]) D.arrow(xx * 3.2 - 1.0, 3.93, xx * 3.2 + 1.0, 3.93, q * app(t, T5.avancent - .1), '#1f55e0', .16); else D.arrow(-1.3, 4.9, 1.3, 4.9, q * app(t, T5.avancent - .1), '#1f55e0', .16); }
      }
      if (c > 0) {
        const G = v ? [[-1.9, 2.95], [-1.9, -2.3]] : [[-6.0, .3], [3.2, .3]], N = [['sodium', 1, 98, '#9a8fd0', T5.sodium, 'Na'], ['magnésium', 2, 650, '#6f86c8', T5.magnesium, 'Mg']]; G.forEach(([x, y], i) => { const [n, e, T, col, m] = N[i], q = c * app(t, m - 1.0), nx = 4, ny = v ? 3 : 4, d = v ? 1.4 : 1.45; St.mer(x, y, nx, ny, d, t, { al: q, c: col, e: nx * ny * e, txt: e > 1 ? '2+' : '+', graine: i * 40, re: .13 }); D.big(LG === 'en' && i ? 'magnesium' : n, x, y + (v ? -2.75 : -3.75), .56, q, { note: false }); const X = x + (v ? 4.6 : 4.0), h = v ? 3.8 : 5.2, yb = y - h / 2 - .1; Ch.thermometre(X, yb, h, .03 + .85 * T / 750 * seg(t, m, m + .8), { al: q, w: v ? .075 : .06 }); D.big(T + ' °C', X, yb + h + .55, .5, q * app(t, m + .5), { c: '#c2261e', note: false }); });
      }
    },

    6(t) {
      const v = D.v, s = SC[6].t0, b2 = dbt(6, 2), b3 = dbt(6, 3), a = fen(t, s, b2), b = v ? fen(t, b2, b3) : fen(t, b2), c = fen(t, b3);
      if (a > 0) {
        const nx = v ? 5 : 10, ny = 4, d = v ? 1.4 : 1.5, x0 = v ? .1 : .6, y0 = v ? 0 : -.1, k = seg(t, T6.glisse - .75, T6.glisse - .2), g = ez(seg(t, T6.glisse - .2, T6.glisse + .7)) * d; St.mer(x0, y0, nx, ny, d, t, { al: a, glisse: j => j >= 2 ? g : 0, re: .14 });
        St.coup(x0 - nx / 2 * d - .1 + Math.min(g, .6 * d), y0 + d, k, a * app(t, T6.glisse - 1.4) * (1 - app(t, T6.glisse + 1.4)), v ? .8 : 1.05); lab(_('toujours tenus', 'still held'), x0, y0 - (v ? 3.8 : 3.75), a * app(t, T6.casse - .1), P_.vert, .54);
      }
      if (b > 0) {
        const x = v ? 0 : L(0, -5.6, ez(app(t, b3 - .1))), y = v ? .4 : .3, z = v ? .86 : 1, w = t * 1.6, k = seg(t, T6.mall - .8, T6.alu + .4), l = L(.3, 5.0, k) * z, g = D.g, R = 1.5 * z, e = .14 * z;
        D.plaque(x - 2.7 * z, y, 4.6 * z, 1.5 * z, '#c4cad6', b, .06); D.plaque(x - 2.7 * z, y + .55 * z, 4.6 * z, .22 * z, '#e8ecf3', b, .04); D.ligne([[x - .5 * z, y - .75 * z], [x + .15 * z, y - e], [x + .15 * z, y + e], [x - .5 * z, y + .75 * z]], '#c4cad6', .02, b, { ferme: 1, plein: '#c4cad6' }); D.plaque(x + l / 2, y, l, 2 * e, '#c4cad6', b, .02);
        for (const q of [1, -1]) { const yy = y + q * (R + e); D.ball('#6f7c97', x, yy, R, b, ''); for (let i = 0; i < 4; i++) { const u = -q * w + i * 1.5708; D.ligne([[x + R * .35 * Math.cos(u), yy + R * .35 * Math.sin(u)], [x + R * .8 * Math.cos(u), yy + R * .8 * Math.sin(u)]], '#b9c3d6', .10 * z, b); } }
        D.arrow(x - 4.4 * z, y - 1.5 * z, x - 2.6 * z, y - 1.5 * z, b, INK, .13); lab(_('malléable : en feuilles', 'malleable: into sheets'), x, v ? -4.4 : -3.75, b * app(t, T6.mall), P_.or, .52);
      }
      if (c > 0) {
        const x = v ? 0 : 5.4, y = v ? .4 : .3, z = v ? .92 : 1, k = seg(t, T6.duct - .8, T6.fil + .4), l = L(.2, 3.9, k) * z, m = mod(t * .8, .6);
        D.ligne([[x - 4.2 * z, y - .8 * z], [x - .9 * z, y - .8 * z], [x + .5 * z, y - .13 * z], [x + .5 * z, y + .13 * z], [x - .9 * z, y + .8 * z], [x - 4.2 * z, y + .8 * z]], CR.CU, .02, c, { ferme: 1, plein: CR.CU }); D.plaque(x - 2.55 * z, y + .42 * z, 3.3 * z, .2 * z, '#efb287', c, .04); D.plaque(x + .4 * z + l / 2, y, l, .26 * z, CR.CU, c, .04); D.plaque(x + .4 * z + l / 2, y + .05 * z, l, .06 * z, '#efb287', c, .02);
        for (const q of [1, -1]) D.ligne([[x - 1.0 * z, y + q * .86 * z], [x - 1.0 * z, y + q * 2.1 * z], [x + .62 * z, y + q * 2.1 * z], [x + .62 * z, y + q * .17 * z], [x + .45 * z, y + q * .17 * z], [x - .9 * z, y + q * .84 * z]], '#4e5a75', .04, c, { ferme: 1, plein: '#7a87a3' });
        D.arrow(x + 1.6 * z, y - 1.0 * z, x + 3.6 * z, y - 1.0 * z, c, INK, .13); lab(_('ductile : en fil', 'ductile: into wire'), x, v ? -4.4 : -3.75, c * app(t, T6.duct), P_.or, .52);
      }
    },

    7(t) {
      const v = D.v, s = SC[7].t0, b1 = dbt(7, 1), b2 = dbt(7, 2), G = v ? [[0, 3.0], [0, -2.5]] : [[-5.3, .3], [5.5, .3]], d = v ? 1.12 : 1.16, nx = v ? 7 : 7, ny = v ? 4 : 5, a = fen(t, s, b2), c = fen(t, b2);
      const rempl = (i, j) => [[1, 1], [4, 3], [5, 0], [2, 3]].some(q => q[0] === i && q[1] === j) || (!v && i === 3 && j === 2) ? 1 : 0;
      if (a > 0) {
        const k = seg(t, T7.etain - .5, T7.etain + .7), e = a * app(t, b1 - .1), T_ = [[1, 1], [3, 0], [5, 2], [2, 2]].concat(v ? [] : [[4, 3], [0, 3]]); CR.atomes(...G[0], nx, ny, d, t, CR.CU, { al: a, ce: CR.SN, etrange: (i, j) => rempl(i, j) * seg(k, i * .08, i * .08 + .5) });
        CR.atomes(...G[1], nx, ny, d, t, CR.FE, { al: e, trous: T_.map(([i, j], n) => [i, j, ez(seg(t, T7.carbone - .6 + n * .12, T7.carbone + .1 + n * .12))]) });
        const yl = v ? -2.6 : -3.6; D.big(_('bronze : cuivre et étain', 'bronze: copper and tin'), G[0][0], G[0][1] + yl, .5, a * app(t, T7.etain), { note: false }); D.big(_('acier : fer et carbone', 'steel: iron and carbon'), G[1][0], G[1][1] + yl, .5, e * app(t, T7.carbone), { note: false });
      }
      if (c > 0) {
        const g1 = ez(seg(t, T7.bloquent - .9, T7.bloquent + .6)) * d * 1.0, f = seg(t, T7.bloquent - .9, T7.bloquent + .2), g2 = .16 * d * Math.sin(f * Math.PI) + .04 * d * f, J = v ? 2 : 3; CR.atomes(...G[0], nx, ny, d, t, CR.CU, { al: c, dx: j => j >= J ? g1 : 0 }); CR.atomes(...G[1], nx, ny, d, t, CR.CU, { al: c, ce: CR.SN, etrange: (i, j) => rempl(i, j), dx: j => j >= J ? g2 : 0 });
        const w = nx / 2 * d, q = c * app(t, T7.bloquent - 1.0); G.forEach(([x, y], i) => D.arrow(x - w - (v ? 1.2 : 1.35), y + (J + .5 - (ny - 1) / 2) * d, x - w - .22, y + (J + .5 - (ny - 1) / 2) * d, q, '#c9187a', v ? .2 : .28)); const yl = v ? -2.6 : -3.6; D.big(_('cuivre pur : mou', 'pure copper: soft'), G[0][0], G[0][1] + yl, .5, c, { note: false }); D.big(_('bronze : dur', 'bronze: hard'), G[1][0], G[1][1] + yl, .5, c, { note: false });
      }
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, b1 = dbt('bilan', 1), al = fen(t, s), G = v ? [[0, 3.1], [0, -2.4]] : [[-5.5, .2], [5.5, .2]], d = v ? 1.05 : 1.15, nx = 7, ny = v ? 4 : 5, r = ez(seg(t, TB.cassant - .4, TB.cassant + .7)), J = v ? 2 : 3, b = al * app(t, b1), p = seg(t, TB.plie - .5, TB.plie + .8), am = .75 * ez(p) * (1 + .06 * Math.sin(t * 2));
      CR.ions(...G[0], nx, ny, d, t, { al, dx: j => j >= J ? r * d * 1.1 : 0, dy: j => j >= J ? r * .75 - (v ? .35 * r : 0) : v ? -.25 * r : 0 }); const yl = v ? -2.55 : -3.85; lab(_('ionique : cassant', 'ionic: brittle'), G[0][0], G[0][1] + yl - (v ? .25 : 0), al * app(t, TB.ionique), P_.violet, .52);
      if (b > 0) { const [x, y] = G[1], f = X => am * (1 - (X / (nx * d / 2)) ** 2) * 1.0 - am * .4; const w = nx * d, h = ny * d, P = []; for (let i = 0; i <= 24; i++) { const X = -w / 2 + w * i / 24; P.push([x + X, y + h / 2 + f(X)]); } for (let i = 24; i >= 0; i--) { const X = -w / 2 + w * i / 24; P.push([x + X, y - h / 2 + f(X)]); } D.ligne(P, '#ffeeb0', .1, b * .9, { ferme: 1, plein: '#ffeeb0' }); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const X = (i - (nx - 1) / 2) * d; D.ball(CR.CU, x + X, y + (j - (ny - 1) / 2) * d + f(X), d * .33, b, '+', { tc: '#fff' }); } for (let i = 0; i < nx * ny; i++) { const q = Ch.vol(i + 9, t, w, h, 1.5); St.e(x + q[0], y + q[1] + f(q[0]), b, .13); } lab(_('métallique : malléable', 'metallic: malleable'), x, y + yl - (v ? .1 : 0), b * app(t, TB.metal), P_.or, .52); }
    }
  };
}
const PLANCHES = {};
