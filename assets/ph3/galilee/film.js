Dc.charge('terre', 'lune');

/* a horse seen from the side, 1.6 m at the withers, facing right; (x, y) = the ground under its middle. o.d = metres walked, o.k = 0 stands, 1 walks */
const GAcheval = (x, y, z, o = {}) => {
  const c = o.c || '#94603a', n = o.criniere || '#3b2418', d = o.d || 0, k = o.k ?? 1, S = .78, part = .62, al = o.al ?? 1;
  const pied = ph => { const f = mod(d / (S / part) + ph, 1); let X, Y; if (f < part) { X = S * (.5 - f / part); Y = 0; } else { const u = (f - part) / (1 - part); X = S * (-.5 + u * u * (3 - 2 * u)); Y = .15 * Math.sin(Math.PI * u); } return [X * k, .07 + Y * k]; };
  const b = .012 * Math.sin(d * 10) * k, hoche = .03 * Math.sin(d * 5 + .6) * k;
  if (al > .01) Dc.ombre(x, y, 2.7 * z, al);
  Dc.plume(x, y, z, o, (g, p) => {
    const robe = g.createLinearGradient(0, 2.05, 0, .55); robe.addColorStop(0, clair(c, .20)); robe.addColorStop(.45, c); robe.addColorStop(1, sombre(c, .20));
    const memb = (a, e, w0, w1, q) => { const r = Math.atan2(e[1] - a[1], e[0] - a[0]); g.fillStyle = q; g.beginPath(); g.arc(a[0], a[1], w0, r + Math.PI / 2, r - Math.PI / 2 + 2 * Math.PI); g.arc(e[0], e[1], w1, r - Math.PI / 2, r + Math.PI / 2); g.closePath(); g.fill(); };
    const sabot = f => { g.fillStyle = '#2c2220'; g.beginPath(); g.moveTo(f[0] - .055, f[1] + .025); g.lineTo(f[0] + .05, f[1] + .025); g.lineTo(f[0] + .085, f[1] - .07); g.lineTo(f[0] - .07, f[1] - .07); g.closePath(); g.fill(); };
    const avant = (ph, q) => { const [X, Y] = pied(ph), A = [.60 + X * .42, 1.06 + b], l = L(.996, 1.02, k) / 2, [G, H] = Dc.bras_(A, [.60 + X, Y], l, l, 1); memb(A, G, .13, .060, q); memb(G, H, .058, .043, q); sabot(H); };
    const arriere = (ph, q) => { const [X, Y] = pied(ph), A = [-.60 + X * .30, 1.12 + b], [G, H] = Dc.bras_(A, [-.70 + X, Y], .57, .56, -1); memb(A, G, .22, .066, q); memb(G, H, .062, .045, q); sabot(H); };
    const loin = sombre(c, .36), q = .05 * Math.sin(d * 3.1) * k + .02;
    avant(.5, loin); arriere(.25, loin);
    p(`M-.88 1.46 C${-1.12 - q} 1.42 ${-1.15 - q} 1.0 ${-1.05 - q * 2} .60 C${-1.0 - q * 2} .58 ${-.92 - q} .72 ${-.90 - q} .95 C-.89 1.15 -.84 1.25 -.84 1.35 Z`, n);
    arriere(.75, robe); avant(0, robe);
    g.save(); g.translate(0, b);
    p('M.50 1.58 C.24 1.46 -.18 1.45 -.44 1.53 C-.66 1.60 -.86 1.54 -.93 1.36 C-1.0 1.16 -.96 1.02 -.84 .92 C-.58 .84 -.30 .92 0 .87 C.30 .80 .55 .81 .70 .90 C.84 1.0 .91 1.16 .90 1.34 L.52 1.62 Z', robe);
    g.save(); g.translate(.80, 1.45); g.rotate(hoche); g.translate(-.80, -1.45);
    p('M.46 1.57 C.66 1.74 .82 1.95 1.06 2.05 C1.12 2.08 1.20 2.07 1.26 2.02 C1.36 1.95 1.40 1.84 1.46 1.73 C1.52 1.62 1.64 1.53 1.63 1.44 C1.62 1.36 1.52 1.35 1.45 1.38 C1.36 1.42 1.28 1.52 1.17 1.57 C1.06 1.60 .96 1.46 .90 1.28 L.62 1.20 Z', robe);
    p('M1.545 1.545 C1.64 1.50 1.66 1.42 1.60 1.375 C1.54 1.34 1.47 1.37 1.44 1.40 C1.49 1.43 1.53 1.47 1.545 1.545 Z', sombre(c, .48));
    p('M1.14 2.03 L1.16 2.19 C1.22 2.15 1.25 2.09 1.24 2.02 Z', c, sombre(c, .3), .012);
    p('M1.20 2.10 C1.27 2.06 1.31 1.98 1.31 1.91 C1.26 1.95 1.20 1.97 1.14 1.98 C.92 1.94 .74 1.76 .58 1.62 L.44 1.58 C.60 1.80 .84 2.04 1.20 2.10 Z', n);
    g.fillStyle = '#17110d'; g.beginPath(); g.arc(1.335, 1.795, .024, 0, 7); g.fill();
    p('M1.585 1.46 q.012 .012 .02 0', null, '#17110d', .016); p('M1.455 1.415 C1.50 1.44 1.53 1.44 1.56 1.42', null, sombre(c, .6), .012);
    p('M1.235 2.0 C1.22 1.88 1.22 1.74 1.24 1.55 M1.505 1.665 L1.37 1.465 M1.225 1.70 L1.435 1.565', null, '#4a2415', .026);
    g.restore();
    p('M.48 1.63 C.58 1.44 .64 1.16 .62 .90 L.74 .93 C.77 1.2 .73 1.46 .60 1.69 Z', '#5a2f1c'); p('M.52 1.62 C.62 1.42 .67 1.16 .66 .92', null, '#8a5232', .018);
    g.restore();
  });
};
/* a Greek jar */
const GAjarre = (p, x, y, h) => { const q = (a, b) => `${x + a * h} ${y + b * h}`; p(`M${q(-.07, 0)} L${q(.07, 0)} C${q(.12, .12)} ${q(.27, .30)} ${q(.25, .52)} C${q(.23, .68)} ${q(.08, .72)} ${q(.075, .80)} L${q(.075, .94)} L${q(.12, 1)} H${x - .12 * h} L${q(-.075, .94)} L${q(-.075, .80)} C${q(-.08, .72)} ${q(-.23, .68)} ${q(-.25, .52)} C${q(-.27, .30)} ${q(-.12, .12)} ${q(-.07, 0)} Z`, ['#d9834f', '#a9532d', y + h, y], '#7e3a1f', .012); for (const s of [-1, 1]) p(`M${q(s * .08, .92)} C${q(s * .26, .94)} ${q(s * .28, .74)} ${q(s * .20, .64)}`, null, '#a9532d', .035); p(`M${q(-.245, .50)} H${x + .245 * h} M${q(-.225, .60)} H${x + .225 * h}`, null, '#4a2415', .022); };
/* a cart with two wheels and jars, behind the horse; (x, y) = the ground under the middle of the horse, d = metres rolled */
const GAchariot = (x, y, z, d, al = 1) => {
  if (al > .01) Dc.ombre(x - 2.75 * z, y, 2.4 * z, al);
  Dc.plume(x, y, z, { al }, (g, p) => {
    GAjarre(p, -3.42, 1.02, .82); GAjarre(p, -2.86, 1.02, .82); GAjarre(p, -2.30, 1.02, .82);
    p('M-3.95 .86 H-1.62 V1.02 H-3.95 Z', '#7a4a2a'); p('M-3.92 1.02 H-1.68 V1.44 H-3.92 Z', ['#c48a55', '#a56c3c', 1.44, 1.02]); p('M-3.92 1.23 H-1.68 M-3.42 1.02 V1.44 M-2.80 1.02 V1.44 M-2.18 1.02 V1.44', null, '#7a4a2a', .022);
    p('M-1.75 .93 C-1.1 .90 -.5 1.0 .62 1.14', null, '#7a4a2a', .075);
    const r = .62, X = -2.80; g.strokeStyle = '#6b3f22'; g.lineWidth = .075; g.beginPath(); g.arc(X, r, r - .04, 0, 7); g.stroke(); g.strokeStyle = '#b57b45'; g.lineWidth = .025; g.beginPath(); g.arc(X, r, r - .035, 0, 7); g.stroke(); g.strokeStyle = '#8a5530'; g.lineWidth = .048; g.beginPath(); for (let i = 0; i < 4; i++) { const a = -d / r + i * Math.PI / 4; g.moveTo(X + Math.cos(a) * (r - .06), r + Math.sin(a) * (r - .06)); g.lineTo(X - Math.cos(a) * (r - .06), r - Math.sin(a) * (r - .06)); } g.stroke(); g.fillStyle = '#4a2a18'; g.beginPath(); g.arc(X, r, .11, 0, 7); g.fill(); g.fillStyle = '#c99a5f'; g.beginPath(); g.arc(X, r, .045, 0, 7); g.fill();
  });
};
/* a Greek temple far away; h = its height in units */
const GAtemple = (x, y, h, al = 1) => Dc.plume(x, y, h, { al }, (g, p) => { p('M-1 0 H1 V.06 H-1 Z M-.95 .06 H.95 V.12 H-.95 Z', '#cbbfa9'); for (let i = 0; i < 6; i++) { const X = -.82 + i * .328; p(`M${X - .055} .12 H${X + .055} L${X + .045} .62 H${X - .045} Z`, ['#fbf5e8', '#ddd0b6', .62, .12]); p(`M${X + .012} .13 V.61`, null, '#c9bb9f', .014); p(`M${X - .075} .62 H${X + .075} V.655 H${X - .075} Z`, '#efe6d3'); } p('M-.96 .655 H.96 V.76 H-.96 Z', '#f3ead6'); p('M-1.02 .76 H1.02 L0 1.06 Z', ['#fbf5e8', '#dccfb5', 1.06, .76]); p('M-.72 .79 H.72 L0 1.0 Z', '#cdbf9f'); });
/* four people of the story, drawn over Dc.perso: 'aristote', 'galilee', 'newton', 'emilie'. Same options as Dc.perso */
const GA_GENS = {
  aristote: { peau: '#d9a074', haut: '#f1e7d2', bas: '#f1e7d2', pied: '#8a5a36', cheveux: '#8f8a86', coiffure: 'court', manches: 0 },
  galilee: { peau: '#e3b08a', haut: '#3b3350', bas: '#3b3350', pied: '#2a2230', cheveux: '#8a5a3c', coiffure: 'court', manches: 1 },
  newton: { peau: '#efc7a5', haut: '#7d3b2c', bas: '#efe6d2', pied: '#2a2230', cheveux: '#d9d2c6', coiffure: 'court', manches: 1 },
  emilie: { peau: '#f0c9aa', haut: '#2f7f97', bas: '#2f7f97', pied: '#5a3a5c', cheveux: '#b9aca0', coiffure: 'chignon', manches: 1 }
};
const GAgens = (qui, x, y, z, o = {}) => {
  const I = GA_GENS[qui], c = I.haut;
  const dans = (g, J) => {
    /* tete, epaule, hanche: every costume is written around these three places, in metres */
    const Q = { t: J.tete, e: J.ep, h: J.hanche }, f = (s, plein, trait, w) => { const q = new Path2D(s.replace(/([teh])(-?[\d.]+),(-?[\d.]+)/g, (m, k, a, b) => `${Q[k][0] + +a} ${Q[k][1] + +b}`)); if (plein) { g.fillStyle = plein; g.fill(q); } if (trait) { g.strokeStyle = trait; g.lineWidth = w; g.stroke(q); } }, rond = (k, a, b, r, q) => { g.fillStyle = q; g.beginPath(); g.arc(Q[k][0] + a, Q[k][1] + b, r, 0, 7); g.fill(); };
    if (qui === 'aristote') {
      f('Me-.05,.075 Ce-.12,.06 e-.14,.0 e-.15,-.08 Ce-.19,-.45 h-.25,-.40 h-.22,-.80 Lh.22,-.80 Ch.23,-.40 e.17,-.42 e.135,-.10 Ce.13,.0 e.10,.06 e.03,.08 Z', c);
      f('Me-.05,.08 Ce-.13,.06 e-.15,.0 e-.16,-.08 Ce-.20,-.45 h-.27,-.30 h-.235,-.68 Lh.02,-.74 Ch.10,-.40 e.17,-.55 e.15,-.38 Ce.05,-.30 e.0,-.15 e.045,.075 Z', '#c9743c');
      f('Me-.02,.0 Ce-.08,-.36 h-.10,-.30 h-.10,-.68 Me.09,-.36 Ce.02,-.55 h.0,-.40 h-.02,-.70', null, '#a4572a', .014); f('Mh.10,-.76 Lh.11,-.40 Mh.17,-.77 Lh.16,-.48', null, '#d3c5a8', .014);
      f('Mt-.05,-.01 Ct.0,-.02 t.05,-.015 t.10,-.035 Ct.125,-.10 t.09,-.20 t.05,-.215 Ct.0,-.19 t-.05,-.11 t-.05,-.01 Z', '#a5a09b'); f('Mt.05,-.045 Ct.07,-.052 t.09,-.052 t.105,-.045', null, '#7d7873', .012);
    }
    if (qui === 'galilee') {
      f('Me-.05,.075 Ce-.12,.06 e-.14,.0 e-.15,-.08 Ce-.19,-.45 h-.25,-.40 h-.23,-.81 Lh.22,-.81 Ch.23,-.40 e.17,-.42 e.135,-.10 Ce.13,.0 e.10,.06 e.03,.08 Z', c);
      f('Mh.06,-.80 Ch.07,-.40 e.08,-.40 e.085,.0', null, '#5d5378', .016); f('Mh-.10,-.80 Ch-.11,-.50 h-.06,-.20 h-.05,-.05', null, '#2b243d', .016); for (let i = 0; i < 6; i++) rond('e', .108 - i * .002, -.08 - i * .085, .010, '#d9b45a');
      f('Me-.09,.075 Ce-.04,.03 e.06,.01 e.135,.03 Ce.13,.08 e.06,.12 e.0,.12 Ce-.05,.12 e-.09,.11 e-.09,.075 Z', '#f7f4ec', '#cfc8b8', .008);
      f('Mt-.055,.0 Ct.0,-.02 t.04,-.02 t.105,-.035 Ct.13,-.09 t.11,-.19 t.055,-.215 Ct-.01,-.19 t-.065,-.11 t-.055,.0 Z', '#9a6a48'); f('Mt.05,-.042 Ct.075,-.050 t.095,-.050 t.113,-.042', null, '#6f4529', .013);
    }
    if (qui === 'newton') {
      f('Me-.05,.075 Ce-.12,.06 e-.14,.0 e-.15,-.08 Ce-.18,-.45 h-.20,-.12 h-.26,-.42 Lh.04,-.46 Ch.06,-.15 e.05,-.36 e.06,.06 Z', c); f('Me.03,.08 Ce.10,.05 e.13,.0 e.14,-.10 Ce.17,-.40 h.18,-.10 h.21,-.40 Lh.05,-.45 Ch.07,-.15 e.05,-.36 e.03,.08 Z', sombre(c, .18));
      for (let i = 0; i < 5; i++) rond('e', .04 - i * .004, -.14 - i * .10, .012, '#e2c069'); f('Mh-.15,-.22 l.11 -.02', null, '#5a2519', .016);
      f('Me.02,.11 Ce.08,.10 e.12,.07 e.13,.03 Ce.17,-.02 e.13,-.06 e.155,-.10 Ce.11,-.12 e.06,-.09 e.04,-.06 Ce.06,-.02 e.02,.03 e.02,.11 Z', '#f7f4ec', '#d8d1c1', .008);
      f('Mt.035,.112 Ct-.07,.16 t-.17,.08 t-.165,-.03 Ct-.20,-.10 t-.20,-.18 t-.165,-.25 Ct-.11,-.29 t-.02,-.27 t.0,-.20 Ct-.02,-.13 t-.015,-.07 t.012,-.02 Ct.02,.03 t.03,.07 t.055,.09 Z', I.cheveux);
      f('Mt-.10,.06 Ct-.14,-.02 t-.09,-.08 t-.13,-.15 Ct-.15,-.20 t-.11,-.22 t-.11,-.25 Mt-.04,.07 Ct-.08,.0 t-.03,-.06 t-.07,-.13 Ct-.09,-.18 t-.05,-.20 t-.05,-.24', null, sombre(I.cheveux, .2), .012);
    }
    if (qui === 'emilie') {
      f('Me.0,.09 Ce.05,.07 e.12,.0 e.13,-.06 Le.0,-.04 Z', I.peau); f('Me-.05,.075 Ce-.11,.06 e-.13,.0 e-.125,-.08 Ce-.12,-.25 h-.13,.25 h-.11,.13 Lh.10,.13 Ch.11,.25 e.16,-.22 e.145,-.10 Ce.14,-.07 e.10,-.05 e.0,-.0 Ce-.02,.03 e-.03,.06 e-.05,.075 Z', c);
      f('Mh-.11,.14 Ch-.30,.06 h-.46,-.42 h-.50,-.88 Ch-.2,-.93 h.2,-.93 h.46,-.88 Ch.42,-.42 h.28,.04 h.10,.14 Z', c); f('Mh.06,.13 Ch.20,-.1 h.28,-.42 h.29,-.90 Lh.46,-.88 Ch.42,-.42 h.28,.04 h.10,.14 Z', '#f2e3cf');
      f('Mh-.06,.10 Ch-.16,-.15 h-.24,-.42 h-.27,-.88 Mh.0,.10 Ch.0,-.2 h-.02,-.50 h-.03,-.89', null, sombre(c, .22), .014); f('Mh.17,-.05 Ch.26,-.3 h.33,-.6 h.35,-.87', null, '#d6c4a8', .014); f('Mh-.49,-.84 Ch-.2,-.88 h.1,-.88 h.285,-.85', null, '#f2e3cf', .03);
      f('Me-.01,.02 Ce.05,-.03 e.10,-.055 e.145,-.10', null, '#f7f0e2', .030);
      f('Mt.042,.10 Ct.06,.20 t-.10,.22 t-.125,.08 Ct-.14,-.02 t-.10,-.06 t-.07,-.07 Ct-.05,-.01 t-.02,.04 t.042,.10 Z', I.cheveux); f('Mt-.10,-.05 Ct-.15,-.10 t-.10,-.15 t-.13,-.20', null, I.cheveux, .04); f('Mt-.05,.155 l-.05 .03 m.05 -.03 l-.058 -.018', null, '#c9187a', .022); f('Mt-.03,-.135 Lt.055,-.14', null, '#c9187a', .02);
    }
  };
  return Dc.perso(x, y, z, { ...I, ...o, dans });
};
/* ---- two ramps joined by a small round bottom, and the ball that rolls on them, in metres. h = height of the start, a1 and a2 = slopes in degrees, mu = rolling friction, r = radius of the bottom. The centre of a full ball that rolls has the acceleration 5/7 g (sin - mu cos) going down, and 5/7 g (sin + mu cos) against the motion going up. Every pass is worked out with the exact formulas, and the ball comes back as long as the slope pulls it.
   Gives { l1, la, creux: the lowest point, bout and duree: the first time that it stops, P(s): the place, f(s): the slope, S(t): [s, v] } ---- */
