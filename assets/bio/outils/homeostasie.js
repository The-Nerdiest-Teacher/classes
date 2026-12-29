/* Drawings shared by the lessons of the strand "Homéostasie": vessels, organs, cells, feedback loops, thermometer.
   A lesson starts with H.charge('corps rein_coupe globule'). Everything depends only on its arguments, never on what was drawn before. */
const H = {
  /* pictures of the kit (outils/corps) by their name, and those borrowed from the first four lessons */
  AILLEURS: { globule: 'proteines/globule', soleil: 'proteines/soleil', muscle: 'chaine/muscle', coureur: 'glycolyse/coureur', ovule: 'proteines/ovule', sperm: 'proteines/sperm', bact: 'proteines/bact', cellule: 'proteines/cellule', celk: 'proteines/celk', noyau: 'adn/noyau'  },
  charge(noms) { charger(Object.fromEntries(noms.split(' ').map(n => [n, '/bio/' + (this.AILLEURS[n] || 'outils/corps/' + n) + '.webp']))); },
  /* pictures made in the units of their shape: name -> [x0, y0, x1, y1] */
  B: { anticorps: [-1.02, -1.17, 1.02, 0.89], aqp: [-1.03, -1.45, 1.08, 1.47], bebe: [-0.95, -2.05, 0.84, 1.34], ca_ferme: [-1.22, -1.65, 1.23, 1.65], ca_ouvert: [-1.22, -1.65, 1.23, 1.65], cel_alpha: [-1.29, -1.08, 1.25, 1.08], cel_beta: [-1.31, -1.07, 1.29, 1.08], cerveau: [-1.86, -2.31, 2.01, 1.64], cerveau_coupe: [-1.92, -2.42, 2.04, 1.77], cl_ouvert: [-1.22, -1.68, 1.2, 1.66], coeur: [-1.22, -1.45, 1.47, 2.09], corps: [-2.87, -6.53, 2.87, 6.33], cyclase: [-1.03, -1.1, 1.0, 1.11], dendritique: [-1.61, -1.75, 1.7, 1.75], enzyme: [-1.12, -1.05, 1.13, 0.85], foie_org: [-1.91, -1.38, 2.11, 1.16], fuite: [-0.98, -1.44, 1.03, 1.42], glucagon: [-1.23, -0.52, 1.23, 0.55], glut: [-1.14, -1.6, 1.16, 1.48], glut_bas: [-1.14, -1.48, 1.15, 1.57], goitre: [-1.85, -1.91, 1.86, 1.91], hypophyse: [-1.6, -1.34, 1.6, 2.2], insuline: [-0.74, -0.62, 0.76, 0.66], k_ferme: [-1.16, -1.64, 1.18, 1.66], k_ouvert: [-1.16, -1.64, 1.18, 1.66], kinase: [-1.07, -0.93, 1.06, 0.89], lympho_b: [-1.34, -1.34, 1.34, 1.34], lympho_k: [-1.3, -1.3, 1.3, 1.3], lympho_t: [-1.3, -1.3, 1.3, 1.3], macrophage: [-1.78, -1.83, 1.73, 1.66], maison: [-1.37, -1.13, 1.37, 1.26], mastocyte: [-1.12, -1.08, 1.15, 1.11], moelle: [-3.18, -1.33, 3.18, 1.37], na_bloque: [-1.26, -2.06, 1.21, 1.72], na_ferme: [-1.27, -2.35, 1.59, 1.73], na_ouvert: [-1.27, -2.35, 1.59, 1.73], neurone_m: [-7.6, -2.39, 7.48, 2.42], neurone_n: [-7.6, -2.39, 7.48, 2.42], oeil: [-1.06, -1.06, 1.06, 1.06], pancreas: [-2.17, -0.76, 1.88, 0.85], plasmocyte: [-1.32, -1.02, 1.32, 1.02], pompe_bas: [-1.41, -2.19, 1.18, 1.67], pompe_haut: [-1.41, -2.27, 1.18, 1.52], poumons: [-2.01, -1.48, 2.04, 2.46], prot_g: [-0.93, -0.78, 0.94, 0.78], rcpg: [-1.37, -1.44, 1.32, 1.44], rec_ferme: [-1.29, -1.7, 1.33, 2.36], rec_insuline: [-1.5, -3.15, 1.49, 3.05], rec_noyau: [-1.03, -0.98, 0.95, 0.92], rec_ouvert: [-1.29, -1.7, 1.33, 2.36], recapture: [-1.12, -1.61, 1.11, 1.45], rein_coupe: [-1.11, -2.26, 1.92, 1.66], surrenale: [-1.52, -1.69, 1.52, 1.14], testicule: [-1.04, -1.34, 1.61, 1.99], thyroide: [-1.11, -1.91, 1.11, 1.91], tuque: [-1.03, -0.21, 1.03, 1.23], urinaire: [-2.73, -3.52, 2.73, 3.4], uterus: [-2.56, -1.92, 2.56, 1.48], vesicule: [-1.06, -1.06, 1.06, 1.06], virus: [-1.08, -1.1, 1.12, 1.1] },
  /* a still drawing for the exercise with numbers: f draws with D as in the film */
  planche(f) { return d => { const avant = D; D = d; try { f(); } finally { D = avant; } }; },
  /* picture n with the origin of its shape at (x, y), s units for one unit of the shape */
  mod(n, x, y, s, al = 1, rot = 0, sx = 1) {
    const b = this.B[n]; if (!b || al < .004) return; const cx = (b[0] + b[2]) / 2 * s, cy = (b[1] + b[3]) / 2 * s, w = (b[2] - b[0]) * s;
    if (sx === 1) return D.pic(n, x + cx * Math.cos(rot) - cy * Math.sin(rot), y + cx * Math.sin(rot) + cy * Math.cos(rot), w, al, rot);
    const g = D.g; g.save(); g.translate(D.X(x), 0); g.scale(sx, 1); g.translate(-D.X(x), 0); D.pic(n, x + cx, y + cy, w, al, rot); g.restore();
  },
  col(a, b, k) { const p = i => parseInt(a.substr(i, 2), 16), q = i => parseInt(b.substr(i, 2), 16), h = [1, 3, 5].map(i => Math.round(L(p(i), q(i), cl(k))).toString(16).padStart(2, '0')); return '#' + h.join(''); },
  /* a smooth line through points; returns the canvas path, ready to stroke */
  ligne(P, ferme) {
    const g = D.g, n = P.length, X = i => D.X(P[i][0]), Y = i => D.Y(P[i][1]); g.beginPath(); g.moveTo(X(0), Y(0));
    if (n === 2) { g.lineTo(X(1), Y(1)); return; }
    const p = i => ferme ? (i + n) % n : Math.max(0, Math.min(n - 1, i));
    for (let i = 0; i < (ferme ? n : n - 1); i++) { const a = p(i - 1), b = p(i), c = p(i + 1), d = p(i + 2); g.bezierCurveTo(X(b) + (X(c) - X(a)) / 6, Y(b) + (Y(c) - Y(a)) / 6, X(c) - (X(d) - X(b)) / 6, Y(c) - (Y(d) - Y(b)) / 6, X(c), Y(c)); }
  },
  /* the same line as many short points, to place things along it */
  fil(P, m = 14) {
    const o = [], n = P.length, p = i => P[Math.max(0, Math.min(n - 1, i))];
    for (let i = 0; i < n - 1; i++) { const [a, b, c, d] = [p(i - 1), p(i), p(i + 1), p(i + 2)]; for (let j = 0; j < m; j++) { const u = j / m, u2 = u * u, u3 = u2 * u, f = k => { const m1 = (c[k] - a[k]) / 2, m2 = (d[k] - b[k]) / 2; return (2 * u3 - 3 * u2 + 1) * b[k] + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * c[k] + (u3 - u2) * m2; }; o.push([f(0), f(1)]); } }
    o.push(P[n - 1].slice(0, 2)); let l = 0; o.l = [0]; for (let i = 1; i < o.length; i++) o.l.push(l += Math.hypot(o[i][0] - o[i - 1][0], o[i][1] - o[i - 1][1])); o.tot = l; return o;
  },
  /* point at fraction k of a line made by fil(): [x, y, angle] */
  sur(F, k) { const s = cl(k) * F.tot; let a = 0, b = F.l.length - 1; while (b - a > 1) { const m = (a + b) >> 1; F.l[m] <= s ? a = m : b = m; } const u = (s - F.l[a]) / Math.max(1e-6, F.l[b] - F.l[a]); return [L(F[a][0], F[b][0], u), L(F[a][1], F[b][1], u), Math.atan2(F[b][1] - F[a][1], F[b][0] - F[a][0])]; },
  /* a soft tube: dark edge, colour, light. c = [edge, colour, light] */
  tube(P, w, c, al = 1, o = {}) {
    if (al < .02) return; const g = D.g, u = D.u; g.save(); g.lineCap = o.bout || 'round'; g.lineJoin = 'round'; g.globalAlpha = al;
    const trait = (col, lw, dx = 0, dy = 0) => { g.save(); g.translate(dx * u, dy * u); this.ligne(P, o.ferme); g.strokeStyle = col; g.lineWidth = Math.max(.5, lw * u); g.stroke(); g.restore(); };
    if (al > .97 && !o.plat) { g.globalAlpha = .13; trait('#1b1633', w * 1.02, w * .12, w * .22); g.globalAlpha = al; }
    trait(c[0], w); trait(c[1], w * .84, 0, -w * .02); trait(c[2], w * .34, -w * .07, -w * .14); if (!o.mat) { g.globalAlpha = al * .55; trait('#ffffff', w * .09, -w * .08, -w * .2); } g.restore();
  },
  SANG: ['#8f1d17', '#d8453a', '#ee7b6c'], VEINE: ['#27459c', '#4a74e0', '#86a5f2'], FILTRAT: ['#b98a1f', '#ffd66b', '#ffeeb8'], NERF: ['#b97b2c', '#ffc874', '#ffe3b3'],
  /* small red blood cells carried by a tube */
  globules(F, t, o = {}) { const n = o.n || 8, v = o.v ?? .06, r = o.r || .16; for (let i = 0; i < n; i++) { const k = ((i + .5) / n + t * v) % 1, q = this.sur(F, k), a = Math.min(1, k * 9, (1 - k) * 9) * (o.al ?? 1), d = Math.sin(i * 2.4) * (o.ecart || 0); D.pic('globule', q[0] - Math.sin(q[2]) * d, q[1] + Math.cos(q[2]) * d, r * 2.3, a, Math.sin(i * 7 + t * .8) * .6 + q[2]); } },
  /* a message: dots that run along a line. k0..k1 = part of the line already reached */
  points(F, t, al, c, o = {}) { if (al < .02) return; const n = o.n || 7, v = o.v ?? .3, g = D.g; for (let i = 0; i < n; i++) { const k = ((i / n + t * v) % 1) * (o.max ?? 1), q = this.sur(F, k); g.globalAlpha = al * Math.min(1, k * 10, ((o.max ?? 1) - k) * 14); g.fillStyle = c; g.beginPath(); g.arc(D.X(q[0]), D.Y(q[1]), (o.r || .1) * D.u, 0, 7); g.fill(); } g.globalAlpha = 1; },
  /* arrow along a curve, drawn up to k */
  fleche(P, k, c = INK, w = .12, al = 1) {
    if (k <= .01 || al < .02) return; const F = this.fil(P), g = D.g, u = D.u, e = this.sur(F, k), h = w * 3.4, a = this.sur(F, Math.max(0, k - h * .9 / F.tot)); g.save(); g.globalAlpha = al; g.strokeStyle = g.fillStyle = c; g.lineWidth = w * u; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); const m = Math.max(2, Math.round(k * F.length)); let z = false;
    for (let i = 0; i < F.length; i++) { if (F.l[i] > k * F.tot - h * .7) break; const X = D.X(F[i][0]), Y = D.Y(F[i][1]); z ? g.lineTo(X, Y) : g.moveTo(X, Y); z = true; } g.stroke();
    const an = Math.atan2(e[1] - a[1], e[0] - a[0]); g.beginPath(); g.moveTo(D.X(e[0]), D.Y(e[1])); for (const s of [-1, 1]) g.lineTo(D.X(e[0] - Math.cos(an + s * .48) * h), D.Y(e[1] - Math.sin(an + s * .48) * h)); g.closePath(); g.fill(); g.restore();
  },
  /* white panel */
  carte(x, y, w, h, al = 1, c = '#fff', r = .35, ombre = 1) { if (al < .02) return; const g = D.g, u = D.u; g.globalAlpha = al; if (ombre) { g.fillStyle = 'rgba(27,22,51,.10)'; D.rr(D.X(x - w / 2), D.Y(y + h / 2) + .1 * u, w * u, h * u, r * u); g.fill(); } g.fillStyle = c; D.rr(D.X(x - w / 2), D.Y(y + h / 2), w * u, h * u, r * u); g.fill(); g.globalAlpha = 1; },
  /* what follows is drawn only inside this rounded box */
  dans(x, y, w, h, r, f) { const g = D.g, u = D.u; g.save(); D.rr(D.X(x - w / 2), D.Y(y + h / 2), w * u, h * u, r * u); g.clip(); f(); g.restore(); },
  rond(x, y, r, f, al = 1, c = '#fff') { if (al < .02) return; const g = D.g, u = D.u; g.save(); g.globalAlpha = al; g.fillStyle = 'rgba(27,22,51,.12)'; g.beginPath(); g.arc(D.X(x), D.Y(y) + .1 * u, r * u, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(D.X(x), D.Y(y), r * u, 0, 7); g.fill(); g.clip(); f && f(); g.restore(); },
  disque(x, y, r, c, al = 1) { if (al < .01) return; const g = D.g; g.globalAlpha = al; g.fillStyle = c; g.beginPath(); g.arc(D.X(x), D.Y(y), Math.max(0, r * D.u), 0, 7); g.fill(); g.globalAlpha = 1; },
  /* an ion that moves: H.ion('Na⁺', x, y), .6 wide when z = 1 */
  IONS: { 'Na⁺': '#8a4fe0', 'K⁺': '#12884f', 'H⁺': '#e23b2e', 'Cl⁻': '#0a7d8c', 'Ca²⁺': '#e8830c', 'HCO₃⁻': '#1f55e0' },
  ion(s, x, y, al = 1, z = 1) { if (al < .02) return; const r = .3 * z; this.disque(x, y, r * 1.14, '#ffffff', al); this.disque(x, y, r, this.IONS[s] || INK, al); D.big(s, x, y, r * (s.length > 4 ? .62 : s.length > 2 ? .9 : 1.02), al, { c: '#fff', w: 750, note: false }); },
  /* soft glow */
  halo(x, y, r, c, al) { if (al < .01) return; const g = D.g, X = D.X(x), Y = D.Y(y), R = r * D.u, q = g.createRadialGradient(X, Y, 0, X, Y, R); q.addColorStop(0, c); q.addColorStop(1, c + '00'); g.globalAlpha = al; g.fillStyle = q; g.fillRect(X - R, Y - R, 2 * R, 2 * R); g.globalAlpha = 1; },
  /* text without a plate */
mot(s, x, y, px, o = {}) { D.big(s, x, y, px, o.al ?? 1, { c: o.c, w: o.w || 650, al: o.a, min: o.min || (D.v ? 11 : 10.8), note: o.note }); },
  /* thermometer, y = middle; the scale goes from a to b degrees */
  thermo(x, y, h, T, o = {}) {
    const al = o.al ?? 1; if (al < .02) return; const g = D.g, u = D.u, a = o.a ?? 34, b = o.b ?? 42, w = o.w || .62, y0 = y - h / 2 + w * 1.1, y1 = y + h / 2 - w * .5, Y = v => y0 + (y1 - y0) * cl((v - a) / (b - a)), c = T > 38 ? H.col('#f08a2c', '#d8322a', (T - 38) / 1.5) : T < 36.2 ? H.col('#7fb2ee', '#2f63d6', (36.2 - T) / 1.5) : '#f08a2c';
    g.save(); g.globalAlpha = al; g.lineCap = 'round'; const tr = (col, lw, A, B) => { g.strokeStyle = col; g.lineWidth = lw * u; g.beginPath(); g.moveTo(D.X(x), D.Y(A)); g.lineTo(D.X(x), D.Y(B)); g.stroke(); }, bu = (col, r) => { g.fillStyle = col; g.beginPath(); g.arc(D.X(x), D.Y(y0 - w * .55), r * u, 0, 7); g.fill(); };
    g.globalAlpha = al * .14; g.translate(.08 * u, .12 * u); tr('#1b1633', w * 1.12, y0, y1); bu('#1b1633', w * .98); g.translate(-.08 * u, -.12 * u); g.globalAlpha = al; tr('#b9c1d6', w * 1.12, y0, y1); bu('#b9c1d6', w * .98); tr('#fff', w * .9, y0, y1); bu('#fff', w * .87); bu(c, w * .72); tr(c, w * .44, y0 - w * .4, Y(T)); g.globalAlpha = al * .5; g.fillStyle = '#fff'; g.beginPath(); g.arc(D.X(x - w * .22), D.Y(y0 - w * .32), w * .16 * u, 0, 7); g.fill(); g.globalAlpha = al;
    if (o.cible) { g.strokeStyle = GREEN; g.lineWidth = .07 * u; g.setLineDash([.16 * u, .12 * u]); g.beginPath(); g.moveTo(D.X(x - w * .95), D.Y(Y(o.cible))); g.lineTo(D.X(x + w * .95), D.Y(Y(o.cible))); g.stroke(); g.setLineDash([]); } g.restore(); return Y(T);
  },
  deg(T, d = 1) { return (LG === 'en' ? T.toFixed(d) : T.toFixed(d).replace('.', ',')) + '\u00a0°C'; },
  /* axes and a curve f(k), k from 0 to 1, values from 0 to 1; drawn up to 'k' */
  axes(x, y, w, h, o = {}) { const al = o.al ?? 1; if (al < .02) return; const g = D.g, u = D.u; g.save(); g.globalAlpha = al; g.strokeStyle = o.c || '#5a6169'; g.lineWidth = .07 * u; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(D.X(x), D.Y(y + h)); g.lineTo(D.X(x), D.Y(y)); g.lineTo(D.X(x + w), D.Y(y)); g.stroke(); g.restore(); if (o.x) this.mot(o.x, x + w, y - .42, .34, { al, a: 'right', c: '#5a6169', w: 600 }); if (o.y) this.mot(o.y, x, y + h + .42, .34, { al, a: 'left', c: '#5a6169', w: 600 }); },
  courbe(x, y, w, h, f, k, c = BLUE, lw = .13, al = 1, k0 = 0) { if (k <= k0 || al < .02) return; const g = D.g, u = D.u, n = Math.max(2, Math.ceil(160 * (k - k0))); g.save(); g.globalAlpha = al; g.strokeStyle = c; g.lineWidth = lw * u; g.lineJoin = g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= n; i++) { const q = L(k0, k, i / n); g[i ? 'lineTo' : 'moveTo'](D.X(x + q * w), D.Y(y + f(q) * h)); } g.stroke(); g.restore(); },
  tirets(x0, y0, x1, y1, c = GREEN, al = 1, lw = .07) { if (al < .02) return; const g = D.g, u = D.u; g.save(); g.globalAlpha = al; g.strokeStyle = c; g.lineWidth = lw * u; g.setLineDash([.22 * u, .17 * u]); g.beginPath(); g.moveTo(D.X(x0), D.Y(y0)); g.lineTo(D.X(x1), D.Y(y1)); g.stroke(); g.restore(); },
  /* heat: three small waves that go away. a = direction */
  chaleur(x, y, a, t, al = 1, s = 1, c = '#f0642c') { if (al < .02) return; const g = D.g, u = D.u; g.save(); g.translate(D.X(x), D.Y(y)); g.rotate(-a); g.strokeStyle = c; g.lineCap = 'round'; g.lineWidth = .1 * s * u; for (let j = 0; j < 3; j++) { const k = (t * .55 + j * .33) % 1; g.globalAlpha = al * Math.sin(Math.PI * k) * .9; g.beginPath(); for (let i = 0; i <= 12; i++) { const X = (k * 1.1 + i / 12 * .7) * s * u, Y = (Math.sin(i / 12 * 6.28 + j) * .11 + (j - 1) * .34) * s * u; i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke(); } g.restore(); },
  /* a drop, r = half width */
  goutte(x, y, r, al = 1, c = '#4aa3ee') { if (al < .02) return; const g = D.g, u = D.u, X = D.X(x), Y = D.Y(y), R = r * u; g.globalAlpha = al; const q = g.createRadialGradient(X - R * .3, Y - R * .1, R * .1, X, Y, R * 1.6); q.addColorStop(0, '#d6efff'); q.addColorStop(.45, c); q.addColorStop(1, H.col(c, '#1b1633', .3)); g.fillStyle = q; g.beginPath(); g.moveTo(X, Y - 1.75 * R); g.bezierCurveTo(X + .35 * R, Y - 1.05 * R, X + R, Y - .5 * R, X + R, Y + .1 * R); g.arc(X, Y + .1 * R, R, 0, Math.PI); g.bezierCurveTo(X - R, Y - .5 * R, X - .35 * R, Y - 1.05 * R, X, Y - 1.75 * R); g.fill(); g.globalAlpha = 1; },
  /* a glass beaker, k = how full (0 to 1), c = colour of the liquid. (x, y) = middle of its foot */
  becher(x, y, w, h, k, c, al = 1) { if (al < .02) return; const g = D.g, u = D.u, X = D.X(x), Y = D.Y(y), W = w * u, Hh = h * u, r = .16 * w * u; g.save(); g.globalAlpha = al; const verre = () => { g.beginPath(); g.moveTo(X - W / 2, Y - Hh); g.lineTo(X - W / 2, Y - r); g.quadraticCurveTo(X - W / 2, Y, X - W / 2 + r, Y); g.lineTo(X + W / 2 - r, Y); g.quadraticCurveTo(X + W / 2, Y, X + W / 2, Y - r); g.lineTo(X + W / 2, Y - Hh); }; g.fillStyle = 'rgba(255,255,255,.62)'; verre(); g.fill(); g.save(); verre(); g.clip(); const yk = Y - Hh * .94 * cl(k); if (k > .005) { g.fillStyle = c; g.fillRect(X - W / 2, yk, W, Hh); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(X - W / 2, yk, W, .09 * u); g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(X - W * .36, yk, W * .1, Hh); } g.restore(); g.strokeStyle = '#8b97b5'; g.lineWidth = .08 * u; g.lineCap = 'round'; verre(); g.stroke(); g.lineWidth = .05 * u; for (const q of [.25, .5, .75]) { g.beginPath(); g.moveTo(X + W * .5, Y - Hh * .94 * q); g.lineTo(X + W * .3, Y - Hh * .94 * q); g.stroke(); } g.restore(); },
  /* a level between two limits: a bar with a green zone in the middle and a mark at v (0 to 1). vertical if h > w */
  niveau(x, y, w, h, v, al = 1, o = {}) { if (al < .02) return; const g = D.g, u = D.u, H_ = h > w, [a, b] = o.zone || [.4, .6], bl = (p, q, c) => { g.fillStyle = c; if (H_) D.rr(D.X(x - w / 2), D.Y(y - h / 2 + q * h), w * u, (q - p) * h * u, .5 * w * u); else D.rr(D.X(x - w / 2 + p * w), D.Y(y + h / 2), (q - p) * w * u, h * u, .5 * h * u); g.fill(); }; g.save(); g.globalAlpha = al; bl(0, 1, '#d5dbea'); bl(a, b, '#8fd9ae'); g.restore(); const dans = v >= a && v <= b, c = o.c || (dans ? GREEN : v > b ? o.haut || RED : o.bas || BLUE), X = H_ ? x : x - w / 2 + cl(v) * w, Y = H_ ? y - h / 2 + cl(v) * h : y, r = (H_ ? w : h) * .82; this.disque(X, Y, r + .07, '#fff', al); this.disque(X, Y, r, c, al); return [X, Y]; },
  /* a small simulation under the player. o = { nom: [fr, en], taille: [w, h], tel: [w, h], reglages: [{ id, nom, min, max, pas, v, lu: v => [fr, en] }], boutons: [{ id, nom }], etat: {...}, pas(dt, V, E), dessin(t, V, E), dit(V, E) => [fr, en] }
     V = what the student has chosen (a button counts how many times it was pressed), E = the state, which pas() moves forward. It only runs while it is on the screen */
  simu(r, o) {
    const V = {}, E = { ...o.etat }, z = el('div', 'reglages'), c = el('canvas'), dit = el('p', 'effet'), calme = matchMedia('(prefers-reduced-motion:reduce)').matches; dit.setAttribute('role', 'status'); c.setAttribute('role', 'img'); nommer(c, o.nom[0], o.nom[1], ['aria-label']); r.innerHTML = '';
    for (const q of o.reglages || []) { V[q.id] = q.v; const l = el('label', '', `<span>${deux(q.nom)}</span>`), i = el('input'), s = el('output'); Object.assign(i, { type: 'range', min: q.min, max: q.max, step: q.pas, value: q.v }); const lu = () => { s.innerHTML = deux(q.lu(V[q.id])); }; i.oninput = () => { V[q.id] = +i.value; lu(); change(); }; lu(); l.append(i, s); z.append(l); }
    if (o.boutons) { const b = el('div', 'choix'); for (const q of o.boutons) { V[q.id] = 0; b.append(bouton('', deux(q.nom), () => { V[q.id]++; if (q.fait) q.fait(E, V); change(); })); } z.append(b); }
    r.append(z, c, dit); let t = 0, vu = false, avant = 0, boucle = 0, mot = '';
    const forme = () => { const q = innerWidth < 640 && o.tel ? o.tel : o.taille; c.style.aspectRatio = q[0] + '/' + q[1]; }, parle = () => { const m = deux(o.dit(V, E)); if (m !== mot) dit.innerHTML = mot = m; };
    forme(); addEventListener('resize', forme); const d = toile(c, ...o.taille, this.planche(() => o.dessin(t, V, E)), o.tel), avance = x => { for (let i = 0; i < x * 30; i++) o.pas(1 / 30, V, E); t += x; };
    const tour = n => { boucle = 0; if (!vu || document.hidden) return; const x = cl((n - avant) / 1000, 0, .1); avant = n; o.pas(x, V, E); t += x; d.peindre(); parle(); boucle = requestAnimationFrame(tour); }, va = () => { if (calme) { avance(12); d.peindre(); parle(); } else if (!boucle && vu) { avant = performance.now(); boucle = requestAnimationFrame(tour); } }, change = () => { if (calme) va(); else parle(); };
    avance(o.avance ?? 6); parle(); quandLangue(() => { d.peindre(); mot = ''; parle(); }); addEventListener('pret', d.peindre); new IntersectionObserver(x => { vu = x[0].isIntersecting; if (vu && !calme) va(); }).observe(c); document.addEventListener('visibilitychange', () => { if (!calme) va(); });
    return { V, E, d };
  },
  /* a feedback loop: nodes around an oval. N = [{ x, y, nom, c, dessin(x, y, al), al }]; A = [{ de, a, k, c, creux }] arrows drawn up to k */
  noeud(x, y, r, c, al, actif = 0) { if (al < .02) return; if (actif > .02) H.halo(x, y, r * 1.7, c, .55 * actif * al); H.disque(x + .05, y - .1, r * 1.02, 'rgba(27,22,51,.16)', al); H.disque(x, y, r, c, al); H.disque(x, y, r * .9, '#ffffff', al); },
  /* arrow between two round nodes, bent by b */
  lien(a, b, r, k, c, bend = .25, w = .13, al = 1) { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, m = [(a[0] + b[0]) / 2 - uy * bend * l, (a[1] + b[1]) / 2 + ux * bend * l], v = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + (q[0] - p[0]) / d * r, p[1] + (q[1] - p[1]) / d * r]; }, P = [v(a, m), m, v(b, m)]; H.fleche(P, k, c, w, al); return H.fil(P); }
};
/* words of the language on the screen, for drawings made outside creerFilm */
const _ = (fr, en) => LG === 'en' ? en : fr;
/* 0 before a, 1 from a + d on, softly */
const app = (t, a, d = .5) => ez((t - a) / d);
const fen = (t, a, b, d = .4) => app(t, a, d) * (1 - app(t, b, d));   // visible between a and b

