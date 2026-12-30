const LECON = {
  volet: 'C', rang: 160, outils: ['c4', 'c5'],
  titre: ['Le rendement', 'Efficiency'], court: ['Rendement', 'Efficiency'],
  intro: ['Deux ampoules donnent la même lumière, mais l’une demande presque sept fois plus d’énergie. Où va la différence? Tu vas compter les joules utiles et les joules perdus d’une ampoule, d’un chariot, d’une rampe et d’une balle.', 'Two light bulbs give the same light, but one needs almost seven times more energy. Where does the difference go? You will count the useful joules and the wasted joules of a bulb, a cart, a ramp and a ball.'],
  codes: 'C1.6, C2.4, C2.6',
  mots: ['rendement, énergie utile, énergie fournie, énergie dissipée, ampoule, DEL, balle de squash, balle de tennis, rebond, rampe, plan incliné, chariot, capteur, camion, mouvement perpétuel, machine perpétuelle, ÉnerGuide, auto électrique, plinthe, chaîne de vélo', 'efficiency, useful energy, energy input, energy output, wasted energy, light bulb, LED, squash ball, tennis ball, bounce, ramp, inclined plane, cart, sensor, truck, perpetual motion, EnerGuide, electric car, baseboard heater, bicycle chain'],
  vignette: [1, 3, 'm3'],
  couleurs: { e: '#1f55e0', u: '#0f7a45', t: '#b8352b' },
  blocs: [
    [['Compter les joules', 'Counting the joules'], '#cfe0ff', [1, 2]],
    [['Mesurer', 'Measuring'], '#c9efd9', [3, 4]],
    [['La balle qui chauffe', 'The ball that warms up'], '#ffd9b8', [5]],
    [['La limite', 'The limit'], '#ddd2fb', [6]]
  ],
  scenes: [
    { id: 0, titre: ['Le rendement', 'Efficiency'], phrases: [
      ['Deux {ampoules}ampoules éclairent un bureau. Elles donnent exactement la même {lumiere}lumière.', 'Two light {ampoules}bulbs shine on a desk. They give exactly the same amount of {lumiere}light.'],
      ['Chaque seconde, la première reçoit {j60}60 joules, la deuxième seulement {j9}9. Où vont tous les {autres}autres joules?', 'Every second, the first one receives {j60}60 joules, the second only {j9}9. Where do all the {autres}other joules go?']
    ] },
    { id: 1, titre: ['L’énergie utile et le reste', 'Useful energy, and the rest'], tag: ['utile', 'useful'], phrases: [
      ['L’{ancienne}ancienne ampoule reçoit 60 joules d’énergie électrique. C’est l’énergie [e:{fournie}fournie].', 'The {ancienne}old bulb receives 60 joules of electrical energy. This is the energy [e:{fournie}input].'],
      ['Elle en change seulement {j3}3 en lumière. C’est l’énergie [u:{utile}utile], celle qu’on {voulait}voulait.', 'It turns only {j3}3 of them into light. This is the [u:{utile}useful] energy, the one we {voulait}wanted.'],
      ['Les {j57}57 autres joules deviennent de l’énergie [t:{therm}thermique] : l’ampoule est {brulante}brûlante.', 'The {j57}other 57 joules become [t:{therm}thermal] energy: the bulb is {brulante}burning hot.'],
      ['L’ampoule {del}DEL donne les mêmes [u:{m3}3 joules] de lumière avec 9 joules. Elle n’en perd que [t:{j6}6].', 'The {del}LED bulb gives the same [u:{m3}3 joules] of light with 9 joules. It loses only [t:{j6}6].']
    ],
      ligne: [['Énergie fournie = énergie utile + énergie thermique', 'Energy input = useful energy + thermal energy'], ['L’énergie perdue ne disparaît pas : elle chauffe la machine et l’air.', 'The lost energy does not disappear: it warms the machine and the air.']],
      question: { q: ['Un ventilateur reçoit 100 J. L’air qu’il pousse en emporte 40. Que deviennent les 60 autres?', 'A fan receives 100 J. The air it pushes carries away 40. What happens to the other 60?'], choix: [['ils disparaissent', 'they disappear'], ['ils retournent dans la prise', 'they go back into the outlet'], ['ils deviennent thermiques', 'they become thermal']], bon: 2, oui: ['Oui! Le moteur du ventilateur est tiède quand il tourne.', 'Yes! The motor of the fan is warm when it runs.'], non: [['Pas tout à fait. L’énergie ne disparaît jamais.', 'Not quite. Energy never disappears.'], ['Pas tout à fait. Rien ne revient dans la prise. Touche le moteur : il est tiède.', 'Not quite. Nothing goes back to the outlet. Touch the motor: it is warm.'], 0] } },
    { id: 2, titre: ['Calculer le rendement', 'Calculating the efficiency'], tag: ['le calcul', 'the calculation'], phrases: [
      ['Le {rend}rendement compare l’énergie [u:{utile}utile] à l’énergie [e:{fournie}fournie].', '{rend}Efficiency compares the [u:{utile}useful] energy with the energy [e:{fournie}input].'],
      ['On {divise}divise la première par la deuxième, puis on multiplie par {cent}100 pour avoir un pourcentage.', 'We {divise}divide the first by the second, then multiply by {cent}100 to get a percentage.'],
      ['Pour l’ancienne ampoule, c’est 3 {s60}sur 60, donc {r5}5 pour cent.', 'For the old bulb, it is 3 {s60}out of 60, so {r5}5 percent.'],
      ['Pour l’ampoule DEL, c’est 3 {s9}sur 9, donc {r33}33 pour cent. Elle perd presque {moins}dix fois moins d’énergie.', 'For the LED bulb, it is 3 {s9}out of 9, so {r33}33 percent. It wastes almost {moins}ten times less energy.']
    ],
      ligne: [['Rendement = (E~utile~ ÷ E~fournie~) × 100 %', 'Efficiency = (E~out~ ÷ E~in~) × 100%'], ['Les deux énergies sont dans la même unité : le rendement n’a pas d’unité.', 'Both energies are in the same unit: efficiency has no unit.']],
      question: { q: ['Une machine reçoit 200 J et donne 50 J d’énergie utile. Quel est son rendement?', 'A machine receives 200 J and gives 50 J of useful energy. What is its efficiency?'], choix: [['400 %', '400%'], ['25 %', '25%'], ['75 %', '75%']], bon: 1, oui: ['Oui! 50 ÷ 200 = 0,25, donc 25 %.', 'Yes! 50 ÷ 200 = 0.25, so 25%.'], non: [['Pas tout à fait. L’énergie utile va en haut de la division.', 'Not quite. The useful energy goes on top of the division.'], 0, ['Pas tout à fait. 75 %, c’est la part perdue.', 'Not quite. 75% is the wasted part.']] } },
    { id: 3, titre: ['Mesurer un rendement au labo', 'Measuring efficiency in the lab'], tag: ['au labo', 'in the lab'], phrases: [
      ['On {lance}lance un chariot d’un demi-kilogramme vers le haut d’une rampe. Un {capteur}capteur mesure sa vitesse.', 'We {lance}launch a half-kilogram cart up a ramp. A {capteur}sensor measures its speed.'],
      ['Le {graphique}graphique montre une vitesse de {v2}2 mètres par seconde au départ. C’est [e:{j1}1 joule] d’énergie cinétique.', 'The {graphique}graph shows a speed of {v2}2 metres per second at the start. That is [e:{j1}1 joule] of kinetic energy.'],
      ['Le chariot s’arrête {h17}17 centimètres plus haut. Il a gagné [u:{j83}0,83 joule] d’énergie potentielle.', 'The cart stops {h17}17 centimetres higher. It has gained [u:{j83}0.83 joules] of potential energy.'],
      ['Le rendement est donc de {r83}83 pour cent. Le {frott}frottement des roues a pris le [t:{reste}reste].', 'So the efficiency is {r83}83 percent. The {frott}friction in the wheels took the [t:{reste}rest].']
    ],
      ligne: [['Au départ : E~c~ = ½ × 0,50 × 2,0² = 1,0 J', 'At the start: E~k~ = ½ × 0.50 × 2.0² = 1.0 J'], ['En haut : E~g~ = 0,50 × 9,8 × 0,17 = 0,83 J', 'At the top: E~g~ = 0.50 × 9.8 × 0.17 = 0.83 J']],
      question: { q: ['On nettoie les roues, puis on relance le chariot à la même vitesse. Il monte plus haut. Que devient le rendement?', 'We clean the wheels, then launch the cart again at the same speed. It goes higher. What happens to the efficiency?'], choix: [['il augmente', 'it increases'], ['il diminue', 'it decreases'], ['il ne change pas', 'it does not change']], bon: 0, oui: ['Oui! La même énergie au départ, mais plus d’énergie utile en haut.', 'Yes! The same energy at the start, but more useful energy at the top.'], non: [0, ['Pas tout à fait. Plus haut, c’est plus d’énergie potentielle, donc plus d’énergie utile.', 'Not quite. Higher means more potential energy, so more useful energy.'], ['Pas tout à fait. L’énergie fournie est la même, mais l’énergie utile a augmenté.', 'Not quite. The energy input is the same, but the useful energy has increased.']] } },
    { id: 4, titre: ['Longue rampe ou courte rampe?', 'Long ramp or short ramp?'], tag: ['la rampe', 'the ramp'], phrases: [
      ['Il faut monter une {caisse}caisse de 40 kilogrammes dans un camion, {h1}1 mètre plus haut. Elle doit gagner [u:{utile}392 joules].', 'A 40 kilogram {caisse}crate must go into a truck, {h1}1 metre higher. It has to gain [u:{utile}392 joules].'],
      ['Sur la rampe de {l4}4 mètres, on pousse avec une force de {f140}140 N. Sur celle de {l2}2 mètres, il faut {f234}234 N.', 'On the {l4}4 metre ramp, we push with a force of {f140}140 N. On the {l2}2 metre ramp, it takes {f234}234 N.'],
      ['Pourtant, la longue rampe demande plus d’énergie : [e:{w560}560 joules], contre [e:{w468}468].', 'Yet the long ramp takes more energy: [e:{w560}560 joules], against [e:{w468}468].'],
      ['Le {chemin}chemin est plus long, donc il y a plus de [t:{frott}frottement]. Son rendement est {plus}plus faible.', 'The {chemin}path is longer, so there is more [t:{frott}friction]. Its efficiency is {plus}lower.']
    ],
      ligne: [['Une rampe réduit la force, mais pas l’énergie.', 'A ramp reduces the force, but not the energy.'], ['Longue : 392 ÷ 560 = 70 %. Courte : 392 ÷ 468 = 84 %.', 'Long: 392 ÷ 560 = 70%. Short: 392 ÷ 468 = 84%.']],
      predis: { avant: 2, vu: [2, 'w560'], q: ['Quelle rampe demande le plus d’énergie?', 'Which ramp takes the most energy?'], choix: [['la rampe de 2 m', 'the 2 m ramp'], ['la rampe de 4 m', 'the 4 m ramp'], ['les deux, autant l’une que l’autre', 'both take the same energy']], bon: 1 },
      question: { q: ['Sans aucun frottement, combien d’énergie faudrait-il sur la rampe de 4 m?', 'Without any friction, how much energy would the 4 m ramp take?'], choix: [['560 J', '560 J'], ['196 J', '196 J'], ['392 J', '392 J']], bon: 2, oui: ['Oui! Toute l’énergie serait utile : le rendement serait de 100 %.', 'Yes! All the energy would be useful: the efficiency would be 100%.'], non: [['Pas tout à fait. 560 J, c’est avec le frottement.', 'Not quite. 560 J is with friction.'], ['Pas tout à fait. La force serait plus petite, mais le chemin est plus long. Il faut toujours monter la caisse de 1 m.', 'Not quite. The force would be smaller, but the path is longer. The crate still has to go up 1 m.'], 0] } },
    { id: 5, titre: ['Le rebond d’une balle', 'The bounce of a ball'], tag: ['le rebond', 'the bounce'], phrases: [
      ['On {lache}lâche une balle de tennis à 1 mètre du sol. Elle remonte à {h55}55 centimètres : elle a gardé [u:55 pour cent] de son énergie.', 'We {lache}drop a tennis ball from 1 metre above the floor. It comes back up to {h55}55 centimetres: it has kept [u:55 percent] of its energy.'],
      ['Le {reste}reste a [t:{chauffe}chauffé] un peu la balle et le sol, et a fait du {bruit}bruit.', 'The {reste}rest [t:{chauffe}warmed] the ball and the floor a little, and made some {bruit}noise.'],
      ['Au {squash}squash, on frappe la balle encore et {encore}encore. Elle devient de plus en plus [t:{chaude}chaude].', 'In {squash}squash, players hit the ball again and {encore}again. It gets [t:{chaude}hotter] and hotter.'],
      ['{froide}Froide, elle rebondit très peu. À {d45}45 degrés Celsius, elle rebondit environ {deux}deux fois plus haut.', 'When it is {froide}cold, it hardly bounces. At {d45}45 degrees Celsius, it bounces about {deux}twice as high.']
    ],
      ligne: [['Rendement d’un rebond = hauteur après ÷ hauteur avant', 'Efficiency of a bounce = height after ÷ height before'], ['L’énergie potentielle est proportionnelle à la hauteur.', 'Potential energy is proportional to height.']],
      predis: { avant: 3, vu: [3, 'deux'], q: ['Une fois chaude, comment la balle de squash rebondit-elle?', 'Once it is warm, how does the squash ball bounce?'], choix: [['moins haut', 'not as high'], ['de la même façon', 'the same way'], ['plus haut', 'higher']], bon: 2 },
      question: { q: ['Une balle garde 50 % de son énergie à chaque rebond. On la lâche de 80 cm. À quelle hauteur monte-t-elle après deux rebonds?', 'A ball keeps 50% of its energy at each bounce. It is dropped from 80 cm. How high does it go after two bounces?'], choix: [['40 cm', '40 cm'], ['20 cm', '20 cm'], ['0 cm', '0 cm']], bon: 1, oui: ['Oui! 80, puis 40, puis 20 cm.', 'Yes! 80, then 40, then 20 cm.'], non: [['Pas tout à fait. 40 cm, c’est après un seul rebond.', 'Not quite. 40 cm is after only one bounce.'], 0, ['Pas tout à fait. À chaque rebond, elle garde la moitié de ce qui reste.', 'Not quite. At each bounce, it keeps half of what is left.']] } },
    { id: 6, titre: ['Jamais plus de 100 %', 'Never more than 100%'], tag: ['la limite', 'the limit'], phrases: [
      ['Une auto à {essence}essence utilise environ {r25}25 pour cent de son énergie pour avancer. Une auto électrique, environ {r90}90 pour cent.', 'A {essence}gasoline car uses about {r25}25 percent of its energy to move forward. An electric car, about {r90}90 percent.'],
      ['Une {plinthe}plinthe électrique atteint {cent}100 pour cent, car on veut justement de l’énergie [t:thermique].', 'An electric {plinthe}baseboard heater reaches {cent}100 percent, because [t:thermal] energy is exactly what we want.'],
      ['Mais aucune machine ne {depasse}dépasse 100 pour cent : il faudrait {creer}créer de l’énergie.', 'But no machine goes {depasse}over 100 percent: it would have to {creer}create energy.'],
      ['Cette {roue}roue devait tourner toute seule, sans fin. Le [t:{frott}frottement] lui prend un peu d’énergie à chaque tour, et elle s’{arret}arrête.', 'This {roue}wheel was supposed to turn by itself, forever. [t:{frott}Friction] takes a little energy at each turn, and it {arret}stops.']
    ],
      ligne: [['Le rendement est toujours entre 0 % et 100 %.', 'Efficiency is always between 0% and 100%.'], ['Aucune machine ne donne plus d’énergie qu’elle n’en reçoit.', 'No machine gives more energy than it receives.']],
      question: { q: ['Une publicité vend une génératrice qui reçoit 100 J et en donne 150. Qu’en penses-tu?', 'An ad sells a generator that receives 100 J and gives 150. What do you think?'], choix: [['c’est impossible', 'it is impossible'], ['c’est possible sans frottement', 'it is possible without friction'], ['c’est possible avec un très bon moteur', 'it is possible with a very good motor']], bon: 0, oui: ['Oui! Les 50 J de plus ne viennent de nulle part.', 'Yes! The 50 extra joules come from nowhere.'], non: [0, ['Pas tout à fait. Sans frottement, on atteindrait 100 J, pas plus.', 'Not quite. Without friction, it would reach 100 J, no more.'], ['Pas tout à fait. Même le meilleur moteur ne crée pas d’énergie.', 'Not quite. Even the best motor does not create energy.']] } },
    { id: 'bilan', titre: ['Bilan', 'Summary'], phrases: [
      ['Une machine change l’énergie [e:{fournie}fournie] en énergie [u:{utile}utile] et en énergie [t:{therm}thermique].', 'A machine turns the energy [e:{fournie}input] into [u:{utile}useful] energy and [t:{therm}thermal] energy.'],
      ['Le {rend}rendement, c’est la part utile, en {pour}pourcentage.', '{rend}Efficiency is the useful part, as a {pour}percentage.'],
      ['Avec moins de [t:{frott}frottement], il {monte}augmente. Mais il ne dépasse {jamais}jamais 100 pour cent.', 'With less [t:{frott}friction], it {monte}increases. But it {jamais}never goes over 100 percent.']
    ] }
  ],
  buts: [
    ['Distinguer l’énergie fournie, l’énergie utile et l’énergie perdue d’une machine.', 'Tell apart the energy input, the useful energy and the wasted energy of a machine.', 1],
    ['Calculer un rendement en pourcentage.', 'Calculate an efficiency as a percentage.', 2],
    ['Mesurer le rendement d’une transformation d’énergie au labo.', 'Measure the efficiency of an energy transformation in the lab.', 3],
    ['Expliquer pourquoi une rampe réduit la force, mais pas l’énergie.', 'Explain why a ramp reduces the force, but not the energy.', 4],
    ['Expliquer le lien entre le rendement et l’énergie thermique d’une balle.', 'Explain the link between efficiency and the thermal energy of a ball.', 5],
    ['Expliquer pourquoi un rendement ne dépasse jamais 100 %.', 'Explain why an efficiency never goes over 100%.', 6]
  ],
  comprendre: [
    { id: 'methode', titre: ['Trouver un rendement en trois étapes', 'Finding an efficiency in three steps'], html: [`<ol><li>Quelle énergie la machine reçoit-elle? C’est l’énergie fournie : un travail, de l’électricité, un carburant, de l’énergie cinétique.</li><li>Quelle énergie voulait-on obtenir? C’est l’énergie utile.</li><li>Divise l’énergie utile par l’énergie fournie, puis multiplie par 100.</li></ol>
<p>Exemple : un pendule de 0,20 kg part 0,25 m plus haut que son point le plus bas. En bas, il frappe un chariot de 0,50 kg, qui part à 1,1 m/s.</p>
<ul><li>Énergie fournie par le pendule : E~g~ = 0,20 × 9,8 × 0,25 = 0,49 J.</li><li>Énergie utile, celle du chariot : E~c~ = ½ × 0,50 × 1,1² = 0,30 J.</li><li>Rendement : 0,30 ÷ 0,49 = 0,61, donc environ 61 %.</li></ul>
<p>Le reste n’a pas disparu. Le pendule a gardé un peu de mouvement, et le choc a chauffé les deux objets.</p>`,
      `<ol><li>What energy does the machine receive? This is the energy input: work, electricity, a fuel, kinetic energy.</li><li>What energy did we want to get? This is the useful energy.</li><li>Divide the useful energy by the energy input, then multiply by 100.</li></ol>
<p>Example: a 0.20 kg pendulum starts 0.25 m higher than its lowest point. At the bottom, it hits a 0.50 kg cart, which moves off at 1.1 m/s.</p>
<ul><li>Energy supplied by the pendulum: E~g~ = 0.20 × 9.8 × 0.25 = 0.49 J.</li><li>Useful energy, that of the cart: E~k~ = ½ × 0.50 × 1.1² = 0.30 J.</li><li>Efficiency: 0.30 ÷ 0.49 = 0.61, so about 61%.</li></ul>
<p>The rest did not disappear. The pendulum kept a little of its motion, and the collision warmed both objects.</p>`] },
    { id: 'tableau', titre: ['Quelques rendements', 'Some efficiencies'], html: [`<div class="defile"><table><tr><th>machine</th><th>énergie utile</th><th>rendement</th></tr>
<tr><td>ancienne ampoule</td><td>lumière</td><td>5 %</td></tr>
<tr><td>jambes d’un cycliste</td><td>mouvement des pédales</td><td>20 %</td></tr>
<tr><td>auto à essence</td><td>mouvement des roues</td><td>25 %</td></tr>
<tr><td>ampoule DEL</td><td>lumière</td><td>33 %</td></tr>
<tr><td>auto électrique</td><td>mouvement des roues</td><td>90 %</td></tr>
<tr><td>chaîne de vélo</td><td>mouvement de la roue</td><td>jusqu’à 98 %</td></tr>
<tr><td>plinthe électrique</td><td>énergie thermique</td><td>100 %</td></tr></table></div>
<p>Ces nombres sont arrondis. Ils changent avec le modèle et avec la façon de s’en servir : une auto à essence fait mieux sur l’autoroute qu’en ville.</p>`,
      `<div class="defile"><table><tr><th>machine</th><th>useful energy</th><th>efficiency</th></tr>
<tr><td>old light bulb</td><td>light</td><td>5%</td></tr>
<tr><td>legs of a cyclist</td><td>motion of the pedals</td><td>20%</td></tr>
<tr><td>gasoline car</td><td>motion of the wheels</td><td>25%</td></tr>
<tr><td>LED bulb</td><td>light</td><td>33%</td></tr>
<tr><td>electric car</td><td>motion of the wheels</td><td>90%</td></tr>
<tr><td>bicycle chain</td><td>motion of the wheel</td><td>up to 98%</td></tr>
<tr><td>baseboard heater</td><td>thermal energy</td><td>100%</td></tr></table></div>
<p>These numbers are rounded. They change with the model and with the way it is used: a gasoline car does better on the highway than in the city.</p>`] },
    { id: 'suite', titre: ['Plusieurs machines de suite', 'Several machines in a row'], html: [`<p>Souvent, une machine en fait marcher une autre. Leurs rendements se multiplient.</p>
<p>Exemple : un moteur électrique de rendement 80 % fait tourner une pompe de rendement 60 %.</p>
<ul><li>Le moteur reçoit 1\u202f000 J et donne 800 J à la pompe.</li><li>La pompe reçoit 800 J et donne 0,60 × 800 = 480 J à l’eau.</li><li>Le rendement total est de 480 ÷ 1\u202f000 = 48 %. C’est bien 0,80 × 0,60.</li></ul>
<p>Le rendement total est donc plus petit que celui de la moins bonne machine.</p>`,
      `<p>Often, one machine drives another. Their efficiencies multiply.</p>
<p>Example: an electric motor with an efficiency of 80% drives a pump with an efficiency of 60%.</p>
<ul><li>The motor receives 1,000 J and gives 800 J to the pump.</li><li>The pump receives 800 J and gives 0.60 × 800 = 480 J to the water.</li><li>The total efficiency is 480 ÷ 1,000 = 48%. This is indeed 0.80 × 0.60.</li></ul>
<p>So the total efficiency is lower than that of the less efficient machine.</p>`] }
  ],
  exercices: [
    { type: 'perso', id: 'labo', titre: ['Le chariot sur la rampe', 'The cart on the ramp'], texte: ['Lance le chariot de 0,50 kg. Le capteur donne sa vitesse au départ et la règle, la hauteur atteinte. À toi de calculer le rendement. Ensuite, change un seul réglage à la fois : lequel change le rendement?', 'Launch the 0.50 kg cart. The sensor gives its speed at the start and the ruler gives the height reached. Your job is to calculate the efficiency. Then change one setting at a time: which one changes the efficiency?'] },
    { type: 'perso', id: 'rampe', titre: ['Quelle rampe pour le camion?', 'Which ramp for the truck?'], texte: ['La caisse doit monter de 1,0 m. Choisis la longueur de la rampe, puis pousse. Fais plusieurs essais : que deviennent la force et l’énergie fournie quand la rampe s’allonge?', 'The crate has to go up 1.0 m. Choose the length of the ramp, then push. Make several trials: what happens to the force and to the energy input when the ramp gets longer?'] },
    { type: 'nommer', titre: ['Où va l’énergie de l’essence?', 'Where does the energy of gasoline go?'], texte: ['La largeur de chaque bande montre la quantité d’énergie. Quel nom va à chaque endroit?', 'The width of each band shows the amount of energy. Which name goes with each place?'], image: 'auto', points: [
      [-6.6, .3, ['énergie fournie', 'energy input'], ['Pour 100 J, c’est toute l’énergie chimique de l’essence.', 'For 100 J, it is all the chemical energy of the gasoline.']],
      [-2.2, .3, ['le moteur', 'the engine'], ['C’est ici que l’essence brûle.', 'This is where the gasoline burns.']],
      [2.6, -2.2, ['énergie thermique du moteur', 'thermal energy from the engine'], ['Environ 70 J partent dans le radiateur et par le tuyau d’échappement.', 'About 70 J leave through the radiator and the tailpipe.']],
      [4.2, .55, ['frottement dans la transmission', 'friction in the transmission'], ['Les engrenages et les axes chauffent aussi : environ 5 J.', 'The gears and the axles get warm too: about 5 J.']],
      [6.6, 2.3, ['énergie utile', 'useful energy'], ['Environ 25 J font tourner les roues. Le rendement est de 25 %.', 'About 25 J turn the wheels. The efficiency is 25%.']]] },
    { type: 'calcul', titre: ['Calcule', 'Calculate'], texte: ['Prends g = 9,8 N/kg.', 'Use g = 9.8 N/kg.'], items: [
      { q: ['Un moteur reçoit 250 J et fait un travail utile de 200 J. Quel est son rendement?', 'A motor receives 250 J and does 200 J of useful work. What is its efficiency?'], rep: 80, tol: .01, unite: ['%', '%'], explique: ['200 ÷ 250 = 0,80, donc 80 %.', '200 ÷ 250 = 0.80, so 80%.'] },
      { q: ['Une grue a un rendement de 60 %. Elle reçoit 50 kJ. Quelle est l’énergie utile?', 'A crane has an efficiency of 60%. It receives 50 kJ. What is the useful energy?'], rep: 30, tol: .01, unite: ['kJ', 'kJ'], explique: ['0,60 × 50 = 30 kJ.', '0.60 × 50 = 30 kJ.'] },
      { q: ['Un treuil électrique soulève une caisse de 20 kg à 3,0 m. Il reçoit 840 J. Quel est son rendement?', 'An electric winch lifts a 20 kg crate to 3.0 m. It receives 840 J. What is its efficiency?'], rep: 70, tol: .015, unite: ['%', '%'], explique: ['Énergie utile : 20 × 9,8 × 3,0 = 588 J. Rendement : 588 ÷ 840 = 70 %.', 'Useful energy: 20 × 9.8 × 3.0 = 588 J. Efficiency: 588 ÷ 840 = 70%.'] },
      { q: ['On pousse une caisse de 30 kg avec une force de 110 N, sur une rampe de 5,0 m. Elle monte de 1,5 m. Quel est le rendement?', 'We push a 30 kg crate with a force of 110 N along a 5.0 m ramp. It rises 1.5 m. What is the efficiency?'], rep: 80.2, tol: .015, unite: ['%', '%'], explique: ['Énergie fournie : 110 × 5,0 = 550 J. Énergie utile : 30 × 9,8 × 1,5 = 441 J. Rendement : 441 ÷ 550 = 80 %.', 'Energy input: 110 × 5.0 = 550 J. Useful energy: 30 × 9.8 × 1.5 = 441 J. Efficiency: 441 ÷ 550 = 80%.'] },
      { q: ['Une balle garde 64 % de son énergie à chaque rebond. On la lâche de 1,50 m. À quelle hauteur monte-t-elle après deux rebonds?', 'A ball keeps 64% of its energy at each bounce. It is dropped from 1.50 m. How high does it go after two bounces?'], rep: .614, tol: .02, unite: ['m', 'm'], explique: ['1,50 × 0,64 = 0,96 m, puis 0,96 × 0,64 = 0,61 m.', '1.50 × 0.64 = 0.96 m, then 0.96 × 0.64 = 0.61 m.'] }] },
    { type: 'trier', titre: ['Utile ou perdue?', 'Useful or wasted?'], texte: ['Pense à ce qu’on attend de la machine.', 'Think about what we expect from the machine.'], boites: [['énergie utile', 'useful energy'], ['énergie perdue', 'wasted energy']], items: [
      [['l’énergie thermique d’un ordinateur', 'the thermal energy of a computer'], 1, ['On veut qu’il calcule. Un ventilateur chasse cette énergie.', 'We want it to compute. A fan blows this energy away.']],
      [['l’énergie thermique d’un grille-pain', 'the thermal energy of a toaster'], 0, ['C’est elle qui grille le pain.', 'It is what toasts the bread.']],
      [['la lumière d’un écran', 'the light of a screen'], 0, ['Un écran sert à voir une image.', 'A screen is there to show a picture.']],
      [['le bruit d’une perceuse', 'the noise of a drill'], 1, ['On veut seulement que la mèche tourne.', 'We only want the bit to turn.']],
      [['le son d’un haut-parleur', 'the sound of a speaker'], 0, ['Il est fait pour cela.', 'That is what it is made for.']],
      [['l’énergie thermique des pneus d’une auto', 'the thermal energy of the tires of a car'], 1, ['On veut que l’auto avance, pas que les pneus chauffent.', 'We want the car to move, not the tires to get warm.']],
      [['le mouvement de l’air devant un ventilateur', 'the motion of the air in front of a fan'], 0, ['C’est cet air qui te rafraîchit.', 'This air is what cools you.']]] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], texte: ['Décide, puis lis l’explication.', 'Decide, then read the explanation.'], items: [
      [['L’énergie perdue par une machine a disparu.', 'The energy wasted by a machine has disappeared.'], false, ['Elle s’est éparpillée, surtout sous forme thermique.', 'It has spread out, mostly as thermal energy.']],
      [['Une balle qui remonte à 64 % de sa hauteur a gardé 64 % de son énergie.', 'A ball that comes back up to 64% of its height has kept 64% of its energy.'], true, ['L’énergie potentielle est proportionnelle à la hauteur.', 'Potential energy is proportional to height.']],
      [['Si on pousse moins fort, on fournit toujours moins d’énergie.', 'If we push less hard, we always supply less energy.'], false, ['Sur une longue rampe, la force est plus petite, mais elle agit sur un plus long chemin.', 'On a long ramp, the force is smaller, but it acts over a longer path.']],
      [['Sans aucun frottement, une machine pourrait dépasser 100 %.', 'Without any friction, a machine could go over 100%.'], false, ['Elle atteindrait 100 %, pas plus.', 'It would reach 100%, no more.']],
      [['Le rendement d’une plinthe électrique est de 100 %.', 'The efficiency of a baseboard heater is 100%.'], true, ['L’énergie thermique est justement l’énergie utile.', 'Thermal energy is exactly the useful energy.']]] },
    { type: 'ecrit', titre: ['Explique avec tes mots', 'Explain in your own words'], texte: ['Écris ta réponse, puis compare-la.', 'Write your answer, then compare it.'], items: [
      [['Avant un match de squash, les joueurs frappent la balle pendant quelques minutes. Pourquoi?', 'Before a squash match, the players hit the ball for a few minutes. Why?'],
        ['À chaque choc, une partie de l’énergie de la balle devient thermique : la balle se réchauffe. Une balle chaude rend une plus grande part de l’énergie reçue, donc elle rebondit mieux.', 'At each hit, part of the energy of the ball becomes thermal: the ball warms up. A warm ball gives back a larger part of the energy it receives, so it bounces better.']],
      [['En hiver, dans une maison chauffée, l’énergie thermique d’une ancienne ampoule est-elle vraiment perdue?', 'In winter, in a heated house, is the thermal energy of an old bulb really wasted?'],
        ['Pas complètement, car elle réchauffe un peu la pièce. L’énergie utile dépend de ce qu’on veut. Mais en été, c’est de l’énergie perdue, et une lampe au plafond chauffe surtout le plafond.', 'Not completely, because it warms the room a little. The useful energy depends on what we want. But in summer this energy is wasted, and a ceiling lamp mostly warms the ceiling.']],
      [['Comment peux-tu augmenter le rendement d’un vélo? Donne deux idées.', 'How can you increase the efficiency of a bicycle? Give two ideas.'],
        ['On réduit ce qui prend de l’énergie. Par exemple, des pneus bien gonflés se déforment moins, une chaîne propre frotte moins, et un corps penché pousse moins d’air.', 'You reduce what takes energy away. For example, well-inflated tires bend less, a clean chain rubs less, and a rider who leans forward pushes less air.']]] }
  ],
  quiz: [
    { q: ['Un moteur reçoit 500 J et fait un travail utile de 400 J. Son rendement est de…', 'A motor receives 500 J and does 400 J of useful work. Its efficiency is…'], choix: [['20 %', '20%'], ['80 %', '80%'], ['125 %', '125%']], bon: 1, oui: ['Oui. 400 ÷ 500 = 0,80.', 'Yes. 400 ÷ 500 = 0.80.'], non: ['On divise l’énergie utile par l’énergie fournie : 400 ÷ 500 = 80 %.', 'Divide the useful energy by the energy input: 400 ÷ 500 = 80%.'], voir: 2 },
    { q: ['Dans une ampoule, quelle est l’énergie utile?', 'In a light bulb, what is the useful energy?'], choix: [['la lumière', 'the light'], ['l’énergie thermique', 'the thermal energy'], ['l’électricité', 'the electricity']], bon: 0, oui: ['Oui. On allume une ampoule pour voir.', 'Yes. We turn on a bulb to see.'], non: ['L’énergie utile est celle qu’on veut obtenir : ici, la lumière.', 'The useful energy is the one we want to get: here, light.'], voir: 1 },
    { q: ['Une machine a un rendement de 30 %. Que deviennent les 70 % qui restent?', 'A machine has an efficiency of 30%. What happens to the other 70%?'], choix: [['ils disparaissent', 'it disappears'], ['ils deviennent surtout thermiques', 'it becomes mostly thermal'], ['ils retournent à la source', 'it goes back to the source']], bon: 1, oui: ['Oui. La machine et l’air se réchauffent.', 'Yes. The machine and the air warm up.'], non: ['L’énergie ne disparaît pas. Elle devient surtout de l’énergie thermique.', 'Energy does not disappear. It mostly becomes thermal energy.'], voir: 1 },
    { q: ['Un chariot part avec 2,0 J d’énergie cinétique et gagne 1,5 J d’énergie potentielle. Quel est le rendement?', 'A cart starts with 2.0 J of kinetic energy and gains 1.5 J of potential energy. What is the efficiency?'], choix: [['50 %', '50%'], ['133 %', '133%'], ['75 %', '75%']], bon: 2, oui: ['Oui. 1,5 ÷ 2,0 = 0,75.', 'Yes. 1.5 ÷ 2.0 = 0.75.'], non: ['L’énergie potentielle est l’énergie utile : 1,5 ÷ 2,0 = 75 %.', 'The potential energy is the useful energy: 1.5 ÷ 2.0 = 75%.'], voir: 3 },
    { q: ['Avec du frottement, une rampe plus longue, pour la même hauteur, demande…', 'With friction, a longer ramp to the same height takes…'], choix: [['moins de force et moins d’énergie', 'less force and less energy'], ['plus de force et plus d’énergie', 'more force and more energy'], ['moins de force, mais plus d’énergie', 'less force, but more energy']], bon: 2, oui: ['Oui. Le chemin est plus long, donc le frottement prend plus d’énergie.', 'Yes. The path is longer, so friction takes more energy.'], non: ['La force diminue, mais elle agit sur un plus long chemin, et le frottement prend plus d’énergie.', 'The force decreases, but it acts over a longer path, and friction takes more energy.'], voir: 4 },
    { q: ['Une balle lâchée de 2,0 m remonte à 1,2 m. Quelle part de son énergie a-t-elle gardée?', 'A ball dropped from 2.0 m comes back up to 1.2 m. What part of its energy did it keep?'], choix: [['60 %', '60%'], ['40 %', '40%'], ['80 %', '80%']], bon: 0, oui: ['Oui. 1,2 ÷ 2,0 = 0,60.', 'Yes. 1.2 ÷ 2.0 = 0.60.'], non: ['On compare les hauteurs : 1,2 ÷ 2,0 = 60 %. Les 40 % qui restent sont surtout devenus thermiques.', 'Compare the heights: 1.2 ÷ 2.0 = 60%. The other 40% mostly became thermal.'], voir: 5 },
    { q: ['Après dix minutes de jeu, une balle de squash rebondit mieux. Pourquoi?', 'After ten minutes of play, a squash ball bounces better. Why?'], choix: [['elle est plus légère', 'it is lighter'], ['elle s’est réchauffée', 'it has warmed up'], ['elle s’est usée', 'it has worn down']], bon: 1, oui: ['Oui. Chaque choc change un peu d’énergie en énergie thermique.', 'Yes. Each hit turns a little energy into thermal energy.'], non: ['Sa masse ne change pas. À chaque choc, elle se réchauffe, et une balle chaude rebondit mieux.', 'Its mass does not change. Each hit warms it, and a warm ball bounces better.'], voir: 5 },
    { q: ['Quel rendement est impossible?', 'Which efficiency is impossible?'], choix: [['5 %', '5%'], ['99 %', '99%'], ['120 %', '120%']], bon: 2, oui: ['Oui. Il faudrait créer de l’énergie.', 'Yes. Energy would have to be created.'], non: ['Une machine ne donne jamais plus d’énergie qu’elle n’en reçoit : 100 % est la limite.', 'A machine never gives more energy than it receives: 100% is the limit.'], voir: 6 }
  ],
  loin: [
    { id: 'perpetuel', titre: ['Les machines qui ne devaient jamais s’arrêter', 'The machines that were never supposed to stop'], html: [`<p>Vers 1150, le mathématicien indien Bhāskara a décrit une roue aux rayons en partie remplis de mercure. Le métal liquide devait toujours couler du bon côté et faire tourner la roue sans fin. Au 13<sup>e</sup> siècle, l’architecte français Villard de Honnecourt a dessiné une roue du même genre, avec des maillets.</p>
<p>Aucune n’a marché. Quand la roue tourne, ce qui la pousse d’un côté la freine de l’autre, et le frottement finit par l’arrêter. En 1775, l’Académie des sciences de Paris a annoncé qu’elle n’examinerait plus ces projets. Aujourd’hui, le bureau américain des brevets ne demande presque jamais de voir un modèle qui marche, sauf pour une machine à mouvement perpétuel.</p>`,
      `<p>Around 1150, the Indian mathematician Bhāskara described a wheel whose spokes were partly filled with mercury. The liquid metal was supposed to keep flowing to the right side and turn the wheel forever. In the 13th century, the French architect Villard de Honnecourt drew a similar wheel, with mallets.</p>
<p>None of them worked. When the wheel turns, what pushes it on one side slows it down on the other, and friction stops it in the end. In 1775, the Academy of Sciences in Paris announced that it would no longer look at such projects. Today, the American patent office almost never asks to see a working model, except for a perpetual motion machine.</p>`] },
    { id: 'reglements', titre: ['Le rebond est écrit dans les règlements', 'The bounce is written in the rules'], html: [`<p>Les fédérations sportives fixent le rendement des balles, sans utiliser ce mot. Elles disent de quelle hauteur on lâche la balle et jusqu’où elle doit remonter.</p>
<div class="defile"><table><tr><th>balle</th><th>hauteurs</th><th>rendement</th></tr>
<tr><td>basketball</td><td>180 cm, puis 103,5 à 108,5 cm</td><td>58 à 60 %</td></tr>
<tr><td>tennis</td><td>254 cm, puis 135 à 147 cm</td><td>53 à 58 %</td></tr>
<tr><td>squash, à 45 °C</td><td>254 cm, puis 64 à 76 cm</td><td>25 à 30 %</td></tr>
<tr><td>squash, à 23 °C</td><td>254 cm, puis au moins 30 cm</td><td>12 % ou plus</td></tr></table></div>
<p>Un ballon trop vif ou trop mou changerait tout le jeu. Essaie chez toi : un mur, un ruban à mesurer et un téléphone qui filme au ralenti suffisent.</p>`,
      `<p>Sports federations set the efficiency of the balls, without using that word. They say from what height the ball is dropped and how high it must come back.</p>
<div class="defile"><table><tr><th>ball</th><th>heights</th><th>efficiency</th></tr>
<tr><td>basketball</td><td>180 cm, then 103.5 to 108.5 cm</td><td>58 to 60%</td></tr>
<tr><td>tennis</td><td>254 cm, then 135 to 147 cm</td><td>53 to 58%</td></tr>
<tr><td>squash, at 45 °C</td><td>254 cm, then 64 to 76 cm</td><td>25 to 30%</td></tr>
<tr><td>squash, at 23 °C</td><td>254 cm, then at least 30 cm</td><td>12% or more</td></tr></table></div>
<p>A ball that is too lively or too dead would change the whole game. Try it at home: all you need is a wall, a measuring tape and a phone that films in slow motion.</p>`] },
    { id: 'chaine', titre: ['Une chaîne de vélo sous une caméra thermique', 'A bicycle chain under a thermal camera'], html: [`<p>En 1999, une équipe de l’Université Johns Hopkins, aux États-Unis, a mesuré le rendement d’une chaîne de vélo. Une caméra infrarouge montrait les endroits qui chauffent, donc ceux où l’énergie se perd.</p>
<p>Le meilleur essai a donné 98,6 %, et le pire, 81 %. De grands pignons font mieux que des petits, car les maillons y plient moins. Une surprise : au labo, l’huile ne changeait presque rien. Dehors, elle sert surtout à garder la poussière hors de la chaîne.</p>`,
      `<p>In 1999, a team at Johns Hopkins University, in the United States, measured the efficiency of a bicycle chain. An infrared camera showed the places that get warm, so the places where energy is lost.</p>
<p>The best test gave 98.6%, and the worst, 81%. Large sprockets do better than small ones, because the links bend less. One surprise: in the lab, oil made almost no difference. Outdoors, it is mostly there to keep dust out of the chain.</p>`] },
    { id: 'energuide', titre: ['L’étiquette ÉnerGuide', 'The EnerGuide label'], html: [`<p>Au Canada, un réfrigérateur ou une laveuse neuve porte une étiquette ÉnerGuide. Le grand nombre est l’énergie électrique que l’appareil utilise en une année, en kilowattheures. Plus il est petit, mieux c’est.</p>
<p>Sous ce nombre, une flèche est placée sur une échelle. Elle compare l’appareil aux autres du même type et de la même taille. Vers la gauche, il fait partie des meilleurs. Avant de comparer deux étiquettes, vérifie que le type et la capacité sont les mêmes.</p>`,
      `<p>In Canada, a new refrigerator or washing machine carries an EnerGuide label. The large number is the electrical energy that the appliance uses in one year, in kilowatt-hours. The smaller it is, the better.</p>
<p>Under this number, an arrow stands on a scale. It compares the appliance with others of the same type and size. Toward the left, it is one of the best. Before you compare two labels, check that the type and the capacity are the same.</p>`] }
  ],
  sources: [
    [['Wikipédia : l’ampoule à incandescence (en anglais)', 'Wikipedia: incandescent light bulb'], 'https://en.wikipedia.org/wiki/Incandescent_light_bulb'],
    [['ENERGY STAR : les ampoules DEL (en anglais)', 'ENERGY STAR: LED lighting'], 'https://www.energystar.gov/products/learn-about-led-lighting'],
    [['Département de l’Énergie des États-Unis : autos électriques et à essence (en anglais)', 'U.S. Department of Energy: electric and gasoline vehicles'], 'https://www.energy.gov/cmei/vehicles/articles/fotw-1360-sept-16-2024-typical-ev-87-91-efficient-compared-30-conventional'],
    [['fueleconomy.gov : où va l’énergie de l’essence (en anglais)', 'fueleconomy.gov: where the energy goes'], 'https://fueleconomy.gov/Feg/atv.shtml'],
    [['Département de l’Énergie des États-Unis : le chauffage électrique (en anglais)', 'U.S. Department of Energy: electric resistance heating'], 'https://www.energy.gov/energysaver/electric-resistance-heating'],
    [['Le rendement des muscles d’un cycliste (en anglais)', 'The efficiency of the muscles of a cyclist'], 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6557926'],
    [['Fédération mondiale de squash : la balle (en anglais)', 'World Squash Federation: the ball'], 'https://www.klubben.no/media/multicase/documents/wsf_ball-specifications.pdf'],
    [['Wikipédia : la balle de tennis (en anglais)', 'Wikipedia: tennis ball'], 'https://en.wikipedia.org/wiki/Tennis_ball'],
    [['FIBA : le ballon de basketball (en anglais)', 'FIBA: basketball equipment'], 'https://assets.fiba.basketball/image/upload/documents-corporate-fiba-official-rules-2026-equipment-v1-0.pdf'],
    [['Wikipédia : le mouvement perpétuel (en anglais)', 'Wikipedia: history of perpetual motion machines'], 'https://en.wikipedia.org/wiki/History_of_perpetual_motion_machines'],
    [['Science Daily : la chaîne de vélo (en anglais)', 'Science Daily: the bicycle chain'], 'https://www.sciencedaily.com/releases/1999/08/990819180058.htm'],
    [['Ressources naturelles Canada : lire l’étiquette ÉnerGuide', 'Natural Resources Canada: reading the EnerGuide label'], 'https://ressources-naturelles.canada.ca/efficacite-energetique/efficacite-energetique-produits/energuide/lire-etiquette-energuide']
  ],
  dire: { fr: {}, en: {} }
};
