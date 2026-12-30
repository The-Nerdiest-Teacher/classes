Her.charge('muflier_r muflier_i lapin_a lapin_c lapin_h lapin_b vache_r vache_b vache_o veau_o parent_a parent_b adulte_0 adulte_1 adulte_2 adulte_3 adulte_4 adulte_5 pinceau'); Bio.charge('photos-d/muflier photos-d/pois_p photos-d/pois_b'); Nat.charge('erable epinette');
/* ---- the tokens: R and B = the two alleles of the snapdragon and of cattle, C, ch, h, c = the four alleles of the rabbit ---- */
const NUC = { R: ['#c4122f', '#ffffff'], B: ['#ffffff', '#4b5570'], C: ['#80552f', '#ffffff'], ch: ['#7f8a9c', '#ffffff'], h: ['#efe2cf', '#573c2a'], c: ['#ffffff', '#4b5570'], P: ['#7d2fa3', '#ffffff'], p: ['#ffffff', '#3b4660'] };
const NUl = k => k === 'R' ? 'C^R^' : k === 'B' ? Bio._('C^B^', 'C^W^') : k === 'ch' ? 'c^ch^' : k === 'h' ? 'c^h^' : k;
function NUjeton(k, x, y, r, al = 1, o = {}) { Her.jeton(NUl(k), x, y, r, { al, c: NUC[k][0], fg: NUC[k][1], dom: k === 'R' || k === 'C' || k === 'ch' || k === 'P', ...o }); }
function NUpaire(a, b, x, y, r, al = 1, e = 1.08) { NUjeton(a, x - e * r, y, r, al); NUjeton(b, x + e * r, y, r, al); }
/* ---- snapdragons: 0 red, 1 pink, 2 white. h = height of the flowers ---- */
const NUM = ['muflier_r', 'muflier_i', 'muflier'], NUW = 464 / 640;
function NUfleur(k, x, y, h, al = 1, rot = 0) { if (al > .02) D.pic(NUM[k], x, y, h * NUW, al, rot); }
/* ---- peas ---- */
function NUpois(p, x, y, w, al = 1) { if (al > .02) Bio.img(p ? 'pois_p' : 'pois_b', x, y, p ? w : w * .73, { al }); }
/* ---- two paints that turn together. k = 0: half red, half white, 1: pink everywhere ---- */
function NUpeinture(x, y, r, k, al = 1) {
  if (al < .02) return; D.groupe(al, () => { const g = D.g, X = D.X(x), Y = D.Y(y), R = r * D.u, N = 90, m = ez(cl(k * 1.35 - .35)), a = melange('#cf1f36', '#f3a0be', m), b = melange('#ffffff', '#f3a0be', m); D.ball_([x + .05, y - .16], r * 1.09, 'rgba(27,22,51,.16)', 1); D.ball_([x, y], r * 1.08, '#8f9ab8', 1); D.ball_([x, y], r * 1.03, '#e8ecf6', 1);
    for (let i = 0; i < N; i++) { const q = R * (1 - i / N), th = -1.2 + k * 15 * Math.pow(i / N, .8) + k * 2; g.fillStyle = a; g.beginPath(); g.moveTo(X, Y); g.arc(X, Y, q, th, th + Math.PI); g.closePath(); g.fill(); g.fillStyle = b; g.beginPath(); g.moveTo(X, Y); g.arc(X, Y, q, th + Math.PI, th + 2 * Math.PI); g.closePath(); g.fill(); }
    g.globalAlpha = .5; g.strokeStyle = '#fff'; g.lineCap = 'round'; g.lineWidth = r * .05 * D.u; g.beginPath(); g.arc(X, Y, R * .86, Math.PI * 1.12, Math.PI * 1.40); g.stroke(); g.globalAlpha = 1; });
}
/* ---- the cells of a petal under the microscope: q = 0 no pigment to 1 a lot. Draws a square of 2 r units around (0,0) ---- */
function NUcellules(r, q) {
  const s = r * .36, n = 5, cle = 'NUc' + Math.round(q * 20); q = Math.round(q * 20) / 20; Her.tampon(cle, 4, 4, 110, () => { const z = .72; D.plaque(0, 0, 4, 4, melange('#dfe4f1', '#c98aa4', q), 1, 0); for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) { const x = (i + (j & 1 ? .5 : 0)) * z, y = j * z * .866; if (Math.hypot(x, y) > 2.9) continue; const h = hasard(i * 7 + j * 13 + 90), c = melange('#ffffff', '#c2102d', cl(q * (.92 + .16 * h) * (1.02 - .16 * (1 - q)))), P = [...Array(6).keys()].map(k => { const a = Math.PI / 6 + k * Math.PI / 3, e = z * .535 * (1 + .07 * (hasard(i * 3 + j * 17 + k * 5 + 200) - .5)); return [x + e * Math.cos(a), y + e * Math.sin(a)]; }); D.ligne(P, sombre(c, .10 + .10 * q), .035, 1, { ferme: 1, plein: c }); D.ball_([x - .08, y + .09], z * .27, clair(c, .30), .55); D.ball_([x - .11, y + .13], z * .11, '#ffffff', .55); } });
  D.pic(cle, 0, 0, r * 2.12, 1);
}
function NUpetale(x, y, r, q, al = 1, a = null) { D.loupe(a, x, y, r, al, () => { const k = q * 20, i = Math.floor(k); NUcellules(r, i / 20); if (k - i > .02) D.groupe(k - i, () => NUcellules(r, (i + 1) / 20)); }); }
/* ---- the hairs of a roan coat seen up close, in a square of 2 r units. k: 0 = only red hairs, 1 = red and white, 2 = only white ---- */
function NUpoils(r, k = 1, al = 1) {
  const n = 'NUp' + k; Her.tampon(n, 7, 7, 90, () => { D.plaque(0, 0, 7, 7, k === 2 ? '#e3cdbf' : '#b9836a', 1, 0); const E = []; for (let i = 0; i < 520; i++) E.push([hasard(i * 3 + 1) * 9 - 4.6, 4.4 - i / 520 * 9.4, i]); for (const [x, y, i] of E) { const b = k === 2 || k === 1 && hasard(i * 17 + 5) < .5, l = 1.5 + .7 * hasard(i * 5 + 2), a = -1.18 + .34 * (hasard(i * 11 + 7) - .5), P = [0, 1, 2, 3, 4].map(j => { const u = j / 4; return [x + l * u * Math.cos(a) + .16 * u * u * l, y + l * u * Math.sin(a) + .10 * u * u]; }), c = b ? '#fbf7ef' : '#a53a1c'; D.ligne(P, b ? '#b3a595' : '#5d1d0c', .125, .9); D.ligne(P, c, .092, 1); D.ligne(P.map(([p, q]) => [p - .018, q + .02]), b ? '#ffffff' : '#d8704e', .028, .9); } });
  D.pic(n, 0, 0, r * 2.12, al);
}
/* one hair alone: its root at (x, y), length l, angle a, thickness w. b = white */
function NUpoil(x, y, l, a, w, b, al = 1) {
  if (al < .02) return; const n = 22, c = Math.cos(a), z = Math.sin(a), P = u => { const p = l * u, q = .10 * l * u * u; return [x + p * c - q * z, y + p * z + q * c]; }, f = (e, col, k = 1) => { const A = [], B = []; for (let i = 0; i <= n; i++) { const u = i / n * k, h = (w / 2 + e) * Math.pow(Math.max(0, 1 - i / n), .55) * Math.min(1, .55 + u * 6), [p, q] = P(u); A.push([p - z * h, q + c * h]); B.push([p + z * h, q - c * h]); } D.ligne([...A, ...B.reverse()], col, .01, 1, { ferme: 1, plein: col }); };
  D.groupe(al, () => { f(.13, '#ffffff'); f(.05, b ? '#8f8375' : '#4d1508'); f(0, b ? '#fffdf8' : '#b03d1c'); D.ligne([.06, .2, .4, .62].map(u => { const [p, q] = P(u); return [p - z * w * .2, q + c * w * .2]; }), b ? '#ffffff' : '#e58a68', w * .22, .95); });
}
/* ---- heads. (x, y) = the middle of the picture, z = scale ---- */
function NUtete(n, x, y, z, al = 1) { Her.d3(n, x, y, z, al); }
/* the same in a frame of w x h, cut by its lower edge */
function NUcadre(n, x, y, w, h, z, al = 1) {
  if (al < .02) return; D.groupe(al, () => { const g = D.g, m = IMG[n] ? IMG[n].naturalHeight / Her.PPU[n] * z / 2 : 0; D.carte(x, y, w + .24, h + .24, 1); D.coupe(() => D.rr(D.X(x - w / 2), D.Y(y + h / 2), w * D.u, h * D.u, .22 * D.u), () => { D.plaque(x, y, w, h, '#d3e6f6', 1, 0); D.plaque(x, y - h * .27, w, h * .46, '#a3cc80', 1, 0); NUtete(n, x, y - h / 2 + m - .08, z); }); });
}
/* ---- rabbits: 0 brown, 1 grey, 2 dark tips, 3 white. sol = the ground ---- */
const NULAP = ['lapin_a', 'lapin_c', 'lapin_h', 'lapin_b'], NUAL = ['C', 'ch', 'h', 'c'], NULN = [['brun', 'brown'], ['chinchilla', 'chinchilla'], ['himalayen', 'Himalayan'], ['albinos', 'albino']];
function NUlapin(k, x, sol, z, al = 1, sens = 1) { if (al < .02) return; D.pic('ombre', x - .1 * z, sol + .10 * z, 5.0 * z, al * .5, 0, .22); Her.d3(NULAP[k], x, sol + 2.5 * z, z, al, 0, 1, sens); }
/* the coat given by two alleles of the rabbit */
const NUrobe = (a, b) => Math.min(NUAL.indexOf(a), NUAL.indexOf(b));
function NUpre(v) { const b = D.bords, s = v ? -5.0 : -2.9; Nat.ciel(s + 2.6, { c: ['#c3def5', '#dfedf8', '#f3f6ec'] }); Nat.collines(s + 2.5, 1.5, '#b5d0a6', 5, { al: .9 }); Nat.sol(s + 2.6, ['#a9cf83', '#86b862']); }
/* ---- a crowd of dots, one per person, from three heaps to a bell: the exact shares of n genes, or the bell itself (n = 0). u = width of one standard deviation, pas = size of a dot in the same unit. Gives the place of each of the N people: middle, row ---- */
const NUFOULE = {}, NUQ = (() => { const T = [[0, -4]]; let c = 0; for (let z = -4; z < 4; z += .005) { c += Math.exp(-z * z / 2) * .005 / 2.50663; T.push([c, z]); } return p => { let a = 0, b = T.length - 1; while (b - a > 1) { const m = (a + b) >> 1; T[m][0] < p ? a = m : b = m; } return T[b][1]; }; })();
function NUfoule(n, N, pas, large = .86) {
  const cle = [n, N, pas, large].join(); if (NUFOULE[cle]) return NUFOULE[cle]; const P = [], T = {}, d = n ? Math.sqrt(2 / n) : 0, par = n ? Math.max(1, Math.floor(d / pas * large)) : 1; let cum = [], s = 0; if (n) { let c = 1; for (let k = 0; k <= 2 * n; k++) { s += c / 4 ** n; cum.push(s); c = c * (2 * n - k) / (k + 1); } }
  const ordre = [...Array(N).keys()].sort((a, b) => hasard(a * 3.3) - hasard(b * 3.3));
  for (const i of ordre) { const u = (i + .5) / N, c = n ? cum.findIndex(q => u < q + 1e-9) : Math.round(NUQ(u) / pas), q = T[c] = (T[c] || 0) + 1, r = Math.floor((q - 1) / par), e = (q - 1) % par; P[i] = n ? [(c - n) * d + (e - (par - 1) / 2) * pas, r + .5] : [c * pas, r + .5]; }
  return NUFOULE[cle] = P;
}
const NUcloche = z => Math.exp(-z * z / 2);

