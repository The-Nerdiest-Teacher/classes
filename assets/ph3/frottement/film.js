/* Friction. A 40 kg crate on a wooden floor: normal force 392 N, static limit 196 N (0.50), kinetic friction 118 N (0.30).
   The pull is pink, friction brown, the normal force teal, what is left red: the same in the scenes, in the bars and on the graphs. */
const FRN = 392, FRlim = 196, FRkin = 117.6, FRca = '#c9187a', FRcf = '#a0522d', FRcn = '#0a7d8c', FRcr = '#d8322a', FRco = '#c25000', FRgris = '#5b6784';
const FRq = (v, d = 0) => Dc.q(v, d, 'N');
/* metres travelled at the time t by something that moves at v from a to b, with a soft start and a soft end */
const FRtrajet = (t, a, b, v, r = .35) => { const q = cl(t - a, 0, b - a), e = b - a - r; return v * ((q < r ? q * q / (2 * r) : q - r / 2) - (q > e ? (q - e) ** 2 / (2 * r) : 0)); };

/* a storage room: wall, windows, wooden floor. y = the floor, z = units for one metre, d = metres travelled by the camera */
function FRsalle(y, z, d = 0, al = 1, o = {}) {
  if (al < .01) return; D.groupe(al, () => {
    const b = D.bords, l = b.l - .4, r = b.r + .4, h = b.h + .4, g = D.g, q = g.createLinearGradient(0, D.Y(h), 0, D.Y(y)), m = (l + r) / 2, W = r - l; q.addColorStop(0, '#f2f4f1'); q.addColorStop(1, '#dde5e3'); g.fillStyle = q; g.fillRect(D.X(l), D.Y(h), W * D.u, (h - y) * D.u);
    const pas = 3.4 * z, n0 = Math.floor((l + d * z) / pas) - 1, n1 = Math.ceil((r + d * z) / pas) + 1;
    for (let n = n0; n <= n1; n++) {
      const X = n * pas - d * z; D.plaque(X, (y + h) / 2, .16 * z, h - y, '#c9d5d4', 1, 0); D.plaque(X - .045 * z, (y + h) / 2, .04 * z, h - y, '#dbe4e3', 1, 0); if (o.nu) continue;
      const a = X + pas / 2, c = y + 2.02 * z, w = 1.62 * z, e = 1.12 * z; D.plaque(a, c, w + .14 * z, e + .14 * z, '#ffffff', 1, .03); D.plaque(a, c, w, e, '#cfe5f8', 1, 0); D.coupe(() => { D.g.beginPath(); D.g.rect(D.X(a - w / 2), D.Y(c + e / 2), w * D.u, e * D.u); }, () => { D.plaque(a - .1 * z, c - .62 * z, 1.3 * z, .5 * z, '#a9cfa0', 1, .25 * z); D.plaque(a + .6 * z, c - .60 * z, 1.1 * z, .62 * z, '#97c190', 1, .3 * z); D.plaque(a + .2 * z, c + .22 * z, .62 * z, .15 * z, '#f6fafe', 1, .08 * z); });
      D.plaque(a, c, .06 * z, e, '#ffffff', 1, 0); D.plaque(a, c + .1 * z, w, .05 * z, '#ffffff', 1, 0); D.plaque(a, c - e / 2 - .10 * z, w + .3 * z, .07 * z, '#bccbc9', 1, .02);
    }
    D.plaque(m, y + .40 * z, W, .80 * z, '#c4d3d1', 1, 0); D.plaque(m, y + .81 * z, W, .05 * z, '#aebfbd', 1, 0); for (let n = Math.floor((l + d * z) / (.42 * z)) - 1; n <= (r + d * z) / (.42 * z) + 1; n++) D.ligne([[n * .42 * z - d * z, y], [n * .42 * z - d * z, y + .78 * z]], '#b5c6c4', .035, 1); D.plaque(m, y + .05 * z, W, .10 * z, '#9fb2b0', 1, 0);
    Dc.sol(y, o.sol || 'bois', 1, { dx: d, z });
  });
}
/* a foot during a step: u = phase, gives [metres in front of the hips, metres above the ground]. One cycle = 1.27 m: the foot on the ground does not slip */
const FRpied = u => { u = mod(u, 1); if (u < .55) return [L(.32, -.38, u / .55), 0]; const v = (u - .55) / .45; return [L(-.38, .32, ez(v)), .13 * Math.sin(v * Math.PI)]; };
/* someone who pulls to the right, hands behind. X = the hands, k = 0 to 1: how hard, d = metres walked since the crate left */
function FRtireur(X, y, z, k, d = 0, al = 1, o = {}) {
  const u = d > 0 ? d / 1.27 : 0, A = FRpied(u), B = FRpied(u + .5), q = d > 0 ? 1 : ez(cl(k)); return Dc.perso(X + .15 * z, y, z, { qui: 4, al, manches: 1, coude: 1, hanche: [0, .90 - .07 * q], pieds: [[L(.08, A[0], q), A[1]], [L(-.08, B[0], q), B[1]]], pose: { t: L(1, 27, k), te: L(0, -15, k) }, mains: [[-.15, .80], [-.13, .78]], ...o });
}
/* someone who pushes the face X of a crate to the right; k and d as above */
function FRpousseur(X, y, z, k, d = 0, al = 1, o = {}) {
  const h = L(.66, .74, k), A = d > 0 ? FRpied(d / 1.27 + .141) : [h - .60, 0], B = d > 0 ? FRpied(d / 1.27 + .641) : [h - 1.10, 0]; return Dc.perso(X - h * z, y, z, { qui: 1, al, manches: 1, hanche: [0, L(.80, .76, k)], pieds: [A, B], pose: { t: L(20, 37, k), te: L(-10, -24, k) }, mains: [[h - .03, 1.04], [h - .03, .95]], ...o });
}
/* the crate, a rope, the spring scale and the person who pulls. c = middle of the crate, F = the pull (N), d = metres travelled; o.lu = what the screen shows (nothing: no screen). Gives the places where the arrows start */
function FRtire(c, y, z, F, d = 0, al = 1, o = {}) {
  const w = 1.0 * z, h = .98 * z, H = y + .80 * z, xd = c + w / 2, m = xd + 1.56 * z, Q = { xg: c - w / 2, xd, c, y, H, m, z, haut: y + h, w }; if (al < .01) return Q;
  D.ligne([[xd, H], [xd + .07 * z, H]], '#59607a', .07 * z, al); D.ring(xd + .10 * z, H, .045 * z, al, '#59607a', .025 * z); Dc.corde([[xd + .13 * z, H], [xd + .46 * z, H]], al, { w: .05 * z }); Dc.dynamometre([m + .02 * z, H], [xd + .46 * z, H], F, 250, { al, w: .21 * z, txt: o.lu || 0, dy: .37 * z, size: o.sl || .22 * z });
  const P = FRtireur(m, y, z, cl(F / 196), d, al, o.look); Dc.ombre(c, y, w * 1.08, al); Dc.caisse(c, y, w, h, { txt: o.txt ?? '40 kg', size: .27 * z, al }); return { ...Q, P };
}
/* the pull and the friction on the crate, 196 N = 1.2 m long. o.la, o.lf = what is written, o.ka, o.kf = opacity */
function FRfleches(Q, F, f, al = 1, o = {}) {
  const e = 1.2 * Q.z / 196, s = o.s || .5, ka = al * (o.ka ?? 1), kf = al * (o.kf ?? 1);
  if (F > 3) Dc.vec(Q.xd + .04, Q.y + .47 * Q.z, F * e, 0, FRca, { al: ka, w: .17 }); if (f > 3) Dc.vec(Q.xg - .04, Q.y + .11 * Q.z, -f * e, 0, FRcf, { al: kf, w: .17 });
  if (o.la) Dc.mot(o.la, Q.xd + .14, Q.y + .185 * Q.z, s, ka, { c: FRca, al: 'left', w: 760 }); if (o.lf) Dc.mot(o.lf, Q.xg - .12, Q.y + .11 * Q.z + .66, s, kf, { c: FRcf, al: 'right', w: 760 });
}
/* a force as a bar that starts on the line x; e = units for one newton, h = its height. The value is written inside when there is room */
function FRbarre(x, y, e, h, N, c, nom, val, al, s) {
  if (al < .01) return; const w = N * e; if (w > .03) D.plaque(x + w / 2, y, w, h, c, al, .05); D.ligne([[x, y - h * .66], [x, y + h * .66]], INK, .07, al); if (nom) D.big(nom, x, y + h * .5 + s * .80, s, al, { al: 'left', c, w: 720 });
  if (val) { const q = s * 1.12, W = val.length * q * .56; if (w > W + .4) D.big(val, x + w - .18, y, q, al, { al: 'right', c: '#ffffff', w: 780, note: false }); else D.big(val, x + w + .2, y, q, al, { al: 'left', c, w: 780 }); }
}
/* the top of the name written above the bar number i */
const FRnom = (Z, i) => Z.Y[i] + Z.h * .5 + Z.s * 1.72, FRtirets = (x, a, b, c, al) => { if (a > b) D.ligne([[x, a], [x, b]], c, .075, al, { tirets: 1 }); };
/* where things are: W = window of the scene, c, y, z = the crate in it, x, e, h, s, Y = the bars beside it */
const FRL = v => v ? { W: [0, 2.72, 11.0, 5.9], z: 1.8, c: -1.75, y: -2.15, x: -5.2, e: .0255, h: .62, s: .44, Y: [-1.72, -3.32, -4.92] } : { W: [-5.05, 0, 10.7, 8.3], z: 2.0, c: -1.45, y: -2.95, x: 1.15, e: .0218, h: .85, s: .50, Y: [2.35, -.15, -2.65] };
/* the window of the scene: k = 0 fills the picture, k = 1 is its place beside the bars */
const FRfen = (W, k, al, f) => { const b = D.bords, q = ez(cl(k)), A = [(b.l + b.r) / 2, (b.h + b.b) / 2, b.r - b.l + .6, b.h - b.b + .6], [x, y, w, h] = A.map((a, i) => L(a, W[i], q)); Dc.vue(x, y, w, h, al, f, { r: .3 * q, fond: '#e4eae8' }); };
/* friction against the pull: up to the limit, then the plateau */
const FRgraphe = (x, y, w, h, s, xt, yt, o = {}) => Dc.graphe({ x, y, w, h, xmax: 260, ymax: 235, xs: [0, 50, 100, 150, 200, 250], ys: [0, 50, 100, 150, 200], xt, yt, size: s, ...o });
const FRcourbe = [[0, 0], [196, 196], [198, 117.6], [420, 117.6]];

