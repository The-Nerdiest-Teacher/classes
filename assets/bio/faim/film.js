H.charge('cerveau_coupe neurone_n');
const FAO = '#e08a2e', FAB = '#2c7fd8', FAV = '#157a45', FAM = '#8a4fe0', FAR = '#d8472e', FAN = '#2b3550', FAT = '#0a7d73';
const FACHAIR = ['#c98a78', '#edb49e', '#f9ded3'];
/* where the hypothalamus sits inside the picture of the cut brain, in picture units */
const FAHYPO = [-.29, -.37];
/* the cut brain; k = how much the hypothalamus is lit */
function FAtete(x, y, s, al, k = 0, t = 0) {
  const b = x + FAHYPO[0] * s, c = y + FAHYPO[1] * s;
  if (al < .02) return [b, c];
  if (k > .03) H.halo(b, c, .52 * s * (1 + .08 * Math.sin(t * 3.2)), FAO, .5 * k * al);
  H.mod('cerveau_coupe', x, y, s, al);
  if (k > .03) H.halo(b, c, .34 * s, FAO, .45 * k * al);
  return [b, c];
}
/* the stomach, seen from the front. plein = 0 empty, 1 full. Returns [top, pylorus] */
const FASAC = [[-.30, 1.18], [.34, .98], [.54, .42], [.60, -.14], [.74, -.62], [.54, -1.02], [-.04, -1.22], [-.62, -1.00], [-.92, -.44], [-.96, .26], [-.76, .84]];
function FAestomac(x, y, s, plein = 0, al = 1, o = {}) {
  const haut = [x - .30 * s, y + 1.18 * s], pyl = [x + .82 * s, y - .92 * s];
  if (al < .02) return [haut, pyl];
  const g = 1 + .055 * plein;                                     /* the bag swells a little when it fills */
  const P = FASAC.map(([a, b]) => [x + a * s * g, y + b * s * g]);
  H.tube([[x - .36 * s, y + 2.2 * s], [x - .30 * s, y + 1.0 * s]], .30 * s, FACHAIR, al, { mat: 1, bout: 'butt' });
  H.tube([[x + .50 * s, y - .98 * s], [x + .98 * s, y - 1.10 * s], [x + 1.25 * s, y - 1.55 * s]], .26 * s, FACHAIR, al, { mat: 1, bout: 'butt' });
  D.ligne(P, '#c07e6c', .10 * s, al, { ferme: 1, plein: '#f6d8cd' });
  for (let i = 0; i < 7; i++) {                                   /* the folds of the wall */
    const u = i / 6, yy = y + (.9 - 1.9 * u) * s * g, w = (.62 + .34 * Math.sin(u * 3.1)) * s * g;
    D.ligne([[x - w * .9, yy], [x - w * .2, yy + .12 * s], [x + w * .55, yy - .04 * s]], '#e9b7a8', .055 * s, al * .75);
  }
  const n = Math.round(plein * 14);
  for (let i = 0; i < n; i++) {
    const a = i * 2.399, r = (.28 + .52 * ((i * 7) % 11) / 11) * s * g;
    D.ball(i % 3 ? '#b4762f' : '#8f5f2a', x + Math.cos(a) * r * .9 - .05 * s, y - .25 * s + Math.sin(a) * r, .16 * s, al, '');
  }
  if (o.etire > .02) H.halo(x, y, 1.35 * s, FAV, .30 * o.etire * al);
  return [haut, pyl];
}
/* the small intestine, a coil. Returns the point where it starts */
function FAintestin(x, y, s, al = 1, o = {}) {
  if (al < .02) return [x, y];
  const P = []; for (let i = 0; i <= 46; i++) { const u = i / 46; P.push([x + Math.sin(u * Math.PI * 3.1) * 1.15 * s, y + (1.0 - 2.1 * u) * s]); }
  H.tube(P, .34 * s, FACHAIR, al, { mat: 1, bout: 'butt' });
  if (o.actif > .02) for (let i = 0; i < 5; i++) { const u = ((o.t || 0) * .2 + i / 5) % 1, q = H.sur(H.fil(P), u); H.halo(q[0], q[1], .30 * s, FAV, .35 * o.actif * al); }
  return [P[0][0], P[0][1]];
}
/* a patch of fat cells; k = how full the drops are */
function FAgras(x, y, s, al = 1, k = 1, n = 5) {
  if (al < .02) return;
  const D5 = [[-1.0, .25], [0, .5], [1.0, .2], [-.55, -.55], [.55, -.6]];
  for (let i = 0; i < Math.min(n, 5); i++) {
    const cx = x + D5[i][0] * s, cy = y + D5[i][1] * s;
    H.disque(cx, cy, .46 * s, '#f6e7c0', al);
    H.disque(cx, cy, (.14 + .30 * k) * s, '#f0cc72', al);
    H.disque(cx + .30 * s, cy + .28 * s, .09 * s, '#c9b78a', al);
    D.ligne([[cx - .46 * s, cy], [cx - .46 * s, cy]], '#d8c79b', .06 * s, al);
  }
}
/* one hormone travelling: a small ball of its colour */
const FAgrain = (x, y, c, al, z = 1) => D.ball(c, x, y, .17 * z, al, '');
/* a neuron of the arcuate nucleus, lit or not */
function FAneurone(x, y, s, al, c, k = 0) {
  if (al < .02) return;
  if (k > .03) H.halo(x, y, .78 * s, c, .45 * k * al);
  H.mod('neurone_n', x, y, s, al);
}
const PLANCHES = { circuit: H.planche(() => {
  const a = 1;
  const [bx, by] = FAtete(-6.2, 1.8, 1.2, a, .9, 0);
  const [haut] = FAestomac(-.6, 1.4, 1.5, .55, a);
  FAintestin(4.8, -.6, 1.3, a, {});
  FAgras(-5.4, -2.4, 1.1, a, 1, 5);
  /* the vagus nerve, from the brainstem down to the stomach */
  D.ligne([[bx + 1.0, by - 1.1], [-3.4, 2.0], [haut[0] + .1, haut[1] + .1]], FAJAUNE(), .22, a * .95);
  /* the hormones of the gut and of the fat, going up to the brain */
  D.ligne([[3.6, .4], [-2.6, -1.2], [bx + .2, by - .6]], '#157a45', .07, a * .45, { tirets: [.24, .2] });
  D.ligne([[-4.6, -1.6], [-4.0, -.2], [bx - .1, by - .7]], '#2c7fd8', .07, a * .45, { tirets: [.24, .2] });
}) };
function FAJAUNE() { return '#b07d2a'; }