/* small grains: water is a round, salt a square, glucose a hexagon, urea a triangle, H⁺ red */
const TYPE = { eau: ['#3d95e6', .115], sel: ['#8a5cf0', .1], glu: ['#f29a1f', .13], uree: ['#7d8f1c', .11], hk: ['#e23b2e', .1] };
function grain(k, x, y, al = 1, z = 1) {
  if (al < .02) return; const [c, r] = TYPE[k], g = D.g, u = D.u, X = D.X(x), Y = D.Y(y), R = r * z * u; g.globalAlpha = al; g.fillStyle = c; g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = R * .28; g.beginPath();
  if (k === 'glu') for (let j = 0; j < 6; j++) g.lineTo(X + R * 1.15 * Math.cos(j * 1.047), Y + R * 1.15 * Math.sin(j * 1.047)); else if (k === 'sel') g.rect(X - R * .85, Y - R * .85, R * 1.7, R * 1.7); else if (k === 'uree') { g.moveTo(X, Y - R * 1.2); g.lineTo(X + R * 1.1, Y + R * .8); g.lineTo(X - R * 1.1, Y + R * .8); } else g.arc(X, Y, R, 0, 7);
  g.closePath(); g.stroke(); g.fill(); g.globalAlpha = 1;
}
/* close-up of a wall: filtrate on top, cells, then blood. */
function paroi(x, y, w, h, t, o) {
  const al = o.al ?? 1; if (al < .02) return null; const g = D.g, u = D.u, y1 = y + h / 2, a = y1 - h * .34, b = y1 - h * (o.mince ? .50 : .62), c = y1 - h * .74, d = y1 - h * .97, n = Math.max(3, Math.round(w / 1.9)), cw = w / n;
  g.save(); g.globalAlpha = al; g.fillStyle = 'rgba(27,22,51,.14)'; D.rr(D.X(x - w / 2), D.Y(y1) + .1 * u, w * u, h * u, .4 * u); g.fill(); D.rr(D.X(x - w / 2), D.Y(y1), w * u, h * u, .4 * u); g.clip(); g.fillStyle = o.milieu || '#fdeee6'; g.fillRect(D.X(x - w / 2), D.Y(y1), w * u, h * u); g.fillStyle = o.haut || '#ffe9a8'; g.fillRect(D.X(x - w / 2), D.Y(y1), w * u, (y1 - a + .1) * u);
  /* cells */
  for (let i = 0; i < n; i++) { const X = x - w / 2 + i * cw; g.fillStyle = '#c96f5c'; D.rr(D.X(X + .03), D.Y(a), (cw - .06) * u, (a - b) * u, .2 * u); g.fill(); g.fillStyle = '#f7b9a4'; D.rr(D.X(X + .1), D.Y(a - .07), (cw - .2) * u, (a - b - .14) * u, .16 * u); g.fill(); if (o.brosse) { g.strokeStyle = '#e58d78'; g.lineWidth = .07 * u; g.lineCap = 'round'; for (let j = 0; j < 9; j++) { const q = X + .14 + (cw - .28) * j / 8; g.beginPath(); g.moveTo(D.X(q), D.Y(a - .05)); g.lineTo(D.X(q), D.Y(a + .2)); g.stroke(); } } const ry = o.mince ? .16 : .3; g.fillStyle = '#7a4fd6'; g.beginPath(); g.ellipse(D.X(X + cw * .5), D.Y((a + b) / 2 - (o.mince ? 0 : .22)), Math.min(.42, cw * .25) * u, ry * u, 0, 0, 7); g.fill(); }
  /* blood */
  g.restore(); g.save(); g.globalAlpha = al; D.rr(D.X(x - w / 2), D.Y(y1), w * u, h * u, .4 * u); g.clip(); const S = [[x - w / 2 - 1, (c + d) / 2], [x, (c + d) / 2 + .03], [x + w / 2 + 1, (c + d) / 2]]; H.tube(S, c - d, H.SANG, al, { mat: 1, bout: 'butt' }); H.globules(H.fil(S), t, { n: Math.round(w / 1.3), v: .05, r: (c - d) * .21, ecart: (c - d) * .2, al }); g.restore();
  return { a, b, c, d, y1, x0: x - w / 2, w, cw, n, noms() { D.pill(_('filtrat', 'filtrate'), x - w / 2 + .3, y1 - .42, { al, size: .36, left: 1, bg: '#fff7dc' }); D.pill(_('sang', 'blood'), x - w / 2 + .3, d + .28, { al, size: .36, left: 1, bg: '#ffe2dc' }); } };
}
/* grains that cross from y0 to y1 */
function traverse(ty, t, xs, y0, y1, o = {}) { const al = o.al ?? 1, v = o.v || .28; xs.forEach((x, i) => { const k = (t * v + i * .37 + (o.d || 0)) % 1, f = o.f ? o.f(k) : ez(k); grain(ty, x + Math.sin(k * 9 + i) * .06, L(y0, y1, f), al * Math.min(1, k * 7, (1 - k) * 7), o.z || 1.6); }); }

