/* what this film shares with its activities */
const EM = {
  n: s => Me.ecris(s), BL: '#1f55e0', VE: '#0b6b3c', ROUGE: '#b2382a', NOIR: '#2c2a36',
  /* balls, formulas and the table of the method: Qu.B, Qu.boule, Qu.formule, Qu.tab */
  B: s => Qu.B(s), boule: (...a) => Qu.boule(...a), formule: (...a) => Qu.formule(...a), tab: o => Qu.tab(o),
  /* a heap of powder on a watch glass */
  tas(x, y, w, c, al = 1, h = .30) { if (al < .01) return; Qu.vase('verre', x, y, w, al); S3.poudre(x, y + .02, w * .68, w * h, c, al); },
  /* half an orange */
  orange(x, y, r, al = 1) {
    if (al < .01) return; D.ball_([x, y], r, '#f08a1c', al); D.ball_([x, y], r * .91, '#fff1d2', al); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + .15, d = .24, p = q => [x + Math.cos(q[0]) * q[1] * r, y + Math.sin(q[0]) * q[1] * r], P = [[a, .10], [a - d, .52], [a - d * 1.02, .74], [a - d * .5, .83], [a + d * .5, .83], [a + d * 1.02, .74], [a + d, .52]].map(p); D.ligne(D.lisse(P, 5, 1), null, 0, al, { ferme: 1, plein: i % 2 ? '#ffab3d' : '#ffb44f' }); D.ligne([p([a - .08, .45]), p([a - .05, .66])], '#ffd48f', .035 * r, al * .9); }
  },
  /* a small coil of magnesium ribbon */
  bobine(x, y, r, al = 1) { if (al < .01) return; const P = Array.from({ length: 70 }, (_, i) => { const a = i / 69 * 6.2 * Math.PI, q = r * (.30 + .70 * i / 69); return [x + Math.cos(a) * q, y + Math.sin(a) * q * .62]; }); D.ligne(P, '#7d8798', .26 * r, al); D.ligne(P, '#dfe4ec', .13 * r, al); },
  /* a tick */
  coche(x, y, z, al = 1, c = '#157a45') { if (al > .01) D.ligne([[x - .42 * z, y + .02 * z], [x - .12 * z, y - .32 * z], [x + .46 * z, y + .38 * z]], c, .17 * z, al); }
};

