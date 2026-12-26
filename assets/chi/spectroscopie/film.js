/* Infrared and X-rays. Red waves = infrared, violet waves = X-rays, blue dots on black = spots of a crystal, blue contours = the map of the electrons */
const SX = {
  IR: '#e2402f', RX: '#7a3fd0',
  /* the dips: wavenumber, half width, depth */
  CREUX: {
    ethanol: [[3400, 150, .80], [2975, 34, .62], [2895, 34, .42], [1450, 34, .32], [1380, 28, .42], [1090, 26, .55], [1050, 26, .80], [880, 22, .50]],
    propanone: [[3000, 30, .16], [2925, 28, .13], [1715, 24, .92], [1430, 24, .38], [1363, 20, .72], [1222, 22, .74], [1092, 20, .20], [900, 20, .16]],
    hexane: [[2960, 30, .80], [2925, 26, .78], [2865, 26, .62], [1466, 22, .48], [1380, 18, .32], [725, 18, .16]],
    acide: [[3050, 330, .70], [1715, 30, .92], [1410, 34, .46], [1290, 34, .66], [1050, 22, .20], [935, 44, .36]]
  },
  mil(n) { return n < 1000 ? String(n) : Math.floor(n / 1000) + (LG === 'en' ? ',' : '\u202f') + String(n % 1000).padStart(3, '0'); },
  T(nom, n) { let s = .96; for (const [c, l, p] of this.CREUX[nom]) s *= 1 - p * Math.exp(-(((n - c) / l) ** 2) * .8); return s; },
  u(n) { return n > 2000 ? (4000 - n) / 2000 * .42 : .42 + (2000 - n) / 1400 * .58; },               // place on the axis, 0 to 1
  n(u) { return u < .42 ? 4000 - u / .42 * 2000 : 2000 - (u - .42) / .58 * 1400; },
  /* the frame, the axes and the curve. (x, y) = middle. o.k = part already drawn, o.c = colour, o.nu = no axes */
  cadre(x, y, w, h, al, ax = 1, ty = .42) { if (al < .01) return; D.plaque(x, y, w, h, '#ffffff', al, .10); for (const n of [3500, 3000, 2500, 2000, 1500, 1000]) { const X = x - w / 2 + this.u(n) * w; D.ligne([[X, y - h / 2], [X, y + h / 2]], '#e3e8f2', .035, al); } D.ligne([[x - w / 2, y + h / 2], [x - w / 2, y - h / 2], [x + w / 2, y - h / 2]], '#6b7690', .07, al); if (!ax) return; for (const n of [4000, 3000, 2000, 1500, 1000]) D.big(this.mil(n), x - w / 2 + this.u(n) * w + (n === 4000 ? .25 : 0), y - h / 2 - .38, ty, al, { c: '#4d5a75', note: false, w: 550 }); },
  courbe(x, y, w, h, nom, al, o = {}) { if (al < .01) return; const N = Math.round(320 * (o.k ?? 1)), P = []; for (let i = 0; i <= N; i++) { const u = i / 320; P.push([x - w / 2 + u * w, y - h / 2 + this.T(nom, this.n(u)) * h * .95]); } if (P.length > 1) D.ligne(P, o.c || '#22304f', o.e || .09, al); return P[P.length - 1]; },
  bande(x, y, w, h, n0, n1, c, al, k = .22) { if (al < .01) return; const a = x - w / 2 + this.u(n0) * w, b = x - w / 2 + this.u(n1) * w; D.plaque((a + b) / 2, y, b - a, h, c, al * k, 0); },
  /* a spring between two points */
  ressort(x0, y0, x1, y1, al, o = {}) { if (al < .01) return; const l = Math.hypot(x1 - x0, y1 - y0), dx = (x1 - x0) / l, dy = (y1 - y0) / l, n = o.n || 6, h = o.h || .34, b = .12 * l, P = [[x0, y0]]; for (let i = 0; i <= n * 12; i++) { const u = i / (n * 12), s = b + (l - 2 * b) * u, a = u * n * 6.2832, e = h * Math.sin(a), f = .10 * (1 - Math.cos(a)) * (l / n); P.push([x0 + dx * (s + f * .6) - dy * e, y0 + dy * (s + f * .6) + dx * e]); } P.push([x1, y1]); D.ligne(P, '#5a657d', (o.w || .12) + .05, al); D.ligne(P, o.c || '#aeb8cc', o.w || .12, al); },
  boule(e, x, y, r, al, o = {}) { D.ball({ A: '#2f9e8f', B: '#d59a34', C: '#4a5063', O: '#dd3227', H: '#e9edf5', N: '#2f62e6' }[e], x, y, r, al, o.nu ? '' : e, { tc: e === 'H' ? '#33384a' : '#fff' }); },
  /* molecules whose bonds move. d = how far, from -1 to 1 */
  co2(d) { return { a: [['O', -1.41 - .20 * d, 0, 0], ['C', .30 * d, 0, 0], ['O', 1.41 - .20 * d, 0, 0]], b: [[0, 1, 2], [1, 2, 2]] }; },
  n2(d) { return { a: [['N', -.75 - .10 * d, 0, 0], ['N', .75 + .10 * d, 0, 0]], b: [[0, 1, 3]] }; },
  /* a straight ray that thins out from w0 to w1 and fades from al0 to al1 */
  rayon(x0, x1, y, w0, w1, c, al0, al1) { if (x1 - x0 < .02) return; const g = D.g, q = g.createLinearGradient(D.X(x0), 0, D.X(x1), 0), h = a => c + Math.round(cl(a) * 255).toString(16).padStart(2, '0'); q.addColorStop(0, h(al0)); q.addColorStop(1, h(al1)); g.save(); g.fillStyle = q; g.beginPath(); g.moveTo(D.X(x0), D.Y(y + w0 / 2)); g.lineTo(D.X(x1), D.Y(y + w1 / 2)); g.lineTo(D.X(x1), D.Y(y - w1 / 2)); g.lineTo(D.X(x0), D.Y(y - w0 / 2)); g.closePath(); g.fill(); g.restore(); },
  /* a lamp, a detector */
  lampe(x, y, z, al, c) { if (al < .01) return; D.plaque(x - .15 * z, y, 1.5 * z, 1.5 * z, '#4a566f', al, .18 * z); D.plaque(x + .72 * z, y, .34 * z, 1.0 * z, '#77839c', al, .06 * z); D.plaque(x + .92 * z, y, .12 * z, .78 * z, c, al, .04 * z); },
  oeil(x, y, z, al) { if (al < .01) return; D.plaque(x + .15 * z, y, 1.3 * z, 1.7 * z, '#4a566f', al, .16 * z); D.plaque(x - .56 * z, y, .20 * z, 1.4 * z, '#8fd0ff', al, .05 * z); },
  /* flat caffeine: heavy atoms, their map of the electrons */
  carteDe: null,
  carte() {
    if (this.carteDe) return this.carteDe; const M = MOL.cafeine, A = M.a.filter(q => q[0] !== 'H'), F = (x, y) => { let s = 0; for (const [e, a, b] of A) { const r = (x - a) ** 2 + (y - b) ** 2; s += (e === 'O' ? 1.25 : e === 'N' ? 1.1 : 1) * Math.exp(-r * 2.6); } return s; };
    const xs = A.map(q => q[1]), ys = A.map(q => q[2]), x0 = Math.min(...xs) - 1.4, x1 = Math.max(...xs) + 1.4, y0 = Math.min(...ys) - 1.4, y1 = Math.max(...ys) + 1.4, p = .11, G = [], nx = Math.ceil((x1 - x0) / p), ny = Math.ceil((y1 - y0) / p); for (let j = 0; j <= ny; j++) G.push(Array.from({ length: nx + 1 }, (_q, i) => F(x0 + i * p, y0 + j * p)));
    const niveaux = [.16, .36, .60, .86].map(s => { const S = []; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], e = []; for (let k = 0; k < 4; k++) { const [a, b] = c[k], [m, n] = c[(k + 1) % 4], u = G[b][a], v = G[n][m]; if ((u < s) !== (v < s)) { const f = (s - u) / (v - u); e.push([x0 + (a + (m - a) * f) * p, y0 + (b + (n - b) * f) * p]); } } for (let k = 0; k + 1 < e.length; k += 2) S.push([e[k], e[k + 1]]); } return S; });
    return this.carteDe = { niveaux, A, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0 };
  },
  densite(x, y, z, al, k = 1) { if (al < .01) return; const C = this.carte(), g = D.g; g.save(); g.lineCap = 'round'; C.A.forEach(([e, a, b]) => { D.pic; const X = D.X(x + (a - C.cx) * z), Y = D.Y(y + (b - C.cy) * z), r = 1.15 * z * D.u, q = g.createRadialGradient(X, Y, 0, X, Y, r); q.addColorStop(0, 'rgba(58,120,230,.42)'); q.addColorStop(1, 'rgba(58,120,230,0)'); g.globalAlpha = al * cl(k * 1.5); g.fillStyle = q; g.fillRect(X - r, Y - r, 2 * r, 2 * r); });
    C.niveaux.forEach((S, i) => { const e = al * cl(k * 4 - i); if (e < .01) return; g.globalAlpha = e; g.strokeStyle = ['#8fb4f2', '#5c90ea', '#2f6ade', '#1746ad'][i]; g.lineWidth = .045 * D.u; g.beginPath(); for (const [p, q] of S) { g.moveTo(D.X(x + (p[0] - C.cx) * z), D.Y(y + (p[1] - C.cy) * z)); g.lineTo(D.X(x + (q[0] - C.cx) * z), D.Y(y + (q[1] - C.cy) * z)); } g.stroke(); }); g.restore(); },
  /* the same caffeine: its atoms and its bonds, each with its own opacity */
  cafe(x, y, z, aa, ab, o = {}) { const C = this.carte(), M = MOL.cafeine, L_ = M.a.map((q, i) => i).filter(i => M.a[i][0] !== 'H'), P = i => [x + (M.a[i][1] - C.cx) * z, y + (M.a[i][2] - C.cy) * z]; if (ab > .01) for (const [i, j, k = 1] of M.b) if (L_.includes(i) && L_.includes(j)) { if (o.lueur) D.ligne([P(i), P(j)], o.lueur, .42 * z, ab * .30); Ch.liaison(P(i), P(j), k, ab, .17 * z); } L_.forEach((i, r) => { const e = typeof aa === 'function' ? aa(r / L_.length) : aa; if (e > .01) this.boule(M.a[i][0], ...P(i), (o.r || .40) * z * (.6 + .4 * e), e, { nu: o.nu }); }); },
  /* spots on a black plate */
  taches(x, y, r, al, pas = .62, o = {}) { if (al < .01) return; D.plaque(x, y, 2 * r, 2 * r, '#0f1320', al, .10); const n = Math.floor(r / pas); for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) { const d = Math.hypot(i, j) * pas; if (d > r * .94 || (!i && !j)) continue; const m = i < 0 || (!i && j < 0) ? -1 : 1, f = .35 + .65 * hasard(m * i * 31 + m * j * 17 + 400), e = al * cl((o.k ?? 1) * 1.6 - d / r) * f * (1 - .45 * d / r); this.point(x + i * pas, y + j * pas, .055 + .11 * f, e); } D.g.globalAlpha = 1; this.disque(x, y, .16, '#39435f', al); },
  disque(x, y, r, c, al) { if (al < .01) return; const g = D.g; g.save(); g.globalAlpha = al; g.fillStyle = c; g.beginPath(); g.arc(D.X(x), D.Y(y), Math.max(0, r) * D.u, 0, 7); g.fill(); g.restore(); },
  point(x, y, r, al) { this.disque(x, y, r * 1.9, '#6fa8ff', al * .28); this.disque(x, y, r, '#dcebff', al); },
  /* layers of atoms and X-rays that come at an angle th. Two rays, one for each of the first two layers. Gives the shift between them, in turns */
  bragg(x, y, th, t, al, o = {}) {
    const d = o.d || 1.6, lo = o.lo || 1.6, n = o.n || 3, w = o.w || 5, p = o.p || 1.6, lin = o.lin || 5.2, lout = o.lout || 5.2, kv = o.kv ?? .8, kin = o.kin ?? 1, kout = o.kout ?? 1, h = .20, C = Math.cos(th), S = Math.sin(th), tour = 2 * d * S / lo; if (al < .01) return tour;
    const m = Math.floor(w / p); for (let j = 0; j < n; j++) { D.ligne([[x - w - .3, y - j * d], [x + w + .3, y - j * d]], '#b9c4d8', .04, al, { tirets: [.2, .2] }); for (let i = -m; i <= m; i++) this.boule('A', x + i * p, y - j * d, .30, al, { nu: 1 }); }
    const onde = (px, py, dx, dy, s0, s1, ph, c, a) => { if (a < .01 || s1 - s0 < .05) return; const N = Math.max(12, Math.ceil((s1 - s0) * 14)), P = []; for (let i = 0; i <= N; i++) { const s = L(s0, s1, i / N), e = h * Math.sin((s / lo + ph - t * kv) * 6.2832); P.push([px + dx * s - dy * e, py + dy * s + dx * e]); } D.ligne(P, c, .085, a); };
    for (let j = 0; j < 2; j++) { const Y = y - j * d, a = j * d * S, e = al * (j ? o.k2 ?? 1 : 1), li = lin + a, le = lout + a; onde(x, Y, C, -S, -li, -li + li * kin, a / lo, this.RX, e); onde(x, Y, C, S, 0, le * kout, a / lo, j ? '#c2417f' : '#7a3fd0', e * (kout > 0 ? 1 : 0)); if (kin > .98) this.boule('A', x, Y, .30, e, { nu: 1 }); }
    return tour;
  },
  /* two waves and their sum, side by side. d = shift in turns */
  somme(x, y, w, d, t, al, o = {}) { if (al < .01) return; const lo = 1.6, H = o.h || 1.55, f = (Y, A, ph, c, e = .10) => D.ligne(Array.from({ length: 91 }, (_q, i) => { const s = i / 90 * w; return [x - w / 2 + s, Y + A * Math.sin((s / lo - t * .8 + ph) * 6.2832)]; }), c, e, al), a = .34, ph = d * Math.PI, R = 2 * a * Math.cos(ph); f(y + H, a, 0, '#7a3fd0'); f(y, a, d, '#c2417f'); D.plaque(x, y - H * 1.25, w + .5, 1.9, '#ffffff', al * .9, .12); f(y - H * 1.25, R, d / 2, '#22304f', .14); D.big('+', x - w / 2 - .55, y + H / 2, .7, al, { note: false }); D.big('=', x - w / 2 - .65, y - H * 1.25, .7, al, { note: false }); },
  /* a piece of the double helix */
  helice(x, y, h, r, t, al, k = 1) { if (al < .01) return; const N = 60, P = (s, u) => { const a = u * 6.2832 * h / 4.2 + t * .9 + s; return [x + r * Math.cos(a), y - h / 2 + u * h, Math.sin(a)]; }, L_ = []; for (let i = 0; i < N * k; i++) { const u = i / N; for (const s of [0, 2.5]) { const A = P(s, u), B = P(s, (i + 1.05) / N); L_.push([A[2], () => D.ligne([A, B], melange(s ? '#e08a2a' : '#2f62e6', '#dfe6f3', (1 - A[2]) * .28), .26, al)]); } if (i % 5 === 2) { const A = P(0, u), B = P(2.5, u), m = [(A[0] + B[0]) / 2, A[1]]; L_.push([(A[2] + B[2]) / 2 - .3, () => { D.ligne([A, m], '#8fa9e8', .13, al); D.ligne([m, B], '#efc08a', .13, al); }]); } } L_.sort((a, b) => a[0] - b[0]).forEach(q => q[1]()); },
  /* the plate with the large X */
  croixADN(x, y, r, al, k = 1) { if (al < .01) return; D.plaque(x, y, 2 * r, 2 * r, '#0f1320', al, r * .25); this.disque(x, y, r * .10, '#39435f', al); for (const s of [1, -1]) for (const q of [1, -1]) for (let i = 1; i <= 5; i++) { if (i === 4) continue; const e = al * cl(k * 6 - i + .5) * (1 - i * .09), X = x + s * i * r * .118, Y = y + q * i * r * .148, w = r * (.045 + .010 * i); D.ligne([[X - w, Y], [X + w, Y]], '#6fa8ff', .22 * r / 2.6, e * .35); D.ligne([[X - w * .8, Y], [X + w * .8, Y]], '#e6f0ff', .12 * r / 2.6, e); } for (const q of [1, -1]) D.ligne(Array.from({ length: 13 }, (_q, i) => { const a = L(-.42, .42, i / 12); return [x + r * .86 * Math.sin(a), y + q * r * .86 * Math.cos(a)]; }), '#cfe0ff', .20 * r / 2.6, al * cl(k * 6 - 5) * .85); },
  /* a cloud of n atoms, always the same */
  nuage: null,
  proteine(x, y, z, n, t, al) { if (al < .01) return; const Q = this.nuage = this.nuage || Array.from({ length: 788 }, (_q, i) => { const m = i * 311 % 788, a = m * 2.39996, u = 1 - 2 * (m + .5) / 788, r = Math.cbrt((m * .7548777 + .3) % 1) * (1 + .10 * Math.cos(2 * a + 2 * u) + .08 * Math.sin(3 * a - 4 * u)), s = Math.sqrt(1 - u * u), h = hasard(i + 900); return [r * s * Math.cos(a) * 1.25, r * u, r * s * Math.sin(a), h < .62 ? '#5b6377' : h < .80 ? '#3f6fe6' : h < .985 ? '#df4034' : '#f0c02c']; }), c = Math.cos(t * .4), s = Math.sin(t * .4), g = D.g; g.save(); Q.slice(0, n).map(([a, b, d, k]) => [a * c + d * s, b, -a * s + d * c, k]).sort((a, b) => a[2] - b[2]).forEach(([a, b, d, k]) => { const X = D.X(x + a * z), Y = D.Y(y + b * z), r = .105 * z * D.u * (1 + d * .10); g.globalAlpha = al; g.fillStyle = melange(k, '#e9effa', cl(.42 - d * .36, 0, .8)); g.beginPath(); g.arc(X, Y, r, 0, 7); g.fill(); g.globalAlpha = al * .45; g.fillStyle = '#ffffff'; g.beginPath(); g.arc(X - r * .3, Y - r * .3, r * .3, 0, 7); g.fill(); }); g.restore(); },
  /* a small bottle of medicine */
  ampoule(x, y, z, al, k = 1) { if (al < .01) return; D.pic('ombre', x, y - 1.32 * z, 1.9 * z, al * .4, 0, .2); D.plaque(x, y - .2 * z, 1.5 * z, 2.2 * z, '#eaf3fb', al, .22 * z); if (k > .02) D.plaque(x, y - 1.25 * z + 1.0 * z * k, 1.34 * z, 1.9 * z * k, '#bfe0f7', al, .16 * z); D.plaque(x, y + 1.02 * z, .8 * z, .28 * z, '#d7e2ee', al, .04 * z); D.plaque(x, y + 1.32 * z, 1.1 * z, .42 * z, '#e2742c', al, .07 * z); D.plaque(x, y - .35 * z, 1.5 * z, .95 * z, '#ffffff', al, .02); },
  /* a protein with a hole the shape of a small molecule */
  poche(x, y, z, al, t) { if (al < .01) return; const P = Array.from({ length: 80 }, (_q, i) => { const a = i / 80 * 6.2832, r = 3.3 + .32 * Math.sin(3 * a + 1) + .20 * Math.sin(5 * a + .6) + .05 * Math.sin(t * 1.5 + a * 2); return [x + r * 1.18 * Math.cos(a) * z, y + r * Math.sin(a) * z]; }); D.pic('ombre', x, y - 3.5 * z, 7.5 * z, al * .35, 0, .16); D.ligne(P, '#3d8f77', .10, al, { ferme: 1, plein: '#8ed3bd' }); }
};

