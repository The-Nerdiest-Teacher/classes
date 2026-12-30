/* the sled: 8.0 m/s up a 20° slope, μk = 0.10, μs = 0.14 */
const IN = {
  th: 20, V: 8, k: .10, s: .14, get up() { return 9.8 * (Math.sin(Ph.rad(20)) + .1 * Math.cos(Ph.rad(20))); }, get dn() { return 9.8 * (Math.sin(Ph.rad(20)) - .1 * Math.cos(Ph.rad(20))); },
  get t1() { return this.V / this.up; }, get d() { return this.V ** 2 / 2 / this.up; }, get t2() { return Math.sqrt(2 * this.d / this.dn); },
  /* metres up the slope, q seconds after the launch */
  s_(q) { return q <= 0 ? 0 : q < this.t1 ? this.V * q - this.up * q * q / 2 : Math.max(0, this.d - this.dn * (q - this.t1) ** 2 / 2); },
  /* a snowy hill in a window W x H; its surface goes through (px, py) at a degrees; dx = units travelled. Gives P(s, h): s units up the slope, h units above the snow */
  pente(W, H, px, py, a, dx = 0, o = {}) {
    const r = Ph.rad(a), T = Math.tan(r), y = x => py + T * (x - px), X = W / 2 + .3, P = (s, h = 0) => [px + s * Math.cos(r) - h * Math.sin(r), py + s * Math.sin(r) + h * Math.cos(r)];
    D.plaque(0, 0, W + .2, H + .2, '#dbeafa', 1, 0); D.ligne(Array.from({ length: 33 }, (_, i) => { const x = -X + i * X / 16; return [x, -H / 2 + H * (.42 + .10 * Math.sin(i * .5 + (o.m || 0)) + .05 * Math.sin(i * 1.3))]; }).concat([[X, -H], [-X, -H]]), '#c3d8ef', 0, 1, { ferme: 1, plein: '#c3d8ef' });
    for (const [s, h] of o.arbres || []) { const q = P(s * 1); Dc.sapin(q[0], q[1] - .1, h, { h: 6 }); }
    D.ligne([[-X, y(-X)], [X, y(X)], [X, -H], [-X, -H]], '#f7fbff', 0, 1, { ferme: 1, plein: '#f7fbff' }); D.ligne([[-X, y(-X) - .12], [X, y(X) - .12]], '#dbe8f5', .22, 1); D.ligne([[-X, y(-X)], [X, y(X)]], '#a9c4e0', .05, 1);
    for (let i = 0; i < 40; i++) { const s = mod(hasard(i) * 40 - dx, 40) - 20, h = -.5 - hasard(i + 50) * 5, [u, v] = P(s, h); if (Math.abs(u) < X && v > -H / 2) D.ligne([P(s, h), P(s + .25 + .4 * hasard(i + 9), h)], '#d3e2f1', .05, 1); }
    return Object.assign(P, { r });
  },
  /* an arrow along the slope: from s0 to s1, h units above the snow, all shifted by (cx, cy) */
  fl(P, cx, cy, s0, s1, h, c, o = {}) { const a = P(s0, h), b = P(s1, h); Dc.vec(cx + a[0], cy + a[1], b[0] - a[0], b[1] - a[1], c, { w: .24, ...o }); },
  /* what holds against what is needed: a scale from 0 to max, a limit, a pointer */
  jauge(x, y, w, max, lim, val, o) {
    const al = o.al ?? 1; if (al < .01) return; const X = q => x - w / 2 + w * q / max, h = o.h || .9; D.plaque(X(lim / 2), y, X(lim) - X(0), h, '#bfeacd', al, .06); D.plaque(X((lim + max) / 2), y, X(max) - X(lim), h, '#ffd3cd', al, .06); D.big(o.oui, X(lim / 2), y, o.size || .5, al, { w: 700, c: '#0f6b3d' }); D.big(o.non, X((lim + max) / 2), y, o.size || .5, al, { w: 700, c: '#b3261b' });
    D.ligne([[X(lim), y - h / 2 - .22], [X(lim), y + h / 2 + .22]], '#a0522d', .11, al); Dc.mot(o.lim, X(lim), y - h / 2 - .72, .56, al, { c: '#a0522d', w: 800 }); const v = X(val); D.ligne([[v, y + h / 2 + .06], [v - .26, y + h / 2 + .52], [v + .26, y + h / 2 + .52]], '#7a4fd6', 0, al * (o.p ?? 1), { ferme: 1, plein: '#7a4fd6' }); Dc.mot(o.val, v, y + h / 2 + 1.0, .56, al * (o.p ?? 1), { c: '#7a4fd6', w: 800 });
  },
  /* a lane covered with round gravel, its surface through (px, py) at a degrees */
  gravier(W, H, px, py, a, dx, o = {}) {
    const r = Ph.rad(a), P = (s, h = 0) => [px + s * Math.cos(r) - h * Math.sin(r), py + s * Math.sin(r) + h * Math.cos(r)], X = W / 2 + .5; if (o.fond !== 0) { D.ligne([P(-X * 1.1, -.9), P(X * 1.1, -.9), [X * 1.1, -H], [-X * 1.1, -H]], '#8b7f6a', 0, 1, { ferme: 1, plein: '#8b7f6a' }); D.ligne([P(-X * 1.1, 0), P(X * 1.1, 0), P(X * 1.1, -.95), P(-X * 1.1, -.95)], '#c2b8a6', 0, 1, { ferme: 1, plein: '#c2b8a6' }); }
    const n = Math.ceil(2.4 * X / .34); for (let j = 0; j < 3; j++) for (let i = 0; i < n; i++) { const s = mod(i * .34 + j * .17 - dx, n * .34) - n * .17, k = Math.floor((i + j * 91)); D.ball_(P(s, -.12 - j * .3 + .1 * hasard(k)), .15 + .04 * hasard(k + 7), ['#d8cfbf', '#b3a891', '#c9bfad', '#a2977f'][k % 4], 1); } return Object.assign(P, { r });
  },
  montagnes(W, H, dx = 0, y0 = 0) { D.plaque(0, 0, W + .2, H + .2, '#d6e8f8', 1, 0); for (const [k, c, h, p] of [[.15, '#b9cee3', 2.9, 7], [.35, '#8fae9c', 1.6, 4.6]]) { const P = []; for (let i = -1; i < W / p * 2 + 3; i++) { const x = i * p / 2 - mod(dx * k, p) - W / 2 - p / 2, j = Math.floor(dx * k / p) * 2 + i; P.push([x, y0 + (mod(i, 2) ? h * (.75 + .25 * hasard(mod(Math.round(j), 97))) : h * .25)]); } D.ligne(P.concat([[W, -H], [-W, -H]]), c, 0, 1, { ferme: 1, plein: c }); } }
};

