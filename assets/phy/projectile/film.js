/* the drawings that only this lesson needs */
const PJ = {
  g: 9.8,
  /* a flight: place(t) in units, from [x, y], first velocity (vx, vy) in m/s, k = units for one metre; droite(t) = the same without gravity */
  vol(x, y, vx, vy, k) { return { p: t => [x + k * vx * t, y + k * (vy * t - 4.9 * t * t)], d: t => [x + k * vx * t, y + k * vy * t], trace(a, b, c, al = 1, o = {}) { const P = []; for (let i = 0; i <= 60; i++) P.push(this[o.droite ? 'd' : 'p'](L(a, b, i / 60))); D.ligne(P, c, o.w || .08, al, { tirets: o.tirets, k: o.k }); } }; },
  /* the ski hill: the ramp comes from the left and ends flat at (x, y), then the snow goes down at 35 degrees */
  colline(x, y, al = 1) {
    const b = D.bords, t = Math.tan(Ph.rad(35)), l = b.l - 1, H = y + (x - l) * .52, E = [[l, H]]; for (let i = 1; i <= 24; i++) { const q = i / 24, X = L(l, x, q); E.push([X, y + (H - y) * (1 - q) ** 1.7]); } const bas = b.b - 1, X1 = x + (y - bas) / t;
    Dc.ciel('jour', al, { y: b.b + 2 }); Dc.collines(b.b + .7, 3.0, al, { c: '#d3e3ef', c2: '#d3e3ef' }); D.plaque(0, b.b, 60, 1.5, '#eef4fa', al, 0);
    for (let i = 0; i < 7; i++) { const X = b.r - .5 - i * 1.15 - .4 * hasard(i); if (X > x + (y - b.b) / t * .93) Dc.sapin(X, b.b + .55 + .2 * hasard(i + 3), .24 + .10 * hasard(i + 9), { al }); } D.ligne([[l, bas], ...E, [x, y - .10], [x + .10, y - .16], [X1, bas]], '#ffffff', 0, al, { ferme: 1, plein: '#f3f8fd' }); D.ligne(E, '#9db4cc', .10, al); D.ligne([[x, y], [x, y - .10], [x + .10, y - .16], [X1, bas]], '#b9cbe0', .06, al);
    for (let i = 0; i < 4; i++) { const p = E[5 + i * 4]; D.ligne([p, [p[0], p[1] - .9]], '#d9e4f0', .10, al); } return E;
  },
  /* the building with its balcony at (x, y) = the edge of the balcony, sol = the ground */
  immeuble(x, y, sol, z, al = 1) {
    if (al < .01) return; const h = y + 4.4 * z - sol, w = 7.5 * z, X = x - 1.6 * z - w / 2; D.plaque(X, sol + h / 2, w, h, '#c98f6b', al, .04); D.plaque(X, sol + h, w + .3 * z, .35 * z, '#8f5c40', al, .02); for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) { const Y = sol + (1.7 + 3 * i) * z; if (Y + 1 * z > sol + h - .4 * z) continue; D.plaque(X - (1.7 - 3.2 * j) * z, Y, 1.5 * z, 1.5 * z, '#fbf3e6', al, .02); D.plaque(X - (1.7 - 3.2 * j) * z, Y, 1.2 * z, 1.2 * z, '#8fc1e6', al, .02); }
    D.plaque(x - .75 * z, y - .12 * z, 1.9 * z, .24 * z, '#7d5a45', al, .02); D.ligne([[x + .12 * z, y], [x + .12 * z, y + .95 * z], [x - 1.6 * z, y + .95 * z]], '#59607a', .07 * z, al); for (let i = 1; i < 5; i++) D.ligne([[x + .12 * z - i * .36 * z, y], [x + .12 * z - i * .36 * z, y + .95 * z]], '#59607a', .04 * z, al);
  }
};