/* close-ups. A locked tire that slides to the right over concrete; w, h = the window, q = seconds */
function FRpneu(w, h, q) {
  const y = -h * .27, r = h * .60, x = w * .10, d = q * 3.2; Dc.ciel('jour', 1, { y }); D.plaque(0, y + h * .10, w + 1, h * .20, '#a9c99a', 1, 0); D.plaque(0, (y - h / 2) / 2 - .02, w + 1, y + h / 2 + .06, '#c3c5ca', 1, 0); D.ligne([[-w / 2 - 1, y], [w / 2 + 1, y]], '#a6a9b1', .07, 1);
  for (let i = 0; i < 34; i++) { const X = mod(hasard(i) * (w + 2) - d, w + 2) - w / 2 - 1, Y = y - .14 - hasard(i + 40) * (h / 2 + y); D.ball_([X, Y], .03 + .035 * hasard(i + 80), i % 3 ? '#aeb1b9' : '#dcdde1', 1); }
  D.plaque((x - w) / 2, y - .10, x + w, .20, '#3b3a40', .85, .02); for (let i = 0; i < 7; i++) { const u = mod(q * .8 + i / 7, 1); D.ball_([x - .15 - u * w * .5, y + .12 + u * (.5 + hasard(i) * h * .22)], (.10 + .34 * u) * h * .30, '#f3f4f7', .75 * (1 - u)); }
  Dc.plume(x, y, 1, {}, g => Dc.roue_(g, 0, r, .4));
}
/* a crate that slides on a wooden floor */
function FRboisbois(w, h, q) { const y = -h * .27, z = h * .52, d = q * .9; FRsalle(y, z, d, 1, { nu: 1 }); Dc.ombre(0, y, 1.5 * z, 1); Dc.caisse(0, y, 1.45 * z, 1.12 * z, {}); }
/* a skate that glides. One unit of the pen = the length of the blade */
function FRpatin(x, y, z, al = 1, rot = 0) {
  Dc.plume(x, y, z, { al, rot }, (g, p) => {
    p('M-.36 1.06 L-.36 2.2 H.14 L.03 1.06 Z', ['#2b4a9b', '#3c60bd', 2.2, 1.06]); p('M-.40 1.04 H.06 V1.16 H-.40 Z', '#ffffff');
    p('M-.47 .02 C-.52 .03 -.55 .08 -.54 .13 H.50 C.57 .12 .61 .08 .62 .045 C.56 .012 .50 0 .42 0 H-.38 C-.42 0 -.45 .005 -.47 .02 Z', ['#f4f7fb', '#9aa6ba', .13, 0], '#7f8aa0', .008);
    p('M-.50 .11 H.50 C.52 .15 .50 .17 .47 .17 L.42 .31 H.13 L.08 .17 H-.10 L-.15 .31 H-.44 L-.48 .17 C-.51 .16 -.52 .13 -.50 .11 Z', ['#ffffff', '#d5dbe6', .31, .11], '#aeb7c7', .008);
    p('M-.46 .30 H.42 C.52 .30 .57 .36 .55 .43 C.52 .52 .40 .55 .28 .58 C.16 .62 .10 .70 .07 .82 L.04 1.04 C.02 1.11 -.08 1.13 -.16 1.12 L-.36 1.09 C-.42 1.07 -.44 1.03 -.43 .97 L-.42 .72 C-.47 .60 -.50 .44 -.46 .30 Z', ['#343b52', '#1c2133', 1.12, .3]);
    p('M.28 .58 C.40 .55 .52 .52 .55 .43 C.57 .36 .52 .30 .42 .30 H.25 C.22 .40 .24 .50 .28 .58 Z', '#59627d'); p('M-.44 .46 C-.36 .52 -.24 .50 -.20 .40 L-.16 .30 H-.46 C-.475 .36 -.46 .42 -.44 .46 Z', '#59627d'); for (let i = 0; i < 5; i++) p(`M${.18 - i * .032} ${.57 + i * .09} L${.02 - i * .025} ${.53 + i * .09}`, null, '#f4f6fa', .026);
  });
}
function FRglace(w, h, q) {
  const y = -h * .30, d = q * 1.1; D.plaque(0, 0, w + 1, h + 1, '#e4eef8', 1, 0); D.plaque(0, y + h * .30, w + 1, h * .16, '#ffffff', 1, 0); D.plaque(0, y + h * .20, w + 1, h * .06, '#f0b929', 1, 0); D.plaque(0, y + h * .39, w + 1, h * .035, '#2b5fc4', 1, 0); D.plaque(0, (y + h * .17 - h / 2) / 2, w + 1, h / 2 + y + h * .17, '#d3e8f8', 1, 0); D.plaque(0, (y - h / 2) / 2 - .02, w + 1, h / 2 + y, '#c2def3', 1, 0);
  for (let i = 0; i < 16; i++) { const X = mod(hasard(i + 7) * (w + 4) - d * (1 + i % 3 * .1), w + 4) - w / 2 - 2, Y = y + h * .12 - hasard(i + 50) * (h * .60 + y + .2), l = .6 + 1.2 * hasard(i + 90); D.ligne([[X, Y], [X + l, Y + .05 * l]], '#ffffff', .045, .95); }
  D.ligne([[-w / 2 - .2, y], [-.2, y]], '#ffffff', .06, 1); D.plaque(.05, y - .06, h * .62, .09, 'rgba(70,110,160,.25)', 1, .04); FRpatin(0, y, h * .56);
}

