/* The drawings of the lesson on energy and ATP */
charger({ coureur: 'glycolyse/coureur.webp', muscle: 'chaine/muscle.webp', cellule: 'chaine/cellule.webp', mito: 'chaine/mito.webp', hk0: 'glycolyse/hk0.webp', c3: 'chaine/c3.webp', grande: 'proteines/grande.webp', petite: 'proteines/petite.webp', pain: 'glycolyse/pain.webp' });
const VERT = '#12884f', ROUGE = '#e2452f', AA = ['#1f7a3c', '#c92a7a', '#6a3fd0', '#b5541c', '#1b8a96', '#8a1c1c', '#3f62e8'];

function creerFilm({ at, SC, _, LG }) {
  const P = (large, haut) => D.v ? haut : large;
  /* a bar of energy cut in parts: [[share, colour, label], ...] */
  const barre = (x, y, w, h, parts, al, k = 1) => { let a = x - w / 2; for (const [f, c, m] of parts) { const l = w * f * k; if (l > .02) { D.ligne([[a, y - h / 2], [a + l, y - h / 2], [a + l, y + h / 2], [a, y + h / 2]], c, 0, al, { ferme: 1, plein: c }); if (m) D.big(m, a + l / 2, y, Math.min(.42, h * .5), al * seg(k, .8, 1), { c: lisible(c), w: 700, min: D.min }); } a += l; } };
  /* ATP that loses its last phosphate: k = 0 whole, 1 cut */
  const coupe = (x, y, z, k, al = 1, dir = [-1.6, .9]) => { const q = D.atpAt(x, y, 0, z); if (k <= 0) return D.atp(x, y, 0, 3, al, z); D.atp(x, y, 0, 2, al, z); const p = [q[0][0] + dir[0] * k * z, q[0][1] + dir[1] * k * z]; D.shade(...p, .46 * z, al); D.ball('P', ...p, .46 * z, al, 'P'); return p; };

  return {
    0(t) {
      const a = at(0, 0, 'dix'), b = at(0, 1, 'refaire'), c = at(0, 2, 'regles'), M = P([-6.3, 0], [0, 3.3]), R = P([4.6, 0], [0, -1.9]), r = P(3.6, 3.5);
      D.pic('coureur', M[0], M[1] + .12 * Math.abs(Math.sin(t * 5)), P(5.6, 4.3), show(t, .1));
      D.loupe([M[0] + P(.7, .1), M[1] - P(.9, 1.2)], ...R, r, show(t, .7), () => {
        D.pic('muscle', 0, 0, 11, .16);
        for (let i = 0; i < 9; i++) { const x = (i % 3 - 1) * 2.35 + (hasard(i) - .5) * .5, y = (1 - Math.floor(i / 3)) * 1.75 + (hasard(i + 9) - .5) * .5, u = mod(t * .55 + hasard(i + 20), 1), k = seg(u, .30, .5) * (1 - seg(u, .74, .94)); D.pic('halo', x - .4, y, 2.2, bump(u, .3, .62) * .9); coupe(x, y, .42, k); }
      });
      D.pill(_('environ 10 000 000 ATP par seconde', 'about 10,000,000 ATP per second'), R[0], R[1] - r - P(.05, .35), { al: show(t, a, b - .2), size: .44, w: 750, bg: '#fff3cf' });
      D.pill(_('ATP → ADP + P → ATP → …', 'ATP → ADP + P → ATP → …'), R[0], R[1] - r - P(.05, .35), { al: show(t, b), size: .44, w: 700 });
    },
    1(t) {
      const a = at(1, 0, 'chimique'), m = at(1, 1, 'mouvement'), h = at(1, 1, 'chaleur'), d = at(1, 2, 'disparu'), G = P([-6.6, 1.3], [-2.7, 3.5]), C = P([4.8, 1.3], [2.5, 3.3]), k = seg(t, m - .8, m + .4), X = 0, w = P(17, 10);
      D.pic('halo', ...G, 6, show(t, a - .4) * (1 - k * .8)); D.glucose(...G, P(1.05, .95), 1 - .55 * k, .2); D.pill('glucose', G[0], G[1] - P(2.35, 2.2), { al: show(t, .4), size: .42 });
      D.arrow(G[0] + P(2.6, 1.9), G[1], C[0] - P(2.9, 2.0), C[1], show(t, m - .9), INK, .11, seg(t, m - .9, m));
      const cx = C[0] + P(.5, .15) * Math.sin(t * 1.2) * k; D.pic('coureur', cx, C[1] + .1 * Math.abs(Math.sin(t * 6)) * k, P(4.0, 3.5), show(t, m - .6)); D.chaleur(cx, C[1], P(1.9, 1.6), t, show(t, h - .3), 9);
      /* the same bar before and after */
      const y1 = P(-2.05, -1.2), y2 = P(-3.35, -3.4); barre(X, y1, w, P(.95, 1.1), [[1, '#a86a00', _('énergie chimique du glucose', 'chemical energy of glucose')]], show(t, a), seg(t, a, a + .8));
      barre(X, y2, w, P(.95, 1.1), [[.25, VERT, _('mouvement', 'movement')], [.75, ROUGE, _('chaleur', 'heat')]], show(t, m), t < h ? .25 * seg(t, m, m + .6) / .25 * .999 > 1 ? 1 : .25 + 0 * t : 1);
      if (t < h) D.ligne([[X - w / 2 + w * .25, y2 - .7], [X + w / 2 + .1, y2 - .7], [X + w / 2 + .1, y2 + .7], [X - w / 2 + w * .25, y2 + .7]], '#eaf0fb', 0, show(t, m), { ferme: 1, plein: '#eef3fc' });
      const q = show(t, d - .3); D.ligne([[X + w / 2, y1 + .75], [X + w / 2, y2 - .75]], INK, .06, q, { tirets: 1 }); D.pill(_('même total', 'same total'), X + w / 2 - P(1.6, 1.7), (y1 + y2) / 2 + P(0, 0), { al: q, size: .40, bg: '#fff3cf', w: 700 });
    },
    2(t) {
      const i0 = at(2, 0, 'inutile'), e = at(2, 1, 'entropie'), o = at(2, 2, 'ordre'), d = at(2, 3, 'dehors'), s1 = 1 - show(t, o - 1.2), C = [0, P(.1, .6)];
      /* a tidy square that scatters */
      if (s1 > .01) { const k = lin(t, i0 - 1.5, e + 2.2), cx = 0, cy = P(.2, .5), n = P(9, 6), m = P(5, 7); for (let i = 0; i < n * m; i++) { const x0 = (i % n - (n - 1) / 2) * .78, y0 = (Math.floor(i / n) - (m - 1) / 2) * .78, a = hasard(i) * 6.28, r = hasard(i + 77), x = x0 + Math.cos(a) * k * (1 + r * P(5.5, 2.6)), y = y0 + Math.sin(a) * k * (.6 + r * P(1.9, 2.6)); D.shade(cx + x, cy + y, .3, s1 * .7); D.ball(i % 7 === 3 ? '#e8830c' : '#5a7be0', cx + x, cy + y, .30, s1); } D.chaleur(cx, cy, P(3.4, 3.2), t, s1 * show(t, i0 - .6), 12, { d: 2 }); D.pill(_('entropie : elle augmente', 'entropy: it goes up'), 0, P(-3.7, -4.7), { al: s1 * show(t, e), size: .46, w: 750, bg: '#ffd9d5' }); }
      const al = show(t, o - 1.0); if (al) {
        D.shade(...C, 3.4, al * .6); D.pic('cellule', ...C, P(9.6, 9.4), al); D.pill(_('ordre', 'order'), C[0], C[1] + P(3.2, 3.2), { al: show(t, o), size: .44, w: 700 });
        const f = show(t, d - .4), u = mod(t * .33, 1), g = P([[-10.4, .1], [-4.9, .1]], [[-3.4, 5.2], [-1.6, 2.6]]), w = P([[4.8, 1.0], [10.6, 1.9]], [[1.6, -1.6], [3.9, -4.9]]);
        const p = mix(g[0], g[1], u); D.glucose(...p, .52, f * Math.min(1, (1 - u) * 5, u * 6), .2); D.arrow(...mix(g[0], g[1], .1), ...mix(g[0], g[1], .9), f * .35, '#93a1c4', .12);
        for (const s of [0, .5]) { const v = mod(t * .33 + s, 1), q = mix(w[0], w[1], v); D.co2(...q, .5, f * Math.min(1, (1 - v) * 5, v * 6), ANCIEN); } D.chaleur(C[0], C[1] + P(0, 0), P(4.6, 3.6), t, f, 12);
        D.pill(_('énergie', 'energy'), g[0][0] + P(2.2, 0), g[0][1] + P(1.35, -1.15), { al: f, size: .42, bg: '#fff3cf' }); D.pill(_('chaleur et CO₂', 'heat and CO₂'), w[1][0] - P(2.0, .4), w[1][1] + P(1.0, 1.35), { al: f, size: .42, bg: '#ffd9d5' });
      }
    },
    3(t) {
      const d = at(3, 0, 'descend'), n = at(3, 1, 'neg'), m = at(3, 2, 'monte'), p = at(3, 3, 'pousser'), W = P(8.2, 8.6), A = P([-10.3, 1.7], [-4.3, 5.0]), B = P([1.9, -2.2], [-4.3, -4.2]), H = P(3.9, 3.0);
      const f = D.pente(A[0], A[1], W, -H, show(t, .2), VERT, { bas: A[1] - H }), k = lin(t, d - .4, d + 2.2), q = f(k); D.shade(q[0], q[1] + .45, .5); D.ball(VERT, q[0], q[1] + .52, .5); D.chaleur(q[0], q[1] + .5, .7, t, bump(k, .1, 1), 8, { d: .9, l: .6 });
      D.big(_('énergie libre', 'free energy'), A[0] - P(.55, .45) + 0, A[1] - H / 2, .0001, 0); D.pill(_('exergonique', 'exergonic'), A[0] + W * .70, A[1] + P(.6, -.2), { al: show(t, d + 1.2), size: .46, bg: '#c9efd9', w: 750 });
      const g = (x, y0, y1, c, s, al) => { D.arrow(x, y0, x, y1, al, c, .12); D.pill(s, x + P(.0, .0), (y0 + y1) / 2, { al, size: .40, w: 700 }); }; g(A[0] + W * .92, A[1] - .05, A[1] - H + .25, VERT, _('ΔG négatif', 'negative ΔG'), show(t, n - .2));
      const al = show(t, m - 1.4), f2 = D.pente(B[0], B[1], W, H, al, ROUGE, { bas: B[1] }), e = t < p ? .16 * bump(t, m, m + 1.6) + .12 * bump(t, m + 1.8, m + 3.2) : lin(t, p, p + 2.0) * .97 + .0, q2 = f2(.05 + e * .95); D.shade(q2[0], q2[1] + .45, .5, al); D.ball(ROUGE, q2[0], q2[1] + .52, .5, al);
      if (t > p - .5) { const h = show(t, p - .5); D.atp(q2[0] - 1.9, q2[1] + .62, 0, 3, h, .5); }
      D.pill(_('endergonique', 'endergonic'), B[0] + W * .30, B[1] + H + P(.5, -.2), { al: show(t, m + .8), size: .46, bg: '#ffd9d5', w: 750 }); g(B[0] + W * .9, B[1] - .1, B[1] + H - .3, ROUGE, _('ΔG positif', 'positive ΔG'), show(t, m + 1.6));
    },
    4(t) {
      const tr = at(4, 0, 'trois'), n = at(4, 1, 'neg'), c = at(4, 1, 'coupe'), k3 = at(4, 2, 'trente'), pe = at(4, 3, 'petits'), z = P(1.75, 1.18), y = P(.6, 2.3), x = P(-.6, -.3), k = seg(t, c + .3, c + 1.5), s4 = seg(t, SC[4].beats[3].t0, SC[4].beats[3].t0 + .9), Y = y + P(1.35, 1.3) * s4, zz = z * (1 - .25 * s4), q = D.atpAt(x, Y, 0, zz);
      const al = show(t, .1 + SC[4].t0 - .3); D.pic('halo', q[0][0] + .5 * zz, Y, 5 * zz, bump(t, c, c + 2.6)); const pi = coupe(x, Y, zz, k, al, [-1.3, .55]);
      for (let i = 0; i < 3; i++) { const p = i ? q[i] : (pi || q[0]); D.ball('#e23b2e', p[0], p[1] + .74 * zz, .22 * zz, show(t, n - .3 + i * .2), '−', { ts: 1.5 }); }
      D.nom(_('adénine et sucre', 'adenine and sugar'), q[3][0] + P(.8, .3), Y - 2.0 * zz, [q[3][0], Y - .5 * zz], { al: show(t, SC[4].t0 + 1.2, n - .4), size: .42 }); D.accolade(q[0][0] - .3 * zz, q[2][0] + .3 * zz, Y - .95 * zz, .25, show(t, tr - .2, n - .4)); D.pill(_('trois phosphates', 'three phosphates'), q[1][0], Y - 1.5 * zz, { al: show(t, tr - .2, n - .4), size: .42, bg: '#ffe7ad' });
      const w = mix([q[0][0] - 1.5 * zz, Y - 3.0], [(q[0][0] + q[1][0]) / 2, Y - .55 * zz], seg(t, c - 1.0, c + .3)); D.eau(...w, .75 * zz, show(t, c - 1.0, c + .9)); D.pill('H₂O', w[0] - 1.35 * zz, w[1], { al: show(t, c - .9, c + .2), size: .38 });
      D.pill('ADP', q[2][0] + .4 * zz, Y + 1.5 * zz, { al: show(t, k3 - 1.8), size: .46, bg: '#dfe7ff', w: 750 }); if (pi) D.pill(_('phosphate', 'phosphate'), pi[0], pi[1] - .95 * zz, { al: show(t, k3 - 1.4), size: .40, bg: '#ffe7ad' });
      D.pill(_('environ 30 kJ par mole', 'about 30 kJ per mole'), P(0, 0), P(-2.6, -.8), { al: show(t, k3 - .3, SC[4].beats[3].t0 + .3), size: .50, bg: '#fff3cf', w: 750 });
      const b = s4, W = P(17, 9.6), yb = P(-1.7, -2.2), ec = P(1.45, 1.9); if (b > .02) { D.big('glucose', -W / 2, yb + .68, .40, b, { al: 'left' }); barre(0, yb, W, .7, [[1, '#a86a00', '2870 kJ/mol']], b, seg(t, SC[4].beats[3].t0 + .2, SC[4].beats[3].t0 + 1.2)); D.big('ATP', -W / 2, yb - ec + .68, .40, b, { al: 'left' }); barre(-W / 2 + W * .0106 / 2 + .02, yb - ec, W * .0106 + .05, .7, [[1, BLUE]], b); D.big('30 kJ/mol', -W / 2 + .7, yb - ec, .40, b, { al: 'left', c: BLUE }); D.pic('halo', -W / 2 + .1, yb - ec, 2.6, show(t, pe) * .8); }
    },
    5(t) {
      const m = at(5, 0, 'monte'), d = at(5, 1, 'directement'), tt = at(5, 2, 'total'), E = P([-6.0, .1], [0, 2.9]), w = P(8.4, 7.4), k = seg(t, d - .2, d + 1.0), e = seg(t, SC[5].beats[1].t0, SC[5].beats[1].t0 + 1.4);
      D.shade(...E, w * .38, e * .8); D.pic('hk0', ...E, w, e);
      const g = [E[0] - w * .13, E[1] - w * .02], a = mix(P([0.2, 3.0], [3.2, 5.0]), [E[0] + w * .20, E[1] + w * .0], e), z = w / 8.4 * .74; D.glucose(...g, z, 1, .2);
      const q = D.atpAt(...a, 0, z * .82); if (k > 0) { D.atp(...a, 0, 2, 1, z * .82); const but = [g[0] + z * 1.05, g[1] + z * 1.05], p = mix(q[0], but, k); if (k > .97) D.bond([g[0] - .75 * z + z * .9, g[1] + z * .9], but, 1, 1, .1); D.shade(...p, .4 * z); D.ball('P', p[0], p[1] + .5 * Math.sin(Math.PI * k), .40 * z, 1, 'P'); D.land(...but, (t - d - 1.0) / .8); } else D.atp(...a, 0, 3, show(t, SC[5].beats[1].t0 - .2), z * .82);
      D.pill(_('hexokinase, une enzyme', 'hexokinase, an enzyme'), E[0], E[1] - w * .43, { al: show(t, SC[5].beats[1].t0 + .9), size: .40 }); D.pill('glucose', g[0], g[1] + w * P(.30, .31) * (1 - e) + 0, { al: show(t, SC[5].t0 + .3, SC[5].beats[1].t0), size: .42 });
      /* the account of energy, in arrows */
      const X = P(4.6, -3.4), Y0 = P(-.7, -3.3), u = P(.125, .098), col = [[P(0, 0), 14, ROUGE, '+14', m], [P(2.7, 3.2), -30, VERT, '−30', SC[5].beats[2].on], [P(5.4, 6.6), -16, BLUE, '−16', tt]], base = Y0 + P(1.2, 1.2);
      D.ligne([[X - 1.2, base], [X + P(6.7, 7.8), base]], '#8e98b8', .05, show(t, m - .5), { tirets: 1 });
      for (const [x, v, c, s, T] of col) { const l = v * u * seg(t, T - .2, T + .8), al = show(t, T - .2); if (al) { D.arrow(X + x, base, X + x, base + l, al, c, .34); D.big(s, X + x + P(.55, .5), base + l * .55, .52, al, { al: 'left', c, w: 750 }); } }
      D.big(_('glucose + P', 'glucose + P'), X, base - .5, .34, show(t, m, null), { note: false, min: D.min }); D.big('ATP', X + col[1][0], base + .5, .36, show(t, col[1][4]), { note: false }); D.big(_('ensemble', 'together'), X + col[2][0], base + .5, .36, show(t, tt), { note: false }); D.big(_('kJ par mole', 'kJ per mole'), X + P(2.7, 3.2), P(3.4, -5.45), .38, show(t, m), { c: '#6b6480', w: 600 });
    },
    6(t) {
      const T = ['bouger', 'pomper', 'construire'].map((n, i) => at(6, i, n)), O = P([[-7.6, 0], [0, 0], [7.6, 0]], [[0, 3.55], [0, -.1], [0, -3.85]]), s = P(1, .86), noms = [_('bouger', 'move'), _('transporter', 'transport'), _('fabriquer', 'build')];
      noms.forEach((n, i) => D.pill(n, O[i][0] - P(0, 4.0), O[i][1] + P(3.45, [1.75, -1.75, 1.25][i]), { al: show(t, T[i] - .2), size: .46, w: 750, bg: ['#fff3cf', '#dfe7ff', '#c9efd9'][i] }));
      /* a motor protein walks on its track, one ATP for each step */
      if (t > T[0] - .8) D.groupe(show(t, T[0] - .8), () => { const [x, y] = O[0], per = 1.7, n = Math.floor((t - T[0] + 8.5) / per), u = mod(t - T[0] + 8.5, per) / per, pas = .85 * s, av = x => x, sc = P(3.3, 4.6), b = y - P(2.0, 1.25), run = mod((n + seg(u, .45, .85)) * pas, 2 * sc * .72) - sc * .72;
        D.tube([[x - sc - .3, b], [x + sc + .3, b]], .5 * s, '#8bb06a'); for (let i = -5; i <= 5; i++) D.ligne([[x + i * sc / 5, b + .2], [x + i * sc / 5, b - .2]], '#5f8444', .04, .5);
        const X = x + run, p = n % 2, h = Math.sin(Math.PI * seg(u, .45, .85)) * .35, f1 = [X - .42 * s, b + .45 * s + (p ? h : 0)], f2 = [X + .42 * s, b + .45 * s + (p ? 0 : h)], c = [X, b + 1.55 * s]; for (const f of [f1, f2]) { D.tube([c, [f[0] + .06, f[1] + .5 * s], f], .20 * s, '#7a4fd6'); D.ball('#7a4fd6', ...f, .28 * s); } D.tube([c, [X, c[1] + .7 * s]], .2 * s, '#7a4fd6'); D.shade(X, c[1] + 1.35 * s, .85 * s); D.ball('#e79a55', X, c[1] + 1.35 * s, .85 * s);
        const g = seg(u, .1, .45), r = p ? f1 : f2; coupe(r[0] + 1.75 * s, b + P(1.15, 1.0), .42, g, show(u, 0, .92, .12), [-.3, 1.5]); });
      /* a pump */
      if (t > T[1] - .8) D.groupe(show(t, T[1] - .8), () => { const [x, y0] = O[1], y = y0 - P(.55, .15), w = P(3.4, 4.9); D.membrane(x - w, x + w, y, { z: .8, t, trous: [[x - .95, x + .95]] }); D.pic('c3', x, y, 2.3); for (let i = 0; i < 9; i++) D.ball('Na', x - w + .5 + i * (2 * w - 1) / 8 + (hasard(i) - .5) * .4, y + 1.45 + hasard(i + 5) * P(1.1, .3) + .06 * Math.sin(t * 2 + i), .22, 1, '+', { ts: 1.5 }); for (let i = 0; i < 3; i++) D.ball('Na', x - w + 1.2 + i * 2.1, y - 1.5 - hasard(i + 2) * .5, .22, 1, '+', { ts: 1.5 }); const u = mod(t * .42, 1); D.ball('Na', x, y + L(-1.7, 1.9, seg(u, .15, .85)), .24, show(u, .02, .98, .1), '+', { ts: 1.5 }); coupe(x + P(2.0, 2.4), y - P(1.75, 1.45), .42, seg(u, .2, .4), show(u, .02, .95, .1)); });
      /* a ribosome adds amino acids */
      if (t > T[2] - .8) D.groupe(show(t, T[2] - .8), () => { const [x, y0] = O[2], y = y0 - P(1.1, .55), w = P(3.4, 4.9); D.tube([[x - w, y - .55 * s], [x + w, y - .55 * s]], .22, '#e0298a'); D.pic('petite', x, y - .85 * s, 3.4 * s); D.pic('grande', x, y + .75 * s, 3.2 * s); const n = (t - T[2] + 2.4) * 1.05; for (let i = 0; i < Math.min(9, Math.floor(n)); i++) { const j = Math.min(9, n) - i - 1, a = j * .62; D.ball(AA[i % 7], x - .2 + Math.sin(a) * P(1.1, 1.7) + j * P(.10, .26), y + 1.6 * s + j * P(.34, .13) + .12 * Math.cos(a * 2), .29 * pop(cl(j + .2))); } coupe(x + P(2.6, 3.6), y + P(.5, .6), .42, seg(mod(t * .5, 1), .25, .5), show(mod(t * .5, 1), .02, .95, .1)); });
    },
    7(t) {
      const r = at(7, 0, 'resp'), m = at(7, 1, 'mille'), p = at(7, 2, 'poids'), C = P([-2.6, 0], [0, 1.8]), a = P(3.9, 3.4), b = P(2.7, 2.75), z = P(.72, .62), v = t < m ? 1 : 1, u = mod((t - SC[7].t0) * L(.20, .20, 0) + (t > m ? (t - m) * .16 : 0), 1);
      const A = (k, h) => [C[0] + a * h * Math.sin(Math.PI * k), C[1] + b * Math.cos(Math.PI * k)];
      for (const h of [1, -1]) { const Q = Array.from({ length: 27 }, (_, i) => A(.14 + .72 * (h > 0 ? i : 26 - i) / 26, h)); D.ligne(Q, h > 0 ? '#2b62e0' : '#12884f', .16, h > 0 || t > r - .6 ? 1 : .2, { fleche: 1, tete: .55 }); }
      D.atp(C[0] - .2 * z, C[1] + b + .15, 0, 3, 1, z); D.atp(C[0] + .4 * z, C[1] - b - .1, 0, 2, 1, z); const q = D.atpAt(C[0] + .4 * z, C[1] - b - .1, 0, z); D.ball('P', q[0][0] - .75 * z, q[0][1] + .1, .46 * z, 1, 'P');
      D.pic('mito', C[0] - a - P(1.9, .1), C[1], P(3.6, 2.5), show(t, r - .6)); D.pill(_('respiration', 'respiration'), C[0] - a - P(1.9, 0), C[1] - P(1.6, 1.25), { al: show(t, r - .4), size: .40 }); D.pic('muscle', C[0] + a + P(1.7, .1), C[1], P(3.2, 2.5)); D.pill(_('travail', 'work'), C[0] + a + P(1.7, 0), C[1] - P(1.35, 1.25), { al: 1, size: .40 });
      const s = u < .5, k = s ? u * 2 : (1 - u) * 2, w = A(.12 + .76 * k, s ? 1 : -1); D.pic('halo', ...w, 1.9, .9); D.ball(GOLD, ...w, .26);
      D.big(_('plus de|1000 fois|par jour', 'more than|1000 times|a day'), C[0], C[1] + .05, P(.52, .48), show(t, m - .2), { w: 750 });
      const X = P(8.8, 0), Y = P(0, -3.6), al = show(t, SC[7].beats[2].on - .2); D.ball(BLUE, X - P(0, 3.6), Y + P(2.3, 0), .16, al); D.big(_('moins de 100 g|dans ton corps', 'less than 100 g|in your body'), X - P(0, 3.6) + 0, Y + P(1.3, -.95), .40, al, { w: 600, min: D.min }); const g = pop(lin(t, p - .3, p + .6)) * (t > p - .3); if (g) { D.shade(X + P(0, 1.9), Y - P(1.35, 0), 1.3 * g); D.ball(BLUE, X + P(0, 1.9), Y - P(1.35, 0), P(1.35, 1.25) * g, 1, ''); D.big(_('ton poids|par jour', 'your weight|every day'), X + P(0, 1.9), Y - P(1.35, 0), .40, show(t, p + .3), { c: '#fff', w: 750 }); }
    },
    bilan(t) {
      const d = at('bilan', 0, 'descend'), p = at('bilan', 1, 'pousse'), c = at('bilan', 2, 'chaleur'), W = P(7.0, 4.4), H = P(3.6, 3.6), A = P([-11, 2.2], [-5.3, 4.2]), B = P([4.0, -1.4], [.9, .6]), M = P([0, .2], [0, -2.9]), u = mod(t * .30, 1);
      const f = D.pente(A[0], A[1], W, -H, 1, VERT, { bas: A[1] - H }), q = f(lin(u, 0, .75)); D.pic('pain', q[0], q[1] + .75, P(1.5, 1.3), show(u, .02, .95, .08)); D.pill(_('la nourriture', 'food'), A[0] + W * .5, A[1] - H - P(1.1, 1.0), { al: show(t, d - .8), size: .42, bg: '#c9efd9' });
      const z = P(.62, .62), k = seg(u, .55, .8); D.arrow(M[0] - P(3.7, 0) - 0, M[1] + P(-1.4, 2.0), M[0] - P(2.0, 0), M[1] + P(-.4, 1.05), P(show(t, d), 0), VERT, .12); const y = M[1]; coupe(M[0], y, z, 1 - k, 1); D.pill(_('ATP', 'ATP'), M[0], y + P(1.35, 1.2), { al: show(t, d), size: .46, w: 750, bg: '#dfe7ff' });
      const al = show(t, p - .9), g = D.pente(B[0], B[1], W, H, al, ROUGE, { bas: B[1] }), e = mod(t * .30 + .4, 1), r = g(lin(e, .2, .9)); D.shade(r[0], r[1] + .4, .45, al); D.ball(ROUGE, r[0], r[1] + .5, .45, al * show(e, .02, .97, .06)); D.pill(_('bouger, pomper, fabriquer', 'move, pump, build'), B[0] + W * .5, B[1] - P(1.1, 1.0), { al, size: .42, bg: '#ffd9d5' }); D.arrow(M[0] + P(2.3, 0), M[1] + P(-.4, 0), M[0] + P(3.8, 0), M[1] - P(1.0, 0), P(al, 0), INK, .12);
      const h = show(t, c - .3); D.chaleur(A[0] + W * .55, A[1] - H * .4, 1.2, t, h, 7, { tour: 3, a0: .2 }); D.chaleur(M[0], M[1], P(1.7, 1.7), t + 1, h, 7, { tour: Math.PI, a0: P(.2, Math.PI) }); D.chaleur(B[0] + W * .4, B[1] + H * .7, .9, t + 2, h, 7, { tour: 3, a0: .2 }); D.pill(_('chaleur', 'heat'), M[0] + P(0, 0), P(3.55, -5.1), { al: h, size: .44, bg: '#ffd9d5' });
    }
  };
}
