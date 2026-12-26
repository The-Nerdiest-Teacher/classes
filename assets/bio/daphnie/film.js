H.charge('corps');
const DAB = '#2c7fd8', DAR = '#c4473a', DAV = '#157a45', DAM = '#8a4fe0', DAJ = '#c98f2a', DAG = '#6b7490';
const DAEAU = '#eaf4fb';
const DA_ = (f, e) => (LG === 'en' ? e : f);
/* the rate of a daphnia heart, in beats per minute, at T degrees */
const DAtaux = T => 364 * Math.pow(1.53, (T - 21) / 10);
const DACORPS = [[-1.5, .24], [-1.38, .72], [-1.02, 1.0], [-.74, .8], [-.42, 1.12], [.35, 1.15], [.95, .8], [1.24, .2], [1.18, -.45], [.82, -1.0], [.08, -1.22], [-.62, -1.12], [-1.02, -1.0], [-1.46, -1.22], [-1.5, -.74], [-1.56, -.3]];

/* a daphnia, seen from the side, head to the left. o.bpm = its heart rate */
function DAdaphnie(x, y, s, al, t, o = {}) {
  if (al < .02) return;
  const bpm = o.bpm || 0, bat = bpm ? (t * bpm / 60) % 1 : 0, pulse = bpm ? Math.max(0, 1 - Math.abs(bat - .18) * 5) : 0;
  const P = (a, b) => [x + a * s * 1.22, y + b * s * .95];
  /* the two branched antennae, behind the shell */
  for (const [mx, my, tx, ty, a0] of [[-1.95, 1.5, -3.05, 1.9, .55], [-2.0, 1.0, -3.2, .72, -.5]]) {
    const A = D.lisse([P(-.86, .86), P(mx, my), P(tx, ty)], 10);
    D.ligne(A, '#8da6bd', .1 * s, al);
    const dir = Math.atan2(ty - my, tx - mx);
    for (let i = 0; i < 3; i++) {
      const pt = A[Math.round((.55 + i * .18) * (A.length - 1))], ang = dir + a0 * (1 - i * .18), lg = (.5 + i * .12) * s;
      D.ligne([pt, [pt[0] + Math.cos(ang) * lg, pt[1] + Math.sin(ang) * lg]], '#a8bccf', .055 * s, al);
    }
  }
  /* the shell, head and beak in one piece */
  D.ligne(D.lisse(DACORPS.map(([a, b]) => P(a, b)), 12, true), '#7e97ae', .06 * s, al, { ferme: 1, plein: 'rgba(216,233,244,.92)' });
  D.ligne([P(1.12, -.5), P(2.1, -1.02)], '#8da6bd', .075 * s, al);
  D.ligne(D.lisse([P(.15, 1.0), P(.9, .62), P(1.08, .05)]), '#c3d8e8', .05 * s, al * .9);
  /* the legs, inside the ventral opening */
  for (let i = 0; i < 5; i++) { const b0 = -.52 + i * .28; D.ligne(D.lisse([P(b0, -.7), P(b0 - .1, -.95), P(b0 - .28, -1.12)]), '#9fb6c9', .055 * s, al); for (const q of [0, 1]) D.ligne([P(b0 - .06 - q * .08, -.86 - q * .14), P(b0 - .3 - q * .06, -.86 - q * .2)], '#b6c9d9', .035 * s, al); }
  /* the gut */
  D.ligne(D.lisse([P(-1.1, .12), P(-.5, -.15), P(.25, -.5), P(.95, -.66)]), '#b09a6e', .11 * s, al);
  /* the eggs carried in the brood chamber, high at the back */
  if (o.oeufs !== false) for (const [a, b] of [[.42, .72], [.78, .5], [.5, .36]]) { H.disque(...P(a, b), .18 * s, '#b7d79a', al); H.disque(...P(a - .04, b + .04), .12 * s, '#d9efc6', al * .9); }
  /* the eye, in the head */
  H.disque(...P(-1.16, .5), .21 * s, '#2b3350', al);
  H.disque(...P(-1.22, .57), .07 * s, '#ffffff', al * .95);
  /* the heart, just behind the head */
  if (pulse > .02) H.halo(...P(-.22, .8), .6 * s, '#e05a4a', .5 * pulse * al);
  H.disque(...P(-.22, .8), (.16 + .05 * pulse) * s, '#c4473a', al);
}