/* a brick of 20 x 10 x 5 cm seen from the side and a little from above; s = units for one cm, a = how much it is turned on its long axis (0 = flat, pi/2 = on its narrow side). (x, y) = the front edge on the table, in the middle. Gives the place of its hook */
const FRdep = [.46, .34];
function FRbrique(x, y, s, a, al = 1, o = {}) {      // o.dessus = 1: it lies on another brick, without shadow or hook
  const lo = o.l || 20, W = o.W || 10, H = o.H || 5, c = Math.cos(a), n = Math.sin(a), R = ([u, v]) => [u * c - v * n + H * n, u * n + v * c], P = (X, [u, v]) => [x + (X + u * FRdep[0]) * s, y + (v + u * FRdep[1]) * s], K = [[0, 0], [W, 0], [W, H], [0, H]].map(R), face = (A, col) => D.ligne(A, sombre(col, .22), .035, al, { ferme: true, plein: col }), l = lo / 2, hook = P(l, R([W / 2, H / 2])); if (al < .01) return hook;
  const sol = K.map(q => q[0]), g = Math.min(...sol), d = Math.max(...sol); if (!o.dessus) D.ligne([[-l, g], [l + 2.2, g], [l + 2.2, d], [-l, d]].map(([X, u]) => P(X, [u, 0])), 'rgba(70,45,20,.20)', .01, al, { ferme: true, plein: 'rgba(70,45,20,.20)' });
  [[0, 1, 0, -1], [1, 2, 1, 0], [2, 3, 0, 1], [3, 0, -1, 0]].forEach(([i, j, nu, nv]) => { const u = nu * c - nv * n, v = nu * n + nv * c; if (-u + FRdep[1] * v > .001) face([P(-l, K[i]), P(l, K[i]), P(l, K[j]), P(-l, K[j])], v > 0 ? clair('#c8623f', .26 * v) : '#c8623f'); }); face(K.map(q => P(l, q)), '#a34d2e');
  if (!o.dessus) D.ring(hook[0] + .06, hook[1], .07, al, '#4b5165', .05); return [hook[0] + .13, hook[1]];
}
/* the table under the brick: yb = its far edge, d = units travelled */
function FRtable(yb, d, o = {}) {
  const [c0, c1, c2, c3] = o.c || ['#e6bf8b', '#c89a5e', '#d2a56a', '#d7ad74'];
  const b = D.bords, l = b.l - .5, r = b.r + .5, W = r - l, h = b.b - .5; if (!o.seul) { D.plaque((l + r) / 2, (yb + b.h) / 2 + .3, W, b.h - yb + .8, '#e6ecea', 1, 0); D.plaque((l + r) / 2, yb + .22, W, .44, '#d3dddb', 1, 0); }
  D.plaque((l + r) / 2, (yb + h) / 2, W, yb - h, c0, 1, 0); D.ligne([[l, yb], [r, yb]], c1, .08, 1); let y = yb, e = .34; for (let i = 0; y > h && i < 12; i++) { D.ligne([[l, y], [r, y]], c2, .035, 1); for (let j = 0; j < 7; j++) { const X = l + mod(hasard(i * 9 + j) * (W + 6) - d, W + 6) - 3, Y = y - e * (.25 + .5 * hasard(i * 7 + j + 50)); D.ligne([[X, Y], [X + .8 + 1.6 * hasard(i + j * 5), Y]], c3, .045, 1); } D.ligne([[l + mod(i * 5.3 - d, W + 8) - 4, y], [l + mod(i * 5.3 - d, W + 8) - 4, y - e]], c1, .05, 1); y -= e; e *= 1.18; }
}
/* the brick, its string and the spring scale. X, y = the brick, lu = what the screen shows */
function FRtirebrique(X, y, s, a, lu, d, al = 1, o = {}) { FRtable(o.yb ?? y + 5.2 * s, d, o); const H = FRbrique(X, y, s, a, al), x1 = H[0] + .8, x2 = x1 + (o.ld || 2.7); Dc.corde([H, [x1, H[1]]], al, { w: .08 }); Dc.corde([[x2, H[1]], [x2 + 4, H[1]]], al, { w: .08 }); Dc.dynamometre([x2, H[1]], [x1, H[1]], 5.9, 10, { al, w: .44, txt: lu, dy: .82, size: o.sl || .46 }); return H; }

/* two rough surfaces: bumps that face each other on the same uneven line (FRg); the upper one goes down until its bumps are flattened by p */
const FRw = x => x + .12 * Math.sin(1.9 * x + .7) + .05 * Math.sin(4.3 * x), FRg = x => .15 * Math.sin(1.35 * x + .5) + .09 * Math.sin(2.9 * x + 1.1), FRbas = x => { const w = FRw(x); return FRg(x) + .27 * Math.cos(6.2832 * w) + .08 * Math.cos(12.566 * w + 1.1) + .05 * Math.sin(8.3 * x + 1); }, FRhaut = x => { const w = FRw(x) - .11; return FRg(x) - .25 * Math.cos(6.2832 * w) - .07 * Math.cos(12.566 * w - .7) + .05 * Math.sin(5.9 * x + .3); };
/* where they touch between a and b, when the upper one has moved by d: { Y: its height, C: [[from, to], ...], tot } */
function FRcontact(a, b, d, p) { const n = 480, G = []; let m = 9; for (let i = 0; i <= n; i++) { const x = L(a, b, i / n), g = FRhaut(x - d) - FRbas(x); G.push([x, g]); m = Math.min(m, g); } const Y = -m - p, C = []; let o = null; for (const [x, g] of G) { if (g + Y <= 0) { if (o == null) o = x; } else if (o != null) { C.push([o, x]); o = null; } } if (o != null) C.push([o, b]); return { Y, C, tot: C.reduce((s, [q, r]) => s + r - q, 0) }; }
/* the flattening that gives the total length tot of contact */
const FRpresse = (a, b, d, tot) => { let p = 0, q = 1.4; for (let i = 0; i < 18; i++) { const m = (p + q) / 2; FRcontact(a, b, d, m).tot < tot ? p = m : q = m; } return (p + q) / 2; };
function FRrugueux(a, b, y, s, d, p, h, bas, k = 1, o = {}) {
  const c = FRcontact(a, b, d, p), n = 160, X = i => L(a, b, i / n), H = [], B = [], x0 = o.b0 ?? a, x1 = o.b1 ?? b; for (let i = 0; i <= n; i++) H.push([X(i) * s, y + (FRhaut(X(i) - d) + c.Y) * s]); for (let i = 0; i <= n; i++) { const x = L(x0, x1, i / n); B.push([x * s, y + FRbas(x) * s]); }
  D.ligne([...H, [b * s, h], [a * s, h]], '#a34d2e', .05, 1, { ferme: true, plein: '#cf6d49' }); D.ligne([...B, [x1 * s, bas], [x0 * s, bas]], '#a97a42', .05, 1, { ferme: true, plein: '#e0b478' }); if (k > 0) for (const [q, r] of c.C) { const P = []; for (let i = 0; i <= 10; i++) { const x = L(q, r, i / 10); P.push([x * s, y + FRbas(x) * s]); } D.ligne(P, '#ffc400', .17, k); } return c;
}

/* a wheel on the road, seen from close: a = how far it has rolled (units), sol = 0 road, 1 ice */
function FRroue(w, h, r, d, a, k, x = 0, y = -h * .24) { Dc.ciel('jour', 1, { y }); D.plaque(0, y + .55, w + 1, 1.1, k > .5 ? '#eef4fa' : '#b6cfa4', 1, 0); D.plaque(0, (y - h / 2) / 2 - .1, w + 1, h / 2 + y + .2, '#7d818c', 1, 0); if (k > 0) D.plaque(0, (y - h / 2) / 2 - .1, w + 1, h / 2 + y + .2, '#c9e2f5', k, 0); for (let i = 0; i < 22; i++) { const X = mod(hasard(i) * (w + 3) - d, w + 3) - w / 2 - 1.5, Y = y - .22 - hasard(i + 30) * (h / 2 + y - .1); D.ball_([X, Y], .05, '#9a9eab', 1 - k); if (i % 2) D.ligne([[X, Y], [X + .9, Y + .05]], '#ffffff', .05, k); } D.ligne([[-w / 2 - 1, y], [w / 2 + 1, y]], k > .5 ? '#ffffff' : '#5f636e', .08, 1); Dc.plume(x, y, 1, {}, g => Dc.roue_(g, 0, r, a)); return y; }

/* the picture of the list */
function FRimage() { const z = 3.1; FRsalle(-4.0, z, .55); const Q = FRtire(-1.9, -4.0, z, 150, 0, 1, { lu: '150 N', sl: .78 }); const e = 1.2 * z / 196; Dc.vec(Q.xd + .06, Q.y + .44 * z, 196 * e * .85, 0, FRca, { w: .34 }); Dc.vec(Q.xg - .06, Q.y + .16 * z, -196 * e * .85, 0, FRcf, { w: .34 }); }

