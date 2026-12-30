/* "Ce qui menace les espèces": la perte d’habitat, la fragmentation et les routes, les espèces envahissantes, la surexploitation, la pollution, et ce qui marche. */
Bio.charge('photos/agrile photos/galeries photos/phragmite photos/esturgeon photos/tortue_p photos/faucon_v photos/sagittaire photos/bourdon_a');

const MEVERT = '#3f7a3c', MEEAU = '#8fb8d8', MEROUGE = '#b23a2e', MEGRIS = '#9aa7b2';

const MEcercle = (x, y, rx, ry, n = 26, rot = 0) => Array.from({ length: n }, (_, i) => {
  const a = i / n * 2 * Math.PI, u = rx * Math.cos(a), v = ry * Math.sin(a);
  return [x + u * Math.cos(rot) - v * Math.sin(rot), y + u * Math.sin(rot) + v * Math.cos(rot)];
});
const MEforme = (P, c, al = 1, w = .04) => { if (al < .02) return; D.ligne(P, sombre(c, .25), w, al, { ferme: 1, plein: c }); };

/* a tree seen from the side: alive, thinning, or dead */
const MEarbre = (x, y, h, al = 1, c = MEVERT, etat = 0) => {
  if (al < .02) return;
  D.ligne([[x, y], [x - h * .04, y + h * .55]], '#7a6342', h * .10, al);
  if (etat > 1) {
    [[-.26, .82], [.24, .84], [-.14, .98], [.16, .99]].forEach(([dx, dy]) => D.ligne([[x, y + h * .5], [x + h * dx, y + h * dy]], '#8a7a62', h * .045, al));
    return;
  }
  const r = h * (etat ? .22 : .32);
  MEforme(MEcercle(x, y + h * .72, r * 1.25, r, 22), etat ? melange(c, '#b8a87a', .5) : c, al, .035);
  if (!etat) MEforme(MEcercle(x - r * .55, y + h * .56, r * .72, r * .58, 18), sombre(c, .10), al * .9, .03);
};

/* a road from above, with a dashed middle line */
const MEroute = (x0, x1, y, w, al = 1) => {
  if (al < .02) return;
  D.ligne([[x0, y + w / 2], [x1, y + w / 2], [x1, y - w / 2], [x0, y - w / 2]], '#6f7780', .04, al, { ferme: 1, plein: '#7e868f' });
  for (let x = x0 + .3; x < x1 - .2; x += 1.1) D.ligne([[x, y], [x + .55, y]], '#f2f3f0', w * .10, al * .9);
};

/* a car seen from above */
const MEauto = (x, y, s, al = 1, c = '#c0392b') => {
  if (al < .02) return;
  MEforme(MEcercle(x, y, s * .52, s * .26, 18), c, al, .03);
  MEforme(MEcercle(x + s * .10, y, s * .20, s * .20, 14), '#cfd8de', al * .9, .02);
  D.ligne([[x - s * .46, y - s * .20], [x - s * .46, y + s * .20]], '#2f3a44', s * .07, al * .8);
};

/* a turtle from above */
const MEtortue = (x, y, s, al = 1, rot = 0) => {
  if (al < .02) return;
  D.tourne(x, y, rot, () => {
    [[-.34, .30], [.34, .30], [-.34, -.30], [.34, -.30]].forEach(([dx, dy]) => MEforme(MEcercle(x + s * dx, y + s * dy, s * .16, s * .11, 12, dy * .9), '#6f7a4e', al, .025));
    MEforme(MEcercle(x + s * .52, y, s * .15, s * .12, 14), '#6f7a4e', al, .025);
    MEforme(MEcercle(x, y, s * .46, s * .36, 24), '#4c6136', al, .035);
    for (let i = 0; i < 5; i++) {
      const a = i / 5 * 6.283;
      D.ligne(MEcercle(x + Math.cos(a) * s * .24, y + Math.sin(a) * s * .19, s * .11, s * .09, 10), sombre('#4c6136', .25), s * .025, al * .8, { ferme: 1 });
    }
    D.ligne([[x - s * .52, y + s * .06], [x - s * .62, y]], '#6f7a4e', s * .07, al);
  });
};

/* a pipe pouring into the water */
const ECpoissonME = (x, y, l, al = 1, c = '#8a9aa8') => {
  if (al < .02) return;
  D.ligne([[x - l * .5, y], [x - l * .15, y + l * .18], [x + l * .25, y + l * .12], [x + l * .45, y], [x + l * .25, y - l * .12], [x - l * .15, y - l * .18]], sombre(c, .2), l * .05, al, { ferme: 1, plein: c });
  D.ligne([[x + l * .45, y], [x + l * .62, y + l * .16], [x + l * .62, y - l * .16]], sombre(c, .2), l * .04, al, { ferme: 1, plein: c });
  D.ball_([x - l * .30, y + l * .04], l * .05, '#2b3640', al);
};

const MEtuyau = (x, y, s, al = 1) => {
  if (al < .02) return;
  D.ligne([[x - s * .8, y], [x, y]], '#8d959c', s * .34, al);
  D.ligne([[x, y - s * .18], [x + s * .12, y - s * .50]], '#9fc08a', s * .16, al * .8);
  for (let i = 0; i < 3; i++) D.ball_([x + s * (.16 + i * .06), y - s * (.70 + i * .32)], s * .09, '#9fc08a', al * (.8 - i * .2));
};

