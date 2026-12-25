H.charge('moelle thyroide rein_coupe corps coeur tuque globule');
const CAO = '#e8830c', CAV = '#157a45', CAF = '#2c7fd8', CAM = '#8a4fe0', CAR = '#c2410c';
const CAINT = ['#b4724a', '#e09a6e', '#f3c6a4'];
/* a bone seen cut open; k = how hard the osteoclasts are digging */
function CAos(x, y, s, al, k, t) {
  if (al < .02) return;
  H.halo(x, y, 2.6 * s, CAO, .35 * al * k);
  H.mod('moelle', x, y, s, al);
}
/* a cell that eats the bone (orange) or rebuilds it (green) */
function CAcel(x, y, r, c, al, t, i = 0) {
  if (al < .02) return;
  const w = 1 + .06 * Math.sin(t * 2.2 + i);
  H.disque(x, y, r * 1.18 * w, '#ffffff', al); H.disque(x, y, r * w, c, al);
  for (let j = 0; j < 3; j++) H.disque(x + Math.cos(j * 2.1 + i) * r * .42, y + Math.sin(j * 2.1 + i) * r * .42, r * .2, '#ffffff', al * .55);
}
/* calcium ions that travel from A to B */
function CAflux(ax, ay, bx, by, t, al, n = 3, z = .8, v = .4) {
  for (let i = 0; i < n; i++) { const q = ((t * v + i / n) % 1); H.ion('Ca²⁺', L(ax, bx, q), L(ay, by, q), al * Math.min(1, q * 6, (1 - q) * 5), z); }
}
/* the thyroid with the four parathyroid glands behind it; k = how loud they are */
function CApara(x, y, s, al, k, t, o = {}) {
  if (al < .02) return;
  const e = o.ec || 1, r = (o.r || .2) * s;
  const P = [[-.62 * e, .86 * e], [.62 * e, .86 * e], [-.62 * e, -.30 * e], [.62 * e, -.30 * e]];
  P.forEach(([dx, dy], i) => { const px = x + dx * s, py = y + dy * s; H.halo(px, py, r * 2.1, CAM, .55 * al * k * (.5 + .5 * Math.sin(t * 2.4 + i))); H.disque(px, py, r, '#ffffff', al); H.disque(px, py, r * .78, CAM, al); });
  H.mod('thyroide', x, y, s, al);
  P.forEach(([dx, dy], i) => { const px = x + dx * s, py = y + dy * s; H.disque(px, py, r, '#ffffff', al * .9); H.disque(px, py, r * .78, CAM, al * .9); });
}
/* a coil of intestine */
function CAintestin(x, y, s, al, t, k = 0) {
  if (al < .02) return;
  const P = []; for (let i = 0; i <= 26; i++) { const q = i / 26; P.push([x + (q - .5) * 3.6 * s, y + Math.sin(q * Math.PI * 3) * .8 * s]); }
  H.tube(P, .56 * s, CAINT, al, { mat: 1 });
  if (k > .02) for (let i = 0; i < 3; i++) { const q = ((t * .5 + i / 3) % 1); H.ion('Ca²⁺', x + (q - .5) * 3.2 * s, y + Math.sin(q * Math.PI * 3) * .8 * s + 1.0 * s * q, al * k * Math.min(1, q * 5, (1 - q) * 4), .72); }
}
/* the sun, drawn by hand */
function CAsoleil(x, y, r, al, t) {
  if (al < .02) return;
  H.halo(x, y, r * 2.4, '#f6c445', .5 * al);
  for (let i = 0; i < 10; i++) { const A = i * Math.PI / 5 + t * .1; D.ligne([[x + Math.cos(A) * r * 1.3, y + Math.sin(A) * r * 1.3], [x + Math.cos(A) * r * 1.8, y + Math.sin(A) * r * 1.8]], '#f0a81e', .12, al); }
  H.disque(x, y, r, '#ffd14d', al); H.disque(x - r * .18, y + r * .2, r * .3, '#ffe79a', al * .7);
}
/* a bar of a certain height, with its number under it */
function CAbarre(x, y0, h, w, c, al, txt, sous, size) {
  if (al < .02) return;
  H.carte(x, y0 + h / 2, w, Math.max(.05, h), al, c, .18, 0);
  D.big(txt, x, y0 + h + .42 * size / .36, size, al, { c: '#2b3550', w: 750 });
  D.big(sous, x, y0 - .55 * size / .36, size * .85, al, { c: '#6b7490', w: 600 });
}
/* the drawing of the loop, used by the film and by the exercise */
function CAboucle(t, o = {}) {
  const a = o.al ?? 1, k = o.k ?? .6;
  H.tube([[-3.2, 2.4], [0, 2.7], [4.0, 2.4]], .46, H.SANG, a, { mat: 1 });
  H.globules(H.fil([[-3.2, 2.4], [0, 2.7], [4.0, 2.4]]), t, { n: 6, v: .05, r: .13, al: a });
  CApara(-5.4, 2.3, .85, a, k, t, { ec: 1.5, r: .3 });
  CAos(-5.4, -2.3, .62, a, k, t);
  H.mod('rein_coupe', .2, -2.6, .78, a);
  CAintestin(5.4, -2.3, .92, a, t, k);
  D.ligne([[-5.4, .7], [-5.4, -.9]], CAM, .1, a * .9, { tirets: [.24, .2] });
  D.ligne([[-4.8, 1.9], [-2.2, -1.4], [-.6, -2.0]], CAM, .1, a * .9, { tirets: [.24, .2] });
  D.ligne([[-4.6, 2.0], [1.6, -.2], [4.6, -1.6]], CAM, .1, a * .9, { tirets: [.24, .2] });
  D.arrow(-5.0, -1.3, -3.4, 2.0, a, CAO, .12);
  D.arrow(.6, -1.5, 1.6, 2.0, a, CAO, .12);
  D.arrow(4.8, -1.4, 3.4, 2.0, a, CAO, .12);
}
const PLANCHES = { boucle: H.planche(() => CAboucle(0, { al: 1, k: .6 })) };

