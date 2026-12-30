/* Connected objects. Two sleds of 60 kg and 40 kg behind a snowmobile: 150 N and 1.5 m/s² on icy snow, 198 N and 1.0 m/s² with friction (0.10).
   Two boxes of 20 kg and 10 kg pushed with 45 N. A cart of 0.50 kg and a hanging mass of 0.10 kg. Masses of 0.30 kg and 0.20 kg on a pulley.
   The pull is pink, the force inside (rope, contact) gold, friction brown, weight violet, what is left red, the acceleration orange, the chosen system has a dashed blue line around it. */
const BLcF = '#c9187a', BLcT = '#b07a00', BLcTt = '#8f6300', BLca = '#e86400', BLcat = '#c25000', BLcf = '#a0522d', BLcr = '#d8322a', BLcg = '#7a4fd6', BLgris = '#5b6784', BLcb = '#2f55c9';
const BLq = (v, d = 0) => Dc.q(v, d, 'N'), BLac = (v, d = 1) => Dc.q(v, d, 'm/s²'), BLkg = (v, d = 0) => Dc.q(v, d, 'kg');
/* the time of the film: q = seconds since the start; after T seconds it goes on in slow motion */
const BLu = (q, T, r = .06) => q <= 0 ? 0 : q < T ? q : T + (q - T) * r + (1 - r) * .35 * (1 - Math.exp(-(q - T) / .35));

/* a freight sled of 1.7 m. n = 1: 60 kg, n = 2: 40 kg. (x, y) = the snow under its middle. Gives its two hooks */
function BLluge(x, y, z, n, o = {}) {
  const al = o.al ?? 1, R = { av: [x + .87 * z, y + .30 * z], ar: [x - .80 * z, y + .27 * z] }; if (al < .01) return R;
  const c = n === 1 ? '#2a66c8' : '#159a63', W = o.W || (n === 1 ? 1.16 : .94), H = o.H || (n === 1 ? .74 : .58), txt = o.txt ?? (n === 1 ? '60 kg' : '40 kg');
  D.groupe(al, () => {
    if (o.ombre !== 0) Dc.ombre(x, y, 1.9 * z);
    Dc.plume(x, y, z, {}, (g, p) => {
      p('M-.80 .05 H.46 C.70 .05 .84 .14 .87 .32', null, sombre(c, .45), .060); p('M-.80 .07 H.46 C.69 .07 .82 .15 .85 .32', null, c, .030);
      for (const X of [-.62, -.08, .42]) p(`M${X} .08 V.25`, null, '#59607a', .05);
      p('M-.82 .24 H.60 L.70 .30 H-.82 Z', ['#e0ac6c', '#b57f42', .30, .24]); p('M.62 .27 L.86 .32', null, '#59607a', .04);
    });
    Dc.caisse(x - .10 * z, y + .30 * z, W * z, H * z, {}); for (const s of [-1, 1]) D.ligne([[x - .10 * z + s * .40 * W * z, y + .30 * z], [x - .10 * z + s * .40 * W * z, y + (.31 + H) * z]], '#2b3350', .045 * z);
    if (txt) D.big(txt, x - .10 * z, y + (.30 + H * .5) * z, Math.min(.27, W * .235) * z, 1, { w: 780, note: false });
  });
  return R;
}
/* the snowmobile and its two sleds; m = the snowmobile, y = the snow, z = units for one metre. The ropes are 1 m long */
const BLC1 = -3.32, BLC2 = -5.98;
function BLtrain(m, y, z, o = {}) {
  const c1 = m + BLC1 * z, c2 = m + BLC2 * z, q = [m - 1.44 * z, y + .36 * z], w = .055 * z + .03, Q = { m, y, z, c1, c2, q, h1: [c1 + .87 * z, y + .30 * z], b1: [c1 - .80 * z, y + .27 * z], h2: [c2 + .87 * z, y + .30 * z], b2: [c2 - .80 * z, y + .27 * z] };
  Dc.corde([q, Q.h1], o.r1 ?? 1, { w }); Dc.corde([Q.b1, Q.h2], o.r2 ?? 1, { w }); B2.motoneige(m, y, z, { d: o.d || 0, poudre: o.p || 0, t: o.t || 0, al: o.am ?? 1 }); BLluge(c1, y, z, 1, { al: o.a1 ?? 1 }); BLluge(c2, y, z, 2, { al: o.a2 ?? 1 }); return Q;
}
/* the snowy forest behind; d = metres travelled by the snowmobile, cam = [m, y, z] */
const BLdecor = ([m, y, z], d, al, o = {}) => B2.foret(d - m / z + 60, z, y, al, { h: .55, ...o });
/* the camera: the whole, close to the second sled, close to the first one */
const BLV = v => v ? { tout: [3.28, .95, 1.27], s2: [9.76, .95, 2.0], s1: [6.74, .95, 2.0] } : { tout: [5.4, -.15, 2.1], s2: [12.85, -.15, 2.75], s1: [9.33, -.15, 2.75] };
const BLcam = (A, B, k) => A.map((a, i) => L(a, B[i], ez(cl(k))));
/* a dashed line around what we have chosen to look at */
function BLrond(x0, y0, x1, y1, al, o = {}) { if (al < .01) return; const r = o.r || .3, P = []; for (const [x, y, a] of [[x1 - r, y1 - r, 0], [x0 + r, y1 - r, 1], [x0 + r, y0 + r, 2], [x1 - r, y0 + r, 3]]) for (let n = 0; n <= 5; n++) { const b = (a + n / 5) * Math.PI / 2; P.push([x + r * Math.cos(b), y + r * Math.sin(b)]); } if (o.fond !== 0) D.ligne(P, '#ffffff', .19, al * .85, { ferme: 1 }); D.ligne(P, BLcb, .095, al, { ferme: 1, tirets: 1 }); }
const BLcadre = (Q, i, j, al) => { const z = Q.z, c = [0, Q.c1, Q.c2]; BLrond(c[i] - 1.02 * z, Q.y - .14 * z, c[j] + 1.00 * z, Q.y + 1.24 * z, al, { r: .16 * z }); };
/* newtons to units: the arrows grow with the picture */
const BLe = z => .0069 * z;
/* a horizontal arrow of N newtons with its value */
function BLfl(x, y, l, c, al, txt, s, o = {}) { if (al < .01) return; Dc.vec(x, y, l, 0, c, { al, w: o.w || .17 }); if (txt) Dc.mot(txt, x + l / 2 + (o.dx || 0), y + (o.dy ?? s * 1.0), s, al * (o.kt ?? 1), { c: o.ct || c, w: 780 }); }
/* a force as a bar that starts at x; e = units for one newton */
function BLbarre(x, y, l, h, c, nom, val, al, s, o = {}) {
  if (al < .01) return; if (l > .03) D.plaque(x + l / 2, y, l, h, c, al, .05); if (nom) D.big(nom, o.mil ? x + l / 2 : x, y + (o.sous ? -h * .5 - s * .82 : h * .5 + s * .82), s, al, { al: o.mil ? undefined : 'left', c: o.ct || c, w: 740 });
  if (val) { const q = o.sv || s * 1.12, W = val.length * q * .56; if (l > W + .12 || o.mil) D.big(val, x + l / 2, y, q, al, { c: '#ffffff', w: 780, note: false }); else D.big(val, x + l + .2, y, q, al, { al: 'left', c: o.ct || c, w: 780 }); }
}
/* a rope seen from close in a round window; n = number of broken fibres */
function BLloupe(x, y, r, al, t, n = 0, c = BLgris) {
  if (al < .01) return; D.groupe(al, () => {
    D.ball_([x, y], r + .10, '#ffffff', 1); D.coupe(() => { D.g.beginPath(); D.g.arc(D.X(x), D.Y(y), r * D.u, 0, 7); }, () => {
      D.plaque(x, y, 2.2 * r, 2.2 * r, '#d5e6f5', 1, 0); D.plaque(x, y - r * .8, 2.2 * r, r * .9, '#eef5fc', 1, 0); const e = r * .25, B = y + .012 * r * Math.sin(t * 19), pas = e * .86;
      D.plaque(x, B, 2.3 * r, 2 * e, '#8a6230', 1, 0); for (let i = -7; i <= 7; i++) { const X = x + i * pas, P = []; for (let j = 0; j <= 8; j++) { const u = j / 8 - .5; P.push([X + u * e * 2.1 + Math.sin(u * 3.14) * e * .25, B + u * 1.86 * e]); } D.ligne(P, '#c99a58', e * .66, 1); D.ligne(P.map(([a, b]) => [a - e * .13, b + e * .03]), '#ecca94', e * .17, 1); }
      for (let i = 0; i < n; i++) { const X = x + (hasard(i + 3) - .5) * r * .8, s = i % 2 ? -1 : 1, l = r * (.26 + .22 * hasard(i + 11)), q = i % 3 ? 1 : -1; D.ligne([[X, B + s * e * .8], [X + q * l * .3, B + s * (e + l * .55)], [X + q * l * .8, B + s * (e + l * .8)], [X + q * l * 1.2, B + s * (e + l * .62)]], '#a87a3c', r * .035, 1); }
    }); D.ring(x, y, r + .05, 1, c, .09);
  });
}
/* the dial that says that time runs slowly */
const BLralenti = (v, al, y) => Dc.mot(_BL('au ralenti', 'slow motion'), v ? -5.25 : -10.05, y ?? (v ? 5.35 : 3.78), v ? .40 : .44, al, { al: 'left', c: BLgris, w: 650 });
const _BL = (f, e) => LG === 'en' ? e : f;
/* a check mark */
const BLjuste = (x, y, s, k) => D.ligne([[x - .5 * s, y], [x - .12 * s, y - .42 * s], [x + .62 * s, y + .52 * s]], '#12884f', .20 * s, k > 0 ? 1 : 0, { k });

