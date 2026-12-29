charger({ terre: '/bio/outils/animaux/terre.webp', corps: '/bio/outils/corps/corps.webp' });
/* testosterone without the H of its carbons */
Object.assign(MOL, { testosterone: { a: [['C', -2.6, .94, -1.45], ['C', -2.4, .68, .06], ['C', -1.56, 1.8, .67], ['C', -.1, 1.76, .17], ['C', .57, .37, .34], ['C', -.32, -.79, -.21], ['C', .31, -2.15, .11], ['C', 1.71, -2.25, -.48], ['C', 2.6, -1.12, -.03], ['C', 3.82, -1.39, .47], ['C', 4.78, -.31, .81], ['O', 5.87, -.61, 1.3], ['C', 4.41, 1.1, .46], ['C', 2.91, 1.32, .61], ['C', 2.05, .31, -.21], ['C', 2.13, .67, -1.7], ['C', -1.72, -.66, .4], ['C', -2.79, -1.7, .05], ['C', -4.11, -1.01, .41], ['C', -3.76, .45, .75], ['O', -4.76, 1.35, .31], ['H', -5.6, 1.08, .73]], b: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9, 2], [9, 10], [10, 11, 2], [10, 12], [12, 13], [13, 14], [14, 15], [5, 16], [16, 17], [17, 18], [18, 19], [19, 20], [16, 1], [19, 1], [14, 4], [14, 8], [20, 21]] } });

/* What this lesson draws besides the tools of the course: the ruler that balances, the mass spectrometer, the globe. Used by film.js and activites.js.
   Two greens for the two isotopes of chlorine: light = chlorine 35, dark = chlorine 37 */
