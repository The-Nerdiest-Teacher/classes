const LECON = {
  volet: 'D', rang: 70, outils: 'thermo',
  titre: ['La chaleur du magnésium qui brûle', 'The heat of burning magnesium'], court: ['Labo du magnésium', 'Magnesium lab'],
  intro: ['Le magnésium brûle trop violemment pour une tasse de polystyrène. On trouve quand même sa chaleur de combustion, avec deux réactions douces et la loi de Hess.', 'Magnesium burns far too violently for a foam cup. We can still find its heat of combustion, with two gentle reactions and Hess’s law.'],
  codes: 'D2.5, D2.2, D2.3, D2.4',
  vignette: [2, 2, 'val'],
  couleurs: { e: '#c2420e', n: '#1f55e0', p: '#12884f' },
  blocs: [
    [['Le plan', 'The plan'], '#ffe08a', [1]],
    [['Deux expériences', 'Two experiments'], '#cfe0ff', [2, 3, 4]],
    [['Le résultat', 'The result'], '#c9efd9', [5, 6, 7]]
  ],
  scenes: [
    { id: 0, titre: ['La chaleur du magnésium qui brûle', 'The heat of burning magnesium'], phrases: [
      ['Un ruban de magnésium {brule}brûle avec une lumière éblouissante. Il devient une poudre blanche, l’{oxyde}oxyde de magnésium.', 'A magnesium ribbon {brule}burns with a dazzling light. It turns into a white powder, magnesium {oxyde}oxide.'],
      ['Combien de {chaleur}chaleur cela dégage-t-il? Impossible de le faire dans une {tasse}tasse de polystyrène. On va donc faire un détour.', 'How much {chaleur}heat does this give off? It cannot be done in a foam {tasse}cup. So we will take a detour.']
    ] },
    { id: 1, titre: ['Trois équations', 'Three equations'], tag: ['le plan', 'the plan'], phrases: [
      ['Notre {but}but : une mole de magnésium et une demi-mole d’oxygène donnent une mole d’oxyde.', 'Our {but}goal: one mole of magnesium and half a mole of oxygen give one mole of oxide.'],
      ['L’acide chlorhydrique réagit avec le {metal}métal. Il réagit aussi avec l’{oxyde}oxyde. Et la formation de l’{eau}eau est dans les tables.', 'Hydrochloric acid reacts with the {metal}metal. It also reacts with the {oxyde}oxide. And the formation of {eau}water is in the tables.'],
      ['L’oxyde doit être un produit. On [n:{renverse}renversera] donc la deuxième équation.', 'The oxide must be a product. So we will [n:{renverse}reverse] the second equation.']
    ],
      ligne: [['Deux réactions à mesurer, une valeur à lire dans une table.', 'Two reactions to measure, one value to read in a table.'], ['L’acide disparaîtra dans la somme : il ne sert que de détour.', 'The acid will cancel in the sum: it is only a detour.']],
      question: { q: ['Pourquoi faut-il l’équation de formation de l’eau?', 'Why do we need the equation for the formation of water?'], choix: [['pour refroidir la tasse', 'to cool the cup'], ['pour annuler H₂ et H₂O, qui ne sont pas dans le but', 'to cancel H₂ and H₂O, which are not in the target'], ['parce que l’acide contient de l’eau', 'because the acid contains water']], bon: 1, oui: ['Oui! Sans elle, la somme ne redonne pas le but.', 'Yes! Without it, the sum does not give the target.'], non: [['Pas tout à fait. C’est une question d’équations.', 'Not quite. This is about the equations.'], 0, ['Pas tout à fait. Regarde les produits des deux réactions.', 'Not quite. Look at the products of the two reactions.']] } },
    { id: 2, titre: ['Première expérience : le métal', 'First experiment: the metal'], tag: ['Mg', 'Mg'], phrases: [
      ['Dans la tasse, on verse 100 millilitres d’{acide}acide, et on note la température : 21,0 degrés.', 'We pour 100 millilitres of {acide}acid into the cup, and note the temperature: 21.0 degrees.'],
      ['On y {plonge}plonge un demi-gramme de magnésium et on ferme. Le métal disparaît en faisant des {bulles}bulles d’hydrogène.', 'We {plonge}drop in half a gram of magnesium and close the lid. The metal disappears, making {bulles}bubbles of hydrogen.'],
      ['La température monte vite, jusqu’à {val}43,1 degrés.', 'The temperature climbs fast, up to {val}43.1 degrees.']
    ],
      ligne: [['L’acide est en excès : tout le magnésium réagit.', 'The acid is in excess: all the magnesium reacts.'], ['On note la température la plus haute.', 'We note the highest temperature.']],
      question: { q: ['Pourquoi met-on trop d’acide?', 'Why do we use too much acid?'], choix: [['pour que tout le magnésium réagisse', 'so that all the magnesium reacts'], ['pour que ce soit plus chaud', 'to make it hotter'], ['pour remplir la tasse', 'to fill the cup']], bon: 0, oui: ['Oui! On divise ensuite par les moles de magnésium.', 'Yes! We then divide by the moles of magnesium.'], non: [0, ['Pas tout à fait. Plus de liquide réchauffe moins.', 'Not quite. More liquid warms up less.'], ['Pas tout à fait. Pense au calcul des moles.', 'Not quite. Think of the calculation of the moles.']] } },
    { id: 3, titre: ['Le calcul', 'The calculation'], tag: ['calcul', 'calculation'], phrases: [
      ['La chaleur reçue par la solution, c’est Q = m c ΔT : à peu près {neuf}9 280 {q}joules.', 'The heat received by the solution is Q = m c ΔT: about {neuf}9,280 {q}joules.'],
      ['Un demi-gramme de magnésium, c’est 0,02057 {moles}mole.', 'Half a gram of magnesium is 0.02057 {moles}mole.'],
      ['On {divise}divise, et on met un signe moins, car la réaction donne sa chaleur : {val}moins 451 kJ/mol.', 'We {divise}divide, and put a minus sign, because the reaction gives its heat away: {val}minus 451 kJ/mol.']
    ],
      ligne: [['m est la masse de toute la solution : 100 g d’acide et 0,5 g de métal.', 'm is the mass of the whole solution: 100 g of acid and 0.5 g of metal.'], ['La solution se réchauffe : ΔT > 0, donc ΔH < 0.', 'The solution warms up: ΔT > 0, so ΔH < 0.']],
      question: { q: ['On refait l’expérience avec 1,00 g de magnésium. Que devient ΔH par mole?', 'We repeat with 1.00 g of magnesium. What happens to ΔH per mole?'], choix: [['il double', 'it doubles'], ['il est divisé par deux', 'it is halved'], ['il ne change pas', 'it does not change']], bon: 2, oui: ['Oui! La chaleur double, mais les moles aussi.', 'Yes! The heat doubles, but so do the moles.'], non: [['Pas tout à fait. C’est Q qui double.', 'Not quite. It is Q that doubles.'], ['Pas tout à fait. Il y a deux fois plus de chaleur et de moles.', 'Not quite. There is twice as much heat and twice as many moles.'], 0] } },
    { id: 4, titre: ['Deuxième expérience : l’oxyde', 'Second experiment: the oxide'], tag: ['MgO', 'MgO'], phrases: [
      ['On rince la tasse, et on recommence avec un gramme de {poudre}poudre d’oxyde de magnésium.', 'We rinse the cup and start again with one gram of magnesium oxide {poudre}powder.'],
      ['On {verse}remue. Pas de bulles, cette fois : la réaction donne de l’eau. La température atteint {val}29,4 degrés.', 'We {verse}stir. No bubbles this time: the reaction makes water. The temperature reaches {val}29.4 degrees.'],
      ['Même {calcul}calcul : {val2}moins 143 kJ/mol.', 'Same {calcul}calculation: {val2}minus 143 kJ/mol.']
    ],
      ligne: [['Pour 1,00 g d’oxyde, il n’y a que 0,0248 mole.', 'In 1.00 g of oxide there is only 0.0248 mole.'], ['Moins de chaleur par mole que le métal.', 'Less heat per mole than the metal.']],
      question: { q: ['Pourquoi n’y a-t-il pas de bulles avec l’oxyde?', 'Why are there no bubbles with the oxide?'], choix: [['il est plus lourd', 'it is heavier'], ['il ne réagit pas', 'it does not react'], ['il se forme de l’eau, pas d’hydrogène', 'water forms, not hydrogen']], bon: 2, oui: ['Oui! MgO + 2 HCl → MgCl₂ + H₂O.', 'Yes! MgO + 2 HCl → MgCl₂ + H₂O.'], non: [['Pas tout à fait. Regarde les produits.', 'Not quite. Look at the products.'], ['Pas tout à fait. La température monte.', 'Not quite. The temperature rises.'], 0] } },
    { id: 5, titre: ['On assemble', 'Putting it together'], tag: ['Hess', 'Hess'], phrases: [
      ['On garde la {premiere}première équation. On [n:{renverse}renverse] la deuxième, et son ΔH devient plus 143.', 'We keep the {premiere}first equation. We [n:{renverse}reverse] the second one, and its ΔH becomes plus 143.'],
      ['On ajoute la formation de l’{eau}eau : moins 286.', 'We add the formation of {eau}water: minus 286.'],
      ['L’acide, le chlorure, l’hydrogène et l’eau s’{annule}annulent. Il ne reste que le but.', 'The acid, the chloride, the hydrogen and the water {annule}cancel. Only the target is left.'],
      ['La somme donne {val}moins 594 kJ/mol.', 'The sum is {val}minus 594 kJ/mol.']
    ],
      ligne: [['−451 + 143 − 286 = −594 kJ/mol.', '−451 + 143 − 286 = −594 kJ/mol.'], ['Avec une tasse de polystyrène, on connaît la chaleur d’une flamme.', 'With a foam cup, we know the heat of a flame.']],
      predis: { avant: 3, vu: [3, 'val'], q: ['ΔH₁ = −451, ΔH₂ = −143 (à renverser), ΔH₃ = −286. Que vaut la somme?', 'ΔH₁ = −451, ΔH₂ = −143 (to be reversed), ΔH₃ = −286. What is the sum?'], choix: [['−880 kJ/mol', '−880 kJ/mol'], ['−594 kJ/mol', '−594 kJ/mol'], ['−308 kJ/mol', '−308 kJ/mol']], bon: 1 },
      question: { q: ['Quelle erreur donnerait −880 kJ/mol?', 'Which mistake would give −880 kJ/mol?'], choix: [['oublier de changer le signe de ΔH₂', 'forgetting to change the sign of ΔH₂'], ['oublier l’eau', 'forgetting the water'], ['doubler ΔH₁', 'doubling ΔH₁']], bon: 0, oui: ['Oui! −451 − 143 − 286 = −880.', 'Yes! −451 − 143 − 286 = −880.'], non: [0, ['Pas tout à fait. Sans l’eau, on aurait −308.', 'Not quite. Without water, we would have −308.'], ['Pas tout à fait. Essaie avec ΔH₂.', 'Not quite. Try with ΔH₂.']] } },
    { id: 6, titre: ['Est-ce une bonne valeur?', 'Is it a good value?'], tag: ['écart', 'error'], phrases: [
      ['{nous}Nous trouvons moins 594. Les {tables}tables donnent moins 602.', '{nous}We find minus 594. The {tables}tables give minus 602.'],
      ['L’{ecart}écart est de 1,3 %.', 'The percent {ecart}error is 1.3%.'],
      ['D’où vient-il? La {fuite}tasse laisse fuir un peu de chaleur. Le {gaz}gaz en emporte. Et le ruban était peut-être déjà un peu {oxyde}oxydé.', 'Where does it come from? The {fuite}cup loses a little heat. The {gaz}gas carries some away. And the ribbon may already have been slightly {oxyde}oxidized.']
    ],
      ligne: [['Écart = |valeur trouvée − valeur acceptée| ÷ valeur acceptée × 100.', 'Percent error = |value found − accepted value| ÷ accepted value × 100.'], ['Une bonne cause d’erreur explique le sens de l’écart.', 'A good source of error explains the direction of the error.']],
      question: { q: ['De la chaleur s’échappe de la première tasse. Quel effet sur ΔH₁?', 'Heat escapes from the first cup. What is the effect on ΔH₁?'], choix: [['il est trop négatif', 'it is too negative'], ['aucun effet', 'no effect'], ['il n’est pas assez négatif', 'it is not negative enough']], bon: 2, oui: ['Oui! ΔT est trop petit, donc Q aussi.', 'Yes! ΔT is too small, and so is Q.'], non: [['Pas tout à fait. ΔT est trop petit.', 'Not quite. ΔT is too small.'], ['Pas tout à fait. ΔT est trop petit.', 'Not quite. ΔT is too small.'], 0] } },
    { id: 7, titre: ['Corriger la fuite', 'Correcting for the leak'], tag: ['correction', 'correction'], phrases: [
      ['On peut faire mieux : noter la température chaque demi-minute. Elle {monte}monte, puis redescend lentement.', 'We can do better: note the temperature every half minute. It {monte}climbs, then slowly comes back down.'],
      ['Cette lente {baisse}baisse, c’est la fuite. Elle a commencé dès le {depart}mélange.', 'This slow {baisse}drop is the leak. It started right at the {depart}mixing.'],
      ['On prolonge la {ligne}droite jusqu’au mélange. Sans fuite, on aurait lu {val}43,4 degrés.', 'We extend the {ligne}line back to the mixing. Without the leak, we would have read {val}43.4 degrees.'],
      ['Avec cette valeur {corrige}corrigée, on trouve moins 600 kJ/mol, à 0,3 % des tables.', 'With this {corrige}corrected value, we find minus 600 kJ/mol, within 0.3% of the tables.']
    ],
      ligne: [['Prolonger la droite de refroidissement s’appelle une extrapolation.', 'Extending the cooling line is called extrapolation.'], ['On lit la température au moment du mélange.', 'We read the temperature at the time of mixing.']],
      question: { q: ['Pourquoi prolonge-t-on la droite vers la gauche?', 'Why do we extend the line to the left?'], choix: [['pour deviner la température du lendemain', 'to guess the temperature the next day'], ['pour retrouver la température sans aucune fuite', 'to find the temperature with no leak at all'], ['pour avoir un plus beau graphique', 'to get a nicer graph']], bon: 1, oui: ['Oui! À l’instant du mélange, rien n’a encore fui.', 'Yes! At the moment of mixing, nothing has leaked yet.'], non: [['Pas tout à fait. On remonte vers le début.', 'Not quite. We go back to the start.'], 0, ['Pas tout à fait. Pense à la chaleur perdue pendant la montée.', 'Not quite. Think of the heat lost during the climb.']] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['{deux}Deux réactions douces et une valeur de {table}table remplacent une combustion violente.', '{deux}Two gentle reactions and one value from a {table}table replace a violent combustion.'],
      ['Le magnésium dégage environ {val}600 kJ par mole. C’est la loi de Hess, au laboratoire.', 'Magnesium gives off about {val}600 kJ per mole. This is Hess’s law, in the laboratory.']
    ] }
  ],
  buts: [
    ['choisir les réactions qui mènent au but', 'choose the reactions that lead to the target', 1],
    ['mesurer un ΔT dans un calorimètre simple', 'measure a ΔT in a simple calorimeter', 2],
    ['calculer un ΔH par mole', 'calculate a ΔH per mole', 3],
    ['assembler des résultats avec la loi de Hess', 'combine results with Hess’s law', 5],
    ['calculer un écart et l’expliquer', 'calculate a percent error and explain it', 6],
    ['corriger une fuite de chaleur avec un graphique', 'correct for a heat leak with a graph', 7]
  ],
  comprendre: [
    { id: 'materiel', titre: ['Le matériel et la sécurité', 'Equipment and safety'], html: [
      '<ul><li>Une tasse de polystyrène avec couvercle, posée dans un bécher pour qu’elle ne bascule pas.</li><li>Un thermomètre au dixième de degré, une balance, un cylindre gradué de 100 mL.</li><li>De l’acide chlorhydrique à 1,00 mol/L, 0,50 g de magnésium, 1,00 g d’oxyde de magnésium.</li></ul><p>L’acide brûle la peau et les yeux : lunettes et gants. L’hydrogène est inflammable : aucune flamme autour, et une pièce bien aérée. Ne respire pas la poudre d’oxyde. Suis toujours les consignes de ton enseignant.</p>',
      '<ul><li>A foam cup with a lid, placed in a beaker so that it does not tip over.</li><li>A thermometer that reads to a tenth of a degree, a balance, a 100 mL graduated cylinder.</li><li>1.00 mol/L hydrochloric acid, 0.50 g of magnesium, 1.00 g of magnesium oxide.</li></ul><p>The acid burns skin and eyes: goggles and gloves. Hydrogen is flammable: no flame nearby, and a well-ventilated room. Do not breathe in the oxide powder. Always follow your teacher’s instructions.</p>'] },
    { id: 'ruban', titre: ['Pourquoi poncer le ruban?', 'Why sand the ribbon?'], html: [
      '<p>À l’air, le magnésium se couvre d’une fine couche d’oxyde. Si tu pèses 0,50 g de ruban sale, il y a moins de 0,50 g de métal. Or l’oxyde donne beaucoup moins de chaleur que le métal. Résultat : ΔH₁ n’est pas assez négatif. On ponce donc le ruban juste avant de le peser.</p>',
      '<p>In air, magnesium gets covered with a thin layer of oxide. If you weigh 0.50 g of dirty ribbon, there is less than 0.50 g of metal. And the oxide gives much less heat than the metal. As a result, ΔH₁ is not negative enough. So we sand the ribbon just before weighing it.</p>'] },
    { id: 'hyp', titre: ['Ce que le calcul suppose', 'What the calculation assumes'], html: [
      '<p>On a pris pour la solution la capacité thermique et la masse volumique de l’eau : 4,18 J/(g·°C) et 1,00 g/mL. C’est presque vrai pour un acide dilué. On a aussi supposé que la tasse et le thermomètre ne prennent aucune chaleur. Pour un calcul plus fin, on mesure la capacité thermique de la tasse avec de l’eau chaude et de l’eau froide.</p>',
      '<p>For the solution, we used the specific heat and density of water: 4.18 J/(g·°C) and 1.00 g/mL. This is almost true for a dilute acid. We also assumed that the cup and the thermometer take no heat. For a finer calculation, the heat capacity of the cup is measured with hot and cold water.</p>'] }
  ],
  exercices: [
    { type: 'perso', id: 'labo', titre: ['Fais l’expérience', 'Do the experiment'], texte: ['Mesure ΔH pour le métal, puis pour l’oxyde. Ensuite, assemble tes deux résultats. Chaque essai est un peu différent, comme au laboratoire.', 'Measure ΔH for the metal, then for the oxide. Then combine your two results. Each trial is a little different, as in the lab.'] },
    { type: 'ordre', titre: ['Remets le protocole dans l’ordre', 'Put the procedure in order'], items: [['poncer et peser le ruban de magnésium', 'sand and weigh the magnesium ribbon'], ['verser l’acide dans la tasse et noter sa température', 'pour the acid into the cup and note its temperature'], ['plonger le ruban et fermer le couvercle', 'drop in the ribbon and close the lid'], ['remuer et noter la température chaque demi-minute', 'stir and note the temperature every half minute'], ['tracer le graphique et lire le ΔT corrigé', 'draw the graph and read the corrected ΔT'], ['calculer Q, puis ΔH par mole', 'calculate Q, then ΔH per mole']] },
    { type: 'trier', titre: ['Quel effet sur ΔH₁?', 'What effect on ΔH₁?'], texte: ['La vraie valeur est −467 kJ/mol.', 'The true value is −467 kJ/mol.'], boites: [['pas assez négatif', 'not negative enough'], ['trop négatif', 'too negative'], ['presque aucun effet', 'almost no effect']], items: [
      [['Le couvercle est resté ouvert.', 'The lid was left open.'], 0, ['De la chaleur s’échappe : ΔT est trop petit.', 'Heat escapes: ΔT is too small.']],
      [['Le ruban était couvert d’oxyde.', 'The ribbon was covered with oxide.'], 0, ['Il y a moins de métal que prévu.', 'There is less metal than expected.']],
      [['Tu as noté 0,45 g alors que le ruban pesait 0,50 g.', 'You wrote 0.45 g but the ribbon weighed 0.50 g.'], 1, ['On divise par trop peu de moles.', 'We divide by too few moles.']],
      [['L’acide était un peu plus concentré que prévu.', 'The acid was slightly more concentrated than expected.'], 2, ['Il est en excès de toute façon.', 'It is in excess anyway.']],
      [['Tu as utilisé 110 mL d’acide, mais calculé avec 100 mL.', 'You used 110 mL of acid but calculated with 100 mL.'], 0, ['ΔT est plus petit, et la masse du calcul aussi.', 'ΔT is smaller, and the mass in the calculation is too small.']]] },
    { type: 'calcul', titre: ['À toi de calculer', 'Your turn to calculate'], items: [
      { q: ['On fait réagir 0,40 g de magnésium (24,31 g/mol) dans 100,0 g d’acide. La température monte de 17,9 °C. Prends 100,4 g pour la solution. Que vaut ΔH₁?', '0.40 g of magnesium (24.31 g/mol) reacts in 100.0 g of acid. The temperature rises by 17.9 °C. Use 100.4 g for the solution. What is ΔH₁?'], rep: -456.6, tol: .015, unite: ['kJ/mol', 'kJ/mol'], explique: ['Q = 100,4 × 4,18 × 17,9 = 7 512 J. n = 0,40 ÷ 24,31 = 0,01645 mol. ΔH₁ = −7,512 ÷ 0,01645 = −457 kJ/mol.', 'Q = 100.4 × 4.18 × 17.9 = 7,512 J. n = 0.40 ÷ 24.31 = 0.01645 mol. ΔH₁ = −7.512 ÷ 0.01645 = −457 kJ/mol.'] },
      { q: ['Une équipe trouve ΔH₁ = −440 kJ/mol et ΔH₂ = −138 kJ/mol. Avec −286 kJ/mol pour l’eau, quelle valeur trouve-t-elle pour l’oxyde?', 'A team finds ΔH₁ = −440 kJ/mol and ΔH₂ = −138 kJ/mol. With −286 kJ/mol for water, what value does it find for the oxide?'], rep: -588, tol: .004, unite: ['kJ/mol', 'kJ/mol'], explique: ['−440 + 138 − 286 = −588 kJ/mol.', '−440 + 138 − 286 = −588 kJ/mol.'] },
      { q: ['Quel est l’écart de cette équipe, en %, avec −602 kJ/mol?', 'What is this team’s percent error compared with −602 kJ/mol?'], rep: 2.3, tol: .04, unite: ['%', '%'], explique: ['(602 − 588) ÷ 602 × 100 = 2,3 %.', '(602 − 588) ÷ 602 × 100 = 2.3%.'] }] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['Dans Q = m c ΔT, m est la masse du magnésium.', 'In Q = m c ΔT, m is the mass of the magnesium.'], false, ['C’est la masse de la solution, celle qui se réchauffe.', 'It is the mass of the solution, which is what warms up.']],
      [['On peut remplacer l’acide chlorhydrique par un autre acide fort.', 'Hydrochloric acid could be replaced by another strong acid.'], true, ['L’acide s’annule dans la somme.', 'The acid cancels in the sum.']],
      [['Si les deux tasses fuient, les deux erreurs s’annulent toujours.', 'If both cups leak, the two errors always cancel.'], false, ['ΔH₁ est plus grand que ΔH₂, donc son erreur l’emporte.', 'ΔH₁ is larger than ΔH₂, so its error dominates.']]] },
    { type: 'ecrit', titre: ['Explique avec tes mots', 'Explain in your own words'], items: [
      [['Propose une amélioration au montage et dis quelle erreur elle réduit.', 'Suggest an improvement to the setup and say which error it reduces.'], ['Par exemple : deux tasses emboîtées et un couvercle réduisent la chaleur perdue. Ou un ruban poncé juste avant la pesée, pour que la masse soit bien celle du métal. Ou un capteur qui note la température chaque seconde, pour mieux prolonger la droite.', 'For example: two nested cups and a lid reduce the heat lost. Or a ribbon sanded just before weighing, so that the mass really is that of the metal. Or a probe that records the temperature every second, to extend the line better.']]] }
  ],
  quiz: [
    { q: ['Pourquoi ne mesure-t-on pas la combustion du magnésium dans une tasse?', 'Why is the combustion of magnesium not measured in a cup?'], choix: [['elle est trop vive et trop chaude', 'it is too violent and too hot'], ['elle absorbe de la chaleur', 'it absorbs heat'], ['le magnésium coûte trop cher', 'magnesium is too expensive']], bon: 0, oui: ['Oui. La tasse fondrait.', 'Yes. The cup would melt.'], non: ['La flamme est bien trop chaude pour du polystyrène.', 'The flame is far too hot for foam.'], voir: 1 },
    { q: ['Quelle équation faut-il renverser?', 'Which equation has to be reversed?'], choix: [['Mg + 2 HCl', 'Mg + 2 HCl'], ['H₂ + ½ O₂', 'H₂ + ½ O₂'], ['MgO + 2 HCl', 'MgO + 2 HCl']], bon: 2, oui: ['Oui. MgO doit être un produit.', 'Yes. MgO must be a product.'], non: ['Celle de MgO : il doit être un produit.', 'The one with MgO: it must be a product.'], voir: 1 },
    { q: ['Le gaz des bulles est…', 'The gas in the bubbles is…'], choix: [['de l’oxygène', 'oxygen'], ['de l’hydrogène', 'hydrogen'], ['du chlore', 'chlorine']], bon: 1, oui: ['Oui. Donc aucune flamme autour.', 'Yes. So no flame nearby.'], non: ['De l’hydrogène, qui est inflammable.', 'Hydrogen, which is flammable.'], voir: 2 },
    { q: ['Q = 5,00 kJ pour 0,0110 mol. La solution se réchauffe. Que vaut ΔH?', 'Q = 5.00 kJ for 0.0110 mol. The solution warms up. What is ΔH?'], choix: [['+455 kJ/mol', '+455 kJ/mol'], ['−455 kJ/mol', '−455 kJ/mol'], ['−0,0550 kJ/mol', '−0.0550 kJ/mol']], bon: 1, oui: ['Oui. Exothermique, donc négatif.', 'Yes. Exothermic, so negative.'], non: ['−5,00 ÷ 0,0110 = −455 kJ/mol.', '−5.00 ÷ 0.0110 = −455 kJ/mol.'], voir: 3 },
    { q: ['Dans la somme finale, qu’est-ce qui s’annule?', 'In the final sum, what cancels?'], choix: [['HCl, MgCl₂, H₂ et H₂O', 'HCl, MgCl₂, H₂ and H₂O'], ['Mg et MgO', 'Mg and MgO'], ['seulement HCl', 'only HCl']], bon: 0, oui: ['Oui. Il ne reste que le but.', 'Yes. Only the target is left.'], non: ['Tout sauf Mg, O₂ et MgO.', 'Everything except Mg, O₂ and MgO.'], voir: 5 },
    { q: ['On trouve −580 au lieu de −602 kJ/mol. L’écart est de…', 'We find −580 instead of −602 kJ/mol. The percent error is…'], choix: [['22 %', '22%'], ['0,96 %', '0.96%'], ['3,7 %', '3.7%']], bon: 2, oui: ['Oui. 22 ÷ 602.', 'Yes. 22 ÷ 602.'], non: ['22 ÷ 602 × 100 = 3,7 %.', '22 ÷ 602 × 100 = 3.7%.'], voir: 6 },
    { q: ['À quoi sert de prolonger la droite de refroidissement?', 'What is the use of extending the cooling line?'], choix: [['à corriger la chaleur perdue', 'to correct for the heat lost'], ['à refroidir la tasse', 'to cool the cup'], ['à trouver la masse', 'to find the mass']], bon: 0, oui: ['Oui. On lit la température au moment du mélange.', 'Yes. We read the temperature at the time of mixing.'], non: ['À corriger la chaleur perdue pendant la réaction.', 'To correct for the heat lost during the reaction.'], voir: 7 }
  ],
  loin: [
    { id: 'feu', titre: ['Un feu qu’on n’éteint pas avec du CO₂', 'A fire that CO₂ does not put out'], html: [
      '<p>Le magnésium tient tellement à l’oxygène qu’il l’arrache au dioxyde de carbone : 2 Mg + CO₂ → 2 MgO + C. Calcule son ΔH avec la loi de Hess : 2 × (−601,6) + 393,5 = −809,7 kJ. La réaction est très exothermique, donc un ruban allumé continue de brûler dans de la glace sèche. Pour un feu de métal, on utilise une poudre spéciale ou du sable sec, jamais de l’eau ni du CO₂.</p>',
      '<p>Magnesium wants oxygen so badly that it tears it away from carbon dioxide: 2 Mg + CO₂ → 2 MgO + C. Work out its ΔH with Hess’s law: 2 × (−601.6) + 393.5 = −809.7 kJ. The reaction is very exothermic, so a burning ribbon keeps burning inside dry ice. For a metal fire, a special powder or dry sand is used, never water or CO₂.</p>'] }
  ],
  sources: [
    ['Bellevue College, Heat of combustion: magnesium', 'https://www.bellevuecollege.edu/wp-content/uploads/sites/140/2014/06/Exp2_Combustion_magnesium.pdf'],
    ['Moorpark College, Chem 1B, Experiment 2', 'https://www.moorparkcollege.edu/sites/moorparkcollege/files/media/pdf_document/2020/chem_1b_expt2.pdf'],
    ['OpenStax, Chemistry 2e, 5.3 Enthalpy', 'https://openstax.org/books/chemistry-2e/pages/5-3-enthalpy']
  ],
  dire: { fr: { 'Q': 'ku' }, en: { 'read': 'red', 'close': 'cloze' } }
};
