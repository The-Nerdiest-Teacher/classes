H.charge('cerveau_coupe poumons coureur corps globule');
const RER = '#d8472e', REB = '#2c7fd8', REV = '#157a45', REM = '#8a4fe0', REJ = '#b07d2a', REN = '#2b3550', RET = '#0a7d73';
const REPALE = ['#e0a098', '#f7cdc7', '#fdeeec'];
/* where the medulla sits inside the picture of the cut brain, in picture units */
const REBULBE = [.62, -1.95];
/* the cut brain; k = how much the medulla is lit */
function REtete(x, y, s, al, k = 0, t = 0) {
  const b = x + REBULBE[0] * s, c = y + REBULBE[1] * s;
  if (al < .02) return [b, c];
  if (k > .03) H.halo(b, c, .55 * s * (1 + .09 * Math.sin(t * 3.4)), RER, .55 * k * al);
  H.mod('cerveau_coupe', x, y, s, al);
  if (k > .03) H.halo(b, c, .40 * s, RER, .45 * k * al);
  return [b, c];
}
/* one molecule of carbon dioxide: O=C=O */
function REco2(x, y, al = 1, z = 1, rot = 0) {
  if (al < .02) return; const c = Math.cos(rot) * .6 * z, s = Math.sin(rot) * .6 * z;
  D.bond([x - c, y - s], [x + c, y + s], 2, al, .14 * z);
  D.ball('O', x - c, y - s, .26 * z, al, ''); D.ball('O', x + c, y + s, .26 * z, al, ''); D.ball('C', x, y, .29 * z, al, '');
}
/* the chest in section: ribs, lungs, diaphragm. k = 0 breathed out, 1 breathed in */
function REcage(x, y, s, k, al, o = {}) {
  const dd = y - (1.25 + .5 * k) * s + (.66 - .46 * k) * s;
  if (al < .02) return [x, dd];
  D.ligne([[x, y + 2.5 * s], [x, y + 1.5 * s]], '#c3cada', .28 * s, al);
  H.mod('poumons', x, y + .5 * s, (.9 + .08 * k) * s, al);
  for (let i = 0; i < 4; i++) {
    const yy = y + (1.5 - i * .66) * s + k * .14 * s, w = (1.5 + .13 * k) * s * (1 - i * .04);
    for (const d of [-1, 1]) D.ligne([[x + d * .2 * s, yy + .22 * s], [x + d * w, yy - .02 * s], [x + d * w * .9, yy - .46 * s]], '#cbd3e2', .19 * s, al);
  }
  const d0 = y - (1.25 + .5 * k) * s, bo = (.66 - .46 * k) * s, P = [];
  for (let i = 0; i <= 22; i++) { const u = i / 22; P.push([x - 1.7 * s + u * 3.4 * s, d0 + Math.sin(u * Math.PI) * bo]); }
  D.ligne(P, '#c05f4a', .22 * s, al);
  if (o.air) { const q = o.air * (k > .5 ? 1 : 1); D.arrow(x, y + 3.5 * s, x, y + 2.6 * s, al * q, REB, .13 * s); }
  if (o.fleches) for (const d of [-1, 1]) D.arrow(x + d * (1.6 * s + .2), y + .9 * s, x + d * (2.3 * s + .2), y + .9 * s, al * o.fleches, REB, .12);
  return [x, d0 + bo];
}
/* a small sensor: a disc with a ring */
function REcapteur(x, y, r, al, c = RET, txt = '') {
  if (al < .02) return;
  H.disque(x, y, r * 1.25, '#ffffff', al); H.disque(x, y, r, c, al);
  if (txt) D.big(txt, x, y, r * 1.1, al, { c: '#fff', w: 750, note: false });
}
/* a stretch of artery with the carotid body on its side */
function REartere(P, w, t, al, o = {}) {
  const F = vaisseau(P, w, t, al, { g: o.g || 6, v: .07 });
  if (o.corps) { const [bx, by] = o.corps; REcapteur(bx, by, .3, al * o.k0, RET); }
  return F;
}
/* a bronchus that narrows: k = 0 open, 1 in a crisis */
function REbronche(x, y, s, k, al) {
  if (al < .02) return;
  const w = (1.0 - .55 * k) * s;
  H.tube([[x, y + 1.6 * s], [x, y - .2 * s]], w, ['#9aa3b8', '#cdd5e4', '#eef1f7'], al, { mat: 1, bout: 'butt' });
  for (const d of [-1, 1]) H.tube([[x, y - .1 * s], [x + d * 1.1 * s, y - 1.4 * s]], w * .72, ['#9aa3b8', '#cdd5e4', '#eef1f7'], al, { mat: 1, bout: 'butt' });
  for (const [a, b, r] of [[0, 1.2, 1], [-.75, -1.0, .8], [.75, -1.0, .8]]) {
    const X = x + a * s, Y = y + b * s;
    D.ring(X, Y, (r * .55 - .22 * k) * s, al * (.4 + .6 * k), k > .4 ? RER : '#aab3c6', .13 * s);
  }
  if (k > .3) for (let i = 0; i < 5; i++) H.disque(x + Math.cos(i * 2.4) * .3 * s, y + .6 * s + Math.sin(i * 2.4) * .5 * s, .13 * s, '#e3d08a', al * (k - .3) * 1.4);
}
const PLANCHES = { commande: H.planche(() => {
  const a = 1, [bx, by] = REtete(-5.0, 1.6, 1.0, a, .5, 0);
  H.tube([[bx, by], [bx - .1, by - 1.4], [bx - .1, by - 3.2]], .62, ['#c9a48a', '#e8c3a6', '#f7e2d2'], a, { mat: 1, bout: 'butt' });
  REtete(-5.0, 1.6, 1.0, a, .5, 0);
  for (const [dx, dy] of [[-1.25, -.75], [-1.0, -1.3]]) REcapteur(bx + dx, by + dy, .28, a, RET);
  D.ligne([[bx - 1.25, by - .75], [bx - .32, by - .3]], RET, .06, a * .8);
  vaisseau([[1.2, -3.4], [-.2, -1.0], [-1.6, 1.4], [-2.6, 3.4]], .72, 0, a, { g: 5, v: 0 });
  REcapteur(-.95, .35, .42, a, RET);
  H.mod('poumons', 5.0, 1.4, 1.0, a);
  const P = []; for (let i = 0; i <= 22; i++) { const u = i / 22; P.push([2.2 + u * 5.6, -1.5 + Math.sin(u * Math.PI) * .62]); }
  D.ligne(P, '#c05f4a', .34, a);
  D.ligne([[bx + .2, by - .3], [-1.4, -3.2], [3.4, -2.2], [4.9, -1.5]], REJ, .07, a * .75, { tirets: [.24, .2] });
}) };

