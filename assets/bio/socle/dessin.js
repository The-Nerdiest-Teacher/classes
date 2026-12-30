/* The drawing tools of the biology lessons. Everything on a canvas goes through here: balls, sticks, labels, arrows, membranes, DNA, graphs.
   Units: x goes right, y goes up, (0,0) is the middle of the picture. Nothing here knows the voice or the time.
   D is the picture of the player. dessinateur(canvas) makes the same tools for a canvas of your own (an activity under the player). */

/* ---- time: every drawing is a function of t ---- */
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), L = (a, b, k) => a + (b - a) * k;
const ez = x => { x = cl(x); return x * x * x * (x * (6 * x - 15) + 10); };                  // starts and stops gently
const seg = (t, a, b) => ez((t - a) / (b - a));                                              // 0 before a, 1 after b
const lin = (t, a, b) => { const x = cl((t - a) / (b - a)), e = .14; return x < e ? x * x / (2 * e) / (1 - e) : x > 1 - e ? 1 - (1 - x) * (1 - x) / (2 * e) / (1 - e) : (x - e / 2) / (1 - e); };   // the same at a steady speed
const show = (t, a, z, d = .45) => seg(t, a, a + d) * (z == null ? 1 : 1 - seg(t, z - d, z));   // appears at a, has gone at z (no z: stays)
const pop = x => { x = cl(x); return 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2; };          // arrives with a small bounce
const bump = (t, a, b) => t <= a || t >= b ? 0 : Math.sin(Math.PI * (t - a) / (b - a));       // 0, up to 1, back to 0
const mix = (p, q, k) => p.map((v, i) => L(v, q[i], k));                                      // between two points
const keys = (t, v, K) => { for (const [a, b, w, s] of K) { if (t <= a) break; v = Array.isArray(v) ? mix(v, w, (s ? lin : seg)(t, a, b)) : L(v, w, (s ? lin : seg)(t, a, b)); } return v; };   // keys(t, start, [[from, to, value], ...]): a value or a point that goes through several stops
const mod = (v, n) => ((v % n) + n) % n;
const hasard = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };   // a number from 0 to 1 that looks random and never changes: hasard(3)

/* ---- colours ---- */
const INK = '#1b1633', GOLD = '#ffb81c', BLUE = '#1f55e0', ORANGE = '#e86400', PINK = '#c9187a', GREEN = '#12884f', RED = '#e23b2e', VIOLET = '#7a4fd6', TEAL = '#0a7d8c', GREY = '#6b6480', WHITE = '#fff';
const PALE = { gold: '#ffe7ad', blue: '#c6d4ff', orange: '#ffd9bd', pink: '#ffc9e0', green: '#c9efd9', red: '#ffd0ca', violet: '#ddd2fb', teal: '#bdeaf0', grey: '#e4e6ee' };   // plates behind dark words
/* one colour for each atom, the same in all the lessons */
const ATOMES = { C: '#2b2f3f', H: '#f2f3f7', O: '#e0241c', N: '#3f62e8', P: '#f5a30f', S: '#e8c81d', Na: '#8a4fe0', K: '#a83fd0', Cl: '#1fa855', Ca: '#3d9e8f', Mg: '#5f9e2f', Fe: '#c2571a', E: '#ffe21a' };
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const melange = (a, b, k) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(L(v, q[i], k)).toString(16).padStart(2, '0')).join(''); };
const sombre = (c, k = .3) => melange(c, '#14102a', k), clair = (c, k = .4) => melange(c, '#ffffff', k);
const lisible = c => { if (c.length === 4) c = '#' + [...c.slice(1)].map(q => q + q).join(''); const [r, g, b] = rgb(c); return .3 * r + .59 * g + .11 * b > 150 ? INK : '#fff'; };   // a dark or a white letter on this colour

/* ---- text: CO₂, H⁺, 5′. In film.js _('français', 'English') gives the words of the right language ---- */
/* no line break inside "10 H⁺", thin or fixed spaces in French */
const colle = s => String(s).replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/ × (?=10[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻])/g, '\u00a0×\u00a0').replace(/([\d⁰¹²³⁴⁵⁶⁷⁸⁹]) (?=ATP|NADH|FADH|H⁺|%|°|[mk]?mol|(?:[kMGT]?(?:J|N|W|Hz|eV|C|T)|kPa|min|h|u|rad|[cmµnkp]?[gLmsVAKNCT])(?![\wà-ÿ])|[kM]?Ω)/g, '$1\u00a0');
const typo = s => colle(String(s).replace(/'/g, '’').replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»').replace(/ ([?!;:])/g, (m, c) => (c === ':' ? '\u00a0' : '') + c));
const HAUTS = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻', BAS = '₀₁₂₃₄₅₆₇₈₉₊₋', PLAT = '0123456789+−';
/* K~a~ = a small a below, 10^−14^ = a small −14 above: for the letters and signs that have no small Unicode character. F⃗ (a letter, then the Unicode character 20D7) = a letter with the arrow of a vector */
const signe = s => String(s).replace(/(\p{L})\u20D7/gu, '<span class="vec">$1</span>').replace(/~([^~<>\s]{1,14})~/g, '<sub>$1</sub>').replace(/\^([^^<>\s]{1,14})\^/g, '<sup>$1</sup>').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/g, m => `<sup>${[...m].map(c => PLAT[HAUTS.indexOf(c)]).join('')}</sup>`).replace(/[₀-₉₊₋]+/g, m => `<sub>${[...m].map(c => PLAT[BAS.indexOf(c)]).join('')}</sub>`);
const FONT = 'Libre Franklin,Arial,sans-serif';

/* ---- pictures ---- */
const IMG = {}, IMAGES_ = [], SOURCE = new URL('../', MEDIA).href;
/* charger({ mito: 'chaine/mito.webp' }): the address starts at the folder of the course, assets/bio/, assets/chi/, assets/phy/... With a slash in front it starts at assets/: '/bio/chaine/mito.webp'.
   A tools file that lessons of another course may load always writes the slash */
