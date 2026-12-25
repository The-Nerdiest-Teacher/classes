const ISO = {
  p5: Org.plat({ n: 5 }), m4: Org.plat({ n: 4, ram: [[2, 'méthyl']] }), d3: Org.plat({ n: 3, ram: [[2, 'méthyl'], [2, 'méthyl']] }), carte: [0, 2, 1, 3, 4, 5, 6, 7, 8]
};
function creerFilm({ at, SC, _, LG }) {
  const m = (s, i, ...n) => Object.fromEntries(n.map(q => [q, at(s, i, q)])), T = {
    0: { ...m(0, 0, 'ethanol'), ...m(0, 1, 'attache', 'gaz'), ...m(0, 2, 'isomeres') }, 1: { ...m(1, 0, 'pentane', 'dernier'), ...m(1, 1, 'methyl'), ...m(1, 2, 'encore', 'dimethyl'), ...m(1, 3, 'structure') }, 2: { ...m(2, 0, 'pentane', 't36'), ...m(2, 1, 'methyl', 't28'), ...m(2, 2, 'boule', 't10') },
    3: { ...m(3, 0, 'un', 'deux'), ...m(3, 1, 't97', 't82'), ...m(3, 2, 'ether'), ...m(3, 3, 't7') }, 4: { ...m(4, 0, 'cote'), ...m(4, 1, 'cis', 'trans'), ...m(4, 2, 'casser'), ...m(4, 3, 'pareils') }, 5: { ...m(5, 0, 'cis', 't4', 't1'), ...m(5, 1, 'plie', 'liquide'), ...m(5, 2, 'droite', 'solide'), ...m(5, 3, 'coeur') },
    6: { ...m(6, 0, 'trois'), ...m(6, 1, 'tourne', 'retourne'), ...m(6, 2, 'nomme', 'nom') }, b: { ...m('bilan', 0, 'ordre', 'structure'), ...m('bilan', 1, 'double', 'cis'), ...m('bilan', 2, 'miroir') }
  };
  const { vu, scene, lab } = Org, dbt = (n, i = 0) => SC[n].beats[i].t0, R = Org.ROUGE, B = Org.BLEU, V = Org.VERT, O = '#ffd9b8', op = (t, a) => seg(t, a - .3, a + .15);
  /* a flat shape on the way to another one: same atoms, the bond that goes away fades */
  const mue = (A, C, k, x, y, z, al) => { const P = A.f.map((q, i) => [x + z * L(q[1], C.f[i][1], k), y + z * L(q[2], C.f[i][2], k) + z * .6 * Math.sin(Math.PI * k) * (A.b.some(([a, b]) => (a === i || b === i) && !C.b.some(([c, d]) => (c === a && d === b) || (c === b && d === a)) && i > 2) ? 1 : 0)]), a = (M, i, j) => M.b.some(([c, d]) => (c === i && d === j) || (c === j && d === i)); for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) { const p = a(A, i, j), q = a(C, i, j), w = p && q ? 1 : p ? 1 - seg(k, 0, .3) : q ? seg(k, .7, 1) : 0; if (w > 0) D.ligne([P[i], P[j]], INK, .1, al * w); } P.forEach(q => D.ball('C', q[0], q[1], .30, al, 'C')); return P; };
  /* two molecules side by side, with the size of real atoms */
  const duo = (n, x, y, z, al, o = {}) => { const e = o.e || 1; for (const s of [1, -1]) Ch.mol3(n, x, y + s * e * z, { z, compact: true, al, ry: o.ry || 0, rx: (o.rx || 0) + (s < 0 ? Math.PI : 0), rz: o.rz || 0 }); };

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, a = scene(t, s), k = seg(t, T[0].attache - .3, T[0].gaz - .1), z = v ? 1.75 : 2.0, x = v ? 0 : -3.4, y = v ? 1.8 : .2, P = Ch.reaction('ethanol', 'methoxymethane', ISO.carte, k, x, y, { z, al: a, ry: .22 * Math.sin(t * .8), rx: .1 });
      const X = v ? 0 : 6.2; D.big('C₂H₆O', X, v ? -1.6 : 2.5, v ? 1.0 : 1.25, a * seg(t, T[0].ethanol + .8, T[0].ethanol + 1.3)); lab(_('éthanol|liquide, bout à 78 °C', 'ethanol|liquid, boils at 78 °C'), X, v ? -3.3 : .3, a * (1 - seg(k, .2, .5)) * op(t, T[0].ethanol), B, .52); lab(_('méthoxyméthane|gaz, bout à −24 °C', 'methoxymethane|gas, boils at −24 °C'), X, v ? -3.3 : .3, a * seg(k, .6, .95), O, .52); lab(_('isomères', 'isomers'), X, v ? -5.1 : -2.0, a * op(t, T[0].isomeres), '#ffe6b8', .62);
    },

    1(t) {
      const v = D.v, s = SC[1].t0, b3 = dbt(1, 3), a = scene(t, s, b3), c = scene(t, b3), k1 = seg(t, T[1].dernier - .1, T[1].dernier + 1.4), k2 = seg(t, T[1].encore - .1, T[1].encore + 1.4), z = v ? 1.75 : 2.0;
      if (a > 0) {
        const x = v ? 0 : -4.6, y = v ? 3.3 : .4, P = k2 > 0 ? mue(ISO.m4, ISO.d3, k2, x, y, z, a) : mue(ISO.p5, ISO.m4, k1, x, y, z, a), i = k2 > 0 ? 3 : 4, h = k2 > 0 ? bump(t, T[1].encore - .5, T[1].encore + 1.9) : bump(t, T[1].dernier - .5, T[1].dernier + 1.9); D.ring(P[i][0], P[i][1], .46, a * h, GOLD, .12);
        const X = v ? 0 : 5.2, Y = v ? -1.3 : .7, zz = v ? 1.08 : 1.35, r = .3 * Math.sin(t * .7); Ch.mol3('pentane', X, Y, { z: v ? 1.05 : 1.2, ry: r, al: a * (1 - seg(k1, .3, .7)) }); Ch.mol3('methylbutane', X, Y, { z: zz, ry: r, al: a * seg(k1, .4, .8) * (1 - seg(k2, .3, .7)) }); Ch.mol3('dimethylpropane', X, Y, { z: zz, ry: r + t * .2, al: a * seg(k2, .4, .8) });
        const W = v ? -4.9 : -3.3; lab(_('pentane', 'pentane'), X, W, a * (1 - seg(k1, .2, .5)) * op(t, T[1].pentane), B, .54); lab(_('méthylbutane', 'methylbutane'), X, W, a * op(t, T[1].methyl) * (1 - seg(k2, .2, .5)), V, .54); lab(_('diméthylpropane', 'dimethylpropane'), X, W, a * op(t, T[1].dimethyl), O, .54); D.big('C₅H₁₂', v ? -4.0 : -4.6, v ? 5.1 : -3.3, .7, a);
      }
      if (c > 0) [[ISO.p5, _('pentane', 'pentane'), B], [ISO.m4, _('méthylbutane', 'methylbutane'), V], [ISO.d3, _('diméthylpropane', 'dimethylpropane'), O]].forEach(([M, n, bg], i) => { const x = v ? -2.2 : (i - 1) * 7.0, y = v ? 3.9 - i * 3.3 : .9; Ch.topo(M, x, y, { z: v ? 1.35 : 1.6, al: c, w: .1, carbones: 1 }); lab(n, v ? 3.0 : x, v ? y : -1.5, c, bg, .5); if (i === 1) lab(_('isomères de structure de C₅H₁₂', 'structural isomers of C₅H₁₂'), 0, v ? -5.0 : -3.3, c * op(t, T[1].structure), '#ffe6b8', .54); });
    },

    2(t) {
      const v = D.v, a = scene(t, SC[2].t0), N = [['pentane', _('pentane', 'pentane'), 36, B, T[2].pentane, T[2].t36, 5.4], ['methylbutane', _('méthylbutane', 'methylbutane'), 28, V, T[2].methyl, T[2].t28, 4.2], ['dimethylpropane', _('diméthylpropane', 'dimethylpropane'), 10, O, T[2].boule, T[2].t10, 1.4]];
      N.forEach(([n, nom, T_, bg, m1, m2, w], i) => {
        const k = op(t, m1), q = op(t, m2), x = v ? -2.7 : (i - 1) * 7.0, y = v ? 4.0 - i * 3.75 : 1.15, z = v ? .345 : .5, e = i === 2 ? 2.75 : 2.0, j = .04 * Math.sin(t * 5 + i); duo(n, x, y + j, z, a * k, { e, ry: i === 0 ? 0 : i === 1 ? .2 : .6 }); const l = w * z; if (k > .9) D.ligne([[x - l / 2, y], [x + l / 2, y]], PINK, .12, a * seg(t, m1 + .3, m1 + .9), { k: seg(t, m1 + .3, m1 + .9) });
        lab(nom, v ? 2.9 : x, v ? y + .55 : -2.4, a * k, bg, .5); D.big(T_ + ' °C', v ? 2.9 : x, v ? y - .65 : -3.45, v ? .75 : .85, a * q);
      });
      lab(_('surface de contact', 'contact surface'), v ? -2.7 : -1.6, v ? 1.4 : 1.15, a * vu(t, T[2].pentane + .8, T[2].methyl - .3), '#ffc9e0', .46);
    },

    3(t) {
      const v = D.v, a = scene(t, SC[3].t0), N = [['propan1ol', _('propan-1-ol', 'propan-1-ol'), 97, B, T[3].un, T[3].t97, [3, 11]], ['propan2ol', _('propan-2-ol', 'propan-2-ol'), 82, V, T[3].deux, T[3].t82, [2, 8]], ['methoxyethane', _('méthoxyéthane', 'methoxyethane'), 7, O, T[3].ether, T[3].t7, [1]]];
      N.forEach(([n, nom, T_, bg, m1, m2], i) => { const k = op(t, m1), q = seg(t, m2 - .7, m2 + .2), x = v ? -2.5 : (i - 1) * 7.2, y = v ? 4.1 - i * 3.6 : .8, M = MOL[n], g = M.a.flatMap((p, j) => p[0] === 'O' ? [j, ...Org.hde(M, j)] : []); Ch.mol3(n, x, y, { z: v ? .85 : 1.05, ry: (n === 'propan1ol' ? .2 : .1) + .25 * Math.sin(t * .7 + i), al: a * k, marque: [g, i < 2 ? '#7f9dff' : '#ffb27a', .6] }); lab(nom, v ? 2.4 : x - .4, v ? y + .7 : -1.7, a * k, bg, .5); const h = v ? 2.2 : 1.0; Ch.thermometre(v ? 5.15 : x + 2.6, v ? y - 1.3 : -3.8, v ? 2.7 : 2.9, .1 + .85 * q * T_ / 105, { al: a * k, w: v ? .10 : .09 }); D.big(T_ + ' °C', v ? 2.4 : x - .4, v ? y - .6 : -3.05, v ? .7 : .85, a * q); });
      lab(_('C₃H₈O, trois fois', 'C₃H₈O, three times'), 0, v ? -5.35 : 3.75, a * op(t, T[3].ether + .6), '#ffffff', .46);
    },

    4(t) {
      const v = D.v, s = SC[4].t0, b2 = dbt(4, 2), b3 = dbt(4, 3), a = scene(t, s, b2), c = scene(t, b2, b3), d = scene(t, b3), z = v ? 1.08 : 1.5, tr = MOL.trans2butene, ci = MOL.cis2butene;
      const axe = (P, x, al) => { const [p, q] = [P[1], P[2]], w = Math.atan2(q.y - p.y, q.x - p.x), o = [(p.x + q.x) / 2, (p.y + q.y) / 2], l = v ? 2.6 : 3.0; D.ligne([[o[0] - l * Math.cos(w), o[1] - l * Math.sin(w)], [o[0] + l * Math.cos(w), o[1] + l * Math.sin(w)]], GREY, .06, al, { tirets: 1 }); };
      if (a > 0) {
        [[ci, -1, 'cis', B, T[4].cis, 'cis'], [tr, 1, 'trans', O, T[4].trans, 'trans']].forEach(([M, s_, n, bg, m]) => { const x = v ? 0 : s_ * 5.2, y = v ? -s_ * 2.7 + .5 : .5, k = op(t, m), f = L(.35, 1, Math.max(op(t, s + .3) * (t < T[4].cis - .4 ? 1 : 0), k)), P = Ch.mol3(M, x, y, { z, al: a * f, marque: [[0, 3], bg === B ? '#7f9dff' : '#ffb27a', .7 * Math.max(k, op(t, T[4].cote))] }); axe(P, x, a * Math.max(k, op(t, T[4].cote) * .7)); lab(n + '-' + _('but-2-ène', 'but-2-ene'), x, y - (v ? 2.4 : 3.6), a * k, bg, .54); });
      }
      if (c > 0) {
        const t0 = T[4].casser, br = seg(t, t0 - .4, t0 + .1), w = Math.PI * seg(t, t0 + .1, t0 + 1.7), re = seg(t, t0 + 1.7, t0 + 2.1), M = Org.tord(tr, 1, 2, [3, 8, 9, 10, 11], w), N = { ...M, b: M.b.map(([i, j, k]) => (i === 1 && j === 2) || (i === 2 && j === 1) ? [i, j, br > .5 && re < .5 ? 1 : 2] : [i, j, k]) }, P = Ch.mol3(N, 0, v ? 1.0 : .1, { z: v ? 1.6 : 1.3, al: c, marque: [[0, 3], re > .5 ? '#7f9dff' : '#ffb27a', .6] }); const o = [(P[1].x + P[2].x) / 2, (P[1].y + P[2].y) / 2]; D.land(...o, seg(t, t0 - .1, t0 + .8), RED, 1.5); lab(w < .1 ? 'trans' : re > .5 ? 'cis' : _('liaison simple : ça tourne', 'single bond: it turns'), 0, v ? -2.9 : -2.65, c, w < .1 ? O : re > .5 ? B : R, .54); lab(_('il faut beaucoup d’énergie', 'it takes a lot of energy'), 0, v ? -4.3 : -3.7, c * op(t, t0 + .4), '#ffffff', .46);
      }
      if (d > 0) { const w = seg(t, T[4].pareils + .3, T[4].pareils + 1.5), x = v ? 0 : -4.6, y = v ? 2.6 : .6, H = Org.hde('but1ene', 3), M = MOL.but1ene, P = Ch.mol3(M, x, y, { z: v ? 1.45 : 1.5, al: d, marque: [H, GOLD, .8 * op(t, T[4].pareils)] }); if (H.length === 2 && w > 0 && w < 1) { const [p, q] = H.map(i => P[i]); const g = ((q.x - p.x) * (P[3].y - p.y) - (q.y - p.y) * (P[3].x - p.x)) > 0 ? -.7 : .7; D.courbe([p.x, p.y], [q.x, q.y], g, 1, d * bump(w, 0, 1), PINK, .1, { fleche: 1 }); D.courbe([q.x, q.y], [p.x, p.y], -g, 1, d * bump(w, 0, 1), PINK, .1, { fleche: 1 }); } lab(_('but-1-ène : deux H pareils', 'but-1-ene: two identical H'), x, y - (v ? 3.6 : 4.0), d, '#ffe08a', .5); lab(_('les échanger|ne change rien', 'swapping them|changes nothing'), v ? 0 : 5.4, v ? -2.9 : 1.2, d * op(t, T[4].pareils + 1), '#ffffff', .52); lab(_('ni cis ni trans', 'no cis, no trans'), v ? 0 : 5.4, v ? -4.6 : -1.0, d * op(t, T[4].pareils + 1.4), R, .56); }
    },

    5(t) {
      const v = D.v, s = SC[5].t0, b1 = dbt(5, 1), b2 = dbt(5, 2), b3 = dbt(5, 3), a = scene(t, s, b1), c = scene(t, b1);
      if (a > 0) [['cis2butene', -1, 'cis', 4, B, T[5].cis, T[5].t4], ['trans2butene', 1, 'trans', 1, O, T[5].t1 - .8, T[5].t1]].forEach(([n, s_, nom, T_, bg, m, m2]) => { const x = v ? 0 : s_ * 5.2, y = v ? -s_ * 2.8 + .4 : .5, z = v ? 1.02 : 1.35, k = op(t, m), P = Ch.mol3(n, x, y, { z, al: a * L(.3, 1, k) }), o = [(P[1].x + P[2].x) / 2, (P[1].y + P[2].y) / 2], bas = P[0].y > o[1] ? 1 : -1; if (s_ < 0) { const yy = P[0].y > o[1] ? 1 : -1, X = o[0]; Ch.delta(1, X, o[1] + yy * z * 1.35, a * k, .6); Ch.delta(-1, X, o[1] - yy * z * .95, a * k, .6); } lab(nom, x - 1.6, y - (v ? 2.45 : 3.5), a * k, bg, .54); D.big(T_ + ' °C', x + 1.4, y - (v ? 2.45 : 3.5), v ? .7 : .9, a * op(t, m2)); });
      if (c > 0) {
        /* chains of 18 carbons: k = bend in the middle */
        const kd = seg(t, T[5].droite - .5, T[5].droite + .2), coude = (x, y, a0, l, plie, col, al) => { const N = 18, p = l / 17, P = [[0, 0]]; let w = a0; for (let i = 1; i < N; i++) { if (i === 9) w += plie; P.push([P[i - 1][0] + p * Math.cos(w), P[i - 1][1] + p * Math.sin(w)]); } const mx = P.reduce((q, r) => q + r[0], 0) / N, my = P.reduce((q, r) => q + r[1], 0) / N, Q = P.map((q, i) => [x + q[0] - mx - Math.sin(w) * (i % 2 ? .07 : -.07), y + q[1] - my + Math.cos(w) * (i % 2 ? .07 : -.07)]); D.ligne(Q, sombre(col, .3), .2, al); D.ligne(Q, col, .15, al); D.ligne([Q[8], Q[9]], '#c2262e', .15, al); D.ball_(Q[17], .15, '#e23b2e', al); };
        [[-1, .75, '#2f62c8', _('chaînes cis', 'cis chains'), T[5].plie, _('liquide', 'liquid'), T[5].liquide, B, 1], [1, 0, '#b4691f', _('chaînes trans', 'trans chains'), T[5].droite, _('solide', 'solid'), T[5].solide, O, kd]].forEach(([s_, plie, col, n, m, etat, m2, bg, vis]) => {
          const x = v ? -1.9 : s_ * 6.0, y = v ? -s_ * 2.85 + .3 : .55, w = v ? 6.8 : 7.9, h = v ? 4.7 : 5.4, k = c * op(t, m) * (vis > 0 ? 1 : 0); D.plaque(x, y, w, h, 'rgba(255,255,255,.65)', k, .2); D.coupe(() => D.rr(D.X(x - w / 2), D.Y(y + h / 2), w * D.u, h * D.u, .2 * D.u), () => { const N = plie ? 14 : 12; for (let j = 0; j < N; j++) { if (plie) { const q = Ch.errer(j, t, .32), cx = x + ((j % 4) - 1.5) * w * .27 + (Math.floor(j / 4) % 2) * .6 - .3, cy = y - h / 2 + .6 + Math.floor(j / 4) * h * .24; coude(cx + q[0], cy + q[1], hasard(j) * 3 + .25 * Math.sin(t * .5 + j), w * .42, (j % 2 ? 1 : -1) * plie * 1.2, col, k); } else coude(x + (j % 2 ? .05 : 0), y - h / 2 + .45 + j * (h * .82 / N), 0, w * .84, .0, col, k); } }); D.cadreFin(x, y, w, h, k); lab(n + (op(t, m2) > .5 ? (v ? '|' : _(' : ', ': ')) + etat : ''), v ? 4.0 : x, v ? y : -3.0, k, bg, .5);
        });
        const q = c * op(t, T[5].coeur); if (q > 0) { const x = v ? 4.0 : 0, y = v ? 1.2 : 1.6, b = 1 + .06 * Math.sin(t * 6), z = (v ? .62 : .85) * b, P = Array.from({ length: 41 }, (_, i) => { const w = i / 40 * 6.2832; return [x + z * 16 * Math.sin(w) ** 3 / 15, y + z * (13 * Math.cos(w) - 5 * Math.cos(2 * w) - 2 * Math.cos(3 * w) - Math.cos(4 * w)) / 15]; }); D.ligne(P, '#c2262e', .06, q, { ferme: 1, plein: '#e2483c' }); D.croix(v ? 4.0 : 6.0, v ? -2.55 - 1.5 : .55, v ? .45 : 1.2, q); lab(_('interdits|au Canada|depuis 2018', 'banned|in Canada|since 2018'), v ? 4.0 : 0, v ? -.55 : -.7, q, '#ffffff', v ? .4 : .44); }
      }
    },

    6(t) {
      const v = D.v, a = scene(t, SC[6].t0), M = ISO.m4, z = v ? 1.3 : 1.8, k2 = seg(t, T[6].tourne - .1, T[6].tourne + 1.3), k3 = seg(t, T[6].retourne - .1, T[6].retourne + 1.3), nm = op(t, T[6].nomme), c = ['#cfe0ff', '#c4ecd3', '#ffd9b8'];
      [0, 1, 2].forEach(i => { const x = v ? -2.4 : (i - 1) * 7.0, y = v ? 3.9 - i * 3.3 : .9, fl = i === 2 ? Math.cos(Math.PI * k3) * -1 : 1, rot = i === 1 ? L(2.1, 0, k2) : 0, N = i === 2 ? { ...M, f: M.f.map(q => [q[0], q[1] * fl, q[2], q[3]]) } : M, P = Ch.topo(N, x, y, { z, al: a * op(t, SC[6].t0 + .5 + i * .4), rot, w: .1, fond: [[[0, 1, 2, 3], c[0]], [[4], c[2]]] }); if (nm > 0) Org.numeros(N, P, [0, 1, 2, 3], j => a * seg(t, T[6].nomme - .2 + j * .12, T[6].nomme + j * .12), { c: '#1f55e0', d: .58 }); lab(_('2-méthylbutane', '2-methylbutane'), v ? 3.3 : x, v ? y : -2.0, a * seg(t, T[6].nom - .3 + i * .2, T[6].nom + .1 + i * .2), V, .5); });
      lab('?', v ? 3.3 : 0, v ? .6 : -2.0, a * vu(t, T[6].trois - .1, T[6].tourne - .3), '#ffe08a', .8); lab(_('la même molécule', 'the same molecule'), 0, v ? -5.0 : -3.5, a * op(t, T[6].retourne + 1.6), '#ffe6b8', .56);
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, a = scene(t, s), kO = op(t, T.b.structure), kC = op(t, T.b.cis), kM = op(t, T.b.miroir), X = v ? [0, 0, 0] : [-7.2, 0, 7.2], Y = v ? [3.9, .2, -3.6] : [.5, .5, .5];
      lab(_('même formule', 'same formula'), 0, v ? 5.4 : 3.6, a, '#ffe6b8', .54); const z = v ? .95 : 1.05;
      Ch.topo('butane', X[0] - (v ? 2.4 : 1.6), Y[0] + (v ? 0 : .2), { z, al: a * L(.25, 1, op(t, T.b.ordre)), w: .1 }); Ch.topo('methylpropane', X[0] + (v ? 2.2 : 1.9), Y[0] + (v ? 0 : .2), { z, al: a * L(.25, 1, op(t, T.b.ordre)), w: .1 }); lab(_('structure', 'structural'), X[0], Y[0] - (v ? 1.5 : 2.4), a * kO, B, .54);
      Ch.topo('cis2butene', X[1] - (v ? 2.4 : 1.8), Y[1] + (v ? 0 : .2), { z, al: a * L(.25, 1, op(t, T.b.double)), w: .1 }); Ch.topo('trans2butene', X[1] + (v ? 2.4 : 1.8), Y[1] + (v ? 0 : .2), { z, al: a * L(.25, 1, op(t, T.b.double)), w: .1 }); lab(_('cis ou trans', 'cis or trans'), X[1], Y[1] - (v ? 1.5 : 2.4), a * kC, O, .54);
      const x = X[2], y = Y[2]; for (const s_ of [-1, 1]) { const o = [x + s_ * (v ? 2.2 : 1.7), y + .1], q = a * L(.25, 1, kM), G = [['#e23b2e', 90], ['#3f62e8', 210], ['#1fa855', 330]]; G.forEach(([c, w]) => { const r = (90 + (w - 90) * s_) * Math.PI / 180, p = [o[0] + 1.05 * Math.cos(r), o[1] + 1.05 * Math.sin(r)]; D.bond(o, p, 1, q, .14); D.ball(c, p[0], p[1], .33, q, ''); }); D.ball('C', o[0], o[1], .36, q, 'C'); } D.ligne([[x, y + 1.6], [x, y - 1.3]], '#7f8dab', .08, a * L(.25, 1, kM), { tirets: 1 }); lab(_('en miroir', 'mirror'), x, y - (v ? 1.6 : 2.4), a * kM, '#ddd2fb', .54);
    }
  };
}
const PLANCHES = {};
