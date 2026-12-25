/* Forces between molecules. A pink dashed line (St.attrait) is always a force between molecules, a grey stick is always a bond */
const FO = {
  VERT: '#0f8f63', ROSE: '#c9187a',
  /* boiling points of the hydrides, period 2 to 5 */
  HYD: { 14: [['CH₄', -161.6], ['SiH₄', -111], ['GeH₄', -88.1], ['SnH₄', -52]], 15: [['NH₃', -33.4], ['PH₃', -87.7], ['AsH₃', -62.5], ['SbH₃', -17]], 16: [['H₂O', 100], ['H₂S', -60], ['H₂Se', -41], ['H₂Te', -2]], 17: [['HF', 19.5], ['HCl', -85], ['HBr', -66.7], ['HI', -35.4]] },
  COUL: { 14: '#6b7280', 15: '#2b6fe0', 16: '#d8342a', 17: '#1c9a6c' },
  HI: { a: [['H', -.92, 0, 0], ['I', .69, 0, 0]], b: [[0, 1, 1]] },
  /* a small molecule without letters nor shadow, turned by a (radians) in the plane */
  mol(M, x, y, z, a, al, o = {}) { return al < .01 ? [] : Ch.mol3(M, x, y, { z, rz: a, al, lettres: false, ombre: false, ...o }); },
  /* an atom whose electron cloud leans to one side: s = -1 to 1, the red side has more electrons */
  nuage(x, y, R, s, al, t, o = {}) {
    if (al < .01) return; const g = D.g, u = D.u, q = g.createLinearGradient(D.X(x - R), 0, D.X(x + R), 0), b = '#dfe6f4', c = k => k < 0 ? melange(b, '#ee4a3a', cl(-k)) : melange(b, '#3f6cf0', cl(k)); q.addColorStop(0, c(s * .95)); q.addColorStop(.5, b); q.addColorStop(1, c(-s * .95));
    g.save(); g.globalAlpha = al * .92; g.fillStyle = q; g.beginPath(); g.ellipse(D.X(x + s * R * .07), D.Y(y), R * u * (1 + .05 * Math.abs(s)), R * u, 0, 0, 7); g.fill(); const h = g.createRadialGradient(D.X(x - R * .3), D.Y(y + R * .4), 0, D.X(x), D.Y(y), R * 1.05 * u); h.addColorStop(0, 'rgba(255,255,255,.55)'); h.addColorStop(.6, 'rgba(255,255,255,0)'); h.addColorStop(1, 'rgba(40,50,90,.16)'); g.fillStyle = h; g.fill(); g.restore();
    const n = o.n || 2; for (let i = 0; i < n; i++) { const w = (1.3 + .5 * hasard(i + 3)) * (i % 2 ? -1 : 1), a = t * w + i * 2.4 + (o.f || 0), r = R * (.42 + .42 * hasard(i + 11)); D.ball('E', x + cl(Math.cos(a) * r * (1 - .45 * Math.abs(s)) + s * R * .42, -R * .86, R * .86), y + Math.sin(a) * r * .86, o.re || .17, al, ''); }
    D.ball('#d8342a', x, y, o.rn || R * .16, al, '+', { tc: '#fff' });
  },
  /* n molecules in a box: k = 0 all liquid, 1 all gas. f(i, x, y, angle, g) draws one, g = its own part of gas */
  etats(x, y, w, h, n, k, t, d, f) { const nx = Math.floor(w / d), q = (w - nx * d) / 2; for (let i = 0; i < n; i++) { const c = i % nx, r = Math.floor(i / nx), g = ez(cl(k * (n + 3) - (n - 1 - i)  , 0, 3) / 3), m = .10 * d * (1 + 2 * k), lx = x - w / 2 + q + d * (c + .5) + m * Math.sin(t * 3.1 + i * 2.1), ly = y - h / 2 + d * (r + .55) * .92 + m * Math.cos(t * 2.7 + i * 1.3), v = Ch.vol(i * 7 + 3, t, w - d, h - d, 2.4); f(i, L(lx, x + v[0], g), L(ly, y + v[1], g), i * 1.9 + t * (g ? .9 * (i % 2 ? 1 : -1) : 0) + .25 * Math.sin(t * 1.5 + i), g); } },
  /* a flask of an element: fluorine, chlorine (gases), bromine (liquid and vapour), iodine (solid) */
  flacon(n, x, y, h, al) {
    const E = { F: ['#f6f3b4', 1, .55], Cl: ['#d6e66a', 1, .55], Br: ['#a5341a', .30, .92], I: ['#4b3a63', 0, 1] }[n]; if (al < .01) return;
    if (n === 'Br') D.plaque(x, y + h * .44, h * .50, h * .36, '#d98a5a', al * .55, .08); if (n === 'I') { for (let i = 0; i < 9; i++) { const r = Math.floor(i / 5), a = x + ((i % 5) - (r ? 1.5 : 2)) * h * .093, b = y + h * (.075 + r * .085), q = h * .062, w = hasard(i + 4) * 2; D.ligne([0, 1, 2, 3, 4].map(k => [a + q * Math.cos(w + k * 1.257) * 1.15, b + q * Math.sin(w + k * 1.257)]), i % 2 ? '#5a4778' : '#40324f', .03, al, { ferme: 1, plein: i % 2 ? '#6a5589' : '#4b3a63' }); } }
    Ch.verre('flacon', x, y, h, { niveau: E[1] ? (n === 'Br' ? .26 : .64) : 0, couleur: E[0], opaque: E[2], al, bouchon: 1 });
  },
  /* water with its four neighbours, in space (O–O = 2.8 Å) */
  CINQ: (() => { const s = (v, k) => v.map(q => q * k), p = (a, b) => a.map((q, i) => q + b[i]), n = v => s(v, 1 / Math.hypot(...v)), T = [[.80, -.58, .05], [-.80, -.58, .05], [0, .58, .82], [0, .58, -.82]].map(n), a = [['O', 0, 0, 0]], b = [], H = []; T.slice(0, 2).forEach(d => { a.push(['H', ...s(d, .96)]); b.push([0, a.length - 1, 1]); });
    T.forEach((d, i) => { const O = s(d, 2.75), k = a.length; a.push(['O', ...O]); const up = i < 2 ? [0, 0, 1] : [1, 0, 0], u = n(p(up, s(d, -(up[0] * d[0] + up[1] * d[1] + up[2] * d[2])))); const w = 109 * Math.PI / 180;
      if (i < 2) { const v = [d[1] * u[2] - d[2] * u[1], d[2] * u[0] - d[0] * u[2], d[0] * u[1] - d[1] * u[0]]; for (const q of [-1, 1]) { a.push(['H', ...p(O, s(n(p(s(d, .45), p(s(u, .82 * q), s(v, .3)))), .96))]); b.push([k, a.length - 1, 1]); } H.push([i + 1, k]); }
      else { a.push(['H', ...p(O, s(d, -.96))]); b.push([k, a.length - 1, 1]); H.push([a.length - 1, 0]); a.push(['H', ...p(O, s(p(s(d, -Math.cos(w)), s(u, i === 2 ? Math.sin(w) : -Math.sin(w))), .96))]); b.push([k, a.length - 1, 1]); } }); return { a, b, H, T }; })(),
  /* a gecko seen from above, its head up; h = length of the body */
  gecko(x, y, h, al, t) {
    if (al < .01) return; const c = '#5f9e4a', c2 = '#4a7f39', P = (a, b) => [x + a * h, y + b * h], w = .02 * Math.sin(t * 1.3);
    const pied = (px, py, d) => { for (let i = -2; i <= 2; i++) { const a = d + i * .42, q = [px + Math.cos(a) * .085, py + Math.sin(a) * .085]; D.ligne([P(px, py), P(...q)], c, .030 * h, al); D.ball_(P(...q), .023 * h, '#8cc474', al); } };
    D.ligne([[0, -.28], [.03 + w, -.42], [.09 + w * 2, -.55], [.07 + w * 3, -.68], [-.02 + w * 4, -.76]].map(q => P(...q)), c2, .055 * h, al); D.ligne([[0, -.22], [.02 + w, -.38], [.06 + w, -.48]].map(q => P(...q)), c, .095 * h, al);
    for (const s of [-1, 1]) { D.ligne([P(s * .06, .16), P(s * .22, .20 + s * .03), P(s * .27, .33 + s * .03)], c, .060 * h, al); pied(s * .27, .34 + s * .03, Math.PI / 2 - s * .3); D.ligne([P(s * .06, -.18), P(s * .22, -.17 - s * .03), P(s * .28, -.31 - s * .03)], c, .065 * h, al); pied(s * .28, -.32 - s * .03, -Math.PI / 2 + s * .3); }
    D.ligne([P(0, -.20), P(0, 0), P(0, .17)], c2, .235 * h, al); D.ligne([P(0, -.20), P(0, 0), P(0, .17)], c, .20 * h, al); D.ligne([P(0, .26), P(0, .37)], c, .17 * h, al); D.ligne([P(0, .40), P(0, .46)], c, .10 * h, al);
    for (let i = 0; i < 11; i++) D.ball_(P((hasard(i + 2) - .5) * .13, -.22 + i * .045), .013 * h, '#e8c14a', al * .9); for (const s of [-1, 1]) { D.ball_(P(s * .066, .385), .024 * h, '#f5e9a8', al); D.ball_(P(s * .068, .387), .011 * h, '#1b1633', al); }
  }
};

