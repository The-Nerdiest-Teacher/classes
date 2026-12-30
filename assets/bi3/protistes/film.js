/* "Les protistes": a drop of pond water, three ways of moving, eating or feeding on light, the glass shells and half the oxygen, blooms and poisons, malaria and Giardia, kelp and blobs. */
Viv.charge('microscope ado');
Bio.charge('photos/paramecie photos/euglene photos/euglene2 photos/stentor2 photos/vorticelle photos/volvox photos/closterium photos/arcelle photos/diat_lune photos/diat_rond photos/diat_ruban photos/ceratium photos/noctiluque photos/noctiluca photos/physarum photos/fuligo photos/mildiou photos/patate2 photos/moustique photos/loutre_c photos/oursin photos/petoncle photos/rotifere');

const PRVERT = '#2e7d46', PRBLEU = '#2a6fb0', PRROU = '#b23a2e', PRVIO = '#6a3fb8', PROR = '#c98a1a', PRVERRE = '#cfe3ea', PRMEM = '#8fbfae', PRDED = '#eaf6f0', PRSABLE = '#e8d9b0';

const PRcercle = (x, y, rx, ry, n = 44, rot = 0) => Array.from({ length: n }, (_, i) => {
  const a = i / n * 2 * Math.PI, u = rx * Math.cos(a), v = ry * Math.sin(a);
  return [x + u * Math.cos(rot) - v * Math.sin(rot), y + u * Math.sin(rot) + v * Math.cos(rot)];
});
/* a filled oval */
const PRovale = (x, y, rx, ry, c, al = 1, rot = 0) => { if (al < .02) return; D.ligne(PRcercle(x, y, rx, ry, 40, rot), c, .02, al, { ferme: 1, plein: c }); };
/* a wavy stroke from (x, y) going out along ang: a flagellum or a cilium */
const PRfouet = (x, y, ang, l, amp, ph, c, w, al = 1, n = 16) => {
  if (al < .02) return; const P = [];
  for (let i = 0; i <= n; i++) { const u = i / n, v = Math.sin(u * 6.6 + ph) * amp * u; P.push([x + (u * l) * Math.cos(ang) - v * Math.sin(ang), y + (u * l) * Math.sin(ang) + v * Math.cos(ang)]); }
  D.ligne(P, c, w, al);
};

/* a paramecium. (x, y) its middle, s its half length, t the clock.
   o: { al, rot, c, dedans, vac = draw the contractile vacuole, nourri = number of food vacuoles, cils } */
const PRpara = (x, y, s, t, o = {}) => {
  const al = o.al ?? 1; if (al < .02) return []; const rot = o.rot || 0, co = Math.cos(rot), si = Math.sin(rot), n = 72, P = [];
  for (let i = 0; i < n; i++) {
    const a = i / n * 2 * Math.PI; let u = Math.cos(a) * (1 + .13 * Math.cos(a)), v = Math.sin(a) * .40 * (1 + .12 * Math.cos(a));
    if (v < 0) v += .13 * Math.exp(-((Math.cos(a) - .15) ** 2) / .05);
    P.push([x + (u * co - v * si) * s, y + (u * si + v * co) * s]);
  }
  if (o.cils !== 0) for (let i = 0; i < n; i += 2) {
    const [px, py] = P[i], dx = px - x, dy = py - y, m = Math.hypot(dx, dy) || 1, w = .16 * s * (.55 + .45 * Math.sin(t * 7 - i * .42));
    D.ligne([[px, py], [px + w * dx / m, py + w * dy / m]], o.cc || PRMEM, .025 * s + .015, al * .8);
  }
  D.ligne(P, o.c || '#9fd0bd', .085 * s, al, { ferme: 1, plein: o.dedans || PRDED });
  PRovale(x, y, .34 * s, .17 * s, '#5a8fb8', al * .9, rot);
  PRovale(x + (.42 * co - .20 * si) * s, y + (.42 * si + .20 * co) * s, .10 * s, .08 * s, '#2d5c84', al * .9, rot);
  if (o.vac) { /* the contractile vacuole: it fills, then empties in a blink */
    const q = mod(t + (o.ph || 0), 7) / 7, k = q < .86 ? q / .86 : Math.max(0, 1 - (q - .86) / .14), r = .18 * s * (.25 + .75 * k);
    const vx = x - .50 * s * co + .16 * s * si, vy = y - .50 * s * si - .16 * s * co;
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; D.ligne([[vx, vy], [vx + .30 * s * Math.cos(a), vy + .30 * s * Math.sin(a) * .7]], '#9fd8ef', .035 * s, al * .55 * (1 - k)); }
    D.ligne(PRcercle(vx, vy, r, r * .9), '#6fb8da', .05 * s, al, { ferme: 1, plein: '#d6eef8' });
  }
  for (let i = 0; i < (o.nourri || 0); i++) { const a = t * .5 + i * 2.1, rr = .52 * s; D.ball('#6a8f3a', x + rr * Math.cos(a) * .9, y + rr * Math.sin(a) * .36, .10 * s, al * .9); }
  return P;
};

/* a euglena, nose (and flagellum) pointing along rot. s = half length.
   o: { al, rot, k = how green the chloroplasts are (0 to 1), stigmate, fouet = 1 } */
const PReug = (x, y, s, t, o = {}) => {
  const al = o.al ?? 1; if (al < .02) return; const rot = o.rot ?? 1.57, co = Math.cos(rot), si = Math.sin(rot), k = o.k ?? 1, P = [];
  const T = (u, v) => [x + (u * co - v * si) * s, y + (u * si + v * co) * s];
  const w = u => .30 * Math.pow(Math.max(0, 1 - u * u), .62) * (1 + .22 * u);
  for (let i = 0; i <= 28; i++) { const u = 1 - 2 * i / 28; P.push(T(u, w(u))); }
  for (let i = 0; i <= 28; i++) { const u = -1 + 2 * i / 28; P.push(T(u, -w(u))); }
  D.ligne(P, k > .4 ? '#79a84e' : '#b8b89a', .075 * s, al, { ferme: 1, plein: k > .4 ? '#dff0cd' : '#e9e9dd' });
  for (let i = 0; i < 7; i++) {
    const u = .62 - i * .21, c = PRcercle(...T(u, (i % 2 ? .10 : -.10)), .15 * s * (.35 + .65 * k), .11 * s * (.35 + .65 * k), 20);
    D.ligne(c, k > .4 ? '#3f8a3a' : '#9aa07e', .02, al * (.45 + .55 * k), { ferme: 1, plein: k > .4 ? '#4f9d44' : '#a8ad8c' });
  }
  if (o.stigmate !== 0) D.ball('#d6453a', ...T(.70, .17), .10 * s, al);
  if (o.fouet !== 0) PRfouet(...T(1, 0), rot, 1.25 * s, .22 * s, t * 7, '#6f9c6a', .055 * s, al * .95, 18);
};

