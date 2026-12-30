/* Power. The same stairs (17 steps, 3.0 m) climbed by two people of 60 kg: 1764 J; running, 2.5 s: 706 W; walking, 10 s: 176 W. Lab: a 5.0 kg dumbbell raised .60 m, 10 times in 15 s: 294 J, 19.6 W.
   Horse 750 W, kettle 1500 W, car engine 100 kW, wind turbine 3 MW, Darlington 3500 MW. Car at 100 km/h: 500 N x 28 m/s = 14 kW; at 120 km/h: 660 N x 33 m/s = 22 kW.
   CN Tower: 60 kg, 342 m, 201 kJ; 35 min: 96 W; the record of 1989, 7 min 52 s: 426 W.
   Work and energy in green, power in orange, time in grey, force in pink, speed in blue. */
const PWe = '#12884f', PWp = '#e86400', PWpt = '#c25000', PWt = '#66718c', PWtt = '#4a5573', PWf = '#c9187a', PWv = '#1f55e0', PWrec = 472 / 60, PWlent = 35;
const PWn_ = v => Dc.q(v, 0, 'N'), PWj = v => Dc.q(v, 0, 'J'), PWw = v => Dc.q(v, 0, 'W'), PWs = (v, d = 1) => Dc.q(v, d, 's'), PWms = m => { const q = Math.round(m * 60); return Math.floor(q / 60) + ':' + String(q % 60).padStart(2, '0'); };