function creerFilm({ at, SC, _, LG }) {
  const A = (n, L_) => Object.fromEntries(L_.map(([i, m]) => [m, at(n, i, m)])), dbt = (n, i = 0) => SC[n].beats[i].t0;
  const T0 = A(0, [[0, 'bout'], [0, 'vapeur'], [1, 'eau'], [1, 'liaison'], [2, 'forces'], [2, 'solide'], [2, 'liquide']]), T1 = A(1, [[0, 'covalente'], [1, 'attraction'], [1, 'inter'], [2, 'quatre'], [3, 'dixsept'], [3, 'moins']]), T2 = A(2, [[0, 'cote'], [1, 'instant'], [1, 'voisin'], [2, 'attirent'], [2, 'london'], [3, 'non']]), T3 = A(3, [[0, 'f'], [0, 'i'], [0, 'facilement'], [1, 'gaz'], [1, 'liquide'], [1, 'solide'], [2, 'pentane'], [2, 'neo'], [3, 'a'], [3, 'b']]),
    T4 = A(4, [[0, 'f'], [0, 'hcl'], [0, 'polaire'], [1, 'moins'], [1, 'plus'], [1, 'dd'], [2, 'ajoute'], [3, 'a'], [3, 'b']]), T5 = A(5, [[0, 'n'], [0, 'o'], [0, 'f'], [0, 'plus'], [1, 'libre'], [2, 'lh'], [2, 'entre'], [3, 'quatre'], [3, 'doublets']]), T6 = A(6, [[0, 'te'], [0, 's'], [0, 'baisse'], [1, 'prevu'], [2, 'cent'], [2, 'retiennent'], [3, 'nh'], [3, 'hf'], [3, 'ch']]), T7 = A(7, [[0, 'masse'], [0, 'forces'], [1, 'propane'], [1, 'london'], [1, 'a'], [2, 'ether'], [2, 'polaire'], [2, 'b'], [3, 'ethanol'], [3, 'oh'], [3, 'c']]), TB = A('bilan', [[0, 'fortes'], [0, 'separer'], [1, 'adn'], [1, 'gecko']]);
  const nb = s => LG === 'en' ? s.replace(/,/g, '.') : s, LON = () => 'London', DD = () => _('dipôle-dipôle', 'dipole-dipole'), LH = () => _('liaison hydrogène', 'hydrogen bond');
  const eau = (x, y, z, a, al, o) => FO.mol('eau', x, y, z, a, al, o);

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, b2 = dbt(0, 2), al = fen(t, s), a = fen(t, s, b2), b = fen(t, b2);
      if (a > 0) {
        const x = v ? 0 : -6.2, y = v ? .1 : -2.0, h = v ? 4.6 : 5.6, k = app(t, T0.bout - .4); Ch.flamme(x, y - (v ? 1.35 : 1.6), v ? 1.3 : 1.55, t, a, true); D.plaque(x, y - .08, h * 1.0, .12, '#8f9bb5', a, .05);
        Ch.verre('becher', x, y, h, { niveau: .62, couleur: '#7cc0f2', al: a, dans: (P, w) => { for (let i = 0; i < 16; i++) { const q = mod(t * (.38 + .22 * hasard(i)) + hasard(i + 40), 1), p = P((hasard(i + 9) - .5) * 1.5 + .06 * Math.sin(q * 12 + i), q); Ch.bulle(p[0], p[1], (.12 + .26 * hasard(i + 3)) * (.45 + .75 * q) * (v ? .9 : 1.1), a * k * bump(q, -.04, 1.03)); } } });
        for (let i = 0; i < 6; i++) { const q = mod(t * .22 + i / 6, 1); D.ball_([x + (hasard(i) - .5) * h * .5 + .3 * Math.sin(q * 5 + i), y + h * (.72 + .5 * q)], (.18 + .35 * q) * (v ? .9 : 1.1), '#ffffff', a * k * .5 * bump(q, 0, 1)); }
        lab('100 °C', x + (v ? 3.9 : 3.7), y + h * (v ? .32 : .98), a * k, P_.rouge, .54);
        const m = app(t, T0.vapeur - .8), X = v ? 0 : 4.6, Y = v ? -3.75 : .1, R = v ? 1.95 : 3.7, p0 = [x + h * .16, y + h * .42]; if (m > 0) {
          if (!v) { D.ligne([p0, [X - R * .93, Y + R * .38]], '#8f9bb5', .05, a * m); D.ligne([p0, [X - R * .93, Y - R * .38]], '#8f9bb5', .05, a * m); } D.ball_([X, Y], R + .12, '#8fb1d6', a * m); D.ball_([X, Y], R, '#f6faff', a * m); const g = D.g; g.save(); g.beginPath(); g.arc(D.X(X), D.Y(Y), R * D.u, 0, 7); g.clip();
          const z = v ? .62 : .95, n = v ? 6 : 7, e = app(t, T0.eau - .3); for (let i = 0; i < n; i++) { const w = Ch.vol(i * 5 + 1, t, R * 1.6, R * 1.35, 1.5); eau(X + w[0], Y + w[1], z, i * 2 + t * .8 * (i % 2 ? 1 : -1), a * m); } g.restore(); g.globalAlpha = 1; lab('H₂O', X, Y + R * (v ? .98 : 1.0), a * e, P_.eau, v ? .52 : .6);
          const f = app(t, T0.liaison - .2) * (v ? 1 : 1); if (!v) { const Q = 9.6; D.big('H₂ + O₂', Q, -3.2, .6, a * f, { note: false, c: '#6b7280' }); D.croix(Q, -3.2, .62, a * f); } else { D.big('H₂ + O₂', 4.0, -4.9, .46, a * f, { note: false, c: '#6b7280' }); D.croix(4.0, -4.9, .46, a * f); }
        } }
      if (b > 0) {
        const W = v ? 6.4 : 6.0, H = v ? 3.2 : 5.4, G = v ? [[-1.7, 3.9], [-1.7, 0], [-1.7, -3.9]] : [[-7, .5], [0, .5], [7, .5]], z = v ? .52 : .62, N = [[_('solide', 'solid'), T0.solide], [_('liquide', 'liquid'), T0.liquide], [_('gaz', 'gas'), T0.liquide + .6]];
        G.forEach(([X, Y], j) => { Ch.boite(X, Y, W, H, b); if (j === 0) { const nx = v ? 5 : 4, ny = v ? 2 : 4, d = 1.15; for (let i = 0; i < nx * ny; i++) { const c = i % nx, r = Math.floor(i / nx); eau(X + (c - (nx - 1) / 2) * d + (r % 2 ? .28 : -.28) + .04 * Math.sin(t * 9 + i), Y - H / 2 + .6 + r * d * .98 + .04 * Math.cos(t * 8 + i * 2), z, (r + c) % 2 ? .5 : 2.6, b); } } else if (j === 1) FO.etats(X, Y, W, H, v ? 10 : 15, 0, t * 1.4, v ? 1.12 : 1.15, (i, a, c, w) => eau(a, c, z, w + .8 * Math.sin(t * .8 + i), b)); else for (let i = 0; i < 6; i++) { const w = Ch.vol(i * 5 + 2, t, W - 1, H - 1, 2.6); eau(X + w[0], Y + w[1], z, i * 2 + t, b); }
          const k = app(t, N[j][1] - .2); if (v) D.big(N[j][0], 3.6, Y, .52, b * k, { note: false }); else D.big(N[j][0], X, -3.2, .62, b * k, { note: false }); });
      }
    },

    1(t) {
      const v = D.v, s = SC[1].t0, al = fen(t, s), z = v ? 1.12 : 1.55, y = v ? 3.2 : 1.1, X = v ? [-2.75, 2.75] : [-7.6, -.9], d = 1.0 * z, bri = bump(t, T1.quatre - .9, T1.quatre + 2.0), sep = seg(t, T1.dixsept - .9, T1.dixsept + .7), dec = v ? .5 : 1.3, on = app(t, T1.attraction - .3);
      const tr = [-1, 1].map((q, i) => X[i] + q * sep * dec + .04 * Math.sin(t * 2 + i * 2)), P = tr.map((x, i) => { const e = bri * .30 * z; return [[x - d - e, y], [x + d * .82 + e, y]]; });
      St.carte(P.flatMap(([p, q]) => [{ x: p[0], y }, { x: q[0], y }]), [.7, -.7, .7, -.7].map(q => q * (1 - bri * .6)), i => z * (i % 2 ? 2.0 : 1.35), al * .85);
      P.forEach(([p, q]) => { const g = bump(t, T1.covalente - .5, T1.covalente + 1.5) + bri; if (g > 0) D.ligne([p, q], '#ff8d7e', .85 * z, al * cl(g) * .55); if (bri < .5) Ch.liaison(p, q, 1, al * (1 - bri * 2), .36 * z); else D.ligne([p, q], '#c2261e', .07, al * .7, { tirets: 1 }); D.ball('H', p[0], y, .62 * z, al, 'H'); D.ball('Cl', q[0], y, 1.0 * z, al, 'Cl'); Ch.delta(1, p[0], y + 1.1 * z, al * on, v ? .52 : .7); Ch.delta(-1, q[0], y + 1.42 * z, al * on, v ? .52 : .7); });
      St.attrait([P[0][1][0] + 1.02 * z, y], [P[1][0][0] - .64 * z, y], al * on * (1 - .7 * bri) * (1 - .6 * sep), FO.ROSE, .13);
      lab(_('liaison covalente', 'covalent bond'), v ? -2.9 : X[0], y - 1.75 * z, al * app(t, T1.covalente) * (1 - app(t, T1.quatre - 1)), P_.rouge, v ? .42 : .5); lab(_('force intermoléculaire', 'intermolecular force'), v ? 2.2 : (X[0] + X[1]) / 2 + (v ? 0 : 3.0), y - (v ? 2.35 : 1.75) * z - (v ? .3 : 0), al * app(t, T1.inter - .2) * (1 - app(t, T1.quatre - 1)), P_.rose, v ? .42 : .5);
      /* the two energies */
      const B = [[430, T1.quatre, '#d8342a', v ? _('casser les liaisons', 'break the bonds') : _('casser|les liaisons', 'break|the bonds')], [17, T1.dixsept, FO.VERT, v ? _('séparer les molécules', 'separate the molecules') : _('séparer|les molécules', 'separate|the molecules')]];
      B.forEach(([n, m, c, mot], i) => { const k = seg(t, m - .5, m + .7), q = al * app(t, m - .7); if (v) { const Y = -1.3 - i * 2.3, l = n / 430 * 6.6 * k; D.big(mot, -5.0, Y + .85, .46, q, { al: 'left', w: 650, note: false }); if (l > .02) D.plaque(-5.0 + l / 2, Y, l, .8, c, q, .1); D.big(n + ' kJ/mol', -5.0 + l + .25, Y, .5, q * seg(k, .5, 1), { al: 'left', note: false }); } else { const x = 5.6 + i * 3.4, h = n / 430 * 5.2 * k; if (h > .02) D.plaque(x, -2.6 + h / 2, 1.5, h, c, q, .1); D.ligne([[x - 1.3, -2.6], [x + 1.3, -2.6]], INK, .05, q); D.big(n + ' kJ/mol', x, -2.6 + h + .5, .54, q * seg(k, .5, 1), { note: false }); D.big(mot, x, -3.35, .44, q, { w: 650, note: false }); } });
      lab(_('25 fois moins', '25 times less'), v ? 1.6 : 9.0, v ? -4.9 : .3, al * app(t, T1.moins - .1), P_.vert, .5);
    },

    2(t) {
      const v = D.v, s = SC[2].t0, b3 = dbt(2, 3), a = fen(t, s, b3), b = fen(t, b3);
      if (a > 0) {
        const R = v ? 1.9 : 2.35, y = v ? .3 : .2, c = seg(t, T2.cote - .5, T2.cote + .3), n = seg(t, T2.voisin - .5, T2.voisin + .4), r = seg(t, T2.attirent - .5, T2.attirent + .8), D0 = v ? 2.85 : 4.3, x = L(D0, R * 1.16, r), fl = t < T2.attirent + 1.6 ? 1 : Math.cos((t - T2.attirent - 1.6) * 1.5), petit = .3 * Math.sin(t * 1.9) * Math.sin(t * .83), s1 = L(petit, fl, c), s2 = L(.3 * Math.sin(t * 1.6 + 2) * Math.sin(t * .9), fl, n);
        FO.nuage(-x, y, R, s1, a, t); FO.nuage(x, y, R, s2, a, t, { f: 1.4 }); const e = Math.abs(fl), g = s1 > 0 ? 1 : -1;
        Ch.delta(-g, -x + R * .62 * 1.0, y + R + .45, a * app(t, T2.instant - .4) * e, .8); Ch.delta(g, -x - R * .62, y + R + .45, a * app(t, T2.instant - .4) * e, .8); Ch.delta(g, x - R * .62, y + R + .45, a * n * e, .8); Ch.delta(-g, x + R * .62, y + R + .45, a * n * e, .8);
        const p = bump(t, T2.voisin - 1.1, T2.voisin + 1.1); if (p > 0 && r < .1) D.arrow(x - R * .2, y - R - .5, x + R * .85, y - R - .5, a * p, '#c2261e', .13); if (r > .1) for (const q of [-.42, 0, .42]) St.attrait([-x + R * .8, y + q], [x - R * .8, y + q], a * r * (.35 + .65 * e), FO.ROSE, .11);
        lab(_('force de London', 'London force'), 0, y - R - (v ? 1.3 : 1.15), a * app(t, T2.london - .2), P_.vert, .56); D.big(_('hélium', 'helium'), v ? 0 : -9.0, v ? y + R + 1.7 : 3.4, .5, a * (1 - app(t, T2.attirent)) * (v ? 1 : 1), { c: '#6b7280', note: false });
      }
      if (b > 0) {
        const G = v ? [[0, 3.6], [0, 0], [0, -3.7]] : [[-7.2, .3], [0, .3], [7.2, .3]], M = [['I₂', 'diiode', v ? .90 : 1.15, v ? 0 : Math.PI / 2, v ? .92 : 1.15], ['CO₂', 'co2', v ? .95 : 1.1, v ? 0 : Math.PI / 2, v ? .82 : 1.0], ['C₅H₁₂', 'pentane', v ? .62 : .82, 0, v ? 1.02 : 1.35]], w = .5 + .5 * Math.sin(t * 2.4);
        G.forEach(([X, Y], i) => { const [f, m, z, rot, d] = M[i], q = b * app(t, dbt(2, 3) + .1 + i * .5), p5 = i === 2, h = v || p5, j = v ? .22 : .35; for (const e of [-1, 1]) { const o = h ? [X, Y + e * d] : [X + e * d, Y], P = Ch.mol3(m, ...o, { z, rz: rot, al: 0 }); if (q > .01) St.carte(P, P.map((_p, k) => (p5 ? Math.sin(t * 2.4 + k) * .4 : (k % 2 ? 1 : -1) * Math.sin(t * 2.4) * .55)), z * (p5 ? .95 : 1.35), q * .8); FO.mol(m, ...o, z, rot, q); }
          for (const e of [-1, 0, 1]) { const l = h ? (v ? 1.0 : 1.35) : .85; St.attrait(h ? [X + e * l, Y - j] : [X - .42, Y + e * l * .9], h ? [X + e * l, Y + j] : [X + .42, Y + e * l * .9], q * (.35 + .65 * (e ? 1 - w : w)), FO.ROSE, .10); } D.big(f, v ? -4.2 : X, v ? Y : -3.3, .62, q, { note: false }); });
      }
    },

    3(t) {
      const v = D.v, s = SC[3].t0, b1 = dbt(3, 1), b2 = dbt(3, 2), a = fen(t, s, b2), b = fen(t, b2);
      if (a > 0) {
        const E = [['F', 'difluor', 'F₂', .9], ['Cl', 'dichlore', 'Cl₂', 1.25], ['Br', 'dibrome', 'Br₂', 1.42], ['I', 'diiode', 'I₂', 1.65]], dx = v ? 2.72 : 5.0, z = v ? .56 : .66, y = v ? 3.0 : 2.35, rz = v ? Math.PI / 2 : 0, bas = v ? -3.3 : -3.3, h = v ? 3.7 : 3.8, dt = (T3.i - T3.f) / 3, def = seg(t, T3.facilement - .6, T3.facilement + .2), M = [T3.gaz - .2, T3.gaz + .1, T3.liquide - .1, T3.solide - .1], N = [_('gaz', 'gas'), _('gaz', 'gas'), _('liquide', 'liquid'), _('solide', 'solid')];
        E.forEach(([n, m, f, r], i) => { const X = (i - 1.5) * dx, q = a * app(t, T3.f - .3 + i * dt), w = def * Math.sin(t * 2.2 + i) * r * .30, P = Ch.mol3(m, X, y, { z, rz, al: 0 }), R = r * z * (v ? 1.28 : 1.2); if (q < .01) return;
          /* the cloud, larger and softer from F to I */
          const g = D.g; g.save(); g.globalAlpha = q * .55; g.fillStyle = '#b9c8ee'; g.beginPath(); for (const p of P) g.ellipse(D.X(p.x + w * .55), D.Y(p.y), R * D.u * (1 + .22 * Math.abs(w)), R * D.u, 0, 0, 7); g.fill('nonzero'); g.restore(); if (def > 0) St.carte([{ x: X + w * 1.4 + (v ? R * .4 : R * 1.1) * Math.sign(w), y }, { x: X + w * 1.4 - (v ? R * .4 : R * 1.1) * Math.sign(w), y }], [-Math.abs(w) * 1.6, Math.abs(w) * 1.6], R * 1.1, q * def * .8); Ch.mol3(m, X, y, { z, rz, al: q, ombre: false }); D.big(f, X, v ? y - 2.35 : .38, v ? .56 : .64, q, { note: false });
          const e = a * app(t, b1 + i * .15); FO.flacon(n, X, bas + (v ? 0 : 0), v ? h * .82 : h * .72, e); D.big(N[i], X, bas - .55, v ? .46 : .54, a * app(t, M[i]), { w: 650, note: false }); });
      }
      if (b > 0) {
        const z0 = v ? .50 : .68, G = v ? [[0, 2.8], [0, -2.9]] : [[-5.4, .1], [5.6, .1]], T = [T3.pentane - .5, T3.neo - .5], M = ['pentane', 'dimethylpropane'], dd = [1.22, 1.78], bp = [['36 °C', T3.a], [nb('9,5 °C'), T3.b]], nom = [_('pentane', 'pentane'), _('néopentane', 'neopentane')];
        G.forEach(([X, Y], i) => { const z = z0 * (i ? .88 : 1), q = b * app(t, T[i]), m = seg(t, T[i] + .2, T[i] + 1.2), d = z * L(dd[i] * 1.7, dd[i] * (i ? 1.72 : 1.52), m), k = app(t, T[i] + 1.1), w = i ? .8 * z : 3.0 * z; for (const e of [-1, 1]) Ch.mol3(M[i], X, Y + e * d, { z, al: q, compact: true, lettres: false, ombre: false, ry: i ? .3 + .1 * Math.sin(t) * e : .06 * Math.sin(t * 1.1) * e, rx: e * .12 + (i ? .2 : 0) }); if (k > 0) { D.ligne([[X - w, Y], [X + w, Y]], '#28d49a', .42 * z, q * k * (.55 + .2 * Math.sin(t * 3))); D.ligne([[X - w, Y], [X + w, Y]], FO.VERT, .10, q * k); }
          D.big(nom[i], v ? X - 3.8 : X, v ? Y + 1.9 : 3.75, v ? .48 : .56, q, { note: false }); lab(bp[i][0], v ? X + 4.0 : X, v ? Y + 1.9 : -3.7, b * app(t, bp[i][1] - .2), P_.rouge, .56); });
      }
    },

    4(t) {
      const v = D.v, s = SC[4].t0, b1 = dbt(4, 1), b2 = dbt(4, 2), a = fen(t, s, b1), b = fen(t, b1, b2), c = fen(t, b2);
      const hcl = (x, y, z, sg, al, k = 1, L_ = true) => { const p = [x - sg * .98 * z, y], q = [x + sg * .80 * z, y]; St.carte([{ x: p[0], y }, { x: q[0], y }], [.75 * k, -.75 * k], i => z * (i ? 1.95 : 1.35), al * .85); Ch.liaison(p, q, 1, al, .34 * z); D.ball('H', ...p, .60 * z, al, L_ ? 'H' : ''); D.ball('Cl', ...q, .98 * z, al, L_ ? 'Cl' : ''); return [p, q]; };
      const f2 = (x, y, z, al, L_ = true) => { const p = [x - .74 * z, y], q = [x + .74 * z, y]; St.carte([{ x: p[0], y }, { x: q[0], y }], [0, 0], 1.6 * z, al * .7); Ch.liaison(p, q, 1, al, .34 * z); for (const w of [p, q]) D.ball('F', ...w, .72 * z, al, L_ ? 'F' : ''); };
      if (a > 0) { const G = v ? [[0, 2.8], [0, -2.4]] : [[-5.4, .6], [5.4, .6]], z = v ? 1.55 : 1.9, k = seg(t, T4.polaire - .6, T4.polaire + .4), q = [a * app(t, T4.f - .4), a * app(t, T4.hcl - .4)]; f2(...G[0], z, q[0]); hcl(...G[1], z, 1, q[1], k); Ch.delta(1, G[1][0] - z, G[1][1] + z * 1.15, q[1] * k, .85); Ch.delta(-1, G[1][0] + z * .8, G[1][1] + z * 1.42, q[1] * k, .85); D.big('38 g/mol', G[0][0], G[0][1] - z * 1.45, .6, q[0], { note: false }); D.big(nb('36,5 g/mol'), G[1][0], G[1][1] - z * 1.45, .6, q[1], { note: false }); lab(_('polaire', 'polar'), v ? 3.9 : G[1][0], v ? G[1][1] + 2.4 : -3.5, q[1] * k, P_.rose, .54); }
      if (b > 0) {
        const n = v ? 2 : 3, z = v ? 1.18 : 1.32, dx = v ? 5.2 : 6.3, Y = v ? [2.9, 0, -2.9] : [2.1, -1.35], k = seg(t, b1 + .2, b1 + 1.6), on = app(t, T4.plus - .5), P = Y.map((y, r) => Array.from({ length: n }, (_q, i) => { const sg = r % 2 ? -1 : 1, x = (i - (n - 1) / 2) * dx, w = (1 - k) * 1.1 * Math.sin(i * 2.3 + r * 1.7); return hcl(x + .05 * Math.sin(t * 2 + i + r), y + w * .5, z, sg, b); }));
        P.forEach((R, r) => { const S = r % 2 ? [...R].reverse() : R; for (let i = 0; i + 1 < n; i++) St.attrait([S[i][1][0] + (r % 2 ? -1 : 1) * 1.0 * z, S[i][1][1]], [S[i + 1][0][0] - (r % 2 ? -1 : 1) * .62 * z, S[i + 1][0][1]], b * on, FO.ROSE, .13); S.forEach(([p, q]) => { Ch.delta(1, p[0], p[1] + z * .95, b * app(t, T4.plus - .2), v ? .5 : .56); Ch.delta(-1, q[0], q[1] + z * 1.22, b * app(t, T4.moins - .2), v ? .5 : .56); }); });
        lab(_('force dipôle-dipôle', 'dipole-dipole force'), 0, v ? -5.2 : -3.7, b * app(t, T4.dd - .1), P_.rose, v ? .5 : .54);
      }
      if (c > 0) {
        const G = v ? [[-2.8, 3.6], [2.8, 3.6]] : [[-5.4, 2.4], [5.4, 2.4]], z = v ? .95 : 1.1, q = app(t, T4.ajoute - .3); f2(...G[0], z, c); hcl(...G[1], z, 1, c); lab('London', G[0][0], G[0][1] - (v ? 2.1 : 2.15), c, P_.vert, .48); lab('London', G[1][0] - (v ? 0 : 2.3), G[1][1] - (v ? 2.1 : 2.15), c, P_.vert, .48); lab(_('+ dipôle-dipôle', '+ dipole-dipole'), G[1][0] + (v ? 0 : 1.9), G[1][1] - (v ? 3.05 : 2.15), c * q, P_.rose, .48);
        const w = v ? 9.0 : 16, X = q => -w / 2 + (q + 200) / 200 * w, y = v ? -2.4 : -2.3, e = c * app(t, dbt(4, 3)); D.ligne([[X(-200), y], [X(0), y]], INK, .08, e); for (const g of [-200, -150, -100, -50, 0]) { D.ligne([[X(g), y - .15], [X(g), y + .15]], INK, .06, e); D.big(String(g).replace('-', '−'), X(g), y - .6, .40, e, { w: 550, note: false }); } D.big('°C', X(0) + (v ? .55 : .8), y, .42, e, { note: false });
        for (const [T, m, n, col] of [[-188, T4.b, 'F₂', '#5fae3a'], [-85, T4.a, 'HCl', FO.ROSE]]) { const k = c * app(t, m - .4); D.ball(col, X(T), y, .24, k, ''); D.big(n + _(' : ', ': ') + String(T).replace('-', '−') + ' °C', X(T) + (v && T < -100 ? .9 : 0), y + .75, .56, k, { c: col, note: false }); } if (!v) D.big(_('température d’ébullition', 'boiling point'), 0, y - 1.35, .46, e, { w: 600, note: false }); else D.big(_('température d’ébullition', 'boiling point'), 0, y - 1.45, .46, e, { w: 600, note: false });
      }
    },

    5(t) {
      const v = D.v, s = SC[5].t0, b1 = dbt(5, 1), b3 = dbt(5, 3), a = fen(t, s, b1), b = fen(t, b1, b3), c = fen(t, b3);
      if (a > 0) {
        const G = v ? [[-2.7, 2.7], [2.7, 2.7], [0, -2.6]] : [[-7, .3], [0, .5], [7, .3]], z = v ? 1.35 : 1.85, M = [['ammoniac', 'NH₃', T5.n], ['eau', 'H₂O', T5.o], ['hf', 'HF', T5.f]], k = seg(t, T5.plus - .8, T5.plus + .2);
        M.forEach(([m, f, q0], i) => { const q = a * app(t, q0 - .4), [X, Y] = G[i], o = { z, ry: i ? 0 : .3 + .15 * Math.sin(t * .7), rx: i ? 0 : .2 }; if (q < .01) return; const P = Ch.mol3(m, X, Y, { ...o, al: 0 }), src = MOL[m].a; St.carte(P, src.map(w => w[0] === 'H' ? k * .95 : -.7 * k), j => z * (src[j][0] === 'H' ? .82 : 1.05), q * .9); Ch.mol3(m, X, Y, { ...o, al: q }); P.forEach((p, j) => { if (src[j][0] === 'H' && k > 0) { const w = Math.atan2(p.y - P[0].y, p.x - P[0].x), A0 = src[0][0] === 'H' ? P[1] : P[0], ww = Math.atan2(p.y - A0.y, p.x - A0.x); if (!(i === 0 && p.p < -.2)) Ch.delta(1, p.x + Math.cos(ww) * z * .62, p.y + Math.sin(ww) * z * .62, q * k, v ? .5 : .62); } }); D.big(f, X, Y - (v ? 2.1 : 2.75), .72, q, { note: false }); });
      }
      if (b > 0) {
        const z = v ? 1.75 : 2.5, y = v ? .7 : .4, k = seg(t, T5.libre - .7, T5.libre + .4), xa = v ? -2.9 : -4.6, xd = L(v ? 3.6 : 6.4, v ? 2.35 : 3.5, k), w = 104.5 * Math.PI / 360;
        /* the donor points one O–H to the right, the acceptor offers a lone pair to the left */
        const dn = { a: [['O', 0, 0, 0], ['H', .96, 0, 0], ['H', -.24, -.93, 0]], b: [[0, 1, 1], [0, 2, 1]] }, rt = .62, ac = { a: [['O', 0, 0, 0], ['H', .55, .79, 0], ['H', .55, -.79, 0]], b: [[0, 1, 1], [0, 2, 1]] };
        const P = Ch.mol3(dn, xa, y, { z, al: 0 }), Q = Ch.mol3(ac, xd, y, { z, rz: rt, al: 0 }); St.carte(P, [-.85, .9, .6], i => z * (i ? .8 : 1.05), b * .85); St.carte(Q, [-.85, .6, .6], i => z * (i ? .75 : 1.05), b * .85); const lb = app(t, T5.libre - .5); for (const e of [-1, 1]) St.lobe(xd, y, [Math.cos(Math.PI + rt - e * .62), Math.sin(Math.PI + rt - e * .62), 0], .95 * z, '#9a7be6', b * lb * (e > 0 ? .9 : .5), .36);
        Ch.mol3(dn, xa, y, { z, al: b }); Ch.mol3(ac, xd, y, { z, rz: rt, al: b }); St.attrait([P[1].x + P[1].r * .9, y], [xd - .97 * z, y], b * app(t, T5.libre), FO.ROSE, .15); Ch.delta(1, P[1].x, y + .62 * z, b, .75); Ch.delta(-1, Q[0].x + .72 * z, y + .60 * z, b, .75);
        lab(_('paire libre', 'lone pair'), xd - (v ? 1.4 : 2.9), y + (v ? 2.9 : 2.3), b * lb * (1 - app(t, T5.lh - .6)), P_.violet, .5); lab(LH(), v ? -.2 : -.2, y - (v ? 2.5 : 2.4), b * app(t, T5.lh - .1), P_.rose, .56); lab(_('liaison covalente', 'covalent bond'), v ? -2.4 : -4.4, y + (v ? 2.6 : 3.0), b * app(t, T5.entre), P_.gris, .48);
        const e = b * app(t, T5.entre); D.ligne([[(xa + P[1].x) / 2, y + (v ? 2.2 : 2.5)], [(xa + P[1].x) / 2, y + .35 * z]], '#6b7280', .06, e, { fleche: 1 });
      }
      if (c > 0) {
        const z = v ? 1.42 : 1.42, X = v ? 0 : 0, Y = v ? .1 : .1, o = { z, ry: .5 + .28 * Math.sin(t * .45), rx: .22 }, C = FO.CINQ, P = Ch.mol3(C, X, Y, { ...o, al: 0 }), T = [T5.quatre - .5, T5.quatre - .1, T5.doublets - .5, T5.doublets - .1], K = T.map(q => app(t, q)); const V = i => i < 3 ? 1 : K[Math.floor((i - 3) / 3)];
        St.carte(P.slice(0, 3), [-.8, .85, .85], i => z * (i ? .8 : 1.05), c * .8); C.H.forEach(([h, q], i) => St.attrait([P[h].x, P[h].y], [P[q].x, P[q].y], c * K[i], FO.ROSE, .12)); Ch.mol3(C, X, Y, { ...o, al: i => c * V(i), lettres: v ? undefined : undefined, ombre: false });
        C.H.forEach(([h, q], i) => { const m = [(P[h].x + P[q].x) / 2, (P[h].y + P[q].y) / 2], n = Math.hypot(P[h].x - P[q].x, P[h].y - P[q].y) || 1, u = [-(P[q].y - P[h].y) / n, (P[q].x - P[h].x) / n], e = i === 0 || i === 2 ? 1 : -1; D.ball_([m[0] + u[0] * .48 * e, m[1] + u[1] * .48 * e], .30, FO.ROSE, c * K[i]); D.big(String(i + 1), m[0] + u[0] * .48 * e, m[1] + u[1] * .48 * e, .38, c * K[i], { c: '#fff', note: false }); });
      }
    },

    6(t) {
      const v = D.v, s = SC[6].t0, al = fen(t, s), G = D.graphe(v ? { x: .55, y: .3, w: 8.6, h: 8.4, xmin: 1.15, xmax: 5.5, ymin: -180, ymax: 120, xs: [2, 3, 4, 5], ys: [-150, -100, -50, 0, 50, 100], xt: _('période', 'period'), size: .40, fy: q => String(q).replace('-', '−') } : { x: -2.3, y: .15, w: 13.4, h: 6.0, xmin: 1.35, xmax: 5.5, ymin: -180, ymax: 120, xs: [2, 3, 4, 5], ys: [-150, -100, -50, 0, 50, 100], xt: _('période', 'period'), size: .42, fy: q => String(q).replace('-', '−') }); G.axes(al);
      D.big(_('température d’ébullition (°C)', 'boiling point (°C)'), v ? -3.7 : -9.0, v ? 5.1 : 3.65, v ? .44 : .46, al, { al: 'left', w: 650, note: false });
      const H = FO.HYD[16], c = FO.COUL[16], fin_ = seg(t, T6.te - .2, T6.baisse), gris = app(t, T6.nh - .8), sz = v ? .44 : .52, nom = (f, x, y, a, col, dx, dy) => { const p = G.P(x, y); D.big(f, p[0] + dx, p[1] + dy, sz, a, { c: col, note: false }); };
      const pts = [[5, H[3][1]], [4, H[2][1]], [3, H[1][1]]], x = L(5, 3, fin_); { const Q = [[5, H[3][1]]]; for (let i = 1; i < 3; i++) { if (x <= pts[i][0]) Q.push(pts[i]); else { const p = pts[i - 1], q = pts[i]; if (x < p[0]) Q.push([x, L(p[1], q[1], (p[0] - x) / (p[0] - q[0]))]); break; } } if (Q.length > 1) D.ligne(Q.map(p => G.P(...p)), c, .10, al); }
      pts.forEach(([a, y], i) => { const k = al * app(t, T6.te - .3 + i * (T6.baisse - T6.te) / 2.2); G.point(a, y, c, k, .19); nom(H[5 - a - 0 + (0) === i ? a - 2 : a - 2][0], a, y, k, c, .1, .55); });
      /* the expected point, then the real one */
      const pr = seg(t, T6.prevu - 1.3, T6.prevu - .2), ce = seg(t, T6.cent - .3, T6.cent + .6), p3 = G.P(3, -60), p2 = G.P(2, -80); if (pr > 0) { D.ligne([p3, mix(p3, p2, pr)], c, .08, al * (1 - .4 * ce), { tirets: 1 }); const k = al * app(t, T6.prevu - .3); D.ball_(p2, .24, '#ffffff', k); D.ligne(Array.from({ length: 25 }, (_q, i) => [p2[0] + .22 * Math.cos(i * .262), p2[1] + .22 * Math.sin(i * .262)]), c, .07, k); D.big('−80 °C ?', p2[0] - (v ? 0 : .1), p2[1] - .62, sz, k * (1 - .35 * ce), { c, note: false }); }
      if (ce > 0) { const y = L(-80, 100, ce), q = G.P(2, y); D.ligne([[p2[0], p2[1] + .3], [q[0], q[1] - .25]], FO.ROSE, .12, al, { fleche: 1 }); G.point(2, y, c, al, .22); nom('H₂O : 100 °C'.replace(' :', LG === 'en' ? ':' : ' :'), 2, 100, al * seg(ce, .7, 1), c, v ? 1.75 : 2.0, .1); if (ce > .99) D.ligne([p3, G.P(2, 100)], c, .10, al * app(t, T6.cent + .7)); }
      for (const [g, m] of [[15, T6.nh], [17, T6.hf], [14, T6.ch]]) { const k = al * app(t, m - .4), q = FO.HYD[g], col = FO.COUL[g]; if (k < .01) continue; D.ligne(q.map(([, y], i) => G.P(i + 2, y)), col, .08, k); q.forEach(([, y], i) => G.point(i + 2, y, col, k, i ? .13 : .19)); nom(q[0][0], 2, q[0][1], k, col, v ? -.72 : -.95, .1); nom(q[3][0], 5, q[3][1], k, col, v ? .62 : .95, g === 17 ? 0 : g === 15 ? .16 : v ? -.1 : -.26); }
      if (!v) { const k = al * app(t, T6.retiennent - .6), z = 1.0, X = 7.8, W = [[0, 1.9, .3], [-1.0, -.6, -.5], [1.4, -1.1, 2.4]], R = W.map(([a, b, w]) => eau(X + a, b + .3, z, w + .08 * Math.sin(t * 2 + a), 0)); if (k > 0) { St.attrait([X - .1, 1.75], [X - .95, .3], k, FO.ROSE, .11); St.attrait([X - .35, -.55], [X + .85, -.85], k, FO.ROSE, .11); St.attrait([X + .5, 1.7], [X + 1.35, -.3], k, FO.ROSE, .11); W.forEach(([a, b, w]) => eau(X + a, b + .3, z, w + .08 * Math.sin(t * 2 + a), k)); D.big(_('liaisons|hydrogène', 'hydrogen|bonds'), X + .1, -2.5, .5, k, { c: FO.ROSE, note: false }); } }
    },

    7(t) {
      const v = D.v, s = SC[7].t0, al = fen(t, s), b1 = dbt(7, 1), T = [T7.propane, T7.ether, T7.ethanol], M = [['propane', _('propane', 'propane'), 'C₃H₈', 44, '−42 °C', T7.a], ['methoxymethane', _('méthoxyméthane', 'methoxymethane'), 'CH₃OCH₃', 46, '−25 °C', T7.b], ['ethanol', _('éthanol', 'ethanol'), 'C₂H₅OH', 46, '78 °C', T7.c]], F = [[['London', T7.london, P_.vert]], [['London', T7.ether + .2, P_.vert], [DD(), T7.polaire, P_.rose]], [['London', T7.ethanol + .1, P_.vert], [DD(), T7.ethanol + .4, P_.rose], [LH(), T7.oh, P_.or]]];
      M.forEach(([m, nom, f, g, bp, tb], i) => { const X = v ? -3.35 : (i - 1) * 7.1, Y = v ? 4.0 - i * 3.7 : 1.9, z = v ? .70 : 1.05, q = al, act = i === 0 ? bump(t, T[0] - .4, b1 + 99) : 1, P = Ch.mol3(m, X, Y, { z, ry: .5 * Math.sin(t * .5 + i), rx: .15, al: 0 }), src = MOL[m].a; const po = i ? app(t, i === 1 ? T7.polaire - .3 : T7.oh - .3) : 0; if (po > 0) St.carte(P, src.map((w, k) => w[0] === 'O' ? -.95 : i === 2 && w[0] === 'H' && MOL.ethanol.b.some(([a, b]) => (a === k || b === k) && (src[a][0] === 'O' || src[b][0] === 'O')) ? .95 : 0), z * .95, q * po * .8); Ch.mol3(m, X, Y, { z, ry: .5 * Math.sin(t * .5 + i), rx: .15, al: q });
        D.big(f, X, v ? Y - 1.42 : Y - 2.0, v ? .46 : .54, q, { note: false }); D.big(g + ' g/mol', v ? 1.75 : X, v ? Y + 1.15 : 4.0 - .1, v ? .42 : .46, q * app(t, T7.masse - .3) * (v ? 1 - app(t, b1 - .4) : 1), { c: '#6b7280', note: false });
        F[i].forEach(([n, d, c], k) => lab(n, v ? .95 : X, v ? Y + .95 - k * .82 : -.95 - k * .85, q * app(t, d - .3), c, v ? .38 : .46)); D.big(bp, v ? 4.3 : X, v ? Y : -3.65, v ? .62 : .78, q * app(t, tb - .3), { c: '#c2261e', note: false }); });
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, b1 = dbt('bilan', 1), a = fen(t, s, b1), b = fen(t, b1);
      if (a > 0) {
        const W = v ? 8.6 : 8.4, H = v ? 3.7 : 5.0, G = v ? [[0, 2.7], [0, -2.6]] : [[-5.0, .4], [5.0, .4]], k = seg(t, TB.fortes - .8, TB.separer + .6), N = [_('forces faibles', 'weak forces'), _('forces fortes', 'strong forces')];
        G.forEach(([X, Y], j) => { Ch.boite(X, Y, W, H, a); const m = j ? 'eau' : 'methane'; FO.etats(X, Y, W, H, v ? 14 : 18, j ? k * .22 : k, t, v ? 1.15 : 1.25, (i, x, y, w, g) => FO.mol(m, x, y, j ? .60 : .52, w, a)); lab(N[j], X, Y + H / 2 + .02, a, j ? P_.rose : P_.vert, .5); }); if (!v) { D.arrow(-1.2, -3.35, 1.2, -3.35, 0, INK, .1); } for (const [X, Y] of G) Ch.flamme(X, Y - H / 2 - (v ? .75 : 1.25), v ? .7 : 1.1, t, a * app(t, TB.fortes), true);
      }
      if (b > 0) {
        const g = app(t, TB.gecko - .6), q = b * app(t, TB.adn - .5), X = v ? 0 : L(0, -5.0, ez(g)), Y = v ? L(0, 2.9, ez(g)) : .1, w = v ? 4.6 : 4.4; D.helice(X - w, X + w, Y, { phase: t * .5, r: v ? 1.35 : 1.5, pas: v ? 4.6 : 4.4, al: q }); lab(_('liaisons hydrogène', 'hydrogen bonds'), X, Y - (v ? 2.05 : 2.6), q, P_.rose, .5);
        const e = b * g, x = v ? 0 : 6.0, y = v ? -2.2 : .7, h = v ? 4.9 : 5.6; D.plaque(x, y - .3, v ? 6.2 : 6.6, v ? 5.2 : 6.4, '#e9dcc6', e, .25); for (let i = 0; i < 4; i++) D.ligne([[x - (v ? 3.1 : 3.3), y - .3 + (i - 1.5) * 1.35], [x + (v ? 3.1 : 3.3), y - .3 + (i - 1.5) * 1.35]], '#d6c4a6', .05, e); FO.gecko(x, y + .35, h * .92, e, t); lab(_('forces de London', 'London forces'), x, v ? -5.2 : -3.35, e, P_.vert, .5);
      }
    }
  };
}
const PLANCHES = {};
