/* The drawing tools of the light strand (SPH4U, strand E), object Lu. A lesson loads it with outils: 'lumiere'; a lesson of another course with outils: 'phy/outils/lumiere'.
   It comes after ph3/outils/decor.js (Dc) and physique.js (Ph) and holds: the true colour of a wavelength and of a mixture, fields of waves worked out point by point (ripple tank, openings, several sources),
   screens with their fringes, laser beams, a simple view in space, the objects of an optics bench, photons, soap films.
   Everything depends on the time only. Lengths are in units of the picture unless it says nm. al = opacity. */

const Lu = {
  /* colours of the strand: the two waves and their sum, path difference, wavelength, distance between two slits (or width of one), angle, distance to the screen, electric and magnetic fields, work function, dark room */
  C: { un: '#1f55e0', deux: '#12884f', somme: '#d8322a', dm: '#e86400', lo: '#c9187a', d: '#0a7d8c', th: '#7a4fd6', L: '#8a6100', E: '#d8322a', B: '#1f55e0', W: '#a0522d', nuit: '#0f1330' },
  rad: a => a * Math.PI / 180,

  /* ================= the colour of light =================
     nm(550) = '#rrggbb', the colour of one wavelength (380 to 750 nm; outside: a grey violet or a dark red, for what the eye does not see).
     melange_(f) = the colour of white light once f(l) of each wavelength is left, as three numbers from 0 to 1; teinte(f) = the same, written '#rrggbb'. The eye is the standard observer of 1931 (fits by Wyman and others, 2013) */
  xyz(l) { const q = (m, a, b) => Math.exp(-.5 * ((l - m) / (l < m ? a : b)) ** 2); return [1.056 * q(599.8, 37.9, 31) + .362 * q(442, 16, 26.7) - .065 * q(501.1, 20.4, 26.2), .821 * q(568.8, 46.9, 40.5) + .286 * q(530.9, 16.3, 31.1), 1.217 * q(437, 11.8, 36) + .681 * q(459, 26, 13.8)]; },
  lin(l) { const [X, Y, Z] = this.xyz(l); return [3.2406 * X - 1.5372 * Y - .4986 * Z, -.9689 * X + 1.8758 * Y + .0415 * Z, .0557 * X - .2040 * Y + 1.0570 * Z]; },
  gam: v => v <= 0 ? 0 : v >= 1 ? 1 : v <= .0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - .055,
  hex: c => '#' + c.map(v => Math.round(255 * cl(v)).toString(16).padStart(2, '0')).join(''),
  /* the colours a screen can show for each wavelength: closest hue, dimmer at both ends of what the eye sees */
  RAIES: [[380, '#46106e'], [400, '#6a1bb4'], [418, '#6b2be0'], [435, '#4a35f5'], [450, '#2a4cff'], [465, '#1470ff'], [480, '#0a9cf5'], [492, '#00c0d6'], [505, '#00cf92'], [520, '#18d350'], [535, '#46d824'], [552, '#8fdd12'], [568, '#d2dc0c'], [580, '#ffd20a'], [591, '#ffab05'], [602, '#ff8206'], [616, '#ff550f'], [632, '#fa2d16'], [650, '#ee1717'], [675, '#cf1010'], [700, '#a50c0c'], [750, '#6a0a0a']],
  NM: new Map,
  nm(l) {
    l = Math.round(l); if (this.NM.has(l)) return this.NM.get(l); const T = this.RAIES; let c;
    if (l < 380) c = '#8d86ad'; else if (l > 750) c = '#6b3030'; else { let j = 1; while (T[j][0] < l) j++; const [a, p] = T[j - 1], [b, q] = T[j], P = rgb(p), Q = rgb(q), k = (l - a) / (b - a); c = this.hex(P.map((v, i) => this.gam(L((v / 255) ** 2.2, (Q[i] / 255) ** 2.2, k)))); }
    this.NM.set(l, c); return c;
  },
  POIDS: null,
  poids() { if (this.POIDS) return this.POIDS; const P = [], S = [0, 0, 0]; for (let l = 390; l <= 700; l += 10) { const q = this.lin(l); q.forEach((v, i) => { S[i] += v; }); P.push([l, q]); } return this.POIDS = P.map(([l, q]) => [l, q.map((v, i) => v / S[i])]); },
  melange_(f) { const c = [0, 0, 0]; for (const [l, q] of this.poids()) { const k = f(l); c[0] += k * q[0]; c[1] += k * q[1]; c[2] += k * q[2]; } return c; },
  teinte(f, gain = 1) { return this.hex(this.melange_(f).map(v => this.gam(v * gain))); },
  /* the visible spectrum as a band centred on (x, y): o.min, o.max in nm, o.nm = the numbers written below, o.lignes = [[nm, strength], ...] only these lines on black, o.r = round corners */
  spectre(x, y, w, h, al = 1, o = {}) {
    if (al < .01) return; const a = o.min || 390, b = o.max || 710, X = l => x - w / 2 + (l - a) / (b - a) * w, n = 256, c = this.toile_('spectre' + a + b, n, 1), G = D.g; if (!c.fait) { const g = c.getContext('2d'); for (let i = 0; i < n; i++) { g.fillStyle = this.nm(a + (b - a) * (i + .5) / n); g.fillRect(i, 0, 1, 1); } c.fait = 1; }
    if (o.lignes) { D.plaque(x, y, w, h, '#0b0d1c', al, o.r ?? .08); if (o.fond) { G.save(); G.globalAlpha = al * o.fond; G.drawImage(c, D.X(x - w / 2), D.Y(y + h / 2), w * D.u, h * D.u); G.restore(); } for (const [l, k = 1] of o.lignes) if (l > a && l < b) { D.ligne([[X(l), y - h / 2 + .05], [X(l), y + h / 2 - .05]], this.nm(l), (o.e || .07) * 2.6, al * k * .28); D.ligne([[X(l), y - h / 2 + .05], [X(l), y + h / 2 - .05]], this.nm(l), o.e || .07, al * k); } }
    else D.coupe(() => D.rr(D.X(x - w / 2), D.Y(y + h / 2), w * D.u, h * D.u, (o.r ?? .08) * D.u), () => { G.globalAlpha = al; G.imageSmoothingEnabled = true; G.drawImage(c, D.X(x - w / 2), D.Y(y + h / 2), w * D.u, h * D.u); });
    for (const l of o.nm || []) { D.ligne([[X(l), y - h / 2], [X(l), y - h / 2 - .12]], o.c || INK, .045, al); D.big(String(l), X(l), y - h / 2 - .42, o.size || .40, al, { w: 600, c: o.c, note: false, min: D.min * .9 }); } return X;
  },

  /* ================= small pictures made point by point ================= */
  TOILES: new Map,
  toile_(cle, w, h) { let c = this.TOILES.get(cle); if (!c || c.width !== w || c.height !== h) { if (this.TOILES.size > 90) this.TOILES.clear(); c = document.createElement('canvas'); c.width = w; c.height = h; this.TOILES.set(cle, c); } return c; },
  /* draws a canvas on w x h units centred on (x, y) */
  poser(c, x, y, w, h, al = 1, rot = 0) { if (al < .01) return; const g = D.g; g.save(); g.globalAlpha = al; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.translate(D.X(x), D.Y(y)); if (rot) g.rotate(-rot); g.drawImage(c, -w * D.u / 2, -h * D.u / 2, w * D.u, h * D.u); g.restore(); g.globalAlpha = 1; },

  /* ================= fields of waves =================
     const F = Lu.champ('name', { w: 12, h: 8, lo: 1, ... }): the waves on w x h units around (0, 0), worked out once for each name (write the numbers that change in the name: 'fente' + a). lo = wavelength. What makes the waves:
       sources: [[x, y, strength 1, phase in turns 0], ...]                    points that go up and down
       mur: { x: -3, trous: [[-.5, .5], ...] }                                 a plane wave comes from the left, meets a wall at x with openings from y0 to y1, and spreads on the other side (Huygens: a point source every tenth of a wavelength)
       plan: 0                                                                 a plane wave, its direction in degrees
       f: (x, y) => [re, im, path]                                             anything else
     o.n = points per wavelength (14), o.amorti = 0: a point source does not get weaker with the distance.
     Lu.jouer(F, x, y, turns, { pal, al, front, moy, gain }) draws it: turns = number of periods since the start, front = how far the waves have gone (units; nothing = everywhere), pal = 'eau' or a wavelength in nm, moy = 1 shows the mean intensity in place of the crests; toile: 1 draws nothing and gives back the canvas, for V.toile */
  CHAMPS: new Map,
  champ(cle, o) {
    const vu = this.CHAMPS.get(cle); if (vu) return vu; const { w, h, lo } = o, pas = Math.max(lo / (o.n || 14), Math.sqrt(w * h / 90000)), N = Math.max(8, Math.round(w / pas)), M = Math.max(8, Math.round(h / pas)), A = new Float32Array(N * M), B = new Float32Array(N * M), P = new Float32Array(N * M), k = 2 * Math.PI / lo;
    let f = o.f; const mur = o.mur, r0 = o.r0 || lo;
    if (o.sources) f = (x, y) => { let a = 0, b = 0, p = 1e9; for (const [X, Y, s = 1, ph = 0] of o.sources) { const r = Math.hypot(x - X, y - Y), q = k * r + ph * 2 * Math.PI, m = o.amorti === 0 ? s : s * Math.min(1.25, Math.sqrt(r0 / (r + r0 * .35))); a += m * Math.cos(q); b += m * Math.sin(q); if (r < p) p = r; } return [a, b, p]; };
    if (o.plan != null) { const c = Math.cos(this.rad(o.plan)), s = Math.sin(this.rad(o.plan)); f = (x, y) => { const p = x * c + y * s; return [Math.cos(k * p), Math.sin(k * p), p + w / 2 * Math.abs(c) + h / 2 * Math.abs(s)]; }; }
    if (mur) {
      const H = [], dy = lo / 10, c0 = Math.sqrt(1 / lo) * Math.SQRT1_2; for (const [y0, y1] of mur.trous) { const n = Math.max(5, Math.round((y1 - y0) / dy)); for (let i = 0; i < n; i++) H.push([y0 + (y1 - y0) * (i + .5) / n, (y1 - y0) / n]); }
      const e0 = k * (mur.x + w / 2);
      f = (x, y) => {
        if (x < mur.x) { const q = k * (x + w / 2); return [Math.cos(q), Math.sin(q), x + w / 2]; } let a = 0, b = 0, p = 1e9; const X = Math.max(x - mur.x, 1e-3);
        for (const [Y, d] of H) { const r = Math.hypot(X, y - Y), m = c0 * d / Math.sqrt(Math.max(r, lo * .06)) * X / Math.max(r, 1e-3), q = k * r + e0, u = Math.cos(q), v = Math.sin(q); a += m * (u + v); b += m * (v - u); if (r < p) p = r; }
        if (X < lo * .22) for (const [y0, y1] of mur.trous) if (y > y0 && y < y1) { const z = X / (lo * .22), q = k * X + e0; a = L(Math.cos(q), a, z); b = L(Math.sin(q), b, z); }
        return [a * z0, b * z0, p + mur.x + w / 2];
      }; 
      /* narrow openings let little through: the waves after the wall are drawn stronger, up to o.k times, so that they can be seen */
      let z0 = 1; const [ya, yb] = mur.trous[0], [qa, qb] = f(mur.x + lo * 2.2, (ya + yb) / 2); z0 = Math.min(o.k ?? 3.2, Math.max(1, .8 / Math.max(.05, Math.hypot(qa, qb))));
    }
    for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const [a, b, p] = f((i + .5) / N * w - w / 2, h / 2 - (j + .5) / M * h), q = j * N + i; A[q] = a; B[q] = b; P[q] = p; }
    const F = { cle, w, h, lo, N, M, A, B, P }; if (this.CHAMPS.size > 26) this.CHAMPS.delete(this.CHAMPS.keys().next().value); this.CHAMPS.set(cle, F); return F;
  },
  PALETTES: new Map,
  palette(n) {
    const vu = this.PALETTES.get(n); if (vu) return vu; const T = new Uint8ClampedArray(256 * 3), pose = (i, c) => { T[3 * i] = c[0]; T[3 * i + 1] = c[1]; T[3 * i + 2] = c[2]; };
    if (n === 'eau' || n === 'ombre') { const S = n === 'eau' ? [[0, [30, 92, 158]], [.34, [62, 134, 198]], [.5, [96, 166, 220]], [.72, [168, 212, 243]], [1, [250, 254, 255]]] : [[0, [26, 31, 56]], [.4, [66, 78, 112]], [.5, [104, 118, 152]], [.72, [190, 202, 224]], [1, [255, 255, 255]]]; for (let i = 0; i < 256; i++) { const v = i / 255; let j = 1; while (S[j][0] < v) j++; const [a, p] = S[j - 1], [b, q] = S[j]; pose(i, p.map((z, e) => L(z, q[e], (v - a) / (b - a)))); } }
    else { const c = rgb(typeof n === 'number' ? this.nm(n) : n), f = [11, 14, 32]; for (let i = 0; i < 256; i++) { const v = i / 127.5 - 1, k = v < 0 ? .13 * (1 + v) : .13 + .87 * v ** 1.15, e = Math.max(0, v - .72) * 1.35; pose(i, f.map((z, j) => L(L(z, c[j], k), 255, e * .75))); } }
    this.PALETTES.set(n, T); return T;
  },
  jouer(F, x, y, tours, o = {}) {
    const al = o.al ?? 1; if (al < .01) return; const { N, M, A, B, P } = F, pal = this.palette(o.pal ?? 'eau'), c = this.toile_('champ' + (o.plan_ || '') + F.cle, N, M), g = c.getContext('2d'), I = c.image || (c.image = g.createImageData(N, M)), d = I.data, w = 2 * Math.PI * tours, C = Math.cos(w), S = Math.sin(w), G = 127 * (o.gain ?? .92), fr = o.front ?? 1e8, il = 1 / (F.lo * .7), m = o.moy || 0, Gm = 127 * (o.gainm ?? 1.0), base = o.pal && o.pal !== 'eau' && o.pal !== 'ombre' ? 0 : 128;
    for (let i = 0, j = 0; i < N * M; i++, j += 4) { const e = (fr - P[i]) * il, k = e <= 0 ? 0 : e >= 1 ? 1 : e * e * (3 - 2 * e); let v = 128 + G * k * (A[i] * C + B[i] * S); if (m) v = L(v, 128 + Gm * k * (Math.sqrt(A[i] * A[i] + B[i] * B[i])) ** 2 * .5 - (base ? 0 : 40 * (1 - Math.min(1, A[i] * A[i] + B[i] * B[i]))), m); const q = 3 * (v < 0 ? 0 : v > 255 ? 255 : v | 0); d[j] = pal[q]; d[j + 1] = pal[q + 1]; d[j + 2] = pal[q + 2]; d[j + 3] = 255; }
    g.putImageData(I, 0, 0); if (o.toile) return c; const pose = () => this.poser(c, x, y, F.w * (o.z || 1), F.h * (o.z || 1), al, o.rot || 0);
    if (o.r) D.coupe(() => D.rr(D.X(x - F.w * (o.z || 1) / 2), D.Y(y + F.h * (o.z || 1) / 2), F.w * (o.z || 1) * D.u, F.h * (o.z || 1) * D.u, o.r * D.u), pose); else pose();
  },
  /* rings on calm water, seen from above. G = [[x, y, s, strength 1], ...]: where a pebble fell and s = how far its first ring has gone (0 = nothing yet). lo = wavelength, o.queue = length of the train of rings. The picture is w x h units around (x, y) of the scene */
  RONDS: new Map,
  ronds(cle, w, h, lo, G, o = {}) {
    const al = o.al ?? 1; if (al < .01) return; const pas = Math.max(lo / 14, Math.sqrt(w * h / 60000)), N = Math.round(w / pas), M = Math.round(h / pas), q = o.queue || lo * 7, k = 2 * Math.PI / lo; let R = this.RONDS.get(cle);
    if (!R) { R = { D: G.map(([X, Y]) => { const a = new Float32Array(N * M), m = new Float32Array(N * M); for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const r = Math.hypot((i + .5) / N * w - w / 2 - X, h / 2 - (j + .5) / M * h - Y); a[j * N + i] = r; m[j * N + i] = Math.min(1.5, Math.sqrt(lo * 1.6 / (r + lo * .3))); } return [a, m]; }), T: Float32Array.from({ length: 1200 }, (_, i) => { const d = i / 1200 * (q + 2 * lo); return Math.cos(k * d) * cl(d / (lo * .8)) * Math.exp(-((d / q) ** 2) * 2.2) * cl((q + 2 * lo - d) / lo); }) }; this.RONDS.set(cle, R); }
    const c = this.toile_('ronds' + cle, N, M), g = c.getContext('2d'), I = c.image || (c.image = g.createImageData(N, M)), d = I.data, pal = this.palette('eau'), z = 1200 / (q + 2 * lo), T = R.T;
    for (let i = 0, j = 0; i < N * M; i++, j += 4) { let v = 0; for (let e = 0; e < G.length; e++) { const u = (G[e][2] - R.D[e][0][i]) * z; if (u > 0 && u < 1200) v += R.D[e][1][i] * T[u | 0] * (G[e][3] ?? 1); } const n = 3 * Math.max(0, Math.min(255, 128 + v * 112 | 0)); d[j] = pal[n]; d[j + 1] = pal[n + 1]; d[j + 2] = pal[n + 2]; d[j + 3] = 255; }
    g.putImageData(I, 0, 0); this.poser(c, o.x || 0, o.y || 0, w, h, al);
  },
  /* a body of water seen from the side: f(x) = height of its surface; down to yb (else the bottom of the picture), from xa to xb (else the whole width) */
  eau(f, al = 1, o = {}) { if (al < .01) return; const b = D.bords, a = o.xa ?? b.l - .1, e = o.xb ?? b.r + .1, yb = o.yb ?? b.b - .1, P = []; for (let x = a; x < e; x += .08) P.push([x, f(x)]); P.push([e, f(e)]); const g = D.g; g.save(); g.globalAlpha = al; const Y = Math.max(...P.map(q => q[1])), G = g.createLinearGradient(0, D.Y(Y), 0, D.Y(yb)); G.addColorStop(0, o.c || '#6db6ea'); G.addColorStop(1, o.c2 || '#1f5f9f'); g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(D.X(x), D.Y(y)) : g.moveTo(D.X(x), D.Y(y))); g.lineTo(D.X(e), D.Y(yb)); g.lineTo(D.X(a), D.Y(yb)); g.closePath(); g.fillStyle = G; g.fill(); g.restore(); g.globalAlpha = 1; D.ligne(P, o.trait || '#e8f7ff', o.w || .10, al); },
  /* a round buoy that floats: (x, y) = the surface of the water, r = its size, a = tilt in radians */
  bouee(x, y, r, a = 0, al = 1, o = {}) { Dc.plume(x, y, r, { al, rot: a }, (g, p) => { p('M-1 .10 C-1 -.62 -.5 -.86 0 -.86 C.5 -.86 1 -.62 1 .10 C1 .34 .86 .42 .70 .42 H-.70 C-.86 .42 -1 .34 -1 .10 Z', [o.c || '#f0503c', sombre(o.c || '#f0503c', .22), .4, -.8]); p('M-1 .02 C-1 -.12 1 -.12 1 .02 V.20 C1 .08 -1 .08 -1 .20 Z', '#ffffff'); p('M-.16 .42 L-.09 1.35 H.09 L.16 .42 Z', '#5b6378'); g.fillStyle = '#ffd35c'; g.beginPath(); g.arc(0, 1.48, .22, 0, 7); g.fill(); p('M-.62 .30 C-.4 .36 -.2 .37 0 .37', null, 'rgba(255,255,255,.55)', .06); }); },
  /* a vibrator of a ripple tank seen from above: a round tip that goes in and out of the water with the phase (in turns); c = its colour */
  pointe(x, y, r, tours, c, al = 1, nom = '') { const k = Math.sin(2 * Math.PI * tours); D.ball_([x + .03, y - .05], r * (1.12 + .10 * k), 'rgba(10,30,60,.35)', al); D.ball(c, x, y, r * (1 + .12 * k), al, nom, { ts: 1.0, tc: '#fff' }); },
  /* two sources at (-e, 0) and (e, 0): nodale(e, m, y) = the x at the height y where one path is m units longer than the other (m > 0: to the right). nodales draws the lines for m = (n - 1/2) lo, on both sides, around (X, Y) = the middle of the sources, from the height y0 to y1, inside |x| < o.xmax; o.n = only this one, o.cote = 1 or -1 only this side */
  nodale(e, m, y) { return m / 2 * Math.sqrt(1 + y * y / Math.max(1e-6, e * e - m * m / 4)); },
  nodales(X, Y, e, lo, y0, y1, al = 1, o = {}) { if (al < .01) return; for (let n = 1; (n - .5) * lo < 2 * e - .02; n++) if (!o.n || o.n === n) for (const s of o.cote ? [o.cote] : [-1, 1]) { const P = []; for (let y = y0; y <= y1 + .001; y += .12) { const x = s * this.nodale(e, (n - .5) * lo, y); if (Math.abs(x) < (o.xmax || 99)) P.push([X + x, Y + y]); } if (P.length > 1) D.ligne(P, o.c || '#ffffff', o.w || .09, al, { tirets: o.plein ? 0 : 1 }); } },
  /* the wall of a field with openings, drawn over it: x, trous = [[y0, y1], ...], from ya to yb */
  mur(x, trous, ya, yb, al = 1, o = {}) { const e = o.e || .22, c = o.c || '#3a4056', T = [...trous].sort((a, b) => a[0] - b[0]); let y = ya; for (const [a, b] of [...T, [yb, yb]]) { if (a > y + .001) { D.plaque(x + .04, (y + a) / 2 - .05, e, a - y, 'rgba(12,14,36,.35)', al, .05); D.plaque(x, (y + a) / 2, e, a - y, c, al, .05); D.plaque(x - e * .22, (y + a) / 2, e * .2, Math.max(.01, a - y - .08), clair(c, .3), al * .7, .02); } y = b; } },

  /* ================= what a screen shows =================
     Lu.figure(x, y, w, h, I, { nm: 650 }): a screen of w x h units centred on (x, y). I(u) = intensity (1 = bright) at u, which goes from -1 to 1 along the width.
     nm = one wavelength; blanc: 1 = white light, and I is then I(u, wavelength). o.v = 1: the pattern goes up and down (u = 1 at the top) and w is the thickness. o.points = 1: the spot of a laser, not whole bands. o.expo = exposure (1.6), o.fond = the unlit screen, o.r = round corners, o.n = number of points (420) */
  figure(x, y, w, h, I, o = {}) {
    const al = o.al ?? 1; if (al < .01) return; const v = o.v ? 1 : 0, n = o.n || 420, m = o.points ? 44 : 1, c = this.toile_('fig' + (o.cle || '') + n + '_' + m, n, m), g = c.getContext('2d'), im = c.image || (c.image = g.createImageData(n, m)), d = im.data, X = o.expo ?? 1.6, f = rgb(o.fond || '#12152b').map(q => (q / 255) ** 2.2), base = o.nm ? rgb(this.nm(o.nm)).map(q => (q / 255) ** 2.2) : o.c ? rgb(o.c).map(q => (q / 255) ** 2.2) : null, V = [];
    for (let j = 0; j < m; j++) V.push(m === 1 ? 1 : Math.exp(-((((j + .5) / m * 2 - 1) / (o.points === 1 ? .42 : o.points)) ** 2)));
    for (let i = 0; i < n; i++) {
      const u = (i + .5) / n * 2 - 1; let R, T = 0; if (o.blanc) R = this.melange_(l => I(u, l)).map(q => Math.max(0, q)); else { T = Math.max(0, I(u)); R = base.map(q => q * T); }
      for (let j = 0; j < m; j++) { const q = 4 * (j * n + i), k = V[j], b = base ? Math.max(0, 1 - Math.exp(-X * T * k * .55) - .45) * .85 : 0; for (let e = 0; e < 3; e++) { const z = f[e] + (1 - f[e]) * (1 - Math.exp(-X * R[e] * k)); d[q + e] = 255 * this.gam(z + (1 - z) * b); } d[q + 3] = 255; }
    }
    g.putImageData(im, 0, 0); const lg = v ? h : w, ep = v ? w : h, pose = () => this.poser(c, x, y, lg, ep, al, v ? Math.PI / 2 : 0);
    if (o.r === 0) pose(); else D.coupe(() => D.rr(D.X(x - w / 2), D.Y(y + h / 2), w * D.u, h * D.u, (o.r ?? .1) * D.u), pose);
  },
  /* intensities. sinc2(x) = (sin πx / πx)²; fente(s, w) with s = sin θ / wavelength; deux slits d apart (w = their width, 0 = very narrow); reseau: N slits; airy(x): a round opening, x = π D sin θ / wavelength */
  sinc2: x => { const q = Math.PI * x; return Math.abs(q) < 1e-6 ? 1 : (Math.sin(q) / q) ** 2; },
  deux(s, d, w = 0) { return Math.cos(Math.PI * d * s) ** 2 * (w ? this.sinc2(w * s) : 1); },
  reseau(s, d, N, w = 0) { const q = Math.PI * d * s, b = Math.sin(q), r = Math.abs(b) < 1e-7 ? 1 : (Math.sin(N * q) / (N * b)) ** 2; return r * (w ? this.sinc2(w * s) : 1); },
  J1(x) { const a = Math.abs(x); let r; if (a < 8) { const y = x * x; r = x * (72362614232 + y * (-7895059235 + y * (242396853.1 + y * (-2972611.439 + y * (15704.4826 + y * -30.16036606))))) / (144725228442 + y * (2300535178 + y * (18583304.74 + y * (99447.43394 + y * (376.9991397 + y))))); return r; } const z = 8 / a, y = z * z, q = a - 2.356194491, p1 = 1 + y * (.00183105 + y * (-3.516396496e-5 + y * (2.457520174e-6 - y * 2.40337019e-7))), p2 = .04687499995 + y * (-2.002690873e-4 + y * (8.449199096e-6 + y * (-8.8228987e-7 + y * 1.05787412e-7))); r = Math.sqrt(.636619772 / a) * (Math.cos(q) * p1 - z * Math.sin(q) * p2); return x < 0 ? -r : r; },
  airy(x) { return Math.abs(x) < 1e-4 ? 1 : (2 * this.J1(x) / x) ** 2; },
  /* a square or round picture whose light is f(x, y) with x and y from -1 to 1: rings, spots. o.nm, or o.blanc with f(x, y, wavelength) (slow: keep o.cle the same when nothing changes, with o.garde: 1), o.rond = 1 cut in a disc, o.px = size in points (150) */
  image(cle, x, y, w, h, f, o = {}) {
    const al = o.al ?? 1; if (al < .01) return; const N = o.px || 150, M = Math.max(4, Math.round(N * h / w)), c = this.toile_('img' + cle, N, M);
    if (!(o.garde && c.fait)) { const g = c.getContext('2d'), im = g.createImageData(N, M), d = im.data, X = o.expo ?? 1.6, F = rgb(o.fond || '#0b0e20').map(q => (q / 255) ** 2.2), base = o.nm ? rgb(this.nm(o.nm)).map(q => (q / 255) ** 2.2) : o.c ? rgb(o.c).map(q => (q / 255) ** 2.2) : [1, 1, 1]; for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const a = (i + .5) / N * 2 - 1, b = (1 - (j + .5) / M * 2) * (o.carre === 0 ? 1 : h / w), q = 4 * (j * N + i); let R, T = 0; if (o.blanc) R = this.melange_(l => f(a, b, l)).map(z => Math.max(0, z)); else { T = Math.max(0, f(a, b)); R = base.map(z => z * T); } const s = o.blanc ? 0 : Math.max(0, 1 - Math.exp(-X * T * .55) - .45) * .85; for (let e = 0; e < 3; e++) { const z = F[e] + (1 - F[e]) * (1 - Math.exp(-X * R[e])); d[q + e] = 255 * this.gam(z + (1 - z) * s); } d[q + 3] = 255; } g.putImageData(im, 0, 0); c.fait = 1; }
    const pose = () => this.poser(c, x, y, w, h, al); if (o.rond) D.coupe(() => { D.g.beginPath(); D.g.ellipse(D.X(x), D.Y(y), w / 2 * D.u, h / 2 * D.u, 0, 0, 7); }, pose); else if (o.r === 0) pose(); else D.coupe(() => D.rr(D.X(x - w / 2), D.Y(y + h / 2), w * D.u, h * D.u, (o.r ?? .12) * D.u), pose);
  },

  /* ================= the dark room, beams and rays =================
     salle: a dark room behind everything. rayon: a beam of light through the points P, c = nm or colour; it shines on a dark background; o.w = thickness, o.k = part drawn, o.clair = 1 on a pale background */
  salle(al = 1, o = {}) { if (al < .01) return; const g = D.g; g.save(); g.globalAlpha = al; const q = g.createLinearGradient(0, 0, 0, D.H); q.addColorStop(0, o.haut || '#0b0f28'); q.addColorStop(1, o.bas || '#1d2348'); g.fillStyle = q; g.fillRect(0, 0, D.W, D.H); g.restore(); g.globalAlpha = 1; },
  coul(c) { return typeof c === 'number' ? this.nm(c) : c; },
  /* the same colour for a line on a dark background: violet, blue and deep red are lightened so that they can be seen */
  vif(c) { return typeof c !== 'number' ? c : c < 485 ? clair(this.nm(c), .30) : c > 640 ? clair(this.nm(c), .16) : this.nm(c); },
  rayon(P, c, al = 1, o = {}) { if (al < .01) return; const q = o.clair ? this.coul(c) : this.vif(c), w = o.w || .10, k = o.k; if (o.clair) { D.ligne(P, sombre(q, .12), w, al, { k, fleche: o.fleche, tirets: o.tirets, tete: o.tete }); return; } D.ligne(P, q, w * 4.2, al * .10, { k }); D.ligne(P, q, w * 2.4, al * .22, { k }); D.ligne(P, q, w, al, { k, fleche: o.fleche, tirets: o.tirets, tete: o.tete }); if (!o.mat) D.ligne(P, clair(q, .62), w * .34, al * .9, { k }); },
  /* a wide beam: a strip between two lines, fading: A = [[x0, y0], [x1, y1]] one edge, B = the other */
  nappe(A, B, c, al = .3) { D.ligne([...A, ...[...B].reverse()], c, 0, al, { ferme: 1, plein: this.coul(c) }); },
  halo(x, y, r, c, al = 1) { if (al < .01) return; const g = D.g, [a, b, d] = rgb(this.coul(c)), X = D.X(x), Y = D.Y(y), R = r * D.u, q = g.createRadialGradient(X, Y, 0, X, Y, R); q.addColorStop(0, `rgba(${a},${b},${d},.85)`); q.addColorStop(.25, `rgba(${a},${b},${d},.42)`); q.addColorStop(.6, `rgba(${a},${b},${d},.12)`); q.addColorStop(1, `rgba(${a},${b},${d},0)`); g.save(); g.globalAlpha = al; g.fillStyle = q; g.beginPath(); g.arc(X, Y, R, 0, 7); g.fill(); g.restore(); g.globalAlpha = 1; },
  /* a wave drawn as a line from (x0, y0) to (x1, y1): lo = wavelength, h = height, tours = turns since the start, f = other shape (s => value). It moves towards the end. Gives back nothing */
  onde(x0, y0, x1, y1, lo, h, tours, c, al = 1, o = {}) {
    if (al < .01) return; const l = Math.hypot(x1 - x0, y1 - y0); if (l < .02) return; const dx = (x1 - x0) / l, dy = (y1 - y0) / l, n = Math.max(4, Math.ceil(l / lo * 18)), q = o.lueur ? this.vif(c) : this.coul(c), P = Array.from({ length: n + 1 }, (_, i) => { const s = l * i / n, e = o.env ? o.env(s, l) : 1, k = h * e * Math.sin(2 * Math.PI * (s / lo - tours + (o.phase || 0))); return [x0 + dx * s - dy * k, y0 + dy * s + dx * k]; });
    if (o.lueur) { D.ligne(P, q, (o.w || .09) * 2.8, al * .22); } D.ligne(P, q, o.w || .09, al, { tirets: o.tirets });
  },
  /* a photon: a short packet of waves that goes in the direction a (radians); (x, y) = its middle; c = nm or colour; o.l = length, o.lo = wavelength on the picture, o.h = height, o.fleche = 0 no arrow head, o.lueur = 1 on a dark background */
  photon(x, y, a, c, al = 1, o = {}) {
    if (al < .01) return; const l = o.l || 1.5, lo = o.lo || .34, h = o.h || .20, q = o.lueur ? this.vif(c) : this.coul(c), w = o.w || .075, n = Math.max(50, Math.ceil(l / lo * 18)), C = Math.cos(a), S = Math.sin(a), P = Array.from({ length: n + 1 }, (_, i) => { const s = (i / n - .5) * l, k = h * Math.cos(Math.PI * s / l) ** 2 * Math.sin(2 * Math.PI * s / lo); return [x + s * C - k * S, y + s * S + k * C]; });
    if (o.lueur) D.ligne(P, q, w * 3, al * .25); D.ligne(P, q, w, al); if (o.fleche !== 0) { const e = .26 * (o.z || 1), X = x + C * (l / 2 + e * .9), Y = y + S * (l / 2 + e * .9); D.ligne([[X, Y], [X - e * Math.cos(a - .45), Y - e * Math.sin(a - .45)], [X - e * Math.cos(a + .45), Y - e * Math.sin(a + .45)]], q, .02, al, { ferme: 1, plein: q }); }
  },
  /* the hand of a clock that shows a phase (in turns, 0 = up, clockwise): r = radius, c = colour of the hand */
  aiguille(x, y, r, tours, c = INK, al = 1, o = {}) { if (al < .01) return; D.ball_([x + .02, y - .05], r * 1.02, 'rgba(27,22,51,.18)', al); D.ball_([x, y], r, o.fond || '#ffffff', al); const g = D.g; g.save(); g.globalAlpha = al; g.strokeStyle = o.bord || '#8a93a8'; g.lineWidth = Math.max(1, r * .09 * D.u); g.beginPath(); g.arc(D.X(x), D.Y(y), r * D.u, 0, 7); g.stroke(); g.restore(); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; D.ligne([[x + Math.cos(a) * r * .82, y + Math.sin(a) * r * .82], [x + Math.cos(a) * r * .96, y + Math.sin(a) * r * .96]], '#8a93a8', r * .06, al); } const a = Math.PI / 2 - 2 * Math.PI * tours, l = r * .80; Dc.vec(x, y, Math.cos(a) * l, Math.sin(a) * l, c, { al, w: r * .17, bord: 0 }); D.ball_([x, y], r * .12, c, al); },

  /* ================= a simple view in space =================
     const V = Lu.espace({ x, y, z: 1, lacet: 35, tangage: 18 }): V(a, h, p) = the place [X, Y] on the picture of the point a along the axis of the bench (to the right and away), h up, p towards the viewer. z = scale.
     V.plan([a, h, p], u, v, f): f(g) draws with the canvas on the flat surface that starts there; u and v = its two directions in space; there one unit is one unit and y goes up. V.quad(points, colour, al), V.ligne(points, colour, w, al, o). V.fig: a figure of Lu.figure put on a screen */
  espace(o = {}) {
    const a = this.rad(o.lacet ?? 35), b = this.rad(o.tangage ?? 18), z = o.z || 1, X0 = o.x || 0, Y0 = o.y || 0, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    const V = (x, y, p) => { const q = -x * sa + p * ca; return [X0 + z * (x * ca + p * sa), Y0 + z * (y * cb - q * sb)]; };
    V.z = z; V.quad = (P, c, al = 1, o = {}) => D.ligne(P.map(q => V(...q)), o.trait || c, o.w || 0, al, { ferme: 1, plein: c }); V.ligne = (P, c, w = .08, al = 1, o = {}) => D.ligne(P.map(q => V(...q)), c, w, al, o); V.rayon = (P, c, al = 1, o = {}) => Lu.rayon(P.map(q => V(...q)), c, al, o);
    V.plan = (O, u, v, f, al = 1) => { if (al < .01) return; const g = D.g, p = V(...O), U = V(O[0] + u[0], O[1] + u[1], O[2] + u[2]), W = V(O[0] + v[0], O[1] + v[1], O[2] + v[2]), k = D.u; g.save(); g.globalAlpha = al; g.transform((U[0] - p[0]) * k, -(U[1] - p[1]) * k, (W[0] - p[0]) * k, -(W[1] - p[1]) * k, D.X(p[0]), D.Y(p[1])); f(g); g.restore(); g.globalAlpha = 1; };
    /* a disc whose axis is the bench: centre, radius, colour, line */
    V.disque = (x, y, p, r, c, al = 1, o = {}) => { const P = []; for (let i = 0; i < 60; i++) { const t = i * Math.PI / 30; P.push([x, y + r * Math.sin(t), p + r * Math.cos(t)]); } V.quad(P, c, al, { trait: o.trait, w: o.w }); };
    /* puts the canvas made by a function that calls Lu.figure on a flat surface: O = lower corner, u, v = whole sides in space */
    V.toile = (c, O, u, v, al = 1) => V.plan(O, u, v, g => { g.imageSmoothingEnabled = true; g.scale(1, -1); g.drawImage(c, 0, -1, 1, 1); }, al);
    return V;
  },
  /* the canvas of a figure without drawing it, for V.toile: the same options as Lu.figure, the pattern goes along the width */
  bande(cle, I, o = {}) { const a = D.g, q = document.createElement('canvas').getContext('2d'); D.g = q; try { this.figure(0, 0, 1, 1, I, { ...o, cle, r: 0 }); } finally { D.g = a; } return this.TOILES.get('fig' + cle + (o.n || 420) + '_' + (o.points ? 44 : 1)); },

  /* ================= the optics bench (seen from the side or from above) =================
     laser: a small laser that sends its beam to the right; (x, y) = the opening, z = its length. o.rot, o.c = nm, o.on */
  laser(x, y, z = 2.4, o = {}) { const c = this.coul(o.c || 650); Dc.plume(x, y, z, { rot: o.rot || 0, al: o.al }, (g, p) => { p('M-1 -.135 H-.06 V.135 H-1 Z', ['#59617a', '#2b3044', .135, -.135], '#1c2033', .008); p('M-1 .06 H-.06 V.095 H-1 Z', 'rgba(255,255,255,.16)'); p('M-.06 -.085 H0 V.085 H-.06 Z', ['#c6ccd8', '#7c859b', .085, -.085], '#4b5165', .006); p('M-.80 -.05 h.34 v.10 h-.34 Z', '#f2c230'); p('M-.63 .035 L-.585 -.035 H-.675 Z', '#2b2436'); g.fillStyle = o.on === 0 ? '#5a617a' : c; g.beginPath(); g.arc(-.16, .055, .022, 0, 7); g.fill(); }); if (o.on !== 0) this.halo(x + .02 * z * Math.cos(o.rot || 0), y + .02 * z * Math.sin(o.rot || 0), .16 * z, c, (o.al ?? 1) * .7); },
  /* a screen seen from the side: a white board on its foot. (x, y) = the middle, h = height */
  ecran(x, y, h, al = 1, o = {}) { if (al < .01) return; D.plaque(x + .10, y, .16, h, '#8d96a8', al, .04); D.plaque(x, y, .10, h, '#f4f6fa', al, .03); if (o.pied) { D.plaque(x + .06, y - h / 2 - o.pied / 2, .12, o.pied, '#59607a', al, .02); D.plaque(x + .06, y - h / 2 - o.pied, 1.1, .14, '#59607a', al, .05); } },
  /* a mirror: a shiny line with its dark back. (x, y) = middle, l = length, rot = direction of the line, the back is on the left of that direction */
  miroir(x, y, l, rot = 0, al = 1) { Dc.plume(x, y, l, { rot, al }, (g, p) => { const e = .10 / l * 1.6; p(`M-.5 0 H.5 V${e} H-.5 Z`, ['#6b7489', '#3a4056', e, 0]); for (let i = 0; i < 12; i++) p(`M${-.5 + i / 12 + .02} ${e} l.05 ${-e}`, null, 'rgba(255,255,255,.22)', .008); p('M-.5 0 H.5', null, '#eaf4ff', .035 / l * 2.4); }); },
  /* a half-silvered plate: lets half of the light through */
  lame(x, y, l, rot = 0, al = 1) { Dc.plume(x, y, l, { rot, al }, (g, p) => { const e = .11 / l; p(`M-.5 ${-e} H.5 V${e} H-.5 Z`, 'rgba(150,205,240,.55)', '#d9f0ff', .02 / l * 1.6); p('M-.5 0 H.5', null, 'rgba(255,255,255,.65)', .02 / l * 1.4); }); },
  /* a lens seen from the side: h = height, e = thickness */
  lentille(x, y, h, e = .34, al = 1) { Dc.plume(x, y, 1, { al }, (g, p) => { const r = h / 2; p(`M0 ${-r} C${e * .72} ${-r * .5} ${e * .72} ${r * .5} 0 ${r} C${-e * .72} ${r * .5} ${-e * .72} ${-r * .5} 0 ${-r} Z`, ['rgba(190,226,250,.80)', 'rgba(130,186,226,.70)', r, -r], '#7fb2d8', .035); p(`M${-e * .22} ${r * .62} C${-e * .40} ${r * .2} ${-e * .40} ${-r * .2} ${-e * .22} ${-r * .5}`, null, 'rgba(255,255,255,.75)', .05); }); },
  /* a lamp: an ordinary bulb, r = radius of the glass, k = how bright, c = colour of the light */
  ampoule(x, y, r, k = 1, o = {}) { const c = this.coul(o.c || '#ffd873'), al = o.al ?? 1; if (k > .02) this.halo(x, y, r * 3.4, c, al * k * .75); Dc.plume(x, y, r, { al, rot: o.rot || 0 }, (g, p) => { p('M-.36 -1.02 H.36 V-1.62 C.36 -1.78 .2 -1.86 0 -1.86 C-.2 -1.86 -.36 -1.78 -.36 -1.62 Z', ['#c6ccd8', '#7c859b', -1, -1.8]); for (const y of [-1.16, -1.32, -1.48]) p(`M-.37 ${y} H.37`, null, '#59607a', .05); p('M-.36 -1.0 C-.40 -.72 -1 -.55 -1 .02 C-1 .58 -.55 1 0 1 C.55 1 1 .58 1 .02 C1 -.55 .40 -.72 .36 -1.0 Z', k > .02 ? [clair(c, .72), clair(c, .15), 1, -1] : ['#eef3fb', '#c3cde0', 1, -1], '#9aa4ba', .035); p('M-.18 -.98 L-.26 .02 M.18 -.98 L.26 .02 M-.26 .02 L-.13 .16 L0 .02 L.13 .16 L.26 .02', null, k > .02 ? '#a86a00' : '#59607a', .045); p('M-.62 .42 C-.5 .66 -.3 .78 -.1 .82', null, 'rgba(255,255,255,.85)', .08); }); },
  /* an eye seen from the side, looking to the left. r = radius of the ball. o.rot turns it; o.iris */
  oeil(x, y, r, o = {}) { Dc.plume(x, y, r, { al: o.al, rot: o.rot || 0, sens: o.sens }, (g, p) => { p('M.86 .2 C1.1 .26 1.3 .24 1.5 .34 V-.1 C1.3 -.12 1.1 -.1 .92 -.18 Z', '#f2c98f', '#c9925a', .02); g.fillStyle = '#fbf6f2'; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.strokeStyle = '#d9a69a'; g.lineWidth = .06; g.beginPath(); g.arc(0, 0, .985, -2.35, 2.35); g.stroke(); g.strokeStyle = '#e2553f'; g.lineWidth = .045; g.beginPath(); g.arc(0, 0, .925, -1.9, 1.9); g.stroke(); p('M-.80 .58 C-1.22 .40 -1.22 -.40 -.80 -.58', 'rgba(206,232,250,.85)', '#8fb4d2', .035); for (const s of [-1, 1]) p(`M-.80 ${s * .60} C-.74 ${s * .48} -.72 ${s * .34} -.74 ${s * (o.pupille ?? .20)} L-.66 ${s * (o.pupille ?? .20)} C-.64 ${s * .36} -.66 ${s * .5} -.74 ${s * .66} Z`, o.iris || '#5a86b8'); p('M-.60 .40 C-.42 .26 -.42 -.26 -.60 -.40 C-.72 -.24 -.72 .24 -.60 .40 Z', ['rgba(214,236,250,.95)', 'rgba(168,206,234,.9)', .4, -.4], '#8fb4d2', .025); }); },
  /* a triangular prism of glass: side c, one point up; gives its three corners */
  prisme(x, y, c, al = 1, rot = 0) { const h = c * Math.sqrt(3) / 2, P = [[-c / 2, -h / 3], [0, 2 * h / 3], [c / 2, -h / 3]].map(([a, b]) => [x + a * Math.cos(rot) - b * Math.sin(rot), y + a * Math.sin(rot) + b * Math.cos(rot)]); D.ligne(P, '#bfe3f7', .05, al, { ferme: 1, plein: 'rgba(170,215,242,.42)' }); D.ligne([P[0], P[1]], 'rgba(255,255,255,.75)', .05, al); return P; },
  /* a ruler: from (x, y), l units long, o.n = numbers from 0 to n, o.u = the unit written at the end, o.div = small marks in one step */
  regle(x, y, l, n, al = 1, o = {}) { if (al < .01) return; const h = o.h || .62, p = l / n; D.plaque(x + l / 2, y - h / 2, l + .4, h, o.c || '#f6dc8f', al, .06); for (let i = 0; i <= n * (o.div || 5); i++) { const X = x + i * p / (o.div || 5), g = i % (o.div || 5) === 0; D.ligne([[X, y], [X, y - (g ? .24 : .13)]], '#5b4410', g ? .035 : .022, al); } for (let i = 0; i <= n; i += o.saut || 1) D.big(o.f ? o.f(i) : String(i), x + i * p, y - h * .70, o.size || .27, al, { w: 600, c: '#5b4410', note: false, min: D.min * .8 }); if (o.u) D.big(o.u, x + l + .02, y - h * .70, o.size || .27, al, { w: 600, c: '#5b4410', note: false, min: D.min * .8 }); },

  /* ================= thin films =================
     couleur(e, n, deux): what a film of thickness e (nm) and index n sends back when white light falls straight on it: deux = 0, one of the two reflections turns the wave upside down (soap in air, oil on water); deux = 1, both or none (coating on glass). o.contraste */
  pellicule(e, n = 1.33, deux = 0, gain = 1, cos = 1) { const d = 2 * n * e * cos, q = this.melange_(l => { const s = Math.PI * d / l; return deux ? Math.cos(s) ** 2 : Math.sin(s) ** 2; }); return q.map(v => Math.max(0, v) * gain); },
  PELLI: new Map,
  /* the same as a table for optical paths of 0 to 3000 nm, step 4: three numbers from 0 to 255 */
  tablePellicule(deux = 0, gain = 1) { const cle = deux + '_' + gain; let T = this.PELLI.get(cle); if (T) return T; T = new Uint8ClampedArray(751 * 3); for (let i = 0; i <= 750; i++) { const q = this.pellicule(i * 2, 1, deux, gain); for (let e = 0; e < 3; e++) T[3 * i + e] = 255 * this.gam(q[e]); } this.PELLI.set(cle, T); return T; },
  /* a soap bubble of radius r: the film runs down and swirls with the time t. o.e = thickness at the top and at the bottom (nm) */
  bulle(x, y, r, t = 0, o = {}) {
    const al = o.al ?? 1; if (al < .01) return; const N = o.px || 150, c = this.toile_('bulle' + (o.cle || '') + N, N, N), g = c.getContext('2d'), im = c.image || (c.image = g.createImageData(N, N)), d = im.data, T = this.tablePellicule(0, 1.15), [e0, e1] = o.e || [180, 760], ph = (o.cle || 0) * 2.1;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const X = (i + .5) / N * 2 - 1, Y = 1 - (j + .5) / N * 2, q = X * X + Y * Y, k = 4 * (j * N + i); if (q > 1) { d[k + 3] = 0; continue; } const Z = Math.sqrt(1 - q), ci = Math.sqrt(1 - q / 1.769), w = Math.sin(3.1 * X + 1.7 * Math.sin(2.3 * Y + t * .5 + ph) + t * .35) + .6 * Math.sin(5.3 * Y + 2.1 * X - t * .6 + ph) + .35 * Math.sin(9 * X - 4 * Y + t * .8), ep = L(e1, e0, (Y + 1) / 2) + 42 * w * (.4 + .6 * (1 - Y) / 2);
      const a = 3 * Math.min(750, Math.max(0, 2 * 1.33 * ep * ci / 4 | 0)), F = .10 + .90 * (1 - Z) ** 2.6, b = Math.min(1, F * 1.25 + .05 * Math.max(0, -.5 * X + .6 * Y));
      d[k] = T[a]; d[k + 1] = T[a + 1]; d[k + 2] = T[a + 2]; d[k + 3] = 255 * Math.min(1, (.16 + .84 * b)) * Math.min(1, (1 - Math.sqrt(q)) * N * .5);
    }
    g.putImageData(im, 0, 0); this.poser(c, x, y, 2 * r, 2 * r, al); const G = D.g, U = D.u; G.save(); G.globalAlpha = al * .9; G.fillStyle = '#ffffff'; G.beginPath(); G.ellipse(D.X(x - r * .46), D.Y(y + r * .50), r * .15 * U, r * .085 * U, -.75, 0, 7); G.fill(); G.globalAlpha = al * .45; G.beginPath(); G.ellipse(D.X(x + r * .42), D.Y(y - r * .60), r * .13 * U, r * .05 * U, -.6, 0, 7); G.fill(); G.restore(); G.globalAlpha = 1;
  },

  /* ================= electrons, metal, meters =================
     electron: the usual yellow ball with its minus sign, r = radius */
  electron(x, y, r = .17, al = 1) { D.ball('E', x, y, r, al, '−', { ts: 1.7 }); },
  /* a block of metal: ions in rows and free electrons. (x, y) = middle, o.c = colour, o.t moves the electrons a little */
  metal(x, y, w, h, al = 1, o = {}) { if (al < .01) return; const c = o.c || '#9aa3b5'; D.plaque(x, y - .06, w, h, 'rgba(20,16,42,.25)', al, .12); Dc.plume(x, y, 1, { al }, (g, p) => p(`M${-w / 2} ${-h / 2} H${w / 2} V${h / 2} H${-w / 2} Z`, [clair(c, .28), sombre(c, .10), h / 2, -h / 2], sombre(c, .3), .03)); const e = o.e || .62, nx = Math.max(1, Math.floor(w / e)), ny = Math.max(1, Math.floor(h / e)); if (o.ions !== 0) for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) D.ball(clair(c, .1), x + (i - (nx - 1) / 2) * e, y + (j - (ny - 1) / 2) * e, .17, al * .9, '+', { ts: 1.3, tc: '#3a4056' }); },
  /* a piece of hair seen under a microscope, standing up: w = its width, h = its height */
  cheveu(x, y, w, h, al = 1, o = {}) {
    if (al < .01) return; const g = D.g, c = o.c || '#7a4a26'; g.save(); g.globalAlpha = al; g.beginPath(); D.rr(D.X(x - w / 2), D.Y(y + h / 2), w * D.u, h * D.u, 0); g.clip(); const G = g.createLinearGradient(D.X(x - w / 2), 0, D.X(x + w / 2), 0); [[0, sombre(c, .62)], [.10, sombre(c, .40)], [.34, clair(c, .16)], [.46, clair(c, .26)], [.62, c], [.90, sombre(c, .45)], [1, sombre(c, .68)]].forEach(([a, q]) => G.addColorStop(a, q)); g.fillStyle = G; g.fillRect(D.X(x - w / 2), D.Y(y + h / 2), w * D.u, h * D.u); g.restore(); g.globalAlpha = 1;
    const n = Math.ceil(h / (w * .13)); for (let i = -1; i <= n; i++) { const y0 = y - h / 2 + (i + .5) * h / n, P = []; for (let k = 0; k <= 24; k++) { const e = k / 24 * 2 - 1, Y = y0 - w * .10 * (1 - e * e) + w * .028 * Math.sin(e * 5 + i * 2.1) + w * .016 * Math.sin(e * 11 + i * 1.3); if (Y > y - h / 2 && Y < y + h / 2) P.push([x + e * w / 2, Y]); } if (P.length > 2) { D.ligne(P, sombre(c, .55), w * .010, al * .8); D.ligne(P.map(([a, b]) => [a, b - w * .012]), clair(c, .3), w * .006, al * .35); } }
  },
  /* a label for the dark room: white letters without a plate */
  dit(s, x, y, size = .5, al = 1, o = {}) { D.big(s, x, y, size, al, { c: '#f2f5ff', w: 650, min: D.min * .92, ...o }); }
};
