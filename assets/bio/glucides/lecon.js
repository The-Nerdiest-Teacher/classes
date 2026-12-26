const LECON = {
  volet: 'B', rang: 30, outils: 'biochimie',
  titre: ['Les glucides', 'Carbohydrates'], court: ['Les glucides', 'Carbohydrates'],
  intro: ['Le pain et le bois sont faits du même sucre. Une seule liaison placée autrement, et l’un te nourrit pendant que l’autre porte un arbre.', 'Bread and wood are made of the same sugar. A single bond placed differently, and one feeds you while the other holds up a tree.'],
  codes: 'B1.1, B2.2, B2.5',
  vignette: [5, 1, 'fibres'],
  couleurs: { a: '#1f55e0', b: '#b4540a', o: '#c2262e', g: '#12794a' },
  blocs: [
    [['Un sucre', 'One sugar'], '#cfe0ff', [1, 2]],
    [['Deux sucres', 'Two sugars'], '#ffe6b8', [3]],
    [['Des milliers de sucres', 'Thousands of sugars'], '#dff0c8', [4, 5]]
  ],
  scenes: [
    { id: 0, titre: ['Les glucides', 'Carbohydrates'], phrases: [
      ['Voici du {pain}pain, et voici du {bois}bois. Tu peux manger l’un, pas l’autre.', 'Here is some {pain}bread, and here is some {bois}wood. You can eat one, not the other.'],
      ['Pourtant, les deux sont faits de longues chaînes du même sucre, le {glucose}glucose.', 'Yet both are made of long chains of the same sugar, {glucose}glucose.'],
      ['Qu’est-ce qui {change}change?', 'So what is {change}different?']
    ] },
    { id: 1, titre: ['Le glucose, en chaîne puis en anneau', 'Glucose, from chain to ring'], tag: ['anneau', 'ring'], phrases: [
      ['Le glucose a six {carbones}carbones. Cinq d’entre eux portent un groupement {oh}OH, alors il se dissout très bien dans l’eau.', 'Glucose has six {carbones}carbons. Five of them carry an {oh}OH group, so it dissolves very well in water.'],
      ['Le premier porte un {co}carbonyle. Dans l’eau, la chaîne se {plie}plie, et le carbone 5 vient s’{attache}attacher au premier par son oxygène.', 'The first one carries a {co}carbonyl. In water, the chain {plie}bends, and carbon 5 {attache}attaches to the first one through its oxygen.'],
      ['La chaîne devient un [w:{anneau}anneau], qu’on dessine souvent comme un {hexa}hexagone.', 'The chain becomes a [w:{anneau}ring], often drawn as a {hexa}hexagon.']
    ],
      ligne: [['Le carbone 1 rejoint l’oxygène du carbone 5.', 'Carbon 1 joins the oxygen of carbon 5.'], ['Presque tout le glucose de ton sang est en anneau.', 'Almost all the glucose in your blood is in ring form.']],
      question: { q: ['Pourquoi le glucose se dissout-il si bien dans l’eau?', 'Why does glucose dissolve so well in water?'], choix: [['ses OH forment des liaisons hydrogène avec l’eau', 'its OH groups form hydrogen bonds with water'], ['il a six carbones', 'it has six carbons'], ['il est chargé', 'it is charged']], bon: 0, oui: ['Oui! Chaque OH attire des molécules d’eau.', 'Yes! Each OH attracts water molecules.'], non: [0, ['Pas tout à fait. L’hexane a six carbones et ne se dissout pas. Regarde les groupements.', 'Not quite. Hexane has six carbons and does not dissolve. Look at the functional groups.'], ['Pas tout à fait. Le glucose est neutre. Regarde ses groupements OH.', 'Not quite. Glucose is neutral. Look at its OH groups.']] } },
    { id: 2, titre: ['Même formule, autres formes', 'Same formula, other shapes'], tag: ['alpha et bêta', 'alpha and beta'], phrases: [
      ['Quand l’anneau se ferme, le OH du carbone 1 se place vers le {bas}bas ou vers le {haut}haut.', 'When the ring closes, the OH of carbon 1 ends up pointing {bas}down or {haut}up.'],
      ['Vers le bas, c’est le glucose [a:{alpha}alpha]. Vers le haut, c’est le glucose [b:{beta}bêta]. Garde bien cette différence en tête.', 'Down is [a:{alpha}alpha] glucose. Up is [b:{beta}beta] glucose. Keep this difference in mind.'],
      ['Le {gal}galactose et le {fru}fructose ont aussi 6 carbones, 12 hydrogènes et 6 oxygènes, placés autrement. Ce sont des [w:{iso}isomères].', '{gal}Galactose and {fru}fructose also have 6 carbons, 12 hydrogens and 6 oxygens, arranged differently. They are [w:{iso}isomers].']
    ],
      ligne: [['Le OH du carbone 1 pointe vers le bas ou vers le haut.', 'The OH of carbon 1 points down or up.'], ['Un petit détail qui décidera de la forme des chaînes.', 'A small detail that will decide the shape of the chains.']],
      question: { q: ['Quelle est la différence entre le glucose et le galactose?', 'What is the difference between glucose and galactose?'], choix: [['le galactose a un carbone de plus', 'galactose has one more carbon'], ['le OH du carbone 4 pointe de l’autre côté', 'the OH of carbon 4 points the other way'], ['le galactose n’a pas d’oxygène', 'galactose has no oxygen']], bon: 1, oui: ['Oui! Un seul OH change de côté.', 'Yes! Only one OH changes sides.'], non: [['Pas tout à fait. Les deux ont la même formule.', 'Not quite. Both have the same formula.'], 0, ['Pas tout à fait. Tous les sucres ont de l’oxygène.', 'Not quite. All sugars contain oxygen.']] } },
    { id: 3, titre: ['Deux sucres liés', 'Two sugars joined'], tag: ['disaccharides', 'disaccharides'], phrases: [
      ['Un sucre seul est un [w:{mono}monosaccharide]. Deux sucres se lient par condensation, et une molécule d’{eau}eau sort.', 'A single sugar is a [w:{mono}monosaccharide]. Two sugars join by condensation, and a {eau}water molecule comes out.'],
      ['On obtient un [w:{di}disaccharide]. La liaison entre deux sucres s’appelle une liaison {glyco}glycosidique.', 'The result is a [w:{di}disaccharide]. The bond between two sugars is called a {glyco}glycosidic bond.'],
      ['Glucose et fructose donnent le {sacch}saccharose, le sucre de table. {l1}Galactose et glucose donnent le {lact}lactose du lait. {m1}Deux glucoses donnent le {malt}maltose.', 'Glucose and fructose make {sacch}sucrose, table sugar. {l1}Galactose and glucose make the {lact}lactose in milk. {m1}Two glucoses make {malt}maltose.']
    ],
      ligne: [['Un pont d’oxygène relie deux anneaux.', 'An oxygen bridge connects two rings.'], ['Ton intestin doit couper ce pont avant d’absorber le sucre.', 'Your intestine must cut this bridge before it can absorb the sugar.']],
      predis: { avant: 1, vu: [1, 'glyco'], q: ['Deux molécules C₆H₁₂O₆ se lient. Quelle est la formule du résultat?', 'Two C₆H₁₂O₆ molecules join. What is the formula of the result?'], choix: [['C₁₂H₂₄O₁₂', 'C₁₂H₂₄O₁₂'], ['C₁₂H₂₂O₁₁', 'C₁₂H₂₂O₁₁'], ['C₆H₁₂O₆', 'C₆H₁₂O₆']], bon: 1 },
      question: { q: ['Une personne ne fabrique plus de lactase. Que devient le lactose qu’elle boit?', 'A person no longer makes lactase. What happens to the lactose they drink?'], choix: [['il entre entier dans le sang', 'it enters the blood whole'], ['il devient du saccharose', 'it becomes sucrose'], ['il reste dans l’intestin', 'it stays in the intestine']], bon: 2, oui: ['Oui! Les bactéries de l’intestin s’en nourrissent et produisent des gaz.', 'Yes! Gut bacteria feed on it and produce gas.'], non: [['Pas tout à fait. L’intestin n’absorbe que les sucres simples.', 'Not quite. The intestine only absorbs single sugars.'], ['Pas tout à fait. Rien ne remplace le galactose par du fructose.', 'Not quite. Nothing replaces galactose with fructose.'], 0] } },
    { id: 4, titre: ['L’amidon et le glycogène', 'Starch and glycogen'], tag: ['réserves', 'storage'], phrases: [
      ['La plante lie des glucoses [a:{alpha}alpha] par centaines. La chaîne s’enroule en {helice}hélice : c’est l’[w:{amidon}amidon].', 'Plants join [a:{alpha}alpha] glucoses by the hundreds. The chain winds into a {helice}helix: this is [w:{amidon}starch].'],
      ['Tes réserves à toi sont dans le {foie}foie et les muscles. C’est le [w:{glycogene}glycogène], fait lui aussi de glucose alpha, mais avec beaucoup de {branches}branches.', 'Your own stores are in the {foie}liver and the muscles. They are [w:{glycogene}glycogen], also made of alpha glucose, but with many {branches}branches.'],
      ['Tu te mets à courir : à chaque {bout}bout, une enzyme libère un glucose. Plus il y a de branches, plus c’est {rapide}rapide.', 'You start running: at each {bout}end, an enzyme frees one glucose. The more branches there are, the {rapide}faster it goes.']
    ],
      ligne: [['Les enzymes retirent les glucoses par les bouts.', 'Enzymes remove glucoses from the ends.'], ['La pomme de terre et ton foie stockent la même molécule.', 'A potato and your liver store the same molecule.']],
      question: { q: ['Pourquoi stocker du glycogène plutôt que des glucoses libres?', 'Why store glycogen rather than free glucose?'], choix: [['le glycogène a plus d’énergie par glucose', 'glycogen has more energy per glucose'], ['des glucoses libres feraient entrer beaucoup d’eau dans la cellule', 'free glucose would draw a lot of water into the cell'], ['le glucose libre s’évapore', 'free glucose evaporates']], bon: 1, oui: ['Oui! C’est l’osmose : une grosse molécule compte comme une seule.', 'Yes! This is osmosis: one big molecule counts as a single one.'], non: [['Pas tout à fait. C’est presque la même énergie. Pense à l’osmose.', 'Not quite. The energy is almost the same. Think of osmosis.'], 0, ['Pas tout à fait. Le glucose est un solide. Pense à l’osmose.', 'Not quite. Glucose is a solid. Think of osmosis.']] } },
    { id: 5, titre: ['La cellulose', 'Cellulose'], tag: ['structure', 'structure'], phrases: [
      ['Avec des glucoses [b:{beta}bêta], il faut en {retourner}retourner un sur deux pour les lier. La chaîne reste toute {droite}droite.', 'With [b:{beta}beta] glucoses, every second one has to be {retourner}flipped to be joined. The chain stays perfectly {droite}straight.'],
      ['Les chaînes se collent par des liaisons {hydro}hydrogène et forment des {fibres}fibres très solides : le bois, le coton, le papier. C’est la [w:{cellulose}cellulose].', 'The chains stick together by {hydro}hydrogen bonds and form very strong {fibres}fibres: wood, cotton, paper. This is [w:{cellulose}cellulose].'],
      ['Ton amylase est faite pour la liaison [a:{va}alpha]. La liaison [b:{vb}bêta] n’a pas la bonne forme : tu ne peux pas digérer le bois.', 'Your amylase is built for the [a:{va}alpha] bond. The [b:{vb}beta] bond does not have the right shape: you cannot digest wood.']
    ],
      ligne: [['Un glucose sur deux est à l’envers.', 'Every second glucose is upside down.'], ['Un arbre de cent mètres tient debout grâce à du sucre.', 'A hundred-metre tree stands up thanks to sugar.']],
      predis: { avant: 2, vu: [2, 'vb'], q: ['L’amylase coupe l’amidon. Coupera-t-elle la cellulose?', 'Amylase cuts starch. Will it cut cellulose?'], choix: [['oui, c’est le même glucose', 'yes, it is the same glucose'], ['oui, mais lentement', 'yes, but slowly'], ['non', 'no']], bon: 2 },
      question: { q: ['Une vache vit d’herbe. Comment digère-t-elle la cellulose?', 'A cow lives on grass. How does it digest cellulose?'], choix: [['des microbes de sa panse ont l’enzyme qu’il faut', 'microbes in its rumen have the right enzyme'], ['elle mâche assez longtemps', 'it chews long enough'], ['son amylase est plus forte', 'its amylase is stronger']], bon: 0, oui: ['Oui! Ces microbes fabriquent de la cellulase.', 'Yes! These microbes make cellulase.'], non: [0, ['Pas tout à fait. Mâcher casse les fibres, pas les liaisons bêta.', 'Not quite. Chewing breaks the fibres, not the beta bonds.'], ['Pas tout à fait. Aucune amylase ne reconnaît la liaison bêta.', 'Not quite. No amylase recognizes the beta bond.']] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['Le même glucose, trois façons de le lier. L’{amidon}amidon et le {glycogene}glycogène se défont vite : ce sont des réserves d’énergie.', 'The same glucose, joined in three ways. {amidon}Starch and {glycogene}glycogen come apart quickly: they store energy.'],
      ['La {cellulose}cellulose résiste : elle donne sa forme à la plante. C’est la {forme}forme de la molécule qui décide de son rôle.', '{cellulose}Cellulose resists: it gives the plant its shape. The {forme}shape of the molecule decides its role.']
    ] }
  ],
  buts: [
    ['montrer comment le glucose devient un anneau', 'show how glucose becomes a ring', 1],
    ['distinguer le glucose alpha du glucose bêta', 'tell alpha glucose from beta glucose', 2],
    ['nommer les trois disaccharides et leurs sucres', 'name the three disaccharides and their sugars', 3],
    ['relier la forme de l’amidon et du glycogène à leur rôle', 'connect the shape of starch and glycogen to their role', 4],
    ['expliquer pourquoi tu ne digères pas la cellulose', 'explain why you cannot digest cellulose', 5]
  ],
  comprendre: [
    { id: 'tableau', titre: ['Les polysaccharides', 'The polysaccharides'], html: [
      '<div class="defile"><table><thead><tr><th></th><th>Sucre</th><th>Forme</th><th>Où</th><th>Rôle</th></tr></thead><tbody><tr><th>Amidon</th><td>glucose alpha</td><td>hélice, quelques branches</td><td>pomme de terre, riz, blé</td><td>réserve d’énergie de la plante</td></tr><tr><th>Glycogène</th><td>glucose alpha</td><td>très ramifié</td><td>foie, muscles</td><td>réserve d’énergie de l’animal</td></tr><tr><th>Cellulose</th><td>glucose bêta</td><td>chaînes droites, collées en fibres</td><td>paroi des cellules végétales</td><td>structure</td></tr><tr><th>Chitine</th><td>glucose bêta modifié, avec de l’azote</td><td>chaînes droites, collées en fibres</td><td>carapace des insectes, champignons</td><td>structure</td></tr></tbody></table></div>',
      '<div class="defile"><table><thead><tr><th></th><th>Sugar</th><th>Shape</th><th>Where</th><th>Role</th></tr></thead><tbody><tr><th>Starch</th><td>alpha glucose</td><td>helix, a few branches</td><td>potato, rice, wheat</td><td>energy store of plants</td></tr><tr><th>Glycogen</th><td>alpha glucose</td><td>highly branched</td><td>liver, muscles</td><td>energy store of animals</td></tr><tr><th>Cellulose</th><td>beta glucose</td><td>straight chains, stuck together in fibres</td><td>plant cell wall</td><td>structure</td></tr><tr><th>Chitin</th><td>modified beta glucose, with nitrogen</td><td>straight chains, stuck together in fibres</td><td>insect shells, fungi</td><td>structure</td></tr></tbody></table></div>'] },
    { id: 'anneau', titre: ['Lire un anneau de glucose', 'Reading a glucose ring'], html: [
      '<ol><li>Trouve l’oxygène de l’anneau, en haut à droite.</li><li>Le carbone juste après, à droite, est le carbone 1.</li><li>Compte dans le sens des aiguilles d’une montre : 2 et 3 en bas, 4 à gauche, 5 en haut.</li><li>Le carbone 6 est au-dessus du 5, hors de l’anneau.</li><li>Regarde le OH du carbone 1 : en bas, alpha; en haut, bêta.</li></ol>',
      '<ol><li>Find the oxygen in the ring, at the upper right.</li><li>The carbon right after it, on the right, is carbon 1.</li><li>Count clockwise: 2 and 3 at the bottom, 4 on the left, 5 at the top.</li><li>Carbon 6 is above carbon 5, outside the ring.</li><li>Look at the OH of carbon 1: down is alpha, up is beta.</li></ol>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Tous les glucides ne goûtent pas sucré.</b> L’amidon et la cellulose n’ont presque pas de goût.</li><li><b>Les fibres ne sont pas inutiles.</b> Tu ne les digères pas, mais elles nourrissent les bactéries de ton intestin et aident les aliments à avancer.</li><li><b>Un hexagone cache des atomes.</b> Chaque sommet est un carbone, sauf celui où l’on écrit O.</li><li><b>Isomère ne veut pas dire identique.</b> Tes enzymes ne confondent pas le glucose et le galactose.</li></ul>',
      '<ul><li><b>Not all carbohydrates taste sweet.</b> Starch and cellulose have almost no taste.</li><li><b>Fibre is not useless.</b> You do not digest it, but it feeds your gut bacteria and helps food move along.</li><li><b>A hexagon hides atoms.</b> Each corner is a carbon, except the one marked O.</li><li><b>Isomer does not mean identical.</b> Your enzymes never confuse glucose with galactose.</li></ul>'] }
  ],
  exercices: [
    { type: 'nommer', titre: ['L’anneau du glucose', 'The glucose ring'], texte: ['Place chaque nom sur la molécule.', 'Place each name on the molecule.'], image: 'plan', points: [
      [1.23, .93, ['oxygène de l’anneau', 'oxygen of the ring'], ['Il vient du carbone 5.', 'It comes from carbon 5.']],
      [2.54, -.35, ['carbone 1', 'carbon 1'], ['Il portait le carbonyle dans la chaîne ouverte.', 'It carried the carbonyl in the open chain.']],
      [2.54, -1.83, ['OH qui dit alpha ou bêta', 'OH that tells alpha from beta'], ['Ici il est en bas : c’est du glucose alpha.', 'Here it points down: this is alpha glucose.']],
      [-2.54, -.35, ['carbone 4', 'carbon 4'], ['Il se lie au glucose suivant dans l’amidon.', 'It bonds to the next glucose in starch.']],
      [-1.23, 2.4, ['carbone 6', 'carbon 6'], ['Il est hors de l’anneau.', 'It is outside the ring.']]] },
    { type: 'trier', titre: ['Un, deux ou beaucoup?', 'One, two or many?'], texte: ['Compte les sucres liés ensemble.', 'Count the sugars joined together.'], boites: [['monosaccharide', 'monosaccharide'], ['disaccharide', 'disaccharide'], ['polysaccharide', 'polysaccharide']], items: [
      [['glucose', 'glucose'], 0, ['Un seul anneau.', 'A single ring.']],
      [['saccharose', 'sucrose'], 1, ['Glucose et fructose.', 'Glucose and fructose.']],
      [['amidon', 'starch'], 2, ['Des centaines de glucoses.', 'Hundreds of glucoses.']],
      [['fructose', 'fructose'], 0, ['Un seul anneau, à cinq côtés.', 'A single ring, with five sides.']],
      [['lactose', 'lactose'], 1, ['Galactose et glucose.', 'Galactose and glucose.']],
      [['cellulose', 'cellulose'], 2, ['Des milliers de glucoses.', 'Thousands of glucoses.']],
      [['glycogène', 'glycogen'], 2, ['Des milliers de glucoses, avec des branches.', 'Thousands of glucoses, with branches.']],
      [['désoxyribose', 'deoxyribose'], 0, ['Le sucre de l’ADN, un seul anneau.', 'The sugar in DNA, a single ring.']]] },
    { type: 'trier', titre: ['Alpha ou bêta?', 'Alpha or beta?'], texte: ['Quel glucose forme ces chaînes?', 'Which glucose forms these chains?'], boites: [['glucose alpha', 'alpha glucose'], ['glucose bêta', 'beta glucose']], items: [
      [['une chaîne en hélice', 'a chain wound into a helix'], 0, ['C’est l’amidon.', 'This is starch.']],
      [['une feuille de papier', 'a sheet of paper'], 1, ['Le papier est fait de cellulose.', 'Paper is made of cellulose.']],
      [['les réserves du foie', 'the stores in the liver'], 0, ['C’est le glycogène.', 'This is glycogen.']],
      [['un glucose sur deux à l’envers', 'every second glucose upside down'], 1, ['C’est la cellulose.', 'This is cellulose.']],
      [['un bol de riz', 'a bowl of rice'], 0, ['Le riz contient de l’amidon.', 'Rice contains starch.']],
      [['un t-shirt en coton', 'a cotton t-shirt'], 1, ['Le coton est de la cellulose presque pure.', 'Cotton is almost pure cellulose.']]] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['Le glucose et le fructose ont la même formule.', 'Glucose and fructose have the same formula.'], true, ['Ce sont des isomères : C₆H₁₂O₆.', 'They are isomers: C₆H₁₂O₆.']],
      [['Le glycogène est plus ramifié que l’amidon.', 'Glycogen is more branched than starch.'], true, ['Il a une branche tous les 8 à 12 glucoses.', 'It has a branch every 8 to 12 glucoses.']],
      [['La cellulose résiste parce que son glucose a un carbone de plus.', 'Cellulose resists because its glucose has one more carbon.'], false, ['C’est le même glucose. Seul le OH du carbone 1 change de côté.', 'It is the same glucose. Only the OH of carbon 1 changes sides.']]] },
    { type: 'ecrit', titre: ['Explique avec tes mots', 'Explain in your own words'], items: [
      [['Garde un morceau de pain dans ta bouche pendant deux minutes : il devient un peu sucré. Pourquoi?', 'Keep a piece of bread in your mouth for two minutes: it starts to taste a little sweet. Why?'], ['L’amylase de la salive coupe l’amidon, qui n’a pas de goût, en maltose. Le maltose est un disaccharide, et il goûte sucré.', 'The amylase in saliva cuts starch, which has no taste, into maltose. Maltose is a disaccharide, and it tastes sweet.']],
      [['La veille d’un marathon, beaucoup de gens mangent des pâtes. Que cherchent-ils à remplir, et avec quoi?', 'The day before a marathon, many people eat pasta. What are they trying to fill, and with what?'], ['Les pâtes contiennent de l’amidon. La digestion le coupe en glucose, que le foie et les muscles assemblent en glycogène. Pendant la course, les muscles libèrent ce glucose.', 'Pasta contains starch. Digestion cuts it into glucose, which the liver and muscles assemble into glycogen. During the race, the muscles free this glucose.']]] }
  ],
  quiz: [
    { q: ['Que devient le glucose dans l’eau?', 'What happens to glucose in water?'], choix: [['il se referme en anneau', 'it closes into a ring'], ['il perd ses carbones', 'it loses its carbons'], ['il devient de l’amidon', 'it becomes starch']], bon: 0, oui: ['Oui. Le carbone 1 rejoint l’oxygène du carbone 5.', 'Yes. Carbon 1 joins the oxygen of carbon 5.'], non: ['Il se referme en anneau.', 'It closes into a ring.'], voir: 1 },
    { q: ['Dans le glucose alpha, le OH du carbone 1 pointe…', 'In alpha glucose, the OH of carbon 1 points…'], choix: [['vers le haut', 'up'], ['vers le bas', 'down'], ['vers le carbone 6', 'toward carbon 6']], bon: 1, oui: ['Oui. Vers le haut, ce serait le glucose bêta.', 'Yes. Up would be beta glucose.'], non: ['Il pointe vers le bas. Vers le haut, c’est le glucose bêta.', 'It points down. Up is beta glucose.'], voir: 2 },
    { q: ['Deux molécules de même formule, mais dont les atomes sont placés autrement, sont des…', 'Two molecules with the same formula but with atoms arranged differently are…'], choix: [['polymères', 'polymers'], ['enzymes', 'enzymes'], ['isomères', 'isomers']], bon: 2, oui: ['Oui. Comme le glucose et le fructose.', 'Yes. Like glucose and fructose.'], non: ['Ce sont des isomères.', 'They are isomers.'], voir: 2 },
    { q: ['Le lactose est fait de…', 'Lactose is made of…'], choix: [['deux glucoses', 'two glucoses'], ['galactose et glucose', 'galactose and glucose'], ['glucose et fructose', 'glucose and fructose']], bon: 1, oui: ['Oui. Il est dans le lait.', 'Yes. It is found in milk.'], non: ['Le lactose est fait de galactose et de glucose.', 'Lactose is made of galactose and glucose.'], voir: 3 },
    { q: ['Combien de molécules d’eau sortent quand un disaccharide se forme?', 'How many water molecules come out when a disaccharide forms?'], choix: [['une', 'one'], ['deux', 'two'], ['aucune', 'none']], bon: 0, oui: ['Oui. C’est une condensation.', 'Yes. This is a condensation.'], non: ['Une seule : une liaison, une molécule d’eau.', 'Just one: one bond, one water molecule.'], voir: 3 },
    { q: ['Où stockes-tu surtout ton glycogène?', 'Where do you mainly store your glycogen?'], choix: [['dans les os et la peau', 'in the bones and skin'], ['dans le sang', 'in the blood'], ['dans le foie et les muscles', 'in the liver and the muscles']], bon: 2, oui: ['Oui. Le foie s’en sert pour régler la glycémie.', 'Yes. The liver uses it to adjust blood sugar.'], non: ['Dans le foie et les muscles.', 'In the liver and the muscles.'], voir: 4 },
    { q: ['À quoi servent les nombreuses branches du glycogène?', 'What are the many branches of glycogen for?'], choix: [['à le rendre plus solide', 'to make it stronger'], ['à libérer du glucose par plusieurs bouts à la fois', 'to free glucose from many ends at once'], ['à le rendre sucré', 'to make it sweet']], bon: 1, oui: ['Oui. C’est utile quand tu te mets à courir.', 'Yes. This helps when you start running.'], non: ['Plus il y a de bouts, plus le glucose sort vite.', 'The more ends there are, the faster glucose comes out.'], voir: 4 },
    { q: ['Pourquoi les chaînes de cellulose restent-elles droites?', 'Why do cellulose chains stay straight?'], choix: [['un glucose sur deux est retourné', 'every second glucose is flipped'], ['elles sont très courtes', 'they are very short'], ['elles contiennent du fer', 'they contain iron']], bon: 0, oui: ['Oui. Ensuite, elles se collent en fibres.', 'Yes. They then stick together into fibres.'], non: ['Un glucose sur deux est retourné, et la chaîne reste droite.', 'Every second glucose is flipped, and the chain stays straight.'], voir: 5 }
  ],
  loin: [
    { id: 'chitine', titre: ['Une carapace en sucre', 'A shell made of sugar'], html: [
      '<p>La carapace du homard, celle des insectes et la paroi des champignons sont faites de chitine. C’est une cousine de la cellulose : des glucoses bêta où un OH est remplacé par un groupement qui contient de l’azote. Les chaînes se collent encore plus fort. On en fait des fils de chirurgie que le corps défait tout seul une fois la plaie guérie.</p>',
      '<p>Lobster shells, insect shells and the walls of fungi are made of chitin. It is a cousin of cellulose: beta glucoses in which one OH is replaced by a group that contains nitrogen. The chains stick together even more tightly. It is used to make surgical thread that the body breaks down by itself once the wound has healed.</p>'] },
    { id: 'patate', titre: ['Une pomme de terre qui sucre', 'A potato that turns sweet'], html: [
      '<p>Au réfrigérateur, une pomme de terre coupe peu à peu son amidon en sucres simples. À la friture, ces sucres réagissent avec des acides aminés et la frite brunit trop. C’est pourquoi on garde les pommes de terre au frais, mais pas au froid.</p>',
      '<p>In the refrigerator, a potato slowly cuts its starch into simple sugars. When it is fried, these sugars react with amino acids and the fries brown too much. This is why potatoes are kept cool, but not cold.</p>'] }
  ],
  sources: [
    ['OpenStax, Biology 2e, 3.2 Carbohydrates', 'https://openstax.org/books/biology-2e/pages/3-2-carbohydrates'],
    ['OpenStax, Biology 2e, 3.1 Synthesis of Biological Macromolecules', 'https://openstax.org/books/biology-2e/pages/3-1-synthesis-of-biological-macromolecules']
  ],
  dire: { fr: { 'monosaccharide': 'monossacaride', 'disaccharide': 'dissacaride', 'disaccharides': 'dissacarides' }, en: { 'winds': 'wineds' } }
};
