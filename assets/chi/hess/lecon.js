const LECON = {
  volet: 'D', rang: 60, outils: 'thermo',
  titre: ['La loi de Hess', 'Hess’s law'], court: ['Loi de Hess', 'Hess’s law'],
  intro: ['Certaines réactions sont impossibles à mesurer. On trouve pourtant leur ΔH, en passant par un autre chemin.', 'Some reactions are impossible to measure. We can still find their ΔH, by taking another path.'],
  codes: 'D1.2, D2.4, D2.8',
  vignette: [1, 1, 'meme'],
  couleurs: { e: '#c2420e', n: '#1f55e0', p: '#12884f' },
  blocs: [
    [['L’idée', 'The idea'], '#cfe0ff', [1, 2]],
    [['Les deux règles', 'The two rules'], '#ffe08a', [3, 4]],
    [['Résoudre un problème', 'Solving a problem'], '#c9efd9', [5, 6, 7]]
  ],
  scenes: [
    { id: 0, titre: ['La loi de Hess', 'Hess’s law'], phrases: [
      ['Du carbone brûle avec peu d’oxygène, et il se forme du {co}monoxyde de carbone. Combien de {chaleur}chaleur cette réaction dégage-t-elle?', 'Carbon burns with little oxygen, and {co}carbon monoxide forms. How much {chaleur}heat does this reaction give off?'],
      ['On ne peut pas la mesurer {seul}seule : il se forme toujours aussi du {co2}CO₂. Il faut une ruse.', 'It cannot be measured {seul}on its own: some {co2}CO₂ always forms too. We need a trick.']
    ] },
    { id: 1, titre: ['Le chemin ne compte pas', 'The path does not matter'], tag: ['le chemin', 'the path'], phrases: [
      ['Pour monter à un sommet, tu peux aller tout {droit}droit, ou faire un long {detour}détour.', 'To climb to a summit, you can go {droit}straight up, or take a long {detour}detour.'],
      ['Dans les deux cas, tu arrives {meme}600 mètres plus haut. Le chemin ne change rien à cette différence.', 'Either way, you end up {meme}600 metres higher. The path does not change that difference.'],
      ['L’{enthalpie}enthalpie est comme l’altitude. Le ΔH d’une réaction ne dépend que du départ et de l’arrivée. C’est la [w:{loi}loi de Hess].', '{enthalpie}Enthalpy is like altitude. The ΔH of a reaction depends only on the start and the end. This is [w:{loi}Hess’s law].']
    ],
      ligne: [['L’enthalpie est une fonction d’état : elle dépend de l’état, pas du trajet.', 'Enthalpy is a state function: it depends on the state, not on the route.'], ['Même départ et même arrivée : même ΔH.', 'Same start and same end: same ΔH.']],
      question: { q: ['Une réaction peut se faire en une étape ou en trois. Que vaut ΔH?', 'A reaction can happen in one step or in three. What is ΔH?'], choix: [['trois fois plus grand en trois étapes', 'three times larger in three steps'], ['le même dans les deux cas', 'the same in both cases'], ['plus petit en trois étapes', 'smaller in three steps']], bon: 1, oui: ['Oui! Le départ et l’arrivée sont les mêmes.', 'Yes! The start and the end are the same.'], non: [['Pas tout à fait. Pense à l’altitude du sommet.', 'Not quite. Think of the height of the summit.'], 0, ['Pas tout à fait. Pense à l’altitude du sommet.', 'Not quite. Think of the height of the summit.']] } },
    { id: 2, titre: ['La ruse', 'The trick'], tag: ['la ruse', 'the trick'], phrases: [
      ['Brûlons le carbone au {complet}complet, jusqu’au CO₂. Cela se mesure bien : ΔH vaut {trois}moins 394 kJ.', 'Let us burn the carbon {complet}completely, to CO₂. This is easy to measure: ΔH is {trois}minus 394 kJ.'],
      ['On peut aussi {brule}brûler du CO pur, pour en faire du CO₂. Cela se mesure aussi : {deux}moins 283 kJ.', 'We can also {brule}burn pure CO, to make CO₂. This can be measured too: {deux}minus 283 kJ.'],
      ['Il {reste}reste la première marche. Elle vaut moins 394, moins le moins 283 : {val}moins 111 kJ.', 'One step {reste}is left, the first one. It is minus 394, minus the minus 283: {val}minus 111 kJ.']
    ],
      ligne: [['Deux mesures faciles donnent une troisième valeur, impossible à mesurer.', 'Two easy measurements give a third value that cannot be measured.'], ['Les marches s’additionnent : −111 + (−283) = −394.', 'The steps add up: −111 + (−283) = −394.']],
      predis: { avant: 2, vu: [2, 'val'], q: ['En tout, on descend de 394 kJ. La seconde marche fait 283 kJ. Combien fait la première?', 'In total we go down 394 kJ. The second step is 283 kJ. How big is the first?'], choix: [['677 kJ', '677 kJ'], ['283 kJ', '283 kJ'], ['111 kJ', '111 kJ']], bon: 2 },
      question: { q: ['A → C vaut −200 kJ et B → C vaut −50 kJ. Que vaut A → B?', 'A → C is −200 kJ and B → C is −50 kJ. What is A → B?'], choix: [['−150 kJ', '−150 kJ'], ['−250 kJ', '−250 kJ'], ['+150 kJ', '+150 kJ']], bon: 0, oui: ['Oui! −150 puis −50 font bien −200.', 'Yes! −150 then −50 do make −200.'], non: [0, ['Pas tout à fait. Vérifie : −250 puis −50 feraient −300.', 'Not quite. Check: −250 then −50 would make −300.'], ['Pas tout à fait. On descend de A à B.', 'Not quite. We go down from A to B.']] } },
    { id: 3, titre: ['Règle 1 : renverser', 'Rule 1: reverse'], tag: ['renverser', 'reverse'], phrases: [
      ['Quand le CO₂ se {forme}forme, on descend de 394 kJ : ΔH est {moins}négatif.', 'When CO₂ {forme}forms, we go down 394 kJ: ΔH is {moins}negative.'],
      ['Dans l’autre sens, il faut {envers}remonter la même marche. On écrit l’équation à l’envers, et ΔH devient {plus}plus 394 kJ.', 'The other way, we must {envers}climb the same step again. We write the equation backwards, and ΔH becomes {plus}plus 394 kJ.'],
      ['Première règle : si tu renverses l’équation, change le {signe}signe de ΔH.', 'First rule: if you reverse the equation, change the {signe}sign of ΔH.']
    ],
      ligne: [['On renverse l’équation, on change le signe.', 'Reverse the equation, change the sign.'], ['La valeur, elle, reste la même.', 'The value itself stays the same.']],
      question: { q: ['S + O₂ → SO₂ : −297 kJ. Que vaut SO₂ → S + O₂?', 'S + O₂ → SO₂: −297 kJ. What is SO₂ → S + O₂?'], choix: [['−297 kJ', '−297 kJ'], ['+297 kJ', '+297 kJ'], ['0 kJ', '0 kJ']], bon: 1, oui: ['Oui! On remonte la même marche.', 'Yes! We climb the same step back up.'], non: [['Pas tout à fait. L’équation est renversée.', 'Not quite. The equation is reversed.'], 0, ['Pas tout à fait. La marche existe toujours.', 'Not quite. The step is still there.']] } },
    { id: 4, titre: ['Règle 2 : multiplier', 'Rule 2: multiply'], tag: ['multiplier', 'multiply'], phrases: [
      ['Former {une}une mole d’eau liquide dégage {val}286 kJ.', 'Forming {une}one mole of liquid water gives off {val}286 kJ.'],
      ['En former {deux}deux moles en dégage le {double}double : 572 kJ.', 'Forming {deux}two moles gives off {double}twice as much: 572 kJ.'],
      ['Deuxième règle : si tu multiplies l’équation, multiplie ΔH par le {meme}même nombre. Et si tu divises, divise-le aussi.', 'Second rule: if you multiply the equation, multiply ΔH by the {meme}same number. And if you divide, divide it too.']
    ],
      ligne: [['Tous les coefficients et ΔH : même facteur.', 'All the coefficients and ΔH: same factor.'], ['On a le droit d’utiliser des fractions, comme ½ O₂.', 'Fractions, such as ½ O₂, are allowed.']],
      question: { q: ['2 CO + O₂ → 2 CO₂ : −566 kJ. Que vaut CO + ½ O₂ → CO₂?', '2 CO + O₂ → 2 CO₂: −566 kJ. What is CO + ½ O₂ → CO₂?'], choix: [['−1 132 kJ', '−1,132 kJ'], ['−566 kJ', '−566 kJ'], ['−283 kJ', '−283 kJ']], bon: 2, oui: ['Oui! Tout est divisé par deux.', 'Yes! Everything is divided by two.'], non: [['Pas tout à fait. On divise, on ne multiplie pas.', 'Not quite. We divide, we do not multiply.'], ['Pas tout à fait. Les coefficients ont changé.', 'Not quite. The coefficients have changed.'], 0] } },
    { id: 5, titre: ['Additionner les équations', 'Adding the equations'], tag: ['additionner', 'add'], phrases: [
      ['Reprenons notre {but}but : fabriquer du CO. Voici {deux}deux équations connues.', 'Back to our {but}goal: making CO. Here are {deux}two known equations.'],
      ['Le CO doit être à droite. On [n:{renverse}renverse] donc la seconde : plus 283.', 'CO must be on the right. So we [n:{renverse}reverse] the second one: plus 283.'],
      ['On additionne. Le {co2}CO₂ est des deux côtés : il disparaît. Pour l’oxygène, il reste une {demi}demie.', 'We add. {co2}CO₂ is on both sides: it cancels. For oxygen, {demi}half a molecule is left.'],
      ['Il {reste}reste exactement l’équation cherchée, et {val}moins 111 kJ.', 'What {reste}remains is exactly the equation we want, and {val}minus 111 kJ.']
    ],
      ligne: [['Ce qui est des deux côtés s’annule.', 'Whatever is on both sides cancels.'], ['On additionne les équations, et on additionne les ΔH.', 'Add the equations, and add the ΔH values.']],
      question: { q: ['Comment savoir si on a bien manipulé les équations?', 'How do you know the equations were handled correctly?'], choix: [['la somme redonne exactement l’équation cherchée', 'the sum gives back exactly the target equation'], ['ΔH est négatif', 'ΔH is negative'], ['toutes les équations ont été renversées', 'all the equations were reversed']], bon: 0, oui: ['Oui! C’est la vérification à faire chaque fois.', 'Yes! This is the check to do every time.'], non: [0, ['Pas tout à fait. ΔH peut être positif.', 'Not quite. ΔH can be positive.'], ['Pas tout à fait. On ne renverse que si c’est utile.', 'Not quite. We reverse only when it helps.']] } },
    { id: 6, titre: ['Un problème complet', 'A complete problem'], tag: ['problème', 'problem'], phrases: [
      ['Nouveau {but}but : former du méthane avec du carbone et de l’hydrogène. On connaît trois {comb}combustions.', 'New {but}goal: forming methane from carbon and hydrogen. We know three {comb}combustions.'],
      ['Il faut un carbone : on garde la {un}première. Il faut deux H₂ : on {double}double la deuxième.', 'We need one carbon: keep the {un}first one. We need two H₂: {double}double the second one.'],
      ['Le méthane doit être à droite : on [n:{renverse}renverse] la troisième.', 'Methane must be on the right: [n:{renverse}reverse] the third one.'],
      ['L’oxygène, le CO₂ et l’eau s’{annule}annulent. La somme donne {val}moins 74,3 kJ.', 'Oxygen, CO₂ and water {annule}cancel. The sum is {val}minus 74.3 kJ.']
    ],
      ligne: [['Pars toujours de l’équation cherchée : quelle substance, de quel côté, combien?', 'Always start from the target equation: which substance, on which side, how many?'], ['Les tables donnent −74,6 kJ/mol pour le méthane.', 'Tables give −74.6 kJ/mol for methane.']],
      question: { q: ['Pourquoi a-t-on doublé l’équation de l’eau?', 'Why did we double the equation for water?'], choix: [['parce que l’eau est liquide', 'because the water is liquid'], ['parce que le but demande 2 H₂', 'because the target needs 2 H₂'], ['parce que son ΔH est petit', 'because its ΔH is small']], bon: 1, oui: ['Oui! Le but décide des facteurs.', 'Yes! The target decides the factors.'], non: [['Pas tout à fait. Regarde les coefficients du but.', 'Not quite. Look at the coefficients of the target.'], 0, ['Pas tout à fait. Regarde les coefficients du but.', 'Not quite. Look at the coefficients of the target.']] } },
    { id: 7, titre: ['Mesurer l’impossible', 'Measuring the impossible'], tag: ['l’impossible', 'the impossible'], phrases: [
      ['Le {diamant}diamant et le {graphite}graphite sont tous deux du carbone pur. Lequel a le moins d’énergie?', '{diamant}Diamond and {graphite}graphite are both pure carbon. Which one has less energy?'],
      ['On {brule}brûle les deux. Le diamant dégage un peu {plus}plus de chaleur.', 'We {brule}burn both. Diamond gives off slightly {plus}more heat.'],
      ['Donc, si un diamant devenait du graphite, il dégagerait {val}1,9 kJ par mole.', 'So if a diamond turned into graphite, it would give off {val}1.9 kJ per mole.'],
      ['La loi de Hess ne dit pas à quelle {lent}vitesse. Par chance pour les bijoux, c’est beaucoup trop lent.', 'Hess’s law does not say how {lent}fast. Luckily for jewellery, it is far too slow.']
    ],
      ligne: [['Hess donne la différence d’énergie entre deux états.', 'Hess gives the energy difference between two states.'], ['Il ne dit rien de la vitesse. Ce sera la suite de l’unité.', 'It says nothing about the rate. That is the rest of this unit.']],
      question: { q: ['Que ne peut-on pas savoir avec la loi de Hess?', 'What can Hess’s law not tell us?'], choix: [['le signe de ΔH', 'the sign of ΔH'], ['la valeur de ΔH', 'the value of ΔH'], ['le temps que prendra la réaction', 'how long the reaction will take']], bon: 2, oui: ['Oui! Énergie et vitesse sont deux questions différentes.', 'Yes! Energy and rate are two different questions.'], non: [['Pas tout à fait. Hess donne le signe.', 'Not quite. Hess gives the sign.'], ['Pas tout à fait. C’est justement ce que Hess donne.', 'Not quite. That is just what Hess gives.'], 0] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['Peu importe le {chemin}chemin. Le ΔH d’une réaction est la {somme}somme des ΔH de ses étapes.', 'The {chemin}path does not matter. The ΔH of a reaction is the {somme}sum of the ΔH values of its steps.'],
      ['On renverse, on multiplie, on additionne. Et on vérifie que la somme redonne le {but}but.', 'Reverse, multiply, add. Then check that the sum gives back the {but}target.']
    ] }
  ],
  buts: [
    ['expliquer pourquoi le chemin ne change pas ΔH', 'explain why the path does not change ΔH', 1],
    ['trouver un ΔH qu’on ne peut pas mesurer', 'find a ΔH that cannot be measured', 2],
    ['renverser une équation et son ΔH', 'reverse an equation and its ΔH', 3],
    ['multiplier une équation et son ΔH', 'multiply an equation and its ΔH', 4],
    ['additionner des équations et annuler ce qui est des deux côtés', 'add equations and cancel what is on both sides', 5],
    ['résoudre un problème complet avec trois équations', 'solve a complete problem with three equations', 6],
    ['dire ce que la loi de Hess ne donne pas', 'say what Hess’s law does not give', 7]
  ],
  comprendre: [
    { id: 'methode', titre: ['La méthode, étape par étape', 'The method, step by step'], html: [
      '<ol><li>Écris l’équation cherchée.</li><li>Prends une substance du but qui n’est que dans une seule équation donnée.</li><li>Si elle est du mauvais côté, renverse l’équation et change le signe de ΔH.</li><li>Si le coefficient n’est pas le bon, multiplie toute l’équation et ΔH.</li><li>Recommence avec les autres substances. Garde l’oxygène pour la fin : il est souvent partout.</li><li>Additionne, annule, et compare avec le but. Puis additionne les ΔH.</li></ol>',
      '<ol><li>Write the target equation.</li><li>Pick a substance of the target that appears in only one of the given equations.</li><li>If it is on the wrong side, reverse the equation and change the sign of ΔH.</li><li>If its coefficient is not right, multiply the whole equation and ΔH.</li><li>Repeat with the other substances. Leave oxygen for last: it is often everywhere.</li><li>Add, cancel, and compare with the target. Then add the ΔH values.</li></ol>'] },
    { id: 'etats', titre: ['Attention aux états', 'Watch the states'], html: [
      '<p>H₂O(l) et H₂O(g) ne s’annulent pas : ce ne sont pas les mêmes états, et 44 kJ/mol les séparent. Avant d’annuler une substance, vérifie qu’elle a le même état des deux côtés. C’est l’erreur la plus fréquente.</p>',
      '<p>H₂O(l) and H₂O(g) do not cancel: they are not the same state, and 44 kJ/mol separate them. Before you cancel a substance, check that it has the same state on both sides. This is the most common mistake.</p>'] },
    { id: 'hess', titre: ['Pourquoi est-ce toujours vrai?', 'Why is it always true?'], html: [
      '<p>Imagine que deux chemins donnent des ΔH différents. On pourrait alors aller par l’un et revenir par l’autre, retrouver exactement les substances du départ, et garder un peu d’énergie en plus. En recommençant, on créerait de l’énergie à partir de rien. La loi de Hess est donc une façon de dire que l’énergie se conserve.</p>',
      '<p>Suppose two paths gave different ΔH values. We could then go by one and come back by the other, get exactly the starting substances back, and keep a little extra energy. By repeating this, we would create energy from nothing. So Hess’s law is one way of saying that energy is conserved.</p>'] }
  ],
  exercices: [
    { type: 'perso', id: 'casse', titre: ['Le casse-tête des équations', 'The equation puzzle'], texte: ['Renverse et multiplie les équations données jusqu’à ce que leur somme soit l’équation cherchée.', 'Reverse and multiply the given equations until their sum is the target equation.'] },
    { type: 'perso', id: 'marche', titre: ['La marche qui manque', 'The missing step'], texte: ['Deux flèches sont connues. Trouve la troisième.', 'Two arrows are known. Find the third.'] },
    { type: 'trier', titre: ['Que devient ΔH?', 'What happens to ΔH?'], texte: ['On part de N₂(g) + 2 O₂(g) → 2 NO₂(g), +66,4 kJ.', 'Start from N₂(g) + 2 O₂(g) → 2 NO₂(g), +66.4 kJ.'], boites: [['+33,2 kJ', '+33.2 kJ'], ['−33,2 kJ', '−33.2 kJ'], ['−66,4 kJ', '−66.4 kJ'], ['+132,8 kJ', '+132.8 kJ']], items: [
      [['½ N₂ + O₂ → NO₂', '½ N₂ + O₂ → NO₂'], 0, ['Tout est divisé par deux.', 'Everything is divided by two.']], [['2 NO₂ → N₂ + 2 O₂', '2 NO₂ → N₂ + 2 O₂'], 2, ['L’équation est renversée.', 'The equation is reversed.']], [['2 N₂ + 4 O₂ → 4 NO₂', '2 N₂ + 4 O₂ → 4 NO₂'], 3, ['Tout est multiplié par deux.', 'Everything is multiplied by two.']], [['NO₂ → ½ N₂ + O₂', 'NO₂ → ½ N₂ + O₂'], 1, ['Renversée et divisée par deux.', 'Reversed and divided by two.']]] },
    { type: 'calcul', titre: ['Quelques calculs', 'Some calculations'], texte: ['Mets le signe.', 'Include the sign.'], items: [
      { q: ['Trouve ΔH de 2 C(s) + O₂(g) → 2 CO(g). Tu sais que C(s) + O₂(g) → CO₂(g) vaut −393,5 kJ et que CO(g) + ½ O₂(g) → CO₂(g) vaut −283,0 kJ.', 'Find ΔH for 2 C(s) + O₂(g) → 2 CO(g). You know that C(s) + O₂(g) → CO₂(g) is −393.5 kJ and that CO(g) + ½ O₂(g) → CO₂(g) is −283.0 kJ.'], rep: -221, tol: .005, unite: ['kJ', 'kJ'], explique: ['2 × (−393,5) + 2 × (+283,0) = −787,0 + 566,0 = −221,0 kJ.', '2 × (−393.5) + 2 × (+283.0) = −787.0 + 566.0 = −221.0 kJ.'] },
      { q: ['Trouve ΔH de H₂O(l) → H₂O(g). Former H₂O(l) avec H₂ et ½ O₂ vaut −285,8 kJ. Former H₂O(g) vaut −241,8 kJ.', 'Find ΔH for H₂O(l) → H₂O(g). Forming H₂O(l) from H₂ and ½ O₂ is −285.8 kJ. Forming H₂O(g) is −241.8 kJ.'], rep: 44, tol: .01, unite: ['kJ', 'kJ'], explique: ['On renverse la première : +285,8 − 241,8 = +44,0 kJ.', 'Reverse the first one: +285.8 − 241.8 = +44.0 kJ.'] },
      { q: ['Trouve ΔH de C₂H₄(g) + H₂(g) → C₂H₆(g). Combustions : C₂H₄, −1 411,1 kJ; H₂, −285,8 kJ; C₂H₆, −1 560,5 kJ.', 'Find ΔH for C₂H₄(g) + H₂(g) → C₂H₆(g). Combustions: C₂H₄, −1,411.1 kJ; H₂, −285.8 kJ; C₂H₆, −1,560.5 kJ.'], rep: -136.4, tol: .005, unite: ['kJ', 'kJ'], explique: ['−1 411,1 − 285,8 + 1 560,5 = −136,4 kJ. Seule la combustion de l’éthane est renversée.', '−1,411.1 − 285.8 + 1,560.5 = −136.4 kJ. Only the combustion of ethane is reversed.'] }] },
    { type: 'ordre', titre: ['Remets la méthode dans l’ordre', 'Put the method in order'], items: [['écrire l’équation cherchée', 'write the target equation'], ['repérer une substance qui n’est que dans une équation donnée', 'find a substance that is in only one given equation'], ['renverser ou multiplier cette équation', 'reverse or multiply that equation'], ['additionner et annuler ce qui est des deux côtés', 'add and cancel what is on both sides'], ['vérifier qu’on retrouve le but', 'check that we get the target'], ['additionner les ΔH', 'add the ΔH values']] },
    { type: 'ecrit', titre: ['Explique avec tes mots', 'Explain in your own words'], items: [
      [['Pourquoi les tables de ΔH contiennent-elles surtout des combustions?', 'Why do tables of ΔH contain mostly combustions?'], ['Une combustion est rapide, complète et facile à mesurer dans une bombe calorimétrique. Avec la loi de Hess, ces valeurs donnent ensuite le ΔH de réactions lentes ou difficiles à isoler.', 'A combustion is fast, complete and easy to measure in a bomb calorimeter. With Hess’s law, these values then give the ΔH of reactions that are slow or hard to isolate.']]] }
  ],
  quiz: [
    { q: ['Selon la loi de Hess, ΔH dépend…', 'According to Hess’s law, ΔH depends…'], choix: [['du nombre d’étapes', 'on the number of steps'], ['du départ et de l’arrivée', 'on the start and the end'], ['de la vitesse', 'on the rate']], bon: 1, oui: ['Oui. Comme l’altitude.', 'Yes. Like altitude.'], non: ['Seulement du départ et de l’arrivée.', 'Only on the start and the end.'], voir: 1 },
    { q: ['On renverse une équation de ΔH = +50 kJ. Le nouveau ΔH vaut…', 'We reverse an equation with ΔH = +50 kJ. The new ΔH is…'], choix: [['−50 kJ', '−50 kJ'], ['+50 kJ', '+50 kJ'], ['+100 kJ', '+100 kJ']], bon: 0, oui: ['Oui. Le signe change.', 'Yes. The sign changes.'], non: ['−50 kJ : le signe change, pas la valeur.', '−50 kJ: the sign changes, not the value.'], voir: 3 },
    { q: ['On triple une équation de ΔH = −20 kJ. Le nouveau ΔH vaut…', 'We triple an equation with ΔH = −20 kJ. The new ΔH is…'], choix: [['−20 kJ', '−20 kJ'], ['−23 kJ', '−23 kJ'], ['−60 kJ', '−60 kJ']], bon: 2, oui: ['Oui. 3 × (−20).', 'Yes. 3 × (−20).'], non: ['3 × (−20) = −60 kJ.', '3 × (−20) = −60 kJ.'], voir: 4 },
    { q: ['Pourquoi ne mesure-t-on pas directement C + ½ O₂ → CO?', 'Why is C + ½ O₂ → CO not measured directly?'], choix: [['il se forme aussi du CO₂', 'CO₂ forms as well'], ['le carbone ne brûle pas', 'carbon does not burn'], ['ΔH est nul', 'ΔH is zero']], bon: 0, oui: ['Oui. On mesurerait un mélange des deux.', 'Yes. We would measure a mix of the two.'], non: ['Il se forme toujours aussi du CO₂.', 'Some CO₂ always forms as well.'], voir: 2 },
    { q: ['Dans une somme d’équations, on annule…', 'In a sum of equations, we cancel…'], choix: [['tout l’oxygène', 'all the oxygen'], ['les substances solides', 'the solid substances'], ['ce qui est des deux côtés, dans le même état', 'what is on both sides, in the same state']], bon: 2, oui: ['Oui, et en même quantité.', 'Yes, and in the same amount.'], non: ['Ce qui est des deux côtés, dans le même état.', 'What is on both sides, in the same state.'], voir: 5 },
    { q: ['A → B : −30 kJ. C → B : −100 kJ. Que vaut A → C?', 'A → B: −30 kJ. C → B: −100 kJ. What is A → C?'], choix: [['−130 kJ', '−130 kJ'], ['+70 kJ', '+70 kJ'], ['−70 kJ', '−70 kJ']], bon: 1, oui: ['Oui. −30 + 100 = +70 kJ.', 'Yes. −30 + 100 = +70 kJ.'], non: ['On renverse la seconde : −30 + 100 = +70 kJ.', 'Reverse the second one: −30 + 100 = +70 kJ.'], voir: 5 },
    { q: ['Le but contient CH₄ à droite. L’équation donnée a CH₄ à gauche. Que fait-on?', 'The target has CH₄ on the right. The given equation has CH₄ on the left. What do we do?'], choix: [['on la multiplie par deux', 'we multiply it by two'], ['on l’efface', 'we delete it'], ['on la renverse', 'we reverse it']], bon: 2, oui: ['Oui, et on change le signe de ΔH.', 'Yes, and we change the sign of ΔH.'], non: ['On la renverse, et ΔH change de signe.', 'We reverse it, and ΔH changes sign.'], voir: 6 },
    { q: ['Diamant → graphite vaut −1,9 kJ/mol. Pourquoi un diamant ne change-t-il pas?', 'Diamond → graphite is −1.9 kJ/mol. Why does a diamond not change?'], choix: [['la réaction est beaucoup trop lente', 'the reaction is far too slow'], ['la valeur est fausse', 'the value is wrong'], ['il faudrait que ΔH soit positif', 'ΔH would have to be positive']], bon: 0, oui: ['Oui. ΔH ne dit rien de la vitesse.', 'Yes. ΔH says nothing about the rate.'], non: ['La réaction est beaucoup trop lente : ΔH ne dit rien de la vitesse.', 'The reaction is far too slow: ΔH says nothing about the rate.'], voir: 7 }
  ],
  loin: [
    { id: 'germain', titre: ['Germain Hess, un médecin devenu chimiste', 'Germain Hess, a doctor turned chemist'], html: [
      '<p>Germain Hess est né à Genève en 1802 et a grandi en Russie. Il a étudié la médecine et l’a pratiquée en Sibérie, avant de devenir chimiste à Saint-Pétersbourg. À partir de 1838, il a mesuré la chaleur dégagée quand on dilue ou qu’on neutralise l’acide sulfurique, en une fois ou en plusieurs. Le total était toujours le même. Il a publié sa loi en 1840, deux ans avant que Mayer n’énonce la conservation de l’énergie.</p>',
      '<p>Germain Hess was born in Geneva in 1802 and grew up in Russia. He studied medicine and practised it in Siberia before becoming a chemist in Saint Petersburg. From 1838, he measured the heat given off when sulfuric acid is diluted or neutralized, all at once or in several steps. The total was always the same. He published his law in 1840, two years before Mayer stated the conservation of energy.</p>'] },
    { id: 'born', titre: ['L’énergie d’un cristal de sel', 'The energy of a salt crystal'], html: [
      '<p>Combien d’énergie faut-il pour séparer tous les ions d’un cristal? On ne sait pas le mesurer directement. On fait donc le tour par un autre chemin : vaporiser le métal, lui enlever un électron, casser la molécule du non-métal, lui donner l’électron. Pour le fluorure de césium, CsF, ces étapes connues et la chaleur de formation donnent 756,9 kJ/mol. Ce tour s’appelle le cycle de Born-Haber. C’est la loi de Hess, encore une fois.</p>',
      '<p>How much energy does it take to separate all the ions of a crystal? It cannot be measured directly. So we go round by another path: vaporize the metal, remove an electron, break the molecule of the non-metal, give it the electron. For cesium fluoride, CsF, these known steps and the heat of formation give 756.9 kJ/mol. This loop is called the Born-Haber cycle. It is Hess’s law once more.</p>'] }
  ],
  sources: [
    ['OpenStax, Chemistry 2e, 5.3 Enthalpy', 'https://openstax.org/books/chemistry-2e/pages/5-3-enthalpy'],
    ['OpenStax, Chemistry 2e, Appendix G', 'https://openstax.org/books/chemistry-2e/pages/g-standard-thermodynamic-properties-for-selected-substances'],
    ['OpenStax, Chemistry 2e, 7.5 Strengths of Ionic and Covalent Bonds', 'https://openstax.org/books/chemistry-2e/pages/7-5-strengths-of-ionic-and-covalent-bonds'],
    ['Encyclopedia.com, Germain Henri Hess', 'https://www.encyclopedia.com/people/history/historians-miscellaneous-biographies/germain-henri-hess']
  ],
  dire: { fr: {}, en: {} }
};
