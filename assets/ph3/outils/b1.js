/* Drawings shared by the lessons position, vecteurs, vitesse and positiontemps: object B1. Loaded after decor.js (outils: 'b1' in lecon.js).
   Buildings are in metres, like those of Dc: z = units of the picture for one metre, (x, y) = the middle of the foot. */
const _b = (fr, en) => LG === 'en' ? en : fr;
const B1 = {
  /* ================= buildings of a street ================= */
  /* a two-storey school, 9 m high, with its clock and its flag. o.n = windows on each side of the door (4: 24 m wide, 2: 16 m, 1: 12 m). o.t = time: the flag moves; o.drapeau = 0: no flag */
  ecole(x, y, z, o = {}) {
    const n = o.n || 4, W = 3.75 + 2.05 * n; Dc.plume(x, y, z, o, (g, p) => {
      p(`M${-W} 0 H${W} V7 H${-W} Z`, ['#dc9069', '#bd6f4b', 7, 0]); p(`M${-W - .25} 6.75 H${W + .25} V7.45 H${-W - .25} Z`, '#f3e8d8'); p(`M${-W} 3.35 H${W} V3.62 H${-W} Z`, '#f0dcc6'); p(`M${-W} 0 H${W} V.45 H${-W} Z`, '#8d5a48');
      for (const s of [-1, 1]) for (let i = 0; i < n; i++) for (const b of [1.05, 4.2]) { const a = s * (4.35 + i * 2.05) - .72; p(`M${a - .1} ${b - .1} h1.64 v1.9 h-1.64 Z`, '#f7f0e6'); p(`M${a} ${b} h1.44 v1.7 h-1.44 Z`, ['#a9cdea', '#6f97bd', b + 1.7, b]); p(`M${a + .72} ${b} v1.7 M${a} ${b + .95} h1.44`, null, '#f7f0e6', .09); }
      p('M-3.1 0 H3.1 V8.5 H-3.1 Z', ['#f0d2ad', '#d5a97e', 8.5, 0]); p('M-3.4 8.3 H3.4 V8.95 H-3.4 Z', '#fbf4e9');
      p('M-1.75 .3 H1.75 V3.5 H-1.75 Z', '#f7f0e6'); p('M-1.55 .3 H-.06 V3.3 H-1.55 Z M.06 .3 H1.55 V3.3 H.06 Z', ['#3f77b5', '#2b4f86', 3.3, .3]); p('M-1.3 1.5 H-.32 V3 H-1.3 Z M.32 1.5 H1.3 V3 H.32 Z', '#bfe0f5'); p('M-2.5 0 H2.5 V.32 H-2.5 Z', '#c9ced9'); p('M-2.2 3.72 H2.2 V4.05 H-2.2 Z', '#b5493a');
      g.fillStyle = '#8d5a48'; g.beginPath(); g.arc(0, 6.35, 1.18, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(0, 6.35, 1, 0, 7); g.fill(); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; p(`M${Math.sin(a) * .88} ${6.35 + Math.cos(a) * .88} L${Math.sin(a) * .74} ${6.35 + Math.cos(a) * .74}`, null, '#59607a', .07); } p('M0 6.35 L-.42 6.72 M0 6.35 L.04 7.05', null, '#1b1633', .12);
      if (o.drapeau === 0) return;
      const u = q => .12 * Math.sin((o.t || 0) * 3 - q * 2.4) * Math.min(1, q); g.translate(8.6 - W + .9, 0); p('M-8.6 7.4 V12.3', null, '#8a93a8', .16); const F = (a, b, c) => { let d = ''; for (let i = 0; i <= 8; i++) { const q = a + (b - a) * i / 8; d += `${i ? 'L' : 'M'}${-8.5 + q} ${12.1 + u(q)} `; } for (let i = 8; i >= 0; i--) { const q = a + (b - a) * i / 8; d += `L${-8.5 + q} ${10.3 + u(q)} `; } p(new Path2D(d + 'Z'), c); }; F(0, 1.5, '#12884f'); F(1.5, 3, '#ffffff');
      g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(-7.75, 11.2 + u(.75), .16, .48, 0, 0, 7); g.fill(); for (const s of [-1, 1]) { g.beginPath(); g.ellipse(-7.75 + s * .27, 11.2 + u(.75), .1, .34, s * .5, 0, 7); g.fill(); } g.fillStyle = '#12884f'; for (const a of [90, 210, 330]) { g.beginPath(); g.ellipse(-6.25 + Math.cos(a * Math.PI / 180) * .26, 11.2 + u(2.25) + Math.sin(a * Math.PI / 180) * .26, .32, .16, a * Math.PI / 180, 0, 7); g.fill(); }
    });
  },
  /* a corner store, 11 m wide, 5.6 m high, with its striped awning. o.nom = the word on its sign */
  magasin(x, y, z, o = {}) {
    Dc.plume(x, y, z, o, (g, p) => {
      p('M-5.5 0 H5.5 V5.2 H-5.5 Z', ['#f6e3bd', '#e0c08c', 5.2, 0]); p('M-5.75 5 H5.75 V5.6 H-5.75 Z', '#8d5a48'); p('M-5.2 3.95 H5.2 V4.9 H-5.2 Z', '#0a6d5a'); p('M-5.5 0 H5.5 V.55 H-5.5 Z', '#8d5a48');
      p('M-4.9 .75 H1.1 V3.2 H-4.9 Z', '#ffffff'); p('M-4.75 .9 H.95 V3.05 H-4.75 Z', ['#cfe6f7', '#8fb6d6', 3.05, .9]); for (const [h, C] of [[.95, ['#e23b2e', '#ffb81c', '#12884f', '#e86400', '#7a4fd6']], [1.75, ['#1f7fe0', '#ffd83a', '#e23b2e', '#0a7d8c', '#e86400']]]) { p(`M-4.75 ${h} H.95 v-.09 H-4.75 Z`, '#8a6a4a'); for (let i = 0; i < 11; i++) p(`M${-4.6 + i * .5} ${h} h.36 v${.34 + .22 * hasard(i + h * 7)} h-.36 Z`, C[i % 5]); } p('M-1.9 .9 V3.05', null, '#ffffff', .13);
      p('M1.95 0 H4.35 V3.3 H1.95 Z', '#ffffff'); p('M2.12 0 H4.18 V3.12 H2.12 Z', ['#3f77b5', '#2b4f86', 3.1, 0]); p('M2.4 .9 H3.9 V2.85 H2.4 Z', '#cfe6f7'); p('M3.98 1.2 v.55', null, '#ffd35c', .1);
      for (let i = 0; i < 10; i++) { const a = -5.2 + i * .66; p(`M${a} 3.95 h.66 l-.06 -.95 a.33 .3 0 0 1 -.62 0 Z`, i % 2 ? '#ffffff' : '#d8322a'); } p('M-5.2 3.0 H1.4', null, 'rgba(27,22,51,.10)', .06);
      for (const [a, c] of [[-4.5, '#e86400'], [-2.9, '#5fae4e']]) { for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? c : clair(c, .18); g.beginPath(); g.arc(a + .16 + i * .26, .68, .17, 0, 7); g.fill(); } p(`M${a} 0 h1.36 v.6 h-1.36 Z`, '#b98348', '#8a5a30', .05); }
    });
    if (o.nom) { const s = o.sens || 1; D.big(o.nom, x, y + 4.42 * z, .74 * z, o.al ?? 1, { c: '#fff7e2', w: 750, note: false }); }
  },
  /* a park: swings, a slide and a tree, 10 m wide. o.t = time: one swing moves; o.glisse = 0: no slide */
  parc(x, y, z, o = {}) {
    if (o.arbre !== 0) Dc.arbre(x - 3.6 * z, y, z, { h: 7.4, al: o.al });
    Dc.plume(x, y, z, o, (g, p) => {
      p('M-2.6 0 L-1.9 2.9 L-1.2 0 M2.0 0 L2.7 2.9 L3.4 0 M-1.9 2.9 H2.7', null, '#d8322a', .17); const a = .5 * Math.sin((o.t || 0) * 2.2); for (const [X, b] of [[-.75, a], [1.25, 0]]) { const s = Math.sin(b) * 2.2, c = Math.cos(b) * 2.2; for (const d of [-.24, .24]) p(new Path2D(`M${X + d} 2.9 L${X + d + s} ${2.9 - c}`), null, '#6b7386', .05); p(new Path2D(`M${X - .36 + s} ${2.9 - c} h.72`), null, '#2b2f3f', .13); }
      if (o.glisse === 0) return; p('M4.4 0 V2.5 M5.1 0 V2.5 M4.4 .5 H5.1 M4.4 1 H5.1 M4.4 1.5 H5.1 M4.4 2 H5.1', null, '#8a93a8', .1); p('M4.4 2.5 H5.2 C6 2.4 6.5 .6 7.9 .45', null, '#ffb81c', .32); p('M4.35 2.5 V3.2 H5.1 V2.6', null, '#1f55e0', .11);
    });
  },
  /* a bus stop: a post with its sign */
  arret(x, y, z, o = {}) { Dc.plume(x, y, z, o, (g, p) => { p('M0 0 V2.9', null, '#8a93a8', .10); p('M-.42 2.15 H.42 V3.05 H-.42 Z', '#1f55e0', '#ffffff', .05); p('M-.26 2.42 h.52 v.36 h-.52 Z', '#ffffff'); p('M-.2 2.55 h.4 v.17 h-.4 Z', '#1f55e0'); g.fillStyle = '#ffffff'; for (const s of [-.14, .14]) { g.beginPath(); g.arc(s, 2.38, .055, 0, 7); g.fill(); } }); },

  /* a thermometer: (x, y) = the middle of its bulb, h = its height, T between o.min and o.max */
  thermometre(x, y, h, T, o = {}) { const a = o.min ?? -30, b = o.max ?? 40, q = .22 + .66 * cl((T - a) / (b - a)); Dc.plume(x, y, h, o, (g, p) => { p('M-.10 .02 V.92 A.10 .10 0 0 0 .10 .92 V.02 Z', '#ffffff', '#8a93a8', .025); g.fillStyle = '#ffffff'; g.strokeStyle = '#8a93a8'; g.lineWidth = .025; g.beginPath(); g.arc(0, 0, .15, 0, 7); g.fill(); g.stroke(); p('M-.0875 .05 V.2 H.0875 V.05 Z', '#ffffff'); g.fillStyle = '#e23b2e'; g.beginPath(); g.arc(0, 0, .105, 0, 7); g.fill(); p(`M-.045 0 V${q} H.045 V0 Z`, '#e23b2e'); for (let i = 0; i <= 14; i++) p(`M.10 ${.22 + .66 * i / 14} h${i % 2 ? -.035 : -.06}`, null, '#59607a', .012); g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.arc(-.04, .04, .03, 0, 7); g.fill(); }); },
  /* someone running or walking seen from above: (x, y) = the middle, z = units for one metre, rot = where the person goes (radians), o.p = phase of the steps, o.qui = a look of Dc.GENS */
  dessus(x, y, z, rot = 0, o = {}) { const G = { ...Dc.GENS[(o.qui || 0) % 8], ...o }, s = Math.sin((o.p || 0) * 6.2832); Dc.ombre(x + .04 * z, y - .10 * z, .75 * z, o.al ?? 1); Dc.plume(x, y, z, { ...o, rot }, (g, p) => { for (const k of [-1, 1]) { g.fillStyle = sombre(G.bas, .1); g.beginPath(); g.ellipse(k * s * .26, k * .10, .16, .075, 0, 0, 7); g.fill(); g.fillStyle = G.pied; g.beginPath(); g.ellipse(k * s * .26 + .10, k * .10, .10, .055, 0, 0, 7); g.fill(); g.strokeStyle = G.peau; g.lineWidth = .085; g.beginPath(); g.moveTo(0, -k * .24); g.lineTo(-.02 + k * s * -.02, -k * .30); g.lineTo(.04 + k * s * .24, -k * .25); g.stroke(); } g.fillStyle = G.haut; g.beginPath(); g.ellipse(0, 0, .135, .29, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.ellipse(-.03, .08, .07, .17, 0, 0, 7); g.fill(); g.fillStyle = G.cheveux; g.beginPath(); g.ellipse(.02, 0, .125, .115, 0, 0, 7); g.fill(); g.fillStyle = G.peau; g.beginPath(); g.ellipse(.12, 0, .035, .05, 0, 0, 7); g.fill(); if (G.coiffure === 'long') { g.fillStyle = G.cheveux; g.beginPath(); g.ellipse(-.12, 0, .12, .07, 0, 0, 7); g.fill(); } }); },

  /* ================= the running track =================
     a standard 400 m track seen from above: straights of 84.39 m, bends measured at 36.80 m. z = units for one metre */
  PISTE: { L: 84.39, R: 36.8, tour: 2 * 84.39 + 2 * Math.PI * 36.8 },
  /* the place at the distance s (metres) after the finish line, counterclockwise: [x, y, direction] in metres from the middle of the field */
  surPiste(s) { const { L, R, tour } = this.PISTE, b = Math.PI * R; s = mod(s, tour); if (s < b) { const a = s / R - Math.PI / 2; return [L / 2 + R * Math.cos(a), R * Math.sin(a), a + Math.PI / 2]; } s -= b; if (s < L) return [L / 2 - s, R, Math.PI]; s -= L; if (s < b) { const a = s / R + Math.PI / 2; return [-L / 2 + R * Math.cos(a), R * Math.sin(a), a + Math.PI / 2]; } s -= b; return [-L / 2 + s, -R, 0]; },
  piste(x, y, z, al = 1) {
    const { L } = this.PISTE, st = r => `M${-L / 2} ${-r} H${L / 2} A${r} ${r} 0 0 1 ${L / 2} ${r} H${-L / 2} A${r} ${r} 0 0 1 ${-L / 2} ${-r} Z`, w = .045 / z; Dc.plume(x, y, z, { al }, (g, p) => {
      p(st(48.6), '#8f8f9c'); p(st(47.4), ['#d2694d', '#b9503a', 46, -46]); for (let i = 1; i < 8; i++) p(st(36.5 + 1.22 * i * 1.1), null, 'rgba(255,255,255,.55)', w * .55); p(st(47.2), null, '#ffffff', w * .8); p(st(36.4), ['#8fcb6b', '#6fb257', 36, -36], '#ffffff', w);
      g.save(); g.clip(new Path2D(st(36.0))); for (let i = -10; i < 10; i += 2) p(`M${i * 8} -40 h8 v80 h-8 Z`, 'rgba(255,255,255,.10)'); g.restore(); p('M-49 -31 H49 V31 H-49 Z M0 -31 V31 M-49 -16 h13 v32 h-13 M49 -16 h-13 v32 h13', null, 'rgba(255,255,255,.75)', w * .7); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = w * .7; g.beginPath(); g.arc(0, 0, 9.15, 0, 7); g.stroke();
      for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) p(`M${L / 2 - 1.2 + j * 1.2} ${-36.6 - i * 1.2} h1.2 v-1.2 h-1.2 Z`, (i + j) % 2 ? '#ffffff' : '#2b2f3f');
    });
  },

  /* ================= a street that is also a line of positions =================
     const R = B1.rue({ x: where home stands, e: units for 100 m, y: foot of the buildings, z: units for one metre (buildings), org: position of the zero of the ruler in metres from home (it slides), h1: height of the sidewalk, hb: height of the ruler,
       vu: { maison: 1, ecole: 1, magasin: 1, parc: 1 } opacity of each place, axe: opacity of the ruler, nb: { parc: 1, maison: 1, ... } opacity of each large number, tous: 100 = small numbers every 100 m on the ruler, drapeau: 0, nuages: 0, nuit: 1, t });
     gives { X(p) = place of a position, pied = height of the feet of a walker (and of the first lane of B1.fil), fleche = height of an arrow, axe = height of the numbers, haut and bas = the edges of the ruler, trottoir = top of the sidewalk }. LIEUX = the positions, in metres from home, east positive */
  LIEUX: { parc: -200, maison: 0, magasin: 300, ecole: 800 },
  rue(o) {
    const v = D.v, b = D.bords, e = o.e, X = p => o.x + p / 100 * e, y = o.y, t = o.t || 0, V = o.vu || {}, N = o.nb || {}, A = o.axe ?? 1, z = o.z || (v ? .21 : .33), P = this.LIEUX, hb = o.hb ?? (v ? 1.15 : 1.0), h1 = o.h1 ?? (v ? 1.95 : 1.75), org = o.org || 0;
    Dc.ciel(o.ciel || 'jour', 1, { y: y - .3 }); if (o.nuages !== 0) { Dc.nuage(mod(b.l * .55 + t * .05 - b.l + 2, b.r - b.l + 4) + b.l - 2, y + (v ? 5.2 : 4.0), v ? 1.9 : 2.6, .8); Dc.nuage(mod(b.r * .35 + t * .035 - b.l + 2, b.r - b.l + 4) + b.l - 2, y + (v ? 3.6 : 3.5), v ? 1.4 : 1.9, .7); }
    Dc.collines(y - .05, v ? 1.0 : 1.2, 1, { dx: 40 }); Dc.sol(y, 'herbe', 1, { h: .5 }); if (o.fond) o.fond(X, y);
    const q = n => V[n] ?? 1; if (q('parc') > 0) this.parc(X(P.parc) - (v ? .2 : 1.5) * z, y - .06, z * (v ? 1 : .88), { al: q('parc'), t, glisse: v ? 0 : 1 }); if (q('maison') > 0) Dc.maison(X(P.maison), y - .06, z * (v ? 1.02 : 1.04), { al: q('maison'), nuit: o.nuit }); if (q('magasin') > 0) this.magasin(X(P.magasin), y - .06, z, { al: q('magasin'), nom: _b('Épicerie', 'Grocery') }); if (q('ecole') > 0) this.ecole(X(P.ecole), y - .06, z, { al: q('ecole'), n: v ? 1 : 2, t, drapeau: o.drapeau });
    const s = y - .14, c = s - h1, bas = c - hb, fin = b.b - .2, plein = (y0, y1, f, al = 1) => D.ligne([[b.l - .2, y0], [b.r + .2, y0], [b.r + .2, y1], [b.l - .2, y1]], f, 0, al, { ferme: 1, plein: f });
    plein(s, c, '#d3d8e2'); D.ligne([[b.l - .2, s - .03], [b.r + .2, s - .03]], '#eef1f6', .07, 1); for (let i = Math.floor((b.l - o.x) / 1.6); o.x + i * 1.6 < b.r + .2; i++) { const a = o.x + i * 1.6; D.ligne([[a, s - .06], [a - .22, c]], '#bcc3d1', .03, 1); }
    plein(c, fin, o.bas || '#5d6275'); if (!o.bas) { const Y = (L(c, bas, A) + b.b) / 2; if (bas - b.b > .4) for (let i = Math.floor(b.l / 2.2); i * 2.2 < b.r; i++) D.ligne([[i * 2.2, Y], [i * 2.2 + 1.1, Y]], '#ffe9a8', .085, 1); }
    const F = []; for (const n in P) if (Math.abs(P[n] - org) > 1) F.push([P[n] - org, N[n] ?? 1]); this.mire(X(org), c, e, hb, { al: A, tous: o.tous, size: o.size, petit: o.petit, forts: o.forts || F, zero: N.zero ?? N.maison ?? 1 });
    return { X, pied: s - .62, fleche: c + (v ? .42 : .36), axe: c - hb * .62, haut: c, bas, trottoir: s };
  },
  /* the ruler of the street: x = where its zero is, y = its upper edge, e = units for 100 m, h = its height. It runs from edge to edge. o.tous = 100: a small number every 100 m; o.forts = [[position, opacity], ...] the numbers written large, with their unit; o.zero = opacity of the golden zero */
  mire(x, y, e, h, o = {}) {
    const al = o.al ?? 1, b = D.bords, v = D.v, l = b.l - .2, r = b.r + .2, m = y - h * .62, s = o.size || (v ? .44 : .5), F = o.forts || [], g = D.g; if (al < .01) return;
    D.groupe(al, () => {
      D.ligne([[l, y - h - .05], [r, y - h - .05]], 'rgba(27,22,51,.30)', .13, 1); const q = g.createLinearGradient(0, D.Y(y), 0, D.Y(y - h)); q.addColorStop(0, '#fffdf6'); q.addColorStop(1, '#f4e6c4'); g.fillStyle = q; g.fillRect(D.X(l), D.Y(y), (r - l) * D.u, h * D.u); D.ligne([[l, y], [r, y]], '#8a6a2c', .05, 1); D.ligne([[l, y - h], [r, y - h]], '#c9a96a', .045, 1);
      const p = o.sub || (v ? 50 : 20); for (let i = Math.ceil((l - x) / e * 100 / p); x + i * p / 100 * e < r; i++) { const c = (i * p) % 100 === 0, X = x + i * p / 100 * e; D.ligne([[X, y], [X, y - h * (c ? .26 : .14)]], INK, c ? .055 : .032, c ? 1 : .55); }
      const petit = o.petit || s * .72, ecrit = w => (w > 0 ? '+' : '') + Dc.nb(w), W = (q, z, p) => D.width(q, Math.max(D.min || 0, z * D.u), p) / D.u;
      /* a small number leaves its place to a large one; one in two goes when they would touch; none is cut by the edge of the picture */
      if (o.tous) for (let i = Math.ceil((l - x) / e * 100 / o.tous); x + i * o.tous / 100 * e < r; i++) { const w = i * o.tous, X = x + w / 100 * e; if (!w) continue; const large = W(ecrit(w), petit, 650); let a = .8 * (i % 2 ? seg(o.tous / 100 * e - W('+1 000', petit, 650), .02, .14) : 1) * cl((Math.min(X - b.l, b.r - X) - large / 2 - .04) / .2); for (const [f, k] of F) if (Math.abs(f - w) / 100 * e < (large + W(ecrit(Math.round(f)) + ' m', s, 750)) / 2 + .2) a *= 1 - k; D.big(ecrit(w), X, m, petit, a, { c: '#766a50', w: 650, note: false }); }
      for (const [w, k] of F) D.big(ecrit(Math.round(w)) + ' m', x + w / 100 * e, m, s, k, { w: 750, note: false });
      const k = o.zero ?? 1; if (k > .01) { D.plaque(x, m, s * 1.7, h * .60, GOLD, k, .15); D.big('0', x, m, s * 1.06, k, { w: 750, note: false }); }
    });
  },
  /* a path that folds back each time the walker turns around: P = start, turns, and last where the walker is. X = the function X of the street, y = height of the first lane, d = the space between two lanes, o.max = number of the last lane. Small marks show which way it goes. o.lueur = 0 to 1: a light that runs along it. Gives the height of the last lane */
  fil(P, X, y, d = .34, al = 1, o = {}) {
    const Q = [[X(P[0]), y]], S = []; let sens = 0, n = 0; for (let i = 1; i < P.length; i++) { const s = Math.sign(P[i] - P[i - 1]), x = X(P[i - 1]); if (!s) continue; if (sens && s !== sens) { const y0 = y - n * d; n = Math.min(n + 1, o.max ?? 5); const y1 = y - n * d, r = (y0 - y1) / 2; for (let k = 1; k < 8; k++) Q.push([x + sens * r * Math.sin(k * Math.PI / 8), (y0 + y1) / 2 + r * Math.cos(k * Math.PI / 8)]); Q.push([x, y1]); } sens = s; S.push([x, X(P[i]), y - n * d, s]); Q.push([X(P[i]), y - n * d]); }
    if (al > .01) D.groupe(al, () => { const w = o.w || .22; D.ligne(Q, '#7a4e00', w, 1); D.ligne(Q, '#ffb81c', w * .62, 1); for (const [a, b, Y, s] of S) for (let q = .5; q < Math.abs(b - a) - .3; q += .9) { const x = a + s * q; D.ligne([[x - s * w * .26, Y + w * .25], [x + s * w * .16, Y], [x - s * w * .26, Y - w * .25]], '#7a4e00', w * .2, 1); } D.ball_(Q[0], w * .72, '#7a4e00', 1); D.ball_(Q[0], w * .34, '#fff', 1);
      if (o.lueur > 0 && o.lueur < 1) { const l = [0]; for (let i = 1; i < Q.length; i++) l.push(l[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1])); const f = o.lueur * l[l.length - 1]; let i = 1; while (i < l.length - 1 && l[i] < f) i++; const p = mix(Q[i - 1], Q[i], (f - l[i - 1]) / (l[i] - l[i - 1] || 1)); D.pic('halo', p[0], p[1], 1.5, 1); D.ball_(p, w * .8, '#fff', 1); } }); return y - n * d;
  },
  /* a displacement on the street written the usual way: +300 → 300 m [E] */
  sens(v, u = 'm', d = 0) { return Math.abs(v) < 1e-9 ? '0 ' + u : Dc.q(Math.abs(v), d, u) + ' [' + (v > 0 ? 'E' : _b('O', 'W')) + ']'; },

  /* ================= the same street seen from above =================
     (x, y) = the door of the house on the main street, e = units for 100 m (streets and roofs follow). East is to the right, north at the top; the park, the store and the school are at the positions of LIEUX. It fills the picture. o.lieux = 0: no park, store and school */
  plan(x, y, e, o = {}) {
    const al = o.al ?? 1, k = e / 1.1, b = D.bords, l = (b.l - x) / k - .4, r = (b.r - x) / k + .4, h = (b.h - y) / k + .4, d = (b.b - y) / k - .4; if (al < .01) return;
    D.groupe(al, () => D.monde(x, y, k, () => {
      const V = [-12.3, -8.2, -4.1, 1.55, 5.6, 11.6, 15.6], H = [-4.95, -2.45, 2.7, 5.2], R = (a, c, w, q, f, z = .05) => D.plaque(a, c, w, q, f, 1, z), T = ['#dcb3a3', '#d3c2ab', '#bfc7d3', '#dfd0b0', '#cfb6ae'], arbre = (a, c, q) => { D.ball_([a + q * .2, c - q * .25], q, 'rgba(40,70,40,.18)', 1); D.ball_([a, c], q, '#8fc27c', 1); D.ball_([a - q * .25, c + q * .25], q * .6, '#a8d596', 1); };
      D.ligne([[l, d], [r, d], [r, h], [l, h]], '#dbe9c8', 0, 1, { ferme: 1, plein: '#dbe9c8' }); for (const [c, w] of [['#c3cad6', .44], ['#ffffff', .33]]) { for (const a of V) D.ligne([[a, d], [a, h]], c, w, 1); for (const a of H) D.ligne([[l, a], [r, a]], c, w, 1); } D.ligne([[l, 0], [r, 0]], '#b3bbc9', .68, 1); D.ligne([[l, 0], [r, 0]], '#ffffff', .55, 1);
      const pris = o.lieux === 0 ? [[-.9, .9]] : [[-3.75, .9], [2.1, 4.5], [6.9, 10.7]], libre = (a, c) => V.every(q => Math.abs(q - a) > .5) && !(c > 0 && c < 2 && pris.some(([p, q]) => a > p - .25 && a < q + .25));
      [...H, 0].forEach((q, j) => { for (const s of [-1, 1]) for (let i = Math.ceil(l / .86); i * .86 < r; i++) { const n = 900 + i * 7 + j * 131 + (s > 0 ? 63 : 0), a = i * .86 + .14 * (hasard(n) - .5), c = q + s * (q ? .64 : .82); if (c > h || c < d || !libre(a, c)) continue; if (hasard(n + 11) < .2) arbre(a, c, .2 + .06 * hasard(n + 2)); else { const f = T[Math.floor(hasard(n + 5) * 5)]; R(a + .04, c - .05, .52, .38, 'rgba(40,50,60,.14)'); R(a, c, .52, .38, f); R(a, c + .095, .52, .19, clair(f, .3)); } if (hasard(n + 17) < .55 && libre(a + .3, c + s * .5)) arbre(a + .3, c + s * .5, .13 + .05 * hasard(n + 3)); } });
      R(.05, .92, 1.3, .95, 'rgba(40,50,60,.2)'); R(0, .5, .2, .5, '#efe6d3', .02); R(0, .98, 1.3, .92, '#b5493a'); R(0, 1.21, 1.3, .46, '#d0644f'); R(.38, 1.28, .17, .17, '#7a4a3a', .02);
      if (o.lieux !== 0) {
        R(-2.32, 1.36, 2.75, 1.85, '#b3dd97', .22); D.ligne(D.lisse([[-3.3, 1.5], [-2.9, 1.95], [-2.2, 1.9], [-2.0, 1.45], [-2.5, 1.2], [-3.1, 1.15]], 6, true), '#7fbbe6', .03, 1, { ferme: 1, plein: '#9ccdf0' }); D.ligne(D.lisse([[-1.0, .5], [-1.6, 1.0], [-1.55, 1.7], [-1.1, 2.2]], 8), '#efe3c6', .14, 1); for (const [a, c, q] of [[-3.4, .75, .26], [-2.75, .72, .21], [-2.1, .72, .24], [-1.2, 1.35, .22], [-3.35, 2.02, .2], [-1.75, 2.05, .2]]) arbre(a, c, q);
        R(3.35, .9, 1.9, 1.05, 'rgba(40,50,60,.2)'); R(3.3, .97, 1.9, 1.05, '#d3b07a'); R(3.3, .97, 1.7, .86, '#ecd6ac'); for (let i = 0; i < 9; i++) R(2.42 + i * .22, .40, .22, .2, i % 2 ? '#ffffff' : '#d8322a', 0); R(3.75, 1.15, .36, .3, '#b9c0cc'); R(2.95, 1.2, .26, .26, '#c9ced9');
        R(8.86, 1.13, 3.6, 1.5, 'rgba(40,50,60,.2)'); R(8.8, 1.2, 3.6, 1.45, '#c97a56'); R(8.8, 1.2, 3.36, 1.21, '#de9b76'); R(8.8, 1.17, 1.25, 1.66, '#e6c49a'); R(8.8, 1.17, 1.05, 1.46, '#f3dcbb'); R(7.7, 1.35, .4, .3, '#b9c0cc'); R(9.95, 1.05, .4, .3, '#b9c0cc');
      }
    }));
  },

  /* ================= marks ================= */
  /* a pin like those of the maps: its point is at (x, y), h = its height, s = what is written in it */
  epingle(x, y, h, c, s = '', al = 1) { if (al < .01) return; Dc.ombre(x, y, h * .7, al); Dc.plume(x, y, h, { al }, (g, p) => { p('M0 0 C-.06 .22 -.36 .42 -.36 .66 A.36 .36 0 0 0 .36 .66 C.36 .42 .06 .22 0 0 Z', [clair(c, .15), sombre(c, .1), 1, .2], '#ffffff', .045); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(0, .665, .235, 0, 7); g.fill(); }); if (s) D.big(s, x, y + h * .665, h * .26, al, { w: 750, note: false }); },
  /* a small flag on a pole: 'depart' (green) or 'arrivee' (checkered). (x, y) = the foot, h = height */
  drapeau(x, y, h, n, al = 1, o = {}) { Dc.plume(x, y, h, { al, sens: o.sens }, (g, p) => { p('M0 0 V1', null, '#59607a', .035); const u = q => .025 * Math.sin((o.t || 0) * 3 - q * 9) * q * 2, W = .46, H = .30, N = n === 'depart' ? 1 : 4, M = n === 'depart' ? 1 : 3; for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i / N * W, b = (i + 1) / N * W, y1 = .98 - j / M * H, y0 = .98 - (j + 1) / M * H; p(new Path2D(`M${a + .01} ${y1 + u(a)} L${b + .01} ${y1 + u(b)} L${b + .01} ${y0 + u(b)} L${a + .01} ${y0 + u(a)} Z`), n === 'depart' ? '#12884f' : (i + j) % 2 ? '#ffffff' : '#23222e'); } }); },
  /* an odometer with digits that roll. v = the number shown (metres), n = how many digits, h = height of the digits, u = the unit. (x, y) = the middle */
  compteur(x, y, v, h, al = 1, o = {}) {
    if (al < .01) return; const n = o.n || 4, w = h * .74, W = n * w + (o.u ? h * .95 : 0), X0 = x - W / 2; D.groupe(al, () => {
      D.plaque(x, y - h * .05, W + h * .52, h * 1.62, 'rgba(27,22,51,.18)', 1, h * .26); D.plaque(x, y, W + h * .50, h * 1.6, '#e9edf5', 1, h * .26); D.plaque(x, y, W + h * .34, h * 1.42, '#39415f', 1, h * .2);
      for (let k = 0; k < n; k++) {
        const e = n - 1 - k, q = v / 10 ** e, f = q - Math.floor(q), r = e ? Math.max(0, f * 10 ** e - (10 ** e - 1)) : f, X = X0 + w * (k + .5); D.plaque(X, y, w * .9, h * 1.18, '#ffffff', 1, h * .08); const d0 = mod(Math.floor(q + 1e-9), 10);
        D.coupe(() => { D.g.beginPath(); D.g.rect(D.X(X - w * .45), D.Y(y + h * .58), w * .9 * D.u, h * 1.16 * D.u); }, () => { for (const [d, dy] of [[d0, r], [mod(d0 + 1, 10), r - 1]]) if (Math.abs(dy) < 1) D.big(String(d), X, y + dy * h * 1.1, h * .9, 1, { w: 700, note: false }); });
      }
      if (o.u) D.big(o.u, X0 + n * w + h * .46, y, h * .72, 1, { c: '#ffffff', w: 700, note: false });
    }); if (al > .5) D.boites.push({ s: 'compteur', x: D.X(x - W / 2 - h * .25), y: D.Y(y + h * .8), w: (W + h * .5) * D.u, h: h * 1.6 * D.u, px: Math.max(12, h * .9 * D.u) }); return W + h * .5;
  }
};
