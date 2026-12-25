const LECON = {
  volet: 'E', rang: 50, outils: 'equilibre',
  titre: ['Le principe de Le Chatelier : la concentration', 'Le Chatelier’s principle: concentration'], court: ['Le Chatelier : concentration', 'Le Chatelier: concentration'],
  intro: ['On ajoute ou on enlève une substance. Le système réagit, et la couleur nous dit dans quel sens.', 'We add or remove a substance. The system responds, and the colour tells us which way.'],
  codes: 'E1.3, E2.1, E2.5',
  vignette: [3, 2, 'fonce'],
  couleurs: { p: '#b3261e', r: '#1f55e0' },
  blocs: [
    [['Le système', 'The system'], '#ffe3a8', [1]],
    [['Le principe', 'The principle'], '#ffc9c2', [2, 3, 4]],
    [['Voir et vérifier', 'Seeing and checking'], '#cfe0ff', [5, 6]],
    [['S’en servir', 'Using it'], '#c9efd9', [7]]
  ],
  scenes: [
    { id: 0, titre: ['Le principe de Le Chatelier', 'Le Chatelier’s principle'], phrases: [
      ['Cette solution est à l’{eq}équilibre. Sa couleur ne change plus.', 'This solution is at {eq}equilibrium. Its colour no longer changes.'],
      ['On ajoute quelques gouttes {gouttes}incolores, et elle {fonce}fonce aussitôt.', 'We add a few {gouttes}colourless drops, and it {fonce}darkens at once.'],
      ['Peut-on prévoir ce changement? Oui, avec un {principe}principe énoncé en 1884.', 'Can we predict this change? Yes, with a {principe}principle stated in 1884.']
    ] },
    { id: 1, titre: ['Un équilibre en couleur', 'An equilibrium in colour'], tag: ['FeSCN²⁺, rouge', 'FeSCN²⁺, red'], phrases: [
      ['Un ion {fe}Fe³⁺ et un ion {scn}SCN⁻ s’unissent et forment un ion [p:{p}rouge].', 'An {fe}Fe³⁺ ion and an {scn}SCN⁻ ion join and form a [p:{p}red] ion.'],
      ['Ailleurs, des ions rouges se {defait}défont. À l’équilibre, les deux vont à la même {vitesse}vitesse.', 'Elsewhere, red ions come {defait}apart. At equilibrium, both happen at the same {vitesse}rate.'],
      ['Plus il y a d’ions rouges, plus la solution est {foncee}foncée. La couleur nous sert de guide.', 'The more red ions there are, the {foncee}darker the solution. The colour is our guide.']
    ],
      ligne: [['Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺, un ion rouge foncé.', 'Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺, a dark red ion.'], ['On voit l’équilibre se déplacer à l’œil nu.', 'We can see the equilibrium shift with our own eyes.']],
      question: { q: ['La solution devient plus pâle. Que s’est-il passé?', 'The solution becomes paler. What happened?'], choix: [['il y a moins de FeSCN²⁺', 'there is less FeSCN²⁺'], ['il y a plus de FeSCN²⁺', 'there is more FeSCN²⁺'], ['K~c~ a changé', 'K~c~ has changed']], bon: 0, oui: ['Oui! C’est lui qui donne la couleur rouge.', 'Yes! It gives the red colour.'], non: [0, ['Pas tout à fait. Quel ion donne la couleur rouge?', 'Not quite. Which ion gives the red colour?'], ['Pas tout à fait. La température est restée la même.', 'Not quite. The temperature stayed the same.']] } },
    { id: 2, titre: ['Le principe', 'The principle'], tag: ['réduire le changement', 'reducing the change'], phrases: [
      ['Quand on {derange}dérange un système à l’équilibre, il réagit dans le sens qui {reduit}réduit ce changement.', 'When we {derange}disturb a system at equilibrium, it responds in the direction that {reduit}reduces the change.'],
      ['C’est le [w:{nom}principe de Le Chatelier].', 'This is [w:{nom}Le Chatelier’s principle].'],
      ['On ajoute une substance : le système en {consomme}consomme. On en enlève : il en {refait}refait.', 'We add a substance: the system {consomme}uses some up. We remove some: it {refait}makes more.']
    ],
      ligne: [['Le système s’oppose à ce qu’on lui fait.', 'The system works against what we do to it.'], ['On peut prévoir le sens sans calcul.', 'We can predict the direction without calculating.']],
      question: { q: ['« Réduire le changement » veut dire que…', '“Reducing the change” means that…'], choix: [['tout redevient comme avant', 'everything goes back to how it was'], ['le changement est seulement diminué', 'the change is only made smaller'], ['rien ne bouge', 'nothing moves']], bon: 1, oui: ['Oui! Une partie de l’ajout reste.', 'Yes! Part of what we added remains.'], non: [['Pas tout à fait. Regarde la barre après l’ajout : revient-elle au départ?', 'Not quite. Look at the bar after the addition: does it go back to the start?'], 0, ['Pas tout à fait. La barre bouge deux fois.', 'Not quite. The bar moves twice.']] } },
    { id: 3, titre: ['Ajouter un réactif', 'Adding a reactant'], tag: ['on ajoute SCN⁻', 'we add SCN⁻'], phrases: [
      ['Ajoutons des ions {ajout}SCN⁻. Il y en a maintenant {trop}trop pour l’équilibre.', 'Let’s add {ajout}SCN⁻ ions. There are now {trop}too many for equilibrium.'],
      ['La réaction va vers la {droite}droite et en consomme.', 'The reaction goes to the {droite}right and uses some up.'],
      ['Il se forme des ions rouges, et la solution {fonce}fonce.', 'Red ions form, and the solution {fonce}darkens.'],
      ['Il reste quand même plus de SCN⁻ qu’{avant}avant l’ajout.', 'There is still more SCN⁻ than {avant}before the addition.']
    ],
      ligne: [['Plus de réactif : la réaction va vers la droite.', 'More reactant: the reaction goes to the right.'], ['On obtient plus de produit.', 'We get more product.']],
      predis: { avant: 1, vu: [2, 'fonce'], q: ['On vient d’ajouter SCN⁻. Que va faire la couleur?', 'We have just added SCN⁻. What will the colour do?'], choix: [['pâlir', 'get paler'], ['rester pareille', 'stay the same'], ['foncer', 'get darker']], bon: 2 },
      question: { q: ['Pendant ce déplacement, que fait la quantité de Fe³⁺ libre?', 'During this shift, what happens to the amount of free Fe³⁺?'], choix: [['elle augmente', 'it increases'], ['elle ne change pas', 'it does not change'], ['elle diminue', 'it decreases']], bon: 2, oui: ['Oui! Chaque ion rouge formé en utilise un.', 'Yes! Each red ion that forms uses one.'], non: [['Pas tout à fait. On n’a pas ajouté de fer.', 'Not quite. We did not add any iron.'], ['Pas tout à fait. De quoi est fait un ion rouge?', 'Not quite. What is a red ion made of?'], 0] } },
    { id: 4, titre: ['Enlever un réactif', 'Removing a reactant'], tag: ['on enlève SCN⁻', 'we remove SCN⁻'], phrases: [
      ['Dans un autre tube, ajoutons des ions {ag}Ag⁺. Ils capturent des SCN⁻ et forment un solide {blanc}blanc.', 'In another tube, let’s add {ag}Ag⁺ ions. They capture SCN⁻ and form a {blanc}white solid.'],
      ['Il {manque}manque de SCN⁻. La réaction va vers la {gauche}gauche et en refait.', '{manque}SCN⁻ is now lacking. The reaction goes to the {gauche}left and makes more.'],
      ['Des ions rouges se défont, et la solution {palit}pâlit.', 'Red ions come apart, and the solution gets {palit}paler.']
    ],
      ligne: [['Moins de réactif : la réaction va vers la gauche.', 'Less reactant: the reaction goes to the left.'], ['On perd du produit.', 'We lose product.']],
      question: { q: ['L’ion Ag⁺ n’est pas dans l’équation. Pourquoi change-t-il l’équilibre?', 'Ag⁺ is not in the equation. Why does it change the equilibrium?'], choix: [['il réagit avec le fer', 'it reacts with the iron'], ['il retire des ions SCN⁻ de la solution', 'it takes SCN⁻ ions out of the solution'], ['il change K~c~', 'it changes K~c~']], bon: 1, oui: ['Oui! Il agit sur une substance qui, elle, est dans l’équation.', 'Yes! It acts on a substance that is in the equation.'], non: [['Pas tout à fait. Quel ion se retrouve dans le solide blanc?', 'Not quite. Which ion ends up in the white solid?'], 0, ['Pas tout à fait. Seule la température change K~c~.', 'Not quite. Only temperature changes K~c~.']] } },
    { id: 5, titre: ['Le changement sur un graphique', 'The change on a graph'], tag: ['un saut, puis un plateau', 'a jump, then a plateau'], phrases: [
      ['Voici les concentrations pendant l’ajout. Celle de [r:SCN⁻] fait un {saut}saut.', 'Here are the concentrations during the addition. The [r:SCN⁻] one {saut}jumps.'],
      ['Ensuite, les courbes {bougent}bougent ensemble : deux descendent, une monte.', 'Then the curves {bougent}move together: two go down, one goes up.'],
      ['Tout redevient {plat}plat. C’est un nouvel équilibre, avec la même {k}K~c~.', 'Everything is {plat}flat again. This is a new equilibrium, with the same {k}K~c~.']
    ],
      ligne: [['Un saut montre ce qu’on a fait, une pente montre la réponse.', 'A jump shows what we did, a slope shows the response.'], ['On reconnaît la cause et l’effet.', 'We can tell cause from effect.']],
      question: { q: ['Sur un graphique, une seule courbe descend d’un coup, tout droit. Qu’a-t-on fait?', 'On a graph, a single curve drops suddenly, straight down. What was done?'], choix: [['on a retiré cette substance', 'that substance was removed'], ['on a ajouté un catalyseur', 'a catalyst was added'], ['on a attendu plus longtemps', 'more time went by']], bon: 0, oui: ['Oui! Un saut vertical vient toujours de l’extérieur.', 'Yes! A vertical jump always comes from outside.'], non: [0, ['Pas tout à fait. Un catalyseur ne change aucune concentration à l’équilibre.', 'Not quite. A catalyst changes no concentration at equilibrium.'], ['Pas tout à fait. À l’équilibre, attendre ne change rien.', 'Not quite. At equilibrium, waiting changes nothing.']] } },
    { id: 6, titre: ['Jaune, orange, jaune', 'Yellow, orange, yellow'], tag: ['aller et retour', 'there and back'], phrases: [
      ['Autre exemple : l’ion chromate est {jaune}jaune, l’ion dichromate est {orange}orange.', 'Another example: the chromate ion is {jaune}yellow, the dichromate ion is {orange}orange.'],
      ['On verse un {acide}acide, qui apporte des ions H₃O⁺. La réaction va vers la droite, vers l’{o2}orange.', 'We pour in an {acide}acid, which brings H₃O⁺ ions. The reaction goes to the right, toward {o2}orange.'],
      ['Une {base}base enlève ces ions. La réaction revient vers la gauche, et le {j2}jaune aussi.', 'A {base}base removes these ions. The reaction comes back to the left, and so does the {j2}yellow.']
    ],
      ligne: [['L’acide pousse vers l’orange, la base ramène le jaune.', 'Acid pushes toward orange, base brings the yellow back.'], ['Un équilibre se déplace dans les deux sens.', 'An equilibrium can shift both ways.']],
      question: { q: ['Pourquoi la base ramène-t-elle le jaune?', 'Why does the base bring the yellow back?'], choix: [['elle est jaune', 'it is yellow'], ['elle ajoute du chromate', 'it adds chromate'], ['elle enlève des ions H₃O⁺, un réactif', 'it removes H₃O⁺ ions, a reactant']], bon: 2, oui: ['Oui! La réaction en refait, donc elle va vers la gauche.', 'Yes! The reaction makes more, so it goes to the left.'], non: [['Pas tout à fait. La base est incolore.', 'Not quite. The base is colourless.'], ['Pas tout à fait. Avec quoi réagit une base?', 'Not quite. What does a base react with?'], 0] } },
    { id: 7, titre: ['Obtenir plus de produit', 'Getting more product'], tag: ['retirer un produit', 'removing a product'], phrases: [
      ['Ce principe est {utile}utile : on peut forcer une réaction à aller plus loin.', 'This principle is {utile}useful: we can force a reaction to go further.'],
      ['Quand on fabrique un {ester}ester, on enlève l’{eau}eau à mesure qu’elle se forme.', 'When we make an {ester}ester, we remove the {eau}water as it forms.'],
      ['Chaque fois, la réaction repart vers la droite. À la fin, il reste très {peu}peu de réactif.', 'Each time, the reaction starts again to the right. In the end, very {peu}little reactant is left.']
    ],
      ligne: [['Retirer un produit fait avancer la réaction.', 'Removing a product moves the reaction forward.'], ['On gaspille moins de réactif.', 'Less reactant is wasted.']],
      question: { q: ['Autre façon d’obtenir plus d’ester à partir du même acide?', 'Another way to get more ester from the same acid?'], choix: [['ajouter de l’eau', 'add water'], ['mettre plus d’alcool', 'use more alcohol'], ['ajouter un catalyseur', 'add a catalyst']], bon: 1, oui: ['Oui! Un excès du réactif le moins cher est très courant.', 'Yes! Using an excess of the cheaper reactant is very common.'], non: [['Pas tout à fait. L’eau est un produit de cette réaction.', 'Not quite. Water is a product of this reaction.'], 0, ['Pas tout à fait. Il accélère la réaction sans changer où elle s’arrête.', 'Not quite. It speeds up the reaction without changing where it stops.']] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['On {ajoute}ajoute : la réaction en consomme. On {enleve}enlève : la réaction en refait.', 'We {ajoute}add: the reaction uses some up. We {enleve}remove: the reaction makes more.'],
      ['Le système trouve un nouvel {eq}équilibre, et K~c~ ne {k}change pas.', 'The system finds a new {eq}equilibrium, and K~c~ does {k}not change.']
    ] }
  ],
  buts: [
    ['énoncer le principe de Le Chatelier', 'state Le Chatelier’s principle', 2],
    ['prédire l’effet d’un ajout ou d’un retrait', 'predict the effect of adding or removing a substance', 3],
    ['expliquer un changement de couleur par un déplacement d’équilibre', 'explain a colour change by a shift in equilibrium', 4],
    ['lire un graphique de concentration après un changement', 'read a concentration graph after a change', 5],
    ['donner une façon d’augmenter la quantité de produit', 'give a way to increase the amount of product', 7]
  ],
  comprendre: [
    { id: 'pourquoi', titre: ['Pourquoi cela marche-t-il?', 'Why does it work?'], html: [
      '<p>Le système ne « veut » rien. Quand on ajoute un réactif, les collisions entre réactifs deviennent plus fréquentes. La réaction directe accélère, mais pas l’inverse, du moins au début. Il se forme donc plus de produit, jusqu’à ce que les deux vitesses soient de nouveau égales.</p><p>Le quotient réactionnel raconte la même histoire : l’ajout fait passer Q sous K~c~, et la réaction ramène Q à K~c~.</p>',
      '<p>The system does not “want” anything. When we add a reactant, collisions between reactants become more frequent. The forward reaction speeds up, but not the reverse one, at least at first. So more product forms, until both rates are equal again.</p><p>The reaction quotient tells the same story: the addition takes Q below K~c~, and the reaction brings Q back to K~c~.</p>'] },
    { id: 'tableau', titre: ['Les quatre cas', 'The four cases'], html: [
      '<div class="defile"><table><thead><tr><th>Ce qu’on fait</th><th>Sens</th><th>Pourquoi</th></tr></thead><tbody><tr><th>ajouter un réactif</th><td>vers la droite</td><td>pour en consommer</td></tr><tr><th>retirer un réactif</th><td>vers la gauche</td><td>pour en refaire</td></tr><tr><th>ajouter un produit</th><td>vers la gauche</td><td>pour en consommer</td></tr><tr><th>retirer un produit</th><td>vers la droite</td><td>pour en refaire</td></tr></tbody></table></div><p>Ajouter un solide ou un liquide pur ne déplace rien : sa concentration ne change pas.</p>',
      '<div class="defile"><table><thead><tr><th>What we do</th><th>Direction</th><th>Why</th></tr></thead><tbody><tr><th>add a reactant</th><td>to the right</td><td>to use some up</td></tr><tr><th>remove a reactant</th><td>to the left</td><td>to make more</td></tr><tr><th>add a product</th><td>to the left</td><td>to use some up</td></tr><tr><th>remove a product</th><td>to the right</td><td>to make more</td></tr></tbody></table></div><p>Adding a pure solid or liquid shifts nothing: its concentration does not change.</p>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Croire que K~c~ change.</b> Les concentrations changent, le rapport revient au même.</li><li><b>Croire que tout revient comme avant.</b> Le système réduit le changement, il ne l’efface pas.</li><li><b>Oublier les réactions voisines.</b> Une substance absente de l’équation peut capturer un des ions, comme Ag⁺ avec SCN⁻.</li></ul>',
      '<ul><li><b>Thinking that K~c~ changes.</b> The concentrations change, the ratio returns to the same value.</li><li><b>Thinking that everything goes back to how it was.</b> The system reduces the change, it does not erase it.</li><li><b>Forgetting side reactions.</b> A substance that is not in the equation can capture one of the ions, as Ag⁺ does with SCN⁻.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'tube', titre: ['Change la couleur du tube', 'Change the colour of the tube'], texte: ['Ajoute des ions ou retires-en. Prédis la couleur avant chaque clic.', 'Add ions or remove some. Predict the colour before each click.'] },
    { type: 'perso', id: 'ester', titre: ['Le plus d’ester possible', 'As much ester as possible'], texte: ['Tu as 1,00 mol d’acide. Choisis la quantité d’alcool, puis retire l’eau quand tu veux.', 'You have 1.00 mol of acid. Choose the amount of alcohol, then remove the water whenever you like.'] },
    { type: 'trier', titre: ['Quel sens?', 'Which way?'], texte: ['N₂ + 3 H₂ ⇌ 2 NH₃ est à l’équilibre.', 'N₂ + 3 H₂ ⇌ 2 NH₃ is at equilibrium.'], boites: [['vers la droite', 'to the right'], ['vers la gauche', 'to the left']], items: [
      [['On ajoute du N₂.', 'N₂ is added.'], 0, ['La réaction en consomme.', 'The reaction uses some up.']],
      [['On retire du H₂.', 'H₂ is removed.'], 1, ['La réaction en refait.', 'The reaction makes more.']],
      [['On ajoute du NH₃.', 'NH₃ is added.'], 1, ['La réaction en consomme.', 'The reaction uses some up.']],
      [['On retire le NH₃ à mesure.', 'NH₃ is removed as it forms.'], 0, ['La réaction en refait.', 'The reaction makes more.']],
      [['On fait passer le gaz dans un acide, qui capture le NH₃.', 'The gas is passed through an acid, which captures NH₃.'], 0, ['Capturer un produit, c’est le retirer.', 'Capturing a product means removing it.']]] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['Après un ajout de réactif, il y a plus de produit à l’équilibre.', 'After a reactant is added, there is more product at equilibrium.'], true, ['La réaction est allée vers la droite.', 'The reaction went to the right.']],
      [['Après un ajout de réactif, K~c~ est plus grande.', 'After a reactant is added, K~c~ is larger.'], false, ['Seule la température change K~c~.', 'Only temperature changes K~c~.']],
      [['Ajouter du CaCO₃(s) à CaCO₃(s) ⇌ CaO(s) + CO₂(g) produit plus de CO₂.', 'Adding CaCO₃(s) to CaCO₃(s) ⇌ CaO(s) + CO₂(g) makes more CO₂.'], false, ['Un solide pur n’apparaît pas dans K~c~.', 'A pure solid does not appear in K~c~.']],
      [['Quand on ajoute A dans A + B ⇌ C, la quantité de B diminue.', 'When we add A to A + B ⇌ C, the amount of B decreases.'], true, ['B est consommé avec A.', 'B is used up along with A.']]] },
    { type: 'ecrit', titre: ['Explique avec tes mots', 'Explain in your own words'], items: [
      [['Le CO₂ d’une boisson gazeuse est à l’équilibre : CO₂(aq) ⇌ CO₂(g). Pourquoi une bouteille laissée ouverte devient-elle plate?', 'The CO₂ in a soft drink is at equilibrium: CO₂(aq) ⇌ CO₂(g). Why does a bottle left open go flat?'], ['Bouteille ouverte, le CO₂ gazeux s’échappe : un produit est retiré sans arrêt. L’équilibre se déplace vers la droite pour en refaire, et le CO₂ dissous finit par partir.', 'With the bottle open, CO₂ gas escapes: a product is constantly removed. The equilibrium shifts to the right to make more, and the dissolved CO₂ eventually leaves.']],
      [['Explique l’effet d’un ajout de Fe³⁺ de deux façons : avec le principe de Le Chatelier, puis avec Q.', 'Explain the effect of adding Fe³⁺ in two ways: with Le Chatelier’s principle, then with Q.'], ['Principe : le système consomme une partie du Fe³⁺ ajouté, donc la réaction va vers la droite. Avec Q : [Fe³⁺] est en bas de la fraction, donc Q descend sous K~c~, et la réaction va vers la droite jusqu’à Q = K~c~.', 'Principle: the system uses up some of the added Fe³⁺, so the reaction goes to the right. With Q: [Fe³⁺] is at the bottom of the fraction, so Q drops below K~c~, and the reaction goes to the right until Q = K~c~.']]] }
  ],
  quiz: [
    { q: ['Que dit le principe de Le Chatelier?', 'What does Le Chatelier’s principle say?'], choix: [['un système réagit pour réduire un changement', 'a system responds so as to reduce a change'], ['un système annule tout changement', 'a system cancels any change'], ['un système va toujours vers les produits', 'a system always goes toward the products']], bon: 0, oui: ['Oui. Réduire, pas annuler.', 'Yes. Reduce, not cancel.'], non: ['Il réagit dans le sens qui réduit le changement.', 'It responds in the direction that reduces the change.'], voir: 2 },
    { q: ['On ajoute SCN⁻ à Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺. Que fait la couleur?', 'SCN⁻ is added to Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺. What does the colour do?'], choix: [['elle pâlit', 'it gets paler'], ['elle ne change pas', 'it does not change'], ['elle fonce', 'it gets darker']], bon: 2, oui: ['Oui. Il se forme plus d’ions rouges.', 'Yes. More red ions form.'], non: ['Elle fonce : il se forme plus d’ions rouges.', 'It gets darker: more red ions form.'], voir: 3 },
    { q: ['Pourquoi des ions Ag⁺ font-ils pâlir ce mélange?', 'Why do Ag⁺ ions make this mixture paler?'], choix: [['ils diluent la solution', 'they dilute the solution'], ['ils retirent des ions SCN⁻', 'they remove SCN⁻ ions'], ['ils détruisent le fer', 'they destroy the iron']], bon: 1, oui: ['Oui. La réaction va alors vers la gauche.', 'Yes. The reaction then goes to the left.'], non: ['Ils retirent des SCN⁻ sous forme de solide.', 'They remove SCN⁻ as a solid.'], voir: 4 },
    { q: ['Que devient K~c~ après l’ajout d’un réactif?', 'What happens to K~c~ after a reactant is added?'], choix: [['elle reste la même', 'it stays the same'], ['elle augmente', 'it increases'], ['elle diminue', 'it decreases']], bon: 0, oui: ['Oui. La température n’a pas changé.', 'Yes. The temperature has not changed.'], non: ['Elle reste la même : la température n’a pas changé.', 'It stays the same: the temperature has not changed.'], voir: 5 },
    { q: ['On ajoute A à A + B ⇌ C. Que devient [A] au nouvel équilibre, comparée au début?', 'A is added to A + B ⇌ C. What is [A] at the new equilibrium, compared to the beginning?'], choix: [['elle est plus petite', 'it is smaller'], ['elle est plus grande', 'it is larger'], ['elle est identique', 'it is the same']], bon: 1, oui: ['Oui. Seule une partie de l’ajout est consommée.', 'Yes. Only part of what was added is used up.'], non: ['Plus grande : seule une partie de l’ajout est consommée.', 'Larger: only part of what was added is used up.'], voir: 3 },
    { q: ['On verse un acide dans une solution jaune de chromate. Que voit-on?', 'An acid is poured into a yellow chromate solution. What do we see?'], choix: [['elle devient incolore', 'it turns colourless'], ['elle reste jaune', 'it stays yellow'], ['elle devient orange', 'it turns orange']], bon: 2, oui: ['Oui. Le dichromate se forme.', 'Yes. Dichromate forms.'], non: ['Elle devient orange : les ions H₃O⁺ poussent vers la droite.', 'It turns orange: the H₃O⁺ ions push to the right.'], voir: 6 },
    { q: ['Sur un graphique, comment reconnaît-on un ajout?', 'On a graph, how do we recognize an addition?'], choix: [['toutes les courbes montent', 'all the curves go up'], ['une courbe fait un saut vertical', 'one curve jumps straight up'], ['les courbes deviennent plates', 'the curves become flat']], bon: 1, oui: ['Oui. Les autres changent ensuite, petit à petit.', 'Yes. The others then change, little by little.'], non: ['Une seule courbe fait un saut vertical.', 'A single curve jumps straight up.'], voir: 5 },
    { q: ['Comment obtenir plus d’ester?', 'How can we get more ester?'], choix: [['en retirant l’eau', 'by removing the water'], ['en ajoutant de l’eau', 'by adding water'], ['en retirant l’alcool', 'by removing the alcohol']], bon: 0, oui: ['Oui. La réaction en refait, et de l’ester avec elle.', 'Yes. The reaction makes more, and ester along with it.'], non: ['En retirant l’eau, un produit.', 'By removing the water, a product.'], voir: 7 }
  ],
  loin: [
    { id: 'chatelier', titre: ['Henry Le Chatelier, ingénieur des mines', 'Henry Le Chatelier, mining engineer'], html: [
      '<p>Henry Le Chatelier (1850 à 1936) enseignait la chimie à l’École des mines de Paris. À partir de 1882, le gouvernement français lui demande d’étudier les explosions dans les mines. Il mesure à quelle température les gaz s’enflamment et à quelle vitesse la flamme avance, et il aide à trouver des explosifs plus sûrs. Il étudie aussi le ciment et met au point une façon précise de mesurer les très hautes températures. Il énonce son principe en 1884, puis le récrit plus simplement en 1888.</p>',
      '<p>Henry Le Chatelier (1850 to 1936) taught chemistry at the École des mines in Paris. From 1882 on, the French government asked him to study explosions in mines. He measured the temperature at which gases catch fire and how fast the flame moves, and he helped find safer explosives. He also studied cement and developed an accurate way to measure very high temperatures. He stated his principle in 1884, then rewrote it more simply in 1888.</p>'] },
    { id: 'chrome', titre: ['Pourquoi on ne touche pas au chrome(VI)', 'Why we do not handle chromium(VI)'], html: [
      '<p>Les chromates et les dichromates sont toxiques et dangereux pour l’environnement. Beaucoup d’écoles montrent cette réaction en vidéo ou en petite quantité, faite par la personne qui enseigne, avec des lunettes et des gants. Les restes vont dans un contenant spécial, jamais à l’évier.</p>',
      '<p>Chromates and dichromates are toxic and dangerous for the environment. Many schools show this reaction on video, or in small amounts handled by the teacher, with goggles and gloves. The leftovers go into a special container, never down the sink.</p>'] }
  ],
  sources: [
    ['OpenStax, Chemistry 2e, 13.3 Shifting Equilibria', 'https://openstax.org/books/chemistry-2e/pages/13-3-shifting-equilibria-le-chateliers-principle'],
    ['Royal Society of Chemistry, A chromate–dichromate equilibrium', 'https://edu.rsc.org/experiments/a-chromate-dichromate-equilibrium/1710.article'],
    ['Encyclopedia.com, Le Châtelier, Henry Louis', 'https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/le-chatelier-henry-louis']
  ],
  dire: { fr: { 'Chatelier': 'Châtelier' }, en: { 'Chatelier': 'shah tell yay', 'Chatelier’s': 'shah tell yays', 'Henry': 'henry' } }
};
