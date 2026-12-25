/* Drawing tools of the population lessons, on top of the common ones (dessin.js): animals cut out of photographs, ground, crowds, graphs, labels.
   Units: x goes right, y goes up, (0,0) in the middle. Everything depends on the time only. */
const cl_ = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mel = (a, b, k) => a + (b - a) * k;
const dx_ = x => { x = cl_(x); return x * x * (3 - 2 * x); };
const vers = (t, a, d = .6) => dx_((t - a) / d);                         // 0 before a, 1 after a + d
const entre = (t, a, b, d = .5) => vers(t, a, d) * (1 - vers(t, b, d));  // there between a and b
const rebond = (t, a, d = .5) => { const x = cl_((t - a) / d); return x <= 0 ? 0 : 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2; };
/* a fixed "random" number from 0 to 1 */
const alea = (n, s = 0) => { const x = Math.sin(n * 127.1 + s * 311.7 + 74.7) * 43758.5453; return x - Math.floor(x); };
const ENCRE = '#1b1633', GRIS = '#5a6169', POLICE = 'Libre Franklin,Arial,sans-serif';

/* the animals of the lesson, cut out of photographs: betes('lynx1', 'lievre2') */
const betes = (...n) => charger(Object.fromEntries(n.map(x => [x, `outils/animaux/${x}.webp`])));
/* tells the checking program where the words are */
const note = (s, x, y, w, h, px, al) => { if (al > .5) D.boites.push({ s: String(s), m: 1, x, y, w, h, px }); };

