/* The lab on Newton's second law. A cart of 0.600 kg in all (with the masses it carries and those on the hook) is pulled by the weight of the hook.
   Part A: the small masses of 10 g go from the cart to the hook, so the total stays the same. Part B: slabs of 200 g on the cart, 50 g on the hook. */
const LNg = 9.8, LNtot = .6, LNF = [1, 2, 3, 4, 5].map(n => n * .01 * LNg), LNA = [.16, .33, .48, .66, .82], LNM = [.4, .6, .8, 1, 1.2], LNB = [1.22, .82, .61, .49, .41], LNf = .06, LNS = [.06, .23, .38, .56, .72];
const LNcF = '#d8322a', LNca = '#c25000', LNcm = '#1a49bd', LNcf = '#a0522d', LNgris = '#5b6784', LNdist = (a, q) => .5 * a * Math.max(0, q) ** 2;

/* one brass disc of 10 g: (x, y) = the middle of its lower face */
function LNdisque(x, y, w, e, al = 1) { if (al < .01) return; D.plaque(x, y + e / 2, w, e, '#a87b1e', al, e * .2); D.plaque(x, y + e * .58, w * .96, e * .70, '#dcae40', al, e * .2); D.plaque(x - w * .26, y + e * .60, w * .13, e * .5, 'rgba(255,255,255,.6)', al, .01); }
/* the hook at the end of the string, with n discs. (x, y) = the end of the string, w = width of a disc. H = its length */
const LNH = w => w * 1.55;
function LNcrochet(x, y, n, w, al = 1) { if (al < .01) return; const H = LNH(w), e = w * .21; D.ring(x, y - w * .10, w * .10, al, '#59607a', w * .05); D.ligne([[x, y - w * .2], [x, y - H]], '#59607a', w * .09, al); D.plaque(x, y - H, w * .5, w * .10, '#3f475c', al, .02); for (let i = 0; i < n; i++) LNdisque(x, y - H + w * .05 + i * e, w, e, al); }
/* the cart: p slabs of 200 g, n small discs on its peg */
function LNcart(x, y, w, p, n, al = 1, o = {}) {
  if (al < .01) return; Dc.chariot(x, y, w, { al, txt: o.txt, size: o.size, c: o.c });
  for (let i = 0; i < p; i++) { const Y = y + (.39 + i * .105) * w; D.plaque(x - .12 * w, Y, .48 * w, .098 * w, '#6b7386', al, .015 * w); D.plaque(x - .12 * w, Y + .008 * w, .465 * w, .070 * w, i % 2 ? '#b3bccb' : '#c4ccd9', al, .012 * w); }
  if (o.tige !== 0) { D.ligne([[x + .32 * w, y + .34 * w], [x + .32 * w, y + .76 * w]], '#59607a', .028 * w, al); for (let i = 0; i < n; i++) LNdisque(x + .32 * w, y + (.342 + i * .068) * w, .27 * w, .066 * w, al); }
}
/* the place of the disc number i on the cart, and on the hook */
const LNsurC = (x, y, w, i) => [x + .32 * w, y + (.342 + i * .068) * w], LNsurH = (x, y, w, i) => [x, y - LNH(w) + w * .05 + i * w * .21];

/* the bench: a table, a track with a pulley at its end, the cart and the hook.
   c = { x0: middle of the cart at the start, y: top of the track, z: units for one metre, w: the cart, l: left end of the table, sol: the floor, D: metres the cart can travel, xs: the sensor }
   s = metres travelled. o.n, o.nc = small masses on the hook and on the cart, o.p = slabs, o.fil = 0 to 1: the string, o.am = opacity of the hook, o.onde = time: the sensor works, o.sale = 0 to 1: dust, o.lueur: a glow around what moves */
const LNr = c => c.x0 + c.D * c.z + .73 * c.w;
function LNbanc(c, s, al = 1, o = {}) {
  const { x0, y, z, w, l, sol } = c, r = LNr(c), X = x0 + s * z, hr = .15 * w, R = .19 * w, yc = y + .225 * w, px = r + .10 * w + R, py = yc - R, xm = px + R, yh = y - .30 * w - s * z, wd = .30 * w, yt = y - hr - .09 * w, e = .12 * w, fil = o.fil ?? 1, am = o.am ?? 1, h = .60 * w, xs = c.xs, Q = { X, y, w, xm, yh, wd, yb: yh - LNH(wd), px, py, R, r, yc, yt: yt - e - .04, nez: X + .55 * w, dos: X - .55 * w, xs, ys: y + h / 2 + .02, h, sol };
  if (al < .01) return Q; D.groupe(al, () => {
    for (const x of [l + .3, r - .32]) D.plaque(x, (sol + yt - e) / 2, .26, yt - e - sol, '#a66b35', 1, .02); D.plaque((l + r) / 2, yt - e - .06, r - l - .3, .16, '#b5793f', 1, .02); D.plaque((l + r) / 2, yt - e / 2, r - l, e, '#d9a467', 1, .03); D.ligne([[l + .04, yt - .03], [r - .04, yt - .03]], '#f3d3a2', .05, 1);
    for (const x of [l + .8 * w, r - .55 * w]) D.plaque(x, yt + .045 * w, .34 * w, .10 * w, '#59607a', 1, .02);
    Dc.rail([xs - .6 * h, y], [r + .05 * w, y], 1, { h: hr, n: Math.round((r - xs) / (.1 * z)) }); D.plaque(r - .105 * w, y + .095 * w, .15 * w, .19 * w, '#e58a9a', 1, .02);
    D.plaque((r + px) / 2, y - hr * .5, px - r + .05 * w, .075 * w, '#59607a', 1, .02); D.ligne([[px, y - hr * .5], [px, py]], '#59607a', .075 * w, 1);
    if (o.sale) for (let i = 0; i < 70; i++) { const q = hasard(i + 5), a = xs + h * .3 + hasard(i + 90) * (r - xs - h * .45); D.ball_([a, y + .02 + (q > .8 ? .05 : 0) * w], (.012 + .022 * q) * w, ['#8f7152', '#b59a78', '#6f573d', '#a3876a'][i % 4], o.sale); }
    if (o.lueur) { D.plaque(X, y + .30 * w, w * 1.30, .82 * w, 'rgba(255,193,32,.42)', o.lueur, .2 * w); D.plaque(xm, yh - LNH(wd) * .52, wd * 1.9, LNH(wd) * 1.35, 'rgba(255,193,32,.42)', o.lueur, .15 * w); }
    if (fil > 0) { const P = [[X + .55 * w, yc], [px, yc]]; for (let i = 1; i <= 8; i++) { const a = Math.PI / 2 * (1 - i / 8); P.push([px + R * Math.cos(a), py + R * Math.sin(a)]); } P.push([xm, yh]); const L_ = P.slice(1).map((q, i) => Math.hypot(q[0] - P[i][0], q[1] - P[i][1])), tot = L_.reduce((a, b) => a + b, 0) * fil, F = [P[0]]; let m = 0; for (let i = 0; i < L_.length; i++) { if (m + L_[i] >= tot) { F.push(mix(P[i], P[i + 1], (tot - m) / L_[i])); break; } F.push(P[i + 1]); m += L_[i]; } if (o.lueur) D.ligne(F, 'rgba(255,193,32,.42)', .22 * w, o.lueur); D.ligne(F, '#2b3350', Math.max(.045, .03 * w), 1); }
    Dc.poulie(px, py, R, s * z / R, 1); LNcart(X, y, w, o.p ?? 1, o.nc ?? 0, 1, { tige: o.nc == null ? 0 : 1 }); if (am > 0) LNcrochet(xm, yh, o.n ?? 5, wd, am);
    Dc.capteur(xs, y + h / 2 + .02, h, o.onde != null ? { t: o.onde, l: X - .5 * w - xs } : {});
  });
  return Q;
}
/* a hand that holds the back of the cart; k = 1: it lets go */
const LNmain = (Q, k, al = 1) => { if (al > .01) B4.pince(Q.x - .50 * Q.w - .10 * k, Q.y + .34 * Q.w + .12 * k, Q.w * 3.2, k, { sens: -1, al, peau: '#c98d62', manche: '#12884f' }); };

