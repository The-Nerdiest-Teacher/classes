/* the drawings that only this lesson needs */
const CUV = {
  /* light that comes straight down on a wavy surface: where each ray lands. h0 = depth of the water, D = from the bottom of the tank to the screen, y = height of the surface at x, s = its slope */
  rayon(x, y, s, D_) { const c = 1 / Math.hypot(1, s), nx = -s * c, ny = c, e = 1 / 1.33, k = e * c - Math.sqrt(1 - e * e * (1 - c * c)), tx = k * nx, ty = -e + k * ny, x1 = x + tx / -ty * y, a = Math.asin(cl(1.33 * tx, -.95, .95)); return [x1, x1 + Math.tan(a) * D_]; },
  /* the lamp, the tank and the screen in space. F = a field; tr = turns. V = Lu.espace */
  montage(V, F, tr, w, p, o = {}) {
    const S = 1.28, ys = -2.7, yl = 2.9, Q = (k, y) => [[-w / 2 * k, y, -p / 2 * k], [w / 2 * k, y, -p / 2 * k], [w / 2 * k, y, p / 2 * k], [-w / 2 * k, y, p / 2 * k]];
    V.quad(Q(S * 1.12, ys), '#e9edf5'); const c1 = Lu.jouer(F, 0, 0, tr, { toile: 1, pal: 'ombre', plan_: 'o' }); V.toile(c1, [-w / 2 * S, ys, p / 2 * S], [w * S, 0, 0], [0, 0, -p * S], 1);
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) V.ligne([[a * w / 2, -.12, b * p / 2], [a * w / 2, ys, b * p / 2]], '#7f88a0', .12);
    const L_ = V(0, yl, 0); for (const [a, b] of [[Q(1, 0)[3], Q(1, 0)[2]]]) D.ligne([L_, V(...a), V(...b)], '#ffe08a', 0, .22, { ferme: 1, plein: '#ffe08a' }); D.ligne([V(...Q(1, -.1)[3]), V(...Q(1, -.1)[2]), V(...Q(S, ys)[2]), V(...Q(S, ys)[3])], '#ffe08a', 0, .13, { ferme: 1, plein: '#ffe08a' });
    const c2 = Lu.jouer(F, 0, 0, tr, { toile: 1, pal: 'eau', plan_: 'e' }); V.toile(c2, [-w / 2, 0, p / 2], [w, 0, 0], [0, 0, -p], .93); const R = Q(1.02, .02); for (let i = 0; i < 4; i++) V.ligne([R[i], R[(i + 1) % 4]], '#59607a', .16);
    D.pic('halo', L_[0], L_[1], 2.4, .8); Dc.plume(L_[0], L_[1] + .12, .62, {}, (g, q) => { q('M-1 -.25 C-.9 .55 -.5 .9 0 .9 C.5 .9 .9 .55 1 -.25 Z', ['#59607a', '#2b3044', .9, -.25]); q('M-.55 -.25 C-.5 -.62 .5 -.62 .55 -.25 Z', '#fff3c4'); q('M-.08 .9 H.08 V1.5 H-.08 Z', '#59607a'); }); return { lampe: L_, cuve: V(w / 2, 0, p / 2), ecran: V(w / 2 * S, ys, p / 2 * S) };
  },
  bouchon(x, y, r, h = 0, al = 1) { D.shade(x + .10 + .10 * h, y - .12 - .12 * h, r * 1.3, .6 * al); D.ball('#c98a4b', x, y, r * (1 + .26 * h), al); D.ball_([x, y], r * .32, '#8a5626', al); }
};