function creerFilm({ at, SC, _, LG }) {
  const K = (s, M) => { const o = { s: at(s, 0, 0) }; M.forEach((m, i) => m.split(' ').forEach(x => { o[x] = at(s, i, x); })); return o; };
  const a = K(0, ['cinq menaces', 'habitat moitie', 'envahissantes nouvelles', 'surexploitation prises', 'pollution climat']),
    b = K(1, ['marais perdus', 'sud soixantedix', 'toronto neuf', 'especes risque', 'monde moitie']),
    c = K(2, ['meme surface', 'quatre morceaux', 'interieur perdu', 'route coupe', 'tortues femelles']),
    d = K(3, ['agrile windsor', 'galeries ecorce', 'tuer dixans', 'perche victoria', 'pourquoi reussissent']),
    e = K(4, ['morue quatrecents', 'chalutiers effondre', 'esturgeon lent', 'regle tardive', 'quota surveille']),
    f = K(5, ['engrais algues', 'sel routes', 'plastique eau', 'ddt coquilles', 'invisible longtemps']),
    g = K(6, ['aires protegees', 'loi especes', 'faucon revenu', 'passages tortues', 'toi bois']),
    z = K('bilan', ['habitat2', 'morceaux2', 'envahissantes2', 'surexploitation2', 'reparer2']);
  const OR = { bg: '#ffecc2', fg: '#6d4800' }, BL = { bg: '#dbe6fb', fg: '#1f3f9e' }, VE = { bg: '#d9efdf', fg: '#1d5c33' }, VI = { bg: '#e8dffa', fg: '#4a2a94' }, RO = { bg: '#f8ddd8', fg: '#8f1f1b' }, BR = { bg: '#efe2cf', fg: '#6b4421' };
  const pil = (s, x, y, al = 1, o = {}) => D.pill(s, x, y, { al, size: .52, ...o });
  const pale = (al = 1) => Nat.bande(D.bords.h + .5, D.bords.b - .5, ['#f6f6f2', '#eae9e2'], al);

  return {
    /* five threats, and the biggest one */
    0(t) {
      const v = D.v; pale();
      const k0 = show(t, a.s), kh = show(t, a.habitat - .1), ke = show(t, a.envahissantes - .1), ks = show(t, a.surexploitation - .1), kp = show(t, a.pollution - .1);
      const T = [
        [k0, _('la perte d’habitat', 'habitat loss'), (x, y, s) => { MEarbre(x - s * .5, y + s * .5, s * 1.1, 1); D.ligne([[x + s * .05, y - s * .5], [x + s * .9, y - s * .5], [x + s * .9, y + s * .1], [x + s * .48, y + s * .5], [x + s * .05, y + s * .1]], '#b08a5a', .035, 1, { ferme: 1, plein: '#c79e68' }); }],
        [ke, _('les espèces envahissantes', 'invasive species'), (x, y, s) => {
          for (let i = -1; i <= 1; i += 2) for (let j = 0; j < 3; j++) D.ligne([[x + i * s * .16, y + s * (.18 - j * .22)], [x + i * s * .46, y + s * (.30 - j * .26)]], '#2b3640', s * .05, .9);
          MEforme(MEcercle(x, y - s * .06, s * .22, s * .52, 22), '#3f8f46', 1, .03);
          D.ligne([[x, y + s * .40], [x, y - s * .56]], sombre('#3f8f46', .3), s * .04, .8);
          MEforme(MEcercle(x, y + s * .50, s * .17, s * .16, 16), '#2f6f3a', 1, .025);
          [-1, 1].forEach(i => D.ligne([[x + i * s * .08, y + s * .60], [x + i * s * .26, y + s * .86]], '#2b3640', s * .04, .9));
        }],
        [ks, _('la surexploitation', 'overharvesting'), (x, y, s) => { D.ligne(MEcercle(x, y - s * .1, s * .55, s * .22, 20), '#7b8894', s * .07, 1, { ferme: 1, plein: '#eef2f5' }); for (let i = -2; i <= 2; i++) D.ligne([[x + i * s * .2, y - s * .1], [x + i * s * .12, y - s * .72]], '#9aa7b2', s * .035, .8); D.ligne([[x, y - s * .05], [x + s * .5, y + s * .72]], '#9a7a4e', s * .09, 1); }],
        [kp, _('la pollution', 'pollution'), (x, y, s) => { MEtuyau(x - s * .1, y + s * .1, s * .9, 1); }],
        [kp, _('le climat qui change', 'the changing climate'), (x, y, s) => { D.ball_([x - s * .1, y + s * .2], s * .32, '#f0c04a', 1); for (let i = 0; i < 8; i++) { const an = i / 8 * 6.283; D.ligne([[x - s * .1 + Math.cos(an) * s * .42, y + s * .2 + Math.sin(an) * s * .42], [x - s * .1 + Math.cos(an) * s * .58, y + s * .2 + Math.sin(an) * s * .58]], '#e8a93c', s * .06, .9); } D.ligne([[x + s * .5, y + s * .5], [x + s * .5, y - s * .45]], '#c0392b', s * .11, 1); D.ball_([x + s * .5, y - s * .52], s * .16, '#c0392b', 1); }]
      ];
      T.forEach(([k, nom, dessin], i) => {
        if (k < .02) return;
        const x = v ? (i < 3 ? -3.4 + i * 3.4 : -1.7 + (i - 3) * 3.4) : -9.6 + i * 4.8, y = v ? (i < 3 ? 2.6 : -1.4) : .9;
        D.plaque(x, y, v ? 3.1 : 4.4, v ? 3.2 : 4.0, '#ffffff', k * .92, .18);
        dessin(x, y + (v ? .5 : .6), v ? .9 : 1.15);
        D.big(nom, x, y - (v ? 1.1 : 1.3), v ? .30 : .38, k, { c: '#3b4650', w: 700 });
      });
      pil(_(v ? 'cinq menaces,|et une qui dépasse les autres' : 'cinq menaces pèsent sur les espèces, et une dépasse les autres', v ? 'five threats,|and one above the rest' : 'five threats weigh on species, and one is bigger than the rest'), 0, v ? 5.3 : 3.5, show(t, a.cinq - .1), { ...BL, size: v ? .36 : .48 });
      if (kh > .02) pil(_(v ? 'la moitié des pertes' : 'la perte d’habitat compte pour environ la moitié de la biodiversité perdue', v ? 'half of all the loss' : 'habitat loss accounts for about half of the biodiversity that is lost'), 0, v ? -4.1 : -2.6, kh, { ...RO, size: v ? .32 : .46 });
      if (ks > .02) pil(_(v ? 'souvent plusieurs à la fois' : 'et elles agissent le plus souvent ensemble, sur la même espèce', v ? 'often several at once' : 'and most often they act together, on the same species'), 0, v ? -5.3 : -3.6, ks, { ...OR, size: v ? .30 : .44 });
    },

    /* habitat lost: the wetlands of southern Ontario */
    1(t) {
      const v = D.v; pale();
      const k0 = show(t, a.s), ks = show(t, b.sud - .1), kt = show(t, b.toronto - .1), ke = show(t, b.especes - .1), km = show(t, b.monde - .1);
      const part = kt > .5 ? .10 : ks > .5 ? .30 : 1;
      const mx = v ? 0 : -5.6, my = v ? 2.4 : .8, mw = v ? 9.2 : 10.4, mh = v ? 4.2 : 4.6;
      D.plaque(mx, my, mw, mh, '#d9c9a4', .95 * k0, .16);
      const q = ez(seg(t, b.sud - .1, b.sud + 1.4)), q2 = ez(seg(t, b.toronto - .1, b.toronto + 1.4));
      const large = mw * (1 - .70 * q - .20 * q2);
      D.plaque(mx - mw / 2 + large / 2, my, large, mh * .92, '#8fae7e', .97 * k0, .14);
      for (let i = 0; i < 7; i++) {
        const x = mx - mw / 2 + (i + .5) / 7 * large;
        if (large < mw * .2 && i > 1) break;
        D.ligne(MEcercle(x, my - mh * .18, large * .055, mh * .10, 16), sombre(MEEAU, .2), .03, k0 * .9, { ferme: 1, plein: MEEAU });
      }
      if (large < mw - .4) {
        const g0 = mx - mw / 2 + large + .15, g1 = mx + mw / 2 - .15, nb = 7;
        for (let i = 0; i < nb; i++) {
          const y0 = my - mh * .44 + i * mh * .88 / nb;
          D.ligne([[g0, y0], [g1, y0], [g1, y0 + mh * .88 / nb], [g0, y0 + mh * .88 / nb]], '#c0a06e', .02, k0 * .9, { ferme: 1, plein: i % 2 ? '#d9b887' : '#cba974' });
        }
      }
      Bio.img('sagittaire', mx - mw / 2 + Math.min(large * .5, mw * .18), my + mh * .22, v ? 1.6 : 2.2, { al: k0 * .95 * (large > mw * .18 ? 1 : .3) });
      D.pill(_('un marais du sud de l’Ontario', 'a wetland in southern Ontario'), mx, my - mh / 2 - (v ? .5 : .55), { al: k0, size: v ? .28 : .38, bg: '#ffffff', fg: '#3b4650' });
      pil(_(v ? 'les marais perdus|du sud de l’Ontario' : 'les marais du sud de l’Ontario, en grande partie perdus', v ? 'the lost wetlands|of southern Ontario' : 'the wetlands of southern Ontario, largely lost'), 0, v ? 5.3 : 3.5, show(t, b.marais - .1), { ...BL, size: v ? .36 : .48 });
      const LIG = [[ks, _('environ 70 % des marais d’origine ont disparu', 'about 70% of the original wetlands are gone'), RO], [kt, _('dans la région de Toronto, près de 90 %', 'around Toronto, close to 90%'), RO], [ke, _(v ? '20 % des espèces en péril|de l’Ontario y vivent' : '20 % des espèces en péril de l’Ontario vivent dans ces marais', v ? '20% of Ontario’s species at risk|live there' : '20% of Ontario’s species at risk live in those wetlands'), VI], [km, _('et dans le monde, la moitié des milieux humides', 'and worldwide, half of all wetland habitat'), OR]];
      LIG.forEach(([k, s2, col], i) => { if (k < .02) return; pil(s2, v ? 0 : 6.6, v ? -1.4 - i * 1.1 : 2.2 - i * 1.3, k, { ...col, size: v ? .30 : .42 }); });
    },

    /* same area, cut in pieces: the interior goes */
    2(t) {
      const v = D.v; pale();
      const k0 = show(t, a.s), kq = show(t, c.quatre - .1), ki = show(t, c.interieur - .1), kr = show(t, c.route - .1), ktt = show(t, c.tortues - .1);
      const BOIS = (x, y, s, parts, al) => {
        const n = parts, cote = s / n, bord = cote * .22;
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
          const bx = x - s / 2 + (i + .5) * cote, by = y - s / 2 + (j + .5) * cote, ec = n > 1 ? cote * .88 : cote;
          D.plaque(bx, by, ec, ec, '#9fc08a', al * .95, .10);
          if (ec - 2 * bord > .2) D.plaque(bx, by, ec - 2 * bord, ec - 2 * bord, '#4f7a3f', al * .95, .08);
          if (ec > 1.6) for (let m = 0; m < 3; m++) MEarbre(bx + (m - 1) * ec * .27, by - ec * .36, ec * .30, al * .9, '#6b9a55');
        }
      };
      const sx = v ? 0 : -6.2, sy = v ? 2.8 : .9, s = v ? 4.2 : 5.0;
      if (kr < .5) {
        BOIS(sx, sy, s, 1, k0 * (kq > .5 ? .25 : 1));
        if (kq > .02) BOIS(v ? 0 : 6.2, v ? -1.6 : .9, s, 2, kq);
        if (ki < .5) D.pill(_('un seul boisé', 'one woodland'), sx, sy - s / 2 - (v ? .5 : .6), { al: k0 * (kq > .5 ? .35 : 1) * (1 - cl(ki * 2)), size: v ? .28 : .38, bg: '#ffffff', fg: '#3b4650' });
        if (kq > .02 && ki < .5) D.pill(_('la même surface, en quatre', 'the same area, in four'), v ? 0 : 6.2, (v ? -1.6 : .9) - s / 2 - (v ? .5 : .6), { al: kq * (1 - cl(ki * 2)), size: v ? .28 : .38, bg: '#ffffff', fg: '#3b4650' });
        if (ki > .02) {
          pil(_(v ? 'un boisé : 64 ha d’intérieur' : 'un seul boisé : 64 ha d’intérieur', v ? 'one woodland: 64 ha inside' : 'one woodland: 64 ha of interior'), sx, v ? .3 : -2.2, ki, { ...VE, size: v ? .30 : .42 });
          pil(_(v ? 'en quatre : 36 ha' : 'la même surface en quatre : 36 ha', v ? 'in four: 36 ha' : 'the same area in four: 36 ha'), v ? 0 : 6.2, v ? -4.1 : -2.2, ki, { ...RO, size: v ? .30 : .42 });
          pil(_(v ? 'le bord n’est pas l’intérieur' : 'le vert foncé est l’intérieur du boisé : c’est lui qui disparaît', v ? 'the edge is not the interior' : 'the dark green is the interior of the woodland: that is what disappears'), 0, v ? -5.3 : -3.4, ki, { ...VI, size: v ? .30 : .44 });
        }
      } else {
        const ry = v ? 1.6 : .9;
        BOIS(v ? -3.0 : -7.4, ry, v ? 3.4 : 4.2, 1, 1);
        BOIS(v ? 3.0 : 7.4, ry, v ? 3.4 : 4.2, 1, 1);
        MEroute(v ? -5.6 : -12, v ? 5.6 : 12, ry, v ? .9 : 1.1, kr);
        MEauto(v ? -2.2 : -5.0 + mod(t * 2.2, 14), ry + (v ? .22 : .26), v ? 1.0 : 1.3, kr, '#c0392b');
        MEauto(v ? 2.4 : 6.0 - mod(t * 1.8, 14), ry - (v ? .22 : .26), v ? 1.0 : 1.3, kr, '#2a6fb0');
        MEtortue(v ? .4 : 1.6, ry + (v ? -.1 : -.1), v ? 1.1 : 1.5, kr, .15);
        if (ktt > .02) {
          Bio.img('tortue_p', v ? -3.2 : -8.2, v ? -2.6 : -2.2, v ? 2.4 : 3.2, { al: ktt * .95 });
          pil(_(v ? 'sept des huit tortues|de l’Ontario sont en péril' : 'sept des huit espèces de tortues de l’Ontario sont en péril, à cause des routes', v ? 'seven of Ontario’s eight|turtles are at risk' : 'seven of Ontario’s eight turtle species are at risk, largely because of roads'), v ? .8 : 3.2, v ? -2.2 : -1.8, ktt, { ...RO, size: v ? .30 : .44 });
          pil(_(v ? 'surtout des femelles|qui cherchent un nid' : 'la plupart des tortues écrasées sont des femelles qui cherchent un endroit où pondre', v ? 'mostly females|looking for a nest site' : 'most turtles killed on roads are females looking for a place to lay'), 0, v ? -4.6 : -3.4, ktt, { ...VI, size: v ? .30 : .44 });
        }
      }
      pil(_(v ? 'couper un boisé en morceaux|change tout' : 'couper un boisé en morceaux change tout, même à surface égale', v ? 'cutting a woodland in pieces|changes everything' : 'cutting a woodland into pieces changes everything, even at the same area'), 0, v ? 5.3 : 3.5, show(t, c.meme - .1), { ...BL, size: v ? .34 : .46 });
    },

    /* invasive species: the emerald ash borer */
    3(t) {
      const v = D.v; pale();
      const k0 = show(t, a.s), kg = show(t, d.galeries - .1), ku = show(t, d.tuer - .1), kp = show(t, d.perche - .1), kr = show(t, d.pourquoi - .1);
      const ay = v ? 2.2 : .6;
      if (kp < .5) {
        [0, 1, 2].forEach(i => {
          const x = v ? -3.2 + i * 3.2 : -8.6 + i * 3.4, etat = ku > .5 ? i : i === 0 ? 0 : i === 1 ? (kg > .5 ? 1 : 0) : 0;
          MEarbre(x, ay - (v ? 1.4 : 1.5), v ? 2.8 : 3.4, k0, MEVERT, etat);
          if (ku > .5) D.pill([_('sain', 'healthy'), _('2 ans', '2 years'), _('8 à 10 ans', '8 to 10 years')][i], x, ay - (v ? 1.9 : 2.0), { al: ku, size: v ? .26 : .36, bg: '#ffffff', fg: '#3b4650' });
        });
        Bio.img('agrile', v ? 2.4 : 6.2, ay + (v ? .6 : .6), v ? 1.3 : 1.7, { al: k0 * .95 });
        if (kg > .02) Bio.img('galeries', v ? -2.4 : 9.6, ay + (v ? 1.2 : .8), v ? 2.6 : 4.0, { al: kg * .95 });
      } else {
        Bio.img('phragmite', v ? 0 : -6.0, ay + (v ? .6 : .4), v ? 4.2 : 6.0, { al: kp * .95 });
        if (kr > .02) {
          const R = [_('pas d’ennemi ici', 'no enemy here'), _('beaucoup de petits', 'many young'), _('elles voyagent avec nous', 'they travel with us')];
          R.forEach((s2, i) => pil(s2, v ? 0 : 6.0, v ? -.6 - i * 1.1 : 2.0 - i * 1.3, kr, { ...OR, size: v ? .30 : .42 }));
        }
        pil(_(v ? 'le roseau commun :|un envahisseur des fossés' : 'le roseau commun : un envahisseur des fossés et des marais', v ? 'common reed: an invader|of ditches' : 'common reed: an invader of ditches and wetlands'), v ? 0 : -6.0, v ? -4.2 : -2.8, kp, { ...VE, size: v ? .30 : .42 });
      }
      pil(kp > .5 ? _(v ? 'deux venues d’ailleurs,|installées pour de bon' : 'deux espèces venues d’ailleurs, installées pour de bon', v ? 'two from elsewhere,|here to stay' : 'two species from elsewhere, here to stay')
        : _(v ? 'l’agrile du frêne,|arrivé à Windsor en 2002' : 'l’agrile du frêne, arrivé près de Windsor en 2002', v ? 'the emerald ash borer,|at Windsor in 2002' : 'the emerald ash borer, found near Windsor in 2002'), 0, v ? 5.3 : 3.5, show(t, d.agrile - .1), { ...BL, size: v ? .34 : .48 });
      if (kg > .02 && kp < .5) pil(_(v ? 'ses larves creusent|sous l’écorce' : 'ses larves creusent des galeries sous l’écorce, et l’arbre ne boit plus', v ? 'its larvae dig|under the bark' : 'its larvae dig galleries under the bark, and the tree can no longer drink'), 0, v ? -1.6 : -2.4, kg * (1 - cl((ku - .5) * 2)), { ...OR, size: v ? .30 : .44 });
      if (ku > .02 && kp < .5) pil(_(v ? 'jusqu’à 99 % des frênes|morts en 8 à 10 ans' : 'jusqu’à 99 % des frênes d’un secteur meurent en 8 à 10 ans, par millions', v ? 'up to 99% of ash trees|dead in 8 to 10 years' : 'up to 99% of the ash trees in an area die within 8 to 10 years, in their millions'), 0, v ? -1.6 : -2.4, ku, { ...RO, size: v ? .30 : .44 });
      if (ku > .02 && kp < .5) pil(_(v ? 'et dans le lac Victoria,|la perche du Nil : 200 espèces' : 'et dans le lac Victoria, la perche du Nil a emporté environ 200 espèces de cichlidés', v ? 'and in Lake Victoria,|the Nile perch: 200 species' : 'and in Lake Victoria, the Nile perch took about 200 cichlid species with it'), 0, v ? -3.0 : -3.6, show(t, d.perche - 1.2) * (1 - cl((kp - .4) * 3)), { ...VI, size: v ? .28 : .42 });
    },

    /* taking too much, too fast */
    4(t) {
      const v = D.v; pale();
      const k0 = show(t, a.s), kc = show(t, e.chalutiers - .1), ke = show(t, e.esturgeon - .1), kr = show(t, e.regle - .1), kq = show(t, e.quota - .1);
      const gx = v ? 0 : -5.4, gy = v ? 3.0 : 1.0, gw = v ? 9.4 : 11.4, gh = v ? 3.6 : 4.2;
      D.plaque(gx, gy, gw, gh, '#ffffff', k0 * .9, .16);
      const bas = gy - gh / 2 + .55, haut = gy + gh / 2 - .75, gauche = gx - gw / 2 + .9, droite = gx + gw / 2 - .4;
      const P = [];
      for (let i = 0; i <= 70; i++) {
        const u = i / 70;
        let n;
        if (u < .80) n = .10 + .42 * Math.pow(u / .80, 1.7);          /* 1600 to 1950: slow climb */
        else if (u < .90) n = .52 + .48 * (u - .80) / .10;            /* 1950 to 1968: the trawlers */
        else n = Math.max(.02, 1.0 - .98 * (u - .90) / .10);          /* 1968 to 1992: the collapse */
        if (u > .80 && kc < .5) break;
        P.push([gauche + u * (droite - gauche), bas + n * (haut - bas)]);
      }
      D.ligne([[gauche, bas], [droite, bas]], '#6b7680', .04, k0);
      D.ligne([[gauche, bas], [gauche, haut]], '#6b7680', .04, k0);
      D.ligne(P, '#2a6fb0', .10, k0);
      D.big(_(v ? 'la morue pêchée' : 'la morue débarquée chaque année', v ? 'cod landed' : 'cod landed each year'), gauche - .3, haut + .32, v ? .36 : .34, k0, { c: '#6b7680', w: 600, al: 'left' });
      D.big('1600', gauche, bas - .42, v ? .34 : .32, k0, { c: '#6b7680', w: 600 });
      D.big('1950', gauche + .80 * (droite - gauche), bas - .42, v ? .34 : .32, k0 * (kc > .5 ? 1 : .35), { c: '#6b7680', w: 600 });
      D.big('1992', droite - .15, bas - .42, v ? .34 : .32, kc, { c: '#6b7680', w: 600 });
      if (kc > .5) D.big(_('pêche fermée', 'fishery closed'), droite - .15, bas + .45, v ? .34 : .32, kc, { c: '#8f1f1b', w: 700, al: 'right' });
      if (ke > .02) Bio.img('esturgeon', v ? 0 : 7.4, v ? -.6 : 1.6, v ? 4.4 : 6.0, { al: ke * .95 });
      pil(_(v ? 'la morue : 400 ans|de pêche' : 'la morue de l’Atlantique : quatre cents ans de pêche', v ? 'cod: 400 years|of fishing' : 'Atlantic cod: four hundred years of fishing'), 0, v ? 5.3 : 3.5, show(t, e.morue - .1), { ...BL, size: v ? .34 : .48 });
      [[kc, _(v ? 'les chalutiers des années 1980' : 'puis les chalutiers-usines des années 1980, et l’effondrement', v ? 'the factory trawlers of the 1980s' : 'then the factory trawlers of the 1980s, and the collapse'), RO],
      [kr, _(v ? 'l’esturgeon pond vers 20 ans' : 'l’esturgeon jaune pond vers vingt ans : une espèce lente tombe la première', v ? 'the sturgeon spawns near 20' : 'the lake sturgeon spawns near twenty: a slow species falls first'), VI],
      [kq, _(v ? 'd’où les quotas et les tailles' : 'd’où les quotas, les tailles minimales et les saisons fermées', v ? 'hence quotas and size limits' : 'hence quotas, size limits and closed seasons'), VE]].forEach(([k, s2, col], i) => {
        if (k < .02) return;
        pil(s2, 0, v ? -3.4 - i * 1.0 : -1.9 - i * .95, k, { ...col, size: v ? .28 : .40 });
      });
    },

    /* pollution, visible and invisible: four squares */
    5(t) {
      const v = D.v; pale();
      const k0 = show(t, f.engrais - .1), ks = show(t, f.sel - .1), kp = show(t, f.plastique - .1), kd = show(t, f.ddt - .1), ki = show(t, f.invisible - .1);
      const vert = ez(seg(t, f.engrais - .1, f.engrais + 2.0)), fade = ki > .5 ? .3 : 1;
      const CASE = [
        [k0 * fade, _(v ? 'les engrais|nourrissent les algues' : 'les engrais des champs nourrissent les algues', v ? 'fertilizer feeds|the algae' : 'fertilizer from the fields feeds the algae'), VE, (x, y, w, al) => {
          D.ligne(MEcercle(x, y, w * .36, .78, 26), sombre(MEEAU, .25), .05, al * .95, { ferme: 1, plein: melange(MEEAU, '#7fae4a', vert * .9) });
          if (vert > .3) for (let i = 0; i < 7; i++) D.ligne(MEcercle(x + (hasard(i * 7) - .5) * w * .50, y + (hasard(i * 3 + 1) - .5) * .9, w * .055, .17, 12), '#6a9a3a', .03, (vert - .3) * 1.3 * al, { ferme: 1, plein: '#8fbb52' });
          MEtuyau(x - w * .38, y + .52, .9, al);
        }],
        [ks * fade, _(v ? 'le sel des routes|finit dans les ruisseaux' : 'le sel des routes finit dans les ruisseaux', v ? 'road salt ends up|in the creeks' : 'road salt ends up in the creeks'), OR, (x, y, w, al) => {
          MEroute(x - w * .42, x + w * .42, y + .42, .52, al);
          for (let i = 0; i < 13; i++) D.ball_([x - w * .38 + i * w * .063, y + .42 + (hasard(i) - .5) * .40], .07, '#ffffff', al * .9);
          for (let i = 0; i < 5; i++) D.ligne([[x - w * .30 + i * w * .15, y + .10], [x - w * .30 + i * w * .15 + .10, y - .34]], '#bcd8e8', .04, al * .7);
          D.ligne([[x - w * .42, y - .42], [x + w * .42, y - .42], [x + w * .42, y - .80], [x - w * .42, y - .80]], sombre(MEEAU, .2), .03, al, { ferme: 1, plein: MEEAU });
        }],
        [kp * fade, _(v ? 'le plastique se casse|en morceaux minuscules' : 'le plastique se casse en morceaux minuscules', v ? 'plastic breaks into|tiny pieces' : 'plastic breaks into tiny pieces'), VI, (x, y, w, al) => {
          D.ligne([[x - w * .40, y - .85], [x + w * .40, y - .85], [x + w * .40, y + .65], [x - w * .40, y + .65]], sombre(MEEAU, .2), .03, al, { ferme: 1, plein: MEEAU });
          for (let i = 0; i < 16; i++) {
            const px = x - w * .34 + hasard(i * 5 + 2) * w * .68, py = y - .72 + hasard(i * 9 + 3) * 1.3;
            D.ligne(MEcercle(px, py, .11, .08, 6, hasard(i) * 3), '#5a4a9a', .02, al * .9, { ferme: 1, plein: '#8f7fd8' });
          }
          ECpoissonME(x + w * .12, y - .28, w * .26, al);
        }],
        [kd * fade, _(v ? 'le DDT amincissait|la coquille des œufs' : 'le DDT amincissait la coquille des œufs', v ? 'DDT thinned|the eggshells' : 'DDT thinned the eggshells'), RO, (x, y, w, al) => {
          Bio.img('faucon_v', x - w * .16, y + .05, w * .44, { al: al * .95 });
          const ox = x + w * .30, oy = y - .20;
          D.ligne(MEcercle(ox, oy, .55, .72, 22), '#b9a98a', .035, al, { ferme: 1, plein: '#f6efdd' });
          D.ligne([[ox - .52, oy + .12], [ox - .24, oy - .10], [ox - .02, oy + .14], [ox + .22, oy - .12], [ox + .50, oy + .08]], '#8f1f1b', .055, al);
        }]
      ];
      CASE.forEach(([k, s2, col, dessin], i) => {
        if (k < .02) return;
        const x = v ? 0 : (i % 2 ? 5.6 : -5.6), y = v ? 3.6 - i * 2.9 : (i < 2 ? 1.2 : -2.4), w = v ? 7.6 : 9.2;
        dessin(x, y + .75, w, k);
        pil(s2, x, y - .75, k, { ...col, size: v ? .28 : .38 });
      });
      pil(_(v ? 'la pollution :|ce qui se voit, et le reste' : 'la pollution : ce qui se voit, et tout ce qui ne se voit pas', v ? 'pollution:|what shows, and the rest' : 'pollution: what shows, and all that does not'), 0, v ? 5.3 : 3.5, k0, { ...BL, size: v ? .34 : .48 });
      if (ki > .02) pil(_(v ? 'souvent invisible,|et longtemps après le geste' : 'souvent invisible, et longtemps après le geste qui l’a causée', v ? 'often invisible,|and long after the act' : 'often invisible, and long after the act that caused it'), 0, v ? 0 : .1, ki, { ...BR, size: v ? .32 : .46 });
    },

    /* what works: five things, in a row */
    6(t) {
      const v = D.v; pale();
      const k0 = show(t, g.aires - .1), kl = show(t, g.loi - .1), kf = show(t, g.faucon - .1), kp = show(t, g.passages - .1), kt = show(t, g.toi - .1);
      const CASE = [
        [k0, _(v ? 'des aires|protégées' : 'des aires protégées', v ? 'protected|areas' : 'protected areas'), VE, (x, y, w, al) => {
          D.plaque(x, y, w * .86, w * .62, '#9fc08a', al * .95, .12);
          [0, 1, 2].forEach(i => MEarbre(x + (i - 1) * w * .26, y - w * .24, w * .42, al));
        }],
        [kl, _(v ? 'une loi sur|les espèces' : 'une loi sur les espèces', v ? 'a species|at risk law' : 'a species at risk law'), VI, (x, y, w, al) => {
          D.plaque(x, y, w * .52, w * .66, '#ffffff', al * .95, .08);
          for (let i = 0; i < 5; i++) D.ligne([[x - w * .18, y + w * .22 - i * w * .10], [x + (i === 4 ? w * .02 : w * .18), y + w * .22 - i * w * .10]], '#aab4bd', .045, al * .9);
          D.ligne(MEcercle(x + w * .16, y - w * .22, w * .10, w * .10, 16), '#8a6b2a', .03, al, { ferme: 1, plein: '#e2c067' });
        }],
        [kf, _(v ? 'le faucon pèlerin|est revenu' : 'le faucon pèlerin', v ? 'the peregrine|came back' : 'the peregrine is back'), BL, (x, y, w, al) => {
          Bio.img('faucon_v', x, y, w * .86, { al: al * .95 });
        }],
        [kp, _(v ? 'des passages|sous les routes' : 'des passages fauniques', v ? 'passages|under the roads' : 'wildlife crossings'), OR, (x, y, w, al) => {
          MEroute(x - w * .46, x + w * .46, y + w * .14, w * .22, al);
          D.ligne([[x - w * .20, y - w * .10], [x - w * .20, y + w * .04], [x + w * .20, y + w * .04], [x + w * .20, y - w * .10]], '#8d959c', .05, al, { ferme: 1, plein: '#e8ece6' });
          MEtortue(x, y - w * .14, w * .26, al, 0);
        }],
        [kt, _(v ? 'ton bois de chauffage|reste à la maison' : 'ton bois reste chez toi', v ? 'your firewood|stays at home' : 'firewood stays home'), RO, (x, y, w, al) => {
          for (let i = 0; i < 5; i++) D.ligne(MEcercle(x + (i % 3 - 1) * w * .17, y - w * .10 + (i < 3 ? 0 : w * .17), w * .08, w * .075, 14), '#a98b5e', .035, al, { ferme: 1, plein: '#c7a877' });
          D.croix(x, y, w * .30, al * .9, '#c0392b');
        }]
      ];
      CASE.forEach(([k, s2, col, dessin], i) => {
        if (k < .02) return;
        const x = v ? (i === 4 ? 0 : (i % 2 ? 2.7 : -2.7)) : -9.4 + i * 4.7, y = v ? (i === 4 ? -1.7 : 3.5 - Math.floor(i / 2) * 2.7) : 1.0, w = v ? 4.8 : 4.4;
        dessin(x, y + (v ? .45 : .55), w, k);
        pil(s2, x, y - (v ? .85 : 1.15), k, { ...col, size: v ? .26 : .34 });
      });
      pil(_(v ? 'ce qui marche,|et qui a déjà marché' : 'ce qui marche, et qui a déjà marché', v ? 'what works,|and has already worked' : 'what works, and what has already worked'), 0, v ? 5.3 : 3.5, k0, { ...BL, size: v ? .34 : .48 });
      if (kt > .02) pil(_(v ? 'et toi : signale ce que tu vois,|aide une tortue dans son sens' : 'et toi : signale ce que tu vois, et aide une tortue dans le sens où elle allait', v ? 'and you: report what you see,|help a turtle the way it was going' : 'and you: report what you see, and help a turtle the way it was heading'), 0, v ? -4.4 : -2.6, kt, { ...VE, size: v ? .28 : .42 });
    },

    /* what to remember */
    bilan(t) {
      const v = D.v; pale();
      const T = [
        [z.habitat2, _('la perte d’habitat', 'habitat loss'), _(v ? 'la première menace :|70 % des marais du sud perdus' : 'la première menace : 70 % des marais du sud sont perdus', v ? 'the first threat:|70% of southern wetlands gone' : 'the first threat: 70% of the southern wetlands are gone'), RO],
        [z.morceaux2, _('la fragmentation', 'fragmentation'), _(v ? 'même surface, moins d’intérieur,|et des routes à traverser' : 'même surface, moins d’intérieur, et des routes à traverser', v ? 'same area, less interior,|and roads to cross' : 'same area, less interior, and roads to cross'), OR],
        [z.envahissantes2, _('les espèces envahissantes', 'invasive species'), _(v ? 'sans ennemi ici :|99 % des frênes en 8 à 10 ans' : 'sans ennemi naturel ici : 99 % des frênes en 8 à 10 ans', v ? 'no enemy here:|99% of ash in 8 to 10 years' : 'with no natural enemy here: 99% of the ash in 8 to 10 years'), VI],
        [z.surexploitation2, _('la surexploitation', 'overharvesting'), _(v ? 'les espèces lentes|tombent les premières' : 'prendre plus vite qu’elle ne se renouvelle : la lente tombe', v ? 'slow species|fall first' : 'taking faster than it renews itself: the slow one falls'), BL],
        [z.reparer2, _('et ça se répare', 'and it can be mended'), _(v ? 'aires protégées, lois, passages :|le faucon pèlerin est revenu' : 'aires protégées, lois, passages : le faucon pèlerin est revenu', v ? 'protected areas, laws, passages:|the peregrine came back' : 'protected areas, laws, passages: the peregrine came back'), VE]
      ];
      T.forEach(([m, titre, texte, col], i) => {
        const k = show(t, m - .1);
        if (k < .02) return;
        const y = v ? 4.6 - i * 2.3 : 3.0 - i * 1.6;
        D.plaque(0, y, v ? 10.6 : 20.4, v ? 2.0 : 1.4, '#ffffff', k * .92, .16);
        D.big(titre, v ? 0 : -9.6, y + (v ? .42 : .0), v ? .34 : .42, k, { c: col.fg, w: 800, al: v ? 'center' : 'left' });
        D.big(texte, v ? 0 : -3.2, y - (v ? .32 : .0), v ? .32 : .38, k, { c: '#3b4650', w: 500, al: v ? 'center' : 'left' });
      });
    }
  };
}

