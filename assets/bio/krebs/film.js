/* The drawings of the Krebs cycle. The molecule travels around the ring, the carriers wait beside it. */
charger({ cellule: 'chaine/cellule.webp', mito: 'chaine/mito.webp', c1: 'chaine/c1.webp', c3: 'chaine/c3.webp', c4: 'chaine/c4.webp' });
const N_ = NEUF, A_ = ANCIEN, NAD = ['NAD⁺', 'NADH'], FAD = ['FAD', 'FADH₂'], FADC = '#0a7d8c';

function creerFilm({ at, SC, _, LG }) {
  const v = () => D.v, deg = Math.PI / 180;
  /* the ring: six stops, one every 60 degrees, clockwise from the oxaloacetate */
  const anneau = () => v() ? { c: [0, 1.15], a: 3.45, b: 2.75 } : { c: [-4.6, -.3], a: 4.6, b: 2.4 };
  const lieu = (q, R = anneau()) => [R.c[0] + R.a * Math.cos(q * deg), R.c[1] + R.b * Math.sin(q * deg)];
  const NOMS = [[120, _('oxaloacétate', 'oxaloacetate'), 4], [60, 'citrate', 6], [0, _('α-cétoglutarate', 'α-ketoglutarate'), 5], [-60, 'succinyl-CoA', 4], [-120, 'succinate', 4], [-180, 'malate', 4]];
  const rail = (R, al = 1) => {
    const P = Array.from({ length: 73 }, (_, i) => lieu(i * 5, R)); D.ligne(P, '#c3cde3', .5, al); D.ligne(P, '#dfe6f4', .34, al);
    for (let i = 0; i < 6; i++) { const q = 90 - i * 60, p = lieu(q + 4, R), n = lieu(q - 4, R); D.ligne([p, n], '#93a1c4', .07, al, { fleche: 1, tete: .34 }); }
  };
  const nomStation = (i, al) => { const [q, n, c] = NOMS[i], p = lieu(q), h = [1.0, 1.0, v() ? .95 : -.95, -.95, -.95, v() ? .95 : -.95][i]; D.pill(`${n} (${c} C)`, p[0] + (v() ? 0 : [-.7, .7, .3, .7, -.7, -.2][i]), p[1] + h, { al, size: .34, w: 650, shadow: 0, bg: 'rgba(255,255,255,.82)' }); };

  /* the tray: where each product goes */
  const casier = () => v() ? { nad: [[-3.6, -3.35], [0, -3.35], [3.6, -3.35]], co2: [[-4.55, -4.8], [-2.75, -4.8]], fad: [-.35, -4.8], atp: [3.25, -4.8], z: .82, zb: .66 } : { nad: [[4.5, .8], [6.95, .8], [9.4, .8]], co2: [[4.5, 2.6], [6.7, 2.6]], fad: [4.5, -1.0], atp: [4.8, -2.8], z: .68, zb: .68 };
  const plateau = al => { const K = casier(); if (!v()) D.big(_('Un tour du cycle', 'One turn of the cycle'), 6.95, 3.75, .40, al, { w: 700 }); for (const p of K.nad) D.porteur(NAD, ...p, 0, al * .28, K.z); D.porteur(FAD, ...K.fad, 0, al * .28, K.zb, FADC); for (const p of K.co2) D.co2(...p, K.zb * 1.15, al * .22); D.atp(...K.atp, 0, 3, al * .2, K.zb * .95); };

  /* one whole turn. K = the times of the events */
  const KV = { don: at(2, 1, 'donne'), libre: at(2, 2, 'libre'), cit: at(2, 3, 'cit', -1.1), un: at(3, 1, 'un'), n1: at(3, 1, 'nad'), deux: at(3, 2, 'deux'), n2: at(3, 2, 'deux', 1.7), coa: at(4, 0, .0, -.9), casse: at(4, 1, 'casse'), atp: at(4, 2, 0), fad: at(5, 0, 'fad', .4), eau: at(5, 1, 'eau'), n3: at(5, 1, 'nad'), oaa: at(5, 2, 'oaa', -.5) };
  const vite = (a, d) => { const o = {}, k = { don: 0, libre: .09, cit: .13, un: .22, n1: .25, deux: .36, n2: .39, coa: .43, casse: .52, atp: .55, fad: .68, eau: .78, n3: .84, oaa: .90 }; for (const n in k) o[n] = a + d * k[n]; o.r = Math.max(.35, d / 16); return o; };
  function tour(t, K, o = {}) {
    const r = K.r || 1, S = (a, b) => seg(t, a, b), C = casier(), z = v() ? 1.0 : 1.08;
    /* where the molecule is */
    const q = keys(t, 120, [[K.cit, K.cit + 1.2 * r, 60], [K.un + .7 * r, K.n1 + 1.3 * r, 0], [K.deux + .7 * r, K.coa + .3 * r, -60], [K.atp + .3 * r, K.atp + 1.9 * r, -120], [K.fad + 1.6 * r, K.eau + .8 * r, -180], [K.oaa - .4 * r, K.oaa + 1.1 * r, -240]]), p = lieu(q);
    const joint = S(K.don + .1, K.don + .9 * r), s1 = S(K.un, K.un + 1.1 * r), s2 = S(K.deux, K.deux + 1.1 * r);
    /* the colours of the carbons: two new ones first, the old ones after. The last two leave */
    const n = t < K.don + .85 * r ? 4 : t < K.un ? 6 : t < K.deux ? 5 : 4, col = t < K.don + .85 * r ? [A_, A_, A_, A_] : [N_, N_, A_, A_, A_, A_].slice(0, n);
    const passe = t > K.oaa ? 1 - S(K.oaa, K.oaa + .8 * r) : 1; const teinte = c => c === N_ && passe < 1 ? melange(A_, N_, passe) : c;
    const m = S(K.eau, K.eau + .9 * r);
    /* the new acetyl */
    if (t < K.don + .9 * r) { const d = v() ? [-3.2, 5.0] : [-9.0, 3.4], b = D.placesC(6, ...lieu(120), z)[0], f = [b[0] + .1, b[1] + .3], h = S(K.don - 1.5 * r, K.don + .9 * r), w = mix(d, [f[0] - .1, f[1]], h), al = show(t, K.don - 1.7 * r); D.chaineC([N_, N_], w[0], w[1], z, al); if (al) D.bond([w[0] - .3 * z, w[1] + .1], [w[0] - .95 * z, w[1] + .25], 1, al, .15); D.coa(w[0] - 1.35 * z, w[1] + .32, z * .9, al); }
    else if (t < K.libre + 1.6 * r) { const b = D.placesC(6, ...lieu(120), z)[0], w = mix([b[0] - 1.35 * z, b[1] + .62], v() ? [-7.5, 5.4] : [-10, 4.6], S(K.libre - .1, K.libre + 1.5 * r)); D.coa(...w, z * .9, 1 - S(K.libre + .9 * r, K.libre + 1.5 * r)); }
    const P = D.chaineC(col.map(teinte), p[0], p[1], z, 1);
    /* the two carbons that leave as CO₂ */
    const sort = (T, i, c, de) => { if (t < T) return; const h = S(T, T + 2.0 * r), a = mix(de, C.co2[i], h); D.co2(a[0], a[1] + Math.sin(Math.PI * h) * .5, L(z * .95, C.zb * 1.15, h), 1, c); };
    sort(K.un, 0, A_, D.placesC(6, ...lieu(60), z)[5]); sort(K.deux, 1, A_, D.placesC(5, ...lieu(0), z)[4]);
    /* a carrier comes beside the molecule, takes two electrons and goes to the tray */
    const porte = (T, noms, dest, cote, c) => {
      const h1 = S(T - 1.3 * r, T - .2 * r), h2 = S(T + 1.0 * r, T + 2.3 * r), pl = S(T + .1 * r, T + .7 * r), a = mix(mix(dest, cote, h1), dest, h2), al = L(.28, 1, S(T - 1.3 * r, T - 1.0 * r)); if (t < T - 1.3 * r) return;
      const zp = L(c ? C.zb : C.z, .82, bump(t, T - 1.2 * r, T + 2.2 * r)); D.porteur(noms, ...a, t > T + .6 * r ? 1 : 0, 1, zp, c);
      if (t > T - .1 * r && t < T + .7 * r) for (const s of [-1, 1]) { const e = mix([p[0] + s * .15, p[1]], [a[0] - 1.12 * zp, a[1] + s * .33 * zp], pl); D.electron(e[0], e[1] + Math.sin(Math.PI * pl) * .35, 1, .95); }
    };
    const R0 = anneau(), dedans = s => [R0.c[0] + s * (v() ? .55 : 1.25), R0.c[1] - .55];
    porte(K.n1, NAD, C.nad[0], dedans(1)); porte(K.n2, NAD, C.nad[1], dedans(1)); porte(K.fad, FAD, C.fad, dedans(-1), FADC); porte(K.n3, NAD, C.nad[2], dedans(-1));
    /* the coenzyme A comes back, then leaves with its energy */
    if (t > K.coa - .9 * r && t < K.casse + 1.7 * r) { const b = P[0], w = mix(mix(v() ? [-6, -2] : [-1.0, -5], [b[0] - 1.05 * z, b[1] + .1], S(K.coa - .9 * r, K.coa + .5 * r)), v() ? [-6.5, -1.6] : [-6.2, -5.2], S(K.casse + .2 * r, K.casse + 1.6 * r)), lie = S(K.coa + .3 * r, K.coa + .6 * r) * (t < K.casse ? 1 : 0); if (lie) D.bond(b, w, 1, lie, .16); D.coa(...w, z * .9); if (lie && !o.vite) D.ring((b[0] + w[0]) / 2, (b[1] + w[1]) / 2, .5, show(t, K.riche || 1e9, K.casse)); D.land((b[0] + b[0] - 1.05 * z) / 2, b[1], (t - K.casse) / .7 / r); }
    /* ADP and phosphate become ATP */
    if (t > K.atp - 2.6 * r) { const l = lieu(-60), pl = v() ? [l[0] - 2.2, l[1] + 1.4] : [l[0] - 2.6, l[1] + 1.5], h = S(K.atp + .9 * r, K.atp + 2.4 * r), a = mix(pl, C.atp, h), k = S(K.casse + .1 * r, K.casse + 1.0 * r), al = o.vite ? show(t, K.casse - .8 * r) : show(t, K.casse - 1.4 * r), zz = C.zb * .95; if (k < 1) { const q = D.atpAt(...a, 0, zz); D.atp(...a, 0, 2, al, zz); const f = mix([q[0][0] - .9, q[0][1] - .5], q[0], k); D.shade(...f, .46 * zz, al); D.ball('P', ...f, .46 * zz, al, 'P'); } else { D.atp(...a, 0, 3, 1, zz); D.land(...D.atpAt(...a, 0, zz)[0], (t - K.casse - r) / .8 / r, BLUE, .7); } }
    if (t > K.eau - 1.3 * r && m < 1) { const w = mix(v() ? [-5.2, -1.6] : [-9.8, -3.2], lieu(-165), S(K.eau - 1.2 * r, K.eau + .5 * r)); D.eau(...w, 1.0 * z, show(t, K.eau - 1.3 * r) * (1 - m)); }
    return { p, n, P };
  }
  const cycle = (t, K, noms = 1, o = {}) => { const R = anneau(); rail(R); plateau(1); NOMS.forEach((_, i) => { const a = typeof noms === 'function' ? noms(i) : noms; if (a) nomStation(i, a); }); const e = tour(t, K, o); D.big(e.n + ' C', R.c[0], R.c[1] + (v() ? 1.05 : .95), v() ? .95 : 1.0, .9, { c: '#8e98b8', w: 750 }); return e; };
  KV.riche = at(4, 0, 'riche');
  /* a name shows when the molecule gets there */
  const vus = t => i => [show(t, at(2, 0, 'oaa')), show(t, at(2, 3, 'cit')), show(t, KV.n1 + 1.1), show(t, KV.coa + .4), show(t, KV.atp + 1.6), show(t, KV.eau + .9)][i];

  /* the mitochondrion, whole */
  const mito = (x, y, w, al = 1) => { D.shade(x, y, w * .36, al); D.pic('mito', x, y, w, al); };

  return {
    0(t) {
      const a = at(0, 0, 'coupe'), b = at(0, 1, 'reste'), c = at(0, 2, 'mito'), k = seg(t, a, a + 1.1), e = seg(t, c - 1.0, c + 1.6);
      const M = v() ? [0, -2.4, 9.6] : [5.2, -.3, 9.6], G = v() ? [0, 3.5] : [-5.6, .2], z = v() ? 1.25 : 1.3;
      mito(...M, show(t, .1, null, .8)); D.pill(_('mitochondrie', 'mitochondrion'), M[0], M[1] - M[2] * (v() ? .33 : .33), { al: show(t, .5), size: .42 });
      D.pill(_('cytosol', 'cytosol'), v() ? -4 : -9, v() ? 5.2 : 3.7, { al: show(t, .5), size: .38, bg: 'rgba(255,255,255,.7)', shadow: 0 });
      if (k < 1) D.pill('glucose (6 C)', G[0], G[1] + 1.3, { al: show(t, .4) * (1 - seg(t, a - .2, a + .3)), size: .42 });
      for (const s of [-1, 1]) {
        const base = v() ? [G[0] + s * L(.93 * z, 2.0, k), G[1] - .2 * k] : [G[0] + s * .93 * z * (1 - k), G[1] + s * 1.35 * k], arr = [M[0] + (v() ? s * 1.35 : -.4 + s * .4), M[1] + (v() ? .1 * s : s * .62)], p = mix(base, arr, e);
        D.chaineC([N_, N_, N_], p[0], p[1], L(z, .8, e), 1);
        if (!e) D.pic('halo', ...p, 5.2, show(t, b, c - 1.2) * .55);
        D.pill(_('pyruvate (3 C)', 'pyruvate (3 C)'), p[0], p[1] + (v() ? 1.15 : .95 * s), { al: show(t, a + .9, c - 1.1), size: .40 });
      }
      D.pill(_('matrice', 'matrix'), M[0] + (v() ? 0 : -.4), M[1] + (v() ? 1.35 : 1.6), { al: show(t, c + 1.1), size: .38, bg: '#fff3cf' });
    },
    1(t) {
      const co = at(1, 0, 'co2'), n = at(1, 1, 'deux'), ca = at(1, 2, 'coa'), fin = at(1, 3, 0), z = v() ? 1.12 : 1.28, O = v() ? [-.4, 1.0] : [-2.6, .3];
      const k = seg(t, co - .2, co + 1.0), f = seg(t, co + .7, co + 2.4), s = seg(t, ca, ca + 1.2), W = (x, y) => [O[0] + z * x, O[1] + z * y];
      /* pyruvate: CH₃, C=O, COO⁻. The COO⁻ straightens into CO₂ and goes away */
      const loin = v() ? [2.7, 5.6] : [8.0, 2.6], cc = mix([1.25, -.35], [2.2, -.1], k), un = mix(cc, [(loin[0] - O[0]) / z, (loin[1] - O[1]) / z], f), o1 = mix([2.25, .25], [un[0] + .95, un[1] + .2], k), o2 = mix([1.25, -1.5], [un[0] - .95, un[1] - .2], k), oo = [[o1[0] + (f && k === 1 ? 0 : 0), o1[1]], o2];
      const M = { a: [['H', -2.05, .15], ['H', -1.75, -1.05], ['H', -.85, -1.25], ['C', -1.2, -.35], ['C', 0, .30], ['O', 0, 1.45], ['C', ...un], ['O', ...oo[0]], ['O', ...oo[1]]], b: [[0, 3], [1, 3], [2, 3], [3, 4], [4, 5, 2], [6, 7, 2], [6, 8, 1 + k]] }; if (k < .25) M.b.push([4, 6]);
      D.pic('halo', ...W(.6, 0), 3 * z, bump(t, co - .7, co + .5) * .8);
      const al = show(t, SC[1].t0 - .4); D.mol(M, ...O, z, al); for (const [i, p] of [[0, [-1.2, -.35]], [1, [0, .30]], [2, un]]) D.ball(N_, ...W(...p), .40 * z, al, 'C');
      D.pill('pyruvate', ...W(-.2, v() ? 2.4 : 2.35), { al: show(t, SC[1].t0 + .3, co - .1), size: .44 });
      D.pill('CO₂', ...W(un[0], un[1] - .9), { al: show(t, co + .9), size: .42 });
      /* the carrier */
      const po = v() ? [0, -2.7] : [4.6, -1.7], h = seg(t, n - 1.6, n - .3), fuite = seg(t, ca - .6, ca + .6), pp = mix(mix(v() ? [7.5, -3.2] : [13, -2.4], po, h), v() ? [2.7, -4.6] : [8.0, -3.1], fuite), pl = seg(t, n + .1, n + .8), zc = v() ? 1.15 : 1.2;
      D.porteur(NAD, ...pp, t > n + .7 ? 1 : 0, 1, zc);
      if (t > n - .3 && t < n + .8) for (const q of [-1, 1]) { const e = mix(W(.55, .1 + q * .15), [pp[0] - 1.12 * zc, pp[1] + q * .33 * zc], pl); D.electron(e[0], e[1] + Math.sin(Math.PI * pl) * .5, show(t, n - .3), 1.25); }
      /* the coenzyme A */
      const cp = W(1.45, -.25), w = mix(v() ? [7, -.5] : [5, -5.6], cp, s); if (s > .98) D.bond(W(0, .3), cp, 1, show(t, ca + 1.15, null, .2), .17 * z); if (s > 0) D.coa(...w, z * 1.15); if (s > .98) D.ball(N_, ...W(0, .30), .40 * z, 1, 'C'); D.land(...W(.75, 0), (t - ca - 1.15) / .8);
      D.pill(_('coenzyme A', 'coenzyme A'), cp[0] + (v() ? .3 : 1.0), cp[1] - 1.35, { al: show(t, ca + 1.2, fin), size: .42 });
      D.pill(_('acétyl-CoA (2 C)', 'acetyl-CoA (2 C)'), ...W(0, 2.4), { al: show(t, fin + .4), size: .48, bg: '#fff3cf', w: 750 });
    },
    2(t) { const R = anneau(); cycle(t, KV, vus(t)); D.pill('4 C + 2 C = 6 C', R.c[0], R.c[1] - .1, { al: show(t, KV.don + 1), size: .40, bg: '#fff3cf' }); },
    3(t) {
      const e = cycle(t, KV, vus(t)), x = at(3, 3, 0), R = anneau(), a = show(t, x);
      if (a) { D.ring((e.P[0][0] + e.P[1][0]) / 2, (e.P[0][1] + e.P[1][1]) / 2, .82, a, N_); D.pill(_('arrivés à l’étape 2', 'came in at step 2'), v() ? R.c[0] - .6 : e.P[0][0] - .9, e.P[0][1] + 1.3, { al: a, size: .34, fg: '#a24f00' }); const C = casier(); D.pill(_('déjà là avant', 'already here before'), (C.co2[0][0] + C.co2[1][0]) / 2, C.co2[0][1] + (v() ? .72 : -.85), { al: a, size: .34 }); }
    },
    4(t) { const R = anneau(), l = lieu(-60); cycle(t, KV, vus(t)); D.pill(_('au niveau du|substrat', 'substrate|level'), R.c[0], R.c[1] - .35, { al: show(t, at(4, 3, 0)), size: .38, bg: '#dfe7ff' }); },
    5(t) { const l = lieu(120); D.pic('halo', ...l, 6, show(t, KV.oaa + .8, at(5, 3, 0))); cycle(t, KV, vus(t)); D.pill('H₂O', ...(v() ? [-4.7, -2.45] : [-9.9, -3.95]), { al: show(t, KV.eau - 1.0, KV.eau + .6), size: .36 }); const c = show(t, at(5, 3, 0)); if (c) { const R = anneau(), q = 120 - 360 * lin(t, at(5, 3, 0), at(5, 3, 1)); const P = Array.from({ length: 60 }, (_, i) => lieu(120 - (120 - q) * i / 59)); D.ligne(P, GOLD, .16, c, { fleche: 1, tete: .55 }); } },
    6(t) {
      const a = at(6, 0, 'tours'), s = at(6, 1, 'six'), T = [at(6, 2, 'nadh'), at(6, 2, 'fadh'), at(6, 2, 'atp')], z = v() ? .95 : 1.05, Y = v() ? 4.4 : 2.9, X = v() ? 0 : -4.9;
      /* the six carbons: two pyruvates, then six CO₂ */
      for (const g of [-1, 1]) {
        const k = lin(t, a - .3, a + 3.2), o = D.placesC(3, X + g * (v() ? 2.4 : 2.45), Y, z);
        const c = [X + g * (v() ? 2.6 : 2.45), v() ? .9 : -1.35], R = { c, a: v() ? 1.75 : 1.75, b: v() ? 1.35 : 1.5 }; rail(R, show(t, a - .8)); D.big(_('tour ', 'turn ') + (g < 0 ? 1 : 2), ...c, .42, show(t, a - .4), { c: '#6b6480' });
        const f = -t * 60 + 90; if (t > a - .8) { const p = lieu(f, R); D.pic('halo', ...p, 1.9, show(t, a - .8) * .9); D.ball(GOLD, ...p, .22, show(t, a - .8)); }
        o.forEach((p, i) => { const j = (g < 0 ? 0 : 3) + i, h = seg(t, s + j * .16, s + j * .16 + 1.0); if (i && h < .1) D.bond(o[i - 1], p, 1, 1, .16 * z); });
        o.forEach((p, i) => { const j = (g < 0 ? 0 : 3) + i, h = seg(t, s + j * .16, s + j * .16 + 1.0), q = mix(p, [X + g * (v() ? 2.55 : 2.5) + (i - 1) * 1.55, Y - .1], h); if (h < .02) { D.shade(...p, .34 * z, .8); D.ball(N_, ...p, .34 * z, 1, 'C'); } else D.co2(...q, L(.85, .68, h), 1, N_); });
        D.pill('pyruvate', X + g * 2.45, Y - 1.0, { al: show(t, SC[6].t0 + .3, s - .2), size: .36, shadow: 0 }); if (t < s) D.arrow(c[0], Y - 1.45, c[0], c[1] + 1.95, show(t, a - .6, null) * 1, '#93a1c4', .09);
      }
      /* the stock */
      const x = v() ? -4.2 : 2.6, n = (T0, N) => N * lin(t, T0 - .2, T0 + 1.0), R = [['CO₂', 6 * lin(t, s, s + 1.8), (x, y, al) => D.co2(x, y, .95, al, N_)], [_('NADH', 'NADH'), n(T[0], 8), (x, y, al) => D.porteur(NAD, x, y, 1, al, .68)], ['FADH₂', n(T[1], 2), (x, y, al) => D.porteur(FAD, x, y, 1, al, .68, FADC)], ['ATP', n(T[2], 2), (x, y, al) => D.atp(x - .1, y, 0, 3, al, .60)]];
      R.forEach(([m, k, f], i) => { const q = v() ? [i % 2 ? 1.1 : -4.1, i < 2 ? -2.35 : -4.35] : [x + .9, 2.7 - i * 1.75], al = .25 + .75 * Math.min(1, k); f(q[0], q[1], al); D.big(String(Math.floor(k + .01)), q[0] + (v() ? 2.2 : 2.5), q[1], v() ? 1.0 : 1.15, al, { w: 750 }); if (i !== 1 && i !== 2) D.big(m, q[0] + (v() ? 3.0 : 3.5), q[1], .46, v() ? 0 : al, { al: 'left' }); });
    },
    7(t) {
      const c = at(7, 1, 'chaine'), pl = at(7, 2, 'pleins'), st = at(7, 3, 'stop'), sans = at(7, 2, 0), au = at(7, 0, 'aucune');
      const R = v() ? { c: [0, 3.2], a: 2.6, b: 1.7 } : { c: [-6.3, .1], a: 2.7, b: 2.2 }, vit = t - Math.max(0, t - sans) * seg(t, sans, st) * 1; const f = -(t < sans ? t : sans + (1 - Math.exp(-(t - sans) * .55)) / .55) * 55;
      rail(R); for (let i = 0; i < 6; i++) { const p = lieu(f - i * 60, R); D.shade(...p, .3, .6); D.ball(i % 2 ? A_ : N_, ...p, .30, 1); } D.big(_('cycle|de Krebs', 'Krebs|cycle'), ...R.c, .50, 1 - .75 * show(t, st), { c: '#4a4668', note: false });
      D.croix(R.c[0], R.c[1], 1.15, show(t, st)); D.pill(_('0 O₂ utilisé', '0 O₂ used'), R.c[0], R.c[1] + (v() ? 2.45 : 3.3), { al: show(t, au, c - .3), size: .42, bg: '#fff3cf' });
      /* the chain, in the inner membrane */
      const al = show(t, c - 1.0, null, .7), Y = v() ? -3.3 : -1.2, X = v() ? 0 : 5.6, w = v() ? 5.6 : 4.9;
      D.membrane(X - w, X + w + 3, Y, { al, t: t < sans ? t : sans, trous: v() ? [[-4.5, -2.1], [-.8, .8], [2.25, 4.15]] : [[1.55, 4.2], [4.75, 6.6], [7.7, 9.7]] }); const cx = v() ? [-3.3, 0, 3.2] : [2.9, 5.7, 8.7];
      D.pic('c1', cx[0], Y + .15, 3.0, al); D.pic('c3', cx[1], Y, 2.2, al); D.pic('c4', cx[2], Y, 2.35, al); D.pill(_('chaîne de transport', 'transport chain'), X, Y - 2.05, { al, size: .42 });
      const o2 = al * (1 - seg(t, sans, sans + .8)); D.dioxygene(cx[2] + (v() ? .2 : .4), Y + 2.05 + .08 * Math.sin(t * 2), 1.15, o2); D.pill('O₂', cx[2] + (v() ? 1.75 : 1.95), Y + 2.05, { al: o2, size: .44, bg: '#ffd9d5' }); D.pill(_('plus d’O₂', 'no more O₂'), cx[2], Y + 2.05, { al: show(t, sans + .7), size: .42, bg: '#ffd9d5' });
      /* the carriers go back and forth: full to the chain, empty to the cycle. Without O₂ they all stay full */
      const A = v() ? [-1.6, 1.0] : [-3.3, 1.5], B = v() ? [-3.2, Y + 2.1] : [2.4, Y + 2.35], E = v() ? [1.4, .9] : [-3.3, -.6];
      for (let i = 0; i < 3; i++) {
        const per = 5.4, t1 = Math.min(t, pl), u = mod(t1 / per + i / 3, 1), aller_ = u < .5, k = aller_ ? seg(u, .04, .46) : 1 - seg(u, .54, .96), up = aller_ ? 1.35 : -.95, q = [L(A[0], B[0], k), L(A[1], B[1], k) + up * Math.sin(Math.PI * k)], file = v() ? [[-2.9, .55], [.6, .55], [3.9, .55]][i] : [[-1.9, 1.9], [-.2, .5], [-1.9, -.9]][i], g = seg(t, pl - .9, pl + .2), p = mix(q, file, g);
        D.porteur(NAD, ...p, aller_ || g > .3 ? 1 : 0, al, v() ? L(.74, .84, g) : L(.76, .86, g));
      }
      D.pill(_('plus de NAD⁺ libre', 'no free NAD⁺ left'), v() ? -2.2 : -.9, v() ? -.65 : 3.2, { al: show(t, pl + .5), size: .42, bg: '#ffd9d5' });
    },
    bilan(t) {
      const a = SC.bilan.t0 + .5, f = SC.bilan.t1, K = vite(a, (f - a) * .8); cycle(t, K, 1, { vite: 1 });
      const d = at('bilan', 2, 'suite'), C = casier(), al = show(t, d); if (v()) D.pill(_('NADH et FADH₂|vers la chaîne de transport', 'NADH and FADH₂|to the transport chain'), 0, .3, { al, size: .38, bg: '#c9efd9' }); else { D.arrow(6.1, -1.0, 7.0, -1.0, al, GREEN, .13); D.pill(_('vers la chaîne|de transport', 'to the|transport chain'), 9.1, -1.0, { al, size: .40, bg: '#c9efd9' }); }
    }
  };
}
