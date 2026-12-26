H.charge('globule rein_coupe coeur muscle corps');
const PSR = '#c4473a', PSB = '#2c7fd8', PSV = '#157a45', PSM = '#8a4fe0', PSJ = '#c98f2a', PSG = '#6b7490';
const PSPLASMA = '#e9d183', PSSANG = '#b93a2e', PSGRIS = '#7b849b';
const PS_ = (f, e) => (LG === 'en' ? e : f);
/* a number written the way the language writes it */
const PSn = s => (LG === 'en' ? s.replace(/,/g, '.') : s);

/* a blood tube, standing. k = 0 mixed, 1 spun and separated */
function PStube(x, y, h, al, k = 0) {
  if (al < .02) return;
  const w = h * .3, top = y + h / 2 - h * .11, bot = y - h / 2 + h * .03, hl = top - bot;
  H.carte(x, y, w, h, al, '#eef3fb', w * .46, 0);
  H.dans(x, y, w, h, w * .46, () => {
    const sep = L(top, bot + hl * .45, cl(k));
    D.plaque(x, (top + sep) / 2, w, Math.max(0, top - sep), PSPLASMA, al, 0);
    D.plaque(x, (sep + bot) / 2, w, Math.max(0, sep - bot), PSSANG, al, 0);
    if (k > .35) D.plaque(x, sep, w, .09, '#f6ecf4', al * cl(k * 2 - .7), 0);
  });
  D.plaque(x - w * .26, y - h * .04, w * .13, h * .68, 'rgba(255,255,255,.55)', al * .9, w * .07);
  H.carte(x, y + h / 2 + .15, w * 1.24, .34, al, '#7f2230', .12, 0);
}

/* a value bar with its reference zone. v on the scale lo..hi, zone a..b */
function PSbarre(x, y, w, al, nom, txt, v, lo, hi, a, b, o = {}) {
  if (al < .02) return;
  const dedans = v >= a && v <= b, s = o.size || (D.v ? .26 : .32);
  H.mot(nom, x - w / 2, y + (o.dy ?? .46), s, { al, a: 'left', c: '#3a4664', w: 650 });
  H.mot(txt, x + w / 2, y + (o.dy ?? .46), s, { al, a: 'right', c: dedans ? '#0a5a33' : '#96170f', w: 750 });
  H.niveau(x, y, w, o.h || .34, cl((v - lo) / (hi - lo)), al, { zone: [(a - lo) / (hi - lo), (b - lo) / (hi - lo)] });
}

/* a bell curve: the middle 95 % kept, the two tails left out */
function PScloche(x, y, w, h, al, k = 1) {
  if (al < .02) return;
  const f = u => Math.exp(-Math.pow((u - .5) * 6.2, 2) / 2);
  const part = (u0, u1, c) => {
    const P = [[x + (u0 - .5) * w, y]];
    for (let i = 0; i <= 36; i++) { const u = L(u0, u1, i / 36); P.push([x + (u - .5) * w, y + f(u) * h]); }
    P.push([x + (u1 - .5) * w, y]);
    D.ligne(P, c, .02, al, { ferme: 1, plein: c });
  };
  part(0, .19, '#f7cdc5'); part(.19, .81, '#bdedd3'); part(.81, 1, '#f7cdc5');
  D.ligne(Array.from({ length: 73 }, (_, i) => { const u = i / 72; return [x + (u - .5) * w, y + f(u) * h]; }), '#55617a', .07, al);
  D.ligne([[x - w / 2, y], [x + w / 2, y]], '#9aa4b8', .05, al);
  if (k > .02) for (const u of [.19, .81]) H.tirets(x + (u - .5) * w, y, x + (u - .5) * w, y + f(u) * h + h * .2, '#55617a', al * k, .06);
}

