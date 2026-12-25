/* The drawing tools of the chemistry lessons: molecules in space and on paper, glassware, equations, energy diagrams, and what an activity needs.
   Loaded in every lesson of SCH4U after socle/dessin.js and outils/molecules.js, before the tools of the strand and film.js.
   Like D, everything works in units, and everything depends on the time only. Ch draws on D: for another canvas, Ch.sur(d, () => { ... }). */

Object.assign(ATOMES, { C: '#363b4c', Br: '#9c3a1e', I: '#6a2ea8', F: '#7ccf3c', Cl: '#1fa855', S: '#e8c81d', B: '#f0a58c', Si: '#c9a26b', Li: '#c266e0', Be: '#8fd06a', Ba: '#2f9e6e', Xe: '#3aa6c4', He: '#7fd7e0', Ne: '#ef7fae', Ar: '#5fb7d9', Al: '#a9b3c6', Zn: '#8d97b8', Cu: '#c9713a', Ag: '#bcc4d2', Au: '#e0b22c', Pb: '#5c6478', Ni: '#5fae7c', Mn: '#a46bd0', Cr: '#5c86c9', Cd: '#d9b43a', Sn: '#8c9aa8', Co: '#3f62c4', Pt: '#aab2bd', Hg: '#9fb0c4' });

