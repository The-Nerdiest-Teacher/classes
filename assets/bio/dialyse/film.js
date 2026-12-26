H.charge('corps rein_coupe coeur');
const DIR = '#c4473a', DIB = '#2c7fd8', DIM = '#8a4fe0', DIV = '#157a45', DIG = '#6b7490', DIN = '#2b3550';
const DISANG = ['#8f1d17', '#d8453a', '#ee7b6c'], DIEAU = ['#1d4f9c', '#4a90e2', '#9fc6f5'];
/* the dialyser: a body of hollow fibres, blood one way, dialysate the other */
function DIfiltre(x, y, w, h, al, t, k = 1) {
  if (al < .02) return;
  H.carte(x, y, w, h, al, '#eef2fb', .3, 0);
  H.carte(x, y, w - .3, h - .3, al, '#dce6f7', .25, 0);
  const n = 5;
  for (let i = 0; i < n; i++) {
    const yy = y + (i - (n - 1) / 2) * (h - .9) / (n - 1);
    D.ligne([[x - w / 2 + .3, yy], [x + w / 2 - .3, yy]], '#f0c0b8', h * .11, al);
    for (let j = 0; j < 3; j++) {
      const u = ((t * .35 * k + (i * 3 + j) / 9) % 1);
      D.ball(DIR, x - w / 2 + .3 + u * (w - .6), yy, h * .045, al * k, '');
    }
  }
  return [x, y];
}
/* an arrow that slides along a line, to show which way a liquid runs */
function DIcourant(x0, x1, y, al, c, t, n = 3) {
  if (al < .02) return;
  for (let i = 0; i < n; i++) {
    const u = ((t * .3 + i / n) % 1), xx = x0 + (x1 - x0) * u, d = Math.sign(x1 - x0);
    D.ligne([[xx - d * .28, y - .16], [xx, y], [xx - d * .28, y + .16]], c, .09, al * Math.min(1, u * 6, (1 - u) * 6));
  }
}
/* a bar that empties. frac from 0 to 1 */
function DIbarre(x, y, w, h, al, frac, c, txt) {
  if (al < .02) return;
  H.carte(x, y, w, h, al, '#e7ebf4', .12, 0);
  const f = cl(frac, 0, 1);
  if (f > .004) H.carte(x - w / 2 + w * f / 2 + .04, y, Math.max(.08, w * f - .08), h - .12, al, c, .1, 0);
  if (txt) {
    const dedans = w * f > txt.length * h * .42 + .3;
    D.big(txt, dedans ? x - w / 2 + w * f / 2 : x - w / 2 + w * f + h * txt.length * .3 + .3, y, h * .62, al, { c: dedans ? '#ffffff' : '#5c6782', w: 700, note: false });
  }
}
/* the arm with its fistula: an artery, a vein, and two needles */
function DIbras(x, y, s, al, k = 0, t = 0) {
  if (al < .02) return;
  H.tube([[x - 3.2 * s, y], [x + 3.2 * s, y]], 1.9 * s, ['#e0b9a6', '#f3d3c0', '#fbe9df'], al, { mat: 1 });
  D.ligne([[x - 3.0 * s, y - .45 * s], [x - .2 * s, y - .45 * s]], '#c4473a', .3 * s, al);
  D.ligne([[x - .2 * s, y - .45 * s], [x + .5 * s, y + .36 * s]], '#c4473a', .3 * s, al * (.3 + .7 * k));
  D.ligne([[x - 3.0 * s, y + .45 * s], [x - .2 * s, y + .4 * s]], '#3a63c0', .22 * s, al);
  D.ligne([[x + .4 * s, y + .38 * s], [x + 3.0 * s, y + .3 * s]], '#3a63c0', (.26 + .34 * k) * s, al);
  if (k > .05) [[1.2, -1], [2.3, 1]].forEach(([dx, d]) => {
    D.ligne([[x + dx * s, y + .34 * s], [x + (dx + .5 * d) * s, y + (1.45 * d) * s]], '#8a97ad', .14 * s, al * k);
    D.ball('#8a97ad', x + (dx + .5 * d) * s, y + 1.45 * d * s, .17 * s, al * k, '');
  });
}
const PLANCHES = { circuit: H.planche(() => {
  const a = 1;
  DIbras(-5.6, 1.6, .9, a, 1, 0);
  H.tube([[-4.5, .25], [-3.6, -1.7], [-1.9, -1.7]], .3, DISANG, a, { mat: 1 });
  D.ball('#dde3ef', -1.1, -1.7, .78, a, '');
  for (let i = 0; i < 2; i++) D.ball('#9aa6c2', -1.1 + Math.cos(i * 3.1416 + .6) * .4, -1.7 + Math.sin(i * 3.1416 + .6) * .4, .2, a, '');
  H.tube([[-.3, -1.7], [1.4, -1.7], [1.9, -.7]], .3, DISANG, a, { mat: 1 });
  DIfiltre(4.4, .4, 4.6, 3.0, a, 0, 0);
  H.tube([[6.6, 1.5], [7.8, 3.0], [-3.5, 3.0]], .3, DISANG, a, { mat: 1 });
  H.tube([[9.0, 2.0], [6.9, 1.0]], .26, DIEAU, a, { mat: 1 });
  H.tube([[2.1, -.9], [2.1, -3.1], [-3.0, -3.1]], .26, DIEAU, a, { mat: 1 });
}) };

