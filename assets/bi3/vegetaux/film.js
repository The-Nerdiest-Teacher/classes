/* "Les végétaux": sortir de l'eau, les mousses, les fougères, les conifères, les plantes à fleurs, reconnaître les quatre groupes, et pourquoi elles comptent. */
Nat.charge('erable epinette pin bouleau chene');
Bio.charge('photos/ulve photos/chara photos/polytric photos/sphaigne photos/marchantia photos/fougere photos/osmonde photos/polypode photos/crosse photos/prele photos/lycopode photos/epinette photos/pin photos/if_canada photos/marguerite photos/pissenlit_f photos/pissenlit_g photos/trefle_rouge photos/verge_or photos/nenuphar photos/sabot photos/erable2 photos/bourdon_a photos/sagittaire photos/foret_rouge');
Bio.charge('/bio/outils/animaux/chevreuil2 /bio/outils/animaux/lievre1 /bio/outils/animaux/lynx1 /bio/outils/animaux/bourdon2 /bio/outils/animaux/monarque1');

const VGVERT = '#3f8a3a', VGCLAIR = '#6fb455', VGBOIS = '#8a6a46', VGBLEU = '#2a6fb0', VGOR = '#c98a1a', VGVIO = '#6a3fb8', VGROU = '#b23a2e';

const VGcercle = (x, y, rx, ry, n = 36, rot = 0) => Array.from({ length: n }, (_, i) => {
  const a = i / n * 2 * Math.PI, u = rx * Math.cos(a), v = ry * Math.sin(a);
  return [x + u * Math.cos(rot) - v * Math.sin(rot), y + u * Math.sin(rot) + v * Math.cos(rot)];
});
const VGovale = (x, y, rx, ry, c, al = 1, rot = 0) => { if (al < .02) return; D.ligne(VGcercle(x, y, rx, ry, 30, rot), c, .02, al, { ferme: 1, plein: c }); };

/* a cushion of moss: (x, y) its base, w wide, h tall. o: { al, k = how grown the sporophytes are } */
const VGmousse = (x, y, w, h, t, o = {}) => {
  const al = o.al ?? 1; if (al < .02) return;
  for (let i = 0; i < 11; i++) {
    const u = i / 10 - .5, bx = x + u * w, bh = h * (.65 + .55 * hasard(i * 3 + 1)), sw = .07 * h;
    const tx = bx + .09 * h * Math.sin(t * .7 + i);
    D.ligne([[bx, y], [tx, y + bh]], VGVERT, sw, al);
    for (let j = 1; j <= 4; j++) { const q = j / 4.6, yy = y + bh * q, xx = bx + (tx - bx) * q; [-1, 1].forEach(d => D.ligne([[xx, yy], [xx + d * .20 * h, yy + .11 * h]], VGCLAIR, .055 * h, al * .9)); }
  }
  if ((o.k ?? 0) > .02) for (let i = 0; i < 3; i++) {
    const bx = x + (i - 1) * w * .28, bh = h * (1.7 + .2 * hasard(i * 7)) * o.k;
    D.ligne([[bx, y], [bx + .10 * h, y + bh]], '#c2a04a', .05 * h, al);
    VGovale(bx + .11 * h, y + bh + .13 * h, .12 * h, .20 * h, '#a5702a', al, .35);
  }
};

/* a fern frond. (x, y) its base, h its length, ang its direction, k = 0 a fiddlehead, 1 fully open */
/* a cheap leaflet: one filled shape, where a drawn leaf would cost two hundred strokes */
const VGpet = (x, y, l, w, rot, c, al = 1) => {
  if (al < .02) return;
  const co = Math.cos(rot), si = Math.sin(rot), P = [];
  for (const [u, sd] of [[-.5, 0], [-.16, 1], [.22, .92], [.5, 0], [.22, -.92], [-.16, -1]]) {
    const a = u * l, b = sd * w * .5;
    P.push([x + a * co - b * si, y + a * si + b * co]);
  }
  D.ligne(P, sombre(c, .18), l * .045, al, { ferme: 1, plein: c });
  if (l > .5) D.ligne([[x - l * .40 * co, y - l * .40 * si], [x + l * .40 * co, y + l * .40 * si]], clair(c, .30), l * .05, al * .75);
};

const VGfronde = (x, y, h, ang, k, al = 1, c = VGVERT) => {
  if (al < .02) return; const n = 15, pas = h / n * (.55 + .45 * k), P = [[x, y]]; let xx = x, yy = y, aa = ang;
  for (let i = 1; i <= n; i++) { aa += (1 - k) * (.12 + .038 * i) + k * .018; xx += pas * Math.cos(aa); yy += pas * Math.sin(aa); P.push([xx, yy]); }
  D.ligne(P, '#5a9a3e', .05 * h, al);
  for (let i = 2; i < n; i++) {
    const [px, py] = P[i], [qx, qy] = P[i - 1], a = Math.atan2(py - qy, px - qx), l = (.30 - .013 * i) * h * (.18 + .82 * k);
    if (l < .04) continue;
    [-1, 1].forEach(d => VGpet(px + l * .52 * Math.cos(a + d * 1.25), py + l * .52 * Math.sin(a + d * 1.25), l, l * .40, a + d * 1.25, c, al));
  }
  return P;
};

/* a cone: (x, y) its base, h its height; ouvert = the scales open */
const VGcone = (x, y, h, al = 1, ouvert = 0, c = '#7d5230') => {
  if (al < .02) return; const w = h * .33;
  VGovale(x, y + h / 2, w * (1 + .2 * ouvert), h / 2, c, al);
  for (let r = 0; r < 6; r++) for (const d of [-1, 1]) {
    const yy = y + h * (.10 + r * .16);
    D.ligne([[x, yy], [x + d * w * (.85 + .55 * ouvert), yy + h * (.055 - .075 * ouvert)]], sombre(c, .2), h * .065, al * .9);
  }
};

/* a flower seen from the front */
const VGfleur = (x, y, r, c = '#f3cc2e', al = 1, n = 8, coeur = '#c98a1a', t = 0) => {
  if (al < .02) return;
  for (let i = 0; i < n; i++) { const a = i / n * 6.283 + .08 * Math.sin(t * .8 + x); VGpet(x + r * .60 * Math.cos(a), y + r * .60 * Math.sin(a), r * 1.05, r * .52, a, c, al); }
  D.ball(coeur, x, y, r * .32, al);
};

