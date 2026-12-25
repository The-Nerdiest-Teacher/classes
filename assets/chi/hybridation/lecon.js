const LECON = {
  volet: 'C', rang: 90, outils: 'structure',
  titre: ['Les orbitales hybrides, σ et π', 'Hybrid orbitals, σ and π'], court: ['Orbitales hybrides', 'Hybrid orbitals'],
  intro: ['Le carbone n’a que deux électrons célibataires, mais il forme quatre liaisons identiques. Les orbitales hybrides expliquent comment.', 'Carbon has only two unpaired electrons, but it forms four identical bonds. Hybrid orbitals explain how.'],
  codes: 'C1.3, C2.2, C2.6',
  vignette: [4, 2, 'pi'],
  couleurs: { b: '#1f55e0', o: '#b85a00' },
  blocs: [
    [['Mélanger', 'Mixing'], '#c6d4ff', [1, 2, 3]],
    [['Deux sortes de liaisons', 'Two kinds of bonds'], '#ffd9b0', [4, 5, 6]],
    [['S’en servir', 'Using it'], '#c9efd9', [7]]
  ],
  scenes: [
    { id: 0, titre: ['Le problème du carbone', 'The carbon problem'], phrases: [
      ['Le carbone a quatre électrons de valence : deux en {s}2s et deux en {p}2p.', 'Carbon has four valence electrons: two in {s}2s and two in {p}2p.'],
      ['Il n’a donc que {deux}deux électrons seuls. On attend deux liaisons, à {angle}90 degrés.', 'So it has only {deux}two single electrons. We expect two bonds, at {angle}90 degrees.'],
      ['Pourtant, le {methane}méthane a quatre liaisons {pareilles}identiques, à 109,5 degrés.', 'Yet {methane}methane has four {pareilles}identical bonds, at 109.5 degrees.']
    ] },
    { id: 1, titre: ['Une liaison, c’est un recouvrement', 'A bond is an overlap'], tag: ['H₂', 'H₂'], phrases: [
      ['Deux atomes d’hydrogène {approchent}s’approchent. Leurs orbitales 1s se {recouvrent}recouvrent.', 'Two hydrogen atoms {approchent}come closer. Their 1s orbitals {recouvrent}overlap.'],
      ['Les deux électrons se partagent la zone {commune}commune, entre les noyaux. C’est la liaison.', 'The two electrons share the {commune}common region, between the nuclei. This is the bond.'],
      ['Trop près, les deux {noyaux}noyaux se repoussent. La meilleure distance est de {distance}74 picomètres.', 'Too close, the two {noyaux}nuclei repel each other. The best distance is {distance}74 picometres.']
    ],
      ligne: [['Une liaison covalente : deux orbitales qui se recouvrent, deux électrons.', 'A covalent bond: two orbitals that overlap, two electrons.'], ['Plus le recouvrement est grand, plus la liaison est forte.', 'The larger the overlap, the stronger the bond.']],
      question: { q: ['Combien d’électrons y a-t-il dans une zone de recouvrement?', 'How many electrons are there in one overlap region?'], choix: [['un', 'one'], ['deux', 'two'], ['quatre', 'four']], bon: 1, oui: ['Oui! Un de chaque atome, de spins opposés.', 'Yes! One from each atom, with opposite spins.'], non: [['Pas tout à fait. Chaque atome en apporte un.', 'Not quite. Each atom brings one.'], 0, ['Pas tout à fait. Une liaison simple a deux électrons.', 'Not quite. A single bond has two electrons.']] } },
    { id: 2, titre: ['Quatre orbitales sp³', 'Four sp³ orbitals'], tag: ['le méthane', 'methane'], phrases: [
      ['Un électron 2s {monte}monte en 2p. Il y a maintenant {quatre}quatre électrons seuls.', 'One 2s electron {monte}moves up to 2p. There are now {quatre}four single electrons.'],
      ['Puis on {melange}mélange l’orbitale 2s et les trois 2p. On obtient quatre orbitales pareilles, appelées {hybrides}sp³.', 'Then we {melange}mix the 2s orbital and the three 2p. We get four identical orbitals, called {hybrides}sp³.'],
      ['Elles pointent vers les {coins}coins d’un tétraèdre. Chacune se lie à un {hydrogene}hydrogène.', 'They point to the {coins}corners of a tetrahedron. Each one bonds to a {hydrogene}hydrogen.']
    ],
      ligne: [['1 s + 3 p donne 4 sp³.', '1 s + 3 p gives 4 sp³.'], ['On obtient autant d’orbitales hybrides qu’on a mélangé d’orbitales.', 'You get as many hybrid orbitals as you mixed orbitals.']],
      question: { q: ['On mélange une orbitale s et trois orbitales p. Combien d’orbitales hybrides obtient-on?', 'One s orbital and three p orbitals are mixed. How many hybrid orbitals do we get?'], choix: [['une', 'one'], ['trois', 'three'], ['quatre', 'four']], bon: 2, oui: ['Oui! Quatre orbitales entrent, quatre sortent.', 'Yes! Four orbitals go in, four come out.'], non: [['Pas tout à fait. Le nombre d’orbitales ne change pas.', 'Not quite. The number of orbitals does not change.'], ['Pas tout à fait. Compte aussi l’orbitale s.', 'Not quite. Count the s orbital too.'], 0] } },
    { id: 3, titre: ['Trois orbitales sp²', 'Three sp² orbitals'], tag: ['et une p qui reste', 'and one p left over'], phrases: [
      ['On peut aussi mélanger l’orbitale s avec {deux}deux orbitales p seulement.', 'We can also mix the s orbital with only {deux}two p orbitals.'],
      ['On obtient trois orbitales [b:{sp2}sp²], dans un plan, à {angle}120 degrés.', 'We get three [b:{sp2}sp²] orbitals, in one plane, {angle}120 degrees apart.'],
      ['L’orbitale [o:{p}p] qui n’a pas été mélangée se dresse de {haut}chaque côté du plan.', 'The [o:{p}p] orbital that was not mixed stands on {haut}each side of the plane.']
    ],
      ligne: [['1 s + 2 p donne 3 sp². Il reste une orbitale p.', '1 s + 2 p gives 3 sp². One p orbital is left.'], ['C’est le cas du bore dans BF₃ et du carbone dans C₂H₄.', 'This is the case of boron in BF₃ and of carbon in C₂H₄.']],
      question: { q: ['Quel angle y a-t-il entre l’orbitale p qui reste et le plan des sp²?', 'What angle is there between the leftover p orbital and the plane of the sp²?'], choix: [['90°', '90°'], ['120°', '120°'], ['180°', '180°']], bon: 0, oui: ['Oui! Elle est perpendiculaire au plan.', 'Yes! It is perpendicular to the plane.'], non: [0, ['Pas tout à fait. C’est l’angle entre deux sp².', 'Not quite. That is the angle between two sp².'], ['Pas tout à fait. Elle ne se trouve pas dans le plan.', 'Not quite. It is not in the plane.']] } },
    { id: 4, titre: ['La liaison double : σ et π', 'The double bond: σ and π'], tag: ['l’éthène, C₂H₄', 'ethene, C₂H₄'], phrases: [
      ['Deux carbones sp² s’{approchent}approchent. Deux orbitales se recouvrent de {face}face : c’est une liaison [b:{sigma}sigma].', 'Two sp² carbons {approchent}come closer. Two orbitals overlap {face}head-on: this is a [b:{sigma}sigma] bond.'],
      ['Les deux orbitales p sont {paralleles}parallèles. Elles se recouvrent de {cote}côté.', 'The two p orbitals are {paralleles}parallel. They overlap {cote}sideways.'],
      ['C’est une liaison [o:{pi}pi]. Elle a deux moitiés, au-{dessus}dessus et au-dessous du plan.', 'This is a [o:{pi}pi] bond. It has two halves, {dessus}above and below the plane.']
    ],
      ligne: [['Liaison double = une σ + une π.', 'Double bond = one σ + one π.'], ['Toute liaison simple est une σ.', 'Every single bond is a σ.']],
      predis: { avant: 1, vu: [1, 'cote'], q: ['Les orbitales p sont debout, l’une à côté de l’autre. Comment peuvent-elles se recouvrir?', 'The p orbitals stand up, next to each other. How can they overlap?'], choix: [['de face, entre les deux noyaux', 'head-on, between the two nuclei'], ['de côté, au-dessus et au-dessous', 'sideways, above and below'], ['elles ne peuvent pas', 'they cannot']], bon: 1 },
      question: { q: ['Combien de liaisons σ y a-t-il dans C₂H₄?', 'How many σ bonds are there in C₂H₄?'], choix: [['1', '1'], ['4', '4'], ['5', '5']], bon: 2, oui: ['Oui! Quatre C–H et une entre les carbones.', 'Yes! Four C–H and one between the carbons.'], non: [['Pas tout à fait. Les liaisons C–H sont aussi des σ.', 'Not quite. The C–H bonds are σ too.'], ['Pas tout à fait. Ajoute celle qui relie les deux carbones.', 'Not quite. Add the one that joins the two carbons.'], 0] } },
    { id: 5, titre: ['Une liaison double ne tourne pas', 'A double bond does not turn'], tag: ['C–C et C=C', 'C–C and C=C'], phrases: [
      ['Autour d’une liaison simple, les deux moitiés {tournent}tournent librement. Le recouvrement de face ne change {pas}pas.', 'Around a single bond, the two halves {tournent}turn freely. The head-on overlap does {pas}not change.'],
      ['Autour d’une liaison double, tourner sépare les deux orbitales p. Il faudrait {casser}casser la liaison pi.', 'Around a double bond, turning separates the two p orbitals. The pi bond would have to {casser}break.'],
      ['C’est pourquoi il existe des isomères {cis}cis et {trans}trans.', 'This is why {cis}cis and {trans}trans isomers exist.']
    ],
      ligne: [['σ : rotation libre. σ + π : rotation bloquée.', 'σ: free rotation. σ + π: blocked rotation.'], ['Les atomes voisins d’une liaison C=C restent dans un même plan.', 'The atoms next to a C=C bond stay in one plane.']],
      question: { q: ['Pourquoi le but-2-ène a-t-il une forme cis et une forme trans, mais pas le butane?', 'Why does but-2-ene have a cis form and a trans form, but not butane?'], choix: [['le but-2-ène a plus de carbones', 'but-2-ene has more carbons'], ['sa liaison π empêche la rotation', 'its π bond prevents rotation'], ['le butane est un gaz', 'butane is a gas']], bon: 1, oui: ['Oui! Dans le butane, les liaisons simples tournent sans arrêt.', 'Yes! In butane, the single bonds turn all the time.'], non: [['Pas tout à fait. Les deux en ont quatre.', 'Not quite. Both have four.'], 0, ['Pas tout à fait. L’état n’y est pour rien.', 'Not quite. The state has nothing to do with it.']] } },
    { id: 6, titre: ['La liaison triple', 'The triple bond'], tag: ['l’éthyne, C₂H₂', 'ethyne, C₂H₂'], phrases: [
      ['Si une seule orbitale p est mélangée, on obtient deux orbitales [b:{sp}sp], face à face, à {angle}180 degrés.', 'If only one p orbital is mixed, we get two [b:{sp}sp] orbitals, opposite each other, at {angle}180 degrees.'],
      ['Il reste {deux}deux orbitales p sur chaque carbone.', '{deux}Two p orbitals are left on each carbon.'],
      ['Une liaison sigma et {pis}deux liaisons pi forment une liaison {triple}triple. L’éthyne est linéaire.', 'One sigma bond and {pis}two pi bonds form a {triple}triple bond. Ethyne is linear.']
    ],
      ligne: [['Liaison triple = une σ + deux π.', 'Triple bond = one σ + two π.'], ['1 s + 1 p donne 2 sp. Il reste deux orbitales p.', '1 s + 1 p gives 2 sp. Two p orbitals are left.']],
      question: { q: ['Combien de liaisons π y a-t-il dans N₂, N≡N?', 'How many π bonds are there in N₂, N≡N?'], choix: [['deux', 'two'], ['trois', 'three'], ['une', 'one']], bon: 0, oui: ['Oui! Une σ et deux π.', 'Yes! One σ and two π.'], non: [0, ['Pas tout à fait. Une des trois est une σ.', 'Not quite. One of the three is a σ.'], ['Pas tout à fait. Une liaison double en a une, une triple en a une de plus.', 'Not quite. A double bond has one, a triple bond has one more.']] } },
    { id: 7, titre: ['Trouver l’hybridation', 'Finding the hybridization'], tag: ['compter les domaines', 'counting the domains'], phrases: [
      ['Compte les {domaines}domaines autour de l’atome, comme avec la théorie RPEV.', 'Count the {domaines}domains around the atom, as with VSEPR theory.'],
      ['Deux domaines : {sp}sp. Trois : {sp2}sp². Quatre : {sp3}sp³.', 'Two domains: {sp}sp. Three: {sp2}sp². Four: {sp3}sp³.'],
      ['Dans l’{propenal}acroléine, la molécule piquante de l’huile brûlée, chaque carbone a trois domaines : ils sont {tous}tous sp².', 'In {propenal}acrolein, the stinging molecule of burnt oil, each carbon has three domains: they are {tous}all sp².']
    ],
      ligne: [['2 domaines : sp. 3 : sp². 4 : sp³.', '2 domains: sp. 3: sp². 4: sp³.'], ['Une liaison multiple compte pour un seul domaine.', 'A multiple bond counts as only one domain.']],
      question: { q: ['Quelle est l’hybridation de l’oxygène dans H₂O?', 'What is the hybridization of oxygen in H₂O?'], choix: [['sp', 'sp'], ['sp²', 'sp²'], ['sp³', 'sp³']], bon: 2, oui: ['Oui! Deux liaisons et deux paires libres : quatre domaines.', 'Yes! Two bonds and two lone pairs: four domains.'], non: [['Pas tout à fait. Les paires libres comptent aussi.', 'Not quite. Lone pairs count too.'], ['Pas tout à fait. Il y a deux paires libres, pas une.', 'Not quite. There are two lone pairs, not one.'], 0] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['Les orbitales {hybrides}hybrides font les liaisons sigma. Les orbitales p qui {restent}restent font les liaisons pi.', '{hybrides}Hybrid orbitals make the sigma bonds. The {restent}leftover p orbitals make the pi bonds.'],
      ['Dans le {benzene}benzène, six orbitales p se recouvrent toutes. Les électrons pi font le {tour}tour de l’anneau.', 'In {benzene}benzene, six p orbitals all overlap. The pi electrons go all {tour}around the ring.']
    ] }
  ],
  buts: [
    ['expliquer une liaison covalente comme un recouvrement', 'explain a covalent bond as an overlap', 1],
    ['expliquer d’où viennent les quatre orbitales sp³', 'explain where the four sp³ orbitals come from', 2],
    ['décrire un atome sp²', 'describe an sp² atom', 3],
    ['distinguer une liaison σ et une liaison π', 'tell a σ bond from a π bond', 4],
    ['expliquer pourquoi une liaison double ne tourne pas', 'explain why a double bond does not turn', 5],
    ['décrire une liaison triple', 'describe a triple bond', 6],
    ['trouver l’hybridation d’un atome', 'find the hybridization of an atom', 7]
  ],
  comprendre: [
    { id: 'tableau', titre: ['Le tableau à retenir', 'The table to remember'], html: [
      '<div class="defile"><table class="etapes"><thead><tr><th>Domaines</th><th>On mélange</th><th>Hybridation</th><th>Il reste</th><th>Angles</th><th>Exemple</th></tr></thead><tbody><tr><td>2</td><td>s + p</td><td>sp</td><td>2 p</td><td>180°</td><td>C₂H₂, CO₂</td></tr><tr><td>3</td><td>s + p + p</td><td>sp²</td><td>1 p</td><td>120°</td><td>C₂H₄, BF₃</td></tr><tr><td>4</td><td>s + p + p + p</td><td>sp³</td><td>0 p</td><td>109,5°</td><td>CH₄, NH₃, H₂O</td></tr></tbody></table></div><p>Pour cinq et six domaines, beaucoup de livres écrivent sp³d et sp³d². Les chimistes savent maintenant que les orbitales d y participent très peu, mais ces noms restent une façon rapide de décrire la forme.</p>',
      '<div class="defile"><table class="etapes"><thead><tr><th>Domains</th><th>We mix</th><th>Hybridization</th><th>Left over</th><th>Angles</th><th>Example</th></tr></thead><tbody><tr><td>2</td><td>s + p</td><td>sp</td><td>2 p</td><td>180°</td><td>C₂H₂, CO₂</td></tr><tr><td>3</td><td>s + p + p</td><td>sp²</td><td>1 p</td><td>120°</td><td>C₂H₄, BF₃</td></tr><tr><td>4</td><td>s + p + p + p</td><td>sp³</td><td>0 p</td><td>109.5°</td><td>CH₄, NH₃, H₂O</td></tr></tbody></table></div><p>For five and six domains, many books write sp³d and sp³d². Chemists now know that the d orbitals take very little part, but these names remain a quick way to describe the shape.</p>'] },
    { id: 'force', titre: ['Pourquoi une double n’est pas deux fois plus forte', 'Why a double bond is not twice as strong'], html: [
      '<p>Énergies moyennes : C–C 345 kJ/mol, C=C 611 kJ/mol, C≡C 837 kJ/mol. La deuxième liaison ajoute 266 kJ/mol, et la troisième 226 kJ/mol, moins que la première. Le recouvrement de côté (π) est moins bon que le recouvrement de face (σ).</p><p>C’est pour cela que beaucoup de réactions des alcènes cassent la liaison π et gardent la liaison σ : ce sont les additions.</p>',
      '<p>Average energies: C–C 345 kJ/mol, C=C 611 kJ/mol, C≡C 837 kJ/mol. The second bond adds 266 kJ/mol, and the third 226 kJ/mol, less than the first. Sideways overlap (π) is not as good as head-on overlap (σ).</p><p>This is why many reactions of alkenes break the π bond and keep the σ bond: these are additions.</p>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Croire qu’une liaison π compte pour deux liaisons.</b> Ses deux moitiés, en haut et en bas, forment une seule liaison.</li><li><b>Croire qu’une liaison double contient deux π.</b> C’est une σ et une π.</li><li><b>Oublier les paires libres.</b> L’azote de NH₃ est sp³ : trois liaisons et une paire libre.</li><li><b>Prendre l’hybridation pour une étape réelle.</b> C’est un modèle, un calcul qui donne les bons angles. Un atome de carbone seul n’a pas d’orbitales sp³.</li></ul>',
      '<ul><li><b>Thinking that a π bond counts as two bonds.</b> Its two halves, above and below, make a single bond.</li><li><b>Thinking that a double bond has two π.</b> It is one σ and one π.</li><li><b>Forgetting lone pairs.</b> The nitrogen of NH₃ is sp³: three bonds and one lone pair.</li><li><b>Taking hybridization for a real step.</b> It is a model, a calculation that gives the right angles. A carbon atom on its own has no sp³ orbitals.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'melange', titre: ['Le mélangeur d’orbitales', 'The orbital mixer'], texte: ['Choisis combien d’orbitales p tu mélanges avec l’orbitale s. Fais tourner l’atome.', 'Choose how many p orbitals you mix with the s orbital. Turn the atom.'] },
    { type: 'perso', id: 'torsion', titre: ['Tourne la liaison', 'Turn the bond'], texte: ['Tourne un côté de la molécule et regarde les deux orbitales p.', 'Turn one side of the molecule and watch the two p orbitals.'] },
    { type: 'trier', titre: ['sp, sp² ou sp³?', 'sp, sp² or sp³?'], texte: ['Regarde l’atome en gras.', 'Look at the atom in bold.'], boites: [['sp', 'sp'], ['sp²', 'sp²'], ['sp³', 'sp³']], items: [
      [['<b>C</b> dans CO₂', '<b>C</b> in CO₂'], 0, ['Deux domaines : deux liaisons doubles.', 'Two domains: two double bonds.']], [['<b>N</b> dans NH₃', '<b>N</b> in NH₃'], 2, ['Trois liaisons et une paire libre.', 'Three bonds and one lone pair.']], [['<b>B</b> dans BF₃', '<b>B</b> in BF₃'], 1, ['Trois domaines, aucune paire libre.', 'Three domains, no lone pair.']], [['<b>C</b> dans HCN', '<b>C</b> in HCN'], 0, ['Une liaison simple et une triple.', 'One single and one triple bond.']], [['<b>C</b> dans CH₂O', '<b>C</b> in CH₂O'], 1, ['Trois atomes liés, une liaison double.', 'Three bonded atoms, one double bond.']], [['<b>C</b> dans CH₃OH', '<b>C</b> in CH₃OH'], 2, ['Quatre liaisons simples.', 'Four single bonds.']]] },
    { type: 'calcul', titre: ['Compte les σ et les π', 'Count the σ and the π'], items: [
      { q: ['Combien de liaisons σ y a-t-il dans le propène, CH₃CH=CH₂?', 'How many σ bonds are there in propene, CH₃CH=CH₂?'], rep: 8, tol: 0, unite: ['liaisons σ', 'σ bonds'], explique: ['Six C–H et deux C–C : 8.', 'Six C–H and two C–C: 8.'] },
      { q: ['Combien de liaisons π y a-t-il dans CO₂?', 'How many π bonds are there in CO₂?'], rep: 2, tol: 0, unite: ['liaisons π', 'π bonds'], explique: ['Une dans chaque liaison double.', 'One in each double bond.'] },
      { q: ['Combien de liaisons σ y a-t-il dans l’acide éthanoïque, CH₃COOH?', 'How many σ bonds are there in ethanoic acid, CH₃COOH?'], rep: 7, tol: 0, unite: ['liaisons σ', 'σ bonds'], explique: ['Trois C–H, une C–C, une dans C=O, une C–O, une O–H : 7.', 'Three C–H, one C–C, one in C=O, one C–O, one O–H: 7.'] }] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['Une liaison π peut exister sans liaison σ entre les deux mêmes atomes d’éthène.', 'In ethene, the π bond can exist without the σ bond between the same two atoms.'], false, ['La σ rapproche d’abord les atomes, puis les orbitales p peuvent se recouvrir de côté.', 'The σ first brings the atoms close, then the p orbitals can overlap sideways.']],
      [['Tous les atomes de C₂H₄ sont dans le même plan.', 'All the atoms of C₂H₄ are in the same plane.'], true, ['La liaison π tient les deux moitiés dans le même plan.', 'The π bond holds both halves in the same plane.']],
      [['Un carbone sp³ peut former une liaison double.', 'An sp³ carbon can form a double bond.'], false, ['Il ne lui reste aucune orbitale p pour faire une π.', 'It has no p orbital left to make a π.']],
      [['Dans C₂H₂, chaque carbone a deux orbitales p qui ne sont pas mélangées.', 'In C₂H₂, each carbon has two p orbitals that are not mixed.'], true, ['Elles forment les deux liaisons π.', 'They form the two π bonds.']]] },
    { type: 'ecrit', titre: ['Explique', 'Explain'], items: [
      [['Explique pourquoi l’angle H–C–H vaut environ 109,5° dans CH₄ et environ 120° dans C₂H₄.', 'Explain why the H–C–H angle is about 109.5° in CH₄ and about 120° in C₂H₄.'], ['Dans CH₄, le carbone est sp³ : quatre orbitales pointent vers les coins d’un tétraèdre. Dans C₂H₄, il est sp² : trois orbitales sont dans un plan, à 120°. La quatrième paire est dans l’orbitale p, qui sert à la liaison π.', 'In CH₄, carbon is sp³: four orbitals point to the corners of a tetrahedron. In C₂H₄, it is sp²: three orbitals are in a plane, 120° apart. The fourth pair is in the p orbital, used for the π bond.']],
      [['Décris toutes les liaisons de l’éthyne, H–C≡C–H.', 'Describe all the bonds of ethyne, H–C≡C–H.'], ['Chaque carbone est sp. Il y a trois liaisons σ : deux C–H (1s de H avec sp de C) et une C–C (sp avec sp). Il y a aussi deux liaisons π, faites avec les deux orbitales p de chaque carbone, à 90° l’une de l’autre.', 'Each carbon is sp. There are three σ bonds: two C–H (1s of H with sp of C) and one C–C (sp with sp). There are also two π bonds, made with the two p orbitals of each carbon, at 90° from each other.']]] }
  ],
  quiz: [
    { q: ['Combien d’électrons seuls un carbone non hybridé a-t-il?', 'How many single electrons does an unhybridized carbon have?'], choix: [['4', '4'], ['2', '2'], ['1', '1']], bon: 1, oui: ['Oui, en 2p.', 'Yes, in 2p.'], non: ['Deux, en 2p. Les deux autres sont en paire en 2s.', 'Two, in 2p. The other two are paired in 2s.'], voir: 0 },
    { q: ['Qu’est-ce qu’une liaison covalente dans ce modèle?', 'What is a covalent bond in this model?'], choix: [['deux orbitales qui se recouvrent', 'two orbitals that overlap'], ['un électron donné', 'an electron given away'], ['deux noyaux collés', 'two nuclei stuck together']], bon: 0, oui: ['Oui.', 'Yes.'], non: ['Deux orbitales qui se recouvrent et partagent deux électrons.', 'Two orbitals that overlap and share two electrons.'], voir: 1 },
    { q: ['Vers quoi pointent les orbitales sp³?', 'Where do sp³ orbitals point?'], choix: [['les coins d’un carré', 'the corners of a square'], ['les coins d’un triangle', 'the corners of a triangle'], ['les coins d’un tétraèdre', 'the corners of a tetrahedron']], bon: 2, oui: ['Oui, à 109,5°.', 'Yes, at 109.5°.'], non: ['Les coins d’un tétraèdre, à 109,5°.', 'The corners of a tetrahedron, at 109.5°.'], voir: 2 },
    { q: ['Combien d’orbitales p restent sur un carbone sp²?', 'How many p orbitals are left on an sp² carbon?'], choix: [['aucune', 'none'], ['une', 'one'], ['deux', 'two']], bon: 1, oui: ['Oui.', 'Yes.'], non: ['Une : deux des trois p ont été mélangées.', 'One: two of the three p were mixed.'], voir: 3 },
    { q: ['Comment se recouvrent les orbitales d’une liaison π?', 'How do the orbitals of a π bond overlap?'], choix: [['de face', 'head-on'], ['de côté', 'sideways'], ['pas du tout', 'not at all']], bon: 1, oui: ['Oui.', 'Yes.'], non: ['De côté, au-dessus et au-dessous de la ligne des noyaux.', 'Sideways, above and below the line of the nuclei.'], voir: 4 },
    { q: ['Pourquoi une liaison double ne tourne-t-elle pas librement?', 'Why does a double bond not turn freely?'], choix: [['elle est trop courte', 'it is too short'], ['les atomes sont trop lourds', 'the atoms are too heavy'], ['il faudrait casser la liaison π', 'the π bond would have to break']], bon: 2, oui: ['Oui.', 'Yes.'], non: ['Tourner séparerait les deux orbitales p : la liaison π casserait.', 'Turning would separate the two p orbitals: the π bond would break.'], voir: 5 },
    { q: ['De quoi est faite une liaison triple?', 'What is a triple bond made of?'], choix: [['une σ et deux π', 'one σ and two π'], ['deux σ et une π', 'two σ and one π'], ['trois σ', 'three σ']], bon: 0, oui: ['Oui.', 'Yes.'], non: ['Une σ et deux π.', 'One σ and two π.'], voir: 6 },
    { q: ['Un atome a trois domaines. Quelle est son hybridation?', 'An atom has three domains. What is its hybridization?'], choix: [['sp', 'sp'], ['sp²', 'sp²'], ['sp³', 'sp³']], bon: 1, oui: ['Oui.', 'Yes.'], non: ['sp² : il faut trois orbitales hybrides, donc s + p + p.', 'sp²: three hybrid orbitals are needed, so s + p + p.'], voir: 7 }
  ],
  loin: [
    { id: 'vision', titre: ['Tu vois grâce à une liaison π', 'You see thanks to a π bond'], html: [
      '<p>Au fond de ton œil, une molécule appelée rétinal a une chaîne de liaisons doubles. Dans le noir, une de ces liaisons est en position cis, et la molécule est pliée. Quand la lumière la frappe, elle casse la liaison π pendant un instant. La molécule pivote, devient trans et se redresse. La protéine qui l’entoure change alors de forme, et le signal part vers le cerveau.</p>',
      '<p>At the back of your eye, a molecule called retinal has a chain of double bonds. In the dark, one of these bonds is in the cis position, and the molecule is bent. When light hits it, the π bond breaks for an instant. The molecule turns, becomes trans and straightens. The protein around it then changes shape, and the signal leaves for the brain.</p>'] },
    { id: 'plastique', titre: ['Un plastique qui conduit l’électricité', 'A plastic that conducts electricity'], html: [
      '<p>Dans le polyacétylène, chaque carbone est sp², et les orbitales p se touchent tout le long de la chaîne. Si on enlève quelques électrons avec de l’iode, les autres peuvent se déplacer d’un bout à l’autre. Alan Heeger, Alan MacDiarmid et Hideki Shirakawa ont reçu le prix Nobel de chimie en 2000 pour cette découverte. Des polymères de la même famille servent dans des écrans et des cellules solaires souples.</p>',
      '<p>In polyacetylene, every carbon is sp², and the p orbitals touch all along the chain. If a few electrons are removed with iodine, the others can move from one end to the other. Alan Heeger, Alan MacDiarmid and Hideki Shirakawa received the Nobel Prize in Chemistry in 2000 for this discovery. Polymers of the same family are used in screens and flexible solar cells.</p>'] }
  ],
  sources: [
    ['OpenStax, Chemistry 2e, 8.2 Hybrid Atomic Orbitals', 'https://openstax.org/books/chemistry-2e/pages/8-2-hybrid-atomic-orbitals'],
    ['OpenStax, Chemistry 2e, 8.3 Multiple Bonds', 'https://openstax.org/books/chemistry-2e/pages/8-3-multiple-bonds'],
    ['LibreTexts, Cis-Trans Isomerization of Retinal', 'https://chem.libretexts.org/Bookshelves/Biological_Chemistry/Supplemental_Modules_(Biological_Chemistry)/Photoreceptors/Chemistry_of_Vision/Cis-Trans_Isomerization_of_Retinal'],
    ['Nobel Prize in Chemistry 2000, Popular information', 'https://www.nobelprize.org/prizes/chemistry/2000/popular-information/']
  ],
  dire: { fr: {}, en: {} }
};
