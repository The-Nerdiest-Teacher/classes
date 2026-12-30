const MIac = '#a9b4c8', MIbl = '#1f55e0', MIor = '#e86400', MIve = '#12884f', MIfr = '#1f7fe0', MIch = '#e2452c';
/* a long steel pipe lying on its supports: y = its middle, r = its radius, H = the ground */
function MItuyau(x0, x1, y, r, H) {
  for (let i = Math.ceil(x0 / 4.4); i * 4.4 < x1; i++) { const x = i * 4.4 + 1.1; D.plaque(x, (y - r + H) / 2, .26, y - r - H, '#6b7690', 1, 0); D.plaque(x, H + .08, .8, .16, '#59627a', 1, .04); D.plaque(x, y - r - .04, .62, .14, '#59627a', 1, .04); }
  const x = (x0 + x1) / 2, w = x1 - x0; D.plaque(x, y, w, 2 * r, '#97a3ba', 1, 0); D.plaque(x, y + r * .45, w, r * .5, '#dfe6f1', 1, 0); D.plaque(x, y - r * .72, w, r * .56, '#6f7b94', 1, 0);
}
/* somebody hits the pipe at (x, y) = the top of the pipe: q = 0 (hammer up) to 1 (it touches). z = units for one metre, H = ground */
function MIfrappe(x, y, z, H, q) {
  const X = x - .98 * z, a = L(1.35, -.10, q), h = [L(.40, .50, q), (y - H) / z + L(.34, .10, q)], l = .52 * z, m = [X + h[0] * z, H + h[1] * z]; Dc.perso(X, H, z, { qui: 3, sens: 1, mains: [h, null] }); Dc.marteau(m[0] + .32 * l * Math.cos(a), m[1] + .32 * l * Math.sin(a), l, a);
}
/* somebody who puts an ear on the pipe, on the right end: (x, y) = the ear on the top of the pipe */
const MIecoute = (x, y, h, qui = 2) => On.tete(x, y + .10 * h, h, { qui, sens: -1, buste: 0, rot: -Math.PI / 2 });
/* a burst where something is hit: k = 0 to 1 */
const MIchoc = (x, y, r, k, c = '#e86400') => { if (k > .01 && k < .99) for (let i = 0; i < 9; i++) { const a = Math.PI * (.05 + .9 * i / 8), u = r * (.35 + .55 * k); D.ligne([[x + u * Math.cos(a), y + u * Math.sin(a)], [x + (u + r * .30) * Math.cos(a), y + (u + r * .30) * Math.sin(a)]], c, .08, 1 - k); } };
/* a rope from a hand at x0 to a pulley at x1, pulled by a hanging mass. o.f(X) = its shape, o.m = kg, o.w = width of the rope, o.z = size of the mass and of the hand */
function MIcorde(x0, x1, y, o = {}) {
  const r = .24, z = o.z || 1, hh = (o.m === 1 ? .52 : .92) * z, g = X => (X > x1 - .7 ? o.f(X) * cl((x1 - X) / .7) : o.f(X)); D.ligne([[x0, y], [x1, y]], '#a9b3c6', .04, .7, { tirets: 1 }); D.ball('#8f9bb4', x1, y - r, r, 1); D.ligne([[x1 + r, y - r], [x1 + r, y - r - .34]], '#b98f5a', .09); C5.laiton(x1 + r, y - r - .34 - hh * .72, hh * .76, hh, 0, { txt: o.m + ' kg' }); On.corde(g, x0, x1, y, { w: o.w || .13, c: o.c }); On.main(x0, y + g(x0), .95 * z);
}
/* the particles of a gas in a box: each one goes straight and bounces; q = the time multiplied by their speed */
function MIgaz(x, y, w, h, q, c, n, r = .13, dep = 0) {
  const tri = (u, l) => { const m = mod(u, 2 * l); return m < l ? m : 2 * l - m; }; D.plaque(x, y, w, h, '#ffffff', 1, .15);
  for (let i = 0; i < n; i++) { const a = 6.2832 * hasard(i + 2), v = .7 + .6 * hasard(i + 40), W = w - 2 * r - .1, H = h - 2 * r - .1, u = hasard(i + 80) * 2 * W + v * Math.cos(a) * q, k = hasard(i + 120) * 2 * H + v * Math.sin(a) * q, X = x - W / 2 + tri(u, W), Y = y - H / 2 + tri(k, H), sx = mod(u, 2 * W) < W ? 1 : -1, sy = mod(k, 2 * H) < H ? 1 : -1; if (dep) { const ex = sx * v * Math.cos(a) * dep, ey = sy * v * Math.sin(a) * dep, m = Math.min(1, ((ex > 0 ? x + w / 2 : x - w / 2) - X) / (ex || 1e-9), ((ey > 0 ? y + h / 2 : y - h / 2) - Y) / (ey || 1e-9)); if (m > .3) D.ligne([[X, Y], [X + ex * m, Y + ey * m]], c, .06, .55, { fleche: 1, tete: .20 }); } D.ball(c, X, Y, r, 1); }
  D.ligne([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], '#8a93a8', .07, 1, { ferme: 1 });
}
/* the same weight on a cylinder full of air, water or steel: k = how far the piston has gone down (0 to 1) */
function MIpiston(x, y, w, h, k, quoi, nom) {
  const H = h * (quoi === 'air' ? L(1, .55, k) : 1), g = .14; D.plaque(x, y + h * .62, w, h * 1.24, '#ffffff', .75, .05);
  if (quoi === 'acier') D.plaque(x, y + H / 2, w, H, MIac, 1, 0); else D.plaque(x, y + H / 2, w, H, quoi === 'air' ? '#e6eefa' : '#8cc6ee', 1, 0);
  const n = quoi === 'air' ? 26 : quoi === 'eau' ? 90 : 0; for (let i = 0; i < n; i++) { const a = x + (hasard(i + 7) - .5) * (w - .3), b = y + .1 + (H - .25) * hasard(i + 61); D.ball_([a, b], .075, quoi === 'air' ? '#2b5aa8' : '#1b67ad', 1); }
  if (quoi === 'acier') { const p = w / 7; for (let i = 0; i < 7; i++) for (let j = 0; j < Math.floor(H / p); j++) D.ball_([x - w / 2 + (i + .5) * p, y + (j + .5) * p], p * .40, '#7f8ba4', 1); }
  D.ligne([[x - w / 2, y + h * 1.24], [x - w / 2, y], [x + w / 2, y], [x + w / 2, y + h * 1.24]], '#5c6780', g, 1); D.plaque(x, y + H + .13, w - .10, .26, '#4b5570', 1, .04); D.plaque(x, y + H + .62, .16, .8, '#6b7690', 1, 0); D.plaque(x, y + H + 1.0, w * .7, .12, '#4b5570', 1, .03); C5.laiton(x, y + H + 1.06 + .42 * w * .5, w * .52, w * .46, 0, { txt: '5 kg' }); if (nom) Dc.mot(nom, x, y - .48, .54, 1);
}
/* a small cannon on its carriage, on the ground at (x, y), pointing right and up. k = 0 to 1 after the shot: flash, then smoke. z = units for one metre */
function MIcanon(x, y, z, k = 0) {
  const bx = x + 1.62 * z, by = y + 1.14 * z; if (k > 0 && k < 1) { const f = 1 - cl(k * 5); for (let i = 0; i < 5; i++) Dc.nuage(bx + (.5 + i * .55) * z * ez(cl(k * 1.6)) * 1.3, by + (.18 + .12 * i) * z * (1 + k), (.9 + .5 * i) * z * (.5 + k), .85 * (1 - k)); if (f > .01) { const P = Array.from({ length: 18 }, (_, i) => { const a = 6.2832 * i / 18, r = (i % 2 ? .42 : 1.15) * z; return [bx + .55 * z + r * Math.cos(a) * 1.25, by + .16 * z + r * Math.sin(a)]; }); D.ligne(P, '#ffb020', .02, f, { ferme: 1, plein: '#ffd34d' }); D.ball_([bx + .5 * z, by + .15 * z], .42 * z, '#fff6cf', f); } }
  Dc.plume(x, y, z, {}, (g, p) => {
    p('M-1.35 .20 L.55 .62 L.75 .95 L-.30 .95 L-1.45 .40 Z', ['#8a5a34', '#5f3c20', .95, .2]);
    g.save(); g.translate(.05, .92); g.rotate(.13); p('M-1.05 -.23 C-1.22 -.16 -1.22 .16 -1.05 .23 L1.50 .155 H1.62 V-.155 H1.50 Z', ['#565f73', '#23283a', .22, -.2]); p('M-1.24 -.07 C-1.42 -.07 -1.42 .07 -1.24 .07 Z', '#2b3044'); p('M-.62 -.235 H-.48 V.235 H-.62 Z M.38 -.20 H.50 V.20 H.38 Z', '#3a4157'); p('M-1.0 .14 L1.45 .09', null, 'rgba(255,255,255,.28)', .05); g.restore();
    for (const [cx, s] of [[.05, 1]]) { g.save(); g.translate(cx, .50); g.lineWidth = .10; g.strokeStyle = '#4a2f1a'; g.beginPath(); g.arc(0, 0, .45, 0, 7); g.stroke(); g.lineWidth = .05; for (let i = 0; i < 5; i++) { const a = i * Math.PI / 5 + .2; g.beginPath(); g.moveTo(-.42 * Math.cos(a), -.42 * Math.sin(a)); g.lineTo(.42 * Math.cos(a), .42 * Math.sin(a)); g.stroke(); } g.fillStyle = '#3a2413'; g.beginPath(); g.arc(0, 0, .10, 0, 7); g.fill(); g.restore(); }
  });
}
/* a three-masted ship held in the ice, seen from the side: (x, y) = the ice under its middle, z = its length */
const MInavire = (x, y, z) => Dc.plume(x, y, z, {}, (g, p) => {
  for (const [m, h] of [[-.27, .52], [.02, .62], [.28, .54]]) { p(`M${m - .006} .10 H${m + .006} V${h} H${m - .006} Z`, '#6a4a30'); for (const q of [.55, .74, .90]) p(`M${m - .11 * (1.3 - q)} ${h * q} H${m + .11 * (1.3 - q)}`, null, '#6a4a30', .010); p(`M${m} ${h * .96} L${m - .10} .10 M${m} ${h * .96} L${m + .10} .10`, null, 'rgba(90,70,55,.55)', .004); }
  p('M.42 .13 L.60 .23', null, '#6a4a30', .012); p('M-.47 .16 L.47 .15 C.45 .08 .42 .02 .38 -.01 H-.42 C-.45 .03 -.47 .09 -.47 .16 Z', ['#4b3626', '#2c1f16', .15, 0]); p('M-.465 .105 L.452 .10 L.446 .078 L-.466 .082 Z', '#e8d9b8'); p('M-.47 .16 L.47 .15 L.468 .172 L-.47 .182 Z', '#ffffff');
});
/* the bay of 1825 in winter. H = the ice; o.xc, o.xo = cannon and observer, o.k = the shot (0 to 1), o.z = units for one metre, o.choc = 0 to 1 when the sound reaches the observer */
function MIbaie(H, o = {}) {
  const b = D.bords, z = o.z || 1.35; Dc.ciel('soir'); for (const [y, h, c, s] of [[H + .1, 2.3, '#b9c3dc', 3], [H + .05, 1.35, '#d5ddee', 11]]) { const P = [[b.l - .3, H - .2]]; for (let i = 0; i <= 12; i++) P.push([b.l - .3 + (b.r - b.l + .6) * i / 12, y + h * (.45 + .55 * hasard(i + s))]); P.push([b.r + .3, H - .2]); D.ligne(P, c, .02, 1, { ferme: 1, plein: c }); }
  Dc.sol(H, 'neige'); MInavire(o.xn ?? .4, H + .02, o.zn || 5.2); MIcanon(o.xc, H - .55, z, o.k || 0); const X = o.xo, y = H - .55; Dc.perso(X, y, z * 1.12, { qui: 0, sens: -1, coiffure: 'tuque', haut: '#31406b', bas: '#4a3b30', mains: [[.40, 1.30], null] }); if (o.choc > .01 && o.choc < .99) for (const i of [0, 1, 2]) D.ring(X, y + 1.62 * z * 1.12, (.35 + .34 * i + .3 * o.choc) * z, (1 - o.choc) * .9, MIbl, .07); return [X, y + 1.62 * z * 1.12];
}
/* an airliner seen from the side, flying to the right: (x, y) = its middle, l = its length */
const MIjet = (x, y, l, al = 1) => Dc.plume(x, y, l, { al }, (g, p) => {
  p('M-.40 .03 L-.50 .20 H-.43 L-.29 .045 Z', '#1f55a8'); p('M-.50 .045 C-.30 .06 .20 .062 .36 .058 C.45 .05 .50 .018 .50 -.004 C.49 -.03 .43 -.050 .34 -.055 C.10 -.062 -.20 -.055 -.36 -.02 Z', ['#ffffff', '#cdd6e6', .05, -.05]); p('M-.47 .03 C-.20 .030 .20 .030 .46 .022', null, '#1f55a8', .012); p('M.03 -.030 L-.16 -.115 H-.09 L.15 -.030 Z', '#aab6cc'); p('M.02 -.085 C.06 -.10 .10 -.10 .115 -.085 C.10 -.062 .05 -.062 .02 -.068 Z', '#7f8ba4'); p('M-.44 .03 L-.52 .055 H-.47 L-.36 .035 Z', '#aab6cc'); for (let i = 0; i < 15; i++) { g.fillStyle = '#47608f'; g.beginPath(); g.arc(-.27 + i * .043, .042, .0065, 0, 7); g.fill(); } p('M.415 .046 L.452 .034 L.445 .022 L.405 .030 Z', '#2b3b5e');
});
/* a column of air above water: the compressions come down. x, w = its place; ys = the surface; yt, yb = its ends; la, lw = wavelengths in units; q = number of vibrations since the start */
function MIcolonne(x, w, ys, yt, yb, la, lw, q, o = {}) {
  const ph = y => (y > ys ? (yt - y) / la : (yt - ys) / la + (ys - y) / lw), g = D.g, e = .07, al = o.al ?? 1; for (let y = yb; y < yt; y += e) { const m = y + e / 2, f = q - ph(m), k = f < 0 ? 0 : Math.max(0, Math.cos(2 * Math.PI * f)) ** 3 * ez(f / .3); D.plaque(x, m, w, e * 1.35, m > ys ? melange('#eaf3fd', '#7fa8e6', k) : melange('#8ccbf0', '#2b6fc0', k * .85), al, 0); }
  g.save(); g.globalAlpha = al; for (const [y0, y1, n, a, c, r, s] of [[ys + .05, yt, o.na || 130, .13 * la, '#2b5aa8', .055, 3], [yb, ys - .05, o.nw || 520, .055 * lw, '#0f4d8c', .055, 300]]) { g.fillStyle = c; g.beginPath(); for (let i = 0; i < n; i++) { const X = x + (hasard(i + s) - .5) * (w - .2), Y = y0 + (y1 - y0) * (i + hasard(i + s + 50)) / n, f = q - ph(Y), d = f < 0 ? 0 : a * Math.sin(2 * Math.PI * f) * ez(f / .3), yy = Y - d; if (yy < yb || yy > yt || (y0 > ys - .01) !== (yy > ys)) continue; g.moveTo(D.X(X) + r * D.u, D.Y(yy)); g.arc(D.X(X), D.Y(yy), r * D.u, 0, 7); } g.fill(); } g.restore(); g.globalAlpha = 1;
}
/* rods under the springs of On.chaine: stiff bonds */
const MIliens = (f, x0, x1, y, n, w, c) => { const X = i => L(x0, x1, i / (n - 1)); for (let i = 0; i < n - 1; i++) D.ligne([[X(i) + f(X(i)), y], [X(i + 1) + f(X(i + 1)), y]], c, w, 1); };
/* the edge of a pool: tiles from xa to xb, up to the height h */
function MIbord(xa, xb, h, bas) { D.plaque((xa + xb) / 2, (h + bas) / 2, xb - xa, h - bas, '#e6edf3', 1, 0); for (let y = h - .75; y > bas; y -= .55) D.ligne([[xa, y], [xb, y]], '#c3d0dc', .035, 1); for (let x = xa; x < xb; x += .55) D.ligne([[x, h - .2], [x, bas]], '#c3d0dc', .035, 1); D.plaque((xa + xb) / 2, h - .11, xb - xa + .16, .22, '#f8fafc', 1, .04); }
/* three lanes: air, water, steel; xf = [place of the pulse in each], l = [its length]. V = [y of the lanes], w, h */
function MIcouloirs(V, w, h, xf, l, al = 1, a = 1) {
  const f = i => X => a * .22 * l[i] * On.impulsion(X - (xf[i] - l[i] / 2), l[i]); D.groupe(al, () => { On.air(0, V[0], w, h, f(0), { n: Math.round(w * h * 9), fond: '#e9f1fc' }); On.air(0, V[1], w, h, f(1), { n: Math.round(w * h * 34), c: '#1c66ab', fond: '#a9d6f3', r: .045 }); On.grille(0, V[2], w, h, X => [f(2)(X), 0], { pas: .42, c: MIac, trait: '#7b88a3', w: .03 }); for (const y of V) D.ligne([[-w / 2, y - h / 2], [w / 2, y - h / 2], [w / 2, y + h / 2], [-w / 2, y + h / 2]], '#6b7690', .06, 1, { ferme: 1 }); });
}
/* the picture of the list */
function MIimage() {
  D.plaque(0, 0, 60, 60, '#f3f6fc', 1, 0); const V = [3.9, 0, -3.9], w = 20.6, h = 3.1; MIcouloirs(V, w, h, [-7.4, -.6, 8.6], [2.2, 3.4, 5.4]); [[-10.0, -7.6], [-10.0, -.8], [-10.0, 8.6]].forEach(([a, b], i) => { D.ligne([[a, V[i]], [b, V[i]]], '#ffffff', .72, 1, { fleche: 1, tete: 1.35 }); D.ligne([[a + .08, V[i]], [b - .12, V[i]]], [MIfr, '#12509a', MIor][i], .44, 1, { fleche: 1, tete: 1.08 }); });
}

