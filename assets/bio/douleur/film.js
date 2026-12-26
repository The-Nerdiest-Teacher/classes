H.charge('cerveau_coupe neurone_n ca_ouvert');
const DOR = '#d8472e', DOB = '#2c7fd8', DOV = '#157a45', DOM = '#8a4fe0', DOJ = '#b07d2a', DON = '#2b3550', DOT = '#0a7d73';
/* where the cortex and the thalamus sit inside the picture of the cut brain, in picture units */
const DOCX = [-1.05, 1.3], DOTH = [-.45, -.02];
/* the cut brain; k lights the cortex, q lights the thalamus */
function DOtete(x, y, s, al, k = 0, q = 0, t = 0) {
  const cx = x + DOCX[0] * s, cy = y + DOCX[1] * s, tx = x + DOTH[0] * s, ty = y + DOTH[1] * s;
  if (al < .02) return [[cx, cy], [tx, ty]];
  if (k > .03) H.halo(cx, cy, .62 * s * (1 + .07 * Math.sin(t * 3.2)), DOR, .5 * k * al);
  H.mod('cerveau_coupe', x, y, s, al);
  if (k > .03) H.halo(cx, cy, .4 * s, DOR, .4 * k * al);
  if (q > .03) H.halo(tx, ty, .34 * s, DOM, .5 * q * al);
  return [[cx, cy], [tx, ty]];
}
/* a patch of skin in section, with free nerve endings. k = how much the wound shouts. Returns the wound */
function DOpeau(x, y, w, h, al, k = 0, t = 0) {
  const x0 = x - w / 2, y1 = y + h / 2, pt = [x, y1 - h * .20];
  if (al < .02) return pt;
  H.carte(x, y, w, h, al, '#f8ddd0', .35, 0);
  D.ligne([[x0 + .1, y1 - h * .20], [x0 + w - .1, y1 - h * .20]], '#edc0ab', .16, al);
  D.ligne([[x0 + .1, y1 - h * .06], [x0 + w - .1, y1 - h * .06]], '#f7d2c1', .12, al);
  const n = Math.max(3, Math.round(w / 1.5));
  for (let i = 0; i < n; i++) {
    const px = x0 + w * (i + .5) / n;
    D.ligne([[px, y1 - h * .95], [px + .12, y1 - h * .55], [px - .04, y1 - h * .26]], '#8a6fd0', .06, al * .9);
    for (const d of [-1, 1]) D.ligne([[px - .04, y1 - h * .26], [px + d * .24, y1 - h * .08]], '#8a6fd0', .05, al * .9);
  }
  if (k > .03) {
    H.halo(pt[0], pt[1], (.75 + .12 * Math.sin(t * 4)) * k, DOR, .45 * k * al);
    for (const d of [-1, 1]) D.ligne([[x + d * .30, y1 + .14], [x + d * .05, y1 - h * .42]], DOR, .13, al * k);
  }
  return pt;
}
/* a nerve fibre; myelin = beads along it, k = where the signal is (0 to 1, -1 = none) */
function DOfibre(P, al, c, myelin = false, k = -1, w = .13) {
  if (al < .02) return;
  const F = H.fil(P);
  D.ligne(P, c, w, al);
  if (myelin) for (let i = 0; i < 9; i++) { const u = (i + .5) / 9, r = H.sur(F, Math.min(1, u + .038)), p = H.sur(F, Math.max(0, u - .038)); D.ligne([p, r], '#f6ecd8', w * 2.0, al * .95); D.ligne([p, r], '#e2cfa8', w * .45, al * .45); }
  if (k >= 0 && k <= 1) { const q = H.sur(F, k); H.halo(q[0], q[1], w * 3.0, c, .55 * al); D.ball(c, q[0], q[1], w * 1.35, al, ''); }
}
/* the spinal cord in section; returns the dorsal horn, on the left side */
const DOPAP = [[-.18, .12], [-.34, .34], [-.46, .52], [-.58, .48], [-.54, .24], [-.36, .06], [-.54, -.18], [-.60, -.46], [-.44, -.54], [-.28, -.32], [-.14, -.10], [.14, -.10], [.28, -.32], [.44, -.54], [.60, -.46], [.54, -.18], [.36, .06], [.54, .24], [.58, .48], [.46, .52], [.34, .34], [.18, .12]];
function DOmoelle(x, y, s, al) {
  const horn = [x - .50 * s, y + .48 * s];
  if (al < .02) return horn;
  const O = []; for (let i = 0; i <= 30; i++) { const a = i / 30 * 6.2832; O.push([x + Math.cos(a) * 1.08 * s, y + Math.sin(a) * .92 * s]); }
  D.ligne(O, '#b9c2d8', .085 * s, al, { ferme: 1, plein: '#f2f5fc' });
  D.ligne(DOPAP.map(([a, b]) => [x + a * 1.55 * s, y + b * 1.42 * s]), '#9aa6c2', .07 * s, al, { ferme: 1, plein: '#d9dfef' });
  H.disque(x, y, .08 * s, '#f2f5fc', al);
  return horn;
}
/* a small inhibitory interneuron; k = how active */
function DOinter(x, y, s, al, c, k = 0) {
  if (al < .02) return;
  if (k > .03) H.halo(x, y, s * 1.6, c, .5 * k * al);
  H.disque(x, y, s, c, al);
  H.disque(x, y, s * .70, '#ffffff', al);
  D.big('−', x, y, s * 1.35, al, { c, w: 750, note: false });
}
/* the gate of the dorsal horn: a frame with two panels that close. k = how closed */
function DOporte(x, y, s, al, k) {
  if (al < .02) return;
  for (const d of [-1, 1]) D.ligne([[x + d * .80 * s, y - .80 * s], [x + d * .80 * s, y + .80 * s]], '#aab3c8', .16 * s, al);
  const g = (1 - k) * .55 * s;
  for (const d of [-1, 1]) D.ligne([[x + d * .76 * s, y], [x + d * Math.max(.04 * s, g), y]], '#7d879f', .34 * s, al);
}
const PLANCHES = { trajet: H.planche(() => {
  const a = 1;
  const plaie = DOpeau(-6.6, -1.4, 5.4, 2.6, a, 1, 0);
  const mo = DOmoelle(3.0, 1.0, 1.6, a);
  DOfibre([[plaie[0] + .4, plaie[1] + .2], [-2.0, 1.6], [mo[0] - .1, mo[1] + .1]], a, DOR, true, -1, .16);
  DOfibre([[plaie[0] + .9, plaie[1] - .3], [-2.0, -1.4], [mo[0] + .2, mo[1] - .9]], a, '#e08a2e', false, -1, .14);
  const [[cx, cy]] = DOtete(7.4, .6, 1.25, a, .9, .5, 0);
  DOfibre([[3.0 + 1.0, 1.6], [5.2, 2.6], [cx + .2, cy - .4]], a, DOM, false, -1, .12);
}) };

