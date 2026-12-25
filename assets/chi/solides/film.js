/* Lab with four unknown solids. Purple = A (salt), green = B (sugar), brown = C (quartz), grey blue = D (zinc), everywhere in the lesson */
const SL = {
  K: ['#6f2fbf', '#1f7a4d', '#8a6100', '#4d5a75'], N: ['A', 'B', 'C', 'D'], FOND: ['#eceff8', '#f3f1ea', '#d8b878', '#8f99ad', '#3a3f4f', '#c9713a', '#fbf4dc'],
  /* one grain of solid k: 0 a small cube, 1 a round grain, 2 a grain of sand, 3 a chip of grey metal, 4 a black grain, 5 a chip of copper, 6 a piece of wax */
  grain(k, X, Y, r, i, al) {
    if (al < .02) return;
    if (k === 0) { const a = hasard(i + 3) * 1.5, P = [0, 1, 2, 3].map(q => [X + r * 1.15 * Math.cos(a + q * 1.5708), Y + r * 1.15 * Math.sin(a + q * 1.5708)]); D.ligne(P, '#a9b4cc', r * .32, al, { ferme: 1, plein: '#ffffff' }); }
    else if (k === 1) { D.ball_([X, Y], r * 1.05, '#b7bdc9', al); D.ball_([X - r * .1, Y + r * .1], r * .8, '#fffefa', al); }
    else if (k === 2) { D.ball_([X, Y], r * 1.05, ['#b98d4c', '#c9a060', '#a97e42'][i % 3], al); D.ball_([X - r * .15, Y + r * .18], r * .7, ['#e3c48a', '#efd9a8', '#d3ad6b'][i % 3], al); }
    else if (k === 4) { D.ball_([X, Y], r * 1.1, ['#2f3444', '#3d4353', '#4a5164'][i % 3], al); D.ball_([X - r * .25, Y + r * .3], r * .35, '#9aa2b6', al * .8); }
    else { const a = hasard(i + 3) * 3, P = [0, 1, 2, 3, 4].map(q => { const w = a + q * 1.2566, z = r * (1.0 + .55 * hasard(i * 5 + q)); return [X + z * Math.cos(w), Y + z * .8 * Math.sin(w)]; }); D.ligne(P, { 3: '#5d6779', 5: '#8a4a20', 6: '#cfc39c' }[k], r * .22, al, { ferme: 1, plein: { 3: ['#8b95a9', '#b9c1d0', '#737e93', '#dde2ec'], 5: ['#c9713a', '#e39a66', '#b5602d', '#f0b98f'], 6: ['#fbf4dc', '#fffbee', '#f4eac8', '#fffdf6'] }[k][i % 4] }); }
  },
  /* a heap of solid k, (x, y) = middle of its foot, w = width. o.e = 0 heap, 1 spread out */
  tas(k, x, y, w, al, o = {}) { if (al < .01) return; const n = o.n || 70, e = o.e || 0, G = []; for (let i = 0; i < n; i++) { const u = (hasard(i * 2 + 1 + k * 97) * 2 - 1), h = (1 - Math.abs(u) ** 1.25) * w * .30 * hasard(i * 5 + 2 + k * 31); G.push([x + u * w / 2 * (1 + .25 * e), y + h * (1 - .8 * e) + w * .03, w * (.030 + .016 * hasard(i + 7)), i]); } G.sort((a, b) => b[1] - a[1]); for (const [X, Y, r, i] of G) this.grain(k, X, Y, r * (k === 3 || k > 4 ? 1.25 : 1), i, al); },
  /* the letter of a solid on a white label */
  nom(k, x, y, z, al) { if (al < .01) return; D.plaque(x, y, z * 1.25, z * 1.25, '#ffffff', al, z * .16); D.cadreFin(x, y, z * 1.25, z * 1.25, al); D.big(this.N[k], x, y, z, al, { c: this.K[k], w: 750, note: false }); },
  flacon(k, x, y, h, al, lettre = 1) { if (al < .01) return; Ch.verre('flacon', x, y, h, { al, niveau: .50, couleur: this.FOND[k], opaque: .96, bouchon: 1, dans: (P, w) => { for (let i = 0; i < 70; i++) { const [X, Y] = P((hasard(i * 3 + k) * 2 - 1) * .98, hasard(i * 7 + 1)); this.grain(k, X, Y, h * .016, i, al * .8); } } }); this.nom(k, x, y + h * .29, h * .20, al * lettre); },
  /* one molecule of sugar, very simple: a ring of six and a ring of five joined by an oxygen */
  sucre(x, y, a, z, al) { if (al < .01) return; const c = Math.cos(a), s = Math.sin(a), p = (u, v) => [x + (u * c - v * s) * z, y + (u * s + v * c) * z], A = (cx, n, r, d) => Array.from({ length: n }, (_, i) => p(cx + r * Math.cos(d + i * 6.2832 / n), r * Math.sin(d + i * 6.2832 / n))); D.ligne([p(-.25, 0), p(.25, 0)], '#4a5063', .10 * z, al); D.ligne(A(-.62, 6, .46, .5236), '#1f7a4d', .09 * z, al, { ferme: 1, plein: '#bfe6cd' }); D.ligne(A(.62, 5, .43, 3.1416), '#1f7a4d', .09 * z, al, { ferme: 1, plein: '#bfe6cd' }); D.ball('#dd3227', ...p(0, 0), .15 * z, al, ''); for (const [u, v] of [[-1.08, .3], [-.62, .56], [-.62, -.56], [1.02, .32], [.86, -.46]]) D.ball('#dd3227', ...p(u, v), .11 * z, al, ''); },
  /* the four structures in a box w by h: ions, molecules, network, sea of electrons */
  dedans(k, x, y, w, h, t, al) {
    if (al < .01) return; const nx = Math.max(3, Math.round(w / 1.05)), ny = Math.max(2, Math.round(h / 1.05)), d = Math.min(w / nx, h / ny);
    if (k === 0) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const p = (i + j) % 2 === 0; D.ball(p ? '#9a63e0' : '#35a35c', x + (i - (nx - 1) / 2) * d + .02 * Math.sin(t * 9 + i * 2 + j * 5), y + (j - (ny - 1) / 2) * d + .02 * Math.cos(t * 8 + i * 3 + j), d * (p ? .36 : .50), al, p ? '+' : '−', { tc: '#fff', ts: 1.2 }); }
    if (k === 1) { const mx = Math.max(2, Math.round(w / 2.1)), my = Math.max(2, Math.round(h / 1.25)), dx = w / mx, dy = h / my; for (let j = 0; j < my; j++) for (let i = 0; i < mx; i++) this.sucre(x + (i - (mx - 1) / 2) * dx + .02 * Math.sin(t * 7 + i), y + (j - (my - 1) / 2) * dy + .02 * Math.cos(t * 6 + j), (i + j) % 2 ? .25 : -.25, Math.min(dx / 2.6, dy / 1.35), al); }
    if (k === 2) { for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const X = x + (i - (nx - 1) / 2) * d, Y = y + (j - (ny - 1) / 2) * d; if (i < nx - 1) { D.ligne([[X, Y], [X + d, Y]], '#8b95a9', .11 * d, al); D.ball('#dd3227', X + d / 2, Y, .17 * d, al, ''); } if (j < ny - 1) { D.ligne([[X, Y], [X, Y + d]], '#8b95a9', .11 * d, al); D.ball('#dd3227', X, Y + d / 2, .17 * d, al, ''); } } for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) D.ball('#e0a42a', x + (i - (nx - 1) / 2) * d, y + (j - (ny - 1) / 2) * d, .25 * d, al, ''); }
    if (k === 3) St.mer(x, y, nx, ny, d, t, { al, c: '#8f9bb3', re: .12, txt: '2+' });
  },
  /* the five tests as small pictures: hot plate, water, current in the solid, current in the solution, hammer */
  icone(n, x, y, z, al, t) {
    if (al < .01) return;
    if (n === 0) { Ch.rechaud(x, y - .05 * z, 1.7 * z, 1, al); for (const q of [-1, 0, 1]) D.ligne(Array.from({ length: 9 }, (_q, i) => [x + (q * .42 + .07 * Math.sin(i * .9 + t * 3)) * z, y + (.10 + i * .075) * z]), '#e0562f', .075 * z, al * .85); } if (n === 1) Ch.verre('becher', x, y - .62 * z, 1.35 * z, { al, niveau: .62 }); if (n === 2) St.ampoule(x, y + .05 * z, .46 * z, 1, al);
    if (n === 3) { Ch.verre('becher', x, y - .72 * z, .95 * z, { al, niveau: .62 }); St.ampoule(x, y + .55 * z, .30 * z, 1, al); } if (n === 4) St.marteau(x - .75 * z, y - .42 * z, .82, al, .58 * z);
  },
  /* the table of results. r = what row is lit (-1 none), vu(row) and res(row) = 0 to 1 */
  table(x, y, al, t, o = {}) {
    if (al < .01) return; const v = D.v, _ = (f, e) => LG === 'en' ? e : f, cw = v ? [1.15, 1.32, 1.32, 1.32, 1.32, 1.32, 3.15] : [1.5, 2.45, 2.25, 2.25, 2.35, 2.15, 6.6], hh = v ? 1.75 : 1.55, rh = v ? 1.75 : 1.30, W = cw.reduce((a, b) => a + b), H = hh + 4 * rh, x0 = x - W / 2, y1 = y + H / 2, X = i => x0 + cw.slice(0, i).reduce((a, b) => a + b, 0), cx = i => X(i) + cw[i] / 2, cy = r => y1 - hh - (r + .5) * rh;
    const rd = Math.min(W, H) * .12; D.plaque(x, y, W, H, '#ffffff', al * .92, rd); D.g.save(); D.g.beginPath(); D.rr(D.X(x0), D.Y(y1), W * D.u, H * D.u, rd * D.u); D.g.clip(); D.plaque(x, y1 - hh / 2, W, hh, '#e6ebf6', al, 0); if (o.r >= 0 && o.k > 0) D.plaque(x, L(cy(o.r0 ?? o.r), cy(o.r), o.q ?? 1), W, rh, '#fff0c4', al * o.k, 0); D.g.restore();
    for (let r = 0; r < 4; r++) D.ligne([[x0, y1 - hh - r * rh], [x0 + W, y1 - hh - r * rh]], '#c5cde0', .03, al); for (let c = 1; c < 7; c++) D.ligne([[X(c), y1], [X(c), y1 - H]], '#d8deec', .03, al); D.cadreFin(x, y, W, H, al);
    const T = [_('fond à|250 °C?', 'melts at|250 °C?'), _('se|dissout?', 'dis-|solves?'), _('conduit,|solide?', 'conducts,|solid?'), _('conduit,|dissous?', 'conducts,|dissolved?'), _('s’aplatit?', 'flattens?')]; for (let c = 0; c < 5; c++) if (v) this.icone(c, cx(c + 1), y1 - hh / 2, .62, al, t); else D.big(T[c], cx(c + 1), y1 - hh / 2, .37, al, { w: 600, note: false });
    if (!v) D.big(_('conclusion', 'conclusion'), cx(6), y1 - hh / 2, .42, al, { w: 600, note: false });
    const R = [[0, 1, 0, 1, 0], [1, 1, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 1, 0, 1]], F = [['ionique', 'ionic', 'sel, NaCl', 'salt, NaCl', P_.violet], ['moléculaire', 'molecular', 'sucre', 'sugar', P_.vert], ['réseau covalent', 'covalent network', 'quartz, SiO₂', 'quartz, SiO₂', P_.or], ['métallique', 'metallic', 'zinc, Zn', 'zinc, Zn', P_.gris]];
    for (let r = 0; r < 4; r++) { D.big(this.N[r], cx(0), cy(r), v ? .62 : .68, al, { c: this.K[r], w: 750, note: false }); for (let c = 0; c < 5; c++) { const k = al * (o.vu ? o.vu(r, c) : 1); D.big(R[r][c] ? _('oui', 'yes') : _('non', 'no'), cx(c + 1), cy(r), v ? .44 : .50, k, { c: R[r][c] ? '#0b7a55' : '#8a93a8', w: R[r][c] ? 750 : 500, note: false }); }
      const k = al * (o.res ? o.res(r) : 0), f = F[r]; if (v) { D.big(_(f[0], f[1]).replace(' ', '|'), cx(6), cy(r) + (r === 2 ? .30 : .27), .40, k, { c: this.K[r], w: 700, note: false }); D.big(_(f[2], f[3]).split(',')[0], cx(6), cy(r) - (r === 2 ? .55 : .35), .38, k, { w: 550, note: false }); } else { D.big(_(f[0], f[1]), cx(6), cy(r) + .27, .46, k, { c: this.K[r], w: 700, note: false }); D.big(_(f[2], f[3]), cx(6), cy(r) - .30, .42, k, { w: 550, note: false }); } }
  },
  /* where the four solids stand */
  G(y = 0, dx = 5.2, dy = 5.2) { return D.v ? [[-2.75, y + dy / 2], [2.75, y + dy / 2], [-2.75, y - dy / 2], [2.75, y - dy / 2]] : [-1.5, -.5, .5, 1.5].map(q => [q * dx, y]); }
};

