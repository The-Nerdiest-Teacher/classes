/* "Les bactéries et les archées": a spoonful of yogurt, three shapes and two walls, binary fission, a gene given away, eating everything, the endospore, the archaea. */
Viv.charge('yogourt cuillere coque strepto staphylo cyano_fil coli_vide paroi_epaisse paroi_mince gram spore_ouverte nodosites fumeur miel salade archee_carree coli coli_ouverte archee_ouverte cyano_ouverte spirille animale ado gelule ribosome');
Bio.charge('photos/bison photos/trefle_rouge /bio/outils/animaux/vache1');
const BAVI = '#7d5fc4', BAROSE = '#d9527e', BAOR = '#e8a92f', BAVER = '#2e7d46', BABLEU = '#3f63e8', BAROU = '#c62f2b', BAPAR = '#d8ae4c', BAMEM = '#4f86c6', BAEAU = '#e4f2e6';
const BAmix = (a, b, k) => { const h = q => [1, 3, 5].map(i => parseInt(q.slice(i, i + 2), 16)), A = h(a), B = h(b); return '#' + A.map((q, i) => Math.round(L(q, B[i], k)).toString(16).padStart(2, '0')).join(''); };
const BAcercle = (x, y, r, n = 48) => Array.from({ length: n }, (_, i) => [x + r * Math.cos(i / n * 2 * Math.PI), y + r * Math.sin(i / n * 2 * Math.PI)]);
/* the outline of a rod: (x, y) its middle, l the half length of the straight part, R its radius, p = how much it is pinched in the middle (0 to 1) */
const BAform = (x, y, l, R, p = 0, n = 26) => {
  const q = u => 1 - p * Math.exp(-(u * u) / (.10 + .02)), P = [];
  for (let i = 0; i <= n; i++) { const a = Math.PI / 2 - Math.PI * i / n; P.push([x + l + R * Math.cos(a), y + R * Math.sin(a)]); }
  for (let i = 1; i < 14; i++) { const u = l - 2 * l * i / 14; P.push([x + u, y - R * q(u / Math.max(l, .01))]); }
  for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 - Math.PI * i / n; P.push([x - l + R * Math.cos(a), y + R * Math.sin(a)]); }
  for (let i = 1; i < 14; i++) { const u = -l + 2 * l * i / 14; P.push([x + u, y + R * q(u / Math.max(l, .01))]); }
  return P;
};
/* a bacterium drawn by hand: wall, membrane, inside. o: { al, p pinch, c colour of the wall, rose = gram negative, cils, lu light inside } */
const BAbac = (x, y, l, R, o = {}) => {
  const al = o.al ?? 1; if (al < .02) return [];
  const P = BAform(x, y, l, R, o.p || 0), mur = o.c || BAPAR, dedans = o.dedans || BAEAU;
  if (o.cils) { const n = o.cils, u = Bio.route([...P, P[0]]); for (let i = 0; i < n; i++) { const [i0, j0, ang] = u.en((i + .5) / n); D.ligne([[i0, j0], [i0 + .30 * R * Math.cos(ang + 1.57), j0 + .30 * R * Math.sin(ang + 1.57)]], '#8fcfae', .035, al * .8); } }
  D.ligne(P, mur, R * .30, al, { ferme: 1, plein: dedans });
  D.ligne(BAform(x, y, l, R - R * .26, o.p || 0), BAMEM, R * .13, al, { ferme: 1 });
  if (o.rose) D.ligne(BAform(x, y, l, R + R * .17, o.p || 0), '#5fae86', R * .09, al * .9, { ferme: 1 });
  return P;
};
/* the ring of DNA of a bacterium: r its radius, k = 1 fully drawn */
const BAadn = (x, y, r, al = 1, c = BABLEU, w = .085, ph = 0) => { if (al < .02) return; D.ligne(Array.from({ length: 72 }, (_, i) => { const a = i / 72 * 2 * Math.PI, q = 1 + .13 * Math.sin(7 * a + ph) + .09 * Math.sin(3 * a - ph * .6); return [x + r * q * Math.cos(a), y + r * q * Math.sin(a) * .82]; }), c, w, al, { ferme: 1 }); };
/* a plasmid: a small ring */
const BAplas = (x, y, r, al = 1, c = BAROU) => { if (al < .02) return; D.ligne(Array.from({ length: 44 }, (_, i) => { const a = i / 44 * 2 * Math.PI, q = 1 + .09 * Math.sin(3 * a); return [x + r * q * Math.cos(a), y + r * q * Math.sin(a) * .88]; }), c, r * .30, al, { ferme: 1 }); };
/* a few dots inside a cell */
const BAribo = (x, y, l, R, n, al = 1, c = '#c07a48') => { if (al < .02) return; for (let i = 0; i < n; i++) { const u = hasard(i * 3 + 1) * 2 - 1, w = hasard(i * 3 + 2) * 2 - 1; D.ball_([x + u * l * .95, y + w * (R - .22)], R * .11, c, al * .9); } };
/* only the left (s = -1) or the right (s = 1) of the line x */
const BAmoitie = (x, s, f) => { const g = D.g; g.save(); g.beginPath(); if (s < 0) g.rect(-1e4, -1e4, 1e4 + D.X(x) + .5, 3e4); else g.rect(D.X(x) - .5, -1e4, 2e4, 3e4); g.clip(); f(); g.restore(); };
const BAoui = (x, y, s, al = 1) => { if (al < .02) return; const P = [[x - .42 * s, y + .02 * s], [x - .10 * s, y - .32 * s], [x + .46 * s, y + .40 * s]]; D.ligne(P, '#fff', .27 * s, al); D.ligne(P, BAVER, .17 * s, al); };
/* a bubble rising: i its number, t the time */
const BAbulle = (x, y0, y1, t, i, r, al = 1, c = '#ffffff') => { const u = mod(t * .34 + i * .37, 1); D.ball_([x + .22 * Math.sin(u * 7 + i), L(y0, y1, u)], r * (.6 + .5 * u), c, al * .55 * Math.sin(u * Math.PI) * 1.6); };
/* a flat jar, a pot or a block of ice, drawn simply around (x, y) */
const BAsymb = (n, x, y, s, al = 1) => {
  if (al < .02) return;
  if (n === 'feu') {
    for (let i = 0; i < 3; i++) { const u = (i - 1) * .30 * s; D.ligne([[x + u - .06 * s, y + .76 * s], [x + u + .12 * s, y + 1.06 * s], [x + u - .02 * s, y + 1.34 * s]], '#c3ccd4', .10 * s, al * .9); }
    D.plaque(x, y - .06 * s, 1.44 * s, 1.30 * s, '#9fa9b4', al, .16 * s); D.plaque(x, y - .10 * s, 1.24 * s, 1.10 * s, '#c9d2da', al, .12 * s);
    D.plaque(x, y + .24 * s, 1.14 * s, .40 * s, '#3b7c9c', al, .07 * s);
    for (let i = 0; i < 4; i++) BAbulle(x + (i - 1.5) * .32 * s, y + .04 * s, y + .36 * s, i * 2.1, i, .08 * s, al, '#eaf6fb');
    D.plaque(x, y + .52 * s, 1.62 * s, .18 * s, '#8c97a3', al, .08 * s);
    for (let i = 0; i < 3; i++) { const u = (i - 1) * .44 * s, h = (i === 1 ? .80 : .58) * s, yb = y - .70 * s;
      D.ligne([[x + u - .26 * s, yb], [x + u - .10 * s, yb - h * .55], [x + u + .02 * s, yb - h], [x + u + .20 * s, yb - h * .45], [x + u + .26 * s, yb]], '#f0962a', .02, al, { ferme: 1, plein: '#f0962a' });
      D.ligne([[x + u - .12 * s, yb], [x + u + .01 * s, yb - h * .48], [x + u + .12 * s, yb]], '#f6d14a', .02, al, { ferme: 1, plein: '#f6d14a' }); }
  }
  if (n === 'sec') { D.ball_([x, y], .46 * s, '#f6c33c', al); for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * Math.PI; D.ligne([[x + .60 * s * Math.cos(a), y + .60 * s * Math.sin(a)], [x + .88 * s * Math.cos(a), y + .88 * s * Math.sin(a)]], '#f6c33c', .10 * s, al); } }
  if (n === 'froid') { for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI; D.ligne([[x - .72 * s * Math.cos(a), y - .72 * s * Math.sin(a)], [x + .72 * s * Math.cos(a), y + .72 * s * Math.sin(a)]], '#5aa8d8', .11 * s, al); for (const q of [-1, 1]) { const [bx, by] = [x + q * .72 * s * Math.cos(a), y + q * .72 * s * Math.sin(a)]; D.ligne([[bx, by], [bx - q * .30 * s * Math.cos(a + .6), by - q * .30 * s * Math.sin(a + .6)]], '#5aa8d8', .09 * s, al); D.ligne([[bx, by], [bx - q * .30 * s * Math.cos(a - .6), by - q * .30 * s * Math.sin(a - .6)]], '#5aa8d8', .09 * s, al); } } }
};

