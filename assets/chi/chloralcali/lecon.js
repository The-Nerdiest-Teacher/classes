const LECON = {
  volet: 'F', rang: 140, outils: 'electrochimie',
  titre: ['Le chlore et la soude', 'Chlorine and sodium hydroxide'], court: ['Chlore et soude', 'Chlorine and NaOH'],
  intro: ['Du sel, de l’eau et du courant donnent trois produits d’un seul coup. Tu suis chaque ion, puis tu prépares deux commandes dans une cellule d’usine.', 'Salt, water and current give three products at once. You follow each ion, then you fill two orders with a plant cell.'],
  codes: 'F3.2, F1.5',
  vignette: [5, 0, 'na'],
  couleurs: { o: '#c2262e', r: '#1f55e0' },
  blocs: [
    [['Trois produits', 'Three products'], '#cfe0ff', [1, 2, 3]],
    [['Tout séparer', 'Keeping them apart'], '#ffd9b8', [4, 5]],
    [['Utile et dangereux', 'Useful and dangerous'], '#c9efd9', [6, 7]]
  ],
  scenes: [
    { id: 0, titre: ['Le chlore et la soude', 'Chlorine and sodium hydroxide'], phrases: [
      ['L’eau du {rob}robinet, les tuyaux de plastique et le {sav}savon ont un point commun.', 'Tap {rob}water, plastic pipes and {sav}soap have something in common.'],
      ['Pour les produire, on part souvent de {sel}sel ordinaire, NaCl, et d’électricité.', 'Making them often starts with ordinary {sel}salt, NaCl, and electricity.']
    ] },
    { id: 1, titre: ['Trois produits d’un coup', 'Three products at once'], tag: ['la saumure', 'brine'], phrases: [
      ['De l’eau très salée s’appelle de la [w:{sau}saumure]. On y fait passer un {cour}courant électrique.', 'Very salty water is called [w:{sau}brine]. An electric {cour}current is passed through it.'],
      ['On obtient du {cl2}dichlore, du {h2}dihydrogène et de l’hydroxyde de sodium, aussi appelé {naoh}soude.', 'We get {cl2}chlorine, {h2}hydrogen and sodium {naoh}hydroxide.']
    ],
      ligne: [['2 NaCl + 2 H₂O → Cl₂ + H₂ + 2 NaOH', '2 NaCl + 2 H₂O → Cl₂ + H₂ + 2 NaOH'], ['On appelle ce procédé l’électrolyse chlore-soude.', 'This is called the chlor-alkali process.']],
      question: { q: ['Combien de moles de NaOH obtient-on pour chaque mole de Cl₂?', 'How many moles of NaOH do we get for each mole of Cl₂?'], choix: [['une', 'one'], ['deux', 'two'], ['trois', 'three']], bon: 1, oui: ['Oui! Les coefficients sont 2 et 1.', 'Yes! The coefficients are 2 and 1.'], non: [['Pas tout à fait. Regarde le coefficient de NaOH.', 'Not quite. Look at the coefficient of NaOH.'], 0, ['Pas tout à fait. Il y a trois produits, mais leurs quantités diffèrent.', 'Not quite. There are three products, but in different amounts.']] } },
    { id: 2, titre: ['À l’anode, le dichlore', 'At the anode, chlorine'], tag: ['oxydation', 'oxidation'], phrases: [
      ['Les ions {clm}chlorure vont vers l’anode. Chacun y laisse un {el}électron.', 'The {clm}chloride ions go to the anode. Each one leaves an {el}electron there.'],
      ['Deux atomes de chlore s’unissent, et des bulles de {gaz}Cl₂ montent. C’est une [o:{ox}oxydation].', 'Two chlorine atoms join, and bubbles of {gaz}Cl₂ rise. This is an [o:{ox}oxidation].']
    ],
      ligne: [['Anode : 2 Cl⁻ → Cl₂ + 2 e⁻ (E° de réduction : +1,36 V)', 'Anode: 2 Cl⁻ → Cl₂ + 2 e⁻ (reduction E°: +1.36 V)'], ['Dans une solution très salée, Cl⁻ s’oxyde avant l’eau. Dans une solution diluée, on obtient aussi du O₂.', 'In very salty water, Cl⁻ is oxidized before water. In a dilute solution, we also get O₂.']],
      question: { q: ['Pourquoi utilise-t-on une saumure très concentrée?', 'Why is a very concentrated brine used?'], choix: [['pour que Cl⁻ soit oxydé plutôt que l’eau', 'so that Cl⁻ is oxidized rather than water'], ['pour refroidir l’anode', 'to cool the anode'], ['pour que le sel se dépose', 'so that the salt settles']], bon: 0, oui: ['Oui! Sinon, une partie du courant produit du dioxygène.', 'Yes! Otherwise, part of the current makes oxygen.'], non: [0, ['Pas tout à fait. Pense à ce qui peut être oxydé.', 'Not quite. Think of what can be oxidized.'], ['Pas tout à fait. Le sel doit rester dissous.', 'Not quite. The salt must stay dissolved.']] } },
    { id: 3, titre: ['À la cathode, l’eau réagit', 'At the cathode, water reacts'], tag: ['réduction', 'reduction'], phrases: [
      ['Les ions {nap}sodium arrivent à la cathode, mais ils ne sont {non}pas réduits.', 'The {nap}sodium ions reach the cathode, but they are {non}not reduced.'],
      ['C’est l’{eau}eau qui reçoit les électrons. Il se forme du dihydrogène et des ions {oh}hydroxyde, OH⁻.', 'It is {eau}water that receives the electrons. Hydrogen and {oh}hydroxide ions, OH⁻, form.']
    ],
      ligne: [['Cathode : 2 H₂O + 2 e⁻ → H₂ + 2 OH⁻, E° = −0,83 V', 'Cathode: 2 H₂O + 2 e⁻ → H₂ + 2 OH⁻, E° = −0.83 V'], ['Na⁺ et OH⁻ restent dans l’eau : c’est une solution de NaOH.', 'Na⁺ and OH⁻ stay in the water: this is a solution of NaOH.']],
      predis: { avant: 0, vu: [1, 'eau'], q: ['Qu’est-ce qui sera réduit à la cathode?', 'What will be reduced at the cathode?'], choix: [['Na⁺, E° = −2,71 V', 'Na⁺, E° = −2.71 V'], ['Cl⁻', 'Cl⁻'], ['H₂O, E° = −0,83 V', 'H₂O, E° = −0.83 V']], bon: 2 },
      question: { q: ['On ajoute de la phénolphtaléine près de la cathode. Que voit-on?', 'Phenolphthalein is added near the cathode. What do we see?'], choix: [['rien ne change', 'nothing changes'], ['la solution devient rose', 'the solution turns pink'], ['la solution devient verte', 'the solution turns green']], bon: 1, oui: ['Oui! Les ions OH⁻ rendent la solution basique.', 'Yes! The OH⁻ ions make the solution basic.'], non: [['Pas tout à fait. Il se forme des ions OH⁻.', 'Not quite. OH⁻ ions form.'], 0, ['Pas tout à fait. La phénolphtaléine est rose en milieu basique.', 'Not quite. Phenolphthalein is pink in a basic solution.']] } },
    { id: 4, titre: ['Si tout se mélange', 'If everything mixes'], tag: ['eau de Javel', 'bleach'], phrases: [
      ['Sans séparation, le dichlore rencontre les ions OH⁻. Ils réagissent et donnent de l’eau de {jav}Javel.', 'Without a barrier, chlorine meets the OH⁻ ions. They react and give {jav}bleach.'],
      ['Pire encore, le dichlore et le dihydrogène forment un mélange {boum}explosif.', 'Worse, chlorine and hydrogen form an {boum}explosive mixture.']
    ],
      ligne: [['Cl₂ + 2 OH⁻ → ClO⁻ + Cl⁻ + H₂O', 'Cl₂ + 2 OH⁻ → ClO⁻ + Cl⁻ + H₂O'], ['On prépare parfois l’eau de Javel ainsi, exprès. Mais pour vendre du Cl₂ et du NaOH purs, il faut une barrière.', 'Bleach is sometimes made this way on purpose. But to sell pure Cl₂ and NaOH, a barrier is needed.']],
      question: { q: ['Dans la réaction Cl₂ + 2 OH⁻ → ClO⁻ + Cl⁻ + H₂O, que devient le chlore?', 'In the reaction Cl₂ + 2 OH⁻ → ClO⁻ + Cl⁻ + H₂O, what happens to chlorine?'], choix: [['il est seulement oxydé', 'it is only oxidized'], ['il est seulement réduit', 'it is only reduced'], ['un atome est oxydé, l’autre est réduit', 'one atom is oxidized, the other is reduced']], bon: 2, oui: ['Oui! Il passe de 0 à +1 dans ClO⁻, et de 0 à −1 dans Cl⁻.', 'Yes! It goes from 0 to +1 in ClO⁻, and from 0 to −1 in Cl⁻.'], non: [['Pas tout à fait. Regarde aussi l’ion Cl⁻.', 'Not quite. Look at the Cl⁻ ion too.'], ['Pas tout à fait. Calcule le nombre d’oxydation dans ClO⁻.', 'Not quite. Work out the oxidation number in ClO⁻.'], 0] } },
    { id: 5, titre: ['La membrane qui trie', 'The membrane that sorts'], tag: ['seul Na⁺ passe', 'only Na⁺ passes'], phrases: [
      ['Une fine [w:{mem}membrane] de plastique coupe la cellule en deux. Elle laisse passer les ions {na}Na⁺, mais pas les ions négatifs.', 'A thin plastic [w:{mem}membrane] cuts the cell in two. It lets {na}Na⁺ ions through, but not negative ions.'],
      ['À gauche, on récupère du {gau}Cl₂. À droite, du H₂ et une solution de {dro}NaOH presque sans sel.', 'On the left, we collect {gau}Cl₂. On the right, H₂ and a solution of {dro}NaOH with almost no salt.']
    ],
      ligne: [['Le passage de Na⁺ garde chaque côté électriquement neutre.', 'The flow of Na⁺ keeps each side electrically neutral.'], ['Elle joue le même rôle que le pont salin dans une pile.', 'It plays the same part as the salt bridge in a galvanic cell.']],
      question: { q: ['Pourquoi la membrane doit-elle bloquer OH⁻?', 'Why must the membrane block OH⁻?'], choix: [['pour que OH⁻ ne réagisse pas avec Cl₂', 'so that OH⁻ does not react with Cl₂'], ['pour arrêter le courant', 'to stop the current'], ['pour que l’eau ne gèle pas', 'so that the water does not freeze']], bon: 0, oui: ['Oui! On évite l’eau de Javel, et la soude reste du bon côté.', 'Yes! This avoids bleach, and the NaOH stays on the right side.'], non: [0, ['Pas tout à fait. Le courant doit passer, grâce à Na⁺.', 'Not quite. The current must flow, thanks to Na⁺.'], ['Pas tout à fait. Pense à l’étape 4.', 'Not quite. Think of step 4.']] } },
    { id: 6, titre: ['À quoi cela sert', 'What it is for'], tag: ['au quotidien', 'every day'], phrases: [
      ['Le chlore désinfecte l’eau de la plupart des {vil}villes du Canada. Il sert aussi à produire le plastique {pvc}PVC.', 'Chlorine disinfects the water of most {vil}cities in Canada. It is also used to make {pvc}PVC plastic.'],
      ['La soude sert à la production du {pap}papier, du {savon}savon et de l’alumine.', 'Sodium hydroxide is used to make {pap}paper, {savon}soap and alumina.']
    ],
      ligne: [['Traiter l’eau au chlore a fait reculer la typhoïde et le choléra.', 'Treating water with chlorine has pushed back typhoid and cholera.'], ['La soude pure est très corrosive, et le dichlore est un gaz toxique.', 'Pure sodium hydroxide is very corrosive, and chlorine is a toxic gas.']],
      predis: { avant: 0, vu: [0, 'vil'], q: ['Qu’est-ce qui rend l’eau du robinet sûre dans la plupart des villes?', 'What makes tap water safe in most cities?'], choix: [['de la soude', 'sodium hydroxide'], ['un peu de chlore', 'a little chlorine'], ['du sel', 'salt']], bon: 1 },
      question: { q: ['Quel produit de la cellule sert à nettoyer la bauxite?', 'Which product of the cell is used to clean bauxite?'], choix: [['le dichlore', 'chlorine'], ['le dihydrogène', 'hydrogen'], ['l’hydroxyde de sodium', 'sodium hydroxide']], bon: 2, oui: ['Oui! C’est l’étape de l’alumine, avant l’électrolyse de l’aluminium.', 'Yes! That is the alumina stage, before the electrolysis of aluminum.'], non: [['Pas tout à fait. Le chlore sert à désinfecter et à produire du PVC.', 'Not quite. Chlorine is used to disinfect and to make PVC.'], ['Pas tout à fait. Il faut une base forte.', 'Not quite. A strong base is needed.'], 0] } },
    { id: 7, titre: ['Le mercure de Dryden', 'The mercury of Dryden'], tag: ['une leçon amère', 'a hard lesson'], phrases: [
      ['Autrefois, la cathode était souvent du {hg}mercure liquide. À {dry}Dryden, en Ontario, une usine en a rejeté environ neuf tonnes dans la rivière, de 1962 à 1970.', 'The cathode used to be liquid {hg}mercury in many plants. In {dry}Dryden, Ontario, one plant released about nine tonnes of it into the river, from 1962 to 1970.'],
      ['Le mercure s’est accumulé dans les {poi}poissons. Les Premières Nations de Grassy Narrows et de Wabaseemoong en subissent {enc}encore les effets.', 'Mercury built up in the {poi}fish. The Grassy Narrows and Wabaseemoong First Nations {enc}still live with the effects.']
    ],
      ligne: [['La dernière usine au mercure du Canada a fermé en 2008. La membrane n’en utilise pas.', 'The last mercury plant in Canada closed in 2008. The membrane cell uses none.'], ['Choisir un procédé, c’est aussi choisir ce qu’on laisse derrière soi.', 'Choosing a process also means choosing what is left behind.']],
      question: { q: ['Pourquoi le mercure reste-t-il un danger si longtemps après la fermeture?', 'Why is mercury still a danger so long after the plant closed?'], choix: [['il continue de réagir avec le sel', 'it keeps reacting with salt'], ['il ne se dégrade pas et passe d’un être vivant à l’autre', 'it does not break down and moves from one living thing to another'], ['l’usine en ajoute chaque année', 'the plant adds some every year']], bon: 1, oui: ['Oui! Un élément ne se détruit pas. Il s’accumule dans la chaîne alimentaire.', 'Yes! An element cannot be destroyed. It builds up along the food chain.'], non: [['Pas tout à fait. Pense à la chaîne alimentaire.', 'Not quite. Think of the food chain.'], 0, ['Pas tout à fait. Les rejets ont cessé.', 'Not quite. The releases have stopped.']] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['À l’anode, on obtient du {b1}Cl₂. À la cathode, du H₂ et des ions {b2}OH⁻.', 'At the anode, we get {b1}Cl₂. At the cathode, H₂ and {b2}OH⁻ ions.'],
      ['La membrane laisse passer {b3}Na⁺ et garde les produits {b4}séparés, sans mercure.', 'The membrane lets {b3}Na⁺ through and keeps the products {b4}apart, without mercury.']
    ] }
  ],
  buts: [
    ['écrire l’équation globale de l’électrolyse chlore-soude', 'write the overall equation of the chlor-alkali process', 1],
    ['expliquer pourquoi Cl⁻ est oxydé à l’anode', 'explain why Cl⁻ is oxidized at the anode', 2],
    ['expliquer pourquoi l’eau est réduite à la cathode', 'explain why water is reduced at the cathode', 3],
    ['décrire le rôle de la membrane', 'describe the role of the membrane', 5],
    ['nommer des utilisations du chlore et de la soude', 'name uses of chlorine and sodium hydroxide', 6],
    ['évaluer les effets de ce procédé sur la société et l’environnement', 'assess the effects of this process on society and the environment', 7]
  ],
  comprendre: [
    { id: 'procedes', titre: ['Trois façons de séparer', 'Three ways to separate'], html: [
      '<div class="defile"><table><thead><tr><th>Cellule</th><th>Comment elle sépare</th><th>Problème</th></tr></thead><tbody><tr><td>À mercure</td><td>Le sodium se dissout dans une cathode de mercure liquide, puis réagit avec l’eau dans un autre bassin.</td><td>Des rejets de mercure, un poison durable</td></tr><tr><td>À diaphragme</td><td>Une paroi poreuse ralentit le mélange. Elle a longtemps contenu de l’amiante.</td><td>La soude contient encore du sel.</td></tr><tr><td>À membrane</td><td>Un plastique spécial ne laisse passer que Na⁺.</td><td>Il faut une saumure très pure, et la membrane coûte cher.</td></tr></tbody></table></div>',
      '<div class="defile"><table><thead><tr><th>Cell</th><th>How it separates</th><th>Problem</th></tr></thead><tbody><tr><td>Mercury</td><td>Sodium dissolves in a cathode of liquid mercury, then reacts with water in another tank.</td><td>Mercury releases, a lasting poison</td></tr><tr><td>Diaphragm</td><td>A porous wall slows the mixing. For a long time it contained asbestos.</td><td>The sodium hydroxide still contains salt.</td></tr><tr><td>Membrane</td><td>A special plastic lets only Na⁺ through.</td><td>It needs very pure brine, and the membrane is expensive.</td></tr></tbody></table></div>'] },
    { id: 'tension', titre: ['Quelle tension faut-il?', 'What voltage is needed?'], html: [
      '<p>E°(cellule) = E°(cathode) − E°(anode) = −0,83 − 1,36 = −2,19 V. Il faut donc plus de 2,19 V. En usine, on applique un peu plus de 3 V, car il faut aussi vaincre la résistance de la solution et de la membrane.</p><p>Pour 1 tonne de NaOH, il faut environ 2500 kWh. C’est une des industries qui consomment le plus d’électricité.</p>',
      '<p>E°(cell) = E°(cathode) − E°(anode) = −0.83 − 1.36 = −2.19 V. So more than 2.19 V is needed. In a plant, a little over 3 V is applied, because the resistance of the solution and of the membrane must be overcome too.</p><p>Making 1 tonne of NaOH takes about 2500 kWh. This is one of the industries that use the most electricity.</p>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Croire qu’il se forme du sodium.</b> Dans l’eau, Na⁺ n’est pas réduit. Pour avoir du sodium, il faut du NaCl fondu, sans eau.</li><li><b>Confondre chlorure et dichlore.</b> Cl⁻ est dans le sel de table. Cl₂ est un gaz toxique.</li><li><b>Mélanger des produits à la maison.</b> L’eau de Javel avec un produit acide libère du dichlore. Ne le fais jamais.</li></ul>',
      '<ul><li><b>Thinking sodium metal forms.</b> In water, Na⁺ is not reduced. To get sodium, we need molten NaCl, without water.</li><li><b>Mixing up chloride and chlorine.</b> Cl⁻ is in table salt. Cl₂ is a toxic gas.</li><li><b>Mixing cleaning products at home.</b> Bleach with an acidic product releases chlorine gas. Never do this.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'commandes', titre: ['Prépare la commande', 'Fill the order'], texte: ['Choisis une commande : 20 kg de soude pure, ou 20 kg d’eau de Javel. Règle ensuite la cellule. Une seconde représente dix minutes.', 'Choose an order: 20 kg of pure sodium hydroxide, or 20 kg of bleach. Then set the cell. One second stands for ten minutes.'] },
    { type: 'nommer', titre: ['Nomme les parties de la cellule', 'Name the parts of the cell'], image: 'cellule', points: [
      [-3.35, -.4, ['l’anode', 'the anode'], ['Cl⁻ y est oxydé en Cl₂.', 'Cl⁻ is oxidized to Cl₂ there.']],
      [3.35, -.4, ['la cathode', 'the cathode'], ['L’eau y est réduite.', 'Water is reduced there.']],
      [0, -.3, ['la membrane', 'the membrane'], ['Elle laisse passer seulement Na⁺.', 'It lets only Na⁺ through.']],
      [-1.7, -2.4, ['la saumure', 'the brine'], ['De l’eau très salée.', 'Very salty water.']],
      [1.7, -2.4, ['la solution de soude', 'the sodium hydroxide solution'], ['Elle contient Na⁺ et OH⁻.', 'It contains Na⁺ and OH⁻.']]] },
    { type: 'trier', titre: ['De quel côté?', 'Which side?'], boites: [['anode', 'anode'], ['cathode', 'cathode']], items: [
      [['Cl₂ se dégage', 'Cl₂ is released'], 0, ['2 Cl⁻ → Cl₂ + 2 e⁻', '2 Cl⁻ → Cl₂ + 2 e⁻']],
      [['la solution devient basique', 'the solution becomes basic'], 1, ['Des ions OH⁻ se forment.', 'OH⁻ ions form.']],
      [['H₂ se dégage', 'H₂ is released'], 1, ['L’eau est réduite.', 'Water is reduced.']],
      [['on verse la saumure', 'brine is added'], 0, ['Il faut des ions Cl⁻ de ce côté.', 'Cl⁻ ions are needed on this side.']],
      [['les ions Na⁺ arrivent à travers la membrane', 'Na⁺ ions arrive through the membrane'], 1, ['Les cations vont vers la cathode.', 'Cations go to the cathode.']],
      [['relié à la borne + du générateur', 'connected to the + terminal of the power supply'], 0, ['En électrolyse, l’anode est la borne +.', 'In electrolysis, the anode is the + terminal.']]] },
    { type: 'equation', titre: ['Équilibre', 'Balance'], items: [
      { e: 'NaCl + H₂O → Cl₂ + H₂ + NaOH', rep: [2, 2, 1, 1, 2], explique: ['Commence par le chlore, puis le sodium.', 'Start with chlorine, then sodium.'] },
      { e: 'H₂O + e⁻ → H₂ + OH⁻', rep: [2, 2, 1, 2], explique: ['Deux électrons donnent un H₂ et deux OH⁻.', 'Two electrons give one H₂ and two OH⁻.'] },
      { e: 'Cl₂ + OH⁻ → ClO⁻ + Cl⁻ + H₂O', rep: [1, 2, 1, 1, 1], explique: ['Deux charges négatives de chaque côté.', 'Two negative charges on each side.'] }] },
    { type: 'calcul', titre: ['Une cellule en chiffres', 'A cell in numbers'], texte: ['F = 96 485 C/mol. M(Cl₂) = 70,90 g/mol, M(NaOH) = 40,00 g/mol.', 'F = 96,485 C/mol. M(Cl₂) = 70.90 g/mol, M(NaOH) = 40.00 g/mol.'], items: [
      { q: ['Une cellule reçoit 10 000 A pendant une heure. Quelle masse de NaOH produit-elle?', 'A cell receives 10,000 A for one hour. What mass of NaOH does it make?'], rep: 14.9, tol: 0.01, unite: ['kg', 'kg'], explique: ['n(e⁻) = 36 000 000 ÷ 96 485 = 373 mol = n(NaOH), donc 14,9 kg', 'n(e⁻) = 36,000,000 ÷ 96,485 = 373 mol = n(NaOH), so 14.9 kg'] },
      { q: ['Quelle masse de Cl₂ se forme en même temps?', 'What mass of Cl₂ forms at the same time?'], rep: 13.2, tol: 0.011, unite: ['kg', 'kg'], explique: ['n(Cl₂) = 373 ÷ 2 = 187 mol, donc 13,2 kg', 'n(Cl₂) = 373 ÷ 2 = 187 mol, so 13.2 kg'] },
      { q: ['Quelle tension minimale faut-il, selon E° = −0,83 V et +1,36 V?', 'What minimum voltage is needed, from E° = −0.83 V and +1.36 V?'], rep: 2.19, tol: 0.0023, unite: ['V', 'V'], explique: ['1,36 + 0,83 = 2,19 V', '1.36 + 0.83 = 2.19 V'] }] },
    { type: 'ecrit', titre: ['Prends position', 'Take a position'], items: [
      [['Le chlore sauve des vies et peut en détruire. Explique cette phrase avec deux exemples.', 'Chlorine saves lives and can destroy them. Explain this sentence with two examples.'], ['Il désinfecte l’eau et a fait reculer la typhoïde et le choléra. Mais Cl₂ est un gaz toxique, et l’ancien procédé au mercure a empoisonné des rivières et des communautés, comme Grassy Narrows.', 'It disinfects water and has pushed back typhoid and cholera. But Cl₂ is a toxic gas, and the old mercury process poisoned rivers and communities, such as Grassy Narrows.']],
      [['Pourquoi ne remplace-t-on pas la membrane par une plaque de verre?', 'Why not replace the membrane with a sheet of glass?'], ['Le verre bloquerait aussi Na⁺. Les charges s’accumuleraient de chaque côté et le courant s’arrêterait.', 'Glass would also block Na⁺. Charges would build up on each side and the current would stop.']]] }
  ],
  quiz: [
    { q: ['Quels sont les trois produits de l’électrolyse de la saumure?', 'What are the three products of the electrolysis of brine?'], choix: [['Na, Cl₂ et O₂', 'Na, Cl₂ and O₂'], ['Cl₂, H₂ et NaOH', 'Cl₂, H₂ and NaOH'], ['HCl, O₂ et Na', 'HCl, O₂ and Na']], bon: 1, oui: ['Oui. Trois produits utiles, d’un seul coup.', 'Yes. Three useful products at once.'], non: ['Cl₂, H₂ et NaOH.', 'Cl₂, H₂ and NaOH.'], voir: 1 },
    { q: ['À l’anode, quel ion est oxydé?', 'At the anode, which ion is oxidized?'], choix: [['Cl⁻', 'Cl⁻'], ['Na⁺', 'Na⁺'], ['OH⁻', 'OH⁻']], bon: 0, oui: ['Oui. 2 Cl⁻ → Cl₂ + 2 e⁻.', 'Yes. 2 Cl⁻ → Cl₂ + 2 e⁻.'], non: ['Cl⁻ : il donne du Cl₂.', 'Cl⁻: it gives Cl₂.'], voir: 2 },
    { q: ['Pourquoi Na⁺ n’est-il pas réduit dans l’eau?', 'Why is Na⁺ not reduced in water?'], choix: [['il est trop gros', 'it is too big'], ['il reste à l’anode', 'it stays at the anode'], ['l’eau est réduite plus facilement', 'water is reduced more easily']], bon: 2, oui: ['Oui. −0,83 V est plus haut que −2,71 V.', 'Yes. −0.83 V is higher than −2.71 V.'], non: ['L’eau est réduite plus facilement : −0,83 V contre −2,71 V.', 'Water is reduced more easily: −0.83 V against −2.71 V.'], voir: 3 },
    { q: ['Que forment Cl₂ et OH⁻ s’ils se rencontrent?', 'What do Cl₂ and OH⁻ form if they meet?'], choix: [['de l’eau de Javel', 'bleach'], ['du sodium', 'sodium'], ['du dioxygène pur', 'pure oxygen']], bon: 0, oui: ['Oui. L’ion ClO⁻ est l’ingrédient actif.', 'Yes. The ClO⁻ ion is the active ingredient.'], non: ['De l’eau de Javel, qui contient ClO⁻.', 'Bleach, which contains ClO⁻.'], voir: 4 },
    { q: ['Quel ion traverse la membrane?', 'Which ion goes through the membrane?'], choix: [['Cl⁻', 'Cl⁻'], ['OH⁻', 'OH⁻'], ['Na⁺', 'Na⁺']], bon: 2, oui: ['Oui. Elle bloque les ions négatifs.', 'Yes. It blocks negative ions.'], non: ['Na⁺ seulement. Les ions négatifs sont bloqués.', 'Only Na⁺. Negative ions are blocked.'], voir: 5 },
    { q: ['Dans une pile, qu’est-ce qui joue un rôle semblable à la membrane?', 'In a galvanic cell, what plays a part similar to the membrane?'], choix: [['le voltmètre', 'the voltmeter'], ['le pont salin', 'the salt bridge'], ['le fil', 'the wire']], bon: 1, oui: ['Oui. Les deux laissent passer des ions et gardent les solutions séparées.', 'Yes. Both let ions through and keep the solutions apart.'], non: ['Le pont salin : des ions passent, les solutions restent séparées.', 'The salt bridge: ions pass, the solutions stay apart.'], voir: 5 },
    { q: ['Lequel est produit à partir du chlore?', 'Which one is made from chlorine?'], choix: [['le PVC', 'PVC'], ['l’acier', 'steel'], ['le verre', 'glass']], bon: 0, oui: ['Oui. On l’utilise surtout pour les tuyaux.', 'Yes. It is used mostly for pipes.'], non: ['Le PVC, le plastique des tuyaux.', 'PVC, the plastic of pipes.'], voir: 6 },
    { q: ['Qu’est-ce qui a contaminé la rivière en aval de Dryden?', 'What contaminated the river downstream from Dryden?'], choix: [['le sel', 'salt'], ['le PVC', 'PVC'], ['le mercure', 'mercury']], bon: 2, oui: ['Oui. Il servait de cathode dans l’usine.', 'Yes. It was the cathode in the plant.'], non: ['Le mercure, qui servait de cathode.', 'Mercury, which served as the cathode.'], voir: 7 }
  ],
  loin: [
    { id: 'grassy', titre: ['Grassy Narrows et Wabaseemoong', 'Grassy Narrows and Wabaseemoong'], html: [
      '<p>L’usine de chlore de Dryden fournissait de quoi blanchir le papier. Elle se trouvait à environ 130 km en amont de Grassy Narrows, une communauté anishinaabe. En 1970, l’Ontario a interdit la pêche commerciale dans ces rivières : les poissons contenaient de 10 à 50 fois plus de mercure que ceux des cours d’eau voisins. La communauté a perdu d’un coup sa principale source de revenu et un aliment de base.</p><p>Un rapport de 2016 indique que plus de 90 % des gens de Grassy Narrows et de Wabaseemoong (Whitedog) ont des symptômes liés au mercure. En 2017, l’Ontario a promis 85 millions de dollars pour nettoyer les rivières. Le gouvernement fédéral s’est engagé à construire des centres de soins. Des avis demandent encore de limiter la consommation de poisson.</p>',
      '<p>The Dryden chlorine plant supplied what was needed to bleach paper. It was about 130 km upstream from Grassy Narrows, an Anishinaabe community. In 1970, Ontario banned commercial fishing in these rivers: the fish contained 10 to 50 times more mercury than those of nearby waterways. The community lost its main source of income and a staple food all at once.</p><p>A 2016 report states that more than 90% of people in Grassy Narrows and Wabaseemoong (Whitedog) have symptoms linked to mercury. In 2017, Ontario promised 85 million dollars to clean up the rivers. The federal government committed to building care centres. Advisories still ask people to limit how much fish they eat.</p>'] },
    { id: 'eaupotable', titre: ['Du chlore dans l’eau, est-ce sûr?', 'Chlorine in water, is it safe?'], html: [
      '<p>En Amérique du Nord, une première ville a ajouté du chlore à son eau de façon continue en 1908. Aujourd’hui, la plupart des villes canadiennes le font. Le chlore peut réagir avec des restes de plantes dans l’eau et former des sous-produits indésirables. Santé Canada fixe donc des limites. Les données montrent que les avantages dépassent largement les risques.</p>',
      '<p>In North America, a first city added chlorine to its water continuously in 1908. Today, most Canadian cities do. Chlorine can react with plant remains in water and form unwanted by-products. So Health Canada sets limits. The data show that the benefits are far greater than the risks.</p>'] }
  ],
  sources: [
    ['OpenStax, Chemistry 2e, 17.7 Electrolysis', 'https://openstax.org/books/chemistry-2e/pages/17-7-electrolysis'],
    ['Wikipédia (en anglais), Chloralkali process', 'https://en.wikipedia.org/wiki/Chloralkali_process'],
    ['Wikipédia (en anglais), Chlorine', 'https://en.wikipedia.org/wiki/Chlorine'],
    ['HealthLink BC, Drinking water chlorination facts', 'https://www.healthlinkbc.ca/healthlinkbc-files/drinking-water-chlorination-facts'],
    ['L’Encyclopédie canadienne (en anglais), Grassy Narrows', 'https://thecanadianencyclopedia.ca/index.php/en/article/grassy-narrows'],
    ['Gouvernement de l’Ontario, pollution par le mercure dans les rivières English et Wabigoon', 'https://www.ontario.ca/page/mercury-contamination-english-and-wabigoon-rivers-near-grassy-narrows-wabaseemoong-independent-nations'],
    ['Gazette du Canada, règlement sur les fabriques de chlore au mercure (2019)', 'https://gazette.gc.ca/rp-pr/p2/2019/2019-04-17/html/sor-dors88-eng.html']
  ],
  dire: { fr: { 'NaOH': 'enne a o ache', 'Narrows': 'naroze', 'Grassy': 'grassi', 'Wabaseemoong': 'ouabassimoune' }, en: { 'live': 'liv', 'Wabaseemoong': 'wahba see moong' } }
};
