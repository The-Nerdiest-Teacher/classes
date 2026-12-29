/* Drawings shared by the lessons of the strand "Processus métaboliques": carbon chains, CO₂, coenzyme A, glucose, stock of what was made. */
const NEUF = '#e8830c', ANCIEN = '#2b2f3f';                                                // carbons that have just come in, carbons that were already there
Object.assign(OUTILS, {
  /* the places of the n carbons of a chain drawn as a zigzag, centred on (x,y) */
  placesC(n, x, y, z = 1) { return Array.from({ length: n }, (_, i) => [x + (i - (n - 1) / 2) * .62 * z, y + (i % 2 ? .16 : -.16) * z]); },
  /* c = list of colours, one for each carbon. o.al(i), o.d(i) = [dx, dy] moves a carbon away */
  chaineC(c, x, y, z = 1, al = 1, o = {}) {
    if (al < .01) return []; const A = i => al * (o.al ? o.al(i) : 1), P = this.placesC(c.length, x, y, z).map((p, i) => { const d = o.d ? o.d(i) : [0, 0]; return [p[0] + d[0], p[1] + d[1]]; });
    P.forEach((p, i) => this.shade(...p, .34 * z, A(i) * .8)); P.forEach((p, i) => { if (i && Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]) < .95 * z) this.bond(P[i - 1], p, 1, Math.min(A(i), A(i - 1)), .16 * z); });
    P.forEach((p, i) => this.ball(c[i], ...p, .34 * z, A(i), 'C')); return P;
  },
  /* the same chain with its phosphates: p = [left, right], from 0 to 1 */
  chaineP(c, x, y, z = 1, al = 1, p = [0, 0], o = {}) {
    if (al < .01) return []; const Q = this.placesC(c.length, x, y, z), n = c.length - 1; for (const [k, i, s] of [[p[0], 0, -1], [p[1], n, 1]]) if (k > .01) { const w = [Q[i][0] + s * .66 * z * (2 - k), Q[i][1] + (Q[i][1] < y ? .2 : -.2) * z + (1 - k) * z]; this.shade(...w, .3 * z, al * k); if (k > .8) this.bond(Q[i], w, 1, al, .16 * z); this.ball('P', ...w, .31 * z, al * Math.min(1, k * 2), 'P'); }
    return this.chaineC(c, x, y, z, al, o);
  },
  co2(x, y, z = 1, al = 1, c = ANCIEN, rot = 0) { this.mol({ a: [['O', -.62, 0], ['C', 0, 0, ' '], ['O', .62, 0]], b: [[0, 1, 2], [1, 2, 2]] }, x, y, z, al, rot); if (al > .01) this.ball(c, x, y, .40 * z, al, 'C'); },
  eau(x, y, z = 1, al = 1, rot = 0) { this.mol({ a: [['H', -.42, -.28], ['O', 0, 0], ['H', .42, -.28]], b: [[0, 1], [1, 2]] }, x, y, z, al, rot); },
  dioxygene(x, y, z = 1, al = 1, rot = 0) { this.mol({ a: [['O', -.36, 0], ['O', .36, 0]], b: [[0, 1, 2]] }, x, y, z, al, rot); },
  coa(x, y, z = 1, al = 1) { this.shade(x, y, .55 * z, al); this.hexagone(x, y, .62 * z, VIOLET, al, 'CoA'); },
  /* glucose as a ring of six carbons */
  glucose(x, y, z = 1, al = 1, rot = 0, c) { const a = []; for (let i = 0; i < 6; i++) { const q = i * Math.PI / 3; a.push(i === 5 ? ['O', Math.cos(-q) * .78, Math.sin(-q) * .78] : ['C', Math.cos(-q) * .78, Math.sin(-q) * .78]); } a.push(['C', Math.cos(Math.PI * 2 / 3) * 1.5, Math.sin(Math.PI * 2 / 3) * 1.5]); this.mol({ a, b: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [4, 6]] }, x, y, z, al, rot); },
  /* heat that goes away in all directions: n little waves around (x,y), from the radius r. It depends on t */
  chaleur(x, y, r, t, al = 1, n = 8, o = {}) { if (al < .02) return; for (let i = 0; i < n; i++) { const a = (o.a0 ?? 0) + i * (o.tour ?? 2 * Math.PI) / n, u = mod(t * .45 + hasard(i + 3), 1), d = r + u * (o.d || 1.5), l = o.l || .85; this.onde(x + Math.cos(a) * d, y + Math.sin(a) * d, x + Math.cos(a) * (d + l), y + Math.sin(a) * (d + l), .11, 2, al * Math.sin(Math.PI * u), '#e2452f', .075); } },
  /* a slope drawn from (x,y), w wide and h high (negative: it goes down). pente(...)(u) = the point at the part u of the way */
  pente(x, y, w, h, al = 1, c = INK, o = {}) { const f = u => [x + w * u, y + h * ez(cl((u - .18) / .64))], P = Array.from({ length: 41 }, (_, i) => f(i / 40)); if (al > .01) { this.ligne([[x, (o.bas ?? Math.min(y, y + h)) - .6], ...P, [x + w, (o.bas ?? Math.min(y, y + h)) - .6]], c, 0, al * .16, { ferme: 1, plein: c }); this.ligne(P, c, .13, al, { k: o.k }); } return f; },
  /* a stock: [picture(x, y, z, al), name, number] in rows. n = how many have arrived (a number with decimals: the last one is arriving) */
  stock(R, x, y, pas, al = 1, o = {}) { R.forEach(([f, n, nom, c], i) => { const Y = y - i * pas; f(x, Y, o.z || .62, al * (n > 0 ? 1 : .28)); this.big(nom, x + 1.25, Y, o.size || .44, al * (n > 0 ? 1 : .35), { al: 'left', w: 650 }); this.big('× ' + Math.floor(n + .001), x + (o.dx || 3.6), Y, (o.size || .44) * 1.2, al * (n > 0 ? 1 : .3), { al: 'left', w: 750, c: c || INK }); }); }
});
/* ---- photosynthesis ---- */
/* the colour that the eye sees for a wavelength in nm */
const couleurLumiere = n => { const K = [[380, '#5b1a9e'], [430, '#3b2bd6'], [460, '#1f55f0'], [490, '#12a8d8'], [520, '#1fb84a'], [560, '#8ccf1c'], [580, '#f2d21a'], [605, '#f59a14'], [640, '#e8321e'], [700, '#b51414'], [760, '#7a0d0d']]; for (let i = 1; i < K.length; i++) if (n <= K[i][0]) return melange(K[i - 1][1], K[i][1], cl((n - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[10][1]; };
const cloche = (n, m, s) => Math.exp(-(((n - m) / s) ** 2) / 2);
const SPECTRES = { a: n => .40 * cloche(n, 412, 15) + .82 * cloche(n, 431, 12) + .10 * cloche(n, 575, 16) + .17 * cloche(n, 616, 14) + .70 * cloche(n, 663, 11), b: n => .28 * cloche(n, 432, 18) + 1.0 * cloche(n, 455, 13) + .10 * cloche(n, 598, 14) + .42 * cloche(n, 643, 12), car: n => .45 * cloche(n, 425, 14) + .80 * cloche(n, 450, 13) + .68 * cloche(n, 479, 11) };
Object.assign(OUTILS, {
  /* a leaf, w long, its tip to the right. o.c = colour */
  feuille(x, y, w, al = 1, rot = 0, o = {}) {
    if (al < .01) return; const c = o.c || '#4fae3d', g = this.g, h = w * .21; this.groupe(al, () => this.tourne(x, y, rot, () => {
      this.pic('ombre', x, y - w * .10, w * 1.15, .30, 0, .42); const P = this.lisse([[x - w / 2, y], [x - w * .36, y + h * .72], [x - w * .10, y + h], [x + w * .20, y + h * .74], [x + w / 2, y], [x + w * .20, y - h * .74], [x - w * .10, y - h], [x - w * .36, y - h * .72], [x - w / 2, y]], 9); this.ligne([[x - w * .64, y - w * .02], [x - w * .47, y]], sombre(c, .25), w * .022);
      const q = this.g.createLinearGradient(0, this.Y(y + h), 0, this.Y(y - h)); q.addColorStop(0, clair(c, .30)); q.addColorStop(.5, c); q.addColorStop(.501, sombre(c, .10)); q.addColorStop(1, sombre(c, .26)); this.ligne(P, sombre(c, .34), w * .008, 1, { ferme: 1, plein: q });
      this.ligne([[x - w * .5, y], [x + w * .46, y]], clair(c, .55), w * .012); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const a = x - w * .38 + i * w * .125, l = h * [.62, .80, .80, .66, .48, .28][i]; this.ligne(this.lisse([[a, y], [a + w * .06, y + s * l * .55], [a + w * .15, y + s * l]], 4), clair(c, .42), w * .006, .9); }
    }));
  },
  /* an eye that looks to the left */
  oeil(x, y, z = 1, al = 1) { if (al < .01) return; this.groupe(al, () => { const T = this.lisse([[x - 1.25 * z, y], [x - .5 * z, y + .62 * z], [x + .5 * z, y + .62 * z], [x + 1.25 * z, y], [x + .5 * z, y - .62 * z], [x - .5 * z, y - .62 * z], [x - 1.25 * z, y]], 8); this.ligne(T, INK, .10 * z, 1, { ferme: 1, plein: '#fff' }); this.ball('#3f7fae', x - .25 * z, y, .50 * z, 1); this.ball_([x - .33 * z, y], .22 * z, INK, 1); this.ball_([x - .42 * z, y + .14 * z], .09 * z, '#fff', 1); }); },
  proton(x, y, al = 1, z = 1) { this.ball(PINK, x, y, .25 * z, al, 'H⁺', { ts: .92 }); }
});
/* the membrane of a thylakoid with everything that works in it. Stroma above, lumen below. The places are the same in all the scenes: use D.camera to look at a part */
const TH = { ps2: -8.2, cyt: -3.6, ps1: .9, fnr: [4.3, 1.95], syn: 8.6, l: -11.6, r: 12 };
TH.site = [TH.ps2, -1.2]; TH.c2 = [TH.ps2, .05]; TH.c1 = [TH.ps1, -.05]; TH.ant2 = [[-.92, .97], [-.62, .67], [-.32, .37]].map(([a, b]) => [TH.ps2 + a, b]); TH.ant1 = [[-.96, .78], [-.66, .53], [-.36, .27]].map(([a, b]) => [TH.ps1 + a, b]);
/* the road of an electron: water, photosystem II, quinone, cytochromes, plastocyanin, photosystem I, ferredoxin, reductase */
TH.route = [TH.site, TH.c2, [-6.5, .5], [-4.9, .5], [-3.9, .2], [-3.5, -1.0], [-2.6, -1.62], [-.7, -1.62], [.5, -1.1], TH.c1, [.9, 1.4], [2.4, 1.75], [3.5, 1.85], [4.1, 2.15]];
TH.bas = [8.6 + .8, -2.6]; TH.haut = [8.6 + .92, 1.3];
Object.assign(OUTILS, {
  thylacoide(t, o = {}) {
    const al = o.al ?? 1, V = o.vu || { ps2: 1, cyt: 1, ps1: 1, fnr: 1, syn: 1 }, b = this.bords, m = [Math.max(b.l, -40), Math.min(b.r, 40)]; if (al < .01) return;
    this.ligne([[m[0], 0], [m[1], 0], [m[1], b.b - 1], [m[0], b.b - 1]], PINK, 0, al * (.045 + .10 * (o.acide || 0)), { ferme: 1, plein: PINK }); const T = [];
    if (V.ps2) T.push([TH.ps2 - 1.72, TH.ps2 + 1.72]); if (V.cyt) T.push([TH.cyt - 1.35, TH.cyt + 1.35]); if (V.ps1) T.push([TH.ps1 - 1.75, TH.ps1 + 1.75]); if (V.syn) T.push([TH.syn - 1.05, TH.syn + 1.32]);
    this.membrane(m[0] - 1, m[1] + 1, 0, { al, t, trous: T, c: '#7cc26a', z: .92 });
    if (V.ps2) this.photosysteme(2, al * V.ps2, o); if (V.cyt) { this.shade(TH.cyt, -.2, 1.5, al * V.cyt * .6); this.pic('c3', TH.cyt, 0, 3.0, al * V.cyt); } if (V.ps1) this.photosysteme(1, al * V.ps1, o); if (V.fnr) this.forme('reductase', ...TH.fnr, .86, al * V.fnr); if (V.syn) this.synthase(TH.syn, 0, .84, o.tour || 0, al * V.syn);
  },
  photosysteme(n, al = 1, o = {}) { const x = n === 2 ? TH.ps2 : TH.ps1; this.shade(x, -.2, 1.8, al * .6); this.forme(n === 2 ? 'ps2' : 'ps1', x, 0, .92, al); for (const s of [-1, 1]) for (const [a, b] of (n === 2 ? TH.ant2 : TH.ant1)) this.ball('#3f9e2f', x + s * (a - x), b, .19, al); const c = n === 2 ? TH.c2 : TH.c1; for (const s of [-1, 1]) this.ball('#1c6e2a', c[0] + s * .20, c[1], .22, al); },
  /* ATP synthase whose membrane part stands at the height y. s = angle in degrees */
  synthase(x, y, z, s, al = 1) { if (al < .01) return; const W = (a, b) => [x + a * z, y + (b + 2.0) * z]; this.shade(...W(-.2, 1), 1.7 * z, al * .6); this.forme('synthase', ...W(0, 0), z, al); this.pic('ti' + Math.floor(mod(s, 360) / 24) * 6, ...W(-.4, .15), 1.08 * z, al, 0, -1); this.pic('an' + Math.floor(mod(s, 45) / 7.5) * 5, ...W(-.42, -2.0), 1.85 * z, al); },
  /* energy that jumps along the points P: u from 0 to 1 */
  saut(P, u, al = 1, z = 1) { if (u <= 0 || u >= 1 || al < .01) return; const k = u * (P.length - 1), i = Math.min(P.length - 2, Math.floor(k)), f = ez((k - i) / .7), p = mix(P[i], P[i + 1], f); this.pic('halo', p[0], p[1] + .15 * Math.sin(Math.PI * cl((k - i) / .7)), 1.9 * z, al); this.pic('halo', ...p, 1.0 * z, al); }
});
/* the point at the part u of a road of points */
const surRoute = (P, u) => { const l = [0]; for (let i = 1; i < P.length; i++) l.push(l[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const f = cl(u) * l[l.length - 1]; let i = 1; while (i < P.length - 1 && l[i] < f) i++; return mix(P[i - 1], P[i], cl((f - l[i - 1]) / (l[i] - l[i - 1] || 1))); };
const IMG_THYLACOIDE = { ps2: '/bio/outils/formes/ps2.webp', ps1: '/bio/outils/formes/ps1.webp', reductase: '/bio/outils/formes/reductase.webp', synthase: '/bio/outils/formes/synthase.webp', c3: '/bio/chaine/c3.webp', chloro: '/bio/chaine/chloro.webp', soleil: '/bio/proteines/soleil.webp', ...Object.fromEntries(Array.from({ length: 15 }, (_, i) => ['ti' + i * 6, `/bio/chaine/ti${i * 6}.webp`])), ...Object.fromEntries(Array.from({ length: 6 }, (_, i) => ['an' + i * 5, `/bio/chaine/an${i * 5}.webp`])) };
/* ---- plants, cells of a leaf ---- */
Object.assign(OUTILS, {
  arbre(x, y, h, al = 1, c = '#4fae3d') { if (al < .01) return; this.groupe(al, () => { this.pic('ombre', x, y - .02 * h, h * 1.1, .4, 0, .16); const w = h * .055; this.ligne([[x - w * 1.5, y], [x - w * .7, y + h * .25], [x - w * .6, y + h * .55], [x + w * .6, y + h * .55], [x + w * .7, y + h * .25], [x + w * 1.5, y]], '#5b3d22', .04, 1, { ferme: 1, plein: '#8a5f38' }); for (const s of [-1, 1]) this.ligne([[x, y + h * .30], [x + s * h * .15, y + h * .46]], '#8a5f38', w * .7); [[0, .82, .20], [-.17, .66, .19], [.17, .66, .19], [-.08, .56, .16], [.10, .54, .16], [0, .68, .22], [-.24, .52, .13], [.25, .52, .13]].forEach(([a, b, r], i) => this.ball(i % 2 ? c : melange(c, '#2f7a2a', .25), x + a * h, y + b * h, r * h, 1)); }); },
  /* a blade of leaf bent from (x,y): dx, dy = where its tip is */
  lame(x, y, dx, dy, w, c) { const n = Math.hypot(dx, dy), a = [], b = []; for (let i = 0; i <= 10; i++) { const u = i / 10, X = x + dx * u, Y = y + dy * u + Math.sin(Math.PI * u) * n * .28, l = w * Math.sin(Math.PI * Math.min(1, .12 + .88 * u)) * (1 - u * .35); a.push([X, Y + l]); b.unshift([X, Y - l]); } this.ligne([...a, ...b], sombre(c, .3), .03, 1, { ferme: 1, plein: c }); this.ligne(a.map((p, i) => mix(p, b[10 - i], .5)), clair(c, .4), .03); },
  mais(x, y, h, al = 1) { if (al < .01) return; this.groupe(al, () => { this.pic('ombre', x, y, h * .9, .4, 0, .16); this.tube([[x, y], [x, y + h * .8]], h * .05, '#5fa844'); [[-.36, .10, .10], [.38, .14, .22], [-.40, .16, .36], [.36, .18, .48], [-.26, .20, .60], [.24, .20, .66]].forEach(([a, b, q]) => this.lame(x, y + h * q, a * h, b * h, h * .032, '#6cb84e')); for (const a of [-.10, -.05, 0, .05, .10]) this.ligne([[x, y + h * .78], [x + a * h, y + h * .98]], '#d8b45a', h * .012); const X = x + h * .055, Y = y + h * .44; for (let r = 0; r < 8; r++) for (let k = -1; k <= 1; k++) this.ball('#f2b81c', X + k * h * .028 * (1 - r * .05), Y + r * h * .026, h * .019, 1); this.ligne(this.lisse([[X, Y - h * .05], [X + h * .07, Y], [X + h * .055, Y + h * .10], [X + h * .02, Y + h * .02], [X, Y - h * .05]], 5), '#3f8a3a', .03, 1, { ferme: 1, plein: '#7cc25c' }); }); },
  ble(x, y, h, al = 1) { if (al < .01) return; this.groupe(al, () => { this.pic('ombre', x, y, h * .8, .4, 0, .16); [[-.20, .92], [-.07, 1.0], [.08, .95], [.20, .88]].forEach(([a, k], j) => { const X = x + a * h, B = x + a * h * .35; this.ligne(this.lisse([[B, y], [L(B, X, .5), y + h * .35], [X, y + h * .7 * k]], 6), '#a9b84a', h * .016); this.lame(L(B, X, .4), y + h * .25, (j % 2 ? 1 : -1) * h * .16, h * .10, h * .014, '#8fb84e'); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) this.pic(bille('#e2b13c'), X + s * h * .018, y + h * (.70 * k + i * .038), h * .036, 1, -s * .5, 1.7); for (let i = 0; i < 4; i++) this.ligne([[X, y + h * (.80 * k + i * .02)], [X + (i - 1.5) * h * .04, y + h * (1.02 * k + .04)]], '#d8b45a', h * .005); }); }); },
  cactus(x, y, h, al = 1) { if (al < .01) return; this.groupe(al, () => { this.pic('ombre', x, y, h * .9, .4, 0, .16); const c = '#3f9a52', w = h * .17; for (const [s, a, b] of [[-1, .34, .66], [1, .24, .58]]) this.tube(this.lisse([[x, y + h * a], [x + s * h * .20, y + h * (a + .015)], [x + s * h * .25, y + h * (a + .08)], [x + s * h * .25, y + h * b]], 8), w * .62, c); this.tube([[x, y + w * .3], [x, y + h * .88]], w, c); for (const d of [-.05, 0, .05]) this.ligne([[x + d * h, y + h * .06], [x + d * h, y + h * .90]], sombre(c, .22), h * .007, .8); for (let i = 0; i < 14; i++) for (const s of [-1, 1]) this.ligne([[x + s * w * .46, y + h * (.10 + i * .058)], [x + s * w * .62, y + h * (.115 + i * .058)]], '#fff4d2', h * .006); this.ball('#f06aa0', x, y + h * .965, h * .03, 1); for (const s of [-1, 1]) this.ball('#f58fb8', x + s * h * .025, y + h * .955, h * .022, 1); }); },
  ananas(x, y, h, al = 1) { if (al < .01) return; this.groupe(al, () => { this.shade(x, y + h * .28, h * .3, .6); for (const [a, b] of [[-.30, .22], [.30, .22], [-.18, .34], [.18, .34], [0, .40]]) this.lame(x, y + h * .56, a * h, b * h, h * .035, '#4f9e4a'); this.pic(bille('#e59a26'), x, y + h * .32, h * .44, 1, 0, 1.32); for (let i = -3; i <= 3; i++) for (const s of [-1, 1]) { const f = u => { const Y = -.24 + .48 * u, X = i * .085 + s * (u - .5) * .36, m = .205 * Math.sqrt(Math.max(0, 1 - (Y / .285) ** 2)); return Math.abs(X) > m ? null : [x + X * h, y + h * (.32 + Y)]; }, P = Array.from({ length: 24 }, (_, k) => f(k / 23)).filter(Boolean); this.ligne(P, '#a8641a', h * .010, .8); } }); },
  /* a plant cell: wall, inside, vacuole. o.c = colour inside, o.v = [x, y, w, h] of the vacuole */
  celluleV(x, y, w, h, al = 1, o = {}) { if (al < .01) return; this.pic('ombre', x + .1, y - h * .12, w * 1.35, al * .3, 0, h / w); this.plaque(x, y, w, h, o.mur || '#8cc46a', al, .55); this.plaque(x, y, w - .36, h - .36, o.c || '#eef7df', al, .42); if (o.v) this.plaque(x + o.v[0], y + o.v[1], o.v[2], o.v[3], o.cv || '#cfe9f4', al, .5); },
  /* the underside of a leaf, cut: its skin at the height y, with one stoma in the middle. g = how open it is */
  dessous(t, y, haut, g, al = 1) {
    if (al < .01) return; const b = this.bords, w = Math.max(b.r, -b.l) + 1, v = this.v; this.ligne([[-w, haut], [w, haut], [w, y], [-w, y]], '#cfe8b8', 0, al, { ferme: 1, plein: '#dcefc9' }); const o = .12 + .88 * g;
    for (let i = -6; i <= 6; i++) if (i) { const x = i * 2.1 + Math.sign(i) * .55; this.plaque(x, y + .62, 2.0, 1.15, '#a9d487', al, .25); this.plaque(x, y + .62, 1.7, .85, '#c6e6a8', al, .2); }
    [[-7, 2.7], [-4.6, 3.3], [-2.4, 2.8], [2.6, 3.0], [5.0, 2.7], [7.6, 3.2]].forEach(([a, q], i) => { if (v) { a *= .55; q *= 1.35; } else q += .75; this.ball('#a9d98a', a, y + q, .95, al); for (const k of [0, 2.1, 4.2]) this.pic('chloro', a + .48 * Math.cos(k + i), y + q + .48 * Math.sin(k + i), .72, al, .4 * i + k); });
    for (const q of [-1, 1]) { const x = q * (.44 + .60 * o); this.tourne(x, y + .5, -q * .15 * o, () => this.pic(bille('#3f9e2f'), x, y + .5, .95, al, 0, 1.5)); }
  },
  /* the Calvin cycle as three arrows that turn */
  calvin(x, y, r, t, al = 1, o = {}) { if (al < .01) return; for (let k = 0; k < 3; k++) { const a0 = -t * .9 * (o.v ?? 1) - k * 2 * Math.PI / 3; this.ligne(Array.from({ length: 18 }, (_, i) => { const a = a0 - i / 17 * 1.6; return [x + r * Math.cos(a), y + r * Math.sin(a)]; }), o.c || NEUF, r * .085, al, { fleche: 1 }); } if (o.nom !== false) this.big(LG === 'en' ? 'Calvin' : 'Calvin', x, y, o.size || r * .36, al, { w: 750 }); }
});
/* ---- measuring in the lab ---- */
Object.assign(OUTILS, {
  /* one seed of radius r. n = 'germes' (soaked, with a root), 'secs' (dry) or 'billes' (a glass bead) */
  graine(n, x, y, r, al = 1, rot = 0) {
    if (al < .01) return; if (n === 'billes') { this.ball('#a9cbe6', x, y, r * .92, al); this.ball_([x - r * .3, y + r * .34], r * .17, '#fff', al * .9); return; }
    if (n === 'secs') { this.ball('#d9c27c', x, y, r * .80, al); this.ligne([[x - r * .26, y + r * .10], [x + r * .05, y - r * .06], [x + r * .28, y + r * .12]], '#a88d48', r * .10, al); return; }
    const c = Math.cos(rot), s = Math.sin(rot), p = (a, b) => [x + (a * c - b * s) * r, y + (a * s + b * c) * r]; this.tube(this.lisse([p(.7, -.2), p(1.25, -.35), p(1.55, -.05), p(1.95, .05)], 6), r * .30, '#f3efda', al); this.ball('#9cc04a', x, y, r, al);
  },
  /* n seeds in a heap: rows of w units, the lowest row stands on the height y */
  tas(n, nb, x, y, w, r, al = 1) { const k = Math.max(1, Math.floor(w / (2 * r))); for (let i = 0; i < nb; i++) { const j = Math.floor(i / k), u = i % k, d = (n === 'secs' ? .82 : .98); this.graine(n, x + (u - (k - 1) / 2) * 2 * r * d + (j % 2 ? r * .5 : -r * .2), y + r * d + j * r * 1.72 * d, r, al, hasard(i + 3) * 6.28); } },
  /* cotton wool: c = colour. It fills w x h units around (x,y) */
  coton(x, y, w, h, al = 1, c = '#f3f5fb') { if (al < .01) return; const a = Math.max(2, Math.round(h / .42)), b = Math.max(1, Math.round(w / .42)); for (let i = 0; i < a * b; i++) { const u = b > 1 ? (i % b) / (b - 1) - .5 : 0, v = Math.floor(i / b) / (a - 1) - .5; this.ball(c, x + u * (w - .5) + (hasard(i) - .5) * .12, y + v * (h - .5) + (hasard(i + 50) - .5) * .12, .32, al); } },
  /* a respirometer lying down, 11 z long and 2.5 z high, its stopper near (x,y). o.n = seeds, o.v = mL of gas that has gone (0 to 1): place of the drop, o.koh = cotton with potassium hydroxide (0 to 1), o.chiffres = numbers on the scale */
  respirometre(x, y, z = 1, al = 1, o = {}) {
    if (al < .01) return; this.monde(x, y, z, () => this.groupe(al, () => {
      this.pic('ombre', -2.6, -1.2, 7.4, .4, 0, .14); this.plaque(-3.0, 0, 5.0, 2.5, '#8fa6c4', 1, .55); this.plaque(-3.0, 0, 4.82, 2.32, o.fond || '#f2f7fd', 1, .48);
      if ((o.koh ?? 1) > .01) this.coton(-4.85, 0, .95, 2.1, o.koh ?? 1, '#b9a5ec'); this.coton(-4.05, 0, .42, 2.1, 1); this.coupe(() => this.rr(this.X(-5.4), this.Y(1.14), 4.8 * this.u, 2.28 * this.u, .5 * this.u), () => this.tas(o.n || 'germes', 10, -2.34, -1.13, 2.9, .335));
      this.ligne([[-.75, 1.20], [.10, .80], [.10, -.80], [-.75, -1.20]], '#8c4a3a', .06, 1, { ferme: 1, plein: '#a85c48' });
      this.ligne([[.10, .19], [5.9, .19], [5.9, -.19], [.10, -.19]], '#8fa6c4', 0, 1, { ferme: 1, plein: '#f2f7fd' }); for (const s of [-1, 1]) this.ligne([[.10, s * .19], [5.9, s * .19]], '#7f93ad', .07);
      const X = 5.4 - 4.6 * (o.v || 0); this.ligne([[X - .16, 0], [X + .16, 0]], '#e0245e', .30);
      for (let i = 0; i <= 10; i++) { const u = 5.4 - .46 * i; this.ligne([[u, -.22], [u, i % 5 ? -.40 : -.56]], INK, .04); if (o.chiffres && i % (o.pas || 5) === 0) this.big(LG === 'en' ? (i / 10).toFixed(1) : (i / 10).toFixed(1).replace('.', ','), u, -.86, o.chiffres, 1, { w: 650, note: false }); }
    }));
  },
  /* a glass jar seen from the side, open at the top or closed (o.bouchon). (x,y) = middle of its bottom. o.n = how full, o.c = colour of the liquid */
  becher(x, y, w, h, al = 1, o = {}) { if (al < .01) return; this.pic('ombre', x + .08, y + .02, w * 1.5, al * .4, 0, .16); this.plaque(x, y + h / 2, w, h, '#f4f8fe', al * .85, .3); if (o.n > .01) this.plaque(x, y + .08 + h * o.n / 2, w - .16, h * o.n, o.c || '#cfe6f8', al, .25); if (o.bouchon) this.plaque(x, y + h + .12, w * .72, .5, '#a85c48', al, .14); this.ligne([[x - w / 2, y + h], [x - w / 2, y + .28], [x - w / 2 + .28, y], [x + w / 2 - .28, y], [x + w / 2, y + .28], [x + w / 2, y + h]], '#7f93ad', .10, al, { ferme: o.bouchon }); },
  /* a round piece of leaf seen from the side in water. k = gas in it (0 to 1) */
  disque(x, y, w, al = 1, k = 0, rot = 0) { if (al < .01) return; this.tourne(x, y, rot, () => { this.plaque(x, y - .03, w, w * .20, '#2d6b2a', al, .1); this.plaque(x, y, w, w * .15, '#5cb548', al, .1); }); for (let i = 0; i < Math.round(7 * k); i++) this.ball_([x + (i / 6 - .5) * w * .86, y - w * .13 - .04 * (i % 2)], .07, '#fff', al); },
  /* a thermometer: its bulb is at (x,y), h high. k = how high the red goes (0 to 1) */
  thermometre(x, y, h, k, al = 1) { if (al < .01) return; this.tube([[x, y], [x, y + h]], .42, '#eef3fb', al); this.tube([[x, y], [x, y + .3 + (h - .5) * k]], .18, '#e23a2e', al); this.ball('#e23a2e', x, y, .36, al); }
});
/* ---- leaf disks ---- */
Object.assign(OUTILS, {
  /* a desk lamp whose bulb is at (x,y), turned by a (0 = it shines down). on = 0 to 1, o.l = length of its beam */
  lampe(x, y, z = 1, al = 1, on = 1, a = 0, o = {}) {
    if (al < .01) return; this.tourne(x, y, a, () => { const p = (u, v) => [x + u * z, y + v * z], l = o.l || 4; if (on > .01) { this.ligne([p(-.7, 0), p(.7, 0), p(1.2 + l * .30, -l), p(-1.2 - l * .30, -l)], '#ffdf6b', 0, al * on * .26, { ferme: 1, plein: '#ffdf6b' }); this.pic('halo', x, y, 4.6 * z, al * on); }
      this.ball_(p(0, -.02), .42 * z, melange('#d9dee8', '#fff3b0', on), al); this.ligne([p(-1.0, .02), p(-.42, 1.15), p(.42, 1.15), p(1.0, .02)], '#33415c', .05 * z, al, { ferme: 1, plein: '#44557a' }); this.ligne([p(-.62, .25), p(-.24, 1.0)], '#7f92bd', .10 * z, al); this.ball('#33415c', x, y + 1.25 * z, .22 * z, al); });
  },
  /* the inside of a leaf, w x h around (x,y). o.eau = 0 (air between the cells) to 1 (water), o.bulles = 0 to 1 */
  tissu(x, y, w, h, al = 1, o = {}) {
    if (al < .01) return; const X = u => x + u * w, Y = v => y + v * h, e = o.eau || 0, b = o.bulles || 0, cel = (u, v, cw, ch, n) => { this.plaque(X(u), Y(v), cw * w, ch * h, '#3f8f35', al, .5 * Math.min(cw * w, ch * h) * .8); this.plaque(X(u), Y(v), cw * w - .10, ch * h - .10, '#c9ecb4', al, .5 * Math.min(cw * w, ch * h) * .75); for (let i = 0; i < n; i++) { const a = i / n * 6.283 + u * 9; this.ball('#3fa335', X(u) + Math.cos(a) * cw * w * .30, Y(v) + Math.sin(a) * ch * h * .34, Math.min(.17, .045 * h), al); } };
    this.plaque(x, y, w, h, melange('#fffdf6', '#a5d3f0', e), al, .1);
    const G = [[-.36, -.09], [-.12, -.06], [.13, -.09], [.37, -.06], [-.25, -.235], [.0, -.225], [.26, -.235], [-.42, -.37], [-.13, -.375], [.13, -.38], [.42, -.37]]; if (b > .01) G.forEach(([u, v], i) => { const r = .052 * h * cl(b * 1.6 - hasard(i) * .6) * 1.35; this.ball_([X(u), Y(v)], r + .05, '#3f86c9', al); this.ball_([X(u), Y(v)], r, '#fff', al); });
    for (let i = 0; i < 6; i++) { this.plaque(X(-.417 + i * .167), Y(.455), w * .163, h * .085, '#a9c98c', al, .1); this.plaque(X(-.417 + i * .167), Y(.455), w * .163 - .08, h * .085 - .08, '#eef7e2', al, .1); }
    for (let i = 0; i < 7; i++) cel(-.43 + i * .143, .20, .125, .40, 7); for (const [u, v] of [[-.24, -.10], [.01, -.085], [.25, -.10], [-.40, -.23], [-.12, -.245], [.13, -.235], [.40, -.23], [-.27, -.365], [.0, -.385], [.28, -.37], [.48, -.10], [-.48, -.09]]) cel(u, v, .155, .105, 4);
    for (let i = 0; i < 6; i++) if (i !== 3) { this.plaque(X(-.417 + i * .167), Y(-.47), w * .163, h * .06, '#a9c98c', al, .1); this.plaque(X(-.417 + i * .167), Y(-.47), w * .163 - .08, h * .06 - .08, '#eef7e2', al, .1); }
  },
  /* a glass with leaf disks. o.k(i) = 0 (bottom) to 1 (surface), o.gaz(i) = gas in the disk, o.n = how full, o.nb = how many disks, o.c = colour of the water */
  verreDisques(x, y, w, h, al = 1, o = {}) {
    if (al < .01) return; const n = o.n || .80, nb = o.nb || 10, s = y + .08 + h * n, l = w * .185; this.becher(x, y, w, h, al, { n, c: o.c || '#cfe8f8' }); this.ligne([[x - w / 2 + .1, s], [x + w / 2 - .1, s]], '#8fc3e6', .06, al);
    for (let i = 0; i < nb; i++) { const u = i % 5, r = Math.floor(i / 5), k = cl(o.k ? o.k(i) : 0), g = o.gaz ? o.gaz(i) : k, dx = (u - 2) * l * 1.03 * (r ? .93 : 1) + (r ? l * .18 : 0), Y = L(y + .30 + r * l * .42 + (i % 2) * .05, s - .02 - r * l * .30, k); this.disque(x + dx + .10 * Math.sin(k * 9 + i) * (k > 0 && k < 1 ? 1 : 0), Y, l * .92, al, g, (hasard(i + 2) - .5) * .30 * (1 - k) + .25 * Math.sin(k * 7) * (k > 0 && k < 1 ? 1 : 0)); }
  },
  /* a round piece of leaf seen from above */
  rondFeuille(x, y, r, al = 1) { if (al < .01) return; this.shade(x, y, r, al * .8); this.ball_([x, y], r, '#3f8f35', al); this.ball_([x, y], r * .93, '#66bd50', al); this.ligne([[x - r * .7, y - r * .3], [x + r * .7, y + r * .35]], '#a5dc8f', r * .09, al); this.ligne([[x - r * .1, y - r * .05], [x + r * .1, y - r * .65]], '#a5dc8f', r * .06, al); this.ligne([[x + r * .15, y + r * .08], [x - r * .05, y + r * .7]], '#a5dc8f', r * .06, al); }
});
/* ---- fats and proteins ---- */
Object.assign(OUTILS, {
  /* a fatty acid of n carbons lying down: its acid end (red) on the right, the last carbon at (x,y). z = size, o.h = show the hydrogens, o.al(i) (i = 0 for the acid end) */
  acideGras(n, x, y, z = 1, al = 1, o = {}) {
    if (al < .01) return []; const pas = .58 * z, P = Array.from({ length: n }, (_, i) => [x - i * pas, y + (i % 2 ? .15 : -.15) * z]), A = i => al * (o.al ? o.al(i) : 1), c = o.c || (() => ANCIEN);
    if (o.h) P.forEach(([a, b], i) => { if (i) for (const s of [-1, 1]) { const q = [a + s * .10 * z, b + s * .62 * z]; this.bond([a, b], q, 1, A(i), .10 * z); this.ball('H', ...q, .19 * z, A(i)); } });
    P.forEach((p, i) => { if (i) this.bond(P[i - 1], p, 1, Math.min(A(i), A(i - 1)), .16 * z); }); if (o.acide !== 0) for (const [a, b] of [[.52, .42], [.56, -.40]]) { const q = [x + a * z, y - .15 * z + b * z]; this.bond([x, y - .15 * z], q, 1, A(0), .13 * z); this.ball('O', ...q, .29 * z, A(0)); }
    P.forEach((p, i) => this.ball(c(i), ...p, .33 * z, A(i))); return P;
  },
  /* an avocado cut in half, h high */
  avocat(x, y, h, al = 1) { if (al < .01) return; this.shade(x, y - h * .1, h * .4, al); const F = k => this.lisse([[0, .52], [.17, .40], [.23, .15], [.36, -.12], [.34, -.38], [0, -.50], [-.34, -.38], [-.36, -.12], [-.23, .15], [-.17, .40]].map(([a, b]) => [x + a * h * k, y + b * h * k]), 8, true); this.ligne(F(1), '#2f4a22', h * .05, al, { ferme: 1, plein: '#8fb84a' }); this.ligne(F(.90), '#dfe58c', 0, al, { ferme: 1, plein: '#dfe58c' }); this.ligne(F(.72), '#eff0b4', 0, al, { ferme: 1, plein: '#eff0b4' }); this.ball('#8a5530', x, y - h * .17, h * .17, al); },
  /* a fish that looks to the left, l long */
  poisson(x, y, l, al = 1) { if (al < .01) return; this.pic('ombre', x, y - l * .20, l * 1.1, al * .4, 0, .25); const p = (a, b) => [x + a * l, y + b * l], F = (Q, c, w = 0) => this.ligne(this.lisse(Q.map(q => p(...q)), 8, true), w ? sombre(c, .35) : c, w, al, { ferme: 1, plein: c }); F([[.30, .0], [.50, .17], [.45, 0], [.50, -.17]], '#5f8fb8', l * .012); F([[-.05, .12], [.05, .24], [.18, .10]], '#5f8fb8', l * .012); F([[-.48, -.01], [-.30, .13], [-.02, .17], [.22, .08], [.36, 0], [.22, -.08], [-.02, -.16], [-.30, -.12]], '#7fb0d6', l * .012); F([[-.42, -.04], [-.25, -.09], [0, -.12], [.2, -.06], [.05, -.03], [-.25, -.02]], '#d5e6f3'); this.ball_(p(-.35, .04), l * .024, INK, al); this.ligne([p(-.24, .09), p(-.21, 0), p(-.24, -.08)], '#4d7ba3', l * .012, al); },
  /* the map of the three fuels, about 20 x 7 lying (or 10 x 11 standing: o.v). o.a = how visible each part is: { glu, gly, gras, am, sens }, o.mots = false: without the names (for an exercise) */
  carteCarburants(t, o = {}) {
    const v = o.v, a = { glu: 1, gly: 1, gras: 1, am: 1, sens: 0, ...(o.a || {}) }, N = LG === 'en' ? ['glucose', 'G3P', 'pyruvate', 'acetyl-CoA', 'Krebs', 'glycerol', 'fatty acids', 'amino acids'] : ['glucose', 'G3P', 'pyruvate', 'acétyl-CoA', 'Krebs', 'glycérol', 'acides gras', 'acides aminés'];
    const Q = v ? [[-1.6, 5.0], [-1.6, 3.15], [-1.6, 1.3], [-1.6, -.75], [-1.6, -3.3]] : [[-9.0, 0], [-5.2, 0], [-1.5, 0], [2.2, 0], [6.2, 0]], S = v ? [[2.7, 3.15], [2.7, -.75], [2.7, -3.9]] : [[-5.2, 2.9], [2.2, 2.9], [.4, -2.9]], s = v ? .46 : .48, w = v ? .10 : .12, col = ['#c58a00', '#c58a00', '#c23a2c'];
    const fl = (p, q, al, c, d = 1.25, k = .75) => { if (al < .01) return; const l = Math.hypot(q[0] - p[0], q[1] - p[1]), e = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; this.ligne([[p[0] + e[0] * d, p[1] + e[1] * d], [q[0] - e[0] * k * d, q[1] - e[1] * k * d]], c, w, al, { fleche: 1 }); const u = mod(t * .45, 1); this.ball_([L(p[0] + e[0] * d, q[0] - e[0] * k * d, u), L(p[1] + e[1] * d, q[1] - e[1] * k * d, u)], .11, c, al * Math.sin(u * Math.PI)); };
    const W = v ? [.5, .5, .5, .5, 1.42] : [1.2, .9, 1.32, 1.72, 1.66]; for (let i = 0; i < 4; i++) fl(Q[i], Q[i + 1], a.glu, INK, W[i] + .05, (W[i + 1] + .08) / (W[i] + .05));
    if (v) { fl(S[0], Q[1], a.gly, col[0], 1.35, .75); fl(S[1], Q[3], a.gras, col[1], 1.45, 1.17); this.ligne([[4.2, S[2][1]], [4.75, S[2][1]], [4.75, 1.3], [Q[2][0] + 1.35, 1.3]], col[2], w, a.am, { fleche: 1 }); fl([S[2][0] - .5, S[2][1] + .1], [Q[3][0] + 1.0, Q[3][1] - .2], a.am, col[2], .7, .6); fl(S[2], [Q[4][0], -3.6], a.am, col[2], 1.75, .80); }
    else { fl(S[0], Q[1], a.gly, col[0], .6, 1); fl(S[1], Q[3], a.gras, col[1], .6, 1); fl(S[2], Q[2], a.am, col[2], .7, .75); fl(S[2], Q[3], a.am, col[2], .7, .75); this.ligne([[S[2][0] + 1.7, S[2][1]], [6.2, S[2][1]], [6.2, -1.45]], col[2], w, a.am, { fleche: 1 }); }
    if (a.sens > .01) { const y = v ? null : 1.05; if (v) { this.ligne([[Q[0][0] - 1.5, 5.0], [-4.2, 5.0], [-4.2, -.4], [Q[3][0] - 1.35, -.4]], '#1f55e0', w * 1.3, a.sens, { fleche: 1 }); this.ligne([[Q[3][0] + 1.35, -1.15], [1.2, -1.75], [S[1][0], -1.3]], '#1f55e0', w * 1.3, a.sens, { fleche: 1 }); } else { this.ligne([[Q[0][0], y - .3], [Q[0][0], 1.55], [Q[3][0] - 1.1, 1.55], [Q[3][0] - 1.1, .55]], '#1f55e0', w * 1.3, a.sens, { fleche: 1 }); this.ligne([[Q[3][0] + 1.2, .5], [Q[3][0] + 1.2, 2.35]], '#1f55e0', w * 1.3, a.sens, { fleche: 1 }); } }
    const kr = Q[4], r = v ? 1.15 : 1.35; if (a.glu > .01) { this.ligne(Array.from({ length: 49 }, (_, i) => [kr[0] + r * Math.cos(i / 48 * 6.2832), kr[1] + r * Math.sin(i / 48 * 6.2832)]), '#c9d3ee', .34, a.glu); for (let i = 0; i < 3; i++) { const q = -t * .8 + i * 2.094; this.ligne(Array.from({ length: 8 }, (_, j) => [kr[0] + r * Math.cos(q - j * .06), kr[1] + r * Math.sin(q - j * .06)]).reverse(), '#5b74c9', .09, a.glu, { fleche: 1 }); } }
    if (o.mots === false) return { Q, S }; const bg = ['#fff', '#fff', '#fff', '#c9efd9', null]; Q.forEach((q, i) => bg[i] ? this.pill(N[i], ...q, { al: a.glu, size: s, w: 750, bg: bg[i] }) : this.big(N[i], ...q, s, a.glu, { w: 750 })); S.forEach((q, i) => this.pill(N[5 + i], ...q, { al: [a.gly, a.gras, a.am][i], size: s, w: 750, bg: i < 2 ? '#ffe7ad' : '#ffd0ca' })); return { Q, S };
  }
});
