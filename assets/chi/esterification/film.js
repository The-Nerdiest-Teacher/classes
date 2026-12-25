/* The reaction, atom by atom: AV = acid + alcohol, AP = ester + water, CARTE = where each atom of AP comes from */
const EST = {
  av: Ch.ensemble(Ch.pose('ethanoique', { dx: -2.75 }), Ch.pose('ethanol', { ry: Math.PI, dx: 2.85, dy: -.1 })),
  ap: Ch.ensemble(Ch.pose('ethanoate_ethyle', { ry: Math.PI, dy: -.1 }), Ch.pose('eau', { dx: .1, dy: -2.5 })),
  carte: [0, 1, 2, 10, 9, 8, 4, 5, 6, 14, 15, 11, 12, 13, 3, 7, 16],
  /* with a base: ester + OH⁻ before, ethanoate + ethanol after */
  sa: Ch.ensemble(Ch.pose('ethanoate_ethyle', { ry: Math.PI, dy: -.1 }), Ch.pose('hydroxyde', { ry: Math.PI, dx: -.6, dy: -2.6 })),
  sp: Ch.ensemble(Ch.pose('ethanoate', { dx: -2.9 }), Ch.pose('ethanol', { ry: Math.PI, dx: 2.8, dy: -.1 })), scarte: [0, 1, 2, 14, 6, 7, 8, 5, 4, 3, 11, 12, 13, 9, 10, 15]
};

