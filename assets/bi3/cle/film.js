/* "La clé dichotomique": écarter la moitié à chaque question, lire une clé, choisir un bon caractère, en construire une, ses limites, et le code-barres ADN de Guelph. */
Bio.charge('photos/pin photos/epinette photos/frene_tronc photos/bouleau_tronc photos/erable photos/chene photos/cepaea1 photos/cepaea3 photos/cepaea5 photos/harm1 photos/harm4 photos/harm7 photos/necture');

const CLVERT = '#3f7a3c', CLPAPIER = '#ffffff';

const CLcercle = (x, y, rx, ry, n = 30, rot = 0) => Array.from({ length: n }, (_, i) => {
  const a = i / n * 2 * Math.PI, u = rx * Math.cos(a), v = ry * Math.sin(a);
  return [x + u * Math.cos(rot) - v * Math.sin(rot), y + u * Math.sin(rot) + v * Math.cos(rot)];
});
const CLforme = (P, c, al = 1, w = .045) => { if (al < .02) return; D.ligne(P, sombre(c, .25), w, al, { ferme: 1, plein: c }); };

/* one leaf or twig of the six trees: 0 pine, 1 spruce, 2 ash, 3 birch, 4 maple, 5 oak */
const CLfeuille = (kind, x, y, s, al = 1, c = CLVERT) => {
  if (al < .02) return;
  const tige = (x0, y0, x1, y1, w) => D.ligne([[x0, y0], [x1, y1]], '#7a6342', w, al);
  if (kind === 0) {                                   /* five long needles held in one sheath */
    tige(x, y - s * 1.05, x, y - s * .78, s * .12);
    CLforme(CLcercle(x, y - s * .80, s * .13, s * .16, 16), '#9a7a4e', al, .03);
    for (let i = 0; i < 5; i++) {
      const a = (i - 2) * .11;
      D.ligne([[x, y - s * .74], [x + Math.sin(a) * s * 1.7, y - s * .74 + Math.cos(a) * s * 1.7]], c, s * .075, al);
    }
    return;
  }
  if (kind === 1) {                                   /* single short needles all round a twig */
    tige(x, y - s * 1.0, x, y + s * .95, s * .14);
    for (let i = 0; i < 13; i++) {
      const yy = y - s * .92 + i * s * .15, d = i % 2 ? 1 : -1;
      D.ligne([[x, yy], [x + d * s * .40, yy + s * .30]], c, s * .085, al);
      D.ligne([[x, yy], [x - d * s * .34, yy + s * .26]], c, s * .08, al * .9);
    }
    return;
  }
  if (kind === 2) {                                   /* a compound leaf: seven leaflets on one rachis */
    tige(x, y - s * 1.1, x, y + s * 1.05, s * .09);
    for (let i = 0; i < 3; i++) {
      const yy = y - s * .55 + i * s * .55;
      [-1, 1].forEach(d => CLforme(CLcercle(x + d * s * .52, yy, s * .40, s * .19, 22, d * .35), c, al, .035));
    }
    CLforme(CLcercle(x, y + s * .92, s * .20, s * .40, 22), c, al, .035);
    return;
  }
  if (kind === 3) {                                   /* a simple leaf with a toothed edge */
    tige(x, y - s * 1.05, x, y - s * .72, s * .09);
    const P = [];
    for (let i = 0; i <= 56; i++) {
      const u = i / 56, a = u * 2 * Math.PI, dent = 1 + .17 * Math.abs(Math.sin(u * Math.PI * 11));
      P.push([x + Math.sin(a) * s * .60 * dent, y + Math.cos(a) * s * .82 * dent - s * .05]);
    }
    CLforme(P, c, al, .035);
    D.ligne([[x, y - s * .80], [x, y + s * .72]], sombre(c, .22), s * .05, al * .8);
    return;
  }
  if (kind === 4) {                                   /* palmate: five lobes from one point */
    tige(x, y - s * 1.1, x, y - s * .72, s * .09);
    const P = [];
    for (let i = 0; i <= 96; i++) {
      const u = i / 96, a = -2.95 + u * 5.9;
      const r = s * (.38 + .62 * Math.pow(Math.abs(Math.cos(a * 2.5)), .8));
      P.push([x + Math.sin(a) * r, y - s * .70 + Math.cos(a) * r]);
    }
    CLforme(P, c, al, .035);
    for (let i = 0; i < 5; i++) { const a = -2.51 + i * 1.256; D.ligne([[x, y - s * .68], [x + Math.sin(a) * s * .70, y - s * .68 + Math.cos(a) * s * .70]], sombre(c, .22), s * .045, al * .75); }
    return;
  }
  tige(x, y - s * 1.05, x, y - s * .74, s * .09);     /* pinnate lobes along one midrib */
  const P = [], Q = [];
  for (let i = 0; i <= 26; i++) {
    const u = i / 26, yy = y - s * .72 + u * s * 1.52;
    const w = s * (.22 + .34 * Math.sin(Math.PI * (.08 + .86 * u))) * (1 + .42 * Math.sin(u * Math.PI * 5.4));
    P.push([x + w, yy]); Q.push([x - w, yy]);
  }
  CLforme([...P, ...Q.reverse()], c, al, .035);
  D.ligne([[x, y - s * .72], [x, y + s * .80]], sombre(c, .22), s * .05, al * .8);
};

