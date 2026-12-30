/* "Le climat qui déplace les espèces": trois sorties, la bande qui remonte, le calendrier décalé, ceux qui ne peuvent pas partir, la glace, gagnants et perdants, et ce qui aide. */
Bio.charge('photos/tique photos/opossum_neige photos/mesangeai photos/omble photos/crapet photos/ours_blanc photos/pika photos/caribou');

const CMVERT = '#3f7a3c', CMEAU = '#8fb8d8', CMROUGE = '#b23a2e', CMGRIS = '#9aa7b2', CMFROID = '#7fa8d8', CMCHAUD = '#e0a24a';

const CMcercle = (x, y, rx, ry, n = 26, rot = 0) => Array.from({ length: n }, (_, i) => {
  const a = i / n * 2 * Math.PI, u = rx * Math.cos(a), v = ry * Math.sin(a);
  return [x + u * Math.cos(rot) - v * Math.sin(rot), y + u * Math.sin(rot) + v * Math.cos(rot)];
});
const CMforme = (P, c, al = 1, w = .04) => { if (al < .02) return; D.ligne(P, sombre(c, .25), w, al, { ferme: 1, plein: c }); };

/* a tree seen from the side, growing up from its base */
const CMarbre = (x, y, h, al = 1, c = CMVERT, pointu = 0) => {
  if (al < .02) return;
  D.ligne([[x, y], [x - h * .04, y + h * .55]], '#7a6342', h * .10, al);
  if (pointu) CMforme([[x - h * .26, y + h * .50], [x, y + h * 1.0], [x + h * .26, y + h * .50]], c, al, .035);
  else CMforme(CMcercle(x, y + h * .72, h * .30, h * .26, 20), c, al, .035);
};

/* a map of a province: land, with water along the bottom */
const CMcarte = (x, y, w, h, al = 1) => {
  if (al < .02) return;
  D.plaque(x, y, w, h, '#e4ddc8', al * .95, .22);
  D.ligne([[x - w / 2, y - h / 2 + h * .10], [x + w / 2, y - h / 2 + h * .10], [x + w / 2, y - h / 2], [x - w / 2, y - h / 2]], sombre(CMEAU, .2), .02, al * .9, { ferme: 1, plein: CMEAU });
};

/* a horizontal climate band across the map, clipped to its width */
const CMbande = (x, y, w, yb, ep, c, al) => {
  if (al < .02) return;
  D.ligne([[x - w / 2, yb - ep / 2], [x + w / 2, yb - ep / 2], [x + w / 2, yb + ep / 2], [x - w / 2, yb + ep / 2]], c, .02, al * .55, { ferme: 1, plein: c });
};

/* a thermometer, filled to part of its height */
const CMthermo = (x, y, s, part, al = 1) => {
  if (al < .02) return;
  D.ligne([[x, y - s * .55], [x, y + s * .55]], '#e8eaec', s * .26, al);
  D.ligne([[x, y - s * .55], [x, y - s * .55 + s * 1.1 * cl(part)]], CMROUGE, s * .18, al);
  D.ball_([x, y - s * .62], s * .22, CMROUGE, al);
  for (let i = 0; i < 4; i++) D.ligne([[x + s * .16, y - s * .34 + i * s * .28], [x + s * .30, y - s * .34 + i * s * .28]], '#9aa7b2', s * .04, al * .8);
};

/* a lake in cross section: a warm top layer and a cold deep layer */
const CMlac = (x, y, w, h, part, al = 1) => {
  if (al < .02) return;
  const P = [[x - w / 2, y + h / 2], [x + w / 2, y + h / 2], [x + w * .34, y - h / 2], [x - w * .34, y - h / 2]];
  D.ligne(P, sombre(CMEAU, .3), .05, al, { ferme: 1, plein: melange(CMFROID, CMCHAUD, .15) });
  const yf = y + h / 2 - h * (1 - part) * .55;
  D.ligne([[x - w / 2 + (yf - y + h / 2) * .0, yf], [x + w / 2, yf]], '#ffffff', .04, al * .5);
  const Q = [[x - w / 2 + (h / 2 + y - yf) * .16, yf], [x + w / 2 - (h / 2 + y - yf) * .16, yf], [x + w * .34, y - h / 2], [x - w * .34, y - h / 2]];
  CMforme(Q, CMFROID, al, .03);
};

/* a small bird, side on */
const CMoiseau = (x, y, s, al = 1, c = '#6b7a88') => {
  if (al < .02) return;
  CMforme(CMcercle(x, y, s * .42, s * .26, 18, .18), c, al, s * .05);
  CMforme(CMcercle(x + s * .40, y + s * .16, s * .18, s * .16, 14), c, al, s * .05);
  D.ligne([[x + s * .56, y + s * .16], [x + s * .76, y + s * .10], [x + s * .56, y + s * .06]], '#d8a13a', s * .03, al, { ferme: 1, plein: '#e8b84a' });
  D.ligne([[x - s * .40, y + s * .04], [x - s * .86, y + s * .22], [x - s * .80, y - s * .06]], sombre(c, .25), s * .04, al, { ferme: 1, plein: sombre(c, .12) });
  D.ball_([x + s * .46, y + s * .20], s * .05, '#2b3640', al);
};