function creerFilm({ at, SC, _, LG }) {
  const T = {
    f: ['ananas', 'banane', 'pomme'].map(m => at(0, 0, m)), esters: at(0, 0, 'esters'), acide0: at(0, 1, 'acide'), alcool0: at(0, 1, 'alcool'), chemin: at(0, 2, 'chemin'),
    acide: at(1, 0, 'acide'), cooh: at(1, 0, 'cooh'), alcool: at(1, 1, 'alcool'), oh: at(1, 1, 'oh'), eau1: at(1, 2, 'eau'), h1: at(1, 2, 'h'),
    oh2: at(2, 0, 'oh'), h2: at(2, 0, 'h'), eau2: at(2, 0, 'eau'), lie: at(2, 1, 'lie'), ester: at(2, 1, 'ester'), marque: at(2, 2, 'marque'), dans: at(2, 2, 'dans'), cond: at(2, 3, 'cond'),
    co: at(3, 0, 'co'), oate: at(3, 0, 'oate'), o: at(3, 1, 'o'), yle: at(3, 1, 'yle'), but: at(3, 2, 'but'), met: at(3, 2, 'met'), pomme: at(3, 3, 'pomme'),
    eau4: at(4, 0, 'eau'), hydro: at(4, 0, 'hydro'), ac: at(4, 1, 'ac'), al: at(4, 1, 'al'), vite: at(4, 1, 'vite'), gagne: at(4, 2, 'gagne'), egales: at(4, 2, 'egales'), huit: at(4, 3, 'huit'), deux: at(4, 3, 'deux'), eq: at(4, 3, 'eq'),
    vite5: at(5, 0, 'vite'), cata: at(5, 0, 'cata'), davantage: at(5, 1, 'davantage'), exces: at(5, 2, 'exces'), eau5: at(5, 2, 'eau'), monte: at(5, 2, 'monte'),
    evap: at(6, 0, 'evap'), feu: at(6, 0, 'feu'), montent: at(6, 1, 'montent'), liquides: at(6, 1, 'liquides'), retombent: at(6, 1, 'retombent'), salee: at(6, 2, 'salee'), flotte: at(6, 2, 'flotte'), main: at(6, 3, 'main'),
    naoh: at(7, 0, 'naoh'), reforme: at(7, 0, 'reforme'), triple: at(7, 1, 'triple'), trois: at(7, 1, 'trois'), gly: at(7, 1, 'glycerol'), savon: at(7, 2, 'savon')
  };
  const R = Org.ROUGE, B = Org.BLEU, V = Org.VERT, vu = (t, a, b) => seg(t, a, a + .4) * (1 - seg(t, b - .35, b)), dbt = (n, i = 0) => SC[n].beats[i].t0, scene = (t, a, b) => seg(t, a - .1, a + .45) * (b == null ? 1 : 1 - seg(t, b - .35, b + .05));
  const lab = (s, x, y, al, bg, size = .5, o = {}) => D.pill(s, x, y, { al, size, bg, ...o });

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, b1 = dbt(0, 1), b2 = dbt(0, 2), a = scene(t, s, b1), b = scene(t, b1, b2), c = scene(t, b2), M = ['butanoate_ethyle', 'ethanoate_pentyle', 'butanoate_methyle'], N = [_('ananas', 'pineapple'), _('banane', 'banana'), _('pomme', 'apple')], F = ['ananas', 'banane', 'pomme'];
      if (a > 0) F.forEach((n, i) => {
        const k = seg(t, T.f[i] - .35, T.f[i] + .2), x = v ? -3.5 : (i - 1) * 7.0, y = v ? 3.75 - i * 3.75 : 1.5, r = v ? 1.15 : 1.45, u = seg(t, T.f[i], T.f[i] + 1.3); Org.odeur(n, x, y, r * (.85 + .15 * pop(k)), a * Math.max(.22, k)); const mx = v ? 1.9 : x, my = v ? y : -1.95;
        Ch.mol3(M[i], L(x, mx, u), L(y, my, u) + .07 * Math.sin(t * 1.3 + i), { z: (v ? .66 : .62) * L(.35, 1, u), ry: .45 * Math.sin(t * .7 + i), rx: .2 * Math.sin(t * .5 + i * 2), al: a * seg(u, .1, .5), lettres: false }); });
      if (b > 0) { const x = v ? 0 : 5.2, y = v ? 2.9 : .2, z = v ? .98 : 1.15, k = seg(t, T.acide0 - .5, T.acide0), q = seg(t, T.alcool0 - .4, T.alcool0 + .1); Ch.mol3('ethanoique', -x, y, { z, ry: .3 * Math.sin(t * .8), al: b * k }); Ch.mol3('ethanol', x, v ? -2.2 : y, { z, ry: Math.PI + .3 * Math.sin(t * .8 + 1), al: b * q }); lab(_('un acide', 'an acid'), -x, y - 2.25, b * k, R); lab(_('un alcool', 'an alcohol'), x, (v ? -2.2 : y) - 2.1, b * q, B); D.big('+', v ? -3.4 : 0, v ? -.15 : .2, 1.1, b * q); }
      if (c > 0) { const w = v ? 9 : 15, k = .67 * seg(t, b2, T.chemin + .2), y = -.2, h = v ? 1.3 : 1.5; D.plaque(0, y, w, h, 'rgba(255,255,255,.75)', c, .4); D.coupe(() => D.rr(D.X(-w / 2), D.Y(y + h / 2), w * D.u, h * D.u, .4 * D.u), () => D.plaque(-w / 2 + w * k / 2, y, w * k, h, '#2f9e6e', c, .01)); D.cadreFin(0, y, w, h, c); lab(_('ester', 'ester') + ' ' + Math.round(k * 100) + (LG === 'en' ? '%' : '\u00a0%'), -w / 2 + w * k, y + h / 2 + .75, c, '#2f9e6e', .55); lab(_('rien ne bouge plus?', 'nothing moves any more?'), w * (.5 - .165), y - h / 2 - .7, c * seg(t, T.chemin - .1, T.chemin + .3), '#ffffff', .46); }
    },

    1(t) {
      const v = D.v, s = SC[1].t0, b1 = dbt(1, 1), b2 = dbt(1, 2), al = scene(t, s), z = v ? 1.12 : 1.5, xa = v ? 0 : -5.3, ya = v ? 3.3 : .8, xb = v ? 0 : 5.3, yb = v ? -2.3 : .8, q = seg(t, b1 - .1, b1 + .5), c = seg(t, b2 - .1, b2 + .4);
      const g1 = seg(t, T.cooh - .2, T.cooh + .3) * (1 - c), g2 = seg(t, T.oh - .2, T.oh + .3) * (1 - c), o1 = seg(t, T.eau1 - .2, T.eau1 + .2), o2 = seg(t, T.h1 - .2, T.h1 + .2), tour = .22 * Math.sin(t * .8);
      const P = Ch.mol3('ethanoique', xa, ya, { z, ry: tour, al, marque: o1 > .02 ? [[3, 7], GOLD, .85 * o1] : [[1, 2, 3, 7], '#ff8f84', .55 * g1] }), Q = Ch.mol3('ethanol', xb, yb, { z, ry: Math.PI + tour, al: al * q, marque: o2 > .02 ? [[8], GOLD, .85 * o2] : [[2, 8], '#7f9dff', .6 * g2] });
      lab(_('acide éthanoïque', 'ethanoic acid'), xa, ya - (v ? 2.2 : 2.75), al, R, v ? .48 : .54); lab(_('éthanol', 'ethanol'), xb, yb - (v ? 2.2 : 2.75), al * q, B, v ? .48 : .54);
      Ch.eq('CH₃COOH', xa + (v ? 3.6 : 0), ya - (v ? 1.7 : 3.75), v ? .01 : .5, v ? 0 : al); Ch.eq('CH₃CH₂OH', xb, yb - 3.75, .5, v ? 0 : al * q);
      if (g1 > 0) lab(_('carboxyle', 'carboxyl'), P[2].x + (v ? 1.9 : 2.2), P[2].y + .35, al * g1, '#ffffff', .46); if (g2 > 0) lab(_('hydroxyle', 'hydroxyl'), Q[2].x - (v ? 1.4 : 1.6), Q[2].y + .95, al * g2, '#ffffff', .46);
      if (o1 > 0) lab('OH', P[7].x + (v ? .75 : 1.15), P[7].y - (v ? .85 : .55), al * o1, '#ffe08a', .56); if (o2 > 0) lab('H', Q[8].x - .35, Q[8].y - 1.0, al * o2, '#ffe08a', .56);
    },

    2(t) {
      const v = D.v, s = SC[2].t0, b2 = dbt(2, 2), b3 = dbt(2, 3), z = v ? 1.17 : 1.5, y = v ? .8 : .75, a = scene(t, s, b2), c = scene(t, b2, b3), d = scene(t, b3);
      const k1 = L(0, .42, seg(t, T.oh2 - .7, T.eau2 - .2)), k = L(k1, 1, seg(t, T.eau2 - .2, T.lie + .4)), m = seg(t, T.oh2 - .3, T.oh2 + .1) * (1 - seg(t, T.eau2 + .5, T.eau2 + 1)), n = seg(t, T.h2 - .3, T.h2 + .1) * (1 - seg(t, T.eau2 + .5, T.eau2 + 1));
      const joue = (k, al, o) => Ch.reaction(EST.av, EST.ap, EST.carte, k, 0, y, { z, al, casse: [0, .3], va: [.05, .85], lie: [.72, 1], ...o });
      if (a > 0) { const P = joue(k, a, { marque: [[3, 7, 16], GOLD, .8 * Math.max(m, n)] }); D.ring(P[10].x, P[10].y, .001, 0); lab(_('acide', 'acid'), P[0].x, y - (v ? 2.7 : 2.6), a * (1 - seg(k, .3, .6)), R); lab(_('alcool', 'alcohol'), P[8].x, y - (v ? 2.7 : 2.6), a * (1 - seg(k, .3, .6)), B); lab(_('eau', 'water'), P[3].x + (v ? 2 : 2.2), P[3].y - .1, a * seg(k, .9, 1), '#cfe6ff'); D.land((P[1].x + P[10].x) / 2, (P[1].y + P[10].y) / 2, seg(t, T.lie + .2, T.lie + 1.1), GOLD, 1.2); lab(_('ester', 'ester'), v ? 0 : 5.6, y + (v ? 3.6 : 2.2), a * seg(t, T.ester - .1, T.ester + .3), V, .56); }
      if (c > 0) {                                                                                  // the oxygen of the alcohol is labelled
        const e = seg(t, T.marque - .3, T.marque + .3), u = seg(t, T.dans - 2.1, T.dans - .1), P = joue(u, c, { c: e > .5 ? { 10: '#ffb81c' } : {}, lettres: { 10: e > .5 ? '¹⁸O' : 'O' }, marque: [[10], GOLD, .7 * e] }); lab(_('oxygène marqué', 'labelled oxygen'), P[10].x + (v ? .3 : .4), P[10].y + (u > .5 ? -1.35 : 1.45), c * e, '#ffe08a', .46); lab(_('dans l’ester', 'in the ester'), v ? 0 : 5.9, y + (v ? 3.6 : 2.2), c * seg(t, T.dans - .1, T.dans + .3), V, .54); lab(_('eau ordinaire', 'ordinary water'), P[3].x + (v ? 2.6 : 2.9), P[3].y - .1, c * seg(t, T.dans - .1, T.dans + .3), '#cfe6ff', .46); if (!v) D.big('1938', -9.2, 3.5, .5, c * e, { c: GREY }); }
      if (d > 0) { Ch.mol3('ethanoate_ethyle', v ? 0 : -3.6, v ? 2.2 : .5, { z: v ? 1.2 : 1.45, ry: Math.PI + .25 * Math.sin(t * .8), al: d }); const h = seg(t, T.cond - .6, T.cond + .4); Ch.mol3('eau', v ? 0 : L(1, 6.4, h), v ? L(.2, -2.4, h) : .5, { z: v ? 1.3 : 1.45, al: d * seg(h, 0, .3), ry: .3 * Math.sin(t) }); lab(_('une grande molécule', 'one larger molecule'), v ? 0 : -3.6, v ? -.1 : -2.2, d, V, .48); lab(_('une petite qui sort', 'a small one comes out'), v ? 0 : 6.4, v ? -4.1 : -1.3, d * h, '#cfe6ff', .48); lab(_('condensation', 'condensation'), v ? 2.4 : 1.6, v ? 5.05 : 3.55, d * seg(t, T.cond - .1, T.cond + .3), '#ffe6b8', .56); }
    },

    3(t) {
      const v = D.v, s = SC[3].t0, b2 = dbt(3, 2), a = scene(t, s, b2), c = scene(t, b2), z = v ? 2.15 : 2.3;
      const deux = (n, x, y, z, G1, G2, k1, k2, al, n1, n2, o = {}) => { const P = Ch.topo(n, x, y, { z, al, fond: [...(k1 > .02 ? [[G1, melange('#e9effa', R, k1)]] : []), ...(k2 > .02 ? [[G2, melange('#e9effa', B, k2)]] : [])], carbones: 1, w: .075, rot: o.rot || 0 }), mil = G => G.reduce((q, i) => q + P[i][0], 0) / G.length, bas = Math.min(...P.map(p => p[1])) - .46 * z - .6; lab(n1, mil(G1), bas, al * k1, R, v ? .5 : .56); lab(n2, mil(G2), bas - (v && o.bas ? .95 : 0), al * k2, B, v ? .5 : .56); return P; };
      if (a > 0) { const k1 = seg(t, T.co - .2, T.co + .3), k2 = seg(t, T.o - .2, T.o + .3), P = deux('ethanoate_ethyle', 0, v ? 1.5 : 1.35, z, [0, 1, 2], [3, 4, 5], k1, k2, a, seg(t, T.oate - .1, T.oate + .1) > .5 ? _('éthanoate', 'ethanoate') : _('vient de l’acide', 'from the acid'), seg(t, T.yle - .1, T.yle + .1) > .5 ? _('éthyle', 'ethyl') : _('vient de l’alcool', 'from the alcohol')), f = seg(t, T.yle + .1, T.yle + .6); lab(_('éthanoate d’éthyle', 'ethyl ethanoate'), v ? -1 : -1.2, v ? -3.6 : -3.3, a * f, '#ffffff', v ? .56 : .66); Org.odeur('vernis', v ? 3.9 : 5.4, v ? -3.7 : -2.7, v ? .95 : 1.05, a * seg(t, T.yle + 1.2, T.yle + 1.8)); }
      if (c > 0) { const k1 = seg(t, T.but - .9, T.but - .3), k2 = seg(t, T.met - .8, T.met - .2), y = v ? 1.7 : 1.35, zz = v ? 1.62 : 2.2, P = deux('butanoate_methyle', 0, y, zz, [0, 1, 2, 3, 4], [5, 6], k1, k2, c, seg(t, T.but - .1, T.but + .1) > .5 ? _('butanoate', 'butanoate') : _('4 carbones', '4 carbons'), seg(t, T.met - .1, T.met + .1) > .5 ? _('méthyle', 'methyl') : _('1 carbone', '1 carbon')); [0, 1, 2, 3].forEach((j, i) => { const q = seg(t, T.but - 1.6 + i * .22, T.but - 1.4 + i * .22); D.big(String(4 - i), P[j][0], P[j][1] - .34 * zz, .22 * zz, c * q, { c: '#a3241b', note: false }); }); const f = seg(t, T.met + .4, T.met + .9); lab(_('butanoate de méthyle', 'methyl butanoate'), v ? -1 : -1.2, v ? -3.6 : -3.3, c * f, '#ffffff', v ? .54 : .66); Org.odeur('pomme', v ? 4.0 : 5.9, v ? -3.6 : -2.7, v ? 1.0 : 1.1, c * seg(t, T.pomme - .4, T.pomme + .1)); }
    },

    4(t) {
      const v = D.v, s = SC[4].t0, b1 = dbt(4, 1), a = scene(t, s, b1), c = scene(t, b1), z = v ? 1.17 : 1.5, y = v ? .8 : .75;
      if (a > 0) { const k = 1 - seg(t, T.eau4 - .3, T.hydro + .1); const P = Ch.reaction(EST.av, EST.ap, EST.carte, k, 0, y, { z, al: a, casse: [0, .3], va: [.05, .85], lie: [.72, 1] }); lab(_('eau', 'water'), P[3].x + (v ? 2 : 2.2), P[3].y - .1, a * seg(k, .9, 1), '#cfe6ff'); lab(_('acide', 'acid'), P[0].x, y - 2.7, a * (1 - seg(k, 0, .2)), R); lab(_('alcool', 'alcohol'), P[8].x, y - 2.7, a * (1 - seg(k, 0, .2)), B); lab(_('hydrolyse', 'hydrolysis'), v ? 0 : .3, v ? 4.6 : 3.6, a * seg(t, T.hydro - .1, T.hydro + .3), '#ffe6b8', .56); }
      if (c > 0) {
        /* 12 pairs: n(t) of them are esters. Pairs keep forming and coming apart once 8 are there */
        const t0 = T.vite - .7, fin = T.egales, nb = u => 8 * (1 - Math.exp(-3.4 * cl((u - t0) / (fin - t0)))) / (1 - Math.exp(-3.4)), w = v ? 5.0 : 10.6, X0 = v ? 0 : -4.7, Y0 = v ? 2.7 : .45, cols = v ? 4 : 4, dx = v ? 2.62 : 2.75, dy = v ? 1.72 : 2.15;
        const lie = i => { const seuil = (i * 5 + 3) % 12; const n = nb(t); let q = cl(n - seuil * 8 / 8 + .0 > 0 ? (seuil < 8 ? n - seuil : 0) : 0); if (t > fin) { const T0 = 2.6, r = Math.floor((t - fin) / T0), f = seg((t - fin) / T0 - r, .25, .75), g = j => { const S = Array.from({ length: 12 }, (_, m) => (m * 5 + 3) % 12 < 8); for (let m = 0; m < j; m++) { const on = S.map((q, m) => q ? m : -1).filter(m => m >= 0), off = S.map((q, m) => q ? -1 : m).filter(m => m >= 0); S[on[(m * 3 + 1) % on.length]] = false; S[off[(m * 3 + 2) % off.length]] = true; } return S; }, A = g(r), Bb = g(r + 1); q = L(A[i] ? 1 : 0, Bb[i] ? 1 : 0, f); } return q; };
        let E = 0; for (let i = 0; i < 12; i++) { const k = lie(i); E += k; const x = X0 + (i % cols - (cols - 1) / 2) * dx, yy = Y0 + (1 - Math.floor(i / cols)) * dy, ap = seg(t, b1 + i * .04, b1 + .4 + i * .04), am = seg(t, T.ac - .3, T.ac + .1), bm = seg(t, T.al - .3, T.al + .1), e = L(.62, .33, k), wob = [.07 * Math.sin(t * 1.7 + i * 2), .07 * Math.cos(t * 1.5 + i * 3)], r = v ? .37 : .43;
          if (k > .05) D.bond([x - e + wob[0], yy + wob[1]], [x + e + wob[0], yy + wob[1]], 1, c * k, .2); D.ball('#d8483c', x - e + wob[0], yy + wob[1], r, c * ap * Math.max(.25, am), 'A', { tc: '#fff' }); D.ball('#2f62e0', x + e + wob[0], yy + wob[1], r, c * ap * Math.max(.25, bm), 'B', { tc: '#fff' }); if (k > .3) { const q = seg(k, .3, 1); D.ball('#8fd0ff', x + wob[0], yy - (.35 + .42 * q) + wob[1], .19, c * q, ''); } }
        const G = D.graphe({ x: v ? .4 : 6.0, y: v ? -3.05 : -.2, w: v ? 8.4 : 6.6, h: v ? 3.0 : 4.9, xmax: 1, ymax: 12, ys: [0, 4, 8, 12], xt: _('Temps', 'Time'), yt: _('Nombre de molécules', 'Number of molecules'), size: .34 }), g = seg(t, T.vite - .9, T.vite - .3) * c, u = cl((t - t0) / (fin + 2.2 - t0)), f = q => nb(t0 + q * (fin + 2.2 - t0));
        G.axes(g); G.trace(f, '#12884f', u, g); G.trace(q => 12 - f(q), '#c2262e', u, g); if (u > .3) { D.pill(_('ester', 'ester'), G.P(.80, 0)[0], G.P(0, f(.80))[1] + .55, { al: g * seg(u, .7, .85), size: .4, bg: V }); D.pill(_('acide', 'acid'), G.P(.80, 0)[0], G.P(0, 12 - f(.80))[1] - .55, { al: g * seg(u, .7, .85), size: .4, bg: R }); }
        lab(_('mêmes vitesses', 'same rates'), X0, v ? .15 : -3.65, c * vu(t, T.egales - .1, T.huit - .3), '#ffe6b8', .48); lab(_('8 sur 12 = 67\u00a0%', '8 out of 12 = 67%'), X0, v ? .15 : -3.65, c * vu(t, T.huit - .1, T.eq), V, .5); lab(_('équilibre', 'equilibrium'), X0, v ? .15 : -3.65, c * seg(t, T.eq + .05, T.eq + .4), '#ffe6b8', .56);
      }
    },

    5(t) {
      const v = D.v, s = SC[5].t0, al = scene(t, s), b2 = dbt(5, 2), G = D.graphe({ x: v ? .5 : 3.0, y: v ? 1.9 : .25, w: v ? 8.6 : 12.6, h: v ? 5.4 : 5.7, xmax: 10, ymax: 100, ys: [0, 67, 100], fy: q => q + (LG === 'en' ? '%' : '\u00a0%'), xt: _('Temps de chauffage', 'Heating time'), yt: _('Rendement en ester', 'Ester yield'), size: .38 }), lent = x => 67 * (1 - Math.exp(-x * .22)), rap = x => 67 * (1 - Math.exp(-x * 1.15)), haut = x => 94 * (1 - Math.exp(-x * .95));
      G.axes(al); D.ligne([G.P(0, 67), G.P(10, 67)], GREY, .05, al, { tirets: 1 }); const k0 = 10 * seg(t, s + .2, T.vite5 + .2), k1 = 10 * seg(t, T.cata - .6, T.cata + 1.6), k2 = 10 * seg(t, T.eau5 - .4, T.monte + .6);
      G.trace(lent, '#8a8fa6', k0, al); G.trace(rap, '#d8483c', k1, al); G.trace(haut, '#12884f', k2, al);
      const P = (x, f) => G.P(x, f(x)); { const p = P(v ? 4.2 : 5.2, lent); lab(_('sans catalyseur', 'no catalyst'), p[0], p[1] - .75, al * seg(k0, 6, 8), '#e4e6ee', .44); const q = P(v ? 4.4 : 2.6, rap); lab(_('avec H₂SO₄, à chaud', 'with H₂SO₄, heated'), q[0] + (v ? .2 : .7), q[1] + .6, al * seg(k1, 2.4, 4) * (1 - seg(t, b2 + .1, b2 + .5) * (v ? 1 : 0)), R, .44); const r = P(v ? 6.2 : 6.4, haut); lab(v ? _('davantage d’ester', 'more ester') : _('excès d’alcool ou eau enlevée', 'excess alcohol or water removed'), r[0] + (v ? .9 : 0), r[1] + (v ? -.75 : .6), al * seg(k2, 5, 7), V, .44); }
      const d = seg(t, T.davantage - .2, T.davantage + .2) * (1 - seg(t, b2 - .2, b2 + .2)); if (d > 0) { const p = G.P(9.6, 67); D.ring(p[0], p[1], .5, al * d, GOLD, .12); lab(_('même point', 'same point'), p[0] - (v ? 1.0 : 1.7), p[1] - (v ? 1.25 : 1.0), al * d, '#ffe08a', .46); }
      const x = v ? -2.9 : -7.8, y = v ? -5.1 : -3.0, h = v ? 2.9 : 5.2, e = seg(t, T.exces - .3, T.exces + .4), q = seg(t, T.eau5 - .2, T.eau5 + .5), cat = seg(t, T.cata - .5, T.cata + .1); Ch.rechaud(x, y + (v ? .35 : .55), v ? 2.6 : 3.6, seg(t, s + .3, T.vite5), al); Ch.verre('ballon', x, y + (v ? .42 : .67), h, { al, niveau: L(.34, .52, e), couleur: '#f0d9a0', bulles: t, nb: 8 }); if (cat > 0 && cat < 1) Ch.goutte(x, y + h * L(1.35, .7, cat), .14, '#c2262e', al);
      const px = v ? 2.6 : -7.8, py = v ? -4.0 : 3.3, bb = seg(t, b2, b2 + .4); if (bb > 0) { lab(_('+ alcool', '+ alcohol'), v ? 1.2 : x + .1, v ? -3.3 : 3.55, al * bb * e, B, .46); lab(_('− eau', '− water'), v ? 1.2 : x + .1, v ? -4.5 : -3.95, al * bb * q, '#cfe6ff', .46); }
    },

    6(t) {
      const v = D.v, s = SC[6].t0, b1 = dbt(6, 1), b2 = dbt(6, 2), b3 = dbt(6, 3), a = scene(t, s, b2), c = scene(t, b2, b3), d = scene(t, b3);
      if (a > 0) {
        const k = seg(t, b1 - .3, b1 + .5), x = v ? L(0, 0, k) : 0, F = Org.reflux(x, v ? -4.3 : -3.35, v ? 9.4 : 7.3, t, { al: a, vapeur: 1, fleches: k }), f = seg(t, T.feu - .2, T.feu + .2) * (1 - k), m = v ? 3.3 : 5.0;
        if (f > 0) { Ch.flamme(v ? 3.6 : 5.6, v ? -4.2 : -2.9, 2.2, t, a * f); D.croix(v ? 3.6 : 5.6, v ? -3.3 : -2.0, .95, a * f); lab(_('pas de flamme', 'no flame'), v ? 3.3 : 5.6, v ? -1.3 : -.05, a * f, R, .46); }
        const L1 = (w, p, cote, q, o) => D.nom(w, p[0] + cote * m, p[1] + (o || 0), [p[0] + cote * .3, p[1]], { al: a * q, size: .46 });
        L1(_('vapeurs|qui montent', 'rising|vapours'), [F.col[0], F.col[1] - (v ? .75 : .6)], -1, seg(t, T.montent - .2, T.montent + .2), -.1); L1(_('eau froide', 'cold water'), F.tube, v ? 1 : 1, seg(t, T.montent + .8, T.montent + 1.2), .3); L1(_('de nouveau|liquide', 'liquid|again'), [F.tube[0], F.tube[1] - .2], -1, seg(t, T.liquides - .2, T.liquides + .2), .5); L1(_('retour dans|le ballon', 'back into|the flask'), F.liquide, 1, seg(t, T.retombent - .2, T.retombent + .2), .3);
      }
      if (c > 0) {
        const x = 0, y = v ? -4.0 : -3.6, h = v ? 6.4 : 6.3, k = seg(t, T.salee - .9, T.flotte - .4), f = seg(t, T.flotte - .5, T.flotte + .6), n = .52, S = Ch.verre('becher', x, y, h, { al: c, niveau: n + .14 * k, couleur: '#a9d8f7', surface: f > .4 ? '#f2c34a' : null, dans: (P, w) => { const y0 = y + n * h; if (k > 0) { const e = f; for (let i = 0; i < 16; i++) { const q = Ch.errer(i, t, .15), X = x + (hasard(i + 3) - .5) * w * 1.8 + q[0], Y = L(y + (.12 + .45 * hasard(i + 8)) * h, y0 + .05 * h, e) + q[1]; D.ball_([X, Y], L(.20, .45, e) * k, '#f2c34a', c * k * .8 * (1 - e * .4)); } D.plaque(x, y0 + .07 * h, w * 2.4, .14 * h, '#f2c34a', c * f * .85, .02); } } });
        lab(_('eau salée', 'salt water'), v ? 0 : 5.0, y + .26 * h, c * seg(t, T.salee - .1, T.salee + .3), '#cfe6ff', .5); lab(_('ester', 'ester'), v ? 0 : 5.0, y + .60 * h, c * seg(t, T.flotte - .1, T.flotte + .3), '#ffe08a', .54);
        if (!v) { const q = seg(t, T.flotte + .2, T.flotte + .7); Ch.topo('ethanoate_ethyle', -7.0, .9, { z: 1.25, al: c * q }); lab(_('pas de O–H', 'no O–H'), -7.0, -1.0, c * q, '#ffffff', .46); }
      }
      if (d > 0) {
        const x = v ? -2.6 : -5.4, y = v ? -4.3 : -3.3, h = v ? 3.6 : 3.7, S = Ch.verre('erlen', x, y, h, { al: d, niveau: .28, couleur: '#f2c34a' }), k = seg(t, T.main - .4, T.main), mx = v ? .2 : -1.5, my = v ? 1.2 : 1.7, w = Math.sin(t * 3.2), nx = v ? 3.6 : 7.4, ny = v ? 3.2 : 1.7;
        for (let i = 0; i < 12; i++) { const q = mod(t * .22 + i / 12, 1), P = [L(x, nx - .7, seg(q, .25, 1)) + .2 * Math.sin(q * 9 + i), L(S.haut, ny - .2, seg(q, 0, .7)) + .35 * Math.sin(q * 7 + i * 2)]; D.ball('#f2c34a', P[0], P[1], .13, d * bump(q, -.02, 1.02), ''); }
        D.tourne(mx, my, -.45 + .28 * w, () => { const g = '#f0b48c', o = '#c98660'; for (const [e, dd] of [[o, .10], [g, 0]]) { D.plaque(mx, my, .95 + dd, 1.2 + dd, e, d * k, .4); for (let i = 0; i < 4; i++) D.plaque(mx - .34 + i * .23, my + .95 - .06 * Math.abs(i - 1.4), .20 + dd, .95 + dd, e, d * k, .1); D.tourne(mx - .5, my + .1, .7, () => D.plaque(mx - .5, my + .38, .22 + dd, .75 + dd, e, d * k, .1)); } });
        Org.visage(nx, ny, v ? 1.25 : 1.35, d);
        lab(_('avec la main', 'with your hand'), mx + (v ? .4 : .3), my + (v ? -1.6 : 2.0), d * k, V, .48);
      }
    },

    7(t) {
      const v = D.v, s = SC[7].t0, b1 = dbt(7, 1), b2 = dbt(7, 2), a = scene(t, s, b1), c = scene(t, b1, b2 + .6), d = scene(t, b2 + .5), Na = (x, y, al, r = .42) => Ch.ion('Na⁺', x, y, r, al);
      if (a > 0) {                                                                                  // OH⁻ bonds to the C=O, the other piece leaves with the H
        const k = seg(t, T.naoh + .2, T.reforme - .2), y = v ? .9 : .85, z = v ? 1.17 : 1.5, P = Ch.reaction(EST.sa, EST.sp, EST.scarte, k, 0, y, { z, al: a, casse: [.35, .6], va: [.1, .9], lie: [.3, .75], lettres: { 14: 'O⁻' }, marque: [[14], '#ff8f84', .55] }), e = seg(t, T.naoh - .5, T.naoh);
        Na(L(P[14].x + (v ? 1.9 : 2.6), P[3].x * 0 - (v ? 2.6 : 1.2), k), L(P[14].y, y - (v ? 2.6 : 2.3), k), a, .42); lab(_('ester', 'ester'), v ? 0 : 5.6, y + (v ? 3.6 : 2.2), a * (1 - seg(k, .1, .3)), V, .5); lab('NaOH', P[14].x - (v ? 1.7 : 2.2), P[14].y, a * e * (1 - seg(k, .1, .3)), '#ffffff', .48);
        lab(_('ion éthanoate', 'ethanoate ion'), P[1].x - .3, y - (v ? 3.8 : 3.2), a * seg(k, .85, 1), R, .46); lab(_('éthanol', 'ethanol'), P[4].x + .3, y - (v ? 3.8 : 3.2), a * seg(k, .85, 1), B, .46); const f = seg(t, T.reforme - .1, T.reforme + .3); lab(_('un seul sens', 'one way only'), 0, v ? 4.7 : 3.6, a * f, '#ffe6b8', .5); }
      if (c > 0) {                                                                                  // a fat: glycerol on the left, three long chains
        const x = v ? -3.9 : -7.4, n = v ? 9 : 15, p = v ? .82 : .86, D3 = v ? 3.0 : 2.5, y0 = v ? 1 : .4; for (let i = 0; i < 3; i++) { const y = y0 + (1 - i) * D3, m = T.trois - .5 + i * .55, k = seg(t, m, m + .8), dx = L(0, v ? .9 : 1.7, k), X = x + dx, w = i === 1 ? 0 : 0;
          const Z = Array.from({ length: n }, (_, j) => [X + 1.9 + j * p * .87, y + (j % 2 ? .25 : -.25) + .04 * Math.sin(t * 2 + j * .6 + i)]); D.ligne(Z, '#3a3f52', .16, c); D.ball('C', Z[0][0], Z[0][1], .30, c, 'C'); D.bond(Z[0], [Z[0][0], Z[0][1] + 1.0], 2, c, .15); D.ball('O', Z[0][0], Z[0][1] + 1.02, .30, c, 'O'); const O1 = [x + .95, y - .1]; if (k < 1) D.bond(O1, Z[0], 1, c * (1 - k), .16); D.ring((O1[0] + Z[0][0]) / 2, (O1[1] + Z[0][1]) / 2, .42, c * vu(t, T.triple - .2 + i * .15, T.trois - .3), GOLD, .10);
          if (k > 0) { const oh = mix([Z[0][0] + 1, Z[0][1] - 2], [Z[0][0] - .72, Z[0][1] - .45], k); D.bond(Z[0], oh, 1, c * seg(k, .7, 1), .15); D.ball('O', oh[0], oh[1], .32, c * k, 'O⁻', { ts: .8 }); Na(oh[0] - .74, oh[1] - .12, c * seg(k, .5, 1), .34); }
          D.ball('O', O1[0], O1[1], .30, c, 'O'); if (k > .5) { D.bond(O1, [O1[0] + .55, O1[1] + .35], 1, c * seg(k, .5, .9), .14); D.ball('H', O1[0] + .58, O1[1] + .37, .2, c * seg(k, .5, .9), 'H'); } D.bond([x, y], O1, 1, c, .16); if (i < 2) D.bond([x, y], [x, y - D3], 1, c, .18); D.ball('C', x, y, .34, c, 'C'); }
        lab(_('glycérol', 'glycerol'), x + (v ? .3 : .1), y0 - D3 - (v ? 1.75 : 1.25), c * seg(t, T.gly - .1, T.gly + .3), B, .48); lab(_('une graisse : trois esters', 'a fat: three esters'), v ? 2.2 : 3, v ? 5.2 : 3.75, c * vu(t, T.triple - .1, T.trois), V, .5);
      }
      if (d > 0) {                                                                                  // soap: heads in water, tails in the oil
        const n = v ? 16 : 20, r = v ? 1.75 : 1.75, X = v ? 0 : -4.6, Y = v ? 2.1 : 0; D.ball_([X, Y], r * 1.02, '#f3cf6a', d * .9); for (let i = 0; i < n; i++) { const a = i / n * 6.2832 + .05 * Math.sin(t + i), e = seg(t, b2 + .5 + i * .05, b2 + 1.1 + i * .05), q = r + L(3, 1.05, e), P = f => [X + Math.cos(a) * f, Y + Math.sin(a) * f]; D.ligne(Array.from({ length: 9 }, (_, j) => { const f = q - j * .23, w = (j % 2 ? .07 : -.07); return [X + Math.cos(a) * f - Math.sin(a) * w, Y + Math.sin(a) * f + Math.cos(a) * w]; }), '#3a3f52', .09, d * e); D.ball('#e23b2e', ...P(q + .1), .24, d * e, '−', { ts: 1.4 }); }
        D.big(_('huile', 'oil'), X, Y, .46, d, { c: '#7a5200' }); lab(_('savon', 'soap'), X, Y - (v ? 3.75 : 3.6), d * seg(t, T.savon - .1, T.savon + .3), V, .56);
        const x = v ? 0 : 5.2, y = v ? -3.6 : .5, w = v ? 8.6 : 7.6, m = Array.from({ length: 13 }, (_, j) => [x - w / 2 + 1.7 + j * (w - 2.2) / 13, y + (j % 2 ? .2 : -.2)]); D.ligne(m, '#3a3f52', .13, d); Ch.ion('COO⁻', x - w / 2 + 1.0, y, .72, d, '#e23b2e'); lab(_('aime l’eau', 'likes water'), x - w / 2 + 1.2, y - 1.4, d, '#cfe6ff', .42); lab(_('aime l’huile', 'likes oil'), x + w * .2, y - 1.4, d, '#ffe3a1', .42); if (!v) D.big(_('un ion de savon', 'one soap ion'), x, y + 1.5, .46, d);
      }
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, al = scene(t, s), M = ['acide', 'alcool', 'ester', 'eau'].map(m => at('bilan', 0, m)), N = [_('acide', 'acid'), _('alcool', 'alcohol'), _('ester', 'ester'), _('eau', 'water')], C = [R, B, V, '#cfe6ff'], Q = ['ethanoique', 'ethanol', 'ethanoate_ethyle', 'eau'], X = v ? [-2.9, 2.9, -2.1, 3.7] : [-8.6, -3.5, 3.1, 8.6], Y = v ? [3.4, 3.4, -1.9, -1.9] : [.6, .6, .6, .6], z = v ? .84 : .82;
      Q.forEach((n, i) => { const k = seg(t, M[i] - .4, M[i] + .1); Ch.mol3(n, X[i], Y[i], { z: i === 2 ? z * .96 : z, ry: (i === 1 || i === 2 ? Math.PI : 0) + .25 * Math.sin(t * .8 + i), al: al * Math.max(.15, k) }); lab(N[i], X[i], Y[i] - 1.9, al * k, C[i], .5); }); D.big('+', v ? 0 : -6.0, v ? 3.4 : .6, .8, al); D.big('+', v ? 1.55 : 6.3, v ? -1.9 : .6, .8, al);
      const f = at('bilan', 1, 'deux'), e = at('bilan', 1, 'enleve'), k = seg(t, f - .3, f + .2); if (v) D.tourne(0, .75, -Math.PI / 2, () => Ch.fleche(-.9, .9, .75, k > .5 ? '⇌' : '→', al, .09)); else Ch.fleche(-1.35, .15, .6, k > .5 ? '⇌' : '→', al, .10); const q = seg(t, e - .2, e + .3); if (q > 0) { const x = X[3], y = Y[3]; D.courbe([x + (v ? .9 : 0), y + (v ? .1 : .9)], [x + (v ? 1.3 : .8), y + (v ? -2.6 : 2.6)], v ? .3 : -.3, q, al, '#1f55e0', .1); lab(_('+ alcool', '+ alcohol'), X[1], Y[1] + (v ? 1.6 : 2.0), al * seg(q, .5, 1), '#ffffff', .44); }
    }
  };
}

const PLANCHES = { reflux: d => { Ch.sur(d, () => Org.reflux(0, -3.1, 7.3, 2.2, { fleches: 1 })); } };
