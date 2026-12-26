H.charge('corps coeur poumons foie_org rein_coupe cerveau_coupe');
const EFR = '#d8472e', EFB = '#2c7fd8', EFV = '#157a45', EFM = '#8a4fe0', EFJ = '#b07d2a', EFT = '#0a7d73', EFN = '#2b3550';
/* the body (about 13 units tall when s = 1), with a glow on the legs, the chest or the skin */
function EFcorps(x, y, s, al, K = {}, t = 0) {
  if (al < .02) return;
  if (K.peau > .03) for (const d of [-1, 1]) H.halo(x + d * 1.1 * s, y + .4 * s, 1.7 * s, EFB, .45 * K.peau * al);
  if (K.jambes > .03) H.halo(x, y - 3.4 * s, (2.0 + .15 * Math.sin(t * 3)) * s, EFR, .5 * K.jambes * al);
  if (K.torse > .03) H.halo(x, y + 2.8 * s, (1.7 + .15 * Math.sin(t * 3.4)) * s, EFR, .5 * K.torse * al);
  H.mod('corps', x, y, s, al);
}
/* the heart, beating. k = how hard */
function EFcoeur(x, y, s, al, k = 0, t = 0) {
  if (al < .02) return;
  const b = 1 + .06 * k * Math.sin(t * (3 + 6 * k));
  if (k > .05) H.halo(x, y + .3 * s, 1.5 * s * b, EFR, .3 * k * al);
  H.mod('coeur', x, y, s * b, al);
}
/* a vessel whose width says how much blood passes. k from 0 (shut) to 1 (wide) */
function EFtube(P, al, k, c = EFR, w = .34) {
  if (al < .02) return;
  D.ligne(P, '#ffffff', w * (.25 + .75 * k) + .1, al * .7);
  D.ligne(P, c, w * (.25 + .75 * k), al);
}
/* a muscle seen from outside, with its capillaries. k = how hard it works */
function EFmuscle(x, y, w, h, al, k = 0, t = 0) {
  if (al < .02) return [x, y];
  if (k > .05) H.halo(x, y, (w * .6) * (1 + .04 * Math.sin(t * 4)), EFR, .28 * k * al);
  const O = []; for (let i = 0; i <= 28; i++) { const a = i / 28 * 6.2832; O.push([x + Math.cos(a) * w / 2, y + Math.sin(a) * h / 2 * (1 - .35 * Math.abs(Math.cos(a)))]); }
  D.ligne(O, '#c1543f', .09, al, { ferme: 1, plein: '#e9897a' });
  for (const d of [-1, 1]) D.ligne([[x + d * w / 2, y], [x + d * (w / 2 + .5), y]], '#e8dfd0', .14, al);
  for (let i = 0; i < 5; i++) {
    const px = x - w * .34 + w * .17 * i;
    D.ligne([[px - .1, y - h * .3], [px + .1, y], [px - .05, y + h * .3]], '#b23a2a', .05 + .05 * k, al * (.5 + .5 * k));
  }
  return [x, y];
}
/* a patch of skin, with sweat drops when k is high */
function EFpeau(x, y, w, h, al, k = 0, t = 0) {
  if (al < .02) return;
  H.carte(x, y, w, h, al, '#f8ddd0', .3, 0);
  D.ligne([[x - w / 2 + .1, y + h * .18], [x + w / 2 - .1, y + h * .18]], '#edc0ab', .12, al);
  if (k > .05) for (let i = 0; i < 4; i++) {
    const u = ((t * .6 + i / 4) % 1), px = x - w * .3 + w * .2 * i;
    D.ball('#79b7e0', px, y + h * .5 + u * .9, .11, al * k * Math.min(1, (1 - u) * 3), '');
  }
}
/* a bar that empties. frac from 0 to 1 */
function EFbarre(x, y, w, h, al, frac, c = EFJ, txt = '') {
  if (al < .02) return;
  H.carte(x, y, w, h, al, '#e7ebf4', .12, 0);
  const f = cl(frac, 0, 1);
  if (f > .004) H.carte(x - w / 2 + w * f / 2 + .04, y, Math.max(.08, w * f - .08), h - .12, al, c, .1, 0);
  if (txt) {
    const dedans = w * f > txt.length * h * .42 + .3;
    D.big(txt, dedans ? x - w / 2 + w * f / 2 : x - w / 2 + w * f + h * txt.length * .3 + .3, y, h * .62, al, { c: dedans ? '#ffffff' : '#5c6782', w: 700, note: false });
  }
}
const PLANCHES = { circuit: H.planche(() => {
  const a = 1;
  H.mod('poumons', -7.6, 2.0, .78, a);
  EFcoeur(-7.4, -1.4, .85, a, .6, 0);
  EFmuscle(6.6, 1.2, 4.0, 2.0, a, .9, 0);
  EFpeau(6.4, -2.2, 4.4, 1.5, a, .8, .4);
  H.mod('foie_org', -1.2, -2.6, .8, a);
  EFtube([[-7.3, -.2], [-3.0, .9], [1.0, 1.6], [4.4, 1.3]], a, 1, EFR, .34);
  EFtube([[4.4, .9], [.4, .2], [-5.0, -.4], [-7.5, -1.0]], a, .8, '#8fa3c8', .3);
  EFtube([[-7.5, -.5], [-7.55, 1.9]], a, 1, EFB, .3);
  EFtube([[-7.0, -1.9], [-4.0, -2.4], [-2.6, -2.5]], a, .6, EFR, .26);
}) };