function creerFilm({ at, SC, _, LG }) {
  const T = {
    mo: at(0, 0, 'montent'), gr: at(0, 1, 'greffe'), co: at(0, 2, 'coeur'),
    re: at(1, 0, 'revient'), iv: at(1, 1, 'inverse'), cc: at(1, 2, 'concentree'),
    pr: at(2, 0, 'proteines'), se: at(2, 1, 'seance'), ac: at(2, 2, 'acide'),
    ba: at(3, 0, 'balance'), sc: at(3, 1, 'sec'), ar: at(3, 2, 'arrivent'),
    de: at(4, 0, 'debit'), s2: at(4, 1, 'seance'), mi: at(4, 2, 'minute'),
    rn: at(5, 0, 'rein'), md: at(5, 1, 'medicaments'), bo: at(5, 2, 'boit'),
    pl: at(6, 0, 'place'), fo: at(6, 1, 'fonctionne'), an: at(6, 2, 'ans'),
    b1: at('bilan', 0, 'ans'), b2: at('bilan', 1, 'minutes'), b3: at('bilan', 2, 'dizaine')
  };
  const pil = (s, x, y, al, o = {}) => D.pill(s, x, y, { al, size: .42, ...o });
  const PC = { bg: '#ffd9cf', fg: '#8c2614' }, PF = { bg: '#d6e4ff', fg: '#1b3f8f' }, PV = { bg: '#d5f2e1', fg: '#0a5a33' }, PM = { bg: '#e7ddff', fg: '#4b2a9e' }, PJ = { bg: '#ffe7bf', fg: '#7a4500' }, PG = { bg: '#e7ebf4', fg: '#3a4664' };

  return {
    /* when the kidney fails */
    0(t) {
      const v = D.v, a = app(t, SC[0].t0 + .1, .6), mo = app(t, T.mo - .3, 1.2), gr = app(t, T.gr - .3, 1.0), co = app(t, T.co - .3, 1.0);
      const cx = v ? -3.0 : -8.4, cy = v ? 3.4 : .6;
      H.mod('corps', cx, cy, v ? .3 : .42, a);
      H.mod('rein_coupe', cx + (v ? .9 : 1.3), cy + (v ? .3 : .4), v ? .34 : .46, a * (1 - .45 * mo));
      D.nom(_('les reins ne suivent plus', 'the kidneys cannot keep up'), v ? 2.0 : -4.6, v ? 2.8 : -2.4, [cx + (v ? .9 : 1.3), cy + (v ? .3 : .4)], { al: a * mo, size: v ? .26 : .38, ...PC });
      for (let i = 0; i < 9; i++) {
        const q = i / 9, x = cx + (v ? .1 : .2) + Math.cos(q * 6.2832 + t * .25) * (v ? .9 : 1.3), y = cy + (v ? .9 : 1.3) + Math.sin(q * 6.2832 + t * .3) * (v ? 1.2 : 1.7);
        D.ball(i % 3 === 0 ? DIM : '#9aa6c2', x, y, v ? .11 : .15, a * mo, '');
      }
      pil(_('l’urée, le potassium et l’eau montent', 'urea, potassium and water climb'), v ? 0 : 4.2, v ? -.6 : 2.4, a * mo, { size: v ? .28 : .42, ...PM, w: 750 });
      pil(_('en Ontario : 12 400 personnes en dialyse', 'in Ontario: 12,400 people on dialysis'), v ? 0 : 4.2, v ? -1.8 : 1.0, a * gr, { size: v ? .26 : .4, ...PF, w: 750 });
      pil(_('et plus de 9 000 avec un rein greffé', 'and over 9,000 with a transplanted kidney'), v ? 0 : 4.2, v ? -3.0 : -.4, a * gr, { size: v ? .26 : .4, ...PV, w: 750 });
      H.mod('coeur', v ? -2.6 : 2.0, v ? -4.4 : -2.6, (v ? .3 : .4) * (1 + .05 * Math.sin(t * 2)), a * co);
      pil(_('trop de potassium arrête le cœur', 'too much potassium stops the heart'), v ? .8 : 6.4, v ? -4.4 : -2.6, a * co, { size: v ? .26 : .4, ...PC, w: 750 });
    },
    /* an artificial kidney */
    1(t) {
      const v = D.v, a = app(t, SC[1].t0 + .1, .6), re = app(t, T.re - .3, 1.2), iv = app(t, T.iv - .3, 1.2), cc = app(t, T.cc - .3, 1.0);
      const cx = v ? -3.6 : -9.6, cy = v ? 3.1 : 1.4;
      H.mod('corps', cx, cy, v ? .22 : .32, a);
      const fx = v ? 1.0 : 1.2, fy = v ? 3.4 : 1.8, fw = v ? 4.6 : 7.0, fh = v ? 2.0 : 2.6;
      DIfiltre(fx, fy, fw, fh, a * re, t, re);
      H.tube(v ? [[-3.0, 2.6], [-2.2, 1.4], [-1.4, 2.5]] : [[-8.8, .4], [-6.2, -1.2], [-3.4, -1.2], [-2.6, .8]], v ? .2 : .26, DISANG, a * re, { mat: 1 });
      H.tube(v ? [[3.1, 4.4], [4.2, 5.3], [-3.4, 5.3], [-3.9, 4.0]] : [[4.6, 2.6], [6.2, 3.6], [-8.6, 3.6], [-9.2, 2.4]], v ? .2 : .26, DISANG, a * re, { mat: 1 });
      D.nom(_('le sang sort, puis revient', 'blood leaves, then returns'), v ? -.8 : -8.0, v ? .4 : -2.5, [v ? -2.2 : -4.8, v ? 1.4 : -1.2], { al: a * re, size: v ? .26 : .38, ...PC });
      H.tube(v ? [[3.5, 1.9], [-1.7, 1.9]] : [[5.2, 0], [-2.8, 0]], v ? .2 : .26, DIEAU, a * iv, { mat: 1 });
      DIcourant(v ? 3.1 : 4.6, v ? -1.3 : -2.2, v ? 1.9 : 0, a * iv, '#ffffff', t, 3);
      D.nom(_('le dialysat, en sens inverse', 'the dialysate, the other way'), v ? .6 : 7.6, v ? -.8 : -1.8, [v ? 1.0 : 1.2, v ? 1.9 : 0], { al: a * iv, size: v ? .26 : .38, ...PF });
      pil(_('des milliers de fibres creuses', 'thousands of hollow fibres'), v ? 0 : -1.6, v ? -2.2 : -2.9, a * re, { size: v ? .28 : .42, ...PG, w: 750 });
      pil(_('l’urée passe là où elle est moins concentrée', 'urea goes where it is less concentrated'), v ? 0 : 2.0, v ? -3.6 : -3.9, a * cc, { size: v ? .26 : .4, ...PM, w: 750 });
    },
    /* what crosses, what stays */
    2(t) {
      const v = D.v, a = app(t, SC[2].t0 + .1, .6), pr = app(t, T.pr - .3, 1.2), se = app(t, T.se - .3, 1.2), ac = app(t, T.ac - .3, 1.0);
      const my = v ? 2.2 : 1.0, w = v ? 4.2 : 9.0, cx = v ? 0 : -1.4, hb = v ? 2.0 : 2.8, db = v ? 1.2 : 1.7;
      H.carte(cx, my + db, w, hb, a, '#fbe3df', .2, 0);
      H.carte(cx, my - db, w, hb, a, '#dfe9fb', .2, 0);
      D.ligne([[cx - w / 2, my], [cx + w / 2, my]], '#8a97ad', .07, a, { tirets: 1 });
      D.big(_('le sang', 'the blood'), v ? cx : cx - w / 2 + 1.4, v ? 4.9 : my + 2.7, v ? .3 : .36, a, { c: '#96170f', w: 700, note: false });
      D.big(_('le dialysat', 'the dialysate'), v ? cx : cx - w / 2 + 1.7, v ? -.9 : my - 2.7, v ? .3 : .36, a, { c: '#1b3f8f', w: 700, note: false });
      for (let i = 0; i < 6; i++) {
        const u = ((t * .3 + i / 6) % 1), x = cx - w / 2 + .6 + (i + .5) * (w - 1.2) / 6;
        D.ball(i % 2 ? DIM : '#e8b94a', x, my + (v ? 1.1 : 1.5) - u * (v ? 2.2 : 3.0), v ? .14 : .19, a * pr, '');
      }
      for (let i = 0; i < 3; i++) {
        const x = cx - w / 2 + 1.2 + i * (w - 2.4) / 2, bb = Math.abs(Math.sin(t * .9 + i));
        D.ball(i === 1 ? '#c4473a' : '#e0a24a', x, my + (v ? .55 : .75) + bb * (v ? .4 : .7), v ? .3 : .46, a * se, '');
      }
      D.nom(_('urée, potassium, phosphate', 'urea, potassium, phosphate'), v ? 0 : -8.8, v ? -1.8 : -2.6, [cx - w / 2 + (v ? 1.0 : 1.4), my - (v ? .6 : .8)], { al: a * pr, size: v ? .26 : .38, ...PM });
      D.nom(_('protéines et globules : trop gros', 'proteins and blood cells: too big'), v ? 0 : 6.4, v ? -3.0 : 3.4, [cx + w / 2 - (v ? 1.2 : 1.4), my + (v ? .8 : 1.2)], { al: a * se, size: v ? .26 : .38, ...PC });
      pil(_('le dialysat n’a pas d’urée, peu de potassium', 'the dialysate has no urea, little potassium'), v ? 0 : -1.4, v ? -4.2 : -3.4, a * ac, { size: v ? .26 : .42, ...PF, w: 750 });
      pil(_('et du bicarbonate pour l’acide', 'and bicarbonate for the acid'), v ? 0 : 8.0, v ? -5.2 : -1.6, a * ac, { size: v ? .26 : .4, ...PG, w: 750 });
    },
    /* taking the extra water out */
    3(t) {
      const v = D.v, a = app(t, SC[3].t0 + .1, .6), ba = app(t, T.ba - .3, 1.2), sc = app(t, T.sc - .3, 1.4), ar = app(t, T.ar - .3, 1.0);
      const fx = v ? 0 : -3.6, fy = v ? 4.4 : 1.6, fw = v ? 4.8 : 7.0, fh = v ? 2.0 : 2.8;
      DIfiltre(fx, fy, fw, fh, a, t, 1);
      const gx = v ? -1.8 : -3.6, gy = fy - fh / 2;
      for (let i = 0; i < 5; i++) {
        const u = ((t * .5 + i / 5) % 1);
        D.ball('#6fa8e8', gx - .5 + (i % 3) * .5, gy - .5 - u * (v ? 1.0 : 1.4), v ? .12 : .16, a * sc * (1 - u), '');
      }
      D.ligne([[gx, gy - .35], [gx, gy - (v ? 1.5 : 1.9)]], DIB, .1, a * sc, { fleche: 1 });
      D.nom(_('la pression pousse l’eau dehors', 'pressure pushes the water out'), v ? 1.0 : 5.0, v ? .4 : -1.2, [gx + .2, gy - (v ? 1.0 : 1.3)], { al: a * sc, size: v ? .26 : .38, ...PF });
      DIbarre(v ? 0 : 5.2, v ? 1.6 : 2.8, v ? 4.8 : 6.4, v ? .62 : .8, a * ba, 1 - .92 * sc, '#4a90e2', _('eau en trop', 'extra water'));
      D.big(_('jusqu’au poids sec', 'down to the dry weight'), v ? 0 : 5.2, v ? 2.4 : 3.8, v ? .26 : .34, a * sc, { c: DIG, w: 600, note: false });
      pil(_('2 à 3 kg d’eau entre deux séances', '2 to 3 kg of water between two sessions'), v ? 0 : -4.4, v ? -2.6 : -2.4, a * ba, { size: v ? .28 : .42, ...PF, w: 750 });
      pil(_('trop vite : la pression chute, les crampes arrivent', 'too fast: pressure falls, cramps arrive'), v ? 0 : 4.6, v ? -3.8 : -3.6, a * ar, { size: v ? .26 : .4, ...PC, w: 750 });
    },
    /* the fistula */
    4(t) {
      const v = D.v, a = app(t, SC[4].t0 + .1, .6), de = app(t, T.de - .3, 1.2), s2 = app(t, T.s2 - .3, 1.0), mi = app(t, T.mi - .3, 1.0);
      DIbras(v ? -.6 : -4.4, v ? 4.6 : 1.6, v ? .9 : 1.25, a, de, t);
      D.nom(_('l’artère', 'the artery'), v ? -2.6 : -10.4, v ? 6.8 : 3.2, [v ? -2.4 : -6.6, v ? 5.4 : 2.7], { al: a, size: v ? .26 : .38, ...PC });
      D.nom(_('la veine, épaissie', 'the vein, thickened'), v ? 2.2 : 1.6, v ? 6.8 : 3.4, [v ? 1.0 : -1.6, v ? 4.6 : 1.3], { al: a * de, size: v ? .26 : .38, ...PF });
      D.nom(_('les deux aiguilles', 'the two needles'), v ? 1.8 : 2.0, v ? 1.8 : -1.6, [v ? .6 : -2.4, v ? 2.8 : -.6], { al: a * s2, size: v ? .26 : .38, ...PG });
      pil(_('plusieurs mois avant d’être prête', 'several months before it is ready'), v ? 0 : -5.0, v ? -1.0 : -2.4, a * s2, { size: v ? .28 : .42, ...PJ, w: 750 });
      pil(_('presque un demi-litre de sang par minute', 'almost half a litre of blood a minute'), v ? 0 : 5.6, v ? -2.2 : 1.6, a * mi, { size: v ? .26 : .42, ...PC, w: 750 });
      pil(_('une veine ordinaire ne tiendrait pas', 'an ordinary vein would not hold'), v ? 0 : 5.6, v ? -3.4 : .2, a * mi, { size: v ? .26 : .4, ...PG, w: 750 });
    },
    /* twelve hours against a hundred and sixty-eight */
    5(t) {
      const v = D.v, a = app(t, SC[5].t0 + .1, .6), rn = app(t, T.rn - .3, 1.4), md = app(t, T.md - .3, 1.2), bo = app(t, T.bo - .3, 1.0);
      const G = D.graphe({ x: v ? 0 : -3.0, y: v ? 3.8 : .6, w: v ? 9.6 : 11.0, h: v ? 4.2 : 5.2, xmin: 0, xmax: 7, ymin: 0, ymax: 34,
        xs: [1, 3, 5, 7], ys: [10, 20, 30], size: v ? .28 : .34, xt: _('jours', 'days'), yt: v ? '' : _('urée dans le sang, en mmol/L', 'urea in the blood, in mmol/L') });
      G.axes(a);
      const P = [], SEA = [[.5, .67], [2.5, .67], [4.5, .67]];
      let u = 10;
      for (let d = 0; d <= 7; d += .02) {
        const dans = SEA.some(([d0, dur]) => d >= d0 && d < d0 + dur);
        u = dans ? 6 + (u - 6) * Math.exp(-2.0 * .02) : u + 7 * .02;
        P.push([d, u]);
      }
      G.trace(P, DIM, 7 * Math.min(1, rn), a * rn, { w: .13 });
      SEA.forEach(([d0, dur]) => { if (rn > .3) D.ligne([G.P(d0, 1.2), G.P(d0 + dur, 1.2)], DIB, .18, a * rn); });
      D.big(_('3 séances', '3 sessions'), ...G.P(2.9, 3.4), v ? .26 : .32, a * rn, { c: '#1b3f8f', w: 700, note: false });
      pil(_('12 heures par semaine, contre 168', '12 hours a week, against 168'), v ? 0 : 7.2, v ? -1.0 : 1.8, a * rn, { size: v ? .28 : .42, ...PM, w: 750 });
      pil(_('ni EPO ni vitamine D : en médicaments', 'no EPO, no vitamin D: as medicines'), v ? 0 : 7.2, v ? -2.2 : .2, a * md, { size: v ? .26 : .4, ...PJ, w: 750 });
      pil(_('surveiller le potassium et ce qu’on boit', 'watch potassium and what you drink'), v ? 0 : 7.2, v ? -3.4 : -1.4, a * bo, { size: v ? .26 : .4, ...PG, w: 750 });
    },
    /* the transplant */
    6(t) {
      const v = D.v, a = app(t, SC[6].t0 + .1, .6), pl = app(t, T.pl - .3, 1.2), fo = app(t, T.fo - .3, 1.2), an = app(t, T.an - .3, 1.0);
      const cx = v ? -2.2 : -7.6, cy = v ? 3.4 : .8;
      H.mod('corps', cx, cy, v ? .3 : .42, a);
      H.mod('rein_coupe', cx + (v ? .8 : 1.1), cy + (v ? .4 : .5), v ? .26 : .36, a * .55);
      H.mod('rein_coupe', cx - (v ? .1 : .1), cy - (v ? .9 : 1.3), v ? .34 : .46, a * pl);
      D.nom(_('le rein greffé, dans le bas du ventre', 'the new kidney, low in the belly'), v ? 2.0 : -1.0, v ? 1.4 : -2.6, [cx + (v ? .1 : .2), cy - (v ? .9 : 1.3)], { al: a * pl, size: v ? .26 : .38, ...PV });
      D.nom(_('les anciens restent en place', 'the old ones stay in place'), v ? 1.8 : -1.6, v ? 6.8 : 3.2, [cx + (v ? .8 : 1.1), cy + (v ? .4 : .5)], { al: a * pl, size: v ? .26 : .38, ...PG });
      pil(_('antirejet, tant que le rein fonctionne', 'anti-rejection, as long as it works'), v ? 0 : 6.6, v ? -1.2 : 2.2, a * fo, { size: v ? .28 : .42, ...PM, w: 750 });
      pil(_('donneur vivant : 15 à 20 ans', 'living donor: 15 to 20 years'), v ? 0 : 6.6, v ? -2.4 : .6, a * an, { size: v ? .26 : .42, ...PV, w: 750 });
      pil(_('donneur décédé : 8 à 12 ans', 'deceased donor: 8 to 12 years'), v ? 0 : 6.6, v ? -3.6 : -1.0, a * an, { size: v ? .26 : .42, ...PF, w: 750 });
    },
    bilan(t) {
      const v = D.v, a = app(t, SC.bilan.t0 + .1, .6), K = [app(t, SC.bilan.t0 + .2, 1.0), app(t, T.b2 - .4, 1.0), app(t, T.b3 - .4, 1.0)];
      const P = v ? [[0, 3.5], [0, -.3], [0, -4.0]] : [[-7.8, 0], [0, 0], [7.8, 0]];
      const CW = v ? 10.6 : 7.4, CH = v ? 3.2 : 7.4;
      P.forEach(([x, y], i) => H.carte(x, y, CW, CH, a * K[i], '#f3f6fd', .4, 0));
      const [x0, y0] = P[0];
      DIbarre(x0 - (v ? 2.8 : 0), y0 + (v ? .2 : 2.4), v ? 3.0 : 4.6, v ? .6 : .8, a * K[0], .35, DIM, '35 %');
      D.pill(_('inscrits comme donneurs|en Ontario', 'registered as donors|in Ontario'), x0 + (v ? 1.7 : 0), y0 + (v ? .4 : .2), { al: a * K[0], size: v ? .24 : .34, ...PM });
      D.pill(_('environ 1 000 attendent un rein', 'about 1,000 are waiting for a kidney'), x0 + (v ? 1.7 : 0), y0 - (v ? .8 : 2.2), { al: a * K[0], size: v ? .22 : .32, ...PG });
      const [x1, y1] = P[1];
      H.mod('rein_coupe', x1 - (v ? 3.0 : 0), y1 + (v ? .2 : 2.2), v ? .3 : .46, a * K[1]);
      D.pill(_('l’attente médiane dépasse 4 ans', 'the median wait is over 4 years'), x1 + (v ? 1.5 : 0), y1 + (v ? .4 : .2), { al: a * K[1], size: v ? .22 : .32, ...PF });
      D.pill(_('s’inscrire prend 2 minutes', 'registering takes 2 minutes'), x1 + (v ? 1.5 : 0), y1 - (v ? .8 : 2.2), { al: a * K[1], size: v ? .24 : .34, ...PV });
      const [x2, y2] = P[2];
      DIfiltre(x2 - (v ? 2.9 : 0), y2 + (v ? .2 : 2.3), v ? 2.6 : 4.4, v ? 1.4 : 2.2, a * K[2], t, 1);
      D.pill(_('la machine fait une tâche', 'the machine does one job'), x2 + (v ? 1.7 : 0), y2 + (v ? .4 : -.6), { al: a * K[2], size: v ? .24 : .34, ...PG });
      D.pill(_('le rein en faisait une dizaine', 'the kidney did about ten'), x2 + (v ? 1.7 : 0), y2 - (v ? .8 : 2.4), { al: a * K[2], size: v ? .24 : .34, ...PC });
    }
  };
}
