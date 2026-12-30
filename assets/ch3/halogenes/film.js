const HL = {
  X: ['F', 'Cl', 'Br', 'I'], NOM: { F: ['fluor', 'fluorine'], Cl: ['chlore', 'chlorine'], Br: ['brome', 'bromine'], I: ['iode', 'iodine'] },
  EAU: { Cl: '#e0ecab', Br: '#f3a43a', I: '#9d5a29' }, HEX: { Cl: '#edf3cc', Br: '#ee8d2c', I: '#9b45c0' }, RIEN: '#dceaf6', H0: '#f3f6fa', DILUE: '#f0ab4c',
  R: { F: 57, Cl: 102, Br: 120, I: 139 }, N: { F: [2, 7.00001], Cl: [2, 8, 7.00001], Br: [2, 8, 18, 7.00001], I: [2, 8, 18, 18, 7.00001] }, Z: { F: '9+', Cl: '17+', Br: '35+', I: '53+' },
  c: X => Re.coul(X),
  /* a molecule X₂, or two atoms on their way: P = their places */
  atome(X, p, r, al, s = X) { D.ball(X, p[0], p[1], r, al, s, { ts: /[⁺⁻]/.test(s) ? (s.length > 2 ? .74 : .86) : .92 }); },
  mol(X, x, y, r, al = 1, a = 0, lettres = 1) { if (al < .01) return; const c = Math.cos(a) * r * .84, s = Math.sin(a) * r * .84; Ch.liaison([x - c, y - s], [x + c, y + s], 1, al, r * .2); HL.atome(X, [x - c, y - s], r, al, lettres ? X : ''); HL.atome(X, [x + c, y + s], r, al, lettres ? X : ''); },
  elec: (p, r, al) => D.ball('E', p[0], p[1], r, al, '−', { ts: 1.7 }),
  /* the group as a column: (x, y) = middle, w x h. o.op = X => opacity. Gives P(X) = place, P.e = height of a square */
  groupe(x, y, w, h, al, o = {}) {
    const n = 4, e = h / n, P = X => [x, y + h / 2 - (HL.X.indexOf(X) + .5) * e]; P.e = e; if (al < .01) return P;
    HL.X.forEach((X, i) => { const a = al * (o.op ? o.op(X) : 1), c = melange('#2a5fc8', '#d5e1f4', i / 3), p = P(X); D.plaque(p[0], p[1], w, e * .91, c, a, .10 * e); D.big(X, p[0], p[1] + (o.noms === 0 ? 0 : e * .12), o.size || e * .50, a, { c: lisible(c) === '#fff' ? '#fff' : INK, w: 750, note: false }); if (o.noms !== 0) D.big(S3.mot(...HL.NOM[X]), p[0], p[1] - e * .27, (o.size || e * .50) * .42, a, { c: lisible(c) === '#fff' ? '#fff' : INK, w: 600, note: false }); });
    return P;
  },
  /* a test tube with water, and perhaps a layer that floats on it: o.hex = [part, colour] */
  tube(x, y, h, al, o = {}) { return Re.verre('eprouvette', x, y, h, o.a || 0, { al, niveau: o.n ?? .5, couleur: o.c || HL.RIEN, opaque: o.op ?? .66, larg: o.larg || 1.55, couche: o.hex, bulles: o.b ? o.t : undefined, nb: 16, bouchon: o.bouchon, dans: o.dans }); },
  /* a flamingo: (x, y) = its feet, h = height, o.s = 1 looks right */
  flamant(x, y, h, al, o = {}) {
    if (al < .01) return; const s = o.s || 1, c = o.c || '#f2a0a8', b = Math.sin((o.t || 0) * .9 + x * 2) * .012, P = (a, q) => [x + s * a * h, y + q * h];
    D.pic('ombre', x + s * .04 * h, y, h * .55, al * .45, 0, .16); for (const [a, k, m] of [[.0, .015, -.01], [.065, .085, .06]]) D.ligne([P(a, .46), P(k, .24), P(m, 0), P(m + .05, 0)], '#d4747d', .018 * h, al);
    D.tube(D.lisse([P(.15, .55), P(.27, .60), P(.27, .72), P(.17, .82), P(.19, .93 + b), P(.27, .955 + b)], 8), .048 * h, c, al); D.ball_(P(.275, .950 + b), .036 * h, c, al);
    D.ligne(D.lisse([P(-.25, .50), P(-.08, .625), P(.12, .615), P(.20, .54), P(.09, .43), P(-.11, .425)], 8, true), sombre(c, .14), .008 * h, al, { ferme: 1, plein: c }); D.ligne(D.lisse([P(-.27, .485), P(-.07, .585), P(.09, .555), P(.01, .475), P(-.14, .455)], 8, true), sombre(c, .2), .006 * h, al, { ferme: 1, plein: sombre(c, .10) });
    D.ligne([P(.305, .945 + b), P(.365, .925 + b), P(.372, .885 + b)], '#f6ded5', .030 * h, al); D.ball_(P(.372, .872 + b), .018 * h, '#2b2733', al); D.ball_(P(.282, .960 + b), .008 * h, '#2b2733', al);
  },
  /* the salt marshes: yh = height of the horizon. Gives Q(u, v): a place on the ground, v = 0 (far) to 1 (near) */
  marais(t, al, yh, o = {}) {
    const bas = D.v ? -6.2 : -4.4, Q = (u, v) => [u * (5.0 + 10.5 * v ** 1.2), yh - .30 - (yh - .30 - bas) * v ** 1.3]; if (al < .01) return Q;
    De.ciel(yh, al, { sol: null, haut: '#8dc1ec', bas: '#fdeccf' }); De.soleil(D.v ? -3.6 : -8.6, yh + (D.v ? 2.9 : 2.1), .55, t, al); De.nuage((D.v ? 2.6 : -3.4) + .1 * Math.sin(t * .1), yh + (D.v ? 3.0 : 2.5), 2.4, al * .9); D.plaque(0, yh - .10, 46, .34, '#4d93cc', al, 0); for (let i = 0; i < 16; i++) { const x = mod(i * 3.17 + t * .12, 26) - 13; D.ligne([[x, yh - .06 - .1 * (i % 2)], [x + .5, yh - .06 - .1 * (i % 2)]], '#a9d2f0', .03, al); }
    D.plaque(0, (yh - .26 + bas - 2) / 2, 46, yh - .26 - bas + 2, '#d9cba0', al, 0);
    for (const [x, w] of o.tas || (D.v ? [[3.5, 1.9], [4.9, 1.3]] : [[-10.2, 2.6], [-8.3, 1.8]])) { const y = yh - .34; D.ligne(D.lisse([[x - w / 2, y], [x - w * .22, y + w * .30], [x + .02 * w, y + w * .46], [x + w * .25, y + w * .27], [x + w / 2, y]], 6), '#d7dfec', .02, al, { ferme: 1, plein: '#fbfcff' }); D.ligne([[x + .02 * w, y + w * .46], [x + w * .25, y + w * .27], [x + w / 2, y], [x + .12 * w, y]], '#d7dfec', 0, al, { ferme: 1, plein: '#dbe3f0' }); }
    const V = [[.05, .16], [.20, .38], [.44, .70], [.78, 1.3]], C = ['#a6d2ef', '#e8b0b6', '#86c2e8', '#b8dcf2', '#dfc3c9'];
    V.forEach(([a, b], i) => { for (let j = -7; j < 7; j++) { const c = C[mod(i * 2 + j * 3 + 20, 5)], P = [[j + .05, a], [j + .95, a], [j + .95, b], [j + .05, b]].map(([u, w]) => Q(u * .48, w)); if (P.every(p => Math.abs(p[0]) > 13)) continue; D.ligne(P, '#fdfaf0', .05 + .10 * a, al, { ferme: 1, plein: c }); const m = mix(P[0], P[1], .5), n = mix(P[2], P[3], .5); for (const [k, l] of [[.35, .28], [.65, .18]]) { const p = mix(m, n, k), w = (P[1][0] - P[0][0]) * l; D.ligne([[p[0] - w, p[1]], [p[0] + w, p[1]]], '#ffffff', .02 + .03 * a, al * .55); } } });
    return Q;
  },
  /* a column where air carries the bromine away. (x, y) = middle of its foot, h = height, k = 0 to 1 it works */
  tour(x, y, h, t, al, k = 1) {
    if (al < .01) return; const w = .30 * h, Y = q => y + q * h; D.pic('ombre', x, y, w * 1.9, al * .5, 0, .16);
    D.plaque(x, Y(.5), w * 1.14, h, '#8c98ad', al, .05 * h); D.plaque(x, Y(.5), w, h * .955, '#eef3f9', al, .035 * h);
    D.coupe(() => { D.g.beginPath(); D.g.rect(D.X(x - w / 2), D.Y(Y(.975)), w * D.u, h * .95 * D.u); }, () => {
      for (let i = 0; i < 22; i++) { const q = i / 21, c = melange('#fbe6c8', '#f0a040', q); D.plaque(x, Y(.12 + .74 * q), w, h * .037, c, al * .75 * k, 0); }
      for (let i = 0; i < 5; i++) for (let m = 0; m < 2; m++) for (let j = 0; j < 8; j++) D.ring(x + (j - 3.5) * w * .125 + (m ? .03 : -.03) * w, Y(.235 + .125 * i + m * .034), .0165 * h, al * .8, '#8d9bb3', .028);
      for (let i = 0; i < 46; i++) { const q = mod(t * (.22 + .1 * hasard(i)) + hasard(i + 9), 1), X = x + (hasard(i + 20) - .5) * w * .92; D.ligne([[X, Y(.88 - .76 * q)], [X, Y(.85 - .76 * q)]], melange('#f0a040', '#8ec5ea', q), .035, al * k); }
      for (let i = 0; i < 30; i++) { const q = mod(t * (.16 + .08 * hasard(i + 3)) + hasard(i + 60), 1); D.ball_([x + (hasard(i + 80) - .5) * w * .9 + .06 * Math.sin(t * 2 + i), Y(.10 + .84 * q)], (.012 + .012 * hasard(i)) * h, melange('#ffffff', '#e8852a', q), al * k * .8); }
      D.plaque(x, Y(.055), w, h * .11, '#8ec5ea', al * .9, 0);
    });
  },
  /* the shore of the Dead Sea */
  morte(t, al, yh) {
    if (al < .01) return; De.ciel(yh, al, { sol: null, haut: '#9ccbee', bas: '#f7e7cd' }); De.soleil(D.v ? 3.4 : 8.6, yh + 2.6, .6, t, al);
    for (const [x, w, h, c] of [[-9, 13, 1.9, '#c9a987'], [1.5, 15, 1.5, '#d5b896'], [11, 12, 2.1, '#c3a17d']]) D.ligne(D.lisse([[x - w / 2, yh], [x - w * .3, yh + h * .62], [x - w * .1, yh + h * .8], [x + w * .08, yh + h], [x + w * .3, yh + h * .55], [x + w / 2, yh]], 6), c, .01, al, { ferme: 1, plein: c });
    D.plaque(0, yh - 4, 46, 8, '#57b7c4', al, 0); D.plaque(0, yh - .5, 46, 1.0, '#7fcbd2', al * .7, 0); for (let i = 0; i < 26; i++) { const x = mod(i * 2.71 + t * .15, 27) - 13.5, y = yh - .25 - 2.6 * hasard(i + 4) ** 1.3; D.ligne([[x, y], [x + .7, y]], '#c9eef0', .03, al * .7); }
    for (let i = 0; i < 34; i++) { const x = -12.5 + i * .76, y = (D.v ? -5.2 : -3.7) + .35 * Math.sin(i * 1.7), r = .42 + .30 * hasard(i); D.ball_([x, y], r, '#ffffff', al); D.ball_([x + .1, y - r * .25], r * .78, '#e4ecf4', al); D.ball_([x - .06, y + .06], r * .72, '#ffffff', al); } D.plaque(0, (D.v ? -6.6 : -5.0), 46, 2.6, '#fbfcfe', al, 0);
  }
};

