const ONor = '#e86400', ONbl = '#1f55e0', ONja = '#a85e00';
/* a small brass bell that hangs from (x, y), h = its height, rot = how far it swings */
const ONcloche = (x, y, h, rot = 0, al = 1) => Dc.plume(x, y, h, { al, rot }, (g, p) => {
  g.strokeStyle = '#7a5a14'; g.lineWidth = .06; g.beginPath(); g.arc(0, -.07, .07, 0, 7); g.stroke(); g.fillStyle = '#6b4a08'; g.beginPath(); g.arc(rot * .5, -.98, .085, 0, 7); g.fill();
  p('M-.11 -.13 C-.29 -.19 -.30 -.50 -.36 -.70 C-.39 -.80 -.44 -.84 -.49 -.90 H.49 C.44 -.84 .39 -.80 .36 -.70 C.30 -.50 .29 -.19 .11 -.13 Z', ['#ffdc7a', '#c48a1c', -.13, -.9]); p('M.11 -.13 C.29 -.19 .30 -.50 .36 -.70 C.39 -.80 .44 -.84 .49 -.90 H.22 C.24 -.60 .22 -.28 .02 -.13 Z', '#b57d16'); p('M-.50 -.89 H.50 V-.96 H-.50 Z', '#a8720c'); p('M-.17 -.26 C-.22 -.42 -.24 -.58 -.29 -.74', null, 'rgba(255,255,255,.65)', .05);
});
/* a diver who swims to the right: (x, y) = the middle, z = units for one metre, t = time (the legs) */
const ONplongeur = (x, y, z, t = 0, al = 1) => Dc.plume(x, y, z, { al }, (g, p) => {
  const leg = (q, c) => { const a = .13 * Math.sin(q), b = .13 * Math.sin(q - .9), A = [-.40, -.03], B = [-.78, a], E = [-1.14, a + b]; g.strokeStyle = c; g.lineWidth = .17; g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.lineTo(...E); g.stroke(); const w = .5 * Math.cos(q - 1.4); g.fillStyle = c === '#1f2742' ? '#c98a12' : '#ffc22e'; g.beginPath(); g.moveTo(E[0] + .06, E[1] + .06); g.lineTo(E[0] - .46, E[1] + .10 - .16 * w); g.lineTo(E[0] - .46, E[1] - .10 - .16 * w); g.lineTo(E[0] + .06, E[1] - .06); g.closePath(); g.fill(); };
  leg(t * 4 + 3.14, '#1f2742'); p('M-.30 .13 H.26 C.36 .13 .36 .35 .26 .35 H-.30 C-.38 .35 -.38 .13 -.30 .13 Z', ['#ffd05a', '#d0891a', .35, .13]); p('M.32 .20 H.40 V.28 H.32 Z', '#59607a');
  p('M-.46 -.10 C-.34 .14 .18 .20 .44 .10 C.53 .03 .47 -.10 .37 -.13 C.10 -.21 -.22 -.21 -.46 -.10 Z', ['#3a4670', '#232b48', .16, -.2]); leg(t * 4, '#2b3558');
  g.strokeStyle = '#2b3558'; g.lineWidth = .13; g.beginPath(); g.moveTo(.32, 0); g.lineTo(.16, -.27); g.lineTo(.42, -.35); g.stroke(); g.fillStyle = '#d9a074'; g.beginPath(); g.arc(.46, -.355, .06, 0, 7); g.fill();
  g.fillStyle = '#232b48'; g.beginPath(); g.arc(.61, .11, .15, 0, 7); g.fill(); g.fillStyle = '#d9a074'; g.beginPath(); g.ellipse(.68, .08, .10, .12, 0, 0, 7); g.fill(); p('M.66 .06 H.80 C.83 .06 .83 .19 .80 .19 H.66 Z', ['#a8e3f2', '#4fa6c4', .19, .06]); p('M.66 .06 H.80 C.83 .06 .83 .19 .80 .19 H.66 Z', null, '#1d2030', .03); g.fillStyle = '#1d2030'; g.beginPath(); g.arc(.76, -.01, .05, 0, 7); g.fill(); p('M.74 0 C.62 -.10 .40 .06 .36 .24', null, '#1d2030', .035);
  for (let i = 0; i < 4; i++) { const k = mod(t * .45 + i * .25, 1); g.strokeStyle = `rgba(255,255,255,${(.9 * (1 - k)).toFixed(2)})`; g.lineWidth = .02; g.beginPath(); g.arc(.84 + .05 * Math.sin(9 * k + i), .06 + 1.5 * k, .035 + .05 * k, 0, 7); g.stroke(); }
});
/* the stand of a stadium: z = units for one metre, y = the ground of the first row, X = the place of the crest of the wave */
function ONstade(X, y, z, rangs, l, o = {}) {
  const b = D.bords, h = y + rangs * .46 * z; Dc.ciel('jour'); Dc.nuage(b.l + .28 * (b.r - b.l), b.h - .9, 2.2, .9); D.plaque(0, (h + b.h) / 2 - 1.2, 60, b.h - h + .4, '#8f9bb4', 1, 0); D.plaque(0, h + .55 * z + .1, 60, .16, '#6e7a96', 1, 0);
  On.foule(b.l - .5, b.r + .5, y, z, x => Math.max(...[].concat(X).map(X => On.impulsion(x - X, l))), { rangs, une: o.une }); D.plaque(0, y - .55 * z, 60, .95 * z, '#e8edf5', 1, 0); D.plaque(0, y - .12 * z, 60, .12 * z, '#c3cad8', 1, 0); D.plaque(0, b.b, 60, Math.max(.02, 2 * (y - 1.0 * z - b.b)), '#6cbf57', 1, 0);
}
/* a lake with trees far away and a duck */
function ONlac(t, y, a, l, xd, zd, o = {}) {
  const V = On.vague({ a, l, t }), b = D.bords; Dc.ciel('jour'); Dc.nuage(b.l + .7 * (b.r - b.l), b.h - 1.0, 2.0, .9); Dc.collines(y - .2, 1.7); for (let i = 0; i < 9; i++) Dc.sapin(b.l + (i + .3 + .5 * hasard(i)) * (b.r - b.l) / 9, y - .1, .20 + .10 * hasard(i + 5));
  On.eau(b.l - .5, b.r + .5, y, V); const p = V.P(xd, 0); On.canard(p[0], y + p[1], zd, { rot: V.pente(p[0]) }); On.eau(b.l - .5, b.r + .5, y, V, { devant: 1 }); return V;
}

