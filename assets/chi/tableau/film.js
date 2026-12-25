/* The trends: the numbers come from outils/structure.js (RAYON_COV, IONISATION, ELECTRONEG) */
const TEN = {
  CLE: { rayon: [RAYON_COV, '#e3ecff', '#2a4fd0'], ion: [IONISATION, '#fff0cc', '#d8481a'], en: [ELECTRONEG, '#e2f6ea', '#0f7a48'] },
  /* the colour of an element for one property. No value: grey */
  col(p, z) { const [T, a, b] = this.CLE[p], v = T[z]; if (!v || z > 56) return '#e9ecf3'; const m = Math.max(...T.slice(1)), n = Math.min(...T.slice(1).filter(Boolean)); return melange(a, b, ((v - n) / (m - n)) ** .8); },
  /* an atom drawn with its shells, of radius R. n = electrons on each shell */
  coquille(x, y, C, R, t, al = 1, o = {}) { const n = C.length; St.couches(x, y, C, R / n, R / n, t, al, { re: o.re || .13, v: o.v ?? .8, al: o.al, c: o.c }); D.ball('#e2483a', x, y, o.rn || .34, al, o.nom || '', { tc: '#fff' }); },
  /* a tile of the periodic table */
  tuile(s, x, y, c, al = 1, col) { const q = col || clair(St.BLOC[St.bloc(St.Z(s))], .35); D.plaque(x, y, c, c, q, al, .1 * c); D.big(s, x, y, c * .5, al, { c: lisible(q), w: 700, note: false }); }
};

