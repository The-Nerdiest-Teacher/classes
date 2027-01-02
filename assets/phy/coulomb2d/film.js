/* the drawings of this lesson */
const CDD = {
  /* a charge with its letter; the arrows are drawn before it, from its centre */
  charge(x, y, r, q, nom, al = 1, o = {}) { Cp.charge(x, y, r, q, al); if (nom) Dc.mot(nom, x + (o.dx || 0), y + (o.dy ?? -r - .45), o.size || .56, al, { c: q > 0 ? '#c9302a' : Cp.C.moins }); },
  /* two balloons on the same nail, at the angle th (degrees). Gives their middles and the unit vector of each string */
  ballons(x0, y0, l, z, th, al, o = {}) {
    const a = Ph.rad(th), R = [-1, 1].map(s => [x0 + s * l * Math.sin(a), y0 - l * Math.cos(a), s]); if (al < .01) return R;
    R.forEach(([x, y, s]) => { const k = (l - z * .56) / l; D.ligne([[x0, y0], [x0 + s * l * k * Math.sin(a), y0 - l * k * Math.cos(a)]], '#6b7390', .055, al); Cp.ballon(x, y, z, { al, rot: 180 + s * th, q: o.q === 0 ? 0 : -1, n: o.n ?? 7, large: 300, a: 90, z: o.z || .18, fil: 0, c: o.c }); }); D.ball_([x0, y0], .13, '#4a4660', al); return R;
  },
  /* the parts of a vector (dx, dy) from (x, y): horizontal then vertical, with the dashed rectangle */
  parts(x, y, dx, dy, al, o = {}) { if (al < .01) return; D.ligne([[x + dx, y], [x + dx, y + dy], [x, y + dy]], '#9aa3ba', .05, al, { tirets: 1 }); Dc.vec(x, y, dx, 0, o.cx || TEAL, { al: al * (o.ax ?? 1), w: .13 }); Dc.vec(x, y, 0, dy, '#b07a00', { al: al * (o.ay ?? 1), w: .13 }); }
};

