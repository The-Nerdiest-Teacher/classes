/* A mass spectrometer seen from above, its screen and simplified spectra. Loaded with outils: ['spectro'] in lecon.js. Everything is in Sp.
   The ions leave the source at (xs, Y0), go right, and enter the magnet at X0. There each one follows an arc of circle: radius 2.55 for the lightest, 3.5 for the heaviest (the gaps are made larger).
   The magnet is a quarter of a ring: they leave it at the height Y0 + R0 and go straight to the detector, at the height DET. The instrument takes x = xs - 1.6 to 4.1 and y = -3.8 to 3.7: scale it with D.monde(x, y, z, () => ...) */
const Sp = {
  X0: -1, Y0: -2.35, R0: 3, DET: 3,
  /* the path of an ion, a list of points: r = radius of its arc, xs = place of the source */
  trajet(r, xs) { const T = Math.acos(1 - this.R0 / r), P = [[xs, this.Y0], [this.X0, this.Y0]]; for (let i = 1; i <= 36; i++) { const a = T * i / 36; P.push([this.X0 + r * Math.sin(a), this.Y0 + r * (1 - Math.cos(a))]); } const e = P[P.length - 1], d = (this.DET - e[1]) / Math.sin(T); P.push([e[0] + d * Math.cos(T), this.DET]); return P; },
  avance(P, s) { for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (s <= l) return mix(P[i - 1], P[i], s / l); s -= l; } return s; },
  secteur(ri, re, a0 = -90, a1 = 0) { const g = D.g, r = Math.PI / 180, x = D.X(this.X0), y = D.Y(this.Y0 + this.R0); g.beginPath(); g.arc(x, y, re * D.u, -a0 * r, -a1 * r, true); g.arc(x, y, ri * D.u, -a1 * r, -a0 * r, false); g.closePath(); },
  /* Sp.spectro(t, { voies: [{ r: 2.55, c: colour, txt: '43', k: part of the path that is drawn }, ...], T0: the ions start to leave (nothing: they stay in), sorte: i => which path the ion i takes, source: (x, y, r) => draws what is in the source, a square of side 2r around (x, y),
     xs: place of the source, aimant, capteur: 0 to 1, a golden outline, fil: [x, y] where the cable of the detector goes, al }). Gives back the paths */
  spectro(t, o = {}) {
    const xs = o.xs ?? -4.75, y0 = this.Y0, al = o.al ?? 1, V = o.voies || [], R = V.map(q => this.trajet(q.r, xs)), xa = xs + 2.25; if (al < .01) return R;
    D.groupe(al, () => {
      const g = D.g; if (o.fil) D.ligne(D.lisse([[3.4, this.DET + .35], [L(3.4, o.fil[0], .4), this.DET + .45], [L(3.4, o.fil[0], .7), o.fil[1] - .1], o.fil], 10), '#59647a', .12, 1);
      D.pic('ombre', 1.3, -1.5, 8.4, .30, 0, .62); D.pic('ombre', xs + .8, y0 - 1.1, 6.4, .34, 0, .22);
      g.fillStyle = '#dd5a4d'; this.secteur(1.72, 4.14); g.fill(); g.fillStyle = '#c9463b'; this.secteur(3.62, 4.14); g.fill(); g.fillStyle = '#eceff5'; for (const [a, b] of [[-90, -80], [-10, 0]]) { this.secteur(1.72, 4.14, a, b); g.fill(); } g.strokeStyle = '#7c2c25'; g.lineWidth = .05 * D.u; this.secteur(1.72, 4.14); g.stroke();
      const T = Array.from({ length: 9 }, (_, i) => this.trajet(L(2.45, 3.64, i / 8), xs + 1.4)); for (const [c, w] of [['#8693ae', 1.02], ['#f4f8ff', .88]]) for (const P of T) D.ligne(P, c, w, 1); D.coupe(() => this.secteur(1.72, 4.14), () => { for (const P of T) D.ligne(P, '#ffe5e0', .88, 1); });
      if (o.aimant > .01) { for (const [c, w, a] of [['#ffffff', .20, .9], [GOLD, .12, 1]]) { g.globalAlpha = o.aimant * a; g.strokeStyle = c; g.lineWidth = w * D.u; g.lineJoin = 'round'; this.secteur(1.66, 4.20); g.stroke(); } g.globalAlpha = 1; }
      D.plaque(xa, y0, 2.30, 2.0, '#8693ae', 1, .16); D.plaque(xa, y0, 2.14, 1.84, '#f4f8ff', 1, .1); D.plaque(xa + 1.10, y0, .24, .88, '#f4f8ff', 1, 0);
      for (const i of [0, 1, 2]) for (const s of [-1, 1]) { const x = xa + (i - 1) * .66; D.plaque(x, y0 + s * .55, .17, .62, '#4a566f', 1, .03); D.plaque(x - .035, y0 + s * .55, .05, .56, '#8c98b4', 1, .02); }
      D.plaque(xs - 1.36, y0 + .35, .56, .34, '#8693ae', 1, .04); D.plaque(xs, y0, 2.36, 2.36, '#6b7892', 1, .22); D.plaque(xs, y0, 2.0, 2.0, '#f4f8ff', 1, .12); D.plaque(xs + 1.10, y0, .26, .36, '#f4f8ff', 1, 0);
      const F = Array.from({ length: 13 }, (_, i) => [xs - .42 + i * .07, y0 + .82 + (i % 2 ? .06 : -.06)]); D.pic('halo', xs, y0 + .82, 1.5, .75 + .12 * Math.sin(t * 7), 0, .55); D.ligne([[xs - .42, y0 + 1.0], ...F, [xs + .42, y0 + 1.0]], '#f0701a', .045, 1); for (let i = 0; i < 6; i++) { const k = mod(t * .9 + i / 6, 1); D.ball('E', xs + (hasard(i + 3) - .5) * .8, y0 + .74 - 1.55 * k, .045, bump(k, -.05, 1.05) * (o.electrons ?? 1)); }
      if (o.source) o.source(xs, y0, 1);
      D.plaque(1.9, this.DET + .30, 3.7, .50, '#2f3a55', 1, .1); for (let i = 0; i < 16; i++) D.plaque(1.9 + (i - 7.5) * .225, this.DET + .13, .17, .16, '#8fd0ff', 1, .02); if (o.capteur > .01) D.cadreDe(1.9, this.DET + .30, 3.95, .75, o.capteur);
      V.forEach((q, i) => { if (q.k > 0) D.ligne(R[i], q.c, .13, .85, { k: q.k }); }); if (o.T0 != null) this.ions(t, R, o.T0, V, o.sorte);
    }); return R;
  },
  /* the ions on their way: slow at the start, faster between the plates, then a steady speed */
  ions(t, R, T0, V, sorte) { const dt = .30, v = 4.4, da = 2.9, ta = 2 * da / v, n = Math.floor((t - T0) / dt), s = sorte || (i => mod(i, V.length)); for (let i = Math.max(0, n - 15); i <= n; i++) { const q = V[s(i)], P = R[s(i)], u = t - T0 - i * dt, p = this.avance(P, u < ta ? da * (u / ta) ** 2 : da + v * (u - ta)); if (Array.isArray(p)) D.ball(q.c, p[0], p[1], q.txt ? .27 : .20, Math.min(1, u * 5), q.txt || '+', { ts: q.txt ? 1.05 : 1.45, tc: lisible(q.c) }); else if (p < 2.2) { const e = P[P.length - 1]; D.land(e[0], e[1], p / 2.2, '#e39a00', .42); } } },
  /* the screen of the instrument, around a graph */
  moniteur(x, y, w, h, al = 1) { if (al < .01) return; D.pic('ombre', x, y - h / 2, w * 1.2, al * .35, 0, .16); D.plaque(x, y, w + .34, h + .34, '#39415a', al, .24); D.plaque(x, y, w, h, '#ffffff', al, .12); },
  /* a simplified spectrum on the screen: Sp.spectre({ x, y, w, h, P: [[43, 100, colour, shift of the number], ...], xmin, xmax, pas: step of the axis, size, l: width of a bar, al, k: i => 0 to 1 height, nom: i => opacity of the number over the bar, op: i => opacity of the bar }).
     Gives back { X: mass => x, b: foot of the bars, H: height of a bar of 100, R: [[x, foot, height], ...] } */
  spectre(o) {
    const { x, y, w, h, P, al = 1, xmin, xmax } = o, z = o.size || .5, pas = o.pas || 10, g = x - w / 2 + 1.2 * z, d = x + w / 2 - 1.2 * z, X = m => g + (m - xmin) / (xmax - xmin) * (d - g), b = y - h / 2 + 2.6 * z, H = h - 2.6 * z - 1.75 * z, k = o.k || (() => 1), nom = o.nom || k, R = P.map(([m, p], i) => [X(m), b, H * p / 100 * k(i)]); if (al < .01) return { X, b, H, R };
    this.moniteur(x, y, w, h, al); D.ligne([[g - .5 * z, b], [d + .5 * z, b]], INK, .05, al);
    for (let m = Math.ceil(xmin / pas) * pas; m <= xmax + .01; m += pas) { D.ligne([[X(m), b], [X(m), b - .2 * z]], INK, .04, al); D.big(String(m), X(m), b - .72 * z, z * .80, al, { w: 600, note: false, c: '#5b6a8c' }); }
    D.big(o.xt || S3.mot('masse (u)', 'mass (u)'), x, b - 1.75 * z, z * .84, al, { w: 650, note: false, c: '#42527c' });
    P.forEach(([m, , c, dx = 0], i) => { const [q, , e] = R[i], a = al * (o.op ? o.op(i) : 1); if (e > .01) D.plaque(q, b + e / 2, o.l || .34, e, c || '#1f55e0', a, .03); D.big(String(m), q + dx, b + e + .58 * z, z, a * nom(i), { w: 800, note: false }); });
    return { X, b, H, R };
  }
};