function creerFilm({ at, SC, _, LG }) {
  const A = (n, L_) => Object.fromEntries(L_.map(([i, m]) => [m, at(n, i, m)])), dbt = (n, i = 0) => SC[n].beats[i].t0;
  const T0 = A(0, [[0, 'flacons'], [1, 'blanches'], [1, 'sable'], [1, 'gris'], [2, 'causent']]), T1 = A(1, [[0, 'lunettes'], [0, 'fiche'], [1, 'goute'], [2, 'quantite'], [2, 'tableau']]), T2 = A(2, [[0, 'plaque'], [1, 'fond'], [1, 'changent'], [2, 'faibles']]), T3 = A(3, [[0, 'eau'], [0, 'remue'], [1, 'disparaissent'], [1, 'fond'], [2, 'polaires'], [2, 'liaisons']]),
    T4 = A(4, [[0, 'ampoule'], [0, 'libres'], [1, 'allume'], [1, 'rien'], [2, 'ions'], [2, 'neutres']]), T5 = A(5, [[0, 'aplatit'], [1, 'eclate'], [2, 'rayent'], [2, 'durs']]), T6 = A(6, [[0, 'ligne'], [1, 'a'], [1, 'sel'], [2, 'b'], [2, 'sucre'], [3, 'c'], [3, 'quartz'], [4, 'd'], [4, 'zinc']]), T7 = A(7, [[0, 'graphite'], [0, 'effrite'], [1, 'craie'], [1, 'dissout'], [2, 'tests']]), TB = A('bilan', [[0, 'tests'], [0, 'solides'], [1, 'vois'], [1, 'pas']]);
  /* water molecules around a point */
  const eaux = (x, y, R, n, t, al, z, dedansO) => { for (let i = 0; i < n; i++) { const a = i * 6.2832 / n + .3 + .12 * Math.sin(t * .8 + i), r = R + .06 * Math.sin(t * 2.2 + i * 1.7); Ch.mol3('eau', x + r * Math.cos(a), y + r * Math.sin(a), { z, rz: a + (dedansO ? 1 : -1) * Math.PI / 2, al, lettres: false, ombre: false }); } };

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, b2 = dbt(0, 2), a = fen(t, s, b2), b = fen(t, b2);
      if (a > 0) {
        const G = SL.G(v ? .1 : 0), h = v ? 4.1 : 5.4; G.forEach(([x, y], k) => { const e = a * app(t, s + .3 + k * .35), Y = y - (v ? 2.15 : 2.9); SL.flacon(k, x, Y, h, e); const m = [T0.blanches, T0.blanches, T0.sable, T0.gris][k], q = a * bump(t, m - .35, m + 1.3); D.cadreDe(x, Y + h * .52, h * .66, h * 1.22, q); });
      }
      if (b > 0) {
        const k = app(t, T0.causent - .6), G = v ? [0, 2.6] : [-6.2, 0], R = v ? 2.2 : 3.0, [x, y] = G, g = D.g; g.save(); g.beginPath(); g.arc(D.X(x), D.Y(y), R * D.u, 0, 7); g.clip(); D.plaque(x, y, 2 * R, 2 * R, '#ffffff', b * .9, 0); for (let q = 0; q < 4; q++) SL.dedans(q, x, y, 2 * R + .4, 2 * R + .4, t, b * .30 * bump(mod((t - b2) / 1.1 - q, 4), 0, 1.25)); g.restore(); D.ligne(Array.from({ length: 49 }, (_q, i) => [x + R * Math.cos(i * .1309), y + R * Math.sin(i * .1309)]), '#7c869c', .16, b); D.ligne([[x + R * .72, y - R * .72], [x + R * 1.18, y - R * 1.18]], '#a06a3c', .42, b); D.big('?', x, y, v ? 2.2 : 2.9, b, { c: '#4d5a75', w: 750, note: false });
        const P = v ? [[-4.2, -3.2], [-1.4, -3.2], [1.4, -3.2], [4.2, -3.2]] : [[1.6, 1.9], [6.6, 1.9], [1.6, -2.1], [6.6, -2.1]]; [0, 1, 2, 4].forEach((n, i) => SL.icone(n, ...P[i], v ? 1.15 : 1.75, b * app(t, T0.causent - .9 + i * .3), t));
      }
    },

    1(t) {
      const v = D.v, s = SC[1].t0, b1 = dbt(1, 1), b2 = dbt(1, 2), a = fen(t, s, b1), b = fen(t, b1, b2), c = fen(t, b2);
      if (a > 0) {
        { const [x, y, z] = v ? [0, 3.0, 1.0] : [-5.4, .2, 1.25], q = a * app(t, T1.lunettes - .4); D.ligne([[x - 2.2 * z, y + .1 * z], [x - 3.6 * z, y + .55 * z]], '#3b4360', .30 * z, q); D.ligne([[x + 2.2 * z, y + .1 * z], [x + 3.6 * z, y + .55 * z]], '#3b4360', .30 * z, q); D.plaque(x, y, 4.7 * z, 2.1 * z, '#3f8fe0', q, .8 * z); D.plaque(x, y, 4.2 * z, 1.65 * z, '#dff0fc', q, .62 * z); D.plaque(x, y - .72 * z, .9 * z, .75 * z, '#3f8fe0', q, .3 * z); D.plaque(x, y - .95 * z, .5 * z, .55 * z, '#eaf1fc', q, .2 * z); D.ligne([[x - 1.6 * z, y - .1 * z], [x - .9 * z, y + .55 * z]], '#ffffff', .16 * z, q); D.ligne([[x - 1.1 * z, y - .3 * z], [x - .3 * z, y + .5 * z]], '#ffffff', .10 * z, q); D.big(_('lunettes', 'goggles'), x, y - 1.95 * z, .54, q, { note: false }); }
        { const [x, y, W, H] = v ? [0, -2.4, 7.0, 5.2] : [5.2, 0, 7.0, 7.0], q = a * app(t, T1.fiche - .4); const rd = Math.min(W, H) * .12; D.plaque(x + .12, y - .12, W, H, '#c5cde0', q * .7, rd); D.plaque(x, y, W, H, '#ffffff', q, rd); D.cadreFin(x, y, W, H, q); D.big(_('Fiche de données|de sécurité', 'Safety|data sheet'), x, y + H / 2 - .95, .50, q, { note: false }); for (const [i, e] of [[-1, '!'], [1, '']]) { const X = x + i * 1.35, Y = y + (v ? .05 : .55), r = .95; D.ligne([[X, Y + r], [X + r, Y], [X, Y - r], [X - r, Y]], '#d22c22', .13, q, { ferme: 1, plein: '#ffffff' }); if (e) D.big(e, X, Y, 1.0, q, { w: 750, note: false }); else Ch.flamme(X, Y - .38, .85, t * .4, q); } for (let i = 0; i < (v ? 3 : 5); i++) D.plaque(x - (i % 3 === 2 ? .8 : 0), y - (v ? 1.35 : 1.0) - i * .42, W - 1.2 - (i % 3 === 2 ? 1.6 : 0), .14, '#c9d0de', q, .05); }
      }
      if (b > 0) {
        const k = seg(t, b1 + .2, T1.goute + .1), x = v ? 0 : 0, y = v ? .2 : 0, X = L(v ? 3.6 : 5.6, v ? 1.2 : 1.6, k), z = v ? 1.0 : 1.2, g = D.g, q = b * app(t, T1.goute - .1);
        for (const [rx, ry, c, dx] of [[1.5, 1.05, '#d8796d', 0], [1.15, .72, '#6d2430', 0]]) { g.globalAlpha = b; g.fillStyle = c; g.beginPath(); g.ellipse(D.X(x - (v ? 1.9 : 2.7) + dx), D.Y(y), rx * z * .85 * D.u, ry * z * D.u, 0, 0, 7); g.fill(); } g.fillStyle = '#e58d8d'; g.beginPath(); g.ellipse(D.X(x - (v ? 1.9 : 2.7)), D.Y(y - .42 * z), .75 * z * D.u, .30 * z * D.u, 0, 0, 7); g.fill(); g.globalAlpha = 1; D.plaque(x - (v ? 1.9 : 2.7), y + .52 * z, 1.3 * z, .26 * z, '#ffffff', b, .08);
        D.ligne([[X + .9 * z, y], [X + 4.2 * z, y + .9 * z]], '#9aa5bb', .22 * z, b); g.globalAlpha = b; g.fillStyle = '#b3bccd'; g.beginPath(); g.ellipse(D.X(X), D.Y(y), 1.1 * z * D.u, .42 * z * D.u, 0, 0, 7); g.fill(); g.globalAlpha = 1; SL.tas(1, X, y + .02, 1.7 * z, b, { n: 46 });
        const R = v ? 4.3 : 3.85, xx = v ? 0 : -.5; D.ligne(Array.from({ length: 61 }, (_q, i) => [xx + R * Math.cos(i * .10472), y + R * Math.sin(i * .10472)]), '#d22c22', .36, q); D.ligne([[xx - R * .707, y + R * .707], [xx + R * .707, y - R * .707]], '#d22c22', .36, q);
      }
      if (c > 0) {
        const f = c * (1 - app(t, T1.tableau - .5)), G = SL.G(v ? .2 : .2), z = v ? 3.6 : 4.2; G.forEach(([x, y], k) => { const e = f * app(t, b2 + .2 + k * .2); Ch.balance(x, y - .6, z, _('2,0 g', '2.0 g'), e); SL.tas(k, x, y - .56, z * .62, e); SL.nom(k, x, y + (v ? 1.35 : 2.0), v ? .62 : .8, e); });
        SL.table(0, 0, c * app(t, T1.tableau - .1), t, { vu: () => 0 });
      }
    },

    2(t) {
      const v = D.v, s = SC[2].t0, b2 = dbt(2, 2), a = fen(t, s, b2), b = fen(t, b2);
      if (a > 0) {
        const W = v ? 10.8 : 19.4, y = v ? -.4 : -.9, X = v ? [-3.95, -1.32, 1.32, 3.95] : [-7.0, -2.35, 2.35, 7.0], w = v ? 2.0 : 3.2, ch = seg(t, T2.plaque - 1.4, T2.plaque + .2), f = seg(t, T2.fond - .5, T2.fond + .8), br = seg(t, T2.fond + .9, T2.fond + 2.4);
        D.pic('ombre', 0, y - 2.9, W * 1.15, a * .4, 0, .2); D.plaque(0, y - 1.35, W, 2.4, '#dfe4ee', a, .25); D.plaque(0, y - .12, W * .985, .34, melange('#5b6376', '#ff5a30', ch * .85), a, .1); D.pic('halo', 0, y + .1, W * 1.1, a * ch * .35, 0, .22); D.plaque(0, y - 1.45, v ? 3.6 : 4.2, 1.15, '#1d2b2a', a, .12); D.big(`${Math.round(L(20, 250, ch))} °C`, 0, y - 1.45, .74, a, { c: '#8df0b4', w: 650, note: false });
        const Y = y + .10; X.forEach((x, k) => { D.plaque(x, Y + .04, w * 1.25, .12, '#c3cad8', a, .05); const m = k === 1 ? f : 0; if (m > 0) { const g = D.g, c = melange('#f3e6bd', '#8a4a18', br); g.save(); g.globalAlpha = a * m * L(.75, .95, br); g.fillStyle = c; g.beginPath(); g.ellipse(D.X(x), D.Y(Y + .14), w * .56 * D.u, L(.10, .15, m) * w / 2 * D.u, 0, 0, 7); g.fill(); g.restore(); for (let i = 0; i < 6; i++) { const q = mod(t * .35 + i / 6, 1); D.ball_([x + .5 * Math.sin(i * 2 + q * 3), Y + .4 + 2.3 * q], .10 + .22 * q, '#b9b2aa', a * br * .30 * (1 - q)); } } SL.tas(k, x, Y + .08 - .1 * m, w, a * (1 - m), { e: m }); SL.nom(k, x, Y + (v ? 2.0 : 2.5), v ? .62 : .82, a); });
        const q = a * app(t, T2.changent - .4); X.forEach((x, k) => { if (k !== 1) D.big(_('inchangé', v ? 'no|change' : 'no change'), x, Y + (v ? 3.1 : 3.75), .48, q, { c: '#4d5a75', w: 650, note: false }); }); D.cadreDe(X[1], Y + (v ? .95 : 1.35), w * 1.5, v ? 3.2 : 4.1, a * bump(t, T2.fond - .1, T2.changent - .1));
      }
      if (b > 0) {
        const nx = v ? 3 : 5, ny = v ? 4 : 3, dx = v ? 3.3 : 3.5, dy = v ? 2.0 : 2.05, k = seg(t, T2.faibles + .1, T2.faibles + 1.6), y0 = v ? .7 : .45; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const n = j * nx + i, p = [(i - (nx - 1) / 2) * dx, y0 + (j - (ny - 1) / 2) * dy], q = [p[0] + .75 * Math.sin(t * .9 + n * 2.3) * k, p[1] + .45 * Math.cos(t * 1.1 + n * 1.7) * k], e = b * (1 - cl(k * 2.4)); if (i < nx - 1) St.attrait([p[0] + 1.25, p[1]], [p[0] + dx - 1.25, p[1]], e, '#c9187a', .08); if (j < ny - 1) St.attrait([p[0], p[1] + .68], [p[0], p[1] + dy - .68], e, '#c9187a', .08); SL.sucre(q[0] + .03 * Math.sin(t * 7 + n), q[1], ((i + j) % 2 ? .2 : -.2) + k * (t - T2.faibles) * (.4 + .5 * hasard(n)), v ? 1.05 : 1.12, b); }
        lab(_('forces faibles', 'weak forces'), 0, v ? -4.8 : -3.55, b * app(t, T2.faibles - .3), P_.rose, .56);
      }
    },

    3(t) {
      const v = D.v, s = SC[3].t0, b2 = dbt(3, 2), a = fen(t, s, b2), b = fen(t, b2);
      if (a > 0) {
        const G = SL.G(v ? .1 : 0), h = v ? 3.5 : 4.7, nv = .66 * seg(t, s + .2, T3.eau + .5), ch = seg(t, T3.eau + .5, T3.remue - .1), st = bump(t, T3.remue - .5, T3.disparaissent + .5), di = seg(t, T3.remue, T3.disparaissent + .1), po = seg(t, T3.disparaissent - .5, T3.fond - .1);
        G.forEach(([x, y], k) => { const Y = y - (v ? 2.1 : 2.6), sol = k < 2, r = h * .37; Ch.verre('becher', x, Y, h, { al: a, niveau: nv, couleur: '#9fd3f5', opaque: .45, dans: (P, w) => { if (ch < .01) return; for (let i = 0; i < 44; i++) { const w0 = t * 3.2 + i * 1.9, m = [Math.sin(w0) * .82, .18 + .62 * hasard(i * 3 + 1) + .08 * Math.cos(w0 * 1.3)], f = [(hasard(i * 2 + 5) * 2 - 1) * .86, .03 + .15 * hasard(i * 7) * (1 - Math.abs(hasard(i * 2 + 5) * 2 - 1))], c0 = [(hasard(i * 2 + 5) - .5) * .7, L(1.05, .05 + .12 * hasard(i * 7), cl(ch * 1.6 - hasard(i) * .6))], z = st > .02 ? mix(mix(c0, m, seg(t, T3.remue - .5, T3.remue + .2)), f, sol ? 0 : po) : t < T3.remue ? c0 : f, al = a * cl(ch * 2) * (sol ? cl((1 - di) * 1.6 - hasard(i + 60) * .6) : 1); const [X, Yy] = P(z[0], z[1]); SL.grain(k, X, Yy, h * .030, i, al); } } });
          if (st > .01) { const q = Math.sin(t * 3.2) * r * .45; D.ligne([[x + q * .6, Y + h * .12], [x + q * .3 + .35, Y + h * 1.18]], '#8fa3bd', .13, a * st * .9); } SL.nom(k, x, Y + h * (v ? 1.24 : 1.32), v ? .58 : .78, a); D.cadreDe(x, Y + h * .5, h * .98, h * 1.14, a * (k < 2 ? bump(t, T3.disparaissent - .1, T3.fond - .9) : bump(t, T3.fond - .4, b2 - .3))); });
      }
      if (b > 0) {
        const G = v ? [[-2.75, 2.45], [2.75, 2.45], [-2.75, -2.95], [2.75, -2.95]] : [[-7.75, -.2], [-2.6, -.2], [2.6, -.2], [7.75, -.2]], W = 4.95, H = v ? 4.2 : 5.4, M = [b2 + .1, T3.polaires - .5, T3.liaisons - .7, T3.liaisons - .4]; G.forEach(([x, y], k) => { const q = b * app(t, M[k]); if (q < .01) return; D.plaque(x, y, W, H, '#dff0fc', q, Math.min(W, H) * .12); D.cadreFin(x, y, W, H, q); SL.nom(k, x, y + H / 2 + (v ? .35 : .75), v ? .5 : .7, q); D.g.save(); D.g.beginPath(); D.g.rect(D.X(x - W / 2), D.Y(y + H / 2), W * D.u, H * D.u); D.g.clip();
          if (k === 0) { const z = v ? .40 : .46, d = v ? .55 : 1.15; const e = v ? 1.15 : .95; D.ball('#9a63e0', x - e, y + d, .42, q, '+', { tc: '#fff', ts: 1.2 }); eaux(x - e, y + d, .98, 5, t, q, z, true); D.ball('#35a35c', x + e, y - d, .55, q, '−', { tc: '#fff', ts: 1.2 }); eaux(x + e, y - d, 1.12, 6, t + 3, q, z, false); }
          if (k === 1) { SL.sucre(x, y, .2 + .08 * Math.sin(t), v ? 1.05 : 1.15, q); eaux(x, y, v ? 1.72 : 1.95, 9, t, q, .46, false); }
          if (k > 1) { SL.dedans(k, x, y - H * .17, W - .5, H * .55, t, q); for (let i = 0; i < 4; i++) { const u = mod(t * .45 + i * .27, 1), h = Math.abs(Math.sin(u * Math.PI)); Ch.mol3('eau', x + (i - 1.5) * 1.15 + .15 * Math.sin(t + i), y + H * .5 - .45 - (H * .22) * h, { z: .46, rz: t * .6 + i * 2, al: q, lettres: false, ombre: false }); } } D.g.restore(); });
      }
    },

    4(t) {
      const v = D.v, s = SC[4].t0, b1 = dbt(4, 1), b2 = dbt(4, 2), a = fen(t, s, b1), b = fen(t, b1, b2), c = fen(t, b2);
      if (a > 0) {
        const G = SL.G(v ? .1 : 0), k0 = seg(t, T4.ampoule - .5, T4.ampoule - .1); G.forEach(([x, y], k) => { const Y = y - (v ? 1.75 : 2.3), w = v ? 3.4 : 3.8; D.plaque(x, Y - .02, w * 1.08, .16, '#c3cad8', a, .05); SL.tas(k, x, Y + .06, w, a, { n: 90 }); St.testeur(x, Y + .22, v ? 2.3 : 3.7, v ? .85 : .95, k === 3 ? k0 : 0, a, t); SL.nom(k, x, Y - (v ? .55 : .85), v ? .5 : .7, a); }); const [x, y] = G[3]; D.cadreDe(x, y + (v ? -.15 : .1), v ? 4.9 : 4.7, v ? 5.1 : 8.0, a * app(t, T4.libres - .5));
      }
      if (b > 0) {
        const X = v ? 2.75 : 4.8, Y = v ? -2.9 : -3.3, h = v ? 3.7 : 4.0, on = seg(t, T4.allume - .3, T4.allume); for (const [k, x] of [[0, -X], [1, X]]) { St.testeur(x, Y + h * .22, h * 1.12, h * .19, k ? 0 : on, b, t); Ch.verre('becher', x, Y, h, { al: b, niveau: .62, couleur: '#9fd3f5', opaque: .45 }); SL.nom(k, x, Y + h * .30, v ? .6 : .72, b); }
        if (!v) { lab(_('elle conduit', 'it conducts'), -X + 4.0, 1.4, b * app(t, T4.allume + .1), P_.or, .56); lab(_('rien', 'nothing'), X + 3.7, 1.4, b * app(t, T4.rien - .1), P_.gris, .56); } else { lab(_('elle conduit', 'it conducts'), -X, -3.95, b * app(t, T4.allume + .1), P_.or, .5); lab(_('rien', 'nothing'), X, -3.95, b * app(t, T4.rien - .1), P_.gris, .5); }
      }
      if (c > 0) {
        const G = v ? [[0, 2.75], [0, -2.85]] : [[-5.2, .35], [5.2, .35]], W = v ? 10.4 : 9.6, H = v ? 3.9 : 5.9; G.forEach(([x, y], k) => { const q = c * app(t, k ? T4.ions + .5 : b2 + .1); if (q < .01) return; D.plaque(x, y, W, H, 'rgba(159,211,245,.45)', q, H * .12); D.cadreFin(x, y, W, H, q); for (const s of [-1, 1]) { D.plaque(x + s * (W / 2 - .45), y + .25, .34, H - .5, '#8f98ab', q, .08); D.big(s < 0 ? '−' : '+', x + s * (W / 2 - .45), y + H / 2 - .55, .6, q, { c: '#fff', w: 750, note: false }); }
          D.g.save(); D.g.beginPath(); D.g.rect(D.X(x - W / 2 + .7), D.Y(y + H / 2), (W - 1.4) * D.u, H * D.u); D.g.clip(); const n = v ? 12 : 14, w = W - 2.0; for (let i = 0; i < n; i++) { const Y = y + ((Math.floor(i / 2) + .5) / (n / 2) - .5) * (H - .7) + .10 * Math.sin(t * 1.3 + i); if (k === 0) { const p = i % 2 === 0, u = mod(i * .382 + .06 * hasard(i) + (p ? -1 : 1) * t * .11, 1); D.ball(p ? '#9a63e0' : '#35a35c', x + (u - .5) * (w + 1.2), Y, p ? .34 : .44, q, p ? '+' : '−', { tc: '#fff', ts: 1.2 }); } else if (i < (v ? 6 : 9)) { const cx = 3, r = Math.floor(i / cx), e = Ch.errer(i, t, .5); SL.sucre(x + (i % cx - (cx - 1) / 2) * (w / cx) + e[0], y + (r - ((v ? 2 : 3) - 1) / 2) * (H - .6) / (v ? 2 : 3) + e[1] * .5, i * 1.1 + .4 * Math.sin(t * .6 + i), v ? .95 : .88, q); } } D.g.restore();
          lab(k ? _('B : des molécules neutres', 'B: neutral molecules') : _('A : des ions qui se déplacent', 'A: ions that move'), x, y - H / 2 - (v ? .5 : .7), c * app(t, k ? T4.neutres - .4 : T4.ions - .3), k ? P_.vert : P_.violet, v ? .48 : .52); });
      }
    },

    5(t) {
      const v = D.v, s = SC[5].t0, b1 = dbt(5, 1), b2 = dbt(5, 2), a = fen(t, s, b1), b = fen(t, b1, b2), c = fen(t, b2), z = v ? 1.15 : 1.5, sol = (al, w = 7.4) => D.plaque(0, -2.35 * z, w * z, .34 * z, '#aeb8cc', al, .1);
      if (a > 0) {
        const y = -2.18 * z, m = seg(t, T5.aplatit - .5, T5.aplatit - .1), e = seg(t, T5.aplatit - .12, T5.aplatit + .15), w = L(2.2, 4.4, e), h = L(1.5, .55, e); sol(a); for (let i = 0; i < 9; i++) D.ligne([[(-2.9 + i * .72) * z, y + .06 * z], [(-2.9 + i * .72 + .36) * z, y + (.06 + .10 * (i % 2)) * z], [(-2.9 + i * .72 + .72) * z, y + .06 * z]], '#d9c7a8', .16 * z, a); St.brique(0, y + (.12 + h / 2) * z, w * z, h * z, 1.3 * z, '#9aa5bb', a); St.marteau(.15 * z, y + (h + .55) * z, m, a, 1.35 * z); SL.nom(3, v ? -4.2 : -7.2, v ? 3.4 : 1.6, .95, a); lab(_('malléable', 'malleable'), v ? 0 : -7.0, v ? -4.4 : -.4, a * app(t, T5.aplatit + .5), P_.gris, .56);
      }
      if (b > 0) {
        const y = -2.18 * z, m = seg(t, T5.eclate - .5, T5.eclate - .12), q = ez(seg(t, T5.eclate - .12, T5.eclate + .6)), col = '#dfe6f6'; sol(b); if (q <= 0) St.brique(0, y + 1.3 * z, 2.6 * z, 2.6 * z, 1.5 * z, col, b); else for (let i = 0; i < 9; i++) { const u = (i % 3 - 1), w = Math.floor(i / 3), r = .42 + .25 * hasard(i + 4), X = (u * L(.8, 1.45 + .4 * w, q) + (w - 1) * .5) * z, Y = L(y + (1.3 + (w - 1) * .8) * z, y + r * .55 * z + (w === 2 && u === 0 ? .55 : 0), q) + 1.4 * q * (1 - q) * hasard(i); St.brique(X, Y, r * 1.7 * z, r * 1.25 * z, r * .8 * z, col, b); } St.marteau(.15 * z, y + (2.6 + .45 - 1.5 * q) * z, m, b, 1.35 * z); SL.nom(0, v ? -4.2 : -7.2, v ? 3.4 : 1.6, .95, b); lab(_('cassant', 'brittle'), v ? 0 : -7.0, v ? -4.4 : -.4, b * app(t, T5.eclate + .5), P_.violet, .56);
      }
      if (c > 0) {
        const y = v ? -1.6 : -1.8, W = v ? 9.6 : 13, k = seg(t, T5.rayent - .7, T5.rayent + 1.2), x0 = v ? -3.4 : -4.4, X = L(x0, v ? 2.9 : 3.8, ez(k)), r = v ? 1.25 : 1.5; D.plaque(0, y - .55, W, 1.1, '#b9dcef', c * .9, .1); D.plaque(0, y - .15, W, .3, '#e6f5fc', c, .08); D.ligne([[x0, y - .02], [X, y - .02]], '#ffffff', .26, c); D.ligne(Array.from({ length: 30 }, (_q, i) => [L(x0, X, i / 29), y - .05 + .07 * (hasard(i) - .5)]), '#5d7a96', .08, c); if (k < 1) for (let i = 0; i < 6; i++) D.ball_([X - .2 - .7 * hasard(i), y + .15 + .5 * mod(t * 2 + hasard(i + 3), 1)], .06, '#8fb1cc', c);
        const p = (a, b) => [X + a * r, y + b * r], F = (P, col) => D.ligne(P.map(q => p(...q)), '#a97e42', .05, c, { ferme: 1, plein: col }); F([[0, 0], [-.85, .8], [-.55, 1.75], [.1, 1.1]], '#e3c48a'); F([[0, 0], [.1, 1.1], [.95, .95]], '#c9a060'); F([[-.55, 1.75], [.1, 1.1], [.95, .95], [.6, 1.85]], '#f4e3bb'); D.big(_('verre', 'glass'), -W / 2 + 1.1, y - 1.65, .54, c, { note: false }); SL.nom(2, v ? -4.2 : -7.4, v ? 3.4 : 2.4, .95, c); lab(_('très dur', 'very hard'), v ? 0 : 0, v ? -4.4 : -3.6, c * app(t, T5.durs - .2), P_.or, .56);
      }
    },

    6(t) {
      const s = SC[6].t0, al = fen(t, s), M = [T6.a, T6.b, T6.c, T6.d], N = [T6.sel, T6.sucre, T6.quartz, T6.zinc]; let r = 0; for (let i = 0; i < 4; i++) if (t >= dbt(6, i + 1) - .1) r = i; const q = r ? app(t, dbt(6, r + 1) + .05) : 1;
      SL.table(0, 0, al, t, { vu: (i, c) => app(t, s + .3 + i * .28 + c * .07), r, r0: r ? r - 1 : 0, q, k: app(t, T6.ligne - .3), res: i => app(t, N[i] - .2) });
    },

    7(t) {
      const v = D.v, s = SC[7].t0, b1 = dbt(7, 1), b2 = dbt(7, 2), a = fen(t, s, b1), b = fen(t, b1, b2), c = fen(t, b2);
      if (a > 0) {
        const G = v ? [[0, 1.0], [-.4, -4.0]] : [[-5.4, -2.6], [4.4, -2.6]], z = v ? .95 : 1.15, on = seg(t, T7.graphite + .8, T7.graphite + 1.2), m = seg(t, T7.effrite - .5, T7.effrite - .12), e = ez(seg(t, T7.effrite - .12, T7.effrite + .5)); { const [x, y] = G[0]; D.plaque(x, y - .1, 5.4 * z, .22, '#c3cad8', a, .06); St.brique(x, y + .6 * z, 3.4 * z, 1.1 * z, 1.1 * z, '#4a4f61', a); St.testeur(x, y + 1.2 * z, v ? 2.1 : 3.3, 1.15 * z, on, a, t); D.big('graphite', x, y - .7, .54, a, { note: false }); }
        { const [x, y] = G[1], q = a * app(t, T7.effrite - 1.4); D.plaque(x, y - .1, 6.0 * z, .3, '#aeb8cc', q, .08); if (e <= 0) St.brique(x, y + .75 * z, 2.0 * z, 1.4 * z, 1.1 * z, '#4a4f61', q); else for (let i = 0; i < 70; i++) { const u = hasard(i * 3 + 1) * 2 - 1, X = x + u * L(.9, 2.4, e) * z, h = (1 - Math.abs(u)) * hasard(i * 7 + 2), Y = L(y + hasard(i) * 1.4 * z, y + .1 + h * .8 * z, e); D.ball_([X, Y], (.08 + .11 * hasard(i + 3)) * z, ['#4a4f61', '#33384a', '#6a7186'][i % 3], q); } St.marteau(x + .1, y + L(1.75, .75, e) * z, m, q, 1.15 * z); }
      }
      if (b > 0) {
        const x = v ? 0 : -4.6, Y = v ? -.9 : -2.8, h = v ? 4.4 : 5.4, st = bump(t, T7.craie + .5, T7.dissout + .3); Ch.verre('becher', x, Y, h, { al: b, niveau: .64, couleur: '#9fd3f5', opaque: .45, dans: P => { for (let i = 0; i < 60; i++) { const u = hasard(i * 2 + 5) * 2 - 1, m = P(Math.sin(t * 2.6 + i * 1.7) * .8, .12 + .6 * hasard(i * 3)), f = P(u * .9, .03 + .16 * hasard(i * 7) * (1 - Math.abs(u))), q = mix(f, m, st); D.ball_(q, h * .022, ['#ffffff', '#f3f1ea', '#dfe3ec'][i % 3], b); D.ball_([q[0] - .02, q[1] + .02], h * .012, '#ffffff', b); } } }); if (st > .01) { const q = Math.sin(t * 2.6) * h * .15; D.ligne([[x + q * .6, Y + h * .12], [x + q * .3 + .35, Y + h * 1.14]], '#8fa3bd', .15, b * st * .9); } D.big(_('craie, CaCO₃', 'chalk, CaCO₃'), x, Y - (v ? .75 : .85), .54, b, { note: false });
        const [X, y] = v ? [0, -3.7] : [4.6, .2], nx = v ? 7 : 6, ny = v ? 2 : 5, d = v ? 1.1 : 1.15, q = b * app(t, T7.dissout - 1.2); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const p = (i + j) % 2 === 0; D.ball(p ? '#9a63e0' : '#d9573a', X + (i - (nx - 1) / 2) * d + .02 * Math.sin(t * 9 + i * 2 + j * 5), y + (j - (ny - 1) / 2) * d, d * (p ? .38 : .5), q, p ? '2+' : '2−', { tc: '#fff', ts: .95 }); } if (!v) lab(_('ionique, mais presque insoluble', 'ionic, but almost insoluble'), X, -3.6, b * app(t, T7.dissout - .1), P_.violet, .5);
      }
      if (c > 0) {
        const P = v ? [[-3.7, 3.4], [0, 3.4], [3.7, 3.4], [-2.0, .5], [2.0, .5]] : [[-8.0, 1.9], [-4.0, 1.9], [0, 1.9], [4.0, 1.9], [8.0, 1.9]], y = v ? -3.6 : -2.9; P.forEach(([x, Y], i) => { const k = c * app(t, b2 + .2 + i * .22); SL.icone(i, x, Y, v ? 1.35 : 1.65, k, t); const q = c * app(t, T7.tests - .1 + i * .1), a = v ? [x * .8, Y - 1.5] : [x * .92, Y - 1.7], e = v ? [x * .35, y + .85] : [x * .30, y + .85]; if (!v || i > 2 || i === 1) D.arrow(...a, ...e, q, INK, .09); }); lab(_('conclusion', 'conclusion'), 0, y, c * app(t, T7.tests + .4), P_.vert, .72);
      }
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, b1 = dbt('bilan', 1), al = fen(t, s), a = al * (1 - app(t, b1)), b = al * app(t, b1 + .1);
      const X = v ? [-4.1, -1.37, 1.37, 4.1] : [-7.8, -2.6, 2.6, 7.8], yt = v ? -1.0 : -2.6, w = v ? 2.3 : 3.6;
      if (a > 0) { [0, 1, 2, 4].forEach((n, i) => SL.icone(n, X[i], v ? 2.6 : 1.9, v ? 1.1 : 1.7, a * app(t, TB.tests - .4 + i * .15), t)); X.forEach((x, k) => { const q = a * app(t, TB.solides - .4 + k * .15); SL.tas(k, x, yt, w, q); SL.nom(k, x, yt - (v ? .75 : .85), v ? .55 : .7, q); }); }
      if (b > 0) {
        const y = v ? 2.4 : 2.0; X.forEach((x, k) => { SL.tas(k, x, y, w, b); SL.nom(k, x, y + (v ? 1.45 : 1.75), v ? .5 : .62, b); }); if (v) { for (const [k, x, Y] of [[0, -2.75, -.75], [1, 2.75, -.75], [2, -2.75, -3.9], [3, 2.75, -3.9]]) { const q = b * app(t, TB.pas - .5 + k * .12); D.plaque(x, Y, 5.1, 2.9, '#ffffff', q, .348); D.cadreFin(x, Y, 5.1, 2.9, q); SL.dedans(k, x + .35, Y, 4.0, 2.5, t, q); D.big(SL.N[k], x - 2.15, Y + 1.05, .46, q, { c: SL.K[k], w: 750, note: false }); } } else X.forEach((x, k) => { const q = b * app(t, TB.pas - .5 + k * .12), Y = -1.75; D.arrow(x, y - .15, x, Y + 2.25, q, '#7c869c', .09); D.plaque(x, Y, 4.8, 4.0, '#ffffff', q, .48); D.cadreFin(x, Y, 4.8, 4.0, q); SL.dedans(k, x, Y, 4.4, 3.6, t, q); });
      }
    }
  };
}
const PLANCHES = {};