/* five tracks on a table. E = [[what is written at the left, length of the arrow, slabs, discs, acceleration, what is written at the right], ...], q = seconds since the start, fin = when the picture stops */
const LNL = v => v ? { Y: [4.72, 3.74, 2.76, 1.78, .80], w: .95, z: 3.35, X0: -2.50, l: -5.9, r: 5.9, g: -5.3, d: 5.35, s: .46 } : { Y: [2.78, 1.20, -.38, -1.96, -3.54], w: 1.28, z: 2.5, X0: -7.05, l: -11.6, r: -.12, g: -10.25, d: -.32, s: .48 };
function LNvoies(v, al, E, q, fin, o = {}) {
  const { Y, w, z, X0, l, r, g, d, s } = LNL(v), u = cl(q, 0, fin); C2.paillasse(v ? 5.55 : 3.98, al); const ka = o.ka || (() => 1), kf = o.kf ?? 1, kg = o.kg || (() => 1);
  return E.map(([gauche, f, p, n, a, droite], i) => {
    const y = Y[i], X = X0 + LNdist(a, u) * z, F = X + .56 * w; C2.voie(l, r, y, al, { pas: .1 * z, h: v ? .17 : .22 }); LNcart(X, y, w, p, n, al, { tige: o.tige ?? 0 }); D.ligne([[F, y + .225 * w], [F + .1, y + .225 * w]], '#2b3350', .05, al * kf);
    Dc.vec(F + .06, y + .225 * w, f, 0, LNcF, { al: al * kf, k: kf, w: v ? .15 : .17 }); Dc.mot(gauche, g, y + (v ? .24 : .32), s, al * kg(i), { al: 'left', w: 750, c: o.cg || LNcF }); if (droite) Dc.mot(droite, d, y + (v ? .24 : .32), s, al * ka(i), { al: 'right', w: 750, c: LNca }); return [d - (v ? .8 : .9), y + (v ? .24 : .32)];
  });
}
/* a sheet of paper on the table */
const LNfeuille = (x, y, w, h, al = 1) => { D.plaque(x + .06, y - .10, w, h, 'rgba(96,68,26,.26)', al, .05); D.plaque(x, y, w, h, '#fdfefe', al, .04); };
const LNf1 = v => v ? [0, -2.72, 11.0, 6.15] : [5.36, 0, 10.0, 8.3];
/* the three graphs: a against F, against m, against 1/m */
const LNga = (x, y, w, h, size, o = {}) => Dc.graphe({ x, y, w, h, xmax: .64, ymax: 1, xs: [0, .1, .2, .3, .4, .5], ys: [0, .5, 1], xt: 'F (N)', yt: 'a (m/s²)', size, fond: 0, ...o });
const LNgm = (x, y, w, h, size, o = {}) => Dc.graphe({ x, y, w, h, xmax: 1.3, ymax: 1.4, xs: [0, .4, .8, 1.2], ys: [0, .5, 1], xt: 'm (kg)', yt: 'a (m/s²)', size, fond: 0, ...o });
const LNgi = (x, y, w, h, size, o = {}) => Dc.graphe({ x, y, w, h, xmax: 2.8, ymax: 1.4, xs: [0, 1, 2], ys: [0, .5, 1], xt: '1 ÷ m (1/kg)', yt: 'a (m/s²)', size, fond: 0, ...o });
/* a dot that flies from one place to another */
const LNvole = (A, B, k, c, r) => { if (k <= 0) return; const e = ez(cl(k)), P = mix(A, B, e); D.ball(c, P[0], P[1] + Math.sin(e * Math.PI) * .7, r, Math.min(1, k * 4)); };
/* a wheel of the cart on the dusty track, seen from close: the middle of the window is (0, 0) */
function LNroue(W, H, t, o = {}) {
  const y = -H * .22, R = H * .40, a = (o.d || 0) / R; D.plaque(0, 0, W, H, '#e6eef4', 1, 0); D.plaque(0, (y - H / 2) / 2, W, y + H / 2, '#aab2c2', 1, 0); D.plaque(0, y - .09, W, .18, '#eef1f6', 1, 0);
  Dc.plume(0, y + R, R, { rot: -a }, (g, p) => { g.fillStyle = '#23222e'; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.fillStyle = '#c6ccd8'; g.beginPath(); g.arc(0, 0, .70, 0, 7); g.fill(); g.strokeStyle = '#8f98ab'; g.lineWidth = .12; for (let i = 0; i < 3; i++) { const b = i * Math.PI / 3; g.beginPath(); g.moveTo(Math.cos(b) * .62, Math.sin(b) * .62); g.lineTo(-Math.cos(b) * .62, -Math.sin(b) * .62); g.stroke(); } g.fillStyle = '#59607a'; g.beginPath(); g.arc(0, 0, .22, 0, 7); g.fill(); });
  if (o.sale) for (let i = 0; i < 60; i++) { const q = hasard(i + 11), x = mod(hasard(i + 300) * (W + 1) - (o.d || 0), W + 1) - W / 2 - .5, l = Math.abs(x) < R * .42 ? .35 : 1; D.ball_([x, y + (.05 + .09 * q) * l], (.05 + .10 * q) * l, ['#8f7152', '#b59a78', '#6f573d', '#a3876a'][i % 4], o.sale); }
  return { y, R };
}
/* the picture of the list */
function LNimage() {
  const c = { x0: -4.6, y: .85, z: 6.2, w: 2.7, l: -11.6, sol: -5.0, D: .60, xs: -9.3 }; B4.salle(c.sol, 1); LNfeuille(6.0, 2.05, 8.9, 7.0); const G = LNga(6.35, 1.75, 6.7, 4.9, .62, { xs: [], ys: [], xt: 'F', yt: 'a', xtx: .2, xty: .62 }); G.axes(1); G.trace(x => x / LNtot, LNgris, .54, 1, { w: .14 }); LNF.forEach((f, i) => G.point(f, f / LNtot, '#e86400', 1, .27)); const Q = LNbanc(c, .22, 1, { n: 5, onde: .55 }); Dc.vec(Q.xm, Q.yb - .15, 0, -1.9, LNcF, { w: .32 });
}
/* the picture of the exercise "nommer": 18 x 8 units */
const PLANCHES = { montage(d) { Dc.sur(d, () => { const c = { x0: -2.2, y: .25, z: 6.4, w: 3.2, l: -9.6, sol: -6, D: .5, xs: -7.4 }; B4.salle(c.sol, 1); LNbanc(c, .08, 1, { n: 4, nc: 1, onde: .4 }); }); } };