const GA_PISTES = new Map;
const GApiste = (h, a1, a2, mu = 0, r = .1) => {
  const cle = [h, a1, a2, mu, r].join(); let Q = GA_PISTES.get(cle); if (Q) return Q;
  const A = a1 * Math.PI / 180, B = a2 * Math.PI / 180, G = 5 / 7 * 9.8, [sA, cA, sB, cB] = [Math.sin(A), Math.cos(A), Math.sin(B), Math.cos(B)], x1 = -r * sA, y1 = r * (1 - cA), x2 = r * sB, y2 = r * (1 - cB), l1 = (h - y1) / sA, la = r * (A + B), fr = mu * (x2 - x1);
  const f = s => s < l1 ? -A : s < l1 + la ? -A + (s - l1) / r : B, P = s => s < l1 ? [x1 - (l1 - s) * cA, y1 + (l1 - s) * sA] : s < l1 + la ? [r * Math.sin(f(s)), r * (1 - Math.cos(f(s)))] : [x2 + (s - l1 - la) * cB, y2 + (s - l1 - la) * sB];
  const T = []; let t = 0, s = 0, v = 0, sens = 1, bout = null, duree = Infinity, sans = 0;
  /* rolls l metres with the acceleration a along the motion; false when it stops before the end */
  const va = (a, l) => { const w = v * v + 2 * a * l; T.push([t, s, sens * v, sens * a]); if (w <= 0) { s += sens * v * v / Math.max(1e-9, -2 * a); t += v / Math.max(1e-9, -a); v = 0; return false; } const u = Math.sqrt(w); s += sens * l; t += 2 * l / Math.max(1e-9, u + v); v = u; return true; };
  for (let n = 0; n < 60 && t < 90; n++) {
    if (sens > 0) { if (!va(G * (sA - mu * cA), l1 - s) || !va(-G * (y2 - y1 + fr) / la, la)) break; if (sB + mu * cB < 1e-9) { T.push([t, s, v, 0]); sans = 1; bout = Infinity; break; } va(-G * (sB + mu * cB), 1e6); if (bout == null) { bout = s; duree = t; } if (sB <= mu * cB) break; }
    else { if (!va(G * (sB - mu * cB), s - l1 - la) || !va(-G * (y1 - y2 + fr) / la, la)) break; va(-G * (sA + mu * cA), 1e6); if (sA <= mu * cA) break; }
    sens = -sens;
  }
  if (!sans) T.push([t, s, 0, 0]); if (bout == null) { bout = s; duree = t; }
  Q = { l1, la, h, a2, sans, bout, duree, P, f, creux: l1 + r * A, S: q => { if (q <= 0) return [0, 0]; let i = T.length - 1; while (i > 0 && T[i][0] > q) i--; const [a, b, c, e] = T[i], u = q - a; return [b + c * u + e * u * u / 2, c + e * u]; } };
  GA_PISTES.set(cle, Q); return Q;
};
/* draws them. Q is the path of the CENTRE of the ball, so that its height is the same thing everywhere: the wood is one radius below. (x, y) = the lowest point of that path, z = units for one metre, r = radius of the ball in units, o.fin = metres kept on the second ramp, sol = height of the ground. Gives back the place on the wood at s metres */
const GArampes = (Q, x, y, z, r, sol, o = {}) => {
  const al = o.al ?? 1, w = .075 * z, fin = Q.l1 + Q.la + (o.fin ?? 3), B = (s, e = 0) => { const [a, b] = Q.P(s), p = Q.f(s), d = r + e; return [x + a * z + Math.sin(p) * d, y + b * z - Math.cos(p) * d]; }; if (al < .01) return B;
  const S = [-.16, ...Array.from({ length: 8 }, (_, i) => Q.l1 * (i + 1) / 8), ...Array.from({ length: 14 }, (_, i) => Q.l1 + Q.la * (i + 1) / 14), ...Array.from({ length: 8 }, (_, i) => Q.l1 + Q.la + (fin - Q.l1 - Q.la) * (i + 1) / 8)];
  const pied = s => { const [X, Y] = B(s, w); if (Y - sol < .12) return; D.ligne([[X, Y], [X, sol]], '#8a5a34', .16, al); D.ligne([[X - .035, Y], [X - .035, sol + .05]], '#b07a48', .05, al); D.plaque(X, sol + .05, .5, .12, '#7a4c2a', al, .03); };
  pied(.04); pied(Q.l1 * .60); for (const q of o.pieds || [.35, .68, .97]) pied(Q.l1 + Q.la + (fin - Q.l1 - Q.la) * q);
  D.ligne(S.map(s => B(s, w * .60)), '#8a5a34', w * 1.1, al); D.ligne(S.map(s => B(s, w * .36)), '#c98f58', w * .62, al); D.ligne(S.map(s => B(s, .025)), '#f0cf9f', .06, al); return B;
};
/* the bronze ball, turned by the angle q; then the same ball s metres along the path Q */
const GAboule = (x, y, r, q = 0, al = 1) => { D.ball('#c98a3c', x, y, r, al); if (r * D.u > 6) for (const k of [0, Math.PI]) D.ball_([x + Math.cos(q + k) * r * .55, y + Math.sin(q + k) * r * .55], r * .12, '#7a4a16', al * .55); };
const GAbille = (Q, x, y, z, s, r, al = 1) => { const [a, b] = Q.P(s), X = x + a * z, Y = y + b * z; GAboule(X, Y, r, -s * z / r, al); return [X, Y]; };
/* the rooms: a wall (Italy, England, France), arched windows over the hills [x, y, w, h], a floor of boards */
const GAcypres = (x, y, h, al = 1) => Dc.plume(x, y, h, { al }, (g, p) => { p('M-.02 0 H.02 V.12 H-.02 Z', '#6b4a32'); p('M0 1 C.09 .78 .13 .42 .10 .2 C.07 .08 -.07 .08 -.10 .2 C-.13 .42 -.09 .78 0 1 Z', ['#4f7f56', '#2f5a3e', 1, .1]); p('M0 1 C.09 .78 .13 .42 .10 .2 C.08 .12 .04 .10 .0 .10 C.05 .4 .04 .8 0 1 Z', 'rgba(10,40,30,.18)'); });
const GAfenetre = (x, y, w, h, al = 1) => { if (al < .01) return; const g = D.g, R = w / 2, trace = e => { g.beginPath(); g.moveTo(D.X(x - R - e), D.Y(y - e * .4)); g.lineTo(D.X(x - R - e), D.Y(y + h - R)); g.arc(D.X(x), D.Y(y + h - R), (R + e) * D.u, Math.PI, 0); g.lineTo(D.X(x + R + e), D.Y(y - e * .4)); g.closePath(); }; D.groupe(al, () => { const g = D.g; g.fillStyle = '#c9ae84'; g.beginPath(); g.moveTo(D.X(x - R - .22), D.Y(y - .1)); g.lineTo(D.X(x - R - .22), D.Y(y + h - R)); g.arc(D.X(x), D.Y(y + h - R), (R + .22) * D.u, Math.PI, 0); g.lineTo(D.X(x + R + .22), D.Y(y - .1)); g.closePath(); g.fill();
    g.save(); g.beginPath(); g.moveTo(D.X(x - R), D.Y(y)); g.lineTo(D.X(x - R), D.Y(y + h - R)); g.arc(D.X(x), D.Y(y + h - R), R * D.u, Math.PI, 0); g.lineTo(D.X(x + R), D.Y(y)); g.closePath(); g.clip(); const q = g.createLinearGradient(0, D.Y(y + h), 0, D.Y(y)); q.addColorStop(0, '#a9d3f7'); q.addColorStop(1, '#f3f8ff'); g.fillStyle = q; g.fillRect(D.X(x - R), D.Y(y + h), w * D.u, h * D.u);
    D.ligne([[x - R, y], [x - R, y + h * .30], [x - R * .3, y + h * .40], [x + R * .4, y + h * .27], [x + R, y + h * .36], [x + R, y]], '#a9c58a', 0, 1, { ferme: 1, plein: '#a9c58a' }); D.ligne([[x - R, y], [x - R, y + h * .16], [x, y + h * .24], [x + R, y + h * .15], [x + R, y]], '#86ab69', 0, 1, { ferme: 1, plein: '#86ab69' }); GAcypres(x - R * .52, y + h * .16, h * .42); GAcypres(x - R * .22, y + h * .20, h * .33); GAcypres(x + R * .62, y + h * .15, h * .37); g.restore(); D.ligne([[x, y], [x, y + h]], '#8a5a34', .09, 1); D.ligne([[x - R, y + h * .46], [x + R, y + h * .46]], '#8a5a34', .09, 1); D.plaque(x, y - .12, w + .8, .22, '#b7986b', 1, .03); }); };
