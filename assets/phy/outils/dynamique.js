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
  tasse(x, y, w, th, o = {}) { const al = o.al ?? 1, d = .40 * Math.tan(Ph.rad(th)), h = .62; Dc.plume(x, y, w, { al }, (g, p) => { p('M.42 .74 C.72 .78 .72 .26 .38 .28', null, '#aebfd6', .08); p(`M-.36 .06 H.36 L.40 ${h - d} L-.40 ${h + d} Z`, ['#7a4a26', '#4c2a12', h, .05]); p(`M-.40 ${h + d} L.40 ${h - d}`, null, '#b98352', .035); p('M-.47 .98 L-.40 .06 C-.39 .02 -.37 0 -.33 0 H.33 C.37 0 .39 .02 .40 .06 L.47 .98', null, '#8fa6c4', .05); }); },
  /* ================= currents and wind, from above =================
     someone swimming, 1.8 m long, seen from above, head towards o.rot (radians); z = units for one metre, o.p = phase of the arms (radians), o.dos = 1 floating on the back, arms out, o.c = colour of the cap */
  nageur(x, y, z, o = {}) {
    const q = o.p || 0, k = o.peau || '#d99a6c'; if ((o.al ?? 1) < .01) return; Dc.plume(x, y, z, { rot: o.rot || 0, al: o.al ?? 1 }, (g, p) => {
      if (!o.dos) { g.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(-1.02 - .10 * i, .10 * Math.sin(q * 3 + i * 2), .13 - .018 * i, 0, 7); g.fill(); } } const j = o.dos ? .16 : .05 * Math.sin(q * 3); p(`M-.28 .08 L-.95 ${.09 + j} M-.28 -.08 L-.95 ${-.09 - (o.dos ? j : -j)}`, null, k, .13);
      for (const s of [1, -1]) { const a = q + (s > 0 ? 0 : Math.PI), h = o.dos ? [.52, s * .82] : [.34 + .66 * Math.cos(a), s * (.24 + .13 * Math.abs(Math.sin(a)))], e = o.dos ? [.42, s * .5] : [.34 + .33 * Math.cos(a), s * (.30 + .16 * Math.abs(Math.sin(a)))]; g.globalAlpha *= 1; p(`M.34 ${s * .19} L${e[0]} ${e[1]} L${h[0]} ${h[1]}`, null, o.dos || Math.sin(a) > -.1 ? k : '#b98a78', .105); }
      p('M.38 -.17 C.50 -.12 .50 .12 .38 .17 Z', k); p('M-.40 -.13 C-.2 -.20 .2 -.24 .40 -.19 C.43 -.08 .43 .08 .40 .19 C.2 .24 -.2 .20 -.40 .13 Z', o.maillot || '#243a7a'); p('M-.38 -.02 L.40 -.03 V.03 L-.38 .02 Z', '#ffd23f');
      g.fillStyle = o.c || '#e8503a'; g.beginPath(); g.arc(.62, 0, .155, 0, 7); g.fill(); if (o.dos) { g.fillStyle = k; g.beginPath(); g.ellipse(.58, 0, .115, .125, 0, 0, 7); g.fill(); g.fillStyle = '#23222e'; for (const s of [1, -1]) { g.beginPath(); g.arc(.60, s * .05, .017, 0, 7); g.fill(); } p('M.53 -.035 C.51 -.02 .51 .02 .53 .035', null, '#8a4a34', .018); } else p('M.50 -.10 C.55 -.04 .55 .04 .50 .10', null, '#ffffff', .03);
    });
  },
  /* a river seen from above in the rectangle (x, y, w, h), flowing to the right, with a green bank of o.rive units at the top and at the bottom; o.dx = units travelled by the water */
  riviere(x, y, w, h, o = {}) { const e = o.rive ?? .8, n = Math.ceil(w / 1.5) + 1; this.eau(1, { r: [x, y, w, h - 2 * e + .1], dx: o.dx || 0, c: '#9ad2ee' }); for (const s of [-1, 1]) { D.plaque(x, y + s * (h / 2 - e / 2), w, e, '#93c48a', 1, 0); D.plaque(x, y + s * (h / 2 - e), w, .16, '#dcc896', 1, 0); for (let i = 0; i < n; i++) { const X = x - w / 2 + (i + .3 + .5 * hasard(i + s * 9 + 20)) * 1.5, r = .20 + .14 * hasard(i * 3 + s + 7), Y = y + s * (h / 2 - e * .32); if (X < x + w / 2 && X > x - w / 2) { D.ball_([X, Y], r, '#5f9f63', 1); D.ball_([X - r * .25, Y + r * .25], r * .55, '#7db77c', 1); } } } },
  /* a small propeller plane seen from above, 8 m long and 11 m wide, nose to rot; l = its length in units, t turns the propeller */
  cessna(x, y, l, rot = 0, o = {}) { Dc.plume(x, y, l / 8, { rot, al: o.al ?? 1 }, (g, p) => { const c = o.c || '#ffffff', b = o.c2 || '#d8322a'; p('M1.5 5.5 C1.9 5.5 1.9 -5.5 1.5 -5.5 L.35 -5.3 C.2 -5.3 .1 -5.1 .1 -4.8 V4.8 C.1 5.1 .2 5.3 .35 5.3 Z', [clair(c, .1), sombre(c, .12), 5.5, -5.5], '#7b849a', .06); p('M-3.4 1.7 C-3.1 1.7 -3.0 -1.7 -3.4 -1.7 L-4.1 -1.6 V1.6 Z', [clair(c, .1), sombre(c, .12), 1.7, -1.7], '#7b849a', .06); p('M3.6 0 C3.5 .5 3 .62 2.4 .62 L-.6 .58 L-4.2 .16 V-.16 L-.6 -.58 L2.4 -.62 C3 -.62 3.5 -.5 3.6 0 Z', [clair(c, .15), sombre(c, .18), .6, -.6], '#7b849a', .06); p('M2.1 .5 C2.35 .3 2.35 -.3 2.1 -.5 L1.3 -.52 V.52 Z', '#3a5075'); p('M-.6 .3 L-4.1 .1 V-.1 L-.6 -.3 Z', b); p('M1.45 5.45 L.2 5.25 V4.4 L1.72 4.4 Z M1.45 -5.45 L.2 -5.25 V-4.4 L1.72 -4.4 Z', b); g.fillStyle = 'rgba(90,100,120,.30)'; g.beginPath(); g.ellipse(3.72, 0, .10, 1.0, 0, 0, 7); g.fill(); }); },

  /* ================= things that turn, from above =================
     the fading trail of something that turns: the last o.len radians (positive = counterclockwise motion) of the circle of radius r around (x, y), up to the angle a (radians) */
  trainee(x, y, r, a, o = {}) { const n = 16, l = o.len ?? 1.2, al = o.al ?? 1, P = q => [x + r * Math.cos(q), y + r * Math.sin(q)]; if (al < .01 || Math.abs(l) < .02) return; for (let i = 0; i < n; i++) { const q0 = a - l * (1 - i / n), M = []; for (let j = 0; j <= 14; j++) M.push(P(L(q0, a, j / 14))); D.ligne(M, o.c || '#ffffff', (o.w || .14) * (.5 + .5 * i / n), al * (o.k ?? 1.5) / n); } },
  /* a hammer (ball, wire, handle) from above: the ball is at (x, y), the handle 1.22 m behind it, against rot (radians) */
  marteau(x, y, z, rot = 0, al = 1) { Dc.plume(x, y, z, { rot, al }, (g, p) => { p('M0 0 L-1.02 0', null, '#4b5266', .022); p('M-1.02 0 L-1.16 .075 V-.075 Z', null, '#2f3448', .032); g.fillStyle = 'rgba(27,22,51,.22)'; g.beginPath(); g.arc(.03, -.04, .10, 0, 7); g.fill(); p('M.095 0 A.095 .095 0 1 1 -.095 0 A.095 .095 0 1 1 .095 0 Z', ['#9aa3b8', '#3a4056', .095, -.095]); g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.arc(-.03, .035, .022, 0, 7); g.fill(); }); },
  /* a hammer thrower from above. (x, y) = the axis of the turn, z = units for one metre, rot = direction of the hammer (radians), o.r = distance from the axis to the ball in metres, o.tenu = 0: the hammer is gone */
  lanceuse(x, y, z, rot = 0, o = {}) {
    const al = o.al ?? 1, r = o.r || 1.8, k = '#e3ad86', c = o.c || '#d8322a'; if (al < .01) return; if (o.tenu !== 0) this.marteau(x + r * z * Math.cos(rot), y + r * z * Math.sin(rot), z, rot, al);
    Dc.plume(x, y, z, { rot, al }, (g, p) => {
      g.fillStyle = 'rgba(27,22,51,.16)'; g.beginPath(); g.ellipse(-.10, -.05, .36, .34, 0, 0, 7); g.fill(); for (const s of [1, -1]) { g.fillStyle = '#f4f6fb'; g.beginPath(); g.ellipse(.04, s * .15, .15, .058, s * .15, 0, 7); g.fill(); g.strokeStyle = '#8d96a8'; g.lineWidth = .012; g.stroke(); }
      g.fillStyle = '#2b2f45'; g.beginPath(); g.ellipse(-.10, 0, .17, .20, 0, 0, 7); g.fill(); for (const s of [1, -1]) { p(`M-.17 ${s * .22} L.18 ${s * .13} L.56 0`, null, k, .092); p(`M-.17 ${s * .22} L.02 ${s * .175}`, null, sombre(c, .08), .125); }
      p('M-.36 -.10 C-.36 -.24 -.24 -.29 -.13 -.27 C-.04 -.24 -.03 .24 -.13 .27 C-.24 .29 -.36 .24 -.36 .10 Z', [clair(c, .10), sombre(c, .10), .28, -.28]); p('M-.33 -.05 V.05', null, '#ffffff', .035); g.fillStyle = '#f4f6fb'; g.beginPath(); g.arc(.57, 0, .066, 0, 7); g.fill(); g.strokeStyle = '#aab2c2'; g.lineWidth = .014; g.stroke();
      const h = o.cheveux || '#5a3a24'; p('M-.36 0 C-.46 .05 -.56 .02 -.60 -.05', null, h, .07); g.fillStyle = k; g.beginPath(); g.ellipse(-.17, 0, .10, .098, 0, 0, 7); g.fill(); g.fillStyle = h; g.beginPath(); g.ellipse(-.23, 0, .128, .118, 0, 0, 7); g.fill(); g.fillStyle = clair(h, .14); g.beginPath(); g.ellipse(-.25, .035, .06, .04, .3, 0, 7); g.fill();
    });
  },
  /* the throwing circle from above on grass, in the rectangle (0, 0, w, h): (x, y) = middle of the circle, z = units for one metre, o.vers = direction of the field in degrees, o.cage = 0 without the net */
  aire(x, y, z, w, h, o = {}) {
    const a0 = o.vers || 0; D.plaque(0, 0, w, h, '#a9d18e', 1, 0); const P = (r, a) => Ph.pol(x, y, r * z, a0 + a); for (let i = -9; i <= 9; i++) { if (i % 2) continue; const q = i * 1.7 * z, u = Ph.rad(a0), F = 60, A = [x + q * Math.cos(u) - F * -Math.sin(u), y + q * Math.sin(u) - F * Math.cos(u)], B = [x + q * Math.cos(u) + F * -Math.sin(u), y + q * Math.sin(u) + F * Math.cos(u)]; D.ligne([A, B], '#b4d99b', 1.7 * z, .8); }
    for (const s of [-1, 1]) D.ligne([P(1.07, s * 17.46), P(60, s * 17.46)], '#ffffff', .05 * z + .02, .95); D.ball_([x, y], 1.62 * z, '#c9ccd6', 1); D.ball_([x, y], 1.115 * z, '#ffffff', 1); D.ball_([x, y], 1.045 * z, '#dcdfe8', 1); D.ligne([P(1.115, 90), P(1.62, 90)], '#ffffff', .05 * z, 1); D.ligne([P(1.115, -90), P(1.62, -90)], '#ffffff', .05 * z, 1);
    if (o.cage !== 0) { const Q = [P(4.9, 47), P(3.9, 78), P(3.75, 115), P(3.6, 150), P(3.6, 210), P(3.75, 245), P(3.9, 282), P(4.9, 313)]; D.ligne(Q, '#ffffff', .05, .95, { tirets: 1 }); D.ligne(Q, '#59607a', .03, .7); for (const q of Q) { D.ball_([q[0] + .03, q[1] - .04], .115 * z, 'rgba(27,22,51,.2)', 1); D.ball_(q, .10 * z, '#59607a', 1); } }
  },
  /* a carousel horse from above, 1.3 m long, its head towards rot; o.c = saddle and harness, o.robe = its coat, o.enfant = 1: a child on it (o.haut = the colour of the shirt) */
  cheval(x, y, z, rot = 0, o = {}) {
    const al = o.al ?? 1, b = o.robe || '#fbf6ea', c = o.c || '#c9187a'; if (al < .01) return; Dc.plume(x, y, z, { rot, al }, (g, p) => { const e = (X, Y, a, q, f, r = 0) => { g.fillStyle = f; g.beginPath(); g.ellipse(X, Y, a, q, r, 0, 7); g.fill(); };
      e(.02, -.05, .62, .20, 'rgba(27,22,51,.16)'); p('M-.44 0 C-.58 .06 -.66 -.05 -.74 .02', null, sombre(b, .32), .085); for (const s of [1, -1]) { e(.36, s * .15, .12, .045, sombre(b, .12), s * -.3); e(-.34, s * .15, .12, .045, sombre(b, .12), s * .3); }
      e(-.02, 0, .46, .185, b); p('M.32 .11 L.62 .062 V-.062 L.32 -.11 Z', b); e(.68, 0, .145, .072, b); e(.79, 0, .05, .055, sombre(b, .14)); p('M.30 0 L.62 0', null, sombre(b, .42), .055); p('M.58 .055 L.52 .115 L.625 .075 Z M.58 -.055 L.52 -.115 L.625 -.075 Z', b, sombre(b, .3), .012); p('M.70 -.075 V.075 M.36 -.115 V.115', null, c, .032); p('M-.17 -.20 H.12 C.15 -.20 .15 .20 .12 .20 H-.17 C-.20 .20 -.20 -.20 -.17 -.20 Z', c, sombre(c, .2), .014); p('M-.145 -.20 V.20 M.095 -.20 V.20', null, '#ffd23f', .022);
      if (o.enfant) { const h = o.haut || '#1f55e0'; for (const s of [1, -1]) { p(`M-.02 ${s * .06} L.13 ${s * .20}`, null, '#3a4a78', .082); p(`M-.05 ${s * .135} L.20 ${s * .03}`, null, '#e3ad86', .05); } e(-.06, 0, .085, .165, h); e(-.03, 0, .10, .098, '#e3ad86'); e(-.06, 0, .108, .102, o.cheveux || '#3a2617'); }
      e(.235, 0, .038, .038, '#b07a00'); e(.235, 0, .022, .022, '#ffd23f'); });
  },
  /* a merry-go-round of 6 m of radius from above: (x, y) = its axis, z = units for one metre, a = how far it has turned (radians). o.montre = [[r in m, angle, {horse}], ...] the horses to look at, the others are pale; o.toit = opacity of the striped roof, o.sous = () => something drawn on the floor, under those horses */
  manege(x, y, z, a, o = {}) {
    const g = D.g, sec = (r0, r1, n, C, k = 0) => { for (let i = 0; i < n; i++) { const q0 = -(a + k + i * 2 * Math.PI / n), q1 = q0 - 2 * Math.PI / n - .004; g.fillStyle = C[i % C.length]; g.beginPath(); g.arc(D.X(x), D.Y(y), r1 * z * D.u, q0, q1, true); g.arc(D.X(x), D.Y(y), r0 * z * D.u, q1, q0, false); g.closePath(); g.fill(); } }; const al = o.al ?? 1, t = o.toit || 0; if (al < .01) return;
    D.groupe(al, () => { D.ball_([x + .07 * z, y - .14 * z], 6.12 * z, 'rgba(27,22,51,.18)', 1); if (t < .995) { D.ball_([x, y], 6.08 * z, '#b07a00', 1); D.ball_([x, y], 5.98 * z, '#ffe28a', 1); sec(1.5, 5.82, 24, ['#e8c796', '#dfba84']); D.ring(x, y, 4.0 * z, 1, '#cfa468', .03); D.ring(x, y, 1.9 * z, 1, '#cfa468', .03);
      const M = o.montre || [], loin = (r, q) => M.every(m => Math.abs(m[0] - r) > .5 || Math.abs(mod(m[1] - q + Math.PI, 2 * Math.PI) - Math.PI) > .3); for (const [r, n] of [[5, 10], [3, 6]]) for (let i = 0; i < n; i++) { const q = i * 2 * Math.PI / n; if (loin(r, q)) this.cheval(x + r * z * Math.cos(a + q), y + r * z * Math.sin(a + q), z, a + q + Math.PI / 2, { al: o.pale ?? .55, c: ['#8a93a8', '#a58fc0', '#8fb0a0'][i % 3] }); }
      sec(0, 1.5, 12, ['#8f2f6b', '#f6d9a0']); D.ball_([x, y], 1.05 * z, '#fff6dd', 1); sec(0, .95, 8, ['#c9187a', '#e9629f']); D.ball_([x, y], .22 * z, '#ffd23f', 1); if (o.sous) o.sous(); for (const [r, q, h] of M) if (r > 0) this.cheval(x + r * z * Math.cos(a + q), y + r * z * Math.sin(a + q), z * (h.k || 1), a + q + Math.PI / 2, h); }
      if (t > .01) D.groupe(t, () => { sec(0, 6.35, 20, ['#d8322a', '#fff8ea']); D.ring(x, y, 6.35 * z, 1, '#b07a00', .06 * z + .04); D.ring(x, y, 3.2 * z, .5, '#b07a00', .03); D.ball_([x, y], .5 * z, '#b07a00', 1); D.ball_([x - .08 * z, y + .1 * z], .3 * z, '#ffd23f', 1); }); });
  },
  /* the drum of a washing machine cut open: (x, y) = its axis, z = units for one metre, r = .25 m, a = how far it has turned (radians); the tub around it has .33 m. o.linge = 1: the clothes pressed against the wall, o.trous = [angles of extra holes], o.eau = [[angle at the start, time since the start 0..1], ...] drops that leave through a hole */
  tambour(x, y, z, a, o = {}) {
    const al = o.al ?? 1, R = .25, n = 12; if (al < .01) return; const g = D.g, Q = (r, q) => [x + r * z * Math.cos(q), y + r * z * Math.sin(q)], arc = (r, q0, q1, k = 24) => Array.from({ length: k + 1 }, (_, i) => Q(r, L(q0, q1, i / k)));
    D.groupe(al, () => { D.ball_([x, y], .355 * z, '#7d879b', 1); D.ball_([x, y], .335 * z, '#dfe8f2', 1); D.ligne([...arc(.335, -Math.PI / 2 - .95, -Math.PI / 2 + .95)], '#8ec9ea', 0, .9, { ferme: 1, plein: '#8ec9ea' }); D.ball_([x, y], .258 * z, '#8d96a8', 1); D.ball_([x, y], .242 * z, '#e3e8f1', 1); D.ball_([x, y], .150 * z, '#d3dae6', 1); D.ring(x, y, .150 * z, 1, '#bcc5d5', .006 * z); for (let i = 0; i < 6; i++) D.ball_(Q(.095, a + i * Math.PI / 3), .010 * z, '#aeb8ca', 1); D.ball_([x, y], .034 * z, '#aeb8ca', 1); D.ball_([x, y], .018 * z, '#8d96a8', 1);
      for (let i = 0; i < n; i++) { const q = a + i * 2 * Math.PI / n; D.ligne([Q(.236, q), Q(.264, q)], '#dfe8f2', .020 * z, 1); }
      for (let i = 0; i < 3; i++) { const q = a + (i + .25) * 2 * Math.PI / 3; D.ligne([Q(.243, q - .13), Q(.205, q), Q(.243, q + .13)], '#aab2c2', 0, 1, { ferme: 1, plein: '#aab2c2' }); }
      if (o.linge) { const C = ['#3f6fc4', '#d9534a', '#f3f1ea', '#e8b23a', '#4c9a6a', '#7a5fb0', '#e9e6f2', '#3f8fa8', '#c9187a']; for (let i = 0; i < 9; i++) { const q0 = a + i * 2 * Math.PI / 9 + .10, w = .60 + .16 * hasard(i + 3), e = .060 + .026 * hasard(i + 11), P = arc(.241, q0, q0 + w, 14), I = []; for (let j = 0; j <= 14; j++) { const s = 1 - j / 14; I.push(Q(.241 - e * Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, s))), .55) * (1 + .16 * Math.sin(s * 9 + i * 2)), q0 + w * s)); } D.ligne([...P, ...I], C[i], 0, 1, { ferme: 1, plein: C[i] }); D.ligne(I.slice(3, 12), sombre(C[i], .18), .006 * z, .8); } }
      for (const [q, s] of o.eau || []) { const d = Math.sqrt(.33 * .33 - R * R) * Math.min(1, s), c = Q(R + .012, q), p = [c[0] - d * z * Math.sin(q), c[1] + d * z * Math.cos(q)]; if (s <= 1) { D.ligne([[p[0] + .034 * z * Math.sin(q), p[1] - .034 * z * Math.cos(q)], p], '#1f8fd0', .017 * z, 1); D.ball_(p, .0135 * z, '#1f8fd0', 1); } else D.ball_(p, .016 * z * (1 - (s - 1) / .4), '#5fb8e8', Math.max(0, 1 - (s - 1) / .4)); } });
    return { bord: Q(R, 0) };
  },
  /* a front-loading washer cut open to show its drum: (x, y) = the axis of the drum, z = units for one metre (.68 m wide, .92 m high); o.txt = what the display says; the rest goes to tambour */
  laveuse(x, y, z, a, o = {}) { const al = o.al ?? 1, w = .74, b = -.45, h = .98; if (al < .01) return; D.plaque(x, y + (b + .005) * z, w * z * 1.03, .03 * z, 'rgba(27,22,51,.22)', al, .01 * z); for (const s of [-1, 1]) D.plaque(x + s * .28 * z, y + (b + .012) * z, .07 * z, .035 * z, '#3d4560', al, .008 * z); D.plaque(x, y + (b + .025 + h / 2) * z, w * z, h * z, '#b9c1d1', al, .035 * z); D.plaque(x, y + (b + .025 + h / 2) * z, (w - .012) * z, (h - .012) * z, '#f7f8fb', al, .03 * z); D.plaque(x, y + .462 * z, (w - .012) * z, .125 * z, '#e4e8f0', al, .02 * z); D.plaque(x - .245 * z, y + .462 * z, .19 * z, .085 * z, '#f7f8fb', al, .012 * z); D.plaque(x - .245 * z, y + .438 * z, .07 * z, .010 * z, '#aab2c2', al, .004 * z); const X = x + .30 * z, Y = y + .462 * z; D.ball_([X, Y], .040 * z, '#aab2c2', al); D.ball_([X, Y], .032 * z, '#ffffff', al); D.ligne([[X, Y], [X + .02 * z, Y + .02 * z]], '#59607a', .008 * z, al); D.plaque(x + .055 * z, y + .462 * z, .37 * z, .085 * z, '#1f2436', al, .012 * z); if (o.txt) D.big(o.txt, x + .055 * z, y + .462 * z, o.size || .046 * z, al, { c: '#8ff0c0', w: 700, note: false }); this.tambour(x, y, z, a, o); },

  /* ================= rides =================
     draws f() narrowed (k = 0 to 1) from left to right around the height line x, for something seen at an angle */
  etroit(x, k, f) { const g = D.g, X = D.X(x); g.save(); g.translate(X, 0); g.scale(k, 1); g.translate(-X, 0); f(); g.restore(); },
  /* the seat of a swing ride: (x, y) = the end of its chain, z = units for one metre, o.rot = tilt in radians (positive = its bottom to the right), o.qui = who sits in it (0-7), null = empty, o.c = colour. Seen in profile, going to the right (o.sens = -1: to the left, o.k = narrowed), or from behind with o.dos = 1 */
  siege(x, y, z, o = {}) {
    const al = o.al ?? 1, c = o.c || '#1f6fd0', g = D.g; if (al < .01) return; const X = D.X(x), Y = D.Y(y); g.save(); g.translate(X, Y); g.rotate(-(o.rot || 0)); if (!o.dos) g.scale(o.k ?? 1, 1); g.translate(-X, -Y);
    if (o.dos) { Dc.plume(x, y, z, { al }, (g, p) => { p('M0 0 L-.30 -.42 M0 0 L.30 -.42', null, '#6b7386', .028); p('M-.30 -.40 V-1.02 M.30 -.40 V-1.02', null, '#59607a', .035); if (o.qui != null) { const G = Dc.GENS[o.qui % Dc.GENS.length]; for (const s of [-1, 1]) { p(`M${s * .11} -1.02 L${s * .12} -1.42 L${s * .11} -1.52`, null, G.bas, .135); p(`M${s * .11} -1.52 V-1.58`, null, '#2f3448', .12); p(`M${s * .18} -.58 L${s * .285} -.74 L${s * .30} -.56`, null, G.haut, .085); } p('M-.055 -.44 H.055 V-.30 H-.055 Z', G.peau); p('M-.20 -.48 C-.2 -.42 .2 -.42 .20 -.48 V-.95 H-.20 Z', G.haut); g.fillStyle = G.cheveux; g.beginPath(); g.ellipse(0, -.215, .115, .135, 0, 0, 7); g.fill(); g.fillStyle = G.peau; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * .115, -.24, .02, .035, 0, 0, 7); g.fill(); } } p('M-.27 -.52 C-.27 -.56 -.24 -.58 -.21 -.58 H.21 C.24 -.58 .27 -.56 .27 -.52 V-1.0 C.27 -1.06 .24 -1.08 .2 -1.08 H-.2 C-.24 -1.08 -.27 -1.06 -.27 -1.0 Z', [clair(c, .15), sombre(c, .12), -.52, -1.08], sombre(c, .25), .014); p('M-.14 -.70 H.14 M-.14 -.80 H.14', null, sombre(c, .22), .016); }); }
    else { const s = o.sens || 1; Dc.plume(x, y, z, { al, sens: s }, (g, p) => { p('M0 0 L-.26 -.48 M0 0 L.22 -.74', null, '#6b7386', .03); p('M-.26 -.46 L-.22 -1.06 H.24', null, sombre(c, .2), .10); }); if (o.qui != null) Dc.perso(x - s * .06 * z, y - 1.54 * z, z, { qui: o.qui, pose: 'assis', hanche: [0, .60], sens: s, ombre: 0, al }); Dc.plume(x, y, z, { al, sens: s }, (g, p) => { p('M-.26 -.46 L-.22 -1.06 H.24', null, c, .055); if (o.qui != null) p('M.22 -.74 L-.10 -.80', null, '#ffd23f', .035); }); }
    g.restore();
  },
  /* a tower swing ride, seen from a little above: (x, y) = the middle of its crown, z = units for one metre, a = how far it has turned (radians), th = angle of the chains (degrees). o.r0 = 12 m radius of the crown, o.l = 11 m of chain, o.n = 12 seats, o.vides = [numbers of the empty seats], o.zs = units for one metre of the seats, which are drawn larger, o.bas = height of the bottom of the tower on the picture. Gives back [[X, Y, depth, tilt], ...], the ends of the chains */
  chaises(x, y, z, a, th, o = {}) {
    const al = o.al ?? 1, r0 = o.r0 || 12, l = o.l || 11, n = o.n || 12, k = o.k ?? .17, zs = o.zs || z * 2.3, q = Ph.rad(th), C = ['#1f6fd0', '#e8a11c', '#d8322a', '#12884f'], S = []; if (al < .01) return S; for (let i = 0; i < n; i++) { const f = a + i * 2 * Math.PI / n, c = Math.cos(f), s = Math.sin(f), r = r0 + l * Math.sin(q), P0 = [x + r0 * z * c, y + k * r0 * z * s], P1 = [x + r * z * c, y - l * z * Math.cos(q) + k * r * z * s]; S.push([P1[0], P1[1], s, Math.atan2(P1[0] - P0[0], P0[1] - P1[1]), P0, i]); }
    const un = ([X, Y, s, rot, P0, i]) => { D.ligne([P0, [X, Y]], '#59607a', Math.max(.03, .10 * z), al); this.siege(X, Y, zs * (1 - .12 * s), { rot, sens: s > 0 ? -1 : 1, k: Math.max(.35, Math.abs(s)), qui: (o.vides || []).includes(i) ? null : i % 8, c: C[i % 4], al }); }, bas = o.bas ?? D.bords.b - 1, W = 1.6 * z;
    for (const q of [...S].filter(q => q[2] > 0).sort((a, b) => b[2] - a[2])) un(q);
    D.groupe(al, () => { D.plaque(x, (y + bas) / 2, 2 * W, y - bas, '#c9d0de', 1, 0); D.plaque(x - W * .55, (y + bas) / 2, W * .9, y - bas, '#e6eaf2', 1, 0); for (let Y = y - 2.6 * z; Y > bas; Y -= 3.2 * z) { const B = (h, s) => { const m = Math.max(bas, h), k = (Y - m) / (Y - h || 1); return [x + W * s * (h < bas ? 2 * k - 1 : 1) * 1, m]; }, M = Y - 1.6 * z; D.ligne(M < bas ? [[x - W, Y], B(M, 1)] : Y - 3.2 * z < bas ? [[x - W, Y], [x + W, M], [x + W - 2 * W * (M - bas) / (1.6 * z), bas]] : [[x - W, Y], [x + W, M], [x - W, Y - 3.2 * z]], '#9aa5bb', .035, 1); }
      const el = (r, h, c) => { const E = []; for (let i = 0; i <= 60; i++) { const f = i * Math.PI / 30; E.push([x + r * z * Math.cos(f), y + h * z + k * r * z * Math.sin(f)]); } D.ligne(E, c, 0, 1, { ferme: 1, plein: c }); }; el(r0 + .5, -.9, '#8a1c16'); el(r0 + .5, 0, '#d8322a'); el(r0 - 1.2, .25, '#f6d9a0'); for (let i = 0; i < 12; i++) { const f = a + i * Math.PI / 6; D.ligne([[x, y + 2.2 * z], [x + r0 * z * Math.cos(f), y + k * r0 * z * Math.sin(f)]], '#b07a00', .10 * z + .015, 1); } el(3.2, .9, '#e8a11c'); el(2.2, 2.2, '#ffd23f'); D.ligne([[x, y + 2.2 * z], [x, y + 6.5 * z]], '#59607a', .25 * z, 1); D.ball_([x, y + 6.7 * z], .55 * z, '#d8322a', 1); });
    for (const q of [...S].filter(q => q[2] <= 0).sort((a, b) => b[2] - a[2])) un(q); return S;
  },
  /* a mitten lying flat, seen from above: (x, y) = its middle, z = its length in units, the fingers towards rot; o.sens = -1: mirrored, the fingers to the left */
  mitaine(x, y, z, rot = 0, o = {}) { const c = o.c || '#d8322a'; Dc.plume(x, y, z, { rot, sens: o.sens, al: o.al ?? 1 }, (g, p) => { p('M-.28 -.21 C0 -.23 .30 -.27 .45 -.12 C.54 0 .50 .15 .36 .21 C.20 .25 0 .23 -.28 .21 Z', c, sombre(c, .22), .02); p('M-.12 .19 C-.02 .30 .06 .46 .19 .43 C.29 .40 .26 .27 .17 .20 Z', c, sombre(c, .22), .02); p('M-.50 -.235 H-.27 V.235 H-.50 C-.53 .235 -.53 -.235 -.50 -.235 Z', '#ffffff', '#aab2c2', .02); p('M-.44 -.22 V.22 M-.36 -.22 V.22', null, '#c9cedb', .02); g.strokeStyle = '#ffffff'; g.lineWidth = .025; for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; g.beginPath(); g.moveTo(.12 - .11 * Math.cos(a), -.11 * Math.sin(a)); g.lineTo(.12 + .11 * Math.cos(a), .11 * Math.sin(a)); g.stroke(); } }); },
  /* the Rotor from above: a cylinder of 2.4 m of radius that turns with n people against its wall; (x, y) = its axis, z = units for one metre, a = how far it has turned */
  rotorHaut(x, y, z, a, o = {}) { const al = o.al ?? 1, n = o.n || 8, R = 2.4; if (al < .01) return; D.groupe(al, () => { D.ball_([x + .05 * z, y - .08 * z], (R + .26) * z, 'rgba(27,22,51,.2)', 1); D.ball_([x, y], (R + .24) * z, '#8a5a2e', 1); D.ball_([x, y], (R + .06) * z, '#e8c796', 1); D.ball_([x, y], R * z, '#f4ead6', 1); const g = D.g; for (let i = 0; i < 16; i++) { const q = -(a + i * Math.PI / 8); g.fillStyle = i % 2 ? '#d8322a' : '#ffd23f'; g.beginPath(); g.arc(D.X(x), D.Y(y), (R + .23) * z * D.u, q, q - Math.PI / 8 - .004, true); g.arc(D.X(x), D.Y(y), (R + .07) * z * D.u, q - Math.PI / 8, q, false); g.fill(); } D.ligne([MCP(x, y, R * z, a), MCP(x, y, R * z, a + Math.PI)], '#e3d3b4', .04 * z, 1); D.ligne([MCP(x, y, R * z, a + 1.571), MCP(x, y, R * z, a + 4.712)], '#e3d3b4', .04 * z, 1);
    for (let i = 0; i < n; i++) { const q = a + i * 2 * Math.PI / n, G = Dc.GENS[i % Dc.GENS.length], p = MCP(x, y, (R - .16) * z, q); Dc.plume(...p, z, { rot: q + Math.PI }, (g, pp) => { const e = (X, Y, a, b, f) => { g.fillStyle = f; g.beginPath(); g.ellipse(X, Y, a, b, 0, 0, 7); g.fill(); }; for (const s of [-1, 1]) { e(.24, s * .10, .13, .055, G.pied); e(-.02, s * .30, .055, .14, G.haut); e(-.02, s * .43, .045, .05, G.peau); } e(0, 0, .13, .25, G.haut); e(.03, 0, .10, .10, G.peau); e(-.005, 0, .115, .112, G.cheveux); }); } }); function MCP(X, Y, r, q) { return [X + r * Math.cos(q), Y + r * Math.sin(q)]; } },
  /* the Rotor cut open, from the side: (x, y) = the middle of the floor when it is up, z = units for one metre, a = how far it has turned, o.bas = how far the floor has dropped (m), o.gens = [[angle, who, how far this person has slid down (m), height (m)], ...]. Gives back [[X, Y of the middle of the body, cos of the angle], ...] */
  rotorCote(x, y, z, a, o = {}) {
    const al = o.al ?? 1, R = 2.4, h = 2.9, b = o.bas || 0, S = []; if (al < .01) return S; D.groupe(al, () => { const y1 = y + h * z, y0 = y - 1.35 * z; D.plaque(x, (y0 + y1) / 2, 2 * R * z, y1 - y0, '#f0e2c6', 1, 0); const N = 24; for (let i = 0; i < N; i++) { const q = a + i * 2 * Math.PI / N, q2 = q + Math.PI / N; if (Math.sin(q) < 0 && Math.sin(q2) < 0) continue; const X0 = x + R * z * Math.cos(Math.sin(q) < 0 ? (Math.cos(q) > 0 ? 0 : Math.PI) : q), X1 = x + R * z * Math.cos(Math.sin(q2) < 0 ? (Math.cos(q2) > 0 ? 0 : Math.PI) : q2); D.plaque((X0 + X1) / 2, (y0 + y1) / 2, Math.abs(X1 - X0), y1 - y0, i % 6 ? '#e6d2ac' : '#e9a99a', 1, 0); }
      D.plaque(x, y1 - .16 * z, 2 * R * z, .32 * z, '#d8322a', 1, 0); D.plaque(x, y1 - .36 * z, 2 * R * z, .07 * z, '#ffd23f', 1, 0); const Y = y - b * z, E = []; for (let i = 0; i <= 40; i++) { const q = i * Math.PI / 20; E.push([x + R * z * Math.cos(q), Y + .10 * z * Math.sin(q)]); } D.plaque(x, Y - .09 * z, 2 * R * z, .18 * z, '#7a4a26', 1, 0); D.ligne(E, '#a8763f', 0, 1, { ferme: 1, plein: '#a8763f' });
      for (const [q0, qui, d, ht] of (o.gens || []).map(q => q).sort((u, w) => Math.sin(a + w[0]) - Math.sin(a + u[0]))) { const zz = z * (ht || 1.72) / 1.72, q = a + q0, c = Math.cos(q), s = Math.sin(q), X = x + (R - .17) * z * c, Yp = y - (d || 0) * z + .02 * z; const f = s < -.02 ? Math.max(0, 1 + s * 6) : 1; if (f > .02) { if (Math.abs(c) > .62) this.etroit(X, Math.max(.5, Math.abs(c)), () => Dc.perso(X, Yp, zz, { qui, sens: c > 0 ? -1 : 1, pose: { t: -3, te: 2, b1: [-24, -20], b2: [-30, -26], j1: [6, 2], j2: [2, -2] }, ombre: 0, al: f })); else this.etroit(X, Math.max(.55, Math.abs(s)), () => Dc.face(X, Yp, zz, { qui, ombre: 0, al: f, bras: .5 })); } S.push([X, Yp + .95 * zz, c, q0]); }
      for (const s of [-1, 1]) D.plaque(x + s * (R + .07) * z, (y0 + y1) / 2, .14 * z, y1 - y0 + .1 * z, '#8a5a2e', 1, .02 * z); }); return S;
  },

  /* ================= loops and hills =================
     a track made of points in metres, P = [[x, y], ...]. Gives { P, L: length, at(s) = [x, y, direction in radians], k(s) = curvature (1 / radius, positive = turning left), temps(v0, { v }) = a function t => s for something that slides without friction from s = 0 with the speed v0 (o.v = constant speed) } */
  voie(P) {
    const S = [0]; for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const Ls = S[S.length - 1], A = []; for (let i = 0; i < P.length - 1; i++) { let a = Math.atan2(P[i + 1][1] - P[i][1], P[i + 1][0] - P[i][0]); if (i) while (a - A[i - 1] > Math.PI) a -= 2 * Math.PI; if (i) while (a - A[i - 1] < -Math.PI) a += 2 * Math.PI; A.push(a); } A.push(A[A.length - 1]);
    const ou = s => { let a = 0, b = S.length - 2; while (a < b) { const m = (a + b + 1) >> 1; if (S[m] <= s) a = m; else b = m - 1; } return a; }, dir = (i, u) => { const m = i + u - .5, j = Math.max(0, Math.min(A.length - 2, Math.floor(m))), f = Math.max(0, Math.min(1, m - j)); return A[j] + (A[j + 1] - A[j]) * f; };
    const at = s => { s = Math.max(0, Math.min(Ls, s)); const i = ou(s), u = (s - S[i]) / (S[i + 1] - S[i] || 1); return [P[i][0] + (P[i + 1][0] - P[i][0]) * u, P[i][1] + (P[i + 1][1] - P[i][1]) * u, dir(i, u)]; }, k = s => (at(s + .4)[2] - at(s - .4)[2]) / (Math.min(Ls, s + .4) - Math.max(0, s - .4));
    const v = (s, v0) => Math.sqrt(Math.max(.05, v0 * v0 - 2 * 9.8 * (at(s)[1] - P[0][1])));
    return { P, L: Ls, at, k, v, temps(v0, o = {}) { const n = Math.ceil(Ls / .1), Q = [0]; for (let i = 1; i <= n; i++) Q.push(Q[i - 1] + Ls / n / (o.v || v((i - .5) * Ls / n, v0))); const f = t => { if (t <= 0) return 0; if (t >= Q[n]) return Ls; let a = 0, b = n - 1; while (a < b) { const m = (a + b + 1) >> 1; if (Q[m] <= t) a = m; else b = m - 1; } return (a + (t - Q[a]) / (Q[a + 1] - Q[a])) * Ls / n; }; f.fin = Q[n]; f.quand = s => { const q = Math.max(0, Math.min(n - 1e-6, s / Ls * n)), i = Math.floor(q); return Q[i] + (Q[i + 1] - Q[i]) * (q - i); }; return f; } };
  },
  /* the points of a loop in metres, from (0, 0) going right to the way out on the ground: rt = its radius at the top, rb = its radius at the bottom (the same = a circle; larger = the shape of a drop) */
  anneau(rt, rb = rt, n = 160) { const kt = 1 / rt, kb = 1 / rb, l = 2 * Math.PI / (kt + kb), h = l / n, P = [[0, 0]]; let x = 0, y = 0, a = 0; for (let i = 0; i < 2 * n; i++) { const s = (i + .5) * h, k = kb + (kt - kb) * (s < l ? s : 2 * l - s) / l; a += k * h / 2; x += Math.cos(a) * h; y += Math.sin(a) * h; a += k * h / 2; P.push([x, y]); } P[2 * n][1] = 0; return P; },
  /* the steel track of a coaster along P (metres), drawn from (x, y) at z units for one metre: a thick beam on the outside (the right-hand side of the motion), short ties, a thin rail. o.c = colour, o.w = size of the beam in metres, o.e = metres between two ties, o.nu = 1 without the beam */
  rails(x, y, z, P, o = {}) {
    const al = o.al ?? 1, c = o.c || '#1f6fd0', w = o.w || .42, d = o.d || .75; if (al < .01) return; const V = P.V || (P.V = this.voie(P)), n = Math.ceil(V.L / (o.e || 1.3)), B = [], R = [], m = Math.ceil(V.L / .5), pt = (s, k) => { const [a, b, q] = V.at(s); return [x + (a + Math.sin(q) * k) * z, y + (b - Math.cos(q) * k) * z]; };
    for (let i = 0; i <= m; i++) { B.push(pt(V.L * i / m, d)); R.push(pt(V.L * i / m, .05)); } D.groupe(al, () => { if (!o.nu) { for (let i = 0; i <= n; i++) D.ligne([pt(V.L * i / n, d), pt(V.L * i / n, .05)], sombre(c, .25), Math.max(.015, .10 * z), 1); D.ligne(B, sombre(c, .18), w * z, 1); D.ligne(B, c, w * z * .62, 1); } D.ligne(R, o.cr || '#3b4256', Math.max(.025, .13 * z), 1); });
  },
  /* one car of a coaster, 2.6 m long, seen from the side, going right, on the rail at (x, y); rot = its tilt (radians). o.qui = [who sits at the back, who sits in front] (null = empty), o.c = colour, o.bras = 1 arms up, o.sous = 1 wheels under the rail too, o.k = 1.3 drawn larger */
  wagonnet(x, y, z, o = {}) {
    const c = o.c || '#d8322a', al = o.al ?? 1; if (al < .01) return; Dc.plume(x, y, z * (o.k || 1), { rot: o.rot || 0, al }, (g, p) => {
      const Q = o.qui || [0, 1]; Q.forEach((q, i) => { const X = [-.78, .28][i]; p(`M${X - .30} .5 L${X - .36} 1.28 C${X - .36} 1.36 ${X - .22} 1.36 ${X - .22} 1.28 L${X - .14} .5 Z`, '#2f3448'); if (q == null) return; const G = Dc.GENS[q % Dc.GENS.length]; p(`M${X - .16} .5 L${X - .18} 1.16 C${X - .14} 1.24 ${X + .06} 1.24 ${X + .09} 1.14 L${X + .14} .5 Z`, G.haut); if (o.bras) p(`M${X - .02} 1.12 L${X + .10} 1.52 L${X + .06} 1.80`, null, G.peau, .09); else p(`M${X - .02} 1.10 L${X + .10} .84 L${X + .34} .84`, null, G.peau, .09); g.fillStyle = G.peau; g.beginPath(); g.arc(X - .02, 1.40, .15, 0, 7); g.fill(); g.fillStyle = G.cheveux; g.beginPath(); g.arc(X - .045, 1.425, .155, .15, 3.7); g.fill(); p(`M${X - .15} 1.20 C${X - .02} 1.30 ${X + .10} 1.20 ${X + .10} 1.0 V.7`, null, '#f2b632', .055); });
      p('M-1.30 .30 H1.18 C1.34 .30 1.42 .42 1.36 .54 C1.24 .80 1.02 .92 .86 .90 C.80 .74 .70 .68 .55 .68 H-1.30 C-1.36 .68 -1.38 .64 -1.38 .58 V.40 C-1.38 .34 -1.36 .30 -1.30 .30 Z', [clair(c, .2), sombre(c, .12), .9, .3]); p('M-1.36 .46 H1.36', null, 'rgba(255,255,255,.7)', .05);
      for (const s of [-.85, .85]) { p(`M${s - .28} .30 H${s + .28} L${s + .2} .14 H${s - .2} Z`, '#4a5168'); if (o.sous) p(`M${s - .03} .2 V-.24`, null, '#4a5168', .07); for (const e of [-.17, .17]) { g.fillStyle = '#23222e'; g.beginPath(); g.arc(s + e, .13, .125, 0, 7); g.fill(); g.fillStyle = '#c6ccd8'; g.beginPath(); g.arc(s + e, .13, .05, 0, 7); g.fill(); } if (o.sous) { g.fillStyle = '#23222e'; g.beginPath(); g.arc(s, -.20, .10, 0, 7); g.fill(); } } });
  },
  /* a train of o.n cars (3) on the track V = Dy.voie(P): its middle is at s metres; (x, y) and z as for rails. The other options go to wagonnet */
  convoi(x, y, z, V, s, o = {}) { const n = o.n || 3, e = 2.85 * (o.k || 1); for (let i = 0; i < n; i++) { const [a, b, q] = V.at(s + ((n - 1) / 2 - i) * e); this.wagonnet(x + a * z, y + b * z, z, { ...o, rot: q, qui: (o.vide || []).includes(i) ? [null, null] : [(2 * i + 1) % 8, (2 * i + 4) % 8] }); } },
  /* one coaster seat and its rider, close up, going right on the rail at (x, y); rot = tilt in radians (Math.PI = upside down). z = units for one metre. o.qui (null = empty), o.rail = metres of rail on each side, o.r = its radius in metres (0 = straight, the centre on the side of the rider), o.sous = opacity of the wheels under the rail, o.harnais = 0 to 1, o.c = colour */
  place(x, y, z, o = {}) {
    const al = o.al ?? 1, c = o.c || '#d8322a', cr = o.cr || '#1f6fd0', g = D.g, X = D.X(x), Y = D.Y(y), l = o.rail ?? 2.2, sous = o.sous || 0, ha = o.harnais ?? 1; if (al < .01) return; g.save(); g.translate(X, Y); g.rotate(-(o.rot || 0)); g.translate(-X, -Y);
    const f = (u, d) => { if (!o.r) return [x + u * z, y - d * z]; const q = u / o.r; return [x + (o.r + d) * Math.sin(q) * z, y + (o.r - (o.r + d) * Math.cos(q)) * z]; }, bande = (d, w, k) => D.ligne(Array.from({ length: 25 }, (_, i) => f(-l + l * i / 12, d)), k, w * z, 1);
    D.groupe(al, () => { for (let u = -l + .2; u <= l; u += .75) D.ligne([f(u, .62), f(u, .05)], sombre(cr, .25), .09 * z, 1); bande(.68, .32, sombre(cr, .18)); bande(.66, .20, cr); bande(.05, .10, '#3b4256');
      Dc.plume(x, y, z, {}, (g, p) => { p('M-.62 .30 H.78 C.86 .30 .88 .36 .84 .42 L.72 .52 H-.62 Z', [clair(c, .15), sombre(c, .15), .52, .3]); for (const s of [-.38, .48]) { p(`M${s - .22} .30 H${s + .22} L${s + .14} .14 H${s - .14} Z`, '#4a5168'); if (sous > .01) { g.save(); g.globalAlpha *= sous; p(`M${s} .22 V-.22`, null, '#4a5168', .07); g.fillStyle = '#23222e'; g.beginPath(); g.arc(s, -.19, .10, 0, 7); g.fill(); g.fillStyle = '#c6ccd8'; g.beginPath(); g.arc(s, -.19, .04, 0, 7); g.fill(); g.restore(); } g.fillStyle = '#23222e'; g.beginPath(); g.arc(s, .13, .13, 0, 7); g.fill(); g.fillStyle = '#c6ccd8'; g.beginPath(); g.arc(s, .13, .055, 0, 7); g.fill(); }
        p('M-.16 .52 H.30 V.62 H-.16 Z', '#59607a'); p('M-.36 .56 L-.42 1.62 C-.42 1.74 -.20 1.74 -.19 1.62 L-.16 .78 H.36 C.42 .78 .44 .64 .36 .62 H-.30 Z', '#2f3448'); });
      if (o.qui != null) Dc.perso(x - .03 * z, y + .24 * z, z, { qui: o.qui, pose: { t: -5, te: 3, b1: [30, 62], b2: [34, 66], j1: [84, 4], j2: [82, 0], ...(o.pose || {}) }, hanche: [0, .62], ombre: 0 });
      if (ha > .01) Dc.plume(x, y, z, { al: ha }, (g, p) => { p('M-.22 1.36 C-.16 1.52 .06 1.50 .10 1.30 L.13 .98', null, '#23222e', .11); p('M-.22 1.36 C-.16 1.52 .06 1.50 .10 1.30 L.13 .98', null, '#f2b632', .06); }); }); g.restore();
  },
  /* a big wheel of 25 m of radius seen from the side: (x, y) = its axle, z = units for one metre, a = how far it has turned (radians), o.n = 42 cabins, o.sol = height of the ground on the picture. Gives back f(i) = the place of cabin i, and draws its cabins in o.c (two colours) */
  roue(x, y, z, a, o = {}) {
    const n = o.n || 42, al = o.al ?? 1, R = 25, K = o.c || ['#1f6fd0', '#e8a11c'], f = i => [x + R * z * Math.cos(a + i * 2 * Math.PI / n), y + R * z * Math.sin(a + i * 2 * Math.PI / n)]; if (al < .01) return f; const sol = o.sol ?? y - 28.5 * z, kc = o.kc || 1.35;
    D.groupe(al, () => { for (const s of [-1, 1]) { D.ligne([[x, y], [x + s * 11 * z, sol]], '#aab3c5', 1.3 * z, 1); D.ligne([[x, y], [x + s * 11 * z, sol]], '#dfe5ee', .7 * z, 1); } D.ligne([[x - 6.4 * z, (y + sol) / 2 - z], [x + 6.4 * z, (y + sol) / 2 - z]], '#c4ccda', .5 * z, 1);
      for (let i = 0; i < n / 2; i++) { const q = a + i * 4 * Math.PI / n; D.ligne([[x, y], [x + (R - .6) * z * Math.cos(q), y + (R - .6) * z * Math.sin(q)]], '#c4ccda', Math.max(.014, .16 * z), 1); } for (const [r, w] of [[R - .6, .5], [R - 3.4, .3]]) D.ring(x, y, r * z, 1, '#eef1f6', Math.max(.03, w * z)); for (let i = 0; i < n; i++) { const q = a + i * 2 * Math.PI / n, u = a + (i + .5) * 2 * Math.PI / n; D.ligne([[x + (R - .6) * z * Math.cos(q), y + (R - .6) * z * Math.sin(q)], [x + (R - 3.4) * z * Math.cos(u), y + (R - 3.4) * z * Math.sin(u)]], '#d3dae6', Math.max(.012, .12 * z), 1); }
      D.ball_([x, y], 1.9 * z, '#8d96a8', 1); D.ball_([x, y], 1.1 * z, '#eef1f6', 1); for (let i = 0; i < n; i++) { const [X, Y] = f(i), w = 1.9 * z * kc, h = 2.3 * z * kc; D.plaque(X, Y - h * .55, w, h, K[i % K.length], 1, w * .28); D.plaque(X, Y - h * .42, w * .72, h * .36, '#e4f0fb', 1, w * .12); } }); return f;
  },
  /* the inside of one cabin of a big wheel: (x, y) = the middle of its floor, z = units for one metre (2 m wide, 2.2 m high, hung 2.5 m above its floor), someone sits on its bench. o.qui, o.c = colour */
  nacelle(x, y, z, o = {}) {
    const c = o.c || '#1f6fd0', al = o.al ?? 1; if (al < .01) return; D.groupe(al, () => { Dc.plume(x, y, z, {}, (g, p) => { p('M0 2.2 V2.62', null, '#8d96a8', .14); p('M-1 -.10 H1 C1.06 -.10 1.1 -.04 1.1 .04 V1.75 C1.1 2.12 .86 2.3 .55 2.3 H-.55 C-.86 2.3 -1.1 2.12 -1.1 1.75 V.04 C-1.1 -.04 -1.06 -.10 -1 -.10 Z', [clair(c, .12), sombre(c, .18), 2.3, -.1]); p('M-.96 .06 H.96 V1.72 C.96 2.0 .78 2.14 .52 2.14 H-.52 C-.78 2.14 -.96 2.0 -.96 1.72 Z', ['#eaf4fd', '#f7f3ea', 2.1, .4]); p('M-.96 .06 H.96 V0 H-.96 Z', '#8a5a2e'); p('M-.96 .06 H-.90 V1.05 L-.80 1.05 L-.72 .46 H-.12 V.38 H-.80 V.06 Z', '#b07a4a'); p('M-.2 .38 V.06', null, '#7a4c22', .06); });
      if (o.qui !== null) Dc.perso(x - .44 * z, y - .06 * z, z, { qui: o.qui ?? 3, pose: { t: -4, te: 2, b1: [20, 60], b2: [26, 66], j1: [86, 2], j2: [84, -2] }, hanche: [0, .62], ombre: 0 }); Dc.plume(x, y, z, {}, (g, p) => { p('M-.96 .06 V1.72 C-.96 2.0 -.78 2.14 -.52 2.14 H.52 C.78 2.14 .96 2.0 .96 1.72 V.06', null, sombre(c, .1), .05); p('M.3 1.9 L.75 1.2 M.45 1.98 L.88 1.32', null, 'rgba(255,255,255,.75)', .05); }); });
  },
  /* a pail cut open, held at arm's length: (x, y) = the shoulder (centre of the circle), rot = direction of the arm (radians), z = units for one metre. The middle of the water is o.r = 1.0 m from the centre, the bottom of the pail at o.r + .13. o.eau = 0 to 1, o.bras = [colour of the sleeve, colour of the skin] draws the arm */
  seauBras(x, y, z, rot, o = {}) {
    const r = o.r || 1.0, al = o.al ?? 1, c = o.c || '#e8a11c'; if (al < .01) return; Dc.plume(x, y, z, { rot: rot - Math.PI / 2, al }, (g, p) => { const b = r + .13, h = b - .30, e = o.eau ?? 1; p(`M-.15 ${h} C-.13 ${h - .13} -.04 .57 0 .56 C.04 .57 .13 ${h - .13} .15 ${h}`, null, '#59607a', .016);
      if (o.bras) { p('M0 0 L.02 .30 L0 .56', null, o.bras[1], .08); p('M0 0 L.015 .20', null, o.bras[0], .125); g.fillStyle = o.bras[1]; g.beginPath(); g.arc(0, .57, .05, 0, 7); g.fill(); }
      p(`M-.155 ${h} H.155 L.125 ${b} H-.125 Z`, [clair(c, .62), clair(c, .5), h, b]); if (e > .01) p(`M${-.128 - .018 * e} ${b - .22 * e} H${.128 + .018 * e} L.122 ${b - .012} H-.122 Z`, ['#6fb7ea', '#2f86c9', b - .22 * e, b]); p(`M-.155 ${h} L-.125 ${b} H.125 L.155 ${h}`, null, sombre(c, .1), .026); p(`M-.175 ${h} H-.14 M.14 ${h} H.175`, null, sombre(c, .1), .03); });
  },
  /* the points of a road over a hill in metres, from -m to m: a smooth bump whose radius at the top is R (o.s = 8.5 m wide on each side) */
  butte(R, m = 40, o = {}) { const s = o.s || 8.5, h = s * s / R, P = []; for (let X = -m; X <= m + .01; X += .5) P.push([X, h * Math.exp(-X * X / 2 / s / s)]); return P; },

  /* ================= curves =================
     a cyclist on a track bike seen from behind, going away; (x, y) = where the tire touches, z = units for one metre, o.rot = lean in radians (positive = to the left), o.p = turns of the pedals, o.c = colour of the jersey */
  cyclisteDos(x, y, z, o = {}) {
    const c = o.c || '#d8322a', al = o.al ?? 1, a = 2 * Math.PI * (o.p || 0), G = Dc.GENS[(o.qui ?? 2) % 8]; if (al < .01) return; Dc.plume(x, y, z, { rot: o.rot || 0, al }, (g, p) => {
      p('M0 .02 V.66', null, '#23222e', .05); p('M0 .08 V.60', null, '#8d96a8', .014); p('M-.24 1.02 H.24', null, '#23222e', .035);
      for (const s of [-1, 1]) { const f = .26 + .17 * Math.sin(a + (s > 0 ? Math.PI : 0)), k = .66 + .13 * Math.sin(a + (s > 0 ? Math.PI : 0)); p(`M${s * .11} .96 L${s * .15} ${k} L${s * .115} ${f}`, null, sombre(G.peau, .06), .105); p(`M${s * .11} .98 L${s * .147} ${(k + .97) / 2 - .05}`, null, '#23222e', .135); p(`M${s * .115} ${f + .02} V${f - .06}`, null, '#ffffff', .085); }
      p('M-.05 .78 L0 .92 L.05 .78 Z', '#23222e'); p('M-.17 .98 C-.19 1.10 -.16 1.14 0 1.14 C.16 1.14 .19 1.10 .17 .98 C.14 .90 -.14 .90 -.17 .98 Z', '#23222e');
      for (const s of [-1, 1]) p(`M${s * .17} 1.33 L${s * .25} 1.18 L${s * .23} 1.04`, null, G.peau, .07);
      p('M-.155 1.06 C-.20 1.22 -.22 1.32 -.17 1.40 C-.08 1.47 .08 1.47 .17 1.40 C.22 1.32 .20 1.22 .155 1.06 C.08 1.02 -.08 1.02 -.155 1.06 Z', [clair(c, .15), sombre(c, .10), 1.45, 1.04]); p('M-.055 1.14 H.055 V1.30 H-.055 Z', '#ffffff');
      p('M-.10 1.47 C-.125 1.62 -.06 1.70 0 1.70 C.06 1.70 .125 1.62 .10 1.47 C.05 1.41 -.05 1.41 -.10 1.47 Z', ['#ffffff', '#d3dae6', 1.7, 1.42], '#8d96a8', .008); p('M0 1.46 V1.69', null, c, .03); });
  },
  /* a car seen from behind, 1.8 m wide and 1.45 m high; (x, y) = the road under its middle, z = units for one metre, o.rot = tilt in radians (positive = its left side is lower), o.c = colour, o.frein = 1 brake lights */
  autoDos(x, y, z, o = {}) {
    const c = o.c || '#d8322a', al = o.al ?? 1; if (al < .01) return; Dc.plume(x, y, z, { rot: o.rot || 0, al }, (g, p) => {
      for (const s of [-1, 1]) { p(`M${s * .84} .02 H${s * .60} V.42 H${s * .84} Z`, '#23222e', '#23222e', .03); } p('M-.88 .24 H.88 C.93 .24 .95 .30 .95 .36 V.74 C.95 .86 .88 .94 .80 .96 H-.80 C-.88 .94 -.95 .86 -.95 .74 V.36 C-.95 .30 -.93 .24 -.88 .24 Z', [clair(c, .12), sombre(c, .14), .96, .24]);
      p('M-.80 .94 C-.72 1.22 -.66 1.38 -.56 1.42 C-.30 1.47 .30 1.47 .56 1.42 C.66 1.38 .72 1.22 .80 .94 Z', sombre(c, .06)); p('M-.68 .97 C-.62 1.18 -.58 1.30 -.50 1.33 C-.26 1.37 .26 1.37 .50 1.33 C.58 1.30 .62 1.18 .68 .97 Z', ['#cfe3f5', '#7fa3c4', 1.36, .97]); p('M-.40 .98 V1.12 H-.14 V.98 M.14 .98 V1.12 H.40 V.98', '#3b4256');
      for (const s of [-1, 1]) p(`M${s * .90} .60 H${s * .58} V.78 H${s * .88} Z`, o.frein ? '#ff3b2f' : '#b3231b', '#ffffff', .012); p('M-.26 .50 H.26 V.64 H-.26 Z', '#ffffff', '#8d96a8', .012); p('M-.17 .57 H.17', null, '#1f55e0', .045); p('M-.92 .38 H.92', null, sombre(c, .3), .03); p('M-.66 .24 H-.52', null, '#8d96a8', .05); });
  },
  /* a road seen in cross-section, its low side on the left, in the window (w, h) around (0, 0): it passes under (x, y) with a slope of th degrees, l units on each side; o.quoi = 'asphalte', 'bois' or 'glace', o.g = opacity of a sheet of ice, o.terre = colour of the ground. Gives P(s) = the place s units up the slope from (x, y) */
  talus(x, y, w, h, th, o = {}) {
    const q = th * Math.PI / 180, l = o.l || 3.4, c = Math.cos(q), s = Math.sin(q), P = (u, d = 0) => [x + u * c - d * s, y + u * s + d * c], A = P(-l), B = P(l), K = { asphalte: ['#59607a', '#8d96a8'], bois: ['#c98f52', '#e8c796'], glace: ['#bcdcf2', '#ffffff'] }[o.quoi || 'asphalte'], bas = -h / 2 - .1, t = o.terre || '#a9d18e', sol = A[1];
    const D2 = Math.min(w / 2 + .1, B[0] + Math.max(.4, (B[1] - sol) * .55)); D.ligne([[-w / 2 - .1, bas], [-w / 2 - .1, sol], A, B, [B[0] + .35, B[1]], [D2, Math.min(sol, B[1])], [w / 2 + .1, Math.min(sol, B[1])], [w / 2 + .1, bas]], t, 0, 1, { ferme: 1, plein: t }); D.ligne([[-w / 2 - .1, sol], A], sombre(t, .15), .06, 1);
    D.ligne([A, B, P(l, -.34), P(-l, -.34)], K[0], 0, 1, { ferme: 1, plein: K[0] }); D.ligne([A, B], K[1], .07, 1); if (o.quoi === 'bois') for (let u = -l + .3; u < l; u += .42) D.ligne([P(u, -.04), P(u, -.34)], sombre(K[0], .16), .03, 1); if (o.g > .01) { D.ligne([P(-l, .02), P(l, .02), P(l, -.10), P(-l, -.10)], '#d6ecfb', 0, o.g, { ferme: 1, plein: '#d6ecfb' }); D.ligne([P(-l, .03), P(l, .03)], '#ffffff', .05, o.g); } return P;
  },
  /* a velodrome of 250 m from above: (x, y) = its middle, z = units for one metre (112 m long, 56 m wide). Gives f(s, r) = [x, y, direction] at s metres along the black line, r metres outside it */
  velodrome(x, y, z, o = {}) {
    const R = 22, d = (250 - 2 * Math.PI * R) / 4, al = o.al ?? 1, st = r => { const S = []; for (let i = 0; i <= 30; i++) S.push([x + (d + r * Math.cos(-Math.PI / 2 + i * Math.PI / 30)) * z, y + r * Math.sin(-Math.PI / 2 + i * Math.PI / 30) * z]); for (let i = 0; i <= 30; i++) S.push([x + (-d + r * Math.cos(Math.PI / 2 + i * Math.PI / 30)) * z, y + r * Math.sin(Math.PI / 2 + i * Math.PI / 30) * z]); return S; }, plein = (r, c, a = 1) => D.ligne(st(r), c, 0, a, { ferme: 1, plein: c });
    if (al > .01) D.groupe(al, () => { plein(29.5, '#59607a'); plein(28.6, '#d9a868'); for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { const S = []; const r0 = 21.5 + i, a = .035 + .028 * i; for (let k = 0; k <= 24; k++) S.push([x + s * (d + r0 * Math.cos(-Math.PI / 2 + k * Math.PI / 24)) * z, y + r0 * Math.sin(-Math.PI / 2 + k * Math.PI / 24) * z]); for (let k = 24; k >= 0; k--) S.push([x + s * (d + 28.6 * Math.cos(-Math.PI / 2 + k * Math.PI / 24)) * z, y + 28.6 * Math.sin(-Math.PI / 2 + k * Math.PI / 24) * z]); D.ligne(S, '#8a4f1c', 0, a, { ferme: 1, plein: '#8a4f1c' }); }
      for (let i = 0; i < 62; i++) { const [a, b, k] = this.tourDe(i * 250 / 62, d, R), n = [Math.sin(k), -Math.cos(k)]; D.ligne([[x + (a + n[0] * .2) * z, y + (b + n[1] * .2) * z], [x + (a + n[0] * 6.4) * z, y + (b + n[1] * 6.4) * z]], '#b98245', .018, .55); }
      plein(21.6, '#5db7e8'); plein(19.6, '#dfe5ee'); plein(16.5, '#c9d3e2'); for (const [r, c, w] of [[22, '#23222e', .3], [22.9, '#d8322a', .25], [24.6, '#1f55e0', .25]]) D.ligne([...st(r), st(r)[0]], c, Math.max(.022, w * z), 1); D.ligne([[x, y - 21.6 * z], [x, y - 28.6 * z]], '#ffffff', .05, 1); });
    return (s, r = 1) => { const [a, b, k] = this.tourDe(s, d, R); return [x + (a + Math.sin(k) * r) * z, y + (b - Math.cos(k) * r) * z, k]; };
  },
  /* the place and the direction after s metres on an oval: straights of 2d metres, curves of radius R; counterclockwise from the middle of the bottom straight */
  tourDe(s, d, R) { const c = Math.PI * R, T = 4 * d + 2 * c; s = ((s % T) + T) % T; if (s < d) return [s, -R, 0]; s -= d; if (s < c) { const q = -Math.PI / 2 + s / R; return [d + R * Math.cos(q), R * Math.sin(q), q + Math.PI / 2]; } s -= c; if (s < 2 * d) return [d - s, R, Math.PI]; s -= 2 * d; if (s < c) { const q = Math.PI / 2 + s / R; return [-d + R * Math.cos(q), R * Math.sin(q), q + Math.PI / 2]; } return [-d + s - c, -R, 2 * Math.PI]; },
  /* a transport truck from above, 11 m long, nose to rot at (x, y) = the front of its cab; with V = Dy.voie(P) and s, the trailer follows the road behind */
  camionHaut(x, y, z, rot = 0, V = null, s = 0) { const L_ = 9 * z, A = V ? V.at(s - 2.2 * z) : [x - 2.2 * z * Math.cos(rot), y - 2.2 * z * Math.sin(rot)], B = V ? V.at(s - 2.2 * z - L_) : [x - (2.2 * z + L_) * Math.cos(rot), y - (2.2 * z + L_) * Math.sin(rot)], r = Math.atan2(A[1] - B[1], A[0] - B[0]); Dc.plume((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, z, { rot: r }, (g, p) => { p('M-4.4 -1.36 H4.3 V1.36 H-4.4 Z', 'rgba(27,22,51,.18)'); p('M-4.4 -1.25 H4.4 V1.25 H-4.4 Z', '#f4f6fa', '#8d96a8', .05); for (let i = -3; i < 4; i++) p(`M${i * 1.1} -1.25 V1.25`, null, '#d3dae6', .05); }); Dc.plume(x, y, z, { rot }, (g, p) => { p('M-2.0 -1.18 H-.35 C-.1 -1.18 0 -1.0 0 -.8 V.8 C0 1.0 -.1 1.18 -.35 1.18 H-2.0 Z', '#12884f', '#0b5a34', .04); p('M-.75 -1.0 H-.40 V1.0 H-.75 Z', '#bcd6ee'); p('M-1.9 -.9 H-1.0 V.9 H-1.9 Z', '#2f9a66'); }); },
  /* a cyclist from above, 1.8 m long, nose to rot */
  cyclisteHaut(x, y, z, rot = 0, c = '#d8322a', al = 1) { if (al < .01) return; Dc.plume(x, y, z, { rot, al }, (g, p) => { p('M-.85 0 H.85', null, '#23222e', .07); p('M.52 -.24 V.24', null, '#23222e', .06); p('M-.45 -.12 L-.05 -.16 M-.45 .12 L-.05 .16', null, '#23222e', .13); p('M-.42 -.17 C-.2 -.24 .12 -.24 .26 -.18 L.30 .18 C.12 .24 -.2 .24 -.42 .17 Z', c); p('M.20 -.20 L.52 -.22 M.20 .20 L.52 .22', null, '#e6b48c', .09); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(.36, 0, .19, .13, 0, 0, 7); g.fill(); }); },
  /* the small plane of 11 m of wingspan seen from behind; (x, y) = its middle, z = units for one metre, rot = bank in radians (positive = to the left) */
  cessnaDos(x, y, z, rot = 0, o = {}) {
    const c = o.c || '#d8322a', al = o.al ?? 1; if (al < .01) return; Dc.plume(x, y, z, { rot, al }, (g, p) => { for (const s of [-1, 1]) { p(`M${s * .35} -.45 L${s * 1.15} -1.15`, null, '#8d96a8', .09); p(`M${s * 1.05} -1.38 H${s * 1.25} V-.98 H${s * 1.05} Z`, '#23222e'); p(`M${s * .52} -.25 L${s * 2.7} .62`, null, '#c4ccda', .10); }
      p('M-5.5 .62 C-5.6 .74 -5.5 .84 -5.3 .84 H5.3 C5.5 .84 5.6 .74 5.5 .62 L.6 .52 H-.6 Z', ['#ffffff', '#c4ccda', .86, .55], '#8d96a8', .02); for (const s of [-1, 1]) p(`M${s * 5.5} .62 C${s * 5.6} .74 ${s * 5.5} .84 ${s * 5.3} .84 H${s * 4.5} L${s * 4.5} .61 Z`, c); p('M-.55 .60 C-.62 .1 -.55 -.45 -.30 -.55 H.30 C.55 -.45 .62 .1 .55 .60 Z', ['#ffffff', '#d3dae6', .6, -.55], '#8d96a8', .02); p('M-.44 .52 C-.46 .25 -.44 .12 -.40 .08 H.40 C.44 .12 .46 .25 .44 .52 Z', '#7fa3c4'); p('M-.57 -.1 H.57', null, c, .11);
      p('M-1.7 -.02 H1.7 L1.55 .09 H-1.55 Z', '#e3e8f1', '#8d96a8', .02); p('M-.05 .0 H.05 V1.62 H-.05 Z', c); g.fillStyle = '#23222e'; g.beginPath(); g.arc(0, -.05, .07, 0, 7); g.fill(); });
  },

  /* ================= the whirling stopper (lesson labocercle) =================
     a rubber stopper seen from the side; (x, y) = its middle, s = its length in units, rot = the direction of its wide end */
  bouchon(x, y, s, rot = 0, o = {}) {
    const al = o.al ?? 1, c = o.c || '#c2553b'; if (al < .01) return;
    Dc.plume(x, y, s, { rot, al }, (g, p) => { p('M-.5 -.29 L.40 -.42 C.49 -.42 .52 -.2 .52 0 C.52 .2 .49 .42 .40 .42 L-.5 .29 C-.55 .2 -.55 -.2 -.5 -.29 Z', [clair(c, .16), sombre(c, .2), .42, -.42], sombre(c, .35), .03); p('M.40 -.42 C.49 -.42 .53 -.2 .53 0 C.53 .2 .49 .42 .40 .42 C.32 .3 .32 -.3 .40 -.42 Z', clair(c, .34)); });
  },
  /* washers on a wire hook; (x, y) = the end of the string, w = their width in units, n of them. Gives the middle of the pile */
  rondelles(x, y, w, n, o = {}) {
    const al = o.al ?? 1, h = w * .17, H = w * .42 + n * h; if (al < .01) return [x, y - H]; D.ligne([[x, y], [x, y - H - .02 * w], [x + w * .24, y - H - .02 * w], [x + w * .24, y - H + w * .14]], '#59607a', w * .05, al);
    for (let i = 0; i < n; i++) { const Y = y - H + h * (i + .5); D.plaque(x, Y, w, h * .9, i % 2 ? '#a9b2c3' : '#bcc4d2', al, h * .22); D.ligne([[x - w * .44, Y + h * .22], [x + w * .44, Y + h * .22]], '#e7ebf2', h * .13, al); } D.ligne([[x, y], [x, y - H + n * h]], '#59607a', w * .05, al); return [x, y - H + n * h / 2];
  },
  /* the whole set-up seen from the side: (x, y) = the top of the tube, z = units for one metre. o.q = place of the stopper on its circle (radians: 0 = right, 1.57 = behind), o.L = string from the tube to the stopper (.8 m), o.a = its slope in degrees, o.n = washers, o.dy = metres the clip has moved up, o.p = how round the circle looks (.2), o.m = size of the stopper, o.main = a colour of skin: a hand on the tube, o.cercle = 1 the dashed circle, o.sous = metres from the tube to the hook (.22), o.k = size of the small parts, o.c = colour of the stopper. Gives { b: stopper, h: top of the tube, p: clip, r: washers, q0: slope of the string in the picture } */
  moulinet(x, y, z, o = {}) {
    const al = o.al ?? 1, L_ = o.L ?? .8, a = (o.a ?? 8) * Math.PI / 180, q = o.q ?? 0, P = o.p ?? .2, k = o.k ?? 1, R = L_ * Math.cos(a) * z, yc = y - L_ * z * Math.sin(a), b = [x + R * Math.cos(q), yc + P * R * Math.sin(q)], H = (o.tube ?? .16) * z, W = .034 * z * k, e = Math.max(.035, .0045 * z), loin = Math.sin(q) > 0, demi = (q0, q1) => o.cercle && D.ligne(Array.from({ length: 41 }, (_, i) => { const w = q0 + (q1 - q0) * i / 40; return [x + R * Math.cos(w), yc + P * R * Math.sin(w)]; }), '#8d96a8', .045, al * o.cercle, { tirets: 1 });
    const corde = () => { D.ligne([[x, y], b], '#3b4256', e, al); this.bouchon(...b, .085 * z * k * (o.m ?? 1), Math.atan2(b[1] - y, b[0] - x), { al, c: o.c }); }, yp = y - H - .02 * z + (o.dy || 0) * z, yr = y - H - (o.sous ?? .22) * z + (o.dy || 0) * z; demi(0, Math.PI); if (loin) corde();
    D.ligne([[x, y - H], [x, yr]], '#3b4256', e, al); const r = this.rondelles(x, yr, .11 * z * k, o.n ?? 4, { al }); D.groupe(al, () => { D.ligne([[x - .022 * z * k, yp], [x + .034 * z * k, yp]], '#d8322a', .020 * z * k, 1); D.ligne([[x + .03 * z * k, yp], [x + .052 * z * k, yp + .012 * z * k]], '#a3231c', .010 * z * k, 1); });
    if (o.main) { const X = x - W * .2, Y = y - H * .60; D.ligne([[X, Y], [X - 1.6 * H, Y - 1.25 * H]], o.main, H * .42, al, { rond: 1 }); D.ligne([[X - 1.0 * H, Y - .79 * H], [X - 2.6 * H, Y - 2.04 * H]], o.manche || '#1f6fd0', H * .56, al); }
    D.groupe(al, () => { D.plaque(x, y - H / 2, W, H, '#cfe3f2', .95, W * .2); D.ligne([[x - W * .28, y - H * .06], [x - W * .28, y - H * .94]], '#ffffff', W * .14, .9); D.ligne([[x - W / 2, y], [x + W / 2, y]], '#7fa3bf', W * .14, 1); D.ligne([[x - W / 2, y - H], [x + W / 2, y - H]], '#7fa3bf', W * .14, 1); });
    if (o.main) for (let i = 0; i < 4; i++) D.ligne([[x - W * .75, y - H * (.36 + i * .15)], [x + W * .75, y - H * (.36 + i * .15)]], i % 2 ? sombre(o.main, .06) : o.main, H * .145, al, { rond: 1 });
    demi(Math.PI, 2 * Math.PI); if (!loin) corde(); return { b, h: [x, y], p: [x, yp], r, q0: Math.atan2(b[1] - y, b[0] - x) };
  },
  /* the same from above: (x, y) = the tube, R = radius in units, q = place of the stopper. o.s = length of the stopper, o.F, o.v = lengths of the arrows of the tension and of the speed, o.main = a colour of skin, o.cercle = 0 no circle, o.t = opacity of the string. Gives the place of the stopper */
  moulinHaut(x, y, R, q, o = {}) {
    const al = o.al ?? 1, b = this.pt(x, y, R, q), s = o.s ?? .55; if (al < .01) return b; if (o.cercle !== 0) D.ring(x, y, R, al * .8, '#9aa3b5', .045);
    if (o.main) { const h = o.h ?? .42; D.ligne([[x, y], [x - h * 1.5, y - h * 2.2]], o.main, h * .62, al, { rond: 1 }); D.ligne([[x - h * .95, y - h * 1.4], [x - h * 2.5, y - h * 3.7]], o.manche || '#1f6fd0', h * .85, al); D.ball_([x, y], h * .66, o.main, al); for (let i = 0; i < 4; i++) D.ball_(this.pt(x, y, h * .52, .5 + i * .72), h * .24, i % 2 ? sombre(o.main, .06) : o.main, al); }
    D.ball_([x, y], .15, '#7fa3bf', al); D.ball_([x, y], .10, '#e9f3fa', al); D.ball_([x, y], .04, '#3b4256', al); D.ligne([[x, y], b], '#3b4256', .05, al * (o.t ?? 1)); this.bouchon(...b, s, q, { al, c: o.c });
    if (o.v > .05) this.fl(b, q + Math.PI / 2, o.v, Dc.C.v, al, .2); if (o.F > .05) this.fl(b, q + Math.PI, o.F, Dc.C.T, al, .26); return b;
  },
  /* ================= gravitation: apple tree, observatory, asteroids, Cavendish =================
     an apple tree, z = units for one metre (4.6 m tall), (x, y) = the foot. o.sans = 1: the apple of the lowest branch is gone. Gives back the place of that apple */
  pommier(x, y, z, o = {}) {
    const F = [[-1.35, 2.55, .72], [1.30, 2.60, .74], [-.55, 2.35, .62], [.55, 2.30, .62], [-1.05, 3.25, .80], [1.0, 3.30, .82], [0, 3.0, .86], [-.45, 3.85, .74], [.50, 3.88, .72], [0, 4.15, .50]], P = [[-1.62, 2.55], [-1.02, 2.25], [-.62, 3.02], [-1.22, 3.42], [-.10, 2.62], [.42, 3.32], [.88, 2.58], [1.42, 3.12], [-.38, 4.02], [.62, 4.02], [1.08, 3.72], [.05, 3.62]];
    Dc.plume(x, y, z, o, (g, p) => {
      p('M-.30 0 C-.16 .10 -.15 .5 -.15 1.1 C-.18 1.6 -.62 1.95 -1.12 2.4 L-.98 2.52 C-.55 2.2 -.2 2.0 -.02 1.75 C.1 2.05 .5 2.3 1.0 2.62 L1.12 2.48 C.7 2.1 .22 1.8 .17 1.1 C.16 .5 .18 .10 .34 0 Z', ['#8a6242', '#5f4129', 2.4, 0]); p('M1.0 2.5 C1.3 2.42 1.62 2.30 1.86 2.12', null, '#6f4c31', .06);
      for (const [a, b, r] of F) { g.fillStyle = '#3f8a3c'; g.beginPath(); g.arc(a, b, r, 0, 7); g.fill(); } for (const [a, b, r] of F) { g.fillStyle = '#58a84b'; g.beginPath(); g.arc(a - .06, b + .10, r * .82, 0, 7); g.fill(); } for (const [a, b, r] of F) { g.fillStyle = '#74bf5e'; g.beginPath(); g.arc(a - .16, b + .22, r * .42, 0, 7); g.fill(); }
      for (const [a, b, q] of [[1.62, 2.24, .3], [1.78, 2.22, -.5], [1.50, 2.38, .9]]) { g.save(); g.translate(a, b); g.rotate(q); g.fillStyle = '#58a84b'; g.beginPath(); g.ellipse(0, 0, .15, .07, 0, 0, 7); g.fill(); g.restore(); }
    });
    for (const [a, b] of P) this.pomme(x + a * z, y + b * z, .115 * z, o.al ?? 1); const q = [x + 1.86 * z, y + 1.93 * z]; if (!o.sans) this.pomme(...q, .115 * z, o.al ?? 1); return q;
  },
  /* a science building with two observatory domes on the roof, about 26 m by 15 m, z = units for one metre, (x, y) = the middle of its foot. o.nuit = 1: lights in the windows */
  observatoire(x, y, z, o = {}) {
    Dc.plume(x, y, z, o, (g, p) => {
      for (const [a, r, q] of [[-5.6, 2.7, .5], [3.4, 2.1, .62]]) { p(`M${a - r * .96} 10.6 H${a + r * .96} V${11.9} H${a - r * .96} Z`, ['#dfe4ec', '#aeb7c7', 12, 10.6]); p(`M${a - r} 11.9 A${r} ${r} 0 0 0 ${a + r} 11.9 Z`, ['#ffffff', '#c6cedb', 11.9 + r, 11.9]); p(`M${a + r * (q - .17)} 11.9 L${a + r * (q - .20)} ${11.9 + r * .93 * Math.sqrt(1 - (q - .2) ** 2)} L${a + r * (q + .02)} ${11.9 + r * .97 * Math.sqrt(1 - q * q)} L${a + r * (q + .06)} 11.9 Z`, '#4b5468'); }
      p('M-13 0 H13 V10.8 H-13 Z', ['#c9b8a4', '#a8947d', 10.8, 0]); p('M-13.3 10.3 H13.3 V11 H-13.3 Z', '#8d7b67'); for (let j = 0; j < 3; j++) for (let i = 0; i < 9; i++) { if (j === 0 && i === 4) continue; p(`M${-12 + i * 2.75} ${1.2 + j * 3.1} h1.9 v1.7 h-1.9 Z`, o.nuit && hasard(i * 5 + j * 17 + 3) > .35 ? '#ffe39a' : '#5f7391'); } p('M-1.0 0 H.9 V2.6 H-1.0 Z', '#3a4358');
    });
  },
  /* a rock in space with a few craters, r = its radius in units; o.n = another shape, o.rot, o.c = its colour */
  asteroide(x, y, r, o = {}) {
    const n = o.n || 1, c = o.c || '#9a8f86', N = 13, R = i => 1 + .24 * (hasard((i % N) + n * 31) - .5), P = Array.from({ length: N }, (_, i) => { const a = i / N * 2 * Math.PI; return [R(i) * Math.cos(a), R(i) * Math.sin(a)]; });
    Dc.plume(x, y, r, { al: o.al ?? 1, rot: o.rot || 0 }, (g, p) => {
      const M = P.map((q, i) => { const s = P[(i + 1) % N]; return [(q[0] + s[0]) / 2, (q[1] + s[1]) / 2]; }), tr = `M${M[N - 1].join(' ')} ` + P.map((q, i) => `Q${q.join(' ')} ${M[i].join(' ')}`).join(' ') + ' Z'; p(tr, [clair(c, .25), sombre(c, .38), 1, -1]);
      for (const [a, b, k] of [[-.38, .32, .22], [.30, .42, .13], [.12, -.18, .27], [-.42, -.36, .15], [.56, -.08, .12], [.02, .66, .08]]) { const e = .8 + .5 * hasard(n * 7 + k * 100); g.fillStyle = sombre(c, .34); g.beginPath(); g.ellipse(a, b, k * e, k * e * .86, 0, 0, 7); g.fill(); g.fillStyle = sombre(c, .14); g.beginPath(); g.ellipse(a + .03, b - .035, k * e * .82, k * e * .68, 0, 0, 7); g.fill(); }
    });
  },
  /* Cavendish's torsion balance in perspective, z = units for one metre of rod drawn large, (x, y) = the middle of the rod. q = angle of the rod (radians, counterclockwise from above), g = where the large balls stand, in radians ahead of the small ones (nothing: no large balls), al.
     The distances are drawn larger than in the real one. Gives back { fil: [top], p1, p2 (small balls, right and left), g1, g2, rayon } */
  cavendish(x, y, z, o = {}) {
    const al = o.al ?? 1, q = o.q || 0, R = z, k = .36, H = o.h ?? 1.35 * z, P = (r, a, h = 0) => [x + r * Math.cos(a), y + r * k * Math.sin(a) + h], T = [x, y + H], rp = .055 * z, rg = .20 * z, q0 = o.q0 ?? q, p1 = P(R, q), p2 = P(R, q + Math.PI), g1 = o.g == null ? null : P(R, q0 + o.g), g2 = o.g == null ? null : P(R, q0 + o.g + Math.PI), ag = o.ag ?? 1, bas = -.16 * z;
    /* the frame: a beam on two posts */
    if (o.cadre !== 0) { for (const s of [-1, 1]) D.ligne([[x + s * 1.38 * z, y - .78 * z], [x + s * 1.38 * z, y + H + .10 * z]], '#8a6242', .10 * z, al); D.ligne([[x - 1.48 * z, y + H + .10 * z], [x + 1.48 * z, y + H + .10 * z]], '#75512f', .13 * z, al); D.plaque(x, y + H + .02 * z, .16 * z, .10 * z, '#59607a', al, .02); }
    const gros = (g, a) => { if (!g || ag < .01) return; D.ligne([[g[0], y + H + .04 * z], [g[0], g[1] + rg]], '#8a93a8', .018 * z, al * ag); D.ball('#7d879c', ...g, rg, al * ag); }, petit = c => { D.ball('#aab3c6', ...c, rp * 1.25, al); };
    const F = [[g1, q0 + (o.g || 0)], [g2, q0 + (o.g || 0) + Math.PI]]; for (const [g, a] of F) if (Math.sin(a) > 0) gros(g, a);
    if (o.tour) D.ligne(Array.from({ length: 61 }, (_, i) => P(R, i / 60 * 2 * Math.PI)), '#8a93a8', .04, al * o.tour, { tirets: 1 }); if (o.avant != null) D.ligne([P(R, o.avant), P(R, o.avant + Math.PI)], '#8a93a8', .05, al * (o.aa ?? 1), { tirets: 1 });
    const arr = Math.sin(q) > 0 ? p1 : p2, dev = arr === p1 ? p2 : p1; petit(arr); D.ligne([p2, p1], '#b98a55', .050 * z, al, { rond: 1 }); D.ligne([[p2[0], p2[1] + .012 * z], [p1[0], p1[1] + .012 * z]], '#d9b07a', .018 * z, al, { rond: 1 });
    /* the wire; it shows its twist by small turns when o.tord > 0 */
    D.ligne([T, [x, y]], '#3b4256', .022 * z, al); if (o.tord > .01) for (let i = 1; i < 9; i++) { const h = y + H * i / 9; D.ligne([[x - .05 * z, h - .03 * z * o.tord], [x + .05 * z, h + .03 * z * o.tord]], '#c9187a', .022 * z, al * o.tord); } D.ball('#59607a', x, y, .045 * z, al);
    petit(dev); for (const [g, a] of F) if (Math.sin(a) <= 0) gros(g, a); return { fil: T, p1, p2, g1, g2, rp: rp * 1.25, rg };
  },
  /* the same balance from above, R = half the rod in units: q = angle of the rod, q0 = angle before the large balls came, g = angle of the large balls from q0, F = length of the arrows on the small balls. Gives back { p1, p2, g1, g2 } */
  cavendishHaut(x, y, R, o = {}) {
    const al = o.al ?? 1, q = o.q || 0, q0 = o.q0 || 0, P = (r, a) => this.pt(x, y, r, a), p1 = P(R, q), p2 = P(R, q + Math.PI), G = o.g == null ? [] : [P(R, q0 + o.g), P(R, q0 + o.g + Math.PI)], ag = o.ag ?? 1, rg = o.rg ?? .24 * R, rp = o.rp ?? .075 * R;
    if (Math.abs(q - q0) > .01) { D.ligne([P(R, q0), P(R, q0 + Math.PI)], '#8a93a8', .05, al, { tirets: 1 }); this.arc(x, y, R * .42, q0, q, '#c9187a', .08, al); } for (const c of G) D.ball('#7d879c', ...c, rg, al * ag);
    D.ligne([p2, p1], '#b98a55', .05 * R, al, { rond: 1 }); D.ball('#59607a', x, y, .045 * R, al); for (const p of [p1, p2]) D.ball('#aab3c6', ...p, rp, al);
    if (o.F > .05) [[p1, G[0]], [p2, G[1]]].forEach(([p, c]) => { const a = Math.atan2(c[1] - p[1], c[0] - p[0]); this.fl(p, a, o.F, Dc.C.Fg, al, .2); }); return { p1, p2, g1: G[0], g2: G[1] };
  },
  /* a magnifying glass, r = its radius in units; f draws what is seen in it, around (0, 0). o.rot = direction of the handle (radians) */
  loupe(x, y, r, f, o = {}) {
    const al = o.al ?? 1, a = o.rot ?? -.9, A = this.pt(x, y, r * 1.06, a), B = this.pt(x, y, r * 1.32, a), E = this.pt(x, y, r * 2.05, a); D.ligne([A, B], '#8a93a8', r * .13, al); D.ligne([B, E], '#5b3a24', r * .24, al, { rond: 1 }); D.ball_([x, y], r * 1.12, '#59607a', al); D.ball_([x, y], r * 1.04, '#c9d0dc', al); D.groupe(al, () => D.coupe(() => { D.g.beginPath(); D.g.arc(D.X(x), D.Y(y), r * D.u, 0, 7); }, () => { D.monde(x, y, 1, f); })); D.ligne(Array.from({ length: 12 }, (_, i) => this.pt(x, y, r * .86, 1.9 + i * .07)), '#ffffff', r * .05, al * .8, { rond: 1 });
  },
  /* a grain of sand, r = its radius in units */
  grain(x, y, r, o = {}) { Dc.plume(x, y, r, o, (g, p) => { p('M-1 -.1 L-.78 .62 L-.1 1 L.62 .82 L1 .12 L.80 -.58 L.18 -.95 L-.60 -.80 Z', ['#f0d28c', '#c08f45', 1, -1]); p('M-.78 .62 L-.1 1 L.10 .30 L-.42 .10 Z', '#fbe9bd'); p('M.10 .30 L.62 .82 L1 .12 L.44 -.10 Z', '#e4be72'); p('M-.42 .10 L.10 .30 L.44 -.10 L.18 -.95 L-.60 -.80 Z', '#d3a656'); }); },
  /* a kitchen scale, z = its width in units, (x, y) = the middle of the plate, on which something can stand. s = what the screen says */
  pesee(x, y, z, s, o = {}) {
    const al = o.al ?? 1; Dc.plume(x, y, z, o, (g, p) => { p('M-.42 -.05 L-.34 -.12 H.34 L.42 -.05 Z', '#8a93a8'); p('M-.5 0 C-.5 -.05 -.45 -.07 -.4 -.07 H.4 C.45 -.07 .5 -.05 .5 0 Z', ['#f1f4f9', '#b9c1d0', 0, -.07]); p('M-.36 -.12 H.36 L.46 -.47 C.47 -.51 .45 -.53 .42 -.53 H-.42 C-.45 -.53 -.47 -.51 -.46 -.47 Z', ['#e4483a', '#a92a20', -.12, -.53]); });
    Dc.ecran(s, x, y - .33 * z, al, o.size || .5);
  },
  /* ================= small helpers for circles, angles in radians =================
     the place at the distance r from (x, y) in the direction q */
  pt: (x, y, r, q) => [x + r * Math.cos(q), y + r * Math.sin(q)],
  /* an arrow of n units from the point p in the direction q; o = the options of Dc.vec */
  fl(p, q, n, c, al, w = .2, o = {}) { if (al > .01) Dc.vec(p[0], p[1], n * Math.cos(q), n * Math.sin(q), c, { al, k: al, w, ...o }); },
  /* a part of a circle, from q0 to q1 */
  arc(x, y, r, q0, q1, c, w, al, o = {}) { if (al < .01 || Math.abs(q1 - q0) < .01) return; const n = Math.max(2, Math.ceil(Math.abs(q1 - q0) * 14)); D.ligne(Array.from({ length: n + 1 }, (_, i) => this.pt(x, y, r, L(q0, q1, i / n))), c, w, al, o); },
  /* ================= the gravitational field =================
     the Orion spacecraft seen from the side, nose to o.rot, (x, y) = the middle of its body; z = units for one metre (body 8 m, solar wings 15 m from tip to tip). o.feu = size of the flame (0 to 1), o.t makes it tremble */
  orion(x, y, z, o = {}) {
    const f = o.feu || 0, t = o.t || 0; Dc.plume(x, y, z, o, (g, p) => {
      const aile = (s, q, k, a) => { g.save(); g.translate(-1.9, s * 1.6); g.rotate(s * (Math.PI / 2 + q)); p('M0 -.1 H.9 V.1 H0 Z', '#59607a'); for (let i = 0; i < 3; i++) { const X = .8 + i * 2.0; p(`M${X} ${-k} H${X + 1.86} V${k} H${X} Z`, a ? ['#4a61b8', '#2a3a86', k, -k] : ['#33427f', '#1f2a5c', k, -k], '#d9b36a', .10); p(`M${X + .62} ${-k} V${k} M${X + 1.24} ${-k} V${k} M${X} 0 H${X + 1.86}`, null, 'rgba(206,218,255,.42)', .05); } g.restore(); };
      for (const s of [-1, 1]) aile(s, -.30, .62, 0); if (f > .01) { const l = f * (3.2 + .4 * Math.sin(t * 33)); p(`M-4.1 -.62 Q${-4.6 - l * .5} -.85 ${-4.3 - l} 0 Q${-4.6 - l * .5} .85 -4.1 .62 Z`, 'rgba(120,170,255,.55)'); p(`M-4.1 -.34 Q${-4.4 - l * .3} -.45 ${-4.2 - l * .6} 0 Q${-4.4 - l * .3} .45 -4.1 .34 Z`, '#e6f0ff'); }
      p('M-3.3 -.42 L-4.2 -.82 V.82 L-3.3 .42 Z', ['#6b7386', '#2f3448', .82, -.82]); p('M-3.3 -1.9 H-.1 V1.9 H-3.3 Z', ['#f6f8fc', '#9aa3b7', 1.9, -1.9], '#6b7386', .07); p('M-2.8 .35 H-.6 V1.45 H-2.8 Z M-2.8 -1.45 H-.6 V-.35 H-2.8 Z', 'rgba(255,255,255,.65)', '#b3bac9', .05); for (const s of [-1, 1]) p(`M-3.1 ${s * 1.9} h.5 v${s * .28} h-.5 Z`, '#59607a');
      p('M-.1 -2.2 H.55 V2.2 H-.1 Z', ['#e6eaf2', '#8f98ad', 2.2, -2.2], '#6b7386', .06); p('M.55 -2.45 C.2 -1.2 .2 1.2 .55 2.45 Z', '#7a5236'); p('M.55 -2.45 L3.35 -.95 C3.68 -.72 3.68 .72 3.35 .95 L.55 2.45 Z', ['#dfe4ec', '#737c91', 2.3, -2.3], '#4e566b', .08); p('M1.45 -1.96 V1.96 M2.4 -1.46 V1.46 M.55 0 H3.55', null, 'rgba(55,64,88,.35)', .05);
      p('M2.02 .38 L2.75 .26 V.78 L2.02 1.16 Z M1.02 .55 L1.62 .45 V1.36 L1.02 1.66 Z', '#141a30', '#59607a', .06); p('M1.35 -.85 a.48 .48 0 1 0 .96 0 a.48 .48 0 1 0 -.96 0 Z', '#c6ccd8', '#59607a', .06); p('M3.55 -.55 H4.0 V.55 H3.55 Z', '#8a93a8', '#59607a', .05); for (const s of [-1, 1]) aile(s, .32, .98, 1);
    });
  },
  /* the massif of Mount Logan under the snow; (x, y) = the middle of its foot, z = 1: 12 units wide and 4.2 high. Gives back the place of the summit */
  logan(x, y, z, o = {}) {
    Dc.plume(x, y, z, o, (g, p) => {
      p('M-6.2 0 L-5.1 1.0 L-4.3 .8 L-3.2 2.0 L-2.5 1.8 L-1.5 3.1 L-.9 2.9 L.1 4.2 L.8 3.6 L1.5 3.75 L2.5 2.5 L3.2 2.65 L4.3 1.4 L4.9 1.5 L6.2 0 Z', ['#ffffff', '#c3d3ea', 4.2, 0]);
      p('M.1 4.2 L.8 3.6 L1.5 3.75 L2.5 2.5 L3.2 2.65 L4.3 1.4 L4.9 1.5 L6.2 0 H1.9 L2.3 1.0 L1.3 1.7 L1.5 2.6 L.6 3.1 Z M-1.5 3.1 L-.9 2.9 L-.55 2.1 L-1.1 1.5 L-.5 .6 L-.9 0 H-2.6 L-2.1 1.1 L-1.6 1.7 Z M-3.2 2.0 L-2.5 1.8 L-2.7 1.0 L-3.2 .55 L-2.9 0 H-4.2 L-3.7 .8 Z', '#a9bfdf');
      p('M.1 4.2 L-.1 3.5 L.25 3.3 L.15 2.7 L.5 2.4 L.6 3.1 L1.0 2.9 Z M-1.5 3.1 L-1.75 2.5 L-1.45 2.3 L-1.55 1.7 L-1.2 2.2 Z M2.5 2.5 L2.4 1.9 L2.8 1.7 L2.75 2.2 Z M-3.2 2.0 L-3.4 1.4 L-3.1 1.3 L-2.95 1.7 Z M4.3 1.4 L4.2 .9 L4.6 .8 L4.6 1.2 Z', '#6f7f9f'); p('M-6.2 0 L-5.6 .28 L-4.6 .15 L-3.6 .36 L-2.2 .14 L-.8 .34 L.6 .13 L2.2 .36 L3.6 .15 L5.0 .33 L6.2 0 Z', '#7f8ca6');
    }); return [x + .1 * z, y + 4.2 * z];
  },
  /* a gravity meter of the CG-6 kind, w units wide, its feet on (x, y); o.s = what its screen shows. About .95 w high */
  gravimetre(x, y, w, o = {}) {
    const al = o.al ?? 1; if (al < .01) return; if (al < .985) return D.groupe(al, () => this.gravimetre(x, y, w, { ...o, al: 1 }));
    Dc.plume(x, y, w, {}, (g, p) => { p('M-.40 0 L-.33 .12 M.40 0 L.33 .12 M0 -.03 V.10', null, '#2f3448', .045); p('M-.47 -.02 H-.33 M.33 -.02 H.47 M-.07 -.05 H.07', null, '#59607a', .035); p('M-.44 .10 H.44 V.155 H-.44 Z', ['#8a93a8', '#59607a', .16, .10]); p('M-.24 .88 C-.24 1.03 .24 1.03 .24 .88', null, '#2f3448', .05); p('M-.42 .20 Q-.42 .155 -.37 .155 H.37 Q.42 .155 .42 .20 V.82 Q.42 .90 .34 .90 H-.34 Q-.42 .90 -.42 .82 Z', ['#4b556e', '#262c3e', .9, .15], '#1b2036', .012); p('M-.42 .27 H.42 V.345 H-.42 Z', '#e8881c'); p('M-.35 .50 H.35 V.80 Q.35 .83 .32 .83 H-.32 Q-.35 .83 -.35 .80 Z', '#c9ced9'); p('M-.32 .53 H.32 V.80 H-.32 Z', '#16302a'); for (let i = 0; i < 6; i++) p(`M${-.29 + i * .105} .40 h.06 v.045 h-.06 Z`, '#aab2c2'); });
    if (o.s) { const P = String(o.s).split('|'), n = P.length; P.forEach((q, i) => D.big(q, x, y + w * (.665 + (n - 1) * .055 - i * .115), w * (n > 1 && !i ? .10 : .115), 1, { c: '#8df0b4', w: 700, note: false })); }
  },
  /* the ground cut open under a flat field: (x, y) = the middle of the surface, w wide and h deep. o.minerai or o.caverne = [X, depth, half width, half height] in units from (x, y); o.voir = 0 to 1: how well they are seen */
  sousSol(x, y, w, h, o = {}) {
    const al = o.al ?? 1, v = o.voir ?? 1, g = D.g; if (al < .01) return; if (al < .985) return D.groupe(al, () => this.sousSol(x, y, w, h, { ...o, al: 1 }));
    D.coupe(() => { g.beginPath(); g.rect(D.X(x - w / 2), D.Y(y + .3), w * D.u, (h + .3) * D.u); }, () => {
      D.plaque(x, y - h / 2, w, h, '#a98f78', 1, 0); const N = 26, onde = (k, d) => Array.from({ length: N + 1 }, (_, i) => { const X = -w / 2 + w * i / N; return [x + X, y - d - .16 * Math.sin(X * .55 + k * 1.7) - .08 * Math.sin(X * 1.35 + k * 2.9)]; });
      const F = ['#b89a7c', '#9d8470', '#8b776a', '#7a6c66', '#6b615f'], n = Math.max(3, Math.min(5, Math.round(h / .9))); for (let k = 0; k < n; k++) D.ligne([...onde(k, .42 + (h - .42) * k / n), [x + w / 2, y - h - .1], [x - w / 2, y - h - .1]], F[k], 0, 1, { ferme: 1, plein: F[k] });
      for (let i = 0; i < w * h * 1.1; i++) { const X = x + (hasard(i + 5) - .5) * w, Y = y - .6 - hasard(i + 71) * (h - .6); D.ball_([X, Y], .03 + .05 * hasard(i + 33), i % 2 ? '#5b524f' : '#c4ad97', .35); }
      const blob = ([X, d, a, b], k) => Array.from({ length: 37 }, (_, i) => { const q = i / 36 * 2 * Math.PI, r = k * (1 + .10 * Math.sin(3 * q + 1) + .06 * Math.sin(5 * q)); return [x + X + a * r * Math.cos(q), y - d + b * r * Math.sin(q)]; });
      if (o.minerai && v > .01) D.groupe(v, () => { const M = o.minerai; D.ligne(blob(M, 1.06), '#5a3d12', 0, 1, { ferme: 1, plein: '#5a3d12' }); D.ligne(blob(M, 1), '#c9922e', 0, 1, { ferme: 1, plein: '#c9922e' }); for (let i = 0; i < 34; i++) { const q = hasard(i + 11) * 6.283, r = Math.sqrt(hasard(i + 57)) * .82; D.ball_([x + M[0] + M[2] * r * Math.cos(q), y - M[1] + M[3] * r * Math.sin(q)], (.05 + .06 * hasard(i + 91)) * Math.min(1.4, M[2]), i % 3 ? '#f2cc6b' : '#8a5f16', .9); } });
      if (o.caverne && v > .01) D.groupe(v, () => { const M = o.caverne; D.ligne(blob(M, 1.07), '#d6c3b0', 0, 1, { ferme: 1, plein: '#d6c3b0' }); D.ligne(blob(M, 1), '#1d1a22', 0, 1, { ferme: 1, plein: '#1d1a22' }); for (let i = 0; i < 5; i++) { const X = x + M[0] + M[2] * (-.55 + .27 * i), Y = y - M[1] + M[3] * .80 * Math.sqrt(1 - (-.55 + .27 * i) ** 2); D.ligne([[X - .06, Y + .04], [X, Y - M[3] * (.20 + .16 * hasard(i + 3))], [X + .06, Y + .04]], '#d6c3b0', 0, 1, { ferme: 1, plein: '#d6c3b0' }); } });
      D.plaque(x, y - .16, w, .32, '#7b5a3c', 1, 0); D.plaque(x, y + .02, w, .16, '#6fae52', 1, 0); for (let X = -w / 2; X < w / 2; X += .32) D.ligne([[x + X, y + .06], [x + X + .05, y + .22]], '#4f8f3d', .045, 1);
    });
  },
  /* the Earth cut in half, made of one kind of rock: radius R units; o.q = the inner ball in units of R (1: no layer apart), o.puits = 1 a shaft from the top to the centre. Gives P(k) = the place in the shaft at k radii from the centre */
  coupeTerre(x, y, R, o = {}) {
    const al = o.al ?? 1, q = o.q ?? 1, g = D.g; if (al < .01) return k => [x, y + k * R]; if (al < .985) { D.groupe(al, () => this.coupeTerre(x, y, R, { ...o, al: 1 })); return k => [x, y + k * R]; }
    D.ball_([x, y], R * 1.045, '#8fc4ff', .30); D.ball_([x, y], R * 1.012, '#2f6fc4', 1); for (let i = 0; i < 6; i++) this.arc(x, y, R, -1.2 + i * 1.08, -.72 + i * 1.08 + .25 * hasard(i), '#58a05a', R * .045, 1);
    const rond = (r, a, b) => { const u = g.createRadialGradient(D.X(x), D.Y(y), 0, D.X(x), D.Y(y), r * D.u); u.addColorStop(0, a); u.addColorStop(1, b); g.fillStyle = u; g.beginPath(); g.arc(D.X(x), D.Y(y), r * D.u, 0, 7); g.fill(); };
    if (q < .995) { rond(R * .975, '#cdbfb2', '#b5a598'); for (let i = 0; i < 70; i++) { const r = R * (q + (.955 - q) * hasard(i + 3)), a = hasard(i + 47) * 6.283; if (r > R * q + .05) D.ball_(this.pt(x, y, r, a), .03 * R / 3, '#93826f', .55); } } if (q > .012) rond(R * .975 * q, '#e8a35c', '#c9702e');
    if (o.puits) { const w = .17 * R; D.plaque(x, y + R * .49, w, R * 1.06, '#fdf3e2', 1, 0); for (const e of [-1, 1]) D.ligne([[x + e * w / 2, y - .04 * R], [x + e * w / 2, y + R * 1.02]], '#6b3a1a', .05, 1); D.ligne([[x - w / 2, y - .04 * R], [x + w / 2, y - .04 * R]], '#6b3a1a', .05, 1); } return k => [x, y + k * R];
  },
  /* ================= Kepler's orbits =================
     an ellipse with one focus at F = [x, y]: a = half its length in units, e = its eccentricity, q = direction of the closest point (radians), travelled counterclockwise (sens = -1: clockwise). M = the time in turns: 0 = closest point, .5 = farthest.
     Gives { P(M): the place, pl(u): the place at the angle u seen from the centre, v(M): the velocity (1 = the speed on a circle of radius a), r(M): the distance to F in units of a, C: the centre, G: the other focus, b: half its width,
     trace(al, { c, w, de, a, tirets }): the path, all of it or from the time de to the time a, aire(M0, M1, c, al): the area swept between two times } */
  orbite(F, a, e, q = 0, sens = 1) {
    const c = Math.cos(q), s = Math.sin(q), b = a * Math.sqrt(1 - e * e), TAU = 2 * Math.PI, tour = (x, y) => [x * c - y * sens * s, x * s + y * sens * c];
    const E = M => { const n = Math.floor(M), m = (M - n) * TAU; let u = e < .8 ? m : Math.PI; for (let i = 0; i < 40; i++) { const d = (u - e * Math.sin(u) - m) / (1 - e * Math.cos(u)); u -= d; if (Math.abs(d) < 1e-9) break; } return u + n * TAU; };
    const pl = u => { const p = tour(a * (Math.cos(u) - e), b * Math.sin(u)); return [F[0] + p[0], F[1] + p[1]]; }, arc = (u0, u1) => { const n = Math.max(2, Math.ceil(Math.abs(u1 - u0) * 26)); return Array.from({ length: n + 1 }, (_, i) => pl(L(u0, u1, i / n))); }, g = tour(-2 * a * e, 0);
    return {
      F, a, b, e, q, C: [F[0] + g[0] / 2, F[1] + g[1] / 2], G: [F[0] + g[0], F[1] + g[1]], P: M => pl(E(M)), pl, r: M => 1 - e * Math.cos(E(M)),
      v: M => { const u = E(M), k = 1 / (1 - e * Math.cos(u)); return tour(-Math.sin(u) * k, b / a * Math.cos(u) * k); },
      trace(al = 1, o = {}) { if (al < .01) return; const u0 = E(o.de ?? 0), u1 = o.a === undefined ? u0 + TAU : E(o.a); D.ligne(arc(u0, u1), o.c || '#c7d2ee', o.w || .06, al, { tirets: o.tirets, rond: 1 }); },
      aire(M0, M1, c, al = 1) { if (al < .01 || M1 - M0 < 1e-4) return; D.ligne([F, ...arc(E(M0), E(M1))], c, 0, al, { ferme: 1, plein: c }); }
    };
  },
  /* a comet, z = radius of the glow around it. o.S = where the Sun is (the tails point away from it), o.q = length of the tails (0 to 1) */
  comete(x, y, z, o = {}) {
    const S = o.S || [x - 1, y], q = o.q ?? 1, l = 2 + 9 * q; Dc.plume(x, y, z, { ...o, rot: Math.atan2(y - S[1], x - S[0]) }, (g, p) => {
      const file = (c, f) => { const d = g.createLinearGradient(0, 0, l, 0); d.addColorStop(0, `rgba(${c},${.75 * Math.min(1, .25 + q)})`); d.addColorStop(1, `rgba(${c},0)`); g.fillStyle = d; g.beginPath(); f(); g.fill(); };
      if (q > .01) { file('255,226,170', () => { g.moveTo(0, .62); g.quadraticCurveTo(l * .5, .75, l * .92, 2.5 * q + .5); g.quadraticCurveTo(l * .55, -.05, 0, -.5); }); file('140,196,255', () => { g.moveTo(0, .42); g.lineTo(l, .30); g.lineTo(l, -.55); g.lineTo(0, -.55); }); }
      const h = g.createRadialGradient(0, 0, 0, 0, 0, 1); h.addColorStop(0, 'rgba(255,255,255,1)'); h.addColorStop(.35, 'rgba(214,236,255,.85)'); h.addColorStop(1, 'rgba(150,200,255,0)'); g.fillStyle = h; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(0, 0, .34, 0, 7); g.fill();
    });
  },
  /* a pencil: its tip is at (x, y), z = its length, o.rot = the direction of its other end (radians) */
  crayon(x, y, z, o = {}) { Dc.plume(x, y, z, o, (g, p) => { p('M0 0 L.16 .055 V-.055 Z', '#e9c796'); p('M0 0 L.05 .017 V-.017 Z', '#2b2f3c'); p('M.16 .055 H.88 V-.055 H.16 Z', ['#f2b632', '#c98612', .055, -.055]); p('M.16 .018 H.88', null, '#ffd97c', .012); p('M.88 .058 H.93 V-.058 H.88 Z', '#aab2c2'); p('M.93 .055 H.98 Q1 0 .98 -.055 H.93 Z', '#e07a86'); }); },
  /* the dome of a big telescope: (x, y) = the middle of its base, z = units for its whole width. o.ouvert = 0 to 1: the slit opens */
  dome(x, y, z, o = {}) {
    const f = o.ouvert ?? 1; Dc.plume(x, y, z, o, (g, p) => {
      p('M-.42 0 H.42 V.40 H-.42 Z', ['#dfe5ee', '#9fa9bd', 0, .4]); for (let i = -3; i < 4; i++) p(`M${i * .12 - .025} .10 h.05 v.16 h-.05 Z`, '#6d7890'); p('M-.5 .38 H.5 V.45 H-.5 Z', '#c3cbd9'); p('M-.48 .45 A.48 .48 0 0 0 .48 .45 Z', ['#ffffff', '#b4bed0', .93, .45]);
      p(`M${-.06 - .05 * f} .45 L${-.05 - .04 * f} .925 L${.05 + .04 * f} .925 L${.06 + .05 * f} .45 Z`, f > .05 ? '#232a42' : '#d5dbe6'); if (f > .3) { p('M-.05 .45 L-.035 .84 L.035 .84 L.05 .45 Z', '#7f8ba6'); p('M-.045 .84 h.09 v.03 h-.09 Z', '#c9d3ea'); }
    });
  }
};
