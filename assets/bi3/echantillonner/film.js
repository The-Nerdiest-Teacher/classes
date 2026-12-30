/* "Compter le vivant": le quadrat, l’échantillon au hasard, le transect, capture-marquage-recapture, richesse et abondance, et le terrain en Ontario. */
Bio.charge('photos/pissenlit_f photos/marguerite photos/trefle_rouge photos/plantain photos/nenuphar photos/sagittaire photos/verge_or photos/erable photos/crapet photos/merle photos/salamandre');

const ECVERT = '#3f7a3c', ECEAU = '#8fb8d8', ECMARQUE = '#c0392b', ECRUBAN = '#e4c56a', ECPAPIER = '#ffffff';

const ECcercle = (x, y, rx, ry, n = 26, rot = 0) => Array.from({ length: n }, (_, i) => {
  const a = i / n * 2 * Math.PI, u = rx * Math.cos(a), v = ry * Math.sin(a);
  return [x + u * Math.cos(rot) - v * Math.sin(rot), y + u * Math.sin(rot) + v * Math.cos(rot)];
});
const ECforme = (P, c, al = 1, w = .04) => { if (al < .02) return; D.ligne(P, sombre(c, .25), w, al, { ferme: 1, plein: c }); };

/* one small meadow plant, cheap: 0 pissenlit, 1 marguerite, 2 trèfle, 3 touffe d’herbe */
const ECplante = (kind, x, y, s, al = 1) => {
  if (al < .02) return;
  const vert = kind === 3 ? '#5f8f49' : ECVERT;
  if (kind === 3) {
    for (let i = 0; i < 3; i++) {
      const d = (i - 1) * .26;
      D.ligne([[x, y], [x + d * s * 1.1, y - s * .55], [x + d * s * 2.0, y - s * .92]], vert, s * .09, al);
    }
    return;
  }
  D.ligne([[x, y], [x, y - s * .95]], vert, s * .09, al);
  ECforme(ECcercle(x - s * .22, y - s * .12, s * .26, s * .11, 14, .35), vert, al * .9, .03);
  ECforme(ECcercle(x + s * .24, y - s * .18, s * .24, s * .10, 14, -.3), vert, al * .9, .03);
  if (kind === 0) { D.ball_([x, y - s * 1.02], s * .26, '#e8b920', al); D.ball_([x, y - s * 1.02], s * .13, '#f6d960', al); return; }
  if (kind === 1) {
    for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283; ECforme(ECcercle(x + Math.cos(a) * s * .25, y - s * 1.02 + Math.sin(a) * s * .25, s * .20, s * .09, 12, a), '#fdfdfa', al, .025); }
    D.ball_([x, y - s * 1.02], s * .15, '#e8b920', al); return;
  }
  [-1, 0, 1].forEach(d => ECforme(ECcercle(x + d * s * .22, y - s * 1.04 - (d ? 0 : s * .14), s * .17, s * .15, 14), '#4f8c47', al, .03));
  D.ball_([x, y - s * 1.34], s * .13, '#c47fa8', al * .9);
};

/* the quadrat frame: four bars and four corner knobs */
const ECcadre = (x, y, w, h, al = 1, c = ECMARQUE, ep = .10) => {
  if (al < .02) return;
  const X = w / 2, Y = h / 2;
  D.ligne([[x - X, y - Y], [x + X, y - Y], [x + X, y + Y], [x - X, y + Y]], c, ep, al, { ferme: 1 });
  [[-X, -Y], [X, -Y], [X, Y], [-X, Y]].forEach(([dx, dy]) => D.ball_([x + dx, y + dy], ep * 1.5, sombre(c, .2), al));
};

/* the transect tape, with a tick and a number every step */
const ECruban = (x0, x1, y, al = 1, n = 10, pas = 2) => {
  if (al < .02) return;
  D.ligne([[x0, y], [x1, y]], ECRUBAN, .13, al);
  D.ligne([[x0, y], [x1, y]], sombre(ECRUBAN, .3), .03, al * .7);
  for (let i = 0; i <= n; i++) {
    const x = x0 + (x1 - x0) * i / n;
    D.ligne([[x, y - .22], [x, y + .22]], '#8a7430', .05, al);
    if (i % (D.v ? 4 : 2) === 0) D.big(String(i * pas), x, y - .58, D.v ? .32 : .30, al * .9, { c: '#6b7680', w: 600 });
  }
};

/* a small fish, with a red tag when it is marked */
const ECpoisson = (x, y, l, al = 1, c = '#6f8fa8', marque = 0, rot = 0) => {
  if (al < .02) return;
  D.tourne(x, y, rot, () => {
    ECforme(ECcercle(x, y, l * .5, l * .22, 22), c, al, .035);
    D.ligne([[x - l * .46, y], [x - l * .66, y + l * .20], [x - l * .66, y - l * .20]], sombre(c, .12), .03, al, { ferme: 1, plein: sombre(c, .08) });
    D.ball_([x + l * .30, y - l * .05], l * .045, '#2b3640', al);
    if (marque) D.ligne([[x - l * .02, y - l * .20], [x - l * .06, y + l * .20]], ECMARQUE, l * .13, al);
  });
};