function creerFilm({ at, SC, _, LG }) {
  const T = {
    lampe: at(0, 0, 'lampe'), cuve: at(0, 0, 'cuve'), ecran: at(0, 0, 'ecran'), une0: at(0, 1, 'une'), deux0: at(0, 1, 'deux'), lum: at(0, 2, 'lum'),
    loupe: at(1, 0, 'loupe'), claire: at(1, 0, 'claire'), droites: at(1, 1, 'droites'), lo: at(1, 1, 'lo'), deux1: at(1, 2, 'deux'), v: at(1, 2, 'v'),
    ouv: at(2, 0, 'ouv'), etale: at(2, 1, 'etale'), diff: at(2, 1, 'diff'), huy: at(2, 2, 'huy'), source: at(2, 2, 'source'), courbe: at(2, 3, 'courbe'),
    large: at(3, 0, 'large'), etroite: at(3, 1, 'etroite'), lo3: at(3, 2, 'lo'), w: at(3, 2, 'w'), rapport: at(3, 2, 'rapport'),
    pointes: at(4, 0, 'pointes'), croisent: at(4, 0, 'croisent'), nodales: at(4, 1, 'nodales'), renf: at(4, 2, 'renf'), milieu: at(4, 3, 'milieu'),
    p: at(5, 0, 'p'), demi: at(5, 0, 'demi'), dm: at(5, 1, 'dm'), un5: at(5, 1, 'un'), deux5: at(5, 1, 'deux'), n: at(5, 2, 'n'), lo5: at(5, 3, 'lo'),
    d: at(6, 0, 'd'), trois: at(6, 1, 'trois'), six: at(6, 1, 'six'), courtes: at(6, 2, 'courtes'), serrees: at(6, 2, 'serrees'),
    etaler: at(7, 0, 'etaler'), deux7: at(7, 1, 'deux'), noires: at(7, 1, 'noires'), fois: at(7, 2, 'fois'), proches: at(7, 3, 'proches'), loin: at(7, 3, 'loin'),
    be: at('bilan', 0, 'etale'), bn: at('bilan', 1, 'nodales'), bd: at('bilan', 1, 'dm')
  };
  const lab = Dc.lab, scene = Dc.scn, vu = Dc.vu, dbt = (n, i = 0) => SC[n].beats[i].t0, un = (t, a, d = .4) => seg(t, a - d / 2, a + d / 2), K = Lu.C, pt = q => LG === 'en' ? q.replace(/,/g, '.') : q;
  /* two tips on their bar, at (X ± e, Y) */
  const pointes = (X, Y, e, tr, al = 1, noms = 0) => { D.plaque(X, Y - .62, 2 * e + .9, .26, '#59607a', al, .06); for (const q of [-e, e]) D.plaque(X + q, Y - .32, .14, .6, '#59607a', al, .04); Lu.pointe(X - e, Y, .27, tr, K.un, al, noms ? 'S₁' : ''); Lu.pointe(X + e, Y, .27, tr, K.deux, al, noms ? 'S₂' : ''); };

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, tr = (t - s) * .8, b1 = dbt(0, 1), b2 = dbt(0, 2), F = Lu.champ('c0', { w: 7, h: 4.6, lo: .95, plan: 0 }), gl = v ? 0 : seg(t, b1 - .5, b1 + .2), V = Lu.espace({ x: v ? 0 : L(0, -6.3, gl), y: v ? 2.75 : L(.35, .5, gl), z: v ? .82 : L(.94, .86, gl), lacet: 26, tangage: 24 }), P = CUV.montage(V, F, tr, 7, 4.6);
      lab(_('lampe', 'lamp'), P.lampe[0] + (v ? 1.7 : 1.9), P.lampe[1] + .3, un(t, T.lampe), '#ffffff', .48); lab(_('cuve', 'tank'), P.cuve[0] + (v ? .75 : .95), P.cuve[1] + .25, un(t, T.cuve), '#ffffff', .48); lab(_('écran', 'screen'), P.ecran[0] + (v ? .3 : .2), P.ecran[1] + (v ? -.45 : -.45), un(t, T.ecran), '#ffffff', .48);
      /* what the screen shows: one opening, two openings, then light */
      const X = v ? 0 : 6.2, Y = v ? -3.45 : 0, w = v ? 10 : 9.2, h = v ? 4.1 : 7.2, lo = v ? .62 : .8, x0 = -w / 2 + (v ? 2.4 : 2.6), A = seg(t, b1 - .1, b1 + .4), un_ = t < T.deux0 - .35, tt = un_ ? b1 + .1 : T.deux0 - .3, e = v ? .9 : 1.25, o = v ? .32 : .42, G = un_ ? [[-o, o]] : [[-e - o * .75, -e + o * .75], [e - o * .75, e + o * .75]], L_ = scene(t, b2);
      if (A > 0) { const H = Lu.champ('c0' + v + un_, { w, h, lo, mur: { x: x0, trous: G } }); D.plaque(X, Y, w + .36, h + .36, '#7f88a0', A, .22); Lu.jouer(H, X, Y, (t - s) * 1.1, { al: A, pal: 'ombre', front: 2.0 + (t - tt) * 3.2 }); Lu.mur(X + x0, G.map(q => q.map(z => z + Y)), Y - h / 2, Y + h / 2, A); }
      if (L_ > 0) { D.plaque(X, Y, w + .36, h + .36, '#1d2348', L_, .22); D.groupe(L_, () => { D.plaque(X, Y, w, h, '#0f1330', 1, .1); const xl = X - w / 2 + (v ? 2.3 : 2.6), xf = X - (v ? .6 : .4), xe = X + w / 2 - .7; Lu.laser(xl, Y, v ? 1.7 : 1.9); Lu.rayon([[xl, Y], [xf, Y]], 650); for (const [a, b] of [[-h * .38, -.16], [-.07, .07], [.16, h * .38]]) D.plaque(xf, Y + (a + b) / 2, .16, b - a, '#8d96a8', 1, .03); Lu.nappe([[xf, Y + .1], [xe, Y + h * .36]], [[xf, Y - .1], [xe, Y - h * .36]], 650, .16); D.plaque(xe + .1, Y, .16, h * .84, '#f4f6fa', 1, .04); Dc.mot('?', (xf + xe) / 2 + .3, Y, 1.3, 1, { c: '#ffe08a', bord: '#0f1330' }); }); }
    },

    1(t) {
      const v = D.v, s = SC[1].t0, b1 = dbt(1, 1), b2 = dbt(1, 2), A = scene(t, s - 1, b1), B = scene(t, b1);
      if (A > 0) D.groupe(A, () => {                                                                // a cut through the water: the rays of the lamp are really refracted
        const W = v ? 10.4 : 19, lo = v ? 3.0 : 3.6, a = v ? .20 : .24, h0 = 1.0, Dz = v ? 4.2 : 3.35, yb = v ? .7 : .55, k = 2 * Math.PI / lo, c = (t - s) * .55, f = x => h0 + a * Math.cos(k * (x - c)), g = x => -a * k * Math.sin(k * (x - c)), r = un(t, T.loupe - .3), I = un(t, T.claire - .3), n = 130, H = new Float32Array(n);
        for (let i = 0; i < 1600; i++) { const x = -W * .6 + W * 1.2 * i / 1600, q = CUV.rayon(x, f(x), g(x), Dz)[1], j = Math.floor((q / W + .5) * n); if (j >= 0 && j < n) H[j]++; } const m = 1600 / (1.2 * n);
        Lu.eau(x => yb + f(x), 1, { xa: -W / 2, xb: W / 2, yb, c: '#8fcdf2', c2: '#3f8fce' }); D.plaque(0, yb - .09, W + .3, .18, '#b8c6da', 1, .03); D.plaque(0, yb - Dz - .34, W + .3, .5, '#dfe5ef', 1, .05);
        for (let x = -W / 2 + .12; x < W / 2; x += v ? .30 : .36) { const [x1, x2] = CUV.rayon(x, f(x), g(x), Dz); D.ligne([[x, yb + (v ? 3.9 : 3.2)], [x, yb + f(x)], [x1, yb]].concat(Math.abs(x2) < W / 2 + .1 ? [[x2, yb - Dz]] : [[L(x1, x2, .5), yb - Dz / 2]]), '#e0a800', .045, r * .85); }
        Lu.figure(0, yb - Dz - .30, W, .42, u => { const j = (u + 1) / 2 * n - .5, i = Math.max(0, Math.min(n - 2, Math.floor(j))); return L(H[i], H[i + 1], cl(j - i)) / m * .52; }, { c: '#fff0b8', expo: 1.7, al: I, r: .03, fond: '#3a4056' });
        let xc = c; while (xc > (v ? 1.6 : 3.4)) xc -= lo; const y1 = yb + h0 + a; D.nom(_('crête', 'crest'), xc + (v ? .9 : 1.1), y1 + 1.35, [xc, y1], { al: un(t, s + .5), size: .46 }); D.nom(_('creux', 'trough'), xc - lo / 2 - (v ? .9 : 1.1), y1 + 1.35, [xc - lo / 2, yb + h0 - a], { al: un(t, s + .5), size: .46 }); D.nom(_('ligne claire', 'bright line'), xc + (v ? 1.6 : 2.1), yb - Dz + (v ? 1.1 : .95), [xc, yb - Dz - .25], { al: I, size: .48, bg: Dc.P.or });
      });
      if (B > 0) D.groupe(B, () => {                                                                // the screen from above: straight waves, their wavelength
        const w = v ? 10.4 : 12.6, h = v ? 6.4 : 7.6, X = v ? 0 : L(0, -3.9, seg(t, b2 - .7, b2)), Y = v ? 2.1 : 0, lo = v ? 1.75 : 2.0, F = Lu.champ('c1' + v, { w, h, lo, plan: 0 }), tr = (t - b1) * .42, fig = t > T.deux1 - 1.2, tt = fig ? (T.deux1 - 1.2 - b1) * .42 : tr; D.plaque(X, Y, w + .4, h + .4, '#7f88a0', 1, .25); Lu.jouer(F, X, Y, tt, { pal: 'ombre', gain: .8 });
        const xr = X - w / 2 + .42 + .08 * Math.sin(2 * Math.PI * tt); D.plaque(xr + .06, Y - .06, .42, h * .92, 'rgba(10,14,36,.4)', 1, .05); D.plaque(xr, Y, .42, h * .92, '#d9a86c', 1, .05); D.plaque(xr - .1, Y, .08, h * .88, '#efc995', 1, .02); lab(_('règle qui vibre', 'vibrating ruler'), xr + (v ? 2.0 : 2.1), Y + h / 2 - .7, vu(t, T.droites - .4, b2), '#ffffff', .46);
        const l = un(t, T.lo), n0 = tt % 1, xc = k => X - w / 2 + lo * (n0 + k), k0 = v ? 2 : 2, x0 = xc(k0); D.ligne([[x0, Y - 1.2], [x0, Y + 1.3]], K.lo, .07, l); D.ligne([[x0 + lo, Y - 1.2], [x0 + lo, Y + 1.3]], K.lo, .07, l); Dc.cote(x0, Y + .15, x0 + lo, Y + .15, '', l, { c: K.lo, w: .10 }); Dc.mot('λ', x0 + lo / 2, Y + .75, .72, l, { c: K.lo });
        const d = un(t, T.deux1); lab(_('2,0 cm', '2.0 cm'), x0 + lo / 2, Y - .55, d, Dc.P.rose || '#ffd9ec', .5); const x = v ? 0 : 7.0, y = v ? -3.75 : 0, q = un(t, T.v - .6), z = v ? .6 : .66; D.carte(x, y, v ? 9.6 : 6.6, v ? 3.2 : 4.6, seg(t, b2 - .2, b2 + .3)); const g = seg(t, b2 - .2, b2 + .3); Dc.eq(['v = f', { t: 'λ', c: K.lo }], x, y + (v ? .85 : 1.3), z * 1.25, g); Dc.eq(['v = 12 Hz × ', { t: _('2,0 cm', '2.0 cm'), c: K.lo }], x, y + (v ? -.1 : .05), z * .92, g * d); Dc.eq([{ b: 'v = 24 cm/s', c: Dc.P.bleu }], x, y - (v ? 1.0 : 1.3), z, g * q);
      });
    },

    2(t) {
      const v = D.v, s = SC[2].t0, b2 = dbt(2, 2), b3 = dbt(2, 3), w = v ? 10.6 : 20.4, h = v ? 9.6 : 7.8, lo = v ? 1.0 : 1.15, xm = v ? -2.4 : -5.0, o = v ? .75 : .85, F = Lu.champ('c2' + v, { w, h, lo, mur: { x: xm, trous: [[-o, o]] }, k: 2 }), tr = (t - s) * .85, fr = Math.min(60, (w / 2 + xm) + (t - (T.etale - 1.2)) * 3.0), H = vu(t, b2 + .1, T.courbe - .2, .6), sourd = .62 * H;
      D.plaque(0, 0, w + .4, h + .4, '#7f88a0', 1, .25); Lu.jouer(F, 0, 0, tr, { front: t < T.etale - 1.2 ? w / 2 + xm : fr }); if (sourd > 0) D.plaque((xm + w / 2) / 2, 0, w / 2 - xm, h, '#123a63', sourd, 0); Lu.mur(xm, [[-o, o]], -h / 2, h / 2); lab(_('ouverture', 'opening'), xm + (v ? 1.7 : 1.9), 0, vu(t, T.ouv - .3, T.etale - .9), '#ffffff', .5);
      /* Huygens: rings from five points of the opening */
      if (H > 0) { const P = [-1, -.5, 0, .5, 1].map(q => q * o * .85); D.coupe(() => D.g.rect(D.X(xm + .12), D.Y(h / 2), (w / 2 - xm - .12) * D.u, h * D.u), () => { const n0 = tr % 1, nb = cl((t - b2 - .4) / .5); P.forEach((y, i) => { for (let k = 0; k < (v ? 9 : 17); k++) { const r = (k + n0) * lo, a = cl(1 - r / (v ? 8 : 15)) * .75 * H * nb; if (r > .05 && a > .02 && r < (t - b2) * 3.2) D.ring(xm, y, r, a, ['#bfe0ff', '#ffe08a', '#ffffff', '#ffe08a', '#bfe0ff'][i], .05); } }); }); P.forEach(y => D.ball_([xm + .02, y], .15, '#ffd35c', H)); lab(v ? _('petites|sources', 'small|sources') : _('petites sources', 'small sources'), xm - (v ? 1.45 : 2.1), -(v ? 2.0 : 1.9), H * un(t, T.source), Dc.P.or, .48); }
      lab('diffraction', v ? 3.1 : 7.6, v ? -4.05 : -3.05, vu(t, T.diff - .3, b2 + .1) + seg(t, T.courbe - .2, T.courbe + .3), '#ffffff', .56);
      const c = seg(t, T.courbe - .2, T.courbe + .4); if (c > 0) { const n0 = tr % 1, k = v ? 4 : 7, r = (k + n0) * lo, P = []; for (let a = -62; a <= 62; a += 4) P.push([xm + r * Math.cos(Lu.rad(a)), r * Math.sin(Lu.rad(a))]); D.ligne(P.filter(p => Math.abs(p[1]) < h / 2 - .1), '#ffd35c', .11, c * cl(4 * Math.min(n0, 1 - n0))); }
    },

    3(t) {
      const v = D.v, s = SC[3].t0, b1 = dbt(3, 1), b2 = dbt(3, 2), w = v ? 10.4 : 9.9, h = v ? 4.7 : 6.4, lo = v ? .62 : .72, xm = -w / 2 + 2.4, g0 = seg(t, b1 - .7, b1), X = v ? [0, 0] : [L(0, -5.3, g0), 5.3], Y = v ? [L(.6, 3.0, g0), -2.55] : [.55, .55], G = [2.5 * lo, .5 * lo], tr = (t - s) * 1.0, M = [T.large - 1.0, T.etroite - .9], r = un(t, T.rapport), nl = un(t, T.lo3), nw = un(t, T.w);
      [0, 1].forEach(i => { const g = G[i], F = Lu.champ('c3' + v + i, { w, h, lo, mur: { x: xm, trous: [[-g, g]] }, k: i ? 2.1 : 1 }), al = i ? seg(t, b1 - .3, b1 + .1) : 1; if (al < .01) return; D.plaque(X[i], Y[i], w + .36, h + .36, '#7f88a0', al, .22); Lu.jouer(F, X[i], Y[i], tr, { al, front: t < M[i] ? w / 2 + xm : w / 2 + xm + (t - M[i]) * 3.0 }); Lu.mur(X[i] + xm, [[Y[i] - g, Y[i] + g]], Y[i] - h / 2, Y[i] + h / 2, al);
        const a = al * nw, xc = X[i] + xm - .55; if (a > 0) { Dc.cote(xc, Y[i] - g, xc, Y[i] + g, '', a, { c: '#ffffff', w: .09 }); lab('w', xc - .75, Y[i], a, '#c9f0ee', .5); } const q = al * nl; if (q > 0) { const x1 = X[i] + xm - w * 0 - 2.0, y1 = Y[i] + h / 2 - .75; const n0 = tr % 1, xx = X[i] - w / 2 + lo * n0; Dc.cote(xx + lo, y1, xx + 2 * lo, y1, '', q, { c: '#ffffff', w: .07 }); lab('λ', xx + 1.5 * lo, y1 - .55, q, '#ffd9ec', .44); }
        if (r > 0) { const y = v ? Y[i] - h / 2 + .62 : Y[i] - h / 2 - .95; lab(i ? 'λ/w = 1' : _('λ/w = 0,2', 'λ/w = 0.2'), X[i] + (v ? 2.6 : 0), y, r * al, i ? Dc.P.rouge : '#ffffff', .56); } });
      if (!v) { lab(_('ouverture large', 'wide opening'), X[0], Y[0] + h / 2 - .7, vu(t, T.large - .2, b2 + .2), '#ffffff', .5); lab(_('ouverture étroite', 'narrow opening'), X[1], Y[1] + h / 2 - .7, vu(t, T.etroite - .2, b2 + .2), '#ffffff', .5); } else { lab(_('large', 'wide'), 2.8, Y[0] + h / 2 - .6, vu(t, T.large - .2, b2 + .2), '#ffffff', .48); lab(_('étroite', 'narrow'), 2.8, Y[1] + h / 2 - .6, vu(t, T.etroite - .2, b2 + .2), '#ffffff', .48); }
    },

    4(t) {
      const v = D.v, s = SC[4].t0, w = v ? 12.4 : 25.5, h = v ? 13.4 : 9.6, lo = v ? 1.25 : 1.3, e = v ? 1.75 : 1.95, Y = v ? -3.4 : -2.75, F = Lu.champ('c4' + v, { w, h, lo, sources: [[-e, Y], [e, Y]], r0: lo * 2 }), tr = (t - s) * .85, b3 = dbt(4, 3), H = (v ? 5.3 : 3.75) - Y; Lu.jouer(F, 0, 0, tr, { front: (t - s + .3) * 3.4 }); pointes(0, Y, e, tr);
      const n = un(t, T.nodales - .3), m = un(t, T.milieu); Lu.nodales(0, Y, e, lo, .5, H, n, { w: .12, xmax: v ? 5.3 : 11 }); D.ligne([[0, Y + .4], [0, Y + H]], '#ffd35c', .14, m);
      const r = vu(t, T.renf - .4, b3 + .2); if (r > 0) for (const a of v ? [90, 64, 116] : [90, 62, 118]) { const u = [Math.cos(Lu.rad(a)), Math.sin(Lu.rad(a))], q = 2.4 + ((t * 1.6) % 1) * 1.0, k = v ? 3.2 : 3.0; D.arrow(u[0] * q, Y + u[1] * q, u[0] * (q + k * .62), Y + u[1] * (q + k * .62), r * Math.sin(Math.PI * ((t * 1.6) % 1)) ** .5, '#ffd35c', .20); }
      /* two corks: one on the first nodal line, one in the middle */
      const y1 = v ? 5.4 : 4.6, x1 = Lu.nodale(e, lo / 2, y1), hm = Math.cos(2 * Math.PI * (Math.hypot(e, y1 - .8) / lo - tr)); const c = seg(t, T.nodales + .4, T.nodales + .9); CUV.bouchon(x1, Y + y1, .27, 0, c); CUV.bouchon(0, Y + y1 - .8, .27, hm, seg(t, T.renf - .2, T.renf + .3));
      lab(_('lignes nodales', 'nodal lines'), v ? 2.9 : 5.9, v ? 4.7 : 2.9, n, '#ffffff', .52); lab(_('toujours constructive', 'always constructive'), v ? -2.3 : -3.8, v ? 3.4 : 2.9, m, Dc.P.or, .5);
    },

    5(t) {
      const v = D.v, s = SC[5].t0, b1 = dbt(5, 1), b2 = dbt(5, 2), b3 = dbt(5, 3), w = v ? 10.8 : 12.6, h = v ? 6.6 : 7.8, k = v ? .60 : .72, lo = 2 * k, e = 3 * k, X = v ? 0 : -4.7, Yc = v ? 2.35 : 0, Y = Yc - h / 2 + (v ? .8 : .95), F = Lu.champ('c5' + v, { w, h, lo, sources: [[-e, Y - Yc], [e, Y - Yc]], r0: lo * 1.7 }), tr = (t - s) * .7;
      D.plaque(X, Yc, w + .36, h + .36, '#7f88a0', 1, .22); Lu.jouer(F, X, Yc, tr); Lu.nodales(X, Y, e, lo, .5, h - (v ? 1.1 : 1.2), .8, { w: .09, xmax: w / 2 - .2 });
      /* P jumps from the first line to the second, the third, then back to the second */
      const J = [[1, 0], [2, T.un5 - .9], [3, T.deux5 - .9], [2, b3 - .2]], yl = { 1: 7.4, 2: 8, 3: 3.4 }, lieu = n => [X + k * Lu.nodale(3, (n - .5) * 2, yl[n]), Y + k * yl[n]]; let P = lieu(1), n = 1; J.forEach(([m, t0], i) => { if (i && t > t0) { const q = seg(t, t0, t0 + .7), a = lieu(J[i - 1][0]), b = lieu(m); P = [L(a[0], b[0], q), L(a[1], b[1], q)]; n = q > .5 ? m : J[i - 1][0]; } });
      const S1 = [X - e, Y], S2 = [X + e, Y], p = un(t, T.p); for (const [S, c] of [[S1, K.un], [S2, K.deux]]) { D.ligne([S, P], '#ffffff', .19, p); D.ligne([S, P], c, .11, p); }
      const r1 = Math.hypot(P[0] - S1[0], P[1] - S1[1]), r2 = Math.hypot(P[0] - S2[0], P[1] - S2[1]), dl = un(t, T.demi); if (dl > 0) { const u = [(S1[0] - P[0]) / r1, (S1[1] - P[1]) / r1], a = [P[0] + u[0] * r2, P[1] + u[1] * r2]; D.ligne([a, S1], '#ffffff', .30, dl); D.ligne([a, S1], K.dm, .20, dl); }
      D.ball_(P, .20, INK, p); Dc.mot('P', P[0] + .42, P[1] + .32, .62, p); pointes(X, Y, e, tr, 1, 1);
      const x = v ? 0 : 6.75, y = v ? -3.45 : 0, W = v ? 10.8 : 7.4, H = v ? 4.2 : 7.6, c = seg(t, T.demi - .7, T.demi - .2), E = scene(t, b3); D.carte(x, y, W, H, c);
      const Q = [[1, _('0,5 λ', '0.5 λ'), T.demi], [2, _('1,5 λ', '1.5 λ'), T.un5], [3, _('2,5 λ', '2.5 λ'), T.deux5]]; if (E < 1) D.groupe(c * (1 - E), () => {
        if (v) { D.big(_('ligne', 'line'), x - 3.9, y + 1.45, .42, 1, { w: 600, c: GREY }); D.big(_('différence', 'difference'), x - 3.55, y + .35, .42, 1, { w: 600, c: GREY }); Q.forEach(([m, q, a], i) => { const X_ = x - .6 + i * 2.1; D.big(String(m), X_, y + 1.45, .56, un(t, a - .2), { w: 750 }); D.big(q, X_, y + .35, .50, un(t, a), { w: 750, c: '#c25000' }); }); Dc.eq(['|PS₁ − PS₂| = ', { t: '(n − ½)λ', c: '#c25000' }], x, y - 1.15, .66, un(t, T.n)); }
        else { D.big(_('ligne', 'line'), x - 2.0, y + 3.05, .44, 1, { w: 600, c: GREY }); D.big('PS₁ − PS₂', x + 1.2, y + 3.05, .44, 1, { w: 600, c: GREY }); Q.forEach(([m, q, a], i) => { const Y_ = y + 2.0 - i * 1.1; D.big(String(m), x - 2.0, Y_, .62, un(t, a - .2), { w: 750 }); D.big(q, x + 1.2, Y_, .58, un(t, a), { w: 750, c: '#c25000' }); }); D.ligne([[x - 3.1, y - 1.0], [x + 3.1, y - 1.0]], '#c9d0de', .05, un(t, T.n)); D.big('n', x - 2.0, y - 1.75, .62, un(t, T.n), { w: 750 }); Dc.eq([{ b: '(n − ½)λ', c: Dc.P.orange }], x + 1.2, y - 1.75, .62, un(t, T.n)); }
      });
      if (E > 0) { const z = v ? .5 : .56, q = i => E * seg(t, b3 + .2 + i * .75, b3 + .6 + i * .75), yy = v ? [1.45, .55, -.35, -1.35] : [2.55, 1.25, -.1, -1.75]; Dc.eq([{ t: 'PS₁', c: K.un }, _(' = 11,2 cm', ' = 11.2 cm'), v ? '     ' : '', ...(v ? [{ t: 'PS₂', c: K.deux }, _(' = 8,2 cm', ' = 8.2 cm')] : [])], x, y + yy[0] + (v ? 0 : .35), z, q(0)); if (!v) Dc.eq([{ t: 'PS₂', c: K.deux }, _(' = 8,2 cm', ' = 8.2 cm')], x, y + yy[0] - .45, z, q(0)); Dc.eq([_('différence = ', 'difference = '), { t: _('3,0 cm', '3.0 cm'), c: '#c25000' }], x, y + yy[1] - (v ? 0 : .15), z, q(1)); Dc.eq([_('2e ligne : ', '2nd line: '), _('1,5 λ = 3,0 cm', '1.5 λ = 3.0 cm')], x, y + yy[2], z, q(2)); Dc.eq([{ b: _('λ = 2,0 cm', 'λ = 2.0 cm'), c: '#ffd9ec' }], x, y + yy[3], z * 1.25, q(3)); }
    },

    6(t) {
      const v = D.v, s = SC[6].t0, b1 = dbt(6, 1), b2 = dbt(6, 2), w = v ? 10.8 : 12.6, h = v ? 6.6 : 7.8, k = v ? .60 : .72, B = seg(t, T.courtes - 1.0, T.courtes - .3), l2 = 1.2, lo = 2 * k, e = 3 * k, X = v ? 0 : -4.7, Yc = v ? 2.35 : 0, Y = Yc - h / 2 + (v ? 1.35 : 1.45), src = [[-e, Y - Yc], [e, Y - Yc]], tr = (t - s) * .7; D.plaque(X, Yc, w + .36, h + .36, '#7f88a0', 1, .22);
      if (B < 1) { Lu.jouer(Lu.champ('c6a' + v, { w, h, lo, sources: src, r0: lo * 1.7 }), X, Yc, tr); Lu.nodales(X, Y, e, lo, .3, h - 1.7, .85 * (1 - B), { w: .09, xmax: w / 2 - .2 }); }
      if (B > 0) { Lu.jouer(Lu.champ('c6b' + v, { w, h, lo: l2 * k, sources: src, r0: lo * 1.7 }), X, Yc, tr * 1.5, { al: B }); Lu.nodales(X, Y, e, l2 * k, .3, h - 1.7, .85 * B, { w: .08, xmax: w / 2 - .2 }); }
      const S = [[X - e, Y], [X + e, Y]]; pointes(X, Y, e, tr, 1, 1); const d = un(t, T.d - .2); Dc.cote(X - e, Y - 1.0, X + e, Y - 1.0, '', d, { c: '#ffffff', w: .09 }); lab(B > .5 ? _('d = 6,0 cm', 'd = 6.0 cm') : _('d = 6,0 cm', 'd = 6.0 cm'), X, Y - 1.0, d, '#c9f0ee', .46);
      /* the numbers of the lines */
      const num = (n, sg, l, al, y) => { const x = Lu.nodale(3, (n - .5) * l, y) * k * sg; Dc.lab(String(n), X + x, Y + y * k, al, '#ffffff', v ? .42 : .46); }; const c3 = un(t, T.trois) * (1 - B), H1 = { 1: 7.6, 2: 6.2, 3: 3.3 }; for (const n of [1, 2, 3]) { const q = un(t, T.trois + (n - 1) * .25) * (1 - B); num(n, 1, 2, q, H1[n]); num(n, -1, 2, un(t, T.six + (n - 1) * .1) * (1 - B), H1[n]); }
      const x = v ? 0 : 6.75, y = v ? -3.45 : 0, W = v ? 10.8 : 7.4, H = v ? 4.2 : 7.6, c = seg(t, T.d + .2, T.d + .7), z = v ? .52 : .58, n1 = un(t, b1 + .6), n2 = un(t, T.trois - .1), f2 = seg(t, T.serrees - .4, T.serrees), yy = v ? [1.4, .55, -.35, -1.35] : [2.7, 1.3, -.1, -1.75]; D.carte(x, y, W, H, c);
      Dc.eq(['(n − ½)λ ≤ ', { t: 'd', c: K.d }], x, y + yy[0], z * 1.15, c); D.groupe(1 - B, () => { Dc.eq(['(n − ½) × ', { t: _('2,0', '2.0'), c: K.lo }, ' ≤ ', { t: _('6,0', '6.0'), c: K.d }], x, y + yy[1], z, n1); Dc.eq([_('n ≤ 3,5 donc n = 1, 2, 3', 'n ≤ 3.5 so n = 1, 2, 3')], x, y + yy[2], z * .92, n2); Dc.eq([{ b: _('3 + 3 = 6 lignes', '3 + 3 = 6 lines'), c: Dc.P.bleu }], x, y + yy[3], z * 1.05, un(t, T.six)); });
      if (B > 0) { Dc.eq(['(n − ½) × ', { t: _('1,2', '1.2'), c: K.lo }, ' ≤ ', { t: _('6,0', '6.0'), c: K.d }], x, y + yy[1], z, B); Dc.eq([_('n ≤ 5,5 donc 5 de chaque côté', 'n ≤ 5.5 so 5 on each side')], x, y + yy[2], z * .80, f2); Dc.eq([{ b: _('10 lignes', '10 lines'), c: Dc.P.bleu }], x, y + yy[3], z * 1.05, f2); }
    },

    7(t) {
      const v = D.v, s = SC[7].t0, b1 = dbt(7, 1), b2 = dbt(7, 2), b3 = dbt(7, 3), C_ = scene(t, b2, b3), M = 1 - C_; Lu.salle();
      if (M > 0) D.groupe(M, () => {                                                                // a laser, one slit, then two, seen from above
        const deux = t > b1 - .1, xl = v ? -3.0 : -6.6, xf = v ? -1.6 : -3.4, L0 = v ? 3.6 : 7.6, lx = seg(t, T.loin - .8, T.loin + .2), xe = xf + L(L0, v ? 6.4 : 12.4, lx), H = v ? 7.2 : 6.5, Yc = v ? .6 : 0, z = v ? 2.2 : 2.8, et = seg(t, T.etaler - .5, T.etaler + .5), d = L(v ? .75 : .8, v ? .42 : .45, seg(t, T.proches - .5, T.proches + .3)), g = .10;
        Lu.laser(xl, Yc, z); Lu.rayon([[xl, Yc], [xf, Yc]], 650, 1, { w: .22 }); const G = deux ? [-d / 2, d / 2] : [0], trous = G.map(q => [Yc + q - g, Yc + q + g]);
        const f = q => { const S = v ? .40 : .30; for (const o of [1, .72, .46]) Lu.nappe([[xf, Yc + q + g], [xe, Yc + q + (xe - xf) * S * o]], [[xf, Yc + q - g], [xe, Yc + q - (xe - xf) * S * o]], 650, .10 * et); }; G.forEach(f); Lu.mur(xf, trous, Yc - H / 2, Yc + H / 2, 1, { c: '#7f88a0', e: .2 });
        const p = seg(t, T.noires - .7, T.noires); D.plaque(xe + .35, Yc, .7, H, '#12152b', 1, .05); const S_ = (xe - xf) * (v ? .40 : .30) / (H / 2); Lu.figure(xe + .35, Yc, .62, H - .1, u => { const w = Lu.sinc2(u / S_ * .95); return et * w * (deux ? L(.8, Math.cos(Math.PI * u * L(4.2, 5.0, seg(t, T.proches, T.loin)) * 1.0) ** 2 * 1.15, p) : .9); }, { nm: 650, v: 1, r: .04, expo: 2.2 });
        lab(_('une fente', 'one slit'), xf, Yc - H / 2 - .5, (deux ? 0 : 1) * un(t, s + .8), '#ffffff', .46); lab(_('deux fentes', 'two slits'), xf, Yc - H / 2 - .5, (deux ? 1 : 0) * (1 - un(t, T.proches - .3)), '#ffffff', .46); lab(_('prédiction', 'prediction'), xe - (v ? .3 : .2), Yc + H / 2 + .5, un(t, T.etaler), Dc.P.or, .48);
        const n = vu(t, T.noires - .1, b2); if (n > 0) D.nom(_('noir', 'dark'), xe - (v ? 1.3 : 2.0), Yc - (v ? 2.9 : 2.75), [xe + .1, Yc - H / 2 * (1.5 / 4.2)], { al: n, size: .46 }); const pr = un(t, T.proches); if (pr > 0) { lab(_('fentes très proches', 'slits very close together'), xf + (v ? .3 : 0), Yc - H / 2 - .5, pr, '#ffffff', .46); Dc.cote(xf + .3, Yc + H / 2 - .5, xe - .1, Yc + H / 2 - .5, '', lx, { c: '#ffffff', w: .08 }); lab(_('écran éloigné', 'screen far away'), (xf + xe) / 2, Yc + H / 2 - .5, lx, '#ffffff', .46); }
      });
      if (C_ > 0) D.groupe(C_, () => {                                                              // the two wavelengths
        const y1 = v ? 3.2 : 2.0, y2 = v ? -.9 : -1.35, W = v ? 9.6 : 18, lo = v ? 4.8 : 6.0, f = un(t, T.fois); Lu.onde(-W / 2, y1, W / 2, y1, lo, v ? .8 : .85, (t - b2) * .35, '#7fb8ff', 1, { w: .16, lueur: 1 }); lab(_('eau : 2,0 cm', 'water: 2.0 cm'), 0, y1 + (v ? 1.55 : 1.45), 1, Dc.P.bleu, .52); Lu.onde(-W / 2, y2, W / 2, y2, .16, v ? .30 : .32, (t - b2) * 1.1, 550, 1, { w: .05 }); lab(_('lumière verte : 0,000 055 cm', 'green light: 0.000 055 cm'), 0, y2 + .98, 1, Dc.P.vert, .5); Dc.mot(_('36 000 fois plus courte', '36,000 times shorter'), 0, y2 - (v ? 1.6 : 1.35), .72, f, { c: '#ffe08a', bord: '#0f1330' });
      });
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, b1 = dbt('bilan', 1), w = v ? 10.4 : 10.0, h = v ? 4.7 : 7.0, lo = v ? .85 : 1.0, B = seg(t, b1 - .3, b1 + .2), g0 = seg(t, b1 - .9, b1 - .2), X = v ? [0, 0] : [L(0, -5.3, g0), 5.3], Y = v ? [L(.6, 2.95, g0), -2.6] : [.1, .1], tr = (t - s) * .9, xm = -w / 2 + 2.6, g = lo * .5, e = lo * 1.6, ys = -h / 2 + (v ? .7 : .85);
      D.plaque(X[0], Y[0], w + .36, h + .36, '#7f88a0', 1, .22); Lu.jouer(Lu.champ('cb0' + v, { w, h, lo, mur: { x: xm, trous: [[-g, g]] }, k: 2 }), X[0], Y[0], tr); Lu.mur(X[0] + xm, [[Y[0] - g, Y[0] + g]], Y[0] - h / 2, Y[0] + h / 2); lab('diffraction', X[0] + 1.8, Y[0] + h / 2 - .7, un(t, T.be), '#ffffff', .5);
      if (B > 0) { D.plaque(X[1], Y[1], w + .36, h + .36, '#7f88a0', B, .22); Lu.jouer(Lu.champ('cb1' + v, { w, h, lo, sources: [[-e, ys], [e, ys]], r0: lo * 1.8 }), X[1], Y[1], tr, { al: B }); Lu.nodales(X[1], Y[1] + ys, e, lo, .4, h - 1, B * un(t, T.bn), { w: .10, xmax: w / 2 - .15 }); Lu.pointe(X[1] - e, Y[1] + ys, .26, tr, K.un, B); Lu.pointe(X[1] + e, Y[1] + ys, .26, tr, K.deux, B); lab('(n − ½)λ', X[1] + (v ? 3.6 : 3.45), Y[1] + ys + .1, un(t, T.bd), Dc.P.orange, .56); }
    }
  };
}

/* the picture to label */
const PLANCHES = { schema: d => { const g = D; D = d; try { const lo = 1.9, e = 2.35, Y = -2.65, F = Lu.champ('planche', { w: 15.6, h: 8.6, lo, sources: [[-e, Y], [e, Y]], r0: lo * 1.5 }); Lu.jouer(F, 0, 0, .1, { r: .2 }); D.ligne([[0, Y + .5], [0, 3.1]], '#ffd35c', .13, 1); for (const n of [1, 2]) Lu.nodales(0, Y, e, lo, .5, 6.3, 1, { n, cote: 1, w: .12, xmax: 7.4, plein: 1 }); Lu.pointe(-e, Y, .34, 0, Lu.C.un, 1); Lu.pointe(e, Y, .34, 0, Lu.C.deux, 1); Dc.cote(-e, Y - .85, e, Y - .85, '', 1, { c: '#ffffff', w: .10 }); } finally { D = g; } } };
