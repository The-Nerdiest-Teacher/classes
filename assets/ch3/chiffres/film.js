/* what this film shares with its activities: the metals of the axis, a bag of sugar */
const CS = {
  METAUX: () => [[8.8, S3.mot('laiton', 'brass'), '#9a7a1c'], [10.4, S3.mot('argent', 'silver'), '#76819a'], [13.1, S3.mot('or 14 carats', '14-karat gold'), '#c98f1a'], [15.5, S3.mot('or 18 carats', '18-karat gold'), '#c98f1a'], [19.3, S3.mot('or pur', 'pure gold'), '#c98f1a']],
  n: s => Me.ecris(s),
  /* a paper bag of sugar: (x, y) = middle of its foot, h = height */
  sucre(x, y, h, al) {
    if (al < .01) return; const w = .62 * h, P = (a, b) => [x + a * w, y + b * h]; D.pic('ombre', x, y, w * 1.6, al * .5, 0, .16); D.ligne([P(-.5, 0), P(.5, 0), P(.5, .86), P(.40, 1), P(-.40, 1), P(-.5, .86)], '#a9b4c9', .04, al, { ferme: 1, plein: '#fbfcff' }); D.ligne([P(.5, 0), P(.36, 0), P(.36, .86), P(.40, 1), P(.5, .86)], '#d5dcea', 0, al, { ferme: 1, plein: '#e3e9f4' }); D.ligne([P(-.5, .86), P(.5, .86)], '#c5cede', .035, al); D.plaque(x - .07 * w, y + .44 * h, .84 * w, .42 * h, '#2f7fc4', al, .04 * h); D.big(S3.mot('SUCRE', 'SUGAR'), x - .07 * w, y + .51 * h, .115 * h, al, { w: 800, note: false, c: '#ffffff' }); D.big(CS.n('1 300 g'), x - .07 * w, y + .355 * h, .095 * h, al, { w: 700, note: false, c: '#ffffff' });
  }
};

