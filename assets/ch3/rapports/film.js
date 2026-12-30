/* what this film shares with its activities */
const RP = {
  n: s => Me.ecris(s),
  /* what we know in blue, what we want in green */
  CON: '#1f55e0', CHE: '#0b6b3c', ROUGE: '#c2262e',
  FOND: { 'H₂': '#e3e9f6', 'O₂': '#ffdcd6', 'H₂O': '#cfe8fb', 'N₂': '#d8e1ff', 'NH₃': '#e2dcfa' },
  /* balanced equations for the questions, each with a sentence that says what goes on */
  EQ: Qu.EQ, eq: e => Qu.eq(e),
  cercle(x, y, r, w, c, al) { D.ligne(Array.from({ length: 49 }, (_, i) => [x + r * Math.cos(i * Math.PI / 24), y + r * Math.sin(i * Math.PI / 24)]), c, w, al, { ferme: 1 }); },
  /* a bicycle wheel: (x, y) = its hub, r = radius, a = angle */
  roue(x, y, r, al = 1, a = 0) {
    if (al < .01) return; this.cercle(x, y, r * .95, Math.max(.05, r * .10), '#262c3d', al); this.cercle(x, y, r * .86, Math.max(.025, r * .055), '#b9c3d4', al);
    for (let i = 0; i < 8; i++) { const b = a + i * Math.PI / 8, c = Math.cos(b) * r * .84, s = Math.sin(b) * r * .84; D.ligne([[x - c, y - s], [x + c, y + s]], '#8d98ae', Math.max(.016, r * .017), al); } D.ball_([x, y], r * .10, '#39415a', al); D.ball_([x, y], r * .045, '#c8cfdc', al);
  },
  /* the frame with its saddle, handlebar and pedals, without wheels. (x, y) = middle between the two hubs, z = units for one metre */
  cadre(x, y, z, al = 1, c = '#d8452f') {
    if (al < .01) return; const P = (a, b) => [x + a * z, y + b * z], T = (L_, w, q = c) => D.tube(L_.map(p => P(...p)), w * z, q, al), N = '#262c3d';
    D.ligne([P(-.07, -.06), P(-.16, .07)], '#39415a', .028 * z, al); D.ligne([P(-.215, .075), P(-.115, .075)], N, .034 * z, al);
    T([[-.50, 0], [-.215, .41]], .028); T([[-.50, 0], [-.07, -.06]], .032); T(D.lisse([[.395, .29], [.44, .17], [.53, 0]], 5), .036); T([[-.07, -.06], [-.262, .53]], .040); T([[-.215, .41], [.352, .425]], .042); T([[.37, .36], [-.07, -.06]], .050); T([[.335, .47], [.398, .28]], .052);
    D.ligne(D.lisse([P(-.40, .565), P(-.32, .575), P(-.20, .548), P(-.13, .54)], 5), N, .058 * z, al); T([[.337, .46], [.322, .545]], .030, '#5a647b'); D.ligne(D.lisse([P(.315, .55), P(.41, .56), P(.478, .515), P(.462, .435), P(.385, .415)], 6), N, .036 * z, al);
    this.cercle(...P(-.07, -.06), .078 * z, .026 * z, '#4a5268', al); D.ball_(P(-.07, -.06), .030 * z, '#39415a', al); D.ligne([P(-.07, -.06), P(.02, -.19)], '#39415a', .028 * z, al); D.ligne([P(-.03, -.195), P(.07, -.195)], N, .034 * z, al);
  },
  /* the whole bicycle: from .845 z on the left to .875 z on the right, from -.345 z to .59 z. o.a = angle of the wheels, o.d = [shift of the rear wheel, of the front wheel], o.r = their opacity */
  velo(x, y, z, al = 1, o = {}) { const r = .345 * z, d = o.d || [0, 0], q = al * (o.r ?? 1), a = o.a || 0; this.roue(x - .50 * z + d[0], y, r, q, a - d[0] / r); this.roue(x + .53 * z + d[1], y, r, q, a - d[1] / r); this.cadre(x, y, z, al, o.c); },
  /* one mole of a substance in a box: (x, y) = middle, w = width, height .92 w. o.mot = words on its band, o.t: the molecules move */
  boite(f, x, y, w, al = 1, o = {}) {
    if (al < .01) return; const h = .92 * w, c = this.FOND[f] || '#e8eef9', hb = .27 * h, t = o.t || 0, k = { 'H₂': .17, 'O₂': .19, 'H₂O': .185, 'N₂': .19, 'NH₃': .185 }[f] || .18; D.pic('ombre', x, y - h / 2, w * 1.3, al * .45, 0, .16); D.plaque(x, y, w, h, sombre(c, .36), al, .07 * w); D.plaque(x, y, w - .07, h - .07, c, al, .06 * w);
    [[-.27, .26], [.10, .33], [.30, .13], [-.06, .09], [-.32, -.05], [.16, -.10]].forEach(([p, q], i) => { const e = Ch.errer(i + f.length * 3, t * .8, .022 * w); Qu.petit(f, x + p * w + e[0], y + q * h + e[1] + .02 * h, k * w, al, i * 1.3 + t * .4); });
    D.plaque(x, y - h / 2 + hb / 2 + .035, w - .07, hb, '#ffffff', al, .05 * w); D.big(o.mot || '1 mol', x, y - h / 2 + hb / 2 + .045, hb * .70, al, { w: 750, note: false });
  },
  /* a plate with a formula and an amount: (x, y) = middle */
  plaque(f, m, x, y, w, h, al = 1, c = '#cfe0ff') { if (al < .01) return; D.plaque(x + .03, y - .06, w, h, 'rgba(27,22,51,.18)', al, .12 * h); D.plaque(x, y, w, h, sombre(c, .38), al, .12 * h); D.plaque(x, y, w - .08, h - .08, c, al, .10 * h); D.big(f, x, y + h * .17, h * .36, al, { w: 800, note: false }); D.big(m, x, y - h * .24, h * .30, al, { w: 650, note: false }); },
  /* a steel ball on legs that holds a gas: (x, y) = middle of the ball */
  cuve(x, y, r, c, s, al = 1) { if (al < .01) return; D.pic('ombre', x, y - r * 1.32, r * 2.7, al * .45, 0, .16); for (const k of [-.62, 0, .62]) D.plaque(x + k * r, y - r * .82, r * .11, r * 1.0, '#66718a', al, .02); D.ball(c, x, y, r, al, '', {}); D.big(s, x, y, r * .74, al, { w: 800, note: false }); },
  /* the reactor of a plant, with a window where the gases touch the hot catalyst: (x, y) = middle, w x h */
  reacteur(x, y, w, h, al, t, k = 1) {
    if (al < .01) return; D.pic('ombre', x, y - h / 2 - .32, w * 2.0, al * .5, 0, .14); for (const q of [-1, 1]) D.plaque(x + q * w * .34, y - h / 2 - .08, .14 * w, .56, '#5f6a80', al, .02); D.plaque(x, y, w, h, '#77829a', al, w * .48); D.plaque(x, y, w * .93, h - .07 * w, '#b2bccd', al, w * .45); D.plaque(x - w * .27, y, w * .15, h * .74, '#e6ebf3', al * .9, w * .07); for (const q of [-.30, .30]) D.plaque(x, y + q * h, w * 1.08, .13, '#66718a', al, .03);
    const L_ = w * .56, H = h * .44, X0 = x + w * .06; D.plaque(X0, y, L_ + .10, H + .10, '#4c5670', al, .10 * w); D.plaque(X0, y, L_, H, '#2b2032', al, .08 * w); D.coupe(() => D.rr(D.X(X0 - L_ / 2), D.Y(y + H / 2), L_ * D.u, H * D.u, .08 * w * D.u), () => { Re.lueur(X0, y - H * .5, w * .75, al * .8, '255,150,60'); for (let i = 0; i < 24; i++) D.ball_([X0 + (i % 6 - 2.5) * L_ * .17 + (Math.floor(i / 6) % 2) * L_ * .08, y - H * .46 + Math.floor(i / 6) * L_ * .15], L_ * .085, i % 3 ? '#8a5a48' : '#a06a50', al);
      for (let i = 0; i < 6; i++) { const u = mod(t * .16 + i / 6, 1), f = u > .5 ? 'NH₃' : i % 3 ? 'H₂' : 'N₂', e = Ch.errer(i + 2, t, .12 * w); Qu.petit(f, X0 + e[0] + (i % 2 - .5) * L_ * .32, y - H * .30 + u * H * .80, .23 * w, al * k * bump(u, -.02, 1.02), i + t); } });
  }
};