function creerFilm({ at, SC, _, LG }) {
  const { vu, scn, lab, C, P } = Dc, nb = (x, d) => Dc.nb(x, d), qu = (x, d, u) => Dc.q(x, d, u), FR = _('F~rés~', 'F~net~');
  const ici = (i, t) => { const s = SC[i].t0; return { v: D.v, s, al: scn(t, s), T: (j, m, p = 0) => at(i, j, m) + p, k: (j, m, d = .3, e = .2) => seg(t, at(i, j, m) - d, at(i, j, m) + e), b: j => SC[i].beats[j].t0 }; };
  const ton = (s, c) => ({ t: s, c, w: 750 }), boite = (s, c) => ({ b: [{ t: s, w: 750 }], c });
  const feuille = (v, al) => { const [x, y, w, h] = LNf1(v); LNfeuille(x, y, w, h, al); return { x, y, w, h }; };
  /* the graph on its sheet, at the right on a computer, at the bottom on a phone */
  const GA = v => v ? [.30, -3.35, 8.1, 3.35, .44] : [5.45, -.72, 7.7, 4.7, .46];
  const passe = (t, a, d = .45) => seg(t, a - d * .4, a + d * .6);
  /* the slope of a line, as a triangle with its two sides written */
  const triangle = (G, A, B, k, x, y, o = {}) => { if (k <= 0) return; G.pente(A, B, k, { c: '#7a3f00' }); const [a, b] = G.P(...A), [c, d] = G.P(...B); Dc.mot(x, (a + c) / 2 + (o.dx || 0), b - (o.ex ?? .36), o.size || .46, k, { c: o.cx || LNcF, w: 750 }); Dc.mot(y, c + .18, (b + d) / 2, o.size || .46, k, { c: LNca, w: 750, al: 'left' }); };

  return {
    /* the law on the board, then the cart that will test it */
    0(t) {
      const { v, al, T, k } = ici(0, t), c = v ? { x0: -1.75, y: -2.62, z: 2.75, w: 1.05, l: -5.0, sol: -4.85, D: .52, xs: -4.45 } : { x0: -5.0, y: -1.02, z: 3.6, w: 1.32, l: -8.9, sol: -3.95, D: .52, xs: -8.25 }, tl = T(1, 'capteur') + .75, q = t - tl, s = Math.min(c.D, LNdist(.82, q)), zp = c.z, xp = c.x0 - .92 * c.w;
      B4.salle(c.sol, al); const [bx, by, bw, bh] = v ? [0, 2.75, 10.2, 4.3] : [4.55, .85, 9.6, 5.0]; B4.tableau(bx, by, bw, bh, al); if (v) B4.etagere(3.75, -1.55, 3.0, al);
      const kf = k(0, 'force'), km = k(0, 'masse'), ka = k(0, 'acc'), kp = k(0, 'parole'), sz = v ? 1.25 : 1.35, x1 = bx - (v ? 4.2 : 4.0), yb = by + .25;
      const w1 = Dc.eq([{ v: FR, c: LNcF, w: 750 }, { t: ' = ', w: 700 }], x1, yb, sz, al * kf, { al: 'left', note: false }); const w2 = Dc.eq([{ t: 'm', c: LNcm, w: 750 }, { t: ' ', w: 700 }], x1 + w1, yb, sz, al * km, { al: 'left', note: false }); Dc.eq([{ v: 'a', c: LNca, w: 750 }], x1 + w1 + w2, yb, sz, al * ka, { al: 'left', note: false });
      if (kp > 0) D.big('?', bx + bw / 2 - 1.05, yb + .05, sz * (1.25 + .25 * Math.sin(Math.PI * kp)), al * kp, { c: '#7a4fd6', w: 800, note: false });
      Dc.perso(xp, c.sol, zp, { qui: 2, al, ombre: 0, pose: 'debout', mains: [[(c.x0 - .40 * c.w - xp) / zp - .02 * cl(q * 3), (c.y + .36 * c.w - c.sol) / zp + .02 * cl(q * 3)], null], coude: -1 });
      const Q = LNbanc(c, s, al, { onde: t > T(1, 'capteur') ? t : null }), y = c.y + 1.45 * c.w, S = v ? .50 : .54;
      Dc.nom(_('chariot', 'cart'), c.x0 + (v ? .55 : .62) * c.w, y, [c.x0 + .1 * c.w, c.y + .30 * c.w], .05, { al: al * k(1, 'chariot') * (1 - cl(q * 3)), size: S, bg: P.bleu }); Dc.nom(_('fil', 'string'), Q.r + (v ? .55 : .1), c.y + (v ? 1.45 : 1.45) * c.w, [Q.r - .25 * c.w, Q.yc], .05, { al: al * k(1, 'fil'), size: S, bg: P.blanc }); Dc.nom(_('capteur', 'sensor'), Q.xs + (v ? .10 : .15), y, [Q.xs, Q.ys + .28 * c.w], .05, { al: al * k(1, 'capteur'), size: S, bg: P.or });
    },

    /* the setup, one part after the other */
    1(t) {
      const { v, al, T, k, b } = ici(1, t), c = v ? { x0: -1.35, y: .55, z: 4.6, w: 1.45, l: -6.4, sol: -4.75, D: .72, xs: -4.70 } : { x0: -2.6, y: 1.55, z: 5.7, w: 1.85, l: -9.9, sol: -3.9, D: .72, xs: -7.9 }, tl = T(1, 'accelere') - .1, tv = T(3, 'vitesse') - .5, H = (b(1) - .15 - b(0) - .25) / 2, qa = t - tl, qv = t - tv, fin = Math.sqrt(2 * c.D * .93 / .82);
      let s = 0; if (t < b(1)) { const q = cl((t - b(0) - .25) / H, 0, 2); s = c.D * (q < 1 ? q : 2 - q); } else if (t < b(2) - .1) s = LNdist(.82, Math.min(qa, fin)); else if (t < b(2) + .6) s = c.D * .93 * (1 - ez(seg(t, b(2) - .1, b(2) + .5))); else s = LNdist(.82, Math.min(qv, fin));
      const kl = seg(t, T(2, 'poids') + .9, T(2, 'poids') + 1.4) * (1 - seg(t, b(3) - .2, b(3) + .2)), onde = t > T(3, 'capteur') - .1 ? t : null; B4.salle(c.sol, al);
      const Q = LNbanc(c, s, al, { fil: k(1, 'fil', .3, .6), am: k(1, 'suspendue', .5, 0), onde, lueur: kl }), S = v ? .50 : .56, g = c.w;
      if (t < b(1)) { Dc.nom(_('chariot', 'cart'), Q.X, c.y + 1.30 * g, [Q.X, c.y + .55 * g], .05, { al: al * k(0, 'chariot') * (1 - k(0, 'rail', -.3, .7)), size: S, bg: P.bleu }); }
      Dc.nom(_('rail', 'track'), v ? -3.2 : -6.3, Q.yt - (v ? .85 : .9), [v ? -3.2 : -6.3, c.y - .08 * g], .05, { al: al * k(0, 'rail') * (1 - seg(t, b(1) - .3, b(1))), size: S, bg: P.blanc });
      Dc.mot(_('très peu de frottement', 'very little friction'), v ? -.2 : -1.5, Q.yt - (v ? 1.75 : .9), S, al * k(0, 'frottement') * (1 - seg(t, b(1) - .3, b(1))), { c: LNcf, w: 750 });
      Dc.nom(_('fil', 'string'), v ? 1.9 : 1.6, c.y + (v ? 1.05 : .95) * g, [v ? 1.6 : 1.3, Q.yc], .05, { al: al * k(1, 'fil', -.2, .6) * (1 - seg(t, tl - .4, tl - .1)), size: S, bg: P.blanc });
      Dc.nom(_('masse|suspendue', 'hanging|mass'), Q.xm - (v ? 2.15 : -2.3), v ? -2.55 : -1.35, [Q.xm - (v ? .15 : -.15), Q.yh - .32 * g], .15, { al: al * k(1, 'suspendue') * (1 - seg(t, tl - .4, tl - .1)), size: S, bg: P.or });
      if (qa > 0 && t < b(2)) { const f = al * seg(qa, .1, .4) * (1 - seg(t, b(2) - .4, b(2) - .1)), l = v ? 1.35 : 1.7; Dc.vec(Q.X - .3 * g, c.y + .80 * g, l, 0, C.a, { al: f, w: .19, nom: 'a⃗', size: .62 }); Dc.vec(Q.xm + (v ? .55 : .75), Q.yh - .05, 0, -l, C.a, { al: f, w: .19, nom: 'a⃗', size: .62, cote: 1, ou: .5 }); }
      if (t > b(2)) {
        const kp = k(2, 'poids'), kv = k(2, 'valeur'), f = al * kp * (1 - seg(t, tv - .3, tv)), l = v ? 1.5 : 1.75; Dc.vec(Q.xm, Q.yb - .10, 0, -l, LNcF, { al: f, k: kp, w: .22 }); Dc.mot(v ? _('son|poids', 'its|weight') : _('son poids', 'its weight'), Q.xm + (v ? 1.05 : .35), Q.yb - .1 - l * .62, v ? .45 : S, f, { al: v ? 'middle' : 'left', c: LNcF, w: 750 });
        const [x, y, Z] = v ? [0, 4.35, .74] : [7.35, 2.55, .72], A = al * (1 - seg(t, b(3) - .25, b(3) + .1)); if (v) Dc.eq([ton('F', LNcF), ' = 0,050 × 9,8 = '.replace(/,/g, LG === 'en' ? '.' : ','), { p: '', al: 0 }, boite(qu(.49, 2, 'N'), P.rouge)].filter(q => !q.p && q.p !== ''), x, y, Z, A * kv); else { Dc.eq([ton('F', LNcF), ' = ' + nb(.05, 3) + ' × 9' + (LG === 'en' ? '.' : ',') + '8'], x, y, Z, A * kv); Dc.eq([ton('F', LNcF), ' = ', boite(qu(.49, 2, 'N'), P.rouge)], x, y - 1.15, Z, A * kv); }
        lab(_('le système : 0,600 kg', 'the system: 0.600 kg'), v ? -.6 : -.2, c.y + (v ? 1.45 : 1.12) * g, al * kl, P.or, S);
      }
      if (t > b(3) - .3) {
        const A = al * seg(t, b(3) - .1, b(3) + .3), X = v ? -1.7 : 7.4, Y = v ? -2.6 : -.35; Dc.nom(_('capteur', 'sensor'), Q.xs + (v ? .5 : .2), c.y + 1.15 * g, [Q.xs, Q.ys + .30 * g], .05, { al: al * k(3, 'capteur'), size: S, bg: P.or });
        const pas = Math.min(Math.max(0, qv), fin), n = Math.floor(pas / .05); Dc.mot(_('vitesse', 'velocity'), X, Y + (v ? .98 : 1.02), S, A * k(3, 'vitesse', .6, -.2), { c: C.v, w: 750 }); Dc.ecran(qu(n * .05 * .82, 2, 'm/s'), X, Y, A * k(3, 'vitesse', .6, -.2), v ? .74 : .72, { w: v ? 3.7 : 3.6 });
        if (qv > 0) for (let i = 0; i <= n; i++) D.ball_([c.x0 + LNdist(.82, i * .05) * c.z, c.y - .075 * g], .055 * (v ? 1 : 1.15), C.v, A);
      }
    },

    /* one variable at a time */
    2(t) {
      const { v, al, T, k, b } = ici(2, t), c = v ? { x0: -1.0, y: .05, z: 4.6, w: 1.55, l: -5.0, sol: -5.0, D: .52, xs: -4.3 } : { x0: -.9, y: .72, z: 5.4, w: 1.85, l: -8.6, sol: -3.95, D: .60, xs: -7.4 }, S = v ? .50 : .56; B4.salle(c.sol, al);
      const td = T(2, 'deplace') + .05, fl = i => cl((t - td - i * .48) / .62), faits = [0, 1, 2, 3].filter(i => fl(i) >= 1).length, partis = [0, 1, 2, 3].filter(i => fl(i) > 0).length, ta = T(1, 'ajoutee'), kp = cl((t - ta + .55) / .8), ko = seg(t, b(2) - .3, b(2) + .25), plus = kp >= 1 && ko < 1, tot = kp >= 1 && ko < .5 ? .61 : .6, n = 1 + faits + (kp >= 1 && ko < .5 ? 1 : 0);
      const Q = LNbanc(c, 0, al, { n: 1 + faits, nc: 4 - partis }), e = Q.wd * .21;
      for (let i = 0; i < 4; i++) { const f = fl(i); if (f > 0 && f < 1) { const A = LNsurC(Q.X, Q.y, Q.w, 3 - i), B = LNsurH(Q.xm, Q.yh, Q.wd, 1 + i), g = ez(f), M = mix(A, B, g); LNdisque(M[0], M[1] + Math.sin(g * Math.PI) * 1.1, Q.wd, e, al); } }
      if (kp > 0 && ko < 1) { const B = LNsurH(Q.xm, Q.yh, Q.wd, 1), A = [B[0] + (v ? 1.6 : 4.4), B[1] + (v ? 2.6 : 2.5)], g = ez(kp), M = mix(A, B, g); LNdisque(M[0] + ko * 2, M[1] + Math.sin(g * Math.PI) * .5, Q.wd, e, al * Math.min(1, kp * 3) * (1 - ko)); Dc.mot('+ ' + qu(10, 0, 'g'), Q.xm + (v ? .62 : .85), Q.yb + .3, S, al * k(1, 'ajoutee', -.1, .5) * (1 - ko), { al: 'left', w: 750, c: '#8a5600' }); }
      /* change, measure, keep */
      const kc = k(0, 'force'), ka = k(0, 'acc'), km = k(0, 'masse'), rouge = k(1, 'totale') * (1 - ko), L_ = [[_('on change la force', 'change the force'), P.rouge, kc], [_('on mesure l’accélération', 'measure the acceleration'), P.orange, ka], [_('on garde la masse totale', 'keep the total mass'), P.bleu, km]];
      L_.forEach(([s, p, kk], i) => { const x = v ? 0 : [-7.55, -1.05, 6.05][i], y = v ? 4.95 - i * .98 : 3.42; lab(s, x, y, al * kk, p, v ? .54 : .54); if (i === 2 && rouge > 0) D.croix(x + (v ? 4.35 : 3.85), y, .22, al * rouge); });
      /* the two screens, under the table */
      const X = v ? [-2.98, .38] : [-5.6, -.2], Y = v ? -3.05 : -1.75, w = v ? 3.05 : 4.0, Z = v ? .60 : .78, A = al * seg(t, T(0, 'masse') - .1, T(0, 'masse') + .3); [[_('force qui tire', 'pulling force'), qu(n * .01 * LNg, n > 5 ? 2 : 3, 'N'), LNcF, '#ffb3a8'], [_('masse totale', 'total mass'), qu(tot, 3, 'kg'), LNcm, rouge > .5 ? '#ff8d7a' : '#a9d0ff']].forEach(([s, x, c1, c2], i) => { Dc.mot(s, X[i], Y + (v ? .92 : 1.12), S, A, { c: c1, w: 750 }); Dc.ecran(x, X[i], Y, A, Z, { w, c: c2 }); });
      const kt = k(2, 'total'); lab(_('ne change pas', 'does not change'), X[1], Y - (v ? .95 : 1.15), al * kt, P.vert, S);
    },

    /* the velocity, point by point */
    3(t) {
      const { v, al, T, k, b } = ici(3, t), c = v ? { x0: -1.75, y: -1.12, z: 4.0, w: 1.35, l: -5.9, sol: -5.25, D: .68, xs: -4.75 } : { x0: -6.35, y: 1.62, z: 4.5, w: 1.5, l: -11.2, sol: -3.9, D: .70, xs: -9.75 }, a = [.81, .83, .82], fin = Math.sqrt(2 * c.D / .82), t1 = T(0, 'lache') + .1, r1 = .5, t2 = b(2) + .15, t3 = t2 + fin + .75, S = v ? .48 : .54;
      let s = 0, q = 0, tour = 0; if (t < b(2) - .35) { q = cl((t - t1) * r1, 0, fin); } else { const t0 = t < t3 - .45 ? t2 : t3; tour = t0 === t2 ? 1 : 2; q = cl(t - t0, 0, fin); if (t < t2) q = 0; }
      s = Math.min(c.D, LNdist(a[tour], q)); if (tour === 1 && t < t2) s = c.D * (1 - ez(seg(t, b(2) - .35, t2 - .05))); if (tour === 2 && t < t3) s = c.D * (1 - ez(seg(t, t3 - .45, t3 - .05)));
      B4.salle(c.sol, al); const main = 1 - seg(t, t1 + .25, t1 + .6), Q = LNbanc(c, s, al, { onde: t }); LNmain({ x: c.x0, y: c.y, w: c.w }, seg(t, t1 - .12, t1 + .02), al * main);
      const G = Dc.graphe({ ...(v ? { x: .35, y: 2.45, w: 8.4, h: 3.5, size: .44 } : { x: 5.35, y: -.52, w: 7.9, h: 4.9, size: .46 }), xmax: 1.5, ymax: 1.2, xs: [0, .5, 1, 1.5], ys: [0, .5, 1], xt: 't (s)', yt: 'v (m/s)' }); G.axes(al);
      const kd = k(1, 'droite', .3, .5), kp = k(1, 'pente', .3, .3), n = tour ? 99 : Math.floor(q / .05 + 1e-6); for (let i = 0; i * .05 <= fin && i <= n; i++) G.point(i * .05, Math.max(0, .82 * i * .05 + (hasard(i + 21) - .5) * .045 * (i ? 1 : 0)), C.v, al * (1 - .55 * seg(t, b(2) - .1, b(2) + .3)), v ? .085 : .095);
      G.trace(x => .82 * x, '#1a49bd', 1.42 * kd, al * (kd > 0 ? 1 : 0), { w: .09 }); triangle(G, [0, 0], [1, .82], al * kp, qu(1, 1, 's'), qu(.82, 2, 'm/s'), { cx: INK, ex: -.42, dx: v ? 1.3 : 1.2 });
      Dc.eq([_('pente = ', 'slope = '), { f: [ton(nb(.82, 2), C.v), nb(1, 1)] }, ' = ', boite(qu(.82, 2, 'm/s²'), P.orange)], v ? 1.95 : 5.35, v ? 5.0 : 3.35, v ? .52 : .62, al * k(1, 'pente', -.5, 1));
      if (t > b(2) - .1) { const X = v ? -1.65 : -6.55, Y0 = v ? -2.25 : .02, dy = v ? .66 : .92, A = al * seg(t, b(2) - .1, b(2) + .3), quand = [b(2), t2 + fin + .05, t3 + fin + .05]; a.forEach((m, i) => { const kk = seg(t, quand[i], quand[i] + .3); Dc.mot(_('essai ', 'run ') + (i + 1), X - (v ? 2.4 : 2.7), Y0 - i * dy, S, A, { al: 'left', w: 650 }); Dc.mot(qu(m, 2, 'm/s²'), X + (v ? 2.4 : 2.7), Y0 - i * dy, S, A * kk, { al: 'right', w: 750, c: LNca }); }); const km = Math.min(k(2, 'moyenne'), seg(t, quand[2] - .3, quand[2] + .1)); D.ligne([[X - (v ? 2.4 : 2.7), Y0 - 2.55 * dy], [X + (v ? 2.4 : 2.7), Y0 - 2.55 * dy]], INK, .05, A * km); lab(_('moyenne : 0,82 m/s²', 'mean: 0.82 m/s²'), X, Y0 - (v ? 3.18 : 3.22) * dy, al * km, P.orange, S); }
    },

    /* five forces, the same total mass */
    4(t) {
      if (!D.v && D.toile.width === 1200 && D.toile.height === 675) return LNimage();
      const { v, al, T, k, b } = ici(4, t), t0 = T(0, 'forces') + .25, fin = 1.5, q = t - t0, u = v ? .25 : .235, kp = i => (t - T(0, 'points') + .25 - i * .2) / .7, R = LNvoies(v, al, LNF.map((f, i) => [qu(f, 3, 'N'), (i + 1) * u, 1, 0, f / LNtot, qu(LNA[i], 2, 'm/s²')]), q, fin, { kf: seg(t, t0 - .9, t0 - .4), kg: i => seg(t, t0 - 1.1 + i * .08, t0 - .8 + i * .08), ka: i => seg(t, Math.max(t0 + fin, T(0, 'acc')) + i * .1, Math.max(t0 + fin, T(0, 'acc')) + .3 + i * .1) });
      feuille(v, al); const G = LNga(...GA(v)); G.axes(al); const kl = k(1, 'alignent', .3, .7), ko = k(1, 'origine'), kd = k(1, 'prop') * (1 - seg(t, b(2) - .3, b(2) + .1)), kt = k(2, 'pente', .2, .3);
      G.trace(x => x / LNtot, LNgris, .60 * kl, al * (kl > 0 ? 1 : 0), { w: .10 }); if (ko > 0) D.ring(...G.P(0, 0), .36, al * ko * (1 - seg(t, b(2) - .2, b(2) + .2)), '#7a4fd6', .10);
      if (kd > 0) { for (const i of [1, 3]) G.viser(LNF[i], LNF[i] / LNtot, al * kd); const [x1, y0] = G.P(LNF[1], 0), [x2] = G.P(LNF[3], 0), [xa, y1] = G.P(0, LNF[1] / LNtot), y2 = G.P(0, LNF[3] / LNtot)[1]; Dc.vec(x1, y0 + .30, x2 - x1, 0, LNcF, { al: al * kd, k: kd, w: .13 }); Dc.mot('× 2', (x1 + x2) / 2, y0 + .72, .54, al * kd, { c: LNcF, w: 800 }); Dc.vec(xa + .30, y1, 0, y2 - y1, LNca, { al: al * kd, k: kd, w: .13 }); Dc.mot('× 2', xa + .52, (y1 + y2) / 2, .54, al * kd, { c: LNca, w: 800, al: 'left' }); }
      triangle(G, [0, 0], [LNF[4], LNF[4] / LNtot], al * kt, qu(.49, 2, 'N'), qu(.82, 2, 'm/s²'), { ex: -.42, dx: v ? 1.6 : 1.5 });
      LNF.forEach((f, i) => { const kk = kp(i), B = G.P(f, LNA[i]); if (kk < 1) LNvole(R[i], B, kk, '#e86400', .16); else G.point(f, LNA[i], '#e86400', al, .16); });
      const [X, Y, Z] = v ? [.1, -.28, .52] : [5.35, 3.35, .50], ku = k(2, 'un'), kw = k(2, 'totale'); Dc.eq([_('pente = ', 'slope = '), { f: [ton(nb(.82, 2), LNca), ton(nb(.49, 2), LNcF)] }, ' = ', boite(nb(1.67, 2), P.orange)], X - (v ? 5.1 : 4.6), Y, Z, al * k(2, 'pente', -.4, .9), { al: 'left' }); Dc.eq([{ f: ['1', ton(nb(.6, 3), LNcm)] }, ' = ', boite(nb(1.67, 2), P.bleu)], X + (v ? 4.9 : 4.6), Y, Z, al * ku, { al: 'right' }); if (!v) Dc.mot(_('masse totale : 0,600 kg', 'total mass: 0.600 kg'), 9.95, 2.42, .50, al * kw, { c: LNcm, w: 750, al: 'right' });
    },

    /* five masses, the same force */
    5(t) {
      const { v, al, T, k, b } = ici(5, t), t0 = T(1, 'baisse') - .55, fin = 1.25, u = v ? 1.25 : 1.18, tc = T(0, 'charge') - .1, ns = i => { let n = 0; for (let j = 0; j < i; j++) if (t > tc + j * .28) n++; return n; }, kp = i => (t - t0 - fin - .15 - i * .16) / .6;
      const R = LNvoies(v, al, LNM.map((m, i) => [qu(.4 + ns(i) * .2, 3, 'kg'), u, ns(i), 0, .49 / m, qu(LNB[i], 2, 'm/s²')]), t - t0, fin, { cg: LNcm, kf: k(0, 'force'), kg: () => 1, ka: i => seg(t, t0 + fin + i * .1, t0 + fin + .3 + i * .1) }); feuille(v, al); const G = LNgm(...GA(v)); G.axes(al);
      const kl = k(1, 'courbe', .3, .7), k1 = k(2, 'masse'), k2 = k(2, 'petite'), ki = k(2, 'inverse'); G.trace(x => .49 / x, LNgris, L(.36, 1.28, kl), al * (kl > 0 ? 1 : 0), { w: .10, de: .36 });
      if (k1 > 0) { G.viser(.4, 1.225, al * k1); G.viser(.8, .6125, al * k1); const [x1, y0] = G.P(.4, 0), [x2] = G.P(.8, 0); Dc.vec(x1, y0 + .30, x2 - x1, 0, LNcm, { al: al * k1, k: k1, w: .13 }); Dc.mot('× 2', (x1 + x2) / 2, y0 + .72, .54, al * k1, { c: LNcm, w: 800 }); }
      if (k2 > 0) { const [xa, y1] = G.P(0, 1.225), y2 = G.P(0, .6125)[1]; Dc.vec(xa + .30, y1, 0, y2 - y1, LNca, { al: al * k2, k: k2, w: .13 }); Dc.mot('÷ 2', xa + .50, (y1 + y2) / 2, .54, al * k2, { c: LNca, w: 800, al: 'left' }); }
      LNM.forEach((m, i) => { const kk = kp(i), B = G.P(m, LNB[i]); if (kk < 1) LNvole(R[i], B, kk, '#e86400', .16); else G.point(m, LNB[i], '#e86400', al, .16); });
      const [X, Y, Z] = v ? [1.3, -1.35, .52] : [6.5, 2.65, .60]; Dc.eq([ton('m', LNcm), ' × ', ton('a', LNca), ' = ', boite(qu(.49, 2, 'N'), P.rouge)], X, Y + (v ? 0 : .3), Z, al * ki); Dc.mot(_('à chaque essai', 'at each run'), X, Y - (v ? .85 : .62), v ? .48 : .52, al * ki, { w: 650 });
    },

    /* the same points against 1 / m */
    6(t) {
      const { v, al, T, k, b } = ici(6, t); C2.paillasse(v ? 5.55 : 3.98, al); feuille(v, al); const kt = al * (1 - seg(t, b(2) - .3, b(2) + .1)), ku = k(0, 'un'), kc = k(0, 'courbes') * (1 - ku), e = ez(seg(t, T(0, 'graphique') - .1, T(0, 'graphique') + 1.1)), kl = k(1, 'alignent', .3, .7), kp = k(1, 'pente', .2, .3), kf = k(1, 'force');
      const F2 = v ? [0, 3.0, 11.0, 4.75] : [-5.28, 0, 10.0, 8.3]; LNfeuille(...F2, al); const [X, Y0, dy, S] = v ? [[-3.55, -.1, 3.45], 4.85, .73, .50] : [[-8.45, -5.35, -2.15], 3.28, 1.10, .60];
      if (kt > .01) { const H = [['m (kg)', LNcm], ['1 ÷ m', INK], ['a (m/s²)', LNca]]; H.forEach(([s, c], j) => Dc.mot(s, X[j], Y0, S, kt * (j === 1 ? ku : 1), { c, w: 750 })); D.ligne([[F2[0] - F2[2] / 2 + .5, Y0 - dy * .52], [F2[0] + F2[2] / 2 - .5, Y0 - dy * .52]], '#9aa5bd', .05, kt); LNM.forEach((m, i) => { const y = Y0 - (i + 1.08) * dy; D.big(nb(m, 3), X[0], y, S, kt, { w: 600, c: LNcm }); D.big(nb(1 / m, 2), X[1], y, S, kt * seg(t, T(0, 'un') + i * .16, T(0, 'un') + .3 + i * .16), { w: 700 }); D.big(nb(LNB[i], 2), X[2], y, S, kt, { w: 600, c: LNca }); }); }
      const G1 = LNgm(...GA(v)), G2 = LNgi(...GA(v)); if (e < .5) G1.axes(al * (1 - 2 * e)); if (e > .5) G2.axes(al * (2 * e - 1));
      if (kc > 0) { G1.trace(x => 2.42 * Math.exp(-2.27 * x) + .25, '#12884f', 1.28, al * kc, { w: .07, de: .34, tirets: 1 }); G1.trace(x => .6125 - 1.021 * (x - .8) + 1.276 * (x - .8) ** 2, '#7a4fd6', 1.28, al * kc, { w: .07, de: .34, tirets: 1 }); G1.trace(x => .49 / x, LNgris, 1.28, al * kc, { w: .07, de: .34, tirets: 1 }); }
      G2.trace(x => .49 * x, LNgris, 2.72 * kl, al * (kl > 0 ? 1 : 0), { w: .10 }); triangle(G2, [0, 0], [2, .98], al * kp, nb(2, 2) + _(' par kg', ' per kg'), qu(.98, 2, 'm/s²'), { cx: INK, ex: -.42, dx: .15 });
      LNM.forEach((m, i) => { const A = G1.P(m, LNB[i]), B = G2.P(1 / m, LNB[i]), Q = mix(A, B, e); D.ball('#e86400', Q[0], Q[1] + Math.sin(e * Math.PI) * .25, .16, al); });
      const [x, y, Z] = v ? [.1, -.28, .52] : [5.35, 3.42, .62]; Dc.eq([_('pente = ', 'slope = '), { f: [ton(nb(.98, 2), LNca), nb(2, 2)] }, ' = ', boite(qu(.49, 2, 'N'), P.rouge)], x, y, Z, al * kf);
      if (t > b(2) - .2) { const A = al * seg(t, b(2), b(2) + .4), x0 = F2[0], y0 = F2[1], Z = v ? .56 : .64, h = v ? 1.05 : 1.55; Dc.eq([_('force × 2', 'force × 2'), { t: '   →   ', c: LNgris }, ton('a', LNca), ' × 2'], x0, y0 + h * 1.5, Z, A); Dc.eq([_('masse × 2', 'mass × 2'), { t: '   →   ', c: LNgris }, ton('a', LNca), ' ÷ 2'], x0, y0 + h * .65, Z, A);
        const a1 = k(2, 'resultante'), a2 = k(2, 'masse'), a3 = k(2, 'acc'), z = v ? 1.12 : 1.25, yb = y0 - h * .75; D.plaque(x0, yb, v ? 6.6 : 7.2, z * 1.75, P.or, al * a1, .2); const M = [{ v: FR, c: LNcF, w: 750 }, { t: ' = ', w: 700 }], w0 = Dc.eq([...M, { t: 'm ', w: 750 }, { v: 'a', w: 750 }], x0, yb, z, 0), xg = x0 - w0 / 2, w1 = Dc.eq(M, xg, yb, z, al * a1, { al: 'left' }), w2 = Dc.eq([{ t: 'm ', c: LNcm, w: 750 }], xg + w1, yb, z, al * a2, { al: 'left' }); Dc.eq([{ v: 'a', c: LNca, w: 750 }], xg + w1 + w2, yb, z, al * a3, { al: 'left' }); }
    },

    /* a dusty track: the line slides down */
    7(t) {
      const { v, al, T, k, b } = ici(7, t), c = v ? { x0: -1.9, y: 3.35, z: 3.9, w: 1.35, l: -6.2, sol: -.05, D: .60, xs: -4.75 } : { x0: -6.35, y: 1.95, z: 4.5, w: 1.5, l: -11.2, sol: -3.9, D: .70, xs: -9.75 }, ts = T(0, 'mesures') - .25, i0 = cl(Math.floor((t - ts) / .5), -1, 5), S = v ? .48 : .54, kq = k(2, 'seuil', .5, .3), kg = k(2, 'frottement');
      const enc = i0 >= 0 && i0 < 5, qq = enc ? (t - ts - i0 * .5) / .38 : 0, s = enc ? c.D * .62 * (qq < 1 ? qq * qq : Math.max(0, 1 - (qq - 1) / .3)) : 0; B4.salle(c.sol, al, v ? { h: 6 } : {}); const n = i0 < 0 ? 1 : i0 < 5 ? i0 + 1 : t < b(2) - .1 ? 5 : 1, Q = LNbanc(c, s, al, { sale: 1, n, nc: 5 - n });
      /* the wheel, from close */
      const [wx, wy, W, H] = v ? [-1.55, .98, 6.6, 2.35] : [-6.35, -1.42, 7.0, 3.5], A = al * seg(t, T(0, 'poussiere') - .2, T(0, 'poussiere') + .3); D.plaque(wx + .07, wy - .11, W + .28, H + .28, 'rgba(38,66,74,.2)', A, .32); D.plaque(wx, wy, W + .28, H + .28, '#ffffff', A, .32);
      Dc.vue(wx, wy, W, H, A, () => { const { y, R } = LNroue(W, H, t, { sale: 1, d: s * 3 }), l = (v ? 1.2 : 1.4) * kq; if (kq > 0) { Dc.vec(R * .25, y + R, l, 0, LNcF, { w: .19, al: kq }); Dc.mot(qu(.06, 2, 'N'), v ? 1.98 : 2.46, y + R + .5, S, kq, { c: LNcF, w: 750 }); } if (kg > 0) { Dc.vec(-R * .15, y + .16, -(v ? 1.5 : 1.7), 0, LNcf, { w: .19, al: kg, k: kg }); Dc.mot(qu(.06, 2, 'N'), -R * .15 - (v ? 1.95 : 2.35), y + (v ? .60 : .66), S, kg, { c: LNcf, w: 750 }); } }, { r: .22 });
      const [fx, fy, fw, fh] = v ? [0, -3.05, 11.0, 5.45] : LNf1(v); LNfeuille(fx, fy, fw, fh, al); const G = LNga(...(v ? [.30, -3.45, 8.1, 3.15, .44] : GA(v))); G.axes(al); const kl = k(1, 'alignent', .3, .7), ko = k(1, 'origine'), kp = k(3, 'pente', .2, .3), kr = k(2, 'seuil');
      G.trace(x => x / LNtot, '#9aa5bd', .58, al, { w: .08, tirets: 1 }); const [xp, yp] = G.P(v ? .54 : .52, .52 / LNtot); Dc.mot(_('rail propre', 'clean track'), xp - .2, yp + .34, S, al * (1 - kp), { al: 'right', c: '#6d7a95', w: 650 }); G.trace(x => (x - LNf) / LNtot, LNcf, L(LNf, .60, kl), al * (kl > 0 ? 1 : 0), { w: .11, de: LNf });
      LNF.forEach((f, i) => { const kk = cl((t - ts - i * .5 - .35) / .25); G.point(f, LNS[i], '#e86400', al * (kk > 0 ? Math.min(1, kk * 2) : 0), .16); });
      if (ko > 0) { const o_ = 1 - k(2, 'seuil'); D.ring(...G.P(0, 0), .36, al * ko * o_, '#7a4fd6', .10); D.croix(...G.P(0, 0), .20, al * ko * o_); }
      if (kr > 0) { const [x, y] = G.P(LNf, 0); D.ring(x, y, .27, al * kr, LNcf, .10); Dc.nom(_('frottement|0,06 N', 'friction|0.06 N'), G.X(.15), G.Y(v ? .72 : .665), [x, y], .27, { al: al * kr * (1 - kp), size: S, bg: P.blanc }); }
      triangle(G, [LNf, 0], [LNF[4], LNF[4] / LNtot - LNf / LNtot], al * kp, qu(.43, 2, 'N'), qu(.72, 2, 'm/s²'), { ex: -.42, dx: v ? 1.35 : 1.3 }); const [X, Y, Z] = v ? [0, -.82, .50] : [5.35, 3.35, .54]; Dc.eq([_('même pente : ', 'same slope: '), boite(nb(1.67, 2), P.orange), { t: '   →   ', c: LNgris }, boite(qu(.6, 3, 'kg'), P.bleu)], X, Y, Z, al * k(3, 'pente', -.4, .9));
    },

    /* what stays */
    bilan(t) {
      const { v, al, T, k, b } = ici('bilan', t), c = v ? { x0: -1.6, y: 3.65, z: 3.6, w: 1.4, l: -5.9, sol: .55, D: .56, xs: -4.4 } : { x0: -6.5, y: 1.35, z: 4.6, w: 1.6, l: -11.4, sol: -3.9, D: .70, xs: -9.7 }, per = 3.4, q = mod(Math.max(0, t - SC.bilan.t0 - .4), per), fin = Math.sqrt(2 * c.D / .82), s = q < 2.6 ? Math.min(c.D, LNdist(.82, q)) : c.D * (1 - ez(seg(q, 2.6, 3.3))); B4.salle(c.sol, al, v ? { h: 7 } : {}); LNbanc(c, s, al, { onde: t });
      const S = v ? .48 : .54, kv = k(0, 'variable'), kg = k(0, 'graphique'), kp = k(1, 'pente'), km = k(1, 'masse'), kf = k(1, 'force'); lab(_('une variable à la fois', 'one variable at a time'), v ? 0 : -6.4, v ? 5.35 : 3.42, al * kv, P.or, S);
      const F = v ? [[-2.76, -2.70, 5.35, 6.0], [2.76, -2.70, 5.35, 6.0]] : [[2.35, 0, 4.95, 7.7], [7.72, 0, 4.95, 7.7]], A = al; F.forEach(f => LNfeuille(...f, A)); const g = (f, G) => G(f[0] + .30, f[1] + (v ? .92 : 1.15), f[2] - 1.75, v ? 2.7 : 3.6, .42), G1 = g(F[0], (...q) => LNga(...q, { xs: [0, .5], xt: 'F' })), G2 = g(F[1], (...q) => LNgi(...q, { xt: '1 ÷ m' })); G1.axes(A); G2.axes(A); const ks = seg(t, T(0, 'graphique'), T(0, 'graphique') + .8); G1.trace(x => x / LNtot, LNgris, .53 * ks, A, { w: .10 }); G2.trace(x => .49 * x, LNgris, 2.7 * ks, A, { w: .10 }); LNF.forEach((f, i) => G1.point(f, LNA[i], '#e86400', A * seg(ks, i * .15, i * .15 + .2), .13)); LNM.forEach((m, i) => G2.point(1 / m, LNB[i], '#e86400', A * seg(ks, .8 - i * .15, 1 - i * .15), .13));
      const y1 = F[0][1] - F[0][3] / 2 + (v ? 1.42 : 1.85), y2 = y1 - (v ? .92 : 1.15); [[F[0], [_('pente = ', 'slope = '), { f: ['1', ton('m', LNcm)] }], _('la masse', 'the mass'), P.bleu, km], [F[1], [_('pente = ', 'slope = '), ton('F', LNcF)], _('la force', 'the force'), P.rouge, kf]].forEach(([f, E, s, p, kk]) => { Dc.eq(E, f[0], y1, v ? .50 : .54, A * kp); lab(s, f[0], y2, A * kk, p, S); });
    }
  };
}