function creerFilm({ at, SC, _, LG }) {
  const A = (n, L_) => Object.fromEntries(L_.map(([i, m]) => [m, at(n, i, m)])), dbt = (n, i = 0) => SC[n].beats[i].t0;
  const T0 = A(0, [[0, 'petite'], [1, 'invisible'], [1, 'ressort'], [2, 'ir'], [2, 'rx']]), T1 = A(1, [[0, 'ressort'], [1, 'etirer'], [1, 'plier'], [2, 'rythme'], [2, 'legers']]), T2 = A(2, [[0, 'rythme'], [0, 'absorbe'], [1, 'fort'], [1, 'traverse'], [2, 'dipole'], [2, 'transparent']]),
    T3 = A(3, [[0, 'creux'], [0, 'absorbee'], [1, 'oh'], [1, 'ch'], [2, 'co'], [2, 'trahit'], [3, 'empreinte']]), T4 = A(4, [[0, 'chambre'], [1, 'ethanol'], [1, 'detecteur'], [2, 'moins'], [2, 'calcule']]), T5 = A(5, [[0, 'courte'], [0, 'atomes'], [1, 'renvoie'], [2, 'ensemble'], [2, 'annulent'], [3, 'taches'], [3, 'distance']]),
    T6 = A(6, [[0, 'carte'], [1, 'atomes'], [1, 'liaisons'], [2, 'x'], [2, 'helice']]), T7 = A(7, [[0, 'atomes'], [0, 'insuline'], [1, 'produire'], [1, 'diabetiques'], [2, 'medicaments'], [2, 'proteine'], [3, 'anneau'], [3, 'intenses']]), TB = A('bilan', [[0, 'liaisons'], [1, 'electrons'], [1, 'atomes']]);
  /* two boxes side by side: bonds seen with infrared, atoms seen with X-rays */
  const deux = (t, al, a, b, ta, tb) => {
    const v = D.v, G = v ? [[.6, 2.3], [.6, -3.05]] : [[-5.0, -.45], [5.6, -.45]], z = v ? .70 : .96;
    [[a, SX.IR, ta], [b, SX.RX, tb]].forEach(([k, c, txt], i) => { if (k < .01) return; const [x, y] = G[i], w = v ? 5.9 : 5.4; St.onde(x - w, y, x - (v ? 2.5 : 3.45), y, i ? .30 : 1.0, .26, t * 1.3, c, al * k); if (i) SX.cafe(x, y, z, al * k, 0); else SX.cafe(x, y, z, 0, al * k, { lueur: SX.IR }); lab(txt, v ? 0 : x, y + (v ? 2.75 : 4.0), al * k, i ? P_.violet : P_.rouge, v ? .52 : .56); });
  };

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, b1 = dbt(0, 1), b2 = dbt(0, 2), al = fen(t, s), a = al * (1 - app(t, b2, .5));
      if (a > 0) {
        const z = v ? 1.0 : 1.0, k = app(t, b1 + .1, .8), W = v ? 7.2 : 8.4, H = v ? 6.0 : 6.4;
        { const e = a * (1 - k), n = 9; for (let i = 0; i < n; i++) for (let j = 0; j < 7; j++) { const d = Math.hypot((i - 4) / 4.2, (j - 3) / 3.2), q = cl(1 - d) * .55 + .08 * hasard(i * 7 + j * 3 + 5); D.plaque((i - 4) * W / n, (j - 3) * H / 7, W / n + .02, H / 7 + .02, melange('#eef2f9', '#7d879d', q), e, 0); } D.ligne([[-W / 2, -H / 2], [W / 2, -H / 2], [W / 2, H / 2], [-W / 2, H / 2]], '#6b7690', .08, e, { ferme: 1 }); D.big('?', 0, 0, 2.0, e * app(t, T0.petite - .2), { c: '#ffffff', w: 750, note: false }); }
        const X = v ? 4.3 : 8.2, e = a * k; if (e > .01) { SX.lampe(-X, 0, v ? .95 : 1.3, e, '#c9cfdd'); SX.oeil(X, 0, v ? .95 : 1.3, e); const r = seg(t, T0.invisible - .3, T0.invisible + .6), q = seg(t, T0.ressort - .6, T0.ressort + .3), m = v ? 1.5 : 2.4; for (const y of [-.45, .45]) { St.onde(-X + (v ? 1.0 : 1.4), y, L(-X + (v ? 1.0 : 1.4), -m, r) + .01, y, .8, .18, t * 1.4, '#7a86a0', e * (r > .02 ? 1 : 0)); St.onde(m, y, L(m, X - (v ? .8 : 1.1), q) + .01, y, .8, .10, t * 1.4, '#7a86a0', e * (q > .02 ? 1 : 0)); } D.ball('#aab4c8', 0, 0, v ? 1.35 : 2.0, e, '?', { tc: '#ffffff' }); lab(_('lumière invisible', 'invisible light'), v ? -2.6 : -5.0, v ? 2.2 : 2.0, e * app(t, T0.invisible), P_.gris, .52); lab(_('ce qui ressort', 'what comes out'), v ? 2.7 : 5.1, v ? -2.2 : 2.0, e * app(t, T0.ressort), P_.eau, .52); }
      }
      deux(t, al, app(t, T0.ir - .3), app(t, T0.rx - .3), _('infrarouge : les liaisons', 'infrared: the bonds'), _('rayons X : les atomes', 'X-rays: the atoms'));
    },

    1(t) {
      const v = D.v, s = SC[1].t0, b1 = dbt(1, 1), b2 = dbt(1, 2), a = fen(t, s, b1), b = fen(t, b1, b2), c = fen(t, b2);
      if (a > 0) { const k = app(t, T1.ressort - .3, .6), d = (v ? 2.7 : 3.6) + .55 * Math.sin((t - T1.ressort) * 5) * seg(t, T1.ressort - .2, T1.ressort + .8), y = .3; D.plaque(0, y, 2 * d, .34, '#98a3ba', a * (1 - k), .04); SX.ressort(-d, y, d, y, a * k, { n: 8, h: .62, w: .18 }); SX.boule('C', -d, y, 1.15, a); SX.boule('O', d, y, 1.10, a); lab(k > .5 ? _('un ressort', 'a spring') : _('une tige?', 'a rod?'), 0, -2.4, a, k > .5 ? P_.vert : P_.gris, .62); }
      if (b > 0) {
        const G = v ? [[0, 2.9], [0, -2.3]] : [[-5.0, .2], [5.0, .4]], z = v ? .95 : 1.15, p = Math.sin(t * 4.2);
        { const [x, y] = G[0], e = b * app(t, T1.etirer - .4), d = (2.0 + .5 * p) * z; SX.ressort(x - d, y, x + d, y, e, { n: 6, h: .48 * z, w: .15 }); SX.boule('C', x - d, y, .86 * z, e); SX.boule('O', x + d, y, .82 * z, e); lab(_('étirement', 'stretching'), x, y - (v ? 1.75 : 2.7), e, P_.eau, .56); }
        { const [x, y] = G[1], e = b * app(t, T1.plier - .4), q = .91 + .20 * p, l = 2.1 * z, h = [-1, 1].map(o => [x + o * l * Math.sin(q), y + .9 * z - l * Math.cos(q)]); h.forEach(r => SX.ressort(x, y + .9 * z, r[0], r[1], e, { n: 4, h: .30 * z, w: .13 })); D.ligne(Array.from({ length: 21 }, (_q, i) => { const u = L(-q, q, i / 20); return [x + 1.35 * z * Math.sin(u), y + .9 * z - 1.35 * z * Math.cos(u)]; }), '#c9187a', .09, e); h.forEach(r => SX.boule('H', r[0], r[1], .58 * z, e)); SX.boule('O', x, y + .9 * z, .86 * z, e); lab(_('flexion', 'bending'), x, y - (v ? 1.75 : 2.9), e, P_.rose, .56); }
      }
      if (c > 0) {
        const M = [['C', 'C', 990, 1, ['simple, atomes moyens', 'single, medium atoms']], ['C', 'O', 1715, 2, ['liaison double', 'double bond']], ['O', 'H', 3400, 1, ['atome très léger', 'very light atom']]];
        M.forEach(([p, q, f, n, txt], i) => { const x = v ? -2.6 : (i - 1) * 6.6, y = v ? (1 - i) * 3.55 + .4 : 1.5, e = c * app(t, i === 2 ? T1.legers - .4 : b2 + .3 + i * .5), w = f / 990 * 1.0, d = 1.25 + .16 * Math.sin(t * w * 5), W = v ? 4.6 : 5.0, X = v ? 2.75 : x, Y = v ? y : y - 2.35;
          for (let j = 0; j < n; j++) SX.ressort(x - d, y + (j - (n - 1) / 2) * .56, x + d, y + (j - (n - 1) / 2) * .56, e, { n: 5, h: n > 1 ? .20 : .32, w: .11 }); SX.boule(p, x - d, y, .72, e); SX.boule(q, x + d, y, q === 'H' ? .48 : .70, e);
          D.plaque(X, Y, W, 1.5, '#ffffff', e, .10); D.ligne(Array.from({ length: 161 }, (_q, j) => { const u = j / 160; return [X - W / 2 + .2 + u * (W - .4), Y + .48 * Math.sin((u * W / 2.0 * w - t * w * .8) * 6.2832)]; }), SX.IR, .08, e); D.big(_(...txt), v ? .1 : x, v ? y - 1.35 : -2.6, v ? .48 : .52, e, { note: false, c: '#4d5a75' }); });
      }
    },

    2(t) {
      const v = D.v, s = SC[2].t0, b1 = dbt(2, 1), b2 = dbt(2, 2), a = fen(t, s, b2), b = fen(t, b2), W = v ? 5.4 : 10.2, z = v ? .92 : 1.25;
      const voie = (y, e, lo, c, k0, M, amp, dedans, o = {}) => { if (e < .01) return; const m = (o.m || 2.1) * z, g = seg(t, k0, k0 + .9), h = seg(t, k0 + .9, k0 + 1.7), T = t * (o.f || 1.1); if (g > .02) St.onde(-W, y, L(-W + .1, -m, g), y, lo, .42, T, c, e); if (h > .02) St.onde(m, y, L(m + .1, W, h), y, lo, .42 * (1 - dedans), T - 2 * m / lo, c, e * (1 - .82 * dedans)); Ch.mol3(M(Math.sin(t * (o.w || 6.9)) * amp), 0, y, { z, al: e, ombre: false }); };
      if (a > 0) {
        const k = seg(t, T2.absorbe - .2, T2.absorbe + .5), f = seg(t, T2.fort - .4, T2.fort + .4), Y = v ? 2.5 : 1.9; voie(Y, a, 1.25, SX.IR, s + .3, d => SX.co2(d), .30 + .45 * k + .55 * f, k);
        lab(k > .5 ? _('même rythme : absorbée', 'same rhythm: absorbed') : _('même rythme', 'same rhythm'), v ? 0 : -6.4, Y + (v ? 1.55 : 1.35), a * app(t, T2.rythme - .2), P_.rouge, .54); const e = a * app(t, b1 + 1.6, .6); voie(-Y, e, 2.5, '#e09a1f', b1 + 1.8, d => SX.co2(d), .22, 0, { f: .55 }); lab(_('autre rythme : elle traverse', 'another rhythm: it passes through'), v ? 0 : -5.6, -Y + (v ? 1.55 : 1.35), e * app(t, T2.traverse - .3), P_.or, .54);
      }
      if (b > 0) {
        const Y = v ? 2.6 : 1.9, w = 6.9, d = Math.sin(t * w), k = app(t, T2.dipole - .3); voie(Y, b, 1.25, SX.IR, b2 + .1, q => SX.co2(q), 1, 1); D.arrow(0, Y - 1.25 * z, 1.9 * Math.sign(d) * Math.max(.35, Math.abs(d)) * z, Y - 1.25 * z, b * k * cl(Math.abs(d) * 4 - .6), '#c9187a', .18); lab(_('CO₂ : le dipôle change', 'CO₂: the dipole changes'), v ? 0 : -6.0, Y + (v ? 1.55 : 1.35), b * k, P_.rose, .54);
        const e = b * app(t, T2.transparent - 1.5, .6); voie(-Y, e, 1.25, SX.IR, T2.transparent - 1.3, q => SX.n2(q), 1, 0, { m: 1.5 }); lab(_('N₂ : transparent', 'N₂: transparent'), v ? 0 : -7.2, -Y + (v ? 1.55 : 1.35), e * app(t, T2.transparent - .3), P_.vert, .54);
      }
    },

    3(t) {
      const v = D.v, s = SC[3].t0, b1 = dbt(3, 1), b2 = dbt(3, 2), b3 = dbt(3, 3), al = fen(t, s), W = v ? 9.6 : 13.6, H = v ? 5.4 : 5.9, x = v ? .3 : 3.1, y = v ? -1.6 : .35, p = app(t, b2 + .1, .8), f = app(t, b3 + .1, .6), X = n => x - W / 2 + SX.u(n) * W, Yc = (nom, n) => y - H / 2 + SX.T(nom, n) * H * .95;
      SX.cadre(x, y, W, H, al, 1, v ? .42 : .46); D.big(_('nombre d’onde (cm⁻¹)', 'wavenumber (cm⁻¹)'), x, y - H / 2 - (v ? .95 : 1.0), .46, al, { note: false, c: '#4d5a75', w: 550 }); D.tourne(x - W / 2 - .38, y, Math.PI / 2, () => D.big(_('lumière reçue', 'light received'), x - W / 2 - .38, y, .46, al, { note: false, c: '#4d5a75', w: 550 }));
      const oh = al * app(t, T3.oh - .3) * (1 - p), ch = al * app(t, T3.ch - .3) * (1 - p), co = al * app(t, T3.co - .3) * (1 - f), em = al * app(t, T3.empreinte - 1.2) ; SX.bande(x, y, W, H, 3700, 3080, '#e2402f', oh); SX.bande(x, y, W, H, 3060, 2820, '#5a6a8c', ch); SX.bande(x, y, W, H, 1810, 1630, '#7a3fd0', co, .20); SX.bande(x, y, W, H, 1500, 600, '#f0a92b', em, .22);
      SX.courbe(x, y, W, H, 'ethanol', al * Math.max(1 - p, f), { k: cl(seg(t, s + .4, T3.creux + .2) + (t > T3.creux ? 1 : 0)), c: '#1f6f9a' }); SX.courbe(x, y, W, H, 'propanone', al * p, { k: seg(t, b2 + .2, b2 + 1.6), c: '#8a3fc0' });
      { const e = al * app(t, T3.creux - .2) * (1 - app(t, b1)); D.arrow(X(3400), y + H * .36, X(3400), Yc('ethanol', 3400) + .25, e, '#c9187a', .13); lab(_('creux : lumière absorbée', 'dip: absorbed light'), X(v ? 2950 : 2900), y + H * .5 + .55, e * app(t, T3.absorbee - .3), P_.eau, .52); }
      const Yl = y - H / 2 + .45; D.big('O–H', X(3400), Yl, .60, oh, { c: '#c2261e', w: 700, note: false }); D.big('C–H', X(2930), Yl + (v ? .75 : 0), .56, ch, { c: '#4d5a75', w: 700, note: false }); D.big('C=O', X(1715) + (v ? .95 : 1.0), Yl + .3, .60, co, { c: '#6f2fbf', w: 700, note: false }); lab(_('l’empreinte', 'the fingerprint'), X(1040), y + H / 2 + .5, em, P_.or, .54);
      const Mx = v ? 0 : -7.4, My = v ? 3.55 : .9, z = v ? .95 : 1.15, rock = .5 * Math.sin(t * .7), e1 = al * (1 - p) * (1 - f), e2 = al * p * (1 - f); Ch.mol3('ethanol', Mx, My, { z, ry: rock, rx: .15, al: e1, marque: oh > .02 ? [[2, 8], '#ff8a7a', oh * .8] : ch > .02 ? [[], ''] : null }); Ch.mol3('propanone', Mx, My - .5 * z, { z, ry: rock * .8, rx: .1, al: e2, marque: co > .02 ? [[1, 2], '#c3a0f5', co] : null });
      const Nx = v ? 3.6 : Mx, Ny = v ? 4.6 : My - 2.9; D.big(_('éthanol', 'ethanol'), v ? 3.9 : Nx, Ny, .60, e1, { c: '#1f6f9a', note: false }); D.big(_('propanone', 'propanone'), v ? 3.7 : Nx, Ny, .60, e2, { c: '#8a3fc0', note: false });
      if (f > 0) { const e = al * f; [['ethanol', '#1f6f9a', _('éthanol', 'ethanol')], ['propanone', '#8a3fc0', _('propanone', 'propanone')]].forEach(([m, c, n], i) => { const a = v ? (i ? 2.7 : -2.7) : Mx, b = v ? 4.0 : i ? -1.6 : 2.6; Ch.mol3(m, a, b, { z: v ? .72 : .88, ry: rock, rx: .15, al: e }); D.big(n, a, b - (v ? 1.35 : 1.75), .54, e, { c, note: false }); }); }
    },

    4(t) {
      const v = D.v, s = SC[4].t0, b1 = dbt(4, 1), b2 = dbt(4, 2), al = fen(t, s), y = v ? 2.2 : 1.1, W = v ? 5.6 : 9.6, H = v ? 3.4 : 3.6, X = v ? 4.5 : 7.9, zl = v ? .85 : 1.2, plus = seg(t, T4.moins - .8, T4.moins + .4), et = seg(t, b1 - .1, T4.ethanol + .2), n = 6, abs = .45 * et + .33 * plus;
      SX.lampe(-X, y, zl, al, SX.IR); D.plaque(0, y, W, H, '#f3f8fd', al, .25); D.cadreFin(0, y, W, H, al); D.plaque(v ? -1.6 : -3.2, y + H / 2 + .55, .8, 1.1, '#c3cedf', al, .05); D.plaque(v ? 1.6 : 3.2, y - H / 2 - .35, .7, .7, '#c3cedf', al, .05);
      const de = al * app(t, T4.detecteur - .5); SX.oeil(X, y, zl, al * (.35 + .65 * app(t, T4.detecteur - .5)));
      /* rays that get weaker as they meet ethanol */
      const r = seg(t, s + .5, s + 1.6); for (let i = 0; i < 3; i++) { const Y = y + (i - 1) * .62 * (v ? .8 : 1), x0 = -X + 1.05 * zl, x1 = X - .72 * zl, x2 = L(x0, x1, r), xa = -W / 2, xb = W / 2, f = 1 - abs, wb = .15 * (1 - .5 * abs), A0 = al * .85; SX.rayon(x0, Math.min(xa, x2), Y, .15, .15, SX.IR, A0, A0); if (x2 > xa) { const u = cl((x2 - xa) / W); SX.rayon(xa, Math.min(xb, x2), Y, .15, L(.15, wb, u), SX.IR, A0, L(A0, A0 * f, u)); } if (x2 > xb) SX.rayon(xb, x2, Y, wb, wb, SX.IR, A0 * f, A0 * f); }
      /* breath: nitrogen, oxygen, water, then ethanol */
      const vent = seg(t, T4.chambre - 1.2, T4.chambre + .6), place = (i, m) => { const e = Ch.errer(i + m * 40, t, .35), a = hasard(i * 3 + m * 50 + 2), b = hasard(i * 5 + m * 50 + 9); return [-W / 2 + .7 + ((i % (v ? 4 : 7)) + .3 + .4 * a) * (W - 1.4) / (v ? 4 : 7) + e[0], y - H / 2 + .6 + (Math.floor(i / (v ? 4 : 7)) + .25 + .5 * b) * (H - 1.2) / 2 + e[1]]; };
      for (let i = 0; i < (v ? 8 : 14); i++) { const [a, b] = place(i, 0), k = cl(vent * 1.6 - (i % 7) * .09), px = v ? -1.6 : -3.2, py = y + H / 2 + 1.2; if (k > .01) Ch.mol3(i % 4 === 1 ? 'dioxygene' : i % 7 === 3 ? 'eau' : 'diazote', L(px, a, k), L(py, b, k), { z: v ? .30 : .36, rz: i + t * .3, al: al * k * .55, lettres: false, ombre: false }); }
      const E = v ? 5 : 7; for (let i = 0; i < E; i++) { const k = al * (i < (v ? 2 : 3) ? cl(et * 2 - i * .3) : cl(plus * 2 - (i - 3) * .25)), e = Ch.errer(i + 90, t, .30), [a_, b_] = (v ? [[-1.7, .7], [1.0, -.8], [-.6, -.9], [.3, .8], [1.9, .7]] : [[-3.4, -.6], [-.7, .75], [2.4, -.5], [.8, -.9], [3.6, .85], [-2.0, .9], [-1.6, -1.0]])[i], a = a_ + e[0] * .7, b = y + b_ + e[1] * .7, j = .10 * Math.sin(t * 16 + i); if (k > .01) { SX.disque(a, b, v ? .72 : .85, '#ff8a7a', k * .30); Ch.mol3('ethanol', a + j * .4, b, { z: v ? .38 : .44, rz: i * 1.3 + t * .2, al: k, lettres: false, ombre: false }); } }
      lab(_('haleine', 'breath'), v ? 1.1 : -.4, y + H / 2 + (v ? .8 : .75), al * app(t, T4.chambre - .6), P_.eau, .52); lab(_('éthanol', 'ethanol'), v ? -3.6 : 0, y - H / 2 - (v ? .75 : .75), al * app(t, T4.ethanol - .2), P_.rouge, .52); lab(_('lampe', 'lamp'), -X, y + (v ? 1.35 : 1.75), al, P_.gris, .48); lab(_('détecteur', 'detector'), v ? X - .45 : X, y + (v ? 1.35 : 1.75), de, P_.gris, .48);
      /* two gauges: light received, alcohol level */
      const J = v ? [[0, -2.0], [0, -4.0]] : [[-4.6, -3.15], [4.8, -3.15]], w = v ? 8.6 : 7.4, jauge = ([a, b], q, c, txt, e) => { if (e < .01) return; D.plaque(a, b, w, .62, '#ffffff', e, .10); D.plaque(a - w / 2 + w * q / 2, b, Math.max(.15, w * q), .62, c, e, .10); D.cadreFin(a, b, w, .62, e); D.big(txt, a - w / 2 + .05, b + .72, .50, e, { al: 'left', note: false, c: '#22304f' }); };
      jauge(J[0], 1 - abs, SX.IR, _('lumière reçue', 'light received'), de); jauge(J[1], .08 + (abs - .45) * 1.7 * seg(t, T4.calcule - .9, T4.calcule + .4) + .0, '#1f7fc0', _('taux d’alcool calculé', 'calculated alcohol level'), al * app(t, T4.calcule - 1.0));
    },

    5(t) {
      const v = D.v, s = SC[5].t0, b1 = dbt(5, 1), b2 = dbt(5, 2), b3 = dbt(5, 3), a = fen(t, s, b1), b = fen(t, b1, b3), c = fen(t, b3);
      if (a > 0) {
        const W = v ? 5.2 : 9.8, p = v ? 2.8 : 3.4, lo = p * .15 / .28, Y = v ? 2.0 : 1.7, y2 = v ? -2.2 : -1.6, k = seg(t, T5.courte - .9, T5.courte + .3), q = a * app(t, T5.atomes - .5); St.onde(-W, Y, L(-W + .1, W, k), Y, lo, .55, t * .8, SX.RX, a * (k > .01 ? 1 : 0), .13);
        const m = v ? 1 : 2; for (let i = -m; i <= m; i++) SX.boule(i % 2 ? 'B' : 'A', i * p, y2, v ? .80 : .95, q, { nu: 1 }); D.arrow(p / 2, y2 - 1.35, p - .08, y2 - 1.35, q, '#22304f', .11); D.arrow(p / 2, y2 - 1.35, .08, y2 - 1.35, q, '#22304f', .11); for (const e of [0, p]) D.ligne([[e, y2 - .9], [e, y2 - 1.75]], '#8b95a9', .05, q); D.big(_('0,28 nm', '0.28 nm'), p / 2, y2 - 2.15, .58, q, { note: false });
        const x0 = -lo * (v ? 1 : 1), e = a * app(t, T5.courte - .1); D.ligne([[0, Y + .95], [lo, Y + .95]], SX.RX, .10, e); for (const u of [0, lo]) D.ligne([[u, Y + .75], [u, Y + 1.15]], SX.RX, .08, e); D.big(_('0,15 nm', '0.15 nm'), lo / 2, Y + 1.55, .58, e, { c: SX.RX, note: false }); lab(_('rayons X', 'X-rays'), v ? -3.6 : -7.6, Y + (v ? 1.55 : 1.4), a, P_.violet, .54); lab(_('atomes d’un cristal', 'atoms of a crystal'), v ? -2.7 : -6.6, y2 + (v ? 1.45 : 1.75), q, P_.bleu, .54);
      }
      if (b > 0) {
        const bon = Math.asin(.5), an = seg(t, T5.annulent - 1.0, T5.annulent - .1), th = L(bon, Math.asin(.75), ez(an)), x = v ? 0 : -4.6, y = v ? 1.3 : .5, m = app(t, b2 + .1, .6), kin = seg(t, b1 + .2, b1 + 1.6), kout = seg(t, T5.renvoie - .5, T5.renvoie + .7), tour = SX.bragg(x, y, th, t, b, { w: v ? 4.8 : 4.8, n: v ? 2 : 3, d: v ? 1.45 : 1.6, lo: v ? 1.45 : 1.6, kin, kout, lin: v ? 4.4 : 4.5, lout: v ? 4.4 : 4.5 });
        lab(_('rayons X', 'X-rays'), x, v ? 4.7 : 3.8, b * app(t, b1 + .5), P_.violet, .52); lab(_('couches d’atomes', 'layers of atoms'), x, v ? -1.1 : -3.75, b * (1 - (v ? m : 0)), P_.bleu, .52);
        const e = b * m, X = v ? .4 : 6.2, Yy = v ? -3.05 : .45; SX.somme(X, Yy, v ? 7.4 : 7.0, tour, t, e, { h: v ? 1.0 : 1.55 }); const z = an > .5; lab(z ? _('elles s’annulent', 'they cancel out') : _('elles s’ajoutent', 'they add up'), v ? 0 : X, v ? -1.0 : -3.25, e * app(t, T5.ensemble - .2), z ? P_.gris : P_.vert, .54);
      }
      if (c > 0) {
        const k = seg(t, T5.taches - .8, T5.taches + .5), q = seg(t, T5.distance - .6, T5.distance + 1.2), pas = L(.95, .62, ez(q)), R = v ? 2.5 : 3.0, X = v ? -1.2 : 5.6, Y = v ? -2.4 : -.05, cx = v ? -1.6 : -3.0, cy = v ? 2.9 : -.05, n = 2, z = L(.86, .56, ez(1 - q)) ;
        const e = (.56 + .30 * ez(q)) * (v ? .84 : 1), G = 2; { const x0 = v ? -5.4 : -10.2, r = seg(t, b3 + .1, b3 + .9); D.ligne([[x0, cy], [L(x0, cx, r), cy]], SX.RX, .16, c * .8); if (r > .98) for (const [dx, dy] of v ? [[-1.9, 1.9], [0, 1.9], [1.9, 1.9], [-1.0, .9], [1.0, .9]] : [[-3.0, 2.2], [-3.0, 0], [-3.0, -2.2], [-3.0, 1.1], [-3.0, -1.1]]) D.ligne(v ? [[cx, cy], [X + dx, Y + dy]] : [[cx, cy], [X - R, Y + dy]], SX.RX, .06, c * k * .55); }
        for (let i = -G; i <= G; i++) for (let j = -G; j <= G; j++) SX.boule((i + j) % 2 ? 'B' : 'A', cx + i * e, cy + j * e, .22, c, { nu: 1 }); SX.taches(X, Y, R, c, pas, { k }); lab(_('cristal', 'crystal'), v ? 2.2 : cx, v ? cy : cy - 2.7, c, P_.bleu, .54); lab(_('des taches', 'spots'), v ? 3.4 : X, v ? Y : Y - R - .55, c * k, P_.gris, .54); lab(_('couches plus éloignées : taches plus proches', 'layers farther apart: spots closer together'), 0, v ? 5.1 : 3.75, c * app(t, T5.distance - .1), P_.vert, v ? .46 : .52);
      }
    },

    6(t) {
      const v = D.v, s = SC[6].t0, b1 = dbt(6, 1), b2 = dbt(6, 2), a = fen(t, s, b2), b = fen(t, b2);
      if (a > 0) {
        const G = v ? [-3.0, 3.35, 1.95, .1, -1.95] : [-6.6, .2, 3.0, 4.2, -.4], z = v ? .86 : .98, k = seg(t, T6.carte - .8, T6.carte + .9); SX.taches(G[0], G[1], G[2], a, v ? .42 : .58, { k: seg(t, s, s + 1) }); D.arrow(...(v ? [-.7, 3.0, .5, 1.7] : [-3.0, .2, -.7, .2]), a * app(t, T6.carte - 1.1), '#7a86a0', .20);
        SX.densite(G[3], G[4], z, a * (1 - .35 * app(t, T6.liaisons)), k); const p = seg(t, T6.atomes - .7, T6.atomes + .9); SX.cafe(G[3], G[4], z, u => a * cl(p * 2.2 - u * 1.2), a * app(t, T6.liaisons - .2, .7));
        lab(_('taches', 'spots'), v ? .4 : G[0], v ? 4.7 : -3.5, a, P_.gris, .54); lab(p > .5 ? _('la structure', 'the structure') : _('carte des électrons', 'electron map'), v ? 2.4 : G[3], v ? 3.0 : 3.8, a * app(t, T6.carte - .1), p > .5 ? P_.vert : P_.bleu, .54);
      }
      if (b > 0) {
        const k = seg(t, T6.x - 1.2, T6.x + .5), X = v ? 0 : -4.6, Y = v ? 2.0 : .1, r = v ? 2.55 : 3.4; SX.croixADN(X, Y, r, b, k); const q = b * app(t, T6.helice - .9, .7); if (v) D.tourne(0, -3.0, Math.PI / 2, () => SX.helice(0, -3.0, 9.6, 1.15, t, q, 1)); else SX.helice(5.2, -.1, 7.4, 1.6, t, q, 1);
        lab(_('un X de taches', 'an X of spots'), v ? 0 : X, v ? 5.05 : -3.8, b * k, P_.gris, .54); lab(_('une hélice', 'a helix'), v ? 0 : 8.6, v ? -4.85 : 0, q, P_.bleu, .54);
      }
    },

    7(t) {
      const v = D.v, s = SC[7].t0, b1 = dbt(7, 1), b2 = dbt(7, 2), b3 = dbt(7, 3), a = fen(t, s, b1), b = fen(t, b1, b2), c = fen(t, b2, b3), d = fen(t, b3);
      if (a > 0) { const k = seg(t, s + .3, T7.atomes + .2), n = Math.round(788 * ez(k)), X = v ? 0 : -3.4, Y = v ? .9 : 0; SX.proteine(X, Y, v ? 2.9 : 3.1, n, t, a); D.big(String(n), v ? 0 : 6.2, v ? -3.5 : .9, 1.6, a, { c: '#1f55e0', w: 700, note: false }); D.big(_('atomes placés', 'atoms placed'), v ? 0 : 6.2, v ? -4.6 : -.4, .60, a, { note: false }); lab(_('insuline', 'insulin'), v ? 0 : 6.2, v ? 4.9 : -2.0, a * app(t, T7.insuline - .3), P_.or, .60); }
      if (b > 0) { const n = v ? 3 : 6, dx = v ? 3.3 : 3.0, y = v ? .3 : -.2, z = v ? 1.25 : 1.15, u = (t - b1) * .9, L0 = n * dx; D.plaque(0, y - 1.35 * z - .35, v ? 11 : 20.4, .5, '#8f9bb3', b, .1); for (let i = 0; i < (v ? 6 : 12); i++) { const w = mod(u + i * dx, L0 + dx) - (L0 + dx) / 2 + dx / 2; D.ball('#c3cedf', mod(-u + i * (v ? 1.9 : 1.75), v ? 11 : 20.4) - (v ? 5.5 : 10.2), y - 1.35 * z - .85, .16, 0); if (i <= n) { const e = b * cl(((v ? 5.2 : 9.9) - Math.abs(w)) * 1.4), f = cl((w + (v ? 1.7 : 3.2)) * .6 + .1); SX.ampoule(w, y, z, e, f); D.big(_('insuline', 'insulin'), w, y - .35 * z, .34 * z / 1.15, e, { note: false, c: '#1f4f8a' }); } }
        lab(_('produite en grande quantité', 'produced in large amounts'), 0, v ? 4.2 : 3.2, b * app(t, T7.produire - .2), P_.vert, .56); lab(_('pour les personnes diabétiques', 'for people with diabetes'), 0, v ? -3.6 : -3.4, b * app(t, T7.diabetiques - .4), P_.or, .56); }
      if (c > 0) { const x = v ? 0 : 3.0, y = v ? -1.7 : 0, z = v ? .84 : 1.05, k = ez(seg(t, T7.proteine + .1, T7.proteine + 1.6)), w = v ? .66 : .82, px = x - .4, py = y + .2, m = { z: w, lettres: false, ombre: false, h: true }; SX.poche(x, y, z, c, t); const Q = Ch.mol3('aspirine', px, py, { ...m, al: .02 }); for (const q of Q) SX.disque(q.x, q.y, q.r + .24, '#3d8f77', c); for (const q of Q) SX.disque(q.x, q.y, q.r + .15, '#e9f3f8', c); for (const [i, j] of MOL.aspirine.b) D.ligne([[Q[i].x, Q[i].y], [Q[j].x, Q[j].y]], '#e9f3f8', .55, c); const ax = v ? -2.7 : -6.8, ay = v ? 3.2 : .8; Ch.mol3('aspirine', L(ax, px, k), L(ay, py, k), { ...m, al: c * app(t, T7.medicaments - .5), rz: (1 - k) * (.9 + .15 * Math.sin(t * 1.4)) }); lab(_('médicament', 'medicine'), v ? 2.6 : -6.8, v ? 4.3 : -3.5, c * app(t, T7.medicaments - .2) * (v ? 1 : 1 - k), P_.or, .56); lab(_('protéine', 'protein'), v ? 0 : 8.4, v ? -5.0 : -3.0, c * app(t, T7.proteine - .3), P_.vert, .56); }
      if (d > 0) { const x = 0, y = v ? .3 : -.1, rx = v ? 3.5 : 6.0, ry = v ? 3.0 : 2.7, E = a => [x + rx * Math.cos(a), y + ry * Math.sin(a)], C = Array.from({ length: 13 }, (_q, i) => E((i + .5) / 12 * 6.2832)), q = app(t, T7.intenses - .8, .8); D.ligne(C.slice(0, 12), '#aab6cb', .62, d, { ferme: 1 }); D.ligne(C.slice(0, 12), '#eef2f9', .36, d, { ferme: 1 }); for (let i = 0; i < 12; i++) { const [a0, b0] = C[i], [a1, b1_] = C[(i + 1) % 12], l = Math.hypot(a1 - a0, b1_ - b0), dx = (a1 - a0) / l, dy = (b1_ - b0) / l; D.plaque(a1, b1_, .95, .95, '#3f6fe6', d, .16); if (q > 0 && [0, 4, 5, 6, 10, 11].includes(i)) { const Lg = v ? 1.75 : 2.6, X = a1 + dx * Lg * q, Y = b1_ + dy * Lg * q; D.ligne([[a1 + dx * .45, b1_ + dy * .45], [X, Y]], SX.RX, .20, d * q); D.ligne([[a1 + dx * .45, b1_ + dy * .45], [X, Y]], '#e4d6ff', .07, d * q); D.plaque(X + dx * .3, Y + dy * .3, .7, .7, '#4a566f', d * q, .10); } }
        for (let j = 0; j < 9; j++) { const u = mod(t * 5 + j / 9 * 12, 12), i = Math.floor(u), f = u - i, A0 = C[i % 12], B0 = C[(i + 1) % 12]; St.e(L(A0[0], B0[0], f), L(A0[1], B0[1], f), d, .20); } lab(_('des électrons', 'electrons'), 0, y + .5, d * app(t, T7.anneau - .1), P_.bleu, .54); lab(_('des rayons X', 'X-rays'), 0, y - .7, d * q, P_.violet, .54); }
    },

    bilan(t) {
      const s = SC.bilan.t0; deux(t, fen(t, s), app(t, s + .3, .6), app(t, dbt('bilan', 1) + .2, .6), _('infrarouge : quelles liaisons?', 'infrared: which bonds?'), _('rayons X : où sont les atomes?', 'X-rays: where are the atoms?'));
    }
  };
}
const PLANCHES = {};
