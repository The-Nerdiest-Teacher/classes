/* Safety equipment. A car of 1 200 kg and a dummy of 60 kg at 50 km/h = 13.9 m/s: 834 kg·m/s and 5 800 J for the dummy, whatever the equipment.
   Stop in 5 cm: 116 000 N during 7 ms. In 60 cm (the front that folds): 9 700 N, 86 ms. In 80 cm (belt and airbag too): 7 250 N, 115 ms.
   A head of 5.0 kg dropped from 2.0 m: 98 J; 3 mm: 33 000 N, 2 cm of foam: 4 900 N. A dummy of 80 kg on a rope: 4 700 N, or 13 000 N with a rope ten times stiffer.
   The dummy and the car cut open are the drawings of the SPH3U lesson "proteger", under other names. z = units of the picture for one metre; (x, y) of the car = the ground under its middle before the crash: its nose is at +2.17 m */
const PTv = 13.9;
const PTc = (q, D = .6, v = PTv) => q <= 0 ? v * q : q < 2 * D / v ? v * q - v * v / (4 * D) * q * q : D;
const PTvit = (q, D = .6, v = PTv) => q <= 0 ? v : q < 2 * D / v ? v - v * v / (2 * D) * q : 0;
const PTlibre = (q, D = .6, v = PTv, G = .33, e = .05) => { const a = v * v / (2 * D), qa = Math.sqrt(2 * G / a), q1 = qa < 2 * D / v ? qa : (D + G) / v, x1 = v * q1, F = Math.max(x1, D + G) + e, r = F - x1; return q < q1 ? [v * q, v, q1] : [x1 + PTc(q - q1, r, v), PTvit(q - q1, r, v), q1]; };
const PTh = (s, t) => s - .33 * (Math.sin(t * Math.PI / 180) + .2756);
const PTcible = (g, x, y, r) => { g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = '#241d3a'; for (const a of [0, Math.PI]) { g.beginPath(); g.moveTo(x, y); g.arc(x, y, r, a, a + Math.PI / 2); g.closePath(); g.fill(); } g.strokeStyle = '#241d3a'; g.lineWidth = r * .16; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); };
const PTpeau = { peau: '#ecc067', haut: '#e98a3a', bas: '#dcae55', pied: '#4a5068', coiffure: 'aucune' };
const PTmann = (x, y, z, o = {}) => Dc.perso(x, y, z, { ...PTpeau, ombre: 0, ...o, dans: (g, J) => { const { ep, hanche, tete, b1, j1 } = J; g.fillStyle = PTpeau.peau; g.beginPath(); g.arc(tete[0] + .03, tete[1] + .01, .072, 0, 7); g.fill(); PTcible(g, tete[0] + .012, tete[1] + .012, .05); PTcible(g, hanche[0], hanche[1], .036); PTcible(g, j1[0][0], j1[0][1], .034); if (o.dedans) o.dedans(g, J); } });
const PTassis = (x, y, z, m, se = 1, dedans) => PTmann(x, y, z, { sens: se, hanche: [-.36 + (m.s || 0), .57], pose: { t: m.t ?? -16, te: m.te ?? 10, b1: m.b1 || [60, 80], b2: m.b2 || [55, 78], j1: [88 - (m.s || 0) * 26, 70], j2: [80 - (m.s || 0) * 22, 74] }, mains: m.mains === 0 ? undefined : m.mains || [[.0 + (m.w || 0), .87], [.02 + (m.w || 0), .9]], coude: -1, dedans });
const PTroue = (g, x, y, r) => { for (const [c, k] of [['#23263c', 1], ['#c3cad8', .62], ['#8b93a6', .5], ['#e9edf5', .16]]) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r * k, 0, 7); g.fill(); } };
function PTauto(x, y, z, o = {}) {
  const al = o.al ?? 1; if (al < .01) return; const se = o.sens || 1, c = o.c || 0, e = o.e || 0, col = o.col || '#2f6fc4', ou = o.ouvert ?? 1, vx = o.vieux ? 1 : 0, w = -(o.w ?? .31 * e);
  const A = [.98 - .40 * e, 1.0 + .06 * e], R1 = [.16 - .16 * e, 1.45 - .12 * e], Fx = .9 - .46 * e, W = 1.19, k = 1 - c / W, X = u => u <= .98 ? A[0] - (.98 - u) : A[0] + (u - .98) * k, tri = (u, m, b) => Math.max(0, 1 - Math.abs(u - m) / b);
  const haut = u => { const s = (u - .98) / W; return A[1] - (vx ? .04 * s + .10 * s ** 4 : .07 * s + .26 * s ** 3) + c * (.55 * tri(u, 1.56, .3) - .10 * tri(u, 1.26, .14) - .05 * tri(u, 1.9, .14)); };
  const wf = Math.min(1.35 - .40 * e, X(2.17) - .36), aile = vx ? .16 : 0;
  D.groupe(al, () => {
    if (o.ombre !== 0) Dc.ombre(x - .1 * z * se, y, 4.6 * z);
    Dc.plume(x, y, z, { sens: se }, (g, p) => {
      const deg = (a, b, y1, y0) => { const r = g.createLinearGradient(0, y1, 0, y0); r.addColorStop(0, a); r.addColorStop(1, b); return r; };
      /* the outside of the car */
      g.beginPath(); g.moveTo(-1.72, .27); g.lineTo(-2.1, .29); g.quadraticCurveTo(-2.22, .32, -2.22, .48); g.lineTo(-2.2 - aile * .3, .78); if (vx) { g.lineTo(-2.3, 1.13); g.lineTo(-1.62, 1.04); } else { g.quadraticCurveTo(-2.19, .96, -2.02, .98); g.lineTo(-1.62, 1.01); }
      g.quadraticCurveTo(-1.12, 1.44, -.74, 1.46); if (e > .02) g.lineTo(-.28, 1.46 - .06 * e); g.lineTo(R1[0] - .08, R1[1] + .005); g.quadraticCurveTo(R1[0] + .06, R1[1] - .01, R1[0] + .16, R1[1] - .1); g.lineTo(A[0], A[1]); for (let i = 1; i <= 30; i++) { const u = .98 + 1.12 * i / 30; g.lineTo(X(u), haut(u)); }
      g.quadraticCurveTo(X(2.17), haut(2.13) - .03, X(2.17), .56); g.lineTo(X(2.17), .37); g.quadraticCurveTo(X(2.17), .27, X(2.05), .27); g.closePath(); g.fillStyle = deg(clair(col, .16), sombre(col, .22), 1.45, .27); g.fill(); g.strokeStyle = sombre(col, .42); g.lineWidth = .022; g.stroke();
      p(`M${X(2.17) - .02} .36 h.05 v.12 h-.05 Z`, '#c9d1de'); g.fillStyle = '#fff3c4'; g.beginPath(); g.ellipse(X(2.1), haut(2.1) - .1, .055 * (c > .3 ? .8 : 1), .075, 0, 0, 7); g.fill(); g.fillStyle = '#d8322a'; g.beginPath(); g.ellipse(-2.17, .74, .045, .085, 0, 0, 7); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = .02; g.beginPath(); g.moveTo(-2.05, .84); g.lineTo(A[0] - .1, .88); for (let i = 1; i <= 12; i++) { const u = .98 + 1.0 * i / 12; g.lineTo(X(u), haut(u) - .13 - .05 * i / 12); } g.stroke();
      /* closed: windows and doors */
      const vitre = [[-1.36, 1.04], [-.98, 1.345], [-.72, 1.385], [R1[0] - .05, R1[1] - .07], [A[0] - .14, A[1] + .0], [-1.36, 1.0]];
      if (ou < .99) { g.globalAlpha = 1 - ou; g.fillStyle = deg('#5b7291', '#a9c0da', 1.4, 1.0); g.beginPath(); vitre.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.closePath(); g.fill(); g.strokeStyle = sombre(col, .3); g.lineWidth = .05; g.beginPath(); g.moveTo(-.62, 1.39); g.lineTo(-.6, 1.0); g.stroke(); g.lineWidth = .02; g.beginPath(); g.moveTo(-.6, 1.0); g.lineTo(-.62, .34); g.moveTo(.72, .98); g.lineTo(.74, .45); g.stroke(); if (o.mann) { g.fillStyle = '#241d3a'; g.beginPath(); g.arc(-.5, 1.17, .1, 0, 7); g.fill(); } g.globalAlpha = 1; }
      /* open: the cabin */
      if (ou > .01) { g.globalAlpha = ou; g.beginPath(); g.moveTo(-1.56, .97); g.quadraticCurveTo(-1.1, 1.36, -.74, 1.39); if (e > .02) g.lineTo(-.28, 1.39 - .06 * e); g.lineTo(R1[0] - .06, R1[1] - .065); g.lineTo(A[0] - .13, A[1] - .02); g.lineTo(Fx, .9); g.lineTo(Fx, .42); g.lineTo(Fx - .22, .335); g.lineTo(-1.3, .335); g.lineTo(-1.6, .5); g.closePath(); g.fillStyle = deg('#fbfcff', '#dfe6f3', 1.4, .34); g.fill(); g.strokeStyle = o.cadre || '#3c4a6b'; g.lineWidth = o.cadre ? .045 + .03 * (o.ck ?? 1) : .045; g.stroke(); g.globalAlpha = 1; }
    });
    if (ou > .01) D.groupe(ou, () => {
      Dc.plume(x, y, z, { sens: se }, (g, p) => {
        const S = '#8794b0', S2 = '#a9b4cb'; p('M-.7 .34 H-.62 V1.385 H-.7 Z', '#ced6e6'); p('M-1.46 .40 C-1.46 .36 -.92 .36 -.88 .40 V.47 C-.9 .52 -1.4 .53 -1.44 .5 Z', S); p('M-1.5 .46 C-1.42 .44 -1.34 .46 -1.34 .52 L-1.42 .96 C-1.44 1.02 -1.56 1.0 -1.56 .93 Z', S2);
        p('M-.76 .36 H-.02 V.39 H-.76 Z', '#59607a'); p('M-.62 .40 C-.62 .37 -.02 .37 .04 .41 V.47 C.02 .53 -.55 .51 -.6 .5 Z', S); p('M-.68 .44 C-.6 .41 -.52 .45 -.53 .5 L-.68 1.0 C-.71 1.06 -.83 1.04 -.82 .96 Z', S2); p('M-.76 1.02 L-.79 1.12', null, '#59607a', .025); p('M-.73 1.1 C-.70 1.1 -.69 1.13 -.7 1.16 L-.74 1.28 C-.75 1.31 -.84 1.29 -.83 1.25 L-.8 1.13 C-.79 1.1 -.76 1.09 -.73 1.1 Z', S2, '#7683a0', .012);
        g.save(); g.translate(w, 0); p('M.46 1.0 C.6 1.03 .8 1.02 .92 .97 V.62 L.66 .58 C.56 .7 .5 .84 .46 1.0 Z', ['#59658a', '#39435f', 1.02, .58]); p('M-.02 .92 L.56 .7', null, '#39435f', .06); g.restore();
      });
      if (o.bebe) PTbebe(x + se * -1.13 * z, y + .5 * z, z * .92, { sens: se });
      const J = o.mann ? PTassis(x, y, z, { ...o.mann, w: o.mann.w ?? 0 }, se, g => { /* the belt goes under the front arm */ if (!(o.ceinture > .01)) return; const a = (o.mann.t ?? -16) * Math.PI / 180, h = [-.36 + (o.mann.s || 0), .57], P = (u, d) => [h[0] + Math.sin(a) * u + Math.cos(a) * d, h[1] + Math.cos(a) * u - Math.sin(a) * d]; g.globalAlpha = o.ceinture; for (const [c2, l] of [['#ffffff', .072 + (o.ce || 0)], [o.cc || '#1a49bd', .048 + (o.ce || 0)]]) { g.strokeStyle = c2; g.lineWidth = l; g.beginPath(); g.moveTo(-.665, 1.2); g.lineTo(...P(.47, -.01)); g.quadraticCurveTo(...P(.43, .115), ...P(.30, .125)); g.lineTo(...P(.06, .10)); g.moveTo(...P(.07, .115)); g.quadraticCurveTo(...P(-.02, .13), ...P(-.05, .02)); g.lineTo(-.47, .43); g.stroke(); } g.globalAlpha = 1; }) : null;
      Dc.plume(x, y, z, { sens: se }, (g, p) => {
        g.save(); g.translate(w, 0); if (o.sac > .01) { const s = o.sac, q = o.presse || 0; g.save(); g.translate(-.035, .925); g.rotate(-.40); const rx = .175 * s * (1 - .26 * q), ry = .325 * s * (1 + .05 * q), r = g.createRadialGradient(-rx * 1.2, .05, .02, -rx, 0, .4); r.addColorStop(0, '#ffffff'); r.addColorStop(1, '#cfd9ea'); g.fillStyle = r; g.strokeStyle = '#7f8db0'; g.lineWidth = .014; g.beginPath(); g.moveTo(0, -ry * .55); g.bezierCurveTo(-rx * .02, -ry * .95, -rx * .45, -ry * 1.03, -rx, -ry); g.bezierCurveTo(-rx * 1.75, -ry * .94, -rx * 2, -ry * .5, -rx * 2, 0); g.bezierCurveTo(-rx * 2, ry * .5, -rx * 1.75, ry * .94, -rx, ry); g.bezierCurveTo(-rx * .45, ry * 1.03, -rx * .02, ry * .95, 0, ry * .55); g.closePath(); g.fill(); g.stroke(); g.strokeStyle = 'rgba(110,126,166,.55)'; g.lineWidth = .011; for (const f of [-1, 1]) { g.beginPath(); g.moveTo(-rx * .05, f * ry * .3); g.quadraticCurveTo(-rx * .5, f * ry * .82, -rx * 1.15, f * ry * .9); g.moveTo(-rx * .2, f * ry * .12); g.quadraticCurveTo(-rx * .7, f * ry * .4, -rx * 1.1, f * ry * .42); g.stroke(); } g.restore(); }
        p('M.052 1.085 L-.10 .755', null, '#23263c', .042); g.restore();
        if (o.puce) { p('M.76 .5 L.73 .6 L.56 .7 L-.02 .92', null, '#c98a00', .014); g.save(); g.translate(.765, .455); g.scale(o.puce, o.puce); p('M-.085 -.055 H.085 V.055 H-.085 Z', '#1f7a5a', '#0d3d2e', .01); p('M-.04 -.025 H.04 V.03 H-.04 Z', '#1c2236'); g.restore(); const q = o.signal || 0, Q = [[.76, .5], [.73, .6], [.56, .7], [-.02, .92]]; if (q > .01 && q < .99) { const n = Math.min(2, Math.floor(q * 3)), f = q * 3 - n; g.fillStyle = '#ffd23f'; g.strokeStyle = '#8a5600'; g.lineWidth = .012; g.beginPath(); g.arc(L(Q[n][0], Q[n + 1][0], f), L(Q[n][1], Q[n + 1][1], f), .036, 0, 7); g.fill(); g.stroke(); } }
      });
      if (o.sacdevant) o.sacdevant(J);
    });
    Dc.plume(x, y, z, { sens: se }, g => { for (const X0 of [-1.35, wf]) { g.fillStyle = '#1d2036'; g.beginPath(); g.arc(X0, .31, .385, 0, Math.PI); g.closePath(); g.fill(); PTroue(g, X0, .31, .315); } });
  });
}
function PTbebe(x, y, z, o = {}) {
  Dc.plume(x, y, z, { sens: o.sens, al: o.al }, (g, p) => {
    if (!o.nu) p('M-.27 0 H.2 L.14 .09 H-.2 Z', '#39435f'); if (!o.nu) p('M.30 .56 C.36 .56 .37 .5 .34 .42 C.28 .22 .18 .06 .0 .05 C-.14 .04 -.26 .08 -.33 .2 C-.36 .26 -.3 .31 -.25 .27 C-.2 .19 -.12 .16 .0 .17 C.12 .19 .19 .32 .23 .5 C.24 .54 .26 .56 .30 .56 Z', ['#c9485b', '#8d2b3d', .56, .04], '#6d1f2e', .012);
    p('M.0 .21 C.09 .22 .16 .34 .15 .42 C.12 .48 .0 .46 -.04 .4 C-.08 .33 -.08 .22 .0 .21 Z', '#7bc0e8'); g.lineCap = 'round'; g.strokeStyle = '#7bc0e8'; g.lineWidth = .085; g.beginPath(); g.moveTo(-.02, .26); g.lineTo(-.17, .3); g.lineTo(-.24, .24); g.stroke(); g.strokeStyle = '#ecc067'; g.lineWidth = .045; g.beginPath(); g.moveTo(.06, .38); g.lineTo(-.06, .34); g.lineTo(-.12, .38); g.stroke(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(-.25, .25, .04, 0, 7); g.fill();
    if (!o.nu) p('M.12 .44 L.02 .3 L-.02 .22', null, '#23263c', .03); g.fillStyle = '#ecc067'; g.beginPath(); g.arc(.145, .535, .098, 0, 7); g.fill(); PTcible(g, .15, .54, .042);
  });
}
const PTmur = (x, y, h, al = 1, sens = 1) => { if (al < .01) return; D.groupe(al, () => { const w = 14, m = x + sens * w / 2; D.plaque(m, y + h / 2, w, h, '#b4bccb', 1, 0); D.plaque(x + sens * .22, y + h / 2, .44, h, '#8d97ab', 1, 0); for (let i = 0; i * .9 < h; i++) D.ligne([[x, y + i * .9], [x + sens * .44, y + i * .9 + .45]], '#ffd23f', .2, .9); D.ligne([[x + sens * .46, y + h], [x + sens * w, y + h]], '#dfe4ee', .12, 1); }); };
const PTsalle = (y, al = 1, o = {}) => { if (al < .01) return; D.groupe(al, () => { D.plaque(0, 0, 40, 30, '#e6ebf5', 1, 0); D.plaque(0, y + 1.2, 40, 2.4, '#d8dfed', 1, 0); Dc.sol(y, 'beton', 1); for (let i = -9; i <= 9; i++) D.ligne([[i * 2.4 + mod(o.dx || 0, 2.4), y - .28], [i * 2.4 + 1.2 + mod(o.dx || 0, 2.4), y - .28]], '#ffd23f', .09, .9); }); };const PTtete = (x, y, z, o = {}) => { const m = o.m ?? .03, k = o.k || 0, r = .105, e = m * (1 - k); Dc.plume(x, y, z, { al: o.al, rot: o.rot }, (g, p) => {
  const cy = r + e + (m ? .006 : 0); if (m) { g.fillStyle = '#d8322a'; g.beginPath(); g.ellipse(0, cy + .004, r + m + .006, r + e + .006, 0, Math.PI, 0); g.lineTo(r + m + .006, cy + .035); g.lineTo(-r - m - .006, cy + .035); g.closePath(); g.fill(); g.fillStyle = '#fff1c9'; g.beginPath(); g.ellipse(0, cy + .004, r + m - .002, r + e - .001, 0, Math.PI, 0); g.lineTo(r + m - .002, cy + .03); g.lineTo(-r - m + .002, cy + .03); g.closePath(); g.fill(); }
  g.fillStyle = '#ecc067'; g.beginPath(); g.arc(0, cy, r, 0, 7); g.fill(); g.beginPath(); g.arc(r * .98, cy + .02, .018, 0, 7); g.fill(); p(`M-.05 ${cy + .09} L-.055 ${cy + .2} H.045 L.04 ${cy + .09} Z`, '#d9a94f'); PTcible(g, .012, cy + .01, .048); }); };
/* a seat with its head restraint, seen from the side. h = height of the restraint above the good place (m, negative = too low) */
const PTbuste = (x, y, z, o = {}) => Dc.plume(x, y, z, { al: o.al }, (g, p) => { const c = o.c || '#7b88a6'; g.fillStyle = c; g.beginPath(); g.arc(0, .78, .2, 0, 7); g.fill(); p('M-.42 0 V.28 C-.42 .5 -.24 .55 0 .55 C.24 .55 .42 .5 .42 .28 V0 Z', c); if (o.ceinture) { g.save(); g.clip(new Path2D('M-.42 0 V.28 C-.42 .5 -.24 .55 0 .55 C.24 .55 .42 .5 .42 .28 V0 Z')); g.lineCap = 'butt'; for (const [c2, w] of [['#ffffff', .15], ['#1a49bd', .1]]) { g.strokeStyle = c2; g.lineWidth = w; g.beginPath(); g.moveTo(-.36, .56); g.lineTo(.42, -.06); g.stroke(); } g.restore(); } });

const PS = {
  P: '#c9187a', E: '#1f55e0', F: '#d8322a', D: '#12884f', T: '#9a6700', H: '#c23a2f',
  /* a value that goes through given places: [[time, value], ...] */
  cles(t, Q) { if (t <= Q[0][0]) return Q[0][1]; for (let i = 1; i < Q.length; i++) if (t < Q[i][0]) return L(Q[i - 1][1], Q[i][1], (t - Q[i - 1][0]) / (Q[i][0] - Q[i - 1][0])); return Q[Q.length - 1][1]; },
  /* the dummy during a crash, q seconds after the contact, D = metres that the front folds. Without a belt: gives the place, the speed and w = how far the wheel is pushed */
  libre(q, D = .6) { const [d, u, q1] = PTlibre(q, D), s = q > 0 ? Math.max(0, d - PTc(q, D)) : 0, h = cl((q - q1) / .012), tt = -16 + 20 * cl(s / .33) + 5 * h; return { s, u, q1, w: -Math.max(0, s - .33), m: { s: PTh(s, tt), t: tt, te: 10 - 8 * cl(s / .33) + 34 * h, mains: q > .02 ? 0 : undefined, b1: [L(50, 74, cl(s / .3)), 84], b2: [L(44, 70, cl(s / .3)), 80] } }; },
  /* with a belt that lets the chest move e metres more than the cabin */
  tenu(q, e = .1, D = .6) { const s = q > 0 ? Math.max(0, PTc(q, D + e) - PTc(q, D)) : 0, h = cl(s / e), tt = -16 + (e > .15 ? 25 : 60 * e + 2) * h; return { s, u: PTvit(q, D + e), h, m: { s: PTh(s, tt), t: tt, te: 10 + 24 * h, mains: q > .02 ? 0 : undefined, b1: [L(50, 80, h), 86], b2: [L(44, 76, h), 82] } }; },
  /* a bicycle helmet from the side, its front to the right; (x, y) = the middle of its lower edge, z = units for one metre (it is .31 m long) */
  casque(x, y, z, o = {}) { const c = o.c || '#d8322a'; Dc.plume(x, y, z, o, (g, p) => {
    if (o.sangle !== 0) { p('M-.080 .0 L-.010 -.125 L.050 .0 M-.010 -.125 L-.020 .0', null, '#2b2f3d', .009); p('M-.024 -.120 h.028 v-.018 h-.028 Z', '#59607a'); }
    p('M-.152 .004 C-.172 .078 -.112 .152 -.010 .156 C.088 .160 .152 .100 .158 .026 C.132 .014 .114 .020 .094 .008 C.040 -.018 -.060 -.026 -.152 .004 Z', [clair(c, .22), sombre(c, .2), .155, -.02], sombre(c, .42), .005);
    p('M-.112 .058 C-.094 .102 -.058 .126 -.026 .131 C-.052 .104 -.066 .082 -.070 .048 Z M-.034 .050 C-.026 .098 .002 .126 .034 .132 C.016 .104 .010 .078 .012 .044 Z M.052 .046 C.056 .082 .070 .104 .096 .106 C.112 .090 .120 .068 .122 .044 Z', '#2b2f3d'); p('M-.146 .022 C-.060 -.004 .040 .004 .092 .026 C.114 .036 .134 .034 .154 .042', null, clair(c, .55), .006);
  }); },
  /* a rope rolled up, with its carabiner; (x, y) = its middle, .55 m high */
  rouleau(x, y, z, o = {}) { const c = o.c || '#e86400'; Dc.plume(x, y, z, o, (g, p) => {
    for (let i = 0; i < 8; i++) for (const [k, l] of [[sombre(c, .38), .030], [i % 2 ? c : clair(c, .22), .021]]) { g.strokeStyle = k; g.lineWidth = l; g.beginPath(); g.ellipse((i - 3.5) * .017, -.03 + .008 * Math.sin(i * 2.3), .105 + .012 * Math.sin(i * 1.9), .225 + .012 * Math.cos(i * 1.7), 0, 0, 7); g.stroke(); }
    for (let i = 0; i < 5; i++) for (const [k, l] of [[sombre(c, .38), .030], [i % 2 ? c : clair(c, .22), .021]]) { g.strokeStyle = k; g.lineWidth = l; g.beginPath(); g.moveTo(-.115, .070 + i * .024); g.lineTo(.115, .078 + i * .024); g.stroke(); }
    if (o.boucle !== 0) { g.strokeStyle = '#59607a'; g.lineWidth = .020; g.beginPath(); g.ellipse(.0, .275, .036, .062, 0, 0, 7); g.stroke(); g.strokeStyle = '#c9d0dc'; g.lineWidth = .009; g.beginPath(); g.ellipse(.0, .275, .036, .062, 0, 0, 7); g.stroke(); }
  }); },
  /* the back seat of a car from the side; (x, y) = where the hips rest, z = units for one metre */
  banquette(x, y, z, o = {}) { Dc.plume(x, y, z, o, (g, p) => {
    p('M-.30 -.02 C-.10 -.06 .36 .01 .50 .01 C.57 .01 .57 -.15 .50 -.17 L-.30 -.19 Z', ['#93a0bb', '#6f7d9b', 0, -.19], '#5f6c88', .008); p('M-.15 -.04 C-.10 -.14 -.32 -.20 -.36 -.12 L-.50 .60 C-.52 .70 -.35 .73 -.33 .64 Z', ['#b6c0d4', '#8f9cb8', .7, -.15], '#5f6c88', .008);
    p('M-.44 .66 L-.455 .74', null, '#59607a', .022); p('M-.375 .74 C-.35 .74 -.34 .77 -.345 .80 L-.375 .90 C-.39 .94 -.52 .92 -.51 .87 L-.485 .76 C-.48 .73 -.45 .725 -.375 .74 Z', '#a9b4cb', '#5f6c88', .008);
  }); },
  /* a child dummy sitting, its face to the right; (x, y) = its hips. o.t = trunk (m), o.r = radius of the head, o.j = [thigh, shin], o.inc = lean of the back (degrees), o.sangle(g, p, shoulder) draws what holds it, under the arm */
  enfant(x, y, z, o = {}) { const t = o.t || .30, r = o.r || .084, [a1, a2] = o.j || [.23, .20], k = o.k || t / .32, a = (o.inc ?? -13) / 57.2958, E = [Math.sin(a) * t, Math.cos(a) * t], H = [E[0] + Math.sin(a * .3) * (r + .036), E[1] + Math.cos(a * .3) * (r + .036)], c = o.c || '#e98a3a'; Dc.plume(x, y, z, o, (g, p) => {
    const m = (P, w, q) => { g.strokeStyle = q; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); P.forEach((s, i) => g[i ? 'lineTo' : 'moveTo'](...s)); g.stroke(); }, G = [a1, .035], F = [a1 + a2 * .30, .035 - a2 * .95];
    for (const [d, q, q2] of [[-.018, '#b98f42', '#33384d'], [0, '#dcae55', '#4a5068']]) { m([[0, .02 + d], [G[0], G[1] + d], [F[0], F[1] + d]], .088 * k, q); m([[F[0], F[1] + d], [F[0] + .07 * k, F[1] + d - .012]], .066 * k, q2); }
    m([E, H], .05 * k, '#d9a94f'); m([[0, .035], [E[0] * .92, E[1] * .92]], .165 * k, c); if (o.sangle) o.sangle(g, p, E, m); m([[E[0], E[1] - .055 * k], [E[0] + .085 * k, E[1] - .20 * k]], .062 * k, sombre(c, .10)); m([[E[0] + .085 * k, E[1] - .20 * k], [E[0] + .235 * k, E[1] - .205 * k]], .048 * k, '#ecc067');
    g.fillStyle = '#ecc067'; g.beginPath(); g.arc(...H, r, 0, 7); g.fill(); g.beginPath(); g.arc(H[0] + r * .98, H[1] - r * .08, r * .17, 0, 7); g.fill(); PTcible(g, H[0] + r * .08, H[1] + r * .08, r * .44);
  }); return { tete: [x + H[0] * z, y + H[1] * z], epaule: [x + E[0] * z, y + E[1] * z], r: r * z }; },
  /* the four ways to travel: n = 0 facing the rear, 1 facing the front, 2 booster, 3 belt alone. (x, y) = the hips on the bench, z = units for one metre */
  siege(n, x, y, z, al = 1) { if (al < .01) return; D.groupe(al, () => {
    this.banquette(x, y, z); const cx = '#1a49bd', sg = (g, m, P) => { for (const [c, w] of [['#ffffff', .058], [cx, .038]]) m(P, w, c); };
    if (n === 0) PTbebe(x + .04 * z, y - .005 * z, z * 1.0);
    if (n === 1) { Dc.plume(x, y, z, {}, (g, p) => p('M-.17 -.01 H.30 C.37 -.01 .38 .09 .32 .11 L.0 .13 L-.16 .66 C-.19 .76 -.36 .73 -.345 .62 L-.24 .10 C-.24 .02 -.22 -.01 -.17 -.01 Z', ['#d0586b', '#8d2b3d', .7, 0], '#6d1f2e', .010)); this.enfant(x + .03 * z, y + .155 * z, z, { t: .29, r: .085, j: [.23, .20], sangle: (g, p, E, m) => { m([[E[0] - .03, E[1] + .01], [E[0] + .075, E[1] - .04], [.075, .03], [-.03, -.01]], .034, '#23263c'); } }); }
    if (n === 2) { Dc.plume(x, y, z, {}, (g, p) => p('M-.20 -.02 H.28 C.35 -.02 .36 .10 .29 .11 H-.20 C-.27 .11 -.27 -.02 -.20 -.02 Z', ['#d0586b', '#8d2b3d', .11, -.02], '#6d1f2e', .010)); this.enfant(x + .0 * z, y + .165 * z, z, { t: .36, r: .090, j: [.30, .27], k: 1.05, sangle: (g, p, E, m) => { sg(g, m, [[-.42, .52], [E[0] - .02, E[1] - .01], [E[0] + .085, E[1] - .09], [.09, .06], [-.12, -.04]]); } }); }
    if (n === 3) this.enfant(x + .0 * z, y + .055 * z, z, { t: .46, r: .096, j: [.41, .36], k: 1.18, c: '#e98a3a', sangle: (g, p, E, m) => { sg(g, m, [[-.42, .64], [E[0] - .02, E[1] - .02], [E[0] + .095, E[1] - .11], [.10, .06], [-.14, -.03]]); } });
  }); },
  /* a piece of foam under a microscope, w units wide and h high when it is whole; (x, y) = the middle of its lower edge, k = 1: crushed */
  mousse(x, y, w, h, k, al = 1) { if (al < .01) return 0; const H = h * (1 - .62 * k), n = 7, r = 4, a = w / n, b = H / r, g = D.g; D.groupe(al, () => { D.plaque(x, y + H / 2, w + .12, H + .12, '#d9b45f', 1, .1); D.plaque(x, y + H / 2, w, H, '#fff1c9', 1, .06); D.coupe(() => { g.beginPath(); g.rect(D.X(x - w / 2), D.Y(y + H), w * D.u, H * D.u); }, () => { for (let j = 0; j < r; j++) for (let i = -1; i <= n; i++) { const X = x - w / 2 + (i + .5 + (j % 2) * .5) * a, Y = y + (j + .5) * b, s = 1 - .22 * hasard(i * 7 + j * 31) * k; g.beginPath(); g.ellipse(D.X(X), D.Y(Y), a * .455 * D.u, b * .44 * s * D.u, (hasard(i + j * 9) - .5) * .5 * k, 0, 7); g.fillStyle = '#ffffff'; g.fill(); g.strokeStyle = '#c99a3a'; g.lineWidth = .035 * D.u; g.stroke(); } }); }); return H; },
  /* a rock face that fills the left of the picture, from x0 to its rough edge near x1 */
  roche(x0, x1, yb, yh, al = 1) { if (al < .01) return; D.groupe(al, () => { const P = [[x0, yb], [x0, yh]], n = 13; for (let i = 0; i <= n; i++) P.push([x1 + (hasard(i * 3 + 1) - .5) * .55, L(yh, yb, i / n)]); D.ligne(P, '#6f675c', .07, 1, { ferme: 1, plein: '#a59b8c' }); for (let i = 0; i < 9; i++) { const X = L(x0 + .4, x1 - .9, hasard(i * 5 + 2)), Y = L(yb + .6, yh - .5, hasard(i * 7 + 4)); D.ligne([[X, Y], [X + .35 + .3 * hasard(i), Y - .28], [X + .5 + .5 * hasard(i + 4), Y - .75]], '#7d7466', .05, .8); } for (let i = 0; i < 6; i++) { const X = L(x0 + .3, x1 - .6, hasard(i * 11 + 6)), Y = L(yb + .4, yh - .4, hasard(i * 13 + 5)); D.ball_([X, Y], .16 + .14 * hasard(i + 9), '#b9b0a2', .7); } }); },
  /* a ring fixed in the rock, with its carabiner; the rope passes at the place that it gives */
  ancrage(x, y, al = 1) { D.ball_([x - .30, y], .15, '#59607a', al); D.ligne([[x - .30, y], [x - .06, y - .02]], '#8a93a8', .12, al); D.ring(x + .06, y - .06, .16, al, '#e23b2e', .07); return [x + .06, y - .20]; },
  /* the dummy on a rope: (X, Y) = its hips, z = units for one metre, k = 1 when it hangs */
  grimpeur(X, Y, z, k, o = {}) { const m = (a, b) => L(a, b, k); return PTmann(X, Y, z, { hanche: [0, 0], ombre: 0, coiffure: 'casque', cheveux: '#1f55e0', ...o, pose: { t: m(2, -24), te: m(0, 16), b1: [m(118, 128), m(150, 158)], b2: [m(96, 40), m(136, 66)], j1: [m(26, 74), m(-26, 6)], j2: [m(6, 48), m(-44, -22)] }, dedans: (g, J) => { const h = J.hanche, a = (o.sangle || '#23263c'); g.strokeStyle = a; g.lineWidth = .035; g.lineCap = 'round'; g.beginPath(); g.moveTo(h[0] - .10, h[1] + .05); g.lineTo(h[0] + .11, h[1] + .05); g.moveTo(h[0] - .05, h[1] - .11); g.lineTo(h[0] + .10, h[1] - .02); g.stroke(); } }); },
  /* a fall on a rope: m kilograms, h metres before the rope is tight, k newtons per metre. at(t) gives [metres below the start, metres of stretch], xm = the greatest stretch, tm = when, f = the greatest force */
  chute(k, h = 4, m = 80) { const g = 9.8, w = Math.sqrt(k / m), v = Math.sqrt(2 * g * h), x0 = m * g / k, A = Math.hypot(x0, v / w), t1 = v / g, xm = x0 + A, tm = t1 + (Math.PI - Math.atan2(v / w, x0)) / w; return { xm, tm, t1, f: k * xm, x0, at(t) { if (t < t1) return [g * t * t / 2, 0]; if (t < tm) { const q = t - t1, x = x0 - x0 * Math.cos(w * q) + v / w * Math.sin(w * q); return [h + x, x]; } const q = t - tm, x = x0 + A * Math.cos(w * q) * Math.exp(-2.6 * q); return [h + x, Math.max(0, x)]; } }; },
  /* a rectangle of a graph: from 0 to d along, F high. Its area is what is lost */
  rect(G, d, F, c, al = 1, o = {}) { if (al < .01) return; const [a, b] = G.P(0, 0), [e, f] = G.P(d, F); D.ligne([[a, b], [a, f], [e, f], [e, b]], c, o.w || .08, al, { ferme: 1, plein: o.vide ? undefined : melange(c, '#ffffff', .62), tirets: o.tirets }); return [(a + e) / 2, (b + f) / 2]; },
  /* a small wall that stops things, its face at x */
  mur(x, y, w, h, al = 1) { if (al < .01) return; D.groupe(al, () => { D.plaque(x + w / 2, y + h / 2, w, h, '#b4bccb', 1, 0); const e = Math.min(.36, w); D.coupe(() => { D.g.beginPath(); D.g.rect(D.X(x), D.Y(y + h), e * D.u, h * D.u); }, () => { D.plaque(x + e / 2, y + h / 2, e, h, '#8d97ab', 1, 0); for (let i = -1; i * .7 < h; i++) D.ligne([[x - .1, y + i * .7], [x + e + .1, y + i * .7 + e + .2]], '#ffd23f', .16, .9); }); }); }
};

