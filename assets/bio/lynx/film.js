/* Lynx and hare. The two curves of the story (steps 1 to 5) come from one model, so that the crowd on the ground and the graph always agree. */
betes('lievre1', 'lievre2', 'lievre3', 'lievre5', 'lynx1', 'lynx2', 'lynx3');
sapin('epinette', 3); sapin('epinetteN', 5, true);
/* Hudson's Bay Company, thousands of furs: year, lynx, hares */
const FOURRURES = [[1900, 4, 30], [1901, 6.1, 47.2], [1902, 9.8, 70.2], [1903, 35.2, 77.4], [1904, 59.4, 36.3], [1905, 41.7, 20.6], [1906, 19, 18.1], [1907, 13, 21.4], [1908, 8.3, 22], [1909, 9.1, 25.4], [1910, 7.4, 27.1], [1911, 8, 40.3], [1912, 12.3, 57], [1913, 19.5, 76.6], [1914, 45.7, 52.3], [1915, 51.1, 19.5], [1916, 29.7, 11.2], [1917, 15.8, 7.6], [1918, 9.7, 14.6], [1919, 10.1, 16.2], [1920, 8.6, 24.7]];
const LIEVRE = '#d9730d', LYNX = '#1f55e0';
/* one cycle, in years: smooth curves through a few chosen points (hares, then lynx) */
const lisse = P => v => { let i = 0; while (i < P.length - 2 && v > P[i + 1][0]) i++; const [a, b] = [P[i], P[i + 1]], h = b[0] - a[0], k = cl_((v - a[0]) / h), m = j => { const p = P[Math.max(0, j - 1)], n = P[Math.min(P.length - 1, j + 1)], q = P[j]; if (j === 0 || j === P.length - 1) return 0; const s1 = (q[1] - p[1]) / (q[0] - p[0]), s2 = (n[1] - q[1]) / (n[0] - q[0]); return s1 * s2 <= 0 ? 0 : 2 * s1 * s2 / (s1 + s2); }, k2 = k * k, k3 = k2 * k; return a[1] * (2 * k3 - 3 * k2 + 1) + m(i) * h * (k3 - 2 * k2 + k) + b[1] * (3 * k2 - 2 * k3) + m(i + 1) * h * (k3 - k2); };
const NH = lisse([[0, 5], [1, 7], [2.2, 15], [3.4, 29], [4.6, 38], [5.6, 27], [6.6, 11], [7.6, 5.5], [8.8, 4.6], [10, 5]]), NL = lisse([[0, 1.2], [1.5, 1.4], [3, 2.6], [4.5, 5.2], [5.8, 8], [6.9, 6.6], [8, 3.4], [9.1, 1.7], [10, 1.2]]);
function creerFilm({ at, SC, _, LG }) {
  const HA = ['lievre1', 'lievre3', 'lievre2', 'lievre5'], LY = ['lynx1', 'lynx2', 'lynx3', 'lynx1'];
  /* the year of the story at every moment of steps 1 to 4 */
  const REP = [[SC[1].t0, 0], [at(1, 1, 0), .4], [at(1, 2, 'vite'), 1.6], [SC[1].t1 - .4, 3.1], [at(2, 1, 0), 3.5], [at(2, 1, 'retard'), 4], [at(2, 2, 1), 4.8], [SC[3].t0, 4.8], [at(3, 2, 0), 5], [at(3, 3, 0), 5.2], [at(3, 3, 1), 7], [at(4, 0, 0), 7.1], [at(4, 0, 1), 8.6], [at(4, 1, 1), 9.4], [at(4, 2, 1), 10]];
  const annee = t => { let i = 0; while (i < REP.length - 1 && t > REP[i + 1][0]) i++; if (i === REP.length - 1) return 10; const [a, b] = [REP[i], REP[i + 1]]; return mel(a[1], b[1], cl_((t - a[0]) / (b[0] - a[0]))); };
  const place = () => D.v ? { s: [0, 1.95, 5.3, 2.1], g: { x: -4.2, y: -4.55, w: 9, h: 3.1 } } : { s: [-5.1, -1.1, 5.1, 2.3], g: { x: 2.2, y: -2.9, w: 7.3, h: 5.7 } };
  /* the forest: trees at the back, hares and lynx */
  function foret(t, y, al = 1, o = {}) {
    const [x, yy, rx, ry] = place().s; terre('foret', x, yy, rx, ry, { al });
    const A = [[-.78, .55, 2], [-.5, .86, 2.3], [-.16, .98, 1.9], [.24, .95, 2.4], [.58, .8, 2], [.84, .5, 2.2]]; for (const [a, b, w] of [...A].sort((p, q) => q[1] - p[1])) bete('epinette', x + a * rx, yy + b * ry, w * (D.v ? .62 : .7), { al, lo: .4 });
    const nh = NH(y) * (D.v ? .7 : .85), nl = NL(y) * .7, P = places(40, rx * .86, ry * .72, 3), Q = places(9, rx * .62, ry * .6, 12), T = [];
    P.forEach(p => { if (p.i < nh) T.push({ y: p.y - .12, f: () => { const k = dx_(nh - p.i), w = 1.02 * (1 - .1 * p.y / ry), h = saut([0, 0], [0, 0], ((t * .19 + alea(p.i, 4)) % 1) * 3.2, 1, .16); bete(HA[p.i % 4], x + p.x, yy + p.y - .12, w * (.55 + .45 * k) * (HA[p.i % 4] === 'lievre3' ? .72 : 1), { al: al * k, flip: alea(p.i, 9) > .5, saut: h[2], sy: souffle(t, p.i) }); } }); });
    Q.forEach(p => { if (p.i < nl) T.push({ y: p.y - .3, f: () => { const k = dx_(nl - p.i), n = LY[p.i % 4], dr = .25 * Math.sin(t * .5 + p.i * 2); bete(n, x + p.x + (n === 'lynx1' ? dr : 0), yy + p.y - .3, (n === 'lynx3' ? 1.55 : 2.2) * (1 - .1 * p.y / ry) * (.55 + .45 * k), { al: al * k, flip: p.i % 2 > 0, sy: souffle(t, p.i + 50) }); } }); });
    T.sort((a, b) => b.y - a.y).forEach(q => q.f());
  }
  function deuxCourbes(y, al, o = {}) {
    const G = graphe({ ...place().g, x1: 10, y1: 42, tx: [0, 2, 4, 6, 8, 10], lx: _('années', 'years'), ly: _('nombre d’animaux', 'number of animals') }, al);
    const a = courbe(G, NH, 0, y, LIEVRE), b = courbe(G, NL, 0, y, LYNX); if (y > 0) { point(G, y, NH(y), LIEVRE); point(G, y, NL(y), LYNX); }
    const h = 4.6, k = cl_((y - 1) / .5); mot(_('lièvres', 'hares'), Math.max(G.X(Math.min(y, h) - .35), G.x + 1.5), G.Y(NH(Math.min(y, h))) + .42, { c: '#b9560a', w: 700, al: al * k, a: y < h - .3 ? 'right' : 'center' });
    const m = 5.8; mot('lynx', G.X(Math.max(1.1, Math.min(y, m))) + .1, G.Y(NL(Math.min(y, m))) + mel(.42, -.45, dx_((y - 4.2) / .9)), { c: LYNX, w: 700, al: al * cl_((y - 1.4) / .5) }); return G;
  }
  const S1 = t => { const y = annee(t); foret(t, y); return deuxCourbes(y, 1); };
  const vraies = (t, k, q, al) => { const G = graphe({ ...q, x0: 1900, x1: 1920, y1: 82, tx: [1900, 1905, 1910, 1915, 1920], ty: [0, 20, 40, 60, 80], fx: String, lx: _('année', 'year'), ly: _('milliers de fourrures', 'thousands of furs') }, al); const f = mel(1900, 1920, k); courbe(G, FOURRURES.map(p => [p[0], p[2]]), 1900, f, LIEVRE, { plein: .1 }); courbe(G, FOURRURES.map(p => [p[0], p[1]]), 1900, f, LYNX, { plein: .1 }); return G; };
  return {
    0(t) {
      const a = at(0, 1, 'note', -.4), b = at(0, 2, 'monte', -.6), k = 1 - vers(t, a, .8), v = D.v;
      if (k > 0) { const y = v ? -2.9 : -2.3; terre('neige', 0, y, v ? 5.2 : 8.8, v ? 1.9 : 1.75, { al: k }); for (const [x, d, w] of v ? [[.4, 1.6, 2.2], [-3.6, 1.3, 2.7], [3.7, 1.2, 2.9]] : [[.3, 1.6, 2], [-3.7, 1.45, 2.4], [3.9, 1.4, 2.5], [-6.6, 1.0, 2.9], [6.9, .9, 3]]) bete('epinetteN', x, y + d, w, { al: k, lo: .35 });
        bete('lynx1', (v ? 2.5 : 3.6) - 1 * vers(t, 0, 6), y - .35, v ? 4.6 : 5.4, { al: k, sy: souffle(t) }); bete('lievre1', v ? -3.1 : -3.6, y - .75, v ? 2.5 : 2.9, { al: k * rebond(t, .3, .6), sy: souffle(t, 2) });
        plaque(_('lynx du Canada', 'Canada lynx'), v ? 1.7 : 2.8, y - (v ? 1.2 : 1.05), { al: k * vers(t, at(0, 0, 0)), c: LYNX }); plaque(_('lièvre d’Amérique', 'snowshoe hare'), v ? -2.9 : -3.6, y - 1.45, { al: k * vers(t, at(0, 0, .6)), c: '#b9560a' }); }
      const l = entre(t, a + .3, b, .7);
      if (l > 0) { const w = v ? 9.8 : 13, h = v ? 7.4 : 7, x0 = -w / 2, y0 = v ? 3.2 : 2.9; feuille(0, .1, w, h, l, '#f6edd8'); mot(_('Compagnie de la Baie d’Hudson', 'Hudson’s Bay Company'), 0, y0 - .1, { al: l, t: .44, c: '#5b4326', w: 700 }); mot(_('fourrures reçues, en milliers', 'furs received, in thousands'), 0, y0 - .62, { al: l, t: .32, c: '#7a6242', w: 500 });
        const C = [-w * .3, w * .02, w * .3]; [_('année', 'year'), _('lièvre', 'hare'), 'lynx'].forEach((s, i) => mot(s, C[i], y0 - 1.3, { al: l, t: .36, c: ['#5b4326', '#b9560a', LYNX][i], w: 700 }));
        for (let i = 0; i < 6; i++) { const q = l * vers(t, a + .9 + i * .38, .35), r = FOURRURES[i], yy = y0 - 1.95 - i * .66; const g = D.g; g.globalAlpha = l * .35; g.fillStyle = '#b89c6c'; g.fillRect(D.X(x0 + .6), D.Y(yy + .33), (w - 1.2) * D.u, 1); g.globalAlpha = 1; [String(r[0]), CHIF(r[2]), CHIF(r[1])].forEach((s, j) => mot(s, C[j], yy, { al: q, t: .38, c: '#3b2c17', w: 500 })); } }
      const c = vers(t, b, .7); if (c > 0) vraies(t, cl_((t - b - .3) / 3.4), v ? { x: -4.2, y: -3.6, w: 9, h: 6.6 } : { x: -7.4, y: -2.6, w: 15.2, h: 5.4 }, c);
    },
    1(t) { S1(t); const [x, y, rx] = place().s, a = at(1, 1, 'petits'); plaque(_('peu de lynx', 'few lynx'), x - rx * .45, y - (D.v ? 1.75 : 2.0), { al: entre(t, at(1, 0, 'peu'), at(1, 1, 0)), c: LYNX }); plaque(_('beaucoup de nourriture', 'plenty of food'), x + rx * .35, y - (D.v ? 1.75 : 2.0), { al: entre(t, at(1, 0, 'brindilles'), at(1, 1, 0)), c: '#17733d' }); plaque(_('jusqu’à 18 petits par été', 'up to 18 young a summer'), x, y - (D.v ? 1.75 : 2.0), { al: entre(t, a, SC[1].t1 - .2), c: '#b9560a' }); },
    2(t) { const G = S1(t); const k = vers(t, at(2, 1, 'retard')) * (1 - vers(t, SC[2].t1 - .1, .1)), [x, y, rx] = place().s; plaque(_('les petits survivent', 'kittens survive'), x, y - (D.v ? 1.75 : 2.0), { al: entre(t, at(2, 0, 'chasse'), at(2, 1, 0)), c: LYNX }); if (k > 0) { plaque(_('un ou deux ans de retard', 'one or two years behind'), G.X(D.v ? 7.2 : 6.6), G.Y(D.v ? 24 : 21), { al: k, c: LYNX }); } },
    3(t) { const G = S1(t), [x, y, rx] = place().s, k = entre(t, at(3, 1, 'cent'), at(3, 2, 0)); plaque(_('lynx, coyotes, oiseaux de proie', 'lynx, coyotes, birds of prey'), x, y - (D.v ? 1.75 : 2.0), { al: entre(t, at(3, 0, 'pred'), at(3, 1, 0)), c: LYNX });
      if (k > 0) { const w = D.v ? 8.6 : 8.2, yy = y - 2.35; feuille(x, yy + .1, w + .8, 1.75, k, 'rgba(255,255,255,.96)'); jauge(x - w / 2, yy - .18, w, .5, vers(t, at(3, 1, 'cent'), .9) * .95, LYNX, { al: k }); mot(_('tués par un prédateur : 95 %', 'killed by a predator: 95%'), x - w / 2, yy + .5, { al: k, a: 'left', t: .36, w: 700, c: LYNX }); }
      plaque(_('stress : moins de petits', 'stress: fewer young'), x, y - (D.v ? 1.75 : 2.0), { al: entre(t, at(3, 2, .1), at(3, 3, 0)), c: '#b9560a' }); },
    4(t) { S1(t); const [x, y, rx] = place().s; plaque(_('les lynx ont faim', 'lynx go hungry'), x, y - (D.v ? 1.75 : 2.0), { al: entre(t, at(4, 0, 'faim'), at(4, 0, 'partent')), c: LYNX }); plaque(_('ils meurent ou partent', 'they die or leave'), x, y - (D.v ? 1.75 : 2.0), { al: entre(t, at(4, 0, 'partent'), at(4, 1, 0)), c: LYNX }); plaque(_('les plantes repoussent', 'plants grow back'), x, y - (D.v ? 1.75 : 2.0), { al: entre(t, at(4, 1, 'rares'), at(4, 2, 0)), c: '#17733d' }); plaque(_('le cycle recommence', 'the cycle starts over'), x, y - (D.v ? 1.75 : 2.0), { al: vers(t, at(4, 2, 'encore')) }); },
    5(t) {
      const v = D.v, q = v ? { x: -4.2, y: -3.7, w: 9, h: 6.4 } : { x: -7.6, y: -2.7, w: 15.6, h: 5.5 }, G = vraies(t, cl_((t - at(5, 0, 'vraies')) / 3.6), q, 1), a = vers(t, at(5, 1, 'dix')), c = vers(t, at(5, 2, 'apres')), y = 80;
      mot(_('lièvres', 'hares'), G.X(1911.2), G.Y(54), { c: '#b9560a', w: 700, t: .44, al: vers(t, at(5, 0, .8)), halo: '#fff', a: 'right' }); mot('lynx', G.X(1905.2), G.Y(52), { c: LYNX, w: 700, t: .44, al: vers(t, at(5, 0, .8)), halo: '#fff', a: 'left' });
      if (a > 0) { point(G, 1903, 77.4, LIEVRE, { al: a }); point(G, 1913, 76.6, LIEVRE, { al: a }); const Y = G.Y(82) + (v ? 1.05 : .12); fleche(G.X(1908), Y, G.X(1903.1), Y, { al: a, k: a, c: '#b9560a' }); fleche(G.X(1908), Y, G.X(1912.9), Y, { al: a, k: a, c: '#b9560a' }); plaque(_('10 ans', '10 years'), G.X(1908), Y, { al: a, c: '#b9560a', t: .46 }); }
      if (c > 0) for (const [h, l] of [[1903, 1904], [1913, 1915]]) { const L = FOURRURES.find(p => p[0] === l)[1], H = FOURRURES.find(p => p[0] === h)[2]; point(G, h, H, LIEVRE, { al: c }); point(G, l, L, LYNX, { al: c }); fleche(G.X(h) + .22, G.Y(H) - .1, G.X(l) + .06, G.Y(L) + .28, { al: c, k: c, w: .08, courbe: -.25 }); }
    },
    6(t) {
      const v = D.v, N = [[_('forêt ordinaire', 'ordinary forest'), 1, at(6, 0, 'carres')], [_('clôture', 'fence'), 2, at(6, 1, 'cloture'), at(6, 1, 'double')], [_('nourriture', 'food'), 3, at(6, 2, 'bouffe'), at(6, 2, 'triple')], [_('les deux', 'both'), 11, at(6, 3, 0), at(6, 3, 'onze')]];
      N.forEach(([s, n, a, b], i) => { const x = v ? (i % 2 ? 2.8 : -2.8) : -7.65 + i * 5.1, y = v ? (i < 2 ? 2.3 : -3.2) : -.6, al = vers(t, a, .5), al0 = .3 + .7 * al, rx = v ? 2.55 : 2.4, ry = v ? 1.35 : 1.45; terre('foret', x, y, rx, ry, { al: al0, ep: .26 }); if (al < .01) return;
        const clo = i === 1 || i === 3, g = D.g, bar = (de, a2) => { g.save(); g.globalAlpha = al; g.strokeStyle = '#6b737d'; g.lineWidth = Math.max(1.2, .045 * D.u); for (let j = de; j < a2; j++) { const A = j / 28 * Math.PI * 2, B = (j + 1) / 28 * Math.PI * 2, p = [x + Math.cos(A) * rx * .97, y + Math.sin(A) * ry * .97], q = [x + Math.cos(B) * rx * .97, y + Math.sin(B) * ry * .97]; g.beginPath(); g.moveTo(D.X(p[0]), D.Y(p[1])); g.lineTo(D.X(p[0]), D.Y(p[1] + .62)); for (const h of [.18, .38, .58]) { g.moveTo(D.X(p[0]), D.Y(p[1] + h)); g.lineTo(D.X(q[0]), D.Y(q[1] + h)); } g.stroke(); } g.restore(); };
        if (clo) bar(0, 14); else bete('lynx1', x + rx * .5, y + ry * .55, 1.5, { al, flip: false });
        const m = i ? n * vers(t, b - .1, i === 3 ? 1.4 : .7) + (1 - vers(t, b - .1, .5)) : 1, P = places(33, rx * .82, ry * .7, 20 + i); foule(P, Math.max(1, m) * 2.4, HA, x, y - .22, .78, t, { al, ry });
        if (i > 1) for (let j = 0; j < 7; j++) { const p = places(7, rx * .75, ry * .6, 60)[j]; g.save(); g.globalAlpha = al * vers(t, a + .1); g.fillStyle = '#c79a3a'; for (let e = 0; e < 9; e++) { g.beginPath(); g.ellipse(D.X(x + p.x + (alea(e, j) - .5) * .42), D.Y(y + p.y + (alea(e, j + 9) - .5) * .16), .055 * D.u, .035 * D.u, 0, 0, 7); g.fill(); } g.restore(); }
        if (clo) bar(14, 28);
        plaque(s, x, y - ry - .75, { al, t: .36 }); if (b || !i) plaque(i ? '× ' + n : '× 1', x, y + ry + (v ? .75 : 1.15), { al: i ? rebond(t, b, .5) : al, t: i === 3 ? .74 : .52, c: '#b9560a', w: 750 }); });
      const k = vers(t, at(6, 3, 'ensemble')); if (k > 0 && !v) mot(_('2 × 3 = 6, mais on observe 11', '2 × 3 = 6, but 11 is observed'), 0, 3.55, { al: k, t: .44, w: 700, halo: 'rgba(255,255,255,.8)' });
    },
    bilan(t) {
      const v = D.v, R = v ? [3, 3.6] : [5.4, 2.55], C = [[0, 1, _('plus de proies', 'more prey'), '#b9560a', at('bilan', 0, 0), 'lievre1', 5], [1, 0, _('plus de prédateurs', 'more predators'), LYNX, at('bilan', 0, .3), 'lynx1', 3], [0, -1, _('moins de proies', 'fewer prey'), '#b9560a', at('bilan', 0, 'moins'), 'lievre3', 1], [-1, 0, _('moins de prédateurs', 'fewer predators'), LYNX, at('bilan', 1, .35), 'lynx2', 1]];
      C.forEach(([x, y, s, c, a, n, m], i) => { const al = vers(t, a), X = x * R[0], Y = y * R[1] + .25; if (al < .01) return; for (let j = 0; j < m; j++) { const w = i % 2 ? (v ? 1.5 : 1.9) : (v ? .95 : 1.2), d = w * (i % 2 ? .72 : .78); bete(n, X + (j - (m - 1) / 2) * d, Y - .2 + (j % 2) * .16, w * (n === 'lievre3' ? .75 : 1), { al, flip: x < 0 }); } plaque(s, X, Y - .72, { al, c, t: .42 }); });
      [[0, 1, 1, 0], [1, 0, 0, -1], [0, -1, -1, 0], [-1, 0, 0, 1]].forEach(([a, b, c, d], i) => { const k = vers(t, [at('bilan', 0, .2), at('bilan', 0, .62), at('bilan', 1, .2), at('bilan', 1, 'remontent')][i], .7), p = [a * R[0], b * R[1] + .1], q = [c * R[0], d * R[1] + .1], e = v ? [.42, .6] : [.5, .6]; fleche(mel(p[0], q[0], v ? .5 : .46), mel(p[1], q[1], v ? .26 : .2), mel(p[0], q[0], v ? .86 : .82), mel(p[1], q[1], v ? .68 : .56), { k, al: k, w: .13, courbe: .18 }); });
      const p = vers(t, at('bilan', 2, 0)); if (p > 0) { const L = [[_('plantes', 'plants'), '#17733d'], [_('lièvres', 'hares'), '#b9560a'], ['lynx', LYNX]]; L.forEach(([s, c], i) => plaque(s, v ? 0 : (i - 1) * 2.6, v ? .9 - i * .85 : .25, { al: p, c, t: .4 })); if (!v) for (const i of [-1, 1]) { fleche(i * 1.3 - .3, .42, i * 1.3 + .34, .42, { al: p, w: .07 }); fleche(i * 1.3 + .3, .08, i * 1.3 - .34, .08, { al: p, w: .07 }); } }
    }
  };
}
