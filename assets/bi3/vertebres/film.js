/* "Les vertébrés": la colonne et le squelette interne, poissons, amphibiens, reptiles, oiseaux, mammifères, et les tortues d'ici. */
Bio.charge('photos/aiguillat photos/omble photos/crapaud photos/grenouille_bois photos/salamandre photos/necture photos/couleuvre_t photos/tortue_p photos/tortue_p2 photos/scinque photos/harfang photos/colibri photos/huart photos/cardinal photos/myotis photos/ornithorynque photos/kangourou photos/orque photos/caribou photos/renard_a photos/raton');

const VROS = '#e4dccf';

const VRcercle = (x, y, rx, ry, n = 36, rot = 0) => Array.from({ length: n }, (_, i) => {
  const a = i / n * 2 * Math.PI, u = rx * Math.cos(a), v = ry * Math.sin(a);
  return [x + u * Math.cos(rot) - v * Math.sin(rot), y + u * Math.sin(rot) + v * Math.cos(rot)];
});
const VRovale = (x, y, rx, ry, c, al = 1, rot = 0) => { if (al < .02) return; D.ligne(VRcercle(x, y, rx, ry, 30, rot), c, .02, al, { ferme: 1, plein: c }); };
const VRforme = (P, c, al = 1, w = .05) => { if (al < .02) return; D.ligne(P, sombre(c, .22), w, al, { ferme: 1, plein: c }); };

/* a backbone seen from the side: k = 0 the soft notochord, 1 the bony column */
const VRcolonne = (x, y, h, al = 1, k = 1, n = 7) => {
  if (al < .02) return;
  const pas = h / n, w = pas * .62;
  D.ligne([[x, y - pas * .4], [x, y + h + pas * .4]], melange('#e8c98a', '#9fb8c8', k), w * 1.5 * (1 - .45 * k), al);
  for (let i = 0; i < n; i++) {
    const yy = y + (i + .5) * pas;
    if (k > .03) {
      VRforme([[x - w, yy - pas * .36], [x + w, yy - pas * .36], [x + w * .78, yy + pas * .36], [x - w * .78, yy + pas * .36]], VROS, al * k, .04);
      D.ligne([[x, yy], [x - w * 1.5, yy - pas * .25]], sombre(VROS, .25), w * .32, al * k);
    }
  }
  D.ligne([[x, y - pas * .4], [x, y + h + pas * .4]], '#d8c05a', w * .34, al * .9);
};

/* a fish: kind 0 a lamprey (no jaw, no paired fins), 1 a shark, 2 a bony fish */
const VRpoisson = (x, y, l, kind, al = 1, t = 0, c = '#6f93a8') => {
  if (al < .02) return;
  const h = l * (kind === 0 ? .10 : .21), n = 22, P = [], Q = [], on = l * .016;
  const dy = u => on * Math.sin(u * 3.2 + t * 2.4) * (kind === 0 ? 2.4 : 1);
  for (let i = 0; i <= n; i++) {
    const u = i / n, xx = x - l / 2 + u * l;
    const w = h * Math.sin(Math.PI * (.06 + .88 * u)) ** (kind === 0 ? .25 : .55) * (1 - .62 * u * u);
    P.push([xx, y + dy(u) + w]); Q.push([xx, y + dy(u) - w]);
  }
  VRforme([...P, ...Q.reverse()], c, al, .05);
  const qy = y + dy(1);
  VRforme([[x + l * .44, qy], [x + l * .54, qy + l * .15], [x + l * .48, qy], [x + l * .54, qy - l * .12]], c, al, .04);
  if (kind === 1) VRforme([[x - l * .04, y + h * .92], [x + l * .12, y + h * 1.95], [x + l * .20, y + h * .86]], c, al, .04);
  if (kind === 2) {
    VRforme([[x - l * .02, y + h * .92], [x + l * .14, y + h * 1.55], [x + l * .22, y + h * .84]], c, al, .04);
    VRforme([[x - l * .10, y - h * .86], [x - l * .02, y - h * 1.55], [x + l * .10, y - h * .80]], c, al, .04);
    D.ligne([[x - l * .30, y + h * .62], [x - l * .30, y - h * .62]], sombre(c, .3), l * .020, al * .9);   /* the operculum */
    D.ligne([[x - l * .22, y + h * .10], [x + l * .32, y + h * .04]], melange(c, '#ffffff', .55), l * .016, al * .85);   /* the lateral line */
  }
  if (kind === 1) VRforme([[x - l * .16, y - h * .80], [x - l * .02, y - h * 1.70], [x + l * .10, y - h * .76]], c, al, .04);
  if (kind === 0) D.ligne(VRcercle(x - l * .46, y + dy(0), h * 1.05, h * 1.05, 22), sombre(c, .35), l * .016, al, { ferme: 1, plein: '#e8c0b0' });
  else D.ball_([x - l * .38, y - h * .16], l * .020, '#20303a', al);
  if (kind !== 0) for (let i = 0; i < 4; i++) D.ligne([[x - l * .33 + i * l * .026, y + h * .45], [x - l * .33 + i * l * .026, y - h * .45]], sombre(c, .22), l * .011, al * .5);
};

