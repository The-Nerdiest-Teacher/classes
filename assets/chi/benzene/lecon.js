const LECON = {
  volet: 'B', rang: 100, outils: 'organique',
  titre: ['Le benzène', 'Benzene'], court: ['Benzène', 'Benzene'],
  intro: ['Un anneau de six carbones a intrigué les chimistes pendant un siècle. Ses électrons ne restent pas en place, et cela change tout.', 'A ring of six carbons puzzled chemists for a century. Its electrons do not stay in place, and that changes everything.'],
  codes: 'B1.1, B2.1, B3.1',
  vignette: [2, 1, 'nuage'],
  couleurs: { v: '#6b35c9', r: '#c2262e', b: '#1f55e0', g: '#0f7a45' },
  blocs: [
    [['Sa structure', 'Its structure'], '#ddd2fb', [1, 2, 3]],
    [['Ses réactions, ses noms', 'Its reactions, its names'], '#cbd8ff', [4, 5]],
    [['Autour de nous', 'Around us'], '#ffd9b8', [6]]
  ],
  scenes: [
    { id: 0, titre: ['L’énigme du C₆H₆', 'The puzzle of C₆H₆'], phrases: [
      ['Le benzène a six carbones, mais seulement {six}six H. L’hexane en a {quatorze}quatorze.', 'Benzene has six carbons, but only {six}six H. Hexane has {quatorze}fourteen.'],
      ['En 1865, Kekulé propose un {anneau}anneau où liaisons simples et doubles alternent. C’était presque ça.', 'In 1865, Kekulé proposed a {anneau}ring where single and double bonds alternate. It was almost right.']
    ] },
    { id: 1, titre: ['Six liaisons pareilles', 'Six equal bonds'], tag: ['139 pm', '139 pm'], phrases: [
      ['Une liaison simple mesure {long}154 picomètres, une double {court}134. L’anneau de Kekulé devrait donc être tordu.', 'A single bond measures {long}154 picometres, a double one {court}134. Kekulé’s ring should therefore be uneven.'],
      ['Mais les rayons X montrent un hexagone parfait : {egales}six liaisons de 139 picomètres.', 'But X-rays show a perfect hexagon: {egales}six bonds of 139 picometres.'],
      ['Chaque liaison est {entre}entre une simple et une double.', 'Each bond is {entre}between a single and a double.']
    ],
      ligne: [['Un picomètre, c’est un millième de milliardième de mètre.', 'A picometre is a millionth of a millionth of a metre.'], ['Tous les atomes sont dans un même plan, avec des angles de 120°.', 'All the atoms are in one plane, with angles of 120°.']],
      question: { q: ['Que prouvent les six longueurs égales?', 'What do the six equal lengths prove?'], choix: [['que toutes les liaisons sont simples', 'that all the bonds are single'], ['qu’il n’y a pas de vraies liaisons doubles fixes', 'that there are no true fixed double bonds'], ['que le benzène est un alcane', 'that benzene is an alkane']], bon: 1, oui: ['Oui! Une double serait plus courte que ses voisines.', 'Yes! A double bond would be shorter than its neighbours.'], non: [['Pas tout à fait. Une simple mesure 154 pm, pas 139.', 'Not quite. A single bond measures 154 pm, not 139.'], 0, ['Pas tout à fait. Un alcane de six carbones aurait bien plus de H.', 'Not quite. An alkane with six carbons would have many more H.']] } },
    { id: 2, titre: ['Un nuage d’électrons', 'A cloud of electrons'], tag: ['partagés', 'shared'], phrases: [
      ['Chaque carbone fait trois liaisons simples. Il lui reste {un}un électron, au-dessus et au-dessous de l’anneau.', 'Each carbon makes three single bonds. It has {un}one electron left, above and below the ring.'],
      ['Ces six électrons se fondent en un [v:{nuage}nuage], qui appartient à tout l’anneau.', 'These six electrons merge into a [v:{nuage}cloud] that belongs to the whole ring.'],
      ['C’est pourquoi on dessine souvent un {cercle}cercle au milieu.', 'This is why we often draw a {cercle}circle in the middle.']
    ],
      ligne: [['Un anneau avec un tel nuage est dit aromatique.', 'A ring with such a cloud is called aromatic.'], ['On dit aussi que les électrons sont délocalisés.', 'We also say that the electrons are delocalized.']],
      question: { q: ['Où sont les six électrons du nuage?', 'Where are the six electrons of the cloud?'], choix: [['entre deux carbones seulement', 'between two carbons only'], ['sur les hydrogènes', 'on the hydrogens'], ['au-dessus et au-dessous de tout l’anneau', 'above and below the whole ring']], bon: 2, oui: ['Oui! Ils appartiennent aux six carbones à la fois.', 'Yes! They belong to all six carbons at once.'], non: [['Pas tout à fait. Ce serait une liaison double ordinaire.', 'Not quite. That would be an ordinary double bond.'], ['Pas tout à fait. Les H n’ont que l’électron de leur liaison.', 'Not quite. The H only have the electron of their bond.'], 0] } },
    { id: 3, titre: ['Plus stable que prévu', 'More stable than expected'], tag: ['énergie', 'energy'], phrases: [
      ['Ajouter du dihydrogène à une liaison double libère {e118}118 kilojoules par mole. Pour trois, on attend {e354}354.', 'Adding hydrogen to one double bond releases {e118}118 kilojoules per mole. For three, we expect {e354}354.'],
      ['Le benzène n’en libère que {e206}206 : il était déjà bien plus {bas}bas.', 'Benzene releases only {e206}206: it was already much {bas}lower.'],
      ['Partager les électrons le rend plus stable, de près de {stable}150 kilojoules par mole.', 'Sharing the electrons makes it more stable, by almost {stable}150 kilojoules per mole.']
    ],
      ligne: [['Plus une molécule est basse en énergie, plus elle est stable.', 'The lower a molecule is in energy, the more stable it is.'], ['Les trois réactions finissent au même endroit : le cyclohexane.', 'The three reactions end at the same place: cyclohexane.']],
      predis: { avant: 1, vu: [1, 'e206'], q: ['Avec trois liaisons doubles, on attend 354 kJ/mol. Que mesure-t-on pour le benzène?', 'With three double bonds, we expect 354 kJ/mol. What is measured for benzene?'], choix: [['plus que prévu', 'more than expected'], ['exactement 354', 'exactly 354'], ['moins que prévu', 'less than expected']], bon: 2 },
      question: { q: ['Le benzène libère moins d’énergie que prévu parce qu’il…', 'Benzene releases less energy than expected because it…'], choix: [['est déjà plus bas en énergie', 'is already lower in energy'], ['contient moins de carbones', 'contains fewer carbons'], ['ne réagit pas du tout', 'does not react at all']], bon: 0, oui: ['Oui! Il part de plus bas, donc il descend moins.', 'Yes! It starts lower, so it drops less.'], non: [0, ['Pas tout à fait. Les deux anneaux ont six carbones.', 'Not quite. Both rings have six carbons.'], ['Pas tout à fait. Il réagit, mais il faut de la chaleur, de la pression et un catalyseur.', 'Not quite. It reacts, but it takes heat, pressure and a catalyst.']] } },
    { id: 4, titre: ['Il garde son anneau', 'It keeps its ring'], tag: ['substitution', 'substitution'], phrases: [
      ['Un alcène fait {disparait}disparaître la couleur du dibrome, car il l’additionne. Le benzène {non}ne le fait pas.', 'An alkene makes the colour of bromine {disparait}disappear, because it adds it. Benzene {non}does not.'],
      ['Avec un {cata}catalyseur, un Br {remplace}remplace un H. Le nuage reste intact : c’est une substitution.', 'With a {cata}catalyst, a Br {remplace}replaces an H. The cloud stays intact: it is a substitution.']
    ],
      ligne: [['Une addition briserait le nuage et coûterait 150 kJ/mol.', 'An addition would break the cloud and cost 150 kJ/mol.'], ['L’autre produit est le bromure d’hydrogène, HBr.', 'The other product is hydrogen bromide, HBr.']],
      question: { q: ['Benzène + Br₂, avec un catalyseur. Que se forme-t-il?', 'Benzene + Br₂, with a catalyst. What forms?'], choix: [['du 1,2-dibromocyclohexane', '1,2-dibromocyclohexane'], ['du bromobenzène et du HBr', 'bromobenzene and HBr'], ['du cyclohexane', 'cyclohexane']], bon: 1, oui: ['Oui! Un H est parti, un Br a pris sa place.', 'Yes! An H left, a Br took its place.'], non: [['Pas tout à fait. Ce serait une addition, et l’anneau perdrait son nuage.', 'Not quite. That would be an addition, and the ring would lose its cloud.'], 0, ['Pas tout à fait. Il faudrait ajouter du H₂, pas du Br₂.', 'Not quite. You would need to add H₂, not Br₂.']] } },
    { id: 5, titre: ['Nommer les dérivés', 'Naming the derivatives'], tag: ['1,2  1,3  1,4', '1,2  1,3  1,4'], phrases: [
      ['Avec un seul groupement, écris son nom devant « benzène » : voici le {chloro}chlorobenzène.', 'With a single group, write its name in front of “benzene”: here is {chloro}chlorobenzene.'],
      ['Avec deux, il faut des numéros : {un2}1,2 côte à côte, {un3}1,3 avec un écart, {un4}1,4 face à face.', 'With two, you need numbers: {un2}1,2 side by side, {un3}1,3 with a gap, {un4}1,4 face to face.'],
      ['Sur une longue chaîne, l’anneau devient une branche, le {phenyle}phényle : 2-phénylbutane.', 'On a long chain, the ring becomes a branch, {phenyle}phenyl: 2-phenylbutane.']
    ],
      ligne: [['Le méthylbenzène s’appelle aussi toluène.', 'Methylbenzene is also called toluene.'], ['Ces trois diméthylbenzènes sont des isomères.', 'These three dimethylbenzenes are isomers.']],
      question: { q: ['Deux Cl sont face à face sur l’anneau. Quel est le nom?', 'Two Cl are face to face on the ring. What is the name?'], choix: [['1,4-dichlorobenzène', '1,4-dichlorobenzene'], ['1,6-dichlorobenzène', '1,6-dichlorobenzene'], ['1,3-dichlorobenzène', '1,3-dichlorobenzene']], bon: 0, oui: ['Oui! Quatre, c’est exactement en face de un.', 'Yes! Four is exactly opposite one.'], non: [0, ['Pas tout à fait. Le carbone 6 touche le carbone 1 : ce serait 1,2.', 'Not quite. Carbon 6 touches carbon 1: it would be 1,2.'], ['Pas tout à fait. Compte les coins de 1 jusqu’à l’autre Cl.', 'Not quite. Count the corners from 1 to the other Cl.']] } },
    { id: 6, titre: ['Utile, et dangereux', 'Useful, and dangerous'], tag: ['santé', 'health'], phrases: [
      ['L’anneau est partout : dans la {vanille}vanilline, l’{ibu}ibuprofène et le {poly}polystyrène.', 'The ring is everywhere: in {vanille}vanillin, {ibu}ibuprofen and {poly}polystyrene.'],
      ['Mais le benzène lui-même est toxique. À la longue, il peut causer la {leucemie}leucémie.', 'But benzene itself is toxic. Over time, it can cause {leucemie}leukemia.'],
      ['Il y en a dans l’essence et la fumée de tabac. Ne laisse jamais un moteur tourner dans un {garage}garage attaché à la maison.', 'There is some in gasoline and tobacco smoke. Never let an engine run in a {garage}garage attached to the house.']
    ],
      ligne: [['Une molécule qui contient l’anneau n’est pas dangereuse pour autant.', 'A molecule that contains the ring is not dangerous just because of it.'], ['Selon Santé Canada, une maison avec garage attaché a environ trois fois plus de benzène dans l’air.', 'According to Health Canada, a house with an attached garage has about three times more benzene in its air.']],
      question: { q: ['Pourquoi le toluène a-t-il remplacé le benzène dans beaucoup de solvants?', 'Why did toluene replace benzene in many solvents?'], choix: [['il est plus léger', 'it is lighter'], ['il n’est pas classé cancérigène', 'it is not classified as carcinogenic'], ['il se dissout dans l’eau', 'it dissolves in water']], bon: 1, oui: ['Oui! Le corps le transforme autrement, grâce à son CH₃.', 'Yes! The body transforms it differently, thanks to its CH₃.'], non: [['Pas tout à fait. Il a un carbone de plus.', 'Not quite. It has one more carbon.'], 0, ['Pas tout à fait. Aucun des deux ne se mélange à l’eau.', 'Not quite. Neither mixes with water.']] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['Six carbones, six liaisons {egales}égales, et un {nuage}nuage de six électrons partagés.', 'Six carbons, six {egales}equal bonds, and a {nuage}cloud of six shared electrons.'],
      ['Ce nuage le rend très {stable}stable : il préfère la substitution à l’addition.', 'This cloud makes it very {stable}stable: it prefers substitution to addition.'],
      ['On le retrouve dans des milliers de molécules, où des {numeros}numéros disent la place de chaque groupement.', 'It is found in thousands of molecules, where {numeros}numbers tell the place of each group.']
    ] }
  ],
  buts: [
    ['dire en quoi le dessin de Kekulé n’est pas exact', 'say why Kekulé’s drawing is not exact', 1],
    ['décrire le nuage d’électrons du benzène', 'describe the electron cloud of benzene', 2],
    ['expliquer la stabilité du benzène avec des énergies', 'explain the stability of benzene with energies', 3],
    ['prévoir le produit d’une substitution', 'predict the product of a substitution', 4],
    ['nommer un benzène qui porte un ou deux groupements', 'name a benzene that carries one or two groups', 5],
    ['nommer un risque du benzène et une façon de s’en protéger', 'name a risk of benzene and a way to avoid it', 6]
  ],
  comprendre: [
    { id: 'dessins', titre: ['Deux dessins, une seule molécule', 'Two drawings, one molecule'], html: [
      '<p>Avec trois liaisons doubles, on peut dessiner l’anneau de deux façons, en décalant les doubles d’un cran. Aucune des deux n’est la vraie molécule. Elle ne saute pas de l’une à l’autre non plus : elle est entre les deux, tout le temps, comme le vert est entre le bleu et le jaune. Le cercle le dit mieux. On garde pourtant le dessin avec les trois doubles, car il permet de compter les électrons dans une réaction.</p>',
      '<p>With three double bonds, the ring can be drawn in two ways, by shifting the doubles by one place. Neither is the real molecule. It does not jump from one to the other either: it is between the two, all the time, as green is between blue and yellow. The circle says it better. We still keep the drawing with three doubles, because it lets us count electrons in a reaction.</p>'] },
    { id: 'energie', titre: ['Les trois énergies', 'The three energies'], html: [
      '<div class="defile"><table><thead><tr><th>Molécule + H₂</th><th>Liaisons doubles</th><th>Énergie prévue</th><th>Énergie mesurée</th></tr></thead><tbody><tr><th>cyclohexène</th><td>1</td><td></td><td>118 kJ/mol</td></tr><tr><th>cyclohexa-1,3-diène</th><td>2</td><td>236 kJ/mol</td><td>230 kJ/mol</td></tr><tr><th>benzène</th><td>« 3 »</td><td>354 kJ/mol</td><td>206 kJ/mol</td></tr></tbody></table></div><p>Pour deux liaisons doubles, la prévision est presque juste. Pour le benzène, il manque 354 − 206 = 148 kJ/mol. C’est la preuve chiffrée que ses liaisons ne sont pas de simples doubles.</p>',
      '<div class="defile"><table><thead><tr><th>Molecule + H₂</th><th>Double bonds</th><th>Expected energy</th><th>Measured energy</th></tr></thead><tbody><tr><th>cyclohexene</th><td>1</td><td></td><td>118 kJ/mol</td></tr><tr><th>cyclohexa-1,3-diene</th><td>2</td><td>236 kJ/mol</td><td>230 kJ/mol</td></tr><tr><th>benzene</th><td>“3”</td><td>354 kJ/mol</td><td>206 kJ/mol</td></tr></tbody></table></div><p>For two double bonds, the prediction is almost right. For benzene, 354 − 206 = 148 kJ/mol are missing. It is the proof in numbers that its bonds are not ordinary double bonds.</p>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Oublier les H.</b> Chaque coin libre de l’anneau porte un H, même s’il n’est pas dessiné.</li><li><b>Additionner du Br₂ au benzène.</b> Il fait une substitution, avec un catalyseur.</li><li><b>Confondre cyclohexane et benzène.</b> Sans cercle ni liaisons doubles, l’hexagone est un cyclohexane.</li><li><b>Prendre 1,5 pour une place.</b> Deux groupements en 1 et 5 se nomment 1,3 : choisis toujours les plus petits numéros.</li></ul>',
      '<ul><li><b>Forgetting the H.</b> Each free corner of the ring carries an H, even if it is not drawn.</li><li><b>Adding Br₂ to benzene.</b> It does a substitution, with a catalyst.</li><li><b>Mixing up cyclohexane and benzene.</b> Without a circle or double bonds, the hexagon is a cyclohexane.</li><li><b>Taking 1,5 for a place.</b> Two groups on 1 and 5 are named 1,3: always choose the lowest numbers.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'mesurer', titre: ['Mesure les liaisons', 'Measure the bonds'], texte: ['Touche une liaison pour connaître sa longueur.', 'Tap a bond to find its length.'] },
    { type: 'perso', id: 'placer', titre: ['Place les groupements', 'Place the groups'], texte: ['Choisis un groupement, puis touche un coin de l’anneau.', 'Choose a group, then tap a corner of the ring.'] },
    { type: 'perso', id: 'nommer', titre: ['Donne le nom', 'Give the name'], texte: ['Compte les coins par le chemin le plus court.', 'Count the corners along the shortest path.'] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['Le benzène a trois liaisons courtes et trois longues.', 'Benzene has three short bonds and three long ones.'], false, ['Les six mesurent 139 pm.', 'All six measure 139 pm.']],
      [['Le benzène est une molécule plate.', 'Benzene is a flat molecule.'], true, ['Ses douze atomes sont dans un même plan.', 'Its twelve atoms are in one plane.']],
      [['Le benzène fait disparaître la couleur du dibrome, comme un alcène.', 'Benzene makes the colour of bromine disappear, like an alkene.'], false, ['Sans catalyseur, il ne réagit pas.', 'Without a catalyst, it does not react.']],
      [['Toute molécule qui contient un anneau de benzène donne le cancer.', 'Every molecule that contains a benzene ring causes cancer.'], false, ['La vanilline et deux acides aminés de tes protéines en contiennent un.', 'Vanillin and some amino acids of your proteins contain one.']]] },
    { type: 'ecrit', titre: ['Explique avec tes mots', 'Explain in your own words'], items: [
      [['Deux flacons ont perdu leur étiquette : l’un contient du cyclohexène, l’autre du benzène. On ajoute un peu de dibrome orange dans chacun. Que vois-tu, et pourquoi?', 'Two flasks have lost their labels: one contains cyclohexene, the other benzene. A little orange bromine is added to each. What do you see, and why?'], ['Dans le flacon de cyclohexène, l’orange disparaît vite : le dibrome s’additionne sur la liaison double. Dans le benzène, l’orange reste. Une addition détruirait le nuage d’électrons partagés, qui rend la molécule plus stable de près de 150 kJ/mol. Sans catalyseur, il ne se passe donc rien.', 'In the cyclohexene flask, the orange disappears quickly: the bromine adds to the double bond. In benzene, the orange stays. An addition would destroy the cloud of shared electrons, which makes the molecule more stable by almost 150 kJ/mol. Without a catalyst, nothing happens.']]] }
  ],
  quiz: [
    { q: ['Quelle est la formule du benzène?', 'What is the formula of benzene?'], choix: [['C₆H₁₂', 'C₆H₁₂'], ['C₆H₆', 'C₆H₆'], ['C₆H₁₄', 'C₆H₁₄']], bon: 1, oui: ['Oui. Un H par carbone.', 'Yes. One H per carbon.'], non: ['C₆H₆, un H par carbone.', 'C₆H₆, one H per carbon.'], voir: 0 },
    { q: ['Une liaison du benzène mesure…', 'A bond of benzene measures…'], choix: [['134 pm', '134 pm'], ['154 pm', '154 pm'], ['139 pm', '139 pm']], bon: 2, oui: ['Oui. Entre une double et une simple.', 'Yes. Between a double and a single.'], non: ['139 pm, entre une double (134) et une simple (154).', '139 pm, between a double (134) and a single (154).'], voir: 1 },
    { q: ['Combien d’électrons forment le nuage?', 'How many electrons form the cloud?'], choix: [['six', 'six'], ['trois', 'three'], ['douze', 'twelve']], bon: 0, oui: ['Oui. Un par carbone.', 'Yes. One per carbon.'], non: ['Six, un par carbone.', 'Six, one per carbon.'], voir: 2 },
    { q: ['Que veut dire le cercle dans l’hexagone?', 'What does the circle in the hexagon mean?'], choix: [['un trou', 'a hole'], ['des électrons partagés par tout l’anneau', 'electrons shared by the whole ring'], ['un atome de plus', 'one more atom']], bon: 1, oui: ['Oui. Ils sont délocalisés.', 'Yes. They are delocalized.'], non: ['Des électrons partagés par tout l’anneau.', 'Electrons shared by the whole ring.'], voir: 2 },
    { q: ['Le partage des électrons rend le benzène plus stable d’environ…', 'Sharing the electrons makes benzene more stable by about…'], choix: [['150 kJ/mol', '150 kJ/mol'], ['15 kJ/mol', '15 kJ/mol'], ['1500 kJ/mol', '1500 kJ/mol']], bon: 0, oui: ['Oui. 354 moins 206.', 'Yes. 354 minus 206.'], non: ['Environ 150 kJ/mol : 354 moins 206.', 'About 150 kJ/mol: 354 minus 206.'], voir: 3 },
    { q: ['Dans une substitution sur le benzène…', 'In a substitution on benzene…'], choix: [['l’anneau s’ouvre', 'the ring opens'], ['deux Br s’ajoutent', 'two Br are added'], ['un H est remplacé', 'an H is replaced']], bon: 2, oui: ['Oui. L’anneau et son nuage restent.', 'Yes. The ring and its cloud stay.'], non: ['Un H est remplacé, et l’anneau reste intact.', 'An H is replaced, and the ring stays intact.'], voir: 4 },
    { q: ['Deux CH₃ sont sur les carbones 1 et 5. Quel est le bon nom?', 'Two CH₃ are on carbons 1 and 5. What is the right name?'], choix: [['1,3-diméthylbenzène', '1,3-dimethylbenzene'], ['1,5-diméthylbenzène', '1,5-dimethylbenzene'], ['1,4-diméthylbenzène', '1,4-dimethylbenzene']], bon: 0, oui: ['Oui. On compte par le chemin le plus court.', 'Yes. We count along the shortest path.'], non: ['1,3-diméthylbenzène : on compte par le chemin le plus court.', '1,3-dimethylbenzene: we count along the shortest path.'], voir: 5 },
    { q: ['Quel geste réduit le benzène dans l’air d’une maison?', 'Which action reduces benzene in the air of a house?'], choix: [['allumer une bougie parfumée', 'lighting a scented candle'], ['garder l’essence dans la cuisine', 'keeping gasoline in the kitchen'], ['ne pas laisser tourner l’auto dans le garage', 'not letting the car run in the garage']], bon: 2, oui: ['Oui. L’air du garage passe dans la maison.', 'Yes. The air of the garage gets into the house.'], non: ['Ne pas laisser tourner l’auto dans le garage, car son air passe dans la maison.', 'Not letting the car run in the garage, because its air gets into the house.'], voir: 6 }
  ],
  loin: [
    { id: 'faraday', titre: ['De l’huile de baleine à Kekulé', 'From whale oil to Kekulé'], html: [
      '<p>En 1825, à Londres, on s’éclairait avec un gaz tiré d’huile de baleine ou de poisson. Un liquide se déposait au fond des bouteilles, et la compagnie a demandé à Michael Faraday ce que c’était. Il l’a purifié en le gelant et en le distillant : c’était le benzène. Il a fallu quarante ans pour proposer sa forme. August Kekulé a raconté, bien plus tard, avoir vu en rêve un serpent qui se mordait la queue. Personne ne sait si l’histoire est vraie.</p>',
      '<p>In 1825, in London, people lit their homes with a gas made from whale or fish oil. A liquid settled at the bottom of the bottles, and the company asked Michael Faraday what it was. He purified it by freezing and distilling it: it was benzene. It took forty years to propose its shape. August Kekulé told, much later, that he had dreamed of a snake biting its own tail. Nobody knows if the story is true.</p>'] },
    { id: 'lonsdale', titre: ['Kathleen Lonsdale voit l’anneau', 'Kathleen Lonsdale sees the ring'], html: [
      '<p>En 1929, Kathleen Lonsdale a dirigé des rayons X sur un cristal d’hexaméthylbenzène, un cousin solide du benzène, et mesuré les taches qu’ils laissaient. Ses calculs, faits à la main, ont montré un hexagone plat aux côtés égaux. La question était réglée après 64 ans de débats. En 1945, elle a été l’une des deux premières femmes élues à la Royal Society de Londres.</p>',
      '<p>In 1929, Kathleen Lonsdale aimed X-rays at a crystal of hexamethylbenzene, a solid cousin of benzene, and measured the spots they left. Her calculations, done by hand, showed a flat hexagon with equal sides. The question was settled after 64 years of debate. In 1945, she was one of the first two women elected to the Royal Society of London.</p>'] }
  ],
  sources: [
    ['OpenStax, Organic Chemistry, 15.2 Structure and Stability of Benzene', 'https://openstax.org/books/organic-chemistry/pages/15-2-structure-and-stability-of-benzene'],
    ['Santé Canada, Document de conseils sur le benzène dans l’air intérieur résidentiel (en anglais)', 'https://www.canada.ca/en/health-canada/services/publications/healthy-living/guidance-benzene-residential-indoor-air.html'],
    ['The Royal Institution, Benzene at 200', 'https://www.rigb.org/node/6115'],
    ['Hackaday, Kathleen Lonsdale saw through the structure of benzene', 'https://hackaday.com/2021/06/29/kathleen-lonsdale-saw-through-the-structure-of-benzene'],
    ['UK Government, Toluene: toxicological overview', 'https://www.gov.uk/government/publications/toluene-information-for-the-public-toxicology-and-incident-management/toluene-toxicological-overview'],
    ['University of Bristol, Molecule of the Month, Benzene', 'https://www.chm.bris.ac.uk/motm/benzene/benzenev.htm']
  ],
  dire: { fr: {}, en: { 'alternate': 'alternait' } }
};
