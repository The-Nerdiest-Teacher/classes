const LECON = {
  volet: 'E', rang: 70, outils: 'equilibre',
  titre: ['Le procédé Haber-Bosch', 'The Haber-Bosch process'], court: ['Haber-Bosch', 'Haber-Bosch'],
  intro: ['Une usine choisit sa pression, sa température et son catalyseur pour obtenir le plus d’ammoniac possible.', 'A plant chooses its pressure, its temperature and its catalyst to get as much ammonia as possible.'],
  codes: 'E3.1, E1.3',
  vignette: [6, 2, 'retournent'],
  couleurs: { n: '#1f55e0', h: '#6b7690', a: '#12884f' },
  blocs: [
    [['Ce que veut l’équilibre', 'What equilibrium wants'], '#cfe0ff', [1, 2, 3]],
    [['Ce que veut la vitesse', 'What the rate wants'], '#ffc9c2', [4, 5]],
    [['L’usine', 'The plant'], '#c9efd9', [6, 7]]
  ],
  scenes: [
    { id: 0, titre: ['Le procédé Haber-Bosch', 'The Haber-Bosch process'], phrases: [
      ['Cette usine prend le [n:{azote}diazote] de l’air et en fait de l’[a:{ammoniac}ammoniac].', 'This plant takes [n:{azote}nitrogen] from the air and turns it into [a:{ammoniac}ammonia].'],
      ['L’ammoniac devient ensuite de l’{engrais}engrais pour les cultures.', 'The ammonia then becomes {engrais}fertilizer for crops.'],
      ['Quelle pression et quelle température faut-il {choisir}choisir?', 'Which pressure and which temperature should we {choisir}choose?']
    ] },
    { id: 1, titre: ['La réaction', 'The reaction'], tag: ['4 molécules en font 2', '4 molecules make 2'], phrases: [
      ['Une molécule de diazote réagit avec {trois}trois molécules de dihydrogène.', 'One nitrogen molecule reacts with {trois}three hydrogen molecules.'],
      ['Il se forme {deux}deux molécules d’ammoniac.', '{deux}Two ammonia molecules form.'],
      ['La réaction dégage de la {chaleur}chaleur, et elle est {rev}réversible.', 'The reaction gives off {chaleur}heat, and it is {rev}reversible.']
    ],
      ligne: [['N₂ + 3 H₂ ⇌ 2 NH₃, ΔH = −92 kJ', 'N₂ + 3 H₂ ⇌ 2 NH₃, ΔH = −92 kJ'], ['On sait vers où pousser l’équilibre.', 'We know which way to push the equilibrium.']],
      question: { q: ['D’après Le Chatelier, que faut-il pour avoir le plus de NH₃ à l’équilibre?', 'According to Le Chatelier, what gives the most NH₃ at equilibrium?'], choix: [['haute pression, température élevée', 'high pressure, high temperature'], ['haute pression, température basse', 'high pressure, low temperature'], ['basse pression, température basse', 'low pressure, low temperature']], bon: 1, oui: ['Oui! Moins de molécules à droite, et la chaleur est un produit.', 'Yes! Fewer molecules on the right, and heat is a product.'], non: [['Pas tout à fait. La chaleur est du côté des produits.', 'Not quite. Heat is on the products’ side.'], 0, ['Pas tout à fait. Compte les molécules de gaz : 4 à gauche, 2 à droite.', 'Not quite. Count the gas molecules: 4 on the left, 2 on the right.']] } },
    { id: 2, titre: ['La pression', 'Pressure'], tag: ['environ 200 atm', 'about 200 atm'], phrases: [
      ['Plus on {comprime}comprime les gaz, plus il y a d’ammoniac à l’équilibre.', 'The more we {comprime}compress the gases, the more ammonia there is at equilibrium.'],
      ['Mais il faut des {parois}parois épaisses et des compresseurs {puissants}puissants : ça coûte cher.', 'But this takes thick {parois}walls and {puissants}powerful compressors: it is expensive.'],
      ['On choisit environ {deux}200 atmosphères, soit 200 fois la pression de l’air.', 'We choose about {deux}200 atmospheres, or 200 times the pressure of the air.']
    ],
      ligne: [['Haute pression : plus de NH₃, mais plus de dépenses.', 'High pressure: more NH₃, but higher costs.'], ['Le coût limite la pression.', 'Cost limits the pressure.']],
      question: { q: ['Pourquoi l’usine ne monte-t-elle pas à 1000 atm?', 'Why doesn’t the plant go up to 1000 atm?'], choix: [['le NH₃ se détruirait', 'NH₃ would break down'], ['la réaction s’arrêterait', 'the reaction would stop'], ['l’équipement coûterait trop cher', 'the equipment would cost too much']], bon: 2, oui: ['Oui! Le gain ne vaut plus la dépense.', 'Yes! The gain is no longer worth the expense.'], non: [['Pas tout à fait. La haute pression favorise NH₃.', 'Not quite. High pressure favours NH₃.'], ['Pas tout à fait. La réaction irait même plus vite.', 'Not quite. The reaction would even be faster.'], 0] } },
    { id: 3, titre: ['La température et l’équilibre', 'Temperature and equilibrium'], tag: ['le froid en donne plus', 'cold gives more'], phrases: [
      ['À {trois}300 °C, il y aurait environ 60 % d’ammoniac à l’équilibre.', 'At {trois}300 °C, there would be about 60% ammonia at equilibrium.'],
      ['À {cinq}500 °C, il n’en reste qu’environ {dix}17 %.', 'At {cinq}500 °C, only about {dix}17% is left.'],
      ['La réaction est exothermique : la chaleur la {ramene}ramène vers les réactifs.', 'The reaction is exothermic: heat pushes it {ramene}back toward the reactants.']
    ],
      ligne: [['Plus on chauffe, moins il y a de NH₃ à l’équilibre.', 'The more we heat, the less NH₃ there is at equilibrium.'], ['L’équilibre voudrait une usine froide.', 'Equilibrium would like a cold plant.']],
      question: { q: ['Que fait K~c~ de cette réaction quand on chauffe?', 'What does K~c~ of this reaction do when we heat it?'], choix: [['elle diminue', 'it decreases'], ['elle augmente', 'it increases'], ['elle ne change pas', 'it does not change']], bon: 0, oui: ['Oui! ΔH est négatif.', 'Yes! ΔH is negative.'], non: [0, ['Pas tout à fait. Regarde la quantité de NH₃ à 500 °C.', 'Not quite. Look at the amount of NH₃ at 500 °C.'], ['Pas tout à fait. La température est le facteur qui change K~c~.', 'Not quite. Temperature is the factor that changes K~c~.']] } },
    { id: 4, titre: ['Le compromis', 'The compromise'], tag: ['400 à 450 °C', '400 to 450 °C'], phrases: [
      ['À 300 °C, la réaction vise {haut}haut, mais elle est beaucoup trop {lente}lente.', 'At 300 °C, the reaction aims {haut}high, but it is far too {lente}slow.'],
      ['À 550 °C, elle est {rapide}rapide, mais elle plafonne très {bas}bas.', 'At 550 °C, it is {rapide}fast, but it levels off very {bas}low.'],
      ['Entre {quatre}400 et 450 °C, on obtient une bonne quantité en peu de {temps}temps.', 'Between {quatre}400 and 450 °C, we get a good amount in a short {temps}time.']
    ],
      ligne: [['On choisit 400 à 450 °C : assez de NH₃, assez vite.', 'We choose 400 to 450 °C: enough NH₃, fast enough.'], ['L’équilibre dit « combien », la vitesse dit « quand ».', 'Equilibrium says “how much”, rate says “when”.']],
      predis: { avant: 2, vu: [2, 'quatre'], q: ['Quelle température choisirais-tu?', 'Which temperature would you choose?'], choix: [['300 °C', '300 °C'], ['entre les deux', 'in between'], ['550 °C', '550 °C']], bon: 1 },
      question: { q: ['Pourquoi ne pas travailler à 300 °C?', 'Why not work at 300 °C?'], choix: [['il y aurait moins de NH₃ à l’équilibre', 'there would be less NH₃ at equilibrium'], ['K~c~ serait trop petite', 'K~c~ would be too small'], ['il faudrait attendre trop longtemps', 'we would have to wait too long']], bon: 2, oui: ['Oui! L’équilibre serait bon, mais la réaction trop lente.', 'Yes! The equilibrium would be good, but the reaction too slow.'], non: [['Pas tout à fait. Il y en aurait plus.', 'Not quite. There would be more.'], ['Pas tout à fait. K~c~ est plus grande à froid.', 'Not quite. K~c~ is larger when cold.'], 0] } },
    { id: 5, titre: ['Le catalyseur de fer', 'The iron catalyst'], tag: ['du fer', 'iron'], phrases: [
      ['Le réacteur contient du {fer}fer. Les molécules se {posent}posent sur sa surface.', 'The reactor contains {fer}iron. The molecules {posent}land on its surface.'],
      ['Là, la triple liaison du [n:N₂] se {brise}brise plus facilement.', 'There, the triple bond of [n:N₂] {brise}breaks more easily.'],
      ['Les atomes d’hydrogène s’{ajoutent}ajoutent, puis l’[a:ammoniac] {repart}repart.', 'The hydrogen atoms {ajoutent}join on, then the [a:ammonia] {repart}leaves.'],
      ['Le fer ne change pas l’{eq}équilibre. Il permet de travailler moins {chaud}chaud.', 'Iron does not change the {eq}equilibrium. It lets us work at a lower {chaud}temperature.']
    ],
      ligne: [['Le fer accélère les deux sens.', 'Iron speeds up both directions.'], ['Sans lui, il faudrait chauffer plus et perdre du NH₃.', 'Without it, we would have to heat more and lose NH₃.']],
      question: { q: ['Quel est l’avantage du catalyseur pour l’usine?', 'What is the advantage of the catalyst for the plant?'], choix: [['une vitesse suffisante sans trop chauffer', 'a sufficient rate without heating too much'], ['un K~c~ plus grand', 'a larger K~c~'], ['une pression plus basse dans les tuyaux', 'a lower pressure in the pipes']], bon: 0, oui: ['Oui! On garde ainsi un meilleur équilibre.', 'Yes! This keeps a better equilibrium.'], non: [0, ['Pas tout à fait. Seule la température change K~c~.', 'Not quite. Only temperature changes K~c~.'], ['Pas tout à fait. Le catalyseur touche la vitesse.', 'Not quite. The catalyst affects the rate.']] } },
    { id: 6, titre: ['Retirer et recycler', 'Remove and recycle'], tag: ['15 % par passage, 98 % au total', '15% per pass, 98% overall'], phrases: [
      ['À chaque passage, environ {quinze}15 % seulement des gaz réagissent.', 'On each pass, only about {quinze}15% of the gases react.'],
      ['On {refroidit}refroidit le mélange : l’[a:ammoniac] devient {liquide}liquide, et on le retire.', 'We {refroidit}cool the mixture: the [a:ammonia] turns {liquide}liquid, and we remove it.'],
      ['Le diazote et le dihydrogène {retournent}retournent dans le réacteur.', 'The nitrogen and hydrogen {retournent}go back into the reactor.'],
      ['À force de tourner, environ {quatre}98 % des gaz finissent en ammoniac.', 'Going round and round, about {quatre}98% of the gases end up as ammonia.']
    ],
      ligne: [['On retire NH₃ et on recycle N₂ et H₂.', 'We remove NH₃ and recycle N₂ and H₂.'], ['Le mélange n’atteint jamais l’équilibre pour de bon.', 'The mixture never settles at equilibrium.']],
      question: { q: ['Pourquoi peut-on séparer NH₃ des deux autres gaz?', 'Why can NH₃ be separated from the other two gases?'], choix: [['il est coloré', 'it is coloured'], ['il devient liquide avant eux', 'it turns liquid before they do'], ['il colle au fer', 'it sticks to the iron']], bon: 1, oui: ['Oui! Ses liaisons hydrogène le font liquéfier plus facilement.', 'Yes! Its hydrogen bonds make it liquefy more easily.'], non: [['Pas tout à fait. L’ammoniac est incolore.', 'Not quite. Ammonia is colourless.'], 0, ['Pas tout à fait. S’il restait collé, le fer ne servirait plus.', 'Not quite. If it stayed stuck, the iron would stop working.']] } },
    { id: 7, titre: ['À quel prix?', 'At what cost?'], tag: ['nourrir et polluer', 'feeding and polluting'], phrases: [
      ['Environ la {moitie}moitié de l’humanité mange grâce à ces engrais.', 'About {moitie}half of humanity eats thanks to these fertilizers.'],
      ['Mais le dihydrogène vient surtout du {gaz}gaz naturel, et on rejette du {co2}CO₂.', 'But the hydrogen comes mostly from natural {gaz}gas, and {co2}CO₂ is released.'],
      ['On peut aussi le tirer de l’{eau}eau, avec de l’électricité {propre}renouvelable.', 'It can also be made from {eau}water, with {propre}renewable electricity.']
    ],
      ligne: [['Un procédé vital, mais qui rejette beaucoup de CO₂.', 'A vital process, but one that releases a lot of CO₂.'], ['On cherche à changer la source du dihydrogène.', 'People are trying to change the source of the hydrogen.']],
      question: { q: ['Dans le procédé, d’où vient la plus grande partie du CO₂?', 'In the process, where does most of the CO₂ come from?'], choix: [['du catalyseur de fer', 'from the iron catalyst'], ['de l’ammoniac', 'from the ammonia'], ['de la production du dihydrogène', 'from making the hydrogen']], bon: 2, oui: ['Oui! On le tire surtout du méthane.', 'Yes! It is made mostly from methane.'], non: [['Pas tout à fait. Le fer n’est pas consommé.', 'Not quite. The iron is not used up.'], ['Pas tout à fait. NH₃ ne contient pas de carbone.', 'Not quite. NH₃ contains no carbon.'], 0] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['Haute {pression}pression, température {moyenne}moyenne, catalyseur de {fer}fer.', 'High {pression}pressure, medium {moyenne}temperature, {fer}iron catalyst.'],
      ['On {retire}retire l’ammoniac et on {recycle}recycle le reste.', 'We {retire}remove the ammonia and {recycle}recycle the rest.'],
      ['L’usine équilibre la {quantite}quantité, la vitesse et le coût.', 'The plant balances {quantite}amount, speed and cost.']
    ] }
  ],
  buts: [
    ['expliquer le choix d’une haute pression', 'explain why a high pressure is chosen', 2],
    ['expliquer pourquoi la température est un compromis', 'explain why the temperature is a compromise', 4],
    ['décrire le rôle du catalyseur de fer', 'describe the role of the iron catalyst', 5],
    ['dire pourquoi on retire NH₃ et on recycle les gaz', 'say why NH₃ is removed and the gases are recycled', 6]
  ],
  comprendre: [
    { id: 'conditions', titre: ['Les choix de l’usine', 'The plant’s choices'], html: [
      '<div class="defile"><table><thead><tr><th></th><th>Pour l’équilibre</th><th>Pour la vitesse</th><th>Choix</th></tr></thead><tbody><tr><th>pression</th><td>haute</td><td>haute</td><td>environ 200 atm, à cause du coût</td></tr><tr><th>température</th><td>basse</td><td>élevée</td><td>400 à 450 °C</td></tr><tr><th>catalyseur</th><td>aucun effet</td><td>oui</td><td>fer</td></tr><tr><th>NH₃</th><td>le retirer</td><td>le retirer ralentit la réaction inverse</td><td>on le liquéfie</td></tr></tbody></table></div>',
      '<div class="defile"><table><thead><tr><th></th><th>For equilibrium</th><th>For the rate</th><th>Choice</th></tr></thead><tbody><tr><th>pressure</th><td>high</td><td>high</td><td>about 200 atm, because of the cost</td></tr><tr><th>temperature</th><td>low</td><td>high</td><td>400 to 450 °C</td></tr><tr><th>catalyst</th><td>no effect</td><td>yes</td><td>iron</td></tr><tr><th>NH₃</th><td>remove it</td><td>removing it slows the reverse reaction</td><td>it is liquefied</td></tr></tbody></table></div>'] },
    { id: 'proportion', titre: ['Pourquoi 1 pour 3?', 'Why 1 to 3?'], html: [
      '<p>On envoie une part de N₂ pour trois parts de H₂, comme dans l’équation. Un excès de diazote déplacerait bien l’équilibre vers la droite. Mais ces molécules en trop occuperaient la surface du fer sans pouvoir réagir.</p>',
      '<p>One part of N₂ is sent in for three parts of H₂, as in the equation. An excess of nitrogen would indeed shift the equilibrium to the right. But these extra molecules would take up space on the iron without being able to react.</p>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Dire que 450 °C donne le plus de NH₃.</b> À l’équilibre, 300 °C en donne plus. On chauffe pour la vitesse.</li><li><b>Dire que le fer augmente le rendement à l’équilibre.</b> Il fait seulement gagner du temps.</li><li><b>Confondre 15 % et 98 %.</b> Le premier vaut pour un seul passage, le second pour l’usine entière, avec le recyclage.</li></ul>',
      '<ul><li><b>Saying that 450 °C gives the most NH₃.</b> At equilibrium, 300 °C gives more. We heat for the rate.</li><li><b>Saying that iron raises the yield at equilibrium.</b> It only saves time.</li><li><b>Mixing up 15% and 98%.</b> The first is for a single pass, the second for the whole plant, with recycling.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'usine', titre: ['Dirige l’usine', 'Run the plant'], texte: ['Règle la pression et la température. Atteins 15 % d’ammoniac par passage, avec le coût le plus bas possible.', 'Set the pressure and the temperature. Reach 15% ammonia per pass, at the lowest possible cost.'] },
    { type: 'perso', id: 'recycle', titre: ['Faut-il retirer l’ammoniac?', 'Should the ammonia be removed?'], texte: ['Fais passer le mélange plusieurs fois dans le réacteur, avec et sans condenseur.', 'Send the mixture through the reactor several times, with and without the condenser.'] },
    { type: 'trier', titre: ['Quel effet?', 'What effect?'], texte: ['Pense à l’équilibre et à la vitesse.', 'Think of the equilibrium and of the rate.'], boites: [['plus de NH₃ et plus vite', 'more NH₃ and faster'], ['plus de NH₃, mais plus lentement', 'more NH₃, but slower'], ['moins de NH₃, mais plus vite', 'less NH₃, but faster'], ['même équilibre, plus vite', 'same equilibrium, faster']], items: [
      [['augmenter la pression', 'raise the pressure'], 0, ['Moins de molécules à droite, et plus de collisions.', 'Fewer molecules on the right, and more collisions.']],
      [['baisser la température', 'lower the temperature'], 1, ['La réaction est exothermique, mais le froid ralentit tout.', 'The reaction is exothermic, but cold slows everything down.']],
      [['monter à 600 °C', 'go up to 600 °C'], 2, ['L’équilibre recule vers N₂ et H₂.', 'The equilibrium moves back toward N₂ and H₂.']],
      [['ajouter du fer', 'add iron'], 3, ['Un catalyseur accélère les deux sens.', 'A catalyst speeds up both directions.']],
      [['réduire le fer en petits grains', 'break the iron into small grains'], 3, ['Plus de surface, donc plus de vitesse.', 'More surface, so more speed.']]] },
    { type: 'ordre', titre: ['Le trajet des gaz', 'The path of the gases'], texte: ['Remets les étapes dans l’ordre.', 'Put the steps in order.'], items: [
      ['On mélange N₂ et H₂, une part pour trois.', 'N₂ and H₂ are mixed, one part to three.'],
      ['On comprime le mélange à environ 200 atm.', 'The mixture is compressed to about 200 atm.'],
      ['Le mélange passe sur le fer chaud.', 'The mixture passes over the hot iron.'],
      ['On refroidit : NH₃ devient liquide.', 'It is cooled: NH₃ turns liquid.'],
      ['N₂ et H₂ retournent au réacteur.', 'N₂ and H₂ go back to the reactor.']] },
    { type: 'calcul', titre: ['Combien d’ammoniac?', 'How much ammonia?'], items: [
      { q: ['À 500 °C, K~c~ = 0,060. À l’équilibre, [N₂] = 0,50 mol/L et [H₂] = 1,50 mol/L. Calcule [NH₃].', 'At 500 °C, K~c~ = 0.060. At equilibrium, [N₂] = 0.50 mol/L and [H₂] = 1.50 mol/L. Calculate [NH₃].'], rep: .318, tol: .03, unite: ['mol/L', 'mol/L'], explique: ['[NH₃]² = 0,060 × 0,50 × 1,50³ = 0,101, donc [NH₃] = 0,32 mol/L.', '[NH₃]² = 0.060 × 0.50 × 1.50³ = 0.101, so [NH₃] = 0.32 mol/L.'] },
      { q: ['Un passage transforme 15 % des gaz. Quel pourcentage des gaz de départ reste-t-il après deux passages?', 'One pass converts 15% of the gases. What percentage of the starting gases is left after two passes?'], rep: 72.25, tol: .008, unite: ['%', '%'], explique: ['0,85 × 0,85 = 0,72. Il en reste environ 72 %.', '0.85 × 0.85 = 0.72. About 72% is left.'] }] }
  ],
  quiz: [
    { q: ['D’où vient le diazote du procédé?', 'Where does the nitrogen in the process come from?'], choix: [['du sol', 'from the soil'], ['du gaz naturel', 'from natural gas'], ['de l’air', 'from the air']], bon: 2, oui: ['Oui. L’air en contient environ 78 %.', 'Yes. Air is about 78% nitrogen.'], non: ['De l’air.', 'From the air.'], voir: 0 },
    { q: ['Pourquoi une haute pression favorise-t-elle NH₃?', 'Why does high pressure favour NH₃?'], choix: [['quatre molécules de gaz en donnent deux', 'four gas molecules give two'], ['elle change K~c~', 'it changes K~c~'], ['elle refroidit les gaz', 'it cools the gases']], bon: 0, oui: ['Oui. L’équilibre va du côté qui a le moins de molécules.', 'Yes. The equilibrium shifts to the side with fewer molecules.'], non: ['Quatre molécules de gaz en donnent deux.', 'Four gas molecules give two.'], voir: 2 },
    { q: ['Pourquoi chauffe-t-on, même si la chaleur diminue la quantité de NH₃ à l’équilibre?', 'Why do we heat, even though heat reduces the amount of NH₃ at equilibrium?'], choix: [['pour liquéfier NH₃', 'to liquefy NH₃'], ['pour que la réaction soit assez rapide', 'so that the reaction is fast enough'], ['pour augmenter K~c~', 'to increase K~c~']], bon: 1, oui: ['Oui. C’est un compromis.', 'Yes. It is a compromise.'], non: ['Pour que la réaction soit assez rapide.', 'So that the reaction is fast enough.'], voir: 4 },
    { q: ['Que fait le fer?', 'What does the iron do?'], choix: [['il réagit avec NH₃', 'it reacts with NH₃'], ['il déplace l’équilibre vers la droite', 'it shifts the equilibrium to the right'], ['il aide à briser la triple liaison de N₂', 'it helps break the triple bond of N₂']], bon: 2, oui: ['Oui. La réaction va plus vite.', 'Yes. The reaction goes faster.'], non: ['Il aide à briser la triple liaison de N₂.', 'It helps break the triple bond of N₂.'], voir: 5 },
    { q: ['Comment sépare-t-on l’ammoniac?', 'How is the ammonia separated?'], choix: [['on refroidit : il devient liquide', 'by cooling: it turns liquid'], ['on le filtre', 'by filtering'], ['on le brûle', 'by burning it']], bon: 0, oui: ['Oui. N₂ et H₂ restent gazeux.', 'Yes. N₂ and H₂ stay gases.'], non: ['On refroidit : il devient liquide.', 'By cooling: it turns liquid.'], voir: 6 },
    { q: ['Que fait-on des gaz qui n’ont pas réagi?', 'What is done with the gases that did not react?'], choix: [['on les rejette dans l’air', 'they are released into the air'], ['on les renvoie au réacteur', 'they are sent back to the reactor'], ['on les vend', 'they are sold']], bon: 1, oui: ['Oui. On arrive ainsi à environ 98 %.', 'Yes. This brings the total to about 98%.'], non: ['On les renvoie au réacteur.', 'They are sent back to the reactor.'], voir: 6 },
    { q: ['À 300 °C et 200 atm, l’équilibre contient plus de NH₃. Pourquoi ne choisit-on pas 300 °C?', 'At 300 °C and 200 atm, there is more NH₃ at equilibrium. Why isn’t 300 °C chosen?'], choix: [['le fer fondrait', 'the iron would melt'], ['l’équilibre serait trop long à atteindre', 'equilibrium would take too long to reach'], ['NH₃ exploserait', 'NH₃ would explode']], bon: 1, oui: ['Oui. La vitesse serait trop faible.', 'Yes. The rate would be too low.'], non: ['L’équilibre serait trop long à atteindre.', 'Equilibrium would take too long to reach.'], voir: 4 },
    { q: ['Comment réduire le CO₂ rejeté par le procédé?', 'How could the CO₂ released by the process be reduced?'], choix: [['tirer le dihydrogène de l’eau', 'make the hydrogen from water'], ['augmenter la température', 'raise the temperature'], ['utiliser plus de fer', 'use more iron']], bon: 0, oui: ['Oui, avec de l’électricité renouvelable.', 'Yes, with renewable electricity.'], non: ['Tirer le dihydrogène de l’eau, avec de l’électricité renouvelable.', 'Make the hydrogen from water, with renewable electricity.'], voir: 7 }
  ],
  loin: [
    { id: 'occasion', titre: ['L’occasion manquée de Le Chatelier', 'Le Chatelier’s missed chance'], html: [
      '<p>Vers 1901, Henry Le Chatelier essaie lui-même de fabriquer de l’ammoniac sous pression, avec un catalyseur de fer. De l’air reste dans l’appareil. Une explosion manque de tuer un assistant, et il abandonne. Fritz Haber y arrive en 1909, puis Carl Bosch en fait une usine, ouverte à Oppau, en Allemagne, en 1913. Plus tard, Le Chatelier dira que c’était la plus grande erreur de sa carrière scientifique.</p>',
      '<p>Around 1901, Henry Le Chatelier himself tried to make ammonia under pressure, with an iron catalyst. Some air was left in the apparatus. An explosion nearly killed an assistant, and he gave up. Fritz Haber succeeded in 1909, then Carl Bosch turned it into a plant, which opened in Oppau, Germany, in 1913. Le Chatelier later called it the greatest blunder of his scientific career.</p>'] },
    { id: 'vert', titre: ['L’ammoniac vert', 'Green ammonia'], html: [
      '<p>Fabriquer l’ammoniac produit environ 1,3 % du CO₂ que rejette le secteur de l’énergie dans le monde. L’essentiel vient du dihydrogène, tiré du méthane. L’ammoniac « vert » utilise du dihydrogène obtenu en décomposant l’eau avec de l’électricité solaire ou éolienne. La réaction avec le diazote reste la même : le compromis entre pression et température aussi.</p>',
      '<p>Making ammonia produces about 1.3% of the CO₂ released by the energy sector worldwide. Most of it comes from the hydrogen, which is made from methane. “Green” ammonia uses hydrogen obtained by splitting water with solar or wind electricity. The reaction with nitrogen stays the same, and so does the compromise between pressure and temperature.</p>'] }
  ],
  sources: [
    ['Chemguide, The Haber Process', 'https://chemguide.co.uk/physical/equilibria/haber.html'],
    ['OpenStax, Chemistry 2e, 13.3 Shifting Equilibria', 'https://openstax.org/books/chemistry-2e/pages/13-3-shifting-equilibria-le-chateliers-principle'],
    ['Haber process, Wikipedia (constantes, dates)', 'https://en.wikipedia.org/wiki/Haber_process'],
    ['Our World in Data, How many people does synthetic fertilizer feed?', 'https://ourworldindata.org/how-many-people-does-synthetic-fertilizer-feed'],
    ['World Economic Forum, Green ammonia', 'https://www.weforum.org/stories/2023/11/green-ammonia-climate-change-energy-transition/'],
    ['Henry Louis Le Chatelier, Wikipedia', 'https://en.wikipedia.org/wiki/Henry_Louis_Le_Chatelier']
  ],
  dire: { fr: { 'Haber-Bosch': 'Habère Boche', 'Chatelier': 'Châtelier' }, en: { 'Haber-Bosch': 'hah ber bosh', 'Chatelier': 'shah tell yay' } }
};
