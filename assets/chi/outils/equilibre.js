/* The drawing tools of strand E (chemical systems and equilibrium). Loaded after chimie.js with outils: 'equilibre' in lecon.js.
   Everything depends on the time only. Units as in D and Ch. */

const Eq = {
  ROUGE: '#ffc9c2', BLEU: '#c6d4ff', VERT: '#c9efd9', OR: '#ffe6b8', EAU: '#cfe6ff', VIOLET: '#ddd2fb', GRIS: '#e4e6ee', BRUN: '#b5541c', SANG: '#a3170c', SCN: '#e0902a',
  _: (fr, en) => LG === 'en' ? en : fr,

  /* ---- time ---- */
  vu: (t, a, b) => seg(t, a, a + .4) * (b == null ? 1 : 1 - seg(t, b - .35, b)),                // visible from a to b
  sc: (t, a, b) => seg(t, a - .1, a + .45) * (b == null ? 1 : 1 - seg(t, b - .35, b + .05)),     // the same for a whole picture
  tot: (t, a) => seg(t, a - .3, a + .15),                                                       // appears just as the word is said
  lab: (s, x, y, al, bg = '#ffffff', size = .5, o = {}) => D.pill(s, x, y, { al, size, bg, ...o }),

  /* ---- numbers: Eq.sci(1.8e-5) = 1,8 × 10⁻⁵ ---- */
  exp: n => [...String(n)].map(c => c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join(''),
  sci(v, d = 1) { if (!v) return '0'; let e = Math.floor(Math.log10(Math.abs(v)) + 1e-9), m = v / 10 ** e; if (+m.toFixed(d) >= 10) { m /= 10; e++; } return Ch.nombre(m, d) + '\u00a0×\u00a010' + this.exp(e); },
  sig(v, s = 3) { if (!v) return '0'; const e = Math.floor(Math.log10(Math.abs(v)) + 1e-9); return e < -3 || e > 4 ? this.sci(v, s - 1) : Ch.nombre(v, Math.max(0, s - 1 - e)); },      // three significant figures

  /* ---- a population that keeps changing ----
     N pairs, n of them formed at this moment. Eq.q(i, N, n, ph) = 0 (apart) to 1 (joined) for the pair i. ph = a number that grows with time: each time it gains 1, one pair forms and one comes apart */
  saut(N) { let k = Math.round(N * .618), g = (a, b) => b ? g(b, a % b) : a; while (k > 1 && g(k, N) > 1) k--; return Math.max(1, k); },
  q(i, N, n, ph, w = .8) { const a = mod(i * this.saut(N) + .37 - ph, N); return ez(a / w) * ez((n - a) / w); },
  /* pushes apart the points that are closer than d: Eq.ecarte([[x, y], ...], d). P[i] = null is left out */
  ecarte(P, d, n = 5) { let Q = P.map(p => p && [...p]); for (let k = 0; k < n; k++) { const M = Q.map(() => [0, 0]); for (let i = 0; i < Q.length; i++) if (Q[i]) for (let j = i + 1; j < Q.length; j++) if (Q[j]) { const x = Q[j][0] - Q[i][0], y = Q[j][1] - Q[i][1], l = Math.hypot(x, y) || .001, f = d - l; if (f > 0) { const s = f * .4 / l; M[i][0] -= x * s; M[i][1] -= y * s; M[j][0] += x * s; M[j][1] += y * s; } } Q = Q.map((q, i) => q && [q[0] + M[i][0], q[1] + M[i][1]]); } return Q; },
  /* a particle that flies straight and bounces, like Ch.vol, but the particles start well spread out */
  vol(i, t, w, h, v = 1) { const a = 6.2832 * mod(i * .381966 + .11, 1), tri = (p, l) => { const m = mod(p, 2 * l); return (m < l ? m : 2 * l - m) - l / 2; }; return [tri(mod(i * .7548777, 1) * w + Math.cos(a) * v * t, Math.max(.01, w)), tri(mod(i * .5698403 + .3, 1) * h + Math.sin(a) * v * t, Math.max(.01, h))]; },
  /* N pairs in a box w x h, n of them joined, plus ka and kb partners left alone. o = { t, ph, v = speed, d = distance once joined, ra, rb = room each one takes }.
     Gives back { P: [{ a: [x, y], b: [x, y], q, r: angle }], A: [[x, y]], B: [[x, y]] } around (0, 0). Nobody overlaps: those that are too close are pushed apart */
  foule(w, h, N, n, o = {}) {
    const t = o.t || 0, v = o.v || 1.2, d = o.d || .8, ra = o.ra || .35, rb = o.rb || ra, ph = o.ph ?? t * .5, L_ = [], W = w - 2 * ra, H = h - 2 * ra, P = [];
    for (let i = 0; i < N; i++) { const q = this.q(i, N, n, ph), c = this.vol(i + .5, t, w - 2 * ra - d, h - 2 * ra - d, v * .7), r = i * 2.4 + t * (.5 + .6 * hasard(i)) * (i % 2 ? 1 : -1), u = [Math.cos(r) * d / 2, Math.sin(r) * d / 2]; P.push({ q, r }); L_.push({ p: mix(this.vol(2 * i, t, W, H, v), [c[0] - u[0], c[1] - u[1]], q), e: ra, l: 2 * i + 1, q }, { p: mix(this.vol(2 * i + 1, t, W, H, v), [c[0] + u[0], c[1] + u[1]], q), e: rb, l: 2 * i, q }); }
    const ka = o.ka || 0, kb = o.kb || 0; for (let i = 0; i < ka + kb; i++) L_.push({ p: this.vol(2 * N + i, t, W, H, v), e: i < ka ? ra : rb, l: -1, q: 0 });
    for (let k = 0; k < 5; k++) { const M = L_.map(() => [0, 0]); for (let i = 0; i < L_.length; i++) for (let j = i + 1; j < L_.length; j++) { const A = L_[i], B = L_[j], x = B.p[0] - A.p[0], y = B.p[1] - A.p[1], l = Math.hypot(x, y) || .001, f = (A.e + B.e - l) * (A.l === j ? 1 - A.q : 1); if (f > 0 && l < A.e + B.e) { const s = f * .36 / l; M[i][0] -= x * s; M[i][1] -= y * s; M[j][0] += x * s; M[j][1] += y * s; } } L_.forEach((A, i) => { const m = A.l < 0 ? M[i] : mix(M[i], [(M[i][0] + M[A.l][0]) / 2, (M[i][1] + M[A.l][1]) / 2], A.q); A.n = [cl(A.p[0] + m[0], -W / 2, W / 2), cl(A.p[1] + m[1], -H / 2, H / 2)]; }); for (const A of L_) A.p = A.n; }
    P.forEach((p, i) => { p.a = L_[2 * i].p; p.b = L_[2 * i + 1].p; if (p.q > .4) p.r = Math.atan2(p.b[1] - p.a[1], p.b[0] - p.a[0]); }); return { P, A: L_.slice(2 * N, 2 * N + ka).map(q => q.p), B: L_.slice(2 * N + ka).map(q => q.p) };
  },

  /* ---- NO₂ (brown) and N₂O₄ (colourless) ---- */
  no2(x, y, r, a = 0, al = 1) { for (const s of [-1, 1]) D.ball('O', x + Math.cos(a + s * 1.17) * r * 1.28, y + Math.sin(a + s * 1.17) * r * 1.28, r * .84, al, ''); D.ball('N', x, y, r, al, ''); },
  n2o4(x, y, r, a = 0, al = 1) { const c = Math.cos(a) * r * .82, s = Math.sin(a) * r * .82; this.no2(x + c, y + s, r, a, al); this.no2(x - c, y - s, r, a + Math.PI, al); },
  /* the gas in a box centred on (x, y): N pairs of NO₂, n joined. The tint follows the number of NO₂ in a unit of area. o.t, o.ph, o.r = size, o.v = speed, o.al, o.fond = false: no box */
  gazNO2(x, y, w, h, N, n, o = {}) {
    const al = o.al ?? 1, r = o.r || .22, t = o.t || 0, c = 2 * (N - n) / (w * h), R = .12 * Math.min(w, h); if (al < .01) return; if (o.fond !== false) D.plaque(x, y, w, h, 'rgba(255,255,255,.55)', al, R); D.plaque(x, y, w, h, this.BRUN, al * cl(c * (o.teinte || 1), 0, .62), o.fond === false ? .02 : R); if (o.fond !== false) D.cadreFin(x, y, w, h, al, '#5f6d8a', .06);
    const F = this.foule(w, h, N, n, { t, ph: o.ph, v: o.v || 1.3, d: r * 1.64, ra: r * 2.05 }), vers = (a, b, q) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * q; F.P.forEach((p, i) => { const l = 6.28 * hasard(i + 3) + t * 1.4; this.no2(x + p.a[0], y + p.a[1], r, vers(l, p.r + Math.PI, p.q), al); this.no2(x + p.b[0], y + p.b[1], r, vers(-l + 1, p.r, p.q), al); });
  },
  /* H₂ + I₂ ⇌ 2 HI in a box: N pairs, k of them turned into two HI (k can be 2.5: a pair is on its way). Atoms never vanish. o.t, o.r = size, o.v = speed, o.al, o.fond = false: no box */
  gazHI(x, y, w, h, N, k, o = {}) {
    const al = o.al ?? 1, r = o.r || .3, t = o.t || 0, l = r * .82, R = .12 * Math.min(w, h); if (al < .01) return; if (o.fond !== false) { D.plaque(x, y, w, h, 'rgba(255,255,255,.55)', al, R); D.plaque(x, y, w, h, '#8a3fc4', al * .26 * (1 - k / Math.max(1, N) * .8), R); D.cadreFin(x, y, w, h, al, '#5f6d8a', .06); }
    const W = w - 4.4 * r, H = h - 4.4 * r, M = [], S = []; for (let i = 0; i < N; i++) { const s = cl(k - (i * this.saut(N)) % N), q = Math.sin(Math.PI * s) ** .7; S.push([s, q]); const c = this.vol(i + .5, t, W, H, (o.v || 1.2) * .7); for (const j of [0, 1]) M.push(mix(this.vol(2 * i + j, t, W, H, o.v || 1.2), [c[0] + (j - .5) * r * 1.6, c[1]], q)); }
    const Q = this.ecarte(M, r * 3.8, 8); S.forEach(([s, q], i) => { const c = mix(Q[2 * i], Q[2 * i + 1], .5), av = s < .5, P = [0, 1].map(j => { const a = hasard(2 * i + j) * 6.28 + t * (.8 + hasard(i + j)) * (j ? -1 : 1), z = Q[2 * i + j]; return [[z[0] + Math.cos(a) * l, z[1] + Math.sin(a) * l], [z[0] - Math.cos(a) * l, z[1] - Math.sin(a) * l]]; }), C = [[-1, 1], [-1, -1], [1, 1], [1, -1]].map(([a, b]) => [c[0] + a * l, c[1] + b * l]);
      const A = av ? [P[0][0], P[0][1], P[1][0], P[1][1]] : [P[0][0], P[1][0], P[0][1], P[1][1]]; ['H', 'H', 'I', 'I'].forEach((e, j) => { const p = mix(A[j], C[j], q); D.ball(e, x + cl(p[0], -w / 2 + r, w / 2 - r), y + cl(p[1], -h / 2 + r, h / 2 - r), r * (e === 'H' ? .66 : 1.05), al, ''); }); });
  },
  /* Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺ seen from very close: N possible pairs, n joined, ka Fe³⁺ and kb SCN⁻ more. o.t, o.ph, o.r, o.al, o.fond = colour of the solution, o.entre(i) = 0 to 1 for the SCN⁻ that arrive from the top */
  FER: '#e8a21c', THIO: '#3f8f86',
  ionsFe(x, y, w, h, N, n, o = {}) {
    const al = o.al ?? 1, r = o.r || .34, F = this.foule(w, h, N, n, { t: o.t || 0, ph: o.ph, v: o.v || .9, d: r * 1.7, ra: r * 1.15, ka: o.ka, kb: o.kb }), R = .12 * Math.min(w, h); if (al < .01) return; D.plaque(x, y, w, h, 'rgba(255,255,255,.75)', al, R); D.plaque(x, y, w, h, o.fond || '#f3d58c', al * .34, R); D.cadreFin(x, y, w, h, al, '#5f6d8a', .06);
    F.P.forEach(p => { if (p.q > .5) D.ligne([[x + p.a[0], y + p.a[1]], [x + p.b[0], y + p.b[1]]], '#c4231b', r * 3.1, al * 1.1 * (p.q - .5)); }); const fe = q => D.ball(this.FER, x + q[0], y + q[1], r, al, r * D.u > 9 ? 'Fe' : '', { tc: '#3a2500', ts: .8 }), sc = (q, i) => { const k = o.entre && i >= 0 ? o.entre(i) : 1; if (k > 0) D.ball(this.THIO, x + q[0], y + L(h / 2 + 1.2, q[1], k), r * .86, al * cl(k * 4), r * D.u > 9 ? 'SCN' : '', { tc: '#fff', ts: .58 }); };
    F.P.forEach(p => { fe(p.a); sc(p.b, -1); }); F.A.forEach(fe); F.B.forEach(sc);
  },
  /* the colour of that solution when n pairs out of 12 are joined */
  rougeFe(n) { return n < 6 ? melange('#f0b94a', '#c94a1c', cl(n / 6)) : melange('#c94a1c', '#8f1010', cl((n - 6) / 3.5)); },

  /* the outline of an open jar: middle of the bottom, inside width and height */
  bocal(x, y, w, h, al = 1) { if (al < .01) return; const r = .45, L_ = x - w / 2, R = x + w / 2, P = [[L_ - .22, y + h + .05], [L_, y + h - .08], [L_, y + r]]; for (let i = 0; i <= 8; i++) { const a = Math.PI + i / 8 * Math.PI / 2; P.push([L_ + r + Math.cos(a) * r, y + r + Math.sin(a) * r]); } for (let i = 0; i <= 8; i++) { const a = Math.PI * 1.5 + i / 8 * Math.PI / 2; P.push([R - r + Math.cos(a) * r, y + r + Math.sin(a) * r]); } P.push([R, y + h - .08], [R + .22, y + h + .05]); D.ligne(P, '#7f8dab', .09, al); D.ligne([[L_ + .3, y + h * .9], [L_ + .3, y + h * .2]], '#ffffff', .11, al * .7); },
  /* a cylinder with a piston. (x, y) = middle of the bottom, w x h inside, k = part of the height left for the gas. Gives back the box of the gas { x, y, w, h } */
  piston(x, y, w, h, k, al = 1, o = {}) {
    if (al < .01) return { x, y: y + h * k / 2, w, h: h * k }; const e = .16, H = h * k; D.pic('ombre', x, y - .12, w * 1.5, al * .4, 0, .16);
    D.plaque(x, y + h / 2, w, h, 'rgba(255,255,255,.55)', al, .02); if (o.devant) o.devant(); D.plaque(x, y + H + .17, w - .04, .34, '#8d97ad', al, .06); D.plaque(x, y + H + .25, w - .04, .09, '#c9d0de', al, .03); D.plaque(x, y + H + .34 + (h - H) / 2 + .35, .26, h - H + .7, '#a5aec2', al, .05); D.plaque(x, y + h + .85, 1.5, .24, '#6f7a93', al, .1);
    for (const s of [-1, 1]) D.plaque(x + s * (w / 2 + e / 2), y + h / 2 - .08, e, h + .16, '#b9c2d4', al, .05); D.plaque(x, y - e / 2, w + 2 * e, e, '#b9c2d4', al, .05); return { x, y: y + H / 2, w, h: H };
  },

  /* ---- two opposite arrows whose length is a rate: f forward, b back, from 0 to 1. L = longest arrow ---- */
  vitesses(x, y, f, b, L_ = 4, al = 1, o = {}) { const e = o.e || .32, w = o.w || .17, c1 = o.c1 || '#1f55e0', c2 = o.c2 || '#c2262e', x0 = x - L_ / 2, x1 = x + L_ / 2; if (f > .02) D.ligne([[x0, y + e], [x0 + Math.max(.25, L_ * f), y + e]], c1, w, al, { fleche: 1 }); if (b > .02) D.ligne([[x1, y - e], [x1 - Math.max(.25, L_ * b), y - e]], c2, w, al, { fleche: 1 }); if (o.n1) D.big(o.n1, x0, y + e + .5, o.size || .4, al, { al: 'left', c: c1, min: D.min }); if (o.n2) D.big(o.n2, x1, y - e - .5, o.size || .4, al, { al: 'right', c: c2, min: D.min }); },

  /* ---- a table: the rows of an ICE table. o = { x, y (middle), w, cols: ['H₂', ...], rows: [['Initiale', '0,10', ...], ...], h (height of a row), size, l (width of the first column), al(r, c) } r = -1 for the names. Gives back P(r, c) */
  tableau(o) {
    const n = o.cols.length, R = o.rows.length, h = o.h || 1, l = o.l ?? o.w * .26, p = (o.w - l) / n, s = o.size || .5, tout = o.tout ?? 1, y0 = o.y + (R + 1) * h / 2, P = (r, c) => [c < 0 ? o.x - o.w / 2 + .15 : o.x - o.w / 2 + l + (c + .5) * p, y0 - (r + 1.5) * h], A = (r, c) => tout * (o.al ? o.al(r, c) : 1); if (tout < .01) return P;
    D.plaque(o.x, o.y, o.w, (R + 1) * h, '#ffffff', tout * .8, .12); if (o.fonds) for (const [r, c, col, a = 1] of o.fonds) { const [x, y] = P(r, Math.max(0, c)); c < 0 ? D.plaque(o.x, y, o.w - .1, h - .1, col, tout * a, .1) : D.plaque(x, y, p - .12, h - .12, col, tout * a, .1); }
    o.cols.forEach((q, c) => D.big(q, ...P(-1, c), s * 1.08, A(-1, c), { w: 700, c: o.c && o.c[c], min: D.min * .92 })); D.ligne([[o.x - o.w / 2 + .1, y0 - h], [o.x + o.w / 2 - .1, y0 - h]], INK, .05, tout); for (let r = 1; r < R; r++) D.ligne([[o.x - o.w / 2 + .1, y0 - (r + 1) * h], [o.x + o.w / 2 - .1, y0 - (r + 1) * h]], '#cdd3e0', .03, tout);
    o.rows.forEach((q, r) => q.forEach((m, c) => { if (m != null && m !== '') D.big(m, ...P(r, c - 1), c ? s : s * .88, A(r, c - 1), { w: c ? 650 : 600, al: c ? 'center' : 'left', c: c && o.coul ? o.coul(r, c - 1) : undefined, min: D.min * .9 }); })); return P;
  },

  /* ---- Q and K on a line of powers of ten: from 10^a to 10^b. Gives back X(value) ---- */
  axe(x, y, w, a, b, al = 1, o = {}) { const X = v => x + (cl((Math.log10(Math.max(1e-30, v)) - a) / (b - a)) - .5) * w; if (al < .01) return X; D.ligne([[x - w / 2, y], [x + w / 2, y]], INK, .08, al); for (let i = a; i <= b; i += o.pas || 1) { const q = X(10 ** i); D.ligne([[q, y - .12], [q, y + .12]], INK, .06, al); D.big('10' + this.exp(i), q, y - .55, o.size || .36, al, { w: 600, min: D.min * .9, note: false }); } return X; },
  repere(s, x, y, dy, al, bg) { if (al < .01) return; D.ligne([[x, y + dy * .82], [x, y + Math.sign(dy) * .16]], INK, .08, al, { fleche: 1 }); this.lab(s, x, y + dy, al, bg, .5); },

  /* ---- bars: B = [[name, value, colour], ...], (x, y) = middle of the foot, h = height of the value max ---- */
  barres(x, y, w, h, max, B, al = 1, o = {}) { const p = w / B.length, s = o.size || .4, L_ = o.l || .56; D.ligne([[x - w / 2, y], [x + w / 2, y]], INK, .06, al); B.forEach(([n, v, c], i) => { const X = x - w / 2 + (i + .5) * p, H = cl(v / max) * h; D.plaque(X, y + H / 2, p * L_, Math.max(.04, H), c, al, .06); D.big(n, X, y - s * 1.05, s, al, { w: 650, min: D.min }); if (o.f !== null) D.big(o.f ? o.f(v, i) : Ch.nombre(v, 2), X, y + H + s * .8, s * .95, al, { w: 600, min: D.min * .95, note: false }); }); },

  /* ---- pH ---- */
  UNIV: [[0, '#c81e3a'], [2, '#e8472b'], [4, '#f39a1f'], [6, '#e2d233'], [7, '#69b944'], [8, '#2a9d78'], [10, '#2b78c5'], [12, '#3f49b5'], [14, '#5a2590']],
  couleurPH(p) { const U = this.UNIV; p = cl(p, 0, 14); for (let i = 1; i < U.length; i++) if (p <= U[i][0]) return melange(U[i - 1][1], U[i][1], (p - U[i - 1][0]) / (U[i][0] - U[i - 1][0])); return U[8][1]; },
  /* indicators: [low pH, high pH, colour below, colour above, name fr, name en] */
  INDIC: { btb: [6.0, 7.6, '#f0c419', '#2468c9', 'bleu de bromothymol', 'bromothymol blue'], phph: [8.2, 10.0, '#f4f6fb', '#e02a86', 'phénolphtaléine', 'phenolphthalein'], mo: [3.1, 4.4, '#e23a2e', '#f3b41b', 'méthylorange', 'methyl orange'] },
  indic(n, p) { const [a, b, c, d] = this.INDIC[n]; return melange(c, d, ez((p - a) / (b - a))); },
  echelle(x, y, w, h, al = 1, o = {}) {
    const X = p => x + (p / 14 - .5) * w; if (al < .01) return X; const g = D.g, q = g.createLinearGradient(D.X(X(0)), 0, D.X(X(14)), 0); for (const [p, c] of this.UNIV) q.addColorStop(p / 14, c); g.globalAlpha = al; g.fillStyle = q; D.rr(D.X(x - w / 2 - .1), D.Y(y + h / 2), (w + .2) * D.u, h * D.u, h * .2 * D.u); g.fill(); g.globalAlpha = 1;
    for (let p = 0; p <= 14; p += o.pas || 1) { D.ligne([[X(p), y - h / 2 - .04], [X(p), y - h / 2 - .20]], INK, .05, al); D.big(String(p), X(p), y - h / 2 - .52, o.size || .4, al, { w: 600, min: D.min * .9, note: false }); } return X;
  },
  /* a pH meter: its box at (x, y), w wide, the wire goes to the probe whose tip is at sonde = [x, y] */
  phmetre(x, y, w, p, sonde, al = 1) { if (al < .01) return; if (sonde) { const [a, b] = sonde, H = w * .95; D.ligne(D.lisse([[x, y + w * .3], [x, y + w * .75], [(x + a) / 2, Math.max(y + w * .9, b + H + .5)], [a, b + H + .35], [a, b + H]], 8), '#3d465c', w * .045, al); D.ligne([[a, b + .1], [a, b + H]], '#7f8dab', w * .13, al); D.ligne([[a, b + .1], [a, b + H]], '#eef2f9', w * .09, al); D.ligne([[a, b + H * .7], [a, b + H]], '#3d465c', w * .13, al); D.ball_([a, b + .06], w * .06, '#b7c8e6', al); } D.plaque(x + .04, y - .07, w, w * .62, 'rgba(27,22,51,.18)', al, .16); D.plaque(x, y, w, w * .62, '#39435a', al, .16); D.plaque(x, y + w * .05, w * .84, w * .36, '#dff3e4', al, .06); D.big(typeof p === 'number' ? Ch.nombre(p, 2) : p, x, y + w * .05, w * .25, al, { w: 700, note: false }); D.big('pH', x, y - w * .22, w * .1, al, { c: '#cbd5ea', w: 650, note: false }); },
  /* pH of any mixture. net = strong positive ions − strong negative ions (Na⁺ − Cl⁻) in mol/L, A = [[concentration, Ka, charge of the acid form], ...] (0 for HA, 1 for NH₄⁺) */
  pH(net, A = [], kw = 1e-14) { let l = -1, h = 15; for (let i = 0; i < 60; i++) { const m = (l + h) / 2, H = 10 ** -m; let s = net + H - kw / H; for (const [c, k, z] of A) s += c * (z * H + (z - 1) * k) / (k + H); s > 0 ? l = m : h = m; } return (l + h) / 2; },

  /* ---- acids in water: A = big ball with its letter, H = small white ball stuck on it at the angle a ---- */
  ha(x, y, r, a, k = 1, al = 1, o = {}) { const c = o.c || '#1fa07a'; D.ball(c, x, y, r, al, o.n ?? (k > .5 ? 'A' : 'A⁻'), { ts: o.ts || (k > .5 || o.n ? 1 : .86), tc: '#fff' }); if (k > .02) D.ball('H', x + Math.cos(a) * r * 1.12, y + Math.sin(a) * r * 1.12, r * .52, al * k, r * D.u > 12 ? 'H' : ''); },
  /* H₃O⁺ (plus = true) or OH⁻ in small: one red ball, its H and its charge */
  h3o(x, y, r, a = 0, al = 1) { for (let i = 0; i < 3; i++) D.ball('H', x + Math.cos(a + i * 2.094) * r * 1.05, y + Math.sin(a + i * 2.094) * r * 1.05, r * .55, al, ''); D.ball('O', x, y, r, al, '+', { ts: 1.35, tc: '#fff' }); },
  oh(x, y, r, a = 0, al = 1) { D.ball('H', x + Math.cos(a) * r * 1.08, y + Math.sin(a) * r * 1.08, r * .55, al, ''); D.ball('#1f55e0', x, y, r, al, '−', { ts: 1.35, tc: '#fff' }); },
  eau(x, y, r, a = 0, al = 1) { for (const s of [-1, 1]) D.ball('H', x + Math.cos(a + s * .92) * r * 1.02, y + Math.sin(a + s * .92) * r * 1.02, r * .55, al, ''); D.ball('O', x, y, r, al, ''); },

  /* ---- a crystal seen from the side: cations and anions in turn, l x c places. libre(i) = 0 (in the crystal) to 1 (in the water, at P(i)). r1, r2 = sizes ---- */
  cristal(x, y, l, c, p, o) { const N = l * c; for (let i = 0; i < N; i++) { const col = i % c, row = Math.floor(i / c), pos = (row + col) % 2 === 0, k = o.libre ? o.libre(i) : 0, q = [x + (col - (c - 1) / 2) * p, y + row * p], z = k > 0 ? mix(q, o.P(i), k) : q; Ch.ion(pos ? o.n1 : o.n2, z[0], z[1], pos ? o.r1 : o.r2, o.al ?? 1, pos ? o.c1 : o.c2); } },

  /* a salt that dissolves: l rows of c ions, (x, y) = middle of the bottom row, p = step, n = how many groups are in the water at this moment (they keep changing with those of the crystal).
     o = { g: ions of a group (2: MX, 3: MX₂ with one cation and two anions, c must be a multiple of g), m: groups that take part (from the top), n1, n2, r1, r2, c1, c2, X, Y, W, H = box of the water, t, ph, al, v, plus: other ions in the water, [{ n: short name, de: [x, y] where it comes from, k: 0 to 1, al }] } */
  satur(x, y, l, c, p, n, o) {
    const g = o.g || 2, G = Math.floor(l * c / g), m = Math.min(G, o.m || G), t = o.t || 0, al = o.al ?? 1, ph = o.ph ?? t * .35, F = []; if (al < .01) return;
    for (let i = 0; i < G * g; i++) { const row = l - 1 - Math.floor(i / c), col = i % c, j = Math.floor(i / g), pos = g === 2 ? (row + col) % 2 === 0 : (col + row) % 3 === 0, q = j < m ? this.q(j, m, n, ph, .6) : 0, r = pos ? o.r1 : o.r2, z = [x + (col - (c - 1) / 2) * p, y + row * p], w = this.vol(i + 3, t, o.W - 2 * r, o.H - 2 * r, o.v || .8); F.push({ q, pos, r, z, w: [o.X + w[0], o.Y + w[1]] }); }
    const S = o.plus || [], V = S.map((e, i) => { const w = this.vol(i + 60, t, o.W - 1, o.H - 1, o.v || .8); return [o.X + w[0], o.Y + w[1]]; }), W = this.ecarte([...F.map(f => f.q > .8 ? f.w : null), ...V.map((w, i) => S[i].k > .8 ? w : null)], Math.max(o.r1, o.r2) * 2.05, 6); S.forEach((e, i) => { const a = mix(e.de, W[F.length + i] || V[i], e.k); this.io(e.n, a[0], a[1], o.z || 1, al * e.al); }); F.map((f, i) => [f, f.q > .8 && W[i] ? W[i] : f.w]).sort((a, b) => a[0].q - b[0].q).forEach(([f, w]) => { const a = f.q > 0 ? mix(f.z, w, f.q) : f.z; Ch.ion(f.pos ? o.n1 : o.n2, a[0], a[1] + Math.sin(Math.PI * f.q) * .5, f.r, al, f.pos ? o.c1 : o.c2); });
  },
  /* a heap of powder on the bottom of a glass: (x, y) = middle of its foot, w wide, h high */
  poudre(x, y, w, h, c, al = 1) { if (al < .01 || h < .02) return; const n = 26, H = i => h * (Math.cos((i / n - .5) * Math.PI) ** .7) * (.9 + .16 * hasard(i * 3 + 1)); D.ligne([...Array.from({ length: n + 1 }, (_, i) => [x + (i / n - .5) * w, y + (i && i < n ? H(i) : 0)])], sombre(c, .12), .03, al, { ferme: 1, plein: c }); for (let i = 0; i < 40; i++) { const a = hasard(i + 7) - .5, b = hasard(i + 91); D.ball_([x + a * w * .86, y + b * h * .8 * Math.cos(a * Math.PI) ** .7], .035 + .03 * hasard(i), i % 3 ? clair(c, .5) : sombre(c, .16), al); } },

  /* ---- blood pH from 7 to 7.8, with the normal zone, and the pH of dental plaque m minutes after sugar (the sugar comes at m = 5) ---- */
  jaugeSang(x, y, w, p, al = 1, o = {}) { if (al < .01) return; const X = q => x + (cl((q - 7) / .8) - .5) * w, h = .42; for (let i = 0; i < 24; i++) { const q = 7 + (i + .5) / 30; D.plaque(X(q), y, w / 24 + .02, h, melange('#f0a08c', '#9fb8f5', cl((q - 7) / .8)), al * .75, .001); } D.plaque(X(7.4), y, X(7.45) - X(7.35), h, '#4dbd83', al, .04); D.cadreFin(x, y, w, h, al, '#7f8dab', .05); [7, 7.2, 7.4, 7.6, 7.8].forEach(q => D.big(Ch.nombre(q, 1), X(q), y - .62, o.size || .42, al, { w: 600 })); const a = X(p); D.ligne([[a, y + 1.05], [a, y + .3]], INK, .1, al, { fleche: 1 }); this.lab('pH ' + Ch.nombre(p, 2), a, y + 1.45, al, Math.abs(p - 7.4) < .051 ? this.VERT : p < 7.4 ? this.ROUGE : this.BLEU, o.gros || .54); },
  plaquePH(m) { return m < 5 ? 6.9 : m < 9 ? L(6.9, 4.9, ez((m - 5) / 4)) : 6.9 - 2 * Math.exp(-(((m - 9) / 27) ** 1.7)); },

  /* ---- ions by their short name: [label, colour, radius]. Eq.io('Ag', x, y, size, al) ---- */
  ION: { Ag: ['Ag⁺', '#aeb6c6', .34], Cl: ['Cl⁻', '#3fae5a', .44], Na: ['Na⁺', '#f0a53a', .32], Pb: ['Pb²⁺', '#6d7890', .40], I: ['I⁻', '#8d55c4', .46], K: ['K⁺', '#c9a0dc', .38], N: ['NO₃⁻', '#8fa3c9', .44], Mg: ['Mg²⁺', '#8a9a2a', .36], OH: ['OH⁻', '#1f55e0', .42], H3: ['H₃O⁺', '#d8362b', .46], Ca: ['Ca²⁺', '#d9822b', .38], Br: ['Br⁻', '#a5502e', .45], Ac: ['CH₃COO⁻', '#1fa07a', .5], HAc: ['CH₃COOH', '#0f6f55', .52], NH4: ['NH₄⁺', '#5b6fd0', .46], NH3: ['NH₃', '#8fa0ee', .42], Ba: ['Ba²⁺', '#7a8f3a', .42], S4: ['SO₄²⁻', '#e0b01f', .5], Ox: ['C₂O₄²⁻', '#b0467e', .5], HC: ['HCO₃⁻', '#1f8f9a', .5], P4: ['PO₄³⁻', '#8d55c4', .48] },
  io(k, x, y, z = 1, al = 1) { const [n, c, r] = this.ION[k]; Ch.ion(n, x, y, r * z, al, c); },
  /* ions that wander in a box w x h centred on (x, y) without lying on each other. N = short names. o.d = distance kept, o.v = speed, o.i0 = first number (another way of moving), o.al(i), o.de(i) = [x, y] where each one comes from with o.k(i) from 0 (there) to 1 (free) */
  errants(N, x, y, w, h, t, z = 1, al = 1, o = {}) { if (al < .01) return []; const d = (o.d || .88) * z, q = N.map((_, i) => o.k ? o.k(i) : 1), W = N.map((_, i) => { const p = this.vol(i + (o.i0 || 0), t, w, h, o.v || .5); return q[i] > .5 ? [x + p[0], y + p[1]] : null; }), P = this.ecarte(W, d, 6); return N.map((n, i) => { const v = this.vol(i + (o.i0 || 0), t, w, h, o.v || .5), l = P[i] && q[i] > .8 ? mix([x + v[0], y + v[1]], P[i], (q[i] - .8) / .2) : [x + v[0], y + v[1]], c = [cl(l[0], x - w / 2, x + w / 2), cl(l[1], y - h / 2, y + h / 2)], p = q[i] < 1 ? mix(o.de(i), c, q[i]) : c, a = al * (o.al ? o.al(i) : 1); if (a > .01) this.io(n, p[0], p[1], z, a); return p; }); },
  /* a beaker of clear water with a heap of solid at the bottom (tas = 0 to 1.4). o.eau, o.op, o.niv, o.dans(P) */
  bec(x, y, h, tas, c, al = 1, o = {}) { Ch.verre('becher', x, y, h, { al, niveau: o.niv ?? .74, couleur: o.eau || '#9fd3f5', opaque: o.op ?? .42, dans: P => { const [a, b] = P(0, 0); if (tas > .01) this.poudre(a, b + .02 * h, h * .62 * Math.min(1, .55 + tas), h * .2 * tas, c, al); if (o.dans) o.dans(P); } }); },
  /* a precipitate that falls: n grains in a box w x h centred on (x, y) */
  grains(x, y, w, h, n, c, al, t, o = {}) { if (al < .01) return; for (let i = 0; i < n; i++) { const u = mod(t * (.09 + .08 * hasard(i)) + hasard(i + 3), 1), a = al * cl(6 * u) * cl(6 * (1 - u)), X = x + (hasard(i + 8) - .5) * w + .12 * Math.sin(t * .9 + i), Y = y + h * (.5 - u), r = (o.r || .1) * (.6 + .8 * hasard(i + 20)); D.ball_([X, Y], r, i % 3 ? c : sombre(c, .1), a); } },
  /* a dropper: its tip at (x, y) */
  pipette(x, y, c, al = 1) { if (al < .01) return; D.ligne([[x, y], [x, y + 1.5]], '#7f8dab', .2, al); D.ligne([[x, y + .02], [x, y + 1.5]], '#eef4fb', .13, al); D.ligne([[x, y + .05], [x, y + .8]], c, .1, al); D.plaque(x, y + 1.8, .42, .75, '#c2463a', al, .2); },
  /* drops from y0 to y1 between the times a and b */
  chute(x, y0, y1, t, a, b, c, r = .15) { if (t > a && t < b) for (let i = 0; i < 2; i++) { const k = mod((t - a) * 1.6 + i / 2, 1); Ch.goutte(x, L(y0, y1, k * k), r, c, 1); } },
  /* a stream poured from the top, k = 0 to 1 while it runs */
  jet(x, y0, y1, c, al) { if (al < .02) return; D.ligne([[x, y0], [x, y1]], c, .15, al); Ch.goutte(x, y0 + .1, .16, c, al); },

  /* ---- a proton that goes from one species to another ----
     ESP: what is left of each species without its mobile proton: [atom, x, y, radius], seen from the side of the partner (it stands at the right). Eq.esp(k, x, y, r, dir, al): dir = 1 partner at the right, −1 at the left. o.p = 1: with its proton (gold) */
  PROTON: '#ffb81c',
  ESP: { cl: [['Cl', 0, 0, 1]], f: [['F', 0, 0, .88]], br: [['Br', 0, 0, 1.05]], eau: [['H', -.62, .85, .5], ['H', -.62, -.85, .5], ['O', 0, 0, .92]], oh: [['H', -.75, .72, .5], ['O', 0, 0, .92]], nh3: [['H', 0, 1.1, .5], ['H', 0, -1.1, .5], ['H', -1.1, 0, .5], ['N', 0, 0, .95]], ac: [['H', -2.5, -1.3, .5], ['H', -3.4, -.4, .5], ['H', -2.9, .6, .5], ['C', -2.45, -.3, .88], ['O', -1.35, 1.55, .88], ['C', -1.25, .4, .86], ['O', 0, 0, .9]], co3: [['O', -1.35, 1.55, .88], ['O', -2.3, -.3, .88], ['C', -1.25, .4, .82], ['O', 0, 0, .9]] },
  esp(k, x, y, r, dir = 1, al = 1, o = {}) { if (al < .01) return; if (o.p) D.ball(this.PROTON, x + dir * 1.2 * r, y, r * .52, al * o.p, r * D.u > 15 ? 'H' : ''); for (const [e, a, b, z] of this.ESP[k]) D.ball(e, x + dir * a * r, y + b * r, z * r, al, r * z * D.u > 11 && e !== 'H' ? e : ''); },
  /* A (left) gives its proton to B (right), k = 0 to 1: they come closer, the proton jumps, they leave. o.qa, o.qb = charges [before, after], o.na, o.nb = names [before, after] under them, o.loin = half distance at the start, in r. Gives back [xa, xb] */
  transfert(x, y, A, B, k, r, al = 1, o = {}) {
    if (al < .01) return [x, x]; const s = k < .5 ? ez(k / .4) : 1 - ez((k - .6) / .4), h = L(o.loin || 3.6, 1.72, s) * r, xa = x - h, xb = x + h, j = ez((k - .4) / .2), p = [L(xa + 1.2 * r, xb - 1.2 * r, j), y + .5 * r * Math.sin(Math.PI * j)];
    this.esp(A, xa, y, r, 1, al); this.esp(B, xb, y, r, -1, al); D.ball(this.PROTON, p[0], p[1], r * .54, al, r * D.u > 15 ? 'H' : '');
    const ch = (q, X, d) => { if (q) q.forEach((c, i) => { if (c) Ch.charge(c, X + d * .72 * r, y - .98 * r, al * (i ? j : 1 - j), r * .32); }); }; ch(o.qa, xa, 1); ch(o.qb, xb, -1);
    const nom = (n, X, i0) => { if (n) n.forEach((m, i) => D.big(m, X, y - (o.bas || 2.15) * r, o.size || .54, al * (i ? cl(j * 2 - 1) : cl(1 - 2 * j)), { w: 750, c: o.c ? o.c[i0] : INK })); }; nom(o.na, xa - (A === 'ac' || A === 'co3' ? 1.2 * r : 0), 0); nom(o.nb, xb + (B === 'ac' || B === 'co3' ? 1.2 * r : 0), 1); return [xa, xb];
  },
  /* a bracket that joins two words of an equation (P = what Ch.eq gives back), above (dy > 0) or below */
  pont(P, a, b, dy, c, al, s, bg, size = .46) { if (al < .01 || !P[a] || !P[b]) return; const y = P[a][1], g = Math.sign(dy); D.ligne([[P[a][0], y + g * .55], [P[a][0], y + dy], [P[b][0], y + dy], [P[b][0], y + g * .55]], c, .09, al); if (s) this.lab(s, (P[a][0] + P[b][0]) / 2, y + dy, al, bg || '#ffffff', size); },

  /* ---- the setup of a titration ----
     (x, y) = middle of the foot, h = height of the stand. o = { V: volume poured, max: 50, V0: volume at the start in the flask (mL), couleur and opaque of the flask, titrant: colour in the burette, al, chiffres: false hides the numbers, dans(P): drawn in the flask }.
     Gives back { bout: [x, y] tip of the burette, surface: [x, y] of the liquid, lire(V) → y of a volume on the burette, h: height of the burette } */
  montage(x, y, h, o = {}) {
    const al = o.al ?? 1, V = o.V || 0, m = o.max || 50, he = .34 * h, ye = y + .075 * h, yb = ye + he * .97, H = h * 1.0 - (yb - y) + .06 * h, w = .042 * H, b = yb + .2 * H, top = yb + H * .97, xs = x - .30 * h, lire = v => L(b + w * .4, top, 1 - v / m), nv = o.niv ?? cl(.24 + .30 * (V / m), 0, .7); if (al < .01) return { bout: [x, yb], surface: [x, ye], lire, h: H };
    D.pic('ombre', x - .05 * h, y - .01 * h, h * .95, al * .35, 0, .16); D.plaque(x - .06 * h, y + .015 * h, .66 * h, .045 * h, '#5f6d8a', al, .012 * h); D.ligne([[xs, y + .03 * h], [xs, y + h * 1.02]], '#8895b2', .024 * h, al); D.ligne([[xs, y + .03 * h], [xs, y + h * 1.02]], '#c8d1e2', .010 * h, al); D.plaque(x, y + .055 * h, .3 * h, .035 * h, '#eef1f7', al, .008 * h); D.ligne([[xs, lire(.7 * m)], [x, lire(.7 * m)]], '#5f6d8a', .018 * h, al); D.plaque(xs, lire(.7 * m), .045 * h, .05 * h, '#3d465c', al, .008 * h);
    const S = Ch.verre('erlen', x, ye, he, { al, niveau: nv, couleur: o.couleur || '#cfe6ff', opaque: o.opaque ?? .5, dans: o.dans }); Ch.burette(x, yb, H, 1 - V / m, { al, couleur: o.titrant || '#8fb4f2', ouvert: o.ouvert }); D.plaque(x, lire(.7 * m), w * 2.9, w * .9, '#3d465c', al, w * .2);
    if (o.chiffres !== false) for (let i = 0; i <= 5; i++) { const v = i * m / 5; if (w * D.u < 3) break; D.big(String(v), x - w * 2.0, lire(v), Math.max(.24, .024 * h), al, { w: 600, min: 8, al: 'right', note: false }); }
    return { bout: [x, yb], surface: [x, S ? S.y : ye + he * nv], lire, h: H };
  },
  /* the colour of the flask with an indicator at a pH: [colour, how opaque] */
  teinte(n, p) { const c = this.indic(n, p), pale = n === 'phph' ? ez((p - 8.2) / 1.8) : 1; return [n === 'phph' ? melange('#dcecff', '#ee3f97', pale) : c, .42 + .3 * pale]; },

  /* a still canvas of w x h units, tel = [w, h] on a phone: its height follows. f draws with D and Ch */
  toile(c, w, h, f, tel) { const T = tel && matchMedia('(max-width:640px)').matches ? tel : [w, h]; c.style.aspectRatio = T[0] + ' / ' + T[1]; const d = toile(c, w, h, d => Ch.sur(d, () => f(d)), tel); quandLangue(d.peindre); return d; },

  /* ---- what every activity needs: a canvas c, sliders in z, choices in r, buttons in b, the sentence in d ---- */
  labo(root, ordre = 'zrcbd') { root.innerHTML = ''; const o = { c: el('canvas'), z: el('div', 'reglages'), r: el('div', 'rang'), b: el('div', 'rang'), d: el('p', 'effet') }; o.d.setAttribute('role', 'status'); o.c.setAttribute('role', 'img'); o.c.setAttribute('aria-label', 'Simulation'); root.append(...[...ordre].map(k => o[k])); o.dis = (fr, en, cl_ = '') => { o.d.className = 'effet ' + cl_; o.d.innerHTML = bi(signe(fr), signe(en)); }; return o; }
};
