const ACTIVITES = {
  /* seal a tube with N₂O₄ and NO₂, read the equilibrium, compare the trials */
  essais(root) {
    const O = Eq.labo(root), _ = Eq._, KT = [[25, .005], [50, .021], [100, .211]], mol = v => Ch.nombre(v, 3) + ' mol/L'; let etat = 0, t0 = 0, temps = 0, L_ = [], fin = null;
    const A = Ch.curseur(O.z, ['N₂O₄ au départ', 'N₂O₄ at the start'], 0, .2, .01, .1, mol, neuf), B = Ch.curseur(O.z, ['NO₂ au départ', 'NO₂ at the start'], 0, .2, .01, 0, mol, neuf), T = Ch.choix(O.r, KT.map(([q]) => [q + ' °C', q + ' °C']), 2, () => { L_ = []; neuf(); });
    const go = bouton('', bi('Sceller et attendre', 'Seal and wait'), () => { if (etat === 1 || A.v + B.v === 0) return; etat = 1; t0 = temps; const K = KT[T.v][1], a = A.v, b = B.v, x = (-(4 * b + K) + Math.sqrt((4 * b + K) ** 2 - 16 * (b * b - K * a))) / 8; fin = [a - x, b + 2 * x]; O.dis('Les deux gaz se changent l’un en l’autre…', 'The two gases turn into each other…'); }); O.b.append(go);
    const d = Ch.anime(O.c, 18, 8, (d, t) => {
      temps = t; const v = d.v, k = etat === 0 ? 0 : etat === 1 ? cl((t - t0) / 3) : 1; if (etat === 1 && k >= 1) { etat = 2; setTimeout(note, 0); } const u = 1 - Math.exp(-4 * k) * (1 - k), a = fin && etat ? L(A.v, fin[0], u) : A.v, b = fin && etat ? L(B.v, fin[1], u) : B.v, N = Math.max(1, Math.round((2 * A.v + B.v) / 2 * 60)), n = Math.min(N, a / (2 * A.v + B.v || 1) * 2 * N);
      const w = v ? 9.4 : 6.6, h = v ? 3.6 : 5.6, X = v ? 0 : -5.4, Y = v ? 3.4 : .4; Eq.gazNO2(X, Y, w, h, A.v + B.v ? N : 0, n, { t, ph: etat ? (t - t0) * .5 : 0, r: .17, teinte: v ? 1 : 1.05 }); D.mots([['[N₂O₄] = ' + Ch.nombre(a, 3), '#1f55e0'], ['    [NO₂] = ' + Ch.nombre(b, 3), '#a34a12']], X, Y - h / 2 - .6, v ? .42 : .44);
      const R = L_.slice(-4), Q = Eq.tableau({ x: v ? 0 : 3.7, y: v ? -2.2 : 0, w: v ? 9.6 : 10.2, l: v ? .9 : 1, h: v ? 1.0 : 1.2, size: v ? .38 : .44, cols: ['[N₂O₄]', '[NO₂]', '', ''], c: { 0: '#1f55e0', 1: '#a34a12' }, rows: [0, 1, 2, 3].map(i => R[i] ? [String(L_.length - R.length + i + 1), Ch.nombre(R[i][0], 4), Ch.nombre(R[i][1], 4), Ch.nombre(R[i][1] / R[i][0], 1), Ch.nombre(R[i][1] ** 2 / R[i][0], KT[T.v][1] < .1 ? 3 : 2)] : ['']), fonds: R.map((_, i) => [i, 3, '#ffe08a']) }); const p = Q(-1, 2), q = Q(-1, 3), z = v ? .26 : .29; Ch.frac('[NO₂]', '[N₂O₄]', p[0], p[1], z); Ch.frac('[NO₂]²', '[N₂O₄]', q[0], q[1], z);
    }, [10, 11]);
    function note() { L_.push(fin); const n = L_.length, K = KT[T.v]; n < 2 ? O.dis('Un premier essai. Change le mélange de départ et recommence.', 'A first trial. Change the starting mixture and try again.') : O.dis(`${n} essais à ${K[0]} °C : la dernière colonne donne toujours le même nombre, K~c~. ${n > 3 ? 'Essaie maintenant une autre température.' : ''}`, `${n} trials at ${K[0]} °C: the last column always gives the same number, K~c~. ${n > 3 ? 'Now try another temperature.' : ''}`, 'rien'); etat = 2; }
    function neuf() { etat = 0; fin = null; O.dis('Quel nombre restera le même d’un essai à l’autre?', 'Which number will stay the same from one trial to the next?'); d && d.peindre(); }
    neuf();
  },

  /* place of each substance and its exponent */
  fraction(root) {
    const R = [['N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)', [['N₂', -1], ['H₂', -3], ['NH₃', 2]]], ['2 NO(g) + Cl₂(g) ⇌ 2 NOCl(g)', [['NO', -2], ['Cl₂', -1], ['NOCl', 2]]], ['CaF₂(s) ⇌ Ca²⁺(aq) + 2 F⁻(aq)', [['CaF₂', 0], ['Ca²⁺', 1], ['F⁻', 2]]], ['NH₃(aq) + H₂O(l) ⇌ NH₄⁺(aq) + OH⁻(aq)', [['NH₃', -1], ['H₂O', 0], ['NH₄⁺', 1], ['OH⁻', 1]]], ['C(s) + 2 H₂(g) ⇌ CH₄(g)', [['C', 0], ['H₂', -2], ['CH₄', 1]]]];
    const O = Eq.labo(root, 'rzcbd'), _ = Eq._; let n = 0, V = []; O.c.setAttribute('aria-label', 'K~c~'); O.z.style.display = 'grid'; O.z.style.gap = '6px'; const S = Ch.choix(O.r, R.map((_, i) => [String(i + 1), String(i + 1)]), 0, k => { n = k; neuf(); });
    const d = toile(O.c, 18, 5.4, d => Ch.sur(d, () => { const v = d.v, H = [], B = [], e = x => x > 1 ? Eq.exp(x) : ''; V.forEach(([s, p, x]) => { if (p > 0) H.push(`[${s}]${e(x)}`); if (p < 0) B.push(`[${s}]${e(x)}`); }); Ch.eq(R[n][0], 0, v ? 2.4 : 1.9, v ? .5 : .66); const z = v ? .74 : .9, y = v ? -.9 : -1.0; B.length ? Ch.frac(H.join(' ') || '1', B.join(' '), 0, y, z, 1, { avant: 'K~c~ =' }) : D.big('K~c~ = ' + (H.join(' ') || '?'), 0, y, z, 1); }), [10, 6.4]);
    O.b.append(bouton('', bi('Vérifier', 'Check'), () => {
      const F = R[n][1].filter(([s, p], i) => { const [, q, x] = V[i]; return Math.sign(p) !== q || (p && Math.abs(p) !== x); }); if (!F.length) return O.dis('Oui. ' + (n < 4 ? 'Passe à la suivante.' : 'Tu as terminé les cinq.'), 'Yes. ' + (n < 4 ? 'Go on to the next one.' : 'You have finished all five.'), 'rien');
      const [s, p] = F[0], i = R[n][1].findIndex(q => q[0] === s), q = V[i]; !p ? O.dis(`Regarde l’état de ${s} : solide ou liquide pur?`, `Look at the state of ${s}: pure solid or liquid?`, 'grave') : Math.sign(p) !== q[1] ? O.dis(`${s} n’est pas à la bonne place. Est-ce un produit ou un réactif?`, `${s} is not in the right place. Is it a product or a reactant?`, 'grave') : O.dis(`L’exposant de ${s} n’est pas le bon. Regarde son coefficient.`, `The exponent of ${s} is not right. Look at its coefficient.`, 'grave');
    }));
    function neuf() {
      V = R[n][1].map(([s]) => [s, 0, 1]); O.z.innerHTML = ''; V.forEach(q => { const l = el('div', 'rang'); l.style.alignItems = 'center'; const nom = el('b', '', signe(q[0])); nom.style.minWidth = '3.2em'; l.append(nom); const c = Ch.choix(l, [['en haut', 'top'], ['en bas', 'bottom'], ['absent', 'left out']], 2, k => { q[1] = [1, -1, 0][k]; d.peindre(); }); c.zone.style.margin = '0'; const e = Ch.choix(l, [['1', '1'], ['2', '2'], ['3', '3']], 0, k => { q[2] = k + 1; d.peindre(); }); e.zone.style.margin = '0'; const x = el('span', '', bi('exposant', 'exponent')); l.insertBefore(x, e.zone); O.z.append(l); });
      O.dis('Produits en haut, réactifs en bas, coefficients en exposants.', 'Products on top, reactants below, coefficients as exponents.'); d.peindre();
    }
    neuf(); quandLangue(d.peindre);
  }
};