/* ---- words ---- */
const taillePx = (s, min = 11.5) => Math.max(min, s * D.u);
function mot(s, x, y, o = {}) {
  const al = o.al ?? 1; if (al < .02) return 0;
  const g = D.g, px = taillePx(o.t || .4, o.min); g.save(); g.globalAlpha = al; g.fillStyle = o.c || ENCRE; g.textBaseline = 'middle'; g.textAlign = o.a || 'center'; g.font = `${o.w || 600} ${px}px ${POLICE}`;
  const L = String(s).split('|'); if (o.rot) { g.translate(D.X(x), D.Y(y)); g.rotate(-o.rot); L.forEach((q, i) => g.fillText(q, 0, (i - (L.length - 1) / 2) * px * 1.2)); }
  else L.forEach((q, i) => { if (o.halo) { g.lineWidth = px * .28; g.lineJoin = 'round'; g.strokeStyle = o.halo; g.strokeText(q, D.X(x), D.Y(y) + (i - (L.length - 1) / 2) * px * 1.2); } g.fillText(q, D.X(x), D.Y(y) + (i - (L.length - 1) / 2) * px * 1.2); });
  const w = Math.max(...L.map(q => g.measureText(q).width)), h = L.length * px * 1.1; g.restore(); if (!o.rot && o.note !== false) note(s, D.X(x) - w * (o.a === 'left' ? 0 : o.a === 'right' ? 1 : .5), D.Y(y) - h / 2, w, h, px, al); return w / D.u;
}
/* a word on a plate. o.vers = [x, y]: a line to what it names */
function plaque(s, x, y, o = {}) {
  const al = o.al ?? 1; if (al < .02) return;
  const g = D.g, px = taillePx(o.t || .4, o.min || 12), L = String(s).split('|'); g.save(); g.globalAlpha = al; g.font = `${o.w || 650} ${px}px ${POLICE}`;
  const w = Math.max(...L.map(q => g.measureText(q).width)) + px * 1.2, h = L.length * px * 1.2 + px * .62; let X = D.X(x) - w * (o.a === 'left' ? 0 : o.a === 'right' ? 1 : .5), Y = D.Y(y) - h / 2; X = cl_(X, 5, Math.max(5, D.W - w - 5)); Y = cl_(Y, 5, Math.max(5, D.H - h - 5));
  if (o.vers) { const [a, b] = [D.X(o.vers[0]), D.Y(o.vers[1])]; g.strokeStyle = o.trait || ENCRE; g.lineWidth = Math.max(1.3, .035 * D.u); g.beginPath(); g.moveTo(cl_(a, X + 8, X + w - 8), cl_(b, Y + 4, Y + h - 4)); g.lineTo(a, b); g.stroke(); g.fillStyle = o.trait || ENCRE; g.beginPath(); g.arc(a, b, Math.max(2.4, .075 * D.u), 0, 7); g.fill(); }
  g.fillStyle = 'rgba(27,22,51,.14)'; boiteR(X, Y + px * .13, w, h, px * .34); g.fill(); g.fillStyle = o.bg || '#fff'; boiteR(X, Y, w, h, px * .34); g.fill();
  g.fillStyle = o.c || ENCRE; g.textAlign = 'center'; g.textBaseline = 'middle'; L.forEach((q, i) => g.fillText(q, X + w / 2, Y + h / 2 + (i - (L.length - 1) / 2) * px * 1.2 + px * .04)); g.restore(); note(s, X, Y, w, h, px, al);
}
function boiteR(x, y, w, h, r) { const g = D.g; r = Math.max(0, Math.min(r, w / 2, h / 2)); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
/* a sheet of paper: x, y = its middle */
function feuille(x, y, w, h, al = 1, c = 'rgba(255,255,255,.9)') { if (al < .02) return; const g = D.g, X = D.X(x - w / 2), Y = D.Y(y + h / 2), W = w * D.u, H = h * D.u; g.save(); g.globalAlpha = al; g.fillStyle = 'rgba(27,22,51,.10)'; boiteR(X, Y + .09 * D.u, W, H, .16 * D.u); g.fill(); g.fillStyle = c; boiteR(X, Y, W, H, .16 * D.u); g.fill(); g.restore(); }
function fleche(x0, y0, x1, y1, o = {}) { const al = o.al ?? 1, k = o.k ?? 1; if (al < .02 || k < .02) return; const g = D.g, w = o.w || .1, c = o.c || ENCRE, cx = o.courbe || 0, mx = (x0 + x1) / 2 - (y1 - y0) * cx, my = (y0 + y1) / 2 + (x1 - x0) * cx; g.save(); g.globalAlpha = al; g.strokeStyle = g.fillStyle = c; g.lineWidth = w * D.u; g.lineCap = 'round';
  const q = s => [(1 - s) ** 2 * x0 + 2 * s * (1 - s) * mx + s * s * x1, (1 - s) ** 2 * y0 + 2 * s * (1 - s) * my + s * s * y1], h = w * 3.1, e = q(k), b = q(Math.max(0, k - .06)), an = Math.atan2(e[1] - b[1], e[0] - b[0]), f = [e[0] - Math.cos(an) * h * .8, e[1] - Math.sin(an) * h * .8];
  g.beginPath(); for (let i = 0; i <= 24; i++) { const s = k * i / 24, p = i === 24 ? f : q(s); if (i < 24 && Math.hypot(e[0] - p[0], e[1] - p[1]) < h * .8) continue; i ? g.lineTo(D.X(p[0]), D.Y(p[1])) : g.moveTo(D.X(p[0]), D.Y(p[1])); } g.stroke();
  g.beginPath(); g.moveTo(D.X(e[0]), D.Y(e[1])); for (const s of [-1, 1]) g.lineTo(D.X(e[0] - Math.cos(an + s * .5) * h), D.Y(e[1] - Math.sin(an + s * .5) * h)); g.fill(); g.restore(); }

/* ---- pictures kept ready: drawn once for each size ---- */
const calque = (cle, w, h, f) => { const k = D.k, W = Math.max(2, Math.round(w * k)), H = Math.max(2, Math.round(h * k)), n = `${cle}|${W}|${H}`; let c = D.cache.get(n); if (!c) { c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.scale(k, k); f(g, w, h); D.cache.set(n, c); } return c; };

/* ---- an animal: x = middle, y = where its feet are, w = width. o: al, flip, rot, saut (height), ombre (0 to 1), hm (greatest height) ---- */
const forme = n => { const i = IMG[n]; return i && i.naturalWidth ? i.naturalHeight / i.naturalWidth : .8; };
function bete(n, x, y, w, o = {}) {
  const al = o.al ?? 1; if (o.hm) w = Math.min(w, o.hm / forme(n)); if (al < .02 || w < .02) return; const s = D.spr(n, w * D.u); if (!s) return;
  const g = D.g, W = w * D.u, H = W * s.height / s.width, X = D.X(x), Y = D.Y(y), j = o.saut || 0;
  if (o.ombre !== 0) { g.save(); g.globalAlpha = al * .34 * (o.ombre ?? 1) * (1 - Math.min(.7, j * .5)); g.translate(X, Y - H * .02); g.scale(1, .2); const r = W * (o.lo || .5), q = g.createRadialGradient(0, 0, r * .2, 0, 0, r); q.addColorStop(0, 'rgba(20,22,30,1)'); q.addColorStop(.6, 'rgba(20,22,30,.55)'); q.addColorStop(1, 'rgba(20,22,30,0)'); g.fillStyle = q; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.restore(); }
  g.save(); g.globalAlpha = al; g.translate(X, Y - j * D.u); if (o.rot) g.rotate(-o.rot); if (o.flip) g.scale(-1, 1); if (o.sy || o.sx) g.scale(o.sx || 1, o.sy || 1); g.drawImage(s, -W / 2, -H, W, H); g.restore();
}
/* the same picture hung by its middle (a butterfly, a tick, a fish) */
const image = (n, x, y, w, o = {}) => bete(n, x, y - Math.min(w * forme(n), o.hm || 99) / 2, w, { ombre: 0, ...o });
/* a whole photo in a frame: x, y = its middle; w, h = the frame. o: zoom, cx, cy (0 to 1: what is in the middle), al, r */
function photo(n, x, y, w, h, o = {}) { const al = o.al ?? 1, i = IMG[n]; if (al < .02 || !i || !i.naturalWidth) return; const g = D.g, W = w * D.u, H = h * D.u, X = D.X(x) - W / 2, Y = D.Y(y) - H / 2, e = Math.max(W / i.naturalWidth, H / i.naturalHeight) * (o.zoom || 1), iw = i.naturalWidth * e, ih = i.naturalHeight * e, ox = cl_((o.cx ?? .5) * iw - W / 2, 0, iw - W), oy = cl_((o.cy ?? .5) * ih - H / 2, 0, ih - H); g.save(); g.globalAlpha = al; g.fillStyle = 'rgba(27,22,51,.14)'; boiteR(X, Y + .09 * D.u, W, H, (o.r ?? .16) * D.u); g.fill(); boiteR(X, Y, W, H, (o.r ?? .16) * D.u); g.clip(); g.drawImage(i, X - ox, Y - oy, iw, ih); g.restore(); return (a, b) => [x + (a * iw - ox - W / 2) / D.u, y - (b * ih - oy - H / 2) / D.u]; }
/* rain and snow over a rectangle: x, y = its middle */
function pluie(t, x, y, w, h, al, n = 70) { if (al < .02) return; const g = D.g; g.save(); g.globalAlpha = al * .7; g.strokeStyle = '#7fa3c7'; g.lineWidth = Math.max(1, .035 * D.u); g.lineCap = 'round'; g.beginPath(); for (let i = 0; i < n; i++) { const a = x + (alea(i, 81) - .5) * w, b = y + h / 2 - ((alea(i, 82) * h + t * (5 + 2 * alea(i, 83))) % h); g.moveTo(D.X(a), D.Y(b)); g.lineTo(D.X(a - .07), D.Y(b - .38)); } g.stroke(); g.restore(); }
function neiger(t, x, y, w, h, al, n = 90) { if (al < .02) return; const g = D.g; g.save(); g.fillStyle = '#fff'; g.strokeStyle = 'rgba(90,120,160,.35)'; g.lineWidth = .7; g.globalAlpha = al; for (let i = 0; i < n; i++) { const a = x + (alea(i, 71) - .5) * w + .25 * Math.sin(t + i), b = y + h / 2 - ((alea(i, 72) * h + t * (.8 + .7 * alea(i, 73))) % h); g.beginPath(); g.arc(D.X(a), D.Y(b), (.045 + .035 * alea(i, 74)) * D.u, 0, 7); g.fill(); g.stroke(); } g.restore(); }
/* a butterfly that beats its wings: k = 0 to 1, how much */
const papillon = (n, x, y, w, t, i, o = {}) => image(n, x, y, w, { sx: 1 - (o.vol ?? .5) * (.5 + .5 * Math.sin(t * (o.vite || 7) + i * 1.9)), ...o });
/* breathing, so that nothing is frozen */
const souffle = (t, n = 0) => 1 + .008 * Math.sin(t * 1.7 + n * 2.3);
/* a hop from a to b: [x, y, height, angle] */
function saut(a, b, k, n = 3, h = .35) { const e = cl_(k), f = e * n, i = Math.min(n - 1, Math.floor(f)), r = f - i, s = (i + dx_(r)) / n; return [mel(a[0], b[0], s), mel(a[1], b[1], s), e > 0 && e < 1 ? h * Math.sin(Math.PI * r) : 0, e > 0 && e < 1 ? .16 * Math.cos(Math.PI * r) : 0]; }

/* a spruce, drawn once: whorls of hanging branches, dark near the trunk, light at the tips. neige = snow on the branches */
function sapin(nom, graine = 0, neige = false) {
  peint(nom, 420, 720, g => {
    const X = 210, haut = 14, bas = 668; g.lineCap = 'round'; const t = g.createLinearGradient(X - 12, 0, X + 12, 0); t.addColorStop(0, '#6b5140'); t.addColorStop(.5, '#54402f'); t.addColorStop(1, '#38291d'); g.fillStyle = t; g.beginPath(); g.moveTo(X - 2, haut); g.lineTo(X + 2, haut); g.lineTo(X + 12, 716); g.lineTo(X - 12, 716); g.fill();
    let n = 0; const etage = (y, k, passe) => { const R = 12 + 178 * Math.pow(k, .82), m = 9 + Math.round(9 * k); for (let i = 0; i < m; i++) { n++; const a = (i + .5 * alea(n, graine)) / m * Math.PI * 2, avant = Math.sin(a), c = Math.cos(a); if ((avant > 0) !== passe) continue; const l = R * (.80 + .3 * alea(n, graine + 1)), ex = X + c * l, ey = y + (22 + 26 * k) * (.55 + .5 * alea(n, graine + 2)) + avant * 16 * k + 10 * k, mx = X + c * l * .5, my = y + 4 * k + avant * 6 * k;
      const N = Math.round(12 + 26 * k); for (let j = 1; j <= N; j++) { const s = j / N, x = (1 - s) ** 2 * X + 2 * s * (1 - s) * mx + s * s * ex, yy = (1 - s) ** 2 * (y - 6) + 2 * s * (1 - s) * my + s * s * ey, h = (7 + 15 * k) * (1.15 - .75 * s), lum = .22 + .55 * s * (.6 + .4 * avant) + .16 * (c < 0 ? 1 : 0); for (let e = 0; e < 5; e++) { n++; const z = alea(n, graine + 3), an = (c < 0 ? Math.PI : 0) + (z - .5) * 2.4 + (c < 0 ? -.75 : .75), q = cl_(lum + (alea(n, graine + 4) - .5) * .3); g.strokeStyle = `rgb(${Math.round(mel(16, 118, q))},${Math.round(mel(42, 156, q))},${Math.round(mel(30, 92, q))})`; g.lineWidth = 2.1; g.beginPath(); g.moveTo(x, yy); g.lineTo(x + Math.cos(an) * h * .8, yy + Math.sin(an) * h); g.stroke(); }
        if (neige && s > .3 && alea(n, graine + 6) > .55) { g.fillStyle = `rgba(${avant < 0 ? '214,224,238' : '248,251,255'},.95)`; g.beginPath(); g.ellipse(x, yy - 3, 4 + 4 * k, 2 + 1.4 * k, 0, 0, 7); g.fill(); } } } };
    const E = 21; for (let p = 0; p < 2; p++) for (let i = E; i >= 0; i--) { const k = i / E; etage(haut + 10 + (bas - haut - 46) * Math.pow(k, .93), k, p > 0); }
  });
}

/* ---- ground: a piece of land seen from above at an angle. kind: herbe, neige, foret, eau, sable, roche ---- */
const SOLS = { herbe: ['#b9d58c', '#9cc271', '#7fa957', '#8a6a48', '#6d5238'], neige: ['#ffffff', '#eef3fa', '#d8e2ef', '#b7c4d6', '#98a8be'], foret: ['#a3bd80', '#86a566', '#6b8b50', '#7a5d40', '#5d4630'], eau: ['#9fd3ea', '#6fb6d8', '#4596c0', '#8a6a48', '#6d5238'], sable: ['#f2e3bd', '#e6d09c', '#d4b87c', '#b7935c', '#94733f'], roche: ['#c9ccd1', '#adb2ba', '#9097a1', '#7a808a', '#5e646e'], toundra: ['#d3cf9c', '#bdb87f', '#a09a64', '#85694a', '#67513a'], mer: ['#7cc0dc', '#4fa2c8', '#2f82ae', '#1f5f86', '#174a6b'] };
function terre(kind, x, y, rx, ry, o = {}) {
  const al = o.al ?? 1; if (al < .02) return; const S = SOLS[kind], ep = o.ep ?? .32, w = (rx * 2 + .8) * D.u, h = (ry * 2 + ep + .9) * D.u;
  const c = calque('sol' + kind + (o.n || 0) + (o.eau || ''), w, h, (g, W, H) => {
    const u = D.u, X = W / 2, Y = (ry + .12) * u, RX = rx * u, RY = ry * u, E = ep * u; g.save();
    const om = g.createRadialGradient(0, 0, RX * .6, 0, 0, RX * 1.05); om.addColorStop(0, 'rgba(27,22,51,.28)'); om.addColorStop(1, 'rgba(27,22,51,0)'); g.save(); g.translate(X, Y + E + .12 * u); g.scale(1, RY / RX); g.fillStyle = om; g.beginPath(); g.arc(0, 0, RX * 1.05, 0, 7); g.fill(); g.restore();
    const bord = k => { g.beginPath(); for (let i = 0; i <= 180; i++) { const a = i / 180 * Math.PI * 2, r = 1 + .014 * Math.sin(a * 3 + 1 + (o.n || 0)) + .007 * Math.sin(a * 5 + 2); g[i ? 'lineTo' : 'moveTo'](X + Math.cos(a) * RX * r, Y + Math.sin(a) * RY * r + k); } g.closePath(); };
    for (let k = E; k > 0; k -= 1) { g.fillStyle = k > E * .55 ? S[4] : S[3]; bord(k); g.fill(); }
    const f = g.createLinearGradient(0, Y - RY, 0, Y + RY); f.addColorStop(0, S[0]); f.addColorStop(.55, S[1]); f.addColorStop(1, S[2]); g.fillStyle = f; bord(0); g.fill(); g.clip();
    const n = Math.round(rx * ry * (kind === 'neige' ? 16 : 70)); for (let i = 0; i < n; i++) { const a = alea(i, 1) * 7, r = Math.sqrt(alea(i, 2)), px = X + Math.cos(a) * RX * r, py = Y + Math.sin(a) * RY * r, l = (.05 + .09 * alea(i, 3)) * u * (.7 + .5 * (py - Y + RY) / (2 * RY));
      if (/herbe|foret|toundra/.test(kind)) { g.strokeStyle = alea(i, 4) > .5 ? 'rgba(255,255,255,.20)' : 'rgba(45,75,25,.20)'; g.lineWidth = Math.max(.6, .018 * u); g.beginPath(); g.moveTo(px, py); g.lineTo(px + (alea(i, 5) - .5) * l * .7, py - l); g.stroke(); }
      else if (/eau|mer/.test(kind)) { if (i % 5) continue; g.strokeStyle = 'rgba(255,255,255,.26)'; g.lineWidth = Math.max(.7, .02 * u); g.beginPath(); g.moveTo(px - l * 2, py); g.quadraticCurveTo(px, py - l * .5, px + l * 2, py); g.stroke(); }
      else { g.fillStyle = kind === 'neige' ? 'rgba(120,145,180,.13)' : alea(i, 4) > .5 ? 'rgba(255,255,255,.22)' : 'rgba(60,45,25,.14)'; g.beginPath(); g.ellipse(px, py, l * .55, l * .22, 0, 0, 7); g.fill(); } }
    if (o.eau) { const [ex, ey, er, es] = o.eau, q = g.createLinearGradient(0, Y - (ey + es) * u, 0, Y - (ey - es) * u); q.addColorStop(0, '#a5d8ec'); q.addColorStop(1, '#4c9cc6'); const rive = (d, c) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i <= 90; i++) { const a = i / 90 * Math.PI * 2, r = 1 + .03 * Math.sin(a * 3 + 1) + .02 * Math.sin(a * 7); g[i ? 'lineTo' : 'moveTo'](X + (ex + Math.cos(a) * (er * r + d)) * u, Y - (ey + Math.sin(a) * (es * r + d * .7)) * u); } g.fill(); }; rive(.13, 'rgba(120,95,60,.55)'); rive(0, q); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = Math.max(.8, .02 * u); for (let i = 0; i < er * es * 9; i++) { const a = alea(i, 21) * 7, r = Math.sqrt(alea(i, 22)) * .85, px = X + (ex + Math.cos(a) * er * r) * u, py = Y - (ey + Math.sin(a) * es * r) * u; g.beginPath(); g.moveTo(px - .14 * u, py); g.quadraticCurveTo(px, py - .04 * u, px + .14 * u, py); g.stroke(); } }
    g.restore(); });
  const g = D.g; g.globalAlpha = al; g.drawImage(c, D.X(x) - w / 2, D.Y(y) - (ry + .12) * D.u, w, h); g.globalAlpha = 1;
}
/* n places spread over an ellipse, never on top of each other; the same ones each time, the nearest last */
const PLACES = {};
function places(n, rx, ry, graine = 1, bordure = .9) { const k = [n, rx.toFixed(2), ry.toFixed(2), graine].join(); if (PLACES[k]) return PLACES[k]; const L = []; for (let i = 0; i < n; i++) { let m = null, md = -1; for (let j = 0; j < 14; j++) { const a = alea(i * 31 + j, graine) * Math.PI * 2, r = Math.sqrt(alea(i * 17 + j, graine + 5)) * bordure, p = [Math.cos(a) * rx * r, Math.sin(a) * ry * r]; let d = 9; for (const q of L) d = Math.min(d, Math.hypot(p[0] - q[0], (p[1] - q[1]) * rx / ry)); if (d > md) { md = d; m = p; } } L.push(m); } return PLACES[k] = L.map((p, i) => ({ x: p[0], y: p[1], i })); }
/* a crowd: only the first n places are taken; each animal comes in and goes out gently (n may be a fraction) */
function foule(P, n, noms, x, y, w, t, o = {}) { const L = P.filter(p => p.i < Math.ceil(n)).sort((a, b) => b.y - a.y); for (const p of L) { const k = dx_(Math.min(1, n - p.i)), a = o.prof ?? .16, z = 1 - a * p.y / (o.ry || 2); bete(noms[p.i % noms.length], x + p.x, y + p.y, w * z * (.5 + .5 * k), { al: k * (o.al ?? 1), flip: alea(p.i, 9) > .5, sy: souffle(t, p.i), lo: o.lo }); } }

