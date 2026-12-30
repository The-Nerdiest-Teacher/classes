/* what this film shares with its activities */
const HY = {
  n: s => Me.ecris(s), EAU: '#a9d8f8', SEL: '#e6e8e1', NOIR: '#3a383c',
  /* colour of the copper(II) sulfate: k = 0 hydrate, 1 anhydrous */
  c: k => melange('#3b8fe0', '#f1f2ec', k),
  /* the crystal from inside, around one unit: Cu²⁺ on the left, SO₄²⁻ on the right and its five waters. (x, y) = middle of that unit, u = size (Cu to S = 2.1 u). o.eau = opacity of the waters, o.fond = opacity of the units around, o.nb = 0 to 5: the waters of the middle unit get their number, o.part = 0 to 1: the waters leave upwards */
  cristal(x, y, u, t, al = 1, o = {}) {
    if (al < .01) return; const X0 = x - 1.05 * u, fond = o.fond ?? 1, W = [[-.80, .82], [.80, .82], [-.80, -.82], [.80, -.82], [2.1, 1.12]];
    for (const passe of [0, 1]) for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) {
      const c = !i && !j, cx = X0 + (4.2 * i + 2.1 * Math.abs(j % 2)) * u, cy = y + 2.2 * j * u, a = al * (c ? 1 : fond), sx = cx + 2.1 * u; if (a < .01) continue;
      if (!passe) { Ch.ion('Cu²⁺', cx, cy, .48 * u, a, '#4fa8ea'); for (const [p, q] of [[-.36, .32], [.36, .32], [-.36, -.32], [.36, -.32]]) D.ball('O', sx + p * u, cy + q * u, .28 * u, a, ''); D.ball('S', sx, cy, .33 * u, a, 'S', { ts: .9 }); continue; }
      W.forEach(([p, q], w) => { const r = hasard((i + 3) * 7 + (j + 3) * 31 + w * 5), kw = cl((o.part || 0) * 1.7 - .7 * r), px = cx + (p + .04 * Math.sin(t * 1.7 + r * 6) + .5 * kw * (r - .5)) * u, py = cy + (q + .04 * Math.cos(t * 1.9 + r * 5) + 6.5 * kw * kw) * u, e = a * (o.eau ?? 1) * (1 - seg(kw, .6, .98)); if (e < .01) return; Qu.petit('H₂O', px, py, .74 * u, e, 1.2 * (r - .5) + 3 * kw); if (c && o.nb > w) D.big(String(w + 1), px, py, .44 * u, e * cl(o.nb - w), { w: 800, c: '#ffffff', note: false }); });
    }
  },
  /* a crucible on the balance. g = reading, o.c = colour of the solid, o.plein, o.la = opacity of the crucible */
  pesee(x, y, w, g, al, o = {}) { return Qu.balance(x, y, w, g, al, { d: 2, dessus: P => S3.creuset(P[0], P[1] + .03, w * .40, { al: al * (o.la ?? 1), plein: o.plein ?? 1, c: o.c || HY.c(0) }) }); },
  /* a dropper: (x, y) = its tip, h = height */
  compte(x, y, h, al = 1) { if (al < .01) return; D.ligne([[x, y], [x, y + .2 * h]], '#93a8cc', .055 * h, al); D.ligne([[x, y + .17 * h], [x, y + .68 * h]], '#93a8cc', .13 * h, al); D.ligne([[x, y + .18 * h], [x, y + .67 * h]], '#eef5fd', .095 * h, al); D.ligne([[x, y + .02 * h], [x, y + .2 * h]], '#8ecbf5', .03 * h, al); D.ligne([[x, y + .18 * h], [x, y + .46 * h]], '#8ecbf5', .085 * h, al); D.plaque(x, y + .84 * h, .18 * h, .36 * h, '#b8423a', al, .085 * h); D.plaque(x - .035 * h, y + .86 * h, .035 * h, .24 * h, '#e79088', al, .02 * h); },
  /* warm air above a hot solid: three waves */
  chaleur(x, y, w, h, t, al = 1) { if (al < .01) return; for (let i = -1; i < 2; i++) { const P = Array.from({ length: 13 }, (_, k) => [x + i * w / 2.6 + .07 * w * Math.sin(k * .95 + t * 4 + i), y + k / 12 * h]); D.ligne(D.lisse(P, 3), '#e2622a', .075 * w, al * (.7 + .25 * Math.sin(t * 3 + i * 2)), {}); } },
  /* sulfate decomposed or hydrate in a crucible over a flame: grains that jump out */
  grains(x, y, w, t, al = 1, c = '#8fbfe9') { if (al < .01) return; for (let i = 0; i < 9; i++) { const u = mod(t * .75 + i / 9, 1), s = (i % 2 ? 1 : -1) * (.35 + .75 * hasard(i + 3)), X = x + s * w * u, Y = y + (2.5 + 1.3 * hasard(i + 20)) * w * .62 * u - 2.5 * w * u * u; D.ball_([X, Y], .05 * w * (.8 + .5 * hasard(i)), i % 3 ? c : '#f4f6f2', al * seg(u, 0, .08) * (1 - seg(u, .88, 1))); } }
};