/* an amoeba: a blob with pseudopods that move. o: { al, c, k = how far the pseudopods reach, proie = 0 to 1 } */
const PRamibe = (x, y, s, t, o = {}) => {
  const al = o.al ?? 1; if (al < .02) return; const kk = o.k ?? 1, n = 80, P = [];
  for (let i = 0; i < n; i++) {
    const a = i / n * 2 * Math.PI, q = 1 + kk * (.26 * Math.sin(3 * a + t * .8) + .17 * Math.sin(5 * a - t * .55) + .10 * Math.sin(2 * a + 1.7));
    P.push([x + s * q * Math.cos(a), y + s * q * Math.sin(a) * .82]);
  }
  D.ligne(P, o.c || '#cbb277', .08 * s, al, { ferme: 1, plein: o.dedans || '#f3e8c6' });
  PRovale(x - .22 * s, y + .12 * s, .26 * s, .20 * s, '#9a7f44', al * .85);
  for (let i = 0; i < 4; i++) { const a = t * .4 + i * 1.8; D.ball('#8aa85e', x + .45 * s * Math.cos(a), y + .34 * s * Math.sin(a), .11 * s, al * .75); }
  if (o.proie > .02) { const p = o.proie, px = x + .95 * s * (1 - p), py = y + .20 * s * (1 - p); D.ball('#4f9d44', px, py, .13 * s, al); if (p > .55) D.ligne(PRcercle(px, py, .22 * s, .20 * s), '#9fb8c6', .035 * s, al * (p - .55) / .45, { ferme: 1 }); }
};

/* a diatom: a glass box in two halves. ouvert = 0 closed, 1 lifted apart */
const PRdiat = (x, y, s, al = 1, ouvert = 0, t = 0) => {
  if (al < .02) return; const rx = s, ry = s * .34, prof = s * .26, d = ouvert * s * .55;
  const moitie = (yy, haut) => {
    const E = PRcercle(x, yy, rx, ry, 44), B = [];
    for (let i = 0; i < 44; i++) { const [px, py] = E[i]; B.push([px, py - prof]); }
    D.ligne([...E.slice(22), ...B.slice(22).reverse()], '#a9c8d4', .03, al * .9, { ferme: 1, plein: '#d9ecf2' });
    D.ligne(E, '#8fb6c6', s * .05, al, { ferme: 1, plein: haut ? '#e8f5f9' : '#dcecf2' });
    for (let r = 1; r <= 3; r++) for (let i = 0; i < 6 * r; i++) {
      const a = i / (6 * r) * 6.283 + r, q = r / 3.6;
      D.ball('#aecbd8', x + rx * q * Math.cos(a), yy + ry * q * Math.sin(a), s * .045, al * .8);
    }
    D.ligne([[x - rx * .62, yy + ry * .30], [x + rx * .30, yy + ry * .58]], '#ffffff', s * .05, al * .7);
  };
  moitie(y - prof * .2 - d * .5, 0);
  moitie(y + prof * .9 + d * .5, 1);
};

/* a red blood cell seen flat; anneau = the ring stage of the parasite inside */
const PRglob = (x, y, r, al = 1, anneau = 0) => {
  if (al < .02) return; D.ligne(PRcercle(x, y, r, r * .92), '#c2473b', r * .20, al, { ferme: 1, plein: '#d9594a' });
  D.ball('#b43c31', x, y, r * .48, al * .75);
  if (anneau > .02) { D.ligne(PRcercle(x + r * .15, y - r * .10, r * .34, r * .30), PRVIO, r * .16, al * anneau, { ferme: 1 }); D.ball(PRVIO, x + r * .44, y - r * .02, r * .13, al * anneau); }
};

/* Giardia: a kite with two nuclei and four pairs of flagella */
const PRgiardia = (x, y, s, t, al = 1, rot = -1.57) => {
  if (al < .02) return; const co = Math.cos(rot), si = Math.sin(rot), T = (u, v) => [x + (u * co - v * si) * s, y + (u * si + v * co) * s], P = [];
  const w = u => .44 * Math.pow(Math.max(0, 1 - u * u), .5) * (u > 0 ? 1 : 1 - .55 * (-u) ** 1.5);
  for (let i = 0; i <= 26; i++) { const u = 1 - 2 * i / 26; P.push(T(u, w(u))); }
  for (let i = 0; i <= 26; i++) { const u = -1 + 2 * i / 26; P.push(T(u, -w(u))); }
  D.ligne(P, '#b9a6cf', .07 * s, al, { ferme: 1, plein: '#e7dff3' });
  D.ligne(PRcercle(...T(.30, 0), .50 * s, .34 * s, 32, rot), '#cdbfe0', .04 * s, al * .8, { ferme: 1 });
  PRovale(...T(.42, .20), .13 * s, .11 * s, '#5b4a86', al, rot); PRovale(...T(.42, -.20), .13 * s, .11 * s, '#5b4a86', al, rot);
  for (let i = 0; i < 4; i++) { const u = .5 - i * .42, a = rot + (i === 3 ? 0 : 1.9) * (i % 2 ? 1 : -1) + (i === 3 ? Math.PI : 0); PRfouet(...T(u, 0), a + Math.PI * (i === 3 ? 0 : 0), .85 * s, .12 * s, t * 6 + i, '#9b8bbd', .04 * s, al * .9, 12); }
};

