/* the drawings that only this lesson needs. Arrows on the sled: k = units for 100 N */
const NW = {
  P: 392, N: 323, X: 98, Y: 69, f: 30,
  /* a winter day: d = metres travelled, y = height of the snow, z = units for one metre */
  hiver(y, d, z = 2, al = 1) {
    Dc.ciel('jour', al, { y: y + 1 }); Dc.collines(y, 1.5, al, { dx: d }); const W = D.bords.r * 2 + 6, n = Math.round(W / 2.3);
    for (let i = 0; i < n; i++) { const x = mod((i + .55 * hasard(i)) * W / n - d * z * .30, W) - W / 2; Dc.sapin(x, y + .04, .26 + .15 * hasard(i + 5), { al }); } Dc.sol(y, 'neige', al, { dx: d, z });
  },
  /* someone who pulls the sled with a rope at a degrees; (x, y) = the snow under the middle of the sled. Gives the hook e and the hand m */
  tire(x, y, z, o = {}) {
    const al = o.al ?? 1, a = Ph.rad(o.a ?? 35), h = 1.06, dx = (h - .27) / Math.tan(a), X = .66 + dx + .40, p = o.p || 0, e = Dy.traineau(x, y, z, { enfant: o.enfant ?? 1, caisse: o.caisse, al }); let m = [x + (.66 + dx) * z, y + h * z];
    if (o.qui !== null) { const Q = Dc.perso(x + X * z, y, z, { al, qui: o.qui ?? 5, pose: o.pose || 'marche', p, coiffure: 'tuque', manches: 1, mains: [[-.40, h], [-.40, h + .03]] }); m = Q.main1 || m; } Dc.corde([e, m], al * (o.corde ?? 1)); return { e, m };
  },
  /* the same person behind the sled, who pushes it with a pole towards the ground */
  pousse(x, y, z, o = {}) {
    const al = o.al ?? 1, a = Ph.rad(o.a ?? 35), h = 1.10, dx = (h - .32) / Math.tan(a), e = [x - .60 * z, y + .32 * z]; Dy.traineau(x, y, z, { enfant: 1, al }); const Q = Dc.perso(x - (.60 + dx + .42) * z, y, z, { al, qui: 5, pose: o.pose || 'marche', p: o.p || 0, coiffure: 'tuque', manches: 1, mains: [[.42, h], [.42, h + .03]] }), m = Q.main1; D.ligne([m, e], '#6b4a2b', .15, al); D.ligne([m, e], '#a8763f', .08, al); return { e, m };
  },
  /* the four forces on the sled. o.k = units for 100 N, o.w, o.n, o.t, o.f = opacity of the weight, the normal force, the tension and friction */
  forces(x, y, o = {}) {
    const k = (o.k || .8) / 100, q = o.v ? (s => s) : (() => ''), l = o.l || [2.9, 2.4, 1.9, .95];
    Ph.forces(x, y, [{ n: 'F~g~', a: -90, l: l[0], c: Dc.C.Fg, al: o.w ?? 1, k: o.w ?? 1, v: q('392 N') }, { n: 'F~N~', a: 90, l: l[1], c: Dc.C.FN, al: o.n ?? 1, k: o.n ?? 1, v: o.vn }, { n: 'F~T~', a: 35, l: l[2], c: Dc.C.T, al: o.t ?? 1, k: o.t ?? 1, v: q('120 N') }, { n: 'F~f~', a: 180, l: l[3], c: Dc.C.Ff, al: o.f ?? 1, k: o.f ?? 1, v: q('30 N') }], { al: o.al, size: o.size, w: o.e, point: o.point });
  }
};