function creerFilm({ at, SC, _, LG }) {
  const T = {
    ox: at(0, 0, 'oxygene'), ci: at(0, 1, 'cinquieme'), pe: at(0, 2, 'peau'),
    va: at(1, 0, 'vague'), de: at(1, 1, 'decennie'), li: at(1, 2, 'litres'),
    co: at(2, 0, 'co2'), qu: at(2, 1, 'quart'), ar: at(2, 2, 'arrive'),
    ce: at(3, 0, 'cent'), so: at(3, 1, 'souffle'), no: at(3, 2, 'normale'),
    gl: at(4, 0, 'glycogene'), sa: at(4, 1, 'sang'), mu: at(4, 2, 'mur'),
    ch: at(5, 0, 'chaleur'), ca: at(5, 1, 'ca'), gr: at(5, 2, 'grimpe'),
    cu: at(6, 0, 'chute'), re: at(6, 1, 'refroidir'), ba: at(6, 2, 'bas'),
    b1: at('bilan', 0, 'peau'), b2: at('bilan', 1, 'foulee'), b3: at('bilan', 2, 'jour')
  };
  const pil = (s, x, y, al, o = {}) => D.pill(s, x, y, { al, size: .42, ...o });
  const PC = { bg: '#ffd9cf', fg: '#8c2614' }, PF = { bg: '#d6e4ff', fg: '#1b3f8f' }, PV = { bg: '#d5f2e1', fg: '#0a5a33' }, PM = { bg: '#e7ddff', fg: '#4b2a9e' }, PJ = { bg: '#ffe7bf', fg: '#7a4500' }, PG = { bg: '#e7ebf4', fg: '#3a4664' }, PT = { bg: '#d2f0ee', fg: '#0a5a54' };

  return {
    /* the muscle places the order */
    0(t) {
      const v = D.v, a = app(t, SC[0].t0 + .1, .6), ox = app(t, T.ox - .3, 1.0), ci = app(t, T.ci - .3, 1.2), pe = app(t, T.pe - .3, 1.0);
      EFcorps(v ? -4.4 : -9.4, v ? 2.4 : .6, v ? .28 : .42, a, { jambes: ox, peau: pe * .6 }, t);
      const bx = v ? 1.4 : 3.8, by = v ? 3.6 : 2.0, bw = v ? 3.8 : 7.0, bh = v ? .6 : .8;
      D.big(_('la part du sang qui va aux muscles', 'the share of blood going to muscle'), bx, by + (v ? 1.2 : 1.5), v ? .26 : .36, a * ci, { c: '#6b7490', w: 600, note: false });
      EFbarre(bx, by, bw, bh, a * ci, .21, EFR, '21 %');
      EFbarre(bx, by - (v ? 1.2 : 1.6), bw, bh, a * ci, .88, EFR, '88 %');
      D.big(_('au repos', 'at rest'), bx - bw / 2 - (v ? 1.0 : 1.5), by, v ? .26 : .36, a * ci, { c: '#6b7490', w: 600, note: false });
      D.big(_('à l’effort', 'all out'), bx - bw / 2 - (v ? 1.0 : 1.5), by - (v ? 1.2 : 1.6), v ? .26 : .36, a * ci, { c: '#6b7490', w: 600, note: false });
      pil(_('dix fois plus d’oxygène qu’au repos', 'ten times more oxygen than at rest'), v ? 0 : 1.0, v ? -1.8 : -2.2, a * ox, { size: v ? .3 : .42, ...PC, w: 750 });
      pil(_(v ? 'cœur, souffle, foie, peau :|tout suit' : 'cœur, souffle, foie, peau : tout suit', v ? 'heart, breath, liver, skin:|all follow' : 'heart, breath, liver, skin: all follow'), v ? 0 : 1.0, v ? -3.2 : -3.4, a * pe, { size: v ? .28 : .4, ...PG });
    },
    /* the heart lets go of the brake */
    1(t) {
      const v = D.v, a = app(t, SC[1].t0 + .1, .6), va = app(t, T.va - .3, 1.0), de = app(t, T.de - .3, 1.0), li = app(t, T.li - .3, 1.0);
      const hx = v ? 0 : -5.0, hy = v ? 2.6 : .2;
      EFcoeur(hx, hy, v ? .9 : 1.25, a, va, t);
      const [[cx, cy]] = (() => { const x = v ? -2.6 : -9.6, y = v ? 5.0 : 2.6, s = v ? .5 : .75; H.mod('cerveau_coupe', x, y, s, a); return [[x, y]]; })();
      D.ligne([[cx + (v ? .3 : .5), cy - (v ? .6 : .9)], [hx - (v ? .9 : 1.4), hy + (v ? .9 : 1.4)]], '#9aa6c2', .1, a * (1 - .75 * va), { tirets: 1 });
      D.nom(_('le nerf vague se tait', 'the vagus goes quiet'), v ? 1.6 : -9.0, v ? 5.4 : -2.4, [cx + (v ? .6 : 1.0), cy - (v ? 1.2 : 1.8)], { al: a * va, size: v ? .26 : .38, ...PG });
      pil(_(v ? '196 battements|à 17 ans' : '196 battements par minute à 17 ans', v ? '196 beats|at 17' : '196 beats a minute at 17'), v ? 0 : 4.0, v ? 1.0 : 2.6, a * de, { size: v ? .28 : .42, ...PC, w: 750 });
      pil(_(v ? '208 − 0,7 × âge' : 'la formule : 208 − 0,7 × âge', v ? '208 − 0.7 × age' : 'the formula: 208 − 0.7 × age'), v ? 0 : 4.0, v ? -.4 : 1.4, a * de, { size: v ? .28 : .4, ...PG });
      pil(_(v ? 'chaque battement :|70 → 120 mL' : 'chaque battement : 70 → 120 mL', v ? 'each beat:|70 → 120 mL' : 'each beat: 70 → 120 mL'), v ? 0 : 4.0, v ? -1.8 : -.6, a * li, { size: v ? .28 : .42, ...PF, w: 750 });
      pil(_(v ? 'le débit : 5 → 25 L/min' : 'le débit cardiaque : 5 → 25 L/min', v ? 'output: 5 → 25 L/min' : 'cardiac output: 5 → 25 L/min'), v ? 0 : 4.0, v ? -3.2 : -2.0, a * li, { size: v ? .3 : .44, ...PM, w: 750 });
      pil(_('le frein part avant l’accélérateur', 'the brake comes off before the accelerator'), v ? 0 : -4.6, v ? -4.6 : -3.4, a * va, { size: v ? .28 : .4, ...PV });
    },
    /* the blood changes route */
    2(t) {
      const v = D.v, a = app(t, SC[2].t0 + .1, .6), co = app(t, T.co - .3, 1.2), qu = app(t, T.qu - .3, 1.2), ar = app(t, T.ar - .3, 1.0);
      const hx = v ? -3.0 : -8.4, hy = v ? .6 : -.4;
      EFcoeur(hx, hy, v ? .62 : .9, a, .7, t);
      const M = EFmuscle(v ? 2.4 : 5.6, v ? 3.4 : 2.2, v ? 3.2 : 5.0, v ? 1.6 : 2.2, a, co, t);
      EFtube(v ? [[hx + .7, hy + .6], [-.6, 2.2], [M[0] - 1.6, M[1]]] : [[hx + 1.1, hy + .9], [-2.0, 1.6], [M[0] - 2.5, M[1]]], a, .25 + .75 * co, EFR, v ? .26 : .34);
      H.mod('rein_coupe', v ? 2.2 : 5.0, v ? -2.4 : -2.4, v ? .42 : .62, a);
      EFtube(v ? [[hx + .6, hy - .5], [-.4, -2.0], [1.4, -2.4]] : [[hx + 1.0, hy - .8], [-1.0, -2.4], [4.4, -2.5]], a, 1 - .85 * qu, '#8fa3c8', v ? .26 : .34);
      const bx = v ? -2.2 : -8.4, by = v ? 4.8 : 2.8;
      H.mod('cerveau_coupe', bx, by, v ? .44 : .62, a);
      EFtube(v ? [[hx + .1, hy + .9], [bx - .2, by - 1.0]] : [[hx - .2, hy + 1.2], [bx - .3, by - 1.2]], a, .55, EFB, v ? .2 : .26);
      if (!v) D.nom(_('le muscle qui travaille', 'the working muscle'), 9.0, 3.6, [M[0], M[1] + 1.2], { al: a * co, size: .38, ...PC });
      D.nom(_(v ? 'le cerveau : 750 mL/min' : 'le cerveau garde tout', v ? 'the brain: 750 mL/min' : 'the brain keeps it all'), v ? 1.6 : -4.4, v ? 5.5 : 3.6, [bx, by], { al: a * ar, size: v ? .26 : .38, ...PM });
      pil(_('le muscle : 21 % → 88 % du débit', 'the muscle: 21 % → 88 % of the output'), v ? 0 : -5.0, v ? -4.3 : -3.0, a * co, { size: v ? .28 : .42, ...PC, w: 750 });
      pil(_('reins et intestin : 25 % → 1 %', 'kidneys and gut: 25 % → 1 %'), v ? 0 : 4.6, v ? -5.2 : -3.0, a * qu, { size: v ? .28 : .42, ...PF, w: 750 });
      if (!v) pil(_('750 mL par minute, quoi qu’il arrive', '750 mL a minute, whatever happens'), -2.0, -.8, a * ar, { size: .4, ...PM, w: 750 });
    },
    /* the breath leaves before the gas */
    3(t) {
      const v = D.v, a = app(t, SC[3].t0 + .1, .6), ce = app(t, T.ce - .3, 1.2), so = app(t, T.so - .3, 1.0), no = app(t, T.no - .3, 1.0);
      const px = v ? -2.8 : -9.0, py = v ? 4.2 : 1.4;
      H.mod('poumons', px, py, (v ? .52 : .78) * (1 + .04 * Math.sin(t * 2.2)), a);
      const bx = v ? 2.6 : -9.0, by = v ? 4.6 : -2.4;
      H.mod('cerveau_coupe', bx, by, v ? .42 : .6, a);
      D.ligne([[bx - (v ? .2 : .3), by + (v ? .7 : 1.0)], [px + (v ? .3 : .5), py - (v ? .5 : .8)]], EFT, .09, a * so, { fleche: 1 });
      D.ligne([[bx + (v ? .3 : .5), by - (v ? .7 : 1.0)], [bx + (v ? 1.2 : 2.0), by - (v ? 1.5 : 1.4)]], EFT, .09, a * so, { fleche: 1 });
      D.nom(_('vers les jambes', 'to the legs'), v ? 3.6 : -5.0, v ? 2.4 : -3.6, [bx + (v ? 1.2 : 2.0), by - (v ? 1.5 : 1.4)], { al: a * so, size: v ? .24 : .34, ...PG });
      const G = D.graphe({ x: v ? 0 : 3.6, y: v ? -2.0 : .6, w: v ? 9.0 : 11.0, h: v ? 4.0 : 5.0, xmin: 0, xmax: 60, ymin: 0, ymax: 110, xs: [0, 30, 60], ys: [50, 100], size: v ? .28 : .34, xt: _('secondes après le départ', 'seconds after the start'), yt: v ? '' : _('part du maximum, en %', 'share of maximum, in %') });
      G.axes(a);
      const vent = x => 8 + 92 * (1 - Math.exp(-x / 9));
      G.trace(vent, EFT, 60 * Math.min(1, ce), a, { w: .13 });
      G.trace(x => 50 + 2 * Math.sin(x / 7), EFM, 60 * Math.min(1, no), a, { w: .12, tirets: 1 });
      D.big(_('la ventilation', 'ventilation'), ...G.P(34, 70), v ? .26 : .32, a * ce, { c: '#0a5a54', w: 700, note: false });
      D.big(_('le CO₂ du sang', 'blood CO₂'), ...G.P(34, 36), v ? .26 : .32, a * no, { c: '#4b2a9e', w: 700, note: false });
      pil(_(v ? '6 → plus de 100 L/min' : 'la ventilation : 6 → plus de 100 L/min', v ? '6 → over 100 L/min' : 'ventilation: 6 → over 100 L/min'), v ? 0 : -6.6, v ? 1.7 : 3.2, a * ce, { size: v ? .28 : .42, ...PT, w: 750 });
      pil(_(v ? 'elle part avant tout|changement chimique' : 'elle part avant tout changement chimique', v ? 'it leaves before any|chemical change' : 'it leaves before any chemical change'), v ? 0 : -6.6, v ? .6 : 2.1, a * so, { size: v ? .26 : .38, ...PG, w: 750 });
    },
    /* the fuels, in order */
    4(t) {
      const v = D.v, a = app(t, SC[4].t0 + .1, .6), gl = app(t, T.gl - .3, 1.0), sa = app(t, T.sa - .3, 1.2), mu = app(t, T.mu - .3, 1.0);
      const M = EFmuscle(v ? -2.4 : -7.8, v ? 4.2 : 2.2, v ? 3.4 : 4.6, v ? 1.6 : 2.0, a, gl * .6, t);
      H.mod('foie_org', v ? -2.4 : -7.8, v ? .6 : -2.0, v ? .5 : .72, a);
      const bx = v ? 1.4 : 2.0, by = v ? 4.2 : 2.6, bw = v ? 4.2 : 8.0, bh = v ? .62 : .8;
      EFbarre(bx, by, bw, bh, a * gl, 1 - .55 * mu, EFJ, '400 g');
      EFbarre(bx, by - (v ? 1.1 : 1.5), bw, bh, a * sa, 1 - .3 * mu, '#c98f2a', '100 g');
      EFbarre(bx, by - (v ? 2.2 : 3.0), bw, bh, a * sa, .05, '#a8742a', '5 g');
      D.big(_('muscles', 'muscles'), bx - bw / 2 - (v ? 1.2 : 1.9), by, v ? .26 : .36, a * gl, { c: '#6b7490', w: 600, note: false });
      D.big(_('foie', 'liver'), bx - bw / 2 - (v ? 1.2 : 1.9), by - (v ? 1.1 : 1.5), v ? .26 : .36, a * sa, { c: '#6b7490', w: 600, note: false });
      D.big(_('sang', 'blood'), bx - bw / 2 - (v ? 1.2 : 1.9), by - (v ? 2.2 : 3.0), v ? .26 : .36, a * sa, { c: '#6b7490', w: 600, note: false });
      pil(_(v ? 'ATP, puis glycogène,|puis graisses' : 'd’abord l’ATP, puis le glycogène, puis les graisses', v ? 'ATP, then glycogen,|then fat' : 'first ATP, then glycogen, then fat'), v ? 0 : -7.0, v ? -1.0 : -3.4, a * gl, { size: v ? .28 : .42, ...PJ, w: 750 });
      pil(_(v ? 'après 1 h 30 d’effort soutenu :|le mur' : 'après 1 h 30 d’effort soutenu : le mur', v ? 'after 1 h 30 of hard effort:|the wall' : 'after 1 h 30 of hard effort: the wall'), v ? 0 : 4.6, v ? -2.4 : -3.4, a * mu, { size: v ? .28 : .42, ...PC, w: 750 });
    },
    /* heat, the real problem */
    5(t) {
      const v = D.v, a = app(t, SC[5].t0 + .1, .6), ch = app(t, T.ch - .3, 1.2), ca = app(t, T.ca - .3, 1.2), gr = app(t, T.gr - .3, 1.0);
      EFcorps(v ? -3.8 : -9.4, v ? 2.6 : .5, v ? .3 : .42, a, { jambes: ch, torse: ch * .6, peau: ca }, t);
      for (let i = 0; i < 3; i++) if (ch > .05) H.halo(v ? -3.8 : -9.4, (v ? 4.4 : 3.4) + i * .45, (v ? .4 : .55) + i * .16 + .06 * Math.sin(t * 2 - i), EFR, .2 * a * ch * (1 - i * .25));
      EFpeau(v ? 1.8 : -2.6, v ? 4.0 : 2.0, v ? 4.0 : 5.0, v ? 1.5 : 1.8, a * ca, ca, t);
      const nx = v ? 3.9 : 7.6, ny = v ? 3.2 : 1.0, nh = v ? 3.4 : 4.4, tc = 37 + 2 * ch;
      H.niveau(nx, ny, v ? .52 : .66, nh, (tc - 36) / 5, a * ch, { zone: [.2, .4] });
      D.big('41 °C', nx, ny + nh / 2 + (v ? .4 : .5), v ? .24 : .32, a * ch, { c: '#6b7490', w: 600, note: false });
      D.big('36 °C', nx, ny - nh / 2 - (v ? .4 : .5), v ? .24 : .32, a * ch, { c: '#6b7490', w: 600, note: false });
      D.pill(tc.toFixed(1).replace('.', LG === 'en' ? '.' : ',') + ' °C', nx + (v ? -1.5 : 2.0), ny - nh / 2 + nh * (tc - 36) / 5, { al: a * ch, size: v ? .28 : .36, ...PC });
      D.big(_('température centrale', 'core temperature'), nx, ny - nh / 2 - (v ? 1.0 : 1.3), v ? .24 : .32, a * ch, { c: '#6b7490', w: 600, note: false });
      pil(_(v ? 'trois quarts de l’énergie|sort en chaleur' : 'trois quarts de l’énergie sort en chaleur', v ? 'three quarters of the energy|leaves as heat' : 'three quarters of the energy leaves as heat'), v ? 0 : -6.0, v ? 1.0 : -2.2, a * ch, { size: v ? .28 : .42, ...PC, w: 750 });
      pil(_(v ? 'plus de 1 L de sueur|par heure' : 'plus de 1 litre de sueur par heure', v ? 'over 1 L of sweat|an hour' : 'over 1 litre of sweat an hour'), v ? 0 : -6.0, v ? -.4 : -3.2, a * ca, { size: v ? .28 : .4, ...PF, w: 750 });
      pil(_(v ? 'au-delà de 2 % de ta masse :|le pouls grimpe' : 'au-delà de 2 % de ta masse : le pouls grimpe', v ? 'past 2 % of your mass:|the pulse climbs' : 'past 2 % of your mass: the pulse climbs'), v ? 0 : 3.0, v ? -2.4 : -3.2, a * gr, { size: v ? .28 : .42, ...PM, w: 750 });
    },
    /* after the effort */
    6(t) {
      const v = D.v, a = app(t, SC[6].t0 + .1, .6), cu = app(t, T.cu - .3, 1.2), re = app(t, T.re - .3, 1.0), ba = app(t, T.ba - .3, 1.0);
      const G = D.graphe({ x: v ? 0 : -4.2, y: v ? 3.2 : .6, w: v ? 9.0 : 10.0, h: v ? 4.2 : 5.0, xmin: 0, xmax: 5, ymin: 50, ymax: 190, xs: [0, 1, 3, 5], ys: [60, 120, 180], size: v ? .28 : .34, xt: _('minutes après l’arrêt', 'minutes after stopping'), yt: v ? '' : _('battements par minute', 'beats per minute') });
      G.axes(a);
      G.trace(x => 70 + 110 * Math.exp(-x / .9), EFR, 5 * Math.min(1, cu), a, { w: .14 });
      D.ligne([G.P(1, 60), G.P(1, 185)], '#9aa6c2', .07, a * cu, { tirets: 1 });
      D.big(_('la première minute', 'the first minute'), ...G.P(1.8, 170), v ? .26 : .34, a * cu, { c: '#3a4664', w: 700, note: false });
      pil(_('le nerf vague reprend la main', 'the vagus nerve takes over again'), v ? 0 : 5.6, v ? -.8 : 2.6, a * cu, { size: v ? .28 : .42, ...PV, w: 750 });
      pil(_(v ? 'le souffle reste haut :|dette d’oxygène' : 'le souffle reste haut : la dette d’oxygène', v ? 'the breath stays high:|oxygen debt' : 'the breath stays high: the oxygen debt'), v ? 0 : 5.6, v ? -2.2 : 1.2, a * re, { size: v ? .28 : .4, ...PT, w: 750 });
      pil(_(v ? 'à l’entraînement :|plus de mitochondries' : 'à l’entraînement : plus de mitochondries et de capillaires', v ? 'with training:|more mitochondria' : 'with training: more mitochondria and capillaries'), v ? 0 : 5.6, v ? -3.6 : -1.0, a * ba, { size: v ? .28 : .4, ...PF, w: 750 });
      pil(_('et un pouls de repos plus bas', 'and a lower resting pulse'), v ? 0 : 5.6, v ? -4.8 : -2.2, a * ba, { size: v ? .28 : .4, ...PM });
    },
    bilan(t) {
      const v = D.v, a = app(t, SC.bilan.t0 + .1, .6), K = [app(t, SC.bilan.t0 + .2, 1.0), app(t, T.b2 - .4, 1.0), app(t, T.b3 - .4, 1.0)];
      const P = v ? [[0, 3.5], [0, -.3], [0, -4.0]] : [[-7.8, 0], [0, 0], [7.8, 0]];
      const CW = v ? 10.6 : 7.4, CH = v ? 3.2 : 7.4;
      P.forEach(([x, y], i) => H.carte(x, y, CW, CH, a * K[i], '#f3f6fd', .4, 0));
      const [x0, y0] = P[0];
      EFcorps(x0 - (v ? 3.6 : 0), y0 + (v ? .1 : 1.9), v ? .17 : .22, a * K[0], { jambes: .8, peau: .5 }, t);
      pil(_('cœur, vaisseaux, souffle, foie, peau', 'heart, vessels, breath, liver, skin'), x0 + (v ? 1.4 : 0), y0 + (v ? .5 : -1.6), a * K[0], { size: v ? .24 : .34, ...PC });
      pil(_('un seul besoin, tout le corps', 'one need, the whole body'), x0 + (v ? 1.4 : 0), y0 - (v ? .7 : 2.6), a * K[0], { size: v ? .24 : .34, ...PG });
      const [x1, y1] = P[1];
      H.mod('cerveau_coupe', x1 - (v ? 3.2 : 0), y1 + (v ? .2 : 2.0), v ? .38 : .58, a * K[1]);
      pil(_('le cerveau prépare tout d’avance', 'the brain sets it all up in advance'), x1 + (v ? 1.4 : 0), y1 + (v ? .5 : -.2), a * K[1], { size: v ? .24 : .34, ...PT });
      pil(_('avant même la première foulée', 'before the very first stride'), x1 + (v ? 1.4 : 0), y1 - (v ? .7 : 1.4), a * K[1], { size: v ? .24 : .34, ...PG });
      const [x2, y2] = P[2];
      for (let i = 0; i < 5; i++) H.mod('corps', x2 - (v ? 4.0 : 2.2) + i * (v ? .52 : 1.1), y2 + (v ? .1 : 1.9), v ? .13 : .17, a * K[2] * (i === 0 ? 1 : .35));
      pil(_('1 jeune sur 5 bouge 60 minutes par jour', '1 youth in 5 moves 60 minutes a day'), x2 + (v ? 1.6 : 0), y2 + (v ? .5 : -.9), a * K[2], { size: v ? .24 : .32, ...PM, w: 750 });
      pil(_('c’est ça qui entretient tout le système', 'that is what keeps the system up'), x2 + (v ? 1.6 : 0), y2 - (v ? .7 : 2.1), a * K[2], { size: v ? .24 : .32, ...PG });
    }
  };
}