function creerFilm({ at, SC, _, LG }) {
  const { vu, scn, lab, C, P } = Dc;
  const ici = (i, t) => { const s = SC[i].t0; return { v: D.v, s, al: scn(t, s), T: (j, m, p = 0) => at(i, j, m) + p, k: (j, m, d = .3, e = .2) => seg(t, at(i, j, m) - d, at(i, j, m) + e), b: j => SC[i].beats[j].t0 }; };
  const Fa = v => `F~a~ = ${FRq(v)}`, Ff = v => `F~f~ = ${FRq(v)}`, tra = () => _('traction', 'pull'), fro = () => _('frottement', 'friction'), stat = () => _('frottement statique', 'static friction'), cin = () => _('frottement cinétique', 'kinetic friction'), nor = () => _('force normale', 'normal force');
  const eti = (s, x, y, al, bg, size) => lab(s, x, y, al, bg, size);
  /* a second picture that comes over the first one */
  const film = {
    /* someone pushes a heavy crate */
    0(t) {
      const { v, s, T, k, b } = ici(0, t), z = v ? 2.05 : 2.35, y = v ? -2.7 : -3.0, p = T(0, 'part') - .12, a = Math.max(0, t - p), v0 = 1.05, d = a < .55 ? .5 * v0 / .55 * a * a : v0 * (a - .275), F = keys(t, .28, [[T(0, 'pousses') - .4, T(0, 'pousses') + .5, .5], [T(0, 'fort') - .4, T(0, 'fort') + .3, 1], [T(1, 'effort') - .7, T(1, 'effort') + .1, .6]]);
      const cam = Math.max(0, d - .5), x = (v ? -.55 : -.35) + (d - cam) * z, w = 1.28 * z, h = 1.12 * z, X = x - w / 2, m = -cam * z + (v ? -.55 : -.35);
      FRsalle(y, z, cam); D.ligne([[m + w / 2 + .02, y - .02], [m + w / 2 - .22, y - .42]], '#ffffff', .09, .95); D.ligne([[m - w / 2 + .02, y - .02], [m - w / 2 - .22, y - .42]], '#ffffff', .09, .95);
      Dc.ombre(x, y, w * 1.1, 1); Dc.caisse(x, y, w, h, {}); for (let i = 0; i < 5; i++) { const u = cl((a - i * .06) / .9); if (a > 0 && u < 1) D.ball_([m - w / 2 - .5 + hasard(i + 3) * .9 + u * (hasard(i) - .3), y + .08 + u * (.2 + .4 * hasard(i + 9))], .06 + .28 * u, '#efe6d6', .6 * Math.min(1, u * 5) * (1 - u)); }
      FRpousseur(X, y, z, F, d); Dc.vec(X + .10, y + 1.0 * z, F * 1.02 * z, 0, FRca, { al: k(0, 'pousses', .4, .3), w: .24 });
      const im = k(0, 'rien', .3, .2) * (1 - seg(t, T(0, 'fort') - .2, T(0, 'fort') + .3)); Dc.mot(_('immobile', 'at rest'), x, y + h + .62, .62, im, { c: FRgris, w: 700 });
      const q = k(1, 'pourquoi', .3, .3); if (q > 0) { D.plaque(x, y + .02, w * 1.06, .26, 'rgba(255,196,0,.75)', q, .12); Dc.mot('?', x, y + h + 1.05, 1.5 + .1 * Math.sin(t * 3), q, { c: '#b07a00', w: 800 }); }
    },
    /* at rest, friction is equal to the pull */
    1(t) {
      if (!D.v && D.toile.width === 1200 && D.toile.height === 675) return FRimage();
      const { v, s, al, T, k, b } = ici(1, t), Z = FRL(v), t5 = T(1, 't50'), t15 = T(2, 't150'), a = T(3, 'adapte'), F = keys(t, 0, [[t5 - .5, t5 + .3, 50], [t15 - .6, t15 + .4, 150], [T(3, 'statique') - .5, T(3, 'statique') + .4, 80], [a - .3, a + .5, 170], [a + .8, a + 1.5, 40], [a + 1.9, a + 2.6, 120]]);
      const kf = Math.min(1, seg(t, T(1, 'f50') - .35, T(1, 'f50') + .1) * (1 - seg(t, b(2) - .05, b(2) + .25)) + seg(t, T(2, 'f150') - .25, T(2, 'f150') + .15)), ka = seg(t, t5 - .45, t5 - .15), pan = seg(t, b(1) - .6, b(1) + .3), n = Math.round(F), Yt = v ? -2.05 : 1.35, Yf = v ? -4.15 : -1.75, st = t > T(3, 'statique') - .2;
      FRfen(Z.W, pan, al, () => {
        FRsalle(Z.y, Z.z, .55); const Q = FRtire(Z.c, Z.y, Z.z, F, 0, 1, { lu: FRq(n) }); FRfleches(Q, F, F, 1, { ka, kf, la: ka > .02 && Fa(n), lf: kf > .02 && Ff(n), s: v ? .47 : .5 });
        const q = k(0, 'kilos') * (1 - seg(t, b(1) - .4, b(1))); if (q > 0) D.cadreDe(Q.c, (Q.y + Q.haut) / 2, Q.w + .3, Q.haut - Q.y + .3, q); const y = k(0, 'dyna') * (1 - seg(t, b(1) - .4, b(1))); if (y > 0) { D.ligne([[(Q.xd + Q.m) / 2 + .2, Q.H + .72 * Z.z], [(Q.xd + Q.m) / 2 + .2, Q.H + .54 * Z.z]], INK, .05, y); eti(_('dynamomètre', 'spring scale'), (Q.xd + Q.m) / 2 + .2, Q.H + .92 * Z.z, y, P.rose, .5); }
      });
      const pa = al * seg(t, b(1) - .1, b(1) + .35); FRbarre(Z.x, Yt, v ? .040 : .037, v ? .85 : 1.05, F, FRca, tra(), ka > .5 ? FRq(n) : '', pa, v ? .48 : .56);
      FRbarre(Z.x, Yf, v ? .040 : .037, v ? .85 : 1.05, F * kf, FRcf, st ? stat() : fro(), kf > .6 ? FRq(n) : '', pa * seg(t, T(1, 'f50') - .5, T(1, 'f50') - .2), v ? .48 : .56);
      const e = v ? .040 : .037, X = Z.x + F * e, eg = al * kf * (F > 4); FRtirets(X, Yt - (v ? .42 : .52), Yf + (v ? .42 + .85 : .52 + 1.0), FRgris, eg * .9); const q = al * seg(t, b(2) + .1, b(2) + .4) * (1 - seg(t, T(2, 'f150') - .25, T(2, 'f150'))); if (q > 0) D.big('?', Z.x + .75, Yf, v ? .9 : 1.1, q, { c: FRcf, w: 800 });
    },
    /* the limit is a part of the normal force */
    2(t) {
      const { v, s, al, T, k, b } = ici(2, t), Z = FRL(v), t6 = T(0, 't196'), go = t6 + .30, d = .34 * ez(cl((t - go) / .9)), F = keys(t, 150, [[s + .3, t6 - .1, 196], [go + .5, go + 1.2, 0]]), kb = 1 - seg(t, go, go + .3), n = Math.round(F), N = seg(t, T(1, 'normale') - .3, T(1, 'normale') + .5), xl = Z.x + FRlim * Z.e, c = k(2, 'coef'), m = k(2, 'mu', .4, .4), li = k(0, 'limite'), Fb = t > go ? 196 : F;
      FRfen(Z.W, 1, al, () => {
        FRsalle(Z.y, Z.z, .55 + d); const Q = FRtire(Z.c, Z.y, Z.z, F, t > go ? .001 + d * (d < .339) : 0, 1, { lu: FRq(n), txt: N > .05 ? '' : '40 kg' }); Dc.mot('40 kg', Q.xg - .25, Q.y + .5 * Z.z, .27 * Z.z, seg(N, .05, .4), { al: 'right', w: 750, c: INK }); FRfleches(Q, F, Math.min(F, 196), kb, { la: Fa(n), lf: Ff(n), s: v ? .47 : .5 });
        if (N > 0) { Dc.vec(Q.c, Q.y + .02, 0, FRN * 1.2 * Z.z / 196, FRcn, { al: N, k: N, w: .22 }); Dc.mot(`F~N~${k(1, 'n392') > .3 ? ' = ' + FRq(392) : ''}`, Q.c + .35, Q.y + FRN * 1.2 * Z.z / 196 - .35, v ? .5 : .58, N, { c: FRcn, w: 760, al: 'left' }); } const q = seg(t, go, go + .2) * (1 - seg(t, b(1) - .2, b(1) + .2)); Dc.mot(_('elle part!', 'it goes!'), Q.c, Q.haut + .6, v ? .55 : .62, q, { c: FRgris, w: 740 });
      });
      const p1 = al * (1 - seg(t, b(1) - .3, b(1) + .1)); FRbarre(Z.x, Z.Y[1], Z.e, Z.h, Fb, FRca, tra(), FRq(Math.round(Fb)), p1, Z.s); FRbarre(Z.x, Z.Y[2], Z.e, Z.h, Math.min(Fb, 196), FRcf, stat(), FRq(Math.min(Math.round(Fb), 196)), p1, Z.s);
      FRbarre(Z.x, Z.Y[0], Z.e, Z.h, FRN * seg(t, T(1, 'normale'), T(1, 'n392')), FRcn, nor(), k(1, 'n392') > .5 ? FRq(392) : '', al * seg(t, T(1, 'normale') - .3, T(1, 'normale')), Z.s);
      FRtirets(xl, Z.Y[1] + Z.h * .75, FRnom(Z, 2), FRcf, al * li * (1 - seg(t, b(2) - .3, b(2) + .1))); FRtirets(xl, Z.Y[2] + Z.h * .6, Z.Y[2] - Z.h * .75, FRcf, al * li); Dc.mot(_('limite|196 N', 'limit|196 N'), xl + .22, Z.Y[2], Z.s * 1.05, al * li, { c: FRcf, w: 740, al: 'left' });
      if (m > 0) { const x = Z.x + FRlim * Z.e / 2, u = ez(seg(m, .3, 1)), y = L(Z.Y[0], Z.Y[2], u), o = al * Math.min(1, m * 4); D.plaque(x, Z.Y[0], FRlim * Z.e, Z.h, FRcf, o, .05); D.big(_('0,50', '0.50'), x, Z.Y[0], Z.s * 1.12, o, { c: '#ffffff', w: 780, note: false }); D.plaque(x, y, FRlim * Z.e, Z.h, FRcf, o * (.35 + .65 * u), .05); D.big(_('limite du frottement', 'limit of friction'), Z.x, Z.Y[2] + Z.h * .5 + Z.s * .8, Z.s, al * seg(m, .6, 1), { al: 'left', c: FRcf, w: 720 }); }
      const S = v ? .56 : .64, y1 = v ? -2.72 : .75, y2 = v ? -3.55 : -.35; Dc.eq([_('limite', 'limit'), ' = ', { b: [{ t: 'μ~s~', c: FRcf }], c: P.orange }, ' × ', { t: 'F~N~', c: FRcn }], Z.x, y1, S, al * c, { al: 'left' }); Dc.eq(['= ', { t: _('0,50', '0.50'), c: FRcf }, ' × ', { t: FRq(392), c: FRcn }, ' = ', { t: FRq(196), c: FRcf }], Z.x, y2, S, al * m, { al: 'left' });
    },
    /* it slides: friction drops, then stays the same */
    3(t) {
      const { v, s, al, T, k, b } = ici(3, t), Z = FRL(v), g = T(0, 'glisse') - .1, di = T(0, 'diminue'), ch = T(1, 'change'), t6 = T(2, 't196'), re = T(2, 'reste'), ac = T(2, 'acc'), mo = T(3, 'monte'), so = T(3, 'sommet'), pl = T(3, 'palier'), K = seg(t, b(3) - .35, b(3) + .25), a = Math.max(0, t - g), a2 = Math.max(0, t - ac + .5), d = (a < .7 ? .45 * a * a : .63 * (a - .35)) + .19 * a2 * a2;
      const F = keys(t, 196, [[di + .5, b(1) - .1, 118], [ch - .7, ch - .2, 160], [ch + .1, ch + .6, 118], [t6 - .7, t6 + .1, 196]]), f = L(196, FRkin, seg(t, g, g + .25)), n = Math.round(F), nf = Math.round(f), gl = t > g;
      FRfen(Z.W, 1, al * (1 - (K >= 1)), () => { FRsalle(Z.y, Z.z, .55 + d); const Q = FRtire(Z.c, Z.y, Z.z, F, gl ? .001 + d : 0, 1, { lu: FRq(n) }); FRfleches(Q, F, f, 1, { la: Fa(n), lf: Ff(nf), s: v ? .47 : .5 }); const q = k(2, 'acc'); if (q > 0) Dc.vec(Q.c - .5 * Z.z, Q.haut + .42, 1.0 * Z.z, 0, C.a, { al: q, k: q, w: .2, nom: 'a', dist: .5, size: .6 }); });
      /* the bars */
      const u = al * (1 - K), eq2 = seg(t, b(2) - .1, b(2) + .3), xk = Z.x + FRkin * Z.e, xl = Z.x + FRlim * Z.e;
      FRbarre(Z.x, Z.Y[0], Z.e, Z.h, FRN, FRcn, nor(), FRq(392), u * (1 - eq2), Z.s); FRbarre(Z.x, Z.Y[1], Z.e, Z.h, F, FRca, tra(), t > re - .15 ? '' : FRq(n), u, Z.s); FRbarre(Z.x, Z.Y[2], Z.e, Z.h, f, FRcf, t > T(0, 'cinetique') - .2 ? cin() : t > g ? fro() : stat(), FRq(nf), u, Z.s);
      const gh = u * seg(t, g + .05, g + .3) * (1 - seg(t, b(1) - .2, b(1) + .2)); if (gh > 0) D.ligne([[xk + .06, Z.Y[2] + Z.h / 2], [xl, Z.Y[2] + Z.h / 2], [xl, Z.Y[2] - Z.h / 2], [xk + .06, Z.Y[2] - Z.h / 2]], FRcf, .06, gh, { tirets: 1 });
      const mk = u * k(1, 'mk') * (1 - eq2); if (mk > 0) { FRtirets(xk, Z.Y[0] - Z.h * .5, Z.Y[1] + Z.h * .5, FRcf, mk); FRtirets(xk, Z.Y[1] - Z.h * .5, FRnom(Z, 2), FRcf, mk); D.plaque((Z.x + xk) / 2, Z.Y[0], FRkin * Z.e, Z.h, FRcf, mk, .05); D.big(_('0,30', '0.30'), (Z.x + xk) / 2, Z.Y[0], Z.s * 1.12, mk, { c: '#ffffff', w: 780, note: false }); const q = u * k(1, 'f118') * (1 - eq2), S = v ? .47 : .56; Dc.eq([{ t: _('0,30', '0.30'), c: FRcf }, ' × ', { t: FRq(392), c: FRcn }, ' = ', { t: FRq(118), c: FRcf }], xk + .35, Z.Y[2], S, q, { al: 'left' }); }
      const r = u * seg(t, re - .3, re + .1); if (r > 0) { D.plaque((xk + xl) / 2, Z.Y[1], (FRlim - FRkin) * Z.e, Z.h, FRcr, r, .05); D.big(FRq(118), xk - .18, Z.Y[1], Z.s * 1.12, r, { al: 'right', c: '#ffffff', w: 780, note: false }); D.big(FRq(78), (xk + xl) / 2, Z.Y[1], Z.s * 1.05, r, { c: '#ffffff', w: 780, note: false }); FRtirets(xk, Z.Y[1] - Z.h * .5, FRnom(Z, 2), FRgris, r); Dc.mot(_('force résultante', 'net force'), xl + .25, Z.Y[1], Z.s, r, { c: FRcr, al: 'left', w: 720 }); }
      Dc.eq([{ t: 'a', c: FRco }, ' = ', { f: [{ t: FRq(78), c: FRcr }, '40 kg'] }, ' = ', { t: Dc.q(2, 1, 'm/s²'), c: FRco }], Z.x, Z.Y[0] + (v ? .18 : -.1), v ? .54 : .72, u * k(2, 'acc', .2, .3), { al: 'left' });
      /* the graph, with the whole story once more */
      if (K > 0) {
        const p = keys(t, 0, [[mo - .5, so - .1, 196], [so + .7, pl + 1.2, 250]]), tb = cl((t - so - .35) / .3), qf = t < so + .35 ? p : L(196, FRkin, tb), dd = FRtrajet(t, so + .35, so + 60, .8), G = v ? FRgraphe(.35, -2.98, 9.0, 3.85, .40, _('traction (N)', 'pull (N)'), _('frottement (N)', 'friction (N)')) : FRgraphe(5.95, -.10, 7.7, 5.7, .46, _('traction (N)', 'pull (N)'), _('frottement (N)', 'friction (N)'));
        FRfen(Z.W, 1, al * K, () => { FRsalle(Z.y, Z.z, .55 + dd); const Q = FRtire(Z.c, Z.y, Z.z, p, dd > 0 ? .001 + dd : 0, 1, { lu: FRq(Math.round(p)) }); FRfleches(Q, p, qf, 1, { la: p > 3 && Fa(Math.round(p)), lf: qf > 3 && Ff(Math.round(qf)), s: v ? .47 : .5 }); });
        const y = al * K; G.axes(y); const fin = t < so + .35 ? p : L(196, 198, tb) + Math.max(0, p - 198); G.trace(FRcourbe, FRcf, Math.max(.01, fin), y, { w: .14 }); G.point(t < so + .35 ? p : Math.max(p, L(196, 198, tb)), qf, FRcf, y, .19);
        const S = v ? .44 : .52, [X1, Y1] = G.P(98, 98), [X2, Y2] = G.P(196, 196), [X3, Y3] = G.P(229, 118); Dc.mot(_('au repos', 'at rest'), X1 - .3, Y1 + .45, S, y * seg(t, mo + .2, mo + .6), { al: 'right', c: FRgris, w: 700 }); Dc.mot(FRq(196), X2 - .55, Y2 + .12, S, y * k(3, 'sommet'), { al: 'right', c: FRcf, w: 760 }); D.ring(X2, Y2, .34, y * k(3, 'sommet') * (1 - seg(t, pl - .2, pl + .2)), '#ffc400', .1); Dc.mot(_('glissement|118 N', 'sliding|118 N'), X3, Y3 - (v ? .62 : .75), S, y * k(3, 'palier'), { c: FRcf, w: 740 });
      }
    },
    /* one, two, three crates */
    4(t) {
      const { v, s, al, T, k, b } = ici(4, t), Z = FRL(v), z = v ? 1.12 : 1.34, y = v ? -2.25 : -3.05, c = v ? -1.35 : -1.0, e = v ? .0040 : .0053, h = 1.0 * z, w = 1.15 * z, p2 = T(0, 'pareille') + .1, p3 = T(1, 'f353') - .35, l2 = seg(t, p2 - 1.0, p2), l3 = seg(t, p3 - .9, p3), n = 1 + (t > p2) + (t > p3), NN = keys(t, 392, [[p2 - .05, p2 + .45, 784], [p3 - .05, p3 + .35, 1176]]), d = .7 * (t - s), hid = seg(t, p2 - .2, p2 + .1) * (1 - seg(t, T(1, 'f235') - .55, T(1, 'f235') - .25)), ff = keys(t, 118, [[T(1, 'f235') - 1.1, T(1, 'f235') - .55, 235], [p3, T(1, 'f353') + .15, 353]]);
      const nN = t < p2 ? 392 : t < p3 ? 784 : 1176, nf = t < T(1, 'f235') - .6 ? 118 : t < T(1, 'f353') - .1 ? 235 : 353;
      FRfen(Z.W, 1, al, (W, H) => {
        FRsalle(y, z, d); const xd = c + w / 2, H0 = y + .5 * h; Dc.corde([[xd, H0], [xd + 1.5, H0]], 1, { w: .07 * z }); Dc.dynamometre([xd + 4.1, H0], [xd + 1.5, H0], ff, 400, { w: .26 * z, txt: hid > .5 ? '?' : FRq(nf), dy: .58 * z, size: v ? .42 : .48 }); Dc.corde([[xd + 4.1, H0], [W / 2 + .5, H0]], 1, { w: .07 * z }); Dc.ombre(c, y, w * 1.08, 1);
        const cs = (i, q) => { const Y = y + i * h + (1 - ez(q)) * (H / 2 - y + .6 - i * h); if (q < 1) { D.ligne([[c, Y + h], [c, H / 2 + 1]], '#59607a', .06, 1); D.ligne([[c - w * .4, Y + h], [c, Y + h + .5], [c + w * .4, Y + h]], '#59607a', .05, 1); } Dc.caisse(c, Y, w, h, {}); }; cs(0, 1); if (l2 > 0) cs(1, l2); if (l3 > 0) cs(2, l3);
        const m = 1 - hid; Dc.vec(c, y + .02, 0, NN * e, FRcn, { w: .22 }); Dc.mot(FRq(nN), c + .34, y + NN * e - .30, v ? .5 : .56, 1, { al: 'left', c: FRcn, w: 760 }); Dc.mot(Dc.q(40 * n, 0, 'kg'), c - .30, y + n * h + .36, v ? .48 : .54, 1, { al: 'right', w: 740, c: INK }); Dc.vec(c - w / 2 - .04, y + .16, -ff * e, 0, FRcf, { w: .2, al: m }); Dc.mot(FRq(nf), c - w / 2 - .14, y + .78, v ? .5 : .56, m, { al: 'right', c: FRcf, w: 760 });
      });
      const G = Dc.graphe(v ? { x: .35, y: -2.45, w: 9.0, h: 2.75, xmax: 1300, ymax: 420, xs: [0, 400, 800, 1200], ys: [0, 100, 200, 300, 400], size: .40, xt: 'F~N~ (N)', yt: 'F~f~ (N)' } : { x: 5.95, y: .75, w: 7.7, h: 4.7, xmax: 1300, ymax: 420, xs: [0, 400, 800, 1200], ys: [0, 100, 200, 300, 400], size: .46, xt: 'F~N~ (N)', yt: 'F~f~ (N)' });
      G.axes(al); const pr = k(2, 'prop', .2, .7); G.trace(x => .3 * x, FRcf, 1300 * pr, al, { w: .11 }); const pt = (N, a, q) => { if (q <= 0) return; G.viser(N, .3 * N, al * q * .7); G.point(N, .3 * N, FRcf, al * q, .20); D.big(a, G.X(N) + .28, G.Y(.3 * N) - .42, v ? .44 : .5, al * q, { al: 'left', c: FRcf, w: 760 }); }; pt(392, '118', seg(t, s + .3, s + .6)); pt(784, '235', k(1, 'f235')); pt(1176, '353', k(1, 'f353'));
      const f = (a, B) => ({ f: [{ t: a, c: FRcf }, { t: B, c: FRcn }] }), q = al * k(2, 'rapport', 1.2, -.6); Dc.eq([f('118', '392'), ' = ', f('235', '784'), ' = ', f('353', Dc.nb(1176)), ' = ', { b: [_('0,30', '0.30')], c: P.orange }], G.o.x, v ? -5.12 : -3.30, v ? .46 : .58, q);
    },
    /* a coefficient belongs to two surfaces */
    5(t) {
      const { v, s, al, T, k, b } = ici(5, t), Z = FRL(v), K = seg(t, b(1) - .4, b(1) + .2), q = t - s;
      if (K < 1) {
        const o = al * (1 - K); FRfen(Z.W, 1, o, (w, h) => {
          const y = v ? -.55 : -.7, d = q * .35, X = -w * .05; FRsalle(y, 5.2, d, 1, { nu: 1 }); Dc.caisse(X, y, w * .62, h, {}); const c = k(0, 'deux'); D.plaque(X, y, w * .62, .22, '#ffc400', c, .1); const S = v ? .5 : .56; eti(_('le bois de la caisse', 'the wood of the crate'), X, y + 1.15, c, P.orange, S); eti(_('le bois du plancher', 'the wood of the floor'), X, y - 1.1, c, P.orange, S);
        });
        const u = k(0, 'unite'), S = v ? .66 : .78, x = v ? 0 : 5.75, y = v ? -2.2 : 1.35, N = c => u > 0 ? { x: { t: 'N', c }, k: u, c: FRcr } : { t: 'N', c }; Dc.eq([{ t: 'μ~k~', c: FRcf }, ' = ', { f: [{ t: 'F~f~', c: FRcf }, { t: 'F~N~', c: FRcn }] }], x, y, S * 1.1, o); Dc.eq(['= ', { f: [[{ t: '118 ', c: FRcf }, N(FRcf)], [{ t: '392 ', c: FRcn }, N(FRcn)]] }, ' = ', { t: _('0,30', '0.30'), c: FRcf }], x, y - (v ? 1.95 : 2.4), S * 1.1, o); 
      }
      if (K > 0) {
        const E = [['pneu', _('pneu et béton sec', 'tire and dry concrete'), _('0,7', '0.7'), 274, FRpneu], ['bois', _('bois et bois', 'wood and wood'), _('0,3', '0.3'), 118, FRboisbois], ['glace', _('acier et glace', 'steel and ice'), _('0,02', '0.02'), 8, FRglace]], m = seg(t, b(2) - .1, b(2) + .5), eb = v ? .0142 : .0205;
        E.forEach(([mot, nom, mu, f, dess], i) => {
          const a = al * K * k(1, mot, .55, .1), a0 = al * K * (.28 + .72 * k(1, mot, .55, .1));
          if (v) { const y = 3.75 - i * 3.72; Dc.vue(-2.75, y, 5.3, 3.35, a0, (w, h) => dess(w, h, q)); D.big(nom, .2, y + 1.25, .42, a, { al: 'left', w: 700, c: INK }); D.big(`μ~k~ = ${mu}`, .2, y + .38, .66, a, { al: 'left', w: 780, c: FRcf }); const e = f * .0165; D.plaque(.2 + e * m / 2, y - .72, Math.max(.05, e * m), .6, FRcf, a * m, .04); D.big(FRq(f), e > 3 ? .2 + e - .18 : .2 + e + .2, y - .72, .5, a * seg(m, .6, 1), { al: e > 3 ? 'right' : 'left', w: 780, c: e > 3 ? '#ffffff' : FRcf, note: false }); }
          else { const x = -7.0 + i * 7.0; Dc.vue(x, 1.95, 6.5, 4.1, a0, (w, h) => dess(w, h, q)); D.big(nom, x, -.62, .50, a, { w: 700, c: INK }); D.big(`μ~k~ = ${mu}`, x, -1.52, .82, a, { w: 780, c: FRcf }); const e = f * eb; D.plaque(x - 2.9 + e * m / 2, -2.75, Math.max(.06, e * m), .72, FRcf, a * m, .05); D.big(FRq(f), e > 4 ? x - 2.9 + e - .2 : x - 2.9 + e + .2, -2.75, .56, a * seg(m, .6, 1), { al: e > 4 ? 'right' : 'left', w: 780, c: e > 4 ? '#ffffff' : FRcf, note: false }); }
        });
        const c = al * k(2, 'moins'); if (v) Dc.mot(_('15 fois moins', '15 times less'), 1.75, -4.41, .5, c, { al: 'left', c: FRgris, w: 760 }); else Dc.mot(_('15 fois moins', '15 times less'), 6.1, -2.75, .58, c, { al: 'left', c: FRgris, w: 760 }); Dc.mot(_('frottement pour une force normale de 392 N', 'friction for a normal force of 392 N'), v ? 0 : 0, v ? -5.62 : -3.72, v ? .40 : .48, al * m, { c: FRgris, w: 600 });
      }
    },
    /* the brick, then what happens under it */
    6(t) {
      const { v, s, al, T, k, b } = ici(6, t), Z = FRL(v), K = seg(t, b(2) - .35, b(2) + .25), a = ez(seg(t, T(1, 'etroit') - .9, T(1, 'etroit') + .1)) * Math.PI / 2, lu = t < T(1, 'etroit') - .9 ? (t > T(0, 'six') - .5 ? FRq(5.9, 1) : '…') : t < T(1, 'meme') - .15 ? '?' : FRq(5.9, 1), d = FRtrajet(t, s, T(1, 'etroit') - .95, .9) + FRtrajet(t, T(1, 'etroit') + .2, s + 90, .9), sc = v ? .20 : .21;
      if (K < 1) {
        const u = al * (1 - K); FRfen(Z.W, 1, u, w => { FRtirebrique(v ? -2.6 : -2.7, v ? -1.5 : -1.7, v ? .235 : .24, a, lu, d, 1, { ld: v ? 2.5 : 2.6, yb: v ? .75 : .7 }); if (k(0, 'brique') > 0) Dc.mot(Dc.q(2, 1, 'kg'), v ? -2.3 : -2.4, v ? .95 : .95, .5, k(0, 'brique') * (1 - seg(t, T(1, 'etroit') - 1, T(1, 'etroit') - .7)), { c: FRgris, w: 700 }); });
        const X = v ? [-2.75, 2.75] : [3.45, 8.05], Yt = v ? -.80 : 3.25, Yr = v ? -2.15 : 1.55, Ya = v ? -3.55 : -.25, Ye = v ? -4.75 : -2.05, S = v ? .48 : .54, col = (i, l, nom, A, val, q) => { if (q < .01) return; D.big(nom, X[i], Yt, S, u * q, { w: 720 }); D.plaque(X[i], Yr, 20 * sc, l * sc, 'rgba(200,98,63,.35)', u * q, .04); D.ligne([[-10, -l / 2], [10, -l / 2], [10, l / 2], [-10, l / 2]].map(([x, y]) => [X[i] + x * sc, Yr + y * sc]), '#a34d2e', .07, u * q, { ferme: true }); D.big(A, X[i], Ya, S, u * q, { c: '#a34d2e', w: 740 }); if (val) Dc.ecran(val, X[i], Ye, u * q, v ? .62 : .72); };
        col(0, 10, _('à plat', 'flat'), '200 cm²', t > T(0, 'six') - .4 && FRq(5.9, 1), seg(t, T(0, 'six') - .9, T(0, 'six') - .5)); col(1, 5, _('sur le côté', 'on its side'), '100 cm²', t > T(1, 'meme') - .15 ? FRq(5.9, 1) : '?', k(1, 'etroit', .2, .2)); D.big('=', (X[0] + X[1]) / 2, Ye, .9, u * k(1, 'meme', 0, .3), { w: 800 });
      }
      if (K > 0) {
        const M = seg(t, b(3) - .35, b(3) + .25), q = t - b(2) + .4;
        if (M < 1) { const W = v ? [0, .55, 11.0, 9.4] : [0, .10, 20.6, 8.3]; Dc.vue(...W, al * K, (w, h) => { D.plaque(0, 0, w + 1, h + 1, '#eef3f7', 1, 0); const S = v ? 2.0 : 2.5, x = w / 2 / S + .1, up = (1 - ez(seg(t, T(2, 'bosses') - .2, T(2, 'sommets') - .4))) * .55, c = FRrugueux(-x, x, -.35, S, 0, FRpresse(-x, x, 0, v ? .30 : .42) - up, h / 2 + 1, -h / 2 - 1, k(2, 'sommets')); if (up < .01) for (const [p, r] of c.C) { const X = (p + r) / 2; D.ring(X * S, -.35 + FRbas(X) * S, v ? .42 : .5, k(2, 'sommets'), '#e0a100', .09); } const B = k(2, 'bosses'); eti(_('brique', 'brick'), v ? -3.4 : -7.6, h / 2 - .9, B, P.blanc, v ? .54 : .6); eti(_('table', 'table'), v ? -3.4 : -7.6, -h / 2 + .9, B, P.blanc, v ? .54 : .6); }); }
        if (M > 0) {
          const S = v ? 1.35 : 1.35, E = [[-2.5, 3.5], [-.5, 2.5]], tot = 1.2, pp = E.map(([a, b]) => FRpresse(a, b, 0, tot)), pr = k(3, 'points'), ec = k(3, 'ecrase'), pa = ez(k(3, 'pareil', .7, .3)), u = al * M;
          [_('à plat', 'flat'), _('sur le côté', 'on its side')].forEach((nom, i) => {
            const [A, B] = E[i], p = pp[i], sh = (A + B) / 2 * S;
            const X = v ? 0 : i ? 5.25 : -5.25, Y = v ? (i ? -2.45 : 3.1) : .75, w = v ? 11.0 : 10.0, h = v ? 4.6 : 5.7; Dc.vue(X, Y, w, h, u, (W, H) => {
              D.plaque(0, 0, W + 1, H + 1, '#eef3f7', 1, 0); const y = v ? -1.05 : -1.15, top = y + (v ? 1.75 : 2.5); D.monde(-sh, 0, 1, () => { const c = FRrugueux(A, B, y, S, 0, p, top, -H / 2 - 1, i ? Math.max(pr, ec) : 1, { b0: -W / S, b1: W / S }); for (const [q, r] of c.C) { const m = (q + r) / 2; D.ring(m * S, y + FRbas(m) * S, Math.max(.30, (r - q) * S * .66), (i ? pr : 1) * (1 - pa * .6), '#e0a100', .08); } });
              Dc.vec(0, top + (v ? .98 : 1.35), 0, -(v ? .85 : 1.2), FRcn, { w: .2 }); Dc.mot(FRq(19.6, 1), .32, top + (v ? .58 : .85), v ? .44 : .5, 1, { al: 'left', c: FRcn, w: 740 }); D.big(nom, -W / 2 + .35, H / 2 - (v ? .5 : .55), v ? .46 : .54, 1, { al: 'left', w: 720 });
            });
            const c = FRcontact(A, B, 0, p), Yb = v ? Y - h / 2 - .42 : -3.05; let x = -tot * S / 2; for (const [q, r] of c.C) { const l = (r - q) * S, x1 = X + (q + r) / 2 * S - sh, x2 = X + x + l / 2; x += l; if (pa > 0) { const y0 = Y + (v ? -1.05 : -1.15) + FRbas((q + r) / 2) * S; D.plaque(L(x1, x2, pa), L(y0, Yb, pa), l - .05, .30, '#ffc400', u * Math.min(1, pa * 4), .03); } } 
          });
          const q = u * k(3, 'pareil', 0, .4); if (v) Dc.mot(_('même longueur', 'same length'), 1.3, -5.17, .44, q, { al: 'left', c: FRgris, w: 680 }); else { D.big('=', 0, -3.05, .95, q, { w: 800 }); D.big(_('même contact au total', 'same contact in total'), 0, -3.85, .5, q, { c: FRgris, w: 680 }); }
        }
      }
    },
    /* friction pushes the car forward */
    7(t) {
      const { v, s, al, T, k, b } = ici(7, t), g = k(2, 'glace', .5, .3), av = T(1, 'avant'), st = T(0, 'mouvement') - .3, d = 1.1 * Math.max(0, Math.min(t, b(2) - .1) - st) + .22 * Math.max(0, Math.min(t, b(2) - .1) - T(1, 'pneu')) ** 2, gl = Math.max(0, t - T(2, 'glace')), y = v ? 1.0 : -2.55, z = v ? 1.95 : 1.72, x = v ? .1 : -5.2, tour = d + gl * 5.5;
      D.groupe(al, () => { C2.rue(y, z, 1, { dx: d }); if (g > 0) { const B = D.bords; D.plaque((B.l + B.r) / 2, y - 6, B.r - B.l + 1, 12, '#cfe5f6', g, 0); for (let i = 0; i < 18; i++) D.ligne([[-12 + i * 1.5 + hasard(i), y - .3 - hasard(i + 9) * 1.1], [-11 + i * 1.5 + hasard(i), y - .24 - hasard(i + 9) * 1.1]], '#ffffff', .06, g); } Dc.auto(x, y - .18 * z, z, { c: '#2f6fd0', d: tour, chauffeur: 1 }); });
      const mv = k(0, 'mouvement') * (1 - g); Dc.vec(x - 1.0 * z, y + 1.42 * z, 2.0 * z, 0, C.v, { al: al * mv, k: mv, w: .2 }); Dc.mot(_('mouvement', 'motion'), x, y + 1.42 * z + .62, v ? .52 : .56, al * mv, { c: C.v, w: 740 });
      const W = v ? [0, -3.05, 11.0, 5.3] : [5.15, .05, 10.0, 8.1], r = v ? 1.45 : 2.45, x0 = v ? -.4 : -.75; Dc.vue(...W, al, (w, h) => {
        const Y = FRroue(w, h, r, d * 3.4, tour * 3.4, g, x0, v ? -.32 : -h * .24), e = v ? 2.6 : 2.9, S = v ? .46 : .52, gs = k(0, 'glissement') * (1 - seg(t, T(1, 'pneu') - .5, T(1, 'pneu') - .1)), pu = k(1, 'pneu', .3, .4) * (1 - g), fa = Math.max(k(0, 'glissement', .1, .5), 0) * (1 - g);
        D.plaque(x0, Y, 1.1, .20, '#ffc400', 1 - g * .8, .09);
        if (gs > 0) { Dc.vec(x0 - .35, Y - .62, -e * .8, 0, '#6b7386', { al: gs, k: gs, w: .15, tirets: 1 }); Dc.mot(_('glissement évité', 'sliding avoided'), x0 - .45 - e * .4, Y - 1.25, S, gs, { c: '#4a5168', w: 720 }); }
        if (pu > 0) { Dc.vec(x0 - .35, Y - .62, -e * .8, 0, FRca, { al: pu, k: pu, w: .2 }); Dc.mot(_('le pneu pousse|la route', 'the tire pushes|the road'), x0 - .45 - e * .5, Y - 1.42, S, pu, { c: FRca, w: 720 }); }
        Dc.vec(x0 + .35, Y + .20, e, 0, FRcf, { al: fa, k: fa, w: .22 }); Dc.mot(t > T(1, 'avant') - .3 ? _('frottement|statique', 'static|friction') : fro(), v ? 2.75 : 2.95, Y + (t > T(1, 'avant') - .3 ? 1.25 : .92), S * 1.05, fa, { c: FRcf, w: 760 });
        if (g > 0) { const q = k(2, 'glace', 0, .3); D.ring(x0, Y + r, r * .74, q * .9, '#ffffff', .07); const A = -tour * 3.4 / r; for (let i = 0; i < 3; i++) { const a = A + i * 2.094, X = x0 + Math.cos(a) * r * .74, Yq = Y + r + Math.sin(a) * r * .74; D.arrow(X, Yq, X + Math.sin(a) * .35, Yq - Math.cos(a) * .35, q, '#ffffff', .09); } const M = [[_('partir', 'start'), 'partir', 0], [_('tourner', 'turn'), 'partir', .55], [_('freiner', 'brake'), 'freiner', 0]]; M.forEach(([m, w_, p], i) => { const a = seg(t, T(2, w_) + p - .3, T(2, w_) + p), xx = v ? -3.5 + i * 3.5 : -3.2 + i * 3.2, yy = Y - (v ? 1.05 : 1.05); D.croix(xx - .95, yy, .22, a); D.big(m, xx - .55, yy, v ? .5 : .56, a, { al: 'left', w: 740, c: INK }); }); }
      });
    },
    /* the whole curve, with its two formulas */
    bilan(t) {
      const { v, s, al, k, b } = ici('bilan', t), T = (j, m, p = 0) => at('bilan', j, m) + p, li = T(0, 'limite'), gl = T(1, 'glissement'), p = keys(t, 0, [[T(0, 'adapte') - .7, li - .1, 196], [gl - .1, T(1, 'constant') + 1.2, 262]]), go = gl - .35, tb = cl((t - go) / .3), f = t < go ? p : L(196, FRkin, tb), dd = FRtrajet(t, go, go + 90, .8), xm = t < go ? p : Math.max(p, L(196, 198, tb));
      const G = v ? Dc.graphe({ x: .35, y: -1.75, w: 9.2, h: 5.9, xmax: 320, ymax: 235, xs: [0, 100, 200, 300], ys: [0, 100, 200], size: .44, xt: _('traction (N)', 'pull (N)'), yt: _('frottement (N)', 'friction (N)') }) : Dc.graphe({ x: .4, y: .15, w: 18.4, h: 6.3, xmax: 320, ymax: 235, xs: [0, 100, 200, 300], ys: [0, 100, 200], size: .5, xt: _('traction (N)', 'pull (N)'), yt: _('frottement (N)', 'friction (N)') });
      const S = v ? .50 : .62, st = al * k(0, 'adapte', .3, .4), pl = al * k(1, 'glissement', .1, .5), [xp] = G.P(196, 0), hb = G.o.y - G.o.h / 2; D.plaque((G.X(0) + xp) / 2, G.o.y, xp - G.X(0), G.o.h, 'rgba(160,82,45,.10)', st, 0); D.plaque((xp + G.X(320)) / 2, G.o.y, G.X(320) - xp, G.o.h, 'rgba(10,125,140,.10)', pl, 0); G.axes(al); G.trace(FRcourbe, FRcf, Math.max(.01, t < go ? p : L(196, 198, tb) + Math.max(0, p - 198)), al, { w: v ? .15 : .18 }); G.point(xm, f, FRcf, al, .22);
      D.big(_('au repos', 'at rest'), (G.X(0) + xp) / 2 + (v ? .6 : 1.2), hb + (v ? 1.15 : .6), S, st, { w: 720, c: FRcf }); D.big(_('glissement', 'sliding'), xp + (v ? 1.45 : 2.3), hb + (v ? 1.15 : .6), S, pl, { w: 720, c: FRcn });
      const fo = (m, x, y, a) => Dc.eq([{ b: [{ t: m, c: FRcf }], c: k(2, 'coef') > .3 ? P.or : P.blanc }, ' ', { t: 'F~N~', c: k(2, 'normale') > .3 ? FRcn : INK }], x, y, v ? .60 : .78, al * a); fo('μ~s~', xp - (v ? 1.35 : 1.75), G.Y(196) + (v ? .35 : .15), k(0, 'limite')); fo('μ~k~', xp + (v ? 1.35 : 2.3), G.Y(118) - (v ? .75 : .95), k(1, 'constant'));
      if (v) FRfen([0, 4.05, 11.0, 3.4], 1, al, () => { FRsalle(-1.2, 1.3, dd, 1, { nu: 1 }); const Q = FRtire(-1.4, -1.2, 1.3, p, dd > 0 ? .001 + dd : 0, 1, { txt: '' }); FRfleches(Q, p, f, 1, {}); });
      else { const a = seg(t, go - .1, go + .5), q = (X, Y, F, F2, d, o) => { if (o < .01) return; D.groupe(o, () => { D.plaque(X + .55, Y - .06, 6.4, .12, '#b98a4e', 1, .03); const Q = FRtire(X - 1.0, Y, 1.12, F, d, 1, { txt: '' }); FRfleches(Q, F, F2, 1, {}); }); }; q(-5.2, .95, Math.min(p, 196), Math.min(p, 196), 0, al * (1 - a * .0)); q(6.1, .95, p, f, .001 + dd, al * a); }
    }
  };
  return film;
}