const PLANCHES = {
  paysage: d => Bio.avec(d, () => {
    Nat.bande(D.bords.h, D.bords.b, ['#f6f6f2', '#eae9e2']);
    D.plaque(-3.8, 1.9, 3.4, 2.8, '#9fc08a', .95, .12);
    D.plaque(-3.8, 1.9, 2.0, 1.5, '#4f7a3f', .95, .10);
    D.plaque(.4, 1.9, 2.4, 2.8, '#9fc08a', .95, .12);
    D.plaque(.4, 1.9, 1.0, 1.4, '#4f7a3f', .95, .10);
    MEroute(-6, 6, -.7, 1.1, 1);
    MEauto(-4.4, -.4, 1.3, 1, '#c0392b');
    MEauto(2.6, -1.0, 1.3, 1, '#2a6fb0');
    MEtortue(-.6, -1.0, 1.3, 1, .1);
    MEarbre(4.0, .4, 2.6, 1, MEVERT, 2);
    /* a pond gone green with algae */
    D.ligne(MEcercle(2.8, -2.8, 2.0, 1.0, 26), sombre('#7fae4a', .25), .05, .95, { ferme: 1, plein: '#8fbb52' });
    for (let i = 0; i < 6; i++) D.ligne(MEcercle(2.8 + (hasard(i * 7) - .5) * 2.8, -2.8 + (hasard(i * 3 + 1) - .5) * 1.3, .26, .13, 12), '#6a9a3a', .03, .9, { ferme: 1, plein: '#a6cc63' });
    /* a drained wetland, ploughed */
    for (let i = 0; i < 6; i++) D.ligne([[-4.9, -3.4 + i * .30], [-1.9, -3.4 + i * .30], [-1.9, -3.4 + i * .30 + .26], [-4.9, -3.4 + i * .30 + .26]], '#c0a06e', .02, .95, { ferme: 1, plein: i % 2 ? '#d9b887' : '#cba974' });
  })
};
