/* two molecules of ethanoic acid held by two hydrogen bonds, the middle of the pair at (0, 0) */
const PAIRE = (() => { const M = MOL.ethanoique, w = -Math.atan2(.255, .966), c = Math.cos(w), s = Math.sin(w), A = M.a.map(([n, x, y, z]) => [n, (x - 2.335) * c - (y - .79) * s, (x - 2.335) * s + (y - .79) * c, z]); return { a: [...A, ...A.map(([n, x, y, z]) => [n, -x, -y, -z])], b: [...M.b, ...M.b.map(([i, j, k]) => [i + 8, j + 8, k])], g: [1, 2, 3, 7, 9, 10, 11, 15] }; })();
const paire = (x, y, o = {}) => { const e = o.ecart || 0, P = Ch.mol3({ ...PAIRE, a: PAIRE.a.map(([n, X, Y, Z], i) => [n, X + (i < 8 ? -e : e), Y, Z]) }, x, y, { z: 1, ...o, marque: o.marque === 0 ? undefined : [PAIRE.g, Org.lueur('oïque'), o.marque ?? .9] }), k = (o.k ?? 1) * (o.al ?? 1); Org.pont(P[7], P[10], k); Org.pont(P[15], P[2], k); return P; };
/* the butanoic acid that hides in ethyl butanoate, atom for atom */
const DANS_ESTER = (() => { const M = MOL.butanoate_ethyle, n = 6, f = M.f.slice(0, n).map((q, i) => { const simple = q[0] === 'O' && M.b.some(([a, b, k]) => (a === i || b === i) && (k || 1) === 1); return [q[0], q[1], q[2], simple ? 1 : q[3], 0]; }); return { f, b: M.b.filter(([i, j]) => i < n && j < n) }; })();