function creerFilm({ at, SC, _, LG }) {
  const T = {
    lances: at(0, 0, 'lances'), revient: at(0, 0, 'revient'), monter: at(0, 1, 'monter'), descendre: at(0, 1, 'descendre'),
    couche: at(1, 0, 'couche'), seul: at(1, 0, 'seul'), par: at(1, 1, 'par'), perp: at(1, 1, 'perp'), normale: at(1, 2, 'normale'), moins: at(1, 2, 'moins'),
    bas: at(2, 0, 'bas'), aussi: at(2, 0, 'aussi'), ajoutent: at(2, 1, 'ajoutent'), simplifie: at(2, 1, 'simplifie'), val2: at(2, 2, 'val'), temps2: at(2, 2, 'temps'), dist: at(2, 2, 'dist'),
    nulle: at(3, 0, 'nulle'), tenir: at(3, 0, 'tenir'), condition: at(3, 1, 'condition'), repart: at(3, 1, 'repart'), sept: at(3, 2, 'sept'),
    change: at(4, 0, 'change'), haut: at(4, 0, 'haut'), val4: at(4, 1, 'val'), temps4: at(4, 1, 'temps'),
    raide: at(5, 0, 'raide'), douce: at(5, 0, 'douce'), aires: at(5, 1, 'aires'), large: at(5, 1, 'large'), six: at(5, 2, 'six'), chaleur: at(5, 2, 'chaleur'),
    freins: at(6, 0, 'freins'), lit: at(6, 0, 'lit'), monte: at(6, 1, 'monte'), enfoncent: at(6, 1, 'enfoncent'), asphalte: at(6, 2, 'asphalte'), gravier: at(6, 2, 'gravier'), recule: at(6, 3, 'recule'), quart: at(6, 3, 'quart'),
    coucheb: at('bilan', 0, 'couche'), sens: at('bilan', 0, 'sens'), ajoute: at('bilan', 1, 'ajoute'), retient: at('bilan', 1, 'retient')
  };
  const C = Dc.C, lab = Dc.lab, vu = Dc.vu, dbt = (n, i = 0) => SC[n].beats[i].t0, un = (t, a, d = .4) => seg(t, a - d / 2, a + d / 2), nb = (q, d = 1) => Dc.nb(q, d), sn = Math.sin(Ph.rad(20)), cs = Math.cos(Ph.rad(20));
  /* the window of the drawing and the sheet of the calculation */
  const cadre = (g = 1) => D.v ? { w: 10.9, h: L(8.8, 6.0, g), cx: 0, cy: L(0, 2.65, g), X: 0, Y: -3.15, fw: 10.9, fh: 4.9 } : { w: L(17, 13, g), h: 8.1, cx: L(0, -5.4, g), cy: 0, X: 6.75, Y: 0, fw: 9.6, fh: 6.4 };
  /* the whole trip on the slope, in a window; q = seconds since the launch */
  function trajet(w, h, q, o = {}) {
    const v = D.v, z = o.z || (v ? .92 : 1.12), P = IN.pente(w, h, o.px ?? (v ? -3.0 : -3.7), o.py ?? (v ? -1.35 : -1.75), 20, 0, { arbres: v ? [[-2.2, .30], [8.2, .26]] : [[-3.2, .42], [9.4, .36], [10.8, .44]] }), s = IN.s_(q) * z;
    if (o.chaud) D.ligne([P(0, .0), P(IN.d * z, .0)], '#ff8a3c', .12, o.chaud); if (o.qui !== 0) { const p = P(-1.15 * z, 0); Dc.perso(p[0], p[1], z, { qui: 5, pose: q > .02 ? 'debout' : 'pousse', sens: 1, coiffure: 'tuque', manches: 1, ombre: 0 }); } Dy.traineau(...P(s, 0), z, { rot: P.r }); return { P, z, s };
  }

  return {
    0(t) {
      const v = D.v, W = 2 * D.bords.r + .2, H = D.bords.h - D.bords.b + .2, z = v ? .98 : 1.22, f = IN.t1 / Math.max(1.2, T.revient - .3 - T.lances), q = (t - T.lances) * f, { P } = trajet(W, H, q, { z, px: v ? -3.4 : -6.2, py: v ? -3.0 : -2.2 }), m = un(t, T.monter), d = un(t, T.descendre), L_ = IN.d * z;
      if (m > 0) { const a = P(.2, 1.9), b = P(L_, 1.9), c = P(L_ / 2, v ? 3.0 : 2.75); D.arrow(...a, a[0] + (b[0] - a[0]) * m, a[1] + (b[1] - a[1]) * m, m, C.v, .16); lab(_('montée :\u00a0? s', 'up: ? s'), ...c, m, '#dbe4ff', .6); }
      if (d > 0) { const a = P(L_, -1.1), b = P(.2, -1.1), c = P(L_ / 2, v ? -2.2 : -2.0); D.arrow(...a, a[0] + (b[0] - a[0]) * d, a[1] + (b[1] - a[1]) * d, d, C.a, .16); lab(_('descente :\u00a0? s', 'down: ? s'), ...c, d, '#ffe0cc', .6); }
    },

    1(t) {
      const v = D.v, c = cadre(seg(t, T.seul - 1.1, T.seul - .4)), z = v ? 2.2 : 2.9, py = v ? -.2 : .1, a = 20 * seg(t, T.couche - .3, T.couche + .9); let P; Dc.vue(c.cx, c.cy, c.w, c.h, 1, () => { P = IN.pente(c.w, c.h, 0, py, 20); Dy.traineau(...P(0), z, { rot: P.r }); });
      const [x, y] = P(0, .3 * z), X = c.cx + x, Y = c.cy + y, k = v ? 2.45 : 3.5, b1 = dbt(1, 1), r = Ph.rad(a), ax = un(t, dbt(1) + .5) * (1 - .65 * seg(t, b1 - .3, b1 + .2)), l = v ? 2.6 : 3.4, p = un(t, T.par), q = un(t, T.perp), n = un(t, T.normale);
      for (const [g, s] of [[r, 'x'], [r + Math.PI / 2, 'y']]) { const lx = Math.cos(g), ly = Math.sin(g), m = s === 'x' ? l * 1.25 : l * (v ? .85 : .78); D.arrow(X - lx * l * .5, Y - ly * l * .5, X + lx * m, Y + ly * m, ax, '#3d4560', .07); D.big(s, X + lx * (m + .45), Y + ly * (m + .45), .56, ax, { w: 700, c: '#3d4560' }); }
      const w = un(t, b1 + .1); Dc.vec(X, Y, 0, -k, C.Fg, { al: w, k: w, w: .2 }); lab('mg', X, Y - k - .5, w, '#e6dcfb', .52); lab('mg sin θ', X - k * sn * cs - (v ? 1.15 : 1.35), Y - k * sn * sn + .1, p, '#e6dcfb', .46); lab('mg cos θ', X + k * cs * sn + (v ? 1.15 : 1.4), Y - k * cs * cs + .15, q, '#e6dcfb', .46); const S = k * sn, N = k * cs; Dc.vec(X, Y, -S * cs, -S * sn, C.Fg, { al: p, k: p, w: .17, tirets: 1 }); Dc.vec(X, Y, N * sn, -N * cs, C.Fg, { al: q, k: q, w: .17, tirets: 1 }); if (p > 0 && q > 0) { D.ligne([[X - S * cs, Y - S * sn], [X, Y - k]], '#b9a6ec', .05, Math.min(p, q), { tirets: 1 }); D.ligne([[X + N * sn, Y - N * cs], [X, Y - k]], '#b9a6ec', .05, Math.min(p, q), { tirets: 1 }); }
      Dc.vec(X, Y, -N * sn, N * cs, C.FN, { al: n, k: n, w: .24 }); lab('F~N~', X - N * sn - .85, Y + N * cs - .25, n, '#d3f1f3', .56);
      const M1 = { t: 'mg sin θ', c: C.Fg, w: 800 }, M2 = { t: 'mg cos θ', c: C.Fg, w: 800 }, M3 = { t: 'F~N~ = mg cos θ', c: C.FN, w: 800 }, fin = [[_('= 0,94 mg', '= 0.94 mg')], un(t, T.moins), .56]; if (v) return Ph.feuille(c.X, c.Y, c.fw, c.fh, [[[_('le long : ', 'along: '), M1], p, .58], [[_('perpendiculaire : ', 'perpendicular: '), M2], q, .58, .1], [[M3], n, .7, .15], fin], { e: .3, al: un(t, T.seul - .2) });
      Ph.feuille(c.X, c.Y, c.fw, c.fh, [[[_('le long de la pente', 'along the slope')], Math.max(.0, un(t, T.seul)), .46], [[M1], p, .72, .0], [[_('perpendiculaire', 'perpendicular')], q, .46, .25], [[M2], q, .72, .0], [[M3], n, .72, .25], fin], { e: v ? .2 : .3, al: un(t, T.seul - .2) });
    },

    2(t) {
      const v = D.v, c = cadre(seg(t, T.aussi - .3, T.aussi + .4)), b2 = dbt(2, 2), o = seg(t, b2 - .4, b2), i = seg(t, b2, b2 + .35);
      if (o < 1) D.groupe(1 - o, () => forces(t, c, -1)); if (i > 0) D.groupe(i, () => course(t, c, 0)); const a = un(t, T.ajoutent + .5), s = un(t, T.simplifie), M = { x: 'm', k: s, c: '#e2432a' }, e = seg(t, T.val2 - .5, T.val2);
      Ph.feuille(c.X, c.Y, c.fw, c.fh, [[[{ t: 'F~rés~'.replace('rés', _('rés', 'net')), c: C.F, w: 800 }, ' = ', { t: 'mg sin θ', c: C.Fg }, ' + ', { t: 'F~f~', c: C.Ff }], un(t, T.aussi + .9), v ? .54 : .56], [[M, 'a = ', M, 'g sin θ + μ~k~', M, 'g cos θ'], a, v ? .54 : .56, .15], [[{ t: 'a = g(sin θ + μ~k~ cos θ)', c: C.a, w: 800 }], un(t, T.simplifie + .7), v ? .56 : .58, .15], [[{ t: _('a = 4,3 m/s²', 'a = 4.3 m/s²'), c: C.a, w: 800 }], e, .78, .15]], { e: v ? .22 : .42, al: un(t, T.aussi + .6) });
    },

    3(t) {
      const v = D.v, b2 = dbt(3, 2), a = L(20, 7, seg(t, b2 + .1, Math.max(T.sept, b2 + 1))), f = 1 - bump(t, b2 - .5, b2 + .1), z = v ? 2.2 : 2.9, g_ = seg(t, T.condition - 1.4, T.condition - .7), w = v ? 10.9 : L(17, 14.4, g_), h = v ? L(8.8, 6.4, g_) : 8.1, cx = v ? 0 : L(0, -4.7, g_), cy = v ? L(0, 2.45, g_) : 0, K = v ? 6.4 : 8, py = v ? -.9 : -.6, q = t < b2 - .2 ? Math.max(0, t - T.repart) : 0, s = -Math.min(1.7 * z, .5 * 2.43 * q * q * z * .35); let P; Dc.vue(cx, cy, w, h, 1, () => { P = IN.pente(w, h, .6, py, a); D.groupe(t < b2 ? (t > b2 - .5 ? 1 - seg(t, b2 - .5, b2 - .2) : 1) : seg(t, b2 - .1, b2 + .15), () => Dy.traineau(...P(s), z, { rot: P.r })); });
      const r = Ph.rad(a), S = K * Math.sin(r), m = K * .14 * Math.cos(r), g = un(t, dbt(3) + 1), u = un(t, T.tenir), n = un(t, T.nulle), pr = un(t, T.repart), F = Math.min(S, m), ff = t < b2 - .2 ? f : seg(t, b2 - .1, b2 + .15); lab('v = 0', cx + P(s, 1.9)[0], cy + P(s, 1.9)[1] + (v ? .2 : .5), n * (1 - pr) * ff, '#dbe4ff', .6); if (t > b2) lab('v = 0', cx + P(s, 1.9)[0] + (v ? .6 : 1), cy + P(s, 1.9)[1] + (v ? .7 : 1.2), un(t, T.sept + .3), '#c4ecd2', .6);
      IN.fl(P, cx, cy, s - .1 * z, s - .1 * z - S, .34 * z, C.Fg, { al: g * ff, k: g }); const e = P(s - .1 * z - S / 2, .34 * z + .62); lab('mg sin θ', cx + e[0] - .3, cy + e[1] + .1, g * ff, '#e6dcfb', .48); IN.fl(P, cx, cy, s + .7 * z, s + .7 * z + F, .1 * z, C.Ff, { al: u * ff, k: u }); const d = P(s + .7 * z + F / 2, .1 * z + .75); lab('F~f~', cx + d[0], cy + d[1] + .1, u * ff, '#f0ddd2', .5);
      const j = un(t, T.condition - .5), tn = Math.tan(r); IN.jauge(v ? 0 : 7.6, v ? -3.3 : .1, v ? 9.4 : 7.6, .45, .14, tn, { al: j, p: un(t, T.condition), oui: v ? _('reste', 'stays') : _('reste', 'stays'), non: _('elle repart', 'it goes back down'), lim: _('μ~s~ = 0,14', 'μ~s~ = 0.14'), val: 'tan θ = ' + nb(tn, 2), size: .48 }); lab(Math.round(a) + '°', cx + w / 2 - 1.1, cy - h / 2 + .75, un(t, b2 + .2), '#ffffff', .56);
    },

    4(t) {
      const v = D.v, c = cadre(seg(t, T.haut + .3, T.haut + 1)), b1 = dbt(4, 1), m = T.val4 + .5, o = seg(t, m - .1, m + .25), i = seg(t, m + .25, m + .6);
      if (o < 1) D.groupe(1 - o, () => forces(t, c, 1)); if (i > 0) D.groupe(i, () => course(t, c, 1));
      Ph.feuille(c.X, c.Y, c.fw, c.fh, [[[{ t: 'F~rés~'.replace('rés', _('rés', 'net')), c: C.F, w: 800 }, ' = ', { t: 'mg sin θ', c: C.Fg }, ' − ', { t: 'F~f~', c: C.Ff }], un(t, T.haut + 1.5), v ? .54 : .56], [[{ t: 'a = g(sin θ − μ~k~ cos θ)', c: C.a, w: 800 }], un(t, b1 + .6), v ? .56 : .58, .2], [[{ t: _('a = 2,4 m/s²', 'a = 2.4 m/s²'), c: C.a, w: 800 }], un(t, T.val4), .78, .2]], { e: v ? .3 : .5, al: un(t, T.haut + 1.2) });
    },

    5(t) {
      const v = D.v, a = dbt(5) + .5, q = t < T.raide + .4 ? L(0, IN.t1, lin(t, a, T.raide + .4)) : L(IN.t1, IN.t1 + IN.t2, lin(t, T.raide + .8, T.douce + .7)), e0 = IN.t1 + IN.t2, rj = t > dbt(5, 1) + .3 ? Math.min(e0, mod((t - dbt(5, 1) - .3) * 1.05, e0 + .9)) : q, w = v ? 10.9 : 9.4, h = v ? 3.9 : 8.1, cx = v ? 0 : -7.2, cy = v ? 3.75 : 0; Dc.vue(cx, cy, w, h, 1, () => trajet(w, h, rj, { z: v ? .74 : .86, px: v ? -2.8 : -3.0, py: v ? -1.0 : -1.4, chaud: un(t, T.chaleur) }));
      const G = Dc.graphe({ x: v ? .5 : 5.0, y: v ? -2.2 : -.1, w: v ? 8.8 : 12.4, h: v ? 6.0 : 7.0, xmin: 0, xmax: 4.9, ymin: -7.4, ymax: 9.4, xs: [1, 2, 3, 4], ys: [-6, -4, -2, 0, 2, 4, 6, 8], fx: x => String(x), xt: 't (s)', yt: 'v (m/s)', size: v ? .42 : .48 }), V = x => x < IN.t1 ? IN.V - IN.up * x : -IN.dn * (x - IN.t1), e = IN.t1 + IN.t2, r = un(t, T.aires, .6), g = un(t, T.large), s = un(t, T.six); G.axes(1);
      if (r > 0) { D.ligne([G.P(0, 0), G.P(0, 8), G.P(IN.t1, 0)], C.v, 0, .20 * r, { ferme: 1, plein: C.v }); D.ligne([G.P(IN.t1, 0), G.P(e, 0), G.P(e, V(e))], C.a, 0, .24 * r, { ferme: 1, plein: C.a }); lab(_('7,5 m', '7.5 m'), G.X(.58), G.Y(1.9), r, '#dbe4ff', v ? .46 : .54); lab(_('7,5 m', '7.5 m'), G.X(3.6), G.Y(-2.5), r, '#ffe0cc', v ? .46 : .54); }
      G.trace(V, C.v, Math.min(q, IN.t1), 1, { w: .15 }); if (q > IN.t1) G.trace([[IN.t1, 0], [e, V(e)]], C.a, q, 1, { w: .15 }); 
      lab(_('montée', 'up'), G.X(1.55), G.Y(5.2), un(t, T.raide) * (1 - g), '#ffffff', .5); lab(_('descente', 'down'), G.X(2.55), G.Y(-4.6), un(t, T.douce) * (1 - g), '#ffffff', .5); if (g > 0) { const y1 = G.Y(-2.5), y2 = G.Y(1.4); Dc.cote(G.X(0), y1, G.X(IN.t1), y1, _('1,9 s', '1.9 s'), g, { c: C.v, size: .5 }); Dc.cote(G.X(IN.t1), y2, G.X(e), y2, _('2,5 s', '2.5 s'), g, { c: C.a, size: .5 }); }
      if (s > 0) { D.ring(...G.P(0, 8), .26, s, C.v, .09); D.ring(...G.P(e, V(e)), .26, s, C.a, .09); lab(_('8,0 m/s', '8.0 m/s'), G.X(0) + (v ? 1.6 : 1.8), G.Y(8), s, '#dbe4ff', .54); lab(_('6,0 m/s', '6.0 m/s'), G.X(e) - (v ? 1.6 : 1.8), G.Y(-6.3), s, '#ffe0cc', .54); } D.ball_(G.P(rj, V(Math.min(rj, e))), .15, '#23222e', 1);
    },

    6(t) {
      const v = D.v, b1 = dbt(6, 1), b2 = dbt(6, 2), b3 = dbt(6, 3), W = 2 * D.bords.r + .2, H = D.bords.h - D.bords.b + .2, z = v ? .52 : .82, A = 1 - seg(t, b1 - .3, b1), B = seg(t, b1 - .05, b1 + .3) * (1 - seg(t, b2 - .3, b2)), E = seg(t, b2 - .05, b2 + .3) * (1 - seg(t, b3 - .3, b3)), F = seg(t, b3 - .05, b3 + .3);
      if (A > 0) D.groupe(A, () => {
        const q = t - dbt(6), dx = q * 7.5, a = -6, r = Ph.rad(a), y0 = v ? -1.6 : -1.7, P = s => [s * Math.cos(r), y0 + s * Math.sin(r)], X = W / 2 + .4; IN.montagnes(W, H, dx * .8, v ? -1.2 : -.6); for (let i = 0; i < 6; i++) { const s = mod(i * 5.3 - dx * .75, 31.8) - 15.9; Dc.sapin(P(s)[0], P(s)[1] + .25, v ? .30 : .36, { h: 6 }); } D.ligne([P(-X), P(X), [X, -H], [-X, -H]], '#6f8f6a', 0, 1, { ferme: 1, plein: '#6f8f6a' }); D.ligne([P(-X), P(X), [P(X)[0], P(X)[1] - 1.1], [P(-X)[0], P(-X)[1] - 1.1]], '#5a5f6e', 0, 1, { ferme: 1, plein: '#5a5f6e' }); for (let i = 0; i < 12; i++) { const s = mod(i * 2.9 - dx, 34.8) - 17.4; D.ligne([[P(s)[0], P(s)[1] - .55], [P(s + 1.3)[0], P(s + 1.3)[1] - .55]], '#ffd23f', .1, 1); }
        const c = P(v ? -.4 : -1.8), f = un(t, T.freins, .8); Dc.camion(c[0], c[1] - .15, z, { rot: r, ombre: 0, dx: q * 9 }); for (const w of [-6.4, -4.9, 2.6, 6.3]) { const u = [c[0] + w * z * Math.cos(r), c[1] - .15 + w * z * Math.sin(r) + .5 * z]; D.ball_(u, .36 * z, '#ff5a2a', f * (.55 + .2 * Math.sin(t * 9 + w))); for (let i = 0; i < 5; i++) { const k = mod(t * .9 + i * .2, 1); D.ball_([u[0] - k * 2.6, u[1] + .2 + k * 1.3], (.16 + .5 * k) * (v ? .8 : 1), '#b9bec9', f * .5 * (1 - k)); } }
        const s = un(t, T.lit, .5), sx = v ? 2.6 : 8.2, sy = v ? 3.7 : 1.9; if (s > 0) D.groupe(s, () => { D.plaque(sx, sy - 1.9, .16, 2.6, '#8d96a8', 1, 0); D.plaque(sx, sy, 4.6, 2.3, '#1b1a24', 1, .18); D.plaque(sx, sy, 4.4, 2.1, '#ffcf24', 1, .14); D.big(_('LIT D’ARRÊT', 'RUNAWAY LANE').replace('LIT D’ARRÊT', 'Lit d’arrêt').replace('RUNAWAY LANE', 'Runaway lane'), sx, sy + .5, .52, 1, { w: 800, c: '#1b1a24', note: false }); D.big('500 m', sx, sy - .4, .66, 1, { w: 800, c: '#1b1a24', note: false }); });
      });
      if (B > 0) D.groupe(B, () => voie(t, W, H, 0, b1, z, 0));
      if (E > 0) D.groupe(E, () => {
        /* the two lanes, to scale: 350 m of asphalt, 110 m of gravel */
        const k = v ? 9.4 / 360 : 20.6 / 360, x0 = v ? -5.0 : -10.6, r = Ph.rad(5.7), R = [[353, 1.092, '#6b7080', _('asphalte', 'asphalt'), T.asphalte, v ? 1.1 : .75, _('350 m', '350 m')], [113, 3.413, '#c2b8a6', _('gravier', 'gravel'), T.gravier, v ? -4.0 : -3.7, _('110 m', '110 m')]]; D.plaque(0, 0, W, H, '#eaf0fb', 1, 0);
        R.forEach(([d, a, c, n, at_, y, s], i) => { const on = 1, dur = 27.78 / a, q = lin(t, at_ - 1.6, at_ + .2) * dur, x = Math.min(d, 27.78 * q - a * q * q / 2), l = 360 * k, P = m => [x0 + m * k * Math.cos(r), y + m * k * Math.sin(r)], B_ = P(360); if (on <= 0) return; D.groupe(on, () => { D.ligne([P(0), B_, [B_[0], y - .7], [x0, y - .7]], c, 0, 1, { ferme: 1, plein: c }); if (i) for (let j = 0; j < 90; j++) D.ball_([P(j * 4 + 1)[0], P(j * 4 + 1)[1] - .1 - .16 * hasard(j)], .07, j % 2 ? '#a2977f' : '#ddd4c4', 1); D.ligne([P(0), P(x)], i ? C.d : C.F, .16, 1); Dc.camion(P(x)[0] - .0, P(x)[1] + .06, v ? .10 : .16, { rot: r, ombre: 0, dx: x }); D.big(n, x0 + .1, y + (v ? 2.6 : 2.2), .6, 1, { al: 'left', w: 750, c: '#3d4560' }); const f = un(t, at_ + .2); lab(s, P(d)[0] - (i ? (v ? -2.35 : -2.4) : v ? 1.5 : 2.6), P(d)[1] + (i ? .7 : v ? 1.25 : 1.3), f, i ? '#c4ecd2' : '#ffdcd9', .72); }); });
      });
      if (F > 0) D.groupe(F, () => { voie(t, W, H, 1, b3, z, v ? 1.9 : 1.45); const g = un(t, T.recule); D.plaque(0, D.bords.b + (v ? 2.05 : 1.85), v ? 10.8 : 14.6, v ? 3.7 : 3.4, '#ffffff', g, .2); IN.jauge(0, D.bords.b + (v ? 1.95 : 1.75), v ? 9.6 : 13.0, .4, .25, .10, { al: g, p: g, h: .7, size: .46, oui: _('il reste', 'it stays'), non: _('il recule', 'it rolls back'), lim: _('gravier : 0,25', 'gravel: 0.25'), val: _('tan θ = 0,10', 'tan θ = 0.10') }); });
    },

    bilan(t) {
      const v = D.v, w = v ? 10.9 : 11.4, h = v ? 5.4 : 7.4, z = v ? 1.9 : 2.3, K = v ? 5.4 : 6.6; [[v ? 0 : -5.95, v ? 2.95 : .3, _('montée : 1,9 s', 'up: 1.9 s'), T.ajoute, -1], [v ? 0 : 5.95, v ? -2.95 : .3, _('descente : 2,5 s', 'down: 2.5 s'), T.retient, 1]].forEach(([cx, cy, s, a, k]) => {
        const e = un(t, a), f = un(t, T.sens), g = un(t, T.coucheb) * (1 - e); let P; const q = k < 0 ? t * 1.6 : -t * 1.1; Dc.vue(cx, cy, w, h, 1, () => { P = IN.pente(w, h, .5, v ? -.9 : -1.0, 20, q, { m: k * 2 }); Dy.traineau(...P(0), z, { rot: P.r }); }); const [x, y] = P(0, .3 * z); for (const b of [P.r, P.r + Math.PI / 2]) D.arrow(cx + x - Math.cos(b) * .9, cy + y - Math.sin(b) * .9, cx + x + Math.cos(b) * 2.6, cy + y + Math.sin(b) * 2.0, g, '#3d4560', .07);
        IN.fl(P, cx, cy, k < 0 ? -.7 * z : .7 * z, (k < 0 ? -.7 : .7) * z + k * K * .094, .1 * z, C.Ff, { al: f, k: f, w: .24 }); const m = P((k < 0 ? -.7 : .7) * z + k * K * .06, .1 * z - .75); lab('F~f~', cx + m[0], cy + m[1] - .05, f, '#f0ddd2', .48); IN.fl(P, cx, cy, -.1 * z, -.1 * z - K * sn, .36 * z, C.Fg, { al: e, k: e, w: .22 }); const n = P(-.1 * z - K * sn / 2, .36 * z + .6); lab('mg sin θ', cx + n[0] - .3, cy + n[1] + .1, e, '#e6dcfb', .48); lab(s, cx, cy + h / 2 - .7, e, k < 0 ? '#dbe4ff' : '#ffe0cc', .56);
      });
    }
  };

  /* the sled close up with the forces along the slope; k = -1: going up, 1: coming down */
  function forces(t, c, k) {
    const v = D.v, z = v ? 2.1 : 2.8, K = v ? 6.2 : 8, n = k < 0 ? 2 : 4, b0 = dbt(n), py = v ? -1.3 : -1.3, q = t - b0 + 1, dx = k < 0 ? q * 2.4 : -q * 1.7; let P; Dc.vue(c.cx, c.cy, c.w, c.h, 1, () => { P = IN.pente(c.w, c.h, v ? .9 : 1.0, py, 20, dx); Dy.traineau(...P(0), z, { rot: P.r }); });
    const f = K * .1 * cs, S = K * sn, a = un(t, k < 0 ? T.bas : T.haut), g = un(t, k < 0 ? T.aussi : b0 + .6), m = k < 0 ? seg(t, T.ajoutent - .5, T.ajoutent + .4) : seg(t, dbt(4, 1) - .4, dbt(4, 1) + .5), r = k < 0 ? un(t, T.ajoutent + .7) : un(t, dbt(4, 1) + .8), h2 = v ? 2.0 : 2.7; const mv = P(0, h2 + .75); D.arrow(c.cx + mv[0], c.cy + mv[1], c.cx + mv[0] - k * 1.5 * cs, c.cy + mv[1] - k * 1.5 * sn, un(t, b0 + .5) * (1 - m), C.v, .14); lab(k < 0 ? _('elle monte', 'going up') : _('elle descend', 'coming down'), c.cx + mv[0] + (k < 0 ? -1.5 : 1.7), c.cy + mv[1] + (k < 0 ? .25 : .35), un(t, b0 + .5) * (1 - m), '#dbe4ff', .48);
    const s0 = k < 0 ? -.68 * z : .68 * z; IN.fl(P, c.cx, c.cy, s0, s0 + k * f, .1 * z, C.Ff, { al: a, k: a }); const e = P(s0 + k * f * .7, .1 * z - .8); lab('F~f~', c.cx + e[0], c.cy + e[1], a, '#f0ddd2', .5); IN.fl(P, c.cx, c.cy, -.1 * z, -.1 * z - S, .34 * z, C.Fg, { al: g, k: g }); const d = P(-.1 * z - S * .62, .34 * z + .62); lab('mg sin θ', c.cx + d[0] - .3, c.cy + d[1] + .1, g * (1 - m), '#e6dcfb', .48);
    /* the sum, above the sled */
    if (m > 0) { const H = L(.34 * z, h2, m), s1 = -.1 * z - S, hf = L(.1 * z, h2, m), sf = L(s0, s1, m); IN.fl(P, c.cx, c.cy, -.1 * z, s1, H, C.Fg, { al: m }); IN.fl(P, c.cx, c.cy, sf, sf + k * f, hf + (k > 0 ? .3 * m : 0), C.Ff, { al: m }); IN.fl(P, c.cx, c.cy, -.1 * z, s1 + k * f, h2 - .62, C.F, { al: r, k: r, w: .28 }); const u = P(-.1 * z - S * .55, h2 + .75); lab(_('F~rés~', 'F~net~'), c.cx + u[0] - .2, c.cy + u[1], r, '#ffdcd9', .54); }
  }
  /* the trip up (k = 0) or down (k = 1) with a stopwatch */
  function course(t, c, k) {
    const v = D.v, fin = k ? T.temps4 : T.temps2, dur = k ? IN.t2 : IN.t1, dep = Math.max(k ? T.val4 + 1.1 : dbt(2, 2) + .3, fin - dur), q = cl((t - dep) / (fin - dep)) * dur; let R; Dc.vue(c.cx, c.cy, c.w, c.h, 1, () => { R = trajet(c.w, c.h, k ? IN.t1 + q : q, { px: v ? -3.1 : -3.9, py: v ? -1.7 : -2.0, qui: 0 }); }); const w = v ? .8 : 1.0; Dc.chrono(c.cx - c.w / 2 + (v ? 1.7 : 2.0), c.cy + c.h / 2 - (v ? 1.5 : 1.9), w, q); lab(nb(dur) + ' s', c.cx - c.w / 2 + (v ? 3.9 : 4.6), c.cy + c.h / 2 - (v ? 1.4 : 1.8), un(t, fin + .1), k ? '#ffe0cc' : '#dbe4ff', .64);
    const m = k ? 1 : un(t, T.dist), a = R.P(0, -.55), b = R.P(IN.d * R.z, -.55); Dc.cote(c.cx + a[0], c.cy + a[1], c.cx + b[0], c.cy + b[1], _('7,5 m', '7.5 m'), m, { size: .52 });
  }
  /* a truck on the gravel lane; k = 1: at rest */
  function voie(t, W, H, k, b, z, up) {
    const v = D.v, a = 5.7, q = k ? 9 : t - b, fin = dbt(6, 2) - b - .6, V0 = 9, D_ = V0 * fin / 2, u = cl(q / fin), dx = k ? 0 : V0 * q * (1 - .5 * u) - (q > fin ? V0 * (q - fin) * (1 - .5 * u) : 0), s = k ? D_ : Math.min(D_, dx), vit = k ? 0 : V0 * (1 - u), y0 = (v ? -1.7 : -1.9) + up; IN.montagnes(W, H, 40 + s * .5, (v ? -1.4 : -.8) + up); const r = Ph.rad(a), P0 = m => [m * Math.cos(r), y0 + m * Math.sin(r)]; for (let i = 0; i < 6; i++) { const m = mod(i * 5.3 - s * .8, 31.8) - 15.9; Dc.sapin(P0(m)[0], P0(m)[1] + .1, v ? .30 : .36, { h: 6 }); }
    const e = k ? 1 : seg(t, T.enfoncent - .8, T.enfoncent + .2), P = IN.gravier(W, H, 0, y0, a, s), c = P(v ? -.3 : -1.0, -.42 * z * e); Dc.camion(c[0], c[1], z, { rot: r, ombre: 0, dx: s / z }); IN.gravierDevant(W, y0, a, s, v ? 4.6 : 7.6, v ? -.3 : -1.0); if (vit > .5) for (const w of [-6.4, 2.6, 6.3]) for (let i = 0; i < 7; i++) { const f = mod(t * 1.5 + i * .143 + w, 1), g = P((v ? -.3 : -1.0) + w * z - .3 - f * (1 + hasard(i) * 1.6), .1 + 3.2 * f * (1 - f) * (.5 + hasard(i + 5))); D.ball_(g, .10, i % 2 ? '#a2977f' : '#d8cfbf', e * vit / V0); }
    if (!k) { const m = un(t, T.monte), A = [v ? -4.6 : -9.6, y0 - (v ? 2.3 : 1.55)]; D.plaque(A[0] + (v ? 1.6 : 1.8), A[1] + .1, v ? 4.6 : 5.2, 1.3, '#ffffff', m * .92, .14); D.ligne([A, [A[0] + (v ? 2.6 : 3.0), A[1]]], '#3d4560', .05, m, { tirets: 1 }); D.ligne([A, [A[0] + (v ? 2.6 : 3.0) * 1.0, A[1] + (v ? 2.6 : 3.0) * Math.tan(r)]], '#3d4560', .09, m); D.big(_('5,7°', '5.7°'), A[0] + (v ? 3.2 : 3.6), A[1] + .12, .48, m, { w: 700 }); }
  }
}
/* the pebbles in front of the wheels */
IN.gravierDevant = (W, y0, a, dx, demi, m) => { const r = Ph.rad(a), P = (s, h) => [s * Math.cos(r) - h * Math.sin(r), y0 + s * Math.sin(r) + h * Math.cos(r)], n = Math.ceil((W + 2) / .34); for (let i = 0; i < n; i++) { const s = mod(i * .34 - dx, n * .34) - n * .17; if (Math.abs(s - m) < demi) D.ball_(P(s, -.14 + .1 * hasard(i)), .17 + .04 * hasard(i + 7), ['#d8cfbf', '#b3a891', '#c9bfad', '#a2977f'][i % 4], 1); } };
const PLANCHES = {};