/* a horse seen from the side, 1.6 m at the withers, facing right; (x, y) = the ground under its middle. o.d = metres walked, o.k = 0 stands, 1 walks */
const PWcheval = (x, y, z, o = {}) => {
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

/* ================= the stairs ================= */
const PWn = 17, PWg = .28, PWh = 3 / 17;
/* stairs seen from the side, steps i0 to i1. (x, y) = the foot of step 1, z = units for one metre; o.palier = length of the landing (metres), o.sol = 1: they stand on the floor, o.rampe = 0: no handrail */
function PWmarches(x, y, z, i0, i1, al = 1, o = {}) {
  if (al < .01) return; const X = a => x + a * z, Y = b => y + b * z, P = [], pal = o.palier || 0;
  for (let i = i0; i <= i1; i++) P.push([X((i - 1) * PWg), Y((i - 1) * PWh)], [X((i - 1) * PWg), Y(i * PWh)], [X(i * PWg), Y(i * PWh)]);
  if (pal) P.push([X((i1 - 1) * PWg + pal), Y(i1 * PWh)], [X((i1 - 1) * PWg + pal), Y(i1 * PWh - .22)], [X(i1 * PWg + .10), Y(i1 * PWh - .22)]); else P.push([X(i1 * PWg), Y(i1 * PWh - .36)]);
  P.push([X((i0 - 1) * PWg + (o.sol ? .42 : 0)), Y((i0 - 1) * PWh - (o.sol ? 0 : .36))]);
  D.groupe(al, () => {
    if (o.rampe !== 0) { const a = i0 - .5, b = i1 - .5, R = [[X(a * PWg), Y(i0 * PWh + .88)], [X(b * PWg), Y(i1 * PWh + .88)]]; if (pal) R.push([X((i1 - 1) * PWg + pal - .08), Y(i1 * PWh + .88)]); for (let i = i0; i <= i1; i += 3) D.ligne([[X((i - .5) * PWg), Y(i * PWh)], [X((i - .5) * PWg), Y(i * PWh + .88)]], '#a9b5c9', .032 * z, 1); if (pal) D.ligne([[X((i1 - 1) * PWg + pal - .08), Y(i1 * PWh)], [X((i1 - 1) * PWg + pal - .08), Y(i1 * PWh + .88)]], '#a9b5c9', .032 * z, 1); D.ligne(R, '#7d8aa3', .06 * z, 1, { bout: 1 }); }
    D.ligne(P, '#8a95ab', .02 * z, 1, { ferme: 1, plein: '#c9d2e0' });
    for (let i = i0; i <= i1; i++) { const x0 = (i - 1) * PWg, x1 = i === i1 && pal ? (i1 - 1) * PWg + pal : i * PWg; D.ligne([[X(x0 - .015), Y(i * PWh)], [X(x1), Y(i * PWh)]], '#66718c', .045 * z, 1); D.ligne([[X(x0 - .015), Y(i * PWh)], [X(x0 + .055), Y(i * PWh)]], '#ffcf5c', .05 * z, 1); }
  });
}
/* someone on these stairs. s = steps climbed (0 = at the foot, 17 = on the landing), m = steps in one stride (1: walks, 2: runs), o.fin = 0 to 1: stands still, o.infini = 1: stairs without end. Gives what Dc.perso gives */
function PWgrimpe(x, y, z, s, m, o = {}) {
  const H = o.infini ? k => k * PWh : k => cl(k, 0, PWn) * PWh, fp = m === 1 ? .58 : .36, r = Math.max(o.fin || 0, o.infini ? 0 : cl(1 - s / .8, 0, s < 0 ? 0 : 1)), h0 = H(s);
  const pied = j => { const c = (s / m - j) / 2, i = Math.floor(c), f = c - i, k0 = m * (2 * i + j) + 1; let K = k0, Y = H(k0); if (f >= fp) { const u = (f - fp) / (1 - fp), k1 = k0 + 2 * m; K = L(k0, k1, ez(u)); Y = L(H(k0), H(k1), 1 - (1 - u) ** 2) + (m === 1 ? .09 : .14) * Math.sin(Math.PI * u); } return [L((K - s) * PWg - .03, j ? -.10 : .05, r), L(Y - h0, 0, r)]; };
  const b = Dc.poses(m === 1 ? 'marche' : 'court', s / m / 2 + .25), D_ = Dc.poses('debout'), M = (a, c) => [L(a[0], c[0], r), L(a[1], c[1], r)];
  return Dc.perso(x + (s - .5) * PWg * z, y + h0 * z, z, { qui: o.qui, short: o.short, ombre: 0, al: o.al ?? 1, hanche: [0, L(m === 1 ? .865 : .85 + .03 * Math.sin(s / m * 2 * Math.PI), .92, r)], pieds: [pied(0), pied(1)], pose: { t: L(m === 1 ? 7 : 16, 0, r), te: L(m === 1 ? -4 : -11, 0, r), b1: M(b.b1, D_.b1), b2: M(b.b2, D_.b2) } });
}
/* a round window with someone who climbs without end; a = the point it comes from (or null) */
function PWrond(a, cx, cy, r, s, m, qui, al, fin = 0) { D.loupe(a, cx, cy, r, al, () => { const z = r * .90, X = -(s - .5) * PWg * z, Y = -.86 * z - s * PWh * z, i = Math.floor(s); D.plaque(0, 0, 2 * r + 1, 2 * r + 1, '#e7edf5', 1, 0); PWmarches(X, Y, z, i - 5, i + 7, 1); PWgrimpe(X, Y, z, s, m, { qui, infini: 1, fin, short: m > 1 }); }); }
/* the wall and the floor of the stairwell */
function PWcage(y, al, o = {}) { D.groupe(al, () => { D.plaque(0, 0, 40, 40, '#eaf0f7', 1, 0); D.plaque(0, y + .55, 40, 1.1, '#dbe4ef', 1, 0); D.ligne([[-20, y + 1.1], [20, y + 1.1]], '#c3cedd', .05, 1); if (o.vitre) C5.vitre(...o.vitre); D.plaque(0, y - 3, 40, 6, '#d6c3a2', 1, 0); D.plaque(0, y - .09, 40, .18, '#b79f78', 1, 0); }); }

/* bars, one under the other, that begin on the same line: E = [[value, max, colour, text, opacity, 'in' (white, in the bar) or 'out' (at its right end)], ...]; (x, y) = the left end of the first one, w = the length of max */
function PWbarres(x, y, w, h, pas, E, al, size) { E.forEach(([q, m, c, s, a = 1, ou = 'in'], i) => { const A = al * a, l = Math.max(.02, w * q / m), Y = y - i * pas; if (A < .01) return; D.plaque(x + l / 2, Y, l, h, c, A, .05); if (!s) return; if (ou === 'in') D.big(s, x + l / 2, Y, size, A, { c: '#ffffff', w: 780, note: false }); else Dc.mot(s, x + l + .18, Y, size, A, { al: 'left', c: c === PWp ? PWpt : c === PWt ? PWtt : c, w: 780 }); }); }
/* the work of one climb, cut in pieces of one second: J joules a second during T seconds, zj = units for one joule; k = 0 (whole) to 1 (cut), o = how much the first piece is orange */
function PWpieces(x, y, h, J, T, zj, k, o, al) { for (let i = 0; i < T; i++) { const d = Math.min(1, T - i), w = J * zj, g = .09 * k; D.plaque(x + (i + d / 2) * w, y, d * w - g, h, i % 2 ? L(0, 1, k) > .5 ? '#2c9d68' : PWe : PWe, al, .05 * k); if (!i && o > 0) D.plaque(x + d * w / 2, y, d * w - g, h, PWp, al * o, .05); } }

/* ================= the lab ================= */
/* a dumbbell .28 m long; (x, y) = its middle */
const PWhaltere = (x, y, z, o = {}) => Dc.plume(x, y, z, o, (g, p) => { p('M-.08 0 H.08', null, '#aab2c2', .034); for (const s of [-1, 1]) { p(`M${s * .145} -.062 L${s * .145} .062 L${s * .125} .085 H${s * .085} L${s * .065} .062 V-.062 L${s * .085} -.085 H${s * .125} Z`, ['#4b5168', '#23263a', .085, -.085], '#171a2a', .006); p(`M${s * .128} -.05 V.05`, null, '#6d748c', .009); } });
/* ten lifts in 15 s: u = seconds. Height of the hand (0 to 1), work done (J), lifts finished */
const PWlev = u => { if (u >= 15 || u < 0) return 0; const q = mod(u, 1.5); return q < .6 ? ez(q / .6) : q < .75 ? 1 : q < 1.35 ? 1 - ez((q - .75) / .6) : 0; }, PWtrav = u => u >= 15 ? 294 : 29.4 * (Math.floor(u / 1.5) + ez(cl(mod(u, 1.5) / .6))), PWfois = u => u >= 15 ? 10 : Math.floor(u / 1.5) + (mod(u, 1.5) >= .6 ? 1 : 0);
/* someone who raises a dumbbell from the shoulder: q = 0 to 1 (.60 m). Gives the place of the dumbbell */
function PWleveur(x, y, z, q, al, o = {}) { const m = [.20 - .13 * q + .10 * Math.sin(Math.PI * q), 1.33 + .60 * q]; Dc.perso(x, y, z, { qui: o.qui ?? 5, al, short: 1, mains: [m, [.09, .99]], pose: { t: -1, te: 1, j1: [7, 1], j2: [-6, -10] } }); const p = [x + m[0] * z, y + m[1] * z]; PWhaltere(p[0], p[1], z, { al }); Dc.plume(p[0], p[1], z, { al }, (g, d) => { g.fillStyle = Dc.GENS[(o.qui ?? 5)].peau; g.beginPath(); g.arc(0, 0, .047, 0, 7); g.fill(); }); return p; }
/* a phone that charges: q = part of the battery; (x, y) = its middle, h = its height. The charger stands on its right */
function PWcharge(x, y, h, q, t, al) {
  if (al < .01) return; const w = h * .5, xc = x + w * 1.75, yc = y - h * .12, P = [[x, y - h * .5]]; for (let i = 1; i <= 24; i++) { const a = i / 24; P.push([L(x, xc - w * .28, a), y - h * .5 - Math.sin(a * Math.PI) * h * .16 + (yc - y + h * .5) * ez(a)]); } D.ligne(P, '#ffffff', .15, al); D.ligne(P, '#aab6c8', .09, al);
  D.plaque(xc + w * .36, yc, w * .56, h * .42, '#ffffff', al, .10); D.ligne([[xc + w * .10, yc - h * .20], [xc + w * .10, yc + h * .20], [xc + w * .62, yc + h * .20], [xc + w * .62, yc - h * .20], [xc + w * .10, yc - h * .20]], '#b7c1d1', .04, al); for (const s of [-1, 1]) D.plaque(xc + w * .36, yc + s * h * .10, w * .10, h * .03, '#59607a', al, 0); D.plaque(xc - w * .10, yc, w * .42, h * .24, '#f4f7fb', al, .08); D.ligne([[xc - w * .30, yc - h * .11], [xc + w * .10, yc - h * .11], [xc + w * .10, yc + h * .11], [xc - w * .30, yc + h * .11], [xc - w * .30, yc - h * .11]], '#b7c1d1', .035, al);
  Dc.telephone(x, y, h, (a, b) => { D.plaque(0, 0, a, b, '#22305a', 1, 0); const bw = a * .62, bh = b * .20; D.plaque(0, 0, bw, bh, '#ffffff', 1, .06); D.plaque(bw * .55, 0, bw * .08, bh * .4, '#ffffff', 1, .02); D.plaque(0, 0, bw * .92, bh * .82, '#22305a', 1, .04); D.plaque(-bw * .46 + bw * .92 * q / 2, 0, bw * .92 * q, bh * .82, '#3fcf7f', 1, .03); D.ligne([[.05 * a, bh * .46], [-.07 * a, -.02], [.03 * a, -.02], [-.04 * a, -bh * .46], [.09 * a, bh * .06], [-.01 * a, bh * .06]], '#ffffff', .02, 1, { ferme: 1, plein: '#ffd23c' }); D.big(Dc.nb(Math.round(q * 100)) + Dc.tr(' %', '%'), 0, b * .24, b * .10, 1, { c: '#ffffff', w: 700, note: false }); }, { al });
}

/* ================= from the horse to the power station ================= */
/* an electric kettle 1 high; steam when t is given */
function PWbouilloire(x, y, z, t, al) {
  if (al < .01) return; if (t != null) for (let i = 0; i < 3; i++) { const P = []; for (let j = 0; j <= 10; j++) { const q = j / 10; P.push([x + (-.58 - q * .25 + (i - 1) * .10 + Math.sin(q * 7 - t * 4 + i * 1.9) * .05 * q) * z, y + (1.0 + q * .55) * z]); } D.ligne(P, '#ffffff', .075 * z, al * (.65 + .2 * Math.sin(t * 2 + i)), { bout: 1 }); }
  Dc.plume(x, y, z, { al }, (g, p) => { p('M-.52 0 H.42 V.07 H-.52 Z', '#3b4154'); p('M-.44 .09 H.34 L.24 .88 C.22 .96 -.32 .96 -.34 .88 Z', ['#ffffff', '#a4b1c5', .95, .09], '#75829b', .014); p('M-.34 .72 L-.62 .93 L-.58 .99 L-.33 .90 Z', '#c3ccda', '#75829b', .014); p('M.27 .84 C.64 .92 .66 .30 .33 .22', null, '#23222e', .09); p('M-.20 .95 C-.20 1.04 .10 1.04 .10 .95 Z', '#23222e'); p('M-.14 .22 H-.04 V.74 H-.14 Z', '#e9f4ff', '#75829b', .01); p('M-.14 .22 H-.04 V.62 H-.14 Z', '#4aa3e0'); g.fillStyle = '#ff6a1a'; g.beginPath(); g.arc(.12, .20, .035, 0, 7); g.fill(); });
}
/* a wind turbine 1 high: tower of 131 m, blades of 69 m; a = angle of the blades */
const PWeolienne = (x, y, z, a, al = 1) => Dc.plume(x, y, z, { al }, (g, p) => { p('M-.017 0 L-.009 .655 H.009 L.017 0 Z', ['#ffffff', '#cfd8e6', .655, 0], '#8794ad', .004); for (let i = 0; i < 3; i++) { g.save(); g.translate(0, .655); g.rotate(-a + i * 2.0944); p('M-.008 0 L-.020 .07 L-.004 .345 H.003 L.011 .06 L.008 0 Z', '#ffffff', '#8794ad', .004); g.restore(); } g.fillStyle = '#8794ad'; g.beginPath(); g.arc(0, .655, .018, 0, 7); g.fill(); });
/* the Darlington station seen from the lake: four reactor buildings, the long hall of the turbines, the round vacuum building; 2 wide */
const PWdarl = (x, y, z, al = 1) => Dc.plume(x, y, z, { al }, (g, p) => {
  p('M-.98 0 H.70 V.30 H-.98 Z', ['#dfe6f0', '#b7c3d6', .30, 0], '#8794ad', .008); for (let i = 0; i < 15; i++) p(`M${-.94 + i * .11} .19 h.07 v.05 h-.07 Z`, '#7f90ad');
  for (const u of [-.78, -.40, -.02, .36]) { p(`M${u - .115} 0 H${u + .115} V.55 H${u - .115} Z`, ['#ffffff', '#d3dbe7', .55, 0], '#8794ad', .008); p(`M${u - .115} .45 H${u + .115} V.50 H${u - .115} Z`, '#2a6fb0'); p(`M${u - .035} 0 h.07 v.10 h-.07 Z`, '#8794ad'); }
  p('M.66 0 V.68 C.66 .75 .98 .75 .98 .68 V0 Z', ['#f4f7fb', '#b3bfd2', .75, 0], '#8794ad', .008); for (const u of [.71, .77, .82, .87, .93]) p(`M${u} .02 V.69`, null, '#c3ccda', .008); p('M.56 0 H.60 V.88 H.56 Z', '#d8322a'); p('M.56 .30 H.60 V.42 H.56 Z M.56 .60 H.60 V.72 H.56 Z', '#ffffff');
});
const PWP = [750, 1500, 1e5, 3e6, 3.5e9];
/* the small picture under each bar */
function PWscene(i, w, h, t) {
  const y = -h / 2 + h * .20; if (i === 1) { D.plaque(0, 0, w, h, '#ffe9cf', 1, 0); D.plaque(0, -h / 2 + h * .11, w, h * .22, '#a9744a', 1, 0); D.plaque(0, -h / 2 + h * .215, w, h * .03, '#d9a877', 1, 0); PWbouilloire(w * .05, -h / 2 + h * .23, Math.min(h * .46, w * .55), t, 1); return; }
  Dc.ciel('jour', 1, { y }); if (i === 0) { Dc.sol(y, 'herbe', 1); const z = Math.min(h * .34, w * .335); PWcheval(-w * .04, y - h * .06, z, { d: t * 1.1, k: 1 }); return; }
  if (i === 2) { Dc.collines(y, h * .16, 1); Dc.sol(y, 'route', 1, { dx: -t * 3 }); Dc.auto(0, y - h * .08, Math.min(h * .30, w * .205), { d: t * 9, c: '#1f7ae0' }); return; }
  if (i === 3) { Dc.collines(y, h * .14, 1); Dc.sol(y, 'herbe', 1); PWeolienne(-w * .27, y + h * .02, h * .52, t * 1.4 + 1, 1); PWeolienne(w * .30, y + h * .02, h * .44, t * 1.5 + 2, 1); PWeolienne(w * .03, y - h * .06, h * .84, t * 1.3, 1); return; }
  Dc.sol(y + h * .02, 'eau', 1); PWdarl(0, y + h * .02, Math.min(w * .47, h * .72), 1);
}
const PWpow = i => Dc.q([750, 1500, 100, 3, 3500][i], 0, ['W', 'W', 'kW', 'MW', 'MW'][i]);

/* ================= the CN Tower ================= */
/* the city, the tower (z = units for one metre, foot at (x, y)) and two dots at the heights a and b (0 to 1 of the 342 m). Gives the places of the dots */
function PWville(x, y, z, a, b, al, o = {}) {
  Dc.ciel('jour', al, { y }); Dc.nuage(o.nx ?? 2.6, o.ny ?? 3.4, 2.4, .8 * al); Dc.collines(y, .8, al); D.groupe(al, () => { for (let i = 0; i < 15; i++) { const X = D.bords.l + (i + hasard(i)) * (D.bords.r - D.bords.l) / 14; Dc.immeuble(X, y, z * 1.6, { w: 30 + 22 * hasard(i + 5), h: 22 + 8 * Math.floor(8 * hasard(i + 9)), c: ['#b9c3d6', '#a9b5cc', '#c6cedd'][i % 3] }); } }); Dc.sol(y, 'beton', al); Dc.tourCN(x, y, z, { al });
  const l = q => L(30, 9, Math.min(1, q * 1.04)) * z + .16, A = [x - l(a), y + 342 * a * z], B = [x + l(b), y + 342 * b * z]; for (const [p, c, k] of [[A, PWp, o.ka ?? 1], [B, '#7a4fd6', o.kb ?? 1]]) { D.ball_(p, .20, '#ffffff', al * k); D.ball_(p, .145, c, al * k); } return [A, B];
}

/* what has to be measured: the stairs of the lab */
const PLANCHES = { mesure(d) { Dc.sur(d, () => {
  D.plaque(0, 0, 40, 30, '#eaf0f7', 1, 0); const y = -3.1, z = 1.42, x = -4.3; D.plaque(0, y - 2, 40, 4, '#d6c3a2', 1, 0); D.plaque(0, y - .08, 40, .16, '#b79f78', 1, 0); PWmarches(x, y, z, 1, 17, 1, { palier: 3.0, sol: 1 });
  D.plaque(-7.0, y + .10, 1.5, .20, '#3b4154', 1, .05); D.plaque(-7.0, y + .21, 1.38, .06, '#dfe5ee', 1, .02); Dc.perso(-7.0, y + .24, z, { qui: 7, ombre: 0 }); Dc.ecran('60 kg', -7.0, y + 3.25, 1, .46);
  PWgrimpe(x, y, z, 12.4, 1, { qui: 1 }); const xh = x + 6.9 * z; Dc.cote(xh, y, xh, y + 3 * z, '', 1, { c: PWe, w: .09, bouts: 1 }); const a = Math.atan2(PWh, PWg), u = [Math.cos(a), Math.sin(a)], o = -.62; Dc.cote(x + .75 + u[1] * .62, y + .05 + u[0] * o + .25, x + 16 * PWg * z + u[1] * .62, y + 17 * PWh * z + u[0] * o - .18, '', 1, { c: '#a0522d', w: .08, bouts: 1 });
  Dc.chrono(-5.05, 2.35, .62, 0, 1, { nombre: 0 }); D.ligne([[-4.75, 1.5], [-4.45, y + .5]], '#66718c', .05, 1, { tirets: 1 }); Dc.chrono(3.35, 3.14, .50, 7.3, 1, { nombre: 0, tour: 15 }); D.ligne([[3.02, 2.52], [2.30, y + 3 * z + .12]], '#66718c', .05, 1, { tirets: 1 });
}); } };

/* the picture of the list */
function PWimage() { const z = 2.12, x = -8.6, y = -5.3; PWcage(y, 1, { vitre: [-6.2, 2.9, 3.4, 3.6] }); PWmarches(x, y, z, 1, 17, 1, { palier: 4.6, sol: 1 }); PWgrimpe(x, y, z, 4.45, 1, { qui: 3 }); PWgrimpe(x, y, z, 15.2, 2, { qui: 1, short: 1 }); D.pic('halo', 6.4, 3.4, 9, .5); D.big('706 W', 6.5, 3.3, 2.0, 1, { c: PWpt, w: 820 }); D.big('176 W', -.4, -4.0, 1.35, 1, { c: PWtt, w: 800 }); }

function creerFilm({ at, SC, _, LG }) {
  const { vu, scn, lab, C, P } = Dc, fond = al => D.plaque(0, 0, 40, 40, '#f3f6fb', al, 0), dv = LG === 'en' ? '.' : ',';
  const ici = (i, t) => { const s = SC[i].t0; return { v: D.v, s, al: scn(t, s), T: (j, m, p = 0) => at(i, j, m) + p, k: (j, m, d = .3, e = .2) => seg(t, at(i, j, m) - d, at(i, j, m) + e), b: j => SC[i].beats[j].t0 }; };
  const pc = c => (s, al) => ({ t: s, c, w: 780, al: al == null ? undefined : Math.max(.001, al) }), e_ = pc(PWe), p_ = pc(PWpt), t_ = pc(PWtt), f_ = pc(PWf), v_ = pc(PWv);
  const Pw = (x, y, size, al, k = [1, 1]) => Dc.eq([{ b: [p_('P'), '  =  ', { f: [e_('W', k[0]), t_('Δt', k[1])] }], c: '#ffffff' }], x, y, size, al);
  return {
    /* the CN Tower, two climbers */
    0(t) {
      const { v, s, al, T, k, b } = ici(0, t), S = v ? .52 : .60, x = 0, y = v ? -4.75 : -3.6, z = v ? .0168 : .0136, t1 = T(0, 'r752', 1.2), t2 = Math.max(t1 + 1.5, T(1, 'hauteur', .2)), m = t < t1 ? PWrec * seg(t, s + .4, t1) : L(PWrec, PWlent, seg(t, t1 + .2, t2)), a = Math.min(1, m / PWrec), c = m / PWlent, kb = k(0, 'm30', .9, 0);
      const [A, B] = PWville(x, y, z, a, c, al, { nx: v ? 3.2 : 7.4, ny: v ? 5.1 : 3.7, kb: Math.max(kb, .0) }), xl = v ? 3.55 : 5.4, yl = v ? .35 : .75, r = v ? 1.75 : 2.05, km = k(1, 'hauteur', .6, .1); D.ligne([[x - xl + (v ? .4 : 1), y + 342 * z], [x + xl - (v ? .4 : 1), y + 342 * z]], PWe, .06, al * km, { tirets: 1 });
      PWrond(A, x - xl, yl, r, Math.min(t - s, t1 - s) * 3.8, 2, 1, al * seg(t, s + .2, s + .7), a >= 1 ? seg(t, t1, t1 + .3) : 0); PWrond(B, x + xl, yl, r, (Math.min(t, t2) - s) * 1.25, 1, 6, al * kb, c >= 1 ? seg(t, t2, t2 + .3) : 0);
      const ye = yl - r - (v ? .62 : .66); Dc.ecran(PWms(Math.min(m, PWrec)), x - xl, ye, al * seg(t, s + .2, s + .7), S * 1.25, { w: v ? 2.3 : 2.7, c: a >= 1 ? '#ffb36b' : undefined }); Dc.ecran(PWms(m), x + xl, ye, al * kb, S * 1.25, { w: v ? 2.3 : 2.7 }); lab(_('le record', 'the record'), x - xl, yl + r + .5, al * k(0, 'r752', .3, .2), P.orange, S); lab(_('la plupart des gens', 'most people'), x + xl - (v ? .25 : 0), yl + r + .5, al * k(0, 'm30', .3, .2), P.violet, S * (v ? .92 : 1));
      lab(v ? _('même|hauteur', 'same|height') : _('même hauteur', 'same height'), x, y + 342 * z + (v ? -1.15 : 1.15), al * km, P.vert, S); Dc.mot('?', x, v ? -2.6 : -1.9, v ? 1.9 : 1.7, al * k(1, 'change', .2, .3), { c: '#d8322a', w: 820 });
    },
    /* the same stairs, twice */
    1(t) {
      if (!D.v && D.toile.width === 1200 && D.toile.height === 675) return PWimage();
      const { v, s, al, T, k, b } = ici(1, t), S = v ? .50 : .58, t0 = T(1, 'court', -.35), t1 = b(2) - .3, qv = ez(seg(t, t0 - .9, t0 - .15)), z = v ? L(1.36, 1.08, qv) : 1.42, x = v ? L(-4.2, -4.0, qv) : -8.55, y = v ? L(-2.9, -.40, qv) : -3.35, u = cl((t - t0) * 10 / (t1 - t0), 0, 10), s1 = u < 2.5 ? 17 * u / 2.5 : 17 + 3.0 * (1 - (1 - cl((u - 2.5) / 1.3)) ** 2), s2 = u < .5 ? L(-2.0, 0, u / .5) : 17 * (u - .5) / 9.5;
      PWcage(y, al, { vitre: v ? [L(-2.7, -3.3, qv), L(2.7, 3.55, qv), 2.1, 2.5] : [-7.6, 2.35, 2.5, 2.5] }); PWmarches(x, y, z, 1, 17, al, { palier: 2.05, sol: 1 });
      const xc = x + 5.75 * z; Dc.cote(xc, y, xc, y + 2.78 * z, '', al * k(0, 'h3', .3, .2), { c: PWe, w: .08, bouts: 1 }); Dc.mot(Dc.q(3, 1, 'm'), xc - .18, y + 1.15 * z, S * 1.15, al * k(0, 'h3', .2, .2), { al: 'right', c: PWe, w: 780 });
      const a = PWgrimpe(x, y, z, s1, 2, { qui: 1, short: 1, al, fin: seg(u, 3.4, 3.9) }), c = PWgrimpe(x, y, z, s2, 1, { qui: 6, al, fin: u <= 0 ? 1 : seg(t, t1 - .05, t1 + .25) });
      lab(_('60 kg chacune', '60 kg each'), x + (v ? .15 : .1), y + 2.12 * z, al * k(0, 'p60', .3, .2) * (1 - seg(t, t0 - .1, t0 + .25)), P.gris, S);
      const cx = v ? 0 : 6.25, X0 = v ? -4.75 : 2.55, W = v ? 7.4 : 5.9, yA = v ? -1.72 : 2.95, dy = v ? 1.98 : 2.85, h = v ? .60 : .66, pas = v ? .68 : .76, ks = seg(t, t0 - .1, t0 + .3); D.carte(cx, v ? -3.45 : 0, v ? 10.8 : 8.3, v ? 4.7 : 8.2, al * ks, '#ffffff');
      const kw = k(2, 'meme', .1, .4), k4 = k(3, 'vite', .4, .1); [[Math.min(u, 2.5), _('en courant', 'running'), PWs(2.5), u >= 2.5], [u, _('en marchant', 'walking'), PWs(10, 0), u >= 10]].forEach(([q, n, d, f], i) => { const Y = yA - i * dy; Dc.mot(n, X0, Y + (v ? .02 : 0), S * 1.05, al * ks, { al: 'left', c: INK, w: 760 }); const A = v ? X0 + 3.3 : X0, B = v ? Y + .02 : Y - .78, w_ = v ? 4.7 : W; PWbarres(A, B, w_, h, pas, [[Math.max(q, .01), 10, PWt, q > 0 ? (f ? d : PWs(q)) : '', ks, 'out'], [1764 * kw, 1764, PWe, kw >= 1 ? PWj(1764) : '', kw]], al, S * .95); });
      const kq = k(2, 'j1764', .4, .1); if (v) Dc.eq(['60 × 9' + dv + '8 × 3' + dv + '0 = ', { b: [e_(PWj(1764))], c: P.vert }], 0, -5.32, S * 1.0, al * kq); else Dc.eq([{ t: 'm g h', w: 760 }, ' = 60 × 9' + dv + '8 × 3' + dv + '0 = ', e_(PWj(1764))], cx, -3.3, S * .89, al * kq);
      lab(_('4 fois plus puissante', '4 times as powerful'), v ? -1.95 : 7.95, v ? 5.3 : yA - .22, al * k(3, 'puiss', .3, .2), P.orange, S * (v ? 1 : .80)); if (k4 > 0) { const A = v ? X0 + 3.3 : X0, w_ = v ? 4.7 : W, B = (v ? yA + .02 : yA - .78) - dy; for (let i = 1; i < 4; i++) D.ligne([[A + w_ * i / 4, B - h / 2], [A + w_ * i / 4, B + h / 2]], '#ffffff', .07, al * k4); }
    },
    /* joules in one second */
    2(t) {
      const { v, s, al, T, k, b } = ici(2, t), S = v ? .54 : .62; fond(al); const X0 = v ? -5.1 : -7.15, W = v ? 10.2 : 10.0, zj = W / 1764, h = v ? .92 : 1.05, Y = v ? [.35, -3.75] : [.10, -2.62], kf = k(1, 'divise', .4, .1), ku = k(1, 'watts', .4, .1), k1 = k(0, 'seconde', .5, .2), k2 = seg(t, b(3) - .3, b(3) + .1), kc2 = k(3, 's10', .3, .5);
      Pw(v ? -2.75 : -3.6, v ? 4.55 : 2.82, v ? .92 : 1.0, al * kf); if (ku > 0) Dc.eq([p_('1 W'), ' = ', { f: [e_('1 J'), t_('1 s')] }], v ? 2.7 : 3.2, v ? 4.55 : 2.82, v ? .86 : .95, al * ku);
      [[0, 705.6, 2.5, 1, 2, 1, k1, PWs(2.5), 706, k(2, 's25', .3, .2), k(2, 'w706', .3, .2)], [1, 176.4, 10, k2, 1, 6, kc2, PWs(10, 0), 176, k(3, 's10', .3, .2), k(3, 'w176', .3, .2)]].forEach(([i, J, N, a_, m, qui, kc, d, w, ka, kr]) => {
        const A = al * a_, y = Y[i]; if (A < .01) return; PWrond(null, v ? X0 + 2.45 : -8.85, v ? y + 1.55 : y, v ? .80 : 1.12, (t - s) * (m === 2 ? 6.8 : 1.7), m, qui, A); PWpieces(X0, y, h, J, N, zj, kc, kc, A);
        D.big(PWj(1764), X0 + W / 2, y, S * 1.15, A * (1 - seg(kc, 0, .5)), { c: '#ffffff', w: 780, note: false }); const w1 = J * zj, kk = seg(kc, .5, 1); if (!i) D.big(PWj(706), X0 + w1 / 2, y, S * 1.1, A * kk, { c: '#ffffff', w: 780, note: false }); else Dc.mot(PWj(176), X0 + (v ? .02 : 0), y + h / 2 + .36, S * .92, A * kk, { al: 'left', c: PWpt, w: 780 });
        Dc.cote(X0 + .03, y - h / 2 - .22, X0 + w1 - .08, y - h / 2 - .22, '', A * kk, { c: PWtt, w: .06, bouts: 1 }); Dc.mot(PWs(1, 0), X0 + w1 / 2, y - h / 2 - .62, S * .95, A * kk, { c: PWtt, w: 760 }); if (!i) for (let j = 1; j < 3; j++) Dc.mot(j < 2 ? PWs(1, 0) : PWs(.5), X0 + w1 * (j < 2 ? 1.5 : 2.25), y - h / 2 - .62, S * .85, A * kk, { c: '#8a93a8', w: 680 });
        Dc.eq([{ f: [e_(PWj(1764)), t_(d)] }, { t: ' = ', al: Math.max(.001, kr) }, { b: [p_(PWw(w))], c: P.orange, al: Math.max(.001, kr) }], v ? 2.35 : 6.75, v ? y + 1.62 : y, v ? .64 : .80, A * ka);
      });
    },
    /* the lab: a dumbbell raised ten times */
    3(t) {
      const { v, s, al, T, k, b } = ici(3, t), S = v ? .52 : .60, t0 = b(1) - .1, t1 = T(2, 's15', .3), u = t < t0 ? -1 : cl((t - t0) * 15 / (t1 - t0), 0, 15), q = u < 0 ? (t < b(0) + .4 ? 0 : ez(seg(t, T(0, 'leve', -.1), T(0, 'h60', .3))) - ez(seg(t, t0 - .7, t0 - .1))) : PWlev(u), V = v ? [0, 3.0, 10.9, 5.5] : [-5.35, 0, 9.7, 8.7], k3 = seg(t, b(3) - .3, b(3) + .3); fond(al);
      Dc.vue(...V, al, (w, h) => {
        const y = -h / 2 + (v ? .55 : .9), z = v ? 2.28 : 3.05, x = v ? -3.3 : -2.3; D.plaque(0, 0, w, h, '#e6edf5', 1, 0); if (v) C5.vitre(3.6, 1.35, 2.4, 1.9); else C5.vitre(3.35, 2.15, 2.6, 2.5); D.plaque(0, y - 2, w, 4, '#d9b98c', 1, 0); D.plaque(0, y - .06, w, .12, '#b4895a', 1, 0); for (let i = -6; i <= 6; i++) D.ligne([[i * 1.7, y - .1], [i * 2.3, y - 1.6]], '#c9a273', .04, .8);
        const p = PWleveur(x, y, z, q, 1), kh = k(0, 'h60', .3, .2), xh = x + .50 * z; for (const e of [1.33, 1.93]) D.ligne([[x + .28 * z, y + e * z], [xh + .12, y + e * z]], PWe, .045, kh * .8, { tirets: 1 }); Dc.cote(xh, y + 1.33 * z, xh, y + 1.93 * z, '', kh, { c: PWe, w: .08, bouts: 1 }); Dc.mot(Dc.q(60, 0, 'cm'), xh + .2, y + 1.63 * z, S * 1.1, kh, { al: 'left', c: PWe, w: 780 });
        lab(Dc.q(5, 1, 'kg'), x + .82 * z, y + .98 * z, k(0, 'leve', .2, .4) * (1 - seg(t, b(1), b(1) + .3)), P.gris, S); const ku = seg(t, t0 - .3, t0 + .1), xc = v ? 1.05 : 2.9; Dc.chrono(xc, y + (v ? 2.6 : 2.55), v ? .72 : .85, Math.max(0, u), ku, { dec: 1, tour: 60 }); if (ku > 0) { const xn = v ? 3.75 : 2.9, yn = v ? y + 1.25 : y + .35; lab(_(PWfois(Math.max(0, u)) + ' levées', PWfois(Math.max(0, u)) + ' lifts'), xn, yn, ku, P.vert, S * 1.12); }
      });
      const cx = v ? 0 : 5.2, cy = v ? -2.95 : 0; D.carte(cx, cy, v ? 10.9 : 10.2, v ? 5.7 : 8.7, al, '#ffffff'); const kj = k(0, 'j29', .4, .1), kg = seg(t, b(1) - .3, b(1) + .2) * (1 - k3), kr = k(2, 'j294', .3, .2) * (1 - k3), kp = k(2, 'w20', .3, .2);
      if (kj > 0) Dc.eq(['5' + dv + '0 × 9' + dv + '8 × 0' + dv + '60 = ', { b: [e_(Dc.q(29.4, 1, 'J'))], c: P.vert }], cx, L(cy + .2, v ? -.60 : 3.55, seg(kg, 0, 1)), S * 1.22, al * kj * (1 - k3));
      if (kg > 0) { const g = Dc.graphe({ x: cx + (v ? .35 : .35), y: v ? -2.62 : .30, w: v ? 8.6 : 7.6, h: v ? 2.1 : 3.7, xmin: 0, xmax: 16, ymin: 0, ymax: 320, xs: [0, 5, 10, 15], ys: [0, 100, 200, 300], xt: 't (s)', yt: 'W (J)', size: S * .74 }); g.axes(al * kg); if (u > 0) g.trace(PWtrav, PWe, Math.min(u, 15), al * kg, { w: .11, n: 260 }); g.trace(q_ => 19.6 * q_, PWp, 15, al * kg * kr, { w: .08, tirets: 1 }); }
      if (kr > 0 || k3 > 0) { const ye = v ? -5.08 : -3.35; Dc.eq([{ f: [e_(PWj(294)), t_(PWs(15, 0))] }, { t: ' ≈ ', al: Math.max(.001, kp) }, { b: [p_(PWw(20))], c: P.orange, al: Math.max(.001, kp) }], cx, ye + (v ? .05 : .15), v ? .62 : .76, al * Math.max(kr, k3)); }
      if (k3 > 0) { PWcharge(cx - (v ? 1.6 : 1.7), v ? -2.0 : 1.0, v ? 3.3 : 4.5, .62 + .06 * seg(t, b(3), b(3) + 4), t, al * k3); lab(PWw(20), cx + (v ? 2.6 : 3.1), v ? -.95 : 2.75, al * k(3, 'chargeur', .3, .2), P.orange, S * 1.3); }
    },
    /* a horse, a kettle, a car, a wind turbine, a power station */
    4(t) {
      const { v, s, al, T, k, b } = ici(4, t), S = v ? .44 : .58; fond(al); const lg = Math.log, H = v ? 7.1 : 4.7, y0 = v ? -3.45 : -1.75, dx = v ? 2.19 : 4.12, xi = i => (i - 2) * dx, lb = v ? 1.15 : 1.7, D_ = [s + .3, T(1, 'bouilloire', -.4), T(2, 'auto', -.3), T(2, 'eolienne', -.3), T(3, 'darl', -.5)], M = [950, 1750, 1.16e5, 3.5e6, 4.1e9], m = Math.exp(keys(t, lg(M[0]), [[D_[1] - .6, D_[1], lg(M[1])], [D_[2] - .8, D_[2], lg(M[2])], [D_[3] - .8, D_[3], lg(M[3])], [D_[4] - .9, D_[4], lg(M[4])]]));
      const vw = v ? 2.05 : 3.85, vh = v ? 1.95 : 2.2, yv = v ? -4.62 : -3.0; for (let i = 0; i < 5; i++) { const a = al * seg(t, D_[i] - .3, D_[i] + .1); if (a < .01) continue; Dc.vue(xi(i), yv, vw, vh, a, (w, h) => PWscene(i, w, h, t), { r: .1 }); const r = ez(seg(t, D_[i], D_[i] + .7)), hb = Math.max(.03, PWP[i] / m * H * r); D.plaque(xi(i), y0 + hb / 2, lb, hb, PWp, a, Math.min(.05, hb / 3)); const kl = [k(0, 'w750'), k(1, 'w1500'), k(2, 'kw100'), k(2, 'mw3'), k(3, 'mw3500')][i]; Dc.mot(PWpow(i), xi(i), y0 + hb + (v ? .38 : .42), S * (i === 4 && v ? .92 : 1), al * kl * (i ? 1 : 1 - k(1, 'deux', .6, 0) * (1 - seg(t, D_[2] - .9, D_[2] - .5))), { c: PWpt, w: 800 }); }
      D.ligne([[-(v ? 5.45 : 10.2), y0], [v ? 5.45 : 10.2, y0]], '#8a93a8', .05, al);
      const kv = k(0, 'cv', .4, .1) * (1 - seg(t, D_[1] - .7, D_[1] - .3)); lab(_('1 cheval-vapeur (hp)|= 746 W', '1 horsepower (hp)|= 746 W'), v ? 1.0 : -2.6, v ? .6 : 1.0, al * kv, P.or, S * 1.12);
      const kd = k(1, 'deux', .5, .1) * (1 - seg(t, D_[2] - .9, D_[2] - .5)); if (kd > 0) { const h1 = 750 / m * H, x = xi(0); D.plaque(x, y0 + h1 * 1.5 + .02, lb, h1 - .04, '#ffd9b8', al * kd, .05); D.ligne([[x - lb / 2, y0 + 2 * h1], [xi(1) + lb / 2, y0 + 2 * h1]], PWpt, .05, al * kd, { tirets: 1 }); lab(_('2 chevaux', '2 horses'), x, y0 + 2 * h1 + (v ? .95 : .5), al * kd, P.or, S * (v ? .94 : 1)); D.big(PWpow(0), x, y0 + h1 / 2, S * (v ? .78 : .94), al * kd, { c: '#ffffff', w: 800, note: false }); D.big(PWpow(0), x, y0 + h1 * 1.5, S * (v ? .78 : .94), al * kd, { c: PWpt, w: 800, note: false }); }
      const x5 = [[2, 67, _('bouilloires', 'kettles'), D_[3]], [3, 30, _('autos', 'cars'), D_[4]], [4, 1200, _('éoliennes', 'turbines'), 1e9]]; for (const [i, n, nom, fin] of x5) { const a = al * seg(t, D_[i] + 1.0, D_[i] + 1.4) * (1 - seg(t, fin - .9, fin - .5)); if (a > .01) lab('≈ ' + Dc.nb(n) + '|' + nom, xi(i) - (v ? 1.98 : 2.78), y0 + H * .62, a, P.gris, S * .92); }
      const kc = k(3, 'cinq', .4, .2); if (kc > 0) { const X = v ? xi(2) - .75 : xi(1) + .2, Y = v ? 1.4 : 2.0, r = v ? 1.15 : 1.2, sect = (a, e, c) => { const Q = [[X, Y]]; for (let i = 0; i <= 40; i++) { const g = Math.PI / 2 - L(a, e, i / 40) * 2 * Math.PI; Q.push([X + Math.cos(g) * r, Y + Math.sin(g) * r]); } D.ligne(Q, '#ffffff', .05, al * kc, { ferme: 1, plein: c }); }; sect(.2, 1, '#cfd7e4'); sect(0, .2, PWp); lab(_('électricité|de l’Ontario', 'Ontario’s|electricity'), X, Y - r - (v ? .72 : .75), al * kc, P.gris, S * .95); Dc.mot('1/5', X + r * .95, Y + r * .85, S * 1.3, al * kc, { c: PWpt, w: 820, al: 'left' }); }
    },
    /* power and speed */
    5(t) {
      const { v, s, al, T, k, b } = ici(5, t), S = v ? .50 : .60, q2 = ez(seg(t, b(1) - .5, b(1) + .1)), k4 = seg(t, b(3) - .4, b(3) + .1), z = v ? L(.92, .315, q2) : L(1.15, .515, q2), y = v ? L(-1.3, 1.2, q2) : -.35, xa = v ? L(-.4, -4.55, q2) : L(-3.2, -6.2, q2), q = seg(t, b(1) + .15, T(1, 'm28', .5)), x = xa + 28 * z * q, dx = -(Math.min(t, b(1) - .4) - s) * 9; Dc.ciel('jour', al, { y }); Dc.nuage((v ? 2 : 4) + dx * .02, v ? 4.6 : 3.2, 2.4, .85 * al); Dc.collines(y, 1.0, al, { dx: dx * .15 }); D.plaque(0, y - 6, 40, 12, '#93c97c', al, 0); Dc.sol(y, 'route', al, { dx, h: v ? 1.5 : 1.45, z: z });
      if (q2 > .5 && q > 0) D.groupe(al * .30, () => Dc.auto(xa, y - .12, z, { c: '#1f7ae0', ombre: 0 })); Dc.auto(x, y - .12, z, { c: '#1f7ae0', d: (t - s) * 28 * (q2 < 1 || q < 1 ? .35 : 0), al }); const kf = k(0, 'f500', .4, .1) * (1 - q2), lf = v ? 2.2 : 2.9; if (kf > 0) { Dc.vec(x + 2.2 * z, y + .62 * z, lf * kf, 0, PWf, { al: al * kf, w: .22 }); Dc.vec(x - 2.2 * z, y + .62 * z, -lf * kf, 0, '#a0522d', { al: al * kf, w: .22 }); Dc.mot(PWn_(500), x + 2.2 * z + lf * .5, y + .62 * z + .62, S * 1.1, al * kf, { c: PWf, w: 780 }); Dc.mot(v ? _('air et|frottement', 'air and|friction') : _('air et frottement', 'air and friction'), x - 2.2 * z - lf * .5 - (v ? .35 : .5), y + .62 * z + (v ? .95 : .62), S * .95, al * kf, { c: '#8f4526', w: 740 }); }
      Dc.cadran(v ? 3.6 : 8.4, v ? 4.35 : 2.75, v ? 1.05 : 1.15, L(100, 120, k4), 160, { n: 8, unit: 'km/h', c: PWv, al }); const kt = seg(t, b(1) - .2, b(1) + .2) * (1 - k4); if (kt > 0) { Dc.chrono(v ? -.2 : 2.6, v ? 4.35 : 2.55, v ? .72 : .78, q, al * kt, { dec: 2, tour: 1 }); D.ligne([[xa, y - .95], [xa, y - .2]], PWe, .05, al * kt, { tirets: 1 }); Dc.vec(xa, y - .85, 28 * z * q, 0, PWe, { al: al * kt * seg(q, .05, .15), w: .16 }); D.big(Dc.q(28, 0, 'm'), xa + 14 * z, y - .85 - (v ? .40 : .37), S * 1.0, al * kt * seg(q, .8, 1), { c: '#ffffff', w: 780, note: false }); }
      const yc = v ? -3.0 : -3.0, ky = seg(t, b(1) - .3, b(1) + .1); D.carte(0, v ? -3.15 : -3.0, v ? 10.9 : 20.4, v ? 5.0 : 2.35, al * ky, '#ffffff'); const kj = k(1, 'j14', .4, .1), kp = k(2, 'kw14', .5, .1), kfv = k(2, 'force', .35, 0), P0 = (X, Y, z_) => { const A = al * kp * (1 - k4), g = [p_('P'), ' = ', p_(Dc.q(14, 0, 'kW'))]; Dc.eq([{ b: g, c: P.orange }], X, Y, z_, A * (1 - kfv)); Dc.eq([{ b: [p_('P'), ' = ', f_('F'), ' ', v_('v'), ' = ', p_(Dc.q(14, 0, 'kW'))], c: P.orange }], X, Y, z_, A * kfv); };
      if (v) { Dc.eq([{ t: _('en 1 s : ', 'in 1 s: '), w: 700, c: PWtt }, f_(PWn_(500)), ' × ', e_(Dc.q(28, 0, 'm')), ' = ', e_(PWj(14000))], 0, -1.45, S * .98, al * kj * (1 - k4)); P0(0, -3.2, S * 1.6); if (k4 > 0) [[100, 500, 28, 14, 1], [120, 660, 33, 22, k(3, 'kw22', .5, .1)]].forEach(([vv, F, vs, w, a], i) => { const Y = -1.45 - i * 2.05; Dc.eq([f_(PWn_(F)), ' × ', v_(Dc.q(vs, 0, 'm/s')), ' = ', p_(Dc.q(w, 0, 'kW'))], 0, Y, S * 1.0, al * k4 * a); D.plaque(-4.9 + 9.6 * w / 22 / 2, Y - .82, 9.6 * w / 22, .55, PWp, al * k4 * a, .05); D.big(vv + ' km/h', -4.9 + 1.35, Y - .82, S * .86, al * k4 * a, { c: '#ffffff', w: 760, note: false }); }); }
      else { Dc.eq([{ t: _('chaque seconde : ', 'every second: '), w: 700, c: PWtt }, f_(PWn_(500)), ' × ', e_(Dc.q(28, 0, 'm')), ' = ', e_(PWj(14000))], L(0, -4.75, seg(kp, 0, .6)), yc, S * L(1.25, .85, seg(kp, 0, .6)), al * kj * (1 - k4)); P0(5.4, yc, S * 1.5); if (k4 > 0) [[100, 500, 28, 14, 1], [120, 660, 33, 22, k(3, 'kw22', .5, .1)]].forEach(([vv, F, vs, w, a], i) => { const Y = -2.48 - i * 1.02; D.plaque(-9.8 + 8.8 * w / 22 / 2, Y, 8.8 * w / 22, .72, PWp, al * k4 * a, .05); D.big(vv + ' km/h', -9.8 + 1.5, Y, S * .92, al * k4 * a, { c: '#ffffff', w: 760, note: false }); Dc.eq([f_(PWn_(F)), ' × ', v_(Dc.q(vs, 0, 'm/s')), ' = ', p_(Dc.q(w, 0, 'kW'))], 5.0, Y, S * 1.08, al * k4 * a); }); }
    },
    /* back to the tower */
    6(t) {
      const { v, s, al, T, k, b } = ici(6, t), S = v ? .50 : .58; fond(al); const V = v ? [0, 3.35, 10.9, 4.75] : [-7.0, 0, 6.4, 8.6], qa = seg(t, T(1, 'm35', -.8), T(1, 'w96', -.2)), qb = seg(t, T(2, 'm752', -.6), T(2, 'w426', -.2)); Dc.vue(...V, al, (w, h) => { const z = v ? .0079 : .0133, y = -h / 2 + (v ? .35 : .55), x = v ? 0 : -.75; PWville(x, y, z, Math.max(.0, qb), qa, 1, { nx: v ? 3.4 : 2.0, ny: h / 2 - .7, ka: seg(t, b(2) - .3, b(2)), kb: seg(t, b(1) - .3, b(1)) }); const xh = x + (v ? 1.25 : 1.35), kh = k(0, 'h342', .3, .2); Dc.cote(xh, y, xh, y + 342 * z, '', kh, { c: PWe, w: .08, bouts: 1 }); D.ligne([[x - .5, y + 342 * z], [xh + .15, y + 342 * z]], PWe, .045, kh, { tirets: 1 }); Dc.mot(Dc.q(342, 0, 'm'), xh + .18, y + 171 * z, S * 1.1, kh, { al: 'left', c: PWe, w: 780 }); });
      const X0 = v ? -3.0 : -.9, W = v ? 6.2 : 6.6, YA = v ? -.08 : 2.55, dy = v ? 3.1 : 3.7, h = v ? .64 : .74, pas = v ? .74 : .86, ke = k(0, 'kj201', .5, .3), kf = k(3, 'diff', .4, .2), r = v ? .92 : 1.12; [[0, 1, 6, PWlent, qa, 35, _('35 min', '35 min'), 96, k(1, 'w96', .3, .3), _('la plupart des gens', 'most people'), 1.7, seg(t, b(1) - .3, b(1))], [1, 2, 1, PWrec, qb, PWrec, _('7 min 52 s', '7 min 52 s'), 426, k(2, 'w426', .3, .3), _('le record', 'the record'), 6.8, seg(t, b(2) - .3, b(2))]].forEach(([i, m, qui, tt, qq, M, d, w, kw, nom, ps, ap]) => {
        const Y = YA - i * dy, A = al * Math.max(ke, .0); if (A < .01) return; PWrond(null, v ? -4.2 : -2.35, Y - pas, r, (t - s) * ps, m, qui, A); Dc.mot(nom, X0, Y + (v ? .66 : .74), S * .98, A, { al: 'left', c: INK, w: 760 }); PWbarres(X0, Y, W, h, pas, [[201 * ke, 201, PWe, ke >= 1 ? Dc.q(201, 0, 'kJ') : '', 1], [Math.max(.01, tt * qq), 35, PWt, qq >= 1 ? d : PWms(tt * qq), ap, i ? 'out' : qq > .6 ? 'in' : 'out'], [Math.max(.01, w * kw), 426, PWp, kw >= 1 ? PWw(w) : '', kw, i ? 'in' : 'out']], A, S);
      });
      if (kf > 0 && !v) { const x = 8.15; for (const [Y, s_, pl] of [[YA, _('même travail', 'same work'), P.vert], [YA - dy - 2 * pas, '× 4' + dv + '4', P.orange]]) lab(s_, x + (pl === P.vert ? .0 : -.55), Y, al * kf, pl, S); } if (kf > 0 && v) { lab(_('même|travail', 'same|work'), 4.4, YA - dy * .5 + .35, al * kf, P.vert, S * .9); lab('× 4' + dv + '4', 4.4, YA - dy - 2 * pas, al * kf, P.orange, S); }
    },
    bilan(t) {
      const { v, s, al, T, k, b } = ici('bilan', t), S = v ? .52 : .60; fond(al); const W = v ? [[0, 3.55, 10.8, 4.3], [0, -.55, 10.8, 3.5], [0, -4.0, 10.8, 3.0]] : [[-6.95, -.1, 6.5, 7.9], [0, -.1, 6.5, 7.9], [6.95, -.1, 6.5, 7.9]], k0 = k(0, 'puiss', .5, .1), k1 = k(1, 'temps', .7, .1), k2 = seg(t, b(2) - .2, b(2) + .3);
      if (k0 > 0) { const [x, y, w, h] = W[0]; D.carte(x, y, w, h, al * k0, '#ffffff'); Pw(x, y + (v ? 1.0 : 2.35), v ? .80 : 1.0, al * k(0, 'travail', .5, .1)); const zj = (v ? 8.4 : 5.4) / 5, yb = y + (v ? -.72 : -.35); for (let i = 0; i < 5; i++) D.plaque(x + (i - 2) * zj, yb, zj - .1, .72, i ? PWe : PWp, al * k0 * seg(t, T(0, 'travail') + i * .25, T(0, 'travail') + i * .25 + .2), .05); Dc.cote(x - 2.5 * zj + .08, yb - .6, x - 1.5 * zj - .08, yb - .6, '', al * k(0, 'watt', .6, 0), { c: PWtt, w: .06, bouts: 1 }); Dc.mot(PWs(1, 0), x - 2 * zj, yb - 1.0, S * .92, al * k(0, 'watt', .6, 0), { c: PWtt, w: 760 }); Dc.eq([{ b: [p_('1 W'), ' = ', e_('1 J'), ' ÷ ', t_('1 s')], c: P.orange }], x + (v ? 1.6 : 0), y + (v ? -1.62 : -2.75), v ? .62 : .66, al * k(0, 'watt', .3, .2)); }
      Dc.vue(...W[1], al * k1, (w, h) => { const z = v ? .62 : .88, y = -h / 2 + (v ? .35 : 1.5), x = v ? -4.3 : -2.35, u = ((t - T(1, 'temps', -.7)) * 1.0); D.plaque(0, 0, 40, 40, '#eaf0f7', 1, 0); D.plaque(0, y - 3, 40, 6, '#d6c3a2', 1, 0); D.plaque(0, y - .06, 40, .12, '#b79f78', 1, 0); PWmarches(x, y, z, 1, 17, 1, { palier: v ? 1.9 : 1.5, sol: 1 }); const s1 = 17 * cl(u / 2.5) + 1.6 * cl((u - 2.5) / .6), s2 = 17 * cl(u / 10); PWgrimpe(x, y, z, s1, 2, { qui: 1, short: 1, fin: cl((u - 2.8) / .4) }); PWgrimpe(x, y, z, s2, 1, { qui: 6, fin: u > 10 ? cl((u - 10) / .3) : 0 }); if (v) { lab(PWs(2.5) + '|' + PWw(706), 2.35, .85, k(1, 'plus', .4, .2), P.orange, S * .95); lab(PWs(10, 0) + '|' + PWw(176), 4.35, -.42, k(1, 'plus', .1, .4), P.gris, S * .95); } else { lab(PWs(2.5) + '|' + PWw(706), -1.6, 2.7, k(1, 'plus', .4, .2), P.orange, S); lab(PWs(10, 0) + '|' + PWw(176), 1.95, -1.55, k(1, 'plus', .1, .4), P.gris, S); } });
      Dc.vue(...W[2], al * k2, (w, h) => { const z = v ? .78 : .92, y = -h / 2 + (v ? .8 : 2.4), x = v ? -2.4 : -.55, dx = -(t - s) * 6; Dc.ciel('jour', 1, { y }); Dc.nuage(1.6, h / 2 - 1.0, 2.0, .8); Dc.collines(y, .9, 1, { dx: dx * .1 }); Dc.sol(y, 'route', 1, { dx }); Dc.auto(x, y - .1, z, { c: '#1f7ae0', d: (t - s) * 9 }); const kf = k(2, 'force', .3, .2), kv = k(2, 'vitesse', .3, .2); Dc.vec(x + 2.2 * z, y + .5 * z, (v ? 1.5 : 1.25) * Math.max(kf, .01), 0, PWf, { al: kf, w: .2 }); Dc.vec(x - .6 * z, y + 1.95 * z, (v ? 2.0 : 1.9) * Math.max(kv, .01), 0, PWv, { al: kv, w: .2 }); Dc.mot('F', x + 2.2 * z + (v ? .7 : .6), y + .5 * z + .45, S, kf, { c: PWf, w: 780 }); Dc.mot('v', x - .6 * z + (v ? 2.25 : 2.12), y + 1.95 * z, S, kv, { c: PWv, w: 780 }); Dc.eq([{ b: [p_('P'), ' = ', f_('F'), ' ', v_('v')], c: '#ffffff' }], v ? 3.3 : 0, v ? .1 : 2.45, v ? .82 : .95, k(2, 'vitesse', .1, .4)); });
    }
  };
}