/* a lab report. Each line: [name, value, unit, range, flag] with flag 1 high, -1 low */
function PSrapport(x, y, w, h, al, lignes, o = {}) {
  if (al < .02) return;
  H.carte(x, y, w, h, al, '#ffffff', .3, 1);
  const s = o.size || (D.v ? .24 : .3), n = lignes.length, haut = y + h / 2, tete = o.tete ?? .95, pas = (h - tete - .18) / n;
  const xn = x - w / 2 + .42, xv = x + w * .04, xu = x + w * .12, xi = x + w / 2 - .42;
  H.mot(PS_('Analyse', 'Test'), xn, haut - .62, s * .82, { al, a: 'left', c: PSGRIS, w: 650 });
  H.mot(PS_('Résultat', 'Result'), xv, haut - .62, s * .82, { al, a: 'right', c: PSGRIS, w: 650 });
  H.mot(PS_('Intervalle', 'Range'), xi, haut - .62, s * .82, { al, a: 'right', c: PSGRIS, w: 650 });
  D.ligne([[x - w / 2 + .3, haut - .86], [x + w / 2 - .3, haut - .86]], '#e2e7f2', .05, al);
  lignes.forEach((q, i) => {
    const yy = haut - tete - pas * (i + .5), [nom, val, uni, inter, fl] = q;
    if (fl) D.plaque(x, yy, w - .44, pas * .84, fl > 0 ? '#ffe9e4' : '#e4eeff', al * .95, .16);
    H.mot(nom, xn, yy - s * .36, s, { al, a: 'left', c: '#2b3350', w: 650 });
    H.mot(PSn(val), xv, yy - s * .36, s, { al, a: 'right', c: fl ? '#96170f' : '#2b3350', w: 750 });
    H.mot(uni, xu, yy - s * .36, s * .8, { al, a: 'left', c: PSGRIS, w: 600 });
    H.mot(PSn(inter), xi, yy - s * .36, s * .8, { al, a: 'right', c: PSGRIS, w: 600 });
    if (fl) { const fx = xv + s * .9, r = s * .52, c = fl > 0 ? '#c4473a' : '#2c7fd8'; D.ligne([[fx - r * .62, yy - r * .5 * fl], [fx + r * .62, yy - r * .5 * fl], [fx, yy + r * .62 * fl]], c, .02, al, { ferme: 1, plein: c }); }
  });
}

/* the panel used twice: a kidney that filters less */
const PSLIGNES = () => [
  [PS_('Sodium', 'Sodium'), '141', 'mmol/L', '135 - 145', 0],
  [PS_('Potassium', 'Potassium'), '5,8', 'mmol/L', '3,5 - 5,1', 1],
  [PS_('Urée', 'Urea'), '9,4', 'mmol/L', '2,9 - 8,2', 1],
  [PS_('Créatinine', 'Creatinine'), '168', 'µmol/L', '50 - 110', 1],
  [PS_('Glycémie', 'Glucose'), '5,2', 'mmol/L', '3,9 - 6,1', 0],
  [PS_('Hémoglobine', 'Haemoglobin'), '108', 'g/L', '120 - 160', -1]
];

const PLANCHES = { rapport: H.planche(() => {
  PSrapport(0, 0, 16.6, 6.6, 1, PSLIGNES(), { size: .34, tete: 1.0 });
}) };

