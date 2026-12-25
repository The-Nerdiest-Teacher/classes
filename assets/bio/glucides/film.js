B.images('glc', 'gal', 'fru', 'buche', 'patate', 'cube', 'foie', 'amy0', 'amy1', 'amy2', 'amy3', 'amy4', 'amy5', 'amy6');
charger({ pain: 'glycolyse/pain.webp', lait: 'proteines/lait.webp', muscle: 'chaine/muscle.webp' });

/* glucose between its open chain (k = 0) and its alpha ring (k = 2) */
const OUVRE = (() => {
  const A = B.ANNEAU, K0 = {}, K1 = { c1: [2.1, .55], c2: [1.35, -.62], c3: [0, -1.05], c4: [-1.45, -.75], c5: [-1.75, .55], c6: [-2.3, 1.55], o1: [3.05, .95], h1: [2.35, 1.25], o2: [1.75, -1.62], h2: [2.28, -1.75], o3: [.1, -.02], h3: [.6, .12], o4: [-1.75, -1.78], h4: [-2.28, -1.9], o5: [-.72, .95], h5: [-.45, 1.45], o6: [-1.75, 2.5], h6: [-1.2, 2.5] };
  for (let i = 1; i <= 6; i++) K0['c' + i] = [(3.5 - i) * 1.15, 0];
  const x = i => K0['c' + i][0]; Object.assign(K0, { o1: [x(1) + .85, -.72], h1: [x(1) + .7, .62], o6: [x(6) - 1.05, 0], h6: [x(6) - 1.5, -.5] }); [[2, -1], [3, 1], [4, -1], [5, -1]].forEach(([i, s]) => { K0['o' + i] = [x(i), s * 1.05]; K0['h' + i] = [x(i) - .48, s * 1.42]; });
  const K2 = { ...A, o1: [1.75, -1.02], h5: [2.25, -1.14], h1: [2.1, .5], o2: [.85, -1.9], h2: [1.35, -2.02], o3: [-.65, .02], h3: [-.15, .14], o4: [-1.75, -1.02], h4: [-2.25, -1.14], h6: [.55, 2.24] };
  return [K0, K1, K2];
})();
/* o.num(i) = opacity of the number of carbon i */
function ouvre(k, x, y, z, al, o = {}) {
  if (al < .01) return {}; const P = {}, [a, b, f] = k < 1 ? [OUVRE[0], OUVRE[1], k] : [OUVRE[1], OUVRE[2], k - 1]; for (const n in a) P[n] = [x + L(a[n][0], b[n][0], f) * z, y + L(a[n][1], b[n][1], f) * z];
  const lie = seg(k, 1.7, 2), w = .19 * z, bd = (p, q, n = 1, v = 1) => D.bond(P[p], P[q], n, al * v, w); for (let i = 1; i < 6; i++) bd('c' + i, 'c' + (i + 1)); bd('c1', 'o1', lie > .5 ? 1 : 2); bd('c1', 'h1', 1, 1 - seg(k, 1.4, 1.9)); for (const i of [2, 3, 4, 5, 6]) { bd('c' + i, 'o' + i); if (i !== 5) bd('o' + i, 'h' + i); } bd('o5', 'h5', 1, 1 - seg(k, 1.2, 1.5)); bd('o5', 'c1', 1, lie); bd('o1', 'h5', 1, lie);
  for (const i of [1, 2, 3, 4, 5, 6]) { const v = i === 1 ? 1 - seg(k, 1.4, 1.9) : 1; B.bille('H', ...P['h' + i], .25 * z, al * v, 'H'); }
  for (const i of [6, 3, 5, 4, 2, 1]) B.bille('O', ...P['o' + i], .35 * z, al, 'O'); for (const i of [6, 5, 4, 3, 2, 1]) B.bille('C', ...P['c' + i], .4 * z, al, o.num && o.num(i) > .5 ? String(i) : 'C'); return P;
}
/* fructose as a ring with five sides */
function fructose(x, y, z, al) {
  if (al < .01) return; const P = { o5: [0, .9], c2: [1.3, .15], c3: [.74, -.95], c4: [-.74, -.95], c5: [-1.3, .15], c6: [-1.3, 1.2], o6: [-.4, 1.7], c1: [2.2, -.35], o1: [2.55, -1.3], o2: [1.3, 1.2], o3: [.36, -.08], o4: [-.74, -1.95] }, H = { o6: [.5, -.1], o1: [.5, -.1], o2: [.5, .12], o3: [-.5, .06], o4: [-.5, -.12] }, q = n => [x + P[n][0] * z, y + P[n][1] * z], w = .18 * z;
  for (const [a, b, e] of [['o5', 'c5', 1], ['o5', 'c2', 1], ['c5', 'c6', 1], ['c6', 'o6', 1], ['c2', 'o2', 1], ['c4', 'o4', 1], ['c5', 'c4', 1.5], ['c2', 'c3', 1.5], ['c4', 'c3', 2.1], ['c3', 'o3', 1], ['c2', 'c1', 1], ['c1', 'o1', 1]]) D.bond(q(a), q(b), 1, al, w * e);
  for (const n in H) { const a = q(n), h = [a[0] + H[n][0] * z, a[1] + H[n][1] * z]; D.bond(a, h, 1, al, w * .8); B.bille('H', h[0], h[1], .24 * z, al, z > .9 ? 'H' : ''); } for (const n in P) B.bille(n[0].toUpperCase(), ...q(n), (n[0] === 'c' ? .38 : .34) * z, al);
}
/* a chain of alpha glucose, straight (e = 0) or wound (e = 1) around a line that starts at the middle x, y. f(i) = opacity of each sugar */
function helice(x, y, n, r, e, al, t, f = () => 1) {
  if (al < .01) return; const P = Array.from({ length: n }, (_, i) => { const a = i * Math.PI / 3 + t * .35 * e, d = L(2.4, .82, e) * r; return [x + (i - (n - 1) / 2) * d, y + 1.9 * r * e * Math.sin(a), Math.cos(a) * e, i]; });
  const O = [...P.map(p => [p[2], 0, p]), ...P.slice(1).map((p, i) => [(p[2] + P[i][2]) / 2 - .01, 1, p, P[i]])].sort((a, b) => a[0] - b[0]);
  for (const [z, k, p, q] of O) if (k) { const v = al * Math.min(f(p[3]), f(q[3])); B.ligne([p, q], '#8d1c14', .26 * r, v); B.ligne([p, q], '#e2332b', .15 * r, v); } else B.sucre('glc', p[0], p[1], r * (1 + .14 * z), al * f(p[3]));
}
/* glycogen: rays that split in two at each level. u = how much has grown (0 to 1), m = number of sugars already taken from each end, z = size */
const ARBRE = (() => { const S = []; let R = [[.55, 0], [.55, 2.094], [.55, 4.189]].map(([r, a]) => ({ a, p: [0, 0], bout: [] })), r = .5; for (const [n, k] of [[2, 3], [2, 6], [2, 12], [3, 24]]) { const ray = []; R.forEach((q, j) => { let p = q.p; for (let i = 0; i < n; i++) { const rr = r + i * .4, c = [rr * Math.cos(q.a), rr * Math.sin(q.a)]; S.push({ p: c, de: p, r: rr, k, ray: j, i, n }); p = c; } if (k < 24) for (const s of [-1, 1]) ray.push({ a: q.a + s * Math.PI / (k * 2), p }); }); r += n * .4 + .06; R = ray; } return S; })();
function glycogene(x, y, z, u, al, t, m = 0, fl = 0) {
  if (al < .01) return; const R = 4, w = .02 * Math.sin(t * .8), T = p => { const a = w * Math.hypot(...p); return [x + z * (p[0] * Math.cos(a) - p[1] * Math.sin(a)), y + z * (p[0] * Math.sin(a) + p[1] * Math.cos(a))]; };
  const la = s => s.k < 24 ? 1 : 1 - seg(m, 2 - s.i + (s.ray % 5) * .08, 2 - s.i + .3 + (s.ray % 5) * .08), v = s => seg(u * R, s.r - .35, s.r); for (const s of ARBRE) B.ligne([T(s.de), T(s.p)], '#c22a22', .10 * z, al * Math.min(v(s), la(s)));
  for (const s of ARBRE) { const g = la(s), q = T(s.p); if (g > .02) B.img('glc', q[0], q[1], .24 * z, al * v(s) * Math.min(1, g * 2)); if (s.k === 24 && g < 1) { const d = m - (2 - s.i) - (s.ray % 5) * .08, a = Math.atan2(s.p[1], s.p[0]), l = z * (s.r + .2 + d * .62); if (d < 1.6) B.img('glc', x + l * Math.cos(a), y + l * Math.sin(a), .24 * z, al * seg(d, 0, .15) * (1 - seg(d, .9, 1.6))); } }
  D.ball('#f0803c', x, y, .3 * z, al * seg(u, 0, .08)); if (fl > .01) for (const s of ARBRE) if (s.k < 24 && s.i === s.n - 1) { const q = T(s.p); D.ring(q[0], q[1], .33 * z, al * fl, GOLD, .08); }
}
/* chains of cellulose lying side by side: n sugars, lig chains, f(j) = opacity of a chain, h = opacity of the hydrogen bonds */
function cellulose(x, y, n, lig, r, al, h, f = () => 1, g = () => 1) {
  const d = 2.4 * r, e = 3.05 * r, Y = j => y + ((lig - 1) / 2 - j) * e, X = i => x + (i - (n - 1) / 2) * d;
  for (let j = 0; j < lig; j++) { const a = al * f(j); if (a < .01) continue; for (let i = 1; i < n; i++) B.pont(X(i - 1) + .8 * r, Y(j), X(i) - .8 * r, Y(j), .2 * r, a * g(i)); for (let i = 0; i < n; i++) { if (j && h > 0) B.faible([X(i) + .25 * r, Y(j) + 1.02 * r], [X(i) + .25 * r, Y(j - 1) - 1.02 * r], a * h * f(j - 1), '#4a72d8', .14 * r); } for (let i = 0; i < n; i++) B.tuile(X(i), Y(j), r, a * g(i), (i + j) % 2 ? -1 : 1); }
}

