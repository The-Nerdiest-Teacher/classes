/* the train speeds up at 2.0 m/s²: tan θ = 2.0 ÷ 9.8, θ = 11.5° */
const PO_ = '#b07a00';
const RE = {
  a: 2, th: 11.54,
  /* a damped swing from 0 to 1, s = seconds since the start */
  osc(s, w = 4.4, k = 1) { return s <= 0 ? 0 : 1 - Math.exp(-k * s) * Math.cos(w * s); },
  /* the country behind the rails; y = the rail, cam = metres travelled by the camera, o.quai = height of the platform's edge */
  pays(y, z, cam, W, o = {}) {
    D.plaque(0, 0, W, 40, '#dcebfa', 1, 0);
    for (const [k, c, h, s] of [[.08, '#c3d6ea', 3.0, .30], [.22, '#a9cba0', 1.5, .42]]) { const P = []; for (let i = 0; i <= 60; i++) { const x = -W / 2 + i * W / 60, q = (x / z + cam * k) * s; P.push([x, y + h * z * (1 + .35 * Math.sin(q) + .2 * Math.sin(q * 2.4 + 1))]); } D.ligne([...P, [W / 2, y - 30], [-W / 2, y - 30]], c, 0, 1, { ferme: 1, plein: c }); }
    D.plaque(0, y - .12 * z - 10, W, 20, '#8fbd86', 1, 0); D.plaque(0, y - .22 * z, W, .44 * z, '#9a8f7c', 1, 0); const p = .65 * z, n = Math.ceil(W / p) + 2; for (let i = 0; i < n; i++) D.plaque(mod(i * p - cam * z, n * p) - W / 2 - p, y - .1 * z, .3 * z, .13 * z, '#6d5a43', 1, .01); D.ligne([[-W / 2, y - .03], [W / 2, y - .03]], '#59607a', Math.max(.06, .07 * z), 1);
    if (o.quai != null) { D.plaque(0, o.quai - 10, W, 20, '#c3c9d5', 1, 0); D.plaque(0, o.quai - .09, W, .18, '#ffd23f', 1, 0); }
  },
  bille(x, y, r) { D.ball_([x, y], r, '#e86400', 1); D.ball_([x - r * .3, y + r * .3], r * .3, '#ffb27a', 1); }
};

