/* the drawings that only this lesson needs; k = units for 100 kN */
const VEC = {
  F1: '#c9187a', F2: '#b07a00',
  /* the ship and its two tugs seen from above, bow at (x, y); z = length of the ship, l = length of the cables, a1 and a2 = their directions in degrees */
  convoi(x, y, z, l, a1, a2, al = 1, o = {}) {
    const p = Ph.pol(x, y, l, a1), q = Ph.pol(x, y, l, a2), r = z * .20, u = (a, d) => Ph.pol(...(a === a1 ? p : q), d, a); D.groupe(al, () => {
      for (const [e, a] of [[p, a1], [q, a2]]) { D.ligne([[x - .06 * z, y], e], '#ffffff', .10, .9); D.ligne([[x - .06 * z, y], e], '#59607a', .05, 1); }
      Dc.plume(x, y, 1, {}, () => {}); Dy.navire(x - z / 2, y, z, o.rot || 0); Dy.remorqueur(...u(a1, r * .42), r, Ph.rad(a1), 1, '#e65aa5'); Dy.remorqueur(...u(a2, r * .42), r, Ph.rad(a2), 1, '#e8a11c');
    });
  },
  /* the two parts of an axis system through (x, y): l to the right, g to the left, h up, b down */
  axes(x, y, g, d, b, h, al = 1, n = ['x', 'y']) { D.arrow(x - g, y, x + d, y, al, '#59607a', .07); D.arrow(x, y - b, x, y + h, al, '#59607a', .07); if (n[0]) D.big(n[0], x + d + .32, y - .02, .46, al, { c: '#59607a', w: 700, note: false }); if (n[1]) D.big(n[1], x + .02, y + h + .34, .46, al, { c: '#59607a', w: 700, note: false }); }
};

