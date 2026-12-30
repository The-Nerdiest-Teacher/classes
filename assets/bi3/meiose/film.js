Her.charge('ovule ovule_nu sperme');
const MES = { sens: [1, -1] };                                         // in the second pair, the chromosome of the mother stands on the right: the cells come out mixed
/* ---- half of a human set, 23 chromosomes spread in a disc. lot 0 or 1: the two halves interlock and fill one disc ---- */
function MEjeu(lot, x, y, r, c, al = 1) {
  if (al < .02) return; const nom = 'MEjeu' + lot + c;
  Her.tampon(nom, 5, 5, 130, () => { const N = [...Array(22).keys()].map(i => i + 1).concat('X'); for (let k = 0; k < 23; k++) { const i = 2 * k + lot, q = Math.sqrt((i + .7) / 46) * 1.98, a = i * 2.39996 + .4; Her.humain(N[(k * 7) % 23], q * Math.cos(a), q * Math.sin(a), .86, { c, bandes: 0, w: .155, rot: hasard(i * 3 + 1) * 3.1 }); } });
  D.pic(nom, x, y, 5 * r / 2.42, al);
}
function MEdisque(x, y, r, c, al = 1) { if (al < .02) return; D.groupe(al, () => { D.shade(x, y, r * .95, .6); D.plaque(x, y, 2 * r, 2 * r, '#ffffff', 1, r); D.ring(x, y, r, 1, c, .09); }); }
/* two homologues face to face, each made of two chromatids. d = distance between their middles, k = how far the zip between them has closed, ech = the tips have been swapped */
function MEpaire(x, y, z, d, k, ech = 0, al = 1) {
  if (al < .02) return; const p = 1.35 * z, q = 2.15 * z, w = .50 * z, U = .80;
  const un = e => { Her.chromo({ x: x - d / 2, y, p, q, w, deux: 1, ecart: .06, c: Her.MERE, c2: e ? [[0, U, Her.MERE], [U, 1, Her.PERE]] : Her.MERE }); Her.chromo({ x: x + d / 2, y, p, q, w, deux: 1, ecart: .06, c: e ? [[0, U, Her.PERE], [U, 1, Her.MERE]] : Her.PERE, c2: Her.PERE }); };
  D.groupe(al, () => { if (ech < 1) un(0); if (ech > 0) D.groupe(ech, () => un(1)); const n = 17; for (let i = 0; i < n; i++) { const u = i / (n - 1), a = cl(k * (n + 2) - i), Y = y + p - u * (p + q); if (a > 0) D.ligne([[x - .20 * z * a, Y], [x + .20 * z * a, Y]], '#e09a00', .085 * z, a * (1 - .85 * ech)); } });
}
/* a round cell for crowds, with its nucleus */
function MEcel(x, y, r, al = 1) { Her.tampon('MEcel', 2.5, 2.5, 130, () => { Her.cellule(0, 0, 1, { ombre: 0 }); Her.noyau(.02, .02, .42, 1, { e: .7 }); }); D.pic('MEcel', x, y, 2.5 * r, al); }

/* one cell p = [x, y, r] that splits into a and b. k = 0 to 1 */
function MEcoupe(p, a, b, k) {
  if (k < .002) return MEcel(...p); const d = Math.hypot(b[0] - a[0], b[1] - a[1]), rot = Math.atan2(b[1] - a[1], b[0] - a[0]), x = L(p[0], (a[0] + b[0]) / 2, k), y = L(p[1], (a[1] + b[1]) / 2, k), r = L(p[2], a[2], ez(cl(k * 1.2))), dd = d * k, c = Math.cos(rot), z = Math.sin(rot); if (k > .985) { MEcel(...a); MEcel(...b); return; }
  Her.cellule(x, y, r, { d: dd, n: k > .85 ? 0 : r * (1 - ez(cl(k * 1.18))), rot, ombre: 0 }, () => { const n1 = 1 - cl(k * 5), n2 = cl((k - .55) * 4), q = Math.min(1, k * 6) * (1 - n2); if (n1 > 0) Her.noyau(x, y, r * .42, n1, { e: r * .7 }); for (const s of [-1, 1]) { if (n2 > 0) Her.noyau(x + s * dd / 2 * c, y + s * dd / 2 * z, r * .42, n2, { e: r * .7 }); for (let j = 0; j < 4; j++) { const h = (j - 1.5) * r * .2, e = s * Math.max(r * .04, dd * .46), W = (m, n) => [x + m * c - n * z, y + m * z + n * c]; D.ligne([W(e - s * r * .12 * cl(k * 2), h + r * .06), W(e, h), W(e - s * r * .12 * cl(k * 2), h - r * .06)], j % 2 ? Her.PERE : Her.MERE, r * .055, q); } } });
}

