const LECON = {
  volet: 'F', rang: 20, outils: 'electrochimie',
  titre: ['Les nombres d’oxydation', 'Oxidation numbers'], court: ['Nombres d’oxydation', 'Oxidation numbers'],
  intro: ['Dans une molécule, aucun électron n’est vraiment donné. Le nombre d’oxydation permet quand même de savoir qui est oxydé et qui est réduit.', 'In a molecule, no electron is truly given away. The oxidation number still lets us tell what is oxidized and what is reduced.'],
  codes: 'F1.1, F2.2',
  vignette: [2, 1, 'tire'],
  couleurs: { o: '#c2262e', r: '#1f55e0' },
  blocs: [
    [['L’idée', 'The idea'], '#cfe0ff', [1, 2]],
    [['Les règles', 'The rules'], '#ffd9b8', [3, 4]],
    [['S’en servir', 'Using them'], '#c9efd9', [5, 6, 7]]
  ],
  scenes: [
    { id: 0, titre: ['Les nombres d’oxydation', 'Oxidation numbers'], phrases: [
      ['Quand le gaz {gaz}naturel brûle, est-ce une réaction redox? Aucun ion n’{ion}apparaît.', 'When natural {gaz}gas burns, is it a redox reaction? No ion {ion}appears.'],
      ['Les électrons sont {partages}partagés entre les atomes. Comment savoir qui en a gagné?', 'The electrons are {partages}shared between the atoms. How can we tell what gained some?'],
      ['Il faut un outil pour compter : le [w:{no}nombre d’oxydation].', 'We need a counting tool: the [w:{no}oxidation number].']
    ] },
    { id: 1, titre: ['Dans un ion, c’est facile', 'In an ion, it is easy'], tag: ['ions', 'ions'], phrases: [
      ['Un atome {neutre}neutre et seul a un nombre d’oxydation de {zero}zéro.', 'A {neutre}neutral atom on its own has an oxidation number of {zero}zero.'],
      ['Pour un ion simple, c’est sa {charge}charge : {mg}+2 pour Mg²⁺, {cl}−1 pour Cl⁻.', 'For a simple ion, it is its {charge}charge: {mg}+2 for Mg²⁺, {cl}−1 for Cl⁻.'],
      ['On écrit le signe {avant}avant le chiffre, pour ne pas confondre avec une charge.', 'We write the sign {avant}before the digit, so that it is not mistaken for a charge.']
    ],
      ligne: [['Élément seul : 0. Ion simple : sa charge.', 'Element on its own: 0. Simple ion: its charge.'], ['Le nombre dit combien d’électrons manquent.', 'The number tells how many electrons are missing.']],
      question: { q: ['Quel est le nombre d’oxydation de l’aluminium dans Al³⁺?', 'What is the oxidation number of aluminium in Al³⁺?'], choix: [['+3', '+3'], ['−3', '−3'], ['0', '0']], bon: 0, oui: ['Oui! Pour un ion simple, c’est sa charge.', 'Yes! For a simple ion, it is its charge.'], non: [0, ['Pas tout à fait. L’ion a perdu trois électrons négatifs. Est-il positif ou négatif?', 'Not quite. The ion lost three negative electrons. Is it positive or negative?'], ['Pas tout à fait. Zéro, c’est pour le métal aluminium, Al.', 'Not quite. Zero is for aluminium metal, Al.']] } },
    { id: 2, titre: ['Dans une molécule, on fait semblant', 'In a molecule, we pretend'], tag: ['molécules', 'molecules'], phrases: [
      ['Voici l’{eau}eau. Chaque liaison est faite de deux électrons {part}partagés.', 'Here is {eau}water. Each bond is made of two {part}shared electrons.'],
      ['L’oxygène attire davantage les électrons. On fait comme s’il les {tire}prenait tous.', 'Oxygen attracts electrons more strongly. We pretend that it {tire}takes them all.'],
      ['L’oxygène en a alors deux de plus : son nombre est {o}−2. Chaque hydrogène en a un de moins : {h}+1.', 'Oxygen then has two more: its number is {o}−2. Each hydrogen has one fewer: {h}+1.'],
      ['Ce n’est pas une vraie {vraie}charge. C’est une façon de {tenir}tenir les comptes.', 'It is not a real {vraie}charge. It is a way to {tenir}keep count.']
    ],
      ligne: [['L’atome le plus électronégatif prend tous les électrons partagés.', 'The more electronegative atom takes all the shared electrons.'], ['On obtient un nombre pour chaque atome.', 'We get a number for each atom.']],
      predis: { avant: 2, vu: [2, 'o'], q: ['L’oxygène prend les électrons des deux liaisons. Quel sera son nombre d’oxydation?', 'Oxygen takes the electrons of both bonds. What will its oxidation number be?'], choix: [['+2', '+2'], ['−1', '−1'], ['−2', '−2']], bon: 2 },
      question: { q: ['Dans HCl, le chlore est plus électronégatif. Quels sont les nombres d’oxydation?', 'In HCl, chlorine is more electronegative. What are the oxidation numbers?'], choix: [['H : −1, Cl : +1', 'H: −1, Cl: +1'], ['H : +1, Cl : −1', 'H: +1, Cl: −1'], ['H : 0, Cl : 0', 'H: 0, Cl: 0']], bon: 1, oui: ['Oui! Le chlore prend l’électron de l’hydrogène.', 'Yes! Chlorine takes the electron of hydrogen.'], non: [['Pas tout à fait. C’est l’atome le plus électronégatif qui prend les électrons.', 'Not quite. The more electronegative atom takes the electrons.'], 0, ['Pas tout à fait. Zéro, c’est quand les deux atomes sont pareils, comme dans H₂.', 'Not quite. Zero is when both atoms are the same, as in H₂.']] } },
    { id: 3, titre: ['Les règles à connaître', 'The rules to know'], tag: ['règles', 'rules'], phrases: [
      ['Un {element}élément pur a toujours zéro, même en molécule : {o2}O₂, H₂, S₈.', 'A pure {element}element is always zero, even as a molecule: {o2}O₂, H₂, S₈.'],
      ['Dans un composé, l’{h}hydrogène a +1, et l’{o}oxygène a −2.', 'In a compound, {h}hydrogen is +1, and {o}oxygen is −2.'],
      ['Il y a deux {exc}exceptions. Dans les {peroxydes}peroxydes comme H₂O₂, l’oxygène a −1.', 'There are two {exc}exceptions. In {peroxydes}peroxides such as H₂O₂, oxygen is −1.'],
      ['Dans les {hydrures}hydrures métalliques comme NaH, l’hydrogène a −1.', 'In metal {hydrures}hydrides such as NaH, hydrogen is −1.']
    ],
      ligne: [['Élément pur 0, hydrogène +1, oxygène −2.', 'Pure element 0, hydrogen +1, oxygen −2.'], ['Avec ces règles, plus besoin de dessiner les liaisons.', 'With these rules, there is no need to draw the bonds.']],
      question: { q: ['Quel est le nombre d’oxydation de l’azote dans N₂?', 'What is the oxidation number of nitrogen in N₂?'], choix: [['−3', '−3'], ['+5', '+5'], ['0', '0']], bon: 2, oui: ['Oui! Un élément pur a toujours zéro.', 'Yes! A pure element is always zero.'], non: [['Pas tout à fait. Les deux atomes sont pareils : aucun ne prend les électrons de l’autre.', 'Not quite. Both atoms are the same: neither takes the electrons of the other.'], ['Pas tout à fait. Ce serait dans l’ion nitrate. Ici, l’azote est seul avec lui-même.', 'Not quite. That would be in the nitrate ion. Here, nitrogen is only with itself.'], 0] } },
    { id: 4, titre: ['La somme donne la charge', 'The sum gives the charge'], tag: ['somme', 'sum'], phrases: [
      ['Dans une molécule neutre, la somme de tous les nombres est {zero}zéro.', 'In a neutral molecule, the sum of all the numbers is {zero}zero.'],
      ['Prenons l’acide sulfurique, {acide}H₂SO₄. Deux H donnent {h}+2, et quatre O donnent {o}−8.', 'Take sulfuric acid, {acide}H₂SO₄. Two H give {h}+2, and four O give {o}−8.'],
      ['Il manque +6 pour arriver à zéro. Le {soufre}soufre a donc {six}+6.', 'We need +6 to reach zero. So {soufre}sulfur is {six}+6.'],
      ['Dans un ion, la somme est égale à la {charge}charge. Dans MnO₄⁻, le {mn}manganèse a +7.', 'In an ion, the sum equals the {charge}charge. In MnO₄⁻, {mn}manganese is +7.']
    ],
      ligne: [['La somme est 0 pour une molécule, la charge pour un ion.', 'The sum is 0 for a molecule, the charge for an ion.'], ['On trouve ainsi l’atome qu’aucune règle ne donne.', 'This is how we find the atom that no rule gives.']],
      question: { q: ['Quel est le nombre d’oxydation du carbone dans CO₂?', 'What is the oxidation number of carbon in CO₂?'], choix: [['+2', '+2'], ['+4', '+4'], ['−4', '−4']], bon: 1, oui: ['Oui! Deux O donnent −4, donc C a +4.', 'Yes! Two O give −4, so C is +4.'], non: [['Pas tout à fait. Combien d’atomes d’oxygène y a-t-il?', 'Not quite. How many oxygen atoms are there?'], 0, ['Pas tout à fait. C’est la somme des deux O. Que faut-il pour arriver à zéro?', 'Not quite. That is the sum of the two O. What is needed to reach zero?']] } },
    { id: 5, titre: ['Le nombre monte ou descend', 'The number goes up or down'], tag: ['repérer', 'spot it'], phrases: [
      ['Revenons au méthane qui {brule}brûle. On écrit le nombre de chaque atome, {avant}avant et {apres}après.', 'Back to {brule}burning methane. We write the number of each atom, {avant}before and {apres}after.'],
      ['Le carbone passe de {moins}−4 à {plus}+4. Son nombre {monte}monte : il est [o:oxydé].', 'Carbon goes from {moins}−4 to {plus}+4. Its number goes {monte}up: it is [o:oxidized].'],
      ['L’oxygène passe de {zero}0 à −2. Son nombre {descend}descend : il est [r:réduit].', 'Oxygen goes from {zero}0 to −2. Its number goes {descend}down: it is [r:reduced].'],
      ['Des nombres ont changé, donc c’est bien une réaction {redox}redox.', 'Some numbers changed, so it is indeed a {redox}redox reaction.']
    ],
      ligne: [['Le nombre du carbone monte de 8, celui de chaque O descend de 2.', 'The number of carbon goes up by 8, that of each O goes down by 2.'], ['Monte = oxydé, descend = réduit.', 'Up = oxidized, down = reduced.']],
      question: { q: ['Dans une réaction, le fer passe de +3 à 0. Que lui arrive-t-il?', 'In a reaction, iron goes from +3 to 0. What happens to it?'], choix: [['il est réduit', 'it is reduced'], ['il est oxydé', 'it is oxidized'], ['il ne change pas', 'it does not change']], bon: 0, oui: ['Oui! Son nombre descend : il a gagné trois électrons.', 'Yes! Its number goes down: it gained three electrons.'], non: [0, ['Pas tout à fait. Son nombre descend. A-t-il gagné ou perdu des électrons?', 'Not quite. Its number goes down. Did it gain or lose electrons?'], ['Pas tout à fait. Compare +3 et 0.', 'Not quite. Compare +3 and 0.']] } },
    { id: 6, titre: ['Un métal, plusieurs couleurs', 'One metal, several colours'], tag: ['couleurs', 'colours'], phrases: [
      ['Certains éléments ont {plusieurs}plusieurs nombres d’oxydation. Le manganèse change alors de {couleur}couleur.', 'Some elements have {plusieurs}several oxidation numbers. Manganese then changes {couleur}colour.'],
      ['À {sept}+7, la solution est violette. À {six}+6, elle est verte. À {quatre}+4, c’est un solide brun. À {deux}+2, elle est presque incolore.', 'At {sept}+7, the solution is purple. At {six}+6, it is green. At {quatre}+4, it is a brown solid. At {deux}+2, it is almost colourless.'],
      ['Le nom du composé contient ce nombre en chiffres {romains}romains : oxyde de fer(III), {fe}Fe₂O₃.', 'The name of the compound contains this number in {romains}Roman numerals: iron(III) oxide, {fe}Fe₂O₃.']
    ],
      ligne: [['Le manganèse peut avoir +2, +4, +6 ou +7.', 'Manganese can be +2, +4, +6 or +7.'], ['La couleur change avec le nombre d’oxydation.', 'The colour changes with the oxidation number.']],
      question: { q: ['Quel est le nombre d’oxydation du cuivre dans l’oxyde de cuivre(I), Cu₂O?', 'What is the oxidation number of copper in copper(I) oxide, Cu₂O?'], choix: [['+2', '+2'], ['−2', '−2'], ['+1', '+1']], bon: 2, oui: ['Oui! Le chiffre romain le dit, et la somme aussi : 2 × (+1) − 2 = 0.', 'Yes! The Roman numeral says so, and so does the sum: 2 × (+1) − 2 = 0.'], non: [['Pas tout à fait. Il y a deux Cu pour un seul O.', 'Not quite. There are two Cu for only one O.'], ['Pas tout à fait. Ça, c’est l’oxygène.', 'Not quite. That is oxygen.'], 0] } },
    { id: 7, titre: ['Dans l’alcootest', 'In the breathalyzer'], tag: ['alcool', 'alcohol'], phrases: [
      ['Les premiers alcootests contenaient un tube {orange}orange de dichromate, où le chrome a {six}+6.', 'The first breath alcohol tests contained an {orange}orange tube of dichromate, in which chromium is {six}+6.'],
      ['L’éthanol de l’haleine {donne}donne des électrons au chrome, qui descend à {trois}+3 et devient {vert}vert.', 'The ethanol in the breath {donne}gives electrons to the chromium, which goes down to {trois}+3 and turns {vert}green.'],
      ['Plus il y a d’alcool, plus la zone verte est {longue}longue.', 'The more alcohol there is, the {longue}longer the green zone.']
    ],
      ligne: [['Le chrome passe de +6 (orange) à +3 (vert).', 'Chromium goes from +6 (orange) to +3 (green).'], ['La couleur mesure l’alcool de l’haleine.', 'The colour measures the alcohol in the breath.']],
      question: { q: ['Dans l’alcootest, qu’arrive-t-il à l’éthanol?', 'In the breath test, what happens to the ethanol?'], choix: [['il est réduit', 'it is reduced'], ['il est oxydé', 'it is oxidized'], ['il est spectateur', 'it is a spectator']], bon: 1, oui: ['Oui! Le chrome est réduit, donc l’éthanol est oxydé.', 'Yes! Chromium is reduced, so ethanol is oxidized.'], non: [['Pas tout à fait. Le chrome gagne des électrons. D’où viennent-ils?', 'Not quite. Chromium gains electrons. Where do they come from?'], 0, ['Pas tout à fait. Sans éthanol, la couleur ne change pas.', 'Not quite. Without ethanol, the colour does not change.']] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['Élément pur {z}0, hydrogène {h}+1, oxygène {o}−2, et la {somme}somme donne la charge.', 'Pure element {z}0, hydrogen {h}+1, oxygen {o}−2, and the {somme}sum gives the charge.'],
      ['Si le nombre {monte}monte, l’atome est [o:oxydé]. S’il {descend}descend, il est [r:réduit].', 'If the number goes {monte}up, the atom is [o:oxidized]. If it goes {descend}down, it is [r:reduced].']
    ] }
  ],
  buts: [
    ['donner le nombre d’oxydation d’un élément pur et d’un ion simple', 'give the oxidation number of a pure element and of a simple ion', 1],
    ['expliquer d’où vient le nombre d’oxydation dans une molécule', 'explain where the oxidation number comes from in a molecule', 2],
    ['appliquer les règles et leurs deux exceptions', 'apply the rules and their two exceptions', 3],
    ['trouver un nombre inconnu à l’aide de la somme', 'find an unknown number using the sum', 4],
    ['dire ce qui est oxydé et ce qui est réduit', 'tell what is oxidized and what is reduced', 5],
    ['relier le nombre d’oxydation au nom et à la couleur d’un composé', 'connect the oxidation number with the name and the colour of a compound', 6]
  ],
  comprendre: [
    { id: 'regles', titre: ['Les règles, dans l’ordre', 'The rules, in order'], html: [
      '<p>Applique-les de haut en bas. Si deux règles se contredisent, celle du haut gagne.</p><div class="defile"><table><thead><tr><th></th><th>Règle</th><th>Exemple</th></tr></thead><tbody><tr><th>1</th><td>Un élément pur a 0.</td><td>Fe, O₂, P₄</td></tr><tr><th>2</th><td>Un ion simple a sa charge.</td><td>Na⁺ : +1</td></tr><tr><th>3</th><td>Les métaux du groupe 1 ont +1, ceux du groupe 2 ont +2, le fluor a −1.</td><td>CaF₂ : +2 et −1</td></tr><tr><th>4</th><td>L’hydrogène a +1.</td><td>H₂S, mais NaH : −1</td></tr><tr><th>5</th><td>L’oxygène a −2.</td><td>SO₂, mais H₂O₂ : −1</td></tr><tr><th>6</th><td>La somme donne 0 pour une molécule et la charge pour un ion.</td><td>NO₃⁻ : +5 − 6 = −1</td></tr></tbody></table></div><p>Dans NaH, la règle 3 donne +1 au sodium. La somme oblige alors l’hydrogène à avoir −1.</p>',
      '<p>Apply them from top to bottom. If two rules disagree, the higher one wins.</p><div class="defile"><table><thead><tr><th></th><th>Rule</th><th>Example</th></tr></thead><tbody><tr><th>1</th><td>A pure element is 0.</td><td>Fe, O₂, P₄</td></tr><tr><th>2</th><td>A simple ion has its charge.</td><td>Na⁺: +1</td></tr><tr><th>3</th><td>Group 1 metals are +1, group 2 metals are +2, fluorine is −1.</td><td>CaF₂: +2 and −1</td></tr><tr><th>4</th><td>Hydrogen is +1.</td><td>H₂S, but NaH: −1</td></tr><tr><th>5</th><td>Oxygen is −2.</td><td>SO₂, but H₂O₂: −1</td></tr><tr><th>6</th><td>The sum is 0 for a molecule and the charge for an ion.</td><td>NO₃⁻: +5 − 6 = −1</td></tr></tbody></table></div><p>In NaH, rule 3 gives +1 to sodium. The sum then forces hydrogen to be −1.</p>'] },
    { id: 'exemple', titre: ['Un exemple complet', 'A full example'], html: [
      '<p>Dans un haut fourneau : Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂.</p><ol><li>Fer dans Fe₂O₃ : 2 × Fe + 3 × (−2) = 0, donc Fe a +3.</li><li>Fer après : élément pur, 0. Le nombre descend de 3 : le fer est réduit.</li><li>Carbone dans CO : C + (−2) = 0, donc +2.</li><li>Carbone dans CO₂ : +4. Le nombre monte de 2 : le carbone est oxydé.</li><li>Vérification : deux Fe descendent de 3 (6 électrons gagnés), trois C montent de 2 (6 électrons perdus).</li></ol><p>L’agent oxydant est Fe₂O₃, l’agent réducteur est CO.</p>',
      '<p>In a blast furnace: Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂.</p><ol><li>Iron in Fe₂O₃: 2 × Fe + 3 × (−2) = 0, so Fe is +3.</li><li>Iron afterwards: pure element, 0. The number goes down by 3: iron is reduced.</li><li>Carbon in CO: C + (−2) = 0, so +2.</li><li>Carbon in CO₂: +4. The number goes up by 2: carbon is oxidized.</li><li>Check: two Fe go down by 3 (6 electrons gained), three C go up by 2 (6 electrons lost).</li></ol><p>The oxidizing agent is Fe₂O₃, the reducing agent is CO.</p>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Donner le total au lieu du nombre par atome.</b> Dans Fe₂O₃, les deux fers ont ensemble +6, donc +3 chacun.</li><li><b>Oublier la charge de l’ion.</b> Dans SO₄²⁻, la somme est −2, pas 0.</li><li><b>Écrire 2+ au lieu de +2.</b> 2+ est une charge réelle, +2 un nombre d’oxydation.</li><li><b>Croire qu’un nombre doit être entier.</b> Dans Fe₃O₄, la moyenne est +8/3 : un des fers a +2, les deux autres +3.</li></ul>',
      '<ul><li><b>Giving the total instead of the number per atom.</b> In Fe₂O₃, both irons together are +6, so +3 each.</li><li><b>Forgetting the charge of the ion.</b> In SO₄²⁻, the sum is −2, not 0.</li><li><b>Writing 2+ instead of +2.</b> 2+ is a real charge, +2 an oxidation number.</li><li><b>Thinking the number must be whole.</b> In Fe₃O₄, the average is +8/3: one iron is +2, the other two are +3.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'somme', titre: ['Trouve les nombres', 'Find the numbers'], texte: ['Règle le nombre d’oxydation de chaque élément. La somme doit donner la charge, et les règles doivent être respectées.', 'Set the oxidation number of each element. The sum must give the charge, and the rules must be followed.'] },
    { type: 'calcul', titre: ['Quel est le nombre d’oxydation?', 'What is the oxidation number?'], texte: ['Toutes les réponses sont positives : écris seulement le chiffre.', 'All the answers are positive: just type the digit.'], items: [
      { q: ['du soufre dans SO₂', 'of sulfur in SO₂'], rep: 4, tol: 0, unite: ['', ''], explique: ['S + 2 × (−2) = 0, donc S = +4.', 'S + 2 × (−2) = 0, so S = +4.'] },
      { q: ['du phosphore dans PO₄³⁻', 'of phosphorus in PO₄³⁻'], rep: 5, tol: 0, unite: ['', ''], explique: ['P + 4 × (−2) = −3, donc P = +5.', 'P + 4 × (−2) = −3, so P = +5.'] },
      { q: ['du chrome dans Cr₂O₇²⁻', 'of chromium in Cr₂O₇²⁻'], rep: 6, tol: 0, unite: ['', ''], explique: ['2 × Cr + 7 × (−2) = −2, donc 2 × Cr = +12 et Cr = +6.', '2 × Cr + 7 × (−2) = −2, so 2 × Cr = +12 and Cr = +6.'] },
      { q: ['du chlore dans NaClO, l’eau de Javel', 'of chlorine in NaClO, bleach'], rep: 1, tol: 0, unite: ['', ''], explique: ['+1 + Cl − 2 = 0, donc Cl = +1.', '+1 + Cl − 2 = 0, so Cl = +1.'] }] },
    { type: 'trier', titre: ['Oxydé, réduit ou inchangé?', 'Oxidized, reduced or unchanged?'], texte: ['Compare le nombre d’oxydation avant et après.', 'Compare the oxidation number before and after.'], boites: [['oxydé', 'oxidized'], ['réduit', 'reduced'], ['inchangé', 'unchanged']], items: [
      [['le carbone, de CO à CO₂', 'carbon, from CO to CO₂'], 0, ['Il passe de +2 à +4.', 'It goes from +2 to +4.']],
      [['l’azote, de NO₃⁻ à NO₂', 'nitrogen, from NO₃⁻ to NO₂'], 1, ['Il passe de +5 à +4.', 'It goes from +5 to +4.']],
      [['le chrome, de CrO₄²⁻ à Cr₂O₇²⁻', 'chromium, from CrO₄²⁻ to Cr₂O₇²⁻'], 2, ['Il a +6 des deux côtés, même si la couleur change.', 'It is +6 on both sides, even though the colour changes.']],
      [['le soufre, de H₂S à S', 'sulfur, from H₂S to S'], 0, ['Il passe de −2 à 0.', 'It goes from −2 to 0.']],
      [['le manganèse, de MnO₂ à Mn²⁺', 'manganese, from MnO₂ to Mn²⁺'], 1, ['Il passe de +4 à +2.', 'It goes from +4 to +2.']],
      [['le calcium, de CaCO₃ à CaO', 'calcium, from CaCO₃ to CaO'], 2, ['Il garde +2.', 'It stays +2.']]] },
    { type: 'ordre', titre: ['Du plus réduit au plus oxydé', 'From most reduced to most oxidized'], texte: ['Range ces composés selon le nombre d’oxydation du carbone, du plus petit au plus grand.', 'Order these compounds by the oxidation number of carbon, from lowest to highest.'], items: [['CH₄', 'CH₄'], ['CH₃OH', 'CH₃OH'], ['CH₂O', 'CH₂O'], ['HCOOH', 'HCOOH'], ['CO₂', 'CO₂']] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['Dans H₂O₂, l’oxygène a −2.', 'In H₂O₂, oxygen is −2.'], false, ['C’est un peroxyde : l’oxygène a −1.', 'It is a peroxide: oxygen is −1.']],
      [['Le nombre d’oxydation est une vraie charge que l’on peut mesurer.', 'The oxidation number is a real charge that can be measured.'], false, ['C’est une convention, sauf pour les ions simples.', 'It is a convention, except for simple ions.']],
      [['Si aucun nombre d’oxydation ne change, la réaction n’est pas redox.', 'If no oxidation number changes, the reaction is not redox.'], true, ['C’est ainsi qu’on reconnaît une précipitation ou une neutralisation.', 'This is how we recognize a precipitation or a neutralization.']],
      [['Dans une même réaction, un élément peut être à la fois oxydé et réduit.', 'In the same reaction, one element can be both oxidized and reduced.'], true, ['Quand H₂O₂ se décompose en eau et en O₂, l’oxygène passe de −1 à −2 et à 0.', 'When H₂O₂ breaks down into water and O₂, oxygen goes from −1 to −2 and to 0.']]] },
    { type: 'ecrit', titre: ['Explique avec tes mots', 'Explain in your own words'], items: [
      [['Quand tu fais cuire un gâteau, NaHCO₃ libère du CO₂ avec un acide. Est-ce une réaction redox? Justifie.', 'When you bake a cake, NaHCO₃ releases CO₂ with an acid. Is it a redox reaction? Justify.'], ['Non. Le carbone a +4 dans HCO₃⁻ : +1 + C − 6 = −1. Il a aussi +4 dans CO₂. Les autres atomes ne changent pas non plus.', 'No. Carbon is +4 in HCO₃⁻: +1 + C − 6 = −1. It is also +4 in CO₂. The other atoms do not change either.']],
      [['Pourquoi l’oxygène a-t-il +2 dans OF₂?', 'Why is oxygen +2 in OF₂?'], ['Le fluor est plus électronégatif que l’oxygène. Il prend les électrons partagés et a −1. Deux F donnent −2, donc O a +2.', 'Fluorine is more electronegative than oxygen. It takes the shared electrons and is −1. Two F give −2, so O is +2.']]] }
  ],
  quiz: [
    { q: ['Quel est le nombre d’oxydation du cuivre dans une plaque de cuivre?', 'What is the oxidation number of copper in a copper plate?'], choix: [['+2', '+2'], ['0', '0'], ['+1', '+1']], bon: 1, oui: ['Oui. C’est un élément pur.', 'Yes. It is a pure element.'], non: ['Un élément pur a toujours 0.', 'A pure element is always 0.'], voir: 1 },
    { q: ['Dans une liaison O–H, qui reçoit les deux électrons quand on compte?', 'In an O–H bond, which atom gets both electrons when we count?'], choix: [['l’oxygène', 'oxygen'], ['l’hydrogène', 'hydrogen'], ['un chacun', 'one each']], bon: 0, oui: ['Oui. Il est plus électronégatif.', 'Yes. It is more electronegative.'], non: ['L’atome le plus électronégatif, donc l’oxygène.', 'The more electronegative atom, so oxygen.'], voir: 2 },
    { q: ['Quel est le nombre d’oxydation de l’azote dans NO₃⁻?', 'What is the oxidation number of nitrogen in NO₃⁻?'], choix: [['+6', '+6'], ['+3', '+3'], ['+5', '+5']], bon: 2, oui: ['Oui. N − 6 = −1.', 'Yes. N − 6 = −1.'], non: ['N + 3 × (−2) = −1, donc N = +5.', 'N + 3 × (−2) = −1, so N = +5.'], voir: 4 },
    { q: ['Dans quel composé l’hydrogène a-t-il −1?', 'In which compound is hydrogen −1?'], choix: [['CaH₂', 'CaH₂'], ['H₂O', 'H₂O'], ['HCl', 'HCl']], bon: 0, oui: ['Oui. C’est un hydrure métallique.', 'Yes. It is a metal hydride.'], non: ['Avec un métal, l’hydrogène est le plus électronégatif des deux : CaH₂.', 'With a metal, hydrogen is the more electronegative of the two: CaH₂.'], voir: 3 },
    { q: ['Le soufre passe de +4 à +6. Que lui arrive-t-il?', 'Sulfur goes from +4 to +6. What happens to it?'], choix: [['il gagne 2 électrons', 'it gains 2 electrons'], ['il est oxydé', 'it is oxidized'], ['il est réduit', 'it is reduced']], bon: 1, oui: ['Oui. Il perd deux électrons.', 'Yes. It loses two electrons.'], non: ['Le nombre monte : le soufre perd deux électrons, il est oxydé.', 'The number goes up: sulfur loses two electrons, it is oxidized.'], voir: 5 },
    { q: ['Dans CH₄ + 2 O₂ → CO₂ + 2 H₂O, quel est l’agent oxydant?', 'In CH₄ + 2 O₂ → CO₂ + 2 H₂O, what is the oxidizing agent?'], choix: [['CH₄', 'CH₄'], ['CO₂', 'CO₂'], ['O₂', 'O₂']], bon: 2, oui: ['Oui. L’oxygène est réduit : il passe de 0 à −2.', 'Yes. Oxygen is reduced: it goes from 0 to −2.'], non: ['O₂ : son nombre descend de 0 à −2, il est réduit.', 'O₂: its number goes down from 0 to −2, it is reduced.'], voir: 5 },
    { q: ['Quel est le nombre d’oxydation du fer dans l’oxyde de fer(II)?', 'What is the oxidation number of iron in iron(II) oxide?'], choix: [['+2', '+2'], ['+3', '+3'], ['−2', '−2']], bon: 0, oui: ['Oui. Le chiffre romain le donne.', 'Yes. The Roman numeral gives it.'], non: ['Le chiffre romain donne le nombre d’oxydation : +2.', 'The Roman numeral gives the oxidation number: +2.'], voir: 6 },
    { q: ['Pourquoi le dichromate devient-il vert dans l’alcootest?', 'Why does dichromate turn green in the breath test?'], choix: [['le chrome perd des électrons', 'chromium loses electrons'], ['le chrome gagne des électrons', 'chromium gains electrons'], ['l’alcool est vert', 'the alcohol is green']], bon: 1, oui: ['Oui. Il passe de +6 à +3.', 'Yes. It goes from +6 to +3.'], non: ['Le chrome gagne des électrons et passe de +6 à +3, qui est vert.', 'Chromium gains electrons and goes from +6 to +3, which is green.'], voir: 7 }
  ],
  loin: [
    { id: 'alcootest', titre: ['L’alcootest d’aujourd’hui', 'Today’s breath tests'], html: [
      '<p>Les policiers n’utilisent plus de tubes orange. L’appareil portatif contient maintenant une petite pile à combustible : l’éthanol y est oxydé sur une électrode de platine, et le courant produit donne la quantité d’alcool. La réaction est toujours une oxydation de l’éthanol, mais on compte directement les électrons. En Ontario, les personnes de 21 ans et moins et celles qui ont un permis de débutant doivent avoir zéro alcool dans le sang quand elles conduisent.</p>',
      '<p>Police officers no longer use orange tubes. The handheld device now contains a small fuel cell: ethanol is oxidized on a platinum electrode, and the current produced gives the amount of alcohol. The reaction is still an oxidation of ethanol, but the electrons are counted directly. In Ontario, drivers aged 21 and under and novice drivers must have zero alcohol in their blood when they drive.</p>'] },
    { id: 'chrome6', titre: ['Le même métal, bon ou dangereux', 'The same metal, harmless or dangerous'], html: [
      '<p>Le nombre d’oxydation change aussi l’effet sur la santé. Le chrome(III) se trouve dans les aliments. Le chrome(VI), lui, traverse les membranes des cellules et peut causer le cancer du poumon chez les personnes qui en respirent au travail, par exemple en soudant de l’acier inoxydable. Pour traiter l’eau polluée, on ajoute un agent réducteur : le chrome(VI) devient du chrome(III), qu’on peut ensuite faire précipiter et retirer.</p>',
      '<p>The oxidation number also changes the effect on health. Chromium(III) is found in food. Chromium(VI) crosses cell membranes and can cause lung cancer in people who breathe it in at work, for example when welding stainless steel. To treat polluted water, a reducing agent is added: chromium(VI) becomes chromium(III), which can then be precipitated and removed.</p>'] }
  ],
  sources: [
    ['OpenStax, Chemistry 2e, 4.2 Classifying Chemical Reactions', 'https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions'],
    ['OpenStax, Chemistry 2e, 19.1 Occurrence, Preparation, and Properties of Transition Metals', 'https://openstax.org/books/chemistry-2e/pages/19-1-occurrence-preparation-and-properties-of-transition-metals-and-their-compounds'],
    ['Duke University, Redox Chemistry Inside the Breathalyzer', 'https://sites.duke.edu/apep/module-4-alcohol-and-the-breathalyzer-test/science-content/redox-chemistry-inside-the-breathalyzer/'],
    ['Gouvernement de l’Ontario, Impaired driving', 'https://www.ontario.ca/page/impaired-driving'],
    ['OSHA, Hexavalent Chromium', 'https://www.osha.gov/hexavalent-chromium']
  ],
  dire: { fr: { 'redox': 'rédoxe', 'fer(III': 'fer trois', 'alcootests': 'alcotestes', '+1': 'plus-un', '+2': 'plus-deux', '+3': 'plus-trois', '+4': 'plus-quatre', '+6': 'plus-six', '+7': 'plus-sept' }, en: { 'iron(III': 'iron three', '+1': 'plus one', '+2': 'plus two', '+3': 'plus three', '+4': 'plus four', '+6': 'plus six', '+7': 'plus seven' } }
};