const GA_MURS = { italie: ['#efe0c4', '#e3d0ae', '#c9ae84'], angleterre: ['#dbe5d3', '#cddac3', '#8f7a55'], france: ['#dde8f3', '#c6d6e7', '#c8a95f'] };
const GAchambre = (sol, al, fen = [], ou = 'italie') => {
  const b = D.bords, [m, q, p] = GA_MURS[ou], w = b.r - b.l + .4, x = (b.l + b.r) / 2; if (al < .01) return; D.plaque(x, (b.h + sol) / 2, w, b.h - sol + .2, m, al, 0);
  if (ou === 'italie') for (let i = 0; i < 26; i++) D.plaque(L(-12, 12, hasard(i + 3)), L(sol + .8, Math.max(b.h, 4.2), hasard(i + 47)), .7 + .5 * hasard(i), .10, q, al, .05);
  if (ou === 'angleterre') for (let X = Math.floor(b.l) - .2; X < b.r; X += .9) D.plaque(X, (b.h + sol) / 2, .34, b.h - sol + .2, q, al, 0);
  if (ou === 'france') for (let i = Math.floor(b.l / 4.4) - 1; i * 4.4 < b.r + 4; i++) for (const [e, c] of [[.45, q], [.62, '#eef4fa']]) D.ligne([[i * 4.4 + e, sol + 1.0 + e], [i * 4.4 + 4.4 - e, sol + 1.0 + e], [i * 4.4 + 4.4 - e, b.h + .5], [i * 4.4 + e, b.h + .5]], c, .07, al, { ferme: 1 });
  D.plaque(x, sol + (ou === 'france' ? .5 : .22), w, ou === 'france' ? 1.0 : .44, ou === 'france' ? '#cfdcea' : p, al, 0); if (ou === 'france') D.plaque(x, sol + 1.0, w, .10, p, al, 0); for (const f of fen) GAfenetre(...f, al); Dc.sol(sol, 'bois', al);
};
/* the water clock: a bucket on a stand, a thin jet, a glass on a stool. (x, y) = the ground under the jet, n = part of the glass filled (null: the glass has been taken away), coule = 1: the water runs, t moves it */
const GAeau = (x, y, z, n, coule, t = 0, al = 1) => Dc.plume(x, y, z, { al }, (g, p) => {
  p('M-.72 0 H-.64 L-.62 1.06 H-.70 Z M-.22 0 H-.14 L-.16 1.06 H-.24 Z M-.68 .42 H-.18 V.48 H-.68 Z', '#8a5a34'); p('M-.80 1.04 H-.06 V1.12 H-.80 Z', '#a06a3c');
  p('M-.70 1.12 H-.16 L-.10 1.62 H-.76 Z', ['#c48a55', '#9a6236', 1.62, 1.12]); p('M-.59 1.12 L-.62 1.62 M-.43 1.12 V1.62 M-.27 1.12 L-.24 1.62', null, '#80502b', .014); p('M-.715 1.22 H-.145 M-.745 1.50 H-.115', null, '#59607a', .035); g.fillStyle = '#7ec0ea'; g.beginPath(); g.ellipse(-.43, 1.61, .325, .045, 0, 0, 7); g.fill(); g.strokeStyle = '#7a4a28'; g.lineWidth = .022; g.stroke();
  p('M-.16 1.17 H.02 V1.13 H-.16 Z', '#b9852f'); p('M-.02 1.17 H.03 V1.10 H-.02 Z', '#8f651f');
  p('M-.20 0 H-.14 L-.12 .30 H-.18 Z M.20 0 H.14 L.12 .30 H.18 Z', '#8a5a34'); p('M-.24 .29 H.24 V.36 H-.24 Z', '#a06a3c');
  if (n == null) return;
  const b = .39, H = .42, h = H * .94 * cl(n); if (coule) p(`M-.006 1.10 L-.009 ${b + h} H.013 L.010 1.10 Z`, '#5aa9e0');
  if (h > .004) p(`M-.115 ${b} H.115 L${.115 + .03 * h / H} ${b + h} H${-.115 - .03 * h / H} Z`, ['#8fcdf2', '#4a9bd8', b + h, b]); if (coule) for (let i = 0; i < 3; i++) { const k = mod(t * 2.2 + i / 3, 1); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = .008; g.beginPath(); g.ellipse(0, b + h, .02 + .08 * k, .004 + .012 * k, 0, 0, 7); g.stroke(); }
  p(`M-.155 ${b + H} L-.12 .365 H.12 L.155 ${b + H}`, 'rgba(214,236,250,.30)', '#7d93ad', .016); p(`M-.105 ${b + H - .04} L-.085 .42`, null, 'rgba(255,255,255,.85)', .018);
});
/* a balance with two pans. (x, y) = its foot, k = how much the left side goes down (-1 to 1), eau = part of the glass on the left pan (or null), poids = brass weights on the right pan */
const GAbalance = (x, y, z, k, eau, poids, al = 1) => Dc.plume(x, y, z, { al }, (g, p) => {
  const a = .16 * k, C = [0, 1.02], l = .46, G = [C[0] - l * Math.cos(a), C[1] - l * Math.sin(a)], R = [C[0] + l * Math.cos(a), C[1] + l * Math.sin(a)];
  p('M-.26 0 H.26 V.06 H-.26 Z', '#8f651f'); p('M-.035 .06 L-.022 1.02 H.022 L.035 .06 Z', ['#e2bd5d', '#a87b2a', 1, 0]); g.fillStyle = '#8f651f'; g.beginPath(); g.arc(0, 1.05, .05, 0, 7); g.fill(); p(`M${G} L${C} L${R}`, null, '#b98a34', .045); p(`M${G} L${C} L${R}`, null, '#e9cd84', .014);
  for (const [q, gauche] of [[G, 1], [R, 0]]) { const Y = q[1] - .52; p(`M${q} L${q[0] - .17} ${Y} M${q} L${q[0] + .17} ${Y}`, null, '#7a6a4a', .012); if (gauche && eau != null) { p(`M${q[0] - .09} ${Y + .02} H${q[0] + .09} L${q[0] + .092 + .02 * eau} ${Y + .02 + .30 * eau} H${q[0] - .092 - .02 * eau} Z`, '#5fb0e2'); p(`M${q[0] - .115} ${Y + .34} L${q[0] - .09} ${Y + .015} H${q[0] + .09} L${q[0] + .115} ${Y + .34}`, 'rgba(214,236,250,.3)', '#7d93ad', .014); } if (!gauche) for (let i = 0; i < poids; i++) { const X = q[0] - .08 + (i % 2) * .15, Z = Y + .015 + Math.floor(i / 2) * .10; p(`M${X - .06} ${Z} H${X + .06} V${Z + .095} H${X - .06} Z M${X - .018} ${Z + .095} H${X + .018} V${Z + .12} H${X - .018} Z`, ['#e9c564', '#a87b2a', Z + .1, Z]); } p(`M${q[0] - .19} ${Y + .01} C${q[0] - .12} ${Y - .06} ${q[0] + .12} ${Y - .06} ${q[0] + .19} ${Y + .01} Z`, ['#e2bd5d', '#a87b2a', Y, Y - .06]); }
});

/* a leather book; (x, y) = its middle, h = its height in units */
const GAlivre = (x, y, h, titre, an, al = 1) => { if (al < .01) return; Dc.plume(x, y, h, { al }, (g, p) => { p('M-.38 -.5 H.36 C.39 -.5 .40 -.48 .40 -.46 V.46 C.40 .48 .39 .5 .36 .5 H-.38 Z', ['#8a3b2a', '#5f2419', .5, -.5]); p('M-.38 -.5 H-.30 V.5 H-.38 C-.41 .5 -.41 -.5 -.38 -.5 Z', '#48190f'); p('M-.24 -.43 H.34 V.43 H-.24 Z', null, '#e2bd5d', .012); p('M-.20 -.39 H.30 V.39 H-.20 Z', null, '#c99a3c', .005); p('M.395 -.44 H.42 V.44 H.395 Z', '#f3e8cf'); for (const Y of [-.32, -.1, .12, .34]) p(`M-.40 ${Y} H-.30`, null, '#c99a3c', .012); }); D.big(titre, x + .05 * h, y + .13 * h, h * .098, al, { c: '#f4d98d', w: 750, note: false }); D.big(an, x + .05 * h, y - .20 * h, h * .13, al, { c: '#f4d98d', w: 700, note: false }); };
/* a box of clay cut open: x = middle, y = top of the clay, w x h, trous = [[place, depth, radius of the ball], ...]. GAtrou = the hole of a ball that has gone down by p */
const GAargile = (x, y, w, h, al = 1, trous = []) => { D.plaque(x, y - h / 2 - .06, w + .30, h + .16, '#8a5a34', al, .06); D.plaque(x, y - h / 2, w, h, '#b9805a', al, .02); D.ligne([[x - w / 2 + .05, y - .03], [x + w / 2 - .05, y - .03]], '#d39d76', .06, al); for (let i = 0; i < 26; i++) { const X = (hasard(i + 5) - .5) * (w - .25); D.ball_([x + X, y - .12 - hasard(i + 31) * (h - .22)], .02 + .02 * hasard(i), i % 2 ? '#a26d49' : '#cc9570', al); } for (const [d, p, r] of trous) { GAtrou(x + d, y, p, r, al); D.ball('#8f8a93', x + d, y - p + r, r, al); } };
const GAtrou = (x, y, p, r, al = 1) => { if (p <= .01) return; const f = Math.max(0, p - r), P = [[x - r, y + .01], [x - r, y - f]]; if (p > r) for (let i = 1; i < 12; i++) { const a = Math.PI + i * Math.PI / 12; P.push([x + r * Math.cos(a), y - f + r * Math.sin(a)]); } else P.splice(0, 2, [x - Math.sqrt(2 * p * r - p * p), y + .01], [x, y - p]); P.push(p > r ? [x + r, y - f] : [x + Math.sqrt(2 * p * r - p * p), y + .01], [x + (p > r ? r : 0), y + .01]); D.ligne(P, '#7d4d30', 0, al, { ferme: 1, plein: '#7d4d30' }); for (const s of [-1, 1]) D.ligne([[x + s * r, y], [x + s * r * 1.25, y + Math.min(.13, .05 + p * .06)], [x + s * r * 1.9, y]], '#c58b63', .02, al, { ferme: 1, plein: '#c58b63' }); };
/* an apple, r = its radius */
const GApomme = (x, y, r, al = 1) => Dc.plume(x, y, r, { al }, (g, p) => { p('M0 .72 C-.35 1.02 -1.02 .82 -1.0 .06 C-.98 -.62 -.5 -1.02 -.18 -.92 C-.06 -.88 .06 -.88 .18 -.92 C.5 -1.02 .98 -.62 1.0 .06 C1.02 .82 .35 1.02 0 .72 Z', ['#e8483c', '#a81f22', .9, -.9]); p('M-.62 .55 C-.8 .3 -.8 0 -.72 -.2', null, 'rgba(255,255,255,.55)', .14); p('M0 .70 C.02 .95 .08 1.1 .18 1.22', null, '#6b4226', .13); p('M.10 1.0 C.30 1.30 .62 1.32 .80 1.16 C.60 .96 .30 .88 .10 1.0 Z', '#4f9c46'); });

/* ---- small things ---- */
const GA_FONDS = { aristote: '#cfe3f8', galilee: '#f3dfb6', newton: '#cfe3c6', emilie: '#f6d3df' };
/* a round portrait of one of the four people; sens = -1 looks to the left */
const GAmed = (qui, x, y, r, al = 1, sens = 1) => D.groupe(al, () => { D.ball_([x, y], r + .1, '#ffffff', 1); D.ball_([x, y], r, GA_FONDS[qui], 1); D.coupe(() => { const g = D.g; g.beginPath(); g.arc(D.X(x), D.Y(y), r * D.u, 0, 7); }, () => GAgens(qui, x - sens * .06 * r, y - 4.62 * r, 3 * r, { sens, ombre: 0, pose: { t: 0, te: 0, b1: [-6, 4], b2: [-6, 4] } })); });
const GAcoche = (x, y, r, al = 1) => { D.ball_([x, y], r + .08, '#ffffff', al); D.ball_([x, y], r, '#12884f', al); D.ligne([[x - r * .46, y], [x - r * .10, y - r * .36], [x + r * .50, y + r * .38]], '#ffffff', r * .24, al); };
/* what someone says: vers = near the mouth */
const GAbulle = (s, x, y, vers, al, size) => { if (al < .01) return; const d = Math.hypot(vers[0] - x, vers[1] - y), n = [-(vers[1] - y) / d * .4, (vers[0] - x) / d * .4]; D.ligne([[x + n[0], y + n[1]], vers, [x - n[0], y - n[1]]], '#ffffff', .02, al, { ferme: 1, plein: '#ffffff' }); Dc.lab(s, x, y, al, '#ffffff', size); };
/* the boards of a rink behind the ice */
const GApatinoire = (w, h, sol) => { D.plaque(0, 0, w + 1, h + 1, '#d5e2f0', 1, 0); for (let X = -w / 2 + .9; X < w / 2; X += 2.1) D.ligne([[X, sol + 1], [X, h / 2 + .2]], '#c2d1e2', .07, 1); D.plaque(0, sol + .50, w + 1, 1.0, '#f8fafd', 1, 0); D.plaque(0, sol + 1.0, w + 1, .11, '#cf3a42', 1, 0); D.plaque(0, sol + .11, w + 1, .22, '#f2c53d', 1, 0); Dc.sol(sol, 'glace'); };
/* a hockey puck seen from the side, w units wide, lying on (x, y) */
const GArondelle = (x, y, w, al = 1) => Dc.plume(x, y, w, { al }, (g, p) => { p('M-.45 0 H.45 C.49 0 .5 .02 .5 .06 V.27 C.5 .31 .49 .33 .45 .33 H-.45 C-.49 .33 -.5 .31 -.5 .27 V.06 C-.5 .02 -.49 0 -.45 0 Z', ['#4a4e63', '#171823', .33, 0]); p('M-.43 .295 H.43', null, '#8a90a6', .03); });
/* a child on a toboggan, 1.4 m long */
const GAluge = (x, y, z, al = 1) => { Dc.ombre(x, y, 1.5 * z, al); Dc.perso(x - .22 * z, y, z, { qui: 3, h: 1.25, coiffure: 'tuque', cheveux: '#e23b2e', haut: '#1f7a8c', bas: '#38405e', pied: '#2b2b36', manches: 1, ombre: 0, al, hanche: [0, .21], pose: { t: -8, te: 6 }, mains: [[.44, .50], [.46, .47]], pieds: [[.52, .10], [.56, .10]] });
  Dc.plume(x, y, z, { al }, (g, p) => { p('M-.70 .055 H.44 C.68 .055 .80 .18 .74 .33 C.70 .42 .58 .41 .57 .32', null, '#a56c3c', .062); p('M-.70 .075 H.44 C.64 .08 .74 .18 .70 .30', null, '#e0b27a', .02); for (const X of [-.60, -.12, .30]) p(`M${X} .105 h.07`, null, '#7a4a2a', .045); p('M.66 .395 C.50 .50 .36 .50 .22 .49', null, '#c0302a', .02); }); };