function creerFilm({ at, SC, _, LG }) {
  const { lab, vu, sc, tot, ROUGE, BLEU, VERT, OR, GRIS } = S3, dbt = (n, i = 0) => SC[n].beats[i].t0, cR = '#c2262e', cV = '#157a45', cB = '#1f55e0';
  /* Balard and his glass, enlarged */
  const balard = (t, al, k, o = {}) => {
    const v = D.v, X = v ? 3.7 : 8.5, Y = v ? -5.2 : -3.9, h = v ? 4.4 : 4.9, m = De.personne(X, Y, h, al, { c: '#4b5a7a', p: '#3a3445', ch: '#5a3d28', bras: .8, s: -1 }), q = seg(k, .14, .46); if (al < .01) return; D.tourne(m[0] - .12, m[1] - .05, 0, () => {}); Re.verre('erlen', m[0] - .34, m[1] - .30, .95, 0, { al, niveau: .42, couleur: melange(HL.RIEN, HL.EAU.Br, q), opaque: .8, ombre: false });
    const L0 = v ? [-1.55, -2.55, 2.75] : [2.7, -.55, 3.15]; D.loupe([m[0] - .34, m[1] + .02], ...L0, al, () => { const z = ez(seg(k, .56, .80)), a = v ? 1 : 1.16; Re.melange(L(-.45, 0, z) * a, L(-2.2, -1.75, z) * a, L(2.15, 3.0, z) * a, { k, t, c1: HL.RIEN, c2: HL.EAU.Cl, c3: HL.EAU.Br, op: .8 }); }, { bg: '#f7fafd' }); return L0;
  };
  const oiseaux = (t, al, o = {}) => { const L_ = D.v ? [[-4.0, .2, 2.0, 1], [-2.5, -.5, 2.3, -1], [-.5, .3, 1.8, 1], [1.4, -.3, 2.2, 1]] : [[-9.4, -2.5, 2.7, 1], [-7.5, -3.3, 3.1, -1], [-5.5, -2.1, 2.4, 1], [-3.4, -3.2, 3.0, 1], [-1.4, -1.9, 2.2, -1]]; L_.forEach(([x, y, h, s], i) => HL.flamant(x, y, h, al, { t: t + i * 2, s, c: i % 2 ? '#f3aab0' : '#ef949e' })); };

  return {
    0(t) {
      const v = D.v, al = sc(t, SC[0].t0), b1 = dbt(0, 1), b2 = dbt(0, 2), yh = v ? 1.9 : .9, M = { ma: at(0, 0, 'marais'), me: at(0, 0, 'mer'), ch: at(0, 1, 'chlore'), or: at(0, 1, 'orange'), br: at(0, 2, 'brome'), so: at(0, 2, 'sortir') }, p = al * seg(t, b1 - .2, b1 + .5), k = .12 * seg(t, b1 + .3, M.ch - .1) + .88 * seg(t, M.ch - .1, M.ch + 3.6), q = vu(t, SC[0].t0, b1 - .1);
      HL.marais(t, al, yh); oiseaux(t, al); lab(_('marais salants', 'salt marshes'), v ? 0 : 3.6, v ? -3.2 : -1.55, al * q * tot(t, M.ma), '#ffffff', .52); D.nom(_('mer', 'sea'), v ? 2.2 : 5.6, yh + 1.0, [v ? 1.4 : 4.6, yh - .08], { al: al * q * tot(t, M.me), size: .52 });
      const E = balard(t, p, k); if (p > .01) { D.big('Cl₂', E[0] + (v ? 1.75 : 2.05), E[1] + (v ? 1.55 : 1.85), v ? .42 : .48, p * vu(t, M.ch, M.ch + 1.7), { w: 700, c: '#5d7a1c', note: false }); const e = p * tot(t, M.br) * (t > b2 ? 1 : 0); if (e > .01) Ma.carreau(35, v ? -3.3 : -2.7, v ? 3.9 : 2.35, v ? 2.2 : 2.5, e, { c: '#ffd9a3' }); }
    },

    1(t) {
      const v = D.v, b2 = dbt(1, 2), b3 = dbt(1, 3), M = { ha: at(1, 0, 'halogenes'), mo: at(1, 0, 'molecules'), ve: at(1, 1, 'vert'), or: at(1, 1, 'orange'), br: at(1, 1, 'brun'), io: at(1, 2, 'ion'), inc: at(1, 2, 'incolore'), ap: at(1, 3, 'apparait'), li: at(1, 3, 'libres') }, a = sc(t, SC[1].t0, b2), d = sc(t, b2);
      if (a > .01) { const X = v ? [-3.55, 0, 3.55] : [-7.0, 0, 7.0], T = [M.ve, M.or, M.br], n1 = [_('vert très pâle', 'very pale green'), _('orangé', 'orange'), _('brun', 'brown')]; ['Cl', 'Br', 'I'].forEach((q, i) => {
        const y = v ? -4.35 : -3.45, h = v ? 5.0 : 4.7, e = ez(seg(t, T[i] - 1.0, T[i] + .5)); HL.tube(X[i], y, h, a, { n: .62, c: melange(HL.RIEN, HL.EAU[q], e), t });
        const w = [X[i], v ? 2.35 : 2.42]; HL.mol(q, w[0], w[1], v ? .62 : .70, a * seg(t, SC[1].t0 + .2 * i, SC[1].t0 + .6 + .2 * i), .35 * Math.sin(t * .6 + i)); D.big(S3.mot(...HL.NOM[q]) + ', ' + q + '₂', w[0], v ? 3.95 : 3.74, v ? .42 : .54, a, { w: 700 }); lab(n1[i], X[i] + (v ? 0 : 2.55), v ? -5.05 : -2.0, a * tot(t, T[i]), '#ffffff', v ? .36 : .50); }); }
      if (d > .01) {
        const L1 = v ? [1.95, 3.0, 2.15] : [-3.3, .35, 2.45], L2 = v ? [1.95, -2.75, 2.15] : [7.3, .35, 2.45], B1 = v ? [-2.9, 1.15, 3.7] : [-7.9, -2.55, 5.0], B2 = v ? [-2.9, -4.6, 3.7] : [2.6, -2.55, 5.0], f = d * seg(t, b3 - .1, b3 + .5), c = ez(seg(t, M.ap - .5, M.ap + .9)), gl = 1 - ez(seg(t, b3 - .6, b3 + .3)); for (const q of [L1, B1]) { q[0] += v ? 0 : 5.6 * gl; q[1] -= v ? 2.6 * gl : 0; }
        Re.verre('becher', ...B1, 0, { al: d, niveau: .66, couleur: HL.RIEN, opaque: .7 }); D.loupe([B1[0] + .2, B1[1] + B1[2] * .35], ...L1, d, () => { const N = [[-1.2, .95, 'Br⁻'], [.75, 1.15, 'Na⁺'], [1.35, -.35, 'Br⁻'], [-.25, -.15, 'Na⁺'], [-1.35, -.75, 'Na⁺'], [.2, -1.45, 'Br⁻']]; N.forEach(([x, y, s], i) => { const z = L1[2] / 2.45, q = s === 'Br⁻'; HL.atome(q ? 'Br' : 'Na', [(x + .13 * Math.sin(t * .8 + i * 2)) * z, (y + .13 * Math.cos(t * .7 + i)) * z], (q ? .60 : .44) * z, d, s); }); }, { bg: '#e6f1fa' });
        lab(_('NaBr(aq), incolore', 'NaBr(aq), colourless'), v ? B1[0] + .3 : B1[0] + 2.2, v ? 5.0 - 2.6 * gl : 3.35, d * tot(t, M.inc), '#ffffff', v ? .40 : .54);
        if (f > .01) { Re.verre('becher', ...B2, 0, { al: f, niveau: .66, couleur: melange(HL.RIEN, HL.EAU.Br, c), opaque: .7 }); D.loupe([B2[0] + .2, B2[1] + B2[2] * .35], ...L2, f, () => { const z = L2[2] / 2.45, g = ez(seg(t, M.li - .6, M.li + .5)), N = [[-.95, .95, .6], [.95, .15, 2.1], [-.45, -1.15, 3.4]]; N.forEach(([x, y, w], i) => { const u = [(x + .12 * Math.sin(t * .7 + i * 2)) * z, (y + .12 * Math.cos(t * .6 + i)) * z], r = .60 * z, q = L(1.45, .84, g) * r, b = w + .25 * Math.sin(t * .5 + i), P = [-1, 1].map(s => [u[0] + s * q * Math.cos(b), u[1] + s * q * Math.sin(b)]); if (g > .5) Ch.liaison(P[0], P[1], 1, f * seg(g, .7, 1), r * .2); P.forEach(p => HL.atome('Br', p, r, f, g > .5 ? 'Br' : 'Br⁻')); }); }, { bg: melange('#e6f1fa', '#fde6c4', c) });
          lab(_('Br₂(aq), orangé', 'Br₂(aq), orange'), v ? B2[0] + .3 : B2[0] + 2.2, v ? -.45 : 3.35, f * tot(t, M.li), '#ffffff', v ? .40 : .54); if (v) D.arrow(4.75, .55, 4.75, -.35, f, cB, .11); else D.arrow(-.55, .35, .45, .35, f, cB, .13); }
      }
    },

    2(t) {
      const v = D.v, b1 = dbt(2, 1), b2 = dbt(2, 2), b3 = dbt(2, 3), M = { ea: at(2, 0, 'eau'), na: at(2, 0, 'nabr'), or: at(2, 1, 'orange'), br: at(2, 1, 'br'), cl: at(2, 2, 'cl'), pl: at(2, 2, 'place'), me: at(2, 3, 'metaux'), ne: at(2, 3, 'negative') }, a = sc(t, SC[2].t0, b3), d = sc(t, b3), g = ez(seg(t, b2 - .3, b2 + .7));
      if (a > .01) {
        const k = .12 * seg(t, SC[2].t0 + .2, M.ea + .2) + .88 * seg(t, b1 + .05, b1 + 4.2), h = v ? L(3.9, 2.7, g) : L(3.75, 3.2, g), x = v ? L(-.4, -.4, g) : L(-.6, -7.6, g), y = v ? L(-3.9, 1.2, g) : L(-3.4, -2.7, g), S = Re.melange(x, y, h, { k, t, c1: HL.RIEN, c2: HL.EAU.Cl, c3: HL.EAU.Br, op: .74, al: a });
        lab(_('eau de chlore, Cl₂(aq)', 'chlorine water, Cl₂(aq)'), v ? 1.1 : 6.4, v ? 4.75 : 3.05, a * vu(t, M.ea, b1 + 2.2) * (1 - g), '#ffffff', .50); lab('NaBr(aq)', x - (v ? 0 : 4.1), v ? -4.7 : -1.4, a * vu(t, M.na, b1 + .3) * (1 - g), '#ffffff', .50); lab(_('Br₂(aq) se forme', 'Br₂(aq) forms'), x + (v ? 0 : 4.6), v ? -4.7 : -1.4, a * vu(t, M.br, b2 - .3) * (1 - g), OR, .50);
        if (g > .01) { const w = v ? 9.6 : 12.4, X = v ? 0 : 3.2, Y = v ? -1.75 : .15, Q = Re.tient('Cl₂ + NaBr → NaCl + Br₂', [1, 2, 2, 1], w, v ? 2.9 : 3.6, v ? .80 : 1.05), e = seg(t, M.cl - 1.0, M.pl + .7); Re.joue(Q.S, e, X, Y, { z: Q.z, al: a * g }); Re.equation('Cl₂ + NaBr → NaCl + Br₂', X, v ? -4.4 : -3.0, v ? .56 : .78, a * g, { c: [1, 2, 2, 1], lignes: 1, larg: w, k: i => i < 2 ? 1 : seg(t, M.pl, M.pl + .5) }); }
      }
      if (d > .01) {
        const z = v ? .54 : .82, X = 0, Y = v ? [2.2, -2.2] : [1.35, -1.75], T = [M.me, M.ne], F = [[['Zn', cB, 750], [' + ', INK, 600], ['Cu', cR, 750], ['SO₄', INK, 650], ['  →  ', INK, 600], ['Zn', cB, 750], ['SO₄', INK, 650], [' + ', INK, 600], ['Cu', cR, 750]], [['Cl₂', cB, 750], [' + 2 Na', INK, 650], ['Br', cR, 750], ['  →  2 Na', INK, 650], ['Cl', cB, 750], [' + ', INK, 600], ['Br₂', cR, 750]]], N = [_('la partie positive est remplacée', 'the positive part is replaced'), _('la partie négative est remplacée', 'the negative part is replaced')];
        F.forEach((f, i) => { const q = d * seg(t, (i ? T[1] - 1.6 : b3) - .1, (i ? T[1] - 1.6 : b3) + .5); D.plaque(X, Y[i], v ? 10.2 : 18.4, v ? 3.1 : 2.55, '#ffffff', q * .85, .15); D.mots(f, X, Y[i] + (v ? .55 : .42), z, q); D.big(N[i], X, Y[i] - (v ? .65 : .62), v ? .40 : .54, q, { w: 600, c: '#59647c' }); });
      }
    },

    3(t) {
      const v = D.v, al = sc(t, SC[3].t0), b1 = dbt(3, 1), b2 = dbt(3, 2), b3 = dbt(3, 3), M = { br: at(3, 0, 'brm'), pl: at(3, 0, 'plus'), cl: at(3, 1, 'cl'), un: at(3, 1, 'un'), de: at(3, 1, 'deux'), cm: at(3, 2, 'clm'), b2: at(3, 2, 'br2'), na: at(3, 3, 'na'), el: at(3, 3, 'electrons') };
      const z = v ? .86 : 1, rB = 1.22 * z, rC = 1.0 * z, rN = .74 * z, rE = .25 * z, y0 = v ? -.7 : -.75, e = ez(seg(t, b1 - .3, M.cl + .3)), s1 = ez(seg(t, M.un - .2, M.un + 1.0)), s2 = ez(seg(t, M.de - .3, M.de + .9)), p = ez(seg(t, b2 - .1, M.cm + .7)), u = ez(seg(t, M.b2 - 1.2, M.b2 + .3)), w = i => [.07 * Math.sin(t * .9 + i * 2), .07 * Math.cos(t * .8 + i)];
      const cB2 = [L(v ? -2.75 : -4.1, -.84 * rB, u), L(v ? 2.75 : 4.1, .84 * rB, u)], Bx = [0, 1].map(i => [cB2[i] + w(i)[0] * (1 - u), y0 + w(i)[1] * (1 - u) - (v ? 0 : .35) * u]), Cy = L(v ? 6.6 : 5.6, v ? 2.35 : L(2.15, 1.75, p), e), Cx = [0, 1].map(i => { const s = i ? 1 : -1; return [s * L(.84 * rC, v ? 2.7 : 4.3, p) + w(i + 3)[0] * p, Cy + w(i + 3)[1] * p]; });
      const Nx = v ? [[-3.9, -3.55], [3.9, -3.55]] : [[-8.7, -.4], [8.7, -.4]], an = al * vu(t, M.na - .1, t + 1) * (t > b3 ? 1 : 0); Nx.forEach((q, i) => { const r = [q[0] + w(i + 6)[0], q[1] + w(i + 6)[1]]; if (an > .01) D.ball_(r, rN * 1.5, '#fff3b8', an); HL.atome('Na', r, rN, al, 'Na⁺'); });
      if (p < .5) Ch.liaison(Cx[0], Cx[1], 1, al * e * (1 - 2 * p), rC * .2); if (u > .5) Ch.liaison(Bx[0], Bx[1], 1, al * seg(u, .8, 1), rB * .2);
      const S = [s1, s2], pr = [seg(S[0], .5, .6), seg(S[1], .5, .6)]; [0, 1].forEach(i => { const s = i ? 1 : -1; HL.atome('Br', Bx[i], rB, al, S[i] > .4 ? 'Br' : 'Br⁻'); HL.atome('Cl', Cx[i], rC, al * e, S[i] > .75 ? 'Cl⁻' : 'Cl'); });
      [0, 1].forEach(i => { const s = i ? 1 : -1, A = [Bx[i][0] - s * rB * .70, Bx[i][1] + rB * .74], B = [Cx[i][0] + s * rC * L(.62, .80, p), Cx[i][1] - rC * .80], k = S[i], m = mix(A, B, k), h = bump(k, 0, 1) * .5; const P = [m[0] + s * h * .4, m[1] + h * .3], an2 = al * vu(t, M.pl - .1, b1 + .2); if (an2 > .01) D.ring(...P, rE * 1.7, an2, cR, .07); HL.elec(P, rE, al); });
      D.nom(_('l’électron de plus', 'the extra electron'), v ? 0 : 0, v ? 1.6 : 1.55, [Bx[1][0] - rB * .92, Bx[1][1] + rB * .98], { al: al * vu(t, M.pl, b1 - .1), size: v ? .46 : .54 }); lab('Cl₂', v ? 3.1 : 3.0, Cy + .2, al * e * vu(t, M.cl, b2 - .1), '#ffffff', .54);
      const q = al * tot(t, M.b2); D.big('Cl₂ + 2 Br⁻ → 2 Cl⁻ + Br₂', 0, v ? -5.0 : -3.35, v ? .62 : .78, q, { w: 700 }); lab(_('2 électrons cédés, 2 électrons reçus', '2 electrons given up, 2 received'), 0, v ? 4.7 : 3.6, al * vu(t, M.el, t + 1) * (t > b3 ? 1 : 0), VERT, v ? .44 : .52);
    },

    4(t) {
      const v = D.v, b3 = dbt(4, 3), b1 = dbt(4, 1), b2 = dbt(4, 2), M = { se: at(4, 0, 'sept'), vi: at(4, 0, 'vide'), pe: at(4, 1, 'petit'), no: at(4, 1, 'noyau'), gr: at(4, 2, 'gros'), ac: at(4, 2, 'activite'), de: at(4, 3, 'dessous'), gp: at(4, 3, 'groupe') }, a = sc(t, SC[4].t0, b3), d = sc(t, b3);
      if (a > .01) {
        const k = v ? .0134 : .0150, X = v ? [[-2.75, 3.35], [2.35, 3.05], [-2.75, -.95], [2.55, -1.15]] : [[-8.35, .45], [-4.45, .45], .45, 5.75].map((q, i) => i < 2 ? q : [q, .45]), f = seg(t, b1 - .2, M.pe + .3) * (1 - seg(t, b2 - .3, b2 + .3)), ar = [.15, .11, .085, .05];
        HL.X.forEach((q, i) => {
          const [x, y] = X[i], r = HL.R[q] * k, n = HL.N[q].length, ang = Math.PI * .75, V = [x + r * Math.cos(ang), y + r * Math.sin(ang)]; Ma.taille(x, y, r, HL.N[q], { al: a, t: 0, z: HL.Z[q], rn: v ? .25 : .29, te: v ? .105 : .12, valence: '#ffe08a', kv: vu(t, M.se - .1, b1), fond: melange('#ffffff', HL.c(q), .10) });
          const e = a * tot(t, M.vi) * (1 - seg(t, b2 - .3, b2 + .3)); D.ring(V[0], V[1], v ? .19 : .21, e, cR, .06); if (f > .01) { D.ligne([[x + (v ? .27 : .32) * Math.cos(ang), y + (v ? .27 : .32) * Math.sin(ang)], V], cR, ar[i], a * f * .9); const w = [V[0] - .95 * (1 - .75 * seg(t, M.no - .4, M.no + .9) * (i < 2 ? 1 : .55)), V[1] + .75 * (1 - .75 * seg(t, M.no - .4, M.no + .9) * (i < 2 ? 1 : .55))]; HL.elec(w, v ? .15 : .18, a * f); }
          D.big(q, x + (v ? 0 : 0), y + (v ? -r - .42 : -r - .55), v ? .50 : .62, a, { w: 750 }); });
        const z = a * seg(t, b2 - .1, b2 + .5); if (z > .01 && !v) { const y = -3.25; D.arrow(-8.6, 3.35, 8.0, 3.35, z * tot(t, M.gr), '#59647c', .09); lab(_('atomes de plus en plus gros', 'bigger and bigger atoms'), -.3, 3.35, z * tot(t, M.gr), '#ffffff', .50); const g = z * tot(t, M.ac); D.ligne([[-8.8, y + .32], [8.2, y + .05], [8.2, y - .05], [-8.8, y - .32]], '#2a5fc8', 0, g, { ferme: 1, plein: '#7fa2e4' }); lab(_('activité de plus en plus faible', 'lower and lower activity'), -.3, y, g, '#ffffff', .50); }
        if (z > .01 && v) { lab(_('F : le plus petit, le plus actif', 'F: the smallest, the most active'), 0, -4.15, z * tot(t, M.gr), '#ffffff', .40); lab(_('I : le plus gros, le moins actif', 'I: the biggest, the least active'), 0, -4.95, z * tot(t, M.ac), '#ffffff', .40); }
      }
      if (d > .01) {
        const x = v ? -2.4 : -2.6, P = HL.groupe(x, v ? .2 : 0, v ? 2.4 : 2.5, v ? 8.4 : 7.2, d), k = seg(t, M.de - .3, M.de + 1.0), w = v ? 1.25 : 1.32, A = P('Cl'); D.big(_('groupe 17', 'group 17'), x, v ? 4.85 : 3.92, v ? .44 : .48, d * tot(t, M.gp), { w: 700, c: '#59647c', note: false }); D.cadreFin(A[0], A[1], v ? 2.46 : 2.56, P.e * .97, d, INK, .08);
        [['Br', .30], ['I', .42]].forEach(([q, h], i) => { const B = P(q); D.courbe([A[0] + w, A[1]], [B[0] + w, B[1] + .1], h, seg(k, .3 * i, .6 + .4 * i), d * seg(k, .3 * i, .3 * i + .1), cV, .11); }); lab(_('Cl prend la place|de Br et de I', 'Cl takes the place|of Br and I'), x + (v ? 4.6 : 5.4), P('Br')[1] + .2, d * seg(k, .7, 1), VERT, v ? .44 : .56); }
    },

    5(t) {
      const v = D.v, al = sc(t, SC[5].t0), b1 = dbt(5, 1), b2 = dbt(5, 2), b3 = dbt(5, 3), M = { io: at(5, 0, 'iode'), br: at(5, 0, 'brome'), he: at(5, 1, 'hexane'), fl: at(5, 1, 'flotte'), ag: at(5, 2, 'agite'), ha: at(5, 2, 'haut'), or: at(5, 3, 'orange'), vi: at(5, 3, 'violet') };
      const X = v ? [-2.45, 2.45] : [-4.0, 4.0], y = v ? -4.2 : -3.6, h = v ? 7.6 : 6.6, n0 = .40, n = L(n0, .64, seg(t, M.he - .5, M.fl + .6)), sk = lin(t, M.ag - .3, M.ag + 1.8), agite = sk > 0 && sk < 1, dep = ez(seg(t, M.ag + 1.8, M.ha + 1.4)), voir = t > b3 - .05, ang = agite ? .30 * Math.sin(t * 17) * bump(sk, -.1, 1.1) : 0;
      ['I', 'Br'].forEach((q, i) => {
        const dil = q === 'I' ? HL.DILUE : melange(HL.EAU.Br, '#ffffff', .12), part = (n - n0) / n, eau = melange(dil, HL.RIEN, .80 * dep), T = i ? M.or : M.vi, cH = melange(HL.H0, voir ? HL.HEX[q] : '#c9ccd6', voir ? dep : dep * .85), S = HL.tube(X[i], y, h, al, { a: ang, n, c: agite ? melange(dil, '#f2efe9', .35) : eau, hex: !agite && part > .02 ? [part, cH] : undefined, t, b: agite, bouchon: t > b2 - .2 ? 1 : 0, larg: v ? 1.65 : 1.7 });
        if (t > M.he - .5 && t < M.fl + .7) for (let j = 0; j < 5; j++) { const p = mod(t * 1.3 + j / 5, 1); Ch.goutte(X[i], L(y + h + .5, y + n * h, p), .10, '#e8eef6', al * .95); }
        D.big(S3.mot(...HL.NOM[q]), X[i] + (v ? 0 : i ? 2.7 : -2.7), v ? 4.85 : 1.9, v ? .54 : .66, al * tot(t, i ? M.br : M.io), { w: 700 }); if (!voir && dep > .3) D.big('?', X[i], y + h * .52, .9, al * seg(dep, .3, .6), { w: 750, c: '#59647c', note: false });
        lab(i ? _('orangé', 'orange') : _('violet', 'purple'), X[i] + (v ? (i ? -.0 : 0) : (i ? 2.6 : -2.6)), v ? -4.85 : y + h * .52, al * tot(t, T) * (voir ? 1 : 0), '#ffffff', .52); });
      const c = al * vu(t, M.he, b2 - .1); lab(_('hexane', 'hexane'), 0, y + h * .52, c, '#ffffff', v ? .42 : .52); lab(_('eau', 'water'), 0, y + h * .22, c, '#ffffff', v ? .42 : .52); if (!v && c > .01) for (const s of [-1, 1]) for (const q of [.52, .22]) D.ligne([[s * 1.15, y + h * q], [s * 2.95, y + h * q]], '#8a94ab', .04, c);
    },

    6(t) {
      const v = D.v, al = sc(t, SC[6].t0), b1 = dbt(6, 1), b2 = dbt(6, 2), M = { ha: at(6, 0, 'halogenes'), cl: at(6, 0, 'cl'), io: at(6, 1, 'iode'), cm: at(6, 1, 'clm'), mo: at(6, 2, 'moins'), ri: at(6, 2, 'rien') }, H = ['Cl', 'Br', 'I'], T = [M.cl, b1 + .2, b2 + .2], ok = (r, c) => c > r;
      const P = Re.puits({ x: v ? .1 : -4.0, y: v ? 1.45 : 0, w: v ? 10 : 11.6, l: v ? 1.7 : 2.3, h: v ? 2.05 : 2.1, size: v ? .50 : .60, al, t, cols: ['NaCl', 'NaBr', 'NaI'], rows: ['Cl₂', 'Br₂', 'I₂'], f: (r, c) => ({ eau: HL.EAU[H[r]], eau1: HL.EAU[ok(r, c) ? H[c] : H[r]], k: seg(t, T[r] + .25 * c, T[r] + 1.3 + .25 * c) }) });
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const e = al * seg(t, T[r] + 1.2 + .25 * c, T[r] + 1.7 + .25 * c), p = P(r, c); if (ok(r, c)) D.ring(p[0], p[1], P.r * 1.10, e, cV, .11); else if (r < 2 || c < 2 || t > M.ri - .3) D.croix(p[0], p[1], P.r * .30, e * .9, '#7b8499'); if (t < T[r] + .8 && t > T[r] - .7) { const q = seg(t, T[r] - .6 + .25 * c, T[r] + .15 + .25 * c); if (q > 0 && q < 1) Ch.goutte(p[0], p[1] + 1.4 * (1 - q), .12, '#cfe2f3', al); } }
      const E = [[_('Cl₂ + 2 NaBr → 2 NaCl + Br₂', 'Cl₂ + 2 NaBr → 2 NaCl + Br₂'), M.cl + 1.5, cV], ['Cl₂ + 2 NaI → 2 NaCl + I₂', M.cl + 1.9, cV], ['Br₂ + 2 NaI → 2 NaBr + I₂', M.io + .4, cV], [_('Br₂ + NaCl → aucune réaction', 'Br₂ + NaCl → no reaction'), M.cm + .2, '#59647c'], [_('I₂ + NaBr → aucune réaction', 'I₂ + NaBr → no reaction'), M.ri, '#59647c']]; E.forEach(([s, q, c], i) => D.big(s, v ? 0 : 6.35, v ? -2.65 - .68 * i : 2.1 - 1.05 * i, v ? .44 : .54, al * tot(t, q), { w: 650, c }));
    },

    7(t) {
      const v = D.v, b1 = dbt(7, 1), b2 = dbt(7, 2), M = { to: at(7, 0, 'tonne'), g: at(7, 0, 'g'), cl: at(7, 1, 'cl'), ai: at(7, 1, 'air'), mo: at(7, 2, 'morte'), pl: at(7, 2, 'plus') }, a = sc(t, SC[7].t0, b1), d = sc(t, b1, b2), f = sc(t, b2);
      if (a > .01) { const x = v ? 0 : -4.4, y = v ? 1.4 : -.45, w = v ? 4.6 : 4.5, e = w * .34, F = [[x - w / 2, y - w / 2], [x + w / 2, y - w / 2], [x + w / 2, y + w / 2], [x - w / 2, y + w / 2]]; D.pic('ombre', x + .3, y - w / 2 - .05, w * 1.6, a * .7, 0, .16);
        D.ligne([F[1], [F[1][0] + e, F[1][1] + e * .6], [F[2][0] + e, F[2][1] + e * .6], F[2]], '#3f83bb', .03, a, { ferme: 1, plein: '#4f97cf' }); D.ligne([F[3], F[2], [F[2][0] + e, F[2][1] + e * .6], [F[3][0] + e, F[3][1] + e * .6]], '#3f83bb', .03, a, { ferme: 1, plein: '#a9d6f3' }); D.ligne(F, '#3f83bb', .03, a, { ferme: 1, plein: '#74b7e5' }); for (let i = 0; i < 26; i++) { const p = [x + (hasard(i) - .5) * w * .86 + .08 * Math.sin(t + i), y + (hasard(i + 30) - .5) * w * .86 + .08 * Math.cos(t * .9 + i)]; D.ball('Br', p[0], p[1], .13, a * tot(t, M.g), ''); }
        lab(_('1 tonne d’eau de mer', '1 tonne of sea water'), x + .2, y + w / 2 + e * .6 + (v ? .7 : .55), a * tot(t, M.to), '#ffffff', v ? .48 : .56); const X = v ? 0 : 5.6, Y = v ? -4.3 : -2.55, q = a * tot(t, M.g); Re.verre('flacon', X, Y, v ? 1.7 : 2.2, 0, { al: q, niveau: .46, couleur: '#8e2f16', opaque: .92, gaz: ['#d8752a', .45] }); lab(_('65 g de brome', '65 g of bromine'), X + (v ? 3.1 : 0), Y + (v ? .8 : 3.1), q, OR, v ? .44 : .56); if (!v) D.arrow(1.1, -.2, 3.4, -.9, q, '#8a94ab', .10); }
      if (d > .01) { const x = v ? .6 : 2.6, y = v ? -4.3 : -3.55, h = v ? 7.6 : 6.9, e = seg(t, M.cl - .6, M.cl + .3), r = seg(t, M.ai - .4, M.ai + .5), yT = y + h * .93, xg = x - h * .15, xd = x + h * .15; const P = v ? [[-6.5, yT], [xg + .1, yT]] : [[-13, yT - .2], [xg + .1, yT - .2]]; const Yc = P[0][1], Xc = v ? -3.4 : -4.6; De.tuyau(P, .44, t, d, { eau: '#74b7e5', c: '#a9b4c8' }); D.ligne([[Xc, Yc], P[1]], melange('#74b7e5', '#f0a040', .8), .23, d * e); De.baril(Xc, Yc - (v ? 2.6 : 2.9), v ? 1.6 : 1.9, d * e, { c: '#b9cf57', mot: 'Cl₂' }); D.tube([[Xc, Yc - (v ? 1.0 : 1.0)], [Xc, Yc - .2]], .20, '#a9b4c8', d * e); lab(_('eau de mer', 'sea water'), v ? -3.4 : -8.6, Yc + .72, d, '#ffffff', v ? .42 : .52);
        HL.tour(x, y, h, t, d, r); const s = d * r; for (let i = 0; i < 3; i++) D.arrow(xg - (v ? 1.7 : 2.2) - .0, y + h * .16 + (i - 1) * .32, xg - .25, y + h * .16 + (i - 1) * .32, s, '#5aa2dc', .08); lab(_('air', 'air'), xg - (v ? 2.3 : 2.9), y + h * .16, s, BLEU, v ? .44 : .52);
        De.tuyau([[x, y + h * 1.0], [x, y + h + .45], [v ? 7 : 13, y + h + .45]], .44, t, s, { eau: '#f3b260', c: '#a9b4c8' }); lab(_('air et brome', 'air and bromine'), v ? 3.6 : 7.2, y + h + (v ? 1.1 : -.35), s * tot(t, M.ai + .5), OR, v ? .42 : .52); }
      if (f > .01) { const yh = v ? 1.7 : 1.2; HL.morte(t, f, yh); lab(_('mer Morte', 'Dead Sea'), v ? -2.2 : -7.9, v ? yh + 2.5 : yh - .75, f * tot(t, M.mo), '#ffffff', .52);
        const q = f * seg(t, M.pl - .9, M.pl - .3), k = ez(seg(t, M.pl - .3, M.pl + 1.4)), X = v ? 0 : 3.6, Y = v ? -4.4 : -3.1, H = v ? 4.6 : 4.9; D.plaque(X, Y + H / 2 + (v ? .1 : .15), v ? 9.2 : 9.6, H + 1.7, '#ffffff', q * .93, .15); D.big(_('brome dans une tonne d’eau', 'bromine in one tonne of water'), X, Y + H + (v ? .52 : .62), v ? .42 : .50, q, { w: 650 }); const y0 = Y + .15, bx = v ? [-2.1, 2.1] : [1.5, 5.9]; [[.013, _('mer', 'sea'), '65 g'], [1, _('saumure de|la mer Morte', 'brine of the|Dead Sea'), _('environ 5 000 g', 'about 5,000 g')]].forEach(([p, n, g], i) => { const hb = Math.max(.05, p * (H - 1.35) * (i ? k : 1)); D.plaque(bx[i], y0 + hb / 2, 1.5, hb, HL.EAU.Br, q, .03); D.big(g, bx[i], y0 + hb + .38, v ? .40 : .46, q * (i ? seg(k, .8, 1) : 1), { w: 700, note: false }); n.split('|').forEach((s, j) => D.big(s, bx[i], y0 - .36 - .42 * j, v ? .34 : .40, q, { w: 600, note: false })); }); D.ligne([[X - 3.9, y0], [X + 3.9, y0]], INK, .05, q); }
    },

    bilan(t) {
      const v = D.v, B = SC.bilan.beats, a = sc(t, SC.bilan.t0, B[1].t0), d = sc(t, B[1].t0, B[2].t0), f = sc(t, B[2].t0);
      if (a > .01) { const x = v ? 0 : -5.4, P = HL.groupe(x, v ? 2.0 : 0, v ? 2.0 : 2.4, v ? 6.4 : 7.0, a, { noms: 0, size: v ? .72 : .84 }), k = seg(t, at('bilan', 0, 'bas') - .8, at('bilan', 0, 'bas') + .6), w = v ? 1.05 : 1.26, A = P('Cl'); D.cadreFin(A[0], A[1], v ? 2.06 : 2.46, P.e * .97, a, INK, .08); [['Br', .30], ['I', .42]].forEach(([q, h], i) => { const C = P(q); D.courbe([A[0] + w, A[1]], [C[0] + w, C[1] + .1], h, seg(k, .3 * i, .6 + .4 * i), a * seg(k, .3 * i, .3 * i + .1), cV, .11); });
        const X = v ? 0 : 3.9; D.big('Cl₂ + 2 NaBr → 2 NaCl + Br₂', X, v ? -2.6 : 1.1, v ? .56 : .70, a * seg(k, .5, 1), { w: 700 }); D.big('Cl₂ + 2 NaI → 2 NaCl + I₂', X, v ? -3.7 : -.9, v ? .56 : .70, a * seg(k, .7, 1), { w: 700 }); }
      if (d > .01) { const e = ez(seg(t, at('bilan', 1, 'electrons') - .3, at('bilan', 1, 'electrons') + 1.4)), c = ez(seg(t, at('bilan', 1, 'couleur') - .8, at('bilan', 1, 'couleur') + .8)), z = v ? .84 : 1, X = v ? 0 : -4.2, y = v ? 2.5 : .2, A = [X - 2.3 * z, y - .2], C = [X + 2.3 * z, y - .2]; HL.atome('Br', A, 1.25 * z, d, e > .5 ? 'Br' : 'Br⁻'); HL.atome('Cl', C, 1.05 * z, d, e > .5 ? 'Cl⁻' : 'Cl'); const p = mix([A[0] + .95 * z, A[1] + .85 * z], [C[0] - .78 * z, C[1] + .72 * z], e); D.courbe([A[0] + .9 * z, A[1] + 1.15 * z], [C[0] - .7 * z, C[1] + 1.1 * z], .35, 1, d * .55, cB, .07); HL.elec([p[0], p[1] + 1.0 * bump(e, 0, 1)], .26 * z, d);
        [['Br', v ? -2.0 : 3.6], ['I', v ? 2.0 : 7.4]].forEach(([q, x]) => HL.tube(x, v ? -4.8 : -3.4, v ? 4.6 : 6.4, d, { n: .64, c: melange(HL.EAU[q], HL.RIEN, .8), hex: [.375, melange(HL.H0, HL.HEX[q], c)], larg: 1.7 })); }
      if (f > .01) { const yh = v ? 1.9 : .9; HL.marais(t, f, yh); oiseaux(t, f); const X = v ? 3.6 : 7.8, Y = v ? -5.2 : -3.9, m = De.personne(X, Y, v ? 4.6 : 5.0, f, { c: '#4b5a7a', p: '#3a3445', ch: '#5a3d28', bras: 1, s: -1 }); Re.verre('erlen', m[0] - .34, m[1] - .30, 1.25, 0, { al: f, niveau: .46, couleur: HL.EAU.Br, opaque: .85, ombre: false }); Ma.carreau(35, v ? -2.4 : 2.2, v ? -2.9 : .9, v ? 2.9 : 3.3, f * tot(t, at('bilan', 2, 'element')), { c: '#ffd9a3' }); lab('1826', v ? -2.4 : 2.2, v ? -5.0 : -1.55, f * tot(t, at('bilan', 2, 'age')), '#ffffff', .52); }
    }
  };
}
