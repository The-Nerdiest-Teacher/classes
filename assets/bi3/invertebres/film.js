/* "Les invertébrés": éponges et cnidaires, vers, mollusques, arthropodes, échinodermes, et ce qu'ils disent de l'eau et du sol. */
Bio.charge('photos/eponge photos/eponge2 photos/haliclona photos/aurelie photos/cyanee photos/hydre photos/corail photos/planaire photos/bipalium photos/lombric photos/nereis photos/sangsue photos/escargot photos/cepaea3 photos/limace photos/petoncle photos/pieuvre photos/calmar photos/coccinelle photos/papillon photos/homard photos/cloporte photos/millepattes photos/centipede photos/argiope photos/tique photos/etoile photos/oursin photos/holothurie photos/ephemere photos/phrygane photos/libellule photos/dytique photos/gerris photos/rotifere photos/tardigrade photos/actias');
Bio.charge('/bio/outils/animaux/bourdon2');

const IVOR = '#c98a1a', IVBLEU = '#2a6fb0', IVVERT = '#3f8a3a', IVROU = '#b23a2e', IVVIO = '#6a3fb8', IVBRUN = '#8a6a46';

const IVcercle = (x, y, rx, ry, n = 36, rot = 0) => Array.from({ length: n }, (_, i) => {
  const a = i / n * 2 * Math.PI, u = rx * Math.cos(a), v = ry * Math.sin(a);
  return [x + u * Math.cos(rot) - v * Math.sin(rot), y + u * Math.sin(rot) + v * Math.cos(rot)];
});
const IVovale = (x, y, rx, ry, c, al = 1, rot = 0) => { if (al < .02) return; D.ligne(IVcercle(x, y, rx, ry, 30, rot), c, .02, al, { ferme: 1, plein: c }); };
/* a flat shape with a thin darker edge: the cheap way to draw a body part */
const IVforme = (P, c, al = 1, w = .05) => { if (al < .02) return; D.ligne(P, sombre(c, .22), w, al, { ferme: 1, plein: c }); };

/* a bar of 100 squares, the first n of them coloured */
const IVbarre = (x, y, w, h, n, al = 1, c = IVOR, c2 = '#cfd3c8') => {
  if (al < .02) return;
  const col = 25, lig = 4, pw = w / col, ph = h / lig;
  for (let i = 0; i < 100; i++) {
    const cx = x - w / 2 + (i % col + .5) * pw, cy = y + h / 2 - Math.floor(i / col) * ph - ph * .5;
    D.plaque(cx, cy, pw * .78, ph * .72, i < n ? c : c2, al, .03);
  }
};

/* a sponge, cut open: (x, y) the base, h tall. k = how strongly the water flows */
const IVeponge = (x, y, h, al = 1, t = 0, c = '#d9a05b') => {
  if (al < .02) return;
  const w = h * .40, P = [], Q = [];
  for (let i = 0; i <= 10; i++) { const u = i / 10; P.push([x - w * (.60 + .45 * u * u), y + h * u]); Q.push([x + w * (.60 + .45 * u * u), y + h * u]); }
  IVforme([...P, ...Q.reverse()], c, al, .06);
  const rw = w * .58;
  IVforme([[x - rw * .55, y + h * .18], [x - rw, y + h], [x + rw, y + h], [x + rw * .55, y + h * .18]], '#f6ead8', al, .04);
  IVovale(x, y + h * .18, rw * .55, h * .05, '#e8d4ba', al);
  IVovale(x, y + h, rw, h * .11, '#f6ead8', al);
  D.ligne(IVcercle(x, y + h, rw, h * .11, 26), sombre(c, .22), .05, al, { ferme: 1 });
  for (let i = 0; i < 16; i++) {
    const u = hasard(i * 3), s = i % 2 ? 1 : -1, yy = y + h * (.12 + .72 * hasard(i * 5));
    D.ball_([x + s * w * (.60 + .45 * ((yy - y) / h) ** 2), yy], h * .028, sombre(c, .35), al * .8);
  }
  const q = mod(t * .35, 1);
  for (let i = 0; i < 4; i++) {
    const u = mod(q + i * .25, 1), s = i % 2 ? 1 : -1, yy = y + h * (.2 + .5 * hasard(i * 7));
    D.ball_([x + s * w * (1.5 - .5 * u), yy], h * .035, '#8fc8dd', al * (1 - u) * .9);
    D.ball_([x + (hasard(i) - .5) * w * .5, y + h * (1.05 + .5 * u)], h * .035, '#8fc8dd', al * (1 - u) * .9);
  }
};

/* a jelly: bell and tentacles. k = 0 a polyp standing on the floor, 1 a medusa */
const IVmeduse = (x, y, r, al = 1, t = 0, k = 1, c = '#d9b6ea') => {
  if (al < .02) return;
  const b = .9 + .1 * Math.sin(t * 1.6);
  if (k > .5) {
    IVforme([...IVcercle(x, y, r, r * .72 * b, 26).filter(p => p[1] >= y), [x - r, y]], c, al, .05);
    for (let i = 0; i < 7; i++) {
      const u = (i / 6 - .5) * 1.8, xx = x + u * r * .92;
      D.ligne([[xx, y], [xx + .16 * r * Math.sin(t * 1.4 + i), y - r * (.7 + .5 * hasard(i * 3))], [xx - .12 * r, y - r * (1.1 + .5 * hasard(i * 5))]], sombre(c, .18), r * .07, al * .9, { k: 1 });
    }
  } else {
    IVforme([[x - r * .34, y], [x - r * .40, y + r * 1.1], [x + r * .40, y + r * 1.1], [x + r * .34, y]], c, al, .05);
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (.08 + i / 6 * .84);
      D.ligne([[x + r * .36 * Math.cos(a), y + r * 1.1], [x + r * .9 * Math.cos(a), y + r * (1.1 + .55 * Math.sin(a)) + .1 * Math.sin(t * 1.4 + i)]], sombre(c, .18), r * .07, al * .9);
    }
  }
};