/* a drinking glass, h units high, n = part filled */
const GAverre = (x, y, h, n, al = 1) => Dc.plume(x, y, h, { al }, (g, p) => { if (n > .01) p(`M-.25 .05 H.25 L${.25 + .08 * n} ${.05 + .92 * n} H${-.25 - .08 * n} Z`, ['#8fcdf2', '#4a9bd8', 1, 0]); p('M-.34 1 L-.26 .03 H.26 L.34 1', 'rgba(214,236,250,.30)', '#7d93ad', .05); });
/* the straight gentle ramp: the centre of the ball starts at (x, y); a = slope in radians, l = length in metres, r = radius of the ball in units. Gives back P(s, d) = the place at s metres from the start, d units above the path of the centre */
const GApente = (x, y, z, a, l, r, sol, o = {}) => {
  const al = o.al ?? 1, c = Math.cos(a), i = Math.sin(a), P = (s, d = 0) => [x + s * z * c + d * i, y - s * z * i + d * c], w = .15, B = [P(-.14, -r), P(l, -r)]; if (al < .01) return P;
  for (const s of [.02, l * .5, l - .12]) { const [X, Y] = P(s, -r - w); D.ligne([[X, Y], [X, sol]], '#8a5a34', .16, al); D.ligne([[X - .035, Y], [X - .035, sol + .05]], '#b07a48', .05, al); D.plaque(X, sol + .05, .5, .12, '#7a4c2a', al, .03); }
  const D_ = d => B.map(([X, Y]) => [X + d * i, Y + d * c]); D.ligne(D_(-.13), '#8a5a34', .24, al); D.ligne(D_(-.08), '#c98f58', .14, al); D.ligne(D_(-.02), '#f0cf9f', .05, al); const [X, Y] = P(l, -r + .02); D.plaque(X + .02, Y + .12, .16, .46, '#8a5a34', al, .03); return P;
};
/* a tall tree full of apples; h = its height in units */
const GApommier = (x, y, h, al = 1) => { Dc.arbre(x, y, 1, { h, al, c: '#5da34d' }); for (const [a, b] of [[-.27, .56], [-.12, .47], [.06, .42], [.25, .50], [.31, .62], [-.03, .62], [.13, .60], [-.20, .72], [.02, .80], [.19, .78], [-.08, .92]]) GApomme(x + a * h, y + b * h, .125, al); };

const PLANCHES = {
  /* four people on the line of time, for the exercise */
  epoques(d) {
    Dc.sur(d, () => {
      const sol = -2.35, z = 2.55, b = D.bords; D.plaque(0, (b.h + sol) / 2, b.r - b.l + 1, b.h - sol + .2, '#edf2fb', 1, 0); D.plaque(0, sol - 1.6, b.r - b.l + 1, 3.2, '#dbe4f3', 1, 0);
      D.ligne([[-8.8, -3.05], [8.8, -3.05]], '#8b93ad', .10, 1); [[-7.0, 'vers −350', 'about 350 BCE'], [-1.9, 'vers 1600', 'about 1600'], [3.1, '1687', '1687'], [7.0, '1759', '1759']].forEach(([X, f, e]) => { D.ball_([X, -3.05], .16, INK, 1); D.big(Dc.tr(f, e), X, -3.58, .44, 1, { w: 700 }); });
      GAgens('aristote', -7.4, sol, z, { pose: { t: 0, te: 0, b1: [30, 100], b2: [-4, 8] } }); Dc.plume(-5.6, sol, 1.5, {}, (g, p) => GAjarre(p, 0, 0, 1.0));
      const P = GApente(-2.5, -.55, 1.6, .16, 1.25, .2, sol); GAgens('galilee', -3.6, sol, z, { pose: { t: 4, te: 6, b1: [64, 92], b2: [-4, 8] } }); GAboule(...P(.42), .2, .6); GAeau(1.05, sol, 1.75, .6, 1, .3);
      GAgens('newton', 3.0, sol, z, { pose: { t: 0, te: 6, b1: [40, 112], b2: [-4, 8] } }); GApomme(4.28, sol + 1.55 * z, .26);
      GAgens('emilie', 6.2, sol, z, { pose: { t: 0, te: 4, b1: [36, 88], b2: [28, 80] } }); GAargile(8.05, sol + .95, 1.15, .82, 1, [[0, .5, .17]]);
    });
  }
};

