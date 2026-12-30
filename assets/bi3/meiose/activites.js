/* the student leads a meiosis: five steps, the chromosomes are dragged to their places and checked.
   E.ph = 0 pair them, 1 line up the pairs, 2 separate the homologues, 3 line up one by one, 4 separate the chromatids, 5 finished. Places are counted in units of the cell (its middle = 0, 0) */
const ACTIVITES = {
  etapes(r) {
    const T_ = [{ p: .74, q: 1.12 }, { p: .46, q: .66 }], W = .34, DX = 2.85;
    const pieces = (E, L_) => { E.P = L_.map(p => ({ x0: p.x, y0: p.y, ...p })); };
    const debut = n => { const E = { ph: 0, n, k: 1, mot: null, aide: 0, essais: 0, sens: [1, 1] }, m = n % 3, S = [[[-1.35, .75], [1.35, -.45], [.15, 1.15], [-.45, -1.15]], [[.25, .95], [-1.45, .1], [1.45, .35], [.1, -1.2]], [[1.4, .5], [-.2, -.55], [-1.35, -.9], [.1, 1.35]]][m]; pieces(E, [[0, 0], [0, 1], [1, 0], [1, 1]].map(([i, h], j) => ({ i, h, x: S[j][0], y: S[j][1], r: (hasard(j + m * 7) - .5) * .7 }))); return E; };
    /* sc = size of the cell on the screen, [cx, cy] = its middle */
    const vue = E => { const v = D.v, deux = E.ph > 2; return v ? { sc: deux ? .98 : 1.40, cx: deux ? -DX * .98 : 0, cy: deux ? .2 : .1, X: DX * .98 } : { sc: deux ? 1.42 : 1.18, cx: deux ? -DX * 1.42 : 0, cy: 0, X: DX * 1.42 }; };
    const ec = (p, E) => { const u = vue(E); return [u.cx + p.x * u.sc, u.cy + p.y * u.sc]; };
    const suivant = E => {
      const q = (i, h) => E.P.find(p => p.i === i && (h == null || p.h === h)); E.mot = null; E.k = 0; E.essais = 0;
      if (E.ph === 0) { E.ph = 1; pieces(E, [0, 1].map(i => ({ i, duo: 1, x: (q(i, 0).x + q(i, 1).x) / 2, y: (q(i, 0).y + q(i, 1).y) / 2, g: q(i, 0).x < q(i, 1).x ? 0 : 1 }))); }
      else if (E.ph === 1) { E.ph = 2; const A = E.P; pieces(E, A.flatMap(a => [0, 1].map(h => ({ i: a.i, h, x: (h === a.g ? -1 : 1) * .40, y: a.y })))); }
      else if (E.ph === 2) { E.sens = [0, 1].map(i => q(i, 0).x < 0 ? 1 : -1); const g = E.P.filter(p => p.x < 0); E.ph = 3; pieces(E, g.map(p => ({ i: p.i, h: p.h, x: p.i ? .75 : -.75, y: p.i ? -.95 : .85, r: 0 }))); }
      else if (E.ph === 3) { E.ph = 4; pieces(E, E.P.flatMap(p => [1, -1].map(s => ({ i: p.i, h: p.h, s, x: p.x, y: s * .15 })))); }
      else if (E.ph === 4) { E.ph = 5; E.fin = 0; }
    };
    const juge = E => {
      const q = (i, h) => E.P.find(p => p.i === i && p.h === h), d = (a, b) => Math.hypot(a.x - b.x, (a.y - b.y) * .8);
      if (E.ph === 0) { const a = d(q(0, 0), q(0, 1)), b = d(q(1, 0), q(1, 1)); if (a < 1.3 && b < 1.3) return 1; if (Math.min(d(q(0, 0), q(1, 1)), d(q(0, 1), q(1, 0))) < .95) return 'taille'; if (Math.min(d(q(0, 0), q(1, 0)), d(q(0, 1), q(1, 1))) < .95) return 'couleur'; return a < 1.3 ? 'courts' : b < 1.3 ? 'longs' : 'loin0'; }
      if (E.ph === 1) { if (E.P.some(p => Math.abs(p.x) > .6)) return 'ligne'; if (Math.abs(E.P[0].y - E.P[1].y) < 1.75) return 'serre'; return 1; }
      if (E.ph === 2) { if (E.P.some(p => Math.abs(p.x) < 1.0)) return 'pole'; for (const i of [0, 1]) if (q(i, 0).x * q(i, 1).x > 0) return i ? 'memeC' : 'memeL'; return 1; }
      if (E.ph === 3) { const [a, b] = E.P; if (Math.abs(a.x - b.x) < .9 && Math.abs(a.y) < 1.2 && Math.abs(b.y) < 1.2) return 'duo'; if (Math.abs(a.y) > .55 || Math.abs(b.y) > .55) return 'ligne2'; if (Math.abs(a.x - b.x) < 1.6) return 'serre2'; return 1; }
      for (const i of [0, 1]) { const S = E.P.filter(p => p.i === i); if (S.some(p => Math.abs(p.y) < .8)) return 'pole2'; if (S[0].y * S[1].y > 0) return i ? 'soeursC' : 'soeursL'; } return 1;
    };
    const place = E => { const V_ = (p, x, y) => { p.x = x; p.y = y; }; if (E.ph === 0) for (const p of E.P) V_(p, (p.i ? .8 : -.8) + (p.h ? .42 : -.42), p.i ? -.7 : .45); else if (E.ph === 1) E.P.forEach((p, i) => V_(p, 0, i ? -1.35 : .95)); else if (E.ph === 2) for (const p of E.P) V_(p, (p.x < 0 ? -1 : 1) * 1.7, p.y * .75); else if (E.ph === 3) for (const p of E.P) V_(p, p.i ? 1.22 : -.85, 0); else for (const p of E.P) V_(p, p.x, p.s * 1.25); };
    const verifie = E => { if (E.ph > 4) return; const m = juge(E); if (m === 1) suivant(E); else { E.mot = m; E.essais++; } };
    const DIT = {
      0: ['<b>Étape 1 sur 5, prophase I.</b> L’ADN est déjà copié. Place chaque chromosome à côté de son homologue.', '<b>Step 1 of 5, prophase I.</b> The DNA is already copied. Place each chromosome next to its homologue.'],
      1: ['<b>Oui, les homologues sont ensemble. Étape 2 sur 5, métaphase I.</b> Glisse chaque paire sur la ligne du milieu.', '<b>Yes, the homologues are together. Step 2 of 5, metaphase I.</b> Drag each pair to the middle line.'],
      2: ['<b>Oui, les paires sont alignées. Étape 3 sur 5, anaphase I.</b> Glisse chaque chromosome vers un pôle, à gauche ou à droite.', '<b>Yes, the pairs are lined up. Step 3 of 5, anaphase I.</b> Drag each chromosome towards a pole, left or right.'],
      3: ['<b>Oui, un de chaque paire de chaque côté. Étape 4 sur 5, métaphase II.</b> Dans la cellule de gauche, aligne les chromosomes un par un. L’autre cellule t’imite.', '<b>Yes, one from each pair on each side. Step 4 of 5, metaphase II.</b> In the cell on the left, line up the chromosomes one by one. The other cell copies you.'],
      4: ['<b>Oui, un par un. Étape 5 sur 5, anaphase II.</b> Glisse chaque chromatide vers un pôle, en haut ou en bas.', '<b>Yes, one by one. Step 5 of 5, anaphase II.</b> Drag each chromatid towards a pole, up or down.'],
      5: ['<b>La méiose est finie.</b> Quatre cellules, avec un seul chromosome de chaque paire dans chacune : un long et un court.', '<b>The meiosis is finished.</b> Four cells, each with a single chromosome from each pair: one long and one short.'],
      taille: ['Un long et un court ne sont pas homologues : ils ne portent pas les mêmes gènes. Cherche la même longueur.', 'A long one and a short one are not homologous: they do not carry the same genes. Look for the same length.'], couleur: ['Ces deux-là viennent du même parent, mais ils n’ont pas la même taille. Un homologue vient de l’autre parent.', 'These two come from the same parent, but they do not have the same size. A homologue comes from the other parent.'], courts: ['Les deux longs sont ensemble. Rapproche encore les deux courts.', 'The two long ones are together. Now bring the two short ones closer.'], longs: ['Les deux courts sont ensemble. Rapproche encore les deux longs.', 'The two short ones are together. Now bring the two long ones closer.'], loin0: ['Les homologues ne sont pas encore côte à côte. Cherche deux chromosomes de même longueur.', 'The homologues are not side by side yet. Look for two chromosomes of the same length.'],
      ligne: ['Une paire n’est pas encore au milieu. Place-la à cheval sur la ligne : un homologue de chaque côté.', 'One pair is not in the middle yet. Place it across the line: one homologue on each side.'], serre: ['Les deux paires se touchent. Place-les l’une au-dessus de l’autre.', 'The two pairs touch each other. Place them one above the other.'],
      pole: ['Un chromosome est resté au milieu. Chacun doit aller vers un pôle.', 'One chromosome is still in the middle. Each one must go to a pole.'], memeL: ['Les deux longs vont du même côté. Une cellule en aurait deux, et l’autre aucun. Sépare-les.', 'The two long ones go to the same side. One cell would have two of them, and the other none. Separate them.'], memeC: ['Les deux courts vont du même côté. Une cellule en aurait deux, et l’autre aucun. Sépare-les.', 'The two short ones go to the same side. One cell would have two of them, and the other none. Separate them.'],
      duo: ['Deux par deux, c’était la métaphase I. Il n’y a plus de paires ici : place-les un par un sur la ligne.', 'Two by two was metaphase I. There are no pairs left here: place them one by one on the line.'], ligne2: ['Un chromosome n’est pas encore sur la ligne.', 'One chromosome is not on the line yet.'], serre2: ['Les deux chromosomes se touchent. Écarte-les le long de la ligne.', 'The two chromosomes touch each other. Move them apart along the line.'],
      pole2: ['Une chromatide est restée au milieu. Chacune doit aller vers un pôle.', 'One chromatid is still in the middle. Each one must go to a pole.'], soeursL: ['Les deux chromatides du chromosome long vont du même côté. Sépare-les : une en haut, une en bas.', 'The two chromatids of the long chromosome go to the same side. Separate them: one up, one down.'], soeursC: ['Les deux chromatides du chromosome court vont du même côté. Sépare-les : une en haut, une en bas.', 'The two chromatids of the short chromosome go to the same side. Separate them: one up, one down.']
    };
    Bio.simu(r, {
      nom: ['Conduire une méiose : glisser les chromosomes à leur place, en cinq étapes', 'Leading a meiosis: drag the chromosomes to their places, in five steps'], taille: [20, 9.2], tel: [11.2, 11.0],
      etat: () => debut(0),
      boutons: [{ id: 'ok', nom: ['Vérifier', 'Check'], fait: E => verifie(E), fort: 1 }, { id: 'aide', nom: ['Montre-moi', 'Show me'], fait: E => { if (E.ph < 5) { place(E); suivant(E); } } }, { id: 'neuf', nom: ['Recommencer', 'Start again'], fait: E => { Object.assign(E, debut(E.n + 1)); } }],
      essais: [{ nom: 'step 2', bouton: [1] }, { nom: 'step 3', bouton: [1, 1], avance: 1 }, { nom: 'step 4', bouton: [1, 1, 1], avance: 1 }, { nom: 'step 5', bouton: [1, 1, 1, 1], avance: 1 }, { nom: 'end', bouton: [1, 1, 1, 1, 1], avance: 3 }, { nom: 'not separated', bouton: [1, 1, 0], avance: 1 }],
      pas(dt, V, E) { E.k = Math.min(1, E.k + dt * 1.6); if (E.ph === 5) E.fin = Math.min(1, E.fin + dt * .55); },
      prend(x, y, V, E, essai) { if (E.ph > 4) return null; let m = null, d = 1.25; E.P.forEach((p, i) => { const [a, b] = ec(p, E), e = Math.hypot(a - x, (b - .15 - y) * (E.ph === 4 || E.ph === 3 ? 1.1 : .72)); if (e < d) { d = e; m = i; } }); if (m != null && !essai) { E.mot = null; E.tenu = m; } return m; },
      bouge(i, x, y, V, E) { const u = vue(E), p = E.P[i]; let a = (x - u.cx) / u.sc, b = (y - u.cy) / u.sc; const R = E.ph > 2 ? 1.95 : 2.45, l = Math.hypot(a, b); if (l > R) { a *= R / l; b *= R / l; } p.x = a; p.y = b; },
      lache(i, x, y, V, E) { E.tenu = null; },
      dit: (V, E) => E.mot ? DIT[E.mot] : DIT[E.ph],
      dessin(t, V, E) {
        const v = D.v, _ = Bio._, u = vue(E), k = ez(E.k), C = h => h ? Her.PERE : Her.MERE, chr = (p, x, y, o = {}) => Her.chromo({ ...T_[p.i], w: W, x, y, c: C(p.h), al: 1, ...o });
        const NOMS = [['prophase I', 'prophase I'], ['métaphase I', 'metaphase I'], ['anaphase I', 'anaphase I'], ['métaphase II', 'metaphase II'], ['anaphase II', 'anaphase II'], ['quatre cellules', 'four cells']][E.ph]; D.pill(_(...NOMS), v || E.ph === 3 || E.ph === 4 ? 0 : -8.0, v ? 5.0 : 4.0, { size: .46, w: 700 });
        if (E.ph === 5) { const f = L(7, 9, ez(E.fin)); Her.meiose(f, 0, v ? 0 : 0, v ? .94 : .95, { sens: E.sens }); return; }
        if (E.ph < 3) D.monde(u.cx, u.cy, u.sc, () => {
          const an = E.ph === 2; Her.cellule(0, 0, 3.3, {}, () => { if (E.ph === 0) Her.noyau(0, 0, 2.62, 1); else { const po = [[-2.75, 0], [2.75, 0]]; Her.fuseau(...po, { h: 2.1, al: k * .9, k }); if (an) for (const p of E.P) { const s = p.x < 0 ? 0 : 1; Her.fibre(po[s], [p.x, p.y], .9); } if (!an) D.ligne([[0, 2.9], [0, -2.9]], '#6a4fd0', .06, 1, { tirets: 1 }); for (const s of [0, 1]) Her.pole(...po[s], 1, .85, s); } });
          const T = E.P.map((p, i) => i).sort((a, b) => (a === E.tenu) - (b === E.tenu)); for (const i of T) { const p = E.P[i]; if (p.duo) for (const h of [0, 1]) chr({ i: p.i, h }, p.x + (h === p.g ? -.40 : .40), p.y, { deux: 1, ecart: .14 }); else chr(p, p.x, p.y, { deux: 1, ecart: an ? .30 : .42, rot: (p.r || 0) * 1, kin: an ? 1 : 0, traine: an && Math.abs(p.x) > .7 ? Math.sign(p.x) * Math.min(1, (Math.abs(p.x) - .6) * 1.2) : undefined }); }
        });
        else for (const s of [-1, 1]) D.monde(s < 0 ? u.cx : -u.cx, u.cy, u.sc, () => {
          const po = [[0, 2.15], [0, -2.15]]; Her.cellule(0, 0, 2.62, {}, () => { Her.fuseau(...po, { h: 1.7, al: k * .9, k }); if (E.ph === 4) for (const p of E.P) Her.fibre(po[p.y > 0 ? 0 : 1], [p.x, p.y], .9); else D.ligne([[-2.3, 0], [2.3, 0]], '#6a4fd0', .06, s < 0 ? 1 : .45, { tirets: 1 }); for (const e of [0, 1]) Her.pole(...po[e], 1, .7, e); });
          E.P.forEach(p => { const h = s < 0 ? p.h : 1 - p.h; if (E.ph === 3) chr({ i: p.i, h }, p.x, p.y, { deux: 1, ecart: .34, rot: Math.PI / 2 * ez(cl(1.25 - Math.abs(p.y) * 1.5)) }); else chr({ i: p.i, h }, p.x, p.y, { rot: Math.PI / 2, kin: 1, traine: Math.abs(p.y) > .4 ? Math.sign(p.y) * Math.min(1, (Math.abs(p.y) - .3) * 1.3) : undefined }); }); if (s < 0) D.ring(0, 0, 2.80, 1, '#ffb81c', .10);
        });
      }
    });
  }
};
