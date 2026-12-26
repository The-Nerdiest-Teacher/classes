H.charge('foie_org rein_coupe cerveau_coupe');
const FOR = '#b14a2e', FOB = '#2c7fd8', FOV = '#157a45', FOM = '#8a4fe0', FOJ = '#c98f2a', FON = '#2b3550', FOT = '#0a7d73', FOG = '#6b7490';
/* the liver, with a glow when it is working */
function FOfoie(x, y, s, al, k = 0, t = 0) {
  if (al < .02) return [x, y];
  if (k > .04) H.halo(x, y, (1.7 + .1 * Math.sin(t * 2.4)) * s, FOR, .3 * k * al);
  H.mod('foie_org', x, y, s, al);
  return [x, y];
}
/* a coil of intestine, drawn by hand */
function FOintestin(x, y, s, al, k = 0) {
  if (al < .02) return;
  const P = [];
  for (let i = 0; i <= 60; i++) { const u = i / 60, a = u * 9.4; P.push([x + (1 - .35 * u) * s * Math.cos(a) * 1.25, y + (1 - .35 * u) * s * Math.sin(a) * .8]); }
  D.ligne(P, '#e3a48f', .42 * s, al);
  D.ligne(P, '#f6cfc2', .26 * s, al * .95);
  if (k > .04) H.halo(x, y, 1.5 * s, FOJ, .25 * k * al);
}
/* a molecule: a ball with its name under it */
function FOmol(txt, x, y, r, al, c, size = .3) {
  if (al < .02) return;
  D.ball(c, x, y, r, al, '');
  if (txt) D.big(txt, x, y - r - size * .9, size, al, { c: '#4a5468', w: 700, note: false });
}
/* the gallbladder: a small green sac */
function FOvesicule(x, y, s, al, k = 0) {
  if (al < .02) return;
  const O = []; for (let i = 0; i <= 26; i++) { const a = i / 26 * 6.2832; O.push([x + Math.cos(a) * .42 * s, y + Math.sin(a) * .62 * s - (Math.cos(a) > 0 ? 0 : 0)]); }
  D.ligne(O, '#3f7f52', .07 * s, al, { ferme: 1, plein: k > .5 ? '#9fd6a8' : '#6fbf86' });
  D.ligne([[x, y - .62 * s], [x + .5 * s, y - 1.1 * s]], '#3f7f52', .1 * s, al);
}
/* a bar that fills. frac from 0 to 1 */
function FObarre(x, y, w, h, al, frac, c = FOJ, txt = '') {
  if (al < .02) return;
  H.carte(x, y, w, h, al, '#e7ebf4', .12, 0);
  const f = cl(frac, 0, 1);
  if (f > .004) H.carte(x - w / 2 + w * f / 2 + .04, y, Math.max(.08, w * f - .08), h - .12, al, c, .1, 0);
  if (txt) {
    const dedans = w * f > txt.length * h * .42 + .3;
    D.big(txt, dedans ? x - w / 2 + w * f / 2 : x - w / 2 + w * f + h * txt.length * .3 + .3, y, h * .62, al, { c: dedans ? '#ffffff' : '#5c6782', w: 700, note: false });
  }
}
const PLANCHES = { usine: H.planche(() => {
  const a = 1;
  FOfoie(-4.6, 1.2, 1.5, a, .5, 0);
  FOintestin(-4.2, -2.4, 1.2, a, .4);
  D.ligne([[-4.2, -1.1], [-4.4, .1]], '#7a5bb5', .34, a);
  FOvesicule(-1.8, .2, 1.1, a, .8);
  D.ligne([[-1.3, -.5], [-.2, -1.6], [1.6, -2.1]], '#3f7f52', .16, a);
  H.mod('rein_coupe', 5.6, 1.0, .9, a);
  D.ligne([[-2.4, 2.2], [1.4, 2.6], [4.4, 2.0]], '#cf5b48', .26, a);
  D.ligne([[5.4, -.6], [5.6, -2.4]], '#d8c56a', .18, a);
}) };