const ISO = {
  A: '#4ac986', B: '#14643a', PA: '#c4ecd3', PB: '#93cfab',
  /* among 100 chlorine atoms, 24 places for chlorine 37, spread by chance and always the same */
  lourd(i) { if (!this.L_) this.L_ = new Set(Array.from({ length: 100 }, (_, k) => k).sort((a, b) => hasard(a * 1.7 + 5) - hasard(b * 1.7 + 5)).slice(0, 24)); return this.L_.has(i); },
  /* the rank of the atom i among those of its isotope */
  rang(i) { if (!this.R_) { let a = 0, b = 0; this.R_ = Array.from({ length: 100 }, (_, k) => this.lourd(k) ? b++ : a++); } return this.R_[i]; },

  /* ================= the ruler =================
     ISO.regle({ x, y, w, a, b, p, ang, al }, (X, y) => ...): graduated from a to b, (x, y) = middle of its lower edge when it is level, w = length between a and b, p = mass above the support, ang = tilt (positive: the left side goes down).
     The function draws what lies on it: X(m) = place of the mass m, y = height of the upper edge. Gives back X */
  regle(o, f) {
    const { x, y, w, a, b } = o, p = o.p ?? (a + b) / 2, al = o.al ?? 1, e = o.e || .8, bord = o.bord ?? .45, k = w / (b - a), X = m => x + (m - (a + b) / 2) * k; if (al < .01) return X;
    D.tourne(X(p), y, o.ang || 0, () => {
      D.plaque(x + .04, y + e / 2 - .09, w + 2 * bord, e, 'rgba(27,22,51,.16)', al, .12); D.plaque(x, y + e / 2, w + 2 * bord, e, '#b98a35', al, .12); D.plaque(x, y + e / 2 + .015, w + 2 * bord - .09, e - .09, '#ffe3a1', al, .09);
      const n = Math.round((b - a) * 10); for (let i = 0; i <= n; i++) { const m = a + i / 10, q = Math.abs(m - Math.round(m)) < .01 ? .40 : Math.abs(2 * m - Math.round(2 * m)) < .01 ? .28 : .16; D.ligne([[X(m), y + e - .05], [X(m), y + e - .05 - q * e]], INK, q > .3 ? .05 : .03, al * (q > .3 ? 1 : .75)); }
      for (let m = Math.ceil(a - .01); m <= b + .01; m++) D.big(S3.nb(m), X(m), y + .27 * e, .52 * e, al, { w: 700, note: false, min: D.min * .85 }); if (f) f(X, y + e);
    }); return X;
  },
  /* the greatest tilt: the end of the ruler touches the table. h = height of the support */
  penche: (h, w, d = 0, bord = .45) => Math.asin(Math.min(.5, h / (w / 2 + bord + d))),
  /* the support, its tip at (x, y) */
  appui(x, y, h, al = 1, c = '#4a5878') { if (al < .01) return; const w = .62 * h; D.ligne([[x, y], [x + w, y - h], [x - w, y - h]], sombre(c, .25), .05, al, { ferme: 1, plein: c }); D.ligne([[x, y], [x + w, y - h], [x + w * .25, y - h]], c, 0, al, { ferme: 1, plein: sombre(c, .22) }); },
  table(x, y, w, al = 1) { D.plaque(x, y - .09, w, .18, '#8d9abb', al, .05); D.plaque(x, y - .04, w, .07, '#c6cede', al, .03); },
  /* a tray that rests on one point of the ruler: the mass X. w = width */
  bac(X, y, w, al = 1) { if (al < .01) return; D.ligne([[X, y], [X + .17, y + .27], [X - .17, y + .27]], '#39415a', .02, al, { ferme: 1, plein: '#39415a' }); D.plaque(X, y + .32, w, .12, '#59647a', al, .04); for (const s of [-1, 1]) D.plaque(X + s * (w / 2 - .03), y + .50, .06, .40, '#59647a', al, .02); },
  /* the place of the marble i in a tray: rows of `par` marbles, d apart, the first row at the height y */
  bille: (X, y, i, par, d) => [X + (i % par - (par - 1) / 2) * d, y + .38 + d / 2 + Math.floor(i / par) * d],
  /* n marbles in a tray. k(i) = 0 to 1: the marble i has come down from above. Gives back the height of the heap */
  tas(X, y, n, par, d, c, al = 1, k) { for (let i = 0; i < n; i++) { const q = k ? cl(k(i)) : 1; if (q <= 0) continue; const [a, b] = this.bille(X, y, i, par, d); D.ball(c, a, b + 4.2 * (1 - q * q), d * .48, al * Math.min(1, q * 5)); } return y + .38 + Math.ceil(n / par) * d; },
  /* the atoms of one isotope among the 100, in their order */
  suite(k) { return Array.from({ length: 100 }, (_, i) => i).filter(i => this.lourd(i) === !!k); },
  /* the two blocks that hold the ruler level. k = 1 in place, 0 taken away */
  cales(x, y, w, h, k, al = 1) { if (k * al < .01) return; for (const s of [-1, 1]) { const X = x + s * (w / 2 - .2 + 1.3 * (1 - k)); D.plaque(X, y - h / 2, .9, h, '#8d9abb', al * k, .07); D.plaque(X, y - h / 2 + .03, .76, h - .14, '#ccd5e5', al * k, .05); } },
  /* the length of one arm, under the ruler. o.x, o.y = place of the number */
  bras(x0, x1, y, s, al = 1, o = {}) { if (al < .01) return; const m = (x0 + x1) / 2, c = o.c || INK; for (const x of [x0, x1]) { D.ligne([[x, y + .24], [x, y - .24]], c, .06, al); D.arrow(m, y, x - Math.sign(x - m) * .10, y, al, c, .07); } if (s) D.big(s, o.x ?? m, o.y ?? y - .50, o.size || .5, al, { c, w: 700, min: D.min }); },

  /* ================= the mass spectrometer, seen from above =================
     The ions leave the source at (xs, Y0), go right, and enter the magnet at X0. There each one follows an arc of circle: radius RA for chlorine 35, RB for chlorine 37 (the gap is made larger). The magnet is a quarter of a ring: they leave it at the height Y0 + R0 and go on straight to the detector */
  X0: -1, Y0: -2.35, R0: 3, DET: 3, RA: 2.55, RB: 3.5,
  trajet(r, xs) { const T = Math.acos(1 - this.R0 / r), P = [[xs, this.Y0], [this.X0, this.Y0]]; for (let i = 1; i <= 36; i++) { const a = T * i / 36; P.push([this.X0 + r * Math.sin(a), this.Y0 + r * (1 - Math.cos(a))]); } const e = P[P.length - 1], d = (this.DET - e[1]) / Math.sin(T); P.push([e[0] + d * Math.cos(T), this.DET]); return P; },
  avance(P, s) { for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (s <= l) return mix(P[i - 1], P[i], s / l); s -= l; } return s; },
  secteur(ri, re, a0 = -90, a1 = 0) { const g = D.g, r = Math.PI / 180, x = D.X(this.X0), y = D.Y(this.Y0 + this.R0); g.beginPath(); g.arc(x, y, re * D.u, -a0 * r, -a1 * r, true); g.arc(x, y, ri * D.u, -a1 * r, -a0 * r, false); g.closePath(); },
  /* o.xs = place of the source, o.T0 = the ions start to leave (nothing: they stay in), o.voie = [part of the light path drawn, of the heavy one], o.aimant, o.capteur = 0 to 1: a golden outline, o.fil = where the cable of the detector goes, o.atomes = opacity of the atoms in the source */
  spectro(t, o = {}) {
    const xs = o.xs ?? -4.75, y0 = this.Y0, al = o.al ?? 1, R = [this.trajet(this.RA, xs), this.trajet(this.RB, xs)], xa = xs + 2.25; if (al < .01) return R;
    D.groupe(al, () => {
      const g = D.g; if (o.fil) D.ligne(D.lisse([[3.4, this.DET + .35], [L(3.4, o.fil[0], .4), this.DET + .45], [L(3.4, o.fil[0], .7), o.fil[1] - .1], o.fil], 10), '#59647a', .12, 1);
      D.pic('ombre', 1.3, -1.5, 8.4, .30, 0, .62); D.pic('ombre', xs + .8, y0 - 1.1, 6.4, .34, 0, .22);
      g.fillStyle = '#dd5a4d'; this.secteur(1.72, 4.14); g.fill(); g.fillStyle = '#c9463b'; this.secteur(3.62, 4.14); g.fill(); g.fillStyle = '#eceff5'; for (const [a, b] of [[-90, -80], [-10, 0]]) { this.secteur(1.72, 4.14, a, b); g.fill(); } g.strokeStyle = '#7c2c25'; g.lineWidth = .05 * D.u; this.secteur(1.72, 4.14); g.stroke();
      const T = Array.from({ length: 9 }, (_, i) => this.trajet(L(this.RA - .10, this.RB + .14, i / 8), xs + 1.4)); for (const [c, w] of [['#8693ae', 1.02], ['#f4f8ff', .88]]) for (const P of T) D.ligne(P, c, w, 1); D.coupe(() => this.secteur(1.72, 4.14), () => { for (const P of T) D.ligne(P, '#ffe5e0', .88, 1); });
      if (o.aimant > .01) { for (const [c, w, a] of [['#ffffff', .20, .9], [GOLD, .12, 1]]) { g.globalAlpha = o.aimant * a; g.strokeStyle = c; g.lineWidth = w * D.u; g.lineJoin = 'round'; this.secteur(1.66, 4.20); g.stroke(); } g.globalAlpha = 1; }
      D.plaque(xa, y0, 2.30, 2.0, '#8693ae', 1, .16); D.plaque(xa, y0, 2.14, 1.84, '#f4f8ff', 1, .1); D.plaque(xa + 1.10, y0, .24, .88, '#f4f8ff', 1, 0);
      for (const i of [0, 1, 2]) for (const s of [-1, 1]) { const x = xa + (i - 1) * .66; D.plaque(x, y0 + s * .55, .17, .62, '#4a566f', 1, .03); D.plaque(x - .035, y0 + s * .55, .05, .56, '#8c98b4', 1, .02); } Ch.charge(1, xa - .66, y0 + 1.30, o.signes ?? 1, .19); Ch.charge(-1, xa + .66, y0 + 1.30, o.signes ?? 1, .19);
      D.plaque(xs - 1.36, y0 + .35, .56, .34, '#8693ae', 1, .04); D.plaque(xs, y0, 2.36, 2.36, '#6b7892', 1, .22); D.plaque(xs, y0, 2.0, 2.0, '#f4f8ff', 1, .12); D.plaque(xs + 1.10, y0, .26, .36, '#f4f8ff', 1, 0);
      const F = Array.from({ length: 13 }, (_, i) => [xs - .42 + i * .07, y0 + .82 + (i % 2 ? .06 : -.06)]); D.pic('halo', xs, y0 + .82, 1.5, .75 + .12 * Math.sin(t * 7), 0, .55); D.ligne([[xs - .42, y0 + 1.0], ...F, [xs + .42, y0 + 1.0]], '#f0701a', .045, 1); for (let i = 0; i < 6; i++) { const k = mod(t * .9 + i / 6, 1); D.ball('E', xs + (hasard(i + 3) - .5) * .8, y0 + .74 - 1.55 * k, .045, bump(k, -.05, 1.05) * (o.electrons ?? 1)); }
      const na = o.atomes ?? 1; if (na > .01) [[-.52, .22, 0], [.35, .42, 0], [-.12, -.28, 1], [-.62, -.52, 0], [.52, -.45, 0]].forEach(([a, b, k], i) => { const e = Ch.errer(i + 4, t * 1.6, .10); D.ball(k ? this.B : this.A, xs + a + e[0], y0 + b + e[1], .17, na); });
      D.plaque(1.9, this.DET + .30, 3.7, .50, '#2f3a55', 1, .1); for (let i = 0; i < 16; i++) D.plaque(1.9 + (i - 7.5) * .225, this.DET + .13, .17, .16, '#8fd0ff', 1, .02); if (o.capteur > .01) D.cadreDe(1.9, this.DET + .30, 3.95, .75, o.capteur);
      const V = o.voie || [0, 0]; [this.A, this.B].forEach((c, k) => { if (V[k] > 0) D.ligne(R[k], c, .13, .85, { k: V[k] }); }); if (o.T0 != null) this.ions(t, R, xs, o.T0);
    }); return R;
  },
  /* the ions on their way: slow at the start, faster between the plates, then a steady speed. One out of four is chlorine 37 */
  sorte: i => [0, 0, 1, 0, 0, 0, 0, 1][mod(i, 8)],
  ions(t, R, xs, T0) { const dt = .30, v = 4.4, da = 2.9, ta = 2 * da / v, n = Math.floor((t - T0) / dt); for (let i = Math.max(0, n - 15); i <= n; i++) { const k = this.sorte(i), u = t - T0 - i * dt, p = this.avance(R[k], u < ta ? da * (u / ta) ** 2 : da + v * (u - ta)); if (Array.isArray(p)) D.ball(k ? this.B : this.A, p[0], p[1], .20, Math.min(1, u * 5), '+', { ts: 1.45 }); else if (p < 2.2) { const e = R[k][R[k].length - 1]; D.land(e[0], e[1], p / 2.2, '#e39a00', .42); } } },
  /* the screen of the instrument, around a graph */
  moniteur(x, y, w, h, al = 1) { if (al < .01) return; D.pic('ombre', x, y - h / 2, w * 1.2, al * .35, 0, .16); D.plaque(x, y, w + .34, h + .34, '#39415a', al, .24); D.plaque(x, y, w, h, '#ffffff', al, .12); },
  /* the peaks on a graph: I = [[mass, abundance], ...], C = colours, l = width of a peak, k = part of the height */
  pics(G, I, C, l, al = 1, k = 1) { I.forEach(([m, p], i) => { const [x, y] = G.P(m, 0), h = G.P(m, p * (typeof k === 'function' ? k(i) : k))[1] - y; if (h > .01) D.plaque(x, y + h / 2, l, h, C[i], al, .04); }); },
  /* a bar in two parts: chlorine 35 and chlorine 37 */
  parts(x, y, w, h, al = 1) { if (al < .01) return; D.plaque(x, y, w + .12, h + .12, '#ffffff', al, .1); D.plaque(x - .12 * w, y, .76 * w, h, this.A, al, .05); D.plaque(x + .38 * w, y, .24 * w, h, this.B, al, .05); D.big('76', x - .12 * w, y, h * .72, al, { note: false, w: 750 }); D.big('24', x + .38 * w, y, h * .72, al, { note: false, w: 750, c: '#fff' }); },
  /* one unit of mass */
  cube(x, y, s, al = 1) { D.plaque(x, y, s, s, '#a87410', al, .16 * s); D.plaque(x, y + .02 * s, s * .88, s * .86, '#ffcf45', al, .12 * s); D.big('u', x, y + .02 * s, s * .62, al, { note: false, w: 750 }); },

  /* ================= scenery ================= */
  /* a swimming pool that goes away from us: lanes, ropes with floats, a ladder, light on the water */
  piscine(t, al, v) {
    if (al < .01) return; const q = D.bords, g = D.g, vx = v ? 0 : -3.4, vy = v ? 8.8 : 5.5, yf = v ? 4.0 : 2.05, x0 = v ? -4.1 : -9.6, x1 = v ? 4.1 : .5, S = (vy - q.b + .4) / (vy - yf), P = (x, s) => [vx + (x - vx) * s, vy + (yf - vy) * s], M = (q.l + q.r) / 2, W = q.r - q.l + 1;
    D.groupe(al, () => {
      D.plaque(M, yf, W, 14, '#efe6d6', 1, 0); D.plaque(M, yf + .42 + 5, W, 10, '#d9eaf7', 1, 0); D.plaque(M, yf + .52, W, .22, '#8fbfdd', 1, 0); D.plaque(M, yf + 1.5, W, .10, '#b9d7ea', 1, 0);
      for (let i = -14; i <= 14; i++) D.ligne([P(vx + i * 1.5, .92), P(vx + i * 1.5, S)], '#ddd1bb', .03, 1); for (let j = 0; j < 9; j++) { const y = P(0, .94 * (S / .94) ** (j / 8))[1]; D.ligne([[q.l - .5, y], [q.r + .5, y]], '#ddd1bb', .03, 1); }
      D.ligne([P(x0 - .28, .955), P(x1 + .28, .955), P(x1 + .28, S), P(x0 - .28, S)], '#ffffff', .02, 1, { ferme: 1, plein: '#ffffff' }); const d = g.createLinearGradient(0, D.Y(yf), 0, D.Y(q.b)); d.addColorStop(0, '#a9e2f4'); d.addColorStop(.45, '#5fc3e8'); d.addColorStop(1, '#2f9fd6'); D.ligne([P(x0, 1), P(x1, 1), P(x1, S), P(x0, S)], '#4a9cc4', .05, 1, { ferme: 1, plein: d });
      D.coupe(() => { g.beginPath(); [P(x0, 1), P(x1, 1), P(x1, S), P(x0, S)].forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](D.X(a), D.Y(b))); g.closePath(); }, () => {
        for (let j = 0; j < 20; j++) { const s = S ** ((j + .5 + .22 * Math.sin(t * .8 + j * 1.7)) / 20); D.ligne(Array.from({ length: 57 }, (_, i) => { const p = P(L(x0, x1, i / 56), s); return [p[0], p[1] + s * (.055 * Math.sin(i * .62 + t * 1.5 + j * 2.1) + .035 * Math.sin(i * 1.31 - t * 1.1 + j))]; }), '#ffffff', .030 * s, .34); }
        for (const f of [.25, .5, .75]) { const x = L(x0, x1, f); D.ligne([P(x, 1), P(x, S)], '#dfe9f3', .02, 1); for (let k = 0; k <= 34; k++) { const s = S ** (k / 34), p = P(x, s); D.ball(k % 3 ? '#e2473a' : '#f4f6fb', p[0], p[1] + .03 * s * Math.sin(t * 1.8 + k * .5), .062 * s, 1); } }
      });
      for (const s of [1.30, 1.56]) { const p = P(x1, s); D.tube(D.lisse([[p[0] + .62 * s, p[1] + .06], [p[0] + .56 * s, p[1] + .58 * s], [p[0] + .22 * s, p[1] + .74 * s], [p[0] - .10 * s, p[1] + .52 * s], [p[0] - .12 * s, p[1] - .30 * s]], 10), .085 * s, '#aab6cb', 1); }
    });
  },
  /* the Earth seen from space, the longitude lon facing us, 24° north in the middle. lieu(...) = where a place (longitude, latitude) is seen */
  G_: {},
  globe(x, y, r, lon, al = 1) {
    const i = IMG.terre, c_ = this.G_; if (al < .01 || !i || !i.naturalWidth) return; const R = Math.max(12, Math.min(230, Math.round(r * D.u * (D.k || 1)))), k_ = R + '|' + lon; if (!c_.map) { const c = document.createElement('canvas'); c.width = 1080; c.height = 540; const q = c.getContext('2d', { willReadFrequently: true }); q.drawImage(i, 0, 0, 1080, 540); c_.map = q.getImageData(0, 0, 1080, 540).data; }
    if (!c_[k_]) { const n = 2 * R + 2, M = c_.map, f = 24 * Math.PI / 180, cf = Math.cos(f), sf = Math.sin(f), c = document.createElement('canvas'); c.width = c.height = n; const q = c.getContext('2d'), I = q.createImageData(n, n), P = I.data; for (let b = 0; b < n; b++) for (let a = 0; a < n; a++) { const X = (a - n / 2 + .5) / R, Y = -(b - n / 2 + .5) / R, d = X * X + Y * Y; if (d > 1.02) continue; const Z = Math.sqrt(Math.max(0, 1 - d)), y2 = Y * cf + Z * sf, z2 = Z * cf - Y * sf, u = mod(Math.floor(((Math.atan2(X, z2) + lon * Math.PI / 180) / 6.283185 + .5) * 1080), 1080), v = cl(Math.floor((.5 - Math.asin(cl(y2, -1, 1)) / Math.PI) * 540), 0, 539), k = (v * 1080 + u) * 4, s = Math.min(1.25, .55 + .95 * Math.max(0, -.45 * X + .5 * Y + .74 * Z)), h = (1 - Z) ** 3 * 70, e = (b * n + a) * 4; P[e] = M[k] * s + h * .6; P[e + 1] = M[k + 1] * s + h * .9; P[e + 2] = M[k + 2] * s + h * 1.4; P[e + 3] = 255 * cl((1 - Math.sqrt(d)) * R + .5); } q.putImageData(I, 0, 0); if (Object.keys(c_).length > 8) for (const z in c_) if (z !== 'map') delete c_[z]; c_[k_] = c; }
    const g = D.g, w = 2 * r * D.u * (1 + 1 / R), q = g.createRadialGradient(D.X(x), D.Y(y), r * D.u * .96, D.X(x), D.Y(y), r * D.u * 1.1); q.addColorStop(0, 'rgba(110,170,240,.55)'); q.addColorStop(1, 'rgba(110,170,240,0)'); g.save(); g.globalAlpha = al; g.fillStyle = q; g.beginPath(); g.arc(D.X(x), D.Y(y), r * D.u * 1.1, 0, 7); g.fill(); g.imageSmoothingQuality = 'high'; g.drawImage(c_[k_], D.X(x) - w / 2, D.Y(y) - w / 2, w, w); g.restore();
  },
  lieu(x, y, r, lon, lo, la) { const f = 24 * Math.PI / 180, l = (lo - lon) * Math.PI / 180, p = la * Math.PI / 180; return [x + r * Math.cos(p) * Math.sin(l), y + r * (Math.sin(p) * Math.cos(f) - Math.cos(p) * Math.cos(l) * Math.sin(f))]; }
};