const PLANCHES = {
  /* a rope and a slinky with the same wavelength, for "nommer" */
  deux(d) {
    Dc.sur(d, () => {
      const la = 5.5, y0 = 1.1, A = 1.0, f = x => y0 + A * Math.cos(2 * Math.PI * (x - .75) / la), lien = (a, b) => D.ligne([a, b], INK, .05), g = '#8a93a8';
      D.plaque(0, 0, 40, 40, '#eef2f8', 1, 0); D.ligne([[-8.6, y0], [8.6, y0]], g, .05, 1, { tirets: 1 }); On.corde(x => f(x) - y0, -8.6, 7.2, y0);
      On.entre([-4.75, y0 + A], [.75, y0 + A], 2.5, '', { c: On.C.l }); lien([6.25, 2.55], [6.25, 2.2]); lien([3.5, -.10], [3.5, .0]); D.ligne([[6.4, y0 + A], [8.4, y0 + A]], g, .05, 1, { tirets: 1 }); Dc.cote(8.1, y0, 8.1, y0 + A, '', 1, { c: On.C.A, w: .09 });
      On.slinky(x => -.72 * Math.sin(2 * Math.PI * (x + 4.0) / la), -10.5, 10.5, -2.65, 1.5); lien([-4.0, -1.5], [-4.0, -1.85]); lien([-1.25, -1.5], [-1.25, -1.85]);
    });
  }
};

/* the picture of the list: the wave in the stands */
function ONimage() { ONstade(.6, -4.3, 2.35, 5, 11); }