/* a caterpillar on a leaf */
const CMchenille = (x, y, s, al = 1) => {
  if (al < .02) return;
  for (let i = 0; i < 5; i++) CMforme(CMcercle(x - s * .34 + i * s * .17, y + (i % 2 ? s * .03 : 0), s * .12, s * .11, 12), '#8fbb52', al, s * .03);
  D.ball_([x + s * .44, y + s * .04], s * .03, '#2b3640', al);
};

/* sea ice broken into floes */
const CMglace = (x0, x1, y, part, al = 1) => {
  if (al < .02) return;
  const n = 9, l = (x1 - x0) / n;
  for (let i = 0; i < n; i++) {
    if (hasard(i * 13 + 2) > part) continue;
    const cx = x0 + (i + .5) * l + (hasard(i * 5) - .5) * l * .3;
    CMforme(CMcercle(cx, y, l * .48, l * .30, 10, (hasard(i) - .5) * .4), '#f2f6fa', al, .03);
  }
};

function creerFilm({ at, SC, _, LG }) {
  const K = (s, M) => { const o = { s: at(s, 0, 0) }; M.forEach((m, i) => m.split(' ').forEach(x => { o[x] = at(s, i, x); })); return o; };
  const a = K(0, ['trois sorties', 'bouger suivre', 'adapter generations', 'disparaitre place', 'canada deuxquatre']),
    b = K(1, ['bande remonte', 'dixsept decennie', 'montagne metres', 'tique ontario', 'opossum nord']),
    c = K(2, ['printemps avance', 'onze jours', 'chenilles tot', 'migrateur tard', 'mesangeai algonquin']),
    d = K(3, ['froid profond', 'touladi lacs', 'vingt metres2', 'pika sommet', 'nulle aller']),
    e = K(4, ['glace tard2', 'troissemaines quatrevingt', 'ours mille', 'jeune survie', 'attendre chasser']),
    f = K(5, ['gagnants perdants', 'achigan cinqcents', 'communaute quatrevingttreize', 'caribou recule', 'rares reculer']),
    g = K(6, ['chiffre decide', 'corridors nord2', 'ombre ruisseaux', 'noter observations', 'toi gestes']),
    z = K('bilan', ['bouger2', 'calendrier2', 'coince2', 'echange2', 'aider2']);
  const OR = { bg: '#ffecc2', fg: '#6d4800' }, BL = { bg: '#dbe6fb', fg: '#1f3f9e' }, VE = { bg: '#d9efdf', fg: '#1d5c33' }, VI = { bg: '#e8dffa', fg: '#4a2a94' }, RO = { bg: '#f8ddd8', fg: '#8f1f1b' }, BR = { bg: '#efe2cf', fg: '#6b4421' };
  const pil = (s, x, y, al = 1, o = {}) => D.pill(s, x, y, { al, size: .52, ...o });
  const pale = (al = 1) => Nat.bande(D.bords.h + .5, D.bords.b - .5, ['#f7f6f2', '#e9ece6'], al);

  return {
    /* three ways out, and how fast it is warming */
    0(t) {
      const v = D.v; pale();
      const k0 = show(t, a.s), kb = show(t, a.bouger - .1), kad = show(t, a.adapter - .1), kd = show(t, a.disparaitre - .1), kc = show(t, a.canada - .1);
      const T = [
        [kb, _('bouger', 'move'), _(v ? 'suivre la zone|qui convient' : 'suivre la zone qui convient', v ? 'follow the zone|that suits it' : 'follow the zone that suits it'), VE, (x, y, s) => {
          CMarbre(x - s * .55, y - s * .55, s * .9, 1, CMVERT, 1);
          D.arrow(x - s * .05, y + s * .1, x + s * .62, y + s * .1, 1, '#1d5c33', s * .11);
        }],
        [kad, _('s’adapter', 'adapt'), _(v ? 'changer, sur|des générations' : 'changer, sur des générations', v ? 'change, over|generations' : 'change, over generations'), BL, (x, y, s) => {
          [0, 1, 2].forEach(i => CMoiseau(x - s * .5 + i * s * .5, y - s * .3 + i * s * .3, s * .5, 1, melange('#9aa7b2', '#2a6fb0', i / 2)));
        }],
        [kd, _('disparaître', 'disappear'), _(v ? 'la population|s’éteint ici' : 'la population s’éteint ici', v ? 'the population|dies out here' : 'the population dies out here'), RO, (x, y, s) => {
          CMarbre(x, y - s * .55, s * .9, .25, CMVERT, 1);
          D.croix(x, y + s * .05, s * .55, .9, CMROUGE);
        }]
      ];
      T.forEach(([k, nom, texte, col, dessin], i) => {
        if (k < .02) return;
        const x = v ? 0 : -6.6 + i * 6.6, y = v ? 3.3 - i * 2.5 : 1.1, w = v ? 9.6 : 6.2;
        D.plaque(x, y, w, v ? 2.1 : 4.4, '#ffffff', k * .92, .18);
        dessin(x - (v ? 3.3 : 0), y + (v ? .05 : 1.0), v ? .80 : 1.1);
        D.big(nom, x + (v ? .9 : 0), y + (v ? .42 : -.55), v ? .36 : .48, k, { c: col.fg, w: 800 });
        D.big(texte, x + (v ? .9 : 0), y - (v ? .36 : 1.45), v ? .34 : .32, k, { c: '#3b4650', w: 500 });
      });
      pil(_(v ? 'quand le climat change,|trois sorties seulement' : 'quand le climat change, une espèce n’a que trois sorties', v ? 'when the climate changes,|only three ways out' : 'when the climate changes, a species has only three ways out'), 0, v ? 5.3 : 3.5, k0, { ...BL, size: v ? .34 : .48 });
      if (kc > .02) {
        CMthermo(v ? -4.6 : -9.0, v ? -3.6 : -2.6, v ? 1.6 : 2.0, .78, kc);
        pil(_(v ? 'le Canada s’est réchauffé|de 2,4 °C depuis 1948' : 'le Canada s’est réchauffé de 2,4 °C depuis 1948, environ deux fois la moyenne du monde', v ? 'Canada has warmed|2.4 °C since 1948' : 'Canada has warmed by 2.4 °C since 1948, about twice the world average'), v ? .6 : .8, v ? -3.6 : -2.6, kc, { ...RO, size: v ? .30 : .44 });
      }
    },

    /* the climate band moves north, and some species follow */
    1(t) {
      const v = D.v; pale();
      const k0 = show(t, b.s), kd = show(t, b.dixsept - .1), km = show(t, b.montagne - .1), kt = show(t, b.tique - .1), ko = show(t, b.opossum - .1);
      const mx = v ? 0 : -5.8, my = v ? 2.2 : 0, mw = v ? 8.0 : 9.0, mh = v ? 5.2 : 6.2;
      CMcarte(mx, my, mw, mh, k0);
      const monte = ez(seg(t, b.dixsept - .1, b.dixsept + 2.4));
      [0, 1, 2].forEach(i => {
        const yb = my - mh * .32 + i * mh * .28 + monte * mh * .14;
        CMbande(mx, my, mw * .92, yb, mh * .16, [CMCHAUD, '#cbb96a', CMFROID][i], k0);
      });
      if (monte > .1) D.arrow(mx + mw * .40, my - mh * .14, mx + mw * .40, my + mh * .18, monte * k0, '#8f1f1b', .10);
      if (kt > .02) { Bio.img('tique', mx - mw * .30, my + mh * .26, v ? 1.6 : 2.2, { al: kt * .95 }); }
      if (ko > .02) { Bio.img('opossum_neige', mx + mw * .08, my - mh * .26, v ? 2.6 : 3.6, { al: ko * .95 }); }
      D.pill(_('le nord', 'north'), mx - mw * .34, my + mh / 2 - (v ? .40 : .45), { al: k0 * .85, size: v ? .26 : .32, bg: '#ffffff', fg: '#3b4650' });
      pil(_(v ? 'la bande de climat|remonte vers le nord' : 'la bande de climat qui convient à une espèce remonte vers le nord', v ? 'the climate band|moves north' : 'the band of climate that suits a species is moving north'), 0, v ? 5.3 : 3.5, k0, { ...BL, size: v ? .34 : .48 });
      const LIG = [[kd, _(v ? 'en moyenne 17 km|par décennie' : 'les aires se déplacent en moyenne de 17 km par décennie vers les pôles', v ? 'on average 17 km|a decade' : 'ranges move on average 17 km a decade towards the poles'), VE],
      [km, _(v ? 'et 11 m par décennie|en altitude' : 'et de 11 m par décennie vers le haut, en montagne', v ? 'and 11 m a decade|uphill' : 'and 11 m a decade uphill, in the mountains'), OR],
      [kt, _(v ? 'la tique : 46 km par année' : 'la tique à pattes noires avance d’environ 46 km par année en Ontario', v ? 'the tick: 46 km a year' : 'the blacklegged tick advances about 46 km a year in Ontario'), VI],
      [ko, _(v ? 'l’opossum hiverne au nord' : 'l’opossum d’Amérique passe l’hiver de plus en plus au nord, les oreilles gelées', v ? 'the opossum winters north' : 'the Virginia opossum winters further and further north, with frozen ears'), RO]];
      LIG.forEach(([k, s2, col], i) => { if (k < .02) return; pil(s2, v ? 0 : 6.6, v ? [-1.8, -3.0, -4.1, -5.1][i] : 2.2 - i * 1.3, k, { ...col, size: v ? .28 : .40 }); });
    },

    /* the calendar goes out of step */
    2(t) {
      const v = D.v; pale();
      const k0 = show(t, c.s), ko = show(t, c.onze - .1), kch = show(t, c.chenilles - .1), km = show(t, c.migrateur - .1), kme = show(t, c.mesangeai - .1);
      if (kme < .5) {
        const gx = v ? 0 : -4.6, gy = v ? 2.6 : 1.1, gw = v ? 9.4 : 12.4, gh = v ? 4.0 : 4.6;
        D.plaque(gx, gy, gw, gh, '#ffffff', k0 * .92, .16);
        const dec = ez(seg(t, c.chenilles - .1, c.chenilles + 2.0)) * (v ? 1.5 : 2.0);
        const g = D.graphe({ x: gx, y: gy + (v ? .05 : .1), w: gw - (v ? 1.4 : 2.0), h: gh - (v ? 1.9 : 2.2), xmin: 0, xmax: 60, ymin: 0, ymax: 1.15, xs: [0, 20, 40, 60], ys: [], size: v ? .30 : .34, xt: _('jours de printemps', 'days of spring') });
        g.axes(1);
        const cloche = (c0, l) => Array.from({ length: 41 }, (_2, i) => { const x = i * 1.5; return [x, Math.exp(-Math.pow((x - c0) / l, 2))]; });
        g.trace(cloche(32 - dec * 7, 7), '#6a9a3a', 1e9, k0);
        g.trace(cloche(32, 6), '#2a6fb0', 1e9, k0 * .95);
        CMchenille(...g.P(32 - dec * 7, 1.05), v ? .9 : 1.2, k0);
        CMoiseau(...g.P(32, 1.05), v ? .9 : 1.2, k0 * (km > .02 ? 1 : .9), '#2a6fb0');
        D.big(_('les chenilles', 'the caterpillars'), ...g.P(10, .62), v ? .34 : .34, k0, { c: '#4b7a22', w: 700 });
        D.big(_('les oisillons', 'the chicks'), ...g.P(52, .62), v ? .34 : .34, k0, { c: '#1f3f9e', w: 700 });
        if (dec > .3) D.arrow(...g.P(32, .30), ...g.P(32 - dec * 7, .30), k0, '#8f1f1b', .09);
      } else {
        Bio.img('mesangeai', v ? 0 : -5.6, v ? 2.4 : 1.0, v ? 4.6 : 6.4, { al: kme * .95 });
        const R = [_(v ? 'il cache sa nourriture|dans les arbres' : 'il cache sa nourriture dans les arbres, comme dans un congélateur', v ? 'it hides food|in the trees' : 'it hides its food in the trees, as in a freezer'),
        _(v ? 'les automnes doux|font pourrir les réserves' : 'les automnes doux font geler puis dégeler les réserves, qui pourrissent', v ? 'mild autumns|spoil the stores' : 'mild autumns freeze and thaw the stores, which spoil'),
        _(v ? 'à Algonquin, moitié moins|en quarante ans' : 'dans le parc Algonquin, il en reste moitié moins en quarante ans', v ? 'in Algonquin, half as many|in forty years' : 'in Algonquin Park, half as many are left after forty years')];
        R.forEach((s2, i) => pil(s2, v ? 0 : 6.2, v ? -1.4 - i * 1.3 : 2.0 - i * 1.5, kme, { ...OR, size: v ? .28 : .40 }));
      }
      pil(kme > .5 ? _(v ? 'le mésangeai du Canada,|dans le parc Algonquin' : 'le mésangeai du Canada, dans le parc Algonquin', v ? 'the Canada jay,|in Algonquin Park' : 'the Canada jay, in Algonquin Park')
        : _(v ? 'le printemps avance,|mais pas pour tout le monde' : 'le printemps avance, mais pas pour tout le monde au même rythme', v ? 'spring comes earlier,|but not for everyone' : 'spring comes earlier, but not at the same rate for everyone'), 0, v ? 5.3 : 3.5, k0, { ...BL, size: v ? .34 : .48 });
      if (kme < .5) {
        const LIG = [[ko, _(v ? 'le printemps arrive|11 jours plus tôt' : 'le printemps arrive environ 11 jours plus tôt qu’au 19e siècle', v ? 'spring arrives|11 days earlier' : 'spring arrives about 11 days earlier than in the 19th century'), VE],
        [kch, _(v ? 'les chenilles suivent|la température' : 'les feuilles et les chenilles suivent la température, et arrivent plus tôt', v ? 'caterpillars follow|the temperature' : 'leaves and caterpillars follow the temperature, and come earlier'), OR],
        [km, _(v ? 'le migrateur part|à la même date' : 'le migrateur part de l’Afrique à la même date : il arrive après le repas', v ? 'the migrant leaves|on the same date' : 'the migrant leaves Africa on the same date: it arrives after the meal'), RO]];
        LIG.forEach(([k, s2, col], i) => { if (k < .02) return; pil(s2, 0, v ? -1.4 - i * 1.3 : -2.0 - i * 1.0, k, { ...col, size: v ? .28 : .40 }); });
      }
    },

    /* those that cannot move: cold water, and mountain tops */
    3(t) {
      const v = D.v; pale();
      const k0 = show(t, d.s), kt = show(t, d.touladi - .1), kv = show(t, d.vingt - .1), kp = show(t, d.pika - .1), kn = show(t, d.nulle - .1);
      const part = 1 - .72 * ez(seg(t, d.touladi - .1, d.touladi + 2.2));
      const lx = v ? 0 : -5.6, ly = v ? 2.8 : 1.2, lw = v ? 8.6 : 10.0, lh = v ? 3.4 : 4.0;
      if (kp < .5) {
        CMlac(lx, ly, lw, lh, part, k0);
        D.big(_('eau chaude', 'warm water'), lx - lw * .22, ly + lh * .28, v ? .34 : .36, k0, { c: '#7a5a20', w: 700 });
        if (part > .12) D.big(_('eau froide et profonde', 'cold deep water'), lx + lw * .18, ly - lh * .30, v ? .34 : .36, k0 * .95, { c: '#f2f8ff', w: 700 });
        Bio.img('omble', lx - lw * .20, ly - lh * .26, v ? 1.8 : 2.4, { al: k0 * .95 * Math.max(.18, part) });
        if (kv > .02) Bio.img('crapet', lx + lw * .26, ly + lh * .24, v ? 1.6 : 2.2, { al: kv * .95 });
      } else {
        Bio.img('pika', v ? 0 : -5.8, v ? 2.6 : 1.2, v ? 4.2 : 5.6, { al: kp * .95 });
        [[-1.4, 'froid'], [0, ''], [1.4, '']].forEach(() => { });
        if (kn > .02) {
          const R = [_(v ? 'il monte vers le sommet' : 'quand il fait trop chaud, il monte vers le sommet'),
          _(v ? 'puis il n’y a plus de sommet' : 'puis il n’y a plus de sommet au-dessus de lui'),
          _(v ? 'et nulle part où aller' : 'et il ne reste nulle part où aller')];
          const RE = [_('', 'when it gets too warm, it moves up the mountain'), _('', 'then there is no mountain left above it'), _('', 'and there is nowhere left to go')];
          R.forEach((s2, i) => pil(_(s2, RE[i][1] || RE[i][0]), v ? 0 : 6.0, v ? -1.6 - i * 1.3 : 1.8 - i * 1.4, kn, { ...RO, size: v ? .28 : .40 }));
        }
      }
      pil(kp > .5 ? _(v ? 'le pica : il ne peut|monter qu’une fois' : 'le pica d’Amérique : on ne peut monter qu’une fois jusqu’au sommet', v ? 'the pika: you can only|climb once' : 'the American pika: you can only climb to the top once')
        : _(v ? 'ceux qui ne peuvent|pas partir' : 'ceux qui ne peuvent pas partir : l’eau froide et profonde', v ? 'those that cannot|leave' : 'those that cannot leave: the cold deep water'), 0, v ? 5.3 : 3.5, k0, { ...BL, size: v ? .34 : .48 });
      if (kp < .5) {
        const LIG = [[kt, _(v ? 'le touladi vit|dans l’eau froide du fond' : 'le touladi vit dans l’eau froide du fond, qui se réchauffe et rétrécit', v ? 'lake trout live|in the cold deep water' : 'lake trout live in the cold water at the bottom, which warms and shrinks'), BL],
        [kv, _(v ? 'les lacs de moins de 20 m|sont les plus menacés' : 'dans les lacs de moins de 20 m de fond, le touladi risque de disparaître', v ? 'lakes under 20 m deep|are most at risk' : 'in lakes less than 20 m deep, lake trout are likely to disappear'), RO],
        [kn, _(v ? 'et le poisson d’eau chaude|prend la place' : 'et le poisson d’eau chaude, lui, prend la place qui se libère', v ? 'and warm-water fish|take the space' : 'and warm-water fish take the space that opens up'), OR]];
        LIG.forEach(([k, s2, col], i) => { if (k < .02) return; pil(s2, 0, v ? -1.6 - i * 1.3 : -2.0 - i * 1.0, k, { ...col, size: v ? .28 : .40 }); });
      }
    },

    /* the ice that goes too early */
    4(t) {
      const v = D.v; pale();
      const k0 = show(t, e.s), k3 = show(t, e.troissemaines - .1), ko = show(t, e.ours - .1), kj = show(t, e.jeune - .1), ka = show(t, e.attendre - .1);
      const fondu = ez(seg(t, e.troissemaines - .1, e.troissemaines + 2.2));
      const bx = v ? 0 : -5.8, by = v ? 3.0 : 1.4, bw = v ? 9.0 : 8.4;
      D.ligne([[bx - bw / 2, by - (v ? 1.3 : 1.5)], [bx + bw / 2, by - (v ? 1.3 : 1.5)], [bx + bw / 2, by + (v ? 1.3 : 1.5)], [bx - bw / 2, by + (v ? 1.3 : 1.5)]], sombre(CMEAU, .25), .04, k0, { ferme: 1, plein: '#6f9ec4' });
      CMglace(bx - bw / 2 + .2, bx + bw / 2 - .2, by + (v ? .5 : .6), 1 - fondu * .72, k0);
      CMglace(bx - bw / 2 + .5, bx + bw / 2 - .5, by - (v ? .5 : .6), 1 - fondu * .9, k0 * .9);
      D.ligne([[bx - bw / 2, by - (v ? 1.3 : 1.5)], [bx + bw / 2, by - (v ? 1.3 : 1.5)], [bx + bw / 2, by - (v ? 2.0 : 2.3)], [bx - bw / 2, by - (v ? 2.0 : 2.3)]], '#b9ad8c', .04, k0, { ferme: 1, plein: '#d9cfae' });
      Bio.img('ours_blanc', bx - bw * .10, by - (v ? 1.9 : 2.1), v ? 3.0 : 4.0, { al: k0 * .95 });
      D.pill(_('la baie d’Hudson', 'Hudson Bay'), bx + bw * .26, by + (v ? 1.0 : 1.1), { al: k0 * .9, size: v ? .28 : .36, bg: '#ffffff', fg: '#3b4650' });
      pil(_(v ? 'la glace s’en va|trois semaines plus tôt' : 'la glace de la baie d’Hudson s’en va trois semaines plus tôt qu’avant', v ? 'the ice goes|three weeks earlier' : 'the ice of Hudson Bay goes three weeks earlier than it used to'), 0, v ? 5.3 : 3.5, k0, { ...BL, size: v ? .34 : .48 });
      const LIG = [[k3, _(v ? 'débâcle 3 semaines plus tôt|en 2004 qu’en 1984' : 'la débâcle est arrivée trois semaines plus tôt en 2004 qu’en 1984', v ? 'break-up 3 weeks earlier|in 2004 than 1984' : 'break-up came three weeks earlier in 2004 than in 1984'), VE],
      [ko, _(v ? 'les ours de l’ouest :|1 194 en 1987, 935 en 2004' : 'les ours blancs de l’ouest de la baie : 1 194 en 1987, 935 en 2004', v ? 'the western bears:|1,194 in 1987, 935 in 2004' : 'the polar bears of the west of the bay: 1,194 in 1987, 935 in 2004'), RO],
      [kj, _(v ? 'ce sont les jeunes|qui survivent le moins' : 'ce sont les jeunes et les vieux qui survivent le moins bien', v ? 'the young survive|the least' : 'it is the young and the old that survive least well'), VI],
      [ka, _(v ? 'sur la terre, il attend sans chasser' : 'sur la terre ferme, l’ours attend des mois sans pouvoir chasser le phoque', v ? 'on land it waits, with no hunt' : 'on land, the bear waits for months with no seal to hunt'), OR]];
      LIG.forEach(([k, s2, col], i) => { if (k < .02) return; pil(s2, v ? 0 : 5.2, v ? [-1.5, -2.8, -4.1, -5.3][i] : 2.4 - i * 1.3, k, { ...col, size: v ? .28 : .38 }); });
    },

    /* winners, losers, and who pays */
    5(t) {
      const v = D.v; pale();
      const k0 = show(t, f.s), ka = show(t, f.achigan - .1), kc = show(t, f.communaute - .1), kca = show(t, f.caribou - .1), kr = show(t, f.rares - .1);
      const bx = 0, by = v ? 3.2 : 2.3, bw = v ? 9.0 : 9.4, bh = v ? 1.3 : 1.5;
      if (kc > .02) {
        const part = ez(seg(t, f.communaute - .1, f.communaute + 1.8));
        const chaud = .06 + .87 * part;
        D.plaque(bx, by, bw, bh, '#ffffff', k0 * .92, .14);
        D.ligne([[bx - bw / 2 + .2, by - bh / 2 + .2], [bx - bw / 2 + .2 + (bw - .4) * chaud, by - bh / 2 + .2], [bx - bw / 2 + .2 + (bw - .4) * chaud, by + bh / 2 - .2], [bx - bw / 2 + .2, by + bh / 2 - .2]], CMCHAUD, .03, k0, { ferme: 1, plein: CMCHAUD });
        D.ligne([[bx - bw / 2 + .2 + (bw - .4) * chaud, by - bh / 2 + .2], [bx + bw / 2 - .2, by - bh / 2 + .2], [bx + bw / 2 - .2, by + bh / 2 - .2], [bx - bw / 2 + .2 + (bw - .4) * chaud, by + bh / 2 - .2]], CMFROID, .03, k0, { ferme: 1, plein: CMFROID });
        D.big(Math.round(chaud * 100) + ' %', bx - bw / 2 + .2 + (bw - .4) * chaud / 2, by - (v ? .14 : .16), v ? .36 : .46, k0, { c: '#4a2f08', w: 800 });
        D.pill(_(v ? 'poissons d’eau chaude' : 'des poissons d’eau chaude', v ? 'warm-water fish' : 'warm-water fish'), bx, by - bh / 2 - (v ? .45 : .5), { al: k0, size: v ? .28 : .36, bg: '#ffffff', fg: '#3b4650' });
      }
      const py = v ? .6 : .2;
      Bio.img('crapet', v ? -2.6 : -7.6, py, v ? 2.2 : 3.0, { al: ka * .95 });
      if (kca > .02) Bio.img('caribou', v ? 2.4 : 7.4, py, v ? 3.4 : 4.6, { al: kca * .95 });
      if (ka > .02) D.pill(_(v ? 'il gagne' : 'il y gagne', v ? 'it wins' : 'it gains'), v ? -2.6 : -7.6, py - (v ? 1.2 : 1.2), { al: ka, size: v ? .28 : .36, bg: '#d9efdf', fg: '#1d5c33' });
      if (kca > .02) D.pill(_(v ? 'il recule' : 'il recule vers le nord', v ? 'it retreats' : 'it retreats northward'), v ? 2.4 : 7.4, py - (v ? 1.2 : 1.2), { al: kca, size: v ? .28 : .36, bg: '#f8ddd8', fg: '#8f1f1b' });
      pil(_(v ? 'des gagnants, des perdants,|et ce n’est pas un échange égal' : 'des gagnants, des perdants, et ce n’est pas un échange égal', v ? 'winners, losers,|and not an even trade' : 'winners, losers, and it is not an even trade'), 0, v ? 5.3 : 3.5, k0, { ...BL, size: v ? .34 : .48 });
      const LIG = [[ka, _(v ? 'l’achigan : 500 km vers le nord' : 'avec 4 °C, l’achigan à petite bouche gagnerait environ 500 km vers le nord', v ? 'the bass: 500 km northward' : 'with 4 °C, the smallmouth bass would gain about 500 km northward'), VE],
      [kc, _(v ? 'avec 2 °C : 93 % d’eau chaude' : 'avec 2 °C, la communauté de poissons deviendrait 93 % d’eau chaude', v ? 'with 2 °C: 93% warm-water' : 'with 2 °C, the fish community would become 93% warm-water'), OR],
      [kr, _(v ? 'les rares n’ont pas où reculer' : 'les espèces déjà rares, elles, n’ont pas de place où reculer', v ? 'the rare have nowhere to go' : 'species that are already rare have nowhere to retreat to'), RO]];
      LIG.forEach(([k, s2, col], i) => { if (k < .02) return; pil(s2, 0, v ? [-3.1, -4.3, -5.3][i] : -2.2 - i * .92, k, { ...col, size: v ? .26 : .38 }); });
    },

    /* what helps */
    6(t) {
      const v = D.v; pale();
      const k0 = show(t, g.s), kc = show(t, g.corridors - .1), ko = show(t, g.ombre - .1), kn = show(t, g.noter - .1), kt = show(t, g.toi - .1);
      const CASE = [
        [k0, _(v ? 'le chiffre|décide de tout' : 'le chiffre décide de tout', v ? 'the number|decides it all' : 'the number decides it all'), RO, (x, y, w, al) => {
          CMthermo(x - w * .18, y, w * .42, .72, al);
          D.big('2 °C', x + w * .20, y + .14, v ? .44 : .52, al, { c: '#8f1f1b', w: 800 });
          D.big('4 °C', x + w * .20, y - .42, v ? .44 : .52, al * .5, { c: '#8f1f1b', w: 800 });
        }],
        [kc, _(v ? 'des corridors|vers le nord' : 'des corridors vers le nord', v ? 'corridors|to the north' : 'corridors to the north'), VE, (x, y, w, al) => {
          [0, 1, 2].forEach(i => CMarbre(x - w * .28 + i * w * .28, y - w * .30, w * .36, al, CMVERT, i % 2));
          D.arrow(x - w * .34, y + w * .34, x + w * .34, y + w * .34, al, '#1d5c33', w * .07);
        }],
        [ko, _(v ? 'de l’ombre|sur les ruisseaux' : 'de l’ombre sur les ruisseaux', v ? 'shade over|the streams' : 'shade over the streams'), BL, (x, y, w, al) => {
          D.ligne([[x - w * .44, y - w * .26], [x + w * .44, y - w * .26], [x + w * .44, y - w * .44], [x - w * .44, y - w * .44]], sombre(CMEAU, .2), .03, al, { ferme: 1, plein: CMEAU });
          CMarbre(x - w * .20, y - w * .26, w * .50, al);
          CMarbre(x + w * .24, y - w * .26, w * .40, al * .9);
        }],
        [kn, _(v ? 'noter ce|qu’on voit' : 'noter ce qu’on voit', v ? 'record what|we see' : 'record what we see'), VI, (x, y, w, al) => {
          D.plaque(x, y, w * .40, w * .62, '#ffffff', al * .95, .08);
          for (let i = 0; i < 4; i++) D.ligne([[x - w * .13, y + w * .18 - i * w * .11], [x + (i === 3 ? 0 : w * .13), y + w * .18 - i * w * .11]], '#aab4bd', .045, al * .9);
          CMoiseau(x + w * .26, y + w * .26, w * .34, al, '#4a2a94');
        }],
        [kt, _(v ? 'et tes|gestes' : 'et tes propres gestes', v ? 'and your own|choices' : 'and your own choices'), OR, (x, y, w, al) => {
          D.ball_([x, y], w * .22, '#8fbb52', al);
          for (let i = 0; i < 6; i++) { const an = i / 6 * 6.283; D.ligne([[x + Math.cos(an) * w * .28, y + Math.sin(an) * w * .28], [x + Math.cos(an) * w * .40, y + Math.sin(an) * w * .40]], '#6a9a3a', w * .05, al * .9); }
        }]
      ];
      CASE.forEach(([k, s2, col, dessin], i) => {
        if (k < .02) return;
        const x = v ? (i === 4 ? 0 : (i % 2 ? 2.7 : -2.7)) : -9.4 + i * 4.7, y = v ? (i === 4 ? -1.7 : 3.5 - Math.floor(i / 2) * 2.7) : 1.0, w = v ? 4.6 : 4.2;
        dessin(x, y + (v ? .45 : .55), w, k);
        pil(s2, x, y - (v ? .85 : 1.15), k, { ...col, size: v ? .26 : .34 });
      });
      pil(_(v ? 'ce qui aide|vraiment' : 'ce qui aide vraiment, et où tu peux agir', v ? 'what really|helps' : 'what really helps, and where you can act'), 0, v ? 5.3 : 3.5, k0, { ...BL, size: v ? .34 : .48 });
      if (kt > .02) pil(_(v ? 'chaque dixième de degré|évité garde des espèces' : 'chaque dixième de degré évité garde des espèces qui seraient parties', v ? 'every tenth of a degree|avoided keeps species' : 'every tenth of a degree avoided keeps species that would have gone'), 0, v ? -4.4 : -2.6, kt, { ...VE, size: v ? .28 : .42 });
    },

    /* what to remember */
    bilan(t) {
      const v = D.v; pale();
      const T = [
        [z.bouger2, _('bouger, s’adapter ou disparaître', 'move, adapt or disappear'), _(v ? 'trois sorties seulement,|et le Canada a gagné 2,4 °C' : 'trois sorties seulement, et le Canada a gagné 2,4 °C depuis 1948', v ? 'only three ways out,|Canada up 2.4 °C' : 'only three ways out, and Canada is up 2.4 °C since 1948'), RO],
        [z.calendrier2, _('le calendrier se décale', 'the calendar slips'), _(v ? 'le printemps avance,|le migrateur arrive trop tard' : 'le printemps avance, et le migrateur arrive après le repas', v ? 'spring comes earlier,|the migrant arrives late' : 'spring comes earlier, and the migrant arrives after the meal'), OR],
        [z.coince2, _('ceux qui sont coincés', 'those that are stuck'), _(v ? 'l’eau froide du fond|et le sommet d’une montagne' : 'l’eau froide du fond, le sommet d’une montagne : plus rien au-dessus', v ? 'the cold deep water|and the mountain top' : 'the cold deep water, the mountain top: nothing above it'), BL],
        [z.echange2, _('un échange inégal', 'an uneven trade'), _(v ? '17 km par décennie,|46 km par année pour la tique' : '17 km par décennie en moyenne, mais 46 km par année pour la tique', v ? '17 km a decade,|46 km a year for the tick' : '17 km a decade on average, but 46 km a year for the tick'), VI],
        [z.aider2, _('et ce qui aide', 'and what helps'), _(v ? 'moins de degrés, des corridors,|de l’ombre, des observations' : 'moins de degrés, des corridors, de l’ombre et des observations notées', v ? 'fewer degrees, corridors,|shade, observations' : 'fewer degrees, corridors, shade and recorded observations'), VE]
      ];
      T.forEach(([m, titre, texte, col], i) => {
        const k = show(t, m - .1);
        if (k < .02) return;
        const y = v ? 4.6 - i * 2.3 : 3.0 - i * 1.6;
        D.plaque(0, y, v ? 10.6 : 20.4, v ? 2.0 : 1.4, '#ffffff', k * .92, .16);
        D.big(titre, v ? 0 : -9.6, y + (v ? .42 : .0), v ? .32 : .42, k, { c: col.fg, w: 800, al: v ? 'center' : 'left' });
        D.big(texte, v ? 0 : -2.6, y - (v ? .32 : .0), v ? .30 : .38, k, { c: '#3b4650', w: 500, al: v ? 'center' : 'left' });
      });
    }
  };
}

