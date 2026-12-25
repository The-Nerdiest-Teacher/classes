const ACTIVITES = {
  /* touch the chiral carbon */
  etoile(root) {
    const P = (q, M, bon, oui) => ({ q, M, bon, oui }), L_ = [
      P(['butan-2-ol', 'butan-2-ol'], { n: 4, G: 'ol', p: 2 }, 1, ['H, OH, méthyle, éthyle.', 'H, OH, methyl, ethyl.']),
      P(['propan-2-ol', 'propan-2-ol'], { n: 3, G: 'ol', p: 2 }, -1, ['Le carbone du milieu porte deux méthyles pareils.', 'The middle carbon carries two identical methyls.']),
      P(['3-méthylhexane', '3-methylhexane'], { n: 6, ram: [[3, 'méthyl']] }, 2, ['H, méthyle, éthyle, propyle.', 'H, methyl, ethyl, propyl.']),
      P(['3-méthylpentane', '3-methylpentane'], { n: 5, ram: [[3, 'méthyl']] }, -1, ['Le carbone 3 porte deux éthyles pareils.', 'Carbon 3 carries two identical ethyls.']),
      P(['alanine', 'alanine'], 'alanineL', 1, ['H, NH₂, méthyle, COOH.', 'H, NH₂, methyl, COOH.']),
      P(['2-chlorobutane', '2-chlorobutane'], 'chloro2butane', 2, ['H, Cl, méthyle, éthyle.', 'H, Cl, methyl, ethyl.']),
      P(['limonène (orange)', 'limonene (orange)'], 'limoneneR', 4, ['H, le petit groupe avec sa liaison double, et l’anneau suivi dans un sens puis dans l’autre.', 'H, the small group with its double bond, and the ring followed one way, then the other.']),
      P(['ibuprofène', 'ibuprofen'], 'ibuprofene', 10, ['H, méthyle, COOH et l’anneau de benzène.', 'H, methyl, COOH and the benzene ring.'])
    ];
    let n = 0, Q = [], choisi = -2, fini = false; const tete = el('p', 'nom_choix'), forme = q => typeof q === 'string' ? MOL[q] : Org.plat(q);
    const A = Org.labo(root, 18, 6.6, [10, 8], d => { const I = L_[n], M = forme(I.M), X = M.f.map(q => q[1]), Y = M.f.map(q => q[2]), l = Math.max(...X) - Math.min(...X) || 1, h = Math.max(...Y) - Math.min(...Y) || 1, cx = (Math.max(...X) + Math.min(...X)) / 2, cy = (Math.max(...Y) + Math.min(...Y)) / 2, z = Math.min(d.v ? 1.7 : 2.0, (d.v ? 8.2 : 14) / l, (d.v ? 5.4 : 4.4) / h); Q = Ch.topo(M, -cx * z, -cy * z, { z, w: .1, carbones: 1, fond: choisi >= 0 ? [[[choisi], fini ? '#ffd76a' : '#ffd0ca']] : [] }); if (fini && I.bon >= 0) d.big('★', Q[I.bon][0], Q[I.bon][1] - .02, .9, 1, { c: '#d98a00' }); }, 1);
    root.prepend(tete); const suite = A.bouton('Suivante', 'Next', () => { n = (n + 1) % L_.length; montre(); }), aucun = A.bouton('Aucun carbone chiral', 'No chiral carbon', () => juge(-1));
    function montre() { choisi = -2; fini = false; tete.innerHTML = `${n + 1} / ${L_.length}. ` + deux(L_[n].q); A.dit('Touche un carbone.', 'Tap a carbon.'); A.d.peindre(); }
    function juge(i) {
      if (fini) return; const I = L_[n], M = forme(I.M); choisi = i;
      if (i === I.bon) { fini = true; A.dit('Oui. ' + I.oui[0], 'Yes. ' + I.oui[1]); }
      else if (i === -1) A.dit('Il y en a un. Cherche un carbone qui porte un seul H, ou aucun.', 'There is one. Look for a carbon that carries only one H, or none.');
      else if (M.f[i][0] !== 'C') A.dit('Ce n’est pas un carbone.', 'This is not a carbon.');
      else { const h = M.f[i][3], db = M.b.some(([a, b, k]) => (a === i || b === i) && k > 1); A.dit(h > 1 ? `Il porte ${h} H pareils.` : db ? 'Il a une liaison double : il ne porte que trois groupements.' : 'Compare ses groupements jusqu’au bout : deux sont pareils.', h > 1 ? `It carries ${h} identical H.` : db ? 'It has a double bond: it carries only three groups.' : 'Compare its groups right to the end: two are identical.'); }
      A.d.peindre();
    }
    Org.clic(A.d, (x, y) => { let j = -1, m = .95; Q.forEach((p, i) => { const l = Math.hypot(p[0] - x, p[1] - y); if (l < m) { m = l; j = i; } }); if (j >= 0) juge(j); }); montre();
  },

  /* turn the second one until it looks like the first, or say that it is the mirror image */
  superpose(root) {
    const H = '#eef0f7', R = '#e23b2e', B = '#3f62e8', V = '#1fa855', J = '#f2b21b', S = [[Org.tetra(H, R, B, V), 0, 2.2], [Org.tetra(H, R, B, V), 1, 1.0], [Org.tetra(J, R, B, B), 1, 2.6], [Org.tetra(J, V, H, R), 1, -1.4], [Org.tetra(J, V, H, R), 0, -2.3]]; let n = 0, T;
    const pareil = ([M, m]) => !m || new Set(M.a.slice(1).map(q => q[0])).size < 4, tete = el('p', 'nom_choix'), A = Org.labo(root, 18, 7, [10, 8.4], d => { if (!T) return; const [M, m, a] = S[n], x = d.v ? 2.5 : 4.4, z = d.v ? 1.15 : 1.55, o = { lettres: Org.MUET, z, rx: .42 }; Ch.mol3(M, -x, .1, o); Ch.mol3(m ? Org.miroir(M) : M, x, .1, { ...o, ry: a + T.v * Math.PI / 180 }); d.ligne([[0, 2.8], [0, -2.8]], '#b9c2d6', .05); });
    root.prepend(tete); T = Ch.curseur(A.z, ['Tourner', 'Turn'], 0, 360, 2, 0, v => v + '°', () => A.d.peindre());
    const juge = r => { const p = pareil(S[n]), q = new Set(S[n][0].a.slice(1).map(q => q[0])).size < 4; A.dit(r === p ? (p ? (q ? 'Oui. Deux boules sont pareilles, alors l’image se superpose : la molécule n’est pas chirale.' : 'Oui. En la tournant, tout tombe juste.') : 'Oui. Quand deux boules tombent juste, les deux autres sont échangées.') : 'Pas tout à fait. Tourne jusqu’à ce que deux boules soient à la même place, puis regarde les deux autres.', r === p ? (p ? (q ? 'Yes. Two balls are identical, so the image can be superimposed: the molecule is not chiral.' : 'Yes. When we turn it, everything matches.') : 'Yes. When two balls match, the other two are swapped.') : 'Not quite. Turn it until two balls are in the same place, then look at the other two.'); };
    A.bouton('La même', 'The same', () => juge(true)); A.bouton('Son image dans un miroir', 'Its mirror image', () => juge(false)); A.bouton('Suivante', 'Next', () => { n = (n + 1) % S.length; montre(); });
    function montre() { tete.innerHTML = `${n + 1} / ${S.length}`; T.met(0); A.dit('Tourne la molécule de droite, puis décide.', 'Turn the molecule on the right, then decide.'); } montre();
  },

  /* 61 degrees for pure carvone in the standard tube */
  polarimetre(root) {
    let T; const A = Org.labo(root, 18, 6.2, [10, 9.4], (d, t) => { if (!T) return; const s = T.v, w = -(61 * (2 * s - 100) / 100) * Math.PI / 180, v = d.v, _ = (f, e) => LG === 'en' ? e : f, y = v ? 2.2 : .5, z = v ? .56 : 1, X = q => q * z; d.plaque(X(-7.7), y, 1.4 * z, 1.3 * z, '#4b5570', 1, .2); d.ball_([X(-6.9), y], .4 * z, '#ffe07a', 1); d.ligne([[X(-6.5), y], [X(7.0), y]], '#ffdf80', .34 * z, .75); d.plaque(X(-.2), y, 6.6 * z, 2.4 * z, 'rgba(188,220,250,.55)', 1, .3); d.cadreFin(X(-.2), y, 6.6 * z, 2.4 * z);
      const M = Org.tetra('#eef0f7', '#e23b2e', '#3f62e8', '#1fa855'), N = Org.miroir(M), k = Math.round(s / 10); for (let i = 0; i < 10; i++) { const q = Ch.errer(i, t, .25), x = X(-3.0 + (i % 5) * 1.4), y1 = y + (i < 5 ? .6 : -.6) * z, r = (i * 7 + 3) % 10 < k; Ch.mol3(r ? M : N, x + q[0] * z, y1 + q[1] * z, { lettres: Org.MUET, z: .27 * z, ry: t * .6 + i, rx: i, ombre: false }); }
      const cad = (x, y, r, w) => { d.ball_([x, y], r, '#fff', 1); d.ring(x, y, r, 1, '#7f8dab', .06); d.ligne([[x, y - r * .85], [x, y + r * .85]], '#c9d0de', .05, 1, { tirets: 1 }); const a = [x + r * .82 * Math.sin(w), y + r * .82 * Math.cos(w)], b = [2 * x - a[0], 2 * y - a[1]]; d.ligne([a, b], '#b4540a', .13, 1, { fleche: 1 }); d.ligne([b, a], '#b4540a', .13, 1, { fleche: 1 }); };
      cad(X(-4.9), y, .95 * z, 0); if (v) cad(0, -2.0, 1.75, w); else cad(5.6, y, 1.7, w); if (v) d.ligne([[X(7.0), y], [X(7.0), -2.0], [1.9, -2.0]], '#ffdf80', .18, .75); d.big(_('avant', 'before'), X(-4.9), y - (v ? 1.05 : 1.5), .42, 1, { w: 600, min: d.min }); d.big(_('après', 'after'), v ? 0 : 5.6, v ? -4.15 : y - 2.15, .42, 1, { w: 600, min: d.min }); });
    T = Ch.curseur(A.z, ['Carvone R (menthe)', 'R-carvone (mint)'], 0, 100, 5, 100, v => v + ' %', maj); for (const [f, e, v] of [['menthe pure', 'pure mint', 100], ['moitié-moitié', 'half and half', 50], ['carvi pur', 'pure caraway', 0]]) A.bouton(f, e, () => T.met(v));
    function maj() { const s = T.v, a = Math.round(-61 * (2 * s - 100) / 100), n = String(Math.abs(a)); A.dit(a === 0 ? 'La lumière ne tourne pas : le mélange est racémique.' : `La lumière tourne de ${n}° vers la ${a < 0 ? 'gauche' : 'droite'}. ${s === 100 || s === 0 ? 'Un seul énantiomère : c’est le plus grand angle possible.' : `Il reste ${Math.abs(2 * s - 100)} % d’un énantiomère qui n’est pas annulé par l’autre.`}`, a === 0 ? 'The light does not turn: the mixture is racemic.' : `The light turns by ${n}° to the ${a < 0 ? 'left' : 'right'}. ${s === 100 || s === 0 ? 'Only one enantiomer: this is the largest possible angle.' : `${Math.abs(2 * s - 100)}% of one enantiomer is left, not cancelled by the other.`}`); }
    maj();
  }
};