function creerFilm({ at, SC, _, LG }) {
  const { lab, vu, sc, tot, ROUGE, BLEU, VERT, OR, GRIS } = S3, blanc = '#ffffff', { n, BL, VE } = EM, dbt = (q, i = 0) => SC[q].beats[i].t0, Cr = '#c2262e';
  const M_ = (s, i, ...noms) => Object.fromEntries(noms.map(q => [q, at(s, i, q)])), PC = s => n(s) + (LG === 'en' ? '%' : ' %'), G = q => _('dans 100 g', 'in 100 g');

  return {
    0(t) {
      const v = D.v, a = sc(t, SC[0].t0), m = { ...M_(0, 0, 'poudre'), ...M_(0, 1, 'ca', 'c', 'o'), ...M_(0, 2, 'remonter', 'formule') }, x = v ? 0 : -7.3, y = v ? 1.2 : -2.7, h = v ? 3.5 : 4.8;
      S3.flacon('?', x, y, h, a, { contenu: '#f3f4f7', op: 1, niveau: .62, size: v ? .95 : 1.25 }); lab(_('poudre blanche', 'white powder'), x, y - (v ? .55 : .70), a * tot(t, m.poudre), blanc, v ? .54 : .60);
      const k = keys(t, 0, [[m.ca - .5, m.ca, .40], [m.c - .5, m.c, .52], [m.o - .5, m.o, 1]]), W = v ? 10.2 : 12.4, H = v ? 1.45 : 1.75, X = v ? 0 : 2.6, Y = v ? -1.35 : 1.5; Qu.pourcent(X, Y, W, H, [['Ca', 40, Qu.COUL.Ca], ['C', 12, Qu.COUL.C], ['O', 48, Qu.COUL.O]], a * seg(t, m.ca - .5, m.ca - .4), { k, size: v ? .54 : .66, nom: 1 });
      const e = a * tot(t, m.remonter), yf = v ? -4.6 : -2.3, y0 = Y - H / 2 - .25; D.arrow(X + 1.75, y0, X + 1.75, yf + (v ? .95 : 1.25), e, INK, .13); EM.formule(X, yf, v ? 1.3 : 1.7, a * tot(t, m.formule - .3), [['Ca', '?', 1, '#c96a00'], ['C', '?', 1, '#c96a00'], ['O', '?', 1, '#c96a00']]);
    },

    1(t) {
      const v = D.v, b1 = dbt(1, 1), b2 = dbt(1, 2), b3 = dbt(1, 3), a = sc(t, SC[1].t0, b3), c = sc(t, b3), m = { ...M_(1, 0, 'h2o2', 'deux'), ...M_(1, 1, 'un', 'emp'), ...M_(1, 2, 'entier', 'molecule'), ...M_(1, 3, 'nacl', 'rapport') };
      if (a > 0) {
        Ch.mol3('h2o2', v ? -2.9 : -6.8, v ? 3.7 : 1.3, { z: v ? 1.05 : 1.55, ry: t * .5, rx: .35, al: a }); D.big('H₂O₂', v ? -2.9 : -6.8, v ? 1.5 : -2.1, v ? .95 : 1.25, a * tot(t, m.h2o2), { w: 800, note: false });
        const X = v ? [1.7, 3.7] : [-.9, 1.5], Y = v ? [4.3, 2.55] : [2.15, .1], r = v ? .62 : .76, g = seg(t, b1 + .1, b1 + .7), kh = a * tot(t, m.h2o2 + .3), ko = a * tot(t, m.deux); X.forEach(x => D.ligne([[x, Y[0]], [x, Y[1]]], '#dbe6fd', r * 2.7, a * g)); X.forEach(x => { EM.boule('H', x, Y[0], r, kh); EM.boule('O', x, Y[1], r, ko); }); const xt = v ? .05 : -3.1; D.big('2 H', xt, Y[0], v ? .62 : .80, kh, { w: 800, note: false }); D.big('2 O', xt, Y[1], v ? .62 : .80, ko, { w: 800, note: false });
        const e = a * tot(t, m.un - .4), u = a * tot(t, m.un), q = a * tot(t, m.emp); if (v) { D.arrow(2.7, 1.2, 2.7, .25, e, INK, .11); D.big('÷ 2', 3.75, .75, .58, e, { w: 800, note: false, c: BL }); D.ligne([[1.9, -.75], [3.5, -.75]], '#dbe6fd', 1.62, u); EM.boule('H', 1.9, -.75, .60, u); EM.boule('O', 3.5, -.75, .60, u); EM.formule(-2.4, -.65, 1.25, q, [['HO']]); lab(_('formule empirique', 'empirical formula'), -2.4, -1.75, q, VERT, .46); } else { D.arrow(3.2, 1.1, 5.4, 1.1, e, INK, .13); D.big('÷ 2', 4.25, 1.75, .72, e, { w: 800, note: false, c: BL }); D.ligne([[7.4, Y[0]], [7.4, Y[1]]], '#dbe6fd', r * 2.7, u); EM.boule('H', 7.4, Y[0], r, u); EM.boule('O', 7.4, Y[1], r, u); EM.formule(7.4, -2.0, 1.3, q, [['HO']]); lab(_('formule empirique', 'empirical formula'), 7.4, -3.25, q, VERT, .56); }
        D.big('1 : 1', v ? 2.7 : 9.6, v ? -2.05 : 1.1, v ? .60 : .74, a * tot(t, m.entier), { w: 800, note: false, c: BL }); const f = a * tot(t, m.molecule - .3), yb = v ? -3.55 : -2.1, xs = v ? [-3.2, 0, 3.2] : [-2.5, .3, 3.3]; ['HO', 'H₂O₂', 'H₃O₃'].forEach((s, i) => D.big(s, xs[i], yb, v ? .82 : .92, f * tot(t, m.molecule - .3 + i * .25), { w: 750, note: false, c: '#6a7694' })); lab(_('même rapport : 1 pour 1', 'same ratio: 1 to 1'), v ? 0 : .4, v ? -4.8 : -3.25, f, blanc, v ? .48 : .52);
      }
      if (c > 0) {
        const x = v ? 0 : -7.2, y = v ? -4.95 : -2.7, w = v ? 4.6 : 5.0, X = v ? 0 : -1.3, Y = v ? .15 : .1, R = v ? 3.35 : 3.7, u = v ? 1.02 : 1.12; Qu.echantillon('NaCl', x, y, w, c, { g: 30, cm: 10 }); D.loupe([x + .1 * w, y + .10 * w], X, Y, R, c, () => { Qu.reseau('Na', u, R, 1, { b: 'Cl', t, lettres: 1 }); const e = tot(t, m.rapport - .4), P = Array.from({ length: 40 }, (_q, i) => [u / 2 + 1.16 * u * Math.cos(i * Math.PI / 20), .66 * u * Math.sin(i * Math.PI / 20)]); D.ligne(P, INK, .09, e, { ferme: 1 }); }, { bg: '#eef4fd' });
        const xf = v ? 0 : 6.7, yf = v ? 4.75 : 1.4, k = c * tot(t, m.nacl); EM.formule(xf, yf, v ? 1.25 : 1.7, k, [['NaCl']]); const q = c * tot(t, m.rapport); if (v) { lab(_('déjà la formule empirique', 'already the empirical formula'), 0, -3.75, q, VERT, .48); } else { EM.boule('Na', 5.3, -.75, .52, q); EM.boule('Cl', 8.1, -.75, .74, q); D.big('1 : 1', 6.6, -.75, .74, q, { w: 800, note: false, c: BL }); lab(_('déjà la formule empirique', 'already the empirical formula'), 6.7, -2.4, q, VERT, .56); }
      }
    },

    2(t) {
      const v = D.v, b1 = dbt(2, 1), b2 = dbt(2, 2), b3 = dbt(2, 3), a = sc(t, SC[2].t0), m = { ...M_(2, 0, 'mg', 'o2'), ...M_(2, 1, 'oxyde', 'o'), ...M_(2, 2, 'moles', 'autant'), ...M_(2, 3, 'un', 'mgo') };
      const xb = v ? -3.1 : -7.6, yb = v ? -5.35 : -3.75, h = v ? 2.6 : 3.1, kc = lin(t, m.o2 - .3, m.oxyde - .3), feu = seg(t, m.mg + .3, m.mg + .8) * (1 - seg(t, m.oxyde - .5, m.oxyde)), P = Qu.chauffe(xb, yb, h, t, { al: a, feu, air: 1, plein: 1, c: melange('#9aa3b3', '#fdfdfa', kc) }), top = P[1] + P[2] * .80; EM.bobine(xb, top + .2 + 1.5 * (1 - ez(lin(t, SC[2].t0 + .3, m.mg))), h * .24, a * (1 - seg(t, m.mg + .1, m.mg + .6))); if (feu > .1) Re.lueur(xb, top + .1, v ? 1.3 : 1.7, a * feu * (.55 + .12 * Math.sin(t * 17)) * (1 - kc), '255,190,70');
      for (let i = 0; i < 6; i++) { const u = mod(t * .30 + i / 6, 1), s = (i % 2 ? 1 : -1) * (.35 + 1.1 * hasard(i + 3)); Qu.petit('O₂', xb + s * (1 - u) * (v ? 1.6 : 2.0) + .1 * s, top + .15 + (v ? 1.8 : 3.0) * (1 - u), v ? .42 : .50, a * seg(t, m.o2 - .5, m.o2) * (1 - seg(t, m.oxyde - .6, m.oxyde - .2)) * seg(u, 0, .15) * (1 - seg(u, .86, 1)), i + t * .6); }
      const U = v ? 4.9 : 6.1, x0 = v ? -4.95 : -2.35, Y = v ? [4.75, 3.1] : [3.05, 1.15], H = v ? 1.05 : 1.2, S = v ? .48 : .56, w1 = 1.22 * U, w2 = .80 * U, B = (x, y, w, c, s, e, al2 = 1, tc) => { if (e < .01) return; D.plaque(x + w / 2, y, w, H, c, e, 0); D.big(s, x + w / 2, y, S, e * al2, { w: 750, note: false, c: tc }); };
      B(x0, Y[0], w1, Qu.COUL.Mg, _('1,22 g de magnésium', '1.22 g of magnesium'), a * tot(t, m.mg)); const e = a * tot(t, m.oxyde - .2), s = seg(t, m.o - .5, m.o - .1); if (e > 0) { B(x0, Y[1], w1 + w2, '#eef0f4', _('2,02 g d’oxyde', '2.02 g of oxide'), e, 1 - s); if (s > 0) { B(x0, Y[1], w1, Qu.COUL.Mg, _('1,22 g de magnésium', '1.22 g of magnesium'), e * s); B(x0 + w1, Y[1], w2, Qu.COUL.O, v ? _('0,80 g de O', '0.80 g of O') : _('0,80 g d’oxygène', '0.80 g of oxygen'), a * tot(t, m.o - .3)); } D.cadreFin(x0 + (w1 + w2) / 2, Y[1], w1 + w2, H, e, '#8e99ae', .05); D.big(_('2,02 g d’oxyde', '2.02 g of oxide'), x0 + (w1 + w2) / 2, Y[1] + H / 2 + (v ? .30 : .32), S * .86, e * s, { w: 650, note: false, c: '#42527c' }); }
      const q = a * seg(t, b2 - .1, b2 + .3), yc = v ? .85 : -1.05, C = (x, A, M, r) => S3.calc([[n(A + ' <g>'), n(M + ' <g>') + '/mol'], '|', '= ' + n(r)], x, yc, v ? .54 : .62, q, { barre: seg(t, m.moles, m.moles + .6), k: i => i === 0 ? 1 : tot(t, m.moles + .2), c: { 1: VE, 2: VE }, larg: v ? 5.1 : 6 }); if (q > 0) { C(v ? -2.6 : 1.4, '1,22', '24,31', '0,0502 mol'); C(v ? 2.7 : 7.5, '0,80', '16,00', '0,050 mol'); }
      const d = a * tot(t, m.un - .3), f = a * tot(t, m.mgo); if (v) { D.loupe([xb + .4, top - .2], 2.7, -3.35, 2.0, d, () => Qu.reseau('Mg', .82, 2, 1, { b: 'O', t, lettres: 1 }), { bg: '#eef4fd' }); EM.formule(2.7, -.62 - .15, .95, f, [['MgO']]); } else { D.loupe([xb + .5, top - .2], -7.5, 2.45, 1.45, d, () => Qu.reseau('Mg', .80, 1.45, 1, { b: 'O', t }), { bg: '#eef4fd' }); EM.boule('Mg', 1.0, -3.2, .56, d); EM.boule('O', 2.3, -3.2, .56, d); D.arrow(3.5, -3.2, 4.9, -3.2, f, INK, .12); EM.formule(7.2, -3.2, 1.4, f, [['MgO']]); }
    },

    3(t) {
      const v = D.v, b1 = dbt(3, 1), b2 = dbt(3, 2), b3 = dbt(3, 3), a = sc(t, SC[3].t0), m = { ...M_(3, 0, 'rouge', 'cu', 'o'), ...M_(3, 1, 'moles'), ...M_(3, 2, 'divise', 'petit'), ...M_(3, 3, 'f', 'noir') }, S = v ? .48 : .56;
      const x1 = v ? -2.7 : -7.2, y1 = v ? 4.0 : .95, x2 = v ? 2.7 : -7.2, y2 = v ? 4.0 : -2.75, w = v ? 4.0 : 4.7, go = v ? L(0, x1, seg(t, m.noir - .7, m.noir - .2)) : x1; EM.tas(go, y1, w, EM.ROUGE, a); lab(_('oxyde rouge', 'red oxide'), go, y1 - .75, a * tot(t, m.rouge) * (1 - seg(t, m.f - .2, m.f)), blanc, S); lab('Cu₂O', go, y1 - .75, a * tot(t, m.f), VERT, S * 1.15); EM.tas(x2, y2, w, EM.NOIR, a * seg(t, m.noir - .4, m.noir)); lab('CuO', x2, y2 - .75, a * tot(t, m.noir + .3), GRIS, S * 1.15);
      EM.tab({ x: v ? -5.2 : -3.7, y: v ? 2.45 : 3.75, w: v ? 10.4 : 13.4, l: v ? 2.5 : 3.4, z: v ? .54 : .66, r: v ? .46 : .54, E: ['Cu', 'O'], al: a, R: [
        { nom: _('masse', 'mass'), v: ['8,88 g', '1,12 g'], k: i => tot(t, i ? m.o : m.cu) },
        { nom: 'moles', s: ['8,88 ÷ 63,55', '1,12 ÷ 16,00'], v: ['0,140 mol', '0,0700 mol'], k: tot(t, m.moles), c: VE },
        { nom: n('÷ 0,0700'), v: ['2,00', '1,00'], kn: tot(t, m.divise), k: i => tot(t, m.petit + (i ? 0 : .35)), c: BL, fond: '#eaf1ff' }] });
      const f = a * tot(t, m.f - .5), yf = v ? -4.1 : -2.85, r = v ? .48 : .58, X = v ? [-3.9, -2.8, -1.7] : [-.4, .95, 2.3]; EM.boule('Cu', X[0], yf, r, f); EM.boule('Cu', X[1], yf, r, f); EM.boule('O', X[2], yf, r, f); D.arrow(X[2] + 1.0, yf, X[2] + (v ? 1.9 : 2.4), yf, a * tot(t, m.f), INK, .12); EM.formule(v ? 2.7 : 7.2, yf, v ? 1.2 : 1.5, a * tot(t, m.f), [['Cu', '2'], ['O']]);
    },

    4(t) {
      const v = D.v, b1 = dbt(4, 1), b2 = dbt(4, 2), b3 = dbt(4, 3), a = sc(t, SC[4].t0), m = { ...M_(4, 0, 'poudre', 'cent'), ...M_(4, 1, 'masse'), ...M_(4, 2, 'moles', 'petit'), ...M_(4, 3, 'trois', 'f') }, x = v ? 0 : -7.4, y = v ? 4.35 : .2, w = v ? 4.6 : 5.2;
      Qu.balance(x, y, w, t < m.cent - .2 ? 0 : 100, a, { d: 1, dessus: P => EM.tas(P[0], P[1] + .10, w * .72, '#fbfbf9', a * seg(t, SC[4].t0, SC[4].t0 + .4), .30) }); lab(_('on imagine 100 g', 'imagine 100 g'), x, v ? y - 2.35 : y - 2.75, a * tot(t, m.cent) * (v ? 1 - seg(t, b1 - .3, b1) : 1), OR, v ? .48 : .56);
      const T = EM.tab({ x: v ? -5.3 : -4.0, y: v ? 2.25 : 3.95, w: v ? 10.6 : 13.9, l: v ? 2.35 : 3.3, z: v ? .50 : .62, r: v ? .42 : .50, E: ['Ca', 'C', 'O'], al: a * (v ? seg(t, b1 - .3, b1 + .1) : 1), R: [
        { nom: _('analyse', 'analysis'), v: ['40,0', '12,0', '48,0'].map(PC), k: 1 },
        { nom: G(), v: ['40,0 g', '12,0 g', '48,0 g'], k: i => tot(t, m.masse + i * .2) },
        { nom: 'moles', s: ['40,0 ÷ 40,08', '12,0 ÷ 12,01', '48,0 ÷ 16,00'], v: ['0,998', '0,999', '3,00'], k: i => tot(t, m.moles + i * .2), c: VE },
        { nom: n('÷ 0,998'), v: ['1,00', '1,00', '3,01'], k: i => tot(t, m.petit + i * .2), c: BL, fond: '#eaf1ff' }] });
      EM.formule(v ? 0 : 4.6, v ? -4.55 : -3.05, v ? 1.3 : 1.4, a * tot(t, m.f), [['Ca'], ['C'], ['O', '3', tot(t, m.f)]]);
    },

    5(t) {
      const v = D.v, b1 = dbt(5, 1), b2 = dbt(5, 2), b3 = dbt(5, 3), a = sc(t, SC[5].t0, b3), c = sc(t, b3), m = { ...M_(5, 0, 'fe', 'o'), ...M_(5, 1, 'r', 'demi'), ...M_(5, 2, 'multiplie', 'f'), ...M_(5, 3, 'tiers', 'quart') };
      if (a > 0) {
        EM.tab({ x: v ? -5.2 : -10.1, y: v ? 5.35 : 3.75, w: v ? 10.4 : 10.0, l: v ? 2.5 : 2.9, z: v ? .52 : .62, r: v ? .44 : .52, E: ['Fe', 'O'], al: a, R: [
          { nom: G(), v: ['69,9 g', '30,1 g'], k: i => tot(t, i ? m.o : m.fe) },
          { nom: 'moles', s: ['69,9 ÷ 55,85', '30,1 ÷ 16,00'], v: ['1,25', '1,88'], k: seg(t, b1 - .1, b1 + .3), c: VE },
          { nom: n('÷ 1,25'), v: ['1,00', '1,50'], k: seg(t, m.r - .5, m.r - .1), c: BL },
          { nom: '× 2', v: ['2', '3'], k: tot(t, m.multiplie), c: BL, fond: '#eaf1ff' }] });
        const x = v ? [-3.0, 0, 2.6] : [2.6, 5.2, 7.6], y = v ? [-1.0, -2.9] : [2.55, .35], r = v ? .74 : .88, k = a * seg(t, m.r - .3, m.r + .1), g = a * tot(t, m.multiplie), j = ez(lin(t, m.multiplie + .5, m.f - .2)), ym = (y[0] + y[1]) / 2, y1 = L(y[0], ym, j), y2 = L(y[1], ym, j);
        EM.boule('Fe', x[0], y[0], r, k); EM.boule('O', x[1], y[0], r, k); EM.boule('Fe', x[0], y[1], r, g); EM.boule('O', x[1], y[1], r, g); if (j < .99) { EM.boule('O', x[2], y1, r, k, { f: .5, a: 0 }); EM.boule('O', x[2], y2, r, g, { f: .5, a: .5 }); } else EM.boule('O', x[2], ym, r, a, { t: 2, txt: '' }); const e = a * tot(t, m.demi) * (1 - seg(t, b2 - .2, b2 + .1)); D.croix(x[2], y[0], r * 1.25, e, Cr); lab(_('un demi-atome', 'half an atom'), x[2] + (v ? .3 : .2), y[0] - r - .55, e, ROUGE, v ? .46 : .54);
        EM.formule(v ? 0 : 5.2, v ? -4.75 : -2.35, v ? 1.25 : 1.7, a * tot(t, m.f), [['Fe', '2'], ['O', '3']]);
      }
      if (c > 0) [[1, 3, 3, 4, '1,33', m.tiers], [2, 3, 3, 5, '1,67', m.tiers + .8], [1, 4, 4, 5, '1,25', m.quart]].forEach(([p, q, k, N, s, t0], i) => {
        const e = c * tot(t, t0), f = c * tot(t, t0 + 1.0), Y = v ? 3.6 - 3.7 * i : 2.6 - 2.55 * i, r = v ? .50 : .72, y = v ? Y - .75 : Y, X = v ? [-4.4, -3.2] : [-6.0, -4.2], x0 = v ? .35 : .85, dx = v ? 1.12 : 1.57; if (e < .01) return;
        if (v) D.mots([[n(s), INK, 800], [' × ' + k, BL, 800], [(q === 4 ? ' = ' : ' ≈ ') + N, INK, 800]], 0, Y + .55, .66, f); else { D.big(n(s), -8.6, Y, .95, e, { w: 800, note: false }); D.big('× ' + k, -1.9, Y, .95, f, { w: 800, note: false, c: BL }); D.big((q === 4 ? '= ' : '≈ ') + N, 9.2, Y, .95, f, { w: 800, note: false }); }
        EM.boule('O', X[0], y, r, e); EM.boule('O', X[1], y, r, e, { f: p / q }); if (v) D.arrow(-2.15, y, -.75, y, f, INK, .10); for (let j = 0; j < N; j++) EM.boule('O', x0 + j * dx, y, r, c * tot(t, t0 + 1.0 + j * .08), j >= k ? { t: q, txt: '' } : {});
      });
    },

    6(t) {
      const v = D.v, b1 = dbt(6, 1), b2 = dbt(6, 2), b3 = dbt(6, 3), a = sc(t, SC[6].t0, b2), c = sc(t, b2), m = { ...M_(6, 0, 'c', 'h', 'o'), ...M_(6, 1, 'r', 'f'), ...M_(6, 2, 'verifier', 'pc'), ...M_(6, 3, 'p', 'bonne') }, F = k => [['C', '3', k], ['H', '4', k], ['O', '3', k]];
      if (a > 0) {
        EM.orange(v ? 0 : -7.5, v ? 4.1 : .6, v ? 1.35 : 2.1, a); lab(_('vitamine C', 'vitamin C'), v ? 3.3 : -7.5, v ? 4.1 : -2.3, a, blanc, v ? .50 : .58);
        EM.tab({ x: v ? -5.3 : -4.4, y: v ? 2.35 : 3.95, w: v ? 10.6 : 14.2, l: v ? 2.5 : 3.6, z: v ? .52 : .60, r: v ? .44 : .48, E: ['C', 'H', 'O'], al: a, ke: i => tot(t, [m.c, m.h, m.o][i]), R: [
          { nom: _('analyse', 'analysis'), v: ['40,9', '4,58', '54,5'].map(PC), k: i => tot(t, [m.c, m.h, m.o][i]) },
          { nom: 'moles', s: ['40,9 ÷ 12,01', '4,58 ÷ 1,01', '54,5 ÷ 16,00'], v: ['3,41', '4,53', '3,41'], k: seg(t, b1 - .3, b1), c: VE },
          { nom: n('÷ 3,41'), v: ['1,00', '1,33', '1,00'], k: i => tot(t, m.r - .4 + .3 * i), c: BL },
          { nom: '× 3', v: ['3', '4', '3'], k: tot(t, m.f - .7), c: BL, fond: '#eaf1ff' }] });
        EM.formule(v ? 0 : 4.6, v ? -4.6 : -3.1, v ? 1.2 : 1.35, a * tot(t, m.f), F(1));
      }
      if (c > 0) {
        const X = v ? 0 : 1.9, W = v ? 10.4 : 15.0, H = v ? 1.3 : 1.25, Y = v ? [.05, -2.65] : [-.30, -2.85], P = [['C', 40.9, Qu.COUL.C], ['H', 4.6, Qu.COUL.H], ['O', 54.5, Qu.COUL.O]], o = { nom: 0, size: v ? .50 : .60 }, xn = v ? -5.2 : -9.9, S = v ? .48 : .58;
        EM.formule(v ? 0 : -6.4, v ? 4.6 : 2.7, v ? 1.25 : 1.55, c, F(1)); S3.calc([['3 × ' + n('12,01 g'), n('88,07 g')], '× ' + PC('100'), '= ' + PC('40,9')], v ? 0 : 3.0, v ? 2.75 : 2.7, v ? .60 : .74, c * tot(t, m.verifier), { k: i => i === 2 ? tot(t, m.pc) : 1, c: { 2: '#157a45' }, larg: v ? 10 : 11.5 });
        const e = c * tot(t, m.pc), q = c * tot(t, m.p - .5); Qu.pourcent(X, Y[0], W, H, P, e, { ...o, k: lin(t, m.pc - .2, m.pc + .6) }); Qu.pourcent(X, Y[1], W, H, P.map(([s, p, k]) => [s, s === 'H' ? 4.58 : p, k]), q, o); D.big(_('calculé', 'calculated'), v ? xn : xn, v ? Y[0] + H / 2 + .42 : Y[0], S, e, { al: 'left', w: 700, note: false, c: '#42527c' }); D.big(_('analyse', 'analysis'), xn, v ? Y[1] + H / 2 + .42 : Y[1], S, q, { al: 'left', w: 700, note: false, c: '#42527c' });
        const w = .409 * W, z = c * tot(t, m.p), xc = X - W / 2 + w / 2; for (const y of Y) D.cadreFin(xc, y, w, H, z, '#157a45', .10); EM.coche(v ? 0 : 9.5, v ? -4.55 : 2.75, v ? 1.4 : 1.2, c * tot(t, m.bonne));
      }
    },

    bilan(t) {
      const v = D.v, B = SC.bilan.beats, a = sc(t, SC.bilan.t0), m = { ...M_('bilan', 0, 'masses'), ...M_('bilan', 1, 'moles', 'divise'), ...M_('bilan', 2, 'multiplie'), ...M_('bilan', 3, 'emp') }, b1 = B[1].t0, S = v ? .54 : .62;
      const N = (s, x, y, k, c) => lab(s, x, y, a * k, c, S), F = (x0, y0, x1, y1, k) => D.arrow(x0, y0, x1, y1, a * k, INK, .12), O = (s, x, y, k) => D.big(s, x, y, S, a * k, { w: 800, note: false, c: BL }), k1 = tot(t, m.masses - .3), k2 = tot(t, m.moles), k3 = tot(t, m.divise), k4 = tot(t, m.multiplie), k5 = tot(t, m.emp), at_ = (P, k) => { if (k > .01) EM.boule(...P, a * k); };
      if (v) {
        N('masses', -2.7, 4.9, k1, blanc); N(_('pourcentages', 'percentages'), 2.6, 4.9, tot(t, m.masses + .5), blanc); F(-2.3, 4.25, -.7, 3.35, k2); F(2.3, 4.25, .7, 3.35, k2); N('moles', 0, 2.75, k2, VERT); D.mots([[n('1,25'), VE, 800], [' : ', INK, 700], [n('1,88'), VE, 800]], 0, 1.85, .62, a * k2); F(0, 1.35, 0, .35, k3); O(_('÷ le plus petit', '÷ the smallest'), 2.6, .85, k3); D.mots([['1 : ', INK, 800], [n('1,50'), INK, 800]], 0, -.25, .70, a * k3); F(0, -.75, 0, -1.75, k4); O('× 2', 1.1, -1.25, k4); D.big('2 : 3', 0, -2.35, .82, a * k4, { w: 800, note: false, c: BL }); [['Fe', -4.2], ['O', -3.4], ['O', -2.6, .5]].forEach(([s, x, f]) => EM.boule(s, x, -.25, .34, a * k3, { txt: '', f: f || 1 })); [['Fe', -5.0], ['Fe', -4.2], ['O', -3.4], ['O', -2.6], ['O', -1.8]].forEach(([s, x]) => EM.boule(s, x, -2.35, .34, a * k4, { txt: '' })); F(0, -2.9, 0, -3.7, k5); EM.formule(0, -4.45, 1.05, a * k5, [['Fe', '2'], ['O', '3']]);
      } else {
        const e1 = a * k1, e2 = a * tot(t, m.masses + .5); Qu.balance(-8.2, 3.05, 3.0, 2.02, e1, { d: 2, dessus: P => EM.tas(P[0], P[1] + .06, 2.0, '#fbfbf9', e1, .26) }); N('masses', -8.2, 1.15, k1, blanc); Qu.pourcent(-8.2, -2.9, 5.2, .95, [['Fe', 69.9, Qu.COUL.Fe], ['O', 30.1, Qu.COUL.O]], e2, { size: .46, f: i => ['Fe', 'O'][i] }); N(_('pourcentages', 'percentages'), -8.2, -1.6, tot(t, m.masses + .5), blanc);
        F(-6.8, 1.0, -5.0, .55, k2); F(-6.3, -1.1, -5.05, -.15, k2); N('moles', -3.8, .2, k2, VERT); D.mots([[n('1,25'), VE, 800], [' : ', INK, 700], [n('1,88'), VE, 800]], -3.35, -.95, .62, a * k2); F(-2.6, .2, -.1, .2, k3); O(_('÷ le plus petit', '÷ the smallest'), -1.35, 1.0, k3); D.big(n('1 : 1,50'), 1.65, .2, .86, a * k3, { w: 800, note: false }); F(3.35, .2, 4.65, .2, k4); O('× 2', 4.0, 1.0, k4); D.big('2 : 3', 5.6, .2, 1.0, a * k4, { w: 800, note: false, c: BL }); F(6.65, .2, 7.55, .2, k5); EM.formule(9.3, .2, 1.05, a * k5, [['Fe', '2'], ['O', '3']]); lab(_('formule empirique', 'empirical formula'), 8.9, 1.75, a * k5, VERT, .52);
        [['Fe', .85], ['O', 1.65], ['O', 2.45, .5]].forEach(([s, x, f]) => EM.boule(s, x, -1.05, .36, a * k3, { txt: '', f: f || 1 })); [['Fe', 4.15], ['Fe', 4.95], ['O', 5.75], ['O', 6.55], ['O', 7.35]].forEach(([s, x]) => EM.boule(s, x, -1.05, .36, a * k4, { txt: '' }));
      }
    }
  };
}