/* a tadpole growing legs: k from 0 (tadpole) to 1 (little frog) */
const VRtetard = (x, y, s, k, al = 1, t = 0) => {
  if (al < .02) return;
  const c = melange('#4f6a52', '#4f7a52', k), bat = Math.sin(t * 5) * s * .22 * (1 - .5 * k);
  D.ligne([[x + s * .20, y], [x + s * .62, y + bat * .5], [x + s * .95, y + bat]], c, s * (.20 - .09 * k), al, { k: 1 });
  D.ligne(VRcercle(x - s * .25, y, s * .60, s * .46), sombre(c, .22), s * .04, al, { ferme: 1, plein: c });
  D.ball_([x - s * .60, y + s * .14], s * .085, '#20303a', al);
  if (k > .15) D.ligne([[x + s * .05, y - s * .20], [x + s * .40, y - s * .52], [x + s * .70, y - s * .34]], c, s * .10 * cl(k * 2), al, { k: 1 });
  if (k > .55) D.ligne([[x - s * .38, y - s * .22], [x - s * .60, y - s * .52], [x - s * .86, y - s * .40]], c, s * .085 * ((k - .55) / .45), al, { k: 1 });
  if (k < .75) for (let i = 0; i < 3; i++) D.ligne([[x - s * (.05 + .13 * i), y + s * .40], [x - s * (.16 + .13 * i), y + s * .56]], '#8aa88a', s * .055, al * .7 * (1 - k));
};

/* an amniotic egg, cut open */
const VRoeuf = (x, y, r, al = 1, k = 1) => {
  if (al < .02) return;
  VRforme(VRcercle(x, y, r, r * 1.22), '#f2e8d6', al, .06);
  if (k > .02) D.groupe(al * k, () => {
    VRovale(x, y - r * .12, r * .74, r * .92, '#eaf2f6', 1);
    VRovale(x + r * .18, y - r * .30, r * .40, r * .40, '#f3d98a', 1);
    VRforme([[x - r * .62, y + r * .30], [x - r * .18, y + r * .62], [x + r * .24, y + r * .40], [x + r * .10, y + r * .04], [x - r * .40, y - r * .02]], '#cfe0d6', 1, .04);
    VRovale(x - r * .34, y + r * .34, r * .20, r * .22, '#9fc8dd', 1);
    for (let i = 0; i < 5; i++) D.ball_([x + r * (.30 + .10 * (i % 2)), y + r * (.36 + .10 * i)], r * .05, '#b8a070', .9);
  });
};

/* a feather: a bare quill, an uneven vane, slanted barbs */
const VRplume = (x, y, l, ang, al = 1, c = '#8a6a46') => {
  if (al < .02) return;
  const co = Math.cos(ang), si = Math.sin(ang);
  const pt = (u, b) => [x + (u - .5) * l * co - b * si, y + (u - .5) * l * si + b * co];
  const prof = u => l * .19 * Math.sin(Math.PI * cl((u - .18) / .80)) ** .5;
  const A = [], B = [];
  for (let i = 0; i <= 18; i++) { const u = .18 + i / 18 * .82; A.push(pt(u, prof(u))); B.push(pt(u, -prof(u) * .66)); }
  VRforme([...A, ...B.reverse()], melange(c, '#f7efe2', .70), al, .03);
  D.ligne([pt(.02, 0), pt(.20, 0)], melange(c, '#f6ece0', .55), l * .030, al);          /* the bare quill */
  D.ligne([pt(.18, 0), pt(1, 0)], c, l * .028, al);
  for (let i = 0; i < 22; i++) {
    const u = .20 + i / 22 * .78, b = prof(Math.min(.99, u + .06)) * .97;
    D.ligne([pt(u, 0), pt(u + .085, b)], c, l * .012, al * .55);
    D.ligne([pt(u, 0), pt(u + .085, -b * .66)], c, l * .012, al * .55);
  }
};

/* a long bone, cut open: two knobbly ends, a hollow shaft with struts */
const VRos = (x, y, w, h, al = 1, creux = 1) => {
  if (al < .02) return;
  VRovale(x - w * .18, y + h * .44, w * .30, w * .26, VROS, al);
  VRovale(x + w * .18, y + h * .44, w * .30, w * .26, VROS, al);
  VRovale(x - w * .18, y - h * .44, w * .30, w * .26, VROS, al);
  VRovale(x + w * .18, y - h * .44, w * .30, w * .26, VROS, al);
  VRforme([[x - w * .30, y - h * .46], [x + w * .30, y - h * .46], [x + w * .30, y + h * .46], [x - w * .30, y + h * .46]], sombre(VROS, .06), al, .05);
  if (creux > .02) {
    VRforme([[x - w * .19, y - h * .34], [x + w * .19, y - h * .34], [x + w * .19, y + h * .34], [x - w * .19, y + h * .34]], '#f9f6f0', al * creux, .03);
    for (let i = 0; i < 6; i++) {
      const yy = y - h * .30 + i * h * .122;
      D.ligne([[x - w * .19, yy], [x + w * .19, yy + h * .09]], '#d8cdbb', w * .03, al * creux * .9);
      D.ligne([[x + w * .19, yy], [x - w * .19, yy + h * .09]], '#d8cdbb', w * .03, al * creux * .9);
    }
  } else VRovale(x, y, w * .19, h * .34, '#e0b9a8', al);
};