/* ---- graphs. q = { x, y: lower left corner; w, h; x0, x1, y0, y1; tx, ty: ticks; lx, ly: names of the axes; fx, fy: how a tick is written } ---- */
const CHIF = v => LG === 'en' ? v.toLocaleString('en-CA') : v.toLocaleString('fr-CA');
function graphe(q, al = 1) {
  const G = { ...q, x0: q.x0 || 0, y0: q.y0 || 0, al, X: v => q.x + (v - (q.x0 || 0)) / (q.x1 - (q.x0 || 0)) * q.w, Y: v => q.y + (v - (q.y0 || 0)) / (q.y1 - (q.y0 || 0)) * q.h }; if (al < .02) return G; const g = D.g, u = D.u; g.save(); g.globalAlpha = al;
  if (q.fond !== 0) feuille(q.x + q.w / 2 - .28, q.y + q.h / 2 - .1, q.w + 1.7 + (q.mg || 0) * 2, q.h + 1.85 + (q.mh || 0), al);
  g.globalAlpha = al; g.lineWidth = Math.max(1, .02 * u); g.strokeStyle = 'rgba(27,22,51,.10)'; for (const v of q.ty || []) { if (v === G.y0) continue; g.beginPath(); g.moveTo(D.X(q.x), D.Y(G.Y(v))); g.lineTo(D.X(q.x + q.w), D.Y(G.Y(v))); g.stroke(); }
  g.strokeStyle = ENCRE; g.lineWidth = Math.max(1.4, .045 * u); g.beginPath(); g.moveTo(D.X(q.x), D.Y(q.y + q.h)); g.lineTo(D.X(q.x), D.Y(q.y)); g.lineTo(D.X(q.x + q.w), D.Y(q.y)); g.stroke(); g.restore();
  const s = q.t || .3; for (const v of q.tx || []) mot((q.fx || CHIF)(v), G.X(v), q.y - .3, { t: s, al, w: 500, c: GRIS, min: 10.5 }); for (const v of q.ty || []) mot((q.fy || CHIF)(v), q.x - .13, G.Y(v), { t: s, al, w: 500, c: GRIS, a: 'right', min: 10.5 });
  if (q.lx) mot(q.lx, q.x + q.w, q.y - (q.tx ? .72 : .35), { t: s * 1.12, al, a: 'right', min: 11 }); if (q.ly) mot(q.ly, q.x - .1, q.y + q.h + .38, { t: s * 1.12, al, a: 'left', min: 11 }); return G;
}
/* the curve f(v) from a to b. f may also be a list of points [[v, w], ...] */
function courbe(G, f, a, b, c, o = {}) {
  const al = (o.al ?? 1) * G.al; if (al < .02 || b <= a) return; const g = D.g, P = []; if (Array.isArray(f)) { for (let i = 0; i < f.length; i++) { const p = f[i]; if (p[0] < a) continue; if (p[0] <= b) P.push(p); else { const r = f[i - 1]; if (r) { const k = (b - r[0]) / (p[0] - r[0]); P.push([b, mel(r[1], p[1], k)]); } break; } } } else { const n = o.n || 160; for (let i = 0; i <= n; i++) { const v = mel(a, b, i / n); P.push([v, f(v)]); } } if (P.length < 2) return P[0];
  g.save(); g.globalAlpha = al; g.beginPath(); g.rect(D.X(G.x) - 4, D.Y(G.y + G.h) - (o.libre ? 60 : 3), G.w * D.u + 12, G.h * D.u + (o.libre ? 64 : 8)); g.clip(); g.lineJoin = g.lineCap = 'round';
  const trace = () => { g.beginPath(); P.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](D.X(G.X(p[0])), D.Y(G.Y(p[1])))); };
  if (o.plein) { trace(); g.lineTo(D.X(G.X(P[P.length - 1][0])), D.Y(G.y)); g.lineTo(D.X(G.X(P[0][0])), D.Y(G.y)); g.closePath(); g.fillStyle = c; g.globalAlpha = al * o.plein; g.fill(); g.globalAlpha = al; }
  trace(); if (o.tirets) g.setLineDash([.16 * D.u, .13 * D.u]); g.strokeStyle = c; g.lineWidth = Math.max(2, (o.w || .09) * D.u); g.stroke(); g.restore(); return P[P.length - 1];
}
function point(G, v, w, c, o = {}) { const al = (o.al ?? 1) * G.al; if (al < .02) return; const g = D.g; g.save(); g.globalAlpha = al; g.beginPath(); g.arc(D.X(G.X(v)), D.Y(G.Y(w)), Math.max(3.4, (o.r || .13) * D.u), 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = Math.max(2, .07 * D.u); g.strokeStyle = c; g.stroke(); g.restore(); }
/* a level line across the graph, with its name */
function niveau(G, v, s, c, o = {}) { const al = (o.al ?? 1) * G.al; if (al < .02) return; const g = D.g; g.save(); g.globalAlpha = al; g.strokeStyle = c; g.lineWidth = Math.max(1.6, .05 * D.u); g.setLineDash([.18 * D.u, .14 * D.u]); g.beginPath(); g.moveTo(D.X(G.x), D.Y(G.Y(v))); g.lineTo(D.X(G.x + G.w * (o.k ?? 1)), D.Y(G.Y(v))); g.stroke(); g.restore(); if (s) mot(s, o.gauche ? G.x + .15 : G.x + G.w, G.Y(v) + (o.dy ?? .27), { t: o.t || .34, c, w: 700, a: o.gauche ? 'left' : 'right', al, halo: 'rgba(255,255,255,.85)' }); }
/* a bar that fills up: x, y = left and middle */
function jauge(x, y, w, h, k, c, o = {}) { const al = o.al ?? 1; if (al < .02) return; const g = D.g; g.save(); g.globalAlpha = al; g.fillStyle = o.bg || 'rgba(27,22,51,.12)'; boiteR(D.X(x), D.Y(y + h / 2), w * D.u, h * D.u, h * D.u * .25); g.fill(); g.clip(); g.fillStyle = c; g.fillRect(D.X(x), D.Y(y + h / 2), w * cl_(k) * D.u, h * D.u); g.restore(); }
/* a formula: parts [[text, colour], ...] centred on x; '/' between two parts is written with a bar: ['frac', top, bottom, colour] */
function formule(L, x, y, o = {}) { const al = o.al ?? 1; if (al < .02) return; const g = D.g, px = taillePx(o.t || .6, 14); g.save(); g.globalAlpha = al; g.textBaseline = 'middle'; const F = (w = 650, k = 1) => { g.font = `${w} ${px * k}px ${POLICE}`; }; const la = p => { if (p[0] === 'frac') { F(650, .86); return Math.max(g.measureText(p[1]).width, g.measureText(p[2]).width) + px * .3; } if (p[2] === 'sous') { F(650, .62); return g.measureText(p[0]).width; } if (p[2] === 'exp') { F(650, .66); return g.measureText(p[0]).width; } F(); return g.measureText(p[0]).width; }; let W = L.reduce((s, p) => s + la(p), 0), X = D.X(x) - (o.a === 'left' ? 0 : W / 2); const Y = D.Y(y);
  for (const p of L) { const w = la(p); if (p[0] === 'frac') { const m = X + w / 2; F(650, .86); g.textAlign = 'center'; g.fillStyle = p[3] || ENCRE; g.fillText(p[1], m, Y - px * .56); g.fillText(p[2], m, Y + px * .56); g.fillRect(X + px * .06, Y - Math.max(1, px * .035), w - px * .12, Math.max(2, px * .07)); g.textAlign = 'left'; } else { g.textAlign = 'left'; g.fillStyle = p[1] || ENCRE; const d = p[2] === 'sous' ? px * .3 : p[2] === 'exp' ? -px * .36 : 0; la(p); g.fillText(p[0], X, Y + d); } X += w; } g.restore(); }

/* ---- activities under the player: a drawing with sliders ---- */
/* f draws with the tools above on a canvas of its own */
const avec = (d, f) => { const a = D; D = d; try { f(); } finally { D = a; } };
function tableau(root, f, large = [20, 8.6], tel = [11.2, 9.6]) {
  const c = el('canvas'); c.setAttribute('role', 'img'); const q = matchMedia('(max-width:640px)'), forme_ = () => { c.style.aspectRatio = (q.matches ? tel : large).join(' / '); }; forme_(); q.addEventListener('change', forme_); root.append(c);
  const d = toile(c, ...large, d => avec(d, () => f(d)), tel); quandLangue(d.peindre); addEventListener('pret', d.peindre); return d;
}
/* sliders: [[id, ['nom', 'name'], min, max, step, value, v => text], ...]. Gives an object with the values; change() is called after each move */
function curseurs(root, L, change) {
  const V = {}, b = el('div', 'reglages'); for (const [id, nom, min, max, pas, val, f = CHIF] of L) { V[id] = val; const l = el('label', '', `<span>${deux(nom)} <output></output></span>`), i = el('input'); Object.assign(i, { type: 'range', min, max, step: pas, value: val }); const o = $('output', l), dit = () => { o.textContent = f(V[id]); i.setAttribute('aria-valuetext', f(V[id])); }; i.oninput = () => { V[id] = +i.value; dit(); change(id); }; V['_' + id] = v => { i.value = V[id] = v; dit(); }; quandLangue(dit); dit(); l.append(i); b.append(l); }
  root.append(b); return V;
}
/* a plain fish seen from the side, head to the left. c = [back, belly, stripe] */
function poisson(x, y, w, c, o = {}) { const al = o.al ?? 1; if (al < .02) return; const g = D.g, W = w * D.u, H = W * (o.h || .42), b = Math.sin(o.t || 0) * W * .05; g.save(); g.globalAlpha = al; g.translate(D.X(x), D.Y(y)); if (o.rot) g.rotate(-o.rot); if (o.flip) g.scale(-1, 1); const q = g.createLinearGradient(0, -H / 2, 0, H / 2); q.addColorStop(0, c[0]); q.addColorStop(1, c[1]); g.fillStyle = c[0]; g.beginPath(); g.moveTo(W * .28, 0); g.lineTo(W * .52, -H * .42 + b); g.quadraticCurveTo(W * .44, b * .6, W * .52, H * .42 + b); g.closePath(); g.fill(); g.beginPath(); g.moveTo(-W * .1, -H * .42); g.quadraticCurveTo(W * .08, -H * .78, W * .22, -H * .26); g.fill(); g.beginPath(); g.moveTo(0, H * .42); g.quadraticCurveTo(W * .1, H * .7, W * .16, H * .3); g.fill(); g.fillStyle = q; const corps = () => { g.beginPath(); g.moveTo(-W * .5, H * .04); g.bezierCurveTo(-W * .34, -H * .52, W * .06, -H * .62, W * .34, -H * .09); g.lineTo(W * .34, H * .09); g.bezierCurveTo(W * .06, H * .6, -W * .34, H * .5, -W * .5, H * .04); }; corps(); g.fill(); if (c[2]) { g.save(); corps(); g.clip(); g.fillStyle = c[2]; g.fillRect(-W * .24, -H, W * .07, H * 2); g.fillRect(W * .04, -H, W * .07, H * 2); g.restore(); } g.strokeStyle = 'rgba(20,30,45,.35)'; g.lineWidth = Math.max(.8, W * .008); corps(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(-W * .35, -H * .08, H * .085, 0, 7); g.fill(); g.fillStyle = '#15131f'; g.beginPath(); g.arc(-W * .355, -H * .08, H * .05, 0, 7); g.fill(); g.strokeStyle = 'rgba(20,30,45,.4)'; g.beginPath(); g.arc(-W * .36, 0, H * .32, -.9, .9); g.stroke(); g.restore(); }
/* blades of grass that move in the wind, standing on the line y */
function herbes(x, y, w, n, t, o = {}) { const al = o.al ?? 1; if (al < .02) return; const g = D.g, h = o.h || .8; g.save(); g.globalAlpha = al; g.lineCap = 'round'; for (let i = 0; i < n; i++) { const a = x + (i + alea(i, 21)) / n * w - w / 2, l = h * (.5 + .6 * alea(i, 22)), p = (alea(i, 23) - .5) * .5 * l + .09 * Math.sin(t * 1.5 + a * .9 + alea(i, 24)), b = y + (o.prof || 0) * (alea(i, 25) - .5); g.strokeStyle = ['#5f9440', '#79ab4e', '#4c7f35', '#92bd63'][i % 4]; g.lineWidth = Math.max(1, .055 * D.u); g.beginPath(); g.moveTo(D.X(a), D.Y(b)); g.quadraticCurveTo(D.X(a + p * .2), D.Y(b + l * .6), D.X(a + p), D.Y(b + l)); g.stroke(); } g.restore(); }
/* a plain person, h units tall, feet at y */
function humain(x, y, h, c, o = {}) { const al = o.al ?? 1; if (al < .02 || h < .02) return; const s = calque('humain' + c, h * .5 * D.u, h * D.u, (g, w, H) => { const X = w / 2, Y = H; g.fillStyle = c; g.strokeStyle = c; g.lineCap = 'round'; g.beginPath(); g.arc(X, Y - H * .885, H * .115, 0, 7); g.fill(); g.beginPath(); g.roundRect ? g.roundRect(X - H * .17, Y - H * .745, H * .34, H * .4, H * .12) : g.rect(X - H * .17, Y - H * .745, H * .34, H * .4); g.fill(); g.lineWidth = H * .125; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(X + s * H * .075, Y - H * .4); g.lineTo(X + s * H * .085, Y - H * .065); g.stroke(); } g.lineWidth = H * .085; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(X + s * H * .165, Y - H * .66); g.lineTo(X + s * H * .2, Y - H * .4); g.stroke(); } }), g = D.g; g.save(); g.globalAlpha = al; g.drawImage(s, D.X(x) - h * .25 * D.u, D.Y(y) - h * D.u, h * .5 * D.u, h * D.u); g.restore(); }
/* the Sun */
function soleil(x, y, r, t, al = 1) { if (al < .02) return; const g = D.g, X = D.X(x), Y = D.Y(y), R = r * D.u; g.save(); g.globalAlpha = al; const q = g.createRadialGradient(X, Y, R * .6, X, Y, R * 1.9); q.addColorStop(0, 'rgba(255,196,46,.55)'); q.addColorStop(1, 'rgba(255,196,46,0)'); g.fillStyle = q; g.beginPath(); g.arc(X, Y, R * 1.9, 0, 7); g.fill(); g.strokeStyle = '#f5b21d'; g.lineWidth = R * .13; g.lineCap = 'round'; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + t * .08; g.beginPath(); g.moveTo(X + Math.cos(a) * R * 1.25, Y + Math.sin(a) * R * 1.25); g.lineTo(X + Math.cos(a) * R * 1.5, Y + Math.sin(a) * R * 1.5); g.stroke(); } const p = g.createRadialGradient(X - R * .3, Y - R * .3, R * .1, X, Y, R); p.addColorStop(0, '#fff0a8'); p.addColorStop(1, '#f7b51f'); g.fillStyle = p; g.beginPath(); g.arc(X, Y, R, 0, 7); g.fill(); g.restore(); }
/* n dots, col per row, filled from the bottom: one dot = one unit. (x, y) = middle of the bottom edge. Returns [width, height] */
function grille(x, y, n, col, pas, c, k = 1, al = 1) { const ran = Math.ceil(n / col), W = col * pas, H = ran * pas; if (al < .02 || k <= 0) return [W, H]; const s = calque(`pts${n}|${col}|${c}`, W * D.u, H * D.u, (g, w, h) => { const p = w / col, r = p * .72; g.fillStyle = c; for (let i = 0; i < n; i++) g.fillRect((i % col) * p + p * .14, h - (Math.floor(i / col) + 1) * p + p * .14, r, r); }), g = D.g, e = cl_(k) * H; g.save(); g.globalAlpha = al; g.beginPath(); g.rect(D.X(x - W / 2) - 1, D.Y(y + e), W * D.u + 2, e * D.u + 1); g.clip(); g.drawImage(s, D.X(x - W / 2), D.Y(y + H), W * D.u, H * D.u); g.restore(); return [W, H]; }
/* a wide band that follows a list of points with round corners; k = share drawn */
function ruban(P, w, c, k = 1, al = 1, r = 1) { if (al < .02 || k <= 0) return; const g = D.g; g.save(); g.globalAlpha = al; g.strokeStyle = c; g.lineWidth = w * D.u; g.lineJoin = 'round'; let L = 0; for (let i = 1; i < P.length; i++) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L *= D.u; if (k < 1) g.setLineDash([L * k, L * 2]); g.beginPath(); g.moveTo(D.X(P[0][0]), D.Y(P[0][1])); for (let i = 1; i < P.length - 1; i++) g.arcTo(D.X(P[i][0]), D.Y(P[i][1]), D.X(P[i + 1][0]), D.Y(P[i + 1][1]), r * D.u); const e = P[P.length - 1]; g.lineTo(D.X(e[0]), D.Y(e[1])); g.stroke(); g.restore(); }