function creerFilm({ at, SC, _, LG }) {
  const { lab, vu, sc, tot, ROUGE, BLEU, VERT, OR, GRIS } = S3, blanc = '#ffffff', { n, CON, CHE } = RP, dbt = (q, i = 0) => SC[q].beats[i].t0, EAU = '2 H₂ + O₂ → 2 H₂O', AMM = 'N₂ + 3 H₂ → 2 NH₃';
  const M_ = (s, i, ...noms) => Object.fromEntries(noms.map(q => [q, at(s, i, q)])), RECETTE = _('1 cadre + 2 roues → 1 vélo', '1 frame + 2 wheels → 1 bicycle'), Q_ = Re.tient('H₂ + O₂ → H₂O', [2, 1, 2], 9.6, 3.0, 1.0);
  /* an equation with some of its coefficients on a yellow plate */
  const surligne = (e, x, y, q, al, o, I, k) => { const E = Re.equation(e, x, y, q, 0, o); if (k > .01) for (const i of I) D.plaque(E[i].cx, y, .84 * E.q, 1.34 * E.q, '#ffd873', k, .2 * E.q); return Re.equation(e, x, y, q, al, o); };
  /* a coloured number in front of a drawing */
  const nb = (s, x, y, q, al) => D.big(s, x, y, q, al, { w: 800, note: false, c: CON });

  return {
    0(t) {
      const v = D.v, b1 = dbt(0, 1), b2 = dbt(0, 2), a = sc(t, SC[0].t0, b2), c = sc(t, b2), m = { ...M_(0, 0, 'velo', 'roues'), ...M_(0, 1, 'eq', 'mol'), ...M_(0, 2, 'dix') };
      if (a > 0) {
        const g = seg(t, b1 - .4, b1 + .5), z = v ? L(4.6, 2.9, g) : L(5.0, 2.9, g), x = v ? 0 : L(0, -6.6, g), y = v ? L(-.6, 3.0, g) : L(-.35, 1.0, g), k = 1 - ez(seg(t, m.roues - .5, m.roues + .7)), f = y - 1.02 * z * .52, pied = a * (1 - g);
        if (pied > .01) { D.plaque(0, v ? -3.6 : -2.75, v ? 10.8 : 24, .10, '#c3cbd9', pied, .02); const X = x - .235 * z, Y = v ? -3.55 : -2.70; D.plaque(X, Y + .08, 1.9, .16, '#66718a', pied, .06); D.plaque(X, (Y + y + .20 * z) / 2, .16, y + .20 * z - Y, '#8e98ad', pied, .04); D.plaque(X + .10, y + .22 * z, .52, .30, '#39415a', pied, .08); }
        RP.velo(x, y, z, a, { d: [-k * 7, k * 7], r: seg(t, m.roues - .6, m.roues - .2), a: -.3 });
        lab(RECETTE, x, v ? L(-4.6, .95, g) : L(-3.55, -.75, g), a * tot(t, m.roues + .5), blanc, v ? .54 : L(.66, .54, g));
        const e = a * seg(t, b1 + .1, b1 + .6), X = v ? 0 : 4.6, u = t - m.mol + .2, q = u < 0 ? 0 : ez(seg(mod(u, 5.2), .3, 1.9)) * (1 - seg(mod(u, 5.2), 4.7, 5.2)); if (e > 0) { Re.joue(Q_.S, q, X, v ? -1.5 : 1.35, { z: Q_.z * (v ? 1.1 : 1.22), al: e * (.35 + .65 * tot(t, m.mol)) }); Re.equation(EAU, X, v ? -4.2 : -1.35, v ? .90 : 1.05, e, { c: [2, 1, 2], larg: v ? 10 : 10.6 }); }
      }
      if (c > 0) {
        Re.equation(EAU, 0, v ? 4.3 : 3.0, v ? .90 : 1.05, c, { c: [2, 1, 2] }); const xg = v ? -2.65 : -4.6, xd = v ? 2.65 : 4.6, y = v ? .5 : .0, r1 = v ? 2.0 : 2.05, r2 = Ga.rayon(5, 10, r1), e1 = c * tot(t, b2 + .2), e2 = c * tot(t, m.dix + .4);
        const gaz = (f, x, r, nn, al) => Ga.ballon(x, y, r, al, { c: f === 'H₂' ? '#7f9bd8' : '#e2705f', dans: () => Qu.cercle(nn).P.forEach(([p, q], i) => { const e = Ch.errer(i + nn, t, .07); Qu.petit(f, x + p * r * .86 + e[0], y + q * r * .86 + e[1], .46, al, i + t * .4); }) }); gaz('H₂', xg, r1, 20, e1); gaz('O₂', xd, r2, 10, e2);
        lab(_('10 mol de H₂', '10 mol of H₂'), xg, y - 3.35, c * tot(t, m.dix), blanc, v ? .60 : .70); lab(_('… mol de O₂', '… mol of O₂'), xd, y - 3.35, e2, OR, v ? .60 : .70); D.big('?', xd + r2 + (v ? .3 : .6), y + r2 + .1, v ? 1.3 : 1.6, e2, { w: 800, note: false, c: '#c96a00' });
      }
    },

    1(t) {
      const v = D.v, a = sc(t, SC[1].t0), m = { ...M_(1, 0, 'un', 'roues'), ...M_(1, 1, 'cinq', 'dixr'), ...M_(1, 2, 'rapport', 'cadre') }, z = v ? 1.50 : 2.1, y = L(v ? .9 : .1, v ? 3.75 : 2.15, seg(t, m.cinq - 1.1, m.cinq - .3)), r = .345 * z, e1 = a * tot(t, m.un + .2), e2 = a * tot(t, m.roues - .1), e3 = a * tot(t, m.roues + .5), S = v ? .80 : 1.15;
      const X = v ? { n1: -5.0, c: -3.75, p: -2.4, n2: -1.75, r1: -.95, r2: .13, f0: .85, f1: 1.75, n3: 2.2, v: 3.75 } : { n1: -9.8, c: -7.85, p: -5.35, n2: -4.15, r1: -2.85, r2: -1.25, f0: .10, f1: 2.05, n3: 3.0, v: 5.75 };
      nb('1', X.n1, y + .15 * z, S, e1); RP.cadre(X.c, y, z, e1); D.big('+', X.p, y + .15 * z, S, e2, { w: 650, note: false }); nb('2', X.n2, y + .15 * z, S, e2); RP.roue(X.r1, y + .10 * z, r, e2, .2); RP.roue(X.r2, y + .10 * z, r, e2, .6); D.arrow(X.f0, y + .15 * z, X.f1, y + .15 * z, e3, INK, .09); nb('1', X.n3, y + .15 * z, S, e3); RP.velo(X.v, y, z, e3);
      /* the same recipe five times */
      const k1 = i => a * tot(t, m.cinq - .1 + .10 * i), k2 = i => a * tot(t, m.dixr - .2 + .06 * i), k3 = i => a * tot(t, m.dixr + .7 + .10 * i); D.ligne([[v ? -5.2 : -10, v ? 2.72 : .92], [v ? 5.2 : 10, v ? 2.72 : .92]], '#cdd3e0', .035, k1(0));
      if (v) { nb('5', -4.95, 1.72, S, k1(0)); nb('10', -4.75, .05, S, k2(0)); nb('5', -4.95, -1.72, S, k3(0)); for (let i = 0; i < 5; i++) { RP.cadre(-3.25 + i * 1.85, 1.50, 1.32, k1(i)); RP.velo(-3.15 + i * 1.88, -1.90, 1.02, k3(i)); } for (let i = 0; i < 10; i++) RP.roue(-3.55 + i * .905, .05, .40, k2(i), i); }
      else { nb('5', X.n1, -.55, S, k1(0)); nb('10', X.n2 - .10, -.55, S, k2(0)); nb('5', X.n3, -.55, S, k3(0)); for (let i = 0; i < 5; i++) { const j = i > 2 ? 1 : 0; RP.cadre(-8.5 + (i % 3 + .5 * j) * 1.12, -.05 - 1.30 * j, 1.0, k1(i)); RP.velo(4.85 + (i % 3 + .5 * j) * 2.0, -.05 - 1.30 * j, 1.08, k3(i)); } for (let i = 0; i < 10; i++) RP.roue(-2.90 + (i % 5) * .72, .02 - Math.floor(i / 5) * .95, .34, k2(i), i); }
      const w = [_('10 roues', '10 wheels'), _('5 cadres', '5 frames'), _('2 roues', '2 wheels'), _('1 cadre', '1 frame')]; S3.calc([[w[0], w[1]], '=', [w[2], w[3]]], 0, v ? -4.15 : -3.05, v ? .74 : .72, a, { k: i => i === 0 ? tot(t, m.rapport) : tot(t, m.cadre - .7), c: { 2: CHE } });
    },

    2(t) {
      const v = D.v, a = sc(t, SC[2].t0), m = { ...M_(2, 0, 'molecules', 'eau'), ...M_(2, 1, 'douze', 'million'), ...M_(2, 2, 'avo', 'moles') }, X = v ? [-3.5, -.15, 3.5] : [-3.1, 2.2, 7.6], F = ['H₂', 'O₂', 'H₂O'], K = [2, 1, 2], S = v ? .84 : 1.05, ye = v ? 4.75 : 3.15, d = v ? 0 : -8.0;
      F.forEach((f, i) => D.mots([...(K[i] > 1 ? [[K[i] + ' ', CON, 800]] : []), [f, INK, 700]], X[i], ye, S, a)); D.big('+', (X[0] + X[1]) / 2 + (v ? .25 : .25), ye, S, a, { w: 650, note: false }); { const g = (X[1] + X[2]) / 2, l = v ? .55 : .95; D.arrow(g - l - (v ? .28 : .1), ye, g + l - (v ? .28 : .1), ye, a, INK, .08); }
      const Y = v ? [2.85, .65, -1.60, -3.95] : [1.45, -.15, -1.62, -3.0], T = [m.molecules - .2, m.douze - .2, m.million - .2, m.avo - .2], H = v ? 1.95 : 1.36, nom = [_('molécules', 'molecules'), '× 12', '× ' + S3.nb(1e6), '× ' + n('6,02 × 10²³')];
      Y.forEach((y, r) => { const e = a * tot(t, T[r]); D.plaque(0, y, v ? 10.6 : 20.6, H, ['#dfe6f4', '#c6d2e8', '#eef2fb', '#d6f0df'][r], e, .12); D.big(nom[r], v ? 0 : d, v ? y + H * .33 : y, v ? .42 : .60, e, { w: 650, note: false, c: '#42527c' }); });
      const y0 = Y[0] - (v ? .32 : 0), y1 = Y[1] - (v ? .30 : 0), z = v ? .88 : .95, e = a * tot(t, T[0]), eq = i => a * tot(t, (i === 2 ? m.eau : m.molecules) - .2), kd = a * tot(t, T[1]); F.forEach((f, i) => { for (let j = 0; j < K[i]; j++) Qu.petit(f, X[i] + (K[i] > 1 ? (j - .5) * (v ? 1.3 : 1.7) : 0), y0, z, eq(i), i === 2 ? 0 : .35 + j * 2.2 + .15 * Math.sin(t + j)); });
      const lf = v ? 2.9 : 3.0, hf = v ? 1.05 : 1.12; F.forEach((f, i) => { const N = 12 * K[i]; Qu.foule(X[i] + (v ? 0 : .55), y1, K[i] > 1 ? lf : lf * .56, hf, [[f, N]], { t, al: kd, z: v ? .235 : .25 }); if (!v) D.big(String(N), X[i] - (K[i] > 1 ? 1.55 : 1.0), y1, .60, kd, { w: 750, note: false }); });
      const mil = a * tot(t, T[2]); F.forEach((f, i) => D.big(S3.nb(K[i] * 1e6), X[i], Y[2] - (v ? .30 : 0), v ? .54 : .72, mil, { w: 700, note: false }));
      F.forEach((f, i) => { const q = a * tot(t, m.moles - .3 + .12 * i); D.big(K[i] + ' mol', X[i], Y[3] - (v ? .30 : 0), v ? .76 : .95, q, { w: 800, note: false, c: CHE }); });
    },

    3(t) {
      const v = D.v, b3 = dbt(3, 3), a = sc(t, SC[3].t0), m = { ...M_(3, 0, 'dix'), ...M_(3, 1, 'coef', 'rap'), ...M_(3, 2, 'haut', 'bas'), ...M_(3, 3, 'annulent', 'cinq') };
      surligne(EAU, 0, v ? 4.75 : 3.2, v ? .88 : 1.05, a, { c: [2, 1, 2], un: 1 }, [0, 1], a * vu(t, m.coef - .3, dbt(3, 2)));
      const xg = v ? -2.75 : -5.4, xd = v ? 2.75 : 5.4, y = v ? 2.55 : .85, r1 = v ? 1.28 : 1.42, r2 = Ga.rayon(5, 10, r1), e1 = a * tot(t, m.dix - .3), k = tot(t, m.cinq - .2);
      const gaz = (f, x, r, nn, al) => Ga.ballon(x, y, r, al, { c: f === 'H₂' ? '#7f9bd8' : '#e2705f', dans: () => Qu.cercle(nn).P.forEach(([p, s], i) => { const e = Ch.errer(i + nn, t, .05); Qu.petit(f, x + p * r * .86 + e[0], y + s * r * .86 + e[1], .34, al, i + t * .4); }) }); gaz('H₂', xg, r1, 20, e1); gaz('O₂', xd, r2, 10, e1 * (.28 + .72 * k)); D.big('?', xd, y, 1.5, e1 * (1 - k), { w: 800, note: false, c: '#c96a00' });
      lab(_('10 mol de H₂', '10 mol of H₂'), v ? xg : xg - 3.75, v ? y - 2.0 : y, e1, blanc, v ? .54 : .62); lab(k > .5 ? _('5 mol de O₂', '5 mol of O₂') : _('… mol de O₂', '… mol of O₂'), v ? xd : xd + 3.45, v ? y - 2.0 : y, e1, k > .5 ? VERT : OR, v ? .54 : .62);
      /* the calculation comes part by part, always in the same place */
      const yc = v ? -2.95 : -2.45, C = S3.calc(v ? ['10 <mol H₂>', '×', ['1 mol O₂', '2 <mol H₂>'], '|', '= 5 mol O₂'] : ['10 <mol H₂>', '×', ['1 mol O₂', '2 <mol H₂>'], '= 5 mol O₂'], 0, yc, v ? .84 : .92, a, { k: i => i === 0 ? tot(t, m.dix) : i === 1 ? tot(t, dbt(3, 2) - .5) : i === 2 ? tot(t, m.rap) : tot(t, m.cinq), barre: seg(t, m.annulent - .3, m.annulent + .4), c: { 0: CON, 3: CHE }, larg: v ? 10.2 : 19 });
      const f = C[2], e = a * vu(t, m.haut - .2, b3 - .1), h = v ? .70 : .72; if (f && e > 0) { const g = a * vu(t, m.bas - .2, b3 - .1), W = f[2] * 2 + .3, H = v ? 1.0 : 1.08; D.cadreFin(f[0], f[1] + h, W, H, e, CHE, .07); D.cadreFin(f[0], f[1] - h, W, H, g, CON, .07); if (v) { lab(_('ce qu’on cherche', 'what we want'), f[0] - .2, f[1] + 1.75, e, VERT, .48); lab(_('ce qu’on connaît', 'what we know'), f[0] - .2, f[1] - 1.75, g, BLEU, .48); } else { lab(_('ce qu’on cherche', 'what we want'), f[0] + W / 2 + 2.7, f[1] + h, e, VERT, .56); lab(_('ce qu’on connaît', 'what we know'), f[0] + W / 2 + 2.7, f[1] - h, g, BLEU, .56); } }
    },

    4(t) {
      const v = D.v, b3 = dbt(4, 3), a = sc(t, SC[4].t0), m = { ...M_(4, 0, 'cinquante', 'reacteur'), ...M_(4, 1, 'h2'), ...M_(4, 2, 'n2'), ...M_(4, 3, 'rap', 'volumes') };
      Re.equation(AMM, 0, v ? 4.85 : 3.3, v ? .88 : 1.0, a, { c: [1, 3, 2] });
      const g_ = 1 - ez(seg(t, m.h2 - 2.2, m.h2 - 1.3)), dg = v ? 0 : 5.0 * g_, hg = v ? -2.2 * g_ : 0, G = v ? { xt: -4.1, yn: 3.0 + hg, yh: .55 + hg, rn: .72, rh: .95, xr: -.55, yr: 1.65 + hg, w: 1.35, h: 3.5, xp: 3.7, yp: 1.65 + hg, rp: .95 } : { xt: -9.0 + dg, yn: .82, yh: -1.80, rn: .85, rh: 1.12, xr: -5.0 + dg, yr: -.30, w: 1.55, h: 4.1, xp: -1.0 + dg, yp: -.35, rp: 1.08 }, T = (P, k) => { D.tube(P, v ? .20 : .22, '#97a2b6', a); const q = k * a; if (q > .02) for (let i = 0; i < 3; i++) { const u = mod(t * .45 + i / 3, 1), j = u * (P.length - 1), l = Math.min(P.length - 2, Math.floor(j)), p = mix(P[l], P[l + 1], j - l); D.ball_(p, .075, '#ffffff', q * bump(u, -.1, 1.1)); } };
      const xl = G.xr - G.w / 2, xm = (G.xt + G.rh + xl) / 2; T([[G.xt + G.rn * .8, G.yn], [xm, G.yn], [xm, G.yr + .30], [xl + .1, G.yr + .30]], tot(t, m.n2)); T([[G.xt + G.rh * .8, G.yh], [xm, G.yh], [xm, G.yr - .20], [xl + .1, G.yr - .20]], tot(t, m.h2)); T([[G.xr + G.w / 2 - .1, G.yp], [G.xp - G.rp * .8, G.yp]], tot(t, m.cinquante));
      RP.cuve(G.xt, G.yn, G.rn, '#9db4f4', 'N₂', a); RP.cuve(G.xt, G.yh, G.rh, '#cfd8ea', 'H₂', a); RP.cuve(G.xp, G.yp, G.rp, '#b9aaf0', 'NH₃', a); RP.reacteur(G.xr, G.yr, G.w, G.h, a, t, tot(t, m.reacteur));
      const S = v ? .46 : .54, ln = tot(t, m.n2), lh = tot(t, m.h2); lab('50 mol', G.xp, G.yp - G.rp * 1.75 - .1, a * tot(t, m.cinquante), VERT, S); const dl = v ? .1 : 0; lab(lh > .5 ? '75 mol' : '… mol', G.xt + (v ? 1.6 : -.0), v ? G.yh - 1.35 : G.yh - G.rh * 1.55 - .1, a * tot(t, m.reacteur), lh > .5 ? BLEU : OR, S); lab(ln > .5 ? '25 mol' : '… mol', G.xt + (v ? 1.6 : -.0), v ? G.yn + .82 : G.yn + G.rn + .45, a * tot(t, m.reacteur), ln > .5 ? BLEU : OR, S);
      const c = a * (1 - seg(t, b3 - .3, b3 + .2)), xc = v ? 0 : 5.6, zc = v ? .64 : .66, o = (T_, k) => ({ k: i => i < 3 ? tot(t, T_ - 1.1) : tot(t, T_), barre: seg(t, T_ - .5, T_), c: { 0: CON, [k]: CHE }, larg: v ? 10.4 : 10.4 }); if (c > 0) { S3.calc(['50 <mol NH₃>', '×', ['3 mol H₂', '2 <mol NH₃>'], '= 75 mol H₂'], xc, v ? -2.35 : 1.0, zc, c, o(m.h2, 3)); S3.calc(['50 <mol NH₃>', '×', ['1 mol N₂', '2 <mol NH₃>'], '= 25 mol N₂'], xc, v ? -4.45 : -1.75, zc, c, o(m.n2, 3)); }
      const e = a * seg(t, b3 + .1, b3 + .6), w = v ? 2.0 : 1.95, y = v ? -2.9 : .15, dx = v ? 2.2 : 2.15; if (e > 0) { for (let i = 0; i < 3; i++) RP.boite('H₂', xc + (i - 1.62) * dx, y, w, e * tot(t, m.rap - .4 + .15 * i), { t, mot: '1 L' }); RP.boite('N₂', xc + 1.62 * dx, y, w, e * tot(t, m.rap + .2), { t, mot: '1 L' }); const u = e * tot(t, m.volumes - .3); lab(_('3 volumes de H₂', '3 volumes of H₂'), v ? -2.3 : xc - .62 * dx, y - w * .5 - .62, u, blanc, v ? .46 : .56); lab(_('1 volume de N₂', '1 volume of N₂'), v ? 3.05 : xc + 1.72 * dx, y - w * .5 - .62, u, blanc, v ? .46 : .56); }
    },

    5(t) {
      const v = D.v, b2 = dbt(5, 2), b3 = dbt(5, 3), a = sc(t, SC[5].t0), m = { ...M_(5, 0, 'comprime', 'mg'), ...M_(5, 1, 'deux', 'hcl'), ...M_(5, 2, 'n1', 'n2'), ...M_(5, 3, 'bica', 'une') };
      const xs = v ? -3.35 : -7.2, ys = v ? 2.75 : -1.75, w = v ? 2.55 : 4.7, tb = seg(t, m.n1 - .9, m.n1 + .9), fond = seg(t, m.n2, b3), cp = (x, y, z, al) => { D.plaque(x, y - .06 * z, z, .56 * z, '#aab6cb', al, .26 * z); D.plaque(x, y, z, .52 * z, '#ffffff', al, .24 * z); D.plaque(x, y, z * .70, .05 * z, '#cbd4e2', al, 0); };
      De.estomac(xs, ys, w, a, { k: .52, c: melange('#d9c84a', '#cfe0b4', fond), t, dans: P => { if (tb > 0 && fond < 1) { const q = mix(P(-.105, 1.05), P(-.02, -.02), tb * tb); cp(q[0], q[1], .17 * w * (1 - .55 * fond), a * (1 - fond)); } if (tot(t, m.une) > 0) Ch.bulle && [0, 1, 2, 3, 4].forEach(i => { const u = mod(t * .5 + i / 5, 1), p = P(-.22 + i * .11, L(-.28, .06, u)); Ch.bulle(p[0], p[1], .022 * w, a * tot(t, m.une) * bump(u, 0, 1)); }); } });
      const x = v ? 0 : 4.3, S = v ? .60 : .74, p1 = a * (1 - seg(t, m.deux - 1.2, m.deux - .7)), xt = v ? 2.3 : 4.3, yt = v ? 4.1 : .9, zt = v ? 2.5 : 3.6; cp(xt, yt, zt, p1 * tot(t, m.comprime - .3)); lab(_('hydroxyde de magnésium', 'magnesium hydroxide'), xt, yt - (v ? 1.25 : 1.75), p1 * tot(t, m.mg), blanc, v ? .42 : .60); D.big('Mg(OH)₂', xt, yt - (v ? 2.12 : 2.98), v ? .66 : .90, p1 * tot(t, m.mg + .3), { w: 800, note: false });
      if (v) { const q = a * (1 - p1 / (a || 1)); cp(2.3, 4.1, 2.5, q); lab(_('0,0050 mol de Mg(OH)₂', '0.0050 mol of Mg(OH)₂'), 2.3, 2.85, q * tot(t, m.n1) * (1 - seg(t, b3 - .3, b3)), blanc, .42); }
      const k1 = a * seg(t, m.deux - .8, m.deux - .3), bl = v ? 2.75 : 3.0, hh = v ? 1.30 : 1.50, B = '#cfe0ff', AC = '#ffe0c2', y1 = v ? 1.05 : 3.1, y2 = v ? -.40 : 1.45; Re.equation('Mg(OH)₂ + 2 HCl → MgCl₂ + 2 H₂O', x, y1, S, k1, { c: [1, 2, 1, 2], larg: v ? 10.4 : 11.6, lignes: 1, coul: { 0: '#1f4ea8', 1: '#a24b00' } });
      const rang = (f, y, k, nn, kk) => { const X = x - (v ? 3.43 : 3.90); RP.plaque(f, '1 mol', X, y, bl, hh, k, B); D.big(_('pour', 'for'), X + bl / 2 + (v ? .51 : .80), y, v ? .42 : .58, k, { w: 600, note: false, c: '#42527c' }); for (let i = 0; i < nn; i++) RP.plaque('HCl', '1 mol', X + bl + (v ? 1.02 : 1.60) + i * (bl + .18), y, bl, hh, k * tot(t, kk + .2 * i), AC); }; rang('Mg(OH)₂', y2, k1, 2, m.deux - .2);
      const c = a * seg(t, b2 - .2, b2 + .2) * (1 - seg(t, b3 - .3, b3 + .1)); if (c > 0) S3.calc([n('0,0050 <mol Mg(OH)₂>'), '×', ['2 mol HCl', '1 <mol Mg(OH)₂>'], '|', n('= 0,010 mol HCl')], x, v ? -3.3 : -2.0, v ? .60 : .70, c, { k: i => i === 0 ? tot(t, m.n1) : i < 3 ? tot(t, m.n1 + .5) : tot(t, m.n2), barre: seg(t, m.n2 - .8, m.n2 - .2), c: { 0: CON, 3: CHE }, larg: v ? 10.4 : 11.4 });
      const e = a * seg(t, b3 + .1, b3 + .6); Re.equation('NaHCO₃ + HCl → NaCl + H₂O + CO₂', x, v ? -2.35 : -.85, S, e, { c: [1, 1, 1, 1, 1], larg: v ? 10.4 : 11.6, lignes: 1, coul: { 0: '#1f4ea8', 1: '#a24b00' } }); rang('NaHCO₃', v ? -3.8 : -2.50, e * tot(t, m.bica - .2), 1, m.une - .2);
    },

    6(t) {
      const v = D.v, b2 = dbt(6, 2), a = sc(t, SC[6].t0, b2), c = sc(t, b2), m = { ...M_(6, 0, 'h2', 'o2'), ...M_(6, 1, 'm1', 'm2'), ...M_(6, 2, 'm3', 'meme'), ...M_(6, 3, 'trois', 'deux') };
      if (a > 0) {
        const b1 = dbt(6, 1), po = ez(seg(t, b1 - .1, b1 + .5)), k = t < b1 + .5 ? 0 : 1 - Math.exp(-3.2 * (t - b1 - .5)) * Math.cos(6 * (t - b1 - .5)), w = v ? 7.3 : 11.5, h = v ? 6.2 : 5.3, wb = v ? 1.42 : 1.92, R = S3.plateaux(0, v ? -4.6 : -3.6, w, h, k, a), up = (1 - po) * .32;
        const y = i => R[i][1] + .46 * wb + .04 + up; [-1, 1].forEach((s, j) => RP.boite('H₂', R[0][0] + s * wb * .53, y(0), wb, a * tot(t, m.h2 - .3 + .2 * j), { t })); RP.boite('O₂', R[1][0], y(1), wb, a * tot(t, m.o2 - .3), { t });
        const S = v ? .60 : .74; lab(n('4,04 g'), R[0][0], R[0][1] - (v ? .95 : .92), a * tot(t, m.m1), blanc, S); lab(n('32,00 g'), R[1][0], R[1][1] - (v ? .95 : .92), a * tot(t, m.m2), OR, S);
      }
      if (c > 0) {
        const w = v ? 1.62 : 2.2, y = v ? 2.6 : 1.55, X = v ? [-4.45, -2.70, -.55, 2.60, 4.35] : [-7.6, -5.2, -1.95, 3.7, 6.1], s = c * tot(t, b2 + .1), p = c * tot(t, m.m3 - .5); RP.boite('H₂', X[0], y, w, s, { t }); RP.boite('H₂', X[1], y, w, s, { t }); D.big('+', (X[1] + X[2]) / 2, y, v ? .8 : 1.1, s, { w: 650, note: false }); RP.boite('O₂', X[2], y, w, s, { t }); D.arrow(X[2] + w * .68, y, X[3] - w * .68, y, p, INK, .09); RP.boite('H₂O', X[3], y, w, p, { t }); RP.boite('H₂O', X[4], y, w, p, { t });
        const yn = y + w * .46 + (v ? .75 : .68); lab('3 mol', v ? -2.5 : (X[0] + X[2]) / 2, yn, c * tot(t, m.trois), OR, v ? .62 : .72); lab('2 mol', (X[3] + X[4]) / 2, yn, c * tot(t, m.deux), OR, v ? .62 : .72);
        /* the masses as two bars of the same length */
        const W = v ? 10.2 : 15.6, x0 = v ? -5.1 : -6.0, g = W / 36.04, h = v ? .95 : 1.0, ya = v ? -1.0 : -1.15, yb = v ? -3.2 : -3.15, barre = (x, l, y_, col, txt, al) => { D.plaque(x + l / 2, y_, l, h, sombre(col, .35), al, .06); D.plaque(x + l / 2, y_, l - .06, h - .06, col, al, .05); D.big(txt, x + l / 2, y_, v ? .50 : l < 2 ? .50 : .56, al, { w: 700, note: false }); }, l1 = 4.04 * g;
        if (v) { barre(x0, l1, ya, '#cfd8ea', '', s); D.big(n('4,04 g'), x0 + .75, ya + .85, .50, s, { w: 700, note: false }); } else barre(x0, l1, ya, '#cfd8ea', n('4,04 g'), s); barre(x0 + l1, W - l1, ya, '#ffb8ae', n('32,00 g'), s); barre(x0, W * ez(seg(t, m.m3 - .5, m.m3 + .3)) + .001, yb, '#9fd2f7', tot(t, m.m3) > .5 ? n('36,04 g') : '', p);
        const q = v ? { al: 'left' } : { al: 'right' }, xn = v ? x0 : x0 - .35; D.big(_('avant', 'before'), v ? 4.2 : xn, v ? ya + .85 : ya, v ? .46 : .58, s, { w: 600, note: false, c: '#42527c', ...(v ? {} : q) }); D.big(_('après', 'after'), v ? 4.35 : xn, v ? yb + .85 : yb, v ? .46 : .58, p, { w: 600, note: false, c: '#42527c', ...(v ? {} : q) });
        const u = c * tot(t, m.meme); D.ligne([[x0, ya - h / 2 - .06], [x0, yb + h / 2 + .06]], '#157a45', .06, u, { tirets: [.14, .12] }); D.ligne([[x0 + W, ya - h / 2 - .06], [x0 + W, yb + h / 2 + .06]], '#157a45', .06, u, { tirets: [.14, .12] }); lab(_('même masse', 'same mass'), x0 + W / 2, v ? -4.45 : (ya + yb) / 2, u, VERT, v ? .54 : .50);
      }
    },

    bilan(t) {
      const v = D.v, a = sc(t, SC.bilan.t0), m = Object.fromEntries([[0, 'recette'], [1, 'coef'], [1, 'rapport'], [2, 'connait'], [2, 'cherche'], [3, 'totale']].map(([i, q]) => [q, at('bilan', i, q)]));
      const e = a * tot(t, SC.bilan.t0 + .2); RP.velo(v ? -3.2 : -7.0, v ? 3.95 : 1.75, v ? 1.95 : 2.6, e, { a: .2 }); lab(RECETTE, v ? 2.1 : -7.0, v ? 4.35 : .05, a * tot(t, m.recette), blanc, v ? .42 : .52);
      surligne(EAU, v ? 0 : 3.6, v ? 2.2 : 2.65, v ? .92 : 1.15, e, { c: [2, 1, 2], un: 1, larg: v ? 10.4 : 11 }, [0, 1, 2], a * vu(t, m.coef - .3, SC.bilan.beats[2].t0));
      lab(_('2 mol de H₂ pour 1 mol de O₂', '2 mol of H₂ for 1 mol of O₂'), v ? 0 : 3.6, v ? .85 : 1.05, a * tot(t, m.rapport), OR, v ? .56 : .66);
      const y = v ? -1.35 : -1.25, u = a * tot(t, m.connait - .3), w = v ? 2.95 : 4.6, h = v ? 1.40 : 1.65, x1 = v ? -3.75 : -6.6, x3 = v ? 3.75 : 6.6, k3 = a * tot(t, m.cherche - .2); RP.plaque('10 mol H₂', _('connu', 'known'), x1, y, w, h, u, '#cfe0ff'); S3.calc(['×', ['1 mol O₂', '2 mol H₂'], '='], 0, y, v ? .62 : .80, u, { k: i => i === 2 ? tot(t, m.cherche - .2) : 1 }); RP.plaque('5 mol O₂', _('cherché', 'wanted'), x3, y, w, h, k3, '#c9efd9');
      const k = a * tot(t, SC.bilan.beats[3].t0 + .3), W = v ? 10 : 17, x0 = -W / 2, l = 4.04 / 36.04 * W, yb = v ? -4.0 : -3.15, hb = v ? .72 : .62, bar = (x, L_, Y, c, s) => { D.plaque(x + L_ / 2, Y, L_, hb, sombre(c, .35), k, .05); D.plaque(x + L_ / 2, Y, L_ - .06, hb - .06, c, k, .04); D.big(s, x + L_ / 2, Y, v ? .42 : .44, k, { w: 700, note: false }); }; if (v) { bar(x0, l, yb, '#cfd8ea', ''); D.big(n('4,04 g'), x0 + .65, yb + .62, .42, k, { w: 700, note: false }); } else bar(x0, l, yb, '#cfd8ea', n('4,04 g')); bar(x0 + l, W - l, yb, '#ffb8ae', n('32,00 g')); bar(x0, W, yb - hb - .04, '#9fd2f7', n('36,04 g'));
    }
  };
}