function creerFilm({ at, SC, _, LG }) {
  const { lab, vu, sc, tot, nb, pc, ROUGE, BLEU, VERT, OR, EAU, MAUVE, GRIS } = S3, { A, B, PA, PB } = ISO, dbt = (n, i = 0) => SC[n].beats[i].t0, C35 = _('chlore 35', 'chlorine 35'), C37 = _('chlore 37', 'chlorine 37'), U = (x, d = 2) => nb(x, d) + '\u00a0u', UM = _('masse (u)', 'mass (u)');
  const square = (z, m, x, y, w, al, k = 0) => { if (al < .01) return; D.pic('ombre', x + .1, y - .58 * w, 1.5 * w, al * .4, 0, .2); Ma.carreau(z, x, y, w, al, { masse: m == null ? undefined : nb(m, 2), h: 1.2 * w }); if (k > 0) D.cadreDe(x, y - .46 * w, .66 * w, .27 * w, al * k); };       // a square of the periodic table with its atomic mass, k = a frame around the mass
  const frein = (t, T, a = .05) => t < T ? 0 : a * Math.exp(-2.2 * (t - T)) * Math.sin(6 * (t - T)), nuances = s => [clair(ATOMES[s], .42), sombre(ATOMES[s], .30)];       // the ruler comes to rest; two shades for two isotopes

  return {
    0(t) {
      const v = D.v, b1 = dbt(0, 1), b2 = dbt(0, 2), a = sc(t, SC[0].t0, b1), b = sc(t, b1, b2), c = sc(t, b2), M = { kase: at(0, 0, 'kase'), n: at(0, 0, 'n'), aucun: at(0, 1, 'aucun'), nombre: at(0, 2, 'nombre') };
      if (a > 0) {                                                                                  // the swimming pool, then the square of chlorine
        const k = seg(t, M.kase - .6, M.kase + .2), w = v ? 4.6 : 5.1;
        ISO.piscine(t, a, v); if (k > 0) square(17, 35.45, v ? 0 : L(15.5, 6.3, k), v ? L(-9.5, -2.2, k) : -.05, w, a, tot(t, M.n));
      }
      if (b > 0) {                                                                                  // chlorine atoms weighed one by one: they have only two masses
        const Q = [0, 0, 1, 0, 0, 0, 1, 0], T0 = b1 + .25, dt = .74, xs = v ? 0 : -6.0, ys = v ? 1.75 : -1.0, ws = v ? 4.9 : 6.6, r = v ? .95 : 1.25, W = 3.1, X = i => v ? (i - 1) * 3.72 : 1.5 + i * 3.8, y = v ? -4.5 : -2.7, h = v ? 3.5 : 4.4, q = tot(t, M.aucun), i0 = Math.floor((t - T0 - .2) / dt), n = [0, 0];
        Ch.balance(xs, ys, ws, i0 < 0 ? nb(0, 2) : nb(Q[Math.min(i0, 7)] ? 36.97 : 34.97, 2), b);
        for (let i = 0; i < 3; i++) { D.plaque(X(i), y + h / 2, W, h, 'rgba(255,255,255,.6)', b, .05); D.ligne([[X(i) - W / 2, y + h], [X(i) - W / 2, y], [X(i) + W / 2, y], [X(i) + W / 2, y + h]], '#59647a', .10, b); if (i === 1) D.plaque(X(1), y - .66, 2.4, .86, OR, b * q, .2); D.big(nb([34.97, 35.45, 36.97][i], 2), X(i), y - .66, .62, b, { w: 750 }); }
        Q.forEach((k, i) => { const T = T0 + i * dt, g = seg(t, T, T + .2), f = seg(t, T + .52, T + .9), j = n[k]++; if (g <= 0) return; const p = mix(mix([xs, ys + (v ? 3.6 : 5)], [xs, ys + r + .1], g), [X(2 * k) + (j % 3 - 1) * .96, y + .52 + Math.floor(j / 3) * .92], f); D.ball(k ? B : A, p[0], p[1] + 1.5 * Math.sin(Math.PI * f), L(r, .45, f), b * Math.min(1, g * 3), 'Cl', { ombre: 1 }); });
        D.place(X(1), y + .95, .5, b * q, t); lab(_('aucun|atome', 'no|atom'), X(1), y + 2.45, b * q, ROUGE, .52);
      }
      if (c > 0) {                                                                                  // the number, and the atoms that gather around it
        const k = seg(t, b2 - .1, M.nombre + .7), rx = v ? 4.4 : 8.6, ry = v ? 4.4 : 3.0, n = 16;
        for (let i = 0; i < n; i++) { const w = (i + .5) * 2 * Math.PI / n + t * .14, e = Ch.errer(i, t, .22), p = mix([(hasard(i + 2) - .5) * (v ? 10 : 21), (hasard(i + 50) - .5) * (v ? 10.5 : 7.4)], [rx * Math.sign(Math.cos(w)) * Math.abs(Math.cos(w)) ** .8, ry * Math.sign(Math.sin(w)) * Math.abs(Math.sin(w)) ** .8], k); D.ball(i % 4 === 2 ? B : A, p[0] + e[0], p[1] + e[1], v ? .55 : .62, c, 'Cl', { ombre: 1 }); }
        D.big(nb(35.45, 2) + '?', 0, 0, (v ? 2.1 : 3.1) * (1 + .07 * bump(t, M.nombre - .1, M.nombre + .8)), c, { w: 800 });
      }
    },

    1(t) {
      const v = D.v, b1 = dbt(1, 1), b2 = dbt(1, 2), b3 = dbt(1, 3), a = sc(t, SC[1].t0, b3), c = sc(t, b3), M = { u: at(1, 0, 'u'), douze: at(1, 1, 'douze'), double: at(1, 2, 'double'), v4: at(1, 2, 'v4'), un: at(1, 3, 'un'), nm: at(1, 3, 'nm') };
      if (a > 0) {                                                                                  // one balance, two weighings: carbon 12 against 12 units, magnesium 24 against two carbon 12
        const w = v ? 7.6 : 11, h = v ? 8.0 : 6.1, y = v ? -4.9 : -3.75, s = v ? .72 : .82, T = i => i ? L(b1 + .2, M.douze - .15, i / 11) : M.u - .2, n = Array.from({ length: 12 }, (_q, i) => seg(t, T(i), T(i) + .35)), N = n.reduce((p, q) => p + q, 0), e = seg(t, b2 - .2, b2 + .6), d2 = seg(t, M.double - .35, M.double + .1), j = Math.floor(N + .02);
        const [g, d] = S3.plateaux(0, y, w, h, L(N / 12 - 1, -.8 * (1 - d2), e) + frein(t, M.douze, .10) + frein(t, M.double + .1, .10), a), r = v ? 1.0 : 1.2, rr = v ? .74 : .98, rm = v ? 1.3 : 1.42;
        n.forEach((k, i) => { if (k > 0) ISO.cube(d[0] + (i % 4 - 1.5) * s, d[1] + .06 + s * (.5 + Math.floor(i / 4)) + 3.2 * (1 - k) ** 2, s * .96, a * Math.min(1, k * 3) * (1 - e)); });
        D.ball('C', L(g[0], d[0] - rr, e), L(g[1] + r, d[1] + rr, e) + 2.2 * Math.sin(Math.PI * e), L(r, rr, e), a, 'C', { ombre: 1 }); if (d2 > 0) D.ball('C', d[0] + rr, d[1] + rr + 3.4 * (1 - d2) ** 2, rr, a * d2, 'C', { ombre: 1 }); if (e > 0) D.ball('Mg', g[0], g[1] + rm + 3.4 * (1 - e) ** 2, rm, a * e, 'Mg', { ombre: 1 });
        const yn = y + h + (v ? .95 : .8); lab(_('carbone 12', 'carbon 12'), -w / 2, yn, a * (1 - e), '#ffffff', .52); lab(_('magnésium 24', 'magnesium 24'), -w / 2, yn, a * e, '#ffffff', .52);
        lab(_('unité de masse|atomique : u', 'atomic mass|unit: u'), d[0], d[1] - 1.15, a * tot(t, M.u) * (1 - seg(t, b1 - .1, b1 + .3)), OR, .52);
        lab(t < M.douze - .15 ? j + ' u' : _('exactement 12 u', 'exactly 12 u'), d[0], d[1] - .95, a * seg(t, b1, b1 + .4) * (1 - e), t < M.douze - .15 ? '#ffffff' : VERT, .62);
        lab('2 × 12 u', d[0], d[1] - .95, a * tot(t, M.double), '#ffffff', .62); lab(_('environ 24 u', 'about 24 u'), g[0], g[1] - .95, a * tot(t, M.v4), VERT, .62);
      }
      if (c > 0) {                                                                                  // a proton, a neutron, then the masses of four isotopes beside their mass numbers
        const r = v ? .62 : .80, x = v ? [-4.1, -1.7] : [-8.8, -5.4], y = v ? 4.4 : 2.65, q = seg(t, M.un + .7, M.un + 1.4), nx = v ? 2.7 : -7.1, ny = v ? 3.95 : -1.65, R = [[_('carbone 12', 'carbon 12'), '12', _('12 exactement', '12 exactly')], [_('magnésium 24', 'magnesium 24'), '24', nb(23.99, 2)], [C35, '35', nb(34.97, 2)], [C37, '37', nb(36.97, 2)]];
        ['p', 'n'].forEach((s, i) => { const e = Ch.errer(i + 3, t, .10); Ma.particule(s, x[i] + e[0], y + e[1], r, c); lab(i ? 'neutron' : 'proton', x[i], y - r - .62, c, '#ffffff', .46); }); lab(_('environ 1 u chacun', 'about 1 u each'), (x[0] + x[1]) / 2, y - r - 1.55, c * tot(t, M.un), OR, .52);
        Ma.noyau(nx, ny, 17, 18, { u: v ? .40 : .50, al: c * q, t }); lab(_('chlore 35 : 35 particules', 'chlorine 35: 35 particles').replace(v ? / ?: / : '¤', v ? '|' : ''), nx, ny - (v ? 1.55 : 1.75), c * q, PA, .46);
        const T = i => M.un + 1.0 + i * .5, P = S3.tableau({ x: v ? 0 : 3.95, y: v ? -2.0 : 0, w: v ? 10.6 : 12.2, h: v ? 1.12 : 1.3, l: v ? 3.3 : 3.6, cols: [_('nombre|de masse', 'mass|number'), UM], rows: R, size: v ? .46 : .56, tout: c * seg(t, b3 + .3, b3 + .8), al: (i, k) => i < 0 ? 1 : seg(t, T(i) + (k > 0 ? .25 : 0), T(i) + (k > 0 ? .55 : .3)), fonds: [-1, 0, 1, 2, 3].map(i => [i, 0, OR, tot(t, M.nm)]) }); void P;
      }
    },

    2(t) {
      const v = D.v, b1 = dbt(2, 1), b2 = dbt(2, 2), b3 = dbt(2, 3), a = sc(t, SC[2].t0), M = { spectro: at(2, 0, 'spectro'), electron: at(2, 0, 'electron'), ion: at(2, 0, 'ion'), aimant: at(2, 1, 'aimant'), chemin: at(2, 1, 'chemin'), legers: at(2, 2, 'legers'), lourds: at(2, 2, 'lourds'), detecteur: at(2, 3, 'detecteur'), m35: at(2, 3, 'm35'), m37: at(2, 3, 'm37') };
      const z0 = v ? .93 : .97, X = v ? .70 : -3.15, Y = v ? -1.9 : -.02, xs = v ? -4.6 : -6.2, y0 = ISO.Y0, P = (x, y) => [X + z0 * x, Y + z0 * y], k = seg(t, M.spectro + .7, M.spectro + 1.6) * (1 - seg(t, b1 - .1, b1 + .8)), Z = z0 * (3.4 / z0) ** k, p = mix(P(xs, y0), [0, 0], k), q = seg(k, .35, .85), h = t - M.electron, f = 1 / 3.4;
      const kp = seg(t, M.chemin - .5, M.chemin + 1.1), sx = v ? 0 : 6.95, sy = v ? 3.55 : .1, sw = v ? 10.6 : 7.1, sh = v ? 3.75 : 6.4, ec = a * (1 - seg(k, 0, .35));
      D.monde(p[0] - Z * xs, p[1] - Z * y0, Z, () => {                                              // the machine; in the first sentence, its source seen from very near
        ISO.spectro(t, { xs, al: a, T0: b1 + .5, voie: [kp, kp], aimant: vu(t, M.aimant - .2, b2 + .2), capteur: tot(t, M.detecteur), fil: [(v ? 4.4 : sx - sw / 2 - .1) / z0 - X / z0, ((v ? sy - sh / 2 : sy + 1.2) - Y) / z0], atomes: 1 - q, signes: 1 - q });
        if (q > 0) { const y = y0 - .07, R = 2.28 * f, w = 141.43 * Math.PI / 180, c7 = [xs + R * Math.cos(w), y + R * Math.sin(w)], s = 1 - Math.exp(-2.4 * Math.max(0, h));       // an electron of the hot wire hits the atom: two electrons leave
          Ma.atome(xs, y, { Z: 17, N: 18, C: [2, 8, h < 0 ? 7 : 6.0001], u: .27 * f, r0: .92 * f, dr: .68 * f, t: h, v: .22, te: .20 * f, al: a * q, ombre: false }); const el = (c, d, al = 1) => { D.pic('halo', c[0], c[1], 1.3 * f, a * q * al * .8); D.ball('E', c[0], c[1], .20 * f, a * q * al, '−', { ts: 1.7 }); };
          if (h < 0) el(mix([xs - .25, y0 + .76], [c7[0] + .06, c7[1] + .10], lin(h, -.55, 0)), 0, seg(h, -.6, -.45)); else { el([c7[0] - 1.30 * f * s, c7[1] + .30 * f * s]); el([c7[0] - .95 * f * s, c7[1] - 2.3 * f * s]); D.land(c7[0], c7[1], h / .7, '#e39a00', .85 * f); } }
      });
      if (q > .02) { const n = h > .1 ? 16 : 17, x = v ? -2.6 : -7.9, y = v ? -4.85 : -.1; D.carte(x, y, 4.5, 1.75, a * q); D.big(_('17 protons', '17 protons'), x, y + .36, .5, a * q, { c: '#b3231a', w: 700 }); D.big(n + _(' électrons', ' electrons'), x, y - .38, .5, a * q, { c: '#7a5600', w: 700 }); if (h > .1) D.cadreDe(x, y - .38, 3.7, .72, a * q * (1 - seg(h, 1.6, 2.2))); D.nom(_('électron arraché', 'electron knocked off'), v ? -2.7 : -7.9, v ? 4.95 : 2.9, [-3.05, 1.72], { al: a * q * tot(t, M.electron + .25), size: .5 }); lab(_('ion positif Cl⁺', 'positive ion Cl⁺'), v ? 2.7 : -7.9, v ? -4.85 : -2.3, a * q * tot(t, M.ion), BLEU, .56); }
      lab(_('spectromètre de masse', 'mass spectrometer'), v ? -1.8 : -7.0, v ? 1.0 : 2.6, a * tot(t, M.spectro) * (1 - seg(k, 0, .3)) * (t < b1 ? 1 : 0), OR, .58);
      if (ec > .01) {                                                                               // the screen: two peaks that grow
        ISO.moniteur(sx, sy, sw, sh, ec); const G = D.graphe({ x: sx + (v ? .25 : .30), y: sy + (v ? .28 : .20), w: sw - 1.6, h: sh - (v ? 1.95 : 2.3), xmin: 34, xmax: 38, ymax: 88, xs: [34, 35, 36, 37, 38], xt: UM, size: v ? .40 : .42 }), g = lin(t, b3 + .1, SC[2].t1 - .5); G.axes(ec); D.big(_('ions comptés', 'ions counted'), sx + (v ? .25 : .30) + (sw - 1.6) / 2 * (v ? 1 : -1) + (v ? 0 : .15), sy + sh / 2 - (v ? .42 : .5), .42, ec, { al: v ? 'right' : 'left', w: 650 });
        const I = [[34.97, 75.76], [36.97, 24.24]]; ISO.pics(G, I, [A, B], v ? .55 : .62, ec, g); I.forEach(([m, n], i) => { const w = G.P(m, n * g); D.big(i ? '37' : '35', w[0], w[1] + .36, .60, ec * tot(t, i ? M.m37 : M.m35), { w: 800 }); });
      }
      const l = (s, x, y, al, c, e = .5) => lab(s, ...P(x, y), a * al, c, e); l(_('plaques chargées', 'charged plates'), xs + 2.5, y0 + 2.0, vu(t, b1 + .7, M.chemin - .2), '#ffffff', .46); l(_('aimant', 'magnet'), v ? 2.9 : 3.15, v ? -3.55 : -3.0, tot(t, M.aimant), ROUGE);
      l(v ? 'Cl 35' : _('chlore 35|plus léger', 'chlorine 35|lighter'), v ? -.95 : -1.5, 1.15, tot(t, M.legers), PA, .48); l(v ? 'Cl 37' : _('chlore 37|plus lourd', 'chlorine 37|heavier'), v ? 4.35 : 4.72, 1.15, tot(t, M.lourds), PB, .48); l(_('détecteur', 'detector'), v ? -1.55 : -1.6, 3.3, tot(t, M.detecteur), EAU);
    },

    3(t) {
      const v = D.v, b1 = dbt(3, 1), b2 = dbt(3, 2), a = sc(t, SC[3].t0), M = { trois: at(3, 0, 'trois'), s76: at(3, 1, 's76'), s24: at(3, 1, 's24'), teneur: at(3, 2, 'teneur'), partout: at(3, 2, 'partout') }, k = seg(t, b1 - .3, b1 + .5), tn = tot(t, M.teneur), gl = seg(t, M.partout - 1.6, M.partout - 1.0);
      const o = { x: v ? .35 : L(-.1, -5.6, k), y: v ? L(.1, 3.1, k) : .25, w: v ? 9.0 : L(15, 7.6, k), h: v ? L(8.4, 3.2, k) : 5.0 }, G = D.graphe({ ...o, xmin: 34, xmax: 38, ymax: 88, xs: [34, 35, 36, 37, 38], xt: UM, size: .44 }), l = v ? 1.35 : L(1.7, .95, k), I = [[34.97, 75.76], [36.97, 24.24]], p = I.map(([m, n]) => G.P(m, n)), y0 = G.P(34, 0)[1], h1 = p[1][1] - y0;
      G.axes(a); D.big(_('ions comptés', 'ions counted'), p[0][0] + 1.65, o.y + o.h / 2 + .45, .46, a * (1 - tn), { al: 'left', w: 650 }); if (tn > .01) lab(_('teneur isotopique (%)', 'isotopic abundance (%)'), p[0][0] + 1.4, o.y + o.h / 2 + .45, a * tn, OR, v ? .46 : .50, { left: 1 }); ISO.pics(G, I, [A, B], l, a, 1 + .012 * Math.sin(t * 9)); I.forEach(([, n], i) => { lab(i ? C37 : C35, p[i][0], p[i][1] + .55, a * (1 - tn), i ? PB : PA, .48); lab(pc(n, 2), p[i][0], p[i][1] + .55, a * tn, i ? PB : PA, .52); });
      for (let i = 0; i < 3; i++) { const T = M.trois - .7 + i * .38, q = seg(t, T, T + .5), e = mix([p[1][0], y0 + h1 / 2], [p[0][0] + l * 1.12, y0 + (i + .5) * h1], q); if (q > 0 && k < .99) { D.plaque(e[0], e[1] + .8 * Math.sin(Math.PI * q), l * .94, h1 - .07, B, a * (1 - k), .05); D.big('× ' + (i + 1), e[0], e[1] + .8 * Math.sin(Math.PI * q), .5, a * (1 - k) * seg(q, .8, 1), { c: '#ffffff', w: 750, note: false }); } }
      const g = a * k * (1 - gl), d = v ? .50 : .62, gx = v ? 0 : 5.3, gy = v ? -2.65 : .42;
      if (g > .01) {                                                                                // 100 chlorine atoms, sorted by eye
        for (let i = 0; i < 100; i++) { const w = ISO.lourd(i), r = ISO.rang(i), T = w ? M.s24 - .25 + r * .025 : M.s76 - .35 + r * .011, q = lin(t, T, T + .25), e = Ch.errer(i, t, .03); D.ball(q > .4 ? (w ? B : A) : '#c6cddd', gx + (i % 10 - 4.5) * d + e[0], gy + (4.5 - Math.floor(i / 10)) * d + e[1], d * (.43 + .12 * bump(q, 0, 1)), g); }
        lab((v ? '76|' : '76 ') + C35, gx - (v ? 4.15 : 1.95), v ? gy : gy - 3.85, g * tot(t, M.s76), PA, .48); lab((v ? '24|' : '24 ') + C37, gx + (v ? 4.15 : 1.95), v ? gy : gy - 3.85, g * tot(t, M.s24), PB, .48);
      }
      if (gl > 0) {                                                                                 // almost the same share everywhere
        const x = v ? 0 : 5.0, y = v ? -2.75 : -.1, r = v ? 2.65 : 3.2, lon = -60; ISO.globe(x, y, r, lon, a * gl);
        [[-81.7, 43.7, 'Ontario', v ? -4.2 : .15, v ? -.55 : 2.0], [-69, -24, _('Chili', 'Chile'), v ? -4.2 : .15, v ? -4.35 : -1.9], [-36, 14, _('Atlantique', 'Atlantic'), v ? 4.2 : 9.8, v ? -.55 : 1.6]].forEach(([lo, la, n, X, Y], i) => { const q = a * tot(t, M.partout - .5 + i * .35), e = ISO.lieu(x, y, r, lon, lo, la); D.nom(n, X, Y, e, { al: q, size: .46 }); ISO.parts(X, Y - .85, v ? 2.4 : 2.7, .58, q); });
      }
    },

    4(t) {
      const v = D.v, b1 = dbt(4, 1), b2 = dbt(4, 2), b3 = dbt(4, 3), a = sc(t, SC[4].t0), M = { billes: at(4, 0, 'billes'), regle: at(4, 0, 'regle'), milieu: at(4, 1, 'milieu'), penche: at(4, 1, 'penche'), v: at(4, 2, 'v'), pres: at(4, 2, 'pres'), atomes: at(4, 2, 'atomes'), moy: at(4, 3, 'moy'), ten: at(4, 3, 'ten') };
      const w = v ? 10 : 16, y = v ? -1.35 : -1.45, h = v ? 1.4 : 1.5, d = v ? .41 : .42, X = m => (m - 36) * w / 4, Tf = M.penche - .4, u = lin(t, Tf, Tf + .55), T0 = M.billes - .3, T1 = b1 - 1.5, p = L(36, 35.45, seg(t, b2 + .5, M.v - .3)), pose = seg(t, M.milieu - .7, M.milieu - .1), cale = Math.max(1 - seg(t, Tf - .35, Tf), seg(t, b2 + .1, b2 + .5) * (1 - seg(t, M.v - .35, M.v - .05)));
      const ang = ISO.penche(h, w) * (u * u + (t > Tf + .55 ? -.05 * Math.exp(-5 * (t - Tf - .55)) * Math.abs(Math.sin(9 * (t - Tf - .55))) : 0)) * (1 - seg(t, b2 + .1, b2 + .55)) + frein(t, M.v - .05, -.035), J = [ISO.suite(0), ISO.suite(1)];
      ISO.table(0, y - h, v ? 11.2 : 20, a); ISO.cales(0, y, w, h, cale, a); ISO.appui(X(p) + 3.2 * (1 - pose), y, h, a * pose);
      ISO.regle({ x: 0, y, w, a: 34, b: 38, p, ang, al: a, bord: v ? .35 : .45 }, (X, y) => [34.97, 36.97].forEach((m, k) => { ISO.bac(X(m), y, 10 * d + .24, a); ISO.tas(X(m), y, k ? 24 : 76, 10, d, k ? B : A, a, i => { const T = L(T0, T1, J[k][i] / 99); return lin(t, T, T + .45); }); }));       // one marble for each atom, at the place of its mass
      const at1 = t > M.atomes - .2, at2 = t > M.ten - .2, z = 1 + .10 * bump(t, M.atomes - .3, M.atomes + .6) + .10 * bump(t, M.ten - .3, M.ten + .6), txt = k => (k ? C37 : C35) + '|' + (at2 ? pc(k ? 24.24 : 75.76, 2) : at1 ? (k ? 24 : 76) + _(' billes', ' marbles') : U(k ? 36.97 : 34.97)), q = [0, 1].map(k => a * seg(t, M.regle - .1 + k * .3, M.regle + .3 + k * .3));
      lab(txt(0), v ? X(34.97) : -8.75, v ? 4.35 : 1.3, q[0], PA, .50, { z }); lab(txt(1), v ? X(36.97) : 8.6, v ? 2.55 : .9 + 1.15 * cl(ang / ISO.penche(h, w)), q[1], PB, .50, { z });
      lab(_('appui à 36', 'support at 36'), v ? 2.9 : 3.0, y - .85, a * vu(t, M.milieu - .1, b2 + .1), '#ffffff', .48); const s = a * tot(t, M.pres); if (s > 0) { ISO.bras(X(34.97), X(35.45), y - .48, U(.48), s, { x: X(34.97) - (v ? .95 : 1.05), y: y - .50 }); ISO.bras(X(35.45), X(36.97), y - .48, U(1.52), s, { x: X(36.2) }); }
      lab(nb(35.45, 2), X(35.45), y - h - .68, a * tot(t, M.v) * (1 - seg(t, M.moy - .3, M.moy)), OR, .64); lab(_('moyenne pondérée : ', 'weighted average: ') + U(35.45), v ? -.6 : X(35.45), y - h - .68, a * seg(t, M.moy - .3, M.moy + .1), OR, v ? .56 : .60);
    },

    5(t) {
      const v = D.v, b1 = dbt(5, 1), b2 = dbt(5, 2), b3 = dbt(5, 3), a = sc(t, SC[5].t0), M = { mult: at(5, 0, 'mult'), add: at(5, 0, 'add'), dec: at(5, 1, 'dec'), c35: at(5, 2, 'c35'), c37: at(5, 2, 'c37'), tot: at(5, 3, 'tot'), mar: at(5, 3, 'mar') }, k = seg(t, b3 - .3, b3 + .5);
      const xb = v ? -5.2 : -9.6, xm = v ? -3.45 : -7.2, xf = v ? -1.95 : -5.05, xt = v ? -.35 : -2.8, xe = v ? 1.22 : -.55, xp = v ? 3.2 : 1.65, Y = v ? [3.95, 2.55] : [2.1, .35], s = v ? .60 : .90, yt = v ? .95 : -1.45, yb = v ? -.35 : -3.05, W = v ? 10.4 : 13.4, xw = v ? 0 : -3.1, hb = v ? .72 : .85, larg = v ? 3.0 : 4.0, dx = v ? 0 : L(3.1, 0, k), dy = v ? L(-2.4, 0, k) : 0, sq = v ? [-2.3, -3.35, 3.3] : [8.2, .35, 4.2], g = (m, x, y, al, c, e = s) => D.big(m, x, y, e, a * al, { c, w: 700 });
      D.monde(dx, dy, 1, () => {                                                                    // two rows: mass × abundance = product, then the sum
        const m0 = tot(t, SC[5].t0 + .5), m1 = tot(t, M.mult), m2 = tot(t, M.add), H = [[_('masse', 'mass'), xm, m0], [_('teneur', 'abundance'), xt, m1], [_('produit', 'product'), xp, m1]]; for (const [n, x, q] of H) g(n, x, Y[0] + (v ? 1.05 : 1.25), q, '#4d5a75', v ? .44 : .50);
        [[34.97, 75.76, .7576, 26.49, M.c35, A, '#1c8149'], [36.97, 24.24, .2424, 8.96, M.c37, B, '#0d4a2a']].forEach(([m, p, n, r, T, c, f], i) => {
          const y = Y[i], q = seg(t, M.dec - .25 + i * .35, M.dec + .2 + i * .35), e = tot(t, T); D.ball(c, xb, y, v ? .36 : .62, a * m0, 'Cl', { ombre: 1 }); g(U(m), xm, y, m0, f); g('×', xf, y, m1); g(pc(p, 2), xt, y + .55 * q, m1 * (1 - q), f); g(nb(n, 4), xt, y - .55 * (1 - q), q, f); g('=', xe, y, m1);
          D.plaque(xp, y, larg, s * 1.55, '#ffffff', a * m1 * .8, .14); D.ligne([[xp - larg / 2, y - s * .78], [xp + larg / 2, y - s * .78], [xp + larg / 2, y + s * .78], [xp - larg / 2, y + s * .78]], e > .5 ? c : '#8d9abb', .05, a * m1, { ferme: 1, tirets: e < .5 }); if (e > 0) g(U(r), xp, y, e, f, s * (1 + .12 * bump(t, T - .2, T + .5)));
        });
        g('÷ 100', xt, (Y[0] + Y[1]) / 2, vu(t, b1 + .5, M.dec + 1.4), '#7a4a00', s * .74); g('+', xp + larg / 2 + (v ? .36 : .55), (Y[0] + Y[1]) / 2, m2, INK, s * 1.0); D.ligne([[xp - larg / 2, (Y[1] + yt) / 2 + .02], [xp + larg / 2, (Y[1] + yt) / 2 + .02]], INK, .07, a * m2);
        const e = tot(t, M.tot); D.plaque(xp, yt, larg, s * 1.7, OR, a * e, .14); g(U(35.45), xp, yt, e, INK, s * 1.12 * (1 + .1 * bump(t, M.tot - .2, M.tot + .5)));
        const q = [seg(t, M.c35 - .2, M.c35 + .7), seg(t, M.c37 - .2, M.c37 + .7)], l1 = W * 26.49 / 35.45, l2 = W - l1, x0 = xw - W / 2; D.plaque(xw, yb, W + .14, hb + .14, '#ffffff', a * m1, .12); D.plaque(xw, yb, W, hb, '#dfe4ee', a * m1, .08);        // the same sum with lengths
        if (q[0] > 0) { D.plaque(x0 + l1 * q[0] / 2, yb, l1 * q[0], hb, A, a, .08); D.big(U(26.49), x0 + l1 / 2, yb, hb * .62, a * seg(q[0], .7, 1), { note: false, w: 750 }); } if (q[1] > 0) { D.plaque(x0 + l1 + l2 * q[1] / 2, yb, l2 * q[1], hb, B, a, .08); D.big(U(8.96), x0 + l1 + l2 / 2, yb, hb * .62, a * seg(q[1], .7, 1), { note: false, w: 750, c: '#ffffff' }); }
      });
      const e = seg(t, b3 + .1, b3 + .7), f = seg(t, M.tot + .5, M.mar + .1); if (e > 0) { square(17, null, sq[0], sq[1], sq[2], a * e, tot(t, M.mar)); if (f > 0) { const o = mix([xp, yt], [sq[0], sq[1] - .46 * sq[2]], f); D.big(nb(35.45, 2), o[0], o[1] + 1.2 * Math.sin(Math.PI * f), L(s * 1.12, .17 * sq[2], f), a, { w: 700, note: false }); } lab(_('masse atomique|relative', 'relative|atomic mass'), v ? 2.6 : sq[0], v ? sq[1] : -3.25, a * tot(t, M.mar), OR, .52); }
    },

    6(t) {
      const v = D.v, b1 = dbt(6, 1), b2 = dbt(6, 2), b3 = dbt(6, 3), a = sc(t, SC[6].t0, b2), c = sc(t, b2), M = { dix: at(6, 0, 'dix'), onze: at(6, 0, 'onze'), bv: at(6, 0, 'bv'), abondant: at(6, 1, 'abondant'), q80: at(6, 1, 'q80'), brv: at(6, 2, 'brv'), b80: at(6, 2, 'b80'), egalite: at(6, 3, 'egalite') };
      const y = v ? -2.3 : -1.6, h = v ? 1.4 : 1.45, chute = (T0, T1, n) => i => { const T = L(T0, T1, i / n); return lin(t, T, T + .45); };
      if (a > 0) {                                                                                  // boron: the support is known, the two heaps are found
        const w = v ? 10 : 12, cx = v ? 0 : 1.7, d = v ? .325 : .385, X = m => cx + (m - 10.5) * w / 3, [ca, cb] = nuances('B'), T0 = b1 + .2, T1 = M.q80 - .6, cale = 1 - seg(t, M.q80 - .25, M.q80 + .05), k = seg(t, b1 - .1, b1 + .6), pose = seg(t, M.bv - .6, M.bv);
        square(5, 10.81, v ? -4.1 : -8.9, v ? 4.25 : .3, v ? 2.1 : 3.1, a, tot(t, M.bv)); ISO.table(cx, y - h, w + (v ? 1.2 : 3), a); ISO.cales(cx, y, w, h, cale, a); ISO.appui(X(10.81), y - .8 * (1 - pose), h, a * pose);
        ISO.regle({ x: cx, y, w, a: 9, b: 12, p: 10.81, ang: frein(t, M.q80 + .05, .035), al: a, bord: v ? .35 : .45 }, (X, y) => [[10.01, 20], [11.01, 80]].forEach(([m, n], i) => { ISO.bac(X(m), y, 10 * d + .16, a * k); ISO.tas(X(m), y, n, 10, d, i ? cb : ca, a, chute(T0, T1, n)); }));
        [[M.dix, 5, 10.01, _('bore 10', 'boron 10'), 20, v ? [-4.1, -.1] : [-3.9, .2]], [M.onze, 6, 11.01, _('bore 11', 'boron 11'), 80, v ? [1.65, 3.6] : [8.2, .3]]].forEach(([T, n, m, s, p, f], i) => { const q = a * tot(t, T), e = mix([X(m), y + 1.75], f, k); Ma.noyau(e[0], e[1], 5, n, { u: v ? .42 : .48, al: q, t }); const l = v && i ? [L(0, 2.35, k), L(1.35, 0, k)] : [0, L(1.35, 1.5, k)]; lab(s + (t > M.q80 - .15 ? '|' + pc(p) : ''), e[0] + l[0], e[1] + l[1], q, i && t > M.abondant - .15 ? OR : '#ffffff', .52, { z: 1 + (i ? .12 : 0) * bump(t, M.abondant - .3, M.abondant + .6) }); });
        const s = a * seg(t, b1 + .3, b1 + .8); if (s > 0) { ISO.bras(X(10.01), X(10.81), y - .48, nb(.80, 2), s, { x: X(10.01) - .72, y: y - .5 }); ISO.bras(X(10.81), X(11.01), y - .48, nb(.20, 2), s, { x: X(11.01) + .85, y: y - .5 }); } lab(nb(10.81, 2), X(10.81), y - h - .66, a * tot(t, M.bv), OR, .62);
      }
      if (c > 0) {                                                                                  // bromine: the average falls where there is no atom
        const w = v ? 10 : 13, cx = v ? 0 : 1.9, d = v ? .41 : .36, X = m => cx + (m - 80) * w / 4, [ca, cb] = nuances('Br'), T0 = b3 + .1, T1 = M.egalite - .1, cale = 1 - seg(t, M.egalite + .45, M.egalite + .75), pose = seg(t, M.brv - .6, M.brv), k = seg(t, b3 - .1, b3 + .4), q = tot(t, M.b80);
        square(35, 79.90, v ? -4.1 : -8.9, v ? 4.25 : .3, v ? 2.1 : 3.1, c, tot(t, M.brv)); ISO.table(cx, y - h, w + (v ? 1.2 : 3), c); ISO.cales(cx, y, w, h, cale, c); ISO.appui(X(79.90), y - .8 * (1 - pose), h, c * pose);
        ISO.regle({ x: cx, y, w, a: 78, b: 82, p: 79.90, ang: frein(t, M.egalite + .75, .03), al: c, bord: v ? .35 : .45 }, (X, y) => { [[78.92, 51], [80.92, 49]].forEach(([m, n], i) => { ISO.bac(X(m), y, 10 * d + .16, c * k); ISO.tas(X(m), y, n, 10, d, i ? cb : ca, c, chute(T0, T1, n)); }); D.place(X(80), y + 1.0, v ? .42 : .55, c * q, t); D.croix(X(80), y + 1.0, v ? .22 : .30, c * q); });
        lab(_('brome 80', 'bromine 80'), v ? 2.3 : X(80), v ? 3.9 : y + .8 + (v ? 2.2 : 2.45) + L(0, .9, k), c * q, ROUGE, .52); const s = c * tot(t, M.egalite); lab(_('brome 79', 'bromine 79') + '|' + pc(50.69, 2), v ? X(78.92) : -5.4, v ? 2.15 : .8, s, clair(ca, .55), .50); lab(_('brome 81', 'bromine 81') + '|' + pc(49.31, 2), v ? X(80.92) : 8.9, v ? 2.15 : .8, s, clair(cb, .70), .50); lab(nb(79.90, 2), X(79.90), y - h - .66, c * tot(t, M.brv), OR, .62);
      }
    },

    7(t) {
      const v = D.v, b1 = dbt(7, 1), b2 = dbt(7, 2), a = sc(t, SC[7].t0, b2), c = sc(t, b2), M = { peu: at(7, 0, 'peu'), origine: at(7, 0, 'origine'), inter: at(7, 1, 'inter'), ia: at(7, 1, 'ia'), ib: at(7, 1, 'ib'), synth: at(7, 2, 'synth'), c13: at(7, 2, 'c13'), corps: at(7, 2, 'corps') };
      if (a > 0) {                                                                                  // three samples, three averages that are almost the same
        const gx = v ? -2.5 : -7.0, gy = v ? 2.95 : .1, r = v ? 2.45 : 3.2, lon = -62, xl = v ? -5.0 : -2.0, wl = v ? 10 : 11.8, y = v ? -2.75 : -.9, X = m => xl + (m - 35.44) / .02 * wl, k = seg(t, M.inter - .3, M.inter + .7), E = [[35.446, -69, -24, '#e8722a', _('engrais naturel,|Chili', 'natural fertilizer,|Chile'), v ? [-3.3, -.95] : [.9, 1.2]], [35.453, -38, 12, '#2f7fd6', _('eau de mer', 'sea water'), v ? [.7, -.75] : [4.9, 2.4]], [35.457, -83.7, 1.2, '#7b4bd6', _('argile du fond|du Pacifique', 'clay from the|Pacific floor'), v ? [3.85, -.95] : [8.9, 1.2]]];
        ISO.globe(gx, gy, r, lon, a); D.plaque(L(X(35.446), X(35.4515), k), y, (X(35.457) - X(35.446)) * k, .80, GOLD, a * .75 * Math.min(1, k * 4), .12); D.ligne([[xl - .3, y], [xl + wl + .3, y]], INK, .08, a);
        for (let i = 0; i <= 4; i++) { const m = 35.44 + i * .005; D.ligne([[X(m), y + .2], [X(m), y - .2]], INK, .06, a); D.big(nb(m, 3), X(m), y - .62, .42, a, { w: 600, min: D.min * .9 }); }
        E.forEach(([m, lo, la, col, n, l], i) => { const q = a * tot(t, M.peu + i * .22), o = a * tot(t, M.origine - .2 + i * .25), p = ISO.lieu(gx, gy, r, lon, lo, la), g = 1 + .12 * Math.sin(t * 4 + i * 2); D.ball_(p, .26 * g, '#ffffff', a); D.ball_(p, .18 * g, col, a); D.ligne([[X(m), y + .3], [l[0], l[1] - .3]], col, .06, o); lab(n, l[0], l[1], o, clair(col, .72), .46); D.ball_([X(m), y], .30, '#ffffff', q); D.ball_([X(m), y], .22, col, q); });
        const g = v ? [0, -4.6, .88] : [xl + wl / 2, -2.95, 1.0], s = [`[${nb(35.446, 3)}`, _('\u00a0;\u00a0', ', '), `${nb(35.457, 3)}]`], l = s.map(m => D.width(m, g[2] * D.u, 750) / D.u), T = l.reduce((p, q) => p + q, 0), x0 = g[0] - T / 2; [M.ia, (M.ia + M.ib) / 2, M.ib].forEach((T, i) => D.big(s[i], x0 + l.slice(0, i).reduce((p, q) => p + q, 0) + l[i] / 2, g[1], g[2], a * tot(t, T), { w: 750 }));
      }
      if (c > 0) {                                                                                  // the same molecule, two origins, a very small gap
        const yb = v ? -5.0 : -3.1, hb = v ? 2.4 : 3.3, xb = v ? 1.25 : 1.15, wb = v ? 1.6 : 1.5, cs = '#e8722a', cc = '#2f7fd6', q = [tot(t, M.synth), tot(t, M.corps - .1)], g = seg(t, M.synth + .2, M.synth + 1.1), e = seg(t, M.c13 - .3, M.c13 + .4), xl = v ? 2.9 : 5.5, ym = v ? 1.55 : .6, z = v ? .36 : .42, yl = v ? .05 : 2.45, rl = v ? 1.5 : 1.55;
        S3.flacon('', v ? -3.0 : -9.3, v ? 2.75 : -2.9, v ? 2.7 : 4.0, c, { contenu: '#f3efe2', niveau: .55 }); D.pic('corps', v ? 3.0 : 9.4, v ? 3.95 : 0, v ? 1.42 : 3.3, c); for (const s of [-1, 1]) Ch.mol3('testosterone', s * xl, ym + .12 * Math.sin(t * 1.1 + s), { z, ry: .35 * Math.sin(t * .5 + s), rx: .12, al: c, lettres: false });
        lab(_('testostérone|de synthèse', 'synthetic|testosterone'), v ? -3.0 : -5.6, v ? -.35 : 3.1, c * q[0], clair(cs, .72), .48); lab(_('testostérone|du corps', 'testosterone|from the body'), v ? 3.0 : 5.6, v ? -.35 : 3.1, c * q[1], clair(cc, .72), .48);
        D.ligne([[-xb - 1.3, yb], [xb + 1.3, yb]], INK, .07, c); [[-xb, .9915, cs], [xb, 1, cc]].forEach(([x, r, col]) => D.plaque(x, yb + hb * r * g / 2, wb, hb * r * g, col, c, .03)); lab(_('carbone 13', 'carbon 13'), 0, yb - .5, c * e, '#ffffff', .50);
        if (e > 0) { const s = v ? [0, -1.3] : [0, yl]; D.loupe([0, yb + hb], s[0], s[1], rl, c * e, () => { D.plaque(-.72, -1.5, 1.05, 2.2, cs, 1, .02); D.plaque(.72, -1.1, 1.05, 2.9, cc, 1, .02); D.ligne([[-1.4, .35], [1.4, .35]], INK, .04, 1, { tirets: 1 }); D.ligne([[-1.4, -.40], [1.4, -.40]], INK, .04, 1, { tirets: 1 }); D.arrow(-.72, .30, -.72, -.32, 1, RED, .08); }); }
      }
    },

    bilan(t) {
      const v = D.v, s0 = SC.bilan.t0, a = sc(t, s0), M = { moy: at('bilan', 0, 'moy'), isotopes: at('bilan', 0, 'isotopes'), mul: at('bilan', 1, 'mul'), add: at('bilan', 1, 'add'), ver: at('bilan', 1, 'ver'), pres: at('bilan', 1, 'pres') };
      const w = v ? 10 : 13, cx = v ? 0 : -2.6, y = v ? -2.0 : -1.95, h = v ? 1.25 : 1.15, d = v ? .37 : .335, X = m => cx + (m - 36) * w / 4, q = tot(t, M.isotopes), T0 = s0 + .1, J = [ISO.suite(0), ISO.suite(1)];       // the three views of 35.45: the ruler, the calculation, the square
      ISO.table(cx, y - h, w + (v ? 1.2 : 2.6), a); ISO.appui(X(35.45), y, h, a); ISO.regle({ x: cx, y, w, a: 34, b: 38, p: 35.45, ang: .018 * Math.sin(t * 1.7) * (1 - seg(t, M.ver - .5, M.ver)) + frein(t, M.pres - .2, .03), al: a, bord: v ? .35 : .45 }, (X, y) => [34.97, 36.97].forEach((m, k) => { ISO.bac(X(m), y, 10 * d + .2, a); ISO.tas(X(m), y, k ? 24 : 76, 10, d, k ? B : A, a, i => { const T = T0 + J[k][i] * .012; return lin(t, T, T + .4); }); }));
      lab(C35 + '|' + pc(75.76, 2), v ? -3.9 : -9.25, v ? 2.95 : .3, a * q, PA, .48); lab(C37 + '|' + pc(24.24, 2), v ? 1.6 : 4.1, v ? 1.0 : -.1, a * q, PB, .48); lab(_('moyenne pondérée', 'weighted average'), v ? -.6 : X(35.45), y - h - .65, a * tot(t, M.moy), OR, .56);
      const s = a * tot(t, M.pres); if (s > 0) { ISO.bras(X(34.97), X(35.45), y - .44, U(.48), s, { x: X(34.97) - .95, y: y - .46, size: .46 }); ISO.bras(X(35.45), X(36.97), y - .44, U(1.52), s, { x: X(36.25), size: .46 }); }
      S3.calc([nb(.7576, 4) + ' × ' + U(34.97), '+', '¦', nb(.2424, 4) + ' × ' + U(36.97), '=', U(35.45)], v ? 0 : -.6, v ? 4.7 : 3.15, v ? .66 : .78, a, { larg: v ? 10.8 : 18, k: i => tot(t, [M.mul, M.add, M.mul + .35, M.ver - .3, M.ver - .3][i]), c: { 0: '#1c8149', 2: '#0d4a2a' } });
      square(17, 35.45, v ? 4.25 : 8.7, v ? 2.65 : -.75, v ? 1.75 : 3.6, a, tot(t, M.ver));
    }
  };
}

const PLANCHES = {
  spectro: d => Ch.sur(d, () => { ISO.spectro(3.2, { T0: -1, voie: [1, 1] }); })
};
