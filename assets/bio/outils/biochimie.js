/* Drawings shared by the biochemistry lessons (strand B): loaded after dessin.js and before film.js (outils: 'biochimie' in lecon.js).
   The pictures come from bio/images/images.py. BOITES gives their frame in units: the point (0,0) of a picture
   is the point where B.img puts it, so that the open and the closed enzyme stay in place. */
const BOITES = /*BOITES*/{"suc0":[-4.7,-3.4,4.7,2.6],"suc1":[-4.7,-3.4,4.7,2.6],"suc2":[-4.7,-3.4,4.7,2.6],"suc3":[-4.7,-3.4,4.7,2.6],"recept":[-2.2,-3.4,2.2,3.6],"integ":[-1.9,-2.8,1.9,3.1],"enzm":[-2.2,-2.8,2.2,3.1],"periph":[-1.9,-1.3,1.9,1.3],"glob":[-2,-2,2,2],"canal":[-2.6,-2.8,2.6,2.8],"aqua":[-2.3,-2.8,2.3,2.8],"porte":[-1,-0.8,1,0.8],"port0":[-3,-2.9,3,2.9],"sym0":[-3,-2.9,3,2.9],"port1":[-3,-2.9,3,2.9],"sym1":[-3,-2.9,3,2.9],"pompe0":[-3.4,-4.2,4.3,2.9],"pompe1":[-3.4,-4.2,4.3,2.9],"allo0":[-3.4,-2.9,3.4,2.5],"allo1":[-3.4,-2.9,3.4,2.5],"allo2":[-3.4,-2.9,3.4,2.5],"allo3":[-3.4,-2.9,3.4,2.5],"e1":[-1.9,-1.9,1.9,1.2],"e2":[-1.9,-1.9,1.9,1.2],"e3":[-1.9,-1.9,1.9,1.2],"e4":[-1.9,-1.9,1.9,1.2],"gr_iso":[-1.8,-1.8,1.8,1.8],"gr_hypo":[-2.1,-2.1,2.1,2.1],"gr_hyper":[-1.7,-1.7,1.7,1.7],"patate":[-2.3,-1.7,2.3,1.7],"buche":[-2.6,-1.7,2.8,1.7],"beurre":[-2.7,-1.5,2.7,1.3],"cube":[-1.5,-1.4,1.5,1.4],"pomme":[-1.6,-1.4,1.6,1.9],"huile":[-1.1,-2,1.1,2.4],"oeuf":[-1.3,-1.5,1.3,1.5],"comprime":[-1.5,-1.3,1.5,1.3],"glc":[-1.1,-1.1,1.1,1.1],"gal":[-1.1,-1.1,1.1,1.1],"fru":[-1.1,-1.1,1.1,1.1],"rib":[-1.1,-1.1,1.1,1.1],"dex":[-1.1,-1.1,1.1,1.1],"man":[-1.1,-1.1,1.1,1.1],"suc4":[-4.7,-3.4,4.7,2.6],"suc5":[-4.7,-3.4,4.7,2.6],"suc6":[-4.7,-3.4,4.7,2.6],"gelee":[-2.6,-2.8,2.6,1.7],"flaque":[-2.6,-2.8,2.6,1.7],"ananas":[-1.7,-1.7,1.7,1.7],"conserve":[-1.6,-1.9,1.6,2.0],"carotte0":[-3.6,-2.2,2.5,1.5],"carotte1":[-3.6,-2.2,2.5,1.5],"oeufcuit":[-2.5,-1.5,2.5,1.5],"estomac":[-2.6,-2.4,1.9,2.7],"intestin":[-2.4,-2.1,2.4,2.0],"amy0":[-4.7,-3.4,4.7,2.6],"amy1":[-4.7,-3.4,4.7,2.6],"amy2":[-4.7,-3.4,4.7,2.6],"amy3":[-4.7,-3.4,4.7,2.6],"amy4":[-4.7,-3.4,4.7,2.6],"amy5":[-4.7,-3.4,4.7,2.6],"amy6":[-4.7,-3.4,4.7,2.6],"foie":[-2.9,-1.8,2.9,1.7],"feuille":[-3.5,-1.6,4.0,1.6],"poele":[-3.2,-2.7,6.0,2.7],"oeufcru":[-2.5,-1.5,2.5,1.5],"jaune":[-2.5,-1.5,2.5,1.5],"bA":[-1.35,-0.9,1.25,0.9],"bG":[-1.35,-0.9,1.25,0.9],"bC":[-0.9,-0.9,0.9,0.9],"bT":[-0.9,-0.9,0.9,0.9],"bU":[-0.9,-0.9,0.9,0.9],"pipette":[-0.6,0,0.6,4.4],"lunettes":[-2.3,-0.8,2.3,0.8],"fromage":[-2.5,-1.75,2.5,1.75],"pain":[-2.6,-1.3,2.6,1.2],"levure":[-1.5,-1.7,2.0,2.2],"cuve":[-1.8,-3.2,1.8,2.85],"lac0":[-4.7,-3.4,4.7,2.6],"lac1":[-4.7,-3.4,4.7,2.6],"pec0":[-4.7,-3.4,4.7,2.6],"pec1":[-4.7,-3.4,4.7,2.6],"chy0":[-4.7,-3.4,4.7,2.6],"chy1":[-4.7,-3.4,4.7,2.6],"tpa":[-3.3,-2.7,3.3,2.7],"plg":[-3.3,-2.7,3.3,2.7],"pls":[-3.3,-2.7,3.3,2.7],"noyau":[-2.2,-2.2,2.2,2.2],"rer":[-3.9,-2.0,3.9,2.1],"golgi":[-3.2,-2.2,3.2,2.0],"lyso":[-1.7,-1.7,1.7,1.7],"ribo":[-1.5,-1.4,1.5,1.8],"rel":[-4.8,-3.0,4.8,3.3]}/*FIN*/;
const B = {
  C: { C: '#3a4152', O: '#e2332b', H: '#f3f4fa', N: '#3c5be0', S: '#dcbf16', P: '#f5a81c', Na: '#8a5cf0', K: '#149a86', Cl: '#5cb547', R: '#a06bf0' },
  R: { C: .42, O: .38, H: .27, N: .39, S: .46, P: .47, R: .5 },
  /* names the pictures that a lesson needs */
  images: (...n) => charger(Object.fromEntries(n.map(k => [k, `/bio/outils/biochimie/${k}.webp`]))),
  /* the same drawings on another canvas (PLANCHES, activities): B.sur(d, () => { ... }) */
  sur(d, f) { const a = D; D = d; try { f(); } finally { D = a; } },
  img(n, x, y, s = 1, al = 1, rot = 0) {
    const q = BOITES[n]; if (!q || al < .01) return;
    const cx = (q[0] + q[2]) / 2 * s, cy = (q[1] + q[3]) / 2 * s, c = Math.cos(rot), i = Math.sin(rot);
    D.pic(n, x + cx * c - cy * i, y + cx * i + cy * c, (q[2] - q[0]) * s, al, rot);
  },
  /* pictures n0, n1, n2... one shape turning into another: k from 0 to 1 */
  serie(n, k, x, y, s = 1, al = 1, rot = 0) {
    let m = 1; while (BOITES[n + (m + 1)]) m++; const f = cl(k) * m, i = Math.min(m - 1, Math.floor(f)), r = f - i;
    this.img(n + i, x, y, s, al, rot); if (r > .02) this.img(n + (i + 1), x, y, s, al * r, rot);
  },
  /* draws f in a frame of its own: its (0,0) is at x, y, and one unit is z times as long */
  dans(x, y, z, f) { const { ox, oy, u } = D; D.ox = D.X(x); D.oy = D.Y(y); D.u = u * z; try { f(); } finally { D.ox = ox; D.oy = oy; D.u = u; } },
  /* f draws around (x, y), turned by a */
  tourne(x, y, a, f) { D.tourne(x, y, a, f); },
  alpha(al, f) { if (al < .01) return; const g = D.g; g.save(); f(); g.restore(); },
  bille(k, x, y, r, al = 1, txt, o) { D.ball(this.C[k] || k, x, y, r, al, txt === undefined ? '' : txt, { tc: 'HSP'.includes(k) || k === 'Cl' ? INK : '#fff', ...o }); },
  mots(s, x, y, size, al = 1, o = {}) { if (al < .01) return; D.big(s, x, y, size, al, { w: 650, min: 11, ...o }); },
  /* a label and a thin line to what it names */
  nom(s, x, y, tx, ty, al = 1, o = {}) {
    if (al < .02) return; const g = D.g; g.globalAlpha = al; g.strokeStyle = o.c || INK; g.lineCap = 'round'; g.lineWidth = Math.max(1.4, .05 * D.u);
    g.beginPath(); g.moveTo(D.X(x), D.Y(y)); g.lineTo(D.X(tx), D.Y(ty)); g.stroke(); g.fillStyle = o.c || INK; g.beginPath(); g.arc(D.X(tx), D.Y(ty), Math.max(2.4, .09 * D.u), 0, 7); g.fill(); g.globalAlpha = 1;
    D.pill(s, x, y, { al, ...o });
  },
  ligne(p, c, w, al = 1, o = {}) {
    if (al < .01) return; const g = D.g; g.globalAlpha = al; g.strokeStyle = c; g.lineWidth = w * D.u; g.lineCap = o.cap || 'round'; g.lineJoin = 'round'; if (o.tirets) g.setLineDash(o.tirets.map(v => v * D.u));
    g.beginPath(); p.forEach((q, i) => i ? g.lineTo(D.X(q[0]), D.Y(q[1])) : g.moveTo(D.X(q[0]), D.Y(q[1]))); if (o.ferme) g.closePath(); if (o.fond) { g.fillStyle = o.fond; g.fill(); } if (w) g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
  },
  /* hydrogen bond, or another weak attraction */
  faible(p, q, al = 1, c = '#4a72d8', w = .1) { this.ligne([p, q], c, w, al, { tirets: [.02, .22] }); },
  /* a round cord with light on top */
  cordon(p, tons, w, al = 1) { this.ligne(p, tons[0], w, al); const d = p.map(q => [q[0], q[1] + w * .1]); this.ligne(d, tons[1], w * .74, al); this.ligne(p.map(q => [q[0], q[1] + w * .24]), tons[2], w * .2, al); },
  courbe(p, n = 8) { /* a soft line through the points */ const r = []; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)]; for (let j = 0; j < n; j++) { const t = j / n, u = t * t, v = u * t; r.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * v))); } } r.push(p[p.length - 1]); return r; },

  /* ---- molecules ---- */
  /* water: the oxygen is at x, y; a = direction of the open side, between the two hydrogens. ch: shows the partial charges */
  eau(x, y, z = 1, a = -Math.PI / 2, al = 1, o = {}) {
    if (al < .01) return []; const h = [-1, 1].map(s => [x + Math.cos(a + s * .91) * .62 * z, y + Math.sin(a + s * .91) * .62 * z]);
    for (const q of h) this.bille('H', q[0], q[1], .30 * z, al, o.nu ? '' : 'H'); this.bille('O', x, y, .46 * z, al, o.nu ? '' : 'O');
    if (o.ch) { this.mots('2δ⁻', x - Math.cos(a) * .85 * z, y - Math.sin(a) * .85 * z, .36 * z, al * o.ch, { c: '#b3261e', w: 700 }); for (const s of [-1, 1]) this.mots('δ⁺', x + Math.cos(a + s * .91) * 1.2 * z, y + Math.sin(a + s * .91) * 1.2 * z, .36 * z, al * o.ch, { c: '#1f55e0', w: 700 }); }
    return h;
  },
  /* M = { a: { name: [kind, x, y, text] }, b: [[name, name, 1 or 2]] }. o.montre(name) = 0 to 1 shows an atom little by little; o.dep(name) moves it */
  mol(M, x, y, z = 1, al = 1, o = {}) {
    if (al < .01) return {}; const q = {}, vu = k => o.montre ? cl(o.montre(k)) : 1;
    for (const k in M.a) { const [n, X, Y, s] = M.a[k], d = o.dep ? o.dep(k) || [0, 0] : [0, 0], c = Math.cos(o.rot || 0), i = Math.sin(o.rot || 0), fx = o.miroir ? -1 : 1; q[k] = [x + (X * fx * c - Y * i + d[0]) * z, y + (X * fx * i + Y * c + d[1]) * z, n, s]; }
    if (o.ombre !== 0) for (const k in q) D.shade(q[k][0], q[k][1], this.R[q[k][2]] * z, al * vu(k));
    for (const [a, b, n] of M.b) D.bond(q[a], q[b], n || 1, al * Math.min(vu(a), vu(b)) * (o.lien ? cl(o.lien(a, b)) : 1), .18 * z);
    for (const k in q) { const [X, Y, n, s] = q[k], v = vu(k); if (v > .01) this.bille(n, X, Y, this.R[n] * z * (v < 1 ? .6 + .4 * pop(v) : 1), al * Math.min(1, v * 2), s === undefined ? n : s, { ts: String(s === undefined ? n : s).length > 1 ? .85 : 1.05 }); }
    return q;
  },
  /* a sugar as a flat tile: glc, gal, fru, rib, dex. (x, y) is its middle, r its radius */
  sucre(n, x, y, r, al = 1, rot = 0, txt) { r < .5 ? D.pic('ombre', x + .16 * r, y - .26 * r, r * 2.5, al * .3) : D.shade(x, y, r * .8, al * .8); this.img(n, x, y, r, al, rot); if (txt) this.mots(txt, x, y, r * .5, al, { c: '#fff', w: 700, min: 8 }); },
  /* two sugars joined by an oxygen, as seen by an enzyme: e = how far apart they are, tord = how much the bond is bent */
  duo(a, b, x, y, r = 1, al = 1, o = {}) {
    const e = 1.22 * r + (o.e || 0), k = o.tord || 0, dy = -.28 * k * r;
    if (!o.coupe) this.pont(x - e + r * .8, y + dy, x + e - r * .8, y + dy, .23 * r, al);
    this.sucre(a, x - e, y, r, al, .16 * k); this.sucre(b, x + e, y, r, al, -.16 * k);
  },
  /* two sugars that join: p from 0 (apart, with OH and HO) to 1 (joined, the water has left). d = how far the water goes away */
  joindre(p, x, y, r, al, o = {}) {
    const bille = (n, p, r, al, txt) => this.bille(n, p[0], p[1], r, al, txt);
    const e = seg(p, .35, .75), l = r * 1.5, xa = x - L(l + r * 1.35, l, e), xb = x + L(l + r * 1.35, l, e), w = seg(p, .12, .45), f = seg(p, .72, 1), z = r * .62, oB = [xb - l, y], oA0 = [xa + l, y], W = [x + (o.dx || 0) * f, y + r * 1.75 + (o.dy === undefined ? 1.2 : o.dy) * f], a = -Math.PI / 2;
    const hA0 = [oA0[0] + .52 * z, oA0[1] + .56 * z], hB0 = [oB[0] - .52 * z, oB[1] + .56 * z], OW = mix(oA0, W, w), h1 = mix(hA0, [W[0] + Math.cos(a + .91) * .72 * z, W[1] + Math.sin(a + .91) * .72 * z], w), h2 = mix(hB0, [W[0] + Math.cos(a - .91) * .72 * z, W[1] + Math.sin(a - .91) * .72 * z], w), av = al * (o.eau === undefined ? 1 : o.eau);
    if (w < .5) D.bond([xa + r * .7, y], oA0, 1, al * (1 - seg(w, .1, .4)), .22 * r); else if (e > .85) D.bond([xa + r * .7, y], oB, 1, al * seg(e, .85, 1), .22 * r); D.bond([xb - r * .7, y], oB, 1, al, .22 * r);
    this.sucre(o.a || 'glc', xa, y, r, al); this.sucre(o.b || 'glc', xb, y, r, al);
    D.bond(OW, h1, 1, av, .2 * z); if (w < .4) D.bond(oB, hB0, 1, al * (1 - seg(w, .1, .3)), .2 * z); if (w > .7) D.bond(OW, h2, 1, av * seg(w, .7, 1), .2 * z);
    bille('O', oB, .44 * z, al, 'O'); bille('O', OW, .44 * z, av, 'O'); bille('H', h1, .32 * z, av, 'H'); bille('H', h2, .32 * z, av, 'H'); return { xa, xb, oB, oA: OW, hA: h1, hB: h2, W };
  },
  /* a glucose tile with its carbon 6 on a short arm: h = 1 above, -1 under (between the two while it turns over). (x, y) = middle */
  tuile(x, y, r, al = 1, h = 1, o = {}) {
    if (al < .01) return; const a = [x - .5 * r, y + .72 * r * h], b = [x - .62 * r, y + 1.42 * r * h];
    D.bond(a, b, 1, al, .17 * r); this.sucre(o.n || 'glc', x, y, r, al, 0, o.txt); D.ball(o.c || '#3a4152', b[0], b[1], .25 * r, al, r * D.u > 44 ? 'CH₂OH' : '', { tc: '#fff', ts: .5 });
  },
  /* places of the atoms of a ring of glucose: carbon 1 on the right, carbon 4 on the left, carbon 6 above carbon 5 */
  ANNEAU: { c1: [1.75, 0], o5: [.85, .88], c5: [-.85, .88], c4: [-1.75, 0], c3: [-.85, -.88], c2: [.85, -.88], c6: [-.85, 1.9], o6: [.05, 2.36] },
  /* that ring with its atoms. o.a = -1 alpha, 1 beta, or between; o.c4 = 1 for galactose; o.num = opacity of the numbers of the carbons; o.or = [name of an OH, opacity] lit; o.oh(name) = opacity of an OH */
  cycle(x, y, z, al = 1, o = {}) {
    if (al < .01) return {}; const A = this.ANNEAU, P = Object.fromEntries(Object.entries(A).map(([k, q]) => [k, [x + q[0] * z, y + q[1] * z]])), l = 1.02, sens = { 1: o.a === undefined ? -1 : o.a, 2: -1, 3: 1, 4: o.c4 || -1 }, w = .2 * z;
    const F = [['c4', 'c3', 1.5], ['c3', 'c2', 2.1], ['c2', 'c1', 1.5], ['c1', 'o5', .9], ['o5', 'c5', .9], ['c5', 'c4', .9], ['c5', 'c6', .9], ['c6', 'o6', .9]]; const OH = {};
    for (const k of [1, 4, 3, 2]) { const s = sens[k], c = P['c' + k], q = k === 1 || k === 4 ? (k === 1 ? .42 : -.42) * (1 - Math.abs(s)) : 0; OH[k] = [c[0] + (q * 2 + (k === 3 ? .2 : 0)) * z, c[1] + s * (k === 3 ? .9 : l) * z]; }
    for (const [a, b, e] of F.slice(3)) D.bond(P[a], P[b], 1, al, w * e); for (const [a, b, e] of F.slice(0, 3)) D.bond(P[a], P[b], 1, al, w * e);
    const hy = (p, dx, dy, a) => { const h = [p[0] + dx * z, p[1] + dy * z]; D.bond(p, h, 1, a, w * .8); this.bille('H', h[0], h[1], .24 * z, a, z > .9 ? 'H' : ''); };
    hy(P.o6, .5, -.12, al); this.bille('O', P.o6[0], P.o6[1], .33 * z, al, 'O');
    for (const k of [4, 3, 2, 1]) { const a = al * (o.oh ? o.oh(k) : 1), p = OH[k]; if (a < .01) continue; D.bond(P['c' + k], p, 1, a, w * .9); if (o.or && +o.or[0] === k) D.ring((p[0] * 2 + p[0] + .5 * z) / 3, p[1], .72 * z, a * o.or[1], GOLD, .12); hy(p, k === 4 ? -.5 : .5, .12 * sens[k], a); this.bille('O', p[0], p[1], .33 * z, a, 'O'); }
    for (const k of ['c5', 'c6', 'c4', 'c3', 'c2', 'c1']) this.bille('C', P[k][0], P[k][1], .38 * z, al, o.num > .5 ? k[1] : 'C'); this.bille('O', P.o5[0], P.o5[1], .36 * z, al, 'O'); return { ...P, OH };
  },
  /* the oxygen between two sugars */
  pont(x0, y0, x1, y1, r = .2, al = 1) { D.bond([x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2], 1, al, r * .55); D.bond([(x0 + x1) / 2, (y0 + y1) / 2], [x1, y1], 1, al, r * .55); this.bille('O', (x0 + x1) / 2, (y0 + y1) / 2, r, al); },

  /* small molecules and functional groups for B.mol. R = the rest of the molecule */
  M: {
    ethane: { a: { c1: ['C', -.6, 0], c2: ['C', .6, 0], h1: ['H', -1.42, 0], h2: ['H', -.88, .78], h3: ['H', -.88, -.78], h4: ['H', .88, .78], h5: ['H', .88, -.78], x: ['H', 1.42, 0] }, b: [['c1', 'c2'], ['c1', 'h1'], ['c1', 'h2'], ['c1', 'h3'], ['c2', 'h4'], ['c2', 'h5'], ['c2', 'x']] },
    ethanol: { a: { c1: ['C', -.6, 0], c2: ['C', .6, 0], h1: ['H', -1.42, 0], h2: ['H', -.88, .78], h3: ['H', -.88, -.78], h4: ['H', .88, .78], h5: ['H', .88, -.78], o: ['O', 1.7, 0], x: ['H', 2.2, .56] }, b: [['c1', 'c2'], ['c1', 'h1'], ['c1', 'h2'], ['c1', 'h3'], ['c2', 'h4'], ['c2', 'h5'], ['c2', 'o'], ['o', 'x']] },
    acide: { a: { c1: ['C', -.6, 0], c2: ['C', .6, 0], h1: ['H', -1.42, 0], h2: ['H', -.88, .78], h3: ['H', -.88, -.78], o: ['O', 1.15, .95], o2: ['O', 1.15, -.95], x: ['H', 1.9, -.95] }, b: [['c1', 'c2'], ['c1', 'h1'], ['c1', 'h2'], ['c1', 'h3'], ['c2', 'o', 2], ['c2', 'o2'], ['o2', 'x']] },
    oh: { a: { r: ['R', -.7, 0], o: ['O', .5, 0], x: ['H', 1.02, .56] }, b: [['r', 'o'], ['o', 'x']] },
    co: { a: { r: ['R', -1.08, -.62], c: ['C', 0, 0], o: ['O', 0, 1.1], r2: ['R', 1.08, -.62] }, b: [['r', 'c'], ['c', 'o', 2], ['c', 'r2']] },
    cooh: { a: { r: ['R', -1.25, 0], c: ['C', 0, 0], o: ['O', .55, .95], o2: ['O', .55, -.95], x: ['H', 1.3, -.95] }, b: [['r', 'c'], ['c', 'o', 2], ['c', 'o2'], ['o2', 'x']] },
    nh2: { a: { r: ['R', -.7, 0], n: ['N', .5, 0], h1: ['H', .92, .68], h2: ['H', .92, -.68] }, b: [['r', 'n'], ['n', 'h1'], ['n', 'h2']] },
    nh3: { a: { r: ['R', -.7, 0], n: ['N', .5, 0], h1: ['H', .78, .74], h2: ['H', .78, -.74], x: ['H', 1.32, 0] }, b: [['r', 'n'], ['n', 'h1'], ['n', 'h2'], ['n', 'x']] },
    po4: { a: { r: ['R', -1.75, 0], o: ['O', -.62, 0], p: ['P', .5, 0], o1: ['O', .5, 1.1], o2: ['O', 1.62, 0], o3: ['O', .5, -1.1] }, b: [['r', 'o'], ['o', 'p'], ['p', 'o1', 2], ['p', 'o2'], ['p', 'o3']] },
    sh: { a: { r: ['R', -.75, 0], s: ['S', .55, 0], x: ['H', 1.12, .64] }, b: [['r', 's'], ['s', 'x']] },
    propanal: { a: { c1: ['C', -1.2, -.2], c2: ['C', 0, .25], c3: ['C', 1.2, -.2], o: ['O', 2.15, .4], x: ['H', 1.35, -1.05], h1: ['H', -2, .15], h2: ['H', -1.35, -1.05], h3: ['H', -.3, 1.05], h4: ['H', .3, 1.05] }, b: [['c1', 'c2'], ['c2', 'c3'], ['c3', 'o', 2], ['c3', 'x'], ['c1', 'h1'], ['c1', 'h2'], ['c2', 'h3'], ['c2', 'h4']] },
    propanone: { a: { c1: ['C', -1.2, -.35], c2: ['C', 0, .1], c3: ['C', 1.2, -.35], o: ['O', 0, 1.25], h1: ['H', -2, 0], h2: ['H', -1.35, -1.2], h3: ['H', 2, 0], h4: ['H', 1.35, -1.2] }, b: [['c1', 'c2'], ['c2', 'c3'], ['c2', 'o', 2], ['c1', 'h1'], ['c1', 'h2'], ['c3', 'h3'], ['c3', 'h4']] }
  },
  /* glucose or fructose as an open chain of six carbons, lying down: c1 to c6, o1 to o6 and the H of each OH */
  chaine6(n) {
    const a = {}, b = [], k = n === 'fru' ? 1 : 0, S = [1, 1, -1, 1, 1, 1];
    for (let i = 0; i < 6; i++) { const x = (i - 2.5) * 1.15; a['c' + (i + 1)] = ['C', x, 0]; if (i) b.push(['c' + i, 'c' + (i + 1)]); const o = 'o' + (i + 1), s = S[i]; if (i === k) { a[o] = k ? ['O', x, 1.05] : ['O', x - .85, .72]; b.push(['c' + (i + 1), o, 2]); if (!k) { a.x = ['H', x - .7, -.62]; b.push(['c1', 'x']); } } else { const e = i === 0 ? -1 : i === 5 ? 1 : 0; a[o] = e ? ['O', x + e * 1.05, 0] : ['O', x, s * 1.05]; a['h' + (i + 1)] = e ? ['H', x + e * 1.05 + e * .45, .5] : ['H', x + .48, s * 1.5]; b.push(['c' + (i + 1), o], [o, 'h' + (i + 1)]); } }
    return { a, b };
  },
  /* waters in a net: every dashed line is a hydrogen bond. z = size of a molecule, f(i) = opacity of each */
  filet(x, y, col, lig, z, al, t, f = () => 1) {
    if (al < .01) return; const d = 2.05 * z, P = []; for (let j = 0; j < lig; j++) for (let i = 0; i < col; i++) for (const s of [0, 1]) { const X = x + (i - (col - 1) / 2 + (j % 2) / 2 - .25) * d * 1.732, Y = y + ((lig - 1) / 2 - j) * d * 1.5 + (s ? -d / 2 : d / 2); P.push([X + .04 * Math.sin(t * 1.7 + i * 3 + j + s), Y + .04 * Math.cos(t * 1.5 + i + j * 2 + s), s]); }
    P.forEach((p, i) => { P.forEach((q, j) => { if (j <= i) return; const l = Math.hypot(p[0] - q[0], p[1] - q[1]); if (l < d * 1.12) this.faible(mix(p, q, .28), mix(p, q, .72), al * Math.min(f(i), f(j)), '#4a72d8', .09 * z + .02); }); });
    P.forEach((p, i) => this.eau(p[0], p[1], z, p[2] ? -Math.PI / 2 : -Math.PI / 2 + (i % 4 < 2 ? .91 : -.91), al * f(i), { nu: z * D.u < 24 }));
  },

  /* ---- membrane ---- 3 units thick at size 1: heads at y = 1.35 and -1.35 */
  lipide(x, y, s = 1, haut = 1, al = 1, t = 0, o = {}) { /* (x, y) = head; the tails go toward the middle */
    if (al < .01) return; const d = -haut, w = .1 * s, ph = x * 1.7 + (o.ph || 0);
    for (const q of [-1, 1]) { const p = []; const coude = o.coude && q === 1 ? 1 : 0; for (let i = 0; i <= 8; i++) { const f = i / 8; p.push([x + s * (q * .13 + .035 * Math.sin(f * 7 + t * 2.2 + ph + q) * f + (coude ? .30 * Math.max(0, f - .45) : 0)), y + s * d * (.2 + f * 1.05 * (o.long || 1))]); } this.ligne(p, '#c98a35', w, al); this.ligne(p.map(v => [v[0] - .012 * s, v[1]]), '#ffd9a0', w * .55, al); }
    D.ball(o.c || '#f2745c', x, y, .245 * s, al);
  },
  bicouche(x0, x1, y, t, o = {}) { /* trous: [[from, to]] places left free for proteins */
    const s = o.s || 1, pas = .52 * s, al = o.al === undefined ? 1 : o.al; if (al < .01) return;
    const n = Math.ceil((x1 - x0) / pas); for (let i = 0; i <= n; i++) { const x = x0 + i * pas + .05 * s * Math.sin(t * .9 + i * 2.1); if ((o.trous || []).some(q => x > q[0] - .2 * s && x < q[1] + .2 * s)) continue; const b = .05 * s * Math.sin(t * 1.1 + i * 1.7); this.lipide(x, y + 1.36 * s + b, s, 1, al, t, { ph: i, c: o.c }); this.lipide(x, y - 1.36 * s + b * .7, s, -1, al, t, { ph: i + 3, c: o.c }); }
  },
  /* cholesterol: a small head that likes water, four stiff rings and a short tail. (x, y) = its head */
  cholesterol(x, y, s = 1, haut = 1, al = 1) {
    if (al < .01) return; const d = -haut * s; this.ligne([[x, y + d * .95], [x + .1 * s, y + d * 1.12], [x - .06 * s, y + d * 1.3]], '#8a6a00', .11 * s, al); this.ligne([[x, y + d * .95], [x + .1 * s, y + d * 1.12], [x - .06 * s, y + d * 1.3]], '#f2cf3a', .06 * s, al);
    this.ligne([[x, y + d * .22], [x, y + d * .92]], '#8a6a00', .36 * s, al); this.ligne([[x, y + d * .22], [x, y + d * .92]], '#ffd83d', .27 * s, al); for (const q of [.24, .46, .68]) this.ligne([[x - .1 * s, y + d * q], [x + .1 * s, y + d * (q + .1)]], '#c79a10', .045 * s, al); D.ball('#e2332b', x, y, .13 * s, al);
  },
  /* a chain of sugars standing on (x, y): l = list of sugars, r = their radius, a = direction */
  chaineSucres(l, x, y, r, al = 1, a = Math.PI / 2, t = 0) { const p = []; let X = x, Y = y; l.forEach((n, i) => { const q = a + .10 * Math.sin(t * 1.3 + i) + (i % 2 ? .22 : -.22); X += Math.cos(q) * r * 1.95; Y += Math.sin(q) * r * 1.95; p.push([X, Y]); }); this.ligne([[x, y], ...p], '#8b97ad', .3 * r, al); p.forEach((q, i) => typeof l[i] === 'string' && BOITES[l[i]] ? this.sucre(l[i], q[0], q[1], r, al, .3 * i) : D.ball(l[i], q[0], q[1], r * .9, al)); return p; },
  /* the two sides of a membrane: water outside (above y1) and inside (under y0) */
  milieux(y1, y0, al = 1, o = {}) { if (al < .01) return; const g = D.g, W = D.W, a = D.Y(y1), b = D.Y(y0); g.globalAlpha = al; g.fillStyle = 'rgba(120,180,255,.20)'; g.fillRect(0, 0, W, a); g.fillStyle = 'rgba(255,190,120,.20)'; g.fillRect(0, b, W, D.H - b); g.globalAlpha = 1; },
  /* thermometer from 0 to 80 °C: (x, y) = its foot, h = its height, c = degrees */
  thermo(x, y, h, c, al = 1, z = 1) {
    if (al < .01) return; const f = cl(c / 80), col = c < 37 ? this.couleur('#3f8df0', '#e8902a', c / 37) : this.couleur('#e8902a', '#d8322a', (c - 37) / 28), k = '#' + col.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
    this.ligne([[x, y], [x, y + h]], '#8b97ad', .62 * z, al); this.ligne([[x, y], [x, y + h]], '#fff', .46 * z, al); this.ligne([[x, y], [x, y + h * f]], k, .26 * z, al); D.ball(k, x, y - .2 * z, .52 * z, al);
    for (const d of [0, 20, 40, 60, 80]) this.ligne([[x + .34 * z, y + h * d / 80], [x + .56 * z, y + h * d / 80]], INK, .05, al * .7);
    D.pill(Math.round(c) + ' °C', x, y + h + .75 * z, { al, size: .46 * z, bg: k, fg: '#fff' });
  },
  flocon(x, y, r, al = 1) { for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; this.ligne([[x - r * Math.cos(a), y - r * Math.sin(a)], [x + r * Math.cos(a), y + r * Math.sin(a)]], '#5aa8f0', r * .2, al); for (const s of [-1, 1]) for (const q of [-.5, .5]) { const X = x + s * r * .62 * Math.cos(a), Y = y + s * r * .62 * Math.sin(a); this.ligne([[X, Y], [X + s * r * .36 * Math.cos(a + q * 1.4), Y + s * r * .36 * Math.sin(a + q * 1.4)]], '#5aa8f0', r * .15, al); } } },
  /* antibody: a Y whose two arms point to a (radians) */
  anticorps(x, y, z, a, al = 1, c = '#7a4fd6') { for (const [k, w] of [[sombre(c, .35), .34], [c, .24]]) { const P = (l, q) => [x + z * l * Math.cos(a + q), y + z * l * Math.sin(a + q)]; this.ligne([P(-1.1, 0), [x, y]], k, w * z, al); for (const s of [-1, 1]) this.ligne([[x, y], P(1.05, s * .62)], k, w * z, al); } },

  /* a closed bubble of membrane, seen in section: two rings of heads */
  vesicule(x, y, r, t, o = {}) {
    const s = o.s || .5, al = o.al === undefined ? 1 : o.al, n = Math.round(2 * Math.PI * r / (.5 * s)), g = D.g; if (al < .01) return;
    if (o.fond) { g.globalAlpha = al; g.fillStyle = o.fond; g.beginPath(); g.arc(D.X(x), D.Y(y), (r - .6 * s) * D.u, 0, 7); g.fill(); g.globalAlpha = 1; }
    for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, c = Math.cos(a), q = Math.sin(a); if (o.ouvert && Math.abs(((a - o.ouvert[0] + 9.42478) % 6.28319) - 3.14159) < o.ouvert[1]) continue; const R = r + .04 * s * Math.sin(t + i); this.ligne([[x + c * R, y + q * R], [x + c * (R - 2.1 * s * .62), y + q * (R - 2.1 * s * .62)]], '#efb970', .16 * s, al); D.ball('#f2745c', x + c * R, y + q * R, .22 * s, al); D.ball('#f2745c', x + c * (R - 1.4 * s), y + q * (R - 1.4 * s), .2 * s, al); }
  },

  /* the middle line of a membrane that goes from x0 to x1 at the height Y, with pockets [middle, half of its opening, depth, how much its edges rise] */
  poche(x0, x1, Y, l = []) {
    let p = []; const haut = x => Y + l.reduce((q, [c, w, , e = 0]) => q + e * Math.exp(-(((Math.abs(x - c) - w) / .9) ** 2)), 0); let x = x0;
    for (const [c, w, h, e = 0] of l) {
      if (h < .04) continue; for (; x < c - w; x += .12) p.push([x, haut(x)]); const R = (w * w + h * h) / (2 * h), y = Y + e, cy = y - h + R, T = 2 * Math.PI; let a = Math.atan2(y - cy, -w), b = Math.atan2(y - cy, w); if (a < 0) a += T; while (b < a) b += T;
      const n = Math.max(6, Math.ceil(R * (b - a) / .1)); for (let i = 0; i <= n; i++) { const q = a + (b - a) * i / n; p.push([c + R * Math.cos(q), cy + R * Math.sin(q)]); } x = c + w + .12;
    }
    for (; x <= x1; x += .12) p.push([x, haut(x)]);
    for (let k = 0; k < 5; k++) p = p.map((v, i) => i && i < p.length - 1 ? [0, 1].map(j => (p[i - 1][j] + 2 * v[j] + p[i + 1][j]) / 4) : v);
    return p;
  },
  /* a circle to give to peau */
  rond: (x, y, r) => Array.from({ length: Math.ceil(r * 40) }, (_, i, n = Math.ceil(r * 40)) => [x + r * Math.cos(i / n * 6.28319), y + r * Math.sin(i / n * 6.28319)]),
  /* two layers of lipids along any line p. o: s = size, ferme = closed, fond = colour of the inside of a closed line, milieu = where the count starts (0 to 1) */
  peau(p, t, o = {}) {
    const s = o.s || .5, al = o.al === undefined ? 1 : o.al, e = .92 * s, n = p.length, g = D.g; if (al < .01 || n < 3) return;
    if (o.ferme && o.fond) this.ligne(p, '#fff', 0, al, { ferme: 1, fond: o.fond });
    const tetes = []; g.globalAlpha = al; g.strokeStyle = '#efb970'; g.lineWidth = .10 * s * D.u; g.lineCap = 'round'; g.beginPath();
    for (const q of [-1, 1]) {
      const c = p.map((v, i) => { const a = o.ferme ? p[(i + n - 1) % n] : p[Math.max(0, i - 1)], b = o.ferme ? p[(i + 1) % n] : p[Math.min(n - 1, i + 1)], X = b[0] - a[0], Y = b[1] - a[1], l = Math.hypot(X, Y) || 1; return [v[0] - q * Y / l * e, v[1] + q * X / l * e, -q * Y / l, q * X / l]; }); if (o.ferme) c.push(c[0]);
      const l = [0]; for (let i = 1; i < c.length; i++) l.push(l[i - 1] + Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1])); const tot = l[l.length - 1], N = Math.round(tot / (.5 * s)), pasL = o.ferme ? tot / N : .5 * s, m = o.ferme ? 0 : ((o.milieu === undefined ? .5 : o.milieu) * tot) % pasL;
      let j = 0; for (let i = 0; i < N; i++) {
        const d = m + i * pasL; if (d > tot) break; while (j < l.length - 2 && l[j + 1] < d) j++; const f = (d - l[j]) / (l[j + 1] - l[j] || 1), a = c[j], b = c[j + 1], x = L(a[0], b[0], f), y = L(a[1], b[1], f), u = a[2], v = a[3]; tetes.push([x, y]);
        for (const r of [-.11, .11]) { const w = .05 * s * Math.sin(t * 2 + i * 1.7 + r * 9); g.moveTo(D.X(x + r * s * v), D.Y(y - r * s * u)); g.lineTo(D.X(x + (r * s + w) * v - u * e * .86), D.Y(y - (r * s + w) * u - v * e * .86)); }
      }
    }
    g.stroke(); g.globalAlpha = 1; for (const [x, y] of tetes) D.ball(o.c || '#f2745c', x, y, .235 * s, al);
  },
  /* the two sides of a membrane that is not flat: p = its middle line */
  cotes(p, al = 1) {
    if (al < .01) return; const g = D.g; g.globalAlpha = al; for (const [c, y] of [['rgba(120,180,255,.20)', 0], ['rgba(255,190,120,.20)', D.H]]) { g.fillStyle = c; g.beginPath(); g.moveTo(-5, y); for (const q of p) g.lineTo(D.X(q[0]), D.Y(q[1])); g.lineTo(D.W + 5, D.Y(p[p.length - 1][1])); g.lineTo(D.W + 5, y); g.closePath(); g.fill(); } g.globalAlpha = 1;
  },

  /* ---- laboratory ---- */
  /* test tube: (x, y) = middle of the bottom */
  tube(x, y, w, h, c, niveau = .6, al = 1, o = {}) {
    if (al < .01) return; const g = D.g, X = D.X(x - w / 2), Y = D.Y(y + h), W = w * D.u, H = h * D.u, r = W / 2; g.save(); g.globalAlpha = al;
    const forme = (e, haut) => { g.beginPath(); g.moveTo(X + e, Y + haut); g.lineTo(X + e, Y + H - r); g.arc(X + r, Y + H - r, r - e, Math.PI, 0, true); g.lineTo(X + W - e, Y + haut); };
    forme(0, 0); g.closePath(); g.fillStyle = 'rgba(255,255,255,.72)'; g.fill();
    const e = W * .09, top = H * (1 - niveau); forme(e, top); g.closePath(); const q = g.createLinearGradient(X, 0, X + W, 0), f = typeof c === 'string' ? c : `rgb(${c.map(Math.round)})`; g.fillStyle = f; g.fill(); q.addColorStop(0, 'rgba(255,255,255,.28)'); q.addColorStop(.35, 'rgba(255,255,255,.05)'); q.addColorStop(1, 'rgba(20,20,50,.22)'); g.fillStyle = q; g.fill();
    g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(X + r, Y + top, r - e, (r - e) * .26, 0, 0, 7); g.fill();
    forme(0, 0); g.strokeStyle = '#8b97ad'; g.lineWidth = Math.max(1.5, W * .05); g.stroke(); g.beginPath(); g.ellipse(X + r, Y, r * 1.1, r * .28, 0, 0, 7); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = W * .06; g.lineCap = 'round'; g.beginPath(); g.moveTo(X + W * .24, Y + H * .12); g.lineTo(X + W * .24, Y + H * .72); g.stroke(); g.restore();
  },
  /* a beaker: (x, y) = middle of its bottom, w wide, h high, filled up to n (0 to 1) with the colour c */
  verre(x, y, w, h, n, c = 'rgba(150,200,245,.55)', al = 1, f) {
    if (al < .01) return; const r = Math.min(.4, w * .12); this.ligne([[x - w / 2, y + h], [x - w / 2, y], [x + w / 2, y], [x + w / 2, y + h]], '#fff', 0, al * .45, { fond: '#fff', ferme: 1 });
    if (n > 0) { this.ligne([[x - w / 2, y + h * n], [x - w / 2, y + r], [x - w / 2 + r, y], [x + w / 2 - r, y], [x + w / 2, y + r], [x + w / 2, y + h * n]], c, 0, al, { fond: c, ferme: 1 }); this.ligne([[x - w / 2, y + h * n], [x + w / 2, y + h * n]], 'rgba(90,140,200,.6)', .05, al); }
    if (f) f(); this.ligne([[x - w / 2 - .12, y + h + .08], [x - w / 2, y + h - .1], [x - w / 2, y + r], [x - w / 2 + r * .3, y + r * .3], [x - w / 2 + r, y], [x + w / 2 - r, y], [x + w / 2 - r * .3, y + r * .3], [x + w / 2, y + r], [x + w / 2, y + h - .1], [x + w / 2 + .12, y + h + .08]], '#8b97ad', .12, al);
  },
  /* plant cell: k = 1 full of water (the membrane presses on the wall), 0 = shrunken inside its wall */
  vegetale(x, y, w, h, k, al = 1, t = 0) {
    if (al < .01) return; const e = .09 * k - .02, arr = (W, H, n = 40, p = 5) => Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI, c = Math.cos(a), q = Math.sin(a); return [x + W / 2 * Math.sign(c) * Math.abs(c) ** (2 / p), y + H / 2 * Math.sign(q) * Math.abs(q) ** (2 / p)]; });
    const mur = arr(w * (1 + e * .5), h * (1 + e * .5), 48, 7); this.ligne(mur, '#5f8f2c', .34, al, { ferme: 1, fond: '#f3f8e6' }); this.ligne(mur, '#9ccb5e', .16, al, { ferme: 1 });
    const f = L(.56, .955, k), W = w * (1 + e * .5) * f, H = h * (1 + e * .5) * L(.62, .93, k), dedans = arr(W, H, 48, L(2.6, 7, k)).map((q, i) => [q[0] + (1 - k) * .10 * Math.sin(i * 1.3), q[1] + (1 - k) * .10 * Math.cos(i * 1.7)]);
    this.ligne(dedans, '#4a9a3a', .10, al, { ferme: 1, fond: '#cfe9ae' }); const v = arr(W * L(.38, .74, k), H * L(.45, .72, k), 40, 3).map(q => [q[0] + W * .06, q[1]]); this.ligne(v, '#5aa0dc', .08, al, { ferme: 1, fond: '#bfe0fb' });
    for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283 + .5, X = x + W * .43 * Math.cos(a), Y = y + H * .42 * Math.sin(a); if (Math.cos(a) < -.8) continue; const g = D.g; g.globalAlpha = al; g.fillStyle = '#3f8f35'; g.beginPath(); g.ellipse(D.X(X), D.Y(Y), .3 * D.u, .17 * D.u, -a + 1.57, 0, 7); g.fill(); g.globalAlpha = 1; }
    D.ball('#7a5be0', x - W * .38, y, Math.min(.5, H * .12), al);
  },
  /* a particle that flies straight and bounces between a and b: place at the time t, starting from x with the speed v */
  rebond(x, v, t, a, b) { const l = b - a, q = (((x - a + v * t) % (2 * l)) + 2 * l) % (2 * l); return a + (q > l ? 2 * l - q : q); },
  couleur(a, b, k) { const h = c => typeof c === 'string' ? [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)) : c; const p = h(a), q = h(b); return p.map((v, i) => L(v, q[i], cl(k))); },
  goutte(x, y, r, c, al = 1, mat = 0) { if (al < .01) return; const g = D.g; g.globalAlpha = al; g.fillStyle = typeof c === 'string' ? c : `rgb(${c.map(Math.round)})`; g.beginPath(); g.moveTo(D.X(x), D.Y(y + r * 1.9)); g.bezierCurveTo(D.X(x + r * .4), D.Y(y + r * .9), D.X(x + r), D.Y(y + r * .5), D.X(x + r), D.Y(y)); g.arc(D.X(x), D.Y(y), r * D.u, 0, Math.PI); g.bezierCurveTo(D.X(x - r), D.Y(y + r * .5), D.X(x - r * .4), D.Y(y + r * .9), D.X(x), D.Y(y + r * 1.9)); g.fill(); g.globalAlpha = mat ? 0 : al; g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.arc(D.X(x - r * .35), D.Y(y - r * .1), r * .2 * D.u, 0, 7); g.fill(); g.globalAlpha = 1; },

  /* ---- graph ---- the frame starts at x, y (lower left corner) */
  axes(x, y, w, h, xl, yl, al = 1, o = {}) {
    if (al < .01) return; D.arrow(x, y, x + w + .35, y, al, INK, .07); D.arrow(x, y, x, y + h + .35, al, INK, .07);
    const g = D.g, px = Math.max(D.min || 12, (o.size || .36) * D.u); if (xl) D.big(xl, x + w, y - .3 - px * .55 / D.u, px / D.u, al, { w: 600, al: 'right' }); g.globalAlpha = al; g.fillStyle = INK;
    g.save(); g.translate(D.X(x - .3) - px * .55, D.Y(y + h)); g.rotate(-Math.PI / 2); D.text(yl, 0, 0, px, 600, 'right'); g.restore(); g.globalAlpha = 1;
  },
  trace(x, y, w, h, f, c, k = 1, al = 1, e = .11, k0 = 0) { if (k <= k0 || al < .01) return [x, y]; const p = [], n = 80; for (let i = 0; i <= n; i++) { const q = k0 + (k - k0) * i / n; p.push([x + q * w, y + f(q) * h]); } this.ligne(p, '#fff', e * 2, al * .8); this.ligne(p, c, e, al); return p[n]; },
  /* a plate behind text or a small drawing */
  plaque(x, y, w, h, al = 1, c = 'rgba(255,255,255,.86)', r = .35) { if (al < .01) return; const g = D.g; g.globalAlpha = al; g.fillStyle = 'rgba(27,22,51,.10)'; D.rr(D.X(x - w / 2), D.Y(y + h / 2) + .08 * D.u, w * D.u, h * D.u, r * D.u); g.fill(); g.fillStyle = c; D.rr(D.X(x - w / 2), D.Y(y + h / 2), w * D.u, h * D.u, r * D.u); g.fill(); g.globalAlpha = 1; },
  croix(x, y, r, al = 1, k = 1) { if (al < .01) return; this.ligne([[x - r, y - r], [x - r + 2 * r * k, y - r + 2 * r * k]], '#fff', .34 * r * 1.6, al); this.ligne([[x + r, y - r], [x + r - 2 * r * k, y - r + 2 * r * k]], '#fff', .34 * r * 1.6, al); this.ligne([[x - r, y - r], [x - r + 2 * r * k, y - r + 2 * r * k]], RED, .34 * r, al); this.ligne([[x + r, y - r], [x + r - 2 * r * k, y - r + 2 * r * k]], RED, .34 * r, al); },
  coche(x, y, r, al = 1) { if (al < .01) return; const p = [[x - r, y], [x - r * .25, y - r * .7], [x + r, y + r * .8]]; this.ligne(p, '#fff', .6 * r, al); this.ligne(p, GREEN, .34 * r, al); },
  /* a steady false chance: always the same number between 0 and 1 for the same i */
  hasard: i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
};
/* seen from a to z, with soft edges */
const vu = (t, a, z, d = .4) => seg(t, a, a + d) * (z === undefined ? 1 : 1 - seg(t, z - d, z));
/* value that goes through key points: [time0, time1, value reached] */
const pas = (t, v, K) => { for (const [a, b, w] of K) { if (t <= a) break; v = L(v, w, seg(t, a, b)); } return v; };