function creerFilm({ at, SC, _, LG }) {
  const T = {
    co: at(0, 0, 'corps'), it: at(0, 1, 'intestin'), re: at(0, 2, 'reste'),
    gy: at(1, 0, 'glycogene'), ce: at(1, 1, 'cerveau'), ma: at(1, 2, 'matin'),
    al: at(2, 0, 'albumine'), cg: at(2, 1, 'coagulation'), fa: at(2, 2, 'facilement'),
    am: at(3, 0, 'ammoniac'), ur: at(3, 1, 'urine'), te: at(3, 2, 'tete'),
    go: at(4, 0, 'gouttelettes'), i2: at(4, 1, 'intestin'), ja: at(4, 2, 'jaunit'),
    ac: at(5, 0, 'acetaldehyde'), he: at(5, 1, 'heures'), so: at(5, 2, 'souffle'),
    at2: at(6, 0, 'attaque'), dp: at(6, 1, 'depassee'), ad: at(6, 2, 'accident'),
    b1: at('bilan', 0, 'usine'), b2: at('bilan', 1, 'cicatrice'), b3: at('bilan', 2, 'lache')
  };
  const pil = (s, x, y, al, o = {}) => D.pill(s, x, y, { al, size: .42, ...o });
  const PC = { bg: '#ffd9cf', fg: '#8c2614' }, PF = { bg: '#d6e4ff', fg: '#1b3f8f' }, PV = { bg: '#d5f2e1', fg: '#0a5a33' }, PM = { bg: '#e7ddff', fg: '#4b2a9e' }, PJ = { bg: '#ffe7bf', fg: '#7a4500' }, PG = { bg: '#e7ebf4', fg: '#3a4664' }, PT = { bg: '#d2f0ee', fg: '#0a5a54' };

  return {
    /* the plant at the crossroads */
    0(t) {
      const v = D.v, a = app(t, SC[0].t0 + .1, .6), co = app(t, T.co - .3, 1.0), it = app(t, T.it - .3, 1.2), re = app(t, T.re - .3, 1.0);
      const fx = v ? -1.0 : -5.0, fy = v ? 3.2 : 1.4;
      FOfoie(fx, fy, v ? 1.0 : 1.5, a, it * .6, t);
      FOintestin(v ? -1.4 : -4.6, v ? -.4 : -2.4, v ? .8 : 1.2, a * it, it);
      D.ligne(v ? [[-1.4, .8], [-1.2, 1.9]] : [[-4.6, -1.1], [-4.8, .2]], '#7a5bb5', v ? .26 : .34, a * it, { fleche: 1 });
      D.nom(_('la veine porte', 'the portal vein'), v ? 2.2 : -8.6, v ? .6 : -.6, [v ? -1.3 : -4.7, v ? 1.2 : -.6], { al: a * it, size: v ? .26 : .38, ...PM });
      D.ligne(v ? [[0, 4.4], [2.2, 4.8]] : [[-3.0, 2.6], [1.6, 3.0]], '#cf5b48', v ? .2 : .26, a * re, { fleche: 1 });
      D.nom(_('vers le reste du corps', 'to the rest of the body'), v ? 2.6 : 5.2, v ? 5.4 : 3.4, [v ? 2.2 : 1.6, v ? 4.8 : 3.0], { al: a * re, size: v ? .26 : .38, ...PC });
      pil(_('environ 1,5 kg : le plus gros organe interne', 'about 1.5 kg: the largest internal organ'), v ? 0 : 4.0, v ? -2.4 : 1.0, a * co, { size: v ? .28 : .42, ...PJ, w: 750 });
      pil(_('les trois quarts de son sang viennent de l’intestin', 'three quarters of its blood comes from the intestine'), v ? 0 : 4.0, v ? -3.6 : -.4, a * it, { size: v ? .26 : .4, ...PM, w: 750 });
      pil(_('tout ce que tu avales passe par lui', 'everything you swallow passes through it'), v ? 0 : 4.0, v ? -4.8 : -1.8, a * re, { size: v ? .28 : .42, ...PG, w: 750 });
    },
    /* sugar, put in reserve */
    1(t) {
      const v = D.v, a = app(t, SC[1].t0 + .1, .6), gy = app(t, T.gy - .3, 1.2), ce = app(t, T.ce - .3, 1.2), ma = app(t, T.ma - .3, 1.0);
      FOfoie(v ? -2.6 : -8.2, v ? 3.6 : 1.4, v ? .72 : 1.1, a, gy, t);
      const bx = v ? 1.2 : -1.0, by = v ? 3.6 : 2.2;
      FObarre(bx, by, v ? 4.0 : 6.4, v ? .6 : .8, a * gy, cl(gy - .35 * ma), FOJ, '100 g');
      D.big(_('glycogène', 'glycogen'), bx, by + (v ? .8 : 1.0), v ? .26 : .36, a * gy, { c: FOG, w: 600, note: false });
      for (let i = 0; i < 5; i++) {
        const u = ((t * .25 + i / 5) % 1);
        FOmol('', (v ? -2.0 : -6.0) + u * (v ? 4.6 : 9.0), (v ? 1.2 : -1.0) + Math.sin(u * 3.14) * (v ? .5 : .8), v ? .14 : .18, a * ce * Math.min(1, u * 5, (1 - u) * 5), FOJ);
      }
      H.mod('cerveau_coupe', v ? 2.8 : 5.2, v ? .6 : -1.2, v ? .46 : .66, a * ce);
      D.nom(_('le glucose part au cerveau', 'the glucose leaves for the brain'), v ? 0 : 9.0, v ? -.8 : -2.6, [v ? 2.6 : 4.4, v ? 1.0 : -.8], { al: a * ce, size: v ? .26 : .38, ...PF });
      pil(_('après le repas, il range le surplus', 'after the meal it files the surplus away'), v ? 0 : -3.0, v ? -2.6 : -2.6, a * gy, { size: v ? .28 : .42, ...PJ, w: 750 });
      pil(_('la nuit, il tient ta glycémie jusqu’au matin', 'at night it holds your blood sugar until morning'), v ? 0 : -3.0, v ? -3.8 : -3.6, a * ma, { size: v ? .26 : .4, ...PG, w: 750 });
    },
    /* the proteins of the blood */
    2(t) {
      const v = D.v, a = app(t, SC[2].t0 + .1, .6), al2 = app(t, T.al - .3, 1.2), cg = app(t, T.cg - .3, 1.2), fa = app(t, T.fa - .3, 1.0);
      FOfoie(v ? -2.6 : -8.2, v ? 3.4 : 1.0, v ? .72 : 1.1, a, .5, t);
      const tx = v ? 1.6 : 1.0, ty = v ? 4.2 : 2.6;
      H.tube([[tx - (v ? 2.0 : 5.0), ty], [tx + (v ? 2.0 : 5.0), ty]], v ? .8 : 1.1, ['#e0a098', '#f7cdc7', '#fdeeec'], a * al2, { mat: 1, bout: 'butt', plat: 1 });
      for (let i = 0; i < 4; i++) FOmol('', tx - (v ? 1.4 : 3.6) + i * (v ? .9 : 2.4), ty, v ? .18 : .24, a * al2, '#e8b94a');
      D.nom(_('albumine : elle retient l’eau', 'albumin: it holds the water'), v ? 0 : 1.0, v ? 1.6 : .4, [tx, ty], { al: a * al2, size: v ? .26 : .38, ...PJ });
      const wx = v ? 1.8 : 6.6, wy = v ? -1.0 : -2.0;
      H.carte(wx, wy, v ? 3.0 : 4.2, v ? 1.2 : 1.6, a * cg, '#f8ddd0', .3, 0);
      for (let i = 0; i < 6; i++) { const q = i / 5; D.ligne([[wx - (v ? 1.0 : 1.4) + q * (v ? 2.0 : 2.8), wy - (v ? .3 : .4)], [wx - (v ? .9 : 1.2) + q * (v ? 2.0 : 2.8), wy + (v ? .4 : .5)]], '#c4473a', .08, a * cg); }
      D.nom(_('facteurs de coagulation', 'clotting factors'), v ? -1.4 : 10.0, v ? -2.6 : -.6, [wx, wy], { al: a * cg, size: v ? .26 : .38, ...PC });
      D.ligne([[v ? -2.0 : -6.8, v ? 2.6 : .2], [wx - (v ? 1.2 : 2.2), wy + (v ? .6 : .8)]], '#cf5b48', .08, a * cg, { fleche: 1, tirets: 1 });
      pil(_('foie malade : jambes enflées, bleus faciles', 'sick liver: swollen legs, easy bruises'), v ? 0 : -3.6, v ? -3.6 : -3.4, a * fa, { size: v ? .28 : .42, ...PG, w: 750 });
    },
    /* ammonia becomes urea */
    3(t) {
      const v = D.v, a = app(t, SC[3].t0 + .1, .6), am = app(t, T.am - .3, 1.2), ur = app(t, T.ur - .3, 1.2), te = app(t, T.te - .3, 1.0);
      const fx = v ? -.6 : -2.6, fy = v ? 3.4 : 1.4;
      FOfoie(fx, fy, v ? .72 : 1.1, a, ur, t);
      FOmol(_('ammoniac', 'ammonia'), v ? -3.6 : -9.0, v ? 3.4 : 1.6, v ? .3 : .4, a * am, '#8a4fe0', v ? .26 : .34);
      D.ligne([[v ? -3.1 : -8.4, v ? 3.4 : 1.6], [fx - (v ? 1.0 : 1.5), fy]], FOM, .08, a * am, { fleche: 1 });
      FOmol(_('urée', 'urea'), v ? 2.4 : 3.4, v ? 3.4 : 1.6, v ? .3 : .4, a * ur, '#2c7fd8', v ? .26 : .34);
      D.ligne([[fx + (v ? 1.0 : 1.6), fy], [v ? 1.9 : 2.8, v ? 3.4 : 1.6]], FOB, .08, a * ur, { fleche: 1 });
      H.mod('rein_coupe', v ? 3.6 : 8.0, v ? .8 : -.4, v ? .5 : .74, a * ur);
      D.ligne([[v ? 2.7 : 4.0, v ? 3.0 : 1.2], [v ? 3.3 : 7.2, v ? 1.8 : .8]], FOB, .08, a * ur, { fleche: 1 });
      D.nom(_('les reins l’évacuent', 'the kidneys carry it out'), v ? 0 : 10.4, v ? -.6 : -2.6, [v ? 3.6 : 8.0, v ? .4 : -1.0], { al: a * ur, size: v ? .26 : .38, ...PF });
      pil(_('l’ammoniac est toxique pour le cerveau', 'ammonia is toxic to the brain'), v ? 0 : -3.4, v ? -2.4 : -2.4, a * am, { size: v ? .28 : .42, ...PM, w: 750 });
      pil(_('l’urée, elle, ne fait de mal à personne', 'urea harms nobody'), v ? 0 : -3.4, v ? -3.6 : -3.4, a * te, { size: v ? .26 : .4, ...PG, w: 750 });
    },
    /* bile */
    4(t) {
      const v = D.v, a = app(t, SC[4].t0 + .1, .6), go = app(t, T.go - .3, 1.2), i2 = app(t, T.i2 - .3, 1.2), ja = app(t, T.ja - .3, 1.0);
      const fx = v ? -2.4 : -8.0, fy = v ? 4.0 : 1.6;
      FOfoie(fx, fy, v ? .68 : 1.0, a, .4, t);
      FOvesicule(fx + (v ? 1.9 : 2.8), fy - (v ? 1.2 : 1.6), v ? .9 : 1.3, a * go, i2);
      D.nom(_('vésicule biliaire', 'gallbladder'), v ? 2.4 : -3.0, v ? 4.2 : 3.0, [fx + (v ? 1.9 : 2.8), fy - (v ? 1.2 : 1.6)], { al: a * go, size: v ? .26 : .38, ...PV });
      const gx = v ? 1.8 : 5.4, gy = v ? 1.6 : .4;
      D.ligne([[fx + (v ? 2.2 : 3.2), fy - (v ? 2.0 : 2.6)], [v ? -.4 : .2, v ? 1.2 : -.8], [gx - (v ? 1.3 : 2.0), gy - (v ? .2 : .3)]], '#3f7f52', .1, a * i2, { fleche: 1 });
      FOintestin(gx, gy, v ? .9 : 1.3, a * i2, .3);
      if (go > .05) { D.ball('#f0c457', gx, gy, (v ? .5 : .7) * (1 - .55 * i2), a * go, ''); }
      for (let i = 0; i < 7; i++) { const q = i / 6; D.ball('#f0c457', gx + (v ? .55 : .85) * Math.cos(q * 6.2832 + t), gy + (v ? .4 : .55) * Math.sin(q * 6.2832 + t * .8), v ? .13 : .18, a * i2, ''); }
      D.nom(_('les graisses, coupées en gouttelettes', 'fat, cut into droplets'), v ? 0 : 9.0, v ? -.6 : 2.6, [gx + (v ? .3 : .6), gy + (v ? .5 : .7)], { al: a * i2, size: v ? .26 : .38, ...PJ });
      pil(_('la bile vient du cholestérol', 'bile comes from cholesterol'), v ? 0 : -3.2, v ? -2.4 : -2.2, a * go, { size: v ? .28 : .42, ...PV, w: 750 });
      pil(_('la bilirubine s’accumule : la peau jaunit', 'bilirubin builds up: the skin turns yellow'), v ? 0 : -3.2, v ? -3.6 : -3.4, a * ja, { size: v ? .26 : .4, ...PJ, w: 750 });
    },
    /* alcohol, at a fixed speed */
    5(t) {
      const v = D.v, a = app(t, SC[5].t0 + .1, .6), ac = app(t, T.ac - .3, 1.2), he = app(t, T.he - .3, 1.2), so = app(t, T.so - .3, 1.0);
      const y0 = v ? 4.6 : 3.4;
      FOmol(_('alcool', 'alcohol'), v ? -3.4 : -9.6, y0, v ? .3 : .4, a, '#9aa6c2', v ? .24 : .34);
      FOmol(_('acétaldéhyde', 'acetaldehyde'), v ? -.2 : -4.2, y0, v ? .3 : .4, a * ac, '#d8472e', v ? .24 : .34);
      FOmol(_('acétate', 'acetate'), v ? 3.0 : 1.2, y0, v ? .3 : .4, a * ac, FOV, v ? .24 : .34);
      D.ligne([[(v ? -3.0 : -9.1), y0], [(v ? -.6 : -4.8), y0]], FON, .07, a * ac, { fleche: 1 });
      D.ligne([[(v ? .2 : -3.7), y0], [(v ? 2.6 : .6), y0]], FON, .07, a * ac, { fleche: 1 });
      D.big('ADH', v ? -1.8 : -6.9, y0 + (v ? .5 : .55), v ? .24 : .32, a * ac, { c: FOG, w: 700, note: false });
      D.big('ALDH', v ? 1.4 : -1.5, y0 + (v ? .5 : .55), v ? .24 : .32, a * ac, { c: FOG, w: 700, note: false });
      const G = D.graphe({ x: v ? 0 : 6.0, y: v ? 1.5 : -.6, w: v ? 9.2 : 9.4, h: v ? 4.0 : 4.6, xmin: 0, xmax: 8, ymin: 0, ymax: .1, xs: [0, 4, 8], ys: [.05, .1], size: v ? .28 : .34, xt: _('heures', 'hours'), yt: v ? '' : _('alcoolémie, en %', 'blood alcohol, in %') });
      G.axes(a * he);
      G.trace(x => Math.max(0, .064 - .0167 * x), '#b14a2e', 8 * Math.min(1, he), a * he, { w: .14 });
      D.big(_('deux consommations', 'two standard drinks'), ...G.P(3.4, .082), v ? .26 : .32, a * he, { c: '#8c2614', w: 700, note: false });
      pil(_('environ 7 g par heure, toujours', 'about 7 g an hour, always'), v ? 0 : -6.2, v ? -2.4 : .4, a * he, { size: v ? .28 : .42, ...PC, w: 750 });
      pil(_('ni café, ni douche froide, ni sport', 'no coffee, no cold shower, no exercise'), v ? 0 : -6.2, v ? -3.6 : -1.0, a * so, { size: v ? .26 : .4, ...PG, w: 750 });
      pil(_('moins de un dixième part par le souffle', 'less than a tenth leaves in the breath'), v ? 0 : -6.2, v ? -4.8 : -2.4, a * so, { size: v ? .26 : .4, ...PF, w: 750 });
    },
    /* medicines, and the limit */
    6(t) {
      const v = D.v, a = app(t, SC[6].t0 + .1, .6), at2 = app(t, T.at2 - .3, 1.2), dp = app(t, T.dp - .3, 1.2), ad = app(t, T.ad - .3, 1.0);
      const px = v ? -2.6 : -8.6, py = v ? 4.4 : 2.4;
      H.carte(px, py, v ? 1.3 : 1.7, v ? .7 : .9, a, '#ffffff', .3, 0);
      D.big(_('comprimé', 'tablet'), px, py - (v ? .8 : 1.0), v ? .24 : .32, a, { c: FOG, w: 600, note: false });
      D.ligne([[px + (v ? .8 : 1.0), py], [v ? -.2 : -4.4, v ? 5.0 : 3.2]], FOV, v ? .22 : .3, a * at2, { fleche: 1 });
      D.big(_('chemin sûr', 'the safe path'), v ? 1.8 : -1.8, v ? 5.2 : 3.4, v ? .26 : .36, a * at2, { c: '#0a5a33', w: 700, note: false });
      D.ligne([[px + (v ? .8 : 1.0), py - (v ? .2 : .3)], [v ? -.2 : -4.4, v ? 3.2 : 1.0]], '#d8472e', v ? .09 : .12, a * at2, { fleche: 1 });
      FOmol(_('molécule toxique', 'toxic molecule'), v ? .8 : -2.6, v ? 3.2 : 1.0, v ? .26 : .34, a * at2, '#d8472e', v ? .24 : .32);
      const bx = v ? .4 : 4.6, by = v ? 1.0 : -.6;
      FObarre(bx, by, v ? 4.6 : 6.6, v ? .66 : .86, a * dp, 1 - .85 * dp, FOV, _('glutathion', 'glutathione'));
      D.big(_('la réserve qui neutralise', 'the reserve that neutralizes'), bx, by + (v ? .9 : 1.1), v ? .26 : .34, a * dp, { c: FOG, w: 600, note: false });
      pil(_('au-delà de 4 g par jour, la réserve est dépassée', 'past 4 g a day the reserve is overrun'), v ? 0 : 4.6, v ? -1.6 : -2.2, a * dp, { size: v ? .28 : .42, ...PC, w: 750 });
      pil(_('deux produits à la fois : l’accident classique', 'two products at once: the classic accident'), v ? 0 : 4.6, v ? -2.8 : -3.4, a * ad, { size: v ? .26 : .4, ...PG, w: 750 });
    },
    bilan(t) {
      const v = D.v, a = app(t, SC.bilan.t0 + .1, .6), K = [app(t, SC.bilan.t0 + .2, 1.0), app(t, T.b2 - .4, 1.0), app(t, T.b3 - .4, 1.0)];
      const P = v ? [[0, 3.5], [0, -.3], [0, -4.0]] : [[-7.8, 0], [0, 0], [7.8, 0]];
      const CW = v ? 10.6 : 7.4, CH = v ? 3.2 : 7.4;
      P.forEach(([x, y], i) => H.carte(x, y, CW, CH, a * K[i], '#f3f6fd', .4, 0));
      const [x0, y0] = P[0];
      FOfoie(x0 - (v ? 3.2 : 0), y0 + (v ? .2 : 2.2), v ? .5 : .76, a * K[0], .5, t);
      pil(_('sucre, protéines, urée, bile, alcool', 'sugar, proteins, urea, bile, alcohol'), x0 + (v ? 1.6 : 0), y0 + (v ? .5 : -1.4), a * K[0], { size: v ? .24 : .34, ...PJ });
      pil(_('tout passe par la même usine', 'it all passes through one plant'), x0 + (v ? 1.6 : 0), y0 - (v ? .7 : 2.5), a * K[0], { size: v ? .24 : .34, ...PG });
      const [x1, y1] = P[1];
      FObarre(x1 - (v ? 3.0 : 0), y1 + (v ? .2 : 2.2), v ? 2.6 : 4.4, v ? .6 : .8, a * K[1], .7, FOR, '70 %');
      pil(_('on peut en enlever 70 % : il repousse', '70 % can be removed: it grows back'), x1 + (v ? 1.5 : 0), y1 + (v ? .5 : -.2), a * K[1], { size: v ? .24 : .34, ...PV });
      pil(_('mais la cicatrice, elle, reste', 'but the scar stays'), x1 + (v ? 1.5 : 0), y1 - (v ? .7 : 1.4), a * K[1], { size: v ? .24 : .34, ...PC });
      const [x2, y2] = P[2];
      FOintestin(x2 - (v ? 3.2 : 0), y2 + (v ? .2 : 2.2), v ? .5 : .8, a * K[2], .3);
      pil(_('il travaille pendant que tu dors', 'it works while you sleep'), x2 + (v ? 1.6 : 0), y2 + (v ? .5 : -1.2), a * K[2], { size: v ? .24 : .34, ...PT });
      pil(_('on le remarque quand il lâche', 'it gets noticed when it fails'), x2 + (v ? 1.6 : 0), y2 - (v ? .7 : 2.4), a * K[2], { size: v ? .24 : .34, ...PG });
    }
  };
}
