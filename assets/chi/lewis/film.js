/* Lewis structures. The shapes come from LEWIS and the drawing from St.lewis (outils/structure.js) */
const LW = {
  F: {
    n2o_a: { a: [['N', -1.1, 0, [130, 230], ['−', 90]], ['N', 0, 0, [], ['+', 90]], ['O', 1.1, 0, [50, 310]]], b: [[0, 1, 2], [1, 2, 2]] },
    co2_b: { a: [['O', -1.1, 0, [180]], ['C', 0, 0], ['O', 1.1, 0, [90, 0, 270]]], b: [[0, 1, 3], [1, 2]] },
    no: { a: [['N', -.6, 0, [230]], ['O', .6, 0, [50, 310]]], b: [[0, 1, 2]] },
    nh3nu: { a: [['N', 0, .1], ['H', -1, .1], ['H', 1, .1], ['H', 0, -.9]], b: [[0, 1], [0, 2], [0, 3]] }
  },
  /* CO₂ on its way from single to double bonds: k = 0 to 1 */
  co2(k) { const d = k > .55; return { a: [['C', 0, 0], ['O', -1.1, 0, d ? [130, 230] : [L(180, 130, 0), L(270, 270, 0)]], ['O', 1.1, 0, d ? [50, 310] : [90, 0]]], b: [[0, 1, d ? 2 : 1], [0, 2, d ? 2 : 1]] }; },
  /* a pair of dots. vert = the two dots one above the other */
  paire(x, y, s, al = 1, vert = false, c = VIOLET) { if (al < .01) return; for (const q of [-1, 1]) D.ball_([x + (vert ? 0 : q * s * .17), y + (vert ? q * s * .17 : 0)], s * .105, c, al); },
  cercle(x, y, r, al, c = GOLD) { if (al < .01) return; D.ball_([x, y], r, c, al * .20); D.ligne(Array.from({ length: 49 }, (_, i) => [x + r * Math.cos(i * Math.PI / 24), y + r * Math.sin(i * Math.PI / 24)]), c, .07, al); },
  /* a candle */
  bougie(x, y, h, t, al, k = 1) { D.pic('ombre', x, y, h * .9, al * .35, 0, .25); D.plaque(x, y + h * .5, h * .30, h, '#f3ead6', al, .06); D.plaque(x - h * .1, y + h * .5, h * .05, h * .9, '#ffffff', al * .8, .04); D.ligne([[x, y + h], [x, y + h * 1.12]], '#3a3040', .06, al); Ch.flamme(x, y + h * 1.08, h * .62 * (.6 + .4 * k), t, al); }
};

