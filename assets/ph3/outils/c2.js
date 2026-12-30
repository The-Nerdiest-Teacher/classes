/* The drawings shared by the lessons on Newton's laws (deuxieme, labonewton, troisieme), object C2. Loaded after decor.js.
   Same habits as Dc: in metres when a thing has a real size, z = units for one metre, (x, y) = where it touches the ground, al = opacity, sens = -1 turns it to the left.
     the store   panier (grocery cart), rayon (aisle), pousseur (someone who walks and pushes)
     the lab     paillasse (wall and table), voie (a track on the table), tour (a cart with three fans)
     the rink    bande (boards and glass)
     the street  rue, panne (a car with its hazard lights), trio (three people who push)
     outdoors    panneau and anneau (basketball), banquise (snow), chien, qamutiik, parka, attelage (a dog team) */

const C2 = {
  /* ================= the grocery store ================= */
  /* one product, for the pen: [kind, x, y of its foot, width, height, colour] */
  article_(g, p, [t, a, b, w, h, c]) {
    if (t === 'boite') { p(`M${a - w / 2} ${b} h${w} v${h} h${-w} Z`, [clair(c, .15), sombre(c, .12), b + h, b]); p(`M${a - w / 2} ${b + h * .55} h${w} v${h * .2} h${-w} Z`, 'rgba(255,255,255,.75)'); }
    if (t === 'lait') { p(`M${a - w / 2} ${b} h${w} v${h * .72} l${-w * .28} ${h * .28} h${-w * .44} l${-w * .28} ${-h * .28} Z`, [c, sombre(c, .14), b + h, b]); p(`M${a - w / 2} ${b + h * .22} h${w} v${h * .26} h${-w} Z`, '#1f7fe0'); }
    if (t === 'sac') { p(`M${a - w / 2} ${b} h${w} l${-w * .08} ${h} h${-w * .84} Z`, [clair(c, .2), sombre(c, .12), b + h, b]); p(`M${a - w * .3} ${b + h * .78} h${w * .6}`, null, sombre(c, .35), .012); }
    if (t === 'pommes') for (const [i, j] of [[-.07, .06], [.06, .055], [0, .14], [-.12, .13], [.11, .13]]) { g.fillStyle = i > .02 ? sombre(c, .12) : c; g.beginPath(); g.arc(a + i, b + j, .062, 0, 7); g.fill(); }
    if (t === 'melon') { g.fillStyle = c; g.beginPath(); g.ellipse(a, b + .08, .13, .09, 0, 0, 7); g.fill(); p(`M${a - .06} ${b + .16} q.03 -.08 0 -.16 M${a + .03} ${b + .165} q.03 -.08 0 -.17`, null, sombre(c, .35), .018); }
    if (t === 'pain') p(`M${a - w / 2} ${b + .02} q${w * .1} ${h * .9} ${w * .3} ${h * .8} h${w * .45} q${w * .22} 0 ${w * .25} ${-h * .5} q${-w * .1} ${-h * .5} ${-w * .3} ${-h * .4} h${-w * .5} q${-w * .15} 0 ${-w * .2} ${h * .1} Z`, [clair(c, .3), c, b + h, b]);
    if (t === 'eau') { p(`M${a - w / 2} ${b} h${w} v${h} h${-w} Z`, 'rgba(160,205,240,.75)', '#5f97c4', .01); for (let i = 0; i < 6; i++) { const X = a - w / 2 + w * (i + .5) / 6; p(`M${X - .03} ${b + .01} h.06 v${h * .7} l-.018 .03 h-.024 l-.018 -.03 Z`, 'rgba(255,255,255,.75)'); p(`M${X - .013} ${b + h * .88} h.026 v.025 h-.026 Z`, '#1f55e0'); } }
    if (t === 'ananas') { g.fillStyle = c; g.beginPath(); g.ellipse(a, b + .09, .062, .09, 0, 0, 7); g.fill(); p(`M${a} ${b + .16} l-.07 .10 l.045 -.04 l.005 .08 l.02 0 l.01 -.08 l.05 .04 Z`, '#3f8f4d'); }
  },
  /* a cart of 1.0 m pushed from the left. o.plein = 0 to 1: how full, o.d = metres travelled. The handle is at (-.52, 1.02) */
  ACHATS: [['pommes', -.22, .50, .22, .16, '#d8322a'], ['lait', .02, .49, .13, .27, '#ffffff'], ['boite', .20, .50, .17, .25, '#1f7fe0'], ['sac', .37, .53, .17, .20, '#c39a6b'], ['boite', -.10, .66, .16, .27, '#ffb81c'], ['lait', .10, .74, .12, .25, '#e8f2ff'], ['melon', -.27, .79, .15, .15, '#3f8f4d'], ['boite', .27, .74, .19, .27, '#12884f'], ['pain', .02, .92, .55, .09, '#d99a4e'], ['ananas', -.13, .93, .12, .19, '#d9a02e'], ['boite', .22, .97, .16, .24, '#c9187a'], ['sac', -.30, .92, .19, .23, '#e58a3a'], ['lait', .06, .99, .12, .25, '#ffffff'], ['boite', .39, .93, .13, .20, '#7a4fd6'], ['eau', .10, .22, .48, .19, '#7fc0ee'], ['boite', -.27, .22, .22, .21, '#d9a86c']],
  panier(x, y, z, o = {}) {
    const d = (o.d || 0) / .06, n = Math.round((o.plein || 0) * this.ACHATS.length); Dc.ombre(x, y, 1.15 * z, o.al ?? 1);
    Dc.plume(x, y, z, o, (g, p) => {
      p('M-.33 .47 L-.42 .16 H.46 M.40 .52 L.46 .16', null, '#7b849a', .035); p('M-.40 .20 H.44', null, '#aab2c2', .02);
      p('M-.43 .97 L.52 .90 L.42 .51 L-.35 .46 Z', 'rgba(205,213,228,.45)');
      for (const A of this.ACHATS.slice(0, n)) this.article_(g, p, A);
      let q = ''; for (let i = 0; i <= 13; i++) { const k = i / 13; q += `M${L(-.43, .52, k)} ${L(.97, .90, k)} L${L(-.35, .42, k)} ${L(.46, .51, k)} `; } for (let i = 1; i < 5; i++) { const k = i / 5; q += `M${L(-.43, -.35, k)} ${L(.97, .46, k)} L${L(.52, .42, k)} ${L(.90, .51, k)} `; } p(q, null, '#8d96aa', .011);
      p('M-.43 .97 L.52 .90 L.42 .51 L-.35 .46 Z', null, '#7b849a', .026); p('M-.42 .97 L-.52 1.02', null, '#7b849a', .03); p('M-.56 1.02 H-.44', null, '#d8322a', .05);
      for (const a of [-.40, .44]) { p(`M${a} .16 V.08`, null, '#59607a', .04); g.fillStyle = '#2f3448'; g.beginPath(); g.arc(a, .06, .06, 0, 7); g.fill(); g.fillStyle = '#c6ccd8'; g.beginPath(); g.arc(a + Math.cos(-d) * .022, .06 + Math.sin(-d) * .022, .016, 0, 7); g.fill(); }
    });
  },
  /* an aisle, behind everything: shelves 2.18 m high from edge to edge, and the floor. o.dx = metres travelled by the camera, o.haut = height in metres of the hanging signs, o.heure = [hours, minutes]: a clock between two signs */
  rayon(y, z, al = 1, o = {}) {
    if (al < .01) return; const b = D.bords, T = ['#e58a83', '#f3c566', '#8fc3ea', '#9ed3a6', '#c7aee8', '#f2ab7d', '#f2f4f8', '#7fc8c4'], dx = (o.dx || 0) * z, l = 1.9 * z, m = (b.l + b.r) / 2;
    D.groupe(al, () => {
      D.plaque(m, y + 1.6 * z + 3, b.r - b.l + 1, 3.2 * z + 6, '#eef1f7', 1, 0);
      for (let i = Math.floor((b.l + dx) / l) - 1; i * l - dx < b.r + l; i++) {
        const X = i * l - dx; D.plaque(X + l / 2, y + 1.09 * z, l, 2.18 * z, '#cfd6e3', 1, .02);
        for (let j = 0; j < 4; j++) { const Y = y + (.14 + j * .52) * z; let x = X + .07 * z, n = 0; D.plaque(X + l / 2, Y + .235 * z, l - .08 * z, .47 * z, '#dde3ed', 1, .02);
          while (x < X + l - .16 * z && n < 14) { const q = i * 53 + j * 17 + n, w = (.11 + .10 * hasard(q)) * z, h = (.24 + .17 * hasard(q + 7)) * z, c = T[Math.floor(hasard(q >> 1) * 8)]; if (hasard(q + 31) > .06) { D.plaque(x + w / 2, Y + h / 2, w * .94, h, melange(c, '#e9edf5', .38), 1, .03); D.plaque(x + w / 2, Y + h * .52, w * .94, h * .22, 'rgba(255,255,255,.55)', 1, 0); } x += w; n++; }
          D.plaque(X + l / 2, Y - .03 * z, l, .07 * z, '#aeb8ca', 1, .01); }
        D.plaque(X, y + 1.09 * z, .06 * z, 2.18 * z, '#9aa5ba', 1, .01); }
      if (o.haut) for (let i = Math.floor((b.l + dx) / (3 * l)) - 1; i * 3 * l - dx < b.r + 3 * l; i++) { const X = i * 3 * l - dx + 1.05 * l, Y = y + o.haut * z; this.enseigne(X, Y, z, mod(i, 3)); if (o.heure) this.horloge(X + 1.55 * l, Y, .23 * z, ...o.heure); }
      Dc.sol(y, 'beton', 1); for (let i = Math.floor((b.l + dx) / (.8 * z)) - 1; i * .8 * z - dx < b.r + 1; i++) D.ligne([[i * .8 * z - dx, y - .05], [i * .8 * z - dx - .7, b.b - .2]], '#b7bdca', .03);
    });
  },
  /* a sign that hangs from the ceiling, with pictures of what the aisle sells; k = 0, 1 or 2 */
  enseigne(x, y, z, k = 0, o = {}) {
    const E = [[['pommes', -.44, -.13, .22, .16, '#d8322a'], ['ananas', -.02, -.17, .12, .19, '#d9a02e'], ['melon', .42, -.14, .15, .15, '#3f8f4d']], [['lait', -.45, -.16, .15, .31, '#dcebff'], ['pain', .02, -.06, .46, .12, '#d99a4e'], ['lait', .48, -.16, .15, .31, '#ffe6ad']], [['boite', -.44, -.15, .19, .29, '#c9187a'], ['boite', 0, -.15, .21, .25, '#1f7fe0'], ['sac', .45, -.15, .20, .28, '#c39a6b']]][k];
    Dc.plume(x, y, z, o, (g, p) => { p('M-.56 .2 V2 M.56 .2 V2', null, '#9aa5ba', .022); p('M-.76 -.25 H.76 C.79 -.25 .81 -.23 .81 -.20 V.20 C.81 .23 .79 .25 .76 .25 H-.76 C-.79 .25 -.81 .23 -.81 .20 V-.20 C-.81 -.23 -.79 -.25 -.76 -.25 Z', '#2b6f7f'); p('M-.75 -.20 H.75 V.20 H-.75 Z', '#f7fafc'); for (const A of E) this.article_(g, p, A); });
  },
  /* a clock on the wall that says h o'clock and m minutes */
  horloge(x, y, r, h, m, al = 1) { Dc.plume(x, y, r, { al }, (g, p) => { g.fillStyle = '#3c4156'; g.beginPath(); g.arc(0, 0, 1.12, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(0, 0, .95, 0, 7); g.fill(); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; p(`M${.72 * Math.sin(a)} ${.72 * Math.cos(a)} L${.86 * Math.sin(a)} ${.86 * Math.cos(a)}`, null, '#3c4156', i % 3 ? .05 : .10); } for (const [a, l, w] of [[(h + m / 60) * Math.PI / 6, .46, .15], [m * Math.PI / 30, .70, .10]]) { g.strokeStyle = '#1b1633'; g.lineWidth = w; g.beginPath(); g.moveTo(0, 0); g.lineTo(l * Math.sin(a), l * Math.cos(a)); g.stroke(); } g.fillStyle = '#d8322a'; g.beginPath(); g.arc(0, 0, .09, 0, 7); g.fill(); }); },
  /* walking, then running when v (m/s) grows; p = phase, 1 = two steps */
  allure(p, v = 0) { const a = Dc.poses('marche', p), b = Dc.poses('court', p), k = seg(v, 1.4, 2.8), m = (u, w) => u.map((e, i) => L(e, w[i], k)); return { ...a, j1: m(a.j1, b.j1), j2: m(a.j2, b.j2), saut: L(0, b.saut, k) }; },
  /* someone who walks and pushes something whose handle is at (hx, hy), in metres from (x, y). o.d = metres walked, o.v = speed, o.pente = how much the body leans (negative: leans back to hold it) */
  pousseur(x, y, z, o = {}) { const p = (o.d || 0) / 1.45, t = o.pente ?? 12; return Dc.perso(x, y, z, { qui: 0, ...o, p, pose: { ...this.allure(p, o.v), t, te: -t * .6 }, mains: [[o.hx, o.hy], [o.hx - .02, o.hy + .01]], coude: o.coude ?? 1 }); },
};
Object.assign(C2, {
  /* ================= the lab =================
     the wall, and a table seen a little from above that begins at the height y and goes down to the bottom */
  paillasse(y, al = 1, o = {}) {
    if (al < .01) return; const b = D.bords, l = b.r - b.l + 1, m = (b.l + b.r) / 2; D.groupe(al, () => {
      const g = D.g; D.plaque(m, y + 7, l, 14, o.mur || '#dbe5f1', 1, 0); D.plaque(m, y + .52, l, .10, '#c9d6e6', 1, 0);
      const q = g.createLinearGradient(0, D.Y(y), 0, D.Y(b.b)); q.addColorStop(0, '#f3e6cd'); q.addColorStop(1, '#e8d2ab'); g.fillStyle = q; g.fillRect(D.X(b.l) - 4, D.Y(y), l * D.u + 8, (y - b.b) * D.u + 4);
      D.ligne([[b.l - .3, y], [b.r + .3, y]], '#fbf4e4', .10); D.ligne([[b.l - .3, y + .06], [b.r + .3, y + .06]], '#cdb58c', .05);
      for (let i = 0; i < 26; i++) { const Y = y - .25 - hasard(i + 3) * (y - b.b), X = b.l + hasard(i + 40) * l, w = 1.2 + 3 * hasard(i + 80); D.ligne([[X, Y], [X + w * .5, Y + .03 * (i % 3 - 1)], [X + w, Y]], '#d8bd8d', .03, .55); }
    });
  },
  /* a track that lies on the table, from x0 to x1, with its shadow; pas = distance between two marks (units), dx = how far the marks have moved back (units) */
  voie(x0, x1, y, al = 1, o = {}) {
    if (al < .01) return; const pas = o.pas || .7, dx = o.dx || 0, h = o.h || .24; D.groupe(al, () => {
      D.plaque((x0 + x1) / 2 + .06, y - h - .05, x1 - x0 + .05, .20, 'rgba(110,78,30,.22)', 1, .08); D.plaque((x0 + x1) / 2, y - h / 2, x1 - x0, h, '#b4bccb', 1, .05); D.plaque((x0 + x1) / 2, y - h * .30, x1 - x0, h * .6, '#e9edf4', 1, .05);
      for (let i = Math.ceil((x0 + .1 + dx) / pas); i * pas - dx < x1 - .06; i++) { const X = i * pas - dx, k = mod(i, 5); D.ligne([[X, y - h + .02], [X, y - h + (k ? .09 : .16)]], '#59607a', k ? .025 : .04); }
      if (o.bouts !== 0) for (const X of [x0 + .1, x1 - .1]) D.plaque(X, y - h / 2, .2, h + .08, '#59607a', 1, .05);
    });
  },
  /* a cart with a tower of three small fans at its back, that blow to the left; w = its length in units (.30 m), like Dc.chariot. o.on = how many turn, o.t = time, o.vent = strength of the wind (1), o.s = distance between two fans (.25 w), o.masses = slabs of metal on it, o.txt */
  tour(x, y, w, o = {}) {
    const on = o.on ?? 1, t = o.t || 0, s = o.s || .25, r = s * .455, e = r * .36, X = -.43, vent = o.vent ?? 1; Dc.plume(x, y, w, { al: o.al }, (g, p) => {
      p(`M-.30 .30 V${.33 + 3 * s}`, null, '#7f889c', .055); p(`M-.312 .32 V${.32 + 3 * s}`, null, '#dfe4ec', .015);
      for (let i = 0; i < 3; i++) {
        const Y = .345 + s * (i + .5), m = i < on, a0 = m ? t * 17 + i * 2 : .5 + i * .7;
        if (m) for (let k = 0; k < 5; k++) { const f = mod(t * 1.7 * (.6 + .4 * vent) + hasard(i * 5 + k), 1), x1 = X - .07 - f * .46 * vent, a = Math.sin(Math.PI * f) * .85; g.strokeStyle = `rgba(66,140,206,${a})`; g.lineWidth = .017; g.beginPath(); g.moveTo(x1, Y + (k - 2) * r * .42); g.lineTo(x1 - .14 * vent, Y + (k - 2) * r * .46); g.stroke(); }
        p(`M${X + .02} ${Y - r * .34} H-.285 V${Y + r * .34} H${X + .02} Z`, m ? '#d8322a' : '#6b7489'); g.fillStyle = m ? '#59e08a' : '#9aa3b5'; g.beginPath(); g.arc(-.315, Y, r * .13, 0, 7); g.fill();
        g.fillStyle = m ? 'rgba(255,214,170,.75)' : 'rgba(255,255,255,.72)'; g.beginPath(); g.ellipse(X, Y, e, r, 0, 0, 7); g.fill();
        g.fillStyle = m ? '#ff8a1f' : '#98a2b6'; for (let k = 0; k < 3; k++) { const a = a0 + k * 2.0944, P = u => [X + e * .9 * Math.cos(u), Y + r * .9 * Math.sin(u)]; g.beginPath(); g.moveTo(X, Y); g.lineTo(...P(a - .34)); g.lineTo(...P(a)); g.lineTo(...P(a + .34)); g.closePath(); g.fill(); }
        g.strokeStyle = m ? '#3c4156' : '#7f889c'; g.lineWidth = .02; g.beginPath(); g.ellipse(X, Y, e, r, 0, 0, 7); g.stroke(); g.fillStyle = '#3c4156'; g.beginPath(); g.arc(X, Y, r * .13, 0, 7); g.fill();
      }
      for (let i = 0; i < (o.masses || 0); i++) p(`M-.20 ${.345 + i * .115} h.58 v.105 h-.58 Z`, ['#d5dae4', '#8f98ab', .45 + i * .115, .345 + i * .115], '#6b7386', .01);
    });
    Dc.chariot(x, y, w, { al: o.al, c: o.c, txt: o.txt, size: o.size });
  },
  /* ================= the rink =================
     the boards behind the ice: y = where the ice begins. o.dx = metres travelled, z = units for one metre */
  bande(y, z, al = 1, o = {}) {
    if (al < .01) return; const b = D.bords, dx = (o.dx || 0) * z, m = (b.l + b.r) / 2, l = b.r - b.l + 1, H = 1.07 * z; D.groupe(al, () => {
      const g = D.g, q = g.createLinearGradient(0, 0, 0, D.Y(y)); q.addColorStop(0, '#b9c6de'); q.addColorStop(1, '#dde6f3'); g.fillStyle = q; g.fillRect(0, 0, D.W, D.Y(y) + 2);
      for (let j = 0; j < 7; j++) { const Y = y + H + (1.0 + j * .62) * z; if (Y > b.h + 1) break; for (let i = Math.floor((b.l + dx * .8) / (.62 * z)) - 1; i * .62 * z - dx * .8 < b.r + 1; i++) { const X = (i + (j % 2) * .5) * .62 * z - dx * .8; if (hasard(i * 13 + j * 71) > .34) { const c = ['#8fa2c6', '#a7b6d3', '#9a93bd', '#8bb0c4', '#b3a7c4'][Math.floor(hasard(i * 7 + j) * 5)]; D.ball_([X, Y], .13 * z, c, .75); D.plaque(X, Y - .30 * z, .40 * z, .40 * z, c, .75, .12 * z); } } }
      D.plaque(m, y + H + .62 * z, l, 1.22 * z, 'rgba(226,240,252,.55)', 1, 0); for (let i = Math.floor((b.l + dx) / (2.4 * z)) - 1; i * 2.4 * z - dx < b.r + 1; i++) D.ligne([[i * 2.4 * z - dx, y + H], [i * 2.4 * z - dx, y + H + 1.22 * z]], '#ffffff', .06);
      D.plaque(m, y + H / 2, l, H, '#fbfcff', 1, 0); D.plaque(m, y + .12 * z, l, .24 * z, '#ffc83a', 1, 0); D.ligne([[b.l - .3, y + H], [b.r + .3, y + H]], '#2b5fc4', .13 * z / 1.4); for (let i = Math.floor((b.l + dx) / (2.4 * z)) - 1; i * 2.4 * z - dx < b.r + 1; i++) D.ligne([[i * 2.4 * z - dx, y + .24 * z], [i * 2.4 * z - dx, y + H]], '#d9e0ec', .04);
      Dc.sol(y, 'glace', 1, { dx: o.dx, z });
    });
  },
  /* ================= the street =================
     y = the edge of the road; a car stands a little lower (y - .2 z). Houses and trees on the other side, smaller and slower: they are farther. o.dx = metres travelled by the camera */
  rue(y, z, al = 1, o = {}) {
    if (al < .01) return; const b = D.bords, m = (b.l + b.r) / 2, l = b.r - b.l + 2, dx = (o.dx || 0) * z, yl = y + .36 * z, e = z * .47, pas = 5.4 * z, F = [['#f4e6cd', '#b9584a'], ['#e3ebe8', '#5b7690'], ['#f3ddd2', '#8a6656']]; D.groupe(al, () => {
      Dc.ciel('jour', 1, { y: yl }); for (let i = Math.floor((b.l + dx * .05) / (7.5 * z)) - 1; i * 7.5 * z - dx * .05 < b.r + 4 * z; i++) Dc.nuage((i * 7.5 + 2 * hasard(i + 2)) * z - dx * .05, yl + (3.5 + .9 * hasard(i + 6)) * z, 1.9 * z, .85);
      Dc.collines(yl, 1.25 * z, 1, { dx: (o.dx || 0) * 1.5, c: '#cfe4cb', c2: '#bcd9b3' });
      for (let i = Math.floor((b.l + dx * .55) / pas) - 1; i * pas - dx * .55 < b.r + pas; i++) { const X = i * pas - dx * .55, [c, toit] = F[mod(i, 3)]; Dc.arbre(X + 2.75 * z, yl, e, { h: 5.0 + 1.2 * hasard(i), c: mod(i, 2) ? '#7dbd6c' : '#6fb062' }); Dc.maison(X, yl, e * .92, { c, toit }); }
      D.plaque(m, y + .23 * z, l, .27 * z, '#93c877', 1, 0); D.plaque(m, y + .06 * z, l, .12 * z, '#dfe3ea', 1, 0); D.ligne([[b.l - 1, y], [b.r + 1, y]], '#b9c0cd', .035 * z); Dc.sol(y - .015 * z, 'route', 1, { dx: o.dx, z, yl: .60 * z });
    });
  },
  /* a car that has broken down: hazard lights blinking with the time o.t */
  panne(x, y, z, o = {}) { Dc.auto(x, y, z, { d: 0, c: '#1f7fe0', chauffeur: 1, ...o }); if (Math.sin((o.t || 0) * 5.2) > -.1) Dc.plume(x, y, z, { al: o.al }, g => { for (const [a, b] of [[-2.10, .80], [2.06, .74]]) { g.fillStyle = 'rgba(255,150,20,.30)'; g.beginPath(); g.arc(a, b, .26, 0, 7); g.fill(); g.fillStyle = '#ff9a1a'; g.beginPath(); g.arc(a, b, .075, 0, 7); g.fill(); } }); },
  /* three people who push that car: x = its middle. f(first) draws the one on the far side, then the car, then the two others. o.d = metres, o.v = speed, o.fort = 0 to 1: how much they lean */
  trio(x, y, z, auto, o = {}) {
    const al = o.al ?? 1, d = o.d || 0, k = o.fort ?? 1, xb = x - 2.17 * z, un = (qui, e, dy, hx, hy, p, plus = {}) => { const q = p + d / 1.5, X = xb - e * z; Dc.perso(X, y + dy * z, z, { qui, al, p: q, pose: { ...C2.allure(q, o.v), t: L(15, 33, k), te: -L(10, 21, k) }, mains: [[hx + e, hy], [hx + e - .03, hy + .04]], coude: 1, ...plus }); };
    un(3, -.12, .15, .84, 1.10, .62, { ombre: 0 }); auto(); un(1, .60, .06, .03, .93, .30, { haut: '#e9a400' }); un(4, .82, -.05, -.05, .92, .78, { haut: '#6a49c9' }); return [xb, y + .92 * z];
  },
  /* ================= outdoors =================
     a basketball hoop on its pole: (x, y) = the foot of the pole, the rim (.45 m wide) stands on its left at 3.05 m, its middle at x - .89 z. o.filet = 0 to 1: the net moves; anneau with o.devant = 1: only the front of the rim, over the ball */
  panneau(x, y, z, o = {}) { const k = (o.filet || 0) * .06; Dc.plume(x, y, z, o, (g, p) => { p('M-.07 0 H.07 V3.0 L-.55 3.35 L-.6 3.25 L-.07 2.85 Z', ['#8d96a8', '#59607a', 3.3, 0]); p('M-.66 2.90 H-.60 V3.96 H-.66 Z', ['#ffffff', '#c9d2e2', 3.96, 2.9], '#7b849a', .015); }); },
  anneau(x, y, z, o = {}) { const k = (o.filet || 0), al = o.al ?? 1, X = -.89; Dc.plume(x, y, z, o, (g, p) => { if (o.devant !== 1) { let q = ''; for (let i = 0; i <= 6; i++) { const a = X - .225 + i * .075, b = X - .13 + i * .0433; q += `M${a} 3.05 L${b} ${2.65 - k * .08} `; } for (let j = 1; j < 4; j++) { const f = j / 4; q += `M${X - .225 + f * .095} ${3.05 - f * .4} Q${X} ${3.02 - f * .4 - k * .06} ${X + .225 - f * .095} ${3.05 - f * .4} `; } p(q, null, 'rgba(255,255,255,.95)', .016); } p(`M${X - .225} 3.05 H${X + .23}`, null, '#e2521d', .035); }); },
  /* a plain of snow under a pale sky. y = the horizon, dx = metres travelled, z = units for one metre */
  banquise(y, z, al = 1, o = {}) {
    if (al < .01) return; const b = D.bords, dx = o.dx || 0, g = D.g; D.groupe(al, () => {
      const q = g.createLinearGradient(0, 0, 0, D.Y(y)); q.addColorStop(0, '#cfe2f5'); q.addColorStop(1, '#fbf6ee'); g.fillStyle = q; g.fillRect(0, 0, D.W, D.Y(y) + 2); if (o.soleil) { D.ball_(o.soleil, 1.05, '#ffffff', .45); D.ball_(o.soleil, .62, '#fff3cf', 1); }
      Dc.collines(y, 1.15, 1, { c: '#e2e9f4', c2: '#cfdcec', dx: dx * 1.4 }); Dc.sol(y, 'neige', 1);
      for (let i = Math.floor((b.l + dx * z) / 2.1) - 1; i * 2.1 - dx * z < b.r + 2; i++) { const X = i * 2.1 - dx * z + hasard(i) * 1.2, Y = y - .3 - hasard(i + 7) * 3.2, w = .5 + hasard(i + 3) * .9; D.ligne([[X, Y], [X + w * .4, Y + .05], [X + w, Y]], '#c3d3e8', .05); }
    });
  },
  /* ================= the dog team =================
     a sled dog, .62 m at the shoulder, running to the right. o.p = phase of the gallop (1 = one stride of about 1.5 m), o.c = coat, o.b = belly and mask, o.h = harness. Gives the place where the line is tied */
  chien(x, y, z, o = {}) {
    const c = o.c || '#6d7686', b = o.b || '#f4f1ea', h = o.h || '#d8322a', p0 = o.p || 0, saut = o.arret ? 0 : .022 * Math.sin(p0 * 4 * Math.PI), al = o.al ?? 1; if (o.ombre !== 0) Dc.ombre(x, y, 1.05 * z, al);
    Dc.plume(x, y, z, o, (g, p) => {
      const memb = (P, w0, w1, k) => { const [q, r] = P, d = Math.atan2(r[1] - q[1], r[0] - q[0]); g.fillStyle = k; g.beginPath(); g.arc(q[0], q[1], w0, d + Math.PI / 2, d + 1.5 * Math.PI); g.arc(r[0], r[1], w1, d - Math.PI / 2, d + Math.PI / 2); g.closePath(); g.fill(); };
      const pied = (f, a) => { if (o.arret) return [a, 0]; f = mod(f, 1); if (f < .52) return [L(a, -a, f / .52), 0]; const u = (f - .52) / .48; return [L(-a, a, ez(u)), .15 * Math.sin(Math.PI * u)]; };
      const patte = (hx, hy, f, a, avant, k) => { const q = pied(f, a), F = [hx + (avant ? .03 : -.05) + q[0], q[1] + .035], [G, E] = Dc.bras_([hx, hy + saut], F, avant ? .235 : .25, avant ? .235 : .24, avant ? -1 : 1), t = k ? sombre(c, .30) : c, u = k ? sombre(b, .22) : b; memb([[hx, hy + saut], G], avant ? .062 : .088, avant ? .036 : .044, t); memb([G, E], avant ? .034 : .038, .024, avant ? u : t); memb([mix(G, E, .5), E], .029, .025, u); g.fillStyle = u; g.beginPath(); g.ellipse(E[0] + .022, E[1] - .012, .045, .024, 0, 0, 7); g.fill(); };
      patte(.20, .43, p0 + .5, .17, 1, 1); patte(-.27, .47, p0 + .02, .17, 0, 1);
      g.save(); g.translate(0, saut);
      p('M-.33 .60 C-.47 .66 -.53 .80 -.44 .90 C-.37 .98 -.24 .96 -.21 .86 C-.19 .79 -.25 .74 -.30 .77 C-.27 .80 -.28 .85 -.33 .85 C-.40 .84 -.38 .72 -.27 .66 Z', c); p('M-.40 .88 C-.34 .93 -.26 .91 -.24 .85 C-.23 .81 -.26 .79 -.29 .79 C-.27 .82 -.29 .87 -.34 .87 Z', b);
      p('M-.39 .58 C-.40 .68 -.30 .71 -.18 .69 C-.02 .66 .10 .68 .21 .71 C.29 .75 .35 .83 .42 .91 L.58 .80 C.56 .66 .48 .54 .40 .46 C.32 .38 .20 .37 .08 .385 C-.06 .41 -.15 .44 -.22 .43 C-.33 .43 -.38 .50 -.39 .58 Z', [c, sombre(c, .10), .9, .4]);
      p('M.555 .76 C.55 .64 .48 .54 .40 .46 C.32 .38 .20 .37 .08 .385 C-.02 .40 -.10 .425 -.17 .435 C-.04 .47 .12 .47 .25 .52 C.36 .57 .43 .66 .45 .77 Z', b);
      p('M.405 .885 C.39 .96 .41 1.03 .435 1.055 C.48 1.03 .505 .98 .51 .935 Z', sombre(c, .22)); p('M.36 .85 C.38 .95 .48 .985 .56 .955 C.61 .935 .64 .90 .66 .875 L.742 .850 C.775 .842 .778 .80 .748 .782 C.69 .752 .63 .735 .57 .73 C.48 .725 .40 .77 .36 .85 Z', c);
      p('M.60 .888 L.742 .847 C.775 .84 .778 .80 .748 .782 C.69 .752 .63 .735 .57 .73 C.51 .73 .455 .75 .42 .79 C.48 .80 .53 .83 .555 .87 C.57 .885 .585 .892 .60 .888 Z', b);
      p('M.445 .92 C.435 .985 .46 1.05 .495 1.075 C.535 1.04 .555 .985 .55 .94 Z', c); p('M.468 .935 C.465 .985 .48 1.02 .497 1.04 C.52 1.015 .53 .975 .528 .945 Z', '#d9a7a0');
      g.fillStyle = '#17131f'; g.beginPath(); g.arc(.598, .892, .0145, 0, 7); g.fill(); g.beginPath(); g.ellipse(.757, .832, .021, .018, 0, 0, 7); g.fill(); p('M.745 .79 C.70 .772 .66 .772 .63 .787', null, sombre(b, .55), .010); if (!o.arret) p('M.695 .768 C.708 .736 .698 .702 .678 .697 C.659 .702 .657 .737 .668 .765 Z', '#e8788a');
      p('M.36 .85 C.36 .72 .33 .60 .24 .505 M.355 .745 C.24 .695 .06 .665 -.08 .678 C-.17 .688 -.25 .70 -.31 .69 M.05 .672 C.04 .60 .04 .50 .05 .40', null, h, .030);
      g.restore(); patte(.23, .43, p0 + .12, .17, 1, 0); patte(-.24, .47, p0 + .40, .17, 0, 0);
    }); return [x - .31 * z * (o.sens || 1), y + (.69 + saut) * z];
  },
  /* a qamutiik, the Inuit sled, 3.6 m long: (x, y) = the ground under its middle; the line is tied at (1.72, .30). o.charge = 0 to 1: the load, o.qui = who sits on it (null: nobody) */
  qamutiik(x, y, z, o = {}) {
    const al = o.al ?? 1; Dc.ombre(x, y, 4.1 * z, al); const q = o.charge ?? 1;
    Dc.plume(x, y, z, o, (g, p) => {
      p('M-1.70 .05 H1.50 C1.70 .07 1.84 .18 1.90 .34 L1.83 .37 C1.77 .27 1.66 .225 1.50 .225 H-1.70 Z', '#7d5024');
      p('M-1.78 0 H1.45 C1.66 .02 1.80 .14 1.86 .32 L1.78 .35 C1.72 .24 1.62 .19 1.45 .185 H-1.78 Z', ['#c58a4c', '#94602c', .3, 0]); p('M-1.78 0 H1.45 C1.55 .01 1.63 .035 1.70 .08', null, '#eef4fb', .035); p('M-1.78 .185 H1.45', null, '#dba868', .02);
      for (let i = 0; i < 11; i++) { const X = -1.70 + i * .31; p(`M${X} .19 h.13 v.055 h-.13 Z`, ['#e2b276', '#b57e42', .245, .19]); p(`M${X + .065} .13 v.06`, null, '#f1e6d0', .02); }
      if (q > 0) { p('M-1.05 .245 H.98 C1.02 .42 .98 .60 .86 .70 C.52 .80 .20 .72 -.10 .76 C-.40 .80 -.72 .78 -.92 .68 C-1.06 .58 -1.08 .40 -1.05 .245 Z', ['#5f8f7a', '#3c6656', .8, .25]); p('M-.92 .68 C-.72 .78 -.40 .80 -.10 .76 C.20 .72 .52 .80 .86 .70 C.60 .72 .30 .66 -.05 .69 C-.40 .73 -.70 .72 -.92 .68 Z', 'rgba(255,255,255,.22)'); p('M-.75 .245 L-.45 .775 L-.10 .245 L.25 .73 L.60 .245 L.80 .72 M-.75 .755 L-.45 .245 L-.10 .755 L.25 .245 L.60 .765 L.90 .245', null, '#f1e6d0', .02); }
    });
    if (o.qui !== null) { const s = o.sens || 1; this.parka(x - 1.30 * z * s, y, z, { sens: s, al, hanche: [0, .31], pose: { t: 4, te: -4, b1: [40, 74], b2: [44, 78], j1: [88, 74], j2: [84, 70] }, mains: [[.42, .74], [.46, .70]], ...(o.perso || {}) }); }
    return [x + 1.78 * z * (o.sens || 1), y + .33 * z];
  },
  /* someone in a parka with a fur hood: Dc.perso with other clothes */
  parka(x, y, z, o = {}) {
    const c = o.haut || '#c9402f'; return Dc.perso(x, y, z, { peau: '#c98e63', haut: c, bas: '#2f3a52', pied: '#e9dcc2', manches: 1, coiffure: 'chauve', ombre: 0, ...o, dans(g, J) { const [tx, ty] = J.tete, a = Math.atan2(ty - J.ep[1], tx - J.ep[0]) - Math.PI / 2; g.save(); g.translate(tx, ty); g.rotate(a * .8); g.fillStyle = sombre(c, .08); g.beginPath(); g.moveTo(.045, .135); g.bezierCurveTo(-.06, .19, -.20, .12, -.19, -.03); g.bezierCurveTo(-.18, -.14, -.12, -.20, -.02, -.20); g.lineTo(.06, -.135); g.bezierCurveTo(-.01, -.10, -.02, .07, .045, .135); g.closePath(); g.fill(); g.fillStyle = '#efe3c8'; for (let i = 0; i < 13; i++) { const f = i / 12 * 2 - 1; g.beginPath(); g.arc(.012 + .05 * f * f, -f * .135, .028 + .006 * (i % 2), 0, 7); g.fill(); } g.fillStyle = '#fbf5e6'; for (let i = 0; i < 12; i++) { const f = (i + .5) / 12 * 2 - 1; g.beginPath(); g.arc(.002 + .05 * f * f, -f * .13, .012, 0, 7); g.fill(); } g.restore(); if (o.dans2) o.dans2(g, J); } });
  },
  /* the sled and its six dogs in a fan hitch, each on its own line: (x, y) = the ground under the middle of the sled. o.d = metres travelled, o.e = how far apart the dogs run (1.35 / 1.9 of z). The team ends 7.6 m in front of x */
  MEUTE: [[2.0, .24, .95, '#6d7686', '#d8322a', 0], [5.1, .18, .96, '#2f3240', '#1f55e0', .29], [3.4, .05, 1, '#b9804c', '#12884f', .58], [6.6, 0, 1, '#e8e2d6', '#c9187a', .87], [2.3, -.22, 1.06, '#4d5568', '#e8a800', .16], [5.2, -.27, 1.07, '#8a5a3a', '#7a4fd6', .45]],
  attelage(x, y, z, o = {}) {
    const d = o.d || 0, e = o.e ?? .71, al = o.al ?? 1, n = o.n ?? 6; D.groupe(al, () => {
      if (o.neige && o.v > .3) for (let i = 0; i < 22; i++) { const f = mod(d * .55 + hasard(i), 1), X = x + (i % 2 ? -1.8 : 1.9 + 4.2 * hasard(i + 60)) * z - f * .9 * z, Y = y + (.02 + .16 * hasard(i + 30) * Math.sin(Math.PI * f)) * z; D.ball_([X, Y], (.02 + .02 * hasard(i + 9)) * z, '#ffffff', Math.min(1, o.v / 2) * (1 - f)); }
      const S = C2.qamutiik(x, y, z, o); this.MEUTE.slice(0, n).forEach(([a, dy, q, c, h, p]) => { const X = S[0] + a * e * z, Y = y + dy * z, O = { p: d / 1.25 + p, c, h, arret: o.arret }; D.ligne([S, [X - .31 * .95 * z * q, Y + .69 * .95 * z * q]], '#7a4b22', .028 * z); C2.chien(X, Y, .95 * z * q, O); });
    });
    return [x + 1.78 * z, y + .33 * z];
  }
});