/* ---- nerve cells and membranes seen from very close ---- */
const CNA = '#8a4fe0', CK = '#12884f', CEAU = '#e3efff', CDED = '#fff0dc', COR = '#f0642c';
/* the action potential: voltage in mV, ms after the start of the stimulus */
const COURBE = [[-9, -70], [0, -70], [.55, -55], [.8, -10], [1.05, 41], [1.4, 0], [1.95, -66], [2.35, -79], [2.9, -76], [3.8, -70.5], [5, -70], [99, -70]];
function PA(x) { let s = 0; for (let j = -3; j <= 3; j++) { const q = x + j * .045; let i = 1; while (COURBE[i][0] < q) i++; const [a, b] = [COURBE[i - 1], COURBE[i]]; s += L(a[1], b[1], (q - a[0]) / (b[0] - a[0])); } return s / 7; }
const mv = x => (x < 0 ? '−' : x > 0 ? '+' : '') + Math.abs(Math.round(x));
const coulV = x => x < -60 ? H.col('#2f63d6', '#7a55c8', (x + 70) / 14) : H.col('#c4508f', COR, (x + 56) / 60);

/* a piece of membrane: G = { x, y, w, h } with the membrane in the middle. Outside above, inside below */
function fenetre(G, t, al, canaux, o = {}) {
  if (al < .02) return; const { x, y, w, h } = G, z = G.z || 1, S = (G.s || .84);
  H.carte(x, y, w, h, al, CEAU); H.dans(x, y, w, h, .35, () => {
    const g = D.g, u = D.u; g.globalAlpha = al; g.fillStyle = o.fond ? H.col(CDED, '#ffd3bd', o.fond) : CDED; g.fillRect(D.X(x - w / 2), D.Y(y), w * u, h / 2 * u); g.globalAlpha = 1;
    D.membrane(x - w / 2 - .5, x + w / 2 + .5, y, { al, t, z, trous: canaux.map(([n, q]) => [x + q - .92 * S, x + q + .92 * S]) });
    for (const [n, q, k = 1] of canaux) { if (typeof n === 'function') n(x + q, y, S, al * k); else H.mod(n, x + q, y, S, al * k); }
    o.ions && o.ions(G, S); });
  if (o.noms !== 0) { D.pill(_('extérieur', 'outside'), x - w / 2 + .3, y + h / 2 - .42, { al, left: 1, size: .36, bg: '#ffffff' }); D.pill(_('intérieur', 'inside'), x - w / 2 + .3, y - h / 2 + .42, { al, left: 1, size: .36, bg: '#ffffff' }); }
}
/* ions spread on one side; n of them. cote = 1 outside, -1 inside */
function foule(G, t, al, s, n, cote, d = 0, z = 1) { const hh = G.h / 2 - 1.5, m = Math.ceil(n / 2); for (let i = 0; i < n; i++) { const r = i % 2, c = (i - r) / 2; if (r && !c && G.w > 9) continue; const px = G.x - G.w / 2 + (c + .5 + (r ? .25 : -.22)) / m * G.w * .97 + d, py = 1.42 + (r ? .82 : .22) * hh * .92; H.ion(s, px + .09 * Math.sin(t * 1.3 + i * 2.1 + d), G.y + cote * (py + .1 * Math.cos(t * 1.1 + i * 1.7 + d)), typeof al === 'function' ? al(i) : al, z); } }
/* four ions that have come through, between the others */
function passes(G, t, al, s, cote, z = .9) { const hh = G.h / 2 - 1.5, m = D.v ? 4 : 5; for (let i = 0; i < 3; i++) { const pr = i % 2, px = G.x - G.w / 2 + (i + 1 + (pr ? .28 : .78)) / m * G.w * .97; H.ion(s, px + .08 * Math.sin(t + i * 3), G.y + cote * (1.42 + (pr ? .82 : .22) * hh * .92 + .08 * Math.cos(t * 1.2 + i)), al, z); } }
/* ions that go through a channel at q, from one side to the other */
function flux(G, q, s, sens, t, al, o = {}) { if (al < .02) return; const n = o.n || 4, v = o.v || .55, H0 = G.h / 2 - .5; for (let i = 0; i < n; i++) { const k = (t * v + i / n) % 1, y = L(H0, -H0, k) * -sens, l = Math.sin(i * 2.6 + 1) * cl((Math.abs(y) - 1.1) / 1.2) * 1.05; H.ion(s, G.x + q + l, G.y + y, al * Math.min(1, k * 8, (1 - k) * 8), o.z || 1); } }
/* voltmeter: one wire outside, one inside */
function voltmetre(x, y, val, al, a, b) { if (al < .02) return; if (a) { D.ligne([[x, y], a], '#5a6169', .08, al); H.disque(...a, .14, '#5a6169', al); } if (b) { D.ligne([[x, y], b], '#5a6169', .08, al); H.disque(...b, .14, '#5a6169', al); } H.carte(x, y, 3.1, 1.35, al, '#1b1633'); D.big(mv(val) + ' mV', x, y, .68, al, { c: H.col('#9fc0ff', '#ffb18f', (val + 70) / 100), w: 750, note: false }); }
/* the glow of an impulse on the pictures neurone_m and neurone_n. k = place on the axon, 0 to 1 */
const axe = (k, x, y, s) => [x + L(-4.4, 4.9, k) * s, y];
function lueur(x, y, r, al, c = '#ff7a2e') { H.halo(x, y, r * 2.4, c, .9 * al); H.disque(x, y, r * .55, '#fff6d8', al); }

