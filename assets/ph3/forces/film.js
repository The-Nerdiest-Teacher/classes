/* Free-body diagrams. The numbers of the scenes:
   the cart of pumpkins: 300 kg, two teams of four people who pull with 300 N each, so 1 200 N against 1 200 N; one of them lets go: 300 N are left, a = 1.0 m/s².
   The book: 1.0 kg, 9.8 N. The kayak: 20 kg (196 N), a rope at 30° that pulls with 80 N (69 N forward, 40 N up), constant speed: normal force 156 N, friction 69 N.
   The skier: 60 kg (588 N), friction of the snow and the air 130 N. The ball: thrown at 5.1 m/s, seen four times slower. The crate: 60 N and 20 N. The ship: 400 kN and 300 kN at a right angle: 500 kN.
   In one scene all the arrows have the same scale: k = units of the picture for one newton. */
Dc.charge('terre');

const FO = {
  R: Math.PI / 180,
  /* a strip across the whole picture, from the height y0 up to y1 */
  bande(y0, y1, c, al = 1) { const b = D.bords; if (y1 > y0) D.plaque((b.l + b.r) / 2, (y0 + y1) / 2, b.r - b.l + 1, y1 - y0, c, al, 0); },
  /* a sheet of squared paper; o.pas = side of a square, o.o = a corner of the squares */
  feuille(x, y, w, h, al = 1, o = {}) {
    if (al < .01) return; D.carte(x, y, w, h, al); if (o.pas === 0) return; const p = o.pas || .6, [a, b] = o.o || [x, y], m = .10, l0 = x - w / 2 + m, l1 = x + w / 2 - m, b0 = y - h / 2 + m, b1 = y + h / 2 - m;
    for (let i = Math.ceil((l0 - a) / p); a + i * p <= l1; i++) D.ligne([[a + i * p, b0], [a + i * p, b1]], '#d9e4f5', .028, al); for (let i = Math.ceil((b0 - b) / p); b + i * p <= b1; i++) D.ligne([[l0, b + i * p], [l1, b + i * p]], '#d9e4f5', .028, al);
  },
  /* a diagram: a dot at (x, y) and its arrows F = [[newtons, angle in degrees, colour, name, value, { al, cote, ou, dist }], ...]; k = units for one newton. o.point = opacity of the dot */
  dcl(x, y, k, F, al = 1, o = {}) {
    if (al < .01) return; for (const [n, a, c, nom, val, q = {}] of F) { const e = q.al ?? 1, r = a * FO.R; if (e < .01) continue; Dc.vec(x, y, n * k * Math.cos(r), n * k * Math.sin(r), c, { al: al * e, k: e, w: o.w || .17, nom, val, size: o.size || .54, ou: q.ou ?? .62, cote: q.cote || 1, dist: q.dist }); }
    D.ball_([x, y], o.r || .17, INK, al * (o.point ?? 1));
  },

  /* ---- the harvest: a wooden cart full of pumpkins between two teams. In metres, (0, 0) = the ground under the middle of the cart ---- */
  H: .84, ANNEAU: 1.17,
  TAS: [[-.72, 1.06, .20, 0], [-.30, 1.07, .22, 1], [.18, 1.06, .21, 2], [.66, 1.07, .22, 3], [-.92, 1.02, .15, 2], [.94, 1.01, .15, 0], [-.52, 1.32, .19, 3], [-.05, 1.35, .21, 0], [.42, 1.33, .20, 1], [-.27, 1.58, .17, 2], [.18, 1.60, .18, 3]],
  citrouille_(g, x, y, r, i = 0) {
    const c = ['#ef8a1f', '#e2700f', '#f59b33', '#d9640c'][i % 4]; g.save(); g.translate(x, y); g.scale(r, r * .84); g.strokeStyle = '#6f7d35'; g.lineCap = 'round'; g.lineWidth = .19; g.beginPath(); g.moveTo(0, .8); g.quadraticCurveTo(.02, 1.14, .24, 1.26); g.stroke();
    for (const [a, w, q] of [[-.55, .47, .17], [.55, .47, .17], [-.30, .52, .06], [.30, .52, .06], [0, .42, -.07]]) { g.fillStyle = q > 0 ? sombre(c, q) : clair(c, -q); g.beginPath(); g.ellipse(a, 0, w, 1 - Math.abs(a) * .14, 0, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(255,255,255,.26)'; g.beginPath(); g.ellipse(-.24, .42, .12, .28, .3, 0, 7); g.fill(); g.restore();
  },
  roue_(g, a, r, d) {
    g.save(); g.translate(a, r); g.lineCap = 'butt'; g.strokeStyle = '#8c5a2e'; g.lineWidth = .045; for (let i = 0; i < 8; i++) { const q = -d / r + i * Math.PI / 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(q) * (r - .05), Math.sin(q) * (r - .05)); g.stroke(); }
    g.strokeStyle = '#6b4526'; g.lineWidth = .062; g.beginPath(); g.arc(0, 0, r - .045, 0, 7); g.stroke(); g.strokeStyle = '#3c4156'; g.lineWidth = .024; g.beginPath(); g.arc(0, 0, r - .012, 0, 7); g.stroke(); for (const [q, c] of [[.085, '#5d3b20'], [.036, '#c9cfdb']]) { g.fillStyle = c; g.beginPath(); g.arc(0, 0, q, 0, 7); g.fill(); } g.restore();
  },
  charrette(x, y, z, o = {}) {
    const al = o.al ?? 1; Dc.ombre(x, y, 2.5 * z, al); Dc.plume(x, y, z, { al }, (g, p) => {
      for (const [a, b, r, i] of FO.TAS) FO.citrouille_(g, a, b, r, i); p('M-.86 .44 H.86 V.57 H-.86 Z', '#6b4526'); p('M-1.08 .55 H1.08 V.64 H-1.08 Z', ['#a9733d', '#83542a', .64, .55]);
      for (const h of [.665, .815, .965]) p(`M-1.05 ${h} H1.05 v.118 H-1.05 Z`, ['#dcaa6c', '#bf8748', h + .118, h]); for (const a of [-.98, -.49, 0, .49, .98]) { p(`M${a - .038} .56 h.076 v.57 h-.076 Z`, ['#a26a37', '#83542a', 1.13, .56]); for (const h of [.724, .874, 1.024]) p(`M${a - .008} ${h - .008} h.016 v.016 h-.016 Z`, '#4b3018'); }
      for (const s of [-1, 1]) p(`M${s * 1.05} .84 H${s * 1.13}`, null, '#59607a', .05); for (const s of [-1, 1]) { g.strokeStyle = '#59607a'; g.lineWidth = .026; g.beginPath(); g.arc(s * 1.155, .84, .04, 0, 7); g.stroke(); }
      for (const a of [-.62, .62]) FO.roue_(g, a, .37, o.d || 0);
    });
  },
  /* the place of the person number i of a team, in metres from the middle of the cart */
  place: (i, e) => 2.14 + i * e,
  /* one person who pulls. s = 1: on the right of the cart, -1: on the left. X = the middle of the cart. o.m = metres walked backward, o.glisse = 1: the feet are dragged, o.lache = 0 to 1: has let go, o.x = the place where this person stays then */
  tire(X, y, z, s, i, t, o) {
    const e = o.pas, l = o.lache || 0, x = l ? L(X + s * FO.place(i, e) * z, o.x, cl(l * 1.4)) : X + s * FO.place(i, e) * z, f = Math.sin(t * 2.1 + i * 1.9 + s) * (o.effort ?? 1), m = o.m || 0, kk = seg(m, .02, .25), J = .72;
    const pied = j => { const q = mod(m / J + j * .5 + i * .23, 1), a = q < .57 ? [-.06 + .40 * q / .57, 0] : [.34 - .40 * (q - .57) / .43, .09 * Math.sin((q - .57) / .43 * Math.PI)], b = j ? [.05, 0] : [.35, 0]; return o.glisse ? b : mix(b, a, kk); };
    const Q = ['#1f55e0', '#12884f', '#e86400', '#7a4fd6', '#0a7d8c', '#c9187a', '#e23b2e', '#ffb81c'], n = (s > 0 ? 4 : 0) + i;
    Dc.perso(x, y, z, { qui: [1, 3, 2, 6, 7, 4, 0, 5][n], haut: Q[n], manches: 1, sens: -s, al: o.al, ombre: 1, pose: { t: L(-24 - 2.2 * f - (o.plus || 0), -3, l), te: L(13, 0, l) }, hanche: mix([-.06 - .008 * f, .80 - .006 * f], [0, .90], l), pieds: [mix(pied(0), [.10, 0], l), mix(pied(1), [-.06, 0], l)], mains: [mix([.16, FO.H], [.36, 1.36], l), mix([.02, FO.H], [.30, 1.42], l)], coude: -1 });
  },
  /* the whole scene: two teams, the rope, the cart. o.x = where the cart is (metres from the middle of the picture), o.dx = metres travelled by the camera, o.lache = 0 to 1: the last person on the left lets go, o.m = metres travelled */
  scene(x, y, z, t, o = {}) {
    const al = o.al ?? 1, e = o.pas || .95, m = o.m || 0, X = x + ((o.x || 0) - (o.dx || 0)) * z, l = o.lache || 0, x3 = x + (-FO.place(3, e) - (o.dx || 0)) * z; if (al < .01) return X;
    D.groupe(al, () => {
      const un = (s, i) => FO.tire(X, y, z, s, i, t, { pas: e, effort: o.effort, m: s > 0 ? m : 0, glisse: s < 0 ? 1 : 0, plus: s < 0 ? 5 * seg(m, 0, .4) : 0, lache: s < 0 && i === 3 ? l : 0, x: x3 });
      for (const s of [-1, 1]) for (const i of [3, 1]) if (!(s < 0 && i === 3 && l)) un(s, i);
      for (const s of [-1, 1]) { const f = FO.place(3, e) - .05, h = FO.H, a = s < 0 && l ? L(f, FO.place(2, e) + .02, cl(l * 2)) : f; const Q = [[FO.ANNEAU + .03, h], [a, h], ...D.lisse([[a, h], [a + .17, h - .05], [a + .30, h - .34], [a + .42, .16], [a + .66, .03], [a + 1.0, .035]], 6)]; Dc.corde(Q.map(([p, q]) => [X + s * p * z, y + q * z]), 1, { w: .058 * z, c: '#e6cd9c' }); }
      FO.charrette(X, y, z, { d: m }); for (const s of [-1, 1]) for (const i of [2, 0]) un(s, i); if (l) un(-1, 3);
    });
    return X;
  },
  /* a farm in autumn; y = the ground, dx = metres travelled by the camera */
  ferme(y, z, al, o = {}) {
    if (al < .01) return; const b = D.bords, q = (o.dx || 0) * z, h = y + .16 * z, T = ['#e0682c', '#d5492f', '#edae35', '#c9582a', '#e98a2c']; Dc.ciel('jour', al, { y: h }); for (const [a, c, w] of [[-7.6, 6.2, 3.0], [-1.4, 7.0, 2.2], [5.4, 6.3, 2.8], [10.4, 7.3, 2.0]]) Dc.nuage(a, h + c * (o.nues || .82), w, al * .85);
    Dc.collines(h, o.mont || 1.5, al, { dx: o.dx, c: '#ead8a2', c2: '#d9bd78' });
    const grange = (o.grange ?? -6.3) - q * .35; Dc.plume(grange, h, z * .42, { al }, (g, p) => { p('M-2.6 0 H2.6 V2.4 L1.9 3.5 L0 4.2 L-1.9 3.5 L-2.6 2.4 Z', ['#cf4836', '#a63124', 4.2, 0]); p('M-2.85 2.25 L-2.05 3.60 L0 4.38 L2.05 3.60 L2.85 2.25', null, '#59607a', .22); p('M-.9 0 H.9 V1.8 H-.9 Z', '#b13526', '#fff', .09); p('M-.9 0 L.9 1.8 M.9 0 L-.9 1.8', null, '#fff', .08); p('M-.42 2.4 H.42 V3.1 H-.42 Z', '#5a1c14', '#fff', .08); });
    for (let i = Math.floor((b.l + q * .5 - 2) / 2.15); i * 2.15 - q * .5 < b.r + 2; i++) { const x = i * 2.15 - q * .5 + .7 * hasard(i + 3); if (Math.abs(x - grange) > 1.7 * z * .42 + .9) Dc.arbre(x, h, z * .40, { al, h: 4.0 + 1.8 * hasard(i + 11), c: T[mod(i, 5)] }); }
    Dc.sol(h, 'herbe', al, { dx: o.dx, z }); for (let i = Math.floor((b.l + q) / 1.3); i * 1.3 - q < b.r + .5; i++) { const x = i * 1.3 - q + hasard(i + 70), Y = h - .22 - hasard(i + 90) * 1.3; D.ball_([x, Y], .055, T[mod(i, 5)], al * .8); }
  },

  /* ---- the book, the table ---- */
  livre(x, y, w, h, al = 1, rot = 0) {
    Dc.plume(x, y, 1, { al, rot }, (g, p) => { const a = w / 2, b = h / 2, e = h * .13; p(`M${-a + b * .5} ${-b} H${a} V${b} H${-a + b * .5} C${-a - b * .12} ${b} ${-a - b * .12} ${-b} ${-a + b * .5} ${-b} Z`, ['#2f63d6', '#1c3f9e', b, -b]); p(`M${-a + b * .62} ${-b + e} H${a - e * .5} V${b - e} H${-a + b * .62} C${-a + b * .28} ${b - e} ${-a + b * .28} ${-b + e} ${-a + b * .62} ${-b + e} Z`, ['#fffaf0', '#e9dfc9', b - e, -b + e]); for (let i = 1; i < 6; i++) p(`M${-a + b * .5} ${-b + e + (h - 2 * e) * i / 6} H${a - e * .6}`, null, '#d3c7ad', h * .012); });
  },
  table(x, y, w, l, al = 1) { Dc.plume(x, y, 1, { al }, (g, p) => { const a = w / 2; for (const s of [-1, 1]) p(`M${s * (a - .30)} -.2 L${s * (a - .34)} ${-l} H${s * (a - .56)} L${s * (a - .62)} -.2 Z`, ['#b67c43', '#8c5a2e', 0, -l]); p(`M${-a} -.27 H${a} V0 H${-a} Z`, ['#dcaa6c', '#b98045', 0, -.27]); p(`M${-a} -.02 H${a}`, null, '#efcb98', .035); }); },

  /* ---- the kayak, 4 m long; (x, y) = the sand under its middle; the handle of the bow is at (2.02, .43) ---- */
  kayak(x, y, z, o = {}) {
    Dc.plume(x, y, z, { al: o.al, rot: o.rot }, (g, p) => {
      p('M-.44 .30 L-.50 .60 h.09 L-.30 .34 Z', '#2a2f45'); p('M-1.98 .41 C-1.82 .17 -1.45 .045 -1.05 .018 H1.02 C1.45 .045 1.82 .18 2.01 .45 C1.55 .375 1.0 .345 .60 .335 H-.62 C-1.0 .345 -1.55 .36 -1.98 .41 Z', ['#ff7a3a', '#d8401d', .43, .02]); p('M-1.86 .25 C-1.6 .11 -1.3 .075 -1.0 .068 H.98 C1.36 .075 1.66 .13 1.90 .29', null, '#ffd2b0', .024);
      p('M-.52 .335 C-.44 .41 .36 .41 .46 .335 Z', '#2a2f45'); p('M.72 .35 L.98 .372 M.72 .372 L.98 .352 M-1.28 .368 L-1.02 .35 M-1.28 .35 L-1.02 .368', null, '#2a2f45', .016); p('M1.95 .425 h.10', null, '#2a2f45', .035); p('M-1.93 .40 h-.09', null, '#2a2f45', .035);
    });
  },
  /* a beach by a lake; y = the sand, dx = metres travelled */
  plage(y, z, al = 1, o = {}) {
    if (al < .01) return; const b = D.bords, q = (o.dx || 0) * z, h = y + .30 * z, e = y + .12 * z; Dc.ciel('jour', al, { y: h }); for (const [a, c, w] of [[-4.6, 2.6, 2.4], [1.8, 3.0, 2.0], [6.6, 2.4, 2.6]]) Dc.nuage(a, h + c * (o.nues || 1), w, al * .9);
    Dc.collines(h, .75, al, { dx: (o.dx || 0) * 2, c: '#b9cfc4', c2: '#9fbfae' }); FO.bande(e, h, '#7fb9df', al); for (let i = Math.floor((b.l + q * .5) / 1.7); i * 1.7 - q * .5 < b.r; i++) { const x = i * 1.7 - q * .5 + hasard(i) * .8, Y = L(e + .06, h - .05, hasard(i + 5)); D.ligne([[x, Y], [x + .5, Y]], '#cfe8f8', .035, al); }
    for (let i = Math.floor((b.l + q * .16 - 2) / 6.5); i * 6.5 - q * .16 < b.r + 2; i++) { const x = i * 6.5 - q * .16 + 1.2; Dc.plume(x, h - .03, 1, { al }, (g, p) => p('M-1.35 0 C-1.1 .22 -.5 .30 0 .28 C.6 .30 1.1 .20 1.3 0 Z', ['#a7a3ad', '#807c8a', .3, 0])); for (const [a, k] of [[-.55, .9], [-.05, 1.25], [.42, 1.0], [.78, .7]]) Dc.sapin(x + a, h + .18, .115 * z * .62, { h: 9 * k, al }); }
    Dc.sol(e, 'sable', al, { dx: o.dx, z }); for (let i = Math.floor((b.l + q) / .9); i * .9 - q < b.r + .5; i++) { const x = i * .9 - q + hasard(i) * .5, Y = e - .16 * z - hasard(i + 31) * 1.7; D.ligne([[x, Y], [x + .05 + .1 * hasard(i + 4), Y]], i % 3 ? '#cfae74' : '#fff3d6', .055, al * .8); }
  },

  /* ---- the slope: (x0, y0) = the snow under the skis, a = degrees, d = metres travelled ---- */
  piste(x0, y0, z, a, d, al = 1) {
    if (al < .01) return; const b = D.bords, m = Math.tan(a * FO.R), Y = x => y0 - m * (x - x0), c = Math.cos(a * FO.R); Dc.ciel('jour', al, { y: b.b + 3 }); for (const [x, y, w] of [[-6.2, 3.2, 2.6], [2.2, 3.1, 2.8], [6.4, 1.6, 2.0]]) Dc.nuage(x, y, w, al * .9);
    for (const [e, k, f] of [[1.35, .62, '#c3d6ec'], [.55, .52, '#d5e3f3']]) { const P = [[b.l - .3, b.b - 1]]; for (let x = b.l - .3; x < b.r + .5; x += .3) P.push([x, e + k * Math.abs(Math.sin(x * .55 + e * 3)) * 1.5 - .35 * m * (x - x0) * .5]); P.push([b.r + .5, b.b - 1]); D.ligne(P, f, 0, al, { ferme: 1, plein: f }); }
    for (const [p, h, k, v] of [[1.55, 5.0, .27, .45], [3.3, 6.0, .36, .8]]) for (let i = Math.floor(((b.l - x0) / c + d * z * v) / p) - 1; (i * p - d * z * v) * c + x0 < b.r + 1.4; i++) { const x = x0 + (i * p + hasard(i + h) * .8 - d * z * v) * c; Dc.sapin(x, Y(x) - .06, z * k, { h: h * (.8 + .4 * hasard(i + 17)), al: al * (k < .4 ? .6 : 1) }); }
    D.ligne([[b.l - 1, Y(b.l - 1)], [b.r + 1, Y(b.r + 1)], [b.r + 1, Math.min(b.b, Y(b.r)) - 2], [b.l - 1, b.b - 2]], '#eef4fb', 0, al, { ferme: 1, plein: '#eef4fb' }); D.ligne([[b.l - 1, Y(b.l - 1)], [b.r + 1, Y(b.r + 1)]], '#ffffff', .10, al);
    for (let i = Math.floor(((b.l - x0) / c + d * z) / 1.05) - 1; (i * 1.05 - d * z) * c + x0 < b.r + 1; i++) { const x = x0 + (i * 1.05 + hasard(i) * .6 - d * z) * c, r = .22 + hasard(i + 40) * 2.2; D.ligne([[x, Y(x) - r], [x + .42 * c, Y(x + .42 * c) - r]], '#cddcee', .05, al); }
  },
  /* someone on skis who goes down to the right; the body turns with the slope */
  ski(x, y, z, a, o = {}) {
    const al = o.al ?? 1; D.tourne(x, y, -a * FO.R, () => {
      const s = (dx, c) => Dc.plume(x + dx * z, y, z, { al }, (g, p) => p('M-.78 .018 H.72 C.82 .018 .88 .05 .93 .10', null, c, .032)); s(-.07, '#8a93a8'); s(0, '#e8a800'); const H = [[.44, .74], [.37, .78]];
      D.ligne([[x + H[1][0] * z, y + (H[1][1] + .03) * z], [x - .52 * z, y + .36 * z]], '#8a93a8', .026 * z, al); Dc.perso(x, y + .03 * z, z, { qui: 6, coiffure: 'casque', cheveux: '#e23b2e', haut: '#1f55e0', bas: '#263050', pied: '#3a3f55', manches: 1, ombre: 0, al, pose: { t: 38, te: -26 }, hanche: [-.14, .58], pieds: [[.08, 0], [.0, 0]], mains: H, coude: -1 });
      D.ligne([[x + H[0][0] * z, y + (H[0][1] + .03) * z], [x - .46 * z, y + .30 * z]], '#3c4156', .026 * z, al); D.ball_([x + H[0][0] * z, y + (H[0][1] + .03) * z], .05 * z, '#263050', al);
    });
  },

  /* ---- a curling stone, .29 m wide ---- */
  pierre(x, y, z, al = 1, c = '#e23b2e') {
    Dc.ombre(x, y, .34 * z, al); Dc.plume(x, y, z, { al }, (g, p) => { p('M-.06 .112 V.135 C-.06 .168 -.035 .172 -.01 .172 H.092', null, sombre(c, .2), .036); p('M-.06 .112 V.137 C-.06 .168 -.035 .174 -.01 .174 H.090', null, c, .026); p('M-.145 .052 C-.145 .008 -.11 0 -.085 0 H.085 C.11 0 .145 .008 .145 .052 C.145 .098 .112 .114 .075 .114 H-.075 C-.112 .114 -.145 .098 -.145 .052 Z', ['#b9bec9', '#7d8494', .114, 0]); p('M-.145 .040 H.145 V.066 H-.145 Z', ['#d9dde5', '#b4bac7', .066, .04]); for (let i = 0; i < 26; i++) { g.fillStyle = i % 3 ? '#6b7386' : '#dfe3ea'; g.beginPath(); g.arc(-.125 + .25 * hasard(i), hasard(i + 60) > .5 ? .078 + .026 * hasard(i + 30) : .008 + .026 * hasard(i + 30), .0028, 0, 7); g.fill(); } });
  },
  /* a lamp that hangs from the point (x, y) by a wire l units long; r = half its width; rot = swing */
  lampe(x, y, l, r, al = 1, rot = 0) { Dc.plume(x, y, 1, { al, rot }, (g, p) => { p(`M0 0 V${-l}`, null, '#3c4156', .06); g.fillStyle = 'rgba(255,226,140,.40)'; g.beginPath(); g.moveTo(-r * .9, -l - r * .95); g.lineTo(r * .9, -l - r * .95); g.lineTo(r * 1.7, -l - r * 2.4); g.lineTo(-r * 1.7, -l - r * 2.4); g.closePath(); g.fill(); g.fillStyle = '#fff3bf'; g.beginPath(); g.arc(0, -l - r * .95, r * .38, 0, 7); g.fill(); p(`M${-r * .16} ${-l} H${r * .16} L${r * .28} ${-l - r * .26} C${r * .8} ${-l - r * .4} ${r} ${-l - r * .7} ${r} ${-l - r} H${-r} C${-r} ${-l - r * .7} ${-r * .8} ${-l - r * .4} ${-r * .28} ${-l - r * .26} Z`, ['#2b9c8f', '#17695f', -l, -l - r]); }); },
  /* a bar magnet, w long, its north pole on the side s; a nail of length l whose tip is at (x, y), pointing to the right */
  aimant(x, y, w, h, al = 1, s = -1) { Dc.plume(x, y, 1, { al }, (g, p) => { const a = w / 2, b = h / 2; p(`M${-a} ${-b} H0 V${b} H${-a} Z`, s < 0 ? ['#e9503f', '#bf2b1f', b, -b] : ['#3f73ea', '#1f49b8', b, -b]); p(`M0 ${-b} H${a} V${b} H0 Z`, s < 0 ? ['#3f73ea', '#1f49b8', b, -b] : ['#e9503f', '#bf2b1f', b, -b]); p(`M${-a} ${b - .05} H${a}`, null, 'rgba(255,255,255,.35)', .06); }); for (const [q, m] of [[-.25, s < 0 ? 'N' : 'S'], [.25, s < 0 ? 'S' : 'N']]) D.big(m, x + q * w, y, h * .58, al, { c: '#ffffff', w: 800, note: false }); },
  clou(x, y, l, al = 1) { Dc.plume(x, y, l, { al }, (g, p) => { p('M-.96 -.030 H-.10 L0 0 L-.10 .030 H-.96 Z', ['#cdd3de', '#7d8597', .03, -.03]); p('M-1 -.085 H-.955 V.085 H-1 Z', ['#dfe3ea', '#8a93a8', .085, -.085]); }); },

  /* ---- the harbour, seen from above: a ship l units long, a tug l units long, pointing to a (degrees); (x, y) = the bow of the ship, the stern of the tug ---- */
  navire(x, y, l, a, al = 1) {
    D.tourne(x, y, a * FO.R, () => Dc.plume(x, y, l, { al }, (g, p) => {
      p('M-1.02 -.078 H-.24 C-.10 -.074 -.03 -.032 0 0 C-.03 .032 -.10 .074 -.24 .078 H-1.02 C-1.035 .05 -1.035 -.05 -1.02 -.078 Z', '#8e2f2a'); p('M-1.005 -.066 H-.24 C-.11 -.062 -.05 -.028 -.022 0 C-.05 .028 -.11 .062 -.24 .066 H-1.005 C-1.018 .04 -1.018 -.04 -1.005 -.066 Z', '#b9a99a');
      const C = ['#d8442f', '#2f63d6', '#e8a800', '#12884f', '#7f8aa5', '#c96a1c']; for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) p(`M${-.80 + i * .083} ${-.058 + j * .030} h.074 v.026 h-.074 Z`, C[Math.floor(hasard(i * 7 + j * 3) * 6)]);
      p('M-.955 -.060 h.105 v.120 h-.105 Z', ['#ffffff', '#dfe4ec', .06, -.06]); p('M-.862 -.066 h.020 v.132 h-.020 Z', '#eef1f6', '#b4bac7', .003); p('M-.935 -.018 h.034 v.036 h-.034 Z', '#2f3448'); p('M-.10 -.012 h.03 v.024 h-.03 Z', '#59607a');
    }));
  },
  remorqueur(x, y, l, a, al = 1, t = 0) {
    D.tourne(x, y, a * FO.R, () => Dc.plume(x, y, l, { al }, (g, p) => {
      for (let i = 0; i < 5; i++) { const q = mod(t * .9 + i / 5, 1); g.fillStyle = `rgba(255,255,255,${.75 * (1 - q)})`; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(-.06 - q * .75, s * (.09 + q * .13), .09 + q * .10, .045 + q * .05, 0, 0, 7); g.fill(); } }
      p('M0 -.17 H.62 C.84 -.16 .97 -.07 1.0 0 C.97 .07 .84 .16 .62 .17 H0 C-.03 .1 -.03 -.1 0 -.17 Z', '#23263a'); p('M.03 -.13 H.61 C.79 -.125 .89 -.06 .92 0 C.89 .06 .79 .125 .61 .13 H.03 C.01 .08 .01 -.08 .03 -.13 Z', '#c98a4a'); p('M.40 -.095 H.70 C.76 -.05 .76 .05 .70 .095 H.40 Z', ['#ffffff', '#dbe1ea', .095, -.095]); p('M.63 -.075 C.68 -.04 .68 .04 .63 .075 L.60 .07 V-.07 Z', '#2f4a6e'); p('M.44 -.035 h.09 v.07 h-.09 Z', '#e23b2e'); p('M.10 -.03 h.07 v.06 h-.07 Z', '#59607a');
    }));
  },
  /* water seen from above, that drifts by (dx, dy) */
  eau(dx, dy, al = 1) { const b = D.bords, p = 1.5; for (let i = Math.floor((b.l + dx) / p) - 1; i * p - dx < b.r + 1; i++) for (let j = Math.floor((b.b + dy) / p) - 1; j * p - dy < b.h + 1; j++) { const n = i * 17 + j * 31, x = i * p - dx + hasard(n) * 1.1, y = j * p - dy + hasard(n + 5) * 1.1; D.ligne([[x, y], [x + .16, y + .06], [x + .32, y], [x + .48, y + .05]], '#a5d2ee', .04, al * .9); } },

  /* ---- a hall with windows, for the crates; yb = the floor, d = metres travelled ---- */
  hall(yb, z, d, al = 1) { const b = D.bords, p = 2.6 * z, q = d * z; FO.bande(yb, b.h + 1, '#eceff6', al); FO.bande(yb, yb + .30 * z, '#cfd6e4', al); for (let i = Math.floor((b.l + q) / p) - 1; i * p - q < b.r + 1; i++) { const x = i * p - q + p * .5; D.plaque(x, yb + 1.55 * z, 1.36 * z, 1.0 * z, '#ffffff', al, .06); for (const s of [-1, 1]) D.plaque(x + s * .32 * z, yb + 1.55 * z, .58 * z, .86 * z, '#bfe0f4', al, .03); } Dc.sol(yb, 'beton', al, { dx: d, z }); for (let i = Math.floor((b.l + q) / (1.5 * z)); i * 1.5 * z - q < b.r + 1; i++) { const x = i * 1.5 * z - q; D.ligne([[x, yb - .05], [x - .5, b.b - .2]], '#aab2c2', .035, al * .8); } }
};

