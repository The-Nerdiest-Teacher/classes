/* the whirling stopper: m = 20 g, L = 0.80 m, washers of 50 g; measured 20 turns: 22.9, 15.9, 13.2, 11.4, 10.2 s, so f = 0.87, 1.26, 1.52, 1.75, 1.96 Hz; slope 0.64 against 4 pi2 m L = 0.632 N/Hz2; slope of the string: sin a = 20 g / M (24, 12, 8, 6, 5 degrees) */
const LB = {
  M: [50, 100, 150, 200, 250], F: [.49, .98, 1.47, 1.96, 2.45], f: [.8734, 1.2579, 1.5152, 1.7544, 1.9608], a: [23.6, 11.5, 7.7, 5.7, 4.6], k: .636, PI: Math.PI, H2: Math.PI / 2, peau: () => Dc.GENS[3].peau,
  OR: '#f3e2b0', BL: '#dbe4ff', RO: '#ffdcd9', TE: '#cfeaf0', VL: '#e6dcfa', PO: '#f7d6e6', OG: '#ffe0cc', VE: '#c9efd5',
  /* seconds gone by with a speed that goes from 0 to 1 between t0 and t0 + d: for angles without a jump */
  mont: (t, t0, d) => { const u = (t - t0) / d; return u <= 0 ? 0 : u < 1 ? d * u * u / 2 : d * (u - .5); },
  /* the class: a wall, a board, a floor */
  classe(w, h, y, o = {}) { D.plaque(0, 0, w, h, '#e9eef7', 1, 0); if (o.tableau) { const [x, Y, W, H] = o.tableau; D.plaque(x, Y, W + .3, H + .3, '#b9a07a', 1, .05); D.plaque(x, Y, W, H, '#2f6b57', 1, 0); } Dc.sol(y, 'bois', 1); },
  graphe: (x, y, w, h, o = {}) => Dc.graphe({ x, y, w, h, xmin: 0, xmax: 2.35, ymin: 0, ymax: 2.9, xs: [0, .5, 1, 1.5, 2], ys: [0, .5, 1, 1.5, 2, 2.5], fx: q => Dc.nb(q, 1), fy: q => Dc.nb(q, 1), xt: 'f (Hz)', yt: 'F~T~ (N)', ...o }),
  graphe2: (x, y, w, h, o = {}) => LB.graphe(x, y, w, h, { xmax: 4.7, xs: [0, 1, 2, 3, 4], fx: q => String(q), xt: 'f² (Hz²)', ...o })
};

