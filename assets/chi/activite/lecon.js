const LECON = {
  volet: 'F', rang: 40, outils: 'electrochimie',
  titre: ['La série d’activité', 'The activity series'], court: ['Série d’activité', 'Activity series'],
  intro: ['Le zinc remplace le cuivre, mais le cuivre ne remplace pas le zinc. En comparant les métaux deux à deux, on peut tous les classer.', 'Zinc replaces copper, but copper does not replace zinc. By comparing metals two at a time, we can rank them all.'],
  codes: 'F2.1',
  vignette: [2, 1, 'arbre'],
  couleurs: { o: '#c2262e', r: '#1f55e0' },
  blocs: [
    [['Observer', 'Observe'], '#cfe0ff', [1, 2]],
    [['Classer', 'Rank'], '#ffd9b8', [3, 4, 5]],
    [['Autres cas', 'Other cases'], '#c9efd9', [6, 7]]
  ],
  scenes: [
    { id: 0, titre: ['La série d’activité', 'The activity series'], phrases: [
      ['Quatre {plaques}plaques de métal, quatre solutions d’ions. On attend quelques minutes.', 'Four metal {plaques}plates, four solutions of ions. We wait a few minutes.'],
      ['Dans deux béchers, un {depot}dépôt apparaît. Dans les deux autres, il ne se passe {rien}rien.', 'In two beakers, a {depot}deposit appears. In the other two, {rien}nothing happens.'],
      ['Peut-on {prevoir}prévoir le résultat sans faire l’expérience?', 'Can we {prevoir}predict the result without doing the experiment?']
    ] },
    { id: 1, titre: ['Un seul sens fonctionne', 'Only one way works'], tag: ['un sens', 'one way'], phrases: [
      ['Le zinc donne ses électrons aux ions {cu2}Cu²⁺. Du cuivre se dépose, et le zinc s’use.', 'Zinc gives its electrons to {cu2}Cu²⁺ ions. Copper is deposited, and the zinc wears away.'],
      ['Essayons l’inverse : une plaque de cuivre dans des ions {zn2}Zn²⁺. Rien ne {change}change.', 'Let us try the reverse: a copper plate in {zn2}Zn²⁺ ions. Nothing {change}changes.'],
      ['Le zinc est donc un meilleur [w:{agent}agent réducteur] que le cuivre : il cède plus facilement ses électrons.', 'So zinc is a better [w:{agent}reducing agent] than copper: it gives up its electrons more easily.']
    ],
      ligne: [['Zn + Cu²⁺ réagit, Cu + Zn²⁺ ne réagit pas.', 'Zn + Cu²⁺ reacts, Cu + Zn²⁺ does not.'], ['Un métal est meilleur que l’autre pour céder ses électrons.', 'One metal is better than the other at giving up its electrons.']],
      predis: { avant: 1, vu: [1, 'change'], q: ['On plonge une plaque de cuivre dans une solution de Zn²⁺. Que va-t-il se passer?', 'We dip a copper plate in a Zn²⁺ solution. What will happen?'], choix: [['rien', 'nothing'], ['du zinc se dépose', 'zinc is deposited'], ['la solution devient bleue', 'the solution turns blue']], bon: 0 },
      question: { q: ['Le fer réagit avec les ions Cu²⁺. Que se passe-t-il si on met du cuivre dans des ions Fe²⁺?', 'Iron reacts with Cu²⁺ ions. What happens if we put copper in Fe²⁺ ions?'], choix: [['du fer se dépose', 'iron is deposited'], ['rien', 'nothing'], ['le cuivre se dissout', 'the copper dissolves']], bon: 1, oui: ['Oui! Si un sens fonctionne, l’autre ne fonctionne pas.', 'Yes! If one way works, the other does not.'], non: [['Pas tout à fait. Il faudrait que le cuivre cède ses électrons plus facilement que le fer.', 'Not quite. Copper would have to give up its electrons more easily than iron.'], 0, ['Pas tout à fait. Pour se dissoudre, le cuivre doit donner des électrons à quelqu’un.', 'Not quite. To dissolve, copper must give electrons to something.']] } },
    { id: 2, titre: ['L’arbre d’argent', 'The silver tree'], tag: ['argent', 'silver'], phrases: [
      ['Plongeons un fil de {fil}cuivre dans une solution d’ions {ag}Ag⁺.', 'Let us dip a {fil}copper wire in a solution of {ag}Ag⁺ ions.'],
      ['Des aiguilles d’argent {arbre}poussent sur le fil, comme les branches d’un arbre.', 'Needles of silver {arbre}grow on the wire, like the branches of a tree.'],
      ['La solution devient {bleue}bleue : des ions Cu²⁺ s’y dissolvent. Cette fois, c’est le cuivre qui {donne}donne ses électrons.', 'The solution turns {bleue}blue: Cu²⁺ ions dissolve in it. This time, copper {donne}gives its electrons.']
    ],
      ligne: [['Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag', 'Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag'], ['Le cuivre est meilleur que l’argent pour céder ses électrons.', 'Copper is better than silver at giving up its electrons.']],
      question: { q: ['Pourquoi la solution devient-elle bleue?', 'Why does the solution turn blue?'], choix: [['l’argent est bleu', 'silver is blue'], ['les ions Ag⁺ changent de couleur', 'the Ag⁺ ions change colour'], ['le cuivre oxydé forme des ions Cu²⁺', 'the oxidized copper forms Cu²⁺ ions']], bon: 2, oui: ['Oui! Le fil s’use pendant que l’argent se dépose.', 'Yes! The wire wears away while silver is deposited.'], non: [['Pas tout à fait. L’argent solide est gris brillant.', 'Not quite. Solid silver is shiny grey.'], ['Pas tout à fait. Les ions Ag⁺ sont incolores.', 'Not quite. Ag⁺ ions are colourless.'], 0] } },
    { id: 3, titre: ['Classer par comparaison', 'Ranking by comparing'], tag: ['classer', 'rank'], phrases: [
      ['Le zinc donne ses électrons à {c1}Cu²⁺. On le place donc {dessus}au-dessus du cuivre.', 'Zinc gives its electrons to {c1}Cu²⁺. So we place it {dessus}above copper.'],
      ['Le cuivre donne les siens à {a1}Ag⁺. L’argent va donc {dessous}en dessous.', 'Copper gives its own to {a1}Ag⁺. So silver goes {dessous}below.'],
      ['Le zinc réagit-il avec Ag⁺? {oui}Oui, et on le savait déjà : il est plus haut.', 'Does zinc react with Ag⁺? {oui}Yes, and we already knew it: it is higher up.'],
      ['Le {mg}magnésium réagit même avec Zn²⁺. Il prend la {tete}première place.', '{mg}Magnesium even reacts with Zn²⁺. It takes {tete}first place.']
    ],
      ligne: [['Mg, puis Zn, puis Cu, puis Ag.', 'Mg, then Zn, then Cu, then Ag.'], ['Chaque essai donne l’ordre de deux métaux.', 'Each test gives the order of two metals.']],
      question: { q: ['Le nickel réagit avec Cu²⁺, mais pas avec Zn²⁺. Où le place-t-on?', 'Nickel reacts with Cu²⁺, but not with Zn²⁺. Where do we place it?'], choix: [['entre Zn et Cu', 'between Zn and Cu'], ['au-dessus de Zn', 'above Zn'], ['entre Cu et Ag', 'between Cu and Ag']], bon: 0, oui: ['Oui! Il cède ses électrons mieux que Cu et moins bien que Zn.', 'Yes! It gives up its electrons better than Cu and less well than Zn.'], non: [0, ['Pas tout à fait. Il réagirait alors avec Zn²⁺.', 'Not quite. It would then react with Zn²⁺.'], ['Pas tout à fait. Il ne réagirait pas avec Cu²⁺.', 'Not quite. It would not react with Cu²⁺.']] } },
    { id: 4, titre: ['Lire la série complète', 'Reading the full series'], tag: ['la série', 'the series'], phrases: [
      ['Voici la [w:{serie}série d’activité]. À une extrémité, les métaux qui cèdent {facile}facilement leurs électrons.', 'Here is the [w:{serie}activity series]. At one end, the metals that give up their electrons {facile}easily.'],
      ['Un métal réagit avec les {ions}ions des métaux placés après lui. Le {fer}fer réagit avec Ni²⁺, Cu²⁺ ou Ag⁺.', 'A metal reacts with the {ions}ions of the metals placed after it. {fer}Iron reacts with Ni²⁺, Cu²⁺ or Ag⁺.'],
      ['Il ne réagit {pas}pas avec les ions des métaux placés avant lui, comme Zn²⁺ ou Mg²⁺.', 'It does {pas}not react with the ions of the metals placed before it, such as Zn²⁺ or Mg²⁺.']
    ],
      ligne: [['Un métal réduit les ions des métaux moins actifs que lui.', 'A metal reduces the ions of the metals less active than it.'], ['On prévoit le résultat sans faire l’essai.', 'We predict the result without doing the test.']],
      question: { q: ['Lequel de ces mélanges réagit?', 'Which of these mixtures reacts?'], choix: [['Ag + Pb²⁺', 'Ag + Pb²⁺'], ['Al + Fe²⁺', 'Al + Fe²⁺'], ['Cu + Mg²⁺', 'Cu + Mg²⁺']], bon: 1, oui: ['Oui! L’aluminium est placé avant le fer.', 'Yes! Aluminium is placed before iron.'], non: [['Pas tout à fait. L’argent est placé après le plomb.', 'Not quite. Silver is placed after lead.'], 0, ['Pas tout à fait. Le cuivre est placé après le magnésium.', 'Not quite. Copper is placed after magnesium.']] } },
    { id: 5, titre: ['Et avec un acide?', 'What about an acid?'], tag: ['acide', 'acid'], phrases: [
      ['Dans un acide, ce sont les ions {h}H⁺ qui prennent les électrons. Ils forment des bulles de {h2}dihydrogène.', 'In an acid, the {h}H⁺ ions take the electrons. They form bubbles of {h2}hydrogen gas.'],
      ['Le magnésium réagit {vite}très vite, le zinc et le fer plus {lent}lentement. Le cuivre ne fait {rien}rien.', 'Magnesium reacts {vite}very fast, zinc and iron more {lent}slowly. Copper does {rien}nothing.'],
      ['On peut donc placer l’{hyd}hydrogène dans la série, entre le plomb et le cuivre.', 'So we can place {hyd}hydrogen in the series, between lead and copper.']
    ],
      ligne: [['Zn + 2 H⁺ → Zn²⁺ + H₂', 'Zn + 2 H⁺ → Zn²⁺ + H₂'], ['Les métaux placés avant l’hydrogène réagissent avec un acide.', 'Metals placed before hydrogen react with an acid.']],
      question: { q: ['Quelle casserole supporterait le mieux un acide dilué?', 'Which pan would best withstand a dilute acid?'], choix: [['le fer', 'iron'], ['le zinc', 'zinc'], ['le cuivre', 'copper']], bon: 2, oui: ['Oui! Il est placé après l’hydrogène.', 'Yes! It is placed after hydrogen.'], non: [['Pas tout à fait. Le fer est placé avant l’hydrogène.', 'Not quite. Iron is placed before hydrogen.'], ['Pas tout à fait. Le zinc est placé avant l’hydrogène.', 'Not quite. Zinc is placed before hydrogen.'], 0] } },
    { id: 6, titre: ['Classer les agents oxydants', 'Ranking oxidizing agents'], tag: ['halogènes', 'halogens'], phrases: [
      ['Les halogènes, eux, {gagner}gagnent facilement des électrons. Ajoutons du {cl}chlore à des ions Br⁻.', 'Halogens, on the other hand, easily {gagner}gain electrons. Let us add {cl}chlorine to Br⁻ ions.'],
      ['La solution devient {orange}orange : du brome s’est formé. Le chlore a pris les électrons.', 'The solution turns {orange}orange: bromine has formed. Chlorine took the electrons.'],
      ['Le brome fait de même avec {i}I⁻. L’ordre est donc : {ordre}chlore, brome, iode.', 'Bromine does the same with {i}I⁻. So the order is: {ordre}chlorine, bromine, iodine.']
    ],
      ligne: [['Cl₂ + 2 Br⁻ → 2 Cl⁻ + Br₂', 'Cl₂ + 2 Br⁻ → 2 Cl⁻ + Br₂'], ['Le chlore est un meilleur agent oxydant que le brome.', 'Chlorine is a better oxidizing agent than bromine.']],
      question: { q: ['Que se passe-t-il si on ajoute de l’iode I₂ à des ions Br⁻?', 'What happens if we add iodine I₂ to Br⁻ ions?'], choix: [['rien', 'nothing'], ['du brome se forme', 'bromine forms'], ['du chlore se forme', 'chlorine forms']], bon: 0, oui: ['Oui! L’iode est un moins bon agent oxydant que le brome.', 'Yes! Iodine is a weaker oxidizing agent than bromine.'], non: [0, ['Pas tout à fait. Il faudrait que l’iode prenne les électrons de Br⁻.', 'Not quite. Iodine would have to take the electrons of Br⁻.'], ['Pas tout à fait. Il n’y a pas de chlore dans ce mélange.', 'Not quite. There is no chlorine in this mixture.']] } },
    { id: 7, titre: ['Souder des rails', 'Welding rails'], tag: ['thermite', 'thermite'], phrases: [
      ['L’{al}aluminium est bien plus actif que le fer. Mélangé à de l’oxyde de fer, il lui {arrache}prend l’oxygène.', '{al}Aluminium is much more active than iron. Mixed with iron oxide, it {arrache}takes the oxygen from it.'],
      ['La réaction dégage beaucoup de chaleur : environ {chaud}2500 °C. Le fer coule {liquide}liquide entre les deux rails.', 'The reaction gives off a lot of heat: about {chaud}2500 °C. The iron flows as a {liquide}liquid between the two rails.'],
      ['En refroidissant, il les {soude}soude. C’est la réaction de la [w:{thermite}thermite].', 'As it cools, it {soude}welds them. This is the [w:{thermite}thermite] reaction.']
    ],
      ligne: [['2 Al + Fe₂O₃ → 2 Fe + Al₂O₃', '2 Al + Fe₂O₃ → 2 Fe + Al₂O₃'], ['Deux métaux éloignés dans la série dégagent beaucoup d’énergie.', 'Two metals far apart in the series release a lot of energy.']],
      question: { q: ['Dans la thermite, qu’est-ce qui est réduit?', 'In thermite, what is reduced?'], choix: [['l’aluminium', 'aluminium'], ['les ions Fe³⁺ de l’oxyde', 'the Fe³⁺ ions in the oxide'], ['l’oxygène', 'oxygen']], bon: 1, oui: ['Oui! Le fer passe de +3 à 0.', 'Yes! Iron goes from +3 to 0.'], non: [['Pas tout à fait. L’aluminium passe de 0 à +3.', 'Not quite. Aluminium goes from 0 to +3.'], 0, ['Pas tout à fait. L’oxygène a −2 avant et après.', 'Not quite. Oxygen is −2 before and after.']] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['Plus un métal est {haut}haut dans la série, plus il cède {fac}facilement ses électrons.', 'The {haut}higher a metal is in the series, the more {fac}easily it gives up its electrons.'],
      ['Il réagit avec les ions des métaux placés {bas}plus bas, et jamais dans l’{autre}autre sens.', 'It reacts with the ions of the metals placed {bas}lower down, and never the {autre}other way.']
    ] }
  ],
  buts: [
    ['prévoir si un métal réagit avec les ions d’un autre métal', 'predict whether a metal reacts with the ions of another metal', 1],
    ['écrire l’équation d’un déplacement simple', 'write the equation of a single displacement', 2],
    ['construire une série d’activité à partir d’essais', 'build an activity series from tests', 3],
    ['utiliser la série d’activité', 'use the activity series', 4],
    ['prévoir la réaction d’un métal avec un acide', 'predict the reaction of a metal with an acid', 5],
    ['comparer des agents oxydants', 'compare oxidizing agents', 6]
  ],
  comprendre: [
    { id: 'serie', titre: ['La série, avec les acides et l’eau', 'The series, with acids and water'], html: [
      '<div class="defile"><table><thead><tr><th>Métaux</th><th>Réagissent avec</th></tr></thead><tbody><tr><th>Li, K, Ba, Ca, Na</th><td>l’eau froide, la vapeur d’eau et les acides</td></tr><tr><th>Mg, Al, Zn, Cr, Fe</th><td>la vapeur d’eau et les acides</td></tr><tr><th>Ni, Sn, Pb</th><td>les acides seulement</td></tr><tr><th>Cu, Ag, Au</th><td>ni l’eau, ni les acides comme HCl</td></tr></tbody></table></div><p>L’hydrogène est placé entre le plomb et le cuivre. L’acide nitrique attaque quand même le cuivre, mais c’est l’ion nitrate qui prend les électrons, pas H⁺.</p>',
      '<div class="defile"><table><thead><tr><th>Metals</th><th>React with</th></tr></thead><tbody><tr><th>Li, K, Ba, Ca, Na</th><td>cold water, steam and acids</td></tr><tr><th>Mg, Al, Zn, Cr, Fe</th><td>steam and acids</td></tr><tr><th>Ni, Sn, Pb</th><td>acids only</td></tr><tr><th>Cu, Ag, Au</th><td>neither water nor acids such as HCl</td></tr></tbody></table></div><p>Hydrogen is placed between lead and copper. Nitric acid does attack copper, but it is the nitrate ion that takes the electrons, not H⁺.</p>'] },
    { id: 'equation', titre: ['Écrire l’équation en trois étapes', 'Writing the equation in three steps'], html: [
      '<p>Une plaque de fer dans AgNO₃.</p><ol><li><b>Est-ce que ça réagit?</b> Le fer est placé avant l’argent : oui.</li><li><b>Les demi-réactions.</b> Fe → Fe²⁺ + 2 e⁻ et Ag⁺ + e⁻ → Ag, qu’on multiplie par 2.</li><li><b>La somme.</b> Fe + 2 Ag⁺ → Fe²⁺ + 2 Ag. L’ion nitrate est spectateur.</li></ol>',
      '<p>An iron plate in AgNO₃.</p><ol><li><b>Does it react?</b> Iron is placed before silver: yes.</li><li><b>The half-reactions.</b> Fe → Fe²⁺ + 2 e⁻ and Ag⁺ + e⁻ → Ag, which we multiply by 2.</li><li><b>The sum.</b> Fe + 2 Ag⁺ → Fe²⁺ + 2 Ag. The nitrate ion is a spectator.</li></ol>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Comparer deux métaux solides.</b> Deux plaques ne réagissent pas ensemble. Il faut un métal et les ions de l’autre.</li><li><b>Croire que l’ion le plus chargé réagit davantage.</b> C’est la place dans la série qui compte, pas la charge.</li><li><b>Oublier la couche d’oxyde de l’aluminium.</b> Une plaque d’aluminium semble souvent ne pas réagir. Son oxyde la protège, et il faut la gratter.</li></ul>',
      '<ul><li><b>Comparing two solid metals.</b> Two plates do not react together. We need a metal and the ions of the other.</li><li><b>Thinking the most charged ion reacts more.</b> It is the place in the series that matters, not the charge.</li><li><b>Forgetting the oxide layer on aluminium.</b> An aluminium plate often seems not to react. Its oxide protects it, and it must be scratched off.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'labo', titre: ['Quatre métaux mystères', 'Four mystery metals'], texte: ['Choisis un métal et une solution, puis observe. Quand tu connais l’ordre, clique les métaux du plus actif au moins actif.', 'Choose a metal and a solution, then watch. When you know the order, click the metals from most active to least active.'] },
    { type: 'trier', titre: ['Réaction ou non?', 'Reaction or not?'], texte: ['Sers-toi de la série : Mg, Al, Zn, Fe, Ni, Sn, Pb, H, Cu, Ag, Au.', 'Use the series: Mg, Al, Zn, Fe, Ni, Sn, Pb, H, Cu, Ag, Au.'], boites: [['réaction', 'reaction'], ['aucune réaction', 'no reaction']], items: [
      [['Fe + Cu²⁺', 'Fe + Cu²⁺'], 0, ['Le fer est placé avant le cuivre.', 'Iron is placed before copper.']],
      [['Ag + Ni²⁺', 'Ag + Ni²⁺'], 1, ['L’argent est placé après le nickel.', 'Silver is placed after nickel.']],
      [['Sn + H⁺', 'Sn + H⁺'], 0, ['L’étain est placé avant l’hydrogène.', 'Tin is placed before hydrogen.']],
      [['Ag + H⁺', 'Ag + H⁺'], 1, ['L’argent est placé après l’hydrogène.', 'Silver is placed after hydrogen.']],
      [['Mg + Al³⁺', 'Mg + Al³⁺'], 0, ['Le magnésium est placé avant l’aluminium.', 'Magnesium is placed before aluminium.']],
      [['Pb + Zn²⁺', 'Pb + Zn²⁺'], 1, ['Le plomb est placé après le zinc.', 'Lead is placed after zinc.']]] },
    { type: 'ordre', titre: ['À partir de résultats', 'From results'], texte: ['P réagit avec les ions de Q et de S. Q réagit seulement avec ceux de R. S réagit avec ceux de Q et de R. Range du plus actif au moins actif.', 'P reacts with the ions of Q and S. Q reacts only with those of R. S reacts with those of Q and R. Order from most active to least active.'], items: [['P', 'P'], ['S', 'S'], ['Q', 'Q'], ['R', 'R']] },
    { type: 'equation', titre: ['Équilibre le déplacement', 'Balance the displacement'], texte: ['Une case vide compte pour 1.', 'An empty box counts as 1.'], items: [
      { e: 'Al + Cu²⁺ → Al³⁺ + Cu', rep: [2, 3, 2, 3], explique: ['2 × 3 électrons donnés, 3 × 2 reçus.', '2 × 3 electrons given, 3 × 2 received.'] },
      { e: 'Mg + H⁺ → Mg²⁺ + H₂', rep: [1, 2, 1, 1], explique: ['Un Mg donne 2 électrons, un pour chaque H⁺.', 'One Mg gives 2 electrons, one for each H⁺.'] },
      { e: 'Br₂ + I⁻ → Br⁻ + I₂', rep: [1, 2, 2, 1], explique: ['Chaque I⁻ donne 1 électron, Br₂ en prend 2.', 'Each I⁻ gives 1 electron, Br₂ takes 2.'] }] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['L’or se trouve dans la nature sous forme de métal, parce qu’il cède difficilement ses électrons.', 'Gold is found in nature as a metal, because it does not easily give up its electrons.'], true, ['Il est à la fin de la série.', 'It is at the end of the series.']],
      [['Si on conserve du Cu(NO₃)₂ dans un contenant de zinc, le contenant s’use.', 'If Cu(NO₃)₂ is stored in a zinc container, the container wears away.'], true, ['Le zinc réagit avec Cu²⁺.', 'Zinc reacts with Cu²⁺.']],
      [['Un bon agent réducteur est facilement réduit.', 'A good reducing agent is easily reduced.'], false, ['Il est facilement oxydé.', 'It is easily oxidized.']],
      [['Le chlore réagit avec les ions I⁻.', 'Chlorine reacts with I⁻ ions.'], true, ['Il est meilleur agent oxydant que l’iode.', 'It is a better oxidizing agent than iodine.']]] },
    { type: 'ecrit', titre: ['Explique avec tes mots', 'Explain in your own words'], items: [
      [['Tu as trois métaux inconnus et leurs solutions. Quel est le nombre minimal d’essais utiles pour les classer? Explique.', 'You have three unknown metals and their solutions. What is the smallest number of useful tests to rank them? Explain.'], ['Deux ou trois. On compare A et B, puis B et C. Si A est avant B et B avant C, c’est fini. Sinon, il faut encore comparer A et C.', 'Two or three. Compare A and B, then B and C. If A is before B and B before C, it is done. Otherwise, A and C must still be compared.']],
      [['Pourquoi le zinc réagit-il avec l’acide chlorhydrique, mais pas l’argent?', 'Why does zinc react with hydrochloric acid, but not silver?'], ['Le zinc cède ses électrons plus facilement que H₂, donc H⁺ peut les prendre. L’argent les retient mieux : il est placé après l’hydrogène.', 'Zinc gives up its electrons more easily than H₂, so H⁺ can take them. Silver holds them better: it is placed after hydrogen.']]] }
  ],
  quiz: [
    { q: ['Le métal X réagit avec Y²⁺. Que peut-on dire?', 'Metal X reacts with Y²⁺. What can we say?'], choix: [['Y réagit aussi avec X²⁺', 'Y also reacts with X²⁺'], ['X cède ses électrons plus facilement que Y', 'X gives up its electrons more easily than Y'], ['Y est plus actif que X', 'Y is more active than X']], bon: 1, oui: ['Oui. X est plus actif.', 'Yes. X is more active.'], non: ['X donne ses électrons à Y²⁺ : X est plus actif.', 'X gives its electrons to Y²⁺: X is more active.'], voir: 1 },
    { q: ['Dans Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag, quel est l’agent réducteur?', 'In Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag, what is the reducing agent?'], choix: [['Ag⁺', 'Ag⁺'], ['Ag', 'Ag'], ['Cu', 'Cu']], bon: 2, oui: ['Oui. Il donne les électrons.', 'Yes. It gives the electrons.'], non: ['Le cuivre, qui donne ses électrons.', 'Copper, which gives its electrons.'], voir: 2 },
    { q: ['Ni réagit avec Pb²⁺, et Pb réagit avec Cu²⁺. Ni réagit-il avec Cu²⁺?', 'Ni reacts with Pb²⁺, and Pb reacts with Cu²⁺. Does Ni react with Cu²⁺?'], choix: [['oui', 'yes'], ['non', 'no'], ['on ne peut pas savoir', 'we cannot tell']], bon: 0, oui: ['Oui. Ni est avant Pb, qui est avant Cu.', 'Yes. Ni is before Pb, which is before Cu.'], non: ['Oui : Ni est avant Pb, et Pb est avant Cu.', 'Yes: Ni is before Pb, and Pb is before Cu.'], voir: 3 },
    { q: ['Dans quel contenant peut-on garder une solution de Zn²⁺?', 'In which container can we keep a Zn²⁺ solution?'], choix: [['en magnésium', 'magnesium'], ['en cuivre', 'copper'], ['en aluminium', 'aluminium']], bon: 1, oui: ['Oui. Le cuivre est placé après le zinc.', 'Yes. Copper is placed after zinc.'], non: ['Le contenant doit être placé après le zinc : le cuivre.', 'The container must be placed after zinc: copper.'], voir: 4 },
    { q: ['Quel métal ne produit pas de H₂ avec HCl?', 'Which metal does not produce H₂ with HCl?'], choix: [['l’argent', 'silver'], ['le fer', 'iron'], ['le magnésium', 'magnesium']], bon: 0, oui: ['Oui. Il est placé après l’hydrogène.', 'Yes. It is placed after hydrogen.'], non: ['L’argent est placé après l’hydrogène.', 'Silver is placed after hydrogen.'], voir: 5 },
    { q: ['Quel est le meilleur agent oxydant?', 'Which is the best oxidizing agent?'], choix: [['I₂', 'I₂'], ['Br₂', 'Br₂'], ['Cl₂', 'Cl₂']], bon: 2, oui: ['Oui. Il prend les électrons de Br⁻ et de I⁻.', 'Yes. It takes the electrons of Br⁻ and I⁻.'], non: ['Cl₂, qui prend les électrons de Br⁻ et de I⁻.', 'Cl₂, which takes the electrons of Br⁻ and I⁻.'], voir: 6 },
    { q: ['Pourquoi la thermite fonctionne-t-elle avec de l’aluminium?', 'Why does thermite work with aluminium?'], choix: [['il est plus actif que le fer', 'it is more active than iron'], ['il est plus léger', 'it is lighter'], ['il fond facilement', 'it melts easily']], bon: 0, oui: ['Oui. Il prend l’oxygène de l’oxyde de fer.', 'Yes. It takes the oxygen from the iron oxide.'], non: ['Il est plus actif que le fer et réduit son oxyde.', 'It is more active than iron and reduces its oxide.'], voir: 7 },
    { q: ['Dans une solution de Cu²⁺, on veut récupérer le cuivre. Quel métal ajouter?', 'We want to recover copper from a Cu²⁺ solution. Which metal should be added?'], choix: [['de l’argent', 'silver'], ['du fer', 'iron'], ['de l’or', 'gold']], bon: 1, oui: ['Oui. Il réduit Cu²⁺ en cuivre.', 'Yes. It reduces Cu²⁺ to copper.'], non: ['Un métal plus actif que le cuivre : le fer.', 'A metal more active than copper: iron.'], voir: 4 }
  ],
  loin: [
    { id: 'argenterie', titre: ['Nettoyer l’argenterie avec du papier d’aluminium', 'Cleaning silverware with aluminium foil'], html: [
      '<p>L’argent noircit parce qu’il réagit avec des composés soufrés de l’air : il se couvre de sulfure d’argent, Ag₂S. Si on frotte, on enlève un peu d’argent chaque fois. On peut aussi poser l’objet sur du papier d’aluminium dans de l’eau très chaude, avec du bicarbonate de soude et du sel. L’aluminium, beaucoup plus actif, cède ses électrons aux ions Ag⁺ : 2 Al + 3 Ag₂S → 6 Ag + Al₂S₃. L’argent redevient du métal et reste sur l’objet. Attention à l’eau bouillante et à l’odeur d’œuf pourri.</p>',
      '<p>Silver turns black because it reacts with sulfur compounds in the air: it gets covered with silver sulfide, Ag₂S. Rubbing it removes a little silver each time. We can also lay the object on aluminium foil in very hot water, with baking soda and salt. Aluminium, much more active, gives up its electrons to the Ag⁺ ions: 2 Al + 3 Ag₂S → 6 Ag + Al₂S₃. The silver becomes metal again and stays on the object. Watch out for the boiling water and the smell of rotten eggs.</p>'] },
    { id: 'ferraille', titre: ['De la ferraille pour obtenir du cuivre', 'Scrap iron to get copper'], html: [
      '<p>Certains minerais contiennent trop peu de cuivre pour être fondus. On les arrose d’acide dilué, qui dissout le cuivre en ions Cu²⁺. Il suffit ensuite de faire passer la solution sur de la ferraille : Fe + Cu²⁺ → Fe²⁺ + Cu. Le fer se dissout et le cuivre se dépose. Dans les mines du sud-ouest des États-Unis, dans les années 1960, on utilisait surtout de vieilles boîtes de conserve. Aujourd’hui, on extrait plutôt ce cuivre à l’aide de solvants, puis par électrolyse.</p>',
      '<p>Some ores contain too little copper to be melted. They are sprayed with dilute acid, which dissolves the copper as Cu²⁺ ions. The solution then only has to flow over scrap iron: Fe + Cu²⁺ → Fe²⁺ + Cu. The iron dissolves and the copper is deposited. In the mines of the southwestern United States, in the 1960s, old tin cans were mostly used. Today, this copper is usually extracted with solvents, then by electrolysis.</p>'] }
  ],
  sources: [
    ['LibreTexts, CK-12 Introductory Chemistry, 11.8 Activity Series', 'https://chem.libretexts.org/Bookshelves/Introductory_Chemistry/Introductory_Chemistry_(CK-12)/11:_Chemical_Reactions/11.08:_Activity_Series'],
    ['Royal Society of Chemistry, How chemistry keeps trains on track', 'https://edu.rsc.org/feature/how-chemistry-keeps-trains-on-track/4016560.article'],
    ['University of Wisconsin, Removing tarnish from silver', 'https://demolab.chem.wisc.edu/electrochemistry-removing-tarnish-from-silver-using-an-electrochemical-cell/'],
    ['New Mexico Bureau of Geology, Circular 86', 'https://geoinfo.nmt.edu/publications/monographs/circulars/86']
  ],
  dire: { fr: {}, en: { 'lead': 'led' } }
};