/* a dot, for a pile of species */
const CLpion = (x, y, r, al = 1, c = '#2a6fb0') => { if (al < .02) return; D.ball_([x, y], r, c, al); };

/* a small field guide */
const CLlivre = (x, y, s, al = 1) => {
  if (al < .02) return;
  CLforme([[x - s * .62, y - s * .82], [x + s * .62, y - s * .82], [x + s * .62, y + s * .82], [x - s * .62, y + s * .82]], '#2e6b52', al, .05);
  CLforme([[x - s * .50, y - s * .74], [x + s * .56, y - s * .74], [x + s * .56, y + s * .74], [x - s * .50, y + s * .74]], CLPAPIER, al, .03);
  for (let i = 0; i < 5; i++) D.ligne([[x - s * .38, y + s * (.46 - i * .22)], [x + s * (i % 2 ? .22 : .40), y + s * (.46 - i * .22)]], '#b9c3c8', s * .07, al * .9);
  CLfeuille(4, x + s * .14, y - s * .04, s * .34, al * .9);
};

/* a phone taking a picture */
const CLtel = (x, y, s, al = 1) => {
  if (al < .02) return;
  CLforme([[x - s * .46, y - s * .86], [x + s * .46, y - s * .86], [x + s * .46, y + s * .86], [x - s * .46, y + s * .86]], '#3b4650', al, .05);
  CLforme([[x - s * .36, y - s * .70], [x + s * .36, y - s * .70], [x + s * .36, y + s * .74], [x - s * .36, y + s * .74]], '#e8f0f4', al, .03);
  CLfeuille(3, x, y + s * .16, s * .34, al * .95);
  D.ligne([[x - s * .24, y - s * .44], [x + s * .24, y - s * .44]], '#9fb0bb', s * .08, al);
  D.ligne([[x - s * .18, y - s * .60], [x + s * .10, y - s * .60]], '#9fb0bb', s * .07, al * .8);
};

/* a DNA barcode: coloured bars */
const CLcode = (x, y, w, h, al = 1, k = 1) => {
  if (al < .02) return;
  D.plaque(x, y, w, h, '#ffffff', al * .95, .12);
  const C = ['#2a6fb0', '#2e7d46', '#c98a1a', '#b23a2e'];
  for (let i = 0; i < 26; i++) {
    const u = (i + .5) / 26, bw = w * (.012 + .018 * hasard(i * 7));
    if (u > k) break;
    D.plaque(x - w / 2 + u * w, y, bw, h * .72, C[Math.floor(hasard(i * 3) * 4)], al * .9, .02);
  }
};