/* ---- hormones, receptors, cells and vessels ---- */
/* two shapes of hormones: 0 = a ball, 1 = a steroid (three rings of six and one of five) */
function stero(x, y, s, al = 1, rot = 0, c = '#8a4fe0') {
  if (al < .02) return; const g = D.g, u = D.u, poly = (cx, cy, n, r, a0) => { g.beginPath(); for (let i = 0; i < n; i++) g.lineTo((cx + r * Math.cos(a0 + i * 2 * Math.PI / n)) * s * u, -(cy + r * Math.sin(a0 + i * 2 * Math.PI / n)) * s * u); g.closePath(); g.fill(); g.stroke(); }; g.save(); g.globalAlpha = al; g.translate(D.X(x), D.Y(y)); g.rotate(-rot); g.fillStyle = c; g.strokeStyle = '#ffffffcc'; g.lineWidth = .07 * s * u; g.lineJoin = 'round'; const r = .34, h = r * .866; for (const [a, b] of [[-.88, -.26], [-.88 + 2 * h, -.26], [-.88 + 3 * h, -.26 + 1.5 * r]]) poly(a, b, 6, r, Math.PI / 6); poly(-.88 + 5 * h - .035, -.26 + 1.5 * r - .06, 5, r * .87, Math.PI / 2 + .3); g.restore();
}
function horm(x, y, al = 1, r = .17, k = 0) { if (al < .02) return; if (k) stero(x, y, r * 2.4, al); else { D.shade(x, y, r, al * .5); D.ball('#f0642c', x, y, r, al, ''); } }
/* a receptor that opens toward the angle a. k = 0 for the ball, 1 for the other shape */
function recep(x, y, a, s, k, al = 1, c) {
  if (al < .02) return; const g = D.g, u = D.u * s; g.save(); g.globalAlpha = al; g.translate(D.X(x), D.Y(y)); g.rotate(-(a - Math.PI / 2)); g.fillStyle = c || (k ? '#9aa3b8' : '#1391b3'); g.strokeStyle = k ? '#646d85' : '#0a566c'; g.lineWidth = .05 * u; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-.2 * u, .3 * u); g.lineTo(-.34 * u, -.42 * u); if (k) { g.lineTo(-.2 * u, -.42 * u); g.lineTo(-.2 * u, -.16 * u); g.lineTo(0, 0); g.lineTo(.2 * u, -.16 * u); g.lineTo(.2 * u, -.42 * u); } else { g.lineTo(-.22 * u, -.42 * u); g.arc(0, -.36 * u, .22 * u, Math.PI, 0, true); } g.lineTo(.34 * u, -.42 * u); g.lineTo(.2 * u, .3 * u); g.closePath(); g.fill(); g.stroke(); g.restore();
}
/* a cell with its receptors all around. o = { k, n, vif, c, pris } */
function cellule(x, y, r, al, o = {}) {
  if (al < .02) return; const n = o.n || 7, v = o.vif || 0; H.halo(x, y, r * 1.75, '#ffb52e', .85 * v * al); if (o.k != null) for (let i = 0; i < n; i++) { const a = (o.a0 || .4) + i * 2 * Math.PI / n, q = r + .1; recep(x + q * Math.cos(a), y + q * Math.sin(a), a, o.s || .8, o.k, al); if (o.pris && i < o.pris * n) horm(x + (q + .36 * (o.s || .8)) * Math.cos(a), y + (q + .36 * (o.s || .8)) * Math.sin(a), al, .2 * (o.s || .8)); }
  const g = D.g, u = D.u, C = o.c || ['#fff3d9', '#e4b567']; H.disque(x + .04, y - .1, r * 1.02, 'rgba(27,22,51,.12)', al); H.disque(x, y, r, C[1], al); H.disque(x, y, r - .1, H.col(C[0], '#ffe08a', v * .7), al); D.ball('#8f6be8', x - .12 * r, y + .08 * r, .36 * r, al, '');
}
/* hormones carried by a vessel */
function portees(F, t, al, o = {}) { const n = o.n || 6; for (let i = 0; i < n; i++) { const k = ((i + .5) / n + t * (o.v || .06)) % 1, q = H.sur(F, k); if (o.max && k > o.max) continue; horm(q[0], q[1] + Math.sin(i * 2.7 + t * .8) * (o.e || .4), al * Math.min(1, k * 9, (1 - k) * 9), o.r || .17, o.k); } }
/* the organs in the body: P = place of a point of the body on the screen */
function organes(P, s, al, o = {}) {
  if (al < .02) return; H.mod('cerveau', ...P(0, 5.35), .5 * s, al * .55); H.mod('hypophyse', ...P(0, 5.0), .3 * s, al); H.mod('thyroide', ...P(0, 3.95), .34 * s, al); for (const m of [1, -1]) { H.mod('rein_coupe', ...P(m * .95, -.05), .42 * s, al * .9, 0, m); H.mod('surrenale', ...P(m * .8, 1.05), .3 * s, al); } H.mod('pancreas', ...P(.1, .5), .42 * s, al);
}
function flammes(x, y, s, t, al) { if (al < .02) return; H.halo(x, y + .2 * s, 1.3 * s, '#ffb52e', .5 * al); const g = D.g; g.save(); g.globalAlpha = al; for (const [c, k] of [['#ff7a1e', 1], ['#ffb52e', .68], ['#fff0a8', .36]]) { const h = s * k * (1 + .06 * Math.sin(t * 11 + k * 5)), w = .42 * s * k, d = .06 * s * Math.sin(t * 7 + k * 3), X = q => D.X(x + q), Y = q => D.Y(y - .45 * s + q); g.fillStyle = c; g.beginPath(); g.moveTo(X(d), Y(h * 1.25)); g.bezierCurveTo(X(w * .5 + d), Y(h * .8), X(w * 1.25), Y(h * .5), X(w * .9), Y(h * .18)); g.bezierCurveTo(X(w * .6), Y(-h * .06), X(-w * .6), Y(-h * .06), X(-w * .9), Y(h * .18)); g.bezierCurveTo(X(-w * 1.25), Y(h * .5), X(-w * .5 + d), Y(h * .8), X(d), Y(h * 1.25)); g.fill(); } g.restore(); }