/* a market stall: the awning, a counter with crates of apples; yc = the top of the counter, X = the middles of the crates */
FO.marche = (yc, X, al) => {
  if (al < .01) return; const b = D.bords, p = 1.24; FO.bande(b.b - 1, b.h + 1, '#e6f0f9', al); FO.bande(yc, yc + .9, '#dfe9d8', al);
  for (const x of X) { for (let j = 0; j < 3; j++) for (let i = 0; i < 5 - j; i++) C4.pomme(x + (i - (4 - j) / 2) * .70, yc + .62 + j * .52, .39, al, ['#d8322a', '#c62a2a', '#e24a2f', '#cf3a26'][(i + j * 2) % 4]); Dc.plume(x, yc, 1, { al }, (g, q) => { q('M-1.95 0 H1.95 V.86 H-1.95 Z', ['#d3a165', '#b98045', .86, 0]); q('M-1.95 .43 H1.95', null, '#8c5a2e', .05); for (const s of [-1.8, 1.8]) q(`M${s - .1} 0 h.2 V.86 h-.2 Z`, '#8c5a2e'); }); }
  FO.bande(b.b - 1, yc, '#a9733d', al); FO.bande(yc - .24, yc, '#dcaa6c', al); for (let x = Math.floor(b.l) + .4; x < b.r; x += 1.6) D.ligne([[x, yc - .3], [x, b.b - 1]], '#8c5a2e', .05, al);
  for (let i = -1; i * p + b.l < b.r + p; i++) { const x = b.l + i * p, c = mod(i, 2) ? '#ffffff' : '#d8442f', y = b.h - .72, P = [[x, b.h + 1], [x, y]]; for (let a = 0; a <= 12; a++) P.push([x + p / 2 - Math.cos(a / 12 * Math.PI) * p / 2, y - Math.sin(a / 12 * Math.PI) * p * .36]); P.push([x + p, b.h + 1]); D.ligne(P, c, 0, al, { ferme: 1, plein: c }); D.ligne(P.slice(1, -1), 'rgba(27,22,51,.13)', .035, al); }
};
/* a trampoline 3 m wide and .9 m high, and someone who jumps on it in real time; h = height of the feet above the canvas. Gives the middle of the body */
FO.saut = t => { const V = 1.06, S = .38, p = mod(t, V + S); if (p < V) return { h: 4.9 * p * (V - p), k: 0 }; const k = Math.sin((p - V) / S * Math.PI); return { h: -.42 * k, k }; };
FO.trampoline = (x, y, z, t) => {
  const { h, k } = FO.saut(t), H = .9, m = (a, b) => a.map((e, i) => L(e, b[i], k)); Dc.ombre(x, y, 3.3 * z); Dc.plume(x, y, z, {}, (g, p) => { p('M-1.42 .88 V.02 M1.42 .88 V.02 M-.75 .84 V.02 M.75 .84 V.02', null, '#59607a', .06); });
  const n = Math.min(0, h), P = []; for (let i = -10; i <= 10; i++) { const u = i / 10; P.push([x + u * 1.42 * z, y + (H + n * (1 - Math.abs(u)) ** .8) * z]); } D.ligne(P, '#23263a', .05 * z);
  const R = Dc.perso(x, y + (H + h) * z, z, { qui: 2, short: 1, ombre: 0, pose: { t: 3, te: 0, b1: m([118, 142], [46, 60]), b2: m([104, 134], [40, 56]), j1: m([12, -14], [34, -30]), j2: m([-6, -22], [28, -34]) } });
  Dc.plume(x, y, z, {}, (g, p) => { p('M-1.60 .82 H-1.18 V.96 H-1.60 Z M1.18 .82 H1.60 V.96 H1.18 Z', ['#2f63d6', '#1c3f9e', .96, .82]); }); return [R.hanche[0], R.hanche[1] + .16 * z];
};
/* a swing: (x, y) = the bar, l = length of the ropes in metres, a = angle in radians (positive: to the right). Gives the place where the rope holds the person */
FO.balancoire = (x, y, z, l, a) => {
  const S = [x + Math.sin(a) * l * z, y - Math.cos(a) * l * z]; D.tourne(x, y, a, () => {
    const b = y - (l + .50) * z; D.ligne([[x - .05 * z, y], [x - .05 * z, y - l * z]], '#c9a76a', .035 * z); Dc.perso(x, b, z, { qui: 4, ombre: 0, hanche: [0, .56], pieds: [[.40, .13], [.44, .17]], pose: { t: -8, te: 6 }, mains: [[.03, 1.12], [-.02, 1.08]], coude: -1 }); Dc.plume(x, y - l * z, z, {}, (g, p) => p('M-.20 -.045 H.26 V0 H-.20 Z', '#8c5a2e')); D.ligne([[x + .04 * z, y], [x + .04 * z, y - l * z]], '#e6cd9c', .035 * z);
  }); return S;
};