function creerFilm({ at, SC, _, LG }) {
  const T = {
    os: at(0, 0, 'os'), de: at(0, 1, 'deux'), cr: at(0, 2, 'crispent'),
    cu: at(1, 0, 'creusent'), ob: at(1, 1, 'osteoblastes'), qu: at(1, 2, 'quatre'),
    q4: at(2, 0, 'quatre'), me: at(2, 1, 'mesure'), pt: at(2, 2, 'pth'),
    li: at(3, 0, 'liberent'), ur: at(3, 1, 'urine'), vi: at(3, 2, 'vitamine'),
    ta: at(4, 0, 'taisent'), ca: at(4, 1, 'calcitonine'), ba: at(4, 2, 'baisse'),
    ma: at(5, 0, 'manges'), so: at(5, 1, 'soleil'), tr: at(5, 2, 'treize'),
    mi: at(6, 0, 'mille'), vg: at(6, 1, 'vingt'), po: at(6, 2, 'poids'),
    bp: at('bilan', 0, 'pth'), bo: at('bilan', 1, 'os'), bv: at('bilan', 2, 'vitamine')
  };
  const pil = (s, x, y, al, o = {}) => D.pill(s, x, y, { al, size: .42, ...o });
  const PC = { bg: '#ffd9cf', fg: '#8c2614' }, PF = { bg: '#d6e4ff', fg: '#1b3f8f' }, PV = { bg: '#d5f2e1', fg: '#0a5a33' }, PM = { bg: '#e7ddff', fg: '#4b2a9e' }, PJ = { bg: '#ffe7bf', fg: '#7a4500' }, KO = { bg: '#ffd0ca', fg: '#96170f' };
  /* the calcium of the blood, on its track */
  const piste = (x, y, w, h, Ca, al) => H.niveau(x, y, w, h, cl((Ca - 1.6) / 1.6), al, { c: Ca > 2.6 ? CAR : Ca < 2.2 ? CAF : CAV, zone: [.375, .625] });
  return {
    0(t) {
      const v = D.v, a = app(t, .15, .6), d = app(t, T.de - .4, 1.0), c = app(t, T.cr - .3, 1.0);
      CAos(v ? -2.4 : -8.6, v ? 4.4 : 1.6, v ? .52 : .8, a, 0, t);
      pil(_('l’os garde 99 % de ton calcium', 'the bone holds 99 % of your calcium'), v ? 1.2 : -8.6, v ? 4.4 : -1.0, a, { size: v ? .3 : .38, ...PJ });
      H.mod('coeur', v ? -2.4 : -2.4, v ? 2.2 : 1.6, (v ? .3 : .42) * (1 + .08 * Math.max(0, Math.sin(t * 3.6))), a * app(t, .9, 1.0));
      pil(_('le reste : cœur et muscles', 'the rest: heart and muscles'), v ? 1.4 : -2.4, v ? 2.2 : -1.0, a * app(t, .9, 1.0), { size: v ? .3 : .38, ...PC });
      piste(v ? 0 : 6.2, v ? -.1 : 1.6, v ? 8.6 : 7.4, v ? 1.0 : .9, 2.4, a * d);
      pil(_('de 2,2 à 2,6 millimoles par litre', 'from 2.2 to 2.6 millimoles per litre'), v ? 0 : 6.2, v ? -1.3 : .2, a * d, { size: v ? .3 : .38, ...PV });
      pil(_('le calcium du sang', 'the calcium of the blood'), v ? 0 : 6.2, v ? 1.1 : 2.9, a * d, { size: v ? .32 : .4, bg: '#ffffff', fg: '#4b5570' });
      pil(_('trop bas : crampes et picotements', 'too low: cramps and tingling'), v ? 0 : 6.2, v ? -2.7 : -1.2, a * c, { size: v ? .3 : .38, ...PF });
      pil(_('trop haut : lent et confus', 'too high: slow and confused'), v ? 0 : 6.2, v ? -3.9 : -2.4, a * app(t, T.cr + .9), { size: v ? .3 : .38, ...KO });
    },
    1(t) {
      const v = D.v, a = app(t, SC[1].t0 + .1, .6), cu = app(t, T.cu - .4, 1.0), ob = app(t, T.ob - .3, 1.0), qu = app(t, T.qu - .3, 1.0);
      const bx = v ? 0 : -1.0, by = v ? 2.6 : 1.4;
      CAos(bx, by, v ? .75 : 1.15, a, cu, t);
      const ox = bx - (v ? 2.1 : 3.2), oy = by - (v ? 1.5 : 2.0);
      CAcel(ox, oy, v ? .34 : .44, CAO, a * cu, t, 0);
      if (cu > .3) CAflux(ox, oy + (v ? .5 : .6), ox - (v ? 1.0 : 1.6), oy + (v ? 2.2 : 2.6), t, a * cu, 3, v ? .66 : .8);
      pil(_('ostéoclaste : il creuse', 'osteoclast: it digs'), ox - (v ? .2 : .4), oy - (v ? 1.0 : 1.2), a * cu, { size: v ? .28 : .36, ...PJ });
      const nx = bx + (v ? 2.1 : 3.2), ny = oy;
      CAcel(nx, ny, v ? .34 : .44, CAV, a * ob, t, 1.6);
      if (ob > .3) CAflux(nx + (v ? 1.0 : 1.6), ny + (v ? 2.2 : 2.6), nx, ny + (v ? .5 : .6), t, a * ob, 3, v ? .66 : .8);
      pil(_('ostéoblaste : il reconstruit', 'osteoblast: it builds back'), nx + (v ? .2 : .4), ny - (v ? 1.0 : 1.2), a * ob, { size: v ? .28 : .36, ...PV });
      pil(_('la réserve du corps : 99 %', 'the reserve of the body: 99 %'), v ? 0 : 7.6, v ? -4.4 : 1.4, a * qu, { size: v ? .32 : .42, ...PJ });
      pil(_('le sang n’en a qu’un gramme', 'the blood holds only a gram'), v ? 0 : 7.6, v ? -5.4 : .2, a * app(t, T.qu + .8), { size: v ? .3 : .38, ...PF });
    },
    2(t) {
      const v = D.v, a = app(t, SC[2].t0 + .1, .6), q4 = app(t, T.q4 - .4, 1.0), me = app(t, T.me - .3, 1.0), pt = app(t, T.pt - .3, 1.0);
      const px = v ? -2.6 : -7.4, py = v ? 3.2 : .4;
      CApara(px, py, v ? .72 : 1.0, a, q4 * (.4 + .6 * me), t);
      pil(_('quatre parathyroïdes', 'four parathyroid glands'), v ? 1.6 : -7.4, v ? 3.2 : -3.0, a * q4, { size: v ? .3 : .38, ...PM });
      const sx = v ? 0 : -1.4, sy = v ? .2 : 1.8;
      H.tube([[sx - (v ? 3.6 : 3.0), sy], [sx + (v ? 3.6 : 3.0), sy]], .5, H.SANG, a * me, { mat: 1 });
      for (let i = 0; i < 4; i++) { const q = ((t * .25 + i / 4) % 1); H.ion('Ca²⁺', sx - (v ? 3.4 : 2.8) + q * (v ? 6.8 : 5.6), sy, a * me, .76); }
      pil(_('le récepteur mesure sans arrêt', 'the receptor measures without stopping'), sx, sy - (v ? 1.2 : 1.3), a * me, { size: v ? .3 : .38, ...PF });
      const hx = v ? 0 : 6.6, hy = v ? -2.6 : 1.0;
      if (pt > .02) {
        for (let i = 0; i < 5; i++) { const q = ((t * .4 + i / 5) % 1); H.disque(hx - (v ? 3.2 : 4.4) + q * (v ? 6.4 : 5.2), hy + .9 + .35 * Math.sin(q * 7 + i), .19, CAM, a * pt * Math.min(1, q * 6, (1 - q) * 4)); }
        pil('PTH', hx, hy - (v ? .2 : .1), a * pt, { size: v ? .42 : .56, ...PM });
        pil(_('le calcium baisse, la PTH part', 'calcium falls, PTH goes out'), hx, hy - (v ? 1.4 : 1.4), a * app(t, T.pt + .7), { size: v ? .3 : .38, ...PM });
      }
    },
    3(t) {
      const v = D.v, a = app(t, SC[3].t0 + .1, .6), li = app(t, T.li - .4, 1.0), ur = app(t, T.ur - .3, 1.0), vi = app(t, T.vi - .3, 1.0);
      pil('PTH', v ? 0 : -9.6, v ? 5.0 : 2.6, a, { size: v ? .4 : .54, ...PM });
      const Y = v ? [3.1, -.2, -3.2] : [1.0, 1.0, 1.0], X = v ? [0, 0, 0] : [-4.6, 1.2, 7.6];
      CAos(X[0], Y[0], v ? .46 : .62, a * li, li, t);
      if (li > .3) CAflux(X[0] + (v ? 1.4 : 1.8), Y[0], X[0] + (v ? 2.8 : 3.0), Y[0] + (v ? .9 : 1.4), t, a * li, 3, .72);
      pil(_('l’os libère du calcium', 'the bone releases calcium'), X[0], Y[0] - (v ? 1.3 : 1.9), a * li, { size: v ? .3 : .38, ...PJ });
      H.mod('rein_coupe', X[1], Y[1] + (v ? .1 : .1), v ? .5 : .72, a * ur);
      if (ur > .3) CAflux(X[1] + (v ? 1.2 : 1.5), Y[1] - .6, X[1] + (v ? 2.6 : 2.8), Y[1] + (v ? .8 : 1.2), t, a * ur, 2, .72);
      pil(_('le rein garde le calcium', 'the kidney keeps the calcium'), X[1], Y[1] - (v ? 1.5 : 2.1), a * ur, { size: v ? .3 : .38, ...PF });
      CAintestin(X[2], Y[2] + .1, v ? .62 : .86, a * vi, t, vi);
      pil(_('l’intestin en absorbe plus', 'the intestine absorbs more'), X[2], Y[2] - (v ? 1.35 : 1.9), a * vi, { size: v ? .3 : .38, ...PV });
      pil(_('vitamine D activée', 'vitamin D switched on'), v ? 0 : 7.6, v ? -5.35 : 2.9, a * app(t, T.vi + .5), { size: v ? .3 : .38, ...PM });
    },
    4(t) {
      const v = D.v, a = app(t, SC[4].t0 + .1, .6), ta = app(t, T.ta - .4, 1.0), ca = app(t, T.ca - .3, 1.0), ba = app(t, T.ba - .3, 1.0);
      const Ca = 2.4 + .22 * app(t, T.ta - .8, 2.0) - .1 * ba;
      piste(v ? 0 : -5.6, v ? 4.6 : 2.6, v ? 8.4 : 7.6, v ? 1.0 : .9, Ca, a);
      pil((LG === 'en' ? Ca.toFixed(1) : Ca.toFixed(1).replace('.', ',')) + ' mmol/L', v ? 0 : -5.6, v ? 3.4 : 1.4, a, { size: v ? .3 : .38, bg: '#ffffff', fg: '#4b5570' });
      CApara(v ? -2.6 : -5.6, v ? 1.2 : -1.6, v ? .6 : .8, a, .9 * (1 - ta), t);
      pil(_('les parathyroïdes se taisent', 'the parathyroid glands go quiet'), v ? 1.2 : -5.6, v ? 1.2 : -3.4, a * ta, { size: v ? .28 : .36, ...PM });
      const cx = v ? 0 : 4.0, cy = v ? -1.6 : 1.4;
      H.mod('thyroide', cx - (v ? 2.4 : 3.2), cy, v ? .5 : .66, a * ca);
      if (ca > .3) for (let i = 0; i < 4; i++) { const q = ((t * .45 + i / 4) % 1); H.disque(cx - (v ? 1.9 : 2.5) + q * (v ? 2.9 : 3.6), cy + .2 * Math.sin(q * 6 + i), .17, CAF, a * ca * Math.min(1, q * 6, (1 - q) * 4)); }
      CAcel(cx + (v ? 1.9 : 2.6), cy, v ? .32 : .42, CAO, a * ca, t, 2.2);
      D.ligne([[cx + (v ? 1.4 : 2.0), cy + (v ? .5 : .6)], [cx + (v ? 2.4 : 3.2), cy - (v ? .5 : .6)]], CAR, .12, a * ca);
      pil(_('la calcitonine freine les ostéoclastes', 'calcitonin slows the osteoclasts'), cx, cy - (v ? 1.3 : 1.5), a * ca, { size: v ? .28 : .36, ...PF });
      pil(_('chez l’humain, le vrai frein : une PTH qui baisse', 'in humans, the real brake: PTH going down'), v ? 0 : 2.6, v ? -4.4 : -3.2, a * ba, { size: v ? .3 : .4, ...PM });
    },
    5(t) {
      const v = D.v, a = app(t, SC[5].t0 + .1, .6), ma = app(t, T.ma - .4, 1.0), so = app(t, T.so - .3, 1.0), tr = app(t, T.tr - .3, 1.0);
      const ix = v ? 0 : -8.6, iy = v ? 5.0 : 2.2;
      CAintestin(ix, iy, v ? .62 : .8, a * ma, t, .25 * ma);
      pil(_('sans vitamine D, presque rien ne passe', 'without vitamin D, almost nothing gets through'), ix, iy - (v ? 1.3 : 1.6), a * ma, { size: v ? .28 : .36, ...PJ });
      const sx = v ? -2.6 : -1.6, sy = v ? 1.2 : 1.8;
      CAsoleil(sx - (v ? .6 : 1.4), sy + (v ? 1.0 : 1.2), v ? .5 : .62, a * so, t);
      H.mod('corps', sx + (v ? 1.6 : 2.0), sy - (v ? 1.2 : 1.0), v ? .28 : .34, a * so);
      H.mod('tuque', sx + (v ? 1.6 : 2.0), sy + (v ? .7 : 1.1), v ? .3 : .36, a * app(t, T.so + .8));
      for (let i = 0; i < 3; i++) D.ligne([[sx - (v ? .2 : -.8), sy + (v ? 1.0 : 1.2) - i * .3], [sx + (v ? 1.1 : 1.4), sy + (v ? .4 : .6) - i * .3]], '#f0a81e', .1, a * so * .8, { tirets: [.2, .16] });
      pil(_('de novembre à mars, le soleil est trop bas', 'from November to March, the sun is too low'), v ? 0 : -1.6, v ? -1.2 : -1.8, a * so, { size: v ? .28 : .38, ...PJ });
      if (tr > .02) {
        if (v) {
          pil(_('manque de vitamine D', 'running short of vitamin D'), 0, -2.4, a * tr, { size: .3, bg: '#ffffff', fg: '#4b5570' });
          pil(_('13 % : novembre à mars', '13 %: November to March'), 0, -3.5, a * tr, { size: .3, ...PF });
          pil(_('5 % : avril à octobre', '5 %: April to October'), 0, -4.6, a * app(t, T.tr + .6), { size: .3, ...PV });
        } else {
          CAbarre(5.4, -2.6, 2.6 * tr, 1.8, '#9fc0f0', a * tr, '13 %', _('nov. à mars', 'Nov. to Mar.'), .34);
          CAbarre(9.4, -2.6, 1.0 * tr, 1.8, '#b9e3c9', a * tr, '5 %', _('avril à oct.', 'Apr. to Oct.'), .34);
          D.big(_('des Canadiens manquent de vitamine D', 'of Canadians run short of vitamin D'), 7.4, 1.6, .34, a * app(t, T.tr + .6), { c: '#4b5570', w: 600 });
        }
      }
    },
    6(t) {
      const v = D.v, a = app(t, SC[6].t0 + .1, .6), mi = app(t, T.mi - .4, 1.0), vg = app(t, T.vg - .3, 1.0), po = app(t, T.po - .3, 1.0);
      pil(_('1 300 mg de calcium par jour', '1 300 mg of calcium a day'), v ? 0 : -7.8, v ? 5.0 : 2.8, a * mi, { size: v ? .3 : .4, ...PV });
      pil(_('600 unités de vitamine D', '600 units of vitamin D'), v ? 0 : -7.8, v ? 4.0 : 1.6, a * mi, { size: v ? .3 : .4, ...PM });
      const G = D.graphe({ x: v ? .2 : 4.2, y: v ? .6 : .2, w: v ? 9.0 : 10.4, h: v ? 4.6 : 5.0, xmin: 0, xmax: 70, ymin: 0, ymax: 110, xs: [0, 20, 40, 70], ys: [], size: v ? .3 : .36, xt: _('ton âge', 'your age'), yt: v ? '' : _('la masse de tes os', 'the mass of your bones') });
      G.axes(a * vg);
      const f = x => x < 22 ? 100 * Math.pow(x / 22, .78) : 100 - (x - 22) * .62;
      G.trace(f, CAV, 70, a * vg, { aire: 1, w: .12 });
      const [mx, my] = G.P(16, f(16));
      H.disque(mx, my, .2, CAR, a * vg); D.pill(_('toi, ici', 'you, here'), mx, my + (v ? .8 : .9), { al: a * vg, size: v ? .28 : .36, ...KO });
      const [px2, py2] = G.P(22, 100);
      D.pill(_('maximum vers 20 à 25 ans', 'peak around 20 to 25'), px2 + (v ? 1.4 : 2.2), py2 - (v ? 1.1 : 1.3), { al: a * app(t, T.vg + .5), size: v ? .28 : .36, ...PV });
      H.mod('corps', v ? -3.8 : -8.6, v ? -3.6 : -1.6, v ? .26 : .34, a * po, .18 * Math.sin(t * 3.2));
      pil(_('marcher, courir, sauter', 'walking, running, jumping'), v ? .4 : -7.8, v ? -4.6 : -2.8, a * po, { size: v ? .3 : .4, ...PJ });
    },
    bilan(t) {
      const v = D.v, a = app(t, SC.bilan.t0 + .1, .6);
      const P = v ? [[0, 3.5], [0, -.3], [0, -4.0]] : [[-7.8, 0], [0, 0], [7.8, 0]];
      const CW = v ? 10.6 : 7.4, CH = v ? 3.2 : 7.4;
      P.forEach(([x, y], i) => H.carte(x, y, CW, CH, a * app(t, [SC.bilan.t0, T.bo, T.bv][i] - .6), '#f3f6fd', .4, 0));
      const [x0, y0] = P[0], k0 = app(t, SC.bilan.t0 + .2, 1.0);
      CApara(x0 - (v ? 3.6 : 2.2), y0 + (v ? .5 : 2.0), v ? .42 : .6, a * k0, .8, t);
      pil(_('capteur : les parathyroïdes', 'sensor: the parathyroid glands'), x0 + (v ? .6 : .4), y0 + (v ? .8 : 2.4), a * k0, { size: v ? .28 : .34, ...PM });
      pil(_('message : la PTH', 'message: PTH'), x0 + (v ? .2 : 0), y0 - (v ? .6 : .2), a * app(t, T.bp - .2), { size: v ? .28 : .34, ...PM });
      CAos(x0 - (v ? 3.2 : 2.2), y0 - (v ? 1.3 : 2.4), v ? .34 : .46, a * k0, .5, t);
      pil(_('effecteurs : os, rein, intestin', 'effectors: bone, kidney, intestine'), x0 + (v ? .8 : .6), y0 - (v ? 1.3 : 2.4), a * k0, { size: v ? .28 : .34, ...PJ });
      const [x1, y1] = P[1], k1 = a * app(t, T.bo - .4, 1.0);
      pil(_('le sang garde son calcium', 'the blood keeps its calcium'), x1, y1 + (v ? 1.0 : 2.4), k1, { size: v ? .3 : .38, ...PF });
      piste(x1, y1 + (v ? .1 : 1.2), v ? 7.2 : 5.4, v ? .9 : .8, 2.4, k1);
      pil(_('c’est l’os qui paie', 'the bone is the one that pays'), x1, y1 - (v ? 1.0 : .4), k1, { size: v ? .3 : .38, ...PJ });
      CAos(x1, y1 - (v ? 2.4 : 2.4), v ? .4 : .62, k1, .8, t);
      const [x2, y2] = P[2], k2 = a * app(t, T.bv - .4, 1.0);
      pil(_('du calcium chaque jour', 'calcium every day'), x2, y2 + (v ? .9 : 2.2), k2, { size: v ? .3 : .38, ...PV });
      pil(_('de la vitamine D l’hiver', 'vitamin D in winter'), x2, y2 - (v ? .1 : .4), k2, { size: v ? .3 : .38, ...PM });
      CAsoleil(x2 - (v ? 2.4 : 1.8), y2 - (v ? 1.2 : 2.2), v ? .42 : .55, k2, t);
      H.mod('tuque', x2 + (v ? 2.0 : 1.6), y2 - (v ? 1.2 : 2.2), v ? .32 : .42, k2);
    }
  };
}
