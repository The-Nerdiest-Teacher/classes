const LECON = {
  volet: 'E', rang: 80, outils: 'equilibre',
  titre: ['Labo : mesurer K~c~ par la couleur', 'Lab: measuring K~c~ by colour'], court: ['Labo : mesurer K~c~', 'Lab: measuring K~c~'],
  intro: ['On ne peut pas compter les ions dans un tube, mais leur couleur donne la réponse.', 'We cannot count the ions in a tube, but their colour gives the answer.'],
  codes: 'E2.2, E2.3',
  vignette: [4, 1, 'moins'],
  couleurs: { f: '#9a5b00', s: '#23756d', r: '#a3170c' },
  blocs: [
    [['Préparer', 'Preparing'], '#ffe6b8', [1, 2, 3]],
    [['Mesurer', 'Measuring'], '#cfe0ff', [4, 5]],
    [['Calculer', 'Calculating'], '#c9efd9', [6, 7]]
  ],
  scenes: [
    { id: 0, titre: ['Mesurer K~c~ par la couleur', 'Measuring K~c~ by colour'], phrases: [
      ['On mélange du [f:{fer}fer(III)] et du [s:{thio}thiocyanate]. La solution devient [r:{rouge}rouge].', 'We mix [f:{fer}iron(III)] and [s:{thio}thiocyanate]. The solution turns [r:{rouge}red].'],
      ['Pour calculer K~c~, il faut les {trois}trois concentrations à l’équilibre.', 'To calculate K~c~, we need the {trois}three concentrations at equilibrium.'],
      ['Comment les trouver sans {voir}voir les ions?', 'How can we find them without {voir}seeing the ions?']
    ] },
    { id: 1, titre: ['Un seul ion est rouge', 'Only one ion is red'], tag: ['la couleur = le produit', 'colour = product'], phrases: [
      ['Le [f:{fer}Fe³⁺] est jaune pâle. Le [s:{scn}SCN⁻] est incolore.', '[f:{fer}Fe³⁺] is pale yellow. [s:{scn}SCN⁻] is colourless.'],
      ['Seul leur produit, [r:{prod}FeSCN²⁺], est rouge foncé.', 'Only their product, [r:{prod}FeSCN²⁺], is deep red.'],
      ['Donc plus la solution est {foncee}foncée, plus il y a de produit.', 'So the {foncee}darker the solution, the more product there is.']
    ],
      ligne: [['Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺ (rouge)', 'Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺ (red)'], ['La couleur mesure une des trois concentrations.', 'Colour measures one of the three concentrations.']],
      question: { q: ['Que mesure la couleur rouge?', 'What does the red colour measure?'], choix: [['[Fe³⁺]', '[Fe³⁺]'], ['[FeSCN²⁺]', '[FeSCN²⁺]'], ['[SCN⁻]', '[SCN⁻]']], bon: 1, oui: ['Oui! C’est le seul ion rouge.', 'Yes! It is the only red ion.'], non: [['Pas tout à fait. Fe³⁺ est jaune pâle.', 'Not quite. Fe³⁺ is pale yellow.'], 0, ['Pas tout à fait. SCN⁻ est incolore.', 'Not quite. SCN⁻ is colourless.']] } },
    { id: 2, titre: ['Préparer cinq tubes', 'Preparing five tubes'], tag: ['toujours 10 mL', 'always 10 mL'], phrases: [
      ['Chaque tube reçoit 5 mL de [f:{fer}Fe³⁺].', 'Each tube gets 5 mL of [f:{fer}Fe³⁺].'],
      ['On ajoute de 1 à 5 mL de [s:{scn}SCN⁻], puis de l’{eau}eau jusqu’à 10 mL.', 'We add 1 to 5 mL of [s:{scn}SCN⁻], then {eau}water up to 10 mL.'],
      ['Le volume final est le même {partout}partout : on peut comparer les tubes.', 'The final volume is the same {partout}everywhere: we can compare the tubes.']
    ],
      ligne: [['5 mL de Fe³⁺, 1 à 5 mL de SCN⁻, de l’eau jusqu’à 10 mL.', '5 mL of Fe³⁺, 1 to 5 mL of SCN⁻, water up to 10 mL.'], ['Cinq mélanges différents, une seule K~c~.', 'Five different mixtures, a single K~c~.']],
      question: { q: ['On met 5,0 mL de Fe³⁺ à 0,0020 mol/L dans un total de 10,0 mL. Que vaut [Fe³⁺] au départ?', '5.0 mL of 0.0020 mol/L Fe³⁺ goes into a total of 10.0 mL. What is the initial [Fe³⁺]?'], choix: [['0,0010 mol/L', '0.0010 mol/L'], ['0,0020 mol/L', '0.0020 mol/L'], ['0,0040 mol/L', '0.0040 mol/L']], bon: 0, oui: ['Oui! Le volume double, la concentration est divisée par deux.', 'Yes! The volume doubles, so the concentration is halved.'], non: [0, ['Pas tout à fait. La solution a été diluée.', 'Not quite. The solution was diluted.'], ['Pas tout à fait. Diluer ne peut pas augmenter la concentration.', 'Not quite. Diluting cannot raise the concentration.']] } },
    { id: 3, titre: ['La solution étalon', 'The standard solution'], tag: ['produit connu', 'known product'], phrases: [
      ['Il faut aussi un tube dont on connaît {deja}déjà la quantité de produit : l’étalon.', 'We also need a tube whose amount of product is {deja}already known: the standard.'],
      ['On y met un énorme {exces}excès de [f:Fe³⁺]. Le Chatelier pousse la réaction à {droite}droite.', 'It gets a huge {exces}excess of [f:Fe³⁺]. Le Chatelier pushes the reaction to the {droite}right.'],
      ['Presque tout le [s:SCN⁻] réagit : on connaît donc la concentration du [r:{produit}produit].', 'Nearly all the [s:SCN⁻] reacts: so we know the concentration of the [r:{produit}product].']
    ],
      ligne: [['Étalon : [FeSCN²⁺] ≈ [SCN⁻] de départ', 'Standard: [FeSCN²⁺] ≈ initial [SCN⁻]'], ['On a une couleur de référence.', 'We have a reference colour.']],
      predis: { avant: 2, vu: [2, 'produit'], q: ['Avec cet excès de Fe³⁺, que devient le SCN⁻?', 'With this excess of Fe³⁺, what happens to the SCN⁻?'], choix: [['presque tout réagit', 'nearly all of it reacts'], ['la moitié réagit', 'half of it reacts'], ['presque rien ne réagit', 'almost none of it reacts']], bon: 0 },
      question: { q: ['Pourquoi mettre un énorme excès de Fe³⁺ dans l’étalon?', 'Why put a huge excess of Fe³⁺ in the standard?'], choix: [['pour changer K~c~', 'to change K~c~'], ['pour diluer le SCN⁻', 'to dilute the SCN⁻'], ['pour que presque tout le SCN⁻ réagisse', 'so that nearly all the SCN⁻ reacts']], bon: 2, oui: ['Oui! Le produit est alors égal au SCN⁻ de départ.', 'Yes! The product then equals the initial SCN⁻.'], non: [['Pas tout à fait. Seule la température change K~c~.', 'Not quite. Only temperature changes K~c~.'], ['Pas tout à fait. Pense à Le Chatelier.', 'Not quite. Think of Le Chatelier.'], 0] } },
    { id: 4, titre: ['Le colorimètre', 'The colorimeter'], tag: ['l’absorbance', 'absorbance'], phrases: [
      ['Le colorimètre envoie de la {lumiere}lumière bleue à travers le tube.', 'The colorimeter sends blue {lumiere}light through the tube.'],
      ['Plus il y a de produit rouge, {moins}moins il passe de lumière.', 'The more red product there is, the {moins}less light gets through.'],
      ['L’appareil affiche l’{abs}absorbance. Elle est {prop}proportionnelle à [r:[FeSCN²⁺]].', 'The device shows the {abs}absorbance. It is {prop}proportional to [r:[FeSCN²⁺]].']
    ],
      ligne: [['Deux fois plus de produit, deux fois plus d’absorbance.', 'Twice the product, twice the absorbance.'], ['On remplace « foncé » par un nombre.', 'We replace “dark” with a number.']],
      question: { q: ['L’absorbance d’un tube est la moitié de celle de l’étalon. Que sait-on?', 'A tube’s absorbance is half that of the standard. What do we know?'], choix: [['il contient deux fois plus de produit', 'it contains twice as much product'], ['K~c~ est deux fois plus petite', 'K~c~ is half as large'], ['il contient la moitié du produit de l’étalon', 'it contains half as much product as the standard']], bon: 2, oui: ['Oui! Les deux sont proportionnels.', 'Yes! The two are proportional.'], non: [['Pas tout à fait. Moins d’absorbance veut dire moins de produit.', 'Not quite. Less absorbance means less product.'], ['Pas tout à fait. K~c~ est la même dans tous les tubes.', 'Not quite. K~c~ is the same in every tube.'], 0] } },
    { id: 5, titre: ['Trouver [FeSCN²⁺]', 'Finding [FeSCN²⁺]'], tag: ['une règle de trois', 'a simple proportion'], phrases: [
      ['L’{etalon}étalon affiche 0,90. Notre {tube}tube affiche 0,50.', 'The {etalon}standard reads 0.90. Our {tube}tube reads 0.50.'],
      ['Le tube contient donc {rapport}cinq neuvièmes du produit de l’étalon.', 'So the tube contains {rapport}five ninths of the standard’s product.'],
      ['On {trouve}trouve [r:[FeSCN²⁺]] dans le tube, à l’équilibre.', 'We {trouve}find [r:[FeSCN²⁺]] in the tube, at equilibrium.']
    ],
      ligne: [['[FeSCN²⁺] = 0,50 ÷ 0,90 × 2,0 × 10⁻⁴ = 1,1 × 10⁻⁴ mol/L', '[FeSCN²⁺] = 0.50 ÷ 0.90 × 2.0 × 10⁻⁴ = 1.1 × 10⁻⁴ mol/L'], ['Première concentration trouvée. Il en reste deux.', 'First concentration found. Two to go.']],
      question: { q: ['Un autre tube affiche 0,30, et l’étalon (2,0 × 10⁻⁴ mol/L) affiche 0,90. Que vaut [FeSCN²⁺]?', 'Another tube reads 0.30, and the standard (2.0 × 10⁻⁴ mol/L) reads 0.90. What is [FeSCN²⁺]?'], choix: [['6,0 × 10⁻⁴ mol/L', '6.0 × 10⁻⁴ mol/L'], ['6,7 × 10⁻⁵ mol/L', '6.7 × 10⁻⁵ mol/L'], ['2,0 × 10⁻⁴ mol/L', '2.0 × 10⁻⁴ mol/L']], bon: 1, oui: ['Oui! Le tiers de 2,0 × 10⁻⁴.', 'Yes! One third of 2.0 × 10⁻⁴.'], non: [['Pas tout à fait. Le tube est plus pâle que l’étalon.', 'Not quite. The tube is paler than the standard.'], 0, ['Pas tout à fait. C’est la valeur de l’étalon.', 'Not quite. That is the value of the standard.']] } },
    { id: 6, titre: ['Le tableau IVÉ', 'The ICE table'], tag: ['initiale, variation, équilibre', 'initial, change, equilibrium'], phrases: [
      ['On connaît les concentrations {init}initiales, après dilution.', 'We know the {init}initial concentrations, after dilution.'],
      ['Chaque ion rouge a utilisé {un}un Fe³⁺ et un SCN⁻ : voilà la {var}variation.', 'Each red ion used up {un}one Fe³⁺ and one SCN⁻: that is the {var}change.'],
      ['On {soustrait}soustrait, et on a les trois concentrations à l’{eq}équilibre.', 'We {soustrait}subtract, and we have all three concentrations at {eq}equilibrium.']
    ],
      ligne: [['Équilibre = initiale + variation', 'Equilibrium = initial + change'], ['La couleur d’un seul ion donne les trois concentrations.', 'The colour of a single ion gives all three concentrations.']],
      question: { q: ['Au départ, [SCN⁻] = 6,0 × 10⁻⁴ mol/L. À l’équilibre, [FeSCN²⁺] = 0,7 × 10⁻⁴ mol/L. Que vaut [SCN⁻] à l’équilibre?', 'Initially, [SCN⁻] = 6.0 × 10⁻⁴ mol/L. At equilibrium, [FeSCN²⁺] = 0.7 × 10⁻⁴ mol/L. What is [SCN⁻] at equilibrium?'], choix: [['6,7 × 10⁻⁴ mol/L', '6.7 × 10⁻⁴ mol/L'], ['5,3 × 10⁻⁴ mol/L', '5.3 × 10⁻⁴ mol/L'], ['0,7 × 10⁻⁴ mol/L', '0.7 × 10⁻⁴ mol/L']], bon: 1, oui: ['Oui! 6,0 − 0,7 = 5,3.', 'Yes! 6.0 − 0.7 = 5.3.'], non: [['Pas tout à fait. Le SCN⁻ est consommé.', 'Not quite. SCN⁻ is used up.'], 0, ['Pas tout à fait. C’est la quantité qui a réagi.', 'Not quite. That is the amount that reacted.']] } },
    { id: 7, titre: ['Calculer K~c~', 'Calculating K~c~'], tag: ['cinq tubes, une valeur', 'five tubes, one value'], phrases: [
      ['On place les trois valeurs dans l’{expr}expression de K~c~.', 'We put the three values into the K~c~ {expr}expression.'],
      ['Ce tube donne environ {cent}140.', 'This tube gives about {cent}140.'],
      ['Les quatre {autres}autres tubes donnent presque la même valeur.', 'The four {autres}other tubes give almost the same value.'],
      ['Les petits écarts viennent des mesures : on calcule la {moyenne}moyenne.', 'The small differences come from the measurements: we take the {moyenne}average.']
    ],
      ligne: [['Des mélanges différents, la même K~c~.', 'Different mixtures, the same K~c~.'], ['On vérifie que K~c~ est vraiment constante.', 'We check that K~c~ really is constant.']],
      question: { q: ['Un des cinq tubes donne K~c~ = 310, les autres environ 140. Que faire?', 'One of the five tubes gives K~c~ = 310, the others about 140. What should we do?'], choix: [['refaire ce tube et vérifier les volumes', 'redo this tube and check the volumes'], ['garder seulement ce tube', 'keep only this tube'], ['dire que K~c~ n’est pas constante', 'say that K~c~ is not constant']], bon: 0, oui: ['Oui! Une erreur de mesure est probable.', 'Yes! A measurement error is likely.'], non: [0, ['Pas tout à fait. Quatre tubes sont d’accord entre eux.', 'Not quite. Four tubes agree with one another.'], ['Pas tout à fait. À la même température, K~c~ est constante.', 'Not quite. At the same temperature, K~c~ is constant.']] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['La {couleur}couleur donne [FeSCN²⁺].', '{couleur}Colour gives [FeSCN²⁺].'],
      ['Le {tableau}tableau IVÉ donne les deux autres concentrations.', 'The {tableau}ICE table gives the other two concentrations.'],
      ['L’expression donne {k}K~c~, la même dans chaque tube.', 'The expression gives {k}K~c~, the same in every tube.']
    ] }
  ],
  buts: [
    ['expliquer pourquoi la couleur donne [FeSCN²⁺]', 'explain why colour gives [FeSCN²⁺]', 1],
    ['calculer une concentration après dilution', 'calculate a concentration after dilution', 2],
    ['expliquer le rôle de la solution étalon', 'explain the role of the standard solution', 3],
    ['calculer K~c~ à partir de mesures', 'calculate K~c~ from measurements', 7]
  ],
  comprendre: [
    { id: 'labo', titre: ['Au laboratoire', 'In the laboratory'], html: [
      '<p>Le nitrate de fer(III) et le thiocyanate de potassium sont irritants : lunettes de sécurité et gants pendant tout le labo. Le fer tache la peau et les vêtements. On récupère les solutions dans le contenant prévu, jamais dans l’évier.</p><p>Utilise une pipette propre pour chaque solution, essuie le tube avant la mesure et garde tous les tubes à la même température. Les valeurs de cette leçon sont calculées pour ressembler à de vraies mesures : les tiennes seront différentes.</p>',
      '<p>Iron(III) nitrate and potassium thiocyanate are irritants: wear safety goggles and gloves for the whole lab. Iron stains skin and clothes. The solutions are collected in the container provided, never poured down the sink.</p><p>Use a clean pipette for each solution, wipe the tube before measuring and keep all the tubes at the same temperature. The values in this lesson are calculated to look like real measurements: yours will be different.</p>'] },
    { id: 'exemple', titre: ['Un exemple complet', 'A full example'], html: [
      '<p>Tube 5 : 5,0 mL de Fe³⁺ et 5,0 mL de SCN⁻, tous deux à 2,0 × 10⁻³ mol/L.</p><ol><li>Après dilution : [Fe³⁺] = [SCN⁻] = 1,0 × 10⁻³ mol/L.</li><li>Par la couleur : [FeSCN²⁺] = 1,1 × 10⁻⁴ mol/L.</li><li>Il reste : 1,0 × 10⁻³ − 1,1 × 10⁻⁴ = 8,9 × 10⁻⁴ mol/L de chaque réactif.</li><li>K~c~ = (1,1 × 10⁻⁴) ÷ (8,9 × 10⁻⁴)² = 1,4 × 10².</li></ol>',
      '<p>Tube 5: 5.0 mL of Fe³⁺ and 5.0 mL of SCN⁻, both at 2.0 × 10⁻³ mol/L.</p><ol><li>After dilution: [Fe³⁺] = [SCN⁻] = 1.0 × 10⁻³ mol/L.</li><li>From the colour: [FeSCN²⁺] = 1.1 × 10⁻⁴ mol/L.</li><li>What is left: 1.0 × 10⁻³ − 1.1 × 10⁻⁴ = 8.9 × 10⁻⁴ mol/L of each reactant.</li><li>K~c~ = (1.1 × 10⁻⁴) ÷ (8.9 × 10⁻⁴)² = 1.4 × 10².</li></ol>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Oublier la dilution.</b> La concentration du flacon n’est pas celle du tube.</li><li><b>Placer les concentrations initiales dans K~c~.</b> Seules celles de l’équilibre comptent.</li><li><b>Croire que tout le SCN⁻ réagit dans les cinq tubes.</b> C’est presque vrai pour l’étalon seulement.</li></ul>',
      '<ul><li><b>Forgetting the dilution.</b> The concentration in the bottle is not the one in the tube.</li><li><b>Putting initial concentrations into K~c~.</b> Only equilibrium concentrations count.</li><li><b>Thinking that all the SCN⁻ reacts in the five tubes.</b> That is nearly true for the standard only.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'labo', titre: ['Fais le labo', 'Do the lab'], texte: ['Choisis un mélange, mesure son absorbance et note le résultat. Compare K~c~ d’un tube à l’autre.', 'Choose a mixture, measure its absorbance and record the result. Compare K~c~ from one tube to the next.'] },
    { type: 'perso', id: 'etalon', titre: ['Quel excès pour l’étalon?', 'How large an excess for the standard?'], texte: ['Augmente [Fe³⁺] jusqu’à ce que presque tout le SCN⁻ ait réagi.', 'Increase [Fe³⁺] until nearly all the SCN⁻ has reacted.'] },
    { type: 'ordre', titre: ['Les étapes du labo', 'The steps of the lab'], texte: ['Remets les étapes dans l’ordre.', 'Put the steps in order.'], items: [
      ['Préparer l’étalon et les cinq tubes.', 'Prepare the standard and the five tubes.'],
      ['Mesurer l’absorbance de chaque tube.', 'Measure the absorbance of each tube.'],
      ['Comparer à l’étalon pour trouver [FeSCN²⁺].', 'Compare with the standard to find [FeSCN²⁺].'],
      ['Remplir un tableau IVÉ pour chaque tube.', 'Fill in an ICE table for each tube.'],
      ['Calculer K~c~ pour chaque tube, puis la moyenne.', 'Calculate K~c~ for each tube, then the average.']] },
    { type: 'calcul', titre: ['Tes calculs', 'Your calculations'], items: [
      { q: ['On met 3,0 mL de SCN⁻ à 2,0 × 10⁻³ mol/L dans un total de 10,0 mL. Calcule [SCN⁻] au départ, en 10⁻⁴ mol/L.', '3.0 mL of 2.0 × 10⁻³ mol/L SCN⁻ goes into a total of 10.0 mL. Calculate the initial [SCN⁻], in 10⁻⁴ mol/L.'], rep: 6, tol: .008, unite: ['× 10⁻⁴ mol/L', '× 10⁻⁴ mol/L'], explique: ['2,0 × 10⁻³ × 3,0 ÷ 10,0 = 6,0 × 10⁻⁴ mol/L.', '2.0 × 10⁻³ × 3.0 ÷ 10.0 = 6.0 × 10⁻⁴ mol/L.'] },
      { q: ['À l’équilibre, [Fe³⁺] = 9,3 × 10⁻⁴, [SCN⁻] = 5,3 × 10⁻⁴ et [FeSCN²⁺] = 7,0 × 10⁻⁵ mol/L. Calcule K~c~.', 'At equilibrium, [Fe³⁺] = 9.3 × 10⁻⁴, [SCN⁻] = 5.3 × 10⁻⁴ and [FeSCN²⁺] = 7.0 × 10⁻⁵ mol/L. Calculate K~c~.'], rep: 142, tol: .02, unite: ['', ''], explique: ['7,0 × 10⁻⁵ ÷ (9,3 × 10⁻⁴ × 5,3 × 10⁻⁴) = 142.', '7.0 × 10⁻⁵ ÷ (9.3 × 10⁻⁴ × 5.3 × 10⁻⁴) = 142.'] }] },
    { type: 'trier', titre: ['Une erreur, quel effet?', 'An error, what effect?'], texte: ['Que devient la valeur de K~c~ calculée?', 'What happens to the calculated value of K~c~?'], boites: [['trop grande', 'too large'], ['trop petite', 'too small']], items: [
      [['Le tube est sale : l’absorbance lue est trop haute.', 'The tube is dirty: the absorbance read is too high.'], 0, ['On croit avoir plus de produit et moins de réactifs.', 'We think there is more product and less reactant.']],
      [['On a oublié la dilution des réactifs dans le calcul.', 'The dilution of the reactants was left out of the calculation.'], 1, ['Le dénominateur est trop grand.', 'The denominator is too large.']],
      [['On a mis moins de SCN⁻ que prévu dans le tube.', 'Less SCN⁻ than planned was put in the tube.'], 1, ['La solution est plus pâle : on croit qu’il y a moins de produit.', 'The solution is paler: we think there is less product.']],
      [['Une goutte d’eau dilue l’étalon.', 'A drop of water dilutes the standard.'], 0, ['L’étalon paraît plus pâle, donc les tubes semblent plus riches en produit.', 'The standard looks paler, so the tubes seem richer in product.']]] }
  ],
  quiz: [
    { q: ['Quel ion donne la couleur rouge?', 'Which ion gives the red colour?'], choix: [['FeSCN²⁺', 'FeSCN²⁺'], ['Fe³⁺', 'Fe³⁺'], ['SCN⁻', 'SCN⁻']], bon: 0, oui: ['Oui. C’est le produit.', 'Yes. It is the product.'], non: ['FeSCN²⁺, le produit.', 'FeSCN²⁺, the product.'], voir: 1 },
    { q: ['Pourquoi ajoute-t-on de l’eau dans les tubes?', 'Why is water added to the tubes?'], choix: [['pour arrêter la réaction', 'to stop the reaction'], ['pour changer K~c~', 'to change K~c~'], ['pour avoir le même volume partout', 'to have the same volume everywhere']], bon: 2, oui: ['Oui. Seul le SCN⁻ change d’un tube à l’autre.', 'Yes. Only SCN⁻ changes from tube to tube.'], non: ['Pour avoir le même volume partout.', 'To have the same volume everywhere.'], voir: 2 },
    { q: ['Dans l’étalon, à quoi [FeSCN²⁺] est-elle presque égale?', 'In the standard, what is [FeSCN²⁺] nearly equal to?'], choix: [['à [Fe³⁺] de départ', 'the initial [Fe³⁺]'], ['à [SCN⁻] de départ', 'the initial [SCN⁻]'], ['à zéro', 'zero']], bon: 1, oui: ['Oui. Presque tout le SCN⁻ a réagi.', 'Yes. Nearly all the SCN⁻ has reacted.'], non: ['À [SCN⁻] de départ : presque tout a réagi.', 'The initial [SCN⁻]: nearly all of it has reacted.'], voir: 3 },
    { q: ['Que veut dire une absorbance élevée?', 'What does a high absorbance mean?'], choix: [['beaucoup de lumière passe', 'a lot of light gets through'], ['la solution est chaude', 'the solution is hot'], ['peu de lumière passe', 'little light gets through']], bon: 2, oui: ['Oui. La solution est foncée.', 'Yes. The solution is dark.'], non: ['Peu de lumière passe : la solution est foncée.', 'Little light gets through: the solution is dark.'], voir: 4 },
    { q: ['Un tube a une absorbance de 0,45 et l’étalon de 0,90. Combien de produit contient le tube?', 'A tube has an absorbance of 0.45 and the standard 0.90. How much product does the tube contain?'], choix: [['la moitié de l’étalon', 'half as much as the standard'], ['autant que l’étalon', 'as much as the standard'], ['le double de l’étalon', 'twice as much as the standard']], bon: 0, oui: ['Oui. 0,45 ÷ 0,90 = 0,5.', 'Yes. 0.45 ÷ 0.90 = 0.5.'], non: ['La moitié de l’étalon.', 'Half as much as the standard.'], voir: 5 },
    { q: ['Comment trouve-t-on [Fe³⁺] à l’équilibre?', 'How is [Fe³⁺] found at equilibrium?'], choix: [['avec le colorimètre', 'with the colorimeter'], ['[Fe³⁺] initiale moins [FeSCN²⁺]', 'initial [Fe³⁺] minus [FeSCN²⁺]'], ['elle est égale à [FeSCN²⁺]', 'it equals [FeSCN²⁺]']], bon: 1, oui: ['Oui. Un Fe³⁺ est utilisé pour chaque produit.', 'Yes. One Fe³⁺ is used for each product.'], non: ['[Fe³⁺] initiale moins [FeSCN²⁺].', 'Initial [Fe³⁺] minus [FeSCN²⁺].'], voir: 6 },
    { q: ['Pourquoi utiliser cinq mélanges différents?', 'Why use five different mixtures?'], choix: [['pour vérifier que K~c~ reste la même', 'to check that K~c~ stays the same'], ['pour obtenir cinq K~c~ différentes', 'to get five different K~c~ values'], ['pour utiliser tout le SCN⁻', 'to use up all the SCN⁻']], bon: 0, oui: ['Oui. Et la moyenne réduit l’effet des erreurs.', 'Yes. And the average reduces the effect of errors.'], non: ['Pour vérifier que K~c~ reste la même.', 'To check that K~c~ stays the same.'], voir: 7 },
    { q: ['Quelle condition doit rester la même pour tous les tubes?', 'Which condition must stay the same for all the tubes?'], choix: [['la couleur', 'the colour'], ['la quantité de SCN⁻', 'the amount of SCN⁻'], ['la température', 'the temperature']], bon: 2, oui: ['Oui. K~c~ dépend de la température.', 'Yes. K~c~ depends on temperature.'], non: ['La température : K~c~ en dépend.', 'The temperature: K~c~ depends on it.'], voir: 7 }
  ],
  loin: [
    { id: 'bleu', titre: ['Pourquoi de la lumière bleue?', 'Why blue light?'], html: [
      '<p>Une solution rouge laisse passer le rouge et absorbe surtout le bleu. L’ion FeSCN²⁺ absorbe le plus vers 447 nm, dans le bleu. Avec une lampe rouge, presque toute la lumière passerait, même à travers un tube foncé, et l’appareil ne verrait pas la différence entre les tubes.</p>',
      '<p>A red solution lets red light through and absorbs mostly blue. The FeSCN²⁺ ion absorbs the most at around 447 nm, in the blue. With a red lamp, almost all the light would get through, even in a dark tube, and the device could not tell the tubes apart.</p>'] },
    { id: 'autres', titre: ['Mesurer d’autres constantes', 'Measuring other constants'], html: [
      '<p>Pour un acide faible, on ne mesure pas une couleur, mais un pH. Il donne [H₃O⁺] à l’équilibre, et le tableau IVÉ fait le reste. Pour un sel peu soluble comme Ca(OH)₂, on titre les ions OH⁻ de la solution saturée. La méthode change, l’idée reste : on mesure une seule concentration, et l’équation donne les autres.</p>',
      '<p>For a weak acid, we measure a pH rather than a colour. It gives [H₃O⁺] at equilibrium, and the ICE table does the rest. For a slightly soluble salt such as Ca(OH)₂, we titrate the OH⁻ ions of the saturated solution. The method changes, but the idea stays: we measure a single concentration, and the equation gives the others.</p>'] }
  ],
  sources: [
    ['McMaster University, eCampusOntario, Determination of an Equilibrium Constant', 'https://ecampusontario.pressbooks.pub/maclevel1chemistrylabmanuals/chapter/experiment-3-determination-of-an-equilibrium-constant-for-a-chemical-reaction/'],
    ['LibreTexts, Triton College, Determination of an Equilibrium Constant', 'https://chem.libretexts.org/Courses/Triton_College/General_Chemistry_II_Lab_Manual/02%3A_Determination_of_an_Equilibrium_Constant/2.01%3A_Determination_of_an_Equilibrium_Constant_-_Experiment'],
    ['OpenStax, Chemistry 2e, 13.4 Equilibrium Calculations', 'https://openstax.org/books/chemistry-2e/pages/13-4-equilibrium-calculations']
  ],
  dire: { fr: { 'Chatelier': 'Châtelier', 'IVÉ': 'i-vé-hé', 'mol/L': 'mole par litre', 'fer(III)': 'fer trois', 'fer(III': 'fer trois' }, en: { 'Chatelier': 'shah tell yay', 'iron(III)': 'iron three', 'iron(III': 'iron three', '[FeSCN²⁺]': 'F E S C N two plus', 'FeSCN²⁺': 'F E S C N two plus' } }
};
