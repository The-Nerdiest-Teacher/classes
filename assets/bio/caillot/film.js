H.charge('moelle foie_org coeur cerveau poumons globule corps');
const PLR = '#d8472e', PLW = '#8f1d17', PLM = '#8a4fe0', PLJ = '#b07d2a', PLG = '#157a45', PLB = '#2c7fd8', PLN = '#2b3550';
const PLPALE = ['#e0a098', '#f7cdc7', '#fdeeec'];
/* one platelet. act = 0 a smooth disc, act = 1 a spiky activated one */
function PLplaq(x, y, s, al, act = 0, rot = 0) {
  if (al < .02) return; const P = [];
  for (let i = 0; i <= 44; i++) { const a = i / 44 * Math.PI * 2, sp = 1 + act * .5 * Math.cos(a * 5 + rot); P.push([x + Math.cos(a + rot) * s * sp, y + Math.sin(a + rot) * s * (1 - .34 * (1 - act)) * sp]); }
  D.ligne(P, H.col('#b89ae0', '#7a3fd0', act), .06, al, { ferme: 1, plein: H.col('#ddcdf6', '#c0a0f4', act) });
}
/* the wall of a vessel seen in section, with a tear in the top wall of half-width g. o.col = the collagen shows */
function PLvaisseau(x, y, w, h, t, al, o = {}) {
  if (al < .02) return;
  const P = [[x - w / 2, y], [x + w / 2, y]], yT = y + h / 2, yB = y - h / 2, g = o.trou || 0;
  H.tube(P, h, o.c || PLPALE, al, { mat: 1, bout: 'butt', plat: 1 });
  const F = H.fil(P); if (o.n !== 0) H.globules(F, t, { n: o.n || Math.round(w / 2.4), v: o.v ?? .05, r: h * .17, ecart: h * .24, al: al * .95 });
  D.ligne([[x - w / 2, yB], [x + w / 2, yB]], PLW, .17, al);
  if (g > 0) {
    D.ligne([[x - w / 2, yT], [x - g, yT]], PLW, .17, al); D.ligne([[x + g, yT], [x + w / 2, yT]], PLW, .17, al);
    D.ligne([[x - g, yT], [x - g - .3, yT + .52]], PLW, .15, al); D.ligne([[x + g, yT], [x + g + .3, yT + .52]], PLW, .15, al);
    if (o.col) PLcollagene(x + (o.cx || 0), yT, o.cw ?? g * .8, al * o.col);
  } else D.ligne([[x - w / 2, yT], [x + w / 2, yT]], PLW, .17, al);
  return F;
}
/* the collagen laid bare under the torn wall: fibres in zigzag */
function PLcollagene(x, y, g, al) {
  if (al < .02) return;
  for (let j = 0; j < 3; j++) { const Q = []; for (let i = 0; i <= 18; i++) { const k = i / 18; Q.push([x - g + 2 * g * k, y + .14 + j * .19 + Math.sin(k * 10 + j * 1.6) * .08]); } D.ligne(Q, '#a8762f', .085, al); }
}
/* the platelet plug: as k grows, more platelets pile up */
function PLbouchon(x, y, r, k, al, o = {}) {
  if (al < .02 || k <= 0) return; const n = o.n || 15;
  for (let i = 0; i < n; i++) { const a = i * 2.3994, d = Math.sqrt((i + .4) / n) * r; PLplaq(x + Math.cos(a) * d, y + Math.sin(a) * d * .72, r * (o.s || .30), al * cl((k * n - i) * 1.6), 1, a); }
}
/* the net of fibrin over a zone, thread after thread */
function PLfibrine(x, y, w, h, k, al, o = {}) {
  if (al < .02 || k <= 0) return; const n = o.n || 13;
  for (let i = 0; i < n; i++) {
    const a = i * 2.3994, b = a * 2.7 + 1.1, kk = cl((k * n - i) * 1.3);
    if (kk < .02) continue;
    D.ligne([[x + Math.cos(a) * w * .5, y + Math.sin(a * 1.7) * h * .5], [x + Math.cos(b) * w * .5, y + Math.sin(b * 1.3) * h * .5]], PLJ, o.w || .065, al * kk);
  }
}
/* the chain of factors: each one activates the next, bigger and bigger */
const PLFAC = ['XII', 'XI', 'IX', 'X'];
function PLchaine(x, y, dx, dy, k, al, z = 1, o = {}) {
  PLFAC.forEach((s, i) => {
    const X = x + dx * i, Y = y + dy * i, r = (.36 + i * .05) * z, manque = o.manque === i;
    if (i) { const px = x + dx * (i - 1), py = y + dy * (i - 1), d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, r0 = (.31 + (i - 1) * .05) * z;
      D.arrow(px + ux * (r0 + .12), py + uy * (r0 + .12), X - ux * (r + .16), Y - uy * (r + .16), al * cl(k * 5 - i + .5), manque || o.manque === i - 1 ? '#aeb4c4' : PLM, .1 * z); }
    if (manque) { D.place(X, Y, r, al * cl(k * 5 - i), 0); D.croix(X, Y, r * .8, al * cl(k * 5 - i - .3), PLR); }
    else D.ball(o.gris && i >= o.gris ? '#e4e7ee' : '#ece0ff', X, Y, r, al * cl(k * 5 - i), s);
  });
}
/* the loop that feeds itself: two arrows turning */
function PLboucle(x, y, r, al, k = 1) {
  if (al < .02) return;
  for (const s of [0, 1]) { const P = []; for (let i = 0; i <= 22; i++) { const a = Math.PI * (s + .12 + i / 22 * .76 * k); P.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } D.ligne(P, PLM, .12, al, { fleche: 1 }); }
}
/* a chromosome: X or Y. A red dot marks the faulty gene */
function PLchromo(x, y, s, al, type = 'X', o = {}) {
  if (al < .02) return; const c = o.c || '#5b7fc7';
  if (type === 'X') for (const d of [-1, 1]) D.ligne([[x - .52 * s * d, y + 1.0 * s], [x - .13 * s * d, y + .2 * s], [x + .13 * s * d, y - .2 * s], [x + .52 * s * d, y - 1.0 * s]], c, .3 * s, al);
  else { D.ligne([[x, y + .18 * s], [x, y - .95 * s]], c, .3 * s, al); for (const d of [-1, 1]) D.ligne([[x, y + .18 * s], [x + .4 * s * d, y + .88 * s]], c, .3 * s, al); }
  if (o.gene) H.disque(x - .22 * s, y + .5 * s, .17 * s, PLR, al * o.gene);
}
/* a clot stuck in a vessel: a dark lump of platelets, cells and fibrin */
function PLcaillot(x, y, r, al, o = {}) {
  if (al < .02) return;
  const P = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2; P.push([x + Math.cos(a) * r * (1 + .13 * Math.cos(a * 3 + 1)), y + Math.sin(a) * r * (o.h || .92)]); }
  D.ligne(P, '#7d2018', .07, al, { ferme: 1, plein: '#9c2a20' });
  for (let i = 0; i < 7; i++) { const a = i * 2.3994, d = Math.sqrt((i + .3) / 7) * r * .66; D.pic('globule', x + Math.cos(a) * d, y + Math.sin(a) * d * .8, r * .5, al * .9, a); }
  PLfibrine(x, y, r * 1.8, r * 1.5, 1, al * .85, { n: 9, w: .055 });
}
/* drops of blood that escape through the hole */
function PLfuite(x, y, t, al, k = 1, z = 1) {
  if (al < .02 || k <= 0) return;
  for (let i = 0; i < 9; i++) { const u = ((t * .5 + i / 9) % 1), a = (i - 4) * .16; H.disque(x + Math.sin(a) * u * 4.2 * z, y + u * 1.25 * z * k - u * u * .25 * z, (.26 - .11 * u) * z, PLR, al * k * Math.min(1, u * 6, (1 - u) * 3)); }
}
/* the still picture of the exercise: the wound, piece by piece */
function PLplaie() {
  const a = 1, yc = -1.4, h = 3.0, yT = yc + h / 2, yB = yc - h / 2;
  H.tube([[-8.8, yc], [8.8, yc]], h, PLPALE, a, { mat: 1, bout: 'butt', plat: 1 });
  H.globules(H.fil([[-8.4, yc], [8.4, yc]]), 0, { n: 7, v: 0, r: .5, ecart: .55, al: a });
  D.ligne([[-8.8, yB], [8.8, yB]], PLW, .30, a);
  D.ligne([[-8.8, yT], [-3.2, yT]], PLW, .30, a); D.ligne([[6.8, yT], [8.8, yT]], PLW, .30, a);
  D.ligne([[-3.2, yT], [-3.5, yT + .62]], PLW, .22, a); D.ligne([[6.8, yT], [7.1, yT + .62]], PLW, .22, a);
  PLcollagene(-2.0, yT, 1.0, a);
  PLplaq(-.2, 1.4, .55, a, 1, .4);
  PLbouchon(2.2, .5, 1.7, 1, a, { n: 18 });
  PLfibrine(4.8, .8, 4.6, 3.0, 1, a, { n: 15, w: .085 });
  D.pic('globule', 5.2, .1, 1.7, a, .35);
}
const PLANCHES = { plaie: H.planche(() => PLplaie()) };