function creerFilm({ at, SC, _, LG }) {
  const m = (s, i, ...n) => Object.fromEntries(n.map(q => [q, at(s, i, q)])), T = {
    0: { ...m(0, 0, 'co', 'oh', 'carboxyle'), ...m(0, 1, 'vinaigre', 'citron') }, 1: { ...m(1, 0, 'un', 'butanoique'), ...m(1, 1, 'devant'), ...m(1, 2, 'dioique') }, 2: { ...m(2, 0, 'lache'), ...m(2, 1, 'partage'), ...m(2, 2, 'faible') },
    3: { ...m(3, 0, 'deux'), ...m(3, 1, 'grosse'), ...m(3, 2, 't97', 't118') }, 4: { ...m(4, 0, 'dissolvent', 'beurre'), ...m(4, 1, 'longue'), ...m(4, 2, 'gras') }, 5: { ...m(5, 0, 'chaine', 'ester'), ...m(5, 1, 'oate'), ...m(5, 2, 'yle') },
    6: { ...m(6, 0, 'oh'), ...m(6, 1, 'ananas', 'banane', 'pomme'), ...m(6, 2, 'huiles') }, b: { ...m('bilan', 0, 'acide'), ...m('bilan', 1, 'ester'), ...m('bilan', 2, 'iso1', 'iso2') }
  };
  const { scene, lab, FAMILLE: F } = Org, rad = Math.PI / 180, dbt = (n, i = 0) => SC[n].beats[i].t0, op = (t, a) => seg(t, a - .3, a + .15), R_ = '#c2262e', B_ = '#1f55e0', V_ = '#0f7a45', LU = Org.lueur('oïque'), LE = Org.lueur('ester'), FA = F['oïque'][1], FE = F.ester[1], acide = _('acide', 'acid'), fin = () => _('acide carboxylique', 'carboxylic acid');
  /* words with one coloured part: 'acide butan*oïque' */
  const mots = (fr, en, x, y, s, al, c = R_) => { const q = (LG === 'en' ? en : fr).split('*'); D.mots([[q[0], INK], [q[1], c, 750], ...(q[2] ? [[q[2], INK]] : [])], x, y, s, al, { w: 700 }); };
  const centre = M => { const X = M.f.map(q => q[1]), Y = M.f.map(q => q[2]); return [(Math.max(...X) + Math.min(...X)) / 2, (Math.max(...Y) + Math.min(...Y)) / 2]; };
  const topo = (M, x, y, z, al, c, o = {}) => { if (al < .02) return []; const S = typeof M === 'string' ? MOL[M] : M, [mx, my] = centre(S); return Ch.topo(S, x - mx * z, y - my * z, { z, al, w: .1, fond: Org.groupes(S).filter(q => q.t === 'oïque' || q.t === 'ester').map(q => [q.a, c || F[q.t][1]]), ...o }); };

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, b1 = dbt(0, 1), a = scene(t, s, b1), c = scene(t, b1);
      if (a > 0) {
        const x = v ? 0 : -3.2, y = v ? 1.0 : 0, z = v ? 1.65 : 1.9, M = MOL.ethanoique, k1 = op(t, T[0].co), k2 = op(t, T[0].oh), k3 = op(t, T[0].carboxyle), w = .16 * Math.sin(t * .8);
        const P = Ch.mol3(M, x, y - .2, { z, al: i => a * ([1, 2, 3, 7].includes(i) ? 1 : .45), ry: w, marque: [[1, 2, 3, 7], LU, .95 * k3] });
        D.ring(P[2].x, P[2].y, P[2].r + .16, a * k1 * (1 - k3), R_, .13); D.ring(P[3].x, P[3].y, P[3].r + .16, a * k2 * (1 - k3), B_, .13); D.ring(P[7].x, P[7].y, P[7].r + .14, a * k2 * (1 - k3), B_, .11);
        lab('C=O', P[2].x + (v ? 1.6 : 1.9), P[2].y + .5, a * k1, '#ffd5cf', .6); lab('OH', P[7].x + (v ? .2 : .6), P[7].y - (v ? 1.6 : 1.5), a * k2, '#cbd8ff', .6);
        lab(_('groupement carboxyle', 'carboxyl group'), v ? 0 : 6.3, v ? -3.5 : .9, a * k3, FA, .56); D.big('–COOH', v ? 0 : 6.3, v ? -4.8 : -.6, 1.0, a * k3);
      }
      if (c > 0) [['vinaigre', 'ethanoique', _('acide éthanoïque', 'ethanoic acid'), T[0].vinaigre], ['citron', 'citrique', _('acide citrique', 'citric acid'), T[0].citron]].forEach(([o, M, nom, mk], i) => {
        const k = c * op(t, mk), x = v ? -3.7 : (i ? 1.7 : -8.2), y = v ? (i ? -2.0 : 3.5) : .6; Org.odeur(o, x, y, v ? 1.4 : 1.7, k); const X = v ? 1.7 : x + (i ? 5.4 : 4.3); topo(M, X, y + (v ? .1 : .3), v ? (i ? 1.0 : 1.15) : i ? 1.15 : 1.6, k); D.big(nom, X, y - (v ? (i ? 2.85 : 1.95) : 3.2), .52, k, { w: 700 });
      });
    },

    1(t) {
      const v = D.v, b1 = dbt(1, 1), b2 = dbt(1, 2);
      const une = (S, al, d, fr, en, mk, br) => { if (al < .01) return; const M = Org.plat(S), z = v ? 1.55 : 2.1, y = v ? 1.0 : .7, g = Org.groupes(M)[0], P = Ch.topo(M, 0, y, { z, al, w: .1, carbones: 1, fond: [[g.a, FA], ...(br ? [[[M.f.length - 1], melange('#eef3fb', '#c4ecd3', br)]] : [])] }); Org.numeros(M, P, Array.from({ length: S.n }, (_, i) => i), i => al * op(t, d + i * .22), { d: .28 * z + .06, r: .30, c: B_ }); mots(fr, en, 0, v ? -3.4 : -3.1, v ? .76 : 1.0, al * op(t, mk)); };
      une({ n: 4, G: 'oïque' }, scene(t, SC[1].t0, b1), T[1].un, 'acide butan*oïque', 'butan*oic acid', T[1].butanoique); une({ n: 4, G: 'oïque', ram: [[3, 'méthyl']] }, scene(t, b1, b2), b1 + .2, 'acide 3-méthylbutan*oïque', '3-methylbutan*oic acid', T[1].devant, op(t, T[1].devant - .3));
      const e = scene(t, b2); if (e > 0) { topo('oxalique', v ? 0 : -3.2, v ? 2.7 : .7, v ? 1.7 : 1.8, e); mots('acide éthane*dioïque', 'ethane*dioic acid', v ? 0 : -3.2, v ? -.8 : -3.1, v ? .78 : .86, e * op(t, T[1].dioique)); Org.odeur('rhubarbe', v ? 0 : 5.4, v ? -3.4 : .3, v ? 1.5 : 2.5, e * op(t, T[1].dioique + .6)); }
    },

    2(t) {
      const v = D.v, s = SC[2].t0, b1 = dbt(2, 1), b2 = dbt(2, 2), a = scene(t, s, b1), c = scene(t, b1, b2), e = scene(t, b2);
      if (a > 0) {
        const k = ez(seg(t, T[2].lache - .2, T[2].lache + 1.1)), z = v ? 1.02 : 1.12;
        /* the H travels from the oxygen to the water */
        const duo = (M, o, h, x, y, k, part) => { const A = Ch.mol3(M, x, y, { z, al: i => a * (i === h ? 0 : 1) }), O = A[o], W = [O.x + 2.75 * z + .5 * k, O.y + .12 * Math.sin(t * 1.4)], E = Org.eau(1.0, -1.0), Q = Ch.mol3(E, ...W, { z, al: a }), p0 = [O.x + .97 * z, O.y], p1 = [W[0] - .97 * z, W[1]], p = mix(p0, p1, k), g = { x: p[0], y: p[1], r: Q[1].r }; if (k < .5) Ch.liaison([O.x + O.r * .8, O.y], [p[0] - g.r * .8, p[1]], 1, a * (1 - 2 * k), .17 * z); else Ch.liaison([p[0] + g.r * .8, p[1]], [Q[0].x - Q[0].r * .8, Q[0].y], 1, a * (2 * k - 1), .17 * z); if (k < .3) Org.pont(g, Q[0], a * (1 - k * 3)); D.ball('H', p[0], p[1], g.r, a, 'H', { ts: 1.12 }); if (part) { Ch.charge(-1, O.x + .55 * z, O.y - .62 * z, a * seg(k, .6, 1), .26); Ch.charge(1, Q[0].x + 1.05 * z, Q[0].y, a * seg(k, .6, 1), .26); } return [O, Q[0]]; };
        const ac = Org.ancre('ethanoique', 3, 1, Math.PI * .69, { vise: [7, 0] }), al = Org.ancre('ethanol', MOL.ethanol.f.findIndex(q => q[0] === 'O'), 1, Math.PI * .69, { flip: 1, vise: [Org.hde('ethanol', MOL.ethanol.f.findIndex(q => q[0] === 'O'))[0], 0] }), ox = MOL.ethanol.f.findIndex(q => q[0] === 'O'), hx = Org.hde('ethanol', ox)[0];
        const y1 = v ? 2.2 : -.2, y2 = v ? -2.9 : -.2, x1 = v ? -1.2 : -6.6, x2 = v ? -1.2 : 4.2; duo(ac, 3, 7, x1, y1, k, 1); duo(al, ox, hx, x2, y2, 0, 0);
        lab(_('acide éthanoïque', 'ethanoic acid'), v ? 2.4 : x1 + .8, v ? 4.6 : 3.4, a, FA, .5); lab(_('éthanol', 'ethanol'), v ? 2.4 : x2 + .8, v ? -.7 : 3.4, a, F.ol[1], .5); lab(_('H⁺ parti dans l’eau', 'H⁺ gone into the water'), v ? 0 : x1 + .8, v ? .35 : -3.2, a * op(t, T[2].lache + 1), '#cfe6ff', .46); lab(_('presque jamais', 'hardly ever'), v ? 0 : x2 + .8, v ? -4.9 : -3.2, a * op(t, b1 - 1.6), '#ffffff', .46);
      }
      if (c > 0) {
        const z = v ? 1.5 : 1.75, k = op(t, T[2].partage), x = v ? 0 : -4.6, y = v ? 2.2 : .3, P = Ch.mol3('ethanoate', x, y, { z, al: c }), u = .5 + .5 * Math.sin(t * 2.4); const [A, B] = [P[2], P[3]], C = P[1];
        for (let i = 0; i < 9; i++) { const q = i / 8, X = q < .5 ? L(A.x, C.x, q * 2) : L(C.x, B.x, q * 2 - 1), Y = q < .5 ? L(A.y, C.y, q * 2) : L(C.y, B.y, q * 2 - 1); D.pic('halo', X, Y, 2.5 * z, c * k * .22); } for (const [Q, w, sy] of [[A, L(1, 1 - u, k), 1], [B, L(0, u, k), -1]]) Ch.charge(-1, Q.x + .95 * z * .8, Q.y + sy * .25 * z, c * (.25 + .75 * w) * (sy > 0 ? 1 : k), .32);
        D.arrow(C.x + 1.15 * z, A.y - .15 * z, C.x + 1.15 * z, B.y + .15 * z, c * k, B_, .10); D.arrow(C.x + 1.15 * z, B.y + .15 * z, C.x + 1.15 * z, A.y - .15 * z, c * k, B_, .10); lab(_('ion éthanoate : charge partagée', 'ethanoate ion: shared charge'), x, v ? -.75 : -3.0, c * k, FA, .46);
        const o = MOL.ethanol.f.findIndex(q => q[0] === 'O'), h = Org.hde('ethanol', o)[0], x2 = v ? 0 : 5.3, y2 = v ? -2.9 : .3, E = Ch.mol3('ethanol', x2, y2, { z: z * (v ? .72 : .85), al: i => c * (i === h ? 0 : 1) }); Ch.charge(-1, E[o].x + .75 * z, E[o].y + .2, c, .32); lab(_('sans C=O : charge coincée ici', 'without C=O: charge stuck here'), x2, v ? -5.0 : -3.0, c * op(t, T[2].partage + 1.4), F.ol[1], .46);
      }
      if (e > 0) {
        const k = op(t, T[2].faible), N = 20, Lg = 10, x0 = v ? -4.75 : -4.9, y0 = v ? 1.9 : 3.1, dx = v ? .5 : .68, dy = v ? .56 : .62, X = v ? 0 : 1.6; for (let i = 0; i < N * Lg; i++) { const [ex, ey] = Ch.errer(i, t, .05), un = i === 87; D.ball(un ? '#1f55e0' : '#e5695f', X + x0 + (i % N) * dx + ex, y0 - Math.floor(i / N) * dy + ey, un ? L(.19, .27, k) : .19, e * (un ? 1 : L(1, .45, k)), ''); if (un) D.ring(X + x0 + (i % N) * dx + ex, y0 - Math.floor(i / N) * dy + ey, .45, e * k, B_, .1); }
        Org.odeur('vinaigre', v ? 0 : -6.9, v ? 4.0 : .3, v ? 1.45 : 2.4, e); lab(_('environ 1 molécule sur 200 est ionisée', 'about 1 molecule in 200 is ionized'), v ? 0 : 3.1, v ? -4.5 : -3.45, e * k, '#cbd8ff', v ? .44 : .5);
      }
    },

    3(t) {
      const v = D.v, s = SC[3].t0, b2 = dbt(3, 2), a = scene(t, s, b2), e = scene(t, b2);
      if (a > 0) { const k = ez(seg(t, T[3].deux - 1.6, T[3].deux + .2)), g = op(t, T[3].grosse), z = v ? 1.12 : 1.75, y = v ? .9 : .45, w = .12 * Math.sin(t * .8), l = 9.5 * z / 2, h = 4.1 * z / 2; if (g > 0) { const C = Array.from({ length: 72 }, (_, i) => { const w = i * 5 * rad, c = Math.cos(w), q = Math.sin(w); return [l * Math.sign(c) * Math.abs(c) ** .62, y + h * Math.sign(q) * Math.abs(q) ** .62]; }); D.ligne(C, '#e08a80', .08, a * g, { ferme: 1, plein: 'rgba(255,214,208,.65)' }); } paire(0, y, { z, al: a, ecart: 1.2 * (1 - k) + .03 * Math.sin(t * 2.2), rz: w * .3, ry: w, k: seg(k, .75, 1) }); lab(_('un dimère : 2 × 60 = 120 g/mol', 'a dimer: 2 × 60 = 120 g/mol'), 0, v ? -3.6 : -3.72, a * g, '#ffffff', v ? .46 : .5); }
      if (e > 0) { const N = [['propan-1-ol', 97, '#e0574a', T[3].t97], [_('acide éthanoïque', 'ethanoic acid'), 118, '#b0223a', T[3].t118]], X = Org.points(N.map(([n, T_, c, mk]) => ({ n, T: T_, c, k: seg(t, mk - .7, mk + .3), al: 1 })), v ? -5.0 : -1.2, v ? 4.6 : 9.2, v ? 1.5 : 1.6, { al: e, dy: v ? 5.0 : 3.6, s: v ? .56 : .62, min: 20, de: 20, ref: null, max: 125 }); const p = 'propan1ol'; Ch.mol3(p, v ? 0 : -6.3, v ? 4.2 : 1.8, { z: v ? .85 : 1.1, al: e, ry: .2 * Math.sin(t * .8), marque: [Org.grp(p, 'ol'), Org.lueur('ol'), .9] }); paire(v ? 0 : -6.3, v ? -1.15 : -1.9, { z: v ? .78 : .74, al: e }); }
    },

    4(t) {
      const v = D.v, s = SC[4].t0, b1 = dbt(4, 1), b2 = dbt(4, 2), a = scene(t, s, b1), c = scene(t, b1, b2), e = scene(t, b2);
      if (a > 0) { const k = op(t, T[4].dissolvent), kb = op(t, T[4].beurre - .3), x = v ? -3.1 : -6.6, y = v ? .3 : -3.2, h = v ? 4.6 : 6.2; Org.tube(x, y, h, { al: a, eau: 100, mis: 60, sol: 60 * ez(seg(t, T[4].dissolvent - .7, T[4].dissolvent + .7)), niveau: .75, larg: 1.6, c: '#f0a04a' }); topo('ethanoique', v ? 1.8 : -2.5, v ? 3.3 : 1.0, v ? 1.3 : 1.5, a * k); lab(_('une seule couche', 'one single layer'), v ? 1.8 : -2.5, v ? 1.2 : -1.2, a * k, '#cfe6ff', .46); const X = v ? -3.1 : 6.0, Y = v ? -2.9 : 1.4; Org.odeur('beurre', X, Y, v ? 1.35 : 1.7, a * kb); for (let i = 0; i < 3; i++) { const Q = Array.from({ length: 14 }, (_, j) => { const q = j / 13; return [X - .5 + i * .55 + .16 * Math.sin(q * 6.5 - t * 3 + i), Y + (v ? 1.0 : 1.2) + q * (v ? 1.0 : 1.2)]; }); D.ligne(Q, '#8aa04a', .08, a * kb * .7); } topo('butanoique', v ? 1.8 : 6.0, v ? -2.7 : -1.5, v ? 1.1 : 1.2, a * kb); D.big(_('acide butanoïque', 'butanoic acid'), v ? 1.8 : 6.0, v ? -4.6 : -3.3, .48, a * kb, { w: 700 }); }
      if (c > 0) { const k = seg(t, b1 + .2, T[4].longue + 1.4), M = Org.plat({ n: 18, G: 'oïque', p: 18 }), z = v ? .62 : .74, x = v ? 0 : 2.3, y = v ? 3.2 : .9; Ch.topo(M, x, y, { z, w: .13, al: c, k, fond: [[Org.groupes(M)[0].a, FA]] }); lab(_('18 carbones : l’eau ne peut pas la tenir', '18 carbons: water cannot hold it'), x, v ? 1.55 : -.9, c * op(t, T[4].longue + .6), F['ène'][1], v ? .42 : .48); Org.tube(v ? 0 : -7.6, v ? -4.9 : -3.2, v ? 4.9 : 6.2, { al: c, eau: 100, mis: 26, sol: 0, niveau: .75, larg: 1.6, c: '#fbf6e6' }); }
      if (e > 0) { const k = op(t, T[4].gras), N = [[12, _('acide laurique', 'lauric acid'), _('noix de coco', 'coconut'), '#ffffff'], [16, _('acide palmitique', 'palmitic acid'), _('beurre', 'butter'), '#ffe9a8'], [18, _('acide stéarique', 'stearic acid'), _('beurre de cacao', 'cocoa butter'), '#e6cdb0']]; N.forEach(([n, nom, d, bg], i) => { const q = e * seg(t, b2 + .1 + i * .7, b2 + .7 + i * .7), M = Org.plat({ n, G: 'oïque', p: n }), z = v ? .6 : .74, y = (v ? 3.6 : 2.6) - i * (v ? 3.3 : 2.5), x1 = v ? 4.85 : 5.0; Ch.topo(M, x1 - M.l * z / 2, y, { z, w: .13, al: q, fond: [[Org.groupes(M)[0].a, FA]] }); D.big(`${nom}, ${n} C`, v ? -5.2 : x1 - M.l * z, y - (v ? 1.25 : 1.15), v ? .44 : .48, q, { al: 'left', w: 700 }); lab(d, v ? 3.4 : 8.0, v ? y - 1.25 : y, q * k, bg, .44); }); }
    },

    5(t) {
      const v = D.v, s = SC[5].t0, M = MOL.butanoate_ethyle, [mx, my] = centre(M), z = v ? 1.65 : 2.4, a = scene(t, s), k = seg(t, T[5].chaine - .3, T[5].chaine + .7), kO = op(t, T[5].oate - .2), kY = op(t, T[5].yle - .2), x = -mx * z, y = (v ? 1.0 : .8) - my * z, g = Org.groupes(M).find(q => q.t === 'ester').a, b1 = dbt(5, 1);
      const P0 = M.f.map(q => [x + q[1] * z, y + q[2] * z]), o = M.f.findIndex((q, i) => q[0] === 'O' && M.b.filter(([p, r]) => p === i || r === i).length === 2), autre = [6, 7]; if (a < .01) return;
      const fond = op(t, T[5].ester) > .02 ? [[g, melange('#eef3fb', FE, op(t, T[5].ester))]] : []; if (kO > 0) { fond.length = 0; fond.push([[0, 1, 2, 3, ...g.filter(i => i !== o)], melange('#eef3fb', '#ffcfc8', kO)]); } if (kY > 0) fond.push([autre, melange('#eef3fb', '#c4ecd3', kY)]);
      if (k < 1) Ch.topo(DANS_ESTER, x, y, { z, w: .1, al: a * (1 - k), carbones: 1 }); if (k > 0) Ch.topo(M, x, y, { z, w: .1, al: a * k, carbones: 1, fond });
      const h = t < T[5].chaine ? op(t, s + 1.0) * (1 - seg(t, T[5].chaine - .4, T[5].chaine)) : 0; if (h > 0) { D.ring(P0[o][0] - .47 * z, P0[o][1], .32 * z, a * h, B_, .12); lab(_('ce H s’en va', 'this H leaves'), P0[o][0] - (v ? .2 : 3.6), P0[o][1] - (v ? 1.5 : 0), a * h, '#cbd8ff', .5); }
      const chaine = [0, 1, 2, 3].filter(i => M.f[i][0] === 'C').reverse(); Org.numeros(M, P0, chaine, i => a * op(t, T[5].oate + .2 + i * .2), { d: .28 * z + .06, r: .3, c: R_ }); Org.numeros(M, P0, autre, i => a * op(t, T[5].yle + .1 + i * .2), { d: .28 * z + .06, r: .3, c: V_ });
      lab(_('un ester', 'an ester'), 0, v ? -2.6 : -2.9, a * op(t, T[5].ester) * (1 - seg(t, b1 - .3, b1)), FE, .6);
      const Y = v ? -3.0 : -3.1, S = v ? .78 : 1.0; if (kO > 0) { const N = LG === 'en' ? [['ethyl ', V_, kY], ['butanoate', R_, kO]] : [['butanoate ', R_, kO], ['d’éthyle', V_, kY]], W = N.map(q => D.width(q[0], S * D.u, 750) / D.u); let X = -(W[0] + W[1]) / 2; N.forEach(([w, c, q], i) => { D.big(w, X, Y, S, a * q, { al: 'left', c, w: 750 }); X += W[i]; }); }
    },

    6(t) {
      const v = D.v, s = SC[6].t0, b1 = dbt(6, 1), b2 = dbt(6, 2), a = scene(t, s, b1), c = scene(t, b1, b2), e = scene(t, b2);
      if (a > 0) {
        const nx = v ? 1.0 : 3.4, ny = v ? .5 : .5, z = v ? 1.15 : 1.3, k = op(t, T[6].oh), x0 = v ? -2.9 : -6.6, y0 = v ? -3.9 : -3.0; Org.visage(nx, ny, z, a); Ch.verre('becher', x0, y0, v ? 2.4 : 2.7, { al: a, niveau: .45, couleur: '#f6e3a6' });
        for (let i = 0; i < 12; i++) { const q = mod((t - s) * .16 + i / 12, 1), X = L(x0 + .6 * (hasard(i) - .5), nx - .15, q ** 1.3), Y = L(y0 + 1.6, ny - .2, q) + (v ? 1.6 : 1.9) * Math.sin(q * Math.PI) + .3 * Math.sin(q * 9 + i * 2), al = a * bump(q, -.03, 1.0) * seg(t, s + .2, s + 1.4); Ch.mol3('methanoate_methyle', X, Y, { z: .3, ry: t + i, rz: t * .6 + i, al, lettres: false, ombre: false }); }
        const P = Ch.mol3('ethanoate_methyle', v ? -2.8 : -7.2, v ? 3.9 : 2.1, { z: v ? .8 : .95, al: a, ry: .2 * Math.sin(t), marque: [Org.grp('ethanoate_methyle', 'ester'), LE, .9] }); lab(_('pas de OH', 'no OH'), v ? 1.0 : -3.3, v ? 5.0 : 3.1, a * k, '#ffffff', .5);
      }
      if (c > 0) [['ananas', 'butanoate_ethyle', _('butanoate d’éthyle', 'ethyl butanoate'), T[6].ananas], ['banane', 'ethanoate_pentyle', _('éthanoate de pentyle', 'pentyl ethanoate'), T[6].banane], ['pomme', 'butanoate_methyle', _('butanoate de méthyle', 'methyl butanoate'), T[6].pomme]].forEach(([o, M, nom, mk], i) => { const k = c * op(t, mk), x = v ? -3.9 : (i - 1) * 6.9, y = v ? 3.8 - i * 3.75 : 1.9; Org.odeur(o, x, y, v ? 1.2 : 1.5, k); const X = v ? 1.4 : x, Y = v ? y + .35 : -1.2; topo(M, X, Y, v ? 1.0 : .95, k); D.big(nom, X, v ? y - 1.35 : -3.2, v ? .46 : .5, k, { w: 700 }); });
      if (e > 0) { const k = op(t, T[6].huiles), M = MOL.triglyceride, z = v ? .92 : 1.05, x = v ? 0 : 2.4, y = v ? 1.8 : .3; Org.odeur('huile', v ? -3.6 : -7.8, v ? -3.5 : .2, v ? 1.6 : 2.6, e * k); const P = topo('triglyceride', x, y, z, e * seg(t, b2 + .1, b2 + .8)), N = M.f.length, L_ = M.b.filter(([p, q]) => p < N && q < N), n = i => M.f[i][0], pris = Org.groupes(M).flatMap(q => q.a), cote = M.f.map((_, i) => i).filter(i => n(i) === 'C' && !pris.includes(i) && L_.some(([p, q]) => (p === i && n(q) === 'O') || (q === i && n(p) === 'O'))), gl = P.length ? cote.sort((p, q) => P[p][0] - P[q][0]) : [], kg = op(t, T[6].huiles + 3.6); gl.forEach(i => D.ball_(P[i], .16, V_, e * kg)); if (gl[1] != null) lab(_('glycérol', 'glycerol'), P[gl[1]][0] + (v ? 0 : 0), P[gl[1]][1] + (v ? 1.25 : 1.3), e * kg, '#c4ecd3', .46); lab(_('trois groupements ester', 'three ester groups'), v ? 1.7 : -2.6, v ? -3.4 : -3.0, e * op(t, T[6].huiles + 1), FE, v ? .44 : .5); D.big(_('chaînes raccourcies|sur ce dessin', 'chains shortened|in this drawing'), v ? 1.7 : 7.6, v ? -4.7 : -3.0, .4, e * op(t, T[6].huiles + 1), { c: '#5b6376', w: 600 }); }
    },

    bilan(t) {
      const v = D.v, a = scene(t, SC.bilan.t0), k1 = op(t, T.b.acide), k2 = op(t, T.b.ester), k3 = op(t, T.b.iso1), k4 = op(t, T.b.iso2);
      [['propanoique', 'oïque', _('acide propanoïque', 'propanoic acid'), k1, k3, fin(), '141 °C'], ['ethanoate_methyle', 'ester', _('éthanoate de méthyle', 'methyl ethanoate'), k2, k4, 'ester', '57 °C']].forEach(([n, f, nom, k, q, mot, T_], i) => { const x = v ? 0 : (i ? 5.2 : -5.2), y = v ? (i ? -1.55 : 3.75) : 1.1; Ch.mol3(n, x, y, { z: v ? .95 : 1.35, al: a * L(.2, 1, k), ry: .18 * Math.sin(t * .7 + i), marque: [Org.grp(n, f), Org.lueur(f), .95 * k] }); lab(mot, v ? -2.4 : x - 2.0, v ? y - 2.0 : -1.8, a * k, F[f][1], .48); lab(_('bout à ', 'boils at ') + T_, v ? 2.6 : x + 2.6, v ? y - 2.0 : -1.8, a * k, '#ffffff', .44); D.big(nom, x, v ? y - 2.85 : -2.8, .5, a * q, { w: 700 }); });
      lab(_('C₃H₆O₂ : des isomères', 'C₃H₆O₂: isomers'), 0, v ? -5.45 : -3.8, a * k4, '#ffe3a1', v ? .42 : .5);
    }
  };
}
const PLANCHES = {};