function creerFilm({ at, SC, _, LG }) {
  const T = {
    mur: at(0, 0, 'mur'), arretee: at(0, 0, 'arretee'), mannequin: at(0, 1, 'mannequin'), proteger: at(0, 2, 'proteger'),
    quantite: at(1, 0, 'quantite'), energie: at(1, 0, 'energie'), chute: at(1, 1, 'chute'), etages: at(1, 1, 'etages'), tout: at(1, 2, 'tout'), ceinture: at(1, 2, 'ceinture'), duree: at(1, 3, 'duree'), distance: at(1, 3, 'distance'),
    volant: at(2, 0, 'volant'), cinq: at(2, 0, 'cinq'), energie2: at(2, 1, 'energie'), force: at(2, 1, 'force'), quatrevingt: at(2, 2, 'quatrevingt'), petite: at(2, 2, 'petite'), impulsion: at(2, 3, 'impulsion'), cent: at(2, 3, 'cent'),
    plier: at(3, 0, 'plier'), habitacle: at(3, 0, 'habitacle'), soixante: at(3, 1, 'soixante'), joules: at(3, 2, 'joules'), chauffent: at(3, 2, 'chauffent'), rigide: at(3, 3, 'rigide'), grande: at(3, 3, 'grande'),
    continue: at(4, 0, 'continue'), attache: at(4, 1, 'attache'), soixante4: at(4, 1, 'soixante'), bassin: at(4, 2, 'bassin'), poitrine: at(4, 2, 'poitrine'), tues: at(4, 3, 'tues'), dix: at(4, 3, 'dix'),
    trente: at(5, 0, 'trente'), gonfle: at(5, 0, 'gonfle'), soixante5: at(5, 1, 'soixante'), tete5: at(5, 1, 'tete'), trous: at(5, 2, 'trous'), rebondir: at(5, 2, 'rebondir'), plus: at(5, 3, 'plus'), quatrevingt5: at(5, 3, 'quatrevingt'),
    tete: at(6, 0, 'tete'), joules6: at(6, 0, 'joules'), trois: at(6, 1, 'trois'), forte: at(6, 1, 'forte'), mousse: at(6, 2, 'mousse'), faible: at(6, 2, 'faible'), ecrasee: at(6, 3, 'ecrasee'), remplace: at(6, 3, 'remplace'),
    tete7: at(7, 0, 'tete'), six: at(7, 0, 'six'), arriere: at(7, 1, 'arriere'), etale: at(7, 1, 'etale'), neuf: at(7, 2, 'neuf'), avant: at(7, 2, 'avant'), rehausseur: at(7, 3, 'rehausseur'), huit: at(7, 3, 'huit'),
    mannequin8: at(8, 0, 'mannequin'), tende: at(8, 0, 'tende'), deux: at(8, 1, 'deux'), douce: at(8, 1, 'douce'), dure: at(8, 2, 'dure'), norme: at(8, 2, 'norme'), raidit: at(8, 3, 'raidit'), remplace8: at(8, 3, 'remplace'),
    perdre: at('bilan', 0, 'perdre'), arret: at('bilan', 0, 'arret'), surface: at('bilan', 1, 'surface'), remplaceB: at('bilan', 1, 'remplace')
  };
  const C = Dc.C, P = Dc.P, lab = Dc.lab, scene = Dc.scn, dbt = (n, i = 0) => SC[n].beats[i].t0, un = (t, a, d = .4) => seg(t, a - d / 2, a + d / 2), nb = (...a) => Dc.nb(...a), q_ = (...a) => Dc.q(...a);
  const vec = (x, y, dx, dy, c, al, w = .2) => { if (al > .01 && Math.hypot(dx, dy) > .02) Dc.vec(x, y, dx, dy, c, { nom: '', al, k: al, w: w * cl(Math.hypot(dx, dy) / .95, .3, 1) }); };
  const Ec = _('E~c~', 'E~k~'), Fm = _('F~moy~', 'F~avg~'), p_ = s => ({ t: s, c: PS.P, w: 780 }), e_ = s => ({ t: s, c: PS.E, w: 780 }), f_ = s => ({ t: s, c: PS.F, w: 780 }), d_ = s => ({ t: s, c: PS.D, w: 780 }), t_ = s => ({ t: s, c: PS.T, w: 780 }), N = (n, d = 0) => q_(n, d, 'N'), J = (n, d = 0) => q_(n, d, 'J'), kmh = n => q_(n, 0, 'km/h');
  /* the hall with its wall and the car; q = seconds after the contact, D = metres that the front folds. o: ouvert, mann, ceinture, w, al, cadre. Gives the place of the car */
  /* the same force on a small area, then on a large one */
  const etale = (x, y, g, al, z) => { const w = (1.0 + 4.0 * g) * z; D.plaque(x, y, w, .5 * z, '#e8a100', al, .08); for (let i = 0; i < 6; i++) vec(x - w / 2 + (i + .5) * w / 6, y + 1.3 * z, 0, -.95 * z, PS.F, al, L(.2, .13, g)); };
  const choc = (y, z, xw, q, D, o = {}) => { const c = PTc(q, D), X = xw - 2.17 * z + c * z; PTauto(X, y, z, { c: Math.max(0, c), ...o }); return X; };

  return {
    0(t) {
      const v = D.v, al = scene(t, SC[0].t0 - 1), z = v ? 2.02 : 2.75, y = v ? -4.6 : -3.35, xw = v ? 4.95 : 8.9, re = dbt(0, 1) - .45; D.groupe(al, () => {
        const s = T.mur - t, w = .8, lent = 28, vite = 13, q = t < T.mur ? -(s / lent + (1 / vite - 1 / lent) * (s > w ? s - w / 2 : s * s / (2 * w))) : t < re ? Math.min(.10, (t - T.mur) / lent) : PS.cles(t, [[re, .10], [re + .7, -.022], [T.mannequin - .1, -.012], [T.mannequin + 2.4, .054]]), ou = un(t, re + .5, .6), M = PS.libre(q), ic = T.proteger - .5;
        PTsalle(y); const X = choc(y, z, xw, q, .6, { ouvert: ou, mann: M.m, w: M.w }); PTmur(xw, y, v ? 4.2 : 4.7);
        if (t < re && q > 0 && q < .03) Dc.choc(xw - .1, y + .62 * z, q / .03, 1.1);
        const a1 = 1 - un(t, T.mur - .1, .3); vec(X + .3 * z, y + 1.47 * z + .42, v ? 1.7 : 2.3, 0, PS.E, a1); Dc.mot(kmh(50), X - .02 * z, y + 1.47 * z + .46, v ? .72 : .86, a1, { al: 'right', c: PS.E, w: 780 });
        Dc.ecran(nb(Math.max(0, q), 2) + ' s', v ? 3.7 : 9.75, v ? 1.1 : 2.55, un(t, T.mur) * (v ? 1 - un(t, ic - .3) : 1), v ? .72 : .84);
        /* the dummy inside: 60 kg, still at 50 km/h */
        const m = un(t, T.mannequin) * (1 - un(t, ic - .2)); lab(q_(60, 0, 'kg'), X - .62 * z, y + 1.47 * z + (v ? .58 : .62), m, P.or, v ? .62 : .72); const g = un(t, T.mannequin + 1.1); vec(X + (-.36 + M.m.s + .10) * z, y + .98 * z, v ? 1.35 : 1.8, 0, PS.E, g, .19);
        /* what can protect */
        [[_('ceinture', 'belt'), (x, y1, k) => PTbuste(x, y1 - .72 * k, 1.55 * k, { ceinture: 1 })], [_('casque', 'helmet'), (x, y1, k) => PS.casque(x, y1 + .02 * k, 6.2 * k)], [_('siège', 'child seat'), (x, y1, k) => PTbebe(x, y1 - .80 * k, 2.55 * k)], [_('corde', 'rope'), (x, y1, k) => PS.rouleau(x, y1 - .10 * k, 2.75 * k)]].forEach(([n, f], i) => { const k = un(t, ic + i * .28), x = v ? [-2.75, 2.75][i % 2] : [-9.4, -5.0, -.5, 3.9][i], y1 = v ? [4.25, 1.05][i >> 1] : 2.78; if (k > .01) D.groupe(k, () => { f(x, y1, v ? 1.08 : 1.16); D.big(n, x, y1 - (v ? 1.30 : 1.42), v ? .56 : .62, 1, { w: 700 }); }); });
      });
    },

    1(t) {
      const v = D.v, al = scene(t, SC[1].t0), s0 = SC[1].t0; D.groupe(al, () => {
        const b1 = ez(seg(t, dbt(1, 1) - .6, dbt(1, 1) - .1)), b2 = ez(seg(t, dbt(1, 2) - .5, dbt(1, 2) + .1));
        if (b2 < .99) D.groupe(1 - b2, () => {
          const [wx, wy, ww, wh] = v ? [0, 3.05, 11.3, 5.2] : [-5.9, 0, 11.3, 8.15], [cx, cy, cw, ch] = v ? [0, -2.75, 11.3, 5.9] : [5.95, 0, 11.3, 8.15];
          Dc.vue(wx, wy, ww, wh, 1, () => {
            Dc.ciel('jour'); const yr = -wh / 2 + (v ? .95 : 1.5), dx = (t - s0) * 3.2;
            if (b1 < .99) D.groupe(1 - b1, () => { const z = v ? 2.05 : 2.3; Dc.collines(yr, 1.5, 1, { dx }); Dc.sol(yr, 'route', 1, { dx, z }); PTauto(v ? -.2 : -.1, yr, z, { mann: PS.libre(-1).m, ceinture: 0 }); vec((v ? -.2 : -.1) + .5 * z, yr + 1.47 * z + .5, 2.1, 0, PS.E, 1); Dc.mot(kmh(50), (v ? -.2 : -.1) + .22 * z, yr + 1.47 * z + .52, v ? .70 : .84, 1, { al: 'right', c: PS.E, w: 780 }); });
            if (b1 > .01) D.groupe(b1, () => {
              const z = v ? .395 : .615, y0 = -wh / 2 + (v ? .45 : .85), X = v ? -2.7 : -3.05, xm = X + 4.2 * z + (v ? .9 : 1.15), tf = Math.sqrt(2 * 9.9 / 9.8), q = Math.max(0, t - T.chute + .1), h = Math.min(9.9, 4.9 * q * q), zm = v ? .66 : .92, haut = y0 + 9.9 * z, yp = haut - h * z; Dc.collines(y0, 1.2); Dc.sol(y0, 'beton'); Dc.immeuble(X, y0, z, { w: 8.4, h: 9.9, c: '#c08a6a' });
              if (h < .01) Dc.corde([[xm, wh / 2 + .2], [xm, haut + 1.62 * zm]], 1, { w: .07 }); PTmann(xm, yp, zm, { pose: h > .01 && h < 9.85 ? 'chute' : h > 9.8 ? 'accroupi' : 'debout' });
              const xc = xm + (v ? 1.35 : 1.5); Dc.cote(xc, y0, xc, haut, '', b1, { c: PS.D, bouts: 1, w: .07 }); Dc.mot(q_(9.9, 1, 'm'), xc + .3, (y0 + haut) / 2 + (v ? .3 : .4), v ? .68 : .86, un(t, T.chute + .3), { al: 'left', c: PS.D, w: 780 });
              const f = un(t, T.chute + tf + .1); Dc.mot(kmh(50), xc + .3, y0 + (v ? .42 : .55), v ? .58 : .72, f, { al: 'left', c: PS.E, w: 780 });
              for (let i = 0; i < 3; i++) { const k = un(t, T.etages - .3 + i * .28, .3); D.ball_([X, y0 + (1.72 + i * 3) * z], v ? .42 : .60, '#ffffff', k); D.big(String(i + 1), X, y0 + (1.72 + i * 3) * z, v ? .58 : .82, k, { w: 800, note: false }); }
            });
          });
          D.carte(cx, cy, cw, ch, 1); const kq = un(t, T.quantite - .2), ke = un(t, T.energie - .2), kh = un(t, T.chute + .4);
          if (v) { Dc.eq([p_('p'), ' = mv'], -2.75, -.75, .74, kq); D.big(q_(834, 0, 'kg·m/s'), -2.75, -1.85, .74, kq, { c: PS.P, w: 800 }); Dc.eq([e_(Ec), ' = ½mv²'], 2.85, -.75, .74, ke); D.big(J(5800), 2.85, -1.85, .84, ke, { c: PS.E, w: 800 }); Dc.eq([d_('h'), ' = ', { f: [e_(Ec), 'mg'] }, ' = ', { f: [nb(5800), ['60 × ', nb(9.8, 1)]] }, ' = ', d_(q_(9.9, 1, 'm'))], 0, -4.1, .62, kh); }
          else { Dc.eq([p_('p'), ' = mv = 60 × ', nb(13.9, 1)], cx, 3.05, .74, kq); D.big(q_(834, 0, 'kg·m/s'), cx, 1.95, 1.12, kq, { c: PS.P, w: 800 }); Dc.eq([e_(Ec), ' = ½mv² = ½ × 60 × ', nb(13.9, 1), '²'], cx, .55, .74, ke); D.big(J(5800), cx, -.60, 1.12, ke, { c: PS.E, w: 800 }); Dc.eq([d_('h'), ' = ', { f: [e_(Ec), 'mg'] }, ' = ', { f: [nb(5800), ['60 × ', nb(9.8, 1)]] }, ' = ', d_(q_(9.9, 1, 'm'))], cx, -2.65, .82, kh); }
        });
        if (b2 > .01) D.groupe(b2, () => {
          /* two crashes: without and with a belt. Both dummies lose everything */
          const q = PS.cles(t, [[dbt(1, 2) - .5, -.05], [T.tout - .35, -.004], [T.tout + 2.3, .12]]), k4 = ez(seg(t, dbt(1, 3) - .15, dbt(1, 3) + .35)), z = v ? 1.42 : 1.78;
          [0, 1].forEach(i => {
            const [wx, wy, ww, wh] = v ? [0, i ? -1.62 : 4.12, 11.3, 3.2] : [-4.55, i ? -2.08 : 2.08, 14.1, 4.0], [cx, cy, cw, ch] = v ? [0, i ? -4.45 : 1.27, 11.3, 2.3] : [7.25, i ? -2.08 : 2.08, 8.7, 4.0], M = i ? PS.tenu(q, .1) : PS.libre(q), u = M.u / PTv;
            Dc.vue(wx, wy, ww, wh, 1, () => { const y = -wh / 2 + .42, xw = ww / 2 - (v ? .75 : 1.6); PTsalle(y); choc(y, z, xw, q, .6, { mann: M.m, w: i ? 0 : M.w, ceinture: i, cc: '#1a49bd', ce: i ? .03 * bump(t, T.ceinture - .3, T.ceinture + 1.2) : 0 }); PS.mur(xw, y, 3, wh - .9); lab(i ? _('avec ceinture', 'with a belt') : _('sans ceinture', 'without a belt'), -ww / 2 + (v ? 1.75 : 2.15), wh / 2 - .55, 1, '#ffffff', v ? .48 : .56); });
            D.carte(cx, cy, cw, ch, 1); const x0 = cx - cw / 2 + (v ? 1.35 : 1.35), W = cw - (v ? 4.4 : 1.35) - .75;
            if (k4 < .99) D.groupe(1 - k4, () => { [[p_('p'), PS.P, u, q_(Math.round(834 * u), 0, _('kg·m/s', 'kg·m/s'))], [e_(Ec), PS.E, u * u, J(Math.round(5800 * u * u / 10) * 10)]].forEach(([n, c, w, s], j) => { const Y = v ? cy + (j ? -.52 : .52) : cy + (j ? -1.28 : .52); D.big(n.t, x0 - .25, Y + (v ? 0 : .02), v ? .60 : .72, 1, { al: 'right', c, w: 780 }); D.plaque(x0 + W / 2, Y, W, v ? .55 : .62, '#e8ecf5', 1, .08); if (w > .004) D.plaque(x0 + W * w / 2, Y, W * w, v ? .55 : .62, c, 1, .08); D.big(s, v ? cx + cw / 2 - .3 : x0 + W, Y + (v ? 0 : .72), v ? .52 : .60, 1, { al: 'right', c, w: 780, note: false }); }); });
            if (k4 > .01) D.groupe(k4, () => { const kt = un(t, T.duree), kd = un(t, T.distance), l = (v ? 7.6 : 6.6) * (i ? 1 : .10); [['Δt', PS.T, kt, T.duree], ['d', PS.D, kd, T.distance]].forEach(([n, c, k, a], j) => { const Y = v ? cy + (j ? -.52 : .52) : cy + (j ? -.95 : .95), lg = l * (i ? .1 + .9 * ez(seg(t, a, a + 1.1)) : 1); D.big(n, x0 - .1, Y, v ? .70 : .88, k, { al: 'right', c, w: 800 }); if (k > .01) { D.plaque(x0 + .3 + lg / 2, Y, lg, v ? .22 : .26, c, k, .06); for (const e of [0, lg]) D.ligne([[x0 + .3 + e, Y - .32], [x0 + .3 + e, Y + .32]], c, .08, k); } }); });
          });
        });
      });
    },

    2(t) {
      const v = D.v, al = scene(t, SC[2].t0); D.groupe(al, () => {
        const [wx, wy, ww, wh] = v ? [0, 3.35, 11.3, 4.75] : [-6.55, 0, 10.2, 8.15], [cx, cy, cw, ch] = v ? [0, -2.45, 11.3, 6.5] : [5.3, 0, 12.6, 8.15], b = ez(seg(t, dbt(2, 2) - .1, dbt(2, 2) + .5)), k3 = ez(seg(t, dbt(2, 3) - .35, dbt(2, 3) + .25)), top = cy + ch / 2;
        Dc.vue(wx, wy, ww, wh, 1, () => {
          if (b < .99) D.groupe(1 - b, () => { const z = v ? 2.95 : 4.55, y = -.92 * z - (v ? .15 : .35), X = .20 * z, q = PS.cles(t, [[dbt(2, 0), -.004], [T.volant - .15, .0640], [T.cinq - .2, .0655], [T.cinq + .9, .0732]]), M = PS.libre(q); PTsalle(y); PTauto(X, y, z, { c: Math.max(0, PTc(q)), mann: M.m, w: M.w, ombre: 0 });
            const a = 1 - un(t, T.volant), xp = X + (-.33 + M.s) * z; vec(xp, y + .99 * z, v ? 1.5 : 2.0, 0, PS.E, a, .2); Dc.mot(kmh(50), X + (-.28 + M.s) * z, y + 1.42 * z, 0, 0); lab(kmh(50), xp + (v ? .75 : 1.0), y + 1.47 * z + (v ? .48 : .75), a, P.bleu, v ? .56 : .68);
            const k = un(t, T.cinq), xv = X + .02 * z, yv = y + 1.47 * z + (v ? .62 : .95); if (k > .01) { for (const e of [0, .05 * z]) { D.ligne([[xv + e, y + 1.49 * z], [xv + e, yv + .12]], PS.D, .06, k); D.ligne([[xv + e, y + .74 * z], [xv + e, y + 1.03 * z]], PS.D, .06, k); } vec(xv - (v ? .75 : 1.0), yv - .16, (v ? .68 : .92), 0, PS.D, k, .14); vec(xv + .05 * z + (v ? .75 : 1.0), yv - .16, -(v ? .68 : .92), 0, PS.D, k, .14); lab(q_(5, 0, 'cm'), xv + .05 * z + (v ? 1.65 : 2.15), yv - .16, k, P.vert, v ? .62 : .78); } });
          if (b > .01) D.groupe(b, () => { const z = v ? 1.98 : 1.86, y = -wh / 2 + (v ? .62 : 1.35), xw = ww / 2 - (v ? .85 : .75), q = PS.cles(t, [[dbt(2, 2), -.012], [dbt(2, 2) + .5, -.004], [T.petite + .4, .118]]), M = PS.tenu(q, .2), x0 = xw - 2.17 * z + (-.36 + .12) * z; PTsalle(y); const X = choc(y, z, xw, q, .6, { mann: M.m, ceinture: 1, sac: seg(q, .026, .056), presse: .75 * M.h }); PS.mur(xw, y, 3, v ? 2.9 : 3.9);
            const k = un(t, T.quatrevingt), yt = y + 1.47 * z + (v ? .30 : .55), d = (PTc(q, .8)) * z; for (const e of [0, Math.max(0, d)]) D.ligne([[x0 + e, y + .95 * z], [x0 + e, yt + .22]], PS.D, .06, k, { tirets: e ? 0 : 1 }); if (d > .3) Dc.cote(x0, yt, x0 + d, yt, '', k, { c: PS.D, w: .07 }); lab(q_(80, 0, 'cm'), x0 - (v ? 1.25 : 1.4), yt + (v ? .05 : .1), k, P.vert, v ? .60 : .72); });
        });
        D.carte(cx, cy, cw, ch, 1);
        const gr = { x: cx + (v ? .75 : .55), y: cy - (v ? 1.05 : 1.15), w: v ? 8.1 : 9.6, h: v ? 2.95 : 4.0, size: v ? .42 : .44, xmin: 0, ymin: 0, ymax: 130000, ys: [0, 50000, 100000], fy: q => nb(q), yt: Fm + ' (N)', ytx: .22 };
        if (k3 < .99) D.groupe(1 - k3, () => {
          const G = Dc.graphe({ ...gr, xmax: .9, xs: [0, .2, .4, .6, .8], xt: 'd (m)' }), ke = un(t, dbt(2, 1) + .5), kf = un(t, T.force - .1), kd = un(t, dbt(2, 1) + .1), mo = ez(seg(t, T.quatrevingt - .5, T.petite - .1)), d = .05 * Math.pow(16, mo), F = 5796 / d, k7 = un(t, T.petite - .1), qm = un(t, dbt(2, 2) - 1.0, .4) * (1 - mo > .5 ? 1 : 0) * cl((.4 - mo) / .3);
          G.axes(1); if (mo > .02) PS.rect(G, .05, 115920, PS.E, un(t, T.quatrevingt - .3) * .9, { vide: 1, tirets: 1, w: .06 }); const m = PS.rect(G, d, F, PS.E, kd);
          if (qm > .01) { D.ligne([G.P(.8, 0), G.P(.8, 60000)], PS.D, .06, qm, { tirets: 1 }); D.big('?', G.X(.8) - (v ? .55 : .7), G.Y(28000), v ? 1.0 : 1.3, qm, { c: PS.F, w: 800 }); }
          Dc.eq([f_(Fm), ' × ', d_('d'), ' = ', e_(Ec)], cx, top - (v ? .68 : .80), v ? .74 : .90, ke); Dc.eq([_('à perdre : ', 'to lose: '), e_(Ec), ' = ', e_(J(5800))], cx, top - (v ? .68 : .80), v ? .60 : .74, un(t, dbt(2, 0) + .5) * (1 - un(t, dbt(2, 1) - .1)));
          const xa = G.X(.05) + (v ? .4 : .5); if (mo < .3) { D.arrow(xa + (v ? .75 : .95), G.Y(72000), xa - (v ? .32 : .42), G.Y(62000), ke, PS.E, .06); D.big(J(5800), xa + (v ? .9 : 1.1), G.Y(74000), v ? .56 : .70, ke * cl((.3 - mo) / .2), { al: 'left', c: PS.E, w: 780 }); } else D.big(J(5800), G.X(.42), G.Y(F) + (v ? .45 : .55), v ? .56 : .70, cl((mo - .6) / .3), { c: PS.E, w: 780 });
          const l1 = [f_(Fm), ' = ', nb(5800), ' ÷ ', nb(.05, 3), ' = ', f_(N(116000))], l2 = [f_(Fm), ' = ', nb(5800), ' ÷ ', nb(.8, 2), ' = ', f_(N(7250))], yl = top - (v ? 1.55 : 1.80), sz = v ? .54 : .68; Dc.eq(l1, cx, yl, sz, kf * (1 - un(t, T.quatrevingt - .4))); Dc.eq(l2, cx, yl, sz, k7);
          lab(_('16 fois moins', '16 times less'), G.X(.62), G.Y(v ? 68000 : 60000), k7, P.rouge, v ? .52 : .62);
        });
        if (k3 > .01) D.groupe(k3, () => {
          const G = Dc.graphe({ ...gr, xmax: 135, xs: [0, 40, 80, 120], xt: _('Δt (ms)', 'Δt (ms)') }), k1 = un(t, T.impulsion - .3), k2 = un(t, T.cent), k = ez(seg(t, T.cent - .5, T.cent + .5)), dt = L(7.2, 115, k), F = 834000 / dt; G.axes(1); PS.rect(G, 7.2, 115920, PS.P, un(t, T.cent - .2) * .9, { vide: 1, tirets: 1, w: .06 }); PS.rect(G, dt, F, PS.P, k1);
          Dc.eq([f_(Fm), ' × ', t_('Δt'), ' = ', p_('mv')], cx, top - (v ? .68 : .80), v ? .74 : .90, k1); Dc.eq([t_('Δt'), ' = 834 ÷ ', nb(7250), ' = ', t_(q_(.115, 3, 's'))], cx, top - (v ? 1.55 : 1.80), v ? .54 : .68, k2);
          if (k < .5) { const xa = G.X(7.2) + (v ? .4 : .5); D.arrow(xa + (v ? .75 : .95), G.Y(72000), xa - (v ? .32 : .42), G.Y(62000), k1, PS.P, .06); D.big(q_(834, 0, 'N·s'), xa + (v ? .9 : 1.1), G.Y(74000), v ? .56 : .70, k1 * cl((.5 - k) / .3), { al: 'left', c: PS.P, w: 780 }); } else D.big(q_(834, 0, 'N·s'), G.X(v ? 52 : 58), G.Y(F) + (v ? .45 : .55), v ? .56 : .70, cl((k - .6) / .3), { c: PS.P, w: 780 });
          lab('7 ms', G.X(7.2) + (v ? .85 : 1.05), G.Y(82000), un(t, T.cent + .3), '#ffffff', v ? .46 : .54); lab('115 ms', G.X(99), G.Y(7250) + (v ? .50 : .60), un(t, T.cent + .1), P.or, v ? .50 : .60);
        });
      });
    },

    3(t) {
      const v = D.v, al = scene(t, SC[3].t0); D.groupe(al, () => {
        const b = ez(seg(t, dbt(3, 3) - .15, dbt(3, 3) + .45));
        if (b < .99) D.groupe(1 - b, () => {
          const z = v ? 2.05 : 3.25, y = v ? -4.35 : -3.5, xw = v ? 5.05 : 9.1, re = dbt(3, 2) - .15, q = t < re ? PS.cles(t, [[dbt(3, 1) - .2, -.016], [T.soixante - .9, 0], [T.soixante + .9, .101]]) : PS.cles(t, [[re, .101], [re + .6, -.010], [T.joules + .1, -.002], [T.chauffent + .5, .101]]), M = PS.tenu(q, .1), pl = un(t, T.plier) * (1 - un(t, dbt(3, 1))), ha = un(t, T.habitacle), Xd = xw - 2.17 * z, br = q > 0 ? 1 - (PTvit(q) / PTv) ** 2 : 0;
          PTsalle(y); const g0 = un(t, T.soixante) * .22; if (g0 > .01) PTauto(Xd, y, z, { al: g0, mann: PS.tenu(0).m, ceinture: 1, ombre: 0 }); const X = choc(y, z, xw, q, .6, { mann: M.m, ceinture: 1, cadre: melange('#3c4a6b', '#12884f', ha), ck: ha }); PTmur(xw, y, v ? 4.2 : 4.9);
          if (q > 0 && q < .03) Dc.choc(xw - .1, y + .62 * z, q / .03, 1.1);
          /* the front, made to fold */
          if (pl > .01) { Dc.plume(X, y, z, { al: pl * .55 }, (g, p) => p('M1.02 .28 H2.17 V.72 C2.12 .84 1.70 .95 1.02 1.01 Z', '#ff9a2e')); lab(_('zone de|déformation', 'crumple|zone'), X + 1.55 * z, y + (v ? 1.75 : 1.60) * z, pl, P.orange, v ? .52 : .62); D.arrow(X + 1.55 * z, y + (v ? 1.45 : 1.34) * z, X + 1.55 * z, y + 1.02 * z, pl, '#c85500', .08); }
          lab(_('habitacle rigide', 'rigid cabin'), X - .55 * z, y + 1.47 * z + (v ? .55 : .62), ha * (1 - un(t, dbt(3, 1))), P.vert, v ? .52 : .62);
          /* 60 cm, behind the car */
          const k = un(t, T.soixante) * (1 - un(t, re - .1, .3)) + un(t, T.chauffent + .7), x0 = Xd - 2.2 * z, x1 = X - 2.2 * z, yt = y + (v ? 1.20 : 1.16) * z; if (k > .01) { D.ligne([[x0, y + .05], [x0, yt + .3]], PS.D, .06, k, { tirets: 1 }); D.ligne([[x1, y + .9 * z], [x1, yt + .3]], PS.D, .06, k, { tirets: 1 }); if (x1 - x0 > .3) Dc.cote(x0, yt, x1, yt, '', k, { c: PS.D, w: .08 }); lab(q_(60, 0, 'cm'), (x0 + x1) / 2 + (v ? .1 : .25), yt + (v ? .72 : .82), k, P.vert, v ? .72 : .92); }
          /* its energy goes into the metal */
          const h = br * un(t, re + .4); if (h > .01) { const g = D.g, gx = D.X(X + 1.50 * z), gy = D.Y(y + .72 * z), R = .80 * z * D.u, r = g.createRadialGradient(gx, gy, 0, gx, gy, R); r.addColorStop(0, `rgba(255,80,20,${.66 * h})`); r.addColorStop(1, 'rgba(255,120,20,0)'); D.coupe(() => { g.beginPath(); g.rect(gx - R, gy - R, Math.max(1, D.X(xw) - gx + R), R + .70 * z * D.u); }, () => { g.fillStyle = r; g.fillRect(gx - R, gy - R, 2 * R, 2 * R); }); }
          const ch = cl((br - .35) / .3), nom = [_('énergie cinétique', 'kinetic energy'), _('tôle pliée, chaleur', 'folded metal, heat')]; if (v) { D.carte(0, 4.25, 11.3, 2.7, 1); D.plaque(0, 3.62, 10.4, .85, PS.E, 1, .06); if (br > .005) D.plaque(-5.2 + 5.2 * br, 3.62, 10.4 * br, .85, PS.H, 1, .06); D.big(J(116000), 0, 3.62, .60, 1, { c: '#ffffff', w: 780, note: false }); [0, 1].forEach(i => D.big(nom[i], 0, 4.85, .58, i ? ch : 1 - ch, { c: i ? PS.H : PS.E, w: 750 })); }
          else { D.carte(-9.0, .1, 5.1, 7.9, 1); D.plaque(-9.0, -.15, 1.7, 4.5, PS.E, 1, .05); if (br > .005) D.plaque(-9.0, -2.4 + 2.25 * br, 1.7, 4.5 * br, PS.H, 1, .05); D.big(J(116000), -9.0, 2.9, .66, 1, { c: ch < .5 ? PS.E : PS.H, w: 800 }); [0, 1].forEach(i => D.big(i ? _('tôle pliée,|chaleur', 'folded metal,|heat') : _('énergie|cinétique', 'kinetic|energy'), -9.0, -3.08, .50, i ? ch : 1 - ch, { c: i ? PS.H : PS.E, w: 720 })); }
        });
        if (b > .01) D.groupe(b, () => {
          /* the same crash with a front that folds, and with a rigid one */
          const z = v ? 1.42 : 1.78, q = PS.cles(t, [[dbt(3, 3) - .1, -.03], [T.rigide - .1, -.002], [T.rigide + 2.2, .101]]);
          [0, 1].forEach(i => {
            const [wx, wy, ww, wh] = v ? [0, i ? -1.62 : 4.12, 11.3, 3.2] : [-4.55, i ? -2.08 : 2.08, 14.1, 4.0], [cx, cy, cw, ch] = v ? [0, i ? -4.45 : 1.27, 11.3, 2.3] : [7.25, i ? -2.08 : 2.08, 8.7, 4.0], Di = i ? .10 : .60, M = PS.tenu(q, .1, Di);
            Dc.vue(wx, wy, ww, wh, 1, () => { const y = -wh / 2 + .42, xw = ww / 2 - (v ? .75 : 1.6); PTsalle(y); choc(y, z, xw, q, Di, { mann: M.m, ceinture: 1, col: i ? '#5b6785' : '#2f6fc4' }); PS.mur(xw, y, 3, wh - .9); lab(i ? _('avant rigide', 'rigid front') : _('avant qui se plie', 'folding front'), -ww / 2 + (v ? 1.75 : 2.35), wh / 2 - .55, 1, '#ffffff', v ? .48 : .56); });
            D.carte(cx, cy, cw, ch, 1); const x0 = cx - cw / 2 + (v ? .5 : .6), l = (v ? 10.2 : 7.5) * (i ? 1 : 1 / 6), kd = un(t, i ? T.rigide + .6 : dbt(3, 3) + .4), kf = un(t, i ? T.grande - .1 : dbt(3, 3) + .8), g = i ? ez(seg(t, T.grande - .2, T.grande + .9)) : 1, Y1 = cy + (v ? .55 : 1.22), Y2 = cy - (v ? .50 : 1.15);
            Dc.eq([d_('d'), ' = ', d_(q_(Di, 2, 'm'))], x0, Y1, v ? .60 : .74, kd, { al: 'left' }); D.big(N(i ? 1160000 : 193000), v ? cx + cw / 2 - .45 : x0, v ? Y1 : cy + .12, v ? .62 : .84, kf, { al: v ? 'right' : 'left', c: PS.F, w: 800 }); vec(x0, Y2, l * (.1 + .9 * g), 0, PS.F, kf, v ? .30 : .38);
          });
        });
      });
    },
    4(t) {
      const v = D.v, al = scene(t, SC[4].t0); D.groupe(al, () => {
        const b = ez(seg(t, dbt(4, 2) - .15, dbt(4, 2) + .45)), b3 = ez(seg(t, dbt(4, 3) - .15, dbt(4, 3) + .4));
        if (b < .99) D.groupe(1 - b, () => {
          const z = v ? 2.05 : 3.25, y = v ? -4.35 : -3.5, xw = v ? 5.05 : 9.1, re = dbt(4, 1) - .1, q = t < re ? PS.cles(t, [[dbt(4, 0) + .4, -.016], [T.continue - 1.7, 0], [T.continue + 1.1, .0628]]) : PS.cles(t, [[re, .0628], [re + .6, -.010], [T.attache + .2, -.001], [T.soixante4 + .4, .101]]), att = un(t, re + .4), be = t < re ? 0 : att, M = t < re ? PS.libre(q) : PS.tenu(q, .02), Xd = xw - 2.17 * z, uc = PTvit(q) / PTv, um = M.u / PTv;
          PTsalle(y); const X = choc(y, z, xw, q, .6, { mann: M.m, w: t < re ? M.w : 0, ceinture: be, ce: .035 * bump(t, T.attache - .3, T.attache + 1.2) }); PTmur(xw, y, v ? 4.2 : 4.9); if (q > 0 && q < .03) Dc.choc(xw - .1, y + .62 * z, q / .03, 1.1);
          const xp = X + (-.26 + M.s) * z; vec(xp, y + .97 * z, (v ? 1.7 : 2.5) * um, 0, PS.E, um > .06 ? 1 : 0, .2);
          const k = un(t, T.soixante4), x0 = Xd - 2.2 * z, x1 = X - 2.2 * z, yt = y + (v ? 1.20 : 1.16) * z; if (k > .01) { for (const [x, a] of [[x0, .05], [x1, .9 * z]]) D.ligne([[x, y + a], [x, yt + .3]], PS.D, .06, k, { tirets: 1 }); if (x1 - x0 > .3) Dc.cote(x0, yt, x1, yt, '', k, { c: PS.D, w: .08 }); lab(q_(60, 0, 'cm'), (x0 + x1) / 2 + (v ? .1 : .25), yt + (v ? .72 : .82), k, P.vert, v ? .72 : .92); }
          /* the two speeds */
          const E = [[_('voiture', 'car'), '#2f6fc4', uc], [_('mannequin', 'dummy'), '#e98a3a', um]]; if (v) { D.carte(0, 4.15, 11.3, 2.9, 1); E.forEach(([n, c, u], i) => { const Y = 4.78 - i * 1.28; D.big(n, -2.35, Y, .52, 1, { al: 'right', w: 700 }); D.plaque(.55, Y, 5.3, .62, '#e8ecf5', 1, .06); if (u > .01) D.plaque(-2.1 + 2.65 * u, Y, 5.3 * u, .62, c, 1, .06); D.big(kmh(Math.round(50 * u)), 5.45, Y, .50, 1, { al: 'right', w: 750, note: false }); }); }
          else { D.carte(-9.0, .1, 5.1, 7.9, 1); E.forEach(([n, c, u], i) => { const X0 = -10.2 + i * 2.4, H = 4.6; D.plaque(X0, -2.4 + H / 2, 1.45, H, '#e8ecf5', 1, .05); if (u > .01) D.plaque(X0, -2.4 + H * u / 2, 1.45, H * u, c, 1, .05); D.big(String(Math.round(50 * u)), X0, 2.75, .80, 1, { w: 800, note: false }); D.big(n, X0, -2.9, _(i ? .40 : .46, .48), 1, { w: 700 }); }); D.big('km/h', -9.0, 3.52, .48, 1, { c: GREY, w: 700 }); }
        });
        if (b > .01 && b3 < .99) D.groupe(b * (1 - b3), () => {
          /* where the belt presses */
          const [wx, wy, ww, wh] = v ? [0, 1.7, 11.3, 7.9] : [-3.6, 0, 15.9, 8.15], [cx, cy, cw, ch] = v ? [0, -4.1, 11.3, 3.2] : [8.2, 0, 6.8, 8.15], kb = un(t, T.bassin - .1), kp = un(t, T.poitrine - .1), pu = .012 * Math.sin((t - dbt(4, 2)) * 2.2), M = PS.tenu(.074 + pu, .1);
          Dc.vue(wx, wy, ww, wh, 1, () => { const z = v ? 6.3 : 6.4, y = -.93 * z, X = v ? .55 : .2; PTsalle(y); PTauto(X, y, z, { ombre: 0, mann: M.m, ceinture: 1, ce: .022, cc: melange('#1a49bd', '#e8a100', Math.max(kb, kp) * .9) });
            const h = [X + (-.36 + M.m.s) * z, y + .57 * z], a = M.m.t / 57.3, Q = (u, d) => [h[0] + (Math.sin(a) * u + Math.cos(a) * d) * z, h[1] + (Math.cos(a) * u - Math.sin(a) * d) * z]; for (const [u, d] of [[.41, .16], [.33, .20], [.25, .20], [.17, .19]]) { const [e, f] = Q(u, d); vec(e + (v ? 1.05 : 1.25), f, -(v ? .95 : 1.15), 0, PS.F, kp, .16); } for (const [u, d] of [[.045, .17], [-.02, .13]]) { const [e, f] = Q(u, d); vec(e + (v ? .85 : 1.0), f + .22, -(v ? .75 : .9), -.1, PS.F, kb, .16); }
            const p1 = Q(-.03, .02), p2 = Q(.36, .02); lab(_('poitrine', 'chest'), v ? 3.45 : 4.9, v ? 2.75 : 2.55, kp, P.rouge, v ? .66 : .78); lab(_('bassin', 'pelvis'), v ? -3.9 : -5.4, v ? -3.15 : -3.0, kb, P.rouge, v ? .66 : .78); D.ligne([[v ? -3.0 : -4.2, v ? -2.85 : -2.65], [p1[0] - .25, p1[1] - .05]], PS.F, .06, kb); D.ligne([[v ? 2.2 : 3.4, v ? 2.65 : 2.45], [Q(.40, .13)[0], Q(.40, .13)[1]]], PS.F, .06, kp); });
          D.carte(cx, cy, cw, ch, 1); const A = un(t, T.poitrine + .8), g = ez(seg(t, T.poitrine + 1.0, T.poitrine + 2.4)); if (v) { Dc.eq(['P = ', { f: [f_('F'), 'A'] }], -3.2, cy, .82, 1); D.big(_('grande surface,', 'large area,'), 2.1, cy + .45, .58, A, { w: 720 }); D.big(_('petite pression', 'small pressure'), 2.1, cy - .5, .58, A, { w: 720 }); }
          else { Dc.eq(['P = ', { f: [f_('F'), 'A'] }], cx, 2.3, 1.05, 1); etale(cx, -.75, g, A, 1); D.big(_('grande surface,|petite pression', 'large area,|small pressure'), cx, -2.35, .58, un(t, T.poitrine + 1.8), { w: 720 }); }
        });
        if (b3 > .01) D.groupe(b3, () => {
          D.carte(0, 0, v ? 11.55 : 23.3, v ? 11.5 : 8.35, 1); const x0 = v ? -5.2 : -5.6, W = v ? 10.4 : 16.4, h = v ? 1.25 : 1.35, an = v ? ' ' : '|'; [[v ? 2.2 : 1.55, .273, T.tues, _('conducteurs' + an + 'tués en 2024', 'drivers killed' + an + 'in 2024'), _('27 % sans ceinture', '27% without a belt'), 1], [v ? -2.6 : -2.15, .10, T.dix, _('sur la route', 'on the road'), _('moins de 10 % sans ceinture', 'less than 10% without a belt'), 0]].forEach(([Y, f, a, n, s, un_], i) => {
            const k = un(t, a - (i ? .9 : .4)), g = ez(seg(t, a - .5, a + .8)); D.big(n, v ? x0 : x0 - .45, v ? Y + 1.95 : Y, v ? .64 : .66, k, { al: v ? 'left' : 'right', w: 760 }); D.plaque(x0 + W / 2, Y, W, h, '#cfe0ff', k, .08); D.plaque(x0 + W * f * g / 2, Y, Math.max(.02, W * f * g), h, '#e86400', k, .08); D.big(s, x0, Y + h / 2 + .48, v ? .54 : .64, un(t, a + .1), { al: 'left', c: '#b04a00', w: 780 }); D.big(_('attachés', 'buckled up'), x0 + W * .64, Y, v ? .56 : .64, k, { c: PS.E, w: 740 }); });
          const m = un(t, T.dix + 1.3); lab(_('environ 3 fois plus', 'about 3 times more'), v ? 2.6 : 5.4, v ? .35 : -.35, m, P.orange, v ? .58 : .72);
        });
      });
    },

    5(t) {
      const v = D.v, al = scene(t, SC[5].t0); D.groupe(al, () => {
        const [wx, wy, ww, wh] = v ? [0, 1.75, 11.3, 7.75] : [0, 1.02, 23.2, 6.15], z = v ? 4.15 : 4.65, q = PS.cles(t, [[dbt(5, 0) + .2, .000], [T.trente - .1, .0285], [T.gonfle + 1.2, .052], [dbt(5, 1) + .4, .0525], [T.soixante5 + .1, .060], [T.tete5 + .7, .072], [dbt(5, 2) + .2, .074], [T.trous + 1.0, .096], [dbt(5, 3), .100], [T.plus + .2, .116]]), M = PS.tenu(q, .2), k80 = ez(seg(t, T.quatrevingt5 - .7, T.quatrevingt5 - .1));
        Dc.vue(wx, wy, ww, wh, 1, () => {
          const y = -.905 * z - (v ? 1.0 : .02), X = v ? 1.4 : -.3, B = (a, b) => [X + a * z, y + b * z]; PTsalle(y); PTauto(X, y, z, { c: Math.max(0, PTc(q)), ombre: 0, mann: M.m, ceinture: 1, sac: seg(q, .029, .056), presse: .85 * M.h, puce: 1 + .5 * bump(t, T.trente - .7, T.trente + .5), signal: seg(q, .014, .029) });
          /* the gas that leaves */
          const g = un(t, T.trous - .1) * (1 - un(t, dbt(5, 3) + 1.6)); if (g > .01) for (const s of [-1, 1]) { D.ball_(B(-.045 + s * -.04, .925 + s * .155), .020 * z, '#39435f', g); for (let i = 0; i < 11; i++) { const k = mod(t * .75 + i / 11, 1), [a, b] = B(-.02 + .46 * k, .93 + s * (.17 + .15 * k)); D.ball_([a, b], (.018 + .050 * k) * z, '#7d93ba', g * (1 - k) * .9); } }
          { const kl = g * (1 - un(t, T.rebondir - .5, .3)), h = B(-.075, 1.085), l = v ? [3.7, 2.45] : [3.9, 2.45]; D.ligne([[l[0] - .5, l[1] - .2], [h[0] + .1, h[1] + .05]], INK, .05, kl); lab(_('trous', 'holes'), ...l, kl, '#ffffff', v ? .56 : .66); }
          lab(_('capteur', 'sensor'), ...(v ? [3.3, -1.55] : [4.35, -1.05]), un(t, T.trente - .5) * (1 - un(t, T.gonfle + .6)), P.vert, v ? .56 : .66);
          const cp = un(t, T.plus - .2); if (cp > .01) { const [a, b] = B(-.36 + .10, 1.47), e = .2 * z; for (const d of [0, e]) D.ligne([[a + d, b + .05], [a + d, b + (v ? 1.05 : .42)]], PS.D, .06, cp); Dc.cote(a, b + (v ? .8 : .22), a + e, b + (v ? .8 : .22), '', cp, { c: PS.D, w: .07 }); lab('+ ' + q_(20, 0, 'cm'), a - (v ? 1.45 : 1.75), b + (v ? .8 : .10), cp, P.vert, v ? .60 : .70); }
        }, { r: .35 });
        /* a closed ball sends the head back */
        const rb = un(t, T.rebondir - .35, .3) * (1 - un(t, dbt(5, 3) - .1)); if (rb > .01) { const [ix, iy, iw, ih] = v ? [3.0, 4.17, 5.0, 2.7] : [8.0, 2.15, 6.6, 3.5]; D.groupe(rb, () => { D.plaque(ix, iy, iw + .16, ih + .16, '#ffffff', 1, .35); Dc.vue(ix, iy, iw, ih, 1, (w, h) => { D.plaque(0, 0, w, h, '#e6ebf5', 1, 0); const r = h * .29, xb = w * .24, u = t - T.rebondir - .15, R = r * .72, c = xb - r - R, e = .3 * bump(u, -.12, .22) * r, x = u < 0 ? c + 2.6 * u : Math.max(-w / 2 + R + (v ? 1.0 : 1.5), c - 1.5 * u); Dc.balle('plage', xb + e * .5, -.1, r - e * .3, .3); D.ball_([x + e, -.1], R, '#ecc067', 1); Dc.plume(x + e, -.1, R, {}, g => PTcible(g, 0, 0, .46)); if (u > .1) vec(x - R - .1, -.1, -(v ? .9 : 1.3) * seg(u, .1, .5), 0, PS.F, seg(u, .1, .4), .17); }); }); }
        /* the clock of the crash, then the sum */
        const [x0, x1, y0, yc, hc] = v ? [-4.75, 4.75, -4.35, -4.0, 3.35] : [-9.9, 9.9, -3.26, -3.17, 1.95]; D.carte(0, yc, v ? 11.3 : 23.2, hc, 1);
        if (k80 < .99) D.groupe(1 - k80, () => { const X = m => L(x0, x1, m / 120), m = q * 1000; D.ligne([[x0, y0], [x1, y0]], '#c3cbdb', .22, 1); D.ligne([[x0, y0], [X(Math.min(120, m)), y0]], PS.T, .22, 1); for (const n of [0, 30, 60, 90, 120]) { D.ligne([[X(n), y0 - .16], [X(n), y0 + .16]], INK, .05, 1); D.big(String(n), X(n), y0 - (v ? .60 : .54), v ? .46 : .46, 1, { w: 650, note: false }); } D.ball(PS.T, X(Math.min(120, m)), y0, v ? .22 : .22, 1); D.big(q_(Math.round(m), 0, 'ms'), v ? 0 : cl(X(m), x0 + 1, x1 - 1.2), y0 + (v ? 1.30 : .60), v ? .72 : .58, 1, { c: PS.T, w: 800, note: false }); });
        if (k80 > .01) D.groupe(k80, () => { const W = v ? 8.8 : 13.0, a = W * .75, Y = v ? -3.45 : -3.17, x = v ? -W / 2 : -10.6, h = v ? .95 : .95, g = ez(seg(t, T.quatrevingt5 - .4, T.quatrevingt5 + .4)); D.plaque(x + a / 2, Y, a, h, PS.D, 1, .06); D.plaque(x + a + (W - a) * g / 2, Y, Math.max(.02, (W - a) * g), h, '#59b984', 1, .06); D.big(q_(60, 0, 'cm'), x + a / 2, Y, .60, 1, { c: '#ffffff', w: 780, note: false }); D.big('20', x + a + (W - a) / 2, Y, .60, g, { c: '#ffffff', w: 780, note: false }); Dc.eq([d_('d'), ' = 60 + 20 = ', d_(q_(80, 0, 'cm'))], v ? 0 : 6.7, v ? -4.85 : -3.17, v ? .74 : .80, un(t, T.quatrevingt5)); });
      });
    },

    6(t) {
      const v = D.v, al = scene(t, SC[6].t0); D.groupe(al, () => {
        const b = ez(seg(t, dbt(6, 3) - .15, dbt(6, 3) + .4));
        if (b < .99) D.groupe(1 - b, () => {
          /* the test: a head dropped from 2.0 m */
          const zr = v ? 2.1 : 3.15, yg = v ? .75 : -3.55, xh = v ? -3.6 : -10.2, r = v ? .32 : .40, tf = Math.sqrt(4 / 9.8), u = Math.max(0, t - T.tete - .3), h = Math.max(0, 2 - 4.9 * u * u), W = v ? [[-2.88, -2.75, 5.5, 5.9], [2.88, -2.75, 5.5, 5.9]] : [[-2.55, 0, 8.6, 8.15], [7.0, 0, 9.3, 8.15]], k1 = un(t, dbt(6, 1) + .1), k2 = un(t, dbt(6, 2) + .1);
          D.plaque(xh - .95, yg + 1.15 * zr, .16, 2.3 * zr, '#8a93a8', 1, .03); D.plaque(xh, yg - .14, 2.6, .28, '#59607a', 1, .05); D.plaque(xh, yg + .04, v ? 1.1 : 1.4, .12, '#c3cad8', 1, .02);
          D.ligne([[xh - .95, yg + h * zr + 2 * r + .30], [xh, yg + h * zr + 2 * r + .30]], '#59607a', .11, 1); D.ligne([[xh, yg + h * zr + 2 * r + .3], [xh, yg + h * zr + 2 * r - .05]], '#59607a', .11, 1); D.ball_([xh, yg + .1 + r + h * zr], r, '#ecc067', 1); Dc.plume(xh, yg + .1 + r + h * zr, r, {}, g => PTcible(g, 0, 0, .46));
          const xc = xh + (v ? 1.0 : .92), kd = un(t, T.tete - .2); Dc.cote(xc, yg + .1, xc, yg + .1 + 2 * zr, '', kd, { c: PS.D, bouts: 1, w: .07 }); Dc.mot(q_(2, 1, 'm'), xc + .25, yg + 1.35 * zr, v ? .66 : .74, kd, { al: 'left', c: PS.D, w: 780 });
          const kj = un(t, T.joules6 - 1.9), ke = un(t, T.joules6 - .2), kc0 = 1 - (v ? k1 : kj); PS.casque(v ? 0 : 2.6, v ? -2.95 : -.75, v ? 18 : 24, { al: kc0 }); if (v) { Dc.eq([e_('v'), ' = ', { r: '2gh' }, ' = ', e_(q_(6.3, 1, 'm/s'))], 2.1, 4.3, .66, kj); Dc.eq([e_(Ec), ' = mgh = ', e_(J(98))], 2.1, 2.7, .66, ke); } else D.groupe(kj * (1 - k1), () => { D.carte(2.1, 0, 17.6, 6.2, 1); Dc.eq([e_('v'), ' = ', { r: '2gh' }, ' = ', { r: ['2 × ', nb(9.8, 1), ' × ', nb(2, 1)] }, ' = ', e_(q_(6.3, 1, 'm/s'))], 2.1, 1.25, .92, kj); Dc.eq([e_(Ec), ' = mgh = ', nb(5, 1), ' × ', nb(9.8, 1), ' × ', nb(2, 1), ' = ', e_(J(98))], 2.1, -1.25, .92, ke); });
          /* the two stops */
          [[k1, 0, .003, 32700, T.trois, T.forte], [k2, .03, .02, 4900, T.mousse, T.faible]].forEach(([k, m, d, F, a, f], i) => { if (k < .01) return; const [x, y, w, hh] = W[i]; Dc.vue(x, y, w, hh, k, () => {
            D.plaque(0, 0, w, hh, '#eaf0fa', 1, 0); const z = v ? 9.6 : 15.5, y0 = -hh / 2 + (v ? 1.35 : 1.75), xk = v ? -1.25 : -1.95, s = a - (i ? .9 : .5), e = ez(seg(t, s, s + (i ? 1.3 : .25))), arr = Math.max(0, s - t) * 5; D.plaque(0, y0 - 1.5, w, 3, '#59607a', 1, 0); D.plaque(0, y0 - .06, w, .12, '#8a93a8', 1, 0);
            PTtete(xk, y0 + Math.min(4, arr), z, { m, k: i ? e * .667 : 0 }); if (!i && e > .5) Dc.choc(xk, y0 + .02, seg(t, s + .1, s + .7), 1.2, '#ff8a1e');
            lab(i ? _('avec casque', 'with a helmet') : _('sans casque', 'without a helmet'), 0, hh / 2 - (v ? .55 : .65), 1, '#ffffff', v ? .48 : .62); const kd2 = un(t, a + .1), xd = xk + (v ? (i ? 2.35 : 1.95) : i ? 3.35 : 2.95); lab(i ? q_(2, 0, 'cm') : q_(3, 0, 'mm'), xk, y0 - (v ? .70 : .88), kd2, P.vert, v ? .62 : .78);
            const kf = un(t, f - .1), g = ez(seg(t, f - .3, f + .5)), Lf = (v ? 2.6 : 3.95) * F / 32700; vec(xd, y0, 0, Math.max(.05, Lf * g), PS.F, kf, v ? .30 : .38); D.big(N(i ? 4900 : 33000), v ? (i ? 1.55 : 1.05) : xd + (i ? 1.0 : .35), y0 + Lf + (v ? .42 : .55), v ? .54 : .76, kf, { c: PS.F, w: 800 }); }); });
        });
        if (b > .01) D.groupe(b, () => {
          /* foam before and after, then the helmet that is replaced */
          D.carte(0, 0, v ? 11.55 : 23.3, v ? 11.5 : 8.35, 1); const k = ez(seg(t, T.ecrasee - .8, T.ecrasee + .5)), re = un(t, T.remplace - .4), w = v ? 5.0 : 5.2, h = v ? 3.3 : 4.3, x1 = v ? -2.85 : -8.55, x2 = v ? 2.85 : -2.55, y0 = v ? 1.15 : -1.6;
          PS.mousse(x1, y0, w, h, 0); const H = PS.mousse(x2, y0, w, h, k); D.plaque(x2, y0 + H + .32 + (1 - un(t, T.ecrasee - .7)) * .8 + .9 * un(t, T.ecrasee + 1.0, .7), w * .9, .42, '#59607a', 1, .08); if (k > .02 && k < .98) for (const s of [-1, 1]) vec(x2 + s * w * .22, y0 + H + 1.75, 0, -1.1, PS.F, 1, .24); D.big(_('mousse neuve', 'new foam'), x1, y0 - .62, v ? .56 : .62, 1, { w: 720 }); D.big(_('après un choc', 'after a crash'), x2, y0 - .62, v ? .56 : .62, un(t, T.ecrasee - .4), { w: 720 });
          const xa = v ? -2.85 : 3.45, ya = v ? -3.1 : -.35, xb = v ? 2.85 : 9.0, yb = ya, kc = un(t, dbt(6, 3) + .8), zc = v ? 10.5 : 12.0; PS.casque(xa, ya, zc, { c: '#a86a62', al: kc }); D.croix(xa, ya + .07 * zc, v ? 1.25 : 1.4, re, '#d8322a'); PS.casque(xb, yb - .3 * (1 - re), zc, { al: re }); D.arrow((xa + xb) / 2 - .6, ya + .75, (xa + xb) / 2 + .6, ya + .75, re, INK, .10);
        });
      });
    },

    7(t) {
      const v = D.v, al = scene(t, SC[7].t0); D.groupe(al, () => {
        const b1 = ez(seg(t, dbt(7, 1) - .15, dbt(7, 1) + .4)), b2 = ez(seg(t, dbt(7, 2) - .5, dbt(7, 2) + .05)); D.carte(0, 0, v ? 11.55 : 23.3, v ? 11.5 : 8.35, 1, '#f7f9fd');
        if (b1 < .99) D.groupe(1 - b1, () => {
          [[_('bébé de 9 mois', '9-month-old baby'), .25, T.tete7, v ? -3.1 : -6.6, v ? 1.2 : -1.35], [_('adulte', 'adult'), .06, T.six, v ? -3.1 : 4.4, v ? -5.1 : -1.35]].forEach(([n, f, a, x, y], i) => {
            const k = un(t, i ? T.six - 2.4 : dbt(7, 0) + .3), kt = un(t, a - .1), g = ez(seg(t, a - .2, a + .8)), s = v ? .84 : 1.05, W = v ? 5.2 : 8.4, xb = v ? .1 : x - W / 2 + (i ? 1.2 : 1.0), yb = v ? y + 1.2 : y - 1.1; if (k < .01) return; D.groupe(k, () => {
              const R = i ? PTmann(v ? x : x + 1.0, y, 2.62 * s, { pose: 'debout' }) : PS.enfant(v ? x - .55 : x + .3, y + 1.35 * s, 8.4 * s, { t: .235, r: .078, j: [.15, .13], inc: 0, k: .84 }), Tt = R.tete, r = i ? .108 * 2.62 * s : R.r; D.ring(Tt[0], Tt[1], r + .16, kt, PS.P, .10);
              D.big(n, v ? xb : x + (i ? 1.2 : 1.0), v ? yb + 1.0 : yb + .02 - .95, v ? .54 : .62, 1, { al: v ? 'left' : undefined, w: 720 }); D.plaque(xb + W / 2, yb, W, v ? .8 : .72, '#dfe5f0', 1, .06); D.plaque(xb + W * f * g / 2, yb, Math.max(.03, W * f * g), v ? .8 : .72, PS.P, 1, .06); D.big(_(i ? 'tête : 6 %' : 'tête : 25 %', i ? 'head: 6%' : 'head: 25%'), xb + W - .2, yb, v ? .54 : .60, kt, { al: 'right', c: PS.P, w: 800, note: false }); }); });
        });
        if (b1 > .01 && b2 < .99) D.groupe(b1 * (1 - b2), () => {
          /* facing the rear: the shell pushes on the whole back */
          const z = v ? 7.6 : 9.2, x = v ? -.4 : -4.6, y = v ? .25 : -2.85, j = .05 * Math.sin((t - dbt(7, 1)) * 2.4), a = un(t, T.arriere), e = un(t, T.etale - .2); D.plaque(x + .02 * z, y - .16, .95 * z, .32, '#6f7d9b', 1, .1); PTbebe(x + j, y, z); vec(x + .50 * z, y + (v ? .06 : .10) * z, v ? 1.5 : 2.2, 0, PS.E, 1, .22); D.big(_('avant de|la voiture', 'front of|the car'), x + .50 * z + (v ? .55 : 1.1), y + (v ? .06 : .10) * z + (v ? .95 : 1.05), v ? .46 : .54, 1, { c: PS.E, w: 720 });
          [[.245, .545], [.225, .455], [.19, .37], [.145, .29], [.085, .225], [.01, .195]].forEach(([p, q], i) => { const k = un(t, T.etale - .5 + i * .10), g = [-1, i < 4 ? .06 : .55], n = Math.hypot(...g), l = v ? 1.05 : 1.3; vec(x + j + (p + .05) * z, y + (q - (i > 3 ? .035 : 0)) * z, g[0] / n * l, g[1] / n * l, PS.F, k, .2); });
          [[_('tête', 'head'), .145, .565], [_('cou', 'neck'), .125, .435], [_('dos', 'back'), .075, .30]].forEach(([n, p, q], i) => { const k = un(t, T.arriere + .3 + i * .35) * (1 - un(t, T.etale - .7)), lx = v ? 4.2 : 1.3, ly = (v ? 5.0 : 3.1) - i * (v ? 1.0 : 1.12); D.ligne([[lx - .5, ly], [x + p * z, y + q * z]], INK, .05, k); lab(n, lx, ly, k, '#ffffff', v ? .52 : .64); }); const xf = v ? 0 : 6.6; if (v) { Dc.eq(['P = ', { f: [f_('F'), 'A'] }], -2.9, -3.4, .92, e); D.big(_('A 5 fois plus|grande : P 5 fois|plus petite', 'A 5 times|larger: P 5 times|smaller'), 2.4, -3.4, .54, un(t, T.etale + .8), { w: 700 }); } else { Dc.eq(['P = ', { f: [f_('F'), 'A'] }], xf, 1.5, 1.2, e); D.big(_('A 5 fois plus grande :|P 5 fois plus petite', 'A 5 times larger:|P 5 times smaller'), xf, -1.25, .66, un(t, T.etale + .8), { w: 700 }); }
        });
        if (b2 > .01) D.groupe(b2, () => {
          const Z = v ? 2.75 : 3.85, X = v ? [-2.95, 2.75, -2.95, 2.75] : [-8.55, -2.75, 2.85, 8.35], Y = v ? [1.55, 1.55, -4.25, -4.25] : [-1.55, -1.55, -1.55, -1.55], A = [dbt(7, 2) + .2, T.avant - .7, T.rehausseur - .3, T.huit - .5], S = [[_('vers l’arrière', 'rear-facing'), _('jusqu’à 9 kg', 'up to 9 kg'), T.neuf], [_('vers l’avant', 'forward-facing'), _('9 à 18 kg', '9 to 18 kg'), T.avant], [_('rehausseur', 'booster'), _('18 à 36 kg', '18 to 36 kg'), T.rehausseur + .5], [_('ceinture seule', 'belt alone'), _('8 ans, 36 kg|ou 145 cm', '8 years, 36 kg|or 145 cm'), T.huit + .1]];
          S.forEach(([n, m, a], i) => { const k = un(t, A[i]); D.groupe(Math.max(.16, k), () => PS.siege(i, X[i], Y[i], Z, 1)); D.big(n, X[i] + (v ? .05 : .15), Y[i] - (v ? 1.22 : 1.72), v ? .52 : .60, k, { w: 740 }); lab(m, X[i] + (v ? .05 : .15), Y[i] + (v ? 3.45 : 4.55), un(t, a), [P.rose, P.orange, P.or, P.bleu][i], v ? .48 : .60); });
        });
      });
    },
    8(t) {
      const v = D.v, al = scene(t, SC[8].t0), s0 = SC[8].t0; D.groupe(al, () => {
        const z = v ? 1.24 : 1.06, X = v ? -3.05 : -7.0, Y0 = v ? 4.35 : 3.15, A = [v ? -4.55 : -8.85, Y0 - 2 * z], b2 = ez(seg(t, dbt(8, 2) + .05, dbt(8, 2) + .55)), b3 = ez(seg(t, dbt(8, 3) - .15, dbt(8, 3) + .4)), F1 = PS.chute(2400), F2 = PS.chute(24000), F3 = PS.chute(3600), lent = 1.35;
        /* the time of each fall: first until the rope is tight, then slowly until the lowest point */
        const u1 = t < T.tende + .1 ? PS.cles(t, [[T.mannequin8 + .5, 0], [T.tende, F1.t1]]) : t < T.deux - .9 ? F1.t1 : t < T.deux + .3 ? L(F1.t1, F1.tm, (t - T.deux + .9) / 1.2) : F1.tm + Math.max(0, t - T.douce - .8) * .8, w1 = t < T.mannequin8 + .5 ? 0 : t < T.tende ? Math.sqrt((t - T.mannequin8 - .5) / Math.max(.1, T.tende - T.mannequin8 - .5)) * 0 + (t - T.mannequin8 - .5) / Math.max(.1, T.tende - T.mannequin8 - .5) * F1.t1 : u1, u2 = t < T.dure - 1.6 ? 0 : t < T.dure - .1 ? (t - T.dure + 1.6) / 1.5 * F2.tm : F2.tm + Math.max(0, t - T.dure - .9) * .8;
        const [s1, x1] = F1.at(w1), [s2, x2] = F2.at(u2), wx = v ? [-3.35, 0, 4.7, 11.4] : [-7.2, 0, 9.0, 8.15], [cx, cy, cw, ch] = v ? [2.4, 0, 6.6, 11.4] : [4.6, 0, 14.0, 8.15];
        Dc.vue(...wx, 1 - b3, (w, h) => D.tourne ? D.monde(-wx[0], -wx[1], 1, () => {
          Dc.ciel('jour'); PS.roche(v ? -7 : -13, v ? -5.15 : -9.5, -7, 7); const a = PS.ancrage(A[0], A[1]);
          const scene1 = (s, x, c, al1, tenu) => { if (al1 < .01) return; D.groupe(al1, () => { const hy = Y0 - s * z, H = [X + .09 * z, hy + .04 * z], d = Math.hypot(H[0] - a[0], H[1] - a[1]) / z, mou = Math.max(0, 2.0 + .35 - d), M = [(a[0] + H[0]) / 2 - .1, (a[1] + H[1]) / 2 - mou * .85 * z], Q = []; for (let i = 0; i <= 24; i++) { const k = i / 24; Q.push([(1 - k) ** 2 * a[0] + 2 * k * (1 - k) * M[0] + k * k * H[0], (1 - k) ** 2 * a[1] + 2 * k * (1 - k) * M[1] + k * k * H[1]]); } Dc.corde([[a[0] - .06, a[1]], [a[0] - .35, a[1] - 3], [a[0] - .3, -7]], 1, { c, w: .12 }); Dc.corde(Q, 1, { c, w: .12 }); PS.grimpeur(X, hy, z * 1.2, tenu ? 1 : cl(x / .4)); }); };
          scene1(s1, x1, '#e86400', 1 - b2, w1 > F1.tm); scene1(s2, x2, '#c9ced9', b2, u2 > F2.tm);
          const xc = v ? -1.80 : -5.0, k4 = un(t, T.tende + .1) * (1 - b2), k2 = un(t, T.deux) * (1 - b2), yt = Y0 - 4 * z, yb = yt - F1.xm * z, dx = v ? 0 : .95, zl = v ? .46 : .62; Dc.cote(xc, Y0, xc, yt, '', k4, { c: PS.T, bouts: 1, w: .07 }); lab(q_(4, 1, 'm'), xc + dx, (Y0 + yt) / 2, k4, P.or, zl); Dc.cote(xc, yt, xc, yb, '', k2, { c: PS.D, bouts: 1, w: .07 }); lab(q_(2, 1, 'm'), xc + dx, (yt + yb) / 2, k2, P.vert, zl);
          const kd = un(t, T.dure + .1) * b2, yd = yt - F2.xm * z; Dc.cote(xc, yt, xc, yd, '', kd, { c: PS.D, bouts: 1, w: .07 }); lab(q_(F2.xm, 3, 'm'), xc + (v ? -.22 : .55), (yt + yd) / 2 - (v ? .85 : .92), kd, P.vert, zl * (v ? .9 : .92));
        }) : 0);
        /* the greatest forces */
        D.carte(cx, cy, cw, ch, 1); const y0 = v ? -3.9 : -2.45, H = (v ? 7.2 : 5.25) / 13500, W = v ? 1.35 : 2.3, Xb = v ? [.35, 2.45, 4.55] : [.2, 4.7, 9.2], g1 = t < T.deux - .9 ? 0 : t < T.deux + .3 ? x1 / F1.xm : 1, g2 = t < T.dure - 1.6 ? 0 : t < T.dure - .1 ? x2 / F2.xm : 1, kn = un(t, T.norme - .2), kr = un(t, T.raidit - .3), g3 = ez(seg(t, T.raidit - .2, T.raidit + 1.0)), G = [[F1.f * g1, PS.D, _('corde|neuve', 'new|rope'), N(4700), un(t, dbt(8, 1) + .1), T.douce], [F2.f * g2, PS.F, _('10 fois|plus raide', '10 times|stiffer'), N(13000), un(t, dbt(8, 1) + 99) + b2, T.dure], [F3.f * g3, '#c85500', _('corde|usée', 'worn|rope'), N(5600), kr, T.raidit + .9]];
        D.ligne([[cx - cw / 2 + .5, y0], [cx + cw / 2 - .4, y0]], INK, .07, 1); G.forEach(([f, c, n, s, k, a], i) => { if (f > 1) D.plaque(Xb[i], y0 + f * H / 2, W, f * H, c, k, .05); D.big(n, Xb[i], y0 - (v ? .95 : .84), v ? .46 : .54, k, { w: 720 }); D.big(s, Xb[i], y0 + f * H + (v ? .38 : .42), v ? .46 : .66, un(t, a) * k, { c, w: 800 }); });
        const qm = un(t, dbt(8, 2) - .95, .4) * (1 - un(t, T.dure - 1.7)); D.big('?', Xb[1], y0 + 2.0, v ? 1.3 : 1.7, qm, { c: PS.F, w: 800 }); D.big(_('10 fois|plus raide', '10 times|stiffer'), Xb[1], y0 - (v ? .95 : .84), v ? .46 : .54, qm * (1 - b2), { w: 720 });
        if (kn > .01) { const yn = y0 + 12000 * H; D.ligne([[cx - cw / 2 + .5, yn], [cx + cw / 2 - .4, yn]], '#d8322a', .09, kn, { tirets: 1 }); lab(_('norme :', 'standard:') + (v ? '|' : ' ') + N(12000), v ? .42 : _(.45, .75), yn - (v ? .95 : .70), kn, P.rouge, v ? .42 : .58); }
        D.big(_('force maximale', 'greatest force'), v ? cx : cx + cw / 2 - .5, v ? 5.05 : 3.45, v ? .54 : .60, un(t, dbt(8, 1) + .1), { al: v ? undefined : 'right', c: GREY, w: 720 });
        const kf = 1 - un(t, dbt(8, 2) - 1.0, .3), k5 = un(t, T.mannequin8 + .2) * (1 - un(t, dbt(8, 1) - .1)), k6 = un(t, dbt(8, 1) + .3) * kf, k7 = un(t, T.douce - .5) * kf; if (v) { D.big(_('m = 80 kg|h = 4,0 m', 'm = 80 kg|h = 4.0 m'), cx, 1.6, .74, k5, { w: 720 }); Dc.eq(['mg(', t_('h'), ' + ', d_('x'), ') = ½k', d_('x'), '²'], cx, 3.7, .54, k6); Dc.eq([f_('F'), ' = k', d_('x'), ' = ', f_(N(4700))], cx, 2.65, .54, k7); } else { D.big(_('m = 80 kg|h = 4,0 m', 'm = 80 kg|h = 4.0 m'), cx, .7, 1.05, k5, { w: 720 }); Dc.eq(['mg(', t_('h'), ' + ', d_('x'), ') = ½k', d_('x'), '²'], 6.4, 1.75, .94, k6); Dc.eq([f_('F'), ' = k', d_('x'), ' = ', f_(N(4700))], 6.4, .25, .94, k7); }
        /* k increases with use; then the rope is replaced */
        if (b3 > .01) D.groupe(b3, () => { D.carte(wx[0], wx[1], wx[2], wx[3], 1); const re = un(t, T.remplace8 - .3), kk = un(t, T.raidit - .1), xo = wx[0], zc = v ? 5.0 : 5.6, xa = v ? xo : xo - 2.0, xb = v ? xo : xo + 2.2, ya = v ? 2.9 : 1.15, yb = v ? -3.2 : 1.15; PS.rouleau(xa, ya, zc, { c: '#a07a58' }); D.croix(xa, ya, v ? 1.35 : 1.45, re, '#d8322a'); PS.rouleau(xb, yb, zc, { al: re }); if (v) D.big('k ↑', xo, -.35, .9, kk, { c: '#c85500', w: 800 }); else { Dc.eq(['k = ', nb(2400), ' → ', { t: nb(3600), c: '#c85500', w: 800 }], xo, -2.2, .74, kk); D.big('N/m', xo, -3.1, .52, kk, { c: GREY, w: 700 }); } });
      });
    },

    bilan(t) {
      const v = D.v, al = scene(t, SC.bilan.t0), s0 = SC.bilan.t0; D.groupe(al, () => {
        const [wx, wy, ww, wh] = v ? [0, 3.15, 11.3, 5.1] : [-5.65, 0, 11.9, 8.15], [cx, cy, cw, ch] = v ? [0, -2.7, 11.3, 6.0] : [6.0, 0, 11.3, 8.15], cyc = mod(t - s0 + .6, 4.6), q = PS.cles(cyc, [[0, -.02], [.7, -.001], [2.9, .118], [4.6, .13]]), M = PS.tenu(q, .2), b = ez(seg(t, T.remplaceB - 1.1, T.remplaceB - .5)), bs = ez(seg(t, dbt('bilan', 1) - .2, dbt('bilan', 1) + .3));
        Dc.vue(wx, wy, ww, wh, 1, () => { const z = v ? 2.05 : 2.25, y = -wh / 2 + (v ? .75 : 1.35), xw = ww / 2 - (v ? .7 : 1.0), a = Math.min(cl(cyc / .3), cl((4.6 - cyc) / .3)); PTsalle(y); D.groupe(a, () => choc(y, z, xw, q, .6, { mann: M.m, ceinture: 1, ce: .03 * bump(t, T.surface - .4, T.surface + 1.6), sac: seg(q, .028, .056), presse: .85 * M.h })); PS.mur(xw, y, 3, v ? 3.2 : 4.3); });
        D.carte(cx, cy, cw, ch, 1);
        if (bs > .01 && b < .99) D.groupe(bs * (1 - b), () => { etale(cx, cy - (v ? 1.0 : 1.2), ez(seg(t, T.surface - 1.0, T.surface + .5)), 1, v ? 1.5 : 1.9); D.big(_('même force', 'same force'), cx, cy + (v ? 1.75 : 2.7), v ? .62 : .76, 1, { c: PS.F, w: 760 }); });
        if (bs < .99) D.groupe(1 - bs, () => { const G = Dc.graphe({ x: cx + .35, y: cy - (v ? .25 : .35), w: v ? 9.2 : 8.8, h: v ? 3.7 : 5.2, xmin: 0, ymin: 0, xmax: 1, ymax: 1.12, xs: [], ys: [], yt: _('force', 'force'), xt: _('distance', 'distance') }), k = ez(seg(t, T.arret - .3, T.arret + 1.1)), d = .06 * Math.pow(.85 / .06, k), F = .06 / d; G.axes(1); PS.rect(G, .06, 1, PS.E, k, { vide: 1, tirets: 1, w: .06 }); PS.rect(G, d, F, PS.E, 1); D.big(_('même énergie', 'same energy'), G.X(k < .5 ? .42 : .46), G.Y(k < .5 ? .55 : .20), v ? .60 : .72, un(t, T.perdre - .2) * (Math.abs(k - .5) * 2), { c: PS.E, w: 760 }); });
        if (b > .01) D.groupe(b, () => { const zc = v ? 10.5 : 11.5, xa = cx - (v ? 2.9 : 2.9), xb = cx + (v ? 2.9 : 2.9), re = un(t, T.remplaceB); PS.casque(xa, cy - .2, zc, { c: '#a86a62' }); D.croix(xa, cy - .2 + .07 * zc, 1.3, re, '#d8322a'); PS.casque(xb, cy - .2, zc, { al: re }); D.arrow(cx - .6, cy + .6, cx + .6, cy + .6, re, INK, .10); });
      });
    }
  };
}