/* a dip net: a long handle, a ring, and a bag of mesh under it */
const ECfilet = (x, y, s, al = 1, rot = -.5) => {
  if (al < .02) return;
  D.tourne(x, y, rot, () => {
    D.ligne([[x, y + s * .15], [x, y + s * 2.1]], '#9a7a4e', s * .11, al);
    const sac = [];
    for (let i = 0; i <= 22; i++) {
      const u = i / 22, a = Math.PI * u;
      sac.push([x - Math.cos(a) * s * .62, y - Math.sin(a) * s * .95]);
    }
    D.ligne([...sac, [x + s * .62, y]], '#aeb9c2', s * .045, al * .9, { ferme: 1, plein: '#eaf0f4' });
    for (let i = -2; i <= 2; i++) D.ligne([[x + i * s * .21, y], [x + i * s * .13, y - s * .88 + Math.abs(i) * s * .22]], '#b7c2cb', s * .028, al * .75);
    for (let i = 1; i <= 2; i++) D.ligne([[x - s * (.60 - i * .12), y - s * .30 * i], [x + s * (.60 - i * .12), y - s * .30 * i]], '#b7c2cb', s * .028, al * .7);
    D.ligne(ECcercle(x, y, s * .62, s * .17, 24), '#7b8894', s * .075, al);
  });
};

/* a field notebook, with lines of writing */
const ECcarnet = (x, y, s, al = 1, lignes = 5) => {
  if (al < .02) return;
  D.plaque(x, y, s * 1.5, s * 2.0, ECPAPIER, al * .97, .12);
  D.ligne([[x - s * .75, y + s * 1.0], [x - s * .75, y - s * 1.0]], '#b24a2e', s * .10, al);
  for (let i = 0; i < lignes; i++) {
    const yy = y + s * .66 - i * s * .32, w = s * (i % 2 ? .78 : 1.02);
    D.ligne([[x - s * .48, yy], [x - s * .48 + w, yy]], '#9aa7b2', s * .045, al * .8);
  }
};

/* a phone, with whatever the function draws on its screen */
const ECtel = (x, y, s, al = 1, fn = null) => {
  if (al < .02) return;
  D.plaque(x, y, s * 1.25, s * 2.3, '#2f3a44', al, .22);
  D.plaque(x, y + s * .06, s * 1.05, s * 1.95, '#f7f9fa', al, .14);
  if (fn) fn();
};