function creerFilm({ at, SC, _, LG }) {
  const T = {
    ca: at(0, 0, 'cage'), c5: at(0, 1, 'cinq'), li: at(0, 2, 'litres'),
    bu: at(1, 0, 'bulbe'), re: at(1, 1, 'relaches'), rp: at(1, 2, 'reprendre'),
    ga: at(2, 0, 'gaz'), ac: at(2, 1, 'acide'), c0: at(2, 2, 'cinquante'),
    sa: at(3, 0, 'sang'), so: at(3, 1, 'soixante'), al: at(3, 2, 'alarme'),
    pr: at(4, 0, 'profond'), av: at(4, 1, 'avant'), st: at(4, 2, 'stable'),
    ox: at(5, 0, 'oxygene'), ta: at(5, 1, 'tard'), sy: at(5, 2, 'syncope'),
    as: at(6, 0, 'asthme'), ap: at(6, 1, 'apnee'), rs: at(6, 2, 'repose'),
    b1: at('bilan', 0, 'co2'), b2: at('bilan', 1, 'mal'), b3: at('bilan', 2, 'jamais')
  };
  const pil = (s, x, y, al, o = {}) => D.pill(s, x, y, { al, size: .42, ...o });
  const PC = { bg: '#ffd9cf', fg: '#8c2614' }, PF = { bg: '#d6e4ff', fg: '#1b3f8f' }, PV = { bg: '#d5f2e1', fg: '#0a5a33' }, PM = { bg: '#e7ddff', fg: '#4b2a9e' }, PJ = { bg: '#ffe7bf', fg: '#7a4500' }, KO = { bg: '#ffd0ca', fg: '#96170f' }, PG = { bg: '#e7ebf4', fg: '#3a4664' }, PT = { bg: '#d2f0ee', fg: '#0a5a54' };
  const souffle = t => .5 - .5 * Math.cos(t * 1.4);

  return {
    /* air comes in because the cage grows */
    0(t) {
      const v = D.v, a = app(t, SC[0].t0 + .1, .6), k = souffle(t), ca = app(t, T.ca - .3, 1.0), c5 = app(t, T.c5 - .3, 1.0), li = app(t, T.li - .3, 1.0);
      REcage(v ? 0 : -5.6, v ? 3.0 : .2, v ? .95 : 1.35, k, a, { air: ca * k, fleches: ca });
      pil(_('la cage grandit, la pression tombe', 'the cage grows, the pressure falls'), v ? 0 : 5.6, v ? -1.2 : 2.6, a * ca, { size: v ? .3 : .42, ...PF });
      pil(_('l’air entre tout seul', 'air comes in by itself'), v ? 0 : 5.6, v ? -2.4 : 1.2, a * ca, { size: v ? .3 : .4, ...PV });
      pil(_('500 mL par respiration', '500 mL per breath'), v ? 0 : 5.6, v ? -3.6 : -.4, a * c5, { size: v ? .3 : .42, ...PJ, w: 750 });
      pil(_(v ? '12 à 18 fois par minute|environ 6 L/min' : '12 à 18 fois par minute : environ 6 L/min', v ? '12 to 18 times a minute|about 6 L/min' : '12 to 18 times a minute: about 6 L/min'), v ? 0 : 5.0, v ? -4.9 : -2.2, a * li, { size: v ? .28 : .4, ...PM });
    },
    /* the medulla sets the rhythm */
    1(t) {
      const v = D.v, a = app(t, SC[1].t0 + .1, .6), bu = app(t, T.bu - .3, 1.0), re = app(t, T.re - .3, 1.0), rp = app(t, T.rp - .3, 1.0);
      const [bx, by] = REtete(v ? -1.6 : -7.4, v ? 4.0 : .9, v ? .85 : 1.3, a, bu, t);
      const cy = v ? -.6 : -1.0, cx = v ? .6 : 5.2, bas = REcage(cx, cy, v ? .7 : 1.0, souffle(t) * re, a * re);
      const N = [[bx, by - .3], [(bx + cx) / 2, by - (v ? 1.8 : 1.4)], [cx - (v ? .2 : .4), bas[1] + (v ? .5 : .6)]];
      D.ligne(N, REJ, .09, a * re * .8, { tirets: [.26, .22] });
      H.points(H.fil(N), t, a * re, REJ, { n: 5, v: .45, r: .11 });
      D.nom(_('le bulbe rachidien', 'the medulla'), v ? 2.4 : -8.4, v ? 4.6 : 3.3, [bx, by], { al: a * bu, size: v ? .3 : .42, ...PC, w: 750 });
      pil(_('une salve de signaux, puis il se tait', 'a burst of signals, then it goes quiet'), v ? 0 : 1.0, v ? -3.3 : 2.8, a * re, { size: v ? .3 : .4, ...PJ });
      pil(_('tu peux retenir ton souffle…', 'you can hold your breath…'), v ? 0 : -4.6, v ? -4.35 : -3.4, a * rp, { size: v ? .3 : .4, ...PG });
      pil(_('…il reprend toujours la main', '…it always takes back control'), v ? 0 : 5.6, v ? -5.4 : -3.4, a * rp, { size: v ? .3 : .4, ...PC });
    },
    /* CO2 makes acid, the central sensors wake the centre */
    2(t) {
      const v = D.v, a = app(t, SC[2].t0 + .1, .6), ga = app(t, T.ga - .3, 1.0), ac = app(t, T.ac - .3, 1.0), c0 = app(t, T.c0 - .3, 1.2);
      const [bx, by] = REtete(v ? -1.6 : -6.6, v ? 3.0 : 1.2, v ? .9 : 1.2, a, ac, t);
      const P = v ? [[5.4, -.6], [0, -.2], [bx - .3, by - 1.0]] : [[11.0, -2.6], [2.0, -2.2], [bx + .2, by - 1.3]];
      vaisseau(P, v ? .85 : 1.0, t, a * ga, { g: v ? 4 : 7, v: .05 });
      const F = H.fil(P);
      for (let i = 0; i < 4; i++) { const u = ((t * .13 + i / 4) % 1), q = H.sur(F, u); REco2(q[0], q[1] - (v ? .85 : 1.05), a * ga * Math.min(1, u * 6, (1 - u) * 6), v ? .5 : .62, .4); }
      for (const [dx, dy] of [[-.95, -.45], [-.7, -1.0]]) REcapteur(bx + dx * (v ? .8 : 1), by + dy * (v ? .8 : 1), (v ? .22 : .26), a * ac, RET);
      H.ion('H⁺', bx - (v ? 1.9 : 2.2), by + (v ? .2 : .3), a * ac, v ? .85 : 1.05);
      H.ion('H⁺', bx - (v ? 1.5 : 1.7), by - (v ? 1.7 : 2.0), a * ac, v ? .8 : .95);
      pil(_('capteurs centraux : ils mesurent l’acide', 'central sensors: they measure the acid'), v ? 0 : -6.0, v ? -1.8 : -3.4, a * ac, { size: v ? .28 : .4, ...PT });
      /* the CO2 of the blood, rising towards the urge */
      const q = cl(.38 + .42 * c0), gx = v ? 0 : 5.4, gy = v ? -3.2 : 1.4;
      H.niveau(gx, gy, v ? 9.4 : 10.0, v ? .62 : .72, q, a * ga, { zone: [0, .55], haut: RER });
      D.big(_('CO₂ du sang', 'blood CO₂'), gx - (v ? 4.7 : 5.0), gy + (v ? .7 : .8), v ? .3 : .34, a * ga, { al: 'left', c: '#6b7490', w: 600, note: false });
      D.big('40', gx - (v ? 1.0 : 1.1), gy - (v ? .75 : .85), v ? .3 : .34, a * ga, { c: REB, w: 700, note: false });
      D.big('50', gx + (v ? 2.9 : 3.1), gy - (v ? .75 : .85), v ? .3 : .34, a * c0, { c: RER, w: 700, note: false });
      pil(_('vers 50, l’envie devient impossible à tenir', 'near 50, the urge gets impossible to resist'), gx, v ? -5.0 : 3.2, a * c0, { size: v ? .3 : .4, ...KO });
    },
    /* the oxygen sensors of the arteries */
    3(t) {
      const v = D.v, a = app(t, SC[3].t0 + .1, .6), sa = app(t, T.sa - .3, 1.0), so = app(t, T.so - .3, 1.2), al2 = app(t, T.al - .3, 1.0);
      const P = v ? [[2.6, -1.2], [.6, 1.4], [-.8, 4.6]] : [[-4.0, -3.4], [-6.4, -.2], [-7.8, 3.2]];
      vaisseau(P, v ? .9 : 1.05, t, a * sa, { g: v ? 4 : 6, v: .08 });
      const cx = v ? .72 : -6.3, cy = v ? 1.2 : -.4;
      REcapteur(cx + (v ? .55 : .7), cy, v ? .3 : .34, a * sa, RET);
      D.nom(_('corps carotidien', 'carotid body'), v ? 3.0 : -2.6, v ? 1.2 : -.4, [cx + (v ? .55 : .7), cy], { al: a * sa, size: v ? .3 : .4, ...PT });
      const gx = v ? 0 : 5.2, gy = v ? -2.4 : 1.6, q = cl(1 - .55 * so);
      H.niveau(gx, gy, v ? 9.4 : 10.4, v ? .62 : .72, q, a * sa, { zone: [.55, 1], bas: RER });
      D.big(_('oxygène du sang', 'blood oxygen'), gx - (v ? 4.7 : 5.2), gy + (v ? .7 : .8), v ? .3 : .34, a * sa, { al: 'left', c: '#6b7490', w: 600, note: false });
      D.big('100', gx + (v ? 4.3 : 4.8), gy - (v ? .75 : .85), v ? .3 : .34, a * sa, { c: REV, w: 700, note: false });
      D.big('60', gx - (v ? .5 : .6), gy - (v ? .75 : .85), v ? .3 : .34, a * so, { c: RER, w: 700, note: false });
      pil(_('ils ne crient que sous 60 mm Hg', 'they only shout below 60 mm Hg'), gx, v ? -4.0 : -1.0, a * so, { size: v ? .3 : .42, ...KO, w: 750 });
      pil(_(v ? 'l’alarme de tous les jours|reste le CO₂' : 'l’alarme de tous les jours reste le CO₂', v ? 'the everyday alarm|is still CO₂' : 'the everyday alarm is still CO₂'), v ? 0 : 3.6, v ? -4.9 : -3.4, a * al2, { size: v ? .3 : .4, ...PF });
    },
    /* effort: ventilation rises ahead of the CO2 */
    4(t) {
      const v = D.v, a = app(t, SC[4].t0 + .1, .6), pr = app(t, T.pr - .3, 1.2), av = app(t, T.av - .3, 1.0), st = app(t, T.st - .3, 1.0);
      D.pic('coureur', v ? -3.0 : -8.4, v ? 3.2 : -.4, v ? 2.7 : 3.9, a, .03 * Math.sin(t * 6));
      const bx = v ? 1.8 : 1.6, by = v ? .6 : -2.6, hmax = v ? 3.4 : 5.4;
      [[6, _('repos', 'rest'), REB, 0], [6 + 100 * pr, _('effort', 'effort'), RER, 1]].forEach(([q, nom, c, i]) => {
        const X = bx + i * (v ? 2.4 : 3.0), h = cl(q / 110) * hmax;
        H.carte(X, by + h / 2, v ? 1.5 : 1.9, Math.max(.1, h), a, c, .22, 0);
        D.big(Math.round(q) + ' L/min', X, by + h + (v ? .45 : .5), v ? .28 : .34, a * (i ? pr : 1), { c: '#4a5468', w: 700, note: false });
        D.big(nom, X, by - (v ? .45 : .5), v ? .3 : .36, a, { c: '#6b7490', w: 600, note: false });
      });
      pil(_('plus profond et plus vite', 'deeper and faster'), v ? 0 : -8.4, v ? -2.6 : 2.6, a * pr, { size: v ? .3 : .42, ...PC, w: 750 });
      pil(_('les muscles préviennent le centre d’avance', 'the muscles warn the centre ahead of time'), v ? 0 : -6.0, v ? -3.9 : 1.2, a * av, { size: v ? .28 : .4, ...PJ });
      pil(_('le CO₂ du sang reste presque stable', 'the blood CO₂ stays almost steady'), v ? 0 : 6.6, v ? -5.1 : 3.2, a * st, { size: v ? .3 : .4, ...PV });
    },
    /* the hyperventilation trap */
    5(t) {
      const v = D.v, a = app(t, SC[5].t0 + .1, .6), ox = app(t, T.ox - .3, 1.0), ta = app(t, T.ta - .3, 1.3), sy = app(t, T.sy - .3, 1.0);
      const wy = v ? 5.9 : 3.4;
      for (let i = 0; i < 3; i++) { const Q = []; for (let j = 0; j <= 28; j++) { const u = j / 28; Q.push([-12 + u * 24, wy - i * .3 + Math.sin(u * 9 + t * 1.2 + i) * .12]); } D.ligne(Q, '#8fc6ef', .09, a * (.8 - i * .22)); }
      H.mod('corps', v ? -3.4 : -8.6, v ? 4.4 : 1.4, v ? .28 : .42, a, -1.4);
      for (let i = 0; i < 4; i++) { const u = ((t * .35 + i / 4) % 1); H.disque((v ? -2.2 : -6.6) + i * .12, (v ? 3.2 : -.6) + u * (v ? 2.2 : 3.6), (.13 - .05 * u) * (v ? .8 : 1), '#bfe0f7', a * ox * Math.min(1, u * 5, (1 - u) * 4)); }
      const G = D.graphe({ x: v ? .2 : 4.4, y: v ? 1.0 : -.3, w: v ? 9.6 : 11.6, h: v ? 3.6 : 5.0, xmin: 0, xmax: 120, ymin: 0, ymax: 110, xs: [30, 60, 90, 120], ys: [25, 50, 75, 100], size: v ? .3 : .34, xt: _('secondes sous l’eau', 'seconds under water'), yt: v ? '' : 'mm Hg' });
      G.axes(a);
      D.ligne([G.P(0, 50), G.P(120, 50)], REB, .05, a * .75, { tirets: [.22, .18] });
      D.ligne([G.P(0, 28), G.P(120, 28)], RER, .05, a * .75, { tirets: [.22, .18] });
      G.trace(x => 100 - .62 * x, RER, 120 * ta, a, { w: .13 });
      G.trace(x => 22 + .21 * x, REB, 120 * ta, a, { w: .13 });
      D.big(_('oxygène', 'oxygen'), ...G.P(26, 93), v ? .28 : .32, a * ta, { c: RER, w: 700, note: false });
      D.big('CO₂', ...G.P(22, 14), v ? .28 : .32, a * ta, { c: REB, w: 700, note: false });
      if (sy > .1) { const [X, Y] = G.P(116, 28); D.croix(X, Y, v ? .3 : .34, a * sy, RER); }
      pil(_('dix grandes respirations|vident le CO₂', 'ten big breaths|empty the CO₂'), v ? 0 : -6.6, v ? -2.6 : -2.2, a * ox, { size: v ? .28 : .38, ...PF });
      pil(_(v ? 'l’alarme part trop tard' : 'l’alarme part|beaucoup trop tard', v ? 'the alarm comes too late' : 'the alarm goes off|far too late'), v ? 0 : -6.6, v ? -3.7 : -3.6, a * ta, { size: v ? .28 : .38, ...PJ });
      pil(_(v ? 'syncope hypoxique :|on s’éteint sans prévenir' : 'syncope hypoxique : on s’éteint sans prévenir', v ? 'hypoxic blackout:|you switch off with no warning' : 'hypoxic blackout: you switch off with no warning'), v ? 0 : 3.0, v ? -4.9 : 3.6, a * sy, { size: v ? .28 : .4, ...KO, w: 750 });
    },
    /* asthma and sleep apnoea */
    6(t) {
      const v = D.v, a = app(t, SC[6].t0 + .1, .6), as = app(t, T.as - .3, 1.3), ap = app(t, T.ap - .3, 1.0), rs = app(t, T.rs - .3, 1.0);
      const P = v ? [[0, 3.2], [0, -2.0]] : [[-6.4, .2], [4.4, .2]], CW = v ? 10.6 : 10.4, CH = v ? 5.0 : 7.0;
      P.forEach(([x, y], i) => H.carte(x, y, CW, CH, a * [as, ap][i], '#f4f6fc', .4, 0));
      const [x0, y0] = P[0];
      REbronche(x0 - (v ? 3.2 : 2.9), y0 + (v ? .4 : 1.2), v ? .9 : 1.25, as, a * as);
      pil(_('crise d’asthme :|les bronches se resserrent', 'asthma attack:|the airways tighten'), x0 + (v ? 2.0 : 2.0), y0 + (v ? .6 : 1.6), a * as, { size: v ? .28 : .38, ...KO });
      pil(_('l’air entre, mais ressort mal', 'air gets in, but struggles out'), x0 + (v ? 2.0 : 2.0), y0 - (v ? 1.2 : .6), a * as, { size: v ? .26 : .36, ...PJ });
      const [x1, y1] = P[1], G = D.graphe({ x: x1, y: y1 + (v ? .9 : 1.9), w: v ? 9.0 : 8.6, h: v ? 2.0 : 2.4, xmin: 0, xmax: 60, ymin: -1.2, ymax: 1.2, xs: [], ys: [], size: v ? .28 : .32 });
      G.trace(x => (x > 18 && x < 38 ? 0 : Math.sin(x * 1.1)) * .9, REB, 60, a * ap, { w: .11 });
      D.ligne([G.P(18, -1.2), G.P(18, 1.2)], RER, .05, a * ap * .7, { tirets: [.2, .16] });
      D.ligne([G.P(38, -1.2), G.P(38, 1.2)], RER, .05, a * ap * .7, { tirets: [.2, .16] });
      D.big(_('10 à 30 s sans respirer', '10 to 30 s with no breath'), ...G.P(28, -1.9), v ? .28 : .32, a * ap, { c: RER, w: 700, note: false });
      pil(_('apnée du sommeil : la gorge se ferme', 'sleep apnoea: the throat closes'), x1, y1 - (v ? 1.2 : 1.2), a * ap, { size: v ? .28 : .4, ...PM });
      pil(_('environ 3 % des adultes canadiens', 'about 3 % of Canadian adults'), x1, y1 - (v ? 2.1 : 2.6), a * rs, { size: v ? .28 : .38, ...PG });
    },
    bilan(t) {
      const v = D.v, a = app(t, SC.bilan.t0 + .1, .6), K = [app(t, SC.bilan.t0 + .2, 1.0), app(t, T.b2 - .4, 1.0), app(t, T.b3 - .4, 1.0)];
      const P = v ? [[0, 3.5], [0, -.3], [0, -4.0]] : [[-7.8, 0], [0, 0], [7.8, 0]];
      const CW = v ? 10.6 : 7.4, CH = v ? 3.2 : 7.4;
      P.forEach(([x, y], i) => H.carte(x, y, CW, CH, a * K[i], '#f3f6fd', .4, 0));
      const [x0, y0] = P[0];
      REtete(x0 - (v ? 2.9 : .4), y0 + (v ? .1 : 1.6), v ? .55 : .95, a * K[0], .9, t);
      pil(_('le bulbe donne le rythme', 'the medulla sets the rhythm'), x0 + (v ? 1.9 : 0), y0 + (v ? .6 : -1.4), a * K[0], { size: v ? .26 : .38, ...PC });
      pil(_('le CO₂ est son thermostat', 'CO₂ is its thermostat'), x0 + (v ? 1.9 : 0), y0 - (v ? .7 : 2.6), a * K[0], { size: v ? .26 : .36, ...PF });
      const [x1, y1] = P[1];
      REcapteur(x1 - (v ? 2.9 : .9), y1 + (v ? .1 : 2.2), v ? .3 : .42, a * K[1], RET);
      REcapteur(x1 - (v ? 2.0 : .4), y1 + (v ? .1 : 2.9), v ? .22 : .3, a * K[1], RET);
      pil(_('capteurs à oxygène : seulement sous 60', 'oxygen sensors: only below 60'), x1 + (v ? 1.6 : 0), y1 + (v ? .5 : .2), a * K[1], { size: v ? .26 : .36, ...PT });
      pil(_('ils servent en altitude et quand ça va mal', 'they serve at altitude and when things go wrong'), x1 + (v ? 1.6 : 0), y1 - (v ? .8 : 1.4), a * K[1], { size: v ? .24 : .34, ...PG });
      const [x2, y2] = P[2];
      for (let i = 0; i < 3; i++) { const Q = []; for (let j = 0; j <= 20; j++) { const u = j / 20; Q.push([x2 - (v ? 4.6 : 3.2) + u * (v ? 4.0 : 6.4), y2 + (v ? 1.2 : 3.2) - i * .3 + Math.sin(u * 8 + t) * .1]); } D.ligne(Q, '#8fc6ef', .08, a * K[2] * (.8 - i * .22)); }
      pil(_('ne jamais hyperventiler avant de plonger', 'never hyperventilate before a dive'), x2 + (v ? 0 : 0), y2 + (v ? .3 : .6), a * K[2], { size: v ? .28 : .38, ...KO, w: 750 });
      pil(_('l’alarme peut arriver après la syncope', 'the alarm can come after the blackout'), x2, y2 - (v ? .9 : 1.4), a * K[2], { size: v ? .26 : .36, ...PC });
    }
  };
}