function creerFilm({ at, SC, _, LG }) {
  const T = {
    voisine: at(0, 0, 'voisine'), temps: at(0, 0, 'temps'), totale: at(0, 1, 'totale'),
    a: at(1, 0, 'a'), q: at(1, 0, 'q'), b: at(1, 1, 'b'), change: at(1, 1, 'change'), bout: at(1, 2, 'bout'), sup: at(1, 3, 'super'),
    ligne: at(2, 0, 'ligne'), c: at(2, 0, 'c'), pousse: at(2, 1, 'pousse'), tire: at(2, 2, 'tire'), total: at(2, 3, 'total'), gauche: at(2, 3, 'gauche'),
    grande: at(3, 0, 'grande'), forces: at(3, 1, 'forces'), loin: at(3, 2, 'loin'), equi3: at(3, 2, 'equilibre'), vingt: at(3, 3, 'vingt'), dix: at(3, 3, 'dix'),
    droite: at(4, 0, 'droite'), haut: at(4, 0, 'haut'), bout4: at(4, 1, 'bout'), cinq: at(4, 2, 'cinq'), angle: at(4, 3, 'angle'),
    equi: at(5, 0, 'equi'), hor: at(5, 0, 'hor'), ver: at(5, 0, 'ver'), annulent: at(5, 1, 'annulent'), ajoutent: at(5, 2, 'ajoutent'), t5: at(5, 3, 'total'), h5: at(5, 3, 'haut'),
    clou: at(6, 0, 'clou'), ecartent: at(6, 0, 'ecartent'), poids: at(6, 1, 'poids'), tension: at(6, 1, 'tension'), elec: at(6, 1, 'electrique'), ferme: at(6, 2, 'ferme'), tan: at(6, 2, 'tangente'), mesure: at(6, 3, 'mesure'), charge: at(6, 3, 'charge'),
    sens: at('bilan', 0, 'sens'), signes: at('bilan', 1, 'signes'), comp: at('bilan', 1, 'composantes')
  };
  const C = Dc.C, K = Cp.C, lab = Dc.lab, scene = Dc.scn, dbt = (n, i = 0) => SC[n].beats[i].t0, un = (t, a, d = .4) => seg(t, a - d / 2, a + d / 2), pt = q => LG === 'en' ? q.replace(/,/g, '.') : q;
  const FR = _('F⃗~rés~', 'F⃗~net~'), FRs = _('F~rés~', 'F~net~'), somme = (P, Q, k) => [L(P[0], Q[0], k), L(P[1], Q[1], k)];

  return {
    0(t) {                                                                                       // one charge among its neighbours; each one pulls or pushes
      const v = D.v, X = 0, Y = v ? .3 : -.1, R = v ? [[-3.5, 2.8, 1], [.7, 4.2, -1], [4.0, 1.8, 1], [3.4, -2.7, 1], [-.7, -3.7, 1], [-4.0, -1.0, -1]] : [[-5.3, .7, 1], [-1.2, 3.0, -1], [3.6, 2.6, 1], [5.0, -1.2, 1], [1.2, -3.2, 1], [-4.0, -2.3, -1]], r = v ? .5 : .56, k = v ? 1.9 : 2.0;
      let sx = 0, sy = 0; R.forEach(([x, y, q], i) => { const a = seg(t, i ? T.voisine + .2 + i * .22 : .1, (i ? T.voisine + .2 + i * .22 : .1) + .4), dx = X - x, dy = Y - y, d = Math.hypot(dx, dy), f = k * 16 / (d * d) * q, f1 = seg(t, i ? T.temps - .7 + i * .12 : .8, (i ? T.temps - .7 + i * .12 : .8) + .5); sx += f * dx / d; sy += f * dy / d; Dc.vec(X, Y, f * dx / d, f * dy / d, K.FE, { al: L(1, .3, un(t, T.totale)), k: f1, w: .15 }); Cp.charge(x + .06 * Math.sin(t * 1.7 + i * 2), y + .06 * Math.cos(t * 1.5 + i), r, q, a); });
      const e = seg(t, T.totale - .1, T.totale + .6), m = 1; if (e > 0) Dc.vec(X, Y, sx * m, sy * m, C.F, { k: e, w: .24 }); Cp.charge(X, Y, r * 1.12, 1, 1); D.ring(X, Y, r * 1.45, .9, GOLD, .08);
    },

    1(t) {
      const v = D.v, Q = v ? [-.4, .9] : [.6, -.2], A = v ? [-4.3, .9] : [-5.4, -.2], B = v ? [-2.6, -2.6] : [-3.1, -3.3], r = v ? .52 : .6, fa = [v ? 2.3 : 2.9, 0], d = Math.hypot(Q[0] - B[0], Q[1] - B[1]), fb = [(Q[0] - B[0]) / d * (v ? 2.1 : 2.6), (Q[1] - B[1]) / d * (v ? 2.1 : 2.6)];
      const ka = seg(t, T.q - .1, T.q + .5), b = un(t, T.b), kb = seg(t, T.b + .3, T.b + 1.0), m = seg(t, T.bout - .9, T.bout), e = seg(t, T.bout + .2, T.bout + .9), P = somme(Q, [Q[0] + fa[0], Q[1] + fa[1]], m), pal = m > 0 ? L(1, .28, m) : 1;
      Dc.vec(Q[0], Q[1], ...fa, K.FE, { k: ka, w: .18 }); if (m > 0) Dc.vec(Q[0], Q[1], ...fb, K.FE, { al: .28, w: .18 }); Dc.vec(P[0], P[1], ...fb, K.FE, { k: kb, w: .18 }); if (e > 0) Dc.vec(Q[0], Q[1], fa[0] + fb[0], fa[1] + fb[1], C.F, { k: e, w: .24 });
      Dc.mot('F⃗~A~', Q[0] + fa[0] * .62, Q[1] - .58, .56, ka, { c: K.FE }); Dc.mot('F⃗~B~', P[0] + fb[0] * .5 + (m > .5 ? .85 : -.45), P[1] + fb[1] * .5 + (m > .5 ? -.2 : .75), .56, kb, { c: K.FE }); Dc.mot(FR, Q[0] + fa[0] + fb[0] + (v ? -.5 : .2), Q[1] + fa[1] + fb[1] + .62, .6, e, { c: C.F });
      CDD.charge(...A, r, 1, 'A', un(t, dbt(1, 0) + .2)); CDD.charge(...B, r, 1, 'B', b, { dx: -r - .5, dy: 0 }); CDD.charge(...Q, r, 1, 'q', 1, { dx: -r - .1, dy: r + .1 });
      const c = un(t, T.change); if (c > 0 && t < dbt(1, 2)) lab(_('la même force', 'the same force'), Q[0] + (v ? 1.6 : 5.6), v ? Q[1] - 1.45 : -.2, c * (1 - seg(t, dbt(1, 2) - .4, dbt(1, 2))), Dc.P.rose, .5);
      const s = un(t, T.sup); if (s > 0) { const y = v ? -4.4 : 3.0, x = v ? 0 : -4.6; D.carte(x, y, v ? 6.6 : 7.0, 1.4, s); Dc.mot(`${FR} = F⃗~A~ + F⃗~B~`, x, y - .05, .68, s); }
    },

    2(t) {
      const v = D.v, u = v ? 15.4 : 22, X = v ? -4.6 : -6.6, xb = X + .2 * u, xc = X + .5 * u, y = L(v ? 1.6 : .7, v ? 3.6 : 2.35, seg(t, T.pousse, T.pousse + .8)), r = v ? .5 : .6, s = v ? 3.6 : 6.2, k1 = seg(t, T.pousse - .2, T.pousse + .4), k2 = seg(t, T.tire - .2, T.tire + .4), k3 = seg(t, T.total - .3, T.total + .4), g = un(t, T.c), pal = L(1, .25, k3);
      D.ligne([[X - 1, y], [xc + (v ? 2.1 : 4.4), y]], '#c4cbdc', .05, 1);
      Dc.vec(xc, y, .4315 * s, 0, K.FE, { al: pal, k: k1, w: .18 }); Dc.vec(xc, y, -.7991 * s, 0, K.FE, { al: pal, k: k2, w: .18 }); if (k3 > 0) Dc.vec(xc, y, -.3676 * s, 0, C.F, { k: k3, w: .26 });
      CDD.charge(X, y, r, 1, 'A', 1, { dy: r + (v ? .55 : .62) }); CDD.charge(xb, y, r, -1, 'B', 1, { dy: r + (v ? .55 : .62) }); CDD.charge(xc, y, r, 1, 'C', 1, { dy: r + (v ? .55 : .62) }); D.ring(xc, y, r * 1.32, g, GOLD, .09); const z = v ? .46 : .5; Dc.mot(pt('+3,0 µC'), X, y - r - .52, z, 1, { c: '#c9302a' }); Dc.mot(pt('−2,0 µC'), xb, y - r - .52, z, 1, { c: K.moins }); Dc.mot(pt('+4,0 µC'), xc, y - r - .52, z, 1, { c: '#c9302a' });
      const yc = y - r - 1.12; Dc.cote(X, yc, xb, yc, '20 cm', 1, { size: z, cote: -1 }); Dc.cote(xb, yc, xc, yc, '30 cm', 1, { size: z, cote: -1 });
      if (k1 > 0 && k3 < .5) Dc.mot(pt('0,43 N'), xc + (v ? 1.5 : 2.0), y + (v ? .62 : .62), z, k1 * (1 - k3 * 2), { c: K.FE }); if (k2 > 0 && k3 < .5) Dc.mot(pt('0,80 N'), xc - (v ? 1.7 : 2.9), y + (v ? .62 : .62), z, k2 * (1 - k3 * 2), { c: K.FE });
      const la = ['F~A~ = k ', { f: ['|q~A~q~C~|', '(' + pt('0,50') + ' m)^2^'] }, ' = ', { t: pt('0,43 N'), c: K.FE }], lb = ['F~B~ = k ', { f: ['|q~B~q~C~|', '(' + pt('0,30') + ' m)^2^'] }, ' = ', { t: pt('0,80 N'), c: K.FE }], lt = [`${FRs} = ` + pt('+0,43 − 0,80 = '), { t: pt('−0,37 N'), c: C.F }];
      if (v) Cp.feuille(0, -2.35, 10.6, [[la, un(t, T.pousse + .8)], [lb, un(t, T.tire + .8)], [lt, un(t, T.total), .56]], { size: .52, e: .28 });
      else { const a = un(t, T.pousse + .8), b = un(t, T.tire + .8), c = un(t, T.total); D.carte(-4.9, -1.25, 9.0, 2.0, a); Dc.eq(la, -4.9, -1.25, .6, a); D.carte(4.9, -1.25, 9.0, 2.0, b); Dc.eq(lb, 4.9, -1.25, .6, b); D.carte(0, -3.35, 10.4, 1.35, c); Dc.eq(lt, 0, -3.35, .7, c); }
    },

    3(t) {
      const v = D.v, u = v ? .29 : .42, X = -15 * u, Y = 15 * u, y = L(v ? 1.2 : .6, v ? 3.4 : 2.35, seg(t, T.equi3 - 1.5, T.equi3 - .7)), rA = v ? .78 : .95, rB = v ? .49 : .6, r = v ? .38 : .45, s = v ? 12 : 26;
      const q = keys(t, 5, [[dbt(3, 1) + .2, T.forces - .4, -5], [T.forces, T.forces + 1.5, 6.5], [T.forces + 1.5, T.forces + 2.6, 0], [T.loin - .9, T.equi3 - .2, 5]]), k = seg(t, dbt(3, 1) - .3, dbt(3, 1) + .3), x = q * u, f = (n, d) => Math.min(v ? 3.2 : 4.6, s * n / (d * u) ** 2), f1 = f(4, 15 + q), f2 = f(1, 15 - q), ok = Math.abs(f1 - f2) < .06;
      D.ligne([[X, y], [Y, y]], '#c4cbdc', .05, 1); if (k > 0) { Dc.vec(x, y, f1, 0, K.FE, { al: k, w: .18 }); Dc.vec(x, y, -f2, 0, K.FE, { al: k, w: .18 }); }
      Cp.charge(X, y, rA, 1, 1); Cp.charge(Y, y, rB, 1, 1); Dc.mot('4Q', X, y - rA - .45, .6, un(t, T.grande) , { c: '#c9302a' }); Dc.mot('Q', Y, y - rB - .45, .6, un(t, T.grande), { c: '#c9302a' }); if (k > 0) { Cp.charge(x, y, r, 1, k); D.ring(x, y, r * 1.35, k, GOLD, .08); Dc.mot('q', x, y - r - .42, .56, k, { c: '#c9302a' }); }
      const e = un(t, T.equi3) * (t > T.equi3 - 1 ? 1 : 0); lab(_('forces égales', 'equal forces'), x, y + (v ? 1.2 : 1.15), e, Dc.P.vert, .5);
      const yc = y - rA - 1.05, a = un(t, dbt(3, 2) + .4), n = un(t, T.vingt), n2 = un(t, T.dix), xs = 5 * u; Dc.cote(X, yc, xs, yc, n > .5 ? '20 cm' : 'r~1~', Math.max(a * .999, n), { size: .52, cote: -1 }); Dc.cote(xs, yc, Y, yc, n2 > .5 ? '10 cm' : 'r~2~', Math.max(a * .999, n2), { size: .52, cote: -1 });
      const x1 = seg(t, T.equi3 + .2, T.equi3 + .9);
      Cp.feuille(0, v ? -2.4 : -2.45, v ? 9.4 : 10.4, [
        [[{ x: 'k', k: x1 }, ' ', { f: [['4Q ', { x: 'q', k: x1 }], 'r~1~^2^'] }, ' = ', { x: 'k', k: x1 }, ' ', { f: [['Q ', { x: 'q', k: x1 }], 'r~2~^2^'] }], un(t, T.equi3 - .6)],
        [['r~1~ = 2r~2~'], un(t, dbt(3, 3) + .5), v ? .7 : .72]], { size: v ? .66 : .68, e: .26, m: .34 });
    },

    4(t) {
      const v = D.v, u = v ? .098 : .115, P = v ? [-.7, 3.3] : [-5.4, .15], r = v ? .46 : .55, s = v ? 4.9 : 7.2, A = [P[0] - 30 * u, P[1]], B = [P[0], P[1] - 30 * u], fx = .30 * s, fy = .40 * s, k1 = seg(t, T.droite - .2, T.droite + .4), k2 = seg(t, T.haut - .2, T.haut + .4), m = seg(t, T.bout4 - .8, T.bout4 + .1), e = seg(t, T.cinq - .9, T.cinq - .2), g = un(t, T.angle);
      Dc.vec(...P, fx, 0, K.FE, { k: k1, w: .18 }); if (m > 0) Dc.vec(...P, 0, fy, K.FE, { al: .25 * m, w: .18 }); Dc.vec(P[0] + fx * m, P[1], 0, fy, K.FE, { k: k2, w: .18 }); if (e > 0) { Dc.vec(...P, fx, fy, C.F, { k: e, w: .24 }); if (m > .95) Dc.droit(P[0] + fx, P[1], .32, 90, e); }
      Dc.mot(pt('0,30 N'), P[0] + fx + (v ? .75 : .85), P[1] - .42, .5, k1, { c: K.FE }); Dc.mot(pt('0,40 N'), P[0] + fx * m + (m > .5 ? (v ? 1.05 : 1.1) : (v ? -1.05 : -1.15)), P[1] + fy * .55, .5, k2, { c: K.FE });
      if (g > 0) Dc.angle(...P, v ? .95 : 1.1, 0, 53.13, '53°', g, { c: C.F, size: .5 });
      CDD.charge(...A, r, 1, 'A', 1); CDD.charge(...B, r, 1, 'B', 1, v ? { dx: -1.0, dy: 0 } : { dx: -1.1, dy: 0 }); CDD.charge(...P, r, 1, 'C', 1, { dx: v ? .62 : .72, dy: -r - .42 }); D.ring(...P, r * 1.32, 1, GOLD, .08);
      D.ligne([[A[0] + r + .1, P[1]], [P[0] - r * 1.4, P[1]]], '#9aa3ba', .05, 1, { tirets: 1 }); D.ligne([[P[0], B[1] + r + .1], [P[0], P[1] - r * 1.4]], '#9aa3ba', .05, 1, { tirets: 1 }); Dc.mot('30 cm', (A[0] + P[0]) / 2, P[1] + .42, .46, 1, { c: GREY }); Dc.mot('30 cm', P[0] - (v ? .95 : 1.0), (B[1] + P[1]) / 2 - .1, .46, 1, { c: GREY });
      Cp.feuille(v ? 0 : 4.4, v ? -3.15 : 0, v ? 9.8 : 10.4, [
        [[{ x: { t: pt('0,30 N + 0,40 N = 0,70 N'), c: GREY }, k: seg(t, dbt(4, 1) + 1.6, dbt(4, 1) + 2.3) }], un(t, dbt(4, 1) + .5)],
        [['F^2^ = ' + pt('0,30^2^ + 0,40^2^')], un(t, dbt(4, 2) + .8)],
        [['F = ', { t: pt('0,50 N'), c: C.F }], un(t, T.cinq), v ? .66 : .78],
        [['tan θ = ', { f: [pt('0,40'), pt('0,30')] }, ', θ = 53°'], un(t, T.angle - .6)]], { size: v ? .54 : .62, e: v ? .24 : .36 });
    },

    5(t) {
      const v = D.v, P = v ? [0, 2.2] : [-5.4, -.7], c = v ? 2.9 : 3.2, h = c * Math.sqrt(3) / 2, r = v ? .46 : .55, s = v ? 4.6 : 6.1, f = .3996 * s, dx = f * .5, dy = f * Math.sqrt(3) / 2, A = [P[0] - c / 2, P[1] - h], B = [P[0] + c / 2, P[1] - h], k = seg(t, T.equi, T.equi + .6), p = un(t, T.hor - .2), py = un(t, T.ver), an = seg(t, T.annulent - .5, T.annulent), nul = 1 - seg(t, T.annulent + .5, T.annulent + 1.2), aj = seg(t, T.ajoutent - .5, T.ajoutent + .4), e = seg(t, T.t5 - .4, T.t5 + .3);
      D.ligne([A, B, P], '#c4cbdc', .06, 1, { ferme: 1 }); const pal = L(1, .3, Math.max(p * .55, e));
      Dc.vec(...P, dx, dy, K.FE, { al: pal, k, w: .18 }); Dc.vec(...P, -dx, dy, K.FE, { al: pal, k, w: .18 });
      if (p > 0) [1, -1].forEach(g => { D.ligne([[P[0] + g * dx, P[1]], [P[0] + g * dx, P[1] + dy], [P[0], P[1] + dy]], '#9aa3ba', .045, p * (1 - e), { tirets: 1 }); Dc.vec(...P, g * dx, 0, an > .5 ? C.F : TEAL, { al: p * nul, w: .16 }); });
      if (py > 0 && e < 1) { Dc.vec(P[0] + (1 - aj) * .14, P[1], 0, dy, '#b07a00', { al: py * (1 - e), w: .16 }); Dc.vec(P[0] - (1 - aj) * .14, P[1] + aj * dy, 0, dy, '#b07a00', { al: py * (1 - e), w: .16 }); } if (e > 0) Dc.vec(...P, 0, 2 * dy, C.F, { k: Math.max(.5, e), al: e, w: .26 });
      if (k > .5 && p < .5) Dc.angle(...P, v ? 1.25 : 1.45, 0, 60, '60°', (k - .5) * 2 * (1 - p * 2), { size: .46 });
      CDD.charge(...A, r, 1, 'A', 1, { dx: -r - .5, dy: 0 }); CDD.charge(...B, r, 1, 'B', 1, { dx: r + .5, dy: 0 }); CDD.charge(...P, r, 1, 'C', 1, { dx: v ? -.95 : -1.0, dy: -.25 }); D.ring(...P, r * 1.32, 1, GOLD, .08); Dc.mot('30 cm', P[0], A[1] - .02 + .42, .46, 1, { c: GREY });
      Cp.feuille(v ? 0 : 4.4, v ? -3.45 : 0, v ? 10.4 : 10.8, [
        [['F~A~ = F~B~ = ', { t: pt('0,40 N'), c: K.FE }], un(t, T.equi + .6)],
        [[{ t: 'F~x~ = ' + pt('0,40 cos 60° − 0,40 cos 60° = 0'), c: TEAL }], un(t, T.annulent), v ? .48 : .54],
        [[{ t: 'F~y~ = ' + pt('2 × 0,40 × sin 60°'), c: '#b07a00' }], un(t, T.ajoutent + .3)],
        [['F = ', { t: pt('0,69 N'), c: C.F }], un(t, T.t5), v ? .66 : .78]], { size: v ? .52 : .60, e: v ? .22 : .38 });
    },

    6(t) {
      const v = D.v, N = v ? [0, 5.2] : [-5.5, 3.75], l = v ? 4.5 : 5.3, z = v ? 2.0 : 2.4, b3 = dbt(6, 3), th = 25 * seg(t, T.ecartent - .9, T.ecartent + .3) + (t < T.ecartent + 3 ? 1.6 * Math.sin((t - T.ecartent) * 4) * Math.exp(-Math.max(0, t - T.ecartent) * 1.4) * (t > T.ecartent ? 1 : 0) : 0), th_ = Math.max(th, v ? 13.2 : 13.4);
      const s = v ? 1.55 : 2.0, Fg = s, Fe = s * Math.tan(Ph.rad(25)), Ft = s / Math.cos(Ph.rad(25)), a = Ph.rad(25), kg = seg(t, T.poids - .2, T.poids + .4), kt = seg(t, T.tension - .2, T.tension + .4), ke = seg(t, T.elec - .2, T.elec + .4), fo = 1 - .78 * seg(t, b3, b3 + .5);
      D.plaque(N[0], N[1] + .22, v ? 7 : 8, .3, '#8a6a4a', 1, .06); const R = CDD.ballons(N[0], N[1], l, z, th_, 1), [bx, by] = R[1];
      Dc.vec(bx, by - z * .47, 0, -Fg, C.Fg, { k: kg, al: fo, w: .18 }); Dc.vec(bx + z * .47, by, Fe, 0, K.FE, { k: ke, al: fo, w: .18 }); Dc.vec(bx - z * .58 * Math.sin(a), by + z * .58 * Math.cos(a), -Ft * Math.sin(a), Ft * Math.cos(a), '#b07a00', { k: kt, al: fo, w: .18 });
      Dc.mot('F⃗~g~', bx + .55, by - z * .47 - Fg * .6, .54, kg * fo, { c: C.Fg }); Dc.mot('F⃗~E~', bx + z * .47 + Fe * .5, by + .55, .54, ke * fo, { c: K.FE }); Dc.mot('T⃗', bx - z * .58 * Math.sin(a) - Ft * .5 * Math.sin(a) + .5, by + z * .58 * Math.cos(a) + Ft * .5 * Math.cos(a) + .2, .54, kt * fo, { c: '#b07a00' });
      const m = seg(t, dbt(6, 2) + .1, T.ferme), tr = m * (1 - seg(t, b3 - .1, b3 + .3)), G = v ? 2.7 : 4.6, P = v ? [-1.5, -1.1] : [3.0, 2.35], g = L(s, G, m);
      if (tr > 0) {
        const Ge = g * Math.tan(a), Gt = g / Math.cos(a), p1 = somme([bx, by - z * .47], P, m), p2 = somme([bx + z * .47, by], [P[0], P[1] - G], m), p3 = somme([bx - z * .58 * Math.sin(a), by + z * .58 * Math.cos(a)], [P[0] + G * Math.tan(a), P[1] - G], m);
        Dc.vec(...p1, 0, -g, C.Fg, { al: tr, w: .2 }); Dc.vec(...p2, Ge, 0, K.FE, { al: tr, w: .2 }); Dc.vec(...p3, -Gt * Math.sin(a), Gt * Math.cos(a), '#b07a00', { al: tr, w: .2 }); const w = tr * seg(m, .9, 1), k = un(t, T.tan);
        Dc.mot('F~g~', P[0] - .6, P[1] - G / 2, .58, w, { c: C.Fg }); Dc.mot('F~E~', P[0] + G * Math.tan(a) / 2, P[1] - G - .5, .58, w, { c: K.FE }); Dc.mot('T', P[0] + G * Math.tan(a) / 2 + .55, P[1] - G / 2 + .2, .58, w, { c: '#b07a00' }); if (k > 0) { Dc.angle(P[0], P[1], v ? 1.0 : 1.35, 270, 295, 'θ', w * k, { size: .52 }); Dc.droit(P[0], P[1] - G, .3, 0, w * k); const x = v ? 2.7 : 7.6, y = v ? -2.4 : .1; D.carte(x, y, v ? 4.6 : 4.6, 2.2, w * k); Dc.eq(['tan θ = ', { f: [{ t: 'F~E~', c: K.FE }, { t: 'F~g~', c: C.Fg }] }], x, y, .66, w * k); }
      }
      const h = seg(t, b3, b3 + .4); if (h > 0) {
        const k = un(t, T.mesure); D.ligne([[N[0], N[1]], [N[0], N[1] - (v ? 2.3 : 2.7)]], GREY, .05, k, { tirets: 1 }); Dc.angle(N[0], N[1], v ? 1.9 : 2.2, 270, 295, '25°', k, { size: .54, c: INK });
        Cp.feuille(v ? 0 : 4.4, v ? -3.15 : 0, v ? 10.8 : 10.6, [
          [['F~E~ = F~g~ tan θ = ' + pt('0,0245 × tan 25° = 0,011 N')], un(t, T.mesure + .5), v ? .42 : .48],
          [['r = 2 × ' + pt('0,50 × sin 25° = 0,42 m')], un(t, T.mesure + 1.3), v ? .46 : .54],
          [['q = r ', { r: { f: ['F~E~', 'k'] } }, ' = ', { t: pt('0,48 µC'), c: K.moins }], un(t, T.charge), v ? .6 : .7]], { al: h, size: .54, e: v ? .24 : .4 });
        const d = un(t, T.mesure + .3); Dc.mot(pt('2,5 g'), R[0][0] - (v ? 1.75 : 2.0), R[0][1], .5, d, { c: GREY }); Dc.mot('50 cm', (N[0] + R[0][0]) / 2 - (v ? .95 : 1.0), (N[1] + R[0][1]) / 2 + .7, .5, d, { c: GREY });
      }
    },

    bilan(t) {
      const v = D.v, W = v ? 9.6 : 9.4, H = v ? 4.7 : 6.2, P = v ? [[0, 2.75], [0, -2.45]] : [[-5.1, .2], [5.1, .2]], s1 = un(t, T.signes), s2 = un(t, T.comp), g = seg(t, T.sens - 1.2, T.sens), dep = L(.35, 1, g);
      [[P[0], _('sur une ligne', 'along a line')], [P[1], _('dans un plan', 'in a plane')]].forEach(([[x, y], n]) => { D.carte(x, y, W, H, 1); D.big(n, x, y + H / 2 - .55, .52, 1, { c: GREY, w: 650 }); });
      { const [x, y0] = P[0], y = y0 + (v ? .3 : .4); Dc.vec(x + .8, y, 1.7 * dep, 0, K.FE, { w: .18 }); Dc.vec(x + .8, y, -2.9 * dep, 0, K.FE, { w: .18 }); Cp.charge(x + .8, y, .5, 1, 1); Dc.mot('+', x + 1.9, y + .55, .8, s1, { c: K.FE }); Dc.mot('−', x - .8, y + .55, .8, s1, { c: K.FE }); const k = seg(t, T.signes + .3, T.signes + .9); if (k > 0) Dc.vec(x + .8, y - 1.25, -1.2, 0, C.F, { k, w: .24 }); if (k > 0) { D.ligne([[x + .8, y - .55], [x + .8, y - 1.6]], '#c4cbdc', .05, k); Dc.mot(FR, x - 1.1, y - 1.25, .56, k, { c: C.F }); } }
      { const [x, y0] = P[1], y = y0 - (v ? 1.25 : 1.55), X = x - 1.2, dx = 2.6, dy = v ? 1.9 : 2.5; Dc.vec(X, y, dx * dep, dy * dep, K.FE, { al: 1, w: .18 }); if (s2 > 0) { D.ligne([[X + dx, y], [X + dx, y + dy], [X, y + dy]], '#9aa3ba', .05, s2, { tirets: 1 }); Dc.vec(X, y, dx, 0, TEAL, { al: s2, w: .16 }); Dc.vec(X, y, 0, dy, '#b07a00', { al: s2, w: .16 }); Dc.mot('F~x~', X + dx + .55, y + .05, .54, s2, { c: TEAL }); Dc.mot('F~y~', X - .6, y + dy * .6, .54, s2, { c: '#b07a00' }); } Cp.charge(X, y, .5, 1, 1); }
    }
  };
}

const PLANCHES = {
  suspendu: d => Dc.sur(d, () => {
    const N = [0, 4.0], l = 5.4, z = 1.9, a = Ph.rad(30), R = CDD.ballons(...N, l, z, 30, 1), [x, y] = R[1], g = 2.6; D.plaque(0, 4.2, 6, .3, '#8a6a4a', 1, .06); D.ligne([N, [0, .6]], GREY, .05, 1, { tirets: 1 }); Dc.angle(...N, 1.3, 270, 300, '', 1, {});
    D.ligne([[R[0][0], y - 1.1], [R[0][0], -3.95]], GREY, .045, 1, { tirets: 1 }); D.ligne([[x, y - g], [x, -3.95]], GREY, .045, 1, { tirets: 1 }); Dc.cote(R[0][0], -3.75, x, -3.75, '', 1, {});
    Dc.vec(x, y, 0, -g, Dc.C.Fg, { w: .19 }); Dc.vec(x, y, g * Math.tan(a), 0, Cp.C.FE, { w: .19 }); Dc.vec(x, y, -g * Math.tan(a), g, '#b07a00', { w: .19 });
  })
};
