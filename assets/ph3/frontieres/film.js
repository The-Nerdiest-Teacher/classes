const FTi = '#2f7bea', FTit = '#1f55e0', FTr = '#f07a1a', FTrt = '#c25000', FTp = '#12a0ae', FTpt = '#0a7d8c', FTlg = '#dcb37a', FTld = '#9a5f33';
/* a bump of height A that lasts tau seconds, for the hand of On.allerRetour */
const FTbosse = (A, tau) => q => A * On.impulsion(q - tau / 2, tau);
/* colour behind a stretch of rope, from a to b */
const FThalo = (f, a, b, y, c, al, w = .70) => { if (al > .01 && b > a + .05) D.ligne(Array.from({ length: 61 }, (_, i) => { const x = L(a, b, i / 60); return [x, y + f(x)]; }), c, w, .34 * al); };
/* a rope from the hand at x0 to xj, then what is there. o.fin = 'mur', 'anneau', or nothing: a second rope from xj to o.x1, where a wave goes o.k times as fast (.5: four times heavier). q = seconds since the hand moved, o.A height, o.v speed, o.tau how long the hand moves, o.y, o.w1, o.w2 widths, o.main size of the hand. Gives the places of the three pulses (xi arrives, xr comes back, xp goes through), their lengths, and f(x) = height of the rope */
function FTcorde(x0, xj, q, o = {}) {
  const { A = 1.5, v = 5, tau = .85, y = 0, k = .5, w1 = .15, w2 = .30, c1 = FTlg, c2 = FTld, main = 1, halo = 1, x1 = 11, h = 4.4, cache = 0 } = o, E = On.allerRetour(FTbosse(A, tau), { L: xj - x0, v, ...(o.fin ? { bout: o.fin === 'mur' ? 'fixe' : 'libre' } : { v2: v * k }) }), f = x => E.y(x - x0, q), xi = x0 + v * (q - tau / 2), d = xi - xj, xr = xj - d, xp = xj + d * k, l1 = v * tau, l2 = l1 * k, ha = halo * (1 - seg(d, -.15 * l1, .15 * l1)), hb = halo * seg(d, .25 * l1, .5 * l1);
  FThalo(f, Math.max(x0, xi - l1 * .46), Math.min(xj, xi + l1 * .46), y, FTi, q > tau * .5 ? ha : 0); FThalo(f, Math.max(x0, xr - l1 * .46), Math.min(xj, xr + l1 * .46), y, FTr, Math.abs(E.r) > .01 ? hb : 0); if (!o.fin) FThalo(f, Math.max(xj, xp - l2 * .46), xp + l2 * .46, y, FTp, hb);
  if (!o.fin) On.corde(f, xj, x1, y, { w: w2, c: c2, al: 1 - cache }); if (o.fin === 'mur') On.mur(xj, y, h, { al: 1 - cache }); On.corde(f, x0, xj, y, { w: w1, c: c1 }); if (o.fin === 'anneau') On.anneau(xj + .21, y, f(xj), h, { al: 1 - cache }); if (!o.fin && k !== 1) D.ball_([xj, y + f(xj)], Math.max(w1, w2) * .72, '#6d4a2c', 1 - cache); if (main) On.main(x0, y + f(x0), main);
  return { xi, xr, xp, l1, l2, r: E.r, p: E.q, f, y, A };
}
/* the cliff of granite: its face at x, straight up from the water H, h high, as far as the right edge of the picture */
function FTfalaise(x, H, h) {
  const R = D.bords.r + 1.4 - x, n = 13, B = [[.05, -.5]]; for (let i = 1; i <= n; i++) B.push([.42 * (hasard(i * 3 + 1) - .5) + (i === n ? .25 : 0), h * i / n]);
  Dc.plume(x, H, 1, {}, (g, p) => {
    const tr = () => { g.beginPath(); B.forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](a, b)); g.lineTo(R, h + .25); g.lineTo(R, -.5); g.closePath(); }; g.save(); tr(); const q = g.createLinearGradient(0, h, 0, 0); q.addColorStop(0, '#d9c6ba'); q.addColorStop(.55, '#b9a59b'); q.addColorStop(1, '#8b7c79'); g.fillStyle = q; g.fill(); g.clip();
    for (let i = 0; i < 26; i++) { const a = .1 + R * hasard(i + 11), b = h * (.25 + .8 * hasard(i + 41)), l = h * (.12 + .4 * hasard(i + 71)), e = .16 * (hasard(i + 5) - .5); g.beginPath(); g.moveTo(a, b); g.lineTo(a + e, b - l * .5); g.lineTo(a + e * .4, b - l); g.strokeStyle = i % 3 ? 'rgba(74,58,56,.42)' : 'rgba(255,246,238,.42)'; g.lineWidth = .03 + .04 * hasard(i + 91); g.stroke(); }
    for (let i = 0; i < 9; i++) { const a = .2 + R * hasard(i + 131), b = h * (.35 + .6 * hasard(i + 151)), w = .10 + .22 * hasard(i + 171), l = h * (.2 + .35 * hasard(i + 191)); g.fillStyle = ['rgba(80,66,66,.20)', 'rgba(236,214,200,.30)', 'rgba(150,104,84,.20)'][i % 3]; g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(a + w * 1.4, b - l * .5, a + w * .6, b - l); g.lineTo(a + w * .2, b - l); g.quadraticCurveTo(a - w * .3, b - l * .5, a, b); g.fill(); }
    for (let i = 0; i < 6; i++) { const a = .1 + (R - .6) * hasard(i + 211), b = h * (.2 + .7 * hasard(i + 231)), l = .5 + 1.1 * hasard(i + 251); p(`M${a} ${b} L${a + l * .5} ${b + .06} L${a + l} ${b - .02} L${a + l * .9} ${b - .14} L${a + .1} ${b - .13} Z`, 'rgba(72,58,58,.30)'); p(`M${a} ${b} L${a + l * .5} ${b + .06} L${a + l} ${b - .02}`, null, 'rgba(255,248,240,.55)', .035); if (i % 2) for (const u of [.2, .42, .6]) { g.fillStyle = u === .42 ? '#7fae5a' : '#5d8f45'; g.beginPath(); g.arc(a + l * u, b + .07, .09 + .04 * hasard(i + u * 10), 0, 7); g.fill(); } } g.restore();
    p(`M${B[n][0] - .12} ${h - .08} C${B[n][0] + .1} ${h + .22} ${R * .4} ${h + .12} ${R} ${h + .34} V${h + .02} C${R * .6} ${h - .12} ${R * .3} ${h - .02} ${B[n][0] - .12} ${h - .08} Z`, '#6a9a4b'); g.strokeStyle = 'rgba(70,56,54,.45)'; g.lineWidth = .05; g.beginPath(); B.forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](a, b)); g.stroke();
  });
  for (let i = 0; i * .72 < R; i++) Dc.sapin(x + .45 + i * .72 + .3 * (hasard(i + 3) - .5), H + h + .10, .30 + .22 * hasard(i + 301));
}
/* the lake of Bon Echo: the cliff at xf, a person on a dock at xp who shouts. o.k = 0 to 2: where the sound is (1: at the cliff, 2: back). Gives the mouth and the cliff */
function FTlac(t, o) {
  const { H, h, xf, xp, z, k = 0 } = o, B = D.bords, V = On.vague({ a: .035, l: 1.9, t: .5 * t }), Q = H + .42, m = [xp + .24 * z, Q + 1.50 * z], Dx = xf - m[0], crie = k > .01 && k < 1.99;
  Dc.ciel('jour'); Dc.nuage(o.nx ?? -4.6, o.ny ?? 3.1, 2.1, .9); Dc.collines(H - .1, 1.5); FTfalaise(xf, H, h); On.eau(B.l - .5, B.r + .5, H, V, {}); D.plaque(xf + 3 + .1, H - .55, 6, .9, '#6d5f60', .16, 0);
  for (const x of [xp - 1.5 * z, xp + .7 * z]) D.plaque(x, Q - .75, .17, 1.5, '#7a5a3c', 1, .03); D.plaque((B.l - 1 + xp + 1.0 * z) / 2, Q - .10, xp + 1.0 * z - B.l + 1, .20, '#b98f5f', 1, .03); D.plaque((B.l - 1 + xp + 1.0 * z) / 2, Q - .23, xp + 1.0 * z - B.l + 1, .08, '#8a6440', 1, 0);
  Dc.perso(xp, Q, z, { qui: 5, sens: 1, mains: crie || o.mains ? [[.30, 1.47], [.27, 1.40]] : undefined }); const d = k * Dx;
  if (crie) { On.arcs(m[0], m[1], d + .3, { rot: .02, ouv: 7, n: 4, pas: .40, r0: .3, r1: Dx, net: 1, c: FTit, w: .11 }); if (k > 1) On.arcs(2 * xf - m[0], m[1], d + .3, { rot: Math.PI, ouv: 4.2, n: 4, pas: .40, r0: Dx, r1: 2 * Dx + 1, net: 1, c: FTr, w: .11 }); if (Math.abs(k - 1.03) < .09) MIflash(xf, m[1], Math.abs(k - 1.03) / .09); } return { m, Dx };
}
/* the burst where the sound touches the rock */
const MIflash = (x, y, k) => { for (const i of [0, 1]) D.ring(x, y, .35 + .5 * i + .3 * k, (1 - k) * .8, FTr, .09); };
/* the picture of the list */
function FTimage() {
  D.plaque(0, 0, 60, 60, '#eef3fb', 1, 0); const o = { A: 4.6, v: 7, tau: .95, y: -.6, w1: .42, w2: .95, main: 0, x1: 12 }; FTcorde(-13, -.4, .475 + (12.6 + 5.6) / 7, o); D.ligne([[-3.0, -4.6], [-9.4, -4.6]], '#ffffff', 1.0, 1, { fleche: 1, tete: 1.8 }); D.ligne([[-3.1, -4.6], [-9.2, -4.6]], FTr, .66, 1, { fleche: 1, tete: 1.45 }); D.ligne([[4.6, 4.6], [9.6, 4.6]], '#ffffff', 1.0, 1, { fleche: 1, tete: 1.8 }); D.ligne([[4.7, 4.6], [9.4, 4.6]], FTp, .66, 1, { fleche: 1, tete: 1.45 });
}