function creerFilm({ at, SC, _, LG }) {
  const K = (s, M) => { const o = { s: at(s, 0, 0) }; M.forEach((m, i) => m.split(' ').forEach(x => { o[x] = at(s, i, x); })); return o; };
  const a = K(0, ['cuil bact', 'sucre acide', 'quarante autant malade', 'nourrir respirer multiplier']),
    b = K(1, ['coque bacille spirille', 'chaine grappe', 'paroi gram', 'epaisse mince rose', 'penicilline rien']),
    c = K(2, ['copie pince', 'identiques asexuee', 'vingt huit', 'million jours', 'jamais nourriture arrete']),
    d = K(3, ['nouveaute mutation', 'donner plasmide', 'tube copie2 conj', 'avant apres', 'resist especes']),
    e = K(4, ['traversent oxygene', 'passent meurent', 'digerent trefle azote', 'cyano lumiere o2', 'gaz source vers']),
    f = K(5, ['spore dure', 'secheresse bouillante', 'dizaines bisons', 'miel unan', 'une survit']),
    h = K(6, ['woese ribo archees', 'membrane tiennes', 'record ocean rose', 'vache methane', 'intestin maladie']),
    z = K('bilan', ['cellule paroi', 'divise donner', 'lumiere produits spore', 'archees proches']);
  const OR = { bg: '#ffecc2', fg: '#6d4800' }, BL = { bg: '#dbe6fb', fg: '#1f3f9e' }, VE = { bg: '#d9efdf', fg: '#1d5c33' }, VI = { bg: '#e8dffa', fg: '#4a2a94' }, RO = { bg: '#f8ddd8', fg: '#8f1f1b' }, RS = { bg: '#fbdce7', fg: '#8e1f4a' };
  const pil = (s, x, y, al = 1, o = {}) => D.pill(s, x, y, { al, size: .52, ...o }), nom = (s, x, y, v, al = 1, o = {}) => D.nom(s, x, y, v, { al, size: .48, ...o });
  const pale = (al = 1) => Nat.bande(D.bords.h + .5, D.bords.b - .5, ['#f2f7f6', '#e1eeeb'], al), bleu = (al = 1) => Nat.bande(D.bords.h + .5, D.bords.b - .5, ['#e6f1f7', '#cfe4ee'], al);
  const fmt = n => LG === 'en' ? n.toLocaleString('en-CA') : n.toLocaleString('fr-CA').replace(/\u202f|\u00a0/g, ' ');

  return {
    /* a spoonful of yogurt, then the body */
    0(t) {
      const v = D.v, kz = ez(seg(t, a.cuil + .5, a.bact + .4)), kc = ez(seg(t, a.quarante - 1.2, a.quarante - .1)), kb = 1 - kc; pale();
      if (kb > .02) D.groupe(kb, () => {
        const bx = v ? 0 : -5.4, by = v ? 3.4 : -.2, bw = v ? 4.4 : 6.4;
        Bio.img('yogourt', bx, by, bw * (1 - .12 * kz)); const ka = ez(seg(t, a.s, a.s + 1.3));
        Bio.img('cuillere', L(bx + bw * 1.5, bx + bw * .30, ka), L(by + bw * .55, by + bw * .16, ka), bw * .92, { al: ka, rot: -.18 });
        const lx = v ? 0 : 5.3, ly = v ? -1.4 : .1, r = v ? 2.5 : 3.5;
        D.loupe([bx + bw * .22, by + bw * .14], lx, ly, r * pop(kz), kz, () => {
          Nat.bande(r, -r, ['#fdfaf2', '#f3ece0']); const ks = show(t, a.sucre - .3), kk = show(t, a.acide - .2);
          Bio.img('strepto', -r * .34, r * .42, r * 1.02, { al: 1, rot: -.22 }); Bio.img('strepto', r * .40, -r * .52, r * .80, { al: .9, rot: .45 });
          for (const [i, j, g] of [[-.52, -.30, .5], [.10, -.08, -.9], [.46, .34, .25], [-.16, .56, 1.2], [.62, .02, -.4]]) { const x = i * r, y = j * r; D.ligne([[x - .22 * r * Math.cos(g), y - .22 * r * Math.sin(g)], [x + .22 * r * Math.cos(g), y + .22 * r * Math.sin(g)]], BAVI, .17 * r, 1); D.ligne([[x - .14 * r * Math.cos(g), y - .14 * r * Math.sin(g) + .03 * r], [x + .10 * r * Math.cos(g), y + .10 * r * Math.sin(g) + .03 * r]], clair(BAVI, .42), .05 * r, .9); }
          if (ks > .02) { for (let i = 0; i < 7; i++) { const u = mod(t * .30 + i * .143, 1); D.ball('#ffffff', -r * .9 + u * r * 1.4, r * (.72 - .9 * u) * (i % 2 ? 1 : -1) * .5, .11 * r, ks * Math.sin(u * Math.PI) * 1.4); } }
          if (kk > .02) for (let i = 0; i < 9; i++) { const u = mod(t * .36 + i * .111, 1); D.ball(BAROU, -r * .55 + Math.cos(i * 2.1) * r * .9, -r * .2 + Math.sin(i * 2.1) * r * .7 + u * r * .5, .085 * r, kk * (1 - u) * .9); }
        }, { bg: '#fdfaf2' });
        pil(_('au moins 100 millions', 'at least 100 million'), lx, v ? ly + r + .55 : ly - r - .42, show(t, a.bact - .1), OR);
        const ks = show(t, a.sucre - .1); nom(_('sucre du lait', 'milk sugar'), v ? -3.0 : lx - r - 2.1, v ? -4.6 : ly + r * .55, [lx - r * .52, ly + r * .35], ks, BL);
        nom(_('acide', 'acid'), v ? 3.4 : lx + r + 1.5, v ? -4.6 : ly - r * .55, [lx + r * .30, ly - r * .30], show(t, a.acide - .1), RO);
      });
      if (kc > .02) D.groupe(kc, () => {
        const px = v ? -3.9 : -8.6, py = v ? 2.4 : -3.0, s = v ? 1.4 : 1.9;
        Bio.pose('ado', px, py, s, { hm: v ? 3.1 : 4.3 }); const kq = show(t, a.quarante - .1), ka = show(t, a.autant - .1);
        const gx = v ? -1.4 : -4.4, gy = v ? 4.4 : 2.6, gw = v ? 3.4 : 7.0, M = [[40, _('bactéries', 'bacteria'), BAVI, kq], [30, _('cellules humaines', 'human cells'), '#3f8fbf', ka]];
        M.forEach(([n, s2, col, k], i) => { const y = gy - i * (v ? 1.35 : 1.6), w = gw * n / 42; D.plaque(gx + w / 2, y, w * k, v ? .52 : .62, col, k, .12); D.big(_(n + ' 000 milliards', n + ' trillion'), gx + .12, y + (v ? .72 : .80), v ? .46 : .54, k, { al: 'left', w: 700, c: col }); pil(s2, gx + w * k + (v ? .1 : .2), y, k, { size: v ? .44 : .5, al: 'left', left: 1 }); });
        const km = show(t, a.malade - .2), cy = v ? 1.4 : -1.4, cw = v ? 4.2 : 6.0;
        for (let i = 0; i < 100; i++) { const q = i % 20, j = (i - q) / 20; D.ball_([gx + (v ? 1.4 : 1.0) - cw / 2 + .12 + q * cw / 20, cy + .6 - j * (v ? .38 : .44)], v ? .105 : .125, i === 47 ? BAROU : '#b9c6c6', km * (i === 47 ? 1 : .75)); }
        pil(_('moins de 1 espèce sur 100 rend malade', 'fewer than 1 species in 100 makes you sick'), v ? 0 : -1.0, cy - (v ? 1.5 : 1.7), km, { ...RO, size: v ? .44 : .52 });
        const kf = show(t, a.nourrir - .3); if (kf > .02) { const fx = v ? 0 : 8.6, fy = v ? -1.8 : 1.6; BAbac(fx, fy, v ? .62 : .80, v ? .40 : .52, { al: kf, cils: 14 }); BAadn(fx, fy, v ? .20 : .26, kf * .9, BABLEU, .06, t * .3); [[_('se nourrit', 'feeds'), a.nourrir, VE], [_('respire', 'breathes'), a.respirer, BL], [_('se multiplie', 'multiplies'), a.multiplier, VI]].forEach(([s2, tt, o], i) => pil(s2, fx, fy - (v ? 1.2 : 1.4) - i * (v ? 1.05 : 1.15), show(t, tt - .1), { ...o, size: v ? .44 : .5 })); }
      });
    },

    /* three shapes, the Gram stain, the two walls, penicillin */
    1(t) {
      const v = D.v, k1 = 1 - ez(seg(t, b.paroi - 1.0, b.paroi - .1)), k2 = ez(seg(t, b.paroi - 1.0, b.paroi - .1)) * (1 - ez(seg(t, b.penicilline - 1.0, b.penicilline - .2))), k3 = ez(seg(t, b.penicilline - 1.0, b.penicilline - .2)); pale();
      if (k1 > .02) D.groupe(k1, () => {
        const y = v ? 2.6 : 1.5, M = [['coque', _('coque', 'coccus'), b.coque, v ? 1.5 : 2.6], ['bacille', _('bacille', 'bacillus'), b.bacille, v ? 2.3 : 3.9], ['spirille', _('spirille', 'spirillum'), b.spirille, v ? 2.2 : 3.6]];
        M.forEach(([n, s2, tt, w], i) => { const x = v ? (i - 1) * 3.4 : (i - 1) * 7.0, k = show(t, tt - .5); if (n === 'bacille') { BAbac(x, y, w * .26, w * .17, { al: k }); BAadn(x, y, w * .07, k * .8, BABLEU, .05); } else Bio.img(n, x, y, w, { al: k }); pil(s2, x, y - (v ? 1.3 : 1.9), k, { size: v ? .46 : .54, ...VI }); });
        const kc = show(t, b.chaine - .3), kg = show(t, b.grappe - .3), yb = v ? -2.6 : -2.2;
        Bio.img('strepto', v ? 0 : -5.6, v ? -1.6 : yb + .4, v ? 7.6 : 9.4, { al: kc }); pil(_('en chaîne : streptocoques', 'in a chain: streptococci'), v ? 0 : -5.6, v ? -3.0 : yb - 1.6, kc, { size: v ? .46 : .52, ...OR });
        Bio.img('staphylo', v ? 0 : 6.2, v ? -4.6 : yb + .4, v ? 4.3 : 5.0, { al: kg }); pil(_('en grappe : staphylocoques', 'in a cluster: staphylococci'), v ? 0 : 6.2, v ? -6.1 : yb - 1.6, kg, { size: v ? .46 : .52, ...VI });
      });
      if (k2 > .02) D.groupe(k2, () => {
        const kg = ez(seg(t, b.paroi - .1, b.gram + .9)), ke = ez(seg(t, b.epaisse - 1.1, b.epaisse - .2));
        if (ke < 1) D.groupe(1 - ke, () => { const w = v ? 10.6 : 15.0; Bio.img('gram', 0, v ? 1.4 : .5, w, { al: kg }); D.ligne([[-w / 2, (v ? 1.4 : .5) + w * .286], [w / 2, (v ? 1.4 : .5) + w * .286], [w / 2, (v ? 1.4 : .5) - w * .286], [-w / 2, (v ? 1.4 : .5) - w * .286]], '#ffffff', .1, kg * .8, { ferme: 1 }); pil(_('coloration de Gram', 'Gram stain'), 0, (v ? 1.4 : .5) - w * .286 - .5, show(t, b.gram - .2), VI); });
        if (ke > .02) D.groupe(ke, () => {
          const xs = v ? [0, 0] : [-5.9, 5.9], ys = v ? [3.0, -2.4] : [.4, .4], w = v ? 4.6 : 7.4, kr = show(t, b.rose - .2);
          [['paroi_epaisse', _('paroi épaisse', 'thick wall'), _('garde le violet : Gram +', 'keeps the violet: Gram +'), BAVI, 1], ['paroi_mince', _('paroi mince + 2e membrane', 'thin wall + 2nd membrane'), _('devient rose : Gram −', 'turns pink: Gram −'), BAROSE, kr]].forEach(([n, s2, s3, col, k], i) => {
            const x = xs[i], y = ys[i]; Bio.img(n, x, y, w); D.plaque(x, y, w * 1.02, w * .80, col, (i ? kr : 1) * .22, .1);
            pil(s2, x, y + w * .46, show(t, (i ? b.mince : b.epaisse) - .2), { size: v ? .44 : .52, ...(i ? RS : VI) }); pil(s3, x, y - w * .46, k * show(t, (i ? b.rose : b.epaisse) + .4), { size: v ? .42 : .5, bg: '#ffffff', fg: '#36414d' });
          });
          if (!v) { nom(_('membrane', 'membrane'), -11.0, -1.9, [-8.5, -1.2], show(t, b.epaisse - .1), BL); nom(_('paroi', 'wall'), -11.0, 1.5, [-8.3, .9], show(t, b.epaisse - .1), OR); nom(_('2e membrane', '2nd membrane'), 0, 2.9, [3.3, 2.4], kr, VE); }
        });
      });
      if (k3 > .02) D.groupe(k3, () => {
        const x0 = v ? 0 : -5.6, y0 = v ? 2.2 : .6, w = v ? 4.6 : 6.4, kp = show(t, b.penicilline + .2), kk = Math.min(1, mod(t - b.penicilline + 9, 4.5) / 2.2);
        Bio.img('gelule', v ? -3.6 : -10.2, v ? 4.6 : 3.0, v ? 2.4 : 3.2, { al: show(t, b.penicilline - .4), rot: -.4 });
        Bio.img('paroi_epaisse', x0, y0, w); const ya = y0 + w * .18;
        for (let i = 0; i < 6; i++) { const x = x0 - w * .36 + i * w * .145; D.croix(x, ya + w * .10, w * .055, kp * Math.min(1, Math.max(0, kk * 6 - i))); }
        pil(_('la pénicilline bloque la construction de la paroi', 'penicillin blocks the building of the wall'), x0, y0 - w * .44, kp, { size: v ? .42 : .5, ...RO });
        const kh = show(t, b.rien - .4), hx = v ? 0 : 6.4, hy = v ? -3.0 : .4;
        Bio.img('animale', hx, hy, v ? 5.4 : 7.6, { al: kh }); pil(_('tes cellules n’ont pas de paroi', 'your cells have no wall'), hx, hy - (v ? 2.4 : 3.3), kh, { size: v ? .44 : .52, ...VE }); BAoui(hx + (v ? 2.0 : 2.9), hy + (v ? 1.7 : 2.4), v ? .8 : 1.0, kh);
      });
    },

    /* binary fission, and what doubling really means */
    2(t) {
      const v = D.v, k1 = 1 - ez(seg(t, c.vingt - 1.1, c.vingt - .2)), k2 = ez(seg(t, c.vingt - 1.1, c.vingt - .2)) * (1 - ez(seg(t, c.jamais - 1.1, c.jamais - .2))), k3 = ez(seg(t, c.jamais - 1.1, c.jamais - .2)); bleu();
      if (k1 > .02) D.groupe(k1, () => {
        const y = v ? 1.6 : .8, R = v ? 1.05 : 1.30, u = mod(t - c.copie + 30.75, 7.5) / 7.5, al = v ? .9 : 1;
        const kco = seg(u, .06, .30), kl = seg(u, .28, .52), kp = seg(u, .50, .80), ks = seg(u, .78, 1);
        const l = (v ? 1.5 : 1.9) * (1 + .55 * kl), ec = ks * (v ? .62 : .80);
        for (const s of [-1, 1]) BAmoitie(0, s, () => { BAbac(s * ec, y, l, R, { al, p: Math.min(.92, kp * .92 + ks * .08), cils: 20 }); BAribo(s * ec, y, l, R, 26, al * .8); });
        const r0 = R * .46, xa = l * .42;
        if (kco < 1) BAadn(0, y, r0, al * (1 - kco * .25), BABLEU, .09, t * .25);
        if (kco > .02) { BAadn(L(0, -xa, kco), y, r0, al, BABLEU, .09, t * .25); BAadn(L(0, xa, kco), y, r0, al, BABLEU, .09, -t * .25); }
        pil(_('copie de l’ADN', 'the DNA is copied'), 0, y + R + (v ? .9 : 1.1), kco * (1 - kl), OR);
        pil(_('la cellule s’allonge', 'the cell grows longer'), 0, y + R + (v ? .9 : 1.1), kl * (1 - kp), BL);
        pil(_('elle se pince en deux', 'it pinches in two'), 0, y + R + (v ? .9 : 1.1), kp * (1 - ks), VI);
        pil(_('deux cellules identiques', 'two identical cells'), 0, y + R + (v ? .9 : 1.1), ks, VE);
        D.big(_('fission binaire', 'binary fission'), 0, v ? -1.9 : -2.6, v ? .66 : .78, show(t, c.pince - .2), { w: 800, c: '#1f3f9e' });
        pil(_('reproduction asexuée : aucun partenaire', 'asexual reproduction: no partner'), 0, v ? -3.0 : -3.6, show(t, c.asexuee - .2), { ...VE, size: v ? .46 : .54 });
      });
      if (k2 > .02) D.groupe(k2, () => {
        const n = Math.min(5, Math.floor(mod(t - c.vingt + 36, 9) / 1.15)), N = Math.pow(2, n), gx = v ? 0 : -6.0, gy = v ? 3.2 : 1.4;
        const W = v ? 9.0 : 9.2, H = v ? 2.8 : 3.4, rows = Math.ceil(N / 8), q = Math.min(.44, Math.min(W / 8 / 2.6, H / Math.max(1, rows) / 2.9));
        for (let i = 0; i < N && i < 64; i++) { const cx = i % 8, cy = (i - cx) / 8, x = gx - W / 2 + W * (cx + .5) / 8, y = gy + (rows - 1) * q * 1.45 - cy * q * 2.9; BAbac(x, y, q * .9, q * .58, { al: .95 }); BAadn(x, y, q * .24, .8, BABLEU, .05); }
        pil(_(n * 20 + ' minutes', n * 20 + ' minutes'), gx - (v ? 2.2 : 2.4), gy + (v ? 1.9 : 2.2), 1, { ...BL, size: v ? .46 : .54 });
        D.big(fmt(N), gx + (v ? 2.4 : 2.6), gy + (v ? 1.7 : 2.0), v ? .8 : .95, 1, { w: 800, c: '#1d5c33' });
        const kg = show(t, c.million - .9); if (kg > .02) D.groupe(kg, () => {
          const G = D.graphe({ x: v ? 0 : 6.0, y: v ? -2.6 : .2, w: v ? 9.4 : 10.4, h: v ? 4.2 : 5.4, xmin: 0, xmax: 10, ymin: 0, ymax: 7, xs: [0, 2, 4, 6, 8, 10], ys: [0, 2, 4, 6], fy: q2 => ['1', '100', '10 000', '1 000 000'][q2 / 2].replace(/ /g, LG === 'en' ? ',' : ' '), size: v ? .36 : .34, xt: _('heures', 'hours') });
          G.axes(1); const T = Math.min(10, (t - c.million + 1.2) * 2.4); G.trace(Array.from({ length: 60 }, (_q, i) => { const x = T * i / 59; return [x, x * 3 / Math.LN10 * Math.LN2 / 1]; }).filter(p => p[1] <= 7), BAVER, 1e9, 1);
          if (T > 7) { const [px, py] = G.P(7, 7 * 3 * Math.log10(2)); pil(_('7 h : plus de 2 millions', '7 h: more than 2 million'), px, py + .55, show(t, c.million - .1), { ...VE, size: v ? .42 : .5 }); D.ball_([px, py], .12, BAVER, 1); }
          pil(_('en moins de 2 jours : plus lourdes que la Terre', 'in under 2 days: heavier than the Earth'), v ? 0 : -6.0, v ? .7 : -2.6, show(t, c.jours - .2), { ...RO, size: v ? .42 : .5 });
        });
      });
      if (k3 > .02) D.groupe(k3, () => {
        const G = D.graphe({ x: v ? .2 : -2.8, y: v ? .9 : .2, w: v ? 9.0 : 10.6, h: v ? 5.0 : 5.4, xmin: 0, xmax: 14, ymin: 0, ymax: 7, xs: [0, 4, 8, 12], ys: [0, 2, 4, 6], fy: q2 => ['1', '100', '10 000', '1 000 000'][q2 / 2].replace(/ /g, LG === 'en' ? ',' : ' '), size: v ? .36 : .34, xt: _('heures', 'hours'), yt: v ? '' : _('bactéries', 'bacteria') });
        G.axes(1); const T = Math.min(14, (t - c.jamais + .6) * 2.2), fy = x => x < 1 ? .15 * x : x < 7 ? .15 + (x - 1) * 1.02 : 6.3 - .02 * (x - 7) * (x - 7);
        G.trace(Array.from({ length: 80 }, (_q, i) => { const x = T * i / 79; return [x, fy(x)]; }), BAVER, 1e9, 1);
        const kn = show(t, c.nourriture - .2); if (T > 8) { const [px, py] = G.P(10.5, fy(10.5)); pil(_('la nourriture s’épuise', 'the food runs out'), px, py + (v ? 1.0 : 1.2), kn, { ...OR, size: v ? .42 : .5 }); D.arrow(px, py + (v ? .72 : .9), px, py + .18, kn, '#6d4800', .07); }
        pil(_('les déchets s’accumulent', 'the wastes pile up'), v ? .2 : 8.0, v ? -4.8 : -1.6, show(t, c.arrete - .3), { ...RO, size: v ? .44 : .52 });
      });
    },

    /* mutations, the plasmid and conjugation */
    3(t) {
      const v = D.v, k1 = 1 - ez(seg(t, d.tube - 1.2, d.tube - .3)), k2 = ez(seg(t, d.tube - 1.2, d.tube - .3)) * (1 - ez(seg(t, d.resist - 1.0, d.resist - .2))), k3 = ez(seg(t, d.resist - 1.0, d.resist - .2)); pale();
      if (k1 > .02) D.groupe(k1, () => {
        const x = v ? 0 : -5.6, y = v ? 2.4 : .9, l = v ? 1.6 : 2.1, R = v ? 1.0 : 1.3, km = show(t, d.mutation - .4);
        BAbac(x, y, l, R, { cils: 20 }); BAribo(x, y, l, R, 22, .7); BAadn(x, y, R * .52, 1, BABLEU, .10, t * .2);
        if (km > .02) { const [mx, my] = [x + R * .50, y + R * .22]; D.ball_([mx, my], .16, BAROU, km); D.ring(mx, my, .30 + .07 * Math.sin(t * 5), km, BAROU, .07); nom(_('mutation : une erreur de copie', 'mutation: a copying error'), v ? 0 : 1.6, v ? 1.0 : 2.9, [mx, my], km, { ...RO, size: v ? .44 : .5 }); }
        const kp = show(t, d.plasmide - .5), px = v ? 0 : 6.0, py = v ? -1.9 : .9;
        if (kp > .02) { BAbac(px, py, l, R, { al: kp, cils: 20 }); BAribo(px, py, l, R, 22, kp * .7); BAadn(px, py, R * .52, kp, BABLEU, .10, t * .2); BAplas(px + l * .62, py + R * .18, R * .30, kp); nom(_('plasmide', 'plasmid'), v ? 2.6 : 10.4, v ? -3.6 : 2.6, [px + l * .62, py + R * .18], kp, RO); nom(_('anneau d’ADN', 'ring of DNA'), v ? -2.4 : 1.2, v ? -4.9 : -1.9, [px - R * .2, py - R * .1], show(t, d.donner - .2), BL); }
      });
      if (k2 > .02) D.groupe(k2, () => {
        const y = v ? 1.8 : .9, l = v ? 1.25 : 1.75, R = v ? .80 : 1.10, u = mod(t - d.tube + 36.9, 9) / 9;
        const kt = seg(u, .05, .26), kd = seg(u, .26, .46), kc = seg(u, .46, .78), ke = seg(u, .80, 1);
        const d0 = v ? 5.2 : 7.6, dx = L(d0, v ? 4.3 : 5.9, kd) + ke * (v ? 1.0 : 1.6), x1 = -dx / 2, x2 = dx / 2;
        for (const [x, don] of [[x1, 1], [x2, 0]]) { BAbac(x, y, l, R, { cils: 16 }); BAribo(x, y, l, R, 16, .7); BAadn(x, y, R * .50, 1, BABLEU, .08, t * .2); }
        if (kt > .02) { const xa = x1 + l + R * .9, xb = x2 - l - R * .9; D.tube([[xa, y], [L(xa, xb, kt), y]], R * .28, '#8fcfae', 1); D.tube([[xa, y], [L(xa, xb, kt), y]], R * .13, '#e4f2e6', .9); }
        BAplas(L(x1 + l * .55, x2 - l * .55, kc), y - R * .22, R * .32, 1 - ke * 0);
        if (kc > .05) BAplas(x1 + l * .55, y - R * .22, R * .32, 1);
        pil(_('un tube vers la voisine', 'a tube towards its neighbour'), 0, y + R + (v ? 1.4 : 1.6), kt * (1 - kd), { ...VE, size: v ? .44 : .52 });
        pil(_('elle la tire contre elle', 'it pulls it close'), 0, y + R + (v ? 1.4 : 1.6), kd * (1 - kc), { ...BL, size: v ? .44 : .52 });
        pil(_('une copie du plasmide passe', 'a copy of the plasmid crosses'), 0, y + R + (v ? 1.4 : 1.6), kc * (1 - ke), { ...RO, size: v ? .44 : .52 });
        pil(_('deux cellules avant, deux après', 'two cells before, two after'), 0, y + R + (v ? 1.4 : 1.6), ke, { ...VI, size: v ? .44 : .52 });
        D.big(_('conjugaison', 'conjugation'), 0, v ? -1.8 : -2.4, v ? .68 : .82, show(t, d.conj - .2), { w: 800, c: '#4a2a94' });
        pil(_('un échange de gènes, pas une reproduction', 'an exchange of genes, not a reproduction'), 0, v ? -3.2 : -3.6, show(t, d.apres - .2), { ...OR, size: v ? .44 : .52 });
      });
      if (k3 > .02) D.groupe(k3, () => {
        const cx = v ? 0 : -4.6, cy = v ? 1.0 : .2, r = v ? 4.2 : 3.6, u = mod(t - d.resist + 32.4, 8) / 8, ka = seg(u, .25, .45), kg = seg(u, .55, .95);
        D.ligne(BAcercle(cx, cy, r), '#c6d2d6', .22, 1, { ferme: 1, plein: '#f3f7f4' }); D.ligne(BAcercle(cx, cy, r * .93), '#dde7e6', .08, .9, { ferme: 1 });
        for (let i = 0; i < 26; i++) { const a = hasard(i * 2 + 1) * 6.283, q = r * .84 * Math.sqrt(hasard(i * 2 + 2)), x = cx + q * Math.cos(a), y = cy + q * Math.sin(a), res = i < 2 || (kg > .5 && i < 2 + Math.floor((kg - .5) * 2 * 10)); const mort = ka > .5 && !res;
          BAbac(x, y, r * .092, r * .058, { al: mort ? .25 : 1, c: res ? BAROU : BAPAR }); if (res) BAplas(x, y, r * .034, .9); }
        Bio.img('gelule', v ? -3.4 : -10.0, v ? 4.6 : 2.6, v ? 2.2 : 2.6, { al: seg(u, .12, .3), rot: -.3 });
        pil(_('antibiotique', 'antibiotic'), v ? -3.4 : -10.0, v ? 3.2 : .8, seg(u, .14, .32), { ...RO, size: v ? .44 : .52 });
        pil(_('le gène de résistance passe|de l’une à l’autre', 'the resistance gene moves|from one to the next'), v ? 0 : 6.6, v ? -4.0 : 1.0, show(t, d.resist + .3), { ...VI, size: v ? .42 : .52 });
        pil(_('même entre espèces différentes', 'even between different species'), v ? 0 : 6.6, v ? -5.2 : -1.0, show(t, d.especes - .1), { size: v ? .42 : .5, bg: '#ffffff', fg: '#36414d' });
      });
    },

    /* feeding, breathing, and where they live */
    4(t) {
      const v = D.v, k1 = 1 - ez(seg(t, e.passent - 1.0, e.passent - .2)), k2 = ez(seg(t, e.passent - 1.0, e.passent - .2)) * (1 - ez(seg(t, e.digerent - 1.0, e.digerent - .2))), k3 = ez(seg(t, e.digerent - 1.0, e.digerent - .2)) * (1 - ez(seg(t, e.cyano - 1.0, e.cyano - .2))), k4 = ez(seg(t, e.cyano - 1.0, e.cyano - .2)) * (1 - ez(seg(t, e.gaz - 1.0, e.gaz - .2))), k5 = ez(seg(t, e.gaz - 1.0, e.gaz - .2));
      if (k5 < .98) bleu();
      if (k1 > .02) D.groupe(k1, () => {
        const x = 0, y = v ? 1.0 : .3, l = v ? 1.9 : 2.6, R = v ? 1.2 : 1.6;
        BAbac(x, y, l, R, { cils: 22 }); BAribo(x, y, l, R, 26, .8); BAadn(x, y, R * .48, 1, BABLEU, .10, t * .2);
        const M = [[-l * .55, 1, '#ffffff', _('sucre', 'sugar'), BL], [l * .55, 1, '#8fd0ea', _('oxygène', 'oxygen'), VE], [0, -1, '#c9a26a', _('déchets', 'wastes'), OR]];
        M.forEach(([ox, s, col, s2, o], i) => { const k = show(t, (i === 1 ? e.oxygene : e.traversent) - .3 + i * .15); if (k < .02) return; const u = mod(t * .45 + i * .33, 1), y0 = y + s * (R + 1.5), y1 = y + s * R * .45; D.ball(col, x + ox, s > 0 ? L(y0, y1, u) : L(y1, y0, u), .17, k * .95); D.arrow(x + ox, s > 0 ? y0 : y1 + s * .2, x + ox, s > 0 ? y1 : y0, k * .45, '#5a6a72', .06); pil(s2, x + ox + (i === 2 ? (v ? 2.0 : 2.6) : 0), s > 0 ? y0 + .5 : y0 - .1, k, { ...o, size: v ? .42 : .5 }); });
        pil(_('ni bouche, ni poumons :|tout traverse la membrane', 'no mouth, no lungs:|everything crosses the membrane'), v ? 0 : -7.8, v ? -4.8 : 3.4, show(t, e.traversent - .1), { size: v ? .42 : .52, ...VI });
      });
      if (k2 > .02) D.groupe(k2, () => {
        const M = [[_('a besoin d’oxygène', 'needs oxygen'), 0], [_('s’en passe', 'does without it'), 1], [_('en meurt', 'dies of it'), 2]], y = v ? 1.4 : .6, H = v ? 5.0 : 5.6, W = v ? 2.2 : 2.6;
        M.forEach(([s2, i], q) => { const x = v ? (i - 1) * 3.5 : (i - 1) * 6.4, k = show(t, (i === 2 ? e.meurent : e.passent) - .5 + i * .2);
          D.plaque(x, y, W, H, '#dff0f3', k, .5); D.plaque(x, y, W * .92, H * .97, '#f7fcfd', k, .45);
          for (let j = 0; j < 9; j++) D.plaque(x, y + H / 2 - .45 - j * (H - .9) / 8, W * .9, (H - .9) / 8 + .02, '#7fc6e4', k * .40 * (1 - j / 8) * (1 - j / 8), .02);
          for (let j = 0; j < 7; j++) { const yy = y + H / 2 - .5 - j * (H - 1) / 6, o = 1 - j / 6, dens = i === 0 ? o * o : i === 1 ? 1 : (1 - o) * (1 - o); for (let m = 0; m < Math.round(dens * 4); m++) BAbac(x - W * .3 + m * W * .2 + .06 * Math.sin(j + m), yy, .13, .085, { al: k * .95 }); }
          pil(s2, x, y - H / 2 - .5, k, { size: v ? .4 : .48, ...[VE, BL, RO][i] });
          if (q === 0) { D.accolade(x - W / 2 - .45, x - W / 2 - .45, y + H / 2 - .2, 0, 0, '#000'); }
        });
        const yx = v ? 1.4 : .6; D.big(_('oxygène', 'oxygen'), v ? -5.2 : -11.4, yx + H / 2 - .3, v ? .42 : .5, show(t, e.passent - .3), { al: 'left', w: 700, c: '#1d5c33' });
        D.arrow(v ? -4.9 : -11.1, yx + H / 2 - .8, v ? -4.9 : -11.1, yx - H / 2 + .3, show(t, e.passent - .3) * .6, '#5a6a72', .07);
      });
      if (k3 > .02) D.groupe(k3, () => {
        const y = v ? -.4 : -.6; Nat.fond('BAsol', () => { Nat.bande(D.bords.h + .5, y + 1.4, ['#dceef2', '#eef6f4']); Nat.terre(y + 1.4, D.bords.b - .5); }, { al: 1 });
        Bio.img('trefle_rouge', v ? -2.9 : -7.6, v ? 3.0 : 1.4, v ? 2.6 : 3.4);
        Bio.img('nodosites', v ? 1.7 : -.6, v ? -1.9 : -1.7, v ? 3.0 : 4.0, { al: show(t, e.trefle - .4) });
        nom(_('nodosités : des bactéries dedans', 'nodules: bacteria inside'), v ? 1.4 : 4.6, v ? -5.0 : -2.9, [v ? 2.2 : .1, v ? -1.5 : -1.3], show(t, e.azote - .3), { ...RS, size: v ? .42 : .5 });
        pil(_('elles donnent au trèfle|l’azote de l’air', 'they give the clover|nitrogen from the air'), v ? -2.9 : -7.6, v ? .9 : -1.9, show(t, e.azote - .1), { ...VE, size: v ? .42 : .5 });
        const kd = show(t, e.digerent - .2); if (kd > .02) { const lx = v ? 2.4 : 8.0, ly = v ? 3.6 : -1.0; for (let i = 0; i < 5; i++) { const x = lx + (i - 2) * (v ? .75 : 1.0), yy = ly + .25 * Math.sin(i * 2.1); D.ligne([[x - .5, yy], [x + .1, yy + .35], [x + .5, yy - .05], [x - .05, yy - .35]], '#a0763a', .08, kd * (1 - i * .12), { ferme: 1, plein: ['#c89a4e', '#b98a3e', '#a87a32'][i % 3] }); for (let m = 0; m < 3; m++) BAbac(x - .25 + m * .25, yy - .1, .09, .06, { al: kd * .9 }); } pil(_('elles digèrent les feuilles mortes', 'they digest dead leaves'), lx, ly + (v ? 1.2 : 1.4), kd, { ...OR, size: v ? .42 : .5 }); }
      });
      if (k4 > .02) D.groupe(k4, () => {
        const kc = ez(seg(t, e.lumiere - .4, e.o2 + 1.6)), y = v ? 0 : -.3;
        Nat.bande(D.bords.h + .5, D.bords.b - .5, [BAmix('#c7b89a', '#bfe0ef', kc), BAmix('#d8cdb4', '#e9f5f8', kc)]);
        Bio.img('cyano_fil', v ? 0 : -4.6, y + (v ? 2.4 : 1.2), v ? 9.6 : 11.4, { al: 1 });
        Bio.img('cyano_ouverte', v ? 1.2 : 6.6, y + (v ? -2.2 : .4), v ? 4.2 : 5.6, { al: show(t, e.lumiere - .3) });
        for (let i = 0; i < 16; i++) BAbulle(-9 + i * 1.2 + (v ? 5 : 0), y - 2.4, y + 4.2, t, i, .17, kc);
        const ks = show(t, e.lumiere - .6); for (let i = 0; i < 5; i++) D.arrow(-7.4 + i * 3.1, 4.0, -7.0 + i * 3.1, y + (v ? 3.2 : 2.0), ks * .5, '#e8a92f', .07);
        pil(_('elles se nourrissent de lumière', 'they feed on light'), v ? 0 : -4.6, y + (v ? 4.6 : 3.3), ks, { ...OR, size: v ? .44 : .52 });
        pil(_('il y a plus de 2 milliards d’années,|elles ont rempli l’air d’oxygène', 'more than 2 billion years ago,|they filled the air with oxygen'), 0, v ? -4.8 : -3.4, show(t, e.o2 - .2), { ...VE, size: v ? .40 : .5 });
      });
      if (k5 > .02) D.groupe(k5, () => {
        Nat.fond('BAabysse', () => Nat.bande(D.bords.h + .5, D.bords.b - .5, ['#0b2f4c', '#0a2440', '#0c3350']), { al: 1 });
        Bio.img('fumeur', v ? 0 : -2.2, v ? -1.0 : -.5, v ? 7.4 : 8.6, { al: 1 });
        for (let i = 0; i < 18; i++) { const u = mod(t * .18 + i * .056, 1), x = (v ? 0 : -2.2) + (i % 3 - 1) * .5 + Math.sin(u * 4 + i) * (.4 + u * 1.6); D.ball_([x, (v ? 2.1 : 2.3) + u * 3.0], .22 + u * .55, '#1b2b36', .34 * (1 - u)); }
        pil('2 000 m', v ? -3.6 : -9.6, v ? 4.6 : 3.2, show(t, e.gaz - .2), { bg: '#123a56', fg: '#dceef7', size: v ? .44 : .52 });
        pil(_('plus de 300 °C', 'over 300 °C'), v ? 2.9 : 3.1, v ? 3.2 : 2.6, show(t, e.source - .2), { ...RO, size: v ? .44 : .52 });
        pil(_('des microbes vivent des gaz de la source', 'microbes live on the chemicals of the spring'), v ? 0 : 6.4, v ? -4.2 : .2, show(t, e.gaz + .4), { ...VE, size: v ? .40 : .48 });
        nom(_('vers géants', 'giant worms'), v ? 3.0 : 6.4, v ? -5.4 : -2.0, [v ? .9 : -.8, v ? -2.6 : -2.1], show(t, e.vers - .2), { bg: '#f8ddd8', fg: '#8f1f1b', size: v ? .42 : .5 });
      });
    },

    /* the endospore */
    5(t) {
      const v = D.v, k1 = 1 - ez(seg(t, f.secheresse - 1.0, f.secheresse - .2)), k2 = ez(seg(t, f.secheresse - 1.0, f.secheresse - .2)) * (1 - ez(seg(t, f.dizaines - 1.0, f.dizaines - .2))), k3 = ez(seg(t, f.dizaines - 1.0, f.dizaines - .2)) * (1 - ez(seg(t, f.une - 1.0, f.une - .2))), k4 = ez(seg(t, f.une - 1.0, f.une - .2)); pale();
      if (k1 > .02) D.groupe(k1, () => {
        const x = v ? 0 : -5.8, y = v ? 2.6 : .6, l = v ? 1.3 : 1.8, R = v ? .85 : 1.15, u = mod(t - f.spore + 32.6, 8) / 8, kf = seg(u, .15, .55), kl = seg(u, .60, .95);
        BAbac(x, y, l, R, { al: 1 - kl * .92 }); BAribo(x, y, l, R, 14, (1 - kl) * .6);
        const sx = x + l * .42; D.ligne(BAcercle(sx, y, R * (.30 + .28 * kf), 34), '#8a6230', R * .22 * kf, Math.max(kf, kl), { ferme: 1, plein: '#f0e2b8' });
        BAadn(sx, y, R * .22, 1, BABLEU, .07, t * .15);
        pil(_('une endospore se forme à l’intérieur', 'an endospore forms inside'), x, y - R - (v ? 1.3 : 1.6), show(t, f.spore - .2), { ...OR, size: v ? .42 : .5 });
        const kz = show(t, f.dure - .5), lx = v ? 0 : 6.2, ly = v ? -2.4 : .4, r = v ? 2.5 : 3.3;
        D.loupe([sx, y], lx, ly, r * pop(kz), kz, () => { Bio.img('spore_ouverte', 0, 0, r * 1.9); }, { bg: '#f6f1e4' });
        if (kz > .5 && !v) { nom(_('coque très dure', 'very hard case'), lx + r + 1.4, ly + r * .62, [lx - r * .50, ly + r * .40], kz, OR); nom(_('ADN presque sans eau', 'DNA almost without water'), lx + r + 1.4, ly - r * .62, [lx, ly], kz, BL); }
        if (kz > .5 && v) pil(_('coque très dure, ADN presque sans eau', 'very hard case, DNA almost without water'), lx, ly - r - .5, kz, { ...BL, size: .42 });
      });
      if (k2 > .02) D.groupe(k2, () => {
        const y = v ? 2.0 : 1.4, sx = 0, u = mod(t - f.secheresse + 30, 7.5) / 7.5, M = [['sec', _('sécheresse', 'drought'), f.secheresse], ['froid', _('froid', 'cold'), f.secheresse + .8], ['feu', _('eau bouillante', 'boiling water'), f.bouillante]];
        Bio.img('spore_ouverte', sx, y, v ? 4.6 : 6.2);
        M.forEach(([n, s2, tt], i) => { const x = v ? (i - 1) * 3.3 : (i - 1) * 7.4, yy = v ? -3.8 : -3.1, k = show(t, tt - .4 + i * .1);
          BAsymb(n, x, yy + (v ? 1.0 : 1.1), v ? .80 : .95, k); pil(s2, x, yy - (v ? .5 : .55), k, { size: v ? .42 : .5, ...[OR, BL, RO][i] }); BAoui(x + (v ? 1.0 : 1.3), yy + (v ? 1.2 : 1.4), v ? .5 : .62, k * seg(u, .3 + i * .18, .5 + i * .18)); });
        pil(_('l’endospore résiste', 'the endospore survives'), sx, y + (v ? 2.3 : 2.5), 1, { ...VE, size: v ? .46 : .56 });
      });
      if (k3 > .02) D.groupe(k3, () => {
        const sy = v ? .5 : -1.6; Nat.fond('BAterre', () => { Nat.bande(D.bords.h + .5, sy, ['#e7f0ef', '#f3f8f6']); Nat.terre(sy, D.bords.b - .5); }, { al: 1 }); Bio.img('bison', v ? 0 : -5.4, v ? 2.6 : .9, v ? 6.4 : 7.6);
        for (let i = 0; i < 22; i++) { const x = (v ? 0 : -5.4) + (hasard(i * 2 + 7) * 2 - 1) * (v ? 3.4 : 4.0), yy = sy - .25 - hasard(i * 2 + 8) * (v ? .8 : .9); D.ball_([x, yy], .10, '#f0e2b8', .95); D.ring(x, yy, .10, .5, '#8a6230', .05); }
        pil(_('des spores du charbon attendent dans le sol', 'anthrax spores wait in the soil'), v ? 0 : -5.4, v ? -2.8 : -2.85, show(t, f.dizaines - .2), { ...OR, size: v ? .42 : .5 });
        pil(_('2012 : au moins 440 bisons morts', '2012: at least 440 bison dead'), v ? 0 : -5.4, v ? -3.95 : -3.95, show(t, f.bisons - .2), { ...RO, size: v ? .42 : .5 });
        const km = show(t, f.miel - .3); Bio.img('miel', v ? -2.4 : 7.4, v ? -5.2 : -.4, v ? 2.6 : 3.4, { al: km });
        pil(_('jamais avant 1 an', 'never before age 1'), v ? 1.9 : 7.4, v ? -5.2 : -3.0, show(t, f.unan - .2), { ...RO, size: v ? .44 : .52 });
      });
      if (k4 > .02) D.groupe(k4, () => {
        const y = v ? .8 : .2, dx = v ? 3.1 : 5.6, M = [[_('1 bactérie', '1 bacterium'), 0], [_('1 endospore', '1 endospore'), 1], [_('1 bactérie', '1 bacterium'), 2]];
        M.forEach(([s2, i]) => { const x = (i - 1) * dx, k = show(t, f.une - .5 + i * .35); if (i === 1) Bio.img('spore_ouverte', x, y, v ? 2.4 : 3.2, { al: k }); else { BAbac(x, y, v ? .80 : 1.05, v ? .52 : .68, { al: k }); BAadn(x, y, v ? .22 : .28, k, BABLEU, .07, t * .2); } pil(s2, x, y - (v ? 1.6 : 2.0), k, { size: v ? .44 : .52, ...VI }); if (i < 2) D.arrow(x + dx * .40, y, x + dx * .62, y, show(t, f.une - .3 + i * .35), '#5a6a72', .08); });
        pil(_('elle survit, elle ne se multiplie pas', 'it survives, it does not multiply'), 0, v ? -3.4 : -3.0, show(t, f.survit - .2), { ...RO, size: v ? .46 : .56 });
      });
    },

    /* the archaea */
    6(t) {
      const v = D.v, k1 = 1 - ez(seg(t, h.membrane - 1.0, h.membrane - .2)), k2 = ez(seg(t, h.membrane - 1.0, h.membrane - .2)) * (1 - ez(seg(t, h.record - 1.0, h.record - .2))), k3 = ez(seg(t, h.record - 1.0, h.record - .2)) * (1 - ez(seg(t, h.vache - 1.0, h.vache - .2))), k4 = ez(seg(t, h.vache - 1.0, h.vache - .2)) * (1 - ez(seg(t, h.intestin - 1.0, h.intestin - .2))), k5 = ez(seg(t, h.intestin - 1.0, h.intestin - .2)); pale();
      if (k1 > .02) D.groupe(k1, () => {
        const y = v ? 1.4 : .8, M = [[_('bactérie', 'bacterium'), BAVER], [_('archée', 'archaeon'), BAROSE], [_('toi', 'you'), '#3f63e8']];
        M.forEach(([s2, col], i) => { const x = v ? (i - 1) * 3.4 : (i - 1) * 6.6, k = show(t, h.ribo - .6 + i * .2);
          Bio.img('ribosome', x, y + (v ? .9 : 1.1), v ? 2.0 : 2.7, { al: k });
          D.ligne(Array.from({ length: 40 }, (_q, j) => [x - (v ? 1.2 : 1.6) + j / 39 * (v ? 2.4 : 3.2), y - (v ? 1.2 : 1.5) + .16 * Math.sin(j * (i === 2 ? .9 : i === 1 ? .86 : 1.7) + i)]), col, .11, k);
          pil(s2, x, y - (v ? 2.1 : 2.5), k, { size: v ? .44 : .52, bg: '#ffffff', fg: '#36414d' }); });
        pil(_('1977 : Carl Woese compare l’ARN des ribosomes', '1977: Carl Woese compares the RNA of ribosomes'), 0, v ? 4.4 : 3.3, show(t, h.woese - .2), { ...VI, size: v ? .42 : .52 });
        D.big(_('ni l’une ni l’autre : les archées', 'neither one: the archaea'), 0, v ? -3.8 : -3.0, v ? .56 : .72, show(t, h.archees - .2), { w: 800, c: '#8e1f4a' });
      });
      if (k2 > .02) D.groupe(k2, () => {
        const y = v ? 4.2 : 1.0; Bio.img('coli_ouverte', v ? 0 : -5.8, y, v ? 5.0 : 7.6); Bio.img('archee_ouverte', v ? 0 : 5.8, v ? 1.4 : y, v ? 3.8 : 5.6);
        pil(_('bactérie', 'bacterium'), v ? 0 : -5.8, y - (v ? 1.4 : 2.2), 1, { ...VE, size: v ? .44 : .52 }); pil(_('archée', 'archaeon'), v ? 0 : 5.8, (v ? 1.4 : y) - (v ? 1.3 : 2.1), 1, { ...RS, size: v ? .44 : .52 });
        const km = show(t, h.membrane - .1), my = v ? -1.6 : -2.4;
        [[-1, _('membrane d’une bactérie', 'membrane of a bacterium'), BAVER], [1, _('membrane d’une archée', 'membrane of an archaeon'), BAROSE]].forEach(([s, s2, col], i) => {
          const x0 = v ? 0 : s * 5.8, yy = v ? my - i * 1.75 : my;
          for (let j = 0; j < 7; j++) { const x = x0 - (v ? 1.5 : 1.9) + j * (v ? .5 : .63); D.ball_([x, yy + .30], .17, col, km); if (i === 0) { D.ligne([[x - .06, yy + .22], [x - .06, yy - .18]], col, .06, km); D.ligne([[x + .06, yy + .22], [x + .06, yy - .18]], col, .06, km); } else { D.ligne([[x - .06, yy + .22], [x - .14, yy + .06], [x - .02, yy - .06], [x - .10, yy - .18]], col, .06, km); D.ligne([[x + .10, yy + .22], [x + .02, yy + .06], [x + .14, yy - .06], [x + .06, yy - .18]], col, .06, km); } }
          pil(s2, x0, yy - (v ? .75 : .85), km, { size: v ? .40 : .46, bg: '#ffffff', fg: '#36414d' });
        });
        pil(_('et des machines qui lisent l’ADN|proches des tiennes', 'and machines that read DNA|close to yours'), 0, v ? -5.2 : 3.4, show(t, h.tiennes - .2), { ...BL, size: v ? .40 : .5 });
      });
      if (k3 > .02) D.groupe(k3, () => {
        Nat.fond('BAabysse2', () => Nat.bande(D.bords.h + .5, D.bords.b - .5, ['#0b2f4c', '#0a2440', '#0c3350']), { al: 1 });
        Bio.img('fumeur', v ? -1.6 : -6.2, v ? 1.2 : -.4, v ? 5.4 : 7.0);
        D.big('122 °C', v ? 2.6 : -.6, v ? 2.6 : 1.8, v ? .9 : 1.15, show(t, h.record - .2), { w: 800, c: '#ffd23f' });
        pil(_('le record du vivant', 'the record for living things'), v ? 2.6 : -.6, v ? 1.4 : .6, show(t, h.record + .3), { bg: '#123a56', fg: '#dceef7', size: v ? .42 : .5 });
        const kr = show(t, h.rose - .3), sx = v ? 0 : 7.0, sy = v ? -3.4 : -.6, W = v ? 8.4 : 8.0, H = v ? 3.0 : 4.0;
        D.plaque(sx, sy, W, H, '#cc7b96', kr, .2); D.plaque(sx, sy, W * .96, H * .9, '#f7dbe4', kr, .18);
        for (let i = 0; i < 24; i++) Bio.img('archee_carree', sx - W * .42 + hasard(i * 3 + 1) * W * .84, sy - H * .36 + hasard(i * 3 + 2) * H * .72, v ? .78 : .95, { al: kr * .95, rot: hasard(i * 3 + 3) * 3 });
        pil(_('marais salants', 'salt ponds'), sx, sy - H / 2 - .5, kr, { ...RS, size: v ? .44 : .52 });
      });
      if (k4 > .02) D.groupe(k4, () => {
        Nat.fond('BApre', () => { Nat.ciel(v ? -1.2 : -1.0); Nat.collines(v ? -1.3 : -1.1, 1.7, '#a9cf9a', 2); Nat.sol(v ? -1.2 : -1.0, ['#93bd61', '#6f9d48', '#4d7836']); }, { al: 1 });
        Bio.img('vache1', v ? -1.0 : -4.6, v ? 1.4 : .6, v ? 5.6 : 7.4);
        const km = show(t, h.methane - .3); for (let i = 0; i < 12; i++) BAbulle((v ? 1.6 : -1.6) + (i % 4) * .4, v ? 1.8 : 1.4, v ? 5.2 : 3.8, t * .8, i, .20, km, '#cfe8f2');
        pil(_('400 g de méthane par jour', '400 g of methane a day'), v ? 1.4 : 5.6, v ? 4.6 : 2.4, km, { ...BL, size: v ? .44 : .52 });
        pil(_('ce sont des archées qui le fabriquent', 'archaea are the ones making it'), v ? 0 : 5.6, v ? -4.2 : .4, show(t, h.vache + .4), { ...RS, size: v ? .42 : .5 });
      });
      if (k5 > .02) D.groupe(k5, () => {
        const y = v ? 1.6 : .9, M = [[_('le sol', 'the soil'), '#8a6230'], [_('la mer', 'the sea'), '#2f7f9e'], [_('ton intestin', 'your gut'), '#c2704a']];
        M.forEach(([s2, col], i) => { const x = v ? (i - 1) * 3.4 : (i - 1) * 6.4, k = show(t, h.intestin - .5 + i * .2); D.ligne(BAcercle(x, y, v ? 1.25 : 1.6), col, .14, k, { ferme: 1, plein: clair(col, .62) }); for (let j = 0; j < 7; j++) Bio.img('archee_carree', x + (hasard(j * 3 + i * 7 + 1) * 2 - 1) * (v ? .75 : .95), y + (hasard(j * 3 + i * 7 + 2) * 2 - 1) * (v ? .75 : .95), v ? .52 : .66, { al: k * .95, rot: hasard(j + i * 5) * 3 }); pil(s2, x, y - (v ? 1.8 : 2.2), k, { size: v ? .44 : .52, bg: '#ffffff', fg: '#36414d' }); });
        const kk = show(t, h.maladie - .2); pil(_('aucune archée connue ne cause de maladie', 'no known archaeon causes a disease'), 0, v ? -2.6 : -2.6, kk, { ...VE, size: v ? .44 : .54 }); BAoui(0, v ? -4.2 : -3.9, v ? .9 : 1.1, kk);
      });
    },

    bilan(t) {
      const v = D.v, y0 = v ? 3.6 : 2.6, dy = v ? 2.5 : 2.3, x0 = v ? -4.4 : -8.6;
      pale();
      const M = [[z.cellule, _('une cellule sans noyau, dans une paroi', 'one cell with no nucleus, inside a wall'), VE], [z.divise, _('elle se divise en deux et peut donner des gènes', 'it splits in two and can give genes away'), BL], [z.lumiere, _('elle mange de tout : restes, lumière, produits chimiques', 'it eats anything: leftovers, light, chemicals'), OR], [z.archees, _('les archées leur ressemblent, mais sont plus proches de toi', 'archaea look like them, but are closer to you'), RS]];
      M.forEach(([tt, s2, o], i) => { const y = y0 - i * dy, k = show(t, tt - .3);
        if (i === 0) { BAbac(x0, y, v ? .72 : .95, v ? .46 : .60, { al: k }); BAadn(x0, y, v ? .20 : .26, k, BABLEU, .06); }
        if (i === 1) { for (const s of [-1, 1]) { BAbac(x0 + s * (v ? .52 : .68), y, v ? .40 : .52, v ? .36 : .46, { al: k }); } }
        if (i === 2) { Bio.img('cyano_fil', x0, y, v ? 1.9 : 2.5, { al: k }); }
        if (i === 3) { Bio.img('archee_carree', x0, y, v ? 1.1 : 1.4, { al: k, rot: .3 }); }
        pil(s2, x0 + (v ? 1.2 : 1.6), y, k, { size: v ? .42 : .54, al: 'left', left: 1, ...o });
      });
    }
  };
}

const PLANCHES = {
  bacterie: d => Bio.avec(d, () => {
    const l = 3.5, R = 1.9, x = -.4, y = 0;
    BAbac(x, y, l, R, { cils: 34 }); BAribo(x, y, l, R, 40, .85);
    BAadn(x, y, R * .52, 1, BABLEU, .13);
    BAplas(x + l * .60, y + R * .30, R * .24, 1);
    for (let i = 0; i < 2; i++) D.ligne(Array.from({ length: 26 }, (_q, j) => { const u = j / 25; return [x - l - R - u * 2.6, y + (i ? .5 : -.5) + .34 * Math.sin(u * 9 + i * 2)]; }), '#8fcfae', .13, 1);
  })
};