/* the picture of the list */
FO.image = () => {
  const y = -4.35, z = 2.0, Y = 3.05; FO.ferme(y, z, 1, { mont: 2.2, nues: 1 }); FO.scene(0, y, z, 1.3, { pas: .93 }); FO.feuille(0, Y, 15.2, 3.9, 1, { pas: .75, o: [0, Y] }); for (const s of [-1, 1]) Dc.vec(0, Y, s * 6, 0, Dc.C.T, { w: .36 }); D.ball_([0, Y], .36, INK, 1);
};

/* five diagrams without names, for the exercise "nommer" */
const PLANCHES = {
  cinq(d) {
    Dc.sur(d, () => {
      const C = Dc.C, y = -.55, k = .021, F = [[-6.9, [[100, 270, C.Fg], [100, 90, C.T]]], [-3.45, [[85, 270, C.Fg]]], [0, [[110, 270, C.Fg], [99.7, 65, C.FN], [24, 155, C.Ff]]], [3.45, [[100, 270, C.Fg], [100, 90, C.FN], [62, 0, C.Fa], [30, 180, C.Ff]]], [6.9, [[110, 270, C.Fg], [82, 90, C.FN], [56, 30, C.T], [48.5, 180, C.Ff]]]];
      for (const [x, A] of F) { FO.feuille(x, 0, 3.25, 7.7, 1, { pas: .525, o: [x, y] }); FO.dcl(x, y, k, A.map(a => [...a, '', '']), 1, { w: .17 }); }
    });
  }
};