function creerFilm({ at, SC, _, LG }) {
  const { vu, scn, lab, C, P } = Dc, q = (v, d, u) => Dc.q(v, d, u), P2 = 2 * Math.PI, pc = c => (s, al) => ({ t: s, c, w: 780, al: al == null ? undefined : Math.max(.001, al) }), pl = pc(On.C.l), pf = pc(On.C.f), pv = pc(On.C.v), pT = pc('#c2391d');
  const ici = (i, t) => { const s = SC[i].t0; return { v: D.v, s, al: scn(t, s), T: (j, m, p = 0) => at(i, j, m) + p, k: (j, m, d = .3, e = .2) => seg(t, at(i, j, m) - d, at(i, j, m) + e), b: j => SC[i].beats[j].t0 }; };
  const fin = i => SC[i + 1] ? SC[i + 1].t0 : SC.bilan.t0, fond = () => C5.labo(-9, 1, { banc: 0 });
  /* a pulse that leaves x0 at the time t0 and goes at vv; the hand takes .55 s */
  const bosse = (t, t0, x0, vv, A) => { const l = vv * .62, xc = x0 + vv * (t - t0) - l / 2; return X => (t < t0 ? 0 : A * On.impulsion(X - xc, l)); };

  return {
    0(t) {
      const { v, al, T, k, b } = ici(0, t), z = v ? 1.95 : 1.95, H = v ? -3.4 : -3.3, r = .20, y = H + 1.02 * z, xg = v ? -2.9 : -7.4, xd = v ? 3.2 : 7.2, tc = T(0, 'coup') + .25, t1 = T(1, 'deux') - .35, t2 = t1 + .75, q_ = t < tc ? ez(seg(t, tc - .22, tc)) : 1 - ez(seg(t, tc + .15, tc + .8)), B = D.bords;
      D.groupe(al, () => {
        Dc.ciel('jour'); Dc.nuage(v ? -2.6 : -5.2, v ? 4.6 : 3.4, 2.1, .9); Dc.nuage(v ? 3.0 : 5.0, v ? 3.6 : 2.8, 1.6, .85); Dc.collines(H, 1.6); Dc.sol(H, 'herbe'); MItuyau(B.l - .5, B.r + .5, y, r, H); MIfrappe(xg, y + r, z, H, q_); MIchoc(xg + .02, y + r, .9, seg(t, tc, tc + .55));
        Dc.perso(xd + .52 * z, H, z, { qui: 2, sens: -1, pose: 'accroupi' }); const kd = seg(t, b(1) + .1, b(1) + .7), Y = y + (v ? 2.35 : 2.45); Dc.cote(xg, Y, xd - .3, Y, q(200, 0, 'm'), kd, { k: kd, c: INK, size: v ? .58 : .64 });
        [t1, t2].forEach((s, i) => { const x = xd - .2 + i * (v ? .95 : 1.1), Yb = y + (v ? 1.35 : 1.4), a = seg(t, s, s + .12); MIchoc(xd - .05, y + r, .8, seg(t, s, s + .5), MIbl); if (a > .01) { D.ball(i ? MIor : MIbl, x - (v ? .5 : .4), Yb, (v ? .34 : .38) * (1 + .35 * (1 - seg(t, s, s + .4)) + (i ? .30 * k(2, 'second', .2, .3) : 0)), a); D.big(String(i + 1), x - (v ? .5 : .4), Yb, v ? .42 : .46, a, { c: '#ffffff', w: 800, note: false }); } });
      });
    },
    1(t) {
      const { v, al, T, k, b } = ici(1, t), x0 = v ? -4.3 : -7.6, x1 = v ? 4.2 : 8.2, Y = v ? [2.9, -1.5] : [2.45, -1.35], u = v ? 1.75 : 3.1, tB = b(2) - .25, tC = b(3) - .25, ph = t < tB ? 0 : t < tC ? 1 : 2, tl = [b(1) - .05, b(2) + .35, b(3) + .35][ph], ka = ph === 1 ? seg(t, tB, tB + .4) : ph === 2 ? seg(t, tC, tC + .4) : 1, A = v ? .75 : .85, V = [[u, 2 * u], [u, u / 2], [u, u]][ph], M = [[1, 4], [1, 1], [1, 1]][ph], W = [[.13, .13], [.13, .30], [.13, .13]][ph], Am = [[A, A], [A, A], [A * .5, A * 1.1]][ph];
      D.groupe(al, () => {
        fond(); Y.forEach((y, i) => { const f = bosse(t, tl, x0, V[i], Am[i]); D.groupe(i ? ka : 1, () => MIcorde(x0, x1, y, { f, m: M[i], w: W[i], z: v ? .95 : 1.1, c: ph === 1 && i ? '#a9713f' : undefined })); });
        const n = [[_('peu tendue', 'loose'), _('très tendue', 'tight'), T(0, 'tendue')], [_('légère', 'light'), _('lourde', 'heavy'), T(2, 'lourde')], [_('petit geste', 'small move'), _('grand geste', 'large move'), b(3) + .2]][ph]; [0, 1].forEach(i => { const s = n[2] - .2 + (ph ? 0 : i * .0), a = seg(t, s, s + .35) * (i || ph ? 1 : 1); lab(n[i], x0 + (v ? 1.5 : 1.7), Y[i] + (v ? 1.45 : 1.45), a * (ph === 0 ? 1 - seg(t, tB - .3, tB) : ph === 1 ? 1 - seg(t, tC - .3, tC) : 1), i ? [P.bleu, P.orange, P.gris][ph] : P.gris, v ? .48 : .56); });
      });
    },
    2(t) {
      const { v, al, T, k, b } = ici(2, t), x0 = v ? -4.7 : -8.4, x1 = v ? 4.7 : 8.4, c1 = seg(t, b(2) - .3, b(2) + .2), n = v ? 8 : 12, r = v ? .34 : .40, u = v ? 1.9 : 3.3, l = v ? 2.9 : 4.4, A = v ? .36 : .46, onde = (t0, vv, ll, a) => X => (t < t0 ? 0 : a * On.impulsion(X - (x0 + vv * (t - t0) - ll / 2), ll)), ph3 = t > b(3) - .25, tr = b(1) + .1, tl = ph3 ? b(3) + .35 : b(2) + .5;
      D.groupe(al, () => {
        fond(); if (c1 < .99) D.groupe(1 - c1, () => { const y = 0; On.chaine(onde(tr, u, l, A * 1.15), x0, x1, y, { n, r: r * 1.12, k: 1.6 }); const kr = k(0, 'ressorts', .4, .2) * (1 - seg(t, b(1) - .3, b(1))); if (kr > .01) { lab(_('particule', 'particle'), x0 + (x1 - x0) / (n - 1) * (v ? 2 : 4), y + (v ? 1.5 : 1.6), kr, P.bleu, v ? .54 : .60); lab(_('lien', 'bond'), x0 + (x1 - x0) / (n - 1) * (v ? 4.5 : 6.5), y - (v ? 1.4 : 1.5), kr, P.gris, v ? .54 : .60); } const xm = x0 - .2; if (t > tr - .7) { const d = t < tr ? -1.1 * (1 - seg(t, tr - .5, tr)) : -1.1 * seg(t, tr + .4, tr + 1); On.main(xm - r + d * .9 - .1, y, v ? .95 : 1.1, { al: seg(t, tr - .7, tr - .4) }); } });
        if (c1 > .01) D.groupe(c1, () => {
          const Y = v ? [2.3, -1.9] : [1.75, -2.05], kb = ph3 ? seg(t, b(3) - .25, b(3) + .2) : 1; On.chaine(onde(tl, u, l, A), x0, x1, Y[0], { n, r, k: 1.2 }); D.groupe(kb, () => { const g = ph3 ? onde(tl, u / 2, l / 2, A * .55) : onde(tl, 2 * u, 2 * l, A); if (!ph3) MIliens(g, x0, x1, Y[1], n, r * .85, '#5fb3bd'); On.chaine(g, x0, x1, Y[1], ph3 ? { n, r: r * 1.55, k: 1.2, c: '#a0522d' } : { n, r, k: 3.4 }); });
          const s = ph3 ? T(3, 'lourdes') : T(2, 'raides'), a = seg(t, s - .2, s + .2) * (ph3 ? 1 : 1 - seg(t, b(3) - .5, b(3) - .25)); lab(ph3 ? _('billes lourdes', 'heavy balls') : _('ressorts raides', 'stiff springs'), v ? 0 : x0 + 2.6, Y[1] + (v ? 1.45 : 1.45), a, ph3 ? P.orange : P.sarcelle, v ? .52 : .58);
        });
      });
    },
    3(t) {
      if (!D.v && D.toile.width === 1200 && D.toile.height === 675) return MIimage();
      const { v, al, T, k, b } = ici(3, t), V = v ? [3.95, .85, -2.25] : [2.8, 0, -2.8], w = v ? 10.6 : 19.6, h = v ? 1.9 : 1.95, t0 = b(1) + .05, x0 = -w / 2, vi = v ? [.36, 1.55, 6.4] : [.66, 2.85, 11.4], c2 = seg(t, b(3) - .3, b(3) + .3), c3 = seg(t, b(4) - .3, b(4) + .3), dx = Math.max(0, t - t0), xf = vi.map(u => x0 + u * dx), noms = [_('air', 'air'), _('eau', 'water'), _('acier', 'steel')];
      if (c2 < .99) D.groupe(al * (1 - c2), () => {
        fond(); MIcouloirs(V, w, h, xf.map((x, i) => Math.min(x, w / 2 + 6)), v ? [.75, 1.3, 2.6] : [1.0, 1.9, 4.4]); const on = t > t0 - .3; [T(2, 'air'), T(2, 'eau'), T(1, 'kilometres')].forEach((s, i) => { lab(noms[i], x0 + (v ? 1.1 : 1.35), V[i] + h / 2 + (v ? .02 : .02), k(0, 'son', .5, .1), [P.gris, P.bleu, P.orange][i], v ? .50 : .56); const a = seg(t, s - .2, s + .25); if (a > .01) lab(['≈ ', '≈ ', '≈ '][i].slice(0, i === 2 ? 2 : 0) + q([343, 1480, 5900][i], 0, 'm/s'), w / 2 - (v ? 1.95 : 2.5), V[i], a, P.blanc, v ? .56 : .66); });
        if (on) xf.forEach((x, i) => { if (x > x0 + .1 && x < w / 2) D.ligne([[x, V[i] - h / 2], [x, V[i] + h / 2]], [MIfr, '#0f4d8c', MIor][i], .09, .9); }); else for (const y of V) D.ligne([[x0 - .02, y - h / 2], [x0 - .02, y + h / 2]], MIor, .12, k(0, 'son', .2, .2));
      });
      if (c2 > .01 && c3 < .99) D.groupe(al * c2 * (1 - c3), () => { fond(); const kp = ez(seg(t, T(3, 'raide') - .6, T(3, 'raide') + .5)), X = v ? [-3.5, 0, 3.5] : [-6.2, 0, 6.2], W = v ? 2.4 : 2.9, H = v ? 3.0 : 2.7, y = v ? -2.9 : -2.6; ['air', 'eau', 'acier'].forEach((n, i) => { MIpiston(X[i], y, W, H, kp, n, noms[i]); if (i !== 1 || 1) { const a = k(3, 'comprimer', .5, .1); if (i === 0 && a > .01) Dc.cote(X[0] - W / 2 - .38, y + H * .55 + .26, X[0] - W / 2 - .38, y + H + .26, '', a, { c: MIor, w: .09 }); } }); });
      if (c3 > .01) D.groupe(al * c3, () => {
        const z = 1.95, H = v ? -3.4 : -3.3, r = .20, y = H + 1.02 * z, xg = v ? -2.9 : -7.4, xd = v ? 3.2 : 7.2, B = D.bords, tc = b(4) + .55, ta = T(4, 'tuyau') + .15, tb = T(4, 'lair') + .15, pa = cl((t - tc) / (ta - tc)), pb = cl((t - tc) / (tb - tc)), q_ = t < tc ? ez(seg(t, tc - .22, tc)) : 1 - ez(seg(t, tc + .15, tc + .8));
        Dc.ciel('jour'); Dc.nuage(v ? -2.6 : -5.2, v ? 4.6 : 3.4, 2.1, .9); Dc.collines(H, 1.6); Dc.sol(H, 'herbe'); MItuyau(B.l - .5, B.r + .5, y, r, H); MIfrappe(xg, y + r, z, H, q_); MIchoc(xg + .02, y + r, .9, seg(t, tc, tc + .5)); Dc.perso(xd + .52 * z, H, z, { qui: 2, sens: -1, pose: 'accroupi' });
        if (t > tc && pb < 1) On.arcs(xg, y + r + .3, pb * (xd - xg), { rot: .10, ouv: 34, n: 4, pas: .42, c: MIor }); if (t > tc) { const x = L(xg, xd - .1, pa); D.ligne([[xg, y], [x, y]], '#ffffff', .30, .9); D.ligne([[xg, y], [x, y]], MIbl, .18, 1); if (pa < 1) D.ball(MIbl, x, y, .24, 1); }
        MIchoc(xd - .05, y + r, .8, seg(t, ta, ta + .5), MIbl); MIchoc(xd - .05, y + r, .8, seg(t, tb, tb + .5), MIor); const Y = y + (v ? 2.9 : 2.9), x = v ? 0 : 0; lab('1. ' + _('acier : 0,03 s', 'steel: 0.03 s'), v ? 0 : -3.2, Y + (v ? 1.2 : 0), seg(t, ta - .1, ta + .25), P.bleu, v ? .60 : .64); lab('2. ' + _('air : 0,58 s', 'air: 0.58 s'), v ? 0 : 3.2, Y, seg(t, tb - .1, tb + .25), P.orange, v ? .60 : .64);
      });
    },
    4(t) {
      const { v, al, T, k, b } = ici(4, t), c1 = seg(t, b(1) - .3, b(1) + .3), c2 = seg(t, b(2) - .3, b(2) + .3), c3 = seg(t, b(3) - .4, b(3) + .3), va = x => 331.3 + .606 * x;
      if (c1 < .99) D.groupe(al * (1 - c1), () => { fond(); const s = b(0) + .7, x = keys(t, -30, [[s, b(1) - .5, 30]]), X = v ? -1.0 : -3.6; On.thermometre(X, v ? -1.0 : 0, v ? 7.4 : 6.8, x, { size: v ? .72 : .80 }); const a = seg(t, b(0) + .1, b(0) + .6); Dc.eq([pv('v'), ' ≈ ', pv(q(Math.round(va(x)), 0, 'm/s'))], v ? 0 : 4.2, v ? 4.3 : .2, v ? .92 : 1.0, a); });
      if (c1 > .01 && c2 < .99) D.groupe(al * c1 * (1 - c2), () => { fond(); const s = t - b(1) + 2, w = v ? 9.2 : 8.4, h = v ? 4.2 : 5.6, G = v ? [[0, 3.0], [0, -2.5]] : [[-4.9, .45], [4.9, .45]], kh = seg(t, b(1) - .1, b(1) + .3); MIgaz(...G[0], w, h, 1.1 * s, '#3b86de', 16, .20, .55); MIgaz(...G[1], w, h, 2.3 * s, '#e2562f', 16, .20, 1.15); Dc.mot('−20 °C', G[0][0], G[0][1] - h / 2 - .42, v ? .54 : .62, kh, { c: MIfr }); Dc.mot('30 °C', G[1][0], G[1][1] - h / 2 - .42, v ? .54 : .62, kh, { c: '#c2391d' }); });
      if (c2 > .01 && c3 < .99) D.groupe(al * c2 * (1 - c3), () => {
        fond(); const G = Dc.graphe({ x: v ? .5 : .4, y: v ? .4 : .15, w: v ? 8.4 : 14.5, h: v ? 8.0 : 6.3, xmin: -44, xmax: 46, ymin: 296, ymax: 362, xs: [-40, -20, 0, 20, 40], ys: [300, 310, 320, 330, 340, 350, 360], xt: _('température (°C)', 'temperature (°C)'), yt: _('vitesse du son (m/s)', 'speed of sound (m/s)'), size: v ? .44 : .48 }); G.axes(); const kt = seg(t, b(2) + .2, T(2, 'metres')); G.trace(va, MIbl, L(-40, 40, kt), 1, { w: .13, de: -40 }); const km = k(2, 'metres', .4, .1); G.viser(0, va(0), MIbl, km); G.point(0, va(0), MIbl, km, .19); lab(q(331, 0, 'm/s'), G.X(0) - (v ? 1.35 : 1.7), G.Y(va(0)) + .55, km, P.bleu, v ? .50 : .58);
        const kc = k(2, 'cm', .8, -.1); if (kc > .01) { const a = 20, c = 30; D.ligne([[G.X(a), G.Y(va(a))], [G.X(c), G.Y(va(a))], [G.X(c), G.Y(va(c))]], MIor, .09, kc); Dc.mot(_('+10 °C', '+10 °C'), G.X((a + c) / 2), G.Y(va(a)) - .42, v ? .44 : .52, kc, { c: '#c25000' }); Dc.mot(_('+6 m/s', '+6 m/s'), G.X(c) + .2, G.Y((va(a) + va(c)) / 2), v ? .44 : .52, kc, { c: '#c25000', al: 'left' }); }
      });
      if (c3 > .01) D.groupe(al * c3, () => {
        const H = v ? -1.0 : -1.5, z = v ? 1.15 : 1.45, xc = v ? -3.6 : -7.2, xo = v ? 4.0 : 7.6, tf = T(3, 'canon') + .1, ta = T(4, 'huit') - .5, s = 12.76 * cl((t - tf) / (ta - tf)), kf = seg(t, tf, tf + 2.6), e = seg(t, ta, ta + .9), [ox, oy] = MIbaie(H, { xc, xo, z, k: kf, choc: e, xn: v ? .5 : .6, zn: v ? 3.6 : 5.6 });
        if (t > tf && t < ta) { const d = (t - tf) / (ta - tf) * (xo - xc - 2.6 * z); On.arcs(xc + 1.7 * z, H + .7 * z, d, { rot: .04, ouv: 26, n: 4, pas: .45, c: '#ffffff' }); } const kt = k(3, 'canon', 1.2, -.6), k4 = seg(t, tf - .4, tf - .1); On.thermometre(v ? -4.2 : -9.2, v ? 3.3 : 2.5, v ? 3.4 : 2.9, -39, { min: -45, max: 45, size: v ? .50 : .56, al: seg(t, b(3) + .2, b(3) + .6) });
        Dc.chrono(v ? 1.2 : 4.6, v ? 3.9 : 2.65, v ? 1.05 : .95, s, k4); const kd = seg(t, tf + .5, tf + 1), Y = v ? -2.9 : -2.95; Dc.cote(xc + .4, Y + (v ? 0 : .15), xo, Y + (v ? 0 : .15), q(3930, 0, 'm'), kd * (1 - seg(t, ta, ta + .3)), { c: INK, k: kd, size: v ? .56 : .60 });
        const kv = seg(t, ta + .1, ta + .5); if (kv > .01) { D.carte(0, v ? -3.6 : -3.2, v ? 10.6 : 12.4, v ? 1.9 : 1.7, kv); Dc.eq([pv('v'), ' = ', { f: [pc(MIve)(q(3930, 0, 'm')), pc('#c25000')(q(12.76, 2, 's'))] }, ' = ', pv(q(308, 0, 'm/s'))], 0, v ? -3.6 : -3.2, v ? .64 : .70, kv); }
      });
    },
    5(t) {
      const { v, al, T, k, b } = ici(5, t), c1 = seg(t, b(1) - .3, b(1) + .3), c2 = seg(t, b(2) - .4, b(2) + .3), B = D.bords;
      if (c1 < .99) D.groupe(al * (1 - c1), () => { Dc.ciel('jour'); Dc.nuage(v ? -2.4 : -5.5, v ? 4.4 : 3.4, 2.2, .9); const y = v ? .9 : 1.0, d = v ? 3.6 : 3.4, F = On.vague({ a: v ? .42 : .46, l: v ? 15 : 20, h: d, t: t - SC[5].t0, T: 3.4 }); On.eau(B.l - .5, B.r + .5, y, F, { fond: d }); const X = v ? [-2.6, .4, 3.4] : [-6, -1, 4, 8.4], Z = v ? [0, -.9, -1.8, -2.7, -3.4] : [0, -.85, -1.7, -2.55, -3.2]; On.orbites(F, y, X.flatMap(x => Z.map(z => [x, z])), { r: .15 }); lab(_('fond', 'bottom'), v ? 0 : 0, y - d - (v ? .75 : .6), k(0, 'fond', .3, .2), P.or, v ? .54 : .58); });
      if (c1 > .01 && c2 < .99) D.groupe(al * c1 * (1 - c2), () => {
        fond(); const W = v ? [[0, 3.0, 10.6, 5.0], [0, -2.6, 10.6, 5.0]] : [[-5.15, 0, 9.7, 7.6], [5.15, 0, 9.7, 7.6]], s = t - b(1) + .4, D_ = v ? [2.7, .675] : [4.4, 1.1], l0 = v ? 9.0 : 10.4; W.forEach((w, i) => Dc.vue(...w, 1, (ww, hh) => { Dc.ciel('jour'); const y = v ? .6 : 1.2, l = i ? l0 / 2 : l0, Ti = 2.6, F = On.vague({ a: .30, l, h: D_[i], t: s, T: Ti }); On.eau(-ww / 2 - .3, ww / 2 + .3, y, F, { fond: D_[i], h: 9 }); const vv = l / Ti, xa = v ? -.9 : -2.4; for (let j = -3; j < 4; j++) { const X = l * (mod(s / Ti, 1) + j); if (X > -ww / 2 - .3 && X < ww / 2 + .3) D.ball_([X, y + .30], .19, MIor, 1); } D.ligne([[xa, y + 1.3], [xa + vv, y + 1.3]], MIbl, .16, 1, { fleche: 1, tete: .46 }); Dc.mot('v', xa + vv + .45, y + 1.3, .62, 1, { c: MIbl }); }));
        const kp = k(1, 'profonde', .3, .2); if (!v) W.forEach((w, i) => lab(i ? _('peu profond', 'shallow') : _('profond', 'deep'), w[0], w[1] - w[3] / 2 + .45, kp, P.blanc, .56)); else W.forEach((w, i) => lab(i ? _('peu profond', 'shallow') : _('profond', 'deep'), w[0] - 3.4, w[1] + w[3] / 2 - .5, kp, P.blanc, .48));
      });
      if (c2 > .01) D.groupe(al * c2, () => {
        const y = v ? .2 : .55, xa = v ? -1.7 : -2.0, xm = xa + (v ? 1.5 : 2.4), xb = v ? 4.1 : 8.2, m = 4e4 * (v ? 1.6 : 1), Ts = 2000, x0 = B.l - .6, prof = X => (X < xa ? 4000 : X < xm ? 4000 * (160 / 4000) ** ((X - xa) / (xm - xa)) : X < xb ? L(160, 22, (X - xm) / (xb - xm)) : 22), dep = X => (v ? 4.2 : 3.8) * (prof(X) / 4000) ** .42 * (X > xb - .7 ? L(1, .35, cl((X - xb + .7) / .8)) : 1);
        const ta = T(2, 'avion') - 1.7, s = 390 * (t - ta) + Ts / 4 + 4 * Ts, F0 = On.tsunami({ prof, t: s, a: v ? .17 : .16, x0, x1: xb + .2, m, T: Ts, n: 0 }), yy = X => { const Y = F0.y(Math.min(X, xb + .2)), d = .72 * dep(X); return Y < 0 ? -d * Math.tanh(-Y / d) : Y; }, F = { ...F0, y: yy, P: (X, Z = 0) => [X, Z + yy(X)], pente: X => Math.atan((yy(X + .05) - yy(X - .05)) / .1) };
        Dc.ciel('jour'); Dc.nuage(v ? 2.6 : 6.4, v ? 4.6 : 3.5, 1.8, .85); On.eau(B.l - .5, xb + .9, y, F, { fond: dep });
        D.ligne([[xb - .1, y - .30], [xb + .35, y + .30], [xb + .9, y + .88], [B.r + 1, y + 1.15], [B.r + 1, B.b - 1], [xb - .1, B.b - 1]], '#d9bd84', .06, 1, { ferme: 1, plein: '#d9bd84' }); D.ligne([[xb + .55, y + .56], [xb + .95, y + .92], [B.r + 1, y + 1.18]], '#6fae54', .22, 1); Dc.arbre && Dc.arbre(xb + (v ? 1.1 : 1.6), y + .95, v ? .16 : .20);
        lab(q(700, 0, 'km/h'), v ? -3.6 : -6.4, y - (v ? 2.0 : 1.9), k(2, 'heure', .9, -.3), P.bleu, v ? .54 : .64); const c = x0 + Math.sqrt(9.8 * 4000) * 390 / m * (t - ta); if (t > ta - .5) MIjet(c + .2, v ? 3.2 : 2.75, v ? 2.4 : 3.2, 1); lab(q(36, 0, 'km/h'), v ? 3.4 : 7.0, y - (v ? 2.4 : 2.2), k(3, 'cote', .2, .4), P.orange, v ? .54 : .64);
      });
    },
    6(t) {
      const { v, al, T, k, b } = ici(6, t), ys = v ? 1.9 : .45, yt = v ? 5.9 : 4.4, yb = v ? -6.1 : -4.5, la = v ? 1.1 : .95, lw = la * 1480 / 343, x = v ? -2.6 : -4.6, w = v ? 3.9 : 6.2, f = .5, t0 = T(0, 'la') - .5, B = D.bords, xr = v ? 2.6 : 4.6, yh = v ? 4.75 : 3.2, d0 = (yh - ys) / la, f0 = f * (T(3, 'lambda') - .5 - t0) - d0, tz = t0 + (Math.ceil(f0 - .05) + .05 + d0) / f, q_ = f * Math.max(0, Math.min(t, tz) - t0);
      D.groupe(al, () => {
        D.plaque(0, (ys + yt) / 2 + 3, 60, yt - ys + 6, '#eaf3fd', 1, 0); D.plaque(0, ys - 6, 60, 12, '#8ccbf0', 1, 0); MIcolonne(x, w, ys, yh, yb, la, lw, q_, { na: v ? 100 : 130, nw: v ? 420 : 460 }); D.ligne([[B.l - 1, ys], [B.r + 1, ys]], '#2b8fd6', .10, 1); MIbord(B.l - 1, v ? B.l + .55 : -9.1, ys + .55, B.b - .5); MIbord(v ? B.r - .35 : 9.9, B.r + 1, ys + .55, B.b - .5); On.hautparleur(x, yh + .02, w * .62, .06 * Math.sin(P2 * q_), { rot: -Math.PI / 2, boite: 1, fils: 0 });
        const n = Math.max(0, Math.floor(q_ - (yh - ys) / la) + 1), kf = k(1, 'arrive', .9, -.4), kq = k(2, 'quatre', .8, -.1), kl = seg(t, tz, tz + .4), km = k(3, 'metres', .7, 0), c = 1 - seg(t, b(2) - .3, b(2)); lab(_('air', 'air'), xr - (v ? 1.5 : 3.4), yt - (v ? .75 : .85), seg(t, b(0), b(0) + .4), P.gris, v ? .50 : .56); lab(_('eau', 'water'), xr - (v ? 1.3 : 3.2), ys - (v ? .75 : .7), k(0, 'eau', .3, .2), P.blanc, v ? .50 : .56);
        if (kf * c > .01) { Dc.mot(_('arrivées : ', 'arrived: ') + n, xr, ys + (v ? 1.25 : 1.2), v ? .56 : .66, kf * c); Dc.mot(_('reparties : ', 'sent on: ') + n, xr, ys - (v ? 2.1 : 1.9), v ? .56 : .66, kf * c); } const kg = k(1, 'frequence', .3, .2) * c; if (kg > .01) lab(_('même fréquence f', 'same frequency f'), xr, v ? -2.2 : -2.6, kg, P.rose, v ? .50 : .60);
        if (kq > .01) { const A = v ? .86 : .70, d = A * 1480 / 343, ax = xr - (v ? 1.7 : 3.4), ya = ys + (v ? 2.5 : 2.4), ye = ys - (v ? 1.5 : 1.2); D.ligne([[ax, ya], [ax, ya - A]], MIbl, .17, kq, { fleche: 1, tete: .46 }); D.ligne([[ax, ye], [ax, ye - d * kq]], MIbl, .17, kq, { fleche: 1, tete: .46 }); Dc.mot(q(343, 0, 'm/s'), ax + .5, ya - .38, v ? .56 : .66, kq, { c: MIbl, al: 'left' }); Dc.mot(q(1480, 0, 'm/s'), ax + .5, ye - .7, v ? .56 : .66, kq, { c: MIbl, al: 'left' }); }
        if (kl > .01) { const xm = x + w / 2 - .55, u = mod(q_, 1), y1 = yh - la * (u + (u * la > .4 ? 0 : 1)), nw = q_ - (yh - ys) / la, uw = mod(nw, 1), Y1 = ys - uw * lw; if (y1 - la > ys) { D.plaque(xm, y1 - la / 2, .5, la, '#ffffff', kl * .7, .1); Dc.cote(xm, y1, xm, y1 - la, '', kl, { c: On.C.l, w: .10 }); } if (Y1 - lw > yb - 3) { D.plaque(xm, Math.max(Y1 - lw / 2, yb), .5, lw, '#ffffff', kl * .45, .1); Dc.cote(xm, Y1, xm, Y1 - lw, '', kl, { c: On.C.l, w: .10 }); } const ax = xr - (v ? 1.7 : 3.4) + .5; Dc.mot('λ = ' + q(.78, 2, 'm'), ax, ys + (v ? .95 : .95), v ? .58 : .70, km, { c: On.C.l, al: 'left' }); Dc.mot('λ = ' + q(3.36, 2, 'm'), ax, ys - (v ? 3.5 : 3.1), v ? .58 : .70, km, { c: On.C.l, al: 'left' }); }
      });
    },
    bilan(t) {
      const v = D.v, al = scn(t, SC.bilan.t0), K = (i, m, d = .3, e = .3) => seg(t, at('bilan', i, m) - d, at('bilan', i, m) + e), b1 = SC.bilan.beats[1].t0, c = seg(t, b1 - .3, b1 + .3), x0 = v ? -4.6 : -8.4, x1 = v ? 4.6 : 8.4, n = v ? 8 : 12, r = v ? .32 : .38, s = mod(t - SC.bilan.t0, v ? 4.6 : 4.8), P1 = (vv, l, A) => X => A * On.impulsion(X - (x0 + vv * (s - .2) - l / 2), l);
      if (c < .99) D.groupe(al * (1 - c), () => { fond(); const Y = v ? [2.2, -1.9] : [1.7, -2.0]; On.chaine(P1(v ? 4.6 : 8.0, v ? 5 : 7, v ? .34 : .44), x0, x1, Y[0], { n, r: r * .85, k: 3.2 }); On.chaine(P1(v ? 1.5 : 2.6, v ? 1.6 : 2.6, v ? .20 : .26), x0, x1, Y[1], { n, r: r * 1.5, k: 1, c: '#a0522d' }); lab(_('raide et léger : rapide', 'stiff and light: fast'), 0, Y[0] + (v ? 1.35 : 1.45), K(0, 'raide'), P.sarcelle, v ? .50 : .58); lab(_('mou et lourd : lent', 'soft and heavy: slow'), 0, Y[1] + (v ? 1.35 : 1.45), K(0, 'lourd'), P.orange, v ? .50 : .58); });
      if (c > .01) D.groupe(al * c, () => {
        fond(); const B = D.bords, y = v ? .8 : .7, l1 = v ? 1.25 : 2.4, l2 = v ? 3.0 : 5.8, f = .55, A = v ? .75 : .85, g = x => A * Math.sin(P2 * (f * t - (x < 0 ? x / l1 : x / l2))); D.plaque((B.l - 1) / 2, y, -(B.l - 1), v ? 3.4 : 3.6, '#e6eefa', 1, 0); D.plaque((B.r + 1) / 2, y, B.r + 1, v ? 3.4 : 3.6, '#a9d6f3', 1, 0); D.ligne([[0, y - (v ? 1.7 : 1.8)], [0, y + (v ? 1.7 : 1.8)]], '#6b7690', .06, 1, { tirets: 1 }); D.ligne(Array.from({ length: 260 }, (_, i) => { const x = L(B.l - .3, B.r + .3, i / 259); return [x, y + g(x)]; }), On.C.l, .15, 1);
        const X1 = mod(f * t - .25, 1) * l1, a = -l1 * Math.ceil((X1 + .4) / l1) + X1 - l1, X2 = mod(f * t - .25, 1) * l2, kl = K(1, 'lambda'); On.entre([a, y + A], [a + l1, y + A], y + (v ? 1.25 : 1.35), 'λ', { al: kl, size: v ? .60 : .68 }); if (X2 + l2 < B.r + (v ? .2 : .8)) On.entre([X2, y + A], [X2 + l2, y + A], y + (v ? 1.25 : 1.35), 'λ', { al: kl, size: v ? .60 : .68 });
        for (const [X, s_] of [[v ? -2.7 : -4.8, 0], [v ? 2.7 : 4.8, 1]]) lab(s_ ? _('même f', 'same f') : _('fréquence f', 'frequency f'), X, y - (v ? 2.6 : 2.7), K(1, 'frequence'), P.rose, v ? .54 : .62);
      });
    }
  };
}
