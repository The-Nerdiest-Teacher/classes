const LECON = {
  volet: 'E', rang: 20, outils: 'equilibre',
  titre: ['La constante d’équilibre', 'The equilibrium constant'], court: ['Constante K~c~', 'Constant K~c~'],
  intro: ['Trois mélanges différents, un seul et même nombre. Voici comment le trouver, l’écrire et le lire.', 'Three different mixtures, one and the same number. Here is how to find it, write it and read it.'],
  codes: 'E1.2, E1.4, E2.3',
  vignette: [1, 3, 'nombre'],
  couleurs: { p: '#a34a12', r: '#1f55e0' },
  blocs: [
    [['Trouver K~c~', 'Finding K~c~'], '#ffd9b8', [1, 2]],
    [['Lire et calculer', 'Reading and calculating'], '#c9efd9', [3, 4]],
    [['Les cas à part', 'Special cases'], '#ddd2fb', [5, 6]],
    [['Ce qui change K~c~', 'What changes K~c~'], '#cfe0ff', [7]]
  ],
  scenes: [
    { id: 0, titre: ['La constante d’équilibre', 'The equilibrium constant'], phrases: [
      ['Voici {trois}trois tubes à 100 °C. Chacun contient du N₂O₄ et du NO₂ à l’équilibre.', 'Here are {trois}three tubes at 100 °C. Each one contains N₂O₄ and NO₂ at equilibrium.'],
      ['Leurs couleurs sont {diff}différentes, et leurs concentrations aussi.', 'Their colours are {diff}different, and so are their concentrations.'],
      ['Pourtant, un même {nombre}nombre se cache dans les trois.', 'Yet the same {nombre}number is hidden in all three.']
    ] },
    { id: 1, titre: ['Trois essais, un nombre', 'Three trials, one number'], tag: ['un nombre constant', 'a constant number'], phrases: [
      ['On mesure les {conc}concentrations à l’équilibre dans les trois tubes.', 'We measure the {conc}concentrations at equilibrium in the three tubes.'],
      ['Divisons [p:NO₂] par [r:N₂O₄]. Le {rapport}rapport change d’un tube à l’autre.', 'Let’s divide [p:NO₂] by [r:N₂O₄]. The {rapport}ratio changes from one tube to the next.'],
      ['Essayons avec le {carre}carré de la concentration de NO₂.', 'Let’s try with the {carre}square of the NO₂ concentration.'],
      ['Cette fois, on trouve 0,21 {nombre}partout. C’est la [w:{const}constante d’équilibre], K~c~.', 'This time, we find 0.21 {nombre}everywhere. This is the [w:{const}equilibrium constant], K~c~.']
    ],
      ligne: [['[NO₂]² ÷ [N₂O₄] donne toujours 0,21 à 100 °C.', '[NO₂]² ÷ [N₂O₄] always gives 0.21 at 100 °C.'], ['Un seul nombre décrit tous les équilibres d’une réaction.', 'A single number describes every equilibrium of a reaction.']],
      question: { q: ['Un quatrième tube à 100 °C contient 0,10 mol/L de NO₂ à l’équilibre. Que vaut [N₂O₄]?', 'A fourth tube at 100 °C contains 0.10 mol/L of NO₂ at equilibrium. What is [N₂O₄]?'], choix: [['0,10 mol/L', '0.10 mol/L'], ['environ 0,048 mol/L', 'about 0.048 mol/L'], ['environ 0,48 mol/L', 'about 0.48 mol/L']], bon: 1, oui: ['Oui! 0,10² ÷ 0,21 = 0,048.', 'Yes! 0.10² ÷ 0.21 = 0.048.'], non: [['Pas tout à fait. Calcule 0,10² ÷ 0,10. Trouves-tu 0,21?', 'Not quite. Work out 0.10² ÷ 0.10. Do you get 0.21?'], 0, ['Pas tout à fait. Vérifie : 0,10² ÷ 0,48 donne 0,021.', 'Not quite. Check: 0.10² ÷ 0.48 gives 0.021.']] } },
    { id: 2, titre: ['La règle', 'The rule'], tag: ['loi d’action de masse', 'law of mass action'], phrases: [
      ['Prenons la synthèse de l’{nh3}ammoniac. Les [p:{prod}produits] vont en haut, les [r:{reac}réactifs] en bas.', 'Take the synthesis of {nh3}ammonia. The [p:{prod}products] go on top, the [r:{reac}reactants] below.'],
      ['Chaque {coef}coefficient de l’équation devient un {exp}exposant.', 'Each {coef}coefficient in the equation becomes an {exp}exponent.'],
      ['On {multiplie}multiplie les concentrations. On ne les additionne jamais.', 'We {multiplie}multiply the concentrations. We never add them.'],
      ['Cette règle s’appelle la [w:{loi}loi d’action de masse].', 'This rule is called the [w:{loi}law of mass action].']
    ],
      ligne: [['Produits en haut, réactifs en bas, coefficients en exposants.', 'Products on top, reactants below, coefficients as exponents.'], ['On peut écrire K~c~ pour toute équation équilibrée.', 'We can write K~c~ for any balanced equation.']],
      predis: { avant: 1, vu: [1, 'exp'], q: ['Où ira le 3 de 3 H₂?', 'Where will the 3 of 3 H₂ go?'], choix: [['devant la fraction', 'in front of the fraction'], ['nulle part', 'nowhere'], ['en exposant de [H₂]', 'as the exponent of [H₂]']], bon: 2 },
      question: { q: ['Quelle est l’expression de K~c~ pour 2 SO₂ + O₂ ⇌ 2 SO₃?', 'What is the K~c~ expression for 2 SO₂ + O₂ ⇌ 2 SO₃?'], choix: [['[SO₃]² ÷ ([SO₂]² [O₂])', '[SO₃]² ÷ ([SO₂]² [O₂])'], ['[SO₂]² [O₂] ÷ [SO₃]²', '[SO₂]² [O₂] ÷ [SO₃]²'], ['2 [SO₃] ÷ (2 [SO₂] + [O₂])', '2 [SO₃] ÷ (2 [SO₂] + [O₂])']], bon: 0, oui: ['Oui! Le produit est en haut et les 2 sont en exposants.', 'Yes! The product is on top and the 2s are exponents.'], non: [0, ['Pas tout à fait. Où vont les produits?', 'Not quite. Where do the products go?'], ['Pas tout à fait. Où vont les coefficients? Et le signe +?', 'Not quite. Where do the coefficients go? And the + sign?']] } },
    { id: 3, titre: ['Grande ou petite constante', 'Large or small constant'], tag: ['grande ou petite', 'large or small'], phrases: [
      ['Quand K~c~ est {grand}grande, il y a surtout des [p:{prod}produits]. Pour H₂ et I₂, à 425 °C, elle vaut 54.', 'When K~c~ is {grand}large, there are mostly [p:{prod}products]. For H₂ and I₂ at 425 °C, it is 54.'],
      ['Quand K~c~ est {petit}petite, il reste surtout des [r:{reac}réactifs]. Pour l’azote et l’oxygène, même à 2 000 °C, elle vaut 0,0004.', 'When K~c~ is {petit}small, mostly [r:{reac}reactants] remain. For nitrogen and oxygen, even at 2,000 °C, it is 0.0004.'],
      ['Mais K~c~ ne dit {rien}rien de la vitesse. Une réaction très favorable peut prendre des {siecles}siècles.', 'But K~c~ says {rien}nothing about the rate. A very favourable reaction can take {siecles}centuries.']
    ],
      ligne: [['K~c~ > 1 : surtout des produits. K~c~ < 1 : surtout des réactifs.', 'K~c~ > 1: mostly products. K~c~ < 1: mostly reactants.'], ['On sait d’un coup d’œil jusqu’où va la réaction.', 'We see at a glance how far the reaction goes.']],
      question: { q: ['Une réaction a une K~c~ de 10²⁰, mais rien ne se passe pendant des jours. Est-ce possible?', 'A reaction has a K~c~ of 10²⁰, but nothing happens for days. Is that possible?'], choix: [['non, une grande K~c~ veut dire une réaction rapide', 'no, a large K~c~ means a fast reaction'], ['non, la mesure est fausse', 'no, the measurement is wrong'], ['oui, elle peut être très lente', 'yes, it can be very slow']], bon: 2, oui: ['Oui! K~c~ dit où la réaction s’arrête, pas quand.', 'Yes! K~c~ tells where the reaction stops, not when.'], non: [['Pas tout à fait. K~c~ compare des concentrations. Y vois-tu du temps?', 'Not quite. K~c~ compares concentrations. Do you see any time in it?'], ['Pas tout à fait. Pense à du dihydrogène et du dioxygène mélangés à froid.', 'Not quite. Think of hydrogen and oxygen mixed cold.'], 0] } },
    { id: 4, titre: ['Calculer K~c~', 'Calculating K~c~'], tag: ['calcul', 'calculation'], phrases: [
      ['À l’équilibre, on mesure ces trois {conc}concentrations.', 'At equilibrium, we measure these three {conc}concentrations.'],
      ['On écrit l’{expr}expression, puis on {remplace}remplace chaque crochet par sa valeur.', 'We write the {expr}expression, then {remplace}replace each bracket with its value.'],
      ['Le carré d’abord, la division ensuite. K~c~ vaut {result}54, et on l’écrit sans {unite}unité.', 'The square first, then the division. K~c~ is {result}54, and we write it without {unite}units.']
    ],
      ligne: [['On remplace les crochets par les concentrations à l’équilibre.', 'We replace the brackets with the equilibrium concentrations.'], ['On obtient un nombre sans unité.', 'We get a number without units.']],
      question: { q: ['Quelles concentrations met-on dans K~c~?', 'Which concentrations go into K~c~?'], choix: [['celles du départ', 'the starting ones'], ['celles de l’équilibre', 'the equilibrium ones'], ['la moyenne des deux', 'the average of the two']], bon: 1, oui: ['Oui! K~c~ décrit seulement l’équilibre.', 'Yes! K~c~ only describes equilibrium.'], non: [['Pas tout à fait. Au départ, il n’y a parfois aucun produit. Que donnerait la fraction?', 'Not quite. At the start, there may be no product at all. What would the fraction give?'], 0, ['Pas tout à fait. De quel moment parle la constante d’équilibre?', 'Not quite. Which moment is the equilibrium constant about?']] } },
    { id: 5, titre: ['Les solides et les liquides purs', 'Pure solids and liquids'], tag: ['on ne les écrit pas', 'left out'], phrases: [
      ['On chauffe du {caco3}calcaire dans un four fermé. Il donne un autre solide et du {co2}CO₂.', '{caco3}Limestone is heated in a closed oven. It gives another solid and {co2}CO₂.'],
      ['Ajoutons du {solide}calcaire. La pression du CO₂ ne change {pas}pas.', 'Let’s add more {solide}limestone. The CO₂ pressure does {pas}not change.'],
      ['Un solide pur a toujours la même {conc}concentration. On ne l’{ecrit}écrit donc pas dans K~c~.', 'A pure solid always has the same {conc}concentration. So we do not {ecrit}write it in K~c~.']
    ],
      ligne: [['Un solide ou un liquide pur a une concentration fixe.', 'A pure solid or liquid has a fixed concentration.'], ['Ici, K~c~ = [CO₂], tout simplement.', 'Here, K~c~ = [CO₂], and that is all.']],
      predis: { avant: 1, vu: [1, 'pas'], q: ['On ajoute du calcaire dans le four. Que fera la quantité de CO₂?', 'Limestone is added to the oven. What will the amount of CO₂ do?'], choix: [['elle restera la même', 'it will stay the same'], ['elle augmentera', 'it will increase'], ['elle diminuera', 'it will decrease']], bon: 0 },
      question: { q: ['Quelle est l’expression de K~c~ pour C(s) + H₂O(g) ⇌ CO(g) + H₂(g)?', 'What is the K~c~ expression for C(s) + H₂O(g) ⇌ CO(g) + H₂(g)?'], choix: [['[CO] [H₂] ÷ ([C] [H₂O])', '[CO] [H₂] ÷ ([C] [H₂O])'], ['[CO] [H₂] ÷ [H₂O]', '[CO] [H₂] ÷ [H₂O]'], ['[CO] [H₂]', '[CO] [H₂]']], bon: 1, oui: ['Oui! Le carbone est solide. L’eau est un gaz, alors on l’écrit.', 'Yes! Carbon is a solid. Water is a gas, so we write it.'], non: [['Pas tout à fait. Regarde l’état du carbone.', 'Not quite. Look at the state of carbon.'], 0, ['Pas tout à fait. Ici, l’eau est un gaz. Sa concentration peut changer.', 'Not quite. Here, water is a gas. Its concentration can change.']] } },
    { id: 6, titre: ['Écrire la réaction à l’envers', 'Writing the reaction backwards'], tag: ['équation inversée', 'reversed equation'], phrases: [
      ['Écrivons la même réaction dans l’{envers}autre sens.', 'Let’s write the same reaction the {envers}other way around.'],
      ['Produits et réactifs échangent leurs places : la fraction se {retourne}retourne.', 'Products and reactants trade places: the fraction {retourne}flips.'],
      ['La nouvelle constante est l’{inverse}inverse de l’ancienne : 1 divisé par 0,21, soit {val}4,7.', 'The new constant is the {inverse}inverse of the old one: 1 divided by 0.21, or {val}4.7.']
    ],
      ligne: [['La fraction se retourne avec l’équation.', 'The fraction flips along with the equation.'], ['K~c~ va toujours avec une équation précise.', 'K~c~ always goes with one specific equation.']],
      question: { q: ['À 425 °C, H₂ + I₂ ⇌ 2 HI a une K~c~ de 54. Que vaut K~c~ pour 2 HI ⇌ H₂ + I₂?', 'At 425 °C, H₂ + I₂ ⇌ 2 HI has a K~c~ of 54. What is K~c~ for 2 HI ⇌ H₂ + I₂?'], choix: [['−54', '−54'], ['54', '54'], ['0,019', '0.019']], bon: 2, oui: ['Oui! 1 ÷ 54 = 0,019.', 'Yes! 1 ÷ 54 = 0.019.'], non: [['Pas tout à fait. Une constante d’équilibre n’est jamais négative.', 'Not quite. An equilibrium constant is never negative.'], ['Pas tout à fait. La fraction s’est retournée.', 'Not quite. The fraction has flipped.'], 0] } },
    { id: 7, titre: ['Seule la température change K~c~', 'Only temperature changes K~c~'], tag: ['température', 'temperature'], phrases: [
      ['Plongeons le même tube dans l’{froid}eau à 25 °C, puis dans l’{chaud}eau bouillante.', 'Let’s put the same tube in {froid}water at 25 °C, then in {chaud}boiling water.'],
      ['Le tube devient plus [p:{brun}brun]. K~c~ passe d’environ 0,005 à {k}0,21.', 'The tube turns [p:{brun}browner]. K~c~ goes from about 0.005 to {k}0.21.'],
      ['Ni la concentration, ni la pression, ni un {cata}catalyseur ne changent K~c~. Seule la {temp}température le fait.', 'Neither concentration, nor pressure, nor a {cata}catalyst changes K~c~. Only {temp}temperature does.']
    ],
      ligne: [['Une autre température donne une autre K~c~.', 'Another temperature gives another K~c~.'], ['On note toujours la température avec K~c~.', 'We always give the temperature along with K~c~.']],
      question: { q: ['Que faut-il faire pour changer K~c~?', 'What must we do to change K~c~?'], choix: [['chauffer ou refroidir', 'heat or cool'], ['ajouter un catalyseur', 'add a catalyst'], ['ajouter du réactif', 'add reactant']], bon: 0, oui: ['Oui! Rien d’autre ne la change.', 'Yes! Nothing else changes it.'], non: [0, ['Pas tout à fait. Il change la vitesse. Où s’arrête la réaction?', 'Not quite. It changes the rate. Where does the reaction stop?'], ['Pas tout à fait. Rappelle-toi les trois tubes du début.', 'Not quite. Remember the three tubes at the beginning.']] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['K~c~, ce sont les [p:{haut}produits] divisés par les [r:{bas}réactifs], avec les coefficients en exposants.', 'K~c~ is the [p:{haut}products] divided by the [r:{bas}reactants], with the coefficients as exponents.'],
      ['{un}Une réaction, une {temp}température, un seul {nombre}nombre.', '{un}One reaction, one {temp}temperature, one single {nombre}number.']
    ] }
  ],
  buts: [
    ['reconnaître ce qui reste constant à l’équilibre', 'recognize what stays constant at equilibrium', 1],
    ['écrire l’expression de K~c~ à partir de l’équation', 'write the K~c~ expression from the equation', 2],
    ['interpréter une grande ou une petite K~c~', 'interpret a large or a small K~c~', 3],
    ['calculer K~c~ avec des concentrations à l’équilibre', 'calculate K~c~ from equilibrium concentrations', 4],
    ['laisser de côté les solides et les liquides purs', 'leave out pure solids and liquids', 5],
    ['trouver K~c~ de la réaction inverse', 'find K~c~ for the reverse reaction', 6],
    ['dire ce qui change K~c~ et ce qui ne la change pas', 'say what changes K~c~ and what does not', 7]
  ],
  comprendre: [
    { id: 'constantes', titre: ['La même règle, plusieurs noms', 'The same rule, several names'], html: [
      '<p>Toutes ces constantes sont des K~éq~. Seul le nom change, selon la réaction.</p><div class="defile"><table><thead><tr><th>Constante</th><th>Pour</th><th>Exemple</th><th>Expression</th></tr></thead><tbody><tr><th>K~c~</th><td>une réaction, avec des mol/L</td><td>N₂O₄ ⇌ 2 NO₂</td><td>[NO₂]² ÷ [N₂O₄]</td></tr><tr><th>K~a~</th><td>un acide dans l’eau</td><td>HF + H₂O ⇌ H₃O⁺ + F⁻</td><td>[H₃O⁺] [F⁻] ÷ [HF]</td></tr><tr><th>K~b~</th><td>une base dans l’eau</td><td>NH₃ + H₂O ⇌ NH₄⁺ + OH⁻</td><td>[NH₄⁺] [OH⁻] ÷ [NH₃]</td></tr><tr><th>K~ps~</th><td>un solide qui se dissout</td><td>AgCl(s) ⇌ Ag⁺ + Cl⁻</td><td>[Ag⁺] [Cl⁻]</td></tr><tr><th>K~eau~</th><td>l’eau elle-même</td><td>2 H₂O ⇌ H₃O⁺ + OH⁻</td><td>[H₃O⁺] [OH⁻]</td></tr></tbody></table></div><p>L’eau liquide et les solides n’y sont jamais, pour la raison vue à l’étape 5.</p>',
      '<p>All these constants are K~eq~. Only the name changes, depending on the reaction.</p><div class="defile"><table><thead><tr><th>Constant</th><th>For</th><th>Example</th><th>Expression</th></tr></thead><tbody><tr><th>K~c~</th><td>a reaction, in mol/L</td><td>N₂O₄ ⇌ 2 NO₂</td><td>[NO₂]² ÷ [N₂O₄]</td></tr><tr><th>K~a~</th><td>an acid in water</td><td>HF + H₂O ⇌ H₃O⁺ + F⁻</td><td>[H₃O⁺] [F⁻] ÷ [HF]</td></tr><tr><th>K~b~</th><td>a base in water</td><td>NH₃ + H₂O ⇌ NH₄⁺ + OH⁻</td><td>[NH₄⁺] [OH⁻] ÷ [NH₃]</td></tr><tr><th>K~sp~</th><td>a solid that dissolves</td><td>AgCl(s) ⇌ Ag⁺ + Cl⁻</td><td>[Ag⁺] [Cl⁻]</td></tr><tr><th>K~w~</th><td>water itself</td><td>2 H₂O ⇌ H₃O⁺ + OH⁻</td><td>[H₃O⁺] [OH⁻]</td></tr></tbody></table></div><p>Liquid water and solids never appear, for the reason seen in step 5.</p>'] },
    { id: 'transformer', titre: ['Transformer une équation', 'Changing an equation'], html: [
      '<ul><li><b>On l’écrit à l’envers :</b> K~c~ devient 1 ÷ K~c~.</li><li><b>On double tous les coefficients :</b> K~c~ est mise au carré. Pour 2 N₂O₄ ⇌ 4 NO₂, elle vaut 0,21² = 0,044.</li><li><b>On additionne deux équations :</b> on multiplie leurs constantes.</li></ul>',
      '<ul><li><b>Written backwards:</b> K~c~ becomes 1 ÷ K~c~.</li><li><b>All the coefficients doubled:</b> K~c~ is squared. For 2 N₂O₄ ⇌ 4 NO₂, it is 0.21² = 0.044.</li><li><b>Two equations added:</b> their constants are multiplied.</li></ul>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Additionner les concentrations.</b> On écrit [N₂] [H₂]³, jamais [N₂] + 3 [H₂].</li><li><b>Oublier l’exposant.</b> C’est l’erreur la plus fréquente dans un calcul.</li><li><b>Mettre des moles au lieu de mol/L.</b> Divise d’abord par le volume.</li><li><b>Utiliser les concentrations du départ.</b> Il faut celles de l’équilibre.</li></ul>',
      '<ul><li><b>Adding the concentrations.</b> We write [N₂] [H₂]³, never [N₂] + 3 [H₂].</li><li><b>Forgetting the exponent.</b> This is the most common mistake in a calculation.</li><li><b>Using moles instead of mol/L.</b> Divide by the volume first.</li><li><b>Using the starting concentrations.</b> The equilibrium ones are needed.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'essais', titre: ['Cherche ce qui ne change pas', 'Find what does not change'], texte: ['Choisis un mélange de départ, scelle le tube, puis compare tes essais dans le tableau.', 'Choose a starting mixture, seal the tube, then compare your trials in the table.'] },
    { type: 'perso', id: 'fraction', titre: ['Construis K~c~', 'Build K~c~'], texte: ['Pour chaque substance, choisis sa place et son exposant. Attention aux solides et aux liquides purs.', 'For each substance, choose its place and its exponent. Watch out for pure solids and liquids.'] },
    { type: 'calcul', titre: ['Calcule la constante', 'Calculate the constant'], texte: ['Toutes les concentrations sont à l’équilibre.', 'All the concentrations are at equilibrium.'], items: [
      { q: ['N₂ + 3 H₂ ⇌ 2 NH₃. [N₂] = 0,50 mol/L, [H₂] = 0,20 mol/L, [NH₃] = 0,040 mol/L. Que vaut K~c~?', 'N₂ + 3 H₂ ⇌ 2 NH₃. [N₂] = 0.50 mol/L, [H₂] = 0.20 mol/L, [NH₃] = 0.040 mol/L. What is K~c~?'], rep: .40, tol: .03, unite: ['', ''], explique: ['0,040² ÷ (0,50 × 0,20³) = 0,0016 ÷ 0,0040 = 0,40.', '0.040² ÷ (0.50 × 0.20³) = 0.0016 ÷ 0.0040 = 0.40.'] },
      { q: ['Un ballon de 2,0 L contient 0,40 mol de PCl₅, 0,10 mol de PCl₃ et 0,10 mol de Cl₂. Que vaut K~c~ pour PCl₅ ⇌ PCl₃ + Cl₂?', 'A 2.0 L flask contains 0.40 mol of PCl₅, 0.10 mol of PCl₃ and 0.10 mol of Cl₂. What is K~c~ for PCl₅ ⇌ PCl₃ + Cl₂?'], rep: .0125, tol: .05, unite: ['', ''], explique: ['On divise par 2,0 L : 0,20, 0,050 et 0,050 mol/L. Puis 0,050 × 0,050 ÷ 0,20 = 0,0125.', 'Divide by 2.0 L: 0.20, 0.050 and 0.050 mol/L. Then 0.050 × 0.050 ÷ 0.20 = 0.0125.'] },
      { q: ['CO + H₂O ⇌ CO₂ + H₂ a une K~c~ de 0,64 à 800 °C. Que vaut K~c~ pour CO₂ + H₂ ⇌ CO + H₂O?', 'CO + H₂O ⇌ CO₂ + H₂ has a K~c~ of 0.64 at 800 °C. What is K~c~ for CO₂ + H₂ ⇌ CO + H₂O?'], rep: 1.56, tol: .03, unite: ['', ''], explique: ['On prend l’inverse : 1 ÷ 0,64 = 1,6.', 'Take the inverse: 1 ÷ 0.64 = 1.6.'] },
      { q: ['H₂ + I₂ ⇌ 2 HI, K~c~ = 54. [H₂] = [I₂] = 0,010 mol/L. Quelle est la concentration de HI, en mol/L?', 'H₂ + I₂ ⇌ 2 HI, K~c~ = 54. [H₂] = [I₂] = 0.010 mol/L. What is the concentration of HI, in mol/L?'], rep: .0735, tol: .04, unite: ['mol/L', 'mol/L'], explique: ['[HI]² = 54 × 0,010 × 0,010 = 0,0054. La racine carrée donne 0,073 mol/L.', '[HI]² = 54 × 0.010 × 0.010 = 0.0054. The square root gives 0.073 mol/L.'] }] },
    { type: 'trier', titre: ['De quel côté?', 'Which side?'], texte: ['Regarde seulement la valeur de K~c~.', 'Look only at the value of K~c~.'], boites: [['surtout des produits', 'mostly products'], ['surtout des réactifs', 'mostly reactants']], items: [
      [['K~c~ = 4,1 × 10⁻⁴', 'K~c~ = 4.1 × 10⁻⁴'], 1, ['Bien plus petite que 1.', 'Much smaller than 1.']],
      [['K~c~ = 4,6 × 10⁴', 'K~c~ = 4.6 × 10⁴'], 0, ['Bien plus grande que 1.', 'Much larger than 1.']],
      [['K~c~ = 160', 'K~c~ = 160'], 0, ['Plus grande que 1 : les produits l’emportent.', 'Larger than 1: the products win.']],
      [['K~a~ = 1,8 × 10⁻⁵', 'K~a~ = 1.8 × 10⁻⁵'], 1, ['C’est l’acide du vinaigre : presque toutes ses molécules restent entières.', 'This is the acid in vinegar: almost all its molecules stay whole.']],
      [['l’inverse d’une réaction où K~c~ = 0,002', 'the reverse of a reaction with K~c~ = 0.002'], 0, ['1 ÷ 0,002 = 500.', '1 ÷ 0.002 = 500.']]] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['Si on met deux fois plus de N₂O₄ au départ, K~c~ double.', 'If we start with twice as much N₂O₄, K~c~ doubles.'], false, ['Les concentrations changent, pas K~c~.', 'The concentrations change, not K~c~.']],
      [['Une K~c~ négative veut dire que la réaction va à l’envers.', 'A negative K~c~ means the reaction goes backwards.'], false, ['K~c~ est un rapport de concentrations : elle est toujours positive.', 'K~c~ is a ratio of concentrations: it is always positive.']],
      [['Dans K~c~, on peut écrire l’eau si c’est de la vapeur.', 'Water can be written in K~c~ if it is a vapour.'], true, ['La concentration d’un gaz peut changer.', 'The concentration of a gas can change.']],
      [['Un catalyseur ne change pas K~c~.', 'A catalyst does not change K~c~.'], true, ['Il accélère les deux sens de la même façon.', 'It speeds up both directions equally.']]] },
    { type: 'ecrit', titre: ['Explique avec tes mots', 'Explain in your own words'], items: [
      [['Dans un moteur, l’air devient très chaud et un peu de NO se forme. À froid, on n’en trouve presque pas. Que dis-tu de K~c~ pour N₂ + O₂ ⇌ 2 NO?', 'In an engine, air gets very hot and a little NO forms. When cold, there is almost none. What can you say about K~c~ for N₂ + O₂ ⇌ 2 NO?'], ['K~c~ change avec la température. Elle est minuscule à la température de la pièce et plus grande à chaud, mais elle reste petite : 0,0004 à 2 000 °C. Il se forme donc seulement un peu de NO.', 'K~c~ changes with temperature. It is tiny at room temperature and larger when hot, but it stays small: 0.0004 at 2,000 °C. So only a little NO forms.']],
      [['Pourquoi ne peut-on pas donner une K~c~ sans écrire l’équation et la température?', 'Why can’t we give a K~c~ without the equation and the temperature?'], ['Si on écrit l’équation à l’envers ou avec d’autres coefficients, la fraction change, donc le nombre aussi. Et à une autre température, le nombre est différent.', 'If the equation is written backwards or with other coefficients, the fraction changes, and so does the number. And at another temperature, the number is different.']]] }
  ],
  quiz: [
    { q: ['Quelle est l’expression de K~c~ pour N₂O₄ ⇌ 2 NO₂?', 'What is the K~c~ expression for N₂O₄ ⇌ 2 NO₂?'], choix: [['[N₂O₄] ÷ [NO₂]²', '[N₂O₄] ÷ [NO₂]²'], ['[NO₂]² ÷ [N₂O₄]', '[NO₂]² ÷ [N₂O₄]'], ['2 [NO₂] ÷ [N₂O₄]', '2 [NO₂] ÷ [N₂O₄]']], bon: 1, oui: ['Oui. Produit en haut, coefficient en exposant.', 'Yes. Product on top, coefficient as exponent.'], non: ['[NO₂]² ÷ [N₂O₄] : le 2 devient un exposant.', '[NO₂]² ÷ [N₂O₄]: the 2 becomes an exponent.'], voir: 2 },
    { q: ['Deux tubes à la même température ont des concentrations différentes à l’équilibre. Que dire de K~c~?', 'Two tubes at the same temperature have different equilibrium concentrations. What about K~c~?'], choix: [['elle est la même', 'it is the same'], ['elle est plus grande dans le tube foncé', 'it is larger in the darker tube'], ['on ne peut pas savoir', 'we cannot know']], bon: 0, oui: ['Oui. Même réaction, même température, même K~c~.', 'Yes. Same reaction, same temperature, same K~c~.'], non: ['Elle est la même : même réaction, même température.', 'It is the same: same reaction, same temperature.'], voir: 1 },
    { q: ['K~c~ = 3 × 10⁻⁸. Que trouve-t-on surtout à l’équilibre?', 'K~c~ = 3 × 10⁻⁸. What do we mostly find at equilibrium?'], choix: [['des produits', 'products'], ['autant des deux', 'as much of both'], ['des réactifs', 'reactants']], bon: 2, oui: ['Oui. La réaction avance très peu.', 'Yes. The reaction barely moves forward.'], non: ['Des réactifs : K~c~ est bien plus petite que 1.', 'Reactants: K~c~ is much smaller than 1.'], voir: 3 },
    { q: ['[A] = 0,20 et [B] = 0,40 mol/L à l’équilibre, pour A ⇌ 2 B. Que vaut K~c~?', '[A] = 0.20 and [B] = 0.40 mol/L at equilibrium, for A ⇌ 2 B. What is K~c~?'], choix: [['0,80', '0.80'], ['2,0', '2.0'], ['0,032', '0.032']], bon: 0, oui: ['Oui. 0,40² ÷ 0,20 = 0,80.', 'Yes. 0.40² ÷ 0.20 = 0.80.'], non: ['0,40² ÷ 0,20 = 0,80. N’oublie pas le carré.', '0.40² ÷ 0.20 = 0.80. Do not forget the square.'], voir: 4 },
    { q: ['Laquelle de ces substances n’apparaît pas dans K~c~?', 'Which of these substances does not appear in K~c~?'], choix: [['CO₂(g)', 'CO₂(g)'], ['Ca²⁺(aq)', 'Ca²⁺(aq)'], ['CaCO₃(s)', 'CaCO₃(s)']], bon: 2, oui: ['Oui. C’est un solide pur.', 'Yes. It is a pure solid.'], non: ['CaCO₃(s) est un solide pur : sa concentration est fixe.', 'CaCO₃(s) is a pure solid: its concentration is fixed.'], voir: 5 },
    { q: ['K~c~ vaut 25 pour une réaction. Que vaut-elle pour la réaction inverse?', 'K~c~ is 25 for a reaction. What is it for the reverse reaction?'], choix: [['25', '25'], ['0,040', '0.040'], ['−25', '−25']], bon: 1, oui: ['Oui. 1 ÷ 25 = 0,040.', 'Yes. 1 ÷ 25 = 0.040.'], non: ['On prend l’inverse : 1 ÷ 25 = 0,040.', 'We take the inverse: 1 ÷ 25 = 0.040.'], voir: 6 },
    { q: ['Qu’est-ce qui change K~c~?', 'What changes K~c~?'], choix: [['la température', 'temperature'], ['le volume', 'volume'], ['un catalyseur', 'a catalyst']], bon: 0, oui: ['Oui. C’est le seul facteur.', 'Yes. It is the only factor.'], non: ['Seule la température la change.', 'Only temperature changes it.'], voir: 7 },
    { q: ['Que nous apprend une grande K~c~?', 'What does a large K~c~ tell us?'], choix: [['la réaction est rapide', 'the reaction is fast'], ['la réaction dégage de la chaleur', 'the reaction gives off heat'], ['il y aura surtout des produits', 'there will be mostly products']], bon: 2, oui: ['Oui. Elle ne dit rien du temps qu’il faudra.', 'Yes. It says nothing about how long it takes.'], non: ['Il y aura surtout des produits à l’équilibre.', 'There will be mostly products at equilibrium.'], voir: 3 }
  ],
  loin: [
    { id: 'histoire', titre: ['Deux Norvégiens que personne n’a lus', 'Two Norwegians nobody read'], html: [
      '<p>La loi d’action de masse date de 1864. Ses auteurs, Cato Guldberg et Peter Waage, étaient beaux-frères : l’un était surtout mathématicien, l’autre chimiste. Ils ont publié en norvégien, et leur travail est passé presque inaperçu. D’autres chimistes ont retrouvé la même loi des années plus tard. Une version en allemand, en 1879, l’a enfin fait connaître.</p>',
      '<p>The law of mass action dates from 1864. Its authors, Cato Guldberg and Peter Waage, were brothers-in-law: one was mainly a mathematician, the other a chemist. They published in Norwegian, and their work went almost unnoticed. Other chemists found the same law again years later. A version in German, in 1879, finally made it known.</p>'] },
    { id: 'smog', titre: ['Le NO des moteurs', 'NO from engines'], html: [
      '<p>L’air contient du diazote et du dioxygène. À froid, ils ne réagissent à peu près pas. Dans un moteur très chaud, un peu de NO se forme, puis les gaz refroidissent si vite que le NO n’a pas le temps de se défaire. Il s’échappe et aide à former le smog. Le convertisseur catalytique d’une voiture accélère le retour vers N₂ et O₂. Il ne change pas K~c~ : il permet seulement à la réaction d’avancer vers son équilibre à froid, où il reste très peu de NO.</p>',
      '<p>Air contains nitrogen and oxygen. When cold, they hardly react. In a very hot engine, a little NO forms, then the gases cool so fast that the NO has no time to come apart. It escapes and helps form smog. The catalytic converter of a car speeds up the return to N₂ and O₂. It does not change K~c~: it only lets the reaction move toward its cold equilibrium, where very little NO remains.</p>'] }
  ],
  sources: [
    ['OpenStax, Chemistry 2e, 13.2 Equilibrium Constants', 'https://openstax.org/books/chemistry-2e/pages/13-2-equilibrium-constants'],
    ['General Chemistry for Gee-Gees (Université d’Ottawa), 4.3 Solving Equilibrium Problems', 'https://ecampusontario.pressbooks.pub/genchemforgeegees/?p=1458'],
    ['MacTutor, Cato Maximilian Guldberg', 'https://mathshistory.st-andrews.ac.uk//Biographies/Guldberg/']
  ],
  dire: { fr: {}, en: {} }
};
