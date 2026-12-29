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
};
