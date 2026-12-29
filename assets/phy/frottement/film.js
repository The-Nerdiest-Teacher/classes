/* the crate of the lesson: 50 kg on wood, F_N = 490 N, limit 245 N, sliding 147 N */
const FR = {
  /* a room with a wooden floor in a window of W x H; y = the floor, dx = metres travelled, z = units for one metre */
  piece(W, H, y, dx = 0, z = 2) {
    D.plaque(0, 0, W, H, '#f4ecdc', 1, 0); const p = 3.1 * z, h = 1.25 * z, Y = y + 1.75 * z; for (let i = -5; i < 6; i++) { const x = mod(i * p + .8 * z - dx * z * .55 + 5.5 * p, 11 * p) - 5.5 * p; D.plaque(x, Y, 1.35 * z, h + .2 * z, '#e0d0b3', 1, .1); D.plaque(x, Y, 1.17 * z, h, '#cfe6f7', 1, .06); D.ligne([[x, Y - h / 2], [x, Y + h / 2]], '#e0d0b3', .06 * z, 1); }
    D.plaque(0, y + .07 * z, W, .14 * z, '#d9c7a5', 1, 0); Dc.sol(y, 'bois', 1, { dx, z });
  },
  /* the crate (1.1 m x .85 m) and the person who pushes it. o.a = angle of the push below the horizontal, o.p = step of the walk, o.gens = opacity of the person. Gives the corner where the hands push */
  pousse(x, y, z, o = {}) {
    const a = o.a || 0, w = 1.1 * z, h = .85 * z, g = o.gens ?? 1, haut = seg(a, 35, 65), H = L(.68, .92, haut), X = L(-.55, .02, haut); if (g > .01) Dc.perso(x - w / 2 - L(.62, .42, haut) * z, y, z, { qui: 5, al: g, pose: a > 50 ? { t: 32, te: -4, b1: [58, 64], b2: [54, 60], j1: [16, 4], j2: [-18, -26] } : 'pousse', p: o.p || 0, mains: [[L(.60, .50, haut), H], [L(.60, .50, haut), H - .04]] });
    Dc.caisse(x, y, w, h, { txt: o.txt === 0 ? '' : '50 kg', size: .24 * z }); return { e: [x - w / 2 + .06 * z, y + (a > 5 ? h - .02 * z : h * .62)], c: [x, y + h / 2], g: x - w / 2, d: x + w / 2, h: y + h };
  },
  /* friction against push */
  graphe(x, y, w, h, o = {}) { return Dc.graphe({ x, y, w, h, xmin: 0, xmax: 340, ymin: 0, ymax: 290, xs: [0, 100, 200, 300], ys: [147, 245], xt: Dc.tr('poussée (N)', 'push (N)'), yt: Dc.tr('frottement (N)', 'friction (N)'), ...o }); },
  /* forward push and limit of friction against the force F, for a push at a degrees */
  droites(x, y, w, h, o = {}) { return Dc.graphe({ x, y, w, h, xmin: 0, xmax: 1000, ymin: 0, ymax: 780, xs: [0, 400, 800], ys: [245, 500, 750], xt: 'F (N)', yt: Dc.tr('forces (N)', 'forces (N)'), ...o }); },
  /* stick and slip: q = time in periods; gives the place of the block (in jumps) and the friction (part of F_N) */
  saccade(q) { const n = Math.floor(q), f = q - n, k = .84; return f < k ? { x: n, f: L(.1, .5, f / k), glisse: 0 } : { x: n + seg(f, k, 1), f: .3, glisse: 1 }; }
};

