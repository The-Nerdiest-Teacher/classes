B.images('beurre', 'huile', 'cube', 'feuille');

/* a fatty acid lying along the direction o.a: (x, y) = carbon of its carboxyl, n carbons. o.d = place of a double bond, o.k = how much it is formed, o.p = how much the chain bends there,
   o.vu(i) = opacity of carbon i (0 = the carboxyl), o.tete = opacity of the OH of the acid, o.halo(i) = light around the hydrogens. Gives the places of the carbons */
function gras(x, y, n, z, al, o = {}) {
  if (al < .01) return []; let th = o.a || 0; const P = [[x, y]], TH = [th], d = o.d === undefined ? -1 : o.d, k = o.k || 0, p = o.p || 0, vue = i => o.vu ? cl(o.vu(i)) : 1, R = Math.PI / 180;
  for (let i = 0; i < n - 1; i++) { if (i === d) th -= 16 * R * p; if (i === d + 1 && d >= 0) th -= 16 * R * p; const q = th + (i % 2 ? 30 : -30) * R, a = P[i]; P.push([a[0] + z * Math.cos(q), a[1] + z * Math.sin(q)]); TH.push(th); }
  const nm = z * D.u > 34, H = []; for (let i = 1; i < n; i++) { const s = i % 2 ? -1 : 1, t = TH[i], dbl = i === d || i === d + 1, c = P[i], b = [t + s * Math.PI / 2]; const L1 = [b[0] - .5 * (dbl ? 1 - k : 1), b[0] + .5 * (dbl ? 1 - k : 1)]; H.push([c, L1[0], i, 1]); H.push([c, L1[1], i, dbl ? 1 - k : 1]); if (i === n - 1) H.push([c, t - s * 30 * R + (s > 0 ? 0 : 0), i, 1]); }
  for (const [c, a, i, v] of H) D.bond(c, [c[0] + .72 * z * Math.cos(a), c[1] + .72 * z * Math.sin(a)], 1, al * v * vue(i), .13 * z);
  for (let i = 0; i < n - 1; i++) D.bond(P[i], P[i + 1], i === d && k > .5 ? 2 : 1, al * Math.min(vue(i), vue(i + 1)), .16 * z);
  for (const [c, a, i, v] of H) B.bille('H', c[0] + .72 * z * Math.cos(a), c[1] + .72 * z * Math.sin(a), .22 * z, al * v * vue(i), nm ? 'H' : '');
  const O = [x + .0 * z, y + 1.02 * z], v0 = vue(0); D.bond(P[0], O, 2, al * v0, .16 * z); B.bille('O', O[0], O[1], .33 * z, al * v0, nm ? 'O' : '');
  if (o.tete === undefined || o.tete > .01) { const v = al * v0 * (o.tete === undefined ? 1 : o.tete), q = [x - .9 * z, y - .45 * z], h = [q[0] - .5 * z, q[1] + .22 * z]; D.bond(P[0], q, 1, v, .16 * z); D.bond(q, h, 1, v, .13 * z); B.bille('H', h[0], h[1], .22 * z, v, nm ? 'H' : ''); B.bille('O', q[0], q[1], .33 * z, v, nm ? 'O' : ''); }
  for (let i = n - 1; i >= 0; i--) B.bille('C', P[i][0], P[i][1], .33 * z, al * vue(i), nm ? 'C' : ''); return P;
}
/* glycerol and three fatty acids. q(j) = 0 apart, 1 bonded; eau(j) = where its water goes; o.d / o.k as in gras, for the acid o.j; loin = distance at first */
function trigly(gx, y, h, n, z, al, q, o = {}) {
  if (al < .01) return; const Y = j => y + (1 - j) * h, G = j => [gx, Y(j)]; for (const j of [0, 1]) D.bond(G(j), G(j + 1), 1, al, .18 * z); const eaux = [];
  for (const j of [0, 1, 2]) {
    const u = q(j), g = G(j), oG = [gx + .95 * z, g[1] - .1 * z], C = [gx + 1.85 * z + (1 - seg(u, .3, .8)) * (o.loin || 3) * z, g[1] + .1 * z], h0 = [gx - .72 * z, g[1] + (j === 1 ? 0 : (j ? -.3 : .3) * z)];
    D.bond(g, h0, 1, al, .13 * z); B.bille('H', ...h0, .22 * z, al, z * D.u > 34 ? 'H' : ''); D.bond(g, oG, 1, al, .16 * z); if (u > .75) D.bond(oG, C, 1, al * seg(u, .75, .85), .16 * z);
    gras(C[0], C[1], n, z, al * (o.va ? o.va(j) : 1), { tete: 0, ...(o.j === j ? { d: o.d, k: 1, p: 1 } : {}) });
    const nm = z * D.u > 34, W = o.eau(j), w = seg(u, .15, .5), f = seg(u, .55, 1), oA = [C[0] - .9 * z, C[1] - .45 * z], hA = [oA[0] - .3 * z, oA[1] - .42 * z], hG = [oG[0] + .42 * z, oG[1] + .36 * z], O = u < .5 ? oA : mix([oG[0] + .9 * z, oG[1] - .35 * z], W, f);
    const vw = al * (o.va ? o.va(j) : 1); if (w < 1) { D.bond(oA, C, 1, vw * (1 - w), .16 * z); D.bond(oG, hG, 1, al * (1 - w), .13 * z); }
    if (u < .5) { D.bond(oA, hA, 1, vw, .13 * z); B.bille('H', ...hA, .22 * z, vw, nm ? 'H' : ''); const hh = mix(hG, [oA[0] + .3 * z, oA[1] - .42 * z], w); B.bille('H', ...hh, .22 * z, al, nm ? 'H' : ''); B.bille('O', ...oA, .33 * z, vw, nm ? 'O' : ''); } else eaux.push([O, f]);
    B.bille('O', ...oG, .33 * z, al, nm ? 'O' : ''); B.bille('C', ...g, .35 * z, al, nm ? 'C' : '');
  }
  for (const [O, f] of eaux) B.eau(O[0], O[1], L(.72 * z, o.ze || .8, f), -1.57, al * (o.ve === undefined ? 1 : o.ve));
}
/* a whole fat as a comb: a short back and three tails that point to the right (a = 0). p = how much the tails bend */
function peigne(x, y, z, a, al, p, t, ph = 0, nt = 3) {
  if (al < .01) return; const c = Math.cos(a), s = Math.sin(a), Q = (u, v) => [x + z * (u * c - v * s), y + z * (u * s + v * c)];
  for (let j = 0; j < nt; j++) { const P = []; for (let i = 0; i <= 16; i++) { const l = i / 16 * 3.7, m = Math.max(0, l - 1.8); P.push(Q(l * 1 - m * (1 - Math.cos(.75 * p)), (1 - j) * .52 + .045 * Math.sin(l * 5 + j) - m * Math.sin(.75 * p) + .05 * p * Math.sin(t * 2 + l + j + ph))); } B.cordon(P, ['#a8741c', '#f0b83e', '#ffe6a6'], .30 * z, al); }
  B.cordon([Q(0, .62), Q(0, -.62)], ['#0c5a36', '#1d9a62', '#8fe0b8'], .42 * z, al);
}
/* the four rings of steroids. (x, y) = middle of the first ring, z = length of a side. n = cholesterol, testo or oestro; k = how much is drawn; or = light in the rings */
function steroide(x, y, z, al, n, k = 1, or = 0, t = 0) {
  if (al < .01) return; const S = 1.7320508, hex = (a, b) => Array.from({ length: 6 }, (_, i) => { const q = (30 + 60 * i) * Math.PI / 180; return [x + z * (a + Math.cos(q)), y + z * (b + Math.sin(q))]; }), A = hex(0, 0), Bb = hex(S, 0), C = hex(S * 1.5, 1.5), cx = S * 1.5 + .866, Dd = [[cx, 2], [cx, 1], [cx + .951, .691], [cx + 1.539, 1.5], [cx + .951, 2.309]].map(([a, b]) => [x + z * a, y + z * b]);
  const R = [A, Bb, C, Dd], tr = (p, q, v = 1, w = .16) => { B.ligne([p, q], '#3a4152', w * z, al * v); }, sub = (p, a, l) => [p[0] + z * l * Math.cos(a * Math.PI / 180), p[1] + z * l * Math.sin(a * Math.PI / 180)];
  R.forEach((r, i) => { const v = seg(k * 4, i, i + .8); if (v > .01) { B.ligne(r, '#7a4fd6', 0, al * v * (.22 + .3 * or * (.6 + .4 * Math.sin(t * 4 + i))), { ferme: 1, fond: '#8a5cf0' }); B.ligne(r, '#3a4152', .16 * z, al * v, { ferme: 1 }); } });
  const db = (p, q, m) => { const f = .16; const u = [(m[0] - (p[0] + q[0]) / 2) * f, (m[1] - (p[1] + q[1]) / 2) * f]; B.ligne([mix([p[0] + u[0], p[1] + u[1]], [q[0] + u[0], q[1] + u[1]], .1), mix([p[0] + u[0], p[1] + u[1]], [q[0] + u[0], q[1] + u[1]], .9)], '#3a4152', .11 * z, al); }, ml = (a, b) => [x + z * a, y + z * b];
  if (k < 1) return; const O = (p, txt) => D.ball(B.C.O, p[0], p[1], .46 * z, al, z * D.u > 20 ? txt : '', { tc: '#fff', ts: txt.length > 1 ? .72 : 1 });
  const c3 = A[3], c10 = A[0], c13 = Dd[0], c17 = Dd[4], o3 = sub(c3, 210, 1.05), o17 = sub(c17, 62, 1.05);
  if (n === 'testo') { B.ligne([[c3[0] - .06 * z, c3[1] + .1 * z], [o3[0] - .06 * z, o3[1] + .1 * z]], '#3a4152', .1 * z, al); B.ligne([[c3[0] + .06 * z, c3[1] - .1 * z], [o3[0] + .06 * z, o3[1] - .1 * z]], '#3a4152', .1 * z, al); } else tr(c3, o3);
  tr(c13, sub(c13, 90, .8)); if (n !== 'oestro') tr(c10, sub(c10, 90, .8)); if (n === 'oestro') { db(A[0], A[1], ml(0, 0)); db(A[2], A[3], ml(0, 0)); db(A[4], A[5], ml(0, 0)); } if (n === 'testo') db(A[4], A[5], ml(0, 0)); if (n === 'cholesterol') db(Bb[3], Bb[4], ml(S, 0));
  if (n === 'cholesterol') { let p = c17, a = [75, 15, 75, 15, 75, 15], i = 0; for (const q of a) { const e = sub(p, q - 25, .85); tr(p, e); if (i === 0) tr(e, sub(e, 150, .7)); if (i === 4) tr(e, sub(e, 110, .7)); p = e; i++; } } else { tr(c17, o17); O(o17, 'OH'); }
  O(o3, n === 'testo' ? 'O' : 'OH');
}