function charger(o) { for (const n in o) IMAGES_.push(new Promise(ok => { const i = new Image; i.onload = i.onerror = () => { IMG[n] = i; ok(); if (!i.naturalWidth) console.error('no picture: ' + o[n]); }; i.src = new URL(o[n][0] === '/' ? '..' + o[n] : o[n], SOURCE).href; })); }
function peint(n, l, h, f) { const c = document.createElement('canvas'); c.width = l; c.height = h; f(c.getContext('2d')); c.naturalWidth = l; c.naturalHeight = h; return IMG[n] = c; }
const degrade = (g, f) => { const q = g.createRadialGradient(128, 128, 0, 128, 128, 128); f(q); g.fillStyle = q; g.fillRect(0, 0, 256, 256); };
peint('ombre', 256, 256, g => degrade(g, q => { for (let i = 0; i <= 10; i++) { const r = i / 10; q.addColorStop(r, `rgba(27,22,51,${(1 - r * r) ** 2.2})`); } }));
peint('halo', 256, 256, g => degrade(g, q => { for (let i = 0; i <= 10; i++) { const r = i / 10; q.addColorStop(r, `rgba(255,200,40,${.85 * (1 - r) ** 1.7})`); } }));
/* a shaded ball of any colour, the light comes from the upper left */
function bille(c) {
  const n = 'bille' + c; if (IMG[n]) return n;
  const N = 220, R = N / 2 - 2, B = rgb(c);
  peint(n, N, N, g => {
    const d = g.createImageData(N, N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const x = (i - N / 2 + .5) / R, y = (j - N / 2 + .5) / R, r = Math.hypot(x, y); if (r > 1.02) continue;
      const z = Math.sqrt(Math.max(0, 1 - r * r)), k = Math.max(0, -.42 * x - .58 * y + .70 * z), s = Math.max(0, -.26 * x - .36 * y + .895 * z) ** 46, b = Math.max(0, .55 * x + .62 * y + .56 * z) ** 22, m = .46 + .66 * k, q = 4 * (j * N + i);
      for (let e = 0; e < 3; e++) d.data[q + e] = Math.min(255, B[e] * m + 255 * (.34 * s + .16 * b) + 9);
      d.data[q + 3] = 255 * cl((1.02 - r) * R * .8);
    }
    g.putImageData(d, 0, 0);
  });
  return n;
}

