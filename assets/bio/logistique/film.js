/* Reindeer on an island, yeast in a flask (numbers counted by Carlson in 1913), deer and their places, the S curve. */
betes('renne2', 'renne3', 'renne4', 'renne5', 'chevreuil1', 'chevreuil2', 'chevreuil3', 'faon');
sapin('epinette', 3); sapin('epinette2', 8);
const CO = { n: '#1f55e0', k: '#b9560a', v: '#17733d', m: '#b3261e' };
const LEVURES = [9.6, 18.3, 29, 47.2, 71.1, 119.1, 174.6, 257.3, 350.7, 441, 513.3, 559.7, 594.8, 629.4, 640.8, 651.1, 655.9, 659.6, 661.8];
const logis = (n0, K, r) => t => K / (1 + (K / n0 - 1) * Math.exp(-r * t));
/* the island: 1944 to 1970. Counted in 1944, 1957, 1963 and 1966 */
const ILE = a => a <= 1957 ? 29 * Math.pow(1350 / 29, (a - 1944) / 13) : a <= 1963 ? 1350 * Math.pow(6000 / 1350, (a - 1957) / 6) : a <= 1964 ? mel(6000, 42, dx_((a - 1963.35) / .65)) : a < 1980 ? mel(42, 3, cl_((a - 1966) / 14)) : 0;
/* one yeast cell, with its bud */
function levure(x, y, r, al, a) { if (al < .02) return; const g = D.g, R = r * D.u; g.save(); g.globalAlpha = al; g.translate(D.X(x), D.Y(y)); g.rotate(a); for (const [px, k] of [[1.15 * R, .55], [0, 1]]) { const q = g.createRadialGradient(px - R * .3 * k, -R * .35 * k, R * .1, px, 0, R * k * 1.1); q.addColorStop(0, '#fff8df'); q.addColorStop(.6, '#ecc987'); q.addColorStop(1, '#c2914a'); g.fillStyle = q; g.beginPath(); g.ellipse(px, 0, R * k, R * k * .86, 0, 0, 7); g.fill(); } g.restore(); }
function creerFilm({ at, SC, _, LG }) {
  const RE = ['renne3', 'renne2', 'renne5', 'renne4'], CH = ['chevreuil1', 'chevreuil2', 'chevreuil3', 'faon'], nb = v => CHIF(Math.round(v));
  /* the island with its lichen (0 to 1) and its reindeer (number of animals drawn) */
  const ile = (t, x, y, rx, ry, lichen, n, w, al = 1) => {
    terre('mer', x, y - .1, rx * 1.13, ry * 1.16, { al, ep: .12 }); terre('toundra', x, y, rx, ry, { al, ep: .26 });
    const g = D.g; g.save(); g.globalAlpha = al; places(150, rx, ry, 31, .95).forEach(p => { const k = cl_((lichen - alea(p.i, 5) * .9) * 6 + .1); if (k <= 0) return; g.fillStyle = alea(p.i, 7) > .5 ? 'rgba(236,238,214,.9)' : 'rgba(214,222,190,.9)'; for (let j = 0; j < 4; j++) { g.beginPath(); g.ellipse(D.X(x + p.x + (alea(p.i, 10 + j) - .5) * .5), D.Y(y + p.y + (alea(p.i, 20 + j) - .5) * .2), .15 * k * D.u, .075 * k * D.u, 0, 0, 7); g.fill(); } }); g.restore();
    foule(places(64, rx * .86, ry * .74, 4), n, RE, x, y - .3, w, t, { al, ry });
  };
  const flacon = (t, x, y, h, n) => {
    const g = D.g, u = D.u, X = a => D.X(x + a * h), Y = b => D.Y(y + b * h), f = () => { g.beginPath(); g.moveTo(X(-.13), Y(.5)); g.lineTo(X(-.13), Y(.22)); g.lineTo(X(-.42), Y(-.42)); g.quadraticCurveTo(X(-.46), Y(-.5), X(-.36), Y(-.5)); g.lineTo(X(.36), Y(-.5)); g.quadraticCurveTo(X(.46), Y(-.5), X(.42), Y(-.42)); g.lineTo(X(.13), Y(.22)); g.lineTo(X(.13), Y(.5)); };
    g.save(); g.fillStyle = 'rgba(27,22,51,.14)'; g.beginPath(); g.ellipse(X(0), Y(-.51), .5 * h * u, .055 * h * u, 0, 0, 7); g.fill(); f(); g.fillStyle = 'rgba(255,255,255,.55)'; g.fill(); g.save(); f(); g.clip(); const c = mel(.25, .75, cl_(n / 660)); g.fillStyle = `rgba(244,214,140,${c})`; g.fillRect(X(-.5), Y(.12), h * u, .7 * h * u); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(X(-.5), Y(.12), h * u, .012 * h * u);
    const N = n / 3.2; for (let i = 0; i < N; i++) { const yy = -.47 + .56 * alea(i, 61), l = mel(.38, .17, (yy + .47) / .56); levure(x + (alea(i, 62) - .5) * 2 * l * h + .02 * Math.sin(t + i), y + (yy + .008 * Math.sin(t * 1.3 + i * 2)) * h, .017 * h, cl_(N - i), alea(i, 63) * 6); } g.restore(); f(); g.strokeStyle = '#7f8b9c'; g.lineWidth = .02 * h * u; g.lineJoin = 'round'; g.stroke(); g.lineWidth = .035 * h * u; g.lineCap = 'round'; g.beginPath(); g.moveTo(X(-.15), Y(.5)); g.lineTo(X(.15), Y(.5)); g.stroke(); g.restore();
  };
  /* a forest: r = 0 poor, 1 rich */
  const foret = (t, x, y, rx, ry, r, n, w, al) => { if (al < .02) return; terre(r > .5 ? 'foret' : 'toundra', x, y, rx, ry, { al }); const A = [[-.78, .5], [-.5, .84], [-.14, .97], [.26, .94], [.6, .78], [.85, .46]]; A.filter((p, i) => r > .5 || i === 1 || i === 4).sort((p, q) => q[1] - p[1]).forEach(([a, b], i) => bete(i % 2 ? 'epinette' : 'epinette2', x + a * rx, y + b * ry, (r > .5 ? 1.5 : 1.05) * (D.v ? .85 : 1), { al, lo: .4 })); foule(places(16, rx * .8, ry * .64, 14), n, CH, x, y - .4, w, t, { al, ry }); };
  const vb = () => D.v;
  const courbeS = (o, al = 1) => graphe({ ...(vb() ? { x: -4.1, y: -3.7, w: 8.9, h: 6.8 } : { x: -7.6, y: -2.7, w: 15.4, h: 5.7 }), ...o }, al);
  return {
    0(t) {
      const v = vb(), a = at(0, 1, 'mille', -1.6), b = at(0, 2, 'reste', -1), n = t < a ? 7 * vers(t, at(0, 0, 'dep', -.5)) : t < b ? mel(7, 60, vers(t, a, 1.6)) : mel(60, 4, vers(t, b, 1)), R = v ? [0, .2, 4.7, 3.2] : [0, -.35, 8.4, 2.85];
      ile(t, ...R, mel(.95, .12, vers(t, a, 1.8)), n, v ? 1.25 : 1.5);
      const y = v ? 4.7 : 3.4, P = [[0, '1944', '29'], [a + .7, '1963', nb(6000)], [b + .6, '1966', '42']], i = P.reduce((m, p, j) => t >= p[0] ? j : m, 0), al = vers(t, at(0, 0, 'dep', -.6)); feuille(0, y, v ? 7.6 : 7.6, 1.15, al, '#fff'); mot(P[i][1], -2.2, y, { al, t: .5, c: GRIS }); mot(P[i][2] + _(' rennes', ' reindeer'), 1.2, y, { al, t: .58, w: 750, c: i === 2 ? CO.m : CO.n });
    },
    1(t) {
      const v = vb(), T = [[SC[1].t0 + .6, 0], [at(1, 1, 0), 1.2], [at(1, 1, 1), 4], [at(1, 2, 1), 10], [at(1, 3, .55), 18]]; let h = 0; for (let i = 0; i < T.length - 1; i++) if (t >= T[i][0]) h = mel(T[i][1], T[i + 1][1], cl_((t - T[i][0]) / (T[i + 1][0] - T[i][0]))); if (t >= T[4][0]) h = 18;
      const i = Math.floor(h), n = i >= 18 ? LEVURES[18] : mel(LEVURES[i], LEVURES[i + 1], h - i); flacon(t, v ? 0 : -7, v ? 3.35 : .1, v ? 4 : 6.4, n);
      const G = graphe({ ...(v ? { x: -4.1, y: -4.6, w: 8.9, h: 4.9 } : { x: -1.9, y: -2.7, w: 10.7, h: 5.7 }), x1: 18, y1: 720, tx: [0, 3, 6, 9, 12, 15, 18], ty: [0, 200, 400, 600], lx: _('heures', 'hours'), ly: _('quantité de levures', 'amount of yeast') });
      const z = (a, b, s, m, c, y) => { const k = vers(t, m, .6); if (k <= 0) return; const g = D.g; g.save(); g.globalAlpha = .2 * k; g.fillStyle = c; g.fillRect(D.X(G.X(a)), D.Y(G.y + G.h), (G.X(b) - G.X(a)) * D.u, G.h * D.u); g.restore(); mot(s, (G.X(a) + G.X(b)) / 2, y, { al: k, w: 700, t: v ? .34 : .4, c: ENCRE }); };
      const Y = G.y + G.h - (v ? .4 : .45); z(0, 4, _('latence', 'lag'), at(1, 1, 'lat', -.3), '#8b96a5', Y); z(4, 10, _('exponentielle', 'exponential'), at(1, 2, 'expo', -.3), '#e8a200', Y); z(10, 18, _('stationnaire', 'stationary'), at(1, 3, 'stat', -.3), '#17733d', G.Y(320));
      const P = LEVURES.map((y, x) => [x, y]); courbe(G, P, 0, h, CO.n, { w: .1 }); for (const [x, y] of P) if (x <= h + .01) point(G, x, y, CO.n, { r: .1 });
    },
    2(t) {
      const v = vb(), r = at(2, 2, 'riche', -.5), k = vers(t, r, .8), p = at(2, 2, 'pauvre', -.3), R1 = v ? [0, mel(.6, 2.2, k), 5, mel(2.3, 1.75, k)] : [mel(0, -5.2, k), -.9, mel(6.6, 4.7, k), 2.3];
      foret(t, ...R1, 1, t < r ? mel(2, 13, cl_((t - SC[2].t0 - .8) / 5)) : 13, v ? 1.35 : 1.6, 1); plaque('K = 13', R1[0], R1[1] - R1[3] - (v ? .25 : .5), { al: vers(t, at(2, 0, 'cap', -.2)), c: CO.k, t: .56, w: 750 });
      const q = vers(t, p, .6); if (q) { const R2 = v ? [0, -3.35, 5, 1.6] : [5.3, -.9, 4.7, 2.3]; foret(t, ...R2, 0, 4, v ? 1.35 : 1.6, q); plaque('K = 4', R2[0], R2[1] - R2[3] - (v ? .25 : .5), { al: q, c: CO.k, t: .56, w: 750 }); }
      const L = [[_('nourriture', 'food'), 'bouffe'], [_('eau', 'water'), 'eau'], [_('abris', 'shelter'), 'abris'], [_('place', 'space'), 'place']], d = 1 - vers(t, r - .3, .4); L.forEach(([s, m], i) => plaque(s, v ? (i % 2 ? 2.4 : -2.4) : -5.4 + i * 3.6, v ? (i < 2 ? -3.2 : -4.3) : -4 + 7.7, { al: vers(t, at(2, 1, m, -.1)) * d, t: .46, bg: '#d6efc4', c: '#174d28' }));
    },
    3(t) {
      const v = vb(), Pl = places(20, 4.4, v ? 1.55 : 2.05, 91), [x, y, rx, ry] = v ? [0, 2.7, 5.3, 2.1] : [-4.9, -.3, 5.4, 2.85]; terre('foret', x, y, rx, ry);
      const S = [[at(3, 1, 0), 1], [at(3, 2, 'demi', -1), 10], [at(3, 3, 0), 20]]; let n = 1; if (t > at(3, 1, 'un', 1)) n = mel(1, 10, vers(t, at(3, 2, 0), 1)); if (t > at(3, 3, 0)) n = mel(10, 20, vers(t, at(3, 3, 0), 1.2));
      const g = D.g; Pl.slice().sort((a, b) => b.y - a.y).forEach(p => { const X = x + p.x, Y = y + p.y - .15, k = cl_(n - p.i); g.save(); g.globalAlpha = .9 * vers(t, at(3, 1, 0, -.3)); g.strokeStyle = '#fff'; g.lineWidth = Math.max(1.3, .04 * D.u); g.setLineDash([.12 * D.u, .1 * D.u]); g.fillStyle = 'rgba(255,255,255,.28)'; g.beginPath(); g.ellipse(D.X(X), D.Y(Y), .55 * D.u, .2 * D.u, 0, 0, 7); g.fill(); g.stroke(); g.restore(); if (k > 0) bete(CH[p.i % 4], X, Y - .1, (v ? 1.05 : 1.3) * (.6 + .4 * k), { al: k, flip: p.i % 3 === 0, sy: souffle(t, p.i) }); });
      const X = v ? 0 : 6, Yb = v ? -2.65 : .1; feuille(X, Yb, v ? 10.6 : 8.6, v ? 5.7 : 6.9, 1); const h = Yb + (v ? 1.95 : 2.35), fr = vers(t, at(3, 0, 'frein', -.3));
      formule([['frac', 'dN', 'dt', ENCRE], [' = ', ENCRE], ['rN', CO.n], ...(fr > .02 ? [[' × ', ENCRE], ['frac', 'K − N', 'K', CO.k]] : [])], X, h, { t: v ? .62 : .72 });
      const q = vers(t, at(3, 1, 'libres', -.4)), m = Math.round(n), f = (20 - n) / 20; if (q > 0) { formule([['frac', '20 − ' + m, '20', CO.k], [' = ' + CHIF(Math.round((20 - m) / 20 * 100) / 100), CO.k]], X, Yb + (v ? .05 : .15), { al: q, t: v ? .62 : .72 }); const w = v ? 8.4 : 6.8, yy = Yb - (v ? 1.95 : 2.3); mot(_('places libres', 'free places'), X - w / 2, yy + .55, { al: q, a: 'left', t: .38, w: 650, c: GRIS }); jauge(X - w / 2, yy, w, .55, f, f < .03 ? CO.m : CO.v, { al: q }); }
      plaque('N = ' + m, v ? x - 3.6 : x, v ? y - ry + .35 : y - ry - .55, { al: q, t: .5, c: CO.n, w: 750 });
    },
    4(t) {
      const v = vb(), K = 1000, f = logis(20, K, .35), G = courbeS({ x1: 24, y1: 1130, tx: [0, 4, 8, 12, 16, 20, 24], ty: [0, 250, 500, 750, 1000], lx: _('années', 'years'), ly: _('nombre d’individus, N', 'number of individuals, N') });
      niveau(G, K, 'K', CO.k, { al: vers(t, SC[4].t0 + .5), dy: .3, t: .5, gauche: 1 }); const u = 24 * cl_((t - SC[4].t0 - .8) / 4.5); courbe(G, f, 0, u, CO.n, { w: .13 }); if (u < 24) point(G, u, f(u), CO.n);
      const inv = N => Math.log((K / 20 - 1) / (K / N - 1)) / .35, pente = (N, s, m, c, al) => { if (al <= 0) return; const x = inv(N), p = .35 * N * (1 - N / K), d = 1.7; const g = D.g; g.save(); g.globalAlpha = al; g.strokeStyle = c; g.lineWidth = Math.max(3, .15 * D.u); g.lineCap = 'round'; g.beginPath(); g.moveTo(D.X(G.X(x - d)), D.Y(G.Y(N - p * d))); g.lineTo(D.X(G.X(x + d)), D.Y(G.Y(N + p * d))); g.stroke(); g.restore(); point(G, x, N, c, { al, r: .16 }); plaque(s, ...m(G.X(x), G.Y(N)), { al, c, t: v ? .36 : .42, w: 700, a: 'left' }); };
      pente(80, _('peu de parents', 'few parents'), (x, y) => [x + .3, y + .75].map((q, i) => i ? q : x + (v ? -1 : -2.2)), '#6b6480', vers(t, at(4, 1, 'parents', -.3))); pente(925, _('peu de places', 'few places'), (x, y) => [x - .2, y - .85], '#6b6480', vers(t, at(4, 1, 'places', -.3)));
      const a = vers(t, at(4, 2, 'max', -.3)); pente(500, _('croissance maximale', 'highest growth'), (x, y) => [x + .55, y - .1], CO.v, a); const b = vers(t, at(4, 2, 'moitie', -.2)); if (b) { const g = D.g; g.save(); g.globalAlpha = b; g.strokeStyle = CO.v; g.setLineDash([.16 * D.u, .13 * D.u]); g.lineWidth = Math.max(1.6, .05 * D.u); g.beginPath(); g.moveTo(D.X(G.x), D.Y(G.Y(500))); g.lineTo(D.X(G.X(inv(500))), D.Y(G.Y(500))); g.stroke(); g.restore(); plaque('N = K ÷ 2', G.x + (v ? 1.6 : 2), G.Y(500) + .5, { al: b, c: CO.v, w: 700, t: v ? .36 : .42 }); }
      plaque(_('point d’inflexion', 'inflection point'), G.X(inv(500)) + .55, G.Y(500) - (v ? 1 : 1.05), { al: vers(t, at(4, 3, 'flex', -.2)), bg: '#ffd35c', t: v ? .36 : .42, a: 'left', w: 700 });
    },
    5(t) {
      const v = vb(), T = [[SC[5].t0 + .8, 1944], [at(5, 0, 1), 1957], [at(5, 1, 1), 1963], [at(5, 2, 'chute', -.6), 1963.35], [at(5, 2, 'chute', .7), 1964], [at(5, 2, 1, .4), 1966], [at(5, 3, 'aucun'), 1981]]; let a = 1944; for (let i = 0; i < T.length - 1; i++) if (t >= T[i][0]) a = mel(T[i][1], T[i + 1][1], cl_((t - T[i][0]) / (T[i + 1][0] - T[i][0])));
      const N = ILE(a), li = a < 1957 ? mel(1, .82, (a - 1944) / 13) : a < 1963 ? mel(.82, .08, dx_((a - 1957) / 6)) : .08 + .05 * cl_((a - 1970) / 11), R = v ? [0, 3.35, 4.5, 1.75] : [-5.4, .45, 4.35, 2.5]; ile(t, ...R, li, N < 1 ? 0 : 2 + N / 105, v ? 1.05 : 1.15);
      const hi = entre(t, at(5, 2, 0), at(5, 3, 0), 1); if (hi > 0) { const g = D.g; g.save(); g.fillStyle = '#fff'; for (let i = 0; i < 90; i++) { const x = R[0] + (alea(i, 71) * 2 - 1) * R[2] * 1.1, y = R[1] + R[3] * 1.3 - ((alea(i, 72) * 5 + t * (1 + alea(i, 73))) % (R[3] * 2.4)); g.globalAlpha = hi * .9; g.beginPath(); g.arc(D.X(x + .3 * Math.sin(t + i)), D.Y(y), .055 * D.u, 0, 7); g.fill(); } g.restore(); }
      const w = v ? 7.2 : 6.6, X = R[0] - w / 2, Y = v ? .3 : -3.4; mot(_('lichen', 'lichen'), X, Y + .5, { a: 'left', t: .38, w: 700, c: CO.v }); jauge(X, Y, w, .45, li, li < .25 ? CO.m : '#8aa84e');
      const G = graphe({ ...(v ? { x: -4.1, y: -4.7, w: 8.9, h: 3.5 } : { x: 1.4, y: -2.7, w: 8, h: 5.7 }), x0: 1944, x1: 1984, y1: 6600, tx: [1944, 1954, 1964, 1974, 1984], fx: String, ty: [0, 2000, 4000, 6000], lx: _('année', 'year'), ly: _('nombre de rennes', 'number of reindeer') }); courbe(G, ILE, 1944, a, CO.n, { n: 600, plein: .1 });
      for (const [x, y] of [[1944, 29], [1957, 1350], [1963, 6000], [1966, 42]]) if (a >= x) point(G, x, y, CO.n); if (a < 1981 && a > 1944) point(G, a, N, CO.m, { r: .1 });
      plaque(nb(6000), G.X(1963) - .2, G.Y(6000) - .1, { al: entre(t, at(5, 1, 1, -.2), 1e6), a: 'right', t: .4, w: 700, c: CO.n }); plaque('42', G.X(1966) + .3, G.Y(42) + .6, { al: vers(t, at(5, 2, 1)), a: 'left', t: .4, w: 700, c: CO.m }); plaque('0', G.X(1981) - .1, G.Y(0) + .6, { al: vers(t, at(5, 3, 'aucun')), t: .4, w: 700, c: CO.m });
    },
    6(t) {
      const v = vb(), G = courbeS({ x1: 30, y1: 178, tx: [0, 5, 10, 15, 20, 25, 30], lx: _('années', 'years'), ly: _('nombre d’individus', 'number of individuals') }), a = at(6, 2, 'sec', -.4), b = at(6, 2, 'pluie', -.4), Ka = u => 100 - 38 * dx_((u - 18) / 1.5) + 62 * dx_((u - 23.6) / 1.5) - 0, u = t < a ? 17 * cl_((t - SC[6].t0 - .7) / 6) : t < b ? mel(17, 23, cl_((t - a) / Math.max(1.5, b - a))) : mel(23, 30, cl_((t - b) / 3));
      const N = OSC(); const P = N.map(([x, y]) => [x, y]); courbe(G, Ka, 0, Math.max(u, .01), CO.k, { w: .055, tirets: 1, n: 300 }); mot('K', G.X(.5), G.Y(100) + .33, { c: CO.k, w: 750, t: .5, a: 'left' }); courbe(G, P, 0, u, CO.n, { w: .13 }); const i = Math.min(P.length - 1, Math.round(u / .05)); point(G, P[i][0], P[i][1], CO.n);
      plaque(_('un peu trop', 'a little too many'), G.X(6.3), G.Y(152), { al: vers(t, at(6, 0, 'depasse')), t: .4, c: CO.n, w: 700, a: 'left', vers: [G.X(4.6), G.Y(138)], trait: CO.n }); plaque(_('retard', 'delay'), G.X(v ? 8.5 : 8), G.Y(46), { al: vers(t, at(6, 1, 'retard')), t: .4, bg: '#ffd35c', w: 700, vers: [G.X(6.9), G.Y(76)] });
      plaque(_('sécheresse', 'drought'), G.X(v ? 19.6 : 20.6), G.Y(20), { al: vers(t, a + .3), t: .4, c: CO.k, w: 700 }); plaque(_('été pluvieux', 'rainy summer'), G.X(v ? 25.6 : 26), G.Y(171), { al: vers(t, b + .3), t: .4, c: CO.v, w: 700 });
    },
    bilan(t) {
      const v = vb(), K = 100, f = logis(3, K, .75), W = v ? { w: 8.6, h: 3 } : { w: 7.6, h: 4.6 }, G1 = graphe({ x: v ? -3.9 : -9.2, y: v ? 1.35 : -2.1, ...W, x1: 14, y1: 135, lx: _('temps', 'time'), ly: _('le modèle', 'the model') }), u = 14 * cl_((t - SC.bilan.t0 - .5) / 3.5);
      niveau(G1, K, 'K', CO.k, { al: vers(t, at('bilan', 0, 'kk', -.3)), t: .48 }); courbe(G1, f, 0, u, CO.n, { w: .12 }); const h = Math.log(K / 3 - 1) / .75; point(G1, h, 50, CO.v, { al: vers(t, at('bilan', 1, 'demi', -.2)), r: .17 }); plaque('K ÷ 2', G1.X(h) + .4, G1.Y(50) - .1, { al: vers(t, at('bilan', 1, 'demi', -.2)), c: CO.v, t: .42, w: 700, a: 'left' });
      const a = at('bilan', 2, 0, -.3), k = vers(t, a), G2 = graphe({ x: v ? -3.9 : 1.5, y: v ? -4.4 : -2.1, ...W, x1: 17, y1: 150, lx: _('temps', 'time'), ly: _('dans la nature', 'in nature') }, k); if (k > 0) { niveau(G2, 100, 'K', CO.k, { t: .48 }); courbe(G2, OSC(), 0, 17 * cl_((t - a - .4) / 2.4), CO.n, { w: .12 }); const q = cl_((t - at('bilan', 2, 'abime', -.5)) / 1.4); courbe(G2, x => x < 3.2 ? 4 * Math.exp(1.02 * x) : 4 * Math.exp(1.02 * 3.2) + (3 - 4 * Math.exp(1.02 * 3.2)) * dx_((x - 3.2) / .9), 0, 17 * q, CO.m, { w: .08, tirets: 1, n: 300 }); mot(_('effondrement', 'crash'), G2.X(8), G2.Y(17), { al: vers(q, .5, .3), c: CO.m, w: 700, t: .4 }); }
    }
  };
}
/* a population that reacts late to the lack of food, with a K that changes at the years 18 and 23.6 */
let OSC_; function OSC() { if (OSC_) return OSC_; const P = [], dt = .05, r = 1.02, tau = 1.15, H = []; let n = 6; const K = u => 100 - 38 * dx_((u - 18) / 1.5) + 62 * dx_((u - 23.6) / 1.5); for (let i = 0; i <= 600; i++) { const u = i * dt; P.push([u, n]); H.push(n); const r0 = H[Math.max(0, i - Math.round(tau / dt))]; n += dt * r * n * (1 - r0 / K(u)); } return OSC_ = P; }
