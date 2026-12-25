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