function creerFilm({ at, SC, _, LG }) {
  const T = {
    plancher: at(0, 0, 'plancher'), biais: at(0, 0, 'biais'), mille: at(0, 1, 'mille'), change: at(0, 1, 'change'),
    cent: at(1, 0, 'cent'), deux: at(1, 0, 'deux'), limite: at(1, 1, 'limite'), val: at(1, 1, 'val'), part: at(1, 2, 'part'), cin: at(1, 2, 'cin'), acc: at(1, 2, 'acc'),
    bosses: at(2, 0, 'bosses'), accrochent: at(2, 0, 'accrochent'), ecrasent: at(2, 1, 'ecrasent'), double: at(2, 1, 'double'), cote: at(2, 2, 'cote'), change2: at(2, 2, 'change'),
    avancer: at(3, 0, 'avancer'), lui: at(3, 0, 'lui'), amax: at(3, 1, 'amax'), masse: at(3, 1, 'masse'), glisse: at(3, 2, 'glisse'), route: at(3, 2, 'route'),
    avancer4: at(4, 0, 'avancer'), appuie: at(4, 0, 'appuie'), monte: at(4, 1, 'monte'), val4: at(4, 1, 'val'),
    avant: at(5, 0, 'avant'), limite5: at(5, 0, 'limite'), rattrape: at(5, 1, 'rattrape'), bloquee: at(5, 1, 'bloquee'), angle: at(5, 2, 'angle'), porte: at(5, 2, 'porte'),
    ressort: at(6, 0, 'ressort'), grandit: at(6, 0, 'grandit'), bondit: at(6, 1, 'bondit'), arrete: at(6, 1, 'arrete'), corde: at(6, 2, 'corde'), faille: at(6, 2, 'faille'),
    marches: at(7, 0, 'marches'), avant7: at(7, 0, 'avant'), moteur: at(7, 1, 'moteur'), use: at(7, 1, 'use'), huile: at(7, 1, 'huile'), cinquieme: at(7, 2, 'cinquieme'), frottement: at(7, 2, 'frottement'),
    ajuste: at('bilan', 0, 'ajuste'), vaut: at('bilan', 0, 'vaut'), normale: at('bilan', 1, 'normale'), premier: at('bilan', 1, 'premier')
  };
  const C = Dc.C, lab = Dc.lab, vu = Dc.vu, dbt = (n, i = 0) => SC[n].beats[i].t0, un = (t, a, d = .4) => seg(t, a - d / 2, a + d / 2), pol = Ph.pol;
    /* the graph of steps 4 and 5: forward push and limit of friction against F */
  const lignes = (t, al, a, F, o) => {
      const v = D.v, G = FR.droites(v ? .75 : 6.65, v ? -3.05 : -.45, v ? 8.2 : 8.6, v ? 3.9 : 6.0, { size: v ? .4 : .46 }), c = Math.cos(Ph.rad(a)), s = .5 * Math.sin(Ph.rad(a)), A = f => c * f, B = f => 245 + s * f; G.axes(al); G.trace(B, C.Ff, o.sans ? 1000 : F, al * (o.mo ?? 1), { w: .15, bout: !o.sans }); G.trace(A, C.Fa, o.sans ? 1000 : F, al, { w: .15, bout: !o.sans });
      G.trace(B, C.Ff, 1000, al * .25 * (o.mo ?? 1), { w: .08 }); G.trace(A, C.Fa, 1000, al * .25, { w: .08 }); const x = o.angle ? 560 : 700; Dc.mot(_('limite', 'limit'), G.X(o.angle ? 330 : 830), G.Y(B(o.angle ? 330 : 830)) + (o.angle ? .55 : -.5), .5, al * (o.mo ?? 1), { c: C.Ff, w: 750 }); Dc.mot(_('vers l’avant', 'forward'), G.X(o.angle ? 640 : 560), G.Y(A(o.angle ? 640 : 560)) + (o.angle ? -.6 : .75) , .5, al * (1 - (o.sans ? .0 : 0)), { c: C.Fa, w: 750, al: o.angle ? 'center' : 'right' });
      if (o.fin) { const [X, Y] = G.P(398, A(398)); D.ligne([[X, Y], [X, G.Y(0)]], '#59607a', .05, o.fin, { tirets: 1 }); D.ring(X, Y, .3, o.fin, C.d, .1); lab('398 N', X, G.Y(70), o.fin, '#c4ecd2', .54); }
      if (o.ec) for (const f of [150, 850]) { D.arrow(G.X(f), G.Y(A(f)), G.X(f), G.Y(B(f)) - .1, o.ec, '#59607a', .07); D.arrow(G.X(f), G.Y(B(f)), G.X(f), G.Y(A(f)) + .1, o.ec, '#59607a', .07); }
      if (o.pa) lab(_('parallèles', 'parallel'), G.X(800), G.Y(480), o.pa, '#ffffff', .48);
      if (o.p1 != null && !o.sans) { const w = (1 - seg(t, dbt(5, 1) - .4, dbt(5, 1))); lab(_('+0,34 N', '+0.34 N'), G.X(455), G.Y(232), o.p1 * w, '#ffd0ea', .5); lab(_('+0,47 N', '+0.47 N'), G.X(640), G.Y(665), o.p2 * w, '#f0ddd2', .5); }
    };
  const plein = () => [2 * D.bords.r + .4, D.bords.h - D.bords.b + .4];

  return {
    0(t) {
      const v = D.v, z = v ? 2.5 : 2.6, y = v ? -2.6 : -2.6, x = v ? 1.2 : 1.2, [W, H] = plein(); FR.piece(W, H, y, .4, z); const q = FR.pousse(x, y, z, { a: 70 }), m = un(t, T.mille, .7), l = L(2.5, 9, m), R = pol(0, 0, l, -70), a = un(t, T.biais), tr = .05 * Math.sin(t * 40) * m * (1 - seg(t, T.mille + .8, T.mille + 1.4)), e = [q.e[0] + .1 * z + tr, q.e[1]];
      Dc.vec(e[0] - R[0], e[1] - R[1], ...R, C.Fa, { al: a, w: L(.24, .55, m) }); const b = a * (1 - m); D.ligne([[e[0] - 1.9, e[1]], e], '#59607a', .06, b * .9, { tirets: 1 }); lab('70°', e[0] + 1.35, e[1] + 1.25, a, '#ffd0ea', .62); lab('× 1000', e[0] + 1.85, e[1] + 2.9, m, '#ffd0ea', .78);
      const c = un(t, T.change); D.big('?', q.d + (v ? 1.1 : 2.2), y + 1.1 * z, 1.9, c, { c: C.F, w: 800, note: false });
    },

    1(t) {
      const v = D.v, g = seg(t, T.cent - 2.1, T.cent - 1.2), ga = seg(t, T.cent - 1.2, T.cent - .7), F = t < T.deux - .9 ? L(0, 100, seg(t, T.cent - .7, T.cent)) : t < T.limite - .6 ? L(100, 200, seg(t, T.deux - .8, T.deux)) : L(200, 245, seg(t, T.limite - .5, T.limite + .3)), go = Math.max(0, t - T.part), glisse = seg(t, T.part - .05, T.part + .35), f = L(F, 147, glisse), d = .5 * 1.96 * (go * .55) ** 2;
      const gx = v ? 0 : L(0, -5.9, g), gy = v ? L(0, 3.0, g) : 0, W = v ? 10.9 : L(17, 11.5, g), H = v ? L(8, 5.4, g) : 8.1, z = v ? L(2.2, 1.6, g) : L(2.4, 2.0, g), y = -H / 2 + (v ? 1.15 : 2.2), k = v ? .0098 : .0112; let q; const X = v ? .2 : -.3; Dc.vue(gx, gy, W, H, 1, () => { FR.piece(W, H, y, d, z); q = FR.pousse(X, y, z, { p: d * .9 }); });
      const cx = gx + X, cy = gy + y + .5 * z, a = un(t, T.cent - .6), n = Math.round(F / 5) * 5; Dc.vec(gx + q.d, cy, F * k, 0, C.Fa, { al: a, w: .22 }); lab((t > T.limite + .2 ? 245 : n) + ' N', gx + q.d + Math.max(.9, F * k * .55), cy + .62, a, '#ffd0ea', .52); Dc.vec(gx + q.g, gy + y + .1, -f * k, 0, C.Ff, { al: a, w: .22 }); lab(Math.round(glisse > .02 ? f : t > T.limite + .2 ? 245 : n) + ' N', gx + q.g - Math.max(.9, f * k * .55), gy + y - .52, a, '#f0ddd2', .52);
      const ac = un(t, T.acc); Dc.vec(cx - .8, gy + y + 1.05 * z, 1.6, 0, C.a, { al: ac, k: ac, w: .2 }); lab(_('a = 98 N ÷ 50 kg = 2,0 m/s²', 'a = 98 N ÷ 50 kg = 2.0 m/s²'), gx, gy + H / 2 - .65, ac, '#ffe0cc', v ? .46 : .5);
      if (ga > 0) {
        const G = FR.graphe(v ? .75 : 6.75, v ? -2.95 : -.25, v ? 8.0 : 8.2, v ? 4.2 : 5.8, { size: v ? .4 : .46 }); G.axes(ga); D.plaque((G.X(0) + G.X(245)) / 2, G.o.y, G.X(245) - G.X(0), G.o.h, '#dfe7fb', .55 * ga, 0); G.trace([[0, 245], [340, 245]], '#8a93a8', 99999, un(t, T.limite), { w: .05, tirets: 1 }); G.trace([[0, 0], [F, F]], C.Ff, 999, ga, { w: .16 }); if (glisse > 0) { G.trace([[245, 245], [245, f]], C.Ff, 999, 1, { w: .16 }); G.trace([[245, 147], [340, 147]], C.Ff, 999, un(t, T.cin), { w: .16 }); }
        D.ball(C.Ff, ...G.P(F, f), .2, ga); Dc.mot('μ~s~F~N~', G.X(60), G.Y(262), .54, un(t, T.limite), { c: '#59607a', w: 750 }); Dc.mot('μ~k~F~N~', G.X(293), G.Y(121), .54, un(t, T.cin - .8), { c: '#59607a', w: 750 }); lab(_('immobile', 'at rest'), G.X(150), G.Y(70), ga * un(t, T.deux), '#ffffff', .46); lab(_('glisse', 'slides'), G.X(293), G.Y(70), un(t, T.part), '#ffffff', .46);
        const xg = G.X(267); D.arrow(xg, G.Y(147), xg, G.Y(243), ac, C.a, .1); D.arrow(xg, G.Y(245), xg, G.Y(149), ac, C.a, .1); Dc.mot('98 N', xg + .22, G.Y(203), .5, ac, { c: C.a, w: 800, al: 'left' });
      }
    },

    2(t) {
      const v = D.v, b1 = dbt(2, 1), b2 = dbt(2, 2), s2 = seg(t, T.ecrasent - .6, T.double), s3 = seg(t, T.cote - .6, T.cote + .1), wx = v ? 0 : -7.6, wy = v ? 3.55 : 0, W = v ? 10.9 : 7.8, H = v ? 4.3 : 8.1, z = v ? 1.45 : 2.0, y = -H / 2 + (v ? .8 : 1.7);
      Dc.vue(wx, wy, W, H, 1, () => {
        FR.piece(W, H, y, .4, z); const w = 1.1 * z, h = .85 * z, X = 0, o3 = seg(t, T.cote - .9, T.cote - .5), o4 = seg(t, T.cote - .4, T.cote); D.groupe(1 - o3, () => { Dc.caisse(X, y, w, h, { txt: '50 kg', size: .24 * z }); const e = seg(t, T.ecrasent - 1.3, T.ecrasent - .5); if (e > 0) Dc.caisse(X, y + h + (1 - e) * 1.2 * z, w, h, { txt: '50 kg', size: .24 * z, al: e }); }); if (o4 > 0) D.groupe(o4, () => Dc.caisse(X, y, h * .72, w, { txt: '50 kg', size: .17 * z }));
      });
      const px = v ? 0 : 4.3, py = v ? -1.35 : .85, pw = v ? 10.9 : 14.4, ph = v ? 4.2 : 5.7, s = pw / 14.4, a = un(t, T.bosses - 1.2, .8), B = [[-5.0, .28, .52], [-2.1, .22, .42], [.9, .30, .56], [4.4, .20, .40]], S1 = B.map(([x, p, q]) => [x * s, L(p, q, s2) * s]); if (s2 > .3) S1.push([2.7 * s, .22 * s2 * s]); const S3 = [[-2.1 * s, .50 * s], [2.7 * s, .48 * s]], o = seg(t, T.cote - .6, T.cote - .2), li = un(t, T.accrochent);
      Dy.contact(px, py, pw, ph, S1, { al: a * (1 - o), a: L(1.0, .74, s2), lien: li }); if (o > 0) Dy.contact(px, py, pw, ph, S3, { al: seg(t, T.cote - .3, T.cote + .1), a: .78, lien: 1 });
      const lx = wx + (v ? .55 : 1.0), ly = wy + y; D.ring(lx, ly, .34, a, '#e86400', .09); D.ligne([[lx + (v ? .3 : .3), ly + (v ? -.2 : .18)], [px - pw / 2 + (v ? 9 : 0), py + ph / 2 - (v ? 0 : .3)]], '#e86400', .05, a * .8); lab(_('plancher', 'floor'), px - pw / 2 + 1.45, py - ph / 2 + .6, a, '#ffffff', .46); lab(_('caisse', 'crate'), px - pw / 2 + 1.3, py + ph / 2 - .6, a, '#ffffff', .46);
      const f = L(L(1, 2, s2), 1, s3), k = v ? 2.3 : 2.9, fy = v ? -4.55 : -3.15, fa = un(t, b1 + .2); Dc.vec(px + k, fy, -f * k, 0, C.Ff, { al: fa, w: .28 }); Dc.mot('F~f~', px + k + .6, fy, .62, fa, { c: C.Ff, fleche: 1 }); lab((s2 > .6 && s3 < .4 ? '294' : '147') + ' N', px + k - f * k - 1.1, fy, fa, '#f0ddd2', .54);
    },

    3(t) {
      const v = D.v, s = SC[3].t0, tt = t - s, z = v ? 1.18 : 1.72, y = v ? -2.4 : -3.0, a1 = 1.1, g = Math.max(0, t - T.glisse + .4), dx = Math.min(tt, 3) ** 2 * .5 * a1 + Math.max(0, tt - 3) * 3.3 + .55 * g * g, rel = Math.min(1.75, .085 * g * g), x = v ? 0 : 0;
      Dc.ciel('jour', 1, { y: y + 1 }); Dc.collines(y, v ? 1.4 : 1.7, 1, { dx: dx * .8 }); const W = 2 * D.bords.r + 4, n = v ? 4 : 7; for (let i = 0; i < n; i++) { const X = mod((i + .6 * hasard(i)) * W / n - dx * z * .5, W) - W / 2; Dc.sapin(X, y + .05, (v ? .22 : .28) + .1 * hasard(i + 3), {}); } Dc.sol(y, 'route', 1, { dx, z: z * .8 });
      const q = Dy.plateau(x, y - .25, z, { dx }), cx = x - (1.1 + rel) * z, w = 1.1 * z, h = .85 * z; Dc.caisse(cx, q.y, w, h, { txt: '50 kg', size: .24 * z }); const f = un(t, T.avancer), p = bump(t, T.lui - .3, T.lui + 1), l = v ? 1.5 : 2.1; Dc.vec(cx, q.y + .06, l, 0, C.Ff, { al: f, k: f, w: .24 + .08 * p }); Dc.mot('F~f~', cx + l + .5, q.y + .46, .66, f, { c: C.Ff, fleche: 1 });
      const c = un(t, T.amax - 1.6), o = c * (1 - seg(t, T.glisse - .8, T.glisse - .4)), X = 0, Y = v ? 3.6 : 3.05; if (o > 0) { D.carte(X, Y, v ? 10.4 : 13.5, v ? 3.2 : 2.0, o); const m = un(t, T.masse), K = { x: 'm', k: m, c: '#e2432a' }; if (v) { Dc.eq([K, 'a ≤ μ~s~', K, 'g'], X, Y + .75, .68, o); Dc.eq([{ t: _('a ≤ 0,50 × 9,8 = 4,9 m/s²', 'a ≤ 0.50 × 9.8 = 4.9 m/s²'), c: C.a, w: 800 }], X, Y - .65, .56, o * un(t, T.amax)); } else { Dc.eq([K, 'a ≤ μ~s~', K, 'g'], X - 4.1, Y, .8, o); Dc.eq([{ t: _('a ≤ 0,50 × 9,8 = 4,9 m/s²', 'a ≤ 0.50 × 9.8 = 4.9 m/s²'), c: C.a, w: 800 }], X + 2.1, Y, .66, o * un(t, T.amax)); } }
      const r = un(t, T.route), e = un(t, T.glisse); lab(_('le camion : 6,0 m/s²', 'the truck: 6.0 m/s²'), x + (v ? 1.8 : 3.4) * 1, q.y + (v ? 2.65 : 2.7) * z * .85 + .3, e * (1 - r), '#ffe0cc', v ? .46 : .52);
      if (r > 0) { Dc.vec(x + 2.2 * z, q.y + 2.35 * z, v ? 2.6 : 3.8, 0, C.v, { al: r, k: r, w: .22, nom: _('v~camion~', 'v~truck~'), size: .56 }); Dc.vec(cx - .5 * z, q.y + 1.3 * z, v ? 1.7 : 2.5, 0, C.v, { al: r, k: r, w: .22, nom: _('v~caisse~', 'v~crate~'), size: .56 }); }
    },

    4(t) {
      const v = D.v, b1 = dbt(4, 1), g = seg(t, b1 - .6, b1 + .2), F = t < b1 ? 200 * seg(t, dbt(4) + .5, T.avancer4 - .3) : L(200, 398, seg(t, b1 + .6, T.val4)), go = Math.max(0, t - T.val4 - .5), d = .5 * 1.2 * (go * .6) ** 2, gx = v ? 0 : L(0, -5.9, g), gy = v ? L(0, 3.0, g) : 0, W = v ? 10.9 : L(17, 11.5, g), H = v ? L(8.4, 5.4, g) : 8.1, z = v ? L(2.3, 1.6, g) : L(2.4, 2.0, g), y = -H / 2 + (v ? .95 : 1.7); let q; const X = v ? .5 : .4;
      Dc.vue(gx, gy, W, H, 1, () => { FR.piece(W, H, y, d, z); q = FR.pousse(X, y, z, { a: 30, p: d * .9, txt: t > T.appuie - .5 && g < .4 ? 0 : 1 }); }); const R = pol(0, 0, v ? 1.0 + F * .0047 : 1.3 + F * .0054, -30), e = [gx + q.g + .12 * z, gy + q.h - .05 * z], a = un(t, dbt(4) + .8), c1 = un(t, T.avancer4), c2 = un(t, T.appuie);
      Dc.vec(e[0] - R[0], e[1] - R[1], ...R, C.Fa, { al: a, w: .22 }); lab(Math.round(F) + ' N', e[0] - R[0] - (v ? L(-.5, .3, g) : .9), e[1] - R[1] + (v ? L(1.25, .5, g) : .5), a, '#ffd0ea', .52); D.ligne([[e[0] - 1.7 * z * .5, e[1]], e], '#59607a', .05, a * .8, { tirets: 1 }); Dc.vec(...e, R[0], 0, C.Fa, { al: c1, k: c1, tirets: 1, w: .18 }); lab(_('avance', 'forward'), e[0] + R[0] + .9, e[1] + .5, c1 * (1 - g), '#ffd0ea', .5); Dc.vec(...e, 0, R[1], C.F, { al: c2, k: c2, tirets: 1, w: .18 }); lab(_('appuie', 'presses'), e[0] + 1.15, e[1] + R[1] - .1, c2 * (1 - g), '#ffdcd9', .5);
      if (g > 0) lignes(t, g, 30, F, { mo: un(t, T.monte), fin: un(t, T.val4) });
    },

    5(t) {
      const v = D.v, b1 = dbt(5, 1), b2 = dbt(5, 2), ta = Math.max(T.angle, b2 + 2), a = t < b2 ? 70 : t < b2 + 1 ? L(70, 40, seg(t, b2, b2 + .9)) : L(40, 63.43, seg(t, b2 + 1, ta - .2)), F = t < b1 ? L(0, 300, seg(t, dbt(5) + .3, T.limite5)) : L(300, 900, seg(t, b1 + .2, T.rattrape + .4)), gx = v ? 0 : -5.9, gy = v ? 3.0 : 0, W = v ? 10.9 : 11.5, H = v ? 5.4 : 8.1, z = v ? 1.6 : 2.0, y = -H / 2 + (v ? .8 : 1.7), op = seg(t, T.porte - .9, T.porte - .4), gens = 1 - seg(t, b2 - .5, b2 - .1); let q; const X = v ? .5 : .4;
      if (op < 1) D.groupe(1 - op, () => { Dc.vue(gx, gy, W, H, 1, () => { FR.piece(W, H, y, .4, z); q = FR.pousse(X, y, z, { a: 70, gens }); }); const l = (v ? 1.35 : 1.7) + F * (v ? .0009 : .0016), R = pol(0, 0, l, -a), e = [gx + q.g + .16 * z, gy + q.h - .02 * z]; Dc.vec(e[0] - R[0], e[1] - R[1], ...R, C.Fa, { w: .24 }); D.ligne([[e[0] - .95 * z, e[1]], e], '#59607a', .05, .8, { tirets: 1 }); lab(Math.round(a) + '°', e[0] + (v ? 1.0 : 1.2), e[1] + .75, 1, '#ffd0ea', .56); });
      /* a door held by a wedge */
      if (op > 0) D.groupe(op, () => Dc.vue(gx, gy, W, H, 1, () => { FR.piece(W, H, y, 1.2, z); const s = v ? 1.05 : 1.45, x = -.2 * s; D.plaque(x - 1.0 * s, y + 2.35 * s, .55 * s, 3.9 * s, '#b5793f', 1, .05); D.plaque(x - 1.0 * s, y + 2.35 * s, .30 * s, 3.6 * s, '#c98f4e', 1, .05); D.ball_([x - .66 * s, y + 2.4 * s], .13 * s, '#d9b25a', 1); D.ligne([[x - .95 * s, y + .03], [x + 2.5 * s, y + .03], [x - .95 * s, y + .86 * s]], '#3a3f55', .05, 1, { ferme: 1, plein: '#59607a' }); Dc.vec(x - 2.7 * s, y + 2.5 * s, 1.25 * s, 0, C.Fa, { w: .2 }); const c = [x - .55 * s, y + .74 * s]; Dc.vec(c[0] - .35 * s, c[1] + 1.35 * s, .32 * s, -1.25 * s, C.Fa, { w: .2 }); Dc.vec(x + 1.5 * s, y + .08, -1.5 * s, 0, C.Ff, { w: .2 }); Dc.mot('F~f~', x + 1.0 * s, y - .42, .54, 1, { c: C.Ff, fleche: 1 }); }));
      const pa = un(t, ta); lignes(t, 1, a, t < b2 ? F : 1000, { mo: 1, angle: 1, sans: t > b2 - .1 ? 1 : 0, ec: un(t, T.rattrape) * (1 - seg(t, b2 - .3, b2)), pa, p1: un(t, T.avant), p2: un(t, T.limite5) }); lab(_('bloquée', 'locked'), gx, gy + H / 2 - .65, un(t, T.bloquee) * (1 - seg(t, b2 - .3, b2)), '#ffdcd9', .56); lab('tan θ = 1/μ~s~', v ? 2.4 : 6.9, v ? -5.35 + 4.95 : 3.6, pa, '#ffe7ad', .58);
    },
    6(t) {
      const v = D.v, b2 = dbt(6, 2), out = seg(t, b2 - .4, b2), ts = T.grandit - 2.6, qq = t < T.bondit ? .84 * lin(t, ts, T.bondit) : .84 + (t - T.bondit) / 3.0, S = FR.saccade(qq);
      if (out < 1) D.groupe(1 - out, () => {
        const W = v ? 10.9 : 23.2, H = v ? 5.0 : 4.0, cx = 0, cy = v ? 3.1 : 2.05, y = -H / 2 + (v ? 1.2 : .85), u = v ? 1.9 : 2.6, m = v ? -2.9 : -4.2, cam = qq * u, X = m + (S.x - qq) * u + u * .5, hx = v ? 3.9 : 6.2, z = v ? 1.5 : 1.6;
        Dc.vue(cx, cy, W, H, 1, () => { D.plaque(0, 0, W, H, '#eef2f9', 1, 0); Dc.sol(y, 'bois', 1, { dx: cam, z: 1 }); Dc.bloc(X, y, 2.0, 1.35, { c: '#4d86e8' }); const yy = y + .7; Dc.ressort([X + 1.0, yy], [hx, yy], v ? 9 : 14, .55, 1); D.ball_([hx, yy], .2, '#59607a', 1); D.arrow(hx + .1, yy, hx + 1.3, yy, 1, '#59607a', .14); D.big(_('tu tires', 'you pull'), v ? hx - .1 : hx + 1.6, yy + (v ? .85 : 0), .5, 1, { al: v ? 'center' : 'left', c: '#59607a', w: 650 }); const l = .25 + S.f * (v ? 3.0 : 4.6); Dc.vec(X - 1.0, y + .14, -l, 0, C.Ff, { w: .24 }); if (S.glisse) Dc.vent(X - 1.1, y + .8, 1.6, .8, t, .9, 1, '#8a93a8'); });
        /* friction in time */
        const gx = v ? .75 : .6, gy = v ? -3.0 : -2.25, gw = v ? 8.2 : 17, gh = v ? 4.0 : 2.7, n = v ? 2.2 : 3.2, q1 = Math.max(0, qq - (n - .35)), G = Dc.graphe({ x: gx, y: gy, w: gw, h: gh, xmin: 0, xmax: n, ymin: 0, ymax: .6, xs: [], ys: [], xt: _('temps', 'time'), yt: _('frottement', 'friction'), size: v ? .4 : .46 }); G.axes(1); const F = f => FR.saccade(f + q1).f; for (const [h, s] of [[.5, 'μ~s~F~N~'], [.3, 'μ~k~F~N~']]) { G.trace([[0, h], [n, h]], '#8a93a8', 99, 1, { w: .05, tirets: 1 }); D.big(s, G.X(0) - .15, G.Y(h), v ? .42 : .5, 1, { al: 'right', c: '#59607a', w: 700 }); }
        const L_ = [], e = Math.max(0, qq - q1); for (let i = 0; i <= 260; i++) { const f = e * i / 260; L_.push([f, F(f)]); } G.trace(L_, C.Ff, 99, 1, { w: .14, bout: 1 });
        const a1 = un(t, T.grandit); if (v) lab(_('le bloc ne bouge pas', 'the block does not move'), 0, cy + H / 2 - .55, a1 * (1 - S.glisse) * (1 - seg(t, dbt(6, 1) + .2, dbt(6, 1) + .6)), '#ffffff', .46); else lab(_('le bloc ne bouge pas', 'the block does not move'), -7.6, cy + 1.45, a1 * (1 - S.glisse) * (1 - seg(t, dbt(6, 1) + .2, dbt(6, 1) + .6)), '#ffffff', .5);
      });
      if (out > .01) D.groupe(out, () => {
        const a = un(t, b2 + .3, .5), b = un(t, T.faille - 2.0, .6), gg = seg(t, T.faille - 2.7, T.faille - 2.0), lv = v ? L(8.6, 7.4, gg) : L(10.4, 8.0, gg), mx = v ? 0 : L(0, -5.6, gg), f = mx - .22 * lv, fy = v ? L(0, 2.95, gg) : .2; Dy.violon(f, fy, lv, { al: a, archet: .55 * Math.sin((t - b2) * 1.6) }); lab(_('440 fois par seconde', '440 times per second'), mx + (v ? 1.6 : 1.9), fy - (v ? 1.7 : L(2.4, 2.1, gg)), un(t, T.corde), '#ffffff', .54);
        /* the ocean plate dives under the continent; the two are stuck, then let go */
        if (b > 0) { const cx = v ? 0 : 6.1, cy = v ? -2.85 : .2, w = v ? 10.8 : 10.8, h = v ? 4.5 : 6.2, u = mod((t - T.faille) / 3.4, 1), st = u < .8 ? u / .8 : 1 - (u - .8) / .2, dx = .38 * st, sec = u > .8 ? .06 * Math.sin(t * 70) * (1 - (u - .8) / .2) : 0; Dc.vue(cx, cy, w, h, b, () => { D.plaque(0, 0, w, h, '#cfe6f7', 1, 0); const y = .5; D.plaque(-w / 4 - .4, y - .55, w / 2 + 1.2, 1.0, '#4f93cf', 1, 0); D.ligne([[-w / 2, -h], [-w / 2, y - 1.0], [-.9, y - 1.05], [w / 2, y - 3.3], [w / 2, -h]], '#5d4a3a', .04, 1, { ferme: 1, plein: '#8a6f57' }); const e = dx + sec, Q = [[-.9 + e * 1.2, y - 1.0], [.1 + e, y + .02 + .25 * st], [1.0 + e * .8, y + .75 + .1 * st], [1.7 + e * .6, y + .35], [2.5 + e * .4, y + .3], [3.4, y + 1.35], [4.1, y + .8], [4.8, y + 1.5], [w / 2, y + 1.0], [w / 2, y - 3.25], [-.9, y - 1.02]]; D.ligne(Q, '#4d6b3c', .04, 1, { ferme: 1, plein: '#7fae62' }); D.ligne([[-.7, y - 1.1], [1.9, y - 1.98]], u < .8 ? '#e2432a' : '#ffcf5a', .2, 1); const am = .5 + .5 * Math.sin(t * 2); D.arrow(-w / 2 + .6, y - 1.9, -w / 2 + 2.3, y - 1.9, .9, '#ffffff', .14); }); lab(_('la faille, collée', 'the fault, stuck'), cx - 2.9, cy + h / 2 - .7, b * (u < .8 ? 1 : 0), '#ffdcd9', .46); lab(_('séisme', 'earthquake'), cx - 2.9, cy + h / 2 - .7, b * (u < .8 ? 0 : 1), '#ffe7ad', .5); lab(_('environ tous les 500 ans', 'about every 500 years'), cx - (v ? 1.6 : 0), v ? cy - h / 2 + .55 : cy - h / 2 - .55, un(t, T.faille), '#ffffff', .5); }
      });
    },

    7(t) {
      const v = D.v, b1 = dbt(7, 1), b2 = dbt(7, 2), o1 = seg(t, b1 - .4, b1 - .05), o2 = seg(t, b2 - .4, b2 - .05), i1 = seg(t, b1 - .05, b1 + .3), i2 = seg(t, b2 - .05, b2 + .3);
      if (o1 < 1) D.groupe(1 - o1, () => {
        const z = v ? 4.2 : 3.5, y = v ? -3.0 : -2.3, dx = (t - SC[7].t0) * .55; Dc.ciel('jour', 1, { y: y + 1 }); Dc.collines(y, 1.5, 1, { dx: dx * 1.5 }); Dc.sol(y, 'beton', 1, { dx, z }); const Q = Dc.perso(0, y, z, { qui: 4, pose: 'marche', p: mod(dx * .72, 1), ombre: .4 }), P = [Q.pied1, Q.pied2].filter(Boolean).sort((a, b) => a[0] - b[0])[0] || [-1, y], a = un(t, T.marches), b = un(t, T.avant7), l = v ? 1.8 : 2.5; Dc.vec(P[0] - .1, y - .42, -l, 0, '#23222e', { al: a, k: a, w: .2 }); Dc.vec(P[0] + .1, y + .1, l, 0, C.Ff, { al: b, k: b, w: .26 }); lab(_('ton pied sur le sol', 'your foot on the ground'), P[0] - (v ? 1.3 : l / 2 + .5), y - 1.2, a, '#ffffff', .5); lab(_('le sol sur ton pied', 'the ground on your foot'), P[0] + (v ? 2.4 : l + 2.6), y + .75, b, '#f0ddd2', .5);
      });
      if (i1 > 0 && o2 < 1) D.groupe(i1 * (1 - o2), () => {
        const x = v ? 0 : -4.6, y = v ? 1.9 : 0, R = v ? 3.0 : 3.3, r = R * .56, ch = seg(t, T.moteur, T.use + .3) * (1 - .92 * seg(t, T.huile, T.huile + 1.2)), hu = seg(t, T.huile - .5, T.huile + .4), rot = -(t - b1) * 2.2, dec = .16 * (1 - hu); D.ball_([x, y], R, '#59607a', 1); D.ball_([x, y], R * .95, '#8a94aa', 1); D.ball_([x, y], r + .32, hu > .02 ? mixc(hu) : '#23222e', 1);
        const chaud = '#e2432a'; D.ball_([x, y], R * .95, chaud, .38 * ch); D.ball_([x, y], r + .32, hu > .5 ? '#f2b632' : '#3a2f2f', 1); D.groupe(1, () => { D.ball_([x, y - dec], r, '#d5dae4', 1); D.ball_([x, y - dec], r, chaud, .45 * ch); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + rot; D.ligne([[x + Math.cos(a) * r * .3, y - dec + Math.sin(a) * r * .3], [x + Math.cos(a) * r * .86, y - dec + Math.sin(a) * r * .86]], '#8a94aa', .14, 1); } D.ball_([x, y - dec], r * .22, '#59607a', 1); });
        if (hu < .6 && ch > .1) for (let i = 0; i < 9; i++) { const k = mod(t * 1.3 + hasard(i), 1), a = -1.57 + (hasard(i + 4) - .5) * 1.5; D.ball_([x + Math.cos(a) * (r + .1 + k * 1.1), y - dec + Math.sin(a) * (r + .1 + k * 1.1)], .07, '#ffcf5a', (1 - k) * ch); } if (hu > .4) for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283 + rot * .55; D.ball_([x + Math.cos(a) * (r + .16), y + Math.sin(a) * (r + .16)], .075, '#fff3c4', hu); }
        const X = v ? 0 : 6.0, Y = v ? -3.55 : 0, th = v ? 1 : 0; if (v) { D.carte(X, Y, 10.6, 3.6, 1); lig(_('métal contre métal', 'metal on metal'), 'μ~k~ = 0,3', X, Y + .8, 1, 1 - hu * .6); lig(_('avec de l’huile', 'with oil'), 'μ~k~ = 0,03', X, Y - .8, hu, 1); } else { D.carte(X, Y, 10.0, 4.6, 1); lig(_('métal contre métal', 'metal on metal'), 'μ~k~ = 0,3', X, Y + 1.0, 1, 1 - hu * .6); lig(_('avec de l’huile', 'with oil'), 'μ~k~ = 0,03', X, Y - 1.0, hu, 1); }
        function lig(a, b, x, y, al, f) { D.big(a, x - (v ? 4.7 : 4.4), y, v ? .5 : .54, al * f, { al: 'left', w: 650 }); D.big(b.replace(',', _(',', '.')), x + (v ? 4.7 : 4.4), y, v ? .58 : .66, al * f, { al: 'right', w: 800, c: C.Ff }); } function mixc(k) { return k > .5 ? '#f2b632' : '#3a2f2f'; }
      });
      if (i2 > 0) D.groupe(i2, () => {
        const n = 5, w = v ? 1.85 : 3.7, h = v ? 3.6 : 3.4, X = i => (i - 2) * (w + (v ? .16 : .3)), y = v ? .6 : .55, a = un(t, T.cinquieme), b = un(t, T.frottement); for (let i = 0; i < n; i++) D.plaque(X(i), y, w, h, i ? '#ffd66b' : mixe(a), 1, .16); for (let i = 0; i < n; i++) { const c = i ? '#b07a00' : a > .5 ? '#ffffff' : '#b07a00', s = v ? .55 : .8, x = X(i), z = i || a < .5 ? 0 : .06 * Math.sin(t * 9); D.ligne([[x + .18 * s + z, y + 1.1 * s], [x - .5 * s + z, y - .1 * s], [x + .02 * s + z, y - .1 * s], [x - .18 * s + z, y - 1.15 * s], [x + .55 * s + z, y + .2 * s], [x + .03 * s + z, y + .2 * s]], c, .02, 1, { ferme: 1, plein: c }); }
        D.big(_('toute l’énergie utilisée dans le monde', 'all the energy used in the world'), 0, y + h / 2 + .85, v ? .5 : .62, 1, { c: '#59607a', w: 650 }); lab(_('vaincre le frottement', 'overcoming friction'), v ? -2.3 : X(0) + 1.0, y - h / 2 - .85, b, '#f0ddd2', v ? .5 : .6); function mixe(k) { return k > .5 ? '#a0522d' : '#ffd66b'; }
      });
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, q = mod((t - s) * .16, 1), F = 330 * seg(q, .05, .9), gl = F > 245 ? 1 : 0, f = gl ? 147 : F, cx = v ? 0 : -6.3, cy = v ? 3.05 : 0, cw = v ? 10.8 : 9.6, ch = v ? 5.4 : 8, k = v ? .0098 : .0098, x = cx - .2, y = cy, w = 1.5, n = bump(t, T.normale - .3, T.normale + 1.4), pr = un(t, T.premier); D.carte(cx, cy, cw, ch, 1); D.plaque(x, y, w, 1.0, '#d9a86c', 1, .08); const lg = v ? 1.75 : 2.5;
      Dc.vec(x, y - .5, 0, -lg, C.Fg, { w: .22, nom: 'F~g~', cote: 1, size: .56 }); Dc.vec(x, y + .5, 0, lg, C.FN, { w: .22 + .1 * n, nom: 'F~N~', cote: 1, size: .56 }); if (F > 8) { Dc.vec(x + w / 2, y, F * k, 0, C.Fa, { w: .22 }); Dc.vec(x - w / 2, y - .3, -f * k, 0, C.Ff, { w: .22 }); } Dc.mot('F~a~', x + w / 2 + 1.4, y + .62, .56, seg(F, 10, 60), { c: C.Fa, fleche: 1 }); Dc.mot('F~f~', x - w / 2 - 1.2, y + .36, .56, seg(F, 10, 60), { c: C.Ff, fleche: 1 }); lab(_('d’abord F⃗~N~', 'F⃗~N~ first'), x + (v ? 2.7 : 2.75), y + lg * .8 + .35, pr, '#d3f1f3', .54);
      const G = FR.graphe(v ? .75 : 6.1, v ? -3.0 : -.25, v ? 8.2 : 9.4, v ? 4.2 : 6.0, { size: v ? .4 : .46, xs: [], ys: [] }), a = un(t, T.ajuste), b = un(t, T.vaut); G.axes(1); G.trace([[0, 245], [245, 245]], '#8a93a8', 999, a, { w: .05, tirets: 1 }); G.trace([[0, 147], [245, 147]], '#8a93a8', 999, b, { w: .05, tirets: 1 }); G.trace([[0, 0], [245, 245], [245, 147], [340, 147]], C.Ff, 999, .3, { w: .12 }); G.trace([[0, 0], [Math.min(F, 245), Math.min(F, 245)]], C.Ff, 999, 1, { w: .16 }); if (gl) G.trace([[245, 245], [245, 147], [F, 147]], C.Ff, 999, 1, { w: .16 }); D.ball(C.Ff, ...G.P(F, f), .2, 1);
      D.big('μ~s~F~N~', G.X(0) - .16, G.Y(245), v ? .42 : .54, a, { al: 'right', w: 750, c: '#3d4560' }); D.big('μ~k~F~N~', G.X(0) - .16, G.Y(147), v ? .42 : .54, b, { al: 'right', w: 750, c: '#3d4560' });
    }
  };
}
const PLANCHES = {};