/* a stinging cell firing: k from 0 (coiled) to 1 (harpoon out) */
const IVharpon = (x, y, s, k = 0, al = 1) => {
  if (al < .02) return;
  IVforme(IVcercle(x, y, s * .42, s * .56), '#eadff6', al, .05);
  D.ligne([[x - s * .2, y + s * .56], [x + s * .2, y + s * .56]], '#7a5ca8', s * .1, al);
  const n = 18, P = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n, a = u * 6.9 * (1 - k), rr = s * .3 * (1 - u * .4) * (1 - k);
    P.push([x + rr * Math.cos(a), y + rr * Math.sin(a) - k * u * s * 1.5]);
  }
  D.ligne(P, '#5a3f8a', s * .07, al, { k: 1 });
  if (k > .2) D.ligne([[P[n][0] - s * .12, P[n][1] + s * .22], [P[n][0], P[n][1]], [P[n][0] + s * .12, P[n][1] + s * .22]], '#5a3f8a', s * .07, al);
};

/* a worm: kind 0 flat, 1 round, 2 segmented. l its length, lying along x */
const IVver = (x, y, l, kind, t = 0, al = 1, c = '#c98a6a') => {
  if (al < .02) return;
  const n = 22, P = [], Q = [], w0 = l * (kind === 0 ? .17 : .10);
  const yy = u => y + Math.sin(t * .9 + u * 5.4) * l * .025;
  for (let i = 0; i <= n; i++) {
    const u = i / n, xx = x - l / 2 + u * l;
    const w = kind === 0 ? w0 * (u < .12 ? u / .12 : 1 - .75 * Math.max(0, (u - .55) / .45) ** 2)
      : w0 * Math.sin(Math.PI * (.08 + .84 * u)) ** .45;
    P.push([xx, yy(u) + w]); Q.push([xx, yy(u) - w]);
  }
  IVforme([...P, ...Q.reverse()], c, al, .05);
  if (kind === 0) { [-1, 1].forEach(d => D.ball_([x - l * .40, yy(.1) + d * w0 * .40], l * .022, '#3a2a22', al)); D.ligne([[x - l * .3, yy(.2)], [x + l * .25, yy(.6)]], sombre(c, .25), l * .018, al * .7, { k: 1 }); }
  if (kind === 1) { const R = []; for (let i = 0; i <= n; i++) { const u = i / n; R.push([x - l / 2 + u * l, yy(u)]); } D.ligne(R, sombre(c, .25), l * .022, al * .8, { tirets: 1 }); }
  if (kind === 2) {
    for (let i = 1; i < n; i++) if (i % 2) {
      const u = i / n, xx = x - l / 2 + u * l, w = w0 * Math.sin(Math.PI * (.08 + .84 * u)) ** .45;
      D.ligne([[xx, yy(u) + w * .92], [xx, yy(u) - w * .92]], sombre(c, .22), l * .012, al * .8);
      [-1, 1].forEach(d => D.ligne([[xx, yy(u) + d * w], [xx + l * .012, yy(u) + d * w * 1.5]], sombre(c, .35), l * .009, al * .7));
    }
    IVovale(x - l * .34, yy(.16), l * .05, w0 * 1.15, sombre(c, .12), al);
  }
};

/* a snail: shell, foot, head. (x, y) the bottom of the foot */
const IVescargot = (x, y, s, al = 1, t = 0, c = '#c9a06a') => {
  if (al < .02) return;
  IVforme([[x - s * 1.25, y], [x - s * 1.05, y + s * .30], [x + s * 1.15, y + s * .30], [x + s * 1.35, y + s * .08], [x + s * 1.25, y]], '#e2c49a', al, .05);
  const r = s * .78, cx = x - s * .18, cy = y + s * .92;
  IVforme(IVcercle(cx, cy, r, r * .92), c, al, .06);
  const P = [];
  for (let i = 0; i <= 70; i++) { const u = i / 70, a = u * 5.6 + .5, rr = r * (.10 + .86 * u); P.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a) * .92]); }
  D.ligne(P, sombre(c, .3), s * .06, al * .9, { k: 1 });
  IVforme([[x + s * .85, y + s * .06], [x + s * .78, y + s * .46], [x + s * 1.22, y + s * .52], [x + s * 1.42, y + s * .22], [x + s * 1.30, y + s * .02]], '#e2c49a', al, .05);
  [-1, 1].forEach(d => D.ligne([[x + s * 1.15, y + s * .42], [x + s * (1.30 + d * .10), y + s * (.78 + d * .16) + .04 * Math.sin(t * 2 + d)]], '#cfae86', s * .06, al));
  D.ball_([x + s * 1.33, y + s * .92], s * .07, '#4a3a2a', al * .9);
};

