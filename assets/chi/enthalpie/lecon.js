const LECON = {
  volet: 'D', rang: 40, outils: 'thermo',
  titre: ['L’enthalpie et les équations thermochimiques', 'Enthalpy and thermochemical equations'], court: ['Enthalpie', 'Enthalpy'],
  intro: ['Une réaction qui chauffe et une réaction qui refroidit ne diffèrent que par un signe. L’enthalpie permet de l’écrire dans l’équation, puis de calculer l’énergie de n’importe quelle quantité.', 'A reaction that heats and a reaction that cools differ only by a sign. Enthalpy lets us write it into the equation, then calculate the energy for any amount.'],
  codes: 'D2.1, D2.8, D1.3, D3.2',
  vignette: [2, 1, 'plus'],
  couleurs: { x: '#c2420e', n: '#1f55e0', p: '#12884f' },
  blocs: [
    [['Deux sens', 'Two directions'], '#ffd9b8', [1, 2, 3]],
    [['Écrire l’énergie', 'Writing the energy'], '#ddd2fb', [4, 5, 6]],
    [['Une application', 'An application'], '#c9efd9', [7]]
  ],
  scenes: [
    { id: 0, titre: ['L’enthalpie', 'Enthalpy'], phrases: [
      ['Deux sachets. On ouvre le premier, et il devient {chaud}brûlant. On frappe le deuxième, et il devient {froid}glacé.', 'Two pouches. We open the first, and it becomes {chaud}hot. We hit the second, and it becomes {froid}ice cold.'],
      ['Dans les deux, une {reac}réaction. Où va l’énergie dans l’un, et d’où vient-elle dans l’autre?', 'In both, a {reac}reaction. Where does the energy go in one, and where does it come from in the other?']
    ] },
    { id: 1, titre: ['Le système et le milieu', 'System and surroundings'], tag: ['système', 'system'], phrases: [
      ['Les substances qui réagissent forment le [w:{sys}système]. Tout le reste, l’eau, le sac, ta main, c’est le [w:{milieu}milieu extérieur].', 'The substances that react make up the [w:{sys}system]. Everything else, the water, the bag, your hand, is the [w:{milieu}surroundings].'],
      ['Une réaction [x:{exo}exothermique] donne de l’énergie au milieu, qui se {rechauffe}réchauffe.', 'An [x:{exo}exothermic] reaction gives energy to the surroundings, which {rechauffe}warm up.'],
      ['Une réaction [n:{endo}endothermique] en prend au milieu, qui se {refroidit}refroidit.', 'An [n:{endo}endothermic] reaction takes some from the surroundings, which {refroidit}cool down.']
    ],
      ligne: [['Le thermomètre se trouve toujours dans le milieu.', 'The thermometer is always in the surroundings.'], ['Exothermique : l’énergie sort. Endothermique : elle entre.', 'Exothermic: energy goes out. Endothermic: it comes in.']],
      question: { q: ['Tu sues, et l’eau s’évapore de ta peau. Si le système est l’eau, l’évaporation est…', 'You sweat, and water evaporates from your skin. If the system is the water, evaporation is…'], choix: [['exothermique', 'exothermic'], ['endothermique', 'endothermic'], ['ni l’un ni l’autre', 'neither']], bon: 1, oui: ['Oui! L’eau prend de l’énergie à ta peau, qui refroidit.', 'Yes! The water takes energy from your skin, which cools.'], non: [['Pas tout à fait. Ta peau refroidit : elle a donc perdu de l’énergie.', 'Not quite. Your skin cools: so it has lost energy.'], 0, ['Pas tout à fait. Ta peau refroidit, donc il y a un échange.', 'Not quite. Your skin cools, so there is an exchange.']] } },
    { id: 2, titre: ['ΔH négatif', 'Negative ΔH'], tag: ['ΔH < 0', 'ΔH < 0'], phrases: [
      ['Chaque substance a une certaine réserve d’énergie, son [w:{h}enthalpie], notée H. Voici l’hydrogène et l’{oxy}oxygène.', 'Each substance holds a certain store of energy, its [w:{h}enthalpy], written H. Here are hydrogen and {oxy}oxygen.'],
      ['Ils forment de l’eau, dont l’enthalpie est {plus}plus basse. La différence {sort}sort sous forme de chaleur.', 'They form water, whose enthalpy is {plus}lower. The difference {sort}leaves as heat.'],
      ['ΔH est l’enthalpie des [p:{prod}produits] moins celle des {reac}réactifs : [x:{val}moins 286 kJ] pour une mole d’eau liquide.', 'ΔH is the enthalpy of the [p:{prod}products] minus that of the {reac}reactants: [x:{val}minus 286 kJ] for one mole of liquid water.']
    ],
      ligne: [['Les produits sont plus bas que les réactifs.', 'The products are lower than the reactants.'], ['ΔH négatif : la réaction est exothermique.', 'Negative ΔH: the reaction is exothermic.']],
      question: { q: ['Une réaction a ΔH = −50 kJ. Que sait-on?', 'A reaction has ΔH = −50 kJ. What do we know?'], choix: [['le milieu gagne 50 kJ', 'the surroundings gain 50 kJ'], ['le milieu perd 50 kJ', 'the surroundings lose 50 kJ'], ['les produits sont à −50 °C', 'the products are at −50 °C']], bon: 0, oui: ['Oui! Le signe moins est celui du système. Le milieu gagne.', 'Yes! The minus sign is that of the system. The surroundings gain.'], non: [0, ['Pas tout à fait. C’est le système qui perd 50 kJ.', 'Not quite. It is the system that loses 50 kJ.'], ['Pas tout à fait. ΔH est une énergie, pas une température.', 'Not quite. ΔH is an energy, not a temperature.']] } },
    { id: 3, titre: ['ΔH positif', 'Positive ΔH'], tag: ['ΔH > 0', 'ΔH > 0'], phrases: [
      ['Faisons l’inverse : un courant électrique {separe}sépare l’eau en hydrogène et en oxygène.', 'Let’s do the reverse: an electric current {separe}splits water into hydrogen and oxygen.'],
      ['Il faut {remonter}remonter toute la pente. La réaction {absorbe}absorbe 286 kJ par mole.', 'We have to {remonter}climb all the way back up. The reaction {absorbe}absorbs 286 kJ per mole.'],
      ['ΔH vaut donc [n:{val}plus 286 kJ]. Quand on {renverse}renverse une réaction, ΔH change de signe.', 'So ΔH is [n:{val}plus 286 kJ]. When we {renverse}reverse a reaction, ΔH changes sign.']
    ],
      ligne: [['Les produits sont plus hauts que les réactifs.', 'The products are higher than the reactants.'], ['Renverser une réaction change le signe de ΔH.', 'Reversing a reaction changes the sign of ΔH.']],
      question: { q: ['La formation de NO₂ à partir de NO dégage 57 kJ par mole. Que vaut ΔH pour NO₂ → NO + ½ O₂?', 'Making NO₂ from NO gives off 57 kJ per mole. What is ΔH for NO₂ → NO + ½ O₂?'], choix: [['−57 kJ', '−57 kJ'], ['0 kJ', '0 kJ'], ['+57 kJ', '+57 kJ']], bon: 2, oui: ['Oui! C’est la même marche, dans l’autre sens.', 'Yes! It is the same step, the other way.'], non: [['Pas tout à fait. La réaction est renversée.', 'Not quite. The reaction is reversed.'], ['Pas tout à fait. Descendre dégage 57 kJ. Et remonter?', 'Not quite. Going down gives off 57 kJ. What about going up?'], 0] } },
    { id: 4, titre: ['Deux façons d’écrire', 'Two ways to write it'], tag: ['équation', 'equation'], phrases: [
      ['Une [w:{thermo}équation thermochimique] indique aussi l’énergie. Première façon : on écrit {dh}ΔH à côté.', 'A [w:{thermo}thermochemical equation] also shows the energy. First way: we write {dh}ΔH beside it.'],
      ['Deuxième façon : on met un {terme}terme énergétique dans l’équation. Ici, la chaleur est dégagée, alors elle est du côté des [p:{prod}produits].', 'Second way: we put an {terme}energy term inside the equation. Here heat is given off, so it goes on the [p:{prod}products] side.'],
      ['Pour une réaction [n:{endo}endothermique], la chaleur est absorbée : elle passe du côté des {reac}réactifs.', 'For an [n:{endo}endothermic] reaction, heat is absorbed: it goes on the {reac}reactants side.']
    ],
      ligne: [['Dans l’équation, le terme énergétique n’a jamais de signe moins.', 'Inside the equation, the energy term never has a minus sign.'], ['Énergie à droite : ΔH < 0. Énergie à gauche : ΔH > 0.', 'Energy on the right: ΔH < 0. Energy on the left: ΔH > 0.']],
      question: { q: ['NH₄NO₃(s) + 25,7 kJ → NH₄⁺(aq) + NO₃⁻(aq). Que vaut ΔH?', 'NH₄NO₃(s) + 25.7 kJ → NH₄⁺(aq) + NO₃⁻(aq). What is ΔH?'], choix: [['+25,7 kJ', '+25.7 kJ'], ['−25,7 kJ', '−25.7 kJ'], ['on ne peut pas le savoir', 'there is no way to know']], bon: 0, oui: ['Oui! L’énergie est du côté des réactifs : elle est absorbée.', 'Yes! The energy is on the reactants side: it is absorbed.'], non: [0, ['Pas tout à fait. L’énergie est à gauche. Est-elle absorbée ou dégagée?', 'Not quite. The energy is on the left. Is it absorbed or given off?'], ['Pas tout à fait. Le terme énergétique le dit déjà.', 'Not quite. The energy term already tells you.']] } },
    { id: 5, titre: ['Doubler l’équation', 'Doubling the equation'], tag: ['× 2', '× 2'], phrases: [
      ['ΔH va avec les {coef}coefficients. Si on {double}double l’équation, on double ΔH : moins 572 kJ.', 'ΔH goes with the {coef}coefficients. If we {double}double the equation, we double ΔH: minus 572 kJ.'],
      ['Combien d’énergie donnent {dix}10,0 g d’hydrogène? C’est {n}4,95 moles.', 'How much energy do {dix}10.0 g of hydrogen give? That is {n}4.95 moles.'],
      ['Une mole d’hydrogène dégage 286 kJ. On {mult}multiplie : {rep}1 420 kJ, de quoi amener quatre litres d’eau à ébullition.', 'One mole of hydrogen gives off 286 kJ. We {mult}multiply: {rep}1,420 kJ, enough to bring four litres of water to a boil.']
    ],
      ligne: [['Deux fois plus de matière, deux fois plus d’énergie.', 'Twice the matter, twice the energy.'], ['Masse → moles → énergie.', 'Mass → moles → energy.']],
      question: { q: ['2 Mg + O₂ → 2 MgO, ΔH = −1 203 kJ. Combien d’énergie dégage une mole de magnésium?', '2 Mg + O₂ → 2 MgO, ΔH = −1,203 kJ. How much energy does one mole of magnesium give off?'], choix: [['1 203 kJ', '1,203 kJ'], ['602 kJ', '602 kJ'], ['2 406 kJ', '2,406 kJ']], bon: 1, oui: ['Oui! L’équation compte deux moles de magnésium.', 'Yes! The equation counts two moles of magnesium.'], non: [['Pas tout à fait. Cette valeur est pour deux moles de Mg.', 'Not quite. This value is for two moles of Mg.'], 0, ['Pas tout à fait. Il faut diviser, pas multiplier.', 'Not quite. You need to divide, not multiply.']] } },
    { id: 6, titre: ['L’état compte', 'The state matters'], tag: ['(l) ou (g)', '(l) or (g)'], phrases: [
      ['Pourquoi écrit-on {l}(l), {g}(g) ou {aq}(aq)? Parce que l’état change l’enthalpie.', 'Why do we write {l}(l), {g}(g) or {aq}(aq)? Because the state changes the enthalpy.'],
      ['Si l’eau se forme en {vapeur}vapeur, la réaction donne seulement {deux}242 kJ.', 'If the water forms as a {vapeur}vapour, the reaction gives only {deux}242 kJ.'],
      ['Les {diff}44 kJ qui manquent sont encore dans la vapeur. Ils sortent quand elle se {cond}condense.', 'The {diff}44 kJ that are missing are still in the vapour. They come out when it {cond}condenses.']
    ],
      ligne: [['Vapeur et liquide n’ont pas la même enthalpie.', 'Vapour and liquid do not have the same enthalpy.'], ['Une équation thermochimique sans les états est incomplète.', 'A thermochemical equation without the states is incomplete.']],
      question: { q: ['Une chaudière « à condensation » tire plus de chaleur du gaz naturel. Pourquoi?', 'A “condensing” furnace gets more heat out of natural gas. Why?'], choix: [['elle brûle le gaz deux fois', 'it burns the gas twice'], ['elle utilise un autre gaz', 'it uses another gas'], ['elle condense la vapeur d’eau des fumées', 'it condenses the water vapour in the exhaust']], bon: 2, oui: ['Oui! La vapeur rend sa chaleur en devenant liquide.', 'Yes! The vapour gives back its heat as it turns liquid.'], non: [['Pas tout à fait. Le gaz ne brûle qu’une fois.', 'Not quite. The gas burns only once.'], ['Pas tout à fait. Pense à l’eau que la combustion produit.', 'Not quite. Think about the water that combustion produces.'], 0] } },
    { id: 7, titre: ['Compresse chaude, compresse froide', 'Hot pack, cold pack'], tag: ['compresses', 'packs'], phrases: [
      ['La chaufferette de poche contient de la poudre de {fer}fer. À l’air, le fer {rouille}rouille, et il dégage 412 kJ par mole.', 'The pocket hand warmer holds {fer}iron powder. In air, the iron {rouille}rusts, and gives off 412 kJ per mole.'],
      ['10 g de fer donnent {t}74 kJ, mais {lent}lentement, pendant des heures.', '10 g of iron gives {t}74 kJ, but {lent}slowly, over several hours.'],
      ['La compresse froide contient du {nitrate}nitrate d’ammonium et un petit sac d’eau. On le {perce}perce, et le solide se dissout en absorbant 25,7 kJ par mole.', 'The cold pack holds {nitrate}ammonium nitrate and a small bag of water. We {perce}burst it, and the solid dissolves, absorbing 25.7 kJ per mole.']
    ],
      ligne: [['Le signe de ΔH décide de l’usage.', 'The sign of ΔH decides the use.'], ['La quantité de solide décide de la température.', 'The amount of solid decides the temperature.']],
      question: { q: ['Pourquoi l’emballage d’une chaufferette est-il étanche à l’air?', 'Why is the wrapper of a hand warmer airtight?'], choix: [['pour garder la chaleur du sachet', 'to keep the heat of the pouch in'], ['parce que l’oxygène est un réactif', 'because oxygen is a reactant'], ['pour que le fer ne s’évapore pas', 'so that the iron does not evaporate']], bon: 1, oui: ['Oui! Sans oxygène, la réaction ne démarre pas.', 'Yes! Without oxygen, the reaction does not start.'], non: [['Pas tout à fait. Avant l’ouverture, le sachet est froid.', 'Not quite. Before opening, the pouch is cold.'], 0, ['Pas tout à fait. Le fer est un solide, il reste en place.', 'Not quite. Iron is a solid, it stays put.']] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['ΔH négatif, la réaction [x:{exo}donne] de l’énergie. ΔH positif, elle en [n:{endo}prend].', 'Negative ΔH, the reaction [x:{exo}gives] energy. Positive ΔH, it [n:{endo}takes] some.'],
      ['Renverse l’équation, et ΔH change de {signe}signe. Double-la, et ΔH {double}double aussi.', 'Reverse the equation, and ΔH changes {signe}sign. Double it, and ΔH {double}doubles too.']
    ] }
  ],
  buts: [
    ['distinguer le système et le milieu extérieur', 'tell the system from the surroundings', 1],
    ['interpréter un ΔH négatif', 'interpret a negative ΔH', 2],
    ['trouver ΔH de la réaction inverse', 'find ΔH of the reverse reaction', 3],
    ['écrire une équation thermochimique de deux façons', 'write a thermochemical equation in two ways', 4],
    ['calculer l’énergie pour une masse donnée', 'calculate the energy for a given mass', 5],
    ['expliquer pourquoi on indique les états', 'explain why the states are shown', 6],
    ['analyser une compresse chaude ou froide', 'analyse a hot or cold pack', 7]
  ],
  comprendre: [
    { id: 'tableau', titre: ['Exothermique ou endothermique', 'Exothermic or endothermic'], html: [
      '<div class="defile"><table><thead><tr><th></th><th>Exothermique</th><th>Endothermique</th></tr></thead><tbody><tr><th>Signe de ΔH</th><td>négatif</td><td>positif</td></tr><tr><th>Chaleur</th><td>dégagée</td><td>absorbée</td></tr><tr><th>Terme énergétique</th><td>avec les produits</td><td>avec les réactifs</td></tr><tr><th>Température du milieu</th><td>monte</td><td>descend</td></tr><tr><th>Enthalpie des produits</th><td>plus basse</td><td>plus haute</td></tr><tr><th>Exemple</th><td>combustion, rouille, neutralisation</td><td>électrolyse, photosynthèse, dissolution de NH₄NO₃</td></tr></tbody></table></div>',
      '<div class="defile"><table><thead><tr><th></th><th>Exothermic</th><th>Endothermic</th></tr></thead><tbody><tr><th>Sign of ΔH</th><td>negative</td><td>positive</td></tr><tr><th>Heat</th><td>given off</td><td>absorbed</td></tr><tr><th>Energy term</th><td>with the products</td><td>with the reactants</td></tr><tr><th>Temperature of the surroundings</th><td>rises</td><td>drops</td></tr><tr><th>Enthalpy of the products</th><td>lower</td><td>higher</td></tr><tr><th>Example</th><td>combustion, rusting, neutralization</td><td>electrolysis, photosynthesis, dissolving NH₄NO₃</td></tr></tbody></table></div>'] },
    { id: 'calcul', titre: ['De la masse à l’énergie', 'From mass to energy'], html: [
      '<p>Combien d’énergie dégagent 5,00 g de méthane?</p><p>CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l)  ΔH = −890,8 kJ</p><ol><li>Moles : 5,00 g ÷ 16,04 g/mol = 0,312 mol de CH₄.</li><li>L’équation compte 1 mol de CH₄ pour 890,8 kJ.</li><li>0,312 × 890,8 = 278 kJ dégagés.</li></ol><p>Si le coefficient était 2, on diviserait d’abord ΔH par 2.</p>',
      '<p>How much energy does 5.00 g of methane give off?</p><p>CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l)  ΔH = −890.8 kJ</p><ol><li>Moles: 5.00 g ÷ 16.04 g/mol = 0.312 mol of CH₄.</li><li>The equation counts 1 mol of CH₄ for 890.8 kJ.</li><li>0.312 × 890.8 = 278 kJ given off.</li></ol><p>If the coefficient were 2, we would first divide ΔH by 2.</p>'] },
    { id: 'standard', titre: ['Le petit cercle de ΔH°', 'The small circle in ΔH°'], html: [
      '<p>Le petit cercle veut dire « dans les conditions standard » : une pression de 100 kPa et des solutions à 1 mol/L. Les tables donnent presque toujours les valeurs à 25 °C. On écrit ΔH° pour comparer des réactions faites dans les mêmes conditions.</p>',
      '<p>The small circle means “under standard conditions”: a pressure of 100 kPa and solutions at 1 mol/L. Tables almost always give values at 25 °C. We write ΔH° to compare reactions carried out under the same conditions.</p>'] }
  ],
  exercices: [
    { type: 'perso', id: 'diagramme', titre: ['Construis le diagramme', 'Build the diagram'], texte: ['Lis la phrase, place les produits, puis mets le terme énergétique du bon côté.', 'Read the sentence, place the products, then put the energy term on the right side.'] },
    { type: 'perso', id: 'compresse', titre: ['Conçois une compresse', 'Design a pack'], texte: ['Choisis un solide et sa masse. Une compresse froide doit descendre entre 0 et 5 °C, une compresse chaude monter entre 40 et 50 °C.', 'Choose a solid and its mass. A cold pack must drop to between 0 and 5 °C, a hot pack must rise to between 40 and 50 °C.'] },
    { type: 'trier', titre: ['Exothermique ou endothermique?', 'Exothermic or endothermic?'], boites: [['exothermique', 'exothermic'], ['endothermique', 'endothermic']], items: [
      [['Une bougie brûle.', 'A candle burns.'], 0, ['Elle éclaire et réchauffe l’air.', 'It lights and warms the air.']],
      [['La glace fond dans un verre.', 'Ice melts in a glass.'], 1, ['Elle prend de la chaleur à la boisson.', 'It takes heat from the drink.']],
      [['2 NH₃(g) + 92 kJ → N₂(g) + 3 H₂(g)', '2 NH₃(g) + 92 kJ → N₂(g) + 3 H₂(g)'], 1, ['Le terme énergétique est avec les réactifs.', 'The energy term is with the reactants.']],
      [['Le givre se forme sur une vitre.', 'Frost forms on a window.'], 0, ['La vapeur rend de l’énergie en devenant solide.', 'The vapour gives back energy as it turns solid.']],
      [['Une réaction où ΔH = +178 kJ.', 'A reaction with ΔH = +178 kJ.'], 1, ['Le signe plus veut dire « absorbé ».', 'The plus sign means “absorbed”.']],
      [['Le béton durcit et devient tiède.', 'Concrete sets and becomes warm.'], 0, ['Il réchauffe le milieu.', 'It warms the surroundings.']]] },
    { type: 'calcul', titre: ['Calcule l’énergie', 'Calculate the energy'], texte: ['Écris la quantité d’énergie sans signe, sauf si on demande ΔH.', 'Write the amount of energy without a sign, unless ΔH is asked for.'], items: [
      { q: ['C₃H₈(g) + 5 O₂(g) → 3 CO₂(g) + 4 H₂O(l), ΔH = −2 219 kJ. Combien d’énergie dégagent 44,1 g de propane?', 'C₃H₈(g) + 5 O₂(g) → 3 CO₂(g) + 4 H₂O(l), ΔH = −2,219 kJ. How much energy does 44.1 g of propane give off?'], rep: 2219, tol: .01, unite: ['kJ', 'kJ'], explique: ['44,1 g ÷ 44,1 g/mol = 1,00 mol, donc 2 219 kJ.', '44.1 g ÷ 44.1 g/mol = 1.00 mol, so 2,219 kJ.'] },
      { q: ['4 Fe(s) + 3 O₂(g) → 2 Fe₂O₃(s), ΔH = −1 648 kJ. Combien d’énergie dégagent 25,0 g de fer?', '4 Fe(s) + 3 O₂(g) → 2 Fe₂O₃(s), ΔH = −1,648 kJ. How much energy does 25.0 g of iron give off?'], rep: 184, tol: .02, unite: ['kJ', 'kJ'], explique: ['25,0 ÷ 55,85 = 0,448 mol. Chaque mole donne 1 648 ÷ 4 = 412 kJ. 0,448 × 412 = 184 kJ.', '25.0 ÷ 55.85 = 0.448 mol. Each mole gives 1,648 ÷ 4 = 412 kJ. 0.448 × 412 = 184 kJ.'] },
      { q: ['H₂(g) + ½ O₂(g) → H₂O(l), ΔH = −286 kJ. Que vaut ΔH pour 3 H₂O(l) → 3 H₂(g) + 3/2 O₂(g)?', 'H₂(g) + ½ O₂(g) → H₂O(l), ΔH = −286 kJ. What is ΔH for 3 H₂O(l) → 3 H₂(g) + 3/2 O₂(g)?'], rep: 858, tol: .01, unite: ['kJ', 'kJ'], explique: ['On renverse (+286), puis on multiplie par 3 : +858 kJ.', 'Reverse it (+286), then multiply by 3: +858 kJ.'] },
      { q: ['Quelle masse de méthane faut-il brûler pour obtenir 1 000 kJ? ΔH = −890,8 kJ par mole.', 'What mass of methane must burn to give 1,000 kJ? ΔH = −890.8 kJ per mole.'], rep: 18, tol: .02, unite: ['g', 'g'], explique: ['1 000 ÷ 890,8 = 1,123 mol. 1,123 × 16,04 = 18,0 g.', '1,000 ÷ 890.8 = 1.123 mol. 1.123 × 16.04 = 18.0 g.'] }] },
    { type: 'cartes', titre: ['Le vocabulaire', 'Vocabulary'], items: [
      [['système', 'system'], ['les substances qui réagissent', 'the substances that react']],
      [['milieu extérieur', 'surroundings'], ['tout ce qui entoure la réaction', 'everything around the reaction']],
      [['enthalpie, H', 'enthalpy, H'], ['la réserve d’énergie d’une substance à pression constante', 'the store of energy of a substance at constant pressure']],
      [['chaleur dégagée', 'heat given off'], ['énergie que le système donne au milieu', 'energy the system gives to the surroundings']],
      [['chaleur absorbée', 'heat absorbed'], ['énergie que le système prend au milieu', 'energy the system takes from the surroundings']],
      [['équation thermochimique', 'thermochemical equation'], ['équation équilibrée qui indique l’énergie', 'balanced equation that shows the energy']]] }
  ],
  quiz: [
    { q: ['Une réaction réchauffe l’eau autour d’elle. Son ΔH est…', 'A reaction warms the water around it. Its ΔH is…'], choix: [['positif', 'positive'], ['négatif', 'negative'], ['nul', 'zero']], bon: 1, oui: ['Oui. Le système perd de l’énergie.', 'Yes. The system loses energy.'], non: ['Négatif : le système a donné de l’énergie à l’eau.', 'Negative: the system gave energy to the water.'], voir: 2 },
    { q: ['Dans quelle équation la réaction est-elle endothermique?', 'In which equation is the reaction endothermic?'], choix: [['A + B → C + 80 kJ', 'A + B → C + 80 kJ'], ['A + B → C, ΔH = −80 kJ', 'A + B → C, ΔH = −80 kJ'], ['A + B + 80 kJ → C', 'A + B + 80 kJ → C']], bon: 2, oui: ['Oui. L’énergie est du côté des réactifs.', 'Yes. The energy is on the reactants side.'], non: ['La troisième : l’énergie y est un réactif.', 'The third: the energy is a reactant there.'], voir: 4 },
    { q: ['A → B, ΔH = −120 kJ. Que vaut ΔH pour 2 B → 2 A?', 'A → B, ΔH = −120 kJ. What is ΔH for 2 B → 2 A?'], choix: [['+240 kJ', '+240 kJ'], ['+120 kJ', '+120 kJ'], ['−240 kJ', '−240 kJ']], bon: 0, oui: ['Oui. On change le signe et on double.', 'Yes. Change the sign and double.'], non: ['+240 kJ : on renverse, puis on double.', '+240 kJ: reverse it, then double it.'], voir: 5 },
    { q: ['Dans un diagramme d’enthalpie, les produits sont plus hauts. La réaction est…', 'In an enthalpy diagram, the products are higher. The reaction is…'], choix: [['exothermique', 'exothermic'], ['endothermique', 'endothermic'], ['impossible', 'impossible']], bon: 1, oui: ['Oui. Il a fallu fournir de l’énergie pour monter.', 'Yes. Energy had to be supplied to climb.'], non: ['Endothermique : il faut fournir de l’énergie pour monter.', 'Endothermic: energy has to be supplied to climb.'], voir: 3 },
    { q: ['Pour H₂ + ½ O₂, pourquoi obtient-on −286 kJ ou −242 kJ?', 'For H₂ + ½ O₂, why do we get −286 kJ or −242 kJ?'], choix: [['l’eau formée est liquide ou gazeuse', 'the water formed is liquid or gaseous'], ['la quantité d’oxygène change', 'the amount of oxygen changes'], ['le catalyseur est différent', 'the catalyst is different']], bon: 0, oui: ['Oui. La vapeur garde 44 kJ de plus.', 'Yes. The vapour keeps 44 kJ more.'], non: ['L’état de l’eau change : la vapeur garde 44 kJ de plus.', 'The state of the water changes: the vapour keeps 44 kJ more.'], voir: 6 },
    { q: ['Le système d’une compresse froide, c’est…', 'The system in a cold pack is…'], choix: [['ta cheville', 'your ankle'], ['l’air autour', 'the air around it'], ['le solide qui se dissout', 'the solid that dissolves']], bon: 2, oui: ['Oui. Tout le reste est le milieu extérieur.', 'Yes. Everything else is the surroundings.'], non: ['C’est le solide qui se dissout. Le reste est le milieu.', 'It is the solid that dissolves. The rest is the surroundings.'], voir: 1 },
    { q: ['2 H₂ + O₂ → 2 H₂O, ΔH = −572 kJ. Combien dégage 0,50 mol de H₂?', '2 H₂ + O₂ → 2 H₂O, ΔH = −572 kJ. How much does 0.50 mol of H₂ give off?'], choix: [['286 kJ', '286 kJ'], ['143 kJ', '143 kJ'], ['572 kJ', '572 kJ']], bon: 1, oui: ['Oui. 286 kJ par mole, fois 0,50.', 'Yes. 286 kJ per mole, times 0.50.'], non: ['572 ÷ 2 = 286 kJ par mole de H₂. Fois 0,50 : 143 kJ.', '572 ÷ 2 = 286 kJ per mole of H₂. Times 0.50: 143 kJ.'], voir: 5 },
    { q: ['Que faut-il pour qu’une chaufferette au fer commence à chauffer?', 'What does an iron hand warmer need to start heating?'], choix: [['de l’oxygène', 'oxygen'], ['une flamme', 'a flame'], ['de la glace', 'ice']], bon: 0, oui: ['Oui. Le fer s’oxyde dès qu’on ouvre l’emballage.', 'Yes. The iron oxidizes as soon as the wrapper is opened.'], non: ['De l’oxygène : le fer rouille dès qu’on ouvre l’emballage.', 'Oxygen: the iron rusts as soon as the wrapper is opened.'], voir: 7 }
  ],
  loin: [
    { id: 'acetate', titre: ['La chaufferette qu’on réutilise', 'The hand warmer you can use again'], html: [
      '<p>Certaines chaufferettes contiennent une solution d’acétate de sodium très concentrée, avec une petite pastille de métal. On plie la pastille, et le liquide devient solide en quelques secondes. La cristallisation est exothermique : le sachet chauffe. Pour le recharger, on le plonge dans l’eau bouillante, et le solide fond en absorbant de l’énergie. C’est la même réaction, dans l’autre sens, avec un ΔH de signe contraire.</p>',
      '<p>Some hand warmers hold a very concentrated solution of sodium acetate, with a small metal disc. You bend the disc, and the liquid turns solid in a few seconds. Crystallization is exothermic: the pouch heats up. To recharge it, you put it in boiling water, and the solid melts by absorbing energy. It is the same change, the other way, with a ΔH of the opposite sign.</p>'] },
    { id: 'durable', titre: ['Jeter ou réutiliser?', 'Throw away or reuse?'], html: [
      '<p>Une compresse froide au nitrate d’ammonium ne sert qu’une fois. Son plastique va aux ordures, et le nitrate est un engrais qui ne doit pas finir dans un cours d’eau, car il fait pousser les algues. Un sac de gel gardé au congélateur sert des centaines de fois, mais il demande un congélateur. Le meilleur choix dépend donc de l’endroit : dans une trousse de premiers soins en forêt, la réaction chimique gagne. À la maison, c’est le gel.</p>',
      '<p>An ammonium nitrate cold pack works only once. Its plastic goes to the garbage, and the nitrate is a fertilizer that must not end up in a stream, because it makes algae grow. A gel pack kept in the freezer works hundreds of times, but it needs a freezer. So the best choice depends on the place: in a first aid kit in the woods, the chemical reaction wins. At home, it is the gel.</p>'] }
  ],
  sources: [
    ['OpenStax, Chemistry 2e, 5.3 Enthalpy', 'https://openstax.org/books/chemistry-2e/pages/5-3-enthalpy'],
    ['OpenStax, Chemistry 2e, 5.2 Calorimetry', 'https://openstax.org/books/chemistry-2e/pages/5-2-calorimetry'],
    ['OpenStax, Chemistry 2e, Appendix G', 'https://openstax.org/books/chemistry-2e/pages/g-standard-thermodynamic-properties-for-selected-substances'],
    ['AUS-e-TUTE, Molar Enthalpy of Solution', 'https://www.ausetute.com.au/heatsolution.html']
  ],
  dire: { fr: { 'aq': 'a ku' }, en: { 'aq': 'A Q' } }
};