function creerFilm({ at, SC, _, LG }) {
  const { vu, scn, lab, C, P } = Dc, RES = _('F~rés~', 'F~net~'), N = (x, d = 0) => Dc.q(x, d, 'N'), kN = x => Dc.q(x, 0, 'kN');
  /* the moments of a step: T(sentence, mark), k = a passage from 0 to 1 around that word (from d seconds before to e after), b = the start of a sentence */
  const ici = (i, t) => { const s = SC[i].t0; return { v: D.v, s, al: scn(t, s), T: (j, m, p = 0) => at(i, j, m) + p, k: (j, m, d = .3, e = .2) => seg(t, at(i, j, m) - d, at(i, j, m) + e), b: j => SC[i].beats[j].t0 }; };
  const passe = (t, a, d = .45) => seg(t, a - d * .4, a + d * .6);                                   // 0 before the moment a, 1 after
  /* the body of the skier and of the kayak, where the arrows begin */
  const corps = (x, y, z, a) => [x + Math.sin(a * FO.R) * .66 * z, y + Math.cos(a * FO.R) * .66 * z];

  return {
    0(t) {
      if (!D.v && D.toile.width === 1200 && D.toile.height === 675) return FO.image();
      const { v, al, T, k } = ici(0, t), z = v ? 1.13 : 1.85, y = v ? -3.55 : -3.35, e = v ? .76 : .95, kf = k(1, 'forces', .5, .3), td = T(1, 'dessiner'), kd = seg(t, td - .7, td - .1), Y = v ? 2.9 : 2.25, u = v ? 1.12 : 1.3, fin = seg(t, td + .8, td + 1.2);
      FO.ferme(y, z, al, { mont: v ? 2.8 : 1.5, nues: v ? .95 : .82 }); FO.scene(0, y, z, t, { al, pas: e }); FO.feuille(0, Y, v ? 10.6 : 13.6, v ? 3.4 : 2.9, al * kd, { pas: u / 2, o: [0, Y] });
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const m = ez(cl((t - td + .55 - i * .08) / .9)), p = mix([s * (FO.place(i, e) - .16) * z, y + FO.H * z], [s * i * u, Y], m); Dc.vec(p[0], p[1], s * L(v ? .82 : 1.25, u, m), 0, C.T, { al: al * kf * (1 - fin), k: kf, w: .18 }); }
      for (const s of [-1, 1]) Dc.vec(0, Y, s * 4 * u, 0, C.T, { al: al * fin, w: .22 }); D.ball_([0, Y], .22, INK, al * kd); Dc.mot(_('la charrette', 'the cart'), 0, Y - .80, .56, al * kd, { w: 700 });
    },

    1(t) {
      const { v, s: s0, al, T, k, b } = ici(1, t), b2 = b(2), b3 = b(3), a1 = al * (1 - passe(t, b2)), a2 = passe(t, b2) * (1 - passe(t, b3)), a3 = passe(t, b3);
      if (a1 > .01) {
        const tf = T(1, 'fleche'), e = ez(cl((t - tf + 1) / .9)), W = v ? 10.9 : 20.8, H = L(v ? 10.9 : 8, v ? 5.4 : 4.05, e), Yc = L(0, v ? 2.85 : 2.05, e), z = v ? 1.95 : L(2.05, 1.4, e), d = .32 * (t - s0 + .5), kp = k(0, 'poussee'), kt = k(0, 'traction'), kn = k(0, 'newtons'), sz = v ? .56 : .60;
        Dc.vue(0, Yc, W, H, a1, () => {
          const yb = -H / 2 + L(v ? 3.7 : 1.75, v ? 1.1 : .78, e), xa = (v ? -2.25 : -3.3) * z, xb = (v ? .15 : 1.15) * z, u = .0068 * z, A = [xb + .425 * z, yb + .42 * z]; FO.hall(yb, z, d);
          C2.pousseur(xa, yb, z, { qui: 1, hx: .50, hy: .78, d, v: .3, pente: 24 }); Dc.caisse(xa + .985 * z, yb, .95 * z, .95 * z); Dc.caisse(xb, yb, .85 * z, .76 * z, { c: '#b9c2a0' }); C4.tireur(A, yb, z, 28, { d, penche: 16, look: { qui: 4, coiffure: 'hijab', cheveux: '#3f6f9e', haut: '#7a4fd6', bas: '#2d3148', pied: '#3a3f55', peau: '#d9a074' } });
          Dc.vec(xa + .50 * z, yb + .78 * z, 150 * u, 0, C.Fa, { al: kp, k: kp, w: .13 * z }); lab(_('poussée', 'push'), xa + (v ? .76 : 1.0) * z, yb - .85, kp * (1 - seg(e, 0, .3)), P.rose, sz); const c = Math.cos(28 * FO.R), n = Math.sin(28 * FO.R); Dc.vec(A[0], A[1], 100 * u * c, 100 * u * n, C.Fa, { al: kt, k: kt, w: .13 * z }); lab(_('traction', 'pull'), xb + (v ? .36 : .1) * z, yb - .85, kt * (1 - seg(e, 0, .3)), P.rose, sz);
          Dc.mot(N(150), xa + .50 * z + 150 * u + .16, yb + .78 * z, sz, kn, { c: C.Fa, w: 750, al: 'left' }); Dc.mot(N(100), A[0] + .16 * z, A[1] - .24 * z, sz, kn, { c: C.Fa, w: 750, al: 'left' });
        });
        const Ys = v ? -2.85 : -2.15, p = .75, O = [v ? -3.0 : -6.0, Ys + (v ? .5 : 0)], n = Math.round(keys(t, 0, [[tf - .1, tf + .4, 100], [T(1, 'longueur') - .2, T(1, 'longueur') + .3, 200], [T(1, 'longueur') + .7, T(1, 'longueur') + 1.2, 300]])), tp = T(1, 'pointe'), a = keys(t, 0, [[tp - .2, tp + .5, v ? 21 : 15], [tp + 1.3, tp + 2.1, v ? -14 : -15], [tp + 2.9, tp + 3.6, 0]]) * FO.R, l = n / 50 * p, q = [Math.cos(a), Math.sin(a)], kl = k(1, 'longueur') * (1 - k(1, 'pointe', .5, .1)), ks = k(1, 'pointe');
        if (e > .01) {
          FO.feuille(0, Ys, W, v ? 5.4 : 3.85, a1 * e, { pas: p, o: O }); Dc.vec(O[0], O[1], q[0] * l, q[1] * l, C.Fa, { al: a1 * e, w: .24 }); D.ball_(O, .19, INK, a1 * e); if (n > 40) Dc.mot(N(n), O[0] + q[0] * (l + .22), O[1] + q[1] * (l + .22) + (a ? .08 : 0), .62, a1 * e, { c: C.Fa, w: 750, al: 'left' });
          if (l > .5) Dc.cote(O[0], O[1] - .62, O[0] + l, O[1] - .62, '', a1 * kl, { bouts: 1 }); D.ring(O[0] + q[0] * (l - .16), O[1] + q[1] * (l - .16), .42, a1 * ks, GOLD, .08);
          Dc.mot(_('1 carreau = 50 N', '1 square = 50 N'), v ? 5.1 : 10.0, Ys + (v ? -2.15 : 1.45), .50, a1 * e, { al: 'right', w: 600, c: GREY });
          const X = v ? -4.9 : 2.6, Y = v ? [Ys - 1.5, Ys - 2.15] : [Ys + .28, Ys - .58]; Dc.mot(_('longueur : la grandeur', 'length: the size'), X, Y[0], .58, a1 * k(1, 'longueur'), { al: 'left', w: 700 }); Dc.mot(_('pointe : le sens', 'tip: the direction'), X, Y[1], .58, a1 * ks, { al: 'left', w: 700 });
        }
      }
      if (a2 > .01) {
        const yc = v ? -4.1 : -2.75, X = v ? -1.0 : -1.4, r = v ? .92 : .86, q = Math.max(0, t - b2 - .45), f = 1 - Math.exp(-2.6 * q) * Math.cos(10 * q), h0 = v ? 4.6 : 3.35, h1 = (v ? 1.6 : 1.05) - .26 * f, Yp = h1 - 1.22 * r, kp = k(2, 'poids'), kg = k(2, 'pomme'); FO.marche(yc, v ? [-3.0, 3.2] : [-7.4, 6.2], a2);
        D.groupe(a2, () => { D.ligne([[X, h0 + 1.2], [X, h0]], '#59607a', .07); Dc.dynamometre([X, h0], [X, h1], f, 2, { w: v ? .72 : .66, txt: 0 }); C4.pomme(X - .10, Yp, r); });
        Dc.vec(X, Yp, 0, v ? -2.5 : -2.3, C.Fg, { al: a2 * kp, k: kp, w: .24 }); Dc.mot(N(1), X + .42, Yp - (v ? 2.05 : 1.85), .74, a2 * kp, { c: C.Fg, w: 750, al: 'left' }); lab(Dc.q(100, 0, 'g'), X + (v ? 2.0 : 2.1), Yp + .1, a2 * kg, P.rouge, .60);
        Dc.eq([Dc.nb(.1, 3) + ' × ' + Dc.nb(9.8, 1) + ' = ', { t: N(.98, 2), c: C.Fg, w: 750 }], v ? 2.55 : 4.6, v ? 3.0 : 1.5, v ? .56 : .66, a2 * k(2, 'pomme', -.5, 1));
      }
      if (a3 > .01) {
        const w = v ? 10.9 : 10.15, h = v ? 5.4 : 7.9, s = v ? .56 : .60, kpar = k(3, 'par'), ksur = k(3, 'sur'), tc = T(3, 'pied') + .3, ta = T(3, 'aimant');
        Dc.vue(v ? 0 : -5.2, v ? 2.85 : 0, w, h, a3, () => {
          const z = v ? 1.95 : 2.75, y = v ? -1.5 : -2.35, x = v ? -2.0 : -2.2, q = t - tc, A = [2, 0], B = [-34, -92], E = [30, 14], j = q < -.62 ? A : q < -.24 ? mix(A, B, ez((q + .62) / .38)) : q < 0 ? mix(B, E, (q + .24) / .24) : E, kk = seg(q, -.62, 0); Dc.ciel('jour', 1, { y }); Dc.nuage(2.6, v ? 1.7 : 2.6, 2.4, .9); Dc.collines(y, 1.0); Dc.sol(y, 'herbe', 1, { z });
          Dc.perso(x, y, z, { qui: 5, short: 1, pose: { t: L(2, -9, kk), te: L(0, 8, kk), j1: j, j2: [-4, -9], b1: [L(4, -44, kk), L(12, -26, kk)], b2: [L(-4, 58, kk), L(6, 74, kk)] } }); const o = [x + .615 * z, y + .145 * z]; Dc.ombre(o[0], y, .3 * z); Dc.balle('soccer', ...o, .11 * z, 0);
          const kf = seg(q, -.02, .25), f = v ? 2.4 : 2.7; if (q > -.02) Dc.choc(o[0] - .11 * z, o[1], cl(q / .5), .8); Dc.vec(...o, f * Math.cos(20 * FO.R), f * Math.sin(20 * FO.R), C.Fa, { al: kf, k: kf, w: .24 }); lab(_('par le pied', 'by the foot'), o[0] - 2.35, y - .66, kpar, P.gris, s); lab(_('sur le ballon', 'on the ball'), o[0] + 2.35, y - .66, ksur, P.rose, s);
        });
        Dc.vue(v ? 0 : 5.2, v ? -2.85 : 0, w, h, a3, () => {
          const y = v ? -.1 : 0, q = cl((t - ta - .7) / .8), e = q * q, tip = L(-.75, 1.42, e), kf = k(3, 'aimant'), l = L(1.2, 2.1, e); Dc.sol(h / 2 + .1, 'bois', 1, { z: 1 }); FO.bande(-h / 2 - .1, h / 2 + .1, 'rgba(255,246,226,.55)'); FO.aimant(2.95, y, 3.05, 1.15); FO.clou(tip, y, 2.5); Dc.vec(tip - 1.7, y + .62, l, 0, C.Fa, { al: kf, k: kf, w: .24 });
          lab(_('par l’aimant', 'by the magnet'), 2.95, y - 1.25, k(3, 'aimant', .1, .4), P.gris, s); lab(_('sur le clou', 'on the nail'), tip - 1.0, y + 1.5, k(3, 'aimant', -.4, .9), P.rose, s);
        }, { fond: '#e6c9a0' });
      }
    },

    2(t) {
      const { v, s: s0, al, T, k, b } = ici(2, t), e = ez(cl((t - b(1) + .1) / .9)), kc = seg(t, b(1) + .35, b(1) + .85), q = t - s0;
      const GW = L(v ? 10.9 : 20.8, v ? 10.9 : 6.75, e), GH = L(v ? 10.9 : 7.95, v ? 4.3 : 7.95, e);
      Dc.vue(v ? 0 : L(0, -7.02, e), v ? L(0, 3.4, e) : 0, GW, GH, al, () => {
        const z = v ? L(1.75, .84, e) : 1.62, y = v ? L(-3.7, -1.75, e) : -3.2; Dc.ciel('jour', 1, { y }); Dc.nuage(-3.4, y + 5.2 * z * .8, 2.6, .9); Dc.nuage(4.6, y + 4.2 * z * .9, 3.0, .9); Dc.collines(y, 1.2); if (!v) { Dc.maison(-7.6, y, .62, {}); Dc.arbre(6.4, y, .8, { h: 4.6 }); Dc.arbre(9.2, y, .8, { h: 5.4, c: '#6fb35f' }); } else Dc.arbre(-4.2, y, L(.8, .45, e), { h: 4.8 }); Dc.sol(y, 'herbe', 1, { z });
        const p = FO.trampoline(v ? L(0, .9, e) : 0, y, z, q), kg = k(0, 'gravite'); Dc.vec(p[0], p[1], 0, -L(v ? 2.4 : 2.3, v ? 1.35 : 2.3, e), C.Fg, { al: kg, k: kg, w: .20, nom: 'F~g~', size: .66, ou: .72 });
        Dc.mot(_('gravité', 'gravity'), v ? L(-5.0, -5.1, e) : L(-9.9, -3.05, e), GH / 2 - .55, .62, kg, { c: C.Fg, w: 750, al: 'left' }); Dc.mot(_('à distance', 'at a distance'), v ? L(-5.0, -5.1, e) : L(-9.9, -3.05, e), GH / 2 - 1.25, .54, k(0, 'distance'), { w: 650, al: 'left' });
      });
      if (kc < .01) return; const w = v ? 5.35 : 6.85, h = v ? 3.2 : 3.85, X = v ? [-2.78, 2.78] : [-.03, 6.97], Y = v ? [-.5, -3.9] : [2.05, -2.05], s = v ? .52 : .58, nom = (m, c, a, d = 0) => Dc.mot(m, d ? w / 2 - .3 : -w / 2 + .3, h / 2 - .48, s, a, { c, w: 750, al: d ? 'right' : 'left' });
      Dc.vue(X[0], Y[0], w, h, al * kc, () => {                                                       // a board that tilts, with a book on it
        const kn = k(1, 'normale'), tp = T(1, 'perp'), a = 21 * keys(t, 0, [[tp - .2, tp + .9, 1], [tp + 2.6, tp + 3.8, .25], [tp + 6.0, tp + 7.2, 1]]) * FO.R, l = v ? 3.9 : 4.6, x = -l / 2 + (v ? .35 : .25), y = v ? -1.05 : -1.3, m = l * .52, c = [Math.cos(a), Math.sin(a)], pt = (u, n) => [x + u * c[0] - n * c[1], y + u * c[1] + n * c[0]], hb = .46; FO.bande(-h / 2, y - .14, '#dcaa6c'); D.ligne([[-w, y - .14], [w, y - .14]], '#efcb98', .05);
        const E = pt(l - .25, -.1); if (E[1] > y + .02) D.ligne([[E[0], y - .1], E], '#7f8aa5', .14); D.ligne([pt(0, -.02), pt(l, -.02)], '#8c5a2e', .20); D.ligne([pt(0, .03), pt(l, .03)], '#c98f52', .10); const B = pt(m, .10 + hb / 2); FO.livre(B[0], B[1], 1.6, hb, 1, a);
        const f = v ? 1.0 : 1.3; Dc.vec(...B, -c[1] * f, c[0] * f, C.FN, { al: kn, k: kn, w: .21 }); const S = pt(m, .08); Dc.droit(S[0], S[1], .34, a * 180 / Math.PI, k(1, 'perp')); nom(_('normale', 'normal force'), C.FN, kn);
      }, { fond: '#eef3fa' });
      Dc.vue(X[1], Y[0], w, h, al * kc, () => {                                                       // a curling stone that slows down
        const z = v ? 7.6 : 9, y = v ? -.95 : -1.15, u = Math.max(0, t - b(1)), d = .20 * u - .0035 * u * u, kf = k(2, 'frottement'); FO.bande(y + .9, h, '#d9e4f2'); FO.bande(y + .45, y + .9, '#2f63d6'); FO.bande(y - 3, y + .45, '#f1f7fd'); for (let i = Math.floor((-w / 2 + d * z) / .8) - 1; i * .8 - d * z < w / 2 + 1; i++) { const x = i * .8 - d * z + hasard(i) * .4; D.ligne([[x, y - .28 - hasard(i + 7) * .7], [x + .3, y - .28 - hasard(i + 7) * .7]], '#c6d8ea', .05); D.plaque(x * .6, y + .68, .5, .12, '#ffffff', .55, .05); }
        FO.pierre(.35, y, z); Dc.vec(.35, y + .10, v ? -1.9 : -2.35, 0, C.Ff, { al: kf, k: kf, w: .21 }); nom(_('frottement', 'friction'), C.Ff, kf);
      });
      Dc.vue(X[0], Y[1], w, h, al * kc, () => {                                                       // a swing
        const z = v ? .92 : 1.12, yb = v ? 1.65 : 2.0, y = yb - 2.95 * z, kt = k(3, 'tension'), a = 25 * FO.R * Math.sin(1.95 * q); Dc.ciel('jour', 1, { y }); Dc.collines(y, .8); Dc.arbre(-w * .38, y, z * .5, { h: 4.6 }); Dc.arbre(w * .42, y, z * .5, { h: 5, c: '#6fb35f' }); Dc.sol(y, 'herbe', 1, { z });
        for (const s of [-1, 1]) D.ligne([[.1 + s * 1.0 * z, y], [.1, yb]], '#8c5a2e', .10 * z); const S = FO.balancoire(.1, yb, z, 2.36, a), n = v ? 1.25 : 1.55; Dc.vec(S[0], S[1] + .1, -Math.sin(a) * n, Math.cos(a) * n, C.T, { al: kt, k: kt, w: .21 }); nom(_('tension', 'tension'), C.T, kt);
      });
      Dc.vue(X[1], Y[1], w, h, al * kc, () => {                                                       // someone who pushes a grocery cart
        const z = v ? 1.24 : 1.5, y = v ? -1.2 : -1.45, d = .8 * q, x = v ? .55 : .75, ka = k(3, 'appliquee'); C2.rayon(y, z, 1, { dx: d, haut: 0 }); C2.panier(x, y, z, { plein: .6, d }); C2.pousseur(x - 1.05 * z, y, z, { hx: .53, hy: 1.02, d, v: .8, pente: 13, qui: 3 }); Dc.vec(x - .5 * z, y + 1.24 * z, v ? 1.4 : 1.75, 0, C.Fa, { al: ka, k: ka, w: .21 }); nom(_('appliquée', 'applied force'), C.Fa, ka, 1);
      });
      lab(_('par contact', 'by contact'), v ? 0 : 3.47, v ? -2.2 : 0, al * k(1, 'contact', -.15, .55), P.blanc, v ? .54 : .60);
    },

    3(t) {
      const { v, al, T, k } = ici(3, t), y0 = v ? -.55 : .10, w = v ? 3.1 : 3.3, h = .84, B = [0, y0 + h / 2], kt = 1 - k(1, 'table', .1, .7), ke = 1 - k(1, 'terre', .1, .7), kf = k(1, 'forces'), ki = seg(t, T(0, 'isole') - .5, T(0, 'isole') + .7), kp = seg(t, T(3, 'point') - .45, T(3, 'point') + .25), kd = k(3, 'diagramme'), l = v ? 3.1 : 2.85;
      const fond = 1 - Math.min(kt, ke); FO.feuille(0, 0, v ? 10.9 : 20.8, v ? 11.2 : 8.0, al, { pas: l / 9.8 * 2, o: B }); D.groupe(al * Math.max(kt, ke), () => { D.plaque(0, 0, v ? 10.9 : 20.8, v ? 11.2 : 8.0, '#cfe4f7', 1, .32); Dc.nuage(v ? -3.2 : -7.2, v ? 3.9 : 2.5, 2.6, .9); Dc.nuage(v ? 3.0 : 6.9, v ? 3.0 : 1.9, 3.0, .9); });
      D.coupe(() => D.rr(D.X(v ? -5.45 : -10.4), D.Y(v ? 5.6 : 4), (v ? 10.9 : 20.8) * D.u, (v ? 11.2 : 8.0) * D.u, .32 * D.u), () => Dc.astre('terre', 0, y0 - 2.15 - (v ? 6.6 : 8.4), v ? 6.7 : 8.5, al * ke, -.25)); FO.table(0, y0, v ? 6.4 : 7.4, 2.72, al * kt); if (kp < 1) FO.livre(...B, w * (1 - kp), h * (1 - kp), al);
      if (ki * (1 - kp) > 0) { const a = w / 2 + .34, c = h / 2 + .32, r = .3, Q = []; for (const [x, y, d] of [[a - r, c - r, 0], [-a + r, c - r, 90], [-a + r, -c + r, 180], [a - r, -c + r, 270]]) for (let i = 0; i <= 6; i++) { const q = (d + i * 15) * FO.R; Q.push([B[0] + x + r * Math.cos(q), B[1] + y + r * Math.sin(q)]); } Q.push(Q[0]); D.ligne(Q, '#d8322a', .075, al * (1 - kp), { tirets: 1, k: ki }); }
      lab(Dc.q(1, 1, 'kg'), v ? 3.5 : 3.6, B[1] + .1, al * k(0, 'livre') * (1 - kf), P.blanc, .58); const kg = k(2, 'g'), kn = k(2, 'n');
      if (kf > 0) { Dc.vec(...B, 0, -l, C.Fg, { al: al * kf, k: kf, w: .25 }); Dc.vec(...B, 0, l, C.FN, { al: al * kf, k: kf, w: .25 }); } D.ball_(B, .22, INK, al * kp);
      const sz = v ? .60 : .68, X = .5, nom = (m, val, qui, y, c, a) => { Dc.eq([{ v: m, c, w: 750 }, { t: ' = ' + val, c, w: 750 }], X, y, sz, al * a, { al: 'left' }); Dc.mot(qui, X, y - .72, sz * .82, al * a, { al: 'left', w: 600 }); };
      nom('F~N~', N(9.8, 1), _('par la table', 'by the table'), B[1] + l * .78, C.FN, kn); nom('F~g~', N(9.8, 1), _('par la Terre', 'by the Earth'), B[1] - l * .62, C.Fg, kg); Dc.mot(_('diagramme de forces du livre', 'free-body diagram of the book'), v ? 0 : -9.9, v ? 4.9 : 3.35, v ? .56 : .62, al * kd, { w: 700, al: v ? 'center' : 'left' });
    },

    4(t) {
      const { v, s: s0, al, T, k } = ici(4, t), w = v ? 10.9 : 12.5, h = v ? 5.1 : 7.95, d = .42 * (t - s0), kt = k(2, 'tension'), kn = k(2, 'normale'), kf = k(2, 'frottement'), kg = k(3, 'gravite'), kq = k(3, 'quatre'), F = [[80, 30, C.T, '', '', { al: kt }], [156, 90, C.FN, '', '', { al: kn }], [69, 180, C.Ff, '', '', { al: kf }], [196, 270, C.Fg, '', '', { al: kg }]];
      Dc.vue(v ? 0 : -4.15, v ? 3.15 : 0, w, h, al, () => {
        const z = v ? 1.72 : 1.9, y = v ? -.85 : -.95, x = v ? -1.4 : -1.6, A = [x + 2.03 * z, y + .43 * z], u = v ? .0082 : .0142, O = [x, y + .2 * z]; FO.plage(y, z, 1, { dx: d, nues: v ? .62 : 1 }); FO.kayak(x, y, z); C4.tireur(A, y, z, 30, { d, penche: 15, look: { coiffure: 'court', cheveux: '#171112', haut: '#0a7d8c', bas: '#3a3f55', pied: '#7a4b2c', manches: 0 } });
        lab(Dc.q(20, 0, 'kg'), x - .95 * z, y + .92 * z, k(0, 'kayak') * (1 - k(1, 'trait', .6, .1)), P.blanc, v ? .54 : .60);
        const ks = seg(t, T(1, 'trait') - .2, T(1, 'trait') + 1.3), Q = D.lisse([[2.18, .50], [2.10, .28], [1.45, -.06], [0, -.11], [-1.45, -.06], [-2.08, .26], [-2.20, .48], [-1.4, .52], [-.62, .70], [-.30, .70], [.4, .53], [1.4, .52]].map(([a, c]) => [x + a * z, y + c * z]), 8, true); Q.push(Q[0]); D.ligne(Q, '#d8322a', .075, 1, { tirets: 1, k: ks });
        const kc = k(1, 'touche') * (1 - k(2, 'tension', .3, .2)), kc2 = k(1, 'touche', -.4, .9) * (1 - kn); D.ring(A[0], A[1], .34, Math.max(kc, kt * (1 - kn)), GOLD, .09); D.ligne([[x - 1.25 * z, y - .05], [x + 1.25 * z, y - .05]], GOLD, .13, Math.max(kc2, kn * (1 - kg)) * .9); lab(_('la corde', 'the rope'), A[0] + .2 * z, A[1] - .52 * z, kc, P.or, v ? .50 : .56); lab(_('le sable', 'the sand'), x, y - .30 * z - .1, kc2, P.or, v ? .50 : .56);
        FO.dcl(O[0], O[1], u, F, 1, { w: v ? .17 : .22, r: .001 }); D.ball_(O, v ? .13 : .17, INK, kt);
      });
      const X = v ? 0 : 6.4, Y = v ? -2.7 : 0, W = v ? 10.9 : 8.0, H = v ? 6.0 : 7.95, u = v ? .0118 : .0165, O = [X + (v ? -.4 : -.45), Y + (v ? -.02 : .25)], kp = seg(t, T(1, 'trait') + .9, T(1, 'trait') + 1.5); FO.feuille(X, Y, W, H, al, { pas: 20 * u, o: O }); FO.dcl(O[0], O[1], u, F, al, { w: .19, point: kp, r: .19 });
      Dc.mot(_('diagramme du kayak', 'diagram of the kayak'), X - W / 2 + .35, Y + H / 2 - .5, v ? .50 : .52, al * kp, { al: 'left', w: 650, c: GREY });
      /* the name of each force, its size and the thing that exerts it */
      const S = v ? .54 : .58, nom = (m, val, qui, x, y, a, c, d, e = .58) => { Dc.eq([{ v: m, c, w: 750 }, { t: ' = ' + N(val), c, w: 750 }], O[0] + x, O[1] + y, S, al * a, { al: d }); Dc.mot(qui, O[0] + x, O[1] + y - e, S * .86, al * a, { al: d, w: 600, c: GREY }); };
      nom('F~T~', 80, _('par la corde', 'by the rope'), 80 * u * .87 + .25, 80 * u * .5 + .22, kt, C.T, 'left'); nom('F~N~', 156, _('par le sable', 'by the sand'), -.32, 156 * u - (v ? .16 : .40), kn, C.FN, 'right'); nom('F~f~', 69, _('par le sable', 'by the sand'), -.32, v ? .36 : .46, kf, C.Ff, 'right', .92); nom('F~g~', 196, _('par la Terre', 'by the Earth'), .36, -196 * u + (v ? 1.10 : 1.35), kg, C.Fg, 'left');
    },

    5(t) {
      const { v, s: s0, al, T, k } = ici(5, t), a = keys(t, 14, [[T(1, 'raide') - .3, T(1, 'raide') + 1.5, 30]]), w = v ? 10.9 : 14.7, h = v ? 6.2 : 7.95, d = 1.7 * (t - s0), kg = k(0, 'gravite'), kn = k(1, 'normale'), kp = k(1, 'perp'), kf = k(2, 'frottement'), kr = k(3, 'rien'), gros = 1 + .28 * vu(t, T(3, 'seule') - .1, T(3, 'seule') + 1.0, .35);
      const F = noms => [[588, 270, C.Fg, noms ? 'F~g~' : '', '', { al: kg, ou: .78 }], [588 * Math.cos(a * FO.R), 90 - a, C.FN, noms ? 'F~N~' : '', '', { al: kn, ou: .80, cote: -1 }], [130, 180 - a, C.Ff, noms ? 'F~f~' : '', '', { al: kf, ou: .95, cote: 1 }]];
      Dc.vue(v ? 0 : -3.05, v ? 2.6 : 0, w, h, al, () => {
        const z = v ? 1.62 : 2.05, x = v ? -1.1 : -1.5, y = v ? -.75 : -.90, u = v ? .0040 : .0055, O = corps(x, y, z, a), S = v ? .56 : .62; FO.piste(x, y, z, a, d); FO.ski(x, y, z, a); Dc.droit(x, y, .42, 180 - a, kp); D.ligne([[x, y], O], C.FN, .05, kn * .8, { tirets: 1 });
        if (kr > 0) { const q = -a * FO.R, l = v ? 1.7 : 2.0, E = [O[0] + Math.cos(q) * l, O[1] + Math.sin(q) * l]; Dc.vec(...O, l * Math.cos(q), l * Math.sin(q), '#7f8aa5', { al: kr * .9, w: .17, tirets: 1 }); D.croix((O[0] + E[0]) / 2 + .15, (O[1] + E[1]) / 2 - .05, .30, k(3, 'rien', -.25, .55)); }
        FO.dcl(...O, u, [[588 * gros ** .3, 270, C.Fg, 'F~g~', '', { al: kg, ou: .84 }], ...F(1).slice(1)], 1, { w: v ? .18 : .21, size: S, r: .14, point: kg });
      });
      const X = v ? 0 : 7.55, Y = v ? -3.2 : 0, W = v ? 10.9 : 5.65, H = v ? 5.0 : 7.95, u = v ? .0036 : .0053, O = [X + (v ? 0 : -.35), Y + (v ? .05 : .15)]; FO.feuille(X, Y, W, H, al, { pas: 100 * u, o: O }); D.ligne([[O[0] - 2.2 * Math.cos(a * FO.R), O[1] + 2.2 * Math.sin(a * FO.R)], [O[0] + 2.2 * Math.cos(a * FO.R), O[1] - 2.2 * Math.sin(a * FO.R)]], '#a9b6cf', .05, al * kn, { tirets: 1 }); Dc.droit(...O, .40, -a, al * kp); FO.dcl(...O, u, F(1), al, { size: v ? .56 : .60, w: .20, r: .19 }); Dc.mot(_('la pente', 'the slope'), O[0] + 2.0 * Math.cos(a * FO.R) + (v ? .5 : .1), O[1] - 2.0 * Math.sin(a * FO.R) + (v ? .30 : -.55), .46, al * kn, { c: '#6b7690', w: 600 });
    },

    6(t) {
      const { v, s: s0, al, T, k, b } = ici(6, t), z = v ? 1.68 : 2.15, w = v ? 10.9 : 14.7, h = v ? 6.5 : 7.95, y = v ? -2.85 : -3.45, XA = -1.75, XB = 1.75, vx = 3.19, vy = 4.315, H0 = 1.93, tq = T(1, 'quitte'), M = [.17, .44, .72];
      const q = t < tq ? 0 : keys(t, .01, [[tq, T(2, 'montee') - .3, M[0]], [T(2, 'montee') + .7, T(2, 'sommet') - .1, M[1]], [T(2, 'sommet') + .7, T(2, 'descente') - .1, M[2]]]), pos = u => [(XA + .30 + vx * u) * z, y + (H0 + vy * u - 4.9 * u * u) * z];
      const pu = cl((t - tq + .8) / .8), m = pu * pu, tenu = [XA + L(.37, .30, m), L(1.20 + .015 * Math.sin(t * 2.2), H0, m)], B = t < tq ? [tenu[0] * z, y + tenu[1] * z] : pos(q), kb = seg(t, tq + .3, tq + 1.6), mains = t < tq ? [[tenu[0] - XA - .05, tenu[1] - .12], [tenu[0] - XA + .03, tenu[1] - .11]] : [mix([.27, 1.80], [.16, .86], kb), mix([.34, 1.80], [.20, .90], kb)];
      const ka = k(0, 'main') * (1 - seg(t, tq - .1, tq + .15)), kg = Math.max(k(0, 'main', -.3, .9), 0), f = v ? 1.05 : 1.3, fa = L(1, 2.3, seg(pu, 0, .5)), da = L(90, 72, seg(pu, 0, .5)), kv = k(3, 'vitesse'), kj = k(3, 'jamais');
      Dc.vue(v ? 0 : -3.05, v ? 2.4 : 0, w, h, al, () => {
        Dc.ciel('jour', 1, { y }); Dc.nuage(-4.6, v ? 2.4 : 2.9, 2.4, .9); Dc.nuage(4.4, v ? 1.9 : 2.3, 2.8, .9); Dc.collines(y, 1.2); for (const [x, c, g] of v ? [[-4.9, '#6fb35f', 4.4], [4.9, '#7dbd6c', 4.0]] : [[-6.4, '#6fb35f', 4.6], [0.2, '#8cc67c', 3.6], [6.3, '#7dbd6c', 4.8]]) Dc.arbre(x, y, z * .46, { h: g, c }); Dc.sol(y, 'herbe', 1, { z });
        Dc.perso(XA * z, y, z, { qui: 7, short: 1, pose: { t: L(3, -4, m), te: L(-2, 12, m), j1: [L(16, 4, m), L(-14, -2, m)], j2: [L(8, -8, m), L(-20, -14, m)] }, mains, coude: -1 }); Dc.perso(XB * z, y, z, { qui: 6, sens: -1, pose: { t: -2, te: 10, j1: [8, -2], j2: [-8, -12] }, mains: [[.30, 1.66], [.24, 1.70]], coude: -1 });
        if (q > .02) D.ligne(Array.from({ length: 31 }, (_, i) => pos(q * i / 30)), '#7f8aa5', .055, .9, { tirets: 1 });
        const boule = (P, a) => Dc.balle('basket', P[0], P[1], .12 * z, -q * 2, a), S = v ? .56 : .62; M.forEach((u, i) => { const n = ['montee', 'sommet', 'descente'][i], a = seg(t, T(2, n) + .55, T(2, n) + .75) * (i < 2 ? 1 : 0); if (!a && i < 2) return; const P = pos(u); if (i < 2) { boule(P, a * .55); Dc.vec(P[0], P[1], 0, -f, C.Fg, { al: a, w: v ? .19 : .22 }); } const c = [vx, vy - 9.8 * u], e = v ? .24 : .30; Dc.vec(P[0], P[1], c[0] * e, c[1] * e, C.v, { al: kv * .95, k: kv, w: .15 }); });
        boule(B, 1); Dc.vec(B[0], B[1], 0, -f, C.Fg, { al: kg, k: kg, w: v ? .19 : .22, nom: 'F~g~', size: S, ou: .86, cote: t < tq ? 1 : 1 }); Dc.vec(B[0], B[1], Math.cos(da * FO.R) * f * fa, Math.sin(da * FO.R) * f * fa, C.Fa, { al: ka, k: ka, w: v ? .19 : .22, nom: 'F~a~', size: S, ou: .8, cote: -1 });
        lab(_('au ralenti', 'slow motion'), w / 2 - 1.5, h / 2 - .55, seg(t, tq, tq + .4) * (1 - seg(t, T(3, 'vitesse') - .5, T(3, 'vitesse'))), P.gris, v ? .46 : .48);
      });
      const X = v ? 0 : 7.55, Y = v ? -3.3 : 0, W = v ? 10.9 : 5.65, H = v ? 4.7 : 7.95, u = v ? 1.25 : 1.7, O = [X - (v ? 1.2 : .5), Y + (v ? .05 : .3)], air = seg(t, tq - .1, tq + .3), gris = { w: 650, c: GREY, al: 'left' }, S = v ? .56 : .60; FO.feuille(X, Y, W, H, al, { pas: u / 2, o: O }); Dc.mot(_('ballon dans les mains', 'ball in the hands'), X - W / 2 + .35, Y + H / 2 - .5, .50, al * k(0, 'main') * (1 - air), gris); Dc.mot(_('ballon en l’air', 'ball in the air'), X - W / 2 + .35, Y + H / 2 - .5, .50, al * air, gris);
      FO.dcl(...O, u, [[1, 270, C.Fg, 'F~g~', '', { al: kg, ou: .75 }], [Math.min(fa, v ? 1.35 : 1.7), da, C.Fa, 'F~a~', '', { al: ka, ou: .8, cote: -1 }]], al, { size: S, w: .20, r: .19, point: k(0, 'main') });
      const V = [O[0] + (v ? 2.0 : .9), O[1] + (v ? .2 : 1.1)]; Dc.vec(V[0], V[1], 1.05, .75, C.v, { al: al * kv * (1 - .45 * kj), k: kv, w: .18 }); Dc.mot('v', V[0] + 1.45, V[1] + .85, .66, al * kv * (1 - .45 * kj), { c: C.v, fleche: 1 }); D.croix(V[0] + .55, V[1] + .40, .46, al * kj);
    },

    7(t) {
      const { v, s: s0, al, T, k, b } = ici(7, t), b2 = b(2), a1 = al * (1 - passe(t, b2)), a2 = passe(t, b2);
      if (a1 > .01) {
        const W = v ? 10.9 : 20.8, z = v ? 1.75 : 1.5, u = v ? .058 : .062, d = .06 * (t - s0) ** 2 + .2 * (t - s0), k0 = seg(t, s0 + .3, s0 + .8), kf = k(0, 'additionne', .5, .2), kr = k(0, 'resultante', .2, .4), n1 = k(1, 'soixante'), n2 = k(1, 'vingt'), n3 = k(1, 'quarante'), s = v ? .60 : .64, H = v ? 5.0 : 4.0, Yc = v ? 3.05 : 2.05, yb = -H / 2 + (v ? 1.1 : .85), xc = v ? .55 : .3, G = [xc - .5 * z, yb + .80 * z], F = [xc - .1 * z, yb + .10 * z];
        Dc.vue(0, Yc, W, H, a1, () => { FO.hall(yb, z, d); C2.pousseur(xc - 1.0 * z, yb, z, { qui: 2, hx: .50, hy: .80, d, v: .8, pente: 24 }); Dc.caisse(xc, yb, z, z); Dc.vec(...G, 60 * u, 0, C.Fa, { al: k0, k: k0, w: .22 }); Dc.vec(...F, -20 * u, 0, C.Ff, { al: k0, k: k0, w: .20 }); });
        /* the two arrows come down and are placed end to end */
        const Ys = v ? -2.6 : -2.15, Hs = v ? 5.7 : 3.9, X0 = v ? -4.4 : -8.6, y = v ? [Ys + 1.75, Ys + .95, Ys - .15] : [Ys + 1.05, Ys + .25, Ys - .85], vol = (de, vers, l, c, i) => { const m = ez(cl((t - T(0, 'additionne') + .6 - i * .25) / .9)); if (m <= 0) return; const p = mix([de[0], de[1] + Yc], vers, m); Dc.vec(p[0], p[1], l, 0, c, { al: a1, w: .22 }); }; FO.feuille(0, Ys, W, Hs, a1 * kf, { pas: 10 * u, o: [X0, y[2]] });
        if (kf > 0) { vol(G, [X0, y[0]], 60 * u, C.Fa, 0); vol(F, [X0 + 60 * u, y[1]], -20 * u, C.Ff, 1); } D.ligne([[X0 + 40 * u, y[1] - .22], [X0 + 40 * u, y[2] + .24]], GREY, .045, a1 * kr, { tirets: 1 }); D.ligne([[X0, y[0] - .22], [X0, y[2] + .24]], GREY, .045, a1 * kr, { tirets: 1 }); Dc.vec(X0, y[2], 40 * u, 0, C.F, { al: a1 * kr, k: kr, w: .28 });
        Dc.mot(N(60), X0 + 60 * u + .22, y[0], s, a1 * n1, { c: C.Fa, w: 750, al: 'left' }); Dc.mot(N(20), X0 + 60 * u + .22, y[1], s, a1 * n2, { c: C.Ff, w: 750, al: 'left' }); Dc.mot(RES, X0 + 40 * u + .25, y[2], s, a1 * kr * (1 - k(1, 'quarante', .7, -.3)), { c: C.F, w: 750, fleche: 1, al: 'left' }); Dc.mot(N(40), X0 + 40 * u + .25, y[2], s, a1 * n3, { c: C.F, w: 750, al: 'left' });
        Dc.eq([{ v: RES, c: C.F, w: 750 }, ' = ', { t: N(60), c: C.Fa, w: 750 }, ' − ', { t: N(20), c: C.Ff, w: 750 }, ' = ', { t: N(40), c: C.F, w: 750 }], v ? 0 : 4.9, v ? Ys - 1.35 : Ys + .45, v ? .60 : .68, a1 * n3); D.mots([[_('en hauteur, ', 'vertically, '), GREY, 600], ['F~g~', C.Fg, 750], [_(' et ', ' and '), GREY, 600], ['F~N~', C.FN, 750], [_(' s’équilibrent', ' balance'), GREY, 600]], v ? 0 : 4.9, v ? Ys - 2.2 : Ys - .85, .48, a1 * n1);
      }
      if (a2 > .01) {
        const w = v ? 10.9 : 13.4, h = v ? 5.9 : 7.95, k1 = k(2, 'remorqueurs', .1, .4), kd = k(2, 'droit'), kn = k(2, 'droit', -.3, .8), kb = k(2, 'bout', .6, .5), kp = k(3, 'pythagore'), kc = k(3, 'cinq'), ke = k(3, 'entre'), u = v ? .0062 : .0080, A = 36.87 * FO.R, B = v ? [-1.7, -1.35] : [-1.4, -1.35], m = .16 * (t - b2);
        Dc.vue(v ? 0 : -3.7, v ? 2.6 : 0, w, h, a2, () => {
          FO.eau(m * Math.cos(A), m * Math.sin(A)); const l1 = v ? 4.0 : 4.7, l2 = v ? 2.9 : 3.5, lt = v ? 1.35 : 1.55; Dc.corde([B, [B[0] + l1, B[1]]], 1, { w: .09, c: '#f2e3bd' }); Dc.corde([B, [B[0], B[1] + l2]], 1, { w: .09, c: '#f2e3bd' }); FO.remorqueur(B[0] + l1, B[1], lt, 0, 1, t); FO.remorqueur(B[0], B[1] + l2, lt, 90, 1, t + .4); FO.navire(B[0], B[1], v ? 5.2 : 6.6, 36.87);
          Dc.droit(B[0], B[1], .55, 0, kd, '#ffffff'); Dc.vec(...B, 400 * u, 0, C.T, { al: k1, k: k1, w: .24 }); Dc.vec(...B, 0, 300 * u, C.T, { al: k1, k: k1, w: .24 }); const s = v ? .56 : .62; Dc.mot(kN(400), B[0] + 200 * u + .2, B[1] - .55, s, kn, { c: C.T, w: 750 }); Dc.mot(kN(300), B[0] - .25, B[1] + 170 * u, s, kn, { c: C.T, w: 750, al: 'right' });
          Dc.vec(...B, 500 * u * Math.cos(A), 500 * u * Math.sin(A), C.F, { al: ke, k: ke, w: .28 }); Dc.mot(kN(500), B[0] + 500 * u * Math.cos(A) + .25, B[1] + 500 * u * Math.sin(A) + .3, s, ke, { c: C.F, w: 750, al: 'left' });
        }, { fond: '#76b4da' });
        const X = v ? 0 : 6.85, Y = v ? -3.2 : 0, W = v ? 10.9 : 7.0, H = v ? 5.1 : 7.95, n = v ? .0080 : .0110, O = v ? [-3.9, Y - 1.35] : [X - 2.3, Y - 2.3], s = v ? .52 : .58; FO.feuille(X, Y, W, H, a2, { pas: 50 * n, o: O });
        const e1 = k1, e2 = k1, M = mix([O[0], O[1]], [O[0] + 400 * n, O[1]], kb); Dc.vec(O[0], O[1], 400 * n, 0, C.T, { al: a2 * e1, k: e1, w: .22 }); Dc.vec(M[0], M[1], 0, 300 * n, C.T, { al: a2 * e2, k: e2, w: .22 }); Dc.droit(O[0] + 400 * n, O[1], .36, 90, a2 * kb); Dc.vec(O[0], O[1], 400 * n, 300 * n, C.F, { al: a2 * kp, k: kp, w: .27 }); D.ball_(O, .17, INK, a2 * k1);
        Dc.mot('400', O[0] + 200 * n, O[1] - .45, s, a2 * kn, { c: C.T, w: 750 }); Dc.mot('300', M[0] + L(1, -1, kb) * (v ? .68 : .76), O[1] + 128 * n, s, a2 * kn, { c: C.T, w: 750 }); Dc.mot('500', O[0] + 200 * n - .42, O[1] + 150 * n + .42, s * 1.05, a2 * kc, { c: C.F, w: 750 });
        const Q = [{ v: RES, c: C.F, w: 750 }, ' = ', { r: ['400² + 300²'] }]; if (v) { Dc.eq(Q, 2.6, Y + .75, .50, a2 * kp); Dc.eq([' = ', { t: kN(500), c: C.F, w: 750 }], 2.6, Y - .25, .58, a2 * kc); } else { Dc.eq(Q, X, Y + 3.1, .60, a2 * kp); Dc.eq(['= ', { t: kN(500), c: C.F, w: 750 }], X, Y + 2.15, .66, a2 * kc); }
      }
    },

    8(t) {
      const { v, al, T, k } = ici(8, t), z = v ? 1.13 : 1.85, y = v ? -3.55 : -3.35, e = v ? .76 : .95, tl = T(2, 'lache') + .35, tp = T(3, 'part'), gele = vu(t, tl + .4, tp - .15, .3), q = t < tp ? 0 : C4.film(t, tp - .1, 2.7), m = .5 * q * q, dx = m * m / (m + 1.1), te = t < tl ? t : t < tp ? tl : tl + (t - tp), l = seg(t, T(2, 'lache') - .1, tl), k1 = k(0, 'douze'), k0 = k(0, 'nulle'), kd = k(1, 'equilibre'), kn = k(2, 'neuf'), kt = k(2, 'trois'), S = v ? .52 : .60;
      FO.ferme(y, z, al, { mont: v ? 2.8 : 1.5, nues: v ? .95 : .82, dx }); const X = FO.scene(0, y, z, te, { al, pas: e, m, x: m, dx, lache: l }), G = L(1200, 900, kn), u = v ? .0017 : .0026, yf = y + .98 * z, puls = 1 + .35 * Math.sin(Math.PI * k(1, 'disparu', .5, .6));
      Dc.vec(X, yf, 1200 * u, 0, C.T, { al: al * k1, k: k1, w: .20 * puls }); Dc.vec(X, yf, -G * u, 0, C.T, { al: al * k1, k: k1, w: .20 * puls }); D.ball_([X, yf], .16, INK, al * k1); const kv = k(3, 'droite') * seg(q, .2, .7); Dc.vec(X, y - .44, q * (v ? .62 : .85), 0, C.v, { al: al * kv, w: .22 }); Dc.mot('v', X + q * (v ? .62 : .85) + .40, y - .40, .66, al * kv, { c: C.v, fleche: 1 });
      lab(_('image arrêtée', 'freeze frame'), v ? -3.4 : -8.4, v ? -.35 : -.05, al * gele, P.gris, .48);
      const Y = v ? 2.85 : 2.35, W = v ? 10.8 : 20.6, H = v ? 5.4 : 3.2, n = v ? .0032 : .0030, O = [v ? 0 : -5.9, Y + (v ? 1.35 : .12)], P0 = [v ? -2.6 : 1.1, Y + (v ? -.20 : .62)]; FO.feuille(0, Y, W, H, al, { pas: 300 * n / 2, o: O });
      FO.dcl(...O, n, [[1200, 0, C.T, '', '', { al: k1 }], [G, 180, C.T, '', '', { al: k1 }]], al, { w: .22, r: .20 }); Dc.mot(N(1200), O[0] + 1200 * n * .55, O[1] + .55, S, al * k1, { c: C.T, w: 750 }); Dc.mot(N(kn > .5 ? 900 : 1200), O[0] - G * n * .55, O[1] + .55, S, al * k1, { c: C.T, w: 750 }); Dc.mot(_('la charrette', 'the cart'), O[0], O[1] - .62, .48, al, { w: 650, c: GREY });
      /* the arrows end to end */
      const ks = k(0, 'nulle', .7, .1), E = 1200 * n; Dc.vec(P0[0], P0[1], E * ks, 0, C.T, { al: al * ks, w: .20 }); Dc.vec(P0[0] + E, P0[1] - .52, -G * n * ks, 0, C.T, { al: al * ks, w: .20 }); D.ligne([[P0[0], P0[1] - .2], [P0[0], P0[1] - 1.45]], GREY, .045, al * ks, { tirets: 1 }); Dc.vec(P0[0], P0[1] - 1.12, 300 * n, 0, C.F, { al: al * kt, k: kt, w: .26 });
      const x1 = v ? 0 : 7.65, y1 = v ? Y - 2.18 : Y + .28, u1 = { v: RES, c: C.F, w: 750 }, moins = ' = ' + Dc.nb(1200) + ' − ' + Dc.nb(900), trois = { t: N(300), c: C.F, w: 750 }; Dc.eq([u1, ' = ', { t: '0', c: C.F, w: 750 }], x1, y1, .64, al * k0 * (1 - k(2, 'lache', .3, .2)));
      if (v) Dc.eq([u1, moins + ' = ', trois], x1, y1, .54, al * kt); else { Dc.eq([u1, moins], x1, Y + .60, .52, al * kt); Dc.eq(['= ', trois], x1, Y - .30, .62, al * kt); }
    },

    bilan(t) {
      const { v, s: s0, al, T, k } = ici('bilan', t), ki = k(0, 'isole', .3, .3), kc = k(0, 'touche'), kg = k(0, 'gravite'), kf = k(0, 'fleches'), ks = k(1, 'somme', .2, .5), kr = k(1, 'resultante'), kh = k(1, 'change'), c = .42 * (t - s0), w = v ? 5.35 : 5.05, h = v ? 2.75 : 4.3, X = v ? [-2.78, 2.78, -2.78, 2.78] : [-7.74, -2.58, 2.58, 7.74], Y = v ? [4.25, 4.25, -1.45, -1.45] : [1.85, 1.85, 1.85, 1.85], W = v ? .15 : .18, a = 30, nu = Math.cos(a * FO.R);
      /* the forces of the four objects: [newtons, angle, colour, 1 = gravity], and the scale of each */
      const F = [[[9.8, 90, C.FN], [9.8, 270, C.Fg, 1]], [[80, 30, C.T], [156, 90, C.FN], [69.3, 180, C.Ff], [196, 270, C.Fg, 1]], [[588 * nu, 90 - a, C.FN], [130, 180 - a, C.Ff], [588, 270, C.Fg, 1]], [[6.1, 270, C.Fg, 1]]], U = v ? [.098, .0050, .00165, .16] : [.155, .0078, .0026, .25];
      const fl = (i, O) => F[i].forEach(([n, q, col, g]) => { const e = g ? kg : kc; Dc.vec(...O, n * U[i] * Math.cos(q * FO.R), n * U[i] * Math.sin(q * FO.R), col, { al: e, k: e, w: W }); }), trait = (P, al_ = ki) => { const Q = D.lisse(P, 8, true); Q.push(Q[0]); D.ligne(Q, '#d8322a', .06, 1, { tirets: 1, k: al_ }); };
      Dc.vue(X[0], Y[0], w, h, al, () => { const y = v ? -.62 : -.75; FO.table(0, y, v ? 3.8 : 3.7, 3); FO.livre(0, y + .27, 1.7, .5); trait([[1.1, .27], [.95, .66], [0, .70], [-.95, .66], [-1.1, .27], [-.95, -.12], [0, -.16], [.95, -.12]].map(([p, q]) => [p, y + q])); fl(0, [0, y + .27]); }, { fond: '#dbe6f5' });
      Dc.vue(X[1], Y[1], w, h, al, () => { const z = v ? .92 : .90, y = v ? -.42 : -.45, x = -.35, A = [x + 2.03 * z, y + .43 * z]; FO.plage(y, z, 1, { dx: c, nues: .4 }); Dc.corde([A, [A[0] + 2, A[1] + 2 * Math.tan(30 * FO.R)]], 1, { w: .06, c: '#f0c56a' }); FO.kayak(x, y, z); trait([[2.24, .5], [1.45, -.10], [0, -.16], [-1.45, -.10], [-2.24, .48], [-1.4, .58], [-.45, .76], [.4, .58], [1.4, .58]].map(([p, q]) => [x + p * z, y + q * z])); fl(1, [x, y + .2 * z]); });
      Dc.vue(X[2], Y[2], w, h, al, () => { const z = v ? .84 : 1.02, x = -.25, y = v ? -.35 : -.4, O = corps(x, y, z, a); FO.piste(x, y, z, a, 1.7 * (t - s0)); FO.ski(x, y, z, a); fl(2, O); });
      Dc.vue(X[3], Y[3], w, h, al, () => { const y = v ? -1.1 : -1.75, z = v ? .95 : 1.3, u = mod(t - s0, 2.4), q = cl(u / 2.2) * .88, O = [0, y + (1.95 + 4.3 * q - 4.9 * q * q) * z * (v ? .80 : 1)]; Dc.ciel('jour', 1, { y }); Dc.nuage(-1.3, v ? .7 : 1.4, 1.6, .9); Dc.collines(y, .8); Dc.sol(y, 'herbe', 1, { z }); const p = u < .1 || u > 2.2 ? 1 : 0; Dc.perso(-.34 * z, y, z, { qui: 7, short: 1, pose: { t: -4, te: 14, j1: [5, 0], j2: [-6, -10] }, mains: [[.30, 1.74], [.38, 1.74]], coude: -1 }); Dc.balle('basket', ...O, .13 * z, 0); fl(3, O); });
      /* the same arrows end to end, then what is left */
      const Hs = v ? 2.75 : 3.45, Ys = v ? [1.35, -4.35] : [-2.3, -2.3], Xs = v ? [0, 0] : [-5.16, 5.16], Ws = v ? 10.9 : 10.2; for (const j of [0, 1]) FO.feuille(Xs[j], Ys[j], Ws, Hs, al * ks, { pas: .5 }); if (ks < .01) return;
      const G = v ? 1.5 : 2.1, D0 = v ? .26 : .34; F.forEach((A, i) => {
        const L_ = [A[A.length - 1], ...A.slice(0, -1)], f = G * (i === 3 ? .8 : 1) / L_[0][0], O = [X[i] - [.85, .95, 1.15, .75][i], Ys[i < 2 ? 0 : 1] + Hs / 2 - .28]; let P = [...O];
        L_.forEach(([n, q, col], j) => { const m = ez(cl((t - T(1, 'somme') + .3 - j * .22) / .5)), E = [n * f * Math.cos(q * FO.R), n * f * Math.sin(q * FO.R)]; if (m > .01) Dc.vec(P[0] + (i === 0 && j ? D0 : 0), P[1], E[0], E[1], col, { al: al * m, k: m, w: W * .95 }); P = [P[0] + E[0], P[1] + E[1]]; });
        const s1 = v ? .52 : .58, x = i === 3 ? O[0] + D0 : O[0], E = i === 3 ? [0, -L_[0][0] * f] : [P[0] - O[0], P[1] - O[1]]; if (i < 2) { Dc.eq([{ v: RES, c: C.F, w: 750 }, ' = 0'], X[i] + (v ? .75 : .95), O[1] - G * .5, s1, al * kr); return; }
        Dc.vec(x, O[1], E[0], E[1], C.F, { al: al * kr, k: kr, w: W * 1.2 }); Dc.mot(RES, i === 3 ? x + .32 : O[0] + G * .52, i === 3 ? O[1] - G * .4 : O[1] - .22, s1, al * kr, { c: C.F, w: 750, fleche: 1, al: 'left' });
      });
      Dc.mot(_('le mouvement ne change pas', 'the motion does not change'), Xs[0], Ys[0] - Hs / 2 + .42, v ? .52 : .54, al * kh, { w: 700 }); Dc.mot(_('le mouvement change', 'the motion changes'), Xs[1], Ys[1] - Hs / 2 + .42, v ? .52 : .54, al * kh, { w: 700 });
    }
  };
}