function creerFilm({ at, SC, _, LG }) {
  const T = {
    ov: at(0, 0, 'ovule'), sp: at(0, 0, 'sperme'), vi0: at(0, 1, 0), vi: at(0, 1, 'vingt'), tot: at(0, 1, 'total'), mo0: at(0, 2, 0), mo: at(0, 2, 'moitie'),
    pai: at(1, 0, 'paires'), cop0: at(1, 1, 0), cop: at(1, 1, 'copie'), tro0: at(1, 2, 0), tro: at(1, 2, 'trouve'), col0: at(1, 3, 0), col: at(1, 3, 'collent'), pro0: at(1, 4, 0), pro: at(1, 4, 'pro'), pro1: at(1, 4, 1),
    ali: at(2, 0, 'alignent'), ali1: at(2, 0, 1), sep: at(2, 1, 'separent'), chr0: at(2, 2, 0), chr: at(2, 2, 'chromatides'), deu0: at(2, 3, 0), deu: at(2, 3, 'deux'),
    pas: at(3, 0, 'pas'), pas1: at(3, 0, 1), se2: at(3, 1, 'sep2'), qu0: at(3, 2, 0), qu: at(3, 2, 'quatre'), mt0: at(3, 3, 0), mt: at(3, 3, 'moitie2'),
    hau: at(4, 0, 'haut'), bas: at(4, 0, 'bas'), mil: at(4, 1, 'milieu'), par0: at(4, 2, 0), par: at(4, 2, 'pareilles'), m30: at(4, 3, 0), m3: at(4, 3, 'moitie3'),
    ent: at(5, 0, 'entre'), reu0: at(5, 1, 0), reu: at(5, 1, 'reunissent'), mit0: at(5, 2, 0), mit: at(5, 2, 'mitose'), dip0: at(5, 3, 0), dip: at(5, 3, 'diplo'), hap: at(5, 3, 'haplo'),
    c2: at('bilan', 0, 'copie2'), ho: at('bilan', 1, 'homologues'), so: at('bilan', 1, 'soeurs'), fe: at('bilan', 2, 'fec')
  };
  const pil = (s, x, y, al, o = {}) => D.pill(s, x, y, { al, size: .44, ...o }), nom = (s, x, y, v, al, o = {}) => D.nom(s, x, y, v, { al, size: .44, ...o }), VIO = '#8d84c9';

  return {
    /* ---- 23 + 23 = 46, and the parents have 46 ---- */
    0(t) {
      const v = D.v, A = seg(t, T.vi0 - .3, T.vi0 + .9), B = seg(t, T.mo0 - .4, T.mo0 + .6), so = show(t, T.ov - .4), ss = show(t, T.sp - .4), k = ez(seg(t, T.tot - .9, T.tot + 1.0)), q = ez(seg(t, T.mo - .3, T.mo + .8));
      if (A < 1) D.groupe(1 - A, () => { const e = v ? [0, 2.35, .92] : [-5.0, .1, 1.08], s = v ? [-2.5, -3.2, 1.3] : [4.6, .1, 1.7]; Her.d3('ovule', e[0], e[1], e[2], seg(t, 0, .5)); const x = s[0] + (1 - ez(seg(t, .3, T.sp))) * 5; Her.sperme(x, s[1], s[2], Math.PI, { t, al: seg(t, .1, .7) });
        pil(_('ovule', 'egg'), e[0] + (v ? 3.9 : 3.3), v ? 4.9 : 3.3, so, { size: .5 }); pil(_('spermatozoïde,|agrandi 10 fois', 'sperm, enlarged|10 times'), v ? 0 : 5.4, v ? -5.0 : -1.75, ss, { size: v ? .44 : .5 }); if (!v) Bio.echelle(-6.35, -3.75, 2.7, _('0,08 mm', '0.08 mm'), so); });
      if (A > 0 && B < 1) D.groupe(A * (1 - B), () => { const r = v ? 2.2 : 2.75, Y = v ? .1 : .35, X = (v ? 2.8 : 4.3) * (1 - k), R = L(r, r * 1.22, k), a = show(t, T.vi - .4);
        if (v) { Her.d3('ovule', -2.8, 4.1, .40, 1); Her.sperme(2.2, 4.1, .72, Math.PI, { t }); } else { Her.d3('ovule', -9.0, .9, .56, 1); Her.sperme(8.4, .9, 1.0, Math.PI, { t }); }
        MEdisque(X, Y, R, k > .5 ? '#8a7fc8' : Her.PERE, 1); if (k < .98) MEdisque(-X, Y, R, Her.MERE, 1 - k); else MEdisque(0, Y, R, '#8a7fc8', 1); MEjeu(0, -X, Y, R, Her.MERE, a); MEjeu(1, X, Y, R, Her.PERE, a);
        for (const s of [-1, 1]) D.big('23', s * (v ? 2.8 : 4.3), Y - r - (v ? .75 : .72), v ? .85 : .95, a * (1 - k), { c: s < 0 ? '#93265f' : '#1f4aa8', w: 780, note: false }); D.big(_('46 chromosomes', '46 chromosomes'), 0, Y - R - (v ? .85 : .62), v ? .75 : .85, k, { c: '#4b3fae', w: 780, note: false }); });
      if (B > 0) D.groupe(B, () => { const r = v ? 1.95 : 2.7, P = v ? [[-2.85, 2.75], [2.85, 2.75], [0, -2.95]] : [[-7.3, .1], [7.3, .1], [0, .1]], f = 1 - .86 * q;
        P.forEach(([x, y], i) => MEdisque(x, y, r, i === 2 ? '#8a7fc8' : melange('#8a7fc8', i ? Her.PERE : Her.MERE, q)));
        MEjeu(1, ...P[0], r, VIO, f); MEjeu(0, ...P[1], r, VIO, f); if (q < 1) { MEjeu(0, ...P[0], r, VIO, 1); MEjeu(1, ...P[1], r, VIO, 1); } MEjeu(0, ...P[0], r, Her.MERE, q); MEjeu(1, ...P[1], r, Her.PERE, q); MEjeu(0, ...P[2], r, Her.MERE); MEjeu(1, ...P[2], r, Her.PERE);
        const y1 = v ? 5.25 : 3.5; for (const s of [0, 1]) { pil(s ? _('le père : 46', 'the father: 46') : _('la mère : 46', 'the mother: 46'), P[s][0], y1, 1 - q, { size: v ? .46 : .52 }); pil(s ? _('il transmet 23', 'he passes on 23') : _('elle transmet 23', 'she passes on 23'), P[s][0], y1, q, { size: v ? .46 : .52, w: 700, ...(s ? Her.BLEU : Her.ROSE) }); }
        pil(_('toi : 46', 'you: 46'), 0, v ? -5.35 : 3.5, 1, { size: v ? .48 : .52, w: 700, ...Her.VIOLET }); if (v) { D.arrow(-2.3, .55, -1.15, -.95, q, Her.MERE, .16); D.arrow(2.3, .55, 1.15, -.95, q, Her.PERE, .16); } else { D.arrow(-4.35, .1, -2.95, .1, q, Her.MERE, .18); D.arrow(4.35, .1, 2.95, .1, q, Her.PERE, .18); } });
    },
    /* ---- the copy, then the homologues find each other ---- */
    1(t) {
      const v = D.v, f = keys(t, .02, [[T.cop - .3, T.cop + 2.3, 1], [T.tro0 - .1, T.tro - .1, 1.42], [T.tro, T.tro + 2.4, 1.92], [T.col - .5, T.col + 1.2, 2]]), g = ez(seg(t, T.col0 - .5, T.col0 + .6)), x = v ? 0 : L(0, -5.2, g), y = v ? L(0, 2.85, g) : 0, z = v ? L(1.46, .80, g) : 1.2, M = Her.meiose(f, x, y, z, MES);
      const a = show(t, T.pai - .2, T.cop0 - .1), c = show(t, T.cop + .2, T.tro0 - .3), h = show(t, T.tro + 1.7, T.col0 - .4), X = v ? 5.15 : 7.7;
      if (v) { pil(_('2 paires, donc 4 chromosomes', '2 pairs, so 4 chromosomes'), 0, X, a, { size: .48 }); pil(_('de la mère', 'from the mother'), -2.6, -5.2, a, Her.ROSE); pil(_('du père', 'from the father'), 2.6, -5.2, a, Her.BLEU); pil(_('l’ADN est copié', 'the DNA is copied'), 0, X, c, { size: .48 }); pil(_('4 chromosomes doubles', '4 double chromosomes'), 0, -5.2, show(t, T.cop + 2, T.tro0 - .3), { size: .48, ...Her.VIOLET }); }
      else { pil(_('2 paires,|donc 4 chromosomes', '2 pairs,|so 4 chromosomes'), X, 1.6, a, { size: .5 }); pil(_('de la mère', 'from the mother'), X, .1, a, Her.ROSE); pil(_('du père', 'from the father'), X, -.8, a, Her.BLEU); pil(_('l’ADN est copié', 'the DNA is copied'), X, 1.0, c, { size: .5 }); pil(_('4 chromosomes|doubles', '4 double|chromosomes'), X, -.6, show(t, T.cop + 2, T.tro0 - .3), { size: .5, ...Her.VIOLET }); }
      if (h > .02) { const [a0, b0] = M.lieu(0, 0), [a1, b1] = M.lieu(0, 1); nom(_('deux homologues', 'two homologues'), v ? 0 : 7.4, v ? 5.15 : 2.4, [(a0 + a1) / 2 + .1, Math.max(b0, b1) + .5 * z], h, { size: .48 }); }
      if (g > .02) { const px = v ? 0 : 5.0, py = v ? -2.6 : .35, zz = v ? 1.15 : 1.62, d = L(3.0, 1.06, ez(seg(t, T.col - .6, T.col + .7))) * zz, k = lin(t, T.col + .2, T.pro0 - .8), e = seg(t, T.pro + 1.6, T.pro + 2.7); D.carte(px, py - (v ? .1 : .5), v ? 10.6 : 10.0, v ? 5.4 : 8.0, g); MEpaire(px, py, zz, d, k, e, g);
        const L0 = show(t, T.col0 + .3, T.pro + 1.0) * g; pil(_('mère', 'mother'), px - (v ? 3.6 : 3.55), py + (v ? 1.3 : 2.4), L0, Her.ROSE); pil(_('père', 'father'), px + (v ? 3.6 : 3.55), py + (v ? 1.3 : 2.4), L0, Her.BLEU);
        const s = show(t, T.pro + 1.4); Bio.ici(px, py - (v ? 1.75 : 2.45), v ? 1.0 : 1.35, s); nom(_('des morceaux|échangés', 'pieces|swapped'), px + (v ? 3.4 : 3.3), py - (v ? 1.5 : 1.2), [px + (v ? .95 : 1.25), py - (v ? 1.7 : 2.3)], s, { size: v ? .40 : .44 }); pil(_('prophase I', 'prophase I'), v ? 0 : -5.2, v ? 5.35 : 3.9 - .1, show(t, T.pro - .1), { size: .54, w: 750 }); }
    },
    /* ---- the first division separates the pairs ---- */
    2(t) {
      const v = D.v, f = keys(t, 2, [[T.ali - 1.0, T.ali + 2.2, 3], [T.sep - .15, T.sep + 3.0, 4], [T.deu0 - .2, T.deu + 1.4, 5]]), z = v ? L(1.42, .95, ez(seg(f, 3, 4.6))) : L(1.2, 1.18, seg(f, 4, 5)), c = show(t, T.chr0 + .2, T.deu0 - .4), M = Her.meiose(f, 0, v ? .1 + 1.3 * c : 0, z, MES), Y = v ? 5.2 : 3.6;
      const m = show(t, T.ali + 1.6, T.sep - .1), a = show(t, T.sep + .7, T.deu0 - .4), d = show(t, T.deu + .3); pil(_('métaphase I', 'metaphase I'), v ? 0 : -8.3, Y, m, { size: .54, w: 750 }); D.ligne([[0, 3.75 * z / 1.12], [0, -3.75 * z / 1.12]], '#6a4fd0', .06, m * .8, { tirets: 1 });
      pil(_('anaphase I', 'anaphase I'), v ? 0 : -8.6, Y, a, { size: .54, w: 750 });
      if (c > .02) for (const h of [0, 1]) { const p = M.lieu(0, h), X = (h ? 1 : -1) * (v ? 3.0 : 8.6), y = v ? -3.35 : -.1, r = v ? 1.5 : 2.0; D.loupe([p[0], p[1]], X, y, r, c, () => { Her.chromo({ x: 0, y: .15, p: .78 * r / 1.7, q: 1.12 * r / 1.7, w: .42 * r / 1.7, deux: 1, ecart: .5, c: h ? Her.PERE : Her.MERE }); }); }
      pil(v ? _('2 chromatides chacun', '2 chromatids each') : _('2 chromatides', '2 chromatids'), v ? 0 : -8.6, v ? -5.35 : -2.65, show(t, T.chr - .2, T.deu0 - .4), { size: .46 }); if (!v) pil(_('2 chromatides', '2 chromatids'), 8.6, -2.65, show(t, T.chr - .2, T.deu0 - .4), { size: .46 });
      for (const s of [-1, 1]) pil(_('2 chromosomes|doubles', '2 double|chromosomes'), s * (v ? 2.75 : 8.75), v ? -3.9 : -.2, d, { size: v ? .44 : .5, ...Her.VIOLET });
    },
    /* ---- the second division separates the chromatids ---- */
    3(t) {
      const v = D.v, f = keys(t, 5, [[T.pas + 1.6, Math.min(T.pas1 + .2, T.pas + 5.4), 6], [T.se2 - .2, T.se2 + 2.6, 7], [T.qu0 - .1, T.qu + 1.0, 8], [T.mt0 - .1, T.mt0 + 1.4, 9]]), z = v ? .94 : L(1.18, .92, ez(seg(f, 6, 8))), M = Her.meiose(f, 0, v ? .2 : 0, z, MES), Y = v ? 5.2 : 3.6;
      pil(_('pas de nouvelle copie', 'no new copy'), 0, Y, show(t, T.pas - .1, T.pas + 3.0), { size: .5, ...Her.OR }); pil(_('métaphase II', 'metaphase II'), v ? 0 : -8.6, Y, show(t, T.pas1 - .7, T.se2 - .1), { size: .54, w: 750 }); pil(_('anaphase II', 'anaphase II'), v ? 0 : -8.6, Y, show(t, T.se2 + .7, T.qu0 - .1), { size: .54, w: 750 });
      const q = show(t, T.qu - .1), m = show(t, T.mt0 + 1.2); if (v) { pil(_('4 cellules', '4 cells'), 0, Y, q, { size: .54, w: 750 }); pil(_('2 chromosomes simples dans chacune', '2 single chromosomes in each one'), 0, -5.2, m, { size: .44, ...Her.VIOLET }); }
      else { pil(_('4 cellules', '4 cells'), -8.3, .1, q, { size: .56, w: 750 }); pil(_('chacune : 2|chromosomes simples', 'each one: 2|single chromosomes'), 8.4, .1, m, { size: .46, ...Her.VIOLET }); }
    },
    /* ---- side by side ---- */
    4(t) {
      const v = D.v, a = show(t, T.hau - .4), b = show(t, T.bas - .4), Y = v ? [2.55, -3.05] : [2.02, -2.12], X = v ? [-4.0, -.55, 3.55] : [-4.6, 1.0, 7.4], Z = v ? [[.42, .37, .35], [.42, .37, .34]] : [[.54, .52, .55], [.54, .52, .435]], F = [[3, 4, 6], [3, 4, 9]], q = show(t, T.mil - .3, T.par0 - .2), p = show(t, T.par - .3), m = show(t, T.m3 - .4);
      for (const r of [0, 1]) { const d = seg(t, .1, .7), m0 = r ? T.bas : T.hau, f0 = keys(t, 1, [[m0 - .2, m0 + 2.0, 3]]), G = r ? Her.meiose : Her.mitose, O = r ? MES : {}; D.carte(v ? 0 : .3, Y[r], v ? 11.0 : 21.0, v ? 4.35 : 4.0, d); G(f0, X[0], Y[r], Z[r][0], { ...O, al: d }); for (const i of [1, 2]) { const e = show(t, m0 + 1.7 + i * .6), w = v ? .26 : .5, x0 = v ? [0, -2.2, 1.18][i] : [0, -1.75, 3.55][i]; if (e < .02) continue; G(F[r][i], X[i], Y[r], Z[r][i], { ...O, al: e }); D.arrow(x0 - w, Y[r], x0 + w, Y[r], e, GREY, .11); }
        pil(r ? _('méiose', 'meiosis') : _('mitose', 'mitosis'), v ? -3.9 : -8.6, v ? Y[r] + 2.3 : Y[r], r ? b : a, { size: .56, w: 750, ...(r ? Her.VIOLET : Her.VERT) }); }
      for (const r of [0, 1]) D.cadreDe(X[0], Y[r], v ? 3.1 : 4.0, v ? 3.2 : 3.85, q, '#e08a00'); if (v) { pil(_('un par un', 'one by one'), .8, Y[0] + 2.3, q, { size: .42, ...Her.OR }); pil(_('deux par deux', 'two by two'), .8, Y[1] + 2.3, q, { size: .42, ...Her.OR }); } else { pil(_('un par un', 'one by one'), -8.6, Y[0] - 1.15, q, { size: .40, ...Her.OR }); pil(_('deux par deux', 'two by two'), -8.6, Y[1] - 1.15, q, { size: .40, ...Her.OR }); }
      if (v) { pil(_('2 cellules pareilles', '2 identical cells'), 2.2, Y[0] + 2.3, p, { size: .42, ...Her.VERT }); pil(_('4 cellules, la moitié', '4 cells, half'), 2.2, Y[1] + 2.3, m, { size: .42, ...Her.VIOLET }); } else { pil(_('2 cellules|pareilles', '2 identical|cells'), -8.6, Y[0] - 1.25, p, Her.VERT); pil(_('4 cellules,|la moitié', '4 cells,|half'), -8.6, Y[1] - 1.25, m, Her.VIOLET); }
    },
    /* ---- fertilization: the pairs are complete again ---- */
    5(t) {
      const v = D.v, A = seg(t, T.reu0 - .5, T.reu0 + .5), B = seg(t, T.mit0 - .3, T.mit0 + .6), C = seg(t, T.dip0 - .4, T.dip0 + .6);
      if (A < 1) D.groupe(1 - A, () => { const z = v ? 1.42 : 1.16, X = v ? 0 : -2.2, Y = v ? .6 : 0; Her.d3('ovule', X, Y, z); const k = ez(seg(t, T.ent - 1.6, T.ent + 1.8)), al = 1 - seg(t, T.ent + 2.2, T.ent + 3.2) * .35, R = 1.55 * z; for (let i = 0; i < 6; i++) { const u = [.9, .35, -.55, 2.3, -2.2, 3.4][i], d = (3.2 + .5 * hasard(i)) * z + .6 - .5 * Math.sin(t * .7 + i); Her.sperme(X + d * Math.cos(u) + .1 * Math.sin(t * 2 + i), Y + d * Math.sin(u), .34, u + Math.PI + .12 * Math.sin(t * 1.4 + i), { t, n: i, al: .8 }); }
        const d = L(v ? 7.4 : 9.4, R, k); D.coupe(() => D.g.rect(0, 0, D.W, D.H), () => Her.sperme(X + d * Math.cos(-.12), Y + d * Math.sin(-.12), .52, Math.PI - .12, { t: t * (1 - .85 * seg(t, T.ent + 1.4, T.ent + 2.2)), al })); pil(_('fécondation', 'fertilization'), v ? 0 : 8.2, v ? -5.2 : -3.3, show(t, T.ent + 1.5), { size: .54, w: 750 }); });
      if (A > 0 && B < 1) D.groupe(A * (1 - B), () => { const z = v ? 2.3 : 1.72, k = ez(seg(t, T.reu - .9, T.reu + 1.4)), X = (v ? 2.0 : 1.75) * (1 - k), r = L(v ? 1.65 : 1.45, v ? 2.2 : 1.95, k), e = [v ? 0 : 0, v ? .2 : 0]; Her.d3('ovule_nu', ...e, z); MEdisque(-X, e[1], r, k > .9 ? '#8a7fc8' : Her.MERE, 1 - .0 * k); MEdisque(X, e[1], r, k > .9 ? '#8a7fc8' : Her.PERE); if (k > .9) MEdisque(0, e[1], r, '#8a7fc8'); MEjeu(0, -X, e[1], r, Her.MERE); MEjeu(1, X, e[1], r, Her.PERE);
        const a = show(t, T.reu0 + .3, T.reu - .6); if (v) { D.big('23', -3.4, 5.0, .8, a, { c: '#93265f', w: 780, note: false }); D.big('23', 3.4, 5.0, .8, a, { c: '#1f4aa8', w: 780, note: false }); pil(_('46 chromosomes, 23 paires', '46 chromosomes, 23 pairs'), 0, 5.15, show(t, T.reu + 1.0), { size: .5, w: 700, ...Her.VIOLET }); } else { D.big('23', -7.0, 0, 1.1, a, { c: '#93265f', w: 780, note: false }); D.big('23', 7.0, 0, 1.1, a, { c: '#1f4aa8', w: 780, note: false }); const b = show(t, T.reu + 1.0); D.big('46', 7.2, .5, 1.2, b, { c: '#4b3fae', w: 780, note: false }); pil(_('23 paires', '23 pairs'), 7.2, -.7, b, { size: .52 }); } });
      if (B > 0 && C < 1) D.groupe(B * (1 - C), () => { const R = v ? 4.3 : 3.75, S = v ? 1.15 : 1, y = v ? .3 : 0, n = keys(t, 0, [[T.mit - 1.0, T.mit + .4, 1], [T.mit + .8, T.mit + 2.0, 2], [T.mit + 2.4, T.mit + 3.6, 3]]), g = Math.min(2, Math.floor(n)), k = n >= 3 ? 1 : ez(n - g), e = (a, b, r) => [a * S, y + b * S, r * S], W = [[e(0, 0, 2.7)], [e(-1.5, 0, 1.75), e(1.5, 0, 1.75)], [e(-1.3, 1.3, 1.38), e(-1.3, -1.3, 1.38), e(1.3, 1.3, 1.38), e(1.3, -1.3, 1.38)], [[-1, 1], [-1, -1], [1, 1], [1, -1]].flatMap(([a, b]) => [e(a * .92, b * 2.2, 1.06), e(a * 2.2, b * .92, 1.06)])];
        D.shade(0, y, R * .95, .7); D.ligne(Array.from({ length: 61 }, (_, i) => [R * Math.cos(i / 60 * 6.2832), y + R * Math.sin(i / 60 * 6.2832)]), '#d9b3c8', .30, .9, { plein: 'rgba(255,246,250,.9)', ferme: 1 }); W[g].forEach((p, i) => MEcoupe(p, W[g + 1][2 * i], W[g + 1][2 * i + 1], k));
        const N = 2 ** Math.floor(n + .3); pil(`${N} ${N > 1 ? _('cellules', 'cells') : _('cellule', 'cell')}`, v ? 0 : 7.4, v ? 5.25 : .4, 1, { size: .56, w: 700 }); pil(_('mitoses', 'mitoses'), v ? -2.6 : -7.4, v ? -5.1 : 0, show(t, T.mit - .1), { size: .52, ...Her.VERT }); pil(_('… des milliards', '… billions'), v ? 2.4 : 7.4, v ? -5.1 : -.8, show(t, T.mit + 2.2), { size: .48 }); });
      if (C > 0) D.groupe(C, () => { const P = v ? [[0, 2.85], [0, -2.95]] : [[-5.3, .4], [5.3, .4]], r = v ? 2.15 : 2.75; for (const i of [0, 1]) { const al = show(t, i ? T.dip + 2.0 : T.dip0 - .2), [x, y] = P[i], z = r / 2.95, c = (a, b, p, q, m) => Her.chromo({ x: x + a * z, y: y + b * z, p: p * z, q: q * z, w: .34 * z, c: m ? Her.PERE : Her.MERE }); D.groupe(al, () => { Her.cellule(x, y, r); Her.noyau(x, y, r * .78, 1); if (!i) { c(-1.3, .35, .72, 1.05, 0); c(-.62, .35, .72, 1.05, 1); c(.62, .2, .44, .62, 0); c(1.28, .2, .44, .62, 1); } else { c(-.6, .35, .72, 1.05, 1); c(.65, .2, .44, .62, 0); } });
          const w = show(t, i ? T.hap - .1 : T.dip - .1); if (v) { D.big(i ? 'n' : '2n', x - 4.1, y + .55, 1.1, w, { c: '#4b3fae', w: 780, note: false }); pil(i ? _('haploïde', 'haploid') : _('diploïde', 'diploid'), x - 4.0, y - .65, w, { size: .46, w: 700 }); pil(i ? _('humain :|23', 'human:|23') : _('humain :|46', 'human:|46'), x + 4.0, y, w, { size: .46, ...Her.VIOLET }); } else { pil(i ? _('haploïde : n', 'haploid: n') : _('diploïde : 2n', 'diploid: 2n'), x, -3.1, w, { size: .58, w: 750 }); pil(i ? _('humain : 23', 'human: 23') : _('humain : 46', 'human: 46'), x, 3.8, w, { size: .46, ...Her.VIOLET }); } } });
    },
    bilan(t) {
      const v = D.v, S = [[1, T.c2 - .5, _('une copie', 'one copy')], [4.99, T.ho - .6, _('homologues|séparés', 'homologues|separated')], [9, T.so - .4, _('chromatides|séparées', 'chromatids|separated')]], P = v ? [[-2.95, 3.1], [2.75, 3.1], [-2.6, -2.45], [3.0, -2.45]] : [[-8.9, .5], [-3.0, .5], [3.4, .5], [8.9, .5]], z = v ? [.58, .48, .42] : [.52, .46, .46], HW = [1.75, 2.55, 2.3];
      S.forEach(([f, q, n], i) => { const a = show(t, q), [x, y] = P[i]; if (a < .02) return; Her.meiose(f, x, y, z[i], { ...MES, al: a }); pil(n, x, y - (v ? 2.62 : 2.9), a, { size: v ? .42 : .46 }); if (i && !v) D.arrow(P[i - 1][0] + HW[i - 1] + .2, y, x - HW[i] - .2, y, a, GREY, .11); });
      const a = show(t, T.fe - 1.0), [x, y] = P[3]; if (a > .02) { Her.d3('ovule', x, y, v ? .52 : .54, a); Her.sperme(x + (v ? 1.15 : 1.2) + .9 * (1 - ez(seg(t, T.fe - .6, T.fe + 1.2))), y, .34, Math.PI, { t, al: a }); pil(_('fécondation :|46 de nouveau', 'fertilization:|46 again'), x, y - (v ? 2.62 : 2.9), a, { size: v ? .42 : .46, ...Her.VIOLET }); if (!v) D.arrow(P[2][0] + 2.5, y, x - 2.0, y, a, GREY, .11); }
    }
  };
}
const PLANCHES = { metaphase1: d => Bio.avec(d, () => { Her.meiose(3, 0, 0, 1.3, MES); D.ligne([[-1.0, -2.86], [-1.0, -3.06], [1.0, -3.06], [1.0, -2.86]], INK, .07, 1); }) };