function creerFilm({ at, SC, _, LG }) {
  const A = (n, L_) => Object.fromEntries(L_.map(([i, m]) => [m, at(n, i, m)])), dbt = (n, i = 0) => SC[n].beats[i].t0, nb = v => LG === 'en' ? v : v.replace('.', ',');
  const T0 = A(0, [[0, 'eau'], [1, 'sodium'], [1, 'magnesium'], [2, 'prevoir']]), T1 = A(1, [[0, 'onze'], [0, 'externe'], [1, 'ecran'], [1, 'un'], [2, 'chlore'], [2, 'sept'], [3, 'effective'], [3, 'augmente']]), T2 = A(2, [[0, 'retrecit'], [1, 'couche'], [1, 'grossit'], [2, 'gauche'], [2, 'droite']]), T3 = A(3, [[0, 'aluminium'], [0, 'petit'], [1, 'soufre'], [1, 'gros'], [2, 'dix'], [2, 'serre']]),
    T4 = A(4, [[0, 'ionisation'], [0, 'arrache'], [1, 'noble'], [2, 'alcalin'], [3, 'baissent'], [3, 'facile']]), T5 = A(5, [[0, 'baisses'], [1, 'bore'], [1, 'deuxp'], [1, 'deuxs'], [2, 'oxygene'], [2, 'case']]), T6 = A(6, [[0, 'premier'], [1, 'sept'], [1, 'interne'], [2, 'saut'], [2, 'valence']]), T7 = A(7, [[0, 'affinite'], [0, 'gagne'], [1, 'electroneg'], [1, 'liaison'], [2, 'fluor'], [2, 'gauche']]), TB = A('bilan', [[0, 'petits'], [0, 'electrons'], [1, 'un'], [1, 'deux']]);
  const R3 = ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl'], pm = v => v + ' pm';

  /* the two beakers: k = how far the metals have reacted since they fell in */
  const bechers = (t, t0, al, v, y0, h) => {
    const X = v ? 2.75 : 4.8, k = t - t0;
    for (const [i, x] of [[0, -X], [1, X]]) {
      const chute = seg(t, t0 - .8, t0), S = Ch.verre('becher', x, y0, h, { niveau: .58, al, bulles: i && k > .3 ? t : null, nb: 5, tb: .7, dans: (P, w) => { if (!i) return; const p = P(0, .22); D.tourne(p[0], p[1], .18, () => { D.plaque(p[0], L(p[1] + 6, p[1], chute), w * .9, .16 * h / 5, '#8f99ae', al, .05); }); } });
      if (i && chute < 1) D.plaque(x, L(S.haut + 1, S.y, chute), S.r * .8, .16 * h / 5, '#8f99ae', al * (chute < .98 ? 1 : 0), .05);
      if (!i) { const a = k * 2.1, g = cl(k / .6), x1 = x + S.r * .62 * Math.sin(a) * g * (.7 + .3 * Math.sin(a * 1.7)), y1 = L(S.haut + 1, S.y + .16, chute), r = .30 * h / 5 * L(1, .62, cl(k / 9)); if (k > 0) { D.pic('halo', x1, y1, r * 7, al * .8 * g); for (let j = 0; j < 12; j++) { const q = mod(k * 1.1 + j / 12, 1); Ch.bulle(x1 + (hasard(j) - .5) * 1.7 * q * h / 5, y1 + q * 1.5 * h / 5, (.05 + .08 * hasard(j + 3)) * h / 5, al * g * (1 - q)); } for (let j = 0; j < 9; j++) { const q = mod(k * .8 + j / 9, 1); Ch.bulle(x1 + (hasard(j + 20) - .5) * 1.2 * h / 5, S.y - .15 - .5 * hasard(j + 8), .07 * h / 5, al * g * Math.sin(Math.PI * q)); } } D.ball('#d5dae4', x1, y1, r, al); }
    } return X;
  };

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, al = fen(t, s), h = v ? 4.6 : 4.8, y0 = v ? -4.3 : -3.2, X = bechers(t, T0.eau + .5, al, v, y0, h), k = app(t, T0.prevoir), c = v ? 1.35 : 1.3, yt = v ? 3.9 : 3.15;
      [['Na', -1, T0.sodium], ['Mg', 1, T0.magnesium]].forEach(([n, q, m]) => { const x = q * c * .52; TEN.tuile(n, x, yt, c, al); D.cadreDe(x, yt, c * 1.02, c * 1.02, al * Math.max(k, bump(t, m - .2, m + 1.6))); });
      lab('sodium', -X, y0 - .8, al, P_.violet, .5); lab(_('magnésium', 'magnesium'), X, y0 - .8, al, P_.vert, .5);
    },

    1(t) {
      const v = D.v, s = SC[1].t0, b2 = dbt(1, 2), b3 = dbt(1, 3), al = fen(t, s), a = fen(t, s, b3), b = fen(t, b3), k = seg(t, b2 - .3, b2 + .7), R = v ? 2.15 : 2.7;
      const atome = (x, y, C, Z, n, m, me, res, tr, q) => {
        if (q < .01) return; const e = app(t, T1.ecran), g = [2, 8]; D.ball_([x, y], R * .80, '#c9cfdf', q * .75 * e); TEN.coquille(x, y, C, R, t, q, { rn: .44, nom: '+' + Z, re: v ? .13 : .15 });
        const tx = v ? x + 3.55 : x, ty = v ? y + .6 : y - R - .75; if (v) { D.big(Z + ' − 10', tx, ty, .56, q * app(t, me), { note: false }); D.big('≈ +' + res, tx, ty - .95, .76, q * app(t, tr), { c: '#c2261e', note: false }); } else D.mots([[Z + ' − 10 ', INK, 650], ['≈ +' + res, '#c2261e', 750]], tx, ty, .72, q * app(t, me));
        lab(n, v ? x + 3.5 : x + (x < -1 ? -3.4 : x > 1 ? 3.5 : -4.2), v ? y + 1.9 : y + 2.0, q, m, .52);
      };
      if (a > 0) {
        const x1 = v ? -1.6 : L(0, -4.7, k), y1 = v ? L(.6, 2.9, k) : .75; atome(x1, y1, [2, 8, 1], 11, 'sodium', P_.violet, T1.ecran + .2, 1, T1.un, a);
        lab(_('10 électrons internes', '10 inner electrons'), v ? x1 + 1.0 : x1 + 5.5, v ? y1 - 2.9 : y1 + .6, a * app(t, T1.externe - 1.4) * (1 - k), P_.gris, .46); lab(_('électron externe', 'outer electron'), v ? x1 + 1.0 : x1 + 5.5, v ? y1 - 3.85 : y1 - .5, a * app(t, T1.externe) * (1 - k), P_.or, .46);
        if (k > .5) atome(v ? -1.6 : 4.7, v ? -2.7 : .75, [2, 8, 7], 17, _('chlore', 'chlorine'), P_.vert, T1.chlore + 1.6, 7, T1.sept, a * seg(k, .5, 1));
      }
      if (b > 0) { const c = v ? 1.45 : 2.5, X = i => (i - 3) * (v ? 1.56 : 2.85), y = v ? .9 : .7; R3.forEach((n, i) => { const q = b * app(t, b3 + .1 + i * .12); TEN.tuile(n, X(i), y, c, q); D.big('+' + (i + 1), X(i), y - c * .95, v ? .62 : .8, q * app(t, T1.effective + i * .15), { c: '#c2261e', note: false }); }); D.arrow(X(0) - c * .4, y - c * 1.75, X(6) + c * .4, y - c * 1.75, b * app(t, T1.augmente), '#c2261e', .13, seg(t, T1.augmente - .2, T1.augmente + 1)); lab(_('charge effective', 'effective charge'), 0, y + c * 1.05, b * app(t, T1.effective), P_.rouge, .54); }
    },

    2(t) {
      const v = D.v, s = SC[2].t0, b1 = dbt(2, 1), b2 = dbt(2, 2), a = fen(t, s, b1), b = fen(t, b1, b2), c = fen(t, b2);
      if (a > 0) {
        const k = v ? .54 : 1.08, gap = v ? .16 : .32, r = n => RAYON_COV[St.Z(n)] / 100 * k, W = R3.reduce((q, n) => q + 2 * r(n) + gap, -gap), y = v ? .6 : .5; let x = -W / 2;
        R3.forEach((n, i) => { const m = x + r(n), q = a * app(t, i ? T2.retrecit - .7 + i * .13 : s + .7); D.ball(ATOMES[n] || St.BLOC.p, m, y, r(n), q, n, { ts: Math.min(.8, .42 / r(n) + .3) }); D.big('+' + (11 + i), m, y - (v ? 1.75 : 2.7), v ? .48 : .56, q, { c: '#c2261e', note: false }); x += 2 * r(n) + gap; });
        lab(_('protons', 'protons'), 0, y - (v ? 2.7 : 3.75), a * app(t, s + .9), P_.rouge, .46); lab(_('même couche externe', 'same outer shell'), 0, y + (v ? 2.6 : 3.0), a * app(t, T2.retrecit - 1.6), P_.bleu, .5);
      }
      if (b > 0) {
        const N = v ? ['Li', 'Na', 'K'] : ['Li', 'Na', 'K', 'Rb'], CC = { Li: [2, 1], Na: [2, 8, 1], K: [2, 8, 8, 1], Rb: [2, 8, 18, 8, 1] }, k = v ? .98 : 1.32, gap = .4, r = n => RAYON_COV[St.Z(n)] / 100 * k, W = N.reduce((q, n) => q + 2 * r(n) + gap, -gap), y = v ? .6 : .45; let x = -W / 2;
        N.forEach((n, i) => { const m = x + r(n), q = b * app(t, b1 + .3 + i * (T2.grossit - b1 - .2) / N.length); TEN.coquille(m, y, CC[n], r(n), t, q, { rn: .36, nom: n, re: v ? .11 : .13, v: .5 }); D.big(_(CC[n].length + ' couches', CC[n].length + ' shells'), m, y - r('Rb') - .45, v ? .44 : .5, q * app(t, T2.couche + .1), { note: false, w: 650 }); x += 2 * r(n) + gap; });
      }
      if (c > 0) {
        const q = v ? .605 : .96, y = v ? .6 : .15, P = St.tableau(0, y, q, { al: c, f: false, couleur: z => TEN.col('rayon', z), marque: [55, 2], mal: 0 }), g = app(t, T2.gauche), d = app(t, T2.droite); D.cadreDe(...P(55), q, q, c * g); D.cadreDe(...P(2), q, q, c * d);
        const [x5, y5] = P(55), [xh, yh] = P(2); lab(_('les plus gros', 'the largest'), v ? -3.0 : x5 + 1.6, v ? y5 - 1.9 : y5 - 2.0, c * g, P_.bleu, .5); lab(_('les plus petits', 'the smallest'), v ? 3.0 : xh - 3.0, v ? yh + 1.3 : yh, c * d, '#ffffff', .5);
      }
    },

    3(t) {
      const v = D.v, s = SC[3].t0, b1 = dbt(3, 1), b2 = dbt(3, 2), a = fen(t, s, b2), b = fen(t, b2), k = v ? .88 : 1.32;
      const change = (x, y, n, ion, r0, r1, col, m, qs, ne, al) => {
        if (al < .01) return; const q = seg(t, m, m + 1.1), r = L(r0, r1, q) * k / 100, R0 = r0 * k / 100; if (q > .02 && r1 < r0) D.ligne(Array.from({ length: 49 }, (_, i) => [x + R0 * Math.cos(i * Math.PI / 24), y + R0 * Math.sin(i * Math.PI / 24)]), '#8a93a8', .05, al * q, { tirets: 1 });
        D.ball(col, x, y, r, al, q > .5 ? ion : n, { ts: v ? .52 : .46 }); if (r1 > r0) D.ligne(Array.from({ length: 49 }, (_, i) => [x + R0 * Math.cos(i * Math.PI / 24), y + R0 * Math.sin(i * Math.PI / 24)]), '#5b6376', .05, al * q, { tirets: 1 });
        for (let i = 0; i < ne; i++) { const u = ne === 3 ? [2.5, .75, 1.6][i] : [2.4, .75][i], d = qs > 0 ? L(R0 * .9, R0 + 2.4, seg(t, m + i * .12, m + 1.3 + i * .12)) : L(r1 * k / 100 + 2.2, r1 * k / 100 * .8, seg(t, m - .6 + i * .12, m + .5 + i * .12)), f = qs > 0 ? 1 - seg(t, m + 1.0, m + 1.6) : seg(t, m - .7, m - .4) * (1 - seg(t, m + .4, m + .7)); St.e(x + d * Math.cos(u), y + d * Math.sin(u) * .8, al * f * (t > m - .8 ? 1 : 0), .16); }
        D.mots([[pm(r0), q > .5 ? '#8a93a8' : INK, 650], ...(q > .5 ? [['  →  ', '#8a93a8', 600], [pm(r1), '#c2261e', 750]] : [])], x, y - (v ? 2.15 : 3.15), v ? .52 : .62, al);
      };
      change(v ? 0 : -5.2, v ? 3.0 : .5, 'Al', 'Al³⁺', 118, 68, '#a9b4c8', T3.petit - 1.0, 1, 3, a * app(t, s + .3)); change(v ? 0 : 5.2, v ? -2.1 : .5, 'S', 'S²⁻', 104, 170, ATOMES.S, T3.gros - 1.0, -1, 2, a * app(t, b1 + .1));
      if (b > 0) { const N = [['O²⁻', 140, 8, ATOMES.O], ['F⁻', 133, 9, '#5fcf4a'], ['Na⁺', 102, 11, ATOMES.Na], ['Mg²⁺', 72, 12, ATOMES.Mg]], z = v ? 1.02 : 1.7, gap = v ? .38 : .9, W = N.reduce((q, n) => q + 2 * n[1] / 100 * z + gap, -gap), y = v ? .8 : .6; let x = -W / 2; N.forEach(([n, r, p, c], i) => { const R = r / 100 * z, q = b * app(t, b2 + .15 + i * .2); D.ball(c, x + R, y, R, q, n, { ts: v ? .56 : .5 }); D.big(p + (v ? ' p⁺' : ' protons'), x + R, y - (v ? 2.1 : 3.0), v ? .44 : .56, q * app(t, T3.serre - 1.4), { c: '#c2261e', note: false }); x += 2 * R + gap; }); lab(_('10 électrons chacun', '10 electrons each'), 0, y + (v ? 2.7 : 3.1), b * app(t, T3.dix), P_.or, .52); }
    },

    4(t) {
      const v = D.v, s = SC[4].t0, b1 = dbt(4, 1), b3 = dbt(4, 3), a = fen(t, s, b1), b = fen(t, b1);
      if (a > 0) { const x = v ? -1.0 : -2.6, y = v ? .3 : .1, R = v ? 2.9 : 3.1, k = seg(t, T4.arrache - .1, T4.arrache + 1.6), u = .5; St.couches(x, y, [2, 8], R / 3, R / 3, t, a, { v: .7, re: .15 }); D.ligne(Array.from({ length: 61 }, (_, i) => [x + R * Math.cos(i * Math.PI / 30), y + R * Math.sin(i * Math.PI / 30)]), '#9aa6c4', .045, a * (1 - .75 * k)); D.ball('#e2483a', x, y, .44, a, '+11', { tc: '#fff' }); const p = [x + R * Math.cos(u), y + R * Math.sin(u)], q = [p[0] + (v ? 2.2 : 5.2) * k, p[1] + (v ? 2.4 : 1.6) * k]; const ph = seg(t, T4.ionisation - .3, T4.arrache - .1); if (ph < 1) St.photon(L(v ? 5.4 : 10, p[0] + .9, ph), L(v ? -2.6 : -2.2, p[1] - .6, ph), 2.55, '#d8481a', a * bump(ph, -.05, 1.05), { l: 2.2 }); St.e(...q, a * (1 - .0 * k), .2); lab(_('énergie d’ionisation', 'ionization energy'), v ? .6 : 6.4, v ? -4.4 : -2.4, a * app(t, T4.ionisation), P_.rouge, .52); if (k > .6) D.big('Na⁺', x, y - R - .55, .7, a * seg(k, .6, 1), { note: false }); }
      if (b > 0) {
        const G = D.graphe(v ? { x: .75, y: .5, w: 8.8, h: 7.6, xmin: 0, xmax: 20.5, ymin: 0, ymax: 2600, ys: [0, 1000, 2000], xs: [2, 10, 18], xt: _('numéro atomique', 'atomic number'), yt: 'kJ/mol', size: .40 } : { x: .4, y: .35, w: 18, h: 6.0, xmin: 0, xmax: 20.5, ymin: 0, ymax: 2600, ys: [0, 500, 1000, 1500, 2000, 2500], xs: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20], xt: _('numéro atomique', 'atomic number'), yt: _('énergie d’ionisation (kJ/mol)', 'ionization energy (kJ/mol)'), size: .40 }); G.axes(b);
        const n = L(1, 20, lin(t, b1 + .2, T4.alcalin + .4)), P = IONISATION.slice(1, 21).map((q, i) => [i + 1, q]); G.trace(P, '#8a93a8', n, b, { w: .07 }); P.forEach(([z, e]) => { const q = b * app(t, 0) * cl((n - z) * 3 + 1), g = [2, 10, 18].includes(z), m = [3, 11, 19].includes(z), kg = g ? app(t, T4.noble) : m ? app(t, T4.alcalin) : 0, c = g ? '#d8481a' : m ? '#1f55e0' : '#5b6376', r = (v ? .12 : .16) * (1 + .5 * kg); D.ball(c, ...G.P(z, e), r, q); const [X, Y] = G.P(z, e); if (!v || g || m) D.big(SYMBOLES[z - 1], X + (z === 2 ? .62 : 0), Y + (m ? -.45 : z === 2 ? .05 : .45), v ? .46 : .44, q * (g || m ? 1 : .8), { c: g || m ? c : '#5b6376', note: false }); });
        const e = app(t, T4.baissent); if (e > 0) for (const [i, z0, z1, d] of [[0, 2, 10, 1.25], [1, 10, 18, .6]]) { const p = G.P(z0, IONISATION[z0]), q = G.P(z1, IONISATION[z1]); D.arrow(p[0] + d, p[1] - (i ? 0 : .06), q[0] - .5, q[1] + .22, b * e, '#d8481a', .11, seg(t, T4.baissent - .2 + i * .7, T4.baissent + .6 + i * .7)); }
        lab(_('gaz nobles', 'noble gases'), v ? 3.6 : 4.6, v ? 3.4 : 2.6, b * app(t, T4.noble) * (1 - e), P_.rouge, .48); lab(_('métaux alcalins', 'alkali metals'), v ? -1.0 : 4.6, v ? -2.95 : -2.2, b * app(t, T4.alcalin), P_.bleu, .48);
      }
    },

    5(t) {
      const v = D.v, s = SC[5].t0, b1 = dbt(5, 1), b2 = dbt(5, 2), al = fen(t, s), N = ['Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'], G = D.graphe(v ? { x: .7, y: 2.6, w: 8.6, h: 4.3, xmin: 2.5, xmax: 10.5, ymin: 0, ymax: 2300, ys: [0, 1000, 2000], yt: 'kJ/mol', size: .40 } : { x: -4.7, y: -.15, w: 9.6, h: 6.2, xmin: 2.5, xmax: 10.5, ymin: 0, ymax: 2300, ys: [0, 500, 1000, 1500, 2000], yt: 'kJ/mol', size: .40 });
      G.axes(al); const P = N.map((n, i) => [i + 3, IONISATION[i + 3]]); G.trace(P, '#8a93a8', L(3, 10, seg(t, s + .3, T5.baisses)), al, { w: .08 }); const kb = app(t, T5.baisses), k1 = app(t, b1 + .1) * (1 - app(t, b2)), k2 = app(t, b2 + .1);
      for (const [i, k] of [[1, Math.max(kb * (t < b1 ? 1 : 0), k1)], [4, Math.max(kb * (t < b1 ? 1 : 0), k2)]]) D.ligne([G.P(...P[i]), G.P(...P[i + 1])], '#d8481a', .16, al * k);
      P.forEach(([z, e], i) => { const [x, y] = G.P(z, e); D.ball([2, 5].includes(i) ? '#d8481a' : '#5b6376', x, y, v ? .15 : .18, al * app(t, s + .4 + i * .15)); D.big(N[i], x, y + ([2, 5].includes(i) ? -.5 : .5), .48, al * app(t, s + .4 + i * .15), { c: [2, 5].includes(i) ? '#c2261e' : INK, note: false }); });
      const X = v ? 0 : 6.0, C = v ? 1.05 : 1.15, bloc = (x, y, n, s2, p2, k, j, mp, ms) => { if (k < .01) return; D.big(n, x, y + (v ? 1.35 : 1.6) + C * .9, v ? .7 : .8, k, { note: false }); St.cases(x + .2, y + C * .75, 3, p2, { c: C, nom: '2p', cote: 1, al: k, jaune: j && (i => j[0] === 'p' && j[1].includes(i) ? mp : 0) }); St.cases(x + .2 - C, y - C * .75, 1, s2, { c: C, nom: '2s', cote: 1, al: k, jaune: j && (() => j[0] === 's' ? ms : 0) }); };
      /* the two neighbours side by side */
      const x1 = v ? -2.7 : 3.2, x2 = v ? 2.9 : 8.9, y = v ? -3.2 : -.6;
      if (k1 > 0) { bloc(x1, y, 'Be', ['↑↓'], ['', '', ''], al * k1, ['s'], 0, app(t, T5.deuxs)); bloc(x2, y, 'B', ['↑↓'], ['↑', '', ''], al * k1, ['p', [0]], app(t, T5.deuxp), 0); }
      if (k2 > 0) { bloc(x1, y, 'N', ['↑↓'], ['↑', '↑', '↑'], al * k2); bloc(x2, y, 'O', ['↑↓'], ['↑↓', '↑', '↑'], al * k2, ['p', [0]], app(t, T5.case), 0); }
    },

    6(t) {
      const v = D.v, s = SC[6].t0, b1 = dbt(6, 1), b2 = dbt(6, 2), a = fen(t, s, b2), b = fen(t, b2), ax = v ? -2.4 : -6.0, ay = v ? 3.1 : 0, R = v ? 2.2 : 3.3, H = v ? 5.0 : 6.4, y0 = v ? -4.6 : -3.4, x0 = v ? 0 : 5.4;
      const scene = (al, nom, C, E, M, col, ion) => {
        if (al < .01) return; const n = E.length, k = M.map(m => seg(t, m - .2, m + .9)), parti = k.reduce((q, w) => q + (w > .02 ? 1 : 0), 0), CC = [...C]; let r = parti; while (r-- > 0) { let i = CC.length - 1; while (i > 0 && !CC[i]) i--; CC[i]--; }
        for (let i = 0; i < 3; i++) { const rr = R * (i + 1) / 3, vide = CC[i] === 0; D.ligne(Array.from({ length: 61 }, (_, j) => [ax + rr * Math.cos(j * Math.PI / 30), ay + rr * Math.sin(j * Math.PI / 30)]), '#9aa6c4', .045, al * (vide ? .25 : 1)); for (let j = 0; j < CC[i]; j++) { const w = j / Math.max(1, C[i]) * 6.2832 + t * .7 / (i + 1) + i; St.e(ax + rr * Math.cos(w), ay + rr * Math.sin(w), al, .14); } } D.ball('#e2483a', ax, ay, v ? .42 : .5, al, nom, { tc: '#fff' });
        k.forEach((q, i) => { if (q <= .02 || q >= .99) return; const rr = R * (i < C[2] ? 3 : 2) / 3, w = .6 - i * .35; St.e(ax + (rr + q * (v ? 3.4 : 3.6)) * Math.cos(w), ay + (rr + q * 3) * Math.sin(w), al * (1 - seg(q, .7, 1)), .17); });
        const w = v ? 1.9 : 2.1, X = i => x0 + (i - (n - 1) / 2) * (v ? 3.2 : 3.4); D.ligne([[X(0) - w, y0], [X(n - 1) + w, y0]], INK, .06, al); E.forEach((e, i) => { const h = e / 7733 * H * k[i], c = i < C[2] ? col : '#c2261e'; D.plaque(X(i), y0 + h / 2, w, Math.max(.02, h), c, al * (k[i] > .01 ? 1 : 0), .06); D.big(String(e).replace(/^(\d)(\d{3})$/, '$1$2'), X(i), y0 + h + .42, .54, al * app(t, M[i] + .5), { note: false }); D.big(['1ᵉʳ', '2ᵉ', '3ᵉ'][i] && _(['1^er^', '2^e^', '3^e^'][i], ['1st', '2nd', '3rd'][i]), X(i), y0 - .5, .50, al, { note: false, w: 600 }); });
      };
      scene(a, 'Mg', [2, 8, 2], [738, 1451, 7733], [dbt(6, 0) + 1.4, T6.premier + .4, T6.sept - .4], '#f0a732'); scene(b, 'Na', [2, 8, 1], [496, 4562], [b2 + .5, T6.saut], '#a27cf0');
      lab('kJ/mol', v ? 3.6 : x0, v ? 4.9 : 3.9, Math.max(a, b), '#ffffff', .42); lab(_('couche interne', 'inner shell'), v ? 3.0 : ax, v ? 2.6 : -4.0, a * app(t, T6.interne), P_.rouge, .5); lab(_('1 électron de valence', '1 valence electron'), v ? 2.6 : ax, v ? 2.6 : -4.0, b * app(t, T6.valence), P_.violet, .5);
    },

    7(t) {
      const v = D.v, s = SC[7].t0, b1 = dbt(7, 1), b2 = dbt(7, 2), a = fen(t, s, b1), b = fen(t, b1, b2), c = fen(t, b2);
      if (a > 0) { const x = v ? -.6 : -2.5, y = v ? .4 : 0, R = v ? 2.9 : 3.2, k = seg(t, T7.gagne - 1.0, T7.gagne + .4), q = app(t, T7.gagne + .4, .3); TEN.coquille(x, y, [2, 8, 7], R, t, a, { rn: .46, nom: '+17', re: .15, v: .5 }); const w = 7 / 7 * 6.2832 + t * .5 / 3 + 2 - .45, p = [x + R * Math.cos(w), y + R * Math.sin(w)]; if (k > 0) St.e(L(v ? 5.0 : 9.6, p[0], k), L(v ? 4.6 : 3.4, p[1], k), a * seg(k, 0, .1), .19); const f = seg(t, T7.gagne + .5, T7.gagne + 2.3); if (f > 0 && f < 1) St.photon(x + R + f * (v ? 2 : 6), y - 1 - f * 1.5, -.25, '#d8481a', a * bump(f, 0, 1), { l: 2.4 }); D.big(q > .5 ? 'Cl⁻' : 'Cl', x, y - R - .6, .74, a, { note: false }); lab('−349 kJ/mol', v ? 1.8 : 5.6, v ? -4.6 : -2.7, a * app(t, T7.gagne + 1.3), P_.rouge, .56); }
      if (b > 0) { const y = v ? .5 : .2, z = v ? 1.0 : 1.35, xh = -2.45 * z, xc = 1.35 * z, k = app(t, T7.electroneg + .4, .9); Ch.nuage(0, 20, 0, 0); const g = D.g; [['#ffb3ab', xc, 2.9], ['#b9ccff', xh, 1.7]].forEach(([q, x, r]) => { const h = g.createRadialGradient(D.X(x), D.Y(y), 0, D.X(x), D.Y(y), r * z * D.u); h.addColorStop(0, q); h.addColorStop(1, 'rgba(255,255,255,0)'); g.globalAlpha = b * app(t, T7.liaison, .8); g.fillStyle = h; g.beginPath(); g.arc(D.X(x), D.Y(y), r * z * D.u, 0, 7); g.fill(); g.globalAlpha = 1; }); D.ball(ATOMES.H, xh, y, .9 * z, b, 'H', { ts: .7 }); D.ball(ATOMES.Cl, xc, y, 1.65 * z, b, 'Cl', { ts: .55, tc: '#fff' }); const xe = L((xh + .9 * z + xc - 1.65 * z) / 2, xc - 1.65 * z - .22, k); for (const q of [-1, 1]) St.e(xe, y + q * .3, b, .2); D.big('2,2'.replace(',', LG === 'en' ? '.' : ','), xh, y - 2.6 * z, .8, b * app(t, T7.electroneg), { c: '#1f55e0', note: false }); D.big('3,2'.replace(',', LG === 'en' ? '.' : ','), xc, y - 2.6 * z, .8, b * app(t, T7.electroneg), { c: '#c2261e', note: false }); lab(_('électrons de la liaison', 'bonding electrons'), xe, y + 2.45 * z, b * app(t, T7.liaison), P_.or, .48); D.ligne([[xe, y + 2.1 * z], [xe, y + .65]], INK, .05, b * app(t, T7.liaison)); }
      if (c > 0) { const q = v ? .605 : .96, y = v ? .6 : -.35, P = St.tableau(0, y, q, { al: c, f: false, couleur: z => TEN.col('en', z) }), [x, Y] = P(9); D.cadreDe(x, Y, q, q, c * app(t, T7.fluor)); lab(_('fluor : 4,0', 'fluorine: 4.0'), v ? 1.8 : x - 4.6, v ? Y + 2.0 : Y + 1.0, c * app(t, T7.fluor), P_.vert, .54); const k = app(t, T7.gauche); D.arrow(x - .9 * q, Y - .7 * q, P(55)[0] + 1.2 * q, P(55)[1] + .6 * q, c * k, '#0f5c38', .16, seg(t, T7.gauche - 1.2, T7.gauche + .4)); }
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, b1 = dbt('bilan', 1), a = fen(t, s, b1), b = fen(t, b1);
      if (a > 0) { const q = v ? .60 : .93, y = v ? .5 : -.3, P = St.tableau(0, y, q, { al: a, f: false, couleur: z => melange('#eef1f7', TEN.col('ion', z), app(t, TB.electrons)) }), p = P(55), h = P(9); D.arrow(p[0] + q, p[1] + .5 * q, h[0] - q, h[1] - .5 * q, a * app(t, TB.petits), '#7a2fb8', .18, seg(t, s + .6, TB.petits)); if (!v) { D.ball('#8d97ab', p[0] - 1.6, p[1] + .4, 1.0, a * app(t, s + .6)); D.ball('#8d97ab', h[0] + 2.7, h[1] + .4, .36, a * app(t, TB.petits)); } lab(_('plus petits, électrons mieux retenus', 'smaller, electrons held better'), v ? 0 : 0, v ? 3.9 : 3.75, a * app(t, TB.electrons), P_.violet, v ? .42 : .5); }
      if (b > 0) { const h = v ? 4.6 : 4.8, y0 = v ? -4.3 : -3.2, X = bechers(t, b1 - 1, b, v, y0, h), yt = v ? 3.4 : 3.1; for (const [x, n, m, e] of [[-X, 'Na', TB.un, 1], [X, 'Mg', TB.deux, 2]]) { D.big(n, x - (v ? 1.1 : 1.3), yt, .95, b, { note: false }); const k = seg(t, m - .2, m + 1.0); for (let i = 0; i < e; i++) St.e(x + (v ? .1 : .1) + i * .62 + (n === 'Na' ? k * .9 : k * .25), yt + (n === 'Na' ? k * .5 : k * .1), b * app(t, b1 + .2), .24); } lab('496 kJ/mol', -X, y0 - .8, b * app(t, TB.un), P_.violet, .46); lab('738 + 1451 kJ/mol', X, y0 - .8, b * app(t, TB.deux), P_.vert, .46); }
    }
  };
}
const PLANCHES = {};
