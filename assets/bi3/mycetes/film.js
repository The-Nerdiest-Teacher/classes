/* "Les mycètes": the mushroom is only the fruit, eating outside the body, spores by the billions, yeast and mould in the kitchen, mycorrhizae, lichens, and when it goes wrong. */
Viv.charge('ado'); Nat.charge('erable epinette pin');
Bio.charge('photos/chanterelle photos/armillaire photos/coprin photos/morille photos/pleurote photos/hericium photos/laetiporus photos/trametes photos/trametes_tronc photos/vesse photos/vesse_geante photos/pezize photos/cladonie photos/xanthorie photos/caribou photos/myotis photos/penicillium photos/moisissure photos/conidies photos/amanite2 photos/lucane photos/epinette');

const MYBOIS = '#8a6a46', MYFIL = '#f3ece0', MYCHAIR = '#efe4cf', MYCHAP = '#c0763c', MYVERT = '#2e7d46', MYBLEU = '#2a6fb0', MYOR = '#c98a1a', MYVIO = '#6a3fb8', MYROU = '#b23a2e';

const MYcercle = (x, y, rx, ry, n = 40, rot = 0) => Array.from({ length: n }, (_, i) => {
  const a = i / n * 2 * Math.PI, u = rx * Math.cos(a), v = ry * Math.sin(a);
  return [x + u * Math.cos(rot) - v * Math.sin(rot), y + u * Math.sin(rot) + v * Math.cos(rot)];
});
const MYovale = (x, y, rx, ry, c, al = 1, rot = 0) => { if (al < .02) return; D.ligne(MYcercle(x, y, rx, ry, 32, rot), c, .02, al, { ferme: 1, plein: c }); };

/* a network of hyphae, computed once and kept: cle = a name of your own, (x, y) where it starts, ang its direction, l the length of the first thread, n how many times it splits */
const MYreseaux = new Map();
const MYreseau = (cle, x, y, ang, l, n, s = 1) => {
  let P = MYreseaux.get(cle); if (P) return P;
  P = []; const pousse = (x0, y0, a, ll, d) => {
    const pts = [[x0, y0]]; let xx = x0, yy = y0, aa = a;
    for (let i = 0; i < 5; i++) { aa += (hasard(P.length * 7 + i * 3 + s) - .5) * .55; xx += ll / 5 * Math.cos(aa); yy += ll / 5 * Math.sin(aa); pts.push([xx, yy]); }
    P.push(pts);
    if (d > 0) { pousse(xx, yy, aa + .50 + .35 * hasard(P.length + s), ll * .76, d - 1); pousse(xx, yy, aa - .50 - .35 * hasard(P.length + s + 5), ll * .76, d - 1); }
  };
  pousse(x, y, ang, l, n); MYreseaux.set(cle, P); return P;
};
/* draws the first k of a network (0 to 1) */
const MYfils = (P, k, al = 1, c = MYFIL, w = .07) => {
  if (al < .02) return; const m = P.length * cl(k);
  for (let i = 0; i < P.length; i++) {
    const q = cl(m - i); if (q < .02) break;
    const pts = q > .99 ? P[i] : P[i].slice(0, Math.max(2, Math.ceil(q * P[i].length)));
    D.ligne(pts, c, w * (1 - i / P.length * .45), al);
  }
};
/* a mushroom. (x, y) = the foot, s its height. o: { al, c = cap, points = white dots, pied = how tall the stem is, ouvert } */
const MYchampi = (x, y, s, o = {}) => {
  const al = o.al ?? 1; if (al < .02 || s < .05) return; const c = o.c || MYCHAP, ph = (o.pied ?? 1) * .95 * s, R = .70 * s, H = .46 * s;
  D.ligne([[x, y], [x - .05 * s, y + ph * .55], [x + .01 * s, y + ph]], '#f2e9d6', .20 * s, al);
  const P = []; for (let i = 0; i <= 26; i++) { const a = Math.PI * i / 26; P.push([x - R * Math.cos(a), y + ph + H * Math.sin(a) * (o.ouvert ? .8 : 1)]); }
  if (o.ouvert !== 0) for (let i = -4; i <= 4; i++) D.ligne([[x + i * .14 * s, y + ph + .02 * s], [x + i * .16 * s, y + ph - .10 * s]], '#cdb894', .035 * s, al * .9);
  D.ligne([...P, [x + R, y + ph - .02 * s], [x - R, y + ph - .02 * s]], c, .05 * s, al, { ferme: 1, plein: c });
  D.ligne(P.slice(4, 22).map(([px, py]) => [px, py + .06 * s]), clair(c, .35), .06 * s, al * .5);
  if (o.points) for (let i = 0; i < 6; i++) { const a = Math.PI * (.14 + .72 * i / 5); D.ball('#fdf6e9', x - R * .82 * Math.cos(a), y + ph + H * .78 * Math.sin(a), .07 * s, al * .95); }
};
/* a yeast cell with its bud */
const MYlevure = (x, y, r, al = 1, k = 0, rot = 0) => {
  if (al < .02) return; D.ligne(MYcercle(x, y, r, r * .92), '#c8a76a', r * .22, al, { ferme: 1, plein: '#f3e3bd' });
  MYovale(x - r * .28, y + r * .22, r * .26, r * .20, '#a98a52', al * .8);
  if (k > .03) { const d = r * (.9 + .5 * k), rr = r * .62 * k; D.ligne(MYcercle(x + d * Math.cos(rot), y + d * Math.sin(rot), rr, rr * .92), '#c8a76a', rr * .22, al, { ferme: 1, plein: '#f3e3bd' }); }
};
/* a root going down, with its small laterals */
const MYracine = (x, y, h, al = 1, c = '#c9a97e', w = .22) => {
  if (al < .02) return; const P = []; for (let i = 0; i <= 12; i++) { const u = i / 12; P.push([x + .35 * h * Math.sin(u * 2.1) * u, y - u * h]); }
  D.ligne(P, c, w, al); D.ligne(P, clair(c, .3), w * .4, al * .7);
  for (let i = 2; i < 11; i += 2) { const [px, py] = P[i], s = (i % 4 ? 1 : -1); D.ligne([[px, py], [px + s * h * .22, py - h * .10]], c, w * .5, al); }
  return P;
};