function creerFilm({ at, SC, _, LG }) {
  const T = {
    f1: at(0, 0, 'f1'), f2: at(0, 0, 'f2'), total: at(0, 1, 'total'), moins: at(0, 1, 'moins'), dir0: at(0, 2, 'dir'),
    vecteur: at(1, 0, 'vecteur'), grandeur: at(1, 0, 'grandeur'), direction: at(1, 0, 'direction'), longueur: at(1, 1, 'longueur'), pointe: at(1, 1, 'pointe'), angle: at(1, 2, 'angle'), glisse: at(1, 3, 'glisse'), tourner: at(1, 3, 'tourner'), etirer: at(1, 3, 'etirer'),
    bout: at(2, 0, 'bout'), res: at(2, 1, 'res'), debut: at(2, 1, 'debut'), fin: at(2, 1, 'fin'), val: at(2, 2, 'val'), ordre: at(2, 3, 'ordre'), point: at(2, 3, 'point'),
    remplace: at(3, 0, 'remplace'), comp: at(3, 0, 'comp'), lampe: at(3, 1, 'lampe'), ombre: at(3, 1, 'ombre'), cos: at(3, 2, 'cos'), sin: at(3, 2, 'sin'), fx: at(3, 3, 'fx'), fy: at(3, 3, 'fy'),
    plus: at(4, 0, 'plus'), sud: at(4, 1, 'sud'), neg: at(4, 1, 'neg'), negx: at(4, 2, 'negx'), dessin: at(4, 3, 'dessin'), signes: at(4, 3, 'signes'),
    x: at(5, 0, 'x'), y: at(5, 0, 'y'), sx: at(5, 1, 'sx'), sy: at(5, 1, 'sy'), pyth: at(5, 2, 'pyth'), tan: at(5, 3, 'tan'), part: at(5, 3, 'part'),
    oppose: at(6, 0, 'oppose'), coin: at(6, 1, 'coin'), dir6: at(6, 2, 'direction'), finale: at(6, 2, 'finale'), initiale: at(6, 2, 'initiale'), val6: at(6, 3, 'val'), int: at(6, 3, 'int'),
    anneau: at(7, 0, 'anneau'), nulle: at(7, 0, 'nulle'), triangle: at(7, 1, 'triangle'), opp: at(7, 2, 'opp'), table: at(7, 3, 'table'), masses: at(7, 3, 'masses'),
    remp: at('bilan', 0, 'remp'), signe: at('bilan', 0, 'signe'), xb: at('bilan', 1, 'x'), yb: at('bilan', 1, 'y'), recomp: at('bilan', 1, 'recomp')
  };
  const C = Dc.C, lab = Dc.lab, vu = Dc.vu, dbt = (n, i = 0) => SC[n].beats[i].t0, un = (t, a, d = .4) => seg(t, a - d / 2, a + d / 2), pol = Ph.pol, dec = s => LG === 'en' ? String(s).replace(',', '.') : s;
  const A1 = 30, A2 = -20, F1 = VEC.F1, F2 = VEC.F2, bras = (l, a) => { const [x, y] = pol(0, 0, l, a); return [x, y]; }, RES = bras(5, A1).map((q, i) => q + bras(4, A2)[i]);        // the sum, in hundreds of kN
  const fv = (x, y, l, a, c, o = {}) => Dc.vec(x, y, ...bras(l, a), c, { size: .56, ...o });

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, k = v ? .66 : .98, dx = .32 * (t - s), x = v ? -.6 : -.2, y = v ? .3 : -.35, z = v ? 9 : 11, l = v ? 4.6 : 6.6, b1 = dbt(0, 1), b2 = dbt(0, 2); Dy.eau(1, { dx: -dx }); VEC.convoi(x, y, z, l, A1, A2);
      const a = un(t, T.f1), b = un(t, T.f2); fv(x, y, 5 * k, A1, F1, { al: a, k: a, w: .2 }); fv(x, y, 4 * k, A2, F2, { al: b, k: b, w: .2 });
      lab('500 kN', ...pol(x + (v ? -.55 : -.5), y + (v ? .95 : .98), 2.5 * k, A1), a, '#ffd0ea', .56); lab('400 kN', ...pol(x + (v ? -.35 : -.3), y - (v ? .88 : .92), 2.2 * k, A2), b, '#ffe7ad', .56);
      const p = vu(t, T.total - .3, b2 + .1), Y = v ? 4.6 : 3.35, X = v ? 0 : -7.2; lab('500 + 400 = 900 kN', X, Y, p, '#ffffff', .62); D.ligne([[X - 2.6, Y - .32], [X + 2.6, Y + .32]], '#d8322a', .10, p * un(t, T.moins - .5), { k: un(t, T.moins - .5) });
      const d = un(t, T.dir0); if (d > 0) { D.ligne([[x, y], [x + 5.2 * k * 1.1, y]], '#ffffff', .06, d, { tirets: 1 }); Dc.angle(x, y, 2.1 * k + .5, 0, A1, '30°', d, { size: .5 }); Dc.angle(x, y, 2.1 * k + .5, A2, 0, '20°', d, { size: .5 }); }
    },

    1(t) {
      const v = D.v, s = SC[1].t0, b1 = dbt(1, 1), b2 = dbt(1, 2), b3 = dbt(1, 3), p = v ? .8 : .95, W = v ? 10.8 : 14.4, H = v ? 7.6 : 7.7, X = v ? 0 : -4.1, Y = v ? 1.65 : 0, x0 = X - W / 2 + (v ? 1.7 : 2.2), y0 = Y - H / 2 + (v ? 1.9 : 1.55); Dy.papier(X, Y, W, H, 1, { pas: p, x0, y0 });
      const k = un(t, T.vecteur, .9), g = seg(t, T.glisse - .3, T.glisse + 1.1), e = [x0, y0], q = pol(...e, 5 * p, A1), m = [p * (v ? 1 : 3), p * (v ? 3 : 2)];
      /* 1 = turned, then back; then 1.5 times as long */
      const te = T.etirer, tr = seg(t, T.tourner - .3, T.tourner + .5) * (1 - seg(t, te - .35, te + .05)), et = seg(t, te + .05, te + .7), a1 = A1 - 45 * tr, l1 = 5 + 2.5 * et, autre = Math.max(tr, et);
      fv(...e, 5 * p, A1, F1, { k, al: 1 - .72 * g, w: .2 }); if (g > 0) fv(e[0] + m[0] * g, e[1] + m[1] * g, l1 * p, a1, F1, { al: g, w: .2 }); const xl = e[0] + (v ? 6.5 : 9.9) * p, yl = e[1] + (v ? .45 : 2.9) * p, pl = seg(t, T.glisse + .8, T.glisse + 1.3); lab(_('même vecteur', 'same vector'), xl, yl, pl * (1 - cl(autre * 2)), Dc.P.vert, .5); lab(_('autre vecteur', 'different vector'), xl, yl, cl(autre * 2 - 1), Dc.P.rouge, .5);
      const l = vu(t, T.longueur - .3, b2 + .1); if (l > 0) { const n = bras(-.62, A1 + 90), P = i => [...pol(...e, i * p, A1)]; Dc.cote(e[0] + n[0], e[1] + n[1], q[0] + n[0], q[1] + n[1], '', l, { bouts: 1 }); Dc.mot(_('longueur : 500 kN', 'length: 500 kN'), (e[0] + q[0]) / 2 + n[0] + (v ? 2.15 : 2.5), (e[1] + q[1]) / 2 + n[1] - (v ? .35 : .45), .5, l, { w: 700 }); for (let i = 1; i < 5; i++) D.ligne([pol(...P(i), .13, A1 + 90), pol(...P(i), -.13, A1 + 90)], '#ffffff', .07, l); }
      D.ring(...q, .42 + .05 * Math.sin(t * 6), vu(t, T.pointe - .2, b2 + .1), GOLD, .1);
      const a = un(t, T.angle) * (1 - seg(t, b3 - .1, b3 + .4)); if (a > 0) { D.ligne([e, [e[0] + 4.6 * p, e[1]]], '#59607a', .05, a, { tirets: 1 }); Dc.angle(...e, 1.9 * p, 0, A1, '30°', a, { size: .5 }); } Dc.rose(X + W / 2 - (v ? 1.35 : 1.45), Y + H / 2 - 1.35, v ? .72 : .78);
      /* the two parts of the information */
      const G = un(t, T.grandeur), R = un(t, T.direction), rouge = '#d8322a', kN = Math.round(500 + 250 * et) + ' kN', deg = a1 >= 0 ? `[E ${Math.round(a1)}° N]` : `[E ${Math.round(-a1)}° S]`, cx = v ? 0 : 7.75; if (v) { D.carte(0, -4.05, 10.8, 3.3, G); D.big(_('grandeur', 'size'), -2.7, -3.25, .46, G, { c: GREY, w: 650 }); D.big(kN, -2.7, -4.35, .82, G, { c: et > .02 ? rouge : F1, w: 750 }); D.big('direction', 2.7, -3.25, .46, R, { c: GREY, w: 650 }); D.big(deg, 2.7, -4.35, .74, R, { w: 750, c: tr > .02 ? rouge : INK }); }
      else { D.carte(cx, 0, 7.6, 6.4, G); D.big(_('grandeur', 'size'), cx, 2.15, .50, G, { c: GREY, w: 650 }); D.big(kN, cx, 1.05, 1.0, G, { c: et > .02 ? rouge : F1, w: 750 }); D.big('direction', cx, -.75, .50, R, { c: GREY, w: 650 }); D.big(deg, cx, -1.85, .92, R, { w: 750, c: tr > .02 ? rouge : INK }); }
    },

    2(t) {
      const v = D.v, s = SC[2].t0, b1 = dbt(2, 1), b2 = dbt(2, 2), b3 = dbt(2, 3), p = v ? 1.06 : 1.12, W = v ? 10.9 : 12.2, H = v ? 6.6 : 7.7, cote = seg(t, b2 - .2, b2 + .6), X = v ? 0 : L(0, -5.5, cote), Y = v ? L(0, 2.2, cote) : 0, x0 = X - W / 2 + (v ? .95 : 1.35), y0 = Y - (v ? 1.55 : 1.45); Dy.papier(X, Y, W, H, 1, { pas: p, x0, y0 });
      const m = seg(t, T.bout - .6, T.bout + .6), e = [x0, y0], q = pol(...e, 5 * p, A1), f = [e[0] + RES[0] * p, e[1] + RES[1] * p], k = seg(t, T.fin - 1.0, T.fin + .1), w = .19;
      fv(...e, 5 * p, A1, F1, { nom: 'F~1~', cote: 1, w }); if (m < 1) fv(...e, 4 * p, A2, F2, { al: m > 0 ? .30 : 1, w, nom: m > 0 ? '' : 'F~2~', cote: -1 }); if (m > 0) fv(L(e[0], q[0], m), L(e[1], q[1], m), 4 * p, A2, F2, { nom: 'F~2~', cote: 1, w });
      if (t > T.res - .2) { D.ring(...e, .30, vu(t, T.debut - .2, T.fin + .6), GOLD, .10); D.ring(...f, .30, vu(t, T.fin - .2, b2), GOLD, .10); } Dc.vec(...e, f[0] - e[0], f[1] - e[1], C.F, { k, w: .24, nom: k > .9 ? _('F~rés~', 'F~net~') : '', cote: -1, size: .6 });
      const o = seg(t, T.ordre - .3, T.point + .2); if (o > 0) { const r = pol(...e, 4 * p, A2); fv(...e, 4 * p, A2, F2, { k: cl(o * 2), al: .75, tirets: 1, w: .15, nom: 'F~2~', cote: -1 }); if (o > .5) fv(...r, 5 * p, A1, F1, { k: cl(o * 2 - 1), al: .75, tirets: 1, w: .15, nom: 'F~1~', cote: -1 }); D.ring(...f, .32 + .05 * Math.sin(t * 6), un(t, T.point), GOLD, .1); }
      /* the two bars */
      const c = un(t, T.val), d = un(t, T.val + .5), x = v ? 0 : 6.25, y = v ? -3.45 : .1, bw = v ? 9.6 : 9.6, u = (bw - .2) / 9, xl = x - bw / 2 + .1; D.carte(x, y, v ? 10.9 : 10.9, v ? 4.2 : 5.6, c); if (c > 0) { const barre = (Y, S, al) => { let X = xl; for (const [n, col, txt] of S) { D.plaque(X + n * u / 2, Y, n * u - .05, v ? .72 : .85, col, al, .1); D.big(txt, X + n * u / 2, Y, .46, al, { c: '#fff', w: 700 }); X += n * u; } };
        D.big('500 + 400 = 900 kN', x, y + (v ? 1.55 : 2.1), .46, c, { c: GREY, w: 650 }); barre(y + (v ? .85 : 1.2), [[5, F1, '500'], [4, F2, '400']], c); D.big(_('bout à bout, à 50° : 817 kN', 'tip to tail, at 50°: 817 kN'), x, y - (v ? .35 : .55), .46, d, { c: GREY, w: 650 }); barre(y - (v ? 1.05 : 1.45), [[8.17 * cl(d), C.F, '817']], d); D.ligne([[xl + 8.17 * u + .12, y - (v ? 1.05 : 1.45)], [xl + 9 * u, y - (v ? 1.05 : 1.45)]], '#59607a', .05, d, { tirets: 1 }); }
    },

    3(t) {
      const v = D.v, s = SC[3].t0, b1 = dbt(3, 1), b2 = dbt(3, 2), b3 = dbt(3, 3), z = v ? 1.36 : 1.36, cote = seg(t, b2 - .2, b2 + .5), X = v ? -4.1 : L(-4.4, -11.0, cote), Y = v ? L(-1.6, .25, cote) : -2.35, e = [X, Y], l = 5 * z, q = pol(...e, l, A1), x = q[0] - X, y = q[1] - Y, noir = seg(t, T.lampe - .5, T.lampe) * (1 - seg(t, b2 - .3, b2 + .2));
      if (noir > 0) { const b = D.bords; D.plaque(0, 0, b.r - b.l + 1, b.h - b.b + 1, '#2b3150', noir * .92, 0); }
      const jour = (1 - noir), ca = noir > .5 ? '#e8ecf8' : '#59607a'; D.arrow(X - .4, Y, X + x + 1.0, Y, 1, ca, .07); D.arrow(X, Y - .4, X, Y + y + 1.0, 1, ca, .07); D.big('x', X + x + 1.32, Y, .46, 1, { c: ca, w: 700, note: false }); D.big('y', X, Y + y + 1.34, .46, jour, { c: ca, w: 700, note: false });
      if (noir > 0) {                                                                               // the lamp above, the rays, the shadow on the axis
        const h = v ? Y + y + 1.6 : 3.75, xs = X + x / 2, om = seg(t, T.ombre - .3, T.ombre + .5); D.groupe(noir, () => { for (let i = 0; i <= 12; i++) { const u = i / 12, a = X + x * u, Yv = Y + y * u; D.ligne([[a, h - .15], [a, Yv + .10]], '#ffe08a', .07, .8); } D.plaque(xs, h + .08, x + .7, .36, '#59607a', 1, .12); D.plaque(xs, h - .12, x + .5, .14, '#fff3c4', 1, .07); D.ligne([[X, Y], [X + x, Y]], '#0b0e20', .30, om, { k: om }); }); lab(_('ombre', 'shadow'), xs, Y - .72, noir * om, '#ffe08a', .5);
      }
      const k1 = seg(t, T.remplace - .2, T.remplace + .6), kx = noir > 0 ? seg(t, T.ombre + .5, T.ombre + 1.2) : k1, ky = k1 * jour; Dc.vec(X, Y, x, 0, F1, { al: Math.max(jour * k1, noir * kx), k: k1, tirets: 1, w: .17, nom: noir > .5 ? '' : 'F~x~', cote: -1, size: .58 }); Dc.vec(X + x, Y, 0, y, F1, { al: ky, k: k1, tirets: 1, w: .17, nom: noir > .5 ? '' : 'F~y~', cote: -1, size: .58 }); Dc.vec(X, Y, x, y, F1, { w: .22, nom: 'F~1~', cote: noir > .5 ? -1 : 1, size: .6 });
      if (noir < .5) { Dc.angle(X, Y, 1.7, 0, A1, '30°', jour * un(t, b1 > t ? T.comp + .3 : b2), { size: .5 }); D.ligne([[X + x - .3, Y], [X + x - .3, Y + .3], [X + x, Y + .3]], '#59607a', .05, jour * k1); }
      const c = vu(t, T.cos - .2, T.sin - .2), si = vu(t, T.sin - .2, b3); if (c > 0) D.ligne([[X, Y], [X + x, Y]], GOLD, .34, c * .55); if (si > 0) D.ligne([[X + x, Y], [X + x, Y + y]], GOLD, .34, si * .55);
      const A = un(t, T.cos), B = un(t, T.sin), Cc = un(t, T.fx), E = un(t, T.fy), w = v ? 10.8 : 11.4, h = v ? 4.9 : 7.4, xf = v ? 0 : 6.05, yf = v ? -3.35 : 0, f = seg(t, b2 - .1, b2 + .4); if (f > 0) Ph.feuille(xf, yf, w, h, v ? [
        [[{ t: 'cos 30° = ', al: A }, { f: ['F~x~', 'F~1~'], al: A }, '      ', { t: 'sin 30° = ', al: B }, { f: ['F~y~', 'F~1~'], al: B }], 1],
        [['F~x~ = 500 × cos 30° = ', { b: '433 kN', c: '#ffd0ea' }], Cc], [['F~y~ = 500 × sin 30° = ', { b: '250 kN', c: '#ffd0ea' }], E]] : [
        [['cos 30° = ', { f: [_('côté qui touche l’angle', 'side touching the angle'), _('hypoténuse', 'hypotenuse')] }, ' = ', { f: ['F~x~', 'F~1~'] }], A, .50],
        [['sin 30° = ', { f: [_('côté en face', 'opposite side'), _('hypoténuse', 'hypotenuse')] }, ' = ', { f: ['F~y~', 'F~1~'] }], B, .50],
        [['F~x~ = 500 × cos 30° = ', { b: '433 kN', c: '#ffd0ea' }], Cc, .62, .3], [['F~y~ = 500 × sin 30° = ', { b: '250 kN', c: '#ffd0ea' }], E, .62]], { al: f, size: v ? .50 : .56, e: v ? .24 : .30 });
    },

    4(t) {
      const v = D.v, s = SC[4].t0, b1 = dbt(4, 1), b2 = dbt(4, 2), b3 = dbt(4, 3), cote = seg(t, T.sud - 1.2, T.sud - .4), X = v ? 0 : L(0, -6.3, cote), Y = v ? L(0, 1.75, cote) : 0, r = v ? 3.55 : 3.45, z = .82, l0 = 4 * z, tour = keys(t, A2, [[b2 - .2, b2 + 1.6, 145, 0], [b3 - .1, b3 + 5, 145 + 360, 1]]), a = t < b1 - .3 ? null : tour, n = b1 - .3;
      const q = [[1, 1], [-1, 1], [-1, -1], [1, -1]], ici = a == null ? -1 : Math.floor(mod(a, 360) / 90), S = b => b > 0 ? '+' : '−', coul = b => b > 0 ? '#12884f' : '#d8322a'; D.carte(X, Y, v ? 9.4 : 9.4, v ? 8.1 : 8.0, 1); q.forEach(([i, j], m) => { D.plaque(X + i * r * .53, Y + j * r * .50, r * 1.0, r * .94, i > 0 && j > 0 ? '#eef9f2' : i < 0 && j < 0 ? '#fdeeec' : '#fbf6ea', un(t, T.plus), .2); });
      VEC.axes(X, Y, r + .15, r + .25, r - .05, r - .15, 1, ['', '']); D.big(_('E', 'E'), X + r + .72, Y, .50, 1, { w: 750 }); D.big(_('O', 'W'), X - r - .52, Y, .50, 1, { w: 750 }); D.big('N', X, Y + r + .18, .50, 1, { w: 750 }); D.big('S', X, Y - r - .36, .50, 1, { w: 750 });
      const p = un(t, T.plus); const u = r * .80; D.big('+', X + u, Y + .52, .95, p, { c: '#12884f', w: 800, note: false }); D.big('+', X + .55, Y + u, .95, p, { c: '#12884f', w: 800, note: false }); D.big('−', X - u, Y + .52, .95, p, { c: '#d8322a', w: 800, note: false }); D.big('−', X + .55, Y - u, .95, p, { c: '#d8322a', w: 800, note: false });
      if (a != null) { const al = seg(t, n, n + .5), e = bras(l0, a), sx = Math.sign(e[0]), sy = Math.sign(e[1]); Dc.vec(X, Y, e[0], 0, coul(sx), { al: al * un(t, T.sud), tirets: 1, w: .16 }); Dc.vec(X + e[0], Y, 0, e[1], coul(sy), { al: al * un(t, T.sud + .2), tirets: 1, w: .16 }); Dc.vec(X, Y, ...e, F2, { al, w: .22, nom: t < b2 ? 'F~2~' : '', cote: -1, size: .56 });
        const x = v ? 0 : 5.55, y = v ? -4.05 : .2, w = v ? 9.4 : 10.2, h = v ? 3.2 : 5.6, vx = 400 * Math.cos(Ph.rad(a)), vy = 400 * Math.sin(Ph.rad(a)), num = q => (q >= 0 ? '+' : '') + Dc.nb(Math.round(q)) + ' kN'; D.carte(x, y, w, h, al); const lig = (nom, val, Y, k) => { D.big(nom, x - (v ? 2.6 : 2.9), Y, v ? .66 : .9, al * k, { w: 700 }); D.big(num(val), x + (v ? 1.2 : 1.3), Y, v ? .78 : 1.05, al * k, { w: 750, c: coul(val) }); }; lig('F~x~ =', vx, y + (v ? .72 : 1.25), un(t, T.sud)); lig('F~y~ =', vy, y - (v ? .72 : 1.25), un(t, T.sud + .3)); }
    },

    5(t) {
      const v = D.v, s = SC[5].t0, b1 = dbt(5, 1), b2 = dbt(5, 2), b3 = dbt(5, 3), kx = un(t, T.x), ky = un(t, T.y), sx = un(t, T.sx), sy = un(t, T.sy), cote = seg(t, T.sx - 1.1, T.sx - .3), x = v ? 0 : L(0, -6.3, cote), y = v ? L(.6, 3.35, cote) : L(.1, .55, cote), col = v ? [3.4, 3.2, 3.2] : [3.6, 3.2, 3.2], h = v ? 1.0 : 1.25, W = col[0] + col[1] + col[2]; D.carte(x, y, W + .7, h * 4 + .5, 1);
      const X = [x - W / 2 + col[0] / 2, x - W / 2 + col[0] + col[1] / 2, x + W / 2 - col[2] / 2], Yl = i => y + h * (1.5 - i), z = v ? .56 : .64, g = '#c9cedb'; if (kx > 0) D.plaque(X[1], y - .0, col[1] * .92, h * 4 + .1, '#eaf0ff', kx * (1 - ky * .0), .15); if (ky > 0) D.plaque(X[2], y, col[2] * .92, h * 4 + .1, '#fff0e2', ky, .15);
      D.big('x (kN)', X[1], Yl(0), .5, 1, { c: GREY, w: 700 }); D.big('y (kN)', X[2], Yl(0), .5, 1, { c: GREY, w: 700 }); for (let i = 1; i < 4; i++) D.ligne([[x - W / 2, Yl(i) + h / 2], [x + W / 2, Yl(i) + h / 2]], i === 3 ? INK : g, i === 3 ? .06 : .03, 1);
      [['F⃗~1~', '+433', '+250', F1], ['F⃗~2~', '+376', '−137', '#8f6200']].forEach(([n, a, b, c], i) => { D.big(n, X[0], Yl(i + 1), z, 1, { c, w: 750 }); D.big(a, X[1], Yl(i + 1), z, 1, { c, w: 700 }); D.big(b, X[2], Yl(i + 1), z, 1, { c, w: 700 }); }); D.big(_('F⃗~rés~', 'F⃗~net~'), X[0], Yl(3), z, Math.max(sx, .001), { c: C.F, w: 750 }); D.big('+809', X[1], Yl(3), z, sx, { c: C.F, w: 750 }); D.big('+113', X[2], Yl(3), z, sy, { c: C.F, w: 750 });
      for (const [k, i] of [[bump(t, T.x + .1, T.x + 1.3), 1], [bump(t, T.y + .1, T.y + 1.3), 2]]) if (k > 0) D.arrow(X[i] + 1.25, Yl(1), X[i] + 1.25, Yl(3) + .1, k, GREY, .08);
      /* the ship that leaves, or the triangle of the resultant */
      const mer = seg(t, T.part - .7, T.part), xr = v ? 0 : 5.9, yr = v ? -2.6 : 0, w = v ? 10.9 : 11.4, H = v ? 6.2 : 7.8, R = seg(t, T.sx - .5, T.sx); if (R > 0) D.carte(xr, yr, w, H, R);
      if (R > 0 && mer < 1) { const p = v ? .98 : 1.10, e = [xr - 4.05 * p + (v ? .05 : -.25), yr + (v ? 1.0 : 1.15)], f = [e[0] + RES[0] * p, e[1] + RES[1] * p], A = R * (1 - mer), P = un(t, T.pyth), Q = un(t, T.tan); Dc.vec(...e, RES[0] * p, 0, C.F, { al: A * sx, k: sx, tirets: 1, w: .16, nom: '809', nu: 1, cote: -1, size: .52 }); Dc.vec(f[0], e[1], 0, RES[1] * p, C.F, { al: A * sy, k: sy, tirets: 1, w: .16 }); Dc.mot('113', f[0] + .55, e[1] + RES[1] * p * .5, .52, A * sy, { c: C.F, w: 750 }); Dc.vec(...e, RES[0] * p, RES[1] * p, C.F, { al: A * P, k: P, w: .24, nom: _('F~rés~', 'F~net~'), cote: 1, size: .6 }); if (Q > 0) { Dc.angle(...e, 3.0, 0, 7.97, '', A * Q); Dc.mot('θ', e[0] + 3.5, e[1] + .24, .5, A * Q, { c: INK }); }
        Ph.feuille(xr, yr - (v ? 1.55 : 1.75), w, 3.2, [[[_('F~rés~ = ', 'F~net~ = '), { r: '809² + 113²' }, ' = ', { b: '817 kN', c: Dc.P.rouge }], P], [['tan θ = ', { f: ['113', '809'] }, _('  donc  ', '  so  '), { b: dec('θ = 8,0°'), c: Dc.P.rouge }], Q]], { al: A, fond: 0, size: v ? .52 : .60, e: .22 }); }
      if (mer > 0) { const d = 1.9 * lin(t, T.part - .3, SC[5].t1 + .6), a = 7.97, zz = v ? 5.4 : 6.0, c = [xr - (v ? .8 : .9), yr - (v ? .5 : .5)], q = pol(...c, d, a); D.groupe(mer, () => D.coupe(() => D.rr(D.X(xr - w / 2), D.Y(yr + H / 2), w * D.u, H * D.u, .32 * D.u), () => { Dy.eau(1, { r: [xr, yr, w, H] }); D.ligne([[c[0] - 5, c[1] - 5 * Math.tan(Ph.rad(a))], pol(...c, 6, a)], '#ffffff', .06, .8, { tirets: 1 }); D.tourne(...q, Ph.rad(a) * seg(t, T.part, T.part + 1.5), () => VEC.convoi(...q, zz, v ? 2.7 : 3.0, A1 - a, A2 - a)); Dc.vec(...q, ...bras(v ? 3.6 : 3.9, a), C.F, { w: .24, nom: '817 kN', nu: 1, cote: -1, size: .54, ou: .62 }); })); }
    },

    6(t) {
      const v = D.v, s = SC[6].t0, b1 = dbt(6, 1), b2 = dbt(6, 2), b3 = dbt(6, 3), A = 1 - seg(t, b1 - .3, b1 + .2), B = seg(t, b1 - .2, b1 + .3);
      if (A > 0) { const l = v ? 3.4 : 4.6, y = v ? 1.6 : .55, o = un(t, T.oppose, .8), a = v ? 40 : 28; D.carte(0, 0, v ? 10.6 : 17, v ? 9 : 6.8, A); Dc.vec(v ? -4.2 : -7.2, v ? .9 : -1.2, ...bras(l, a), C.v, { al: A, nom: 'v', cote: 1, size: .7, w: .22 }); if (o > 0) Dc.vec(v ? 3.9 : 7.0, v ? 3.1 : 1.1, ...bras(l * o, a + 180), C.v, { al: A * o, nom: o > .9 ? '−v⃗' : '', nu: 1, cote: 1, size: .7, w: .22 }); D.big(_('même grandeur, sens contraire', 'same size, opposite direction'), 0, v ? -2.6 : -2.55, .56, A * o, { w: 650, c: GREY }); }
      if (B > 0) {                                                                                  // the street corner from above: up, then to the right
        const w = v ? 10.9 : 10.4, h = v ? 6.4 : 8.0, cote = seg(t, T.finale - 1.5, T.finale - .7), X = v ? 0 : L(0, -6.4, cote), Y = v ? L(0, 2.4, cote) : 0, r = v ? 1.9 : 2.1, L0 = v ? 2.6 : 3.2, x = X - (v ? 1.7 : 1.9), y = Y + (v ? 1.3 : 1.6), c = [x + r, y - r], arc = Math.PI / 2 * r, tot = L0 + arc + 7, d = tot * cl((t - T.coin + 1.6) / 5.4) ** 1, lieu = d => d < L0 ? [x, y - r - L0 + d, 90] : d < L0 + arc ? (q => [c[0] - r * Math.cos(q), c[1] + r * Math.sin(q), 90 - q * 180 / Math.PI])((d - L0) / r) : [c[0] + d - L0 - arc, y, 0];
        const fin = t > b2 - .2, z = v ? .36 : .40, W = 1.9 * (v ? .9 : 1); D.groupe(B, () => D.coupe(() => D.rr(D.X(X - w / 2), D.Y(Y + h / 2), w * D.u, h * D.u, .32 * D.u), () => {
          D.plaque(X, Y, w, h, '#bcd9a8', 1, 0); const im = (a, b, l, H, c) => { D.plaque(a + .08, b - .10, l, H, 'rgba(27,22,51,.16)', 1, .1); D.plaque(a, b, l, H, c, 1, .1); D.plaque(a, b, l * .86, H * .84, clair(c, .22), 1, .06); };
          Dy.route([[x, Y - h / 2 - 1], [x, Y + h / 2 + 1]], W); Dy.route([[X - w / 2 - 1, y], [X + w / 2 + 1, y]], W); D.plaque(x, y, W * 1.0, W * 1.0, '#6b7080', 1, 0); for (const [i, j] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) for (let n = -2; n <= 2; n++) D.plaque(x + i * W * .66 + (j ? n * W * .17 : 0), y + j * W * .66 + (i ? n * W * .17 : 0), j ? W * .09 : W * .2, i ? W * .09 : W * .2, '#ffffff', .9, 0);
          im(c[0] + (v ? 3.1 : 2.4), c[1] - (v ? .6 : .9), v ? 4.4 : 4.0, v ? 2.2 : 3.2, '#c98f72'); im(X - w / 2 + (v ? .9 : .75), c[1] - .5, v ? 1.6 : 1.5, 2.6, '#8fa3bf'); if (!v) im(X + 1.6, Y + h / 2 - .5, 4.6, 1.2, '#b7a6cf');
        }));
        const q = lieu(d); if (!fin || d < tot) Dy.auto(q[0], q[1], z, Ph.rad(q[2]), { c: '#d8322a', clign: d < L0 + arc ? -1 : 0, al: B * (q[0] < X + w / 2 - .8 ? 1 : 0) }); const l = v ? 1.75 : 2.0; if (!fin && q[0] < X + w / 2 - 2.8) Dc.vec(q[0], q[1], ...bras(l, q[2]), C.v, { al: B, w: .18, nom: 'v', cote: q[2] > 45 ? 1 : 1, size: .54 });
        const g = seg(t, b2 - .1, b2 + .4); if (g > 0) { const p = lieu(L0 * .30), f = lieu(L0 + arc + (v ? 1.4 : 1.6)); for (const [e, n] of [[p, 'v~1~'], [f, 'v~2~']]) { Dy.auto(e[0], e[1], z, Ph.rad(e[2]), { c: '#d8322a', al: B * g }); Dc.vec(e[0], e[1], ...bras(l, e[2]), C.v, { al: B * g, w: .19, nom: n, cote: 1, size: .56 }); }
          const m = lieu(L0 + arc / 2), I = un(t, T.int); if (I > 0) Dc.vec(m[0], m[1], ...bras(1.7, -45), C.a, { al: B * I, k: I, w: .20, nom: 'Δv⃗', nu: 1, cote: 1, size: .54 }); }
        /* the subtraction */
        const xs = v ? 0 : 5.5, ys = v ? -3.45 : 0, ws = v ? 10.9 : 11.8, hs = v ? 4.6 : 7.8, S = seg(t, T.finale - .9, T.finale - .4), e = v ? [-4.1, -2.2] : [xs - 1.2, 2.55], u = v ? 2.35 : 3.1, k2 = un(t, T.finale), k1 = un(t, T.initiale), kd = un(t, T.val6); D.carte(xs, ys, ws, hs, B * S); if (S > 0) {
          Dc.vec(...e, u, 0, C.v, { al: S * k2, k: k2, nom: 'v~2~', cote: 1, w: .2, size: .56 }); Dc.vec(e[0] + u, e[1], 0, -u, C.v, { al: S * k1, k: k1, w: .2 }); Dc.mot('−v⃗~1~', e[0] + u + .68, e[1] - u / 2, .56, S * k1, { c: C.v, w: 750 }); Dc.vec(...e, u, -u, C.a, { al: S * kd, k: kd, nom: 'Δv⃗', nu: 1, cote: -1, w: .24, size: .6 });
          if (v) { Dc.eq([{ v: 'Δv' }, ' = ', { v: 'v~2~' }, ' − ', { v: 'v~1~' }], 2.65, -2.1, .56, S * k1); Dc.eq(['Δv = ', { r: '50² + 50²' }], 2.65, -3.3, .52, S * kd); Dc.eq([{ b: '= 71 km/h', c: Dc.P.orange }], 2.65, -4.6, .56, S * kd); } else { Dc.eq([{ v: 'Δv' }, ' = ', { v: 'v~2~' }, ' − ', { v: 'v~1~' }], xs, -1.65, .68, S * k1); Dc.eq(['Δv = ', { r: '50² + 50²' }, ' = ', { b: '71 km/h', c: Dc.P.orange }], xs, -2.95, .64, S * kd); } }
      }
    },

    7(t) {
      const v = D.v, s = SC[7].t0, b1 = dbt(7, 1), b2 = dbt(7, 2), b3 = dbt(7, 3), k = (v ? 1.16 : 1.36) * L(v ? 1.45 : 1.12, 1, seg(t, b1 - .3, b1 + .4)), F = [[0, 1.96, C.v, '200 g', 'F~1~'], [120, 1.47, '#c25400', '150 g', 'F~2~'], [226.1, 1.77, C.d, '180 g', 'F~3~']], cote = seg(t, b1 - .3, b1 + .4), X = v ? 0 : L(0, -6.0, cote), Y = v ? L(.6, 2.6, cote) : -.05, r = L(v ? 3.0 : 2.75, v ? 2.05 : 2.45, cote), lab_ = seg(t, b3 - .2, b3 + .4), m = un(t, T.masses);
      if (lab_ > 0) Dy.table(X, Y, r, F.map(([a, , c, n]) => [a, m > .5 ? n : '', c]), lab_, { size: .34 });
      if (lab_ < 1) D.groupe(1 - lab_, () => { D.ball_([X, Y], r * 1.12, '#f0f3f9', 1); for (const [a, , c] of F) { const q = pol(X, Y, r * 1.12, a); D.ligne([pol(X, Y, .3, a), q], '#8a93a8', .07, 1); } D.ring(X, Y, .30, 1, '#59607a', .13); });
      const a = un(t, T.anneau) * (1 - lab_ * .0); F.forEach(([d, f, c, , n]) => Dc.vec(...pol(X, Y, .28, d), ...bras(f * k * .72, d), c, { al: a * (1 - lab_), w: .20, nom: n, cote: 1, size: .56, ou: .8 })); lab(_('résultante = 0', 'resultant = 0'), X, Y - r - .9, un(t, T.nulle) * (v ? 1 - cote : 1 - lab_), Dc.P.rouge, .5);
      /* the closed triangle, one force after the other */
      const x = v ? 0 : 5.5, y = v ? -3.05 : 0, w = v ? 10.8 : 11.6, h = v ? 5.4 : 7.8, S = seg(t, b1 - .2, b1 + .3), z = v ? 1.42 : 2.05; D.carte(x, y, w, h, S); if (S > 0) {
        const d = i => bras(F[i][1] * z, F[i][0]), k3 = lin(t, T.triangle - 1.5, T.triangle + .7) * 3, e = [x - (v ? .95 : 1.3), y - (v ? 1.35 : 1.75)]; let p = e; for (let i = 0; i < 3; i++) { const q = d(i), kk = cl(k3 - i); if (kk > 0) Dc.vec(...p, ...q, F[i][2], { al: S * (1 - .0), k: kk, w: .21, nom: kk > .9 ? F[i][4] : '', cote: i === 2 ? 1 : -1, size: .58 }); p = [p[0] + q[0], p[1] + q[1]]; }
        const o = vu(t, T.opp - .5, 1e9), f = [e[0] + d(0)[0] + d(1)[0], e[1] + d(0)[1] + d(1)[1]]; if (o > 0) { Dc.vec(e[0] - .30, e[1] + .30, f[0] - e[0], f[1] - e[1], C.F, { al: S * o, k: o, w: .16, tirets: 1 }); Dc.mot('F⃗~1~ + F⃗~2~', L(e[0], f[0], .5) - (v ? 1.55 : 1.75), L(e[1], f[1], .5) + .75, .54, S * o, { c: C.F, w: 750 }); }
        Dc.eq([{ v: 'F~1~' }, ' + ', { v: 'F~2~' }, ' + ', { v: 'F~3~' }, ' = 0'], v ? x : x, y + h / 2 - (v ? .55 : .75), v ? .5 : .6, S * un(t, T.triangle + .8));
      }
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, z = v ? .92 : 1.0, X = v ? -4.2 : -10.2, Y = v ? 1.55 : -1.5, e = [X, Y], b = dbt('bilan', 1), k = un(t, T.remp, .8), q = pol(...e, 5 * z, A1), f = [X + RES[0] * z, Y + RES[1] * z], x1 = q[0] - X, x2 = f[0] - q[0], y1 = q[1] - Y, y2 = f[1] - q[1], a = un(t, T.xb), c = un(t, T.yb), R = un(t, T.recomp, .8); Dy.papier(v ? 0 : -5.9, v ? 2.4 : 0, v ? 10.9 : 11.6, v ? 6.0 : 7.6, 1, { pas: z, x0: X, y0: Y });
      Dc.vec(X, Y, x1, 0, F1, { al: k * (1 - .75 * R), k, tirets: 1, w: .15 }); Dc.vec(X + x1, Y, 0, y1, F1, { al: k * (1 - .75 * R), k, tirets: 1, w: .15 }); Dc.vec(q[0], q[1], x2, 0, F2, { al: k * (1 - .75 * R), k, tirets: 1, w: .15 }); Dc.vec(f[0], q[1], 0, y2, F2, { al: k * (1 - .75 * R), k, tirets: 1, w: .15 }); Dc.vec(...e, x1, y1, F1, { w: .2, nom: R > .3 ? '' : 'F~1~', cote: 1, size: .56, al: 1 - .5 * R }); Dc.vec(...q, x2, y2, F2, { w: .2, nom: R > .3 ? '' : 'F~2~', cote: -1, size: .56, al: 1 - .5 * R }); Dc.vec(...e, RES[0] * z, RES[1] * z, C.F, { al: R, k: R, w: .25, nom: _('F~rés~', 'F~net~'), cote: -1, size: .6, ou: .55 });
      const x = v ? 0 : 6.1, y = v ? -3.3 : 0, w = v ? 10.9 : 10.8, h = v ? 4.7 : 5.6; Ph.tableau(x, y, v ? [2.8, 3.3, 3.3] : [2.9, 3.3, 3.3], [['', 'x (kN)', 'y (kN)'], ['F⃗~1~', '+433', '+250'], ['F⃗~2~', '+376', '−137'], [_('F⃗~rés~', 'F⃗~net~'), '+809', '+113']], { al: seg(t, s + .1, s + .6), h: v ? .92 : 1.12, size: v ? .52 : .60, centre: 1, vu: i => i === 0 ? 1 : i < 3 ? un(t, T.remp + .5) : Math.max(a, .001) });
    }
  };
}

/* the picture to label */
const PLANCHES = { schema: d => Dc.sur(d, () => { const X = -4.6, Y = -2.35, x = 8.3, y = 4.8; D.plaque(0, 0, 14, 7.6, '#ffffff', 1, .3); D.arrow(X - .5, Y, X + x + 1.4, Y, 1, '#59607a', .08); D.arrow(X, Y - .5, X, Y + y + .7, 1, '#59607a', .08); Dc.vec(X, Y, x, 0, VEC.F1, { tirets: 1, w: .18 }); Dc.vec(X + x, Y, 0, y, VEC.F1, { tirets: 1, w: .18 }); Dc.vec(X, Y, x, y, VEC.F1, { w: .24 }); Dc.angle(X, Y, 2.0, 0, 30.04, '', 1); D.ligne([[X + x - .35, Y], [X + x - .35, Y + .35], [X + x, Y + .35]], '#59607a', .06); }) };