function creerFilm({ at, SC, _, LG }) {
  const { vu, scn, lab, C, P } = Dc, q = (v, d, u) => Dc.q(v, d, u), P2 = 2 * Math.PI, pc = c => (s, al) => ({ t: s, c, w: 780, al: al == null ? undefined : Math.max(.001, al) });
  const ici = (i, t) => { const s = SC[i].t0; return { v: D.v, s, al: scn(t, s), T: (j, m, p = 0) => at(i, j, m) + p, k: (j, m, d = .3, e = .2) => seg(t, at(i, j, m) - d, at(i, j, m) + e), b: j => SC[i].beats[j].t0 }; };
  const fond = () => D.plaque(0, 0, 60, 60, '#f1f5fb', 1, 0), lig = (x, y, l, c, al, nom, s = 1) => { D.ligne([[x - s * l / 2, y], [x + s * l / 2, y]], c, .17, al, { fleche: 1, tete: .48 }); if (nom) Dc.mot(nom, x, y + .48, D.v ? .50 : .56, al, { c }); };
  const larg = (x, y, l, c, al, s) => Dc.cote(x - l / 2, y, x + l / 2, y, s || '', al, { c, w: .09, size: D.v ? .48 : .54, k: al });
  /* four rows of numbers for scene 4: m = how many times heavier */
  const RANG = [[1, ['la même corde', 'the same rope'], 0, .15, FTlg], [4, ['corde 4 fois plus lourde', 'rope 4 times heavier'], 11, .30, FTld], [1200, ['un fil et une grosse corde', 'a thread and a thick rope'], 89, .46, FTld]];
  const lac = v => ({ H: v ? -2.6 : -2.3, h: v ? 6.4 : 5.5, xf: v ? 2.7 : 5.2, xp: v ? -4.2 : -7.6, z: v ? 1.05 : 1.2, nx: v ? -2.8 : -4.8, ny: v ? 4.7 : 3.2 });
  return {
    0(t) {
      const { v, al, T, k, b } = ici(0, t);
      if (t < SC[0].t0 - 9) return; D.groupe(al, () => {
        const o = lac(v), t1 = T(1, 'cries') - .1, t2 = T(1, 'revient') + .1, kk = t < b(2) + .6 ? 2 * cl((t - t1) / (t2 - t1)) : 1.6 * cl((t - b(2) - .6) / (T(2, 'bout') - b(2) + .5)), R = FTlac(t, { ...o, k: kk, mains: t > t1 - .5 }), kf = k(0, 'falaise', .1, .4) * (1 - seg(t, b(1), b(1) + .4)), kc = seg(t, b(1) - .1, b(1) + .3);
        Dc.cote(o.xf - .55, o.H, o.xf - .55, o.H + o.h, q(100, 0, 'm'), kf, { cote: 1, c: INK, size: v ? .60 : .68, k: kf }); Dc.chrono(v ? -.6 : -1.4, v ? 3.6 : 2.55, v ? .95 : .92, t < b(2) + .6 ? 1.5 * cl((t - t1) / (t2 - t1)) : 1.5, kc);
      });
    },
    1(t) {
      const { v, al, T, k, b } = ici(1, t), x0 = v ? -4.9 : -8.8, xw = v ? 3.7 : 6.3, y = v ? -.2 : -.4, V = v ? 3.8 : 6, tau = .8, A = v ? 1.35 : 1.55, l = V * tau, Lo = xw - x0, q1 = tau / 2 + (Lo - .30 * l) / V, q2 = tau / 2 + (Lo + (v ? 4.6 : 8.2)) / V, ta = T(1, 'tire') - .1, te = T(3, 'envers') + .1, qq = t < ta ? cl(q1 - (ta - t), 0, q1) : L(q1, q2, lin(t, te - (q2 - q1) / .85, te));
      if (al < .01) return; D.groupe(al, () => {
        fond(); const R = FTcorde(x0, xw, qq, { A, v: V, tau, y, fin: 'mur', h: v ? 5.4 : 5.2, main: v ? .95 : 1.1 }), kf = k(1, 'tire', .1, .3) * (1 - seg(t, b(3) - .3, b(3) + .1)), kb = k(2, 'bas', 2.4, -1.9) * (1 - seg(t, b(3) - .3, b(3) + .1)), ka = k(0, 'attachee', .2, .3) * (1 - seg(t, b(1) - .3, b(1)));
        D.ring(xw + .1, y, .52, ka, FTrt, .09); lab(_('bout fixe', 'fixed end'), xw - (v ? 1.1 : 1.3), y - (v ? 1.15 : 1.25), k(0, 'attachee', .1, .4) * (1 - seg(t, ta - 1.2, ta - .7)), P.gris, v ? .52 : .60);
        if (kf > .01) { const X = xw + .85; D.ligne([[X, y + .15], [X, y + .15 + 1.55 * kf]], '#ffffff', .32, kf, { fleche: 1, tete: .72 }); D.ligne([[X, y + .15], [X, y + .1 + 1.55 * kf]], '#c9187a', .20, kf, { fleche: 1, tete: .56 }); lab(_('la corde tire|le crochet', 'the rope pulls|the hook'), v ? 3.2 : xw + .9, y + (v ? 3.6 : 3.3), kf, P.rose, v ? .48 : .54); }
        if (kb > .01) { const X = xw - .42; D.ligne([[X, y - .15], [X, y - .15 - 1.55 * kb]], '#ffffff', .32, kb, { fleche: 1, tete: .72 }); D.ligne([[X, y - .15], [X, y - .1 - 1.55 * kb]], '#0a7d8c', .20, kb, { fleche: 1, tete: .56 }); lab(_('le crochet tire|la corde', 'the hook pulls|the rope'), xw - (v ? 2.6 : 2.75), y - (v ? 1.9 : 1.75), kb, P.sarcelle, v ? .48 : .54); }
        const ke = k(3, 'envers', .5, .1), kv = k(3, 'vitesse', .4, .2), xc = R.xr; lab(_('à l’envers', 'upside down'), xc, y - A - (v ? .85 : .85), ke, P.orange, v ? .54 : .62); if (kv > .01) { lig(xc + .2, y + (v ? 2.4 : 2.45), v ? 2.4 : 3.2, FTit, kv, _('aller', 'there')); lig(xc + .2, y + (v ? 1.2 : 1.2), v ? 2.4 : 3.2, FTrt, kv, _('retour', 'back'), -1); }
      });
    },
    2(t) {
      const { v, al, T, k, b } = ici(2, t), x0 = v ? -4.9 : -8.8, xw = v ? 2.6 : 5.6, y = v ? -1.4 : -1.35, V = v ? 3.8 : 6, tau = .8, A = v ? 1.35 : 1.28, l = V * tau, Lo = xw - x0, q1 = tau / 2 + Lo / V, q2 = tau / 2 + (Lo + (v ? 4.4 : 7.6)) / V, ta = T(1, 'deux') - .2, te = T(2, 'endroit') + .1, qq = t < ta ? cl(q1 - (ta - t), 0, q1) : L(q1, q2, ez(seg(t, b(2) + .1, te)) * .5 + .5 * lin(t, b(2) + .1, te));
      if (al < .01) return; D.groupe(al, () => {
        fond(); const R = FTcorde(x0, xw, qq, { A, v: V, tau, y, fin: 'anneau', h: v ? 6.6 : 5.6, main: v ? .95 : 1.1 }), kn = k(0, 'anneau', .3, .2), kd = k(1, 'deux', 0, .5) * (1 - seg(t, b(2) - .1, b(2) + .4)), xr = xw + .21;
        D.ring(xr, y, .55, kn * (1 - seg(t, b(1) - .3, b(1))), FTrt, .09); lab(_('bout libre', 'free end'), xr - (v ? 1.2 : 1.4), y - (v ? 1.2 : 1.3), kn * (1 - seg(t, ta - 1.2, ta - .7)), P.gris, v ? .52 : .60);
        if (kd > .01) { const X = xr + (v ? .75 : .9), W = v ? 1.05 : 1.5; for (const h of [0, A, 2 * A]) D.ligne([[xr + .1, y + h], [X + (h === A ? .3 : W + .3), y + h]], '#8a93a8', .05, kd, { tirets: 1 }); Dc.cote(X, y, X, y + A, 'A', kd, { c: FTit, w: .10, size: v ? .60 : .66 }); Dc.cote(X + W, y, X + W, y + 2 * A, '2 A', kd, { c: FTrt, w: .10, size: v ? .54 : .66, cote: -1, dist: v ? .60 : .76 }); }
        const ke = k(2, 'endroit', .5, .1); lab(_('à l’endroit', 'upright'), R.xr, y + A + (v ? .85 : .85), ke, P.orange, v ? .54 : .62);
      });
    },
    3(t) {
      const { v, al, T, k, b } = ici(3, t), x0 = v ? -5.0 : -8.8, xj = v ? .1 : .6, y = v ? -.1 : -.35, V = v ? 3.0 : 4.6, tau = .85, A = v ? 1.65 : 1.7, l1 = V * tau, Lo = xj - x0, q1 = tau / 2 + Lo / V, dr = v ? 3.0 : 5.0, q2 = q1 + dr / V, ta = T(1, 'partage') - .1, qq = t < ta ? cl(q1 - (ta - t), 0, q1) : Math.min(q2, q1 + (t - ta) * .8);
      if (al < .01) return; D.groupe(al, () => {
        fond(); const km = k(3, 'mur', .3, .2), R = FTcorde(x0, xj, qq, { A, v: V, tau, y, x1: D.bords.r + 1, main: v ? .95 : 1.1, w1: v ? .14 : .15, w2: v ? .28 : .31 }), z = v ? .48 : .56, kl = seg(t, b(0) + .6, b(0) + 1) * (1 - seg(t, b(1) - .3, b(1))), kh = k(0, 'lourde', .4, .1) * (1 - seg(t, b(1) - .3, b(1)));
        if (km > .01) On.mur(xj, y, v ? 4.8 : 4.6, { al: .45 * km }); lab(_('corde légère', 'light rope'), (x0 + xj) / 2 - (v ? 0 : .4), y - 1.1, kl, P.blanc, z); lab(_('corde lourde', 'heavy rope'), v ? 3.0 : 5.6, y - 1.1, kh, P.blanc, z);
        const f3 = 1 - seg(t, b(3) - .2, b(3) + .2), kp = k(2, 'passe', .3, .2), kv = k(2, 'lente', .4, .1) * f3, kc = k(2, 'courte', .3, .2) * f3, kr = k(3, 'revient', .3, .2), u = v ? .62 : .55, y3 = y + (v ? 3.1 : 2.75);
        lab(_('onde transmise', 'transmitted wave'), R.xp + (v ? .7 : 1.1), y + A * R.p + (v ? .75 : .72), kp, P.sarcelle, z); if (kv > .01) { lig(R.xr, y3, V * u, FTit, kv, _('avant', 'before')); lig(R.xp + (v ? .7 : .6), y3, V * u / 2, FTpt, kv, _('après', 'after')); }
        if (kc > .01) { larg(R.xr, y - (v ? 1.6 : 1.5), R.l1, FTit, kc); larg(R.xp, y - (v ? 1.6 : 1.5), R.l2, FTpt, kc); D.ligne(Array.from({ length: 41 }, (_, i) => { const x = R.xr + R.l1 * (i / 40 - .5); return [x, y + A * On.impulsion(x - R.xr, R.l1)]; }), FTit, .07, kc * .8, { tirets: 1 }); }
        lab(_('onde réfléchie', 'reflected wave'), R.xr, y + A * R.r - (v ? .8 : .75), kr, P.orange, z);
      });
    },
    4(t) {
      const { v, al, T, k, b } = ici(4, t), c = seg(t, b(2) - .5, b(2) + .1), x0 = v ? -5.0 : -8.8, xj = v ? -1.0 : -1.7, y = v ? -.1 : -.35, V = v ? 1.75 : 2.75, tau = .9, A = v ? 1.35 : 1.35, Lo = xj - x0, q1 = tau / 2 + Lo / V, dp = v ? 3.2 : 5.4, q2 = q1 + dp / (2 * V), ta = T(0, 'retient') - .1, qq = t < ta ? cl(q1 - (ta - t), 0, q1) : Math.min(q2, q1 + (t - ta) * .7);
      if (al < .01) return; if (c < .99) D.groupe(al * (1 - c), () => {
        fond(); const R = FTcorde(x0, xj, qq, { A, v: V, tau, y, k: 2, x1: D.bords.r + 1, main: v ? .95 : 1.1, w1: v ? .28 : .31, w2: v ? .14 : .15, c1: FTld, c2: FTlg }), z = v ? .48 : .56, kr = k(1, 'endroit', .5, .1), kv = k(1, 'rapide', .4, .1), kc = k(1, 'longue', .3, .2), y3 = y + (v ? 3.6 : 3.5), u = v ? .62 : .62;
        lab(_('corde lourde', 'heavy rope'), (x0 + xj) / 2 - (v ? .3 : .6), y - 1.15, seg(t, b(0) + .3, b(0) + .7) * (1 - seg(t, b(1) - .2, b(1) + .2)), P.blanc, z); lab(_('corde légère', 'light rope'), v ? 2.8 : 5.0, y - 1.15, seg(t, b(0) + .3, b(0) + .7) * (1 - seg(t, b(1) - .2, b(1) + .2)), P.blanc, z);
        lab(_('onde réfléchie', 'reflected wave'), Math.max(R.xr, v ? -3.7 : -20), y + A * R.r + (v ? .85 : .8), kr, P.orange, v ? .44 : z); lab(_('onde transmise', 'transmitted wave'), R.xp, y + A * R.p + (v ? .75 : .72), k(1, 'endroit', -.6, 1.2), P.sarcelle, z);
        if (kv > .01) { lig(v ? -3.6 : R.xr - .4, y3, V * u, FTit, kv, _('avant', 'before')); lig(R.xp, y3, V * 2 * u, FTpt, kv, _('après', 'after')); } if (kc > .01) { larg(v ? -3.6 : R.xr - .4, y - (v ? 1.5 : 1.4), R.l1, FTit, kc); larg(R.xp, y - (v ? 1.5 : 1.4), R.l2, FTpt, kc); }
      });
      if (c > .01) D.groupe(al * c, () => {
        fond(); const tj = [T(2, 'pareilles') + .1, (T(2, 'pareilles') + T(2, 'differentes')) / 2 + .1, T(2, 'differentes') + .1], X0 = v ? -5.4 : -9.6, Xj = v ? -.4 : -2.6, X1 = v ? 5.8 : 4.4, Vv = v ? 2.6 : 3.4, a = v ? .95 : .92; RANG.forEach(([m, nom, pct, w2, c2], i) => {
          const Y = v ? [3.3, -.35, -4.0][i] : [2.75, 0, -2.7][i], Q1 = .4 + (Xj - X0) / Vv, qr = cl(Q1 + (t - tj[i]), 0, Q1 + (v ? 2.6 : 3.4) / Vv), kk = seg(t, tj[i] + .35, tj[i] + .75); FTcorde(X0, Xj, qr, { A: a, v: Vv, tau: .8, y: Y, k: 1 / Math.sqrt(m), x1: X1, main: 0, w1: i === 2 ? .06 : .15, w2, c2, c1: i === 2 ? '#8d6f9c' : FTlg });
          if (v) { Dc.mot(_(...nom), -5.2, Y + 1.55, .46, 1, { al: 'left' }); Dc.mot(q(pct, 0, '%'), 5.2, Y + 1.55, .66, kk, { al: 'right', c: FTrt, w: 800 }); } else { Dc.mot(_(...nom), 5.0, Y + .42, .48, 1, { al: 'left' }); Dc.mot(q(pct, 0, '%'), 5.0, Y - .40, .76, kk, { al: 'left', c: FTrt, w: 800 }); Dc.mot(_('de l’énergie revient', 'of the energy comes back'), 5.2 + D.width(q(pct, 0, '%'), .76 * D.u, 800) / D.u, Y - .44, .38, kk, { al: 'left', w: 650 }); }
        }); if (v) Dc.mot(_('énergie qui revient', 'energy that comes back'), 5.2, 5.45, .40, seg(t, tj[0] + .35, tj[0] + .75), { al: 'right', c: FTrt });
      });
    },
    5(t) {
      const { v, al, T, k, b } = ici(5, t), c1 = seg(t, b(2) - .5, b(2) + .1), c2 = seg(t, b(3) - .5, b(3) + .1), B = D.bords;
      if (al < .01) return; if (c1 < .99) D.groupe(al * (1 - c1), () => {
        const ys = v ? -1.6 : -1.0, xs = v ? -3.1 : -5.6, yt = v ? 3.3 : 2.75, h = yt - ys, s = t - b(0) - .2, V = On.vague({ a: .03, l: 1.7, t: .5 * t }), d = 1.9 * s; Dc.ciel('jour'); On.eau(B.l - .5, B.r + .5, ys, V, {}); On.arcs(xs, yt, d, { rot: -Math.PI / 2, ouv: 21, pas: .62, r0: .1, r1: h, net: 1, c: FTit, w: .11 }); On.arcs(xs, 2 * ys - yt, d, { rot: Math.PI / 2, ouv: 21, pas: .62, r0: h, r1: 2 * h + (v ? .6 : .2), c: FTr, w: .11, al: .95 }); On.arcs(xs, yt, d, { rot: -Math.PI / 2, ouv: 21, pas: .62, r0: h + .1, r1: h + 2.6, c: '#ffffff', w: .07, al: .22 });
        On.hautparleur(xs, yt, v ? 1.9 : 1.9, .06 * Math.sin(P2 * 1.5 * s), { rot: -Math.PI / 2, boite: 1, fils: 0 }); lab(_('presque tout revient', 'almost all comes back'), v ? 2.3 : .3, v ? .2 : 1.0, k(0, 'rebondit', .2, .3) * (1 - seg(t, b(1) - .3, b(1))), P.orange, v ? .48 : .58);
        const kg = seg(t, b(1) - .3, b(1) + .3); if (kg > .01) { const nx = 40, ny = 25, e = v ? .142 : .160, gx = v ? -.55 : .6, gy = v ? 4.75 : 3.75, kt = ez(seg(t, T(1, 'millieme') - .5, T(1, 'millieme') + .7)), i0 = 23, j0 = 24, g = D.g; D.carte(gx + (nx - 1) * e / 2, gy - (ny - 1) * e / 2, nx * e + .3, ny * e + .3, kg * .92); g.save(); g.globalAlpha = kg; g.fillStyle = FTr; g.beginPath(); for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) if (i !== i0 || j !== j0) { const X = gx + i * e, Y = gy - j * e; g.moveTo(D.X(X) + .056 * D.u * (e / .15), D.Y(Y)); g.arc(D.X(X), D.Y(Y), .056 * D.u * (e / .15), 0, 7); } g.fill(); g.restore(); g.globalAlpha = 1; const X = gx + i0 * e, Y = L(gy - j0 * e, ys - (v ? 1.6 : 1.5), kt); D.ball_([X, Y], L(.06, .13, kt), kt > .3 ? '#ffffff' : FTr, kg); D.ring(X, Y, .36, seg(kt, .8, 1), '#ffffff', .07); Dc.mot(_('1 sur 1 000', '1 in 1,000'), X + (v ? -.6 : .6), Y, v ? .56 : .66, seg(kt, .8, 1), { al: v ? 'right' : 'left', c: FTit }); }
      });
      if (c1 > .01 && c2 < .99) D.groupe(al * c1 * (1 - c2), () => {
        fond(); const W = v ? [[0, 2.95, 10.4, 5.3], [0, -2.75, 10.4, 5.3]] : [[-4.95, 0, 9.3, 7.8], [4.95, 0, 9.3, 7.8]], s = t - b(2), z = v ? .30 : .42; W.forEach((w, i) => { const a = i ? k(2, 'gel', .9, -.4) : 1; if (a < .01) return; Dc.vue(...w, a, (ww, hh) => {
          D.plaque(0, 0, 30, 30, '#eaf1fb', 1, 0); const y = v ? .55 : .8, X = v ? -1.6 : 0, G = i ? 0 : (v ? .75 : .95), Q = On.corps(X, y, ww + 6, z, { prof: 12 }), hS = v ? 1.7 : 2.3, d = 1.7 * s, dp = 5 * z; On.sonde(X, y + G + (i ? .02 : 0), hS, { gel: i });
          if (!i) { On.arcs(X, y + G, d, { rot: -Math.PI / 2, ouv: 24, pas: .30, r0: .04, r1: G, net: 1, c: FTit, w: .08 }); On.arcs(X, y - G, d, { rot: Math.PI / 2, ouv: 24, pas: .30, r0: G, r1: 2 * G, net: 1, c: FTr, w: .08 }); Dc.mot(_('air', 'air'), X + (v ? 1.35 : 1.7), y + G * .5, v ? .46 : .54, 1, { al: 'left' }); }
          else { On.arcs(X, y, d, { rot: -Math.PI / 2, ouv: 20, pas: .46, r0: .08, r1: dp, net: 1, c: '#1238a8', w: .09 }); On.arcs(X, y - dp - dp, d, { rot: Math.PI / 2, ouv: 9, pas: .46, r0: dp, r1: 2 * dp, net: 1, c: '#e25a00', w: .08, al: .85 }); }
          lab(i ? _('avec du gel : ça passe', 'with gel: it gets through') : _('sans gel : tout revient', 'without gel: it all comes back'), v ? 2.35 : 0, -hh / 2 + .55, 1, i ? P.sarcelle : P.orange, v ? .44 : .52);
        }); });
      });
      if (c2 > .01) D.groupe(al * c2, () => {
        fond(); const W = v ? [[0, 2.95, 10.4, 5.3], [0, -2.75, 10.4, 5.3]] : [[-4.95, 0, 9.3, 7.8], [4.95, 0, 9.3, 7.8]], s = t - b(3) + .4, d = 2.4 * s; W.forEach((w, i) => Dc.vue(...w, 1, (ww, hh) => {
          D.plaque(0, 0, 30, 30, '#f3f0ea', 1, 0); const x0 = v ? -3.4 : -3.1, x1 = v ? 3.0 : 2.4, y = v ? .3 : .45, H = v ? 3.6 : 5.4, G = x1 - x0; On.arcs(x0, y, d, { ouv: 15, pas: .60, r0: .3, r1: G, net: 1, c: FTit, w: .10 }); On.arcs(2 * x1 - x0, y, d, { rot: Math.PI, ouv: 11, pas: .60, r0: G, r1: 2 * G - .2, net: 1, c: FTr, w: .10, al: i ? .13 : .95 }); On.enceinte(x0 - (v ? .55 : .7), y - (v ? 1.0 : 1.3), v ? 2.0 : 2.5, .05 * Math.sin(9 * s)); On.materiau(i ? 'rideau' : 'beton', x1 + (i ? .75 : .7), y, i ? 1.5 : 1.4, H);
          if (i) { const kt = k(3, 'thermique', .5, .3); if (kt > .01) for (let j = 0; j < 16; j++) { const u = x1 + .15 + 1.2 * hasard(j + 3), r = mod(.35 * s + hasard(j + 33), 1), Y = y - H * .42 + H * .84 * hasard(j + 63); D.ball_([u + .08 * Math.sin(17 * s + j * 2), Y + .06 * Math.cos(19 * s + j)], .09, '#ffcf3f', kt); D.ring(u + .08 * Math.sin(17 * s + j * 2), Y + .06 * Math.cos(19 * s + j), .10 + .16 * r, kt * (1 - r), '#ff7a1a', .04); } }
          lab(i ? _('rideau', 'curtain') : _('béton', 'concrete'), 0, -hh / 2 + .55, 1, i ? P.rouge : P.gris, v ? .48 : .54); if (i) lab(_('énergie thermique', 'thermal energy'), v ? -.3 : -.2, hh / 2 - (v ? .5 : .6), k(3, 'thermique', .5, .3), P.or, v ? .46 : .52);
        }));
      });
    },
    6(t) {
      const { v, al, T, k, b } = ici(6, t); if (al < .01) return; D.groupe(al, () => {
        const o = lac(v); if (v) o.H = -1.6, o.h = 5.6; else o.H = -1.3, o.h = 4.6; const t1 = b(0) + .5, t2 = T(0, 'echo') + .2, kk = 2 * cl((t - t1) / (t2 - t1)), R = FTlac(t, { ...o, k: kk, mains: 1, ny: v ? 4.9 : 3.5 }), [mx, my] = R.m, ka = seg(t, b(1) - .1, T(1, 'metres')), kb = seg(t, T(1, 'metres') - .1, T(1, 'retour') + .2), f = 1 - seg(t, b(2) - .1, b(2) + .3), km = k(2, 'moitie', .4, .2);
        Dc.chrono(v ? -.6 : -1.2, v ? 3.9 : 2.95, v ? .90 : .80, 1.5 * cl((t - t1) / (t2 - t1)), 1);
        if (ka * f > .01) { const X = mx + .3, E = o.xf - .1, r1 = ez(ka), r2 = ez(kb); D.ligne([[X, my + .30], [L(X + .3, E, r1), my + .30]], '#ffffff', .30, f, { fleche: 1, tete: .72 }); D.ligne([[X, my + .30], [L(X + .3, E, r1) - .06, my + .30]], FTit, .18, f, { fleche: 1, tete: .56 }); if (r2 > .02) { D.ligne([[E, my - .35], [L(E - .3, X, r2), my - .35]], '#ffffff', .30, f, { fleche: 1, tete: .72 }); D.ligne([[E, my - .35], [L(E - .3, X, r2) + .06, my - .35]], FTr, .18, f, { fleche: 1, tete: .56 }); } Dc.mot(q(515, 0, 'm'), (X + E) / 2, my - 1.15, v ? .62 : .72, k(1, 'metres', .3, .3) * f, { w: 800 }); }
        Dc.cote(mx, my, o.xf, my, q(257, 0, 'm'), km, { c: INK, size: v ? .64 : .74, k: km, cote: -1 }); const ke = seg(t, T(2, 'moitie') + .3, T(2, 'moitie') + .8); if (ke > .01) { const y = v ? -4.0 : -3.05, z = v ? .56 : .72; D.carte(0, y, v ? 10.6 : 12.6, v ? 2.0 : 1.9, ke); Dc.eq(['d = ', { f: ['v t', '2'] }, ' = ', { f: [q(343, 0, 'm/s') + ' × ' + q(1.5, 1, 's'), '2'] }, ' = ', pc(FTrt)(q(257, 0, 'm'))], 0, y, z, ke); }
      });
    },
    bilan(t) {
      const s0 = SC.bilan.t0, v = D.v, al = scn(t, s0), T = (j, m) => at('bilan', j, m), k = (j, m, d = .3, e = .2) => seg(t, T(j, m) - d, T(j, m) + e), b = j => SC.bilan.beats[j].t0;
      if (al < .01) return; D.groupe(al, () => {
        fond(); const V = v ? 3.0 : 4.6, x0 = v ? -5.2 : -9.2, z = v ? .48 : .56; [[v ? 2.3 : 1.55, .5, T(0, 'revient') - 1.3], [v ? -3.3 : -2.55, 2, T(1, 'endroit') - 1.3]].forEach(([y, m, tj], i) => {
          const xj = v ? (i ? -.9 : .1) : (i ? -1.9 : .4), Vi = i ? V * .6 : V, tau = .8, A = i ? 1.0 : 1.4, q1 = tau / 2 + (xj - x0) / Vi, qr = cl(q1 + (t - tj), 0, q1 + (v ? [2.9, 1.65][i] : [4.7, 2.7][i]) / Vi), W = v ? [.14, .28] : [.15, .31], R = FTcorde(x0, xj, qr, { A, v: Vi, tau, y, k: m, x1: D.bords.r + 1, main: v ? .85 : .95, w1: W[i], w2: W[1 - i], c1: i ? FTld : FTlg, c2: i ? FTlg : FTld });
          if (!i) { lab(_('une partie revient', 'part comes back'), R.xr, y - A / 3 - .8, k(0, 'revient', .3, .2) * (1 - seg(t, b(1) - .2, b(1) + .2)), P.orange, z); lab(_('une partie passe', 'part goes through'), R.xp + (v ? .4 : 1.0), y + A * 2 / 3 + .75, k(0, 'passe', .3, .2) * (1 - seg(t, b(1) - .2, b(1) + .2)), P.sarcelle, z); lab(_('à l’envers', 'upside down'), R.xr, y - A / 3 - .8, k(1, 'envers', .3, .2), P.orange, z); } else lab(_('à l’endroit', 'upright'), R.xr, y + A / 3 + .85, k(1, 'endroit', .3, .2), P.orange, z);
        });
      });
    }
  };
}

const PLANCHES = {
  jonction(d) {
    Dc.sur(d, () => {
      D.plaque(0, 0, 40, 40, '#f1f5fb', 1, 0); const y = .3, A = 2.1, V = 4.6, tau = .85, x0 = -11, xj = 0, dr = 5.6, R = FTcorde(x0, xj, tau / 2 + (xj - x0 + dr) / V, { A, v: V, tau, y, x1: 10, main: 0, w1: .16, w2: .32 }); D.ligne(Array.from({ length: 41 }, (_, i) => { const x = -3.4 + R.l1 * (i / 40 - .5); return [x, y + A * On.impulsion(x + 3.4, R.l1)]; }), FTit, .08, .9, { tirets: 1 });
      for (const [a, b] of [[[-3.4, 2.5], [-3.4, 2.95]], [[-5.6, -.75], [-5.6, -1.75]], [[2.8, 1.9], [2.8, 2.6]], [[0, -.05], [0, -1.75]], [[-8.3, .05], [-8.3, -1.75]], [[6.6, .0], [6.6, -1.75]]]) D.ligne([a, b], '#59607a', .05, 1);
    });
  }
};
