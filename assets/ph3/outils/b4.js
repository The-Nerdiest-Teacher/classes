/* Drawings of the lab, shared by the lessons mesurerg, planincline, detecter and proteger: object B4. Loaded after decor.js (Dc).
   Sizes in metres when a thing has a real size: z = units of the picture for one metre. al = opacity. */
const B4 = {
  PEAUX: ['#e8b48c', '#8d5a3b', '#f0c6a2', '#c98e63', '#d9a074', '#5f3d29'],
  /* a finger or a limb: a tapered capsule from a to b, for the pen */
  caps_(g, a, b, w0, w1, c) { const d = Math.atan2(b[1] - a[1], b[0] - a[0]); g.fillStyle = c; g.beginPath(); g.arc(a[0], a[1], w0, d + Math.PI / 2, d - Math.PI / 2 + 2 * Math.PI); g.arc(b[0], b[1], w1, d - Math.PI / 2, d + Math.PI / 2); g.closePath(); g.fill(); },
  /* a sleeve from its opening a (width w0) to b (width w1), with a straight cuff */
  manche_(g, a, b, w0, w1, c) { const d = Math.atan2(b[1] - a[1], b[0] - a[0]), n = [-Math.sin(d), Math.cos(d)], u = [Math.cos(d), Math.sin(d)], P = (q, w, k = 0) => [q[0] + n[0] * w + u[0] * k, q[1] + n[1] * w + u[1] * k], f = (Q, c_) => { g.fillStyle = c_; g.beginPath(); Q.forEach((r, i) => g[i ? 'lineTo' : 'moveTo'](...r)); g.closePath(); g.fill(); }; f([P(a, w0), P(b, w1), P(b, -w1), P(a, -w0)], c); f([P(a, w0 * 1.06), P(a, w0 * 1.06, w0 * .55), P(a, -w0 * 1.06, w0 * .55), P(a, -w0 * 1.06)], sombre(c, .16)); },
  /* ================= the lab: photogate and ruler with black bands, seen from the front, a little from above =================
     The beam goes from the near arm to the far arm, through the ruler. (x, y) = the place where the beam crosses the ruler. z = units for one metre.
     porteArriere is drawn before the ruler, porteAvant after it. o.coupe = 1: a band stops the beam; o.pied = [length of the arm to the stand, height of the beam above the table, height of the rod above the beam] */
  OB: [.045, .034],                                                                                     // how far the near and the far arm are moved on the picture (metres), to the right and up
  porteArriere(x, y, z, o = {}) {
    const [a, b] = this.OB; Dc.plume(x, y, z, { al: o.al }, (g, p) => {
      if (o.pied) { const [l, h, t = .1] = o.pied; p(`M${-l - .10} ${-h} h.20 v.014 h-.20 Z`, ['#6b7386', '#3c4156', -h + .014, -h]); p(`M${-l - .0065} ${-h + .01} h.013 V${t} h-.013 Z`, '#9aa3b5'); p(`M${-l - .003} ${-h + .012} V${t - .002}`, null, '#e6eaf1', .003); p(`M${-l} -.0065 H-.12 V.0065 H${-l} Z`, ['#c6ccd8', '#8a93a8', .0065, -.0065]); p(`M${-l - .017} -.019 h.034 v.038 h-.034 Z`, ['#59607a', '#3c4156', .019, -.019]); }
      p(`M${-.114 + a} ${b - .013} H${.022 + a} C${.033 + a} ${b - .013} ${.033 + a} ${b + .013} ${.022 + a} ${b + .013} H${-.114 + a} Z`, ['#45508a', '#2a3156', b + .013, b - .013]); p(`M${-.110 + a} ${b + .0095} H${.020 + a}`, null, 'rgba(255,255,255,.20)', .003);
      g.fillStyle = '#0c0f22'; g.beginPath(); g.arc(a, b, .0062, 0, 7); g.fill(); g.strokeStyle = '#7986c0'; g.lineWidth = .0014; g.stroke();
    });
  },
  porteAvant(x, y, z, o = {}) {
    const [a, b] = this.OB; Dc.plume(x, y, z, { al: o.al }, (g, p) => {
      p(`M${-.114 - a} ${-b + .013} L${-.114 - a} ${-b - .013} L${-.114 + a} ${b - .013} L${-.114 + a} ${b + .013} Z`, ['#2f3760', '#1f2546', b, -b]); p(`M${-.150 - a} ${-b + .013} L${-.150 + a} ${b + .013} L${-.113 + a} ${b + .013} L${-.113 - a} ${-b + .013} Z`, ['#7381bd', '#5c69a4', b, -b]);
      p(`M${-.146 - a} ${-b - .013} H${.018 - a} C${.030 - a} ${-b - .013} ${.030 - a} ${-b + .013} ${.018 - a} ${-b + .013} H${-.146 - a} C${-.155 - a} ${-b + .013} ${-.155 - a} ${-b - .013} ${-.146 - a} ${-b - .013} Z`, ['#55639c', '#2f3760', -b + .013, -b - .013]);
      p(`M${-.143 - a} ${-b + .0095} H${.014 - a}`, null, 'rgba(255,255,255,.30)', .003);
      const d = -.128 - a; g.fillStyle = o.coupe ? 'rgba(255,65,54,.32)' : 'rgba(89,224,138,.30)'; g.beginPath(); g.arc(d, -b, .0115, 0, 7); g.fill(); g.fillStyle = o.coupe ? '#ff4136' : '#59e08a'; g.beginPath(); g.arc(d, -b, .0062, 0, 7); g.fill();
    });
  },
  /* the beam: the near half in front of the ruler, the far half behind it (o.loin = 1: draws only the far half, gone when a band is there) */
  rayon(x, y, z, al = 1, o = {}) { const [a, b] = this.OB, A = [x - a * z, y - b * z], B = [x + a * z, y + b * z], M = [x, y], P = o.loin ? [M, B] : [A, M]; if (o.loin && o.coupe) return; D.ligne(P, '#ff4136', .013 * z, al * .26); D.ligne(P, '#ff4136', .0055 * z, al); if (o.coupe && !o.loin) D.ball_(M, .011 * z, '#ff4136', al * .5); },
  /* the ruler: clear plastic with n black bands, 5 cm from the start of one to the start of the next. (x, y) = the start (lower edge) of the first band */
  palissade(x, y, z, o = {}) {
    const n = o.n || 8, l = .065, e = .05, h = n * e + .018; Dc.plume(x, y, z, { al: o.al, rot: o.rot }, (g, p) => {
      p(`M${-l / 2} -.014 H${l / 2} V${h} H${-l / 2} Z`, 'rgba(190,222,244,.66)', '#7fa6c4', .0016); for (let i = 0; i < n; i++) p(`M${-l / 2} ${i * e} h${l} v${e / 2} h${-l} Z`, ['#343950', '#171927', i * e + e / 2, i * e]);
      p(`M${-l / 2 + .007} -.010 V${h - .004}`, null, 'rgba(255,255,255,.45)', .004);
    });
  },
  /* the ruler in the gate, all in one: s = metres fallen since the first band reached the beam (negative: not yet there); o.faisceau = 0: the beam is off */
  porte(x, y, z, s, o = {}) {
    const n = o.n || 8, k = s >= 0 && s < n * .05 && s % .05 < .025 ? 1 : 0, q = { ...o, coupe: k }, f = (o.al ?? 1) * (o.faisceau ?? 1); this.porteArriere(x, y, z, q); this.rayon(x, y, z, f, { ...q, loin: 1 }); if (o.regle !== 0) this.palissade(x + (o.dx || 0), y - s * z, z, { n, al: o.al, rot: o.rot }); if (o.main) o.main(); this.rayon(x, y, z, f, q); this.porteAvant(x, y, z, q); return k;
  },
  /* a hand that pinches something at (x, y), arm coming from the upper right; k = 0 closed, 1 open. z = units for one metre (a hand is .18 m) */
  pince(x, y, z, k = 0, o = {}) {
    const c = o.peau || '#e8b48c', m = o.manche || '#1f55e0'; Dc.plume(x, y, z, o, (g, p) => {
      const F = (P, w, c_) => { for (let i = 1; i < P.length; i++) this.caps_(g, P[i - 1], P[i], w[i - 1], w[i], c_); }, e = k * .030, c2 = sombre(c, .12), c3 = sombre(c, .22);
      F([[.085, .062], [.048, .072 + e * .3], [.022, .046 + e * .8]], [.013, .0115, .0095], c3); F([[.09, .048], [.052, .050], [.036, .028]], [.012, .011, .0095], c3);
      this.caps_(g, [.200, .122], [.128, .078], .025, .027, c); p('M.135 .108 C.10 .108 .070 .097 .058 .082 C.054 .066 .062 .046 .078 .034 C.098 .024 .125 .030 .148 .058 Z', c); this.manche_(g, [.172, .105], [1.05, .643], .034, .064, m);
      F([[.100, .046], [.055, .016 - e * .3], [.010, -.002 - e]], [.018, .0125, .0095], c); F([[.080, .086], [.034, .070 + e * .55], [.004, .010 + e]], [.0145, .0120, .0092], c);
      p(`M.094 .034 C.082 .030 .068 .022 .058 .012`, null, c2, .0022); g.strokeStyle = c2; g.lineWidth = .002; g.beginPath(); g.moveTo(.060, .070); g.quadraticCurveTo(.050, .062, .040, .058 + e * .4); g.stroke();
    });
  },
  /* a hand that holds a stopwatch, seen from the front. (x, y) = the middle of the watch, r = its radius in units, s = seconds shown, k = 0 the thumb is up, 1 it presses */
  mainChrono(x, y, r, s, k = 0, o = {}) {
    const c = o.peau || '#e8b48c', m = o.manche || '#12884f', c2 = sombre(c, .10), c3 = sombre(c, .20), al = o.al ?? 1; if (al < .01) return;
    D.groupe(al, () => {
      Dc.plume(x, y, r, {}, (g, p) => { this.caps_(g, [1.75, -2.2], [.95, -1.05], .50, .60, c2); p('M1.50 -.80 C1.52 -.1 1.40 .55 1.02 .92 C.4 1.1 -.5 .9 -1.05 .55 C-1.4 .1 -1.35 -.65 -1.0 -1.1 C-.5 -1.55 .3 -1.72 .9 -1.60 C1.3 -1.5 1.48 -1.2 1.50 -.80 Z', c2); this.manche_(g, [1.42, -1.74], [2.5, -3.3], .62, .78, m); });
      Dc.plume(x, y, r, {}, (g, p) => { const d = k * .10; p(`M-.12 1.0 H.12 V${1.28 - d} H-.12 Z`, '#59607a'); p(`M-.22 ${1.24 - d} H.22 V${1.42 - d} H-.22 Z`, '#e23b2e'); g.fillStyle = '#59607a'; g.beginPath(); g.arc(0, 0, 1.06, 0, 7); g.fill(); g.fillStyle = '#eef1f6'; g.beginPath(); g.arc(0, 0, .95, 0, 7); g.fill(); g.fillStyle = '#16302a'; g.beginPath(); g.roundRect(-.72, -.30, 1.44, .62, .1); g.fill(); g.strokeStyle = '#aab2c2'; g.lineWidth = .03; g.beginPath(); g.arc(0, 0, .84, .55, 2.6); g.stroke(); });
      D.big(typeof s === 'string' ? s : Dc.nb(s, 2), x, y + .01 * r, r * .50, 1, { c: '#8df0b4', w: 700, note: false }); D.big('s', x, y - .56 * r, r * .26, 1, { c: '#59607a', w: 650, note: false });
      Dc.plume(x, y, r, {}, (g, p) => {
        for (const [yy, a, b] of [[.42, -1.24, -.86], [.05, -1.34, -.90], [-.32, -1.30, -.86], [-.66, -1.14, -.74]]) { this.caps_(g, [a, yy - .02], [b, yy], .185, .165, c); g.fillStyle = clair(c, .45); g.beginPath(); g.ellipse(b + .06, yy + .01, .085, .095, 0, 0, 7); g.fill(); g.strokeStyle = c3; g.lineWidth = .018; g.beginPath(); g.moveTo(a - .1, yy - .185); g.lineTo(b, yy - .165); g.stroke(); }
        const d = (1 - k) * .16; this.caps_(g, [1.18, -.42], [1.04, .55], .40, .27, c); this.caps_(g, [1.04, .55], [.62, 1.26 + d], .27, .22, c); this.caps_(g, [.62, 1.26 + d], [.20, 1.46 - .10 * k + d * 1.2], .22, .19, c); g.fillStyle = clair(c, .45); g.beginPath(); g.ellipse(.20, 1.53 - .10 * k + d * 1.2, .115, .085, -.38, 0, 7); g.fill(); g.strokeStyle = c3; g.lineWidth = .02; g.beginPath(); g.moveTo(.80, .60); g.quadraticCurveTo(.72, .20, .82, -.35); g.stroke();
      });
    });
  },
  /* ================= measured values on a line =================
     axe: a line of numbers from a to b in the middle (x, y), w wide, a mark every pas. o.xt = its name at the end, o.d = decimals. Gives back X(v), the place of a value */
  axe(x, y, w, a, b, pas, al = 1, o = {}) {
    const X = v => x - w / 2 + (v - a) / (b - a) * w; if (al < .01) return X; const s = o.size || .42, d = o.d ?? 0; D.ligne([[x - w / 2 - .25, y], [x + w / 2 + .3, y]], INK, .06, al, { fleche: 1, tete: .24 });
    for (let v = a, i = 0; v <= b + 1e-9; v = a + ++i * pas) { D.ligne([[X(v), y + .1], [X(v), y - .1]], INK, .045, al); if (!o.un || i % o.un === 0) D.big(Dc.nb(v, d), X(v), y - .2 - s * .62, s, al, { w: 550, note: false }); }
    if (o.xt) D.big(o.xt, x + w / 2 + .3, y + s * .95, s * 1.05, al, { al: 'right', w: 700 }); return X;
  },
  /* places for dots of radius r above a line, piled so that none hides another: [[x, height], ...] in the order of V */
  pile(V, X, r) { const P = []; return V.map(v => { const q = X(v); let h = 0; while (P.some(([a, k]) => k === h && Math.abs(a - q) < 2 * r * .97)) h++; P.push([q, h]); return [q, r + h * 2 * r]; }); },
  /* the dots of the values V on the line at the height y; vu(i) = 0 to 1: how far the dot number i has fallen into its place, from haut units above */
  points(V, X, y, r, c, al = 1, o = {}) { const P = this.pile(V, X, r); P.forEach(([q, h], i) => { const k = o.vu ? o.vu(i) : 1; if (k > .01) D.ball(c, q, y + .05 + h + (o.haut || 0) * (1 - cl(k)) ** 2, r, al * Math.min(1, k * 3)); }); return P; },
  /* ================= the room =================
     salle: a classroom lab behind everything, wall and floor. sol = height of the floor; o.haut = top of the wall (else the top of the picture), o.h = thickness of the floor, o.x0, o.x1 = its ends, o.c = [top, bottom] colours of the wall */
  salle(sol, al = 1, o = {}) {
    if (al < .01) return; const b = D.bords, g = D.g, x0 = o.x0 ?? b.l - .2, x1 = o.x1 ?? b.r + .2, h = o.haut ?? b.h + .2, [c0, c1] = o.c || ['#eaf3f1', '#d5e5e5'], q = g.createLinearGradient(0, D.Y(h), 0, D.Y(sol));
    g.save(); g.globalAlpha = al; q.addColorStop(0, c0); q.addColorStop(1, c1); g.fillStyle = q; g.fillRect(D.X(x0), D.Y(h), (x1 - x0) * D.u, (h - sol) * D.u); g.restore(); g.globalAlpha = 1;
    Dc.sol(sol, o.sol || 'beton', al, { x0, x1, h: o.h }); D.plaque((x0 + x1) / 2, sol + .09, x1 - x0, .18, '#b4c8ca', al, 0);
  },
  /* a window on the outside, (x, y) = its middle */
  fenetre(x, y, w, h, al = 1) {
    if (al < .01) return; D.groupe(al, () => { D.plaque(x, y, w + .34, h + .34, '#ffffff', 1, .05); Dc.vue(x, y, w, h, 1, (a, b) => { Dc.ciel('jour', 1); Dc.nuage(-a * .16, b * .22, a * .5, .95); Dc.collines(-b / 2 + b * .16, b * .26, 1); Dc.sol(-b / 2 + b * .17, 'herbe'); }, { r: .02 }); D.plaque(x, y, .10, h, '#ffffff', 1, 0); D.plaque(x, y + h * .12, w, .10, '#ffffff', 1, 0); D.plaque(x, y - h / 2 - .24, w + .62, .15, '#c5d5d6', 1, .03); });
  },
  /* a shelf with books and glassware, 1.3 m wide; (x, y) = the middle of the board */
  etagere(x, y, z, al = 1) {
    Dc.plume(x, y, z, { al }, (g, p) => {
      p('M-.52 -.03 V-.16 L-.47 -.16 L-.40 -.03 Z M.52 -.03 V-.16 L.47 -.16 L.40 -.03 Z', '#a9bcbf'); p('M-.65 0 H.65 V-.035 H-.65 Z', ['#e2b57c', '#c08f55', 0, -.035]);
      for (const [a, w, h, c] of [[-.60, .055, .25, '#3f6fb5'], [-.542, .045, .29, '#c9565f'], [-.494, .065, .23, '#e0a63a'], [-.426, .04, .27, '#4c9a78'], [-.383, .05, .25, '#7a68b8']]) { p(`M${a} 0 h${w} v${h} h${-w} Z`, c); p(`M${a + .008} ${h * .72} h${w - .016} v.018 h${.016 - w} Z`, 'rgba(255,255,255,.65)'); }
      p('M-.13 0 H.05 C.066 0 .070 .014 .062 .028 L-.012 .15 V.215 H-.068 V.15 L-.142 .028 C-.150 .014 -.146 0 -.13 0 Z', 'rgba(255,255,255,.75)', '#9fb6c4', .006); p('M-.13 .004 H.05 C.062 .004 .064 .014 .058 .024 L.030 .072 H-.110 L-.138 .024 C-.144 .014 -.142 .004 -.13 .004 Z', '#4fb9c9');
      p('M.20 0 H.34 C.35 0 .356 .008 .356 .018 V.17 H.184 V.018 C.184 .008 .19 0 .20 0 Z', 'rgba(255,255,255,.75)', '#9fb6c4', .006); p('M.20 .004 H.34 C.348 .004 .352 .010 .352 .018 V.085 H.188 V.018 C.188 .010 .192 .004 .20 .004 Z', '#f0a24a');
      g.fillStyle = '#5b9be0'; g.beginPath(); g.arc(.52, .145, .085, 0, 7); g.fill(); p('M.47 .15 C.48 .20 .53 .21 .545 .18 C.55 .15 .51 .15 .505 .12 C.49 .10 .47 .12 .47 .15 Z M.555 .11 C.58 .12 .59 .15 .575 .165 C.56 .15 .55 .13 .555 .11 Z', '#6db26a'); p('M.52 .055 V.02 M.475 .008 H.565', null, '#8a7356', .016); p('M.46 .065 A.10 .10 0 0 1 .60 .20', null, '#8a7356', .010);
    });
  },
  /* a whiteboard: the formulas are written on it. (x, y) = its middle */
  tableau(x, y, w, h, al = 1) {
    if (al < .01) return; D.groupe(al, () => { D.plaque(x + .07, y - .12, w + .30, h + .30, 'rgba(38,66,74,.16)', 1, .14); D.plaque(x, y, w + .30, h + .30, '#a5b3bf', 1, .12); D.plaque(x, y + .015, w + .18, h + .18, '#ced8e0', 1, .09); D.plaque(x, y, w, h, '#fdfefe', 1, .05); const b = y - h / 2 - .21; D.plaque(x, b, Math.min(w * .5, 4.4), .15, '#8fa0ae', 1, .04); for (const [i, c] of [[-1, '#1f55e0'], [0, '#d8322a'], [1, '#12884f']]) { D.plaque(x + i * .85, b + .12, .62, .12, c, 1, .05); D.plaque(x + i * .85 + .25, b + .12, .14, .13, '#eef1f5', 1, .04); } });
  },
  /* a computer screen w wide and h high, on its foot (o.pied: 0 = without). f(w, h) draws around its middle */
  moniteur(x, y, w, h, al, f, o = {}) {
    if (al < .01) return; D.groupe(al, () => { if (o.pied !== 0) { const p = o.pied || .8; D.plaque(x, y - h / 2 - p / 2, .62, p, '#8a94aa', 1, .04); D.plaque(x, y - h / 2 - p, 2.6, .16, '#6b7386', 1, .06); } D.plaque(x, y, w + .34, h + .34, '#2f3449', 1, .16); D.plaque(x, y, w, h, '#ffffff', 1, .05); D.coupe(() => D.rr(D.X(x - w / 2), D.Y(y + h / 2), w * D.u, h * D.u, 2), () => D.monde(x, y, 1, () => f && f(w, h))); });
  },
  /* a step stool, .41 m high */
  tabouret(x, y, z, al = 1) { Dc.plume(x, y, z, { al }, (g, p) => { p('M-.24 0 L-.18 .36 H-.12 L-.17 0 Z M.24 0 L.18 .36 H.12 L.17 0 Z', '#8a5a30'); p('M-.23 .36 H.23 V.41 H-.23 Z', ['#d9a86c', '#b98348', .41, .36]); p('M-.19 .16 H.19 V.2 H-.19 Z', '#a8733b'); }); },
  /* a small stopwatch in the hand of someone: (x, y) = the hand */
  montre(x, y, z, al = 1) { Dc.plume(x, y, z, { al }, (g, p) => { p('M-.016 .070 h.032 v.034 h-.032 Z', '#e23b2e'); g.fillStyle = '#59607a'; g.beginPath(); g.arc(0, 0, .074, 0, 7); g.fill(); g.fillStyle = '#eef1f6'; g.beginPath(); g.arc(0, 0, .055, 0, 7); g.fill(); p('M0 0 L.026 .030', null, '#e23b2e', .010); }); },
  /* ================= the drop of the ruler, all in one =================
     The table stops beside the gate, so that the ruler falls freely down to the foam. (x, y) = the place where the beam crosses the ruler, z = units for one metre, s = metres fallen since the first band reached the beam (B4.S0 = the ruler is still held, B4.S1 = it stands in the foam).
     o.main = 0 to 1: a hand, closed or open. It stays where it let go; o.vers = 0 to 1: it goes down to take the ruler back, 1 = it holds it wherever it is (then s can be far below 0: the ruler comes in from above)
     o.bas = distance from the beam to the foam (.46), o.mousse = 0: no foam; o.x0 = where the table starts; o.peau, o.manche = colours of the skin and of the sleeve */
  S0: -.0202, S1: .452,
  banc(x, y, z, s, al = 1, o = {}) {
    if (al < .01) return; const e = x - .092 * z, t = y - .235 * z, b = D.bords, x0 = o.x0 ?? b.l - .3, bas = y - (o.bas ?? .46) * z, sq = cl((s - .44) / .012), S = Math.min(s, this.S1), m = o.main;
    D.plaque(e - .115 * z, t - .30 * z, .05 * z, .56 * z, '#a8733b', al, .02); D.plaque((x0 + e) / 2, t - .020 * z, e - x0, .040 * z, '#c08f55', al, .03); D.plaque((x0 + e) / 2, t - .0065 * z, e - x0, .013 * z, '#e9c08a', al, .02);
    if (o.mousse !== 0) Dc.plume(x, bas, z, { al }, (g, p) => { const q = .010 * sq; p(`M-.150 0 C-.10 ${.004 - q * .2} -.06 ${-q} 0 ${-q} C.06 ${-q} .10 ${.004 - q * .2} .150 0 C.166 -.004 .168 -.05 .160 -.075 V-.30 H-.160 V-.075 C-.168 -.05 -.166 -.004 -.150 0 Z`, ['#ff9db0', '#e0637e', 0, -.12]); p('M-.13 -.016 H.10', null, 'rgba(255,255,255,.5)', .005); });
    return this.porte(x, y, z, S, { al, n: o.n, rot: o.rot, dx: o.dx, regle: o.regle, faisceau: o.faisceau, pied: [.215, .235, .12], main: m == null ? null : () => this.pince(x + .012 * m * z, L(y + (.4282 + .032 * m) * z, y + (.408 - S) * z, o.vers || 0), z, m, { al, peau: o.peau || '#d9a074', manche: o.manche || '#7a4fd6' }) });
  },
  /* a heap of dots, sorted in columns: for many values. n = how many are there */
  tas(V, X, y, r, c, al = 1, n = V.length) { const N = {}; V.slice(0, n).forEach(v => { const q = Math.round(X(v) / (2 * r)); N[q] = (N[q] || 0) + 1; D.ball(c, q * 2 * r, y + .05 + r + (N[q] - 1) * 2 * r, r, al); }); },
};