/* a blood vessel with its red blood cells; returns the line to place things on it */
function vaisseau(P, w, t, al, o = {}) { H.tube(P, w, o.veine ? H.VEINE : H.SANG, al, { mat: 1, bout: 'butt', plat: 1 }); const F = H.fil(P); H.globules(F, t, { n: o.g || 12, v: o.v || .05, r: w * .15, ecart: w * .24, al: al * .9 }); return F; }
/* glucose carried by a vessel, n of them (n may grow little by little) */
function sucre(F, t, al, n, o = {}) { const N = o.max || 40, M = [7, 5, 3, 11].find(m => N % m); for (let i = 0; i < N; i++) { const q = cl(n - i); if (q < .02) continue; const k = (((i * M) % N + .5) / N + t * (o.v || .05)) % 1, z = H.sur(F, k); grain('glu', z[0], z[1] + Math.sin(i * 2.7 + t * .7) * (o.e || .5), al * q * Math.min(1, k * 12, (1 - k) * 12), o.z || 1.7); } }
/* a stomach with food; v = how fast it moves */
function estomac(x, y, s, t, v, al) { if (al < .02) return; const P = [[-.35, 1.25], [-.3, .75], [.1, .1], [.15, -.45], [-.35, -.75], [-.95, -.55]].map(([a, b]) => [x + a * s, y + b * s]); H.tube([P[0], P[1]], .3 * s, ['#b34b5b', '#f08d97', '#fbc3c8'], al, { mat: 1 }); H.tube(P.slice(1), (1.02 + .06 * Math.sin(t * v)) * s, ['#b34b5b', '#f08d97', '#fbc3c8'], al, { mat: 1 }); const F = H.fil(P.slice(1)); for (let i = 0; i < 5; i++) { const k = ((t * .08 * v / 3 + i / 5) % 1), q = H.sur(F, k); H.disque(q[0] + .12 * s * Math.sin(i * 3 + t * v), q[1], .1 * s, '#8a5a2b', al * Math.min(1, k * 6, (1 - k) * 6)); } }
/* an eye seen from the front: p = size of the pupil from 0 to 1 */
function oeilFace(x, y, r, p, al = 1) {
  if (al < .02) return; const g = D.g, u = D.u; H.mod('oeil', x, y, r, al); const ri = .56 * r, rp = L(.1, .44, p) * r, q = g.createRadialGradient(D.X(x), D.Y(y), rp * u, D.X(x), D.Y(y), ri * u); q.addColorStop(0, '#8ec3f2'); q.addColorStop(.75, '#3f79c4'); q.addColorStop(1, '#22457f'); g.save(); g.globalAlpha = al; g.fillStyle = q; g.beginPath(); g.arc(D.X(x), D.Y(y), ri * u, 0, 7); g.fill(); g.strokeStyle = '#ffffff55'; g.lineWidth = .025 * r * u; g.beginPath(); for (let i = 0; i < 28; i++) { const a = i * .2244; g.moveTo(D.X(x + Math.cos(a) * rp * 1.05), D.Y(y + Math.sin(a) * rp * 1.05)); g.lineTo(D.X(x + Math.cos(a) * ri * .92), D.Y(y + Math.sin(a) * ri * .92)); } g.stroke(); g.fillStyle = '#120f22'; g.beginPath(); g.arc(D.X(x), D.Y(y), rp * u, 0, 7); g.fill(); g.fillStyle = '#ffffffd8'; g.beginPath(); g.arc(D.X(x - .2 * r), D.Y(y + .22 * r), .085 * r * u, 0, 7); g.fill(); g.restore();
}
/* the moon, and a clock face: h = the hour, m = the part of the day coloured from h0 to h */
function lune(x, y, r, al) { if (al < .02) return; const g = D.g, u = D.u * r / .85, X = D.X(x), Y = D.Y(y); g.save(); g.globalAlpha = al; g.fillStyle = '#ffcf4d'; g.beginPath(); g.arc(X, Y, .85 * u, Math.PI * .28, Math.PI * 1.45); g.quadraticCurveTo(X - .32 * u, Y + .05 * u, X + .55 * u, Y + .65 * u); g.fill(); g.restore(); }
function horloge(x, y, r, h, al, c = '#8a4fe0', h0 = null) {
  if (al < .02) return; H.disque(x + .04, y - .1, r * 1.03, 'rgba(27,22,51,.16)', al); H.disque(x, y, r, INK, al); H.disque(x, y, r * .9, '#ffffff', al); const g = D.g, u = D.u, A = q => q / 12 * 2 * Math.PI - Math.PI / 2; g.save(); g.globalAlpha = al * .35; if (h0 !== null) { g.fillStyle = c; g.beginPath(); g.moveTo(D.X(x), D.Y(y)); g.arc(D.X(x), D.Y(y), r * .86 * u, A(h0), A(Math.min(h, h0 + 11.99))); g.fill(); } g.globalAlpha = al; g.strokeStyle = INK; g.lineCap = 'round'; for (let i = 0; i < 12; i++) { const a = A(i); g.lineWidth = .05 * r * u; g.beginPath(); g.moveTo(D.X(x) + Math.cos(a) * r * .74 * u, D.Y(y) + Math.sin(a) * r * .74 * u); g.lineTo(D.X(x) + Math.cos(a) * r * .82 * u, D.Y(y) + Math.sin(a) * r * .82 * u); g.stroke(); }
  for (const [a, l, w] of [[A(h), .46, .1], [A(h * 12), .7, .07]]) { g.lineWidth = w * r * u; g.beginPath(); g.moveTo(D.X(x), D.Y(y)); g.lineTo(D.X(x) + Math.cos(a) * l * r * u, D.Y(y) + Math.sin(a) * l * r * u); g.stroke(); } g.restore(); H.disque(x, y, .08 * r, INK, al);
}