/* an insect seen from above. mue = 0 nothing, 1 the old shell fully split */
const IVinsecte = (x, y, s, al = 1, t = 0, c = '#4f7a3a', o = {}) => {
  if (al < .02) return;
  const w = s * .30;
  if (o.mue > .02) {                                   /* the old shell, left behind and split open */
    const k = o.mue, oy = y - s * (.30 + .65 * k);
    [-1, 1].forEach(d => D.groupe(al * .9, () => D.tourne(x, oy + s * .4, d * .30 * k, () => {
      IVforme([[x, oy - s * .45], [x + d * w * 1.15, oy], [x + d * w * 1.05, oy + s * 1.05], [x, oy + s * 1.15]], '#e4d6bf', .95, .05);
      D.ligne([[x + d * w * .5, oy + s * .1], [x + d * w * .55, oy + s * .85]], '#c9b89a', s * .03, .9);
    })));
    for (let i = 0; i < (o.pattes || 6) / 2; i++) for (const d of [-1, 1]) {
      const yy = oy + s * (.10 + i * .22);
      D.ligne([[x + d * w * .9, yy], [x + d * (w + s * .34), yy - s * .12], [x + d * (w + s * .58), yy - s * .34]], '#d3c3a6', s * .04, al * .85, { k: 1 });
    }
  }
  if (o.pattes !== 0) for (const d of [-1, 1]) for (let i = 0; i < (o.pattes || 6) / 2; i++) {
    const yy = y + s * (.10 + i * .22), a = .5 - i * .45 + .06 * Math.sin(t * 2.2 + i * 2 + (d > 0 ? 0 : 1.6));
    D.ligne([[x + d * w * .8, yy], [x + d * (w + s * .30), yy + s * .14 * Math.sin(a)], [x + d * (w + s * .62), yy + s * .34 * Math.sin(a) - s * .10]], sombre(c, .25), s * .045, al, { k: 1 });
  }
  IVforme(IVcercle(x, y - s * .22, w * 1.02, s * .20), sombre(c, .12), al, .04);
  [-1, 1].forEach(d => D.ligne([[x + d * w * .4, y - s * .36], [x + d * w * 1.1, y - s * .62 + .04 * Math.sin(t * 2 + d)]], sombre(c, .3), s * .04, al));
  IVforme(IVcercle(x, y + s * .22, w, s * .30), c, al, .05);
  IVforme(IVcercle(x, y + s * .78, w * .92, s * .42), melange(c, '#caa35a', .35), al, .05);
  for (let i = 1; i < 4; i++) D.ligne([[x - w * .8, y + s * (.52 + i * .22)], [x + w * .8, y + s * (.52 + i * .22)]], sombre(c, .3), s * .022, al * .7);
};

/* a sea star seen from above. r the arm length */
const IVetoile = (x, y, r, al = 1, t = 0, c = '#d98a4a', bras = 5) => {
  if (al < .02) return;
  const P = [];
  for (let i = 0; i < bras * 2; i++) {
    const a = i / (bras * 2) * 6.283 - 1.57, rr = i % 2 ? r * .34 : r * (1 + .03 * Math.sin(t * 1.3 + i));
    P.push([x + rr * Math.cos(a), y + rr * Math.sin(a)]);
  }
  IVforme(P, c, al, .06);
  D.ligne(IVcercle(x, y, r * .20, r * .20), sombre(c, .3), .05, al * .8, { ferme: 1 });
  for (let i = 0; i < bras; i++) {
    const a = i / bras * 6.283 - 1.57;
    D.ligne([[x + r * .18 * Math.cos(a), y + r * .18 * Math.sin(a)], [x + r * .88 * Math.cos(a), y + r * .88 * Math.sin(a)]], melange(c, '#ffffff', .45), r * .06, al * .8);
    for (let j = 1; j < 7; j++) {
      const u = .22 + j * .10;
      [-1, 1].forEach(d => D.ball_([x + r * u * Math.cos(a) + d * r * .09 * Math.sin(a), y + r * u * Math.sin(a) - d * r * .09 * Math.cos(a)], r * .035, melange(c, '#ffffff', .55), al * .75));
    }
  }
};