function creerFilm({ at, SC, _, LG }) {
  const T = {
    no: at(0, 0, 'nocicepteurs'), qu: at(0, 1, 'quarante'), br: at(0, 2, 'bruler'),
    my: at(1, 0, 'myeline'), se: at(1, 1, 'seconde'), en: at(1, 2, 'ensuite'),
    ne: at(2, 0, 'neurone'), th: at(2, 1, 'thalamus'), co: at(2, 2, 'cortex'),
    to: at(3, 0, 'toucher'), mo: at(3, 1, 'montent'), mt: at(3, 2, 'montreal'),
    ha: at(4, 0, 'haut'), ed: at(4, 1, 'endorphines'), ma: at(4, 2, 'match'),
    pl: at(5, 0, 'plaie'), nf: at(5, 1, 'nerf'), ri: at(5, 2, 'risques'),
    ch: at(6, 0, 'chronique'), ml: at(6, 1, 'mal'), tr: at(6, 2, 'trois'),
    b1: at('bilan', 0, 'cerveau'), b2: at('bilan', 1, 'remedes'), b3: at('bilan', 2, 'malade')
  };
  const pil = (s, x, y, al, o = {}) => D.pill(s, x, y, { al, size: .42, ...o });
  const PC = { bg: '#ffd9cf', fg: '#8c2614' }, PF = { bg: '#d6e4ff', fg: '#1b3f8f' }, PV = { bg: '#d5f2e1', fg: '#0a5a33' }, PM = { bg: '#e7ddff', fg: '#4b2a9e' }, PJ = { bg: '#ffe7bf', fg: '#7a4500' }, KO = { bg: '#ffd0ca', fg: '#96170f' }, PG = { bg: '#e7ebf4', fg: '#3a4664' }, PT = { bg: '#d2f0ee', fg: '#0a5a54' };

  return {
    /* the sensors in the skin, and the channel they carry */
    0(t) {
      const v = D.v, a = app(t, SC[0].t0 + .1, .6), no = app(t, T.no - .3, 1.0), qu = app(t, T.qu - .3, 1.0), br = app(t, T.br - .3, 1.0);
      const plaie = DOpeau(v ? 0 : -5.2, v ? 3.4 : .8, v ? 9.4 : 10.6, v ? 2.8 : 3.2, a, qu, t);
      D.nom(_('terminaisons libres', 'free endings'), v ? 0 : -5.2, v ? .9 : -2.4, [plaie[0] - (v ? 2.4 : 2.8), plaie[1] - .3], { al: a * no, size: v ? .3 : .42, ...PM });
      const mx = v ? 0 : 6.6, my = v ? -1.6 : 1.2;
      H.mod('ca_ouvert', mx, my, v ? .85 : 1.15, a * qu);
      H.ion('Na⁺', mx - (v ? .9 : 1.2), my + (v ? 1.0 : 1.3), a * qu, v ? .8 : 1.0);
      H.ion('Ca²⁺', mx + (v ? .9 : 1.2), my + (v ? .8 : 1.1), a * qu, v ? .8 : 1.0);
      pil(_('au-dessus de 45 °C, le canal s’ouvre', 'above 45 °C the channel opens'), mx, v ? -3.2 : -1.6, a * qu, { size: v ? .28 : .4, ...PC, w: 750 });
      pil(_('le piment ouvre le même canal', 'chili opens the same channel'), mx, v ? -4.3 : -2.7, a * br, { size: v ? .28 : .4, ...PJ });
      pil(_(v ? 'des capteurs, pas|des blessures' : 'des capteurs, pas des blessures', v ? 'sensors, not|wounds' : 'sensors, not wounds'), v ? 0 : -5.2, v ? -5.4 : -3.4, a * no, { size: v ? .28 : .4, ...PG });
    },
    /* two fibres, two speeds */
    1(t) {
      const v = D.v, a = app(t, SC[1].t0 + .1, .6), my = app(t, T.my - .3, 1.0), se = app(t, T.se - .3, 1.0), en = app(t, T.en - .3, 1.0);
      const plaie = DOpeau(v ? -3.2 : -9.0, v ? 4.6 : 2.4, v ? 3.6 : 4.4, v ? 1.6 : 1.8, a, 1, t);
      const mo = DOmoelle(v ? 3.2 : 8.8, v ? 4.2 : 1.9, v ? .85 : 1.25, a);
      const u1 = (t * .55) % 1, u2 = (t * .13) % 1;
      const A = v ? [[plaie[0] + 1.0, plaie[1] + .3], [0, 4.4], [mo[0], mo[1]]] : [[plaie[0] + 1.6, plaie[1] + .3], [-1.0, 3.0], [mo[0], mo[1]]];
      const C = v ? [[plaie[0] + 1.0, plaie[1] - .4], [0, 3.0], [mo[0] + .2, mo[1] - 1.0]] : [[plaie[0] + 1.6, plaie[1] - .4], [-1.0, 1.5], [mo[0] + .2, mo[1] - 1.3]];
      DOfibre(A, a * my, DOR, true, my > .6 ? u1 : -1, v ? .13 : .15);
      DOfibre(C, a * se, '#e08a2e', false, se > .6 ? u2 : -1, v ? .12 : .14);
      pil(_(v ? 'fibre A delta|10 à 30 m/s' : 'fibre A delta : 10 à 30 m/s', v ? 'A delta fibre|10 to 30 m/s' : 'A delta fibre: 10 to 30 m/s'), v ? 0 : -2.4, v ? 2.4 : 3.4, a * my, { size: v ? .28 : .4, ...PC, w: 750 });
      pil(_(v ? 'fibre C|0,5 à 2,5 m/s' : 'fibre C : 0,5 à 2,5 m/s', v ? 'C fibre|0.5 to 2.5 m/s' : 'C fibre: 0.5 to 2.5 m/s'), v ? 0 : -2.4, v ? -.4 : -3.0, a * se, { size: v ? .28 : .4, ...PJ, w: 750 });
      pil(_('le coup sec d’abord', 'the sharp hit first'), v ? 0 : 6.0, v ? -2.3 : -2.2, a * en, { size: v ? .3 : .42, ...PC });
      pil(_('la brûlure sourde ensuite', 'the dull burn afterwards'), v ? 0 : 6.0, v ? -3.4 : -3.3, a * en, { size: v ? .3 : .42, ...PJ });
      pil(_('la myéline fait toute la différence', 'myelin makes all the difference'), v ? 0 : -8.6, v ? -4.6 : -2.6, a * my, { size: v ? .28 : .38, ...PG });
    },
    /* the relay, the crossing, the thalamus, the cortex */
    2(t) {
      const v = D.v, a = app(t, SC[2].t0 + .1, .6), ne = app(t, T.ne - .3, 1.0), th = app(t, T.th - .3, 1.0), co = app(t, T.co - .3, 1.0);
      const mo = DOmoelle(v ? -2.6 : -7.6, v ? 4.0 : .4, v ? 1.0 : 1.45, a);
      DOfibre([[mo[0] - (v ? 1.6 : 2.4), mo[1] - (v ? .8 : 1.2)], [mo[0] - .6, mo[1] - .1], [mo[0], mo[1]]], a, DOR, true, -1, v ? .12 : .14);
      D.nom(_('deuxième neurone', 'second neuron'), v ? 1.6 : -3.4, v ? 5.2 : 3.2, [mo[0] + (v ? .9 : 1.3), mo[1] - (v ? .5 : .7)], { al: a * ne, size: v ? .28 : .4, ...PV });
      const [[cx, cy], [tx, ty]] = DOtete(v ? 1.8 : 6.0, v ? .6 : .9, v ? .95 : 1.35, a, co, th, t);
      DOfibre([[mo[0] + (v ? .9 : 1.3), mo[1] - (v ? .5 : .7)], [v ? .2 : 0, v ? 2.8 : 1.4], [tx - (v ? .3 : .5), ty - (v ? .2 : .3)]], a * th, DOM, false, th > .5 ? (t * .25) % 1 : -1, v ? .11 : .13);
      D.nom(_('thalamus', 'thalamus'), v ? -2.0 : 2.0, v ? .2 : -1.6, [tx, ty], { al: a * th, size: v ? .28 : .4, ...PM });
      D.nom(_('cortex', 'cortex'), v ? 2.6 : 10.0, v ? 2.6 : 3.2, [cx, cy], { al: a * co, size: v ? .3 : .42, ...PC });
      pil(_(v ? 'la douleur naît là-haut,|pas dans la plaie' : 'la douleur naît là-haut, pas dans la plaie', v ? 'pain is born up there,|not in the wound' : 'pain is born up there, not in the wound'), v ? 0 : 0, v ? -2.6 : -3.0, a * co, { size: v ? .28 : .42, ...PF, w: 750 });
      pil(_('le réflexe de retrait, lui, part de la moelle', 'the withdrawal reflex leaves from the cord'), v ? 0 : 0, v ? -3.8 : -3.9, a * ne, { size: v ? .26 : .36, ...PG });
    },
    /* the gate */
    3(t) {
      const v = D.v, a = app(t, SC[3].t0 + .1, .6), to = app(t, T.to - .3, 1.0), mo = app(t, T.mo - .3, 1.2), mt = app(t, T.mt - .3, 1.0);
      const rx = v ? -1.2 : -1.6, ry = v ? 2.6 : .4;                               /* the relay neuron */
      DOfibre(v ? [[-5.0, .6], [-3.4, 1.6], [rx - .5, ry - .3]] : [[-10.4, -1.8], [-6.0, -.8], [rx - .6, ry - .3]], a, DOR, true, (t * .4) % 1, v ? .12 : .15);
      const ix = rx - (v ? .5 : .7), iy = ry + (v ? 1.3 : 1.5);                     /* the inhibitory interneuron */
      DOfibre(v ? [[-5.0, 5.0], [-3.6, 4.2], [ix - .4, iy + .2]] : [[-10.4, 3.0], [-6.4, 2.4], [ix - .7, iy + .2]], a * to, DOB, true, to > .5 ? (t * .5) % 1 : -1, v ? .15 : .19);
      H.disque(rx, ry, v ? .42 : .5, '#efe6ff', a); H.disque(rx, ry, v ? .3 : .36, DOM, a * .9);
      DOinter(ix, iy, v ? .34 : .42, a * to, DOV, mo);
      if (mo > .05) D.ligne([[ix + (v ? .1 : .14), iy - (v ? .5 : .6)], [rx - (v ? .05 : .06), ry + (v ? .5 : .6)]], DOV, .09, a * mo, { fleche: 1 });
      DOporte(rx + (v ? 1.6 : 2.2), ry + (v ? .2 : .3), v ? .9 : 1.2, a, mo);
      DOfibre([[rx + (v ? .5 : .6), ry + (v ? .1 : .15)], [rx + (v ? 2.9 : 4.0), ry + (v ? .6 : .9)], [rx + (v ? 4.0 : 6.4), ry + (v ? 1.6 : 2.4)]], a, DOM, false, mo < .5 ? (t * .3) % 1 : -1, v ? .11 : .13);
      D.nom(_('fibres du toucher', 'touch fibres'), v ? 1.0 : -6.6, v ? 5.4 : 3.4, [ix - (v ? 1.2 : 2.0), iy + (v ? .5 : .8)], { al: a * to, size: v ? .28 : .4, ...PF });
      D.nom(_('interneurone inhibiteur', 'inhibitory interneuron'), v ? 2.6 : 4.2, v ? 4.0 : 3.4, [ix, iy], { al: a * mo, size: v ? .26 : .38, ...PV });
      D.nom(_('fibre de la douleur', 'pain fibre'), v ? -2.0 : -8.0, v ? .2 : -3.0, [rx - (v ? 1.6 : 2.4), ry - (v ? .7 : .9)], { al: a, size: v ? .26 : .38, ...PC });
      pil(_('frotter ferme en partie la porte', 'rubbing partly closes the gate'), v ? 0 : 5.4, v ? -2.0 : -1.0, a * mo, { size: v ? .3 : .42, ...PV, w: 750 });
      pil(_('moins de signaux montent', 'fewer signals climb'), v ? 0 : 5.4, v ? -3.2 : -2.2, a * mo, { size: v ? .28 : .4, ...PM });
      pil(_(v ? 'Melzack, à Montréal,|et Wall, en 1965' : 'Melzack, à Montréal, et Wall, en 1965', v ? 'Melzack, in Montreal,|and Wall, in 1965' : 'Melzack, in Montreal, and Wall, in 1965'), v ? 0 : -3.0, v ? -4.6 : -3.4, a * mt, { size: v ? .28 : .4, ...PG });
    },
    /* the brain turns the volume down */
    4(t) {
      const v = D.v, a = app(t, SC[4].t0 + .1, .6), ha = app(t, T.ha - .3, 1.0), ed = app(t, T.ed - .3, 1.0), ma = app(t, T.ma - .3, 1.0);
      const [[cx, cy]] = DOtete(v ? -1.8 : -7.0, v ? 3.8 : 1.4, v ? .85 : 1.2, a, .35, 0, t);
      const mo = DOmoelle(v ? 2.0 : 4.6, v ? -.6 : -1.2, v ? .85 : 1.2, a);
      const P = [[cx + (v ? .4 : .6), cy - (v ? 1.2 : 1.7)], [v ? 0 : -1.4, v ? 1.6 : .2], [mo[0] + (v ? .2 : .3), mo[1] + (v ? .1 : .2)]];
      DOfibre(P, a * ha, DOT, false, -1, v ? .12 : .14);
      const F = H.fil(P);
      for (let i = 0; i < 4; i++) { const u = ((t * .2 + i / 4) % 1), q = H.sur(F, u); D.ball(DOT, q[0], q[1], v ? .15 : .18, a * ed * Math.min(1, u * 6, (1 - u) * 6), ''); }
      D.nom(_('endorphines', 'endorphins'), v ? -2.2 : -1.6, v ? -.2 : 2.5, [H.sur(F, .55)[0], H.sur(F, .55)[1]], { al: a * ed, size: v ? .3 : .42, ...PT });
      DOporte(mo[0] + (v ? 1.6 : 2.3), mo[1] - (v ? .3 : .4), v ? .8 : 1.1, a * ed, ed);
      pil(_('le contrôle descendant serre la porte', 'descending control tightens the gate'), v ? 0 : 4.0, v ? -2.8 : 3.5, a * ha, { size: v ? .28 : .42, ...PT, w: 750 });
      pil(_(v ? 'le joueur finit son match|sans rien sentir' : 'le joueur finit son match sans rien sentir', v ? 'the player finishes the game|feeling nothing' : 'the player finishes the game feeling nothing'), v ? 0 : 6.6, v ? -4.0 : .6, a * ma, { size: v ? .28 : .4, ...PG });
      pil(_('les opioïdes du corps', 'the body’s own opioids'), v ? 0 : 8.8, v ? -5.1 : -1.6, a * ed, { size: v ? .28 : .4, ...PM });
    },
    /* three medicines, three floors */
    5(t) {
      const v = D.v, a = app(t, SC[5].t0 + .1, .6), K = [app(t, T.pl - .4, 1.0), app(t, T.nf - .4, 1.0), app(t, T.ri - .4, 1.0)];
      const P = v ? [[0, 3.6], [0, .2], [0, -3.2]] : [[-7.8, 0], [0, 0], [7.8, 0]];
      const CW = v ? 10.6 : 7.4, CH = v ? 3.2 : 7.4;
      P.forEach(([x, y], i) => H.carte(x, y, CW, CH, a * K[i], '#f3f6fd', .4, 0));
      const [x0, y0] = P[0];
      DOpeau(x0 - (v ? 3.2 : 0), y0 + (v ? .2 : 2.2), v ? 3.0 : 4.6, v ? 1.4 : 1.8, a * K[0], 1, t);
      pil(_('l’ibuprofène : à la plaie', 'ibuprofen: at the wound'), x0 + (v ? 1.6 : 0), y0 - (v ? .9 : .3), a * K[0], { size: v ? .28 : .38, ...PC });
      pil(_('il calme les prostaglandines', 'it calms the prostaglandins'), x0 + (v ? 1.6 : 0), y0 - (v ? 1.9 : 1.6), a * K[0], { size: v ? .24 : .34, ...PG });
      const [x1, y1] = P[1];
      DOfibre([[x1 - (v ? 4.4 : 2.6), y1 + (v ? .2 : 2.4)], [x1 - (v ? 1.6 : 0), y1 + (v ? .2 : 2.0)]], a * K[1], DOR, true, -1, v ? .13 : .16);
      D.croix(x1 - (v ? 3.0 : 1.3), y1 + (v ? .2 : 2.2), v ? .38 : .5, a * K[1], DON);
      pil(_('l’anesthésique : sur le nerf', 'the anaesthetic: on the nerve'), x1 + (v ? 1.2 : 0), y1 - (v ? .9 : .3), a * K[1], { size: v ? .28 : .38, ...PF });
      pil(_('plus aucun signal ne part', 'no signal leaves at all'), x1 + (v ? 1.2 : 0), y1 - (v ? 1.9 : 1.6), a * K[1], { size: v ? .24 : .34, ...PG });
      const [x2, y2] = P[2];
      DOtete(x2 - (v ? 3.4 : 0), y2 + (v ? .2 : 2.0), v ? .5 : .78, a * K[2], .25, .25, t);
      pil(_('les opioïdes : au relais', 'opioids: at the relay'), x2 + (v ? 1.2 : 0), y2 - (v ? .9 : .6), a * K[2], { size: v ? .28 : .38, ...PM });
      pil(_('efficaces, et risqués', 'effective, and risky'), x2 + (v ? 1.2 : 0), y2 - (v ? 1.9 : 1.9), a * K[2], { size: v ? .24 : .34, ...KO });
    },
    /* the alarm that stays on */
    6(t) {
      const v = D.v, a = app(t, SC[6].t0 + .1, .6), ch = app(t, T.ch - .3, 1.0), ml = app(t, T.ml - .3, 1.0), tr = app(t, T.tr - .3, 1.0);
      const ax = v ? 0 : -6.6, ay = v ? 3.6 : 1.2;
      H.disque(ax, ay, v ? .9 : 1.2, '#ffd0ca', a * ch);
      H.disque(ax, ay, v ? .62 : .84, '#f7a99e', a * ch);
      D.big('!', ax, ay, v ? .9 : 1.2, a * ch, { c: '#96170f', w: 750, note: false });
      for (let i = 0; i < 3; i++) H.halo(ax, ay, (v ? 1.1 : 1.5) + i * .5 + .25 * Math.sin(t * 2.4 - i), DOR, .22 * a * ch * (1 - i * .25));
      pil(_(v ? 'plus de 3 à 6 mois :|douleur chronique' : 'plus de 3 à 6 mois : douleur chronique', v ? 'more than 3 to 6 months:|chronic pain' : 'more than 3 to 6 months: chronic pain'), v ? 0 : -6.6, v ? 1.4 : -2.0, a * ch, { size: v ? .3 : .42, ...KO, w: 750 });
      const mo = DOmoelle(v ? -2.0 : 2.0, v ? -.6 : 1.4, v ? .8 : 1.15, a * ml);
      if (ml > .05) H.halo(mo[0] + (v ? .5 : .7), mo[1] - (v ? .2 : .3), (v ? .8 : 1.1) * (1 + .1 * Math.sin(t * 3)), DOR, .4 * ml * a);
      DOfibre([[mo[0] - (v ? 1.8 : 2.6), mo[1] - (v ? .6 : .9)], [mo[0] - .5, mo[1] - .2], [mo[0], mo[1] - .1]], a * ml, DOB, true, (t * .4) % 1, v ? .13 : .16);
      D.nom(_('un simple toucher suffit', 'a simple touch is enough'), v ? 1.8 : 6.0, v ? -.6 : 1.8, [mo[0] + (v ? .5 : .7), mo[1] - (v ? .2 : .3)], { al: a * ml, size: v ? .26 : .38, ...PF });
      pil(_('le relais est devenu trop sensible', 'the relay has become too sensitive'), v ? 0 : 1.4, v ? -2.8 : -2.2, a * ml, { size: v ? .28 : .4, ...PC });
      pil(_(v ? 'au Canada : 1 personne sur 5,|1 sur 3 après 65 ans' : 'au Canada : 1 personne sur 5, et 1 sur 3 après 65 ans', v ? 'in Canada: 1 person in 5,|1 in 3 after 65' : 'in Canada: 1 person in 5, and 1 in 3 after 65'), v ? 0 : 1.4, v ? -4.2 : -3.4, a * tr, { size: v ? .28 : .4, ...PG, w: 750 });
    },
    bilan(t) {
      const v = D.v, a = app(t, SC.bilan.t0 + .1, .6), K = [app(t, SC.bilan.t0 + .2, 1.0), app(t, T.b2 - .4, 1.0), app(t, T.b3 - .4, 1.0)];
      const P = v ? [[0, 3.5], [0, -.3], [0, -4.0]] : [[-7.8, 0], [0, 0], [7.8, 0]];
      const CW = v ? 10.6 : 7.4, CH = v ? 3.2 : 7.4;
      P.forEach(([x, y], i) => H.carte(x, y, CW, CH, a * K[i], '#f3f6fd', .4, 0));
      const [x0, y0] = P[0];
      DOpeau(x0 - (v ? 3.2 : 0), y0 + (v ? .4 : 2.6), v ? 2.8 : 4.2, v ? 1.2 : 1.5, a * K[0], 1, t);
      DOtete(x0 - (v ? 3.2 : 0), y0 - (v ? 1.0 : .2), v ? .42 : .7, a * K[0], .8, .4, t);
      pil(_('capteurs, fibres, relais, cerveau', 'sensors, fibres, relay, brain'), x0 + (v ? 1.6 : 0), y0 + (v ? .5 : -1.8), a * K[0], { size: v ? .26 : .36, ...PC });
      pil(_('la douleur est une alarme', 'pain is an alarm'), x0 + (v ? 1.6 : 0), y0 - (v ? .7 : 2.8), a * K[0], { size: v ? .26 : .36, ...PG });
      const [x1, y1] = P[1];
      DOporte(x1 - (v ? 3.2 : 0), y1 + (v ? .2 : 2.2), v ? .72 : 1.0, a * K[1], .75);
      pil(_('la porte, les endorphines, l’attention', 'the gate, endorphins, attention'), x1 + (v ? 1.4 : 0), y1 + (v ? .5 : .2), a * K[1], { size: v ? .26 : .36, ...PV });
      pil(_('chaque étage peut être réglé', 'every floor can be tuned'), x1 + (v ? 1.4 : 0), y1 - (v ? .8 : 1.4), a * K[1], { size: v ? .24 : .34, ...PT });
      const [x2, y2] = P[2];
      H.disque(x2 - (v ? 3.4 : 0), y2 + (v ? .2 : 2.0), v ? .62 : .85, '#ffd0ca', a * K[2]);
      D.big('!', x2 - (v ? 3.4 : 0), y2 + (v ? .2 : 2.0), v ? .7 : .95, a * K[2], { c: '#96170f', w: 750, note: false });
      pil(_('une douleur qui dure reste vraie', 'pain that lasts is still real'), x2 + (v ? 1.2 : 0), y2 + (v ? .5 : -.9), a * K[2], { size: v ? .26 : .36, ...KO });
      pil(_('c’est l’alarme qui est malade', 'it is the alarm that is sick'), x2 + (v ? 1.2 : 0), y2 - (v ? .7 : 2.3), a * K[2], { size: v ? .24 : .34, ...PG });
    }
  };
}
