/* what this film shares with its activities */
const MM = {
  HE: '#f39ac1', n: s => Me.ecris(s),
  /* a see-through balloon with its particles: f = 'He' or a formula of Qu.petit, n of them */
  ballon(f, x, y, r, t, al = 1, o = {}) { Ga.ballon(x, y, r, al, { c: o.c || '#e2574a', corde: o.corde, dans: () => Qu.foule(x, y + .02 * r, r * 1.45, r * 1.45, [[f === 'He' ? MM.HE : f, o.n || 9]], { t, al, z: o.z }) }); },
  /* where the atoms stand in a formula: MM.places('Ca(NO₃)₂') = [{ e: 'Ca', c: 1, k: 1 }, { e: 'N', c: 1, k: 2, g: 'NO₃' }, { e: 'O', c: 3, k: 2, g: 'NO₃' }], with c = subscript, k = multiplier of the group, eau = water of a hydrate */
  places(f) {
    const chi = s => s ? +[...s].map(c => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).join('') : 1, L_ = [], lire = (s, k, g, eau) => { for (const m of s.matchAll(/([A-Z][a-z]?)([₀-₉]*)/g)) L_.push({ e: m[1], c: chi(m[2]), k, g, eau }); }, [sel, eau] = f.split('·');
    for (const m of sel.matchAll(/\(([^)]+)\)([₀-₉]*)|([A-Z][a-z]?[₀-₉]*)/g)) m[1] ? lire(m[1], chi(m[2]), m[1]) : lire(m[3], 1); if (eau) lire('H₂O', +(eau.match(/^\d+/) || [1])[0], 'H₂O', 1); return L_;
  }
};

