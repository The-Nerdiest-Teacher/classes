/* Superposition: two pulses on a rope, the sum point by point, two waves in step or not, two loudspeakers seen from above, headphones that erase a hum */
const SUu = On.C.un, SUd = On.C.deux, SUs = On.C.somme, SUm = '#0a7d8c';
/* goes a distance n at a steady speed from a to b and brakes during the last d seconds; SUpart starts slowly instead */
const SUfrein = (t, a, b, n, d = .7) => { const c = n / (b - a - d / 2); return t <= a ? 0 : t >= b ? n : t < b - d ? c * (t - a) : n - c * (b - t) * (b - t) / (2 * d); };
const SUpart = (t, a, b, n, d = .6) => { const c = n / (b - a - d / 2); return t <= a ? 0 : t < a + d ? c * (t - a) * (t - a) / (2 * d) : Math.min(n, c * (t - a - d / 2)); };
/* arcs that never stop: d grows to r1 + p, then turns over one step p */
const SUflot = (d, r1, p) => d < r1 + p ? d : r1 + p + mod(d - r1 - p, p);
/* colour along a curve f from a to b */
const SUhalo = (f, a, b, y, c, al, w = .62) => { if (al > .01 && b > a + .05) D.ligne(Array.from({ length: 61 }, (_, i) => { const x = L(a, b, i / 60); return [x, y + f(x)]; }), c, w, .36 * al); };
/* a rope between two hands, with a pulse from each one; s = how far the pulses have gone. A, B = heights, l = their length, o.y, o.main. Each colour follows its own pulse; the rope is the sum. Gives the middles xa, xb and the three curves */
function SUcorde(s, { x0, x1, y = 0, A, B, l, w = .16, main = 1, al = 1 }) {
  const xa = x0 - l / 2 + s, xb = x1 + l / 2 - s, fa = x => A * On.impulsion(x - xa, l), fb = x => B * On.impulsion(x - xb, l), f = x => fa(x) + fb(x), b = (c, X) => [Math.max(x0, X - l * .48), Math.min(x1, X + l * .48), y, c, al];
  SUhalo(fa, ...b(SUu, xa)); SUhalo(fb, ...b(SUd, xb)); On.corde(f, x0, x1, y, { w, al }); On.main(x0, y + f(x0), main, { manche: '#1f55e0' }); On.main(x1, y + f(x1), main, { sens: -1, manche: '#e86400' }); return { xa, xb, fa, fb, f };
}
/* triangles for the squared paper, and the paper: (x, y) = its zero, c = one square, from column a to b, from row d to e */
const SUtri = (m, b, h) => x => h * Math.max(0, 1 - Math.abs(x - m) / b), SUA = SUtri(-1, 3, 3), SUB = SUtri(1, 2, -2);
function SUpapier(x, y, c, a, b, d, e, al = 1) {
  if (al < .01) return; D.plaque(x + (a + b) / 2 * c, y + (d + e) / 2 * c, (b - a) * c, (e - d) * c, '#ffffff', al, .05);
  for (let i = a; i <= b; i++) D.ligne([[x + i * c, y + d * c], [x + i * c, y + e * c]], '#d3dbea', .03, al); for (let j = d; j <= e; j++) D.ligne([[x + a * c, y + j * c], [x + b * c, y + j * c]], j ? '#d3dbea' : '#7d88a3', j ? .03 : .06, al);
}
const SUtrait = (f, a, b, x, y, c, col, w, al = 1, o = {}) => { if (al > .01 && b > a) { const K = [a]; for (let i = Math.ceil(a * 2 + 1e-6); i < b * 2; i++) K.push(i / 2); K.push(b); D.ligne(K.map(i => [x + i * c, y + f(i) * c]), col, w, al, o); } };
/* the cabin of a plane: a wall, a window on the wing with its engine, a seat. (x, y) = the middle of the window */
function SUhublot(x, y, w, h, t) {
  D.plaque(x, y, w + .7, h + .7, '#cfd6e3', 1, w * .42); D.plaque(x, y, w + .34, h + .34, '#f7f9fc', 1, w * .40);
  Dc.vue(x, y, w, h, 1, () => {
    Dc.ciel('jour', 1, { y: -h * .3 }); for (const [a, b, c] of [[0, -.30, 1], [.55, -.42, 1.3]]) Dc.nuage(mod(a * w * 2 - t * .5, w * 2.6) - w * 1.3, b * h, .95 * c);
    D.ligne([[-w * .9, -h * .02], [w * .30, h * .12], [w * .36, h * .15], [-w * .9, h * .16]], '#aab4c6', .03, 1, { ferme: 1, plein: '#dfe5ee' }); D.ligne([[-w * .9, h * .055], [w * .32, h * .135]], '#b9c3d4', .05);
    D.plaque(-w * .10, -h * .085, w * .46, h * .17, '#f2f5f9', 1, h * .07); D.plaque(w * .11, -h * .085, w * .07, h * .16, '#8e99ad', 1, .03); D.plaque(-w * .10, -h * .115, w * .40, h * .03, '#ffffff', .8, .03); D.plaque(w * .15, -h * .085, w * .03, h * .09, '#59647b', 1, .02);
  }, { r: w * .36, fond: '#a9d4f5' });
}
function SUsiege(x, y, h) { D.plaque(x - .52 * h, y - .30 * h, .52 * h, 1.9 * h, '#2b4a8c', 1, .10 * h); D.plaque(x - .50 * h, y - .30 * h, .40 * h, 1.8 * h, '#3a5fae', 1, .08 * h); D.plaque(x - .48 * h, y + .28 * h, .40 * h, .44 * h, '#e8edf6', 1, .06 * h); }
/* a path of sound from a to b (units), drawn as a wave; l = wavelength, q = turns, k = part drawn */
function SUtrajet(a, b, l, q, c, al, o = {}) {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]), [u, w] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], n = Math.round(d * 14), P = []; for (let i = 0; i <= n; i++) { const s = d * i / n, e = (o.a || .24) * Math.sin(2 * Math.PI * (s / l - q)); P.push([a[0] + u * s - w * e, a[1] + w * s + u * e]); }
  if (o.plus) D.ligne([a, [a[0] + u * o.plus, a[1] + w * o.plus]], '#ffd94a', .74, al); D.ligne(P, '#ffffff', .20, al * .85); D.ligne(P, c, .10, al); return { d, en: s => [a[0] + u * s, a[1] + w * s], n: [-w, u] };
}
/* the room with two loudspeakers 2 m apart, seen from above. P(d, y) = the place d metres in front of them and y metres to the side */
function SUsalle(v, dx = 0) { const z = v ? 1.2 : 1.3, P = v ? (d, y) => [z * y, 4.95 - z * d] : (d, y) => [-9.15 + dx + z * d, z * y]; return { z, P, A: P(0, 1), B: P(0, -1), cadre: v ? [0, 1.95, 11.2, 7.5] : [-5.3 + dx, 0, 10.2, 8.3], r: v ? -Math.PI / 2 : 0, v }; }
const SUd_ = y => [Math.hypot(5, y - 1), Math.hypot(5, y + 1)], SUf1 = 1.315, SUf2 = 2.93;
/* ten small bars for how loud it is */
function SUvolume(x, y, k, al, z = 1) { for (let i = 0; i < 10; i++) D.plaque(x + (i - 4.5) * .52 * z, y + (i * .045) * z, .36 * z, (.42 + i * .09) * z, i < Math.round(k * 10) ? '#e86400' : '#d5dbe8', al, .06); }
/* the picture of the list */
function SUimage() {
  const l = 2.3, S = [[-8.6, 2.3, 0, 1], [-8.6, -2.3, 0, 1]]; On.nappe(0, 0, 23, 13.2, S, { l, q: .32, rr: 0 }); for (const [x, y] of S) On.dessus('enceinte', x - .6, y, 4.2, {}); On.dessus('personne', 6.2, 0, 4.4, { rot: Math.PI, qui: 1 });
}
const SUvoix = u => Math.sin(2 * Math.PI * (1.5 * u + .30 * Math.sin(2 * Math.PI * .37 * u))) * (.35 + .65 * Math.sin(2 * Math.PI * .29 * u + .6) ** 2) * .75 + .30 * Math.sin(2 * Math.PI * (3.7 * u + .2 * Math.sin(2 * Math.PI * .5 * u)));
function creerFilm({ at, SC, _, LG }) {
  const { scn, lab, C, P } = Dc, W = 2 * Math.PI;
  const ici = (i, t) => { const s = SC[i].t0; return { v: D.v, s, al: scn(t, s), T: (j, m, p = 0) => at(i, j, m) + p, k: (j, m, d = .3, e = .2) => seg(t, at(i, j, m) - d, at(i, j, m) + e), b: j => SC[i].beats[j].t0 }; };
  const pc = c => (s, al) => ({ t: s, c, w: 780, al: al == null ? undefined : Math.max(.001, al) }), pu = pc('#1766c2'), pd = pc('#c25000'), ps = pc(SUs);
  const cabine = (v, t) => { D.plaque(0, 0, 60, 60, '#eef1f6', 1, 0); const y = v ? 5.0 : 3.55; D.plaque(0, y + 3, 60, 6, '#dfe4ee', 1, 0); D.ligne([[-30, y], [30, y]], '#c3cbdb', .06); };
  return {
    0(t) {
      const { v, T, k } = ici(0, t), h = v ? 4.5 : 5.0, [x, y] = v ? [-1.5, 1.0] : [-4.6, .55], [fx, fy, fw, fh] = v ? [3.55, 2.35, 2.5, 3.6] : [4.2, 1.35, 2.9, 3.7], a = L(1, .12, seg(t, T(1, 'bouton', .1), T(1, 'presque', .1))), on = seg(t, T(1, 'bouton', -.05), T(1, 'bouton', .15));
      cabine(v, t); SUhublot(fx, fy, fw, fh, t); if (!v) SUhublot(9.3, fy, fw, fh, t + 7); SUsiege(x, y, h);
      const b = k(0, 'ronronnent', .4, .2); On.arcs(fx - fw * .35, fy - .4, SUflot(3 * t, v ? 4 : 6.9, .62), { rot: Math.PI + (v ? .25 : .06), ouv: v ? 30 : 16, pas: .62, n: 30, r0: v ? .9 : 1.3, r1: v ? 4.0 : 6.9, c: SUu, al: b * .8, w: .07 });
      On.tete(x, y, h, { qui: 5, porte: 'casque' }); const [bx, by] = [x + .01 * h, y - .085 * h]; D.ball_([bx, by], .032 * h, '#232842', 1); D.ball_([bx, by], .020 * h, melange('#8a93a8', '#3fd07a', on), 1); for (const d of [0, .22]) { const q = lin(t, T(1, 'bouton', d - .1), T(1, 'bouton', d + .6)); if (q > 0 && q < 1) D.ring(bx, by, (.04 + .12 * q) * h, 1 - q, '#3fd07a', .07); }
      const g = k(2, 'ajoute', .3, .3); if (g > .01) On.arcs(x - .02 * h, y, SUflot(2.2 * t, .46 * h, .42), { rot: 0, ouv: 50, pas: .42, n: 30, r0: .20 * h, r1: .46 * h, c: SUd, al: g, w: .09 });
      const [cx, cy, cw, ch] = v ? [0, -4.45, 10.8, 2.3] : [4.6, -2.95, 10.6, 2.15]; D.carte(cx, cy, cw, ch, 1); const X0 = cx - cw / 2 + .35, X1 = cx + cw / 2 - .35, yc = cy - .30; Dc.mot(_('le bruit à l’oreille', 'the noise at the ear'), X0, cy + ch / 2 - .38, .42, 1, { al: 'left', w: 650, c: '#59607a' }); D.ligne([[X0, yc], [X1, yc]], '#c3cbdb', .04, 1, { tirets: 1 });
      D.ligne(Array.from({ length: 181 }, (_, i) => { const X = L(X0, X1, i / 180); return [X, yc + .50 * a * b * Math.sin(W * (X / 1.5 - 1.5 * t))]; }), SUu, .09);
    },
    1(t) {
      const { v, T, k, b } = ici(1, t), z = v ? .68 : .80, o = v ? { x0: -4.55, x1: 4.55, y: -1.5, A: 2 * z, B: 3 * z, l: 3.0, main: .95, w: .14 } : { x0: -8.9, x1: 8.9, y: -2.1, A: 2 * z, B: 3 * z, l: 4.3 }, n = o.x1 + o.l / 2, fin = SC[2].t0 - .15;
      const s = SUfrein(t, T(1, 'bleue', -.5), T(2, 'ajoutent', -.1), n, .9) + SUpart(t, b(3) + .1, fin, n - o.l * .35, .5); SUcorde(s, o);
      const e = Math.min(k(2, 'ajoutent', .1, .2), 1 - seg(t, b(3) - .05, b(3) + .2)), g = Math.min(k(2, 'plus', .2, .2), 1 - seg(t, b(3) - .05, b(3) + .2)), y = o.y, d = v ? .68 : .80, L1 = (s_, x, yy, c, al, a2) => Dc.mot(s_, x, yy, v ? .56 : .62, al, { c, w: 760, al: a2 });
      if (e > .01) { D.ligne([[-o.l * .62, y], [o.l * .9, y]], '#8a94ab', .045, e, { tirets: 1 }); Dc.vec(0, y, 0, o.A, SUu, { al: e, w: .17, bord: 0 }); Dc.vec(0, y + o.A, 0, o.B, SUd, { al: e, w: .17, bord: 0 }); L1(_('20 cm', '20 cm'), -.30, y + o.A * .5, '#1766c2', e, 'right'); L1(_('30 cm', '30 cm'), -.30, y + o.A + o.B * .42, '#c25000', e, 'right'); }
      if (g > .01) { const X = o.l * .62; D.ligne([[.3, y + o.A + o.B], [X + .25, y + o.A + o.B]], '#8a94ab', .045, g, { tirets: 1 }); D.ligne([[X, y + .06], [X, y + o.A + o.B - .06]], SUs, .11, g, { fleche: 1, tete: .34 }); L1('50 cm', X + .30, y + (o.A + o.B) * .55, SUs, g, 'left'); }
    },
    2(t) {
      const { v, T, k, b } = ici(2, t), z = v ? .74 : .80, o = v ? { x0: -4.55, x1: 4.55, y: .2, A: 3 * z, B: -3 * z, l: 3.3, main: .95, w: .14 } : { x0: -8.9, x1: 8.9, y: -.35, A: 3 * z, B: -3 * z, l: 4.6 }, n = o.x1 + o.l / 2, q = n - o.l * .72, y = o.y;
      const go = T(3, 'ressortent', -.35), s = SUfrein(t, T(0, 'bas', -1.5), T(0, 'bas', 1.1), q, .6) + SUfrein(t, b(2) + .05, T(2, 'plate', -.1), n - q, .8) + SUpart(t, go, SC[3].t0 - .1, n - o.l * .30, .4), R = SUcorde(s, o), part = 1 - seg(t, go - .2, go + .05);
      const e = Math.min(k(1, 'negatif', .9, .2), 1 - seg(t, b(2) - .1, b(2) + .15)), f = (c, x, h, s_, al) => { D.ligne([[x - .9, y], [x + .9, y]], '#8a94ab', .04, al, { tirets: 1 }); Dc.vec(x, y, 0, h, c, { al, w: .16, bord: 0 }); Dc.mot(s_, x, y + h + Math.sign(h) * .62, v ? .60 : .66, al, { c: c === SUu ? '#1766c2' : '#c25000', w: 760 }); };
      f(SUu, R.xa, o.A, '+30 cm', e); f(SUd, R.xb, o.B, '−30 cm', e);
      const g = Math.min(k(2, 'plate', .5, .1), 1 - seg(t, b(3) - .1, b(3) + .15)); if (g > .01) Dc.eq([pu('+30'), ' + ', pd('(−30)'), ' = ', ps('0 cm')], 0, v ? 4.2 : 3.45, v ? .78 : .86, g);
      const m = Math.min(k(3, 'bouge', .2, .25), part); if (m > .01) { for (let i = -6; i <= 6; i++) { const X = i / 7.2 * o.l / 2, d = -(On.impulsion(X + .01, o.l) - On.impulsion(X - .01, o.l)) / .02 * o.l / Math.PI * (v ? 1.5 : 1.7); if (Math.abs(d) > .16) Dc.vec(X, y + Math.sign(d) * .12, 0, d * m, SUm, { al: m, w: .12, bord: 0 }); } lab(_('ces points descendent', 'these points go down'), v ? -2.55 : -4.2, v ? -2.55 : -2.75, m, P.sarcelle, v ? .44 : .50); lab(_('ceux-ci montent', 'these ones go up'), v ? 2.75 : 4.1, v ? 2.95 : 2.05, m, P.sarcelle, v ? .44 : .50); }
    },
    3(t) {
      const { v, T, k, b } = ici(3, t), c = v ? .98 : .96, [x, y] = v ? [0, 1.55] : [-5.0, -.55], al = ici(3, t).al, M = [-4, -3, -2, -1, 0, 1, 2, 3], S = i => SUA(i) + SUB(i), pale = k(2, 'forme', .2, .3), f = L(1, .45, pale), sg = n => (n < 0 ? '−' : '') + Math.abs(n), pa = n => n < 0 ? `(${sg(n)})` : sg(n);
      SUpapier(x, y, c, -5, 5, -3, 4, al); SUtrait(SUA, -5, 5, x, y, c, SUu, .11, al * f); SUtrait(SUB, -5, 5, x, y, c, SUd, .11, al * f);
      const e0 = k(0, 'endroit', .2, .3), e1 = k(1, 'bleue', .2, .25), e2 = k(1, 'orange', .3, .2), e3 = k(1, 'orange', -.25, .7), fl = (i, a, h, col, al_, dx = 0) => { if (Math.abs(h) > .1 && al_ > .01) Dc.vec(x + i * c + dx, y + a * c, 0, h * c, col, { al: al_, w: .15, bord: 0 }); };
      if (e0 > .01) { D.ligne([[x, y - 3 * c], [x, y + 4 * c]], '#5b6b88', .06, e0 * (1 - pale * .7), { tirets: 1 }); D.ring(x, y, .26, e0 * (1 - e1), INK, .07); }
      fl(0, 0, 2, SUu, e1 * (1 - pale)); fl(0, 2, -1, SUd, e2 * (1 - pale), .16);
      const t0 = b(2) + .1, t1 = T(2, 'relie', -.4), ot = M.filter(i => i), q = (i, n) => seg(t, L(t0, t1, n / ot.length), L(t0, t1, n / ot.length) + .3); ot.forEach((i, n) => { const a = q(i, n) * (1 - seg(t, t1, t1 + .5)); fl(i, 0, SUA(i), SUu, a); fl(i, SUA(i), SUB(i), SUd, a, SUA(i) ? .16 : 0); });
      const r = seg(t, T(2, 'relie', -.1), T(2, 'forme', .2)); SUtrait(S, -5, L(-5, 5, r), x, y, c, SUs, .17, r > .01 ? 1 : 0); D.ball_([x, y + c], .19, SUs, e3); ot.forEach((i, n) => D.ball_([x + i * c, y + S(i) * c], .17, SUs, q(i, n)));
      const [X, Y, z] = v ? [0, -2.65, .92] : [5.2, 2.3, 1.02]; Dc.eq([pu('2', e1), { ...pd(' + (−1)', e2) }, { ...ps(' = 1', e3) }], X, Y, z, e1);
      [[-1, 0], [1, 1], [2, 2]].forEach(([i, n]) => { const a = q(i, ot.indexOf(i)); Dc.eq([pu(sg(SUA(i))), ' + ', pd(pa(SUB(i))), ' = ', ps(sg(S(i)))], v ? (n === 1 ? 2.75 : -2.75) : X, v ? (n === 2 ? -4.75 : -3.85) : Y - 1.35 - n * 1.0, v ? .62 : .72, a * (v && n === 2 ? 0 : 1)); });
      const p = k(3, 'superposition', .6, .2); lab(_('principe de superposition', 'principle of superposition'), v ? 0 : X, v ? -5.05 : -3.05, p, P.violet, v ? .60 : .62);
    },
    4(t) {
      const { v, T, k, b } = ici(4, t), a = v ? .86 : .66, l = v ? 4.3 : 5.2, [x0, x1] = v ? [-4.7, 5.5] : [-9.2, 9.9], Y = v ? [4.5, 2.0, -1.8] : [3.4, 1.0, -1.6], g0 = T(2, 'demi', -.7), g1 = T(3, 'nulle', .2), q = .22 * (Math.min(t, g0) - ici(4, t).s) + .22 * Math.max(0, t - g1), dl = seg(t, T(2, 'demi', -.3), T(2, 'creux', -.5)) * .5, f1 = x => a * Math.sin(W * (x / l - q)), f2 = x => a * Math.sin(W * (x / l - q - dl)), ks = seg(t, b(1) + .1, T(1, 'ensemble', .2));
      const cr = [], n0 = Math.ceil((x0 + .25) / l - q - .25); for (let n = n0; n < n0 + 8; n++) { const X = l * (q + .25 + n); if (X < x1 - .2) cr.push(X); } On.addition(f1, f2, x0, x1, Y, { al: ici(4, t).al, signes: 0, k: ks, en: ks > .6 ? cr : [] }); const sg = seg(t, b(1), b(1) + .3); for (const [s, i] of [['+', 0], ['=', 1]]) D.big(s, x0 + .1, (Y[i] + Y[i + 1]) / 2 + (i ? .35 : 0), v ? .70 : .74, sg, { note: false });
      const c1 = Math.min(k(1, 'constructive', .4, .2), 1 - seg(t, b(2) - .1, b(2) + .2)), c2 = k(3, 'destructive', .4, .2); lab(_('interférence constructive', 'constructive interference'), v ? 0 : .3, v ? -4.9 : -3.65, c1, P.violet, v ? .62 : .62); lab(_('interférence destructive', 'destructive interference'), v ? 0 : .3, v ? -4.9 : -3.65, c2, P.violet, v ? .62 : .62);
      const d = Math.min(k(2, 'demi', .3, .2), 1 - seg(t, g1 - .2, g1 + .1)), c0 = cr[v ? 0 : 1]; if (d > .01 && dl > .05) { const y = Y[1] + a + (v ? .32 : .50); D.ligne([[c0, y], [c0 + l * dl, y]], INK, .08, d, { fleche: 1, tete: .28 }); if (dl > .3) Dc.mot('½ λ', c0 + l * dl + .25, y + .02, v ? .60 : .62, d, { al: 'left', w: 760, c: INK }); }
      const n = k(3, 'nulle', .2, .2); if (n > .01) Dc.mot(_('somme nulle', 'the sum is zero'), v ? 0 : .3, Y[2] + (v ? 1.45 : 1.20), v ? .56 : .60, n, { w: 700, c: SUs });
    },
    5(t) {
      if (!D.v && D.toile.width === 1200 && D.toile.height === 675) return SUimage();
      const { v, s, T, k, b } = ici(5, t), R = SUsalle(v, 3.0 * (1 - seg(t, b(2) - .5, b(2) + .3))), z = R.z, S = [[...R.A, 0, 1], [...R.B, 0, 1]], t0 = T(0, 'parleurs', -.2), q = Math.max(0, .8 * (t - t0)), calme = seg(t, b(2) - .2, b(2) + .3), y = keys(t, 0, [[T(1, 'fort', .15), T(1, 'faible', -.15), SUf1], [T(1, 'faible', .35), T(1, 'nouveau', .05), SUf2], [b(2) - .1, T(2, 'milieu', -.05), 0], [b(3) + .1, T(3, 'demi', -.5), SUf1], [b(4) + .05, T(4, 'entiere', -.1), SUf2]]), M = R.P(5, y), fo = On.fort(...M, S, z);
      const [cx, cy, cw, ch] = R.cadre; D.plaque(cx, cy, cw, ch, '#6fa9e2', 1, .2); On.nappe(cx, cy, cw, ch, S, { l: z, q, al: seg(t, t0, t0 + 1.1) }); D.plaque(cx, cy, cw, ch, '#f4f7fc', calme * .78, .2);
      const lo = Math.max(y, seg(t, T(1, 'faible'), T(1, 'nouveau', .05)) * SUf2), e = Math.min(k(1, 'fort', .5, .1), 1); if (e > .01) { const n = Math.round(lo / .09); for (let i = 0; i < n; i++) { const p = R.P(5, i * .09 + .045); D.plaque(...p, v ? .125 : .42, v ? .42 : .125, melange('#ffffff', '#e86400', On.fort(...p, S, z)), e * (1 - calme * .45), 0); } }
      const la = Math.min(k(0, 'metre', .5, .2), 1 - seg(t, b(1) - .1, b(1) + .2)); if (la > .01) { const c0 = R.P(1.5 + mod(q - .5, 1), 1), c1 = [c0[0] + (v ? 0 : z), c0[1] - (v ? z : 0)]; D.ligne([c0, c1], '#ffffff', .26, la); D.ligne([c0, c1], INK, .10, la, { fleche: 1, tete: .28 }); Dc.mot(_('λ = 1 m', 'λ = 1 m'), v ? c0[0] + .35 : (c0[0] + c1[0]) / 2, v ? (c0[1] + c1[1]) / 2 : c0[1] + .55, .62, la, { w: 760, c: INK, al: v ? 'left' : 'center' }); }
      const dd = SUd_(y), ar = (i, j, m) => Math.min(k(i, m, j, .2), 1 - seg(t, b(i + 1) - .15, b(i + 1) + .05)), E = [ar(2, .3, 'milieu'), ar(3, .25, 'demi'), Math.min(k(4, 'entiere', .2, .2), 1)], tr = Math.max(...E), pl = E[1] > .01 ? .5 : E[2] > .01 ? 1 : 0;
      if (tr > .01) { const qq = .8 * t, A = SUtrajet(R.A, M, z, qq, SUu, tr), B = SUtrajet(R.B, M, z, qq, SUd, tr, { plus: (dd[1] - dd[0]) * z }), nm = (Q, c, d, sg, w) => { const p = Q.en(Q.d * w); Dc.mot(Dc.q(d, 1, 'm'), p[0] + Q.n[0] * sg, p[1] + Q.n[1] * sg, v ? .52 : .56, tr, { c, w: 760 }); }; nm(A, '#1766c2', dd[0], v ? .98 : .72, .48); nm(B, '#c25000', dd[1], v ? -.98 : -.74, .55); }
      for (const p of [R.A, R.B]) On.dessus('enceinte', p[0] - (v ? 0 : .28), p[1] + (v ? .28 : 0), v ? 2.3 : 2.4, { rot: R.r }); On.dessus('personne', ...M, v ? 2.0 : 2.1, { rot: v ? Math.PI / 2 : Math.PI, qui: 1, al: seg(t, s + .2, s + .6) });
      if (tr > .01 && pl) { const Q = [M[0] - R.B[0], M[1] - R.B[1]], n = Math.hypot(...Q), p = [R.B[0] + Q[0] / n * pl * z / 2, R.B[1] + Q[1] / n * pl * z / 2]; Dc.mot('+ ' + (pl === .5 ? '½ λ' : 'λ'), p[0] + (v ? -.98 : .55), p[1] + (v ? -.25 : -.82), .58, tr, { c: '#7a5a00', w: 780 }); }
      const pa = k(1, 'fort', .6, .1), ond = calme, [X, Yv] = v ? [0, -2.95] : [L(7.0, 5.9, calme), 2.95], dy = L(v ? -.9 : -3.0, 0, ond); if (pa > .01) { Dc.mot(_('le son', 'the sound'), X - 2.9 + (v ? 0 : .5), Yv + .05 + dy, v ? .52 : .58, pa, { w: 700, c: '#59607a', al: 'right' }); SUvolume(X + .3 + (v ? 0 : .4), Yv + dy, fo, pa, v ? .88 : 1); }
      if (ond > .01) { const a = v ? .42 : .55, l = v ? 3.4 : 3.3, Y = v ? [-3.95, -3.95, -5.1] : [1.55, .1, -2.45], [x0, x1] = v ? [-5.1, 5.3] : [1.5, 9.9], qq = .8 * t, ph = dd[1] - dd[0], f1 = x => a * Math.sin(W * (x / l - qq)), f2 = x => a * Math.sin(W * (x / l - qq + ph)); if (v) { const g = (f, c, y_, w) => D.ligne(Array.from({ length: 161 }, (_, i) => { const X_ = L(x0, x1, i / 160); return [X_, y_ + f(X_)]; }), c, w, ond); for (const y_ of [Y[0], Y[2]]) D.ligne([[x0, y_], [x1, y_]], '#9aa6bd', .035, ond, { tirets: 1 }); g(f1, SUu, Y[0], .24); g(f2, SUd, Y[0], .08); g(x => .68 * (f1(x) + f2(x)), SUs, Y[2], .13); } else { On.addition(f1, f2, x0, x1, Y, { al: ond }); Dc.mot(_('ce qui arrive à l’oreille', 'what reaches the ear'), x0 + .1, Y[2] + 1.42, .48, ond, { al: 'left', w: 650, c: SUs }); } }
    },
    6(t) {
      const { v, T, k, b } = ici(6, t), h = v ? 3.5 : 5.0, [x, y] = v ? [-1.7, 3.3] : [-6.6, .65], [x0, x1] = v ? [-4.9, 5.3] : [-1.7, 9.8], Y = v ? [-1.0, -2.75, -4.85] : [2.55, .35, -2.35], a = v ? .55 : .62, l = 1.9, m = k(3, 'voix', .3, .4), u = X => (X - x0) / l - 1.1 * t;
      cabine(v, t); if (v) D.plaque(0, -2.95, 11.3, 6.5, '#ffffff', .97, .2); else D.plaque(4.3, 0, 12.3, 8.2, '#ffffff', .97, .25); D.coupe(() => { const g = D.g; g.beginPath(); g.rect(D.X(-12), D.Y(v ? 6.5 : 6), D.X(v ? 12 : -2.0) - D.X(-12), D.Y(v ? .30 : -6) - D.Y(v ? 6.5 : 6)); }, () => { SUsiege(x, y, h); On.tete(x, y, h, { qui: 5, porte: 'casque' }); });
      const r1 = k(0, 'micro', .2, .3), r2 = k(1, 'opposee', .6, .3), r3 = k(2, 'somme', .5, .4), rp = k(2, 'joue', .2, .2), hum = X => Math.sin(W * u(X)), vo = X => SUvoix(u(X) * .62), w1 = X => L(hum(X), vo(X), m), w2 = X => -L(.93 * hum(X), .93 * SUvoix(u(X) * .62 + .045), m);
      On.arcs(x - (v ? 3.6 : 3.4), y + .3, SUflot(2.6 * t, v ? 3.0 : 2.5, .55), { rot: 0, ouv: 26, pas: .55, n: 30, r0: .2, r1: v ? 3.0 : 2.5, c: SUu, al: .9, w: .08 }); if (rp > .01) On.arcs(x + .01 * h, y, SUflot(2 * t, .38 * h, .36), { rot: 0, ouv: 48, pas: .36, n: 30, r0: .19 * h, r1: .38 * h, c: SUd, al: rp, w: .085 });
      const mi = [x - .075 * h, y + .10 * h]; D.ball_(mi, .030 * h, '#11162a', 1); D.ball_(mi, .016 * h, '#9aa6c0', 1); if (r1 > .01) { D.ring(...mi, .055 * h, r1, '#1f7fe0', .07); }
      const ligne = (f, i, c, al, w) => { if (al < .01) return; D.ligne([[x0, Y[i]], [x1, Y[i]]], '#9aa6bd', .035, al, { tirets: 1 }); D.ligne(Array.from({ length: 241 }, (_, j) => { const X = L(x0, x1, j / 240); return [X, Y[i] + a * f(X)]; }), c, w, al); }, nom = (s, i, c, al) => Dc.mot(s, x0, Y[i] + a + (v ? .36 : .46), v ? .48 : .54, al, { al: 'left', c, w: 720 });
      ligne(w1, 0, SUu, r1, .11); nom(_('ce que le micro entend', 'what the microphone hears'), 0, '#1766c2', r1); ligne(w2, 1, SUd, r2, .11); nom(_('ce que le haut-parleur ajoute', 'what the loudspeaker adds'), 1, '#c25000', r2); ligne(X => w1(X) + w2(X), 2, SUs, r3, .14); nom(_('ce qui arrive à l’oreille', 'what reaches the ear'), 2, SUs, r3);
      for (const [s, i, al] of [['+', 0, r2], ['=', 1, r3]]) D.big(s, v ? 4.9 : 9.5, (Y[i] + Y[i + 1]) / 2 + .06, v ? .66 : .74, al, { note: false });
      const vt = k(3, 'voix', .1, .3); if (vt > .01) lab(_('une voix', 'a voice'), v ? 4.1 : 8.5, Y[0] + a + (v ? .40 : .50), vt, P.bleu, v ? .46 : .52);
    },
    bilan(t) {
      const v = D.v, s = SC.bilan.t0, T = (j, m, p = 0) => at('bilan', j, m) + p, K = (j, m, d = .4) => seg(t, T(j, m) - d, T(j, m) + .15), cs = v ? [[0, 3.95], [0, 0], [0, -3.95]] : [[-6.95, 0], [0, 0], [6.95, 0]], [w, h] = v ? [10.9, 3.65] : [6.6, 7.9], mot = (s_, x, y, al, c = INK, a2) => Dc.mot(s_, x, y, v ? .50 : .56, al, { c, w: 700, al: a2 });
      const e = [Math.max(seg(t, s + .1, s + .5), .001), K(1, 'crete', .6), K(2, 'trajets', 1.1)]; cs.forEach(([x, y], i) => D.carte(x, y, w, h, e[i]));
      { const [x, y] = cs[0], al = e[0], z = v ? .38 : .62, X = v ? x - 2.5 : x, Y0 = v ? y - 1.15 : y - 1.1, l = v ? 2.7 : 3.4, fa = q => 2 * z * On.impulsion(q - X, l), fb = q => 3 * z * On.impulsion(q - X, l), k = K(0, 'ajoutent', .2); SUhalo(fa, X - l * .48, X + l * .48, Y0, SUu, al, .40); SUhalo(fb, X - l * .48, X + l * .48, Y0, SUd, al, .40); On.corde(q => (fa(q) + fb(q)) * k, X - (v ? 2.4 : 2.9), X + (v ? 2.4 : 2.9), Y0, { w: .13, al }); mot(_('les hauteurs|s’ajoutent', 'the heights|add up'), v ? x + 2.7 : x, v ? y + .25 : y - 2.55, al); }
      { const [x, y] = cs[1], al = e[1], a = v ? .34 : .43, d = (X, Yy, lg, op, al_) => { const l = lg / 2, f1 = q => a * Math.sin(W * ((q - X) / l - .5 * t)), f2 = q => (op ? -1 : 1) * f1(q), g = (f, c, y_, w_) => D.ligne(Array.from({ length: 101 }, (_, i) => { const q = X - lg / 2 + lg * i / 100; return [q, y_ + f(q)]; }), c, w_, al_), up = Yy + (v ? .85 : .66), dn = Yy - (v ? .50 : .62); g(f1, SUu, up, op ? .10 : .25); g(f2, SUd, up, .08); g(q => f1(q) + f2(q), SUs, dn, .13); }; const k2 = K(1, 'creux', .4); if (v) { d(x - 2.75, y + .15, 4.4, 0, al); d(x + 2.75, y + .15, 4.4, 1, al * k2); mot(_('grande', 'large'), x - 2.75, y - 1.5, al); mot(_('petite', 'small'), x + 2.75, y - 1.5, al * k2); } else { d(x, y + 2.50, 5.4, 0, al); d(x, y - 1.35, 5.4, 1, al * k2); mot(_('crête sur crête : grande', 'crest on crest: large'), x, y + .38, al); mot(_('crête sur creux : petite', 'crest on trough: small'), x, y - 2.95, al * k2); } }
      { const [x, y] = cs[2], al = e[2], z = v ? .62 : .66, A = [x - (v ? 4.3 : 2.3), y + (v ? .85 : 2.6)], B = [A[0], y + (v ? -.95 : .9)], M = [x + (v ? .2 : 2.3), y + (v ? .55 : 2.1)]; if (al > .01) { SUtrajet(A, M, z, .5 * t, SUu, al, { a: .13 }); SUtrajet(B, M, z, .5 * t, SUd, al, { a: .13 }); for (const p of [A, B]) On.dessus('enceinte', p[0] - .25, p[1], 2.0, { al }); On.dessus('personne', ...M, 1.9, { rot: Math.PI, qui: 1, al }); const X = v ? x + 3.1 : x, Y1 = v ? y + 1.05 : y - .75; Dc.mot(_('différence :', 'difference:'), X, v ? Y1 + .1 : Y1 + .1, v ? .46 : .54, al, { c: '#59607a', w: 650 }); mot(_('0, λ, 2λ : fort', '0, λ, 2λ: loud'), X, Y1 - (v ? .85 : 1.0), al, '#c25000'); mot(_('½ λ, 1½ λ : faible', '½ λ, 1½ λ: faint'), X, Y1 - (v ? 1.75 : 2.0), al, '#1766c2'); } }
    }
  };
}