function creerFilm({ at, SC, _, LG }) {
  const { lab, vu, sc, tot, ROUGE, BLEU, VERT, OR, GRIS } = S3, blanc = '#ffffff', R_ = '#c2262e', V_ = '#157a45', B_ = '#1f55e0', E_ = Me.C.est, dbt = (n, i = 0) => SC[n].beats[i].t0, fin = (n, i) => SC[n].beats[i].off, n = CS.n;
  const M_ = (sc_, i, ...noms) => Object.fromEntries(noms.map(q => [q, at(sc_, i, q)]));
  const cs = k => k === 1 ? _('1 chiffre significatif', '1 significant digit') : k + _(' chiffres significatifs', ' significant digits');
  /* a white plate behind a big number */
  const pl = (x, y, w, h, al, c = '#ffffff') => D.plaque(x, y, w, h, c, al * .96, .14);
  /* the ring in its cylinder: k = 0 (above the water) to 1 (at the bottom) */
  const cyl = (x, y, w, h, al, k, V) => Me.cylindre(x, y, w, h, al, { v: V, dans: b => { if (k > .001) Me.bague(x, L(y + h * 1.12, b + .20 * w, k), .36 * w, al * cl(k * 8), { ombre: 0 }); } });
  /* a column of numbers with the decimal points lined up: L_ = [[text, opacity], ...], the last one under the line. Gives back the x of the decimal place j */
  const colonne = (L_, x, y, z, dy, al, t, o = {}) => {
    const l = D.width('0', z * D.u, 750) / D.u, lv = D.width(LG === 'en' ? '.' : ',', z * D.u, 750) / D.u; L_.forEach(([s, a, op], j) => { if (a < .01) return; const Y = y - j * dy - (j === L_.length - 1 ? .28 : 0), [e, d = ''] = s.split(','), num = e + d; let vu_ = 0; const pre = num.replace(/^0+/, '').length; [...num].forEach((c, i) => { const zero = i < num.length - pre, der = i === num.length - 1, X = i < e.length ? x - (e.length - i) * l + l / 2 : x + lv + (i - e.length) * l + l / 2; D.big(c, X, Y, z, al * a, { w: 750, note: false, c: zero ? (num[i] === '0' && i === e.length - 1 ? Me.C.zero : Me.C.zero) : der ? Me.C.est : Me.C.sur }); }); D.big(LG === 'en' ? '.' : ',', x + lv / 2, Y, z, al * a, { w: 750, note: false }); if (op) D.big(op, x - (o.g || 3.4) * l, Y, z, al * a, { w: 750, note: false }); });
    const Y = y - (L_.length - 2) * dy - dy / 2 - .10; D.ligne([[x - (o.g || 3.4) * l - l * .5, Y], [x + lv + (o.d || 2) * l + .1, Y]], INK, .07, al * L_[L_.length - 1][1]); return j => x + lv + j * l + l / 2;
  };
  const METAUX = CS.METAUX();
  /* the axis of the densities */
  const axe = (x, y, w, al, o) => Me.axe(x, y, w, al, { min: 6, max: 22, pas: 4, mot: 'g/mL', M: METAUX, rangs: D.v ? 3 : 2, size: D.v ? .44 : .50, ...o });

  return {
    0(t) {
      const v = D.v, b1 = dbt(0, 1), b2 = dbt(0, 2), a = sc(t, SC[0].t0, b1), b = sc(t, b1, b2), c = sc(t, b2), m = { ...M_(0, 0, 'bague', 'dire'), ...M_(0, 1, 'pese', 'volume', 'divise'), ...M_(0, 2, 'ecran', 'cinq') };
      if (a > 0) { Me.bague(0, v ? .9 : .7, v ? 2.9 : 2.7, a); lab(_('quelle masse volumique?', 'what density?'), 0, v ? -3.0 : -2.9, a * tot(t, m.dire), OR, v ? .62 : .70); }
      if (b > 0) {
        const xb = v ? -2.4 : -5.0, yb = v ? .2 : .4, w = v ? 5.6 : 7.2, xc = v ? 3.3 : 4.6, yc = v ? -4.4 : -3.6, h = v ? 8.8 : 7.3, wc = v ? 1.7 : 1.9, k = seg(t, m.volume - .5, m.volume + .5); Qu.balance(xb, yb, w, 6.21 * seg(t, m.pese - .1, m.pese + .6), b, { dessus: P => Me.bague(P[0], P[1] + .40, v ? .85 : 1.0, b) }); cyl(xc, yc, wc, h, b, k, 50 + .4 * k); const q = b * tot(t, m.volume);
        lab(_('masse', 'mass'), xb, yb - .39 * w - .55, b * tot(t, m.pese), blanc, v ? .54 : .6); lab('volume', xc, yc - .6, q * (v ? 1 : 0), blanc, .54); if (!v) lab('volume', xc + 2.6, yc + .5 * h, q, blanc, .6); const e = b * tot(t, m.divise); if (e > .01) { D.ball_([v ? .95 : .3, v ? -2.2 : -1.2], v ? .55 : .72, '#ffffff', e); D.ring(v ? .95 : .3, v ? -2.2 : -1.2, v ? .55 : .72, e, INK, .07); D.big('÷', v ? .95 : .3, v ? -2.2 : -1.2, v ? .8 : 1.05, e, { w: 800, note: false }); }
      }
      if (c > 0) {
        const x = v ? 0 : -5.4, y = v ? 2.1 : 0, w = v ? 4.9 : 5.6, X = v ? 0 : 4.6, Y = v ? -2.6 : .5, s = v ? 1.15 : 1.5, k = lin(t, m.ecran - .2, m.ecran + 1.0), T = n('15,525'); Me.calculette(x, y, w, T.slice(0, Math.round(k * T.length)) || '0', c); const P = Me.num(T + ' g/mL', X, Y, s, c * tot(t, m.ecran + .8), { nu: 1 }); let j = 0; P.forEach(([px, , pw], i) => { if (!/\d/.test(T[i] || '')) return; const q = c * tot(t, m.cinq + j++ * .13); D.big('?', px, Y - s * 1.05, s * .72, q, { w: 800, note: false, c: E_ }); });
      }
    },

    1(t) {
      const v = D.v, b1 = dbt(1, 1), b2 = dbt(1, 2), a = sc(t, SC[1].t0), m = { ...M_(1, 0, 'menisque', 'hauteur', 'bas'), ...M_(1, 1, 'entre', 'certains'), ...M_(1, 2, 'dix', 'estime') };
      const xc = v ? -3.0 : -6.9, yc = v ? -5.0 : -3.7, h = v ? 9.6 : 7.4, w = v ? 1.6 : 1.9, C = cyl(xc, yc, w, h, a, 1, 50.4), Yn = C.Y(50.4), X = v ? 2.1 : .6, Y = v ? 2.2 : .1, r = v ? 3.05 : 3.65, u = v ? 1.35 : 1.65, o = a * seg(t, m.menisque - .8, m.menisque);
      D.loupe([xc + w * .30, Yn], X, Y, r, o, () => { Me.lecture('cylindre', 0, 0, r * 1.12, 2.1 * r, 1, { v: 50.4, c: 50.4, u, dix: seg(t, m.dix - .3, m.dix + .5), fil: seg(t, m.bas - .3, m.bas + .2) }); const q = seg(t, m.entre - .3, m.entre + .3) * (1 - seg(t, m.dix - .6, m.dix)); for (const e of [50, 51]) D.ligne([[-r * .56, (e - 50.4) * u], [r * .56, (e - 50.4) * u]], B_, .09, q * .75); });
      const ye = L(Yn + (v ? 2.6 : 2.4), Yn, ez(seg(t, m.hauteur - .8, m.hauteur + .2))), xe = xc - (v ? 1.85 : 2.55), re = v ? .48 : .68, ae = a * seg(t, m.hauteur - 1.2, m.hauteur - .6); D.ligne([[xe + re * 1.05, ye], [xc - .1, Yn]], INK, .05, ae, { tirets: 1 }); Me.oeil(xe, ye, re, 1, ae);
      const an = tot(t, m.bas) * (1 - seg(t, b1 - .3, b1)); D.nom(_('bas du ménisque', 'bottom of the meniscus'), v ? X : X + 6.9, v ? Y - r - .75 : Y - .1, [v ? X + .4 : X + .5, Y - .08], { al: a * an, size: v ? .50 : .56 });
      const xn = v ? 2.1 : 7.55, yn = v ? -2.7 : .5, s = v ? 1.10 : 1.25, kc = tot(t, m.certains), ke = tot(t, m.estime); if (t > b1 - .2) { const q = a * seg(t, m.entre - .2, m.entre + .3); pl(xn, yn, v ? 5.8 : 5.9, v ? 1.9 : 2.2, q); Me.num(n('50,4 mL'), xn, yn + .12, s, q, { sous: kc, k: i => i === 0 || i === 1 ? 1 : seg(t, m.estime - .3, m.estime + .1) }); }
      lab(_('5 et 0 : certains', '5 and 0: certain'), xn, yn - (v ? 1.55 : 1.85), a * kc, BLEU, v ? .50 : .56); lab(_('4 : estimé', '4: estimated'), xn, yn - (v ? 2.35 : 2.75), a * ke, OR, v ? .50 : .56);
    },

    2(t) {
      const v = D.v, b1 = dbt(2, 1), b2 = dbt(2, 2), b3 = dbt(2, 3), a = sc(t, SC[2].t0, b1), b = sc(t, b1, b3), c = sc(t, b3), m = { ...M_(2, 0, 'certains', 'estime', 'cs'), ...M_(2, 1, 'becher', 'cylindre', 'burette'), ...M_(2, 2, 'fin', 'nombre'), ...M_(2, 3, 'balance', 'dernier') };
      if (a > 0) {
        const s = v ? 2.0 : 2.6, y = v ? 1.2 : .9; pl(0, y - (v ? .3 : .15), v ? 9.6 : 13.2, v ? 5.2 : 4.6, a); const P = Me.num(n('50,4 mL'), 0, y + (v ? .9 : .7), s, a, { sous: seg(t, m.certains - .2, m.certains + .2) }), xa = (P[0][0] + P[1][0]) / 2, xe = P[3][0]; D.big(_('certains', 'certain'), xa, y - (v ? .85 : 1.3), v ? .60 : .78, a * tot(t, m.certains), { w: 700, note: false, c: B_ }); D.big(_('estimé', 'estimated'), xe + (v ? .5 : .4), y - (v ? 1.75 : 1.3) , v ? .60 : .78, a * tot(t, m.estime), { w: 700, note: false, c: E_ }); if (v) D.ligne([[xe, y - .55], [xe, y - 1.35]], E_, .05, a * tot(t, m.estime));
        lab(cs(3), 0, v ? -3.2 : -3.1, a * tot(t, m.cs), VERT, v ? .66 : .78);
      }
      if (b > 0) {
        const X = v ? [-3.65, 0, 3.65] : [-7.3, 0, 7.3], T = [m.becher, m.cylindre, m.burette], K = ['becher', 'cylindre', 'burette'], N = ['22 mL', '21,6 mL', '21,63 mL'], U = v ? [1.35, 1.0, .82] : [1.9, 1.25, 1.0], V = [22, 21.6, 21.63], kn = tot(t, m.nombre), noms = [_('bécher', 'beaker'), _('cylindre', 'cylinder'), 'burette'];
        X.forEach((x, i) => {
          const q = b * seg(t, T[i] - .8, T[i] - .2), xv = v ? x : x - 2.0, yv = v ? 2.0 : -1.35, h = v ? 3.1 : 4.9, xw = v ? x : x + 1.05, yw = v ? -.65 : 1.05, W = v ? 3.2 : 3.1, H = v ? 4.2 : 4.9; if (q < .01) return;
          if (i === 0) { const z = v ? 1.7 : 2.0; Ch.verre('becher', xv - (v ? 0 : .1), yv, z, { niveau: .44, couleur: '#8ecbf5', al: q }); for (let j = 1; j < 5; j++) D.ligne([[xv - .1 - z * .30, yv + z * (.03 + j * .185)], [xv - .1 - z * .06, yv + z * (.03 + j * .185)]], '#3d465c', .035, q); }
          if (i === 1) Me.cylindre(xv, yv, v ? .52 : .78, h, q, { v: 43, pas: 5, chiffres: 0 }); if (i === 2) Me.burette(xv, yv - (v ? 0 : .1), h + (v ? 0 : .2), q, { v: 21.6 });
          Me.fenetre(K[i], xw, yw, W, H, q, { v: V[i], u: U[i], fil: 1 }); Me.num(n(N[i]), v ? x : x - .3, v ? -3.35 : -2.15, v ? .66 : .92, q * tot(t, T[i]), { sous: seg(t, m.fin - .2, m.fin + .3) }); const e = q * kn; lab(String(i + 2) + (v ? '' : _(' chiffres', ' digits')), v ? x : x - .3, v ? -4.25 : -3.35, e, VERT, v ? .54 : .58);
        }); if (v) lab(_('chiffres significatifs', 'significant digits'), 0, -5.30, b * kn, blanc, .44);
      }
      if (c > 0) {
        const x = v ? 0 : -4.6, y = v ? 2.6 : 1.0, w = v ? 7.6 : 8.4, X = v ? 0 : 5.6, Y = v ? -2.4 : .5, e = tot(t, m.dernier); Qu.balance(x, y, w, 6.21, c, { dessus: P => Me.bague(P[0], P[1] + .48, v ? 1.05 : 1.2, c) }); pl(X, Y, v ? 6.8 : 6.8, v ? 2.3 : 2.6, c * seg(t, m.dernier - .6, m.dernier - .1)); Me.num(n('6,21 g'), X, Y + .12, v ? 1.45 : 1.65, c * seg(t, m.dernier - .6, m.dernier - .1), { sous: 1, nu: 0 }); lab(_('estimé par la balance', 'estimated by the balance'), X, Y - (v ? 1.85 : 2.1), c * e, OR, v ? .56 : .60);
      }
    },

    3(t) {
      const v = D.v, b1 = dbt(3, 1), b2 = dbt(3, 2), b3 = dbt(3, 3), a = sc(t, SC[3].t0, b2), c = sc(t, b2, b3), d = sc(t, b3), m = { ...M_(3, 0, 'g', 'kg'), ...M_(3, 1, 'debut', 'non'), ...M_(3, 2, 'milieu', 'fin', 'oui'), ...M_(3, 3, 'premier') };
      if (a > 0) {
        const X = v ? -.55 : 2.0, y1 = v ? .9 : 1.9, y2 = v ? -1.9 : -.9, s = v ? 1.08 : 1.45, g = 1 - seg(t, m.debut - .3, m.debut + .3), al1 = a * seg(t, m.g - .3, m.g + .1), al2 = a * seg(t, m.kg - .3, m.kg + .1), k = seg(t, m.non - .2, m.non + .3); Me.bague(v ? 0 : -7.4, v ? 3.7 : .2, v ? 1.35 : 1.7, a); pl(v ? 0 : X, v ? (y1 + y2) / 2 - .35 : .05, v ? 10.4 : 11.2, v ? 6.2 : 7.2, a * seg(t, m.g - .6, m.g - .1)); Me.num(n('6,21 g'), X, y1, s, al1, { nu: g, sous: k }); D.big('=', X, (y1 + y2) / 2, s * .72, al2, { w: 700, note: false }); const P = Me.num(n('0,00621 kg'), X, y2, s, al2, { nu: g, sous: k });
        const x0 = (P[0][0] + P[3][0]) / 2; if (al2 > .01) D.ligne([[P[0][0] - .3, y2 + s * .58], [P[3][0] + .3, y2 + s * .58]], '#6d7894', .06, a * (1 - g)); lab(_('placent la virgule', 'place the decimal point'), v ? x0 + .9 : x0 + (LG === 'en' ? .9 : .4), y2 - (v ? 1.35 : 1.6), a * (1 - g) * (1 - .0), GRIS, v ? .50 : .56); lab('3', v ? 4.4 : X + 6.9, y1, a * k, VERT, v ? .66 : .8); lab('3', v ? 4.4 : X + 6.9, y2, a * k, VERT, v ? .66 : .8);
      }
      if (c > 0) {
        const y1 = v ? 2.2 : 1.6, y2 = v ? -1.4 : -1.4, s = v ? 1.45 : 1.75, k = seg(t, m.oui - .2, m.oui + .3), X = v ? -.6 : -2.6; for (const [T, y, mm, i, nom, q] of [['20,05 g', y1, m.milieu, 1, _('au milieu', 'in the middle'), 4], ['50,0 mL', y2, m.fin, 3, _('à la fin', 'at the end'), 3]]) { const e = c * seg(t, mm - .4, mm + .1); pl(v ? 0 : -2.6, y, v ? 9.6 : 9.0, v ? 2.3 : 2.5, e); const P = Me.num(n(T), X, y + .1, s, e, { sous: k }); lab(nom, v ? 0 : 7.2, v ? y - 1.65 : y, e, blanc, v ? .52 : .60); for (const j of i === 1 ? [1, 3] : [3]) D.ring(P[j][0], y + .1, s * .52, e * (1 - k), R_, .08); lab(String(q), v ? 4.1 : 3.4, y, c * k, VERT, v ? .70 : .85); }
      }
      if (d > 0) {
        const s = v ? 1.75 : 2.3, y = v ? .3 : -.3, T = n('0,0300 L'), al = d; pl(0, y - .3, v ? 9.8 : 13.4, v ? 3.8 : 4.6, al); const P = Me.num(T, 0, y, s, al, { sous: seg(t, m.premier, m.premier + .4) }), e = tot(t, m.premier); D.arrow(P[3][0], y + s * (v ? 1.62 : 1.36), P[3][0], y + s * .70, al * e, V_, .14); lab(_('on commence ici', 'start here'), P[3][0], y + s * (v ? 1.62 : 1.36) + .42, al * e, VERT, v ? .54 : .60); [3, 4, 5].forEach((i, j) => D.big(String(j + 1), P[i][0], y - s * .98, s * .40, al * tot(t, m.premier + .5 + j * .4), { w: 800, note: false, c: V_ }));
      }
    },

    4(t) {
      const v = D.v, b1 = dbt(4, 1), b2 = dbt(4, 2), b3 = dbt(4, 3), a = sc(t, SC[4].t0, b1), b = sc(t, b1, b2), c = sc(t, b2, b3), d = sc(t, b3), m = { ...M_(4, 0, 'sac', 'gramme', 'centaine'), ...M_(4, 1, 'un', 'puissance'), ...M_(4, 2, 'deux', 'quatre'), ...M_(4, 3, 'geants', 'minuscules') };
      if (a > 0) {
        CS.sucre(v ? 0 : -6.6, v ? .6 : -3.2, v ? 4.6 : 6.4, a); const X = v ? 0 : 3.4, w = v ? 9.4 : 11, l = (y, nom, e, r, k) => { const q = a * seg(t, e - .4, e + .1), f = g => X - w * .42 + (g - 1150) / 300 * w * .84; if (q < .01) return; pl(X, y, w, v ? 2.3 : 2.9, q); const Y = y - (v ? .25 : .35); D.plaque(f(1300), Y, Math.max(.16, f(1300 + r) - f(1300 - r)), .44, '#ffa63d', q, .02); D.ligne([[f(1150), Y], [f(1450), Y]], INK, .06, q); for (const g of [1200, 1300, 1400]) { D.ligne([[f(g), Y + .16], [f(g), Y - .16]], INK, .06, q); D.big(S3.nb(g), f(g), Y - .52, v ? .42 : .50, q, { w: 600, note: false }); } D.big(nom, X, y + (v ? .72 : .92), v ? .46 : .58, q, { w: 700, note: false }); };
        l(v ? -1.5 : 1.7, _('au gramme près : de ' + n('1 299') + ' à ' + n('1 301 g'), 'to the nearest gram: ' + n('1 299') + ' to ' + n('1 301 g')), m.gramme, 1); l(v ? -4.2 : -1.8, _('à la centaine près : de ' + n('1 200') + ' à ' + n('1 400 g'), 'to the nearest hundred: ' + n('1 200') + ' to ' + n('1 400 g')), m.centaine, 100);
      }
      if (b > 0) {
        const s = v ? 1.75 : 2.5, y = .6, T = n('1,3 × 10³ g'); pl(0, y - .3, v ? 10.2 : 15, v ? 4.6 : 5.0, b); const P = Me.num(T, 0, y + .4, s, b, { sous: 0 }), ac = (i, j, nom, e, c_) => { const x0 = P[i][0] - P[i][2] / 2, x1 = P[j][0] + P[j][2] / 2, Y = y + .4 - s * .72, q = b * seg(t, e - .3, e + .1); D.ligne([[x0, Y + .16], [x0, Y], [x1, Y], [x1, Y + .16]], c_, .07, q); D.big(nom, (x0 + x1) / 2, Y - (v ? .55 : .62), v ? .50 : .64, q, { w: 700, note: false, c: c_ }); }; ac(0, 2, _('de 1 à 10', 'from 1 to 10'), m.un, B_); ac(6, 8, _('puissance de dix', 'power of ten'), m.puissance, V_);
      }
      if (c > 0) {
        for (const [T, nom, k, y, e] of [['1,3 × 10³ g', _('à la centaine près', 'to the nearest hundred'), 2, v ? 2.3 : 1.75, m.deux], ['1,300 × 10³ g', _('au gramme près', 'to the nearest gram'), 4, v ? -1.9 : -1.75, m.quatre]]) { const q = c * seg(t, e - .4, e + .1), s = v ? 1.2 : 1.55; pl(v ? 0 : -2.4, y, v ? 9.8 : 11.4, v ? 2.2 : 2.6, q); Me.num(n(T), v ? 0 : -2.4, y + .1, s, q, { sous: 1 }); lab(cs(k) + (v ? '|' : '|') + nom, v ? 0 : 7.1, v ? y - 1.95 : y, q * tot(t, e + .4), VERT, v ? .50 : .56); }
      }
      if (d > 0) {
        const L_ = [[v ? '602 000 000 000|000 000 000 000' : '602 000 000 000 000 000 000 000', '6,02 × 10²³', _('particules dans une mole', 'particles in one mole'), m.geants, v ? 2.6 : 1.9], [v ? '0,000 000 000 000|000 000 000 019 9 g' : '0,000 000 000 000 000 000 000 019 9 g', '1,99 × 10⁻²³ g', _('masse d’un atome de carbone', 'mass of one carbon atom'), m.minuscules, v ? -2.5 : -2.0]];
        for (const [lg, T, nom, e, y] of L_) { const q = d * seg(t, e - .5, e), k = d * seg(t, e + .3, e + .8), z = LG === 'en' ? (lg.startsWith('6') ? lg.replace(/ /g, ',').replace('|', ',|') : lg.replace(',', '.')) : lg; pl(0, y, v ? 10.4 : 20.4, v ? 4.6 : 3.5, q); D.big(nom, 0, y + (v ? 1.85 : 1.28), v ? .46 : .52, q, { w: 650, note: false, c: '#4a5674' }); D.big(z, v ? 0 : -3.4, y + (v ? .75 : -.25), v ? .50 : .56, q, { w: 650, note: false }); if (!v) D.big('=', 3.7, y - .25, .8, k, { w: 700, note: false }); Me.num(n(T), v ? 0 : 4.3, v ? y - 1.15 : y - .25, v ? 1.05 : .88, k, { al: v ? '' : 'left' }); }
      }
    },

    5(t) {
      const v = D.v, b1 = dbt(5, 1), b2 = dbt(5, 2), b3 = dbt(5, 3), a = sc(t, SC[5].t0, b1), b = sc(t, b1, b3), d = sc(t, b3), m = { ...M_(5, 0, 'avant', 'apres'), ...M_(5, 1, 'aligne', 'colonne'), ...M_(5, 2, 'volume', 'seul'), ...M_(5, 3, 'somme', 'cent') };
      if (a > 0) {
        const k = ez(seg(t, m.apres - .9, m.apres - .1)), X = v ? [-2.75, 2.75] : [-1.2, 5.6], y = v ? .5 : .35, W = v ? 4.6 : 4.8, H = v ? 6.0 : 5.2; cyl(v ? 0 : -7.6, v ? 6 : -3.7, v ? .01 : 2.0, v ? .01 : 7.5, a * (v ? 0 : 1), k, 50 + .4 * k);
        [[50, m.avant, '50,0 mL', _('avant la bague', 'before the ring')], [50.4, m.apres, '50,4 mL', _('avec la bague', 'with the ring')]].forEach(([V, e, T, nom], i) => { const q = a * seg(t, e - .5, e); Me.fenetre('cylindre', X[i], y, W, H, q, { v: V, c: 50.4, u: v ? 1.35 : 1.5, fil: 1 }); lab(nom, X[i], y + H / 2 + (v ? .55 : .48), q, blanc, v ? .50 : .56); Me.num(n(T), X[i], y - H / 2 - (v ? .85 : .72), v ? .86 : .98, q * tot(t, e)); });
      }
      if (b > 0) {
        const s = v ? 1.75 : 2.0, x = v ? .3 : -3.0, y = v ? 2.9 : 2.0, dy = v ? 1.95 : 1.95, q = seg(t, m.volume - .3, m.volume + .1), kc = seg(t, m.colonne - .3, m.colonne + .2), ka = seg(t, m.aligne - .3, m.aligne + .2), l = D.width('0', s * D.u, 750) / D.u; pl(v ? 0 : -4.0, v ? .7 : -.1, v ? 9.6 : 11.0, v ? 7.4 : 7.5, b); const lv = D.width(LG === 'en' ? '.' : ',', s * D.u, 750) / D.u; D.plaque(x + lv + l / 2, y - dy - .1, l * 1.2, 2 * dy + s * 1.3, '#ffe3a1', b * kc, .1); D.ligne([[x + lv / 2, y + s * .75], [x + lv / 2, y - 2 * dy - s * .85]], '#7d8bb0', .05, b * ka * (1 - .4 * kc), { tirets: 1 }); colonne([['50,4', 1], ['50,0', 1, '−'], ['0,4', q]], x, y, s, dy, b, t, { g: 3.1, d: 1.6 });
        const X = v ? 0 : 6.4, k1 = b * tot(t, m.colonne), k2 = b * tot(t, m.seul); if (v) { lab(_('dixièmes', 'tenths'), 3.2, 4.0 + .75, k1, OR, .46); lab(cs(1) + '!', 0, -4.2, k2, ROUGE, .62); } else { lab(_('dernière colonne connue :|les dixièmes', 'last known column:|the tenths'), X, 1.6, k1, OR, .56); lab(cs(1) + '!', X, -2.3, k2, ROUGE, .66); }
      }
      if (d > 0) {
        const s = v ? 1.6 : 1.9, x = v ? .1 : -3.0, y = v ? 2.9 : 2.0, dy = v ? 1.9 : 1.95, q = seg(t, m.somme - .3, m.somme + .1), ke = tot(t, m.cent), l = D.width('0', s * D.u, 750) / D.u, lv = D.width(LG === 'en' ? '.' : ',', s * D.u, 750) / D.u; pl(v ? 0 : -3.4, v ? .8 : -.1, v ? 10.6 : 13.4, v ? 7.2 : 7.5, d); D.plaque(x + lv + l * 1.5, y - dy - .1, l * 1.05, 2 * dy + s * 1.3, '#dfe4ee', d * seg(t, m.cent - .3, m.cent + .1), .1); const J = colonne([['102,50', 1], ['1,2', 1, '+'], ['103,7', q]], x, y, s, dy, d, t, { g: 4.2, d: 2.4 }); D.big('?', J(1), y - dy, s, d * ke, { w: 800, note: false, c: R_ }); D.big('g', x + lv + l * 2.9, y - 2 * dy - .28, s * .62, d * q, { w: 700, note: false });
        lab(_('centièmes inconnus :|on arrête aux dixièmes', 'unknown hundredths:|stop at the tenths'), v ? 0 : 6.9, v ? -4.2 : .4, d * ke, OR, v ? .54 : .56);
      }
    },

    6(t) {
      const v = D.v, b1 = dbt(6, 1), b2 = dbt(6, 2), b3 = dbt(6, 3), a = sc(t, SC[6].t0, b2), c = sc(t, b2, b3), d = sc(t, b3), m = { ...M_(6, 0, 'masse', 'estime'), ...M_(6, 1, 'min', 'calc'), ...M_(6, 2, 'moins', 'un'), ...M_(6, 3, 'reponse', 'dire') };
      /* the division written as a fraction */
      const frac = (x, y, s, al, o = {}) => { Me.num(n('6,21 g'), x, y + s * .80, s, al, { sous: o.sous || 0 }); D.ligne([[x - s * 2.0, y], [x + s * 2.0, y]], INK, .08, al); Me.num(n(o.V || '0,4 mL'), x, y - s * .82, s, al, { sous: o.sous || 0 }); };
      if (a > 0) {
        const kg = ez(seg(t, m.min - 1.3, m.min - .5)), s = v ? L(1.5, 1.05, kg) : L(1.7, 1.3, kg), x = L(0, v ? -2.6 : -7.0, kg), y = v ? L(.9, 3.6, kg) : L(.7, 1.6, kg), ke = tot(t, m.estime), kb = ez(seg(t, m.min - .6, m.min + .6)), kc = seg(t, m.calc - .3, m.calc + .6); pl(x, y, s * 4.7, s * 3.2, a); frac(x, y, s, a); lab(n('0,3') + _(' ou ', ' or ') + n('0,5') + ' mL?', x, y - s * 1.6 - (v ? .6 : .6), a * ke, OR, v ? .56 : .64);
        axe(v ? -.2 : 3.6, v ? -4.0 : -2.7, v ? 9.4 : 12.0, a * seg(t, m.min - 1.0, m.min - .4), { bande: [12.4, 20.7], kb }); lab(_('de 12 à 21 g/mL', 'from 12 to 21 g/mL'), v ? 1.7 : 3.0, v ? -.75 : .35, a * tot(t, m.min + .3), OR, v ? .50 : .60); Me.calculette(v ? 2.9 : 8.3, v ? 3.0 : 1.95, v ? 3.5 : 3.1, n('15,525'), a * seg(t, m.calc - .9, m.calc - .3), { n: 1, k: kc });
      }
      if (c > 0) {
        const s = v ? 1.3 : 1.6, L_ = [['6,21 g', 3, v ? 3.8 : 2.5], ['0,4 mL', 1, v ? 1.1 : -.05]], q = tot(t, m.moins), e = tot(t, m.un); pl(0, v ? .4 : -.2, v ? 10 : 15.4, v ? 9.2 : 7.5, c); L_.forEach(([T, k, y], i) => { Me.num(n(T), v ? -2.2 : -3.8, y, s, c, { sous: 1 }); D.big(k + (k > 1 ? _(' chiffres', ' digits') : _(' chiffre', ' digit')), v ? 2.9 : 3.8, y, v ? .66 : .85, c, { w: 700, note: false, c: i && q ? melange(INK, E_, q) : INK }); if (i) D.cadreDe(v ? 0 : 0, y - .02, v ? 9.4 : 14.4, s * 1.55, c * q, E_); }); D.ligne([[v ? -4.6 : -7.0, v ? -.55 : -1.62], [v ? 4.6 : 7.0, v ? -.55 : -1.62]], INK, .07, c); D.big(_('réponse', 'answer'), v ? -2.2 : -3.8, v ? -1.9 : -2.8, v ? .85 : 1.05, c, { w: 700, note: false }); D.big(_('1 chiffre', '1 digit'), v ? 2.9 : 3.8, v ? -1.9 : -2.8, v ? .85 : 1.05, c * e, { w: 800, note: false, c: V_ });
      }
      if (d > 0) {
        const kd = tot(t, m.dire), y = v ? 2.9 : 2.4, s = v ? 1.25 : 1.5; pl(0, y, v ? 9.6 : 12, v ? 2.4 : 2.6, d); Me.num(n('2 × 10¹ g/mL'), 0, y + .05, s, d * tot(t, m.reponse), { sous: 1 }); const X = axe(v ? -.2 : -.2, v ? -3.6 : -2.8, v ? 9.4 : 18, d, { bande: [12.4, 20.7] }); for (const q of [13.1, 15.5, 19.3]) D.big('?', X(q) + (v ? 0 : 0), v ? -4.0 + 4.05 : .15, v ? .8 : .9, d * kd, { w: 800, note: false, c: R_ });
      }
    },

    7(t) {
      const v = D.v, b1 = dbt(7, 1), b2 = dbt(7, 2), a = sc(t, SC[7].t0, b2), c = sc(t, b2), m = { ...M_(7, 0, 'becher', 'plonge'), ...M_(7, 1, 'quarante', 'deplacee'), ...M_(7, 2, 'seize', 'carats') };
      if (a > 0) {
        const kg = v ? 0 : ez(seg(t, m.quarante - 1.4, m.quarante - .5)), x = v ? 0 : L(0, -4.4, kg), y = v ? -.1 : -.6, w = v ? 7.4 : 7.8, h = v ? 3.1 : 3.1, k = ez(seg(t, m.plonge - .3, m.plonge + 1.2)), g = .40 * seg(t, m.plonge + .7, m.plonge + 1.3), yr = L(y + h + 1.7, y + h * .34, k), ht = v ? 5.4 : 4.1; const P = Qu.balance(x, y, w, g, a, { dessus: p => { Ch.verre('becher', p[0], p[1] + .02, h, { niveau: .66 + .012 * k, couleur: '#8ecbf5', al: a, dans: () => {} }); } }); Me.pendue(x, yr, .62, [x, ht], a); D.ligne([[x - 1.1, ht], [x + 1.1, ht]], '#6d7894', .14, a);
        const e = tot(t, m.quarante), f = tot(t, m.deplacee), X = v ? 0 : 6.2; if (e > .01) { if (v) { lab(_('eau déplacée : ', 'water displaced: ') + n('0,40 g'), 0, -3.85, a * f, BLEU, .56); D.big('V = ' + n('0,40 mL'), 0, -4.95, .80, a * tot(t, m.deplacee + .8), { w: 750, note: false }); } else { pl(X, 1.3, 7.0, 2.2, a * e); Me.num(n('0,40 g'), X, 1.4, 1.35, a * e, { sous: 1 }); lab(_('masse de l’eau déplacée', 'mass of the water displaced'), X, -.45, a * f, BLEU, .56); lab(_('1 mL d’eau : 1 g', '1 mL of water: 1 g'), X, -1.45, a * tot(t, m.deplacee + .5), blanc, .52); D.big('V = ' + n('0,40 mL'), X, -2.75, .95, a * tot(t, m.deplacee + .9), { w: 750, note: false }); } }
      }
      if (c > 0) {
        const s = v ? 1.05 : 1.25, y = v ? 3.3 : 2.3, ks = tot(t, m.seize), kc = tot(t, m.carats); pl(0, y, v ? 10.4 : 18.6, v ? 3.6 : 3.0, c); if (v) { Me.calcul(['6,21 g', '÷', '0,40 mL'], 0, y + .85, s, c, { sous: 1 }); Me.calcul(['=', '16 g/mL'], 0, y - .85, s * 1.1, c * ks, { sous: 1 }); } else Me.calcul(['6,21 g', '÷', '0,40 mL', '=', '16 g/mL'], 0, y, s, c, { sous: 1, k: i => i < 3 ? 1 : ks });
        const ax = v ? -.2 : -.2, ay = v ? -3.4 : -2.9, X = axe(ax, ay, v ? 9.4 : 18, c, { bande: [15.15, 15.92], kb: ez(seg(t, m.seize - .2, m.seize + .6)) }); if (kc > .01) Me.bague(X(15.5), v ? ay + 3.55 : ay + 2.75, v ? .62 : .66, c * kc, { ombre: 0 });
      }
    },

    8(t) {
      const v = D.v, b1 = dbt(8, 1), b2 = dbt(8, 2), a = sc(t, SC[8].t0, b1), b = sc(t, b1, b2), c = sc(t, b2), m = { ...M_(8, 0, 'premier', 'cinq'), ...M_(8, 1, 'etapes', 'fin'), ...M_(8, 2, 'compte', 'defini'), ...M_(8, 3, 'deux', 'limite') };
      if (a > 0) for (const [T, R, y, haut, i] of [['15,525', '16', v ? 2.6 : 1.75, 1, 0], ['15,425', '15', v ? -2.3 : -1.95, 0, 1]]) {
        const s = v ? 1.15 : 1.45, q = a * (i ? seg(t, m.cinq + .9, m.cinq + 1.4) : 1), kp = tot(t, i ? m.cinq + 1.2 : m.premier), kr = tot(t, i ? m.cinq + 1.9 : m.cinq + .1), X = v ? -2.3 : -4.2; pl(v ? 0 : .5, y, v ? 10 : 17.4, v ? 3.4 : 3.1, q); const P = Me.num(n(T), X, y - .18, s, q, { n: 2, est: 0 }), x5 = P[3]; D.arrow(x5[0], y + s * .98, x5[0], y + s * .48, q * kp, haut ? R_ : B_, .12); D.ligne([[(P[1][0] + P[3][0]) / 2 + .10, y - s * .72], [(P[1][0] + P[3][0]) / 2 + .10, y + s * .50]], '#8e99ae', .05, q * kp, { tirets: 1 }); D.arrow(v ? .6 : .2, y, v ? 1.7 : 2.0, y, q * kr, INK, .12); D.big(R, v ? 3.0 : 3.9, y, s * 1.15, q * kr, { w: 800, note: false, c: V_ }); D.big(haut ? _('5 ou plus :|on monte', '5 or more:|round up') : _('moins de 5 :|on garde', 'less than 5:|keep it'), v ? 3.0 : 6.7, v ? y - 1.12 : y, v ? .40 : .54, q * kr, { w: 650, note: false, c: haut ? R_ : B_ });
      }
      if (b > 0) {
        const kf = tot(t, m.fin), H = v ? 4.2 : 3.2; lab(_('masse d’un lingot de ' + n('2,5 mL') + ' du même or', 'mass of a ' + n('2,5 mL') + ' ingot of the same gold'), 0, v ? 4.9 : 3.65, b, blanc, v ? .44 : .54); [[_('on garde tout', 'keep everything'), '15,525', '38,8125', '39 g', 1], [_('on arrondit au milieu', 'round in the middle'), '16', '40', '40 g', 0]].forEach(([nom, A, B, R, ok], i) => {
          const y = v ? (i ? -2.7 : 1.9) : (i ? -2.1 : 1.35), q = b * seg(t, m.etapes - .5 + i * 1.0, m.etapes + i * 1.0), s = v ? .74 : 1.05; pl(0, y, v ? 10.4 : 19.6, H, q); D.big(nom, 0, y + H / 2 - (v ? .55 : .50), v ? .50 : .56, q, { w: 700, note: false, c: ok ? V_ : R_ }); if (v) { D.big(n(A) + ' × ' + n('2,5') + ' = ' + n(B), 0, y + .15, s, q, { w: 700, note: false }); D.big((ok ? '✓ ' : '✗ ') + R, 0, y - 1.25, s * 1.35, q * kf, { w: 800, note: false, c: ok ? V_ : R_ }); } else { D.big(n(A) + ' × ' + n('2,5') + ' = ' + n(B), -2.6, y - .35, s, q, { w: 700, note: false }); D.arrow(3.4, y - .35, 4.6, y - .35, q * kf, INK, .11); D.big(R, 6.9, y - .35, s * 1.3, q * kf, { w: 800, note: false, c: ok ? V_ : R_ }); if (!ok) D.croix(9.15, y - .35, .30, q * kf, R_); }
        });
      }
      if (c > 0) {
        const k3 = seg(t, m.deux - .7, m.deux - .1), q1 = c * seg(t, m.compte - .5, m.compte), q2 = c * seg(t, m.defini - .5, m.defini), q3 = c * k3, C = v ? [[0, 3.6], [0, .3], [0, -3.3]] : [[-7.0, .2], [0, .2], [7.0, .2]], W = v ? 10 : 6.6, H = v ? 3.0 : 6.6; C.forEach(([x, y], i) => pl(x, y, W, H, [q1, q2, q3][i]));
        { const [x, y] = C[0], u = v ? 1.05 : 1.45, nc = v ? 6 : 4, nl = v ? 2 : 3; for (let i = 0; i < 12; i++) Me.bague(x + (v ? -1.75 : 0) + (i % nc - (nc - 1) / 2) * u, y + (v ? .0 : .9) + ((nl - 1) / 2 - Math.floor(i / nc)) * u * .95, u * .36, q1, { ombre: 0 }); D.big(_('12 bagues', '12 rings'), v ? x + 3.2 : x, v ? y : y - 2.3, v ? .56 : .72, q1, { w: 750, note: false }); }
        { const [x, y] = C[1]; D.big('1 kg', x + (v ? -2.6 : 0), y + (v ? 0 : 1.6), v ? .95 : 1.25, q2, { w: 750, note: false }); D.big('=', x + (v ? -.6 : 0), y + (v ? 0 : .25), v ? .85 : 1.0, q2, { w: 700, note: false }); D.big(S3.nb(1000) + ' g', x + (v ? 2.0 : 0), y + (v ? 0 : -1.1), v ? .95 : 1.25, q2, { w: 750, note: false }); }
        if (q3 > .01) { const [x, y] = C[2], z = v ? .95 : 1.25; Ch.mol3('eau', x + (v ? -2.4 : 0), y + (v ? .1 : 1.35), { z, al: q3, ry: .35 * Math.sin(t * .8), ombre: false, lettres: 1 }); const s = v ? 1.15 : 1.5, xf = x + (v ? 2.4 : 0), yf = v ? y : y - 1.6; D.big('H₂O', xf, yf, s, q3, { w: 750, note: false }); const w1 = D.width('H', s * D.u, 750) / D.u, w0 = D.width('H₂O', s * D.u, 750) / D.u; D.ring(xf - w0 / 2 + w1 + s * .20, yf - s * .16, s * .40, q3 * tot(t, m.deux), V_, .08); }
        lab(_('nombres exacts', 'exact numbers'), 0, v ? -5.35 : -3.72, c * tot(t, m.limite), VERT, v ? .54 : .56);
      }
    },

    bilan(t) {
      const v = D.v, B = SC.bilan.beats, b1 = B[1].t0, b2 = B[2].t0, a = sc(t, B[0].t0, b1), b = sc(t, b1, b2), c = sc(t, b2), m = { est: at('bilan', 0, 'estime'), fin: at('bilan', 0, 'fin'), dec: at('bilan', 1, 'dec'), cs: at('bilan', 1, 'cs'), f: at('bilan', 2, 'fin'), sait: at('bilan', 2, 'sait') };
      if (a > 0) {
        const X = v ? [-2.75, 2.75] : [-5.6, 5.6], y = v ? 1.0 : .7, W = v ? 4.6 : 4.8, H = v ? 5.6 : 5.2; [['cylindre', 21.6, '21,6 mL', v ? 1.3 : 1.4, m.est], ['burette', 21.63, '21,63 mL', v ? 1.1 : 1.15, m.fin]].forEach(([k, V, T, u, e], i) => { const q = a * (i ? seg(t, e - .5, e) : 1); Me.fenetre(k, X[i], y, W, H, q, { v: V, u, dix: 1, fil: 1 }); Me.num(n(T), X[i], y - H / 2 - (v ? 1.0 : .85), v ? .92 : 1.15, q * (i ? 1 : seg(t, e - .3, e + .1)), { sous: 1 }); });
      }
      if (b > 0) [[_('+ et −', '+ and −'), _('le moins de décimales', 'the fewest decimal places'), '50,4 mL', '−', '50,0 mL', '0,4 mL', m.dec], [_('× et ÷', '× and ÷'), _('le moins de chiffres significatifs', 'the fewest significant digits'), '6,21 g', '÷', '0,40 mL', '16 g/mL', m.cs]].forEach(([op, nom, A, o, B_2, R, e], i) => {
        const y = v ? (i ? -2.6 : 2.6) : (i ? -2.0 : 2.0), q = b * seg(t, (i ? e - 1.2 : e - .8), i ? e - .7 : e - .3), s = v ? .80 : 1.1; pl(0, y, v ? 10.4 : 20, v ? 4.6 : 3.6, q); D.big(op, v ? 0 : -8.0, v ? y + 1.65 : y, v ? .85 : 1.05, q, { w: 800, note: false, c: B_ }); D.big(nom, v ? 0 : 1.6, v ? y + .75 : y + 1.05, v ? .48 : .62, q * tot(t, e), { w: 700, note: false, c: V_ }); const kr = tot(t, e + .2); if (v) { Me.calcul([A, o, B_2], 0, y - .35, s, q, { sous: 1 }); Me.calcul(['=', R], 0, y - 1.6, s * 1.1, q * kr, { sous: 1 }); } else Me.calcul([A, o, B_2, '=', R], 1.6, y - .50, s, q, { sous: 1, k: j => j < 3 ? 1 : kr, larg: 14.4 });
      });
      if (c > 0) {
        Me.calculette(v ? -2.6 : -7.2, v ? 2.6 : .3, v ? 4.1 : 4.8, n('15,525'), c, { n: 2, k: seg(t, m.f - .2, m.f + .4) }); D.arrow(v ? .1 : -4.0, v ? 3.4 : 1.6, v ? 1.1 : -2.3, v ? 3.4 : 1.6, c * tot(t, m.f), INK, .13); Me.num('16 g/mL', v ? 3.2 : 1.3, v ? 3.4 : 1.6, v ? .95 : 1.4, c * tot(t, m.f), { sous: 1 }); const X = axe(v ? -.2 : 3.4, v ? -3.9 : -2.8, v ? 9.4 : 12.4, c, { bande: [15.15, 15.92], kb: ez(seg(t, m.sait - .5, m.sait + .2)) }); Me.bague(v ? 2.9 : 8.2, v ? 1.3 : 1.7, v ? .95 : 1.15, c);
      }
    }
  };
}
