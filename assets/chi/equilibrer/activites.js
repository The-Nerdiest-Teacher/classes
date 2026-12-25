const ACTIVITES = {
  /* add H2O, H+ and e- on either side until O, H and the charge are the same on both sides */
  atelier(root) {
    root.innerHTML = ''; const _ = (fr, en) => LG === 'en' ? en : fr, c = el('canvas'), dit = el('p', 'effet'), rang = el('div', 'rang'), z = el('div', 'reglages'), za = el('div', 'rang'); dit.setAttribute('role', 'status'); c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Simulation');
    /* left, right, [O left, O right], [H left, H right], [charge left, charge right], answer [H2O, H+, e-] (minus = on the left) */
    const Q = [['NO₃⁻', 'NO₂', [3, 2], [0, 0], [-1, 0]], ['ClO⁻', 'Cl⁻', [1, 0], [0, 0], [-1, -1]], ['MnO₄⁻', 'Mn²⁺', [4, 0], [0, 0], [-1, 2]], ['SO₂', 'SO₄²⁻', [2, 4], [0, 0], [0, -2]], ['Cr₂O₇²⁻', '2 Cr³⁺', [7, 0], [0, 0], [-2, 6]], ['CH₃OH', 'CO₂', [1, 2], [4, 0], [0, 0]]];
    let n = 0, A; const fait = new Set, neuf = () => { A = { g: { eau: 0, h: 0, e: 0 }, d: { eau: 0, h: 0, e: 0 } }; }; neuf();
    const av = bouton('clair', bi('Précédente', 'Previous'), () => aller_(n - 1)), ap = bouton('clair', bi('Suivante', 'Next'), () => aller_(n + 1)), re = bouton('clair', bi('Recommencer', 'Start again'), () => { neuf(); voir(); }); rang.append(av, ap, re);
    const cote = Ch.choix(z, [['Ajouter à gauche', 'Add on the left'], ['Ajouter à droite', 'Add on the right']], 0);
    const mettre = k => { const a = cote.v ? 'd' : 'g', b = cote.v ? 'g' : 'd'; if (A[b][k] > 0) A[b][k]--; else if (A[a][k] < 16) A[a][k]++; voir(); };
    for (const [k, t] of [['eau', '+ H₂O'], ['h', '+ H⁺'], ['e', '+ e⁻']]) za.append(bouton('', `<span>${t}</span>`, () => mettre(k)));
    const tot = i => { const q = Q[n], a = i ? A.d : A.g; return [q[2][i] + a.eau, q[3][i] + 2 * a.eau + a.h, q[4][i] + a.h - a.e]; }, juste = () => { const a = tot(0), b = tot(1); return a.every((x, i) => x === b[i]); };
    const cotes = i => { const a = i ? A.d : A.g, P = [Q[n][i]]; for (const [k, t] of [['eau', 'H₂O'], ['h', 'H⁺'], ['e', 'e⁻']]) if (a[k]) P.push((a[k] > 1 ? a[k] + ' ' : '') + t); return P.join(' + '); };
    const d = El.toile(c, 18, 7.4, d => {
      const v = d.v, a = tot(0), b = tot(1), X = v ? 2.75 : 4.4, ok = juste(); if (v) { d.big(cotes(0), 0, 4.9, .72, 1, { w: 650 }); Ch.fleche(-.8, .8, 3.85, '→', 1, .08); d.big(cotes(1), 0, 2.8, .72, 1, { w: 650 }); } else Ch.eq(cotes(0) + ' → ' + cotes(1), 0, 2.5, .95, 1, { larg: 17, c: { 'e⁻': '#a06800', 'H⁺': '#c2262e', 'H₂O': '#1f55e0' } });
      [[_('oxygène', 'oxygen'), 0], [_('hydrogène', 'hydrogen'), 1], [_('charge', 'charge'), 2]].forEach(([nom, i]) => { const y = (v ? .9 : .7) - i * (v ? 1.55 : 1.3), e = a[i] === b[i], f = x => i === 2 ? El.no(x) : String(x); d.plaque(0, y, v ? 10.6 : 15, v ? 1.3 : 1.1, e ? '#d6f2e0' : '#ffe3cf', 1, .25); d.big(nom, 0, y, v ? .46 : .5, 1, { w: 650, note: false }); d.big(f(a[i]), -X, y, .72, 1, { note: false }); d.big(f(b[i]), X, y, .72, 1, { note: false }); }); if (v) { d.big(_('gauche', 'left'), -X, 1.95, .4, 1, { w: 600, note: false }); d.big(_('droite', 'right'), X, 1.95, .4, 1, { w: 600, note: false }); } else { d.big(_('gauche', 'left'), -X, 1.5, .4, 1, { w: 600, note: false }); d.big(_('droite', 'right'), X, 1.5, .4, 1, { w: 600, note: false }); }
    }, [11, 11]);
    root.append(rang, c, z, za, dit);
    function aller_(k) { n = mod(k, Q.length); neuf(); voir(); }
    function voir() { const a = tot(0), b = tot(1); if (juste()) { fait.add(n); const ox = A.d.e > 0; dit.innerHTML = '<b>' + bi('Oui. ', 'Yes. ') + '</b>' + (ox ? bi('Les électrons sont à droite : c’est une oxydation. ', 'The electrons are on the right: it is an oxidation. ') : bi('Les électrons sont à gauche : c’est une réduction. ', 'The electrons are on the left: it is a reduction. ')) + (fait.size === Q.length ? bi('Tu as équilibré les six demi-réactions.', 'You have balanced all six half-reactions.') : bi(`${fait.size} sur ${Q.length}.`, `${fait.size} out of ${Q.length}.`)); }
      else dit.innerHTML = a[0] !== b[0] ? (a[0] > b[0] ? bi('Il manque de l’oxygène à droite.', 'Oxygen is missing on the right.') : bi('Il manque de l’oxygène à gauche.', 'Oxygen is missing on the left.')) : a[1] !== b[1] ? (a[1] > b[1] ? bi('L’oxygène est équilibré. Il manque de l’hydrogène à droite.', 'Oxygen is balanced. Hydrogen is missing on the right.') : bi('L’oxygène est équilibré. Il manque de l’hydrogène à gauche.', 'Oxygen is balanced. Hydrogen is missing on the left.')) : bi(`Les atomes sont équilibrés. La charge est ${El.no(a[2])} à gauche et ${El.no(b[2])} à droite.`, `The atoms are balanced. The charge is ${El.no(a[2])} on the left and ${El.no(b[2])} on the right.`); d.peindre(); }
    voir(); quandLangue(voir);
  }
};