function creerFilm({ at, SC, _, LG }) {
  const K = (s, M) => { const o = { s: at(s, 0, 0) }; M.forEach((m, i) => m.split(' ').forEach(x => { o[x] = at(s, i, x); })); return o; };
  const a = K(0, ['trouve nom', 'deux choix', 'moitie pile', 'suivre numero', 'dichotomique cle']),
    b = K(1, ['couplet numerote', 'lettres ab', 'suit numero2', 'nom fin', 'erable exemple']),
    c = K(2, ['stable change', 'compter forme', 'couleur varie', 'taille reference', 'annee visible']),
    d = K(3, ['coupe deux2', 'huit paquets', 'quatre questions', 'mauvaise sept', 'moitie3 vite']),
    e = K(4, ['six especes', 'caractere partage', 'ecrire couplet', 'recommencer paquet', 'tester camarade']),
    f = K(5, ['jeune adulte', 'abime manque', 'variation espece', 'region liste', 'pasur honnete']),
    g = K(6, ['guide papier', 'appli photo', 'adn barres', 'guelph hebert', 'cinqcent poisson']),
    z = K('bilan', ['lire2', 'caractere2', 'couper2', 'limites2', 'adn2']);
  const OR = { bg: '#ffecc2', fg: '#6d4800' }, BL = { bg: '#dbe6fb', fg: '#1f3f9e' }, VE = { bg: '#d9efdf', fg: '#1d5c33' }, VI = { bg: '#e8dffa', fg: '#4a2a94' }, RO = { bg: '#f8ddd8', fg: '#8f1f1b' }, BR = { bg: '#efe2cf', fg: '#6b4421' };
  const pil = (s, x, y, al = 1, o = {}) => D.pill(s, x, y, { al, size: .52, ...o }), nom = (s, x, y, v, al = 1, o = {}) => D.nom(s, x, y, v, { al, size: .48, ...o });
  const pale = (al = 1) => Nat.bande(D.bords.h + .5, D.bords.b - .5, ['#f4f6f2', '#e6eae2'], al);

  return {
    /* each question throws half the pile away */
    0(t) {
      const v = D.v; pale();
      const k2 = show(t, a.moitie - .1), k3 = show(t, a.suivre - .1), k4 = show(t, a.dichotomique - .1);
      const vivant = i => k3 > .5 ? (i === 0 ? 1 : .14) : k2 > .5 ? (i < 2 ? 1 : .14) : 1;
      for (let i = 0; i < 6; i++) {
        const x = v ? (i % 3) * 3.3 - 3.3 : -9.5 + i * 3.8, y = v ? (i < 3 ? 2.9 : .5) : 1.4;
        CLfeuille(i, x, y, v ? 1.0 : 1.35, show(t, a.s) * (.18 + .82 * vivant(i)));
      }
      pil(_(v ? 'tu as une feuille,|il te faut son nom' : 'tu as une feuille dans la main, il te faut le nom de l’arbre', v ? 'you have a leaf,|you need its name' : 'you have a leaf in your hand, you need the name of the tree'), 0, v ? 5.3 : 3.4, show(t, a.trouve - .1), { ...BL, size: v ? .38 : .48 });
      const kq = show(t, a.deux - .1);
      if (kq > .02) pil(_(k3 > .5 ? 'ses aiguilles sont-elles en paquets ?' : k2 > .5 ? 'a-t-elle des aiguilles ?' : 'une question, deux réponses', k3 > .5 ? 'are its needles in bundles?' : k2 > .5 ? 'does it have needles?' : 'one question, two answers'), 0, v ? -1.8 : -1.0, kq, { ...OR, size: v ? .36 : .48 });
      if (k2 > .02) pil(_(k3 > .5 ? 'il en reste une' : 'il en reste deux sur six', k3 > .5 ? 'one is left' : 'two left out of six'), 0, v ? -3.2 : -2.4, k2, { ...VE, size: v ? .34 : .44 });
      if (k4 > .02) pil(_(v ? 'une clé dichotomique :|des questions à deux réponses' : 'une clé dichotomique : une suite de questions à deux réponses', v ? 'a dichotomous key:|questions with two answers' : 'a dichotomous key: a run of questions with two answers'), 0, v ? -4.8 : -3.6, k4, { ...VI, size: v ? .34 : .46 });
    },

    /* how to read a key */
    1(t) {
      const v = D.v; pale();
      const L = [[_('1a. des aiguilles', '1a. needles'), _('→ 2', '→ 2')], [_('1b. une feuille large et plate', '1b. a wide flat leaf'), _('→ 3', '→ 3')],
        [_('3a. plusieurs folioles sur une tige', '3a. several leaflets on one stalk'), _('le frêne', 'ash')], [_('3b. une seule pièce', '3b. a single piece'), _('→ 4', '→ 4')],
        [_('4a. des lobes', '4a. lobes'), _('→ 5', '→ 5')], [_('4b. un bord denté, sans lobes', '4b. a toothed edge, no lobes'), _('le bouleau', 'birch')],
        [_('5a. les nervures partent d’un point', '5a. veins from a single point'), _('l’érable', 'maple')], [_('5b. une nervure centrale', '5b. one central vein'), _('le chêne', 'oak')]];
      const actif = show(t, b.suit - .1) > .5 ? [1, 3, 4, 6] : show(t, b.lettres - .1) > .5 ? [0, 1] : [];
      const cx = v ? 0 : -4.6, cy = v ? 1.5 : -.1, cw = v ? 10.6 : 13.2, ch = v ? 6.2 : 6.6;
      D.groupe(show(t, b.s), () => {
        D.plaque(cx, cy, cw, ch, '#ffffff', .95, .25);
        L.forEach(([q, r], i) => {
          const y = cy + ch / 2 - (v ? .6 : .65) - i * (v ? .74 : .78), on = actif.includes(i);
          if (on) D.plaque(cx, y + (v ? .06 : .06), cw - .5, v ? .62 : .66, '#eaf1fb', 1, .14);
          D.big(q, cx - cw / 2 + .45, y, v ? .33 : .41, 1, { c: on ? '#1f3f9e' : '#3b4650', w: on ? 700 : 500, al: 'left' });
          D.big(r, cx + cw / 2 - .45, y, v ? .33 : .41, 1, { c: on ? '#1f3f9e' : '#6b7680', w: on ? 700 : 500, al: 'right' });
        });
      });
      pil(_(v ? 'une clé : des couplets|numérotés, a et b' : 'une clé est faite de couplets numérotés : a et b', v ? 'a key: numbered|couplets, a and b' : 'a key is made of numbered couplets: a and b'), 0, v ? 5.3 : 3.4, show(t, b.couplet - .1), { ...BL, size: v ? .36 : .48 });
      const kf = show(t, b.nom - .1);
      if (kf > .02) {
        CLfeuille(4, v ? -2.6 : 7.6, v ? -3.4 : 1.6, v ? 1.1 : 1.7, kf);
        pil(_('l’érable à sucre', 'sugar maple'), v ? 2.0 : 7.6, v ? -3.4 : -1.2, kf, { ...VE, size: v ? .34 : .46 });
      }
      const ke = show(t, b.erable - .2);
      if (ke > .02) Bio.img('erable', v ? 0 : 7.6, v ? -5.2 : -3.0, v ? 3.0 : 4.0, { al: ke * .95 });
    },

    /* what makes a good character */
    2(t) {
      const v = D.v; pale();
      pil(_(v ? 'un bon caractère|ne change pas' : 'un bon caractère ne change pas d’un individu à l’autre', v ? 'a good character|does not change' : 'a good character does not change from one individual to the next'), 0, v ? 5.3 : 3.4, show(t, c.stable - .1), { ...BL, size: v ? .36 : .48 });
      const B = [[_('compter : 5 pétales, 8 pattes', 'count: 5 petals, 8 legs'), c.compter], [_('la forme du bord, des nervures', 'the shape of the edge, of the veins'), c.forme], [_('ce qui se voit toute l’année', 'what shows all year round'), c.annee]];
      B.forEach(([s2, tt], i) => {
        const k = show(t, tt - .15); if (k < .02) return;
        pil(s2, v ? 0 : -7.0, v ? 3.7 - i * 1.2 : 1.8 - i * 1.2, k, { ...VE, size: v ? .30 : .40, w: v ? 9.8 : 8.2 });
      });
      const kc = show(t, c.couleur - .1);
      if (kc > .02) {
        ['cepaea1', 'cepaea3', 'cepaea5'].forEach((ph, i) => Bio.img(ph, v ? -3.2 + i * 3.2 : 2.8 + i * 3.6, v ? -.4 : 1.4, v ? 2.4 : 3.2, { al: kc * .95 }));
        pil(_(v ? 'trois coquilles,|une seule espèce' : 'trois coquilles, une seule espèce : la couleur ne dit rien', v ? 'three shells,|one single species' : 'three shells, one single species: colour says nothing'), v ? 0 : 6.4, v ? -2.4 : -.6, kc, { ...RO, size: v ? .32 : .44 });
      }
      const kt = show(t, c.taille - .1);
      if (kt > .02) pil(_(v ? '« grand » ne veut rien dire|sans point de comparaison' : '« grand » ne veut rien dire sans point de comparaison', v ? '"big" means nothing|with nothing to compare' : '“big” means nothing with nothing to compare it to'), v ? 0 : 6.4, v ? -3.8 : -2.2, kt, { ...OR, size: v ? .32 : .44 });
      const ka = show(t, c.visible - .2);
      if (ka > .02 && v) pil(_('un caractère visible toute l’année', 'a character that shows all year'), 0, -5.2, ka, { ...VE, size: .30 });
    },

    /* every question cuts the pile in two */
    3(t) {
      const v = D.v; pale();
      pil(_(v ? 'chaque question|coupe la pile en deux' : 'chaque question coupe la pile en deux', v ? 'every question|cuts the pile in two' : 'every question cuts the pile in two'), v ? 0 : -5.4, v ? 5.3 : 3.4, show(t, d.coupe - .1), { ...BL, size: v ? .36 : .48 });
      const R = [[1, 8, d.coupe], [2, 4, d.huit], [4, 2, d.quatre], [8, 1, d.quatre + 1.6]];
      R.forEach(([groupes, taille, tt], j) => {
        const k = show(t, tt - .2); if (k < .02) return;
        const y = v ? 2.9 - j * 1.7 : 1.9 - j * 1.5;
        D.groupe(k, () => {
          for (let gi = 0; gi < groupes; gi++) {
            const cx = (v ? 9.2 : 18.4) * ((gi + .5) / groupes - .5);
            for (let i = 0; i < taille; i++) {
              const par = Math.min(4, taille), rang = Math.floor(i / par), col = i % par;
              CLpion(cx + (col - (par - 1) / 2) * (v ? .34 : .44), y + rang * (v ? .3 : .38) - (taille > 4 ? (v ? .15 : .19) : 0), v ? .13 : .17, 1, j === 3 ? '#2e7d46' : '#2a6fb0');
            }
          }
          D.big(groupes === 1 ? _('8 espèces', '8 species') : groupes + ' × ' + taille, v ? -5.2 : -11.2, y, v ? .32 : .40, 1, { c: '#6b7680', w: 600, al: 'left' });
        });
      });
      const kq = show(t, d.quatre - .1);
      if (kq > .02) pil(_(v ? '8 espèces : 3 questions|16 espèces : 4 questions' : '8 espèces : 3 questions,|16 espèces : 4 questions', v ? '8 species: 3 questions|16 species: 4 questions' : '8 species: 3 questions,|16 species: 4 questions'), v ? 0 : 6.6, v ? -4.0 : 3.4, kq, { ...VE, size: v ? .32 : .44 });
      const km = show(t, d.mauvaise - .1);
      if (km > .02) pil(_(v ? 'une mauvaise question|laisse 1 d’un côté et 7 de l’autre' : 'une mauvaise question laisse 1 d’un côté et 7 de l’autre : il reste presque tout à faire', v ? 'a poor question leaves|1 on one side and 7 on the other' : 'a poor question leaves 1 on one side and 7 on the other: almost everything is still to do'), 0, v ? -5.3 : -3.5, km, { ...RO, size: v ? .32 : .44 });
    },

    /* building one */
    4(t) {
      const v = D.v; pale();
      pil(_(v ? 'construire une clé :|couper, puis recouper' : 'construire une clé : couper le paquet, puis recouper chaque moitié', v ? 'building a key:|cut, then cut again' : 'building a key: cut the pile, then cut each half again'), 0, v ? 5.3 : 3.6, show(t, e.six - .1), { ...BL, size: v ? .36 : .48 });
      const ks = show(t, e.six - .1), kc = show(t, e.caractere - .1), ke = show(t, e.ecrire - .1), kr = show(t, e.recommencer - .1);
      for (let i = 0; i < 6; i++) {
        const dedans = kc > .5, aig = i < 2;
        const x0 = v ? (i % 3) * 3.0 - 3.0 : -9.4 + i * 3.76, y0 = v ? (i < 3 ? 4.1 : 2.5) : 2.2;
        const x1 = dedans ? (v ? (aig ? -1.3 + i * 2.6 : -3.9 + (i - 2) * 2.6) : (aig ? -7.2 + i * 2.4 : 1.6 + (i - 2) * 2.3)) : x0;
        const y1 = dedans ? (v ? (aig ? 2.0 : -1.8) : -.6) : y0;
        const u = ez(seg(t, e.caractere, e.caractere + 1.2));
        CLfeuille(i, L(x0, x1, u), L(y0, y1, u), v ? .85 : 1.15, ks);
      }
      if (kc > .02) {
        [[_('des aiguilles', 'needles'), v ? 0 : -5.4, v ? 2.1 : -.6, v ? 10.4 : 7.4, v ? 2.4 : 3.4],
        [_('une feuille plate', 'a flat leaf'), v ? 0 : 5.0, v ? -1.7 : -.6, v ? 10.4 : 11.6, v ? 2.4 : 3.4]].forEach(([s2, bx, by, bw, bh], i) => {
          D.groupe(kc, () => {
            D.plaque(bx, by, bw, bh, '#ffffff', .55, .22);
            pil(s2, bx, by - (v ? 1.5 : 1.9), 1, { ...(i ? VE : OR), size: v ? .30 : .40 });
          });
        });
      }
      if (ke > .02 && (!v || kr < .5)) pil(_(v ? '1a. des aiguilles → 2|1b. une feuille plate → 3' : '1a. des aiguilles → 2      1b. une feuille plate → 3', v ? '1a. needles → 2|1b. a flat leaf → 3' : '1a. needles → 2      1b. a flat leaf → 3'), v ? 0 : -5.0, v ? -5.0 : -3.5, ke, { ...VI, size: v ? .32 : .44 });
      if (kr > .02) pil(_(v ? 'puis on recoupe|chaque paquet' : 'puis on recoupe chaque paquet', v ? 'then cut each pile|again' : 'then cut each pile again'), v ? 0 : 6.6, v ? -5.0 : -3.5, kr, { ...VE, size: v ? .30 : .42 });
    },

    /* what a key cannot do */
    5(t) {
      const v = D.v; pale();
      pil(_(v ? 'une clé ne peut pas|tout faire' : 'une clé a des limites, et c’est normal', v ? 'a key cannot|do everything' : 'a key has limits, and that is normal'), 0, v ? 5.3 : 3.4, show(t, f.jeune - .1), { ...BL, size: v ? .36 : .48 });
      const T = [[_(v ? 'un jeune ne|ressemble pas à l’adulte' : 'un jeune ne ressemble|pas à l’adulte', v ? 'a young one does not|look like the adult' : 'a young one does not|look like the adult'), f.jeune, 0],
        [_(v ? 'une feuille abîmée,|une pièce qui manque' : 'une feuille abîmée,|une pièce qui manque', v ? 'a damaged leaf,|a missing part' : 'a damaged leaf,|a missing part'), f.abime, 1],
        [_(v ? 'la variation dans|une même espèce' : 'la variation à l’intérieur|d’une même espèce', v ? 'variation inside|one species' : 'variation inside|one single species'), f.variation, 2],
        [_(v ? 'une espèce qui n’est|pas dans la clé' : 'une espèce qui n’est pas|dans la clé, ou d’ailleurs', v ? 'a species that is not|in the key' : 'a species that is not in|the key, or from elsewhere'), f.region, 3]];
      T.forEach(([s2, tt, kind], i) => {
        const k = show(t, tt - .15); if (k < .02) return;
        const x = v ? (i % 2 ? 2.7 : -2.7) : -9.0 + i * 6.0, y = v ? (i < 2 ? 2.4 : -1.2) : 1.0;
        D.groupe(k, () => {
          if (kind === 0) Bio.img('necture', x, y, v ? 2.4 : 3.4, { al: .95 });
          if (kind === 1) { CLfeuille(4, x, y, v ? 1.0 : 1.4, 1); D.plaque(x + (v ? .55 : .75), y + (v ? .15 : .2), v ? 1.3 : 1.8, v ? 1.3 : 1.8, '#f4f6f2', 1, .5); }
          if (kind === 2) ['harm1', 'harm4', 'harm7'].forEach((ph, j) => Bio.img(ph, x + (j - 1) * (v ? .95 : 1.3), y, v ? 1.1 : 1.5, { al: .95 }));
          if (kind === 3) { D.plaque(x, y, v ? 1.7 : 2.3, v ? 2.0 : 2.7, '#ffffff', .95, .2); D.big('?', x, y - (v ? .4 : .55), v ? 1.2 : 1.6, 1, { c: '#8f1f1b', w: 800 }); }
          pil(s2, x, y - (v ? 1.7 : 2.3), 1, { ...OR, size: v ? .26 : .36, w: v ? 3.0 : 5.6 });
        });
      });
      pil(_(v ? '« je ne suis pas sûr »|est une vraie réponse' : '« je ne suis pas sûr » est une vraie réponse, en science', v ? '"I am not sure"|is a real answer' : '“I am not sure” is a real answer, in science'), 0, v ? -4.8 : -3.4, show(t, f.pasur - .1), { ...VE, size: v ? .34 : .46 });
    },

    /* here: from paper to DNA */
    6(t) {
      const v = D.v; pale();
      pil(_(v ? 'd’un guide de papier|au code-barres ADN' : 'd’un guide de papier au code-barres ADN', v ? 'from a paper guide|to the DNA barcode' : 'from a paper guide to the DNA barcode'), v ? 0 : -6.0, v ? 5.3 : 3.4, show(t, g.guide - .1), { ...BL, size: v ? .36 : .48 });
      const kg = show(t, g.guide - .1), kp = show(t, g.appli - .1), kd = show(t, g.adn - .1);
      if (kg > .02) { CLlivre(v ? -2.8 : -8.8, v ? 3.2 : 1.4, v ? 1.3 : 1.8, kg); pil(_(v ? 'un guide, une clé,|une loupe' : 'un guide, une clé, une loupe', v ? 'a guide, a key,|a hand lens' : 'a guide, a key, a hand lens'), v ? 1.6 : -8.8, v ? 3.2 : -.8, kg, { ...BR, size: v ? .30 : .40, w: v ? 3.6 : 5.0 }); }
      if (kp > .02) { CLtel(v ? -2.8 : -2.6, v ? .6 : 1.4, v ? 1.3 : 1.8, kp); pil(_(v ? 'une appli propose,|tu vérifies' : 'une appli propose un nom,|c’est toi qui vérifies', v ? 'an app suggests,|you check' : 'an app suggests a name,|you are the one who checks'), v ? 1.6 : -2.6, v ? .6 : -.8, kp, { ...OR, size: v ? .30 : .40, w: v ? 3.6 : 5.4 }); }
      if (kd > .02) {
        CLcode(v ? -2.8 : 5.4, v ? -2.0 : 1.4, v ? 2.2 : 5.6, v ? 1.5 : 2.0, kd, ez(seg(t, g.adn, g.adn + 1.4)));
        pil(_(v ? 'un bout d’ADN|lu comme un code' : 'un court bout d’ADN,|lu comme un code-barres', v ? 'a piece of DNA|read like a code' : 'a short piece of DNA,|read like a barcode'), v ? 1.6 : 5.4, v ? -2.0 : -.8, kd, { ...VI, size: v ? .30 : .40, w: v ? 3.6 : 6.0 });
      }
      const kh = show(t, g.guelph - .1);
      if (kh > .02) pil(_(v ? 'à Guelph, en 2003 :|Paul Hebert' : 'l’idée est née à Guelph, en Ontario, en 2003, avec Paul Hebert', v ? 'at Guelph, in 2003:|Paul Hebert' : 'the idea was born at Guelph, in Ontario, in 2003, with Paul Hebert'), v ? 0 : -4.6, v ? -4.0 : -2.8, kh, { ...VE, size: v ? .32 : .44 });
      const kc = show(t, g.cinqcent - .1);
      if (kc > .02) pil(_(v ? '500 000 espèces en dix ans ;|10 à 50 % des poissons mal étiquetés' : '500 000 espèces en dix ans ; de 10 à 50 % des poissons vendus étaient mal étiquetés', v ? '500,000 species in ten years;|10 to 50% of fish mislabelled' : '500,000 species in ten years; 10 to 50% of fish sold were mislabelled'), v ? 0 : 5.0, v ? -5.3 : -3.5, kc, { ...RO, size: v ? .30 : .42 });
    },

    /* what to keep */
    bilan(t) {
      const v = D.v; pale();
      const T = [[_('lire : un couplet,|deux choix, un numéro', 'read: one couplet,|two choices, one number'), z.lire2, BL, 0],
        [_('choisir un caractère|stable, pas la couleur', 'pick a character that|is stable, not colour'), z.caractere2, RO, 1],
        [_('chaque question|coupe la pile en deux', 'every question|cuts the pile in two'), z.couper2, VE, 2],
        [_('une clé a des limites :|jeunes, variation, région', 'a key has limits:|young, variation, region'), z.limites2, OR, 3],
        [_('et l’ADN, depuis|Guelph, en 2003', 'and DNA, from|Guelph, in 2003'), z.adn2, VI, 4]];
      T.forEach(([s2, tt, o, kind], i) => {
        const k = ez(seg(t, tt - .7, tt + .4)); if (k < .02) return;
        const x = v ? 0 : -9.6 + i * 4.8, y = v ? 4.6 - i * 2.3 : .4;
        D.groupe(k, () => {
          D.plaque(x, y, v ? 9.8 : 4.4, v ? 2.0 : 4.4, '#ffffff', .92, .22);
          const ix = v ? x - 3.3 : x, iy = v ? y : y + 1.1;
          if (kind === 0) CLlivre(ix, iy, v ? .75 : 1.0, 1);
          if (kind === 1) Bio.img('cepaea3', ix, iy, v ? 1.8 : 2.4, { al: .95 });
          if (kind === 2) { for (let j = 0; j < 4; j++) CLpion(ix + ((j % 2) - .5) * (v ? .5 : .7), iy + (Math.floor(j / 2) - .5) * (v ? .5 : .7), v ? .17 : .22, 1, j < 2 ? '#2a6fb0' : '#9fb0bb'); }
          if (kind === 3) { CLfeuille(5, ix, iy, v ? .85 : 1.1, 1); D.big('?', ix + (v ? .9 : 1.2), iy + (v ? .5 : .7), v ? .7 : .9, 1, { c: '#8f1f1b', w: 800 }); }
          if (kind === 4) CLcode(ix, iy, v ? 2.0 : 2.6, v ? 1.0 : 1.3, 1, 1);
          D.pill(s2, v ? x + 1.7 : x, v ? y : y - 1.6, { al: 1, ...o, size: v ? .30 : .34, w: v ? 6.4 : 4.1 });
        });
      });
    }
  };
}

const PLANCHES = {
  feuilles: d => Bio.avec(d, () => {
    [0, 1, 2, 3, 4, 5].forEach((k, i) => CLfeuille(k, -4.6 + (i % 3) * 4.6, i < 3 ? 1.5 : -1.9, 1.35, 1));
  })
};
