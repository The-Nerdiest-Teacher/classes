/* Sound: a loudspeaker squeezes the air and compressions travel, the air stays in its place, no matter no sound, pitch, loudness, timbre, what ears hear */
charger({ elephant2: '/bio/outils/animaux/elephant2.webp', chien2: '/bi3/outils/photos/chien2.webp' });
const SNw = 2 * Math.PI, SNc = '#2456b8', SNr = '#3a6ea5', SNf = '#b01560', SNa = '#0f7a44', SNt = '#5b36b0', SNp = '#c25000', SNflute = [1, .25, .08], SNviolon = [1, .6, .5, .35, .3, .2, .15];
/* arcs that never stop leaving: d = distance done since the start, r1 = where they fade, p = gap */
const SNflot = (d, r1, p) => d < r1 + p ? d : r1 + p + mod(d - r1 - p, p);
/* a curved wire */
const SNfil = (a, b, c, e, col, w, al = 1) => D.ligne(Array.from({ length: 31 }, (_, i) => { const t = i / 30, u = 1 - t; return [0, 1].map(k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * e[k]); }), col, w, al);
/* a drum on three legs: (x, y) = the floor under it, z = units for one metre, d = its skin up and down (-1 to 1). Its skin is at .80 m */
function SNtambour(x, y, z, d = 0, al = 1) {
  Dc.ombre(x, y, .72 * z, al); Dc.plume(x, y, z, { al }, (g, p) => {
    for (const X of [-.255, .255]) { p(`M${X} .02 V.60`, null, '#8d97ad', .022); p(`M${X - .03} .012 H${X + .03}`, null, '#3a4160', .03); }
    p('M-.235 .40 C-.235 .355 .235 .355 .235 .40 V.80 H-.235 Z', ['#e2493c', '#a92a22', .8, .38]); p('M-.18 .372 V.79 H-.12 V.367 Z', 'rgba(255,255,255,.26)'); for (const X of [-.16, 0, .16]) p(`M${X} .40 V.77`, null, '#dfe5ef', .012);
    p('M.03 .02 V.37', null, '#a4adc0', .022); p('M0 .012 H.06', null, '#3a4160', .03); p('M-.245 .40 C-.245 .352 .245 .352 .245 .40 V.44 C.245 .392 -.245 .392 -.245 .44 Z', '#eef1f7', '#8791a8', .006);
    g.beginPath(); g.ellipse(0, .80, .245, .045, 0, 0, 7); g.fillStyle = '#eef1f7'; g.fill(); g.strokeStyle = '#8791a8'; g.lineWidth = .008; g.stroke(); g.beginPath(); g.ellipse(0, .803, .222, .037, 0, 0, 7); g.fillStyle = '#fbf3e2'; g.fill();
    p('M-.245 .80 C-.245 .745 .245 .745 .245 .80 V.765 C.245 .715 -.245 .715 -.245 .765 Z', '#eef1f7', '#8791a8', .006);
    if (Math.abs(d) > .02) { p(`M-.21 .80 Q0 ${.80 - .12 * d} .21 .80`, null, 'rgba(36,86,184,.35)', .012); p(`M-.21 .80 Q0 ${.80 + .12 * d} .21 .80`, null, '#2456b8', .016); }
  });
}
/* a loudspeaker with its front at x0 and the air in front of it, up to x1. M(u) = where the cone is at the time u, V = speed of the sound on the screen */
function SNdevant(x0, x1, y, h, hp, M, t, V, o = {}) {
  const F = On.air((x0 + x1) / 2, y, x1 - x0, h, X => M(t - (X - x0) / V), { gauche: 0, r: o.r || .055, n: o.n, al: o.al ?? 1, une: o.une, a: o.a, r1: o.r1, agite: o.agite ?? .03, t });
  if (o.hp !== 0) On.hautparleur(x0, y, hp, M(t), { boite: o.boite, al: o.ah ?? 1 }); return F;
}
/* a small triangle that points down at (x, y) */
const SNpointe = (x, y, r, c, al) => { if (al > .01) D.ligne([[x - r, y + r * 1.5], [x + r, y + r * 1.5], [x, y]], c, .03, al, { ferme: 1, plein: c }); };
/* where the glass of the screen On.oscillo is: left side, width, height of a signal of 1 */
const SNecran = (x, y, w, h) => { const m = Math.min(.22, h * .07); return { a: x - w / 2 + m, W: w - 2 * m - Math.min(w * .20, h * .42), E: (h - 2 * m) / 2 * .8 }; };
/* a rock of radius r */
const SNroche = (x, y, r, a, al, n = 11, g = 1) => { if (al < .01 || r < .02) return; const P = k => Array.from({ length: n }, (_, i) => { const q = a + i * SNw / n, R = r * k * (.80 + .26 * hasard(i * 7 + g)); return [x + R * Math.cos(q), y + R * Math.sin(q)]; }); D.ligne(P(1), '#4b5066', .04, al, { ferme: 1, plein: '#767d94' }); D.ligne(P(.68).map(([X, Y]) => [X - r * .10, Y + r * .12]), '#9aa1b5', .01, al, { ferme: 1, plein: '#9aa1b5' }); for (let i = 0; i < 4; i++) { const q = a + i * 1.7 + g, R = r * .42; D.ball_([x + R * Math.cos(q), y + R * Math.sin(q)], r * (.08 + .07 * hasard(i + g)), '#5d647b', al); } };
/* who hears what, in Hz, and their picture in a window */
const SNQUI = [{ id: 'elephant', a: 16, b: 12000, c: '#64748f', nom: ['éléphant', 'elephant'] }, { id: 'toi', a: 20, b: 20000, c: '#1f7fe0', nom: ['toi', 'you'] }, { id: 'chien', a: 67, b: 45000, c: '#c9702a', nom: ['chien', 'dog'] }, { id: 'chauve', a: 2000, b: 110000, c: '#6a48c0', nom: ['chauve-souris', 'bat'] }];
const SNportrait = (i, x, y, w, h, al, t = 0) => Dc.vue(x, y, w, h, al, () => {
  D.plaque(0, 0, w + 1, h + 1, ['#dce9d2', '#dbe8f8', '#f6e6d6', '#c6cdea'][i], 1, 0);
  if (i === 0) D.pic('elephant2', .01 * w, -.02 * h, Math.min(w * .94, h * 1.50)); else if (i === 1) On.tete(-.02 * w, -.04 * h, h * .92, { qui: 1 }); else if (i === 2) D.pic('chien2', w * .14, -h * .60, w * .92); else On.chauvesouris(w * .06, -.16 * h, Math.min(h * 1.6, w * .95), { q: .20 + .10 * Math.sin(3 * t), crie: 1 });
}, { r: .18 });
const PLANCHES = {
  air(d) {
    Dc.sur(d, () => {
      const x0 = -6.5, x1 = 5.5, y = 0, A = .50, l = 5, xc = -3.4, f = X => -A * Math.sin(SNw * (X - xc) / l); D.plaque(0, 0, 40, 40, '#eef1f7', 1, 0);
      On.air((x0 + x1) / 2, y, x1 - x0, 3.5, f, { gauche: 0, r: .055, une: [4.1 + .0, .75, On.C.deux], a: A, r1: .17 }); On.hautparleur(x0, y, 3.9, f(x0), { fils: 0 }); On.tete(7.4, .1, 2.7, { qui: 3, sens: -1 });
      const L_ = (a, b) => D.ligne([a, b], '#59607a', .05, 1, { tirets: 1 }); L_([-8.1, 2.45], [-6.98, .95]); L_([-3.4, 2.45], [-3.4, 1.0]); L_([-.9, 2.45], [-.9, 1.0]); L_([4.1, 2.45], [4.1, .98]); Dc.cote(-3.4, -2.05, 1.6, -2.05, '', 1, { c: '#5b36b0' }); D.ligne([[-3.4, -1.0], [-3.4, -2.2]], '#5b36b0', .05, 1, { tirets: 1 }); D.ligne([[1.6, -1.0], [1.6, -2.2]], '#5b36b0', .05, 1, { tirets: 1 }); L_([7.3, -2.5], [7.4, -.2]);
    });
  }
};
/* the picture of the list */
function SNimage() {
  D.plaque(0, 0, 60, 60, '#e9edf7', 1, 0); const x0 = -4.3, x1 = 4.5, l = 3.25, A = .40, M = X => -A * Math.sin(SNw * (X - x0 - 1.55) / l);
  On.air((x0 + x1) / 2, 0, x1 - x0, 7.6, M, { gauche: 0, r: .085, n: 820 }); On.hautparleur(x0, 0, 8.6, .55); On.tete(8.0, .2, 6.0, { qui: 3, sens: -1 });
}
function creerFilm({ at, SC, _, LG }) {
  const { scn, lab, C, P } = Dc;
  const ici = (i, t) => { const s = SC[i].t0; return { v: D.v, s, al: scn(t, s), T: (j, m, p = 0) => at(i, j, m) + p, k: (j, m, d = .3, e = .2) => seg(t, at(i, j, m) - d, at(i, j, m) + e), b: j => SC[i].beats[j].t0 }; };
  const fond = (c = '#eef1f7') => D.plaque(0, 0, 60, 60, c, 1, 0), big = (s, x, y, z, al, c, o = {}) => { if (al > .01) D.big(s, x, y, z, al, { c, note: false, ...o }); };
  const table = (y, a = -30, b = 30) => { D.plaque((a + b) / 2, y - .19, b - a, .38, '#c2935f', 1, .03); D.plaque((a + b) / 2, y - .50, b - a - .5, .26, '#a5763f', 1, 0); };
  return {
    0(t) {
      const { v, s, T, k, b } = ici(0, t), z = v ? 2.35 : 2.62, sol = v ? -3.9 : -3.55, xa = v ? -4.75 : -8.7, xt = xa + .74 * z, xb = v ? 4.35 : 8.2, ye = sol + 1.60 * z, yp = sol + .80 * z, H = [T(0, 'entend', -2.9), b(1) + 1.3, b(2) + .9], lv = H.reduce((m, h) => Math.max(m, seg(t, h - .8, h - .25) * (1 - seg(t, h - .12, h))), 0), vb = H.reduce((m, h) => t > h ? Math.exp(-(t - h) * 2) * Math.cos(SNw * 5 * (t - h)) : m, 0);
      fond('#f2ebdf'); const yt = v ? 2.9 : 2.2, wt = v ? 5.0 : 5.6; D.plaque(v ? .2 : -.4, yt, wt + .3, 2.5, '#a5763f', 1, .08); D.plaque(v ? .2 : -.4, yt, wt, 2.2, '#2f5d4c', 1, .05); const xn = v ? .2 : -.4; for (let i = 0; i < 5; i++) D.ligne([[xn - wt / 2 + .4, yt - .5 + i * .25], [xn + wt / 2 - .4, yt - .5 + i * .25]], '#cfe3d8', .035); [[-1.6, 0], [-.9, 1], [-.2, 3], [.5, 2], [1.2, 1], [1.8, 4]].forEach(([X, n]) => { const Y = yt - .5 + n * .25; D.tourne(xn + X, Y, .35, () => D.plaque(xn + X, Y, .30, .21, '#f2f7f4', 1, .10)); D.ligne([[xn + X + .13, Y + .03], [xn + X + .13, Y + .72]], '#f2f7f4', .045); });
      if (!v) { On.guitare(4.5, 1.9, 2.5, { rot: Math.PI / 2 }); On.violon(-5.05, 2.2, 3.2, { rot: Math.PI / 2 }); } Dc.sol(sol, 'bois', 1);
      const kv = k(1, 'traverse', .9, .2), ko = k(2, 'oreille', .5, .2), y1 = yp + .35, X0 = xt + .33 * z, X1 = xb - .30 * z; if (kv > .01) { D.ligne([[X0, y1], [L(X0, X1, kv), L(y1, ye - .1, kv)]], '#59607a', .09, 1, { tirets: 1 }); big('?', L(X0, X1, .5), L(y1, ye, .5) + .62, 1.1, kv * (1 - ko), '#3a4160'); }
      SNtambour(xt, sol, z, vb); const a = L(-.42, .55, lv), hx = xa + .40 * z, hy = sol + L(1.00, 1.15, lv) * z; Dc.perso(xa, sol, z, { qui: 1, pose: 'debout', mains: [[.40, L(1.00, 1.15, lv)], [.34, .98]] }); D.ligne([[hx - .04 * z, hy + .02 * z], [hx + .36 * z * Math.cos(a), hy + .36 * z * Math.sin(a)]], '#8a5a2b', .11); D.ball_([hx + .36 * z * Math.cos(a), hy + .36 * z * Math.sin(a)], .09, '#8a5a2b', 1); D.ball_([hx, hy], .055 * z, '#8d5a3c', 1);
      const ke = k(0, 'entend', .5, .1) * (1 - seg(t, b(1) - .2, b(1) + .6)); Dc.perso(xb, sol, z, { qui: 6, sens: -1, pose: 'debout', mains: [[L(.10, .38, ke), L(.80, 1.42, ke)], null] }); if (ko > .01) { D.ring(xb - .01 * z, ye, L(.9, .42, ko) + .04 * Math.sin(3 * t), ko, '#c25000', .1); big('?', xb - .95, ye + .95, 1.1, ko, '#c25000'); }
    },
    1(t) {
      if (!D.v && D.toile.width === 1200 && D.toile.height === 675) return SNimage();
      const { v, T, k, b } = ici(1, t), m = seg(t, b(1) - 1.0, b(1)), x0 = v ? -3.3 : -6.3, x1 = v ? 3.1 : 6.5, y = v ? -.3 : -.25, H = v ? 4.2 : 3.5, hp = v ? 3.3 : 4.3, V = v ? 1.6 : 3, A = v ? .27 : .47, f = .65, t1 = T(1, 'compression', v ? -2.0 : -2.5), t2 = T(2, 'rarefaction', v ? -2.2 : -2.6), t3 = b(3) + .1, tv = T(0, 'vibre', -.4);
      const M = u => u < t3 ? A * seg(u, t1, t1 + .8) - 2 * A * seg(u, t2, t2 + 1.2) : -A * Math.cos(SNw * f * (u - t3)); fond();
      const X = L(v ? 1.9 : 1.7, x0, m), Y = L(v ? .3 : .1, y, m), h = L(v ? 5.9 : 6.4, hp, m), vib = .085 * h * Math.sin(SNw * 1.35 * (t - tv)) * seg(t, tv, tv + .4) * (1 - m), ka = seg(t, b(1) - .2, b(1) + .5);
      SNdevant(x0, x1, y, H, hp, M, t, V, { al: ka, hp: 0 }); On.hautparleur(X, Y, h, m < 1 ? vib : M(t)); On.tete(v ? 4.5 : 8.55, y, v ? 2.3 : 3.1, { qui: 3, sens: -1, al: ka });
      const k0 = k(0, 'vibre', -.7, 1.1) * (1 - seg(t, b(1) - 1.4, b(1) - .9)); if (k0 > .01) { const lx = v ? 3.2 : 5.2, ly = v ? 4.4 : 3.1; big(_('le cône', 'the cone'), lx, ly, .72, k0, '#6b4c00'); D.ligne([[lx - .6, ly - .5], [X - .075 * h, Y + .24 * h]], '#59607a', .06, k0); const ya = Y - .62 * h; for (const e of [-1, 1]) D.ligne([[X - .05 * h, ya], [X - .05 * h + e * .95, ya]], SNp, .13, k0, { fleche: 1, tete: .34 }); }
      const Yt = y + H / 2 + .16, z = v ? .54 : .60, etiq = (x, w, s, c, a) => { if (a < .01) return; D.ligne([[x - w, Yt + .2], [x - w, Yt], [x + w, Yt], [x + w, Yt + .2]], c, .09, a); big(s, x, Yt + .72, z, a, c); };
      const w1 = v ? .62 : .95, w2 = v ? .95 : 1.35, xc = x0 + V * (t - t1 - .4), xr = x0 + V * (t - t2 - .6); etiq(Math.max(xc, x0 + w1 + (v ? .7 : .4)), w1, 'compression', SNc, seg(t, t1 + .7, t1 + 1.2) * (1 - seg(xc, x1 - w1 - .7, x1 - w1 + .1))); etiq(Math.max(xr, x0 + w2 + .4), w2, _('raréfaction', 'rarefaction'), SNr, seg(t, t2 + 1.0, t2 + 1.5) * (1 - seg(xr, x1 - w2 - .5, x1 - w2 + .3)));
      if (t > t3) { const xe = v ? 4.5 : 8.55, kv = k(3, 'voyagent', .7, .1); for (let n = 0; n < 12; n++) { const q = t3 + (n + .25) / f, xn = x0 + V * (t - q); if (xn > x0 && xn < x1) SNpointe(xn, Yt, .17, SNc, seg(xn, x0, x0 + .5) * (1 - seg(xn, x1 - .4, x1))); const r = (t - q - (xe - .25 - x0) / V) / .8; if (r > 0 && r < 1) D.ring(xe, y, .22 + .5 * r, 1 - r, SNc, .1); } if (kv > .01) { const a = v ? 2.2 : 3.2; D.ligne([[-a, Yt + .72], [L(-a, a, kv), Yt + .72]], SNc, .11, 1, { fleche: 1, tete: .32 }); big(_('les compressions voyagent', 'the compressions travel'), 0, Yt + 1.3, z, kv, SNc); } }
    },
    2(t) {
      const { v, T, k, b } = ici(2, t), m = v ? seg(t, b(2) - .7, b(2) + .1) : 0, tb = v ? L(-2.9, -2.1, m) : -2.75, hp = v ? L(3.3, 2.9, m) : 3.5, y = tb + .66 * hp, x0 = v ? L(-1.55, -2.9, m) : -5.3, xb = v ? L(3.5, 4.55, m) : 6.4, hb = (y - tb) / .80, ts = b(1) - .05, f = 1.15, A = v ? .30 : .44, V = v ? 6 : 9;
      const M = u => A * Math.sin(SNw * f * (u - ts)) * seg(u, ts, ts + .7), u = t - (xb - x0) / V, kf = .78 * Math.cos(SNw * f * (u - ts)) * seg(u, ts, ts + .7), ks = seg(t, b(2) - .2, b(2) + .4), xm = v ? .25 : .2; fond(); table(tb);
      const kq = k(2, 'revient', 1.3, -.7), xf = xb - (v ? .95 : 1.15), H = v ? 2.4 : 2.5; if (ks > .01) SNdevant(x0, xf, y, H, hp, M, t, V, { al: ks, hp: 0, une: kq > .01 ? [xm, y + .08, On.C.deux] : null, a: A * kq, r1: .18 * kq }); On.hautparleur(x0, y, hp, M(t), { boite: 1 }); On.bougie(xb, tb, hb, kf, { t });
      const kg = k(0, 'grave', .5, .1) * (1 - seg(t, b(2) - .8, b(2) - .4)); big(_('une note très grave', 'a very low note'), x0 - .45 * hp + (v ? .55 : 0), y + .66 * hp + .62, v ? .56 : .62, kg, SNf); big(_('mouvement au ralenti', 'slowed down'), v ? Math.min(xb - .6, 3.1) : xb - .2, tb - 1.15, v ? .46 : .48, seg(t, b(1) + 1.2, b(1) + 1.8), '#59607a');
      const kr = k(2, 'revient', 1.2, -.5), km = k(2, 'molecule', .5, .1), ya = y - H / 2 - .38, kp = k(3, 'place', .9, -.2); for (const e of [-1, 1]) D.ligne([[xm, ya], [xm + e * (A + .5), ya]], SNp, .12, kr, { fleche: 1, tete: .32 }); if (kr > .01) D.ligne([[xm, y - .15], [xm, ya + .1]], SNp, .05, kr, { tirets: 1 });
      const yl = y + H / 2 + .56; big(_('une molécule d’air', 'one molecule of air'), xm, yl, v ? .54 : .60, km * (1 - seg(t, b(3) - .3, b(3) + .2)), SNp); const ke = k(3, 'energie', .6, .5); if (ke > .01) { const a = v ? -2.6 : -4.3, e = v ? 3.2 : 4.9; Dc.vec(a, yl - .12, (e - a) * ke, 0, '#d97a00', { w: .24, bord: 0 }); big(_('l’énergie voyage', 'the energy travels'), (a + e) / 2, yl + .62, v ? .58 : .66, ke, '#a85e00'); } big(_('l’air reste sur place', 'the air stays in place'), v ? -.6 : xm, v ? tb - 1.95 : tb - 1.15, v ? .54 : .58, kp, SNp);
    },
    3(t) {
      const { v, s, T, k, b } = ici(3, t), x = v ? -2.15 : -4.0, y0 = v ? -2.6 : -2.75, h = v ? 5.5 : 6.3, xt = v ? 4.45 : 8.4, ht = v ? 2.45 : 3.2, yt = y0 + 1.02 * ht, a = L(1, .80, seg(t, T(0, 'pompe'), b(1))) * L(1, .02, lin(t, b(1) + .2, T(1, 'vois', -.5))), t0 = T(0, 'sonne', -.4), ks = seg(t, b(3) - .7, b(3) - .1);
      if (ks < .999) {
        fond('#e8eef8'); table(y0 - .02); On.clochevide(x, y0, h, { air: a, t, sonne: t > t0 ? 1 : 0 }); On.tete(xt, yt, ht, { qui: 5, sens: -1 }); const xs = x + .40 * h, dd = xt - .56 * ht - xs; if (t > t0) On.arcs(xs, y0 + .5 * h, SNflot(3 * (t - t0), dd, .62), { pas: .62, r0: .2, r1: dd, ouv: v ? 34 : 28, c: SNc, w: .12, al: cl(Math.pow(a, .8) * 1.05 - .05) });
        const kp = k(0, 'pompe', .5, .1) * (1 - seg(t, b(2) - .4, b(2))); big(_('une pompe retire l’air', 'a pump removes the air'), v ? 1.6 : x + .78 * h, y0 - (v ? 1.15 : 1.12), v ? .50 : .54, kp, '#3a4160');
        const kl = k(1, 'vois', .5, .3), ex = xt - .36 * ht, ey = yt + .07 * ht, lx = x + .14 * h, ly = y0 + .46 * h; if (kl > .01) D.ligne([[lx, ly], [L(lx, ex - .15, kl), L(ly, ey, kl)]], '#e0a100', .15, 1, { fleche: 1, tete: .36 }); big(_('la lumière passe', 'light gets through'), v ? .6 : 2.6, v ? 3.75 : 1.65, v ? .56 : .60, k(2, 'vide', .9, -.2), '#8f6300'); const km = k(2, 'matiere', 1.0, 0); if (km > .01) { const yc = y0 + (v ? .33 : .385) * h; D.croix(xs + .50, yc, .30, km, '#d8322a'); big(_('le son ne passe pas', 'sound does not'), v ? 1.6 : xs + (_(1, 0) ? 4.05 : 3.2), v ? y0 - 1.15 : yc, v ? .54 : .60, km, SNc); }
      }
      if (ks > .01) D.groupe(ks, () => {
        Dc.ciel('espace', 1); const te = T(3, 'explosion', -.35), X = v ? 2.2 : 4.6, Y = v ? 2.0 : .7, R = v ? 1.35 : 1.5, q = t - te, za = v ? 2.3 : 2.9, xa = v ? -3.3 : -6.6, ya = v ? -4.6 : -2.9 + .12 * Math.sin(.9 * t);
        if (q < 0) { SNroche(X, Y, R, .12 * t, 1, 11, 3); SNroche(X - q * 2.6 + R * .8, Y - q * 1.9 + R * .55, .42, .9 * t, 1, 8, 5); } else { const e = 1 - Math.exp(-q * 1.1); D.pic('halo', X, Y, 4 + 8 * e, .95 * Math.exp(-q * .45)); D.pic('halo', X, Y, 2.5 + 3 * e, Math.exp(-q * .8)); for (let i = 0; i < 18; i++) { const w = i * 2.4 + hasard(i), d = (.9 + 2.3 * hasard(i * 3 + 2)) * e * 1.4; SNroche(X + d * Math.cos(w), Y + d * Math.sin(w), .16 + .30 * hasard(i * 5 + 1), w + q * (hasard(i) - .5) * 2, 1, 7, i); } }
        D.tourne(xa, ya + 1.1 * za, -.10 + .03 * Math.sin(.7 * t), () => Dc.astronaute(xa, ya, za, { mains: [[.42, 1.25], [-.34, 1.05]] })); big(_('aucun bruit', 'no noise'), v ? 1.9 : -1.9, v ? -4.1 : -3.1, .84, seg(t, te + .7, te + 1.3), '#ffffff');
      });
    },
    4(t) {
      const { v, T, k, b } = ici(4, t), w = v ? 10.2 : 9.5, h = v ? 3.2 : 3.7, E = v ? [[0, 3.95], [0, -.25]] : [[-5.15, 2.0], [5.15, 2.0]], TT = 2 / 110, m = seg(t, b(2) - .5, b(2) + .1), onde = (f, a) => s => a * Math.sin(SNw * f * s), tg = T(0, 'grave', -.7), ta = T(1, 'aigue', -.6), tf = T(2, 'fort', -.5), td = b(2) + .2; fond();
      const [kx, ky, kw, kh] = v ? [1.0, -4.45, 8.5, 1.75] : [1.7, -2.95, 13.2, 1.9], [mx, my, mh] = v ? [-4.55, -3.15, 2.5] : [-7.9, -1.75, 2.6]; SNfil([mx, my - .8 * mh], [mx - .1, my - mh - .5], [mx - (v ? .95 : 2.1), my - mh - .2], [v ? -4.95 : -9.75, v ? -1.8 : .1], '#3a4160', .10); On.micro(mx, my, mh);
      const on = []; let ck = SNf; if (m < .5) { if (t > tg && t < ta - .5) on.push(-24); if (t > ta) on.push(0); } else { ck = SNa; if (t > td && t < tf - .35 || t > tf) on.push(0); } On.clavier(kx, ky, kw, kh, { de: -24, n: 15, touche: on, c: ck });
      const k1 = L(seg(t, tg, tg + .9), seg(t, td, td + .8), m > .5 ? 1 : 0), k2 = m > .5 ? seg(t, tf, tf + .8) : seg(t, ta, ta + .9); E.forEach(([x, y], i) => On.oscillo(x, y, w, h, m > .5 ? onde(440, i ? .80 : .24) : onde(i ? 440 : 110, .8), { T: TT, c: m > .5 ? '#7df0a8' : '#ff9ccb', k: Math.max(.002, i ? k2 : k1), al: i && v ? 1 : 1 }));
      const yl = i => E[i][1] - h / 2 - .48, z = v ? .52 : .60, n1 = 1 - m, kf = k(1, 'frequence', .9, 0); big(_('grave : 110 Hz', 'low: 110 Hz'), E[0][0] - (v ? 2.6 : 2.2), yl(0), z, seg(t, tg + .5, tg + 1) * n1, SNf); big(_('aigu : 440 Hz', 'high: 440 Hz'), E[1][0] - (v ? 2.6 : 2.2), yl(1), z, seg(t, ta + .4, ta + .9) * n1, SNf); big(_('2 vibrations', '2 vibrations'), E[0][0] + (v ? 2.7 : 2.4), yl(0), z * .86, kf * n1, '#3a4160'); big(_('8 vibrations', '8 vibrations'), E[1][0] + (v ? 2.7 : 2.4), yl(1), z * .86, kf * n1, '#3a4160');
      big(_('440 Hz, doucement', '440 Hz, softly'), E[0][0], yl(0), z, seg(t, td + .3, td + .8) * m, SNa); big(_('440 Hz, fort', '440 Hz, loud'), E[1][0], yl(1), z, seg(t, tf + .2, tf + .7) * m, SNa);
      const kd = k(2, 'amplitude', .5, .2); if (kd > .01) E.forEach(([x, y], i) => { const G = SNecran(x, y, w, h), X = G.a + G.W * (1 / 440 * 2.25) / TT, Y = G.E * (i ? .80 : .24); D.ligne([[X, y], [X, y + Y * kd]], '#ffd76a', .12, 1, { fleche: i ? 1 : 0, tete: .3 }); if (i) D.big('amplitude', X + 1.75, y - h / 2 + .44, .46, kd, { c: '#ffd76a', note: false }); });
    },
    5(t) {
      const { v, T, k, b } = ici(5, t), w = v ? 10.2 : 9.5, h = v ? 2.9 : 3.6, E = v ? [[0, 2.55], [0, -2.85]] : [[-5.15, -1.35], [5.15, -1.35]], TT = 3 / 440, kn = [k(0, 'flute', .5, .2), k(0, 'violon', .5, .2)], kr = k(1, 'rythme', 1.2, -.3), kf = k(2, 'forme', .6, .2), kt = k(2, 'timbre', .4, .2); fond();
      const zf = v ? 10 : 11.6, zv = v ? 8.6 : 10.6, pf = v ? [1.0, 4.85] : [-5.1, 2.45], pv = v ? [.9, .02] : [5.0, 2.3]; D.groupe(kn[0], () => On.flute(...pf, zf, { trous: 4 })); D.groupe(kn[1], () => { On.violon(...pv, zv, { corde: 2, flou: kn[1] > .9 ? .006 : 0, mode: 1, doigt: .25 }); const u = .9 * Math.sin(1.5 * (t - T(0, 'violon'))); D.ligne([[pv[0] + .115 * zv + .07 * u, pv[1] - .13 * zv + u * .35 - (v ? .2 : .4)], [pv[0] + .085 * zv + .07 * u, pv[1] + .13 * zv + u * .35 + (v ? .1 : .2)]], '#6b3f1d', .13); });
      big(_('flûte', 'flute'), v ? -4.0 : pf[0], v ? 4.85 : 1.25, .62, kn[0], '#3a4160'); big(_('violon', 'violin'), v ? -3.9 : 1.15, v ? .02 : 3.55, .62, kn[1], '#3a4160');
      [SNflute, SNviolon].forEach((H, i) => { const [x, y] = E[i], G = SNecran(x, y, w, h), q = s => .92 * On.forme(440 * s + (i ? .05 : 0), H); On.oscillo(x, y, w, h, q, { T: TT, k: Math.max(.002, seg(t, T(0, i ? 'violon' : 'flute', .5), T(0, i ? 'violon' : 'flute', 1.9))) });
        for (let j = 1; j < 3; j++) D.ligne([[G.a + G.W * j / 3, y - h / 2 + .25], [G.a + G.W * j / 3, y + h / 2 - .25]], '#ffd76a', .06, kr, { tirets: 1 }); if (kf > .01) { const P = Array.from({ length: 121 }, (_, j) => { const s = TT / 3 * (1 + j / 120); return [G.a + G.W * s / TT, y + q(s) * G.E]; }); D.ligne(P, '#c9a8ff', .16, kf); }
        if (kr > .01 && (!v || i)) { const a = G.a + G.W / 3, e = G.a + G.W * 2 / 3, Y = y - h / 2 - .30; Dc.cote(a, Y, e, Y, '', kr, { c: '#6b4c00' }); big(_('même période', 'same period'), (a + e) / 2 + (v ? 0 : 0), Y - .48, v ? .50 : .52, kr * (1 - seg(t, T(2, 'timbre', -1.1), T(2, 'timbre', -.6))), '#6b4c00'); } });
      if (v) big(_('deux formes : deux timbres', 'two shapes: two timbres'), 0, -5.08, .58, kt, SNt); else { big(_('une forme', 'one shape'), -6.0, -3.93, .58, kt, SNt); big(_('une autre forme', 'another shape'), 4.3, -3.93, .58, kt, SNt); }
    },
    6(t) {
      const { v, T, k, b } = ici(6, t), xa = v ? -3.55 : -5.9, xz = v ? 5.45 : 10.1, X = f => L(xa, xz, Math.log10(f) / 5.3), yy = v ? [3.05, 1.15, -.75, -2.65] : [2.15, .75, -.65, -2.05], yb = v ? -3.85 : -3.0, yh = v ? 4.35 : 3.05, px = v ? -4.65 : -8.0, pw = v ? 1.75 : 2.1, ph = v ? 1.55 : 1.22; fond('#f4f6fb');
      const ki = k(1, 'infrasons', .6, .1), ku = k(2, 'ultrasons', .6, .1), zo = (a, e, c, al, s, ct, z) => { if (al < .01) return; D.plaque((X(a) + X(e)) / 2, (yb + yh) / 2, X(e) - X(a), yh - yb, c, al, 0); big(s, (X(a) + X(e)) / 2, yh + .42, z, al, ct); }; zo(20, 20000, '#dff0e4', k(0, 'vingt', .9, 0), _('sons audibles', 'sounds we hear'), SNa, v ? .46 : .54); zo(1, 20, '#dbe3f2', ki, _('infrasons', 'infrasound'), '#3f5a8c', v ? .44 : .54); zo(20000, 200000, '#e9dffa', ku, _('ultrasons', 'ultrasound'), SNt, v ? .38 : .52);
      D.ligne([[xa, yb], [xz + .1, yb]], '#3a4160', .07); for (let i = 0; i <= 5; i++) { const x = X(10 ** i); D.ligne([[x, yb - .12], [x, yb + .12]], '#3a4160', .07); if (i < 5 || !v) big(i === 5 ? _('100 000', '100,000') : i === 4 ? _('10 000', '10,000') : String(10 ** i), x, yb - .48, v ? .40 : .44, 1, '#3a4160'); } big(_('fréquence, en hertz', 'frequency, in hertz'), (xa + xz) / 2, yb - (v ? 1.15 : 1.0), v ? .44 : .44, 1, '#3a4160');
      const kq = [k(1, 'elephants', .7, .1), k(0, 'vingt', 1.1, -.4), k(2, 'chien', .6, .1), k(2, 'chauve', .6, .1)], kv = k(3, 'aigus', 1.2, .3); SNQUI.forEach((q, i) => {
        if (kq[i] < .01) return; SNportrait(i, px, yy[i], pw, ph, kq[i], t); const a = X(q.a), e = L(a + .2, X(q.b), i === 1 ? seg(t, T(0, 'vingt', -.1), T(0, 'vingtmille', .2)) : kq[i]); D.plaque((a + e) / 2, yy[i], e - a, v ? .46 : .5, q.c, kq[i], .2); { const s = _(...q.nom), z = v ? .41 : .50, w = D.width(s, z * D.u, 700) / D.u; big(s, a - .22 - w / 2, yy[i], z, kq[i], sombre(q.c, .25)); }
        if (i === 1) { big('20 Hz', a + (v ? .1 : .3), yy[1] + .62, v ? .44 : .48, k(0, 'vingt', .2, .2), '#155a9e'); big(_('20 000 Hz', '20,000 Hz'), X(20000) - (v ? .45 : .5), yy[1] + .62, v ? .44 : .48, k(0, 'vingtmille', .2, .2) * (1 - kv), '#155a9e'); if (kv > .01) { const x2 = X(20000), x1 = L(x2, X(9000), kv); D.plaque((x1 + x2) / 2 + .02, yy[1], x2 - x1 + .05, .54, '#eef2f8', 1, .05); for (let j = 0; x1 + .12 + j * .22 < x2; j++) D.ligne([[x1 + .05 + j * .22, yy[1] - .22], [x1 + .18 + j * .22, yy[1] + .22]], '#9fb6d2', .05); D.ligne([[x2 + .1, yy[1] + .62], [x2 - (v ? 1.0 : 1.5), yy[1] + .62]], '#c25000', .11, kv, { fleche: 1, tete: .3 }); big(_('avec l’âge', 'with age'), v ? x2 - 2.35 : x2 - 3.1, yy[1] + .62, v ? .46 : .50, kv, '#c25000'); } }
      });
    },
    bilan(t) {
      const { v, T, k, b } = ici('bilan', t), x0 = v ? -3.9 : -7.7, x1 = v ? 5.2 : -.5, y = v ? 4.3 : 2.35, H = v ? 1.8 : 2.2, hp = v ? 1.75 : 2.4, V = 2.1, A = .24, f = .7, M = u => A * Math.sin(SNw * f * u); fond();
      SNdevant(x0, x1, y, H, hp, M, t, V, { r: .05, n: v ? 330 : 330 }); big(_('les compressions voyagent', 'the compressions travel'), (x0 + x1) / 2 - (v ? .3 : .4), y - H / 2 - .5, v ? .50 : .52, k(0, 'voyagent', .5, .2), SNc);
      const xb = v ? -2.9 : 3.6, yb = v ? -.55 : .55, hb = v ? 2.75 : 3.5, kc = seg(t, b(1) - .2, b(1) + .5), kv = k(1, 'vide', .6, .1); On.clochevide(xb, yb, hb, { air: L(1, .02, kv), t, sonne: 1, al: kc }); if (v) { big(_('pas de matière,', 'no matter,'), 2.7, 1.15, .52, kv, '#3a4160'); big(_('pas de son', 'no sound'), 2.7, .45, .52, kv, '#3a4160'); } else { big(_('pas de matière,', 'no matter,'), 8.3, 2.55, .54, kv, '#3a4160'); big(_('pas de son', 'no sound'), 8.3, 1.8, .54, kv, '#3a4160'); }
      const TT = .01, S3 = [[s => .8 * Math.sin(SNw * (s < TT / 2 ? 400 * s : 1200 * s)), '#ff9ccb', SNf, k(2, 'hauteur', .8, 0), v ? _('fréquence :|grave, aigu', 'frequency:|low, high') : _('fréquence : grave, aigu', 'frequency: low, high')], [s => (s < TT / 2 ? .25 : .95) * Math.sin(SNw * 600 * s), '#7df0a8', SNa, k(2, 'fort', .8, 0), v ? _('amplitude :|faible, fort', 'amplitude:|soft, loud') : _('amplitude : faible, fort', 'amplitude: soft, loud')], [s => .9 * On.forme(400 * s, s < TT / 2 ? SNflute : SNviolon), '#c9a8ff', SNt, k(2, 'timbre', .6, .1), v ? _('forme :|timbre', 'shape:|timbre') : _('forme : timbre', 'shape: timbre')]];
      S3.forEach(([g, c, ct, al, s], i) => { if (al < .01) return; const X = v ? -2.5 : (i - 1) * 6.9, Y = v ? -1.70 - i * 1.5 : -1.75, w = v ? 5.4 : 6.2, h = v ? 1.3 : 2.2; On.oscillo(X, Y, w, h, g, { T: TT, nu: 1, c, al }); D.ligne([[X, Y - h / 2 + .06], [X, Y + h / 2 - .06]], '#e8eef8', .05, al * .8, { tirets: 1 }); if (v) s.split('|').forEach((q, j) => big(q, 2.95, Y + .30 - j * .62, .50, al, ct)); else big(s, X, Y - h / 2 - .48, .52, al, ct); });
    }
  };
}
