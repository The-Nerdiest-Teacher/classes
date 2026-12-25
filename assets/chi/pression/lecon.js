const LECON = {
  volet: 'E', rang: 60, outils: 'equilibre',
  titre: ['Le Chatelier : volume, pression et température', 'Le Chatelier: volume, pressure and temperature'], court: ['Le Chatelier : pression et chaleur', 'Le Chatelier: pressure and heat'],
  intro: ['On pousse un piston, on chauffe, on ajoute un catalyseur. Un seul de ces gestes change K~c~.', 'We push a piston, we heat, we add a catalyst. Only one of these actions changes K~c~.'],
  codes: 'E1.3, E2.1',
  vignette: [5, 1, 'brun'],
  couleurs: { p: '#a34a12', r: '#1f55e0' },
  blocs: [
    [['Volume et pression', 'Volume and pressure'], '#cfe0ff', [1, 2, 3]],
    [['Aucun déplacement', 'No shift'], '#e4e6ee', [4]],
    [['Température', 'Temperature'], '#ffc9c2', [5, 6]],
    [['Catalyseur', 'Catalyst'], '#c9efd9', [7]]
  ],
  scenes: [
    { id: 0, titre: ['Volume, pression et température', 'Volume, pressure and temperature'], phrases: [
      ['Ce cylindre contient du [p:NO₂], {brun}brun, et du [r:N₂O₄], incolore.', 'This cylinder contains [p:NO₂], which is {brun}brown, and [r:N₂O₄], which is colourless.'],
      ['On pousse le {piston}piston. Le gaz fonce, puis il {palit}pâlit un peu.', 'We push the {piston}piston. The gas darkens, then it gets a little {palit}paler.'],
      ['On n’a rien ajouté. {pourquoi}Pourquoi la réaction a-t-elle bougé?', 'Nothing was added. {pourquoi}Why did the reaction shift?']
    ] },
    { id: 1, titre: ['Réduire le volume', 'Reducing the volume'], tag: ['on comprime', 'compressing'], phrases: [
      ['On réduit le volume de {moitie}moitié. Les deux concentrations {doublent}doublent d’un coup.', 'We cut the volume in {moitie}half. Both concentrations {doublent}double at once.'],
      ['Mais dans Q, la concentration de NO₂ est au {carre}carré. Q {double}double aussi et dépasse K~c~.', 'But in Q, the NO₂ concentration is {carre}squared. Q {double}doubles too and rises above K~c~.'],
      ['La réaction va vers la {gauche}gauche. Du NO₂ devient du N₂O₄, et le gaz {palit}pâlit.', 'The reaction goes to the {gauche}left. NO₂ turns into N₂O₄, and the gas gets {palit}paler.']
    ],
      ligne: [['Q double et dépasse K~c~.', 'Q doubles and rises above K~c~.'], ['On comprend pourquoi la pression déplace un équilibre.', 'We see why pressure shifts an equilibrium.']],
      question: { q: ['Juste après avoir poussé le piston, que vaut Q pour N₂O₄ ⇌ 2 NO₂?', 'Right after the piston is pushed, what is Q for N₂O₄ ⇌ 2 NO₂?'], choix: [['la moitié de K~c~', 'half of K~c~'], ['encore K~c~', 'still K~c~'], ['le double de K~c~', 'twice K~c~']], bon: 2, oui: ['Oui! 2² ÷ 2 = 2.', 'Yes! 2² ÷ 2 = 2.'], non: [['Pas tout à fait. Double chaque concentration et refais le calcul.', 'Not quite. Double each concentration and work it out again.'], ['Pas tout à fait. Le carré change tout : 2² = 4.', 'Not quite. The square changes everything: 2² = 4.'], 0] } },
    { id: 2, titre: ['Compter les molécules', 'Counting the molecules'], tag: ['moins de molécules', 'fewer molecules'], phrases: [
      ['Voici une façon plus rapide : on {compte}compte les molécules de gaz de chaque côté.', 'Here is a quicker way: we {compte}count the gas molecules on each side.'],
      ['À gauche, {une}une molécule. À droite, {deux}deux.', 'On the left, {une}one molecule. On the right, {deux}two.'],
      ['Sous pression, l’équilibre va du côté qui a le {moins}moins de molécules de gaz.', 'Under pressure, the equilibrium shifts to the side with {moins}fewer gas molecules.'],
      ['Pour l’{nh3}ammoniac, c’est quatre contre {deux2}deux : la pression aide à en fabriquer.', 'For {nh3}ammonia, it is four against {deux2}two: pressure helps to make it.']
    ],
      ligne: [['Plus de pression : vers le côté qui a le moins de molécules de gaz.', 'More pressure: toward the side with fewer gas molecules.'], ['On prédit le sens en comptant les coefficients.', 'We predict the direction by counting coefficients.']],
      question: { q: ['On comprime 2 SO₂ + O₂ ⇌ 2 SO₃. Vers où va la réaction?', '2 SO₂ + O₂ ⇌ 2 SO₃ is compressed. Which way does the reaction go?'], choix: [['vers la gauche', 'to the left'], ['vers la droite', 'to the right'], ['nulle part', 'nowhere']], bon: 1, oui: ['Oui! Trois molécules à gauche, deux à droite.', 'Yes! Three molecules on the left, two on the right.'], non: [['Pas tout à fait. Compte 2 + 1 à gauche.', 'Not quite. Count 2 + 1 on the left.'], 0, ['Pas tout à fait. Les deux côtés ont-ils le même nombre de molécules?', 'Not quite. Do both sides have the same number of molecules?']] } },
    { id: 3, titre: ['Augmenter le volume', 'Increasing the volume'], tag: ['on détend', 'expanding'], phrases: [
      ['Tirons maintenant le {piston}piston. Le gaz s’étale, et la pression {baisse}baisse.', 'Now let’s pull the {piston}piston. The gas spreads out, and the pressure {baisse}drops.'],
      ['La réaction fait plus de molécules : elle va vers la {droite}droite.', 'The reaction makes more molecules: it goes to the {droite}right.'],
      ['Le N₂O₄ se {coupe}coupe en deux, et il y a plus de [p:{no2}NO₂] dans le cylindre.', 'N₂O₄ {coupe}splits in two, and there is more [p:{no2}NO₂] in the cylinder.']
    ],
      ligne: [['Moins de pression : vers le côté qui a le plus de molécules de gaz.', 'Less pressure: toward the side with more gas molecules.'], ['C’est l’effet contraire de la compression.', 'This is the opposite effect of compression.']],
      predis: { avant: 1, vu: [1, 'droite'], q: ['La pression vient de baisser. Que va faire la réaction?', 'The pressure has just dropped. What will the reaction do?'], choix: [['faire plus de molécules', 'make more molecules'], ['faire moins de molécules', 'make fewer molecules'], ['s’arrêter', 'stop']], bon: 0 },
      question: { q: ['On agrandit le volume de N₂ + 3 H₂ ⇌ 2 NH₃. Que devient la quantité de NH₃?', 'The volume of N₂ + 3 H₂ ⇌ 2 NH₃ is increased. What happens to the amount of NH₃?'], choix: [['elle diminue', 'it decreases'], ['elle augmente', 'it increases'], ['elle ne change pas', 'it does not change']], bon: 0, oui: ['Oui! La réaction va vers le côté qui a quatre molécules.', 'Yes! The reaction goes to the side with four molecules.'], non: [0, ['Pas tout à fait. Quel côté a le plus de molécules de gaz?', 'Not quite. Which side has more gas molecules?'], ['Pas tout à fait. Quatre et deux : les côtés sont différents.', 'Not quite. Four and two: the sides are different.']] } },
    { id: 4, titre: ['Quand rien ne bouge', 'When nothing shifts'], tag: ['aucun effet', 'no effect'], phrases: [
      ['Pour H₂ et I₂, il y a {deux}deux molécules de chaque côté.', 'For H₂ and I₂, there are {deux}two molecules on each side.'],
      ['On peut comprimer autant qu’on veut : la réaction ne se {rien}déplace pas.', 'We can compress as much as we like: the reaction does {rien}not shift.'],
      ['Un gaz inerte, comme l’{argon}argon, ne change rien non plus si le volume reste {fixe}fixe.', 'An inert gas such as {argon}argon changes nothing either, if the volume stays {fixe}fixed.']
    ],
      ligne: [['Même nombre de molécules de gaz : pas de déplacement.', 'Same number of gas molecules: no shift.'], ['On évite d’inventer un effet.', 'We avoid inventing an effect.']],
      question: { q: ['Pourquoi l’argon ne déplace-t-il pas l’équilibre?', 'Why does argon not shift the equilibrium?'], choix: [['il est trop léger', 'it is too light'], ['il baisse la pression', 'it lowers the pressure'], ['il ne change aucune des concentrations de K~c~', 'it changes none of the concentrations in K~c~']], bon: 2, oui: ['Oui! Q ne bouge pas, alors la réaction non plus.', 'Yes! Q does not move, so the reaction does not either.'], non: [['Pas tout à fait. La masse n’est pas dans K~c~.', 'Not quite. Mass is not in K~c~.'], ['Pas tout à fait. La pression totale monte, mais regarde ce qu’il y a dans K~c~.', 'Not quite. The total pressure rises, but look at what is in K~c~.'], 0] } },
    { id: 5, titre: ['Chauffer et refroidir', 'Heating and cooling'], tag: ['chaleur', 'heat'], phrases: [
      ['Couper le N₂O₄ demande de la {chaleur}chaleur. Écrivons-la comme un {reactif}réactif.', 'Splitting N₂O₄ takes {chaleur}heat. Let’s write it as a {reactif}reactant.'],
      ['On {chauffe}chauffe : la réaction utilise cette chaleur, va vers la droite, et le gaz devient [p:{brun}brun].', 'We {chauffe}heat it: the reaction uses this heat, goes to the right, and the gas turns [p:{brun}brown].'],
      ['On {refroidit}refroidit : la réaction en redonne, va vers la gauche, et le gaz {palit}pâlit.', 'We {refroidit}cool it: the reaction gives heat back, goes to the left, and the gas gets {palit}paler.']
    ],
      ligne: [['Chauffer favorise le sens endothermique.', 'Heating favours the endothermic direction.'], ['On traite la chaleur comme une substance de l’équation.', 'We treat heat like a substance in the equation.']],
      question: { q: ['N₂ + 3 H₂ ⇌ 2 NH₃ + chaleur. Que fait une hausse de température?', 'N₂ + 3 H₂ ⇌ 2 NH₃ + heat. What does a rise in temperature do?'], choix: [['elle donne plus de NH₃', 'it gives more NH₃'], ['elle donne moins de NH₃', 'it gives less NH₃'], ['elle ne change que la vitesse', 'it only changes the rate']], bon: 1, oui: ['Oui! La chaleur est ici un produit.', 'Yes! Here, heat is a product.'], non: [['Pas tout à fait. De quel côté est la chaleur?', 'Not quite. Which side is the heat on?'], 0, ['Pas tout à fait. La vitesse change, mais l’équilibre aussi.', 'Not quite. The rate changes, but so does the equilibrium.']] } },
    { id: 6, titre: ['Cette fois, K~c~ change', 'This time, K~c~ changes'], tag: ['K~c~ et température', 'K~c~ and temperature'], phrases: [
      ['Pour N₂O₄, K~c~ passe d’environ 0,005 à {froid}25 °C à 0,21 à {chaud}100 °C.', 'For N₂O₄, K~c~ goes from about 0.005 at {froid}25 °C to 0.21 at {chaud}100 °C.'],
      ['Réaction {endo}endothermique : K~c~ {monte}monte avec la température.', '{endo}Endothermic reaction: K~c~ {monte}rises with temperature.'],
      ['Réaction {exo}exothermique, comme celle de l’ammoniac : K~c~ {descend}descend.', '{exo}Exothermic reaction, like the one for ammonia: K~c~ {descend}falls.']
    ],
      ligne: [['La température est le seul facteur qui change K~c~.', 'Temperature is the only factor that changes K~c~.'], ['On choisit la température selon le signe de ΔH.', 'We choose the temperature according to the sign of ΔH.']],
      question: { q: ['K~c~ vaut 160 à froid et 0,1 à chaud. Que sait-on de la réaction?', 'K~c~ is 160 when cold and 0.1 when hot. What do we know about the reaction?'], choix: [['elle est exothermique', 'it is exothermic'], ['elle est endothermique', 'it is endothermic'], ['elle est très lente', 'it is very slow']], bon: 0, oui: ['Oui! Chauffer la ramène vers les réactifs.', 'Yes! Heating sends it back toward the reactants.'], non: [0, ['Pas tout à fait. Quand on chauffe une réaction endothermique, que fait K~c~?', 'Not quite. When an endothermic reaction is heated, what does K~c~ do?'], ['Pas tout à fait. K~c~ ne dit rien de la vitesse.', 'Not quite. K~c~ says nothing about the rate.']] } },
    { id: 7, titre: ['Le catalyseur', 'The catalyst'], tag: ['plus vite, même arrivée', 'faster, same finish'], phrases: [
      ['Un catalyseur abaisse la {barriere}barrière d’énergie, dans les {deux}deux sens à la fois.', 'A catalyst lowers the energy {barriere}barrier, in {deux}both directions at once.'],
      ['Les deux vitesses augmentent {autant}autant l’une que l’autre.', 'Both rates increase {autant}equally.'],
      ['On arrive plus {vite}vite à l’équilibre, mais c’est le {meme}même équilibre.', 'We reach equilibrium {vite}faster, but it is the {meme}same equilibrium.']
    ],
      ligne: [['Il accélère les deux sens. K~c~ ne change pas.', 'It speeds up both directions. K~c~ does not change.'], ['On gagne du temps, pas du produit.', 'We gain time, not product.']],
      question: { q: ['On ajoute un catalyseur à un mélange déjà à l’équilibre. Que voit-on?', 'A catalyst is added to a mixture already at equilibrium. What do we see?'], choix: [['plus de produits', 'more products'], ['plus de réactifs', 'more reactants'], ['aucun changement', 'no change']], bon: 2, oui: ['Oui! Les deux vitesses montent ensemble.', 'Yes! Both rates rise together.'], non: [['Pas tout à fait. La réaction inverse accélère aussi.', 'Not quite. The reverse reaction speeds up too.'], ['Pas tout à fait. La réaction directe accélère aussi.', 'Not quite. The forward reaction speeds up too.'], 0] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['La {pression}pression pousse vers le côté qui a le moins de molécules de gaz.', '{pression}Pressure pushes toward the side with fewer gas molecules.'],
      ['La {chaleur}chaleur pousse vers le sens qui l’absorbe, et elle seule change {k}K~c~.', '{chaleur}Heat pushes in the direction that absorbs it, and it alone changes {k}K~c~.'],
      ['Le {cata}catalyseur fait seulement gagner du temps.', 'The {cata}catalyst only saves time.']
    ] }
  ],
  buts: [
    ['prédire l’effet d’un changement de volume ou de pression', 'predict the effect of a change in volume or pressure', 2],
    ['reconnaître les cas où la pression n’a pas d’effet', 'recognize the cases where pressure has no effect', 4],
    ['prédire l’effet de la température à partir de ΔH', 'predict the effect of temperature from ΔH', 5],
    ['dire comment K~c~ varie avec la température', 'say how K~c~ varies with temperature', 6],
    ['expliquer le rôle d’un catalyseur', 'explain the role of a catalyst', 7]
  ],
  comprendre: [
    { id: 'tableau', titre: ['Tous les facteurs en un tableau', 'All the factors in one table'], html: [
      '<div class="defile"><table><thead><tr><th>Ce qu’on fait</th><th>L’équilibre va</th><th>K~c~</th></tr></thead><tbody><tr><th>ajouter une substance</th><td>vers l’autre côté</td><td>reste la même</td></tr><tr><th>retirer une substance</th><td>vers le côté de cette substance</td><td>reste la même</td></tr><tr><th>réduire le volume</th><td>vers le côté qui a le moins de molécules de gaz</td><td>reste la même</td></tr><tr><th>augmenter le volume</th><td>vers le côté qui a le plus de molécules de gaz</td><td>reste la même</td></tr><tr><th>chauffer</th><td>dans le sens endothermique</td><td>change</td></tr><tr><th>refroidir</th><td>dans le sens exothermique</td><td>change</td></tr><tr><th>ajouter un catalyseur</th><td>nulle part</td><td>reste la même</td></tr></tbody></table></div>',
      '<div class="defile"><table><thead><tr><th>What we do</th><th>The equilibrium goes</th><th>K~c~</th></tr></thead><tbody><tr><th>add a substance</th><td>to the other side</td><td>stays the same</td></tr><tr><th>remove a substance</th><td>to the side of that substance</td><td>stays the same</td></tr><tr><th>reduce the volume</th><td>to the side with fewer gas molecules</td><td>stays the same</td></tr><tr><th>increase the volume</th><td>to the side with more gas molecules</td><td>stays the same</td></tr><tr><th>heat</th><td>in the endothermic direction</td><td>changes</td></tr><tr><th>cool</th><td>in the exothermic direction</td><td>changes</td></tr><tr><th>add a catalyst</th><td>nowhere</td><td>stays the same</td></tr></tbody></table></div>'] },
    { id: 'gaz', titre: ['Seuls les gaz comptent', 'Only gases count'], html: [
      '<p>Un solide ou un liquide ne se comprime presque pas. Quand tu comptes les molécules, laisse-les de côté. Pour CaCO₃(s) ⇌ CaO(s) + CO₂(g), il y a zéro molécule de gaz à gauche et une à droite. La pression ramène donc vers le calcaire.</p><p>En solution, le raisonnement est le même avec l’eau : diluer revient à augmenter le volume. L’équilibre va alors vers le côté qui a le plus de particules dissoutes.</p>',
      '<p>A solid or a liquid can hardly be compressed. When you count molecules, leave them out. For CaCO₃(s) ⇌ CaO(s) + CO₂(g), there are zero gas molecules on the left and one on the right. So pressure sends it back toward limestone.</p><p>In solution, the reasoning is the same with water: diluting amounts to increasing the volume. The equilibrium then goes to the side with more dissolved particles.</p>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Compter les solides et les liquides.</b> On compte seulement les gaz.</li><li><b>Croire que la chaleur donne toujours plus de produits.</b> Tout dépend du signe de ΔH.</li><li><b>Mélanger vitesse et équilibre.</b> Le catalyseur touche la vitesse. La température touche les deux.</li></ul>',
      '<ul><li><b>Counting solids and liquids.</b> We count only gases.</li><li><b>Thinking that heat always gives more products.</b> It all depends on the sign of ΔH.</li><li><b>Mixing up rate and equilibrium.</b> The catalyst affects the rate. Temperature affects both.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'cylindre', titre: ['Le cylindre de NO₂', 'The NO₂ cylinder'], texte: ['Change le volume et la température. Trouve deux façons d’obtenir plus de N₂O₄.', 'Change the volume and the temperature. Find two ways to get more N₂O₄.'] },
    { type: 'perso', id: 'reglages', titre: ['Règle le réacteur', 'Set the reactor'], texte: ['Pour chaque réaction, choisis la pression et la température qui donnent le plus de produits à l’équilibre.', 'For each reaction, choose the pressure and the temperature that give the most products at equilibrium.'] },
    { type: 'trier', titre: ['On comprime le gaz', 'The gas is compressed'], texte: ['Compte seulement les molécules de gaz.', 'Count only the gas molecules.'], boites: [['vers la droite', 'to the right'], ['vers la gauche', 'to the left'], ['pas de déplacement', 'no shift']], items: [
      [['CO(g) + 2 H₂(g) ⇌ CH₃OH(g)', 'CO(g) + 2 H₂(g) ⇌ CH₃OH(g)'], 0, ['Trois à gauche, une à droite.', 'Three on the left, one on the right.']],
      [['PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)', 'PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)'], 1, ['Une à gauche, deux à droite.', 'One on the left, two on the right.']],
      [['N₂(g) + O₂(g) ⇌ 2 NO(g)', 'N₂(g) + O₂(g) ⇌ 2 NO(g)'], 2, ['Deux de chaque côté.', 'Two on each side.']],
      [['C(s) + CO₂(g) ⇌ 2 CO(g)', 'C(s) + CO₂(g) ⇌ 2 CO(g)'], 1, ['Le carbone est solide : une à gauche, deux à droite.', 'Carbon is a solid: one on the left, two on the right.']],
      [['CO(g) + H₂O(g) ⇌ CO₂(g) + H₂(g)', 'CO(g) + H₂O(g) ⇌ CO₂(g) + H₂(g)'], 2, ['Deux de chaque côté.', 'Two on each side.']]] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['Chauffer une réaction exothermique diminue K~c~.', 'Heating an exothermic reaction decreases K~c~.'], true, ['L’équilibre recule vers les réactifs.', 'The equilibrium moves back toward the reactants.']],
      [['Comprimer un gaz change K~c~.', 'Compressing a gas changes K~c~.'], false, ['Q change, mais K~c~ reste la même.', 'Q changes, but K~c~ stays the same.']],
      [['Un catalyseur donne plus de produits à l’équilibre.', 'A catalyst gives more products at equilibrium.'], false, ['Il fait arriver plus vite au même équilibre.', 'It gets us to the same equilibrium faster.']],
      [['Refroidir N₂O₄ ⇌ 2 NO₂ rend le gaz plus pâle.', 'Cooling N₂O₄ ⇌ 2 NO₂ makes the gas paler.'], true, ['Il se forme plus de N₂O₄, incolore.', 'More colourless N₂O₄ forms.']]] },
    { type: 'ecrit', titre: ['Explique avec tes mots', 'Explain in your own words'], items: [
      [['Quand on ouvre une bouteille d’eau gazeuse froide, elle pétille peu. Une bouteille chaude mousse beaucoup. CO₂(g) ⇌ CO₂(aq) + chaleur. Explique.', 'A cold bottle of sparkling water fizzes only a little when opened. A warm one foams a lot. CO₂(g) ⇌ CO₂(aq) + heat. Explain.'], ['Chauffer pousse l’équilibre vers la gauche, dans le sens qui absorbe la chaleur. Il y a donc plus de CO₂ sous forme de gaz dans la bouteille chaude, et moins de CO₂ dissous.', 'Heating pushes the equilibrium to the left, the direction that absorbs heat. So there is more CO₂ as a gas in the warm bottle, and less dissolved CO₂.']],
      [['Le gaz fonce d’abord, puis pâlit quand on le comprime. Pourquoi ces deux étapes?', 'When compressed, the gas first darkens, then gets paler. Why these two stages?'], ['D’abord, les mêmes molécules de NO₂ sont plus serrées : le brun est plus foncé. Ensuite, la réaction va vers N₂O₄, qui est incolore, et il reste moins de NO₂.', 'First, the same NO₂ molecules are packed closer together: the brown is darker. Then the reaction goes toward N₂O₄, which is colourless, and less NO₂ is left.']]] }
  ],
  quiz: [
    { q: ['On réduit le volume. Vers quel côté va l’équilibre?', 'The volume is reduced. Which side does the equilibrium shift to?'], choix: [['celui qui a le plus de molécules de gaz', 'the one with more gas molecules'], ['celui qui a le moins de molécules de gaz', 'the one with fewer gas molecules'], ['celui des produits', 'the products side']], bon: 1, oui: ['Oui. Moins de molécules prennent moins de place.', 'Yes. Fewer molecules take up less room.'], non: ['Celui qui a le moins de molécules de gaz.', 'The one with fewer gas molecules.'], voir: 2 },
    { q: ['Quel facteur change K~c~?', 'Which factor changes K~c~?'], choix: [['la température', 'temperature'], ['la pression', 'pressure'], ['un catalyseur', 'a catalyst']], bon: 0, oui: ['Oui. C’est le seul.', 'Yes. It is the only one.'], non: ['Seulement la température.', 'Only temperature.'], voir: 6 },
    { q: ['Laquelle de ces réactions n’est pas déplacée par la pression?', 'Which of these reactions is not shifted by pressure?'], choix: [['N₂O₄(g) ⇌ 2 NO₂(g)', 'N₂O₄(g) ⇌ 2 NO₂(g)'], ['N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)', 'N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)'], ['H₂(g) + I₂(g) ⇌ 2 HI(g)', 'H₂(g) + I₂(g) ⇌ 2 HI(g)']], bon: 2, oui: ['Oui. Deux molécules de chaque côté.', 'Yes. Two molecules on each side.'], non: ['H₂ + I₂ ⇌ 2 HI : deux molécules de chaque côté.', 'H₂ + I₂ ⇌ 2 HI: two molecules on each side.'], voir: 4 },
    { q: ['On chauffe N₂O₄ + chaleur ⇌ 2 NO₂. Que voit-on?', 'N₂O₄ + heat ⇌ 2 NO₂ is heated. What do we see?'], choix: [['le gaz devient incolore', 'the gas turns colourless'], ['le gaz devient plus brun', 'the gas turns browner'], ['rien', 'nothing']], bon: 1, oui: ['Oui. Il se forme plus de NO₂.', 'Yes. More NO₂ forms.'], non: ['Il devient plus brun : il se forme du NO₂.', 'It turns browner: NO₂ forms.'], voir: 5 },
    { q: ['A(g) + chaleur ⇌ B(g). Comment obtenir plus de B?', 'A(g) + heat ⇌ B(g). How can we get more B?'], choix: [['chauffer', 'heat it'], ['comprimer', 'compress it'], ['refroidir', 'cool it']], bon: 0, oui: ['Oui. La chaleur est un réactif ici.', 'Yes. Heat is a reactant here.'], non: ['Chauffer : la chaleur est du côté des réactifs.', 'Heat it: heat is on the reactants’ side.'], voir: 5 },
    { q: ['On ajoute de l’argon à volume fixe. Que fait l’équilibre?', 'Argon is added at a fixed volume. What does the equilibrium do?'], choix: [['il va vers la droite', 'it goes to the right'], ['il va vers la gauche', 'it goes to the left'], ['il ne bouge pas', 'it does not move']], bon: 2, oui: ['Oui. Aucune concentration de K~c~ ne change.', 'Yes. No concentration in K~c~ changes.'], non: ['Il ne bouge pas : les concentrations de K~c~ restent les mêmes.', 'It does not move: the concentrations in K~c~ stay the same.'], voir: 4 },
    { q: ['Que fait un catalyseur?', 'What does a catalyst do?'], choix: [['il accélère seulement la réaction directe', 'it speeds up only the forward reaction'], ['il accélère les deux sens', 'it speeds up both directions'], ['il augmente K~c~', 'it increases K~c~']], bon: 1, oui: ['Oui. On arrive plus vite au même point.', 'Yes. We get to the same point faster.'], non: ['Il accélère les deux sens de la même façon.', 'It speeds up both directions equally.'], voir: 7 },
    { q: ['Pour une réaction exothermique, que fait K~c~ quand on refroidit?', 'For an exothermic reaction, what does K~c~ do on cooling?'], choix: [['elle augmente', 'it increases'], ['elle diminue', 'it decreases'], ['elle ne change pas', 'it does not change']], bon: 0, oui: ['Oui. La réaction produit la chaleur qui manque.', 'Yes. The reaction produces the missing heat.'], non: ['Elle augmente : la chaleur est un produit.', 'It increases: heat is a product.'], voir: 6 }
  ],
  loin: [
    { id: 'altitude', titre: ['Respirer en altitude', 'Breathing at high altitude'], html: [
      '<p>Dans tes poumons, l’hémoglobine (Hb) capture le dioxygène : Hb + O₂ ⇌ HbO₂. En haute montagne, la pression du dioxygène est plus basse. L’équilibre va vers la gauche, et le sang en transporte moins : on s’essouffle vite. Avec le temps, le corps s’adapte. Les reins libèrent une hormone, l’érythropoïétine, qui fait fabriquer plus de globules rouges. Il y a alors plus d’hémoglobine, un réactif, et l’équilibre revient vers la droite.</p>',
      '<p>In your lungs, hemoglobin (Hb) captures oxygen: Hb + O₂ ⇌ HbO₂. High in the mountains, the pressure of oxygen is lower. The equilibrium goes to the left, and the blood carries less of it: we get out of breath quickly. Over time, the body adapts. The kidneys release a hormone, erythropoietin, which makes the body produce more red blood cells. There is then more hemoglobin, a reactant, and the equilibrium shifts back to the right.</p>'] },
    { id: 'sulfurique', titre: ['Un compromis à 450 °C', 'A compromise at 450 °C'], html: [
      '<p>Pour fabriquer l’acide sulfurique, on transforme SO₂ et O₂ en SO₃. La réaction est exothermique : le froid donnerait plus de SO₃, mais elle serait trop lente. Les usines travaillent vers 400 à 450 °C, avec un catalyseur d’oxyde de vanadium. La pression aiderait aussi, mais elle coûte cher, et on obtient déjà environ 99,5 % de conversion presque sans elle. L’équilibre idéal n’est donc pas toujours celui qu’on choisit.</p>',
      '<p>To make sulfuric acid, SO₂ and O₂ are turned into SO₃. The reaction is exothermic: cold conditions would give more SO₃, but it would be too slow. Plants run at about 400 to 450 °C, with a vanadium oxide catalyst. Pressure would help too, but it is expensive, and about 99.5% conversion is already reached almost without it. So the ideal equilibrium is not always the one we choose.</p>'] }
  ],
  sources: [
    ['OpenStax, Chemistry 2e, 13.3 Shifting Equilibria', 'https://openstax.org/books/chemistry-2e/pages/13-3-shifting-equilibria-le-chateliers-principle'],
    ['OpenStax, Anatomy and Physiology 2e, 22.6 Modifications in Respiratory Functions', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/22-6-modifications-in-respiratory-functions'],
    ['Chemguide, The Contact Process', 'https://chemguide.co.uk/physical/equilibria/contact.html']
  ],
  dire: { fr: { 'Chatelier': 'Châtelier' }, en: { 'Chatelier': 'shah tell yay' } }
};
