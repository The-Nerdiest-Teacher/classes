const LECON = {
  volet: 'F', rang: 110, outils: 'electrochimie',
  titre: ['La loi de Faraday', 'Faraday’s law'], court: ['Loi de Faraday', 'Faraday’s law'],
  intro: ['Un ampèremètre et une montre suffisent pour savoir combien de métal va se déposer. Tu apprends le calcul, puis tu relèves des défis au centième de gramme.', 'An ammeter and a watch are enough to know how much metal will be deposited. You learn the calculation, then take on challenges to the hundredth of a gram.'],
  codes: 'F1.5, F2.6',
  vignette: [5, 2, 'm'],
  couleurs: { o: '#c2262e', r: '#1f55e0' },
  blocs: [
    [['Compter les électrons', 'Counting electrons'], '#cfe0ff', [1, 2, 3]],
    [['Le calcul complet', 'The full calculation'], '#ffd9b8', [4, 5, 6]],
    [['À l’usine', 'At the plant'], '#c9efd9', [7]]
  ],
  scenes: [
    { id: 0, titre: ['La loi de Faraday', 'Faraday’s law'], phrases: [
      ['Le cuivre se dépose {depot}atome par atome sur la cathode. Combien y en aura-t-il dans une heure?', 'Copper is deposited {depot}atom by atom on the cathode. How much will there be in an hour?'],
      ['On peut le {calc}calculer d’avance, en comptant les électrons.', 'We can {calc}calculate it in advance, by counting the electrons.']
    ] },
    { id: 1, titre: ['La charge', 'The charge'], tag: ['Q = I × t', 'Q = I × t'], phrases: [
      ['Le courant mesure la charge qui passe {sec}chaque seconde. Un ampère, c’est un {cb}coulomb par seconde.', 'Current measures the charge that goes by {sec}every second. One ampere is one {cb}coulomb per second.'],
      ['On multiplie le courant par le {temps}temps, en secondes. On obtient la {q}charge totale.', 'We multiply the current by the {temps}time, in seconds. We get the {q}total charge.']
    ],
      ligne: [['Q = I × t', 'Q = I × t'], ['Q en coulombs (C), I en ampères (A), t en secondes (s).', 'Q in coulombs (C), I in amperes (A), t in seconds (s).']],
      question: { q: ['Un courant de 3 A passe pendant 2 minutes. Quelle est la charge?', 'A current of 3 A flows for 2 minutes. What is the charge?'], choix: [['6 C', '6 C'], ['360 C', '360 C'], ['1,5 C', '1.5 C']], bon: 1, oui: ['Oui! 3 × 120 s = 360 C.', 'Yes! 3 × 120 s = 360 C.'], non: [['Pas tout à fait. Il faut convertir les minutes en secondes.', 'Not quite. The minutes must be converted to seconds.'], 0, ['Pas tout à fait. On multiplie, et le temps est en secondes.', 'Not quite. We multiply, and the time is in seconds.']] } },
    { id: 2, titre: ['Une mole d’électrons', 'One mole of electrons'], tag: ['Faraday', 'Faraday'], phrases: [
      ['Une mole d’électrons transporte toujours la même charge : {f}96 485 coulombs. C’est la [w:constante de Faraday], notée {let}F.', 'One mole of electrons always carries the same charge: {f}96,485 coulombs. This is the [w:Faraday constant], written {let}F.'],
      ['On divise donc la charge par F pour trouver le nombre de {n}moles d’électrons.', 'So we divide the charge by F to find the number of {n}moles of electrons.']
    ],
      ligne: [['n(e⁻) = Q ÷ F, avec F = 96 485 C/mol', 'n(e⁻) = Q ÷ F, with F = 96,485 C/mol'], ['F joue pour les électrons le rôle de la masse molaire pour la matière.', 'F does for electrons what molar mass does for matter.']],
      question: { q: ['Combien de moles d’électrons y a-t-il dans 193 000 C, environ?', 'About how many moles of electrons are there in 193,000 C?'], choix: [['2 mol', '2 mol'], ['0,5 mol', '0.5 mol'], ['193 mol', '193 mol']], bon: 0, oui: ['Oui! 193 000 ÷ 96 485 = 2,00.', 'Yes! 193,000 ÷ 96,485 = 2.00.'], non: [0, ['Pas tout à fait. On a divisé dans le mauvais sens.', 'Not quite. The division is the wrong way round.'], ['Pas tout à fait. Il faut diviser par 96 485, pas par 1000.', 'Not quite. We divide by 96,485, not by 1000.']] } },
    { id: 3, titre: ['Des électrons aux atomes', 'From electrons to atoms'], tag: ['le rapport', 'the ratio'], phrases: [
      ['Un ion {ag}Ag⁺ a besoin d’un seul électron pour devenir un atome.', 'An {ag}Ag⁺ ion needs a single electron to become an atom.'],
      ['Un ion {cu}Cu²⁺ en demande deux. Un ion {al}Al³⁺ en demande trois.', 'A {cu}Cu²⁺ ion needs two. An {al}Al³⁺ ion needs three.'],
      ['Avec six électrons, on obtient donc six atomes d’{six}argent, mais seulement {trois}trois de cuivre et {deux}deux d’aluminium.', 'So with six electrons, we get six {six}silver atoms, but only {trois}three of copper and {deux}two of aluminum.']
    ],
      ligne: [['La demi-réaction donne le nombre d’électrons par atome.', 'The half-reaction gives the number of electrons per atom.'], ['Cu²⁺ + 2 e⁻ → Cu : une mole de cuivre pour deux moles d’électrons.', 'Cu²⁺ + 2 e⁻ → Cu: one mole of copper for two moles of electrons.']],
      predis: { avant: 2, vu: [2, 'trois'], q: ['Six électrons arrivent dans une solution de Cu²⁺. Combien d’atomes de cuivre vont se former?', 'Six electrons reach a Cu²⁺ solution. How many copper atoms will form?'], choix: [['six', 'six'], ['douze', 'twelve'], ['trois', 'three']], bon: 2 },
      question: { q: ['Avec 0,60 mol d’électrons, combien de moles d’aluminium obtient-on à partir de Al³⁺?', 'With 0.60 mol of electrons, how many moles of aluminum do we get from Al³⁺?'], choix: [['1,80 mol', '1.80 mol'], ['0,20 mol', '0.20 mol'], ['0,60 mol', '0.60 mol']], bon: 1, oui: ['Oui! 0,60 ÷ 3 = 0,20.', 'Yes! 0.60 ÷ 3 = 0.20.'], non: [['Pas tout à fait. Il faut trois électrons par atome, donc on divise.', 'Not quite. Three electrons are needed per atom, so we divide.'], 0, ['Pas tout à fait. Ce serait vrai pour Ag⁺.', 'Not quite. That would be true for Ag⁺.']] } },
    { id: 4, titre: ['Le chemin complet', 'The full path'], tag: ['5 étapes', '5 stages'], phrases: [
      ['On suit toujours le même chemin. On part du {c1}courant et du temps, et on trouve la {c2}charge.', 'We always follow the same path. We start from the {c1}current and the time, and find the {c2}charge.'],
      ['Puis viennent les {c3}moles d’électrons, les {c4}moles de métal et enfin la {c5}masse.', 'Then come the {c3}moles of electrons, the {c4}moles of metal and finally the {c5}mass.']
    ],
      ligne: [['I et t, puis Q, puis n(e⁻), puis n(métal), puis m.', 'I and t, then Q, then n(e⁻), then n(metal), then m.'], ['Seule l’étape du milieu dépend de la demi-réaction.', 'Only the middle stage depends on the half-reaction.']],
      question: { q: ['Où a-t-on besoin de la demi-réaction?', 'Where do we need the half-reaction?'], choix: [['pour passer du temps à la charge', 'to go from time to charge'], ['pour passer des moles de métal à la masse', 'to go from moles of metal to mass'], ['pour passer des électrons au métal', 'to go from electrons to metal']], bon: 2, oui: ['Oui! Elle donne le nombre d’électrons par atome.', 'Yes! It gives the number of electrons per atom.'], non: [['Pas tout à fait. Là, il suffit de multiplier par I.', 'Not quite. There, we just multiply by I.'], ['Pas tout à fait. Là, on utilise la masse molaire.', 'Not quite. There, we use the molar mass.'], 0] } },
    { id: 5, titre: ['Un exemple avec le cuivre', 'An example with copper'], tag: ['1,19 g', '1.19 g'], phrases: [
      ['Un courant de 2,00 A traverse du sulfate de cuivre pendant {i}30 minutes.', 'A current of 2.00 A flows through copper sulfate for {i}30 minutes.'],
      ['La charge est de {q}3600 coulombs, ce qui fait {n}0,0373 mole d’électrons.', 'The charge is {q}3600 coulombs, which makes {n}0.0373 mole of electrons.'],
      ['Il faut deux électrons par atome. On obtient {cu}0,0187 mole de cuivre, soit {m}1,19 gramme.', 'Two electrons are needed per atom. We get {cu}0.0187 mole of copper, or {m}1.19 grams.']
    ],
      ligne: [['3600 ÷ 96 485 ÷ 2 × 63,55 = 1,19 g', '3600 ÷ 96,485 ÷ 2 × 63.55 = 1.19 g'], ['Garde tous les chiffres dans ta calculatrice et arrondis seulement à la fin.', 'Keep all the digits in your calculator and round only at the end.']],
      question: { q: ['On double le courant et on divise le temps par deux. Que devient la masse déposée?', 'We double the current and halve the time. What happens to the mass deposited?'], choix: [['elle reste la même', 'it stays the same'], ['elle double', 'it doubles'], ['elle est quatre fois plus grande', 'it is four times larger']], bon: 0, oui: ['Oui! La charge I × t n’a pas changé.', 'Yes! The charge I × t has not changed.'], non: [0, ['Pas tout à fait. Calcule I × t dans les deux cas.', 'Not quite. Work out I × t in both cases.'], ['Pas tout à fait. Les deux changements se compensent.', 'Not quite. The two changes cancel out.']] } },
    { id: 6, titre: ['À l’envers : combien de temps?', 'In reverse: how long?'], tag: ['le temps', 'the time'], phrases: [
      ['Un atelier veut déposer {ag}10,0 grammes d’argent sur un plateau, avec un courant de 2,50 A.', 'A workshop wants to deposit {ag}10.0 grams of silver on a tray, with a current of 2.50 A.'],
      ['On refait le chemin {inv}à l’envers : 0,0927 mole d’argent, donc {e}autant d’électrons, donc {q}8945 coulombs.', 'We follow the path {inv}backwards: 0.0927 mole of silver, so {e}as many electrons, so {q}8945 coulombs.'],
      ['On divise par le courant : il faut 3578 secondes, soit environ {h}une heure.', 'We divide by the current: it takes 3578 seconds, or about {h}one hour.']
    ],
      ligne: [['t = Q ÷ I', 't = Q ÷ I'], ['Pour aller plus vite, on peut augmenter le courant, mais un dépôt trop rapide devient rugueux.', 'To go faster, the current can be raised, but a deposit that forms too fast turns rough.']],
      question: { q: ['Combien de temps faudrait-il avec un courant de 5,00 A?', 'How long would it take with a current of 5.00 A?'], choix: [['environ deux heures', 'about two hours'], ['environ une demi-heure', 'about half an hour'], ['environ une heure', 'about one hour']], bon: 1, oui: ['Oui! Deux fois plus de courant, deux fois moins de temps.', 'Yes! Twice the current, half the time.'], non: [['Pas tout à fait. Un courant plus fort va plus vite.', 'Not quite. A stronger current is faster.'], 0, ['Pas tout à fait. La charge est la même, mais le courant a changé.', 'Not quite. The charge is the same, but the current has changed.']] } },
    { id: 7, titre: ['À l’échelle d’une usine', 'On the scale of a plant'], tag: ['300 000 A', '300,000 A'], phrases: [
      ['Pour produire l’aluminium, une seule cuve reçoit jusqu’à {ka}300 000 ampères, jour et nuit.', 'To produce aluminum, a single pot receives up to {ka}300,000 amperes, day and night.'],
      ['Le même calcul donne environ {t}2,4 tonnes de métal par jour. Une usine compte des {cent}centaines de cuves.', 'The same calculation gives about {t}2.4 tonnes of metal a day. A plant has {cent}hundreds of pots.']
    ],
      ligne: [['La loi de Faraday est la même pour une cuillère et pour une usine.', 'Faraday’s law is the same for a spoon and for a plant.'], ['En pratique, on obtient un peu moins que le calcul, car une partie du courant est perdue.', 'In practice, we get a little less than calculated, because part of the current is lost.']],
      question: { q: ['Pourquoi l’aluminium demande-t-il beaucoup de courant?', 'Why does aluminum need so much current?'], choix: [['chaque atome demande trois électrons et pèse peu', 'each atom needs three electrons and weighs little'], ['c’est un métal très lourd', 'it is a very heavy metal'], ['il ne conduit pas le courant', 'it does not conduct current']], bon: 0, oui: ['Oui! Il faut trois moles d’électrons pour seulement 27 grammes.', 'Yes! It takes three moles of electrons for only 27 grams.'], non: [0, ['Pas tout à fait. L’aluminium est un métal léger.', 'Not quite. Aluminum is a light metal.'], ['Pas tout à fait. Il conduit très bien.', 'Not quite. It conducts very well.']] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['Le courant et le {temps}temps donnent la charge, et la charge donne le nombre d’{el}électrons.', 'Current and {temps}time give the charge, and the charge gives the number of {el}electrons.'],
      ['La demi-réaction dit combien d’électrons il faut par {atome}atome. La masse {masse}suit.', 'The half-reaction tells how many electrons are needed per {atome}atom. The mass {masse}follows.']
    ] }
  ],
  buts: [
    ['calculer une charge avec le courant et le temps', 'calculate a charge from current and time', 1],
    ['utiliser la constante de Faraday', 'use the Faraday constant', 2],
    ['tirer le bon rapport d’une demi-réaction', 'get the right ratio from a half-reaction', 3],
    ['calculer la masse déposée', 'calculate the mass deposited', 5],
    ['calculer le temps nécessaire', 'calculate the time needed', 6]
  ],
  comprendre: [
    { id: 'formules', titre: ['Les formules', 'The formulas'], html: [
      '<div class="defile"><table><thead><tr><th>Pour trouver</th><th>On calcule</th><th>Unité</th></tr></thead><tbody><tr><td>la charge</td><td>Q = I × t</td><td>C</td></tr><tr><td>les moles d’électrons</td><td>n(e⁻) = Q ÷ 96 485</td><td>mol</td></tr><tr><td>les moles de métal</td><td>n = n(e⁻) ÷ nombre d’électrons par atome</td><td>mol</td></tr><tr><td>la masse</td><td>m = n × M</td><td>g</td></tr></tbody></table></div>',
      '<div class="defile"><table><thead><tr><th>To find</th><th>We calculate</th><th>Unit</th></tr></thead><tbody><tr><td>the charge</td><td>Q = I × t</td><td>C</td></tr><tr><td>the moles of electrons</td><td>n(e⁻) = Q ÷ 96,485</td><td>mol</td></tr><tr><td>the moles of metal</td><td>n = n(e⁻) ÷ number of electrons per atom</td><td>mol</td></tr><tr><td>the mass</td><td>m = n × M</td><td>g</td></tr></tbody></table></div>'] },
    { id: 'unites', titre: ['Les unités te guident', 'Units guide you'], html: [
      '<p>Écris les unités à chaque ligne et barre celles qui se simplifient :</p><p>2,00 C/s × 1800 s = 3600 C<br>3600 C ÷ 96 485 C/mol = 0,0373 mol d’électrons<br>0,0373 mol d’électrons × (1 mol de Cu ÷ 2 mol d’électrons) = 0,0187 mol de Cu<br>0,0187 mol × 63,55 g/mol = 1,19 g</p><p>Si l’unité finale n’est pas le gramme, une étape est à l’envers.</p>',
      '<p>Write the units on each line and cross out those that cancel:</p><p>2.00 C/s × 1800 s = 3600 C<br>3600 C ÷ 96,485 C/mol = 0.0373 mol of electrons<br>0.0373 mol of electrons × (1 mol of Cu ÷ 2 mol of electrons) = 0.0187 mol of Cu<br>0.0187 mol × 63.55 g/mol = 1.19 g</p><p>If the final unit is not the gram, one step is upside down.</p>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Oublier de convertir le temps.</b> Une heure, c’est 3600 secondes. Une journée, 86 400.</li><li><b>Oublier le nombre d’électrons.</b> Pour le cuivre, la réponse sera deux fois trop grande.</li><li><b>Se tromper de masse molaire.</b> C’est celle du métal déposé qu’il faut, pas celle de son sel.</li></ul>',
      '<ul><li><b>Forgetting to convert the time.</b> One hour is 3600 seconds. One day is 86,400.</li><li><b>Forgetting the number of electrons.</b> For copper, the answer will be twice too large.</li><li><b>Using the wrong molar mass.</b> What you need is the molar mass of the metal deposited, not of its salt.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'depot', titre: ['Le défi du centième de gramme', 'The hundredth of a gram challenge'], texte: ['On te demande une masse précise de métal. Calcule, règle le courant et la durée, puis lance l’électrolyse.', 'You are asked for a precise mass of metal. Calculate, set the current and the time, then start the electrolysis.'] },
    { type: 'ordre', titre: ['Remets le calcul en ordre', 'Put the calculation in order'], texte: ['On cherche la masse de nickel déposée par 4,00 A en 20 minutes.', 'We want the mass of nickel deposited by 4.00 A in 20 minutes.'], items: [['20 min × 60 = 1200 s', '20 min × 60 = 1200 s'], ['4,00 A × 1200 s = 4800 C', '4.00 A × 1200 s = 4800 C'], ['4800 ÷ 96 485 = 0,0497 mol d’électrons', '4800 ÷ 96,485 = 0.0497 mol of electrons'], ['0,0497 ÷ 2 = 0,0249 mol de Ni', '0.0497 ÷ 2 = 0.0249 mol of Ni'], ['0,0249 mol × 58,69 g/mol = 1,46 g', '0.0249 mol × 58.69 g/mol = 1.46 g']] },
    { type: 'trier', titre: ['Combien d’électrons par atome?', 'How many electrons per atom?'], boites: [['1 électron', '1 electron'], ['2 électrons', '2 electrons'], ['3 électrons', '3 electrons']], items: [
      [['Ag⁺ → Ag', 'Ag⁺ → Ag'], 0, ['La charge passe de +1 à 0.', 'The charge goes from +1 to 0.']],
      [['Zn²⁺ → Zn', 'Zn²⁺ → Zn'], 1, ['La charge passe de +2 à 0.', 'The charge goes from +2 to 0.']],
      [['Al³⁺ → Al', 'Al³⁺ → Al'], 2, ['La charge passe de +3 à 0.', 'The charge goes from +3 to 0.']],
      [['Na⁺ → Na', 'Na⁺ → Na'], 0, ['La charge passe de +1 à 0.', 'The charge goes from +1 to 0.']],
      [['Au³⁺ → Au', 'Au³⁺ → Au'], 2, ['La charge passe de +3 à 0.', 'The charge goes from +3 to 0.']],
      [['Ni²⁺ → Ni', 'Ni²⁺ → Ni'], 1, ['La charge passe de +2 à 0.', 'The charge goes from +2 to 0.']]] },
    { type: 'calcul', titre: ['À toi de calculer', 'Your turn to calculate'], texte: ['F = 96 485 C/mol. M(Ag) = 107,87 g/mol, M(Zn) = 65,38 g/mol, M(Al) = 26,98 g/mol, M(Cu) = 63,55 g/mol.', 'F = 96,485 C/mol. M(Ag) = 107.87 g/mol, M(Zn) = 65.38 g/mol, M(Al) = 26.98 g/mol, M(Cu) = 63.55 g/mol.'], items: [
      { q: ['Un courant de 1,50 A passe pendant 45,0 minutes. Quelle est la charge?', 'A current of 1.50 A flows for 45.0 minutes. What is the charge?'], rep: 4050, tol: 0.0025, unite: ['C', 'C'], explique: ['1,50 × 2700 s = 4050 C', '1.50 × 2700 s = 4050 C'] },
      { q: ['Quelle masse d’argent dépose un courant de 0,500 A en une heure?', 'What mass of silver does a current of 0.500 A deposit in one hour?'], rep: 2.01, tol: 0.01, unite: ['g', 'g'], explique: ['Q = 1800 C, n(e⁻) = 0,01866 mol = n(Ag). 0,01866 × 107,87 = 2,01 g.', 'Q = 1800 C, n(e⁻) = 0.01866 mol = n(Ag). 0.01866 × 107.87 = 2.01 g.'] },
      { q: ['Quelle masse d’aluminium obtient-on avec 25,0 A pendant 15,0 minutes?', 'What mass of aluminum is obtained with 25.0 A for 15.0 minutes?'], rep: 2.10, tol: 0.0095, unite: ['g', 'g'], explique: ['Q = 22 500 C, n(e⁻) = 0,2332 mol, n(Al) = 0,0777 mol, m = 2,10 g.', 'Q = 22,500 C, n(e⁻) = 0.2332 mol, n(Al) = 0.0777 mol, m = 2.10 g.'] },
      { q: ['Combien de minutes faut-il pour déposer 5,00 g de zinc avec 8,00 A?', 'How many minutes does it take to deposit 5.00 g of zinc with 8.00 A?'], rep: 30.7, tol: 0.013, unite: ['min', 'min'], explique: ['n(Zn) = 0,07648 mol, n(e⁻) = 0,1530 mol, Q = 14 758 C, t = 1845 s = 30,7 min.', 'n(Zn) = 0.07648 mol, n(e⁻) = 0.1530 mol, Q = 14,758 C, t = 1845 s = 30.7 min.'] }] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['La masse déposée dépend de la tension du générateur, pas du courant.', 'The mass deposited depends on the voltage of the supply, not on the current.'], false, ['Elle dépend de la charge, donc du courant et du temps.', 'It depends on the charge, so on current and time.']],
      [['Deux fois plus de temps donne deux fois plus de métal.', 'Twice the time gives twice the metal.'], true, ['À courant constant, la charge double.', 'At constant current, the charge doubles.']],
      [['Avec la même charge, on obtient la même masse d’argent et de cuivre.', 'With the same charge, we get the same mass of silver and of copper.'], false, ['L’argent demande deux fois moins d’électrons, et son atome est plus lourd.', 'Silver needs half as many electrons, and its atom is heavier.']],
      [['Un coulomb contient beaucoup moins d’une mole d’électrons.', 'One coulomb holds far less than a mole of electrons.'], true, ['Il en contient 1 ÷ 96 485.', 'It holds 1 ÷ 96,485.']]] },
    { type: 'ecrit', titre: ['Explique avec tes mots', 'Explain in your own words'], items: [
      [['Au laboratoire, tu obtiens 1,12 g de cuivre au lieu de 1,19 g. Donne deux explications possibles.', 'In the lab, you get 1.12 g of copper instead of 1.19 g. Give two possible explanations.'], ['Une partie du courant a servi à une autre réaction, par exemple la formation de H₂. Un peu de cuivre a pu se détacher de la cathode quand on l’a rincée. Le courant a pu baisser pendant l’expérience.', 'Part of the current went into another reaction, such as the formation of H₂. A little copper may have come off the cathode when it was rinsed. The current may have dropped during the experiment.']],
      [['Pourquoi la même charge dépose-t-elle plus de grammes d’argent que d’aluminium?', 'Why does the same charge deposit more grams of silver than of aluminum?'], ['Il faut un seul électron par atome d’argent et trois par atome d’aluminium. De plus, une mole d’argent pèse 108 g, contre 27 g pour l’aluminium.', 'It takes only one electron per silver atom and three per aluminum atom. Also, one mole of silver weighs 108 g, against 27 g for aluminum.']]] }
  ],
  quiz: [
    { q: ['Que mesure un ampère?', 'What does one ampere measure?'], choix: [['un coulomb par seconde', 'one coulomb per second'], ['une mole d’électrons', 'one mole of electrons'], ['un volt par seconde', 'one volt per second']], bon: 0, oui: ['Oui. C’est un débit de charge.', 'Yes. It is a flow of charge.'], non: ['Un débit de charge : un coulomb par seconde.', 'A flow of charge: one coulomb per second.'], voir: 1 },
    { q: ['Un courant de 0,50 A passe pendant une minute. Quelle est la charge?', 'A current of 0.50 A flows for one minute. What is the charge?'], choix: [['0,50 C', '0.50 C'], ['120 C', '120 C'], ['30 C', '30 C']], bon: 2, oui: ['Oui. 0,50 × 60 = 30.', 'Yes. 0.50 × 60 = 30.'], non: ['0,50 A × 60 s = 30 C.', '0.50 A × 60 s = 30 C.'], voir: 1 },
    { q: ['Que représente 96 485 C/mol?', 'What does 96,485 C/mol stand for?'], choix: [['le nombre d’électrons dans une mole', 'the number of electrons in a mole'], ['la charge d’une mole d’électrons', 'the charge of one mole of electrons'], ['la masse d’une mole d’électrons', 'the mass of one mole of electrons']], bon: 1, oui: ['Oui. C’est la constante de Faraday.', 'Yes. It is the Faraday constant.'], non: ['La charge d’une mole d’électrons.', 'The charge of one mole of electrons.'], voir: 2 },
    { q: ['Combien de moles d’électrons faut-il pour déposer 0,50 mol de cuivre à partir de Cu²⁺?', 'How many moles of electrons are needed to deposit 0.50 mol of copper from Cu²⁺?'], choix: [['1,0 mol', '1.0 mol'], ['0,50 mol', '0.50 mol'], ['0,25 mol', '0.25 mol']], bon: 0, oui: ['Oui. Deux électrons par atome.', 'Yes. Two electrons per atom.'], non: ['Deux par atome : 1,0 mol.', 'Two per atom: 1.0 mol.'], voir: 3 },
    { q: ['Avec la même charge, lequel donne le plus de moles de métal?', 'With the same charge, which one gives the most moles of metal?'], choix: [['Al³⁺', 'Al³⁺'], ['Cu²⁺', 'Cu²⁺'], ['Ag⁺', 'Ag⁺']], bon: 2, oui: ['Oui. Un seul électron par atome suffit.', 'Yes. Only one electron per atom is needed.'], non: ['Ag⁺, car un seul électron par atome suffit.', 'Ag⁺, because one electron per atom is enough.'], voir: 3 },
    { q: ['Quel calcul donne la masse de cuivre pour une charge Q?', 'Which calculation gives the mass of copper for a charge Q?'], choix: [['Q × 96 485 × 2 × 63,55', 'Q × 96,485 × 2 × 63.55'], ['Q ÷ 96 485 ÷ 2 × 63,55', 'Q ÷ 96,485 ÷ 2 × 63.55'], ['Q ÷ 63,55 ÷ 2', 'Q ÷ 63.55 ÷ 2']], bon: 1, oui: ['Oui. Moles d’électrons, moles de cuivre, puis masse.', 'Yes. Moles of electrons, moles of copper, then mass.'], non: ['On divise par F, puis par 2, puis on multiplie par 63,55.', 'We divide by F, then by 2, then multiply by 63.55.'], voir: 5 },
    { q: ['On triple le courant pendant le même temps. La masse déposée', 'We triple the current for the same time. The mass deposited'], choix: [['triple', 'triples'], ['ne change pas', 'does not change'], ['est divisée par trois', 'is divided by three']], bon: 0, oui: ['Oui. Elle suit la charge.', 'Yes. It follows the charge.'], non: ['Elle suit la charge : elle triple.', 'It follows the charge: it triples.'], voir: 5 },
    { q: ['Comment trouve-t-on la durée d’un dépôt?', 'How do we find how long a deposit takes?'], choix: [['t = I ÷ Q', 't = I ÷ Q'], ['t = Q × I', 't = Q × I'], ['t = Q ÷ I', 't = Q ÷ I']], bon: 2, oui: ['Oui. En secondes.', 'Yes. In seconds.'], non: ['t = Q ÷ I, en secondes.', 't = Q ÷ I, in seconds.'], voir: 6 }
  ],
  loin: [
    { id: 'faradayvie', titre: ['Un relieur devenu physicien', 'A bookbinder who became a physicist'], html: [
      '<p>Michael Faraday est né en 1791 dans une famille pauvre et a peu fréquenté l’école. Apprenti chez un relieur de Londres, il lisait les livres qu’on apportait à relier, dont une encyclopédie avec un article sur l’électricité. En 1813, le chimiste Humphry Davy l’a engagé, et il a fini par diriger le laboratoire de la Royal Institution. Il a montré que la quantité de matière transformée est proportionnelle à la charge qui passe. En 1833, avec le savant William Whewell, il a aussi inventé des mots que tu utilises encore, comme « ion » et « électrode ».</p>',
      '<p>Michael Faraday was born in 1791 into a poor family and had little schooling. As an apprentice to a London bookbinder, he read the books people brought in, including an encyclopedia with an article on electricity. In 1813, the chemist Humphry Davy hired him, and he ended up running the laboratory of the Royal Institution. He showed that the amount of matter transformed is proportional to the charge that flows. In 1833, with the scholar William Whewell, he also coined words you still use, such as “ion” and “electrode”.</p>'] },
    { id: 'chrome', titre: ['Combien de temps pour un pare-chocs?', 'How long for a bumper?'], html: [
      '<p>Une couche de chrome de 0,010 mm sur 3,3 m² demande 237 grammes de métal. Avec du chrome +3, il faut 1,32 million de coulombs. Un courant de 33 ampères mettrait 11 heures. Les ateliers utilisent donc de grandes cuves et des courants beaucoup plus forts, ou ils se contentent d’une couche plus mince.</p>',
      '<p>A 0.010 mm layer of chromium over 3.3 m² takes 237 grams of metal. With chromium +3, 1.32 million coulombs are needed. A current of 33 amperes would take 11 hours. So workshops use large tanks and much stronger currents, or they settle for a thinner layer.</p>'] }
  ],
  sources: [
    ['OpenStax, Chemistry 2e, 17.7 Electrolysis', 'https://openstax.org/books/chemistry-2e/pages/17-7-electrolysis'],
    ['Science History Institute, Michael Faraday', 'https://www.sciencehistory.org/education/scientific-biographies/michael-faraday/'],
    ['Wikipédia (en anglais), Hall–Héroult process', 'https://en.wikipedia.org/wiki/Hall_process']
  ],
  dire: { fr: {}, en: {} }
};