function creerFilm({ at, SC, _, LG }) {
  const T = {
    beurre: at(0, 0, 'beurre'), huile: at(0, 0, 'huile'), atomes: at(0, 1, 'atomes'), forme: at(0, 2, 'forme'),
    chaine: at(1, 0, 'chaine'), cooh: at(1, 0, 'cooh'), gras: at(1, 0, 'gras'), tete: at(1, 1, 'tete'), aucune: at(1, 1, 'aucune'), rass: at(1, 2, 'rassemblent'),
    gly: at(2, 0, 'glycerol'), trois: at(2, 0, 'trois'), eau: at(2, 1, 'eau'), ester: at(2, 1, 'ester'), tri: at(2, 2, 'tri'), ener: at(2, 2, 'energie'),
    sat: at(3, 0, 'sature'), droite: at(3, 0, 'droite'), rang: at(3, 1, 'rangent'), sol: at(3, 1, 'solide'), dbl: at(3, 2, 'double'), plie: at(3, 2, 'plie'), ins: at(3, 2, 'insature'), mal: at(3, 3, 'mal'), liq: at(3, 3, 'liquide'),
    pho: at(4, 0, 'phosphate'), pl: at(4, 0, 'pl'), att: at(4, 1, 'attire'), fui: at(4, 1, 'fuient'), couches: at(4, 2, 'couches'), memb: at(4, 2, 'membrane'),
    ste: at(5, 0, 'ste'), ann: at(5, 0, 'anneaux'), chol: at(5, 1, 'chol'), testo: at(5, 1, 'testo'), oestro: at(5, 1, 'oestro'), cire: at(5, 2, 'cire'), roule: at(5, 2, 'roule')
  };
  const H = i => hasard(i), GR = '#ffe6b8', VE = '#c9efd9';
  const P4 = (x, y, z, al) => { for (const a of [35, 145, 90]) { const q = [x + .95 * z * Math.cos(a * Math.PI / 180), y + .95 * z * Math.sin(a * Math.PI / 180)]; D.bond([x, y], q, 1, al, .17 * z); B.bille('O', q[0], q[1], .34 * z, al, z > .9 ? (a === 90 ? 'O' : 'O⁻') : ''); } B.bille('P', x, y, .5 * z, al, 'P'); };
  /* a leaf with drops that roll down */
  const feuille = (x, y, z, al, t, n = 3) => { B.img('feuille', x, y, z, al); for (let i = 0; i < n; i++) { const u = ((t * .16 + i / n) % 1), px = L(-2.2, 3.1, u), py = .42 - .23 * px - (u < .88 ? 0 : 60 * (u - .88) ** 2); const r = .2 + .05 * H(i + 4); D.ball('#6cc0f5', x + z * px, y + z * py, r * z, al * seg(u, 0, .06) * (1 - seg(u, .93, 1))); } };

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, X = v ? 2.95 : 5.8, w = v ? 5.5 : 10.4, h = v ? 9.6 : 7.4, f = seg(t, T.forme - .8, T.forme), y1 = v ? 2 : 1.2, y2 = v ? -2.4 : -2.2;
      [[-X, T.beurre], [X, T.huile]].forEach(([x, m], i) => { const al = Math.max(.2 * seg(t, s, s + .5), seg(t, m - .35, m + .2)); B.plaque(x, 0, w, h, al, 'rgba(255,255,255,.85)', .4); i ? B.img('huile', x, y1 + (v ? -.1 : .35), v ? .95 : .92, al) : B.img('beurre', x, y1, v ? .92 : 1.4, al);
        const n = v ? 5 : 9, r = v ? .36 : .42, g = f; for (let j = 0; j < n; j++) { const q = seg(t, T.atomes - .3 + j * .07, T.atomes + j * .07) * (1 - f), k = (v ? ['C', 'H', 'O', 'H', 'C'] : ['C', 'H', 'H', 'C', 'H', 'O', 'H', 'C', 'H'])[j]; B.bille(k, x + (j - (n - 1) / 2) * r * 2.5, y2 + .12 * Math.sin(t * 2 + j), r, q, k); } if (g > 0) peigne(x - (v ? 1.7 : 2.3), y2 + (i ? .6 : 0) * g, v ? .95 : 1.2, 0, g, i ? 1 : 0, t); });
    },

    1(t) {
      const v = D.v, s = SC[1].t0, b1 = SC[1].beats[1].t0, b2 = SC[1].beats[2].t0, n = 16, z = v ? .62 : 1.18, a = seg(t, s, s + .4) * (1 - seg(t, b2 - .2, b2 + .3)), g = seg(t, b2 + .1, b2 + .6), x = v ? -3.4 : -7.7, y = v ? .2 : .1;
      if (a > .012) { gras(x, y, n, z, a, { vu: i => i ? seg(t, s + .3 + (i - 1) * (T.chaine + .6 - s) / 17, s + .6 + (i - 1) * (T.chaine + .6 - s) / 17) : seg(t, T.cooh - .5, T.cooh) }); const c = vu(t, T.cooh - .1, b1 + .2); D.ring(x - .35 * z, y + .15 * z, 1.45 * z, a * c, GOLD, .12); D.pill(_('carboxyle', 'carboxyl'), v ? x + .5 : x, y - (v ? 1.75 : 2.6), { al: a * c, size: .5, bg: GR }); D.pill(_('acide gras', 'fatty acid'), v ? 1 : 2.5, y + (v ? 2 : 2.6), { al: a * vu(t, T.gras - .1, b1 + .1), size: .54, bg: GR });
        const e = seg(t, b1 + .2, b1 + .9), k = seg(t, T.tete - .7, T.tete + .1), zw = v ? .85 : 1.05; [[-2.1, -.5, 0], [-1.3, 1.75, -1.1], [-1.2, -1.75, 1.2]].forEach(([dx, dy, an], i) => { const p = [x + dx * z * (v ? 1.35 : 1) - (1 - k) * 1.2, y + dy * z * (v ? 1.3 : 1) + (1 - k) * (i - .8) * .8]; B.faible(p, [x - (i === 1 ? .1 : .9) * z, y + (i === 1 ? 1.0 : -.45) * z], a * seg(k, .8, 1)); B.eau(p[0] + .04 * Math.sin(t * 2 + i), p[1], zw * .8, Math.atan2(y - p[1], x - p[0]) + (i ? .9 : .9), a * e); });
        const m = v ? 5 : 8; for (let j = 0; j < m * 2; j++) { const up = j < m ? 1 : -1, X = x + (v ? 1.9 : 3.2) + (j % m) * (v ? 1.5 : 1.78), u = (t * .45 + H(j + 3)) % 1, app = Math.abs(Math.sin(u * Math.PI)) ** .6, Y = y + up * ((v ? 3.6 : 3.3) - (v ? 1.5 : .85) * app); B.eau(X + .1 * Math.sin(t + j), Y, zw * .72, -1.57 + up * -1.57 + .5 * Math.sin(t + j * 2), a * e * (.35 + .65 * seg(t, T.aucune - .8, T.aucune - .2))); }
        D.pill(_('aucune charge', 'no charge'), v ? 1 : 2.5, y + (v ? -4.9 : 0) + (v ? 0 : 0), { al: a * seg(t, T.aucune - .1, T.aucune + .3) * (v ? 1 : 0), size: .5, bg: '#ffd0ca' }); if (!v) D.pill(_('aucune charge', 'no charge'), 9.9, 3.6, { al: a * seg(t, T.aucune - .1, T.aucune + .3), size: .5, bg: '#ffd0ca' }); }
      if (g > 0) { const w = v ? 7.6 : 9.5, h = v ? 7.6 : 6.6, y0 = v ? -3.9 : -3.4, k = seg(t, T.rass - .9, T.rass + 1.4), top = y0 + h * .72, e = .95 * k; B.verre(0, y0, w, h, .72, 'rgba(150,200,245,.55)', g, () => { const gr = D.g; if (e > .02) { B.ligne([[-w / 2 + .05, top], [w / 2 - .05, top], [w / 2 - .05, top + e], [-w / 2 + .05, top + e]], '#f0b83e', 0, g * .92, { ferme: 1, fond: '#ffcf57' }); B.ligne([[-w / 2 + .1, top + e], [w / 2 - .1, top + e]], '#fff1b8', .09, g); }
          for (let i = 0; i < 16; i++) { const d = b2 + .2 + H(i + 9) * (T.rass + .5 - b2), u = seg(t, d, d + 1.5), x0 = (H(i + 1) - .5) * w * .82, yy = L(y0 + .7 + H(i + 5) * h * .5, top + .1, u), r = .24 + .16 * H(i + 2); D.ball('#ffc83d', x0 + .1 * Math.sin(t * 1.5 + i), yy, r, g * (1 - seg(u, .9, 1))); } }); D.pill(_('huile', 'oil'), v ? 0 : w / 2 + 1.6, v ? top + e + .8 : top + .5, { al: g * seg(t, T.rass, T.rass + .4), size: .5, bg: GR }); D.pill(_('eau', 'water'), v ? 0 : w / 2 + 1.6, v ? y0 + 1.6 : y0 + 2, { al: g, size: .5, bg: '#cfeaff' }); }
    },

    2(t) {
      const v = D.v, s = SC[2].t0, b1 = SC[2].beats[1].t0, b2 = SC[2].beats[2].t0, f = seg(t, T.ener - 1.7, T.ener - 1.2), a = seg(t, s, s + .5) * (1 - f), gx = v ? -4.7 : -7.6, z = v ? .6 : .92, h = v ? 2.35 : 2.35, y = v ? .8 : -.35;
      if (a > .012) { const d0 = T.eau - 1.6, q = j => Math.max(0, seg(t, d0 + j * .75, d0 + 1.5 + j * .75)), va = j => seg(t, T.trois - .9 + j * .3, T.trois - .3 + j * .3), ve = 1 - seg(t, b2 - .3, b2 + .2); trigly(gx, y, h, 16, z, a, q, { va, loin: v ? 1.5 : 3, eau: j => v ? [(j - 1) * 2.6, -4.6] : [-10.6, (1 - j) * h], ze: .95, ve });
        D.pill(_('glycérol', 'glycerol'), v ? gx + 1.4 : gx, v ? y + h + 1.6 : 3.75, { al: a * vu(t, T.gly - .1, T.eau - 1.4), size: .5, bg: VE });
        const e = vu(t, T.ester - .2, b2 + .1); for (const j of [0, 1, 2]) D.ring(gx + 1.35 * z, y + (1 - j) * h + .15 * z, 1.05 * z, a * e, GOLD, .1); D.pill(_('liaison ester', 'ester bond'), v ? gx + 3 : gx + 1.6, v ? y + h + 1.7 : 3.75, { al: a * e, size: .48, bg: GR }); D.pill(_('triglycéride', 'triglyceride'), v ? 0 : 0, v ? 5 : 3.75, { al: a * seg(t, T.tri - .1, T.tri + .3), size: .54, bg: GR }); }
      if (f > 0) { const g = f, X = v ? -2.6 : -6, w = v ? 7.6 : 14, kk = seg(t, T.ener - 1, T.ener + .4); [[37, 'beurre', '#f0b83e', _('1 g de graisse', '1 g of fat')], [17, 'cube', '#3f8df0', _('1 g de sucre', '1 g of sugar')]].forEach(([e, im, c, n], i) => { const yy = v ? (i ? -2.6 : 2.2) : (i ? -2 : 1.9), xi = v ? -4.2 : -8.8; B.img(im, xi, yy, v ? (i ? .75 : .52) : (i ? 1 : .85), g); const l = w * e / 37 * kk; if (l > .5) B.cordon([[X + .5, yy], [X + l - .5, yy]], [c, c, '#ffffff'], 1.15, g); B.mots(n, X + .1, yy + 1.15, .5, g, { al: 'left' }); D.pill(`${Math.round(e * kk)} kJ`, X + Math.max(l, 1.6) - 1.4, yy, { al: g, size: .52, bg: '#ffffff' }); }); }
    },

    3(t) {
      const v = D.v, s = SC[3].t0, B1 = SC[3].beats, b1 = B1[1].t0, b2 = B1[2].t0, b3 = B1[3].t0, n = 16, z = v ? .68 : 1.18, x = v ? -4.1 : -7.8;
      const a0 = seg(t, s, s + .5) * (1 - seg(t, b1 - .2, b1 + .2)), a1 = seg(t, b1, b1 + .5) * (1 - seg(t, b2 - .2, b2 + .2)), a2 = seg(t, b2, b2 + .5) * (1 - seg(t, b3 - .2, b3 + .2)), a3 = seg(t, b3, b3 + .5);
      if (a0 > .012) { const y = v ? .3 : 0; gras(x, y, n, z, a0); const e = seg(t, T.droite - .5, T.droite + .3); D.arrow(x + .5, y - (v ? 1.7 : 2.3), x + .5 + (15 * .866 * z - .4) * Math.max(.02, e), y - (v ? 1.7 : 2.3), a0 * seg(e, 0, .1), GREEN, .11); D.pill(_('saturé', 'saturated'), v ? 0 : 0, y + (v ? 2.2 : 2.7), { al: a0 * seg(t, T.sat - .1, T.sat + .3), size: .54, bg: GR }); }
      const image = (al, im, txt, m, bg) => { B.img(im, v ? -2.9 : -8.9, v ? -3.6 : .5, im === 'huile' ? (v ? .8 : 1.35) : (v ? .95 : 1.15), al); D.pill(txt, v ? 2.4 : -8.9, v ? -3.6 : -3.4, { al: al * seg(t, m - .1, m + .3), size: .56, bg }); };
      if (a1 > .012) { const k = seg(t, b1 + .1, T.rang + .3), zz = v ? .95 : 1.28, R = v ? 3 : 4, Cc = v ? 2 : 3; for (let j = 0; j < R; j++) for (let i = 0; i < Cc; i++) { const q = i * 7 + j * 3, sens = 1, X = (v ? -4.9 : -4.6) + i * (v ? 5.0 : 5.3) * 1, Y = (v ? 2.2 : 0) + ((R - 1) / 2 - j) * 1.62 * zz, w = 1 - k; peigne(X + w * (H(q) - .5) * 2, Y + w * (H(q + 1) - .5) * 2 + .02 * Math.sin(t * 5 + q), zz, w * (H(q + 2) - .5) * 1.4, a1, 0, t, q); } image(a1, 'beurre', _('solide', 'solid'), T.sol, GR); }
      if (a2 > .012) { const k = seg(t, T.dbl - .7, T.dbl + .1), p = seg(t, T.plie - .5, T.plie + .5), y = v ? 1.6 : 1.7 * p + .1, P = gras(x, y, n, z, a2, { d: 7, k, p }); const c = P[7], e = P[8]; if (k > 0) for (const [q, i] of [[c, -1], [e, 1]]) { const u = seg(t, T.dbl - .9, T.dbl + .8), s1 = i < 0 ? -1 : 1; B.bille('H', q[0] + i * .4 * z + i * u * 1.6, q[1] + s1 * (.7 * z + u * 2.2), .22 * z, a2 * (1 - seg(u, .7, 1)), z * D.u > 34 ? 'H' : ''); } D.ring((c[0] + e[0]) / 2, (c[1] + e[1]) / 2, 1.05 * z, a2 * seg(t, T.dbl - .1, T.dbl + .3), GOLD, .12); D.pill(_('liaison double', 'double bond'), (c[0] + e[0]) / 2 + (v ? 1.4 : 2.4), (c[1] + e[1]) / 2 + (v ? 1.7 : 1.9), { al: a2 * seg(t, T.dbl - .1, T.dbl + .3), size: .5, bg: GR }); D.pill(_('insaturé', 'unsaturated'), v ? -2.4 : -4.5, v ? -2.4 : -2.6, { al: a2 * seg(t, T.ins - .1, T.ins + .3), size: .54, bg: GR }); }
      if (a3 > 0) { const zz = v ? .84 : 1.02, M = v ? [[-4.7, 4.3, -.05], [.5, 4.2, .05], [-4.6, 1.5, .12], [4.4, .5, 3.0]] : [[-4.9, 3.0, -.02], [.6, 3.1, .08], [10.6, 1.4, 3.05], [-4.7, .3, .14], [.8, .2, -.05], [10.4, -2.0, 2.98], [-5.0, -2.3, .05], [.5, -2.4, .12]]; M.forEach(([X, Y, an], i) => peigne(X + .3 * Math.sin(t * .9 + i * 2), Y + .2 * Math.cos(t * .8 + i * 1.7), zz, an + .12 * Math.sin(t * .7 + i), a3, 1, t, i)); image(a3, 'huile', _('liquide', 'liquid'), T.liq, GR); }
    },

    4(t) {
      const v = D.v, s = SC[4].t0, b1 = SC[4].beats[1].t0, b2 = SC[4].beats[2].t0, a = seg(t, s, s + .5) * (1 - seg(t, b2 - .1, b2 + .4)), g = seg(t, b2 + .1, b2 + .6), z = v ? 1.5 : 1.16, x = 0, y = v ? 1.4 : .9;
      if (a > .012) { const k = seg(t, T.pho - 1.3, T.pho - .1); D.tourne(x, y, -Math.PI / 2, () => peigne(x, y, z, 0, a, 0, t, 0, 2)); // the third tail leaves, the phosphate takes its place
        const xt = x - .52 * z - k * 3.2; if (k < 1) B.cordon(Array.from({ length: 12 }, (_, i) => [xt + .05 * Math.sin(i), y - .15 - i / 11 * 3.7 * z + .2]), ['#a8741c', '#f0b83e', '#ffe6a6'], .30 * z, a * (1 - k)); const px = x - .52 * z - (1 - seg(k, .3, 1)) * 4, py = y + 1.05 * z; if (k > .3) { B.ligne([[x - .52 * z, y], [px, py]], '#8b97ad', .16 * z, a * seg(k, .85, 1)); P4(px, py, .78 * z, a * seg(k, .3, .5)); }
        D.pill(_('phosphate', 'phosphate'), px - (v ? 3 : 3.4), py, { al: a * vu(t, T.pho - .1, b1 + .1), size: .5, bg: '#ffd9b8' }); const w = seg(t, T.att - .9, T.att); [[-1.9, .2], [-1.3, 1.5], [.9, 1.35], [1.5, .1]].forEach(([dx, dy], i) => { const q = [px + dx * z * .95 + (dx > 0 ? 1 : -1) * (1 - w) * 1.5, py + dy * z * .85]; B.faible(q, [px + dx * .45 * z, py + dy * .5 * z], a * seg(w, .8, 1)); B.eau(q[0], q[1] + .04 * Math.sin(t * 2 + i), v ? .82 : .9, Math.atan2(py - q[1], px - q[0]) + .9, a * w); });
        const fu = seg(t, T.fui - .9, T.fui + .3); for (let i = 0; i < 6; i++) { const sg = i % 2 ? 1 : -1, yy = y - (.9 + Math.floor(i / 2) * 1.42) * (v ? 1.1 : 1), xx = x + sg * (1.7 + 1.3 * fu + .25 * Math.sin(t * 1.3 + i)); B.eau(xx, yy, v ? .82 : .9, sg > 0 ? .4 * Math.sin(t + i) : Math.PI + .4 * Math.sin(t + i), a * seg(t, T.att + .1, T.att + .7)); }
        D.pill(_('tête', 'head'), v ? 3.9 : 5.4, py, { al: a * seg(t, T.att - .1, T.att + .3), size: .52, bg: '#ffd9b8' }); D.pill(_('queues', 'tails'), v ? 4.6 : 5.4, y - (v ? 5.2 : 2.6), { al: a * seg(t, T.fui - .1, T.fui + .3), size: .52, bg: GR }); }
      if (g > 0) { const S = v ? 1.55 : 1.75, n = v ? 11 : 20, pas0 = .62 * S, k0 = b2 + .4, k1 = T.couches + .5; B.milieux(1.6 * S, -1.6 * S, g * seg(t, k1 - .6, k1 + .3)); for (let i = 0; i < n * 2; i++) { const haut = i < n ? 1 : -1, d = H(i + 40) * .6, k = seg(t, k0 + d, k1 - .6 + d), X = (i % n - (n - 1) / 2) * pas0, Y = haut * 1.3 * S, x0 = (H(i + 1) - .5) * (v ? 10 : 21), y0 = (H(i + 7) - .5) * (v ? 9.5 : 6.6), px = L(x0, X, k) + (1 - k) * .3 * Math.sin(t + i), py = L(y0, Y, k) + (1 - k) * .3 * Math.cos(t * 1.1 + i) + .04 * Math.sin(t * 1.3 + i), an = (1 - k) * (H(i + 13) - .5) * 5; D.tourne(px, py, an, () => B.lipide(px, py, S, haut, g, t, { ph: i })); }
        D.pill(_('membrane', 'membrane'), 0, v ? 4.8 : 3.65, { al: g * seg(t, T.memb - .1, T.memb + .3), size: .56, bg: '#ffffff' }); D.pill(_('eau', 'water'), v ? -4 : -10, v ? 3.7 : 3.4, { al: g * seg(t, k1, k1 + .4), size: .48, bg: '#cfeaff' }); D.pill(_('eau', 'water'), v ? -4 : -10, v ? -3.7 : -3.4, { al: g * seg(t, k1, k1 + .4), size: .48, bg: '#cfeaff' }); }
    },

    5(t) {
      const v = D.v, s = SC[5].t0, b1 = SC[5].beats[1].t0, b2 = SC[5].beats[2].t0, a0 = seg(t, s, s + .5) * (1 - seg(t, b1 - .2, b1 + .2)), a1 = seg(t, b1, b1 + .5) * (1 - seg(t, b2 - .2, b2 + .2)), a2 = seg(t, b2, b2 + .5);
      if (a0 > .012) { const z = v ? 1.55 : 1.62; steroide(-2.3 * z, -1.05 * z + .1, z, a0, '', .999 * seg(t, s + .1, T.ste + 1.3), seg(t, T.ann, T.ann + .5), t); const c = [[0, 0], [1.732, 0], [2.598, 1.5], [4.27, 1.5]]; c.forEach(([X, Y], i) => B.mots(String(i + 1), -2.3 * z + X * z, -1.05 * z + .1 + Y * z, .7, a0 * seg(t, T.ann - .9 + i * .32, T.ann - .6 + i * .32), { w: 700 })); }
      if (a1 > .012) { const M = [['cholesterol', T.chol, _('cholestérol', 'cholesterol'), GR], ['testo', T.testo, _('testostérone', 'testosterone'), '#cfe0ff'], ['oestro', T.oestro, _('œstradiol', 'estradiol'), '#ffd6e8']]; M.forEach(([n, m, txt, c], i) => { const X = v ? 0 : (i - 1) * 7.8, Y = v ? (1 - i) * 3.75 : 0, al = a1 * Math.max(.2, seg(t, m - .5, m)), z = v ? (i ? .58 : .5) : (i ? .84 : .66), dx = i ? 1.35 * z : 3.1 * z; B.plaque(X, Y, v ? 11 : 7.4, v ? 3.55 : 7.6, al, 'rgba(255,255,255,.85)', .4); steroide((v ? 1.9 : X) - dx, v ? Y - (i ? .55 : .75) : (i ? -.6 : -1), z, al, n, 1, 0, t); D.pill(txt, v ? -3.9 : X, v ? Y + 1.05 : -3.05, { al: a1 * seg(t, m - .1, m + .3), size: v ? .44 : .5, bg: c }); }); }
      if (a2 > .012) { feuille(0, v ? .4 : .1, v ? 1.55 : 2.35, a2, Math.max(0, t - T.roule + 3), 3); D.pill(_('cire', 'wax'), v ? -3.2 : -7.6, v ? -3.2 : -2.9, { al: a2 * seg(t, T.cire - .1, T.cire + .3), size: .56, bg: '#dff0c8' }); }
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, M = [[_('triglycéride :|énergie', 'triglyceride:|energy'), at('bilan', 0, 'tri'), GR], [_('phospholipide :|membrane', 'phospholipid:|membrane'), at('bilan', 0, 'pl'), '#ffd9b8'], [_('stéroïde :|message', 'steroid:|message'), at('bilan', 1, 'ste'), '#e6dcff'], [_('cire :|protection', 'wax:|protection'), at('bilan', 1, 'cire'), '#dff0c8']];
      M.forEach(([n, m, c], i) => { const x = v ? 0 : (i % 2 ? 5.7 : -5.7), y = v ? (1.5 - i) * 2.85 : (i < 2 ? 2.05 : -2.05), al = Math.max(.25 * seg(t, s, s + .5), seg(t, m - .4, m + .1)), w = v ? 11.2 : 11, h = v ? 2.7 : 3.95; B.plaque(x, y, w, h, al, c, .35); const X = v ? 2.6 : x - 2.6, Y = y + (v ? 0 : 0), P = [v ? -2.7 : x + 2.7, y];
        if (i === 0) peigne(X - 1.7 * (v ? .85 : 1.05), Y, v ? .85 : 1.05, 0, al, 0, t); else if (i === 1) { const S = v ? .72 : .95; for (let j = 0; j < 9; j++) for (const q of [1, -1]) B.lipide(X + (j - 4) * .56 * S, Y + q * 1.3 * S, S, q, al, t, { ph: j }); } else if (i === 2) steroide(X - 1.1 * (v ? 1 : 1.2), Y - .4, v ? .5 : .62, al, 'testo', 1, 0, t); else feuille(X, Y - .05, v ? .62 : .78, al, t, 2);
        D.pill(n, P[0], P[1], { al, size: v ? .38 : .44, bg: '#ffffff' }); });
    }
  };
}
const PLANCHES = { plan: d => B.sur(d, () => { const z = .72, gx = -6.4, h = 1.75; trigly(gx, .75, h, 14, z, 1, () => 1, { eau: () => [0, 0], ve: 0, j: 2, d: 7 }); }) };