function creerFilm({ at, SC, _, LG }) {
  const T = {
    tremplin: at(0, 0, 'tremplin'), horiz: at(0, 0, 'horiz'), tombe: at(0, 1, 'tombe'), descend: at(0, 1, 'descend'), atterrir: at(0, 1, 'atterrir'),
    sans: at(1, 0, 'sans'), droite: at(1, 0, 'droite'), sous: at(1, 1, 'sous'), a1: at(1, 1, 'a'), b1: at(1, 1, 'b'), vitesse: at(1, 2, 'vitesse'), angle: at(1, 2, 'angle'), demi: at(1, 2, 'demi'),
    vise: at(2, 0, 'vise'), tir: at(2, 0, 'tir'), detache: at(2, 0, 'detache'), ligne: at(2, 1, 'ligne'), aussi: at(2, 1, 'aussi'), touchent: at(2, 2, 'touchent'), vit2: at(2, 2, 'vitesse'), droit: at(2, 2, 'droit'),
    balcon: at(3, 0, 'balcon'), ang3: at(3, 0, 'angle'), vx: at(3, 1, 'vx'), vy: at(3, 1, 'vy'), seconde: at(3, 1, 'seconde'), haut: at(3, 2, 'haut'), moins: at(3, 2, 'moins'), douze: at(3, 2, 'douze'),
    eq: at(4, 0, 'eq'), resous: at(4, 0, 'resous'), degre: at(4, 1, 'degre'), t1: at(4, 1, 't1'), t2: at(4, 1, 't2'), avant: at(4, 2, 'avant'), garde: at(4, 2, 'garde'), x4: at(4, 2, 'x'),
    franc: at(5, 0, 'franc'), point: at(5, 0, 'point'), remplace: at(5, 1, 'remplace'), courbe: at(5, 1, 'courbe'), ang5: at(5, 2, 'angle'), min: at(5, 2, 'min'),
    saut: at(6, 0, 'saut'), x6: at(6, 0, 'x'), y6: at(6, 0, 'y'), pente: at(6, 1, 'pente'), tan: at(6, 1, 'tan'), t6: at(6, 2, 't'), d6: at(6, 2, 'd'),
    bd: at('bilan', 0, 'droite'), bc: at('bilan', 0, 'chute'), bas: at('bilan', 1, 'bas'), panier: at('bilan', 1, 'panier'), bp: at('bilan', 1, 'pente')
  };
  const C = Dc.C, lab = Dc.lab, vu = Dc.vu, dbt = (n, i = 0) => SC[n].beats[i].t0, un = (t, a, d = .4) => seg(t, a - d / 2, a + d / 2), pol = Ph.pol, nb = Dc.nb, u_ = '\u00a0m/s', al40 = Ph.rad(40);
  const VX = 15 * Math.cos(al40), VY = 15 * Math.sin(al40), TV = 2.832;
  /* the ski jump, shared by the steps 0 and 6 */
  const ski = v => { const k = v ? .090 : .098, x = v ? -4.0 : -5.6, y = v ? 2.9 : 2.75; return { k, x, y, F: PJ.vol(x, y, 25, 0, k), T: 3.572 }; };
  const skieur = (S, q, z) => { const p = S.F.p(q), a = -Math.atan(9.8 * q / 25) * 180 / Math.PI; Dy.skieur(p[0], p[1], z, Math.max(-24, a * .45), { vol: 1 }); return p; };

  return {
    0(t) {
      const v = D.v, S = ski(v), E = PJ.colline(S.x, S.y), z = v ? .74 : .86, go = T.horiz + .3, q = t < go ? 0 : Math.min(2.45, L(0, .5, seg(t, go, go + 1.2)) + L(0, 1.95, seg(t, T.tombe - .4, T.atterrir - .2)));
      if (t < go) { const i = cl((t - SC[0].t0) / (go - SC[0].t0)), n = Math.min(23.99, 9 + 15 * i * i), a = Math.floor(n), p = mix(E[a], E[a + 1], n - a), r = Math.atan2(E[a + 1][1] - E[a][1], E[a + 1][0] - E[a][0]) * 180 / Math.PI; Dy.skieur(p[0], p[1] + .04, z, r, { vol: 0 }); } else { S.F.trace(0, q, C.v, .9, { tirets: 1 }); skieur(S, q, z); }
      const h = un(t, T.horiz + .2); Dc.vec(S.x, S.y, v ? 2.4 : 2.7, 0, C.v, { al: h, k: h, w: .17 }); lab('25 m/s', S.x + (v ? 2.6 : 3.0), S.y + .62, h, '#d9e2ff', .56);
      const d = un(t, T.descend), c = Math.cos(Ph.rad(35)), s = Math.sin(Ph.rad(35)), P = m => [S.x + S.k * m * c, S.y - S.k * m * s]; if (d > 0) { const A = P(28); D.ligne([A, [A[0] + 2.0, A[1]]], '#59607a', .05, d, { tirets: 1 }); Dc.angle(...A, 1.25, -35, 0, '35°', d, { size: .52 }); }
      const f = un(t, T.atterrir); for (const m of [52, 80, 109]) { const A = P(m); D.big('?', A[0] + .1, A[1] + .55, .85, f * (.75 + .25 * Math.sin(t * 5 + m)), { c: '#c2261c', w: 800, note: false }); }
    },

    1(t) {
      const v = D.v, b2 = dbt(1, 2), g = seg(t, b2 - .4, b2 + .4), k = v ? .215 : .235, x = v ? -4.9 : L(-6.6, -9.6, g), y = v ? -3.1 : -3.35, F = PJ.vol(x, y, 20 * Math.cos(Ph.rad(50)), 20 * Math.sin(Ph.rad(50)), k); Dc.ciel('jour', 1, { y: y + 1 }); Dc.collines(y - .25, 1.4, 1); Dc.sol(y - .25, 'herbe', 1);
      const a = seg(t, T.sans - .2, T.droite + .4), ti = 2.15; F.trace(0, ti, '#59607a', 1, { droite: 1, tirets: 1, k: a, w: .07 }); const n = 1 - g;
      const lance = (F, q, c, al = 1) => { F.trace(0, q, c, al, { w: .10 }); }, q = 2 * seg(t, T.sous - .2, T.b1 + .2), fan = 1.6 * seg(t, T.sans, T.droite + .6) * (1 - seg(t, T.sous - .6, T.sous - .2));
      if (t < T.sous - .2) D.groupe(1 - seg(t, T.sous - .7, T.sous - .3), () => Dc.balle('soccer', ...F.d(fan * 1.25), .30, -fan * 3, .75)); if (q > 0) lance(F, q, C.v);
      const barre = (F, tt, s, w, cote = 1, al = 1) => { if (w < .01) return; const A = F.d(tt), B = F.p(tt); D.ball_(A, .09, '#59607a', w); Dc.vec(...A, 0, (B[1] - A[1]), C.a, { al: w * al, k: w, w: .16 }); if (s) lab(s, A[0] - (v ? 1.05 : 1.15), A[1] + .22, w * al, '#ffdfc4', .52); D.ball_(B, .13, C.v, w); };
      barre(F, 1, n > .5 ? '4,9 m'.replace(',', LG === 'en' ? '.' : ',') : '', un(t, T.a1), 1); barre(F, 2, n > .5 ? '19,6 m'.replace(',', LG === 'en' ? '.' : ',') : '', un(t, T.b1) * n, 1); if (q > 0 && n > 0) Dc.balle('soccer', ...F.p(q), .30, -q * 4, 1);
      if (n > 0) { lab(_('1 s', '1 s'), F.p(1)[0], y - .75, un(t, T.a1) * n, '#ffffff', .48); lab('2 s', F.p(2)[0], y - .75, un(t, T.b1) * n, '#ffffff', .48); }
      /* two other throws: the same falls */
      const A = [[PJ.vol(x, y, 28 * Math.cos(Ph.rad(50)), 28 * Math.sin(Ph.rad(50)), k), T.vitesse], [PJ.vol(x, y, 20 * Math.cos(Ph.rad(25)), 20 * Math.sin(Ph.rad(25)), k), T.angle]]; A.forEach(([G, m]) => { const w = un(t, m, .6); if (w > 0) { G.trace(0, v ? 1.35 : 1.45, '#59607a', w, { droite: 1, tirets: 1, k: w, w: .07 }); lance(G, 2 * w * (v ? .55 : .62), C.v, w); barre(G, 1, '', un(t, m + .5)); } });
      if (g > 0) lab('20 m/s, 50°', F.d(1)[0] - (v ? 1.7 : 1.9), F.d(1)[1] + .35, g, '#ffffff', .46); lab('28 m/s', A[0][0].d(1)[0] + (v ? .3 : .2), A[0][0].d(1)[1] + .62, un(t, T.vitesse + .2), '#ffffff', .46); lab('25°', A[1][0].d(1)[0] + (v ? .95 : 1.0), A[1][0].d(1)[1] + .30, un(t, T.angle + .2), '#ffffff', .46);
      const e = un(t, T.demi), X = v ? 1.6 : 6.4, Y = v ? 4.3 : .6; D.carte(X, Y, v ? 7.4 : 8.6, v ? 2.4 : 3.6, e); Dc.eq([_('chute', 'fall'), ' = ', { t: '½gt²', c: C.a, w: 800 }], X, Y + (v ? .42 : .7), v ? .62 : .72, e); Dc.eq(['½ × ', _('9,8', '9.8'), ' × 1² = ', { t: _('4,9 m', '4.9 m'), c: C.a, w: 800 }], X, Y - (v ? .55 : .75), v ? .50 : .56, e);
    },

    2(t) {
      const v = D.v, k = v ? .82 : .92, sol = v ? -3.4 : -3.55, M = v ? [-4.0, -2.1] : [-5.2, -2.45], A = [M[0] + 9 * k, M[1] + 6 * k], an = Math.atan2(6, 9) * 180 / Math.PI, l = v ? 1.2 : 1.45; Dc.ciel('jour', 1, { y: sol + 1 }); Dc.collines(sol, 1.6, 1); Dc.sol(sol, 'herbe', 1);
      const u = [Math.cos(Ph.rad(an)), Math.sin(Ph.rad(an))], O = Ph.pol(...M, -l, an), F = V => PJ.vol(...M, V * u[0], V * u[1], k), F1 = F(12), r1 = .9014, F2 = F(16), r2 = .676, w = un(t, T.vise, .6); Dy.branche(A[0], A[1] + .34, v ? 3 : 4.4);
      D.ligne([M, A], '#59607a', .06, w, { tirets: 1, k: w }); const s = .10 * seg(t, T.tir, T.tir + .3) + .50 * seg(t, T.ligne - .7, T.ligne + 1.0) + (r1 - .60) * seg(t, T.touchent - .6, T.touchent), re = t < T.vit2 - .3, q2 = r2 * seg(t, T.vit2, T.vit2 + 1.4);
      const chute = q => A[1] - k * 4.9 * q * q, strobe = (F, q, c, al = 1) => { F.trace(0, q, c, al, { w: .09 }); };
      if (t > T.tir) strobe(F1, s, C.v, re ? 1 : .55); if (!re) strobe(F2, q2, '#0a7d8c');
      for (const [q, m] of [[.35, T.ligne + .1], [.60, T.ligne + .8]]) { const f = un(t, m) * (1 - .55 * un(t, T.vit2 - .2)), a = un(t, T.aussi + (q > .5 ? .5 : 0)) * (1 - .55 * un(t, T.vit2 - .2)), D1 = F1.d(q), P1 = F1.p(q); Dc.vec(...D1, 0, P1[1] - D1[1], C.a, { al: f, k: f, w: .15 }); D.ball_(P1, .10, C.v, f); const x = A[0] + (q > .5 ? .85 : .55); Dc.vec(x, A[1], 0, chute(q) - A[1], C.a, { al: a, k: a, w: .15 }); }
      lab(_('même chute', 'same fall'), A[0] + (v ? -.55 : 2.9), v ? A[1] - 4.35 : A[1] - 1.0, un(t, T.aussi + .8) * (1 - un(t, T.touchent - .6)), '#ffdfc4', .54);
      const q = re ? s : q2, ap = [A[0], chute(q)], h = re ? un(t, T.touchent, .2) : seg(t, T.vit2 + 1.35, T.vit2 + 1.5); Dy.pomme(...ap, .34); const G = re ? F1 : F2; if (t > T.tir) D.ball(re ? C.v : '#0a7d8c', ...G.p(q), .19); const c0 = re ? T.touchent - .05 : T.vit2 + 1.4; Dc.choc(ap[0] - .2, ap[1], (t - c0) / 1.1, .8);
      Dy.lanceur(...O, l, an, 1, sol); lab('12 m/s', M[0] + (v ? 2.6 : 2.6), M[1] + (v ? .15 : .2), un(t, T.tir + .3) * (re ? 1 : .8), '#d9e2ff', .50); lab('16 m/s', M[0] + (v ? 1.4 : 1.6), M[1] + (v ? 2.6 : 2.85), un(t, T.vit2), '#d3f1f3', .50);
      const d = un(t, T.droit); D.ring(A[0], A[1], .62 + .06 * Math.sin(t * 5), d, '#e86400', .09);
    },

    3(t) {
      const v = D.v, G = scene(v, 1), { F, k, x, y, sol } = G, q = 2 * seg(t, T.seconde - 1.4, T.seconde + 1.6); Dc.ciel('jour', 1, { y: sol + 1 }); Dc.collines(sol, 1.5, 1); Dc.sol(sol, 'herbe', 1); PJ.immeuble(x, y, sol, k * 1.25);
      const a = un(t, T.ang3), h = un(t, T.balcon + .3); Dc.perso(x - .55 * k * 1.25, y, k * 1.25, { qui: 4, pose: 'lance', p: .55 + .35 * seg(t, T.ang3 - .2, T.ang3 + .4), ombre: 0 }); Dc.cote(x + (v ? .5 : .55), sol, x + (v ? .5 : .55), y, '12 m', h, { cote: -1, size: .5 });
      const B = F.p(0), l = v ? 1.9 : 2.3, dc = 1 - un(t, T.vx - .4); Dc.vec(...B, ...pol(0, 0, l, 40), C.v, { al: a * L(.35, 1, dc), k: a, w: .18 }); lab('15 m/s', B[0] + l * .5 - .2, B[1] + l * .75 + .55, a * dc, '#d9e2ff', .52); D.ligne([B, [B[0] + l, B[1]]], '#59607a', .05, a * dc, { tirets: 1 }); Dc.angle(...B, 1.15, 0, 40, '40°', a * dc, { size: .46 });
      const p1 = un(t, T.vx), p2 = un(t, T.vy), kv = v ? .115 : .135; if (q > 0) F.trace(0, q, C.v, .55, { tirets: 1, w: .06 }); const nP = Math.floor(q / .5 + .001); for (let i = 0; i <= nP; i++) { const tt = i * .5, P = F.p(tt); if (i) { D.ball(C.v, ...P, .15); } Dc.vec(...P, VX * kv, 0, C.v, { al: p1, k: i ? 1 : p1, w: .13 }); const vy = VY - 9.8 * tt; if (Math.abs(vy) > .4) Dc.vec(...P, 0, vy * kv, '#0a7d8c', { al: p2, k: i ? 1 : p2, w: .13 }); }
      if (q > 0) Dc.balle('tennis', ...F.p(q), .20, 0, 1); else D.ball('#cfe23a', ...B, .17);
      const X = v ? 0 : 7.6, Y = v ? -3.75 : .9, W = v ? 10.8 : 8.0, H = v ? 3.6 : 5.2, c = un(t, T.vx - .3, .5), ha = un(t, T.haut), mo = un(t, T.moins), dz = un(t, T.douze); if (c > 0) {
        D.carte(X, Y, W, H, c); const xa = X - W / 4, xb = X + W / 4, d = v ? .82 : 1.05, y0 = Y + H / 2 - (v ? .55 : .75), z = v ? .50 : .53; D.ligne([[X, Y - H / 2 + .3], [X, Y + H / 2 - .3]], '#cfd5e2', .05, c); D.big('x', xa, y0, z * 1.1, c, { w: 750, c: '#59607a', note: false }); D.big('y', xb, y0, z * 1.1, c, { w: 750, c: '#59607a', note: false });
        Dc.eq([{ t: _('11,5 m/s', '11.5 m/s'), c: C.v, w: 750 }], xa, y0 - d, z, p1); Dc.eq(['a = 0'], xa, y0 - 2 * d, z, mo); Dc.eq([{ t: _('+9,6 m/s', '+9.6 m/s'), c: '#0a7d8c', w: 750 }], xb, y0 - d, z, p2); Dc.eq(['a = ', { t: _('−9,8 m/s²', '−9.8 m/s²'), c: C.a, w: 750 }], xb, y0 - 2 * d, z, mo); Dc.eq([_('sol : y = −12 m', 'ground: y = −12 m')], xb, y0 - 3 * d, z * .95, dz);
      }
      if (ha > 0) { const xx = v ? 4.7 : -11.2, yy = v ? 2.6 : .2; D.arrow(xx, yy, xx, yy + 1.5, ha, '#59607a', .10); D.big('+', xx + .35, yy + 1.35, .6, ha, { c: '#59607a', w: 800, note: false }); } D.ligne([[x, sol + .03], [D.bords.r, sol + .03]], '#d8322a', .08, dz * .85);
    },

    4(t) {
      const v = D.v, G = scene(v, 1), { F, k, x, y, sol } = G, pas = un(t, T.avant, .8); Dc.ciel('jour', 1, { y: sol + 1 }); Dc.collines(sol, 1.5, 1); Dc.sol(sol, 'herbe', 1); D.groupe(1 - .72 * pas, () => { PJ.immeuble(x, y, sol, k * 1.25); Dc.perso(x - .55 * k * 1.25, y, k * 1.25, { qui: 4, pose: 'lance', p: .9, ombre: 0 }); });
      const e = un(t, T.eq, .6), r = un(t, T.t1), n = un(t, T.t2), W = v ? 10.8 : 8.0, H = v ? 3.6 : 4.4, X = v ? 0 : 7.6, Y = v ? -3.75 : 1.3, z = v ? .52 : .56; F.trace(0, TV, C.v, 1, { w: .10, k: Math.max(.35, e) }); const q = TV * L(.35, 1, e); Dc.balle('tennis', ...F.p(q), .20, 0, 1); D.ligne([[D.bords.l, sol + .03], [D.bords.r, sol + .03]], '#d8322a', .07, un(t, T.eq + .3) * .85); lab('y = −12', F.p(TV)[0] - (v ? .8 : 1.6), sol - .55, un(t, T.eq + .3), '#ffdcd9', .5);
      F.trace(-.8646, 0, '#d8322a', pas, { tirets: 1, w: .08 }); D.ball('#d8322a', ...F.p(-.8646), .17, pas); lab(_('−0,86 s', '−0.86 s'), F.p(-.8646)[0] + (v ? .25 : 0), sol - (v ? .55 : .55), pas, '#ffdcd9', .5); D.croix(F.p(-.8646)[0], sol + .75, .36, un(t, T.garde));
      const c = un(t, T.resous - .2, .5); if (c > 0) { D.carte(X, Y, W, H, c); const d = v ? .92 : 1.05, y0 = Y + H / 2 - (v ? .72 : .85); Dc.eq([_('−12 = 9,64t − 4,9t²', '−12 = 9.64t − 4.9t²')], X, y0, z, c); Dc.eq([_('4,9t² − 9,64t − 12 = 0', '4.9t² − 9.64t − 12 = 0')], X, y0 - d, z, un(t, T.degre - .2)); const g = un(t, T.garde); Dc.eq(['t = ', { t: _('2,83 s', '2.83 s'), c: C.d, w: 800 }], X - W * .25, y0 - 2 * d - .05, z * 1.05, r); Dc.eq([{ x: _('−0,86 s', '−0.86 s'), k: g, c: '#d8322a' }], X + W * .25, y0 - 2 * d - .05, z * 1.05, n * (1 - .45 * g)); }
      const m = un(t, T.x4); Dc.cote(x, sol + (v ? .5 : .55), F.p(TV)[0], sol + (v ? .5 : .55), '', m, { c: C.d }); lab('33 m', (x + F.p(TV)[0]) / 2 + (v ? .6 : 1.0), sol + (v ? 1.05 : 1.15), m, '#c4ecd2', .56);
    },

    5(t) {
      const v = D.v, g = v ? 1 : seg(t, T.remplace - .9, T.remplace - .1), k = v ? 1.42 : 1.40, sol = v ? -1.6 : -3.75, X0 = v ? -3.1 : L(-3.2, -9.0, g), H0 = [X0, sol + 2.1 * k], F = a => { const c = Math.cos(Ph.rad(a)), s = Math.sin(Ph.rad(a)), V = Math.sqrt(9.8 * 4.1 ** 2 / (2 * c * c * (4.1 * s / c - .95))); return { V, T: 4.1 / (V * c), F: PJ.vol(...H0, V * c, V * s, k) }; }, B = [H0[0] + 4.1 * k, H0[1] + .95 * k];
      D.plaque(0, 0, 40, 30, '#f6ead6', 1, 0); D.plaque(0, sol + (v ? 4.6 : 4.4), 40, .12, '#e6d3b3', 1, 0); Dc.sol(sol, 'bois', 1); const f = F(52), lance = seg(t, T.franc - .5, T.franc + .2); Dy.panier(...B, k, sol); Dc.perso(H0[0] - .33 * k, sol, k, { qui: 1, pose: { t: 2, te: -8, j1: [4, -2], j2: [-6, -10] }, mains: [[.26, L(1.55, 2.02, lance)], [.22, L(1.5, 1.98, lance)]] });
      const q = f.T * seg(t, T.franc + .1, T.point + .4), p = un(t, T.point); f.F.trace(0, Math.max(.001, q), C.v, 1, { w: .09 }); const an = un(t, T.ang5 - .1); for (const a of [38, 66, 74]) { const G = F(a), w = un(t, T.ang5 + (a - 38) * .012); G.F.trace(0, G.T, '#8a93a8', w * .9, { tirets: 1, k: w, w: .06 }); } const tb = t < T.ang5 ? q : f.T * seg(t, T.min - .2, T.min + .9); Dc.balle('basket', ...f.F.p(tb), .24, -tb * 3, 1);
      const cc = p * (1 - an); Dc.cote(H0[0], sol + .45, B[0], sol + .45, _('4,1 m', '4.1 m'), cc, { size: .52, cote: 1 }); D.ligne([H0, [B[0] + .1, H0[1]]], '#59607a', .045, cc, { tirets: 1 }); Dc.cote(B[0] - .55, H0[1], B[0] - .55, B[1], _('0,95 m', '0.95 m'), cc, { size: .50, cote: 1 }); D.ring(...B, .36, p * (1 - an), '#d8322a', .08);
      const c = un(t, T.remplace - .1, .5), X = v ? 0 : 5.75, W = v ? 10.8 : 11.6; if (c > 0 && an < 1) D.groupe(1 - an, () => { const Y = v ? -3.95 : .4, H = v ? 3.4 : 4.6; D.carte(X, Y, W, H, c); const e = un(t, T.courbe, .5); Dc.eq([_('x = v cos θ · t', 'x = v cos θ · t'), '  →  ', { f: ['t = x', 'v cos θ'] }].slice(0, 0).concat(['t = ', { f: ['x', 'v cos θ'] }]), X, Y + H * .24, v ? .52 : .60, c); Dc.eq(['y = ', { t: 'x tan θ', c: '#59607a', w: 750 }, ' − ', { t: '', f: ['gx²', '2v² cos² θ'], c: C.a }], X, Y - H * .20, v ? .56 : .66, e); });
      if (an > 0) { const Y = v ? -3.95 : .25, H = v ? 3.5 : 7.4; D.carte(X, Y, W, H, an); const G = Dc.graphe({ x: X + (v ? .45 : .4), y: Y - (v ? .05 : .15), w: W - (v ? 2.9 : 3.2), h: H - (v ? 1.55 : 2.3), xmin: 30, xmax: 80, ymin: 6, ymax: 10, xs: [30, 40, 50, 60, 70, 80], ys: [6, 7, 8, 9, 10], xt: 'θ (°)', yt: 'v (m/s)', size: v ? .36 : .42 }); G.axes(an); const w = seg(t, T.ang5, T.ang5 + 1.3); G.trace(a => F(a).V, C.v, L(30, 80, w), an, { w: .10 }); const m = un(t, T.min); G.viser(52, 7.11, m); G.point(52, 7.11, C.d, m, .17); lab(_('52° : 7,1 m/s', '52°: 7.1 m/s'), G.X(v ? 57 : 55), G.Y(v ? 8.7 : 8.4), m, '#c4ecd2', .52); }
    },

    6(t) {
      const v = D.v, S = ski(v), z = v ? .74 : .86; PJ.colline(S.x, S.y); const fl = S.T * seg(t, T.saut - .3, T.y6 + .3), P = S.F.p(S.T), c = un(t, T.x6), h = un(t, T.y6), a = un(t, T.pente), n = un(t, T.tan), r = un(t, T.t6), d = un(t, T.d6);
      S.F.trace(0, fl, C.v, .95, { w: .09 }); if (fl < S.T - .02) skieur(S, fl, z); else Dy.skieur(P[0], P[1] + .03, z, -35, { vol: 2 });
      Dc.vec(S.x, S.y, P[0] - S.x, 0, C.v, { al: c, k: c, w: .16 }); lab('25t', S.x + (P[0] - S.x) * (v ? .42 : .45), S.y + .55, c, '#d9e2ff', .58); Dc.vec(P[0], S.y, 0, P[1] - S.y, C.a, { al: h, k: h, w: .16 }); lab('½gt²', P[0] + (v ? .75 : .95), S.y + (P[1] - S.y) * (v ? .38 : .42), h, '#ffdfc4', .58);
      D.ligne([[S.x, S.y], P], C.F, .11, a, { k: a }); Dc.angle(S.x, S.y, v ? 1.7 : 1.9, -35, 0, '35°', a, { size: .54 });
      const X = v ? 0 : 8.45, Y = v ? -4.35 : .6, W = v ? 10.8 : 6.5, H = v ? 2.7 : 5.6; if (n > 0) { D.carte(X, Y, W, H, n); if (v) { Dc.eq(['tan 35° = ', { f: ['½gt²', '25t'] }], X - 2.6, Y + .1, .50, n); Dc.eq(['t = ', { t: _('3,6 s', '3.6 s'), c: C.a, w: 800 }], X + 2.8, Y + .62, .56, r); Dc.eq(['L = ', { t: '109 m', c: C.d, w: 800 }], X + 2.8, Y - .50, .56, d); } else { Dc.eq(['tan 35° = ', { f: ['½gt²', '25t'] }], X, Y + 1.55, .56, n); Dc.eq(['t = ', { t: _('3,6 s', '3.6 s'), c: C.a, w: 800 }], X, Y - .2, .60, r); Dc.eq([{ f: ['25 × 3,6'.replace(',', LG === 'en' ? '.' : ','), 'cos 35°'] }, ' = ', { t: '109 m', c: C.d, w: 800 }], X, Y - 1.65, .52, d); } }
      if (d > 0) { const o = [Math.sin(Ph.rad(35)) * -.55, -Math.cos(Ph.rad(35)) * .55]; Dc.cote(S.x + o[0], S.y + o[1], P[0] + o[0], P[1] + o[1], '', d, { c: C.d }); lab('109 m', (S.x + P[0]) / 2 + o[0] * 2.4, (S.y + P[1]) / 2 + o[1] * 2.4, d, '#c4ecd2', .58); }
    },

    bilan(t) {
      const v = D.v, b1 = dbt('bilan', 1), g = seg(t, b1 - .5, b1 + .2); if (g < 1) D.groupe(1 - g, () => {
        const k = v ? .23 : .27, x = v ? -3.6 : -5.0, y = v ? -3.4 : -3.2, F = PJ.vol(x, y, 20 * Math.cos(Ph.rad(50)), 20 * Math.sin(Ph.rad(50)), k), a = un(t, T.bd, .8), c = un(t, T.bc, .8); Dc.ciel('jour', 1, { y: y + 1 }); Dc.collines(y - .2, 1.4, 1); Dc.sol(y - .2, 'herbe', 1); F.trace(0, 1.9, '#59607a', a, { droite: 1, tirets: 1, k: a, w: .08 }); F.trace(0, 1.9 * Math.max(.01, c), C.v, c, { w: .10 }); for (let i = 1; i < 5; i++) { const q = i * .45, A = F.d(q), B = F.p(q), w = un(t, T.bc + i * .15); Dc.vec(...A, 0, B[1] - A[1], C.a, { al: w, k: w, w: .13 }); } Dc.balle('soccer', ...F.p(1.9 * c), .28, -c * 6);
        lab(_('la droite : le lancer', 'the line: the throw'), v ? -1.6 : -4.2, v ? 4.4 : 2.7, a, '#ffffff', .56); lab(_('la chute : ½gt²', 'the fall: ½gt²'), v ? 2.3 : 6.0, v ? -1.8 : .8, c, '#ffdfc4', .56);
      });
      if (g > 0) { const P = v ? [[0, 3.75], [0, 0], [0, -3.75]] : [[-7.8, .3], [0, .3], [7.8, .3]], w = v ? 10.6 : 7.4, h = v ? 3.5 : 6.6, M = [T.bas, T.panier, T.bp], N = [_('plus bas : y = −12', 'lower down: y = −12'), _('un panier : x = 4,1, y = 0,95', 'a hoop: x = 4.1, y = 0.95'), _('une pente : y = −x tan 35°', 'a slope: y = −x tan 35°')];
        P.forEach(([X, Y], i) => { const a = Math.min(g, i ? un(t, M[i], .5) : g); if (a < .01) return; const X1 = v ? X - 2.4 : X, Y1 = v ? Y : Y + .5, w1 = v ? 5.4 : w - .4, h1 = v ? h - .3 : h - 1.4; D.carte(X, Y, w, h, a); Dc.vue(X1, Y1, w1, h1, a, () => {
            if (i === 0) { const k = v ? .105 : .148, s = -h1 / 2 + .4, x = -w1 / 2 + (v ? 1.2 : 1.6); Dc.ciel('jour', 1, { y: s }); Dc.sol(s, 'herbe', 1); PJ.immeuble(x, s + 12 * k, s, k * 1.2); const F = PJ.vol(x, s + 12 * k + 1.5 * k, VX, VY, k); F.trace(0, 2.95, C.v, 1, { w: .08 }); D.ball('#cfe23a', ...F.p(2.93), .13); D.ligne([[-9, s], [9, s]], '#d8322a', .07, .9); }
            if (i === 1) { const k = v ? .72 : .98, s = -h1 / 2 + .4, x = v ? -1.9 : -2.5; D.plaque(0, 0, 20, 20, '#f6ead6', 1, 0); Dc.sol(s, 'bois', 1); const y = s + 2.1 * k, F = PJ.vol(x, y, 7.111 * Math.cos(Ph.rad(52)), 7.111 * Math.sin(Ph.rad(52)), k); Dy.panier(x + 4.1 * k, y + .95 * k, k, s); Dc.perso(x - .33 * k, s, k, { qui: 1, mains: [[.26, 2.02], [.22, 1.98]], pose: { t: 2, te: -8 } }); F.trace(0, .93, C.v, 1, { w: .08 }); Dc.balle('basket', ...F.p(.9), .17); D.ring(x + 4.1 * k, y + .95 * k, .3, 1, '#d8322a', .06); }
            if (i === 2) { const k = v ? .042 : .062, x = v ? -1.9 : -2.7, y = v ? .95 : 1.6, F = PJ.vol(x, y, 25, 0, k); Dc.ciel('jour', 1, { y: -h1 / 2 }); D.ligne([[-9, -9], [-9, y + .4], [x, y], [x + 12, y - 12 * Math.tan(Ph.rad(35))]], '#fff', 0, 1, { ferme: 1, plein: '#f3f8fd' }); D.ligne([[x, y], [x + 12, y - 12 * Math.tan(Ph.rad(35))]], '#d8322a', .07, .9); F.trace(0, 3.572, C.v, 1, { w: .08 }); Dy.skieur(...F.p(2.3), .34, -12, { vol: 1 }); }
          }); D.big(v ? N[i].replace(/ ?: /, '|').replace(', ', '|') : N[i], v ? X + 2.85 : X, v ? Y : Y - h / 2 + .62, v ? .48 : .50, a, { w: 700 }); });
      }
    }
  };
  /* the balcony at 12 m: the same places in the steps 3 and 4 */
  function scene(v) { const k = v ? .232 : .305, x = v ? -2.6 : -6.4, sol = v ? -.9 : -3.3, y = sol + 12 * k; return { k, x, y, sol, F: PJ.vol(x, y, VX, VY, k) }; }
}