/* a thermometer: u from 0 (cold) to 1 (hot) */
const VRthermo = (x, y, h, u, al = 1, c = '#b23a2e') => {
  if (al < .02) return;
  const w = h * .17;
  VRforme([...VRcercle(x, y - h * .5, w * .9, w * .9, 22), [x - w * .45, y + h * .4], [x + w * .45, y + h * .4]], '#ffffff', al, .04);
  VRovale(x, y + h * .42, w * .45, w * .45, '#ffffff', al);
  D.ligne([[x, y - h * .5], [x, y - h * .42 + cl(u) * h * .84]], c, w * .72, al);
  for (let i = 0; i <= 4; i++) D.ligne([[x + w * .5, y - h * .40 + i * h * .21], [x + w * .9, y - h * .40 + i * h * .21]], '#8a949a', w * .12, al * .8);
};

function creerFilm({ at, SC, _, LG }) {
  const K = (s, M) => { const o = { s: at(s, 0, 0) }; M.forEach((m, i) => m.split(' ').forEach(x => { o[x] = at(s, i, x); })); return o; };
  const a = K(0, ['colonne vertebres', 'notocorde embryon', 'interne grandit', 'soixantedeux especes', 'cinq classes']),
    b = K(1, ['branchies eau', 'sansmachoire lamproie', 'cartilage requin', 'osseux trentemille', 'ligne vessie']),
    c = K(2, ['double vies', 'peau respire', 'oeufs gelee', 'tetard pattes', 'sixmille especes2']),
    d = K(3, ['oeuf amniotique', 'ecailles keratine', 'ectotherme soleil', 'poumons peau', 'tortues serpents']),
    e = K(4, ['plumes keratine2', 'os creux', 'endotherme energie', 'dixmille2 dinosaures', 'ici2 oiseaux3']),
    f = K(5, ['poils lait', 'trois oreille', 'diaphragme chaud', 'monotremes marsupiaux', 'placentaires cinqmille']),
    g = K(6, ['ici groupes', 'huit tortues', 'vingtcinq deuxpourcent', 'route nids', 'aider sens']),
    z = K('bilan', ['poissons2', 'amphibiens2', 'reptiles2', 'oiseaux2', 'mammiferes2']);
  const OR = { bg: '#ffecc2', fg: '#6d4800' }, BL = { bg: '#dbe6fb', fg: '#1f3f9e' }, VE = { bg: '#d9efdf', fg: '#1d5c33' }, VI = { bg: '#e8dffa', fg: '#4a2a94' }, RO = { bg: '#f8ddd8', fg: '#8f1f1b' }, BR = { bg: '#efe2cf', fg: '#6b4421' };
  const pil = (s, x, y, al = 1, o = {}) => D.pill(s, x, y, { al, size: .52, ...o }), nom = (s, x, y, v, al = 1, o = {}) => D.nom(s, x, y, v, { al, size: .48, ...o });
  const pale = (al = 1) => Nat.bande(D.bords.h + .5, D.bords.b - .5, ['#f5f3ee', '#e8e4dc'], al);

  return {
    /* a line of vertebrae */
    0(t) {
      const v = D.v; pale();
      const cx = v ? -3.6 : -10.0, cy = v ? .6 : -1.6, ch = v ? 3.6 : 4.6;
      VRcolonne(cx, cy, ch, show(t, a.s), 1 - (ez(seg(t, a.notocorde - .2, a.notocorde + 1.0)) - ez(seg(t, a.notocorde + 3.4, a.notocorde + 4.6))));
      pil(_(v ? 'un squelette interne :|il grandit avec l’animal' : 'un squelette interne : il grandit avec l’animal, sans mue', v ? 'an inner skeleton:|it grows with the animal' : 'an inner skeleton: it grows with the animal, with no moult'), v ? 0 : -1.0, v ? 5.3 : 3.4, show(t, a.interne - .1), { ...VE, size: v ? .38 : .48 });
      nom(_('les vertèbres', 'the vertebrae'), v ? 1.4 : -3.4, v ? 3.6 : 2.0, [cx + (v ? .5 : .7), cy + ch * .78], show(t, a.vertebres - .1), { ...BL, size: v ? .34 : .44 });
      nom(_(v ? 'la notocorde,|chez l’embryon' : 'la notocorde : une tige souple, chez l’embryon', v ? 'the notochord,|in the embryo' : 'the notochord: a soft rod, in the embryo'), v ? 1.4 : -3.4, v ? 1.6 : .2, [cx + (v ? .4 : .6), cy + ch * .25], show(t, a.notocorde - .1), { ...OR, size: v ? .34 : .44 });
      pil(_(v ? 'plus de 62 000 espèces :|environ 3 % des animaux' : 'plus de 62 000 espèces :|environ 3 % des espèces animales', v ? 'more than 62,000 species:|about 3% of animals' : 'more than 62,000 species:|about 3% of all animal species'), v ? 0 : 7.6, v ? -.8 : 1.1, show(t, a.soixantedeux - .1), { ...VI, size: v ? .36 : .46 });
      const kc = show(t, a.cinq - .1);
      if (kc > .02) {
        const N = [[_('les poissons', 'fishes'), 'omble', 1], [_('les amphibiens', 'amphibians'), 'grenouille_bois', 1], [_('les reptiles', 'reptiles'), 'couleuvre_t', 1.15], [_('les oiseaux', 'birds'), 'cardinal', .9], [_('les mammifères', 'mammals'), 'renard_a', 1.1]];
        N.forEach(([s, ph, f2], i) => {
          const k = ez(seg(t, a.cinq - .1 + i * .3, a.cinq + .5 + i * .3)); if (k < .02) return;
          const x = v ? (i < 3 ? -3.3 + i * 3.3 : -1.65 + (i - 3) * 3.3) : -9.6 + i * 4.8, y = v ? (i < 3 ? -2.3 : -4.5) : -2.0;
          D.groupe(k, () => {
            Bio.img(ph, x, y + (v ? .55 : .9), (v ? 2.0 : 3.0) * f2, { al: .95 });
            pil(s, x, y - (v ? .7 : .7), 1, { ...BR, size: v ? .28 : .40 });
          });
        });
      }
    },

    /* the fishes */
    1(t) {
      const v = D.v; pale();
      pil(_(v ? 'ils respirent l’eau|par des branchies' : 'ils respirent l’eau par des branchies', v ? 'they breathe water|through gills' : 'they breathe water through gills'), v ? 0 : -6.6, v ? 5.3 : 3.4, show(t, b.branchies - .1), { ...BL, size: v ? .38 : .48 });
      const R = [[0, _(v ? 'sans mâchoire :|la lamproie' : 'sans mâchoire :|la lamproie, 40 espèces', v ? 'no jaw:|the lamprey' : 'no jaw:|the lamprey, 40 species'), b.lamproie, OR, '#9a8a6a', ''],
        [1, _(v ? 'cartilage :|requins et raies' : 'un squelette de cartilage :|requins et raies', v ? 'cartilage:|sharks and rays' : 'a skeleton of cartilage:|sharks and rays'), b.requin, BL, '#7f93a0', 'aiguillat'],
        [2, _(v ? 'poissons osseux :|30 000 espèces' : 'les poissons osseux :|environ 30 000 espèces', v ? 'bony fishes:|30,000 species' : 'the bony fishes:|about 30,000 species'), b.osseux, VE, '#6f93a8', 'omble']];
      R.forEach(([kind, s2, tt, o, col, ph], i) => {
        const k = show(t, tt - .2); if (k < .02) return;
        const x = v ? -1.8 : -7.6 + i * 7.6, y = v ? 3.4 - i * 2.8 : .8;
        D.groupe(k, () => {
          VRpoisson(x, y, v ? 3.4 : 5.0, kind, 1, t, col);
          pil(s2, v ? 3.3 : x, v ? y : -1.2, 1, { ...o, size: v ? .28 : .42, w: v ? 3.4 : 7.0 });
          if (ph && !v) Bio.img(ph, x, -3.2, 3.2, { al: .95 });
        });
      });
      pil(_(v ? 'la ligne latérale sent l’eau,|la vessie règle la profondeur' : 'la ligne latérale sent l’eau qui bouge,|la vessie natatoire règle la profondeur', v ? 'the lateral line feels the water,|the bladder sets the depth' : 'the lateral line feels water that moves,|the swim bladder sets the depth'), v ? 0 : 6.0, v ? -4.6 : 3.4, show(t, b.ligne - .1), { ...VI, size: v ? .32 : .42 });
    },

    /* the amphibians */
    2(t) {
      const v = D.v; pale();
      pil(_(v ? 'amphibien :|« deux vies »' : 'amphibien veut dire « deux vies »', v ? 'amphibian:|"two lives"' : 'amphibian means “two lives”'), v ? 0 : -7.0, v ? 5.3 : 3.4, show(t, c.double - .1), { ...VE, size: v ? .38 : .48 });
      pil(_(v ? 'la peau humide|respire aussi' : 'la peau humide respire, en plus des poumons', v ? 'the damp skin|breathes too' : 'the damp skin breathes too, as well as the lungs'), v ? 0 : 6.0, v ? 4.0 : 2.4, show(t, c.peau - .1), { ...VE, size: v ? .32 : .42 });
      const S = [[_(v ? 'des œufs|dans la gelée' : 'des œufs sans coquille,|dans la gelée', v ? 'eggs|in jelly' : 'eggs with no shell,|in jelly'), c.oeufs],
        [_(v ? 'le têtard :|branchies et queue' : 'le têtard : des branchies|et une queue', v ? 'the tadpole:|gills and a tail' : 'the tadpole: gills|and a tail'), c.gelee],
        [_(v ? 'les pattes|poussent' : 'les pattes poussent,|la queue se résorbe', v ? 'the legs|grow' : 'the legs grow,|the tail is taken back'), c.tetard],
        [_(v ? 'l’adulte :|poumons et peau' : 'l’adulte : des poumons,|et la peau qui respire', v ? 'the adult:|lungs and skin' : 'the adult: lungs,|and skin that breathes'), c.pattes]];
      S.forEach(([s, tt], i) => {
        const k = show(t, tt - .3); if (k < .02) return;
        const x = v ? (i % 2 ? 2.7 : -2.7) : -8.4 + i * 5.6, y = v ? (i < 2 ? 2.0 : -1.4) : .4;
        D.groupe(k, () => {
          const r = v ? .85 : 1.3;
          if (i === 0) { VRovale(x, y, r * 1.25, r * 1.0, '#cfe0d6', .85); for (let j = 0; j < 7; j++) { const aa = j / 7 * 6.283; D.ball_([x + r * .62 * Math.cos(aa), y + r * .48 * Math.sin(aa)], r * .22, '#3a4a52', .95); } }
          if (i === 1) VRtetard(x - r * .2, y, r * 1.15, 0, 1, t);
          if (i === 2) VRtetard(x - r * .2, y, r * 1.15, .62, 1, t);
          if (i === 3) Bio.img('grenouille_bois', x, y, v ? 2.4 : 3.4, { al: .95 });
          pil(s, x, y - (v ? 1.4 : 2.0), 1, { ...BL, size: v ? .28 : .36, w: v ? 2.9 : 5.0 });
        });
      });
      pil(_(v ? 'environ 6 800 espèces' : 'environ 6 800 espèces : grenouilles, salamandres, cécilies', v ? 'about 6,800 species' : 'about 6,800 species: frogs, salamanders, caecilians'), v ? 0 : 5.0, v ? -4.6 : -3.6, show(t, c.sixmille - .1), { ...VI, size: v ? .34 : .44 });
      const ks = show(t, c.especes2 - .2);
      if (ks > .02 && v) { Bio.img('salamandre', -2.6, -5.5, 2.6, { al: ks * .95 }); Bio.img('necture', 2.6, -5.5, 2.4, { al: ks * .95 }); }
    },

    /* the reptiles */
    3(t) {
      const v = D.v; pale();
      const ox = v ? -2.6 : -8.2, oy = v ? 3.4 : 1.2, orr = v ? 1.6 : 2.3;
      VRoeuf(ox, oy, orr, show(t, d.s), ez(seg(t, d.oeuf, d.amniotique + .6)));
      pil(_(v ? 'l’œuf amniotique :|une mare portative' : 'l’œuf amniotique : la mare, emportée avec soi', v ? 'the amniotic egg:|a pond you carry' : 'the amniotic egg: the pond, carried along with you'), v ? 0 : -5.4, v ? 5.3 : 3.4, show(t, d.amniotique - .1), { ...OR, size: v ? .38 : .48 });
      nom(_(v ? 'la coquille,|et l’amnios' : 'la coquille, et l’amnios', v ? 'the shell,|and the amnion' : 'the shell, and the amnion'), v ? 1.6 : -8.2, v ? 3.4 : -2.8, [ox + orr * (v ? .5 : .4), oy - orr * (v ? .1 : .7)], show(t, d.oeuf - .1), { ...BL, size: v ? .32 : .42 });
      const ke = show(t, d.ecailles - .1);
      if (ke > .02) {
        Bio.img('couleuvre_t', v ? -2.6 : .4, v ? .6 : 1.3, v ? 2.8 : 4.2, { al: ke * .95 });
        nom(_(v ? 'des écailles sèches|de kératine' : 'des écailles sèches de kératine', v ? 'dry scales|of keratin' : 'dry scales of keratin'), v ? 1.8 : .4, v ? .6 : -.8, [v ? -1.4 : .4, v ? .6 : .4], ke, { ...BR, size: v ? .32 : .42 });
      }
      const kt = show(t, d.ectotherme - .1);
      if (kt > .02) {
        const tx = v ? -3.4 : 6.6, ty = v ? -2.2 : 1.6;
        VRthermo(tx, ty, v ? 2.4 : 3.2, .3 + .5 * (.5 + .5 * Math.sin(t * .8)), kt);
        D.ball(melange('#f3cc2e', '#f0a020', .4), tx + (v ? 1.2 : 1.8), ty + (v ? 1.1 : 1.4), v ? .45 : .6, kt * .9);
        nom(_(v ? 'ectotherme : la chaleur|vient du soleil' : 'ectotherme : chaleur du soleil', v ? 'ectotherm: the heat|comes from the sun' : 'ectotherm: heat from the sun'), v ? 1.4 : 7.8, v ? -2.2 : -.4, [tx + (v ? .5 : .4), ty - (v ? .9 : 1.2)], kt, { ...RO, size: v ? .32 : .42 });
      }
      pil(_(v ? 'des poumons,|jamais la peau' : 'des poumons, jamais la peau', v ? 'lungs only,|never the skin' : 'lungs only, never the skin'), v ? 0 : 0, v ? -4.0 : -2.8, show(t, d.poumons - .1), { ...VE, size: v ? .32 : .42 });
      const kk = show(t, d.tortues - .1);
      if (kk > .02) {
        Bio.img('tortue_p', v ? 0 : 10.4, v ? 0 : 1.6, v ? 0 : 3.2, { al: v ? 0 : kk * .95 });
        pil(_(v ? 'tortues et serpents,|lézards et crocodiles' : 'tortues et serpents,|lézards et crocodiles', v ? 'turtles and snakes,|lizards and crocodiles' : 'turtles and snakes,|lizards and crocodiles'), v ? 0 : 8.2, v ? -5.3 : -2.8, kk, { ...VI, size: v ? .32 : .42 });
        if (v) Bio.img('scinque', 2.6, -2.2, 2.4, { al: show(t, d.serpents - .2) * .95 });
      }
    },

    /* the birds */
    4(t) {
      const v = D.v; pale();
      VRplume(v ? -2.8 : -8.6, v ? 3.2 : 1.6, v ? 3.0 : 4.6, 1.15, show(t, e.s));
      pil(_(v ? 'des plumes :|de la kératine' : 'des plumes : de la kératine, comme les poils', v ? 'feathers:|made of keratin' : 'feathers: made of keratin, like hair'), v ? 0 : -5.8, v ? 5.3 : 3.4, show(t, e.plumes - .1), { ...BR, size: v ? .38 : .46 });
      const ko = show(t, e.os - .1);
      if (ko > .02) {
        VRos(v ? 2.6 : -2.0, v ? 3.2 : 1.2, v ? 1.5 : 2.2, v ? 2.4 : 3.4, ko, ez(seg(t, e.os, e.creux + .6)));
        nom(_(v ? 'des os creux,|avec des croisillons' : 'des os creux, tenus par des croisillons', v ? 'hollow bones,|held by struts' : 'hollow bones, held together by struts'), v ? 0 : -2.0, v ? 1.4 : -1.4, [v ? 2.4 : -2.0, v ? 2.2 : -.4], ko, { ...BL, size: v ? .32 : .42 });
      }
      const kt = show(t, e.endotherme - .1);
      if (kt > .02) {
        Bio.img('colibri', v ? -2.6 : 4.4, v ? -.6 : 1.6, v ? 2.2 : 3.0, { al: kt * .95 });
        nom(_(v ? 'endotherme : il fait|sa chaleur, et mange' : 'endotherme : il fait sa chaleur,|et il mange beaucoup', v ? 'endotherm: it makes|its heat, and eats' : 'endotherm: it makes its own heat,|and it eats a lot'), v ? 1.6 : 6.4, v ? -.6 : -1.0, [v ? -1.4 : 4.4, v ? -.6 : .4], kt, { ...RO, size: v ? .32 : .42 });
      }
      const kd = show(t, e.dixmille2 - .1);
      if (kd > .02) {
        Bio.img('harfang', v ? -2.4 : 9.6, v ? -3.4 : 1.4, v ? 2.4 : 3.4, { al: kd * .95 });
        pil(_(v ? 'plus de 10 000 espèces,|nées des dinosaures' : 'plus de 10 000 espèces,|nées des dinosaures théropodes', v ? 'more than 10,000 species,|born of dinosaurs' : 'more than 10,000 species,|born of theropod dinosaurs'), v ? 1.8 : 6.2, v ? -3.4 : -3.5, kd, { ...VI, size: v ? .32 : .42 });
      }
      const ki = show(t, e.ici2 - .2);
      if (ki > .02) Bio.img('huart', v ? 0 : -8.0, v ? -5.4 : -2.4, v ? 2.8 : 4.0, { al: ki * .95 });
    },

    /* the mammals */
    5(t) {
      const v = D.v; pale();
      Bio.img('renard_a', v ? -2.6 : -8.6, v ? 3.2 : .6, v ? 2.8 : 4.4, { al: show(t, f.s) * .95 });
      pil(_(v ? 'des poils, et du lait|pour les petits' : 'des poils, et du lait pour les petits', v ? 'hair, and milk|for the young' : 'hair, and milk for the young'), v ? 0 : -6.4, v ? 5.3 : 3.4, show(t, f.poils - .1), { ...BR, size: v ? .38 : .48 });
      const ko = show(t, f.trois - .1);
      if (ko > .02) {
        const ex = v ? 2.6 : -1.8, ey = v ? 3.2 : 1.4, es = v ? 1.25 : 1.8;
        D.loupe([ex, ey], ex, ey, es, ko, () => {
          Nat.bande(es, -es, ['#fbf2ea', '#f0e0d2']);
          D.ligne([[-es * .58, es * .40], [-es * .42, -es * .26]], VROS, es * .12, 1);                      /* the hammer */
          VRovale(-es * .60, es * .44, es * .17, es * .15, VROS, 1);
          VRforme([[-es * .22, es * .44], [es * .04, es * .26], [-es * .02, -es * .06], [-es * .28, es * .08]], VROS, 1, .04);   /* the anvil */
          D.ligne([[-es * .02, -es * .02], [es * .26, -es * .12]], VROS, es * .10, 1);
          D.ligne(VRcercle(es * .54, -es * .06, es * .20, es * .15, 18), sombre(VROS, .3), es * .08, 1, { ferme: 1 });           /* the stirrup */
          D.ligne([[es * .34, -es * .06], [es * .40, es * .22]], VROS, es * .07, 1);
          D.ligne([[-es * .80, -es * .52], [es * .84, -es * .52]], '#c9b8a8', es * .09, .9);
        }, { bg: '#fbf2ea' });
        nom(_(v ? 'trois petits os|dans l’oreille' : 'trois petits os|dans l’oreille moyenne', v ? 'three small bones|in the ear' : 'three small bones|in the middle ear'), v ? 0 : -2.4, v ? 1.6 : -.9, [ex, ey - es * .8], ko, { ...BL, size: v ? .32 : .42 });
      }
      pil(_(v ? 'un diaphragme,|et le sang toujours chaud' : 'un diaphragme pour respirer,|et le sang toujours chaud', v ? 'a diaphragm,|and warm blood always' : 'a diaphragm to breathe with,|and blood always warm'), v ? 0 : -7.6, v ? .1 : -2.8, show(t, f.diaphragme - .1), { ...VE, size: v ? .32 : .42 });
      const M = [['ornithorynque', _(v ? 'monotrèmes :|des œufs' : 'monotrèmes :|un œuf, 5 espèces', v ? 'monotremes:|eggs' : 'monotremes:|an egg, 5 species'), 1.15],
        ['kangourou', _(v ? 'marsupiaux :|une poche' : 'marsupiaux :|poche, 330 espèces', v ? 'marsupials:|a pouch' : 'marsupials:|a pouch, 330 species'), .95],
        ['orque', _(v ? 'placentaires :|tous les autres' : 'placentaires :|tous les autres', v ? 'placentals:|all the rest' : 'placentals:|all the rest'), 1.2]];
      M.forEach(([ph, s, f2], i) => {
        const k = ez(seg(t, f.monotremes - .2 + i * .35, f.monotremes + .5 + i * .35)); if (k < .02) return;
        const x = v ? -2.8 + i * 2.8 : 2.0 + i * 4.0, y = v ? -2.4 : -1.6;
        D.groupe(k, () => {
          Bio.img(ph, x, y, (v ? 2.2 : 3.2) * f2, { al: .95 });
          pil(s, x, y - (v ? 1.4 : 1.8), 1, { ...OR, size: v ? .26 : .32, w: v ? 2.7 : 3.6 });
        });
      });
      pil(_(v ? 'environ 5 200 espèces' : 'environ 5 200 espèces de mammifères', v ? 'about 5,200 species' : 'about 5,200 mammal species'), v ? 0 : 7.0, v ? -5.4 : 3.4, show(t, f.cinqmille - .1), { ...VI, size: v ? .32 : .44 });
    },

    /* here, in Ontario */
    6(t) {
      const v = D.v, kB = ez(seg(t, g.route - .9, g.route - .1)), kA = 1 - kB;
      if (kA > .02) D.groupe(kA, () => {
        pale();
        pil(_(v ? 'les cinq groupes|vivent ici' : 'les cinq groupes vivent ici, en Ontario', v ? 'all five groups|live here' : 'all five groups live here, in Ontario'), v ? 0 : -5.6, v ? 5.3 : 3.4, show(t, g.ici - .1), { ...VE, size: v ? .38 : .48 });
        const P = [['omble', 1.0], ['necture', .9], ['tortue_p2', 1.0], ['huart', 1.1], ['caribou', 1.2]];
        P.forEach(([ph, f2], i) => {
          const k = ez(seg(t, g.groupes - .2 + i * .25, g.groupes + .5 + i * .25)); if (k < .02) return;
          const x = v ? (i < 3 ? -3.3 + i * 3.3 : -1.65 + (i - 3) * 3.3) : -9.4 + i * 4.7, y = v ? (i < 3 ? 2.4 : .2) : 1.0;
          Bio.img(ph, x, y, (v ? 2.1 : 3.2) * f2, { al: k * .95 });
        });
        pil(_(v ? 'huit espèces de tortues,|les huit en péril' : 'huit espèces de tortues en Ontario, et les huit sont en péril', v ? 'eight turtle species,|all eight at risk' : 'eight turtle species in Ontario, and all eight are at risk'), 0, v ? -2.4 : -2.0, show(t, g.huit - .1), { ...RO, size: v ? .34 : .46 });
        pil(_(v ? '8 à 25 ans avant|de pondre' : 'une tortue attend de 8 à 25 ans avant de pondre', v ? '8 to 25 years before|laying eggs' : 'a turtle waits 8 to 25 years before it lays eggs'), v ? 0 : -6.0, v ? -3.8 : -3.4, show(t, g.vingtcinq - .1), { ...OR, size: v ? .34 : .44 });
        pil(_(v ? 'moins de 2 % des petits|deviennent adultes' : 'moins de 2 % des petits deviennent adultes', v ? 'fewer than 2% of hatchlings|become adults' : 'fewer than 2% of hatchlings become adults'), v ? 0 : 6.2, v ? -5.2 : -3.4, show(t, g.deuxpourcent - .1), { ...BL, size: v ? .34 : .44 });
      });
      if (kB > .02) D.groupe(kB, () => {
        const sol = v ? -1.4 : -1.6;
        Nat.fond('VRroute', () => {
          Nat.bande(D.bords.h + .5, sol + 2.4, ['#eef2ec', '#e2eadf']);
          Nat.sol(sol + 2.4, ['#9fb882', '#88a46e']);
          D.plaque(0, sol - .2, D.v ? 13 : 26, D.v ? 2.4 : 2.8, '#8a8e92', 1, 0);
          D.plaque(0, sol - .2, D.v ? 13 : 26, .12, '#e8e4d0', 1, 0);
          Nat.sol(sol - 1.7, ['#9fb882', '#88a46e']);
        });
        const kr = show(t, g.route - .1), u = ez(cl((t - g.route) / 6));
        Bio.img('tortue_p', L(v ? -3.4 : -8.0, v ? 1.2 : 1.6, u), sol - .2, v ? 2.6 : 3.6, { al: kr * .95 });
        pil(_(v ? 'la route tue les adultes,|les ratons mangent les nids' : 'la route tue les adultes,|et les ratons mangent les nids', v ? 'roads kill the adults,|raccoons eat the nests' : 'roads kill the adults,|and raccoons eat the nests'), v ? 0 : -5.0, v ? 5.3 : 3.4, kr, { ...RO, size: v ? .36 : .46 });
        const kn = show(t, g.nids - .2);
        if (kn > .02) Bio.img('raton', v ? 2.8 : 7.6, sol + (v ? 3.0 : 3.2), v ? 2.4 : 3.4, { al: kn * .95 });
        pil(_(v ? 'on l’aide à traverser|dans le sens où elle va' : 'on l’aide à traverser dans le sens où elle allait', v ? 'help it across|the way it was going' : 'help it across the way it was already going'), v ? 0 : 4.0, v ? -4.4 : -3.4, show(t, g.aider - .1), { ...VE, size: v ? .34 : .46 });
      });
    },

    /* what to keep */
    bilan(t) {
      const v = D.v; pale();
      const T = [[_('les poissons :|branchies, eau', 'fishes:|gills, water'), z.poissons2, BL, 'omble', 1],
        [_('les amphibiens :|peau nue, métamorphose', 'amphibians:|bare skin, metamorphosis'), z.amphibiens2, VE, 'grenouille_bois', 1],
        [_('les reptiles :|œuf amniotique, écailles', 'reptiles:|amniotic egg, scales'), z.reptiles2, OR, 'tortue_p2', 1],
        [_('les oiseaux :|plumes, os creux', 'birds:|feathers, hollow bones'), z.oiseaux2, VI, 'harfang', 1.1],
        [_('les mammifères :|poils, lait', 'mammals:|hair, milk'), z.mammiferes2, BR, 'renard_a', 1.1]];
      T.forEach(([s, tt, o, ph, f2], i) => {
        const k = ez(seg(t, tt - .7, tt + .4)); if (k < .02) return;
        const x = v ? 0 : -9.6 + i * 4.8, y = v ? 4.6 - i * 2.3 : .4;
        D.groupe(k, () => {
          D.plaque(x, y, v ? 9.8 : 4.4, v ? 2.0 : 4.4, '#ffffff', .92, .22);
          Bio.img(ph, v ? x - 3.2 : x, v ? y : y + 1.0, (v ? 2.2 : 3.0) * f2, { al: .95 });
          D.pill(s, v ? x + 1.7 : x, v ? y : y - 1.6, { al: 1, ...o, size: v ? .32 : .36, w: v ? 6.4 : 4.1 });
        });
      });
    }
  };
}

const PLANCHES = {
  poisson: d => Bio.avec(d, () => {
    VRpoisson(-2.0, .8, 6.4, 2, 1, 0);
    VRcolonne(4.6, -3.2, 3.2, 1, 1, 5);
    Bio.img('crapaud', -5.0, -2.2, 3.4, { al: .95 });
    Bio.img('myotis', 1.4, -2.6, 3.6, { al: .95 });
  })
};