function creerFilm({ at, SC, _, LG }) {
  const K = (s, M) => { const o = { s: at(s, 0, 0) }; M.forEach((m, i) => m.split(' ').forEach(x => { o[x] = at(s, i, x); })); return o; };
  const a = K(0, ['invertebre colonne', 'presque especes', 'mer sol', 'squelette', 'embranchements']),
    b = K(1, ['eponge vivant', 'pores oscule', 'choano', 'cnidaires radiaire', 'cnidocyte dixmille']),
    c = K(2, ['trois', 'plat sortie', 'rond vingthuit', 'annele anneaux', 'sangsue']),
    d = K(3, ['pied manteau', 'radula', 'gastero moitie', 'bivalves filtrent', 'cephalo malins']),
    e = K(4, ['exterieur chitine', 'mue', 'articulees', 'insectes cheliceres', 'quatrevingtcinq million']),
    f = K(5, ['cinq', 'symetrique', 'podia eau', 'interne repousse', 'septmille marines']),
    g = K(6, ['qualite', 'ept pollution', 'tolerants sale', 'pollinisent nettoient', 'aucun ailleurs']),
    z = K('bilan', ['eponges2', 'vers2', 'mollusques2', 'arthropodes2', 'echino2']);
  const OR = { bg: '#ffecc2', fg: '#6d4800' }, BL = { bg: '#dbe6fb', fg: '#1f3f9e' }, VE = { bg: '#d9efdf', fg: '#1d5c33' }, VI = { bg: '#e8dffa', fg: '#4a2a94' }, RO = { bg: '#f8ddd8', fg: '#8f1f1b' }, BR = { bg: '#efe2cf', fg: '#6b4421' };
  const pil = (s, x, y, al = 1, o = {}) => D.pill(s, x, y, { al, size: .52, ...o }), nom = (s, x, y, v, al = 1, o = {}) => D.nom(s, x, y, v, { al, size: .48, ...o });
  const pale = (al = 1) => Nat.bande(D.bords.h + .5, D.bords.b - .5, ['#f2f5f6', '#e3e9ea'], al);

  return {
    /* animals with no backbone */
    0(t) {
      const v = D.v; pale();
      const F = [['eponge', -9.0, 2.2], ['aurelie', -5.4, 2.2], ['lombric', -1.8, 2.2], ['escargot', 1.8, 2.2], ['papillon', 5.4, 2.2], ['etoile', 9.0, 2.2]];
      const T = [['photos', -2.4, 4.4], ['photos', 0, 4.4]];
      F.forEach(([n, x, y], i) => {
        const k = show(t, a.s + i * .35 - .2) * .95;
        if (k > .02) Bio.img(n, v ? (i % 2 ? 2.6 : -2.6) : x, v ? 4.6 - Math.floor(i / 2) * 1.9 : y, v ? 2.2 : 3.0, { al: k });
      });
      pil(_(v ? 'un animal sans|colonne vertébrale' : 'un invertébré : un animal sans colonne vertébrale', v ? 'an animal with no|backbone' : 'an invertebrate: an animal with no backbone'), 0, v ? -.4 : -.6, show(t, a.colonne - .1), { ...VI, size: v ? .42 : .56 });
      const kp = show(t, a.presque - .2);
      if (kp > .02) {
        IVbarre(0, v ? -2.6 : -2.4, v ? 9.6 : 13.0, v ? 1.5 : 1.5, Math.round(97 * ez(seg(t, a.presque - .2, a.especes + .6))), kp, IVVIO);
        nom(_(v ? '97 % des espèces animales' : 'près de 97 % des espèces animales', v ? '97% of animal species' : 'nearly 97% of all animal species'), v ? 0 : -4.6, v ? -4.0 : -3.6, [v ? 0 : -4.6, v ? -3.3 : -3.1], show(t, a.especes - .1), { ...VI, size: v ? .38 : .48 });
      }
      const km = show(t, a.mer - .1);
      if (km > .02) pil(_(v ? 'mer, eau douce, sol, air' : 'dans la mer, dans le sol, dans l’air', v ? 'sea, fresh water, soil, air' : 'in the sea, in the soil, in the air'), v ? 0 : 6.6, v ? -5.2 : -3.6, km, { ...BL, size: v ? .38 : .48 });
      const ke = show(t, a.embranchements - .1);
      if (ke > .02) {
        const N = [_('éponges', 'sponges'), _('cnidaires', 'cnidarians'), _('vers', 'worms'), _('mollusques', 'molluscs'), _('arthropodes', 'arthropods'), _('échinodermes', 'echinoderms')];
        N.forEach((s, i) => pil(s, v ? (i % 2 ? 2.8 : -2.8) : -9.5 + i * 3.8, v ? 4.8 - Math.floor(i / 2) * 1.3 : 3.4, ke, { ...BR, size: v ? .36 : .46 }));
      }
    },

    /* sponges and cnidarians */
    1(t) {
      const v = D.v; pale();
      const ke = show(t, b.s);
      IVeponge(v ? -2.6 : -9.0, v ? -1.0 : -3.0, v ? 3.4 : 5.2, ke, t);
      pil(_(v ? 'une éponge :|un filtre vivant' : 'une éponge : un filtre vivant, sans organes', v ? 'a sponge:|a living filter' : 'a sponge: a living filter, with no organs'), v ? 0 : -7.0, v ? 5.2 : 3.4, show(t, b.vivant - .1), { ...BR, size: v ? .40 : .50 });
      const kp = show(t, b.pores - .1);
      if (kp > .02) {
        nom(_(v ? 'les pores' : 'l’eau entre par des milliers de pores', v ? 'the pores' : 'water comes in through thousands of pores'), v ? -1.0 : -5.8, v ? -2.6 : -2.8, [v ? -2.0 : -8.0, v ? -.2 : -1.6], kp, { ...BL, size: v ? .36 : .46 });
        nom(_(v ? 'l’oscule' : 'et ressort par l’oscule', v ? 'the osculum' : 'and leaves through the osculum'), v ? -1.2 : -6.2, v ? 3.0 : 1.6, [v ? -2.6 : -9.0, v ? 2.4 : 2.2], show(t, b.oscule - .1), { ...BL, size: v ? .36 : .46 });
      }
      const kc = show(t, b.choano - .1);
      if (kc > .02) D.loupe(null, v ? 2.4 : -1.6, v ? 2.4 : 1.4, v ? 1.6 : 1.9, kc, () => {
        const r = v ? 1.6 : 1.9;
        Nat.bande(r, -r, ['#f3f7f4', '#e2ece6']);
        IVforme([[-r * .55, -r * .7], [-r * .55, r * .15], [r * .55, r * .15], [r * .55, -r * .7]], '#cfe0d6', 1, .04);
        IVforme(IVcercle(0, r * .25, r * .28, r * .30), '#9fd0b8', 1, .04);
        D.ligne([[0, r * .5], [.1 * r * Math.sin(t * 5), r * .95]], '#4f8f70', r * .07, .95, { k: 1 });
        for (let i = 0; i < 5; i++) { const u = mod(t * .5 + i * .2, 1); D.ball_([-r * .6 + u * r * 1.2, r * .55 + .2 * Math.sin(t * 2 + i)], r * .07, '#b58a5a', .9 * (1 - Math.abs(u - .5))); }
      }, { bg: '#f3f7f4' });
      if (kc > .02) nom(_(v ? 'un choanocyte' : 'un choanocyte : un fouet qui pousse l’eau', v ? 'a choanocyte' : 'a choanocyte: a whip that pushes the water'), v ? 2.2 : -1.6, v ? .3 : -1.0, [v ? 2.4 : -1.6, v ? .9 : -.5], kc, { ...VE, size: v ? .36 : .46 });
      const kn = show(t, b.cnidaires - .2);
      if (kn > .02) {
        Bio.img('aurelie', v ? -2.4 : 4.4, v ? 2.6 : 2.2, v ? 2.6 : 4.0, { al: kn * .95, flotte: 1 });
        IVmeduse(v ? 2.4 : 8.8, v ? -2.0 : 1.6, v ? 1.1 : 1.4, kn, t, 1);
        IVmeduse(v ? -2.2 : 8.8, v ? -4.6 : -3.4, v ? 1.0 : 1.3, show(t, b.radiaire - .2), t, 0);
        nom(_(v ? 'méduse|polype' : 'méduse, ou polype', v ? 'medusa|polyp' : 'medusa, or polyp'), v ? 4.0 : 8.8, v ? -3.3 : -.6, [v ? 2.8 : 8.8, v ? -2.6 : -1.9], show(t, b.radiaire - .1), { ...VI, size: v ? .34 : .44 });
      }
      const kh = show(t, b.cnidocyte - .1);
      if (kh > .02) {
        const hx = v ? 1.6 : 2.2, hy = v ? -4.2 : -2.2, hs = v ? 1.4 : 1.9;
        IVharpon(hx, hy, hs, ez(seg(t, b.cnidocyte + .3, b.dixmille + .5)), kh);
        nom(_(v ? 'le cnidocyte' : 'le cnidocyte lance un harpon', v ? 'the cnidocyte' : 'the cnidocyte fires a harpoon'), hx + (v ? -2.4 : 3.4), hy + (v ? .2 : -1.0), [hx + (v ? -.5 : .6), hy], kh, { ...RO, size: v ? .36 : .46 });
      }
    },

    /* the worms */
    2(t) {
      const v = D.v; pale();
      const V = [[_(v ? 'ver plat' : 'le ver plat : une seule ouverture', v ? 'flatworm' : 'the flatworm: a single opening'), c.plat, VE, 'planaire'],
        [_(v ? 'ver rond :|28 000 espèces' : 'le ver rond : 28 000 espèces décrites', v ? 'roundworm:|28,000 species' : 'the roundworm: 28,000 described species'), c.rond, BL, 'rotifere'],
        [_(v ? 'ver annelé' : 'le ver annelé : des anneaux répétés', v ? 'segmented worm' : 'the segmented worm: repeated rings'), c.annele, OR, 'lombric']];
      pil(_(v ? '« ver » n’est pas|un groupe' : '« ver » n’est pas un groupe : il y en a trois sortes', v ? '"worm" is not|one group' : '"worm" is not one group: there are three kinds'), 0, v ? 5.2 : 3.4, show(t, c.trois - .1), { ...VI, size: v ? .40 : .52 });
      V.forEach(([s, tt, o, ph], i) => {
        const k = show(t, tt - .2); if (k < .02) return;
        const y = v ? 2.6 - i * 2.6 : 1.6 - i * 2.4, x = v ? 0 : -4.6;
        D.groupe(k, () => {
          IVver(x, y, v ? 6.0 : 7.6, i, t, 1, i === 0 ? '#c99a6a' : i === 1 ? '#d8c89a' : '#c07a5a');
          pil(s, v ? 0 : 7.4, v ? y + 1.2 : y, 1, { ...o, size: v ? .36 : .42 });
        });
      });
      const kg = show(t, c.sangsue - .1);
      if (kg > .02) {
        Bio.img('sangsue', v ? -2.2 : -9.6, v ? -4.6 : -3.2, v ? 2.4 : 3.4, { al: kg * .95 });
        nom(_(v ? 'la sangsue :|sans soies' : 'la sangsue : un annélide sans soies', v ? 'the leech:|no bristles' : 'the leech: a segmented worm with no bristles'), v ? 1.4 : -4.2, v ? -5.0 : -3.7, [v ? -1.4 : -8.6, v ? -4.4 : -3.2], kg, { ...RO, size: v ? .34 : .42 });
      }
    },

    /* the molluscs */
    3(t) {
      const v = D.v; pale();
      const kp = show(t, d.s), sx = v ? -1.2 : -7.6, sy = v ? 1.4 : -1.4, ss = v ? 1.5 : 2.0;
      IVescargot(sx, sy, ss, kp, t);
      nom(_(v ? 'le pied' : 'le pied : un muscle qui glisse', v ? 'the foot' : 'the foot: a muscle that glides'), sx + (v ? 2.6 : -.8), sy - (v ? .5 : 1.8), [sx, sy + ss * .15], show(t, d.pied - .1), { ...VE, size: v ? .34 : .44 });
      nom(_(v ? 'le manteau|fait la coquille' : 'le manteau fait la coquille', v ? 'the mantle|makes the shell' : 'the mantle makes the shell'), sx - (v ? 2.4 : -.6), sy + (v ? 2.2 : 3.4), [sx - ss * .3, sy + ss * .95], show(t, d.manteau - .1), { ...BR, size: v ? .34 : .44 });
      const kr = show(t, d.radula - .1);
      if (kr > .02) {
        const rx = v ? 2.2 : -1.2, ry = v ? -1.2 : 1.4, rr = v ? 1.5 : 1.9;
        D.loupe(null, rx, ry, rr, kr, () => {
          Nat.bande(rr, -rr, ['#fbf3e6', '#f0e2cc']);
          const P = [];
          for (let i = 0; i <= 24; i++) { const u = i / 24; P.push([-rr * .9 + u * rr * 1.8, -rr * .25 + rr * .25 * Math.sin(u * 3.1)]); }
          D.ligne(P, '#c99a6a', rr * .22, 1);
          for (let i = 0; i < 12; i++) {
            const u = i / 12, px = -rr * .85 + u * rr * 1.7, py = -rr * .25 + rr * .25 * Math.sin(u * 3.1) + rr * .12;
            D.ligne([[px, py], [px + rr * .10, py + rr * .22]], '#6b4a2a', rr * .05, .95);
          }
          for (let i = 0; i < 4; i++) { const u = mod(t * .4 + i * .25, 1); D.ball_([-rr * .8 + u * rr * 1.6, rr * .55], rr * .09, '#7fa858', .85); }
        }, { bg: '#fbf3e6' });
        nom(_(v ? 'la radula :|une langue à dents' : 'la radula : une langue à dents', v ? 'the radula:|a toothed tongue' : 'the radula: a toothed tongue'), rx + (v ? 0 : -.4), ry - (v ? 2.4 : 2.8), [rx, ry - rr * .7], kr, { ...OR, size: v ? .34 : .44 });
      }
      const C = [['cepaea3', d.gastero, _('gastéropodes|plus de la moitié', 'gastropods|more than half')],
        ['petoncle', d.bivalves, _('bivalves|des filtres', 'bivalves|filters')],
        ['pieuvre', d.cephalo, _('céphalopodes|les plus malins', 'cephalopods|the cleverest')]];
      C.forEach(([n, tt, s], i) => {
        const k = show(t, tt - .2); if (k < .02) return;
        const x = v ? -2.8 + i * 2.8 : 3.0 + i * 4.0, y = v ? -4.2 : 2.0;
        D.groupe(k, () => {
          Bio.img(n, x, y, v ? 2.4 : 3.2, { al: .95 });
          pil(s, x, y - (v ? 1.5 : 1.9), 1, { ...VI, size: v ? .28 : .36, w: v ? 2.8 : 3.8 });
        });
      });
    },

    /* the arthropods */
    4(t) {
      const v = D.v; pale();
      const ix = v ? -2.6 : -8.6, iy = v ? 2.6 : -1.0, is = v ? 2.0 : 3.0;
      IVinsecte(ix, iy, is, show(t, e.s), t, '#4f7a3a', { mue: ez(seg(t, e.mue - .2, e.articulees - .4)) });
      pil(_(v ? 'le squelette est|à l’extérieur' : 'le squelette est dehors : une carapace de chitine', v ? 'the skeleton is|on the outside' : 'the skeleton is outside: a shell of chitin'), v ? 0 : -6.6, v ? 5.2 : 3.4, show(t, e.chitine - .1), { ...BR, size: v ? .38 : .46 });
      const km = show(t, e.mue - .1);
      if (km > .02) nom(_(v ? 'la mue : il sort|de sa carapace' : 'la mue : il sort de sa vieille carapace', v ? 'moulting: it leaves|its old shell' : 'moulting: it leaves its old shell'), ix + (v ? 4.4 : .6), iy + (v ? 1.2 : 2.4), [ix + is * .32, iy + is * .3], km, { ...RO, size: v ? .32 : .42 });
      const ka = show(t, e.articulees - .1);
      if (ka > .02) nom(_(v ? 'pattes articulées' : 'des pattes articulées : des charnières', v ? 'jointed legs' : 'jointed legs: hinges'), ix + (v ? 4.4 : .8), iy - (v ? .8 : 2.6), [ix - is * .55, iy + is * .1], ka, { ...VE, size: v ? .32 : .42 });
      const G = [['coccinelle', _('insectes|six pattes', 'insects|six legs')],
        ['homard', _(v ? 'crustacés|2 paires d’antennes' : 'crustacés|deux paires|d’antennes', v ? 'crustaceans|2 pairs of antennae' : 'crustaceans|two pairs|of antennae')],
        ['millepattes', _(v ? 'mille-pattes|en anneaux' : 'mille-pattes|un corps|en anneaux', v ? 'myriapods|in rings' : 'myriapods|a body|of rings')],
        ['argiope', _(v ? 'chélicérates|araignées, tiques' : 'chélicérates|araignées|et tiques', v ? 'chelicerates|spiders, ticks' : 'chelicerates|spiders|and ticks')]];
      G.forEach(([n, s], i) => {
        const k = show(t, e.insectes - .2 + i * .3); if (k < .02) return;
        const x = v ? (i % 2 ? 2.7 : -2.7) : 2.8 + (i % 2) * 5.0, y = v ? -1.6 - Math.floor(i / 2) * 2.6 : 2.4 - Math.floor(i / 2) * 4.2;
        D.groupe(k, () => {
          Bio.img(n, x, y + (v ? .6 : .5), v ? 2.1 : 2.8, { al: .95 });
          pil(s, x, y - (v ? .9 : 1.3), 1, { ...OR, size: v ? .26 : .34, w: v ? 2.7 : 4.0 });
        });
      });
      const kq = show(t, e.quatrevingtcinq - .1);
      if (kq > .02) pil(_(v ? '85 % des espèces|animales connues' : '85 % des espèces animales connues', v ? '85% of known|animal species' : '85% of all known animal species'), v ? 0 : 5.6, v ? .3 : 3.4, kq, { ...VI, size: v ? .34 : .44 });
    },

    /* the echinoderms */
    5(t) {
      const v = D.v; pale();
      const ex = v ? -1.8 : -7.4, ey = v ? 3.0 : .6, er = v ? 1.9 : 2.8;
      IVetoile(ex, ey, er, show(t, f.s), t);
      pil(_(v ? 'ni tête, ni avant :|le corps tourne par cinq' : 'ni tête, ni avant : le corps tourne par cinq', v ? 'no head, no front:|the body turns by five' : 'no head, no front: it turns in fives'), v ? 0 : -6.6, v ? 5.4 : 3.4, show(t, f.cinq - .1), { ...VI, size: v ? .38 : .46 });
      const ks = show(t, f.symetrique - .1);
      if (ks > .02) {
        const lx = v ? 3.4 : -1.6, ly = v ? 3.4 : 2.2, ls = v ? .9 : 1.3;
        IVforme([[lx, ly + ls], [lx + ls * .55, ly + ls * .1], [lx + ls * .35, ly - ls], [lx - ls * .35, ly - ls], [lx - ls * .55, ly + ls * .1]], '#9fd0b8', ks, .05);
        D.ligne([[lx, ly + ls * 1.05], [lx, ly - ls * 1.05]], '#2a6a52', .05, ks * .8, { tirets: 1 });
        nom(_(v ? 'la larve est|symétrique comme nous' : 'la larve est symétrique comme nous', v ? 'the larva is|symmetrical like us' : 'the larva is symmetrical, like us'), lx + (v ? -2.0 : .4), ly - (v ? 2.2 : 2.4), [lx, ly - ls], ks, { ...BL, size: v ? .32 : .42 });
      }
      const kp = show(t, f.podia - .1);
      if (kp > .02) {
        const px = v ? -2.4 : 4.6, py = v ? -1.4 : 1.0, pr = v ? 1.4 : 2.0;
        D.loupe(null, px, py, pr, kp, () => {
          Nat.bande(pr, -pr, ['#fdf1e6', '#f3dcc6']);
          IVforme([[-pr * .95, pr * .5], [pr * .95, pr * .5], [pr * .95, -pr * .05], [-pr * .95, -pr * .05]], '#d98a4a', 1, .04);
          for (let i = 0; i < 7; i++) {
            const x0 = -pr * .8 + i * pr * .27, u = .5 + .5 * Math.sin(t * 2.2 + i * .9);
            D.ligne([[x0, -pr * .05], [x0 + pr * .05 * Math.sin(t + i), -pr * (.25 + .35 * u)]], '#e9b98a', pr * .09, .95);
            D.ball_([x0 + pr * .05 * Math.sin(t + i), -pr * (.28 + .35 * u)], pr * .07, '#c98a6a', .95);
          }
        }, { bg: '#fdf1e6' });
        nom(_(v ? 'des pieds à eau|sous pression' : 'des pieds poussés par de l’eau', v ? 'feet pushed by|water pressure' : 'feet pushed by water'), px + (v ? 4.0 : .6), py + (v ? .5 : -2.6), [px, py + (v ? pr * .5 : -pr * .7)], kp, { ...VE, size: v ? .32 : .42 });
      }
      const ki = show(t, f.interne - .1);
      if (ki > .02) nom(_(v ? 'squelette interne,|un bras repousse' : 'squelette interne, et un bras repousse', v ? 'inner skeleton,|an arm grows back' : 'inner skeleton, and an arm grows back'), v ? 0 : -7.6, v ? -3.0 : -3.4, [v ? -1.8 : -7.4, v ? 1.2 : -1.8], ki, { ...OR, size: v ? .32 : .42 });
      const kk = show(t, f.septmille - .1);
      if (kk > .02) {
        Bio.img('oursin', v ? -2.7 : 8.6, v ? -5.0 : 1.2, v ? 2.0 : 3.0, { al: kk * .95 });
        Bio.img('holothurie', v ? 2.7 : 10.4, v ? -5.0 : -2.2, v ? 2.2 : 3.2, { al: show(t, f.marines - .2) * .95 });
        pil(_(v ? 'environ 7 000 espèces marines' : 'environ 7 000 espèces, toutes marines', v ? 'about 7,000 marine species' : 'about 7,000 species, all marine'), v ? 0 : 7.8, v ? -3.9 : 3.4, kk, { ...BL, size: v ? .32 : .44 });
      }
    },

    /* what they tell us */
    6(t) {
      const v = D.v, kB = ez(seg(t, g.pollinisent - .9, g.pollinisent - .1)), kA = 1 - kB;
      if (kA > .02) D.groupe(kA, () => {
        const haut = v ? 2.6 : 1.4, sol = v ? -3.6 : -2.4;
        Nat.fond('IVruisseau', () => {
          Nat.bande(D.bords.h + .5, haut, ['#eef4f6', '#e2ecef']);
          Nat.terre(sol, D.bords.b - .5);
        });
        Nat.eau(haut, sol, t, { c: ['#a9d4e6', '#d6ebf2'], n: 12, al: .85 });
        pil(_(v ? 'les animaux du fond|disent la qualité de l’eau' : 'les animaux du fond du ruisseau disent la qualité de l’eau', v ? 'the animals on the bottom|tell the water quality' : 'the animals on the stream bottom tell you the water quality'), 0, v ? 5.2 : 3.4, show(t, g.qualite - .1), { ...BL, size: v ? .38 : .50 });
        const kept = show(t, g.ept - .2);
        if (kept > .02) {
          Bio.img('ephemere', v ? -2.6 : -8.0, v ? 1.4 : .2, v ? 2.4 : 3.2, { al: kept * .95 });
          Bio.img('phrygane', v ? 1.6 : -3.6, v ? .0 : -1.4, v ? 2.2 : 3.0, { al: show(t, g.pollution - .2) * .95 });
          pil(_(v ? 'éphémères et trichoptères :|eau propre' : 'éphémères et trichoptères : une eau propre', v ? 'mayflies and caddisflies:|clean water' : 'mayflies and caddisflies: clean water'), v ? 0 : -6.4, v ? -2.0 : -3.6, kept, { ...VE, size: v ? .34 : .44 });
        }
        const kt = show(t, g.tolerants - .2);
        if (kt > .02) {
          Bio.img('sangsue', v ? -2.4 : 3.4, v ? -1.8 : .2, v ? 1.6 : 2.0, { al: kt * .95, rot: 1.3 });
          Bio.img('lombric', v ? 1.8 : 7.6, v ? -2.2 : -1.2, v ? 2.2 : 3.2, { al: show(t, g.sale - .2) * .9 });
          pil(_(v ? 'sangsues et vers seuls :|eau sale' : 'sangsues et vers seuls : une eau sale', v ? 'leeches and worms alone:|dirty water' : 'leeches and worms alone: dirty water'), v ? 0 : 6.4, v ? -4.6 : -3.6, kt, { ...RO, size: v ? .34 : .44 });
        }
      });
      if (kB > .02) D.groupe(kB, () => {
        pale();
        const kp = show(t, g.pollinisent - .1);
        Bio.img('bourdon2', v ? -2.2 : -7.6, v ? 2.6 : 1.2, v ? 2.4 : 3.4, { al: kp * .95, flotte: 1 });
        Bio.img('cloporte', v ? 1.8 : -2.6, v ? 2.2 : .8, v ? 2.2 : 3.0, { al: show(t, g.nettoient - .2) * .95 });
        pil(_(v ? 'ils pollinisent|et nettoient' : 'ils pollinisent, ils nettoient, ils nourrissent les autres', v ? 'they pollinate|and clean up' : 'they pollinate, they clean up, they feed the others'), v ? 0 : -5.0, v ? 5.2 : 3.4, kp, { ...VE, size: v ? .38 : .50 });
        const ka = show(t, g.aucun - .1);
        if (ka > .02) {
          const wx = v ? 0 : 6.2, wy = v ? -1.6 : -.6;
          D.plaque(wx, wy, v ? 9.0 : 9.0, v ? 2.6 : 3.4, '#efe2cf', ka * .9, .2);
          const kl = ka * (1 - ez(cl((t - g.ailleurs) / 3.2)));
          for (let i = 0; i < 7; i++) IVovale(wx - (v ? 3.6 : 3.8) + i * (v ? 1.2 : 1.3), wy + (v ? .8 : 1.1), v ? .55 : .65, v ? .25 : .30, melange('#b58a4a', '#d8b878', hasard(i)), kl, hasard(i * 3) * 1.2);
          IVver(wx, wy - (v ? .6 : .8), v ? 4.4 : 5.4, 2, t, ka, '#c07a5a');
          pil(_(v ? 'en Ontario, aucun ver|de terre n’est indigène' : 'en Ontario, aucun ver de terre n’est indigène : ils mangent la litière', v ? 'in Ontario no earthworm|is native' : 'in Ontario no earthworm is native: they eat the leaf litter'), v ? 0 : 6.2, v ? -4.4 : -3.4, ka, { ...RO, size: v ? .34 : .46 });
        }
      });
    },

    /* what to keep */
    bilan(t) {
      const v = D.v; pale();
      const T = [[_('éponges, cnidaires :|filtrer, ou harponner', 'sponges, cnidarians:|filter, or harpoon'), z.eponges2, BR],
        [_('les vers :|trois groupes différents', 'worms:|three different groups'), z.vers2, VE],
        [_('les mollusques :|pied, manteau, radula', 'molluscs:|foot, mantle, radula'), z.mollusques2, OR],
        [_('les arthropodes :|carapace, mue, 85 %', 'arthropods:|shell, moulting, 85%'), z.arthropodes2, BL],
        [_('les échinodermes :|par cinq, pieds à eau', 'echinoderms:|in fives, water feet'), z.echino2, VI]];
      T.forEach(([s, tt, o], i) => {
        const k = ez(seg(t, tt - .7, tt + .4)); if (k < .02) return;
        const x = v ? 0 : -9.6 + i * 4.8, y = v ? 4.2 - i * 2.1 : .4;
        D.groupe(k, () => {
          D.plaque(x, y, v ? 9.8 : 4.4, v ? 1.9 : 4.4, '#ffffff', .92, .22);
          const cx = v ? x - 3.2 : x, cy = v ? y : y + 1.0;
          if (i === 0) IVeponge(cx - (v ? .3 : .4), cy - (v ? .7 : 1.4), v ? 1.4 : 2.4, 1, t);
          if (i === 1) { IVver(cx, cy + (v ? .3 : .5), v ? 2.4 : 3.2, 2, t, 1, '#c07a5a'); IVver(cx, cy - (v ? .5 : .7), v ? 2.2 : 3.0, 0, t, 1, '#c99a6a'); }
          if (i === 2) IVescargot(cx, cy - (v ? .7 : 1.2), v ? .8 : 1.2, 1, t);
          if (i === 3) IVinsecte(cx, cy - (v ? .1 : .2), v ? 1.3 : 2.0, 1, t, '#4f7a3a');
          if (i === 4) IVetoile(cx, cy, v ? .9 : 1.5, 1, t);
          D.pill(s, v ? x + 1.7 : x, v ? y : y - 1.6, { al: 1, ...o, size: v ? .36 : .38, w: v ? 6.6 : 4.1 });
        });
      });
    }
  };
}

const PLANCHES = {
  escargot: d => Bio.avec(d, () => {
    IVescargot(-2.4, -2.2, 2.1, 1, 0);
    Bio.img('petoncle', 3.6, -1.4, 3.0, { al: .95 });
    Bio.img('pieuvre', 3.4, 2.2, 3.2, { al: .95 });
  }),
  insecte: d => Bio.avec(d, () => {
    IVinsecte(-2.2, -1.6, 3.6, 1, 0, '#4f7a3a');
    IVetoile(3.4, .4, 2.2, 1, 0);
  })
};