/* a small tree of life with dots scattered over several branches */
const PRarbre = (x, y, h, al, pts) => {
  if (al < .02) return; const B = [[0, 0, 0, .46], [0, .46, -.30, .80], [0, .46, .28, .78], [-.30, .80, -.48, 1.0], [-.30, .80, -.14, 1.02], [.28, .78, .12, 1.0], [.28, .78, .46, 1.0]];
  B.forEach(([a, b, c, d]) => D.ligne([[x + a * h, y + b * h], [x + c * h, y + d * h]], '#8a7a5c', h * .045, al));
  pts.forEach(([u, v, c]) => D.ball(c, x + u * h, y + v * h, h * .055, al));
};

/* a pot on the fire: w its width, flammes = 1 to light it */
const PRpot = (x, y, w, al = 1, t = 0, flammes = 1) => {
  if (al < .02) return; const h = w * .62;
  D.plaque(x, y, w, h, '#7f888d', al, w * .10);
  D.plaque(x, y + h * .46, w * 1.14, h * .22, '#aeb7bc', al, w * .06);
  D.plaque(x - w * .64, y + h * .18, w * .16, h * .34, '#aeb7bc', al, w * .05);
  D.plaque(x + w * .64, y + h * .18, w * .16, h * .34, '#aeb7bc', al, w * .05);
  for (let i = 0; i < 3; i++) PRfouet(x - w * .3 + i * w * .3, y + h * .62, 1.57, h * .95, w * .07, t * 2.2 + i, '#e3ebee', w * .07, al * .85, 10);
  if (flammes) for (let i = 0; i < 3; i++) {
    const fx = x - w * .28 + i * w * .28, hh = h * (.45 + .14 * Math.sin(t * 6 + i * 2));
    D.ligne([[fx - w * .11, y - h * .52], [fx, y - h * .52 + hh], [fx + w * .11, y - h * .52]], i === 1 ? '#f2a63a' : '#e8812c', .02, al, { ferme: 1, plein: i === 1 ? '#f2a63a' : '#e8812c' });
  }
};