function creerFilm({ at, SC, _, LG }) {
  const T = {
    ro: at(0, 0, 'rouge'), bl: at(0, 0, 'blanc'), c0: at(0, 1, 0), rs: at(0, 1, 'roses'), p0: at(0, 2, 0), pa: at(0, 2, 'parents'), au: at(0, 2, 'aucun'), m0: at(0, 3, 0), me: at(0, 3, 'melanges'),
    CR: at(1, 0, 'CR'), CB: at(1, 0, 'CB'), d0: at(1, 1, 0), de: at(1, 1, 'deux'), u0: at(1, 2, 0), un: at(1, 2, 'un'), e0: at(1, 3, 0), en: at(1, 3, 'entre'), ic: at(1, 3, 'incomplete'),
    gr: at(2, 0, 'gr'), gb: at(2, 0, 'gb'), g2: at(2, 0, 'deux'), k0: at(2, 1, 0), kr: at(2, 1, 'un'), ki: at(2, 1, 'deux2'), kb: at(2, 1, 'blanche'), r0: at(2, 2, 0), ra: at(2, 2, 'rapport'), ge: at(2, 2, 'geno'), ph: at(2, 2, 'pheno'), i0: at(2, 3, 0), it: at(2, 3, 'intacts'), ml: at(2, 3, 'melangent'),
    ca: at(3, 0, 'canada'), sr: at(3, 0, 'rouges'), sb: at(3, 0, 'blancs'), v0: at(3, 1, 0), vo: at(3, 1, 'rouan'), l0: at(3, 2, 0), la: at(3, 2, 'aucun'), pr: at(3, 2, 'pr'), pb: at(3, 2, 'pb'), a0: at(3, 3, 0), co: at(3, 3, 'cote'), cd: at(3, 3, 'co'),
    he: at(4, 0, 'hetero'), q1: at(4, 1, 0), po: at(4, 1, 'pois'), cp: at(4, 1, 'complete'), q2: at(4, 2, 0), mu: at(4, 2, 'muflier'), in_: at(4, 2, 'incomplete'), q3: at(4, 3, 0), bo: at(4, 3, 'bovin'), cdn: at(4, 3, 'codominants'), g0: at(4, 4, 0), ga: at(4, 4, 'gametes'),
    x2: at(5, 0, 'deux'), x4: at(5, 0, 'quatre'), y0: at(5, 1, 0), c1: at(5, 1, 'c1'), c2: at(5, 1, 'c2'), c3: at(5, 1, 'c3'), c4: at(5, 1, 'c4'), o0: at(5, 2, 0), do: at(5, 2, 'domine'), ex: at(5, 2, 'exemple'), mt: at(5, 3, 'multiples'), m5: at(5, 3, 0),
    ei: at(6, 0, 'existent'), t0: at(6, 1, 0), t1: at(6, 1, 'un'), t3: at(6, 1, 'trois'), t7: at(6, 1, 'sept'), n0: at(6, 2, 0), mi: at(6, 2, 'milliers'), pg: at(6, 2, 'poly'), f0: at(6, 3, 0), al: at(6, 3, 'alimentation'), rl: at(6, 3, 'role'),
    b1: at('bilan', 0, 'suffit'), bc: at('bilan', 0, 'codo'), b2: at('bilan', 1, 0), bd: at('bilan', 1, 'deux'), b3: at('bilan', 2, 0), bv: at('bilan', 2, 'valeurs')
  }, S = [0, 1, 2, 3, 4, 5, 6].map(n => at(n, 0, 0)), FB = at('bilan', 0, 0);
  const pil = (s, x, y, al, o = {}) => D.pill(s, x, y, { al, size: .5, w: 700, ...o }), txt = (s, x, y, z, al, o = {}) => D.big(s, x, y, z, al, { w: 700, note: false, ...o }), fleche = (a, b, c, d, al, w = .13, c_ = GREY) => D.arrow(a, b, c, d, al, c_, w), FOND = '#dbe2f4', NOMB = '#4b3fae';
  /* red drops that go from a to b, n at a time */
  const gouttes = (a, b, t, al, n = 6, h = .25, r = .13) => { if (al < .02) return; for (let i = 0; i < n; i++) { const u = mod(t * .55 + i / n, 1), [x, y] = D.surCourbe(a, b, h, u); D.ball('#d3152f', x, y, r, al * cl(u * 6) * cl((1 - u) * 6)); } };
  const place3 = (i, k2, k3, e = 7.15) => L([0, e / 2, e][i] * (i ? 1 : 0) - (i ? 0 : k2 * e / 2), [-e, 0, e][i], k3);
  const cadre = (x, y, w, h, al, c = GOLD, e = .12) => D.cadreDe(x, y, w, h, al, c);
  /* one of the three snapdragons, with its cells and its two alleles. i = 0 two copies of C^R^, 1 one copy, 2 none */
  const Q = [1, .46, 0], fiche = (i, x, y, a, k, t, v) => {
    if (a < .02) return; const L_ = [['R', 'R'], ['R', 'B'], ['B', 'B']][i]; D.groupe(a, () => {
      const F = v ? [x - 3.55, y, 3.35] : [x - 1.62, y + .55, 5.3], C = v ? [x - .35, y, 1.24] : [x + 1.86, y + 1.15, 1.42], J = v ? [x + 3.35, y + .32, .62] : [x + 1.86, y - 2.05, .70];
      NUfleur(2, F[0], F[1], F[2], 1); if (i < 2 && k > .01) NUfleur(i, F[0], F[1], F[2], ez(k)); NUpetale(C[0], C[1], C[2], Q[i] * ez(k));
      NUpaire(L_[0], L_[1], J[0], J[1], J[2]); L_.forEach((l, j) => { const jx = J[0] + (j ? 1.08 : -1.08) * J[2]; if (l !== 'R') return; if (v) gouttes([J[0] - 2.3 * J[2], J[1] + (j ? -.20 : .20)], [C[0] + 1.3, C[1] + .32 + (j ? -.26 : .26)], t + j * .17, k > .01 ? 1 : 0, 3, 0, .115); else gouttes([jx, J[1] + .7], [C[0] + (j ? .55 : -.55), C[1] - 1.45], t + j * .17, k > .01 ? 1 : 0, 3, j ? .12 : -.12, .13); });
      txt([_('beaucoup de pigment', 'a lot of pigment'), _('moins de pigment', 'less pigment'), _('aucun pigment', 'no pigment')][i], v ? J[0] : x, v ? J[1] - 1.08 : y - 3.35, v ? .42 : .46, show(t, 0) * cl(k * 2), { w: 650 });
    });
  };
  /* the crowd: s = 0 one gene, 1 three genes, 2 thousands */
  const ETAPES = [1, 3, 0], foule = (x, y0, u, d, s, al, dx = 0, c = '#3f62cf') => { if (al < .02) return; const N = 360, i = Math.min(1, Math.floor(s)), k = s - i, A = NUfoule(ETAPES[i], N, d / u), B = NUfoule(ETAPES[i + 1], N, d / u); D.groupe(al, () => { for (let j = 0; j < N; j++) { const e = ez(cl(k * 1.5 - .5 * hasard(j * 2.3))), a = A[j], b = B[j]; D.ball_([x + dx + L(a[0], b[0], e) * u, y0 + L(a[1], b[1], e) * d + Math.sin(Math.PI * e) * .5], d * .44, c, 1); } }); };
  const cloche = (x, y0, u, H, al, c = '#e09a00', o = {}) => D.ligne([...Array(61).keys()].map(i => { const z = -3.3 + i * .11; return [x + z * u, y0 + H * NUcloche(z)]; }), c, o.w || .13, al, o);
  return {
    /* ---- red and white give pink ---- */
    0(t) {
      const v = D.v, A = ez(seg(t, T.p0 - .5, T.p0 + .4)), B = ez(seg(t, T.m0 - .5, T.m0 + .4));
      if (A < 1) D.groupe(1 - A, () => {
        const k = ez(seg(t, T.rs - 1.0, T.rs)), b = seg(t, T.c0 - .4, T.c0 + 2.0), a0 = show(t, .1), a1 = show(t, .7);
        if (v) { const x = L(2.65, 3.35, k), y = L(.2, 3.05, k), h = L(6.6, 4.4, k); NUfleur(0, -x, y, h, a0); NUfleur(2, x, y, h, a1); txt('×', 0, y, 1.1, show(t, T.c0 - .4)); [-1, 0, 1].forEach((s, i) => NUfleur(1, s * 3.35, -2.75 + (s ? 0 : .5), 4.6, show(t, T.rs - .3 + i * .2))); }
        else { const x = L(5.0, 8.75, k), y = L(-.1, .3, k), h = L(7.9, 5.0, k); NUfleur(0, -x, y, h, a0); NUfleur(2, x, y, h, a1); txt('×', 0, .2, 1.7, show(t, T.c0 - .4) * (1 - k)); [-2, -1, 0, 1, 2].forEach((s, i) => NUfleur(1, s * 2.62, (Math.abs(s) % 2 ? .55 : -.25), 5.0, show(t, T.rs - .4 + i * .15))); }
        if (b > 0 && b < 1) { const X = v ? 2.2 : 4.2, u = ez(cl(b * 1.25 - .1)), px = L(X, -X, u), py = (v ? .4 : .5) + Math.sin(Math.PI * u) * (v ? 1.3 : 1.1), al = cl(b * 8) * cl((1 - b) * 8); Her.d3('pinceau', px + 3.325 * .8 * Math.cos(1.05), py + 3.325 * .8 * Math.sin(1.05), .8, al, 1.05); for (let i = 0; i < 9; i++) D.ball('#f4bd2e', px + (hasard(i) - .5) * .5, py + (hasard(i + 20) - .5) * .4, .085, al); }
      });
      if (A > 0 && B < 1) D.groupe(A * (1 - B), () => {
        const ch = (x, y, w, h, a, p, c, m, vert, col) => { if (a < .02) return; D.groupe(a, () => { D.carte(x, y, w, h, 1, FOND); if (v) { p(x - 3.75, y + .45, 0); txt('×', x - 2.15, y + .45, .8, 1); p(x - .55, y + .45, 1); fleche(x + .75, y + .45, x + 1.5, y + .45, 1); c(x + 3.35, y + .45); pil(m, x, y - 2.1, vert, { size: .5, ...col }); } else { p(x - 2.7, y + 2.05, 0); txt('×', x, y + 2.05, 1.0, 1); p(x + 2.7, y + 2.05, 1); fleche(x, y + 1.35, x, y + .75, 1); c(x, y - 1.05); pil(m, x, y - 3.32, vert, { size: .56, ...col }); } }); };
        const w = v ? 10.8 : 10.0, h = v ? 5.5 : 8.0; const gl = ez(seg(t, T.au - 1.6, T.au - .8)); ch(v ? 0 : -5.3 * gl, v ? 2.95 * gl : 0, w, h, show(t, T.p0 - .1), (x, y, i) => NUpois(!i, x, y, v ? 2.7 : 3.3), (x, y) => NUpois(1, x, y, v ? 3.6 : 3.5), _('comme un des parents', 'like one of the parents'), show(t, T.pa - .4), Her.VIOLET);
        ch(v ? 0 : 5.3, v ? -2.95 : 0, w, h, show(t, T.au - 1.0), (x, y, i) => NUfleur(i ? 2 : 0, x, y, v ? 3.1 : 3.5), (x, y) => NUfleur(1, x, y, v ? 3.9 : 3.6), _('comme aucun des deux', 'like neither of them'), show(t, T.au + .3), Her.ROSE);
      });
      if (B > 0) D.groupe(B, () => { const k = lin(t, T.m0 + .2, T.me + 1.0); if (v) { NUpeinture(0, 2.3, 2.75, k); NUfleur(1, -1.4, -3.15, 4.6, 1); pil('?', 2.3, -3.1, show(t, T.me - .4), { size: 1.3, w: 800, ...Her.OR }); } else { NUpeinture(-3.9, 0, 3.55, k); NUfleur(1, 4.1, 0, 7.2, 1); pil('?', 8.6, 0, show(t, T.me - .4), { size: 1.5, w: 800, ...Her.OR }); } });
    },
    /* ---- one copy, less pigment ---- */
    1(t) {
      const v = D.v, A = ez(seg(t, T.d0 - .5, T.d0 + .4));
      if (A < 1) D.groupe(1 - A, () => { for (const i of [0, 1]) { const a = show(t, S[1] + (i ? .7 : .1)); if (a < .02) continue; const x = v ? 0 : i ? 5.6 : -5.6, y = v ? (i ? -2.9 : 2.9) : 0, k = i ? 'B' : 'R', z = v ? .92 : 1.25; D.groupe(a, () => { D.carte(x, y, v ? 10.8 : 10.4, v ? 5.4 : 7.8, 1); const cx = x - (v ? 3.9 : 3.6), Lt = 3.5 * z, u = .32, yy = y + .30 + 1.45 * z - u * Lt; Her.chromo({ x: cx, y: y + .30, p: 1.45 * z, q: 2.05 * z, w: .62 * z, c: '#a49bd0', genes: [{ u, c: i ? '#f6f8fd' : '#c4122f', h: .75 }] }); NUjeton(k, cx + (v ? 1.45 : 1.75), yy, v ? .72 : .92); const px = x + (v ? 2.85 : 2.65), r = v ? 1.85 : 2.15, q = i ? 0 : ez(lin(t, T.CR + .1, T.CR + 2.2)), dep = [cx + (v ? 2.3 : 2.85), yy], ar = [px - r * .95, y + .75]; NUpetale(px, y + .35, r, q); if (i) { fleche(...dep, ...ar, 1, .10, '#b7bdd0'); D.croix((dep[0] + ar[0]) / 2, (dep[1] + ar[1]) / 2, .26, show(t, T.CB + .3)); } else gouttes(dep, ar, t, show(t, T.CR - .2), 3, -.12, .15); txt(i ? _('pas de pigment', 'no pigment') : _('pigment rouge', 'red pigment'), px, y - (v ? 2.1 : 2.75), v ? .5 : .58, show(t, i ? T.CB + .3 : T.CR + .5)); }); } });
      if (A > 0) D.groupe(A, () => {
        const k2 = ez(seg(t, T.u0 - .6, T.u0 + .2)), k3 = ez(seg(t, T.e0 - .6, T.e0 + .2)), X = v ? [0, 0, 0] : [0, 1, 2].map(i => place3(i, k2, k3)), Y = v ? [3.95, .15, -3.65] : [.1, .1, .1], f = show(t, T.en - .4); if (f > .02) { v ? D.plaque(0, Y[1], 11.0, 3.72, '#ffe9b0', f, .3) : D.plaque(0, -.1, 7.05, 7.7, '#ffe9b0', f, .3); }
        fiche(0, X[0], Y[0], show(t, T.d0 - .2), lin(t, T.de, T.de + 1.8), t, v); fiche(1, X[1], Y[1], show(t, T.u0 - .3), lin(t, T.un, T.un + 1.6), t, v); fiche(2, X[2], Y[2], show(t, T.e0 - .3), show(t, T.e0), t, v);
        pil(_('dominance incomplète', 'incomplete dominance'), 0, v ? 2.02 : 3.72, show(t, T.ic - .5), { size: v ? .50 : .6, w: 750 });
      });
    },
    /* ---- pink x pink ---- */
    2(t) {
      const v = D.v, A = ez(seg(t, T.k0 - .5, T.k0 + .4));
      if (A < 1) D.groupe(1 - A, () => { txt('×', 0, v ? 2.6 : .2, v ? 1.0 : 1.5, 1); for (const s of [-1, 1]) { const x = v ? s * 2.85 : s * 8.0, y = v ? 2.6 : .2, h = v ? 5.2 : 6.6; NUfleur(1, x, y, h, 1); pil(s < 0 ? _('mère', 'mother') : _('père', 'father'), v ? x : x, v ? 5.4 : 3.75, 1, { size: v ? .48 : .54, ...(s < 0 ? Her.ROSE : Her.BLEU) }); for (const i of [0, 1]) { const a = show(t, (i ? T.gb : T.gr) - .4), X = v ? x + (i ? 1.12 : -1.12) : s * 3.1, Y = v ? -2.4 : (i ? -1.75 : 1.75) + .2; if (v) fleche(x + (i ? .5 : -.5), y - h / 2 + .1, X, Y + 1.05, a, .11); else fleche(s * 5.5, y + (i ? -.6 : .6), s * 4.25, Y + (i ? .25 : -.25), a, .13); NUjeton(i ? 'B' : 'R', X, Y, v ? .78 : .95, a); txt('½', v ? X : s * 1.45, v ? Y - 1.45 : Y, v ? .7 : .95, show(t, T.g2 - .4), { c: '#a86400', w: 800 }); } } });
      if (A > 0) D.groupe(A, () => {
        const c = v ? 2.42 : 2.95, x = v ? .55 : L(.5, -4.75, ez(seg(t, T.r0 - .7, T.r0 + .1))), y = v ? 2.05 : -.72, r = v ? .50 : .60, e = c * .5 + r * 1.42, m = ['R', 'B'], K = [[T.kr, 0, 0], [T.ki, 1, 0], [T.ki + .5, 0, 1], [T.kb, 1, 1]], kk = (i, j) => { const q = K.find(q => q[1] === i && q[2] === j); return seg(t, q[0] - .9, q[0] - .1); }, X = i => x + (i - .5) * c, Yy = j => y - (j - .5) * c, G = (i, j) => i + j, vu = (i, j) => { const q = ez(seg(t, T.i0 + .1, T.i0 + .7)); return i !== j ? L(1, .28, q * (1 - ez(seg(t, T.ml - .6, T.ml)))) : 1; };
        D.plaque(x, Yy(0) + e, 2 * c, r * 2.6, '#f9d9e7', 1, r); D.plaque(X(0) - e, y, r * 2.6, 2 * c, '#d6e3fb', 1, r); D.plaque(x, y, 2 * c + .18, 2 * c + .18, '#ffffff', 1, .2);
        for (const i of [0, 1]) for (const j of [0, 1]) { const q = kk(i, j), a = vu(i, j); D.plaque(X(i), Yy(j), c - .12, c - .12, FOND, 1, .16); D.groupe(a, () => { NUfleur(G(i, j), X(i) - c * .20, Yy(j), c * .86, ez(cl(q * 2 - 1))); }); if (q > 0) { const E = ez(cl(q * 1.6)), pa = mix([X(i), Yy(0) + e], [X(i) + c * .30, Yy(j) + c * .19], E), pb = mix([X(0) - e, Yy(j)], [X(i) + c * .30, Yy(j) - c * .19], E), rr = r * L(1, .80, E); NUjeton(m[i], ...pa, rr, a); NUjeton(m[j], ...pb, rr, a); } }
        [0, 1].forEach(i => { NUjeton(m[i], X(i), Yy(0) + e, r); NUjeton(m[i], X(0) - e, Yy(i), r); });
        /* sixteen plants, sorted: 1, 2, 1 */
        const a = show(t, T.r0 - .2), cx = v ? [-3.7, 0, 3.7] : [2.05, 5.75, 9.45], h = v ? 1.38 : 1.82, dx = v ? 1.02 : 1.38, dy = v ? 1.02 : 1.33, y0 = v ? -4.35 : -2.2, nb = [4, 8, 4]; if (a > .02) { let n = 0; nb.forEach((N, k) => { for (let q = 0; q < N; q++, n++) { const o = [1, 0, 2, 1, 1, 2, 1, 0, 1, 1, 0, 1, 2, 1, 2, 0], pl = []; o.forEach((z, w) => z === k && pl.push(w)); const w = pl[q], from = [cx[0] - dx * .2 + (w % 8) * ((cx[2] - cx[0] + dx * .4) / 7), y0 + dy * (2.2 - 1.3 * Math.floor(w / 8))], to = [cx[k] + (q % 2 ? .5 : -.5) * dx, y0 + Math.floor(q / 2) * dy], p = mix(from, to, ez(seg(t, T.ra - .5 + .02 * w, T.ra + .7 + .02 * w))); NUfleur(k, ...p, h, a * vu(0, k === 1 ? 1 : 0)); } });
          const s = show(t, T.ra + .4); [1, 2, 1].forEach((q, k) => txt(String(q), cx[k], y0 - h / 2 - (v ? .42 : .48), v ? .8 : .95, s, { c: NOMB, w: 800 })); for (const k of [0, 1]) txt(':', (cx[k] + cx[k + 1]) / 2, y0 - h / 2 - (v ? .42 : .48), v ? .8 : .95, s, { c: NOMB, w: 800 }); }
        const g = show(t, T.it - .4) * (1 - show(t, T.ml + .1)); for (const k of [0, 1]) cadre(X(k), Yy(k), c - .1, c - .1, g); if (!v) pil(_('les allèles restent entiers', 'the alleles stay whole'), 5.75, 3.55, show(t, T.ml - .3), { size: .54, ...Her.OR }); const w = show(t, T.ml - .2); for (const [i, j] of [[0, 1], [1, 0]]) { if (w > .02) { D.ring(X(i) + c * .30, Yy(j) + c * .19, r * .92, w, GOLD, .09); D.ring(X(i) + c * .30, Yy(j) - c * .19, r * .92, w, GOLD, .09); } }
      });
    },
    /* ---- roan ---- */
    3(t) {
      const v = D.v, A = ez(seg(t, T.l0 - .5, T.l0 + .5)), b = D.bords;
      if (A < 1) D.groupe(1 - A, () => {
        const k = ez(seg(t, T.v0 - .4, T.v0 + .5)), z = v ? L(1.06, .80, k) : L(1.42, .98, k), bas = q => b.b + 2.6 * q - .1, x = v ? L(2.76, 2.76, k) : L(5.4, 8.25, k), zv = 1.42;
        if (v) { NUcadre('vache_r', -x, L(.2, 3.55, k), 5.1, L(7.2, 4.2, k), z, show(t, S[3] + .1)); NUcadre('vache_b', x, L(.2, 3.55, k), 5.1, L(7.2, 4.2, k), z, show(t, S[3] + .7)); } else { Nat.fond('NUpre' + v, () => NUpre(v)); NUtete('vache_r', -x, bas(z), z, show(t, S[3] + .1)); NUtete('vache_b', x, bas(z), z, show(t, S[3] + .7)); }
        const a = show(t, T.v0 + .7); if (v) { NUcadre('veau_o', 0, -2.2, 8.2, 6.5, 1.32, a); } else NUtete('veau_o', 0, b.b + 2.4 * zv - .1, zv, a); pil(_('rouan', 'roan'), v ? 2.9 : 4.6, v ? .2 : 2.6, show(t, T.vo - .2), { size: v ? .62 : .74, w: 750 });
      });
      if (A > 0) D.groupe(A, () => {
        const z = v ? 1.05 : 1.55, X = v ? -2.6 : -6.0, Y = v ? 3.1 : b.b + 2.4 * z - .1, R = v ? 3.35 : 3.7, lx = v ? .9 : 4.3, ly = v ? -1.65 : .15; if (v) NUcadre('veau_o', X, Y, 5.1, 5.0, z); else NUtete('veau_o', X, Y, z); const p = [X + .25 * z, Y - 1.35 * z]; D.ring(...p, .42, 1, INK, .07); D.loupe(p, lx, ly, R, 1, () => NUpoils(R, 1));
        /* one red hair, one white hair */
        const q = (k, x, y, a) => NUpoil(x - .75, y + 1.75, 3.7, -1.25, .40, k, a);
        q(0, lx - 1.35, ly + .1, show(t, T.pr - .4)); q(1, lx + 1.35, ly + .1, show(t, T.pb - .4));
        const g = show(t, T.a0 + .1), r = v ? .66 : .84; if (g > .02) { const y1 = v ? ly : ly; for (const s of [-1, 1]) { const jx = v ? lx + s * 3.75 : lx + s * 4.75, jy = v ? ly + (s < 0 ? -2.95 : -2.95) : ly - 2.9; NUjeton(s < 0 ? 'R' : 'B', v ? lx + s * 2.7 : jx, v ? ly - 3.35 : jy, r, g); D.arrow(v ? lx + s * 2.45 : jx - s * .55, v ? ly - 2.65 : jy + .75, lx + s * (v ? 1.65 : 1.95), ly - (v ? 1.45 : 1.35), g, INK, .12); } }
        pil(_('codominance', 'codominance'), v ? lx : lx, v ? -5.35 : -3.85, show(t, T.cd - .5), { size: v ? .56 : .64, w: 750, ...Her.OR });
      });
    },
    /* ---- three kinds of heterozygotes ---- */
    4(t) {
      const v = D.v, X = v ? [-3.75, 0, 3.75] : [-8.3, -3.15, 2.0], Y = v ? [3.55, -.05, -3.65] : [2.18, -.33, -2.84], h = v ? 1.95 : 2.25, vus = [T.q1, T.q2, T.q3].map(q => show(t, q - .2)), G = ez(seg(t, T.g0 - .2, T.g0 + .5));
      const vh = v ? 11.6 : 8.2; D.plaque(X[1], v ? -.15 : -.25, v ? 3.62 : 4.7, vh, '#ffe9b0', show(t, T.he - .5), .3);
      const yt = v ? 5.45 : 3.86; X.forEach((x, i) => txt(i === 1 ? _('hétérozygote', 'heterozygote') : _('homozygote', 'homozygote'), x, yt, v ? .42 : .5, show(t, S[4] + .1), { w: i === 1 ? 750 : 600, c: i === 1 ? '#7a5200' : GREY }));
      const im = [(i, x, y, a) => NUpois(i < 2, x, y, h * 1.02, a), (i, x, y, a) => NUfleur(i, x, y, h * 1.10, a), (i, x, y, a) => NUtete(['vache_r', 'veau_o', 'vache_b'][i], x, y, h / 5.0, a)], geno = [[['P', 'P'], ['P', 'p'], ['p', 'p']], [['R', 'R'], ['R', 'B'], ['B', 'B']], [['R', 'R'], ['R', 'B'], ['B', 'B']]], noms = v ? [_('dominance complète', 'complete dominance'), _('dominance incomplète', 'incomplete dominance'), _('codominance', 'codominance')] : [_('dominance|complète', 'complete|dominance'), _('dominance|incomplète', 'incomplete|dominance'), _('codominance', 'codominance')], quand = [T.cp, T.in_, T.cdn];
      /* at the start only the empty places of the heterozygotes, then each row */
      [0, 1, 2].forEach(j => { const y = Y[j], a = vus[j]; if (a < .02) { const q = show(t, S[4] + .3 + j * .25); D.place(X[1], y, .95, q * .9, 0); txt('?', X[1], y, 1.0, q, { c: '#a86400', w: 800 }); return; }
        [0, 1, 2].forEach(i => { const dx = v ? 0 : -.55, k = i === 1 ? 1 : 1; if (i !== 1) D.plaque(X[i], y, v ? 3.4 : 4.4, v ? 2.8 : 2.36, FOND, a, .2); im[j](i, X[i] + (v ? 0 : -.62), y + (v ? .35 : 0), a * k); const g = geno[j][i], r = v ? .38 : .43, sp = i === 1 ? G : 0; if (v) { NUjeton(g[0], X[i] - r * L(1.06, 2.9, sp), y - .98, r, a); NUjeton(g[1], X[i] + r * L(1.06, 2.9, sp), y - .98, r, a); } else { NUjeton(g[0], X[i] + 1.45 + sp * .0, y + r * L(1.06, 1.72, sp), r, a); NUjeton(g[1], X[i] + 1.45, y - r * L(1.06, 1.72, sp), r, a); } });
        const p = show(t, quand[j] - .4); if (v) pil(noms[j], 0, y - 1.80, p, { size: .46, ...[Her.VIOLET, Her.ROSE, Her.OR][j] }); else pil(noms[j], 7.35, y, p, { size: .60, w: 750, ...[Her.VIOLET, Her.ROSE, Her.OR][j] }); });
      if (!v) pil(_('un seul par gamète', 'only one per gamete'), 7.35, 3.78, show(t, T.ga - .4), { size: .48 });
    },
    /* ---- four alleles, two per rabbit ---- */
    5(t) {
      const v = D.v, b = D.bords, A = ez(seg(t, T.y0 - .5, T.y0 + .4)); Nat.fond('NUpre2' + v, () => { const s = v ? -1.2 : -1.0; Nat.ciel(s, { c: ['#cfe3f6', '#e4eff8', '#f3f6ec'] }); Nat.collines(s - .1, 1.6, '#bcd4ad', 8, { al: .9 }); Nat.sol(s, ['#b4d592', '#8fbf6c']); });
      if (A < 1) D.groupe(1 - A, () => { const z = v ? 1.32 : 1.52, x = v ? -1.9 : -5.6, s = v ? -5.2 : -3.85; NUlapin(0, x, s, z, 1); const lx = v ? 2.5 : 1.6, ly = v ? 3.3 : 1.2, r = v ? 2.35 : 2.6; D.loupe([x + 1.0 * z, s + 1.6 * z], lx, ly, r, show(t, S[5] + .3), () => { for (const h of [0, 1]) { const X = (h ? 1 : -1) * r * .22, z_ = r / 2.6 * 1.45; Her.chromo({ x: X, y: .1, p: .85 * z_, q: 1.15 * z_, w: .40 * z_, c: h ? Her.PERE : Her.MERE, genes: [{ u: .66, c: NUC[h ? 'c' : 'C'][0], h: .6 }] }); NUjeton(h ? 'c' : 'C', X + (h ? 1 : -1) * .66 * z_, .1 - .47 * z_, .40 * z_, show(t, T.x2 - .5)); } }, { bg: '#fffaf5' }); const q = show(t, T.x4 - .7); if (v) { NUAL.forEach((k, i) => NUjeton(k, -4.45 + (i % 2) * 1.95, 4.45 - Math.floor(i / 2) * 1.95, .86, show(t, T.x4 - .7 + i * .22))); } else NUAL.forEach((k, i) => NUjeton(k, 7.2 + (i % 2) * 2.3 - .2, 2.2 - Math.floor(i / 2) * 2.4, .98, show(t, T.x4 - .7 + i * .22))); });
      if (A > 0) D.groupe(A, () => {
        const z = v ? .66 : .92, P = v ? [[-2.85, .35, 4.05], [2.75, .35, 4.05], [-2.85, -4.88, -1.12], [2.75, -4.88, -1.12]] : [[-8.0, -3.2, 2.32], [-2.75, -3.2, 2.32], [2.5, -3.2, 2.32], [7.75, -3.2, 2.32]], r = v ? .60 : .78, C = [T.c1, T.c2, T.c3, T.c4], d = show(t, T.do - .5), e = show(t, T.ex - .4) * (1 - show(t, T.m5 - .2)), f = 1 - .72 * e;
        P.forEach(([x, s, y], i) => { const a = show(t, C[i] - .6), q = i === 2 ? 1 : f; if (i === 2) cadre(x - .05, s + (y + r - s) / 2 + (v ? .10 : .05), v ? 5.2 : 5.0, y + r - s + (v ? .9 : .9), e); NUlapin(i, x, s, z, a * q); if (i === 2) { NUjeton('h', x - e * r * 1.08, y, r, a); NUjeton('c', x + r * 1.08, y, r, e); } else NUjeton(NUAL[i], x, y, r, a * q); pil(_(...NULN[i]), x, s - (v ? .52 : .50), a * q, { size: v ? .46 : .54 }); });
        const g = d * (1 - e); if (v) { txt('>', -.05, 4.05, .9, g, { w: 800 }); txt('>', -.05, -1.12, .9, g, { w: 800 }); D.courbe([2.05, 3.35], [-2.15, -.42], .10, 1, g, INK, .10); } else for (const i of [0, 1, 2]) txt('>', (P[i][0] + P[i + 1][0]) / 2, 2.32, 1.1, g, { w: 800 });
        pil(_('allèles multiples', 'multiple alleles'), 0, v ? 5.28 : 3.76, show(t, T.mt - .5), { size: v ? .54 : .62, w: 750, ...Her.OR });
      });
    },
    /* ---- height ---- */
    6(t) {
      const v = D.v, A = ez(seg(t, T.t0 - .5, T.t0 + .4)), u = v ? 1.50 : 2.62, d = v ? .24 : .300, y0 = v ? -4.35 : -3.05, x0 = 0;
      if (A < 1) D.groupe(1 - A, () => { const G = [['adulte_2', 152], ['parent_a', 159], ['adulte_4', 164], ['adulte_1', 168], ['adulte_5', 171], ['parent_b', 176], ['adulte_0', 181], ['adulte_3', 188]], E = v ? [0, 2, 4, 5, 7] : [0, 1, 2, 3, 4, 5, 6, 7], e = v ? .0385 : .0345, s = v ? -4.9 : -3.75, bo = D.bords; D.plaque(0, (s + bo.b) / 2, 60, s - bo.b + .2, '#d6dbee', 1, 0); const rx = v ? -4.95 : -10.35, rw = v ? .62 : .8; D.plaque(rx + .05, s + 100 * e - .06, rw, 200 * e, 'rgba(27,22,51,.16)', 1, .1); D.plaque(rx, s + 100 * e, rw, 200 * e, '#f1cf86', 1, .1); for (let c = 10; c < 200; c += 10) D.ligne([[rx + rw / 2, s + c * e], [rx + rw / 2 - (c % 50 ? .22 : .42), s + c * e]], '#6b4a12', .05, 1); for (const c of [50, 100, 150, 200]) txt(c + ' cm', rx + rw / 2 + .14, s + c * e, v ? .36 : .38, 1, { al: 'left', w: 650, c: GREY }); E.forEach((i, j) => { const [n, c] = G[i], x = v ? -2.2 + j * 1.68 : -7.35 + j * 2.35, im = IMG[n], H = c * e, a = show(t, S[6] + .1 + j * .16); if (!im) return; const w = H * im.naturalWidth / im.naturalHeight; D.pic('ombre', x, s + .05, w * 1.5, a * .6, 0, .2); D.pic(n, x, s + H / 2, w, a); }); });
      if (A > 0) D.groupe(A, () => {
        const s = ez(lin(t, T.t3 - .4, T.t3 + 1.0)) + ez(lin(t, T.mi - .8, T.mi + 1.2)), f = ez(lin(t, T.al, T.al + 2.0)), dx = f * (v ? 1.0 : 1.9), H = 360 * (d / u) / Math.sqrt(2 * Math.PI) * d; D.ligne([[v ? -5.3 : -10.2, y0 - .06], [v ? 5.3 : 10.2, y0 - .06]], INK, .08, 1); { const g = (n, X, H) => { const im = IMG[n]; if (!im) return; D.pic('ombre', X, y0, H * .5, .5, 0, .2); D.pic(n, X, y0 + H / 2 - .04, H * im.naturalWidth / im.naturalHeight, 1); }; if (!v) { g('adulte_2', -8.6, 3.15); g('adulte_3', 8.6, 3.95); } } txt(_('plus petit', 'shorter'), v ? -5.2 : -10.1, y0 - .62, v ? .42 : .48, 1, { al: 'left', w: 600 }); txt(_('plus grand', 'taller'), v ? 5.2 : 10.1, y0 - .62, v ? .42 : .48, 1, { al: 'right', w: 600 });
        foule(x0, y0, u, d, s, show(t, T.t0 - .2), dx); const c = show(t, T.pg - .9); if (c > .02) { cloche(x0, y0, u, H, c * f, '#8a94b5', { tirets: 1, w: .10 }); cloche(x0 + dx, y0, u, H, c); }
        const k = s < .5 ? 0 : s < 1.5 ? 1 : 2, q = [1 - cl(s * 4), cl(s * 4 - 3) * (1 - cl(s * 4 - 4)), cl(s * 4 - 7)], y = v ? 5.0 : 3.55, ti = [_('un gène : trois tailles', 'one gene: three heights'), _('trois gènes : sept tailles', 'three genes: seven heights'), _('des milliers de différences', 'thousands of differences')]; q.forEach((a, i) => pil(ti[i], v ? 0 : -6.4, y, a * (i === 2 ? 1 - show(t, T.pg - .5) : 1), { size: v ? .54 : .60 }));
        pil(_('caractère polygénique', 'polygenic trait'), v ? 0 : -6.4, y, show(t, T.pg - .4) * (1 - show(t, T.f0 - .2)), { size: v ? .56 : .62, w: 750, ...Her.OR }); pil(v ? _('mêmes gènes,|meilleure alimentation', 'same genes,|better food') : _('mêmes gènes, meilleure alimentation', 'same genes, better food'), v ? 1.6 : 6.0, v ? 4.7 : y, show(t, T.al + .3), { size: v ? .48 : .54, ...Her.VERT }); if (f > .05) D.arrow(x0 - (v ? .1 : .2), y0 + H + .42, x0 + dx + (v ? .1 : .2), y0 + H + .42, f, '#17603c', .14);
      });
    },
    /* ---- in short ---- */
    bilan(t) {
      const v = D.v, a = [show(t, FB + .1), show(t, T.b2 - .2), show(t, T.b3 - .2)], k2 = ez(seg(t, T.b2 - .6, T.b2 + .2)), k3 = ez(seg(t, T.b3 - .6, T.b3 + .2)), P = v ? [[0, 3.95], [0, 0], [0, -3.95]] : [0, 1, 2].map(i => [place3(i, k2, k3), 0]), w = v ? 10.9 : 6.75, h = v ? 3.7 : 7.7;
      P.forEach(([x, y], i) => { if (a[i] < .02) return; D.groupe(a[i], () => {
        D.carte(x, y, w, h, 1, i === 2 ? '#ffffff' : FOND);
        if (i === 0) { const f = v ? [x - 2.95, y + .35, 2.8] : [x - 1.45, y + 1.65, 3.7], g = v ? [x + 2.75, y + .35, .52] : [x + 1.35, y - 1.45, .74]; if (v) { NUfleur(1, ...f); txt(_('incomplète', 'incomplete'), f[0], y - 1.42, .42, show(t, T.b1 - .2)); NUtete('veau_o', ...g, show(t, T.b1 + .6)); txt(_('codominance', 'codominance'), g[0], y - 1.42, .42, show(t, T.bc - .3)); } else { NUfleur(1, ...f); txt(_('dominance|incomplète', 'incomplete|dominance'), x + 1.65, y + 1.75, .44, show(t, T.b1 - .2)); NUtete('veau_o', x + 1.45, y - 1.85, .70, show(t, T.b1 + .6)); txt(_('codominance', 'codominance'), x - 1.75, y - 1.85, .44, show(t, T.bc - .3)); } }
        if (i === 1) { const q = show(t, T.bd - .4), z = v ? .37 : .60; NUAL.forEach((k, j) => { const X = v ? x - 4.0 + j * 2.7 : x + (j % 2 ? 1.62 : -1.62), Y = v ? y - 1.12 : y + (j < 2 ? .25 : -3.05), J = k === 'h' && q > .02; NUlapin(j, X, Y, z, 1); const r = v ? .40 : .46, yj = Y + (v ? 2.05 : 0) + (v ? 0 : 5.0 * z - .1); if (v) { NUjeton(k, X - (J ? q * r * 1.06 : 0), y + 1.02, r); if (J) NUjeton('c', X + r * 1.06, y + 1.02, r, q); } else { const bx = X - .95, by = Y + 2.35; NUjeton(k, bx - (J ? q * r * 0 : 0), by, r); if (J) NUjeton('c', bx + r * 2.12, by, r, q); } }); }
        if (i === 2) { const u = v ? 1.25 : .94, d = v ? .135 : .165, Y0 = v ? y - 1.25 : y - 2.75, N = 360, H = N * (d / u) / Math.sqrt(2 * Math.PI) * d; foule(x, Y0, u, d, 2, 1); D.ligne([[x - w * .45, Y0 - .05], [x + w * .45, Y0 - .05]], INK, .06, 1); cloche(x, Y0, u, H, show(t, T.bv - .5), '#e09a00', { w: .11 }); txt(_('la taille', 'height'), x, v ? y + 1.35 : y + 3.05, v ? .46 : .56, 1); }
      }); });
    }
  };
}
const PLANCHES = {};
