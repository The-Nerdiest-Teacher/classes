const LECON = {
  volet: 'D', rang: 100, outils: 'thermo',
  titre: ['Le diagramme d’énergie d’une réaction', 'The energy diagram of a reaction'], court: ['Diagramme d’énergie', 'Energy diagram'],
  intro: ['Entre les réactifs et les produits, il y a presque toujours une colline à franchir. Un seul dessin montre sa hauteur, et l’énergie dégagée ou absorbée.', 'Between the reactants and the products, there is almost always a hill to climb. One drawing shows its height, and the energy released or absorbed.'],
  codes: 'D1.5, D2.8',
  vignette: [2, 1, 'val'],
  couleurs: { a: '#c2420e', h: '#1f6fc4', r: '#a4501f', p: '#12884f' },
  blocs: [
    [['Lire le diagramme', 'Reading the diagram'], '#cfe0ff', [1, 2, 3, 4]],
    [['Dans l’autre sens', 'The other way'], '#ffe08a', [5, 6]],
    [['Colline et vitesse', 'Hill and rate'], '#c9efd9', [7]]
  ],
  scenes: [
    { id: 0, titre: ['Le diagramme d’énergie', 'The energy diagram'], phrases: [
      ['Cette boule descendrait bien dans la vallée {vallee}d’en bas. Mais elle ne bouge pas.', 'This ball would go down into the {vallee}lower valley. But it does not move.'],
      ['Il faut d’abord la faire {monter}monter. Ensuite, elle {colline}descend toute seule. Une réaction chimique fait la même chose.', 'First you have to push it {monter}up. Then it {colline}rolls down by itself. A chemical reaction does the same.']
    ] },
    { id: 1, titre: ['Les deux axes', 'The two axes'], tag: ['axes', 'axes'], phrases: [
      ['En hauteur, on place l’{energie}énergie potentielle des molécules. De gauche à droite, l’avancement de la réaction.', 'The height shows the potential {energie}energy of the molecules. From left to right, the progress of the reaction.'],
      ['À {gauche}gauche, les [r:réactifs], CO et NO₂. Ils se rapprochent, et l’énergie {montee}monte.', 'On the {gauche}left, the [r:reactants], CO and NO₂. They come closer, and the energy {montee}rises.'],
      ['Puis elle redescend, et on arrive à {droite}droite avec les [p:produits], CO₂ et NO.', 'Then it falls again, and we arrive on the {droite}right with the [p:products], CO₂ and NO.']
    ],
      ligne: [['L’axe horizontal n’est pas le temps : c’est le chemin entre réactifs et produits.', 'The horizontal axis is not time: it is the path between reactants and products.'], ['La courbe suit un seul groupe de molécules.', 'The curve follows one single group of molecules.']],
      question: { q: ['Pourquoi l’énergie monte-t-elle quand les molécules se rapprochent?', 'Why does the energy rise when the molecules come closer?'], choix: [['leurs électrons se repoussent', 'their electrons repel each other'], ['elles deviennent plus chaudes', 'they become hotter'], ['elles perdent des atomes', 'they lose atoms']], bon: 0, oui: ['Oui! Il faut de l’énergie pour les serrer l’une contre l’autre.', 'Yes! It takes energy to press them together.'], non: [0, ['Pas tout à fait. Pense à ce qui entoure les atomes.', 'Not quite. Think of what surrounds the atoms.'], ['Pas tout à fait. Pense à ce qui entoure les atomes.', 'Not quite. Think of what surrounds the atoms.']] } },
    { id: 2, titre: ['L’énergie d’activation', 'The activation energy'], tag: ['Eₐ', 'Eₐ'], phrases: [
      ['La hauteur à monter, des réactifs jusqu’au sommet, c’est l’[a:{ea}énergie d’activation], Eₐ.', 'The height to climb, from the reactants to the top, is the [a:{ea}activation energy], Eₐ.'],
      ['Pour CO et NO₂, elle vaut {val}132 kilojoules par mole.', 'For CO and NO₂, it is {val}132 kilojoules per mole.'],
      ['Un choc trop {faible}faible n’arrive pas en haut. Les molécules se séparent, et on {retombe}retombe du côté des réactifs.', 'A collision that is too {faible}weak does not reach the top. The molecules separate, and we {retombe}fall back to the reactants.']
    ],
      ligne: [['Eₐ se mesure toujours à partir des réactifs.', 'Eₐ is always measured from the reactants.'], ['Eₐ est toujours positive.', 'Eₐ is always positive.']],
      question: { q: ['On chauffe le mélange. Que devient Eₐ?', 'We heat the mixture. What happens to Eₐ?'], choix: [['elle diminue', 'it goes down'], ['elle devient négative', 'it becomes negative'], ['elle ne change pas', 'it does not change']], bon: 2, oui: ['Oui! La colline est la même, mais plus de molécules peuvent la franchir.', 'Yes! The hill is the same, but more molecules can get over it.'], non: [['Pas tout à fait. La colline dépend de la réaction, pas de la température.', 'Not quite. The hill depends on the reaction, not on the temperature.'], ['Pas tout à fait. La colline dépend de la réaction, pas de la température.', 'Not quite. The hill depends on the reaction, not on the temperature.'], 0] } },
    { id: 3, titre: ['Au sommet', 'At the top'], tag: ['sommet', 'top'], phrases: [
      ['Au {sommet}sommet, on trouve le [w:{nom}complexe activé].', 'At the {sommet}top, we find the [w:{nom}activated complex].'],
      ['Ici, les liaisons qui changent sont environ 30 % plus {longues}longues que d’habitude. Elles ne tiennent presque plus.', 'Here, the bonds that change are about 30% {longues}longer than usual. They barely hold.'],
      ['Du sommet, on peut tomber d’un {cote}côté ou de l’autre : vers les produits, ou vers les réactifs.', 'From the top, it can fall on {cote}either side: towards the products, or towards the reactants.']
    ],
      ligne: [['Le sommet n’est pas une étape où l’on s’arrête.', 'The top is not a place to stop.'], ['Le complexe activé se note avec le signe ‡.', 'The activated complex is marked with the sign ‡.']],
      question: { q: ['Où est le complexe activé sur le diagramme?', 'Where is the activated complex on the diagram?'], choix: [['sur le palier de gauche', 'on the left level'], ['au point le plus haut', 'at the highest point'], ['sur le palier de droite', 'on the right level']], bon: 1, oui: ['Oui! C’est l’arrangement qui a le plus d’énergie.', 'Yes! It is the arrangement with the most energy.'], non: [['Pas tout à fait. À gauche, ce sont les réactifs.', 'Not quite. The left is the reactants.'], 0, ['Pas tout à fait. À droite, ce sont les produits.', 'Not quite. The right is the products.']] } },
    { id: 4, titre: ['ΔH se lit entre les deux paliers', 'ΔH is read between the two levels'], tag: ['ΔH', 'ΔH'], phrases: [
      ['La différence entre les produits et les réactifs, c’est l’{ecart}écart entre les deux paliers : [h:ΔH].', 'The difference between the products and the reactants is the {ecart}gap between the two levels: [h:ΔH].'],
      ['Ici, on finit plus bas : ΔH vaut {val}moins 226 kilojoules par mole. La réaction est exothermique.', 'Here, we end lower: ΔH is {val}minus 226 kilojoules per mole. The reaction is exothermic.'],
      ['Change la hauteur de la {colline}colline : ΔH reste le même. Eₐ et ΔH sont deux informations différentes.', 'Change the height of the {colline}hill: ΔH stays the same. Eₐ and ΔH are two different pieces of information.']
    ],
      predis: { avant: 1, vu: [1, 'val'], q: ['Les produits sont plus bas que les réactifs. ΔH est…', 'The products are lower than the reactants. ΔH is…'], choix: [['positif', 'positive'], ['négatif', 'negative'], ['nul', 'zero']], bon: 1 },
      ligne: [['Eₐ : du palier des réactifs au sommet.', 'Eₐ: from the reactant level to the top.'], ['ΔH : du palier des réactifs au palier des produits.', 'ΔH: from the reactant level to the product level.']],
      question: { q: ['Une réaction a une très petite Eₐ. Que sait-on de ΔH?', 'A reaction has a very small Eₐ. What do we know about ΔH?'], choix: [['ΔH est très négatif', 'ΔH is very negative'], ['ΔH est très petit', 'ΔH is very small'], ['rien', 'nothing']], bon: 2, oui: ['Oui! La hauteur de la colline ne dit rien sur le palier d’arrivée.', 'Yes! The height of the hill says nothing about the final level.'], non: [['Pas tout à fait. Les deux ne sont pas liés.', 'Not quite. The two are not linked.'], ['Pas tout à fait. Les deux ne sont pas liés.', 'Not quite. The two are not linked.'], 0] } },
    { id: 5, titre: ['La réaction inverse', 'The reverse reaction'], tag: ['inverse', 'reverse'], phrases: [
      ['Le même dessin se lit à l’{envers}envers : CO₂ et NO redonnent CO et NO₂.', 'The same drawing can be followed {envers}backwards: CO₂ and NO give CO and NO₂ back.'],
      ['Cette fois, on part du palier du bas. L’énergie d’activation {inverse}inverse est plus grande : 132 plus 226, soit {somme}358 kilojoules par mole.', 'This time, we start from the lower level. The {inverse}reverse activation energy is larger: 132 plus 226, which is {somme}358 kilojoules per mole.'],
      ['Et ΔH change de {signe}signe : plus 226.', 'And ΔH changes {signe}sign: plus 226.']
    ],
      ligne: [['ΔH = Eₐ (directe) − Eₐ (inverse)', 'ΔH = Eₐ (forward) − Eₐ (reverse)'], ['132 − 358 = −226 kJ/mol', '132 − 358 = −226 kJ/mol']],
      question: { q: ['Eₐ = 50 kJ/mol et ΔH = +20 kJ/mol. Quelle est l’énergie d’activation inverse?', 'Eₐ = 50 kJ/mol and ΔH = +20 kJ/mol. What is the reverse activation energy?'], choix: [['30 kJ/mol', '30 kJ/mol'], ['70 kJ/mol', '70 kJ/mol'], ['50 kJ/mol', '50 kJ/mol']], bon: 0, oui: ['Oui! 50 − 20 = 30.', 'Yes! 50 − 20 = 30.'], non: [0, ['Pas tout à fait. Ici, les produits sont plus hauts que les réactifs.', 'Not quite. Here, the products are higher than the reactants.'], ['Pas tout à fait. Fais un petit dessin.', 'Not quite. Make a small drawing.']] } },
    { id: 6, titre: ['Exothermique ou endothermique', 'Exothermic or endothermic'], tag: ['exo ou endo', 'exo or endo'], phrases: [
      ['Réaction {exo}exothermique : le palier des produits est plus {bas}bas que celui des réactifs.', '{exo}Exothermic reaction: the product level is {bas}lower than the reactant level.'],
      ['Réaction {endo}endothermique : il est plus {haut}haut.', '{endo}Endothermic reaction: it is {haut}higher.'],
      ['Dans ce cas, Eₐ {depasse}dépasse toujours ΔH : il faut au moins monter jusqu’aux produits.', 'In that case, Eₐ is always {depasse}larger than ΔH: we must at least climb up to the products.']
    ],
      ligne: [['Exothermique : ΔH < 0. Endothermique : ΔH > 0.', 'Exothermic: ΔH < 0. Endothermic: ΔH > 0.'], ['Dans les deux cas, il y a une colline.', 'In both cases, there is a hill.']],
      question: { q: ['Laquelle de ces réactions est impossible?', 'Which of these reactions is impossible?'], choix: [['Eₐ = 80, ΔH = −300', 'Eₐ = 80, ΔH = −300'], ['Eₐ = 150, ΔH = +90', 'Eₐ = 150, ΔH = +90'], ['Eₐ = 60, ΔH = +100', 'Eₐ = 60, ΔH = +100']], bon: 2, oui: ['Oui! Le sommet serait plus bas que les produits.', 'Yes! The top would be lower than the products.'], non: [['Pas tout à fait. Une petite colline, puis une grande descente : c’est possible.', 'Not quite. A small hill, then a long way down: this is possible.'], ['Pas tout à fait. Le sommet est bien au-dessus des produits.', 'Not quite. The top is indeed above the products.'], 0] } },
    { id: 7, titre: ['La colline fait la vitesse', 'The hill sets the rate'], tag: ['vitesse', 'rate'], phrases: [
      ['Une colline {basse}basse donne une réaction rapide. Une colline {haute}haute, une réaction lente.', 'A {basse}low hill gives a fast reaction. A {haute}high hill, a slow one.'],
      ['Le {diamant}diamant devrait se changer en graphite, car le graphite est plus bas de {val}1,9 kilojoule par mole.', '{diamant}Diamond should turn into graphite, because graphite is lower by {val}1.9 kilojoules per mole.'],
      ['Mais il faudrait casser des liaisons très solides : la {barriere}barrière est énorme, et les bijoux restent intacts.', 'But very strong bonds would have to break: the {barriere}barrier is huge, and the jewels stay intact.']
    ],
      ligne: [['Eₐ dit si la réaction est rapide. ΔH dit combien d’énergie elle échange.', 'Eₐ tells how fast the reaction is. ΔH tells how much energy it exchanges.'], ['Une réaction très exothermique peut être très lente.', 'A very exothermic reaction can be very slow.']],
      question: { q: ['Le papier brûle en dégageant beaucoup d’énergie. Pourquoi tes cahiers ne brûlent-ils pas tout seuls?', 'Paper burns and gives off a lot of energy. Why do your notebooks not burn by themselves?'], choix: [['ΔH est trop petit', 'ΔH is too small'], ['Eₐ est trop grande à cette température', 'Eₐ is too large at this temperature'], ['il n’y a pas assez d’oxygène', 'there is not enough oxygen']], bon: 1, oui: ['Oui! Presque aucune molécule ne passe la colline.', 'Yes! Almost no molecule gets over the hill.'], non: [['Pas tout à fait. ΔH est très grand, en fait.', 'Not quite. ΔH is very large, in fact.'], 0, ['Pas tout à fait. L’air en contient 21 %.', 'Not quite. Air contains 21% of it.']] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['Des réactifs au sommet, on lit [a:{ea}Eₐ] : elle décide de la vitesse.', 'From the reactants to the top, we read [a:{ea}Eₐ]: it decides the rate.'],
      ['Des réactifs aux produits, on lit [h:{dh}ΔH] : l’énergie dégagée ou absorbée.', 'From the reactants to the products, we read [h:{dh}ΔH]: the energy released or absorbed.']
    ] }
  ],
  buts: [
    ['nommer les deux axes d’un diagramme d’énergie', 'name the two axes of an energy diagram', 1],
    ['lire l’énergie d’activation', 'read the activation energy', 2],
    ['situer le complexe activé', 'locate the activated complex', 3],
    ['lire ΔH et son signe', 'read ΔH and its sign', 4],
    ['trouver l’énergie d’activation de la réaction inverse', 'find the activation energy of the reverse reaction', 5],
    ['dessiner un diagramme exothermique et un diagramme endothermique', 'draw an exothermic and an endothermic diagram', 6],
    ['relier la hauteur de la colline à la vitesse', 'link the height of the hill to the rate', 7]
  ],
  comprendre: [
    { id: 'tableau', titre: ['Tout ce qu’on lit sur le dessin', 'Everything you read on the drawing'], html: [
      '<p>Voici les valeurs pour CO + NO₂.</p><table><tr><th>Grandeur</th><th>Chemin</th><th>kJ/mol</th></tr><tr><td>Eₐ directe</td><td>réactifs → sommet</td><td>132</td></tr><tr><td>Eₐ inverse</td><td>produits → sommet</td><td>358</td></tr><tr><td>ΔH</td><td>réactifs → produits</td><td>−226</td></tr></table><p>Une seule relation lie les trois : ΔH = Eₐ (directe) − Eₐ (inverse).</p>',
      '<p>Here are the values for CO + NO₂.</p><table><tr><th>Quantity</th><th>Path</th><th>kJ/mol</th></tr><tr><td>forward Eₐ</td><td>reactants → top</td><td>132</td></tr><tr><td>reverse Eₐ</td><td>products → top</td><td>358</td></tr><tr><td>ΔH</td><td>reactants → products</td><td>−226</td></tr></table><p>One relation links all three: ΔH = Eₐ (forward) − Eₐ (reverse).</p>'] },
    { id: 'cinetique', titre: ['Où va l’énergie du choc?', 'Where does the energy of the collision go?'], html: [
      '<p>Avant le choc, les molécules ont de l’énergie cinétique : elles bougent. En se serrant, elles ralentissent, et cette énergie devient de l’énergie potentielle : on monte la colline. En redescendant, l’énergie potentielle redevient cinétique. Les produits d’une réaction exothermique partent donc plus vite, ce qui veut dire que le mélange se réchauffe.</p>',
      '<p>Before the collision, the molecules have kinetic energy: they move. As they press together, they slow down, and this energy becomes potential energy: we climb the hill. On the way down, potential energy becomes kinetic again. The products of an exothermic reaction therefore leave faster, which means that the mixture warms up.</p>'] },
    { id: 'dessin', titre: ['Bien dessiner un diagramme', 'Drawing a diagram well'], html: [
      '<ol><li>Trace les deux axes et nomme-les.</li><li>Place le palier des réactifs.</li><li>Place celui des produits, plus bas si ΔH < 0, plus haut si ΔH > 0, à l’échelle.</li><li>Place le sommet à Eₐ au-dessus des réactifs.</li><li>Relie le tout par une courbe et ajoute les flèches Eₐ et ΔH.</li></ol>',
      '<ol><li>Draw the two axes and name them.</li><li>Place the reactant level.</li><li>Place the product level, lower if ΔH < 0, higher if ΔH > 0, to scale.</li><li>Place the top at Eₐ above the reactants.</li><li>Join everything with a curve and add the Eₐ and ΔH arrows.</li></ol>'] }
  ],
  exercices: [
    { type: 'perso', id: 'construire', titre: ['Construis le diagramme', 'Build the diagram'], texte: ['Lis la consigne, puis place les produits et le sommet.', 'Read the instruction, then place the products and the top.'] },
    { type: 'perso', id: 'lire', titre: ['Lis un diagramme', 'Read a diagram'], texte: ['Un nouveau diagramme chaque fois. Trouve la valeur demandée.', 'A new diagram each time. Find the value asked for.'] },
    { type: 'nommer', titre: ['Nomme les parties du diagramme', 'Name the parts of the diagram'], texte: ['Choisis le nom du numéro allumé.', 'Choose the name of the lit number.'], image: 'diagramme', points: [
      [-5.8, .48, ['réactifs', 'reactants'], ['Le palier de départ, à gauche.', 'The starting level, on the left.']],
      [0, 2.85, ['complexe activé', 'activated complex'], ['Le point le plus haut du chemin.', 'The highest point of the path.']],
      [-2.03, 1.35, ['énergie d’activation', 'activation energy'], ['Des réactifs jusqu’au sommet.', 'From the reactants to the top.']],
      [5.51, -1.1, ['ΔH', 'ΔH'], ['Du palier des réactifs au palier des produits.', 'From the reactant level to the product level.']],
      [6.5, -2.7, ['produits', 'products'], ['Le palier d’arrivée, à droite.', 'The final level, on the right.']]] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['Une réaction exothermique peut avoir une grande énergie d’activation.', 'An exothermic reaction can have a large activation energy.'], true, ['Le diamant en est un bon exemple.', 'Diamond is a good example.']],
      [['L’axe horizontal montre le temps en secondes.', 'The horizontal axis shows time in seconds.'], false, ['Il montre l’avancement de la réaction.', 'It shows the progress of the reaction.']],
      [['La réaction directe et la réaction inverse passent par le même sommet.', 'The forward and reverse reactions go through the same top.'], true, ['C’est le même chemin, dans l’autre sens.', 'It is the same path, the other way.']],
      [['Si on part de plus de réactifs, la colline est plus haute.', 'If we start with more reactants, the hill is higher.'], false, ['Eₐ est donnée par mole : elle ne dépend pas de la quantité.', 'Eₐ is given per mole: it does not depend on the amount.']]] },
    { type: 'calcul', titre: ['Calcule avec Eₐ et ΔH', 'Calculate with Eₐ and ΔH'], items: [
      { q: ['Pour une réaction, Eₐ = 75 kJ/mol et ΔH = −40 kJ/mol. Que vaut l’énergie d’activation inverse, en kJ/mol?', 'For a reaction, Eₐ = 75 kJ/mol and ΔH = −40 kJ/mol. What is the reverse activation energy, in kJ/mol?'], rep: 115, tol: .005, unite: ['kJ/mol', 'kJ/mol'], explique: ['75 + 40 = 115 kJ/mol.', '75 + 40 = 115 kJ/mol.'] },
      { q: ['L’énergie d’activation vaut 180 kJ/mol dans un sens et 170 kJ/mol dans l’autre. Que vaut ΔH pour le premier sens, en kJ/mol?', 'The activation energy is 180 kJ/mol in one direction and 170 kJ/mol in the other. What is ΔH for the first direction, in kJ/mol?'], rep: 10, tol: .005, unite: ['kJ/mol', 'kJ/mol'], explique: ['180 − 170 = +10 kJ/mol : la réaction est légèrement endothermique.', '180 − 170 = +10 kJ/mol: the reaction is slightly endothermic.'] },
      { q: ['Les réactifs sont à 120 kJ, le sommet à 210 kJ et les produits à 35 kJ. Que vaut ΔH, en kJ?', 'The reactants are at 120 kJ, the top at 210 kJ and the products at 35 kJ. What is ΔH, in kJ?'], rep: -85, tol: .005, unite: ['kJ', 'kJ'], explique: ['35 − 120 = −85 kJ. Le sommet ne sert pas dans ce calcul.', '35 − 120 = −85 kJ. The top is not used in this calculation.'] }] },
    { type: 'ecrit', titre: ['Explique avec tes mots', 'Explain in your own words'], items: [
      [['Une personne dit : « Cette réaction dégage beaucoup d’énergie, donc elle est rapide. » Que lui réponds-tu?', 'Someone says: “This reaction gives off a lot of energy, so it is fast.” What do you answer?'], ['L’énergie dégagée, c’est ΔH, l’écart entre les réactifs et les produits. La vitesse dépend de Eₐ, la hauteur du sommet au-dessus des réactifs. Les deux sont indépendantes. Le papier dégage beaucoup d’énergie en brûlant, mais à la température de la pièce il ne réagit presque pas avec l’air.', 'The energy given off is ΔH, the gap between the reactants and the products. The rate depends on Eₐ, the height of the top above the reactants. The two are independent. Paper gives off a lot of energy when it burns, but at room temperature it hardly reacts with air.']]] }
  ],
  quiz: [
    { q: ['Sur le diagramme, Eₐ est la différence entre…', 'On the diagram, Eₐ is the difference between…'], choix: [['le sommet et les réactifs', 'the top and the reactants'], ['les produits et les réactifs', 'the products and the reactants'], ['le sommet et les produits', 'the top and the products']], bon: 0, oui: ['Oui.', 'Yes.'], non: ['Le sommet et les réactifs.', 'The top and the reactants.'], voir: 2 },
    { q: ['Les produits sont au-dessus des réactifs. La réaction est…', 'The products are above the reactants. The reaction is…'], choix: [['exothermique', 'exothermic'], ['impossible', 'impossible'], ['endothermique', 'endothermic']], bon: 2, oui: ['Oui. ΔH est positif.', 'Yes. ΔH is positive.'], non: ['Endothermique : ΔH est positif.', 'Endothermic: ΔH is positive.'], voir: 6 },
    { q: ['Au sommet de la courbe, on trouve…', 'At the top of the curve, we find…'], choix: [['le catalyseur', 'the catalyst'], ['le complexe activé', 'the activated complex'], ['les produits', 'the products']], bon: 1, oui: ['Oui.', 'Yes.'], non: ['Le complexe activé.', 'The activated complex.'], voir: 3 },
    { q: ['Eₐ = 40 kJ/mol et ΔH = −60 kJ/mol. L’énergie d’activation inverse est…', 'Eₐ = 40 kJ/mol and ΔH = −60 kJ/mol. The reverse activation energy is…'], choix: [['20 kJ/mol', '20 kJ/mol'], ['100 kJ/mol', '100 kJ/mol'], ['−40 kJ/mol', '−40 kJ/mol']], bon: 1, oui: ['Oui, 40 + 60.', 'Yes, 40 + 60.'], non: ['40 + 60 = 100 kJ/mol.', '40 + 60 = 100 kJ/mol.'], voir: 5 },
    { q: ['Pourquoi le diamant ne se change-t-il pas en graphite sous nos yeux?', 'Why does diamond not turn into graphite before our eyes?'], choix: [['Eₐ est très grande', 'Eₐ is very large'], ['ΔH est positif', 'ΔH is positive'], ['le graphite est moins stable', 'graphite is less stable']], bon: 0, oui: ['Oui. La réaction est possible, mais trop lente.', 'Yes. The reaction is possible, but too slow.'], non: ['Eₐ est très grande : la réaction est trop lente.', 'Eₐ is very large: the reaction is too slow.'], voir: 7 },
    { q: ['Le mélange passe de 25 à 80 °C. Sur le diagramme…', 'The mixture goes from 25 to 80 °C. On the diagram…'], choix: [['le sommet descend', 'the top moves down'], ['les produits montent', 'the products move up'], ['la courbe reste la même', 'the curve stays the same']], bon: 2, oui: ['Oui. Ce sont les molécules qui ont plus d’énergie.', 'Yes. It is the molecules that have more energy.'], non: ['La courbe reste la même : ce sont les molécules qui ont plus d’énergie.', 'The curve stays the same: it is the molecules that have more energy.'], voir: 2 },
    { q: ['Quelle valeur est la même pour la réaction directe et la réaction inverse, au signe près?', 'Which value is the same for the forward and reverse reactions, except for its sign?'], choix: [['Eₐ', 'Eₐ'], ['ΔH', 'ΔH'], ['aucune des deux', 'neither']], bon: 1, oui: ['Oui. L’écart entre les paliers ne change pas.', 'Yes. The gap between the levels does not change.'], non: ['ΔH : l’écart entre les paliers ne change pas.', 'ΔH: the gap between the levels does not change.'], voir: 5 }
  ],
  loin: [
    { id: 'calcul', titre: ['D’où vient cette courbe?', 'Where does this curve come from?'], html: [
      '<p>On ne peut pas photographier l’énergie. Pour CO + NO₂, les chimistes calculent l’énergie des électrons pour beaucoup de positions des cinq atomes. On obtient un paysage avec des vallées et un col. Le chemin le plus facile passe par le col : c’est la courbe du diagramme.</p><p>On vérifie ensuite le calcul par des mesures : la vitesse de la réaction à plusieurs températures donne Eₐ, et la calorimétrie donne ΔH.</p>',
      '<p>Energy cannot be photographed. For CO + NO₂, chemists calculate the energy of the electrons for many positions of the five atoms. The result is a landscape with valleys and a pass. The easiest path goes through the pass: this is the curve of the diagram.</p><p>The calculation is then checked by measurements: the rate of the reaction at several temperatures gives Eₐ, and calorimetry gives ΔH.</p>'] },
    { id: 'sans', titre: ['Des réactions sans colline', 'Reactions without a hill'], html: [
      '<p>Quand deux atomes seuls se rencontrent, comme H et H, aucune liaison n’est à casser. Ils se lient sans colline à franchir : Eₐ est presque nulle. De même, H⁺ et OH⁻ s’unissent dans l’eau dès qu’ils se rencontrent. Ce qui limite la vitesse, c’est alors seulement le temps qu’il faut pour se trouver.</p>',
      '<p>When two single atoms meet, such as H and H, there is no bond to break. They bond without a hill to climb: Eₐ is close to zero. In the same way, H⁺ and OH⁻ join in water as soon as they meet. What limits the rate is then only the time it takes to find each other.</p>'] }
  ],
  sources: [
    ['University of Oxford, Virtual Chemistry: NO₂ + CO', 'https://vrchemistry.chem.ox.ac.uk/rates/newhtml/molcol5.htm'],
    ['University of Oxford, Virtual Chemistry: activated complex', 'https://vrchemistry.chem.ox.ac.uk/chapter15/html/page28.htm'],
    ['OpenStax, Chemistry 2e, 12.5 Collision Theory', 'https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory'],
    ['OpenStax, Chemistry 2e, Appendix G', 'https://openstax.org/books/chemistry-2e/pages/g-standard-thermodynamic-properties-for-selected-substances']
  ],
  dire: { fr: { 'Eₐ': 'E a' }, en: { 'separate': 'separrate', 'Eₐ': 'E A' } }
};