const OUTILS = {
  X(x) { return this.ox + x * this.u; }, Y(y) { return this.oy - y * this.u; },

  /* ---- the size of the picture. cadre(w, h) puts at least w x h units in the canvas ---- */
  regle(W, H, k = 1) { Object.assign(this, { W, H, k, v: W / H < 1.35 }); this.g.setTransform(k, 0, 0, k, 0, 0); },
  cadre(w, h) { this.u = Math.min(this.W / w, this.H / h); this.ox = this.W / 2; this.oy = this.H / 2; this.repos = { u: this.u, ox: this.ox, oy: this.oy }; this.min = this.v ? Math.min(13, this.W * 13 / 360) : this.u < 27 ? 10.8 : 13; },
  /* the edges of the picture, in units: { l, r, h, b } (left, right, top, bottom) */
  get bords() { return { l: -this.ox / this.u, r: (this.W - this.ox) / this.u, h: this.oy / this.u, b: -(this.H - this.oy) / this.u }; },
  /* a small world of its own: f draws around (0,0), which lands on (x,y), z times larger. Can be nested */
  monde(x, y, z, f) { const { u, ox, oy } = this; this.ox = this.X(x); this.oy = this.Y(y); this.u = u * z; f(this); Object.assign(this, { u, ox, oy }); },
  /* a camera: the point (x,y) of the drawing made by f stands in the middle of the picture, z times larger */
  camera(x, y, z, f) { this.monde(-x * z, -y * z, z, f); },
  /* turns, or cuts out, what f draws. a in radians, counterclockwise */
  tourne(x, y, a, f) { const g = this.g, X = this.X(x), Y = this.Y(y); g.save(); g.translate(X, Y); g.rotate(-a); g.translate(-X, -Y); f(); g.restore(); },
  coupe(trace, f) { const g = this.g; g.save(); trace(); g.clip(); f(); g.restore(); g.globalAlpha = 1; },
  /* what f draws appears as one thing, with the opacity al */
  groupe(al, f) {
    if (al < .01) return; if (al > .99) return f();
    const g = this.g, c = this.couches || (this.couches = []), n = this.niveau || 0, q = c[n] || (c[n] = document.createElement('canvas'));
    if (q.width !== g.canvas.width || q.height !== g.canvas.height) { q.width = g.canvas.width; q.height = g.canvas.height; }
    const h = q.getContext('2d'); h.setTransform(1, 0, 0, 1, 0, 0); h.clearRect(0, 0, q.width, q.height); h.setTransform(g.getTransform());
    this.g = h; this.niveau = n + 1; const b = this.boites.length; f(); this.g = g; this.niveau = n; if (al < .6) this.boites.length = b;
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = al; g.drawImage(q, 0, 0); g.restore();
  },

  /* ---- pictures: scaled once per size, then reused ---- */
  spr(n, w) {
    w = Math.max(2, Math.round(1.07 ** Math.ceil(Math.log(Math.max(2, w * this.k)) / Math.log(1.07))));
    const key = n + w; let c = this.cache.get(key); if (c) return c;
    const im = IMG[n]; if (!im || !im.naturalWidth) return null;
    c = document.createElement('canvas'); c.width = w; c.height = Math.max(2, Math.round(w * im.naturalHeight / im.naturalWidth));
    const g = c.getContext('2d'); g.imageSmoothingQuality = 'high';
    let s = im, sw = im.naturalWidth, sh = im.naturalHeight;
    while (sw > 2 * w) { const h = document.createElement('canvas'); h.width = sw >> 1; h.height = sh >> 1; const q = h.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(s, 0, 0, h.width, h.height); s = h; sw >>= 1; sh >>= 1; }
    g.drawImage(s, 0, 0, c.width, c.height); if (this.cache.size > 420) this.cache.clear(); this.cache.set(key, c); return c;
  },
  /* picture n, w units wide, centred on (x,y); rot in radians; hs squeezes its height, -1 turns it upside down; ws = -1 shows it in a mirror */
  pic(n, x, y, w, al = 1, rot = 0, hs = 1, ws = 1) {
    if (al < .004 || w * this.u < .5) return; const pw = w * this.u, s = this.spr(n, pw); if (!s) return;
    const g = this.g, ph = pw * s.height / s.width; g.globalAlpha = al;
    if (rot || hs !== 1 || ws !== 1) { g.save(); g.translate(this.X(x), this.Y(y)); if (rot) g.rotate(-rot); g.scale(ws, hs); g.drawImage(s, -pw / 2, -ph / 2, pw, ph); g.restore(); }
    else g.drawImage(s, this.X(x) - pw / 2, this.Y(y) - ph / 2, pw, ph);
    g.globalAlpha = 1;
  },
  /* a shape made by bio/formes.py: its own (0,0) lands on (x,y), z times larger */
  forme(n, x, y, z = 1, al = 1, rot = 0, hs = 1, ws = 1) { const i = IMG[n]; if (i && i.naturalWidth) this.pic(n, x, y, i.naturalWidth / 150 * z, al, rot, hs, ws); },
  haut(n, w) { const i = IMG[n]; return i ? w * i.naturalHeight / i.naturalWidth : 0; },          // its height, in units
  shade(x, y, r, al = 1) { if (al > .01) this.pic('ombre', x + .10 + r * .10, y - .16 - r * .22, r * 3.3, al * .42); },   // soft round shadow
  /* a ball: colour ('#1f55e0' or a name of ATOMES: 'C', 'O'...), place, radius, opacity, letter on it */
  ball(c, x, y, r, al = 1, txt = '', o = {}) {
    if (al < .01 || r < .01) return; c = ATOMES[c] || c; if (o.ombre) this.shade(x, y, r, al); this.pic(bille(c), x, y, r * 2.02, al);
    if (txt === '') return; const g = this.g, px = r * this.u * (o.ts || (txt.length > 2 ? .72 : txt.length > 1 ? .86 : 1.02)); if (px < 4) return;
    g.globalAlpha = al; g.fillStyle = o.tc || lisible(c); this.text(txt, this.X(x), this.Y(y) + px * .02, px, 700, 'center'); g.globalAlpha = 1;
  },
  electron(x, y, al = 1, z = 1) { this.pic('halo', x, y, 1.5 * z, al * .8); this.ball('E', x, y, .20 * z, al, '−', { ts: 1.7 }); },
  photon(x, y, a, al = 1, z = 1, c = GOLD) { this.onde(x - Math.cos(a) * 1.5 * z, y - Math.sin(a) * 1.5 * z, x, y, .16 * z, 3, al, c, .09 * z, true); },   // a little wave with an arrow

  /* ---- sticks and molecules ---- */
  bond(p, q, ord = 1, al = 1, w = .2) {
    if (al < .02) return; const g = this.g, x0 = this.X(p[0]), y0 = this.Y(p[1]), x1 = this.X(q[0]), y1 = this.Y(q[1]), l = Math.hypot(x1 - x0, y1 - y0); if (l < 2) return;
    let nx = -(y1 - y0) / l, ny = (x1 - x0) / l; if (nx * -.6 + ny * -.8 < 0) { nx = -nx; ny = -ny; }
    const W = w * this.u, sp = cl(ord - 1) * W * .82, th = L(W, W * .74, cl(ord - 1));
    for (const s of ord > 1 ? [-1, 1] : [0]) {
      const a = s * sp, X0 = x0 + nx * a, Y0 = y0 + ny * a, X1 = x1 + nx * a, Y1 = y1 + ny * a; g.lineCap = 'butt';
      for (const [c, t, o, k] of [['#6c7288', 1, 0, 1], ['#a7adc0', .80, .07, 1], ['#d9dde8', .5, .15, 1], ['#ffffff', .16, .2, .9]]) { g.globalAlpha = al * k; g.strokeStyle = c; g.lineWidth = th * t; g.beginPath(); g.moveTo(X0 + nx * th * o, Y0 + ny * th * o); g.lineTo(X1 + nx * th * o, Y1 + ny * th * o); g.stroke(); }
    }
    g.globalAlpha = 1;
  },
  /* a molecule: { a: [['C', 0, 0], ['O', 1, 0, 'OH'], ...], b: [[0, 1, 2], ...] } = atoms (colour, x, y, letter if it is not the name) and bonds (from, to, 1 or 2).
     z = size, rot = angle, o.r = radius of the atoms, o.al(i) = opacity of an atom, o.lettres = false for bare balls. Gives back the places of the atoms */
  mol(M, x, y, z = 1, al = 1, rot = 0, o = {}) {
    const c = Math.cos(rot), s = Math.sin(rot), P = M.a.map(([, a, b]) => [x + z * (a * c - b * s), y + z * (a * s + b * c)]); if (al < .01) return P;
    const R = n => (n === 'H' ? .27 : .40) * (o.r || 1) * z, A = i => al * (o.al ? o.al(i) : 1);
    if (o.ombre !== false) M.a.forEach(([n], i) => this.shade(...P[i], R(n), A(i) * .7));
    for (const [i, j, k = 1] of M.b) this.bond(P[i], P[j], k, Math.min(A(i), A(j)), .17 * z);
    M.a.forEach(([n, , , t], i) => this.ball(ATOMES[n] ? n : o.c || GREY, ...P[i], R(n), A(i), o.lettres === false ? '' : t ?? n));
    return P;
  },
  spring(p, q, al = 1, n = 5) {                                                                  // a squeezed spring: stored energy
    const g = this.g, x0 = this.X(p[0]), y0 = this.Y(p[1]), x1 = this.X(q[0]), y1 = this.Y(q[1]), l = Math.hypot(x1 - x0, y1 - y0), dx = (x1 - x0) / l, dy = (y1 - y0) / l, w = .27 * this.u; g.lineCap = g.lineJoin = 'round';
    for (const [c, t] of [['#5a607a', .13], ['#e9ecf5', .065]]) { g.globalAlpha = al; g.strokeStyle = c; g.lineWidth = t * this.u; g.beginPath(); for (let i = 0; i <= n * 16; i++) { const f = i / (n * 16), s = Math.sin(f * n * 2 * Math.PI) * w * Math.min(1, f * 8, (1 - f) * 8), X = x0 + (x1 - x0) * f - dy * s, Y = y0 + (y1 - y0) * f + dx * s; i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke(); }
    g.globalAlpha = 1;
  },
  /* ATP: an A and n phosphates in a row, angle a. ADP: n = 2 */
  atpAt(x, y, a = 0, z = 1) { const c = Math.cos(a) * z, s = Math.sin(a) * z; return [[x - 1.6 * c, y - 1.6 * s], [x - .5 * c, y - .5 * s], [x + .6 * c, y + .6 * s], [x + 2.02 * c, y + 2.02 * s]]; },
  atp(x, y, a = 0, n = 3, al = 1, z = 1) {
    if (al < .01) return; const q = this.atpAt(x, y, a, z); for (let i = 3 - n; i < 3; i++) this.shade(...q[i], .46 * z, al); this.shade(...q[3], .7 * z, al);
    for (let i = 3 - n; i < 3; i++) this.bond(q[i], q[i + 1], 1, al, .2 * z); this.hexagone(q[3][0], q[3][1], .84 * z, BLUE, al, 'A'); for (let i = 3 - n; i < 3; i++) this.ball('P', ...q[i], .46 * z, al, 'P');
  },
  /* NADH, NADPH, FADH₂: a plate that is full (k = 1) or empty (k = 0). noms = [empty, full] */
  porteur(noms, x, y, k, al = 1, z = 1, c = '#12884f') {
    if (al < .01) return; this.pic('ombre', x + .1, y - .22 * z, 4.5 * z, al * .34, 0, .46); const g = this.g; g.globalAlpha = al;
    this.plaque(x, y, 3.3 * z, 1.42 * z, k > .5 ? c : clair(c, .34), al, .34 * z); g.globalAlpha = 1;
    this.big(noms[k > .5 ? 1 : 0], x + .52 * z, y, .50 * z, al, { c: '#fff', w: 750 });
    for (const s of [-1, 1]) { g.globalAlpha = al * .35; g.fillStyle = '#000'; g.beginPath(); g.arc(this.X(x - 1.12 * z), this.Y(y + s * .33 * z), .21 * z * this.u, 0, 7); g.fill(); g.globalAlpha = 1; if (k > .02) this.ball('E', x - 1.12 * z, y + s * .33 * z, .2 * z, al * k, '−', { ts: 1.7 }); }
  },
  hexagone(x, y, r, c, al = 1, txt = '', n = 6, a0 = 0) {                                       // a bevelled plate with n sides: sugar, adenine
    if (al < .01) return; const g = this.g, X = this.X(x), Y = this.Y(y), R = r * this.u, chemin = q => { g.beginPath(); for (let i = 0; i < n; i++) { const a = a0 + i * 2 * Math.PI / n; g[i ? 'lineTo' : 'moveTo'](X + q * R * Math.cos(a), Y - q * R * Math.sin(a)); } g.closePath(); };
    g.globalAlpha = al; g.lineJoin = 'round'; g.lineWidth = R * .16; const q = g.createLinearGradient(X - R * .6, Y - R, X + R * .6, Y + R); q.addColorStop(0, clair(c, .30)); q.addColorStop(.5, c); q.addColorStop(1, sombre(c, .34));
    g.fillStyle = g.strokeStyle = q; chemin(.92); g.fill(); g.stroke(); g.fillStyle = g.strokeStyle = c; g.lineWidth = R * .08; chemin(.74); g.fill(); g.stroke(); g.globalAlpha = 1;
    if (txt) this.big(txt, x, y, r * (txt.length > 2 ? .62 : .96), al, { c: lisible(c), w: 750 });
  },

  /* ---- lines, arrows, marks ---- */
  ligne(P, c = INK, w = .08, al = 1, o = {}) {                                                  // P = points. o.tirets = dashed, o.k = part already drawn, o.ferme = closed, o.plein = colour inside, o.fleche = arrow head at the end
    if (al < .01 || P.length < 2) return; const g = this.g; let Q = P;
    if (o.k != null) { if (o.k <= 0) return; if (o.k < 1) { const l = [0]; for (let i = 1; i < P.length; i++) l.push(l[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const f = o.k * l[l.length - 1]; Q = [P[0]]; for (let i = 1; i < P.length; i++) { if (l[i] >= f) { Q.push(mix(P[i - 1], P[i], (f - l[i - 1]) / (l[i] - l[i - 1] || 1))); break; } Q.push(P[i]); } } }
    g.globalAlpha = al; g.strokeStyle = g.fillStyle = c; g.lineWidth = w * this.u; g.lineCap = g.lineJoin = 'round'; if (o.tirets) g.setLineDash([.18 * this.u, .20 * this.u]);
    let D_ = Q; if (o.fleche && w > .14) { const n = Q.length - 1, e = Q[n], d = Q[Math.max(0, n - 1)], l = Math.hypot(e[0] - d[0], e[1] - d[1]) || 1, r = Math.min(l * .95, w * .9); D_ = [...Q.slice(0, n), mix(e, d, r / l)]; }      // a thick line stops inside its arrow head
    g.beginPath(); D_.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](this.X(x), this.Y(y))); if (o.ferme) g.closePath(); if (o.plein) { g.fillStyle = o.plein; g.fill(); g.fillStyle = c; } if (w) g.stroke(); g.setLineDash([]);
    if (o.fleche) { const e = Q[Q.length - 1], d = Q[Math.max(0, Q.length - (Q.length > 8 ? 4 : 2))], a = Math.atan2(e[1] - d[1], e[0] - d[0]), s = o.tete || .22 + 1.6 * w; g.beginPath(); g.moveTo(this.X(e[0] + Math.cos(a) * s * .5), this.Y(e[1] + Math.sin(a) * s * .5)); for (const r of [-1, 1]) g.lineTo(this.X(e[0] - Math.cos(a + r * .5) * s), this.Y(e[1] - Math.sin(a + r * .5) * s)); g.fill(); }
    g.globalAlpha = 1;
  },
  arrow(x0, y0, x1, y1, al = 1, c = INK, w = .1, k = 1) { this.ligne([[x0, y0], [x1, y1]], c, w, al, { fleche: 1, k }); },
  /* a curved arrow from a to b. h = how much it bends (0.3: to the left of the way, -0.3: to the right), k = part already drawn */
  courbe(a, b, h = .3, k = 1, al = 1, c = INK, w = .1, o = {}) { const m = [(a[0] + b[0]) / 2 - (b[1] - a[1]) * h, (a[1] + b[1]) / 2 + (b[0] - a[0]) * h]; this.ligne(Array.from({ length: 29 }, (_, i) => this.surCourbe(a, b, h, i / 28)), c, w, al, { fleche: 1, ...o, k }); },
  surCourbe(a, b, h, u) { const m = [(a[0] + b[0]) / 2 - (b[1] - a[1]) * h, (a[1] + b[1]) / 2 + (b[0] - a[0]) * h]; return [0, 1].map(i => (1 - u) ** 2 * a[i] + 2 * u * (1 - u) * m[i] + u * u * b[i]); },   // the point at the part u of the same curve
  onde(x0, y0, x1, y1, h, n, al = 1, c = GOLD, w = .09, fleche = false) { const l = Math.hypot(x1 - x0, y1 - y0) || 1, dx = (x1 - x0) / l, dy = (y1 - y0) / l; this.ligne(Array.from({ length: n * 14 + 1 }, (_, i) => { const f = i / (n * 14), s = Math.sin(f * n * 2 * Math.PI) * h * Math.min(1, (1 - f) * 5); return [x0 + (x1 - x0) * f - dy * s, y0 + (y1 - y0) * f + dx * s]; }), c, w, al, { fleche }); },
  /* a round pipe along the points P: strand of DNA, chain, vessel. c = colour */
  tube(P, w, c, al = 1, o = {}) { if (al < .01 || P.length < 2) return; for (const [col, t, d] of [[sombre(c, .32), 1, 0], [c, .82, -.05], [clair(c, .28), .42, -.17], [clair(c, .62), .13, -.24]]) this.ligne(d ? P.map(([x, y]) => [x + d * w * .55, y - d * w]) : P, col, w * t, al, o); },
  lisse(P, n = 8, ferme = false) { const N = P.length, q = i => ferme ? P[mod(i, N)] : P[cl(i, 0, N - 1)], o = []; for (let i = 0; i < (ferme ? N : N - 1); i++) for (let j = 0; j < n; j++) { const u = j / n, [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; o.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u ** 3))); } o.push(q(ferme ? 0 : N - 1)); return o; },   // a smooth line through the points P
  ring(x, y, r, al = 1, c = GOLD, w = .09) { if (al < .02) return; const g = this.g; g.globalAlpha = al; g.beginPath(); g.arc(this.X(x), this.Y(y), r * this.u, 0, 7); for (const [k, q] of [['#fff', w + .07], [c, w]]) { g.strokeStyle = k; g.lineWidth = q * this.u; g.stroke(); } g.globalAlpha = 1; },
  place(x, y, r, al = 1, t = 0) { if (al < .02) return; const g = this.g; g.globalAlpha = al; g.lineWidth = .07 * this.u; g.strokeStyle = INK; g.setLineDash([.19 * this.u, .15 * this.u]); g.lineDashOffset = -t * .5 * this.u; g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(this.X(x), this.Y(y), r * this.u, 0, 7); g.fill(); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; },   // an empty place where something will land
  land(x, y, k, c = GOLD, s = 1) { if (k <= 0 || k >= 1) return; const g = this.g, e = 1 - (1 - k) ** 3; g.globalAlpha = (1 - k) * .9; g.strokeStyle = c; g.lineWidth = .14 * (1 - k) * this.u * s; g.beginPath(); g.arc(this.X(x), this.Y(y), (.5 + e) * this.u * s, 0, 7); g.stroke(); g.lineCap = 'round'; g.lineWidth = .09 * (1 - k) * this.u * s; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + .3, r0 = (.62 + .75 * e) * s, r1 = r0 + .3 * (1 - k) * s; g.beginPath(); g.moveTo(this.X(x + Math.cos(a) * r0), this.Y(y + Math.sin(a) * r0)); g.lineTo(this.X(x + Math.cos(a) * r1), this.Y(y + Math.sin(a) * r1)); g.stroke(); } g.globalAlpha = 1; },   // sparkle when something lands: k from 0 to 1
  croix(x, y, r, al = 1, c = RED) { if (al < .01) return; for (const [k, w] of [['#fff', .26], [c, .16]]) for (const s of [-1, 1]) this.ligne([[x - r, y + s * r], [x + r, y - s * r]], k, w, al); },   // a cross: blocked
  accolade(x0, x1, y, d, al = 1, c = INK) { this.ligne([[x0, y + d], [x0, y], [x1, y], [x1, y + d]], c, .07, al); },

  /* ---- plates and labels ---- */
  rr(x, y, w, h, r) { const g = this.g; w = Math.max(0, w); h = Math.max(0, h); r = Math.min(r, w / 2, h / 2); g.beginPath(); if (g.roundRect) { g.roundRect(x, y, w, h, r); return; } g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); },
  /* a rounded rectangle centred on (x,y); carte: the same in white with a soft shadow */
  plaque(x, y, w, h, c, al = 1, r = .3) { if (al < .01) return; const g = this.g; g.globalAlpha = al; g.fillStyle = c; this.rr(this.X(x - w / 2), this.Y(y + h / 2), w * this.u, h * this.u, r * this.u); g.fill(); g.globalAlpha = 1; },
  carte(x, y, w, h, al = 1, c = '#fff') { if (al < .01) return; this.plaque(x + .02, y - .09, w, h, 'rgba(27,22,51,.13)', al, .32); this.plaque(x, y, w, h, c, al, .32); },
  cadreDe(x, y, w, h, al = 1, c = GOLD) { if (al < .02) return; const g = this.g; g.globalAlpha = al; for (const [k, q] of [['#fff', .17], [c, .095]]) { g.strokeStyle = k; g.lineWidth = q * this.u; this.rr(this.X(x - w / 2), this.Y(y + h / 2), w * this.u, h * this.u, .24 * this.u); g.stroke(); } g.globalAlpha = 1; },   // a frame around something

  /* text with small raised and lowered parts (CO₂, H⁺) and {2} = on gold. The size is in pixels */
  parts(s) { return (LG === 'en' ? colle(s) : typo(s)).split(/(\p{L}\u20D7|[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+|[₀-₉₊₋]+|\{.\}|~[^~\s]{1,14}~|\^[^^\s]{1,14}\^)/u).filter(Boolean).map(q => q[1] === '\u20D7' ? [q[0], 0, 1] : q.length > 2 && (q[0] === '~' || q[0] === '^') ? [q.slice(1, -1), q[0] === '^' ? -1 : 1] : q[0] === '{' && q.length === 3 ? [q[1], 2] : HAUTS.includes(q[0]) ? [[...q].map(c => PLAT[HAUTS.indexOf(c)]).join(''), -1] : BAS.includes(q[0]) ? [[...q].map(c => PLAT[BAS.indexOf(c)]).join(''), 1] : [q, 0]); },
  width(s, px, w = 600) { const g = this.g; let t = 0; for (const [q, k] of this.parts(s)) { g.font = `${w} ${k && k < 2 ? px * .68 : px}px ${FONT}`; t += g.measureText(q).width + (k === 2 ? px * .5 : k ? px * .02 : 0); } return t; },
  text(s, x, y, px, w = 600, al = 'left') {
    const g = this.g; g.textBaseline = 'middle'; g.textAlign = 'left'; const W = al === 'left' ? 0 : this.width(s, px, w); x -= al === 'center' ? W / 2 : al === 'right' ? W : 0;
    for (const [q, k, f] of this.parts(s)) { g.font = `${w} ${k && k < 2 ? px * .68 : px}px ${FONT}`; const m = g.measureText(q).width; if (f) this.chapeau(x, y, m, px); if (k === 2) { const c = g.fillStyle; g.fillStyle = GOLD; this.rr(x + px * .05, y - px * .62, m + px * .40, px * 1.24, px * .34); g.fill(); g.fillStyle = c; g.fillText(q, x + px * .25, y + px * .04); x += m + px * .5; } else { g.fillText(q, x, y + (k < 0 ? -px * .34 : k > 0 ? px * .26 : 0) + px * .04); x += m + (k ? px * .02 : 0); } }
    return x;
  },
  chapeau(x, y, m, px) { const g = this.g, Y = y - px * .58, l = Math.max(m * .96, px * .5), X = x + m / 2 - l / 2, c = g.strokeStyle, w = g.lineWidth; g.strokeStyle = g.fillStyle; g.lineWidth = Math.max(1, px * .062); g.lineCap = 'round'; g.beginPath(); g.moveTo(X, Y); g.lineTo(X + l * .82, Y); g.stroke(); g.beginPath(); g.moveTo(X + l * 1.06, Y); g.lineTo(X + l * .70, Y - px * .135); g.lineTo(X + l * .70, Y + px * .135); g.closePath(); g.fill(); g.strokeStyle = c; g.lineWidth = w; },   // the arrow above the letter of a vector
  /* words without a plate. size in units, o.c = colour, o.w = weight, o.al = 'left', 'center', 'right'; | starts a new line */
  big(s, x, y, size, al = 1, o = {}) {
    if (al < .01) return; const g = this.g, px = Math.max(o.min || 0, size * this.u), ls = String(s).split('|'); g.globalAlpha = al; g.fillStyle = o.c || INK; const n = ls.length;
    ls.forEach((q, i) => this.text(q, this.X(x), this.Y(y) + (i - (n - 1) / 2) * px * 1.2, px, o.w || 700, o.al || 'center'));
    if (al > .5 && px > 7 && o.note !== false) { const W = Math.max(...ls.map(q => this.width(q, px, o.w || 700))), a = o.al || 'center'; this.boites.push({ s, m: 1, x: this.X(x) - (a === 'center' ? W / 2 : a === 'right' ? W : 0), y: this.Y(y) - n * px * .55, w: W, h: n * px * 1.1, px }); }
    g.globalAlpha = 1;
  },
  /* several colours on one line: [['6 CO₂', RED, 750], [' + ', INK], ...] */
  mots(q, x, y, size, al = 1, o = {}) { if (al < .01) return; const g = this.g, px = size * this.u, W = q.map(([s, , w]) => this.width(s, px, w || 650)), T = W.reduce((a, b) => a + b, 0); let X = this.X(x) - (o.al === 'left' ? 0 : T / 2); this.boites.push({ s: q.map(z => z[0]).join(''), m: 1, x: X, y: this.Y(y) - px * .55, w: T, h: px * 1.1, px }); g.globalAlpha = al; q.forEach(([s, c, w], i) => { g.fillStyle = c || INK; this.text(s, X, this.Y(y), px, w || 650); X += W[i]; }); g.globalAlpha = 1; },
  /* a label on a rounded plate. o.size (units, .36), o.al, o.bg = plate, o.fg = letters, o.w = weight, o.left = starts at x; | starts a new line. It never leaves the picture */
  pill(s, x, y, o = {}) {
    const al = o.al ?? 1; if (al < .02) return; const g = this.g, ls = String(s).split('|'), px = Math.max(o.min || this.min || 13, (o.size || .40) * this.u) * (o.z || 1), w = Math.max(...ls.map(q => this.width(q, px, o.w || 650))), h = px * (ls.length * 1.22 + .48), pad = px * .72, W = w + 2 * pad, R = Math.min(h / 2, px * .85);
    let X = this.X(x) - (o.left ? 0 : W / 2), Y = this.Y(y) - h / 2; X = cl(X, 6, Math.max(6, this.W - W - 6)); Y = cl(Y, 4, this.H - h - 4); g.globalAlpha = al;
    if (o.shadow !== 0) { g.fillStyle = 'rgba(27,22,51,.16)'; this.rr(X, Y + px * .15, W, h, R); g.fill(); }
    g.fillStyle = o.bg || '#fff'; this.rr(X, Y, W, h, R); g.fill(); g.fillStyle = o.fg || (o.bg && o.bg[0] === '#' ? lisible(o.bg) : INK); ls.forEach((q, i) => this.text(q, X + W / 2, Y + h / 2 + (i - (ls.length - 1) / 2) * px * 1.22, px, o.w || 650, 'center')); g.globalAlpha = 1;
    if (al > .5) this.boites.push({ s, x: X, y: Y, w: W, h, px }); return [X, Y, W, h];
  },
  /* a label at (x,y) with a thin line to the thing it names */
  nom(s, x, y, vers, o = {}) { const al = o.al ?? 1; if (al < .02) return; for (const [k, w] of [['#fff', .13], [o.trait || INK, .055]]) { this.ligne([[x, y], vers], k, w, al); this.ball_(vers, w * .5 + .07, k, al); } this.pill(s, x, y, { w: 700, ...o }); },
  ball_([x, y], r, c, al) { if (r <= 0) return; const g = this.g; g.globalAlpha = al; g.fillStyle = c; g.beginPath(); g.arc(this.X(x), this.Y(y), r * this.u, 0, 7); g.fill(); g.globalAlpha = 1; },   // a flat dot
  /* magnifying glass: what is around the point a, seen in a circle of radius r at (x,y). f draws around (0,0) of the circle */
  loupe(a, x, y, r, al, f, o = {}) {
    if (al < .01) return; const g = this.g, X = this.X(x), Y = this.Y(y), q = r * this.u;
    if (a) { const d = Math.hypot(x - a[0], y - a[1]) || 1, nx = -(y - a[1]) / d * r * .94, ny = (x - a[0]) / d * r * .94; this.ligne([a, [x + nx, y + ny], [x - nx, y - ny]], '#fff', 0, al * .42, { ferme: 1, plein: '#fff' }); }
    g.globalAlpha = al; g.fillStyle = 'rgba(27,22,51,.14)'; g.beginPath(); g.arc(X, Y + .1 * this.u, q + .10 * this.u, 0, 7); g.fill(); g.globalAlpha = 1;
    this.groupe(al, () => { const g = this.g; g.save(); g.beginPath(); g.arc(X, Y, q, 0, 7); g.fillStyle = o.bg || '#fffaf5'; g.fill(); g.clip(); this.monde(x, y, o.z || 1, () => f(this)); g.restore(); g.globalAlpha = 1; g.strokeStyle = '#fff'; g.lineWidth = .22 * this.u; g.beginPath(); g.arc(X, Y, q, 0, 7); g.stroke(); g.strokeStyle = INK; g.lineWidth = .07 * this.u; g.beginPath(); g.arc(X, Y, q + .09 * this.u, 0, 7); g.stroke(); });
  },

  /* ---- cells ---- */
  /* a membrane of two layers of phospholipids, from x0 to x1 around the height y. o.trous = [[a, b], ...] openings for proteins, o.y = x => height added there (a bend), o.z = size, o.t = the lipids move a little, o.c = colour of the heads. The outer faces are at y ± 1.02 z */
  membrane(x0, x1, y = 0, o = {}) {
    const al = o.al ?? 1; if (al < .01) return; const z = o.z || 1, n = 'lipide' + (o.c || '#ee7e62'), b = this.bords; if (!IMG[n]) this.lipide_(n, o.c || '#ee7e62'); const w = .46 * z;
    for (let i = Math.ceil(x0 / w); i * w <= x1; i++) { const x = i * w; if (x < b.l - 1 || x > b.r + 1 || (o.trous || []).some(([p, q]) => x > p - .2 * z && x < q + .2 * z)) continue; const q = y + (o.y ? o.y(x) : 0), m = o.t == null ? 0 : .045 * z * Math.sin(o.t * 2.1 + i * 1.7), a = o.y ? Math.atan((o.y(x + .1) - o.y(x - .1)) / .2) : 0;
      this.tourne(x, q, a, () => { this.pic(n, x, q + .53 * z + m, .52 * z, al); this.pic(n, x, q - .53 * z - m * .8, .52 * z, al, 0, -1); }); }
  },
  lipide_(n, c) { peint(n, 104, 212, g => { for (const s of [-1, 1]) for (const [col, w] of [['#b99b62', 17], ['#efd9a4', 12], ['#fff3d4', 4]]) { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(52 + s * 15, 84); for (let i = 1; i <= 8; i++) g.lineTo(52 + s * (15 + (i % 2 ? 4 : -2)), 84 + i * 14.5); g.stroke(); } const b = IMG[bille(c)]; g.drawImage(b, 6, 2, 92, 92); }); },

  /* ---- DNA and RNA ---- */
  /* one base on its strand: letter, foot at (x,y), haut = 1 stands up, -1 hangs down. Uses the pictures of the DNA lesson */
  base(l, x, y, haut = 1, al = 1, z = 1, o = {}) { if (al < .01) return; const c = BASES[l], g = this.g, w = .62 * z, h = (l === 'A' || l === 'G' ? 1.0 : .74) * z, X = this.X(x), Y = this.Y(y), s = -haut * this.u, p = l === 'A' || l === 'T' || l === 'U'; g.globalAlpha = al; const W = w * this.u / 2, k = .17 * z * this.u * -haut, H = h * s;
    g.beginPath(); g.moveTo(X - W, Y); g.lineTo(X + W, Y); const R = l === 'A' || l === 'G'; if (p) { g.lineTo(X + W, Y + H + (R ? 0 : -k)); g.lineTo(X, Y + H + (R ? -k : 0)); g.lineTo(X - W, Y + H + (R ? 0 : -k)); } else { g.lineTo(X + W, Y + H + (R ? 0 : -k)); g.quadraticCurveTo(X, Y + H + (R ? -k * 2 : k), X - W, Y + H + (R ? 0 : -k)); } g.closePath();
    const q = g.createLinearGradient(X - W, 0, X + W, 0); q.addColorStop(0, clair(c, .22)); q.addColorStop(.55, c); q.addColorStop(1, sombre(c, .18)); g.fillStyle = q; g.fill(); g.lineWidth = .03 * this.u * z; g.strokeStyle = sombre(c, .32); g.stroke(); g.globalAlpha = 1;
    if (o.lettre !== false) this.big(l, x, y + haut * h * .44, .44 * z, al, { w: 750, note: false }); },
  /* a strand with its bases, laid flat: seq = 'ATGC', first base at x, pas = distance between bases. haut = 1: the bases stand up. c = colour of the strand. o.al(i), o.y(i), o.bouts = ['5′','3′'] */
  brin(seq, x, y, haut = 1, o = {}) { const p = (o.pas || .72) * (o.z || 1), z = o.z || 1, A = i => (o.tout ?? 1) * (o.al ? o.al(i) : 1), Y = i => y + (o.y ? o.y(i) : 0); [...seq].forEach((l, i) => l !== ' ' && this.base(l, x + i * p, Y(i), haut, A(i), z, o)); const vus = [...seq].map((l, i) => l !== ' ' && A(i) > .5 ? i : -1).filter(i => i >= 0); if (vus.length) for (let a = 0; a < vus.length;) { let b = a; while (b + 1 < vus.length && vus[b + 1] === vus[b] + 1) b++; const P = []; for (let i = vus[a]; i <= vus[b]; i++) P.push([x + i * p, Y(i) - haut * .06 * z]); if (P.length === 1) P.push([P[0][0] + .01, P[0][1]]); P[0] = [P[0][0] - p * .5, P[0][1]]; P.push([P[P.length - 1][0] + p * .5, P[P.length - 1][1]]); this.tube(P, .24 * z, o.c || '#2f50d8', o.tout ?? 1); if (o.bouts && a === 0) this.big(o.bouts[0], P[0][0] - .32 * z, P[0][1], .42 * z, o.tout ?? 1, { note: false }); if (o.bouts && b === vus.length - 1) this.big(o.bouts[1], P[P.length - 1][0] + .34 * z, P[P.length - 1][1], .42 * z, o.tout ?? 1, { note: false }); a = b + 1; } },
  /* two strands facing each other, 2.0 z apart: seq is the top one, read from left to right */
  double(seq, x, y, o = {}) { const z = o.z || 1; this.brin(seq, x, y + 1.0 * z, -1, { c: '#2f50d8', ...o }); this.brin(complement(seq), x, y - 1.0 * z, 1, { ...o, c: o.c2 || o.c || '#2f50d8', bouts: o.bouts && [o.bouts[1], o.bouts[0]] }); },
  /* a double helix from x0 to x1. o.phase turns it, o.r = radius, o.pas = length of one turn, o.seq = letters, o.c, o.c2 = colours of the strands */
  helice(x0, x1, y = 0, o = {}) {
    const al = o.al ?? 1; if (al < .01) return; const r = o.r || .8, pas = o.pas || 3.4, n = Math.max(24, Math.round((x1 - x0) / pas * 22)), ph = o.phase || 0, A = x => (x - x0) / pas * 2 * Math.PI + ph, p1 = x => y + r * Math.sin(A(x)), p2 = x => y + r * Math.sin(A(x) + 2.5), seq = o.seq || 'ATGCCGTAACGTTGCA', dx = pas / 10.5, w = o.w || .22 * r / .8;
    const S = []; for (let i = 0; i < n; i++) { const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n, m = (a + b) / 2; S.push([Math.cos(A(m)), 0, a, b], [Math.cos(A(m) + 2.5), 1, a, b]); }
    const brin = arriere => { for (const q of [0, 1]) { let P = []; const fin = () => { if (P.length > 1) this.tube(P, w, arriere ? sombre(q ? o.c2 || '#ee8420' : o.c || '#2f50d8', .22) : q ? o.c2 || '#ee8420' : o.c || '#2f50d8', al); P = []; }; for (const [z, k, a, b] of S) { if (k !== q) continue; if ((z < 0) === arriere) { const f = k ? p2 : p1; if (!P.length) P.push([a, f(a)]); P.push([b, f(b)]); } else fin(); } fin(); } };
    brin(true); for (let i = 0, x = x0 + dx * .6; x < x1 - dx * .3; x += dx, i++) { const l = seq[i % seq.length], a = p1(x), b = p2(x), m = (a + b) / 2; if (Math.abs(a - b) < .22 * r) continue; for (const [s, e, c] of [[a, m, l], [b, m, COMPLEMENT[l]]]) this.ligne([[x, s], [x, e]], BASES[c], dx * .56, al); } brin(false);
  },

  /* ---- graphs ---- */
  /* const G = D.graphe({ x, y, w, h, xmax, ymax, xt: 'Temps (h)', yt: 'Glycémie', xs: [0, 5, 10], ys: [...] }), centred on (x,y). Then G.axes(al), G.trace(f or points, colour, until, al), G.point(x, y, colour, al), G.P(x, y) = place in the picture */
  graphe(o) {
    const d = this, x0 = o.xmin || 0, y0 = o.ymin || 0, P = (a, b) => [o.x - o.w / 2 + (a - x0) / (o.xmax - x0) * o.w, o.y - o.h / 2 + (b - y0) / (o.ymax - y0) * o.h], s = o.size || .36;
    return { P,
      axes(al = 1) {
        if (al < .01) return; const nb = q => LG === 'en' ? String(q) : String(q).replace('.', ',');
        for (const q of o.ys || []) { d.ligne([P(x0, q), P(o.xmax, q)], '#c9cedb', .03, al); const [a, b] = P(x0, q); d.big(o.fy ? o.fy(q) : nb(q), a - .16, b, s, al, { al: 'right', w: 550, note: false, min: d.min * .86 }); }
        for (const q of o.xs || []) { const [a, b] = P(q, y0); d.ligne([[a, b], [a, b - .12]], INK, .045, al); d.big(o.fx ? o.fx(q) : nb(q), a, b - .16 - s * .62, s, al, { w: 550, note: false, min: d.min * .86 }); }
        d.ligne([P(x0, o.ymax), P(x0, y0), P(o.xmax, y0)], INK, .07, al);
        if (o.xt) d.big(o.xt, o.x + (o.xtx || 0), o.y - o.h / 2 - .26 - s * (o.xs ? 1.95 : .8), s * 1.06, al, { w: 650, min: d.min }); if (o.yt) d.big(o.yt, o.x - o.w / 2 + (o.ytx || 0), o.y + o.h / 2 + s * 1.05, s * 1.06, al, { w: 650, al: 'left', min: d.min });
      },
      trace(f, c = RED, fin = o.xmax, al = 1, q = {}) { let Q = []; if (typeof f === 'function') { const a = q.de ?? x0, n = 90; for (let i = 0; i <= n; i++) { const X = a + (Math.min(fin, o.xmax) - a) * i / n; Q.push([X, f(X)]); } if (fin <= a) return; } else for (let i = 0; i < f.length; i++) { if (f[i][0] > fin) { if (i) Q.push(mix(f[i - 1], f[i], (fin - f[i - 1][0]) / (f[i][0] - f[i - 1][0]))); break; } Q.push(f[i]); } if (Q.length < 2) return; const R = Q.map(([a, b]) => P(a, b)); if (q.aire) d.ligne([[R[0][0], P(0, y0)[1]], ...R, [R[R.length - 1][0], P(0, y0)[1]]], c, 0, al * .2, { ferme: 1, plein: c }); d.ligne(R, c, q.w || .10, al, { tirets: q.tirets }); if (q.bout && fin < o.xmax) d.ball(c, ...R[R.length - 1], .16, al); return R[R.length - 1]; },
      point(a, b, c = RED, al = 1, r = .15) { d.ball(c, ...P(a, b), r, al); }
    };
  }
};
const BASES = { A: '#3dbb86', T: '#ff7467', G: '#ffc02e', C: '#58aef5', U: '#b28df5' }, COMPLEMENT = { A: 'T', T: 'A', G: 'C', C: 'G', U: 'A' };
const complement = s => [...s].map(l => COMPLEMENT[l] || l).join(''), arn = s => s.replace(/T/g, 'U');   // complement('ATG') = 'TAC'

