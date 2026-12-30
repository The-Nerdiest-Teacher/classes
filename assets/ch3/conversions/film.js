/* what this film shares with its activities */
const CV = {
  n: s => Me.ecris(s), Cm: '#9a5400', Cn: '#0b6b3c', CN: '#2747c4',
  /* a glass of water: (x, y) = middle of its foot, h = height, k = level */
  gobelet(x, y, h, al = 1, k = .78) {
    if (al < .01) return; const a = .235 * h, b = .315 * h, P = (u, s) => [x + s * L(a, b, u), y + u * h], g = D.g; D.pic('ombre', x, y, h * .95, al * .5, 0, .18); D.ligne([P(0, -1), P(1, -1), P(1, 1), P(0, 1)], '#7f93b5', .01, al, { ferme: 1, plein: 'rgba(226,238,252,.55)' });
    const q = g.createLinearGradient(D.X(x - b), 0, D.X(x + b), 0); q.addColorStop(0, '#6fb6ea'); q.addColorStop(.35, '#b9e0fb'); q.addColorStop(1, '#79bdee'); D.ligne([P(.05, -.96), P(k, -.96), P(k, .96), P(.05, .96)], '#79bdee', .01, al, { ferme: 1, plein: q }); const e = L(a, b, k) * .96, O = Array.from({ length: 33 }, (_, i) => [x + e * Math.cos(i * Math.PI / 16), y + k * h + .045 * h * Math.sin(i * Math.PI / 16)]); D.ligne(O, '#5aa5de', .02, al, { ferme: 1, plein: '#d3ecfd' });
    D.ligne([P(0, -1), P(1, -1)], '#7f93b5', .05, al); D.ligne([P(0, 1), P(1, 1)], '#7f93b5', .05, al); D.ligne([P(0, -1), P(0, 1)], '#7f93b5', .09, al); D.ligne(Array.from({ length: 33 }, (_, i) => [x + b * Math.cos(i * Math.PI / 16), y + h + .05 * h * Math.sin(i * Math.PI / 16)]), '#7f93b5', .05, al, { ferme: 1 }); D.ligne([P(.16, -.72), P(.62, -.74)], '#ffffff', .07 * h / 2.4, al * .8);
  },
  /* a salt shaker: (x, y) = middle of its foot */
  saliere(x, y, h, al = 1) {
    if (al < .01) return; const P = (u, v) => [x + u * h, y + v * h], c = '#8d99b4'; D.pic('ombre', x, y, h * .85, al * .5, 0, .18); D.ligne([P(-.22, 0), P(-.17, .68), P(.17, .68), P(.22, 0)], c, .05, al, { ferme: 1, plein: '#eaf3fd' }); D.ligne([P(-.20, .03), P(-.172, .44), P(.172, .47), P(.20, .03)], '#e3e8f2', .01, al, { ferme: 1, plein: '#ffffff' }); for (let i = 0; i < 60; i++) D.ball_(P((hasard(i) - .5) * .36, .05 + .36 * hasard(i + 70)), .012 * h, '#d5dcea', al);
    D.ligne([P(-.185, .68), P(-.17, .84), P(-.10, .93), P(0, .955), P(.10, .93), P(.17, .84), P(.185, .68)], '#6b7690', .04, al, { ferme: 1, plein: '#b9c2d4' }); for (const [a, b] of [[-.07, .86], [0, .885], [.07, .86], [-.035, .82], [.035, .82]]) D.ball_(P(a, b), .013 * h, '#4c566e', al); D.ligne([P(-.13, .12), P(-.11, .60)], '#ffffff', .03 * h, al * .8);
  },
  /* a rapid test: (x, y) = middle, w = width, k = how strong the red line is */
  test(x, y, w, al = 1, k = 1) {
    if (al < .01) return [x, y]; D.pic('ombre', x, y - .17 * w, w * 1.1, al * .5, 0, .14); D.plaque(x, y, w, .30 * w, '#c9d2e2', al, .05 * w); D.plaque(x, y + .006 * w, w * .985, .285 * w, '#fbfcfe', al, .048 * w); D.plaque(x + .04 * w, y, .40 * w, .115 * w, '#c3cce0', al, .02 * w); D.plaque(x + .04 * w, y, .385 * w, .10 * w, '#ffffff', al, .016 * w); D.plaque(x - .02 * w, y, .018 * w, .10 * w, '#c2262e', al, 0); D.plaque(x + .10 * w, y, .018 * w, .10 * w, melange('#ffffff', '#c2262e', k), al * k, 0); D.big('C', x - .02 * w, y + .095 * w, .055 * w, al, { w: 800, note: false }); D.big('T', x + .10 * w, y + .095 * w, .055 * w, al, { w: 800, note: false });
    const O = r => Array.from({ length: 28 }, (_, i) => [x - .34 * w + r * Math.cos(i * Math.PI / 14), y + r * .82 * Math.sin(i * Math.PI / 14)]); D.ligne(O(.062 * w), '#aeb9d0', .02 * w * .4, al, { ferme: 1, plein: '#e9eef7' }); return [x + .10 * w, y];
  }
};

