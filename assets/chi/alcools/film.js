function creerFilm({ at, SC, _, LG }) {
  const m = (s, i, ...n) => Object.fromEntries(n.map(q => [q, at(s, i, q)])), T = {
    0: { ...m(0, 0, 'eau', 'alcool'), ...m(0, 1, 'hydroxyle'), ...m(0, 2, 'methanol', 'ethanol', 'propanol') }, 1: { ...m(1, 0, 'pres', 'pentanol'), ...m(1, 1, 'branche', 'methyl'), ...m(1, 2, 'diol', 'triol') }, 2: { ...m(2, 0, 'voisins'), ...m(2, 1, 'prim', 'sec', 'ter'), ...m(2, 2, 'reac') },
    3: { ...m(3, 0, 'moins', 'plus'), ...m(3, 1, 'pont'), ...m(3, 2, 'propane', 'ethanol') }, 4: { ...m(4, 0, 'eau', 'proportions'), ...m(4, 1, 'longue'), ...m(4, 2, 'flotte') }, 5: { ...m(5, 0, 'ether', 'pas'), ...m(5, 1, 't35', 't118'), ...m(5, 2, 'methoxy', 'ethane') },
    6: { ...m(6, 0, 'ethanol', 'essence'), ...m(6, 1, 'methanol', 'methanal', 'acide'), ...m(6, 2, 'antigel', 'glycerol') }, b: { ...m('bilan', 0, 'oh'), ...m('bilan', 1, 'chaine'), ...m('bilan', 2, 'ether') }
  };
  const { vu, scene, lab } = Org, dbt = (n, i = 0) => SC[n].beats[i].t0, op = (t, a) => seg(t, a - .3, a + .15), R_ = '#c2262e', B_ = '#1f55e0', LU = Org.lueur('ol'), rad = Math.PI / 180;
  const nom = (fr, en, x, y, s, al) => { const q = (LG === 'en' ? en : fr).split('*'); D.mots([[q[0], INK], [q[1], R_, 750], [q[2] || '', INK]], x, y, s, al, { w: 700 }); };
  const TB = (() => { const M = MOL.tbutanol, o = M.a.findIndex(q => q[0] === 'O'), c = M.b.flatMap(([p, r]) => p === o ? [r] : r === o ? [p] : []).find(j => M.a[j][0] === 'C'), d = [1, 3].map(e => M.a[o][e] - M.a[c][e]); return { ...M, a: Org.ancre(Ch.pose(M, { ry: Math.atan2(d[1], d[0]) }), c, o, Math.PI / 2).a.map(([n, x, y, z]) => [n, x, y - .1, z]) }; })();
  const E = (a, b, flip) => Org.ancre('ethanol', 2, 1, a * rad, { flip, vise: [8, b * rad] });
  /* a column of ethanol molecules held by hydrogen bonds: n molecules, z = scale, k(i) = opacity of the bond after molecule i */
  const colonne = (t, x, y, z, n, al, k = () => 1, o = {}) => { const d = 2.55 * z, e = .52 * z, P = []; for (let i = 0; i < n; i++) { const s = i % 2 ? -1 : 1, w = .05 * Math.sin(t * 1.3 + i * 1.9); P.push(Ch.mol3(E(s > 0 ? -5 : 185, s > 0 ? -113 : -67, s > 0), x + s * e + .06 * Math.sin(t * 1.1 + i * 2), y + ((n - 1) / 2 - i) * d + .05 * Math.cos(t + i), { z, rz: w, al: typeof al === 'function' ? al(i) : al, marque: [[2, 8], LU, o.lueur ?? .6] })); } for (let i = 0; i < n - 1; i++) Org.pont(P[i][8], P[i + 1][2], (typeof al === 'function' ? al(i + 1) : al) * k(i)); return P; };

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, b2 = dbt(0, 2), a = scene(t, s, b2), c = scene(t, b2);
      if (a > 0) {
        const z = v ? 1.75 : 2.1, x = v ? 1.5 : 2.2, y = v ? 1.2 : -.3, k = seg(t, T[0].alcool - 1.0, T[0].alcool - .1), h = op(t, T[0].hydroxyle), q = Org.eau(205 * rad, -42 * rad), M = Org.ancre('ethanol', 2, 1, 205 * rad, { vise: [8, -42 * rad] });
        if (h > 0) for (const p of [[0, 0, .75], [.97 * Math.cos(-42 * rad), .97 * Math.sin(-42 * rad), .56]]) D.ball_([x + p[0] * z, y + p[1] * z], (p[2]) * z, LU, a * h * .95);
        Ch.mol3(q, x, y, { z, al: i => a * (i === 1 ? 1 - k : 1) }); if (k > .01) Ch.mol3(M, x, y, { z, al: i => a * (i === 2 || i === 8 ? k : k), ombre: false });
        lab(_('eau', 'water'), v ? 0 : 7.4, v ? -3.6 : .4, a * op(t, T[0].eau) * (1 - k), '#cfe6ff', .66); lab(_('alcool', 'alcohol'), v ? -2.2 : 7.4, v ? -3.6 : .4, a * op(t, T[0].alcool), '#ffc9c2', .66); lab(_('hydroxyle', 'hydroxyl'), v ? 2.4 : 7.4, v ? -3.6 : -1.1, a * h, '#ffe6b8', v ? .56 : .5);
      }
      if (c > 0) [['methanol', 'méthan*ol', 'methan*ol', T[0].methanol, 'CH₃OH'], ['ethanol', 'éthan*ol', 'ethan*ol', T[0].ethanol, 'CH₃CH₂OH'], ['propan1ol', 'propan-1-*ol', 'propan-1-*ol', T[0].propanol, 'CH₃CH₂CH₂OH']].forEach(([n, fr, en, mk, f], i) => { const k = c * op(t, mk), x = v ? -1.9 : (i - 1) * 7, y = v ? 3.7 - i * 3.7 : 1.0; Ch.mol3(n, x, y, { z: v ? .95 : 1.25, al: k, ry: .2 * Math.sin(t * .7 + i), marque: [Org.grp(n, 'ol'), LU, .9] }); nom(fr, en, v ? 3.1 : x, v ? y + .45 : -2.0, v ? .66 : .8, k); D.big(f, v ? 3.1 : x, v ? y - .55 : -3.05, v ? .42 : .5, k, { c: '#5b6376', w: 600 }); });
    },

    1(t) {
      const v = D.v, s = SC[1].t0, b1 = dbt(1, 1), b2 = dbt(1, 2), a = scene(t, s, b1), c = scene(t, b1, b2), e = scene(t, b2);
      const une = (S, al, d, fr, en, mk, br) => { if (al < .02) return; const M = Org.plat(S), z = v ? 1.85 : 2.3, y = v ? 1.2 : .8, g = Org.groupes(M).filter(q => q.t === 'ol'), P = Ch.topo(M, 0, y, { z, al, w: .1, carbones: 1, fond: [[g[0].a, '#ffc9c2'], ...(br ? [[[M.f.length - 1], melange('#eef3fb', '#c4ecd3', br)]] : [])] }); const o = g[0].a[0], n = S.n; Org.numeros(M, P, Array.from({ length: n }, (_, i) => i), i => al * op(t, d + i * .22), { d: .28 * z + .06, r: .30, c: B_ }); nom(fr, en, 0, v ? -3.4 : -3.1, v ? .85 : 1.0, al * op(t, mk)); };
      une({ n: 5, G: 'ol', p: 2 }, a, T[1].pres, 'pentan-*2-ol', 'pentan-*2-ol', T[1].pentanol, 0); une({ n: 4, G: 'ol', p: 1, ram: [[3, 'méthyl']] }, c, b1 + .3, '3-méthylbutan-*1-ol', '3-methylbutan-*1-ol', T[1].methyl, op(t, T[1].branche));
      if (e > 0) [['glycol', 'éthane-1,2-*diol', 'ethane-1,2-*diol', T[1].diol, _('l’antigel', 'antifreeze')], ['glycerol', 'propane-1,2,3-*triol', 'propane-1,2,3-*triol', T[1].triol, _('le glycérol', 'glycerol')]].forEach(([n, fr, en, mk, sous], i) => { const k = e * op(t, mk), x = v ? 0 : (i - .5) * 10, y = v ? 3.3 - i * 5.6 : 1.1, g = Org.groupes(n).filter(q => q.t === 'ol'); Ch.topo(n, x, y, { z: v ? 1.45 : 1.8, al: k, w: .1, fond: g.map(q => [q.a, '#ffc9c2']) }); nom(fr, en, x, y - (v ? 2.0 : 3.3), .7, k); D.big(sous, x, y - (v ? 2.85 : 4.25), .46, k, { c: '#5b6376', w: 600 }); });
    },

    2(t) {
      const v = D.v, a = scene(t, SC[2].t0);
      [['butan1ol', T[2].prim, _('primaire', 'primary'), 'butan-1-ol'], ['butan2ol', T[2].sec, _('secondaire', 'secondary'), 'butan-2-ol'], ['tbutanol', T[2].ter, _('tertiaire', 'tertiary'), _('2-méthylpropan-2-ol', '2-methylpropan-2-ol')]].forEach(([n, mk, mot, q], i) => {
        const M = i === 2 ? TB : MOL[n], O = M.f.findIndex(w => w[0] === 'O'), V = j => M.b.flatMap(([p, r]) => p === j ? [r] : r === j ? [p] : []), c = V(O).find(j => M.a[j][0] === 'C'), W = V(c).filter(j => M.a[j][0] === 'C'), x = v ? -2.5 : (i - 1) * 7.1, y = v ? 3.9 - i * 3.75 : 1.0, k = op(t, mk), kv = Math.max(k, op(t, T[2].voisins)), z = (v ? .84 : .98) * (1 + .04 * bump(t, T[2].reac - .4, T[2].reac + 1.4)), ry = (i === 2 ? Math.atan2(-M.a[W[0]][1], M.a[W[0]][3]) : 0) + .15 * Math.sin(t * .6 + i);
        const P = Ch.mol3(M, x, y, { z, ry, rx: i === 2 ? .42 : 0, al: a, marque: [[c, O, ...Org.hde(M, O)], LU, .85] }); W.forEach((j, w) => { D.ring(P[j].x, P[j].y, P[j].r + .1, a * kv, B_, .13); Org.num([P[j].x + P[j].r * .75, P[j].y + P[j].r * .75], w + 1, a * k, B_, .26); });
        lab(mot, v ? 3.1 : x, v ? y + .5 : -2.1, a * k, '#d6e2ff', .58); D.big(q, v ? 3.1 : x, v ? y - .6 : -3.2, v ? .42 : .52, a * k, { w: 650 });
      });
    },

    3(t) {
      const v = D.v, s = SC[3].t0, b1 = dbt(3, 1), b2 = dbt(3, 2), a = scene(t, s, b1), c = scene(t, b1, b2), e = scene(t, b2);
      if (a > 0) { const z = v ? 1.7 : 2.0, x = v ? 1.2 : 1.6, y = v ? .7 : .0, P = Ch.mol3(E(200, -45), x, y, { z, al: a, rz: .03 * Math.sin(t) }), k1 = op(t, T[3].moins), k2 = op(t, T[3].plus); D.pic('halo', P[2].x, P[2].y, 4.6, 0); Ch.delta(-1, P[2].x + .25 * z, P[2].y + .78 * z, a * k1, .9); Ch.delta(1, P[8].x + .62 * z, P[8].y - .30 * z, a * k2, .9); if (k1 > .02) { const q = mix([P[8].x, P[8].y], [P[2].x, P[2].y], .5), w = mix([P[1].x, P[1].y], [P[2].x, P[2].y], .5); D.electron(...mix([P[8].x, P[8].y], [P[2].x, P[2].y], .34 + .3 * k1), a * k1 * .0); } lab(_('l’oxygène attire les électrons', 'oxygen attracts electrons'), 0, v ? -4.0 : -3.4, a * k1, '#ffe6b8', .5); }
      if (c > 0) { const k = op(t, T[3].pont); const P = colonne(t, v ? 0 : -1.4, v ? .1 : -.4, v ? 1.22 : .92, 3, i => c * (i === 1 ? 1 : i ? seg(t, T[3].pont - 1.6, T[3].pont - .9) : seg(t, b1, b1 + .5)), i => k); lab(_('liaison hydrogène', 'hydrogen bond'), v ? -2.6 : 6.4, v ? 4.9 : .6, c * k, '#cbd8ff', .56); if (!v) D.ligne([[3.9, .7], [(P[0][8].x + P[1][2].x) / 2 + .35, (P[0][8].y + P[1][2].y) / 2 + .05]], B_, .05, c * k); }
      if (e > 0) { colonne(t, v ? 0 : -5.8, v ? 2.3 : -.4, v ? .68 : .92, 3, e); const S = [{ n: 'propane', T: -42, c: '#7b8499', k: seg(t, T[3].propane - .7, T[3].propane + .5), al: op(t, dbt(3, 2) + .4) }, { n: _('éthanol', 'ethanol'), T: 78, c: '#e0574a', k: seg(t, T[3].ethanol - .7, T[3].ethanol + .5), al: op(t, dbt(3, 2) + .4) }]; Org.points(S, v ? -4.6 : .8, v ? 4.6 : 9.4, v ? -1.7 : 1.2, { al: e, dy: v ? 1.75 : 2.4, s: v ? .5 : .56, min: -60, max: 110 }); }
    },

    4(t) {
      const v = D.v, s = SC[4].t0, b1 = dbt(4, 1), a = scene(t, s, b1), c = scene(t, b1);
      if (a > 0) {
        const z = v ? 1.05 : 1.2, x = v ? -.1 : -4.6, y = v ? 2.5 : .2, k = op(t, T[4].eau), w = .04 * Math.sin(t * 1.2), P = Ch.mol3(E(180, -70), x, y, { z, al: a, rz: w, marque: [[2, 8], LU, .7] }), d = 2.55 * z, W = (g, p, q) => Ch.mol3(Org.eau(p * rad, q * rad), x + d * Math.cos(g * rad) + .05 * Math.sin(t + g), y + d * Math.sin(g * rad) + .05 * Math.cos(t * 1.1 + g), { z, al: a * k });
        const w1 = W(-70, -20, -125), w2 = W(15, 195, 90), w3 = W(85, 265, 10); Org.pont(P[8], w1[0], a * k); Org.pont(w2[1], P[2], a * k); Org.pont(w3[1], P[2], a * k); lab(_('éthanol', 'ethanol'), x - (v ? 3.0 : 3.0), y - (v ? 1.5 : 1.9), a, '#ffc9c2', .46); lab(_('eau', 'water'), x + (v ? 4.4 : 4.7), y + 1.4, a * k, '#cfe6ff', .46);
        const q = op(t, T[4].proportions), n = 3, X = v ? 0 : 5.6; [[20, _('un peu', 'a little')], [100, _('moitié', 'half')], [260, _('beaucoup', 'a lot')]].forEach(([g, mot], i) => { const h = v ? 3.3 : 5.0, xx = X + (i - 1) * (v ? 3.2 : 2.75); Org.tube(xx, v ? -5.0 : -3.1, h, { al: a * op(t, T[4].proportions - .9 + i * .35), eau: 100, mis: g, max: 260, niveau: .84, larg: v ? 1.5 : 1.35 }); D.big(mot, xx, v ? -5.45 : -3.65, .42, a * op(t, T[4].proportions - .9 + i * .35), { w: 600, c: '#5b6376' }); });
      }
      if (c > 0) [[2, _('éthanol', 'ethanol'), 1e9], [4, 'butan-1-ol', 7], [6, 'hexan-1-ol', .6], [8, 'octan-1-ol', .05]].forEach(([n, q, sol], i) => {
        const x = v ? (i % 2 ? 2.8 : -2.8) : (i - 1.5) * 5.1, y0 = v ? (i < 2 ? .9 : -4.75) : -3.1, h = v ? 3.0 : 4.4, k = c * op(t, i === 3 ? T[4].flotte - .5 : T[4].longue - 1.0 + i * .55), g = i === 3 ? bump(t, T[4].flotte - .3, T[4].flotte + 1.6) : 0;
        Org.tube(x, y0, h, { al: k, eau: 100, mis: 26, sol, niveau: .74, larg: v ? 1.8 : 1.5 }); const Y = v ? y0 + 3.6 : 2.45, xz = x - .15, p = v ? .34 : .36; const Z = Org.zig(n, xz, Y, { p, al: k, c: '#3a3f52' }); if (k > .02) { const e = Z[n - 1]; D.bond([e[0] + .05, e[1]], [e[0] + p * 1.2, e[1] + (n % 2 ? -1 : 1) * .0 + .08], 1, k, .12); D.ball('O', e[0] + p * 1.35, e[1] + .08, .24, k, ''); D.ball('H', e[0] + p * 1.35 + .26, e[1] - .10, .15, k, ''); } D.big(q, v ? x : x, v ? y0 - .38 : -3.75, v ? .42 : .52, k, { w: 650 }); if (g > .02) D.arrow(x + 1.75, y0 + h * .82, x + .75, y0 + h * .70, k * g, R_, .09);
      });
    },

    5(t) {
      const v = D.v, s = SC[5].t0, b1 = dbt(5, 1), b2 = dbt(5, 2), a = scene(t, s, b1), c = scene(t, b1, b2), e = scene(t, b2);
      if (a > 0) { const z = v ? 1.15 : 1.35, x = v ? 0 : -2.6, k = op(t, T[5].pas), y1 = v ? 3.0 : 2.0, y2 = v ? -1.0 : -2.0, g = Org.grp('ethoxyethane', 'éther'), q = { z, al: a, marque: [g, Org.lueur('éther'), .95 * op(t, T[5].ether)] }; Ch.mol3('ethoxyethane', x, y1, { ...q, ry: .2 * Math.sin(t * .7) }); Ch.mol3('ethoxyethane', x + .4, y2, { ...q, al: a * op(t, T[5].pas - 1.2), ry: .2 * Math.sin(t * .7 + 2) }); D.croix(x + .2, (y1 + y2) / 2, .34, a * k, R_); lab(_('éther', 'ether'), v ? 0 : 7.0, v ? 5.1 : 1.6, a * op(t, T[5].ether), '#ffdcb8', .62); lab(_('pas de H|sur l’oxygène', 'no H on|the oxygen'), v ? 0 : 7.0, v ? -4.4 : -1.0, a * k, '#ffffff', .5); }
      if (c > 0) {
        const L_ = [['ethoxyethane', _('éthoxyéthane', 'ethoxyethane'), 35, '#d9822b', T[5].t35], ['butan1ol', 'butan-1-ol', 118, '#e0574a', T[5].t118]]; L_.forEach(([n, q, , , mk], i) => { const x = v ? (i ? 2.75 : -2.75) : -6.4, y = v ? 3.2 : (i ? -1.9 : 2.0); Ch.mol3(n, x, y, { z: v ? .74 : 1.05, al: c, ry: .2 * Math.sin(t * .7 + i), marque: [Org.grp(n, i ? 'ol' : 'éther'), Org.lueur(i ? 'ol' : 'éther'), .9] }); });
        Org.points(L_.map(([n, q, T_, col, mk]) => ({ n: q, T: T_, c: col, k: seg(t, mk - .7, mk + .5) })), v ? -4.6 : -.4, v ? 4.6 : 9.4, v ? -.7 : 1.2, { al: c, dy: v ? 2.0 : 2.5, s: v ? .48 : .54, min: -60, max: 140 });
      }
      if (e > 0) { const M = MOL.methoxyethane, O = M.f.findIndex(q => q[0] === 'O'), V = M.b.flatMap(([p, q]) => p < 4 && q < 4 ? p === O ? [q] : q === O ? [p] : [] : []), me = V.find(i => M.f[i][3] === 3), et = [0, 1, 2, 3].filter(i => i !== O && i !== me), k1 = op(t, T[5].methoxy), k2 = op(t, T[5].ethane); Ch.topo(M, 0, v ? 1.4 : 1.2, { z: v ? 2.1 : 2.6, al: e, w: .11, fond: [[[me, O], melange('#eef3fb', '#ffdcb8', k1)], [et, melange('#eef3fb', '#cbd8ff', k2)]] }); D.mots([[_('méthoxy', 'methoxy'), '#b4540a', 750], [_('éthane', 'ethane'), B_, 750]], 0, v ? -2.4 : -2.9, v ? .95 : 1.1, e * Math.max(k1, .0)); }
    },

    6(t) {
      const v = D.v, s = SC[6].t0, b1 = dbt(6, 1), b2 = dbt(6, 2), a = scene(t, s, b1), c = scene(t, b1, b2), e = scene(t, b2);
      if (a > 0) { Ch.mol3('ethanol', v ? 0 : -4.6, v ? 2.9 : .4, { z: v ? 1.35 : 1.7, al: a, ry: .25 * Math.sin(t * .7), marque: [Org.grp('ethanol', 'ol'), LU, .9] }); D.big(_('éthanol', 'ethanol'), v ? 0 : -4.6, v ? .6 : -2.6, .8, a * op(t, T[6].ethanol)); [[T[6].ethanol + .5, _('gel pour|les mains', 'hand gel'), '#dfeefc'], [T[6].essence, _('essence', 'gasoline'), '#f2c14e']].forEach(([mk, q, col], i) => { const x = v ? (i ? 2.6 : -2.6) : 3.2 + i * 4.6, k = a * op(t, mk); Ch.verre('flacon', x, v ? -4.3 : -1.7, v ? 3.4 : 4.4, { al: k, niveau: .55, couleur: col, bouchon: 1, bulles: i ? null : t * .15, nb: 10, tb: .8 }); D.big(q, x, v ? -5.1 : -2.7, .46, k, { w: 650 }); }); }
      if (c > 0) { const N = [['methanol', _('méthanol', 'methanol'), T[6].methanol, 'ol'], ['methanal', _('méthanal', 'methanal'), T[6].methanal, 'al'], ['methanoique', _('acide méthanoïque', 'methanoic acid'), T[6].acide, 'oïque']]; N.forEach(([n, q, mk, f], i) => { const k = c * op(t, mk), x = v ? -1.6 : (i - 1) * 7.2, y = v ? 3.8 - i * 3.75 : .7; Ch.mol3(n, x, y, { z: v ? 1.1 : 1.35, al: k, ry: .25 * Math.sin(t * .7 + i), marque: [Org.grp(n, f), Org.lueur(f), .9] }); D.big(v ? q.replace(' ', '|') : q, v ? 3.0 : x, v ? y : -1.8, v ? .54 : .62, k, { w: 650 }); if (i) v ? D.arrow(x - 2.6, y + 2.5, x - 2.6, y + 1.2, k, INK, .1) : D.arrow(x - 4.3, .7, x - 2.7, .7, k, INK, .1); }); lab(_('dans le foie', 'in the liver'), v ? 3.0 : -3.7, v ? 1.95 : 3.3, c * op(t, T[6].methanal), '#f3cfc4', .44); lab(_('toxique', 'toxic'), v ? 3.0 : 6.9, v ? -5.1 : -2.8, c * op(t, T[6].acide), '#ffb3ad', .5); }
      if (e > 0) [['glycol', _('éthane-1,2-diol', 'ethane-1,2-diol'), T[6].antigel, _('antigel, toxique', 'antifreeze, toxic'), '#ffb3ad'], ['glycerol', _('glycérol', 'glycerol'), T[6].glycerol, _('aliments, savons', 'food, soaps'), '#c4ecd3']].forEach(([n, q, mk, u, bg], i) => { const x = v ? 0 : (i ? 5.0 : -5.0), y = v ? 3.4 - i * 5.9 : 1.0, k = e * op(t, mk); Ch.mol3(n, x, y + (v && i ? .2 : 0), { z: (v ? 1.05 : 1.35) * (i ? .82 : 1), al: k, ry: .3 * Math.sin(t * .7 + i), marque: [Org.grp(n, 'ol'), LU, .9] }); D.big(q, x, y - (v ? 1.95 : 3.0), .66, k); lab(u, x, y - (v ? 2.8 : 4.1), k, bg, .46); });
    },

    bilan(t) {
      const v = D.v, a = scene(t, SC.bilan.t0), k1 = op(t, T.b.oh), k2 = op(t, T.b.chaine), k3 = op(t, T.b.ether); let z = v ? .88 : 1.0;
      { const x = v ? -1.6 : -7.2, y = v ? 3.4 : 1.2, P = Ch.mol3(E(180, -40), x, y, { z: z *= v ? .9 : .9, al: a, marque: [[2, 8], LU, .95 * k1] }), W = Ch.mol3(Org.eau(-90 * rad, 15 * rad), x + 2.5 * z * Math.cos(-40 * rad), y + 2.5 * z * Math.sin(-40 * rad), { z, al: a * k1 }); Org.pont(P[8], W[0], a * k1); lab(_('OH : attire l’eau', 'OH: attracts water'), v ? 2.5 : x + .4, v ? 4.6 : -2.3, a * k1, '#ffc9c2', .46); }
      { const M = MOL.octan1ol, C_ = M.a.flatMap((q, i) => q[0] === 'C' ? [i, ...Org.hde(M, i)] : []); Ch.mol3(M, v ? 0 : .1, v ? -.1 : 1.0, { z: v ? .74 : .55, al: a * L(.25, 1, k2), marque: [C_, '#c3c9d8', .8 * k2], lettres: false }); lab(_('chaîne : n’attire pas l’eau', 'chain: does not attract water'), v ? 0 : .1, v ? -1.75 : -2.3, a * k2, '#e4e7ef', .46); }
      { const x = v ? 0 : 7.3; Ch.mol3('ethoxyethane', x, v ? -3.5 : 1.0, { z: v ? .74 : .82, al: a * L(.25, 1, k3), ry: .2 * Math.sin(t * .7), marque: [Org.grp('ethoxyethane', 'éther'), Org.lueur('éther'), .95 * k3] }); lab(_('éther : pas de OH', 'ether: no OH'), x, v ? -5.15 : -2.3, a * k3, '#ffdcb8', .46); }
    }
  };
}
const PLANCHES = {};