function dessinateur(canvas) { const d = Object.create(OUTILS); return Object.assign(d, { toile: canvas, g: canvas.getContext('2d'), cache: new Map, boites: [], W: 0, H: 0, u: 1, ox: 0, oy: 0, k: 1, v: false }); }
/* for an activity: const d = toile(canvas, 16, 7, () => { ...draw... }) keeps the canvas sharp, puts at least 16 x 7 units in it and draws again when its size changes; d.peindre() draws again */
function toile(canvas, w, h, f, tel) {
  const d = dessinateur(canvas);
  d.peindre = () => { const r = canvas.getBoundingClientRect(), k = Math.min(2, devicePixelRatio || 1); if (r.width < 20) return; if (canvas.width !== Math.round(r.width * k) || canvas.height !== Math.round(r.height * k)) { canvas.width = Math.round(r.width * k); canvas.height = Math.round(r.height * k); d.cache.clear(); } d.regle(r.width, r.height, k); d.g.clearRect(0, 0, r.width, r.height); d.cadre(...(d.v && tel ? tel : [w, h])); d.boites.length = 0; f(d); };
  new ResizeObserver(d.peindre).observe(canvas); addEventListener('pret', d.peindre); return d;                   // 'pret': the pictures have arrived
}
let D;                                                                                       // the picture of the player, made by socle.js

/* ---- small tools for the page, also for your activities ---- */
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const el = (n, c, h) => { const e = document.createElement(n); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
const bouton = (c, h, f) => { const b = el('button', c, h); b.type = 'button'; if (f) b.onclick = f; return b; };
/* no line break inside "faut-il" or "3′-TACG-5′" */
const lie = s => s.replace(/[^\s<>]+-(?:t-)?(?:il|elle|ils|elles|on|tu)(?![\wà-ÿ])|\d′-[A-Z]+(?: [A-Z]+)*-\d′/g, '<span style="white-space:nowrap">$&</span>');
const deux = p => bi(signe(lie(typo(p[0]))), signe(lie(colle(p[1]))));                // a pair ['français', 'English'] -> both, the page shows one
const APRES = [], quandLangue = f => APRES.push(f);                                      // f is called after each change of language: for an activity that has words on its canvas