const PLANCHES = {
  region: d => Bio.avec(d, () => {
    Nat.bande(D.bords.h, D.bords.b, ['#f7f6f2', '#e9ece6']);
    CMcarte(-3.2, .2, 7.0, 6.4, 1);
    CMbande(-3.2, .2, 5.6, 1.9, 1.1, CMFROID, 1);
    CMbande(-3.2, .2, 6.2, .1, 1.1, '#cbb96a', 1);
    CMbande(-3.2, .2, 5.6, -1.7, 1.1, CMCHAUD, 1);
    D.arrow(-.9, -.9, -.9, 1.3, 1, '#8f1f1b', .10);
    CMarbre(-5.0, 1.4, 1.5, 1, CMVERT, 1);
    CMarbre(-4.6, -2.0, 1.5, 1, CMVERT, 0);
    CMlac(3.8, 1.7, 4.0, 2.4, .34, 1);
    D.ligne([[1.5, -1.0], [6.0, -1.0], [6.0, -2.1], [1.5, -2.1]], sombre(CMEAU, .25), .04, 1, { ferme: 1, plein: '#6f9ec4' });
    CMglace(1.7, 5.8, -1.55, .45, 1);
    CMoiseau(2.4, -3.0, 1.1, 1, '#6b7a88');
    CMchenille(5.0, -3.0, 1.5, 1);
  })
};