/* the storage room of the two boxes. d = metres travelled */
function BLsalle(y, z, d, al) {
  if (al < .01) return; D.groupe(al, () => {
    const b = D.bords, l = b.l - .4, r = b.r + .4, h = b.h + .4, m = (l + r) / 2, W = r - l, pas = 3.0 * z; D.plaque(m, (y + h) / 2, W, h - y, '#eaf0ee', 1, 0);
    for (let n = Math.floor((l + d * z) / pas) - 1; n * pas - d * z < r + pas; n++) { const X = n * pas - d * z; D.plaque(X, (y + h) / 2, .10 * z, h - y, '#d5dfdd', 1, 0); const a = X + pas / 2, w = 1.5 * z, e = 1.0 * z, c = y + 2.0 * z; D.plaque(a, c, w + .14 * z, e + .14 * z, '#ffffff', 1, .03); D.plaque(a, c, w, e, '#cfe5f8', 1, 0); D.plaque(a, c, .05 * z, e, '#ffffff', 1, 0); D.plaque(a, c, w, .04 * z, '#ffffff', 1, 0); }
    D.plaque(m, y + .34 * z, W, .68 * z, '#bfd3cf', 1, 0); D.plaque(m, y + .69 * z, W, .05 * z, '#a7bdb9', 1, 0); D.plaque(m, y + .04 * z, W, .08 * z, '#93aaa6', 1, 0); Dc.sol(y, 'beton', 1, { dx: d, z });
  });
}
const BLpied = u => { u = mod(u, 1); if (u < .55) return [L(.32, -.38, u / .55), 0]; const v = (u - .55) / .45; return [L(-.38, .32, ez(v)), .13 * Math.sin(v * Math.PI)]; };
/* someone who pushes the face X to the right, hands at 0.95 m */
function BLpousseur(X, y, z, k, d) { const h = L(.60, .70, k), A = d > 0 ? BLpied(d / 1.27 + .141) : [h - .60, 0], B = d > 0 ? BLpied(d / 1.27 + .641) : [h - 1.05, 0]; return Dc.perso(X - h * z, y, z, { qui: 3, manches: 1, hanche: [0, L(.82, .79, k)], pieds: [A, B], pose: { t: L(14, 28, k), te: L(-6, -17, k) }, mains: [[h - .03, .98], [h - .03, .90]] }); }
/* a box on a plate with wheels; (x, y) = the floor under its middle */
function BLboite(x, y, z, w, h, d, al = 1) { D.groupe(al, () => { Dc.ombre(x, y, w * 1.05 * z); for (const s of [-1, 1]) { D.ball_([x + s * .36 * w * z, y + .065 * z], .065 * z, '#2b3040', 1); const a = -d / .065; D.ligne([[x + s * .36 * w * z - .045 * z * Math.cos(a), y + .065 * z - .045 * z * Math.sin(a)], [x + s * .36 * w * z + .045 * z * Math.cos(a), y + .065 * z + .045 * z * Math.sin(a)]], '#aab2c4', .02 * z); } D.plaque(x, y + .15 * z, w * z, .06 * z, '#7d879c', 1, .02 * z); Dc.caisse(x, y + .18 * z, w * z, h * z, {}); }); return { g: x - w / 2 * z, d: x + w / 2 * z, haut: y + (.18 + h) * z, y1: y + (.18 + h / 2) * z }; }