function creerFilm({ at, SC, _, LG }) {
  const { lab, vu, sc, tot, ROUGE, BLEU, VERT, OR, GRIS } = S3, blanc = '#ffffff', { n } = HY, dbt = (q, i = 0) => SC[q].beats[i].t0, Cp = '#157a45', Ce = '#1668a8', Cr = '#c2262e', Co = '#b85f00';
  const M_ = (sc_, i, ...noms) => Object.fromEntries(noms.map(q => [q, at(sc_, i, q)])), PC = s => n(s) + (LG === 'en' ? '%' : ' %');
  const formule = (x, y, z, al, k = 1) => D.mots([['CuSO₄', INK, 800], ['·', k > .5 ? Cr : INK, 900], ['5H₂O', Ce, 800]], x, y, z, al);

  return {
    0(t) {
      const v = D.v, a = sc(t, SC[0].t0), m = { ...M_(0, 0, 'cristaux'), ...M_(0, 1, 'cent', 'eau'), ...M_(0, 2, 'ou', 'peser') }, x = v ? 0 : -5.0, y = v ? 1.2 : -2.0, w = v ? 9.0 : 9.6;
      const E = Qu.echantillon('CuSO₄·5H₂O', x, y, w, a * seg(t, SC[0].t0, SC[0].t0 + .4), { g: 100, cm: 11 }) || { haut: y + 2 }; lab(_('sulfate de cuivre(II)', 'copper(II) sulfate'), x, y - (v ? 1.2 : 1.35), a * tot(t, m.cristaux), blanc, v ? .56 : .62); lab('100 g', x, E.haut + .85, a * tot(t, m.cent), blanc, v ? .60 : .68);
      const e = a * seg(t, m.eau - .7, m.eau - .3), xv = v ? -1.6 : 5.6, yv = v ? -5.3 : -3.0, hv = v ? 4.0 : 5.6; Ch.verre('cylindre', xv, yv, hv, { niveau: .62 * lin(t, m.eau - .5, m.eau + .5), couleur: '#8ecbf5', al: e }); lab(_('36 g d’eau', '36 g of water'), v ? 2.0 : xv, v ? yv + 1.7 : yv + hv + .85, a * tot(t, m.eau), BLEU, v ? .58 : .66); D.big('?', v ? 3.9 : .9, v ? 4.6 : .9, v ? 1.6 : 2.2, a * tot(t, m.ou), { w: 800, note: false, c: '#c96a00' });
    },

    1(t) {
      const v = D.v, b1 = dbt(1, 1), b2 = dbt(1, 2), b3 = dbt(1, 3), a = sc(t, SC[1].t0), m = { ...M_(1, 0, 'cristal', 'cu', 'so'), ...M_(1, 1, 'eau', 'places'), ...M_(1, 2, 'cinq'), ...M_(1, 3, 'point') }, g = seg(t, m.cristal - .6, m.cristal);
      const xc = v ? 0 : L(0, -6.6, g), yc = v ? L(-1.0, -5.15, g) : -2.3, wc = v ? L(8.4, 4.2, g) : L(9.6, 6.0, g), X = v ? 0 : 2.5, Y = v ? .45 : .1, R = v ? 3.65 : 3.8, u = v ? .98 : 1.12, X0 = X - 1.05 * u, f = L(1, .20, seg(t, b2 - .1, b2 + .5));
      Qu.echantillon('CuSO₄·5H₂O', xc, yc, wc, a, { g: 60, cm: 10 }); D.loupe([xc + .2 * wc, yc + .16 * wc], X, Y, R, a * g, () => HY.cristal(0, 0, u, t, 1, { eau: seg(t, m.eau - .4, m.eau + .2), fond: f, nb: 5 * lin(t, m.cinq - .5, m.cinq + .9) }), { bg: '#e6f1fd' });
      const N = (s, x, y, p, k, bg) => D.nom(s, x, y, p, { al: a * tot(t, k) * (1 - seg(t, b2 - .2, b2 + .1)), size: v ? .44 : .54, bg });
      N(_('ion cuivre(II)', 'copper(II) ion'), v ? -3.6 : 8.4, v ? -3.9 : 3.0, v ? [X0 - .25, Y - .42] : [X0 + 2.1 * u + .5, Y + 2.2 * u + .1], m.cu, BLEU); N(_('ion sulfate', 'sulfate ion'), v ? 3.9 : 8.6, v ? -3.9 : .5, v ? [X0 + 2.1 * u + .3, Y - .5] : [X0 + 2.1 * u + .65, Y + .05], m.so, OR); N(_('molécule d’eau', 'water molecule'), v ? .25 : 8.4, v ? -3.9 : -2.3, v ? [X0 + 1.3 * u, Y - 3.02 * u - .2] : [X0 + 2.9 * u + .3, Y - 1.38 * u], m.eau, blanc);
      const q = a * tot(t, m.point - .5), xf = v ? 0 : -6.6, yf = v ? 4.95 : 2.6; if (q > 0) { formule(xf, yf, v ? .86 : 1.0, q, t > m.point ? 1 : 0); lab(_('un sel et son eau', 'a salt and its water'), xf, yf - (v ? 8.85 : 1.35), a * tot(t, m.point + .5), blanc, v ? .50 : .56); }
      lab(_('5 molécules d’eau pour 1 CuSO₄', '5 water molecules for 1 CuSO₄'), v ? 0 : X, v ? -3.9 : -3.75, a * vu(t, m.cinq + .6, v ? m.point : undefined), BLEU, v ? .46 : .52);
    },

    2(t) {
      const v = D.v, b1 = dbt(2, 1), b2 = dbt(2, 2), b3 = dbt(2, 3), a = sc(t, SC[2].t0, b2), c = sc(t, b2), m = { ...M_(2, 0, 'chauffe', 'vapeur'), ...M_(2, 1, 'palit', 'anhydre'), ...M_(2, 2, 'gouttes'), ...M_(2, 3, 'bleu', 'chaud') };
      if (a > 0) {
        const k = lin(t, m.vapeur - .6, m.anhydre - .2), kc = lin(t, m.palit - .4, m.anhydre), xb = v ? -2.9 : -6.4, yb = v ? -5.3 : -3.7, h = v ? 2.9 : 3.3, P = Qu.chauffe(xb, yb, h, t, { al: a, feu: seg(t, m.chauffe - .3, m.chauffe + .2), air: 1, plein: 1, c: HY.c(kc) }), top = P[1] + P[2] * .78, ks = a * seg(t, m.vapeur - .9, m.vapeur - .2) * (1 - seg(t, m.anhydre - .1, m.anhydre + .8)); S3.fumee(xb, top + .1, v ? 2.6 : 2.7, t, '#b9cbe2', ks, { n: 8, w: 1.3 });
        const X = v ? .9 : 3.0, Y = v ? 2.2 : .25, R = v ? 3.2 : 3.6; D.loupe([xb + .5, top], X, Y, R, a, () => HY.cristal(0, 0, v ? .88 : 1.05, t, 1, { part: k }), { bg: melange('#dbeafc', '#f7f7f2', kc) });
        D.nom(_('vapeur d’eau', 'water vapour'), v ? 2.6 : -2.9, v ? -2.3 : 3.3, v ? [xb + .5, top + .7] : [xb + .5, top + 1.2], { al: a * tot(t, m.vapeur) * (1 - seg(t, m.anhydre - .1, m.anhydre + .3)), size: v ? .48 : .56, bg: blanc }); lab(_('sel anhydre : CuSO₄', 'anhydrous salt: CuSO₄'), v ? 2.2 : X, v ? -3.9 : -3.55, a * tot(t, m.anhydre), VERT, v ? .50 : .60);
      }
      if (c > 0) {
        const x = v ? 0 : -5.4, y = v ? -5.1 : -2.5, w = v ? 5.6 : 6.2, H = v ? 1.55 : 1.75, kb = ez(lin(t, b3 - .1, m.bleu + .7)); Qu.vase('verre', x, y, w * 1.35, c); S3.poudre(x, y + .02, w, H, HY.c(1), c); if (kb > .01) S3.poudre(x, y + .02, w * L(.12, 1, kb), H * L(.35, 1, kb), HY.c(1 - .92 * Math.min(1, kb * 1.4)), c);
        const yt = v ? -2.1 : 1.0, hc = v ? 2.1 : 2.7, go = seg(t, m.gouttes - .4, m.gouttes - .1) * (1 - seg(t, m.chaud - .2, m.chaud)); HY.compte(x, yt, hc, c); const ch = yt - (y + H); for (const i of [0, 1]) { const u = mod(t * .9 + i / 2, 1); Ch.goutte(x, yt - .1 - ch * u * u, .13, '#8ecbf5', c * go * (u < .93 ? 1 : 0)); }
        const X = v ? 0 : 3.9, Y = v ? 2.9 : .1, R = v ? 2.55 : 3.6; D.loupe([x + (v ? .6 : 1.4), y + H * .6], X, Y, R, c, () => HY.cristal(0, 0, v ? .76 : 1.05, t, 1, { part: 1 - lin(t, b3, m.bleu + .8) }), { bg: melange('#f7f7f2', '#dbeafc', kb) });
        HY.chaleur(x - (v ? 2.1 : 2.3), y + H + .15, 1.3, 1.1, t, c * seg(t, m.chaud - .3, m.chaud)); HY.chaleur(x + (v ? 2.1 : 2.3), y + H + .15, 1.3, 1.1, t, c * seg(t, m.chaud - .3, m.chaud)); lab(_('chaud', 'hot'), v ? 3.6 : -2.2, v ? -1.5 : 1.35, c * tot(t, m.chaud), OR, v ? .52 : .60); D.nom(_('gouttes d’eau', 'drops of water'), v ? -3.4 : -8.8, v ? -1.7 : 2.9, [x - .1, v ? yt - .35 : yt - .3], { al: c * vu(t, m.gouttes, b3), size: v ? .46 : .54, bg: blanc });
      }
    },

    3(t) {
      const v = D.v, b1 = dbt(3, 1), b2 = dbt(3, 2), b3 = dbt(3, 3), a = sc(t, SC[3].t0), m = { ...M_(3, 0, 'vide', 'cristaux'), ...M_(3, 1, 'chauffe', 'froid', 'un'), ...M_(3, 2, 'baisse', 'deux', 'trois'), ...M_(3, 3, 'rien', 'cste') };
      const T = [[b1 + .05, m.un - .3, m.chauffe - .3, m.froid - .1], [b2 + .05, m.deux - .3, b2 + .2, m.deux - .7], [m.deux + .45, m.trois - .25, m.deux + .5, m.trois - .5], [b3 + .05, m.rien - .3, b3 + .2, m.rien - .8]], sur = Math.max(0, ...T.map(([p, q]) => seg(t, p, p + .25) * (1 - seg(t, q - .25, q)))), feu = Math.max(0, ...T.map(([, , p, q]) => seg(t, p, p + .2) * (1 - seg(t, q - .2, q))));
      const kc = .70 * lin(t, m.chauffe, m.froid) + .27 * lin(t, b2 + .2, m.deux - .5) + .03 * lin(t, m.deux + .5, m.trois - .4), g = t < m.vide - .1 ? 0 : t < m.cristaux - .1 ? 25.40 : t < m.un - .5 ? 28.40 : t < m.deux - .5 ? 27.61 : t < m.trois - .4 ? 27.34 : 27.32, plein = seg(t, m.cristaux - .5, m.cristaux - .1);
      const xb = v ? -3.5 : -8.3, yb = v ? 1.0 : -3.2, h = v ? 2.6 : 3.0; S3.bunsen(xb, yb, h * .62, t, { al: a, feu, air: 1, hf: h * .42 }); S3.trepied(xb, yb, h * 1.02, h, a, { toile: 0 }); D.ligne([[xb - .36 * h, yb + h * 1.035], [xb + .36 * h, yb + h * 1.035]], '#d9cdbb', .035 * h, a); if (sur > .01) S3.creuset(xb, yb + h * 1.05, h * .62, { al: a * sur, plein: 1, c: HY.c(kc) }); S3.fumee(xb, yb + h * 1.55, v ? 1.2 : 1.8, t, '#b9cbe2', a * feu * .8 * (1 - kc * .8), { n: 6, w: .8 });
      const xp = v ? 2.0 : -3.1, yp = v ? 3.0 : -.6, wp = v ? 5.4 : 5.8; HY.pesee(xp, yp, wp, sur > .5 ? 0 : g, a, { la: seg(t, SC[3].t0 + .1, m.vide - .1) * (1 - sur), plein, c: HY.c(kc) });
      const G = D.graphe({ x: v ? .45 : 6.0, y: v ? -2.55 : .35, w: v ? 8.2 : 7.0, h: v ? 3.5 : 5.2, xmin: 0, xmax: 4.5, ymin: 27, ymax: 28.6, xs: [0, 1, 2, 3, 4], ys: [27, 27.5, 28, 28.5], xt: _('nombre de chauffages', 'number of heatings'), yt: _('masse (g)', 'mass (g)'), fy: q => S3.nb(q, 1), size: v ? .44 : .46 }), ka = a * seg(t, m.cristaux - .2, m.cristaux + .3); G.axes(ka);
      const Q = [[0, 28.40, m.cristaux + .3], [1, 27.61, m.un], [2, 27.34, m.deux], [3, 27.32, m.trois], [4, 27.32, m.rien]], S = v ? .44 : .48; Q.forEach(([i, y, k], j) => { const e = a * tot(t, k), P = G.P(i, y); if (j) { const O = G.P(Q[j - 1][0], Q[j - 1][1]); D.ligne([O, [L(O[0], P[0], lin(t, k - .1, k + .25)), L(O[1], P[1], lin(t, k - .1, k + .25))]], '#7b8bb0', .06, a * seg(t, k - .1, k), { tirets: 1 }); } D.ball_(P, .15, j > 2 ? Cp : '#1f55e0', e); D.big(n(y.toFixed(2).replace('.', ',')), P[0] + (j < 2 ? 1.0 : 0), P[1] + (j < 2 ? .22 : j === 2 ? -.48 : .50), S, e, { w: 750, bg: j < 2 ? 1 : 0, note: j < 2 ? undefined : false, c: j > 2 ? Cp : INK }); });
      const kc_ = a * tot(t, m.cste); if (kc_ > 0) { const P = G.P(3, 27.32), O = G.P(4, 27.32); D.cadreFin((P[0] + O[0]) / 2, P[1] + .22, O[0] - P[0] + 1.5, 1.35, kc_, Cp, .07); lab(_('masse constante', 'constant mass'), v ? 2.2 : 7.4, v ? -1.65 : 1.05, kc_, VERT, v ? .48 : .54); }
    },

    4(t) {
      const v = D.v, b1 = dbt(4, 1), b2 = dbt(4, 2), b3 = dbt(4, 3), a = sc(t, SC[4].t0), m = { ...M_(4, 0, 'hyd', 'eau'), ...M_(4, 1, 'divise'), ...M_(4, 2, 'p'), ...M_(4, 3, 'blanc', 'partie') }, W = v ? 10 : 16, H = v ? 1.6 : 1.8, y = v ? 2.2 : 1.35, k = seg(t, m.eau - .6, m.eau), d = .22 * k, x0 = -W / 2, w1 = .64 * W, S = v ? .54 : .66;
      D.plaque(x0 + w1 / 2 - d, y, w1, H, melange(HY.c(0), HY.SEL, k), a, 0); D.plaque(x0 + w1 + .18 * W + d, y, .36 * W, H, melange(HY.c(0), HY.EAU, k), a, 0); if (k < .5) D.big(_('3,00 g d’hydrate', '3.00 g of hydrate'), 0, y, S * 1.1, a * tot(t, m.hyd) * (1 - 2 * k), { w: 800, note: false, c: '#ffffff' });
      const e = a * seg(k, .5, 1); D.big(v ? n('1,92 g') + _('|de sel anhydre', '|of anhydrous salt') : _('1,92 g de sel anhydre', '1.92 g of anhydrous salt'), x0 + w1 / 2 - d, y, S, e, { w: 700, note: false }); D.big(v ? n('1,08 g') + _('|d’eau', '|of water') : _('1,08 g d’eau', '1.08 g of water'), x0 + w1 + .18 * W + d, y, S, e, { w: 800, note: false, c: '#0f4f80' });
      const yb = y + H / 2 + .35; D.ligne([[x0 - d, yb - .16], [x0 - d, yb], [-x0 + d, yb], [-x0 + d, yb - .16]], '#4a5b86', .07, e); lab(_('3,00 g d’hydrate', '3.00 g of hydrate'), 0, yb + (v ? .75 : .80), e, BLEU, v ? .54 : .60);
      const u = a * seg(t, b1 - .1, b1 + .3); if (u > 0) S3.calc([_('% d’eau =', '% water ='), [_('1,08 <g>', '1.08 <g>'), _('3,00 <g>', '3.00 <g>')], '× ' + PC('100'), '= ' + PC('36,0')], 0, v ? -1.1 : -1.35, v ? .68 : 1.0, u, { barre: seg(t, m.divise + .6, m.divise + 1.2), k: i => i === 1 ? tot(t, m.divise) : i === 3 ? tot(t, m.p) : 1, c: { 0: Cp, 3: Cp }, larg: v ? 10.6 : 18 });
      const f = a * tot(t, m.blanc - .3), yf = v ? -4.1 : -3.35; if (f > 0) { D.big(n('1,08') + ' ÷ ' + n('1,92') + ' = ' + PC('56,3'), v ? -.4 : -.6, yf, v ? .62 : .74, f, { w: 750, note: false, c: Cr }); D.croix(v ? 3.9 : 4.7, yf, v ? .32 : .36, f, Cr); D.cadreFin(x0 + w1 / 2 - d, y, w1 + .16, H + .16, a * tot(t, m.partie), Cr, .09); }
    },

    5(t) {
      const v = D.v, b1 = dbt(5, 1), b2 = dbt(5, 2), b3 = dbt(5, 3), a = sc(t, SC[5].t0), m = { ...M_(5, 0, 'masses'), ...M_(5, 1, 'moles', 'mm'), ...M_(5, 2, 'une', 'r'), ...M_(5, 3, 'entier', 'cinq') }, X = v ? [-2.75, 2.75] : [-6.9, 6.9], y = v ? 3.6 : 1.1, S = v ? .48 : .56, e = a * seg(t, SC[5].t0, SC[5].t0 + .4);
      Qu.vase('verre', X[0], y, v ? 3.9 : 4.6, e); S3.poudre(X[0], y + .02, v ? 2.6 : 3.1, v ? .95 : 1.15, HY.c(1), e); Ch.verre('becher', X[1], y - .1, v ? 1.6 : 2.0, { niveau: .34, couleur: '#8ecbf5', al: e }); lab(_('1,92 g de CuSO₄', '1.92 g of CuSO₄'), X[0], y + (v ? 1.65 : 2.0), a * tot(t, m.masses), blanc, S); lab(_('1,08 g d’eau', '1.08 g of water'), X[1], y + (v ? 2.1 : 2.55), a * tot(t, m.masses), BLEU, S);
      const q = a * seg(t, b1 - .1, b1 + .3), yc = v ? 1.35 : -1.0, C = (A, B, r, x) => S3.calc(v ? [[A, B], '|', '= ' + r] : [[A, B], '= ' + r], x, yc, v ? .54 : .62, q, { barre: seg(t, m.mm, m.mm + .6), k: i => i === 0 ? 1 : tot(t, m.mm + .3), larg: v ? 5.2 : 7.4 }); if (q > 0) { C(n('1,92 <g>'), n('159,62 <g>') + '/mol', n('0,01203 mol'), X[0]); C(n('1,08 <g>'), n('18,02 <g>') + '/mol', n('0,05993 mol'), X[1]); }
      const f = a * seg(t, b2 - .1, b2 + .3), yr = v ? -1.55 : -3.15; if (f > 0) S3.calc([[_('0,05993 mol d’eau', '0.05993 mol of water'), _('0,01203 mol de sel', '0.01203 mol of salt')], '= ' + n('4,98'), '≈ 5'], 0, yr, v ? .56 : .70, f, { k: i => i === 0 ? 1 : i === 1 ? tot(t, m.r) : tot(t, m.cinq), c: { 2: Cp }, larg: v ? 10.4 : 13 });
      const u = v ? .74 : .92, yu = v ? -4.35 : 1.75, k = a * seg(t, m.une - .5, m.une); HY.cristal(0, yu - .1, u, t, k, { fond: 0, nb: 5 * lin(t, m.entier - .3, m.cinq + .1), eau: seg(t, m.r - .4, m.r) }); if (!v) lab(_('1 CuSO₄ et son eau', '1 CuSO₄ and its water'), 0, 3.55, k, blanc, .52);
    },

    6(t) {
      const v = D.v, b1 = dbt(6, 1), b2 = dbt(6, 2), a = sc(t, SC[6].t0), m = { ...M_(6, 0, 'prevoit', 'M'), ...M_(6, 1, 'theo', 'exp'), ...M_(6, 2, 'ecart', 'prevue', 'err'), ...M_(6, 3, 'v', 'petit') }, z = v ? .56 : .66, xL = v ? -3.9 : -9.2, Y = v ? [4.6, 2.5] : [3.05, .95];
      const rang = (i, nom, bg, A, B, r, k0, k1, k2, c) => { const y = Y[i]; lab(nom, v ? xL : -7.6, y, a * k0, bg, v ? .46 : .56); S3.calc([[A, B], '× ' + PC('100'), '= ' + PC(r)], v ? 1.35 : .2, y, z, a * k0, { k: j => j === 0 ? k1 : k2, c: { 2: c }, larg: v ? 7.4 : 11 }); };
      rang(0, _('formule', 'formula'), VERT, n('90,10 g'), n('249,72 g'), '36,1', tot(t, m.prevoit - .3), tot(t, m.prevoit + .4), tot(t, m.theo), Cp); rang(1, _('mesure', 'measured'), BLEU, n('1,08 g'), n('3,00 g'), '36,0', tot(t, m.exp - 1.0), 1, tot(t, m.exp), '#1f55e0');
      const f = a * seg(t, b2 - .2, b2 + .3), W = v ? 9.6 : 15, ya = v ? -.9 : -1.25, XX = q => -W / 2 + (q - 35.8) / .6 * W; if (f > 0) { D.ligne([[-W / 2 - .3, ya], [W / 2 + .3, ya]], INK, .07, f); for (let i = 0; i <= 6; i++) { const q = 35.8 + i / 10; D.ligne([[XX(q), ya - .16], [XX(q), ya + .16]], INK, .06, f); if (!v || i % 2 === 0) D.big(PC(q.toFixed(1).replace('.', ',')), XX(q), ya - .58, v ? .42 : .46, f, { note: false, w: 600 }); } D.ball_([XX(36), ya], .20, '#1f55e0', f); D.ball_([XX(36.1), ya], .20, Cp, f); const e = a * tot(t, m.ecart), h = ya + .55; D.ligne([[XX(36), h - .16], [XX(36), h], [XX(36.1), h], [XX(36.1), h - .16]], Co, .08, e); D.big(_('écart : 0,1', 'difference: 0.1'), XX(36.05), h + .45, v ? .50 : .56, e, { w: 800, note: false, c: Co }); }
      const q = a * tot(t, m.prevue - .4); if (q > 0) S3.calc([_('% d’erreur =', '% error ='), [n('0,1'), n('36,1')], '× ' + PC('100'), '= ' + PC('0,3')], 0, v ? -3.55 : -3.1, v ? .60 : .72, q, { k: i => i === 3 ? tot(t, m.v) : i === 0 ? tot(t, m.err) : 1, c: { 0: Co, 3: Co }, larg: v ? 10.6 : 15 });
    },

    7(t) {
      const v = D.v, b = [0, 1, 2, 3].map(i => dbt(7, i)), a = sc(t, SC[7].t0), m = { ...M_(7, 0, 'assez', 'bas1'), ...M_(7, 1, 'air', 'bas2'), ...M_(7, 2, 'fort', 'haut1'), ...M_(7, 3, 'noir', 'haut2') }, X = v ? [-2.75, 2.75, -2.75, 2.75] : [-7.7, -2.6, 2.6, 7.7], Y = v ? [2.35, 2.35, -3.5, -3.5] : [-.9, -.9, -.9, -.9], w = v ? 1.62 : 2.3, K = [m.assez, m.air, m.fort, m.noir], R = [m.bas1, m.bas2, m.haut1, m.haut2];
      const N = [[_('pas assez chauffé', 'not heated enough'), 0], [_('resté à l’air', 'left in the air'), 0], [_('chauffé trop fort', 'heated too strongly'), 1], [_('le solide noircit', 'the solid turns black'), 1]];
      N.forEach(([s, haut], i) => {
        const x = X[i], y = Y[i], e = a * seg(t, b[i] - (i ? .2 : 0), b[i] + .3), S = v ? .44 : .50; if (e < .01) return;         if (i === 0) { S3.creuset(x, y, w, { al: e, plein: 1, c: HY.c(.45) }); for (let j = 0; j < 3; j++) Qu.petit('H₂O', x + (j - 1) * .34 * w, y + 1.12 * w + .10 * Math.sin(t * 2 + j * 2), .30 * w, e, j); }
        if (i === 1) { Qu.vase('verre', x, y + .05, w * 1.7, e); S3.poudre(x, y + .07, w * 1.15, w * .42, melange(HY.c(1), HY.c(0), .28 * lin(t, m.air, m.bas2)), e); for (let j = 0; j < 4; j++) { const u = mod(t * .35 + j / 4, 1); Qu.petit('H₂O', x + (j - 1.5) * .42 * w, y + (1.75 - 1.2 * u) * w, .28 * w, e * seg(u, 0, .15) * (1 - seg(u, .8, 1)), j + t); } }
        if (i === 2) { const h = w * 1.05; S3.trepied(x, y - .15 * w, w * 1.0, w * .86, e, { toile: 0 }); S3.bunsen(x, y - .15 * w, h * .52, t, { al: e, feu: 1, air: 1, hf: h * .62, tuyau: 0 }); S3.creuset(x, y + .72 * w, w * .78, { al: e, plein: 1, c: HY.c(.5), rouge: .35 }); HY.grains(x, y + 1.35 * w, w, t, e * seg(t, m.fort, m.fort + .3)); }
        if (i === 3) { const kn = lin(t, b[3], m.noir); S3.creuset(x, y, w, { al: e, plein: 1, c: melange(HY.c(1), HY.NOIR, kn) }); S3.fumee(x, y + .85 * w, 1.0 * w, t, '#c9b24e', e * seg(t, m.noir - .2, m.noir + .4), { n: 7, w: .9 }); }
        lab(s, x, y - (v ? .72 : 1.0), e * tot(t, K[i]), blanc, S); const q = e * tot(t, R[i]), yr = y - (v ? 1.62 : 2.3), c = haut ? Co : '#1f55e0', s2 = haut ? _('trop grand', 'too high') : _('trop petit', 'too low'), dx = v ? 1.55 : 1.75; D.arrow(x - dx, yr + (haut ? -.38 : .38), x - dx, yr + (haut ? .38 : -.38), q, c, .13); D.big(s2, x + .25, yr, v ? .54 : .62, q, { w: 800, note: false, c });
      });
    },

    bilan(t) {
      const v = D.v, B = SC.bilan.beats, a = sc(t, SC.bilan.t0), m = { ...M_('bilan', 0, 'fixe'), ...M_('bilan', 1, 'cste', 'perdue'), ...M_('bilan', 2, 'p'), ...M_('bilan', 3, 'moles', 'formule') }, b1 = B[1].t0, b2 = B[2].t0, b3 = B[3].t0;
      const g = seg(t, b1 - .3, b1 + .4), xu = v ? L(0, -2.6, g) : L(0, -7.2, g), yu = v ? L(.6, 3.5, g) : L(.3, 1.2, g), u = v ? L(1.7, .92, g) : L(1.75, 1.08, g); HY.cristal(xu, yu, u, t, a, { fond: 0, nb: 5 * lin(t, m.fixe - .3, m.fixe + .8) });
      if (g > 0) { const x = v ? 2.9 : 0, y = v ? 1.6 : -1.1, h = v ? 2.3 : 2.7, k = lin(t, b1, m.cste); Qu.chauffe(x, y, h, t, { al: a * g, feu: 1 - seg(t, m.cste, m.cste + .4), air: 1, plein: 1, c: HY.c(k) }); S3.fumee(x, y + 1.55 * h, v ? 1.2 : 1.5, t, '#b9cbe2', a * g * (1 - seg(t, m.cste - .2, m.cste + .5)), { n: 6, w: .9 }); lab(_('− 1,08 g', '− 1.08 g'), v ? x : 2.9, v ? y - .65 : 2.0, a * tot(t, m.perdue), BLEU, v ? .50 : .60); }
      const W = v ? 9.6 : 6.6, H = v ? 1.25 : 1.4, xb = v ? 0 : 6.9, yb = v ? -1.35 : .7, e = a * seg(t, b2 - .1, b2 + .3); if (e > 0) { D.plaque(xb - .18 * W, yb, .64 * W, H, HY.SEL, e, 0); D.plaque(xb + .32 * W, yb, .36 * W, H, HY.EAU, e, 0); D.cadreFin(xb, yb, W, H, e, '#8e99ae', .05); D.big(_('sel', 'salt'), xb - .18 * W, yb, .56, e, { w: 650, note: false }); D.big(PC('36,0'), xb + .32 * W, yb, v ? .60 : .54, e * tot(t, m.p), { w: 800, note: false, c: '#0f4f80' }); lab(_('eau', 'water'), xb + .32 * W, yb + H / 2 + .55, e, BLEU, .50); }
      const f = a * seg(t, b3 - .1, b3 + .3); if (f > 0) { S3.calc([[_('moles d’eau', 'moles of water'), _('moles de sel', 'moles of salt')], '≈ 5'], v ? 0 : -3.6, v ? -3.2 : -3.0, v ? .52 : .62, f * tot(t, m.moles), { larg: v ? 8 : 8 }); formule(v ? 0 : 4.6, v ? -5.0 : -3.0, v ? .86 : 1.05, a * tot(t, m.formule), 0); if (!v) D.arrow(-.7, -3.0, 1.0, -3.0, a * tot(t, m.formule), INK, .11); }
    }
  };
}
const PLANCHES = { materiel: d => Ch.sur(d, () => { Qu.chauffe(-3.5, -3.9, 4.0, 0, { feu: 1, air: 1, plein: 1, c: HY.c(.2), couvercle: .28 }); Qu.balance(4.4, -.6, 6.2, 25.40, 1, { d: 2 }); }) };
