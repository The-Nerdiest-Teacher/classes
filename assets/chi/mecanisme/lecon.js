const LECON = {
  volet: 'D', rang: 140, outils: 'thermo',
  titre: ['Les mécanismes de réaction', 'Reaction mechanisms'], court: ['Mécanismes', 'Mechanisms'],
  intro: ['Une équation donne le début et la fin. Entre les deux, les molécules avancent par petites étapes, et une seule fixe le rythme.', 'An equation gives the start and the end. In between, the molecules go through small steps, and only one sets the pace.'],
  codes: 'D1.7',
  vignette: [3, 1, 'part'],
  couleurs: { l: '#c2420e', i: '#7a4fd6', p: '#12884f' },
  blocs: [
    [['Des étapes', 'Steps'], '#cfe0ff', [1, 2, 3]],
    [['Le rythme', 'The pace'], '#ffe08a', [4, 5, 6]],
    [['Les rôles', 'The roles'], '#bff0d3', [7]]
  ],
  scenes: [
    { id: 0, titre: ['Vingt-sept molécules à la fois?', 'Twenty-seven molecules at once?'], phrases: [
      ['Pour brûler {deux}deux molécules d’octane, il faut {vingt}vingt-cinq molécules de dioxygène.', 'To burn {deux}two octane molecules, {vingt}twenty-five oxygen molecules are needed.'],
      ['Ces vingt-sept molécules ne se rencontrent {jamais}jamais toutes au même instant. La réaction avance donc par {etapes}étapes.', 'These twenty-seven molecules {jamais}never all meet at the same instant. So the reaction goes through {etapes}steps.']
    ] },
    { id: 1, titre: ['L’étape élémentaire', 'The elementary step'], tag: ['étape', 'step'], phrases: [
      ['Dans un gaz, les molécules se cognent sans cesse, {deux}deux par deux.', 'In a gas, the molecules hit each other all the time, {deux}two at a time.'],
      ['Que {trois}trois molécules se touchent au même instant, c’est plus de {mille}mille fois plus rare.', '{trois}Three molecules touching at the same instant is more than a {mille}thousand times rarer.'],
      ['Une [w:{elem}étape élémentaire] est donc presque toujours un choc entre deux particules, ou une seule molécule qui se {casse}casse.', 'An [w:{elem}elementary step] is therefore almost always a collision between two particles, or a single molecule that {casse}breaks.']
    ],
      ligne: [['Un mécanisme est la liste des étapes élémentaires d’une réaction.', 'A mechanism is the list of the elementary steps of a reaction.'], ['L’équation globale ne montre pas ces étapes.', 'The overall equation does not show these steps.']],
      question: { q: ['Laquelle de ces équations peut être une étape élémentaire?', 'Which of these equations can be an elementary step?'], choix: [['2 C₈H₁₈ + 25 O₂ → 16 CO₂ + 18 H₂O', '2 C₈H₁₈ + 25 O₂ → 16 CO₂ + 18 H₂O'], ['4 NH₃ + 5 O₂ → 4 NO + 6 H₂O', '4 NH₃ + 5 O₂ → 4 NO + 6 H₂O'], ['Cl + O₃ → ClO + O₂', 'Cl + O₃ → ClO + O₂']], bon: 2, oui: ['Oui! Deux particules seulement se rencontrent.', 'Yes! Only two particles meet.'], non: [['Pas tout à fait. Compte les particules qui devraient se rencontrer.', 'Not quite. Count the particles that would have to meet.'], ['Pas tout à fait. Compte les particules qui devraient se rencontrer.', 'Not quite. Count the particles that would have to meet.'], 0] } },
    { id: 2, titre: ['Première étape', 'First step'], tag: ['étape 1', 'step 1'], phrases: [
      ['Prenons NO₂ et CO, qui donnent NO et CO₂. À basse température, le CO ne fait rien au {debut}début.', 'Take NO₂ and CO, which give NO and CO₂. At low temperature, CO does nothing at {debut}first.'],
      ['Ce sont deux molécules de NO₂ qui se {rencontrent}rencontrent. L’une {donne}donne un oxygène à l’autre.', 'It is two NO₂ molecules that {rencontrent}meet. One {donne}gives an oxygen to the other.'],
      ['Il se forme du NO, un produit, et du [i:{no3}NO₃], qui ne va pas durer.', 'This forms NO, a product, and [i:{no3}NO₃], which will not last.']
    ],
      ligne: [['Étape 1 : NO₂ + NO₂ → NO₃ + NO', 'Step 1: NO₂ + NO₂ → NO₃ + NO'], ['Cette étape est lente : son énergie d’activation est haute.', 'This step is slow: its activation energy is high.']],
      question: { q: ['À la fin de l’étape 1, le CO a-t-il réagi?', 'At the end of step 1, has the CO reacted?'], choix: [['oui, avec NO₂', 'yes, with NO₂'], ['non, pas encore', 'no, not yet'], ['oui, avec NO', 'yes, with NO']], bon: 1, oui: ['Oui! Il attend l’étape 2.', 'Yes! It is waiting for step 2.'], non: [['Pas tout à fait. Regarde les réactifs de l’étape 1.', 'Not quite. Look at the reactants of step 1.'], 0, ['Pas tout à fait. Regarde les réactifs de l’étape 1.', 'Not quite. Look at the reactants of step 1.']] } },
    { id: 3, titre: ['Deuxième étape', 'Second step'], tag: ['étape 2', 'step 2'], phrases: [
      ['Aussitôt, un CO rencontre ce NO₃ et lui {prend}prend un oxygène.', 'Right away, a CO meets this NO₃ and {prend}takes an oxygen from it.'],
      ['Le CO₂ {part}part, et il reste une molécule de NO₂.', 'The CO₂ {part}leaves, and one NO₂ molecule remains.'],
      ['Additionnons les deux étapes. NO₃ est des deux côtés : on le {barre}barre. C’est un [i:{inter}intermédiaire].', 'Let us add the two steps. NO₃ is on both sides: we {barre}cross it out. It is an [i:{inter}intermediate].']
    ],
      ligne: [['Étape 2 : NO₃ + CO → NO₂ + CO₂', 'Step 2: NO₃ + CO → NO₂ + CO₂'], ['Bilan : NO₂ + CO → NO + CO₂', 'Overall: NO₂ + CO → NO + CO₂']],
      question: { q: ['Un intermédiaire est une espèce…', 'An intermediate is a species…'], choix: [['formée à une étape, puis consommée', 'formed in one step, then used up'], ['présente au début et à la fin', 'present at the start and at the end'], ['qui apparaît dans l’équation globale', 'that appears in the overall equation']], bon: 0, oui: ['Oui! NO₃ naît à l’étape 1 et disparaît à l’étape 2.', 'Yes! NO₃ is born in step 1 and disappears in step 2.'], non: [0, ['Pas tout à fait. Suis NO₃ d’une étape à l’autre.', 'Not quite. Follow NO₃ from one step to the other.'], ['Pas tout à fait. Suis NO₃ d’une étape à l’autre.', 'Not quite. Follow NO₃ from one step to the other.']] } },
    { id: 4, titre: ['L’étape lente fixe le rythme', 'The slow step sets the pace'], tag: ['étape lente', 'slow step'], phrases: [
      ['Imagine deux portes. La {une}première est étroite, la seconde est large. Les billes sortent au rythme de la porte [l:{etroite}étroite].', 'Imagine two gates. The {une}first is narrow, the second is wide. The balls come out at the pace of the [l:{etroite}narrow] gate.'],
      ['{elargis}Élargis encore la seconde : rien ne change.', '{elargis}Widen the second one even more: nothing changes.'],
      ['Élargis la {premiere}première, et tout accélère. Dans un mécanisme, c’est pareil : l’étape la plus {lente}lente fixe la vitesse.', 'Widen the {premiere}first one, and everything speeds up. It is the same in a mechanism: the {lente}slowest step sets the rate.']
    ],
      predis: { avant: 1, vu: [1, 'elargis'], q: ['On élargit la seconde porte, celle qui était déjà large. Les billes sortent…', 'We widen the second gate, the one that was already wide. The balls come out…'], choix: [['plus vite', 'faster'], ['au même rythme', 'at the same pace'], ['moins vite', 'slower']], bon: 1 },
      ligne: [['On l’appelle l’étape déterminante.', 'It is called the rate-determining step.'], ['Pour accélérer la réaction, il faut accélérer cette étape.', 'To speed up the reaction, this step must be sped up.']],
      question: { q: ['Une réaction a trois étapes : 2 s, 60 s et 5 s. Laquelle doit-on accélérer?', 'A reaction has three steps: 2 s, 60 s and 5 s. Which one should be sped up?'], choix: [['celle de 2 s', 'the 2 s one'], ['celle de 5 s', 'the 5 s one'], ['celle de 60 s', 'the 60 s one']], bon: 2, oui: ['Oui! Les autres ne comptent presque pas.', 'Yes! The others hardly matter.'], non: [['Pas tout à fait. Cherche la porte la plus étroite.', 'Not quite. Look for the narrowest gate.'], ['Pas tout à fait. Cherche la porte la plus étroite.', 'Not quite. Look for the narrowest gate.'], 0] } },
    { id: 5, titre: ['Deux barrières à franchir', 'Two barriers to cross'], tag: ['deux barrières', 'two barriers'], phrases: [
      ['Sur le diagramme d’énergie, chaque étape a sa {barriere}barrière.', 'On the energy diagram, each step has its own {barriere}barrier.'],
      ['Ici, la première est la plus haute : c’est l’[l:{lente}étape lente]. Au {creux}creux, entre les deux, se trouve l’[i:{inter}intermédiaire].', 'Here the first is the highest: it is the [l:{lente}slow step]. In the {creux}dip between the two lies the [i:{inter}intermediate].'],
      ['Aux {sommets}sommets, il n’y a que des complexes activés, qu’on ne peut pas isoler.', 'At the {sommets}peaks, there are only activated complexes, which cannot be isolated.']
    ],
      ligne: [['Autant de sommets que d’étapes.', 'As many peaks as steps.'], ['ΔH ne dépend que du départ et de l’arrivée.', 'ΔH depends only on the start and the end.']],
      question: { q: ['Un diagramme montre trois sommets. Combien d’intermédiaires y a-t-il?', 'A diagram shows three peaks. How many intermediates are there?'], choix: [['un', 'one'], ['deux', 'two'], ['trois', 'three']], bon: 1, oui: ['Oui! Il y a deux creux entre trois sommets.', 'Yes! There are two dips between three peaks.'], non: [['Pas tout à fait. Compte les creux entre les sommets.', 'Not quite. Count the dips between the peaks.'], 0, ['Pas tout à fait. Compte les creux entre les sommets.', 'Not quite. Count the dips between the peaks.']] } },
    { id: 6, titre: ['Les indices de l’expérience', 'Clues from the experiment'], tag: ['indices', 'clues'], phrases: [
      ['Comment a-t-on deviné ces étapes? On a {mesure}mesuré la vitesse, à moins de 225 °C.', 'How were these steps worked out? The rate was {mesure}measured, below 225 °C.'],
      ['Si on double le {co}CO, rien ne change. Il n’est donc pas dans l’étape lente.', 'If we double the {co}CO, nothing changes. So it is not in the slow step.'],
      ['Si on double le {no2}NO₂, la vitesse est multipliée par {quatre}quatre : l’étape lente en utilise deux molécules.', 'If we double the {no2}NO₂, the rate is multiplied by {quatre}four: the slow step uses two of its molecules.']
    ],
      ligne: [['Un mécanisme est une hypothèse : il doit expliquer les vitesses mesurées.', 'A mechanism is a hypothesis: it must explain the measured rates.'], ['Au-dessus de 225 °C, la réaction se fait plutôt en un seul choc.', 'Above 225 °C, the reaction happens in a single collision instead.']],
      question: { q: ['On triple le CO, à moins de 225 °C. La vitesse…', 'We triple the CO, below 225 °C. The rate…'], choix: [['ne change pas', 'does not change'], ['triple', 'triples'], ['est multipliée par 9', 'is multiplied by 9']], bon: 0, oui: ['Oui! Le CO n’agit qu’à l’étape rapide.', 'Yes! CO only acts in the fast step.'], non: [0, ['Pas tout à fait. À quelle étape le CO réagit-il?', 'Not quite. In which step does CO react?'], ['Pas tout à fait. À quelle étape le CO réagit-il?', 'Not quite. In which step does CO react?']] } },
    { id: 7, titre: ['Catalyseur ou intermédiaire?', 'Catalyst or intermediate?'], tag: ['rôles', 'roles'], phrases: [
      ['Reprenons l’ozone et le chlore. Dans ces deux étapes, {cl}Cl et ClO disparaissent tous deux du {bilan}bilan.', 'Back to ozone and chlorine. In these two steps, {cl}Cl and ClO both vanish from the {bilan}overall equation.'],
      ['Le [p:{cata}catalyseur], Cl, est là au départ. Il est consommé, puis il revient.', 'The [p:{cata}catalyst], Cl, is there at the start. It is used up, then it comes back.'],
      ['L’[i:{inter}intermédiaire], ClO, n’est pas là au départ. Il se forme, puis il {disparait}disparaît.', 'The [i:{inter}intermediate], ClO, is not there at the start. It forms, then it {disparait}disappears.']
    ],
      ligne: [['Catalyseur : d’abord réactif, puis produit.', 'Catalyst: first a reactant, then a product.'], ['Intermédiaire : d’abord produit, puis réactif.', 'Intermediate: first a product, then a reactant.']],
      question: { q: ['H₂O₂ + I⁻ → H₂O + IO⁻, puis H₂O₂ + IO⁻ → H₂O + O₂ + I⁻. L’ion IO⁻ est…', 'H₂O₂ + I⁻ → H₂O + IO⁻, then H₂O₂ + IO⁻ → H₂O + O₂ + I⁻. The IO⁻ ion is…'], choix: [['le catalyseur', 'the catalyst'], ['un produit', 'a product'], ['l’intermédiaire', 'the intermediate']], bon: 2, oui: ['Oui! Il est formé, puis consommé.', 'Yes! It is formed, then used up.'], non: [['Pas tout à fait. Est-il là au départ?', 'Not quite. Is it there at the start?'], ['Pas tout à fait. Regarde la deuxième étape.', 'Not quite. Look at the second step.'], 0] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['Une réaction avance par étapes, avec {deux}deux particules à la fois. La somme des étapes donne l’équation {globale}globale.', 'A reaction goes through steps, with {deux}two particles at a time. The sum of the steps gives the {globale}overall equation.'],
      ['L’étape la plus {lente}lente fixe le rythme. C’est elle que révèle la mesure des vitesses.', 'The {lente}slowest step sets the pace. It is the one that rate measurements reveal.']
    ] }
  ],
  buts: [
    ['expliquer pourquoi une réaction se fait en plusieurs étapes', 'explain why a reaction happens in several steps', 1],
    ['suivre les atomes dans un mécanisme en deux étapes', 'follow the atoms in a two-step mechanism', 2],
    ['additionner les étapes et trouver l’intermédiaire', 'add the steps and find the intermediate', 3],
    ['expliquer le rôle de l’étape lente', 'explain the role of the slow step', 4],
    ['lire un diagramme d’énergie à deux sommets', 'read an energy diagram with two peaks', 5],
    ['relier un mécanisme à des mesures de vitesse', 'link a mechanism to rate measurements', 6],
    ['distinguer un catalyseur d’un intermédiaire', 'tell a catalyst from an intermediate', 7]
  ],
  comprendre: [
    { id: 'verifier', titre: ['Vérifier un mécanisme', 'Checking a mechanism'], html: [
      '<ol><li><b>Additionne les étapes.</b> Barre ce qui apparaît autant de fois à gauche qu’à droite. Tu dois retrouver l’équation globale.</li><li><b>Compte les particules de chaque étape.</b> Une ou deux, rarement trois.</li><li><b>Compare avec les vitesses mesurées.</b> Seules les espèces de l’étape lente, ou d’une étape qui la précède, changent la vitesse.</li></ol><p>Si les trois points sont vérifiés, le mécanisme est possible. Cela ne prouve pas qu’il est vrai : un autre peut expliquer les mêmes mesures.</p>',
      '<ol><li><b>Add the steps.</b> Cross out what appears as many times on the left as on the right. You must find the overall equation.</li><li><b>Count the particles in each step.</b> One or two, rarely three.</li><li><b>Compare with the measured rates.</b> Only the species in the slow step, or in a step before it, change the rate.</li></ol><p>If all three points hold, the mechanism is possible. This does not prove that it is true: another one may explain the same measurements.</p>'] },
    { id: 'pasconfondre', titre: ['Intermédiaire et complexe activé', 'Intermediate and activated complex'], html: [
      '<ul><li><b>L’intermédiaire</b> est une vraie molécule, dans un creux du diagramme. On peut parfois la détecter, comme NO₃ ou ClO.</li><li><b>Le complexe activé</b> est au sommet. Ses liaisons sont à moitié cassées et à moitié formées, et il ne dure qu’un instant.</li></ul>',
      '<ul><li><b>The intermediate</b> is a real molecule, in a dip of the diagram. It can sometimes be detected, like NO₃ or ClO.</li><li><b>The activated complex</b> is at the peak. Its bonds are half broken and half formed, and it lasts only an instant.</li></ul>'] },
    { id: 'temps', titre: ['Attention à l’étape lente', 'Careful with the slow step'], html: [
      '<p>L’étape lente n’est pas toujours la première. Si une étape rapide la précède, les réactifs de cette étape rapide comptent aussi dans la vitesse. Et si on chauffe, une autre étape, ou même un autre mécanisme, peut prendre le relais, comme pour NO₂ et CO au-dessus de 225 °C.</p>',
      '<p>The slow step is not always the first one. If a fast step comes before it, the reactants of that fast step also count in the rate. And if we heat, another step, or even another mechanism, can take over, as for NO₂ and CO above 225 °C.</p>'] }
  ],
  exercices: [
    { type: 'perso', id: 'etapes', titre: ['A devient I, puis I devient P', 'A becomes I, then I becomes P'], texte: ['Règle la vitesse des deux étapes, puis regarde combien d’intermédiaire I s’accumule.', 'Set the speed of the two steps, then see how much of the intermediate I builds up.'] },
    { type: 'perso', id: 'roles', titre: ['Qui joue quel rôle?', 'Who plays which role?'], texte: ['Donne un rôle à chaque espèce, puis vérifie.', 'Give each species a role, then check.'] },
    { type: 'nommer', titre: ['Le diagramme à deux sommets', 'The diagram with two peaks'], texte: ['Choisis le nom du numéro allumé.', 'Choose the name of the lit number.'], image: 'sommets', points: [
      [-6.3, 0, ['réactifs', 'reactants'], ['NO₂ et CO, au départ.', 'NO₂ and CO, at the start.']],
      [-3.6, 3.15, ['étape lente', 'slow step'], ['La barrière la plus haute.', 'The highest barrier.']],
      [-.55, .55, ['intermédiaire', 'intermediate'], ['NO₃, dans le creux.', 'NO₃, in the dip.']],
      [1.7, 2.3, ['étape rapide', 'fast step'], ['Une petite barrière à partir du creux.', 'A small barrier, starting from the dip.']],
      [6.2, -1.5, ['produits', 'products'], ['NO et CO₂, à la fin.', 'NO and CO₂, at the end.']]] },
    { type: 'trier', titre: ['Combien de particules?', 'How many particles?'], boites: [['une seule', 'just one'], ['deux', 'two'], ['trop pour une seule étape', 'too many for one step']], items: [
      [['O₃ → O₂ + O', 'O₃ → O₂ + O'], 0, ['La molécule se casse toute seule.', 'The molecule breaks by itself.']], [['NO₃ + CO → NO₂ + CO₂', 'NO₃ + CO → NO₂ + CO₂'], 1, ['Un choc à deux.', 'A collision of two.']], [['CH₄ + 2 O₂ → CO₂ + 2 H₂O', 'CH₄ + 2 O₂ → CO₂ + 2 H₂O'], 2, ['Trois molécules, et beaucoup de liaisons à changer.', 'Three molecules, and many bonds to change.']], [['O + O₃ → 2 O₂', 'O + O₃ → 2 O₂'], 1, ['Un atome et une molécule.', 'One atom and one molecule.']], [['C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O', 'C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O'], 2, ['Six molécules ne se rencontrent pas au même instant.', 'Six molecules do not meet at the same instant.']], [['Cl₂ → 2 Cl, sous l’effet de la lumière', 'Cl₂ → 2 Cl, under light'], 0, ['La lumière casse une molécule.', 'Light breaks one molecule.']]] },
    { type: 'cartes', titre: ['Le vocabulaire', 'Vocabulary'], items: [
      [['mécanisme', 'mechanism'], ['la suite des étapes élémentaires', 'the series of elementary steps']],
      [['étape élémentaire', 'elementary step'], ['ce qui se passe en une seule rencontre', 'what happens in a single meeting']],
      [['étape déterminante', 'rate-determining step'], ['l’étape la plus lente, qui fixe le rythme', 'the slowest step, which sets the pace']],
      [['intermédiaire', 'intermediate'], ['formé à une étape, consommé à une autre', 'formed in one step, used up in another']],
      [['catalyseur', 'catalyst'], ['consommé à une étape, reformé à une autre', 'used up in one step, formed again in another']],
      [['équation globale', 'overall equation'], ['la somme des étapes', 'the sum of the steps']]] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['L’équation globale montre toutes les étapes.', 'The overall equation shows all the steps.'], false, ['Elle ne montre que le début et la fin.', 'It only shows the start and the end.']],
      [['Doubler un réactif qui n’agit qu’après l’étape lente ne change pas la vitesse.', 'Doubling a reactant that only acts after the slow step does not change the rate.'], true, ['C’est le cas du CO, à moins de 225 °C.', 'This is the case of CO, below 225 °C.']],
      [['Une expérience peut prouver qu’un mécanisme est le seul possible.', 'An experiment can prove that a mechanism is the only possible one.'], false, ['Elle peut l’appuyer ou le rejeter.', 'It can support it or rule it out.']],
      [['Un intermédiaire se trouve au sommet d’une barrière.', 'An intermediate is at the top of a barrier.'], false, ['Il est dans un creux. Au sommet, c’est un complexe activé.', 'It is in a dip. At the top there is an activated complex.']]] },
    { type: 'ecrit', titre: ['Explique avec tes mots', 'Explain in your own words'], items: [
      [['L’ozone peut se décomposer sans chlore : O₃ → O₂ + O, puis O + O₃ → 2 O₂. Donne l’équation globale et l’intermédiaire.', 'Ozone can break down without chlorine: O₃ → O₂ + O, then O + O₃ → 2 O₂. Give the overall equation and the intermediate.'], ['En additionnant, on a O₃ + O + O₃ → O₂ + O + 2 O₂. L’atome O est des deux côtés, donc on le barre : 2 O₃ → 3 O₂. L’intermédiaire est l’atome O : il est formé à la première étape et consommé à la seconde. Il n’y a pas de catalyseur, car aucune espèce présente au départ n’est reformée.', 'Adding the steps gives O₃ + O + O₃ → O₂ + O + 2 O₂. The O atom is on both sides, so it is crossed out: 2 O₃ → 3 O₂. The intermediate is the O atom: it is formed in the first step and used up in the second. There is no catalyst, because no species present at the start is formed again.']]] }
  ],
  quiz: [
    { q: ['Pourquoi une réaction se fait-elle rarement en une seule étape?', 'Why does a reaction rarely happen in a single step?'], choix: [['les molécules sont trop lentes', 'the molecules are too slow'], ['plus de deux particules se rencontrent rarement au même instant', 'more than two particles rarely meet at the same instant'], ['il faut toujours un catalyseur', 'a catalyst is always needed']], bon: 1, oui: ['Oui.', 'Yes.'], non: ['Plus de deux particules se rencontrent rarement au même instant.', 'More than two particles rarely meet at the same instant.'], voir: 1 },
    { q: ['Étape 1 : A + B → C. Étape 2 : C + D → E. L’intermédiaire est…', 'Step 1: A + B → C. Step 2: C + D → E. The intermediate is…'], choix: [['C', 'C'], ['D', 'D'], ['E', 'E']], bon: 0, oui: ['Oui. C est formé, puis consommé.', 'Yes. C is formed, then used up.'], non: ['C : il est formé, puis consommé.', 'C: it is formed, then used up.'], voir: 3 },
    { q: ['Et l’équation globale de ce mécanisme est…', 'And the overall equation of this mechanism is…'], choix: [['A + B → E', 'A + B → E'], ['C + D → E', 'C + D → E'], ['A + B + D → E', 'A + B + D → E']], bon: 2, oui: ['Oui.', 'Yes.'], non: ['A + B + D → E : on barre C.', 'A + B + D → E: we cross out C.'], voir: 3 },
    { q: ['L’étape déterminante est toujours…', 'The rate-determining step is always…'], choix: [['la première', 'the first'], ['la plus lente', 'the slowest'], ['la dernière', 'the last']], bon: 1, oui: ['Oui.', 'Yes.'], non: ['La plus lente.', 'The slowest.'], voir: 4 },
    { q: ['Sur un diagramme d’énergie, un intermédiaire se trouve…', 'On an energy diagram, an intermediate is found…'], choix: [['à un sommet', 'at a peak'], ['tout à la fin', 'at the very end'], ['dans un creux entre deux sommets', 'in a dip between two peaks']], bon: 2, oui: ['Oui.', 'Yes.'], non: ['Dans un creux entre deux sommets.', 'In a dip between two peaks.'], voir: 5 },
    { q: ['Doubler [B] ne change pas la vitesse. Que peut-on conclure?', 'Doubling [B] does not change the rate. What can we conclude?'], choix: [['B n’est pas dans l’étape lente', 'B is not in the slow step'], ['B est un produit', 'B is a product'], ['B est un catalyseur', 'B is a catalyst']], bon: 0, oui: ['Oui. B réagit après l’étape lente.', 'Yes. B reacts after the slow step.'], non: ['B n’est pas dans l’étape lente.', 'B is not in the slow step.'], voir: 6 },
    { q: ['Une espèce est consommée à l’étape 1 et reformée à l’étape 2. C’est…', 'A species is used up in step 1 and formed again in step 2. It is…'], choix: [['un intermédiaire', 'an intermediate'], ['un catalyseur', 'a catalyst'], ['un complexe activé', 'an activated complex']], bon: 1, oui: ['Oui.', 'Yes.'], non: ['Un catalyseur.', 'A catalyst.'], voir: 7 }
  ],
  loin: [
    { id: 'jets', titre: ['Observer un seul choc', 'Watching a single collision'], html: [
      '<p>Dans un flacon, des milliards de chocs se mélangent. Dudley Herschbach et Yuan T. Lee ont trouvé comment en étudier un à la fois : ils croisent deux jets très fins de molécules dans le vide, puis ils mesurent où partent les produits et à quelle vitesse. On voit ainsi une étape élémentaire, seule. Ils ont reçu le prix Nobel de chimie en 1986, avec John Polanyi, de l’Université de Toronto.</p>',
      '<p>In a flask, billions of collisions mix together. Dudley Herschbach and Yuan T. Lee found out how to study one at a time: they cross two very fine beams of molecules in a vacuum, then measure where the products go and how fast. This shows a single elementary step on its own. They received the Nobel Prize in Chemistry in 1986, with John Polanyi, of the University of Toronto.</p>'] },
    { id: 'trois', titre: ['Quelques rencontres à trois', 'A few meetings of three'], html: [
      '<p>Il existe quand même des étapes à trois particules. OpenStax cite 2 NO + O₂ → 2 NO₂ et 2 NO + Cl₂ → 2 NOCl. Leur vitesse mesurée est compatible avec un choc à trois. Elle l’est aussi avec un autre mécanisme : deux molécules se lient d’abord pour un instant, puis une troisième arrive. Les mesures de vitesse seules ne permettent pas de choisir.</p>',
      '<p>Steps with three particles do exist. OpenStax gives 2 NO + O₂ → 2 NO₂ and 2 NO + Cl₂ → 2 NOCl. Their measured rate fits a collision of three. It also fits another mechanism: two molecules first stick together for an instant, then a third one arrives. Rate measurements alone cannot decide.</p>'] }
  ],
  sources: [
    ['OpenStax, Chemistry 2e, 12.6 Reaction Mechanisms', 'https://openstax.org/books/chemistry-2e/pages/12-6-reaction-mechanisms'],
    ['OpenStax, Chemistry 2e, 12.7 Catalysis', 'https://openstax.org/books/chemistry-2e/pages/12-7-catalysis'],
    ['Prix Nobel de chimie 1986', 'https://www.nobelprize.org/prizes/chemistry/1986/press-release/']
  ],
  dire: { fr: { 'Eₐ': 'E a' }, en: { 'Eₐ': 'E A' } }
};