/* the bench of the lab: a table that ends at r, a cart, a pulley and a hanging mass. c = { x0, y (top of the table), w (cart), r, sol }, s = units travelled */
const BLB = v => v ? { x0: -3.55, y: 2.0, w: 2.2, r: 1.55, sol: -1.9, wm: .78 } : { x0: -7.4, y: .55, w: 2.5, r: -1.35, sol: -4.0, wm: .92 };
function BLbanc(c, s, al = 1, o = {}) {
  const { x0, y, w, r, sol, wm } = c, X = x0 + s, R = .17 * w, yc = y + .225 * w, px = r + .16 * w + R * .2, py = yc - R, xm = px + R, yh = y - .22 * w - s, h = wm * .92, Q = { X, y, w, xm, yh, yb: yh - .42 * wm - h, ym: yh - .42 * wm - h / 2, wm, nez: X + .5 * w, dos: X - .5 * w, yc, px, py, R }; if (al < .01) return Q;
  D.groupe(al, () => {
    const b = D.bords; if (o.mur !== 0) { D.plaque((b.l + b.r) / 2, 0, b.r - b.l + 1, b.h - b.b + 1, '#e3ebf5', 1, 0); D.plaque((b.l + b.r) / 2, (sol + b.b) / 2 - .3, b.r - b.l + 1, sol - b.b + .6, '#cfd6e2', 1, 0); D.plaque((b.l + b.r) / 2, sol + .09, b.r - b.l + 1, .18, '#b9c4d6', 1, 0); }
    const l = o.l ?? b.l - .5; for (const x of [r - .5, l + 1.3]) D.plaque(x, (sol + y) / 2 - .15, .30, y - sol - .3, '#a66b35', 1, .02); D.plaque((l + r) / 2, y - .42, r - l, .20, '#b5793f', 1, .02); D.plaque((l + r) / 2, y - .17, r - l, .34, '#d9a467', 1, .03); D.ligne([[l, y - .04], [r - .04, y - .04]], '#f3d3a2', .06, 1);
    D.ligne([[r - .05, y - .12], [px, y - .12], [px, py]], '#59607a', .07 * w, 1); D.plaque(r - .12, y + .10 * w, .12 * w, .20 * w, '#e58a9a', 1, .03);
    const P = [[X + .5 * w, yc], [px, yc]]; for (let i = 1; i <= 8; i++) { const a = Math.PI / 2 * (1 - i / 8); P.push([px + R * Math.cos(a), py + R * Math.sin(a)]); } P.push([xm, yh]); D.ligne(P, '#2b3350', .055, 1);
    Dc.poulie(px, py, R, s / R, 1); Dc.chariot(X, y, w, {}); D.plaque(X - .02 * w, y + .43 * w, .62 * w, .17 * w, '#6b7386', 1, .02 * w); D.plaque(X - .02 * w, y + .44 * w, .60 * w, .13 * w, '#b9c1cf', 1, .02 * w); Dc.masse(xm, yh, wm, { h });
  }); return Q;
}
/* a hand that holds the back of the cart, then lets go */
const BLmain = (Q, k, al = 1) => { if (al > .01) B4.pince(Q.dos + .02 - .10 * k, Q.y + .30 * Q.w + .12 * k, Q.w * 2.6, k, { sens: -1, al, peau: '#c98d62', manche: '#12884f' }); };

/* two masses on a pulley. c = { x, y (axle), R, yh (hooks at the start), w: [left, right] }, s = how far the left one has gone down */
const BLA = v => v ? { x: -3.05, y: 4.15, R: .75, yh: 1.90, w: [1.32, 1.20], e: .72 } : { x: -5.5, y: 2.62, R: .80, yh: .42, w: [1.28, 1.14], e: .72 };
function BLatwood(c, s, al = 1, o = {}) {
  const { x, y, R, yh, w } = c, H = w.map(q => q * .98), Y = [yh - s, yh + s], Q = { x: [x - R, x + R], Y, yb: [0, 1].map(i => Y[i] - .42 * w[i] - H[i]), ym: [0, 1].map(i => Y[i] - .42 * w[i] - H[i] / 2) }; if (al < .01) return Q;
  D.groupe(al, () => { const b = D.bords; D.plaque(x, y + R + .52, 5.2 * R, .26, '#8a93a8', 1, .03); D.plaque(x, y + R + .43, 5.2 * R, .06, '#b9c1cf', 1, .02); D.ligne([[x, y + R + .4], [x, y]], '#59607a', .14, 1); for (const i of [0, 1]) D.ligne([[Q.x[i], y], [Q.x[i], Y[i]]], '#2b3350', .055, 1); const P = []; for (let i = 0; i <= 12; i++) { const a = Math.PI * i / 12; P.push([x + R * Math.cos(a), y + R * Math.sin(a)]); } D.ligne(P, '#2b3350', .055, 1); Dc.poulie(x, y, R, -s / R, 1); for (const i of [0, 1]) Dc.masse(Q.x[i], Y[i], w[i], { h: H[i], txt: o.txt === 0 ? 0 : [BLkg(.3, 2), BLkg(.2, 2)][i], size: .25 * w[i] }); });
  return Q;
}

/* the picture of the list */
function BLimage() { const cam = [5.95, -3.4, 2.32], [m, y, z] = cam; BLdecor(cam, 31.5, 1); const Q = BLtrain(m, y, z, { d: 31.5, t: 3.1, p: .45 }); BLcadre(Q, 2, 2, 1); BLfl(Q.h1[0], y + .30 * z, 2.35, BLcF, 1, '150 N', .92, { w: .34, dy: 1.05 }); BLfl(Q.h2[0], y + .30 * z, .98, BLcT, 1, '60 N', .92, { w: .34, dy: 1.05, dx: .30, ct: BLcTt }); }

