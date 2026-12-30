/* The drawings shared by the lessons of dynamics (SPH4U, strand B), object Dy. Loaded by the lessons that say outils: 'dynamique', after Dc and Ph.
   Things seen from above (z = units for one metre, rot in radians, 0 = pointing right): car, ship, tug, canoe, swimmer, water, road, map paper. Then the lab: force table. */

const Dy = {
  /* squared paper, w x h units, one square = o.pas units; o.gras = every n-th line stronger, (o.x0, o.y0) = where the lines cross */
  papier(x, y, w, h, al = 1, o = {}) {
    if (al < .01) return; const p = o.pas || .8, X0 = o.x0 ?? x, Y0 = o.y0 ?? y; D.carte(x, y, w, h, al, o.fond || '#fbfcff'); D.coupe(() => D.rr(D.X(x - w / 2), D.Y(y + h / 2), w * D.u, h * D.u, .32 * D.u), () => {
      for (let i = Math.ceil((x - w / 2 - X0) / p); X0 + i * p < x + w / 2; i++) D.ligne([[X0 + i * p, y - h / 2], [X0 + i * p, y + h / 2]], i % (o.gras || 5) ? '#dfe6f3' : '#c3cfe6', .03, al); for (let i = Math.ceil((y - h / 2 - Y0) / p); Y0 + i * p < y + h / 2; i++) D.ligne([[x - w / 2, Y0 + i * p], [x + w / 2, Y0 + i * p]], i % (o.gras || 5) ? '#dfe6f3' : '#c3cfe6', .03, al);
    });
  },
  /* water seen from above, on the whole picture or in a rectangle o.r = [x, y, w, h]; dx, dy = units travelled by the marks */
  eau(al = 1, o = {}) {
    if (al < .01) return; const b = D.bords, [x, y, w, h] = o.r || [(b.l + b.r) / 2, (b.h + b.b) / 2, b.r - b.l + .4, b.h - b.b + .4]; D.plaque(x, y, w, h, o.c || '#8ec9ea', al, 0); const g = D.g, px = 2.6, py = 1.15;
    D.coupe(() => D.rr(D.X(x - w / 2), D.Y(y + h / 2), w * D.u, h * D.u, 0), () => { g.globalAlpha = al * .55; g.strokeStyle = '#ffffff'; g.lineWidth = .06 * D.u; g.lineCap = 'round'; const n = Math.ceil(w / px) + 2, m = Math.ceil(h / py) + 2;
      for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const k = i * 7 + j * 31, X = x - w / 2 + mod(i * px + (j % 2) * 1.3 + hasard(k) * .9 + (o.dx || 0), n * px) - px, Y = y - h / 2 + mod(j * py + hasard(k + 5) * .5 + (o.dy || 0), m * py) - py, l = .32 + .3 * hasard(k + 9); g.beginPath(); g.moveTo(D.X(X), D.Y(Y)); g.quadraticCurveTo(D.X(X + l / 2), D.Y(Y + .13), D.X(X + l), D.Y(Y)); g.stroke(); } g.globalAlpha = 1; });
  },
  /* a container ship of length z units */
  navire(x, y, z, rot = 0, al = 1) {
    Dc.plume(x, y, z, { rot, al }, (g, p) => {
      p('M-.5 -.062 C-.5 -.078 -.49 -.082 -.47 -.082 L.28 -.082 C.40 -.078 .47 -.035 .5 0 C.47 .035 .40 .078 .28 .082 L-.47 .082 C-.49 .082 -.5 .078 -.5 .062 Z', '#b23a30'); p('M-.485 -.060 C-.485 -.068 -.48 -.070 -.47 -.070 L.275 -.070 C.385 -.066 .445 -.030 .472 0 C.445 .030 .385 .066 .275 .070 L-.47 .070 C-.48 .070 -.485 .068 -.485 .060 Z', '#d9a184');
      const c = ['#3f7fc4', '#e8a33a', '#4c9a6a', '#c9503f', '#d9dde6', '#7a5fb0', '#2f9aa8']; for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) { const X = -.30 + i * .064, Y = -.058 + j * .0295; p(`M${X} ${Y} h.058 v.0265 h-.058 Z`, c[(i * 3 + j * 5 + (i * j) % 4) % 7]); }
      p('M-.44 -.062 h.085 v.124 h-.085 Z', '#ffffff', '#aab2c2', .004); p('M-.375 -.055 h.014 v.11 h-.014 Z', '#2b3044'); p('M-.462 -.020 h.028 v.040 h-.028 Z', '#b23a30'); p('M.33 0 L.43 0', null, '#8a5a48', .008); g.fillStyle = '#59607a'; for (const [X, Y] of [[.36, -.025], [.36, .025]]) { g.beginPath(); g.arc(X, Y, .009, 0, 7); g.fill(); }
    });
  },
  /* a harbour tug of length z units, bow to rot */
  remorqueur(x, y, z, rot = 0, al = 1, c = '#e8a11c') {
    Dc.plume(x, y, z, { rot, al }, (g, p) => {
      p('M-.46 -.17 C-.5 -.15 -.5 .15 -.46 .17 L.20 .19 C.36 .17 .48 .08 .5 0 C.48 -.08 .36 -.17 .20 -.19 Z', '#23222e'); p('M-.43 -.135 C-.455 -.12 -.455 .12 -.43 .135 L.19 .15 C.32 .135 .42 .06 .44 0 C.42 -.06 .32 -.135 .19 -.15 Z', '#b9603c');
      p('M-.10 -.115 H.22 C.27 -.10 .29 -.05 .29 0 C.29 .05 .27 .10 .22 .115 H-.10 Z', '#ffffff', '#aab2c2', .01); p('M.10 -.095 H.205 C.245 -.08 .262 -.04 .262 0 C.262 .04 .245 .08 .205 .095 H.10 Z', '#2b3044'); p('M.085 -.075 H.185 C.21 -.06 .222 -.03 .222 0 C.222 .03 .21 .06 .185 .075 H.085 Z', '#f3f5f9');
      p('M-.07 -.10 h.075 v.055 h-.075 Z M-.07 .045 h.075 v.055 h-.075 Z', c); g.fillStyle = '#59607a'; g.beginPath(); g.arc(-.24, 0, .05, 0, 7); g.fill(); g.fillStyle = '#8a93a8'; g.beginPath(); g.arc(-.24, 0, .025, 0, 7); g.fill();
    });
  },
  /* a car of 4.4 m seen from above, z = units for one metre; o.c = colour, o.frein = brake lights, o.clign = 1 or -1: blinker on (left or right) */
  auto(x, y, z, rot = 0, o = {}) {
    const al = o.al ?? 1, c = o.c || '#d8322a'; Dc.plume(x, y, z, { rot, al }, (g, p) => {
      p('M-1.55 -.98 h.62 v.16 h-.62 Z M-1.55 .82 h.62 v.16 h-.62 Z M.95 -.98 h.62 v.16 h-.62 Z M.95 .82 h.62 v.16 h-.62 Z', '#23222e'); p('M-2.05 -.86 C-2.2 -.8 -2.2 .8 -2.05 .86 L1.75 .88 C2.1 .82 2.22 .5 2.22 0 C2.22 -.5 2.1 -.82 1.75 -.88 Z', c); p('M-1.98 -.70 C-2.06 -.6 -2.06 .6 -1.98 .70 L-1.35 .72 V-.72 Z', clair(c, .12)); p('M.95 -.72 L1.72 -.72 C1.98 -.66 2.06 -.4 2.06 0 C2.06 .4 1.98 .66 1.72 .72 L.95 .72 Z', clair(c, .12));
      p('M-1.42 -.66 C-1.5 -.3 -1.5 .3 -1.42 .66 L-1.02 .58 V-.58 Z', '#2b3044'); p('M.36 -.60 L.92 -.72 C1.02 -.3 1.02 .3 .92 .72 L.36 .60 Z', '#2b3044'); p('M-.98 -.74 L.30 -.76 L.72 -.80 L.30 -.66 L-.98 -.64 Z M-.98 .74 L.30 .76 L.72 .80 L.30 .66 L-.98 .64 Z', '#2b3044'); p('M-1.0 -.62 H.34 V.62 H-1.0 Z', clair(c, .26)); p('M1.98 -.74 L2.14 -.52 L2.02 -.46 L1.86 -.72 Z M1.98 .74 L2.14 .52 L2.02 .46 L1.86 .72 Z', '#fff3c4'); p('M-2.12 -.72 h.10 v.30 h-.10 Z M-2.12 .42 h.10 v.30 h-.10 Z', o.frein ? '#ff3b2e' : '#8a1c16');
      if (o.clign) { g.fillStyle = '#ffb81c'; for (const X of [-2.02, 1.98]) { g.beginPath(); g.arc(X, o.clign * .74, .13, 0, 7); g.fill(); } }
    });
  },
  /* a road seen from above along the points P (use D.lisse for a curve), w = its width in units: grey, two white edges, a dashed yellow line; o.dx = units travelled by the dashes, o.c, o.bord */
  route(P, w, al = 1, o = {}) { if (al < .01) return; const g = D.g, X = P.map(([a, b]) => [D.X(a), D.Y(b)]), trait = (c, e, t, d) => { g.globalAlpha = al; g.strokeStyle = c; g.lineWidth = e * D.u; g.lineJoin = 'round'; g.lineCap = 'butt'; g.setLineDash(t ? t.map(q => q * D.u) : []); g.lineDashOffset = (d || 0) * D.u; g.beginPath(); X.forEach(([a, b], i) => i ? g.lineTo(a, b) : g.moveTo(a, b)); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }; if (o.bord !== 0) trait(o.bord || '#c9b98f', w * 1.14); trait('#ffffff', w); trait(o.c || '#6b7080', w * .94); if (o.ligne !== 0) trait('#ffd35c', w * .035, [w * .22, w * .18], o.dx); },
  /* the force table from above: a round metal plate of radius r with its degrees, the ring in the middle at (o.ax, o.ay) from the centre, one string for each force F = [[angle in degrees, 'text of the mass', colour], ...], each over a pulley at the edge */
  table(x, y, r, F, al = 1, o = {}) {
    if (al < .01) return; const ax = x + (o.ax || 0), ay = y + (o.ay || 0); D.groupe(al, () => {
      D.ball_([x + .06, y - .12], r * 1.03, 'rgba(27,22,51,.16)', 1); D.ball_([x, y], r * 1.03, '#aab2c2', 1); D.ball_([x, y], r, '#eef1f6', 1); D.ball_([x, y], r * .80, '#ffffff', 1);
      for (let a = 0; a < 360; a += 10) { const k = a % 30 ? .93 : .88; D.ligne([Ph.pol(x, y, r * k, a), Ph.pol(x, y, r * .985, a)], '#59607a', a % 30 ? .03 : .055, 1); } if (o.degres !== 0) for (let a = 0; a < 360; a += 30) D.big(a + '°', ...Ph.pol(x, y, r * .73, a), o.size || .34, 1, { c: GREY, w: 600, note: false });
      for (const [a, m, c, k] of F) { if (k === 0) continue; const q = Ph.pol(x, y, r * 1.02, a), e = Ph.pol(x, y, r * 1.02 + .42, a), u = Math.cos(Ph.rad(a)), w = Math.sin(Ph.rad(a)); D.ligne([[ax + u * .24, ay + w * .24], q], '#ffffff', .11, 1); D.ligne([[ax + u * .24, ay + w * .24], q], c || '#8a6a1c', .055, 1); D.tourne(...Ph.pol(x, y, r * 1.02 + .14, a), Ph.rad(a), () => { const [X, Y] = Ph.pol(x, y, r * 1.02 + .14, a); D.plaque(X, Y, .42, .20, '#59607a', 1, .06); D.plaque(X, Y, .30, .09, '#c9cedb', 1, .04); }); D.ball_(e, .30, sombre(c || '#c79a2e', .25), 1); D.ball_(e, .25, c || '#c79a2e', 1); if (m) D.big(m, ...Ph.pol(x, y, r * 1.02 + .42 + .42 + Math.abs(u) * .42, a), .40, 1, { c: INK, w: 700 }); }
      D.ball_([x, y], .07, '#59607a', 1); D.ring(ax, ay, .24, 1, '#8a93a8', .10);
    });
  },

  /* ================= winter =================
     a wooden sled of 1.2 m seen from the side, its runners on (x, y), z = units for one metre, going to the right. o.enfant = 1: a child on it, o.caisse = 1: a crate, o.rot = slope in radians. Gives back [X, Y] = the hook of the rope at the front */
  traineau(x, y, z, o = {}) {
    const al = o.al ?? 1, r = o.rot || 0, P = (a, b) => [x + z * (a * Math.cos(r) - b * Math.sin(r)), y + z * (a * Math.sin(r) + b * Math.cos(r))]; if (al < .01) return P(.66, .27);
    if (o.enfant) Dc.perso(...P(-.12, .30 - .47), z, { al, qui: o.qui ?? 3, h: 1.20, pose: { t: -6, te: 2, b1: [40, 82], b2: [36, 80], j1: [92, 58], j2: [88, 54] }, hanche: [0, .47 + .06], pied: '#7a3f2a', coiffure: 'tuque', cheveux: '#d8322a', manches: 1, haut: '#e8a11c', bas: '#2b4f9e', ombre: 0, rot: r });
    Dc.plume(x, y, z, { al, rot: r }, (g, p) => { p('M-.62 .03 H.44 C.60 .03 .70 .14 .66 .27', null, '#8a5a2e', .05); for (const a of [-.40, .02, .36]) p(`M${a} .05 V.25`, null, '#8a5a2e', .045); p('M-.60 .24 H.54 V.30 H-.60 Z', '#c98f52', '#8a5a2e', .012); p('M-.3 .245 V.295 M0 .245 V.295 M.3 .245 V.295', null, '#a8763f', .012); });
    if (o.caisse) D.tourne(...P(0, 0), r, () => Dc.caisse(...P(-.10, .30), .62 * z, .48 * z, { al }));
    return P(.66, .27);
  },
  /* a curling stone: from above (r = radius, rot of the handle), or from the side with o.cote = 1 ((x, y) = the ice) */
  pierre(x, y, r, o = {}) {
    const al = o.al ?? 1, c = o.c || '#d8322a'; if (al < .01) return; if (o.cote) { Dc.plume(x, y, r, { al }, (g, p) => { p('M-.86 0 C-1.06 .10 -1.06 .62 -.80 .74 H.80 C1.06 .62 1.06 .10 .86 0 Z', ['#a9b0bf', '#767e90', .74, 0]); p('M-1.0 .30 H1.0 V.44 H-1.0 Z', '#c9cedb'); p('M-.30 .74 H.30 L.24 .86 H-.24 Z', c); p('M-.10 .84 C-.10 1.06 .0 1.10 .16 1.10 H.62', null, c, .13); }); return; }
    D.ball_([x + r * .06, y - r * .10], r * 1.02, 'rgba(27,22,51,.22)', al); D.ball_([x, y], r, '#7d8597', al); D.ball_([x, y], r * .93, '#a3abba', al); D.ball_([x - r * .05, y + r * .06], r * .80, '#b7bdca', al); for (let i = 0; i < 26; i++) { const a = hasard(i) * 6.28 + (o.rot || 0), d = r * .88 * Math.sqrt(hasard(i + 40)); D.ball_([x + d * Math.cos(a), y + d * Math.sin(a)], r * .025, i % 3 ? '#8b93a4' : '#dfe3ea', al * .8); }
    D.ball_([x, y], r * .55, sombre(c, .15), al); D.ball_([x, y], r * .50, c, al); D.tourne(x, y, o.rot || 0, () => { D.ligne([[x - r * .10, y], [x + r * .62, y]], sombre(c, .35), r * .26, al); D.ligne([[x - r * .10, y + r * .02], [x + r * .60, y + r * .02]], clair(c, .25), r * .16, al); });
  },
  /* the ice of a curling rink from above in the rectangle [x, y, w, h], with the target at (cx, cy) of radius R (0: none) */
  piste(x, y, w, h, al = 1, o = {}) {
    if (al < .01) return; D.groupe(al, () => D.coupe(() => D.rr(D.X(x - w / 2), D.Y(y + h / 2), w * D.u, h * D.u, (o.r ?? .3) * D.u), () => {
      D.plaque(x, y, w + .1, h + .1, '#eaf4fb', 1, 0); if (o.R) { D.ball_([o.cx, o.cy], o.R, '#5b8fd6', 1); D.ball_([o.cx, o.cy], o.R * .667, '#f4f9fd', 1); D.ball_([o.cx, o.cy], o.R * .333, '#e0544a', 1); D.ball_([o.cx, o.cy], o.R * .10, '#ffffff', 1); }
      for (let i = 0; i < 46; i++) { const X = x - w / 2 + hasard(i) * w, Y = y - h / 2 + hasard(i + 70) * h, a = hasard(i + 30) * 3.1, l = .25 + .7 * hasard(i + 11); D.ligne([[X, Y], [X + l * Math.cos(a), Y + l * Math.sin(a)]], '#ffffff', .035, .75); } if (o.f) o.f();
    }));
  },
  /* a curling broom from above: the pad touches (x, y), the handle leaves towards the angle a (degrees) */
  balai(x, y, a, l = 2.2, al = 1, c = '#1f55e0') { if (al < .01) return; const p = Ph.pol(x, y, l, a), q = Ph.pol(x, y, .16, a); D.ligne([q, p], '#59607a', .15, al); D.ligne([q, p], '#c9cedb', .07, al); D.tourne(...q, Ph.rad(a), () => { D.plaque(q[0], q[1], .30, .92, sombre(c, .2), al, .08); D.plaque(q[0] - .03, q[1], .20, .84, c, al, .06); }); },

  /* ================= projectiles =================
     someone on jumping skis, going to the right; (x, y) = the middle of the skis, z = units for one metre, a = direction of the skis in degrees. o.vol: 0 crouched on the ramp, 1 flying (the body lies forward), 2 landed */
  skieur(x, y, z, a = 0, o = {}) {
    const al = o.al ?? 1, r = Ph.rad(a), v = o.vol ?? 1; if (al < .01) return; const P = (b, c) => [x + z * (b * Math.cos(r) - c * Math.sin(r)), y + z * (b * Math.sin(r) + c * Math.cos(r))], c = o.c || '#e23b2e';
    const ski = () => { Dc.plume(x, y, z, { al, rot: r }, (g, p) => { p('M-1.10 .03 H1.02 C1.16 .03 1.24 .08 1.30 .15', null, sombre(c, .25), .075); p('M-1.10 .045 H1.02 C1.15 .045 1.23 .09 1.29 .155', null, clair(c, .2), .03); }); };
    const Q = { al, qui: o.qui ?? 6, coiffure: 'casque', cheveux: '#f4f6fb', manches: 1, haut: o.haut || '#1f55e0', bas: o.bas || '#1f55e0', pied: '#23222e', ombre: 0 };
    ski(); if (v === 1) Dc.perso(...P(-.10, .03), z, { ...Q, rot: r - .92, pose: { t: 14, te: -34, b1: [-16, -12], b2: [-20, -16], j1: [6, 4], j2: [2, 0] } }); else if (v === 0) Dc.perso(...P(-.05, .04), z, { ...Q, rot: r, pose: { t: 74, te: -52, b1: [-72, -84], b2: [-70, -82], j1: [78, -26], j2: [74, -30] } }); else Dc.perso(...P(-.05, .04), z, { ...Q, rot: r, pose: { t: 14, te: -4, b1: [70, 80], b2: [-70, -80], j1: [44, 4], j2: [-6, -58] } });
  },
  /* an apple hanging from its stem; r = radius */
  pomme(x, y, r, al = 1) { Dc.plume(x, y, r, { al }, (g, p) => { p('M0 .72 C.02 1.0 .10 1.2 .22 1.35', null, '#6b4a2b', .13); p('M.10 1.0 C.32 1.32 .72 1.28 .86 1.06 C.62 .86 .30 .84 .10 1.0 Z', '#4fa03f'); p('M0 .70 C-.34 1.0 -1.0 .86 -1.0 .06 C-1.0 -.62 -.52 -1.0 -.24 -1.0 C-.10 -1.0 -.06 -.93 0 -.93 C.06 -.93 .10 -1.0 .24 -1.0 C.52 -1.0 1.0 -.62 1.0 .06 C1.0 .86 .34 1.0 0 .70 Z', ['#f0564a', '#b81f22', 1, -1]); p('M-.62 .30 C-.62 .52 -.50 .62 -.38 .64', null, 'rgba(255,255,255,.65)', .13); }); },
  /* a leafy branch that comes from the right and ends at (x, y), where an apple can hang; l = its length */
  branche(x, y, l, al = 1) { Dc.plume(x, y, l, { al }, (g, p) => { p('M1.05 .22 C.7 .18 .35 .10 0 .03', null, '#7a5636', .05); p('M.55 .14 C.45 .02 .36 -.03 .26 -.05', null, '#7a5636', .03); for (const [a, b, q] of [[.02, .07, .3], [.16, .14, -.4], [.30, .02, .8], [.42, .20, -.2], [.55, .06, .5], [.66, .27, -.5], [.80, .12, .3], [.92, .30, -.1], [.24, -.07, .9], [.10, -.01, 1.2], [.5, .28, .1]]) { g.save(); g.translate(a, b); g.rotate(q); g.fillStyle = hasard(a * 97) > .5 ? '#5fae4e' : '#4a9440'; g.beginPath(); g.ellipse(0, 0, .095, .048, 0, 0, 7); g.fill(); g.restore(); } }); },
  /* a launcher: a tube on a stand, its mouth turned to a degrees; (x, y) = the point it turns around, l = length of the tube. Gives the mouth */
  lanceur(x, y, l, a, al = 1, sol = null) { const q = Ph.pol(x, y, l, a); if (al < .01) return q; if (sol != null) { D.ligne([[x - l * .42, sol], [x, y], [x + l * .42, sol]], '#59607a', l * .10, al); } D.tourne(x, y, Ph.rad(a), () => { D.plaque(x + l * .40, y, l * 1.2, l * .34, '#2f4fa8', al, l * .06); D.plaque(x + l * .40, y + l * .08, l * 1.2, l * .08, '#6f8fe6', al, l * .04); D.plaque(x + l * .96, y, l * .10, l * .42, '#1b2f6b', al, l * .03); }); D.ball_([x, y], l * .12, '#ffb81c', al); return q; },
  /* a basketball hoop seen from the side: (x, y) = the middle of the rim, z = units for one metre, sol = height of the floor */
  panier(x, y, z, sol, al = 1) { if (al < .01) return; const b = x + .38 * z; D.plaque(b + .85 * z, (sol + y + .9 * z) / 2, .12 * z, y + .9 * z - sol, '#59607a', al, 0); D.ligne([[b + .05 * z, y + .35 * z], [b + .85 * z, y + .75 * z]], '#59607a', .08 * z, al); D.plaque(b + .02 * z, y + .52 * z, .06 * z, 1.07 * z, '#f7f8fb', al, .02 * z); D.ligne([[b, y - .02 * z], [b, y + 1.06 * z]], '#8a93a8', .02 * z, al); for (let i = 0; i <= 5; i++) { const q = -.225 + .09 * i; D.ligne([[x + q * z, y], [x + q * .62 * z, y - .24 * z], [x + q * .52 * z, y - .43 * z]], '#ffffff', .022 * z, al); } D.ligne([[x - .24 * z, y], [b, y]], '#e2512f', .055 * z, al); },

  /* ================= elevators =================
     the inside of an elevator: (x, y) = the middle of its floor, z = units for one metre (2.3 m wide, 2.5 m high). Someone stands on a bathroom scale. o.lecture = what the scale shows, o.cable = height where the cables end (0: none), o.flotte = metres between the feet and the scale, o.qui, o.fantome = 1: the cabin alone, pale */
  cabine(x, y, z, o = {}) {
    const al = o.al ?? 1, w = 2.3 * z, h = 2.5 * z; if (al < .01) return; if (o.cable !== 0) for (const e of [-.06, .06]) D.ligne([[x + e * z, y + h], [x + e * z, o.cable ?? D.bords.h + .3]], '#3a4054', .045 * z, al);
    D.plaque(x, y + h / 2, w + .20 * z, h + .20 * z, '#59607a', al, .08 * z); D.plaque(x, y + h / 2, w, h, '#eef2f9', al, .04 * z); D.plaque(x, y + .58 * z, w, 1.16 * z, '#dde4f0', al, 0); D.plaque(x, y + h - .10 * z, w * .62, .07 * z, '#ffe9a8', al, .03 * z); D.ligne([[x - w / 2 + .12 * z, y + .98 * z], [x + w / 2 - .12 * z, y + .98 * z]], '#aeb8cc', .05 * z, al); if (o.fantome) return;
    D.plaque(x, y + .06 * z, .66 * z, .12 * z, '#3a4054', al, .03 * z); D.plaque(x, y + .115 * z, .60 * z, .03 * z, '#8a93a8', al, .01 * z); Dc.face(x, y + (.13 + (o.flotte || 0)) * z, z, { qui: o.qui ?? 2, ombre: 0, al, bras: o.bras || 0 }); if (o.lecture) Dc.ecran(o.lecture, x, y - .40 * z, al, o.size || .30 * z);
  },
  /* the shaft behind the cabin, in a window (x, y, w, h): the floors (3 m each) go by when haut (metres) changes. y0 = where the floor of the cabin is, z = units for one metre */
  puits(x, y, w, h, y0, haut, z, al = 1, o = {}) {
    if (al < .01) return; D.groupe(al, () => { D.plaque(x, y, w, h, '#c3cad8', 1, .3); D.coupe(() => D.rr(D.X(x - w / 2), D.Y(y + h / 2), w * D.u, h * D.u, .3 * D.u), () => {
      for (let n = Math.floor((haut - 9) / 3); n < (haut + 12) / 3; n++) { const Y = y0 + (n * 3 - haut) * z; D.plaque(x, Y - .15 * z, w + .2, .30 * z, n < 0 ? '#8f98ab' : '#98a2b5', 1, 0); if (n >= 0 && n < (o.max ?? 99)) { for (const s of [-1, 1]) if (o.cotes !== 0 || s < 0) D.big(n ? String(n) : Dc.tr('R', 'G'), x + s * (w / 2 - .42), Y + 1.35 * z, Math.min(.56, .30 * z), 1, { c: '#6b758c', w: 700, note: false }); } }
      for (const s of [-1, 1]) D.ligne([[x + s * 1.38 * z, y - h], [x + s * 1.38 * z, y + h]], '#7d879c', .06 * z, 1); if (o.f) o.f();
    }); });
  },
  /* a business jet seen from the side, 17 m long, nose to the right, (x, y) = its middle; o.rot = pitch (radians) */
  jet(x, y, z, o = {}) {
    Dc.plume(x, y, z, o, (g, p) => {
      p('M-6.4 .9 L-8.6 4.1 H-7.0 L-3.6 1.1 Z', ['#e2574c', '#b3261e', 4.1, .9], '#7a1f18', .05); p('M-9.2 3.95 H-6.2 L-5.9 3.7 H-8.9 Z', '#f4f6fa', '#7b849a', .05);
      p('M-8.4 .75 C-7 .2 -5.2 -.95 -3 -1.05 L4.6 -1.05 C6.8 -1.0 8.2 -.55 8.6 -.15 C8.2 .35 7 .62 6.1 .95 C5.4 1.2 4.6 1.3 3.6 1.3 L-4.4 1.3 C-6 1.25 -7.6 1.05 -8.4 .75 Z', ['#ffffff', '#ccd4e2', 1.3, -1.05], '#7b849a', .06); p('M-8.2 .62 C-6 -.05 -3 -.32 2 -.32 L8.35 -.32', null, '#d8322a', .16);
      p('M5.0 1.12 L6.05 .62 L7.0 .42 L6.1 .92 C5.8 1.05 5.4 1.14 5.0 1.17 Z', '#2f3d5c'); for (let i = 0; i < 6; i++) { g.fillStyle = '#4f6b96'; g.beginPath(); g.ellipse(-1.9 + i * 1.05, .52, .21, .27, 0, 0, 7); g.fill(); }
      p('M-6.0 1.35 C-6.0 1.0 -5.6 .75 -4.6 .75 L-3.2 .75 C-2.8 .75 -2.6 1.05 -2.6 1.35 C-2.6 1.65 -2.8 1.92 -3.2 1.92 L-4.6 1.92 C-5.6 1.9 -6.0 1.7 -6.0 1.35 Z', ['#f4f6fa', '#aab4c8', 1.92, .75], '#7b849a', .05); p('M-2.72 .85 C-2.5 1.1 -2.5 1.6 -2.72 1.84', null, '#3a4054', .14);
      p('M2.2 -.72 L-2.6 -1.75 H-4.0 L-1.4 -.72 Z', ['#dfe5ef', '#98a4ba', -.7, -1.75], '#7b849a', .05);
    });
  },

  /* ================= friction =================
     a truck with a flat bed, facing right; (x, y) = the road under its middle, z = units for one metre, o.dx = metres travelled (the wheels turn). Gives the height of the bed and its two ends, in units */
  plateau(x, y, z, o = {}) {
    const c = o.c || '#1f6fd6'; if (o.ombre !== 0) Dc.ombre(x, y, 8.4 * z, o.al ?? 1);
    Dc.plume(x, y, z, o, (g, p) => {
      p('M-4.2 .72 H4.0 V.98 H-4.2 Z', '#3c4156'); p('M-4.3 .98 H1.95 V1.20 H-4.3 Z', ['#b98a55', '#8e6437', 1.2, .98], '#6b4a2b', .03); for (let i = 1; i < 12; i++) p(`M${-4.3 + i * .52} 1.0 V1.18`, null, '#8e6437', .02); p('M1.86 1.2 H2.0 V2.15 H1.86 Z', '#59607a');
      p('M2.1 .74 V2.62 C2.1 2.76 2.18 2.84 2.32 2.84 H3.3 C3.5 2.84 3.62 2.76 3.7 2.58 L4.12 1.62 C4.22 1.52 4.28 1.4 4.28 1.2 V.74 Z', [clair(c, .18), sombre(c, .2), 2.8, .74], sombre(c, .4), .03); p('M2.95 1.62 V2.52 H3.32 C3.42 2.52 3.48 2.48 3.52 2.4 L3.86 1.62 Z', '#cfe6f7', '#2f3b57', .03); p('M2.5 .82 V2.6 M3.0 1.35 H3.2', null, sombre(c, .35), .03); p('M4.14 1.0 h.16 v.24 h-.16 Z', '#ffe08a'); p('M4.0 .62 H4.42 V.82 H4.0 Z', '#aab2c2');
      for (const w of [-3.25, -2.15, 3.15]) { p(`M${w - .62} .74 A.62 .62 0 0 1 ${w + .62} .74 Z`, '#2a2e3f'); g.save(); g.translate(w, .48); g.rotate(-(o.dx || 0) / .48); g.fillStyle = '#23222e'; g.beginPath(); g.arc(0, 0, .48, 0, 7); g.fill(); g.fillStyle = '#c9cfdb'; g.beginPath(); g.arc(0, 0, .26, 0, 7); g.fill(); g.strokeStyle = '#6b7386'; g.lineWidth = .06; g.beginPath(); for (let i = 0; i < 5; i++) { g.moveTo(0, 0); g.lineTo(.25 * Math.cos(i * 1.257), .25 * Math.sin(i * 1.257)); } g.stroke(); g.restore(); }
    }); return { y: y + 1.2 * z, a: x - 4.3 * z, b: x + 1.86 * z };
  },
  /* two surfaces under a microscope, in a window (x, y, w, h). S = the places where they touch: [[x, half width], ...] in units; o.haut, o.bas = colours; o.lien = opacity of the bonds between the atoms */
  contact(x, y, w, h, S, o = {}) {
    const al = o.al ?? 1, A = o.a || .95, haut = o.haut || '#c98f4e', bas = o.bas || '#d9a86c', N = Math.round(w * 14), m = q => .16 * Math.sin(q * 1.3 + 1) + .10 * Math.sin(q * 3.1), rug = (q, k) => .16 * Math.sin(q * 5.3 + k * 2) + .11 * Math.sin(q * 9.7 + k) + .07 * Math.sin(q * 17.1 + 3 * k); if (al < .01) return;
    const G = q => { let r = 1; for (const [c, e] of S) { const d = Math.abs(q - c) - e; r = Math.min(r, d <= 0 ? 0 : 1 - Math.exp(-((d / .62) ** 1.5))); } return r; }, H = [], B = []; for (let i = 0; i <= N; i++) { const q = -w / 2 + w * i / N, g = G(q); H.push([q, m(q) + g * (A * .5 + rug(q, 1))]); B.push([q, m(q) - g * (A * .5 + rug(q, 2))]); }
    Dc.vue(x, y, w, h, al, () => {
      D.plaque(0, 0, w, h, '#eaf3ff', 1, 0); D.ligne([[-w / 2, h], ...H, [w / 2, h]], sombre(haut, .35), .05, 1, { ferme: 1, plein: haut }); D.ligne([[-w / 2, -h], ...B, [w / 2, -h]], sombre(bas, .35), .05, 1, { ferme: 1, plein: bas });
      for (const [c, e] of S) { const P = []; for (let i = 0; i <= 12; i++) { const q = c - e + 2 * e * i / 12; P.push([q, m(q)]); } D.ligne(P, '#e2432a', .15, 1); const k = Math.max(2, Math.round(e * 5)); for (let i = 0; i < k; i++) { const q = c - e + 2 * e * (i + .5) / k; D.ball('#ffcf5a', q, m(q) + .13, .1, o.lien || 0); D.ball('#ffcf5a', q, m(q) - .13, .1, o.lien || 0); } }
    });
  },
  /* a violin lying on its side, seen from the front; (x, y) = the middle of its body, l = its whole length in units (the scroll to the right), o.archet = place of the bow (−1 to 1) */
  violon(x, y, l, o = {}) {
    Dc.plume(x, y, l / 10, o, (g, p) => {
      p('M2.5 .32 H6.6 V-.32 H2.5 Z', '#2f2320'); p('M6.5 .3 C7.2 .5 7.6 .55 7.9 .2 C8.1 -.05 7.9 -.4 7.6 -.3 C7.2 -.35 7 -.35 6.5 -.3 Z', '#8a4420', '#5a2a12', .05); for (const s of [-1, 1]) p(`M6.8 ${s * .25} V${s * .8} M7.25 ${s * .25} V${s * .8}`, null, '#2f2320', .13);
      p('M2.9 0 C2.9 1.0 2.4 1.5 1.6 1.5 C1.0 1.5 .7 1.25 .45 1.05 C.1 .8 -.3 .85 -.55 1.15 C-.9 1.6 -1.4 1.85 -2.1 1.85 C-3.1 1.85 -3.6 1.0 -3.6 0 C-3.6 -1.0 -3.1 -1.85 -2.1 -1.85 C-1.4 -1.85 -.9 -1.6 -.55 -1.15 C-.3 -.85 .1 -.8 .45 -1.05 C.7 -1.25 1.0 -1.5 1.6 -1.5 C2.4 -1.5 2.9 -1.0 2.9 0 Z', ['#d98a45', '#a8521f', 1.85, -1.85], '#5a2a12', .09);
      for (const s of [-1, 1]) p(`M-.75 ${s * .55} C-.4 ${s * .5} -.1 ${s * .85} .3 ${s * .72}`, null, '#2f2320', .11); p('M.6 .3 H3 V-.3 H.6 Z', '#2f2320'); p('M-3.5 .22 L-1.6 .36 V-.36 L-3.5 -.22 Z', '#2f2320'); p('M-.42 .5 V-.5', null, '#e9c08a', .16); for (let i = 0; i < 4; i++) p(`M-1.7 ${-.27 + i * .18} L6.7 ${-.18 + i * .12}`, null, '#f4f0e6', .035);
      if (o.archet != null) { const b = o.archet * 2.4; p(`M.12 ${-4.2 + b} V${4.0 + b}`, null, '#6b3a1c', .15); p(`M.32 ${-3.9 + b} V${3.8 + b}`, null, '#f7f3e8', .10); p(`M.05 ${-3.9 + b} h.32 v-.45 h-.32 Z`, '#2f2320'); }
    });
  },

  /* ================= the lab on ice =================
     a winter boot seen from the side, toe to the right, 1 unit long at z = 1; (x, y) = the ice under the middle of its sole. o.c = colour, o.masses = how many 1 kg weights inside, o.rot. Gives the ring where the hook goes and the top */
  botte(x, y, z, o = {}) {
    const c = o.c || '#2f6fd6', r = o.rot || 0, P = (a, b) => [x + (a * Math.cos(r) - b * Math.sin(r)) * z, y + (a * Math.sin(r) + b * Math.cos(r)) * z]; for (let i = 0; i < (o.masses || 0); i++) Dc.plume(...P(-.235, .80 + i * .135), z, { rot: r, al: o.al }, (g, p) => { p('M-.15 0 H.15 V.115 C.15 .13 .14 .135 .13 .135 H-.13 C-.14 .135 -.15 .13 -.15 .115 Z', ['#dfe3ec', '#8e97aa', .13, 0], '#59607a', .012); });
    Dc.plume(x, y, z, { ...o, rot: r }, (g, p) => {
      p('M-.44 .13 L-.42 .84 C-.42 .87 -.40 .88 -.38 .88 H-.09 C-.07 .88 -.055 .87 -.055 .84 L-.045 .52 C-.03 .42 .10 .40 .24 .36 C.38 .32 .47 .27 .47 .13 Z', [clair(c, .16), sombre(c, .18), .88, .1], sombre(c, .4), .016); p('M-.425 .80 H-.055 L-.052 .93 C-.052 .95 -.07 .965 -.09 .965 H-.39 C-.41 .965 -.427 .95 -.427 .93 Z', '#f4efe4', '#cfc6b2', .012);
      for (let i = 0; i < 4; i++) p(`M${-.05 + i * .055} ${.50 - i * .035} l-.11 -.07`, null, '#f4efe4', .022); p('M-.445 .30 C-.2 .27 .1 .25 .47 .19', null, sombre(c, .3), .014);
      p('M-.46 .035 H-.40 V0 H-.33 V.035 H-.26 V0 H-.19 V.035 H-.12 V.02 H.0 V.035 H.05 V0 H.12 V.035 H.18 V0 H.25 V.035 H.31 V0 H.38 V.035 C.46 .04 .50 .08 .49 .15 H-.46 Z', '#2a2e3f'); p('M.455 .175 a.035 .035 0 1 0 .001 0 Z', '#c9cfdb', '#59607a', .012);
    }); return { crochet: P(.49, .21), haut: P(-.235, .95 + (o.masses || 0) * .135), centre: P(-.12, .40) };
  },
  /* a force sensor held by a hand: hook on the left at (x, y), s = the words on its screen, l = its length in units. Gives its right end */
  capteur(x, y, s, l = 2.6, o = {}) {
    const al = o.al ?? 1, h = l * .42; if (al < .01) return [x + l, y]; D.ligne([[x, y], [x + l * .16, y]], '#59607a', .07, al); D.ring(x, y, .11, al, '#59607a', .06); D.plaque(x + l * .58, y, l * .84, h, '#2f3448', al, .16); D.plaque(x + l * .58, y, l * .76, h * .74, '#16302a', al, .08); D.big(s, x + l * .58, y, h * .46, al, { c: '#8df0b4', w: 700, note: false }); return [x + l, y];
  },
  /* a sheet of ice on a board, tilted: its low corner at (x, y), going up to the right (o.sens = -1: to the left), l units long, a degrees. Gives P(s) = the place at the distance s along the top */
  glace(x, y, l, a, o = {}) {
    const al = o.al ?? 1, k = o.sens || 1, r = Ph.rad(a), P = (s, h = 0) => [x + k * (s * Math.cos(r) - h * Math.sin(r)), y + s * Math.sin(r) + h * Math.cos(r)]; if (al < .01) return { P }; D.ligne([P(0), P(l), P(l, -.38), P(0, -.38)], '#8fc4e6', .05, al, { ferme: 1, plein: '#d6eefb' }); D.ligne([P(.1, -.06), P(l - .1, -.06)], '#ffffff', .08, al * .9); D.ligne([P(0, -.38), P(l, -.38), P(l, -.62), P(0, -.62)], '#7c5a34', .04, al, { ferme: 1, plein: '#b98a55' }); return { P, r: k * r };
  },
  /* ================= connected objects =================
     a covered hopper car, 16 m long and 4.6 m high, on the rail; (x, y) = the rail under its middle, z = units for one metre, o.c = colour, o.dx = metres travelled, o.rot. Its couplers are 8.6 m from the middle, 1 m above the rail */
  wagon(x, y, z, o = {}) {
    const c = o.c || '#8a6f4d'; Dc.plume(x, y, z, o, (g, p) => { p('M-8.6 .92 H8.6 V1.10 H-8.6 Z', '#3c4156'); for (const a of [-5.0, 0, 5.0]) p(`M${a - 2.3} 1.7 L${a - .6} .55 H${a + .6} L${a + 2.3} 1.7 Z`, [sombre(c, .1), sombre(c, .35), 1.7, .55]); p('M-7.8 1.6 H7.8 V4.1 C7.8 4.4 7.6 4.6 7.3 4.6 H-7.3 C-7.6 4.6 -7.8 4.4 -7.8 4.1 Z', [clair(c, .22), sombre(c, .12), 4.6, 1.6]); for (let i = -6; i <= 6; i++) p(`M${i * 1.17} 1.7 V4.45`, null, sombre(c, .22), .07); p('M-7.8 1.6 H7.8', null, sombre(c, .4), .12); p('M-7.2 4.6 H7.2 V4.75 H-7.2 Z', sombre(c, .3)); });
    this.essieux(x, y, z, [-6.9, -5.1, 5.1, 6.9], o);
  },
  /* a diesel locomotive, 22 m long and 4.8 m high, nose to the right; same options. Its couplers are 11.3 m from the middle */
  loco(x, y, z, o = {}) {
    const c = o.c || '#c9382f'; Dc.plume(x, y, z, o, (g, p) => { p('M-11.3 .92 H11.3 V1.10 H-11.3 Z', '#3c4156'); p('M-10.6 1.1 H10.6 V1.75 H-10.6 Z', ['#59607a', '#3c4156', 1.75, 1.1]); p('M-3.2 .5 H3.2 L2.8 1.2 H-2.8 Z', '#2f3448'); p('M-10.2 1.75 V4.2 H4.6 V1.75 Z', [clair(c, .15), sombre(c, .15), 4.2, 1.75]); p('M-10.2 3.05 H4.6 V3.3 H-10.2 Z', '#f6e9c8'); p('M4.6 1.75 V4.75 H8.2 L8.5 3.2 H10.2 C10.5 3.2 10.7 3.0 10.7 2.7 V1.75 Z', [clair(c, .15), sombre(c, .15), 4.75, 1.75]); p('M4.6 3.05 H8.55 L8.52 3.2 H4.6 Z', '#f6e9c8'); p('M5.2 3.5 H6.6 V4.4 H5.2 Z M6.95 3.5 H8.05 L7.9 4.4 H6.95 Z', ['#9db6d3', '#3d4c6b', 4.4, 3.5]); for (let i = 0; i < 4; i++) p(`M${-9.4 + i * 1.5} 3.5 h1.1 v.5 h-1.1 Z`, sombre(c, .35)); for (let i = 0; i < 3; i++) p(`M${-2.6 + i * 2.2} 2.0 h1.6 v.8 h-1.6 Z`, null, sombre(c, .3), .06); p('M-9.0 4.2 h2.2 v.3 h-2.2 Z M-3.2 4.2 h1.4 v.35 h-1.4 Z', '#59607a'); p('M10.45 2.45 h.28 v.28 h-.28 Z', '#fff6cf'); p('M10.2 1.75 V2.6 M9.6 1.75 V2.6', null, '#f6e9c8', .06); });
    this.essieux(x, y, z, [-8.6, -6.9, -5.2, 5.2, 6.9, 8.6], o);
  },
  essieux(x, y, z, A, o = {}) { const r = o.rot || 0, al = o.al ?? 1; if (al < .01) return; for (const a of A) { const [X, Y] = [x + z * (a * Math.cos(r) - .5 * Math.sin(r)), y + z * (a * Math.sin(r) + .5 * Math.cos(r))]; D.ball_([X, Y], .5 * z, '#2f3448', al); if (z > .12) { D.ball_([X, Y], .36 * z, '#aab2c2', al); const q = -(o.dx || 0) / .5; for (let i = 0; i < 2; i++) D.ligne([[X - .3 * z * Math.cos(q + i * 1.57), Y - .3 * z * Math.sin(q + i * 1.57)], [X + .3 * z * Math.cos(q + i * 1.57), Y + .3 * z * Math.sin(q + i * 1.57)]], '#6b7386', .07 * z, al); D.ball_([X, Y], .11 * z, '#2f3448', al); } } },
  /* a metal bucket hanging from (x, y) = the top of its handle, w = its width; o.sable = how full (0 to 1), o.txt */
  seau(x, y, w, o = {}) { const h = w * 1.0, a = w * .62; Dc.plume(x, y, w, o, (g, p) => { p('M-.46 -.62 C-.44 -.18 -.14 -.02 0 0 C.14 -.02 .44 -.18 .46 -.62', null, '#59607a', .05); if (o.sable) p(`M-.44 -.62 C-.3 ${-.62 + .22 * o.sable} .3 ${-.62 + .22 * o.sable} .44 -.62 Z`, '#d9b56d'); p('M-.5 -.60 H.5 L.37 -1.55 C.36 -1.62 .3 -1.65 .22 -1.65 H-.22 C-.3 -1.65 -.36 -1.62 -.37 -1.55 Z', ['#d5dbe6', '#8d96a8', -.6, -1.65], '#6b7386', .03); p('M-.5 -.60 H.5 V-.70 H-.5 Z', '#eef1f6', '#6b7386', .02); p('M-.46 -.98 H.46 M-.42 -1.3 H.42', null, '#7d879b', .03); }); if (o.txt) D.big(o.txt, x, y - 1.14 * w, o.size || .42, o.al ?? 1, { w: 800, c: '#23222e', note: false }); return [x, y - 1.14 * w]; },
  /* a passenger car cut open so that the inside shows; (x, y) = the middle of its floor, z = units for one metre. o.l = length (9 m), 2.3 m high inside, rails 1.1 m below the floor.
     o.rideau = 1 curtains closed (0 = open: the hills go by, o.dx metres travelled), o.fen = middles of the windows (m), o.sieges = [[x, sens], …], o.roues = 0 no wheels, o.livree = colour of the stripe. Gives back { plafond } */
  voiture(x, y, z, o = {}) {
    const l = o.l || 9, m = l / 2, al = o.al ?? 1, c = o.livree || '#12884f', F = o.fen || Array.from({ length: Math.floor((l - .8) / 1.9) }, (_, i, n = Math.floor((l - .8) / 1.9)) => (i - (n - 1) / 2) * 1.9), dx = o.dx || 0; if (al < .01) return { plafond: y + 2.3 * z };
    if (o.roues !== 0) this.essieux(x, y - 1.1 * z, z, [-m + 1, -m + 2.5, m - 2.5, m - 1], { dx, al });
    Dc.plume(x, y, z, { al }, (g, p) => {
      if (o.roues !== 0) p(`M${-m} -.5 H${m} V-.16 H${-m} Z`, '#3d4560');
      p(`M${-m} -.34 V2.2 C${-m} 2.44 ${-m + .16} 2.5 ${-m + .4} 2.5 H${m - .4} C${m - .16} 2.5 ${m} 2.44 ${m} 2.2 V-.34 Z`, ['#f7f8fb', '#c6cddb', 2.5, -.3]); p(`M${-m} -.34 H${m} V-.04 H${-m} Z`, c);
      p(`M${-m + .12} 0 V2.1 C${-m + .12} 2.24 ${-m + .22} 2.3 ${-m + .4} 2.3 H${m - .4} C${m - .22} 2.3 ${m - .12} 2.24 ${m - .12} 2.1 V0 Z`, ['#fbf5e9', '#efe3cc', 2.3, .8]); p(`M${-m + .12} 0 H${m - .12} V.82 H${-m + .12} Z`, ['#d8c39c', '#c9b185', .82, 0]); p(`M${-m + .12} .82 H${m - .12}`, null, '#b39a6b', .035); p(`M${-m + .12} 0 H${m - .12} V.07 H${-m + .12} Z`, '#8a7f74');
      for (const f of F) {
        p(`M${f - .78} .94 H${f + .78} V1.92 H${f - .78} Z`, '#ffffff', '#cfc4ae', .02); const a = f - .70, b = f + .70;
        if (o.rideau) { p(`M${a} 1.0 H${b} V1.86 H${a} Z`, ['#c4574c', '#a43f37', 1.86, 1]); for (let i = 0; i < 9; i++) p(`M${a + .08 + i * .155} 1.0 V1.86`, null, i === 4 ? '#6f2520' : '#8f332c', i === 4 ? .035 : .022); p(`M${a - .04} 1.88 H${b + .04}`, null, '#8a7f74', .035); }
        else { g.save(); g.beginPath(); g.rect(a, 1.0, 1.4, .86); g.clip(); p(`M${a} 1.0 H${b} V1.86 H${a} Z`, ['#bfe0fa', '#eaf6ff', 1.86, 1.1]); const Y = (q, k, h, s) => 1.0 + h * (1 + .45 * Math.sin((q + dx * k) * s) + .3 * Math.sin((q + dx * k) * s * 2.3 + 1)); for (const [k, h, s, cc] of [[.06, .26, 1.1, '#a9c8b4'], [.25, .13, 1.7, '#6fae78']]) { let d = `M${a} .9`; for (let i = 0; i <= 14; i++) d += ` L${a + i * .1} ${Y(a + i * .1, k, h, s)}`; p(d + ` L${b} .9 Z`, cc); } g.restore(); p(`M${f} 1.0 V1.86`, null, '#ffffff', .03); }
      }
      for (const [s, k] of o.sieges || []) { const q = v => s + v * k; p(`M${q(-.30)} .07 V.30 M${q(.18)} .07 V.30`, null, '#59607a', .06); p(`M${q(-.36)} .28 H${q(.28)} C${q(.34)} .28 ${q(.34)} .44 ${q(.28)} .46 L${q(-.20)} .44 L${q(-.32)} 1.18 C${q(-.34)} 1.28 ${q(-.48)} 1.28 ${q(-.48)} 1.16 L${q(-.44)} .36 C${q(-.44)} .30 ${q(-.40)} .28 ${q(-.36)} .28 Z`, ['#3c62b0', '#27427c', 1.25, .3]); }
    });
    return { plafond: y + 2.3 * z };
  },
  /* a lamp on a cord of l metres hung at (x, y); th = tilt in degrees, positive = the lamp goes to the left (the car speeds up to the right). o.on = 0 to 1 light. Gives back the middle of the lamp */
  lampe(x, y, z, l, th, o = {}) { const a = Ph.rad(th), al = o.al ?? 1, X = x - l * z * Math.sin(a), Y = y - l * z * Math.cos(a); if (al > .01) { if (o.on !== 0) D.ball_([X, Y - .02 * z], .55 * z, '#ffd75e', .20 * (o.on ?? 1) * al); D.ligne([[x, y], [X, Y]], '#3d4560', Math.max(.05, .03 * z), al); D.plaque(x, y, .26 * z, .07 * z, '#59607a', al, .02 * z); Dc.plume(X, Y, z, { al, rot: -a }, (g, p) => { g.fillStyle = '#fff0b0'; g.beginPath(); g.arc(0, -.05, .085, 0, 7); g.fill(); p('M-.05 .15 C-.05 .19 .05 .19 .05 .15 L.20 -.05 C.21 -.08 .20 -.09 .18 -.09 H-.18 C-.20 -.09 -.21 -.08 -.20 -.05 Z', [o.c || '#e8503a', '#b2301f', .18, -.08]); }); } return [X, Y]; },
  /* a helium balloon on a string of l metres tied at (x, y); th = tilt in degrees, positive = it goes to the right. Gives back its middle */
  ballon(x, y, z, l, th, o = {}) { const a = Ph.rad(th), al = o.al ?? 1, L_ = l + .20, X = x + L_ * z * Math.sin(a), Y = y + L_ * z * Math.cos(a); if (al > .01) { D.ligne([[x, y], [x + l * z * Math.sin(a), y + l * z * Math.cos(a)]], '#59607a', Math.max(.035, .014 * z), al); Dc.plume(X, Y, z, { al, rot: -a }, (g, p) => { const c = o.c || '#c9187a'; p('M0 -.19 L-.035 -.235 H.035 Z', sombre(c, .15)); p('M0 -.20 C-.09 -.17 -.165 -.05 -.165 .04 C-.165 .15 -.09 .21 0 .21 C.09 .21 .165 .15 .165 .04 C.165 -.05 .09 -.17 0 -.20 Z', [clair(c, .22), sombre(c, .10), .21, -.2]); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(-.07, .10, .028, .055, -.5, 0, 7); g.fill(); }); } return [X, Y]; },
  /* a glass cup on (x, y) = the middle of its bottom, w = its width in units; the surface of the coffee tilts by th degrees, positive = higher on the left */
  tasse(x, y, w, th, o = {}) { const al = o.al ?? 1, d = .40 * Math.tan(Ph.rad(th)), h = .62; Dc.plume(x, y, w, { al }, (g, p) => { p('M.42 .74 C.72 .78 .72 .26 .38 .28', null, '#aebfd6', .08); p(`M-.36 .06 H.36 L.40 ${h - d} L-.40 ${h + d} Z`, ['#7a4a26', '#4c2a12', h, .05]); p(`M-.40 ${h + d} L.40 ${h - d}`, null, '#b98352', .035); p('M-.47 .98 L-.40 .06 C-.39 .02 -.37 0 -.33 0 H.33 C.37 0 .39 .02 .40 .06 L.47 .98', null, '#8fa6c4', .05); }); }
};