function creerFilm({ at, SC, _, LG }) {
  const K = (s, M) => { const o = { s: at(s, 0, 0) }; M.forEach((m, i) => m.split(' ').forEach(x => { o[x] = at(s, i, x); })); return o; };
  const a = K(0, ['goutte formes', 'cellule noyau', 'protistes', 'fourre branche', 'nagent rampent deriver']),
    b = K(1, ['paramecie cils', 'euglene flagelle tournant', 'amibe pseudopode', 'manger vacuole', 'lumiere nourriture tactisme']),
    c = K(2, ['chloro lumiere2', 'chassent avalent', 'deux noir mange', 'stigmate oeil', 'mixo cellule2']),
    d = K(3, ['diat verre boite', 'micro milliers', 'phyto ocean', 'moitie deux2', 'coule carbone']),
    e = K(4, ['nourriture2 fleur', 'dinos maree', 'secoue bleu', 'poison cuisson', 'ferme mil']),
    f = K(5, ['plasmo palu', 'femelle foie globules', 'cas morts', 'giardia canada', 'intestin bouillir']),
    g = K(6, ['lami brunes', 'cm milliers2', 'physarum geante', 'mildiou oomycete', 'irlande morts2']),
    z = K('bilan', ['cellule3 noyau2', 'trois', 'oxygene', 'groupe']);
  const OR = { bg: '#ffecc2', fg: '#6d4800' }, BL = { bg: '#dbe6fb', fg: '#1f3f9e' }, VE = { bg: '#d9efdf', fg: '#1d5c33' }, VI = { bg: '#e8dffa', fg: '#4a2a94' }, RO = { bg: '#f8ddd8', fg: '#8f1f1b' }, TU = { bg: '#d6eef4', fg: '#1b5566' };
  const pil = (s, x, y, al = 1, o = {}) => D.pill(s, x, y, { al, size: .52, ...o }), nom = (s, x, y, v, al = 1, o = {}) => D.nom(s, x, y, v, { al, size: .48, ...o });
  const eau = (al = 1) => Nat.bande(D.bords.h + .5, D.bords.b - .5, ['#e8f4f7', '#cfe6ee'], al);
  const pale = (al = 1) => Nat.bande(D.bords.h + .5, D.bords.b - .5, ['#f6f3ea', '#e9e2d2'], al);
  const fmt = n => LG === 'en' ? n.toLocaleString('en-CA') : n.toLocaleString('fr-CA').replace(/\u202f|\u00a0/g, ' ');

  return {
    /* a drop of pond water under the microscope */
    0(t) {
      const v = D.v, kl = ez(seg(t, a.goutte + .6, a.goutte + 2.2)), kt0 = ez(seg(t, a.fourre - .4, a.fourre + 1.2)), kp = 1 - kt0;
      const kt = kt0 * (v ? 1 - ez(seg(t, a.nagent - .4, a.nagent + .4)) : 1);
      Nat.fond('PRetang', () => { Nat.ciel(v ? 2.6 : 1.5); Nat.collines(v ? 2.6 : 1.5, 1.1, '#93ad74', 2); Nat.quenouilles(v ? -4.6 : -10.6, v ? 1.4 : .5, v ? 2.4 : 3.0, 0, { n: 5 }); });
      Nat.eau(v ? 2.6 : 1.5, D.bords.b - .5, t, { al: .95, n: 14 });
      if (kp > .02) D.groupe(kp, () => { /* the pipette and its drop */
        const px = v ? -1.8 : -8.2, py = v ? 4.2 : 3.2, kg = show(t, a.goutte - .2);
        D.plaque(px, py, .42, 2.1, '#b9d6e2', kg, .16); D.plaque(px, py, .26, 1.9, '#eaf6fa', kg, .12);
        D.ligne([[px, py - 1.05], [px, py - 1.62]], '#b9d6e2', .22, kg); D.ligne([[px, py - 1.05], [px, py - 1.56]], '#eaf6fa', .10, kg);
        D.plaque(px, py + 1.42, .62, .82, '#8a9aa4', kg, .22); D.plaque(px - .12, py + 1.52, .18, .34, '#b7c4cc', kg, .08);
        const kd = ez(seg(t, a.goutte + .3, a.goutte + 1.4)), dy = L(py - 1.6, v ? 2.9 : 1.8, kd);
        D.ligne(PRcercle(px, dy, .26, .30), '#8fc8dd', .07, kg, { ferme: 1, plein: '#d8eef7' });
        nom(_('une goutte', 'one drop'), px + (v ? 1.9 : 2.2), py + .3, [px + .3, py - .2], kg, TU);
      });
      if (kt > .02) D.groupe(kt, () => { /* not one branch of the tree */
        const tx = v ? 0 : -8.4, ty = v ? 1.9 : -2.6, th = v ? 2.6 : 5.0;
        D.plaque(tx, ty + th * .55, th * 1.25, th * 1.35, '#ffffff', .86, .3);
        PRarbre(tx, ty, th, 1, [[-.48, 1.0, PRVERT], [-.14, 1.02, PRVIO], [.12, 1.0, PROR], [.46, 1.0, PRBLEU], [-.30, .80, '#b23a2e']]);
        pil(_('pas une seule branche', 'not one single branch'), tx, v ? ty + th * 1.42 : ty - .8, 1, { ...VI, size: v ? .44 : .52 });
      });
      const lx = v ? 0 : 4.6, ly = v ? -2.2 : .2, r = v ? 2.9 : 3.6;
      D.loupe(null, lx, ly, r * pop(kl), kl, () => {
        Nat.bande(r, -r, ['#eef7f4', '#dceeea']);
        const B = [['paramecie', -.42, .40, .90, .30], ['euglene', .46, .46, .34, 1.1], ['stentor2', .50, -.44, .52, -.5], ['closterium', -.50, -.42, .74, .25], ['vorticelle', .04, -.02, .40, 0], ['arcelle', .62, .04, .30, 0]];
        B.forEach(([n, u, w, s, rot], i) => {
          const dx = .10 * Math.sin(t * .45 + i * 1.7), dy = .08 * Math.cos(t * .38 + i * 2.3);
          Bio.img(n, (u + dx) * r, (w + dy) * r, s * r, { al: .96, rot: rot + .12 * Math.sin(t * .3 + i) });
        });
        const kc = show(t, a.cellule - .1);
        if (kc > .02) { D.ball('#2d5c84', -.08 * r, -.02 * r + .04 * r, .055 * r, kc * .9); D.nom(_('un noyau', 'a nucleus'), .30 * r, -.52 * r, [-.05 * r, .0 * r], { al: show(t, a.noyau - .1), size: v ? .40 : .46, ...BL }); }
      }, { bg: '#eef7f4' });
      pil(_('une seule cellule', 'a single cell'), lx, ly + r + (v ? .5 : .55), show(t, a.cellule - .2), { ...VE, size: v ? .46 : .54 });
      pil(_('les protistes', 'the protists'), lx, ly - r - (v ? .55 : .6), show(t, a.protistes - .1), { ...VI, size: v ? .5 : .6 });
      const kn = show(t, a.nagent - .1);
      if (kn > .02) [[_('nage', 'swims'), a.nagent, VE], [_('rampe', 'crawls'), a.rampent, OR], [_('dérive', 'drifts'), a.deriver, TU]].forEach(([s, tt, o], i) =>
        pil(s, v ? -4.4 + i * 4.4 : 10.2, v ? 5.2 : 2.2 - i * 1.25, show(t, tt - .1), { ...o, size: v ? .44 : .5 }));
    },

    /* three ways of moving */
    1(t) {
      const v = D.v; pale();
      const COL = [[_('les cils', 'cilia'), b.cils, VE, 'paramecie'], [_('le flagelle', 'the flagellum'), b.flagelle, BL, 'euglene2'], [_('les pseudopodes', 'pseudopods'), b.pseudopode, OR, 'arcelle']];
      COL.forEach(([s, tt, o, ph], i) => {
        const k = ez(seg(t, tt - 1.0, tt + .4)); if (k < .02) return;
        const x = v ? 0 : -7.8 + i * 7.8, y = v ? 3.4 - i * 3.7 : .5, sc = v ? 1 : 1.25;
        D.groupe(k, () => {
          if (i === 0) PRpara(x - (v ? 1.1 : 1.3), y, 1.5 * sc, t, { vac: 0, nourri: 2 });
          if (i === 1) PReug(x - (v ? 1.1 : 1.3), y, 1.45 * sc, t, { rot: 1.1 });
          if (i === 2) PRamibe(x - (v ? 1.1 : 1.3), y, 1.05 * sc, t, { proie: ez(seg(t, b.manger - .2, b.vacuole + .6)) });
          Bio.img(ph, x + (v ? 2.4 : 2.9), y + (v ? .4 : .9), (v ? 1.9 : 2.4), { al: .95 });
          pil(s, x + (v ? 2.4 : 2.9), y - (v ? 1.1 : 1.2), 1, { ...o, size: v ? .46 : .54 });
        });
      });
      const km = show(t, b.manger - .1);
      if (km > .02) nom(_('vacuole digestive', 'food vacuole'), v ? -2.2 : 9.2, v ? -2.3 : -2.6, [v ? -1.1 : 6.3, v ? -4.0 : .5], km, OR);
      const kt = show(t, b.lumiere - .1);
      if (kt > .02) D.groupe(kt, () => {
        const sx = v ? 4.2 : 1.4, sy = v ? 1.7 : 3.2;
        D.ball('#ffd978', sx, sy, v ? .42 : .52, 1); for (let i = 0; i < 8; i++) { const ang = i / 8 * 6.283; D.ligne([[sx + .6 * Math.cos(ang), sy + .6 * Math.sin(ang)], [sx + .95 * Math.cos(ang), sy + .95 * Math.sin(ang)]], '#f2c04a', .09, .9); }
        pil(_('ils vont vers la lumière : un tactisme', 'they move toward light: a taxis'), v ? 0 : 1.4, v ? 5.4 : -3.3, show(t, b.tactisme - .1), { ...OR, size: v ? .42 : .5 });
      });
    },

    /* feeding on light, hunting, or both */
    2(t) {
      const v = D.v, kn = ez(seg(t, c.noir - .6, c.noir + 1.0)), nuit = kn * (1 - ez(seg(t, c.mixo - .6, c.mixo + .6)));
      Nat.bande(D.bords.h + .5, D.bords.b - .5, nuit > .5 ? ['#2f3f52', '#1d2a38'] : ['#eef7f0', '#d9ecdd'], 1);
      if (nuit > .02 && nuit <= .5) Nat.bande(D.bords.h + .5, D.bords.b - .5, ['#2f3f52', '#1d2a38'], nuit * 2);
      const ex = v ? 0 : 4.2, ey = v ? -1.6 : 0, k = 1 - .62 * nuit;
      const kc = show(t, c.chloro - .4);
      if (kc > .02) D.groupe(kc, () => {
        PReug(ex, ey, v ? 1.9 : 2.5, t, { rot: 1.25, k });
        const sx = ex + (v ? 2.6 : 4.6), sy = ey + (v ? 3.0 : 2.6);
        D.ball(nuit > .5 ? '#9fb0c4' : '#ffd978', sx, sy, v ? .50 : .62, 1 - nuit * .5);
        for (let i = 0; i < 9; i++) { const ang = i / 9 * 6.283; D.ligne([[sx + .72 * Math.cos(ang), sy + .72 * Math.sin(ang)], [sx + 1.12 * Math.cos(ang), sy + 1.12 * Math.sin(ang)]], '#f2c04a', .10, (1 - nuit) * .9); }
        nom(_('chloroplastes', 'chloroplasts'), ex + (v ? 2.5 : 4.4), ey - (v ? 1.4 : .6), [ex + (v ? .35 : .45), ey + .2], show(t, c.chloro - .1), VE);
        nom(_('stigmate', 'eyespot'), ex - (v ? 2.3 : 3.4), ey + (v ? 1.9 : 2.2), [ex - (v ? .25 : .32), ey + (v ? 1.3 : 1.7)], show(t, c.stigmate - .1), RO);
        if (nuit > .3) { const km2 = show(t, c.mange - .1); for (let i = 0; i < 4; i++) { const u = mod(t * .35 + i * .25, 1); D.ball('#8aa85e', ex - (v ? 1.6 : 2.2) + u * (v ? 1.2 : 1.7), ey - (v ? 1.1 : 1.4) + .5 * Math.sin(u * 3 + i), .13, km2 * nuit * (1 - u * .5)); } }
      });
      const kh = show(t, c.chassent - .5);
      if (kh > .02) D.groupe(kh, () => {
        const px = v ? 0 : -7.4, py = v ? 3.4 : 1.4;
        PRpara(px, py, v ? 1.4 : 1.9, t, { nourri: 3 });
        for (let i = 0; i < 6; i++) { const u = mod(t * .30 + i * .17, 1); D.ball('#7a6ba8', px - (v ? 2.2 : 3.0) + u * (v ? 1.5 : 2.0), py - .4 + .6 * Math.sin(u * 4 + i * 2), .10, kh * (1 - u) * .9); }
        pil(_('elle chasse des bactéries', 'it hunts bacteria'), px, py - (v ? 1.5 : 1.9), show(t, c.avalent - .1), { ...VI, size: v ? .44 : .5 });
      });
      pil(_('mixotrophe : les deux à la fois', 'mixotroph: both at once'), v ? 0 : 4.2, v ? -5.2 : -3.4, show(t, c.mixo - .1), { ...VE, size: v ? .46 : .56 });
      if (nuit > .3) pil(_('dans le noir', 'in the dark'), v ? 0 : -7.4, v ? 5.2 : 3.5, nuit, { bg: '#3d4f63', fg: '#eaf2f8', size: v ? .44 : .5 });
    },

    /* glass shells, and half of the oxygen */
    3(t) {
      const v = D.v, ko = ez(seg(t, d.phyto - 1.0, d.phyto + .5)), kb = 1 - ko;
      if (kb > .02) D.groupe(kb, () => {
        eau();
        const bx = v ? 0 : -5.6, by = v ? 2.2 : .4, s = v ? 2.1 : 2.8, ou = ez(seg(t, d.boite - .4, d.boite + 1.4));
        PRdiat(bx, by, s, 1, ou, t);
        nom(_('silice : du verre', 'silica: glass'), bx - (v ? 2.4 : 4.2), by + (v ? 2.0 : 1.6), [bx - s * .5, by + s * .3], show(t, d.verre - .1), TU);
        pil(_('deux moitiés qui s’emboîtent', 'two halves that fit together'), bx, by - (v ? 2.3 : 2.6), show(t, d.boite - .1), { ...BL, size: v ? .44 : .52 });
        const kp = show(t, d.micro - .2);
        [['diat_lune', v ? -2.6 : 5.2, v ? -3.2 : 2.4, v ? 2.6 : 4.2], ['diat_ruban', v ? 2.4 : 9.6, v ? -3.0 : .4, v ? 2.2 : 3.4], ['diat_rond', v ? -.2 : 5.6, v ? -5.0 : -2.2, v ? 2.0 : 3.0]].forEach(([n, x, y, w], i) =>
          Bio.img(n, x, y, w, { al: kp * .97, rot: .1 * Math.sin(t * .3 + i) }));
        pil(_('de 2 à 200 µm', 'from 2 to 200 µm'), v ? 2.2 : 9.3, v ? -4.6 : -2.4, show(t, d.micro - .1), { ...OR, size: v ? .42 : .5 });
      });
      if (ko > .02) D.groupe(ko, () => {
        Nat.mer(t, { y: v ? 4.4 : 3.0 });
        const n = v ? 60 : 110;
        for (let i = 0; i < n; i++) {
          const x = (hasard(i * 3 + 1) - .5) * (v ? 11 : 23), y0 = (hasard(i * 3 + 2) - .5) * (v ? 9 : 7), kc = show(t, d.coule - .1);
          const y = y0 - kc * mod(t * .5 + hasard(i) * 4, 4) * .8;
          const s = .09 + .06 * hasard(i + 7), c = i % 5 === 0 ? '#9fcf6a' : i % 5 === 1 ? '#d9bc5a' : '#dcf0f6';
          D.ball_([x + .25 * Math.sin(t * .4 + i), y], s, c, .9);
        }
        pil(_('le phytoplancton', 'the phytoplankton'), v ? 0 : -7.4, v ? 5.0 : 3.6, show(t, d.phyto - .1), { ...TU, size: v ? .46 : .56 });
        const km = show(t, d.moitie - .2);
        if (km > .02) {
          const gx = v ? 0 : 5.4, gy = v ? 1.8 : 1.4, gw = v ? 4.6 : 8.2;
          D.big(_('la moitié de l’oxygène', 'half of the oxygen'), gx, gy + (v ? 1.5 : 1.5), v ? .60 : .80, km, { c: '#10465c', w: 700 });
          D.plaque(gx - gw / 4, gy, gw / 2 * km, v ? .70 : .85, '#4f9fc4', km, .16); D.plaque(gx + gw / 4, gy, gw / 2 * km, v ? .70 : .85, '#7fae63', km, .16);
          pil(_('océan', 'ocean'), gx - gw / 4, gy, km, { bg: '#ffffff', fg: '#10465c', size: v ? .42 : .5 });
          pil(_('terre', 'land'), gx + gw / 4, gy, km, { bg: '#ffffff', fg: '#2c5c22', size: v ? .42 : .5 });
          pil(_('une respiration sur deux', 'one breath in two'), gx, gy - (v ? 1.2 : 1.3), show(t, d.deux2 - .1), { ...VE, size: v ? .44 : .54 });
        }
        pil(_('le carbone part au fond', 'the carbon sinks'), v ? 0 : -7.4, v ? -5.2 : -3.4, show(t, d.carbone - .1), { ...BL, size: v ? .44 : .52 });
      });
    },

    /* blooms, red tides and closed harvests */
    4(t) {
      const v = D.v, kf = ez(seg(t, e.fleur - 1.2, e.maree + .6)), kn = ez(seg(t, e.secoue - .5, e.secoue + .8)), kj = 1 - ez(seg(t, e.poison - .8, e.poison + .4));
      const nuit = kn * kj;
      Nat.bande(D.bords.h + .5, v ? 1.6 : 1.0, nuit > .4 ? ['#1b2a42', '#24405e'] : ['#cfe6f3', '#eaf4f8'], 1);
      const C0 = ['#bfe0ef', '#7fb7d3', '#4b8fb4'], C1 = ['#e2a48c', '#c05f4a', '#8e2f2a'], CN = ['#2a4766', '#16304a', '#0d2338'];
      const mel = (A, B, k) => A.map((q, i) => { const h = s2 => [1, 3, 5].map(j => parseInt(s2.slice(j, j + 2), 16)), p = h(q), r = h(B[i]); return '#' + p.map((u, j) => Math.round(L(u, r[j], k)).toString(16).padStart(2, '0')).join(''); });
      Nat.eau(v ? 1.6 : 1.0, D.bords.b - .5, t, { c: nuit > .02 ? mel(mel(C0, C1, kf), CN, nuit) : mel(C0, C1, kf) });
      const n = Math.round(kf * (v ? 70 : 140));
      for (let i = 0; i < n; i++) {
        const x = (hasard(i * 5 + 1) - .5) * (v ? 11 : 23), y = -(v ? .2 : .6) - hasard(i * 5 + 2) * (v ? 5 : 3.2), s = .07 + .05 * hasard(i + 3);
        const br = nuit > .1 ? .35 + .65 * Math.max(0, Math.sin(t * 2.2 - x * .7)) : 0;
        D.ball_([x + .18 * Math.sin(t * .5 + i), y], s, nuit > .1 ? (br > .55 ? '#9fe8ff' : '#2f6f94') : '#b4452f', .85);
      }
      if (kf > .2 && nuit < .3) {
        Bio.img('ceratium', v ? -3.2 : -8.4, v ? -2.6 : -1.4, v ? 2.6 : 3.8, { al: kf * .95, rot: .4 });
        Bio.img('noctiluque', v ? 3.2 : 9.6, v ? -3.6 : -2.6, v ? 2.2 : 2.9, { al: kf * .9 });
      }
      if (nuit > .3) Bio.photo('noctiluca', v ? 0 : 0, v ? -1.6 : -.6, v ? 8.4 : 12.4, v ? 5.0 : 5.4, { al: nuit, r: .2 });
      pil(_('une fleur d’eau', 'an algal bloom'), v ? 0 : -7.6, v ? 4.4 : 3.3, show(t, e.fleur - .1) * (1 - nuit), { ...VE, size: v ? .46 : .56 });
      pil(_('une marée rouge', 'a red tide'), v ? 0 : 4.4, v ? 3.4 : 3.3, show(t, e.maree - .1) * (1 - nuit), { ...RO, size: v ? .46 : .56 });
      pil(_('elles s’allument quand on les secoue', 'they light up when shaken'), v ? 0 : 0, v ? 4.6 : 3.4, nuit, { bg: '#17324a', fg: '#bfeaff', size: v ? .42 : .52 });
      const kp = show(t, e.poison - .3);
      if (kp > .02) D.groupe(kp, () => {
        const mx = v ? -2.4 : -7.2, my = v ? -3.2 : -1.8;
        Bio.img('petoncle', mx, my, v ? 2.8 : 4.0, { al: .95 });
        for (let i = 0; i < 7; i++) D.ball(PRVIO, mx - 1.0 + hasard(i * 3) * 2.0, my - .4 + hasard(i * 3 + 1) * .9, .11, .85 * kp);
        nom(_('le poison reste dans le mollusque', 'the poison stays in the shellfish'), v ? 1.0 : -1.6, v ? -5.2 : -3.4, [mx + .5, my - .4], kp, { ...VI, size: v ? .40 : .48 });
        const kc = show(t, e.cuisson - .1);
        if (kc > .02) { const cx = v ? 3.0 : 5.6, cy = v ? -2.4 : -.8; PRpot(cx, cy, v ? 1.7 : 2.2, kc, t, 1); D.croix(cx, cy, v ? .9 : 1.1, kc, '#b23a2e'); pil(_('la cuisson ne le détruit pas', 'cooking does not destroy it'), cx, cy - (v ? 1.5 : 1.9), kc, { ...RO, size: v ? .40 : .48 }); }
      });
      const kz = show(t, e.ferme - .2);
      if (kz > .02) D.groupe(kz, () => {
        const zx = v ? 0 : 8.6, zy = v ? 2.0 : 2.4;
        D.plaque(zx, zy, v ? 4.2 : 5.0, v ? 1.5 : 1.8, '#ffffff', 1, .2); D.plaque(zx, zy, v ? 3.9 : 4.7, v ? 1.2 : 1.5, '#f6e3df', 1, .16);
        D.big(_('récolte fermée', 'harvest closed'), zx, zy + (v ? .1 : .12), v ? .46 : .56, 1, { c: '#8f1f1b', w: 700 });
        pil(_('1987 : 153 personnes malades, Î.-P.-É.', '1987: 153 people ill, P.E.I.'), zx, zy - (v ? 1.3 : 1.5), show(t, e.mil - .1), { ...OR, size: v ? .40 : .48 });
      });
    },

    /* the two that make people ill */
    5(t) {
      const v = D.v, kg = ez(seg(t, f.giardia - 1.0, f.giardia + .4)), kp = 1 - kg;
      if (kp > .02) D.groupe(kp, () => {
        pale();
        const mx = v ? -2.8 : -9.0, my = v ? 3.6 : 2.2;
        Bio.img('moustique', mx, my, v ? 3.4 : 5.2, { al: .97, miroir: 1 });
        pil(_('femelle anophèle', 'female Anopheles'), mx, my - (v ? 1.8 : 2.2), show(t, f.femelle - .1), { ...OR, size: v ? .42 : .5 });
        const bx = v ? 2.4 : -1.6, by = v ? -1.0 : -3.4;
        Bio.pose('ado', bx, by, v ? 1.1 : 1.6, { hm: v ? 3.6 : 5.6, al: .95 });
        const kf = show(t, f.foie - .1);
        if (kf > .02) { /* the liver, with the parasite multiplying inside */
          const fx = bx + (v ? .35 : .5), fy = by + (v ? 2.0 : 3.0);
          D.loupe(null, v ? -2.6 : 3.8, v ? -2.4 : .8, v ? 2.1 : 2.4, kf, () => {
            const r = v ? 2.1 : 2.4; Nat.bande(r, -r, ['#f6e7e2', '#eed6cf']);
            D.ligne(PRcercle(0, .1 * r, .62 * r, .42 * r, 30, .12), '#8d4436', .10 * r, 1, { ferme: 1, plein: '#a9564a' });
            const nn = Math.round(2 + 8 * show(t, f.foie + .4));
            for (let i = 0; i < nn; i++) D.ball('#efd27a', (hasard(i * 3) - .5) * .9 * r, .1 * r + (hasard(i * 3 + 1) - .5) * .55 * r, .055 * r, .95);
          }, { bg: '#f6e7e2' });
          pil(_('le foie', 'the liver'), v ? -2.6 : 3.8, v ? -4.8 : -1.9, kf, { ...RO, size: v ? .42 : .5 });
          D.arrow(bx + (v ? .3 : .45), fy, v ? -1.4 : 2.2, v ? -1.8 : 1.0, kf * .8, '#8f1f1b', .07);
        }
        const kb = show(t, f.globules - .1);
        if (kb > .02) {
          const gx = v ? 2.6 : 9.4, gy = v ? -3.0 : .6, r = v ? .52 : .66;
          for (let i = 0; i < 6; i++) { const ang = i / 6 * 6.283 + t * .25; PRglob(gx + Math.cos(ang) * (v ? 1.5 : 1.9), gy + Math.sin(ang) * (v ? 1.3 : 1.6), r, kb, i === 0 || i === 3 ? show(t, f.globules + .5) : 0); }
          pil(_('puis les globules rouges', 'then the red blood cells'), gx, gy - (v ? 2.4 : 2.8), kb, { ...RO, size: v ? .40 : .48 });
        }
        const kc = show(t, f.cas - .1);
        if (kc > .02) { const cx = v ? 0 : 1.0, cy = v ? 5.2 : 3.4; D.big(_(fmt(287) + ' millions de cas · ' + fmt(634000) + ' morts (2025)', fmt(287) + ' million cases · ' + fmt(634000) + ' deaths (2025)'), cx, cy, v ? .42 : .58, kc, { c: '#6d2018', w: 700 }); }
      });
      if (kg > .02) D.groupe(kg, () => {
        Nat.fond('PRlac', () => { Nat.ciel(v ? 2.2 : 1.2); Nat.collines(v ? 2.2 : 1.2, 1.3, '#7f9d68', 2); });
        Nat.eau(v ? 2.2 : 1.2, D.bords.b - .5, t, { al: .95, n: 22 });
        const gx = v ? 0 : -5.4, gy = v ? 1.0 : -.8;
        [[-1.5, 1.0], [.9, 1.5], [-.3, -.5], [1.9, -1.2], [-2.1, -1.6]].forEach(([u, w2], i) =>
          PRgiardia(gx + u * (v ? 1.5 : 2.3), gy + w2 * (v ? 1.1 : 1.3), v ? .80 : 1.0, t + i, .95, -1.57 + .45 * Math.sin(t * .3 + i)));
        pil(_('Giardia, dans les lacs et les rivières', 'Giardia, in lakes and rivers'), gx, v ? 4.2 : 3.2, show(t, f.canada - .1), { ...VI, size: v ? .44 : .54 });
        const kb = show(t, f.bouillir - .2);
        if (kb > .02) { const cx = v ? 0 : 7.4, cy = v ? -3.4 : -.4; PRpot(cx, cy, v ? 2.2 : 2.8, kb, t, 1); pil(_('faire bouillir ou filtrer', 'boil it or filter it'), cx, cy - (v ? 1.8 : 2.2), kb, { ...VE, size: v ? .44 : .52 }); }
        pil(_('des diarrhées pendant des semaines', 'diarrhea for weeks'), v ? 0 : -5.4, v ? 5.3 : -3.4, show(t, f.intestin - .1), { ...RO, size: v ? .42 : .5 });
      });
    },

    /* giants and blobs */
    6(t) {
      const v = D.v, k1 = 1 - ez(seg(t, g.physarum - 1.0, g.physarum - .1)), k2 = ez(seg(t, g.physarum - 1.0, g.physarum - .1)) - ez(seg(t, g.mildiou - 1.0, g.mildiou - .1)), k3 = ez(seg(t, g.mildiou - 1.0, g.mildiou - .1));
      if (k1 > .02) D.groupe(k1, () => {
        Nat.mer(t, { y: v ? 5.2 : 3.6 });
        const base = v ? -5.4 : -4.0;
        [[-4.2, 7.4, 0], [-1.0, 8.6, 1], [3.4, 7.8, 2]].forEach(([x, h, n], i) => { if (v && i > 1) return; Nat.laminaire(v ? x * .55 : x * 2.4, base, v ? h * .95 : h * 1.05, t, { n, w: v ? .8 : 1 }); });
        Bio.img('loutre_c', v ? 1.4 : 7.4, v ? 3.0 : 1.8, v ? 4.0 : 6.4, { al: .97 });
        Bio.img('oursin', v ? -3.0 : -9.2, v ? -4.4 : -3.0, v ? 2.2 : 3.0, { al: .95 });
        pil(_('les laminaires : des algues brunes', 'kelps: brown algae'), v ? 0 : -5.0, v ? 4.4 : 3.3, show(t, g.lami - .1), { ...OR, size: v ? .44 : .54 });
        pil(_('jusqu’à 45 cm par jour', 'up to 45 cm a day'), v ? 0 : 6.6, v ? -5.2 : -3.4, show(t, g.cm - .1), { ...VE, size: v ? .44 : .52 });
      });
      if (k2 > .02) D.groupe(k2, () => {
        pale(); Nat.terre(v ? -3.6 : -2.4, D.bords.b - .5);
        const lx = v ? 0 : -1.0, ly = v ? -2.6 : -1.6;
        D.plaque(lx, ly, v ? 7.0 : 11.0, v ? 1.1 : 1.3, '#8a6a46', 1, .3);
        Bio.photo('fuligo', lx - (v ? 1.6 : 3.2), ly + (v ? 1.5 : 1.7), v ? 3.6 : 5.4, v ? 2.4 : 3.2, { r: .25 });
        Bio.photo('physarum', lx + (v ? 2.2 : 3.6), ly + (v ? 1.5 : 1.7), v ? 3.0 : 4.4, v ? 2.4 : 3.2, { r: .25 });
        pil(_('une seule cellule, des milliers de noyaux', 'one single cell, thousands of nuclei'), lx, v ? 3.4 : 2.6, show(t, g.geante - .1), { ...VI, size: v ? .42 : .54 });
        pil(_('le physarum, un myxomycète', 'Physarum, a slime mould'), lx, ly - (v ? 1.4 : 1.6), show(t, g.physarum - .1), { ...OR, size: v ? .42 : .5 });
      });
      if (k3 > .02) D.groupe(k3, () => {
        pale(); Nat.terre(v ? -3.2 : -2.2, D.bords.b - .5);
        Bio.img('patate2', v ? -2.6 : -8.0, v ? .4 : -.4, v ? 4.0 : 6.0, { al: .95 });
        Bio.photo('mildiou', v ? 1.6 : 2.4, v ? .6 : .2, v ? 5.0 : 7.6, v ? 3.4 : 4.6, { r: .25 });
        pil(_('le mildiou : un oomycète, pas un champignon', 'late blight: an oomycete, not a fungus'), v ? 0 : 2.4, v ? 4.2 : 3.3, show(t, g.oomycete - .1), { ...VI, size: v ? .42 : .54 });
        pil(_('Irlande, 1845 : près d’un million de morts', 'Ireland, 1845: nearly a million dead'), v ? 0 : 2.4, v ? -4.2 : -3.4, show(t, g.irlande - .1), { ...RO, size: v ? .42 : .52 });
      });
    },

    bilan(t) {
      const v = D.v; pale();
      const T = [[_('une cellule, un noyau', 'one cell, one nucleus'), z.cellule3, VE], [_('cils, flagelle ou pseudopodes', 'cilia, flagellum or pseudopods'), z.trois, BL], [_('la moitié de l’oxygène', 'half of the oxygen'), z.oxygene, TU], [_('un fourre-tout, pas un groupe', 'a catchall, not a group'), z.groupe, VI]];
      T.forEach(([s, tt, o], i) => {
        const k = ez(seg(t, tt - .7, tt + .4)); if (k < .02) return;
        const x = v ? 0 : -8.4 + i * 5.6, y = v ? 4.0 - i * 2.9 : .6;
        D.groupe(k, () => {
          D.plaque(x, y, v ? 9.6 : 5.0, v ? 2.3 : 4.2, '#ffffff', .92, .24);
          if (i === 0) PRpara(x - (v ? 2.6 : 0), y + (v ? 0 : 1.0), v ? .95 : 1.5, t, { vac: 1 });
          if (i === 1) { PReug(x - (v ? 3.0 : 1.4), y + (v ? 0 : 1.0), v ? .75 : 1.0, t, { rot: 1.3 }); PRamibe(x - (v ? 1.3 : -1.2), y + (v ? 0 : 1.0), v ? .55 : .75, t, {}); }
          if (i === 2) { for (let q = 0; q < 10; q++) D.ligne(PRcercle(x - (v ? 3.0 : 1.5) + (q % 5) * (v ? .8 : .75), y + (v ? -.4 : .4) + (q < 5 ? .55 : -.1), .17, .11), '#cfe6ee', .08, 1, { ferme: 1, plein: '#e9f5f9' }); }
          if (i === 3) PRarbre(x - (v ? 3.0 : 0), y + (v ? -.9 : .0), v ? 1.9 : 2.4, 1, [[-.48, 1.0, PRVERT], [-.14, 1.02, PRVIO], [.12, 1.0, PROR], [.46, 1.0, PRBLEU]]);
          pil(s, v ? x + 1.4 : x, v ? y : y - 1.5, 1, { ...o, size: v ? .42 : .46, w: v ? 7.4 : 4.6 });
        });
      });
    }
  };
}

const PLANCHES = {
  paramecie: d => Bio.avec(d, () => {
    const s = 4.4, t = 2.3;
    PRpara(-.2, 0, s, t, { vac: 1, nourri: 0, ph: 1.4 });
    D.ball('#6a8f3a', -1.5, -.55, .34, 1); D.ball('#6a8f3a', .9, -.35, .30, 1);
    D.ligne([[1.5, -1.25], [.3, -.75], [-.5, -.55]], '#7fb0a0', .16, .9);
  })
};