function creerFilm({ at, SC, _, LG }) {
  const { lab, vu, sc, tot, ROUGE, BLEU, VERT, OR, GRIS } = S3, blanc = '#ffffff', V_ = '#157a45', B_ = '#1f55e0', R_ = '#c2262e', dbt = (n, i = 0) => SC[n].beats[i].t0, fin = (n, i) => SC[n].beats[i].off, n = MM.n, NA = '6,02 × 10²³';
  const M_ = (sc_, i, ...noms) => Object.fromEntries(noms.map(q => [q, at(sc_, i, q)]));
  /* a loose heap of haemoglobin: four folded chains, each with its red heme */
  const proteine = (x, y, r, al, t) => { if (al < .01) return; D.pic('ombre', x, y - r * 1.05, r * 2.6, al * .35, 0, .2); const C = ['#d9705f', '#eba794', '#f0b9a9', '#c65547'], L_ = []; for (let i = 0; i < 120; i++) { const q = Math.sqrt((i + .5) / 120) * .93, A = i * 2.39996; L_.push([q * Math.cos(A), q * Math.sin(A) * .95, i]); } L_.sort((a, b) => Math.hypot(b[0], b[1]) - Math.hypot(a[0], a[1])); for (const [a, b, i] of L_) D.ball_([x + r * a, y + r * b], r * .17, sombre(C[(a + .18 * b > 0 ? 1 : 0) + (b - .22 * a > 0 ? 2 : 0)], .16 * hasard(i)), al); for (const [a, b] of [[.47, .40], [-.38, .52], [-.52, -.34], [.34, -.50]]) D.ball_([x + r * a, y + r * b], r * .13, '#8f1a1a', al); };
  /* a molecule and the sum of its masses, side by side (one above the other on a phone). m = { k: [time of each line], tot: time } */
  const somme = (f, mol, z, al, t, T, tt, g = 1, hy = 0) => { const v = D.v, X = v ? 0 : L(0, -5.6, g), Y = (v ? L(.8, 2.7, g) : .2) + hy; if (mol) Ch.mol3(mol, X, Y, { z, ry: .5 * Math.sin(t * .5), al }); return Qu.somme(f, v ? .2 : 4.9, v ? -.6 : 2.7, v ? .66 : .78, al * g, { k: i => tot(t, T[i]), kt: tot(t, tt) }); };

  return {
    0(t) {
      const v = D.v, b1 = dbt(0, 1), b2 = dbt(0, 2), a = sc(t, SC[0].t0), m = { ...M_(0, 0, 'ballons', 'particules'), ...M_(0, 1, 'monte', 'tombe'), ...M_(0, 2, 'helium', 'co2', 'mole') }, sol = v ? -4.5 : -3.2, r = v ? 1.75 : 1.95, X = v ? 2.75 : 5.4, y0 = v ? .3 : .5; De.ciel(sol, a, { sol: '#8fc29a' });
      const p = seg(t, m.particules - .5, m.particules + .1), k1 = lin(t, m.monte - .3, m.monte + 2.2), k2 = cl((t - m.tombe + .2) / 1.0), y1 = y0 + (v ? 2.9 : 1.25) * ez(k1) + .10 * Math.sin(t * 1.2) * k1, y2 = Math.max(sol + r * 1.12, y0 - 5.2 * k2 * k2 + (k2 >= 1 ? 0 : 0)), lien = 1 - seg(t, m.monte - .5, m.monte - .2), lien2 = 1 - seg(t, m.tombe - .4, m.tombe - .1);
      for (const [x, y, l] of [[-X, y1, lien], [X, y2, lien2]]) if (l > 0) { D.ligne([[x, y - r * 1.2], [x, sol + .3]], '#7d8aa8', .05, a * l); D.plaque(x, sol + .18, .9, .42, '#5a6680', a * l, .08); }
      if (p < 1) { Ga.ballon(-X, y1, r, a * (1 - p), { c: '#e2574a' }); Ga.ballon(X, y2, r, a * (1 - p), { c: '#e2574a' }); } if (p > 0) { MM.ballon('He', -X, y1, r, t, a * p, { z: .62 }); MM.ballon('CO₂', X, y2, r, t, a * p, { z: .50 }); }
      const c = a * seg(t, b2 - .1, b2 + .2); if (v) { lab(_('hélium, He', 'helium, He'), -X, y1 - r - .75, c * tot(t, m.helium), blanc, .54); lab('CO₂', X, y2 + r + .55, c * tot(t, m.co2), blanc, .54); lab(_('masse d’une mole?', 'mass of one mole?'), -X, y1 - r - 1.75, c * tot(t, m.mole), OR, .54); lab(_('masse d’une mole?', 'mass of one mole?'), X, y2 + r + 1.55, c * tot(t, m.mole), OR, .54); }
      else { lab(_('hélium, He', 'helium, He'), -X + 4.2, y1 + .75, c * tot(t, m.helium), blanc, .62); lab(_('dioxyde de carbone,|CO₂', 'carbon dioxide,|CO₂'), X, y2 + r + 1.05, c * tot(t, m.co2), blanc, .60); lab(_('masse|d’une mole?', 'mass of|one mole?'), -X + 4.2, y1 - .85, c * tot(t, m.mole), OR, .60); lab(_('masse|d’une mole?', 'mass of|one mole?'), X - 4.3, y2 - .55, c * tot(t, m.mole), OR, .62); }
    },

    1(t) {
      const v = D.v, b1 = dbt(1, 1), b2 = dbt(1, 2), b3 = dbt(1, 3), a = sc(t, SC[1].t0, b3), d = sc(t, b3), m = { ...M_(1, 0, 'carbone', 'u'), ...M_(1, 1, 'mole', 'g'), ...M_(1, 2, 'nombre', 'expres'), ...M_(1, 3, 'masse', 'M', 'unite') };
      if (a > 0) {
        const g = seg(t, b1 - .5, b1 + .3), x1 = v ? 0 : L(0, -6.4, g), y1 = v ? L(.6, 3.5, g) : L(.6, 1.0, g), r = v ? L(1.7, 1.15, g) : L(1.9, 1.5, g), z = v ? .74 : .92, x2 = v ? 0 : 4.8, y2 = v ? -.9 : 1.1, wb = v ? 6.2 : 7.4, e = a * seg(t, b1, b1 + .5); D.ball('C', x1, y1, r, a, 'C');
        const yu = v ? y1 - r - .7 : y1 - r - .95; D.big(n('12,01 u'), x1, yu, z, a * tot(t, m.u), { w: 800, note: false, c: B_ }); D.big(_('1 atome', '1 atom'), v ? x1 - r - 1.7 : x1, v ? y1 : yu - 1.15, v ? .56 : .66, a * tot(t, m.carbone) , { w: 600, note: false });
        Qu.balance(x2, y2, wb, 12.01, e, { d: 2, dessus: P => Qu.echantillon('C', P[0], P[1] + .06, wb * .62, e, { g: 34 }) }); const yg = y2 - .39 * wb - .75; D.big(n('12,01 g'), x2, yg, z, a * tot(t, m.g), { w: 800, note: false, c: V_ }); D.big(_('1 mole d’atomes', '1 mole of atoms'), x2, yg - (v ? .85 : 1.0), v ? .56 : .66, e, { w: 600, note: false });
        const f = a * tot(t, m.mole); if (v) { D.arrow(3.6, 3.2, 3.6, 1.2, f, INK, .10); D.big('× ' + n(NA), 3.4, 3.75, .46, f, { w: 650, note: false }); } else { D.arrow(-3.9, 1.0, .4, 1.0, f, INK, .11); D.big('× ' + n(NA), -1.75, 1.75, .66, f, { w: 650, note: false }); }
        const q = a * tot(t, m.nombre) * (.75 + .25 * Math.sin(t * 5)); if (q > .01) { const L_ = s => D.width(n(s), z * D.u, 800) / D.u, l = L_('12,01'); D.cadreFin(x1 - (L_('12,01 u') - l) / 2, yu, l + .34 * z, z * 1.35, q, '#f0a020', .09); D.cadreFin(x2 - (L_('12,01 g') - l) / 2, yg, l + .34 * z, z * 1.35, q, '#f0a020', .09); }
      }
      if (d > 0) {
        const z = v ? 1.05 : 1.75, y = v ? .9 : .6, W = D.width('M = ' + n('12,01') + ' g/mol', z * D.u, 800) / D.u + (v ? .15 : .45), x0 = -W / 2, w1 = D.width('M', z * D.u, 800) / D.u, w3 = D.width('g/mol', z * D.u, 800) / D.u; D.plaque(0, y, v ? 10.4 : W + 1.6, z * 2.2, blanc, d * .96, .14); D.big('M', x0, y, z, d * tot(t, m.M), { al: 'left', w: 800, note: false, c: V_ }); D.big('= ' + n('12,01'), x0 + w1 + z * .3, y, z, d * tot(t, m.M), { al: 'left', w: 800, note: false }); D.big('g/mol', -x0, y, z, d * tot(t, m.unite), { al: 'right', w: 800, note: false, c: R_ });
        lab(_('masse molaire', 'molar mass'), v ? 0 : x0 + 2.0, y + z * 1.1 + (v ? 1.1 : 1.0), d * tot(t, m.masse), VERT, v ? .66 : .76); lab(_('grammes par mole', 'grams per mole'), v ? 0 : -x0 - w3 / 2 - .4, y - z * 1.1 - (v ? 1.1 : 1.0), d * tot(t, m.unite), ROUGE, v ? .66 : .76); D.big(_('pour le carbone, C', 'for carbon, C'), v ? 0 : x0 + 2.4, v ? y - 4.0 : y - z * 1.1 - 1.0, v ? .56 : .66, d * tot(t, m.M), { w: 600, note: false });
      }
    },

    2(t) {
      const v = D.v, b1 = dbt(2, 1), b2 = dbt(2, 2), a = sc(t, SC[2].t0, b2), c = sc(t, b2), m = { ...M_(2, 0, 'tableau'), ...M_(2, 1, 'z', 'm'), ...M_(2, 2, 'deux', 'o2') };
      if (a > 0) {
        const g = seg(t, b1 - .7, b1 + .1), T = v ? [0, L(1.2, 3.1, g), L(.575, .46, g)] : [L(0, -5.1, g), L(.2, .35, g), L(1.05, .62, g)], k = seg(t, b1 - .6, b1), P = St.tableau(...T, { f: false, al: a, texte: !v || true, couleur: z => (z === 26 ? melange('#e9ecf4', '#ffcf70', k) : '#e9ecf4'), marque: [26], mal: k }), p = P(26), w = v ? 4.0 : 4.6, x = v ? 0 : 5.6, y = v ? -2.0 : .5; if (k > 0) D.ligne([[p[0], p[1]], [x - w / 2, y + w / 2], [x + (v ? w / 2 : -w / 2), y + (v ? w / 2 : -w / 2)]], '#ffcf70', .01, a * k * .32, { ferme: 1, plein: '#ffcf70' });
        Qu.tuile('Fe', x, y, w, a * k, { ez: vu(t, m.z, m.m - .1), e: tot(t, m.m) }); if (v) { D.big(_('26|protons', '26|protons'), -3.8, y + .345 * w - .1, .48, a * tot(t, m.z), { w: 600, note: false }); D.big(n('55,85') + '|g/mol', 3.85, y - .28 * w, .58, a * tot(t, m.m), { w: 800, note: false, c: V_ }); } else { D.nom(_('26 protons', '26 protons'), x + 1.2, y + w / 2 + .72, [x - .15 * w, y + .36 * w], { al: a * tot(t, m.z), size: .54 }); D.big(n('55,85 g/mol'), x, y - w / 2 - .85, .92, a * tot(t, m.m), { w: 800, note: false, c: V_ }); }
      }
      if (c > 0) {
        const w = v ? 3.3 : 4.0, x0 = v ? -2.9 : -7.2, y0 = v ? 2.6 : .4, X = v ? 2.5 : -.6, Y = v ? 2.6 : .4; Qu.tuile('O', x0, y0, w, c, { e: 1 }); const q = c * seg(t, m.deux - .4, m.deux + .1); D.arrow(x0 + w / 2 + .25, y0, X - (v ? 1.55 : 2.1), y0, q, INK, .10); Ch.mol3('dioxygene', X, Y, { z: v ? 1.25 : 1.7, ry: .4 * Math.sin(t * .6), lettres: 1, al: q }); lab(_('dioxygène, O₂', 'oxygen, O₂'), X, Y - (v ? 1.75 : 2.3), q, blanc, v ? .54 : .62); const e = c * tot(t, m.o2), x2 = v ? 0 : 6.7, y2 = v ? -2.0 : .75; D.big('2 × ' + n('16,00'), x2, y2 + (v ? .55 : .6), v ? .92 : 1.0, e, { w: 700, note: false }); D.big('= ' + n('32,00') + ' g/mol', x2, y2 - (v ? .85 : .9), v ? 1.0 : 1.05, e, { w: 800, note: false, c: V_ });
      }
    },

    3(t) {
      const v = D.v, b1 = dbt(3, 1), b2 = dbt(3, 2), b3 = dbt(3, 3), a = sc(t, SC[3].t0, b2), b = sc(t, b2, b3), c = sc(t, b3), m = { ...M_(3, 0, 'additionne'), ...M_(3, 1, 'h', 'o', 'eau'), ...M_(3, 2, 'c', 'oo', 'co2'), ...M_(3, 3, 'regle', 'glucose') };
      const g = seg(t, b1 - .6, b1 + .2);
      if (a > 0) { somme('H₂O', 'eau', v ? 1.7 : 2.1, a, t, [m.h, m.o], m.eau, g); const X = v ? 0 : L(0, -5.6, g), Y = v ? L(.8, 2.7, g) : .2; D.big('H₂O', X, Y - (v ? 2.35 : 3.0), v ? .9 : 1.1, a, { w: 800, note: false }); if (g < 1) { const q = a * (1 - g) * tot(t, m.additionne); D.big('H + H + O', X, Y + (v ? 2.6 : 3.05), v ? .9 : 1.0, q, { w: 700, note: false }); } }
      if (b > 0) { somme('CO₂', 'co2', v ? 1.5 : 1.75, b, t, [m.c, m.oo], m.co2); D.big('CO₂', v ? 0 : -5.6, v ? .75 : -2.6, v ? .9 : 1.1, b, { w: 800, note: false }); }
      if (c > 0) { somme('C₆H₁₂O₆', 'glucose', v ? .60 : .80, c, t, [b3 + .8, b3 + 1.2, b3 + 1.6], m.glucose, 1, v ? .45 : .5); D.big('C₆H₁₂O₆', v ? 0 : -5.6, v ? .22 : -3.3, v ? .8 : 1.0, c, { w: 800, note: false }); }
    },

    4(t) {
      const v = D.v, b1 = dbt(4, 1), b2 = dbt(4, 2), a = sc(t, SC[4].t0, b2), c = sc(t, b2), m = { ...M_(4, 0, 'tout', 'parentheses'), ...M_(4, 1, 'ca', 'o', 'h', 'somme'), ...M_(4, 2, 'al', 's', 'douze', 'total') };
      if (a > 0) {
        const g = seg(t, b1 - .6, b1 + .2), X = v ? 0 : L(0, -5.6, g), Y = v ? L(.8, 3.9, g) : L(.4, 2.2, g), z = v ? L(1.9, 1.35, g) : L(2.6, 1.7, g), W = s => D.width(s, z * D.u, 800) / D.u, T = 'Ca(OH)₂', x0 = X - W(T) / 2, k = tot(t, m.tout), p = tot(t, m.parentheses), xg = x0 + W('Ca'), wg = W('(OH)'); if (p > 0) D.plaque(xg + wg / 2, Y, wg + .1 * z, z * 1.25, '#d6e4ff', a * p, .1 * z); D.mots([['Ca', INK, 800], ['(OH)', k > .5 ? B_ : INK, 800], ['₂', k > .5 ? R_ : INK, 800]], X, Y, z, a); if (k > 0) D.courbe([xg + wg + .28 * z, Y - .62 * z], [xg + wg * .5, Y - .72 * z], .36, k, a, R_, .07 * z / 1.7, { fleche: 1 });
        lab(_('2 fois le groupe', 'twice the group'), v ? X : xg + wg / 2 + .3, Y - z * 1.55, a * k * (1 - g), ROUGE, v ? .60 : .70); if (g > 0) {
          const yi = v ? 1.55 : -1.35, u = v ? .78 : .95; Ch.ion('Ca²⁺', X - (v ? 3.0 : 2.7), yi, u, a * g * tot(t, m.ca), Qu.COUL.Ca); for (const s of [0, 1]) { const xi = X + (v ? .3 : .3) + s * (v ? 2.8 : 2.6), e = a * g; D.ball('O', xi, yi, u * .78, e * tot(t, m.o), 'O'); D.ball('H', xi + u * .88, yi + u * .42, u * .46, e * tot(t, m.h), 'H'); }
          Qu.somme('Ca(OH)₂', v ? .2 : 5.0, v ? .1 : 2.9, v ? .66 : .76, a * g, { k: i => tot(t, [m.ca, m.o, m.h][i]), kt: tot(t, m.somme) });
        }
      }
      if (c > 0) {
        const X = v ? 0 : -5.6, Y = v ? 4.35 : 2.6, z = v ? 1.15 : 1.4, u = v ? .52 : .66, y1 = v ? 2.75 : .75, y2 = v ? 1.2 : -1.75; D.mots([['Al₂', INK, 800], ['(SO₄)', B_, 800], ['₃', R_, 800]], X, Y, z, c); for (const s of [-1, 1]) Ch.ion('Al³⁺', X + s * (v ? 1.0 : 1.2), y1, u * .92, c * tot(t, m.al), '#aab6ca'); for (const s of [-1, 0, 1]) { const xs = X + s * (v ? 3.1 : 3.2), e = c * tot(t, m.s), f = c * tot(t, m.douze); for (const [dx, dy] of [[-.72, .72], [.72, .72], [-.72, -.72], [.72, -.72]]) D.ball('O', xs + dx * u, y2 + dy * u, u * .58, f, 'O'); D.ball('S', xs, y2, u * .66, e, 'S'); }
        Qu.somme('Al₂(SO₄)₃', v ? .2 : 5.0, v ? -.2 : 2.9, v ? .66 : .76, c, { w: v ? 9.0 : 10.3, k: i => tot(t, [m.al, m.s, m.douze][i]), kt: tot(t, m.total) });
      }
    },

    5(t) {
      const v = D.v, b1 = dbt(5, 1), b2 = dbt(5, 2), a = sc(t, SC[5].t0, b1), b = sc(t, b1), m = { ...M_(5, 0, 'hydrate', 'eau'), ...M_(5, 1, 'unite', 'cinq'), ...M_(5, 2, 'point', 'ajoute', 'total') };
      const maille = (x, y, u, al, k1, k2, t_) => { Ch.ion('Cu²⁺', x - 1.15 * u, y, .62 * u, al * k1, '#4fa8ea'); D.ball('S', x + .55 * u, y, .46 * u, al * k1, 'S'); for (const [dx, dy] of [[-.5, .5], [.5, .5], [-.5, -.5], [.5, -.5]]) D.ball('O', x + .55 * u + dx * u, y + dy * u, .38 * u, al * k1, ''); for (let i = 0; i < 5; i++) { const A = -2.5 + i * 1.257 + .06 * Math.sin(t_ + i), R = 2.45 * u; Qu.petit('H₂O', x - .15 * u + Math.cos(A) * R * 1.12, y + Math.sin(A) * R, .82 * u, al * cl(k2 * 5 - i), A + 1.57); } };
      if (a > 0) { const g = seg(t, m.eau - .8, m.eau), x = v ? 0 : L(0, -5.2, g), y = v ? L(-1.6, -4.4, g) : -2.1; Qu.echantillon('CuSO₄·5H₂O', x, y, v ? 7.6 : 9, a, { g: 249.7, cm: 16 }); D.loupe([x + .6, y + 1.0], v ? 0 : 5.0, v ? 1.5 : .4, v ? 2.6 : 3.2, a * g, () => maille(0, 0, v ? .72 : .90, 1, 1, 1, t), { bg: '#eaf5ff' }); lab(_('sulfate de cuivre(II) pentahydraté', 'copper(II) sulfate pentahydrate'), v ? 0 : x, v ? 4.9 : y - 1.15, a * tot(t, m.hydrate), blanc, v ? .48 : .56); }
      if (b > 0) {
        const g = seg(t, b2 - .6, b2 + .2), X = v ? 0 : L(0, -5.9, g), Y = v ? L(3.3, 4.45, g) : L(2.9, 2.9, g), z = v ? L(1.05, .86, g) : L(1.5, 1.1, g), k = tot(t, m.point); D.mots([['CuSO₄', B_, 800], ['·', k > .5 ? R_ : INK, 900], ['5H₂O', '#157fb8', 800]], X, Y, z, b); const ym = v ? L(-1.4, 1.75, g) : L(-1.15, -1.3, g), um = v ? L(1.2, .82, g) : L(.92, .80, g); maille(X, ym, um, b, tot(t, m.unite), seg(t, m.cinq - .5, m.cinq + .8), t);
        if (g > 0) { const S = Qu.somme('CuSO₄·5H₂O', v ? -.9 : 4.0, v ? -.75 : 3.3, v ? .56 : .66, b * g, { eau: 1, k: i => (i < 3 ? seg(t, b2 + .1 + i * .2, b2 + .4 + i * .2) : tot(t, m.ajoute)), kt: tot(t, m.total) }), xb = (v ? -.9 : 4.0) + 6.2 * (v ? .56 : .66) + .25, q = b * g * seg(t, b2 + .8, b2 + 1.2); D.ligne([[xb, S.Y[0] + .3], [xb + .22, S.Y[0] + .3], [xb + .22, S.Y[2] - .3], [xb, S.Y[2] - .3]], B_, .07, q); D.big(n('159,62'), xb + .42, S.Y[1], v ? .48 : .60, q, { al: 'left', w: 750, note: false, c: B_ }); lab(_('point = « avec »', 'dot = “with”'), v ? 3.35 : X, v ? 3.35 : Y - 1.15, b * k, ROUGE, v ? .46 : .56); }
      }
    },

    6(t) {
      const v = D.v, b1 = dbt(6, 1), b2 = dbt(6, 2), a = sc(t, SC[6].t0), m = { ...M_(6, 0, 'substances', 'molecules'), ...M_(6, 1, 'h2', 'eau', 'sucre'), ...M_(6, 2, 'hemo', 'personne') };
      const Q = v ? [[-2.75, 1.35], [2.75, 1.35], [-2.75, -3.75], [2.75, -3.75]] : [[-8.7, -1.9], [-3.5, -1.9], [1.7, -1.9], [7.6, -1.9]], z = v ? .54 : .62, s = v ? .88 : 1.15, N = [_('dihydrogène, H₂', 'hydrogen, H₂'), _('eau, H₂O', 'water, H₂O'), _('sucre, C₁₂H₂₂O₁₁', 'sugar, C₁₂H₂₂O₁₁'), _('hémoglobine', 'hemoglobin')], G = ['2,02 g', '18,02 g', '342,34 g', _('environ 64 500 g', 'about 64 500 g')], T = [m.h2, m.eau, m.sucre, m.hemo + .5], e = i => a * seg(t, SC[6].t0 + .2 + i * .25, SC[6].t0 + .6 + i * .25);
      Q.forEach(([x, y], i) => { const q = e(i), H = v ? 0 : .3; D.ligne([[x - (v ? 2.2 : 2.1), y], [x + (v ? 2.2 : 2.1), y]], '#8d99b4', .07, q); if (i === 0) Ga.ballon(x, y + 1.95 * s, 1.45 * s, q, { c: '#8fb3ea' }); if (i === 1) Ch.verre('becher', x, y + .04, 2.1 * s, { niveau: .20, couleur: '#8ecbf5', al: q }); if (i === 2) Qu.echantillon('C₁₂H₂₂O₁₁', x, y + .28, 4.4 * s, q, { g: 342.34, cm: 17, vase: 0 }); if (i === 3) { const k = seg(t, m.personne - .6, m.personne + .1); proteine(x - (v ? 1.05 : 1.35) * k, y + 1.55 * s, 1.35 * s * (1 - .22 * k), q, t); if (k > 0) { const xp = x + (v ? 1.25 : 1.55), yb = y; D.plaque(xp, yb + .14, 1.7, .28, '#5a6680', q * k, .06); De.personne(xp, yb + .28, v ? 3.0 : 4.3, q * k, { c: '#4f8a5a' }); } }
        lab(N[i], x, y - (v ? .55 : .65), q, blanc, z * .82); D.big(n(G[i]), x, y - (v ? 1.25 : 1.55), z * (i === 3 ? 1.05 : 1.15), q * tot(t, T[i]), { w: 800, note: false, c: V_ }); });
      lab(n(_('chacune : 6,02 × 10²³ molécules', 'each: 6,02 × 10²³ molecules')), 0, v ? 5.05 : 3.6, a * tot(t, m.molecules), VERT, v ? .54 : .64);
    },

    7(t) {
      const v = D.v, b1 = dbt(7, 1), b2 = dbt(7, 2), b3 = dbt(7, 3), a = sc(t, SC[7].t0, b3), d = sc(t, b3), m = { ...M_(7, 0, 'n2', 'o2', 'air'), ...M_(7, 1, 'he', 'monte'), ...M_(7, 2, 'co2', 'tombe'), ...M_(7, 3, 'propane', 'detecteur', 'plancher') };
      if (a > 0) {
        const ya = v ? -3.6 : -2.9, w = v ? 9.4 : 17, x = q => -w / 2 + q / 50 * w, X0 = x(4), X = x(44.01), XA = x(29), r = v ? 1.12 : 1.6, Y = v ? 1.0 : 1.0, R = v ? 1.2 : 1.9, k1 = tot(t, m.air), kh = tot(t, m.he), kc = tot(t, m.co2);
        D.loupe(null, XA, Y, R, a, () => Qu.foule(0, 0, R * 1.75, R * 1.75, [['N₂', 11], ['O₂', 3]], { t, z: v ? .42 : .50, seul: i => (i < 11 ? seg(t, m.n2 - .4, m.n2 + .1) : seg(t, m.o2 - .4, m.o2 + .1)) }));
        const f = seg(t, b1 - .3, b1 + .2), u = lin(t, m.monte - .3, m.monte + 1.6), h = v ? 2.6 : 1.55, y1 = Y - (v ? 1.2 : .45) + h * ez(u) + .06 * Math.sin(t * 1.4); MM.ballon('He', X0, y1, r, t, a * f, { z: v ? .44 : .55 }); D.arrow(X0 + (v ? 1.7 : 2.4), y1 - .6, X0 + (v ? 1.7 : 2.4), y1 + .8, a * f * tot(t, m.monte), V_, v ? .11 : .14);
        const f2 = seg(t, b2 - .3, b2 + .2), u2 = lin(t, m.tombe - .3, m.tombe + .9), y2 = Y + (v ? 1.4 : 1.1) - (v ? 2.6 : 1.55) * u2 * u2; MM.ballon('CO₂', X, y2, r, t, a * f2, { z: v ? .37 : .46 }); D.arrow(X + (v ? 1.55 : 2.4), y2 + .6, X + (v ? 1.55 : 2.4), y2 - .8, a * f2 * tot(t, m.tombe), R_, v ? .11 : .14);
        Me.axe(0, ya, w, a, { min: 0, max: 50, pas: 10, mot: 'g/mol', M: [], size: v ? .42 : .50 }); for (const [q, c, k, s, o, k2] of [[4, '#c94f86', kh, _('hélium', 'helium'), n('4,00'), f], [29, INK, k1, _('air', 'air'), _('environ 29', 'about 29'), 1], [44.01, R_, kc, 'CO₂', n('44,01'), f2]]) { D.ball_([x(q), ya], .20, c, a * k); D.big(s, x(q), ya + (v ? 1.35 : 1.22), v ? .50 : .56, a * k2, { w: 700, note: false }); D.big(o, x(q), ya + (v ? .70 : .62), v ? .50 : .56, a * k, { w: 800, note: false, c }); }
      }
      if (d > 0) {
        const w = v ? 10 : 17, h = v ? 7.0 : 6.6, y0 = v ? -4.3 : -3.5, X = v ? 0 : 0, k = lin(t, b3 + .3, SC[7].t1), kd = tot(t, m.detecteur); D.plaque(X, y0 + h / 2, w, h, '#f6efe2', d, .04); D.plaque(X, y0 + .14, w, .28, '#b98d5c', d, 0); D.ligne([[X - w / 2, y0], [X + w / 2, y0], [X + w / 2, y0 + h], [X - w / 2, y0 + h]], '#7b6a55', .10, d, { ferme: 1 });
        const xc = X - w * .30, L_ = D.lisse([[X - w / 2 + .1, y0 + .28], [X - w / 2 + .1, y0 + .3 + 1.3 * k], [X - w * .28, y0 + .3 + 1.9 * k], [X, y0 + .3 + 1.45 * k + .08 * Math.sin(t)], [X + w * .26, y0 + .3 + 1.5 * k], [X + w / 2 - .1, y0 + .3 + 1.2 * k], [X + w / 2 - .1, y0 + .28]], 8); D.coupe(() => { const g = D.g; g.beginPath(); g.rect(D.X(X - w / 2 + .05), D.Y(y0 + h), (w - .1) * D.u, (h - .28) * D.u); }, () => D.ligne(L_, '#e0a63a', .01, d * .38, { ferme: 1, plein: '#f0b84a' })); Ga.bonbonne(xc, y0 + .28, v ? 4.0 : 4.2, d, { c: '#4f7fbf' });
        for (let i = 0; i < 16; i++) { const q = mod(t * .16 + i / 16, 1), px = xc + .5 + q * (w * .72 - .6), py = y0 + .45 + (1 - Math.min(1, q * 5)) * 3.2 + .9 * k * hasard(i + 3); Ch.mol3 && D.ball_([px, py], .13, '#b8801c', d * .75 * cl(q * 9) * cl((1 - q) * 7)); }
        const xd = X + w * .33, yd = y0 + 1.35, al = d * seg(t, m.detecteur - .4, m.detecteur), on = .5 + .5 * Math.sin(t * 9); D.plaque(xd, yd, 1.7, 1.15, '#8b96ad', al, .14); D.plaque(xd, yd, 1.6, 1.05, '#ffffff', al, .12); D.ball_([xd + .45, yd + .18], .15, melange('#ffb3aa', '#e02a20', on * kd), al); for (let i = 0; i < 4; i++) D.ligne([[xd - .55, yd + .26 - i * .16], [xd + .05, yd + .26 - i * .16]], '#8b96ad', .05, al); for (let i = 1; i < 4; i++) D.ring(xd + .45, yd + .18, .25 + i * .22, al * kd * on * (1 - i * .22), '#e02a20', .05);
        D.nom(n(_('propane : 44,11 g/mol', 'propane: 44,11 g/mol')), v ? -.5 : -2.2, y0 + h - (v ? .9 : .85), [xc + .3, y0 + (v ? 3.4 : 3.55)], { al: d * tot(t, m.propane), bg: OR, size: v ? .56 : .66 }); lab(_('plus lourd que l’air', 'heavier than air'), v ? 1.9 : 5.0, y0 + h - (v ? 2.0 : .85), d * tot(t, m.propane + .5), blanc, v ? .50 : .58); lab(_('détecteur', 'detector'), xd, yd + 1.15, d * kd, ROUGE, v ? .50 : .58);
      }
    },

    bilan(t) {
      const v = D.v, B = SC.bilan.beats, b1 = B[1].t0, b2 = B[2].t0, a = sc(t, SC.bilan.t0, b1), b = sc(t, b1, b2), c = sc(t, b2), m = { ...M_('bilan', 0, 'masse', 'unite'), ...M_('bilan', 1, 'tableau', 'additionne'), ...M_('bilan', 2, 'balance', 'compter') };
      if (a > 0) { Qu.tuile('Cu', v ? 0 : -5.6, v ? 3.4 : .3, v ? 3.6 : 5.0, a, { e: 1 }); const x = v ? 0 : 4.8, y = v ? -.85 : 1.35, w = v ? 6.0 : 7.0; Qu.balance(x, y, w, 63.55, a, { d: 2, dessus: P => Qu.echantillon('Cu', P[0], P[1] + .06, w * .62, a, { g: 63.55, cm: 9 }) }); lab(n(_('1 mole de cuivre : 63,55 g', '1 mole of copper: 63,55 g')), x, y - .39 * w - (v ? .75 : .85), a * tot(t, m.masse), VERT, v ? .54 : .64); D.big(n('63,55 g/mol'), x, y - .39 * w - (v ? 1.75 : 1.95), v ? .72 : .86, a * tot(t, m.unite), { w: 800, note: false, c: V_ }); }
      if (b > 0) { const T = v ? [0, 3.1, .52] : [-5.5, .3, .60]; St.tableau(...T, { f: false, al: b, texte: true, couleur: z => (z === 1 || z === 8 ? '#ffcf70' : '#e9ecf4'), marque: [1, 8], mal: tot(t, m.tableau) }); Qu.somme('H₂O', v ? .2 : 5.6, v ? .2 : 2.4, v ? .72 : .82, b, { k: i => tot(t, m.additionne - .4 + i * .4), kt: tot(t, m.additionne + .7) }); D.big('H₂O', v ? 0 : 5.6, v ? -4.6 : -3.1, v ? .9 : 1.1, b * tot(t, m.additionne - .4) * (v ? 1 : 1), { w: 800, note: false }); }
      if (c > 0) { const x = v ? 0 : -4.9, y = v ? 2.4 : 1.0, w = v ? 7.0 : 7.8; Qu.balance(x, y, w, 12.01, c, { d: 2, dessus: P => Qu.echantillon('C', P[0], P[1] + .06, w * .62, c, { g: 34 }) }); const X = v ? 0 : 5.0, Y = v ? -2.7 : .5, r = v ? 1.9 : 2.5, q = c * seg(t, m.compter - .6, m.compter); D.loupe(null, X, Y, r, q, () => Qu.reseau('C', .52, r * 1.1, 1, { t })); lab(n(NA) + _(' atomes', ' atoms'), X, Y - r - (v ? .68 : .85), c * tot(t, m.compter), VERT, v ? .60 : .70); if (!v) D.arrow(-.6, .5, 2.1, .5, q, INK, .12); }
    }
  };
}
