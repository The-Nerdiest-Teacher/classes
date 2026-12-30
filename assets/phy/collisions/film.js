/* the drawings that only this lesson needs */
const COL = {
  B: '#1f55e0', O: '#f28c28', Th: '#d8483c',
  /* a number that follows key moments: K = [[t, value], ...] */
  cles(t, K) { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return L(K[i - 1][1], K[i][1], (t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; },
  /* the height of a ball u seconds after it is dropped from h: T = time of the first fall, e = part of the speed it keeps at each bounce */
  rebond(h, u, T, e) { if (u < 0) return h; if (u < T) return h * (1 - (u / T) ** 2); const g = 2 * h / T ** 2; let v = g * T * e; u -= T; for (let i = 0; i < 60 && v > .02; i++) { const d = 2 * v / g; if (u < d) return v * u - g * u * u / 2; u -= d; v *= e; } return 0; },
  /* two carts of the same mass and a contact that works like a spring: s = time since the contact began, v = speed of the blue one, T = length of the contact, d = distance between the middles at contact, xb = where the orange one waits. Gives the two places */
  elast(s, v, T, d, xb) { if (s <= 0) return [xb - d + v * s, xb]; if (s < T) { const q = T / Math.PI * Math.sin(Math.PI * s / T); return [xb - d + v / 2 * (s + q), xb + v / 2 * (s - q)]; } return [xb - d + v * T / 2, xb + v * (s - T / 2)]; },
  /* two carts and what they carry in front */
  chars(xa, xb, y, w, kind, o = {}) { Dc.chariot(xa, y, w, { c: COL.B, masses: o.ma || 0 }); Dc.chariot(xb, y, w, { c: COL.O, masses: o.mb || 0 }); if (!kind) return; En.tampon(xa, y, w, kind, 1, { l: o.l, k: o.k }); if (kind !== 'ressort') En.tampon(xb, y, w, kind, -1, { k: o.k }); },
  /* a lab bench with its track, inside a window: yr = the top of the track */
  banc(w, h, yr) { D.plaque(0, 0, w + 1, h + 1, '#e6eef8', 1, 0); D.plaque(0, (yr - h / 2) / 2 - .3, w + 1, yr + h / 2 + .24, '#e8d8b8', 1, 0); D.plaque(0, yr - .30, w + 1, .24, '#46506b', 1, 0); Dc.rail([-w / 2 - .4, yr], [w / 2 + .4, yr], 1, { n: 24, h: .17 }); },
  /* bars end to end from x: E = [[length, colour, text, { vide: 1 = only an outline }], ...] */
  bar(x, y, h, E, al, size) { let X = x; for (const [l, c, s, o = {}] of E) { if (l > .02) { if (o.vide) D.ligne([[X + .05, y - h / 2 + .04], [X + l - .05, y - h / 2 + .04], [X + l - .05, y + h / 2 - .04], [X + .05, y + h / 2 - .04]], c, .07, al * (o.al ?? 1), { ferme: 1, tirets: 1 }); else D.plaque(X + l / 2, y, l, h, c, al * (o.al ?? 1), .06); if (s) D.big(s, X + l / 2, y, size, al * (o.al ?? 1), { c: o.vide ? c : '#fff', w: 740 }); } X += l; } for (let i = 1, q = x + E[0][0]; i < E.length; q += E[i][0], i++) if (!E[i][3] && E[i][0] > .02) D.ligne([[q, y - h / 2], [q, y + h / 2]], '#fff', .07, al); },
  /* the sizes of the two windows and of the bars below */
  cadre() { return D.v ? { W: 5.5, H: 4.2, X: 2.89, L0: 4.45, yr: -.85, wc: 1.42 } : { W: 9.6, H: 3.05, X: 5.12, L0: 8.3, yr: -.60, wc: 2.25 }; },
  /* before and after, side by side: two windows and, below them, bars that compare totals.
     o.vue(i, w, h) draws in the window i; o.rangs = [{ nom, c, max, av: [[value, text], ...], ap: [...], perte: [value, text, opacity], signe, al, alap }, ...]; o.noms = the names of the windows */
  avap(o) {
    const v = D.v, { W, H, X, L0 } = COL.cadre(), Y = v ? 3.45 : 2.32, al = o.al, S = v ? .54 : .56, y0 = v ? [.66, -1.72] : [.32, -1.36];
    [-1, 1].forEach((s, i) => { Dc.vue(s * X, Y, W, H, al, (w, h) => o.vue(i, w, h)); Dc.lab(o.noms ? o.noms[i] : [Dc.tr('avant', 'before'), Dc.tr('après', 'after')][i], s * X, Y - H / 2 + (v ? .56 : .37), al, Dc.P.blanc, v ? .50 : .46); });
    o.rangs.forEach((r, j) => { const y = y0[j], yb = y - (v ? .88 : .70), h = v ? 1.0 : .76, f = E => E.map(([q, s]) => [q / r.max * L0, r.c, s]), a = r.al, b = r.alap ?? a, xl = -X - W / 2, xr = X - W / 2; D.big(r.nom, xl, y, S * 1.02, a, { al: 'left', c: r.c, w: 720 }); COL.bar(xl, yb, h, f(r.av), a, S); COL.bar(xr, yb, h, [...f(r.ap), ...(r.perte ? [[r.perte[0] / r.max * L0, COL.Th, r.perte[1], { al: r.perte[2], vide: 1 }]] : [])], b, S); if (r.signe) D.big(r.signe, (xl + L0 + xr) / 2, yb, v ? .9 : 1.0, b, { w: 760, c: INK }); });
  },
  /* the ground of the rail yard: a hump on the left (its top is h units high), flat from x = b on */
  butte(x, h, a, b) { const k = cl((x - a) / (b - a)); return h * (1 - (3 * k * k - 2 * k * k * k)); },
  /* a rail yard behind the track: yh = the horizon, y = our rail */
  triage(yh, y, t, z) {
    const B = D.bords, F = ['#7d3a2d', '#5f6d80', '#8f7a52', '#2f5d86', '#6d6f78', '#94562c']; Dc.ciel('jour', 1, { y: yh }); for (const [x, h, w] of [[-7, 2.6, 3], [2, 3.2, 2.6], [9, 2.4, 3]]) Dc.nuage(mod(x + t * .06 + 13, 26) - 13, Math.min(yh + h, B.h - .7), w, .9);
    for (let i = 0; i < 30; i++) { const x = -13 + i * .92 + .4 * hasard(i); if (x > B.l - 1 && x < B.r + 1) Dc.sapin(x, yh - .02, z * (.26 + .16 * hasard(i + 7))); } D.plaque(0, (yh + B.b - 1) / 2, 34, yh - B.b + 1, '#cfc8ba', 1, 0);
    for (let r = 0; r < 2; r++) { const q = z * [.36, .56][r], yy = L(yh, y, [.16, .46][r]); D.ligne([[B.l - 1, yy], [B.r + 1, yy]], '#a79f90', .16 + r * .1, 1); D.ligne([[B.l - 1, yy + .02], [B.r + 1, yy + .02]], '#6b7386', .05, 1); const n = Math.ceil(26 / (17.2 * q)); for (let i = 0; i < n; i++) if (hasard(i + r * 31 + 3) > .24) Dy.wagon(-12.5 + (i + .5 * hasard(r)) * 17.2 * q, yy + .02, q, { c: F[Math.floor(hasard(i * 3 + r * 17) * F.length)] }); }
    for (const x of [-8.6, 1.2, 8.9]) if (x > B.l + .4 && x < B.r - .4) { D.ligne([[x, L(yh, y, .3)], [x, yh + 4.4 * z / .4]], '#7f88a0', .10, 1); D.plaque(x, yh + 4.4 * z / .4, .9, .20, '#4a5064', 1, .05); for (const s of [-1, 0, 1]) D.ball_([x + s * .27, yh + 4.4 * z / .4 - .12], .07, '#fff3c4', 1); }
  },
  /* our track: P = its points */
  rails(P, w = 1) { D.ligne(P.map(([x, y]) => [x, y - .22 * w]), '#a2998a', .46 * w, 1); D.ligne(P.map(([x, y]) => [x, y - .10 * w]), '#6a5140', .13 * w, 1, { tirets: 1 }); D.ligne(P.map(([x, y]) => [x, y - .03 * w]), '#59607a', .08 * w, 1); },
  /* a rail car on the curve f(x): both bogies on the rail */
  surRail(x, f, z, o) { const a = f(x - 5.9 * z), b = f(x + 5.9 * z), r = Math.atan2(b - a, 11.8 * z); Dy.wagon(x, (a + b) / 2, z, { ...o, rot: r }); },
  /* waves of heat that rise from (x, y) */
  chaleur(x, y, w, h, t, al = 1) { for (let i = 0; i < 4; i++) { const k = mod(t * .55 + i * .25, 1), X = x + (i - 1.5) * w / 3.4, P = []; for (let j = 0; j <= 10; j++) P.push([X + .10 * w * Math.sin(j * .9 + t * 3 + i), y + h * (k * .55 + j / 10 * .42)]); D.ligne(P, COL.Th, .085, al * Math.sin(Math.PI * k)); } },
  /* a check mark or a cross */
  coche(x, y, r, al, c = '#12884f') { D.ligne([[x - r, y], [x - r * .3, y - r * .7], [x + r, y + r * .8]], c, r * .42, al); },
  /* the angles of the balls of a cradle: n = how many swing on each side, u = time since they hit, T = period, A = amplitude; before the first hit they are held at -A */
  balance(N, n, u, T, A) { const a = u < -T / 4 ? -A : A * Math.sin(2 * Math.PI * u / T); return Array.from({ length: N }, (_, i) => (a < 0 ? i < n : i >= N - n) ? a : 0); }
};

function creerFilm({ at, SC, _, LG }) {
  const T = {
    lache: at(0, 0, 'lache'), reb: at(0, 1, 'reb'), net: at(0, 1, 'net'), ener: at(0, 2, 'ener'),
    rep: at(1, 0, 'rep'), v2: at(1, 0, 'v2'), arr: at(1, 1, 'arr'), v22: at(1, 1, 'v22'), p1: at(1, 2, 'p1'), tous: at(1, 2, 'tous'), e1: at(1, 3, 'e1'), ela: at(1, 3, 'ela'),
    comp: at(2, 0, 'comp'), meme: at(2, 1, 'meme'), res: at(2, 2, 'res'), rend: at(2, 3, 'rend'), av: at(2, 3, 'av'), ap: at(2, 3, 'ap'),
    pate: at(3, 0, 'pate'), colle: at(3, 1, 'colle'), v1: at(3, 1, 'v1'), demi: at(3, 2, 'demi'), moit: at(3, 2, 'moit'), chal: at(3, 3, 'chal'), inel: at(3, 3, 'inel'),
    vau: at(4, 0, 'vau'), v15: at(4, 1, 'v15'), arret: at(4, 1, 'arret'), v05: at(4, 2, 'v05'), k15: at(4, 3, 'k15'), bruit: at(4, 3, 'bruit'),
    entre: at(5, 0, 'entre'), mes: at(5, 0, 'mes'), v12: at(5, 1, 'v12'), v30: at(5, 1, 'v30'), p15: at(5, 2, 'p15'), tien: at(5, 2, 'tien'), e171: at(5, 3, 'e171'), pc: at(5, 3, 'pc'),
    une: at(6, 0, 'une'), deux: at(6, 1, 'deux'), partent: at(6, 2, 'partent'), dbl: at(6, 3, 'dbl'), lois: at(6, 4, 'lois'),
    balle: at(7, 0, 'balle'), v20: at(7, 1, 'v20'), v10: at(7, 2, 'v10'), doux: at(7, 3, 'doux'), plie: at(7, 3, 'plie'),
    cons: at('bilan', 0, 'cons'), belas: at('bilan', 1, 'ela'), bchal: at('bilan', 1, 'chal')
  };
  const C = Dc.C, P = Dc.P, Cp = En.p, Pp = En.Pp, lab = Dc.lab, scene = Dc.scn, dbt = (n, i = 0) => SC[n].beats[i].t0, un = (t, a, d = .4) => seg(t, a - d / 2, a + d / 2), U = 'kg·m/s', nb = (...a) => Dc.nb(...a), q_ = (...a) => Dc.q(...a), Ec = _('E~c~', 'E~k~'), prog = (t, n, i = 0) => cl((t - dbt(n, i)) / ((SC[n + 1] ? SC[n + 1].t0 : SC[n].beats[SC[n].beats.length - 1].t0 + 6) - dbt(n, i)));
  const NP = _('quantité de mouvement totale', 'total momentum'), NE = _('énergie cinétique totale', 'total kinetic energy'), bleu = (x, y, dx, dy, o = {}) => Dc.vec(x, y, dx, dy, C.v, { nom: '', w: .17, ...o });
  /* an arrow of velocity above a cart, with its value; l = its length */
  const vit = (x, y, l, s, al, o = {}) => { bleu(x - l / 2, y, l, 0, { al, k: al, w: o.w || .19 }); D.big(s, x, y + (o.dy || .52), o.size || .54, al, { c: C.v, w: 740 }); };

  return {
    0(t) {
      const v = D.v, yb = v ? -3.7 : -2.75, r = v ? .82 : .84, X = v ? 2.7 : 4.0, h = v ? 5.3 : 3.75, u = t - T.lache - .1, z = v ? 17 : 19; C5.labo(yb, 1, { x: 0, y: v ? 2.0 : 1.55 });
      const Tc = .62, ya = COL.rebond(h, u, Tc, .91), yn = u < Tc ? COL.rebond(h, u, Tc, 0) : 0, main = 1 - seg(t, T.lache + .5, T.lache + 1.1), ou = ez(seg(u, -.08, .10));
      for (const [s, y] of [[-1, ya], [1, yn]]) { const p = (h - y) / h; D.ball_([s * X, yb + .02], r * L(.6, 1.05, p), 'rgba(20,26,50,.26)', L(.25, 1, p) * .8); Dc.balle('#1b1a24', s * X, yb + r + y, r, 0, 1); }
      if (main > 0) D.groupe(main, () => { const f = () => B4.pince(X, yb + h + 2 * r - .04 + 3 * (1 - main), z, ou, { }); f(); En.miroir(0, f); });
      const a1 = un(t, T.reb) * (1 - seg(t, dbt(0, 2) - .3, dbt(0, 2))), a2 = un(t, T.net) * (1 - seg(t, dbt(0, 2) - .3, dbt(0, 2))); lab(_('rebondit', 'bounces'), -X, yb - (v ? 1.05 : .88), a1, P.vert, .64); lab(_('s’arrête net', 'stops dead'), X, yb - (v ? 1.05 : .88), a2, P.rouge, .64);
      const q = un(t, T.ener); if (q > 0) { D.big('?', X, yb + r * 2 + (v ? 1.6 : 1.45) + .10 * Math.sin(t * 3), v ? 2.4 : 2.2, q, { c: C.v, w: 780 }); }
    },

    1(t) {
      const v = D.v, al = scene(t, SC[1].t0); D.groupe(al, () => {
        const y = v ? -2.7 : -2.1, w = v ? 2.5 : 3.7, xb = v ? .75 : .3, d = 1.42 * w, x0 = v ? -5.0 : -8.3, t2 = dbt(1, 2), tc = T.arr - .35, td = Math.max(T.v2 - .5, tc - 2.6), V = (xb - d - x0) / (tc - td), fin = ez(seg(t, t2 - .4, t2 + .3));
        if (fin < 1) {
          C5.labo(y - .22, 1, { x: v ? 0 : 7.6, y: v ? 2.9 : 2.0 }); Dc.rail([D.bords.l - 1, y], [D.bords.r + 1, y], 1, { n: 40 }); const Tk = .11 * w * Math.PI / V, [xa, xo] = COL.elast(Math.max(t, td) - tc, V, Tk, d, xb); COL.chars(xa, xo, y, w, 'aimant'); const ya = y + .34 * w, lb = v ? .50 : .60;
          lab(q_(.5, 2, 'kg'), xa, y - (v ? .92 : .85), un(t, SC[1].t0 + .9), P.blanc, lb * .9); lab(q_(.5, 2, 'kg'), xo, y - (v ? .92 : .85), un(t, SC[1].t0 + .9) * (1 - seg(xo, D.bords.r - 2.4, D.bords.r - 1.4)), P.blanc, lb * .9);
          const k1 = un(t, T.rep - .2) * (1 - seg(t, T.v2 - .5, T.v2 - .1)); if (k1 > 0) D.groupe(k1, () => { const X = v ? 0 : -1.0, Y = v ? 2.9 : 2.15, W = v ? 10.4 : 10.8, H = v ? 3.8 : 3.0, e = (v ? .55 : .7) + .10 * Math.sin(t * 5), m = v ? 1.15 : 1.35, hh = m * 1.15; D.carte(X, Y, W, H, 1); for (const s of [-1, 1]) { D.plaque(X + s * (e + m / 2), Y, m, hh, '#d9392e', 1, .05); D.plaque(X + s * (e + m * 1.5), Y, m, hh, '#2f5fc4', 1, .05); D.big('N', X + s * (e + m / 2), Y, .8, 1, { c: '#fff', w: 760 }); D.big('S', X + s * (e + m * 1.5), Y, .8, 1, { c: '#fff', w: 760 }); D.arrow(X + s * (e + 2 * m + .15), Y, X + s * (e + 2 * m + (v ? 1.35 : 1.6)), Y, 1, C.F, .20); for (const q of [.26, .52]) D.ligne(Array.from({ length: 13 }, (_, i) => { const a = (i / 12 - .5) * 1.7; return [X + s * (e - q - .02 + .55 * (1 - Math.cos(a))), Y + .62 * Math.sin(a) * 1.3]; }), '#8a93a8', .06, 1); } });
          const a = un(t, td + .1) * (1 - seg(t, tc - .1, tc + .15)), b = un(t, tc + Tk + .25), l = v ? 1.75 : 2.5; if (a > 0) vit(xa, ya + (v ? .55 : .62), l, q_(2, 1, 'm/s'), a, { size: lb }); lab('0 m/s', xa, ya + (v ? .62 : .68), un(t, T.arr + .1), P.bleu, lb); if (b > 0) vit(Math.min(xo, D.bords.r - 1.5), ya + (v ? .55 : .62), l, q_(2, 1, 'm/s'), b, { size: lb });
        }
        if (fin > 0) COL.avap({ al: fin, vue: (i, W, H) => { const { yr, wc } = COL.cadre(), k = prog(t, 1, 2); COL.banc(W, H, yr); const xa = i ? -W * .20 : L(-.33, -.17, k) * W, xo = i ? L(.14, .30, k) * W : W * .20; COL.chars(xa, xo, yr, wc, 'aimant'); vit(i ? xo : xa, yr + .34 * wc + .42, v ? 1.3 : 1.9, q_(2, 1, 'm/s'), 1, { size: v ? .46 : .52, w: .15, dy: v ? .44 : .5 }); },
          rangs: [{ nom: NP, c: Cp, max: 1, av: [[1, q_(1, 1, U)]], ap: [[1, q_(1, 1, U)]], signe: '=', al: un(t, t2 + .5), alap: un(t, T.p1 + .2) }, { nom: NE, c: C.v, max: 1, av: [[1, q_(1, 1, 'J')]], ap: [[1, q_(1, 1, 'J')]], signe: '=', al: un(t, dbt(1, 3) + .4), alap: un(t, T.e1 - .1) }] });
        lab(_('toujours vrai', 'always true'), 0, v ? -4.55 : -3.35, un(t, T.tous) * (1 - seg(t, dbt(1, 3) - .2, dbt(1, 3) + .1)), Pp, .62); lab(_('choc élastique', 'elastic collision'), 0, v ? -4.55 : -3.35, un(t, T.ela), P.bleu, .72);
      });
    },

    2(t) {
      const v = D.v, al = scene(t, SC[2].t0); D.groupe(al, () => {
        const y = v ? -4.1 : -3.15, w = v ? 2.75 : 3.6, d = 1.42 * w; C5.labo(y - .22, 1, {}); Dc.rail([D.bords.l - 1, y], [D.bords.r + 1, y], 1, { n: 40 });
        const s = COL.cles(t, [[SC[2].t0, -1.25], [T.comp - .5, 0], [T.comp + .7, .36], [T.meme - .3, .5], [T.rend - .35, .5], [T.rend + 1.0, 1], [SC[3].t0, 1.9]]), V = .22 * w * Math.PI, [a, b] = COL.elast(s, V, 1, d, 0), cx = -d / 2 + V / 2 * .5, xa = a - cx - (v ? 0 : 0), xo = b - cx, l = Math.max(.08, Math.min(.34, (xo - xa) / w - 1.08)), c = s < 0 ? 1 : s > 1 ? -1 : Math.cos(Math.PI * s), va = (1 + c) / 2, vb = (1 - c) / 2, E = (1 + c * c) / 2;
        COL.chars(xa, xo, y, w, 'ressort', { l }); const ya = y + .34 * w + (v ? .42 : .48), L2 = v ? 2.1 : 2.9, S = v ? .52 : .58;
        for (const [x, q] of [[xa, va], [xo, vb]]) if (q > .03) bleu(x - L2 * q / 2, ya, L2 * q, 0, { w: .18, al: seg(q, .03, .12) }); const g = un(t, T.meme) * (1 - seg(t, T.rend - .5, T.rend - .2)); for (const x of [xa, xo]) D.big(q_(1, 1, 'm/s'), x, ya + .52, S, g, { c: C.v, w: 740 });
        const X = 0, Y = v ? 1.75 : 1.76, W = v ? 11.0 : 15.4, H = v ? 6.6 : 4.5; D.carte(X, Y, W, H, 1); const G = Dc.graphe({ x: X + (v ? .35 : .4), y: Y - .25, w: W - (v ? 2.6 : 3.4), h: H - (v ? 1.9 : 1.5), xmin: -1.3, xmax: 2.0, ymin: 0, ymax: 1.28, xs: [], ys: [0, .5, 1], xt: 't', yt: _('énergie (J)', 'energy (J)'), size: v ? .44 : .48 });
        const f = x => x < 0 || x > 1 ? 1 : (1 + Math.cos(Math.PI * x) ** 2) / 2, poly = (g1, g2, a, b, c, al) => { const P = []; for (let i = 0; i <= 50; i++) { const x = L(a, b, i / 50); P.push([G.X(x), G.Y(g1(x))]); } for (let i = 50; i >= 0; i--) { const x = L(a, b, i / 50); P.push([G.X(x), G.Y(g2(x))]); } D.ligne(P, c, .001, al, { ferme: 1, plein: c }); };
        if (s > -1.25) poly(f, () => 0, -1.25, s, '#bcd3ff', 1); if (s > 0) poly(() => 1, f, 0, Math.min(s, 1), '#ffbd80', 1); G.axes(1); G.trace(f, C.v, s, 1, { w: .12, de: -1.25 }); if (s > 0) D.ligne([[G.X(0), G.Y(1)], [G.X(Math.min(s, 1)), G.Y(1)]], C.Eel, .08, 1, { tirets: 1 }); D.ball_([G.X(s), G.Y(f(s))], .17, C.v, 1);
        D.big(_('énergie cinétique', 'kinetic energy'), G.X(-.62), G.Y(.40), v ? .40 : .50, un(t, SC[2].t0 + 1.4), { c: C.v, w: 720 }); const rs = un(t, T.res - .1); D.ligne([[G.X(.5), G.Y(.80)], [G.X(.5), G.Y(1.09)]], C.Eel, .06, rs); D.big(_('réserve du ressort', 'stored in the spring'), G.X(.5), G.Y(1.19), v ? .44 : .48, rs, { c: '#b45309', w: 720 });
        if (rs > 0 && s > 0 && s < 1) { const A = [(xa + xo) / 2 + .03 * w, y + .23 * w]; D.ring(A[0], A[1], .30 * w + .05 * Math.sin(t * 5), rs * (1 - seg(s, .75, 1)), C.Eel, .10); }
        const k1 = un(t, T.av), k2 = un(t, T.ap); lab(_('avant', 'before'), G.X(-.62), G.Y(.74), k1, P.bleu, v ? .46 : .48); lab(_('après', 'after'), G.X(1.45), G.Y(.74), k2, P.bleu, v ? .46 : .48);
      });
    },

    3(t) {
      const v = D.v, al = scene(t, SC[3].t0); D.groupe(al, () => {
        const y = v ? -2.7 : -2.1, w = v ? 2.5 : 3.7, xb = v ? 1.5 : 1.0, d = 1.12 * w, x0 = v ? -4.9 : -8.3, t1 = dbt(3, 1), t2 = dbt(3, 2), tc = T.colle - .3, td = Math.max(dbt(3, 0) + 2.2, tc - 2.8), V = (xb - d - x0) / (tc - td), fin = ez(seg(t, t2 - .4, t2 + .3)), lb = v ? .50 : .60, ya = y + .34 * w + (v ? .58 : .66);
        if (fin < 1) {
          C5.labo(y - .22, 1, { x: v ? 0 : 7.6, y: v ? 3.1 : 2.0 }); Dc.rail([D.bords.l - 1, y], [D.bords.r + 1, y], 1, { n: 40 }); const s = Math.max(t, td) - tc, k = ez(cl(s / .22)), xa = xb - d - .13 * w + (s < 0 ? V : V / 2) * s, xo = s < 0 ? xb : xb + V / 2 * s - .13 * w * k; COL.chars(xa, xo, y, w, 'pate', { k });
          lab(q_(.5, 2, 'kg'), xa, y - (v ? .92 : .85), un(t, SC[3].t0 + .8), P.blanc, lb * .9); lab(q_(.5, 2, 'kg'), xo, y - (v ? .92 : .85), un(t, SC[3].t0 + .8), P.blanc, lb * .9);
          const kp = un(t, T.pate) * (1 - seg(t, tc - .5, tc - .1)); if (kp > 0) for (const [x, q] of [[xa, 1], [xo, -1]]) D.ring(x + q * .56 * w, y + .235 * w, .26 * w + .03 * Math.sin(t * 5), kp, '#5f8a1f', .09); lab(_('pâte à modeler', 'modelling clay'), v ? 0 : -3.2, v ? .1 : 1.3, kp, P.vert, lb); if (s > 0 && s < .5) Dc.choc((xa + xo) / 2, y + .24 * w, cl(s / .5), .8 * w / 2.9);
          const a = un(t, td + .1) * (1 - seg(t, tc - .1, tc + .1)), b = un(t, T.v1 - .3); if (a > 0) vit(xa, ya, v ? 1.75 : 2.5, q_(2, 1, 'm/s'), a, { size: lb }); if (b > 0) vit((xa + xo) / 2, ya + .1, v ? .95 : 1.35, q_(1, 1, 'm/s'), b, { size: lb * 1.05, w: .22 });
        }
        if (fin > 0) COL.avap({ al: fin, vue: (i, W, H) => { const { yr, wc } = COL.cadre(), k = prog(t, 3, 2); COL.banc(W, H, yr); if (i) { const x = L(-.05, .10, k) * W; COL.chars(x - .56 * wc, x + .56 * wc, yr, wc, 'pate', { k: 1 }); vit(x, yr + .34 * wc + .46, v ? .7 : 1.0, q_(1, 1, 'm/s'), 1, { size: v ? .46 : .52, w: .15, dy: v ? .44 : .5 }); COL.chaleur(x, yr + .44 * wc, .5 * wc, v ? .9 : 1.0, t, un(t, T.chal) * .0); } else { const xa = L(-.33, -.17, k) * W; COL.chars(xa, W * .20, yr, wc, 'pate'); vit(xa, yr + .34 * wc + .42, v ? 1.3 : 1.9, q_(2, 1, 'm/s'), 1, { size: v ? .46 : .52, w: .15, dy: v ? .44 : .5 }); } },
          rangs: [{ nom: NP, c: Cp, max: 1, av: [[1, q_(1, 1, U)]], ap: [[1, q_(1, 1, U)]], signe: '=', al: fin }, { nom: NE, c: C.v, max: 1, av: [[1, q_(1, 1, 'J')]], ap: [[.5, q_(.5, 2, 'J')]], perte: [.5, t < T.chal - .1 ? _('la moitié', 'half') : _('chaleur', 'heat'), un(t, T.moit - .2)], signe: '≠', al: un(t, t2 + .5), alap: un(t, T.demi - .1) }] });
        if (fin > .5) { const h = un(t, T.chal), { W, X, L0 } = COL.cadre(); COL.chaleur(X - W / 2 + L0 * .75, v ? -2.04 : -1.66, L0 * .36, v ? 1.05 : .74, t, h); }
        lab(_('choc parfaitement inélastique', 'perfectly inelastic collision'), 0, v ? -4.55 : -3.38, un(t, T.inel - .3), P.rouge, v ? .62 : .70);
      });
    },

    4(t) {
      const v = D.v, al = scene(t, SC[4].t0); D.groupe(al, () => {
        const t1 = dbt(4, 1), t2 = dbt(4, 2), t3 = dbt(4, 3), k = ez(seg(t, t1 - .5, t1 + .3));
        if (k < 1) { const y = v ? -3.0 : -2.5, h = v ? 2.3 : 2.4, z = v ? .165 : .24, a = v ? -4.2 : -6.4, b = v ? 1.6 : 1.2, f = x => y + COL.butte(x, h, a, b), B = D.bords; COL.triage(y + (v ? 1.7 : 1.35), y, t, v ? .24 : .30); const Q = []; for (let i = 0; i <= 60; i++) { const x = L(B.l - 1, B.r + 1, i / 60); Q.push([x, f(x)]); } D.ligne([...Q, [B.r + 1, B.b - 1], [B.l - 1, B.b - 1]], '#b7c08f', .01, 1, { ferme: 1, plein: '#b9c295' }); COL.rails(Q, .8);
          const u = seg(t, SC[4].t0 + .5, t1), p = u * u * .62 + u * .38, xw = L(a - (v ? .4 : .5), (v ? 4.1 : 6.2) - 17.2 * z, p), x1 = Math.min(a - 1.2, xw - 17.2 * z); for (const [i, c] of [[1, '#5f6d80'], [2, '#94562c']]) Dy.wagon(x1 - .3 - (i - 1) * 17.2 * z, f(x1 - 3), z, { c }); COL.surRail(xw, f, z, { c: '#2f5d86', dx: (xw - a) / z }); for (const [i, c] of [[0, '#7d3a2d'], [1, '#8f7a52'], [2, '#5f6d80']]) Dy.wagon((v ? 4.1 : 6.2) + i * 17.2 * z, y, z, { c });
          lab(_('la butte', 'the hump'), v ? -3.4 : -7.6, y + h + 5.2 * z + .75, un(t, SC[4].t0 + 1.2), P.blanc, .54); lab(_('Vaughan, Ontario', 'Vaughan, Ontario'), v ? 2.4 : 6.4, y - (v ? 1.35 : 1.0), un(t, T.vau), P.bleu, .56); }
        if (k > 0) D.groupe(k, () => {
          const y = v ? -4.1 : -2.7, z = v ? .31 : .44, d = 17.2 * z, xb = v ? 2.6 : 3.5, B = D.bords, tc = t2 + (T.v05 - t2) * .42, V = v ? 1.05 : 1.55, s = t - tc, xa = s < 0 ? xb - d + V * s * Math.min(1, (v ? 1.7 : 4.2) / V / Math.max(.1, tc - t1)) : xb - d, gl = s < 0 ? 0 : Math.min(s * V / 3, (v ? .7 : 1.6) * cl(s / (SC[5].t0 - tc)) + .15 * (1 - Math.exp(-s))), q = s > 0 ? .04 * Math.exp(-s * 5) * Math.sin(s * 26) : 0;
          COL.triage(y + (v ? 3.6 : 2.6), y, t, v ? .42 : .46); COL.rails([[B.l - 1, y], [B.r + 1, y]], 1.25); const x1 = xa + gl + q, x2 = xb + gl - q; Dy.wagon(x1, y, z, { c: '#2f5d86', dx: (xa + gl) / z }); Dy.wagon(x2, y, z, { c: '#7d3a2d', dx: gl / z });
          const ym = y + 2.9 * z, S = v ? .58 : .72; D.big('40 t', x1, ym, S * 1.15, un(t, t1 + .8), { c: '#fff', w: 780 }); D.big('80 t', x2, ym, S * 1.15, un(t, T.arret - .8), { c: '#fff', w: 780 }); if (s > 0 && s < .6) Dc.choc((x1 + x2) / 2, y + 1.1 * z, cl(s / .6), .9);
          const ya = y + 4.9 * z + (v ? .55 : .5), a1 = un(t, T.v15 - .2) * (1 - seg(s, -.1, .1)), a2 = un(t, T.v05 - .1) * (1 - seg(t, t3 - .3, t3)); const f = (x, l, s, al) => { bleu(x - l / 2, ya, l, 0, { al, k: al, w: .24 }); lab(s, x, ya + (v ? .78 : .74), al, P.bleu, v ? .54 : .58); }; if (a1 > 0) f(Math.max(x1, B.l + 1.6), v ? 2.0 : 2.7, q_(1.5, 1, 'm/s'), a1); lab('0 m/s', x2, ya + .1, un(t, T.arret) * (1 - seg(s, -.1, .1)), P.bleu, v ? .54 : .58); if (a2 > 0) f((x1 + x2) / 2, v ? .8 : 1.0, q_(.5, 2, 'm/s'), a2);
          const e2 = un(t, t2 + .4) * (1 - seg(t, t3 - .3, t3)), Ye = v ? 4.05 : 3.0; if (e2 > 0) { D.carte(0, Ye, v ? 11.2 : 13.6, v ? 2.9 : 2.0, e2); Dc.eq(['v′ = ', { f: [{ t: `${_('60 000', '60,000')} ${U}`, c: Cp }, `${_('120 000', '120,000')} kg`] }, { t: ` = ${q_(.5, 2, 'm/s')}`, c: C.v, w: 760, al: un(t, T.v05) }], 0, Ye, v ? .74 : .86, e2); }
          const e3 = un(t, t3 + .3); if (e3 > 0) { const W = v ? 11.2 : 15.6, H = v ? 4.7 : 3.5, Y = v ? 3.2 : 2.25, L0 = v ? 8.0 : 11.2, x0 = -W / 2 + (v ? 2.5 : 3.0), h = v ? .95 : .82, yy = v ? [.80, -.35] : [.30, -.85], S2 = v ? .54 : .60; D.carte(0, Y, W, H, e3); D.big(NE, 0, Y + H / 2 - .62, S2 * 1.02, e3, { c: C.v, w: 720 }); D.big(_('avant', 'before'), x0 - .3, Y + yy[0] - (v ? .15 : 0), S2, e3, { al: 'right', w: 660 }); D.big(_('après', 'after'), x0 - .3, Y + yy[1] - (v ? .55 : 0), S2, e3, { al: 'right', w: 660 }); COL.bar(x0, Y + yy[0] - (v ? .15 : 0), h, [[L0, C.v, '45 kJ']], e3, S2 * 1.05); COL.bar(x0, Y + yy[1] - (v ? .55 : 0), h, [[L0 / 3, C.v, '15 kJ'], [L0 * 2 / 3, COL.Th, _('30 kJ : chaleur et bruit', '30 kJ: heat and sound'), { vide: 1, al: un(t, T.bruit - .4) }]], un(t, T.k15 - .1) * e3, v ? .46 : S2); }
        });
      });
    },

    5(t) {
      const v = D.v, al = scene(t, SC[5].t0); D.groupe(al, () => {
        const y = v ? -2.7 : -2.1, w = v ? 2.3 : 3.4, xb = v ? .2 : -.7, d = 1.10 * w, x0 = v ? -3.9 : -7.5, t1 = dbt(5, 1), t2 = dbt(5, 2), t3 = dbt(5, 3), fin = ez(seg(t, t2 - .4, t2 + .3)), k0 = 1 - ez(seg(t, T.mes - .7, T.mes - .1)), lb = v ? .48 : .58;
        const m1 = ['a', 'b'], tc = Math.max(T.v12 - 1.1, t1 + 2.4), td = Math.max(t1 + .5, tc - 2.6), V = (xb - d - x0) / (tc - td), s = Math.max(t, td) - tc;
        if (fin < 1) {
          C5.labo(y - .22, 1, k0 > 0 ? {} : { x: v ? 0 : 7.0, y: v ? 2.9 : 2.1 }); Dc.rail([D.bords.l + (v ? 1.0 : 1.4), y], [D.bords.r - (v ? 1.0 : 1.4), y], 1, { n: 40 }); const xm = D.bords.r - (v ? .75 : 1.0), kk = un(t, T.mes); Dc.capteur(-xm, y - .02, v ? .95 : 1.3, { t: t, l: 1.6 }); En.miroir(0, () => Dc.capteur(-xm, y - .02, v ? .95 : 1.3, { t: t + .4, l: 1.6 }));
          const xa = s < 0 ? xb - d + V * s : xb - d + V * .4 * s, xo = s < 0 ? xb : xb + V * s; if (xo < D.bords.r + 2) { Dc.chariot(xa, y, w, { c: COL.B, masses: 1 }); Dc.chariot(Math.min(xo, D.bords.r - (v ? 2.1 : 3.0)), y, w, { c: COL.O }); }
          if (s > 0 && s < .5) Dc.choc(xb - d / 2, y + .22 * w, cl(s / .5), .75 * w / 2.8); lab(q_(.5, 2, 'kg'), xa, y - (v ? .92 : .85), un(t, t1 + .4), P.blanc, lb * .92); lab(q_(.3, 2, 'kg'), Math.min(xo, D.bords.r - (v ? 2.1 : 3.0)), y - (v ? .92 : .85), un(t, t1 + .9), P.blanc, lb * .92);
          const ya = y + .34 * w + (v ? .72 : .72), a = un(t, td + .1) * (1 - seg(s, -.1, .1)), b = un(t, T.v12 - .1), c = un(t, T.v30 - .1); if (a > 0) vit(xa, ya, v ? 1.9 : 2.7, q_(3, 1, 'm/s'), a, { size: lb }); if (b > 0) vit(xa, ya, v ? .76 : 1.08, q_(1.2, 1, 'm/s'), b, { size: lb }); if (c > 0) vit(Math.min(xo, D.bords.r - (v ? 2.1 : 3.0)), ya - (v ? 0 : .28), v ? 1.9 : 2.7, q_(3, 1, 'm/s'), c, { size: lb });
        }
        if (k0 > 0) D.groupe(k0, () => { const W = v ? 11.2 : 17.4, H = v ? 6.0 : 4.6, Y = v ? 1.6 : 1.1, l = v ? 4.0 : 6.6, yy = Y - (v ? .1 : .15), g = D.g; D.carte(0, Y, W, H, 1); for (let i = 0; i < 40; i++) D.plaque(-l + (i + .5) * l / 20, yy, l / 20 + .02, .34, melange('#2f6fe0', '#d8483c', i / 39), 1, 0); D.big(_('élastique', 'elastic'), -l, yy - .78, v ? .46 : .58, 1, { c: C.v, w: 740 }); D.big(_('parfaitement|inélastique', 'perfectly|inelastic'), l, yy - (v ? 1.05 : 1.05), v ? .46 : .56, 1, { c: COL.Th, w: 740 }); const E = [['aimant', -1], ['billard', -.66], ['tennis', -.05], ['auto', .52], ['pate', 1]], e = un(t, T.entre); E.forEach(([n, p], i) => { const x = p * l, a = (n === 'aimant' || n === 'pate') ? un(t, SC[5].t0 + .7) : un(t, T.entre - .2 + i * .25), Yo = yy + (v ? 1.35 : 1.25) + .05 * Math.sin(t * 2.4 + i), r = v ? .42 : .52; if (a <= 0) return; D.groupe(a, () => { D.ligne([[x, yy + .22], [x, yy + .52]], INK, .06, 1); if (n === 'billard') { Dc.balle('#d8322a', x - r * .5, Yo, r * .62, 0); Dc.balle('#f7f4ec', x + r * .62, Yo, r * .62, 0); } else if (n === 'tennis') Dc.balle('tennis', x, Yo, r * .95, t); else if (n === 'auto') En.autoplie(x + .1, Yo - .42, v ? .42 : .52, 1, { c: '#8a93a8' }); else if (n === 'aimant') for (const q of [-1, 1]) { D.plaque(x + q * .36 * r * 1.5, Yo, r * .5, r * .9, '#d9392e', 1, .03); D.plaque(x + q * .36 * r * 1.5 + q * r * .5, Yo, r * .5, r * .9, '#2f5fc4', 1, .03); } else { D.ball_([x - r * .35, Yo - .02], r * .62, '#8fbf3f', 1); D.ball_([x + r * .45, Yo + .03], r * .56, '#a9d357', 1); } }); }); });
        const R = _('24 % de l’énergie cinétique est perdue', '24% of the kinetic energy is lost');
        if (fin > 0) COL.avap({ al: fin, vue: (i, W, H) => { const { yr, wc } = COL.cadre(), k = prog(t, 5, 2); COL.banc(W, H, yr); const xa = i ? L(-.24, -.17, k) * W : L(-.32, -.14, k) * W, xo = i ? L(.13, .32, k) * W : W * .20; Dc.chariot(xa, yr, wc, { c: COL.B, masses: 1 }); Dc.chariot(xo, yr, wc, { c: COL.O }); const f = (x, l, s, h = 0) => vit(x, yr + .34 * wc + .34 + h, l, s, 1, { size: v ? .46 : .50, w: .15, dy: v ? .46 : .44 }), h = .10 * wc; if (i) { f(xa, v ? .6 : .85, q_(1.2, 1, 'm/s'), h); f(xo, v ? 1.35 : 2.0, q_(3, 1, 'm/s')); } else f(xa, v ? 1.35 : 2.0, q_(3, 1, 'm/s'), h); },
          rangs: [{ nom: NP, c: Cp, max: 1.5, av: [[1.5, q_(1.5, 1, U)]], ap: [[.6, nb(.6, 1)], [.9, nb(.9, 1)]], signe: '=', al: un(t, t2 + .5), alap: un(t, T.p15 - .2) }, { nom: NE, c: C.v, max: 2.25, av: [[2.25, q_(2.25, 2, 'J')]], ap: [[.36, v ? '' : nb(.36, 2)], [1.35, nb(1.35, 2)]], perte: [.54, v ? '' : _('0,54', '0.54'), un(t, T.pc - .3)], signe: '≠', al: un(t, t3 + .4), alap: un(t, T.e171 - .3) }] });
        lab(_('les mesures se tiennent', 'the measurements make sense'), 0, v ? -4.55 : -3.4, un(t, T.tien) * (1 - seg(t, t3 - .2, t3 + .1)), P.vert, v ? .56 : .62); const kc = un(t, T.pc); if (kc > 0) { if (v) { D.carte(0, -4.55, 11.2, 2.1, kc); Dc.eq([{ f: [_('2,25 − 1,71', '2.25 − 1.71'), nb(2.25, 2)] }, { t: _(' = 0,24 = 24 %', ' = 0.24 = 24%'), c: COL.Th, w: 760 }], 0, -4.55, .72, kc); } else { D.carte(0, -3.42, 13.4, 1.25, kc); Dc.eq([_('(2,25 − 1,71) ÷ 2,25', '(2.25 − 1.71) ÷ 2.25'), { t: _(' = 24 % de perdu', ' = 24% lost'), c: COL.Th, w: 760 }], 0, -3.42, .74, kc); } }
      });
    },

    6(t) {
      const v = D.v, al = scene(t, SC[6].t0); D.groupe(al, () => {
        const t1 = dbt(6, 1), t2 = dbt(6, 2), t3 = dbt(6, 3), t4 = dbt(6, 4), Tp = 2.3, A = v ? .50 : .60, g = ez(seg(t, t3 - .3, t3 + .7)); D.plaque(0, 0, 34, 16, '#e9eff8', 1, 0); { const yt = v ? L(-2.35, .75, g) : -2.45; D.plaque(0, yt - 8, 34, 16, '#d9b98c', 1, 0); D.plaque(0, yt - .06, 34, .12, '#c5a06f', 1, 0); }
        const s = L(1, v ? .62 : .60, g), l = (v ? 4.1 : 4.7) * s, r = (v ? .58 : .76) * s, x = L(0, v ? 0 : -5.9, g), yb = v ? L(-3.1, .05, g) : L(-3.1, -3.1, g), y = yb + l + 2.1 * r + (v ? 0 : 0);
        const u1 = t - T.une + .1, leve = ez(seg(t, t1 - .1, T.deux + .2)), u2 = t - T.partent + .15; let an; if (t < t1 - .5) an = COL.balance(5, 1, u1, Tp, A); else if (t < t2) { const c = 1 - seg(t, t1 - .5, t1 - .1), b = COL.balance(5, 1, u1, Tp, A).map(q => q * c); an = b.map((q, i) => i < 2 ? q * (1 - leve) - A * leve : q); } else an = COL.balance(5, 2, u2, Tp, A);
        const Q = En.berceau(x, y, l, r, an); const tenir = Math.min(seg(t, t1 + .1, T.deux), 1 - seg(u2, -Tp / 4 - .05, -Tp / 4 + .25)) * (t > t1 ? 1 : 0); if (tenir > 0) D.groupe(tenir, () => C5.main(Q[0][0] - r * .55, Q[0][1] + r * .3, v ? 11 : 13, { ouvre: L(.75, .55, tenir), haut: '#0a7d8c' })); const m0 = Math.min(un(t, SC[6].t0 + .5), 1 - seg(u1, -Tp / 4 - .05, -Tp / 4 + .25)); if (t < t1 && m0 > 0) D.groupe(m0, () => C5.main(Q[0][0] - r * .55, Q[0][1] + r * .3, v ? 11 : 13, { ouvre: .6, haut: '#0a7d8c' }));
        const cote = (n, d, al, c = C.v) => { const i = d > 0 ? 5 - n : 0, a = Q[i], b = Q[i + n - 1], X = (a[0] + b[0]) / 2, Y = yb - .95 * (v ? 1 : .55); lab(String(n), x + d * (v ? 3.2 : 4.9) * s, yb - (v ? .85 : .62), al, P.bleu, v ? .72 : .70); };
        const c1 = un(t, T.une - .7) * (1 - seg(t, t1 - .3, t1)); cote(1, -1, c1); cote(1, 1, un(t, T.une) * (1 - seg(t, t1 - .3, t1))); const c2 = un(t, T.deux) * (1 - g); cote(2, -1, c2); cote(2, 1, un(t, T.partent + .1) * (1 - g)); lab('?', x + (v ? 3.2 : 4.9) * s, yb - (v ? .85 : .62), un(t, T.deux + .7) * (1 - seg(t, t2 - .1, t2 + .2)), P.or, v ? .70 : .74);
        if (g > 0) { const X = v ? 0 : 4.2, Y = v ? -3.05 : .25, W = v ? 11.2 : 11.6, H = v ? 4.9 : 5.6, S = v ? .58 : .68, x1 = X - W / 2 + (v ? 2.7 : 2.9), x2 = x1 + (v ? 3.15 : 3.3), x3 = x2 + (v ? 3.15 : 3.3), yy = v ? [1.5, .1, -1.35] : [1.85, .15, -1.6]; D.groupe(g, () => { D.carte(X, Y, W, H, 1); D.ligne([[X - W / 2 + .4, Y + (yy[0] + yy[1]) / 2 + .1], [X + W / 2 - .4, Y + (yy[0] + yy[1]) / 2 + .1]], '#c9d2e2', .05, 1); D.big(_('à l’arrivée', 'arriving'), x1 - (v ? .15 : 0), Y + yy[0], S * .82, 1, { w: 640 }); D.big(_('2 billes à v', '2 balls at v'), x2, Y + yy[0], S * .82, un(t, t3 + .5), { w: 700, c: '#12884f' }); D.big(_('1 bille à 2v', '1 ball at 2v'), x3, Y + yy[0], S * .82, un(t, t3 + .5), { w: 700, c: COL.Th }); });
          D.big(_('2 billes à v', '2 balls at v'), 0, 0, .1, 0); const xl = X - W / 2 + (v ? .3 : .45), kp = un(t, t3 + 1.6), ke = un(t, T.dbl - .4), kl = un(t, T.lois); D.big('p', xl, Y + yy[1], S * 1.2, g, { al: 'left', c: Cp, w: 780 }); D.big(Ec, xl, Y + yy[2], S * 1.2, g, { al: 'left', c: C.v, w: 780 }); const f = (s, x, j, a, c = INK) => D.big(s, x - (x > x1 + .1 ? (v ? .28 : .32) : 0), Y + yy[j], S * 1.1, a, { w: 740, c }); f('2mv', x1, 1, g, Cp); f('2mv', x2, 1, kp, Cp); f('2mv', x3, 1, kp, Cp); f('mv²', x1, 2, g, C.v); f('mv²', x2, 2, ke, C.v); f('2mv²', x3, 2, ke, COL.Th); const dx = v ? 1.02 : 1.14, r = v ? .21 : .25; COL.coche(x2 + dx, Y + yy[1], r, un(t, t3 + 2.0)); COL.coche(x3 + dx, Y + yy[1], r, un(t, t3 + 2.0)); COL.coche(x2 + dx, Y + yy[2], r, un(t, T.dbl + .2)); D.croix(x3 + dx + .06, Y + yy[2], r * .9, un(t, T.dbl + .2), COL.Th); if (kl > 0) D.ligne(D.v ? [[x2 - 1.45, Y + yy[0] + .5], [x2 + 1.45, Y + yy[0] + .5], [x2 + 1.45, Y + yy[2] - .62], [x2 - 1.45, Y + yy[2] - .62]] : [[x2 - 1.68, Y + yy[0] + .56], [x2 + 1.68, Y + yy[0] + .56], [x2 + 1.68, Y + yy[2] - .72], [x2 - 1.68, Y + yy[2] - .72]], '#12884f', .13, kl, { ferme: 1 }); }
      });
    },

    7(t) {
      const v = D.v, al = scene(t, SC[7].t0); D.groupe(al, () => {
        const z = v ? .98 : 1.12, yG = v ? [1.05, -4.55] : [.70, -3.55], xm = v ? 3.6 : 1.6, t1 = dbt(7, 1), t2 = dbt(7, 2), t3 = dbt(7, 3), B = D.bords, lb = v ? .52 : .60; const Va = v ? 3.4 : 4.6, x0 = xm - 2.17 * z;
        yG.forEach((y, i) => { const H = v ? 5.75 : 4.15; D.coupe(() => D.rr(D.X(B.l - 1), D.Y(y + (v ? 4.75 : 3.42)), 34 * D.u, H * D.u, 0), () => { D.plaque(0, y + 2, 34, 6, i ? '#e4ecf7' : '#eef3fb', 1, 0); D.plaque(0, y - .7, 34, 1.4, '#9aa1b0', 1, 0); D.ligne([[B.l - 1, y - .42], [B.r + 1, y - .42]], '#ffffff', .07, .9, { tirets: 1 }); D.plaque(xm + .45, y + 1.35, .9, 2.7, '#8d95a6', 1, .04); D.plaque(xm + .10, y + 1.35, .20, 2.7, '#737c90', 1, .04); for (let q = 0; q < 4; q++) D.ligne([[xm + .24, y + .35 + q * .68], [xm + .88, y + .35 + q * .68]], '#7a8294', .04, 1); }); });
        D.ligne([[B.l - 1, v ? -.03 + .25 : .0], [B.r + 1, v ? .22 : .0]], '#ffffff', .001, 0);
        /* top: a ball, then a car that would bounce */
        const y = yG[0], tb = T.balle - .05, rb = v ? .55 : .62, kb = 1 - seg(t, t1 - .5, t1 - .1); if (kb > 0) { const s = t - tb, xx = xm - rb - Math.abs(s) * (v ? 3.2 : 4.4) * (s > 0 ? .82 : 1); if (xx > B.l - 1) D.groupe(kb, () => { D.ball_([xx, y + .02], rb * .9, 'rgba(20,26,50,.22)', 1); Dc.balle('basket', xx, y + rb + .5 * Math.abs(Math.sin(s * 2.4)) * 0, rb, -s * 5); }); }
        const h1 = T.v20 - 1.3, s1 = t - h1, kd = ez(seg(t, t1 - .3, t1 + .2)), x1 = s1 < 0 ? x0 + Va * s1 : Math.max(x0 - Va * s1, B.l + (v ? 2.3 : 2.9)); if (kd > 0 && x1 > B.l - 4) D.groupe(kd, () => { En.autoplie(x1, y, z, 0, { c: '#3f8fd0', essai: 1, d: (x1 - x0) }); if (s1 > 0 && s1 < .45) Dc.choc(xm, y + .6 * z, cl(s1 / .45), .9); });
        lab(_('si elle rebondissait', 'if it bounced'), v ? 0 : B.l + 3.0, y + (v ? -.72 : 2.95), un(t, t1 + .2), P.blanc, lb * .9);
        /* bottom: the car that folds */
        const w = yG[1], h2 = T.v10 - 1.5, s2 = t - h2, k2 = ez(cl(s2 / .28)), x2 = t < t2 - .1 ? (v ? -2.7 : -6.2) + .0 * t : s2 < 0 ? Math.min(x0 + Va * s2, x0) : x0 + .62 * z * k2, xx2 = s2 < 0 ? Math.max(v ? -2.7 : -6.2, x0 + Va * s2) : x2; En.autoplie(xx2, w, z, s2 < 0 ? 0 : k2, { essai: 1, d: xx2 }); if (s2 > 0 && s2 < .5) Dc.choc(xm, w + .6 * z, cl(s2 / .5), 1); D.big('?', xx2, w + 2.35 * z, 1.4, un(t, T.balle + .2) * (1 - seg(t, t1 - .4, t1)), { c: C.v, w: 780 });
        lab(_('elle s’écrase', 'it crumples'), v ? 0 : B.l + 2.4, w + (v ? -.72 : 2.95), un(t, t2 + .4), P.blanc, lb * .9);
        /* the change of velocity */
        const e = v ? .135 : .155;
        const pan = (Y, apres, a, b) => { if (a <= 0) return; const y1 = Y + (v ? 3.92 : 2.62), dh = v ? .62 : .86, S = v ? .44 : .52, L1 = 10 * e; D.carte(v ? 1.55 : 7.0, Y + (v ? 3.05 : 1.70), v ? 7.9 : 6.3, v ? 2.55 : 2.95, a); const T3 = [[_('avant', 'before'), 1, C.v, a], [_('après', 'after'), apres, C.v, a], ['Δv⃗', apres - 1, C.a, b]]; T3.forEach(([n, q, c, o], i) => { const yy = y1 - i * dh, xz = v ? 2.9 : 8.0; D.big(n, v ? -2.05 : 4.15, yy, S, o, { al: 'left', w: 680, c: c === C.a ? C.a : INK }); if (Math.abs(q) > .01) Dc.vec(xz + (i === 2 ? .0 : 0) - (q > 0 ? 0 : 0), yy, q * L1, 0, c, { nom: '', al: o, k: o, w: i === 2 ? .24 : .17 }); else D.ball_([xz, yy], .12, c, o); }); };
        const pa = un(t, T.v20 - .8), pb = un(t, T.v20 - .1), pc = un(t, T.v10 - .9), pd = un(t, T.v10 - .1); pan(y, -1, pa, pb); pan(w, 0, pc, pd);
        for (const [Y, s, a] of [[y, '20 m/s', pb], [w, '10 m/s', pd]]) D.big(s, v ? 5.25 : 9.9, Y + (v ? 2.68 : .90), v ? .46 : .52, a, { al: 'right', c: C.a, w: 760 });
        const kd2 = un(t, T.doux); if (kd2 > 0) { const Y = w + (v ? 3.05 : 1.70); D.ligne([[v ? -2.4 : 3.85, Y - (v ? 1.28 : 1.48)], [v ? 5.5 : 10.15, Y - (v ? 1.28 : 1.48)], [v ? 5.5 : 10.15, Y + (v ? 1.28 : 1.48)], [v ? -2.4 : 3.85, Y + (v ? 1.28 : 1.48)]], '#12884f', .13, kd2, { ferme: 1 }); } const kf = un(t, T.plie); if (kf > 0) { D.ring(xx2 + 1.35 * z, w + .85 * z, .86 * z + .05 * Math.sin(t * 5), kf, C.Eel, .11); COL.chaleur(xx2 + 1.2 * z, w + 1.55 * z, .8 * z, 1.0 * z, t, kf); }
      });
    },

    bilan(t) {
      const v = D.v, al = scene(t, SC.bilan.t0); D.groupe(al, () => {
        const Q = 3.2, u = mod(t - SC.bilan.t0 + .2, Q) / Q, a1 = un(t, T.cons - .4), a2 = un(t, T.belas - .3), a3 = un(t, T.bchal - .2); COL.avap({ al: 1, noms: [_('élastique', 'elastic'), _('inélastique', 'inelastic')], vue: (i, W, H) => { const { yr, wc } = COL.cadre(), f = seg(u, 0, .05) * (1 - seg(u, .93, 1)), V = W * .95; COL.banc(W, H, yr); D.groupe(f, () => { if (i) { const s = (u - .42) * V, d = 1.25 * wc, xb = W * .06, k = ez(cl(s / (.05 * V))); const xa = s < 0 ? xb - d + s : xb - d + s / 2, xo = s < 0 ? xb : xb + s / 2 - .13 * wc * k; COL.chars(xa, xo, yr, wc, 'pate', { k: s < 0 ? 0 : k }); COL.chaleur((xa + xo) / 2, yr + .42 * wc, .5 * wc, v ? .8 : .9, t, s > 0 ? 1 : 0); } else { const [xa, xo] = COL.elast(u - .42, V, .055, 1.42 * wc, W * .06); COL.chars(xa, xo, yr, wc, 'aimant'); } }); },
          rangs: [{ nom: NP, c: Cp, max: 1, av: [[1, _('conservée', 'conserved')]], ap: [[1, _('conservée', 'conserved')]], al: a1 }, { nom: NE, c: C.v, max: 1, av: [[1, _('conservée', 'conserved')]], ap: [[.62, _('après', 'after')]], perte: [.38, v ? _('perte', 'loss') : _('chaleur', 'heat'), a3], al: a2 }] });
      });
    }
  };
}
