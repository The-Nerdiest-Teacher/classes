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
const IMG_THYLACOIDE = { ps2: 'outils/formes/ps2.webp', ps1: 'outils/formes/ps1.webp', reductase: 'outils/formes/reductase.webp', synthase: 'outils/formes/synthase.webp', c3: 'chaine/c3.webp', chloro: 'chaine/chloro.webp', soleil: 'proteines/soleil.webp', ...Object.fromEntries(Array.from({ length: 15 }, (_, i) => ['ti' + i * 6, `chaine/ti${i * 6}.webp`])), ...Object.fromEntries(Array.from({ length: 6 }, (_, i) => ['an' + i * 5, `chaine/an${i * 5}.webp`])) };