const Ch = {
  /* ångströms: size of the balls of a model, and real size (o.compact) */
  RAYON: { H: .30, C: .45, N: .44, O: .43, F: .42, Cl: .54, Br: .58, I: .64, S: .53, P: .52, Si: .54, Xe: .6 }, VRAI: { H: 1.06, C: 1.55, N: 1.42, O: 1.38, F: 1.33, Cl: 1.68, Br: 1.80, I: 1.95, S: 1.70, P: 1.70, Na: 1.02, K: 1.38, Mg: .72, Ca: 1.0 },
  FOND: '#e9effa',
  sur(d, f) { const a = D; D = d; try { return f(); } finally { D = a; } },                     // the same tools on another canvas

  /* ================= molecules in space =================
     Ch.mol3('ethanol', x, y, { z: .9, ry: t * .5, rx: .3 }): z = units for one ångström (a C–C bond is 1.5 Å), ry turns around the vertical axis, rx tips forward, rz turns in the plane of the picture.
     M can also be a shape of your own { a: [['C', x, y, z], ...], b: [[0, 1, 2], ...] }.
     o.al = opacity, or i => opacity of atom i. o.c = { 3: '#e23b2e' } other colours, o.lettres = false or { 0: 'R' }, o.compact = true size of the real atoms, o.h = false hides the hydrogens on carbon, o.ombre = false,
     o.marque = [[2, 5], '#ffb81c'] a glow around some atoms, o.liens(i, j) = opacity of a bond. o.brume = 0: no haze on what is far.
     Gives back the place of each atom: [{ x, y, p (depth), r }], so that you can point at one. */
  mol3(M, x, y, o = {}) {
    if (typeof M === 'string') { if (!MOL[M]) { console.error('no molecule ' + M + ' in molecules.js'); return []; } M = MOL[M]; }
    const z = o.z || .9, cy = Math.cos(o.ry || 0), sy = Math.sin(o.ry || 0), cx = Math.cos(o.rx || 0), sx = Math.sin(o.rx || 0), cz = Math.cos(o.rz || 0), sz = Math.sin(o.rz || 0), Al = typeof o.al === 'function' ? o.al : () => o.al ?? 1;
    const T = ([, a, b, c]) => { let X = a * cy + c * sy, Z = -a * sy + c * cy, Y = b * cx - Z * sx; Z = b * sx + Z * cx; return [X * cz - Y * sz, X * sz + Y * cz, Z]; }, R = n => (o.compact ? this.VRAI[n] || 1.5 : (this.RAYON[n] || .5) * (o.r || 1));
    const Q = M.a.map(T), pers = q => 1 + q[2] * .018, P = Q.map((q, i) => { const s = pers(q); return { x: x + q[0] * z * s, y: y + q[1] * z * s, p: q[2], r: R(M.a[i][0]) * z * s, e: M.a[i][0] }; });
    const cache = o.h === false ? new Set(M.b.flatMap(([i, j]) => M.a[i][0] === 'C' && M.a[j][0] === 'H' ? [j] : M.a[j][0] === 'C' && M.a[i][0] === 'H' ? [i] : [])) : new Set, al = i => cache.has(i) ? 0 : cl(Al(i));
    if (!M.a.some((_, i) => al(i) > .01)) return P;
    const fond = Math.max(...Q.map(q => q[2])), creux = Math.min(...Q.map(q => q[2])), prof = Math.max(3, fond - creux), brume = o.brume ?? .34;
    const teinte = (c, p) => { const k = Math.round(cl((fond - p) / prof) * brume * 12) / 12; return k > .02 ? melange(ATOMES[c] || c, this.FOND, k) : ATOMES[c] || c; };
    if (o.ombre !== false) { let a = 0; const vus = P.filter((_, i) => al(i) > .3); if (vus.length) { const l = Math.min(...vus.map(q => q.x - q.r)), r = Math.max(...vus.map(q => q.x + q.r)), b = Math.min(...vus.map(q => q.y - q.r)), h = Math.max(...vus.map(q => q.y + q.r)); a = Math.max(...P.map((_, i) => al(i))); D.g.save(); D.pic('ombre', (l + r) / 2 + .12 * z, (b + h) / 2 - .32 * z - (h - b) * .06, (r - l) * 1.35 + .5 * z, a * L(.26, .13, cl((r - l) / 6)) * (o.liens ? 1 - .85 * seg((h - b) / (r - l), 1.05, 1.7) : 1), 0, cl(((h - b) * 1.3 + .5 * z) / ((r - l) * 1.35 + .5 * z), .2, 2)); D.g.restore(); } }
    if (o.marque) for (const i of o.marque[0]) D.ball_([P[i].x, P[i].y], P[i].r + .20 * z, o.marque[1] || GOLD, al(i) * (o.marque[2] ?? .55));
    const L_ = []; P.forEach((q, i) => { if (al(i) > .01) L_.push([q.p, () => D.ball(teinte((o.c && o.c[i]) || q.e, q.p), q.x, q.y, q.r, al(i), o.lettres === false || (o.compact && !o.lettres) ? '' : (typeof o.lettres === 'object' && o.lettres[i] != null) ? o.lettres[i] : q.e, { ts: q.e.length > 1 ? .92 : 1.12, tc: lisible((o.c && o.c[i]) || ATOMES[q.e] || GREY) })]); });
    if (!o.compact) for (const [i, j, k = 1] of M.b) {
      const a = Math.min(al(i), al(j)) * (o.liens ? o.liens(i, j) : 1); if (a < .02) continue; const A = Q[i], B = Q[j], d = [0, 1, 2].map(n => B[n] - A[n]), l = Math.hypot(...d) || 1, ri = R(M.a[i][0]) * .80, rj = R(M.a[j][0]) * .80; if (l < ri + rj) continue;
      const E = (q, u) => { const w = [0, 1, 2].map(n => q[n] + d[n] / l * u), s = pers(w); return [x + w[0] * z * s, y + w[1] * z * s]; }; L_.push([(A[2] + B[2]) / 2 - .02, () => this.liaison(E(A, ri), E(B, -rj), k, a, .17 * z * (o.w || 1), brume * cl((fond - (A[2] + B[2]) / 2) / prof))]);
    }
    L_.sort((a, b) => a[0] - b[0]); for (const [, f] of L_) f(); return P;
  },
  /* one, two or three metal rods between two points */
  liaison(p, q, n = 1, al = 1, w = .16, brume = 0) {
    if (al < .02) return; const g = D.g, l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l < .02) return; const nx = -(q[1] - p[1]) / l, ny = (q[0] - p[0]) / l, e = n === 1 ? 1 : n === 2 ? .74 : .58, s_ = ny < 0 ? -1 : 1; g.lineCap = 'butt';
    for (let i = 0; i < n; i++) { const d = (i - (n - 1) / 2) * w * (n === 2 ? 1.55 : 1.25); for (const [c, t, o] of [['#6c7288', 1, 0], ['#a7adc0', .8, .07], ['#d9dde8', .5, .15], ['#ffffff', .16, .2]]) { const k = d + s_ * w * e * o, a = D.X(p[0] + nx * k), b = D.Y(p[1] + ny * k), c_ = D.X(q[0] + nx * k), f = D.Y(q[1] + ny * k); g.globalAlpha = al; g.strokeStyle = brume > .04 ? melange(c === '#ffffff' ? '#ffffff' : c, this.FOND, Math.round(brume * 10) / 10) : c; g.lineWidth = w * e * t * D.u; g.beginPath(); g.moveTo(a, b); g.lineTo(c_, f); g.stroke(); } }
    g.globalAlpha = 1;
  },
  /* a shape on the way from M1 to M2 (same atoms, same order). k from 0 to 1. Bonds: those of M1 before the middle, those of M2 after */
  entre(M1, M2, k) { const f = m => typeof m === 'string' ? MOL[m] : m, a = f(M1), b = f(M2); return { a: a.a.map((q, i) => [k < .5 ? q[0] : b.a[i][0], L(q[1], b.a[i][1], k), L(q[2], b.a[i][2], k), L(q[3], b.a[i][3], k)]), b: k < .5 ? a.b : b.b }; },
  /* a reaction, atom by atom. A = everything before, B = everything after (shapes, see Ch.ensemble), carte = for each atom of B, its number in A (left out: same order). k from 0 to 1: the bonds that break fade,
     the atoms travel, the new bonds appear. o.casse = [0, .3], o.va = [.15, .8], o.lie = [.7, 1] set the three moments, o.arc = [atoms, dx, dy] sends some atoms the long way round. The other options are those of mol3 */
  reaction(A, B, carte, k, x, y, o = {}) {
    const a = typeof A === 'string' ? MOL[A] : A, b = typeof B === 'string' ? MOL[B] : B, N = a.a.length, de = carte || a.a.map((_, i) => i), vers = []; de.forEach((i, j) => { vers[i] = j; }); if (de.length !== N || new Set(de).size !== N || de.some((i, j) => a.a[i][0] !== b.a[j][0])) console.error('reaction: the atoms before and after do not match');
    const va = seg(k, ...(o.va || [.15, .8])), casse = 1 - seg(k, ...(o.casse || [0, .3])), lie = seg(k, ...(o.lie || [.7, 1])), cle = (i, j) => i < j ? i * 999 + j : j * 999 + i, avant = new Map(a.b.map(([i, j, n = 1]) => [cle(i, j), n])), apres = new Map(b.b.map(([i, j, n = 1]) => [cle(de[i], de[j]), n])), pas_ = o.arc ? new Set(o.arc[0]) : null, h = Math.sin(Math.PI * va);
    const M = { a: a.a.map((q, i) => { const r = b.a[vers[i]], e = pas_ && pas_.has(i) ? h : 0; return [q[0], L(q[1], r[1], va) + e * (o.arc ? o.arc[1] : 0), L(q[2], r[2], va) + e * (o.arc ? o.arc[2] : 0), L(q[3], r[3], va)]; }), b: [] };
    for (const [c, n] of avant) M.b.push([Math.floor(c / 999), c % 999, apres.has(c) && va > .5 ? apres.get(c) : n]); for (const [c, n] of apres) if (!avant.has(c)) M.b.push([Math.floor(c / 999), c % 999, n]);
    return this.mol3(M, x, y, { ...o, liens: (i, j) => { const c = cle(i, j), p = avant.has(c), q = apres.has(c); return p && q ? 1 : p ? casse : lie; } });
  },
  /* a molecule turned, moved or put together with another, as a new shape: Ch.pose('eau', { dx: 3, ry: 1 }), Ch.ensemble(A, B) */
  pose(M, o = {}) { M = typeof M === 'string' ? MOL[M] : M; const [cy, sy, cx, sx, cz, sz] = [o.ry || 0, o.rx || 0, o.rz || 0].flatMap(a => [Math.cos(a), Math.sin(a)]); return { b: M.b, a: M.a.map(([n, a, b, c]) => { const X = a * cy + c * sy, Z = -a * sy + c * cy, Y = b * cx - Z * sx; return [n, X * cz - Y * sz + (o.dx || 0), X * sz + Y * cz + (o.dy || 0), b * sx + Z * cx + (o.dz || 0)]; }) }; },
  ensemble(...M) { const a = [], b = []; for (let m of M) { m = typeof m === 'string' ? MOL[m] : m; const n = a.length; a.push(...m.a); b.push(...m.b.map(([i, j, k]) => [i + n, j + n, k])); } return { a, b }; },
  /* δ+ and δ−, and a full charge in a circle */
  delta(s, x, y, al = 1, size = .5) { D.big(s > 0 ? 'δ⁺' : 'δ⁻', x, y, size, al, { c: s > 0 ? '#1f55e0' : '#c2262e', w: 750 }); },
  charge(s, x, y, al = 1, r = .24) { if (al < .01) return; D.ball_([x, y], r, s > 0 ? '#1f55e0' : '#c2262e', al); D.ligne([[x - r * .5, y], [x + r * .5, y]], '#fff', r * .28, al); if (s > 0) D.ligne([[x, y - r * .5], [x, y + r * .5]], '#fff', r * .28, al); },
  /* a free pair seen as a soft cloud with two electrons: at (x, y), towards the angle a */
  nuage(x, y, a, al = 1, z = 1, c = '#b28df5') { if (al < .01) return; const g = D.g, X = D.X(x), Y = D.Y(y), u = D.u * z; g.save(); g.translate(X, Y); g.rotate(-a); g.globalAlpha = al * .62; const q = g.createRadialGradient(.95 * u, 0, 0, .8 * u, 0, .95 * u); q.addColorStop(0, clair(c, .45)); q.addColorStop(1, c); g.fillStyle = q; g.beginPath(); g.moveTo(.15 * u, 0); g.bezierCurveTo(.55 * u, -.85 * u, 1.55 * u, -.72 * u, 1.55 * u, 0); g.bezierCurveTo(1.55 * u, .72 * u, .55 * u, .85 * u, .15 * u, 0); g.fill(); g.restore(); g.globalAlpha = 1; for (const s of [-1, 1]) D.ball('E', x + Math.cos(a) * 1.05 * z - Math.sin(a) * s * .24 * z, y + Math.sin(a) * 1.05 * z + Math.cos(a) * s * .24 * z, .13 * z, al); },

  /* ================= formulas on paper =================
     Ch.topo('ethanol', x, y, { z: 1.2 }): skeletal formula. z = length of a bond. o.rot in radians, o.c = colour of the lines, o.k = part already drawn (0 to 1),
     o.fond = [[[1, 2], '#ffd0ca'], ...] colours a group of atoms from behind, o.num = true writes the numbers of the atoms (to prepare a lesson), o.carbones = 1 shows a dot at each hidden carbon,
     o.lettres = { 3: 'R' }, o.coins = { '1-2': 1, '1-3': -1 } bonds that come forward (1) or go back (-1). Gives back the places [[x, y], ...] */
  topo(n, x, y, o = {}) {
    const M = typeof n === 'string' ? MOL[n] : n, z = o.z || 1.2, al = o.al ?? 1, w = (o.w || .085) * Math.min(1.25, z), c = o.c || INK; if (!M || !M.f) { console.error('no flat formula for ' + n); return []; }
    const cr = Math.cos(o.rot || 0), sr = Math.sin(o.rot || 0), P = M.f.map(([, a, b]) => [x + z * (a * cr - b * sr), y + z * (a * sr + b * cr)]), N = P.length, B = M.b.filter(([i, j]) => i < N && j < N); if (al < .01) return P;
    const nom = i => o.lettres && o.lettres[i] != null ? o.lettres[i] : M.f[i][0] === 'C' && !M.f[i][4] && N > 1 ? '' : M.f[i][0], px = .60 * z * (o.ts || 1), vois = i => B.flatMap(([a, b]) => a === i ? [b] : b === i ? [a] : []);
    /* the H of an atom in the middle of a chain goes above or below it, not over the next bond */
    const debout = P.map((p, i) => { const V = vois(i); if (!(M.f[i][3] && M.f[i][0] !== 'C' && V.length === 2) || o.lettres && o.lettres[i] != null) return 0; const X = V.map(j => P[j][0] - p[0]), y = V.reduce((a, j) => a + P[j][1] - p[1], 0); return Math.min(...X) < -.3 * z && Math.max(...X) > .3 * z ? (y > 0 ? -1 : 1) : 0; });
    if (o.fond) for (const [G, q] of o.fond) { for (const i of G) if (debout[i]) D.ligne([P[i], [P[i][0], P[i][1] + debout[i] * .55 * z]], q, .82 * z, al); for (const [i, j] of B) if (G.includes(i) && G.includes(j)) D.ligne([P[i], P[j]], q, .82 * z, al); for (const i of G) D.ball_(P[i], .46 * z, q, al); }
    const k = o.k ?? 1, part = b => cl(k * B.length - b);
    B.forEach(([i, j, ordre], b) => {
      const f = part(b); if (f <= 0) return; let p = P[i], q = P[j]; const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, ux = (q[0] - p[0]) / l, uy = (q[1] - p[1]) / l, vx = -uy, vy = ux, ra = nom(i) ? .36 * z : 0, rb = nom(j) ? .36 * z : 0;
      p = [p[0] + ux * ra, p[1] + uy * ra]; q = [q[0] - ux * rb, q[1] - uy * rb]; if (f < 1) q = mix(p, q, f); const coin = o.coins && (o.coins[`${i}-${j}`] ?? null), t = (d, a = 0, e = 0) => D.ligne([[p[0] + vx * d + ux * a, p[1] + vy * d + uy * a], [q[0] + vx * d - ux * e, q[1] + vy * d - uy * e]], c, w, al);
      if (coin > 0) return D.ligne([p, [q[0] + vx * .15 * z, q[1] + vy * .15 * z], [q[0] - vx * .15 * z, q[1] - vy * .15 * z]], c, .01, al, { ferme: 1, plein: c });
      if (coin < 0) { for (let a = 0; a < 7; a++) { const m = mix(p, q, (a + .5) / 7), h = .15 * z * (a + 1) / 7; D.ligne([[m[0] + vx * h, m[1] + vy * h], [m[0] - vx * h, m[1] - vy * h]], c, w * .7, al); } return; }
      if (ordre === 1) return t(0); if (ordre === 3) { t(0); t(.15 * z, ra ? 0 : .14 * z, rb ? 0 : .14 * z); t(-.15 * z, ra ? 0 : .14 * z, rb ? 0 : .14 * z); return; }
      let cote = 0; for (const a of [i, j]) for (const e of vois(a)) if (e !== i && e !== j) cote += Math.sign(((P[e][0] - P[i][0]) * vx + (P[e][1] - P[i][1]) * vy) || 0); const seul = vois(i).length === 1 || vois(j).length === 1;
      if (seul && (nom(i) || nom(j)) || !cote && !o.carbones) { t(.08 * z); t(-.08 * z); } else { t(0); const s = Math.sign(cote) || 1; t(s * .17 * z, ra ? 0 : .15 * z, rb ? 0 : .15 * z); }
    });
    const g = D.g; P.forEach((p, i) => {
      const s = nom(i), V = vois(i), f = V.length ? Math.max(...B.map(([a, b], q) => a === i || b === i ? part(q) : 0)) : 1; if (o.carbones && !s) D.ball_(p, .10 * z, o.cc || c, al * o.carbones * f); if (o.num) D.big(String(i), p[0] + .22 * z, p[1] + .26 * z, .26 * z, al, { c: PINK, note: false });
      if (!s || f < .3) return; const libre = o.lettres && o.lettres[i] != null, h = libre ? 0 : M.f[i][3], q = M.f[i][4], H = h ? 'H' + (h > 1 ? '₀₁₂₃₄'[h] : '') : '', ch = q ? (Math.abs(q) > 1 ? '⁰¹²³'[Math.abs(q)] : '') + (q > 0 ? '⁺' : '⁻') : '', dx = V.reduce((a, j) => a + P[j][0] - p[0], 0), gauche = H && dx > .25 * z, u = px * D.u, C = (o.cl && o.cl[i]) || (M.f[i][0] === 'C' || libre ? c : sombre(ATOMES[M.f[i][0]] || c, M.f[i][0] === 'S' ? .45 : .12));
      g.globalAlpha = al * seg(f, .3, 1); g.fillStyle = C; const m = D.width(s, u, 650), X = D.X(p[0]), Y = D.Y(p[1]); D.text(s, X - m / 2, Y, u, 650); if (debout[i]) { D.text(H, X - D.width(H, u, 650) / 2, Y - debout[i] * u * .92, u, 650); if (ch) D.text(ch, X + m / 2, Y, u, 650); } else if (gauche) D.text(H + ch, X - m / 2 - D.width(H + ch, u, 650), Y, u, 650); else if (H || ch) D.text(H + ch, X + m / 2, Y, u, 650); g.globalAlpha = 1;
    });
    return P;
  },
  /* a structural formula written with letters, one string for each line. Letters stand on the even places, bonds on the odd ones: - = # | " (two upright bonds) / \
       Ch.plan(['  H H  ', '  | |  ', 'H-C-C-O-H', '  | |  ', '  H H  '], x, y, { p: .8 })
     Longer labels: o.L = { A: 'CH₃', B: 'CH₂' }. o.p = distance between two places, or [across, up]. o.c = { O: '#e23b2e' } by letter or { 4: ... } by number (atoms are counted line by line).
     o.al(i) = opacity of each atom, o.fond = [[[3, 4], '#ffd0ca']]. Gives back [[x, y], ...] */
  plan(T, x, y, o = {}) {
    const [p, h] = Array.isArray(o.p) ? o.p : [o.p || .8, o.p || .8], W = Math.max(...T.map(s => s.length)), A = [], id = {}, size = o.size || Math.min(p, h) * .92, tout = typeof o.al === 'number' ? o.al : 1, al = i => tout * (typeof o.al === 'function' ? o.al(i) : 1);
    const at_ = (c, r) => [x + (c - (W - 1) / 2) * p, y - (r - (T.length - 1) / 2) * h]; T.forEach((s, r) => [...s].forEach((c, i) => { if (c !== ' ' && !(r % 2 === 0 ? i % 2 : 1) && !'-=#|"/\\'.includes(c)) { id[r + ',' + i] = A.length; A.push([c, ...at_(i, r)]); } }));
    const lab = c => (o.L && o.L[c]) || c, demi = c => Math.max(.30 * size, D.width(lab(c), size * D.u, 650) / D.u / 2 + .06 * size), w = o.w || size * .10, enc = o.encre || INK;
    if (o.fond) for (const [G, q] of o.fond) for (const i of G) { D.ball_([A[i][1], A[i][2]], size * .78, q, al(i)); for (const j of G) if (j > i && Math.hypot(A[i][1] - A[j][1], A[i][2] - A[j][2]) < 2.95 * Math.max(p, h)) D.ligne([[A[i][1], A[i][2]], [A[j][1], A[j][2]]], q, size * 1.56, al(i)); }
    T.forEach((s, r) => [...s].forEach((c, i) => {
      const k = '-=#|"/\\'.indexOf(c); if (k < 0) return; const [dc, dr] = k < 3 ? [1, 0] : k < 5 ? [0, 1] : k === 5 ? [1, -1] : [1, 1], a = id[(r - dr) + ',' + (i - dc)], b = id[(r + dr) + ',' + (i + dc)]; if (a == null || b == null) return console.error(`plan: the bond ${c} at line ${r}, place ${i} has no atom at one end`);
      const P = A[a], Q = A[b], l = Math.hypot(Q[1] - P[1], Q[2] - P[2]), ux = (Q[1] - P[1]) / l, uy = (Q[2] - P[2]) / l, ra = Math.abs(ux) > .5 ? demi(P[0]) : .50 * size, rb = Math.abs(ux) > .5 ? demi(Q[0]) : .50 * size, n = c === '=' || c === '"' ? 2 : c === '#' ? 3 : 1, m = Math.min(al(a), al(b)) * (o.liens ? o.liens(a, b) : 1);
      for (let q = 0; q < n; q++) { const d = (q - (n - 1) / 2) * size * (n === 3 ? .19 : .24); D.ligne([[P[1] + ux * ra - uy * d, P[2] + uy * ra + ux * d], [Q[1] - ux * rb - uy * d, Q[2] - uy * rb + ux * d]], enc, w, m); } }));
    A.forEach(([c, a, b], i) => { const C = (o.c && (o.c[i] || o.c[c])) || (ATOMES[c] && !'CH'.includes(c) && !(o.L && o.L[c]) ? sombre(ATOMES[c], c === 'S' ? .45 : .12) : enc); if (al(i) > .01) { const g = D.g; g.globalAlpha = al(i); g.fillStyle = C; D.text(lab(c), D.X(a), D.Y(b), size * D.u, 650, 'center'); g.globalAlpha = 1; } });
    return A.map(([, a, b]) => [a, b]);
  },
  /* two dots: a free pair next to a letter of a formula. a = side (radians) */
  doublet([x, y], a, al = 1, size = .75, c = VIOLET, n = 2) { if (al < .01) return; const d = size * .66, e = size * .17, X = x + Math.cos(a) * d, Y = y + Math.sin(a) * d; for (const s of n === 1 ? [0] : [-1, 1]) D.ball_([X - Math.sin(a) * s * e, Y + Math.cos(a) * s * e], size * .095, c, al); },

  /* ================= equations =================
     Ch.eq('N₂ + 3 H₂ ⇌ 2 NH₃', x, y, .6): the arrow is drawn, a line that is too long is cut at the arrow, or made smaller. o.c = { 'NH₃': GREEN }, o.larg = width allowed, o.barre = ['e⁻'] crossed out, o.dessus = words above the arrow, o.al(i) = opacity of the word number i.
     Gives back { 'NH₃': [x, y, half width], ... } */
  eq(s, x, y, size = .6, al = 1, o = {}) {
    const b = D.bords, larg = o.larg || (Math.min(b.r - x, x - b.l) * 2 - .5), F = '→⇌↔', lu = {}; let lignes = [s.split(' ')]; const l_ = (q, e) => q.reduce((a, m, i) => a + (F.includes(m) ? 2.12 * e : D.width(m, e * D.u, 650) / D.u) + (i ? .30 * e : 0), 0);
    if (o.lignes) lignes = o.lignes.map(q => q.split(' ')); else if (l_(lignes[0], size) > larg * 1.12 && /[→⇌]/.test(s)) { const i = lignes[0].findIndex(m => F.includes(m)); lignes = [lignes[0].slice(0, i), lignes[0].slice(i)]; }
    const e = Math.min(size, ...lignes.map(q => size * larg / l_(q, size))), pas = e * 1.65; let n = 0;
    lignes.forEach((q, r) => { let X = x - l_(q, e) / 2; const Y = y + ((lignes.length - 1) / 2 - r) * pas; for (const m of q) { const a = al * (o.al ? o.al(n) : 1); n++; if (F.includes(m)) { this.fleche(X + .15 * e, X + 1.85 * e, Y, m, a, e * .085); if (o.dessus) D.big(o.dessus, X + e, Y + e * .78, e * .52, a, { w: 600 }); X += 2.42 * e; continue; } const w = D.width(m, e * D.u, 650) / D.u, C = (o.c && o.c[m]) || INK; D.big(m, X + w / 2, Y, e, a, { c: C, w: 650, note: false }); if (o.barre && o.barre.includes(m)) D.ligne([[X - .05, Y - e * .35], [X + w + .05, Y + e * .35]], RED, e * .09, a); if (!lu[m]) lu[m] = [X + w / 2, Y, w / 2]; X += w + .30 * e; }
      if (al > .5) D.boites.push({ s: 'eq ' + s, m: 1, x: D.X(x) - l_(q, e) / 2 * D.u, y: D.Y(Y) - e * D.u * .55, w: l_(q, e) * D.u, h: e * D.u * 1.1, px: e * D.u }); }); return lu;
  },
  fleche(x0, x1, y, sorte = '→', al = 1, w = .05, c = INK) { if (al < .01) return; if (sorte === '⇌') { const d = w * 2.1, t = w * 4.4; for (const s of [1, -1]) { const [a, b] = s > 0 ? [x0, x1] : [x1, x0]; D.ligne([[a, y + s * d], [b, y + s * d], [b - s * t, y + s * (d + t * .75)]], c, w, al); } } else { D.ligne([[x0, y], [x1, y]], c, w, al, { fleche: 1, tete: w * 5 }); if (sorte === '↔') D.ligne([[x1, y], [x0, y]], c, w, al, { fleche: 1, tete: w * 5 }); } },
  /* a fraction with words before and after: Ch.frac('[NH₃]²', '[N₂] [H₂]³', x, y, .6, 1, { avant: 'K~c~ =', apres: '= 0,50' }). The bar is at the height y; x = middle of the whole */
  frac(haut, bas, x, y, size = .6, al = 1, o = {}) {
    if (al < .01) return; const l = s => s ? D.width(s, size * D.u, o.w || 650) / D.u : 0, B = Math.max(l(haut), l(bas)) + .25 * size, a = l(o.avant), z = l(o.apres), e = .32 * size, T = B + (a ? a + e : 0) + (z ? z + e : 0); let X = x - T / 2; const k = { w: o.w || 650, note: false };
    if (a) { D.big(o.avant, X + a / 2, y, size, al, { ...k, c: o.c }); X += a + e; } D.big(haut, X + B / 2, y + .72 * size, size, al, { ...k, c: o.ch }); D.ligne([[X, y], [X + B, y]], o.c || INK, .075 * size, al); D.big(bas, X + B / 2, y - .74 * size, size, al, { ...k, c: o.cb }); X += B + e; if (z) D.big(o.apres, X + z / 2, y, size, al, { ...k, c: o.c });
    if (al > .5) D.boites.push({ s: 'frac ' + haut, m: 1, x: D.X(x - T / 2), y: D.Y(y + 1.3 * size), w: T * D.u, h: 2.6 * size * D.u, px: size * D.u }); return T;
  },
  nombre(v, d = 1) { const s = v.toFixed(d).replace('-', '−'); return LG === 'en' ? s : s.replace('.', ','); },     // 7,4 or 7.4

  /* ================= glassware =================
     Ch.verre('becher', x, y, h, { niveau: .6, couleur: '#5fb3ee' }): (x, y) = middle of the foot, h = height. Kinds: becher, erlen, ballon, eprouvette, cylindre, fiole, flacon.
     o.niveau = part of the height filled, o.couleur, o.opaque (0 to 1, .55), o.dans(P, w) draws in the liquid: P(a, b) = place with a from -1 (left) to 1 (right) and b from 0 (bottom) to 1 (surface).
     o.sur(P) draws in the empty part, o.grad = number of marks, o.surface = another colour for the top of the liquid, o.bulles = t makes bubbles rise, o.nb = how many, o.bouchon = 1. Gives back { x, y: height of the surface, r: half width there, haut: top } */
  PROFIL: {
    becher: [q => .40 - .05 * (1 - Math.sqrt(1 - (1 - cl(q / .07)) ** 2)) + (q > .96 ? .02 * (q - .96) / .04 : 0), .18], cylindre: [q => .105, .16], eprouvette: [q => .088 * Math.sqrt(1 - (1 - cl(q / .088)) ** 2) + (q > .97 ? .012 : 0), .10],
    erlen: [q => q < .06 ? .40 - .05 * (1 - Math.sqrt(1 - (1 - q / .06) ** 2)) : q < .70 ? L(.40, .135, ((q - .06) / .64) ** 1.02) : q > .95 ? .155 : .135, .18], ballon: [q => q < .62 ? Math.max(q > .5 ? .085 : 0, .325 * Math.sqrt(Math.max(0, 1 - ((q - .325) / .325) ** 2))) : q > .95 ? .105 : .085, .12],
    fiole: [q => q < .06 ? .24 - .04 * (1 - Math.sqrt(1 - (1 - q / .06) ** 2)) : q < .46 ? .055 + .185 * Math.cos(cl((q - .06) / .40) * Math.PI / 2) ** .8 : q > .96 ? .075 : .055, .16], flacon: [q => q < .05 ? .28 - .04 * (1 - Math.sqrt(1 - (1 - q / .05) ** 2)) : q < .66 ? .28 : q < .78 ? L(.28, .13, ez((q - .66) / .12)) : .13, .16]
  },
  verre(n, x, y, h, o = {}) {
    const [f, e] = this.PROFIL[n], al = o.al ?? 1, g = D.g, u = D.u, N = 46, nv = cl(o.niveau ?? 0, 0, 1), r = q => f(q) * h * (o.larg || 1), bas = r(.0) > .03 * h, S = { x, y: y + nv * h, r: r(nv), haut: y + h, rh: r(1) }; if (al < .01) return S;
    const ell = (q, k = e) => [r(q) * u, r(q) * u * k], corps = (a, b) => { g.moveTo(D.X(x - r(b)), D.Y(y + b * h)); for (let i = N; i >= 0; i--) { const q = L(a, b, i / N); g.lineTo(D.X(x - r(q)), D.Y(y + q * h)); } if (a === 0 && bas) g.ellipse(D.X(x), D.Y(y), ...ell(0), 0, Math.PI, 0, true); for (let i = 0; i <= N; i++) { const q = L(a, b, i / N); g.lineTo(D.X(x + r(q)), D.Y(y + q * h)); } };
    D.pic('ombre', x + .04 * h, y - .02 * h, Math.max(r(.03), r(.3)) * 2.9, al * .30, 0, .20);
    g.save(); g.globalAlpha = al * .30; g.fillStyle = '#ffffff'; g.beginPath(); corps(0, 1); g.closePath(); g.fill(); g.restore();
    g.save(); g.globalAlpha = al * .5; g.strokeStyle = '#8a98b5'; g.lineWidth = Math.max(1, .030 * u); g.beginPath(); g.ellipse(D.X(x), D.Y(y + h), ...ell(1), 0, Math.PI, 2 * Math.PI); g.stroke(); g.restore();   // back of the rim
    if (o.sur) { g.save(); g.beginPath(); corps(nv, 1); g.closePath(); g.clip(); o.sur((a, b) => { const q = L(nv, 1, b); return [x + a * r(q) * .9, y + q * h]; }); g.restore(); g.globalAlpha = 1; }
    if (nv > .004) {
      const c = o.couleur || '#7cc3f2', op = o.opaque ?? .55, P = (a, b) => { const q = nv * cl(b); return [x + a * Math.max(.02, r(Math.max(.02, q)) - .02 * h), y + q * h]; };
      const rempli = () => { g.beginPath(); corps(0, nv); g.ellipse(D.X(x), D.Y(y + nv * h), ...ell(nv), 0, 0, Math.PI, true); g.closePath(); };
      g.save(); g.globalAlpha = al * op; const d = g.createLinearGradient(D.X(x - r(nv * .4)), 0, D.X(x + r(nv * .4)), 0); d.addColorStop(0, sombre(c, .10)); d.addColorStop(.28, clair(c, .22)); d.addColorStop(.7, c); d.addColorStop(1, sombre(c, .18)); g.fillStyle = d; rempli(); g.fill(); g.restore();
      if (o.dans || o.bulles != null) { g.save(); rempli(); g.clip(); if (o.bulles != null) for (let i = 0; i < (o.nb || 14); i++) { const b = mod(o.bulles * (.22 + .2 * hasard(i + 2)) + hasard(i + 5), 1), p = P((hasard(i + 9) - .5) * 1.7 + .06 * Math.sin(b * 14 + i), b); this.bulle(p[0], p[1], (.05 + .06 * hasard(i)) * (o.tb || 1), al * bump(b, -.05, 1.02)); } if (o.dans) o.dans(P, r(nv * .5)); g.restore(); g.globalAlpha = 1; }
      g.save(); g.globalAlpha = al * Math.min(1, op + .15); g.fillStyle = clair(o.surface || c, .38); g.beginPath(); g.ellipse(D.X(x), D.Y(y + nv * h), ...ell(nv), 0, 0, 7); g.fill(); g.globalAlpha = al * .6; g.strokeStyle = sombre(c, .12); g.lineWidth = Math.max(.8, .018 * u); g.stroke(); g.restore();
    }
    if (o.grad) for (let i = 1; i <= o.grad; i++) { const q = i / (o.grad + 1), a = Math.PI * .16; D.ligne(Array.from({ length: 6 }, (_, k) => { const b = Math.PI * 1.5 + a + k * .07 * (i % 5 ? 1 : 1.7); return [x + Math.cos(b) * r(q), y + q * h + Math.sin(b) * r(q) * e]; }), '#7d8aa6', .022, al * .8); }
    g.save(); g.globalAlpha = al * .75; g.strokeStyle = '#7f8dab'; g.lineJoin = 'round'; g.lineWidth = Math.max(1.2, .042 * u); g.beginPath(); corps(0, 1); g.stroke(); g.beginPath(); g.ellipse(D.X(x), D.Y(y + h), ...ell(1), 0, 0, Math.PI); g.stroke();
    g.lineCap = 'round'; for (const [s, a, b, w, m] of [[-.80, .10, .90, .075, .75], [.86, .16, .84, .035, .55]]) { g.globalAlpha = al * m; g.strokeStyle = '#fff'; g.lineWidth = w * u * Math.min(1, r(.3) * 1.1); g.beginPath(); for (let i = 0; i <= 24; i++) { const q = L(a, b, i / 24); g[i ? 'lineTo' : 'moveTo'](D.X(x + s * r(q)), D.Y(y + q * h)); } g.stroke(); } g.restore();
    if (o.bouchon) { const w = r(1); D.plaque(x, y + h + .035 * h, w * 2.1, .13 * h, '#9a6a42', al * o.bouchon, .04 * h); D.plaque(x, y + h + .075 * h, w * 2.3, .045 * h, '#b98355', al * o.bouchon, .02 * h); }
    return S;
  },
  bulle(x, y, r, al = 1) { if (al < .02) return; const g = D.g; g.globalAlpha = al * .55; g.fillStyle = '#fff'; g.beginPath(); g.arc(D.X(x), D.Y(y), r * D.u, 0, 7); g.fill(); g.globalAlpha = al * .8; g.strokeStyle = '#8fb1d6'; g.lineWidth = Math.max(.7, r * .22 * D.u); g.stroke(); g.globalAlpha = 1; },
  goutte(x, y, r, c = '#5fb3ee', al = 1) { if (al < .01) return; const g = D.g, X = D.X(x), Y = D.Y(y), R = r * D.u; g.globalAlpha = al; const q = g.createRadialGradient(X - R * .3, Y - R * .1, 0, X, Y, R * 1.3); q.addColorStop(0, clair(c, .7)); q.addColorStop(.5, c); q.addColorStop(1, sombre(c, .2)); g.fillStyle = q; g.beginPath(); g.moveTo(X, Y - R * 2.1); g.bezierCurveTo(X + R * .35, Y - R * 1.1, X + R, Y - R * .55, X + R, Y + R * .1); g.arc(X, Y + R * .1, R, 0, Math.PI); g.bezierCurveTo(X - R, Y - R * .55, X - R * .35, Y - R * 1.1, X, Y - R * 2.1); g.fill(); g.globalAlpha = 1; },
  /* (x, y) = tip, h = height, niveau = part of the tube that is full, goutte = 0 to 1: a drop falls by o.chute units */
  burette(x, y, h, niveau = .9, o = {}) { const al = o.al ?? 1, c = o.couleur || '#7cc3f2', w = .042 * h, b = y + .2 * h, g = D.g; if (al < .01) return; D.ligne([[x, y], [x, b]], '#7f8dab', w * .62, al * .75); D.ligne([[x, y + .01], [x, b]], '#e8eef8', w * .38, al); if (niveau > 0) D.ligne([[x, y + .01], [x, b]], c, w * .26, al * .8); D.plaque(x, (b + y + h) / 2, w * 2, h * .8, 'rgba(255,255,255,.42)', al, w * .5); const top = y + h * .97, n = L(b + w * .4, top, niveau); if (niveau > .005) { D.plaque(x, (b + n) / 2, w * 1.8, n - b, c, al * .62, w * .45); D.plaque(x, n, w * 1.8, w * .28, clair(c, .4), al * .9, w * .14); }
    for (let i = 0; i <= 25; i++) { const q = L(b + w, top, i / 25); D.ligne([[x + w * (i % 5 ? .45 : .05), q], [x + w * .95, q]], '#5f6d8a', .018, al * .85); } D.cadreFin(x, (b + y + h) / 2, w * 2, h * .8, al * .8); D.plaque(x, y + .15 * h, w * 2.6, w * 1.5, '#dfe5f0', al, w * .3); D.plaque(x + w * 1.9, y + .15 * h, w * 2.0, w * .75, o.ouvert ? '#2f9e6e' : '#d8483c', al, w * .3); if (o.goutte > 0 && o.goutte < 1) { const k = o.goutte; this.goutte(x, k < .45 ? y - .10 : y - .10 - (o.chute || 1.4) * ((k - .45) / .55) ** 2, .085 * Math.min(1, k / .4) * (o.tg || 1), c, al); } return [x, n]; },
  thermometre(x, y, h, k, o = {}) { const al = o.al ?? 1, w = (o.w || .055) * h; if (al < .01) return; for (const [c, q] of [['#8895b2', 1], ['#f7f9fd', .78]]) { D.ligne([[x, y], [x, y + h]], c, w * q, al); D.ball_([x, y], w * (q === 1 ? .98 : .86), c, al); } const c = o.couleur || '#d8322a'; D.ball(c, x, y, w * .74, al); D.ligne([[x, y], [x, y + .10 * h + .84 * h * cl(k)]], c, w * .30, al); for (let i = 0; i <= 10; i++) { const q = y + .14 * h + .8 * h * i / 10; D.ligne([[x + w * .12, q], [x + w * (i % 5 ? .30 : .38), q]], '#5f6d8a', .02, al * .9); } },
  flamme(x, y, h, t, al = 1, bleu = false) { if (al < .01) return; const g = D.g; for (const [k, c0, c1, d] of bleu ? [[1, 'rgba(70,130,255,.75)', 'rgba(120,190,255,.05)', 0], [.55, 'rgba(200,235,255,.95)', 'rgba(90,160,255,.4)', 1]] : [[1, 'rgba(255,120,20,.95)', 'rgba(255,70,20,.15)', 0], [.68, 'rgba(255,190,40,.98)', 'rgba(255,140,30,.5)', 1], [.36, 'rgba(255,250,215,1)', 'rgba(255,225,110,.9)', 2]]) { const H = h * k * (1 + .06 * Math.sin(t * 9 + d * 2) + .04 * Math.sin(t * 15.3 + d)), w = H * .30, s = .10 * H * Math.sin(t * 6.1 + d); g.globalAlpha = al; const q = g.createLinearGradient(0, D.Y(y), 0, D.Y(y + H)); q.addColorStop(0, c0); q.addColorStop(1, c1); g.fillStyle = q; g.beginPath(); g.moveTo(D.X(x), D.Y(y - .02 * h)); g.bezierCurveTo(D.X(x - w * 1.45), D.Y(y + .06 * H), D.X(x - w * .95), D.Y(y + .55 * H), D.X(x + s), D.Y(y + H)); g.bezierCurveTo(D.X(x + w * .95), D.Y(y + .55 * H), D.X(x + w * 1.45), D.Y(y + .06 * H), D.X(x), D.Y(y - .02 * h)); g.fill(); } g.globalAlpha = 1; },
  /* a hot plate: k = 0 cold, 1 red hot. (x, y) = middle of its top */
  rechaud(x, y, w, k = 0, al = 1) { if (al < .01) return; D.pic('ombre', x, y - w * .24, w * 1.5, al * .4, 0, .2); D.plaque(x, y - w * .13, w, w * .2, '#e6eaf2', al, w * .03); D.plaque(x, y - w * .205, w, w * .05, '#c6cddb', al, w * .025); D.plaque(x, y - w * .02, w * .92, w * .045, melange('#5b6376', '#ff4a26', cl(k)), al, w * .02); if (k > .05) D.pic('halo', x, y + .02, w * 1.1, al * k * .5, 0, .25); for (const s of [-1, 1]) { D.ball('#8b95aa', x + s * w * .3, y - w * .13, w * .04, al); } D.ball_([x, y - w * .13], w * .016, k > .05 ? '#ff4a26' : '#9aa5bb', al); },
  /* a scale with its number. (x, y) = middle of the pan */
  balance(x, y, w, texte, al = 1) { if (al < .01) return; D.pic('ombre', x, y - w * .33, w * 1.5, al * .4, 0, .2); D.plaque(x, y - w * .19, w * .9, w * .27, '#dde3ee', al, w * .05); D.plaque(x, y - w * .035, w * .16, w * .05, '#aeb7c9', al, .02); D.plaque(x, y, w, w * .04, '#c3cbda', al, w * .02); D.plaque(x, y - w * .19, w * .6, w * .15, '#1d2b2a', al, w * .02); D.big(texte, x, y - w * .19, w * .105, al, { c: '#8df0b4', w: 650, note: false }); },

  /* ================= particles =================
     A particle that flies straight and bounces on the walls. Ch.vol(i, t, w, h, v) = [x, y] around (0, 0) in a box w x h, v = units per second. It has no memory: any moment can be asked */
  vol(i, t, w, h, v = 1) { const a = hasard(i * 3 + 1) * 6.2832, tri = (p, l) => { const m = mod(p, 2 * l); return (m < l ? m : 2 * l - m) - l / 2; }; return [tri(hasard(i * 3 + 2) * 2 * w + Math.cos(a) * v * t, w), tri(hasard(i * 3 + 3) * 2 * h + Math.sin(a) * v * t, h)]; },
  /* a particle of a liquid: it stays near its place and wanders. a = how far */
  errer(i, t, a = .3) { return [a * (Math.sin(t * (.7 + hasard(i) * .5) + i * 2.1) + .5 * Math.sin(t * 1.9 + i * 4.7)) * .7, a * (Math.cos(t * (.8 + hasard(i + 40) * .5) + i * 1.3) + .5 * Math.sin(t * 2.3 + i * 3.1)) * .7]; },
  ion(n, x, y, r, al = 1, c) { const base = n.replace(/[⁰¹²³⁴-⁹⁺⁻₀-₉]/g, ''); D.ball(c || ATOMES[base] || GREY, x, y, r, al, n, { ts: n.length > 3 ? .62 : n.length > 2 ? .74 : .86, tc: lisible(c || ATOMES[base] || GREY) }); },
  boite(x, y, w, h, al = 1, c = '#ffffff') { D.plaque(x, y, w, h, c === '#ffffff' ? 'rgba(255,255,255,.55)' : c, al, .25); D.cadreFin(x, y, w, h, al); },     // a closed box for a gas

  /* ================= energy =================
     const E = Ch.profil({ x, y, w, h, S: [[0, .35], [.18, .35], [.5, .9], [.82, .15], [1, .15]] }): S = energies (0 to 1) along the way, joined by soft curves. (x, y) = middle.
     E.axes(al, 'Énergie', 'Avancement'), E.trace(k, colour), E.P(u) = place of the point u of the curve, E.Y(e) = height of an energy, E.X(u), E.pointille(e, u0, u1) */
  profil(o) {
    const S = o.S, e = u => { for (let i = 1; i < S.length; i++) if (u <= S[i][0]) return L(S[i - 1][1], S[i][1], (1 - Math.cos(Math.PI * cl((u - S[i - 1][0]) / (S[i][0] - S[i - 1][0])))) / 2); return S[S.length - 1][1]; }, X = u => o.x + (u - .5) * o.w, Y = v => o.y + (v - .5) * o.h, P = u => [X(u), Y(e(u))];
    return { P, X, Y, e, axes(al = 1, yt = LG === 'en' ? 'Potential energy' : 'Énergie potentielle', xt = LG === 'en' ? 'Progress of the reaction' : 'Avancement de la réaction') { D.arrow(X(0) - .15, Y(0), X(0) - .15, Y(1) + .1, al, INK, .07); D.arrow(X(0) - .15, Y(0), X(1) + .1, Y(0), al, INK, .07); const s = o.size || .40; if (yt) D.big(yt, X(0) - .2, Y(1) + .55, s, al, { al: 'left', w: 650, min: D.min }); if (xt) D.big(xt, X(1) + .1, Y(0) - .48, s, al, { al: 'right', w: 650, min: D.min }); },
      trace(k = 1, c = PINK, al = 1, w = .12) { if (k > 0) D.ligne(Array.from({ length: 91 }, (_, i) => P(cl(k) * i / 90)), c, w, al); }, pointille(v, u0, u1, al = 1, c = GREY) { D.ligne([[X(u0), Y(v)], [X(u1), Y(v)]], c, .05, al, { tirets: 1 }); } };
  },
  /* an upright arrow that measures something, with its label beside it. o.double = two heads, o.cote = -1: label on the left */
  cote(x, y0, y1, s, al = 1, o = {}) { if (al < .01) return; const c = o.c || INK, w = o.w || .08; D.ligne([[x, y0], [x, y1]], c, w, al, { fleche: 1 }); if (o.double) D.ligne([[x, y1], [x, y0]], c, w, al, { fleche: 1 }); if (s) { const k = o.cote || 1, px = Math.max(D.min, (o.size || .44) * D.u), l = Math.max(...s.split('|').map(q => D.width(q, px, 650))) / D.u + px * 1.44 / D.u; D.pill(s, x + k * (l / 2 + .22), (y0 + y1) / 2 + (o.dy || 0), { al, size: o.size || .44, bg: o.bg }); } },

  /* ================= for activites.js =================
     Ch.anime(canvas, 16, 8, (d, t, dt) => { ... }, [10, 11]): draws again and again while the canvas is on the screen. The last pair = units on a phone. Gives back d; d.pause = true stops it */
  anime(c, w, h, f, tel) { let t = 0, avant = 0, vu = false, dt = 0; if (tel && matchMedia('(max-width:640px)').matches) c.style.aspectRatio = tel[0] + ' / ' + tel[1]; else c.style.aspectRatio = w + ' / ' + h; const d = toile(c, w, h, d => Ch.sur(d, () => f(d, t, dt)), tel), tic = m => { if (!vu) { avant = 0; return; } dt = avant ? Math.min(.05, (m - avant) / 1000) : 0; avant = m; if (!d.pause) { t += dt; d.peindre(); } requestAnimationFrame(tic); }; new IntersectionObserver(e => { const a = vu; vu = e[e.length - 1].isIntersecting; if (vu && !a) requestAnimationFrame(tic); }).observe(c); quandLangue(d.peindre); return d; },
  /* a slider with its name and its value. const T = Ch.curseur(zone, ['Température', 'Temperature'], 0, 100, 1, 25, v => v + ' °C', bilan); T.v = the value, T.met(40) changes it. zone = el('div', 'reglages') */
  curseur(zone, nom, min, max, step, v, dit = String, f) { const l = el('label', '', `<span>${deux(nom)} <b></b></span>`), i = el('input'), S = { v, i, met(x) { S.v = x; i.value = x; ecrit(); f && f(S.v); } }, ecrit = () => { $('b', l).innerHTML = signe(dit(S.v)); }; Object.assign(i, { type: 'range', min, max, step }); i.value = v; l.append(i); zone.append(l); i.oninput = () => { S.v = +i.value; ecrit(); f && f(S.v); }; quandLangue(ecrit); ecrit(); return S; },
  /* buttons of which one is pressed. const R = Ch.choix(zone, [['Zinc', 'Zinc'], ...], 0, f); R.v = number of the one that is chosen */
  choix(zone, noms, v = 0, f) { const d = el('div', 'rang caches'), S = { v, met(k) { S.v = k; B.forEach((b, i) => b.setAttribute('aria-pressed', i === k)); f && f(k); } }, B = noms.map((n, i) => bouton('', deux(n), () => S.met(i))); B.forEach((b, i) => b.setAttribute('aria-pressed', i === v)); d.append(...B); zone.append(d); S.b = B; S.zone = d; return S; }
};
/* a thin outline, for a tube or a box */
OUTILS.cadreFin = function (x, y, w, h, al = 1, c = '#7f8dab', e = .04) { if (al < .02) return; const g = this.g; g.globalAlpha = al; g.strokeStyle = c; g.lineWidth = Math.max(1, e * this.u); this.rr(this.X(x - w / 2), this.Y(y + h / 2), w * this.u, h * this.u, Math.min(w, h) * .12 * this.u); g.stroke(); g.globalAlpha = 1; };

