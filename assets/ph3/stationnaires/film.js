/* Standing waves: a wave and its reflection, loops that stay in place, nodes and antinodes, the frequencies that work, the vibrator in the lab, sand on a plate */
const STu = On.C.un, STd = On.C.deux, STs = On.C.somme, STn = On.C.noeud, STv = On.C.ventre, STw = 2 * Math.PI, STfil = '#8a70dd';
/* value and turns done since the first time, for a frequency given by points [time, value] joined by straight lines */
function STtours(t, P) {
  if (t <= P[0][0]) return [P[0][1], P[0][1] * (t - P[0][0])]; let q = 0;
  for (let i = 1; i < P.length; i++) { const [a, f] = P[i - 1], [b, g] = P[i]; if (t < b) { const h = L(f, g, (t - a) / (b - a)); return [h, q + (f + h) / 2 * (t - a)]; } q += (f + g) / 2 * (b - a); }
  const [b, g] = P[P.length - 1]; return [g, q + g * (t - b)];
}
/* a rope that moves every which way: several standing waves at once (s from 0 to 1, q = turns of the slowest, times 3) */
const STfou = (s, q) => [[1, .30, .1], [2, .44, .55], [3, .40, .2], [5, .30, .7], [7, .17, .35]].reduce((r, [n, a, p]) => r + a * Math.sin(Math.PI * n * s) * Math.sin(STw * (n * q / 3 + p)), 0);
/* a brick wall whose left side is at x + .3, with hooks at the heights Y */
function STmur(x, bas, haut, Y = []) {
  const w = 3, X = x + .30; D.plaque(X + w / 2, (bas + haut) / 2, w, haut - bas, '#b3bccb', 1, 0);
  for (let i = 0, y = bas; y < haut; y += .48, i++) { D.ligne([[X, y], [X + w, y]], '#9aa5b9', .04); for (let u = i % 2 ? .55 : 1.1; u < w; u += 1.1) D.ligne([[X + u, y], [X + u, Math.min(haut, y + .48)]], '#9aa5b9', .04); } D.ligne([[X + .03, bas], [X + .03, haut]], '#d5dbe6', .07);
  for (const y of Y) { D.plaque(x + .25, y, .14, .42, '#59607a', 1, .03); D.ring(x + .12, y, .12, 1, '#59607a', .075); }
}
const STtrait = (f, a, b, y, c, w, al = 1) => { if (al > .01 && b > a + .02) D.ligne(Array.from({ length: 201 }, (_, i) => { const x = L(a, b, i / 200); return [x, y + f(x)]; }), c, w, al); };
/* n loops between x0 and x1 at the moment q (turns): the zone covered, the string, the nodes (o.n = how visible) */
function STboucles(x0, x1, y, n, A, q, o = {}) {
  const al = o.al ?? 1; if (al < .01) return; const e = x => A * Math.sin(Math.PI * n * (x - x0) / (x1 - x0)), k = Math.cos(STw * q); On.fuseau(e, x0, x1, y, { c: STs, al: al * (o.zone ?? 1), fort: o.fort || .20 }); On.corde(x => e(x) * k, x0, x1, y, { lisse: 1, w: o.w || .13, c: o.c || STfil, al });
  if (o.n > .01) for (let j = 0; j <= n + 1e-6; j++) D.ball_([x0 + (x1 - x0) * j / n, y], o.r || .18, STn, o.n * al);
}
/* the string of 1.20 m shaken at f hertz where the wave goes at V m/s; u = units for 1 m, q = turns. Loops only at the right frequencies */
const STregime = (x0, u, f, V, q, a = .13) => { const R = On.regime({ L: 1.2, v: V, f, a, perte: .08 }); return { y: x => R.y((x - x0) / u, q / f), A: x => R.A((x - x0) / u) }; };
/* a bench top from a to b at the height y, and a post on it with a hook at (x, Y) */
const STtablette = (a, b, y) => { D.plaque((a + b) / 2, y - .15, b - a, .30, '#c2935f', 1, .04); D.plaque((a + b) / 2, y - .36, b - a - .3, .16, '#a5763f', 1, 0); };
function STpoteau(x, y, Y) { D.plaque(x + .42, (y + Y + .9) / 2, .30, Y + .9 - y, '#8e98ad', 1, .05); D.plaque(x + .36, (y + Y + .9) / 2, .08, Y + .9 - y, '#c6cddb', 1, .03); D.plaque(x + .42, y + .08, 1.2, .18, '#59607a', 1, .04); D.plaque(x + .25, Y, .16, .36, '#59607a', 1, .03); D.ring(x + .12, Y, .12, 1, '#59607a', .075); }
/* double arrow, up and down */
const STdouble = (x, y, h, c, al, w = .11) => { if (al > .01) { D.ligne([[x, y], [x, y + h]], c, w, al, { fleche: 1, tete: .30 }); D.ligne([[x, y], [x, y - h]], c, w, al, { fleche: 1, tete: .30 }); } };
/* a metal plate held in its middle and shaken near one side: the sand seen from above (k: 0 everywhere, 1 on the nodes), and the front edge seen from the side. Its nodes are the same */
const STbord = (M, a) => (Math.cos(M[1] * Math.PI * a) - Math.cos(M[0] * Math.PI * a)) / (M[0] === 1 ? 1.54 : 1.86);
function STplaque(x, y, w, M, k, q, o = {}) {
  const al = o.al ?? 1, yb = y - w / 2 - o.d, A = o.a || .34, e = Math.cos(STw * q) * (o.k ?? 1), lg = o.liens || 0, n = M[0] === 1 ? 2 : 4; if (al < .01) return;
  const P = s => Array.from({ length: 101 }, (_, i) => [x - w / 2 + w * i / 100, yb + s * A * STbord(M, i / 100)]); D.plaque(x, yb - o.h * .5 - .10, .16, o.h - .1, '#7d879d', al, .03); D.plaque(x, yb - o.h + .06, 1.1, .16, '#59607a', al, .04);
  if (lg > .01) for (let j = 0; j <= n; j++) { const X = x - w / 2 + w * j / n; D.ligne([[X, y - w / 2 - .12], [X, yb + .12]], STn, .05, lg * al, { tirets: 1 }); }
  D.ligne([...P(1), ...P(-1).reverse()], STs, 0, .16 * al * (o.k ?? 1), { ferme: 1, plein: STs }); On.vibreur(x - .20 * w, yb, o.h, e * A * STbord(M, .30), { al }); D.ligne(P(e), '#2b3350', .15, al); D.ligne(P(e).map(([a, b]) => [a, b + .03]), '#8f9bb8', .06, al); D.plaque(x, yb, .24, .24, '#59607a', al, .04);
  if (lg > .01) for (let j = 0; j <= n; j++) D.ball_([x - w / 2 + w * j / n, yb], .14, STn, lg * al); On.chladni(x, y, w, M[0], M[1], k, { al, t: o.t, grain: o.grain });
}
/* the picture of the list */
function STimage() {
  D.plaque(0, 0, 60, 60, '#e9edf7', 1, 0); STmur(8.3, -8, 8, [-.1]); const x0 = -7.6, x1 = 8.3, n = 3, y = -.1, e = x => 3.3 * Math.sin(Math.PI * n * (x - x0) / (x1 - x0)); On.fuseau(e, x0, x1, y, { c: STs, fort: .24 }); for (const k of [-.72, -.30, .30]) STtrait(x => e(x) * k, x0, x1, y, STs, .07, .35); On.corde(x => e(x) * .92, x0, x1, y, { w: .34 }); On.main(x0, y, 1.9);
  for (let j = 1; j < n; j++) D.ball_([x0 + (x1 - x0) * j / n, y], .36, STn, 1);
}
function creerFilm({ at, SC, _, LG }) {
  const { scn, lab, C, P } = Dc;
  const ici = (i, t) => { const s = SC[i].t0; return { v: D.v, s, al: scn(t, s), T: (j, m, p = 0) => at(i, j, m) + p, k: (j, m, d = .3, e = .2) => seg(t, at(i, j, m) - d, at(i, j, m) + e), b: j => SC[i].beats[j].t0 }; };
  const pc = c => (s, al) => ({ t: s, c, w: 780, al: al == null ? undefined : Math.max(.001, al) }), pl = pc('#5b36b0'), pf = pc('#b01560'), pv = pc('#1f55e0');
  const fond = () => D.plaque(0, 0, 60, 60, '#eef1f7', 1, 0), fl = (x, a, h, c, al) => { if (Math.abs(h) > .10 && al > .01) Dc.vec(x, a, 0, h, c, { al, w: .15, bord: 0 }); };
  /* the lab: the string between the vibrator and the pulley, its mass */
  const labo = (v, m, o = {}) => {
    const [x0, u, y] = v ? [-4.35, 7.2, .1] : [-7.7, 12, -.15], x1 = x0 + 1.2 * u, h = v ? 1.75 : 2.1, r = .26, yb = y - h; C5.labo(yb, 1, { banc: 0 }); D.plaque((-12 + x1 - .15) / 2, yb - .17, x1 - .15 + 12, .34, '#c2935f', 1, .03); D.plaque((-12 + x1 - .15) / 2, yb - .46, x1 - .15 + 11.6, .26, '#a5763f', 1, 0); if (!v) D.plaque(x1 - 1.0, yb - 3.2, .5, 5.2, '#a5763f', 1, 0);
    D.ligne([[x1 - .35, yb - .1], [x1 - .05, y - r]], '#7d879d', .13); Dc.poulie(x1, y - r, r); const g = (M, al) => { if (al < .01) return; const w = M === 200 ? .62 : .84, H = M === 200 ? .72 : 1.05, yy = y - r - (v ? .55 : .75); D.ligne([[x1 + r, y - r], [x1 + r, yy]], '#7a5cd0', .07, al); C5.laiton(x1 + r, yy - H / 2 - w * .48, w, H, 0, { al }); Dc.mot(M + ' g', x1 + r + (v ? .12 : .1), yy - H - w * .48 - .36, v ? .48 : .50, al, { w: 760, c: '#6b4c00' }); }; g(200, 1 - m); g(450, m);
    return { x0, x1, u, y, h };
  };
  return {
    0(t) {
      const { v, s, T, k } = ici(0, t), z = v ? 2.55 : 2.75, [px, py] = v ? [-4.75, -4.7] : [-9.1, -3.55], yr = py + 1.06 * z, x0 = px + .50 * z, x1 = v ? 4.6 : 8.7, A = v ? 1.45 : 1.55, m = seg(t, T(1, 'boucles', -.9), T(1, 'boucles', .35)), q = 1.15 * (t - s), H = L(.42 * Math.sin(STw * 1.35 * (t - s)) * (.6 + .4 * Math.sin(1.9 * t)), .10 * Math.sin(STw * q), m);
      D.plaque(0, 0, 60, 60, '#e6ebf4', 1, 0); for (const x of v ? [-3.3, 1.2] : [-7.4, -2.6, 2.2, 6.6]) { const [y, w, h] = v ? [4.1, 3.3, 1.9] : [3.45, 3.4, 1.1]; D.plaque(x, y, w + .24, h + .24, '#c3ccdb', 1, .06); D.plaque(x, y, w, h, '#bfe0f7', 1, .03); D.ligne([[x, y - h / 2], [x, y + h / 2]], '#c3ccdb', .10); } D.plaque(0, py + .35, 60, .5, '#d3dae6', 1, 0); STmur(x1, -9, 9, [yr]); Dc.sol(py, 'bois');
      const f = X => { const a = (X - x0) / (x1 - x0); return H * (1 - a) ** 5 + (1 - m) * A * STfou(a, 1.5 * (t - s)) + m * A * Math.sin(3 * Math.PI * a) * Math.cos(STw * q); }; On.fuseau(X => A * Math.sin(3 * Math.PI * (X - x0) / (x1 - x0)), x0, x1, yr, { c: STs, al: k(1, 'boucles', -.1, .6), fort: .22 });
      Dc.perso(px, py, z, { qui: 3, pose: 'debout', mains: [[.47, 1.05 + H / z], [.50, 1.07 + H / z]] }); On.corde(f, x0, x1, yr, { w: .17 });
      const e = k(1, 'place', .2, .3); for (const j of [1, 2]) { const X = L(x0, x1, j / 3); D.ring(X, yr, .30 + .12 * (1 - e), e, STn, .08); } D.big('?', L(x0, x1, .5), v ? 1.35 : 2.0, v ? 2.0 : 1.75, k(2, 'immobile', .9, -.3), { c: STs, w: 800, note: false });
    },
    1(t) {
      const { v, s, T, k, b } = ici(1, t), [x0, x1] = v ? [-4.3, 4.75] : [-8.2, 8.6], n = v ? 2 : 3, l = (x1 - x0) / n, a = v ? .62 : .60, Y = v ? [4.15, 1.75, -2.2] : [2.85, .85, -1.92], W = STw;
      const t0 = s + .3, tf = b(1) + .25, r = 2 * n / (tf - t0 - .2), q = Math.max(0, STtours(t, [[t0, r], [tf - .4, r], [tf, 0], [T(1, 'contraires', -.5), 0], [T(1, 'contraires', -.1), .40]])[1]), f1 = x => a * Math.sin(W * (q - (x - x0) / l)), f2 = x => -a * Math.sin(W * (q + (x - x0) / l)), F1 = Math.min(x1, x0 + l * q), F2 = Math.max(x0, x1 - l * (q - n)), kr = seg(t, b(2) - .02, b(2) + .45);
      fond(); STmur(x1, -9, 9, kr > .02 ? [Y[2]] : []); for (const i of [0, 1]) D.ligne([[x0, Y[i]], [x1, Y[i]]], '#9aa6bd', .035, 1, { tirets: 1 }); STtrait(f1, x0, F1, Y[0], STu, .12); STtrait(f2, F2, x1, Y[1], STd, .12);
      const boule = (X, y, c) => D.ball_([X, y], .15, c, cl((X - x0) * 2) * cl((x1 - X) * 2)); for (let m = -1; m < 2 * n + 2; m++) { const X = x0 + l * mod(q - .25, 1) + l * m, Z = x0 + l * (mod(.75 - q, 1) + m); if (X > x0 && X < F1 - .1) boule(X, Y[0] + a, STu); if (Z > F2 + .1 && Z < x1) boule(Z, Y[1] + a, STd); }
      const g = Math.min(seg(t, b(1) + .35, b(1) + .75), 1 - seg(t, T(1, 'contraires', -.75), T(1, 'contraires', -.45)));
      const nom = (s_, i, c, al, sens, p) => { const z = v ? .54 : .56, y = Y[i] + a + .44, w = D.width(s_, z * D.u, 760) / D.u; Dc.mot(s_, x0 + .15, y, z, al, { al: 'left', c, w: 760 }); const A = x0 + w + .55, B = A + 1.5 + .35 * p; D.ligne(sens > 0 ? [[A, y], [B, y]] : [[B, y], [A, y]], c, .12 + .05 * p, al * (v && i ? 1 - g : 1), { fleche: 1, tete: .34 }); }, ct = k(1, 'contraires', .4, .1) * (1 - seg(t, T(1, 'contraires', .7), T(1, 'contraires', 1.2)));
      nom(_('ton onde', 'your wave'), 0, '#1766c2', k(0, 'va', .4, .1), 1, ct); nom(_('son reflet', 'its reflection'), 1, '#c25000', k(0, 'revient', .3, .2), -1, ct);
      if (g > .01) { const [A, B] = v ? [x0 + .75 * l, x0 + 1.75 * l] : [x0 + 1.75 * l, x0 + 2.75 * l]; for (const X of [A, B]) D.ligne([[X, Y[0]], [X, Y[1]]], '#7a4fd6', .06, g, { tirets: 1 }); D.ligne([[A + .05, Y[1] + a + .42], [B - .05, Y[1] + a + .42]], '#7a4fd6', .09, g, { fleche: 2, tete: .26 }); D.ligne([[B - .05, Y[1] + a + .42], [A + .05, Y[1] + a + .42]], '#7a4fd6', .09, g, { fleche: 1, tete: .26 }); Dc.mot('λ', (A + B) / 2 + .55, Y[1] + a + .78, .58, g, { c: '#5b36b0', w: 780 }); fl(A, Y[0], a, STu, g); fl(A, Y[1], a, STd, g); }
      if (kr > .01) { const S = x => f1(x) + f2(x), y = Y[2], ks = k(2, 'somme', .9, .3), ka = Math.min(kr, 1 - k(2, 'place', .5, .1)); D.ligne([[x0, y], [x1, y]], '#9aa6bd', .035, kr, { tirets: 1 }); STtrait(S, x0, L(x0, x1, ks), y, STs, .46, .30); On.corde(S, x0, x1, y, { w: .15, k: ks }); for (let j = 0; j < 2 * n; j++) { const X = x0 + l * (.25 + j / 2), pk = k(2, 'place', .5, .1); fl(X - .09, y, f1(X), STu, ka); fl(X + .09, y + f1(X), f2(X), STd, ka); if (pk > .01) { D.ligne([[X, y - 2 * a - .12], [X, y + 2 * a + .12]], STs, .05, pk * .8, { tirets: 1 }); D.ball_([X, y + S(X)], .19, STs, pk); } } }
      On.main(x0, L(Y[0] + f1(x0), Y[2], kr), v ? .95 : 1.05); lab(_('onde stationnaire', 'standing wave'), v ? .2 : .2, v ? -4.45 : -3.84, k(3, 'stationnaire', .3, .2), P.violet, v ? .66 : .62);
    },
    2(t) {
      if (!D.v && D.toile.width === 1200 && D.toile.height === 675) return STimage();
      const { v, s, T, k, b } = ici(2, t), [x0, x1] = v ? [-4.3, 4.75] : [-8.2, 8.6], m = v ? 3 : 4, c = (x1 - x0) / m, l = 2 * c, a = v ? .86 : .66, [Yh, Yb] = v ? [3.95, -1.35] : [2.75, -1.20], q = .36 * (t - s) + .07, f1 = x => a * Math.sin(STw * (q - (x - x0) / l)), f2 = x => -a * Math.sin(STw * (q + (x - x0) / l)), S = x => f1(x) + f2(x), N = Array.from({ length: m + 1 }, (_, j) => x0 + c * j), kn = k(0, 'noeuds', .7, .1), kt = k(0, 'toujours', .5, .1), kv = k(1, 'ventres', 1.2, -.4), kr = k(2, 'pas', 2.0, -1.4), kp = k(2, 'passent', .5, .1);
      fond(); STmur(x1, -9, 9, [Yb]); D.ligne([[x0, Yh], [x1, Yh]], '#9aa6bd', .035, 1, { tirets: 1 }); D.ligne([[x0, Yb], [x1, Yb]], '#9aa6bd', .035, 1, { tirets: 1 });
      N.forEach((X, j) => D.ligne([[X, Yh + .1], [X, Yb]], STn, .055, kt * (j && j < m ? 1 : .0), { tirets: 1 })); On.fuseau(x => 2 * a * Math.sin(Math.PI * (x - x0) / c), x0, x1, Yb, { c: STs, al: kv, fort: .18 });
      STtrait(f1, x0, x1, Yh, STu, .22, .9); STtrait(f2, x0, x1, Yh, STd, .11); N.forEach((X, j) => { if (!j || j === m) return; const u = kt * (1 - kp * .999); fl(X - .08, Yh, f1(X), STu, u); fl(X + .08, Yh, f2(X), STd, u); });
      STtrait(S, x0, x1, Yb, STs, .46, .28); On.corde(S, x0, x1, Yb, { w: .15, ruban: [] }); On.main(x0, Yb, v ? .95 : 1.05); Dc.mot(_('l’onde et son reflet', 'the wave and its reflection'), x0 + .1, Yh + a + .46, v ? .50 : .52, 1 - kp, { al: 'left', w: 700, c: '#59607a' });
      for (let j = 0; j < m; j++) STdouble(x0 + c * (j + .5), Yb, 2 * a - .10, STv, kv * (1 - .75 * kr)); const rn = N[v ? 1 : 2], rv = x0 + c * (v ? 1.5 : 2.5); N.forEach((X, j) => D.ball_([X, Yb], .20, STn, kn * (j ? 1 : 0))); if (kr > .01) { On.ruban(rn, Yb, v ? .78 : .80, { al: kr, c: '#e0a400' }); On.ruban(rv, Yb + S(rv), v ? .78 : .80, { al: kr, c: '#e0a400' }); }
      const yn = v ? -3.95 : -3.05, [p0, p1] = [N[1], N[2]]; for (const X of [p0, p1]) D.ligne([[L(X, (p0 + p1) / 2, v ? .30 : .32), yn + .30], [X, Yb - .28]], STn, .05, kn); lab(_('nœuds', 'nodes'), (p0 + p1) / 2, yn, kn, P.rouge, v ? .58 : .58); const yv = Yb + 2 * a + (v ? .72 : .52); for (const j of v ? [2] : [3]) lab(_('ventre', 'antinode'), x0 + c * (j + .5), yv, k(1, 'ventres', .4, .1), P.sarcelle, v ? .54 : .56); lab(_('ventre', 'antinode'), x0 + c * .5, yv, k(1, 'ventres', .4, .1), P.sarcelle, v ? .54 : .56);
      const e = k(2, 'pas', .2, .2); D.ring(rn, Yb, .52 + .10 * Math.sin(5 * t) * e, e * (1 - kp), STn, .08); if (kp > .01) { const u = ez(mod((t - T(2, 'passent', -.5)) / 1.7, 1)), z = Math.min(1, 6 * u, 6 * (1 - u)) * kp, d = L(-1.7, 1.7, u); D.ring(rn, Yh, .34, kp, STn, .08); for (const [c_, i, y] of [[STu, 1, Yh + a + (v ? .50 : .48)], [STd, -1, Yh - a - .36]]) D.ligne([[rn + i * (d - .75), y], [rn + i * (d + .75), y]], c_, .17, z, { fleche: 1, tete: .42 }); }
    },
    3(t) {
      const { v, s, T, k, b } = ici(3, t), [x0, u] = v ? [-4.3, 7.2] : [-7.4, 12], x1 = x0 + 1.2 * u, c = .4 * u, y = v ? .75 : .55, A = v ? 1.35 : 1.30, tf = T(0, 'crete', -.55), R = [[s, 1.0], [tf - .5, 1.0], [tf, 0]], q = STtours(Math.min(t, tf), R)[1] - STtours(tf, R)[1], kr = k(2, 'trois', 1.5, -.7), X = j => x0 + c * j;
      fond(); STmur(x1, -9, 9, [y]); const ry = v ? -2.9 : -2.55; Dc.regle([x0, ry], [x1, ry], { de: 0, a: 120, pas: 20, sub: 4, unit: 'cm', h: v ? .95 : .92, size: v ? .44 : .46, al: kr }); for (const j of [0, 1, 2, 3]) D.ligne([[X(j), y - .2], [X(j), ry + .05]], STn, .05, kr * .9, { tirets: 1 });
      STtablette(x0 - (v ? 1.3 : 1.5), x0 + (v ? .95 : 1.3), y - (v ? 1.35 : 1.5)); On.vibreur(x0, y, v ? 1.35 : 1.5, .05 * Math.sin(STw * q)); STboucles(x0, x1, y, 3, A, q, { n: 1, w: .15, r: .19 });
      const e1 = k(0, 'crete', .25, .15), e2 = k(0, 'creux', .25, .15), e3 = k(0, 'creux', -.45, .85), ef = 1 - seg(t, b(2) - .1, b(2) + .2); STtrait(x => A * Math.sin(Math.PI * (x - x0) / c), x0, X(1), y, STu, .30, .42 * e1 * ef); STtrait(x => A * Math.sin(Math.PI * (x - x0) / c), X(1), X(2), y, STd, .30, .42 * e2 * ef);
      Dc.mot(_('crête', 'crest'), X(.5), y + A - .50, v ? .50 : .56, e1 * ef, { c: '#1766c2', w: 760 }); Dc.mot(_('creux', 'trough'), X(1.5), y - A + .50, v ? .50 : .56, e2 * ef, { c: '#c25000', w: 760 });
      const ld = k(3, 'lambda', .6, .1), yl = y - A - (v ? .85 : .62), lb = Math.max(e3 * ef, ld); On.entre([X(0), yl + .2], [X(2), yl + .2], yl, ld > .01 ? 'λ = 80 cm' : 'λ', { cote: -1, al: lb, size: v ? .66 : .66, w: .10 });
      const dm = k(1, 'demi', .5, .1), qr = k(2, 'quarante', .5, .1), yh = y + A + (v ? .62 : .55); for (let j = 0; j < 3; j++) { const a = j === 1 ? dm : Math.max(0, seg(t, T(1, 'demi', .5), T(1, 'demi', .9))); On.entre([X(j), yh - .2], [X(j + 1), yh - .2], yh, qr > .5 ? '40 cm' : '½ λ', { al: a * (qr > .5 ? 2 * qr - 1 : 1 - 2 * qr), size: v ? .58 : .62, c: '#7a4fd6', w: .09 }); }
      const n3 = k(2, 'trois', .3, .1); for (let j = 0; j < 3; j++) D.big(String(j + 1), X(j + .5), y, v ? .9 : 1.0, Math.min(n3, 1 - qr) * .9, { c: STs, note: false });
    },
    4(t) {
      const { v, s, T, k, b } = ici(4, t), [x0, u, y] = v ? [-4.3, 7.2, 2.6] : [-7.4, 12, 2.25], x1 = x0 + 1.2 * u, A = v ? 1.35 : 1.28, b2 = b(2), z = v ? .345 : .66, Xa = v ? -4.7 : -8.6, F = f => Xa + z * f, ya = v ? -4.05 : -3.35, ym = v ? -2.35 : -1.80;
      fond(); STtablette(v ? -5.5 : -9.4, v ? 5.5 : 9.4, y - 1.35); STpoteau(x1, y - 1.35, y);
      const fo = b2 + .05, M = [[fo, 3], [T(2, 'six', -.35), 6], [T(2, 'douze', -.75), 6], [T(2, 'douze', -.15), 12], [T(2, 'dixhuit', -.70), 12], [T(2, 'dixhuit', -.20), 18], [b(3) + .05, 18], [T(3, 'ensemble', -.35), 15], [T(3, 'fouillis', .9), 15], [T(3, 'fouillis', 1.5), 21]], f = keys(t, 3, M.slice(1).map(([a, g], i) => [M[i][0], a, g]).filter(([a, c, g]) => c > a)), q = STtours(t, M.map(([a, g]) => [a, g / 12]))[1];
      if (t < b2) { /* which shapes fit between the two ends */
        const n = keys(t, 1, [[b(1) + .1, b(1) + .7, 2], [b(1) + 1.2, T(1, 'entier', -.55), 2.5], [T(1, 'entier', .55), T(1, 'entier', 1.1), 3]]), bon = 1 - cl(Math.abs(n - Math.round(n)) * 6), r2 = t < b(1) ? L(Math.cos(STw * .9 * (t - s)), 1, seg(t, b(1) - .45, b(1))) : 1, e = x => A * Math.sin(Math.PI * n * (x - x0) / (x1 - x0)), kb = k(0, 'bouts', .5, .1), al = 1 - seg(t, b2 - .3, b2);
        On.vibreur(x0, y, v ? 1.35 : 1.35, 0); On.fuseau(e, x0, x1, y, { c: STs, al: al * L(.35, 1, bon), fort: .20 }); On.corde(x => e(x) * r2, x0, x1, y, { lisse: 1, w: .15, c: STfil, al }); D.ball_([x0, y], .20, STn, kb); D.ball_([x1, y], .20, STn, kb * bon);
        if (bon < .5) { const yy = y + e(x1), m = 1 - 2 * bon; D.ligne([[x1, yy], [x1, y]], STn, .07, m, { tirets: 1 }); D.croix(x1 + .02, yy, .32, m, STn); }
        const g = Math.round(n * 2) / 2, mots = { 1: _('1 boucle', '1 loop'), 1.5: '', 2: _('2 boucles', '2 loops'), 2.5: _('2 boucles et demie : impossible', '2 and a half loops: impossible'), 3: _('3 boucles', '3 loops') }, ka = seg(t, b(1) - .2, b(1) + .2) * al * (Math.abs(n - g) < .12 ? 1 : 0); if (mots[g]) lab(mots[g], 0, v ? -.20 : -.30, ka, g % 1 ? P.rouge : P.violet, v ? .60 : .66);
        const nn = Math.min(kb, 1 - seg(t, b(1) - .1, b(1) + .2)); for (const X of [x0, x1]) D.ligne([[L(X, 0, v ? .50 : .56), v ? .10 : .02], [X, y - .3]], STn, .055, nn); lab(_('un nœud à chaque bout', 'a node at each end'), 0, v ? -.20 : -.30, nn, P.rouge, v ? .58 : .62); return;
      }
      const R = STregime(x0, u, f, 14.4, q), kf = seg(t, T(3, 'ensemble', -.6), T(3, 'ensemble', .1)), g = x => R.y(x) + kf * .62 * STfou((x - x0) / (x1 - x0), .9 * (t - s));
      On.vibreur(x0, y, v ? 1.35 : 1.35, R.y(x0)); On.fuseau(R.A, x0, x1, y, { c: STs, fort: .20 }); On.corde(g, x0, x1, y, { lisse: 1, w: .15, c: STfil }); Dc.ecran(Math.round(f) + ' Hz', v ? -3.9 : -8.3, v ? 5.0 : 3.75 - (v ? 0 : .05), 1, v ? .58 : .56, { w: v ? 2.3 : 2.1 });
      D.ligne([[F(0), ya], [F(27), ya]], '#59607a', .07, 1, { fleche: 1, tete: .28 }); for (let i = 0; i <= 24; i += 6) { D.ligne([[F(i), ya - .12], [F(i), ya + .12]], '#59607a', .06); Dc.mot(String(i), F(i), ya - .46, v ? .46 : .48, 1, { c: '#59607a', w: 700 }); } Dc.mot('Hz', F(26.3), ya - .46, v ? .46 : .48, 1, { c: '#59607a', w: 700 });
      const lw = (v ? 1.75 : 3.3) / 2, E = [[6, 1, k(2, 'six', .1, .3)], [12, 2, k(2, 'douze', .1, .3)], [18, 3, k(2, 'dixhuit', .1, .3)], [24, 4, k(2, 'dixhuit', -1.0, 1.5)]]; for (const [h, n, al] of E) { STboucles(F(h) - lw, F(h) + lw, ym, n, v ? .48 : .50, .5 * t, { al, n: 1, r: v ? .085 : .11, w: .07, fort: .28 }); D.ligne([[F(h), ya + .2], [F(h), ym - (v ? .62 : .66)]], STs, .05, al, { tirets: 1 }); Dc.mot(String(n), F(h), ym + (v ? .86 : .84), v ? .54 : .54, al, { c: STs, w: 800 }); }
      D.ligne([[F(f) - .24, ya + .52], [F(f) + .24, ya + .52], [F(f), ya + .10]], '#e86400', .03, 1, { ferme: 1, plein: '#e86400' }); const kl = k(3, 'fouillis', .3, .1); lab(_('fouillis', 'a mess'), v ? .6 : .2, v ? .45 : .30, kl, P.orange, v ? .60 : .62);
    },
    5(t) {
      const { v, s, T, k, b } = ici(5, t), m = seg(t, b(3) + .15, T(3, 'lourde', .1)), { x0, x1, u, y } = labo(v, m), V = L(14.4, 21.6, seg(t, b(3) + .3, T(3, 'lourde', .9))), P_ = [[s, 14], [b(1) + .1, 14], [T(1, 'boucles', -.1), 18]], f = keys(t, 14, [[b(1) + .1, T(1, 'boucles', -.1), 18]]), q = STtours(t, P_.map(([a, g]) => [a, g / 13]))[1], R = STregime(x0, u, f, V, q, .125), X = a => x0 + a * u;
      On.vibreur(x0, y, v ? 1.75 : 2.1, R.y(x0)); On.fuseau(R.A, x0, x1, y, { c: STs, fort: .20 }); On.corde(R.y, x0, x1, y, { lisse: 1, w: .14, c: STfil }); const ec = k(0, 'vibreur', .3, .2); Dc.ecran(Math.round(f) + ' Hz', v ? -3.9 : -8.75, v ? -2.95 : 2.2, ec, v ? .60 : .58, { w: v ? 2.4 : 2.1 }); if (!v) D.ligne([[-8.75, 1.62], [-7.9, y - .9]], '#8a94aa', .05, ec);
      const kn = k(1, 'boucles', .1, .3), n2 = seg(t, T(3, 'moins', -.2), T(3, 'moins', .2)), n1 = kn * (1 - seg(t, b(3) + .15, b(3) + .5)); for (const [n, al] of [[3, n1], [2, n2]]) for (let j = 0; j <= n; j++) D.ball_([X(1.2 * j / n), y], .18, STn, al);
      const l1 = k(1, 'onde', .5, .1) * (1 - seg(t, b(3), b(3) + .3)), yl = y + (v ? 1.95 : 1.75); On.entre([X(0), yl - .2], [X(.8), yl - .2], yl, _('λ = 0,80 m', 'λ = 0.80 m'), { al: l1, size: v ? .62 : .64, w: .10 }); On.entre([X(0), yl - .2], [X(1.2), yl - .2], yl, _('λ = 1,20 m', 'λ = 1.20 m'), { al: n2, size: v ? .62 : .64, w: .10 });
      const a1 = seg(t, b(2), b(2) + .35) * (1 - seg(t, b(3), b(3) + .3)), a2 = k(2, 'vitesse', .4, .1), z = v ? .74 : .78, [fx, fy] = v ? [0, 4.35] : [1.6, 3.35], eq = (la, r, rr, al, kk) => { if (al < .01) return; D.carte(fx, fy, v ? 10.7 : 11.9, v ? 1.5 : 1.35, al); Dc.eq([pv('v'), ' = ', pf('f'), ' ', pl('λ'), ' = ', pf('18'), ' × ', pl(la), { t: ' = ', al: Math.max(.001, kk) }, pv(r, kk)], fx, fy - .02, z, al); }; eq(_('0,80', '0.80'), _('14,4 m/s', '14.4 m/s'), 0, a1, a2); eq(_('1,20', '1.20'), _('21,6 m/s', '21.6 m/s'), 0, n2, n2);
    },
    6(t) {
      const { v, s, T, k, b } = ici(6, t), m = seg(t, b(2) + .05, b(2) + .8), h = v ? L(1.7, 1.25, m) : 1.45, w = v ? L(6.6, 4.95, m) : 4.6, x = L(0, v ? -2.72 : -4.9, m), y = v ? L(2.05, 1.75, m) : 1.60, d = v ? L(1.0, .85, m) : .80, ks = k(0, 'sable', .5, .6), kk = seg(t, T(1, 'bougent', -1.2), T(1, 'noeuds', .1)), li = seg(t, T(1, 'noeuds', -.1), T(1, 'noeuds', .5)), k2 = seg(t, T(2, 'aigue', -.9), T(2, 'aigue', .9)), j = seg(t, T(2, 'aigue', -1.5), T(2, 'aigue', -.9)); fond(); D.plaque(0, y - w / 2 - d - h - 4, 60, 8, '#c2935f', 1, 0); D.plaque(0, y - w / 2 - d - h - .03, 60, .08, '#a5763f', 1, 0);
      if (ks < .99) { const a = 1 - ks; STplaque(x, y, w, [1, 3], 0, 2.2 * t, { d, h, k: seg(t, T(0, 'plaque', -.2), T(0, 'plaque', .4)), al: 1, t, grain: .010 }); D.groupe(a, () => { D.plaque(x, y, w, w, '#454f72', 1, .04); D.ball_([x, y], w * .012, '#aab4c6', 1); }); } else STplaque(x, y, w, [1, 3], kk, 2.2 * t, { d, h, t, liens: li, k: 1 });
      if (j > .01) STplaque(v ? 2.72 : 4.9, y, w, [3, 5], k2, 3.1 * t, { d, h, al: j, t, liens: seg(k2, .8, 1) }); const yn = y + w / 2 + (v ? .55 : .42), nt = k(2, 'aigue', .5, .1); if (v) { Dc.mot(_('note grave', 'low note'), x, yn + .1, .54, nt, { w: 720, c: '#59607a' }); Dc.mot(_('note aiguë', 'high note'), 2.72, yn + .1, .54, nt, { w: 720, c: '#59607a' }); } else { Dc.mot(_('note|grave', 'low|note'), -8.6, 2.2, .60, nt, { w: 720, c: '#59607a' }); Dc.mot(_('note|aiguë', 'high|note'), 8.6, 2.2, .60, nt, { w: 720, c: '#59607a' }); }
      const u1 = 1 - m; if (!v) { Dc.mot(_('vue de dessus', 'seen from above'), 2.9, 2.6, .54, u1, { al: 'left', w: 650, c: '#59607a' }); Dc.mot(_('le bord, vu de côté', 'the edge, seen from the side'), 2.9, y - w / 2 - d + .02, .54, u1, { al: 'left', w: 650, c: '#59607a' }); const e = li * u1; if (e > .01) { lab(_('nœuds', 'nodes'), 4.6, .2, e, P.rouge, .62); D.ligne([[3.55, .25], [.18, .45]], STn, .06, e); D.ligne([[3.9, -.15], [1.75, -.35]], STn, .06, e); } } else { Dc.mot(_('le bord,|vu de côté', 'the edge, seen|from the side'), 3.15, y - w / 2 - d - .95, .44, u1, { w: 650, c: '#59607a' }); }
    },
    bilan(t) {
      const v = D.v, s = SC.bilan.t0, T = (j, m, p = 0) => at('bilan', j, m) + p, K = (j, m, d = .4) => seg(t, T(j, m) - d, T(j, m) + .15), cs = v ? [[0, 3.95], [0, 0], [0, -3.95]] : [[-6.95, 0], [0, 0], [6.95, 0]], [w, h] = v ? [10.9, 3.65] : [6.6, 7.9], e = [Math.max(seg(t, s + .1, s + .5), .001), K(1, 'noeuds', .6), K(2, 'entier', 1.6)], mot = (s_, x, y, al, c = INK) => Dc.mot(s_, x, y, v ? .50 : .56, al, { c, w: 700 }); cs.forEach(([x, y], i) => D.carte(x, y, w, h, e[i]));
      { const [x, y] = cs[0], al = e[0], l = v ? 3.1 : 2.6, W = v ? 6.2 : 5.2, X0 = x - (v ? 4.9 : 2.6), a = v ? .30 : .42, q = .42 * (t - s), f1 = X => a * Math.sin(STw * (q - (X - X0) / l)), f2 = X => -a * Math.sin(STw * (q + (X - X0) / l)), Y = v ? [y + 1.15, y + .30, y - .95] : [y + 2.9, y + 1.35, y - .95], X1 = X0 + W, ks = K(0, 'stationnaire', .6); STtrait(f1, X0, X1, Y[0], STu, .10, al); STtrait(f2, X0, X1, Y[1], STd, .10, al); STtrait(X => f1(X) + f2(X), X0, X1, Y[2], STs, .15, al * ks); const d = v ? .35 : 0; if (v) { D.ligne([[X1 + d, Y[0]], [X1 + d + 1.1, Y[0]]], STu, .12, al, { fleche: 1, tete: .30 }); D.ligne([[X1 + d + 1.1, Y[1]], [X1 + d, Y[1]]], STd, .12, al, { fleche: 1, tete: .30 }); mot(_('reste|sur place', 'stays|in place'), X1 + d + 1.45, Y[2] + .05, al * ks, STs); } else { D.ligne([[x - .7, Y[0] + .72], [x + .7, Y[0] + .72]], STu, .12, al, { fleche: 1, tete: .30 }); D.ligne([[x + .7, Y[1] + .72], [x - .7, Y[1] + .72]], STd, .12, al, { fleche: 1, tete: .30 }); mot(_('la somme reste|sur place', 'the sum stays|in place'), x, y - 2.95, al * ks, STs); } }
      { const [x, y] = cs[1], al = e[1], W = v ? 8.6 : 5.4, X0 = x - W / 2, Yy = v ? y + .15 : y + .9, A = v ? .85 : 1.05; STboucles(X0, X0 + W, Yy, 3, A, .5 * (t - s), { al, n: 1, w: .12, r: .17 }); const dm = K(1, 'demi', .5); On.entre([X0 + W / 3, Yy - A], [X0 + 2 * W / 3, Yy - A], Yy - A - .30, '½ λ', { cote: -1, al: al * dm, c: '#7a4fd6', size: v ? .56 : .64, w: .09 }); if (!v) mot(_('nœuds : immobiles', 'nodes: no motion'), x, y - 2.95, al, '#b3261e'); }
      { const [x, y] = cs[2], al = e[2], W = v ? 6.0 : 5.0, X0 = v ? x - 4.9 : x - 2.5; [1, 2, 3].forEach((n, i) => { const Yy = v ? y + 1.18 - i * 1.12 : y + 2.55 - i * 1.75; STboucles(X0, X0 + W, Yy, n, v ? .42 : .60, .5 * (t - s), { al, n: 1, w: .10, r: .13 }); }); mot(_('1, 2, 3…|boucles', '1, 2, 3…|loops'), v ? x + 3.2 : x, v ? y : y - 2.95, al, STs); }
    }
  };
}
/* pictures of the "name the parts" exercise */
const PLANCHES = {
  boucles: d => Dc.sur(d, () => {
    const x0 = -6.9, x1 = 7.5, y = .35, A = 1.35, c = 4.8; STmur(x1, -1.3, 2.0, [y]); On.vibreur(x0, y, 1.9, 0); STboucles(x0, x1, y, 3, A, 0, { n: 1, w: .14, r: .17 });
    STdouble(x0 + 1.5 * c, y, A - .08, STv, 1, .09); D.ligne([[.3, y + A + .05], [.3, 2.5]], '#7d88a3', .05); D.ligne([[-2.1, y - .2], [-2.1, -1.15]], '#7d88a3', .05); D.ligne([[7.45, y - .2], [7.3, -1.5]], '#7d88a3', .05); D.ligne([[-7.5, -.75], [-8.1, 1.3]], '#7d88a3', .05);
    On.entre([x0 + 2 * c, 2.1], [x1, 2.1], 2.3, '', { al: 1, c: '#7a4fd6', w: .09 }); On.entre([x0, -2.3], [x0 + 2 * c, -2.3], -2.65, '', { al: 1, c: '#7a4fd6', w: .09 });
  })
};
