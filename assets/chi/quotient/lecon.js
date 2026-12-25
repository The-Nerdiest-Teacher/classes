const LECON = {
  volet: 'E', rang: 30, outils: 'equilibre',
  titre: ['Le quotient réactionnel', 'The reaction quotient'], court: ['Quotient Q', 'Quotient Q'],
  intro: ['Un mélange n’est pas à l’équilibre. Dans quel sens va-t-il réagir? Une seule fraction donne la réponse.', 'A mixture is not at equilibrium. Which way will it react? A single fraction gives the answer.'],
  codes: 'E1.2, E1.4, E2.3',
  vignette: [2, 2, 'k'],
  couleurs: { p: '#a34a12', r: '#1f55e0' },
  blocs: [
    [['Définir Q', 'Defining Q'], '#ffd9b8', [1]],
    [['Comparer Q et K~c~', 'Comparing Q and K~c~'], '#c9efd9', [2, 3, 4]],
    [['Prédire', 'Predicting'], '#cfe0ff', [5, 6]],
    [['Déranger l’équilibre', 'Disturbing equilibrium'], '#ddd2fb', [7]]
  ],
  scenes: [
    { id: 0, titre: ['Le quotient réactionnel', 'The reaction quotient'], phrases: [
      ['Ce tube contient du N₂O₄ et du NO₂, mais il n’est {pas}pas encore à l’équilibre.', 'This tube contains N₂O₄ and NO₂, but it is {pas}not at equilibrium yet.'],
      ['Dans quel {sens}sens la réaction va-t-elle avancer?', 'Which {sens}way will the reaction go?'],
      ['Un petit calcul le {dit}dit d’avance : le quotient réactionnel.', 'A short calculation {dit}tells us in advance: the reaction quotient.']
    ] },
    { id: 1, titre: ['La même fraction, à tout moment', 'The same fraction, at any moment'], tag: ['quotient Q', 'quotient Q'], phrases: [
      ['Voici K~c~, avec les concentrations à l’{eq}équilibre.', 'Here is K~c~, with the concentrations at {eq}equilibrium.'],
      ['Le [w:quotient réactionnel], {q}Q, est la même fraction, mais avec les concentrations du {moment}moment.', 'The [w:reaction quotient], {q}Q, is the same fraction, but with the concentrations at that {moment}moment.'],
      ['Au départ, sans NO₂, Q vaut {zero}zéro. Puis Q monte et s’arrête à {k}K~c~.', 'At the start, without NO₂, Q is {zero}zero. Then Q rises and stops at {k}K~c~.']
    ],
      ligne: [['Q a la même expression que K~c~, avec les concentrations du moment.', 'Q has the same expression as K~c~, with the concentrations at that moment.'], ['On peut suivre une réaction avec un seul nombre.', 'We can follow a reaction with a single number.']],
      question: { q: ['Un tube contient seulement du NO₂ au départ. Que vaut Q = [NO₂]² ÷ [N₂O₄]?', 'A tube contains only NO₂ at the start. What is Q = [NO₂]² ÷ [N₂O₄]?'], choix: [['zéro', 'zero'], ['égal à K~c~', 'equal to K~c~'], ['immense', 'huge']], bon: 2, oui: ['Oui! On divise par presque rien : Q est immense.', 'Yes! We divide by almost nothing: Q is huge.'], non: [['Pas tout à fait. Quel gaz est en bas de la fraction?', 'Not quite. Which gas is at the bottom of the fraction?'], ['Pas tout à fait. Q est égal à K~c~ seulement à l’équilibre.', 'Not quite. Q equals K~c~ only at equilibrium.'], 0] } },
    { id: 2, titre: ['Q plus petit que K~c~', 'Q smaller than K~c~'], tag: ['Q < K~c~', 'Q < K~c~'], phrases: [
      ['Ce tube contient peu de [p:NO₂]. Calculons Q : on trouve {calc}0,025.', 'This tube contains little [p:NO₂]. Let’s work out Q: we find {calc}0.025.'],
      ['Q est plus {petit}petit que K~c~. Il manque de [p:{manque}produit].', 'Q is {petit}smaller than K~c~. There is not enough [p:{manque}product].'],
      ['La réaction avance donc vers la {droite}droite, et Q monte jusqu’à {k}K~c~.', 'So the reaction goes to the {droite}right, and Q rises up to {k}K~c~.']
    ],
      ligne: [['Il manque de produit. La réaction va vers la droite.', 'There is not enough product. The reaction goes to the right.'], ['On sait que la quantité de produit va augmenter.', 'We know that the amount of product will increase.']],
      predis: { avant: 2, vu: [2, 'k'], q: ['Q est plus petit que K~c~. Que va faire la réaction?', 'Q is smaller than K~c~. What will the reaction do?'], choix: [['rester sur place', 'stay where it is'], ['faire du NO₂', 'make NO₂'], ['faire du N₂O₄', 'make N₂O₄']], bon: 1 },
      question: { q: ['Pourquoi Q augmente-t-il ici?', 'Why does Q increase here?'], choix: [['[NO₂] monte et [N₂O₄] descend', '[NO₂] goes up and [N₂O₄] goes down'], ['K~c~ augmente', 'K~c~ increases'], ['le tube se réchauffe', 'the tube gets warmer']], bon: 0, oui: ['Oui! Le haut de la fraction grandit et le bas diminue.', 'Yes! The top of the fraction grows and the bottom shrinks.'], non: [0, ['Pas tout à fait. La température ne change pas. K~c~ non plus.', 'Not quite. The temperature does not change. Neither does K~c~.'], ['Pas tout à fait. Le tube reste à 100 °C. Regarde les concentrations.', 'Not quite. The tube stays at 100 °C. Look at the concentrations.']] } },
    { id: 3, titre: ['Q plus grand que K~c~', 'Q larger than K~c~'], tag: ['Q > K~c~', 'Q > K~c~'], phrases: [
      ['Celui-ci contient beaucoup de [p:NO₂]. Cette fois, Q vaut {calc}0,45.', 'This one contains a lot of [p:NO₂]. This time, Q is {calc}0.45.'],
      ['Q est plus {grand}grand que K~c~. Il y a trop de [p:{trop}produit].', 'Q is {grand}larger than K~c~. There is too much [p:{trop}product].'],
      ['La réaction va donc vers la {gauche}gauche, et Q descend jusqu’à {k}K~c~.', 'So the reaction goes to the {gauche}left, and Q drops down to {k}K~c~.'],
      ['Même nombre d’atomes, même température : les deux tubes {pareil}finissent pareils.', 'Same number of atoms, same temperature: the two tubes {pareil}end up alike.']
    ],
      ligne: [['Il y a trop de produit. La réaction va vers la gauche.', 'There is too much product. The reaction goes to the left.'], ['On sait que la quantité de produit va diminuer.', 'We know that the amount of product will decrease.']],
      question: { q: ['Q = 12 et K~c~ = 3. Que se passe-t-il ensuite?', 'Q = 12 and K~c~ = 3. What happens next?'], choix: [['K~c~ monte jusqu’à 12', 'K~c~ rises to 12'], ['Q descend jusqu’à 3', 'Q drops to 3'], ['Q et K~c~ se rejoignent à 7,5', 'Q and K~c~ meet at 7.5']], bon: 1, oui: ['Oui! Des produits redeviennent des réactifs.', 'Yes! Products turn back into reactants.'], non: [['Pas tout à fait. Qu’est-ce qui change K~c~? Rien de cela ici.', 'Not quite. What changes K~c~? None of that here.'], 0, ['Pas tout à fait. Un seul des deux nombres peut bouger.', 'Not quite. Only one of the two numbers can move.']] } },
    { id: 4, titre: ['Q égal à K~c~', 'Q equal to K~c~'], tag: ['Q = K~c~', 'Q = K~c~'], phrases: [
      ['Dans ce troisième tube, Q vaut {calc}0,21, exactement comme K~c~.', 'In this third tube, Q is {calc}0.21, exactly like K~c~.'],
      ['Le mélange est déjà à l’{eq}équilibre. Les concentrations ne changent {pas}pas.', 'The mixture is already at {eq}equilibrium. The concentrations do {pas}not change.'],
      ['Les molécules, elles, continuent de {reagir}réagir dans les deux sens.', 'The molecules themselves keep {reagir}reacting both ways.']
    ],
      ligne: [['Le mélange est déjà à l’équilibre.', 'The mixture is already at equilibrium.'], ['On peut vérifier si un système a fini de changer.', 'We can check whether a system has finished changing.']],
      question: { q: ['Comment savoir si un mélange est à l’équilibre?', 'How can we tell whether a mixture is at equilibrium?'], choix: [['ses concentrations sont égales', 'its concentrations are equal'], ['plus aucune molécule ne réagit', 'no molecule reacts any more'], ['Q est égal à K~c~', 'Q equals K~c~']], bon: 2, oui: ['Oui! C’est le test le plus sûr.', 'Yes! That is the surest test.'], non: [['Pas tout à fait. Compare 0,066 et 0,118 mol/L.', 'Not quite. Compare 0.066 and 0.118 mol/L.'], ['Pas tout à fait. Regarde bien les molécules du tube.', 'Not quite. Look closely at the molecules in the tube.'], 0] } },
    { id: 5, titre: ['La flèche de Q vers K~c~', 'The arrow from Q to K~c~'], tag: ['de Q vers K~c~', 'from Q to K~c~'], phrases: [
      ['Plaçons Q et K~c~ sur une même {droite}droite.', 'Let’s place Q and K~c~ on the same {droite}line.'],
      ['La flèche de {q}Q vers K~c~ montre le {sens}sens de la réaction.', 'The arrow from {q}Q to K~c~ shows the {sens}direction of the reaction.'],
      ['Vers la {d}droite, on forme des [p:produits]. Vers la {g}gauche, on reforme des [r:réactifs].', 'To the {d}right, [p:products] form. To the {g}left, [r:reactants] form again.'],
      ['Q se déplace. K~c~ reste {fixe}fixe tant que la température ne change pas.', 'Q moves. K~c~ stays {fixe}put as long as the temperature does not change.']
    ],
      ligne: [['La flèche de Q vers K~c~ a le sens de la réaction.', 'The arrow from Q to K~c~ points the way the reaction goes.'], ['Un petit dessin évite de se tromper de sens.', 'A quick sketch keeps us from getting the direction wrong.']],
      question: { q: ['Q = 5 × 10⁻³ et K~c~ = 2 × 10⁻⁵. Vers où va la réaction?', 'Q = 5 × 10⁻³ and K~c~ = 2 × 10⁻⁵. Which way does the reaction go?'], choix: [['vers la gauche', 'to the left'], ['vers la droite', 'to the right'], ['nulle part', 'nowhere']], bon: 0, oui: ['Oui! 10⁻³ est plus grand que 10⁻⁵ : Q est à droite de K~c~.', 'Yes! 10⁻³ is larger than 10⁻⁵: Q is to the right of K~c~.'], non: [0, ['Pas tout à fait. Compare les exposants : −3 et −5.', 'Not quite. Compare the exponents: −3 and −5.'], ['Pas tout à fait. Les deux nombres sont-ils égaux?', 'Not quite. Are the two numbers equal?']] } },
    { id: 6, titre: ['Un exemple complet', 'A complete example'], tag: ['exemple', 'example'], phrases: [
      ['Dans un ballon de {ballon}2,0 L, à 425 °C, on met ces trois {quantites}quantités.', 'In a {ballon}2.0 L flask at 425 °C, we put these three {quantites}amounts.'],
      ['D’abord, on {divise}divise chaque quantité par le volume.', 'First, we {divise}divide each amount by the volume.'],
      ['Ensuite, on calcule {q}Q, et on trouve {quatre}4,0.', 'Then we work out {q}Q, and we find {quatre}4.0.'],
      ['C’est bien moins que {k}54. Il va donc se former du [p:{hi}HI].', 'That is much less than {k}54. So [p:{hi}HI] will form.']
    ],
      ligne: [['Des moles aux mol/L, puis Q, puis la comparaison.', 'From moles to mol/L, then Q, then the comparison.'], ['Trois étapes suffisent pour prédire le sens.', 'Three steps are enough to predict the direction.']],
      question: { q: ['On part de 0,10 mol/L de H₂, 0,10 mol/L de I₂ et 1,0 mol/L de HI. K~c~ = 54. Que se passe-t-il?', 'We start with 0.10 mol/L of H₂, 0.10 mol/L of I₂ and 1.0 mol/L of HI. K~c~ = 54. What happens?'], choix: [['il se forme du HI', 'HI forms'], ['du HI disparaît', 'HI disappears'], ['rien ne change', 'nothing changes']], bon: 1, oui: ['Oui! Q = 1,0 ÷ 0,010 = 100, plus grand que 54.', 'Yes! Q = 1.0 ÷ 0.010 = 100, larger than 54.'], non: [['Pas tout à fait. Calcule 1,0² ÷ (0,10 × 0,10).', 'Not quite. Work out 1.0² ÷ (0.10 × 0.10).'], 0, ['Pas tout à fait. Compare 100 et 54.', 'Not quite. Compare 100 and 54.']] } },
    { id: 7, titre: ['Quand on dérange l’équilibre', 'When equilibrium is disturbed'], tag: ['Q saute, puis revient', 'Q jumps, then returns'], phrases: [
      ['Ce tube est à l’équilibre : Q et K~c~ sont {egaux}égaux.', 'This tube is at equilibrium: Q and K~c~ are {egaux}equal.'],
      ['On ajoute d’un coup du [p:{ajout}NO₂]. Q {saute}saute au-dessus de K~c~.', 'We suddenly add some [p:{ajout}NO₂]. Q {saute}jumps above K~c~.'],
      ['La réaction va vers la gauche, et Q {descend}redescend. Un nouvel {neuf}équilibre s’installe.', 'The reaction goes to the left, and Q comes {descend}back down. A new {neuf}equilibrium sets in.']
    ],
      ligne: [['Un ajout change Q. La réaction ramène Q à K~c~.', 'An addition changes Q. The reaction brings Q back to K~c~.'], ['C’est la raison derrière le principe de Le Chatelier.', 'This is the reason behind Le Chatelier’s principle.']],
      question: { q: ['On ajoute plutôt du N₂O₄ à l’équilibre. Que fait Q au moment de l’ajout?', 'We add N₂O₄ at equilibrium instead. What does Q do at that moment?'], choix: [['il descend sous K~c~', 'it drops below K~c~'], ['il monte au-dessus de K~c~', 'it rises above K~c~'], ['il ne change pas', 'it does not change']], bon: 0, oui: ['Oui! Le bas de la fraction grandit. La réaction ira vers la droite.', 'Yes! The bottom of the fraction grows. The reaction will go to the right.'], non: [0, ['Pas tout à fait. N₂O₄ est-il en haut ou en bas?', 'Not quite. Is N₂O₄ on top or at the bottom?'], ['Pas tout à fait. Une des concentrations vient de changer.', 'Not quite. One of the concentrations has just changed.']] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['Q plus {petit}petit que K~c~ : la réaction va vers les [p:produits].', 'Q {petit}smaller than K~c~: the reaction goes toward the [p:products].'],
      ['Q plus {grand}grand que K~c~ : elle va vers les [r:réactifs]. Q {egal}égal à K~c~ : c’est l’équilibre.', 'Q {grand}larger than K~c~: it goes toward the [r:reactants]. Q {egal}equal to K~c~: this is equilibrium.']
    ] }
  ],
  buts: [
    ['écrire Q et le distinguer de K~c~', 'write Q and tell it apart from K~c~', 1],
    ['prédire le sens d’une réaction en comparant Q et K~c~', 'predict the direction of a reaction by comparing Q and K~c~', 5],
    ['reconnaître un mélange à l’équilibre', 'recognize a mixture at equilibrium', 4],
    ['calculer Q à partir de moles et d’un volume', 'calculate Q from moles and a volume', 6],
    ['expliquer avec Q ce qui suit un ajout', 'use Q to explain what follows an addition', 7]
  ],
  comprendre: [
    { id: 'tableau', titre: ['Q et K~c~ côte à côte', 'Q and K~c~ side by side'], html: [
      '<div class="defile"><table><thead><tr><th>Comparaison</th><th>Ce que cela veut dire</th><th>Sens</th><th>Ce qui augmente</th></tr></thead><tbody><tr><th>Q &lt; K~c~</th><td>il manque de produits</td><td>vers la droite</td><td>les produits</td></tr><tr><th>Q = K~c~</th><td>le système est à l’équilibre</td><td>aucun changement visible</td><td>rien</td></tr><tr><th>Q &gt; K~c~</th><td>il y a trop de produits</td><td>vers la gauche</td><td>les réactifs</td></tr></tbody></table></div>',
      '<div class="defile"><table><thead><tr><th>Comparison</th><th>What it means</th><th>Direction</th><th>What increases</th></tr></thead><tbody><tr><th>Q &lt; K~c~</th><td>not enough products</td><td>to the right</td><td>the products</td></tr><tr><th>Q = K~c~</th><td>the system is at equilibrium</td><td>no visible change</td><td>nothing</td></tr><tr><th>Q &gt; K~c~</th><td>too much product</td><td>to the left</td><td>the reactants</td></tr></tbody></table></div>'] },
    { id: 'methode', titre: ['La méthode en quatre étapes', 'The method in four steps'], html: [
      '<ol><li>Écris l’expression de K~c~ à partir de l’équation.</li><li>Change les moles en mol/L si un volume est donné.</li><li>Mets ces concentrations dans la fraction : tu obtiens Q.</li><li>Compare Q et K~c~, puis trace la flèche de Q vers K~c~.</li></ol>',
      '<ol><li>Write the K~c~ expression from the equation.</li><li>Change moles into mol/L if a volume is given.</li><li>Put these concentrations in the fraction: you get Q.</li><li>Compare Q and K~c~, then draw the arrow from Q to K~c~.</li></ol>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Comparer les concentrations entre elles.</b> C’est Q qu’il faut comparer à K~c~.</li><li><b>Croire que K~c~ s’ajuste.</b> Seul Q bouge pendant la réaction.</li><li><b>Se tromper avec les exposants négatifs.</b> 10⁻³ est plus grand que 10⁻⁵.</li><li><b>Garder des moles.</b> Quand le volume ne s’annule pas dans la fraction, le résultat est faux.</li></ul>',
      '<ul><li><b>Comparing the concentrations with each other.</b> It is Q that must be compared to K~c~.</li><li><b>Thinking that K~c~ adjusts.</b> Only Q moves during the reaction.</li><li><b>Mixing up negative exponents.</b> 10⁻³ is larger than 10⁻⁵.</li><li><b>Keeping moles.</b> When the volume does not cancel out in the fraction, the result is wrong.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'sens', titre: ['Prédis, puis laisse réagir', 'Predict, then let it react'], texte: ['Choisis les concentrations de départ. Prédis le sens, puis lance la réaction pour vérifier.', 'Choose the starting concentrations. Predict the direction, then start the reaction to check.'] },
    { type: 'perso', id: 'derange', titre: ['Dérange l’équilibre', 'Disturb the equilibrium'], texte: ['Ajoute ou retire un gaz, et suis Q sur le graphique. Essaie de le faire passer sous K~c~, puis au-dessus.', 'Add or remove a gas, and follow Q on the graph. Try to make it go below K~c~, then above.'] },
    { type: 'calcul', titre: ['Calcule Q', 'Calculate Q'], texte: ['Compare ensuite ta réponse à K~c~ pour trouver le sens.', 'Then compare your answer to K~c~ to find the direction.'], items: [
      { q: ['N₂O₄ ⇌ 2 NO₂. [N₂O₄] = 0,020 mol/L et [NO₂] = 0,060 mol/L. Que vaut Q?', 'N₂O₄ ⇌ 2 NO₂. [N₂O₄] = 0.020 mol/L and [NO₂] = 0.060 mol/L. What is Q?'], rep: .18, tol: .03, unite: ['', ''], explique: ['0,060² ÷ 0,020 = 0,18. Comme K~c~ = 0,21 à 100 °C, il se forme encore un peu de NO₂.', '0.060² ÷ 0.020 = 0.18. Since K~c~ = 0.21 at 100 °C, a little more NO₂ forms.'] },
      { q: ['N₂ + 3 H₂ ⇌ 2 NH₃. [N₂] = 0,10, [H₂] = 0,20 et [NH₃] = 0,020 mol/L. Que vaut Q?', 'N₂ + 3 H₂ ⇌ 2 NH₃. [N₂] = 0.10, [H₂] = 0.20 and [NH₃] = 0.020 mol/L. What is Q?'], rep: .5, tol: .03, unite: ['', ''], explique: ['0,020² ÷ (0,10 × 0,20³) = 0,00040 ÷ 0,00080 = 0,50. Vers 500 °C, K~c~ vaut environ 0,1 : la réaction va vers la gauche.', '0.020² ÷ (0.10 × 0.20³) = 0.00040 ÷ 0.00080 = 0.50. Near 500 °C, K~c~ is about 0.1: the reaction goes to the left.'] },
      { q: ['PCl₅ ⇌ PCl₃ + Cl₂. Un ballon de 5,0 L contient 0,50 mol de PCl₅, 0,25 mol de PCl₃ et 0,25 mol de Cl₂. Que vaut Q?', 'PCl₅ ⇌ PCl₃ + Cl₂. A 5.0 L flask contains 0.50 mol of PCl₅, 0.25 mol of PCl₃ and 0.25 mol of Cl₂. What is Q?'], rep: .025, tol: .03, unite: ['', ''], explique: ['On divise par 5,0 L : 0,10, 0,050 et 0,050 mol/L. Puis 0,050 × 0,050 ÷ 0,10 = 0,025.', 'Divide by 5.0 L: 0.10, 0.050 and 0.050 mol/L. Then 0.050 × 0.050 ÷ 0.10 = 0.025.'] }] },
    { type: 'trier', titre: ['Vers la droite ou vers la gauche?', 'To the right or to the left?'], texte: ['Pense à la flèche de Q vers K~c~.', 'Think of the arrow from Q to K~c~.'], boites: [['vers la droite', 'to the right'], ['vers la gauche', 'to the left']], items: [
      [['Q = 0,5 et K~c~ = 20', 'Q = 0.5 and K~c~ = 20'], 0, ['Q est plus petit que K~c~.', 'Q is smaller than K~c~.']],
      [['Q = 3 × 10⁻⁴ et K~c~ = 3 × 10⁻⁶', 'Q = 3 × 10⁻⁴ and K~c~ = 3 × 10⁻⁶'], 1, ['10⁻⁴ est cent fois plus grand que 10⁻⁶.', '10⁻⁴ is a hundred times larger than 10⁻⁶.']],
      [['Le ballon contient seulement des réactifs.', 'The flask contains only reactants.'], 0, ['Q = 0 : toujours plus petit que K~c~.', 'Q = 0: always smaller than K~c~.']],
      [['Le ballon contient seulement des produits.', 'The flask contains only products.'], 1, ['Q est immense : toujours plus grand que K~c~.', 'Q is huge: always larger than K~c~.']],
      [['On retire un produit d’un mélange à l’équilibre.', 'A product is removed from a mixture at equilibrium.'], 0, ['Le haut de la fraction diminue, donc Q aussi.', 'The top of the fraction shrinks, and so does Q.']]] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['Q peut prendre n’importe quelle valeur positive.', 'Q can take any positive value.'], true, ['Elle dépend de ce qu’on met dans le ballon.', 'It depends on what we put in the flask.']],
      [['Quand Q < K~c~, il n’y a plus de réaction inverse.', 'When Q < K~c~, there is no reverse reaction any more.'], false, ['Les deux sens fonctionnent, mais la réaction directe est plus rapide.', 'Both directions run, but the forward one is faster.']],
      [['Si on double la concentration de tous les gaz dans N₂O₄ ⇌ 2 NO₂, Q double.', 'If we double the concentration of all the gases in N₂O₄ ⇌ 2 NO₂, Q doubles.'], true, ['(2x)² ÷ (2y) = 2 x² ÷ y.', '(2x)² ÷ (2y) = 2 x² ÷ y.']],
      [['On peut calculer Q seulement à l’équilibre.', 'Q can only be calculated at equilibrium.'], false, ['On le calcule à tout moment. À l’équilibre, il est égal à K~c~.', 'It can be calculated at any time. At equilibrium, it equals K~c~.']]] },
    { type: 'ecrit', titre: ['Explique avec tes mots', 'Explain in your own words'], items: [
      [['Quelqu’un dit : « Il y a plus de réactifs que de produits, alors la réaction va vers la droite. » Que réponds-tu?', 'Someone says: “There are more reactants than products, so the reaction goes to the right.” What do you answer?'], ['Comparer les quantités ne suffit pas. Il faut calculer Q et le comparer à K~c~. Si K~c~ est très petite, la réaction peut aller vers la gauche même avec beaucoup de réactifs.', 'Comparing amounts is not enough. We must calculate Q and compare it to K~c~. If K~c~ is very small, the reaction can go to the left even with plenty of reactants.']],
      [['Pourquoi Q revient-il toujours à la même valeur après un ajout?', 'Why does Q always return to the same value after an addition?'], ['La réaction avance dans un sens jusqu’à ce que les deux vitesses soient égales. À ce moment, Q est égal à K~c~, et K~c~ ne dépend que de la température.', 'The reaction goes one way until both rates are equal. At that point, Q equals K~c~, and K~c~ depends only on temperature.']]] }
  ],
  quiz: [
    { q: ['Quelle est la différence entre Q et K~c~?', 'What is the difference between Q and K~c~?'], choix: [['la fraction est inversée', 'the fraction is flipped'], ['Q utilise les concentrations du moment', 'Q uses the concentrations at that moment'], ['Q utilise des moles', 'Q uses moles']], bon: 1, oui: ['Oui. La fraction est la même.', 'Yes. The fraction is the same.'], non: ['La fraction est la même, mais Q utilise les concentrations du moment.', 'The fraction is the same, but Q uses the concentrations at that moment.'], voir: 1 },
    { q: ['Q = 0,8 et K~c~ = 0,2. Que se passe-t-il?', 'Q = 0.8 and K~c~ = 0.2. What happens?'], choix: [['la réaction va vers la gauche', 'the reaction goes to the left'], ['la réaction va vers la droite', 'the reaction goes to the right'], ['le système est à l’équilibre', 'the system is at equilibrium']], bon: 0, oui: ['Oui. Il y a trop de produit.', 'Yes. There is too much product.'], non: ['Q est plus grand que K~c~ : vers la gauche.', 'Q is larger than K~c~: to the left.'], voir: 3 },
    { q: ['Un ballon contient seulement des réactifs. Que vaut Q?', 'A flask contains only reactants. What is Q?'], choix: [['1', '1'], ['K~c~', 'K~c~'], ['0', '0']], bon: 2, oui: ['Oui. Le haut de la fraction est nul.', 'Yes. The top of the fraction is zero.'], non: ['Q = 0 : sans produit, le haut de la fraction est nul.', 'Q = 0: without product, the top of the fraction is zero.'], voir: 1 },
    { q: ['Q est plus petit que K~c~. Quelle réaction est la plus rapide?', 'Q is smaller than K~c~. Which reaction is faster?'], choix: [['la directe', 'the forward one'], ['l’inverse', 'the reverse one'], ['aucune, elles sont égales', 'neither, they are equal']], bon: 0, oui: ['Oui. Il se forme plus de produit qu’il n’en disparaît.', 'Yes. More product forms than disappears.'], non: ['La directe : il se forme du produit.', 'The forward one: product forms.'], voir: 2 },
    { q: ['Que fait Q quand la réaction va vers la gauche?', 'What does Q do when the reaction goes to the left?'], choix: [['il augmente', 'it increases'], ['il ne change pas', 'it does not change'], ['il diminue', 'it decreases']], bon: 2, oui: ['Oui. Le haut de la fraction diminue et le bas augmente.', 'Yes. The top of the fraction decreases and the bottom increases.'], non: ['Il diminue, jusqu’à K~c~.', 'It decreases, down to K~c~.'], voir: 3 },
    { q: ['[A] = 0,10 et [B] = 0,20 mol/L pour A ⇌ 2 B. K~c~ = 0,40. Que dire du mélange?', '[A] = 0.10 and [B] = 0.20 mol/L for A ⇌ 2 B. K~c~ = 0.40. What about this mixture?'], choix: [['il fera plus de B', 'it will make more B'], ['il est à l’équilibre', 'it is at equilibrium'], ['il fera plus de A', 'it will make more A']], bon: 1, oui: ['Oui. 0,20² ÷ 0,10 = 0,40.', 'Yes. 0.20² ÷ 0.10 = 0.40.'], non: ['Q = 0,20² ÷ 0,10 = 0,40, égal à K~c~.', 'Q = 0.20² ÷ 0.10 = 0.40, equal to K~c~.'], voir: 4 },
    { q: ['On ajoute un réactif à un mélange à l’équilibre. Que fait Q?', 'A reactant is added to a mixture at equilibrium. What does Q do?'], choix: [['il monte, puis revient', 'it rises, then returns'], ['il reste égal à K~c~', 'it stays equal to K~c~'], ['il descend, puis revient', 'it drops, then returns']], bon: 2, oui: ['Oui. Le bas de la fraction a grandi.', 'Yes. The bottom of the fraction has grown.'], non: ['Il descend, puis remonte jusqu’à K~c~.', 'It drops, then climbs back to K~c~.'], voir: 7 },
    { q: ['Laquelle de ces comparaisons est juste?', 'Which of these comparisons is right?'], choix: [['2 × 10⁻⁵ > 1 × 10⁻⁴', '2 × 10⁻⁵ > 1 × 10⁻⁴'], ['1 × 10⁻⁴ > 2 × 10⁻⁵', '1 × 10⁻⁴ > 2 × 10⁻⁵'], ['10⁻⁵ et 10⁻⁴ sont négatifs', '10⁻⁵ and 10⁻⁴ are negative']], bon: 1, oui: ['Oui. L’exposant −4 est plus grand que −5.', 'Yes. The exponent −4 is larger than −5.'], non: ['1 × 10⁻⁴ est cinq fois plus grand que 2 × 10⁻⁵.', '1 × 10⁻⁴ is five times larger than 2 × 10⁻⁵.'], voir: 5 }
  ],
  loin: [
    { id: 'pile', titre: ['Une pile à plat est à l’équilibre', 'A dead battery is at equilibrium'], html: [
      '<p>Dans une pile neuve, Q est très loin de K. La réaction avance et pousse des électrons dans le circuit. Peu à peu, les réactifs s’épuisent, les produits s’accumulent, et Q se rapproche de K. Quand Q rejoint K, la tension tombe à zéro volt : plus rien ne pousse les électrons. Recharger une pile, c’est éloigner Q de K avec de l’énergie électrique.</p>',
      '<p>In a new battery, Q is very far from K. The reaction moves forward and pushes electrons through the circuit. Little by little, the reactants run out, the products build up, and Q gets closer to K. When Q reaches K, the voltage falls to zero: nothing pushes the electrons any more. Recharging a battery means moving Q away from K with electrical energy.</p>'] },
    { id: 'vivant', titre: ['Une cellule vivante évite l’équilibre', 'A living cell avoids equilibrium'], html: [
      '<p>Une cellule vivante reçoit sans cesse des nutriments et rejette des déchets. Les produits d’une réaction servent de réactifs à la suivante, alors Q n’a pas le temps de rejoindre K. Tant que Q reste loin de K, la réaction peut faire un travail utile. Une cellule où toutes les réactions auraient atteint l’équilibre serait une cellule morte.</p>',
      '<p>A living cell constantly takes in nutrients and gets rid of waste. The products of one reaction are the reactants of the next, so Q has no time to reach K. As long as Q stays far from K, the reaction can do useful work. A cell in which every reaction had reached equilibrium would be a dead cell.</p>'] }
  ],
  sources: [
    ['OpenStax, Chemistry 2e, 13.2 Equilibrium Constants', 'https://openstax.org/books/chemistry-2e/pages/13-2-equilibrium-constants'],
    ['OpenStax, Chemistry 2e, 13.3 Shifting Equilibria', 'https://openstax.org/books/chemistry-2e/pages/13-3-shifting-equilibria-le-chateliers-principle'],
    ['OpenStax, Chemistry 2e, 17.4 Potential, Free Energy, and Equilibrium', 'https://openstax.org/books/chemistry-2e/pages/17-4-potential-free-energy-and-equilibrium'],
    ['OpenStax, Biology 2e, 6.2 Potential, Kinetic, Free, and Activation Energy', 'https://openstax.org/books/biology-2e/pages/6-2-potential-kinetic-free-and-activation-energy']
  ],
  dire: { fr: { 'Le Chatelier': 'Le Châtelier' }, en: { 'Le Chatelier': 'luh shah tuh lyay' } }
};