function creerFilm({ at, SC, _, LG }) {
  const { vu, scn, lab, C, P } = Dc, mot = (...a) => Dc.mot(...a), ROUGE = '#b8322a', VERT = '#0b6b3c';
  /* what every step begins with: the shape of the picture, its opacity, the moments. k = 0 before a word, 1 after */
  const sc = (n, t) => { const s = SC[n], T = (i, m) => at(n, i, m); return { v: D.v, al: scn(t, s.t0), T, k: (i, m, d = .3) => seg(t, T(i, m) - d, T(i, m) + .2), b: i => s.beats[i].t0 }; };
  /* Galileo's two ramps, the same in steps 2 and 3: the ball starts 1 m above its lowest point */
  const atelier = v => { const z = v ? 1.4 : 2.7, sol = v ? -3.3 : -3.5, r = v ? .25 : .36, y0 = sol + .30 * z + r; return { z, sol, r, y0, H: y0 + z, x0: v ? -2.05 : -4.3, fen: v ? [[-2.9, 1.0, 2.5, 3.5], [2.7, 1.0, 2.5, 3.5]] : [[-.6, 1.25, 2.3, 2.75], [5.0, 1.25, 2.3, 2.75]] }; };
  const lache = (v, x0, sol, z, q, o = {}) => GAgens('galilee', x0 - 1.57 * z - (v ? .70 : 1.42), sol, z, { ...o, pose: { t: 5, te: 4, b1: [L(74, 20, q), L(94, 46, q)], b2: [-4, 6] } });
  /* the country seen from a moving camera, dx metres further */
  const campagne = (dx, sol, z) => { const b = D.bords; Dc.ciel('jour'); Dc.nuage(mod(6 - dx * .12, 26) - 13, b.h - 1.3, 2.4, .9); Dc.nuage(mod(-5 - dx * .12, 26) - 13, b.h - 2.2, 1.8, .7); Dc.collines(sol, 2.4, 1, { dx: dx * 2.2, c: '#c3d8a2', c2: '#a9c587' }); const f = dx * z * .45; for (let i = Math.floor((f + b.l) / 3.1) - 1; i * 3.1 - f < b.r + 1; i++) GAcypres(i * 3.1 + 1.7 * hasard(i + 50) - f, sol, 2.2 + 1.1 * hasard(i + 8)); Dc.sol(sol, 'herbe', 1, { dx: dx * z }); };
  const numero = (n, x, y, s, al = 1) => { D.ball_([x, y], s * .74, INK, al); D.big(String(n), x, y, s, al, { c: '#fff', w: 750, note: false }); };

  return {
    0(t) {
      const { v, al, T, b } = sc(0, t), z = v ? 1.9 : 2.05, sol = v ? -3.7 : -3.15, dec = .3, tl = T(0, 'lache') + .1, xs = v ? .7 : 1.0, W = .85 * z, u = cl((t - tl) / dec), q = seg(t, tl + .05, tl + .7), f = seg(t, b(1), b(1) + .5);
      /* pushed at 1 m/s, then stopped by friction in 0.3 s */
      const xc = xs - z * (t < tl ? tl - t + dec / 2 : dec / 2 * (1 - u) ** 2), xp = xs - z * (Math.max(0, tl - t) + dec / 2) - W / 2 - .60 * z, m = Dc.poses('marche', -Math.max(0, tl - t) / 1.15);
      Dc.ciel('jour', al); Dc.nuage(v ? -2.8 : -4.4, v ? 4.6 : 3.1, 2.6, al * .9 * (1 - f)); Dc.collines(sol, v ? 2.6 : 2.0, al); Dc.arbre(v ? -4.8 : -8.9, sol, 1, { h: v ? 6 : 5.4, al }); Dc.maison(v ? 5.2 : 8.3, sol, v ? .86 : .92, { al, c: '#f4dcb4' }); Dc.sol(sol, 'beton', al);
      const pose = { t: L(26, 1, q), te: L(-18, 10, q), j1: m.j1.map((a, i) => L(a, [3, 0][i], q)), j2: m.j2.map((a, i) => L(a, [-3, -4][i], q)), b1: [L(74, 8, q), L(88, 16, q)], b2: [L(70, -4, q), L(90, 8, q)] };
      Dc.perso(xp, sol, z, { qui: 5, pose, al, mains: q < .02 ? [[.60, 1.02], [.60, .90]] : null }); Dc.caisse(xc, sol, W, .80 * z, { al });
      if (t < tl) Dc.vec(xc + W / 2 + .12, sol + .4 * z, 1.5, 0, C.v, { al: al * seg(t, T(0, 'caisse') - .2, T(0, 'caisse') + .2), nom: 'v' });
      lab(_('elle s’arrête', 'it stops'), xc + W / 2 + (v ? 1.75 : 2.1), sol + .4 * z, al * seg(t, T(0, 'aussitot') - .4, T(0, 'aussitot')), P.blanc, v ? .5 : .56); mot('?', xc, sol + .8 * z + .85, 1.5, al * f, { c: C.F, w: 800 });
      const y = v ? 2.35 : 2.6, e = v ? 3.8 : 6.0, r = v ? .92 : 1.05, l = lin(t, b(1) + .5, T(1, 'ans') + .1); D.plaque(0, y, 2 * e + 2 * r + .8, 2 * r + 1.15, 'rgba(255,255,255,.92)', al * f, .5); D.ligne([[-e, y + .26], [L(-e, e, l), y + .26]], C.a, .16, al * f);
      GAmed('aristote', -e, y + .26, r, al * f); GAmed('galilee', e, y + .26, r, al * seg(l, .86, 1), -1); D.big(_('vers −350', 'about 350 BCE'), -e, y - r - .12, v ? .42 : .46, al * f, { w: 650 }); D.big(_('vers 1600', 'about 1600'), e, y - r - .12, v ? .42 : .46, al * seg(l, .86, 1), { w: 650 }); D.big(_('près de|2 000 ans', 'almost|2,000 years'), 0, y + (v ? 1.0 : .92), v ? .52 : .60, al * seg(t, T(1, 'ans') - .7, T(1, 'ans') - .2), { w: 750 });
    },

    1(t) {
      const { v, al, T, k, b } = sc(1, t), z = v ? 1.4 : 1.75, sol = v ? -3.7 : -3.2, q4 = seg(t, b(3) - .15, b(3) + .3), a1 = al * (1 - q4), V = 1.35, fr = .55, ts = T(1, 'arrete') + .1, u = ts - t, dist = u > fr ? V * (u - fr / 2) : u > 0 ? V * u * u / (2 * fr) : 0, xs = v ? .55 : 1.3, x = xs - dist * z, xa = v ? 4.3 : 8.3, va = cl(u / fr), dit = k(2, 'force');
      /* first near Aristotle, then the whole road */
      const e = seg(t, T(1, 'cheval') - 2, T(1, 'cheval') - .3), zo = L(v ? 1.4 : 1.5, 1, e), cx = L(v ? 1.5 : 4.0, 0, e), cy = L(sol + (v ? 3.3 : 2.25), 0, e), p = (X, Y) => [(X - cx) * zo, (Y - cy) * zo];
      if (a1 > .01) D.groupe(a1, () => {
        const xt = v ? -1.2 : -1.1, ht = v ? 1.35 : 1.45, yt = sol + (v ? 2.5 : 2.5), l = v ? 4.2 : 5.2; Dc.ciel('jour'); Dc.nuage(v ? -3 : -7, v ? 4.6 : 3.1, 2.6, .85); Dc.nuage(v ? 2.6 : 3.4, v ? 5.0 : 3.5, 1.9, .7);
        D.camera(cx, cy, zo, () => {
          D.ligne([[xt - l, sol], ...Array.from({ length: 41 }, (_, i) => { const w = i / 20 - 1, s = cl((1 - Math.abs(w)) / .58); return [xt + w * l, sol + (yt - sol) * s * s * (3 - 2 * s)]; }), [xt + l, sol]], '#dcdcab', 0, 1, { ferme: 1, plein: '#dcdcab' }); GAtemple(xt, yt - .02, ht); Dc.collines(sol, v ? 1.9 : 1.75, 1, { c: '#d3d59d', c2: '#c1c98a' });
          for (const [X, h] of v ? [[-4.9, 2.9], [2.6, 2.4]] : [[-9.6, 3.2], [4.9, 2.6], [5.9, 2.2]]) Dc.arbre(X, sol + .02, 1, { h, c: '#8aa866' }); Dc.sol(sol, 'terre');
          if (e > .5) { GAchariot(x, sol, z, -dist); GAcheval(x, sol, z, { d: -dist, k: va }); Dc.plume(x, sol, z, {}, (g, p) => p('M-1.75 .95 C-1.1 .93 -.3 1.04 .60 1.16', null, '#7a4a2a', .07)); }
          GAgens('aristote', xa, sol, z, { sens: -1, pose: { t: 2, te: 4, b1: [L(34, 58, dit), L(146, 98, dit)], b2: [-4, 8] } });
        });
      });
      const [X, Y] = p(xa, sol + 1.84 * z); D.nom(_('Aristote', 'Aristotle'), X - (v ? .9 : 1.7), Y + (v ? 1.1 : .95), [X - .05, Y + .1], { al: a1 * k(0, 'aristote') * (1 - k(1, 'arrete')), size: v ? .5 : .58, bg: P.or });
      const tire = k(1, 'cheval') * cl(va * 1.4), l = v ? 1.8 : 2.3; if (tire > .01) { Dc.vec(x + .62 * z, sol + 1.18 * z, l, 0, C.Fa, { al: a1 * tire, k: tire, w: .22 }); mot(_('force', 'force'), x + .62 * z + l * .6, sol + 1.18 * z - .5, v ? .5 : .58, a1 * tire, { c: C.Fa, w: 750 }); }
      lab(_('le chariot avance', 'the cart moves'), v ? -2.7 : -3.5, sol + (v ? 2.4 : 2.3) * z, a1 * vu(t, T(1, 'avance') - .3, T(1, 'arrete') - .1), P.vert, v ? .46 : .54); lab(_('le chariot s’arrête', 'the cart stops'), v ? -2.7 : -3.5, sol + (v ? 2.4 : 2.3) * z, a1 * seg(t, T(1, 'arrete') + .1, T(1, 'arrete') + .5), P.blanc, v ? .46 : .54);
      GAbulle(_('pas de force,|pas de mouvement', 'no force,|no motion'), v ? 1.2 : 4.7, v ? 2.3 : 2.75, [xa - .30 * z, sol + 1.60 * z], a1 * dit, v ? .52 : .60);
      /* what we see every day: three things that slow down and stop, one after the other */
      if (q4 > 0) { const W = v ? 10.8 : 6.5, H = v ? 3.62 : 7.2, fin = [b(3) + 2.7, b(3) + 3.9, T(3, 'arreter') + .15];
        [['herbe', .5, 3.4], ['neige', .6, 2.5], ['glace', .6, 5]].forEach(([s, a, m], i) => Dc.vue(v ? 0 : (i - 1) * 6.85, v ? (1 - i) * 3.85 : 0, W, H, al * q4 * seg(t, b(3) + i * .25, b(3) + .45 + i * .25), (w, h) => {
          const y = -h / 2 + (v ? .8 : 1.7), r = Math.max(0, fin[i] - t), d = .5 * a * r * r * m, X = (v ? 1.6 : .3) - d, f = a * r * 1.15;
          if (i < 2) { Dc.ciel('jour'); Dc.collines(y, v ? 1.0 : 2.0, 1, i ? { c: '#e6eef7', c2: '#d5e2ef' } : {}); if (i) for (const [q, g] of [[-.36, 2.6], [.30, 3.1], [.43, 2.3]]) Dc.sapin(q * w, y, 1, { h: g * (v ? .8 : 1.2) }); else Dc.arbre(w * .34, y, 1, { h: v ? 2.6 : 3.6 }); Dc.sol(y, s); } else GApatinoire(w, h, y);
          if (!i) Dc.balle('soccer', X, y + .44, .44, d / .44); else if (i < 2) GAluge(X, y, m); else GArondelle(X, y, 1.05); if (f > .12) Dc.vec(X + [.55, 1.95, .62][i], y + [.44, .75, .17][i], f, 0, C.v, { w: .16 });
        })); }
    },

    2(t) {
      const { v, al, T, k, b } = sc(2, t), { z, sol, r, y0, H, x0, fen } = atelier(v), b2 = b(2), b3 = b(3), t1 = T(0, 'descend') - .15, t2 = T(2, 'retrouve') - 1.65, t3 = T(3, 'raide') + .3, ba = seg(t, b3 + .05, T(3, 'raide') + .2);
      const QA = GApiste(1, 35, 25, .0298), QB = GApiste(1, 35, 25, 0), QC = GApiste(1, 35, 12, 0), QD = ba <= 0 ? QB : ba >= 1 ? QC : GApiste(1, 35, Math.round(L(25, 12, ba) * 10) / 10, 0), vit = Math.max(1, QC.duree / (SC[2].t1 - .7 - t3)), bout = Q => [x0 + Q.P(Q.bout)[0] * z, y0 + Q.P(Q.bout)[1] * z];
      GAchambre(sol, al, fen); const q = t < b2 ? seg(t, t1 - .1, t1 + .4) : t < b3 ? 1 - vu(t, b2 + .1, t2) : 1 - vu(t, b3 + .1, t3); lache(v, x0, sol, z, q, { al }); const G = [x0 - 1.57 * z - (v ? .66 : 1.38), sol + 1.82 * z]; D.nom(_('Galilée', 'Galileo'), G[0] + (v ? .9 : 1.3), G[1] + (v ? 1.25 : 1.1), [G[0], G[1] + .06], { al: al * k(0, 'galilee') * (1 - seg(t, b2 - .3, b2)), size: v ? .5 : .58, bg: P.or });
      const O = (Q, s) => { const [a, c] = Q.P(s); return [x0 + a * z, y0 + c * z]; }; if (ba > .02) D.ligne([O(QB, QB.l1 + QB.la), O(QB, QB.bout + .1)].map(([a, c]) => [a + Math.sin(25 * Math.PI / 180) * r, c - Math.cos(25 * Math.PI / 180) * r]), '#a98a62', .08, al * ba, { tirets: 1 });
      const S = GArampes(QD, x0, y0, z, r, sol, { al, fin: QD.bout - QD.l1 - QD.la + .3, pieds: ba < .5 ? [.45, .9] : [.3, .58, .82] }), h = k(1, 'presque', .8), xd = x0 - 1.57 * z; D.ligne([[xd - .5, H], [L(bout(QA)[0] + 1.5, bout(QC)[0] + .7, ba), H]], ROUGE, .06, al * h, { tirets: 1 });
      mot(_('hauteur de départ', 'starting height'), x0 - (v ? .1 : .2), H + .42, v ? .44 : .52, al * h * (1 - seg(t, b2 - .1, b2 + .3)), { c: ROUGE, w: 700, bord: '#efe0c4' }); lab(_('sans frottement', 'no friction'), x0 + (v ? .2 : 0), H + (v ? .72 : .78), al * seg(t, b2 + .5, b2 + .9), P.bleu, v ? .48 : .56);
      if (t > b(1)) Dc.cote(x0, y0, x0, H, Dc.q(1, 0, 'm'), al * seg(t, b(1) + .3, b(1) + .7), { cote: -1, size: v ? .5 : .58, w: .07 });
      /* friction acts all along the way, against the motion */
      const fr = k(1, 'frottement') * (1 - seg(t, b2 - .1, b2 + .2)); for (const s of [.45, 1.15, 2.35, 3.05]) { const [a, c] = S(s, -.17), d = QA.f(s); Dc.vec(a + Math.cos(d) * .4, c + Math.sin(d) * .4, -Math.cos(d) * .8, -Math.sin(d) * .8, C.Ff, { al: al * fr, w: .13 }); } lab(_('frottement', 'friction'), x0 + (v ? 1.5 : 2.6), sol + (v ? -.55 : .55), al * fr, '#e9cdb6', v ? .48 : .54);
      /* the ball: with friction, without, then on the gentler ramp */
      const [xa, ya] = bout(QA), [xb] = bout(QB), [xc] = bout(QC), a2 = seg(t, b2 + .25, b2 + .6), a3 = seg(t, b3 + .3, b3 + .65);
      const haut = (Q, d, a) => { if (t > d) GAbille(Q, x0, y0, z, Q.bout, r, a * .5); };
      if (t < b2 + .25) { const a = al * (1 - seg(t, b2 - .05, b2 + .2)); haut(QA, t1 + QA.duree, a); GAbille(QA, x0, y0, z, QA.S(t - t1)[0], r, a); } else if (t < b3 + .3) { const a = al * a2 * (1 - seg(t, b3 - .1, b3 + .25)); haut(QB, t2 + QB.duree, a); GAbille(QB, x0, y0, z, QB.S(t - t2)[0], r, a); } else { GAbille(QB, x0, y0, z, QB.bout, r, al * .35 * a3); GAbille(QC, x0, y0, z, QC.S((t - t3) * vit)[0], r, al * a3); }
      const e1 = 1 - seg(t, b2 - .1, b2 + .2), X = xa + (v ? .62 : .85); Dc.cote(X, y0, X, ya, Dc.q(90, 0, 'cm'), al * k(1, 'presque') * e1, { cote: -1, size: v ? .5 : .58, w: .07 }); D.ligne([[X, ya], [X, H]], ROUGE, .15, al * k(1, 'manque') * e1); if (!v) mot('−' + Dc.q(10, 0, 'cm'), X + .3, H + .35, .56, al * k(1, 'manque') * e1, { al: 'left', c: ROUGE, bord: '#efe0c4' });
      const e2 = seg(t, t2 + QB.duree - .1, t2 + QB.duree + .3) * (1 - seg(t, b3 - .05, b3 + .25)); Dc.cote(xb + (v ? .62 : .85), y0, xb + (v ? .62 : .85), H, Dc.q(1, 0, 'm'), al * e2, { cote: -1, size: v ? .5 : .58, w: .08, c: VERT });
      if (v) { const g = Math.max(k(1, 'presque') * e1, e2), m = t < b2 + .2 ? .1 * z * 3.4 : 0; D.loupe(m ? [xa, ya] : [xb, H], 2.75, 2.75, 2.15, al * g, () => { const a = 25 * Math.PI / 180, R = r * 3.2, y = -m; D.plaque(0, 0, 5, 5, '#f4e8d0', 1, 0); D.ligne([[-4 * Math.cos(a) + Math.sin(a) * (R + .16), y - 4 * Math.sin(a) - Math.cos(a) * (R + .16)], [4 * Math.cos(a) + Math.sin(a) * (R + .16), y + 4 * Math.sin(a) - Math.cos(a) * (R + .16)]], '#c98f58', .34, 1); GAboule(0, y, R, .4); D.ligne([[-3, 0], [3, 0]], ROUGE, .08, 1, { tirets: 1 }); if (m) { D.ligne([[1.0, y], [1.0, 0]], ROUGE, .12, k(1, 'manque')); D.ligne([[.2, y], [1.2, y]], ROUGE, .05, k(1, 'manque')); mot('−' + Dc.q(10, 0, 'cm'), .75, .55, .5, k(1, 'manque'), { c: ROUGE }); } }); }
      /* farther, to the same height */
      if (t > b3) { const e = k(3, 'loin'), i = 12 * Math.PI / 180, n = (Q, s, d) => { const [a, c] = Q.P(s), f = Q.f(s); return [x0 + a * z - Math.sin(f) * d, y0 + c * z + Math.cos(f) * d]; }, bas = -r - (v ? .52 : .62), A = n(QC, QC.l1 + QC.la, bas), B = n(QC, QC.bout, bas); Dc.cote(...A, ...B, Dc.q(4.8, 1, 'm'), al * e, { c: C.d, k: e, w: .08, cote: -1, size: v ? .52 : .60, dist: .5 }); const M = O(QB, L(QB.l1 + QB.la, QB.bout, .52)); const M2 = O(QB, QB.bout); mot(Dc.q(2.4, 1, 'm'), v ? M2[0] + .95 : M[0] - .85, v ? M2[1] + .78 : M[1] + .38, v ? .46 : .54, al * a3, { c: '#7d6a4a', w: 700, bord: '#efe0c4' });
        const g = k(3, 'aussi'), xg = xc + (v ? .42 : .62); Dc.cote(xg, y0, xg, H, Dc.q(1, 0, 'm'), al * g, { cote: 1, size: v ? .48 : .56, w: .08, c: VERT, dist: v ? .5 : .62 }); }
    },

    3(t) {
      const { v, al, T, k, b } = sc(3, t), { z, sol, r, y0, x0: X0, fen } = atelier(v), b3 = b(3), Q0 = GApiste(1, 35, 0, 0), ba = seg(t, SC[3].t0 + .7, T(0, 'plate') + .1), plat = ba > .995, Q = plat ? Q0 : GApiste(1, 35, Math.max(.4, Math.round(12 * (1 - ba) * 10) / 10), 0), t0 = b(1) + .35, tf = T(2, 'arret') - .55, V = 3.742, dec = 1.5;
      /* the ball without friction, then 1.5 s in the sand */
      const S = q => { const a = Q0.S(Math.min(q, tf) - t0)[0]; return q < tf ? a : a + V * dec / 2 * (1 - (1 - cl((q - tf) / dec)) ** 2); }, s = S(t), vit = t < tf ? Q0.S(t - t0)[1] : V * (1 - cl((t - tf) / dec)), xb = Q0.P(s)[0], cam = Math.max(0, xb - (v ? 1.3 : 1.7)), x0 = X0 - cam * z, bulle = seg(t, b3 - .1, b3 + .6), a1 = al * (1 - bulle), xsable = Q0.P(S(tf))[0];
      const e = v ? seg(t, t0 + 1.6, t0 + 3) : 0, zo = L(1, 1.5, e), Xb = x0 + xb * z;
      if (a1 > .01) D.groupe(a1, () => D.camera((Xb + .9) * e, (y0 + .9) * e, zo, () => {
        campagne(cam, sol, z); const mur = x0 + (v ? 5.9 : 6.3) * z, c = D.bords;
        if (mur > c.l - .5) { D.coupe(() => { D.g.beginPath(); D.g.rect(D.X(c.l - 1), 0, (mur - c.l + 1) * D.u, D.H); }, () => { D.monde(-cam * z, 0, 1, () => GAchambre(sol, 1, fen)); }); D.ligne([[mur, y0 + 1.15], [mur, c.h + .3]], '#b7986b', .34, 1); }
        if (x0 > -18) lache(v, x0, sol, z, seg(t, t0 - .1, t0 + .4));
        const droite = c.r + 1; GArampes(Q, x0, y0, z, r, sol, { fin: plat ? Math.max(1, (droite - x0) / z) : L(5.1, (droite - x0) / z, ba), pieds: plat ? [] : [.3, .58, .82] });
        if (plat) for (let i = 1; i * 2.5 * z + x0 < droite; i++) { const X = x0 + i * 2.5 * z; if (X < c.l - 1) continue; D.ligne([[X, y0 - r - .075 * z], [X, sol]], '#8a5a34', .16, 1); D.plaque(X, sol + .05, .5, .12, '#7a4c2a', 1, .03); if (i % 2 === 0 && t > t0) mot(Dc.nb(i * 2.5) + ' m', X, sol - .42, .46, 1, { w: 700, note: false }); }
        if (t > tf - 4) { const a = x0 + (xsable - .15) * z, l = 3.3 * z, y = y0 - r; D.ligne([[a - .3, y], ...Array.from({ length: 31 }, (_, i) => [a + l * i / 30, y + .17 + .05 * hasard(i + 40)]), [a + l + .3, y]], '#dfbd7c', 0, 1, { ferme: 1, plein: '#e2c288' }); for (let i = 0; i < 80; i++) D.ball_([a + hasard(i + 11) * l, y + .02 + .17 * hasard(i + 71)], .035 + .03 * hasard(i + 3), i % 3 ? '#cfa962' : '#f1dcae', 1); mot(_('sable', 'sand'), a + l * .5, y - .62, .5, 1, { c: '#8a6420', w: 700 }); }
        const [X, Y] = GAbille(Q0, x0, y0, z, s, r); if (vit > .15 && t > t0) { Dc.vec(X + r + .1, Y, vit * .56, 0, C.v, { w: .18 }); if (xb > .3) mot(Dc.q(vit, 1, 'm/s'), X + r + .1 + vit * .28, Y + .52, .54, seg(xb, .3, 1.2), { c: C.v, w: 750 }); }
        const f = seg(t, tf, tf + .2) * (1 - seg(t, tf + dec, tf + dec + .6)); Dc.vec(X - r - .05, Y - .06, -1.5, 0, C.Ff, { al: f, w: .2 }); lab(_('frottement', 'friction'), X - (v ? 1.3 : 2.0), Y + .85, seg(t, tf + .1, tf + .5), '#e9cdb6', v ? .40 : .56);
      }));
      if (bulle > 0) { const a = al * bulle, zg = v ? 2.2 : 2.75, xg = v ? -3.8 : -8.3, bx = v ? .8 : 2.4, by = v ? 2.45 : .75, bw = v ? 8.8 : 13.8, bh = v ? 5.4 : 5.7; GAchambre(sol, a, []); GAgens('galilee', xg, sol, zg, { al: a, pose: { t: 0, te: -10, b1: [38, 150], b2: [30, 74] } });
        const D0 = [xg + .35 * zg, sol + 1.86 * zg], D1 = v ? [bx - bw / 2 + 2.6, by - bh / 2 + .1] : [bx - bw / 2 + .2, by + .2]; for (const [q, R] of [[.16, .15], [.42, .24], [.74, .36]]) { const p = mix(D0, D1, q); D.ball_(p, R + .06, '#d8c29a', a); D.ball_(p, R, '#ffffff', a); } D.plaque(bx, by, bw + .3, bh + .3, '#ffffff', a, .9);
        Dc.vue(bx, by, bw, bh, a, (w, h) => { const zz = v ? 1.4 : 1.8, so = -h / 2 + .85, d = (t - b3) * 3.2, y = so + .5, X = v ? -1.6 : -2.2; campagne(d, so, zz); for (let i = Math.floor((d * zz - w / 2) / (2.5 * zz)); i * 2.5 * zz - d * zz < w / 2 + 1; i++) D.ligne([[i * 2.5 * zz - d * zz, y], [i * 2.5 * zz - d * zz, so]], '#8a5a34', .14, 1); D.ligne([[-w / 2 - .5, y - .07], [w / 2 + .5, y - .07]], '#8a5a34', .16, 1); D.ligne([[-w / 2 - .5, y], [w / 2 + .5, y]], '#e9c48f', .08, 1); GAboule(X, y + .38, .36, -d * zz / .36); Dc.vec(X + .45, y + .38, 1.9, 0, C.v, { nom: 'v', w: .18 }); }, { r: .75 }); lab(_('expérience de pensée', 'thought experiment'), bx, by + bh / 2 - .72, a * k(3, 'pensee'), P.or, v ? .54 : .64); }
    },

    4(t) {
      /* slope of 5 degrees: a = 5/7 g sin = 0.60 m/s2, so 0.30 m in the first second and 4.80 m in 4 s */
      const { v, al, T, k, b } = sc(4, t), A = Math.asin(.6 / 7), U = .3, dur = 4, z = v ? 1.72 : 2.1, r = v ? .2 : .24, sA = v ? -2.35 : -3.5, x0 = v ? -3.45 : -6.6, y0 = sA + 1.18 * z, xg = x0 - (v ? .98 : 1.25), b2 = b(2), b3 = b(3), t1 = T(0, 'vite') - .5, tr = T(0, 'douce') - .55, ra = seg(t, tr, tr + .55), t2 = T(1, 'couler') - .15, acc = Math.max(1, dur / (T(1, 'pese') - .3 - t2)), t3 = b2 + .2, m = q => .3 * cl(q, 0, dur) ** 2, q2 = cl((t - t2) * acc, 0, dur), q3 = cl(t - t3, 0, dur), tp = T(1, 'pese'), a4 = seg(t, b3 - .1, b3 + .35);
      const scene = () => {
        /* a ball that is dropped, then a ball that rolls */
        const lx = xg + .52 * z + r, ly = sA + 1.66 * z, bas = sA + r, h = ly - bas, ch = Math.sqrt(2 * h / z / 9.8), q = cl(t - t1, 0, ch), lib = seg(t, t1 - .05, t1 + .35), tend = seg(t, tr, tr + .5), lach = seg(t, t2 - .05, t2 + .4), a0 = al * (1 - ra);
        GAgens('galilee', xg, sA, z, { al, pose: { t: 3, te: L(2, 8, lib), b1: [L(L(112, 84, lib), L(62, 24, lach), tend), L(L(124, 96, lib), L(74, 50, lach), tend)], b2: [-4, 6] } });
        if (a0 > .01) { for (const f of [.35, .6, .8]) if (q > ch * f) GAboule(lx, ly - 4.9 * (ch * f) ** 2 * z, r, 0, a0 * .3); GAboule(lx, ly - 4.9 * q * q * z, r, 0, a0); Dc.choc(lx, bas - r * .6, (t - t1 - ch) * 3, .7); lab(Dc.q(.6, 1, 's'), lx + (v ? 1.1 : 1.35), sA + .75 * z, a0 * seg(t, t1 + ch, t1 + ch + .3), P.rouge, v ? .52 : .62); }
        const Pt = GApente(x0, y0, z, A, 5.0, r, sA, { al: al * ra }), n = [.95, 1.75, 2.6].map(q => q * (v ? .82 : 1)); lab(_('rampe douce', 'gentle ramp'), ...Pt(2.5, v ? 1.0 : 1.15), al * ra * (1 - seg(t, t2 - .3, t2 + .1)), P.or, v ? .5 : .56);
        /* the units, coloured as the ball passes */
        for (let i = 0; i < 16; i++) { const g = Math.floor(Math.sqrt(i)), a = seg(q3, g + .55, g + 1) * al; if (t > b2 && a > .01) D.ligne([Pt(i * U + .012, -r - .13), Pt((i + 1) * U - .012, -r - .13)], i % 2 ? '#7fd0a0' : '#0f8a50', .26, a); }
        for (let i = 0; i < 4; i++) { const g = al * k(2, ['un', 'trois', 'cinq', 'sept'][i]), s = i * i * U, e = (i + 1) ** 2 * U; if (t < b2) break; D.ligne([Pt(s + .03, n[0] - .22), Pt(s + .03, n[0]), Pt(e - .03, n[0]), Pt(e - .03, n[0] - .22)], C.d, .07, g); mot(String(2 * i + 1), ...Pt((s + e) / 2, n[1]), v ? .92 : 1.15, g * (v ? 1 : 1 - a4), { c: C.d, w: 800 }); GAverre(Pt((s + e) / 2)[0], Pt((s + e) / 2, n[2])[1], v ? .62 : .80, .62, al * seg(q3, i + .7, i + 1) * (1 - a4 * (v ? 0 : 1))); if (q3 >= i + 1 && i < 3) GAboule(...Pt(e), r, -e * z / r, al * .38); }
        const s = t < b2 ? m(q2) : m(q3), va = t < b2 + .2 ? 1 - seg(t, b2 - .25, b2) : seg(t, b2, b2 + .2); if (ra > 0) GAboule(...Pt(t < b2 ? s : s), r, -s * z / r, al * ra * (t < b2 ? 1 - seg(t, b2 - .3, b2 - .05) : seg(t, b2, b2 + .15)));
      };
      const zb = v ? 2.75 : 2.45, xe = v ? -1.7 : 5.75, xq = v ? 2.9 : 8.75, eau = a => {
        /* the water runs as long as the ball rolls; then it is weighed */
        const coule = t > t2 && q2 < dur, n = .9 * q2 / dur, qp = seg(t, tp - .1, tp + .6), pose = tp + .6, u = t - pose, tilt = u < 0 ? -1 : -Math.cos(5 * u) * Math.exp(-2.4 * u); GAeau(xe, sA, zb, qp > 0 ? null : n, coule, t, a); GAbalance(xq, sA, zb, tilt, u < 0 ? null : n, 3, a);
        if (qp > 0 && u < 0) { const d = [xe, sA + .365 * zb], f = [xq - .455 * zb, sA + .58 * zb], p = mix(d, f, qp); GAverre(p[0], p[1] + 1.1 * Math.sin(Math.PI * qp), .42 * zb, n, a); }
        lab(_('horloge à eau', 'water clock'), v ? xq - .55 : xe - 1.0, sA + (v ? 1.52 : 1.92) * zb, a * k(1, 'couler') * (1 - seg(t, b2 - .1, b2 + .3)), P.bleu, v ? .46 : .54); lab(_('masse d’eau|= durée', 'mass of water|= time'), xq, sA + 1.42 * zb, a * seg(t, tp + 1.0, tp + 1.4), P.bleu, v ? .46 : .54);
      };
      const tableau = (x, y, w, h, X, dy, s, a) => { D.carte(x, y, w, h, a); [_('temps', 'time'), _('distance', 'distance')].forEach((n, i) => D.big(n, x - w / 2 + .45, y + dy * (i ? -1 : 1), s * .86, a, { al: 'left', w: 650, c: i ? C.d : INK })); const nb = [[1, 2, 3, 4], [1, 4, 9, 16]], q = i => [seg(t, b3 + .5, b3 + .8), k(3, 'quatre'), k(3, 'neuf'), k(3, 'seize')][i], e = k(3, 'fois', .5); for (let i = 0; i < 4; i++) { D.big(String(nb[0][i]), X(i), y + dy, s, a * q(i), { w: 700 }); D.big(String(nb[1][i]), X(i), y - dy, s * 1.12, a * q(i), { c: C.d, w: 800 }); }
        D.courbe([X(0) + .12, y + dy + s * .62], [X(1) - .12, y + dy + s * .62], .30, e, a * e, INK, .08); D.big('× 2', (X(0) + X(1)) / 2, y + dy + s * 1.62, s * .80, a * e, { w: 750 }); D.courbe([X(0) + .12, y - dy - s * .66], [X(1) - .12, y - dy - s * .66], -.30, e, a * e, C.d, .08); D.big('× 4', (X(0) + X(1)) / 2, y - dy - s * 1.66, s * .80, a * e, { c: C.d, w: 750 }); };
      if (v) { Dc.vue(0, 2.95, 11, 5.6, al, () => { GAchambre(sA, 1, []); scene(); }); Dc.vue(0, -2.95, 11, 5.6, al, () => { GAchambre(sA, 1, []); eau(1 - a4); tableau(0, 0, 10.5, 5.0, i => -1.5 + 1.85 * i, .62, .78, a4); }); }
      else { GAchambre(sA, al, [[8.8, 1.35, 1.9, 2.5]]); eau(al); scene(); tableau(-1.75, 2.0, 11.6, 3.7, i => -2.9 + 2.05 * i, .42, .72, al * a4); }
    },

    5(t) {
      const { v, al, T, k, b } = sc(5, t), sol = v ? -4.3 : -3.5, q = seg(t, b(1) - .25, b(1) + .55), zn = v ? 2.75 : 2.95, aN = v ? al * (1 - q) : al, xn = v ? -3.4 : L(-7.4, -9.1, q), montre = k(0, 'principia', .6);
      GAchambre(sol, al, v ? [[-3.2, 1.6, 2.5, 3.4]] : [[-4.2, .7, 2.2, 3.0]].map(f => [L(f[0], f[0] - 9, q), ...f.slice(1)]), 'angleterre');
      /* he stands beside the books of those who came before him; his own is on top */
      const pile = (x, y, s, a) => D.groupe(a, () => D.monde(x, y, s, () => { D.plaque(0, 1.0, 5.6, .2, '#8a5a34', 1, .04); D.plaque(0, 1.07, 5.6, .06, '#b07a48', 1, .03); for (const X of [-2.35, 2.35]) D.plaque(X, .45, .28, .92, '#7a4c2a', 1, .02);
        [[4.7, '#2f5d73', 'Descartes'], [4.35, '#6b4a86', 'Kepler'], [4.0, '#3f6b45', _('Galilée', 'Galileo')]].forEach(([w, c, n], i) => { const X = i % 2 ? .12 : -.08, Y = 1.1 + i * .66; D.plaque(X, Y + .32, w, .64, sombre(c, .25), 1, .08); D.plaque(X, Y + .335, w - .1, .56, c, 1, .07); for (const s of [-1, 1]) D.plaque(X + s * (w / 2 - .42), Y + .33, .08, .56, '#d9b45a', 1, 0); D.big(n, X, Y + .32, .42, 1, { c: '#f7e8bd', w: 700, note: false }); }); GAlivre(0, 1.1 + 1.98 + 1.82, 3.6 * L(.96, 1, montre), 'Principia', '1687', 1); }));
      pile(v ? 1.9 : L(1.7, -5.15, q), sol, v ? 1.0 : L(1, .5, q), aN);
      GAgens('newton', xn, sol, zn, { al: aN, pose: { t: 0, te: -4, b1: [L(12, 66, montre * (1 - q)), L(40, 88, montre * (1 - q))], b2: [-4, 8] } }); D.nom('Isaac Newton', xn + (v ? .5 : 1.2), sol + 1.84 * zn + (v ? 1.35 : 1.05), [xn, sol + 1.86 * zn], { al: aN * k(0, 'newton') * (1 - q), size: v ? .5 : .58, bg: P.or });
      const W = v ? 10.9 : 13.3, Hb = v ? 3.66 : 2.58, te = [T(1, 'un') - .25, T(2, 'deux') - .25, T(2, 'trois') - .25], noms = [_('aucune force', 'no force'), _('une force', 'one force'), _('deux forces', 'two forces')];
      for (let i = 0; i < 3; i++) Dc.vue(v ? 0 : 3.7, (1 - i) * (v ? 3.88 : 2.8), W, Hb, al * seg(t, te[i], te[i] + .45), (w, h) => {
        const y = -h / 2 + (v ? .85 : .55), zp = v ? 1.36 : 1.02, u = t - te[i], g = v ? .1 : 1.0; GApatinoire(w, h, y);
        if (i === 0) { const X = mod(u * 3 + .5, w + 7) - w / 2 - .5; for (let j = 4; j >= 0; j--) if (X - j * 1.5 > -w / 2 - 1) GArondelle(X - j * 1.5, y - .05, 1.0, j ? .30 - j * .05 : 1); Dc.vec(X + .6, y + .12, 1.7, 0, C.v, { nom: 'v', w: .17, size: .5, al: 1 - seg(X, w / 2 - 3.0, w / 2 - 2.4) }); }
        if (i === 1) { const D_ = 4.0, q = mod(u, D_), a = .9, X = -1.5 + g + .5 * a * q * q * zp, f = seg(q, 0, .25) * (1 - seg(q, D_ - .3, D_)), cw = .8 * zp; D.groupe(f, () => { const m = Dc.poses('marche', .5 * a * q * q / 1.15); Dc.perso(X - cw / 2 - .60 * zp, y, zp, { qui: 7, patins: 1, pose: { t: 28, te: -18, j1: m.j1, j2: m.j2 }, mains: [[.60, 1.0], [.60, .88]] }); Dc.caisse(X, y, cw, .72 * zp); Dc.vec(X, y + .36 * zp, 1.25, 0, C.Fa, { nom: 'F', w: .18, size: .5, cote: -1, dist: .42 }); if (a * q > .25) Dc.vec(X - .3, y + .72 * zp + .32, a * q * .62, 0, C.v, { nom: 'v', w: .15, size: .46 }); }); }
        if (i === 2) { const D_ = 4.4, q = mod(u, D_), po = seg(q, .5, .95), d = Math.max(0, q - .72) * .95 * zp, f = seg(q, 0, .25) * (1 - seg(q, D_ - .3, D_)), F = seg(q, .35, .5) * (1 - seg(q, 1.5, 1.8)); D.groupe(f, () => { for (const s of [1, -1]) { const X = g + (v ? 1.1 : .5) - s * (.50 * zp + d); Dc.perso(X, y, zp, { qui: s > 0 ? 2 : 1, sens: s, patins: 1, pose: { t: L(6, -4, po), te: 0, b1: [L(52, L(88, 30, seg(q, 1.4, 2.2)), po), L(118, L(90, 60, seg(q, 1.4, 2.2)), po)], b2: [L(46, L(84, 20, seg(q, 1.4, 2.2)), po), L(118, L(92, 50, seg(q, 1.4, 2.2)), po)], j1: [6, -4], j2: [-8, -14] } }); Dc.vec(X - s * .05, y + 1.18 * zp, -s * 1.35, 0, C.Fa, { al: F, k: F, w: .18, nom: 'F', size: .5, cote: s > 0 ? -1 : 1 }); } }); }
        numero(i + 1, -w / 2 + .62, h / 2 - .58, .50); mot(noms[i], -w / 2 + 1.18, h / 2 - .58, .50, 1, { al: 'left', w: 750, bord: '#eef4fb' });
      });
    },

    6(t) {
      const { v, al, T, k, b } = sc(6, t), q2 = seg(t, b(1) - .15, b(1) + .4), q3 = seg(t, b(2) - .15, b(2) + .4), a1 = al * (1 - q2), a2 = al * q2 * (1 - q3), a3 = al * q3;
      /* an evening in the garden */
      if (a1 > .01) { const sol = v ? -3.9 : -3.2, z = v ? 1.85 : 1.8, xa = v ? 2.75 : 4.2, h = v ? 7.6 : 6.9, xp = xa - .27 * h, yh = sol + .52 * h, r = .19, H = (yh - sol - r) / z, ch = Math.sqrt(2 * H / 9.8), tp = T(0, 'pomme') - .25, q = cl(t - tp, 0, ch), Y = yh - 4.9 * q * q * z, xn = xp - (v ? 2.0 : 2.6), lu = v ? [-3.5, 4.1] : [-7.2, 2.55], e = k(0, 'lune', .7);
        Dc.ciel('soir', a1); D.ball_(lu, 1.25, '#fff6dc', a1 * .20); Dc.astre('lune', ...lu, .72, a1); Dc.collines(sol, 1.6, a1, { c: '#8fae93', c2: '#7c9f80' }); GApommier(xa, sol, h, a1); Dc.sol(sol, 'herbe', a1); GAgens('newton', xn, sol, z, { al: a1, pose: { t: 0, te: t < tp ? -16 : L(-16, 14, seg(t, tp, tp + ch)) - 26 * e, b1: [L(10, 34, e), L(34, 128, e)], b2: [-4, 8] } });
        if (q > .05 && q < ch) Dc.vec(xp, Y, 0, -1.2, C.Fg, { al: a1, w: .19 }); GApomme(xp, Y, r, a1); Dc.choc(xp, sol + .05, (t - tp - ch) * 3, .55); const M = [xp, L(yh, sol, .42)]; if (e > 0) { GApomme(...M, r, a1 * e * .55); Dc.vec(M[0], M[1], 0, -1.2, C.Fg, { al: a1 * e, w: .19 }); Dc.vec(lu[0], lu[1], 0, -2.0, C.Fg, { al: a1 * e, w: .19, tirets: 1 }); mot('?', lu[0] + .55, lu[1] - 1.55, 1.1, a1 * e, { c: C.Fg, w: 800 }); }
      }
      /* seen from space: the straight line, then the true path */
      if (a2 > .01) { const E = v ? [-2.7, -2.5] : [-3.4, -2.0], re = v ? 1.15 : 1.35, R = v ? 5.9 : 5.6, M = a => [E[0] + R * Math.cos(a), E[1] + R * Math.sin(a)], a0 = .10, t1 = T(1, 'droit') - .75, t2 = T(1, 'courbe') - .25, w = 5.2 / R / 2.2, u = cl(t - t1, 0, Math.min(2.2, t2 - t1)), M0 = M(a0), d = u * 5.2 / 2.2, G = [M0[0] - Math.sin(a0) * d, M0[1] + Math.cos(a0) * d], vr = cl(t - t2, 0, 4.2) * w * .75, N = M(a0 + vr), avant = t < t1 ? M(a0 - (t1 - t) * w) : null, rl = .42;
        Dc.ciel('espace', a2); D.ligne(Array.from({ length: 121 }, (_, i) => M(i * Math.PI / 60)), '#8fa2d8', .05, a2 * .45, { tirets: 1 }); Dc.astre('terre', ...E, re, a2, .3); mot(_('Terre', 'Earth'), E[0], E[1] - re - .45, .52, a2, { c: '#fff', bord: '#0b1030' });
        if (avant) Dc.astre('lune', ...avant, rl, a2); else { const f = seg(t, t2, t2 + .4); D.ligne([M0, G], '#ffffff', .08, a2, { tirets: 1 }); D.arrow(G[0], G[1] + rl + .1, G[0] - .10, G[1] + rl + .75, a2 * (1 - f), '#ffffff', .1); Dc.astre('lune', ...G, rl, a2 * L(1, .45, f)); lab(_('sans gravité', 'no gravity'), G[0] + (v ? .15 : 2.0), G[1] + (v ? .95 : .1), a2 * seg(t, T(1, 'droit') + .1, T(1, 'droit') + .5), P.blanc, v ? .48 : .56);
          if (f > 0) { D.ligne(Array.from({ length: 31 }, (_, i) => M(a0 + vr * i / 30)), '#ffd35c', .10, a2 * f); const n = [E[0] - N[0], E[1] - N[1]], l = Math.hypot(...n); Dc.vec(N[0], N[1], n[0] / l * 1.75, n[1] / l * 1.75, C.Fg, { al: a2 * f, w: .20 }); Dc.astre('lune', ...N, rl, a2 * f); lab(_('gravité', 'gravity'), N[0] + n[0] / l * 1.75 - (v ? .2 : .3), N[1] + n[1] / l * 1.75 - .5, a2 * seg(t, t2 + .3, t2 + .8), P.violet, v ? .48 : .56); } }
        D.big(_('distances réduites', 'not to scale'), v ? 3.0 : 7.6, v ? -4.95 : -3.7, .42, a2 * .85, { c: '#c9d3f2', w: 500 }); }
      /* one second of fall, here and up there */
      if (a3 > .01) { const W = v ? 10.9 : 9.9, H = v ? 5.55 : 7.7, tq = T(2, 'quatre') - 1.0, tm = T(2, 'mm') - 1.0, q = cl(t - tq), qm = cl(t - tm);
        Dc.vue(v ? 0 : -5.15, v ? 2.93 : 0, W, H, a3, (w, h) => { const s = -h / 2 + (v ? .6 : .9), z = (h - (v ? .6 : .9) - .55) / 5.35, X = v ? .2 : .1, Y = s + (4.9 * (1 - q * q)) * z + .17; Dc.ciel('jour'); Dc.collines(s, 1.2); GApommier(X - (v ? 2.6 : 2.3), s, (v ? 5.9 : 5.9) * z); Dc.sol(s, 'herbe'); GAgens('newton', X + (v ? 3.6 : 3.3), s, z, { sens: -1, pose: { t: 0, te: L(-20, 10, q), b1: [8, 26], b2: [-4, 8] } }); D.ligne([[X - .5, s + 4.9 * z + .17], [X + 1.4, s + 4.9 * z + .17]], '#7f8aa5', .05, 1, { tirets: 1 }); for (const f of [.4, .7]) if (q > f) GApomme(X, s + 4.9 * (1 - f * f) * z + .17, .2, .35); GApomme(X, Y, .22); Dc.cote(X + 1.1, s + .02, X + 1.1, s + 4.9 * z + .17, Dc.q(4.9, 1, 'm'), k(2, 'quatre'), { cote: -1, c: C.d, size: v ? .60 : .74, w: .08 }); Dc.chrono(w / 2 - (v ? 1.15 : 1.25), h / 2 - (v ? 1.15 : 1.35), v ? .62 : .74, q); });
        Dc.vue(v ? 0 : 5.15, v ? -2.93 : 0, W, H, a3, (w, h) => { const y = h / 2 - (v ? 1.5 : 1.9), xa = -w / 2 + 1.1, xb = w / 2 - (v ? 2.4 : 1.6), X = L(xa, xb, qm), e = v ? .92 : 1.12, R = v ? 1.72 : 2.15, xl = v ? 1.95 : 1.9, yl = v ? -.95 : -1.45, m = 1.36 * qm * qm; Dc.ciel('espace'); D.ligne([[xa, y], [xb + .2, y]], '#ffffff', .07, 1, { tirets: 1 }); Dc.cote(xa, y + .72, xb, y + .72, Dc.q(1, 0, 'km'), seg(t, tm + .5, tm + 1), { c: '#ffffff', w: .07, size: v ? .46 : .56, mot: { bord: '#0b1030' } }); Dc.astre('lune', X, y, .42, 1);
          D.loupe([xb, y], xl, yl, R, seg(t, tm - .3, tm + .2), () => { const y1 = v ? .72 : .95; D.plaque(0, 0, 6, 6, '#111a44', 1, 0); D.ligne([[-R, y1], [R, y1]], '#ffffff', .07, 1, { tirets: 1 }); D.ligne([[-R, y1 - m * e], [R, y1 - m * e]], '#ffd35c', .11, 1); const x = -R * .52; D.plaque(x - .22, y1 - 1.5 * e, .5, 3.4 * e, '#ffe39a', 1, .04); for (let i = 0; i <= 30; i++) D.ligne([[x + .03 - (i % 10 ? i % 5 ? .16 : .24 : .36), y1 - i * e / 10], [x + .03, y1 - i * e / 10]], '#4a3a10', i % 10 ? .018 : .04, 1); if (qm > .3) Dc.vec(R * .12, y1, 0, -m * e, C.Fg, { w: .15 }); });
          mot(Dc.q(1.4, 1, 'mm'), v ? -2.1 : -2.4, yl + (v ? .55 : .45), v ? .80 : .92, k(2, 'mm'), { c: '#ffd35c', w: 800, bord: '#0b1030' }); D.big(_('60 fois plus loin|du centre de la Terre', '60 times farther from|the centre of the Earth'), v ? -2.35 : -2.5, yl - (v ? .75 : .95), v ? .42 : .46, seg(t, T(2, 'mm') + 1.6, T(2, 'mm') + 2.1), { c: '#ffffff', w: 600 }); });
      }
    },

    7(t) {
      const { v, al, T, k, b } = sc(7, t), sol = v ? -4.3 : -3.5, z = v ? 2.45 : 2.85, xe = v ? -3.6 : -8.2, b1 = b(1), b2 = b(2), b3 = b(3), a0 = al * (1 - seg(t, b3 - .15, b3 + .3)), q1 = seg(t, b1 - .1, b1 + .4), q2 = seg(t, b2 - .15, b2 + .35), a3 = al * seg(t, b3, b3 + .4);
      if (a0 > .01) { GAchambre(sol, a0, v ? [] : [], 'france'); GAgens('emilie', xe, sol, z, { al: a0 * (v ? 1 - q2 : 1), pose: { t: 0, te: L(6, 0, q1), b1: [L(40, 66, q1), L(86, 92, q1)], b2: [28, 78] } }); D.nom(_('Émilie|du Châtelet', 'Émilie|du Châtelet'), xe + (v ? -.4 : .6), sol + 1.92 * z + (v ? 1.35 : 1.05), [xe, sol + 1.84 * z], { al: a0 * k(0, 'emilie') * (1 - q1) * (v ? 1 - k(0, 'livre', .3) : 1), size: v ? .5 : .56, bg: P.rose || '#f6d3df' });
        /* her desk seen from above: the Latin page and the French page that she writes */
        Dc.vue(v ? .7 : 2.6, v ? 3.15 : .25, v ? 9.0 : 13.6, v ? 4.5 : 6.9, a0 * k(0, 'livre', .6) * (1 - q1), (w, h) => { D.plaque(0, 0, w, h, '#a9743f', 1, 0); for (let i = 0; i < 7; i++) D.ligne([[-w / 2, -h / 2 + i * 1.05], [w / 2, -h / 2 + i * 1.05]], '#97642f', .05, 1); const pw = w * .43, ph = h * .84, n = v ? 9 : 10, ec = lin(t, T(0, 'livre'), T(0, 1) - .4) * n;
          D.plaque(.08, -.12, pw * 2 + .3, ph + .16, 'rgba(40,20,5,.35)', 1, .08); for (const s of [-1, 1]) { D.plaque(s * pw / 2, 0, pw, ph, '#fbf5e4', 1, .05); D.ligne([[s * .04, -ph / 2], [s * .04, ph / 2]], '#e3d6b8', .16, 1); D.big(s < 0 ? 'LEX I' : 'LOI I', s * pw / 2, ph / 2 - .62, v ? .5 : .6, 1, { c: '#3b2a1a', w: 750, note: false }); for (let i = 0; i < n; i++) { const Y = ph / 2 - 1.35 - i * (ph - 1.75) / n, l = pw - .9 - (i === n - 1 ? pw * .45 : .25 * hasard(i + (s < 0 ? 3 : 20))), f = s < 0 ? 1 : cl(ec - i); D.ligne([[s * pw / 2 - pw / 2 + .45, Y], [s * pw / 2 - pw / 2 + .45 + l * f, Y]], s < 0 ? '#8b7a5e' : '#2c3f86', .09, f > 0 ? .85 : 0); if (s > 0 && ec >= i && ec < i + 1) { const X = .45 + l * f; Dc.plumette(X + .62, Y + .78, 1.9, .9, 1, '#f4f1ea'); D.ligne([[X, Y], [X + .22, Y + .28]], '#3b2a1a', .06, 1); } } } lab('1759', w / 2 - (v ? 1.2 : 1.5), -h / 2 + .7, seg(t, T(0, 1) - 1.0, T(0, 1) - .6), P.or, v ? .56 : .66); });
        /* a post with two balls, dropped from 0.5 m and 2.0 m above the clay: 3.1 m/s and 6.3 m/s */
        const xo = v ? 1.5 : 1.6, zo = v ? 2.55 : 2.6, ec = v ? 1.35 : 1.7, ho = .34 * zo, haut = sol + ho + .13, ta = T(1, 'argile') + .05, R = .04 * zo * 1.25, a = a0 * q1 * (1 - q2 * (v ? 1 : .0)); if (a > .01) { D.plaque(xo, sol + 1.32 * zo, .20, 2.64 * zo, '#8a5a34', a, .03); D.plaque(xo - .05, sol + 1.32 * zo, .06, 2.62 * zo, '#b07a48', a, .02); D.plaque(xo, sol + .07, 1.5, .16, '#7a4c2a', a, .03);
          for (const [s, m, p] of [[-1, .5, .06], [1, 2, .24]]) { const X = xo + s * ec, Y0 = haut + m * zo + R, tc = Math.sqrt(2 * m / 9.8), q = t - ta + tc, V = 9.8 * tc, ar = 2 * p / V, y = q < 0 ? Y0 : q < tc ? Y0 - 4.9 * q * q * zo : Y0 - m * zo - p * zo * (1 - (1 - cl((q - tc) / ar)) ** 2); D.plaque(xo + s * ec / 2, Y0 + R + .12, ec + .3, .13, '#8a5a34', a, .03); D.ligne([[X, Y0 + R + .1], [X, Y0 + R]], '#59607a', .06, a); GAargile(X, haut - .13, 1.5, ho - .05, a); if (q > tc) GAtrou(X, haut - .13, p * zo * cl((q - tc) / ar + .2), R, a); D.ball('#8f8a93', X, y - (q < tc ? .0 : .13 * 0), R, a); Dc.choc(X, haut, (q - tc) * 3, .6); Dc.cote(X + s * (R + .42), haut, X + s * (R + .42), Y0 - R, Dc.q(m, 1, 'm'), a * k(1, 'boules'), { cote: -s, size: v ? .46 : .54, w: .06 }); } lab(_('argile', 'clay'), xo - ec, sol - .0 - (v ? .55 : .42), a * k(1, 'argile') * (1 - q2), '#e9cdb6', v ? .46 : .52); }
        /* near the clay, in slow motion: the speeds are 1 and 2, the depths 1 and 4 */
        if (q2 > 0) Dc.vue(v ? 0 : 2.65, v ? 1.55 : .1, v ? 10.9 : 14.2, v ? 7.9 : 7.7, a0 * q2, (w, h) => { D.plaque(0, 0, w, h, '#eef3f9', 1, 0); const e = v ? 10.5 : 10.8, y = v ? -.15 : .15, R = .04 * e, tc = T(2, 'deux') + .25, V1 = 2.0, ac = V1 * V1 / (2 * .06 * e), xs = v ? [-2.6, 2.4] : [-4.9, -.6];
            [[1, .06, '3,1'], [2, .24, '6,3']].forEach(([m, p], i) => { const X = xs[i], V = V1 * m, u = t - tc, ts = V / ac, c = u < 0 ? y + R - V * u : y + R - (V * V / (2 * ac)) * (1 - (1 - cl(u / ts)) ** 2), f = u < 0 ? 1 : 1 - cl(u / ts), g = k(2, 'quatre') * seg(t, tc + ts, tc + ts + .3); GAargile(X, y, v ? 3.4 : 3.3, .32 * e, 1); if (u > 0) GAtrou(X, y, y + R - c, R); D.ball('#8f8a93', X, Math.min(c, h / 2 + 2), R, 1); if (f > .06 && c < h / 2) Dc.vec(X, c, 0, -.95 * m * f, C.v, { w: .19 }); mot(Dc.q([3.1, 6.3][i], 1, 'm/s'), X + (v ? 1.15 : 1.2), y + (v ? 2.6 : 2.45), v ? .54 : .60, k(2, 'deux', .8), { c: C.v, w: 750, bord: '#eef3f9' }); Dc.cote(X + R + .38, y, X + R + .38, y - p * e, Dc.q(p * 100, 0, 'cm'), g, { cote: 1, c: '#7a3d1c', size: v ? .48 : .52, w: .07 }); });
            const cx = v ? 0 : 4.75, q = k(2, 'carre', .5), u = v ? 0 : 1; if (!v) { D.carte(cx, .1, 3.9, 6.6, q); D.big(_('énergie', 'energy'), cx, 2.85, .56, q, { w: 750 }); const c = .92, carre = (x, y) => { D.plaque(x, y, c - .07, c - .07, C.Ec, q, .06); }; carre(cx, 1.55); D.big('v', cx - .95, 1.55, .54, q, { c: C.v, w: 750 }); for (const i of [0, 1]) for (const j of [0, 1]) carre(cx - c / 2 + i * c, -.75 - j * c + .1); D.big('2v', cx - 1.45, -1.1, .54, q, { c: C.v, w: 750 }); D.big('× 4', cx, -2.5, .66, q, { w: 800 }); } });
        if (v && q2 > 0) { const q = a0 * k(2, 'carre', .5), y = -4.1, c = .62; D.carte(0, y, 10.9, 2.7, q); D.big(_('énergie', 'energy'), -4.2, y, .5, q, { w: 750 }); D.plaque(-1.35, y, c - .05, c - .05, C.Ec, q, .05); D.big('v', -2.0, y, .5, q, { c: C.v, w: 750 }); for (const i of [0, 1]) for (const j of [0, 1]) D.plaque(1.75 + i * c, y - c / 2 + j * c, c - .05, c - .05, C.Ec, q, .05); D.big('2v', 1.0, y, .5, q, { c: C.v, w: 750 }); D.big('× 4', 4.1, y, .62, q, { w: 800 }); }
      }
      /* the same laws, tried again and again by others */
      if (a3 > .01) { const W = v ? 5.35 : 5.05, H = v ? 5.0 : 6.6, te = T(3, 'testee'); [_('au laboratoire', 'in the lab'), _('un pendule', 'a pendulum'), _('sur la Lune', 'on the Moon'), _('en orbite', 'in orbit')].forEach((n, i) => { const x = v ? (i % 2 ? 2.8 : -2.8) : (i - 1.5) * 5.25, y = v ? (i < 2 ? 3.05 : -2.75) : .35, ap = seg(t, b3 + i * .3, b3 + .5 + i * .3);
          Dc.vue(x, y, W, H, a3 * ap, (w, h) => { const s = -h / 2 + (v ? 1.1 : 1.7);
            if (i < 2) { D.plaque(0, 0, w, h, i ? '#e9e2f4' : '#e2ecf6', 1, 0); D.plaque(0, s - .11, w, .22, '#c58a4e', 1, 0); D.plaque(0, s - 1.8, w, 3.2, '#a56c3c', 1, 0); }
            if (i === 0) { const a = [-2.2, s + .32], c = [2.2, s + .32], u = t - b3, f = .5 - .5 * Math.cos(u * 1.5), X = L(-.95, 1.55, f); Dc.rail(a, c); Dc.chariot(X, s + .32, 1.05, { voile: 1 }); Dc.capteur(-1.95, s + .72, .62, { t: u, l: X + 1.95 - .55 }); Dc.ecran(Dc.q(.2 + .5 * f, 2, 'm'), 0, h / 2 - 1.1, 1, .5, { w: 2.5 }); }
            if (i === 1) { const pt = Dc.potence(-1.35, s, v ? 3.1 : 4.1, 1.6), l = v ? 2.15 : 3.0, th = .42 * Math.cos((t - b3) * Math.sqrt(9.8 / .8)), B = [pt[0] + l * Math.sin(th), pt[1] - l * Math.cos(th)]; D.ligne([pt, B], '#4b5165', .05, 1); Dc.balle('acier', ...B, .30, 0); }
            if (i === 2) { Dc.ciel('espace'); Dc.astre('terre', w * .30, h * .30, .42, 1, .4); Dc.sol(s, 'lune'); const za = v ? 1.35 : 1.7, u = mod(t - b3, 2.6), ch = Math.sqrt(2 * 1.36 / 1.6), f = cl(u / ch) ** 2; Dc.astronaute(0, s, za, { pose: { t: 0, te: 0, j1: [7, 2], j2: [-7, -5] }, mains: [[.50, 1.36], [-.50, 1.36]] }); Dc.marteau(-.6 * za, L(s + 1.36 * za, s + .12, f), .62, 1.57); Dc.plumette(.6 * za, L(s + 1.36 * za, s + .08, f), .55, 1.35); }
            if (i === 3) { Dc.ciel('espace'); const R = v ? 1.75 : 1.95, a = (t - b3) * .8 + 2.4, X = R * Math.cos(a), Y = .35 + R * .92 * Math.sin(a); D.ligne(Array.from({ length: 61 }, (_, j) => [R * Math.cos(j * Math.PI / 30), .35 + R * .92 * Math.sin(j * Math.PI / 30)]), '#8fa2d8', .05, .8, { tirets: 1 }); Dc.astre('terre', 0, .35, 1.02, 1, .3); D.tourne(X, Y, a - Math.PI / 2, () => { for (const s of [-1, 1]) D.plaque(X + s * .42, Y, .46, .24, '#4f7fd6', 1, .02); D.plaque(X, Y, .28, .34, '#e6eaf2', 1, .05); }); }
          }); lab(n, x, y - H / 2 + .42, a3 * ap, P.blanc, v ? .44 : .50); GAcoche(x + W / 2 - .55, y + H / 2 - .55, .36, a3 * seg(t, te - .35 + i * .2, te - .1 + i * .2)); }); }
    },

    bilan(t) {
      const { v, al, T, k, b } = sc('bilan', t), G = [['aristote', _('Aristote', 'Aristotle'), _('vers −350', 'about 350 BCE'), 'a'], ['galilee', _('Galilée', 'Galileo'), _('vers 1600', 'about 1600'), 'g'], ['newton', 'Newton', '1687', 'n'], ['emilie', 'du Châtelet', '1759', 'c']], r = v ? 1.0 : 1.35, pos = i => v ? [i % 2 ? 2.75 : -2.75, i < 2 ? 4.35 : 1.0] : [(i - 1.5) * 5.1, 2.35];
      if (!v) D.ligne([pos(0), pos(3)], '#9aa6c4', .10, al * .8); else for (const i of [0, 2]) D.ligne([pos(i), pos(i + 1)], '#9aa6c4', .10, al * .8);
      G.forEach(([q, n, d, m], i) => { const p = pos(i), a = al * seg(t, T(0, m) - .6, T(0, m) - .1); GAmed(q, ...p, r, a, i % 2 && v ? -1 : 1); D.big(n, p[0], p[1] - r - .42, v ? .50 : .60, a, { w: 750 }); D.big(d, p[0], p[1] - r - (v ? .92 : 1.02), v ? .42 : .48, a, { w: 550, c: '#4a5170' }); });
      /* a puck seen from above, one mark every quarter second: nothing changes until something pushes it */
      const W = v ? 10.9 : 20.4, Hb = v ? 4.1 : 3.5; Dc.vue(0, v ? -3.45 : -2.25, W, Hb, al * seg(t, b(1) - .3, b(1) + .2), (w, h) => {
        D.plaque(0, 0, w, h, '#eaf3fc', 1, 0); for (let i = 0; i < 26; i++) { const X = (hasard(i) - .5) * w, Y = (hasard(i + 40) - .5) * h, a = hasard(i + 80) * 3; D.ligne([[X, Y], [X + .9 * Math.cos(a), Y + .5 * Math.sin(a)]], '#d6e5f4', .03, 1); } D.ligne([[w * .27, -h], [w * .27, h]], '#cf3a42', .13, .8);
        const t0 = b(1) - .1, tc = T(1, 'changer') - .1, f = .35, ya = v ? -.75 : -.45, V = v ? 1.05 : 1.95, xc = v ? .6 : 2.6, v1 = [V, 0], v2 = [V * 1.05, V * (v ? .85 : .52)], pos = q => { const u = q - tc; if (u < 0) return [xc + u * V, ya]; const c = Math.min(u, f); return [xc + v1[0] * u + (v2[0] - v1[0]) * (u - f / 2 * (u > f ? 1 : 0) - (u > f ? 0 : u - u * u / 2 / f)), ya + v2[1] * (u > f ? u - f / 2 : u * u / 2 / f)]; }, N = pos(t), fin = seg(t, tc + 2.4, tc + 2.6);
        for (let q = tc - 12 * .5; q < Math.min(t, tc + 3); q += .5) { const p = pos(q); if (p[0] > -w / 2 - .5) D.ball_(p, .14, '#5a6078', .38); } const u = t - tc, vv = u < 0 ? v1 : u < f ? mix(v1, v2, u / f) : v2, kv = v ? 1.45 : .95; D.ball_([N[0] + .04, N[1] - .07], .38, 'rgba(20,20,40,.18)', 1); D.ball_(N, .36, '#1b1c28', 1); D.ball_(N, .27, '#3a3d50', 1); if (N[0] < w / 2) Dc.vec(...N, vv[0] * kv, vv[1] * kv, C.v, { nom: 'v', w: .18, size: .54, al: 1 - seg(N[1], h / 2 - 1.9, h / 2 - 1.3) });
        const p0 = pos(tc), F = seg(u, -.12, .05) * (1 - seg(u, f + 1.2, f + 1.6)); Dc.vec(p0[0] - .02, p0[1] - .45 - .8, 0, .8, C.Fa, { al: F, w: .22, nom: 'F', size: .52, cote: 1 }); lab(_('aucune force', 'no force'), v ? -3.4 : -7.6, h / 2 - .55, 1 - F, P.blanc, v ? .46 : .54); });
    }
  };
}
