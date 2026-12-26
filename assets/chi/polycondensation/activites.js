const ACTIVITES = {
  /* two molecules, their ends, and a chain that goes on or stops */
  bouts(root) {
    const MO = [
      [['acide hexanedioïque', 'hexanedioic acid'], ['a', 'a'], Org.fil('OCCCCCCO', { O: [1, 6] })],
      [['acide éthanoïque', 'ethanoic acid'], ['c', 'a'], Org.fil('CCO', { O: [1] })],
      [['éthane-1,2-diol', 'ethane-1,2-diol'], ['o', 'o'], Org.fil('OCCO')],
      [['éthanol', 'ethanol'], ['c', 'o'], Org.fil('CCO')],
      [['hexane-1,6-diamine', 'hexane-1,6-diamine'], ['n', 'n'], Org.fil('NCCCCCCN')],
      [['acide lactique', 'lactic acid'], ['o', 'a'], Org.fil('OCCO', { O: [2], r: { 1: 'C' } })]
    ], CO = ['#f3c9c1', '#f3c9c1', '#bfe3cf', '#bfe3cf', '#c6d4fa', '#ffdfa6'], lien = (p, q) => ({ ao: 'e', oa: 'e', an: 'm', na: 'm' })[p + q];
    let C1, C2, ch = [], eau = 0, t0 = -9, T = 0;          // ch = pieces in place: [molecule, left end, right end]
    const A = Org.labo(root, 18, 7.8, [10, 10.4], (d, t) => {
      T = t; if (!C2) return; const v = d.v, [a, b] = [MO[C1.v], MO[C2.v]], za = v ? .74 : .95;
      if (v) { Ch.topo(a[2], 0, 4.05, { z: za, w: .1 }); Ch.topo(b[2], 0, 2.05, { z: za, w: .1 }); } else { Ch.topo(a[2], -4.4, 2.2, { z: za, w: .1 }); Ch.topo(b[2], 4.4, 2.2, { z: za, w: .1 }); d.big('+', 0, 2.15, .8, 1, { w: 600 }); }
      const w = v ? 2.5 : 3.0, r = v ? .6 : .62, pas = w + .2, vis = v ? 3 : 5, n = ch.length, f = seg(t, t0, t0 + .9), g = n > 1 && f < 1 ? 1 : 0, nn = g ? L(n - 1, n, ez(seg(f, 0, .5))) : n, cam = nn < vis ? (nn - vis) / 2 : nn - vis, y = v ? -.9 : -.35, x0 = -(vis - 1) / 2 * pas, X = i => x0 + (i - cam) * pas + (i === n - 1 && g ? (1 - ez(seg(f, 0, .55))) * 4 : 0), deb = Math.max(0, Math.floor(cam));
      for (let i = deb; i < n; i++) PC.maillon(d, X(i), y, w, '', '', i === n - 1 && g ? seg(f, 0, .2) : 1, CO[ch[i][0]]);
      for (let i = deb; i < n; i++) { const q = i === n - 1 && g ? seg(f, 0, .2) : 1, lie = i > 0 && !(i === n - 1 && g && f < .55); if (!i) PC.bout(d, ch[0][1], X(0) - w / 2, y, r, 1); else if (lie) PC.bout(d, lien(ch[i - 1][2], ch[i][1]), X(i) - w / 2 - .1, y, r, 1); else { PC.bout(d, ch[i - 1][2], X(i - 1) + w / 2, y, r, 1); PC.bout(d, ch[i][1], X(i) - w / 2, y, r, q); } if (i === n - 1) PC.bout(d, ch[i][2], X(i) + w / 2, y, r, q); }
      if (deb > 0) d.big('…', x0 - w / 2 - (v ? .1 : 0), y + .95, .7, 1, { note: false }); if (g && f > .5) { const e = ez(seg(f, .5, 1)); Ch.goutte(X(n - 1) - w / 2, y - .7 - e * 1.3, .32, '#5fb3ee', seg(f, .5, .62) * (1 - seg(f, .85, 1))); }
      const yc = v ? -3.9 : -3.0; [[n, LG === 'en' ? `molecule${n === 1 ? '' : 's'} in the chain` : `molécule${n > 1 ? 's' : ''} dans la chaîne`, '#1f55e0'], [eau, LG === 'en' ? `water molecule${eau === 1 ? '' : 's'} gone` : eau > 1 ? 'molécules d’eau parties' : 'molécule d’eau partie', '#0b7fa6']].forEach(([q, s, c], i) => { const x = v ? 0 : (i ? 4.4 : -4.4), Y = v ? -2.9 - i * 1.35 : yc; d.big(String(q), v ? -3.9 : x - 3.1, Y, .8, 1, { c, w: 750 }); d.big(s, v ? .6 : x + .5, Y, .44, 1, { w: 600 }); });
    });
    const neuf = () => { const [a] = [MO[C1.v]]; ch = [[C1.v, a[1][0], a[1][1]]]; eau = 0; t0 = -9; A.dit('Attache l’autre molécule au bout de droite.', 'Link the other molecule to the right end.'); };
    const zone = el('div', 'choisir'); A.z.append(zone); C1 = Ch.choix(zone, MO.map(q => q[0]), 0, () => C2 && neuf()); const zone2 = el('div', 'choisir'); zone2.style.marginTop = '.6rem'; A.z.append(zone2); C2 = Ch.choix(zone2, MO.map(q => q[0]), 2, () => neuf());
    const nomb = { a: ['un COOH', 'a COOH'], o: ['un OH', 'an OH'], n: ['un NH₂', 'an NH₂'] };
    A.bouton('attacher', 'link', () => {
      const n = ch.length, fin = ch[n - 1][2]; if (fin === 'c') return A.dit(`Le bout est un CH₃ : il ne réagit pas. ${n > 1 ? 'La chaîne est finie.' : ''}`, `The end is a CH₃: it does not react. ${n > 1 ? 'The chain is finished.' : ''}`);
      const j = n % 2 ? C2.v : C1.v, [p, q] = MO[j][1], o = lien(fin, p) ? [j, p, q] : lien(fin, q) ? [j, q, p] : null; if (!o) return A.dit(`Au bout de la chaîne, il y a ${nomb[fin][0]}. L’autre molécule n’a rien qui réagit avec lui.`, `At the end of the chain, there is ${nomb[fin][1]}. The other molecule has nothing that reacts with it.`);
      ch.push(o); eau++; t0 = T; const L_ = lien(fin, o[1]) === 'e' ? ['ester', 'ester', 'polyester', 'polyester'] : ['amide', 'amide', 'polyamide', 'polyamide'], an = L_[0][0] === 'e' ? 'an' : 'an';
      if (o[2] === 'c') A.dit(`Un lien ${L_[0]}, puis un CH₃ au bout : rien ne peut suivre.`, `${an[0].toUpperCase() + an.slice(1)} ${L_[1]} link, then a CH₃ at the end: nothing can follow.`); else if (ch[0][1] === 'c') A.dit(`Un lien ${L_[0]} de plus. À gauche, le CH₃ bloque ce côté.`, `One more ${L_[1]} link. On the left, the CH₃ blocks that side.`); else if (ch.length < 4) A.dit(`Un lien ${L_[0]}, et il reste un bout qui réagit.`, `${an[0].toUpperCase() + an.slice(1)} ${L_[1]} link, and there is still an end that reacts.`); else A.dit(`La chaîne peut continuer sans fin : c’est un <b>${L_[2]}</b>.`, `The chain can go on without end: it is a <b>${L_[3]}</b>.`);
    });
    A.bouton('recommencer', 'start again', neuf); neuf();
  },

  /* where can water cut the chain? */
  coupe(root) {
    const kev = Org.trace([['C'], [0, 'R'], [0, 'C', 60], [-60, 'N'], [0, 'R'], [0, 'N'], [60, 'C', 120], [0, 'C']], { centre: 1 });
    const Q = [
      [PC.PETu, 1.62, .98, ['le PET', 'PET'], ['un diacide et un diol', 'a diacid and a diol']],
      [Org.fil('CCCNCCCCCCNCC', { O: [2, 11] }), 1.42, .86, ['le nylon 6,6', 'nylon 6,6'], ['un diacide et une diamine', 'a diacid and a diamine']],
      [Org.motif(3, 'CH3'), 1.9, 1.35, ['le polypropène', 'polypropene'], null],
      [Org.fil('COCCOCCOC', { O: [3, 6], r: { 2: 'C', 5: 'C' } }), 1.75, 1.2, ['l’acide polylactique', 'polylactic acid'], ['de l’acide lactique', 'lactic acid']],
      [kev, 1.4, .92, ['le kevlar', 'Kevlar'], ['un diacide et une diamine', 'a diacid and a diamine']],
      [Org.fil('CCNCCNCC', { O: [1, 4], r: { 3: 'C' } }), 1.8, 1.3, ['une protéine', 'a protein'], ['des acides aminés', 'amino acids']]
    ];
    const el_ = (M, i) => M.f[i][0], acyle = (M, i) => el_(M, i) === 'C' && M.b.some(([a, b, k]) => k === 2 && (a === i && el_(M, b) === 'O' || b === i && el_(M, a) === 'O')), bonne = (M, [i, j, k]) => k === 1 && (acyle(M, i) && el_(M, j) !== 'C' || acyle(M, j) && el_(M, i) !== 'C'), cyc = (M, i) => M.b.filter(([a, b, k]) => (a === i || b === i) && k === 2 && el_(M, a) === 'C' && el_(M, b) === 'C').length > 0;
    let i = 0, ok = 0, t0 = -9, T = 0, P = [], G = null;          // G = [left piece, right piece] after the cut
    const A = Org.labo(root, 18, 7.8, [10, 10.4], (d, t) => {
      T = t; const v = d.v, [M, zl, zt] = Q[i], z = v ? zt : zl, y = v ? .8 : .3, k = ok ? seg(t, t0, t0 + 1.4) : 0, e = ez(seg(k, .5, 1));
      if (!G || k < .45) { P = Ch.topo(M, 0, y, { z, w: .1, fond: G ? [[G.lien, '#ffe3a1']] : [] }); if (G) { const w = ez(seg(k, 0, .42)); Ch.mol3('eau', G.mx * z + (1 - w) * 2, y + G.my * z - .9 * z - (1 - w) * 2.2, { z: v ? .8 : 1.05, al: seg(k, 0, .1), ombre: false, rz: .4 }); } }
      else { const [S1, S2] = G.S, g = (v ? .12 : .9) * e, h = (v ? 1.3 : .75) * e; Ch.topo(S1, -g, y + h, { z, w: .1, fond: [[G.c1, '#cfe0ff']] }); Ch.topo(S2, g, y - h, { z, w: .1, fond: [[G.c2, '#cfe0ff']] }); }
      for (const s of [-1, 1]) { const q = M.f.reduce((a, b) => s * b[1] > s * a[1] + .01 ? b : a), c = G ? e : 0; d.big('…', s * Math.min(s * q[1] * z + (v ? .4 : .5) + (v ? .12 : .9) * c, v ? 4.8 : 8.7), y + q[2] * z + .15 - s * (v ? 1.3 : .75) * c, .55, 1, { note: false }); }
      d.big(Q[i][3][LG === 'en' ? 1 : 0], 0, v ? -4.2 : -3.25, .58, 1, { w: 700 });
    });
    const boutons = () => { z.innerHTML = ''; z.append(ok ? bouton('clair', i + 1 < Q.length ? bi('chaîne suivante', 'next chain') : bi('recommencer', 'start again'), () => { i = (i + 1) % Q.length; dire(); }) : bouton('clair', bi('l’eau ne peut rien couper ici', 'water cannot cut anything here'), () => { if (Q[i][4]) return A.dit('Regarde mieux : il y a un C=O dans la chaîne principale. Qu’est-ce qui est attaché à ce carbone?', 'Look again: there is a C=O in the main chain. What is attached to that carbon?'); ok = 1; t0 = T; A.dit('Oui : la chaîne n’a que des liaisons C–C. C’est un polymère d’addition, et l’eau ne lui fait rien.', 'Yes: the chain has only C–C bonds. It is an addition polymer, and water does nothing to it.'); boutons(); })); };
    const dire = () => { ok = 0; G = null; A.dit(`Chaîne ${i + 1} sur ${Q.length}. Touche une liaison que l’eau peut couper.`, `Chain ${i + 1} of ${Q.length}. Tap a bond that water can cut.`); boutons(); };
    Org.clic(A.d, (x, y) => {
      if (ok) return; const M = Q[i][0]; let B = null, m = .75; M.b.forEach(b => { const p = P[b[0]], q = P[b[1]], u = cl(((x - p[0]) * (q[0] - p[0]) + (y - p[1]) * (q[1] - p[1])) / ((q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2), .15, .85), l = Math.hypot(p[0] + u * (q[0] - p[0]) - x, p[1] + u * (q[1] - p[1]) - y); if (l < m) { m = l; B = b; } }); if (!B) return;
      const [a, b, k] = B; if (!bonne(M, B)) return cyc(M, a) && cyc(M, b) ? A.dit('Le cycle est très stable : l’eau ne le brise pas.', 'The ring is very stable: water does not break it.') : k === 2 ? A.dit('Le C=O reste intact. Regarde la liaison d’à côté.', 'The C=O stays intact. Look at the bond beside it.') : el_(M, a) === 'C' && el_(M, b) === 'C' ? A.dit('Une liaison C–C : l’eau ne peut pas la couper.', 'A C–C bond: water cannot cut it.') : A.dit('Presque : c’est l’autre côté. L’eau attaque le carbone qui porte le =O.', 'Almost: it is the other side. Water attacks the carbon that carries the =O.');
      const C = acyle(M, a) && el_(M, b) !== 'C' ? a : b, N = a + b - C, vu = new Set([C]), pile = [C]; while (pile.length) { const p = pile.pop(); for (const [g, h] of M.b) { if (g === a && h === b) continue; const q = g === p ? h : h === p ? g : -1; if (q >= 0 && !vu.has(q)) { vu.add(q); pile.push(q); } } }
      const I = M.f.map((_, q) => q), Sc = Org.sous(M, I.filter(q => vu.has(q)), { [N]: 'O' }), Sn = Org.sous(M, I.filter(q => !vu.has(q))), gauche = M.f[C][1] < M.f[N][1], dO = M.b.find(([g, h, o]) => o === 2 && (g === C || h === C)); ok = 1; t0 = T;
      G = { lien: [C, N, dO[0] + dO[1] - C], mx: (M.f[C][1] + M.f[N][1]) / 2, my: (M.f[C][2] + M.f[N][2]) / 2, S: gauche ? [Sc, Sn] : [Sn, Sc], c1: [], c2: [] }; G[gauche ? 'c1' : 'c2'] = [Sc.de.indexOf(N)]; G[gauche ? 'c2' : 'c1'] = [Sn.de.indexOf(N)];
      const am = el_(M, N) === 'N', F = Q[i][4]; A.dit(`Oui, un lien ${am ? 'amide' : 'ester'}. L’eau donne OH au C=O et H à l’${am ? 'azote' : 'oxygène'}. À la fin, il reste ${F[0]}.`, `Yes, an ${am ? 'amide' : 'ester'} link. Water gives OH to the C=O and H to the ${am ? 'nitrogen' : 'oxygen'}. In the end, ${F[1]} remain${/ and |acids/.test(F[1]) ? '' : 's'}.`); boutons();
    });
    const z = el('div', 'rang'); z.style.marginBottom = '.8rem'; A.c.before(z); dire();
  }
};