function creerFilm({ at, SC, _, LG }) {
  const A = (n, L_) => Object.fromEntries(L_.map(([i, m]) => [m, at(n, i, m)])), dbt = (n, i = 0) => SC[n].beats[i].t0;
  const T0 = A(0, [[0, 'azote'], [0, 'oxygene'], [1, 'bruler'], [2, 'lewis']]), T1 = A(1, [[0, 'points'], [0, 'sept'], [1, 'partage'], [1, 'huit'], [1, 'octet'], [2, 'trait'], [2, 'libres'], [3, 'hydrogene'], [3, 'deux']]), T2 = A(2, [[0, 'compte'], [0, 'huit'], [1, 'relie'], [2, 'reste'], [2, 'libre'], [3, 'verifie'], [3, 'h']]), T3 = A(3, [[0, 'seize'], [0, 'quatre'], [1, 'partage'], [1, 'doubles'], [2, 'n2'], [2, 'triple']]),
    T4 = A(4, [[0, 'enleve'], [0, 'ajoute'], [1, 'huit'], [2, 'crochets'], [3, 'nitrate'], [3, 'total']]), T5 = A(5, [[0, 'meilleure'], [1, 'formelle'], [1, 'libres'], [1, 'liants'], [2, 'zero'], [2, 'plus'], [2, 'moins'], [3, 'petites']]), T6 = A(6, [[0, 'ozone'], [1, 'courte'], [1, 'longue'], [1, 'egales'], [2, 'hybride'], [2, 'saute']]), T7 = A(7, [[0, 'bf'], [0, 'six'], [1, 'pcl'], [1, 'sf'], [2, 'no'], [2, 'radical']]), TB = A('bilan', [[0, 'electrons'], [0, 'liaisons'], [0, 'octets'], [1, 'mole'], [1, 'calme']]);
  const CL = sombre(ATOMES.Cl, .15);

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, al = fen(t, s), k = app(t, T0.lewis - .3, .8), W = v ? 10.6 : 19, H = v ? 9.6 : 7.4, a = al * (1 - k), kb = app(t, T0.bruler - .6);
      if (a > 0) {
        Ch.boite(0, 0, W, H, a); LW.bougie(0, -H / 2 + .12, v ? 2.3 : 2.4, t, a, .5 + .5 * kb);
        for (let i = 0; i < 20; i++) { const o = i % 5 === 0, [x0, y0] = Ch.vol(i, t + 9, W - 1.2, H - 1.4, .9), w = t * (.4 + hasard(i)) * (i % 2 ? 1 : -1) + i, q = o ? seg(t, T0.bruler + (i / 5) * .35, T0.bruler + 1.5 + (i / 5) * .35) : 0, x = L(x0, 0, q), y = L(y0 + .3, -H / 2 + 3.2, q), c = o ? ATOMES.O : ATOMES.N, m = o ? app(t, T0.oxygene) : app(t, T0.azote), r = (v ? .30 : .34) * (1 + .15 * m), f = a * (1 - seg(q, .85, 1)) * (.55 + .45 * Math.max(m, .3)); for (const e of [-1, 1]) D.ball(c, x + e * r * .72 * Math.cos(w), y + e * r * .72 * Math.sin(w), r, f, ''); }
        lab(_('N₂ : 78 %', 'N₂: 78%'), v ? -3.0 : -6.8, v ? 5.4 : 3.75, a * app(t, T0.azote), P_.bleu, .5); lab(_('O₂ : 21 %', 'O₂: 21%'), v ? 3.0 : 6.8, v ? 5.4 : 3.75, a * app(t, T0.oxygene), P_.rouge, .5);
      }
      if (k > 0) { const z = v ? 2.7 : 3.4, X = v ? 0 : 5.2, Y = v ? 2.4 : .2; St.lewis('n2', -X, Y, { z, al: al * k }); St.lewis('o2', X, v ? -2.6 : Y, { z, al: al * k }); lab('N₂', -X - (v ? 3.8 : 0), v ? Y : -2.9, al * k, P_.bleu, .56); lab('O₂', X - (v ? 3.8 : 0), v ? -2.6 : -2.9, al * k, P_.rouge, .56); }
    },

    1(t) {
      const v = D.v, s = SC[1].t0, b3 = dbt(1, 3), a = fen(t, s, b3), b = fen(t, b3), z = v ? 2.5 : 3.4, S = .62 * z / 1.6, y = v ? .4 : .2, k = seg(t, T1.partage - .7, T1.partage + .5), kt = app(t, T1.trait), r2 = .62 * z, d = L(v ? 1.35 : 3.2, 0, k);
      if (a > 0) {
        const pts = app(t, T1.points - .2), deux = app(t, dbt(1, 1) - .5), xg = v ? L(-1.55, -r2, k) : L(L(0, -r2 - d, deux), -r2, k), xd = L(v ? 3.0 : r2 + d, r2, k), yg = v ? L(2.6, y, k) : y, yd = v ? L(-1.6, y, k) : y;
        LW.cercle(xg, yg, S * 1.80, a * app(t, T1.huit - .3) * (1 - app(t, T1.trait - .4)), '#e8a21c'); LW.cercle(xd, yd, S * 1.80, a * app(t, T1.huit + .3) * (1 - app(t, T1.trait - .4)), '#3f7ee8');
        const lib = app(t, T1.libres), cp = melange(VIOLET, '#c9187a', lib);
        for (const [x, yy, A_, q] of [[xg, yg, [90, 180, 270], 1], [xd, yd, [90, 0, 270], deux]]) { D.big('Cl', x, yy, S, a * q, { c: CL, note: false }); A_.forEach((g, i) => Ch.doublet([x, yy], g * Math.PI / 180, a * q * seg(t, T1.points - .2 + i * .22, T1.points + .2 + i * .22), S * 1.14 * (1 + .0 * lib), cp)); }
        const vk = 1 - kt; if (vk > 0) { const m = S * .75; LW.paire(0, 0, 0, 0); D.ball_([L(xg + m, -S * .0, k), L(yg, y + S * .17, k)], S * .115, VIOLET, a * vk * seg(t, T1.points + .4, T1.points + .8)); D.ball_([L(xd - m, S * .0, k), L(yd, y - S * .17, k)], S * .115, VIOLET, a * vk * deux); }
        if (kt > 0) D.ligne([[-r2 + S * .82, y], [r2 - S * .82, y]], INK, S * .10, a * kt);
        lab(_('7 électrons', '7 electrons'), v ? xg + 0 : xg, yg - (v ? 2.15 : 2.9), a * app(t, T1.sept) * (1 - deux), P_.or, .52); lab(_('8 et 8', '8 and 8'), 0, y - (v ? 2.8 : 3.0), a * app(t, T1.octet) * (1 - app(t, T1.trait - .4)), P_.or, .54);
        lab(_('liaison', 'bond'), 0, y + (v ? 1.9 : 2.2), a * kt * (1 - .0 * lib), P_.gris, .5); D.ligne([[0, y + (v ? 1.5 : 1.75)], [0, y + .3]], INK, .05, a * kt); lab(_('paires libres', 'lone pairs'), v ? 0 : 0, y - (v ? 2.8 : 3.1), a * lib, P_.rose, .5);
      }
      if (b > 0) { const zz = v ? 2.9 : 3.6, sz = .62 * zz / 1.6; LW.cercle(-.55 * zz, y, sz * 1.55, b * app(t, T1.deux), '#e8a21c'); LW.cercle(.5 * zz, y, sz * 1.62, b * app(t, T1.deux + .5), '#3f7ee8'); St.lewis('hcl', 0, y, { z: zz, al: b, trait: 0 }); D.big('2', -.55 * zz - (v ? 1.0 : 3.0), y + (v ? -2.6 : 0), .9, b * app(t, T1.deux), { c: '#9c6b00', note: false }); D.big('8', .5 * zz + (v ? 1.0 : 3.2), y + (v ? -2.6 : 0), .9, b * app(t, T1.deux + .5), { c: '#1f55e0', note: false }); }
    },

    2(t) {
      const v = D.v, s = SC[2].t0, al = fen(t, s), z = v ? 2.5 : 2.75, x = v ? .4 : 4.6, y = v ? -2.2 : .35, S = .62 * z / 1.6, xs = v ? -1.6 : -6.2, ys = v ? 3.2 : -.5;
      /* the count */
      const k5 = app(t, T2.compte + .8), k1 = app(t, T2.compte + 1.9), k8 = app(t, T2.huit); D.mots([['N : 5'.replace(' :', LG === 'en' ? ':' : ' :'), sombre(ATOMES.N, .1), 700]], v ? -3.4 : -8.2, v ? 5.0 : 2.8, .68, al * k5); D.mots([['H : 3 × 1'.replace(' :', LG === 'en' ? ':' : ' :'), INK, 700]], v ? .1 : -4.9, v ? 5.0 : 2.8, .68, al * k1); D.big('= 8', v ? 3.6 : -2.1, v ? 5.0 : 2.8, .76, al * k8, { c: '#c2261e', note: false });
      /* the skeleton */
      const N = [x, y + .1 * z], HH = [[x - z, y + .1 * z], [x + z, y + .1 * z], [x, y - .9 * z]], squ = app(t, dbt(2, 1) + .2), ver = app(t, T2.verifie + .2), ver2 = app(t, T2.h);
      LW.cercle(...N, z * .74, al * ver * (1 - .6 * ver2), '#3f7ee8'); HH.forEach(h => LW.cercle(...h, S * .95, al * ver2, '#e8a21c'));
      D.big('N', ...N, S, al * squ, { c: sombre(ATOMES.N, .15), note: false }); HH.forEach((h, i) => D.big('H', ...h, S, al * app(t, dbt(2, 1) + 1.6 + i * .25), { note: false }));
      /* four pairs: three go into bonds, the last one stays on the nitrogen */
      const B = [...HH.map(h => [(h[0] + N[0]) / 2, (h[1] + N[1]) / 2]), [N[0], N[1] + S * .66]], M = [T2.relie, T2.relie + .5, T2.relie + 1.0, T2.libre - .3];
      B.forEach((q, i) => { const k = seg(t, M[i] - .1, M[i] + .9), p = [xs + (i - 1.5) * (v ? 1.5 : 1.7), ys], tr = i < 3 ? seg(t, M[i] + .8, M[i] + 1.2) : 0; LW.paire(L(p[0], q[0], k), L(p[1], q[1], k) + .8 * Math.sin(Math.PI * k), S, al * app(t, T2.huit + .1 + i * .12) * (1 - tr), i === 0 || i === 1 ? k > .7 && k < 0 : i === 2 ? false : false); if (tr > 0) { const h = HH[i], u = i === 2 ? [0, 1] : [1, 0], c = [Math.abs(h[0] - N[0]) * .17, Math.abs(h[1] - N[1]) * .17]; D.ligne([[q[0] - c[0], q[1] - c[1]], [q[0] + c[0], q[1] + c[1]]], INK, S * .10, al * tr); } });
      const reste = t < T2.relie ? 8 : t < T2.relie + .5 ? 6 : t < T2.relie + 1 ? 4 : t < T2.libre - .3 ? 2 : 0; lab(_('à placer : ', 'to place: ') + reste, xs, ys - (v ? 1.05 : 1.2), al * k8 * (1 - ver), P_.or, .52);
      lab('8', N[0] + z * .55, N[1] + z * .62, al * ver, P_.bleu, .5); HH.forEach(h => lab('2', h[0] + (h[0] < x ? -S * .1 : S * .1) + (h[0] === x ? S * 1.3 : 0), h[1] + (h[0] === x ? 0 : S * 1.35), al * ver2, P_.or, .46));
    },

    3(t) {
      const v = D.v, s = SC[3].t0, b1 = dbt(3, 1), b2 = dbt(3, 2), a = fen(t, s, b2), b = fen(t, b2), z = v ? 2.75 : 3.5, y = v ? .5 : .2, S = .62 * z / 1.6;
      if (a > 0) {
        const k = seg(t, T3.partage - .5, T3.partage + .9), M = LW.co2(k), e = app(t, T3.quatre); LW.cercle(0, y, S * 1.55, a * Math.max(e * (1 - app(t, b1)), app(t, T3.doubles)), k > .5 ? '#2f9e6e' : '#e23b2e');
        St.lewis(M, 0, y, { z, al: a, paires: 1 }); if (k <= .55) for (const [q, g] of [[-1, 1], [1, -1]]) { const u = k / .55, x0 = q * 1.1 * z, p0 = [x0, y + g * S * .66], p1 = [q * .55 * z, y + g * S * .32]; LW.paire(L(p0[0], p1[0], u), L(p0[1], p1[1], u) + g * .5 * Math.sin(Math.PI * u), S, a); if (g === -1) LW.paire(0, 0, 0, 0); }
        D.big('4 + 2 × 6 = 16', 0, v ? 4.6 : 3.5, .74, a * app(t, T3.seize - .4), { note: false }); lab(k > .55 ? _('8 électrons', '8 electrons') : _('4 électrons', '4 electrons'), 0, y - S * 2.35, a * Math.max(e * (1 - app(t, b1)), app(t, T3.doubles)), k > .5 ? P_.vert : P_.rouge, .54);
      }
      if (b > 0) { const zz = v ? 3.2 : 4.0; St.lewis('n2', 0, y, { z: zz, al: b, liens: () => 1 }); D.big('5 + 5 = 10', 0, v ? 4.6 : 3.5, .74, b * app(t, T3.n2), { note: false }); lab(_('liaison triple', 'triple bond'), 0, y - (v ? 2.6 : 2.9), b * app(t, T3.triple), P_.violet, .54); D.cadreDe(0, y, zz * .56, zz * .42, b * app(t, T3.triple)); }
    },

    4(t) {
      const v = D.v, s = SC[4].t0, b1 = dbt(4, 1), b3 = dbt(4, 3), o = fen(t, s, b1), a = fen(t, b1, b3), b = fen(t, b3);
      if (o > 0) for (const [i, x, sg, m, c] of [[0, -1, '+', T4.enleve, '#1f55e0'], [1, 1, '−', T4.ajoute, '#c2261e']]) { const X = v ? 0 : x * 5.2, Y = v ? -x * 2.7 : .3, k = seg(t, m - .2, m + 1.1), q = o * app(t, s + .3); Ch.nuage(0, 0, 0, 0); D.ball_([X, Y], v ? 1.5 : 1.9, '#dfe5f0', q); for (let j = 0; j < 8; j++) { const w = j * Math.PI / 4 + t * .3, last = j === 0, r = (v ? 1.1 : 1.4) + (last ? (i ? (1 - k) * 4.0 : k * 4.0) : 0), f = last ? (i ? seg(k, 0, .15) : 1 - seg(k, .8, 1)) : 1; St.e(X + r * Math.cos(last ? .6 : w), Y + r * Math.sin(last ? .6 : w), q * f, .22); } D.big(sg, X + (v ? 1.9 : 2.4), Y + (v ? 1.3 : 1.7), 1.3, q * seg(k, .6, 1), { c, note: false }); lab(i ? _('+ 1 électron', '+ 1 electron') : _('− 1 électron', '− 1 electron'), X, Y - (v ? 2.1 : 2.9), q * app(t, m), i ? P_.rouge : P_.bleu, .52); }
      if (a > 0) { const z = v ? 2.2 : 2.35, y = v ? .1 : -.35, cr = app(t, T4.crochets), l = seg(t, T4.huit, T4.huit + 1.2); D.big('5 + 4 − 1 = 8', 0, v ? 4.9 : 3.6, .74, a * app(t, T4.huit - 1.4), { note: false }); St.lewis({ a: LEWIS.nh4.a, b: LEWIS.nh4.b }, 0, y, { z, al: a, trait: l }); if (cr > 0) St.lewis('nh4', 0, y, { z, al: a * cr }); }
      if (b > 0) { const z = v ? 1.95 : 2.1, y = v ? .0 : -.55, k = app(t, T4.total); D.big('5 + 3 × 6 + 1 = 24', 0, v ? 4.9 : 3.6, .74, b * app(t, T4.total - 1.2), { note: false }); St.lewis('no3', 0, y, { z, al: b }); }
    },

    5(t) {
      const v = D.v, s = SC[5].t0, b1 = dbt(5, 1), b2 = dbt(5, 2), b3 = dbt(5, 3), al = fen(t, s), z = v ? 2.75 : 2.95, P = v ? [[0, 3.0], [0, -1.6]] : [[-5.35, .5], [5.35, .5]], q1 = app(t, b1 + .2) * (1 - app(t, b2 - .1)), lib = app(t, T5.libres) * (1 - app(t, T5.liants)), lia = app(t, T5.liants) * (1 - app(t, b2)), choix = app(t, T5.petites);
      const eq = [[[['6 − 4 − 2', 0], ['4 − 0 − 4', 0], ['6 − 4 − 2', 0]], 'co2x'], [[['6 − 2 − 3', 1], ['4 − 0 − 4', 0], ['6 − 6 − 1', -1]], 'co2_b']];
      const CO2 = { a: [['O', -1.1, 0, [130, 230]], ['C', 0, 0], ['O', 1.1, 0, [50, 310]]], b: [[0, 1, 2], [1, 2, 2]] };
      P.forEach(([x, y], i) => { const M = i ? LW.F.co2_b : CO2, q = al * (i ? 1 - .55 * choix : 1); if (!i) D.cadreDe(x, y - (v ? .75 : .95), z * 3.35, v ? 3.9 : 4.9, al * choix, '#2f9e6e'); St.lewis(M, x, y, { z, al: q, cp: melange(VIOLET, '#c9187a', lib), ct: melange(INK, '#d8481a', lia) });
        eq[i][0].forEach(([e, r], j) => { const X = x + (j - 1) * 1.1 * z, k = app(t, (i ? T5.plus - .8 + j * .7 : T5.zero - .9 + j * .35)); D.big(e, X, y - (v ? 1.35 : 1.75), v ? .40 : .46, q * k, { note: false, w: 600 }); D.big(r > 0 ? '+1' : r < 0 ? '−1' : '0', X, y - (v ? 1.95 : 2.5), v ? .62 : .72, q * k, { c: r > 0 ? '#1f55e0' : r < 0 ? '#c2261e' : '#12884f', note: false }); }); });
      if (!v) D.mots([[_('valence', 'valence'), INK, 650], ['  −  ', INK, 650], [_('électrons libres', 'lone electrons'), melange(INK, '#c9187a', app(t, T5.libres)), 700], ['  −  ½ ', INK, 650], [_('électrons liants', 'bonding electrons'), melange(INK, '#d8481a', app(t, T5.liants)), 700]], 0, 3.45, .60, al * app(t, T5.formelle)); else D.mots([[_('valence − ', 'valence − '), INK, 650], [_('libres', 'lone'), melange(INK, '#c9187a', app(t, T5.libres)), 700], [' − ½ ', INK, 650], [_('liants', 'bonding'), melange(INK, '#d8481a', app(t, T5.liants)), 700]], 0, 5.3, .54, al * app(t, T5.formelle));
    },

    6(t) {
      const v = D.v, s = SC[6].t0, b2 = dbt(6, 2), al = fen(t, s), k = seg(t, b2 - .2, b2 + .9), z = L(v ? 2.0 : 2.7, v ? 1.45 : 1.75, k), X = v ? 0 : L(5.0, 6.6, k), y1 = v ? L(3.0, 4.0, k) : L(.7, 1.9, k), y2 = v ? L(-1.8, -4.4, k) : y1, x1 = v ? 0 : -X, x2 = v ? 0 : X, second = app(t, T6.ozone + .3), eg = app(t, T6.egales - .6) * (1 - k), at_ = app(t, T6.courte) * (1 - app(t, T6.egales - .8));
      St.lewis('o3', x1, y1, { z, al }); St.lewis('o3b', x2, y2, { z, al: al * second });
      if (!v) { const w = 1.1; D.arrow(-w, y1 - .1, w, y1 - .1, al * second, INK, .09); D.arrow(w, y1 - .1, -w, y1 - .1, al * second, INK, .09); } else { const yy = L(.75, -.2, k); D.arrow(-3.9, yy + .9 - .0, -3.9, yy - .9, al * second * (1 - k), INK, .09); D.arrow(-3.9, yy - .9, -3.9, yy + .9, al * second * (1 - k), INK, .09); }
      const dl = v ? .95 : 1.25; const cote = (x, y, a_, b_, e, c) => { D.big(a_, x - .62 * z - (v ? .55 : .3), y + dl * .5 + .15, v ? .46 : .54, e, { c, note: false }); D.big(b_, x + .62 * z + (v ? .55 : .3), y + dl * .5 + .15, v ? .46 : .54, e, { c, note: false }); };
      if (at_ > 0) { D.mots([[_('double : 121 pm', 'double: 121 pm'), '#5b6376', 650]], v ? -2.6 : -5.0, v ? -5.2 : -2.3, v ? .46 : .58, al * at_); D.mots([[_('simple : 147 pm', 'single: 147 pm'), '#5b6376', 650]], v ? 2.7 : 5.0, v ? -5.2 : -2.3, v ? .46 : .58, al * at_ * app(t, T6.longue)); }
      lab(_('mesuré : 128 pm et 128 pm', 'measured: 128 pm and 128 pm'), 0, v ? -5.1 : -2.5, al * eg, P_.vert, v ? .48 : .6);
      if (k > 0) { const h = al * app(t, T6.hybride - .3), zz = v ? 2.35 : 2.6, y = v ? -.2 : -1.6, S = .62 * zz / 1.6, P = [[0, y + .25 * zz], [-.98 * zz, y - .4 * zz], [.98 * zz, y - .4 * zz]]; for (const q of [1, 2]) { const l = Math.hypot(P[q][0], P[q][1] - P[0][1]), ux = P[q][0] / l, uy = (P[q][1] - P[0][1]) / l, a0 = [P[0][0] + ux * S * .55, P[0][1] + uy * S * .55], b0 = [P[q][0] - ux * S * .55, P[q][1] - uy * S * .55], n = q === 1 ? [uy, -ux] : [-uy, ux]; D.ligne([a0, b0], INK, S * .10, h); D.ligne([[a0[0] + n[0] * S * .3, a0[1] + n[1] * S * .3], [b0[0] + n[0] * S * .3, b0[1] + n[1] * S * .3]], '#7a2fb8', S * .10, h, { tirets: 1 }); } P.forEach(p => D.big('O', ...p, S, h, { c: sombre(ATOMES.O, .15), note: false })); D.cadreDe(0, y - .08 * zz, zz * 3.0, zz * 1.45, h, '#7a2fb8'); lab(_('l’ozone réel', 'real ozone'), v ? 0 : 5.9, v ? y + 1.85 : y - .3, h, P_.violet, .5); }
    },

    7(t) {
      const v = D.v, s = SC[7].t0, b1 = dbt(7, 1), b2 = dbt(7, 2), a = fen(t, s, v ? b1 : b2), b = fen(t, b1, b2), c = fen(t, b2), Q = v ? [[0, .6], [0, 2.9], [0, -2.6]] : [[-7.4, .5], [0, .3], [7.4, .3]], z = v ? [2.2, 1.45, 1.5] : [1.7, 1.75, 1.85];
      const un = (n, i, q, k, m, col, f) => { const [x, y] = Q[i], S = .62 * z[i] / 1.6; LW.cercle(x, y, S * 1.25, q * m, col); St.lewis(n, x, y, { z: z[i], al: q }); const p = v && i ? [x + 4.3, y] : [x, y - (v ? 3.4 : 3.45)]; D.big(f, v && i ? x - 4.4 : x, v && i ? y : v ? 4.7 : 3.75, .62, q, { note: false }); D.big(k, ...p, .95, q * m, { c: '#c2261e', note: false }); };
      if (a > 0) un('bf3', 0, a, '6', app(t, T7.six), '#e23b2e', 'BF₃'); if (b > 0) { un('pcl5', 1, b * app(t, T7.pcl - .5), '10', app(t, T7.pcl + .1), '#e8a21c', 'PCl₅'); un('sf6', 2, b * app(t, T7.sf - .5), '12', app(t, T7.sf + .1), '#7a4fd6', 'SF₆'); }
      if (c > 0) { const zz = v ? 3.0 : 3.8, S = .62 * zz / 1.6, y = v ? .5 : .1, r = app(t, T7.radical), p = [-.6 * zz, y]; D.big('5 + 6 = 11', 0, v ? 4.6 : 3.4, .74, c * app(t, T7.no + .5), { note: false }); LW.cercle(p[0] + Math.cos(2.3) * S * .66, p[1] + Math.sin(2.3) * S * .66, S * .30 * (1 + .12 * Math.sin(t * 5)), c * r, '#e23b2e'); St.lewis(LW.F.no, 0, y, { z: zz, al: c }); Ch.doublet(p, 2.3, c, S, melange(VIOLET, '#e23b2e', r), 1); lab(_('radical', 'radical'), p[0] - (v ? .4 : 3.4), y + (v ? 2.2 : 1.2), c * r, P_.rouge, .54); }
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, b1 = dbt('bilan', 1), a = fen(t, s, b1), b = fen(t, b1);
      if (a > 0) { const z = v ? 2.4 : 2.5, x = v ? 0 : 4.2, y = v ? -2.2 : -.35, E = [[_('12 électrons', '12 electrons'), TB.electrons], [_('liaisons', 'bonds'), TB.liaisons], [_('octets', 'octets'), TB.octets], [_('vérifier', 'check'), TB.octets + 1.1]]; St.lewis('ch2o', x, y, { z, al: a, liens: () => app(t, TB.liaisons), paires: app(t, TB.octets) }); E.forEach(([n, m], i) => { const X = v ? -2.6 : -6.4, Y = v ? 5.0 - i * 1.02 : 2.7 - i * 1.75, q = a * app(t, m); D.big((i + 1) + '.', X, Y, .6, a * app(t, m), { c: '#7a4fd6', note: false }); D.big(n, X + .6, Y, .58, q, { al: 'left', note: false }); }); }
      if (b > 0) { const k = seg(t, b1 + .8, TB.mole), H = v ? 3.6 : 4.4, y0 = v ? -4.4 : -3.3; [['n2', 946, v ? -2.7 : -4.6, '#3f62e8'], ['o2', 498, v ? 2.7 : 4.6, '#e0241c']].forEach(([n, e, x, c], i) => { const q = i ? seg(t, TB.mole + .5, TB.mole + 1.8) : k, h = e / 946 * H * q; D.plaque(x, y0 + h / 2, v ? 1.8 : 2.4, Math.max(.02, h), c, b * (q > .01 ? 1 : 0), .08); D.big(e + ' kJ/mol', x, y0 + h + .45, v ? .5 : .56, b * seg(q, .7, 1), { note: false }); St.lewis(n, x, v ? 3.5 : 2.75, { z: v ? 1.75 : 2.0, al: b }); }); D.ligne([[v ? -5 : -8, y0], [v ? 5 : 8, y0]], INK, .06, b); }
    }
  };
}
const PLANCHES = {};