function creerFilm({ at, SC, _, LG }) {
  const T = {
    bouchon: at(0, 0, 'bouchon'), vite: at(0, 0, 'vite'), tire: at(0, 0, 'tire'), lourd: at(0, 1, 'lourd'), longue: at(0, 1, 'longue'), mesurer: at(0, 1, 'mesurer'),
    tube: at(1, 0, 'tube'), rondelles: at(1, 0, 'rondelles'), pince: at(1, 0, 'pince'), monte: at(1, 1, 'monte'), descend: at(1, 1, 'descend'), eq: at(1, 1, 'eq'), deuxcents: at(1, 2, 'deuxcents'), newton: at(1, 2, 'newton'),
    demi: at(2, 0, 'demi'), reflexe: at(2, 0, 'reflexe'), vingt: at(2, 1, 'vingt'), partage: at(2, 1, 'partage'), centieme: at(2, 1, 'centieme'), zero: at(2, 2, 'zero'), temps: at(2, 2, 'temps'), frequence: at(2, 2, 'frequence'),
    corde: at(3, 0, 'corde'), charges: at(3, 0, 'charges'), courbe: at(3, 1, 'courbe'), double: at(3, 1, 'double'), quatre: at(3, 1, 'quatre'),
    reconnaitre: at(4, 0, 'reconnaitre'), carre: at(4, 0, 'carre'), droite: at(4, 1, 'droite'), prop: at(4, 1, 'prop'), pente: at(4, 2, 'pente'), mesure: at(4, 2, 'mesure'), calcul: at(4, 2, 'calcul'),
    egale: at(5, 0, 'egale'), lourd5: at(5, 0, 'lourd5'), grand: at(5, 0, 'grand'), chemin: at(5, 1, 'chemin'), vite5: at(5, 1, 'vite5'), vitesse: at(5, 2, 'vitesse'), serre: at(5, 2, 'serre'), petite: at(5, 2, 'petite'),
    pencher: at(6, 0, 'pencher'), rayon: at(6, 0, 'rayon'), cos: at(6, 0, 'cos'), partie: at(6, 1, 'partie'), simplifie: at(6, 1, 'simplifie'), longueur: at(6, 2, 'longueur'), rien: at(6, 2, 'rien'),
    frotte: at(7, 0, 'frotte'), trois: at(7, 0, 'trois'), incertitude: at(7, 0, 'incertitude'), pente7: at(7, 1, 'pente7'), valeur: at(7, 1, 'valeur'), dedans: at(7, 1, 'dedans'), dehors: at(7, 2, 'dehors'), cote: at(7, 2, 'cote'),
    carre8: at('bilan', 0, 'carre8'), masse8: at('bilan', 0, 'masse8'), rayon8: at('bilan', 1, 'rayon8'), meme8: at('bilan', 1, 'meme8'), droite8: at('bilan', 1, 'droite8')
  };
  const C = Dc.C, lab = Dc.lab, dbt = (n, i = 0) => SC[n].beats[i].t0, un = (t, a, d = .4) => seg(t, a - d / 2, a + d / 2), nb = (q, d = 1) => Dc.nb(q, d), { PI, H2 } = LB, PK = '#c9187a';
  const K = (q, c, o = {}) => ({ t: q, c, w: 800, ...o }), FT = K('F~T~', C.T), F2 = K('f²', C.v);
  const cadre = (g = 1) => D.v ? { w: 10.9, h: L(8.8, 5.9, g), cx: 0, cy: L(0, 2.7, g), X: 0, Y: -3.1, fw: 10.9, fh: 5.0 } : { w: L(16.6, 12.4, g), h: 8.1, cx: L(0, -5.7, g), cy: 0, X: 6.35, Y: 0, fw: 10.4, fh: 6.6 };

  return {
    0(t) {
      const v = D.v, b0 = dbt(0), b1 = dbt(0, 1), g = seg(t, T.tire - .9, T.tire - .1), c = cadre(g), k = seg(t, T.vite - .4, T.vite + 1.8), q = 3.4 * (t - b0) + 5.6 * LB.mont(t, T.vite - .4, 2.2), a = L(24, 6, k);
      Dc.vue(c.cx, c.cy, c.w, c.h, 1, () => { const w = c.w, h = c.h, z = v ? L(3.0, 2.15, g) : 3.05, y = -h / 2 + (v ? L(1.0, .55, g) : .8), x = -.5; LB.classe(w, h, y, { tableau: [v ? 2.6 : L(4.6, 3.4, g), y + (v ? L(4.4, 3.3, g) : 3.9), v ? 4.6 : 5.0, v ? 2.4 : 2.7] }); Dc.perso(x, y, z, { qui: 3, sens: 1, mains: [[.42 + .015 * Math.cos(q), 1.86], [.12, .82]], hanche: [0, .9] }); const m = Dy.moulinet(x + .42 * z, y + 2.0 * z, z, { q, a, n: 4, cercle: 1, k: 1.7, L: .8, p: .2 }); lab(_('bouchon', 'stopper'), m.b[0] + (Math.cos(q) > 0 ? -.2 : .2), m.b[1] + .75, un(t, T.bouchon) * (1 - seg(t, T.vite - .7, T.vite - .4)), '#ffffff', .52); });
      if (g > .3) { const e = seg(t, T.tire - .3, T.tire + .1), f = seg(t, b1 - .3, b1 + .1); Dc.vue(c.X, c.Y, c.fw, c.fh, e, () => {
        D.plaque(0, 0, c.fw, c.fh, '#ffffff', 1, 0);
        if (f < .99) D.groupe(1 - f, () => { const R = v ? 1.85 : 2.1, X = v ? -1.9 : 0, Y = v ? 0 : .5; Dy.moulinHaut(X, Y, R, q, { main: LB.peau(), s: v ? .6 : .75, h: v ? .42 : .48 }); const l = L(.6, v ? 1.4 : 1.6, k); Dy.fl([X, Y], q, l, C.T, 1, .28); lab(_('la corde tire', 'the string pulls'), v ? 3.0 : 0, v ? 0 : -2.65, 1, LB.OR, v ? .5 : .56); });
        if (f > .01) D.groupe(f, () => { const E = [[_('la fréquence', 'frequency'), un(t, b1 + .3)], [_('la masse', 'mass'), un(t, T.lourd)], [_('la longueur', 'length'), un(t, T.longue)]], dy = v ? 1.5 : 1.95; E.forEach(([s, al], i) => { const yy = (1 - i) * dy, x = v ? -3.7 : -3.6; if (al < .01) return; if (i === 0) { D.ring(x, yy, .5, al, '#9aa3b5', .05); Dy.arc(x, yy, .5, .3, 5.2, C.v, .11, al, { fleche: 1, tete: .3 }); } if (i === 1) { Dy.bouchon(x - .55, yy, .55, 0, { al }); Dy.bouchon(x + .45, yy, .85, 0, { al }); } if (i === 2) { for (const [l, d] of [[.7, .28], [1.7, -.28]]) { D.ligne([[x - .85, yy + d], [x - .85 + l, yy + d]], '#3b4256', .06, al); Dy.bouchon(x - .7 + l, yy + d, .34, 0, { al }); } } D.big(s, v ? -2.0 : -1.8, yy, v ? .52 : .6, al, { al: 'left', w: 700, c: '#23222e', note: false }); Dc.eq([K('F', C.T), '\u00a0?'], v ? 4.2 : 4.0, yy, v ? .66 : .78, al * un(t, T.mesurer)); }); });
      }); }
    },

    1(t) {
      const v = D.v, b0 = dbt(1), c = cadre(1), z = v ? 8.6 : 12, x = v ? .2 : .2, y = v ? 2.35 : 3.15, q = 5.2 * (t - b0), mo = un(t, T.monte - .1, .5) * (1 - seg(t, T.monte + .35, T.monte + .8)), de = un(t, T.descend - .1, .5) * (1 - seg(t, T.descend + .35, T.descend + .8)), dy = .017 * mo - .07 * de;
      Dc.vue(c.cx, c.cy, c.w, c.h, 1, () => {
        D.plaque(0, 0, c.w, c.h, '#eaf1fb', 1, 0); const m = Dy.moulinet(x, y, z, { q, a: 6, n: 4, L: v ? .40 : .40, main: LB.peau(), p: .12, dy }), s = v ? .48 : .54, e = un(t, T.eq), f = 1 - e; lab('tube', x + (v ? 1.35 : 1.6), y - .055 * z, un(t, T.tube) * f * (1 - seg(t, T.monte - .6, T.monte - .3)), '#ffffff', s); lab(_('rondelles', 'washers'), x + (v ? 1.9 : 2.3), m.r[1], un(t, T.rondelles) * f * (1 - seg(t, T.monte - .6, T.monte - .3)), '#ffffff', s); lab(_('pince', 'clip'), x + (v ? 1.55 : 1.8), m.p[1], un(t, T.pince) * (1 - seg(t, T.monte - .6, T.monte - .3)), LB.RO, s);
        for (const [al, d] of [[un(t, T.monte - .1), 1], [un(t, T.descend - .1), -1]]) { const X = x + (d > 0 ? 1.6 : 2.9) * (v ? .8 : 1), Y = m.p[1], j = al * f; if (j > .01) { D.arrow(X, Y - d * .95, X, Y + d * 1.0, j, '#8d96a8', .2); D.croix(X, Y - d * .2, .3, j); } }
        if (e > .01) { const l = v ? 1.25 : 1.7, X = x - (v ? 1.15 : 1.45); Dy.fl([x, m.r[1] + .1], H2, l, C.T, e, .3); Dy.fl([x, m.r[1] + .1], -H2, l * .86, C.Fg, e, .3); lab('F\u20d7~T~', x + .8, m.r[1] + l * .86, e, LB.OR, s); lab('Mg\u20d7'.replace('g\u20d7', 'g'), x + .85, m.r[1] - l * .62, e, LB.VL, s); }
      });
      Dc.vue(c.X, c.Y, c.fw, c.fh, seg(t, T.monte - .7, T.monte - .3), () => {
        const w = c.fw, h = c.fh, S = v ? .74 : .95, e1 = un(t, T.eq), e2 = un(t, T.deuxcents), e3 = un(t, T.newton), a = 1 - seg(t, T.eq - .5, T.eq - .2); D.plaque(0, 0, w, h, '#ffffff', 1, 0); D.big(_('la pince est immobile', 'the clip is still'), 0, v ? 1.6 : 2.2, v ? .54 : .62, 1, { w: 700, c: '#59607a', note: false }); if (a > .01) D.big(_('les rondelles aussi', 'so are the washers'), 0, v ? .6 : .9, v ? .54 : .62, a * un(t, T.descend), { w: 700, c: '#59607a', note: false });
        Dc.eq([FT, ' = ', K('Mg', C.Fg)], 0, v ? .45 : .7, S * 1.15, e1); Dc.eq([_('= 0,200 kg × 9,8 N/kg', '= 0.200 kg × 9.8 N/kg')], 0, v ? -.75 : -.75, S * .72, e2); Dc.eq([K(_('= 1,96 N', '= 1.96 N'), C.T)], 0, v ? -1.75 : -2.0, S, e3);
      });
    },

    2(t) {
      const v = D.v, b0 = dbt(2), b1 = dbt(2, 1), b2 = dbt(2, 2), c = cadre(1), t1 = 11.4, lent = .28, qa = (t - b0) * lent, k = seg(t, T.vingt - .3, T.vingt + .3), fin = T.centieme + .4, N = t < b1 ? 0 : t < b2 - .1 ? Math.min(20, 20 * lin(t, T.vingt, fin)) : Math.min(20, 20 * lin(t, T.zero + 1.1, T.temps + .6)), sec = t < b1 ? Math.min(.57, qa * .57) : N * .57, tours = t < b1 ? Math.min(1, qa) : N, q = H2 + 2 * PI * tours;
      Dc.vue(c.cx, c.cy, c.w, c.h, 1, () => {
        const w = c.w, h = c.h, R = v ? 2.05 : 2.9, X = v ? -2.5 : -2.3; D.plaque(0, 0, w, h, '#eaf1fb', 1, 0); D.ligne([[X, .4], [X, R + .45]], C.F, .07, 1, { tirets: 1 }); Dy.arc(X, 0, R, H2, Math.min(q, H2 + 2 * PI), C.v, .12, t < b1 ? 1 : .001); Dy.moulinHaut(X, 0, R, q, { main: LB.peau(), s: v ? .62 : .8, h: v ? .42 : .52 });
        const Xc = v ? 2.9 : 3.65, z0 = t > b2 - .1 && t < T.zero + 1.1; D.big(t < b1 ? _('un tour', 'one turn') : z0 ? _('zéro', 'zero') : nb(Math.floor(N + 1e-6), 0), Xc, v ? 1.75 : 2.6, t < b1 ? (v ? .7 : .85) : v ? 1.0 : 1.3, 1, { w: 800, c: z0 ? C.F : C.v, note: false }); Dc.chrono(Xc, v ? -.45 : -.45, v ? 1.05 : 1.45, sec, 1, { tour: t < b1 ? 1 : 60 });
      });
      Dc.vue(c.X, c.Y, c.fw, c.fh, 1, () => {
        const w = c.fw, h = c.fh, W = w - 1.6, x0 = -W / 2, f = seg(t, b2 - .4, b2), hb = v ? .72 : .9, s = v ? .46 : .52; D.plaque(0, 0, w, h, '#ffffff', 1, 0);
        if (f < .99) D.groupe(1 - f, () => { const y1 = L(-.2, v ? 1.05 : 1.55, seg(t, b1 - .3, T.vingt)), y2 = v ? -.95 : -1.15, r = un(t, T.reflexe, .6), e = un(t, T.vingt + .3), p = un(t, T.partage, .6); D.big(_('un tour : 0,57 s', 'one turn: 0.57 s'), x0, y1 + hb / 2 + .5, s, un(t, T.demi), { al: 'left', w: 700, c: C.v, note: false }); D.plaque(0, y1, W * un(t, T.demi, .8), hb, C.v, un(t, T.demi), 0); const e1 = W * .35; D.plaque(-x0 - e1 / 2, y1, e1 * r, hb, C.F, r, 0); D.big('± 0' + _(',', '.') + '2 s', -x0 - e1 / 2, y1, s, seg(r, .6, 1), { w: 800, c: '#ffffff', note: false });
          D.big(_('vingt tours : 11,4 s', 'twenty turns: 11.4 s'), x0, y2 + hb / 2 + .5, s, e, { al: 'left', w: 700, c: C.v, note: false }); for (let i = 0; i < 20; i++) D.plaque(x0 + W * (i + .5) / 20, y2, W / 20 - .06, hb, C.v, e * (N > i ? 1 : .25), 0); const e2 = W * .0175; D.plaque(-x0 - e2 / 2, y2, Math.max(.16, e2), hb, C.F, p, 0); D.big('± 0' + _(',', '.') + '2 s', -x0, y2 + hb / 2 + .5, s, p, { al: 'right', w: 800, c: C.F, note: false }); D.big(_('0,2 s ÷ 20 = 0,01 s par tour', '0.2 s ÷ 20 = 0.01 s per turn'), 0, y2 - hb / 2 - (v ? .55 : .75), s * 1.05, un(t, T.centieme), { w: 800, c: C.F, note: false }); });
        if (f > .01) D.groupe(f, () => { const S = v ? .56 : .72, yn = v ? 1.55 : 2.1; D.ligne([[x0, yn], [-x0, yn]], '#23222e', .06, 1); for (let i = 0; i <= 20; i++) { const X = x0 + W * i / 20, k5 = i % 5 === 0; D.ligne([[X, yn - (k5 ? .2 : .12)], [X, yn + (k5 ? .2 : .12)]], '#23222e', .05, 1); if (k5) D.big(String(i), X, yn - .55, i ? s * .9 : s * 1.3, 1, { w: 800, c: i ? '#59607a' : C.F, note: false }); } D.ligne([[x0, yn], [x0 + W * N / 20, yn]], C.v, .16, N > 0 ? 1 : 0); D.ring(x0, yn, .24, un(t, T.zero), C.F, .09); Dc.eq([K('T', C.v), { f: ['11' + _(',', '.') + '4 s', '20'] }, _(' = 0,57 s', ' = 0.57 s')].flatMap((q, i) => i === 1 ? [' = ', q] : [q]), 0, v ? -.05 : -.15, S, un(t, T.temps + .5)); Dc.eq([K('f', C.v), ' = ', { f: ['1', 'T'] }, K(_(' = 1,75 Hz', ' = 1.75 Hz'), C.v)], 0, v ? -1.65 : -2.15, S * 1.1, un(t, T.frequence)); });
      });
    },

    3(t) {
      const v = D.v, b0 = dbt(3), b1 = dbt(3, 1), c = cadre(1), d = Math.min(1.05, (T.courbe - T.charges - .5) / 4.4), i = t < T.charges ? 0 : Math.min(4, Math.floor((t - T.charges) / d)), Q = (() => { let s = 0; for (let j = 0; j < i; j++) s += LB.f[j] * (j ? d : T.charges + d - b0 + 1); return s + LB.f[i] * (t - (i ? T.charges + i * d : b0 - 1)); })(), q = 2 * PI * .55 * Q;
      Dc.vue(c.cx, c.cy, c.w, c.h, 1, () => { const w = c.w, h = c.h, z = v ? 5.2 : 6.6, x = v ? -.4 : -.5, y = v ? 2.05 : 2.75; LB.classe(w, h, -h / 2 + (v ? .5 : .7)); const m = Dy.moulinet(x, y, z, { q, a: LB.a[i], n: i + 1, L: .8, main: LB.peau(), p: .17, cercle: 1, k: 1.35, sous: .24 }); lab(LB.M[i] + ' g', x + (v ? 1.45 : 1.75), m.r[1], 1, LB.VL, v ? .52 : .58); Dc.ecran('f = ' + nb(LB.f[i], 2) + ' Hz', v ? 3.1 : 3.5, -h / 2 + (v ? .95 : 1.25), un(t, T.charges - .3), v ? .5 : .58); });
      Dc.vue(c.X, c.Y, c.fw, c.fh, 1, () => {
        const w = c.fw, h = c.fh; D.plaque(0, 0, w, h, '#ffffff', 1, 0); const G = LB.graphe(v ? .3 : .35, v ? .05 : -.05, w - (v ? 2.4 : 2.6), h - (v ? 1.95 : 1.7), { size: v ? .38 : .42 }), e = un(t, T.double), e4 = un(t, T.quatre), k = seg(t, T.courbe - .3, T.courbe + .7); G.axes(1); if (k > 0) G.trace(q => LB.k * q * q, C.T, 2.12 * k, 1, { w: .1 }); G.viser(LB.f[0], LB.F[0], e); G.viser(LB.f[3], LB.F[3], e); LB.f.forEach((f, j) => G.point(f, LB.F[j], C.v, t < T.charges ? 0 : seg(t, T.charges + j * d + .1, T.charges + j * d + .4), .15));
        if (e > .01) { D.arrow(G.X(LB.f[0]), G.Y(0) + .32, G.X(LB.f[3]), G.Y(0) + .32, e, C.v, .16); lab('× 2', G.X(1.31), G.Y(0) + .85, e, LB.BL, v ? .46 : .52); } if (e4 > .01) { D.arrow(G.X(0) + .35, G.Y(LB.F[0]), G.X(0) + .35, G.Y(LB.F[3]), e4, C.T, .16); lab('× 4', G.X(0) + 1.05, G.Y(1.3), e4, LB.OR, v ? .46 : .52); }
      });
    },

    4(t) {
      const v = D.v, g = ez(lin(t, T.carre - .2, T.carre + 1.8)), s = seg(t, T.pente - 1.0, T.pente - .3), w = v ? 10.9 : L(18, 13.6, s), h = v ? L(9.4, 6.6, s) : 8.1, cx = v ? 0 : L(0, -5.1, s), cy = v ? L(0, 2.35, s) : 0, e = un(t, T.pente), d = un(t, T.droite, .8);
      Dc.vue(cx, cy, w, h, 1, () => {
        D.plaque(0, 0, w, h, '#ffffff', 1, 0); const o = { size: v ? .4 : .5 }, A = [v ? .35 : .4, v ? -.1 : -.05, w - (v ? 2.4 : 3.2), h - (v ? 1.9 : 2.1)], G = LB.graphe(...A, o), H = LB.graphe2(...A, o), P = (f, F) => { const a = G.P(f, F), b = H.P(f * f, F); return [L(a[0], b[0], g), L(a[1], b[1], g)]; }; G.axes(1 - seg(g, 0, .35)); H.axes(seg(g, .65, 1));
        const Q = []; for (let i = 0; i <= 50; i++) { const f = 2.1 * i / 50; Q.push(P(f, LB.k * f * f)); } D.ligne(Q, C.T, .1, 1 - .75 * d); if (d > .01) D.ligne([H.P(0, 0), H.P(4.4 * d, LB.k * 4.4 * d)], PK, .13, 1); LB.f.forEach((f, j) => D.ball_(P(f, LB.F[j]), v ? .16 : .2, C.v, 1)); lab('\u00a0?\u00a0', ...G.P(.95, 1.35), un(t, T.reconnaitre) * (1 - seg(t, T.carre - .5, T.carre - .2)), LB.RO, .8);
        const p = un(t, T.prop) * (1 - e); if (p > .01) { H.viser(1.5, LB.k * 1.5, p); H.viser(3, LB.k * 3, p); lab('× 2', H.X(2.25), H.Y(0) + .5, p, LB.BL, v ? .46 : .54); lab('× 2', H.X(0) + .75, H.Y(LB.k * 2.25), p, LB.OR, v ? .46 : .54); } if (e > .01) H.pente([1, LB.k], [3.5, LB.k * 3.5], e, { x: '2' + _(',', '.') + '50', y: _('1,60', '1.60') });
      });
      if (s > .3) { const X = v ? 0 : 7.0, Y = v ? -3.35 : 0, W = v ? 10.9 : 9.4, S = v ? .6 : .66; Ph.feuille(X, Y, W, v ? 4.3 : 6.4, [[[K(_('pente', 'slope'), PK), ' = 4π²mr'], e, S * 1.1], [[_('graphique : ', 'graph: '), K(_('0,64', '0.64'), PK)], un(t, T.mesure), S, .15], [['4π² × 0' + _(',', '.') + '020 × 0' + _(',', '.') + '80 = ', K(_('0,63', '0.63'), C.d)], un(t, T.calcul), S * .86, .15]], { e: v ? .22 : .42, al: seg(s, .5, 1) }); }
    },

    5(t) {
      const v = D.v, b0 = dbt(5), b2 = dbt(5, 2), f = seg(t, b2 - .4, b2 + .1), w0 = 2 * PI * .42, q0 = .9 + w0 * (t - b0);
      if (f < .99) D.groupe(1 - f, () => {
        const E = v ? [[0, 3.88], [0, 0], [0, -3.88]] : [[-7.95, 0], [0, 0], [7.95, 0]], w = v ? 10.9 : 7.7, h = v ? 3.65 : 8.1, r = v ? .8 : 1.3, F = v ? .48 : .72, N = [['m, r', 'F', 1, 1, 0], ['2m, r', '2F', 1, 2, T.lourd5], ['m, 2r', '2F', 2, 2, T.grand]], ec = seg(t, T.chemin - .5, T.chemin), ev = un(t, T.vite5);
        E.forEach((p, i) => { const [n, nf, kr, kF, tm] = N[i], al = i ? seg(t, tm - .6, tm - .2) : 1; Dc.vue(...p, w, h, al, () => {
          D.plaque(0, 0, w, h, '#eaf1fb', 1, 0); const X = v ? -2.6 : 0, Y = v ? 0 : .8, R = r * kr, q = q0, k = ec * cl((t - T.chemin + .3) * .42, 0, 1); if (k > 0 && i !== 1) Dy.arc(X, Y, R, q0 - w0 * Math.max(0, t - T.chemin + .3), q0 - w0 * Math.max(0, t - T.chemin + .3) + 2 * PI * k, C.v, v ? .14 : .18, ec); Dy.moulinHaut(X, Y, R, q, { s: (v ? .44 : .62) * (i === 1 ? 1.32 : 1), F: F * kF * un(t, i ? tm + .1 : T.egale), v: i === 1 ? 0 : F * 1.1 * kr * ev });
          const xl = v ? 2.9 : 0; D.big(n, xl, v ? .65 : -2.6, v ? .62 : .66, 1, { w: 800, c: '#23222e', note: false }); D.big(nf, xl, v ? -.35 : -3.35, v ? .66 : .72, un(t, i ? tm + .1 : T.egale), { w: 800, c: C.T, note: false }); if (v && i !== 1) D.big(i ? '2v' : 'v', xl, -1.2, .5, ev, { w: 800, c: C.v, note: false }); if (!v && i !== 1) D.big(i ? '2v' : 'v', 2.7, -3.35, .72, ev, { w: 800, c: C.v, note: false });
        }); });
        lab(_('même fréquence', 'same frequency'), 0, v ? 5.45 : 3.4, un(t, T.egale), LB.BL, v ? .44 : .56);
      });
      if (f > .01) D.groupe(f, () => {
        const E = v ? [[0, 2.95], [0, -2.95]] : [[-6.02, 0], [6.02, 0]], w = v ? 10.9 : 11.7, h = v ? 5.6 : 8.1, r = v ? 1.05 : 1.55, F = v ? 1.0 : 1.4, V = v ? 1.1 : 1.5, u = t - b2; E.forEach((p, i) => Dc.vue(...p, w, h, 1, () => {
          D.plaque(0, 0, w, h, '#eaf1fb', 1, 0); const X = v ? -2.3 : -1.6, R = r * (1 + i), q = .7 + 3.4 * u / (1 + i); Dy.moulinHaut(X, 0, R, q, { s: v ? .55 : .75, v: V, F: F / (1 + i) * un(t, i ? T.petite : T.vitesse + .4) }); const s = un(t, T.serre); if (s > .01) Dy.arc(X, 0, R, q - .9 / (1 + i) * 1.0, q, C.a, .16, s); const xl = v ? 3.5 : 3.9; D.big(i ? '2r' : 'r', xl, v ? 1.1 : 1.5, v ? .7 : .85, 1, { w: 800, c: '#23222e', note: false }); D.big('v', xl, .1, v ? .7 : .85, un(t, T.vitesse), { w: 800, c: C.v, note: false }); Dc.eq(i ? [K('F ÷ 2', C.T)] : [K('F', C.T)], xl, v ? -1.0 : -1.35, v ? .7 : .85, un(t, i ? T.petite : T.vitesse + .4));
        }));
        lab(_('même vitesse', 'same speed'), 0, v ? 0 : 3.4, un(t, T.vitesse), LB.BL, v ? .5 : .56);
      });
    },

    6(t) {
      const v = D.v, b0 = dbt(6), c = cadre(seg(t, T.partie - 1.1, T.partie - .3)), a = L(3, 24, ez(lin(t, T.pencher - .9, T.pencher + .5))), qa = Ph.rad(a), eT = un(t, T.partie), eR = un(t, T.longueur), eL = un(t, T.rayon - .5);
      Dc.vue(c.cx, c.cy, c.w, c.h, 1, () => {
        const w = c.w, h = c.h, z = v ? 9.3 : 11.6, x = v ? -4.1 : -4.6, y = v ? (h / 2 - 1.15) : 2.6, bx = x + .8 * z * Math.cos(qa), by = y - .8 * z * Math.sin(qa), s = v ? .48 : .54; D.plaque(0, 0, w, h, '#eaf1fb', 1, 0); const er = un(t, T.rayon); D.ligne([[x, y + .5], [x, by - .9]], C.a, .05, er, { tirets: 1 }); const m = Dy.moulinet(x, y, z, { q: 0, a, n: 1, L: .8, main: LB.peau(), p: 0, k: .9 });
        D.ligne([[x, y], [x + (v ? 2.6 : 3.0), y]], '#8d96a8', .05, un(t, T.pencher), { tirets: 1 }); Dy.arc(x, y, v ? 1.9 : 2.3, 0, -qa, C.a, .08, un(t, T.pencher) * (1 - eR)); lab('α', x + (v ? 2.35 : 2.85) * Math.cos(qa / 2), y - (v ? 2.35 : 2.85) * Math.sin(qa / 2) - .02, un(t, T.pencher) * (1 - eR), LB.OG, s);
        if (er > .01) { D.ligne([[x, by], [bx - .3, by]], C.a, .07, er, { fleche: 0 }); lab('r = L cos α', L(x, bx, .42), by - .5, un(t, T.cos) * (1 - .6 * eR), LB.OG, s); } const nx = Math.sin(qa), ny = Math.cos(qa); lab('L', L(x, bx, .52) + nx * .55, L(y, by, .52) + ny * .55, eL * (1 - eR), '#ffffff', s * 1.1);
        if (eT > .01) { const n = v ? 2.6 : 3.0, G = [bx, by], X = bx - n * Math.cos(qa), Y = by + n * Math.sin(qa), e = eT * (1 - eR); Dc.vec(...G, X - bx, Y - by, C.T, { al: e, k: eT, w: .3 }); D.ligne([[X, Y], [X, by]], '#8d96a8', .04, e, { tirets: 1 }); Dc.vec(...G, X - bx, 0, C.F, { al: e, k: eT, w: .24, tirets: 1 }); lab('F\u20d7~T~', X + nx * .6 + .3, Y + ny * .6, e, LB.OR, s); lab('F~T~ cos α', X + 1.0, by - (v ? .55 : .6) - .02, e * (1 - 0), LB.RO, s); }
        if (eR > .01) { const n = .16, A = [x + nx * n, y + ny * n], B = [bx + nx * n, by + ny * n]; D.groupe(eR, () => Dc.regle(A, B, { de: 0, a: 80, pas: 10, h: v ? .75 : .9 })); lab('L = 80 cm', L(x, bx, .55) + nx * (v ? 1.45 : 1.75), L(y, by, .55) + ny * (v ? 1.45 : 1.75), eR, '#ffffff', s * 1.05); }
      });
      const S = v ? .54 : .60, X = { x: 'cos α', k: seg(t, T.simplifie - .2, T.simplifie + .5), c: '#e2432a' }; if (T.partie - 1.1 < t) Ph.feuille(c.X, c.Y, c.fw, c.fh, [[[FT, ' ', X, ' = 4π²m(L ', X, ')', F2], eT, S], [[FT, ' = 4π²mL', F2], un(t, T.simplifie + 1.0), S * 1.35, .25], [[_('α n’est plus là', 'α is gone')], un(t, T.rien), S * .95, .15]], { e: v ? .3 : .5, al: seg(t, T.partie - .7, T.partie - .3) });
    },

    7(t) {
      const v = D.v, b0 = dbt(7), b1 = dbt(7, 1), b2 = dbt(7, 2), c = cadre(1), f = seg(t, b1 - .4, b1), e3 = un(t, T.trois), ei = un(t, T.incertitude), ec = un(t, T.cote, .9);
      Dc.vue(c.cx, c.cy, c.w, c.h, 1, () => {
        const w = c.w, h = c.h; if (f < .99) D.groupe(1 - f, () => { D.plaque(0, 0, w, h, '#eaf1fb', 1, 0); const z = v ? 21 : 29, x = v ? -1.3 : -1.6, y = v ? 1.75 : 2.5, W = .034 * z, H = .16 * z, a = Ph.rad(7), l = 9, e = Math.max(.1, .0045 * z); D.plaque(x, y - H / 2, W, H, '#cfe3f2', 1, .1); D.plaque(x - W / 2, y - H / 2, .12, H, '#7fa3bf', 1, .05); D.plaque(x + W / 2, y - H / 2, .12, H, '#7fa3bf', 1, .05); const xb = x + W / 2 - .16; D.ligne([[x, -h], [x, y - H - .3], [xb, y - .55], [xb + .10, y - .12], [x + W / 2 + .12, y + .10], [x + W / 2 + 1.0, y + .06], [x + l, y - l * Math.sin(a)]], '#3b4256', e, 1); const fr = un(t, T.frotte), d = .10 * Math.sin((t - b0) * 9); D.ball_([x + W / 2 - .02, y - .02], .42, 'rgba(160,82,45,.25)', fr); D.arrow(x + W / 2 + .3, y + .62 + d * .3, x + W / 2 + 2.1, y + .50 + d * .3, fr, C.F, .16); D.arrow(x + W / 2 + 2.1, y - .85, x + W / 2 + .3, y - .62, fr, C.Ff, .22); lab(_('frottement', 'friction'), x + W / 2 + (v ? 3.6 : 3.9), y - 1.1, fr, '#f0dccd', v ? .5 : .56); lab('tube', x - W / 2 - (v ? 1.1 : 1.2), y - H * .45, 1, '#ffffff', v ? .48 : .54); });
        if (f > .01) D.groupe(f, () => {
          D.plaque(0, 0, w, h, '#ffffff', 1, 0); const W = w - (v ? 2.2 : 2.8), a = .52, b = .72, X = q => -W / 2 + W * (q - a) / (b - a), y0 = v ? -1.65 : -2.2, s = v ? .46 : .54, e1 = un(t, T.pente7), e2 = un(t, T.valeur), e4 = un(t, T.dedans), e5 = un(t, T.dehors), Y1 = v ? .72 : 1.55, Y2 = v ? -.85 : -.55; D.ligne([[-W / 2 - .3, y0], [W / 2 + .3, y0]], '#23222e', .07, 1); for (const q of [.55, .60, .65, .70]) { D.ligne([[X(q), y0 - .15], [X(q), y0 + .15]], '#23222e', .06, 1); D.big(nb(q, 2), X(q), y0 - .55, s * .9, 1, { w: 650, c: '#59607a', note: false }); } D.big(_('pente (N/Hz²)', 'slope (N/Hz²)'), 0, y0 - (v ? 1.05 : 1.35), s * .9, 1, { w: 650, c: '#59607a', note: false });
          const barre = (m, d, y, c, al, nom) => { if (al < .01) return; D.plaque((X(m - d) + X(m + d)) / 2, y, X(m + d) - X(m - d), .42, c, al, .08); D.ball_([X(m), y], .2, sombre(c, .15), al); D.big(nom, (X(m - d) + X(m + d)) / 2, y + (v ? .66 : .8), s * 1.05, al, { w: 800, c, note: false }); }; barre(.64, .03, Y1, PK, e1, _('0,64 ± 0,03', '0.64 ± 0.03')); barre(.57, .02, Y2, '#8d6b9e', e5, _('0,57 ± 0,02', '0.57 ± 0.02'));
          D.ligne([[X(.632), y0], [X(.632), Y1 - .25]], C.d, .1, e2, { tirets: 1 }); lab(_('calcul : 0,63', 'calculated: 0.63'), X(.632), h / 2 - (v ? .55 : .75), e2, LB.VE, s); D.ring(X(.632), Y1, .36, e4, C.d, .1); if (e5 > .01) { D.croix(X(.632), Y2, .3, e5); }
        });
      });
      Dc.vue(c.X, c.Y, c.fw, c.fh, 1, () => {
        const w = c.fw, h = c.fh, o = { size: v ? .38 : .42 }; D.plaque(0, 0, w, h, '#ffffff', 1, 0); const G = LB.graphe2(v ? .3 : .35, v ? .05 : -.05, w - (v ? 2.4 : 2.6), h - (v ? 1.95 : 1.7), o), f2 = LB.f.map(f => f * f), dd = [[-.16, .03, .13], [.1, -.17, .06], [-.09, .18, -.1], [.19, -.05, -.13], [-.2, .12, .07]]; G.axes(1); const d = f; if (d > .01) D.ligne([G.P(0, 0), G.P(4.4 * d, LB.k * 4.4 * d)], PK, .1, L(1, .45, ec));
        f2.forEach((x, j) => { const k = 1 + .108 * ec, X = G.X(x * k), Y = G.Y(LB.F[j]), m = seg(t, b0 + .4 + j * .12, b0 + .7 + j * .12); if (ei > .01) { const u = G.X(.24) - G.X(0); D.ligne([[X - u, Y], [X + u, Y]], C.v, .07, ei); for (const s of [-1, 1]) D.ligne([[X + s * u, Y - .14], [X + s * u, Y + .14]], C.v, .07, ei); } if (e3 > .01) dd[j].forEach(q => D.ball_([G.X(x + q), Y], .09, '#8aa6ee', e3 * (1 - ei * .9))); D.ball_([X, Y], .14, C.v, m); if (ec > .05) D.arrow(G.X(x) , Y - .3, G.X(x * 1.108) + .18, Y - .3, ec * (j > 1 ? 1 : 0), C.F, .1); });
        if (ec > .01) D.ligne([G.P(0, 0), G.P(4.4, LB.k / 1.108 * 4.4)], '#8d6b9e', .1, ec);
      });
    },

    bilan(t) {
      const v = D.v, g = seg(t, T.rayon8 - 1.1, T.rayon8 - .3), E = v ? [[0, L(1.95, 3.88, g)], [0, L(-1.95, 0, g)], [0, -3.88]] : [[L(-4.0, -7.95, g), 0], [L(4.0, 0, g), 0], [7.95, 0]], w = v ? 10.9 : 7.7, h = v ? 3.65 : 7.4, N = [T.carre8, T.masse8, T.rayon8]; E.forEach((p, i) => Dc.vue(...p, w, h, i < 2 ? 1 : seg(g, .6, 1), () => {
        D.plaque(0, 0, w, h, '#ffffff', 1, 0); const e = seg(t, N[i] - .3, N[i] + .9), o = { size: v ? .36 : .46, xmin: 0, ymin: 0, xmax: 2.35, ymax: 2.35, xs: [], ys: [], yt: 'F' }, G = Dc.graphe({ x: v ? -1.9 : -.15, y: v ? -.05 : .45, w: v ? 5.0 : 5.4, h: v ? 2.5 : 4.5, ...o, xt: ['f', 'm', 'r'][i] }), xl = v ? 3.1 : 0, yl = v ? .55 : -3.0, s = v ? .5 : .54; G.axes(1);
        if (i === 0) G.trace(q => .5 * q * q, C.v, 2.05 * e, 1, { w: .13 }); if (i === 1) G.trace(q => q, C.d, 2.05 * e, 1, { w: .13 }); if (i === 2) { const e2 = seg(t, T.meme8 - .3, T.meme8 + .6), e3 = seg(t, T.meme8 + .5, T.meme8 + 1.5); G.trace(q => .95 * q, C.v, 2.05 * e2, 1, { w: .13 }); if (e3 > 0) G.trace(q => .62 / q, C.a, .3 + 1.8 * e3, 1, { w: .13, de: .3 }); if (v) { D.big(_('même f', 'same f'), xl, .55, s, e2, { w: 800, c: C.v, note: false }); D.big(_('même v', 'same v'), xl, -.45, s, e3, { w: 800, c: C.a, note: false }); } else { D.big(_('même f', 'same f'), G.X(1.72), G.Y(2.2), .48, e2, { w: 800, c: C.v, note: false }); D.big(_('même v', 'same v'), G.X(1.75), G.Y(.62), .48, e3, { w: 800, c: C.a, note: false }); } }
        if (i < 2) Dc.eq(i ? [K('F', C.F), _(' suit ', ' follows '), K('m', C.d)] : [K('F', C.F), _(' suit ', ' follows '), F2], xl, v ? 0 : yl, v ? .6 : .72, un(t, N[i] + .4)); else if (!v) Dc.eq([K('F = 4π²mrf²', C.v)], 0, yl + .42, .5, un(t, T.meme8)); if (i === 2 && !v) Dc.eq([K('F = mv² ÷ r', C.a)], 0, yl - .24, .5, un(t, T.meme8 + 1.0));
      }));
    }
  };
}