/* the field of a microscope, with one animal in it */
function DAchamp(x, y, r, al, t, o = {}) {
  if (al < .02) return;
  H.rond(x, y, r, () => {
    D.plaque(x, y, r * 2.1, r * 2.1, DAEAU, al, 0);
    DAdaphnie(x + (o.dx || 0), y + (o.dy || 0), o.s || r * .42, al, t, o);
  }, al, '#ffffff');
  const g = D.g; g.save(); g.globalAlpha = al * .5; g.strokeStyle = '#9aa9bd'; g.lineWidth = .07 * D.u; g.beginPath(); g.arc(D.X(x), D.Y(y), r * D.u, 0, 7); g.stroke(); g.restore();
}

const PLANCHES = { daphnie: H.planche(() => {
  DAdaphnie(.4, -.2, 1.45, 1, 0, { bpm: 0 });
}) };

function creerFilm({ at, SC, _, LG }) {
  const T = {
    co: at(0, 0, 'coeur'), mn: at(0, 1, 'minute'), rg: at(0, 2, 'regarder'),
    en: at(1, 0, 'entiere'), ye: at(1, 1, 'yeux'), ba: at(1, 2, 'battements'),
    ind: at(2, 0, 'independante'), dep: at(2, 1, 'dependante'), pa: at(2, 2, 'pareil'),
    di: at(3, 0, 'differents'), va: at(3, 1, 'valeurs'), to: at(3, 2, 'tout'),
    ea: at(4, 0, 'eau'), qu: at(4, 1, 'quatre'), la: at(4, 2, 'la'),
    au: at(5, 0, 'aussitot'), et: at(5, 1, 'etang'), go: at(5, 2, 'goutte'),
    pr: at(6, 0, 'protegent'), re: at(6, 1, 'regules'), rt: at(6, 2, 'retroaction'),
    b1: at('bilan', 0, 'experience'), b2: at('bilan', 1, 'voir'), b3: at('bilan', 2, 'stables')
  };
  const pil = (s, x, y, al, o = {}) => D.pill(s, x, y, { al, size: .42, ...o });
  const PC = { bg: '#ffd9cf', fg: '#8c2614' }, PF = { bg: '#d6e4ff', fg: '#1b3f8f' }, PV = { bg: '#d5f2e1', fg: '#0a5a33' }, PM = { bg: '#e7ddff', fg: '#4b2a9e' }, PJ = { bg: '#ffe7bf', fg: '#7a4500' }, PG = { bg: '#e7ebf4', fg: '#3a4664' };

  return {
    /* a transparent little animal */
    0(t) {
      const v = D.v, a = app(t, SC[0].t0 + .1, .6), co = app(t, T.co - .3, 1.0), mn = app(t, T.mn - .3, 1.2), rg = app(t, T.rg - .3, 1.0);
      const cx = v ? 0 : -5.6, cy = v ? 2.6 : 0, cr = v ? 2.9 : 3.7;
      DAchamp(cx, cy, cr, a, t, { bpm: 300, s: cr * .36, dx: cr * .04, dy: -cr * .04 });
      D.nom(_('le cœur', 'the heart'), cx + (v ? 2.6 : 3.4), cy + (v ? 2.2 : 2.6), [cx + cr * .05, cy + cr * .28], { al: a * co, size: v ? .26 : .36, ...PC });
      D.nom(_('l’œil', 'the eye'), cx - (v ? 2.4 : 3.2), cy + (v ? 2.4 : 2.6), [cx - cr * .4, cy + cr * .18], { al: a * co, size: v ? .26 : .36, ...PM });
      pil(_('2 à 5 mm, et transparente', '2 to 5 mm, and transparent'), v ? 0 : 6.2, v ? -1.2 : 2.2, a * co, { size: v ? .28 : .42, ...PF, w: 750 });
      pil(_('le cœur : un simple tube musclé', 'the heart: a plain muscular tube'), v ? 0 : 6.2, v ? -2.6 : .6, a * mn, { size: v ? .26 : .4, ...PC, w: 750 });
      pil(_('jusqu’à 300 battements par minute', 'up to 300 beats a minute'), v ? 0 : 6.2, v ? -3.8 : -1.0, a * mn, { size: v ? .26 : .4, ...PJ, w: 750 });
      pil(_('rien à piquer, rien à ouvrir', 'nothing to prick, nothing to open'), v ? 0 : 6.2, v ? -5.0 : -2.6, a * rg, { size: v ? .26 : .4, ...PV, w: 750 });
    },
    /* counting, for real */
    1(t) {
      const v = D.v, a = app(t, SC[1].t0 + .1, .6), en = app(t, T.en - .3, 1.0), ye = app(t, T.ye - .3, 1.2), ba = app(t, T.ba - .3, 1.0);
      const cx = v ? 0 : -7.6, cy = v ? 3.1 : .4, cr = v ? 2.4 : 3.1;
      DAchamp(cx, cy, cr, a, t, { bpm: 219, s: cr * .35 });
      const kx = v ? 0 : 3.4, ky = v ? -1.6 : .6, kw = v ? 10.4 : 12.4, kh = v ? 4.6 : 5.6;
      H.carte(kx, ky, kw, kh, a * en, '#ffffff', .3, 1);
      H.mot(_('20 secondes de comptage', '20 seconds of counting'), kx, ky + kh / 2 - (v ? .7 : .8), v ? .28 : .36, { al: a * en, c: '#3a4664', w: 700 });
      const n = Math.min(73, Math.floor(cl((t - T.ye + .6) * 22) * 73));
      for (let i = 0; i < n; i++) { const r = Math.floor(i / 15), c = i % 15; H.disque(kx - kw / 2 + .8 + c * (kw - 1.8) / 15, ky + (v ? 1.3 : 1.6) - r * (v ? .5 : .62), v ? .11 : .13, '#2b3350', a * ye); }
      H.mot(String(n) + _(' battements', ' beats'), kx, ky - kh / 2 + (v ? 1.0 : 1.05), v ? .3 : .4, { al: a * ye, c: '#8c2614', w: 750 });
      H.mot(_('× 3 = ' + (n * 3) + ' par minute', '× 3 = ' + (n * 3) + ' a minute'), kx, ky - kh / 2 + (v ? .35 : .4), v ? .26 : .36, { al: a * ba, c: '#0a5a33', w: 700 });
      pil(_('l’intestin bouge aussi : ne le compte pas', 'the gut moves too: do not count it'), v ? 0 : -7.6, v ? -4.8 : -3.4, a * ba, { size: v ? .26 : .4, ...PJ, w: 750 });
    },
    /* one variable at a time */
    2(t) {
      const v = D.v, a = app(t, SC[2].t0 + .1, .6), K = [app(t, T.ind - .4, 1.0), app(t, T.dep - .4, 1.0), app(t, T.pa - .4, 1.0)];
      const P = v ? [[0, 3.8], [0, .4], [0, -3.0]] : [[-7.6, 0], [0, 0], [7.6, 0]];
      const CW = v ? 10.6 : 7.2, CH = v ? 3.0 : 7.0;
      const TT = [[_('ce qu’on change', 'what you change'), _('la variable indépendante', 'the independent variable'), PJ], [_('ce qu’on mesure', 'what you measure'), _('la variable dépendante', 'the dependent variable'), PC], [_('ce qu’on garde pareil', 'what you keep the same'), _('les variables contrôlées', 'the controlled variables'), PF]];
      const DET = [[_('la température de l’eau', 'the water temperature'), _('ou le produit dans la goutte', 'or the chemical in the drop')], [_('les battements par minute', 'the beats per minute'), _('rien d’autre', 'nothing else')], [_('la lumière, l’âge, la goutte', 'the light, the age, the drop'), _('et la personne qui compte', 'and who does the counting')]];
      P.forEach(([x, y], i) => {
        H.carte(x, y, CW, CH, a * K[i], '#f3f6fd', .4, 0);
        D.pill(TT[i][0], x, y + (v ? .9 : 2.5), { al: a * K[i], size: v ? .26 : .36, ...TT[i][2], w: 750 });
        H.mot(TT[i][1], x, y + (v ? .1 : 1.2), v ? .26 : .36, { al: a * K[i], c: '#2b3350', w: 700 });
        H.mot(DET[i][0], x, y - (v ? .6 : .2), v ? .24 : .32, { al: a * K[i], c: '#5a6169', w: 600 });
        H.mot(DET[i][1], x, y - (v ? 1.2 : 1.0), v ? .24 : .32, { al: a * K[i], c: '#5a6169', w: 600 });
      });
      if (!v) DAdaphnie(0, -2.4, .74, a * K[1], t, { bpm: 300 });
    },
    /* repeat, then average */
    3(t) {
      const v = D.v, a = app(t, SC[3].t0 + .1, .6), di = app(t, T.di - .3, 1.0), va = app(t, T.va - .3, 1.2), to = app(t, T.to - .3, 1.0);
      const N = [348, 371, 332, 395, 356];
      if (v) {
        N.forEach((q, i) => { const x = -3.5 + (i % 3) * 3.5, y = i < 3 ? 4.3 : 1.2;
          DAchamp(x, y, 1.45, a * (i < 3 ? di : va), t, { bpm: q, s: .48, oeufs: i % 2 === 0 });
          H.mot(String(q), x, y - 1.85, .26, { al: a * (i < 3 ? di : va), c: '#3a4664', w: 700 }); });
      } else {
        N.forEach((q, i) => { const x = -8.6 + i * 4.3;
          DAchamp(x, 1.2, 1.9, a * di, t, { bpm: q, s: .6, oeufs: i % 2 === 0 });
          H.mot(String(q), x, -1.3, .34, { al: a * di, c: '#3a4664', w: 700 }); });
      }
      H.mot(_('cinq animaux, cinq nombres', 'five animals, five numbers'), 0, v ? -1.5 : -2.2, v ? .26 : .36, { al: a * di, c: '#5a6169', w: 600 });
      D.pill(_('moyenne : 360 battements par minute', 'average: 360 beats a minute'), 0, v ? -2.7 : -3.2, { al: a * va, size: v ? .28 : .42, ...PV, w: 750 });
      D.pill(_('étendue : de 332 à 395', 'spread: from 332 to 395'), v ? 0 : -4.6, v ? -3.9 : -4.0, { al: a * to, size: v ? .26 : .36, ...PJ, w: 750 });
      D.pill(_('un écart plus petit ne veut rien dire', 'a smaller gap means nothing'), v ? 0 : 4.6, v ? -5.1 : -4.0, { al: a * to, size: v ? .26 : .36, ...PG, w: 750 });
    },
    /* the physical stimulus: temperature */
    4(t) {
      const v = D.v, a = app(t, SC[4].t0 + .1, .6), ea = app(t, T.ea - .3, 1.0), qu = app(t, T.qu - .3, 1.2), la = app(t, T.la - .3, 1.0);
      const G = D.graphe({ x: v ? .9 : 2.8, y: v ? .6 : .7, w: v ? 8.2 : 11.0, h: v ? 5.6 : 5.2, xmin: 5, xmax: 31, ymin: 0, ymax: 560, xs: [10, 20, 30], ys: [0, 200, 400], size: v ? .3 : .34, xt: _('température de l’eau (°C)', 'water temperature (°C)'), yt: _('battements / minute', 'beats / minute') });
      G.axes(a * ea);
      G.trace(x => DAtaux(x), DAR, Math.min(30, 5 + (t - T.qu + 1.2) * 14), a * qu, { w: .11 });
      if (qu > .3) for (const [x0, y0] of [[10, 228], [21, 364], [25, 432]]) G.point(x0, y0, '#1b3f8f', a * qu, v ? .16 : .19);
      const [hx, hy] = G.P(30, 0);
      H.tirets(hx, hy, hx, G.P(30, 520)[1], DAR, a * la, .07);
      H.mot(_('on arrête ici', 'stop here'), hx - (v ? .3 : .4), G.P(30, 520)[1] + (v ? .3 : .36), v ? .24 : .32, { al: a * la, a: 'right', c: '#96170f', w: 700 });
      const dx = v ? -3.9 : -8.6;
      DAchamp(dx, v ? 5.4 : 1.6, v ? 1.3 : 2.2, a * ea, t, { bpm: 364, s: v ? .42 : .7 });
      H.thermo(v ? -5.0 : -11.2, v ? 2.0 : 1.6, v ? 2.4 : 3.2, 21, { al: a * ea, a: 0, b: 40 });
      pil(_('elle n’a pas de thermostat', 'it has no thermostat'), v ? 0 : -7.2, v ? -4.2 : -3.8, a * ea, { size: v ? .26 : .36, ...PF, w: 750 });
      pil(_('10 degrés de plus : une fois et demie plus vite', '10 degrees more: one and a half times faster'), v ? 0 : 3.4, v ? -5.2 : -3.8, a * qu, { size: v ? .26 : .36, ...PJ, w: 750 });
    },
    /* the chemical stimulus: caffeine */
    5(t) {
      const v = D.v, a = app(t, SC[5].t0 + .1, .6), au = app(t, T.au - .3, 1.0), et = app(t, T.et - .3, 1.2), go = app(t, T.go - .3, 1.0);
      const r = v ? 2.3 : 2.6, ax = v ? -2.6 : -6.0, bx = v ? 2.6 : 2.0, ay = v ? 3.6 : 1.4;
      DAchamp(ax, ay, r, a * et, t, { bpm: 350, s: r * .35 });
      DAchamp(bx, ay, r, a * au, t, { bpm: 410, s: r * .35 });
      D.pill(_('témoin, eau de l’étang : 350', 'control, pond water: 350'), ax, ay - r - (v ? .5 : .7), { al: a * et, size: v ? .26 : .36, ...PG, w: 750 });
      D.pill(_('avec caféine : 410', 'with caffeine: 410'), bx, ay - r - (v ? .5 : .7), { al: a * au, size: v ? .26 : .36, ...PM, w: 750 });
      H.goutte(bx, ay + r * .64, v ? .26 : .32, a * au * Math.max(.35, 1 - cl((t - T.au) / 3)), '#a46ad8');
      pil(_('une goutte, la force d’un café', 'one drop, the strength of a coffee'), v ? 0 : -3.0, v ? -1.6 : -2.9, a * au, { size: v ? .26 : .4, ...PM, w: 750 });
      pil(_('celui qui compte ne sait pas ce qu’il y a dans la goutte', 'whoever counts does not know what is in the drop'), v ? 0 : .4, v ? -3.0 : -3.8, a * go, { size: v ? .24 : .38, ...PJ, w: 750 });
    },
    /* and us, then? */
    6(t) {
      const v = D.v, a = app(t, SC[6].t0 + .1, .6), pr = app(t, T.pr - .3, 1.0), re = app(t, T.re - .3, 1.2), rt = app(t, T.rt - .3, 1.0);
      const dx = v ? -2.8 : -8.0, dy = v ? 4.2 : .8, dr = v ? 2.2 : 2.8;
      DAchamp(dx, dy, dr, a, t, { bpm: 150, s: dr * .35 });
      H.mot(_('eau à 8 °C : 150 battements', 'water at 8 °C: 150 beats'), dx, dy - dr - (v ? .5 : .7), v ? .24 : .34, { al: a * pr, c: '#1b3f8f', w: 700 });
      if (!v) H.mod('corps', 3.0, .2, .4, a * re);
      const nx = v ? 2.4 : 8.2, ny = v ? 4.2 : 1.4;
      pil(_('ton cœur ne suit pas la pièce', 'your heart does not follow the room'), v ? 0 : 3.0, v ? -1.2 : -2.4, a * re, { size: v ? .26 : .4, ...PV, w: 750 });
      pil(_('capteurs, hypothalamus, effecteurs : 37 °C', 'receptors, hypothalamus, effectors: 37 °C'), v ? 0 : 3.0, v ? -2.6 : -3.6, a * rt, { size: v ? .26 : .4, ...PM, w: 750 });
      pil(_('l’effet brut, sans rétroaction', 'the raw effect, no feedback'), v ? 0 : -6.2, v ? -4.0 : -3.8, a * rt, { size: v ? .26 : .38, ...PJ, w: 750 });
    },
    bilan(t) {
      const v = D.v, a = app(t, SC.bilan.t0 + .1, .6), K = [app(t, SC.bilan.t0 + .2, 1.0), app(t, T.b2 - .4, 1.0), app(t, T.b3 - .4, 1.0)];
      const P = v ? [[0, 3.5], [0, -.3], [0, -4.0]] : [[-7.8, 0], [0, 0], [7.8, 0]];
      const CW = v ? 10.6 : 7.4, CH = v ? 3.2 : 7.4;
      P.forEach(([x, y], i) => H.carte(x, y, CW, CH, a * K[i], '#f3f6fd', .4, 0));
      const [x0, y0] = P[0];
      D.pill(_('une variable, un témoin', 'one variable, one control'), x0, y0 + (v ? .5 : 1.4), { al: a * K[0], size: v ? .24 : .36, ...PJ });
      D.pill(_('des répétitions, une moyenne', 'repeats, an average'), x0, y0 - (v ? .6 : .4), { al: a * K[0], size: v ? .24 : .36, ...PV });
      const [x1, y1] = P[1];
      DAdaphnie(x1 - (v ? 2.6 : 0), y1 + (v ? .2 : 2.0), v ? .62 : 1.0, a * K[1], t, { bpm: 364 });
      D.pill(_('l’effet brut, sans rétroaction', 'the raw effect, with no feedback'), x1 + (v ? 1.6 : 0), y1 - (v ? .9 : 2.2), { al: a * K[1], size: v ? .22 : .34, ...PM });
      const [x2, y2] = P[2];
      if (!v) H.mod('corps', x2, y2 + 1.4, .34, a * K[2]);
      D.pill(_('toi : tenir tes variables stables', 'you: keeping your variables steady'), x2, y2 - (v ? .2 : 2.4), { al: a * K[2], size: v ? .22 : .34, ...PF });
      D.pill('37 °C', x2, y2 - (v ? 1.2 : 3.2), { al: a * K[2], size: v ? .22 : .34, ...PC });
    }
  };
}