function creerFilm({ at, SC, _, LG }) {
  const { lab, vu, sc, tot, ROUGE, BLEU, VERT, OR, GRIS } = S3, blanc = '#ffffff', { n, Cm, Cn, CN } = CV, NA = '6,02 × 10²³', dbt = (q, i = 0) => SC[q].beats[i].t0;
  const M_ = (sc_, i, ...noms) => Object.fromEntries(noms.map(q => [q, at(sc_, i, q)]));
  const goutte = (x, y, h, k, al, t) => Ch.verre('becher', x, y, h, { niveau: k, couleur: '#8ecbf5', al });

  return {
    0(t) {
      const v = D.v, b1 = dbt(0, 1), b2 = dbt(0, 2), a = sc(t, SC[0].t0, b2), c = sc(t, b2), m = { ...M_(0, 0, 'molecules'), ...M_(0, 1, 'balance', 'm'), ...M_(0, 2, 'masse', 'particules', 'moles') };
      if (a > 0) {
        const g = seg(t, m.balance - .9, m.balance - .1), l = seg(t, m.molecules - .6, m.molecules) * (1 - seg(t, m.balance - 1.2, m.balance - .7)), h = v ? 4.2 : 4.4, x = v ? 0 : L(-4.6, 0, g), w = v ? 7.2 : 8.4, yb = v ? -1.6 : -.35, y = L(v ? -4.6 : -2.6, yb, g);
        if (g > 0) Qu.balance(x, yb, w, 250, a * g, { d: 0, dessus: () => {} }); CV.gobelet(x, y, h * L(1, v ? .95 : .82, g), a); if (l > 0) D.loupe([x + .4, y + 1.9], v ? 0 : 4.4, v ? 2.5 : .2, v ? 2.4 : 3.1, a * l, () => Qu.foule(0, 0, v ? 4.6 : 6, v ? 4.6 : 6, [['H₂O', 36]], { t }), { bg: '#e8f5ff' }); if (l > 0) lab('?', v ? 0 : 9.0, v ? 5.05 : .2, a * l, OR, v ? .7 : .9);
        const e = a * tot(t, m.m); lab(_('250 g d’eau', '250 g of water'), v ? 0 : 7.2, v ? 4.4 : .6, e, OR, v ? .68 : .76); lab(_('sans la masse du verre', 'without the mass of the glass'), v ? 0 : 7.2, v ? 3.4 : -.55, e, blanc, v ? .50 : .52);
      }
      if (c > 0) Qu.carte({ x: 0, y: 0, w: v ? 8.6 : 20, h: 8.6, al: c, size: v ? .62 : .66, pas: t < m.particules - .4 ? 0 : lin(t, m.particules - .4, m.moles + .9) * 2, ops: {}, k: { 'n>m': 0, 'N>n': 0 } });
    },

    1(t) {
      const v = D.v, b1 = dbt(1, 1), b2 = dbt(1, 2), b3 = dbt(1, 3), a = sc(t, SC[1].t0, b3), d = sc(t, b3), m = { ...M_(1, 0, 'mole', 'M'), ...M_(1, 1, 'm'), ...M_(1, 2, 'deux', 'n'), ...M_(1, 3, 'divise', 'formule') };
      if (a > 0) {
        const g = seg(t, b2 - .1, b2 + .7), q = lin(t, b1 + .1, m.m - .2), x = v ? 0 : L(0, -6.0, g), w = v ? L(6.4, 5.6, g) : 7.4, y = v ? L(.6, 3.0, g) : 0, h = v ? L(2.9, 2.0, g) : 2.7; Qu.balance(x, y, w, 18.02 * (1 + q), a, { d: 2, dessus: P => goutte(P[0], P[1] + .04, h, .24 * (1 + q), a, t) }); lab('1 mol', x, y + h + .75, a * tot(t, m.mole) * (1 - seg(t, b1 - .3, b1)), VERT, v ? .62 : .72); if (q > 0 && q < 1) for (let i = 0; i < 3; i++) Ch.goutte(x + .1, y + h + .9 - mod(t * 1.4 + i / 3, 1) * 1.7, .17, '#6fb6ea', a);
        lab('? mol', x, y + h + .75, a * seg(t, m.m, m.m + .3) * (1 - seg(t, b2 - .3, b2)), GRIS, v ? .62 : .72);
        if (g > 0) { const e = a * tot(t, m.deux); for (const s of [0, 1]) { const X = v ? (s ? 2.5 : -2.5) : 2.6 + s * 5.0, Y = v ? -4.3 : -2.2, k = e * seg(t, m.deux + s * .35, m.deux + .3 + s * .35); goutte(X, Y, v ? 2.2 : 3.0, .24, k, t); lab('18,02 g'.replace(',', LG === 'en' ? '.' : ','), X, Y - (v ? .55 : .65), k, blanc, v ? .54 : .60); lab('1 mol', X, Y + (v ? 2.95 : 4.0), k, VERT, v ? .56 : .66); } if (!v) D.big('+', 5.1, -.9, 1.1, e, { w: 800, note: false }); else D.big('+', 0, -3.3, .9, e, { w: 800, note: false }); lab(n('36,04 g = 2,000 mol'), v ? 0 : 5.1, v ? .1 : 3.4, a * tot(t, m.n), OR, v ? .62 : .72); }
      }
      if (d > 0) {
        const X = v ? -1.2 : -4.6, Y = v ? 2.6 : .5, z = v ? 1.7 : 2.0, k = tot(t, m.formule), P = S3.calc(['n =', ['m', 'M']], X, Y, z, d, { k: () => k, c: { 0: Cn } });
        if (P.length && k > .01) { D.nom(_('quantité (mol)', 'amount (mol)'), v ? -3.2 : X - 3.6, v ? .1 : Y - 2.9, [P[0][0] - .30 * z, P[0][1] - .35 * z], { al: d * k, size: v ? .48 : .54, bg: VERT }); D.nom(_('masse (g)', 'mass (g)'), v ? 3.6 : X + 4.4, v ? 4.3 : Y + 2.6, [P[1][0] + .42 * z, P[1][1] + .72 * z], { al: d * k, size: v ? .48 : .54, bg: OR }); D.nom(_('masse molaire (g/mol)', 'molar mass (g/mol)'), v ? 2.6 : X + 4.4, v ? .1 : Y - 2.9, [P[1][0] + .42 * z, P[1][1] - .78 * z], { al: d * k, size: v ? .48 : .54, bg: blanc }); }
        S3.calc(['n =', [n('36,04 g'), n('18,02 g/mol')], n('= 2,000 mol')], v ? 0 : 6.2, v ? -2.6 : .3, v ? .80 : .84, d * seg(t, m.divise - .3, m.divise), { c: { 0: Cn, 2: Cn }, larg: v ? 10.4 : 10.6 });
      }
    },

    2(t) {
      const v = D.v, b2 = dbt(2, 2), b3 = dbt(2, 3), a = sc(t, SC[2].t0), m = { ...M_(2, 0, 'm', 'M'), ...M_(2, 1, 'grammes', 'moles'), ...M_(2, 2, 'r'), ...M_(2, 3, 'multiplie', 'g2') }, g = seg(t, b3 - .3, b3 + .3);
      if (!v) CV.gobelet(-8.3, -2.0, 4.0, a); else CV.gobelet(-3.9, L(.6, 2.2, g), 2.7, a * .999); lab('250 g', v ? -3.9 : -8.3, v ? L(4.0, 5.2, g) - .1 : 2.75, a * tot(t, m.m), OR, v ? .54 : .62);
      const X = v ? 1.4 : 1.6, Y = v ? L(1.9, 3.5, g) : L(.3, 1.9, g), z = v ? .80 : L(1.25, 1.05, g), P = S3.calc(v ? ['n =', ['250 <g>', n('18,02 <g>/mol')], '|', n('= 13,9 mol')] : ['n =', ['250 <g>', n('18,02 <g>/mol')], n('= 13,9 mol')], X, Y, z, a, { k: i => i === 0 ? tot(t, m.m) : i === 1 ? tot(t, m.m) : tot(t, m.r), barre: seg(t, m.grammes - .3, m.grammes + .3), c: { 0: Cn, 2: Cn }, larg: v ? 8.0 : 14.5 }); if (P[1]) { const q = a * vu(t, m.moles, b2) * (.7 + .3 * Math.sin(t * 5)), wm = D.width('/mol', z * D.u, 650) / D.u; D.cadreFin(P[1][0] + P[1][2] - .15 * z - wm / 2, P[1][1] - .72 * z, wm + .16 * z, 1.15 * z, q, '#2f9e5b', .08); }
      lab(_('des moles : c’est ce qu’on cherche', 'moles: what we are looking for'), v ? 0 : 1.6, v ? -2.4 : -2.6, a * vu(t, m.moles, b2), VERT, v ? .52 : .62);
      if (g > 0) { const e = a * tot(t, m.multiplie), y = v ? -1.9 : -1.9, xw = v ? 0 : 1.6; D.plaque(xw, y, v ? 10.4 : 16.4, v ? 3.6 : 2.5, '#fdeeec', e, .14); const eg = tot(t, m.g2); S3.calc(v ? [n('250 g × 18,02 g/mol'), '|', '= ' + S3.nb(4505), 'g²/mol'] : [n('250 g × 18,02 g/mol'), '= ' + S3.nb(4505), 'g²/mol'], xw - .7, y, v ? .74 : .92, e, { larg: v ? 8.6 : 14.4, k: i => i < 2 ? 1 : eg, c: { 2: '#c2262e' } }); D.croix(xw + (v ? 4.4 : 7.4), y, .42, a * eg, '#c2262e'); }
    },

    3(t) {
      const v = D.v, b1 = dbt(3, 1), b2 = dbt(3, 2), a = sc(t, SC[3].t0), m = { ...M_(3, 0, 'n', 'grammes'), ...M_(3, 1, 'M', 'multiplie'), ...M_(3, 2, 'm', 'peser') }, q = lin(t, m.peser - .4, m.peser + 1.6), g = 14.6 * q;
      const xb = v ? 0 : -5.6, yb = v ? 2.2 : .5, w = v ? 6.6 : 7.8; Qu.balance(xb, yb, w, g, a, { d: 1, dessus: P => { Qu.vase('nacelle', P[0], P[1] + .06, w * .56, a); if (q > .02) Qu.echantillon('NaCl', P[0], P[1] + .06, w * .56, a, { g: Math.max(.3, g * 1.6), vase: 'nacelle' }); } }); if (q > 0 && q < 1) for (let i = 0; i < 26; i++) { const k = mod(t * 1.6 + hasard(i), 1); D.ball_([xb + (hasard(i + 9) - .5) * .5, yb + 3.0 - 2.4 * k], .05, '#ffffff', a); }
      const xf = v ? 0 : 5.0, yf = v ? -1.55 : 2.75, e = a * tot(t, m.n); D.plaque(xf, yf, v ? 7.6 : 7.8, v ? 1.2 : 1.35, '#fffdf4', e, .08); D.cadreFin(xf, yf, v ? 7.6 : 7.8, v ? 1.2 : 1.35, e, '#d7c9a0', .05); D.big(n(_('à peser : 0,250 mol de NaCl', 'to weigh: 0,250 mol of NaCl')), xf, yf, v ? .50 : .56, e, { w: 700, note: false });
      S3.calc(['m = n × M'], xf, v ? -2.95 : .95, v ? .84 : 1.0, a * tot(t, m.multiplie), { c: { 0: Cm } }); S3.calc([n('m = 0,250 <mol> × 58,44 g/<mol>'), '|', n('= 14,6 g')], xf, v ? -4.55 : -1.35, v ? .60 : .72, a * seg(t, b2 - .4, b2), { k: i => i ? tot(t, m.m) : 1, barre: seg(t, b2, b2 + .5), c: { 1: Cm }, larg: v ? 10.4 : 11.4 }); lab(n('M = 58,44 g/mol'), v ? 0 : xf, v ? -4.55 : -.55, a * tot(t, m.M) * (1 - seg(t, b2 - .7, b2 - .4)), blanc, v ? .56 : .64);
    },

    4(t) {
      const v = D.v, b1 = dbt(4, 1), b2 = dbt(4, 2), b3 = dbt(4, 3), a = sc(t, SC[4].t0), m = { ...M_(4, 0, 'bague', 'm'), ...M_(4, 1, 'directe', 'moles'), ...M_(4, 2, 'divise', 'n'), ...M_(4, 3, 'multiplie', 'N') }, g = seg(t, b1 - .05, b1 + .75);
      const xr = v ? L(0, -3.4, g) : L(-4.6, -7.6, g), yr = v ? L(-1.6, 4.35, g) : L(-.6, 2.7, g), r = L(v ? 2.3 : 2.5, v ? .95 : 1.15, g); Me.bague(xr, yr, r, a); if (g < 1) { const l = seg(t, m.bague, m.bague + .7) * (1 - g); D.loupe([xr + r * .7, yr + .1], v ? 0 : 4.4, v ? 3.0 : .3, v ? 2.2 : 3.0, a * l, () => Qu.reseau('Au', .62, v ? 2.4 : 3.2, 1, { t }), { bg: '#fff7df' }); } lab(n(_('3,75 g d’or', '3,75 g of gold')), v ? L(0, 1.4, g) : L(-4.6, -3.6, g), v ? L(-4.3, 4.4, g) : L(-3.5, 2.7, g), a * tot(t, m.m), OR, v ? .56 : .62);
      if (g > 0) {
        const p = t < b2 ? null : t < b3 ? seg(t, m.divise - .3, m.n) : 1 + seg(t, m.multiplie - .3, m.N), x = v ? 0 : 0, y = v ? -1.35 : -1.5, w = v ? 8.6 : 21, P = Qu.carte({ x, y, w, h: 7.8, al: a * g, size: v ? .58 : .60, pas: p ?? undefined, chemin: ['m', 'n', 'N'], val: { m: n('3,75 g'), n: n('0,01904 mol'), N: n('1,15 × 10²²') }, kv: { m: 1, n: tot(t, m.n), N: tot(t, m.N) }, ops: { 'm>n': n('÷ 196,97') }, k: { 'n>m': 0, 'N>n': 0, 'm>n': tot(t, m.divise - .4), 'n>N': tot(t, m.multiplie - .4) }, noms: { m: _('masse', 'mass'), n: _('moles', 'moles'), N: _('atomes d’or', 'gold atoms') } });
        const e = a * vu(t, m.directe - .3, b2 - .2); if (e > .01 && P.m) { const A = v ? [P.m[0] + P.m[2] / 2, P.m[1]] : [P.m[0], P.m[1] + P.m[3] / 2], B = v ? [P.N[0] + P.N[2] / 2, P.N[1]] : [P.N[0], P.N[1] + P.N[3] / 2], C = Array.from({ length: 33 }, (_, i) => { const k = i / 32, h = Math.sin(k * Math.PI); return v ? [A[0] + 1.25 * h, L(A[1], B[1], k)] : [L(A[0], B[0], k), A[1] + 1.5 * h + .1]; }); D.ligne(C, '#c2262e', .10, e, { tirets: 1, fleche: 1 }); D.croix(C[16][0], C[16][1], .42, e, '#c2262e'); }
        const f = a * vu(t, m.moles, b2) * (.6 + .4 * Math.sin(t * 5)); if (P.n) D.cadreFin(P.n[0], P.n[1], P.n[2] + .3, P.n[3] + .3, f, '#2f9e5b', .10);
      }
    },

    5(t) {
      const v = D.v, b1 = dbt(5, 1), b2 = dbt(5, 2), b3 = dbt(5, 3), a = sc(t, SC[5].t0, b1), c = sc(t, b1, b3), d = sc(t, b3), m = { ...M_(5, 0, 'N', 'moles'), ...M_(5, 1, 'six', 'dix', 'faux'), ...M_(5, 2, 'EE', 'juste'), ...M_(5, 3, 'estime', 'deux') };
      if (a > 0) { const z = v ? .74 : 1.15; S3.calc(['n =', [n('1,204 × 10²⁴'), n(NA) + '/mol'], '= … mol'], 0, v ? .6 : .2, z, a, { k: i => i < 2 ? tot(t, m.N) : tot(t, m.moles), c: { 0: Cn, 2: Cn }, larg: v ? 10.4 : 20 }); lab(_('des atomes aux moles', 'from atoms to moles'), 0, v ? 3.4 : 3.1, a * tot(t, m.N), blanc, v ? .56 : .64); }
      if (c > 0) {
        const w = v ? 4.2 : 4.4, y = v ? -1.5 : -.75, X = [v ? -2.7 : -5.2, v ? 2.7 : 5.2], T = [[n('1,204 × 10^ 24').replace('^ ', ' ^ '), n('÷ 6,02 × 10 ^ 23')], [n('1,204 EE 24'), n('÷ 6,02 EE 23')]], z = v ? .44 : .52, yt = y + .66 * w + (v ? 1.15 : 1.05);
        [0, 1].forEach(i => { const q = c * (i ? tot(t, m.EE - .4) : 1), fini = tot(t, i ? m.juste : m.faux); if (q < .01) return; Me.calculette(X[i], y, w, fini > .5 ? (i ? '2' : '2ᴇ46') : '0', q); D.plaque(X[i], yt, v ? 5.1 : 6.0, z * 3.1, '#ffffff', q, .1); D.cadreFin(X[i], yt, v ? 5.1 : 6.0, z * 3.1, q, i ? '#2f9e5b' : '#d98b86', .06); D.big(T[i].join('|'), X[i], yt, z, q, { w: 700, note: false }); if (fini > 0) { if (i) Re_(X[i] + (v ? 0 : 3.6), v ? y - .66 * w - .75 : y + 1.6, .45, q * fini); else D.croix(X[i] - (v ? 0 : 3.6), v ? y - .66 * w - .75 : y + 1.6, .40, q * fini, '#c2262e'); } });
        const e = c * vu(t, m.six, b2 - .3); lab(_('÷ 6,02, puis × 10²³', '÷ 6.02, then × 10²³'), v ? 2.7 : 2.6, v ? .4 : .4, e, ROUGE, v ? .42 : .62); lab('2 × 10⁴⁶ mol!', v ? 2.7 : 2.6, v ? -.8 : -.85, c * vu(t, m.faux, b2 - .3), blanc, v ? .50 : .66);
      }
      if (d > 0) {
        const w = v ? 4.4 : 5.6, h = v ? 1.7 : 2.0, y = v ? 1.4 : .75, k = tot(t, m.deux); D.big('12 × 10²³', 0, y + h / 2 + (v ? 1.5 : 1.3), v ? .95 : 1.15, d * tot(t, m.estime), { w: 800, note: false, c: CN }); for (const s of [-1, 1]) { const X = s * (w / 2 + .2); D.plaque(X, y, w, h, '#cbd8ff', d * tot(t, m.estime), .16); D.cadreFin(X, y, w, h, d * tot(t, m.estime), '#2f50d8', .06); D.big('6 × 10²³', X, y, v ? .72 : .88, d * tot(t, m.estime), { w: 750, note: false }); lab('1 mol', X, y - h / 2 - .62, d * k, VERT, v ? .58 : .66); } D.big(_('environ 2 mol', 'about 2 mol'), 0, v ? -2.4 : -2.8, v ? .95 : 1.15, d * k, { w: 800, note: false, c: Cn });
      }
    },

    6(t) {
      const v = D.v, b1 = dbt(6, 1), b2 = dbt(6, 2), b3 = dbt(6, 3), a = sc(t, SC[6].t0, b2), c = sc(t, b2, b3), d = sc(t, b3), m = { ...M_(6, 0, 'limite', 'sodium'), ...M_(6, 1, 'grammes', 'g'), ...M_(6, 2, 'n', 'N'), ...M_(6, 3, 'moyenne', 'n2') };
      if (a > 0) {
        const g = seg(t, b1 - .3, b1 + .4), x = v ? 0 : L(-5.0, -8.2, g), h = v ? L(4.2, 3.0, g) : L(5.0, 3.8, g); CV.saliere(x, v ? L(-2.9, 1.5, g) : -2.6, h, a); lab(S3.nb(2300) + _(' mg de sodium|par jour, au plus', ' mg of sodium|a day, at most'), v ? 0 : L(4.0, 6.0, g), v ? L(3.7, -4.6, g) : L(.2, 5.5, g), a * tot(t, m.limite) * (1 - g), OR, v ? .64 : .80);
        if (g > 0) { const z = v ? .80 : 1.05, X = v ? 0 : 2.0; S3.calc([S3.nb(2300) + ' mg', '÷ ' + S3.nb(1000), '= ' + n('2,300 g')], X, v ? -1.2 : .8, z, a * g, { k: i => i === 0 ? 1 : i === 1 ? tot(t, m.grammes) : tot(t, m.g), c: { 2: Cm }, larg: v ? 10.4 : 16 }); lab(_('1 000 mg = 1 g', '1,000 mg = 1 g'), X, v ? -2.9 : -1.2, a * tot(t, m.grammes), blanc, v ? .56 : .66); }
      }
      if (c > 0) Qu.carte({ x: 0, y: v ? 0 : .2, w: v ? 8.6 : 21, h: 8.8, al: c, size: v ? .62 : .64, pas: t < m.n ? seg(t, b2 + .3, m.n) : 1 + seg(t, m.n + .3, m.N), chemin: ['m', 'n', 'N'], val: { m: n('2,300 g'), n: n('0,100 mol'), N: n('6,02 × 10²²') }, kv: { m: 1, n: tot(t, m.n), N: tot(t, m.N) }, ops: { 'm>n': n('÷ 22,99') }, k: { 'n>m': 0, 'N>n': 0 }, noms: { m: _('sodium', 'sodium'), n: _('moles', 'moles'), N: _('ions Na⁺', 'Na⁺ ions') } });
      if (d > 0) {
        const X = v ? 0 : 0, y0 = v ? -3.4 : -2.4, H = v ? 6.4 : 4.7, w = v ? 3.0 : 3.6, u = H / .13, B = [[v ? -2.5 : -3.6, .100, '#8fd0a4', _('limite conseillée', 'advised limit'), S3.nb(2300) + ' mg', 1], [v ? 2.5 : 3.6, .120, '#f0a58f', _('moyenne, 2017', 'average, 2017'), S3.nb(2760) + ' mg', tot(t, m.moyenne)]]; D.ligne([[v ? -5 : -7, y0], [v ? 5 : 7, y0]], '#8d99b4', .07, d);
        B.forEach(([x, q, c_, s, mg, k], i) => { const h = q * u * ez(cl(i ? (t - m.moyenne + .5) / .9 : (t - b3) / .7)); D.plaque(x, y0 + h / 2, w, h, c_, d * Math.min(1, h * 9), .05); lab(s, x, y0 - (v ? .60 : .62), d * k, blanc, v ? .48 : .56); D.big(mg, x, y0 + h / 2, v ? .56 : .66, d * k * cl(h - .8), { w: 750, note: false }); D.big(n(q === .1 ? '0,100 mol' : '0,120 mol'), x, y0 + h + .55, v ? .60 : .72, d * (i ? tot(t, m.n2) : 1), { w: 800, note: false, c: Cn }); });
      }
    },

    7(t) {
      const v = D.v, b1 = dbt(7, 1), b2 = dbt(7, 2), b3 = dbt(7, 3), a = sc(t, SC[7].t0, b1), b = sc(t, b1, b2), c = sc(t, b2), m = { ...M_(7, 0, 'ligne', 'billes'), ...M_(7, 1, 'taille', 'N', 'masse'), ...M_(7, 2, 'divise', 'multiplie'), ...M_(7, 3, 'm', 'balance') };
      if (a > 0) { const T = CV.test(v ? 0 : -4.9, v ? -2.6 : -.2, v ? 9.4 : 11.0, a, seg(t, SC[7].t0 + .3, m.ligne)), q = a * seg(t, m.billes - .6, m.billes); D.loupe(T, v ? 0 : 6.2, v ? 2.2 : .3, v ? 2.6 : 3.1, q, () => { const R = v ? 2.6 : 3.1; for (let i = 0; i < 30; i++) { const u = Math.sqrt((i + .5) / 30) * R * .95, A = i * 2.39996; D.ball_([u * Math.cos(A) + .04 * Math.sin(t * 2 + i), u * Math.sin(A) + .04 * Math.cos(t * 1.7 + i)], .26, '#e2ad35', 1); } }, { bg: '#fbe3e0' }); }
      if (b > 0) {
        const X = v ? 0 : -3.6, Y = v ? .9 : -.35, R = v ? 2.9 : 2.7; D.pic('ombre', X, Y - R * 1.0, R * 2.3, b * .4, 0, .16); for (let i = 0; i < 260; i++) { const u = Math.sqrt((i + .5) / 260), A = i * 2.39996, q = 1 - u; D.ball_([X + u * R * .95 * Math.cos(A), Y + u * R * .95 * Math.sin(A)], R * .085, sombre('#f0c14a', .02 + .20 * hasard(i)), b); }
        const e = b * tot(t, m.taille), yl = Y + R + .55; D.ligne([[X - R, yl], [X + R, yl]], INK, .06, e); for (const s of [-1, 1]) D.ligne([[X + s * R, yl - .2], [X + s * R, yl + .2]], INK, .06, e); D.big('10 nm', X, yl + .5, v ? .56 : .60, e, { w: 750, note: false }); lab(n(_('environ 31 000 atomes', 'about 31 000 atoms')).replace('31.000', '31,000'), v ? 0 : 5.0, v ? -3.2 : .9, b * tot(t, m.N), OR, v ? .60 : .70); lab(_('masse : ?', 'mass: ?').replace(' ?', ' … g'), v ? 0 : 5.0, v ? -4.5 : -.6, b * tot(t, m.masse), blanc, v ? .56 : .64);
      }
      if (c > 0) { const p = t < m.divise - .3 ? 0 : t < m.multiplie - .3 ? seg(t, m.divise - .3, m.divise + .6) : 1 + seg(t, m.multiplie - .3, m.multiplie + .8); Qu.carte({ x: 0, y: v ? 0 : .3, w: v ? 8.6 : 21, h: 8.8, al: c, size: v ? .62 : .60, pas: p, chemin: ['N', 'n', 'm'], val: { N: S3.nb(31000), n: n('5,1 × 10⁻²⁰ mol'), m: n('1,0 × 10⁻¹⁷ g') }, kv: { N: 1, n: tot(t, m.divise + .8), m: tot(t, m.m) }, ops: { 'n>m': n('× 196,97') }, k: { 'm>n': 0, 'n>N': 0 }, noms: { m: _('masse', 'mass'), n: _('moles', 'moles'), N: _('atomes d’or', 'gold atoms') } }); }
    },

    bilan(t) {
      const v = D.v, B = SC.bilan.beats, b1 = B[1].t0, b2 = B[2].t0, a = sc(t, SC.bilan.t0, b2), c = sc(t, b2), m = { ...M_('bilan', 0, 'carrefour', 'masse', 'particules'), ...M_('bilan', 1, 'divise', 'multiplie'), ...M_('bilan', 2, 'unites', 'estimation') };
      if (a > 0) { const D1 = vu(t, m.divise - .3, m.multiplie - .4), D2 = seg(t, m.multiplie - .3, m.multiplie); Qu.carte({ x: 0, y: 0, w: v ? 8.6 : 20, h: 8.8, al: a, size: v ? .62 : .68, feu: { n: t < b1 ? vu(t, m.carrefour, m.masse - .2) : 0, m: t < b1 ? vu(t, m.masse, m.particules - .2) : 0, N: t < b1 ? seg(t, m.particules, m.particules + .2) : 0, 'm>n': D1, 'N>n': D1, 'n>m': D2, 'n>N': D2 } }); }
      if (c > 0) { const X = v ? 0 : 0; S3.calc(['n =', ['250 <g>', n('18,02 <g>/mol')], n('= 13,9 mol')], X, v ? 2.2 : 1.5, v ? .82 : 1.15, c, { barre: seg(t, m.unites, m.unites + .5), c: { 0: Cn, 2: Cn }, larg: v ? 10.4 : 18 }); const e = c * tot(t, m.estimation); lab(_('250 g : un peu moins de 14 × 18 g', '250 g: a little less than 14 × 18 g'), X, v ? -1.6 : -1.7, e, OR, v ? .50 : .66); Re_(X, v ? -3.4 : -3.2, .5, e); }
    }
  };

  /* a green tick */
  function Re_(x, y, r, al) { if (al < .01) return; D.ball_([x, y], r, '#2f9e5b', al); D.ligne([[x - r * .45, y], [x - r * .10, y - r * .36], [x + r * .50, y + r * .40]], '#ffffff', r * .22, al); }
}