/* a stem with pairs of leaves, and a flower on top if c is given */
const VGtige = (x, y, h, t, al = 1, o = {}) => {
  if (al < .02) return; const w = o.w || .13, n = o.n ?? 3, pen = .10 * Math.sin(t * .6 + x);
  D.ligne([[x, y], [x + pen * h * .3, y + h]], o.ct || '#3c7f33', w, al);
  for (let i = 0; i < n; i++) { const u = (i + 1) / (n + .6), yy = y + h * u, l = h * (.34 - .05 * i); [-1, 1].forEach(d => VGpet(x + d * l * .5, yy + .04 * h, l, l * .45, d > 0 ? .20 : Math.PI - .20, o.c || VGVERT, al)); }
  if (o.fleur) VGfleur(x + pen * h * .3, y + h + h * .10, h * .18, o.fleur, al, o.petales || 8, o.coeur, t);
};

/* a cut stem: xylem on the left (water going up), phloem on the right (sugar going down) */
const VGvaisseau = (x, y, w, h, t, al = 1, k = 1) => {
  if (al < .02) return;
  D.plaque(x, y, w, h, '#e9ddc4', al, .22);
  D.ligne([[x - w / 2 + .1, y + h / 2 - .1], [x + w / 2 - .1, y + h / 2 - .1]], '#cdbb9a', .06, al * .6);
  const col = (cx, c2) => { D.plaque(cx, y, w * .22, h * .88, c2, al * .95, .14); };
  col(x - w * .22, '#cfe4f2'); col(x + w * .22, '#dcefd4');
  for (let i = 0; i < 6; i++) {
    const u = mod(t * .33 + i / 6, 1);
    D.ball_([x - w * .22 + (i % 2 ? .1 : -.1), y - h * .42 + u * h * .84], .10, '#2a6fb0', al * k * Math.sin(u * 3.14) * 1.1);
    D.ball_([x + w * .22 + (i % 2 ? .1 : -.1), y + h * .42 - u * h * .84], .10, '#3f8a3a', al * k * Math.sin(u * 3.14) * 1.1);
  }
};

/* a stoma seen from above: two guard cells and the pore between them */
const VGstomate = (x, y, s, k, al = 1) => {
  if (al < .02) return;
  [-1, 1].forEach(d => D.ligne(VGcercle(x + d * s * (.20 + .16 * k), y, s * .19, s * .50, 24), '#3f8a3a', s * .06, al, { ferme: 1, plein: '#7cbb62' }));
  VGovale(x, y, s * .15 * k, s * .42 * k, '#2b4428', al);
};

/* a maple key, turning as it falls */
const VGsamare = (x, y, s, rot, al = 1) => {
  if (al < .02) return;
  D.tourne(x, y, rot, () => {
    [-1, 1].forEach(d => {
      Nat.feuille(x + d * s * .62, y + s * .10, s * 1.15, s * .40, d > 0 ? .22 : Math.PI - .22, { c: '#cbb272', al });
      D.ball('#8a6a46', x + d * s * .14, y, s * .15, al);
    });
  });
};

