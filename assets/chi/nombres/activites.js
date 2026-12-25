const ACTIVITES = {
  /* set the number of each element: the sum must give the charge */
  somme(root) {
    root.innerHTML = ''; const _ = (fr, en) => LG === 'en' ? en : fr, c = el('canvas'), dit = el('p', 'effet'), rang = el('div', 'rang'), z = el('div', 'reglages'); dit.setAttribute('role', 'status'); c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Simulation');
    /* formula, charge, [element, how many, answer, colour], explanation */
    const Q = [
      ['H₂S', 0, [['H', 2, 1], ['S', 1, -2]], ['L’hydrogène a +1, donc le soufre a −2.', 'Hydrogen is +1, so sulfur is −2.']], ['SO₃', 0, [['S', 1, 6], ['O', 3, -2]], ['Trois O donnent −6, donc le soufre a +6.', 'Three O give −6, so sulfur is +6.']],
      ['NO₂⁻', -1, [['N', 1, 3], ['O', 2, -2]], ['N − 4 = −1, donc l’azote a +3.', 'N − 4 = −1, so nitrogen is +3.']], ['Fe₂O₃', 0, [['Fe', 2, 3], ['O', 3, -2]], ['Les deux Fe se partagent +6 : +3 chacun.', 'The two Fe share +6: +3 each.']],
      ['NH₄⁺', 1, [['N', 1, -3], ['H', 4, 1]], ['N + 4 = +1, donc l’azote a −3.', 'N + 4 = +1, so nitrogen is −3.']], ['H₂O₂', 0, [['H', 2, 1], ['O', 2, -1]], ['C’est un peroxyde : l’oxygène a −1.', 'It is a peroxide: oxygen is −1.']],
      ['KClO₃', 0, [['K', 1, 1], ['Cl', 1, 5], ['O', 3, -2]], ['+1 + Cl − 6 = 0, donc le chlore a +5.', '+1 + Cl − 6 = 0, so chlorine is +5.']], ['C₂O₄²⁻', -2, [['C', 2, 3], ['O', 4, -2]], ['2 × C − 8 = −2, donc le carbone a +3.', '2 × C − 8 = −2, so carbon is +3.']]];
    let n = 0, V = []; const fait = new Set, sg = noTexte, S = [];
    const av = bouton('clair', bi('Espèce précédente', 'Previous species'), () => aller_(n - 1)), ap = bouton('clair', bi('Espèce suivante', 'Next species'), () => aller_(n + 1)); rang.append(av, ap);
    const d = El.toile(c, 18, 7, d => {
      const v = d.v, E = Q[n][2], w = v ? 3.2 : 4.0, X0 = -(E.length - 1) / 2 * w + (v ? 0 : -2.2), y = v ? 2.8 : 1.3, ok = juste(); d.big(Q[n][0], v ? 0 : X0 + (E.length - 1) / 2 * w, v ? 5.0 : 2.95, .9, 1);
      E.forEach(([e, k], i) => { const x = X0 + i * w, R = v ? .52 : .58, L_ = k > 2 ? 2 : k; for (let j = 0; j < k; j++) { const a = k === 1 ? 0 : j / k * 6.2832 + .8, r = k === 1 ? 0 : k === 2 ? .52 : .72; d.ball(e, x + Math.cos(a) * r, y - .4 + Math.sin(a) * r, R, 1, e, { ts: .85 }); } etiq(V[i], x, y - (v ? 2.3 : 2.35), 1, .62); d.big(`${k} × ${V[i] < 0 ? '(' + sg(V[i]) + ')' : sg(V[i])} = ${sg(k * V[i])}`, x, y - (v ? 3.4 : 3.5), v ? .42 : .48, 1, { w: 600 }); if (i) d.big('+', x - w / 2, y - (v ? 3.4 : 3.5), .5, 1, { w: 600 }); });
      const s = somme_(), but = Q[n][1], X = v ? 0 : 6.0, Y = v ? -3.0 : .3; d.plaque(X, Y, v ? 8.4 : 5.0, v ? 2.7 : 3.6, s === but ? '#d6f2e0' : '#ffffff', 1, .2); d.big(_('somme', 'sum'), X - (v ? 2.1 : 1.15), Y + (v ? .6 : .95), .42, 1, { w: 600 }); d.big(sg(s), X - (v ? 2.1 : 1.15), Y - (v ? .4 : .2), .9, 1); d.big(_('charge', 'charge'), X + (v ? 2.1 : 1.15), Y + (v ? .6 : .95), .42, 1, { w: 600 }); d.big(sg(but), X + (v ? 2.1 : 1.15), Y - (v ? .4 : .2), .9, 1); d.big(s === but ? '=' : '≠', X, Y - (v ? .4 : .2), .8, 1, { c: s === but ? '#12884f' : '#c2262e' });
    }, [11, 11.6]);
    root.append(rang, c, z, dit);
    const somme_ = () => Q[n][2].reduce((a, [, k], i) => a + k * V[i], 0), juste = () => Q[n][2].every(([, , r], i) => r === V[i]);
    function aller_(k) { n = mod(k, Q.length); V = Q[n][2].map(() => 0); z.innerHTML = ''; S.length = 0; Q[n][2].forEach(([e], i) => S.push(Ch.curseur(z, [e, e], -4, 7, 1, 0, sg, x => { V[i] = x; voir(); }))); voir(); }
    function voir() { if (!V.length) return; const s = somme_(), but = Q[n][1]; if (juste()) { fait.add(n); dit.innerHTML = '<b>' + bi('Oui. ', 'Yes. ') + '</b>' + deux(Q[n][3]) + ' ' + (fait.size === Q.length ? bi('Tu as trouvé les huit espèces.', 'You have found all eight species.') : bi(`${fait.size} sur ${Q.length}.`, `${fait.size} out of ${Q.length}.`)); } else dit.innerHTML = s === but ? bi('La somme est bonne, mais une des règles n’est pas respectée. Regarde l’hydrogène et l’oxygène.', 'The sum is right, but one of the rules is broken. Look at hydrogen and oxygen.') : bi(`Commence par les atomes dont tu connais la règle. La somme doit donner ${sg(but)}.`, `Start with the atoms whose rule you know. The sum must be ${sg(but)}.`); d.peindre(); }
    aller_(0); quandLangue(voir);
  }
};
