const NOM = { iso: Org.plat({ n: 3, ram: [[2, 'méthyl']] }), hep: Org.plat({ n: 7, ram: [[4, 'éthyl'], [2, 'méthyl']] }), hex: Org.plat({ n: 5, ram: [[2, 'éthyl']] }), dim: Org.plat({ n: 6, ram: [[2, 'méthyl'], [2, 'méthyl'], [3, 'éthyl']] }), ene: Org.plat({ n: 5, double: 2, ram: [[4, 'méthyl']] }), yne: Org.plat({ n: 5, triple: 1 }), cy: Org.plat({ n: 6, anneau: 1, ram: [[1, 'méthyl']] }), cy2: Org.plat({ n: 6, anneau: 1, ram: [[1, 'éthyl'], [3, 'méthyl']] }), fin: Org.plat({ n: 5, double: 1, ram: [[2, 'méthyl'], [3, 'éthyl']] }), pent: Org.plat({ n: 5 }) };

function creerFilm({ at, SC, _, LG }) {
  const m = (s, i, ...n) => Object.fromEntries(n.map(q => [q, at(s, i, q)])), T = {
    0: { ...m(0, 0, 'frigo', 'iso', 'r600'), ...m(0, 1, 'uicpa'), ...m(0, 2, 'nom') }, 1: { ...m(1, 0, 'fin'), ...m(1, 1, 'racine', 'sept'), ...m(1, 2, 'branches'), ...m(1, 3, 'numero') }, 2: { ...m(2, 0, 'longue', 'cinq'), ...m(2, 1, 'ici', 'six'), ...m(2, 2, 'hexane', 'methyle') },
    3: { ...m(3, 0, 'gauche', 'droite'), ...m(3, 1, 'trois', 'quatre'), ...m(3, 2, 'nom') }, 4: { ...m(4, 0, 'di', 'virgule'), ...m(4, 1, 'alpha'), ...m(4, 2, 'compte', 'nom') }, 5: { ...m(5, 0, 'ene', 'contient'), ...m(5, 1, 'petit', 'avant'), ...m(5, 2, 'nom'), ...m(5, 3, 'yne') },
    6: { ...m(6, 0, 'cyclo', 'numero'), ...m(6, 1, 'sens'), ...m(6, 2, 'nom') }, 7: { ...m(7, 0, 'nom'), ...m(7, 1, 'pent', 'ene'), ...m(7, 2, 'methyle', 'ethyle'), ...m(7, 3, 'quatre') }, b: { ...m('bilan', 0, 'chaine', 'num', 'br', 'fin'), ...m('bilan', 1, 'dessine', 'meme') }
  };
  const { vu, scene, lab } = Org, dbt = (n, i = 0) => SC[n].beats[i].t0, CR = '#1f55e0', CB = '#b4540a', CF = '#0f7a45', CN = '#c9187a', F_ = c => ({ [CR]: '#cfe0ff', [CB]: '#ffd9b8', [CF]: '#c4ecd3', [CN]: '#ffc9e0' })[c];
  /* a name whose pieces take their colour one by one: Q = [[words, colour, 0 to 1], ...] */
  const nom = (Q, x, y, size, al) => D.mots(Q.map(([s, c, k]) => [s, melange(INK, c, k == null ? 1 : k), 750]), x, y, size, al), op = (t, a) => seg(t, a - .3, a + .15), e = (f, a) => _(f, a);
  const chemin = (P, ids, k, c, al, w = .3) => { if (k > 0) D.ligne(ids.map(i => P[i]), c, w, al * .45, { k }); };

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, a = scene(t, s), X = v ? -3.4 : -7.6, Y = v ? 2.6 : 0, z = v ? .72 : 1, f = seg(t, T[0].frigo - .5, T[0].frigo), n = seg(t, T[0].nom - .4, T[0].nom + .2), g = 1 - seg(t, T[0].uicpa + .4, T[0].uicpa + 1);
      D.pic('ombre', X, Y - 3.3 * z, 5 * z, a * f * .4, 0, .2); D.plaque(X, Y, 3.4 * z, 6.4 * z, '#dfe5ee', a * f, .3 * z); D.plaque(X, Y + 1.95 * z, 3.1 * z, 2.1 * z, '#f7f9fc', a * f, .2 * z); D.plaque(X, Y - 1.1 * z, 3.1 * z, 3.8 * z, '#f7f9fc', a * f, .2 * z); for (const [q, h] of [[1.95, .9], [-.2, 1.4]]) D.plaque(X + 1.15 * z, Y + q * z, .16 * z, h * z, '#9aa6bb', a * f, .08 * z);
      const x = v ? 1.8 : 1.6, y = v ? 2.6 : .3; Ch.mol3('methylpropane', x, y, { z: v ? 1.05 : 1.45, ry: t * .4, rx: .15, al: a * seg(t, T[0].frigo - .1, T[0].frigo + .5) });
      const N = [['isobutane', T[0].iso, v ? [-2.2, -2.2] : [7.6, 2.8]], ['R-600a', T[0].r600, v ? [2.8, -1.6] : [8.2, .6]], [_('triméthylméthane', 'trimethylmethane'), T[0].r600 + .6, v ? [1.6, -3.1] : [7.2, -1.6]]]; N.forEach(([w, q, p]) => lab(w, ...p, a * seg(t, q - .1, q + .3) * L(.0, 1, g), '#ffffff', .5));
      lab(_('UICPA : une seule règle', 'IUPAC: one set of rules'), v ? 0 : 7.0, v ? -2.4 : 1.4, a * seg(t, T[0].uicpa - .1, T[0].uicpa + .3) * seg(1 - g, .6, 1), '#ffe6b8', .5); lab(_('méthylpropane', 'methylpropane'), v ? 0 : 7.0, v ? -4.0 : -.6, a * n, '#c4ecd3', .72);
    },

    1(t) {
      const v = D.v, a = scene(t, SC[1].t0), kf = op(t, T[1].fin), kr = op(t, T[1].racine), kb = op(t, T[1].branches), kn = op(t, T[1].numero), y = v ? 3.8 : 3.2, sz = v ? .76 : 1.15;
      nom([['4-', CN, kn], [e('éthyl', 'ethyl'), CB, kb], ['-2-', CN, kn], [e('méthyl', 'methyl'), CB, kb], ['hept', CR, kr], ['ane', CF, kf]], 0, y, sz, a);
      const z = v ? 1.38 : 1.75, Y = v ? -.8 : -.35, P = Ch.topo(NOM.hep, 0, Y, { z, al: a, w: .1, fond: [...(kr > .02 ? [[[0, 1, 2, 3, 4, 5, 6], melange('#eaf0fb', '#cfe0ff', kr)]] : []), ...(kb > .02 ? [[[7, 8], melange('#eaf0fb', '#ffd9b8', kb)], [[9], melange('#eaf0fb', '#ffd9b8', kb)]] : [])] });
      Org.numeros(NOM.hep, P, [0, 1, 2, 3, 4, 5, 6], i => a * seg(t, T[1].sept - 1.0 + i * .13, T[1].sept - .8 + i * .13), { c: CR, d: v ? .52 : .6 }); if (kn > 0) for (const i of [1, 3]) D.ring(P[i][0], P[i][1] - (v ? .52 : .6), .42, a * kn * (.6 + .4 * Math.sin(t * 5)), CN, .09);
      const L1 = (w, c, m, m2) => lab(w, 0, v ? -4.4 : -3.65, a * vu(t, m - .15, m2), F_(c), .5); L1(_('ane : un alcane', 'ane: an alkane'), CF, T[1].fin, T[1].racine - .2); L1(_('hept : sept carbones', 'hept: seven carbons'), CR, T[1].racine, T[1].branches - .2); L1(_('un éthyle et un méthyle', 'an ethyl and a methyl'), CB, T[1].branches, T[1].numero - .2); L1(_('au carbone 4 et au carbone 2', 'on carbon 4 and on carbon 2'), CN, T[1].numero);
    },

    2(t) {
      const v = D.v, a = scene(t, SC[2].t0), z = v ? 1.95 : 2.35, y = v ? .9 : .4, b1 = dbt(2, 1), M = NOM.hex, A = [0, 1, 2, 3, 4], B = [6, 5, 1, 2, 3, 4], q1 = 1 - seg(t, b1 + .1, b1 + .5), k1 = seg(t, T[2].longue - .2, T[2].cinq), k2 = seg(t, T[2].ici - .3, T[2].six), h = seg(t, T[2].hexane - .3, T[2].hexane + .2), r = seg(t, T[2].methyle - .3, T[2].methyle + .2);
      const P = Ch.topo(M, 0, y, { z, al: a, w: .1, fond: [...(h > .02 ? [[B, melange('#eaf0fb', '#cfe0ff', h)]] : []), ...(r > .02 ? [[[0], melange('#eaf0fb', '#ffd9b8', r)]] : [])] }); if (q1 > 0) { chemin(P, A, k1, '#c2262e', a * q1); Org.numeros(M, P, A, i => a * q1 * seg(k1, i / 5, i / 5 + .15), { c: '#c2262e', d: .62, r: .32 }); }
      if (k2 > 0) { chemin(P, B, k2, CR, a * (1 - h * .5)); Org.numeros(M, P, B, i => a * seg(k2, i / 6, i / 6 + .12), { c: CR, d: .62, r: .32 }); }
      const Y = v ? -3.6 : -3.7; lab(_('5 carbones', '5 carbons'), 0, Y, a * q1 * seg(t, T[2].cinq - .1, T[2].cinq + .3), '#ffcfc8', .56); lab(_('6 carbones', '6 carbons'), 0, Y, a * vu(t, T[2].six - .1, T[2].hexane - .2), '#cfe0ff', .56); lab(_('hexane', 'hexane'), v ? -2 : -2.2, Y, a * h, '#cfe0ff', .6); lab(_('+ un méthyle', '+ a methyl'), v ? 2.3 : 2.2, Y, a * r, '#ffd9b8', .6);
    },

    3(t) {
      const v = D.v, a = scene(t, SC[3].t0), M = NOM.hex, B = [6, 5, 1, 2, 3, 4], z = v ? 1.15 : 1.55, X = v ? 0 : 5.0, Y = v ? 3.4 : 1.0, f = seg(t, T[3].nom - .4, T[3].nom + .2);
      [[-1, B, T[3].gauche, T[3].trois, '3-', CF, _('à partir de l’éthyle', 'from this end')], [1, [...B].reverse(), T[3].droite, T[3].quatre, '4-', '#c2262e', '']].forEach(([s, ids, m, q, n, c], i) => {
        const x = v ? 0 : s * X, y = v ? (i ? -2.0 : Y) : Y, k = seg(t, m - .5, m), g = seg(t, m - .1, m + 1.1), w = seg(t, q - .3, q + .1), al = a * k * (i ? 1 - .55 * f : 1), P = Ch.topo(M, x, y, { z, al, w: .095, fond: [[[0], '#ffd9b8']] }); Org.numeros(M, P, ids, j => al * seg(g, j / 6, j / 6 + .15), { c: i ? '#7a7f95' : CR, d: .5, r: .28 }); if (w > 0) { const p = P[1]; D.ring(p[0], p[1] - .5, .42, al * w, c, .1); }
        lab(n + _('méthylhexane', 'methylhexane'), x, y - (v ? 2.5 : 3.05), al * w, i ? '#ffcfc8' : '#c4ecd3', .52); if (i && f > 0) D.croix(x + (v ? 3.9 : 3.1), y - (v ? 2.5 : 3.05), .32, a * f);
      });
      if (f > 0 && !v) D.ligne([[-2.5, -2.05], [-2.1, -2.45], [-1.4, -1.7]], CF, .16, a * f); if (f > 0 && v) D.ligne([[3.6, .95], [3.9, .65], [4.45, 1.3]], CF, .16, a * f);
    },

    4(t) {
      const v = D.v, a = scene(t, SC[4].t0), z = v ? 1.5 : 1.6, y = v ? 1.5 : .85, d = seg(t, T[4].di - .5, T[4].di), al_ = seg(t, T[4].alpha - .8, T[4].alpha), n = seg(t, T[4].nom - .3, T[4].nom + .2), M = NOM.dim, P = Ch.topo(M, 0, y, { z, al: a, w: .1, fond: [...(d > .02 ? [[[6], melange('#eaf0fb', '#ffd9b8', d)], [[7], melange('#eaf0fb', '#ffd9b8', d)]] : []), ...(al_ > .02 ? [[[8, 9], melange('#eaf0fb', '#ddd2fb', al_)]] : [])] }); Org.numeros(M, P, [0, 1, 2, 3, 4, 5], a, { c: CR, d: .56 });
      const Y = v ? -2.6 : -2.7, sz = v ? .74 : 1.05, vir = a * vu(t, T[4].virgule - .2, T[4].virgule + 1.4), b1 = dbt(4, 1), p1 = a * d * (1 - seg(t, b1 - .1, b1 + .3)); nom([['2,2', CN], ['-', INK], ['di', CB], [_('méthyl', 'methyl'), CB]], 0, Y, sz, p1); if (vir > 0) lab(_('virgule entre deux numéros', 'comma between two numbers'), 0, Y - 1.15, vir * (p1 > 0 ? 1 : 0), '#ffc9e0', .46);
      const k = seg(t, b1 + .1, b1 + .5) * (1 - n), sw = seg(t, T[4].alpha - .2, T[4].alpha + .7); if (k > 0) { const w = v ? 2.6 : 3.2, A = [L(w, -w, sw), Y + .9 * Math.sin(Math.PI * sw)], B = [L(-w, w, sw), Y - .9 * Math.sin(Math.PI * sw) * .6]; lab(_('3-éthyl', '3-ethyl'), ...A, a * k, '#ddd2fb', v ? .6 : .76); lab(_('2,2-diméthyl', '2,2-dimethyl'), ...B, a * k, '#ffd9b8', v ? .6 : .76); const c = seg(t, T[4].compte - .3, T[4].compte + .1); if (sw >= 1) { lab(_('é avant m', 'e before m'), 0, Y - 1.2, a * k * (1 - c), '#ffffff', .46); lab(_('« di » ne compte pas', '“di” does not count'), 0, Y - 1.2, a * k * c, '#ffc9e0', .46); } }
      nom([['3', CN], ['-', INK], [_('éthyl', 'ethyl'), VIOLET], ['-', INK], ['2,2', CN], ['-', INK], [_('diméthyl', 'dimethyl'), CB], ['hex', CR], ['ane', CF]], 0, Y, v ? .68 : 1.05, a * n);
    },

    5(t) {
      const v = D.v, s = SC[5].t0, b3 = dbt(5, 3), a = scene(t, s, b3), c = scene(t, b3), M = NOM.ene, z = v ? 1.95 : 2.3, y = v ? 1.4 : .9;
      if (a > 0) {
        const k = seg(t, T[5].ene - .4, T[5].ene + .1), q = seg(t, T[5].contient - .3, T[5].contient + .2), g = seg(t, T[5].petit - 1.2, T[5].petit + .1), av = seg(t, T[5].avant - .3, T[5].avant + .2), n = seg(t, T[5].nom - .4, T[5].nom + .1), P = Ch.topo(M, 0, y, { z, al: a, w: .1, fond: [...(q > .02 ? [[[0, 1, 2, 3, 4], melange('#eaf0fb', '#cfe0ff', q)]] : []), ...(k > .02 ? [[[1, 2], melange(q > .5 ? '#cfe0ff' : '#eaf0fb', '#c4ecd3', k)]] : []), ...(av > .02 ? [[[5], melange('#eaf0fb', '#ffd9b8', av)]] : [])] });
        Org.numeros(M, P, [0, 1, 2, 3, 4], i => a * seg(g, i / 5, i / 5 + .2), { c: CR, d: .62, r: .32 }); Org.numeros(M, P, [4, 3, 2, 1, 0], i => a * seg(g, i / 5, i / 5 + .2) * (1 - av) * .55, { c: '#8a8fa6', d: 1.32, r: .25 });
        const Y = v ? -3.1 : -2.7; lab(_('double en 2, et non en 3', 'double on 2, not on 3'), 0, Y - (v ? 0 : .45), a * vu(t, T[5].petit, T[5].avant - .1), '#c4ecd3', .5); lab(_('même si le méthyle reçoit 4', 'even if the methyl gets 4'), 0, Y, a * vu(t, T[5].avant, T[5].nom - .3), '#ffd9b8', .5); nom([['4-', CN], [_('méthyl', 'methyl'), CB], ['pent', CR], ['-2-', CN], [_('ène', 'ene'), CF]], 0, Y, v ? .9 : 1.15, a * n);
      }
      if (c > 0) { const N = NOM.yne, P = Ch.topo(N, 0, v ? 1.4 : .9, { z: v ? 1.9 : 2.2, al: c, w: .1, fond: [[[0, 1], '#ffcfc8']] }); Org.numeros(N, P, [0, 1, 2, 3, 4], c, { c: CR, d: .62, r: .32 }); nom([['pent', CR], ['-1-', CN], ['yne', '#c2262e']], 0, v ? -3.1 : -2.7, v ? .95 : 1.15, c * seg(t, T[5].yne - .4, T[5].yne + .1)); }
    },

    6(t) {
      const v = D.v, s = SC[6].t0, b1 = dbt(6, 1), a = scene(t, s, b1), c = scene(t, b1);
      if (a > 0) { const h = seg(t, T[6].numero - .9, T[6].numero - .2), z = v ? 1.75 : 1.6, y = v ? .9 : .35, tour = Math.PI / 3 * 2 * seg(t, T[6].numero - .3, T[6].numero + 1.2), M = NOM.cy, cx = M.f.slice(0, 6).reduce((q, p) => [q[0] + p[1] / 6, q[1] + p[2] / 6], [0, 0]); const N = { ...M, f: M.f.map(q => [q[0], q[1] - cx[0], q[2] - cx[1], q[3]]) }; Ch.topo(N, 0, y - .3, { z, al: a, w: .1, rot: -tour, fond: [[[0, 1, 2, 3, 4, 5], '#cfe0ff'], ...(h > .02 ? [[[6], melange('#eaf0fb', '#ffd9b8', h)]] : [])] }); nom([...(h > .5 ? [[_('méthyl', 'methyl'), CB]] : []), ['cyclohex', CR], ['ane', CF]], 0, v ? -3.7 : -3.3, v ? .8 : 1.0, a * seg(t, T[6].cyclo - .3, T[6].cyclo + .1)); }
      if (c > 0) {
        const M = NOM.cy2, z = v ? 1.35 : 1.6, n = seg(t, T[6].nom - .3, T[6].nom + .2), g = seg(t, T[6].sens - .6, T[6].sens + .7); [[[0, 1, 2, 3, 4, 5], '1, 3', CF, CR], [[0, 5, 4, 3, 2, 1], '1, 5', '#c2262e', '#8a8fa6']].forEach(([ids, w, k, cn], i) => { const x = v ? (i ? 2.75 : -2.75) : (i ? 5.4 : -5.4), y = v ? 1.8 : .95, al = c * (i ? 1 - .5 * n : 1), P = Ch.topo(M, x, y, { z: v ? 1.12 : 1.3, al, w: .09, fond: [[[6, 7], '#ffd9b8'], [[8], '#ffd9b8']] }); const q = ids.map(j => P[j]), o = [q.reduce((a, b) => a + b[0], 0) / 6, q.reduce((a, b) => a + b[1], 0) / 6]; ids.forEach((id, j) => Org.num(mix(P[id], o, v ? .42 : .36), j + 1, al * seg(g, j / 6, j / 6 + .16), cn, v ? .24 : .28)); lab(w, x, y - (v ? 2.75 : 3.05), al * seg(t, T[6].sens + .5, T[6].sens + .9), i ? '#ffcfc8' : '#c4ecd3', .56); if (i) D.croix(x + 1.3, y - (v ? 2.75 : 3.05), .28, c * n); });
        nom([['1-', CN], [_('éthyl', 'ethyl'), CB], ['-3-', CN], [_('méthyl', 'methyl'), CB], ['cyclohex', CR], ['ane', CF]], 0, v ? -3.7 : -3.6, v ? .64 : .95, c * n);
      }
    },

    7(t) {
      const v = D.v, a = scene(t, SC[7].t0), M = NOM.fin, z = v ? 1.8 : 1.6, y = v ? .1 : -.5, kp = seg(t, T[7].pent - .4, T[7].pent + .9), ke = op(t, T[7].ene), km = op(t, T[7].methyle), kt = op(t, T[7].ethyle), q = seg(t, T[7].quatre - .4, T[7].quatre + .2);
      nom([['3-', CN, kt], [_('éthyl', 'ethyl'), CB, kt], ['-2-', CN, km], [_('méthyl', 'methyl'), CB, km], ['pent', CR, kp], ['-1-', CN, ke], [_('ène', 'ene'), CF, ke]], 0, v ? 4.2 : 3.4, v ? .68 : 1.1, a);
      { const u = a * (1 - kp), X = v ? 4.6 : 7.2, k = seg(t, SC[7].t0 + 1.2, T[7].nom + 2.4), y0 = v ? 3.2 : 2.0; if (u > .01) { D.ligne([[X, y0], [-X, y0]], CN, .12, u, { k, fleche: 1 }); lab(_('de la fin vers le début', 'from the end to the start'), 0, y0 - .95, u * seg(k, .3, .6), '#ffc9e0', .54); } }
      const f = M.f, P = f.map(p => [z * p[1], y + z * p[2]]), sans = { f, b: M.b.filter(([i, j]) => (i < 5 && j < 5) || (km > .5 && (i === 5 || j === 5)) || (kt > .5 && (i > 5 || j > 5))).map(([i, j, k]) => [i, j, k === 2 && ke < .5 ? 1 : k]) };
      Ch.topo(sans, 0, y, { z, al: a * (kp > 0 ? 1 : 0), w: .1, k: km > 0 ? 1 : kp, fond: [...(ke > .02 ? [[[0, 1], melange('#eaf0fb', '#c4ecd3', ke * (1 - q))]] : []), ...(km > .02 ? [[[5], melange('#eaf0fb', '#ffd9b8', km * (1 - q * .0))]] : []), ...(kt > .02 ? [[[6, 7], melange('#eaf0fb', '#ffd9b8', kt)]] : [])] });
      Org.numeros(M, P, [0, 1, 2, 3, 4], i => a * seg(kp, i / 5, i / 5 + .2), { c: CR, d: .62, r: .32 }); if (q > 0) { const p = P[1]; D.ring(p[0], p[1], .32, a * q, CF, .1); lab(v ? _('carbone 2 : 2 + 1 + 1 = 4 liaisons', 'carbon 2: 2 + 1 + 1 = 4 bonds') : _('carbone 2 :|2 + 1 + 1 = 4 liaisons', 'carbon 2:|2 + 1 + 1 = 4 bonds'), v ? 0 : -7.2, v ? -4.4 : -1.6, a * q, '#c4ecd3', .5); }
    },

    bilan(t) {
      const v = D.v, a = scene(t, SC.bilan.t0), B = T.b, kc = op(t, B.chaine), kn = op(t, B.num), kb = op(t, B.br), kf = op(t, B.fin), d = seg(t, B.dessine - .3, B.dessine + .3), M = NOM.hep, z = v ? 1.35 : 1.75, y = v ? -1.9 : -1.5, P = Ch.topo(M, 0, y, { z, al: a, w: .1, fond: [...(kc > .02 ? [[[0, 1, 2, 3, 4, 5, 6], melange('#eaf0fb', '#cfe0ff', kc)]] : []), ...(kb > .02 ? [[[7, 8], melange('#eaf0fb', '#ffd9b8', kb)], [[9], melange('#eaf0fb', '#ffd9b8', kb)]] : [])] }); Org.numeros(M, P, [0, 1, 2, 3, 4, 5, 6], i => a * seg(t, B.num - .5 + i * .1, B.num - .3 + i * .1), { c: CR, d: .52 });
      nom([['4-', CN, kb], [_('éthyl', 'ethyl'), CB, kb], ['-2-', CN, kb], [_('méthyl', 'methyl'), CB, kb], ['hept', CR, kc], ['ane', CF, kf]], 0, v ? 4.2 : 2.9, v ? .76 : 1.1, a); if (d > 0) { const X = v ? 4.5 : 8.4; D.courbe([X, v ? 3.4 : 2.6], [X, v ? .4 : -1.2], -.35, seg(t, B.dessine - .3, B.dessine + .5), a, CN, .12, { fleche: 1 }); D.courbe([-X, v ? .4 : -1.2], [-X, v ? 3.4 : 2.6], -.35, seg(t, B.meme - .8, B.meme), a, CN, .12, { fleche: 1 }); }
    }
  };
}
const PLANCHES = {};