function creerFilm({ at, SC, _, LG }) {
  const K = (s, M) => { const o = { s: at(s, 0, 0) }; M.forEach((m, i) => m.split(' ').forEach(x => { o[x] = at(s, i, x); })); return o; };
  const a = K(0, ['algue eau', 'dessecher cuticule', 'stomates gaz', 'tenir porter', 'especes cinq']),
    b = K(1, ['sansvaisseaux petites', 'toute surface', 'rhizoides accrochent', 'spermato nagent', 'vingtcinq especes1']),
    c = K(2, ['vaisseaux xyleme', 'phloeme nourriture', 'spores dessous', 'crosses printemps', 'bouillir quinze']),
    d = K(3, ['graine nue', 'cones deux', 'pollen vent', 'aiguilles cuticule', 'deuxans graine2']),
    e = K(4, ['fleur pollinisation', 'nectar insectes', 'fruit protege', 'vent animaux', 'troiscent especes3']),
    f = K(5, ['spores graines', 'vaisseaux2 non', 'nue fruit', 'quatre groupes', 'cle terrain']),
    g = K(6, ['nourriture base', 'oxygene carbone', 'bois papier', 'cueillir regles', 'ontario erable']),
    z = K('bilan', ['mousses2', 'fougeres2', 'coniferes2', 'fleurs2']);
  const OR = { bg: '#ffecc2', fg: '#6d4800' }, BL = { bg: '#dbe6fb', fg: '#1f3f9e' }, VE = { bg: '#d9efdf', fg: '#1d5c33' }, VI = { bg: '#e8dffa', fg: '#4a2a94' }, RO = { bg: '#f8ddd8', fg: '#8f1f1b' }, BR = { bg: '#efe2cf', fg: '#6b4421' };
  const pil = (s, x, y, al = 1, o = {}) => D.pill(s, x, y, { al, size: .52, ...o }), nom = (s, x, y, v, al = 1, o = {}) => D.nom(s, x, y, v, { al, size: .48, ...o });
  const pale = (al = 1) => Nat.bande(D.bords.h + .5, D.bords.b - .5, ['#f4f6ec', '#e6ead6'], al);

  return {
    /* leaving the water */
    0(t) {
      const v = D.v, sol = v ? -2.4 : -1.2, kB = ez(seg(t, a.cuticule - 1.0, a.cuticule - .1)), kA = 1 - kB;
      Nat.fond('VGrive', () => {
        Nat.bande(D.bords.h + .5, sol, ['#dceaf3', '#eef5ee']);
        Nat.terre(sol, D.bords.b - .5, { l: D.bords.l - .5, r: D.bords.r + .5 });
      });
      if (kA > .02) D.groupe(kA, () => {
        const ex = v ? -2.6 : -6.4;
        Nat.eau(sol + (v ? 1.6 : 2.0), sol - (v ? .4 : .5), t, { l: D.bords.l - .5, r: ex + (v ? 2.2 : 3.0), c: ['#9fcfe4', '#cfe7f0'], n: 10 });
        Bio.img('ulve', ex, sol + (v ? .6 : .8), v ? 2.6 : 3.6, { al: .95, flotte: 1 });
        Bio.img('chara', ex + (v ? 1.6 : 2.2), sol + (v ? .5 : .7), v ? 1.6 : 2.2, { al: show(t, a.s) * .9 });
        pil(_('dans l’eau, tout est plus simple', 'in the water, everything is easier'), v ? 0 : -6.4, v ? 4.8 : 3.3, show(t, a.algue - .1), { ...BL, size: v ? .42 : .52 });
        const kt = show(t, a.eau - .2), tx = v ? 2.2 : 6.0;
        VGtige(tx, sol, v ? 2.2 : 3.0, t, kt, { fleur: 0, n: 3 });
        if (kt > .02) for (let i = 0; i < 7; i++) { const u = mod(t * .4 + i * .14, 1); D.ball_([tx + (hasard(i) - .5) * 1.4, sol + (v ? 2.4 : 3.2) + u * 1.6], .09, '#9cc8e0', kt * (1 - u) * .8); }
        pil(_(v ? 'sur terre, le soleil|sèche tout' : 'sur la terre ferme, le soleil et le vent sèchent tout', v ? 'on land, the sun|dries everything' : 'on dry land, the sun and the wind dry everything out'), v ? 0 : 6.0, v ? -4.4 : -3.2, show(t, a.dessecher - .1), { ...RO, size: v ? .40 : .48 });
      });
      if (kB > .02) D.groupe(kB, () => {
        pale();
        const lx = v ? 0 : -4.2, ly = v ? 1.8 : .2, r = v ? 2.9 : 3.4;
        D.loupe(null, lx, ly, r, 1, () => {
          Nat.bande(r, -r, ['#f0f7ec', '#dcebd6']);
          D.plaque(0, -r * .25, r * 2.2, r * .9, '#9fcf86', 1, .1);
          D.plaque(0, r * .34, r * 2.2, r * .26, '#f2e7b8', 1, .06);
          const ko = .25 + .75 * cl(seg(t, a.stomates - .2, a.gaz + 1.2));
          VGstomate(-r * .45, r * .30, r * .9, ko);
          VGstomate(r * .5, r * .30, r * .9, ko * .8);
          for (let i = 0; i < 5; i++) { const u = mod(t * .4 + i * .2, 1); D.ball_([-r * .45 + (hasard(i) - .5) * .5, r * .34 + u * r * .6], .09, '#8fb8d8', ko * (1 - u) * show(t, a.gaz - .2)); D.ball_([r * .5 + (hasard(i + 3) - .5) * .5, r * .9 - u * r * .55], .09, '#b9a06a', ko * (1 - u) * show(t, a.gaz - .2)); }
        }, { bg: '#f0f7ec' });
        nom(_('la cuticule : une cire qui garde l’eau', 'the cuticle: a wax that keeps the water in'), lx + (v ? 0 : 4.8), ly + (v ? 3.2 : 1.8), [lx + r * .3, ly + r * .34], show(t, a.cuticule - .1), { ...OR, size: v ? .38 : .48 });
        nom(_(v ? 'les stomates|s’ouvrent et se ferment' : 'les stomates s’ouvrent pour laisser entrer le gaz', v ? 'the stomata|open and close' : 'the stomata open to let the gas in'), lx + (v ? 0 : 4.8), ly - (v ? 3.4 : 1.6), [lx + r * .5, ly + r * .30], show(t, a.stomates - .1), { ...VE, size: v ? .38 : .48 });
        const kq = show(t, a.tenir - .1);
        if (kq > .02) {
          const qx = v ? 0 : 6.4, qy = v ? -5.0 : -3.4;
          pil(_(v ? 'se tenir droit, porter l’eau' : 'il faut aussi se tenir droit et porter l’eau vers le haut', v ? 'stand up, carry the water' : 'it must also stand up and carry the water upwards'), v ? 0 : 0, qy, kq, { ...BR, size: v ? .40 : .48 });
        }
        pil(_(v ? 'plus de 300 000 espèces' : 'plus de 300 000 espèces, depuis 500 millions d’années', v ? 'more than 300,000 species' : 'more than 300,000 species, for 500 million years'), 0, v ? -3.4 : 3.4, show(t, a.especes - .1), { ...VI, size: v ? .40 : .5 });
      });
    },

    /* mosses */
    1(t) {
      const v = D.v, sol = v ? -1.4 : -2.0, kB = ez(seg(t, b.spermato - .9, b.spermato - .1)), kA = 1 - kB;
      Nat.fond('VGmousse', () => { Nat.bande(D.bords.h + .5, sol, ['#e4efe2', '#f1f6ee']); Nat.terre(sol, D.bords.b - .5); });
      if (kA > .02) D.groupe(kA, () => {
        const mx = v ? -1.6 : -6.6;
        D.plaque(mx, sol + (v ? .3 : .4), v ? 4.0 : 5.4, v ? .9 : 1.2, '#9aa0a6', 1, .2);
        VGmousse(mx, sol + (v ? .7 : .9), v ? 3.2 : 4.4, v ? 1.0 : 1.3, t, { k: show(t, b.s) });
        Bio.photo('polytric', v ? 1.9 : 5.6, v ? 2.4 : 1.4, v ? 3.4 : 4.6, v ? 2.4 : 3.4, { al: show(t, b.petites - .2), r: .25 });
        Bio.img('sphaigne', v ? -2.0 : -1.2, v ? 3.0 : 2.0, v ? 2.4 : 3.4, { al: show(t, b.toute - .3) * .95 });
        pil(_(v ? 'pas de vaisseaux :|elles restent petites' : 'pas de vaisseaux : elles restent petites', v ? 'no vessels:|they stay small' : 'no vessels: they stay small'), v ? 0 : -6.6, v ? 5.2 : 3.4, show(t, b.sansvaisseaux - .1), { ...BR, size: v ? .42 : .52 });
        const kl = show(t, b.toute - .1), lx = v ? 1.4 : 2.0, ly = v ? -3.2 : -2.0, r = v ? 1.9 : 2.2;
        if (kl > .02) D.loupe(null, lx, ly, r * pop(kl), kl, () => {
          Nat.bande(r, -r, ['#f3f8ef', '#e2efdc']);
          for (let i = 0; i < 3; i++) Nat.feuille(-r * .4 + i * r * .42, r * .1 - i * r * .18, r * .9, r * .36, .25 + i * .3, { c: '#57a34a' });
          for (let i = 0; i < 7; i++) { const u = mod(t * .45 + i * .14, 1); D.ball_([-r * .7 + i * r * .22, r * .8 - u * r * .9], .10, '#6fb0d8', (1 - u) * .9); }
        }, { bg: '#f3f8ef' });
        nom(_(v ? 'l’eau entre|par toute la surface' : 'l’eau entre par toute la surface', v ? 'water comes in|over the whole surface' : 'water comes in over the whole surface'), lx - (v ? 2.4 : 4.4), ly + (v ? 2.4 : 1.4), [lx, ly], kl, { ...BL, size: v ? .38 : .46 });
        const kr = show(t, b.rhizoides - .1);
        if (kr > .02) { for (let i = 0; i < 7; i++) { const bx = mx + (i / 6 - .5) * (v ? 2.6 : 3.6); D.ligne([[bx, sol + (v ? .7 : .9)], [bx + (hasard(i) - .5) * .5, sol - (v ? .3 : .4)]], '#b08f5e', .06, kr); } }
        pil(_(v ? 'les rhizoïdes accrochent,|ils ne boivent pas' : 'les rhizoïdes l’accrochent au sol, ils ne boivent presque pas', v ? 'rhizoids hold on,|they do not drink' : 'rhizoids hold it to the ground, they hardly drink'), v ? 0 : -1.0, v ? -5.4 : -3.4, kr, { ...OR, size: v ? .38 : .46 });
      });
      if (kB > .02) D.groupe(kB, () => {
        pale();
        const y0 = v ? 0 : -.4, x1 = v ? -2.2 : -5.6, x2 = v ? 2.2 : 5.6;
        D.plaque(v ? 0 : 0, y0 - (v ? .9 : 1.0), v ? 9.8 : 15.0, v ? .5 : .6, '#bfe0ee', .9, .2);
        VGmousse(x1, y0 - (v ? .7 : .8), v ? 2.0 : 2.6, v ? .9 : 1.2, t, { k: 1 });
        VGmousse(x2, y0 - (v ? .7 : .8), v ? 2.0 : 2.6, v ? .9 : 1.2, t, { k: 0 });
        const kn = ez(seg(t, b.nagent - .6, b.nagent + 1.6));
        for (let i = 0; i < 4; i++) {
          const u = cl(kn * 1.3 - i * .1), xx = L(x1 + .4, x2 - .4, u), yy = y0 - (v ? .9 : 1.0) + .12 * Math.sin(t * 6 + i * 2);
          if (u > .01 && u < .999) { D.ball('#d94f9a', xx, yy, .13, .95); D.ligne([[xx - .34, yy + .05 * Math.sin(t * 9 + i)], [xx - .12, yy]], '#d94f9a', .05, .85); }
        }
        pil(_(v ? 'les spermatozoïdes|nagent dans un film d’eau' : 'les spermatozoïdes nagent : il faut un film d’eau', v ? 'the sperm swim|in a film of water' : 'the sperm swim: a film of water is needed'), v ? 0 : 0, v ? 3.4 : 2.4, show(t, b.spermato - .1), { ...RO, size: v ? .40 : .5 });
        Bio.img('marchantia', v ? -2.4 : -6.8, v ? -3.2 : -2.4, v ? 2.6 : 3.6, { al: show(t, b.vingtcinq - .3) * .95 });
        pil(_('plus de 25 000 espèces de mousses et d’hépatiques', 'more than 25,000 species of mosses and liverworts'), v ? 0 : 2.0, v ? -5.2 : -3.4, show(t, b.vingtcinq - .1), { ...VI, size: v ? .40 : .5 });
      });
    },

    /* ferns */
    2(t) {
      const v = D.v, sol = v ? -2.0 : -2.6, kB = ez(seg(t, c.crosses - .9, c.crosses - .1)), kA = 1 - kB;
      Nat.fond('VGfougere', () => { Nat.bande(D.bords.h + .5, sol, ['#e2eee0', '#eff5ec']); Nat.terre(sol, D.bords.b - .5); });
      if (kA > .02) D.groupe(kA, () => {
        const fx = v ? -1.4 : -6.4, h = v ? 3.0 : 4.0, ko = ez(seg(t, c.s, c.xyleme + 1.0));
        for (let i = 0; i < 5; i++) VGfronde(fx, sol + .1, h * (.8 + .16 * hasard(i * 3)), -.3 + i * .72 - 1.2, ko, .97);
        Bio.photo('fougere', v ? 2.0 : 6.2, v ? 2.6 : 2.4, v ? 3.4 : 4.6, v ? 2.4 : 3.2, { al: show(t, c.vaisseaux - .2), r: .25 });
        const kv = show(t, c.xyleme - .1), vx = v ? -2.6 : 1.6, vy = v ? -2.9 : -2.2;
        if (kv > .02) {
          VGvaisseau(vx, vy, v ? 1.3 : 1.6, v ? 2.2 : 2.6, t, kv, kv);
          nom(_(v ? 'l’eau monte' : 'l’eau monte : le xylème', v ? 'water goes up' : 'water goes up: the xylem'), v ? -1.0 : -3.0, v ? -.5 : -1.2, [vx - (v ? .3 : .35), vy], kv, { ...BL, size: v ? .36 : .46 });
          nom(_(v ? 'le sucre descend' : 'le sucre descend : le phloème', v ? 'sugar goes down' : 'sugar goes down: the phloem'), v ? 1.4 : -3.0, v ? -1.7 : -3.6, [vx + (v ? .3 : .35), vy], show(t, c.phloeme - .1), { ...VE, size: v ? .36 : .46 });
        }
        pil(_(v ? 'des vaisseaux :|elles montent plus haut' : 'des vaisseaux : elles peuvent monter bien plus haut', v ? 'vessels:|they can grow taller' : 'vessels: they can grow far taller'), v ? 0 : -6.4, v ? 5.2 : 3.4, show(t, c.vaisseaux - .1), { ...BR, size: v ? .42 : .52 });
        const ks = show(t, c.spores - .1);
        if (ks > .02) {
          const px = v ? 2.0 : 7.0, py = v ? -3.7 : -2.0, r = v ? 1.5 : 2.2;
          D.loupe(null, px, py, r * pop(ks), ks, () => {
            Nat.bande(r, -r, ['#f4f8ef', '#e3eedc']);
            Nat.feuille(0, r * .2, r * 1.9, r * .8, 0, { c: '#4f9440' });
            for (let i = 0; i < 10; i++) D.ball('#8a5a2e', -r * .7 + (i % 5) * r * .35, r * (i < 5 ? .38 : .02), r * .12, .95);
            for (let i = 0; i < 6; i++) { const u = mod(t * .5 + i * .17, 1); D.ball_([-r * .5 + i * r * .2 + u * .4, r * .1 - u * r * .9], .07, '#8a6a46', (1 - u) * .9); }
          }, { bg: '#f4f8ef' });
          nom(_(v ? 'les spores sont dessous' : 'les spores sont sous la feuille', v ? 'the spores are underneath' : 'the spores are under the leaf'), v ? -1.4 : 7.0, v ? -5.4 : .4, [px, py], ks, { ...OR, size: v ? .38 : .46 });
        }
      });
      if (kB > .02) D.groupe(kB, () => {
        pale();
        const cx = v ? 0 : -5.4, cy = v ? 2.2 : .4;
        Bio.photo('crosse', cx, cy, v ? 4.6 : 5.6, v ? 3.4 : 4.4, { al: show(t, c.crosses - .2), r: .25 });
        Bio.img('osmonde', v ? 1.8 : 4.0, v ? -2.6 : -1.6, v ? 2.8 : 4.0, { al: show(t, c.printemps - .3) * .95 });
        VGfronde(v ? -2.4 : 1.4, v ? -3.6 : -2.6, v ? 2.0 : 2.6, -.9, ez(seg(t, c.printemps - .2, c.bouillir + 1.0)), .95);
        pil(_(v ? 'au printemps : les crosses' : 'au printemps, les jeunes feuilles sont enroulées : les crosses', v ? 'in spring: fiddleheads' : 'in spring the young leaves are coiled: fiddleheads'), v ? 0 : -5.4, v ? 5.2 : 3.4, show(t, c.crosses - .1), { ...VE, size: v ? .42 : .5 });
        pil(_(v ? 'à faire bouillir|15 minutes' : 'à faire bouillir 15 minutes, et on jette l’eau', v ? 'boil them|for 15 minutes' : 'boil them for 15 minutes, and throw the water away'), v ? 0 : 5.6, v ? -5.2 : 1.6, show(t, c.bouillir - .1), { ...RO, size: v ? .40 : .48 });
      });
    },

    /* conifers */
    3(t) {
      const v = D.v, sol = v ? -1.6 : -2.4, kB = ez(seg(t, d.aiguilles - .9, d.aiguilles - .1)), kA = 1 - kB;
      Nat.fond('VGconif', () => {
        Nat.bande(D.bords.h + .5, sol, ['#dceaf4', '#eef4f6']); Nat.collines(sol + .5, .9, '#9fb886', 3); Nat.terre(sol, D.bords.b - .5);
      });
      if (kA > .02) D.groupe(kA, () => {
        for (let i = 0; i < (v ? 5 : 9); i++) { const x = (v ? -4.4 : -11) + i * (v ? 2.2 : 2.6); Nat.arbre(i % 2 ? 'epinette' : 'pin', x, sol, (v ? 2.4 : 3.2) * (.85 + .3 * hasard(i)), { al: .95 }); }
        const kc = show(t, d.graine - .1), lx = v ? 0 : -4.0, ly = v ? 2.0 : .4, r = v ? 2.6 : 3.0;
        if (kc > .02) D.loupe(null, lx, ly, r * pop(kc), kc, () => {
          Nat.bande(r, -r, ['#f6f1e6', '#e9dfcc']);
          D.plaque(0, -r * .25, r * 1.7, r * .36, '#9a6c3e', 1, .14);
          VGovale(-r * .35, r * .05, r * .26, r * .18, '#d8c38a', 1, .2);
          VGovale(r * .35, r * .05, r * .26, r * .18, '#d8c38a', 1, -.2);
          D.big(_('graine', 'seed'), 0, r * .55, r * .22, 1, { c: '#6b4421', w: 700 });
        }, { bg: '#f6f1e6' });
        nom(_(v ? 'la graine est nue,|posée sur l’écaille' : 'la graine est nue, posée sur l’écaille du cône', v ? 'the seed is naked,|on the scale' : 'the seed is naked, sitting on the scale of the cone'), lx + (v ? 0 : 4.6), ly - (v ? 3.4 : 1.8), [lx, ly - r * .2], kc, { ...BR, size: v ? .38 : .48 });
        const kk = show(t, d.cones - .1);
        VGcone(v ? -2.6 : -8.2, sol + (v ? 1.2 : 1.6), v ? 1.3 : 1.7, kk, 0);
        VGcone(v ? 2.4 : 7.4, sol + (v ? 1.6 : 2.2), v ? 1.9 : 2.5, kk, ez(seg(t, d.deuxans - .4, d.graine2 + .8)) * .9, '#6d4728');
        if (kk > .02) { pil(_('un petit cône mâle', 'a small male cone'), v ? -2.6 : -8.2, sol + (v ? 2.4 : 3.2), kk, { ...OR, size: v ? .36 : .44 }); pil(_('un gros cône femelle', 'a big female cone'), v ? 2.4 : 7.4, sol + (v ? 3.2 : 4.2), kk, { ...VI, size: v ? .36 : .44 }); }
        const kp = show(t, d.pollen - .2);
        if (kp > .02) for (let i = 0; i < 26; i++) { const u = mod(t * .3 + i * .038, 1); D.ball_([(v ? -2.6 : -8.2) + u * (v ? 5.0 : 15.6) + (hasard(i) - .5) * .8, sol + (v ? 1.6 : 2.2) + Math.sin(u * 3.1 + i) * (v ? .9 : 1.2)], .09, '#e3c75a', kp * Math.sin(u * 3.14) * .95); }
        pil(_(v ? 'le pollen part au vent' : 'au printemps, le pollen jaune part au vent', v ? 'the pollen goes on the wind' : 'in spring, the yellow pollen goes off on the wind'), v ? 0 : 0, v ? -4.6 : -3.3, show(t, d.pollen - .1), { ...BL, size: v ? .40 : .5 });
      });
      if (kB > .02) D.groupe(kB, () => {
        pale();
        const lx = v ? 0 : -4.6, ly = v ? 1.8 : .2, r = v ? 2.7 : 3.2;
        D.loupe(null, lx, ly, r, 1, () => {
          Nat.bande(r, -r, ['#f1f6ec', '#dfeada']);
          for (const dd of [-1, 1]) {
            D.ligne(VGcercle(0, dd * r * .3, r * .95, r * .22, 28), '#2f6e33', r * .05, 1, { ferme: 1, plein: '#3f8a3a' });
            D.ligne([[-r * .9, dd * r * .5], [r * .9, dd * r * .5]], '#f3efd8', r * .09, .9);
          }
          D.big(_('cuticule épaisse', 'thick cuticle'), 0, r * .72, r * .17, 1, { c: '#6d4800', w: 700 });
        }, { bg: '#f1f6ec' });
        nom(_(v ? 'des aiguilles :|peu de surface, peu d’eau perdue' : 'une aiguille perd peu d’eau : peu de surface', v ? 'needles:|little surface, little water lost' : 'a needle loses little water: little surface'), lx + (v ? 0 : 5.0), ly - (v ? 3.4 : 1.8), [lx, ly], show(t, d.aiguilles - .1), { ...VE, size: v ? .36 : .46 });
        Bio.img('if_canada', v ? 2.2 : 6.6, v ? -3.4 : -1.8, v ? 2.6 : 3.6, { al: show(t, d.deuxans - .3) * .95 });
        pil(_(v ? 'du pollen à la graine :|jusqu’à deux ans' : 'du pollen à la graine mûre : jusqu’à deux ans', v ? 'pollen to seed:|up to two years' : 'from pollen to ripe seed: up to two years'), v ? 0 : 0, v ? 5.2 : 3.4, show(t, d.deuxans - .1), { ...OR, size: v ? .40 : .5 });
      });
    },

    /* flowering plants */
    4(t) {
      const v = D.v, sol = v ? -2.2 : -2.8, kB = ez(seg(t, e.fruit - .9, e.fruit - .1)), kA = 1 - kB;
      Nat.fond('VGpre', () => {
        Nat.bande(D.bords.h + .5, sol, ['#dfeef4', '#f0f6ec']); Nat.collines(sol + .6, 1.0, '#a9c98c', 3); Nat.sol(sol, ['#8fb45a', '#79a048', '#648a3c']);
      });
      if (kA > .02) D.groupe(kA, () => {
        const F = [[-3.0, '#f3cc2e', 8], [-1.0, '#e8718f', 6], [1.2, '#f0f0f0', 10], [3.0, '#c58df0', 7]];
        F.forEach(([x, col, np], i) => VGtige(v ? x * .62 : x * 1.9, sol + .1, (v ? 1.9 : 2.6) * (.85 + .2 * hasard(i * 3)), t, show(t, e.s), { fleur: col, petales: np, n: 2 }));
        Nat.herbe(D.bords.l - .5, D.bords.r + .5, sol + .1, v ? .5 : .6, t, { dense: 1, al: .8 });
        pil(_(v ? 'la fleur sert à|la pollinisation' : 'la fleur sert à une chose : la pollinisation', v ? 'a flower is for|pollination' : 'a flower is for one thing: pollination'), v ? 0 : 0, v ? 5.2 : 3.4, show(t, e.fleur - .1), { ...VI, size: v ? .42 : .52 });
        const kb = show(t, e.nectar - .2);
        if (kb > .02) { const u = mod(t * .22, 1), bx = L(v ? -2.0 : -6.0, v ? 2.0 : 6.0, u), by = sol + (v ? 2.4 : 3.2) + .3 * Math.sin(t * 2.4);
          D.pic('bourdon2', bx, by, v ? 1.0 : 1.4, kb);
          for (let i = 0; i < 5; i++) D.ball_([bx - .3 + hasard(i) * .6, by - .25 + hasard(i + 2) * .4], .07, '#e3c75a', kb * .9);
        }
        Bio.img('bourdon_a', v ? -2.2 : -7.4, v ? -3.4 : -1.8, v ? 2.2 : 3.0, { al: show(t, e.insectes - .3) * .95 });
        pil(_(v ? 'du nectar contre|un service de livraison' : 'du nectar contre un service de livraison', v ? 'nectar for|a delivery service' : 'nectar in exchange for a delivery service'), v ? 0 : 2.6, v ? -4.8 : -3.3, show(t, e.nectar - .1), { ...OR, size: v ? .40 : .5 });
      });
      if (kB > .02) D.groupe(kB, () => {
        pale();
        const fx = v ? -1.8 : -6.6, fy = v ? 2.0 : 1.0;
        Bio.photo('erable2', fx, fy, v ? 3.6 : 4.4, v ? 2.6 : 3.2, { al: show(t, e.fruit - .2), r: .25 });
        for (let i = 0; i < 3; i++) { const u = mod(t * .28 + i * .33, 1), sx = (v ? 1.6 : 5.0) + (i - 1) * (v ? 1.0 : 1.6); VGsamare(sx, (v ? 4.0 : 3.2) - u * (v ? 7.0 : 6.0), v ? .55 : .7, u * 9 + i, show(t, e.vent - .2) * (1 - .2 * u)); }
        Bio.img('pissenlit_g', v ? -2.2 : -1.6, v ? -3.2 : -2.0, v ? 2.4 : 3.2, { al: show(t, e.vent - .4) * .95 });
        D.pic('chevreuil2', v ? 2.0 : 7.0, v ? -3.0 : -1.8, v ? 3.0 : 4.4, show(t, e.animaux - .3) * .95);
        pil(_(v ? 'le fruit protège|et fait voyager la graine' : 'le fruit protège la graine et la fait voyager', v ? 'the fruit protects|and moves the seed' : 'the fruit protects the seed and makes it travel'), v ? 0 : -6.6, v ? 5.2 : 3.4, show(t, e.fruit - .1), { ...VE, size: v ? .40 : .5 });
        pil(_(v ? 'au vent, ou dans|le ventre d’un animal' : 'au vent, à l’eau, ou dans le ventre d’un animal', v ? 'on the wind, or in|an animal’s belly' : 'on the wind, in the water, or inside an animal'), v ? 0 : 2.0, v ? -5.2 : -3.3, show(t, e.vent - .1), { ...BL, size: v ? .40 : .48 });
        pil(_('plus de 300 000 espèces de plantes à fleurs', 'more than 300,000 species of flowering plants'), v ? 0 : 5.6, v ? 3.4 : 1.8, show(t, e.troiscent - .1), { ...VI, size: v ? .38 : .46 });
      });
    },

    /* telling the four groups apart */
    5(t) {
      const v = D.v; pale();
      const kq = show(t, f.spores - .2), kv = show(t, f.vaisseaux2 - .2), kn = show(t, f.nue - .2);
      const N = [[_('les mousses', 'mosses'), _('spores, sans vaisseaux', 'spores, no vessels'), VE, kv],
        [_('les fougères', 'ferns'), _('spores, avec vaisseaux', 'spores, with vessels'), VE, kv],
        [_('les conifères', 'conifers'), _('graine nue, sur un cône', 'naked seed, on a cone'), OR, kn],
        [_('les plantes à fleurs', 'flowering plants'), _('graine dans un fruit', 'seed inside a fruit'), VI, kn]];
      const tuile = (i, x, y, w, h, s2) => {
        const k = N[i][3]; if (k < .02) return;
        D.groupe(k, () => {
          D.plaque(x, y, w, h, '#ffffff', .9, .2);
          const by = y - h * .5 + (v ? 1.5 : 1.3);
          if (i === 0) VGmousse(x, by, w * .5, s2 * .45, t, { k: 1 });
          if (i === 1) for (let j = 0; j < 3; j++) VGfronde(x, by - s2 * .18, s2 * (.78 + .12 * hasard(j * 3)), 2.25 - j * .68, 1, 1);
          if (i === 2) { Nat.arbre('epinette', x, by, s2 * 1.0); VGcone(x + s2 * .45, by + s2 * .2, s2 * .32, 1, .2); }
          if (i === 3) VGtige(x, by, s2 * .78, t, 1, { fleur: '#f3cc2e', n: 2 });
          D.pill(N[i][0] + '|' + N[i][1], x, y - h * .5 + (v ? .55 : .5), { al: 1, ...N[i][2], size: v ? .34 : .40, w: w - .3 });
        });
      };
      if (v) {
        pil(_('des spores, ou des graines?', 'spores, or seeds?'), 0, 6.2, kq, { ...VI, size: .46 });
        pil(_('des vaisseaux? une graine nue?', 'vessels? a naked seed?'), 0, 4.5, Math.max(kv, kn), { ...BL, size: .38 });
        [[0, -2.7, 1.3], [1, 2.7, 1.3], [2, -2.7, -2.5], [3, 2.7, -2.5]].forEach(([i, x, y]) => tuile(i, x, y, 5.2, 3.3, 1.5));
        pil(_('deux questions, quatre groupes', 'two questions, four groups'), 0, -5.4, show(t, f.cle - .1), { ...BR, size: .40 });
      } else {
        const hy = 3.4, gx = [-8.4, -2.8, 2.8, 8.4];
        pil(_('des spores, ou des graines?', 'spores, or seeds?'), 0, hy, kq, { ...VI, size: .56 });
        const bras = (x0, y0, x1, y1, al) => D.ligne([[x0, y0], [x0, (y0 + y1) / 2], [x1, (y0 + y1) / 2], [x1, y1]], '#9aa0a6', .07, al);
        bras(0, hy - .5, (gx[0] + gx[1]) / 2, 2.4, kq); bras(0, hy - .5, (gx[2] + gx[3]) / 2, 2.4, kq);
        pil(_('des spores', 'spores'), (gx[0] + gx[1]) / 2, 2.1, kq, { ...VE, size: .46 });
        pil(_('des graines', 'seeds'), (gx[2] + gx[3]) / 2, 2.1, kq, { ...OR, size: .46 });
        pil(_('des vaisseaux?', 'vessels?'), (gx[0] + gx[1]) / 2, 1.1, kv, { ...BL, size: .42 });
        pil(_('la graine est-elle nue?', 'is the seed naked?'), (gx[2] + gx[3]) / 2, 1.1, kn, { ...BL, size: .42 });
        gx.forEach((x, i) => { if (N[i][3] > .02) bras(i < 2 ? (gx[0] + gx[1]) / 2 : (gx[2] + gx[3]) / 2, .7, x, .2, N[i][3]); });
        [[0, gx[0]], [1, gx[1]], [2, gx[2]], [3, gx[3]]].forEach(([i, x]) => tuile(i, x, -1.4, 5.0, 3.6, 1.6));
        pil(_('deux questions, quatre groupes', 'two questions, four groups'), 0, -3.9, show(t, f.cle - .1), { ...BR, size: .46 });
      }
    },

    /* why plants matter */
    6(t) {
      const v = D.v, kB = ez(seg(t, g.cueillir - .9, g.cueillir - .1)), kA = 1 - kB;
      if (kA > .02) D.groupe(kA, () => {
        pale();
        const y = v ? 2.6 : 1.4, X = v ? [-2.4, 0, 2.4] : [-6.6, 0, 6.6];
        VGtige(X[0], y - (v ? 1.2 : 1.4), v ? 1.5 : 2.0, t, show(t, g.s), { fleur: '#f3cc2e', n: 2 });
        D.pic('lievre1', X[1], y - (v ? .5 : .5), v ? 1.8 : 2.6, show(t, g.nourriture - .2) * .97);
        D.pic('lynx1', X[2], y - (v ? .4 : .4), v ? 2.4 : 3.4, show(t, g.base - .2) * .97);
        [0, 1].forEach(i => { const k = show(t, i ? g.base - .3 : g.nourriture - .3); if (k > .02) D.arrow(X[i] + (v ? .8 : 2.0), y - (v ? .6 : .6), X[i + 1] - (v ? .8 : 2.0), y - (v ? .6 : .6), k, '#6b7a56', .09); });
        pil(_(v ? 'presque toute la nourriture|part d’un végétal' : 'presque toute la nourriture du monde part d’un végétal', v ? 'almost all food|starts with a plant' : 'almost all the food in the world starts with a plant'), v ? 0 : 0, v ? 5.2 : 3.4, show(t, g.nourriture - .1), { ...VE, size: v ? .40 : .5 });
        const ko = show(t, g.oxygene - .2);
        if (ko > .02) for (let i = 0; i < 9; i++) { const u = mod(t * .35 + i * .11, 1); D.ball_([X[0] + (hasard(i) - .5) * 1.6, y + (v ? .4 : .6) + u * (v ? 2.0 : 2.4)], .10, '#8fc8dd', ko * (1 - u) * .9); }
        pil(_(v ? 'elles rendent l’oxygène|et gardent le carbone' : 'elles rendent l’oxygène et gardent le carbone', v ? 'they give oxygen|and hold carbon' : 'they give back the oxygen and hold the carbon'), v ? 0 : -6.0, v ? -3.6 : -2.4, show(t, g.oxygene - .1), { ...BL, size: v ? .38 : .48 });
        const kw = show(t, g.bois - .1);
        if (kw > .02) {
          const wx = v ? 1.8 : 5.4, wy = v ? -3.6 : -2.2;
          const bw = v ? .9 : 1.2, br = v ? .26 : .35;
          D.ligne([[wx - bw, wy], [wx + bw * .75, wy]], VGBOIS, br * 2, kw);
          VGovale(wx + bw * .75, wy, br, br, '#c9a06a', kw);
          for (let r = 1; r <= 2; r++) D.ring(wx + bw * .75, wy, br * (r / 2.6), sombre('#c9a06a', .25), kw * .9, .035);
          const px2 = wx + bw + (v ? 1.0 : 1.4);
          D.plaque(px2, wy, v ? .85 : 1.15, v ? 1.1 : 1.5, '#ffffff', kw, .06);
          for (let i = 0; i < 3; i++) D.ligne([[px2 - (v ? .28 : .38), wy + (v ? .28 : .38) - i * (v ? .28 : .38)], [px2 + (v ? .28 : .38), wy + (v ? .28 : .38) - i * (v ? .28 : .38)]], '#c3cbd2', .035, kw);
          const cx2 = px2 + (v ? 1.0 : 1.4);
          [[0, .18], [-.22, -.06], [.22, -.06]].forEach(([dx, dy]) => VGovale(cx2 + dx * (v ? 1 : 1.35), wy + dy * (v ? 1 : 1.35), v ? .32 : .42, v ? .30 : .40, '#fbfaf5', kw));
          D.ligne([[cx2, wy - (v ? .3 : .4)], [cx2, wy - (v ? .75 : 1.0)]], '#8a7a52', .05, kw);
          pil(_('le bois, le papier, le coton', 'wood, paper, cotton'), wx + (v ? .8 : 1.2), wy - (v ? 1.3 : 1.6), kw, { ...BR, size: v ? .36 : .46 });
        }
      });
      if (kB > .02) D.groupe(kB, () => {
        pale();
        Bio.photo('foret_rouge', v ? 0 : -5.2, v ? 2.4 : .8, v ? 4.8 : 6.4, v ? 3.2 : 4.4, { al: show(t, g.ontario - .2), r: .25 });
        Bio.img('sabot', v ? -2.0 : 4.4, v ? -2.6 : 1.4, v ? 2.2 : 3.0, { al: show(t, g.cueillir - .2) * .95 });
        Bio.img('erable2', v ? 2.0 : 8.4, v ? -2.6 : 1.0, v ? 2.4 : 3.2, { al: show(t, g.erable - .2) * .95 });
        pil(_(v ? 'on ne cueille pas|une plante rare' : 'on ne cueille jamais une plante rare, et on cuit les crosses', v ? 'never pick|a rare plant' : 'never pick a rare plant, and always cook fiddleheads'), v ? 0 : 0, v ? 5.2 : 3.4, show(t, g.cueillir - .1), { ...RO, size: v ? .40 : .48 });
        pil(_(v ? 'en Ontario : l’érable,|le pin blanc, le trille' : 'en Ontario : l’érable à sucre, le pin blanc, le trille blanc', v ? 'in Ontario: the maple,|the white pine, the trillium' : 'in Ontario: the sugar maple, the white pine, the white trillium'), v ? 0 : 0, v ? -5.2 : -3.4, show(t, g.ontario - .1), { ...VE, size: v ? .40 : .48 });
      });
    },

    bilan(t) {
      const v = D.v; pale();
      const T = [[_('les mousses :|pas de vaisseaux', 'mosses:|no vessels'), z.mousses2, VE], [_('les fougères :|des spores', 'ferns:|spores'), z.fougeres2, BL], [_('les conifères :|une graine nue', 'conifers:|a naked seed'), z.coniferes2, OR], [_('les fleurs :|graine dans un fruit', 'flowers:|seed in a fruit'), z.fleurs2, VI]];
      T.forEach(([s, tt, o], i) => {
        const k = ez(seg(t, tt - .7, tt + .4)); if (k < .02) return;
        const x = v ? 0 : -8.4 + i * 5.6, y = v ? 3.9 - i * 2.6 : .6;
        D.groupe(k, () => {
          D.plaque(x, y, v ? 9.6 : 5.0, v ? 2.3 : 4.2, '#ffffff', .92, .24);
          const cx = v ? x - 3.0 : x, cy = v ? y - .9 : y - .9;
          if (i === 0) VGmousse(cx, cy + (v ? .1 : .2), v ? 1.4 : 2.4, v ? .8 : 1.2, t, { k: 1 });
          if (i === 1) for (let j = 0; j < 3; j++) VGfronde(cx, cy - (v ? .22 : .3), (v ? 1.5 : 2.2) * (.80 + .12 * hasard(j * 3)), 2.25 - j * .68, 1, 1);
          if (i === 2) { Nat.arbre('epinette', cx, cy + (v ? .1 : .2), v ? 1.6 : 2.4); VGcone(cx + (v ? .6 : 1.0), cy + (v ? .4 : .6), v ? .5 : .8, 1, .2); }
          if (i === 3) VGtige(cx, cy + (v ? .1 : .2), v ? 1.3 : 1.9, t, 1, { fleur: '#e8718f', n: 2 });
          pil(s, v ? x + 1.6 : x, v ? y : y - 1.5, 1, { ...o, size: v ? .42 : .46, w: v ? 7.0 : 4.6 });
        });
      });
    }
  };
}

const PLANCHES = {
  fleur: d => Bio.avec(d, () => {
    const x = -1.4, y = -2.6, h = 4.2;
    D.ligne([[x, y], [x, y + h]], '#3c7f33', .18, 1);
    for (let i = 0; i < 2; i++) { const yy = y + h * (.3 + i * .26), l = h * .34; [-1, 1].forEach(dd => Nat.feuille(x + dd * l * .5, yy, l, l * .45, dd > 0 ? .2 : Math.PI - .2, { c: VGVERT })); }
    VGfleur(x, y + h + .5, 1.3, '#f3cc2e', 1, 8, '#c98a1a');
    for (let i = 0; i < 9; i++) { const aa = i / 9 * 6.283; D.ligne([[x, y], [x + 1.5 * Math.cos(aa) * (aa > 3.1 ? 1 : .5), y - .4 - 1.1 * Math.abs(Math.sin(aa))]], '#c9a97e', .09, 1); }
    VGsamare(x + 3.2, y + h * .75, .8, .4, 1);
    for (let i = 0; i < 5; i++) D.ball_([x + 2.6 + hasard(i * 3) * 1.6, y + h * .2 + hasard(i * 5) * 1.0], .13, '#8a6a46', .9);
  })
};