function creerFilm({ at, SC, _, LG }) {
  const T = {
    es: at(0, 0, 'estomac'), hy: at(0, 1, 'hypo'), an: at(0, 2, 'annee'),
    gh: at(1, 0, 'ghreline'), bo: at(1, 1, 'bouchees'), ch: at(1, 2, 'cherche'),
    rp: at(2, 0, 'remplit'), ck: at(2, 1, 'cck'), mi: at(2, 2, 'minutes'),
    gr: at(3, 0, 'gras'), fa: at(3, 1, 'faim'), re: at(3, 2, 'repas'),
    va: at(4, 0, 'vagues'), pl: at(4, 1, 'plate'), rs: at(4, 2, 'ressens'),
    mo: at(5, 0, 'monte'), ec: at(5, 1, 'economise'), en: at(5, 2, 'encore'),
    le: at(6, 0, 'leptine'), c5: at(6, 1, 'cinq'), et: at(6, 2, 'entend'),
    b1: at('bilan', 0, 'reserves'), b2: at('bilan', 1, 'consigne'), b3: at('bilan', 2, 'boucle')
  };
  const pil = (s, x, y, al, o = {}) => D.pill(s, x, y, { al, size: .42, ...o });
  const PO = { bg: '#ffe7bf', fg: '#7a4500' }, PF = { bg: '#d6e4ff', fg: '#1b3f8f' }, PV = { bg: '#d5f2e1', fg: '#0a5a33' }, PM = { bg: '#e7ddff', fg: '#4b2a9e' }, PC = { bg: '#ffd9cf', fg: '#8c2614' }, KO = { bg: '#ffd0ca', fg: '#96170f' }, PG = { bg: '#e7ebf4', fg: '#3a4664' }, PT = { bg: '#d2f0ee', fg: '#0a5a54' };

  return {
    /* the stomach sends word, the hypothalamus decides */
    0(t) {
      const v = D.v, a = app(t, SC[0].t0 + .1, .6), es = app(t, T.es - .3, 1.0), hy = app(t, T.hy - .3, 1.0), an = app(t, T.an - .3, 1.0);
      const [haut] = FAestomac(v ? -1.6 : -6.8, v ? 3.4 : .4, v ? 1.05 : 1.45, .3, a * es);
      const [bx, by] = FAtete(v ? 1.5 : 5.2, v ? .2 : .9, v ? .95 : 1.3, a, hy, t);
      const Q = v ? [[haut[0] + .5, haut[1] + .3], [1.0, 2.6], [bx - .2, by - 1.0]] : [[haut[0] + .9, haut[1] + .4], [-1.0, 2.6], [bx - .5, by - 1.1]];
      D.ligne(Q, FAJAUNE(), .07, a * hy * .8, { tirets: [.24, .2] });
      H.points(H.fil(Q), t, a * hy, FAJAUNE(), { n: 4, v: .4, r: .1 });
      D.nom(_('l’hypothalamus', 'the hypothalamus'), v ? 3.2 : 9.0, v ? .9 : 2.4, [bx, by], { al: a * hy, size: v ? .3 : .4, ...PO, w: 750 });
      pil(_(v ? 'l’estomac se vide|en 2 à 4 heures' : 'l’estomac se vide en 2 à 4 heures', v ? 'the stomach empties|in 2 to 4 hours' : 'the stomach empties in 2 to 4 hours'), v ? 0 : -6.2, v ? -2.3 : -2.5, a * es, { size: v ? .3 : .42, ...PG });
      pil(_('ce n’est pas lui qui décide', 'it is not the one deciding'), v ? 0 : -6.2, v ? -3.4 : -3.4, a * hy, { size: v ? .3 : .4, ...PC });
      pil(_(v ? 'ton poids bouge d’environ|1 kg par année' : 'ton poids bouge d’environ 1 kg par année', v ? 'your weight moves about|1 kg a year' : 'your weight moves about 1 kg a year'), v ? 0 : 5.2, v ? -4.8 : -2.9, a * an, { size: v ? .3 : .42, ...PF, w: 750 });
    },
    /* ghrelin: the empty stomach calls */
    1(t) {
      const v = D.v, a = app(t, SC[1].t0 + .1, .6), gh = app(t, T.gh - .3, 1.0), bo = app(t, T.bo - .3, 1.0), ch = app(t, T.ch - .3, 1.0);
      const [haut] = FAestomac(v ? -2.4 : -7.6, v ? 3.2 : .2, v ? .95 : 1.3, .55 * bo, a);
      if (gh > .05) H.halo(v ? -2.4 : -7.6, v ? 3.2 : .2, (v ? 1.5 : 2.0) * (1 + .06 * Math.sin(t * 3)), FAO, .22 * gh * a * (1 - .6 * bo));
      const [bx, by] = FAtete(v ? 1.8 : 5.6, v ? -.4 : 1.0, v ? .9 : 1.25, a, ch, t);
      const P = v ? [[-1.5, 2.4], [-.8, 1.5], [bx - 1.5, by + 1.0]] : [[-6.2, .0], [-2.0, .8], [bx - .6, by - 1.0]];
      vaisseau(P, v ? .72 : .9, t, a * gh, { g: v ? 3 : 5, v: .05 });
      const F = H.fil(P);
      for (let i = 0; i < 5; i++) { const u = ((t * .16 + i / 5) % 1), q = H.sur(F, u); FAgrain(q[0], q[1] - (v ? .55 : .66), FAO, a * gh * Math.min(1, u * 6, (1 - u) * 6), v ? .9 : 1.1); }
      FAneurone(bx + (v ? .6 : .7), by - (v ? 1.5 : 1.9), v ? .5 : .62, a * ch, FAO, ch);
      D.nom(_('neurones de la faim', 'hunger neurons'), v ? 2.2 : 10.0, v ? -3.4 : -1.4, [bx + (v ? .6 : .7), by - (v ? 1.5 : 1.9)], { al: a * ch, size: v ? .28 : .38, ...PO });
      pil(_('estomac vide : la ghréline monte', 'empty stomach: ghrelin rises'), v ? 0 : -6.4, v ? -2.8 : -2.4, a * gh, { size: v ? .3 : .42, ...PO });
      pil(_('les premières bouchées la font retomber', 'the first bites make it drop'), v ? 0 : -6.4, v ? -4.4 : -3.4, a * bo, { size: v ? .28 : .38, ...PG });
      pil(_('« cherche à manger »', '“go find food”'), v ? 0 : 5.6, v ? -5.4 : -3.4, a * ch, { size: v ? .3 : .42, ...PC });
    },
    /* the meal: stretch, then the gut hormones, late */
    2(t) {
      const v = D.v, a = app(t, SC[2].t0 + .1, .6), rp = app(t, T.rp - .3, 1.2), ck = app(t, T.ck - .3, 1.0), mi = app(t, T.mi - .3, 1.0);
      const [bx, by] = FAtete(v ? -2.0 : -8.2, v ? 3.6 : 1.2, v ? .8 : 1.1, a, ck, t);
      const ex = v ? 1.4 : -2.2, ey = v ? 3.2 : .6, es = v ? .8 : 1.15;
      const [haut, pyl] = FAestomac(ex, ey, es, rp, a, { etire: rp });
      D.ligne([[bx + (v ? .5 : .7), by - (v ? .8 : 1.1)], [(bx + ex) / 2, ey + (v ? 1.6 : 2.2)], [haut[0] + .1, haut[1] + .1]], FAJAUNE(), .09, a * rp * .9);
      D.nom(_('nerf vague', 'vagus nerve'), v ? -2.2 : -7.0, v ? 1.4 : 3.4, [(bx + ex) / 2, ey + (v ? 1.6 : 2.2)], { al: a * rp, size: v ? .28 : .38, ...PO });
      const ix = v ? 3.6 : 2.8, iy = v ? 1.4 : .3;
      FAintestin(ix, iy, v ? .72 : 1.0, a * ck, { actif: ck, t });
      const Q = v ? [[ix - .9, iy + .8], [0, 2.4], [bx + .3, by - 1.2]] : [[ix - 1.1, iy + 1.0], [-3.0, 2.2], [bx + .6, by - 1.3]];
      for (let i = 0; i < 4; i++) { const u = ((t * .17 + i / 4) % 1), q = H.sur(H.fil(Q), u); FAgrain(q[0], q[1], FAV, a * ck * Math.min(1, u * 6, (1 - u) * 6), v ? .9 : 1.1); }
      D.nom(_('CCK et PYY', 'CCK and PYY'), v ? 4.0 : 7.2, v ? -.6 : -.2, [ix + (v ? .5 : .7), iy], { al: a * ck, size: v ? .28 : .4, ...PV, w: 750 });
      if (!v) { FAneurone(bx - 1.2, by - 1.9, .58, a * ck, FAV, ck); D.nom(_('neurones du frein', 'brake neurons'), -9.0, -3.4, [bx - 1.2, by - 1.9], { al: a * ck, size: .38, bg: '#d5f2e1', fg: '#0a5a33' }); }
      const gx = 0, gy = v ? -2.6 : -1.9;
      H.niveau(gx, gy, v ? 9.4 : 11.0, v ? .6 : .7, cl(.08 + .84 * mi), a * mi, { zone: [0, 1], haut: FAV });
      D.big(_('le signal de satiété', 'the satiety signal'), gx - (v ? 4.7 : 5.5), gy + (v ? .7 : .8), v ? .3 : .34, a * mi, { al: 'left', c: '#6b7490', w: 600, note: false });
      pil(_('15 à 20 minutes de retard', '15 to 20 minutes late'), 0, v ? -3.8 : -2.9, a * mi, { size: v ? .3 : .42, ...KO, w: 750 });
      pil(_(v ? 'manger vite, c’est finir|avant le signal' : 'manger vite, c’est finir avant le signal', v ? 'eating fast means finishing|before the signal' : 'eating fast means finishing before the signal'), 0, v ? -5.0 : -3.7, a * mi, { size: v ? .28 : .38, ...PG });
    },
    /* leptin: the reserves speak */
    3(t) {
      const v = D.v, a = app(t, SC[3].t0 + .1, .6), gr = app(t, T.gr - .3, 1.0), fa = app(t, T.fa - .3, 1.0), re = app(t, T.re - .3, 1.0);
      FAgras(v ? -2.6 : -7.8, v ? 3.4 : -.6, v ? .78 : 1.05, a * gr, .35 + .6 * fa, 5);
      D.nom(_('tissu gras', 'fat tissue'), v ? 1.4 : -9.8, v ? 4.6 : -2.6, [v ? -2.6 : -7.8, v ? 3.4 : -.6], { al: a * gr, size: v ? .28 : .4, ...PO });
      const [bx, by] = FAtete(v ? 1.6 : 5.0, v ? .4 : 1.0, v ? .9 : 1.25, a, fa, t);
      const P = v ? [[-1.8, 3.2], [-.2, 2.0], [bx - .3, by - .9]] : [[-6.2, .4], [-1.6, 1.4], [bx - .7, by - 1.0]];
      for (let i = 0; i < 5; i++) { const u = ((t * .15 + i / 5) % 1), q = H.sur(H.fil(P), u); FAgrain(q[0], q[1], FAB, a * fa * Math.min(1, u * 6, (1 - u) * 6), v ? .9 : 1.1); }
      D.ligne(P, FAB, .05, a * fa * .5, { tirets: [.22, .18] });
      D.nom(_('la leptine', 'leptin'), v ? 3.4 : 1.0, v ? 2.4 : 3.4, [H.sur(H.fil(P), .5)[0], H.sur(H.fil(P), .5)[1]], { al: a * fa, size: v ? .3 : .42, ...PF });
      const gx = v ? 0 : 5.0, gy = v ? -2.4 : -2.0;
      H.niveau(gx, gy, v ? 9.0 : 9.6, v ? .6 : .7, cl(.25 + .5 * fa), a * fa, { zone: [0, 1], haut: FAB });
      D.big(_('plus de réserves, plus de leptine', 'more reserves, more leptin'), gx - (v ? 4.4 : 4.7), gy + (v ? .7 : .8), v ? .28 : .32, a * fa, { al: 'left', c: '#6b7490', w: 600, note: false });
      pil(_('elle coupe la faim', 'it cuts hunger'), v ? 0 : 5.6, v ? -3.6 : -3.3, a * fa, { size: v ? .3 : .42, ...PF });
      pil(_(v ? 'la boucle lente :|des semaines, pas des repas' : 'la boucle lente : des semaines, pas des repas', v ? 'the slow loop:|weeks, not meals' : 'the slow loop: weeks, not meals'), v ? 0 : -3.0, v ? -4.9 : -3.5, a * re, { size: v ? .28 : .4, ...PM });
    },
    /* two clocks: ghrelin over a day, leptin almost flat */
    4(t) {
      const v = D.v, a = app(t, SC[4].t0 + .1, .6), va = app(t, T.va - .3, 1.4), pl = app(t, T.pl - .3, 1.2), rs = app(t, T.rs - .3, 1.0);
      const G = D.graphe({ x: v ? 0 : -3.4, y: v ? 2.4 : .2, w: v ? 9.6 : 11.0, h: v ? 4.6 : 5.4, xmin: 6, xmax: 24, ymin: 0, ymax: 100,
        xs: v ? [8, 13, 18, 23] : [8, 11, 14, 17, 20, 23], ys: [25, 50, 75, 100], size: v ? .3 : .34, xt: _('heure de la journée', 'hour of the day'), yt: v ? '' : _('hormone', 'hormone') });
      G.axes(1);
      const ghr = x => 28 + 46 * Math.exp(-Math.pow((x - 7.6) / 1.05, 2)) + 50 * Math.exp(-Math.pow((x - 12.3) / 1.15, 2)) + 44 * Math.exp(-Math.pow((x - 18.4) / 1.2, 2));
      const lep = x => 46 + 9 * Math.sin((x - 9) * .26) + 7 * Math.exp(-Math.pow((x - 23) / 3.0, 2));
      G.trace(ghr, FAO, 6 + 18 * va, a, { w: .14 });
      G.trace(lep, FAB, 6 + 18 * pl, a * pl, { w: .14 });
      D.big(_('ghréline', 'ghrelin'), ...G.P(9.4, 92), v ? .28 : .34, a * va, { c: FAO, w: 700, note: false });
      D.big(_('leptine', 'leptin'), ...G.P(20.6, 33), v ? .28 : .34, a * pl, { c: FAB, w: 700, note: false });
      pil(_('trois vagues : avant chaque repas', 'three waves: before each meal'), v ? 0 : 7.4, v ? -2.9 : 3.4, a * va, { size: v ? .3 : .42, ...PO });
      pil(_(v ? 'la leptine raconte|les réserves' : 'la leptine raconte les réserves', v ? 'leptin reports|the reserves' : 'leptin reports the reserves'), v ? 0 : 7.4, v ? -4.0 : 1.4, a * pl, { size: v ? .28 : .4, ...PF });
      pil(_(v ? 'un seul centre|additionne les deux' : 'un seul centre additionne les deux', v ? 'one centre|adds up both' : 'one centre adds up both'), v ? 0 : 7.4, v ? -5.1 : -1.0, a * rs, { size: v ? .28 : .4, ...PM });
    },
    /* after a loss, the body defends its reserves */
    5(t) {
      const v = D.v, a = app(t, SC[5].t0 + .1, .6), mo = app(t, T.mo - .3, 1.2), ec = app(t, T.ec - .3, 1.0), en = app(t, T.en - .3, 1.0);
      const x0 = v ? 0 : -3.6, y0 = v ? 3.2 : 2.8, w = v ? 8.6 : 9.4, dy = v ? 1.45 : 1.55;
      const bars = [[_('réserves de gras', 'fat reserves'), cl(.72 - .40 * mo), FAO, mo], [_('leptine', 'leptin'), cl(.70 - .42 * mo), FAB, mo], [_('ghréline', 'ghrelin'), cl(.34 + .44 * mo), FAR, mo], [_('dépense au repos', 'resting spending'), cl(.68 - .26 * ec), FAV, ec]];
      bars.forEach(([nom, q, c, k], i) => {
        const yy = y0 - i * dy;
        H.niveau(x0, yy, w, v ? .58 : .66, q, a * k, { zone: [0, 1], haut: c });
        D.big(nom, x0 - w / 2, yy + (v ? .66 : .76), v ? .28 : .32, a * k, { al: 'left', c: '#6b7490', w: 600, note: false });
      });
      pil(_(v ? 'moins de leptine,|plus de ghréline' : 'moins de leptine, plus de ghréline', v ? 'less leptin,|more ghrelin' : 'less leptin, more ghrelin'), v ? 0 : 6.6, v ? -3.3 : 2.4, a * mo, { size: v ? .28 : .4, ...PC });
      pil(_('le corps économise sans te prévenir', 'the body saves without telling you'), v ? 0 : 6.6, v ? -4.3 : .4, a * ec, { size: v ? .26 : .36, ...PG });
      pil(_(v ? '13 kg perdus : un an après,|les hormones poussent encore' : '13 kg perdus : un an après, les hormones poussent encore', v ? '13 kg lost: a year later,|the hormones still push' : '13 kg lost: a year later, the hormones still push'), v ? 0 : 0, v ? -5.2 : -3.4, a * en, { size: v ? .28 : .4, ...KO, w: 750 });
    },
    /* what scrambles the signals */
    6(t) {
      const v = D.v, a = app(t, SC[6].t0 + .1, .6), K = [app(t, T.le - .4, 1.0), app(t, T.c5 - .4, 1.0), app(t, T.et - .4, 1.0)];
      const P = v ? [[0, 3.6], [0, .2], [0, -3.2]] : [[-7.8, 0], [0, 0], [7.8, 0]];
      const CW = v ? 10.6 : 7.4, CH = v ? 3.2 : 7.4;
      P.forEach(([x, y], i) => H.carte(x, y, CW, CH, a * K[i], '#f3f6fd', .4, 0));
      const [x0, y0] = P[0];
      H.disque(x0 - (v ? 3.6 : 0), y0 + (v ? .2 : 2.2), v ? .55 : .8, '#cfd8ef', a * K[0]);
      H.disque(x0 - (v ? 3.3 : .3), y0 + (v ? .4 : 2.5), v ? .5 : .74, '#f3f6fd', a * K[0]);
      pil(_(v ? 'deux nuits de 4 heures' : 'deux nuits de 4 heures', 'two nights of 4 hours'), x0 + (v ? 1.0 : 0), y0 + (v ? .6 : .2), a * K[0], { size: v ? .28 : .38, ...PG });
      pil(_('ghréline +28 %, leptine −18 %', 'ghrelin +28 %, leptin −18 %'), x0 + (v ? 1.0 : 0), y0 - (v ? .6 : 1.4), a * K[0], { size: v ? .26 : .36, ...PC, w: 750 });
      const [x1, y1] = P[1];
      H.disque(x1 - (v ? 3.6 : 0), y1 + (v ? .1 : 2.2), v ? .62 : .9, '#e9eef8', a * K[1]);
      for (let i = 0; i < 5; i++) D.ball(i % 2 ? '#b4762f' : '#8f5f2a', x1 - (v ? 3.6 : 0) + Math.cos(i * 2.4) * (v ? .3 : .42), y1 + (v ? .1 : 2.2) + Math.sin(i * 2.4) * (v ? .26 : .36), v ? .15 : .2, a * K[1], '');
      pil(_('aliments ultra-transformés', 'ultra-processed food'), x1 + (v ? 1.0 : 0), y1 + (v ? .5 : .2), a * K[1], { size: v ? .28 : .38, ...PO });
      pil(_(v ? 'on mange plus vite :|+500 Calories par jour' : 'on mange plus vite : +500 Calories par jour', v ? 'people eat faster:|+500 Calories a day' : 'people eat faster: +500 Calories a day'), x1 + (v ? 1.0 : 0), y1 - (v ? .8 : 1.4), a * K[1], { size: v ? .26 : .36, ...PG });
      const [x2, y2] = P[2];
      const [cx, cy] = FAtete(x2 - (v ? 3.4 : 0), y2 + (v ? .1 : 1.9), v ? .5 : .78, a * K[2], .25, t);
      for (let i = 0; i < 7; i++) FAgrain(cx - (v ? 1.0 : 1.5) + (i % 4) * (v ? .34 : .5), cy - (v ? .3 : .5) + Math.floor(i / 4) * (v ? .36 : .5), FAB, a * K[2] * .9, v ? .7 : .9);
      pil(_('leptine très haute', 'leptin very high'), x2 + (v ? 1.2 : 0), y2 + (v ? .5 : -.9), a * K[2], { size: v ? .28 : .38, ...PF });
      pil(_('mais le cerveau ne l’entend plus', 'but the brain no longer hears it'), x2 + (v ? 1.2 : 0), y2 - (v ? .7 : 2.3), a * K[2], { size: v ? .26 : .36, ...KO });
    },
    bilan(t) {
      const v = D.v, a = app(t, SC.bilan.t0 + .1, .6), K = [app(t, SC.bilan.t0 + .2, 1.0), app(t, T.b2 - .4, 1.0), app(t, T.b3 - .4, 1.0)];
      const P = v ? [[0, 3.5], [0, -.3], [0, -4.0]] : [[-7.8, 0], [0, 0], [7.8, 0]];
      const CW = v ? 10.6 : 7.4, CH = v ? 3.2 : 7.4;
      P.forEach(([x, y], i) => H.carte(x, y, CW, CH, a * K[i], '#f3f6fd', .4, 0));
      const [x0, y0] = P[0];
      FAestomac(x0 - (v ? 3.4 : 1.5), y0 + (v ? .1 : 1.8), v ? .58 : .9, .5, a * K[0]);
      FAintestin(x0 + (v ? -1.5 : 1.5), y0 + (v ? .1 : 1.8), v ? .42 : .62, a * K[0], {});
      pil(_('le repas parle en minutes', 'the meal speaks in minutes'), x0 + (v ? 1.6 : 0), y0 + (v ? .5 : -1.4), a * K[0], { size: v ? .26 : .38, ...PV });
      pil(_('ghréline, étirement, CCK et PYY', 'ghrelin, stretch, CCK and PYY'), x0 + (v ? 1.6 : 0), y0 - (v ? .7 : 2.6), a * K[0], { size: v ? .24 : .34, ...PG });
      const [x1, y1] = P[1];
      FAgras(x1 - (v ? 3.2 : 0), y1 + (v ? .1 : 2.0), v ? .42 : .62, a * K[1], 1, 5);
      pil(_('les réserves parlent en semaines', 'the reserves speak in weeks'), x1 + (v ? 1.4 : 0), y1 + (v ? .5 : .2), a * K[1], { size: v ? .26 : .36, ...PF });
      pil(_('la leptine défend le point de consigne', 'leptin defends the set point'), x1 + (v ? 1.4 : 0), y1 - (v ? .8 : 1.4), a * K[1], { size: v ? .24 : .34, ...PM });
      const [x2, y2] = P[2];
      FAtete(x2 - (v ? 3.4 : 0), y2 + (v ? .1 : 1.9), v ? .5 : .8, a * K[2], .9, t);
      pil(_('l’hypothalamus additionne tout', 'the hypothalamus adds it all up'), x2 + (v ? 1.2 : 0), y2 + (v ? .5 : -.9), a * K[2], { size: v ? .26 : .36, ...PO });
      pil(_('avoir faim n’est pas un manque de volonté', 'being hungry is not a lack of willpower'), x2 + (v ? 1.2 : 0), y2 - (v ? .7 : 2.3), a * K[2], { size: v ? .24 : .34, ...PC, w: 750 });
    }
  };
}