function creerFilm({ at, SC, _, LG }) {
  const T = {
    se: at(0, 0, 'serre'), bo: at(0, 1, 'bouche'), fi: at(0, 2, 'fibrine'),
    mo: at(1, 0, 'morceaux'), co: at(1, 1, 'collagene'), vi: at(1, 2, 'vient'),
    po: at(2, 0, 'positive'), tr: at(2, 1, 'trou'), pl: at(2, 2, 'plaie'),
    ca: at(3, 0, 'cascade'), fo: at(3, 1, 'foie'), f2: at(3, 2, 'fibrine2'),
    re: at(4, 0, 'resserre'), sc: at(4, 1, 'seche'), di: at(4, 2, 'disparait'),
    hu: at(5, 0, 'huit'), mi: at(5, 1, 'mille'), ar: at(5, 2, 'articulations'),
    it: at(6, 0, 'intact'), pm: at(6, 1, 'poumon'), pr: at(6, 2, 'prevention'),
    b1: at('bilan', 0, 'serre2'), b2: at('bilan', 1, 'positive2'), b3: at('bilan', 2, 'bloque')
  };
  const pil = (s, x, y, al, o = {}) => D.pill(s, x, y, { al, size: .42, ...o });
  const PC = { bg: '#ffd9cf', fg: '#8c2614' }, PF = { bg: '#d6e4ff', fg: '#1b3f8f' }, PV = { bg: '#d5f2e1', fg: '#0a5a33' }, PM = { bg: '#e7ddff', fg: '#4b2a9e' }, PJ = { bg: '#ffe7bf', fg: '#7a4500' }, KO = { bg: '#ffd0ca', fg: '#96170f' }, PG = { bg: '#e7ebf4', fg: '#3a4664' };

  return {
    /* a cut, and the three answers that follow */
    0(t) {
      const v = D.v, a = app(t, SC[0].t0 + .1, .6), se = app(t, T.se - .3, 1.1), bo = app(t, T.bo - .3, 1.0), li = app(t, T.fi - .2, 1.0);
      const y0 = v ? 3.6 : 1.1, w = v ? 10.6 : 21, h = (v ? 2.3 : 2.6) - se * (v ? .5 : .6);
      PLvaisseau(0, y0, w, h, t, a, { trou: 1.75 - se * .6, n: v ? 5 : 9 });
      PLfuite(0, y0 + h / 2 + .2, t, a, 1 - se * .72, v ? .9 : 1.15);
      pil(_('le vaisseau se serre', 'the vessel tightens'), v ? 0 : -6.8, v ? 2.0 : 3.4, a * se * (v ? 1 - li : 1), { size: v ? .3 : .42, ...PC });
      pil(_('ça ralentit, ça ne bouche pas', 'it slows, it does not plug'), v ? 0 : 6.8, v ? .7 : 3.4, a * bo * (v ? 1 - li : 1), { size: v ? .3 : .4, ...PG });
      const E = [[_('1 · le vaisseau se serre', '1 · the vessel tightens'), PC], [_('2 · les plaquettes bouchent', '2 · platelets plug'), PM], [_('3 · la fibrine solidifie', '3 · fibrin sets it solid'), PJ]];
      E.forEach(([s, c], i) => pil(s, v ? 0 : (i - 1) * 7.2, v ? 1.4 - i * 1.5 : -2.5, a * app(t, T.fi - .1 + i * .45, 1.0), { size: v ? .32 : .42, ...c }));
    },
    /* platelets: fragments of marrow cells that stick to collagen and call in others */
    1(t) {
      const v = D.v, a = app(t, SC[1].t0 + .1, .6), mo = app(t, T.mo - .3, 1.0), co = app(t, T.co - .3, 1.0), vi = app(t, T.vi - .3, 1.0);
      const mx = v ? 0 : -8.8, my = v ? 4.2 : 1.9;
      H.mod('moelle', mx, my, v ? .8 : .85, a * mo);
      H.disque(mx + (v ? .1 : .1), my + .1, (v ? .62 : .66), '#c9b2ee', a * mo); H.disque(mx + .1, my + .1, (v ? .5 : .54), '#a67ce4', a * mo);
      D.big('≈', mx + .1, my + .1, .5, 0);
      for (let i = 0; i < 5; i++) { const u = ((t * .3 + i / 5) % 1); PLplaq(mx + (v ? 0 : 1.2 + u * 3.2), my + (v ? -1.0 - u * 1.3 : .3 - u * 1.4), v ? .2 : .24, a * mo * Math.min(1, u * 5, (1 - u) * 4), 0, i); }
      pil(_('mégacaryocyte de la moelle', 'megakaryocyte of the marrow'), mx, v ? 2.5 : -1.3, a * mo, { size: v ? .3 : .38, ...PM });
      /* the torn wall, seen close up */
      const wx = v ? 0 : 4.4, wy = v ? -1.1 : -1.5, ww = v ? 10.4 : 14.4;
      H.tube([[wx - ww / 2, wy - (v ? .95 : 1.1)], [wx + ww / 2, wy - (v ? .95 : 1.1)]], v ? 1.9 : 2.2, PLPALE, a, { mat: 1, bout: 'butt', plat: 1 });
      H.globules(H.fil([[wx - ww / 2, wy - (v ? .95 : 1.1)], [wx + ww / 2, wy - (v ? .95 : 1.1)]]), t, { n: v ? 4 : 6, v: .05, r: .38, ecart: .4, al: a * .95 });
      D.ligne([[wx - ww / 2, wy - (v ? 1.9 : 2.2)], [wx + ww / 2, wy - (v ? 1.9 : 2.2)]], PLW, .17, a);
      D.ligne([[wx - ww / 2, wy], [wx - 1.6, wy]], PLW, .22, a); D.ligne([[wx + 1.6, wy], [wx + ww / 2, wy]], PLW, .22, a);
      D.ligne([[wx - 1.6, wy], [wx - 1.9, wy + .5]], PLW, .18, a); D.ligne([[wx + 1.6, wy], [wx + 1.9, wy + .5]], PLW, .18, a);
      PLcollagene(wx, wy, 1.5, a * co);
      D.nom(_('collagène à nu', 'collagen laid bare'), wx + (v ? 2.6 : 5.0), wy + (v ? 1.9 : 2.2), [wx + .3, wy + .3], { al: a * co, size: v ? .3 : .38, ...PJ });
      for (let i = 0; i < 3; i++) { const k = a * co * app(t, T.co + .1 + i * .4, .8); PLplaq(wx - 1.15 + i * 1.15, wy + .5, v ? .38 : .44, k, k, i * 1.3); }
      for (let i = 0; i < 3; i++) H.disque(wx - .9 + i * .95, wy + 1.3 + Math.sin(t * 2 + i) * .2, .12, PLM, a * vi * .9);
      for (let i = 0; i < 4; i++) { const u = ((t * .32 + i / 4) % 1); PLplaq(wx + 2.4 + (1 - u) * (v ? 2.4 : 4.6), wy + 1.8 - (1 - u) * .6, v ? .3 : .36, a * vi * Math.min(1, u * 4, (1 - u) * 5), u, i); }
      pil(_('elles se collent et changent de forme', 'they stick and change shape'), v ? 0 : -6.0, v ? -3.6 : -3.4, a * co, { size: v ? .3 : .38, ...PC });
      pil(_('plus il y en a, plus il en vient', 'the more there are, the more come'), v ? 0 : 5.6, v ? -4.9 : 2.4, a * vi, { size: v ? .3 : .4, ...PM });
    },
    /* the plug grows by feeding itself, and stops at the edge of the wound */
    2(t) {
      const v = D.v, a = app(t, SC[2].t0 + .1, .6), po = app(t, T.po - .3, 1.0), tr = app(t, T.tr - .3, 1.6), pl = app(t, T.pl - .3, 1.0);
      const y0 = v ? 1.4 : -.8, g = v ? 1.5 : 1.8;
      PLvaisseau(0, y0, v ? 10.6 : 22, v ? 2.4 : 2.8, t, a, { trou: g, col: 1, cw: g * .55, cx: -g * .4, n: v ? 5 : 9 });
      PLfuite(0, y0 + (v ? 1.4 : 1.6), t, a, cl(1 - tr * 1.4), v ? .7 : .9);
      PLbouchon(g * .25, y0 + (v ? 1.0 : 1.2), (v ? 1.1 : 1.3) * Math.min(1, .35 + tr), tr, a, { n: 16 });
      for (let i = 0; i < 5; i++) { const u = ((t * .3 + i / 5) % 1); PLplaq((i % 2 ? 1 : -1) * (v ? 3.4 : 5.4) * (1 - u) + g * .25 * u, y0 + (v ? 2.4 : 2.9) - u * (v ? 1.1 : 1.3), v ? .28 : .34, a * tr * Math.min(1, u * 4, (1 - u) * 5), u, i); }
      const bx = v ? 0 : -7.6, by = v ? 4.6 : 2.4;
      PLboucle(bx, by, v ? .9 : 1.1, a * po);
      pil(_('plaquette collée', 'platelet stuck on'), bx - (v ? 2.0 : 2.6), by, a * po, { size: v ? .26 : .34, ...PM });
      pil(_('elle en appelle d’autres', 'it calls in others'), bx + (v ? 2.1 : 2.8), by, a * po, { size: v ? .26 : .34, ...PM });
      pil(_('rétroaction positive', 'positive feedback'), bx, by + (v ? 1.6 : 1.9), a * po, { size: v ? .32 : .44, ...PC, w: 750 });
      pil(_('le bouchon grossit jusqu’à fermer le trou', 'the plug grows until the hole is closed'), v ? 0 : 6.2, v ? -1.8 : 3.3, a * app(t, T.tr, 1.0), { size: v ? .3 : .4, ...PJ });
      pil(_('la paroi saine repousse les plaquettes', 'healthy wall pushes platelets away'), v ? 0 : 6.2, v ? -3.2 : -3.3, a * pl, { size: v ? .3 : .4, ...PV });
      if (pl > .3) for (const s of [-1, 1]) D.croix(s * (v ? 3.6 : 5.6), y0 + (v ? 1.4 : 1.6), .3, a * pl * .9, PLG);
    },
    /* the cascade: calcium, vitamin K, thrombin, and the net of fibrin */
    3(t) {
      const v = D.v, a = app(t, SC[3].t0 + .1, .6), ca = app(t, T.ca - .3, 1.3), fo = app(t, T.fo - .3, 1.0), f2 = app(t, T.f2 - .3, 1.2);
      if (v) PLchaine(-3.6, 5.1, 0, -1.15, ca, a, .95); else PLchaine(-10.0, 2.6, 3.0, 0, ca, a, 1.2);
      const tx = v ? -3.6 : 2.6, ty = v ? .55 : 2.6;
      D.arrow(v ? -3.6 : -.5, v ? 1.3 : 2.6, v ? -3.6 : 1.2, v ? 1.0 : 2.6, a * app(t, T.ca + .5, .8), PLM, .12);
      pil(_('thrombine', 'thrombin'), tx, ty, a * app(t, T.ca + .6, .8), { size: v ? .32 : .44, ...KO, w: 750 });
      pil(_('chacun en active|beaucoup d’autres', 'each one activates|many of the next'), v ? 2.1 : -6.0, v ? 4.4 : .6, a * ca, { size: v ? .3 : .4, ...PM });
      H.mod('foie_org', v ? 2.2 : -8.8, v ? 1.9 : -1.5, v ? .62 : .85, a * fo);
      H.ion('Ca²⁺', v ? 1.1 : -4.6, v ? 2.9 : -.9, a * fo, v ? .95 : 1.25);
      pil(_('vitamine K', 'vitamin K'), v ? 3.4 : -1.6, v ? 2.9 : -.9, a * fo, { size: v ? .3 : .4, ...PV });
      pil(_(v ? 'le foie fabrique|les facteurs' : 'le foie fabrique les facteurs', v ? 'the liver makes|the factors' : 'the liver makes the factors'), v ? 2.2 : -8.8, v ? .3 : -3.4, a * fo, { size: v ? .28 : .38, ...PJ });
      const fx = v ? 0 : 7.4, fy = v ? -3.2 : -1.4;
      PLbouchon(fx, fy, v ? 1.0 : 1.3, Math.min(1, a * 1.2), a * f2, { n: 14 });
      PLfibrine(fx, fy + .2, v ? 3.2 : 4.4, v ? 2.4 : 3.0, f2, a, { n: 14, w: .08 });
      for (let i = 0; i < 3; i++) D.pic('globule', fx + (i - 1) * (v ? .9 : 1.2), fy + (i % 2 ? .5 : -.4), v ? .85 : 1.1, a * f2 * .95, i);
      D.arrow(tx + (v ? .3 : .6), ty - (v ? .6 : .6), fx - (v ? 1.2 : .4), fy + (v ? 1.6 : 2.3), a * app(t, T.f2, .9), PLJ, .12);
      pil(_('le fibrinogène devient fibrine', 'fibrinogen becomes fibrin'), v ? 0 : 7.4, v ? -5.4 : -3.5, a * f2, { size: v ? .3 : .4, ...PJ });
    },
    /* the clot tightens, dries into a scab, then plasmin takes it apart */
    4(t) {
      const v = D.v, a = app(t, SC[4].t0 + .1, .6), K = [app(t, T.re - .4, 1.0), app(t, T.sc - .4, 1.0), app(t, T.di - .4, 1.0)];
      const P = v ? [[0, 3.6], [0, 0], [0, -3.6]] : [[-7.8, .2], [0, .2], [7.8, .2]];
      const CW = v ? 10.6 : 7.3, CH = v ? 3.4 : 6.4;
      P.forEach(([x, y], i) => H.carte(x, y, CW, CH, a * K[i], '#f4f6fc', .4, 0));
      /* 1: the platelets pull the threads together */
      const [x0, y0] = P[0], dx0 = v ? -3.1 : 0, cy0 = y0 + (v ? .1 : 1.4);
      PLbouchon(x0 + dx0, cy0, v ? .85 : 1.2, 1, a * K[0], { n: 14 });
      PLfibrine(x0 + dx0, cy0, v ? 2.4 : 3.4, v ? 1.9 : 2.6, 1, a * K[0], { n: 12, w: .07 });
      for (const s of [-1, 1]) D.arrow(x0 + dx0 + s * (v ? 1.9 : 2.6), cy0, x0 + dx0 + s * (v ? 1.1 : 1.5), cy0, a * K[0], PLM, .13);
      pil(_('le caillot se resserre', 'the clot tightens'), x0 + (v ? 1.9 : 0), y0 - (v ? .1 : 2.2), a * K[0], { size: v ? .3 : .4, ...PM });
      /* 2: a scab on the skin */
      const [x1, y1] = P[1], dx1 = v ? -3.1 : 0, cy1 = y1 + (v ? .1 : 1.4);
      D.ligne([[x1 + dx1 - (v ? 1.9 : 2.6), cy1 - .5], [x1 + dx1 + (v ? 1.9 : 2.6), cy1 - .5]], '#e8b79c', .5, a * K[1]);
      const S = []; for (let i = 0; i <= 24; i++) { const k = i / 24; S.push([x1 + dx1 + (k - .5) * (v ? 2.6 : 3.4), cy1 - .3 + Math.sin(k * Math.PI) * (v ? .6 : .8) + Math.sin(k * 14) * .06]); }
      D.ligne(S, '#6e2a16', .08, a * K[1], { plein: '#8c3a20' });
      pil(_('la croûte : le caillot séché', 'the scab: the dried clot'), x1 + (v ? 1.9 : 0), y1 - (v ? .1 : 2.2), a * K[1], { size: v ? .3 : .4, ...PJ });
      /* 3: plasmin cuts the threads */
      const [x2, y2] = P[2], dx2 = v ? -3.1 : 0, cy2 = y2 + (v ? .1 : 1.4), dd = app(t, T.di + .3, 1.2);
      for (let i = 0; i < 5; i++) { const a0 = i * 1.3 + .4, dx = Math.cos(a0) * (v ? 1.5 : 2.1), dy = Math.sin(a0) * (v ? 1.0 : 1.4), e = .18 + dd * .5;
        D.ligne([[x2 + dx2 - dx, cy2 - dy], [x2 + dx2 - dx * e, cy2 - dy * e]], PLJ, .07, a * K[2]);
        D.ligne([[x2 + dx2 + dx * e, cy2 + dy * e], [x2 + dx2 + dx, cy2 + dy]], PLJ, .07, a * K[2]); }
      H.disque(x2 + dx2, cy2, (v ? .42 : .55), PLG, a * K[2]); D.big(_('P', 'P'), x2 + dx2, cy2, v ? .36 : .46, a * K[2], { c: '#fff', w: 750, note: false });
      pil(_('la plasmine découpe la fibrine', 'plasmin cuts up the fibrin'), x2 + (v ? 1.9 : 0), y2 - (v ? .1 : 2.2), a * K[2], { size: v ? .28 : .38, ...PV });
    },
    /* haemophilia: one missing link, on the X chromosome */
    5(t) {
      const v = D.v, a = app(t, SC[5].t0 + .1, .6), hu = app(t, T.hu - .3, 1.2), mi = app(t, T.mi - .3, 1.0), ar = app(t, T.ar - .3, 1.0);
      if (v) PLchaine(-3.4, 5.3, 2.25, 0, 1, a, .8, { manque: 2, gris: 3 }); else PLchaine(-10.4, 2.5, 2.7, 0, 1, a, 1, { manque: 2, gris: 3 });
      pil(_('facteur VIII absent', 'factor VIII missing'), v ? 1.0 : -5.0, v ? 4.2 : 1.2, a * hu, { size: v ? .3 : .42, ...KO, w: 750 });
      pil(_('la cascade s’arrête là', 'the cascade stops there'), v ? 0 : .6, v ? 3.2 : 1.2, a * hu, { size: v ? .3 : .4, ...PG });
      const cx = v ? -2.4 : 3.6, cy = v ? 1.4 : -1.3;
      PLchromo(cx - (v ? .55 : .8), cy, v ? .85 : 1.25, a * mi, 'X', { gene: mi });
      PLchromo(cx + (v ? .65 : .9), cy - .1, v ? .85 : 1.25, a * mi, 'Y', { c: '#8d97ad' });
      pil(_('un garçon : un seul X', 'a boy: a single X'), cx, cy - (v ? 1.5 : 2.1), a * mi, { size: v ? .28 : .38, ...PF });
      const dx = v ? 2.6 : 9.0;
      PLchromo(dx - (v ? .55 : .8), cy, v ? .85 : 1.25, a * mi, 'X', { gene: mi });
      PLchromo(dx + (v ? .65 : .9), cy, v ? .85 : 1.25, a * mi, 'X');
      pil(_('une fille : une 2e copie', 'a girl: a 2nd copy'), dx, cy - (v ? 1.5 : 2.1), a * mi, { size: v ? .28 : .38, ...PV });
      pil(_('environ un garçon sur 5 000', 'about one boy in 5 000'), v ? 0 : 6.3, v ? -1.6 : 2.2, a * mi, { size: v ? .3 : .4, ...PM });
      pil(_('les saignements abîment|les articulations', 'the bleeds damage|the joints'), v ? 0 : -6.6, v ? -3.2 : -2.7, a * ar, { size: v ? .3 : .4, ...KO });
      pil(_('on remplace|le facteur manquant', 'the missing factor|is replaced'), v ? 0 : -.6, v ? -4.9 : -2.7, a * ar, { size: v ? .3 : .4, ...PV });
    },
    /* a clot where none is wanted: thrombosis, embolism, prevention */
    6(t) {
      const v = D.v, a = app(t, SC[6].t0 + .1, .6), it = app(t, T.it - .3, 1.0), pm = app(t, T.pm - .3, 1.0), pr = app(t, T.pr - .3, 1.0);
      const y0 = v ? 4.2 : 1.6, x0 = v ? 0 : -4.0, w = v ? 10.6 : 15.0;
      const F = PLvaisseau(x0, y0, w, v ? 2.3 : 2.6, t, a, { n: 0 });
      H.globules(H.fil([[x0 - w / 2, y0], [x0 - (v ? 1.6 : 2.0), y0]]), t, { n: v ? 4 : 6, v: .05 * (1 - it * .9), r: (v ? .4 : .45), ecart: .5, al: a });
      PLcaillot(x0 - (v ? .4 : .4), y0, v ? 1.0 : 1.15, a * it);
      pil(_(v ? 'thrombose :|un vaisseau intact' : 'thrombose : un vaisseau intact', v ? 'thrombosis:|an intact vessel' : 'thrombosis: an intact vessel'), v ? -1.4 : -7.4, v ? 2.5 : 3.4, a * it, { size: v ? .3 : .42, ...KO, w: 750 });
      const O = [['coeur', _('cœur', 'heart')], ['cerveau', _('cerveau', 'brain')], ['poumons', _('poumon', 'lung')]];
      O.forEach(([n, s], i) => {
        const X = v ? (i - 1) * 3.5 : 5.8 + i * 2.6, Y = v ? .2 : 1.2, k = a * pm * app(t, T.pm + i * .3, .8);
        H.mod(n, X, Y, v ? .5 : .62, k); pil(s, X, Y - (v ? 1.3 : 1.8), k, { size: v ? .26 : .34, ...PG });
      });
      if (pm > .05) { const u = ((t * .45) % 1); PLcaillot(v ? 2.6 + u * .9 : x0 - .4 + u * 15.4, v ? 3.4 - u * 2.6 : y0 - u * .4, (v ? .4 : .5), a * pm * Math.min(1, u * 5, (1 - u) * 4), { h: 1 }); }
      pil(_('embolie : il se coince plus loin', 'embolism: it jams further on'), v ? 0 : 6.6, v ? -1.9 : -2.3, a * pm, { size: v ? .3 : .4, ...PC });
      H.mod('corps', v ? -3.4 : -9.4, v ? -3.1 : -1.3, v ? .34 : .42, a * pr, -1.57);
      pil(_('bouger les jambes, c’est de la prévention', 'moving your legs is prevention'), v ? 0 : -6.4, v ? -5.0 : -3.5, a * pr, { size: v ? .3 : .4, ...PV });
    },
    bilan(t) {
      const v = D.v, a = app(t, SC.bilan.t0 + .1, .6), K = [app(t, SC.bilan.t0 + .2, 1.0), app(t, T.b2 - .4, 1.0), app(t, T.b3 - .4, 1.0)];
      const P = v ? [[0, 3.5], [0, -.3], [0, -4.0]] : [[-7.8, 0], [0, 0], [7.8, 0]];
      const CW = v ? 10.6 : 7.4, CH = v ? 3.2 : 7.4;
      P.forEach(([x, y], i) => H.carte(x, y, CW, CH, a * K[i], '#f3f6fd', .4, 0));
      const [x0, y0] = P[0];
      if (v) { PLvaisseau(x0 - 2.6, y0 + .7, 4.2, 1.5, t, a * K[0], { trou: .7, n: 2 }); PLbouchon(x0 - 2.5, y0 + 1.3, .6, 1, a * K[0], { n: 9 }); }
      else { PLvaisseau(x0, y0 + 2.2, 6.4, 2.0, t, a * K[0], { trou: 1.0, n: 4 }); PLbouchon(x0 + .1, y0 + 3.1, .85, 1, a * K[0], { n: 12 }); PLfibrine(x0 + .1, y0 + 3.1, 2.4, 1.8, 1, a * K[0], { n: 9, w: .06 }); }
      [[_('1 · le vaisseau se serre', '1 · the vessel tightens'), PC], [_('2 · les plaquettes bouchent', '2 · platelets plug'), PM], [_('3 · la fibrine solidifie', '3 · fibrin sets it solid'), PJ]]
        .forEach(([s, c], i) => pil(s, x0 + (v ? 1.9 : 0), v ? y0 + .9 - i * .85 : y0 - .3 - i * 1.3, a * K[0], { size: v ? .26 : .36, ...c }));
      const [x1, y1] = P[1];
      PLboucle(x1 - (v ? 2.6 : 0), y1 + (v ? .1 : 2.2), v ? .62 : 1.0, a * K[1]);
      pil(_('rétroaction positive', 'positive feedback'), x1 + (v ? 1.9 : 0), y1 + (v ? .7 : .4), a * K[1], { size: v ? .28 : .4, ...PC, w: 750 });
      pil(_('le bouchon s’emballe', 'the plug runs away'), x1 + (v ? 1.9 : 0), y1 - (v ? .1 : .9), a * K[1], { size: v ? .26 : .36, ...PM });
      pil(_('la paroi saine l’arrête', 'healthy wall stops it'), x1 + (v ? 1.9 : 0), y1 - (v ? .9 : 2.2), a * K[1], { size: v ? .26 : .36, ...PV });
      const [x2, y2] = P[2];
      PLcaillot(x2 - (v ? 2.6 : 0), y2 + (v ? .1 : 2.2), v ? .62 : .9, a * K[2]);
      pil(_('trop peu : on saigne', 'too little: you bleed'), x2 + (v ? 1.9 : 0), y2 + (v ? .7 : .3), a * K[2], { size: v ? .28 : .38, ...KO });
      pil(_('au mauvais endroit : ça bloque', 'in the wrong place: it blocks'), x2 + (v ? 1.9 : 0), y2 - (v ? .8 : 1.3), a * K[2], { size: v ? .26 : .36, ...PC });
    }
  };
}