function creerFilm({ at, SC, _, LG }) {
  const T = {
    traineau: at(0, 0, 'traineau'), f: at(0, 0, 'f'), incl: at(0, 0, 'incl'), trois: at(0, 1, 'trois'), souleve: at(0, 1, 'souleve'),
    pierre: at(1, 0, 'pierre'), est: at(1, 0, 'est'), nord: at(1, 0, 'nord'), res1: at(1, 1, 'res'), diag: at(1, 1, 'diag'), acc: at(1, 2, 'acc'), val: at(1, 2, 'val'),
    corps: at(2, 0, 'corps'), point: at(2, 0, 'point'), sur: at(2, 1, 'sur'), poids: at(2, 1, 'poids'), normale: at(2, 1, 'normale'), tension: at(2, 1, 'tension'), frott: at(2, 1, 'frott'), neige: at(2, 2, 'neige'), autre: at(2, 2, 'autre'),
    sens: at(3, 0, 'sens'), angle: at(3, 0, 'angle'), axe: at(3, 1, 'axe'), remplace: at(3, 1, 'remplace'), fx: at(3, 2, 'fx'), fy: at(3, 2, 'fy'),
    envole: at(4, 0, 'envole'), enfonce: at(4, 0, 'enfonce'), haut: at(4, 1, 'haut'), poids4: at(4, 1, 'poids'), fn: at(4, 2, 'fn'), porte: at(4, 2, 'porte'),
    fx5: at(5, 0, 'fx'), ff: at(5, 0, 'ff'), res5: at(5, 1, 'res'), divise: at(5, 2, 'divise'), a5: at(5, 2, 'a'),
    pousse: at(6, 0, 'pousse'), bas: at(6, 0, 'bas'), signe: at(6, 1, 'signe'), fn6: at(6, 1, 'fn'), grandit: at(6, 2, 'grandit'), tirer: at(6, 2, 'tirer'),
    corde: at(7, 0, 'corde'), toi: at(7, 0, 'toi'), jamais: at(7, 1, 'jamais'), deux: at(7, 1, 'deux'), poids7: at(7, 2, 'poids'), normale7: at(7, 2, 'normale'), preuve: at(7, 2, 'preuve'),
    isole: at('bilan', 0, 'isole'), axes: at('bilan', 0, 'axes'), y: at('bilan', 0, 'y'), x: at('bilan', 0, 'x'), nb: at('bilan', 1, 'normale'), ab: at('bilan', 1, 'acc')
  };
  const C = Dc.C, lab = Dc.lab, vu = Dc.vu, dbt = (n, i = 0) => SC[n].beats[i].t0, fin = n => SC[n].t1, un = (t, a, d = .4) => seg(t, a - d / 2, a + d / 2), pol = Ph.pol;
  const pas = t => mod(t * .85, 1);

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, z = v ? 1.95 : 2.4, y = v ? -2.5 : -2.75, x = v ? -2.6 : -3.4, d = .55 * (t - s) + .05 * (t - s) ** 2; NW.hiver(y, d, z); const { e } = NW.tire(x, y, z, { p: d * .72 });
      const f = un(t, T.f), i = un(t, T.incl), q = vu(t, T.souleve - .2, 1e9), l = v ? 2.45 : 3.0, R = pol(0, 0, l, 35); Dc.vec(...e, ...R, C.T, { al: f, k: f, w: .2 });
      lab('120 N', e[0] + R[0] * .5 - (v ? .75 : .85), e[1] + R[1] * .5 + .78, f * (1 - un(t, T.souleve - .7)), '#ffe7ad', .6); D.ligne([e, [e[0] + R[0], e[1]]], '#59607a', .05, i * (1 - q), { tirets: 1 }); Dc.angle(...e, 1.45, 0, 35, '35°', i * (1 - q), { size: .5 });
      lab('40 kg', x - .1 * z, y - .55, un(t, T.traineau), '#ffffff', .52);
      if (q > 0) { Dc.vec(...e, R[0], 0, C.T, { al: q, k: q, tirets: 1, w: .17 }); Dc.vec(e[0], e[1], 0, R[1], C.F, { al: q, k: q, tirets: 1, w: .17 }); lab(_('soulève', 'lifts'), e[0] - .2, e[1] + R[1] + .5, q, '#ffdcd9', .54); lab(_('tire', 'pulls'), e[0] + R[0] * .5, e[1] - .58, q, '#ffe7ad', .54); }
      const c = vu(t, T.trois - .5, 1e9), X = v ? 0 : -.2, Y = v ? 4.1 : 3.0; if (c > 0) { D.carte(X, Y, v ? 9.8 : 10.4, 1.7, c); Dc.eq(['a = ', { f: ['120 N', '40 kg'] }, ' = 3 m/s²'], X - (v ? .6 : .7), Y, .62, c); D.croix(X + (v ? 4.0 : 4.2), Y, .42, vu(t, T.souleve - .6, 1e9)); }
    },

    1(t) {
      const v = D.v, k = v ? .062 : .078, r = v ? .82 : .95, cal = seg(t, T.diag - .1, T.diag + .7), p0 = v ? [-2.7, L(-1.0, -.1, cal)] : [L(-3.2, -6.4, cal), -2.35], u = [.8, .6], long = v ? 5.4 : 7.6, but = [p0[0] + u[0] * long, p0[1] + u[1] * long];
      Dy.piste(0, 0, 2 * D.bords.r + .2, D.bords.h - D.bords.b + .2, 1, { r: 0, R: v ? 1.75 : 2.05, cx: but[0], cy: but[1] });
      const t0 = T.acc - .1, P = 4.6, tau = t < t0 ? 0 : mod(t - t0, P), tour = t < t0 ? 0 : Math.floor((t - t0) / P), ac = long / (.5 * 3.2 * 3.2), S = q => .5 * ac * q * q, dist = S(Math.min(tau, 3.2)), go = tau > 3.6 ? 1 - seg(tau, 3.6, 4.0) : tour ? seg(tau, 0, .3) : 1, x = p0[0] + u[0] * dist, y = p0[1] + u[1] * dist;
      const e = un(t, T.est), n = un(t, T.nord), g = un(t, T.res1 + .1, .7), part = 1 - un(t, T.acc - .5);
      if (part > 0) { const a = L(2.6, r + .10, seg(t, T.est - .7, T.est - .1)), c = L(2.6, r + .10, seg(t, T.nord - .7, T.nord - .1)); Dy.balai(p0[0] - a, p0[1], 180, v ? 1.9 : 2.8, seg(t, T.est - .7, T.est - .3) * part); Dy.balai(p0[0], p0[1] - c, -90, v ? 1.2 : 2, seg(t, T.nord - .7, T.nord - .3) * part, '#e8a11c'); }
      /* the places of the stone at equal times: further and further apart */
      for (let i = 0; i <= 8; i++) { const q = i * .4, w = tour ? 1 : seg(tau, q, q + .15); if (t > t0) D.ball_([p0[0] + u[0] * S(q), p0[1] + u[1] * S(q)], .09, '#59607a', w * .75); }
      D.groupe(go, () => {
        Dy.pierre(x, y, r, {}); lab('20 kg', x, y + r + .5, un(t, T.pierre) * (1 - un(t, T.est - .5)), '#ffffff', .56);
        const A = [40 * k, 0], B = [0, 30 * k], pr = 1 - un(t, T.acc - .4); Dc.vec(x, y, ...A, C.Fa, { al: e * pr, k: e, w: .18 }); lab('40 N [E]', x + A[0] * .62, y - .58, e * pr, '#ffd0ea', .52);
        Dc.vec(x + A[0] * g, y, ...B, C.Fa, { al: n * pr, k: n, w: .18 }); lab(_('30 N [N]', '30 N [N]'), x + A[0] * g + 1.35 * g, y + B[1] * L(1, .55, g) + .5 * (1 - g), n * pr, '#ffd0ea', .52);
        const w = un(t, T.res1 + .8, .6), h = un(t, T.diag, .5); Dc.vec(x, y, A[0], B[1], C.F, { al: w, k: w, w: .24 }); lab('50 N', x + A[0] * .42 - .8, y + B[1] * .42 + .9, h * pr, '#ffdcd9', .6);
        const q = un(t, T.acc); Dc.vec(x + .42, y - .56, A[0] * .8, B[1] * .8, C.a, { al: q, k: q, w: .17, nom: 'a', cote: -1, size: .6 }); Dc.mot(_('F~rés~', 'F~net~'), x + A[0] * .5 - .6, y + B[1] * .5 + .66, .58, q, { c: C.F, fleche: 1 });
      });
      const c = un(t, T.diag + .5, .5), a = un(t, T.val, .5), X = v ? 0 : 6.9, Y = v ? -4.05 : -1.7, W = v ? 10.4 : 8.2, F = _('F~rés~', 'F~net~'); if (c > 0) { D.carte(X, Y, W, v ? 3.0 : 3.9, c); Dc.eq([F + ' = ', { r: '40² + 30²' }, ' = 50 N'], X, Y + L(0, v ? .72 : .95, a), .58, c); Dc.eq(['a = ', { f: ['50 N', '20 kg'] }, ' = ', { t: _('2,5 m/s²', '2.5 m/s²'), c: C.a, w: 800 }], X, Y - (v ? .62 : .72), v ? .56 : .6, a); }
    },

    2(t) {
      const v = D.v, b1 = dbt(2, 1), b2 = dbt(2, 2), g = D.lisse ? seg(t, T.point - .6, T.point + .3) : 1, gx = v ? 0 : L(0, -6.1, g), gy = v ? L(0, 2.9, g) : 0, W = v ? 10.8 : L(16, 10.6, g), H = v ? L(7.6, 5.2, g) : L(8, 7.4, g), z = v ? L(1.9, 1.35, g) : L(2.1, 1.75, g);
      let e, m, X, Y; Dc.vue(gx, gy, W, H, 1, () => { const y = -H / 2 + 1.35; NW.hiver(y, 3.2, z); X = -1.45 * z; Y = y; ({ e, m } = NW.tire(X, y, z, { p: .12 })); const c = un(t, T.corps); D.ring(X, y + .55 * z, .95 * z, c * (.6 + .4 * Math.sin(t * 4)), '#e86400', .09); });
      const wx = gx + X, wy = gy + Y, q = [T.poids, T.normale, T.tension, T.frott].map(a => un(t, a)), p = un(t, T.point, .5), cx = v ? 0 : 6.1, cy = v ? -3.05 : 0, cw = v ? 10.8 : 10.4, ch = v ? 5.3 : 7.4;
      /* on the scene, what makes each force */
      const n = un(t, T.neige), w = vu(t, T.neige - .3, 1e9); if (n > 0) { Dc.vec(wx - .1, wy - .02, 0, -1.0, '#59607a', { al: n, k: n, w: .2 }); }
      if (p > 0) {
        D.carte(cx, cy, cw, ch, p); const oy = v ? .1 : .1, x = cx - .3, y = cy + oy; NW.forces(x, y, { al: p, w: q[0], n: q[1], t: q[2], f: q[3], l: v ? [1.75, 1.45, 1.75, .9] : [2.6, 2.15, 2.5, 1.1], size: .58 });
        lab(_('la Terre', 'the Earth'), x + (v ? 1.9 : 1.9), y - (v ? 1.5 : 2.1), q[0], '#e6dcfb', .46); lab(_('la neige', 'the snow'), x - (v ? 1.9 : 2.0), y + (v ? 1.35 : 1.95), q[1], '#d3f1f3', .46); lab(_('la corde', 'the rope'), x + (v ? 3.5 : 4.0), y + (v ? .1 : .55), q[2], '#ffe7ad', .46); lab(_('la neige', 'the snow'), x - (v ? 2.9 : 3.2), y - .65, q[3], '#f0ddd2', .46);
        const f = un(t, T.neige + .2), h = un(t, T.autre); if (f > 0) { const xx = x - (v ? .75 : .9), a = f * (1 - .45 * h), l = v ? 1.35 : 1.9; Dc.vec(xx, y - .25, 0, -l, '#59607a', { al: a, k: f, w: .15 }); lab(_('sur la neige', 'on the snow'), xx - 1.75, y - (v ? 1.5 : 1.95), a, '#dfe3ec', .46); D.croix(xx, y - .25 - l * .5, .45, h); }
      }
    },

    3(t) {
      const v = D.v, b1 = dbt(3, 1), b2 = dbt(3, 2), g = seg(t, b2 - .6, b2 + .1), cx = v ? 0 : L(0, -4.7, g), cy = v ? L(0, 1.65, g) : 0, cw = v ? 10.8 : 13, ch = v ? 7.7 : 8, x = cx - (v ? 1.9 : 2.4), y = cy - .3, l = v ? 4.2 : 4.9; D.carte(cx, cy, cw, ch, 1);
      const a = un(t, T.sens, .5), b = un(t, T.angle, .5), h = un(t, T.remplace, .5), R = pol(0, 0, l, 35), pl = bump(t, T.axe - .3, T.axe + 1.3); D.arrow(x - (v ? 2.6 : 3.2), y, x - (v ? 2.6 : 3.2) + (v ? 8.7 : 10.8) * a, y, a, '#8a93a8', .06); D.arrow(x, y - (v ? 2.9 : 3.0), x, y - (v ? 2.9 : 3.0) + (v ? 6.3 : 6.5) * b, b, '#8a93a8', .06);
      D.big('x', x + (v ? 6.35 : 7.85), y - .42, .5, a, { c: '#59607a', w: 700, note: false }); D.big('y', x - .38, y + (v ? 3.3 : 3.35), .5, b, { c: '#59607a', w: 700, note: false }); D.ligne([[x + .4, y], [x + .4, y - .4], [x, y - .4]], '#8a93a8', .05, b);
      Dc.vec(x + (v ? 2.6 : 3.3), y - (v ? 1.55 : 1.7), v ? 2.0 : 2.4, 0, C.a, { al: a * (1 - un(t, T.fx - .4)), k: a, nom: 'a', cote: 1, size: .6, w: .2 });
      const e = .15 + .06 * pl, fg = v ? 2.5 : 2.6, fn = v ? 2.05 : 2.15; Ph.forces(x, y, [{ n: 'F~g~', a: -90, l: fg, c: C.Fg }, { n: 'F~N~', a: 90, l: fn, c: C.FN, cote: h > .02 ? 1 : 0 }, { n: 'F~f~', a: 180, l: v ? 1.05 : 1.25, c: C.Ff }], { w: e, size: .58 });
      Dc.vec(x, y, ...R, C.T, { al: 1 - .55 * h, w: .17 }); Dc.mot('F~T~', x + R[0] + .5, y + R[1] + .2, .58, 1 - .55 * h, { c: C.T, fleche: 1 }); Dc.angle(x, y, 1.45, 0, 35, '35°', 1, { size: .48 });
      const kx = h, ky = un(t, T.remplace + .5, .5); if (h > 0) { Dc.vec(x, y, R[0], 0, C.T, { al: h, k: kx, tirets: 1, w: .15 }); Dc.vec(x + R[0], y, 0, R[1], C.T, { al: ky, k: ky, tirets: 1, w: .15 }); const p = un(t, T.fx), q = un(t, T.fy); Dc.mot(p > .5 ? '98 N' : 'F~Tx~', x + R[0] * .62, y - .48, .55, h * Math.abs(1 - 2 * p), { c: C.T, w: 750 }); Dc.mot(q > .5 ? '69 N' : 'F~Ty~', x + R[0] + .95, y + R[1] * .5, .55, ky * Math.abs(1 - 2 * q), { c: C.T, w: 750 }); }
      if (g > 0) Ph.feuille(v ? 0 : 6.8, v ? -4.0 : 0, v ? 10.8 : 8.6, v ? 3.2 : 5.4, [[['F~Tx~ = 120 cos 35°'], un(t, T.fx - .4), .56], [[' = ', { t: '98 N', c: C.T, w: 800 }], un(t, T.fx), .56], [['F~Ty~ = 120 sin 35°'], un(t, T.fy - .4), .56, v ? 0 : .35], [[' = ', { t: '69 N', c: C.T, w: 800 }], un(t, T.fy), .56]].slice(0, v ? 0 : 4).concat(v ? [[['F~Tx~ = 120 cos 35° = ', { t: '98 N', c: C.T, w: 800 }], un(t, T.fx - .2), .56], [['F~Ty~ = 120 sin 35° = ', { t: '69 N', c: C.T, w: 800 }], un(t, T.fy - .2), .56]] : []), { al: g, e: v ? .5 : .26 });
    },

    4(t) {
      const v = D.v, b1 = dbt(4, 1), g = seg(t, b1 - .5, b1 + .3), gx = v ? 0 : L(0, -5.6, g), gy = v ? L(0, 2.9, g) : 0, W = v ? 10.8 : L(17, 11.2, g), H = v ? L(8, 5.4, g) : 8, z = v ? L(2.6, 1.7, g) : L(3.0, 2.3, g);
      const up = seg(t, T.envole - .3, T.envole + .7) * (1 - seg(t, T.envole + 1.0, T.envole + 1.4)), dn = seg(t, T.enfonce - .3, T.enfonce + .6) * (1 - seg(t, T.enfonce + 1.2, T.enfonce + 1.6)), hy = v ? -H / 2 + 1.9 : -H / 2 + 2.6, X = -.05 * z, h = up * 2.0 - dn * .28 * z, f = Math.max(up, dn);
      Dc.vue(gx, gy, W, H, 1, () => {
        NW.hiver(hy, 3.2, z); if (f > .02) Dy.traineau(X, hy, z, { enfant: 1, al: .30 }); D.coupe(() => D.rr(D.X(-W / 2), D.Y(H / 2), W * D.u, (H / 2 - hy + (dn > .02 ? 0 : .3)) * D.u, 0), () => Dy.traineau(X, hy + h, z, { enfant: 1 }));
        if (dn > .02) for (let i = 0; i < 9; i++) D.ball_([X + (-.75 + .18 * i) * z, hy + .02], (.05 + .05 * hasard(i)) * z * dn, '#ffffff', 1);
      });
      D.croix(gx + X + 1.35 * z, gy + hy + 1.25 * z, .55, bump(t, T.envole + .3, T.envole + 1.4)); D.croix(gx + X + 1.35 * z, gy + hy + .35 * z, .55, bump(t, T.enfonce + .2, T.enfonce + 1.6));
      const q = un(t, T.haut), w = un(t, T.poids4), n = un(t, T.fn, .5), k = v ? .0058 : .0072, bx = gx + X, by = gy + hy; if (g > .5) { Dc.vec(bx - .46 * z, by + .28 * z, 0, 323 * k, C.FN, { al: q, k: q, w: .2 }); Dc.vec(bx + .66 * z, by + .27 * z, 0, 69 * k + .35, C.T, { al: q, k: q, w: .2 }); Dc.vec(bx + .12 * z, by + .10 * z, 0, -392 * k * (v ? .70 : .84), C.Fg, { al: w, k: w, w: .2 }); }
      const cx = v ? 0 : 6.0, cy = v ? -3.05 : 0, cw = v ? 10.8 : 11, ch = v ? 5.4 : 8; if (g > 0) {
        D.carte(cx, cy, cw, ch, g); const m = v ? 3.1 : 5.0, y0 = cy - ch / 2 + (v ? 1.05 : 1.35), u = m / 392, xa = cx - (v ? 2.0 : 2.4), xb = cx + (v ? 2.0 : 2.4), lw = v ? 1.9 : 2.0; D.ligne([[cx - cw / 2 + .7, y0], [cx + cw / 2 - .7, y0]], '#59607a', .06, g);
        D.plaque(xb, y0 + m * w / 2, lw, Math.max(.01, m * w), C.Fg, w, .08); D.big('392 N', xb, y0 + m / 2, .54, un(t, T.poids4 + .3), { c: '#ffffff', w: 800, note: false });
        D.plaque(xa, y0 + 323 * u * q / 2, lw, Math.max(.01, 323 * u * q), C.FN, q, .08); D.plaque(xa, y0 + 323 * u + 69 * u * q / 2, lw, Math.max(.01, 69 * u * q), C.T, q, .08); D.big('?', xa, y0 + 323 * u / 2, .8, q * (1 - un(t, T.fn - .5)), { c: '#ffffff', w: 800, note: false }); D.big('323 N', xa, y0 + 323 * u / 2, .54, n, { c: '#ffffff', w: 800, note: false }); D.big('69 N', xa, y0 + (323 + 34.5) * u, v ? .42 : .5, un(t, T.haut + .3), { c: '#ffffff', w: 800, note: false });
        D.ligne([[xa - lw / 2 - .3, y0 + m], [xb + lw / 2 + .3, y0 + m]], '#59607a', .05, Math.min(q, w), { tirets: 1 }); Dc.mot(_('vers le haut', 'upwards'), xa, y0 - .48, .5, q, { c: '#3d4560', w: 650 }); Dc.mot(_('vers le bas', 'downwards'), xb, y0 - .48, .5, w, { c: '#3d4560', w: 650 });
        Dc.mot('F~N~', xa - lw / 2 - .62, y0 + 323 * u / 2, .54, q, { c: C.FN, fleche: 1 }); Dc.mot('F~Ty~', xa - lw / 2 - .72, y0 + (323 + 34.5) * u - .05, .54, q, { c: C.T }); Dc.mot('F~g~', xb + lw / 2 + .6, y0 + m / 2, .54, w, { c: C.Fg, fleche: 1 });
      }
    },

    5(t) {
      const v = D.v, s = SC[5].t0, z = v ? 1.7 : 1.75, H = v ? 5.0 : 4.3, hy = v ? 3.1 : 1.95, sy = -H / 2 + (v ? 1.3 : .95), tt = t - s, d = .35 * tt + .055 * tt * tt, X = v ? -2.2 : -2.2, g = v ? 0 : seg(t, T.divise - .8, T.divise - .1);
      Dc.vue(0, hy, v ? 10.8 : 23, H, 1, () => { NW.hiver(sy, d, z); NW.tire(X, sy, z, { p: d * .72 }); });
      const p = un(t, T.fx5), q = un(t, T.ff), r = un(t, T.res5, .6), gy = hy + sy; Dc.vec(X + .66 * z, gy + .27 * z, 98 * (v ? .017 : .024), 0, C.T, { al: p, k: p, w: .2 }); Dc.vec(X - .62 * z, gy + .05, -30 * (v ? .026 : .034), 0, C.Ff, { al: q, k: q, w: .2 });
      const k = v ? .082 : .115, x0 = v ? -4.4 : L(-5.9, -10.2, g), y1 = v ? -.65 : -1.35, y2 = y1 - 1.25, h = .82; D.plaque(x0 + 98 * k * p / 2, y1, Math.max(.01, 98 * k * p), h, C.T, p, .08); D.big('98 N', x0 + 49 * k, y1, .56, p, { c: '#ffffff', w: 800, note: false }); D.plaque(x0 + (98 - 15 * q) * k, y2, Math.max(.01, 30 * k * q), h, C.Ff, q, .08); D.big('30 N', x0 + 83 * k, y2, .52, q, { c: '#ffffff', w: 800, note: false });
      Dc.mot('F~Tx~', x0 + 98 * k + .75, y1, .56, p, { c: C.T }); Dc.mot('F~f~', x0 + 98 * k + .6, y2, .56, q, { c: C.Ff, fleche: 1 });
      D.plaque(x0 + 34 * k, y2, Math.max(.01, 68 * k), h, C.F, r, .08); D.big('68 N', x0 + 34 * k, y2, .56, r, { c: '#ffffff', w: 800, note: false }); D.ligne([[x0 + 68 * k, y1 - h / 2], [x0 + 68 * k, y2 + h / 2 + .02]], '#59607a', .05, r, { tirets: 1 });
      const c = un(t, T.divise - .1), a = un(t, T.a5), X2 = v ? 0 : 6.9, Y2 = v ? -4.15 : -2.0; if (c > 0) { D.carte(X2, Y2, v ? 10.8 : 8.6, v ? 2.4 : 3.3, c); Dc.eq(['a = ', { f: [_('F~rés~', 'F~net~'), 'm'] }, ' = ', { f: ['68 N', '40 kg'] }], X2 - (v ? 2.1 : 0), Y2 + (v ? 0 : .66), .56, c); Dc.eq([v ? ' = ' : 'a = ', { t: _('1,7 m/s²', '1.7 m/s²'), c: C.a, w: 800 }], X2 + (v ? 3.0 : 0), Y2 - (v ? 0 : .92), .62, a); }
    },

    6(t) {
      const v = D.v, g = seg(t, T.pousse - .7, T.pousse + .1), W = v ? 10.8 : 11.3, H = v ? 5.5 : 8.1, z = v ? 1.5 : 1.95, sy = -H / 2 + (v ? 1.6 : 2.75), r = un(t, T.grandit), sg = un(t, T.signe), F = v ? .0032 : .0044;
      const vue = (cx, cy, al, k) => { let q; const tt = t - SC[6].t0, d = .5 * tt * (k ? .82 : 1), X = (k ? .66 : -.72) * z; Dc.vue(cx, cy, W, H, al, () => { NW.hiver(sy, d, z); q = k ? NW.pousse(X, sy, z, { p: d * .72 }) : NW.tire(X, sy, z, { p: d * .72 }); }); return [cx + X, cy + sy, [cx + q.e[0], cy + q.e[1]]]; };
      const A = v ? [0, 2.95] : [L(0, -5.85, g), 0], B = v ? [0, -2.95] : [5.85, 0];
      const force = (x, y, e, k, al) => {
        const N = k ? 461 : 323, f = k ? 43 : 30, a = k ? un(t, T.fn6) : 1; if (al < .05) return;
        const b = k ? un(t, T.bas) : 1, R = pol(0, 0, v ? 1.75 : 2.3, k ? -35 : 35), sx = k ? e[0] - R[0] : e[0], ty = k ? e[1] - R[1] : e[1]; Dc.vec(sx, ty, ...R, C.Fa, { al: al * b, k: b, w: .2 });
        if (sg > 0) Dc.vec(e[0], ty, 0, R[1], C.F, { al: sg * al, k: sg, tirets: 1, w: .16 });
        const xn = x + (k ? .15 : -.1) * z; Dc.vec(xn, y - N * F - .10, 0, N * F, C.FN, { al: al * a, k: a, w: .24 }); lab('F⃗~N~ = ' + N + ' N', xn + (v ? 1.9 : 1.95), y - (v ? .85 : 1.2), al * a, '#d3f1f3', v ? .52 : .56);
        const xf = x - .62 * z, lf = f * (v ? .028 : .036); Dc.vec(xf, y + .06, -lf, 0, C.Ff, { al: al * (k ? r : 1), k: k ? r : 1, w: .2 }); lab('F⃗~f~ = ' + f + ' N', k ? x - (v ? 2.2 : 2.5) : x - (v ? 1.9 : 2.2), y - (v ? .85 : 1.2), al * r, '#f0ddd2', v ? .52 : .56);
      };
      const a = vue(...A, 1, 0); force(...a, 0, 1); const o = v ? seg(t, T.pousse - .5, T.pousse) : g; if (o > 0) { const b = vue(...B, o, 1); force(...b, 1, o); }
      lab(_('tirer', 'pulling'), A[0] - (v ? 4.1 : 4.3), A[1] + H / 2 - .7, 1, '#ffffff', .58); lab(_('pousser', 'pushing'), B[0] - (v ? 3.75 : 3.95), B[1] + H / 2 - .7, o, '#ffffff', .58); const m = un(t, T.tirer - .3);
      lab(_('a = 1,7 m/s²', 'a = 1.7 m/s²'), A[0] + (v ? 3.2 : 3.3), A[1] + H / 2 - .7, m, '#c4ecd2', .56); lab(_('a = 1,4 m/s²', 'a = 1.4 m/s²'), B[0] + (v ? 3.2 : 3.3), B[1] + H / 2 - .7, m, '#ffdcd9', .56);
    },

    7(t) {
      const v = D.v, b2 = dbt(7, 2), out = seg(t, b2 - .4, b2), z = v ? 1.75 : 2.5, y = v ? -2.2 : -2.9;
      if (out < 1) D.groupe(1 - out, () => {
        const e = seg(t, T.corde - 1.0, T.corde - .1), ec = e * (v ? 1.35 : 1.9), x = v ? -2.0 : -3.0; NW.hiver(y, 3.2, z); const dx = .79 / Math.tan(Ph.rad(35)), hk = Dy.traineau(x - ec, y, z, { enfant: 1 }); Dc.perso(x + (.66 + dx + .40) * z + ec, y, z, { qui: 5, pose: 'tire', coiffure: 'tuque', manches: 1, mains: [[-.40, 1.06], [-.40, 1.09]] }); const m = [x + (.66 + dx) * z - ec, y + 1.06 * z], M = [m[0] + 2 * ec, m[1]]; Dc.corde([hk, m], 1);
        const a = un(t, T.corde + .2), b = un(t, T.toi), l = v ? 1.45 : 2.0, R = pol(0, 0, l, 35); Dc.vec(...m, ...R, C.T, { al: a, k: a, w: .22 }); Dc.vec(...M, -R[0], -R[1], C.F, { al: b, k: b, w: .22 });
        lab(_('toi sur la corde', 'you on the rope'), m[0] + R[0] * .5 - (v ? .3 : .2), m[1] + R[1] + .55, a, '#ffe7ad', v ? .52 : .56); lab(_('la corde sur toi', 'the rope on you'), M[0] - R[0] - (v ? .75 : 1.0), M[1] - R[1] - .5, b, '#ffdcd9', v ? .52 : .56);
        lab(_('120 N chacune', '120 N each'), 0, v ? 4.5 : 3.3, un(t, T.jamais - .3), '#ffffff', .6); const h = un(t, T.deux); lab(_('un corps', 'one object'), x - ec, y - (v ? .75 : .65), h, '#ffffff', .52); lab(_('un autre corps', 'another object'), M[0] + (v ? .3 : .8), y - (v ? .75 : .65), h, '#ffffff', .52);
      });
      if (out > 0) D.groupe(out, () => {
        const Z = v ? 2.6 : 3.0, Y = v ? -.6 : -.7, k = v ? .0088 : .0074, X = v ? -.1 : -.3; NW.hiver(Y, 3.2, Z); Dy.traineau(X, Y, Z, { enfant: 1 }); const p = un(t, T.poids7), n = un(t, T.normale7), xn = X - .46 * Z, xg = X + .12 * Z; Dc.vec(xn, Y + .3 * Z, 0, 323 * k, C.FN, { al: n, k: n, w: .26 }); Dc.vec(xg, Y + .22 * Z, 0, -392 * k, C.Fg, { al: p, k: p, w: .26 });
        lab('F⃗~N~ = 323 N', xn - (v ? 1.9 : 2.3), Y + .3 * Z + 323 * k * .72, n, '#d3f1f3', .6); lab('F⃗~g~ = 392 N', xg + (v ? 2.2 : 2.5), Y + .22 * Z - 392 * k * .72, p, '#e6dcfb', .6);
        lab(_('deux forces sur le même corps', 'two forces on the same object'), 0, v ? 4.6 : 3.4, un(t, T.preuve), '#ffffff', .58);
      });
    },

    bilan(t) {
      const v = D.v, w = v ? 5.2 : 5.55, h = v ? 4.5 : 5.6, P = v ? [[-2.75, 3.35], [2.75, 3.35], [-2.75, -1.35], [2.75, -1.35]] : [[-8.7, .85], [-2.9, .85], [2.9, .85], [8.7, .85]], A = [T.isole, T.axes, T.y, T.x].map(a => un(t, a, .5)), N = [_('1. Isole', '1. Isolate'), _('2. Choisis les axes', '2. Choose the axes'), _('3. Équation en y', '3. Equation along y'), _('4. Équation en x', '4. Equation along x')], l = v ? 1.05 : 1.35;
      P.forEach(([x, y], i) => {
        const a = A[i]; if (a < .01) return; D.carte(x, y, w, h, a); D.big(N[i], x, y + h / 2 - .5, v ? .42 : .46, a, { w: 750, c: INK, note: false }); const X = x - .2, Y = y - .25;
        if (i === 0) Ph.forces(X, Y, [{ n: 'F~g~', a: -90, l: l * 1.1, c: C.Fg }, { n: 'F~N~', a: 90, l: l * .92, c: C.FN }, { n: 'F~T~', a: 35, l, c: C.T }, { n: 'F~f~', a: 180, l: l * .6, c: C.Ff }], { al: a, size: .46, w: .13 });
        if (i === 1) { D.arrow(X - 1.2, Y, X + 2.0, Y, a, '#8a93a8', .06); D.arrow(X, Y - 1.4, X, Y + 1.5, a, '#8a93a8', .06); D.big('x', X + 2.2, Y - .32, .42, a, { c: '#59607a', w: 700, note: false }); D.big('y', X - .32, Y + 1.5, .42, a, { c: '#59607a', w: 700, note: false }); const R = pol(0, 0, l * 1.35, 35); Dc.vec(X, Y, ...R, C.T, { al: a * .5, w: .13 }); Dc.vec(X, Y, R[0], 0, C.T, { al: a, tirets: 1, w: .13 }); Dc.vec(X + R[0], Y, 0, R[1], C.T, { al: a, tirets: 1, w: .13 }); }
        if (i === 2) { const u = (v ? 2.4 : 2.9) / 392, y0 = Y - (v ? 1.45 : 1.7); D.plaque(X - .55, y0 + 161.5 * u, .95, 323 * u, C.FN, a, .06); D.plaque(X - .55, y0 + 357.5 * u, .95, 69 * u, C.T, a, .06); D.plaque(X + .95, y0 + 196 * u, .95, 392 * u, C.Fg, a, .06); D.ligne([[X - 1.3, y0], [X + 1.7, y0]], '#59607a', .05, a); }
        if (i === 3) { const u = (v ? 3.6 : 4.0) / 98, x0 = x - (v ? 1.8 : 2.0); D.plaque(x0 + 49 * u, Y + .85, 98 * u, .62, C.T, a, .06); D.plaque(x0 + 34 * u, Y - .15, 68 * u, .62, C.F, a, .06); D.plaque(x0 + 83 * u, Y - .15, 30 * u, .62, C.Ff, a, .06); Dc.vec(x0 + .5, Y - 1.35, v ? 2.2 : 2.6, 0, C.a, { al: a, w: .17 }); }
      });
      const n = un(t, T.nb), a = un(t, T.ab); lab(_('y donne la normale : 323 N', 'y gives the normal force: 323 N'), v ? 0 : -5.8, v ? -4.25 : -3.05, n, '#d3f1f3', .56); lab(_('x donne l’accélération : 1,7 m/s²', 'x gives the acceleration: 1.7 m/s²'), v ? 0 : 5.8, v ? -5.2 : -3.05, a, '#ffdfc4', .56);
    }
  };
}

const PLANCHES = { schema: d => Dc.sur(d, () => { D.plaque(0, 0, 14, 7.6, '#ffffff', 1, .3); const X = 0, Y = -.1; Ph.hachures([-6.2, -1.02], [6.2, -1.02], 1, { cote: 1 }); D.plaque(X, Y - .02, 2.4, 1.8, '#f1e3cd', 1, .1); Ph.forces(X, Y, [{ a: -90, l: 2.75, c: Dc.C.Fg }, { a: 90, l: 3.2, c: Dc.C.FN }, { a: 180, l: 2.4, c: Dc.C.Ff }], { w: .2 }); const R = Ph.pol(0, 0, 3.7, -35); Dc.vec(X - R[0] - .0, Y - R[1], R[0], R[1], Dc.C.Fa, { w: .22 }); }) };
