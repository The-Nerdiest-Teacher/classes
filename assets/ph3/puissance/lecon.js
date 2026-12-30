const LECON = {
  volet: 'C', rang: 170, outils: ['c5'],
  titre: ['La puissance', 'Power'], court: ['Puissance', 'Power'],
  intro: ['Deux personnes montent le même escalier, l’une en courant, l’autre en marchant. Qu’est-ce qui change? Tu vas mesurer la puissance d’un bras au labo, puis comparer un cheval, une bouilloire, une auto et une centrale nucléaire.', 'Two people climb the same stairs, one running, the other walking. What changes? You will measure the power of an arm in the lab, then compare a horse, a kettle, a car and a nuclear power station.'],
  codes: 'C2.5, C2.6',
  mots: ['puissance, watt, kilowatt, mégawatt, cheval-vapeur, chevaux, joule par seconde, escalier, haltère, tour CN, cheval, bouilloire, éolienne, Darlington, centrale nucléaire, hélicoptère à pédales, vélo, grue, James Watt', 'power, watt, kilowatt, megawatt, horsepower, joule per second, stairs, dumbbell, weights, CN Tower, horse, kettle, wind turbine, Darlington, nuclear station, human-powered helicopter, bicycle, crane, James Watt'],
  vignette: [1, 3, 'puiss'],
  couleurs: { e: '#0f7a45', d: '#0f7a45', p: '#c25000', t: '#4a5573', f: '#b3126c', v: '#1f55e0' },
  blocs: [
    [['Le travail et le temps', 'Work and time'], '#c9efd9', [1, 2]],
    [['Mesurer', 'Measuring'], '#cfe0ff', [3]],
    [['Comparer', 'Comparing'], '#ffd9b8', [4]],
    [['En mouvement', 'On the move'], '#ddd2fb', [5, 6]]
  ],
  scenes: [
    { id: 0, titre: ['La puissance', 'Power'], phrases: [
      ['En 1989, un homme a monté les marches de la {tour}tour CN en {r752}7 minutes 52 secondes. La plupart des gens mettent plus de {m30}30 minutes.', 'In 1989, a man climbed the stairs of the {tour}CN Tower in {r752}7 minutes and 52 seconds. Most people take more than {m30}30 minutes.'],
      ['Tous arrivent à la même {hauteur}hauteur. Alors, qu’est-ce qui {change}change?', 'They all reach the same {hauteur}height. So what {change}changes?', { pause: 1 }]
    ] },
    { id: 1, titre: ['Le même escalier, deux fois', 'The same stairs, twice'], tag: ['l’escalier', 'the stairs'], phrases: [
      ['Deux personnes de {p60}60 kilogrammes montent le même {escalier}escalier, haut de [d:{h3}3 mètres].', 'Two people, {p60}60 kilograms each, climb the same {escalier}stairs, [d:{h3}3 metres] high.'],
      ['L’une {court}court : elle met [t:{t25}2,5 secondes]. L’autre {marche}marche : elle met [t:{t10}10 secondes].', 'One {court}runs, and takes [t:{t25}2.5 seconds]. The other {marche}walks, and takes [t:{t10}10 seconds].', { pause: 1.4 }],
      ['Elles ont fait le {meme}même travail contre la gravité : [e:{j1764}1\u202f764 joules].', 'They did the {meme}same work against gravity: [e:{j1764}1,764 joules].'],
      ['Mais celle qui court l’a fait quatre fois plus {vite}vite. Elle a été quatre fois plus [p:{puiss}puissante].', 'But the one who runs did it four times {vite}faster. That person was four times more [p:{puiss}powerful].']
    ],
      ligne: [['Travail : W = m g h = 60 × 9,8 × 3,0 = 1\u202f764 J', 'Work: W = m g h = 60 × 9.8 × 3.0 = 1,764 J'], ['La masse et la hauteur comptent. Le temps, non.', 'Mass and height matter. Time does not.']],
      predis: { avant: 2, vu: [2, 'meme'], q: ['Qui a fait le plus grand travail contre la gravité?', 'Who did more work against gravity?'], choix: [['la personne qui court', 'the person who runs'], ['la personne qui marche', 'the person who walks'], ['les deux ont fait le même travail', 'both did the same work']], bon: 2 },
      question: { q: ['Deux grues montent la même charge à la même hauteur, l’une en 10 s, l’autre en 20 s. Qu’est-ce qui est différent?', 'Two cranes lift the same load to the same height, one in 10 s, the other in 20 s. What is different?'], choix: [['le travail fait sur la charge', 'the work done on the load'], ['la puissance', 'the power'], ['l’énergie potentielle gagnée', 'the potential energy gained']], bon: 1, oui: ['Oui! Le travail est le même, mais une grue le fait deux fois plus vite.', 'Yes! The work is the same, but one crane does it twice as fast.'], non: [['Pas tout à fait. Même charge et même hauteur : le travail est le même.', 'Not quite. Same load and same height: the work is the same.'], 0, ['Pas tout à fait. Elle dépend de la masse et de la hauteur, pas du temps.', 'Not quite. It depends on the mass and the height, not on the time.']] } },
    { id: 2, titre: ['Des joules chaque seconde', 'Joules every second'], tag: ['les watts', 'watts'], phrases: [
      ['La [p:{puiss}puissance], c’est le [e:{travail}travail] fait en une {seconde}seconde.', '[p:{puiss}Power] is the [e:{travail}work] done in one {seconde}second.'],
      ['On {divise}divise le travail par le temps. L’unité est le {watts}watt : un joule par seconde.', 'We {divise}divide the work by the time. The unit is the {watts}watt: one joule per second.'],
      ['En courant, 1\u202f764 joules en [t:{s25}2,5 secondes], c’est environ [p:{w706}706 watts].', 'Running, 1,764 joules in [t:{s25}2.5 seconds] is about [p:{w706}706 watts].'],
      ['En marchant, 1\u202f764 joules en [t:{s10}10 secondes], c’est seulement [p:{w176}176 watts].', 'Walking, 1,764 joules in [t:{s10}10 seconds] is only [p:{w176}176 watts].']
    ],
      ligne: [['P = W ÷ Δt, en watts : 1 W = 1 J/s', 'P = W ÷ Δt, in watts: 1 W = 1 J/s'], ['Dans la formule, W est le travail. Après un nombre, W veut dire watt.', 'In the formula, W is the work. After a number, W means watt.']],
      question: { q: ['Un moteur fait un travail de 600 J en 3 s. Quelle est sa puissance?', 'A motor does 600 J of work in 3 s. What is its power?'], choix: [['200 W', '200 W'], ['1\u202f800 W', '1,800 W'], ['603 W', '603 W']], bon: 0, oui: ['Oui! 600 ÷ 3 = 200 J chaque seconde, donc 200 W.', 'Yes! 600 ÷ 3 = 200 J every second, so 200 W.'], non: [0, ['Pas tout à fait. On divise par le temps, on ne multiplie pas.', 'Not quite. We divide by the time, we do not multiply.'], ['Pas tout à fait. On ne peut pas additionner des joules et des secondes.', 'Not quite. We cannot add joules and seconds.']] } },
    { id: 3, titre: ['Mesurer une puissance au labo', 'Measuring power in the lab'], tag: ['au labo', 'in the lab'], phrases: [
      ['Au labo, on {leve}lève un haltère de 5 kilogrammes, [d:{h60}60 centimètres] plus haut. C’est un travail de [e:{j29}29,4 joules].', 'In the lab, we {leve}lift a 5 kilogram dumbbell [d:{h60}60 centimetres] higher. This takes [e:{j29}29.4 joules] of work.'],
      ['On le lève {dix}10 fois de suite, pendant que le {chrono}chronomètre tourne.', 'We lift it {dix}10 times in a row, while the {chrono}stopwatch runs.', { pause: 2 }],
      ['Dix levées en [t:{s15}15 secondes], c’est [e:{j294}294 joules] en tout. La puissance est d’environ [p:{w20}20 watts].', 'Ten lifts in [t:{s15}15 seconds] is [e:{j294}294 joules] in all. The power is about [p:{w20}20 watts].'],
      ['Un {chargeur}chargeur de téléphone a environ la même puissance.', 'A phone {chargeur}charger has about the same power.', { pause: .8 }]
    ],
      ligne: [['Travail : 10 × 5,0 × 9,8 × 0,60 = 294 J', 'Work: 10 × 5.0 × 9.8 × 0.60 = 294 J'], ['Puissance : 294 ÷ 15 = 19,6 W', 'Power: 294 ÷ 15 = 19.6 W']],
      question: { q: ['On recommence : 10 levées du même haltère, mais en 30 s. Que devient la puissance?', 'We start again: 10 lifts of the same dumbbell, but in 30 s. What happens to the power?'], choix: [['elle double', 'it doubles'], ['elle ne change pas', 'it does not change'], ['elle est deux fois plus petite', 'it is half as large']], bon: 2, oui: ['Oui! Le même travail dans deux fois plus de temps.', 'Yes! The same work in twice as much time.'], non: [['Pas tout à fait. Plus de temps pour le même travail, c’est moins de joules par seconde.', 'Not quite. More time for the same work means fewer joules per second.'], ['Pas tout à fait. C’est le travail qui ne change pas.', 'Not quite. It is the work that does not change.'], 0] } },
    { id: 4, titre: ['Du cheval à la centrale nucléaire', 'From a horse to a nuclear station'], tag: ['kW et MW', 'kW and MW'], phrases: [
      ['Un {cheval}cheval au travail donne environ [p:{w750}750 watts]. De là vient le {cv}cheval-vapeur, une unité pour les moteurs.', 'A working {cheval}horse gives about [p:{w750}750 watts]. This is where {cv}horsepower, a unit for engines, comes from.'],
      ['Une {bouilloire}bouilloire utilise [p:{w1500}1\u202f500 watts], ou 1,5 kilowatt : autant que {deux}deux chevaux!', 'A {bouilloire}kettle uses [p:{w1500}1,500 watts], or 1.5 kilowatts: as much as {deux}two horses!'],
      ['Le moteur d’une {auto}auto peut donner [p:{kw100}100 kilowatts], et une {eolienne}éolienne, [p:{mw3}3 mégawatts].', 'The engine of a {auto}car can give [p:{kw100}100 kilowatts], and a {eolienne}wind turbine, [p:{mw3}3 megawatts].', { pause: .8 }],
      ['La centrale nucléaire de {darl}Darlington peut donner [p:{mw3500}3\u202f500 mégawatts] : environ un {cinq}cinquième de l’électricité de l’Ontario.', 'The {darl}Darlington nuclear station can give [p:{mw3500}3,500 megawatts]: about one {cinq}fifth of Ontario’s electricity.', { pause: .8 }]
    ],
      ligne: [['1 kW = 1\u202f000 W et 1 MW = 1\u202f000\u202f000 W', '1 kW = 1,000 W and 1 MW = 1,000,000 W'], ['1 cheval-vapeur (hp) = 746 W', '1 horsepower (hp) = 746 W']],
      predis: { avant: 1, vu: [1, 'deux'], q: ['Qu’est-ce qui a la plus grande puissance?', 'Which one has the greatest power?'], choix: [['un cheval au travail', 'a horse at work'], ['une bouilloire', 'a kettle'], ['un téléphone qui charge', 'a phone that is charging']], bon: 1 },
      question: { q: ['Le moteur d’une auto donne 149 kW. Combien de chevaux-vapeur est-ce, environ?', 'The engine of a car gives 149 kW. About how many horsepower is that?'], choix: [['111 hp', '111 hp'], ['149 hp', '149 hp'], ['200 hp', '200 hp']], bon: 2, oui: ['Oui! 149\u202f000 ÷ 746 = 200.', 'Yes! 149,000 ÷ 746 = 200.'], non: [['Pas tout à fait. Un cheval-vapeur vaut moins d’un kilowatt, donc il en faut plus que 149.', 'Not quite. One horsepower is less than one kilowatt, so it takes more than 149.'], ['Pas tout à fait. 1 hp = 746 W, pas 1\u202f000 W.', 'Not quite. 1 hp = 746 W, not 1,000 W.'], 0] } },
    { id: 5, titre: ['Puissance et vitesse', 'Power and speed'], tag: ['P = F v', 'P = F v'], phrases: [
      ['À 100 kilomètres à l’heure, une auto a besoin d’une force de [f:{f500}500 newtons], contre l’air et le frottement.', 'At 100 kilometres per hour, a car needs a force of [f:{f500}500 newtons], against the air and friction.'],
      ['Chaque seconde, elle avance de [d:{m28}28 mètres]. Le travail est donc de [e:{j14}14\u202f000 joules].', 'Every second, it moves [d:{m28}28 metres]. So the work is [e:{j14}14,000 joules].'],
      ['Sa puissance est de [p:{kw14}14 kilowatts] : c’est la [f:{force}force] multipliée par la [v:{vitesse}vitesse].', 'Its power is [p:{kw14}14 kilowatts]: the [f:{force}force] multiplied by the [v:{vitesse}speed].'],
      ['À 120 kilomètres à l’heure, l’air résiste plus, et il faut [p:{kw22}22 kilowatts].', 'At 120 kilometres per hour, the air resists more, and it takes [p:{kw22}22 kilowatts].', { pause: .8 }]
    ],
      ligne: [['P = W ÷ Δt = F Δd ÷ Δt = F v', 'P = W ÷ Δt = F Δd ÷ Δt = F v'], ['La vitesse est constante, en m/s : 100 km/h = 28 m/s.', 'The speed is constant, in m/s: 100 km/h = 28 m/s.']],
      question: { q: ['Une personne à vélo roule à 10 m/s contre une force de 20 N. Quelle est sa puissance?', 'Someone rides a bicycle at 10 m/s against a force of 20 N. What is the power?'], choix: [['2 W', '2 W'], ['200 W', '200 W'], ['30 W', '30 W']], bon: 1, oui: ['Oui! 20 × 10 = 200 W.', 'Yes! 20 × 10 = 200 W.'], non: [['Pas tout à fait. La force est multipliée par la vitesse, pas divisée.', 'Not quite. The force is multiplied by the speed, not divided.'], 0, ['Pas tout à fait. On multiplie la force et la vitesse, on ne les additionne pas.', 'Not quite. We multiply the force and the speed, we do not add them.']] } },
    { id: 6, titre: ['Retour à la tour CN', 'Back to the CN Tower'], tag: ['la tour CN', 'the CN Tower'], phrases: [
      ['Pour monter 60 kilogrammes en haut de l’escalier, à [d:{h342}342 mètres], il faut un travail de [e:{kj201}201 kilojoules].', 'To lift 60 kilograms to the top of the stairs, [d:{h342}342 metres] up, takes [e:{kj201}201 kilojoules] of work.'],
      ['En [t:{m35}35 minutes], la puissance moyenne est d’environ [p:{w96}96 watts].', 'In [t:{m35}35 minutes], the average power is about [p:{w96}96 watts].'],
      ['En [t:{m752}7 minutes 52 secondes], elle est de [p:{w426}426 watts], pendant presque 8 minutes!', 'In [t:{m752}7 minutes and 52 seconds], it is [p:{w426}426 watts], for almost 8 minutes!'],
      ['Voilà la {diff}différence : le même travail, mais plus de quatre fois la puissance.', 'That is the {diff}difference: the same work, but more than four times the power.', { pause: .8 }]
    ],
      ligne: [['35 min = 2\u202f100 s : 201\u202f000 ÷ 2\u202f100 = 96 W', '35 min = 2,100 s: 201,000 ÷ 2,100 = 96 W'], ['7 min 52 s = 472 s : 201\u202f000 ÷ 472 = 426 W', '7 min 52 s = 472 s: 201,000 ÷ 472 = 426 W']],
      question: { q: ['L’ascenseur de la tour monte en une minute environ. Pour la même personne, …', 'The elevator of the tower goes up in about one minute. For the same person, …'], choix: [['le travail est le même et la puissance est plus grande', 'the work is the same and the power is greater'], ['le travail est plus petit et la puissance est la même', 'the work is smaller and the power is the same'], ['le travail et la puissance sont plus petits', 'the work and the power are both smaller']], bon: 0, oui: ['Oui! 201\u202f000 J en 60 s, c’est plus de 3\u202f000 W.', 'Yes! 201,000 J in 60 s is more than 3,000 W.'], non: [0, ['Pas tout à fait. Même masse et même hauteur : le travail est le même.', 'Not quite. Same mass and same height: the work is the same.'], ['Pas tout à fait. Le travail ne change pas, et il est fait en moins de temps.', 'Not quite. The work does not change, and it is done in less time.']] } },
    { id: 'bilan', titre: ['Bilan', 'Summary'], phrases: [
      ['La [p:{puiss}puissance] est le [e:{travail}travail] fait chaque seconde. Un {watt}watt, c’est un joule par seconde.', '[p:{puiss}Power] is the [e:{travail}work] done every second. One {watt}watt is one joule per second.'],
      ['Le même travail en moins de [t:{temps}temps] demande {plus}plus de puissance.', 'The same work in less [t:{temps}time] takes {plus}more power.'],
      ['À vitesse constante, la puissance est aussi la [f:{force}force] multipliée par la [v:{vitesse}vitesse].', 'At constant speed, power is also the [f:{force}force] multiplied by the [v:{vitesse}speed].', { pause: 1 }]
    ] }
  ],
  buts: [
    ['Expliquer la différence entre le travail et la puissance.', 'Explain the difference between work and power.', 1],
    ['Calculer une puissance en watts à partir du travail et du temps.', 'Calculate a power in watts from the work and the time.', 2],
    ['Mesurer la puissance d’une personne qui lève un haltère.', 'Measure the power of a person who lifts a dumbbell.', 3],
    ['Passer des watts aux kilowatts, aux mégawatts et aux chevaux-vapeur.', 'Change watts into kilowatts, megawatts and horsepower.', 4],
    ['Calculer la puissance d’un véhicule avec sa force et sa vitesse.', 'Calculate the power of a vehicle from its force and its speed.', 5],
    ['Comparer deux personnes qui font le même travail.', 'Compare two people who do the same work.', 6]
  ],
  comprendre: [
    { id: 'methode', titre: ['Mesurer ta puissance au labo', 'Measuring your own power in the lab'], html: [`<ol><li>Choisis un mouvement facile à répéter : lever un haltère, monter un escalier, monter sur un banc.</li><li>Mesure la masse qui monte, en kilogrammes, puis la hauteur <strong>verticale</strong>, en mètres.</li><li>Lance le chronomètre et compte les répétitions. Dix ou vingt valent mieux qu’une seule : l’erreur sur le temps compte moins.</li><li>Calcule le travail total : nombre de fois × m g h.</li><li>Divise par le temps, en secondes.</li></ol>
<p>Exemple : une personne de 55 kg monte 20 fois sur un banc de 0,40 m en 48 s.</p>
<ul><li>W = 20 × 55 × 9,8 × 0,40 = 4\u202f312 J</li><li>P = 4\u202f312 ÷ 48 = 90 W</li></ul>
<p>On ne compte ici que le travail contre la gravité. Le corps utilise beaucoup plus d’énergie : le reste réchauffe les muscles.</p>`,
      `<ol><li>Choose a movement that is easy to repeat: lifting a dumbbell, climbing stairs, stepping onto a bench.</li><li>Measure the mass that goes up, in kilograms, then the <strong>vertical</strong> height, in metres.</li><li>Start the stopwatch and count the repetitions. Ten or twenty are better than one: the error on the time matters less.</li><li>Calculate the total work: number of times × m g h.</li><li>Divide by the time, in seconds.</li></ol>
<p>Example: a 55 kg person steps 20 times onto a 0.40 m bench in 48 s.</p>
<ul><li>W = 20 × 55 × 9.8 × 0.40 = 4,312 J</li><li>P = 4,312 ÷ 48 = 90 W</li></ul>
<p>Only the work against gravity is counted here. The body uses much more energy: the rest warms the muscles.</p>`] },
    { id: 'tableau', titre: ['Quelques puissances', 'Some powers'], html: [`<p>Avec un million de joules, on peut monter une auto de 1\u202f500 kg à 68 m. Combien de temps faut-il pour les fournir?</p>
<div class="defile"><table><tr><th>qui ou quoi</th><th>puissance</th><th>pour un million de joules</th></tr>
<tr><td>ampoule DEL</td><td>9 W</td><td>31 h</td></tr>
<tr><td>chargeur de téléphone</td><td>20 W</td><td>14 h</td></tr>
<tr><td>personne à vélo</td><td>200 W</td><td>83 min</td></tr>
<tr><td>cheval au travail</td><td>746 W</td><td>22 min</td></tr>
<tr><td>bouilloire</td><td>1\u202f500 W</td><td>11 min</td></tr>
<tr><td>auto à 100 km/h</td><td>14 kW</td><td>71 s</td></tr>
<tr><td>moteur d’auto, au maximum</td><td>100 kW</td><td>10 s</td></tr>
<tr><td>grande éolienne</td><td>3 MW</td><td>un tiers de seconde</td></tr>
<tr><td>Darlington</td><td>3\u202f500 MW</td><td>moins d’une milliseconde</td></tr></table></div>
<p>Ces nombres sont arrondis. Une éolienne n’atteint sa pleine puissance que lorsque le vent est assez fort.</p>`,
      `<p>With one million joules, we can lift a 1,500 kg car to 68 m. How long does it take to supply them?</p>
<div class="defile"><table><tr><th>who or what</th><th>power</th><th>for one million joules</th></tr>
<tr><td>LED bulb</td><td>9 W</td><td>31 h</td></tr>
<tr><td>phone charger</td><td>20 W</td><td>14 h</td></tr>
<tr><td>person on a bicycle</td><td>200 W</td><td>83 min</td></tr>
<tr><td>horse at work</td><td>746 W</td><td>22 min</td></tr>
<tr><td>kettle</td><td>1,500 W</td><td>11 min</td></tr>
<tr><td>car at 100 km/h</td><td>14 kW</td><td>71 s</td></tr>
<tr><td>car engine, at its maximum</td><td>100 kW</td><td>10 s</td></tr>
<tr><td>large wind turbine</td><td>3 MW</td><td>one third of a second</td></tr>
<tr><td>Darlington</td><td>3,500 MW</td><td>less than a millisecond</td></tr></table></div>
<p>These numbers are rounded. A wind turbine reaches its full power only when the wind is strong enough.</p>`] },
    { id: 'mots', titre: ['Force, énergie, puissance', 'Force, energy, power'], html: [`<p>Dans la vie de tous les jours, on mélange souvent ces trois mots. En physique, chacun a son sens et son unité.</p>
<ul><li><strong>La force</strong>, en newtons, pousse ou tire. Tenir une valise de 20 kg demande 196 N. Mais si la valise ne bouge pas, tu ne fais aucun travail sur elle, et ta puissance est nulle.</li><li><strong>L’énergie et le travail</strong>, en joules, disent combien on a transformé en tout. Une longue marche peut demander plus d’énergie qu’un sprint.</li><li><strong>La puissance</strong>, en watts, dit à quelle vitesse. Le sprint en demande beaucoup plus que la marche.</li></ul>
<p>Le watt contient déjà « par seconde ». Une ampoule de 9 W utilise 9 joules chaque seconde : on ne dit donc pas « 9 watts par seconde ».</p>`,
      `<p>In everyday life, these three words are often mixed up. In physics, each one has its own meaning and its own unit.</p>
<ul><li><strong>Force</strong>, in newtons, pushes or pulls. Holding a 20 kg suitcase takes 196 N. But if the suitcase does not move, you do no work on it, and your power is zero.</li><li><strong>Energy and work</strong>, in joules, tell how much was transformed in all. A long walk can take more energy than a sprint.</li><li><strong>Power</strong>, in watts, tells how fast. The sprint takes much more of it than the walk.</li></ul>
<p>The watt already contains “per second”. A 9 W bulb uses 9 joules every second: so we do not say “9 watts per second”.</p>`] }
  ],
  exercices: [
    { type: 'perso', id: 'labo', titre: ['Dix levées, ou vingt?', 'Ten lifts, or twenty?'], texte: ['Choisis la masse, la hauteur et le rythme. Lance l’essai, puis arrête le chronomètre quand tu veux. À toi de calculer la puissance. Ensuite, change un seul réglage à la fois.', 'Choose the mass, the height and the pace. Start the trial, then stop the stopwatch whenever you like. Your job is to calculate the power. Then change one setting at a time.'] },
    { type: 'perso', id: 'grues', titre: ['Deux grues, la même charge', 'Two cranes, the same load'], texte: ['La grue A a une puissance de 2 kW. Choisis celle de la grue B, puis calcule son temps avant de lancer la course. On néglige les pertes.', 'Crane A has a power of 2 kW. Choose the power of crane B, then calculate its time before you start the race. We ignore the losses.'] },
    { type: 'nommer', titre: ['Que faut-il mesurer?', 'What do we have to measure?'], texte: ['On veut trouver la puissance de quelqu’un qui monte un escalier. Quel nom va à chaque endroit?', 'We want to find the power of someone who climbs stairs. Which name goes with each place?'], image: 'mesure', points: [
      [-7.0, -2.95, ['la masse', 'the mass'], ['Un pèse-personne la donne en kilogrammes.', 'A bathroom scale gives it in kilograms.']],
      [-5.05, 2.35, ['le départ du chronomètre', 'the stopwatch starts'], ['On le lance quand le pied quitte le sol.', 'We start it when the foot leaves the floor.']],
      [5.5, -.97, ['la hauteur verticale', 'the vertical height'], ['C’est le h de m g h. Elle se mesure du sol jusqu’au palier.', 'It is the h of m g h. It is measured from the floor up to the landing.']],
      [-.42, -1.46, ['la longueur de l’escalier', 'the length of the stairs'], ['On n’en a pas besoin : elle ne change pas le travail contre la gravité.', 'We do not need it: it does not change the work against gravity.']],
      [3.35, 3.14, ['l’arrêt du chronomètre', 'the stopwatch stops'], ['On l’arrête quand la personne arrive sur le palier.', 'We stop it when the person reaches the landing.']]] },
    { type: 'calcul', titre: ['Calcule', 'Calculate'], texte: ['Prends g = 9,8 N/kg.', 'Use g = 9.8 N/kg.'], items: [
      { q: ['Un treuil fait un travail de 4\u202f500 J en 15 s. Quelle est sa puissance?', 'A winch does 4,500 J of work in 15 s. What is its power?'], rep: 300, tol: .01, unite: ['W', 'W'], explique: ['P = 4\u202f500 ÷ 15 = 300 W.', 'P = 4,500 ÷ 15 = 300 W.'] },
      { q: ['Une personne de 55 kg monte un escalier de 4,0 m de haut en 5,5 s. Quelle est sa puissance contre la gravité?', 'A 55 kg person climbs stairs 4.0 m high in 5.5 s. What is the power against gravity?'], rep: 392, tol: .015, unite: ['W', 'W'], explique: ['W = 55 × 9,8 × 4,0 = 2\u202f156 J. P = 2\u202f156 ÷ 5,5 = 392 W.', 'W = 55 × 9.8 × 4.0 = 2,156 J. P = 2,156 ÷ 5.5 = 392 W.'] },
      { q: ['Une bouilloire de 1\u202f500 W chauffe pendant 3,0 minutes. Combien d’énergie utilise-t-elle?', 'A 1,500 W kettle heats for 3.0 minutes. How much energy does it use?'], rep: 270, tol: .01, unite: ['kJ', 'kJ'], explique: ['3,0 min = 180 s. 1\u202f500 × 180 = 270\u202f000 J = 270 kJ.', '3.0 min = 180 s. 1,500 × 180 = 270,000 J = 270 kJ.'] },
      { q: ['Un moteur de 2,0 kW monte une charge de 300 kg à 12 m. Combien de temps met-il?', 'A 2.0 kW motor lifts a 300 kg load to 12 m. How long does it take?'], rep: 17.6, tol: .015, unite: ['s', 's'], explique: ['W = 300 × 9,8 × 12 = 35\u202f280 J. Δt = 35\u202f280 ÷ 2\u202f000 = 17,6 s.', 'W = 300 × 9.8 × 12 = 35,280 J. Δt = 35,280 ÷ 2,000 = 17.6 s.'] },
      { q: ['Un bateau avance à 5,0 m/s. L’eau et l’air le freinent avec une force de 1\u202f200 N. Quelle puissance lui faut-il?', 'A boat moves at 5.0 m/s. The water and the air slow it down with a force of 1,200 N. What power does it need?'], rep: 6, tol: .01, unite: ['kW', 'kW'], explique: ['À vitesse constante, P = F v = 1\u202f200 × 5,0 = 6\u202f000 W = 6,0 kW.', 'At constant speed, P = F v = 1,200 × 5.0 = 6,000 W = 6.0 kW.'] }] },
    { type: 'ordre', titre: ['De la plus petite à la plus grande puissance', 'From the smallest to the largest power'], texte: ['Place-les dans l’ordre. Pense aux unités.', 'Put them in order. Think about the units.'], items: [
      ['le chargeur d’un téléphone', 'the charger of a phone'],
      ['une personne qui monte un escalier en marchant', 'a person who walks up some stairs'],
      ['un cheval au travail', 'a horse at work'],
      ['une bouilloire', 'a kettle'],
      ['une auto à 100 km/h', 'a car at 100 km/h'],
      ['une grande éolienne', 'a large wind turbine'],
      ['la centrale de Darlington', 'the Darlington station']] },
    { type: 'cartes', titre: ['Les mots de la leçon', 'The words of the lesson'], texte: ['Lis le mot, dis ce qu’il veut dire, puis retourne la carte.', 'Read the word, say what it means, then turn the card over.'], items: [
      [['la puissance', 'power'], ['le travail fait chaque seconde', 'the work done every second']],
      [['un watt', 'one watt'], ['un joule par seconde', 'one joule per second']],
      [['un kilowatt', 'one kilowatt'], ['mille watts', 'one thousand watts']],
      [['un mégawatt', 'one megawatt'], ['un million de watts', 'one million watts']],
      [['un cheval-vapeur', 'one horsepower'], ['746 watts', '746 watts']],
      [['P = F v', 'P = F v'], ['la puissance d’un objet qui avance à vitesse constante', 'the power of something that moves at constant speed']]] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], texte: ['Décide, puis lis l’explication.', 'Decide, then read the explanation.'], items: [
      [['Une machine plus puissante fait toujours plus de travail.', 'A more powerful machine always does more work.'], false, ['Elle fait le même travail plus vite. Une petite machine peut en faire autant, avec plus de temps.', 'It does the same work faster. A small machine can do as much, given more time.']],
      [['Quand tu tiens une caisse immobile, ta puissance sur la caisse est nulle.', 'When you hold a crate still, your power on the crate is zero.'], true, ['Il faut une force, mais la caisse ne se déplace pas : il n’y a pas de travail. Tes muscles se fatiguent quand même.', 'It takes a force, but the crate does not move: there is no work. Your muscles get tired anyway.']],
      [['Une ampoule de 10 W utilise 10 watts chaque seconde.', 'A 10 W bulb uses 10 watts every second.'], false, ['Elle utilise 10 joules chaque seconde. Le watt contient déjà « par seconde ».', 'It uses 10 joules every second. The watt already contains “per second”.']],
      [['Deux personnes montent le même escalier dans le même temps. La plus lourde a la plus grande puissance.', 'Two people climb the same stairs in the same time. The heavier one has the greater power.'], true, ['Elle fait un plus grand travail dans le même temps.', 'That person does more work in the same time.']],
      [['Une bouilloire a plus de puissance qu’un cheval au travail.', 'A kettle has more power than a horse at work.'], true, ['1\u202f500 W contre environ 750 W.', '1,500 W against about 750 W.']]] },
    { type: 'ecrit', titre: ['Explique avec tes mots', 'Explain in your own words'], texte: ['Écris ta réponse, puis compare-la.', 'Write your answer, then compare it.'], items: [
      [['Un camion chargé monte une côte plus lentement qu’une auto. Pourtant, son moteur est beaucoup plus puissant. Pourquoi?', 'A loaded truck climbs a hill more slowly than a car. Yet its engine is much more powerful. Why?'],
        ['Le camion est très lourd, donc il a besoin d’une très grande force pour monter. Comme P = F v, une très grande force laisse une petite vitesse, même avec un moteur puissant.', 'The truck is very heavy, so it needs a very large force to go up. Since P = F v, a very large force leaves a small speed, even with a powerful engine.']],
      [['Quelqu’un dit : « Ma bouilloire de 1\u202f500 W utilise toujours plus d’énergie que ma lampe de 10 W. » Es-tu d’accord?', 'Someone says: “My 1,500 W kettle always uses more energy than my 10 W lamp.” Do you agree?'],
        ['Non, car l’énergie dépend aussi du temps. En 4 minutes, la bouilloire utilise 1\u202f500 × 240 = 360\u202f000 J. La lampe utilise autant d’énergie en 10 heures.', 'No, because energy also depends on time. In 4 minutes, the kettle uses 1,500 × 240 = 360,000 J. The lamp uses as much energy in 10 hours.']],
      [['Tu veux mesurer la puissance de tes jambes dans un escalier de ton école. Quelles mesures prends-tu, et comment réduis-tu les erreurs?', 'You want to measure the power of your legs on some stairs at your school. What do you measure, and how do you reduce the errors?'],
        ['Je mesure ma masse, la hauteur verticale de l’escalier et le temps de la montée. Pour la hauteur, je mesure une marche et je multiplie par le nombre de marches. Je recommence plusieurs fois et je prends la moyenne des temps.', 'I measure my mass, the vertical height of the stairs and the time of the climb. For the height, I measure one step and multiply by the number of steps. I repeat it several times and take the average of the times.']]] }
  ],
  quiz: [
    { q: ['Deux personnes de même masse montent le même escalier. La plus rapide a fait…', 'Two people of the same mass climb the same stairs. The faster one did…'], choix: [['le même travail, avec plus de puissance', 'the same work, with more power'], ['plus de travail, avec la même puissance', 'more work, with the same power'], ['plus de travail, avec plus de puissance', 'more work, with more power']], bon: 0, oui: ['Oui. Le temps change la puissance, pas le travail.', 'Yes. Time changes the power, not the work.'], non: ['Le travail dépend de la masse et de la hauteur : il est le même. La plus rapide a plus de puissance.', 'The work depends on the mass and the height: it is the same. The faster one has more power.'], voir: 1 },
    { q: ['Un watt, c’est…', 'One watt is…'], choix: [['un newton par mètre', 'one newton per metre'], ['un joule par seconde', 'one joule per second'], ['un joule multiplié par une seconde', 'one joule multiplied by one second']], bon: 1, oui: ['Oui. C’est le rythme auquel l’énergie est transformée.', 'Yes. It is the rate at which energy is transformed.'], non: ['On divise des joules par des secondes : 1 W = 1 J/s.', 'We divide joules by seconds: 1 W = 1 J/s.'], voir: 2 },
    { q: ['Une machine fait un travail de 900 J en 30 s. Sa puissance est de…', 'A machine does 900 J of work in 30 s. Its power is…'], choix: [['27\u202f000 W', '27,000 W'], ['870 W', '870 W'], ['30 W', '30 W']], bon: 2, oui: ['Oui. 900 ÷ 30 = 30 W.', 'Yes. 900 ÷ 30 = 30 W.'], non: ['On divise le travail par le temps : 900 ÷ 30 = 30 W.', 'Divide the work by the time: 900 ÷ 30 = 30 W.'], voir: 2 },
    { q: ['On lève 10 fois un haltère de 8,0 kg, de 0,50 m, en 20 s. La puissance est d’environ…', 'An 8.0 kg dumbbell is lifted 10 times by 0.50 m in 20 s. The power is about…'], choix: [['20 W', '20 W'], ['2 W', '2 W'], ['392 W', '392 W']], bon: 0, oui: ['Oui. 10 × 8,0 × 9,8 × 0,50 = 392 J, puis 392 ÷ 20 = 19,6 W.', 'Yes. 10 × 8.0 × 9.8 × 0.50 = 392 J, then 392 ÷ 20 = 19.6 W.'], non: ['Travail total : 10 × 8,0 × 9,8 × 0,50 = 392 J. Puissance : 392 ÷ 20 = 19,6 W.', 'Total work: 10 × 8.0 × 9.8 × 0.50 = 392 J. Power: 392 ÷ 20 = 19.6 W.'], voir: 3 },
    { q: ['Dans cette expérience, quel changement double la puissance?', 'In this experiment, which change doubles the power?'], choix: [['deux fois plus de levées en deux fois plus de temps', 'twice as many lifts in twice as much time'], ['autant de levées en deux fois moins de temps', 'as many lifts in half the time'], ['autant de levées en deux fois plus de temps', 'as many lifts in twice as much time']], bon: 1, oui: ['Oui. Le même travail en deux fois moins de temps.', 'Yes. The same work in half the time.'], non: ['La puissance double quand le même travail est fait en deux fois moins de temps.', 'The power doubles when the same work is done in half the time.'], voir: 3 },
    { q: ['Combien de watts y a-t-il dans 2,5 MW?', 'How many watts are there in 2.5 MW?'], choix: [['2\u202f500 W', '2,500 W'], ['250\u202f000 W', '250,000 W'], ['2\u202f500\u202f000 W', '2,500,000 W']], bon: 2, oui: ['Oui. Un mégawatt, c’est un million de watts.', 'Yes. One megawatt is one million watts.'], non: ['Un mégawatt, c’est un million de watts : 2,5 MW = 2\u202f500\u202f000 W.', 'One megawatt is one million watts: 2.5 MW = 2,500,000 W.'], voir: 4 },
    { q: ['Une auto roule à 20 m/s. La route la pousse avec une force de 400 N. Quelle est sa puissance?', 'A car drives at 20 m/s. The road pushes it with a force of 400 N. What is its power?'], choix: [['8 kW', '8 kW'], ['20 W', '20 W'], ['420 W', '420 W']], bon: 0, oui: ['Oui. 400 × 20 = 8\u202f000 W = 8 kW.', 'Yes. 400 × 20 = 8,000 W = 8 kW.'], non: ['P = F v = 400 × 20 = 8\u202f000 W, donc 8 kW.', 'P = F v = 400 × 20 = 8,000 W, so 8 kW.'], voir: 5 },
    { q: ['Pour monter la tour CN en deux fois moins de temps, il faut…', 'To climb the CN Tower in half the time, it takes…'], choix: [['deux fois plus de travail', 'twice as much work'], ['deux fois plus de puissance', 'twice as much power'], ['deux fois plus d’énergie potentielle', 'twice as much potential energy']], bon: 1, oui: ['Oui. La hauteur et la masse sont les mêmes, donc le travail aussi.', 'Yes. The height and the mass are the same, so the work is too.'], non: ['Le travail et l’énergie potentielle ne changent pas. C’est la puissance qui double.', 'The work and the potential energy do not change. It is the power that doubles.'], voir: 6 }
  ],
  loin: [
    { id: 'watt', titre: ['Le cheval de James Watt', 'James Watt’s horse'], html: [`<p>Vers 1782, l’ingénieur écossais James Watt voulait vendre ses machines à vapeur à des gens qui utilisaient des chevaux. Combien de chevaux une machine remplaçait-elle? On raconte qu’il a observé un cheval qui faisait tourner une meule : 144 tours par heure, sur un cercle de 3,7 m de rayon, avec une force d’environ 800 N.</p>
<p>Fais le calcul avec P = F v : tu trouveras environ 740 W. Watt a arrondi son résultat, et son cheval-vapeur vaut aujourd’hui 746 W. Un vrai cheval tient ce rythme toute la journée. Pendant quelques secondes, il peut faire bien mieux : à un concours de 1925, aux États-Unis, des chevaux ont donné presque 15 chevaux-vapeur!</p>`,
      `<p>Around 1782, the Scottish engineer James Watt wanted to sell his steam engines to people who used horses. How many horses did one engine replace? The story goes that he watched a horse turning a mill wheel: 144 turns per hour, on a circle with a 3.7 m radius, with a force of about 800 N.</p>
<p>Do the calculation with P = F v: you will find about 740 W. Watt rounded his result, and today his horsepower is worth 746 W. A real horse can keep up this pace all day. For a few seconds, it can do much better: at a contest in 1925, in the United States, horses gave almost 15 horsepower!</p>`] },
    { id: 'atlas', titre: ['Un hélicoptère à pédales', 'A helicopter with pedals'], html: [`<p>En 1980, une association américaine a promis un prix à la première équipe qui ferait voler un hélicoptère avec les seuls muscles d’une personne, pendant 60 secondes et jusqu’à 3 m de hauteur. Pendant plus de 30 ans, personne n’a réussi. En 2007, un chercheur a même conclu que c’était presque impossible.</p>
<p>Le 13 juin 2013, une équipe formée à l’Université de Toronto a gagné le prix. Son hélicoptère, Atlas, a quatre rotors de 20 m de diamètre, mais une masse de 55 kg seulement. Le pilote, Todd Reichert, a donné environ 1\u202f100 W pour monter, puis de moins en moins, jusqu’à 600 W à la fin. Le vol a duré 64 secondes.</p>
<p>Pourquoi de si grands rotors? Pousser beaucoup d’air lentement demande moins de puissance que pousser peu d’air très vite.</p>`,
      `<p>In 1980, an American association promised a prize to the first team that could fly a helicopter with only the muscles of one person, for 60 seconds and up to a height of 3 m. For more than 30 years, nobody succeeded. In 2007, a researcher even concluded that it was almost impossible.</p>
<p>On June 13, 2013, a team trained at the University of Toronto won the prize. Its helicopter, Atlas, has four rotors that are 20 m across, but a mass of only 55 kg. The pilot, Todd Reichert, gave about 1,100 W to go up, then less and less, down to 600 W at the end. The flight lasted 64 seconds.</p>
<p>Why such large rotors? Pushing a lot of air slowly takes less power than pushing a little air very fast.</p>`] },
    { id: 'jambes', titre: ['Que peuvent donner des jambes?', 'What can legs give?'], html: [`<div class="defile"><table><tr><th>qui</th><th>puissance</th><th>pendant</th></tr>
<tr><td>personne en bonne santé</td><td>75 W</td><td>des heures</td></tr>
<tr><td>personne en bonne santé</td><td>900 W</td><td>quelques secondes</td></tr>
<tr><td>Tadej Pogačar, dans une montée</td><td>442 W (estimation)</td><td>40 minutes</td></tr>
<tr><td>Anna Meares, sprint sur piste</td><td>1\u202f800 W</td><td>quelques secondes</td></tr>
<tr><td>Chris Hoy, sprint sur piste</td><td>2\u202f500 W</td><td>quelques secondes</td></tr></table></div>
<p>Plus l’effort dure longtemps, plus la puissance est petite. Compare maintenant les énergies. Un sprint de 5 s à 2\u202f500 W donne 12\u202f500 J. Une montée de 40 minutes à 442 W en donne plus d’un million. La plus grande puissance ne donne donc pas la plus grande énergie.</p>`,
      `<div class="defile"><table><tr><th>who</th><th>power</th><th>for</th></tr>
<tr><td>healthy person</td><td>75 W</td><td>hours</td></tr>
<tr><td>healthy person</td><td>900 W</td><td>a few seconds</td></tr>
<tr><td>Tadej Pogačar, on a climb</td><td>442 W (estimate)</td><td>40 minutes</td></tr>
<tr><td>Anna Meares, track sprint</td><td>1,800 W</td><td>a few seconds</td></tr>
<tr><td>Chris Hoy, track sprint</td><td>2,500 W</td><td>a few seconds</td></tr></table></div>
<p>The longer the effort, the smaller the power. Now compare the energies. A 5 s sprint at 2,500 W gives 12,500 J. A 40-minute climb at 442 W gives more than one million. So the greatest power does not give the greatest energy.</p>`] }
  ],
  sources: [
    [['Guinness World Records : l’escalier de la tour CN (en anglais)', 'Guinness World Records: the stairs of the CN Tower'], 'https://www.guinnessworldrecords.com/world-records/67873-stair-climbing-fastest-up-the-cn-tower'],
    [['CTV News : des milliers de personnes montent la tour CN (en anglais)', 'CTV News: thousands climb the CN Tower'], 'https://toronto.ctvnews.ca/step-by-step-thousands-climb-the-cn-tower-1.503408'],
    [['Wikipédia : le cheval-vapeur (en anglais)', 'Wikipedia: horsepower'], 'https://en.wikipedia.org/wiki/Horsepower'],
    [['BBC Science Focus : la puissance d’un cheval (en anglais)', 'BBC Science Focus: how much horsepower does a horse have?'], 'https://www.sciencefocus.com/science/how-much-horsepower-does-a-horse-have'],
    [['Wikipédia : la centrale de Darlington (en anglais)', 'Wikipedia: Darlington Nuclear Generating Station'], 'https://en.wikipedia.org/wiki/Darlington_Nuclear_Generating_Station'],
    [['Les éoliennes du parc Nation Rise, en Ontario (en anglais)', 'The wind turbines of Nation Rise, Ontario'], 'https://www.power-technology.com/marketdata/nation-rise-wind-farm-canada/'],
    [['Wikipédia : l’hélicoptère Atlas (en anglais)', 'Wikipedia: AeroVelo Atlas'], 'https://en.wikipedia.org/wiki/AeroVelo_Atlas'],
    [['Scientific American : le vol de l’hélicoptère Atlas (en anglais)', 'Scientific American: the flight of Atlas'], 'https://www.scientificamerican.com/article/giant-human-powered-helicopter-flies-as-young-engineers-meet-impossible-challenge/'],
    [['UCI : le sprint sur piste, une question de watts (en anglais)', 'UCI: track sprinting, a question of watts'], 'https://uci.org/track/news/2019/track-sprinting-a-question-of-watts'],
    [['BikeRadar : la physiologie d’un cycliste du Tour (en anglais)', 'BikeRadar: the physiology of a Tour de France cyclist'], 'https://www.bikeradar.com/features/racing/tour-de-france-cyclist-physiology']
  ],
  dire: { fr: {}, en: {} }
};