function creerFilm({ at, SC, _, LG }) {
  const K = (s, M) => { const o = { s: at(s, 0, 0) }; M.forEach((m, i) => m.split(' ').forEach(x => { o[x] = at(s, i, x); })); return o; };
  const a = K(0, ['trop nombreux', 'petit morceau', 'multiplier champ', 'estimation pas', 'deux carres']),
    b = K(1, ['carre cote', 'compter dedans', 'densite parmetre', 'multiplier surface', 'plusieurs moyenne']),
    c = K(2, ['choisir biaise', 'coordonnees hasard', 'moyenne vraie', 'plus quadrats', 'serre intervalle']),
    d = K(3, ['ligne droite', 'tous deux', 'gradient change', 'zones bandes', 'profil dessine']),
    e = K(4, ['animaux bougent', 'marquer huit', 'melanger repecher', 'proportion calcul', 'conditions trois']),
    f = K(5, ['richesse quatre', 'abondance differente', 'simpson formule', 'calcula resultat', 'comparer diversifie']),
    g = K(6, ['bioblitz fin', 'appli photo', 'carres dix', 'remettre pierre', 'noter lieu']),
    z = K('bilan', ['quadrat2', 'hasard2', 'transect2', 'recapture2', 'richesse2']);
  const OR = { bg: '#ffecc2', fg: '#6d4800' }, BL = { bg: '#dbe6fb', fg: '#1f3f9e' }, VE = { bg: '#d9efdf', fg: '#1d5c33' }, VI = { bg: '#e8dffa', fg: '#4a2a94' }, RO = { bg: '#f8ddd8', fg: '#8f1f1b' }, BR = { bg: '#efe2cf', fg: '#6b4421' };
  const pil = (s, x, y, al = 1, o = {}) => D.pill(s, x, y, { al, size: .52, ...o });
  const pale = (al = 1) => Nat.bande(D.bords.h + .5, D.bords.b - .5, ['#f5f7f1', '#e7ece1'], al);
  /* a fixed meadow: 54 plants in a strip, a few of them crowded on the left */
  const PRE = Array.from({ length: 34 }, (_, i) => {
    const serre = i < 10, u = hasard(i * 7 + 1), w = hasard(i * 5 + 3);
    return [serre ? -9.4 + u * 4.4 : -9.4 + u * 18.6, (serre ? -1.0 : -1.4) + w * 2.6, Math.floor(hasard(i * 11 + 5) * 4)];
  });
  const dans = (p, x, y, w, h) => Math.abs(p[0] - x) < w / 2 && Math.abs(p[1] - y) < h / 2;

  return {
    /* you cannot count them all: count a small piece, then multiply */
    0(t) {
      const v = D.v; pale();
      const k0 = show(t, a.s), kc = show(t, a.petit - .1), km = show(t, a.multiplier - .1), ke = show(t, a.estimation - .1), k2 = show(t, a.deux - .1);
      const qx = v ? -1.6 : -4.4, qy = v ? 1.2 : .0, qw = v ? 3.0 : 3.4, qh = v ? 2.2 : 2.4;
      const q2x = v ? 2.2 : 4.6;
      const DANS1 = [[-.30, .28], [.06, .32], [.28, .12], [-.10, -.04], [.26, -.24], [-.28, -.30], [.04, -.32]];
      const DANS2 = [[-.24, .24], [.22, .06], [-.06, -.26], [.26, -.30]];
      PRE.forEach((p, i) => {
        const X = v ? p[0] * .52 : p[0], Y = v ? p[1] * .8 + 1.0 : p[1];
        if (dans([X, Y], qx, qy, qw + .9, qh + .9) || dans([X, Y], q2x, qy, qw + .9, qh + .9)) return;
        if (kc > .5 && i % 2) return;
        ECplante(p[2], X, Y, v ? .62 : .78, k0 * (kc > .5 ? .22 : 1));
      });
      DANS1.forEach(([u, w], i) => ECplante(i % 4, qx + u * qw, qy + w * qh, v ? .60 : .74, k0 * (kc > .5 ? 1 : .55)));
      DANS2.forEach(([u, w], i) => ECplante((i + 2) % 4, q2x + u * qw, qy + w * qh, v ? .60 : .74, k0 * (k2 > .5 ? 1 : kc > .5 ? .22 : .55)));
      pil(_(v ? 'combien de plantes|dans ce pré ?' : 'combien de plantes dans ce pré ?', v ? 'how many plants|in this meadow?' : 'how many plants in this meadow?'), 0, v ? 5.3 : 3.5, show(t, a.trop - .1), { ...BL, size: v ? .38 : .50 });
      const kt = show(t, a.trop - .1);
      if (kt > .02 && kc < .5) {
        const n = Math.min(47, Math.floor(seg(t, a.trop + .4, a.trop + 2.6) * 52));
        pil(_(n < 47 ? n + '…' : 'les compter toutes prend des heures', n < 47 ? n + '…' : 'counting them all takes hours'), 0, v ? -3.6 : -2.6, kt, { ...RO, size: v ? .36 : .48 });
      }
      if (kc > .02) {
        ECcadre(qx, qy, qw, qh, kc);
        pil(_('7 ici', '7 here'), qx, qy - qh / 2 - .5, kc, { ...OR, size: v ? .32 : .42 });
      }
      if (k2 > .02) {
        ECcadre(q2x, qy, qw, qh, k2);
        pil(_('4 ici', '4 here'), q2x, qy - qh / 2 - .5, k2, { ...OR, size: v ? .32 : .42 });
      }
      if (km > .02 && k2 < .5) pil(_(v ? '7 dans un carré,|et le pré en contient 400' : '7 dans ce carré, et le pré contient 400 carrés comme lui', v ? '7 in one square,|and the meadow holds 400' : '7 in this square, and the meadow holds 400 squares like it'), 0, v ? -4.0 : -2.6, km, { ...VE, size: v ? .34 : .46 });
      if (ke > .02 && k2 < .5) pil(_('7 × 400 ≈ 2 800 plantes : une estimation', '7 × 400 ≈ 2,800 plants: an estimate'), 0, v ? -5.2 : -3.6, ke, { ...VI, size: v ? .32 : .44 });
      if (k2 > .02) pil(_(v ? '7 ou 4 selon l’endroit :|un seul carré ne suffit pas' : '7 ou 4 selon l’endroit : un seul carré ne suffit pas', v ? '7 or 4 depending on the spot:|one square is not enough' : '7 or 4 depending on the spot: one square is not enough'), 0, v ? -4.6 : -3.3, k2, { ...RO, size: v ? .34 : .46 });
    },

    /* the quadrat: count inside, divide by the area, multiply by the field */
    1(t) {
      const v = D.v; pale();
      const k0 = show(t, a.s), kc = show(t, b.compter - .1), kd = show(t, b.densite - .1), km = show(t, b.multiplier - .1), kp = show(t, b.plusieurs - .1);
      const cx = v ? 0 : -5.6, cy = v ? 2.2 : .2, cw = v ? 8.2 : 9.6, ch = v ? 5.0 : 5.4;
      if (kp < .5) {
        ECcadre(cx, cy, cw, ch, k0, ECMARQUE, v ? .10 : .12);
        D.ligne([[cx - cw / 2, cy - ch / 2 - .52], [cx + cw / 2, cy - ch / 2 - .52]], '#6b7680', .04, k0 * show(t, b.carre - .1), { fleche: 1 });
        D.big(_('1 m', '1 m'), cx, cy - ch / 2 - .92, v ? .30 : .38, k0 * show(t, b.carre - .1), { c: '#6b7680', w: 600 });
        const DEDANS = [[-.32, .26, 0], [.08, .30, 1], [.30, .10, 2], [-.12, -.02, 3], [.22, -.26, 0], [-.30, -.28, 1], [.02, -.30, 2]];
        DEDANS.forEach(([u, w, kind], i) => {
          const x = cx + u * cw, y = cy + w * ch;
          ECplante(kind, x, y, v ? .80 : .95, k0);
          if (kc > .02) D.pill(String(i + 1), x + (v ? .42 : .50), y - (v ? .30 : .36), { al: kc, size: v ? .26 : .32, bg: '#d9efdf', fg: '#1d5c33' });
        });
        /* one plant rooted inside, one rooted outside */
        if (!v) ECplante(1, cx - cw / 2 + .10, cy - ch * .40, .95, k0);
        ECplante(0, cx + cw / 2 + (v ? .55 : .22), cy + ch * (v ? -.44 : .33), v ? .80 : .95, k0 * .9);
        if (kc > .02) {
          if (!v) D.pill(_('compté', 'counted'), cx - cw / 2 + .55, cy - ch * .40 - 1.2, { al: kc, size: .34, bg: '#d9efdf', fg: '#1d5c33' });
          D.pill(_('pas compté', 'not counted'), cx + cw / 2 + (v ? -.25 : .30), cy + ch * (v ? -.44 : .33) - (v ? .95 : 1.2), { al: kc, size: v ? .30 : .34, bg: '#f8ddd8', fg: '#8f1f1b' });
        }
      }
      pil(_(v ? 'le quadrat :|un carré d’un mètre' : 'le quadrat : un carré d’un mètre de côté', v ? 'the quadrat:|a square one metre across' : 'the quadrat: a square one metre across'), 0, v ? 5.3 : 3.5, show(t, b.carre - .1), { ...BL, size: v ? .38 : .50 });
      if (kp < .5) {
        if (kd > .02) pil(_('7 plantes dans 1 m² : 7 par m²', '7 plants in 1 m²: 7 per m²'), v ? 0 : 6.0, v ? -2.4 : 1.6, kd, { ...OR, size: v ? .34 : .46 });
        if (km > .02) pil(_(v ? 'le pré : 20 m × 20 m|= 400 m²' : 'le pré mesure 20 m × 20 m, soit 400 m²', v ? 'the meadow: 20 m × 20 m|= 400 m²' : 'the meadow is 20 m × 20 m, that is 400 m²'), v ? 0 : 6.0, v ? -3.8 : .0, km, { ...VE, size: v ? .32 : .44 });
        if (km > .02) pil(_('7 × 400 = 2 800 plantes', '7 × 400 = 2,800 plants'), v ? 0 : 6.0, v ? -5.0 : -1.6, km, { ...VI, size: v ? .34 : .46 });
      }
      if (kp > .02) {
        const N = [7, 4, 9, 6, 4];
        N.forEach((n, i) => {
          const x = v ? -3.6 + (i % 3) * 3.6 : -8.4 + i * 4.2, y = v ? (i < 3 ? 2.6 : -1.2) : 1.0;
          const w = v ? 2.9 : 3.5, h = v ? 2.6 : 3.0;
          ECcadre(x, y, w, h, kp, ECMARQUE, .09);
          for (let j = 0; j < n; j++) ECplante(j % 4, x + (hasard(i * 9 + j) - .5) * w * .72, y + (hasard(i * 5 + j + 2) - .5) * h * .64, v ? .52 : .62, kp);
          D.pill(String(n), x, y - h / 2 - (v ? .40 : .46), { al: kp, size: v ? .28 : .36, bg: '#ffecc2', fg: '#6d4800' });
        });
        pil(_(v ? 'cinq quadrats : 7, 4, 9, 6, 4|moyenne 6 par m² → 2 400' : 'cinq quadrats : 7, 4, 9, 6 et 4, soit une moyenne de 6 par m², donc 2 400 plantes', v ? 'five quadrats: 7, 4, 9, 6, 4|mean 6 per m² → 2,400' : 'five quadrats: 7, 4, 9, 6 and 4, a mean of 6 per m², so 2,400 plants'), 0, v ? -4.6 : -3.3, kp, { ...VE, size: v ? .34 : .46 });
      }
    },

    /* at random, not where it looks nice */
    2(t) {
      const v = D.v; pale();
      const k0 = show(t, a.s), kb = show(t, c.choisir - .1), kh = show(t, c.coordonnees - .1), km = show(t, c.moyenne - .1), kp = show(t, c.plus - .1), ki = show(t, c.serre - .1);
      const CARTE = (x, y, w, h, al, frames, lab, labc) => {
        D.plaque(x, y, w, h, '#eef4e8', al * .95, .16);
        PRE.forEach((p, i) => {
          const X = x + (p[0] + 9.6) / 19.2 * w - w / 2, Y = y + (p[1] + .1) / 3.0 * h * .5;
          D.ball_([X, Y], w * .012 + .05, ['#e8b920', '#8fa98a', '#c47fa8', '#5f8f49'][p[2]], al * .9);
        });
        frames.forEach(([u, w2]) => ECcadre(x + u * w, y + w2 * h, w * .13, h * .20, al, labc, .06));
        D.pill(lab[0], x, y + h / 2 + (v ? .42 : .50), { al, size: v ? .30 : .40, bg: lab[1], fg: lab[2] });
      };
      const w = v ? 9.6 : 10.2, h = v ? 3.6 : 4.0;
      if (kb > .02) CARTE(v ? 0 : -5.8, v ? 2.2 : .6, w, h, kb, [[-.40, .22], [-.40, -.16], [-.20, .20], [-.20, -.18]], [_('là où ça pousse bien', 'where it grows well'), '#f8ddd8', '#8f1f1b'], ECMARQUE);
      if (kh > .02) CARTE(v ? 0 : 5.8, v ? -2.6 : .6, w, h, kh, [[-.38, .18], [-.08, -.16], [.18, .18], [.40, -.14]], [_('au hasard', 'at random'), '#dbe6fb', '#1f3f9e'], '#2a6fb0');
      pil(_(v ? 'où poser les quadrats ?' : 'où poser les quadrats ?', 'where do the quadrats go?'), 0, v ? 5.3 : 3.6, show(t, c.choisir - .1), { ...BL, size: v ? .38 : .50 });
      if (km > .02 && !v && kp < .5) {
        pil(_('moyenne 9,5 → 3 800 plantes', 'mean 9.5 → 3,800 plants'), -5.8, -2.3, km, { ...RO, size: .44 });
        pil(_('moyenne 6 → 2 400 plantes', 'mean 6 → 2,400 plants'), 5.8, -2.3, km, { ...VE, size: .44 });
        pil(_('le pré en contient 2 400 : seul le hasard tombe juste', 'the meadow holds 2,400: only random sampling lands on it'), 0, -3.6, km, { ...VI, size: .44 });
      }
      if (km > .02 && v && kp < .5) pil(_('choisi : 3 800|au hasard : 2 400|le pré en a 2 400', 'chosen: 3,800|at random: 2,400|the meadow has 2,400'), 0, -5.0, km, { ...VI, size: .32 });
      if (kh > .02 && km < .5 && !v) pil(_('un dé, une table de nombres, l’appareil : x = 7 m, y = 13 m', 'a die, a table of numbers, the phone: x = 7 m, y = 13 m'), 0, -2.3, kh, { ...OR, size: .42 });
      if (kp > .02 && !v) {
        pil(_('4 quadrats : entre 1 800 et 3 200', '4 quadrats: between 1,800 and 3,200'), -5.8, -2.3, kp, { ...OR, size: .44 });
        pil(_('16 quadrats : entre 2 250 et 2 550', '16 quadrats: between 2,250 and 2,550'), 5.8, -2.3, kp, { ...VE, size: .44 });
        if (ki > .02) pil(_('plus de quadrats : l’estimation se resserre autour du vrai nombre', 'more quadrats: the estimate tightens around the true number'), 0, -3.6, ki, { ...VI, size: .44 });
      }
      if (kp > .02 && v) pil(_('4 quadrats : 1 800 à 3 200|16 quadrats : 2 250 à 2 550', '4 quadrats: 1,800 to 3,200|16 quadrats: 2,250 to 2,550'), 0, -5.0, kp, { ...OR, size: .32 });
    },

    /* the transect: a line across a habitat that changes */
    3(t) {
      const v = D.v;
      Nat.bande(D.bords.h + .5, D.bords.b - .5, ['#eaf1f6', '#e4ecdf']);
      const k0 = show(t, a.s), kt = show(t, d.tous - .1), kg = show(t, d.gradient - .1), kz = show(t, d.zones - .1), kpr = show(t, d.profil - .1);
      const y0 = v ? 1.6 : .4, x0 = v ? -5.0 : -10.4, x1 = v ? 5.0 : 10.4;
      /* open water on the left, soil on the right, with a wavy shoreline */
      const xr = x0 - .6 + (x1 - x0) * .28, sol = y0 - 1.0, bas = D.bords.b + .3;
      D.ligne([[x0 - .8, sol - .1], [xr, sol - .1], [xr + .5, bas], [x0 - .8, bas]], sombre(ECEAU, .2), .04, k0 * .95, { ferme: 1, plein: ECEAU });
      for (let i = 0; i < 3; i++) D.ligne([[x0 - .6, sol - .35 - i * .42], [xr - .3 - i * .25, sol - .35 - i * .42]], '#ffffff', .05, k0 * .25);
      D.ligne([[xr, sol - .1], [x1 + .8, sol - .1], [x1 + .8, bas], [xr + .5, bas]], '#c7b798', .04, k0 * .95, { ferme: 1, plein: '#d3c6a8' });
      D.ligne([[xr + .2, sol - .1], [x1 + .8, sol - .1], [x1 + .8, sol - .9], [xr + .55, sol - .9]], '#b7c49a', .03, k0 * .9, { ferme: 1, plein: '#bccf9e' });
      ECruban(x0, x1, y0, k0, 10, 2);
      const ESP = [['nenuphar', .04, ['le nénuphar', 'water lily']], ['nenuphar', .16, ['le nénuphar', 'water lily']], ['sagittaire', .30, ['la sagittaire', 'arrowhead']], ['sagittaire', .42, ['la sagittaire', 'arrowhead']], ['verge_or', .56, ['la verge d’or', 'goldenrod']], ['verge_or', .70, ['la verge d’or', 'goldenrod']], ['erable', .84, ['l’érable', 'the maple']], ['erable', .96, ['l’érable', 'the maple']]];
      ESP.forEach(([ph, u, nm], i) => {
        const k = show(t, d.tous + .3 + i * .55);
        if (k < .02) return;
        const x = x0 + (x1 - x0) * u;
        Bio.img(ph, x, y0 + (v ? 1.4 : 1.7), v ? 1.5 : 2.1, { al: k * .95 });
        D.ligne([[x, y0 + .25], [x, y0 + (v ? .75 : .85)]], '#8a7430', .04, k * .6);
      });
      pil(_(v ? 'le transect : une ligne|dans un milieu qui change' : 'le transect : une ligne droite dans un milieu qui change', v ? 'the transect: a line|through a changing habitat' : 'the transect: a straight line through a changing habitat'), 0, v ? 5.3 : 3.5, show(t, d.ligne - .1), { ...BL, size: v ? .36 : .48 });
      if (kt > .02) pil(_('on note ce qui touche le ruban tous les 2 m', 'you note what touches the tape every 2 m'), 0, v ? -1.0 : -1.9, kt * (1 - cl(kz * 1.4)), { ...OR, size: v ? .32 : .44 });
      if (kz > .02) {
        const BAND = [[0, .24, ECEAU, _('l’eau libre', 'open water')], [.24, .48, '#9fc2a0', _('la rive', 'the shore')], [.48, .76, '#cfd28a', _('le pré', 'the meadow')], [.76, 1, '#8fae7e', _('le boisé', 'the woodland')]];
        BAND.forEach(([u0, u1, col, nm]) => {
          const xa = x0 + (x1 - x0) * u0, xb = x0 + (x1 - x0) * u1, yy = v ? -2.6 : -2.5;
          D.plaque((xa + xb) / 2, yy, (xb - xa) * .96, v ? .7 : .8, col, kz * .85, .10);
          D.big(nm, (xa + xb) / 2, yy - (v ? .13 : .14), v ? .33 : .36, kz, { c: '#2b3640', w: 700 });
        });
        if (kpr > .02) pil(_(v ? 'le profil montre les zones|dans l’ordre' : 'le profil du transect montre les zones dans l’ordre, de l’eau au boisé', v ? 'the profile shows the zones|in order' : 'the profile of the transect shows the zones in order, from water to woodland'), 0, v ? -4.6 : -3.6, kpr, { ...VE, size: v ? .32 : .44 });
      }
      if (kg > .02 && kz < .5) pil(_(v ? 'de l’eau au boisé,|les espèces changent' : 'de l’eau au boisé, les espèces changent par bandes', v ? 'from water to woods,|the species change' : 'from the water to the woods, the species change in bands'), 0, v ? -4.0 : -3.6, kg, { ...VE, size: v ? .32 : .44 });
    },

    /* capture, mark, release, catch again */
    4(t) {
      const v = D.v; pale();
      const k0 = show(t, a.s), km = show(t, e.marquer - .1), kx = show(t, e.melanger - .1), kp = show(t, e.proportion - .1), kc = show(t, e.conditions - .1);
      const px = v ? 0 : -5.4, py = v ? 2.2 : .4, pw = v ? 9.8 : 11.6, ph = v ? 5.2 : 5.6;
      D.ligne(ECcercle(px, py, pw / 2, ph / 2, 30), sombre(ECEAU, .25), .07, k0 * .9, { ferme: 1, plein: ECEAU });
      const N = 24, marques = km > .5 ? 8 : 0, ORDRE = [3, 17, 8, 21, 1, 12, 19, 6, 0, 14, 23, 9, 4, 16, 11, 20, 2, 13, 22, 7, 5, 18, 10, 15];
      for (let i = 0; i < N; i++) {
        const col = i % 6, row = Math.floor(i / 6), s2 = kx > .5 ? 1 : 0;
        const bx = px + ((col + .5) / 6 - .5) * pw * .76 + (hasard(i * 7 + 1) - .5) * (v ? .5 : .8) + Math.sin(t * .6 + i) * (v ? .12 : .18) + (s2 ? Math.sin(i * 2.1) * (v ? .25 : .40) : 0);
        const by = py + ((row + .5) / 4 - .5) * ph * .74 + (hasard(i * 3 + 5) - .5) * (v ? .25 : .34) + Math.cos(t * .5 + i * 1.7) * (v ? .10 : .14) + (s2 ? Math.cos(i * 1.3) * (v ? .18 : .26) : 0);
        const pris = kp > .5 && ORDRE.indexOf(i) < 10;
        ECpoisson(bx, by, v ? 1.0 : 1.25, k0 * (kp > .5 && !pris ? .35 : 1), i % 3 === 0 ? '#7f9eb4' : '#6f8fa8', i < marques ? 1 : 0, Math.sin(t * .4 + i) * .16);
      }
      if (km > .02 && kp < .5) ECfilet(px - pw * .30, py + ph * .36, v ? 1.3 : 1.7, km * (1 - cl((kx - .4) * 2)), -.6);
      if (kp > .02) ECfilet(px + pw * .26, py - ph * .30, v ? 1.3 : 1.7, kp, .5);
      pil(_(v ? 'des animaux qui bougent :|on ne peut pas les encadrer' : 'des animaux qui bougent : un quadrat ne sert à rien', v ? 'animals that move:|a frame is no use' : 'animals that move: a quadrat is no use here'), 0, v ? 5.3 : 3.5, show(t, e.animaux - .1), { ...BL, size: v ? .36 : .48 });
      const LIG = [
        [km, _('on en pêche 8, on les marque, on les relâche', 'catch 8, mark them, let them go'), OR],
        [kx, _('on attend : les poissons se mélangent', 'wait: the fish mix back in'), VE],
        [kp, _(v ? 'deuxième pêche : 10 poissons,|dont 3 marqués' : 'deuxième pêche : 10 poissons, dont 3 marqués', v ? 'second catch: 10 fish,|3 of them marked' : 'second catch: 10 fish, 3 of them marked'), BL],
        [kp, _('8 × 10 ÷ 3 ≈ 27 poissons dans l’étang', '8 × 10 ÷ 3 ≈ 27 fish in the pond'), VI]
      ];
      if (kc < .5) LIG.forEach(([k, s2, col], i) => {
        if (k < .02) return;
        pil(s2, v ? 0 : 7.0, v ? -1.8 - i * (i > 1 ? 1.2 : 1.0) : 2.4 - i * 1.3, k, { ...col, size: v ? .30 : .42 });
      });
      if (kc > .02) {
        const C = [_('8 × 10 ÷ 3 ≈ 27 poissons', '8 × 10 ÷ 3 ≈ 27 fish'), _(v ? 'la marque ne gêne pas' : 'la marque ne doit pas gêner l’animal', v ? 'the mark does not bother it' : 'the mark must not bother the animal'), _(v ? 'le temps de se mélanger' : 'il faut laisser le temps de se mélanger', v ? 'time to mix back in' : 'leave time for mixing'), _(v ? 'ni naissance ni départ' : 'ni naissance ni départ entre les deux pêches', v ? 'no births, no departures' : 'no births and no departures in between')];
        C.forEach((s2, i) => pil(s2, v ? 0 : 7.0, v ? -1.9 - i * 1.05 : 2.4 - i * 1.3, kc, { ...(i ? RO : VI), size: v ? .30 : .40 }));
        pil(_('le vrai nombre ici : 24', 'the true number here: 24'), v ? 0 : -5.4, v ? -.9 : -3.7, kc, { ...VE, size: v ? .32 : .44 });
      }
    },

    /* richness is not everything: abundance and Simpson */
    5(t) {
      const v = D.v; pale();
      const kr = show(t, f.richesse - .1), ka = show(t, f.abondance - .1), ks = show(t, f.simpson - .1), k1 = show(t, f.calcula - .1), k2 = show(t, f.comparer - .1);
      const COL = ['#3f7a3c', '#c98a1a', '#2a6fb0', '#b23a2e'];
      const BOITE = (x, y, w, h, al, parts, lab, labc) => {
        D.plaque(x, y, w, h, '#f7f9f4', al * .95, .16);
        let k = 0;
        parts.forEach((n, sp) => {
          for (let i = 0; i < n; i++, k++) {
            const col2 = k % 10, row = Math.floor(k / 10);
            D.ball_([x - w / 2 + (col2 + .5) / 10 * w, y + h / 2 - (row + .5) / 10 * h], Math.min(w, h) * .030, COL[sp], al * .95);
          }
        });
        D.pill(lab, x, y + (v ? h / 2 + .42 : -h / 2 - .55), { al, size: v ? .30 : .40, bg: labc[0], fg: labc[1] });
      };
      const w = v ? 4.4 : 5.4, h = v ? 4.0 : 4.2, by = v ? 1.8 : 1.0;
      if (kr > .02) {
        BOITE(v ? -2.6 : -6.6, by, w, h, kr, [97, 1, 1, 1], _('le boisé A', 'woodland A'), ['#f8ddd8', '#8f1f1b']);
        BOITE(v ? 2.6 : 6.6, by, w, h, kr, [25, 25, 25, 25], _('le boisé B', 'woodland B'), ['#d9efdf', '#1d5c33']);
      }
      pil(_(v ? 'deux boisés,|100 arbres chacun' : 'deux boisés de 100 arbres, et quatre espèces dans les deux', v ? 'two woodlands,|100 trees each' : 'two woodlands of 100 trees, and four species in both'), 0, v ? 5.3 : 3.5, show(t, f.richesse - .1), { ...BL, size: v ? .36 : .48 });
      if (ka > .02) pil(_(v ? 'même richesse : 4 espèces|mais pas la même abondance' : 'même richesse :|4 espèces de chaque côté,|mais pas la même abondance', v ? 'same richness: 4 species|but not the same abundance' : 'the same richness:|4 species on each side,|but not the same abundance'), 0, v ? -1.4 : 1.8, ka, { ...OR, size: v ? .32 : .40 });
      if (ks > .02) pil(_(v ? 'indice de Simpson :|1 − Σ (n / N)²' : 'indice de Simpson :|1 − Σ (n / N)²', 'Simpson’s index:|1 − Σ (n / N)²'), 0, v ? -2.9 : .2, ks, { ...VI, size: v ? .32 : .42 });
      if (k1 > .02) {
        pil(_('A : 1 − 0,94 = 0,06', 'A: 1 − 0.94 = 0.06'), v ? -2.6 : -6.6, v ? -4.1 : -2.7, k1, { ...RO, size: v ? .30 : .42 });
        pil(_('B : 1 − 0,25 = 0,75', 'B: 1 − 0.25 = 0.75'), v ? 2.6 : 6.6, v ? -4.1 : -2.7, k1, { ...VE, size: v ? .30 : .42 });
      }
      if (k2 > .02) pil(_(v ? 'B est plus diversifié :|l’indice le dit' : 'B est bien plus diversifié, et l’indice le dit', v ? 'B is more diverse:|the index says so' : 'B is far more diverse, and the index says so'), v ? 0 : 0, v ? -5.3 : -3.6, k2, { ...VE, size: v ? .30 : .44 });
    },

    /* in the field, in Ontario */
    6(t) {
      const v = D.v; pale();
      const kb = show(t, g.bioblitz - .1), kap = show(t, g.appli - .1), kc = show(t, g.carres - .1), kr = show(t, g.remettre - .1), kn = show(t, g.noter - .1);
      const COL = v ? [[-2.7, 3.0], [2.5, 3.0], [-2.7, -1.0], [2.5, -1.0]] : [[-9.4, 1.3], [-4.7, 1.2], [0, 1.4], [4.7, 1.3], [9.4, 1.3]];
      const lab = (s2, i, k, col) => D.pill(s2, COL[i][0], (v ? COL[i][1] - 2.3 : -1.4), { al: k, size: v ? .28 : .34, bg: col[0], fg: col[1] });
      if (kb > .02) { ECfilet(COL[0][0], COL[0][1] - (v ? .6 : .5), v ? 1.15 : 1.35, kb, -.35); lab(_('le BioBlitz', 'the BioBlitz'), 0, kb, ['#ffecc2', '#6d4800']); }
      if (kap > .02) {
        const tx = COL[1][0], ty = COL[1][1];
        ECtel(tx, ty, v ? 1.15 : 1.35, kap, () => {
          Bio.img('merle', tx, ty + (v ? .35 : .40), v ? 1.15 : 1.35, { al: kap * .95 });
          D.big(_('le merle', 'robin'), tx, ty - (v ? 1.0 : 1.15), v ? .30 : .32, kap, { c: '#2b3640', w: 700 });
        });
        lab(_('une photo, un nom', 'a photo, a name'), 1, kap, ['#dbe6fb', '#1f3f9e']);
      }
      if (kc > .02) {
        const gx = COL[2][0], gy = COL[2][1], gw = v ? 2.8 : 3.6, gh = v ? 2.8 : 3.0;
        for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
          const x = gx - gw / 2 + (i + .5) / 4 * gw, y = gy - gh / 2 + (j + .5) / 4 * gh, bw = gw / 4 * .92, bh = gh / 4 * .92;
          D.plaque(x, y, bw, bh, '#f3f7ee', kc * .9, .06);
          D.ligne([[x - bw / 2, y - bh / 2], [x + bw / 2, y - bh / 2], [x + bw / 2, y + bh / 2], [x - bw / 2, y + bh / 2]], '#9fb0a0', .035, kc * .85, { ferme: 1 });
          const n = 1 + Math.floor(hasard(i * 4 + j) * 4);
          for (let m = 0; m < n; m++) D.ball_([x + (hasard(i + j * 4 + m) - .5) * bw * .62, y + (hasard(i * 3 + m) - .5) * bh * .62], .055, '#2a6fb0', kc * .9);
        }
        lab(_('des carrés de 10 km', 'squares of 10 km'), 2, kc, ['#e8dffa', '#4a2a94']);
      }
      if (kr > .02) {
        const sx = COL[3][0], sy = COL[3][1];
        Bio.img('salamandre', sx, sy - (v ? .3 : .2), v ? 2.4 : 3.0, { al: kr * .95 });
        D.ligne([[sx - (v ? 1.3 : 1.7), sy + (v ? .7 : .9)], [sx + (v ? 1.3 : 1.7), sy + (v ? .9 : 1.1)], [sx + (v ? 1.1 : 1.5), sy + (v ? 1.3 : 1.6)], [sx - (v ? 1.4 : 1.8), sy + (v ? 1.1 : 1.4)]], '#9aa7b2', .05, kr * .9, { ferme: 1, plein: '#b9c3cb' });
        lab(_('remets la pierre', 'put the rock back'), 3, kr, ['#d9efdf', '#1d5c33']);
      }
      if (kn > .02 && !v) {
        ECcarnet(COL[4][0], COL[4][1] - .1, .95, kn, 5);
        lab(_('le lieu et la date', 'the place and the date'), 4, kn, ['#efe2cf', '#6b4421']);
      }
      if (kn > .02 && v) pil(_('note le lieu, la date, la méthode', 'note the place, the date, the method'), 0, -4.2, kn, { ...BR, size: .30 });
      pil(_(v ? 'compter à plusieurs,|partout en Ontario' : 'compter à plusieurs, partout en Ontario', v ? 'counting together,|across Ontario' : 'counting together, across Ontario'), 0, v ? 5.3 : 3.6, show(t, g.bioblitz - .1), { ...BL, size: v ? .36 : .48 });
      if (kn > .02 && !v) pil(_('une fin de semaine à Killbear : 11 spécialistes, 7 guides, et 447 espèces dans le projet du parc', 'one weekend at Killbear: 11 experts, 7 guides, and 447 species in the park’s project'), 0, -3.3, kn, { ...VE, size: .42 });
      if (kn > .02 && v) pil(_('Killbear : 11 spécialistes|447 espèces dans le projet', 'Killbear: 11 experts|447 species in the project'), 0, -5.3, kn, { ...VE, size: .30 });
    },

    /* what to remember */
    bilan(t) {
      const v = D.v; pale();
      const T = [
        [z.quadrat2, _('le quadrat', 'the quadrat'), _(v ? 'un carré, on compte dedans,|puis on multiplie' : 'un carré d’aire connue : on compte dedans, puis on multiplie par l’aire du terrain', v ? 'a square, count inside,|then multiply' : 'a square of known area: count inside, then multiply by the area of the field'), VE],
        [z.hasard2, _('au hasard, et souvent', 'at random, and often'), _(v ? 'choisir un bel endroit fausse tout ;|plusieurs quadrats resserrent' : 'choisir un bel endroit fausse l’estimation ; plusieurs quadrats au hasard la resserrent', v ? 'picking a nice spot spoils it;|more quadrats tighten it' : 'picking a nice spot spoils the estimate; several random quadrats tighten it'), OR],
        [z.transect2, _('le transect', 'the transect'), _(v ? 'une ligne là où le milieu change,|on note tous les 2 m' : 'une ligne là où le milieu change : on note ce qui la touche tous les 2 m', v ? 'a line where the habitat changes,|note every 2 m' : 'a line where the habitat changes: note what touches it every 2 m'), BL],
        [z.recapture2, _('capture-recapture', 'mark and recapture'), _(v ? 'pour ce qui bouge :|marqués × repêchés ÷ marqués repêchés' : 'pour les animaux qui bougent : marqués × repêchés ÷ marqués repêchés', v ? 'for what moves:|marked × caught ÷ marked caught' : 'for animals that move: marked × caught ÷ marked recaught'), VI],
        [z.richesse2, _('richesse et abondance', 'richness and abundance'), _(v ? 'le nombre d’espèces, puis|l’équilibre : 1 − Σ (n / N)²' : 'le nombre d’espèces, puis leur équilibre : l’indice de Simpson, 1 − Σ (n / N)²', v ? 'how many species, then|the balance: 1 − Σ (n / N)²' : 'how many species, then how balanced they are: Simpson’s index, 1 − Σ (n / N)²'), RO]
      ];
      T.forEach(([m, titre, texte, col], i) => {
        const k = show(t, m - .1);
        if (k < .02) return;
        const y = v ? 4.6 - i * 2.3 : 3.0 - i * 1.6;
        D.plaque(0, y, v ? 10.6 : 20.4, v ? 2.0 : 1.4, '#ffffff', k * .92, .16);
        D.big(titre, v ? 0 : -9.6, y + (v ? .42 : .0), v ? .34 : .42, k, { c: col.fg, w: 800, al: v ? 'center' : 'left' });
        D.big(texte, v ? 0 : -3.4, y - (v ? .32 : .0), v ? .32 : .38, k, { c: '#3b4650', w: 500, al: v ? 'center' : 'left' });
      });
    }
  };
}

const PLANCHES = {
  terrain: d => Bio.avec(d, () => {
    Nat.bande(D.bords.h, D.bords.b, ['#f5f7f1', '#e7ece1']);
    ECcadre(-3.6, 1.4, 4.0, 3.0, 1, ECMARQUE, .10);
    ECplante(0, -4.4, 1.9, .85, 1); ECplante(1, -3.3, 2.1, .85, 1); ECplante(2, -2.6, .9, .85, 1); ECplante(3, -4.2, .4, .85, 1);
    ECruban(-5.4, 5.0, -1.2, 1, 8, 2);
    D.ligne(ECcercle(3.4, 1.6, 2.4, 1.5, 28), sombre(ECEAU, .25), .06, .9, { ferme: 1, plein: ECEAU });
    ECpoisson(2.8, 1.9, 1.5, 1, '#6f8fa8', 1, .1);
    ECpoisson(4.0, 1.1, 1.3, 1, '#7f9eb4', 0, -.2);
    ECfilet(4.9, 2.5, 1.2, 1, .6);
    ECcarnet(-3.4, -3.1, .72, 1, 5);
  })
};