function creerFilm({ at, SC, _, LG }) {
  const { vu, scn, lab, C, P } = Dc, q = (v, d, u) => Dc.q(v, d, u), P2 = 2 * Math.PI, pc = c => (s, al) => ({ t: s, c, w: 780, al: al == null ? undefined : Math.max(.001, al) }), pl = pc(On.C.l), pT = pc(On.C.T);
  const ici = (i, t) => { const s = SC[i].t0; return { v: D.v, s, al: scn(t, s), T: (j, m, p = 0) => at(i, j, m) + p, k: (j, m, d = .3, e = .2) => seg(t, at(i, j, m) - d, at(i, j, m) + e), b: j => SC[i].beats[j].t0 }; };
  const fin = i => SC[i + 1] ? SC[i + 1].t0 : SC.bilan.t0;
  const pause = (t, a, b) => t < a ? t : t < b ? a : a + t - b;
  /* the way of the wave: a blue arrow with its word; the way of the matter: an orange arrow with two heads */
  const onde = (x, y, l, al, s) => { if (al < .01) return; D.ligne([[x - l / 2, y], [x - l / 2 + l * al, y]], ONbl, .16, 1, { fleche: 1, tete: .48 }); Dc.mot(s || _('onde', 'wave'), x, y + .52, .56, al, { c: ONbl }); };
  const matiere = (x, y, dx, dy, al) => { if (al > .01) Dc.cote(x - dx, y - dy, x + dx, y + dy, '', al, { c: ONor, w: .13 }); };
  /* the numbers of a wave that left x0 at t0: where its crests (d = .25), its compressions (0) and its rarefactions (.5) are at the time t, between a and b */
  const places = (W, x0, tau, d, a, b) => { const la = W.v / W.f, R = []; for (let n = -40; n < 60; n++) { const x = x0 + la * (W.f * tau - d - n); if (x >= a && x <= b && x <= x0 + W.v * tau) R.push(x); } return R.sort((i, j) => i - j); };

  return {
    0(t) {
      if (!D.v && D.toile.width === 1200 && D.toile.height === 675) return ONimage();
      const { v, al, T, k, b } = ici(0, t), t0 = SC[0].t0, c1 = seg(t, b(2) - .4, b(2) + .3), c2 = seg(t, b(3) - .5, b(3) + .2), z = v ? 1.35 : 1.75, une = v ? 8 : 13, X = b0 => { const p = v ? 17 : 27, u = b0 - 4 + 5.2 * (t - t0 - .1); return [0, 1, 2, 3, 4].map(i => u - i * p); }, kp = vu(t, T(1, 'place') - .5, b(2) - .2);
      if (c1 < .99) D.groupe(al * (1 - c1), () => { const B = D.bords, y = v ? -3.9 : -3.0; ONstade(X(B.l), y, z, v ? 8 : 5, v ? 7 : 9.5, { une }); const x = On.foule(B.l - .5, B.r + .5, y, z, () => 0, { al: 0 }).X(une), w = .31 * z + .04; if (kp > .01) D.ligne([[x - w, y - .1], [x - w, y + 1.62 * z], [x + w, y + 1.62 * z], [x + w, y - .1]], ONor, .10, kp, { ferme: 1, tirets: 1 }); });
      if (c1 > .01 && c2 < .99) D.groupe(al * c1 * (1 - c2), () => ONlac(t, v ? -.6 : -.3, v ? .42 : .55, v ? 5.5 : 7.5, v ? -.3 : -.5, v ? 2.3 : 2.8));
      if (c2 > .01) { const a = al * c2, F = v ? [[0, 3.15, 10.8, 4.6], [0, -1.75, 10.8, 4.6]] : [[-5.25, .75, 10.1, 6.4], [5.25, .75, 10.1, 6.4]]; Dc.vue(...F[0], a, (w, h) => ONstade(-w / 2 - 4 + 5.2 * mod(t - t0 - .1, 4.0), -h / 2 + 1.0, 1.15, 3, 6)); Dc.vue(...F[1], a, () => ONlac(t, -.7, .30, 4.6, -.3, 1.9)); D.big('?', 0, v ? -4.85 : -3.35, v ? 1.2 : 1.3, a * k(3, 'voyage', .4, .1), { w: 800, c: ONbl, note: false }); }
    },
    1(t) {
      const { v, al, T, k, b } = ici(1, t), x0 = v ? -4.5 : -8.7, x1 = v ? 5.0 : 9.0, y = v ? .3 : -.1, V = v ? 3.1 : 5.6, xb = v ? 4.0 : 7.6, A = v ? 1.35 : 1.7, l = v ? 2.5 : 3.4, R = [T(1, 'coup') - .05, T(2, 'monte') - (0 - x0) / V + .30, T(3, 'sonne') - (xb - x0) / V + .05], Xs = R.map(r => x0 + V * (t - r)), amp = X => A * (1 - seg(X, xb - .6, xb + .9)) * seg(X, x0 - .1, x0 + .8), f = x => Xs.reduce((s, X, i) => s + (t > R[i] ? amp(X) * On.impulsion(x - X, l) : 0), 0);
      const vib = R.reduce((s, r) => { const u = t - r - (xb - .5 - x0) / V; return s + (u > 0 ? .55 * Math.exp(-u / .9) * Math.sin(11 * u) : 0); }, 0), son = R.map(r => t - r - (xb - .3 - x0) / V), e3 = seg(t, b(3) - .2, b(3) + .2);
      D.groupe(al, () => {
        Dc.ciel('jour'); Dc.nuage(v ? -2.5 : -6, v ? 4.6 : 3.2, 2.4, .9); Dc.nuage(v ? 2.4 : 4.2, v ? 3.5 : 2.7, 1.8, .8); const s = v ? -3.1 : -3.0; Dc.collines(s, 1.6); Dc.sol(s, 'herbe'); for (const u of son) if (u > 0 && u < 1.5) On.arcs(xb, y - .9, 2.6 * u, { ouv: 175, rot: -Math.PI / 2, n: 3, pas: .45, r1: 3.2, c: '#c98a12' });
        D.plaque(x1 + .12, (s + y + .9) / 2, .34, y + .9 - s, '#9a6a3f', 1, .06); D.plaque(x1 + .04, (s + y + .9) / 2, .10, y + .9 - s, '#b98252', 1, .04);
        const Xe = Xs[2]; if (e3 > .01 && t > R[2] && Xe < xb + .5) { const P_ = Array.from({ length: 41 }, (_, i) => { const x = L(Xe - l / 2, Xe + l / 2, i / 40); return [x, y + f(x)]; }); D.ligne(P_, '#ffc93c', .62, .55 * e3); D.ligne(P_, '#ffe08a', .36, .6 * e3); }
        const kr = k(0, 'ruban', .4, .2), kc = k(0, 'cloche', .4, .2); On.corde(f, x0, x1, y); if (kr > .01) { const yr = y + f(0); On.ruban(0, yr, (v ? 1.05 : 1.25) * ez(kr), { al: kr }); } if (kc > .01) ONcloche(xb, y + f(xb) - .06, v ? 1.35 : 1.6, vib, kc); On.main(x0, y + f(x0) + (t < R[0] ? 0 : 0), v ? 1.0 : 1.2);
        const kd = vu(t, T(2, 'monte') - .3, b(3) - .1); if (kd > .01) { D.ligne([[-(v ? .75 : 1.0), y], [(v ? .75 : 1.0), y]], '#4b5165', .05, 0); matiere(v ? -.95 : -1.25, y + A / 2, 0, A / 2, kd); }
        const ke = seg(t, b(3) + .1, b(3) + .5), Xl = Math.min(Xe, xb - .3); if (ke > .01) Dc.mot(_('énergie', 'energy'), Xl, y + amp(Math.min(Xe, xb + .9)) + (v ? .75 : .85), v ? .62 : .70, ke, { c: ONja, w: 780 });
      });
    },
    2(t) {
      const { v, al, T, k, b } = ici(2, t), x0 = v ? -4.6 : -8.6, x1 = v ? 7 : 13, y = v ? .3 : .1, W = { v: v ? 2.5 : 3.3, f: .55, a: v ? 1.15 : 1.35 }, t0 = T(0, 'sans') - .7, tf = T(3, 'crete') - .55, tau = Math.min(t, tf) - t0, f = x => On.onde(x - x0, tau, W), kb = seg(t, b(1) - .2, b(1) + .5), pas = .5, n0 = Math.round((v ? 5.1 : 9.1) / pas), xo = x0 + n0 * pas * (x1 - x0) / (Math.round((x1 - x0) / pas) * pas), ko = vu(t, T(1, 'droite') - .5, tf - .1), kc = vu(t, T(1, 'bille') + .1, tf - .1);
      D.groupe(al, () => {
        C5.labo(-9, 1, { banc: 0 }); D.ligne([[x0, y], [x1, y]], '#8a93a8', .05, .7 * kb, { tirets: 1 }); if (kb < .99) On.corde(f, x0, x1, y, { al: 1 - kb }); if (kb > .01) On.perles(f, x0, x1, y, { une: n0, a: W.a, al: kb, r: v ? .15 : .17 }); On.main(x0, y + f(x0), v ? 1.0 : 1.2);
        onde(v ? 2.9 : 5.6, v ? 3.1 : 2.75, v ? 2.6 : 3.4, ko); const ka = vu(t, T(2, 'angle') - .3, tf - .1), xc = v ? 0 : -3.2, yc = v ? 3.3 : 2.35;
        if (kc > .01) matiere(xo + (v ? .55 : .65), y, 0, W.a, kc * (1 - ka));
        if (ka > .01) { const g = v ? 1.25 : 1.5; D.ligne([[xo, y], [xo + (v ? 2.2 : 2.8), y]], ONbl, .16, ka, { fleche: 1, tete: .46 }); D.ligne([[xo, y], [xo, y + g + .55]], ONor, .16, ka, { fleche: 1, tete: .46 }); D.ligne([[xo, y], [xo, y - g - .55]], ONor, .16, ka, { fleche: 1, tete: .46 }); D.ligne([[xo + .42, y], [xo + .42, y + .42], [xo, y + .42]], INK, .07, ka); }
        const kl = vu(t, T(2, 'trans') - .3, tf - .1); lab(_('onde transversale', 'transverse wave'), v ? 0 : 0, v ? -3.4 : -3.1, kl, P.bleu, v ? .66 : .72);
        const kr = k(3, 'crete', .3, .2), kx = k(3, 'creux', .3, .2); for (const x of places(W, x0, tau, .25, x0 + .8, v ? 5.0 : 10)) { D.ligne([[x, y + W.a + .22], [x, y + W.a + .5]], C.v, .07, kr); Dc.mot(_('crête', 'crest'), x, y + W.a + .88, v ? .56 : .62, kr, { c: C.v }); } for (const x of places(W, x0, tau, .75, x0 + .8, v ? 5.0 : 10)) { D.ligne([[x, y - W.a - .22], [x, y - W.a - .5]], C.F, .07, kx); Dc.mot(_('creux', 'trough'), x, y - W.a - .92, v ? .56 : .62, kx, { c: C.F }); }
      });
    },
    3(t) {
      const { v, al, T, k, b } = ici(3, t), x0 = v ? -4.4 : -8.3, x1 = v ? 7.5 : 13.5, y = v ? .5 : .15, h = v ? 1.9 : 2.3, W = { v: v ? 2.6 : 3.4, f: .55, a: v ? .56 : .78 }, t0 = T(0, 'pousse') - .45, ta = T(1, 'serrees') - .35, tb = b(2) - .1, tau = pause(t, ta, tb) - t0, f = x => On.onde(x - x0, tau, W), xr = v ? 1.9 : 1.1, p1 = vu(t, T(1, 'serrees') - .2, b(2) - .1), p2 = vu(t, T(1, 'ecartees') - .2, b(2) - .1);
      D.groupe(al, () => {
        C5.labo(-9, 1, { banc: 0 }); const M = On.slinky(f, x0, x1, y, h, { ruban: xr }); On.main(x0 + f(x0) - .05, y, v ? 1.15 : 1.35);
        const gest = vu(t, T(0, 'pousse') - .35, b(1) - .1); if (gest > .01) matiere(x0 + (v ? .1 : -.2), y - h / 2 - .75, v ? .8 : 1.1, 0, gest);
        const lim = v ? 4.6 : 9.6; if (p1 > .01) for (const x of places(W, x0, tau, 0, x0 + .9, lim)) { D.ligne([[x, y + h / 2 + .12], [x, y + h / 2 + .62]], On.C.comp, .07, p1); Dc.mot(_('compression', 'compression'), x, y + h / 2 + 1.0, v ? .54 : .60, p1, { c: On.C.comp }); }
        if (p2 > .01) for (const x of places(W, x0, tau, .5, x0 + .9, lim)) { D.ligne([[x, y - h / 2 - .12], [x, y - h / 2 - .62]], '#4b6d8f', .07, p2); Dc.mot(_('raréfaction', 'rarefaction'), x, y - h / 2 - 1.05, v ? .54 : .60, p2, { c: '#3f6280' }); }
        const kp = k(2, 'place', .6, 0), kd = k(2, 'direction', .4, .2); if (kp > .01) matiere(xr, y + h / 2 + 1.35, W.a, 0, kp); onde(v ? 2.9 : 6.4, y + h / 2 + (v ? 2.6 : 1.35), v ? 2.6 : 3.4, kd); lab(_('onde longitudinale', 'longitudinal wave'), 0, v ? -3.4 : -3.1, k(3, 'longi', .5, .1), P.bleu, v ? .66 : .72);
      });
    },
    4(t) {
      const { v, al, T, k, b } = ici(4, t), y = v ? .6 : .2, xh = v ? -3.3 : -7.4, hh = v ? 2.8 : 3.7, xe = v ? 2.9 : 5.7, xt = v ? 4.55 : 8.1, W = { v: v ? 2.5 : 3.5, f: .55, a: v ? .42 : .62 }, tc = T(1, 'comp') - .2, t0 = tc - (Math.floor((tc - b(1) - .3) * W.f - .05) + .05) / W.f, tr = T(0, 'ralenti') - .5, tau = t - t0, f = X => On.onde(X - xh, tau, W), ks = seg(t, b(1) - .6, b(1) + .1), d0 = t < tr ? .10 * Math.sin(t * 46) : (1 - ks) * .30 * Math.sin(P2 * .55 * (t - tr)) * seg(t, tr, tr + .5);
      D.groupe(al, () => {
        C5.labo(-9, 1, { banc: 0 }); const X = L(v ? 1.7 : 2.6, xh, ks), H = L(v ? 6.2 : 6.6, hh, ks);
        if (ks > .01) { D.groupe(ks, () => { On.tete(xt, y, v ? 2.5 : 3.5, { sens: -1, qui: 4 }); }); const kq = k(2, 'particule', .5, .1), xo = v ? .1 : -.6; On.air((xh + xe) / 2, y, xe - xh, v ? 2.9 : 3.5, f, { al: ks, gauche: 0, une: kq > .3 ? [xo, y - .2] : undefined, a: kq > .3 ? W.a : 0, r1: .19 }); if (kq > .01) matiere(xo, y - (v ? 2.05 : 2.45), W.a, 0, kq); }
        On.hautparleur(X, y, H, ks > .5 ? f(xh) * .8 : d0); Dc.mot(_('au ralenti', 'in slow motion'), v ? 0 : 5.6, v ? -3.6 : .2, v ? .56 : .66, vu(t, tr + .3, b(1) - .3), { w: 700 });
        const nm = (d, m, s, c, u) => { const p = vu(t, T(1, m) - .15, Math.min(T(1, m) + 2.4, u)); if (p < .01) return; const n = Math.floor(W.f * (T(1, m) - t0) - d - .02), x = xh + W.v / W.f * (W.f * tau - d - n); if (x < xe - .2) { D.ligne([[x, y + (v ? 1.55 : 1.85)], [x, y + (v ? 1.95 : 2.3)]], c, .07, p); Dc.mot(s, x, y + (v ? 2.35 : 2.7), v ? .54 : .60, p, { c }); } };
        nm(0, 'comp', _('compression', 'compression'), On.C.comp, 1e9); nm(.5, 'rar', _('raréfaction', 'rarefaction'), '#3f6280', b(2) - .1);
        onde(v ? 1.2 : 2.2, y + (v ? 2.1 : 2.4), v ? 2.4 : 3.2, vu(t, T(2, 'arrive') - .8, fin(4))); lab(_('onde longitudinale', 'longitudinal wave'), 0, v ? -3.5 : -3.35, k(3, 'longi', .5, .1), P.bleu, v ? .66 : .72);
      });
    },
    5(t) {
      const { v, al, T, k, b } = ici(5, t), l = v ? 7.6 : 9.2, a = v ? .72 : .80, y = v ? 1.4 : 1.5, xo = v ? .6 : 1.0, Tv = On.tVague(l), hz = u => On.vague({ a, l, t: u }).P(xo, 0)[1]; let c0 = 0; for (let i = 0; i < 90; i++) if (hz(i * Tv / 90) > hz(c0)) c0 = i * Tv / 90;
      const ta = T(1, 'crete') - .05, tb = T(1, 'creux') - .5, tc = tb + .65, td = Math.max(tc + .9, b(2) - .2), tau = c0 + 20 * Tv + (t < ta ? t - ta : t < tb ? 0 : t < tc ? Tv / 2 * (t - tb) / .65 : t < td ? Tv / 2 : Tv / 2 + t - td), V = On.vague({ a, l, t: tau }), G = v ? [0, -1.15, -2.3, -3.45, -4.6] : [0, -1.2, -2.4, -3.6, -4.8];
      D.groupe(al, () => {
        const B = D.bords; Dc.ciel('jour'); Dc.nuage(v ? -2.6 : -6.5, v ? 4.5 : 3.6, 2.2, .9); Dc.collines(y - .2, 1.6); On.eau(B.l - .5, B.r + .5, y, V, { fond: v ? 6.4 : 5.4 }); const xd = v ? -3.1 : -5.4, p = V.P(xd, 0); On.canard(p[0], y + p[1], v ? 1.7 : 2.1, { rot: V.pente(p[0]) }); On.eau(B.l - .5, B.r + .5, y, V, { devant: 1, voile: .35 });
        const kc = k(0, 'cercle', .8, 0), kp = k(2, 'petits', .7, .2); if (kc > .01) On.orbites(V, y, [[xo, 0]], { al: kc, r: .22, ct: '#ff8a2a' }); if (kp > .01) On.orbites(V, y, G.slice(1).map(z => [xo, z]), { al: kp, r: .17, ct: '#ffb27a' });
        const o = V.P(xo, 0), fl = (u, dx, s) => { if (u > .01) { D.ligne([[o[0], y + o[1]], [o[0] + dx, y + o[1]]], ONor, .17, u, { fleche: 1, tete: .48 }); Dc.mot(s, o[0] + dx * 1.15, y + o[1] + (dx > 0 ? .62 : -.72), v ? .56 : .62, u, { c: ONor }); } }; fl(vu(t, ta - .1, tb), v ? 1.7 : 2.1, _('elle avance', 'forward')); fl(vu(t, tc - .1, td), v ? -1.7 : -2.1, _('elle recule', 'back'));
        const kf = k(2, 'fond', .7, .2); if (kf > .01) ONplongeur(v ? -2.9 : -5.6, v ? -3.9 : -2.9, v ? 1.35 : 1.45, t, kf); const kw = seg(t, b(0) + .3, b(0) + .8) * (1 - seg(t, ta - .4, ta)); onde(v ? 2.6 : 6.4, v ? 3.5 : 3.0, v ? 2.4 : 3.2, kw);
      });
    },
    6(t) {
      const { v, al, T, k, b } = ici(6, t), x0 = v ? -4.6 : -8.6, x1 = v ? 7 : 13, la = v ? 4.2 : 6.0, W = { v: la * .5, f: .5, a: 1 }, c1 = seg(t, b(1) - .5, b(1) + .3), c3 = seg(t, b(3) - .9, b(3) - .3), tf = T(0, 'crete') - .5, tg = b(2) - .1, tau = 30 + pause(t, tf, tg) - tf + (v ? .55 : .40), yr = L(v ? .6 : .2, v ? 2.7 : 1.5, c1), ys = v ? -2.5 : -2.6, gr = k(2, 'grande', .3, 1.1), A = (v ? .95 : 1.0) * (1 + .5 * gr), f = x => A * On.onde(x - x0, tau, { ...W, partout: 1 }), as = v ? .54 : .76, h = v ? 1.6 : 1.9;
      if (c3 < .99) D.groupe(al * (1 - c3), () => {
        C5.labo(-9, 1, { banc: 0 }); D.ligne([[x0, yr], [x1, yr]], '#8a93a8', .05, .8, { tirets: 1 }); On.corde(f, x0, x1, yr); On.main(x0, yr + f(x0), v ? .95 : 1.15); const cr = places(W, x0, tau, .25, x0 + .7, v ? 5.3 : 10.2), kl = k(0, 'lambda', .1, .6) * (1 - seg(t, tg - .3, tg + .1)), i = cr.length > 2 ? 1 : 0;
        if (kl > .01 && cr.length > 1) for (const x of [cr[i], cr[i + 1]]) D.ball_([x, yr + A], .17, On.C.l, k(0, 'crete', .5, .1) * (1 - seg(t, tg - .3, tg + .1))); if (cr.length > 1) On.entre([cr[i], yr + A], [cr[i + 1], yr + A], yr + A + .62, 'λ', { al: kl, k: kl });
        if (c1 > .01) { const g = x => as * On.onde(x - x0, tau, { ...W, partout: 1 }); On.slinky(g, x0, x1, ys, h, { al: c1 }); On.main(x0 + g(x0), ys, v ? .95 : 1.15, { al: c1 }); const cp = places(W, x0, tau, 0, x0 + .9, v ? 5.3 : 10.2), kc = k(1, 'comp', .3, .5) * (1 - seg(t, tg - .3, tg + .1)), j = cp.length > 2 ? 1 : 0; if (cp.length > 1) On.entre([cp[j], ys + h / 2], [cp[j + 1], ys + h / 2], ys + h / 2 + .62, 'λ', { al: kc, k: kc }); }
        const ka = k(2, 'ampl', .3, .3); if (ka > .01) { const xa = (cr.filter(x => x > (v ? -3 : -5))[0] ?? cr[0]); Dc.cote(xa, yr, xa, yr + A, '', ka, { c: On.C.A, w: .11 }); Dc.mot('A', xa + .44, yr + A * .30, v ? .62 : .72, ka, { c: On.C.A }); const ke = k(2, 'grande', .5, .3), e = v ? 2.6 : 3.4; if (ke > .01) { const X = v ? 2.9 : 6.6, Y = v ? .30 : -.75; D.ligne([[X - e / 2, Y], [X - e / 2 + e * ke, Y]], '#d98a00', .18 + .30 * gr, 1, { fleche: 1, tete: .55 + .5 * gr }); Dc.mot(_('énergie', 'energy'), X - e / 2 - .25, Y, v ? .56 : .62, ke, { c: ONja, w: 780, al: 'right' }); } }
      });
      if (c3 > .01) D.groupe(al * c3, () => {
        C5.labo(-9, 1, { banc: 0 }); const xa = v ? -4.4 : -8.4, xb = v ? 4.7 : 8.6, V_ = v ? 2.9 : 5.2, g = b(3) + .15, w = v ? 2.3 : 3.0, xe = xb - w / 2 - .1, X = Math.min(xa + V_ * Math.max(0, t - g), xe), Y = v ? [2.0, -1.6] : [1.2, -2.3], H = [v ? 1.75 : 1.9, v ? .75 : .8], ta = g + (xe - xa) / V_;
        Y.forEach((yy, i) => { On.mur(xb, yy, 2.2); On.corde(x => t > g ? H[i] * On.impulsion(x - X, w) * seg(X, xa - .1, xa + .9) : 0, xa, xb, yy); On.main(xa, yy + (t > g ? H[i] * On.impulsion(xa - X, w) * seg(X, xa - .1, xa + .9) : 0), v ? .95 : 1.1); }); D.ligne([[X, Y[1] - .5], [X, Y[0] + H[0] + .5]], ONbl, .06, t > g ? .8 : 0, { tirets: 1 }); Dc.mot(_('en même temps', 'at the same time'), v ? 0 : 3.6, v ? -3.7 : -.55, v ? .60 : .66, seg(t, ta - .1, ta + .25), { c: ONbl });
      });
    },
    7(t) {
      const { v, al, T, k, b } = ici(7, t), c1 = seg(t, b(1) - .5, b(1) + .4), W = { v: 2, f: .5, a: 10, partout: 1 }, td = b(1) + .7, tm = cl(t - td, 0, 4), xo = 2, h = (x, s) => On.onde(x, s, W), sz = v ? .46 : .54, g1 = v ? { x: .35, y: L(0, 2.95, c1), w: 9.0, h: L(5.2, 3.1, c1) } : { x: L(.4, -5.05, c1), y: L(-.1, .1, c1), w: L(14.0, 8.0, c1), h: L(5.2, 4.4, c1) }, g2 = v ? { x: .35, y: -2.55, w: 9.0, h: 3.1 } : { x: 5.55, y: .1, w: 8.0, h: 4.4 }, ax = { ymin: -13, ymax: 13, ys: [-10, 0, 10], yt: _('hauteur (cm)', 'height (cm)'), size: sz };
      const mh = v ? 1.05 : 1.30, mb = v ? .95 : 1.15, carte = (g, a, film) => { D.carte(g.x - .1, g.y + (mh - mb) / 2, g.w + (v ? 1.6 : 1.8), g.h + mh + mb, a); if (film) for (let i = 0; i < 12; i++) for (const s of [-1, 1]) D.plaque(g.x - .1 - (g.w + 1.2) / 2 + (i + .5) * (g.w + 1.2) / 12, g.y + s * g.h / 2 + (s > 0 ? mh - .17 : .17 - mb), .30, .16, '#3a4160', a, .04); };
      const titre = (g, s, a) => Dc.mot(s, g.x, g.y - g.h / 2 - (v ? .38 : .48), v ? .52 : .60, a, { w: 780 });
      const marque = (G, c, a, s) => { const q = sz * 1.08, w = D.width(s, q * D.u, 700) / D.u, x = G.X(G.o.xmax) + .5, y = G.Y(0) + .42; D.plaque(x - w / 2, y, w + .34, q * 1.35, c, a, .2); D.big(s, x, y, q, a, { al: 'right', w: 700, min: D.min, note: false }); };
      const axe = k(3, 'axe', .3, .2), km = k(3, 'metres', .3, .2), ks = k(3, 'secondes', .3, .2);
      D.groupe(al, () => {
        carte(g1, 1); const G = Dc.graphe({ ...g1, ...ax, xmax: v ? 9.7 : 9.5, xs: [0, 1, 2, 3, 4, 5, 6, 7, 8], xt: 'x (m)' }); G.axes(); if (km > .01) marque(G, '#ddd2fb', km, 'x (m)'); const pa = t < td ? 0 : tm; G.trace(x => h(x, pa), '#c08a4a', 8, 1, { w: .15 }); titre(g1, _('photo', 'photo'), k(0, 'photo', .2, .3));
        if (c1 > .01) { D.ligne([[G.X(xo), G.Y(-10)], [G.X(xo), G.Y(10)]], ONor, .08, .5 * c1); D.ball(ONor, G.X(xo), G.Y(h(xo, pa)), v ? .20 : .24, c1); }
        const kl = k(0, 'lambda', .2, .5) * (t < td ? 1 - seg(t, b(1) - .4, b(1)) : seg(t, td + 4.05, td + 4.5)); if (kl > .01) On.entre([G.X(3), G.Y(10)], [G.X(7), G.Y(10)], G.Y(10) + (v ? .42 : .50), 'λ', { al: kl, k: kl, size: v ? .56 : .66 });
        if (c1 > .01) D.groupe(c1, () => { carte(g2, 1, 1); const H = Dc.graphe({ ...g2, ...ax, xmax: v ? 4.85 : 4.75, xs: [0, 1, 2, 3, 4], xt: 't (s)' }); H.axes(); if (ks > .01) marque(H, '#ffd9b8', ks, 't (s)'); titre(g2, _('film de la bille', 'film of the bead'), 1); if (t > td) { H.trace(s => h(xo, s), ONor, tm, 1, { w: .11, n: 160 }); D.ball(ONor, H.X(tm), H.Y(h(xo, tm)), v ? .16 : .19, 1); if (!v && tm < 3.99) D.ligne([[G.X(xo), G.Y(h(xo, pa))], [H.X(tm), H.Y(h(xo, tm))]], ONor, .05, .7, { tirets: 1 }); } const kT = k(2, 'periode', .4, .3) * seg(t, td + 3.6, td + 4); if (kT > .01) On.entre([H.X(1.5), H.Y(10)], [H.X(3.5), H.Y(10)], H.Y(10) + (v ? .42 : .50), 'T', { al: kT, k: kT, size: v ? .56 : .66 }); });
      });
    },
    8(t) {
      const { v, al, T, k, b } = ici(8, t), xj = v ? -2.6 : -6.2, yj = v ? -2.4 : -3.3, h = v ? 5.3 : 6.3, xt = v ? 3.6 : 5.6, yt = v ? .75 : .4, ht = v ? 3.2 : 3.9, tp = T(0, 'pompe') - .1, te = T(1, 'rien') + .3, air = t < tp ? 1 : Math.max(.02, 1 - .98 * lin(t, tp, te)), k2 = seg(t, T(2, 'meca') - .1, T(2, 'meca') + .5) * (1 - seg(t, b(3) - .30, b(3) + .10)), kf = k2 * (1 - seg(t, b(3) - .75, b(3) - .35)), kl = k(3, 'lumiere', .2, .4);
      if (k2 < .99) D.groupe(al * (1 - k2), () => {
        C5.labo(yj, 1, { etagere: 0 }); const xs = xj + .42 * h, ys = yj + .52 * h, d = xt - .3 - xs; On.arcs(xs - .3, ys, 40 + 2.6 * (t - SC[8].t0), { ouv: 24, pas: .62, r0: .35, r1: d + .2, al: air ** 1.15, c: '#1f55e0' }); On.tete(xt, yt, ht, { sens: -1, qui: 3 });
        On.clochevide(xj, yj, h, { air, t: t < fin(8) ? t : 0 }); Dc.mot(_('air : ', 'air: ') + Dc.nb(100 * air, 0) + _(' %', '%'), v ? xj : xj + .05 * h, yj + h * 1.09, v ? .54 : .62, 1, { w: 700, c: C.v });
        if (kl > .01) { const o = [xt - .42 * ht, yt + .10 * ht], c = [xj, yj + .30 * h]; for (const [i, e] of [-.5, 0, .5].entries()) { const u = cl(kl * 1.4 - i * .1); D.ligne([[c[0] + .3, c[1] + e * .7], [L(c[0] + .3, o[0], u), L(c[1] + e * .7, o[1], u)]], '#f0b400', .10, .9, { fleche: u > .95 ? 1 : 0, tete: .34 }); } Dc.mot(_('lumière', 'light'), (c[0] + o[0]) / 2 + (v ? .2 : .6), (c[1] + o[1]) / 2 + (v ? 1.0 : 1.05), v ? .56 : .64, kl, { c: ONja }); }
      });
      /* four media, one by one */
      if (kf > .01) { const w = v ? 5.2 : 9.9, hh = v ? 5.2 : 3.75, F = v ? [[-2.75, 2.8], [2.75, 2.8], [-2.75, -2.8], [2.75, -2.8]] : [[-5.15, 2.0], [5.15, 2.0], [-5.15, -2.0], [5.15, -2.0]], N = [['corde', 'rope'], ['eau', 'water'], ['air', 'air'], ['roche', 'rock']], m = T(2, 'milieu'); F.forEach(([x, y], i) => { const u = al * kf * seg(t, m - .2 + i * .42, m + .25 + i * .42); if (u < .01) return; Dc.vue(x, y, w, hh, u, () => { if (i === 0) { D.plaque(0, 0, 20, 9, '#e3ebf5', 1, 0); On.corde(X => .8 * On.onde(X, t, { v: 2.4, f: .6, partout: 1 }), -6, 6, .3); } if (i === 1) { Dc.ciel('jour'); On.eau(-6, 6, .2, On.vague({ a: .34, l: 4.0, t })); } if (i === 2) On.air(0, 0, w, hh, X => On.onde(X, t, { v: 2.6, f: .7, a: .48, partout: 1 }), { rr: .01 }); if (i === 3) On.grille(0, 0, w + 1.4, hh + .6, X => [On.onde(X, t, { v: 2.8, f: .7, a: .34, partout: 1 }), 0], { pas: .45, c: '#b9a48c' }); }); lab(_(...N[i]), x, y - hh / 2 + (v ? .50 : .55), u, P.blanc, v ? .50 : .58); }); }
    },
    bilan(t) {
      const v = D.v, al = scn(t, SC.bilan.t0), K = (i, m, d = .3, e = .3) => seg(t, at('bilan', i, m) - d, at('bilan', i, m) + e), x0 = v ? -5.2 : -9.6, x1 = v ? 5.2 : 9.6, W = { v: v ? 2.0 : 2.8, f: .5, partout: 1 }, y1 = v ? 2.6 : 1.75, y2 = v ? -2.6 : -2.2, A = v ? .8 : .85, ke = K(0, 'energie'), kt = K(1, 'travers'), kl = K(1, 'long'), n0 = Math.round((v ? 5.2 : 8.0) / .5), xo = x0 + n0 * (x1 - x0) / Math.round((x1 - x0) / .5), xr = v ? .1 : -1.6, f = x => A * On.onde(x - x0, t, W), g = x => (v ? .46 : .6) * On.onde(x - x0, t, W);
      D.groupe(al, () => {
        On.perles(f, x0, x1, y1, { une: n0, a: A, r: v ? .15 : .17 }); On.slinky(g, x0, x1, y2, v ? 1.4 : 1.6, { ruban: xr }); const e = (x, y, l) => { if (ke > .01) { D.ligne([[x - l / 2, y], [x - l / 2 + l * ke, y]], '#d98a00', .24, 1, { fleche: 1, tete: .62 }); Dc.mot(_('énergie', 'energy'), x - l / 2 - .25, y, v ? .52 : .60, ke, { c: ONja, w: 780, al: 'right' }); } }; e(v ? 3.3 : 7.0, v ? 4.6 : 3.5, v ? 2.4 : 3.4); e(v ? 3.3 : 7.0, v ? -.45 : -.35, v ? 2.4 : 3.4);
        matiere(xo + .55, y1, 0, A, kt); matiere(xr, y2 + (v ? 1.15 : 1.25), v ? .46 : .6, 0, kl); lab(_('transversale', 'transverse'), v ? -2.9 : -6.9, v ? 4.6 : 3.5, kt, P.bleu, v ? .54 : .62); lab(_('longitudinale', 'longitudinal'), v ? -2.9 : -6.9, v ? -.45 : -.35, kl, P.bleu, v ? .54 : .62);
      });
    }
  };
}