function creerFilm({ at, SC, _, LG }) {
  const T = {
    so: at(0, 0, 'sortent'), fo: at(0, 1, 'fond'), pq: at(0, 2, 'piqure'),
    sa: at(1, 0, 'sante'), de: at(1, 1, 'dehors'), po: at(1, 2, 'poser'),
    ea: at(2, 0, 'eau'), re: at(2, 1, 'reins'), ins: at(2, 2, 'instable'),
    co: at(3, 0, 'constante'), fi: at(3, 1, 'fiable'), mi: at(3, 2, 'minute'),
    li: at(4, 0, 'litre'), pr: at(4, 1, 'prediabete'), mo: at(4, 2, 'mois'),
    l2: at(5, 0, 'litre'), cp: at(5, 1, 'compenser'), he: at(5, 2, 'hemo'),
    en: at(6, 0, 'ensemble'), ma: at(6, 1, 'maladies'), ex: at(6, 2, 'expliquer'),
    b1: at('bilan', 0, 'gens'), b2: at('bilan', 1, 'oxygene'), b3: at('bilan', 2, 'piqure')
  };
  const pil = (s, x, y, al, o = {}) => D.pill(s, x, y, { al, size: .42, ...o });
  const PC = { bg: '#ffd9cf', fg: '#8c2614' }, PF = { bg: '#d6e4ff', fg: '#1b3f8f' }, PV = { bg: '#d5f2e1', fg: '#0a5a33' }, PM = { bg: '#e7ddff', fg: '#4b2a9e' }, PJ = { bg: '#ffe7bf', fg: '#7a4500' }, PG = { bg: '#e7ebf4', fg: '#3a4664' };

  return {
    /* one tube, dozens of numbers */
    0(t) {
      const v = D.v, a = app(t, SC[0].t0 + .1, .6), so = app(t, T.so - .3, 1.0), fo = app(t, T.fo - .3, 1.2), pq = app(t, T.pq - .3, 1.0);
      const k = cl((t - (T.fo - .2)) * .8);
      const x1 = v ? -4.0 : -10.4, x2 = v ? -1.4 : -7.6, hy = v ? 3.4 : .4, hh = v ? 3.6 : 5.0;
      PStube(x1, hy, hh, a * so, 0);
      PStube(x2, hy, hh, a * fo, k);
      D.nom(_('le plasma', 'the plasma'), v ? 2.2 : -4.4, v ? 4.6 : 2.4, [x2, hy + hh * .22], { al: a * fo, size: v ? .26 : .36, ...PJ });
      D.nom(_('les cellules', 'the cells'), v ? 2.2 : -4.4, v ? 2.2 : -1.6, [x2, hy - hh * .25], { al: a * fo, size: v ? .26 : .36, ...PC });
      if (so > .05) D.big(_('on le fait tourner', 'it gets spun'), (x1 + x2) / 2, hy - hh * .62, v ? .24 : .34, a * fo, { c: PSG, w: 600, note: false });
      PSrapport(v ? 0 : 3.4, v ? -2.6 : .2, v ? 10.6 : 11.8, v ? 5.4 : 6.6, a * pq, [
        [_('Sodium', 'Sodium'), '141', 'mmol/L', '135 - 145', 0],
        [_('Potassium', 'Potassium'), '4,2', 'mmol/L', '3,5 - 5,1', 0],
        [_('Glycémie', 'Glucose'), '5,2', 'mmol/L', '3,9 - 6,1', 0],
        [_('Hémoglobine', 'Haemoglobin'), '146', 'g/L', '120 - 160', 0],
        [_('Créatinine', 'Creatinine'), '78', 'µmol/L', '50 - 110', 0]
      ], { size: v ? .26 : .34 });
    },
    /* the reference range */
    1(t) {
      const v = D.v, a = app(t, SC[1].t0 + .1, .6), sa = app(t, T.sa - .3, 1.0), de = app(t, T.de - .3, 1.2), po = app(t, T.po - .3, 1.0);
      const cx = v ? 0 : -5.8, cy = v ? 2.2 : -1.6, cw = v ? 10.2 : 10.4, ch = v ? 3.2 : 4.4;
      PScloche(cx, cy, cw, ch, a * sa, de);
      D.big(_('95 % des gens en santé', '95 % of healthy people'), cx, cy + ch * .42, v ? .26 : .36, a * de, { c: '#0a5a33', w: 700, note: false });
      H.mot(PS_('2,5 %', '2.5 %'), cx - cw * .42, cy + ch * .1, v ? .22 : .3, { al: a * de, c: '#96170f', w: 700 });
      H.mot(PS_('2,5 %', '2.5 %'), cx + cw * .42, cy + ch * .1, v ? .22 : .3, { al: a * de, c: '#96170f', w: 700 });
      H.mot(_('les résultats, du plus bas au plus haut', 'results, from lowest to highest'), cx, cy - (v ? .5 : .6), v ? .22 : .3, { al: a * sa, c: PSGRIS, w: 600 });
      const bx = v ? 0 : 6.2, bw = v ? 9.6 : 9.4;
      PSbarre(bx, v ? -1.8 : 2.0, bw, a * de, _('Potassium 4,2', 'Potassium 4.2'), _('dans l’intervalle', 'inside the range'), 4.2, 2.5, 7, 3.5, 5.1, { size: v ? .26 : .34 });
      PSbarre(bx, v ? -3.4 : -.2, bw, a * po, _('Potassium 5,4', 'Potassium 5.4'), _('hors de l’intervalle', 'outside the range'), 5.4, 2.5, 7, 3.5, 5.1, { size: v ? .26 : .34 });
      pil(_('hors intervalle n’est pas un diagnostic', 'outside the range is not a diagnosis'), bx, v ? -4.8 : -2.2, a * po, { size: v ? .26 : .4, ...PJ, w: 750 });
    },
    /* sodium and potassium */
    2(t) {
      const v = D.v, a = app(t, SC[2].t0 + .1, .6), ea = app(t, T.ea - .3, 1.0), re = app(t, T.re - .3, 1.2), ins = app(t, T.ins - .3, 1.0);
      if (!v) { H.mod('corps', -10.4, .2, .42, a); H.goutte(-8.6, 1.6, .34, a * ea, '#4aa3ee'); H.goutte(-8.2, .2, .26, a * ea * .8, '#4aa3ee'); }
      const bx = v ? .4 : -1.4, bw = v ? 9.0 : 9.2, ix = v ? -4.8 : -6.8;
      H.ion('Na⁺', ix, v ? 4.2 : 2.6, a, v ? .9 : 1.1);
      PSbarre(bx, v ? 4.2 : 2.6, bw, a * ea, _('Sodium 141', 'Sodium 141'), '135 - 145', 141, 120, 160, 135, 145, { size: v ? .26 : .34 });
      H.ion('K⁺', ix, v ? 1.6 : .2, a, v ? .9 : 1.1);
      PSbarre(bx, v ? 1.6 : .2, bw, a * ins, _('Potassium 4,2', 'Potassium 4.2'), PSn('3,5 - 5,1'), 4.2, 2.5, 7, 3.5, 5.1, { size: v ? .26 : .34 });
      H.mod('coeur', v ? -4.2 : 7.6, v ? -1.4 : 1.0, v ? .7 : 1.0, a * ins);
      D.nom(_('au-delà de 5 : le cœur devient instable', 'past 5: the heart turns unstable'), v ? 1.4 : 7.6, v ? -1.2 : -1.4, [v ? -4.2 : 7.6, v ? -2.2 : -.2], { al: a * ins, size: v ? .24 : .32, ...PC });
      pil(_('sodium haut : il manque de l’eau', 'high sodium: water is missing'), v ? 0 : -3.4, v ? -3.6 : -2.4, a * re, { size: v ? .26 : .4, ...PJ, w: 750 });
      pil(_('sodium bas : trop d’eau pour les reins', 'low sodium: too much water for the kidneys'), v ? 0 : -3.4, v ? -4.8 : -3.6, a * re, { size: v ? .26 : .4, ...PF, w: 750 });
    },
    /* urea and creatinine */
    3(t) {
      const v = D.v, a = app(t, SC[3].t0 + .1, .6), co = app(t, T.co - .3, 1.0), fi = app(t, T.fi - .3, 1.2), mi = app(t, T.mi - .3, 1.0);
      const rx = v ? -2.8 : -5.0, ry = v ? 3.1 : .8;
      H.mod('rein_coupe', rx, ry, v ? .8 : 1.2, a);
      D.pic('muscle', v ? -4.6 : -10.2, v ? 5.4 : 2.4, v ? 1.4 : 2.3, a * co);
      D.courbe([v ? -4.0 : -9.2, v ? 5.0 : 2.2], [rx - .4, ry + .8], .18, co, a * co, PSM, .1);
      H.mot(_('la créatinine vient des muscles', 'creatinine comes from muscle'), v ? -.2 : -9.0, v ? 5.6 : 3.4, v ? .22 : .32, { al: a * co, a: 'left', c: '#4b2a9e', w: 650 });
      for (let i = 0; i < 3; i++) D.ball('#1b7a3f', (v ? -4.9 : -10.8) + i * (v ? .42 : .6), (v ? 1.1 : -2.0) + (i % 2) * (v ? .26 : .34), v ? .24 : .34, a * co);
      H.mot(_('l’urée vient des protéines', 'urea comes from proteins'), v ? -.2 : -9.6, v ? 1.0 : -3.0, v ? .22 : .32, { al: a * co, a: 'left', c: '#0a5a33', w: 650 });
      D.courbe([v ? -3.9 : -9.4, v ? 1.4 : -1.8], [rx - .4, ry - .8], -.18, co, a * co, PSV, .1);
      const bx = v ? .2 : 5.0, bw = v ? 9.4 : 8.8;
      PSbarre(bx, v ? -.4 : 2.0, bw, a * fi, _('Urée 9,4', 'Urea 9.4'), PSn('2,9 - 8,2'), 9.4, 0, 16, 2.9, 8.2, { size: v ? .26 : .34 });
      PSbarre(bx, v ? -2.0 : .2, bw, a * fi, _('Créatinine 168', 'Creatinine 168'), '50 - 110', 168, 0, 300, 50, 110, { size: v ? .26 : .34 });
      pil(_('débit de filtration estimé : 42 mL/min', 'estimated filtration rate: 42 mL/min'), v ? 0 : 5.0, v ? -3.6 : -1.8, a * mi, { size: v ? .26 : .4, ...PF, w: 750 });
      pil(_('la créatinine est la plus fiable des deux', 'creatinine is the more reliable of the two'), v ? 0 : -1.0, v ? -4.8 : -3.4, a * mi, { size: v ? .26 : .4, ...PM, w: 750 });
    },
    /* sugar, now and before */
    4(t) {
      const v = D.v, a = app(t, SC[4].t0 + .1, .6), li = app(t, T.li - .3, 1.0), pr = app(t, T.pr - .3, 1.2), mo = app(t, T.mo - .3, 1.0);
      const bx = v ? 0 : -4.6, bw = v ? 10.0 : 11.6, by = v ? 4.2 : 2.4, lo = 2, hi = 14;
      PSbarre(bx, by, bw, a * li, _('Glycémie à jeun', 'Fasting glucose'), PSn('3,9 à 6,1 mmol/L'), 5.2, lo, hi, 3.9, 6.1, { size: v ? .26 : .36, h: .42 });
      const px = u => bx - bw / 2 + (u - lo) / (hi - lo) * bw;
      H.tirets(px(7), by - .5, px(7), by + (v ? 1.0 : 1.2), PSR, a * pr, .07);
      H.mot(_('7,0 : diabète', '7.0: diabetes'), px(7), by + (v ? 1.2 : 1.4), v ? .24 : .34, { al: a * pr, c: '#96170f', w: 700 });
      H.tirets(px(6.1), by - .5, px(6.1), by - (v ? 1.0 : 1.2), PSJ, a * pr, .07);
      H.mot(_('6,1 : prédiabète', '6.1: prediabetes'), px(6.1), by - (v ? 1.3 : 1.5), v ? .24 : .34, { al: a * pr, c: '#7a4500', w: 700 });
      const gx = v ? -2.8 : 5.6, gy = v ? -.4 : -1.0;
      D.pic('globule', gx, gy, v ? 1.7 : 2.5, a * mo);
      for (let i = 0; i < 5; i++) { const q = i / 5 * 6.283 + .4; D.hexagone(gx + Math.cos(q) * (v ? .95 : 1.4), gy + Math.sin(q) * (v ? .62 : .95), v ? .18 : .24, '#e8a33c', a * mo, '', 6); }
      D.nom(_('l’A1C : le sucre collé à l’hémoglobine', 'A1C: the sugar stuck to haemoglobin'), v ? 1.2 : 9.2, v ? -2.4 : 1.4, [gx + (v ? .8 : 1.2), gy + (v ? .5 : .8)], { al: a * mo, size: v ? .24 : .32, ...PM });
      pil(_('6,5 % ou plus : la mémoire de trois mois', '6.5 % or more: the memory of three months'), v ? 0 : 3.0, v ? -4.4 : -3.2, a * mo, { size: v ? .26 : .4, ...PM, w: 750 });
    },
    /* haemoglobin and iron */
    5(t) {
      const v = D.v, a = app(t, SC[5].t0 + .1, .6), l2 = app(t, T.l2 - .3, 1.0), cp = app(t, T.cp - .3, 1.2), he = app(t, T.he - .3, 1.0);
      const P = H.fil(v ? [[-5.4, 5.0], [-1.0, 4.6], [3.4, 5.0], [5.4, 4.8]] : [[-11.6, 2.9], [-7.0, 2.5], [-2.4, 2.9], [1.0, 2.6]]);
      H.tube(P, v ? .8 : .95, H.SANG, a * l2, { mat: 1, bout: 'butt', plat: 1 });
      H.globules(P, t, { n: v ? 5 : 7, r: v ? .17 : .2, v: .05, al: a * l2 });
      const bx = v ? .2 : 3.4, bw = v ? 9.4 : 10.0;
      PSbarre(bx, v ? 2.4 : .8, bw, a * l2, _('Hémoglobine 108', 'Haemoglobin 108'), '120 - 180 g/L', 108, 70, 200, 120, 180, { size: v ? .26 : .34 });
      PSbarre(bx, v ? .6 : -1.0, bw, a * he, _('Ferritine 8', 'Ferritin 8'), PS_('20 - 200 µg/L', '20 - 200 µg/L'), 8, 0, 260, 20, 200, { size: v ? .26 : .34 });
      const cx = v ? -3.6 : -8.0, cy = v ? -1.6 : -1.2;
      H.carte(cx, cy, v ? 2.4 : 3.0, v ? 1.6 : 2.0, a * he, '#f0e2c6', .25, 1);
      for (let i = 0; i < 2; i++) D.ball('Fe', cx - (v ? .5 : .6) + i * (v ? 1.0 : 1.2), cy - (v ? .2 : .3), v ? .26 : .32, a * he, '', { c: '#9b6a2f' });
      H.mot(_('la réserve de fer', 'the iron store'), cx, cy + (v ? 1.1 : 1.4), v ? .24 : .32, { al: a * he, c: '#7a4500', w: 650 });
      pil(_('anémie : fatigue, souffle court, cœur rapide', 'anaemia: tiredness, short breath, fast heart'), v ? 0 : -1.4, v ? -3.6 : -2.8, a * cp, { size: v ? .26 : .4, ...PC, w: 750 });
      pil(_('la réserve tombe avant l’hémoglobine', 'the store falls before haemoglobin'), v ? 0 : -1.4, v ? -4.8 : -3.8, a * he, { size: v ? .26 : .4, ...PJ, w: 750 });
    },
    /* reading the whole panel */
    6(t) {
      const v = D.v, a = app(t, SC[6].t0 + .1, .6), en = app(t, T.en - .3, 1.0), ma = app(t, T.ma - .3, 1.2), ex = app(t, T.ex - .3, 1.0);
      const cx = v ? 0 : -4.4, cy = v ? 2.5 : .2, cw = v ? 10.8 : 13.0, ch = v ? 6.2 : 7.4, tete = v ? .9 : .95;
      PSrapport(cx, cy, cw, ch, a, PSLIGNES(), { size: v ? .26 : .34, tete });
      const pas = (ch - tete - .18) / 6, y1 = cy + ch / 2 - tete - pas * 2.5;
      D.cadreDe(cx, y1, cw - .5, pas * 3.04, a * ma, PSR);
      H.mod('rein_coupe', v ? -3.9 : 7.4, v ? -2.0 : 2.0, v ? .55 : .9, a * ma);
      D.nom(_('le rein, une seule cause', 'the kidney, a single cause'), v ? 1.2 : 7.4, v ? -1.2 : -.2, [v ? -3.9 : 7.4, v ? -1.7 : 1.0], { al: a * ma, size: v ? .24 : .32, ...PC });
      pil(_('c’est le motif qui parle', 'the pattern is what speaks'), v ? 0 : 6.2, v ? -3.8 : -2.2, a * en, { size: v ? .26 : .4, ...PG, w: 750 });
      pil(_('un test sans question : des résultats à expliquer', 'a test with no question: results to explain'), v ? 0 : 3.4, v ? -5.1 : -3.6, a * ex, { size: v ? .24 : .38, ...PJ, w: 750 });
    },
    bilan(t) {
      const v = D.v, a = app(t, SC.bilan.t0 + .1, .6), K = [app(t, SC.bilan.t0 + .2, 1.0), app(t, T.b2 - .4, 1.0), app(t, T.b3 - .4, 1.0)];
      const P = v ? [[0, 3.5], [0, -.3], [0, -4.0]] : [[-7.8, 0], [0, 0], [7.8, 0]];
      const CW = v ? 10.6 : 7.4, CH = v ? 3.2 : 7.4;
      P.forEach(([x, y], i) => H.carte(x, y, CW, CH, a * K[i], '#f3f6fd', .4, 0));
      const [x0, y0] = P[0];
      PScloche(x0 - (v ? 3.0 : 0), y0 + (v ? .3 : 2.2), v ? 3.6 : 5.0, v ? 1.8 : 2.4, a * K[0], 1);
      D.pill(_('les 95 % du milieu', 'the middle 95 %'), x0 + (v ? 1.7 : 0), y0 + (v ? .4 : -1.4), { al: a * K[0], size: v ? .22 : .34, ...PV });
      D.pill(_('pas une frontière', 'not a border'), x0 + (v ? 1.7 : 0), y0 - (v ? .8 : 2.6), { al: a * K[0], size: v ? .22 : .32, ...PG });
      const [x1, y1] = P[1];
      PSbarre(x1 - (v ? 2.6 : 0), y1 + (v ? .3 : 2.4), v ? 4.4 : 5.8, a * K[1], _('Sodium', 'Sodium'), '141', 141, 120, 160, 135, 145, { size: v ? .2 : .3 });
      PSbarre(x1 - (v ? 2.6 : 0), y1 - (v ? .8 : .4), v ? 4.4 : 5.8, a * K[1], _('Créatinine', 'Creatinine'), '168', 168, 0, 300, 50, 110, { size: v ? .2 : .3 });
      D.pill(_('chaque ligne, une variable réglée', 'each line, a regulated variable'), x1 + (v ? 1.6 : 0), y1 - (v ? 1.6 : 2.6), { al: a * K[1], size: v ? .2 : .32, ...PF });
      const [x2, y2] = P[2];
      PStube(x2 - (v ? 3.6 : 2.2), y2 + (v ? .1 : 1.8), v ? 2.4 : 3.4, a * K[2], 1);
      D.pill(_('ton homéostasie, ce jour-là', 'your homeostasis, that day'), x2 + (v ? 1.2 : .6), y2 + (v ? .4 : -1.4), { al: a * K[2], size: v ? .22 : .32, ...PJ });
      D.pill(_('lis le motif, pas un nombre', 'read the pattern, not a number'), x2 + (v ? 1.2 : .6), y2 - (v ? .8 : 2.6), { al: a * K[2], size: v ? .22 : .32, ...PM });
    }
  };
}