/* one more kind of exercise: write the coefficients.  { type: 'equation', titre, texte, items: [ { e: 'C₃H₈ + O₂ → CO₂ + H₂O', rep: [1, 5, 3, 4], explique: [fr, en] }, ... ] } */
const EXERCICES_PLUS = {
  equation(X, r) {
    const u = el('ol', 'calculs'); r.append(u);
    for (const Q of X.items) {
      const li = el('li'), f = el('form', 'compte coefs'), dit = el('p', 'dit'), Z = [], ok = bouton('', bi('Vérifier', 'Check')); let essais = 0; dit.setAttribute('role', 'status'); ok.type = 'submit';
      for (const m of Q.e.split(' ')) if ('+→⇌'.includes(m)) f.append(el('span', '', m)); else { const z = el('input'); z.type = 'text'; z.inputMode = 'numeric'; z.autocomplete = 'off'; nommer(z, 'Coefficient de ' + m, 'Coefficient of ' + m, ['aria-label']); Z.push(z); const s = el('span', 'espece'); s.append(z, el('span', '', signe(m))); f.append(s); }
      f.append(ok); li.append(f, dit); u.append(li);
      f.onsubmit = e => { e.preventDefault(); const V = Z.map(z => z.value.trim() === '' ? 1 : +z.value), k = V[0] / Q.rep[0], bon = V.every((v, i) => v === Q.rep[i]); if (V.some(v => !Number.isInteger(v) || v < 1)) { dit.className = 'dit grave'; dit.innerHTML = bi('Écris des nombres entiers. Une case vide compte pour 1.', 'Write whole numbers. An empty box counts as 1.'); return; }
        if (bon) { dit.className = 'dit rien'; dit.innerHTML = bi('Oui. ', 'Yes. ') + (Q.explique ? deux(Q.explique) : ''); return; } essais++; dit.className = 'dit grave'; dit.innerHTML = V.every((v, i) => Math.abs(v - k * Q.rep[i]) < 1e-9) ? bi('Tout est équilibré, mais tu peux encore diviser par un même nombre. ', 'Everything is balanced, but you can still divide by the same number. ') : bi('Pas encore. Compte chaque sorte d’atome des deux côtés. ', 'Not yet. Count each kind of atom on both sides. ');
        if (essais > 1) dit.append(bouton('revoir clair', bi('Voir la réponse', 'See the answer'), () => { Z.forEach((z, i) => { z.value = Q.rep[i]; }); dit.className = 'dit'; dit.innerHTML = Q.explique ? deux(Q.explique) : ''; })); };
    }
  }
};