function creerFilm({ at, SC, _, LG }) {
  const T = {
    pain: at(0, 0, 'pain'), bois: at(0, 0, 'bois'), glucose: at(0, 1, 'glucose'), change: at(0, 2, 'change'),
    carb: at(1, 0, 'carbones'), oh: at(1, 0, 'oh'), co: at(1, 1, 'co'), plie: at(1, 1, 'plie'), att: at(1, 1, 'attache'), ann: at(1, 2, 'anneau'), hexa: at(1, 2, 'hexa'),
    bas: at(2, 0, 'bas'), haut: at(2, 0, 'haut'), alpha: at(2, 1, 'alpha'), beta: at(2, 1, 'beta'), gal: at(2, 2, 'gal'), fru: at(2, 2, 'fru'), iso: at(2, 2, 'iso'),
    mono: at(3, 0, 'mono'), eau: at(3, 0, 'eau'), di: at(3, 1, 'di'), glyco: at(3, 1, 'glyco'), sacch: at(3, 2, 'sacch'), l1: at(3, 2, 'l1'), lact: at(3, 2, 'lact'), m1: at(3, 2, 'm1'), malt: at(3, 2, 'malt'),
    a4: at(4, 0, 'alpha'), hel: at(4, 0, 'helice'), amid: at(4, 0, 'amidon'), foie: at(4, 1, 'foie'), glyg: at(4, 1, 'glycogene'), bra: at(4, 1, 'branches'), bout: at(4, 2, 'bout'), rapide: at(4, 2, 'rapide'),
    b5: at(5, 0, 'beta'), ret: at(5, 0, 'retourner'), droite: at(5, 0, 'droite'), hyd: at(5, 1, 'hydro'), fib: at(5, 1, 'fibres'), cel: at(5, 1, 'cellulose'), va: at(5, 2, 'va'), vb: at(5, 2, 'vb')
  };
  const AL = '#cfe0ff', BE = '#ffd9b8', NAL = _('glucose alpha', 'alpha glucose'), NBE = _('glucose bêta', 'beta glucose');
  const serre = (x, y, w, n, r, al, k = 0) => { for (let i = 1; i < n; i++) B.pont(x + (i - 1 - (n - 1) / 2) * 2.4 * r + .8 * r, y, x + (i - (n - 1) / 2) * 2.4 * r - .8 * r, y, .22 * r, al); for (let i = 0; i < n; i++) B.sucre('glc', x + (i - (n - 1) / 2) * 2.4 * r, y, r, al); };
  /* fibres: ropes made of thin chains, slightly twisted */
  const fibres = (x, y, w, h, n, al, k) => { for (let j = 0; j < n; j++) { const Y = y + ((n - 1) / 2 - j) * h / n, p = []; for (let i = 0; i <= 24; i++) p.push([x - w / 2 + w * k * i / 24, Y + .07 * h / n * Math.sin(i * .55 + j * 1.9)]); if (k < .03) continue; B.cordon(p, ['#8a5a22', j % 2 ? '#d9a55a' : '#cf9648', '#f3d3a0'], h / n * 1.05, al); for (let i = 1; i < 24; i++) if (i / 24 < k) B.ligne([[x - w / 2 + w * i / 24 - .16, Y - h / n * .32], [x - w / 2 + w * i / 24 + .16, Y + h / n * .32]], 'rgba(110,66,20,.35)', .06, al); } };

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, X = v ? 2.95 : 5.8, w = v ? 5.5 : 10.4, h = v ? 9.6 : 7.4, g = seg(t, T.glucose - 1.6, T.glucose - .9), c = seg(t, T.change - .4, T.change + .2), y1 = v ? 1.9 : 1.1, y2 = v ? -2.5 : -2.2, n = v ? 3 : 5, r = v ? .72 : .8;
      [[-X, T.pain, 'pain'], [X, T.bois, 'bois']].forEach(([x, m, n0], i) => { const al = Math.max(.2 * seg(t, s, s + .5), seg(t, m - .35, m + .2)); B.plaque(x, 0, w, h, al, 'rgba(255,255,255,.85)', .4); const yy = y1 + .06 * Math.sin(t * 1.4 + i); i ? B.img('buche', x, yy, v ? .95 : 1.45, al) : D.pic('pain', x, yy, v ? 4.3 : 6.2, al);
        for (let j = 0; j < n; j++) { const q = seg(t, T.glucose - 1.4 + j * .16, T.glucose - 1 + j * .16); if (j) B.pont(x + (j - 1 - (n - 1) / 2) * 2.4 * r + .8 * r, y2, x + (j - (n - 1) / 2) * 2.4 * r - .8 * r, y2, .22 * r, q); } for (let j = 0; j < n; j++) { const q = seg(t, T.glucose - 1.4 + j * .16, T.glucose - 1 + j * .16); B.sucre('glc', x + (j - (n - 1) / 2) * 2.4 * r, y2, r, q); if (j && c > 0) D.ring(x + (j - .5 - (n - 1) / 2) * 2.4 * r, y2, (.34 + .06 * Math.sin(t * 5)) * r * 1.4, c, GOLD, .11); }
        D.pill('glucose', x, y2 - 1.35, { al: seg(t, T.glucose - .1, T.glucose + .3), size: .46, bg: AL }); });
    },

    1(t) {
      const v = D.v, s = SC[1].t0, b1 = SC[1].beats[1].t0, a = seg(t, s, s + .5), h = seg(t, T.hexa - 1.1, T.hexa - .1), k = pas(t, 0, [[T.plie - .4, T.plie + 1.1, 1], [T.att - .5, T.att + 1, 2]]), z0 = v ? 1.13 : 1.62, z = L(L(z0, v ? 1.5 : 1.5, cl(k)), v ? 1.0 : 1.4, h), x = h * (v ? 0 : -4.8), y = L(.2, v ? -.3 : -.6, cl(k)) + (v ? 2.4 * h : 0);
      if (a < .012) return; const P = ouvre(k, x, y, z, a, { num: i => t > T.carb - .3 + i * .16 ? 1 : 0 }); const e = vu(t, T.oh - .2, b1 - .1), c = vu(t, T.co - .2, T.plie + .6);
      for (const i of [2, 3, 4, 5, 6]) D.ring((P['o' + i][0] * 1.6 + P['h' + i][0]) / 2.6, (P['o' + i][1] * 1.6 + P['h' + i][1]) / 2.6, .62 * z, a * seg(e, 0, 1) * seg(t, T.oh - .3 + i * .08, T.oh + i * .08), GOLD, .12);
      if (c > 0) D.ring((P.c1[0] + P.o1[0]) / 2, (P.c1[1] + P.o1[1]) / 2, .95 * z, a * c, GOLD, .12); D.pill(_('carbonyle', 'carbonyl'), v ? P.c1[0] - .3 : P.c1[0] + .6, P.c1[1] - (v ? 2.4 : 2.5), { al: a * vu(t, T.co - .1, T.plie), size: .5, bg: '#ffe6b8' });
      D.land((P.o5[0] + P.c1[0]) / 2, (P.o5[1] + P.c1[1]) / 2, seg(t, T.att + .9, T.att + 1.8), GOLD, 1.2); D.pill(_('six carbones', 'six carbons'), 0, v ? 3.2 : -3.2, { al: a * vu(t, T.carb, T.co - .5), size: .5, bg: '#e2e5ee' });
      const an = seg(t, T.ann - .1, T.ann + .3) * (v ? 1 : 1); D.pill(_('anneau', 'ring'), v ? -4 : x - 4, v ? 4.7 : 2.9, { al: a * an, size: .5, bg: '#ffe6b8' });
      if (h > 0) { v ? D.arrow(0, -.75, 0, -1.55, a * h, INK, .1) : D.arrow(-.3, 0, 1.4, 0, a * h, INK, .1); B.tuile(v ? 0 : 5.4, v ? -3.5 : -.4, v ? 1.35 : 2, a * h, 1); }
    },

    2(t) {
      const v = D.v, s = SC[2].t0, b1 = SC[2].beats[1].t0, b2 = SC[2].beats[2].t0, a0 = seg(t, s, s + .5) * (1 - seg(t, b1 - .1, b1 + .4)), a1 = seg(t, b1, b1 + .6) * (1 - seg(t, b2 - .2, b2 + .2)), a2 = seg(t, b2, b2 + .5);
      if (a0 > .012) { const z = v ? 1.5 : 1.55, a = pas(t, .15, [[T.bas - .7, T.bas + .1, -1], [T.haut - .7, T.haut + .1, 1]]), y = v ? -.2 : -.45, P = B.cycle(0, y, z, a0, { a, num: 1 }); D.ring(P.OH[1][0] + .2 * z, P.OH[1][1], .68 * z, a0, GOLD, .12); const e1 = vu(t, T.bas - .1, T.haut - .5), e2 = seg(t, T.haut, T.haut + .3); D.pill(_('vers le bas', 'down'), v ? 3.6 : 6.1, y - z * (v ? 2.4 : 1.02), { al: a0 * e1, size: .5, bg: AL }); D.pill(_('vers le haut', 'up'), v ? 3.6 : 6.1, y + z * (v ? 2.1 : 1.02), { al: a0 * e2, size: .5, bg: BE }); }
      if (a1 > .012) [[-1, T.alpha, NAL, AL], [1, T.beta, NBE, BE]].forEach(([q, m, n, c], i) => { const x = v ? 0 : (i ? 5.8 : -5.8), y = v ? (i ? -3.1 : 2.4) : -.15, z = v ? 1.02 : 1.36, al = a1 * Math.max(.3, seg(t, m - .5, m)), P = B.cycle(x, y, z, al, { a: q, or: ['1', seg(t, m - .1, m + .3)] }); D.pill(n, v ? -3.6 : x, v ? y - 2.05 : -3.75, { al: a1 * seg(t, m - .1, m + .3), size: .52, bg: c }); });
      if (a2 > .012) { const M = [[_('glucose', 'glucose'), 'glc', b2, AL], [_('galactose', 'galactose'), 'gal', T.gal, '#ffe9a8'], [_('fructose', 'fructose'), 'fru', T.fru, '#c9efd9']]; M.forEach(([n, im, m, c], i) => { const x = v ? [-2.9, 2.9, 0][i] : (i - 1) * 7.7, y = v ? (i < 2 ? 2.2 : -2.7) : -.1, z = v ? .86 : 1.12, al = a2 * seg(t, m - .4, m + .1); if (i < 2) B.cycle(x, y, z, al, { a: 1, c4: i ? 1 : -1, or: i ? ['4', seg(t, T.gal + .2, T.gal + .6)] : 0 }); else fructose(x - .4 * z, y + .1, z, al); D.pill(n, x + (v ? .55 : .7), y - (v ? 2.45 : 3.3), { al, size: v ? .46 : .5, bg: c }); B.sucre(im, x - (v ? 1.35 : 1.6), y - (v ? 2.45 : 3.3), v ? .46 : .55, al); }); D.pill('C₆H₁₂O₆', 0, v ? 5.25 : -3.95 + 0, { al: a2 * seg(t, T.iso - .1, T.iso + .3) * (v ? 1 : 0), size: .5, bg: '#ffe6b8' }); D.pill(_('isomères : C₆H₁₂O₆', 'isomers: C₆H₁₂O₆'), 0, 3.75, { al: a2 * seg(t, T.iso - .1, T.iso + .3) * (v ? 0 : 1), size: .5, bg: '#ffe6b8' }); }
    },

    3(t) {
      const v = D.v, s = SC[3].t0, b2 = SC[3].beats[2].t0, a = seg(t, s, s + .5) * (1 - seg(t, b2 - .1, b2 + .4)), g = seg(t, b2 + .1, b2 + .6), r = v ? 1.12 : 1.5, y = v ? .2 : .1;
      if (a > .012) { const p = pas(t, 0, [[T.eau - 1.6, T.eau - .3, .55], [T.eau - .1, T.eau + .9, 1]]), q = B.joindre(p, 0, y, r, a, { dy: v ? .9 : .6 }), m = vu(t, T.mono - .1, T.eau - 1.2), lie = seg(p, .85, 1);
        for (const x of [q.xa, q.xb]) { D.pill('monosaccharide', x + (v ? 0 : 0), y + r * 1.75, { al: a * m, size: v ? .42 : .48, bg: AL }); B.mots('C₆H₁₂O₆', x, y - r * 1.55, .5, a * (1 - seg(t, T.eau - 1.4, T.eau - .9))); }
        D.pill(_('eau', 'water'), q.W[0] + r * 1.25, q.W[1], { al: a * seg(t, T.eau - .1, T.eau + .3), size: .5, bg: '#cfe0ff' }); const gl = seg(t, T.glyco - .1, T.glyco + .3); D.ring(0, y, r * .52, a * gl, GOLD, .12); D.pill(_('liaison glycosidique', 'glycosidic bond'), 0, y - r * 1.5, { al: a * gl, size: .5, bg: '#ffe6b8' });
        D.pill('disaccharide', 0, y - r * (v ? 2.6 : 2.25), { al: a * seg(t, T.di - .1, T.di + .3) * lie, size: .54, bg: AL }); B.mots('C₁₂H₂₂O₁₁', v ? 0 : 5.6, v ? y - r * 3.4 : y, .52, a * gl); }
      if (g > 0) { const M = [[_('saccharose', 'sucrose'), 'glc', 'fru', b2, T.sacch, '#c9efd9'], [_('lactose', 'lactose'), 'gal', 'glc', T.l1, T.lact, '#ffe9a8'], [_('maltose', 'maltose'), 'glc', 'glc', T.m1, T.malt, AL]];
        M.forEach(([n, A, C, m, fin, c], i) => { const x = v ? 0 : (i - 1) * 7.8, yy = v ? (1 - i) * 3.75 : 0, al = g * Math.max(.2, seg(t, m - .2, m + .3)), w = v ? 11 : 7.3, h = v ? 3.5 : 7.4, rr = v ? .82 : 1.02; B.plaque(x, yy, w, h, al, 'rgba(255,255,255,.85)', .4); const k = seg(t, m + .2, fin + .1), xi = v ? -3.5 : x, yi = v ? yy : 1.75; i === 0 ? B.img('cube', xi, yi, v ? .95 : 1.15, al) : D.pic(i === 1 ? 'lait' : 'pain', xi, yi, i === 1 ? (v ? 1.7 : 2.1) : (v ? 3.1 : 4), al);
          B.duo(A, C, v ? 1.9 : x, v ? yy + .5 : -.95, rr, al, { e: (1 - k) * .7, coupe: k < .85 }); D.pill(n, v ? 1.9 : x, v ? yy - 1.15 : -2.85, { al: g * seg(t, fin - .1, fin + .3), size: .5, bg: c }); }); }
    },

    4(t) {
      const v = D.v, s = SC[4].t0, b1 = SC[4].beats[1].t0, b2 = SC[4].beats[2].t0, a0 = seg(t, s, s + .5) * (1 - seg(t, b1 - .2, b1 + .2)), a1 = seg(t, b1, b1 + .5) * (1 - seg(t, b2 - .1, b2 + .4)), a2 = seg(t, b2 + .1, b2 + .6);
      if (a0 > .012) { const e = seg(t, T.hel - 1.1, T.hel + .5), n = v ? 13 : 19, k = seg(t, T.amid - 1, T.amid - .3); helice(v ? 0 : L(0, 2.6, k), v ? L(0, 1.7, k) : 0, n, v ? L(.34, .84, e) : L(.5, .98, e), e, a0, t, i => seg(t, s + .3 + i * .1, s + .6 + i * .1)); D.pill(NAL, 0, v ? 4.6 : 3.5, { al: a0 * vu(t, T.a4 - .1, T.amid - .9), size: .5, bg: AL }); B.img('patate', v ? -1.9 : -8.3, v ? -3.2 : .2, v ? 1.05 : 1.3, a0 * k); D.pill(_('amidon', 'starch'), v ? 2.6 : -8.3, v ? -3.2 : -2.8, { al: a0 * seg(t, T.amid - .1, T.amid + .3), size: .56, bg: '#dff0c8' }); }
      if (a1 > .012) { const u = seg(t, T.glyg - .9, T.glyg + 1.2); B.img('foie', v ? -2.7 : -7.4, v ? 4 : 1.7, v ? .82 : 1.15, a1 * seg(t, T.foie - .5, T.foie)); D.pic('muscle', v ? 2.9 : -7.4, v ? 4 : -2.2, v ? 4 : 5.2, a1 * seg(t, T.foie + .2, T.foie + .7)); glycogene(v ? 0 : 3.4, v ? -1.7 : 0, v ? 1 : 1.0, u, a1, t, 0, seg(t, T.bra - .2, T.bra + .3)); D.pill(_('glycogène', 'glycogen'), v ? 4 : 9.6, v ? -5.2 : 3.4, { al: a1 * seg(t, T.glyg - .1, T.glyg + .3), size: .54, bg: '#dff0c8' }); }
      if (a2 > .012) { const u = Math.max(0, t - T.bout + .2), fin = SC[4].beats[2].t1 || T.rapide + 1.5, m = cl(u / Math.max(1.6, T.rapide - T.bout + .4)) * 3.1, xg = v ? 0 : 5.4, yg = v ? 1.75 : -.05, zg = v ? .84 : .8; glycogene(xg, yg, zg, 1, a2, t, m); const nb = ARBRE.filter(q => q.k === 24 && m > 2 - q.i + (q.ray % 5) * .08 + .05).length;
        const n = v ? 6 : 6, r = v ? .62 : .72, x0 = v ? -3.9 : -10.6, yy = v ? -4.1 : 0, q = Math.min(3, m); for (let i = 0; i < n; i++) { const g = i >= n - 3 ? q - (n - 1 - i) : 0, f = 1 - seg(g, .02, .12), X = x0 + i * 2.4 * r; if (i) B.pont(X - 1.6 * r, yy, X - .8 * r, yy, .2 * r, a2 * f); B.sucre('glc', X + Math.max(0, g) * 1.5 * (g > 0 ? 1 : 0), yy, r, a2 * (1 - seg(g, .5, 1))); } const libres = Math.min(3, Math.max(0, Math.floor(q - .02) + (m > .05 ? 1 : 0)));
        D.pill(_('un bout', 'one end'), v ? 0 - 2.4 : x0 + 2.5 * 2.4 * r, v ? yy + 1.15 : yy + 1.5, { al: a2 * (m > 0 ? 1 : seg(t, T.bout - .1, T.bout)), size: .46, bg: '#e2e5ee' }); D.pill(_('24 bouts', '24 ends'), v ? 4.2 : 10.2, v ? 5.1 : 3.5, { al: a2 * seg(t, T.bout - .1, T.bout + .2), size: .46, bg: '#dff0c8' });
        if (m > 0) { B.mots(_(`${libres} glucose${libres > 1 ? 's' : ''}`, `${libres} glucose`), v ? 1.9 : x0 + 2.5 * 2.4 * r, v ? yy + 1.15 : yy - 1.6, .52, a2); B.mots(_(`${nb} glucoses`, `${nb} glucose`), v ? -4 : 10.2, v ? 5.1 : -3.5, .52, a2); } }
    },

    5(t) {
      const v = D.v, s = SC[5].t0, b1 = SC[5].beats[1].t0, b2 = SC[5].beats[2].t0, a0 = seg(t, s, s + .5) * (1 - seg(t, b1 - .3, b1 + .1)), a1 = seg(t, b1 - .3, b1 + .1) * (1 - seg(t, b2 - .1, b2 + .4)), a2 = seg(t, b2 + .1, b2 + .6), n = v ? 5 : 8, r = v ? .88 : 1.08;
      if (a0 > .012) { const d = 2.4 * r, X = i => (i - (n - 1) / 2) * d, tr = t < T.ret - 1 ? 0 : seg(t, T.ret - .9, T.ret + .3), jo = seg(t, T.ret + .3, T.ret + .8), e = i => i < 2 ? 1 : seg(t, T.droite - 1.5 + (i - 2) * .22, T.droite - 1.1 + (i - 2) * .22); const dx = L(X(n / 2 - .5) - X(.5), 0, seg(t, T.droite - 1.6, T.droite - 1)), gap = (1 - jo) * .5;
        for (let i = 1; i < n; i++) B.pont(X(i - 1) + dx + .8 * r, 0, X(i) + dx - .8 * r, 0, .22 * r, a0 * (i === 1 ? jo : e(i))); for (let i = 0; i < n; i++) B.tuile(X(i) + dx + (i === 0 ? -gap : i === 1 ? gap : (1 - e(i)) * 1.5), 0, r, a0 * e(i), i === 1 ? L(1, -1, tr) : i % 2 ? -1 : 1); D.pill(NBE, 0, v ? 3.2 : 3, { al: a0 * seg(t, T.b5 - .1, T.b5 + .3), size: .5, bg: BE }); if (tr > 0 && tr < 1) D.courbe([X(1) + dx + gap + r * 1.1, r * 1.3], [X(1) + dx + gap + r * 1.1, -r * 1.3], .9, tr, a0 * bump(tr, 0, 1), GOLD, .12); D.pill(_('une chaîne droite', 'a straight chain'), 0, v ? -3 : -3, { al: a0 * seg(t, T.droite - .1, T.droite + .3), size: .5, bg: '#dff0c8' }); }
      if (a1 > .012) { const f = seg(t, T.fib - 1.1, T.fib - .2), lig = 3, rr = v ? .8 : .82, h = seg(t, T.hyd - .3, T.hyd + .4), z = 1 - f; if (z > .02) cellulose(0, 0, v ? 5 : 10, lig, rr * L(.55, 1, z), a1 * z, h, j => j === 1 ? 1 : seg(t, b1 + .1, b1 + .8)); D.pill(_('liaisons hydrogène', 'hydrogen bonds'), v ? 0 : 0, v ? 4.6 : 3.75, { al: a1 * vu(t, T.hyd - .1, T.fib - .9), size: .48, bg: '#dcefff' });
        if (f > 0) { D.pill(_('fibres', 'fibres'), v ? 0 : 3.6, v ? 4.85 : 3.5, { al: a1 * seg(t, T.fib - .1, T.fib + .3), size: .5, bg: '#f1e3cd' }); fibres(v ? 0 : 3.6, v ? 1.9 : -.2, v ? 10.4 : 14.4, v ? 4.4 : 5.2, 7, a1 * f, seg(t, T.fib - 1.1, T.fib + .8)); B.img('buche', v ? -2.2 : -8.2, v ? -2.9 : .4, v ? 1.2 : 1.3, a1 * seg(t, T.fib - .4, T.fib + .1)); D.pill(_('cellulose', 'cellulose'), v ? 3 : -8.2, v ? -2.9 : -2.5, { al: a1 * seg(t, T.cel - .1, T.cel + .3), size: .56, bg: '#dff0c8' }); } }
      if (a2 > .012) for (const i of [0, 1]) { // amylase cuts the alpha bond, the beta bond does not fit
        const x = v ? -.6 : (i ? 5.9 : -5.9), y = v ? (i ? -3.25 : 2.35) : -.9, z = v ? .72 : .98, m = i ? T.vb : T.va, al = a2 * Math.max(i ? .25 : 1, seg(t, m - 1, m - .4)), u = t - m, c = i ? 0 : seg(u, .1, .7) * (1 - seg(u, 1.6, 2.2)), cut = i ? 0 : seg(u, .8, 1.1), out = i ? 0 : seg(u, 1.8, 2.9), des = i ? L(4.1, 1.75, seg(u, -.5, .1)) + .45 * Math.abs(Math.sin(Math.max(0, u - .1) * 3)) * Math.exp(-Math.max(0, u - .1) * .7) + (u > .1 ? .25 : 0) * seg(u, .1, .5) : L(3.6, 0, seg(u, -.9, 0));
        const pose = () => { const e = 1.22 * z, o = out * 1.6 * z, h = y + des * z + out * 2.6 * z; if (cut < .5) B.pont(x - .42 * z, h, x + .42 * z, h, .2 * z, al * (1 - cut)); B.tuile(x - e - o, h, z, al * (1 - seg(out, .7, 1)), 1); B.tuile(x + e + o, h, z, al * (1 - seg(out, .7, 1)), i ? -1 : 1); };
        B.serie('amy', c, x, y, z, al); pose(); if (cut > 0) D.land(x, y + .2, seg(u, .8, 1.7), GOLD, 1.2); D.pill(i ? _('liaison bêta', 'beta bond') : _('liaison alpha', 'alpha bond'), v ? 4 : x, v ? y + .9 : -3.85, { al: a2 * seg(t, m - .1, m + .3), size: .48, bg: i ? BE : AL }); if (i) B.croix(v ? 4 : x + 4.4, v ? y - .6 : y + 2.6, .55, a2 * seg(u, .6, .9)); else B.coche(v ? 4 : x + 4.4, v ? y - .6 : y + 2.6, .55, a2 * seg(u, 1, 1.3)); }
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, M = [[_('amidon', 'starch'), at('bilan', 0, 'amidon'), '#dff0c8'], [_('glycogène', 'glycogen'), at('bilan', 0, 'glycogene'), '#ffd9b8'], [_('cellulose', 'cellulose'), at('bilan', 1, 'cellulose'), '#f1e3cd']], f = seg(t, at('bilan', 1, 'forme') - .1, at('bilan', 1, 'forme') + .4);
      M.forEach(([n, m, c], i) => { const x = v ? 0 : (i - 1) * 7.8, y = v ? (1 - i) * 3.75 : 0, al = Math.max(.25 * seg(t, s, s + .5), seg(t, m - .4, m + .1)), w = v ? 11 : 7.4, h = v ? 3.55 : 7.8; B.plaque(x, y, w, h, al, c, .4); const xm = v ? 1.6 : x, ym = v ? y : 1.15, xi = v ? -3.9 : x - 1.6, yi = v ? y + .45 : -2.6;
        if (i === 0) { helice(xm, ym, v ? 10 : 9, v ? .62 : .78, 1, al, t); B.img('patate', xi, yi, v ? .6 : .56, al); } else if (i === 1) { glycogene(xm, ym, v ? .42 : .62, 1, al, t); B.img('foie', xi, yi, v ? .5 : .5, al); } else { cellulose(xm, ym, v ? 6 : 4, v ? 2 : 3, v ? .42 : .55, al, 1); B.img('buche', xi, yi, v ? .52 : .52, al); }
        D.pill(n, v ? -3.9 : x + 1.4, v ? y - 1.2 : -2.6, { al, size: v ? .42 : .46, bg: '#ffffff' }); });
    }
  };
}
const PLANCHES = { plan: d => B.sur(d, () => { B.cycle(0, -.35, 1.45, 1, { a: -1 }); }) };