function creerFilm({ at, SC, _, LG }) {
  const { vu, scn, lab, C, P } = Dc;
  const ici = (i, t) => { const s = SC[i].t0; return { v: D.v, s, al: scn(t, s), T: (j, m, p = 0) => at(i, j, m) + p, k: (j, m, d = .3, e = .2) => seg(t, at(i, j, m) - d, at(i, j, m) + e), b: j => SC[i].beats[j].t0 }; };
  const FT = 'F~T~', ac = v => ({ t: BLac(v), c: BLcat, w: 780 }), or = s => ({ t: s, c: BLcTt, w: 780 }), ro = s => ({ t: s, c: BLcF, w: 780 }), re = s => ({ t: s, c: BLcr, w: 780 });
  const avant = () => _('corde avant', 'front rope'), milieu = () => _('corde du milieu', 'middle rope'), fro = () => _('frottement', 'friction');
  const flocons = (t, al) => { const b = D.bords, W = b.r - b.l + 1, H = b.h - b.b + 1; for (let i = 0; i < 46; i++) { const q = .45 + .5 * hasard(i + 9); D.ball_([b.l + mod(hasard(i) * W - t * .35 * q + .25 * Math.sin(t * .9 + i), W), b.h + .5 - mod(hasard(i + 60) * H + t * .75 * q, H)], .045 + .055 * q, '#ffffff', al * .95); } };
  return {
    /* which rope breaks first? */
    0(t) {
      const { v, s, al, T, k, b } = ici(0, t), cam = v ? [3.28, -3.35, 1.27] : [5.6, -3.05, 2.2], [m, y, z] = cam, d = 4.2 * (t - s); BLdecor(cam, d, al, v ? { h: .7 } : {}); const Q = BLtrain(m, y, z, { d, t, p: .5 }), x1 = m - 1.95 * z, x2 = m - 4.62 * z, kc = k(1, 'cordes', .5, .2), s1 = v ? .44 : .50;
      const e0 = 1 - seg(t, b(1) - .3, b(1) + .1); lab(_('motoneige', 'snowmobile'), m, y + 2.0 * z, k(0, 'motoneige') * e0, P.rouge, s1); const kt = k(0, 'traineaux') * e0; lab(_('premier|traîneau', 'first|sled'), Q.c1 - .1 * z, y + 1.55 * z, kt, P.bleu, s1); lab(_('deuxième|traîneau', 'second|sled'), Q.c2 - .1 * z, y + 1.55 * z, kt, P.vert, s1);
      const r = v ? 1.72 : 1.35, Y = v ? 2.15 : 2.15, X1 = v ? 2.55 : x1 + .1, X2 = v ? -2.65 : x2, q = ez(kc); for (const [X, x] of [[X1, x1], [X2, x2]]) { D.ligne([[X, Y - r], [x, y + .42 * z]], BLgris, .07, q); BLloupe(X, Y, r * (.5 + .5 * q), q, t); }
      const yn = Y - r - (v ? .62 : .62); lab(avant(), X1 + (v ? .25 : 0), yn, k(1, 'cordes', 0, .5), P.blanc, s1); lab(milieu(), X2, yn, k(1, 'cordes', 0, .5), P.blanc, s1); const kq = k(1, 'casser', .4, .2); for (const X of [X1, X2]) Dc.mot('?', X, Y + r + (v ? .95 : .0) - (v ? 0 : 1.35), v ? 1.25 : 1.6, kq, { c: BLcr, w: 820 });
    },
    /* the whole */
    1(t) {
      const { v, s, al, T, k, b } = ici(1, t), cam = BLV(v).tout, [m, y, z] = cam, q = t - T(0, 'ensemble') + 1.2, u = BLu(q, 2.9), d = .75 * u * u, lent = seg(q, 2.9, 3.4); BLdecor(cam, d, al); const Q = BLtrain(m, y, z, { d, t: u, p: .55 * cl(q / .8) * (1 - .6 * lent) }), S = v ? .62 : .66;
      const ka = k(0, 'acc', .35, .2) * (1 - k(1, 'seul', .3, .1)); for (const c of [Q.c1, Q.c2]) Dc.vec(c - .55 * z, y + 1.34 * z, 1.05 * z, 0, BLca, { al: ka, k: ka, nom: 'a', size: v ? .56 : .62, w: v ? .17 : .20 });
      const kc = k(1, 'seul', .3, .3); BLcadre(Q, 2, 1, kc); lab(BLkg(100), (Q.c1 + Q.c2) / 2 + (v ? 0 : -2.2), y + 1.24 * z + (v ? .55 : .52), k(1, 'cent'), P.bleu, v ? .56 : .60);
      Dc.eq([{ t: BLkg(60), al: k(1, 'seul', -.4, .8) }, { t: ' + ', al: k(1, 'seul', -.8, 1.2) }, { t: BLkg(40), al: k(1, 'seul', -.8, 1.2) }, { t: ' = ', al: k(1, 'cent') }, { t: BLkg(100), c: BLcb, w: 780, al: k(1, 'cent') }], 0, v ? -.85 : -1.80, S, al);
      const kg = k(2, 'glacee', .3, .3); Dc.mot(_('frottement : presque 0 N', 'friction: almost 0 N'), (Q.c1 + Q.c2) / 2, y - (v ? .66 : .76), v ? .40 : .44, kg, { c: BLcf, w: 700 }); if (kg > 0) for (let i = 0; i < 7; i++) { const x = Q.c2 - z + hasard(i + 2) * 4.6 * z, e = (.5 + .5 * Math.sin(t * 3 + i * 2)) * .16, Y = y - .10 - hasard(i + 30) * .2; D.ligne([[x - e, Y], [x + e, Y]], '#ffffff', .05, kg); D.ligne([[x, Y - e], [x, Y + e]], '#ffffff', .05, kg); }
      const kf = k(2, 't150', .5, .1); BLfl(Q.h1[0], y + .30 * z, 150 * BLe(z), BLcF, kf, BLq(150), v ? .50 : .58, { dy: v ? .52 : .56, dx: v ? .06 : .08, w: v ? .17 : .20 });
      const X = v ? 0 : 0, Y = v ? -2.65 : -3.12; Dc.eq([{ t: 'a', c: BLcat, w: 780 }, ' = ', { f: [ro(BLq(150)), { t: BLkg(100), c: BLcb, w: 780 }] }, { t: ' = ', al: k(3, 'a15') }, { b: [ac(1.5)], c: P.orange, al: k(3, 'a15') }], X, Y, v ? .74 : .78, al * k(3, 'divise', .4, .2));
      const k2 = k(3, 'a15', .2, .3); Dc.vec((Q.c1 + Q.c2) / 2 + (v ? -.7 : -.35), y + 1.24 * z + (v ? 1.45 : .52), 1.4, 0, BLca, { al: k2, k: k2, w: v ? .17 : .20 }); Dc.mot(BLac(1.5), (Q.c1 + Q.c2) / 2 + (v ? 0 : 1.35), y + 1.24 * z + (v ? 2.0 : .52), v ? .50 : .56, k2, { c: BLcat, w: 780, al: v ? undefined : 'left' }); BLralenti(v, lent * .9);
    },
    /* the second sled alone */
    2(t) {
      if (!D.v && D.toile.width === 1200 && D.toile.height === 675) return BLimage();
      const { v, s, al, T, k, b } = ici(2, t), V = BLV(v), kz = seg(t, b(0) + .15, b(0) + 1.5), kr = seg(t, b(2) - .35, b(2) + .75), c = kz * (1 - kr), cam = BLcam(V.tout, V.s2, c), [m, y, z] = cam, u = 2.9 + (t - s) * .05, d = .75 * u * u, g = 1 - .78 * ez(c); BLdecor(cam, d, al); const Q = BLtrain(m, y, z, { d, t: u, p: .22, am: g, a1: g, r1: g }), S = v ? .60 : .74;
      const kc = k(0, 'deuxieme', .1, .5) * (1 - kr); BLcadre(Q, 2, 2, kc); const kT = k(0, 'corde', .4, .2), kv = Math.max(k(1, 't60', .25, .1) * (1 - kr), 0); BLfl(Q.h2[0], y + .30 * z, 60 * BLe(z) * (kr > 0 ? 1 : 1), BLcT, kT * (1 - kr), kv > 0 ? BLq(60) : '?', v ? .56 : .62, { ct: BLcTt, w: .20, dy: v ? .62 : .66 });
      const ka = k(1, 'a15', .3, .2) * (1 - kr); Dc.vec(Q.c2 - .62 * z, y + 1.24 * z + (v ? .42 : .42), 1.5, 0, BLca, { al: ka, k: ka, w: .20 }); Dc.mot(BLac(1.5), Q.c2 - .62 * z + 1.72, y + 1.24 * z + .42, v ? .52 : .58, ka, { al: 'left', c: BLcat, w: 780 });
      const e1 = al * k(1, 'm40', .2, .3) * (1 - kr); Dc.eq([or(FT), ' = ', { t: BLkg(40), w: 780 }, { t: ' × ', al: k(1, 'a15') }, { ...ac(1.5), al: k(1, 'a15') }, { t: ' = ', al: k(1, 't60', .25, .1) }, { b: [or(BLq(60))], c: P.or, al: k(1, 't60', .25, .1) }], 0, v ? -1.35 : -2.35, S, e1);
      if (kr > .5) { const k1 = k(2, 'f150', .4, .2), k2 = k(2, 'f150', -.5, 1.0), e = v ? .056 : .052, x = v ? -4.2 : -3.9, h = v ? .74 : .66, Y = v ? [-1.0, -2.75] : [-1.90, -3.30], sz = v ? .46 : .48; BLfl(Q.h1[0], y + .30 * z, 150 * BLe(z), BLcF, k1, '', 1, { w: v ? .17 : .20 }); BLfl(Q.h2[0], y + .30 * z, 60 * BLe(z), BLcT, k2, '', 1, { w: v ? .17 : .20 });
        BLbarre(x, Y[0], 150 * e * k1, h, BLcF, avant(), k1 > .6 ? BLq(150) : 0, k1, sz, { sv: sz * 1.3 }); BLbarre(x, Y[1], 60 * e * k2, h, BLcT, milieu(), k2 > .6 ? BLq(60) : 0, k2, sz, { sv: sz * 1.3, ct: BLcTt });
        const kp = k(2, 'premiere', .3, .3), r = v ? 1.35 : 1.22, X = v ? .8 : Q.m - 1.95 * z, Yl = v ? 4.05 : 2.80, n = Math.floor(9 * seg(t, T(2, 'premiere'), T(2, 'premiere') + 2.2)); D.ligne([[X, Yl - r], [Q.m - 1.95 * z, y + .42 * z]], BLcr, .08, kp); BLloupe(X, Yl, r * (.6 + .4 * kp), kp, t, n, BLcr); }
      BLralenti(v, .9 * al);
    },
    /* the first sled must agree */
    3(t) {
      const { v, s, al, T, k, b } = ici(3, t), V = BLV(v), c = seg(t, b(0) + .1, b(0) + 1.3), cam = BLcam(V.tout, V.s1, c), [m, y, z] = cam, u = 2.9 + (t - s) * .05, d = .75 * u * u, g = 1 - .72 * ez(c), kp = k(1, 'pareil', .4, .3); BLdecor(cam, d, al); const Q = BLtrain(m, y, z, { d, t: u, p: .2, am: g, a2: L(g, .8, kp) }), w = .20, sz = v ? .56 : .62;
      BLcadre(Q, 1, 1, k(0, 'premier', .1, .5)); const e = BLe(z), H = y + .30 * z; BLfl(Q.h1[0], H, 150 * e, BLcF, k(0, 't150', .4, .2), BLq(150), sz, { w, dy: v ? .62 : .66 });
      const kr = k(1, 'retient', .3, .2), kv = k(1, 't60', .25, .1); BLfl(Q.b1[0], y + .27 * z, -60 * e, BLcT, kr, kv > 0 ? BLq(60) : '', sz, { ct: BLcTt, w, dy: v ? -.60 : .62, kt: kv, dx: v ? -.28 : .24 }); BLfl(Q.h2[0], H, 60 * e, BLcT, kp, BLq(60), sz, { ct: BLcTt, w, dy: v ? .62 : .62, dx: v ? 0 : -.24, kt: kp });
      const S = v ? .66 : .74, X = v ? 0 : -4.9, Y1 = v ? -1.25 : -2.40, Y2 = v ? -3.3 : -2.40; Dc.eq([ro(BLq(150)), ' − ', or(BLq(60)), ' = ', { b: [re(BLq(90))], c: P.rouge }], X, Y1, S, al * k(2, 'r90', .3, .2));
      const ka = k(2, 'a15', .8, -.3); Dc.eq([{ t: 'a', c: BLcat, w: 780 }, ' = ', { f: [re(BLq(90)), BLkg(60)] }, { t: ' = ', al: k(2, 'a15') }, { b: [ac(1.5)], c: P.orange, al: k(2, 'a15') }], v ? -.35 : 3.6, Y2, S, al * ka); BLjuste(v ? 4.55 : 8.9, Y2, v ? .95 : 1.1, k(2, 'juste', .2, .3)); BLralenti(v, .9 * al);
    },
    /* with friction */
    4(t) {
      const { v, s, al, T, k, b } = ici(4, t), V = BLV(v), c = seg(t, b(2) - .2, b(2) + 1.0), cam = BLcam(V.tout, V.s2, c), [m, y, z] = cam, u = 2.9 + (t - s) * .05, d = .5 * u * u, g = 1 - .78 * ez(c); BLdecor(cam, d, al, { ciel: 'gris' }); const Q = BLtrain(m, y, z, { d, t: u, p: .15, am: Math.min(g, L(1, .55, k(1, 't198', .5, 0))), a1: g, r1: g }); flocons(t, al);
      const w = v ? .17 : .20, sz = v ? .46 : .52, e = BLe(z), yf = y + .055 * z, e1 = 1 - seg(t, b(2) - .3, b(2) + .1), k0 = k(0, 'f98', .5, .1), k5 = k(0, 'f39', 1.3, -.8), k3 = k(0, 'f39', .3, .2), kF = k(1, 't198', .4, .2) * e1;
      BLcadre(Q, 2, 1, k(0, 'collante', .4, .6) * e1); const F1 = Math.max(k0, k5) * e1, F2 = k0; BLfl(Q.c1 - .78 * z, yf, -58.8 * e, BLcf, F1, k5 > 0 ? BLq(59) : '', sz, { w, dy: v ? -.60 : -.80, kt: k5 }); if (e1 > 0) BLfl(Q.c2 - .78 * z, yf, -39.2 * e, BLcf, F2 * e1, k3 > 0 ? BLq(39) : '', sz, { w, dy: v ? -.60 : -.80, dx: v ? .42 : 0, kt: k3 });
      BLfl(Q.h1[0], y + .30 * z, 198 * e, BLcF, kF, kF > 0 ? BLq(198) : '', v ? .50 : .58, { w, dy: v ? .52 : .56, dx: v ? -.2 : -.35 });
      const x = v ? -5.15 : -9.4, E = v ? .042 : .044, h = v ? .74 : .66, S = v ? .42 : .46, Y = v ? [-1.1, -2.80] : [-2.10, -3.50], o = { sv: S * 1.3 }, kb = k0 * e1;
      BLbarre(x, Y[1], 58.8 * E * kb, h, BLcf, _('frottement : 98 N', 'friction: 98 N'), k5 > .6 ? BLq(59) : 0, kb, S, { ...o, mil: 0 }); BLbarre(x + 58.8 * E, Y[1], 39.2 * E * kb, h, '#8a4320', '', k3 > .6 ? BLq(39) : 0, kb, S, o); BLbarre(x, Y[0], 198 * E * ez(kF), h, BLcF, _('traction', 'pull'), kF > .7 ? BLq(198) : 0, kF, S, o);
      const kl = k(1, 'r100', .4, .2) * e1; if (kl > 0) { D.ligne([[x + 198 * E, Y[0] - h / 2], [x + 198 * E, Y[1] + h / 2]], BLcF, .06, kl, { tirets: 1 }); BLbarre(x + 98 * E, Y[1], 100 * E * ez(kl), h, BLcr, _('ce qui reste', 'what is left'), kl > .7 ? BLq(100) : 0, kl, S, o); }
      Dc.eq([{ t: 'a', c: BLcat, w: 780 }, ' = ', { f: [re(BLq(100)), BLkg(100)] }, ' = ', { b: [ac(1)], c: P.orange }], v ? 0 : 5.2, v ? -4.55 : -2.75, v ? .66 : .74, al * e1 * k(1, 'a1', .4, .2));
      if (c > .4) { const kc = seg(t, b(2) + .5, b(2) + 1.1), q1 = k(2, 'accelerer', .5, .1), q2 = k(2, 'vaincre', .6, 0), q3 = k(2, 't79', .4, .1), E2 = v ? .086 : .098, x2 = v ? -5.0 : -9.4; BLcadre(Q, 2, 2, kc); BLfl(Q.c2 - .78 * z, yf, -39.2 * e, BLcf, q2, BLq(39), v ? .52 : .58, { w: .20, dy: v ? -.72 : -.92 }); BLfl(Q.h2[0], y + .30 * z, 79 * e, BLcT, kc, q3 > 0 ? BLq(79) : '?', v ? .56 : .62, { w: .20, ct: BLcTt, dy: v ? .62 : .66 });
        BLbarre(x2, Y[0], 40 * E2 * q1, h, BLcr, _('accélérer', 'speed up'), q1 > .7 ? BLq(40) : 0, q1, S, o); BLbarre(x2 + 40 * E2, Y[0], 39 * E2 * q2, h, BLcf, fro(), q2 > .7 ? BLq(39) : 0, q2, S, o); BLbarre(x2, Y[1], 79 * E2 * q3, h, BLcT, milieu(), q3 > .7 ? BLq(79) : 0, q3, S, { ...o, ct: BLcTt });
        Dc.eq([or(FT), ' = ', { f: ['', ''] }].slice(0, 2).concat([{ t: BLkg(40) }, ' × ', ac(1), ' + ', { t: BLq(39), c: BLcf, w: 780 }]), v ? 0 : 4.6, v ? -4.35 : -2.15, v ? .56 : .62, al * q3); if (!v) Dc.eq(['= ', { b: [or(BLq(79))], c: P.or }], 4.6, -3.35, .74, al * q3); }
      BLralenti(v, .9 * al);
    },
    /* two boxes that touch */
    5(t) {
      const { v, s, al, T, k, b } = ici(5, t), z = v ? 1.95 : 2.75, y = v ? .55 : -2.35, X = v ? -1.15 : -5.35, q = t - T(0, 'p45') + .35, u = BLu(q, 1.25, .05), d = .75 * u * u; BLsalle(y, z, d, al); const w1 = 1.02, h1 = .86, w2 = .74, h2 = .60, c1 = X + w1 / 2 * z, c2 = c1 + (w1 + w2) / 2 * z; BLpousseur(X, y, z, cl(q / .3 + .6), d); const B = BLboite(c2, y, z, w2, h2, d), A = BLboite(c1, y, z, w1, h1, d), e = .0205 * z, S = v ? .52 : .60;
      D.big(BLkg(20), c1, y + .46 * z, .25 * z, 1, { w: 780, note: false }); const k10 = k(0, 'm10', .8, -.3); D.big(BLkg(10), c2, y + .34 * z, .22 * z, k10, { w: 780, note: false });
      BLfl(X + .04, y + 1.17 * z, 45 * e, BLcF, k(0, 'p45', .4, .1), BLq(45), S, { w: .22, dy: v ? .56 : .62 }); const kt = k(1, 't15', .6, 0), kv = k(1, 't15', .1, .2); BLfl(A.d, y + .62 * z, 15 * e, BLcT, kt, kv > 0 ? BLq(15) : '?', S, { w: .22, ct: BLcTt, dy: v ? .85 : .98, dx: v ? .42 : .5 });
      const px = v ? 0 : 6.15, pw = v ? 10.8 : 8.1, h1_ = v ? 5.25 : 7.7, ph = L(v ? 2.75 : 4.25, h1_, ez(k(2, 'donne', .9, -.4))), py = (v ? .05 : 3.95) - ph / 2, kp = k(1, 'a15', 1.4, -.8); D.carte(px, py, pw, ph, kp * al, '#ffffff'); const Z = v ? .60 : .66;
      Dc.eq([{ t: 'a', c: BLcat, w: 780 }, ' = ', { f: [ro(BLq(45)), BLkg(30)] }, ' = ', { b: [ac(1.5)], c: P.orange }], px, v ? -.80 : 2.85, Z * 1.05, al * k(1, 'a15', .5, .1)); Dc.eq([{ t: BLkg(10), w: 780 }, ' × ', ac(1.5), ' = ', { b: [or(BLq(15))], c: P.or }], px, v ? -2.05 : 1.0, Z, al * k(1, 't15', .5, .1));
      const x = v ? -4.95 : 2.55, E = v ? .22 : .16, h = v ? .66 : .72, sz = v ? .42 : .46, Y = v ? [-3.12, -4.05] : [-.75, -2.05], o = { sv: sz * 1.25 }, q1 = k(2, 'donne', .5, .1), q2 = k(2, 'reste', .4, .2); BLbarre(x, Y[0], 45 * E * ez(q1), h, BLcF, '', q1 > .7 ? BLq(45) : 0, q1, sz, o);
      if (q2 > 0) BLbarre(x, Y[1], 30 * E * ez(q2), h, BLcr, _('la première', 'the first one'), q2 > .7 ? BLq(30) : 0, q2, sz, { ...o, sous: 1 }); if (q1 > 0) BLbarre(x + 30 * E, Y[1], 15 * E * ez(q1), h, BLcT, _('la seconde', 'the second'), q1 > .7 ? BLq(15) : 0, q1, sz, { ...o, ct: BLcTt, sous: 1, mil: 1 }); BLralenti(v, .9 * al * seg(q, 1.25, 1.7));
    },
    /* a cart, a string, a pulley, a hanging mass */
    6(t) {
      const { v, s, al, T, k, b } = ici(6, t), c = BLB(v), zm = c.w / .22, q = t - T(1, 'p98') + .2, f = Math.min(q <= 0 ? 0 : .048 * q, .375), dep = .5 * 1.63 * f * f * zm, Q = BLbanc(c, dep, al), S = v ? .60 : .66, kf = seg(q, .0, .5); BLmain(Q, seg(q, -.1, .15), al * (1 - seg(q, .3, .9)));
      const sz = v ? .48 : .52; lab(BLkg(.5, 2), Q.X, Q.y + .60 * Q.w + (v ? .46 : .50), k(0, 'chariot'), P.bleu, sz); lab(BLkg(.1, 2), Q.xm + .5 * Q.wm + (v ? 1.22 : 1.36), Q.ym, k(0, 'suspendue'), P.or, sz); const kp = k(0, 'poulie') * (1 - seg(t, b(1) - .2, b(1) + .2)); D.ring(Q.px, Q.py, Q.R * 1.45, kp, BLcb, .10); Dc.mot(_('la poulie change|la direction du fil', 'the pulley changes the|direction of the string'), v ? 5.4 : Q.px + 1.1, Q.py + (v ? 1.55 : 1.35), v ? .42 : .48, kp, { al: v ? 'right' : 'left', c: BLcb, w: 700 });
      const tout = k(1, 'p98', 1.0, -.4) * (1 - seg(t, b(2) - .3, b(2))), seul = k(2, 'seul', .3, .3) * (1 - seg(t, b(3) - .3, b(3))), masse = seg(t, b(3), b(3) + .4), cad = (a, w) => w ? BLrond(Q.dos - .22, Q.y - .10, Q.nez + .22, Q.y + .60 * Q.w, a) : BLrond(Q.xm - .5 * Q.wm - .22, Q.yb - .2, Q.xm + .5 * Q.wm + .22, Q.yh + .12, a); cad(Math.max(tout, seul), 1); cad(Math.max(tout, masse), 0);
      const E = v ? 1.15 : 1.35, kg = k(1, 'p98', .4, .1); Dc.vec(Q.xm, Q.yb + .1, 0, -.98 * E, BLcg, { al: kg, w: .20 }); Dc.mot(BLq(.98, 2), Q.xm + .32, Q.yb - .62 * E, sz, kg, { al: 'left', c: BLcg, w: 780 });
      const kT = k(2, 'seul', -.3, .8), kv = k(2, 't82', .3, .1); Dc.vec(Q.nez + .04, Q.yc, .82 * E, 0, BLcT, { al: kT, w: .20 }); Dc.mot(kv > 0 ? BLq(.82, 2) : '?', Q.nez + .04 + .41 * E, Q.yc + (v ? .55 : .60), sz, kT, { c: BLcTt, w: 780 }); const k4 = k(3, 'moins', .5, .1); Dc.vec(Q.xm, Q.yh - .02, 0, .82 * E, BLcT, { al: k4, w: .20 }); Dc.mot(BLq(.82, 2), Q.xm + .32, Q.yh + .50 * E, sz, k4, { al: 'left', c: BLcTt, w: 780 });
      const px = v ? 0 : 5.75, e2 = 1 - seg(t, b(3) - .3, b(3)); Dc.eq([{ t: 'a', c: BLcat, w: 780 }, ' = ', { f: [{ t: BLq(.98, 2), c: BLcg, w: 780 }, BLkg(.6, 2)] }, { t: ' = ', al: k(1, 'a163') }, { b: [{ t: BLac(1.63, 2), c: BLcat, w: 780 }], c: P.orange, al: k(1, 'a163') }], px, v ? -3.05 : 2.55, S * 1.05, al * e2 * k(1, 'p98', -.2, .7)); Dc.eq([or(FT), ' = ', { t: BLkg(.5, 2), w: 780 }, ' × ', { t: BLac(1.63, 2), c: BLcat, w: 780 }], px, v ? -4.35 : .75, S * (v ? .95 : .92), al * e2 * k(2, 'seul', -.6, 1.1)); Dc.eq(['= ', { b: [or(BLq(.82, 2))], c: P.or }], px, v ? -5.2 : -.35, S, al * e2 * kv);
      if (e2 < 1) { const x = v ? -4.9 : 2.4, F = v ? 7.4 : 6.6, h = v ? .62 : .72, Y = v ? [-2.75, -4.05, -5.15] : [2.35, .55, -.95], o = { sv: sz * 1.2 }, k1 = seg(t, b(3) - .1, b(3) + .5), kd = k(3, 'vite', .8, -.2); BLbarre(x, Y[0], .98 * F * k1, h, BLcg, _('poids de la masse', 'weight of the mass'), BLq(.98, 2), k1, sz, o); BLbarre(x, Y[1], .82 * F * k4, h, BLcT, _('tension du fil', 'tension in the string'), k4 > .6 ? BLq(.82, 2) : 0, k4, sz, { ...o, ct: BLcTt });
        if (kd > 0) { D.ligne([[x + .98 * F, Y[0] - h / 2], [x + .98 * F, Y[1] - h / 2]], BLcg, .06, kd, { tirets: 1 }); D.plaque(x + .90 * F, Y[1], .16 * F * kd, h, BLcr, kd, .04); Dc.mot(v ? _('0,16 N : la masse accélère vers le bas', '0.16 N: the mass accelerates downward') : _('0,16 N : la masse|accélère vers le bas', '0.16 N: the mass|accelerates downward'), x + (v ? 4.9 : .98 * F), Y[2] + (v ? .1 : .3), v ? .40 : .50, kd, { al: v ? undefined : 'right', c: BLcr, w: 740 }); } }
      BLralenti(v, .9 * al * kf);
    },
    /* two hanging masses */
    7(t) {
      const { v, s, al, T, k, b } = ici(7, t), c = BLA(v), q = t - T(0, 'descend') + .3, f = BLu(q * .14, .19, .02), dep = Math.min(.55, .5 * 1.96 * f * f * 11); C2.paillasse(v ? -4.35 : -4.0, al); BLralenti(v, .9 * al * seg(q, .1, .5), v ? -3.8 : undefined); const Q = BLatwood(c, dep, al), E = c.e, sz = v ? .46 : .54;
      const kp = k(1, 'opposent', .5, .1), kT = k(3, 't235', .5, .1); [2.94, 1.96].forEach((N, i) => { Dc.vec(Q.x[i], Q.yb[i] + .1, 0, -N * E, BLcg, { al: kp, k: kp, w: .20 }); Dc.mot(BLq(N, 2), Q.x[i] + (i ? .32 : -.32), Q.yb[i] - N * E * .62, sz, kp, { al: i ? 'left' : 'right', c: BLcg, w: 780 }); Dc.vec(Q.x[i], Q.Y[i], 0, 2.35 * E, BLcT, { al: kT, k: kT, w: .20 }); Dc.mot(BLq(2.35, 2), Q.x[i] + (i ? .32 : -.32), Q.Y[i] + .72 * E, sz, kT, { al: i ? 'left' : 'right', c: BLcTt, w: 780 }); });
      const S = v ? .56 : .74, X = v ? 2.45 : 4.6, e3 = 1 - seg(t, b(3) - .3, b(3)); Dc.eq([{ t: BLq(2.94, 2), c: BLcg, w: 780 }, ' − ', { t: BLq(1.96, 2), c: BLcg, w: 780 }], X, v ? 4.35 : 3.0, S, al * e3 * k(1, 'd98', 1.2, -.7)); Dc.eq(['= ', { b: [re(BLq(.98, 2))], c: P.rouge }], X, v ? 3.35 : 1.95, S, al * e3 * k(1, 'd98', .3, .2));
      const ea = { al: k(2, 'a2', .3, .2) }; Dc.eq([{ t: 'a', c: BLcat, w: 780 }, ' = ', { f: [re(BLq(.98, 2)), BLkg(.5, 2)] }, ...(v ? [] : [{ t: ' ≈ ', ...ea }, { b: [ac(2)], c: P.orange, ...ea }])], X, v ? 1.75 : .25, S, al * e3 * k(2, 'a2', 1.0, -.5)); if (v) Dc.eq(['≈ ', { b: [ac(2)], c: P.orange }], X, .30, S, al * e3 * ea.al);
      const km = k(2, 'moins', .7, 0) * e3, xa = v ? 1.2 : 2.6, l = v ? .42 : .60; if (km > 0) { const ya = v ? -1.15 : -1.55, dy = v ? 1.35 : 1.15; Dc.mot(_('ici', 'here'), xa - .1, ya + .48, sz * .95, km, { al: 'left', c: BLcat, w: 700 }); Dc.vec(xa, ya, 1.96 * l * (v ? .95 : 1), 0, BLca, { al: km, w: .20 }); Dc.mot(_('en chute libre', 'in free fall'), xa - .1, ya - dy + .48, sz * .95, km, { al: 'left', c: BLcat, w: 700 }); Dc.vec(xa, ya - dy, 9.8 * l * (v ? .95 : 1), 0, BLca, { al: km, k: km, w: .20 }); }
      if (e3 < 1) { const x = v ? -.15 : 1.0, F = v ? 1.72 : 2.55, h = v ? .72 : .84, Y = v ? [3.3, 1.5, -.3] : [2.55, .75, -1.05], o = { sv: sz * 1.15 }, k1 = seg(t, b(3) - .1, b(3) + .6), kg = k(3, 'petit'), kG = k(3, 'grand'); BLbarre(x, Y[0], 1.96 * F * k1, h, BLcg, _('petit poids', 'small weight'), BLq(1.96, 2), k1, sz, o); BLbarre(x, Y[1], 2.35 * F * kT, h, BLcT, _('tension', 'tension'), kT > .6 ? BLq(2.35, 2) : 0, kT, sz, { ...o, ct: BLcTt }); BLbarre(x, Y[2], 2.94 * F * k1, h, BLcg, _('grand poids', 'large weight'), BLq(2.94, 2), k1, sz, o); D.ligne([[x + 1.96 * F, Y[0] - h * .5], [x + 1.96 * F, Y[1] - h * .5]], BLcg, .07, kg, { tirets: 1 }); D.ligne([[x + 2.35 * F, Y[1] - h * .5], [x + 2.35 * F, Y[2] + h * .5]], BLcTt, .07, kG, { tirets: 1 }); }
    },
    /* the whole first, then one part */
    bilan(t) {
      const { v, s, al, T, k, b } = ici('bilan', t), z = v ? .98 : 1.62, x = v ? -3.05 : -5.7, Y = v ? [3.05, -.05, -3.6] : [1.45, -1.35, -3.85], ligne = (y, a, l, r) => D.ligne([[l, y - .02], [r, y - .02]], '#c3d3e8', .07, a), xg = v ? -5.5 : -10.1, xd = v ? .9 : 1.2, S = v ? .56 : .86;
      const duo = (y, a, g) => { ligne(y, a, xg, xd); const c1 = x + 1.33 * z, c2 = x - 1.33 * z; Dc.corde([[c1 - .80 * z, y + .28 * z], [c2 + .87 * z, y + .30 * z]], a, { w: .09 }); const A = BLluge(c1, y, z, 1, { al: a * g, ombre: 0, txt: '' }), B = BLluge(c2, y, z, 2, { al: a, ombre: 0, txt: '' }); return { c1, c2, y, z, h1: A.av, b1: A.ar, h2: B.av }; };
      const a1 = seg(t, s, s + .5), a2 = seg(t, b(1) - .3, b(1) + .3), a3 = seg(t, b(2) - .3, b(2) + .3), Q = duo(Y[0], a1, 1), Xe = v ? 3.25 : 5.9, kr = k(0, 'resultante'); BLcadre(Q, 2, 1, k(0, 'tout', .2, .3)); Dc.vec(Q.h1[0], Q.h1[1], v ? 1.15 : 2.2, 0, BLcF, { al: kr, w: v ? .18 : .24 });
      Dc.eq([{ t: 'a', c: BLcat, w: 780 }, ' = ', { f: [{ t: _('F~rés~', 'F~net~'), c: BLcr, w: 780 }, { t: _('m~totale~', 'm~total~'), c: BLcb, w: 780 }] }], Xe, Y[0] + .55 * z, S, al * k(0, 'acc', .4, .2));
      if (a2 > 0) { const R = duo(Y[1], a2, .25), ki = k(1, 'isole', .2, .3); BLcadre(R, 2, 2, ki); Dc.vec(R.h2[0], R.h2[1], v ? .62 : 1.05, 0, BLcT, { al: k(1, 'tension', .4, .1), w: v ? .18 : .24 }); Dc.eq([or(FT), ' = ', { t: 'm', w: 780 }, { t: ' × ' }, { t: 'a', c: BLcat, w: 780 }], Xe, Y[1] + .55 * z, S, al * k(1, 'tension', .4, .2)); }
      if (a3 > 0) { const n = 5, zc = v ? .76 : 1.40, pas = 2.62 * zc, x0 = v ? 3.55 : 7.0, y = Y[2]; ligne(y, a3, xg, v ? 5.5 : 10.1); for (let i = 0; i < n; i++) { const X = x0 - i * pas, ki = seg(t, T(2, 'seulement') - .4 + i * .22, T(2, 'seulement') + i * .22); Dc.corde([[X + .87 * zc, y + .30 * zc], [X + 1.82 * zc, y + .28 * zc]], a3, { w: .08 }); BLluge(X, y, zc, i % 2 ? 1 : 2, { al: a3, ombre: 0, txt: '', W: .98, H: .60 }); Dc.vec(X + .87 * zc, y + .30 * zc, (n - i) * (v ? .20 : .33), 0, i ? BLcT : BLcF, { al: ki, w: v ? .17 : .23 }); }
        Dc.mot(_('chaque corde tire seulement ce qui est derrière elle', 'each rope pulls only what is behind it'), v ? 0 : 0, y + (v ? 1.35 : 1.92), v ? .38 : .52, k(2, 'suite', .6, 0), { c: BLcTt, w: 740 }); }
    }
  };
}