function creerFilm({ at, SC, _, LG }) {
  const K = (s, M) => { const o = { s: at(s, 0, 0) }; M.forEach((m, i) => m.split(' ').forEach(x => { o[x] = at(s, i, x); })); return o; };
  const a = K(0, ['chapeau fruit', 'hyphes mycelium', 'kilometres poignee', 'armillaire acres', 'paroi chitine']),
    b = K(1, ['bouche enzymes', 'digerent absorbe', 'ordre avale', 'saprophyte cellulose', 'empiler azote']),
    c = K(2, ['spores vent', 'lamelles milliards', 'identiques asexuee', 'fusionner sexuee', 'levures bourgeon']),
    d = K(3, ['pain sucre', 'bulles gaz', 'alcool biere', 'bleu penicillium', 'frigo moisissure']),
    e = K(4, ['racines enroulent', 'mycorhize presque', 'sucre echange', 'eau phosphore', 'reseau arbres']),
    f = K(5, ['lichen deux', 'algue abri', 'roche toundra', 'caribou neige', 'millimetres pollution']),
    g = K(6, ['pied peau', 'chauve museau', 'mortalite grotte', 'oubliee poussent', 'penicillium penicilline']),
    z = K('bilan', ['mycelium2 chitine2', 'dehors', 'spores2', 'partenaires']);
  const OR = { bg: '#ffecc2', fg: '#6d4800' }, BL = { bg: '#dbe6fb', fg: '#1f3f9e' }, VE = { bg: '#d9efdf', fg: '#1d5c33' }, VI = { bg: '#e8dffa', fg: '#4a2a94' }, RO = { bg: '#f8ddd8', fg: '#8f1f1b' }, BR = { bg: '#efe2cf', fg: '#6b4421' };
  const pil = (s, x, y, al = 1, o = {}) => D.pill(s, x, y, { al, size: .52, ...o }), nom = (s, x, y, v, al = 1, o = {}) => D.nom(s, x, y, v, { al, size: .48, ...o });
  const pale = (al = 1) => Nat.bande(D.bords.h + .5, D.bords.b - .5, ['#f6f2e8', '#eae1cf'], al);
  const vert = (al = 1) => Nat.bande(D.bords.h + .5, D.bords.b - .5, ['#eef6ec', '#d9ebd6'], al);

  return {
    /* the mushroom is only the fruit */
    0(t) {
      const v = D.v, kA = 1 - ez(seg(t, a.armillaire - 1.0, a.armillaire - .1)), kB = ez(seg(t, a.armillaire - 1.0, a.armillaire - .1)) - ez(seg(t, a.paroi - 1.0, a.paroi - .1)), kC = ez(seg(t, a.paroi - 1.0, a.paroi - .1));
      if (kA > .02) D.groupe(kA, () => {
        const sol = v ? .8 : .4;
        Nat.fond('MYsol', () => { Nat.bande(D.bords.h + .5, sol, ['#e8f1ea', '#d6e8d8']); Nat.terre(sol, D.bords.b - .5); });
        Nat.herbe(D.bords.l, D.bords.r, sol, .45, 0, { dense: 4, al: .8 });
        const mx = v ? -2.4 : -7.0, ks = ez(seg(t, a.s, a.chapeau + .6));
        MYchampi(mx, sol, (v ? 2.1 : 2.8) * ks, { points: 0 });
        Bio.img('chanterelle', v ? 2.6 : -1.2, sol + (v ? 1.3 : 1.7), v ? 3.0 : 4.2, { al: ks * .95 });
        const kh = ez(seg(t, a.hyphes - .8, a.mycelium + 1.6));
        MYfils(MYreseau('A', mx, sol - .15, -1.3, v ? 1.5 : 2.0, 4), kh, .95);
        MYfils(MYreseau('B', mx + (v ? 1.6 : 2.2), sol - .25, -1.9, v ? 1.4 : 1.9, 4, 7), kh * .9, .9);
        MYfils(MYreseau('C', mx - (v ? 1.4 : 2.0), sol - .3, -1.5, v ? 1.3 : 1.8, 4, 13), kh * .85, .9);
        nom(_('le chapeau n’est que le fruit', 'the cap is only the fruit'), v ? 1.4 : 2.6, v ? 4.6 : 3.3, [mx + (v ? .5 : .7), sol + (v ? 1.8 : 2.4)], show(t, a.fruit - .1), { ...BR, size: v ? .42 : .5 });
        nom(_('les hyphes', 'the hyphae'), v ? -3.2 : -11.0, v ? -2.0 : -1.4, [mx - (v ? 1.0 : 1.4), sol - (v ? 1.2 : 1.5)], show(t, a.hyphes - .1), { ...VE, size: v ? .42 : .5 });
        pil(_('tout ça, c’est le mycélium', 'all of that is the mycelium'), v ? 1.0 : 5.2, v ? -3.4 : -2.2, show(t, a.mycelium - .1), { ...VI, size: v ? .44 : .54 });
        pil(_('des kilomètres de fils dans une poignée de terre', 'kilometres of threads in a handful of soil'), v ? 0 : 0, v ? -5.4 : -3.6, show(t, a.kilometres - .1), { ...OR, size: v ? .40 : .5 });
      });
      if (kB > .02) D.groupe(kB, () => {
        vert(); const sol = v ? -1.2 : -1.6;
        Nat.fond('MYoregon', () => { Nat.bande(D.bords.h + .5, sol, ['#dfeaf4', '#eef4f7']); Nat.collines(sol + .4, .8, '#9fb886', 2); Nat.terre(sol, D.bords.b - .5); });
        const kz = ez(seg(t, a.armillaire - .4, a.armillaire + 1.6));
        for (let i = 0; i < (v ? 7 : 13); i++) { const x = (v ? -4.8 : -11) + i * (v ? 1.6 : 1.8); Nat.arbre(i % 2 ? 'epinette' : 'pin', x, sol, (v ? 2.0 : 2.6) * (.8 + .3 * hasard(i)), { al: .95 }); }
        for (let i = 0; i < 9; i++) MYfils(MYreseau('O' + i, (v ? -4.6 : -10.6) + i * (v ? 1.2 : 2.4), sol - .5, -1.57 + (i % 3 - 1) * .4, v ? 1.2 : 1.7, 3, i + 2), kz, .9, '#e8b870', .08);
        Bio.img('armillaire', v ? 2.6 : 7.6, sol + (v ? .3 : .4), v ? 2.6 : 3.6, { al: kz * .95 });
        pil(_('une seule armillaire : plus de 2 000 acres', 'one single Armillaria: more than 2,000 acres'), v ? 0 : -1.0, v ? 3.6 : 2.6, show(t, a.acres - .1), { ...OR, size: v ? .42 : .54 });
        pil(_('un des plus grands êtres vivants connus', 'one of the largest living things known'), v ? 0 : -1.0, v ? -3.6 : -3.2, show(t, a.acres + .9), { ...VI, size: v ? .42 : .5 });
      });
      if (kC > .02) D.groupe(kC, () => {
        pale(); const lx = v ? 0 : -3.6, ly = v ? 1.4 : 0, r = v ? 2.8 : 3.4;
        D.loupe(null, lx, ly, r, 1, () => {
          Nat.bande(r, -r, ['#fdfaf2', '#efe7d7']);
          D.ligne([[-r, -r * .5], [-r * .2, -r * .1], [r * .3, -r * .3], [r, -r * .1]], MYFIL, r * .40, 1);
          D.ligne([[-r, -r * .5], [-r * .2, -r * .1], [r * .3, -r * .3], [r, -r * .1]], '#e2d3b4', r * .30, 1);
          for (let i = -2; i <= 2; i++) D.ligne([[i * r * .42 - r * .1, -r * .52], [i * r * .42 + r * .06, -r * .02]], '#cbb68e', r * .05, .8);
          D.ball('#8aa85e', -r * .35, -r * .25, r * .09, .9); D.ball('#8aa85e', r * .25, -r * .32, r * .08, .9);
        }, { bg: '#fdfaf2' });
        nom(_('paroi de chitine', 'wall of chitin'), lx + (v ? 0 : 4.6), ly + (v ? -3.4 : 1.4), [lx + r * .5, ly + r * .1], show(t, a.chitine - .1), { ...BR, size: v ? .44 : .52 });
        Bio.img('lucane', v ? 2.6 : 6.4, v ? -4.0 : -2.4, v ? 2.4 : 3.4, { al: show(t, a.chitine + .5) * .95 });
        pil(_('comme la carapace d’un insecte', 'like the shell of an insect'), v ? 0 : 6.4, v ? -5.4 : -3.8, show(t, a.chitine + .6), { ...OR, size: v ? .40 : .48 });
      });
    },

    /* digestion outside the body */
    1(t) {
      const v = D.v, kA = 1 - ez(seg(t, b.saprophyte - 1.0, b.saprophyte - .1)), kB = ez(seg(t, b.saprophyte - 1.0, b.saprophyte - .1));
      pale();
      if (kA > .02) D.groupe(kA, () => {
        const bx = v ? 0 : -5.4, by = v ? 2.0 : .4, bw = v ? 7.4 : 9.4, bh = v ? 1.8 : 2.4;
        D.plaque(bx, by, bw, bh, MYBOIS, 1, .3);
        for (let i = 0; i < 5; i++) D.ligne([[bx - bw / 2 + .2, by - bh / 2 + .3 + i * bh / 5.5], [bx + bw / 2 - .2, by - bh / 2 + .25 + i * bh / 5.5]], '#75583a', .07, .7);
        MYfils(MYreseau('D', bx - bw * .3, by + bh * .5, .5, bw * .22, 3), ez(seg(t, b.s, b.enzymes)), .95);
        MYfils(MYreseau('E', bx + bw * .25, by + bh * .5, 2.4, bw * .20, 3, 9), ez(seg(t, b.s + .4, b.enzymes + .4)), .95);
        const ke = show(t, b.enzymes - .2), ka = show(t, b.absorbe - .2);
        for (let i = 0; i < 9; i++) { const u = mod(t * .45 + i * .111, 1); D.ball_([bx - bw * .3 + (i - 4) * .4, by + bh * .45 - u * bh * .7], .10, '#d94f9a', ke * Math.sin(u * 3.14) * .9); }
        for (let i = 0; i < 9; i++) { const u = mod(t * .40 + i * .111, 1); D.ball_([bx + bw * .25 + (i - 4) * .38, by - bh * .15 + u * bh * .8], .10, '#4f9d44', ka * Math.sin(u * 3.14) * .9); }
        nom(_(v ? 'enzymes dehors' : 'des enzymes sortent', v ? 'enzymes out' : 'enzymes go out'), v ? -2.3 : -10.6, v ? 4.8 : 2.8, [bx - bw * .3, by + bh * .1], ke, { bg: '#fbdce7', fg: '#8e1f4a', size: v ? .40 : .48 });
        nom(_(v ? 'molécules dedans' : 'les petites molécules rentrent', v ? 'molecules in' : 'the small molecules come in'), v ? 2.3 : 2.0, v ? 3.8 : 2.8, [bx + bw * .25, by + bh * .3], ka, { ...VE, size: v ? .40 : .48 });
        const ko = show(t, b.ordre - .1);
        if (ko > .02) D.groupe(ko, () => {
          const yy = v ? -2.6 : -2.4, x0 = v ? -4.2 : -8.4, dx = v ? 2.1 : 3.0;
          [[_('toi', 'you'), [_('avale', 'swallow'), _('digère', 'digest'), _('absorbe', 'absorb')], BL, 0], [_('le mycète', 'the fungus'), [_('digère', 'digests'), _('absorbe', 'absorbs')], BR, 1]].forEach(([qui, M, col, j]) => {
            const y = yy - j * (v ? 1.9 : 1.8);
            pil(qui, x0, y, 1, { ...col, size: v ? .40 : .48 });
            M.forEach((s2, i) => { pil(s2, x0 + (i + 1) * dx, y, 1, { bg: '#ffffff', fg: '#3b4650', size: v ? .38 : .46 }); if (i) D.arrow(x0 + i * dx + dx * .42, y, x0 + (i + 1) * dx - dx * .42, y, .8, '#8a8f98', .06); });
            D.arrow(x0 + dx * .45, y, x0 + dx * .58, y, .8, '#8a8f98', .06);
          });
        });
      });
      if (kB > .02) D.groupe(kB, () => {
        const sol = v ? -2.4 : -2.2;
        Nat.fond('MYsous', () => { Nat.bande(D.bords.h + .5, sol, ['#f1efe4', '#e3dccb']); Nat.terre(sol, D.bords.b - .5); });
        Bio.photo('trametes_tronc', v ? 0 : -6.2, v ? 2.6 : 1.4, v ? 8.0 : 9.0, v ? 4.2 : 5.0, { r: .25 });
        Bio.img('pleurote', v ? -2.8 : 2.6, v ? -1.0 : -.4, v ? 3.4 : 5.0, { al: .95 });
        Bio.img('laetiporus', v ? 2.6 : 7.6, v ? -1.2 : -.2, v ? 2.4 : 3.2, { al: .95 });
        pil(_('les saprophytes mangent du mort', 'saprobes eat what is dead'), v ? 0 : 5.2, v ? 5.2 : 3.4, show(t, b.saprophyte - .1), { ...BR, size: v ? .44 : .54 });
        pil(_(v ? 'presque seuls à digérer|la cellulose du bois' : 'presque seuls à digérer la cellulose du bois', v ? 'almost the only ones|that digest wood' : 'almost the only ones that digest the cellulose of wood'), 0, v ? -3.6 : -2.7, show(t, b.cellulose - .1), { ...VE, size: v ? .40 : .5 });
        pil(_(v ? 'ils rendent au sol|carbone, azote, phosphore' : 'ils rendent au sol le carbone, l’azote et le phosphore', v ? 'they give back|carbon, nitrogen, phosphorus' : 'they give the soil back its carbon, nitrogen and phosphorus'), 0, v ? -5.0 : -3.95, show(t, b.azote - .1), { ...OR, size: v ? .40 : .5 });
      });
    },

    /* spores, and the yeasts */
    2(t) {
      const v = D.v, kB = ez(seg(t, c.levures - 1.0, c.levures - .1)), kA = 1 - kB;
      pale();
      if (kA > .02) D.groupe(kA, () => {
        const mx = v ? -1.6 : -6.4, sol = v ? -1.6 : -2.4;
        Nat.fond('MYsol2', () => Nat.terre(sol, D.bords.b - .5));
        MYchampi(mx, sol, v ? 2.2 : 3.4, { points: 0 });
        const ks = show(t, c.spores - .2), hz = sol + (v ? 2.4 : 3.1);
        for (let i = 0; i < 28; i++) { const u = mod(t * .22 + i * .036, 1); D.ball_([mx + (hasard(i) - .5) * (v ? 2.4 : 3.2) + u * (v ? 2.6 : 4.0), hz - .3 + u * (v ? 3.4 : 4.2) + .3 * Math.sin(t + i)], .07, '#8a6a46', ks * (1 - u) * .9); }
        Bio.img('vesse', v ? 2.4 : 3.2, sol + (v ? .9 : 1.2), v ? 2.4 : 3.2, { al: show(t, c.vent - .3) * .95 });
        Bio.photo('conidies', v ? 1.2 : 8.2, v ? 3.9 : 1.2, v ? 4.0 : 5.2, v ? 2.4 : 4.4, { al: show(t, c.lamelles - .2), r: .25 });
        pil(_('des spores par milliards', 'spores by the billions'), v ? 0 : -6.4, v ? 5.45 : 3.4, show(t, c.milliards - .1), { ...VI, size: v ? .46 : .56 });
        pil(_('le vent les emporte', 'the wind carries them away'), v ? 2.4 : 2.0, v ? -3.4 : 2.2, show(t, c.vent - .1), { ...BL, size: v ? .42 : .5 });
        const ki = show(t, c.identiques - .1);
        if (ki > .02) pil(_('souvent identiques au parent : asexuée', 'often identical to the parent: asexual'), v ? 0 : -6.4, v ? -5.0 : -3.4, ki, { ...VE, size: v ? .40 : .48 });
        const kf = ez(seg(t, c.fusionner - .5, c.sexuee + .8));
        if (kf > .02) D.groupe(kf, () => {
          const fx = v ? .8 : 7.4, fy = v ? 1.2 : -1.8, w = v ? 1.3 : 1.9;
          MYfils(MYreseau('F1', fx - w, fy, .2, w, 3, 21), 1, 1, '#c9a978', .06);
          MYfils(MYreseau('F2', fx + w, fy, 3.0, w, 3, 31), 1, 1, '#a98f62', .06);
          pil(_('deux mycéliums fusionnent : sexuée', 'two mycelia fuse: sexual'), fx, fy - (v ? 1.6 : 1.9), 1, { ...OR, size: v ? .40 : .48 });
        });
      });
      if (kB > .02) D.groupe(kB, () => {
        const lx = v ? 0 : -1.0, ly = v ? 1.0 : .2, r = v ? 2.9 : 3.4;
        D.loupe(null, lx, ly, r, 1, () => {
          Nat.bande(r, -r, ['#fdf8ec', '#f2e8d2']);
          const B = [[-.45, .35, .30, 0], [.35, .45, .26, .9], [.05, -.35, .34, .5], [-.55, -.45, .24, .2], [.60, -.15, .22, .7]];
          B.forEach(([u, w, s, ph], i) => MYlevure(u * r, w * r, s * r, 1, cl(mod(t * .35 + ph, 1) * 1.6 - .2), i * 1.3));
        }, { bg: '#fdf8ec' });
        pil(_('les levures : un mycète d’une seule cellule', 'yeasts: a fungus of one single cell'), lx, ly + r + (v ? .6 : .7), show(t, c.levures - .1), { ...BR, size: v ? .42 : .54 });
        pil(_('elles se multiplient par bourgeonnement', 'they multiply by budding'), lx, ly - r - (v ? .6 : .7), show(t, c.bourgeon - .1), { ...VI, size: v ? .42 : .52 });
      });
    },

    /* in the kitchen */
    3(t) {
      const v = D.v, kB = ez(seg(t, d.bleu - 1.0, d.bleu - .1)), kA = 1 - kB;
      pale();
      if (kA > .02) D.groupe(kA, () => {
        const px = v ? 0 : -4.6, py = v ? 1.4 : -.4, kp = ez(seg(t, d.pain - .4, d.bulles + 2.2)), w = v ? 4.6 : 6.4;
        D.plaque(px, py - (v ? 1.5 : 1.9), w * 1.15, .3, '#b9a98c', 1, .1);
        const h = (v ? 1.2 : 1.6) * (1 + .55 * kp), P = [];
        for (let i = 0; i <= 30; i++) { const u = -1 + 2 * i / 30; P.push([px + u * w / 2, py - (v ? 1.35 : 1.75) + h * Math.pow(Math.max(0, 1 - u * u), .45)]); }
        D.ligne([...P, [px + w / 2, py - (v ? 1.35 : 1.75)], [px - w / 2, py - (v ? 1.35 : 1.75)]], '#e2bd79', .08, 1, { ferme: 1, plein: '#edd29a' });
        for (let i = 0; i < 16; i++) { const u = mod(t * .20 + i * .0625, 1), bx = px + (hasard(i * 3) - .5) * w * .8, by = py - (v ? 1.3 : 1.7) + u * h * .9; D.ligne(MYcercle(bx, by, .13 + .06 * hasard(i), .12 + .06 * hasard(i), 16), '#d9b870', .04, kp * .8, { ferme: 1, plein: '#f6e6bd' }); }
        for (let i = 0; i < 7; i++) MYlevure(px - w * .35 + i * w * .12, py + (v ? 1.6 : 1.9), v ? .22 : .28, show(t, d.sucre - .2), cl(mod(t * .4 + i * .14, 1) * 1.6 - .2), i);
        pil(_('la levure mange le sucre', 'the yeast eats the sugar'), v ? 0 : -4.6, v ? 3.4 : 2.6, show(t, d.sucre - .1), { ...BR, size: v ? .42 : .52 });
        nom(_('elle rejette un gaz : la pâte gonfle', 'it gives off a gas: the dough rises'), v ? 0 : 3.4, v ? -2.6 : -2.4, [px + w * .2, py - .2], show(t, d.gaz - .1), { ...BL, size: v ? .40 : .48 });
        pil(_('et de l’alcool : c’est la fermentation', 'and alcohol: that is fermentation'), v ? 0 : 3.4, v ? -4.0 : -3.4, show(t, d.alcool - .1), { ...VI, size: v ? .40 : .48 });
      });
      if (kB > .02) D.groupe(kB, () => {
        Bio.img('penicillium', v ? -2.4 : -6.0, v ? 2.2 : .4, v ? 4.0 : 5.6, { al: .97 });
        Bio.img('moisissure', v ? 2.2 : 3.2, v ? -2.2 : -.2, v ? 4.0 : 5.6, { al: .97 });
        pil(_(v ? 'un Penicillium,|comme dans le bleu' : 'un Penicillium, comme dans le fromage bleu', v ? 'a Penicillium,|as in blue cheese' : 'a Penicillium, as in blue cheese'), v ? 0 : -6.0, v ? 5.1 : 3.3, show(t, d.bleu - .1), { ...BL, size: v ? .42 : .52 });
        pil(_('le même genre de mycète gâte tes restes', 'the same kind of fungus spoils your leftovers'), v ? 0 : 3.2, v ? -5.0 : -3.3, show(t, d.frigo - .1), { ...RO, size: v ? .40 : .5 });
        pil(_(v ? 'au frigo, ça pousse|lentement' : 'au frigo, il pousse lentement', v ? 'in the fridge it grows|slowly' : 'in the fridge, it grows slowly'), v ? 0 : 4.2, v ? 3.7 : 3.3, show(t, d.moisissure - .1), { ...OR, size: v ? .40 : .48 });
      });
    },

    /* mycorrhizae */
    4(t) {
      const v = D.v, sol = v ? 1.0 : .6;
      Nat.fond('MYforet', () => { Nat.bande(D.bords.h + .5, sol, ['#dfeef4', '#f0f7f4']); Nat.terre(sol, D.bords.b - .5); });
      const ax = v ? -2.2 : -5.4, bx = v ? 2.2 : 5.4;
      Nat.arbre('erable', ax, sol, v ? 3.0 : 3.8, { al: .97 });
      Nat.arbre('epinette', bx, sol, v ? 2.8 : 3.6, { al: .97 });
      const kr = ez(seg(t, a.s, e.racines + 1.0));
      MYracine(ax, sol, (v ? 3.0 : 3.4) * kr, 1); MYracine(bx, sol, (v ? 2.8 : 3.2) * kr, 1);
      const ke = ez(seg(t, e.enroulent - .6, e.mycorhize + .8));
      MYfils(MYreseau('M1', ax, sol - .5, -1.9, v ? 1.5 : 2.0, 4, 3), ke, .95, '#f0e4cd', .06);
      MYfils(MYreseau('M2', bx, sol - .5, -1.3, v ? 1.5 : 2.0, 4, 11), ke, .95, '#f0e4cd', .06);
      const kn = ez(seg(t, e.reseau - .6, e.arbres + .8));
      MYfils(MYreseau('M3', ax + .3, sol - 1.4, -.1, v ? 2.2 : 3.4, 3, 17), kn, .9, '#e8d9b8', .06);
      pil(_(v ? 'les hyphes enroulent|la racine' : 'le mycète enroule la racine', v ? 'hyphae wrap|the root' : 'the fungus wraps around the root'), v ? 0 : -7.0, v ? -4.2 : -2.6, show(t, e.enroulent - .1), { ...BR, size: v ? .42 : .52 });
      pil(_('une mycorhize : presque 90 % des plantes en ont une', 'a mycorrhiza: nearly 90% of plants have one'), v ? 0 : 1.0, v ? 5.2 : 3.4, show(t, e.mycorhize - .1), { ...VE, size: v ? .40 : .52 });
      const ks = show(t, e.sucre - .2), kw = show(t, e.eau - .2);
      if (ks > .02) for (let i = 0; i < 6; i++) { const u = mod(t * .35 + i * .166, 1); D.ball_([ax - .5 + .25 * Math.sin(u * 6), sol + (v ? 1.6 : 2.0) - u * (v ? 2.6 : 3.2)], .11, '#4f9d44', ks * Math.sin(u * 3.14) * .95); }
      if (kw > .02) for (let i = 0; i < 6; i++) { const u = mod(t * .35 + i * .166, 1); D.ball_([ax + .6 + .25 * Math.sin(u * 6), sol - (v ? 1.2 : 1.6) + u * (v ? 2.4 : 3.0)], .11, '#3f8fd0', kw * Math.sin(u * 3.14) * .95); }
      nom(_(v ? 'du sucre descend' : 'du sucre vers le mycète', v ? 'sugar goes down' : 'sugar down to the fungus'), v ? -2.6 : -10.4, v ? 3.6 : 2.4, [ax - .5, sol + (v ? .4 : .5)], ks, { ...VE, size: v ? .38 : .48 });
      nom(_(v ? 'eau et phosphore montent' : 'de l’eau et du phosphore vers l’arbre', v ? 'water and phosphorus up' : 'water and phosphorus up to the tree'), v ? 1.6 : 9.4, v ? 2.5 : 2.4, [ax + .6, sol - (v ? .4 : .5)], kw, { ...BL, size: v ? .38 : .48 });
      pil(_(v ? 'un réseau sous la forêt' : 'un réseau qui relie les arbres entre eux', v ? 'a network under the forest' : 'a network that links the trees together'), v ? 0 : 1.0, v ? -5.4 : -3.9, show(t, e.arbres - .1), { ...VI, size: v ? .40 : .5 });
    },

    /* lichens */
    5(t) {
      const v = D.v, kB = ez(seg(t, f.caribou - 1.0, f.caribou - .1)), kA = 1 - kB;
      if (kA > .02) D.groupe(kA, () => {
        pale();
        const rx = v ? 0 : -5.6, ry = v ? 2.6 : .4;
        D.ligne(MYcercle(rx, ry, v ? 3.4 : 4.4, v ? 1.8 : 2.4, 28, .08), '#9aa0a6', .12, 1, { ferme: 1, plein: '#b6bcc2' });
        Bio.img('xanthorie', rx - (v ? 1.2 : 1.6), ry + (v ? .5 : .7), v ? 2.6 : 3.6, { al: .97 });
        Bio.img('cladonie', rx + (v ? 1.6 : 2.2), ry + (v ? .4 : .6), v ? 3.0 : 4.0, { al: .97 });
        const lx = v ? 0 : 5.2, ly = v ? -2.4 : .2, r = v ? 2.5 : 3.2, kl = ez(seg(t, f.algue - .8, f.algue + .8));
        D.loupe(null, lx, ly, r * pop(kl), kl, () => {
          Nat.bande(r, -r, ['#f7f4ea', '#e9e3d2']);
          for (let i = 0; i < 7; i++) MYfils(MYreseau('L' + i, -r * .9 + i * r * .3, -r * .8, 1.2 + .3 * Math.sin(i), r * .5, 2, i + 40), 1, .95, '#c3a97c', .055);
          for (let i = 0; i < 14; i++) { const x = -r * .75 + (i % 7) * r * .25, y = r * (i < 7 ? .05 : -.3) + .05 * Math.sin(t + i); D.ball('#4f9d44', x, y, r * .09, .95); }
        }, { bg: '#f7f4ea' });
        nom(_('une algue verte', 'a green alga'), lx - (v ? 1.6 : 3.4), ly - (v ? 2.0 : 2.2), [lx - r * .3, ly], kl, { ...VE, size: v ? .38 : .46 });
        nom(_('des hyphes de mycète', 'hyphae of a fungus'), lx + (v ? 1.8 : 3.6), ly + (v ? 2.0 : 2.2), [lx + r * .3, ly - r * .4], kl, { ...BR, size: v ? .38 : .46 });
        pil(_('un lichen : deux êtres vivants en un', 'a lichen: two living things in one'), v ? 0 : -5.6, v ? 5.2 : 3.4, show(t, f.deux - .1), { ...VI, size: v ? .44 : .54 });
        pil(_('sucre d’un côté, eau et abri de l’autre', 'sugar on one side, water and shelter on the other'), v ? 0 : -5.6, v ? -5.4 : -3.4, show(t, f.abri - .1), { ...OR, size: v ? .40 : .5 });
      });
      if (kB > .02) D.groupe(kB, () => {
        const sol = v ? -1.8 : -2.2;
        Nat.fond('MYtoundra', () => { Nat.bande(D.bords.h + .5, sol, ['#dce9f2', '#f2f7fa']); Nat.collines(sol + .3, .7, '#dfe7ec', 3); Nat.sol(sol, ['#f4f8fa', '#e4ecf1']); });
        Bio.img('caribou', v ? -1.0 : -5.0, sol + (v ? 1.6 : 2.0), v ? 5.0 : 7.0, { al: .97 });
        Bio.img('cladonie', v ? 2.2 : 4.6, sol + (v ? .6 : .8), v ? 2.8 : 3.8, { al: .97 });
        pil(_('l’hiver, le caribou mange surtout des lichens', 'in winter, caribou mostly eat lichens'), v ? 0 : 0, v ? 4.6 : 3.3, show(t, f.caribou - .1), { ...BL, size: v ? .42 : .54 });
        pil(_('il les sent sous la neige et creuse', 'it smells them under the snow and digs'), v ? 0 : -5.0, v ? -4.0 : -3.3, show(t, f.neige - .1), { ...VE, size: v ? .40 : .48 });
        pil(_('quelques millimètres par an', 'a few millimetres a year'), v ? 0 : 5.6, v ? 3.2 : 1.6, show(t, f.millimetres - .1), { ...BR, size: v ? .40 : .48 });
        pil(_('très sensibles à la pollution de l’air', 'very sensitive to air pollution'), v ? 0 : 5.6, v ? -5.2 : -3.3, show(t, f.pollution - .1), { ...RO, size: v ? .40 : .48 });
      });
    },

    /* when it goes wrong, and penicillin */
    6(t) {
      const v = D.v, kB = ez(seg(t, g.oubliee - 1.0, g.oubliee - .1)), kA = 1 - kB;
      if (kA > .02) D.groupe(kA, () => {
        Nat.bande(D.bords.h + .5, D.bords.b - .5, ['#efeae2', '#ded6c8'], 1);
        const px = v ? -2.4 : -8.2;
        Bio.pose('ado', px, v ? -1.4 : -3.0, v ? 1.1 : 1.5, { hm: v ? 3.4 : 5.4, al: .95 });
        pil(_('le pied d’athlète pousse sur la peau', 'athlete’s foot grows on skin'), v ? 0 : -8.2, v ? 4.8 : 3.3, show(t, g.peau - .1), { ...OR, size: v ? .40 : .5 });
        const kc = ez(seg(t, g.chauve - .8, g.chauve + .8));
        if (kc > .02) D.groupe(kc, () => {
          const cx = v ? .6 : 3.4, cy = v ? 1.4 : .4;
          D.plaque(cx, cy, v ? 6.4 : 9.4, v ? 4.0 : 5.2, '#4a4a52', .95, .3);
          D.plaque(cx, cy + (v ? 1.6 : 2.1), v ? 6.4 : 9.4, v ? .8 : 1.0, '#6b6b74', .95, .25);
          Bio.img('myotis', cx, cy, v ? 4.4 : 6.0, { al: .97 });
          for (let i = 0; i < 7; i++) D.ball('#f4f1e8', cx - (v ? 1.6 : 2.2) + hasard(i * 3) * (v ? 2.0 : 2.6), cy + (v ? .3 : .4) + hasard(i * 3 + 1) * (v ? .8 : 1.0), v ? .13 : .16, .85);
          pil(_('le syndrome du museau blanc', 'white-nose syndrome'), cx, cy - (v ? 2.4 : 3.1) + (v ? 0 : .4), show(t, g.museau - .1), { ...VI, size: v ? .42 : .52 });
        });
        pil(_(v ? 'plus de 90 % de mortalité' : 'plus de 90 % de mortalité les premières années', v ? 'over 90% death' : 'over 90% death in the first years'), v ? 0 : 3.4, v ? -4.3 : -3.9, show(t, g.mortalite - .1), { ...RO, size: v ? .40 : .5 });
        pil(_(v ? 'on décontamine les bottes' : 'on décontamine bottes et vêtements', v ? 'boots are decontaminated' : 'boots and clothes decontaminated'), v ? 0 : 6.0, v ? -5.3 : 3.3, show(t, g.grotte - .1), { ...BL, size: v ? .38 : .46 });
      });
      if (kB > .02) D.groupe(kB, () => {
        pale();
        const bx = v ? 0 : -3.4, by = v ? 1.6 : .2, R = v ? 2.8 : 3.4;
        D.ligne(MYcercle(bx, by, R, R * .92), '#c8ccd0', .16, 1, { ferme: 1, plein: '#f3f1e8' });
        for (let i = 0; i < 70; i++) { const a = hasard(i * 3) * 6.283, q = Math.sqrt(hasard(i * 3 + 1)) * R * .88, x = bx + q * Math.cos(a), y = by + q * Math.sin(a) * .92; if (Math.hypot(x - (bx - R * .45), (y - (by + R * .35)) / .92) < R * .62) continue; D.ball_([x, y], .09, '#b8b06a', .9); }
        const km = ez(seg(t, g.oubliee - .3, g.oubliee + 1.2));
        const mx = bx - R * .45, my = by + R * .35, mr = R * .30 * km;
        for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283; D.ball_([mx + mr * 1.05 * Math.cos(a), my + mr * .98 * Math.sin(a)], .11, '#e4e8d2', km * .9); }
        D.ligne(MYcercle(mx, my, mr, mr * .94, 26), '#93a473', .07, km, { ferme: 1, plein: '#b2c08e' });
        D.ligne(MYcercle(mx, my, mr * .55, mr * .52, 22), '#7c8d58', .05, km * .9, { ferme: 1, plein: '#93a46c' });
        nom(_('une moisissure, et autour, plus rien', 'a mould, and around it, nothing left'), bx + (v ? 1.2 : 4.6), by - (v ? 2.6 : 2.2), [bx - R * .45, by + R * .35], show(t, g.poussent - .1), { ...BR, size: v ? .38 : .48 });
        pil(_('1928 : la boîte oubliée d’Alexander Fleming', '1928: Alexander Fleming’s forgotten dish'), v ? 0 : -3.4, v ? 5.2 : 3.4, show(t, g.oubliee - .1), { ...OR, size: v ? .42 : .52 });
        Bio.img('penicillium', v ? 2.4 : 7.4, v ? -3.2 : .4, v ? 3.0 : 4.2, { al: show(t, g.penicillium - .2) * .95 });
        pil(_('un Penicillium : la pénicilline', 'a Penicillium: penicillin'), v ? 0 : 7.4, v ? -5.4 : -2.8, show(t, g.penicilline - .1), { ...VE, size: v ? .42 : .5 });
      });
    },

    bilan(t) {
      const v = D.v; pale();
      const T = [[_('le mycélium,|pas le chapeau', 'the mycelium,|not the cap'), z.mycelium2, BR], [_('il digère|en dehors de lui', 'it digests|outside itself'), z.dehors, VE], [_('des spores|par milliards', 'spores by|the billions'), z.spores2, VI], [_('partenaire des plantes|et des algues', 'partner of plants|and algae'), z.partenaires, BL]];
      T.forEach(([s, tt, o], i) => {
        const k = ez(seg(t, tt - .7, tt + .4)); if (k < .02) return;
        const x = v ? 0 : -8.4 + i * 5.6, y = v ? 4.0 - i * 2.9 : .6;
        D.groupe(k, () => {
          D.plaque(x, y, v ? 9.6 : 5.0, v ? 2.3 : 4.2, '#ffffff', .92, .24);
          const cx = v ? x - 3.0 : x, cy = v ? y - .9 : y - .9;
          if (i === 0) { MYchampi(cx, cy + (v ? .2 : .4), v ? 1.3 : 1.8, {}); MYfils(MYreseau('Z0', cx, cy + (v ? .15 : .35), -1.4, v ? .45 : .6, 3, 55), 1, 1, '#e6dcc8', .05); }
          if (i === 1) { D.plaque(cx, cy + (v ? .7 : 1.2), v ? 2.2 : 2.8, v ? .6 : .8, MYBOIS, 1, .12); MYfils(MYreseau('Z1', cx - (v ? .9 : 1.2), cy + (v ? 1.0 : 1.6), .2, v ? 1.0 : 1.3, 2, 57), 1, 1); for (let q = 0; q < 4; q++) D.ball_([cx - .6 + q * .4, cy + (v ? .3 : .5)], .10, '#d94f9a', .9); }
          if (i === 2) for (let q = 0; q < 14; q++) D.ball_([cx - (v ? 1.0 : 1.3) + (q % 7) * (v ? .34 : .44), cy + (v ? .6 : 1.0) + (q < 7 ? .4 : 0)], .09, '#8a6a46', .9);
          if (i === 3) { Nat.arbre('erable', cx, cy + (v ? .1 : .2), v ? 1.5 : 2.0, { al: 1 }); MYfils(MYreseau('Z3', cx, cy + (v ? .1 : .2), -1.6, v ? .45 : .6, 3, 59), 1, 1, '#e6dcc8', .05); }
          pil(s, v ? x + 1.6 : x, v ? y : y - 1.5, 1, { ...o, size: v ? .42 : .46, w: v ? 7.0 : 4.6 });
        });
      });
    }
  };
}

const PLANCHES = {
  champignon: d => Bio.avec(d, () => {
    const s = 3.6, x = -1.2, y = -2.2;
    MYfils(MYreseau('P1', x, y + .1, -.3, 2.4, 3, 71), 1, 1, '#efe6d4', .09);
    MYfils(MYreseau('P2', x, y + .1, 3.4, 2.2, 3, 73), 1, 1, '#efe6d4', .09);
    MYchampi(x, y, s, { points: 0 });
    for (let i = 0; i < 16; i++) D.ball_([x + 1.1 + hasard(i * 3) * 2.6, y + 2.6 + hasard(i * 3 + 1) * 2.2], .10, '#8a6a46', .9);
  })
};
