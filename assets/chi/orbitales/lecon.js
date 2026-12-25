const LECON = {
  volet: 'C', rang: 30, outils: 'structure',
  titre: ['Les orbitales s, p, d et f', 'The s, p, d and f orbitals'], court: ['Orbitales', 'Orbitals'],
  intro: ['On ne peut pas suivre un électron. On peut dire où il a des chances d’être, et cette zone a une forme.', 'We cannot follow an electron. We can say where it is likely to be, and this region has a shape.'],
  codes: 'C1.2, C1.3, C2.6',
  vignette: [5, 1, 'trois'],
  couleurs: { s: '#b4540a', p: '#1f55e0', d: '#12884f', f: '#8a35b8' },
  blocs: [
    [['Une autre image', 'Another picture'], '#ffe6b8', [1, 2]],
    [['Des adresses', 'Addresses'], '#ddd2fb', [3]],
    [['Les formes', 'The shapes'], '#c6d4ff', [4, 5, 6]],
    [['Les places', 'The places'], '#c9efd9', [7]]
  ],
  scenes: [
    { id: 0, titre: ['Où est l’électron?', 'Where is the electron?'], phrases: [
      ['Bohr dessinait l’électron sur une {orbite}orbite, comme une planète.', 'Bohr drew the electron on an {orbite}orbit, like a planet.'],
      ['Mais un électron n’a pas de chemin. On peut seulement dire où il a des {chances}chances d’être.', 'But an electron has no path. We can only say where it is {chances}likely to be.']
    ] },
    { id: 1, titre: ['Une onde autour du noyau', 'A wave around the nucleus'], tag: ['onde', 'wave'], phrases: [
      ['En 1924, Louis de Broglie propose qu’un électron se comporte aussi comme une {onde}onde.', 'In 1924, Louis de Broglie proposes that an electron also behaves like a {onde}wave.'],
      ['Une corde de {guitare}guitare ne vibre que de certaines façons. Une onde autour du noyau aussi : c’est pour cela que les {niveaux}niveaux sont fixés.', 'A {guitare}guitar string vibrates only in certain ways. So does a wave around a nucleus: this is why the {niveaux}levels are fixed.'],
      ['En 1926, Erwin Schrödinger écrit l’{equation}équation de cette onde. Ses solutions décrivent l’électron.', 'In 1926, Erwin Schrödinger writes the {equation}equation of this wave. Its solutions describe the electron.']
    ],
      ligne: [['L’électron se comporte comme une onde.', 'The electron behaves like a wave.'], ['Seules certaines ondes sont possibles : voilà les niveaux.', 'Only certain waves are possible: these are the levels.']],
      question: { q: ['Pourquoi les énergies de l’électron sont-elles fixées?', 'Why are the energies of the electron fixed?'], choix: [['le noyau est trop lourd', 'the nucleus is too heavy'], ['seules certaines ondes tiennent autour du noyau', 'only certain waves fit around the nucleus'], ['l’électron tourne trop vite', 'the electron spins too fast']], bon: 1, oui: ['Oui! Comme les notes d’une corde de guitare.', 'Yes! Like the notes of a guitar string.'], non: [['Pas tout à fait. Pense à la corde de guitare.', 'Not quite. Think of the guitar string.'], 0, ['Pas tout à fait. L’électron ne tourne pas sur un cercle.', 'Not quite. The electron does not move on a circle.']] } },
    { id: 2, titre: ['Un nuage de probabilité', 'A cloud of probability'], tag: ['orbitale', 'orbital'], phrases: [
      ['Imaginons qu’on repère l’électron une {fois}fois, puis des {milliers}milliers de fois.', 'Imagine that we locate the electron {fois}once, then {milliers}thousands of times.'],
      ['Chaque point est un endroit où il pourrait être. Le nuage est {dense}dense près du noyau et s’efface plus loin.', 'Each dot is a place where it could be. The cloud is {dense}dense near the nucleus and fades farther away.'],
      ['Une [w:{orbitale}orbitale] est une région où l’on a 90 % de chances de trouver l’électron.', 'An [w:{orbitale}orbital] is a region where there is a 90% chance of finding the electron.'],
      ['Heisenberg l’a montré : on ne peut pas connaître à la fois sa {position}position et son {mouvement}mouvement.', 'Heisenberg showed it: we cannot know both its {position}position and its {mouvement}motion.']
    ],
      ligne: [['Une orbitale est une région, pas un trajet.', 'An orbital is a region, not a path.'], ['On parle de chances, pas de position exacte.', 'We talk about chances, not an exact position.']],
      predis: { avant: 1, vu: [1, 'dense'], q: ['Où y aura-t-il le plus de points?', 'Where will there be the most dots?'], choix: [['sur un cercle bien net', 'on a clear circle'], ['partout autant', 'the same everywhere'], ['près du noyau', 'near the nucleus']], bon: 2 },
      question: { q: ['Qu’est-ce qu’une orbitale?', 'What is an orbital?'], choix: [['une région où l’électron a de fortes chances d’être', 'a region where the electron is very likely to be'], ['un cercle que l’électron suit', 'a circle that the electron follows'], ['un nuage de plusieurs électrons', 'a cloud of several electrons']], bon: 0, oui: ['Oui! Une région, et non un trajet.', 'Yes! A region, not a path.'], non: [0, ['Pas tout à fait. C’est l’orbite de Bohr.', 'Not quite. That is Bohr’s orbit.'], ['Pas tout à fait. Tous ces points viennent d’un seul électron.', 'Not quite. All these dots come from only one electron.']] } },
    { id: 3, titre: ['Les nombres quantiques', 'Quantum numbers'], tag: ['n, l, m~l~, m~s~', 'n, l, m~l~, m~s~'], phrases: [
      ['Chaque électron a une adresse, faite de quatre [w:{quatre}nombres quantiques].', 'Each electron has an address made of four [w:{quatre}quantum numbers].'],
      ['Le premier, {n}n, donne la couche, donc la taille. Le deuxième, {l}l, donne la {forme}forme : s, p, d ou f.', 'The first one, {n}n, gives the shell, so the size. The second one, {l}l, gives the {forme}shape: s, p, d or f.'],
      ['Le troisième donne l’{orientation}orientation dans l’espace. Le quatrième donne le {spin}spin de l’électron, vers le haut ou vers le bas.', 'The third one gives the {orientation}orientation in space. The fourth one gives the {spin}spin of the electron, up or down.'],
      ['Deux électrons d’un atome n’ont jamais la même adresse : c’est le [w:{pauli}principe de Pauli].', 'Two electrons of an atom never have the same address: this is the [w:{pauli}Pauli principle].']
    ],
      ligne: [['Quatre nombres décrivent chaque électron.', 'Four numbers describe each electron.'], ['Une orbitale contient au plus deux électrons, de spins opposés.', 'An orbital holds at most two electrons, with opposite spins.']],
      question: { q: ['Quel nombre quantique donne la forme de l’orbitale?', 'Which quantum number gives the shape of the orbital?'], choix: [['n', 'n'], ['l', 'l'], ['m~s~', 'm~s~']], bon: 1, oui: ['Oui! l = 0 pour s, 1 pour p, 2 pour d, 3 pour f.', 'Yes! l = 0 for s, 1 for p, 2 for d, 3 for f.'], non: [['Pas tout à fait. n donne la couche.', 'Not quite. n gives the shell.'], 0, ['Pas tout à fait. Celui-là décrit le spin.', 'Not quite. This one describes the spin.']] } },
    { id: 4, titre: ['Les orbitales s', 'The s orbitals'], tag: ['s : sphère', 's: sphere'], phrases: [
      ['Une orbitale [s:{s}s] est une {sphere}sphère. Chaque couche en a une seule.', 'An [s:{s}s] orbital is a {sphere}sphere. Each shell has only one.'],
      ['De {un}1s à {deux}2s, puis à {trois}3s, la sphère devient plus grande : l’électron est en moyenne plus loin du noyau.', 'From {un}1s to {deux}2s, then to {trois}3s, the sphere gets larger: on average, the electron is farther from the nucleus.'],
      ['Entre les zones denses se trouve un [w:{noeud}nœud] : un endroit où l’électron n’est jamais.', 'Between the dense zones there is a [w:{noeud}node]: a place where the electron never is.']
    ],
      ligne: [['Une sphère, une seule par couche.', 'A sphere, only one per shell.'], ['Plus n est grand, plus la sphère est grande.', 'The larger n is, the larger the sphere.']],
      question: { q: ['Quelle différence y a-t-il entre 1s et 3s?', 'What is the difference between 1s and 3s?'], choix: [['3s contient trois électrons', '3s holds three electrons'], ['3s a la forme d’un haltère', '3s is shaped like a dumbbell'], ['3s est plus grande', '3s is larger']], bon: 2, oui: ['Oui! La forme est la même, la taille change.', 'Yes! The shape is the same, the size changes.'], non: [['Pas tout à fait. Une orbitale contient au plus deux électrons.', 'Not quite. An orbital holds at most two electrons.'], ['Pas tout à fait. La lettre s dit la forme.', 'Not quite. The letter s tells the shape.'], 0] } },
    { id: 5, titre: ['Les orbitales p', 'The p orbitals'], tag: ['p : deux lobes', 'p: two lobes'], phrases: [
      ['Une orbitale [p:{p}p] a deux {lobes}lobes, un de chaque côté du noyau. L’électron n’est jamais sur le noyau.', 'A [p:{p}p] orbital has two {lobes}lobes, one on each side of the nucleus. The electron is never on the nucleus.'],
      ['Il y en a {trois}trois, à angle droit : p~x~, p~y~ et p~z~. Elles ont la même énergie.', 'There are {trois}three, at right angles: p~x~, p~y~ and p~z~. They have the same energy.'],
      ['Elles commencent à la {deuxieme}deuxième couche. Ces directions compteront beaucoup pour les liaisons.', 'They start at the {deuxieme}second shell. These directions will matter a lot for bonds.']
    ],
      ligne: [['Deux lobes, trois directions.', 'Two lobes, three directions.'], ['Les directions préparent la forme des molécules.', 'The directions set up the shape of molecules.']],
      question: { q: ['Combien d’électrons les trois orbitales 2p peuvent-elles contenir en tout?', 'How many electrons can the three 2p orbitals hold in total?'], choix: [['6', '6'], ['3', '3'], ['2', '2']], bon: 0, oui: ['Oui! Trois orbitales, deux électrons dans chacune.', 'Yes! Three orbitals, two electrons in each.'], non: [0, ['Pas tout à fait. Chaque orbitale accepte deux électrons.', 'Not quite. Each orbital accepts two electrons.'], ['Pas tout à fait. C’est le nombre pour une seule orbitale.', 'Not quite. That is the number for only one orbital.']] } },
    { id: 6, titre: ['Les orbitales d et f', 'The d and f orbitals'], tag: ['d et f', 'd and f'], phrases: [
      ['À partir de la troisième couche, il y a cinq orbitales [d:{d}d]. Quatre ont la forme d’un {trefle}trèfle.', 'From the third shell on, there are five [d:{d}d] orbitals. Four of them look like a {trefle}cloverleaf.'],
      ['La cinquième a deux lobes et un {anneau}anneau.', 'The fifth one has two lobes and a {anneau}ring.'],
      ['À partir de la quatrième couche, il y a sept orbitales [f:{f}f], encore plus {complexes}complexes.', 'From the fourth shell on, there are seven [f:{f}f] orbitals, which are even more {complexes}complex.']
    ],
      ligne: [['Cinq orbitales d, sept orbitales f.', 'Five d orbitals, seven f orbitals.'], ['Les métaux de transition utilisent les d.', 'Transition metals use the d orbitals.']],
      question: { q: ['Dans quelle couche trouve-t-on des orbitales d pour la première fois?', 'In which shell do d orbitals first appear?'], choix: [['la première', 'the first'], ['la deuxième', 'the second'], ['la troisième', 'the third']], bon: 2, oui: ['Oui! 3s, 3p et 3d.', 'Yes! 3s, 3p and 3d.'], non: [['Pas tout à fait. La première couche n’a que 1s.', 'Not quite. The first shell has only 1s.'], ['Pas tout à fait. La deuxième a 2s et 2p.', 'Not quite. The second has 2s and 2p.'], 0] } },
    { id: 7, titre: ['Compter les places', 'Counting the places'], tag: ['2n² électrons', '2n² electrons'], phrases: [
      ['Dessinons une {case}case par orbitale, et une flèche par électron.', 'Let’s draw one {case}box per orbital, and one arrow per electron.'],
      ['Les cases s, p, d et f sont au nombre de {un}1, {trois}3, {cinq}5 et {sept}7.', 'There are {un}1, {trois}3, {cinq}5 and {sept}7 boxes for s, p, d and f.'],
      ['Avec deux électrons par case, on obtient {deux}2, {six}6, {dix}10 et {quatorze}14 places.', 'With two electrons per box, we get {deux}2, {six}6, {dix}10 and {quatorze}14 places.'],
      ['La couche n peut donc contenir [w:{total}2n² électrons] : 2, 8, 18, puis 32.', 'So shell n can hold [w:{total}2n² electrons]: 2, 8, 18, then 32.']
    ],
      ligne: [['Une case, deux électrons de spins opposés.', 'One box, two electrons with opposite spins.'], ['Le tableau périodique a cette structure.', 'The periodic table has this structure.']],
      question: { q: ['Combien d’électrons la couche n = 3 peut-elle contenir?', 'How many electrons can shell n = 3 hold?'], choix: [['8', '8'], ['18', '18'], ['32', '32']], bon: 1, oui: ['Oui! 2 en 3s, 6 en 3p et 10 en 3d.', 'Yes! 2 in 3s, 6 in 3p and 10 in 3d.'], non: [['Pas tout à fait. Tu as oublié les orbitales 3d.', 'Not quite. You forgot the 3d orbitals.'], 0, ['Pas tout à fait. C’est le nombre pour n = 4.', 'Not quite. That is the number for n = 4.']] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['Une orbitale est une {region}région où l’électron a de fortes chances d’être.', 'An orbital is a {region}region where the electron is very likely to be.'],
      ['[s:{s}s] : une sphère. [p:{p}p] : trois fois deux lobes. [d:{d}d] : cinq, et [f:{f}f] : sept. Chacune contient deux électrons.', '[s:{s}s]: one sphere. [p:{p}p]: three times two lobes. [d:{d}d]: five, and [f:{f}f]: seven. Each one holds two electrons.']
    ] }
  ],
  buts: [
    ['expliquer pourquoi l’électron n’a que certains niveaux', 'explain why the electron has only certain levels', 1],
    ['définir une orbitale et la distinguer d’une orbite', 'define an orbital and tell it apart from an orbit', 2],
    ['dire ce que décrit chacun des quatre nombres quantiques', 'say what each of the four quantum numbers describes', 3],
    ['reconnaître les orbitales s, p et d', 'recognize the s, p and d orbitals', 4],
    ['calculer le nombre d’électrons d’une couche', 'calculate the number of electrons in a shell', 7]
  ],
  comprendre: [
    { id: 'nombres', titre: ['Les quatre nombres quantiques', 'The four quantum numbers'], html: [
      '<div class="defile"><table><thead><tr><th>Nombre</th><th>Valeurs permises</th><th>Ce qu’il décrit</th></tr></thead><tbody><tr><th>n, principal</th><td>1, 2, 3…</td><td>la couche, la taille, l’énergie</td></tr><tr><th>l, secondaire</th><td>de 0 à n − 1</td><td>la forme : 0 = s, 1 = p, 2 = d, 3 = f</td></tr><tr><th>m~l~, magnétique</th><td>de −l à +l</td><td>l’orientation dans l’espace</td></tr><tr><th>m~s~, de spin</th><td>+½ ou −½</td><td>le sens du spin</td></tr></tbody></table></div><p>Exemple : un électron 3p a n = 3, l = 1, m~l~ = −1, 0 ou +1, et m~s~ = +½ ou −½.</p>',
      '<div class="defile"><table><thead><tr><th>Number</th><th>Allowed values</th><th>What it describes</th></tr></thead><tbody><tr><th>n, principal</th><td>1, 2, 3…</td><td>the shell, the size, the energy</td></tr><tr><th>l, secondary</th><td>from 0 to n − 1</td><td>the shape: 0 = s, 1 = p, 2 = d, 3 = f</td></tr><tr><th>m~l~, magnetic</th><td>from −l to +l</td><td>the orientation in space</td></tr><tr><th>m~s~, spin</th><td>+½ or −½</td><td>the direction of the spin</td></tr></tbody></table></div><p>Example: a 3p electron has n = 3, l = 1, m~l~ = −1, 0 or +1, and m~s~ = +½ or −½.</p>'] },
    { id: 'orbite', titre: ['Orbite ou orbitale?', 'Orbit or orbital?'], html: [
      '<div class="defile"><table><thead><tr><th></th><th>Orbite (Bohr)</th><th>Orbitale (modèle quantique)</th></tr></thead><tbody><tr><th>Forme</th><td>un cercle</td><td>une région en trois dimensions</td></tr><tr><th>L’électron</th><td>une particule qui suit un trajet</td><td>une onde, dont on connaît les chances de présence</td></tr><tr><th>Distance au noyau</th><td>exacte</td><td>plus ou moins probable</td></tr><tr><th>Énergie</th><td>fixée</td><td>fixée</td></tr><tr><th>Atomes bien décrits</th><td>un seul électron</td><td>tous</td></tr></tbody></table></div><p>Les couleurs des lobes dans l’animation montrent le signe de l’onde, un peu comme une crête et un creux. Ce ne sont pas des charges.</p>',
      '<div class="defile"><table><thead><tr><th></th><th>Orbit (Bohr)</th><th>Orbital (quantum model)</th></tr></thead><tbody><tr><th>Shape</th><td>a circle</td><td>a region in three dimensions</td></tr><tr><th>The electron</th><td>a particle that follows a path</td><td>a wave, for which we know the chances of presence</td></tr><tr><th>Distance to the nucleus</th><td>exact</td><td>more or less likely</td></tr><tr><th>Energy</th><td>fixed</td><td>fixed</td></tr><tr><th>Atoms well described</th><td>only one electron</td><td>all</td></tr></tbody></table></div><p>The colours of the lobes in the animation show the sign of the wave, a bit like a crest and a trough. They are not charges.</p>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Voir un seul lobe comme une orbitale.</b> Les deux lobes forment une seule orbitale p, avec deux électrons au plus.</li><li><b>Imaginer une paroi.</b> L’orbitale n’a pas de bord : la surface dessinée entoure 90 % des chances.</li><li><b>Écrire 1p ou 2d.</b> l va de 0 à n − 1 : la couche 1 n’a que s, la couche 2 n’a que s et p.</li><li><b>Croire que les points sont des électrons.</b> Ce sont les positions possibles d’un seul électron.</li></ul>',
      '<ul><li><b>Seeing one lobe as an orbital.</b> The two lobes make only one p orbital, with two electrons at most.</li><li><b>Imagining a wall.</b> The orbital has no edge: the surface that we draw surrounds 90% of the chances.</li><li><b>Writing 1p or 2d.</b> l goes from 0 to n − 1: shell 1 has only s, shell 2 has only s and p.</li><li><b>Thinking that the dots are electrons.</b> They are the possible positions of a single electron.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'galerie', titre: ['La galerie des orbitales', 'The gallery of orbitals'], texte: ['Choisis une orbitale et fais-la tourner. Passe du nuage de points à la surface.', 'Choose an orbital and turn it around. Switch between the cloud of dots and the surface.'] },
    { type: 'perso', id: 'reperer', titre: ['Repérer un électron 1s', 'Locating a 1s electron'], texte: ['Chaque clic repère l’électron un certain nombre de fois. À quelle distance du noyau est-il le plus souvent?', 'Each click locates the electron a certain number of times. How far from the nucleus is it most often?'] },
    { type: 'trier', titre: ['Possible ou impossible?', 'Possible or impossible?'], texte: ['Rappel : l va de 0 à n − 1.', 'Reminder: l goes from 0 to n − 1.'], boites: [['existe', 'exists'], ['n’existe pas', 'does not exist']], items: [
      [['2p', '2p'], 0, ['n = 2 permet l = 0 et l = 1.', 'n = 2 allows l = 0 and l = 1.']],
      [['1p', '1p'], 1, ['n = 1 permet seulement l = 0, donc s.', 'n = 1 allows only l = 0, so s.']],
      [['4f', '4f'], 0, ['n = 4 permet l = 3.', 'n = 4 allows l = 3.']],
      [['2d', '2d'], 1, ['d demande l = 2, donc n = 3 au moins.', 'd needs l = 2, so n = 3 at least.']],
      [['3d', '3d'], 0, ['n = 3 permet l = 2.', 'n = 3 allows l = 2.']],
      [['3f', '3f'], 1, ['f demande l = 3, donc n = 4 au moins.', 'f needs l = 3, so n = 4 at least.']]] },
    { type: 'calcul', titre: ['Combien de places?', 'How many places?'], items: [
      { q: ['Combien d’électrons la couche n = 4 peut-elle contenir?', 'How many electrons can shell n = 4 hold?'], rep: 32, tol: 0, unite: ['électrons', 'electrons'], explique: ['2n² = 2 × 4² = 32.', '2n² = 2 × 4² = 32.'] },
      { q: ['Combien d’orbitales y a-t-il dans la couche n = 3?', 'How many orbitals are there in shell n = 3?'], rep: 9, tol: 0, unite: ['orbitales', 'orbitals'], explique: ['Une 3s, trois 3p et cinq 3d : 1 + 3 + 5 = 9, soit n².', 'One 3s, three 3p and five 3d: 1 + 3 + 5 = 9, or n².'] },
      { q: ['Combien d’électrons les orbitales 5f peuvent-elles contenir?', 'How many electrons can the 5f orbitals hold?'], rep: 14, tol: 0, unite: ['électrons', 'electrons'], explique: ['Sept orbitales f, deux électrons dans chacune.', 'Seven f orbitals, two electrons in each.'] }] },
    { type: 'cartes', titre: ['Le vocabulaire', 'Vocabulary'], items: [
      [['orbitale', 'orbital'], ['région où l’électron a 90 % de chances d’être', 'region where the electron has a 90% chance of being']],
      [['nœud', 'node'], ['endroit où la probabilité est nulle', 'place where the probability is zero']],
      [['spin', 'spin'], ['propriété de l’électron, qui a deux valeurs possibles', 'property of the electron, with two possible values']],
      [['principe de Pauli', 'Pauli principle'], ['deux électrons d’un atome n’ont jamais les quatre mêmes nombres quantiques', 'two electrons of an atom never have the same four quantum numbers']],
      [['principe d’incertitude', 'uncertainty principle'], ['position et quantité de mouvement ne peuvent pas être connues à la fois avec précision', 'position and momentum cannot both be known precisely']]] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['Dans une orbitale 2p, l’électron peut se trouver exactement sur le noyau.', 'In a 2p orbital, the electron can be exactly on the nucleus.'], false, ['Il y a un nœud entre les deux lobes, à l’endroit du noyau.', 'There is a node between the two lobes, where the nucleus is.']],
      [['Les trois orbitales 2p d’un atome isolé ont la même énergie.', 'The three 2p orbitals of an isolated atom have the same energy.'], true, ['Seule leur orientation change.', 'Only their orientation changes.']],
      [['Une orbitale d peut contenir dix électrons.', 'One d orbital can hold ten electrons.'], false, ['Chaque orbitale en contient deux. Les cinq orbitales d en contiennent dix ensemble.', 'Each orbital holds two. The five d orbitals together hold ten.']],
      [['Une orbitale 3s est plus grande qu’une orbitale 1s du même atome.', 'A 3s orbital is larger than a 1s orbital of the same atom.'], true, ['La taille augmente avec n.', 'The size increases with n.']]] },
    { type: 'ecrit', titre: ['Explique avec tes mots', 'Explain in your own words'], items: [
      [['Un livre dessine l’électron sur un cercle bien net. Que dirais-tu pour corriger ce dessin?', 'A book draws the electron on a clear circle. What would you say to correct this drawing?'], ['L’électron n’a pas de trajet. On peut seulement donner ses chances d’être à chaque endroit. Il vaut mieux dessiner un nuage, dense près du noyau, et dire que l’orbitale entoure 90 % des chances. Les niveaux d’énergie, eux, restent bien fixés.', 'The electron has no path. We can only give its chances of being in each place. It is better to draw a cloud, dense near the nucleus, and say that the orbital surrounds 90% of the chances. The energy levels are still fixed.']]] }
  ],
  quiz: [
    { q: ['Qui a proposé que l’électron se comporte aussi comme une onde?', 'Who proposed that the electron also behaves like a wave?'], choix: [['Rutherford', 'Rutherford'], ['de Broglie', 'de Broglie'], ['Thomson', 'Thomson']], bon: 1, oui: ['Oui, en 1924.', 'Yes, in 1924.'], non: ['Louis de Broglie, en 1924.', 'Louis de Broglie, in 1924.'], voir: 1 },
    { q: ['Dans le nuage d’un électron 1s, chaque point représente…', 'In the cloud of a 1s electron, each dot represents…'], choix: [['une position possible de cet électron', 'one possible position of this electron'], ['un électron différent', 'a different electron'], ['un proton', 'a proton']], bon: 0, oui: ['Oui.', 'Yes.'], non: ['Une position possible du même électron.', 'One possible position of the same electron.'], voir: 2 },
    { q: ['Que dit le principe d’incertitude?', 'What does the uncertainty principle say?'], choix: [['les mesures sont toujours fausses', 'measurements are always wrong'], ['l’électron a une taille inconnue', 'the electron has an unknown size'], ['on ne peut pas connaître à la fois position et mouvement', 'we cannot know both position and motion']], bon: 2, oui: ['Oui. Plus on précise l’un, moins on connaît l’autre.', 'Yes. The better we know one, the less we know the other.'], non: ['On ne peut pas connaître à la fois avec précision la position et le mouvement de l’électron.', 'We cannot know precisely both the position and the motion of the electron.'], voir: 2 },
    { q: ['Combien d’électrons au plus dans une seule orbitale?', 'How many electrons at most in a single orbital?'], choix: [['2', '2'], ['6', '6'], ['8', '8']], bon: 0, oui: ['Oui, avec des spins opposés.', 'Yes, with opposite spins.'], non: ['Deux, avec des spins opposés.', 'Two, with opposite spins.'], voir: 3 },
    { q: ['Quelle est la forme d’une orbitale s?', 'What is the shape of an s orbital?'], choix: [['un trèfle', 'a cloverleaf'], ['deux lobes', 'two lobes'], ['une sphère', 'a sphere']], bon: 2, oui: ['Oui.', 'Yes.'], non: ['Une sphère.', 'A sphere.'], voir: 4 },
    { q: ['En quoi 2p~x~ et 2p~y~ sont-elles différentes?', 'How are 2p~x~ and 2p~y~ different?'], choix: [['leur taille', 'their size'], ['leur orientation', 'their orientation'], ['leur énergie', 'their energy']], bon: 1, oui: ['Oui. Elles sont à angle droit.', 'Yes. They are at right angles.'], non: ['Seule leur orientation change.', 'Only their orientation changes.'], voir: 5 },
    { q: ['Combien y a-t-il d’orbitales d dans une couche qui en a?', 'How many d orbitals are there in a shell that has them?'], choix: [['5', '5'], ['3', '3'], ['10', '10']], bon: 0, oui: ['Oui, pour dix électrons au plus.', 'Yes, for ten electrons at most.'], non: ['Cinq, pour dix électrons au plus.', 'Five, for ten electrons at most.'], voir: 6 },
    { q: ['Quelle couche peut contenir 8 électrons au plus?', 'Which shell can hold 8 electrons at most?'], choix: [['n = 1', 'n = 1'], ['n = 2', 'n = 2'], ['n = 3', 'n = 3']], bon: 1, oui: ['Oui. 2 × 2² = 8.', 'Yes. 2 × 2² = 8.'], non: ['n = 2 : 2 × 2² = 8.', 'n = 2: 2 × 2² = 8.'], voir: 7 }
  ],
  loin: [
    { id: 'effet-tunnel', titre: ['Voir les atomes un par un', 'Seeing atoms one by one'], html: [
      '<p>Le microscope à effet tunnel promène une pointe très fine au-dessus d’un métal, sans le toucher. Comme le nuage des électrons déborde un peu de la surface, un faible courant passe entre les deux. Ce courant change énormément avec la distance : un ordinateur le transforme en carte de la surface, atome par atome.</p>',
      '<p>The scanning tunnelling microscope moves a very fine tip above a metal, without touching it. Since the electron cloud extends slightly beyond the surface, a weak current flows between the two. This current changes enormously with distance: a computer turns it into a map of the surface, atom by atom.</p>'] },
    { id: 'corral', titre: ['Une onde d’électrons prise en photo', 'An electron wave caught in a picture'], html: [
      '<p>En 1993, une équipe d’IBM a poussé 48 atomes de fer, un par un, pour former un cercle sur du cuivre. Dans ce cercle, le microscope a montré des ronds, comme ceux d’un caillou jeté dans l’eau : l’onde des électrons de la surface, prisonnière du cercle.</p>',
      '<p>In 1993, a team at IBM pushed 48 iron atoms, one by one, to form a circle on copper. Inside this circle, the microscope showed ripples, like those of a stone thrown into water: the wave of the surface electrons, trapped by the circle.</p>'] }
  ],
  sources: [
    ['OpenStax, Chemistry 2e, 6.3 Development of Quantum Theory', 'https://openstax.org/books/chemistry-2e/pages/6-3-development-of-quantum-theory'],
    ['Wikipedia, Scanning tunneling microscope', 'https://en.wikipedia.org/wiki/Scanning_tunneling_microscope'],
    ['MIT, A quantum corral of iron atoms on a copper surface', 'https://web.mit.edu/i-m/gallery/image11.htm']
  ],
  dire: { fr: { 'Broglie': 'breuil', 'Erwin': 'èrouine', 'l': 'èle', 'n': 'ène', 'p~x~': 'pé-ixe', 'p~y~': 'pé-igrèque', 'p~z~': 'pé-zède' }, en: { '2n²': 'two N squared', '1s': 'one S', '2s': 'two S', '3s': 'three S', 'Broglie': 'broy', 'p~x~': 'P X', 'p~y~': 'P Y', 'p~z~': 'P Z' } }
};