function creerFilm({ at, SC, _, LG }) {
  const T = {
    train: at(0, 0, 'train'), bruit: at(0, 0, 'bruit'), roule: at(0, 1, 'roule'), accelere0: at(0, 1, 'accelere'),
    referentiel: at(1, 0, 'referentiel'), quai: at(1, 0, 'quai'), droit: at(1, 1, 'droit'), parabole: at(1, 1, 'parabole'), meme: at(1, 2, 'meme'), neuf: at(1, 2, 'neuf'),
    marche: at(2, 0, 'marche'), somme: at(2, 0, 'somme'), indices: at(2, 1, 'indices'), sol: at(2, 1, 'sol'), face: at(2, 2, 'face'), quarante: at(2, 2, 'quarante'),
    reste: at(3, 0, 'reste'), droite: at(3, 0, 'droite'), inertiel: at(3, 1, 'inertiel'), experience: at(3, 1, 'experience'),
    deux: at(4, 0, 'deux'), recule: at(4, 0, 'recule'), quai4: at(4, 1, 'quai'), avance: at(4, 1, 'avance'),
    arriere: at(5, 0, 'arriere'), tension: at(5, 0, 'tension'), hor: at(5, 1, 'horizontale'), ver: at(5, 1, 'verticale'), tan: at(5, 2, 'tan'), onze: at(5, 2, 'onze'), masse: at(5, 2, 'masse'),
    dedans: at(6, 0, 'dedans'), annulent: at(6, 0, 'annulent'), force: at(6, 1, 'force'), equilibre: at(6, 1, 'equilibre'), reaction: at(6, 2, 'reaction'), existe: at(6, 2, 'existe'),
    helium: at(7, 0, 'helium'), avant: at(7, 0, 'avant'), tasse: at(7, 1, 'tasse'), pousse: at(7, 1, 'pousse'), tourne: at(7, 2, 'tourne'), penche: at(7, 2, 'penche'),
    relatives: at('bilan', 0, 'relatives'), vraies: at('bilan', 0, 'vraies'), dit: at('bilan', 1, 'dit'), fictives: at('bilan', 1, 'fictives')
  };
  const C = Dc.C, lab = Dc.lab, vu = Dc.vu, dbt = (n, i = 0) => SC[n].beats[i].t0, un = (t, a, d = .4) => seg(t, a - d / 2, a + d / 2), nb = (q, d = 1) => Dc.nb(q, d), OR = '#ffe0cc', BL = '#dbe4ff', FI = '#c9187a', S = _('S', 'G');
  const cadre = (g = 1) => D.v ? { w: 10.9, h: L(8.8, 5.9, g), cx: 0, cy: L(0, 2.7, g), X: 0, Y: -3.1, fw: 10.9, fh: 5.0 } : { w: L(16.6, 12.4, g), h: 8.1, cx: L(0, -5.7, g), cy: 0, X: 6.35, Y: 0, fw: 10.4, fh: 6.6 };

  return {
    0(t) {
      const v = D.v, r = salle(t, { qui: v ? -1.9 : -4.1, bille: v ? 1.3 : 1.2, lampe: v ? .1 : -.6 }), a = un(t, T.roule), b = un(t, T.accelere0); r.rideaux();
      lab(_('v =\u00a0?', 'v = ?'), v ? -2.2 : r.x(1.2), v ? 4.2 : r.y(1.45), a, BL, v ? .9 : .95); lab(_('a =\u00a0?', 'a = ?'), v ? 2.2 : r.x(3.1), v ? 4.2 : r.y(1.45), b, OR, v ? .9 : .95);
    },

    1(t) {
      const v = D.v, b1 = dbt(1, 1), A = 1 - seg(t, b1 - .5, b1 - .1), B = seg(t, b1 - .15, b1 + .3), W = 2 * D.bords.r + .2;
      if (A > 0) D.groupe(A, () => {
        const z = v ? 1.12 : 1.55, l = v ? 6.4 : 9, y = v ? .5 : -.75, r = y - 1.1 * z, q = r - (v ? .75 : .35), X = (v ? -.1 : -1.0) + (t - dbt(1)) * (v ? .22 : .36), zp = v ? 1.9 : 1.7, xp = v ? -3.2 : -10.0, yp = v ? -4.9 : -3.85; RE.pays(r, z, 0, W, { quai: q }); Dy.voiture(X, y, z, { l, rideau: 0, dx: X / z, sieges: [[v ? -1.9 : -3.0, 1], [v ? 1.6 : 2.4, 1]] }); Dc.perso(X + .1 * z, y + .07 * z, z, { pose: 'debout', qui: 1, ombre: 0 }); Dc.perso(xp, yp, zp, { pose: 'debout', qui: 6 });
        const g = un(t, T.referentiel + .5), k = un(t, T.quai), O = [X - (l / 2 - .25) * z, y + .1 * z], Q = v ? [-5.0, -5.2] : [-11.3, -4.0]; axes(...O, v ? 2.3 : 3.3, v ? 2.1 : 2.9, C.v, g); axes(...Q, v ? 4.4 : 4.0, v ? 3.6 : 3.1, '#a03c10', k); lab(_('par rapport au train', 'relative to the train'), X, y + 2.5 * z + .65, g, BL, v ? .52 : .6); lab(_('par rapport au quai', 'relative to the platform'), v ? 1.9 : -3.0, v ? -4.35 : -3.72, k, OR, v ? .52 : .6);
      });
      if (B > 0) D.groupe(B, () => {
        const w = v ? 10.9 : 23.6, h = v ? 5.6 : 4.02, z = v ? .84 : .98, l = v ? 7.4 : 9, k = .22, t1 = T.droit - .5, t2 = T.parabole - 1.3, Tf = Math.sqrt(1.6 / 4.9), yy = v ? 2.92 : 2.1, y = v ? -.55 : -.62, xb = .62, r = v ? .17 : .18, G = un(t, T.meme), N9 = un(t, T.neuf);
        const chute = s => y + (Math.max(.0, 1.6 - 4.9 * s * s) + .07) * z + r, qui = (X, s) => Dc.perso(X, y + .07 * z, z, { pose: 'debout', qui: 1, ombre: 0, mains: [[.52, 1.60], [.50, 1.58]] });
        for (const bas of [0, 1]) Dc.vue(0, bas ? -yy : yy, w, h, 1, () => {
          const s0 = bas ? t2 : t1, s = Math.max(0, (t - s0) * k), sf = Math.min(s, Tf), Xs = -5.7 * z - xb * z, cam = 20 * k * (t - b1), X = bas ? Xs + 20 * k * (t - s0) * z : 0, xg = q => bas ? Xs + xb * z + 20 * q * z : xb * z; RE.pays(y - 1.1 * z, z, bas ? 0 : cam, w, bas ? { quai: y - 1.1 * z - (v ? .7 : .25) } : {});
          if (Math.abs(X) < w / 2 + l * z / 2 + .5) { Dy.voiture(X, y, z, { l, rideau: 0, dx: bas ? X / z : cam, sieges: [[-l / 2 + 1.1, 1], [l / 2 - 1.6, 1]] }); qui(X, s); }
          if (s > 0) for (let i = 0; i <= 6; i++) { const q = i * Tf / 6; if (q > sf + 1e-6) break; D.ball_([xg(q), chute(q)], r * .8, '#e86400', .38); }
          if (bas && s > 0) D.ligne(Array.from({ length: 30 }, (_, i) => { const q = sf * i / 29; return [xg(q), chute(q)]; }), '#e86400', .07, .8); const xx = bas && s > Tf ? xg(Tf) + (s - Tf) * 20 * z : xg(sf); RE.bille(xx, chute(sf), r);
          if (bas) Dc.perso(v ? -4.6 : -10.8, -h / 2 + (v ? .25 : .06), z * (v ? 1.35 : 1.12), { pose: 'debout', qui: 6 });
          const q = Tf * (bas ? 3 : 3) / 6; if (G > 0) { Dc.vec(xg(q), chute(q), 0, -(v ? 1.1 : 1.15), C.a, { al: G, k: G, w: .2 }); lab(_('9,8 m/s²', '9.8 m/s²'), xg(q) + (v ? 1.35 : 1.55), chute(q) - (v ? .6 : .55), N9, OR, v ? .48 : .54); }
          lab(bas ? _('vu du quai', 'from the platform') : _('vu du train', 'from the train'), v ? (bas ? 3.2 : 0) : (bas ? -9.4 : -9.3), h / 2 - .5, 1, bas ? OR : BL, v ? .5 : .56);
        });
      });
    },

    2(t) {
      const v = D.v, b2 = dbt(2, 2), A = 1 - seg(t, b2 - .5, b2 - .1), B = seg(t, b2 - .15, b2 + .3);
      if (A > 0) D.groupe(A, () => {
        const w = v ? 10.9 : 23.6, h = v ? 5.0 : 4.7, z = v ? 1.02 : 1.2, l = v ? 8.4 : 13, yy = v ? 3.2 : 1.75, y = v ? -.75 : -.72, cam = 5 * (t - dbt(2)), g = seg(t, dbt(2, 1) - .3, dbt(2, 1) + .9), p = (t - dbt(2)) * .52, px = Math.min(l / 2 - 1.2, -l / 2 + 1.4 + (t - dbt(2)) * .42);
        Dc.vue(0, yy, w, h, 1, () => { RE.pays(y - 1.1 * z, z, cam, w); Dy.voiture(0, y, z, { l, rideau: 0, dx: cam }); Dc.perso(px * z, y + .07 * z, z, { pose: 'marche', p: px < l / 2 - 1.25 ? p : 0, qui: 3, ombre: 0 }); });
        const k = v ? .38 : .40, L1 = 20 * k, L2 = 1.5 * k, xc = v ? 0 : L(0, -7.5, g), x0 = xc - 21.5 * k / 2, y1 = v ? L(-1.0, -.35, g) : -2.0, y2 = v ? L(-3.2, -2.1, g) : -3.35, m = un(t, T.marche + .2), s = un(t, T.somme); Dc.vec(x0, y1, L1, 0, C.v, { w: .2 }); lab('v⃗~T' + S + '~ = 20 m/s', x0 + L1 * .42, y1 + .62, 1, BL, v ? .5 : .54); D.ring(x0 + L1 + L2 / 2, y1, .55, bump(t, T.marche - .1, T.marche + 2.4), '#e86400', .09); Dc.vec(x0 + L1, y1, L2, 0, '#12a0c8', { al: m, k: m, w: .2 }); lab(_('v⃗~PT~ = 1,5 m/s', 'v⃗~PT~ = 1.5 m/s'), v ? 3.6 : x0 + L1 + L2 + 2.0, v ? y1 - .68 : y1 + .1, m, '#d3f0f8', v ? .5 : .54); D.ligne([[x0, y1 - .25], [x0, y2 + .2]], '#8d96a8', .05, s, { tirets: 1 }); D.ligne([[x0 + L1 + L2, y1 - .25], [x0 + L1 + L2, y2 + .2]], '#8d96a8', .05, s, { tirets: 1 }); Dc.vec(x0, y2, (L1 + L2) * s, 0, C.v, { al: s, k: s, w: .28 }); lab(_('v⃗~PS~ = 21,5 m/s', 'v⃗~PG~ = 21.5 m/s'), x0 + L1 * .42, y2 + (v ? -.66 : .66), s, BL, v ? .56 : .6);
        if (g > .3) { const al = seg(t, dbt(2, 1) + .5, dbt(2, 1) + 1), X = v ? 0 : 6.35, Y = v ? -4.45 : -2.55, e = v ? .92 : 1.0, i = un(t, T.indices), f = un(t, T.sol); D.plaque(X, Y, v ? 10.9 : 10.7, v ? 2.35 : 2.9, '#ffffff', al, .25); const y0 = Y + .2, xs = [-3.95, -.35, 3.15].map(q => X + q * e); terme('P', S, xs[0], y0, e, al, FI, '#7a4b22', f); D.big('=', X - 1.95 * e, y0, .9 * e, al, { w: 700 }); terme('P', 'T', xs[1], y0, e, al, FI, C.d, i); D.big('+', X + 1.6 * e, y0, .9 * e, al, { w: 700 }); terme('T', S, xs[2], y0, e, al, C.d, '#7a4b22', i, 1); const a0 = xs[1] + .98 * e, a1 = xs[2] + .50 * e, q = y0 - .72 * e; D.ligne([[a0, q + .1], [a0, q - .22], [a1, q - .22], [a1, q + .1]], C.d, .07, i); lab(_('même lettre', 'same letter'), (a0 + a1) / 2, q - .28, i, '#c4ecd2', v ? .42 : .44); }
      });
      if (B > 0) D.groupe(B, () => {
        const w = v ? 10.9 : 23.6, h = v ? 5.6 : 4.02, yy = v ? 2.92 : 2.1, z = v ? .135 : .23, q = v ? .036 : .062, u = t - b2, tq = T.quarante - b2, k = v ? .075 : .11, y = v ? -1.35 : -1.3;
        for (const bas of [0, 1]) Dc.vue(0, bas ? -yy : yy, w, h, 1, () => {
          const R = bas ? 20 * q * (u - tq) : 0, x1 = (v ? -.2 : -.4) + 20 * q * (u - tq) - R, x2 = (v ? .4 : 1.0) - 25 * q * (u - tq) - R, L_ = 38.6 * z; paysage(y, z, R / z, w); const y2 = y + (v ? .55 : .75); D.plaque(0, y2 - .1, w, .16, '#9a8f7c', 1, 0); D.ligne([[-w / 2, y2 - .02], [w / 2, y2 - .02]], '#59607a', .05, 1); Dc.train(x2, y2, z * .94, { c: '#d8322a', n: 1, sens: -1, d: 0 }); D.plaque(0, y - .12, w, .2, '#9a8f7c', 1, 0); D.ligne([[-w / 2, y - .02], [w / 2, y - .02]], '#59607a', .06, 1); Dc.train(x1, y, z, { c: '#12884f', n: 1, d: 0 });
          const ya = y + (v ? 1.9 : 2.35), c1 = Math.max(-w / 2 + (v ? 1.6 : 6.4), Math.min(w / 2 - 1.6, x1 - L_ / 2)), c2 = Math.max(-w / 2 + (bas ? 45 * k / 2 + .4 : 1.6), Math.min(w / 2 - (bas ? 45 * k / 2 + .4 : 1.6), x2 + L_ / 2)), f = bas ? un(t, T.quarante - .3) : un(t, T.face);
          if (!bas) { Dc.vec(c1 - 10 * k, ya, 20 * k, 0, C.v, { w: .2 }); lab('20 m/s', c1, ya + (v ? .55 : .52), 1, BL, v ? .46 : .52); } else lab(_('immobile', 'at rest'), c1, ya, un(t, b2 + .5), '#ffffff', v ? .46 : .52); if (f > 0) { const m = bas ? 45 : 25, dy = v ? 1.15 : 0; Dc.vec(c2 + m * k / 2, ya + dy, -m * k, 0, bas ? C.F : C.v, { al: f, k: f, w: .22 }); lab(m + ' m/s', c2, ya + dy + (v ? .55 : .52), f, bas ? '#ffdcd9' : BL, v ? .5 : .56); }
          lab(bas ? _('vu de ton train', 'from your train') : _('vu du sol', 'from the ground'), v ? (bas ? -3.3 : -3.8) : (bas ? -9.0 : -9.6), h / 2 - .45, 1, bas ? BL : OR, v ? .48 : .54);
        });
      });
    },

    3(t) {
      const v = D.v, b1 = dbt(3, 1), A = 1 - seg(t, b1 - .5, b1 - .1), B = seg(t, b1 - .15, b1 + .3);
      if (A > 0) D.groupe(A, () => { const r = salle(t, { qui: v ? -1.9 : -4.1, bille: v ? 1.3 : 1.2, lampe: v ? .1 : -.6 }), g = un(t, T.reste), k = un(t, T.droite); D.ring(r.x(v ? 1.3 : 1.2), r.y(.07) + r.rb, .5, g * (1 - .5 * k), '#e86400', .09); lab(_('immobile', 'at rest'), r.x(v ? 1.3 : 1.2) + (v ? 0 : 2.0), r.y(.07) + (v ? 1.3 : .45), g, OR, v ? .56 : .62); const xl = r.x(v ? .1 : -.6); D.ligne([[xl, r.y(2.28)], [xl, r.y(1.0)]], '#12884f', .08, k, { tirets: 1 }); D.ring(...r.L, .75, bump(t, T.droite, T.droite + 1.6), '#12884f', .09); lab(_('v constante', 'constant v'), v ? 0 : r.x(2.4), v ? 4.2 : r.y(1.45), un(t, dbt(3) + .8), BL, v ? .7 : .72); r.rideaux(); });
      if (B > 0) D.groupe(B, () => {
        const w = v ? 10.9 : 23.6, h = v ? 5.6 : 4.02, yy = v ? 2.92 : 2.1, z = v ? .98 : 1.2, l = v ? 7.4 : 14, y = v ? -1.0 : -.98;
        for (const bas of [0, 1]) Dc.vue(0, bas ? -yy : yy, w, h, 1, () => {
          const cam = bas ? 12 * (t - b1) : 0, p = mod((t - b1) / 1.5, 1), H = p < .72 ? 1.18 + 4.9 * .60 * (p / .72) * (1 - p / .72) * .42 : 1.18; RE.pays(y - 1.1 * z, z, cam, w); Dy.voiture(0, y, z, { l, rideau: 0, dx: cam, sieges: [[-l / 2 + 1.1, 1], [l / 2 - 1.6, 1]] }); const xl = (v ? 1.55 : 2.6) * z; Dy.lampe(xl, y + 2.3 * z, z, .75, 0); Dc.perso(-.7 * z, y + .07 * z, z, { pose: 'debout', qui: 1, ombre: 0, mains: [[.42, 1.10], [.40, 1.08]] }); RE.bille(-.7 * z + .44 * z, y + (H + .07 + .08) * z, .15 * z * (v ? 1 : .9)); D.ring(-.7 * z + .44 * z, y + 1.55 * z, .85 * z, bump(t, T.experience, T.experience + 2.4), '#e86400', .08);
          lab(bas ? '200 km/h' : '0 km/h', v ? -3.7 : -9.6, h / 2 - .5, 1, BL, v ? .5 : .56); lab(_('inertiel', 'inertial'), v ? 3.7 : 9.6, h / 2 - .5, un(t, T.inertiel), '#c4ecd2', v ? .5 : .56);
        });
      });
    },

    4(t) {
      const v = D.v, b1 = dbt(4, 1), A = 1 - seg(t, b1 - .5, b1 - .1), B = seg(t, b1 - .15, b1 + .3), W = 2 * D.bords.r + .2;
      if (A > 0) D.groupe(A, () => { const t0 = T.deux - .5, u = Math.max(0, t - t0), xb0 = v ? 1.3 : 1.2, mur = v ? -1.02 : -3.2, x = Math.max(mur, xb0 - .5 * (RE.a * 5 / 7) * u * u * .75), r = salle(t, { qui: v ? -1.9 : -4.1, bille: x, lampe: v ? .1 : -.6, th: RE.th * RE.osc(u) }), g = un(t, t0 + .3), k = un(t, T.recule); r.rideaux(); const xa = v ? 0 : r.x(2.0), ya = v ? 4.5 : r.y(1.45); lab(_('a = 2,0 m/s²', 'a = 2.0 m/s²'), xa, ya, g, OR, v ? .7 : .74); D.arrow(xa - (v ? 1.6 : 1.9), ya - (v ? .95 : .85), xa - (v ? 1.6 : 1.9) + (v ? 3.2 : 3.8) * g, ya - (v ? .95 : .85), g, C.a, .22); lab(_('aucune force?', 'no force?'), r.x(x) + (v ? 2.1 : 2.6), r.y(.07) + (v ? .35 : .35), k, '#ffffff', v ? .52 : .6); });
      if (B > 0) D.groupe(B, () => {
        const z = v ? .92 : 1.32, l = v ? 7 : 9, y = v ? .1 : -.55, r = y - 1.1 * z, q = r - (v ? .8 : .45), t0 = T.quai4 + .5, t1 = T.avance + 1.0, xb = v ? .9 : 1.5, mur = -l / 2 + .34, sf = Math.sqrt(2 * (xb - mur) / (RE.a * 5 / 7)), s = sf * lin(t, t0, t1), X0 = v ? -2.0 : -5.4, X = X0 + .5 * RE.a * s * s * z, bx = X0 + xb * z + .5 * RE.a * 2 / 7 * s * s * z, rb = v ? .2 : .24, by = y + .07 * z + rb;
        RE.pays(r, z, 0, W, { quai: q }); Dy.voiture(X, y, z, { l, rideau: 0, dx: X / z, sieges: [[l / 2 - 1.5, 1]] }); Dy.lampe(X + .4 * z, y + 2.3 * z, z, .8, RE.th * RE.osc(s, 4.4, .8)); Dc.perso(v ? -3.4 : -10.4, v ? -5.0 : -3.95, v ? 2.0 : 1.75, { pose: 'debout', qui: 6 }); D.ligne([[X0 + xb * z, by + (v ? 2.9 : 3.9)], [X0 + xb * z, by - (v ? 2.1 : 2.4)]], '#a03c10', .07, un(t, T.quai4 + .3), { tirets: 1 });
        const fl = un(t, t0 + .6), xs = v ? X : X; for (const d of v ? [-1.8, 1.2] : [-2.6, .4, 2.9]) D.arrow(xs + d * z, y - .19 * z, xs + d * z + .9 * z * Math.min(1, s / sf + .25), y - .19 * z, fl, '#ffffff', .13); RE.bille(bx, by, rb); lab(_('la balle bouge peu', 'the ball barely moves'), v ? 0 : bx + 1.0, v ? 4.6 : y + 2.5 * z + .6, un(t, t0 + 1.0), OR, v ? .56 : .6); D.arrow(X - 1.2, y + 2.5 * z + (v ? .6 : -.12), X + 1.2, y + 2.5 * z + (v ? .6 : -.12), v ? fl : 0, C.a, .2); lab(_('le plancher avance', 'the floor moves forward'), v ? 1.6 : L(X, 3.4, .5) + 1, v ? -4.6 : -3.75, un(t, T.avance), BL, v ? .52 : .6);
      });
    },

    5(t) {
      const v = D.v, g = seg(t, dbt(5, 1) - .9, dbt(5, 1) + .3), c = cadre(g), al = 1 - seg(t, T.masse - .7, T.masse - .3), M = seg(t, T.masse - .3, T.masse + .2), a = Ph.rad(RE.th);
      Dc.vue(c.cx, c.cy, c.w, c.h, 1, () => {
        const w = Math.max(c.w, 17), Hp = c.h / 2 - .55; D.plaque(0, 0, w, 12, '#f6eedd', 1, 0); D.plaque(0, Hp + 1, w, 2, '#d3d9e4', 1, 0); D.ligne([[-w / 2, Hp], [w / 2, Hp]], '#b39a6b', .08, 1);
        const f = v ? L(1, .74, g) : 1, l = 3.3 * f, x = v ? .5 : .9, th = RE.th * (.3 + .7 * RE.osc(t - dbt(5) - .2, 4.2, 1.1)), z = 3.6 * f, FT = 3.15 * f;
        if (al > 0) D.groupe(al, () => {
          const B = Dy.lampe(x, Hp, z, l / z, th), q = Ph.rad(th), h = un(t, T.tension), tr = un(t, T.hor), ve = un(t, T.ver), ar = un(t, T.arriere); D.ligne([[x, Hp], [x, B[1] - 1.4 * f]], '#8d96a8', .06, 1, { tirets: 1 }); Dc.angle(x, Hp, l * .55, -90 - th, -90, '', ar, { c: C.a }); D.big('θ', x + .42, Hp - .62 * f, .62, ar, { c: '#a03c10', w: 800 });
          Dc.vec(B[0], B[1], 0, -FT * Math.cos(q), C.Fg, { al: h, k: h, w: .22 * f }); lab('F⃗~g~', B[0] - .95, B[1] - FT * .75, h, '#e8dcfd', .6); Dc.vec(B[0], B[1], FT * Math.sin(q), FT * Math.cos(q), PO_, { al: h, k: h, w: .22 * f }); lab('F⃗~T~', B[0] - .55, B[1] + FT * .62, h, '#fbe7b5', .6);
          const X = B[0] + FT * Math.sin(q), Y = B[1] + FT * Math.cos(q); Dc.vec(B[0], B[1], FT * Math.sin(q), 0, C.F, { al: tr, k: tr, w: .2 * f }); D.ligne([[X, B[1] + .1], [X, Y]], '#8a5f00', .06, tr, { tirets: 1 }); lab('F~T~ sin θ', X + 1.35 * f + (v ? .5 : .2), B[1] - (v ? .15 : 0), tr, '#ffdcd9', .54); lab('F~T~ cos θ', X + 1.45 * f + (v ? .5 : .2), B[1] + FT * (v ? .36 : .5), ve, '#fbe7b5', .54);
          const xa = v ? L(-3.4, -3.6, g) : L(-5.6, -4.3, g), ya = v ? L(2.6, 1.5, g) : 1.6; D.arrow(xa - 1.3, ya, xa + 1.3, ya, 1, C.a, .22); lab('a⃗', xa, ya + .7, 1, OR, .62);
        });
        if (M > 0) D.groupe(M, () => { const n = [[-1, _('0,2 kg', '0.2 kg'), .72], [0, _('0,5 kg', '0.5 kg'), 1], [1, _('2,0 kg', '2.0 kg'), 1.55]], p = v ? 3.4 : 4.1; for (const [i, s, e] of n) { const B = Dy.lampe(i * p + .5, Hp, z * e, l / (z * e), RE.th); D.ligne([[i * p + .5, Hp], [i * p + .5, B[1] - .4]], '#8d96a8', .05, 1, { tirets: 1 }); lab(s, B[0], B[1] - 1.1 * f - .25 * e, 1, '#ffffff', .52); } lab(_('12° toutes les trois', '12° for all three'), 0, -c.h / 2 + .75, 1, OR, v ? .52 : .56); });
      });
      if (g > .4) { const s1 = un(t, T.hor), s2 = un(t, T.ver), s3 = un(t, T.tan), s4 = un(t, T.onze), F1 = { t: 'F~T~', c: '#8a5f00' }; Ph.feuille(c.X, c.Y, c.fw, c.fh, [[[F1, ' sin θ = ma'], s1, v ? .74 : .84], [[F1, ' cos θ = mg'], s2, v ? .74 : .84], [[{ f: [[F1, ' sin θ'], [F1, ' cos θ']] }, ' = ', { f: ['ma', 'mg'] }, _('\u2003donc\u2003', '\u2003so\u2003'), { t: 'tan θ = ', c: C.a, w: 800 }, { f: ['a', 'g'], c: C.a }], s3, v ? .52 : .62, .1], [[{ t: _('θ = tan⁻¹(2,0 ÷ 9,8) = 12°', 'θ = tan⁻¹(2.0 ÷ 9.8) = 12°'), w: 700 }], s4, v ? .56 : .66, .1]], { e: v ? .16 : .34, al: seg(t, dbt(5, 1) + .2, dbt(5, 1) + .6) }); }
    },

    6(t) {
      const v = D.v, g = seg(t, dbt(6, 2) - .9, dbt(6, 2) + .3), a = Ph.rad(RE.th), w = v ? 10.9 : L(16.6, 11.6, g), h = v ? L(9.2, 5.6, g) : 8.1, cx = v ? 0 : L(0, -6.0, g), cy = v ? L(0, 2.95, g) : 0, F1 = un(t, T.force), EQ = un(t, T.equilibre), AN = un(t, T.annulent);
      const vue = (bas, x, y, W_, H_, al) => Dc.vue(x, y, W_, H_, al, () => {
        const ww = Math.max(W_, 17), Hp = H_ / 2 - (v ? 1.15 : 1.3); D.plaque(0, 0, ww, 12, bas ? '#e3eefb' : '#f6eedd', 1, 0); D.plaque(0, Hp + 1.5, ww, 3, '#d3d9e4', 1, 0); D.ligne([[-ww / 2, Hp], [ww / 2, Hp]], '#b39a6b', .08, 1); lab(bas ? _('vu du quai', 'from the platform') : _('vu du dedans', 'from inside'), v ? -2.2 : 0, H_ / 2 - (v ? .55 : .62), 1, bas ? OR : BL, v ? .52 : .6);
        const f = v ? L(1, .62, bas ? 1 : g) : L(1, .93, bas ? 1 : g), F = 2.75 * f, l = 2.55 * f, mv = bas ? .5 * Math.sin(1.1 * (t - dbt(6, 2))) * 0 : 0, xl = (v ? -2.2 : L(-3.4, -2.5, bas ? 1 : g)) + mv, B = Dy.lampe(xl + l * Math.sin(a), Hp, 3.2 * f, l / (3.2 * f), RE.th), d = bas ? 1 : un(t, dbt(6) + 1.1); Dc.vec(...B, 0, -F * Math.cos(a), C.Fg, { al: d, k: d, w: .22 * f }); lab('F⃗~g~', B[0] - .9, B[1] - F * .8, d, '#e8dcfd', v ? .5 : .56); Dc.vec(...B, F * Math.sin(a), F * Math.cos(a), PO_, { al: d, k: d, w: .22 * f }); lab('F⃗~T~', B[0] + (v ? 1.15 : 1.35), B[1] + F * .6, d, '#fbe7b5', v ? .5 : .56);
        if (!bas) { Dc.vec(...B, -F * Math.sin(a) * 1, 0, FI, { al: F1, k: F1, w: .22 * f }); lab('F⃗~fict~', B[0] - (v ? 1.5 : 1.75), B[1] + .1, F1, '#fbdceb', v ? .5 : .56); }
        /* the forces put end to end */
        const G = (v ? 5.6 : 5.2) * f, xo = v ? 2.4 : L(3.6, 2.6, bas ? 1 : g), yo = (H_ / 2 - (v ? 1.6 : 1.9)) * 1 - (v ? .1 : .2), s0 = bas ? 1 : seg(t, T.annulent - 1.9, T.annulent - 1.2), s1 = bas ? 1 : seg(t, T.annulent - 1.1, T.annulent - .3), s = bas ? 1 : AN, X = xo + G * Math.sin(a); Dc.vec(xo, yo, 0, -G * Math.cos(a), C.Fg, { al: s0, k: s0, w: .2 * f }); Dc.vec(xo, yo - G * Math.cos(a), G * Math.sin(a), G * Math.cos(a), PO_, { al: s1, k: s1, w: .2 * f });
        if (bas) { const k = un(t, T.existe); Dc.vec(xo, yo, G * Math.sin(a), 0, C.F, { al: k, k, w: .2 * f }); lab(_('F⃗~rés~ = ma⃗', 'F⃗~net~ = ma⃗'), X + (v ? .55 : .3), yo + (v ? .55 : .6), k, '#ffdcd9', v ? .5 : .56); } else { D.ring((xo + X) / 2, yo, .72 * f, s * (1 - F1), '#d8322a', .08); lab(_('il manque un bout', 'a piece is missing'), (xo + X) / 2, yo + (v ? .6 : .75), s * (1 - F1), '#ffdcd9', v ? .46 : .52); Dc.vec(X, yo, -G * Math.sin(a), 0, FI, { al: F1, k: F1, w: .2 * f }); lab(_('somme = 0', 'sum = 0'), (xo + X) / 2, yo + (v ? .55 : .7), EQ, '#c4ecd2', v ? .5 : .56); }
      });
      vue(0, cx, cy, w, h, 1); if (g > .5) vue(1, v ? 0 : 6.0, v ? -2.95 : 0, v ? 10.9 : 11.6, v ? 5.6 : 8.1, seg(t, dbt(6, 2) + .2, dbt(6, 2) + .7));
      lab(_('exercée par... rien', 'exerted by... nothing'), v ? -2.4 : cx - 2.4, v ? cy - h / 2 + .5 : -3.4, un(t, T.reaction), '#fbdceb', v ? .44 : .52);
    },

    7(t) {
      const v = D.v, t0 = T.avant - .8, u = Math.max(0, t - t0), k = RE.osc(u, 4.0, 1.2), xl = v ? -.75 : -1.5, xb = v ? .65 : .9, xt = v ? 1.9 : 3.3, r = salle(t, { qui: v ? -1.75 : -3.7, lampe: xl, th: RE.th * k, vide: 1 }), P = un(t, T.tasse), Q = 1 - seg(t, dbt(7, 2) - .5, dbt(7, 2)), a = Ph.rad(RE.th);
      r.rideaux();
      /* the air: dots that drift towards the back */
      if (P * Q > 0) { const m = seg(t, T.tasse, T.tasse + 1.8), l = r.l / 2 - .2; for (let i = 0; i < (v ? 150 : 260); i++) { const x = hasard(i * 3 + 1) * 2 - 1, y = .12 + hasard(i * 3 + 2) * 2.1, s = (x + 1) / 2, x2 = 2 * Math.pow(s, L(1, 1.75, m)) - 1; D.ball_([r.x(x2 * l) + .06 * Math.sin(t * 2 + i), r.y(y) + .06 * Math.cos(t * 1.7 + i * 2)], .055, '#2f6fd0', .75 * P * Q); } }
      Dy.ballon(r.x(xb), r.y(.07), r.z, 1.05, L(0, RE.th, k) + 1.2 * Math.sin(t * 1.3) * (1 - .8 * Math.min(1, u)), {}); const Yt = r.y(.72); D.plaque(r.x(xt), Yt - .07 * r.z / 2, .95 * r.z, .07 * r.z, '#8a5f2e', 1, .03); D.ligne([[r.x(xt), Yt], [r.x(xt), r.y(.07)]], '#6d4a22', .09 * r.z, 1); Dy.tasse(r.x(xt), Yt, .62 * r.z, RE.th * k);
      const g = un(t, t0 + .3), ya = v ? 4.4 : r.y(2.05); D.arrow(v ? -1.5 : r.x(1.75), ya, (v ? -1.5 : r.x(1.75)) + (v ? 3.0 : 3.3) * g, ya, g, C.a, .22); lab('a⃗', v ? 2.2 : r.x(1.75) + 4.0, ya, g, OR, .62);
      const f = un(t, T.pousse) * Q, th = RE.th * k, bx = r.x(xb) + 1.25 * r.z * Math.sin(Ph.rad(th)), by = r.y(.07) + 1.25 * r.z * Math.cos(Ph.rad(th)); D.arrow(bx - .42 * r.z - 1.5, by, bx - .42 * r.z - 1.5 + 1.4 * f, by, f, C.Fa, .24); lab(_('air plus serré', 'denser air'), r.x(v ? -1.75 : -3.5), r.y(v ? 2.05 : 2.05), P * Q, BL, v ? .46 : .54);
      const h = un(t, T.tourne), e = un(t, T.penche); for (const [x, y, d] of [[xl, 2.28, 1.0], [xb, 1.55, 0]]) if (h > 0 && d) { const X = r.L[0] - .22 * r.z * Math.sin(a), Y = r.L[1] - .22 * r.z * Math.cos(a); D.arrow(X, Y, X - 1.7 * h * Math.sin(a), Y - 1.7 * h * Math.cos(a), h, FI, .22); lab(_('« bas »', '“down”'), X - 1.7 * Math.sin(a) - .1, Y - 1.7 * Math.cos(a) - .45, h, '#fbdceb', v ? .5 : .58); } const X = r.x(xt), Y = Yt + .384 * r.z, R = (v ? .50 : .72) * r.z; D.ligne([[X - R * Math.cos(a), Y + R * Math.sin(a)], [X + R * Math.cos(a), Y - R * Math.sin(a)]], FI, .08, e, { tirets: 1 });
    },

    bilan(t) {
      const v = D.v, w = v ? 10.9 : 23.6, h = v ? 5.6 : 4.02, yy = v ? 2.92 : 2.1, z = v ? 1.0 : 1.2, l = v ? 7.6 : 12, y = v ? -1.15 : -.98, b0 = dbt('bilan'), t0 = dbt('bilan', 1), g = un(t, T.dit), R = un(t, T.relatives), V = un(t, T.vraies), Fz = un(t, T.fictives);
      for (const bas of [0, 1]) Dc.vue(0, bas ? -yy : yy, w, h, bas ? L(.35, 1, seg(t, t0 - .4, t0 + .3)) : 1, () => {
        const u = Math.max(0, t - t0), cam = bas ? 3 * (t - b0) + u * u * .9 : 6 * (t - b0), th = bas ? RE.th * RE.osc(u, 4.2, 1.2) : 0, xl = (v ? .9 : 1.4) * z; RE.pays(y - 1.1 * z, z, cam, w); Dy.voiture(0, y, z, { l, rideau: 0, dx: cam }); const px = (v ? -2.4 : -3.6) + (bas ? 0 : Math.min(1.6, (t - b0) * .16)); Dc.perso(px * z, y + .07 * z, z, { pose: bas ? 'debout' : 'marche', p: (t - b0) * .3, qui: 3, ombre: 0 }); const B = Dy.lampe(xl, y + 2.3 * z, z, .85, th); Dy.ballon((v ? 2.3 : 3.6) * z, y + .07 * z, z, .95, th);
        if (!bas) { Dc.vec((px + .35) * z, y + 1.95 * z, 1.0, 0, '#12a0c8', { al: R, k: R, w: .16 }); lab(_('v constante : a = 0', 'constant v: a = 0'), v ? 0 : -8.3, h / 2 - .5, V, '#c4ecd2', v ? .5 : .56); D.ligne([[xl, y + 2.28 * z], [xl, y + .9 * z]], '#12884f', .06, V, { tirets: 1 }); }
        else { D.ligne([[xl, y + 2.28 * z], [xl, y + .9 * z]], '#8d96a8', .05, g, { tirets: 1 }); lab('tan θ = a ÷ g', v ? 0 : -8.6, h / 2 - .5, g, OR, v ? .56 : .62); Dc.vec(...B, -1.0, 0, FI, { al: Fz, k: Fz, w: .18 }); lab('−ma⃗', B[0] - 1.55, B[1] + .05, Fz, '#fbdceb', v ? .48 : .54); }
      });
    }
  };

  /* the inside of a car with its curtains closed, as large as the picture allows. o.qui, o.lampe, o.bille = places in metres from the middle; o.th = tilt of the lamp */
  function salle(t, o) {
    const v = D.v, z = v ? 2.02 : 2.2, l = v ? 5.4 : 10.2, y0 = v ? -2.7 : -2.75, x = m => m * z, y = m => y0 + m * z, rb = v ? .24 : .26; D.plaque(0, 0, 40, 40, '#d5deec', 1, 0); Dy.voiture(0, y0, z, { l, rideau: 1, roues: 0, fen: v ? [-1.75, .05, 1.85].map(q => q * .98) : [-3.8, -1.9, 0, 1.9, 3.8], sieges: [[o.qui - .02, 1]] }); Dc.perso(x(o.qui), y(.07), z, { pose: 'assis', qui: 0, ombre: 0 });
    const B = Dy.lampe(x(o.lampe), y(2.3), z, .80, (o.th || 0) + .25 * Math.sin(t * 1.1)); if (o.bille != null) RE.bille(x(o.bille), y(.07) + rb, rb); return { x, y, z, l, rb, L: B, rideaux() {} };
  }
  function axes(x, y, l, h, c, al) { if (al < .01) return; D.arrow(x, y, x + l * al, y, al, c, .13); D.arrow(x, y, x, y + h * al, al, c, .13); D.ball_([x, y], .13, c, al); D.big('x', x + l + .3, y + .02, .5, al, { c, w: 700 }); D.big('y', x + .02, y + h + .32, .5, al, { c, w: 700 }); }
  /* v with its arrow and two subscript letters in their own colours; hi = how strongly the first or the second letter is ringed */
  function terme(a, b, x, y, s, al, ca, cb, hi, qui) { Dc.mot('v', x, y, 1.05 * s, al, { fleche: 1, w: 800, c: C.v, halo: 0 }); D.big(a, x + .50 * s, y - .30 * s, .66 * s, al, { w: 800, c: ca }); D.big(b, x + .96 * s, y - .30 * s, .66 * s, al, { w: 800, c: cb }); }
  /* flat country far below two tracks */
  function paysage(y, z, cam, w) { D.plaque(0, 0, w, 12, '#dcebfa', 1, 0); for (const [k, c, h, s] of [[.25, '#c3d6ea', 1.9, .5], [.55, '#a9cba0', 1.05, .8]]) { const P = []; for (let i = 0; i <= 60; i++) { const x = -w / 2 + i * w / 60, q = (x + cam * z * k) * s; P.push([x, y + .5 + h * (1 + .3 * Math.sin(q) + .2 * Math.sin(q * 2.3 + 1)) * .8]); } D.ligne([...P, [w / 2, y - 9], [-w / 2, y - 9]], c, 0, 1, { ferme: 1, plein: c }); } D.plaque(0, y - 4.4, w, 10, '#8fbd86', 1, 0); for (let i = 0; i < 16; i++) { const x = mod(i * 1.7 - cam * z, 27.2) - 13.6; if (Math.abs(x) < w / 2 + .5) Dc.sapin ? D.plaque(x, y - .62, .5, .1, '#74a56c', 1, .04) : 0; } }
}
const PLANCHES = {};
