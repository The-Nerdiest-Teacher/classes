const LECON = {
  volet: 'C', rang: 60, outils: 'structure',
  titre: ['Les structures de Lewis', 'Lewis structures'], court: ['Lewis', 'Lewis'],
  intro: ['Des lettres, des points et des traits : un dessin simple qui montre comment les atomes d’une molécule partagent leurs électrons.', 'Letters, dots and lines: a simple drawing that shows how the atoms of a molecule share their electrons.'],
  codes: 'C1.4, C2.2, C2.6',
  vignette: [3, 1, 'doubles'],
  couleurs: { l: '#7a4fd6', p: '#1f55e0', m: '#c2261e' },
  blocs: [
    [['Construire', 'Building'], '#c6d4ff', [1, 2, 3, 4]],
    [['Choisir', 'Choosing'], '#c9efd9', [5, 6]],
    [['Les exceptions', 'Exceptions'], '#ffe6b8', [7]]
  ],
  scenes: [
    { id: 0, titre: ['Le gaz qui ne réagit pas', 'The gas that does not react'], phrases: [
      ['L’air contient presque quatre fois plus d’{azote}azote que d’{oxygene}oxygène.', 'Air contains almost four times more {azote}nitrogen than {oxygene}oxygen.'],
      ['Pourtant, c’est l’oxygène qui fait {bruler}brûler la bougie. L’azote, lui, ne réagit presque pas.', 'Yet it is oxygen that makes the candle {bruler}burn. Nitrogen hardly reacts at all.'],
      ['Leur [w:{lewis}structure de Lewis] montre pourquoi.', 'Their [w:{lewis}Lewis structure] shows why.']
    ] },
    { id: 1, titre: ['Partager pour compléter', 'Sharing to complete'], tag: ['l’octet', 'the octet'], phrases: [
      ['On dessine les électrons de valence par des {points}points. Le chlore en a {sept}sept.', 'We draw valence electrons as {points}dots. Chlorine has {sept}seven.'],
      ['Deux atomes de chlore {partage}partagent une paire. Chacun a maintenant {huit}huit électrons autour de lui : c’est l’[w:{octet}octet].', 'Two chlorine atoms {partage}share a pair. Each one now has {huit}eight electrons around it: this is the [w:{octet}octet].'],
      ['La paire partagée se dessine avec un {trait}trait. Les autres sont des [l:{libres}paires libres].', 'The shared pair is drawn as a {trait}line. The others are [l:{libres}lone pairs].'],
      ['L’{hydrogene}hydrogène est à part : {deux}deux électrons lui suffisent.', '{hydrogene}Hydrogen is different: {deux}two electrons are enough for it.']
    ],
      ligne: [['Un trait = une paire partagée.', 'One line = one shared pair.'], ['Chaque atome finit avec huit électrons autour de lui, sauf H, qui en a deux.', 'Each atom ends up with eight electrons around it, except H, with two.']],
      question: { q: ['Combien de paires libres y a-t-il dans la molécule HCl?', 'How many lone pairs are there in the HCl molecule?'], choix: [['1', '1'], ['4', '4'], ['3', '3']], bon: 2, oui: ['Oui! Trois sur le chlore, aucune sur l’hydrogène.', 'Yes! Three on chlorine, none on hydrogen.'], non: [['Pas tout à fait. Une paire est partagée. Compte les autres.', 'Not quite. One pair is shared. Count the others.'], ['Pas tout à fait. Il y a quatre paires en tout, et une est partagée.', 'Not quite. There are four pairs in all, and one is shared.'], 0] } },
    { id: 2, titre: ['La méthode', 'The method'], tag: ['compter, relier, compléter', 'count, connect, complete'], phrases: [
      ['Prenons l’ammoniac. {compte}Compte les électrons de valence : cinq pour l’azote, un pour chaque hydrogène, donc {huit}huit.', 'Take ammonia. {compte}Count the valence electrons: five for nitrogen, one for each hydrogen, so {huit}eight.'],
      ['Place au centre l’atome le moins électronégatif, mais jamais l’hydrogène. {relie}Relie les atomes par des liaisons simples.', 'Put the least electronegative atom in the centre, but never hydrogen. {relie}Connect the atoms with single bonds.'],
      ['Trois liaisons utilisent six électrons. Il en {reste}reste deux : une paire {libre}libre sur l’azote.', 'Three bonds use six electrons. Two are {reste}left: one {libre}lone pair on nitrogen.'],
      ['{verifie}Vérifie : huit électrons autour de l’azote, deux autour de chaque {h}hydrogène.', '{verifie}Check: eight electrons around nitrogen, two around each {h}hydrogen.']
    ],
      ligne: [['Compter, placer le centre, relier, compléter les octets.', 'Count, place the centre, connect, complete the octets.'], ['Le total des électrons ne change jamais.', 'The total number of electrons never changes.']],
      question: { q: ['Combien d’électrons de valence faut-il placer dans CH₂O?', 'How many valence electrons must be placed in CH₂O?'], choix: [['12', '12'], ['16', '16'], ['10', '10']], bon: 0, oui: ['Oui! 4 + 2 × 1 + 6 = 12.', 'Yes! 4 + 2 × 1 + 6 = 12.'], non: [0, ['Pas tout à fait. C’est le total de tous les électrons. Compte seulement ceux de valence.', 'Not quite. That is the total of all electrons. Count only the valence ones.'], ['Pas tout à fait. C : 4, O : 6, et il y a deux H.', 'Not quite. C: 4, O: 6, and there are two H.']] } },
    { id: 3, titre: ['Doubler, tripler', 'Double, triple'], tag: ['les liaisons multiples', 'multiple bonds'], phrases: [
      ['Le dioxyde de carbone a {seize}seize électrons. Avec des liaisons simples, les oxygènes ont leur octet, mais le carbone n’a que {quatre}quatre électrons.', 'Carbon dioxide has {seize}sixteen electrons. With single bonds, the oxygens have their octet, but carbon has only {quatre}four electrons.'],
      ['Alors, chaque oxygène {partage}partage une paire de plus. Il se forme deux liaisons {doubles}doubles.', 'So each oxygen {partage}shares one more pair. Two {doubles}double bonds form.'],
      ['L’azote de l’air, {n2}N₂, a dix électrons. Il lui faut une liaison {triple}triple.', 'The nitrogen in the air, {n2}N₂, has ten electrons. It needs a {triple}triple bond.']
    ],
      ligne: [['S’il manque des électrons au centre, une paire libre devient une liaison.', 'If the centre lacks electrons, a lone pair becomes a bond.'], ['Une liaison triple est plus courte et plus forte qu’une simple.', 'A triple bond is shorter and stronger than a single one.']],
      predis: { avant: 1, vu: [1, 'partage'], q: ['Tous les électrons sont placés. Comment donner un octet au carbone?', 'All the electrons are placed. How can carbon get an octet?'], choix: [['ajouter quatre électrons', 'add four electrons'], ['partager des paires libres des oxygènes', 'share lone pairs from the oxygens'], ['enlever un oxygène', 'remove an oxygen']], bon: 1 },
      question: { q: ['Quelle est la structure de HCN?', 'What is the structure of HCN?'], choix: [['H−C−N, avec trois paires libres sur N', 'H−C−N, with three lone pairs on N'], ['H=C=N, avec deux paires libres sur N', 'H=C=N, with two lone pairs on N'], ['H−C≡N, avec une paire libre sur N', 'H−C≡N, with one lone pair on N']], bon: 2, oui: ['Oui! 10 électrons : quatre liaisons et une paire libre.', 'Yes! 10 electrons: four bonds and one lone pair.'], non: [['Pas tout à fait. Le carbone n’aurait que quatre électrons.', 'Not quite. Carbon would have only four electrons.'], ['Pas tout à fait. L’hydrogène ne peut avoir que deux électrons.', 'Not quite. Hydrogen can have only two electrons.'], 0] } },
    { id: 4, titre: ['Les ions', 'Ions'], tag: ['ajouter ou enlever', 'add or remove'], phrases: [
      ['Pour un ion positif, on {enleve}enlève des électrons du total. Pour un ion négatif, on en {ajoute}ajoute.', 'For a positive ion, we {enleve}remove electrons from the total. For a negative ion, we {ajoute}add some.'],
      ['L’ion ammonium : cinq plus quatre, moins un, donc {huit}huit électrons et quatre liaisons.', 'The ammonium ion: five plus four, minus one, so {huit}eight electrons and four bonds.'],
      ['On met la structure entre {crochets}crochets, avec la charge en haut à droite.', 'We put the structure in {crochets}brackets, with the charge at the top right.'],
      ['L’ion {nitrate}nitrate a un électron de plus que ses atomes : {total}vingt-quatre en tout.', 'The {nitrate}nitrate ion has one more electron than its atoms: {total}twenty-four in all.']
    ],
      ligne: [['Charge positive : moins d’électrons. Charge négative : plus d’électrons.', 'Positive charge: fewer electrons. Negative charge: more electrons.'], ['Toujours des crochets et la charge.', 'Always brackets and the charge.']],
      question: { q: ['Combien d’électrons de valence l’ion CO₃²⁻ a-t-il?', 'How many valence electrons does the CO₃²⁻ ion have?'], choix: [['22', '22'], ['24', '24'], ['20', '20']], bon: 1, oui: ['Oui! 4 + 3 × 6 + 2 = 24.', 'Yes! 4 + 3 × 6 + 2 = 24.'], non: [['Pas tout à fait. Il faut ajouter les deux électrons de la charge.', 'Not quite. You must add the two electrons of the charge.'], 0, ['Pas tout à fait. Une charge négative ajoute des électrons.', 'Not quite. A negative charge adds electrons.']] } },
    { id: 5, titre: ['La charge formelle', 'Formal charge'], tag: ['choisir la meilleure structure', 'choosing the best structure'], phrases: [
      ['Ces deux structures de CO₂ respectent l’octet. Laquelle est la {meilleure}meilleure?', 'Both of these CO₂ structures obey the octet. Which one is {meilleure}better?'],
      ['La [w:{formelle}charge formelle] compare l’atome lié à l’atome seul : ses électrons de valence, moins les [l:{libres}électrons libres], moins la moitié des électrons {liants}liants.', 'The [w:{formelle}formal charge] compares the bonded atom with the atom alone: its valence electrons, minus the [l:{libres}lone electrons], minus half the {liants}bonding electrons.'],
      ['La première structure donne {zero}zéro partout. La seconde donne [p:{plus}plus un] et [m:{moins}moins un].', 'The first structure gives {zero}zero everywhere. The second one gives [p:{plus}plus one] and [m:{moins}minus one].'],
      ['On choisit les charges les plus {petites}petites. S’il en reste, la charge négative va sur l’atome le plus électronégatif.', 'We choose the {petites}smallest charges. If some remain, the negative charge goes on the most electronegative atom.']
    ],
      ligne: [['Charge formelle = valence − électrons libres − ½ électrons liants.', 'Formal charge = valence − lone electrons − ½ bonding electrons.'], ['La meilleure structure a les charges les plus proches de zéro.', 'The best structure has the charges closest to zero.']],
      question: { q: ['Quelle est la charge formelle de N dans NH₄⁺?', 'What is the formal charge of N in NH₄⁺?'], choix: [['+1', '+1'], ['0', '0'], ['−1', '−1']], bon: 0, oui: ['Oui! 5 − 0 − 8/2 = +1.', 'Yes! 5 − 0 − 8/2 = +1.'], non: [0, ['Pas tout à fait. N a 5 électrons de valence, et quatre liaisons ici.', 'Not quite. N has 5 valence electrons, and four bonds here.'], ['Pas tout à fait. Calcule 5 − 0 − 4.', 'Not quite. Calculate 5 − 0 − 4.']] } },
    { id: 6, titre: ['La résonance', 'Resonance'], tag: ['une molécule, deux dessins', 'one molecule, two drawings'], phrases: [
      ['Pour l’{ozone}ozone, deux structures sont aussi bonnes l’une que l’autre.', 'For {ozone}ozone, two structures are equally good.'],
      ['On s’attend à une liaison {courte}courte et une liaison {longue}longue. Pourtant, les deux mesurent 128 {egales}picomètres.', 'We expect one {courte}short bond and one {longue}long bond. Yet both measure 128 {egales}picometres.'],
      ['La vraie molécule est un {hybride}mélange des deux dessins. Elle ne {saute}saute pas de l’un à l’autre.', 'The real molecule is a {hybride}blend of both drawings. It does not {saute}jump from one to the other.']
    ],
      ligne: [['On écrit toutes les structures, séparées par ↔.', 'We write all the structures, separated by ↔.'], ['La vraie molécule est entre les deux.', 'The real molecule is in between.']],
      question: { q: ['Dans l’ion nitrate, NO₃⁻, comment sont les trois liaisons N−O?', 'In the nitrate ion, NO₃⁻, what are the three N−O bonds like?'], choix: [['une courte et deux longues', 'one short and two long'], ['elles sont identiques', 'they are identical'], ['elles changent à chaque seconde', 'they change every second']], bon: 1, oui: ['Oui! Il y a trois structures équivalentes, et l’ion est leur mélange.', 'Yes! There are three equivalent structures, and the ion is their blend.'], non: [['Pas tout à fait. C’est ce que montre un seul dessin, pas l’ion réel.', 'Not quite. This is what a single drawing shows, not the real ion.'], 0, ['Pas tout à fait. L’ion ne saute pas d’un dessin à l’autre.', 'Not quite. The ion does not jump from one drawing to another.']] } },
    { id: 7, titre: ['Les exceptions à l’octet', 'Exceptions to the octet'], tag: ['moins, plus, impair', 'fewer, more, odd'], phrases: [
      ['Dans {bf}BF₃, le bore n’a que {six}six électrons autour de lui.', 'In {bf}BF₃, boron has only {six}six electrons around it.'],
      ['À partir de la rangée 3, un atome central peut dépasser huit : dix dans {pcl}PCl₅, douze dans {sf}SF₆.', 'From row 3 on, a central atom can go beyond eight: ten in {pcl}PCl₅, twelve in {sf}SF₆.'],
      ['Le monoxyde d’azote, {no}NO, a onze électrons. L’un d’eux reste seul : c’est un [w:{radical}radical], très réactif.', 'Nitrogen monoxide, {no}NO, has eleven electrons. One of them is left alone: this is a [w:{radical}radical], very reactive.']
    ],
      ligne: [['B : 6. P : 10. S : 12. Nombre impair : radical.', 'B: 6. P: 10. S: 12. Odd number: radical.'], ['C, N, O et F ne dépassent jamais huit.', 'C, N, O and F never go beyond eight.']],
      question: { q: ['Quel atome central ne peut pas avoir dix électrons autour de lui?', 'Which central atom cannot have ten electrons around it?'], choix: [['P', 'P'], ['S', 'S'], ['N', 'N']], bon: 2, oui: ['Oui! N est dans la rangée 2.', 'Yes! N is in row 2.'], non: [['Pas tout à fait. P est dans la rangée 3, comme dans PCl₅.', 'Not quite. P is in row 3, as in PCl₅.'], ['Pas tout à fait. S est dans la rangée 3, comme dans SF₆.', 'Not quite. S is in row 3, as in SF₆.'], 0] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['Compte les {electrons}électrons, place les {liaisons}liaisons, complète les {octets}octets, puis vérifie.', 'Count the {electrons}electrons, place the {liaisons}bonds, complete the {octets}octets, then check.'],
      ['Pour briser la liaison triple de l’azote, il faut 946 kilojoules par {mole}mole. Pour l’oxygène, 498 suffisent. L’azote de l’air reste donc {calme}tranquille.', 'Breaking the triple bond of nitrogen takes 946 kilojoules per {mole}mole. For oxygen, 498 are enough. So the nitrogen in the air stays {calme}quiet.']
    ] }
  ],
  buts: [
    ['reconnaître une paire partagée et une paire libre', 'recognize a shared pair and a lone pair', 1],
    ['dessiner la structure de Lewis d’une molécule', 'draw the Lewis structure of a molecule', 2],
    ['décider quand il faut une liaison double ou triple', 'decide when a double or triple bond is needed', 3],
    ['dessiner la structure d’un ion', 'draw the structure of an ion', 4],
    ['calculer une charge formelle et choisir la meilleure structure', 'calculate a formal charge and choose the best structure', 5],
    ['expliquer la résonance', 'explain resonance', 6],
    ['reconnaître les exceptions à la règle de l’octet', 'recognize the exceptions to the octet rule', 7]
  ],
  comprendre: [
    { id: 'methode', titre: ['La méthode, sur un exemple difficile', 'The method, on a harder example'], html: [
      '<p>L’ion nitrite, NO₂⁻.</p><ol><li>Total : 5 + 2 × 6 + 1 = 18 électrons, donc 9 paires.</li><li>Squelette : O−N−O. Deux liaisons, il reste 7 paires.</li><li>Trois paires libres sur chaque O : il reste 1 paire. Elle va sur N.</li><li>N n’a que 6 électrons : une paire libre d’un O devient une deuxième liaison.</li><li>Deux choix sont possibles, à gauche ou à droite : il y a donc résonance.</li><li>Crochets et charge −.</li></ol><p>Vérification : 3 liaisons et 6 paires libres font 9 paires.</p>',
      '<p>The nitrite ion, NO₂⁻.</p><ol><li>Total: 5 + 2 × 6 + 1 = 18 electrons, so 9 pairs.</li><li>Skeleton: O−N−O. Two bonds, 7 pairs are left.</li><li>Three lone pairs on each O: 1 pair is left. It goes on N.</li><li>N has only 6 electrons: a lone pair from one O becomes a second bond.</li><li>Two choices are possible, left or right: so there is resonance.</li><li>Brackets and the − charge.</li></ol><p>Check: 3 bonds and 6 lone pairs make 9 pairs.</p>'] },
    { id: 'limites', titre: ['Ce que le dessin ne montre pas', 'What the drawing does not show'], html: [
      '<p>Une structure de Lewis dit qui est lié à qui, et avec combien de paires. Elle ne donne pas la forme de la molécule : on dessine souvent l’eau en ligne droite, mais elle est coudée. La forme se prédit dans la leçon suivante, à partir de cette structure.</p><p>La charge formelle n’est pas une charge réelle. C’est un compte, où l’on partage chaque liaison en deux parts égales. Dans une vraie liaison, l’atome le plus électronégatif attire davantage la paire.</p>',
      '<p>A Lewis structure tells which atoms are bonded, and with how many pairs. It does not give the shape of the molecule: water is often drawn in a straight line, but it is bent. The next lesson predicts the shape from this structure.</p><p>A formal charge is not a real charge. It is a count in which each bond is split into two equal parts. In a real bond, the more electronegative atom attracts the pair more strongly.</p>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Oublier les paires libres sur les atomes du bout.</b> O, F et Cl en ont presque toujours.</li><li><b>Mettre l’hydrogène au centre.</b> Il ne fait qu’une liaison.</li><li><b>Changer le nombre total d’électrons.</b> Recompte à la fin : traits × 2 + points.</li><li><b>Se tromper de sens pour un ion.</b> Une charge + veut dire un électron de moins.</li><li><b>Écrire ⇌ pour la résonance.</b> On écrit ↔ : ce n’est pas une réaction.</li></ul>',
      '<ul><li><b>Forgetting the lone pairs on the outer atoms.</b> O, F and Cl almost always have some.</li><li><b>Putting hydrogen in the centre.</b> It makes only one bond.</li><li><b>Changing the total number of electrons.</b> Count again at the end: lines × 2 + dots.</li><li><b>Going the wrong way for an ion.</b> A + charge means one electron fewer.</li><li><b>Writing ⇌ for resonance.</b> We write ↔: it is not a reaction.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'batir', titre: ['Bâtis la structure', 'Build the structure'], texte: ['Clique sur une liaison pour la doubler ou la tripler. Clique sur un atome pour lui ajouter une paire libre.', 'Click on a bond to double or triple it. Click on an atom to give it a lone pair.'] },
    { type: 'perso', id: 'formelle', titre: ['Calcule les charges formelles', 'Calculate the formal charges'], texte: ['Compare les structures possibles, atome par atome. Laquelle est la meilleure?', 'Compare the possible structures, atom by atom. Which one is best?'] },
    { type: 'calcul', titre: ['Compte les électrons de valence', 'Count the valence electrons'], items: [
      { q: ['SO₂', 'SO₂'], rep: 18, tol: 0, unite: ['électrons', 'electrons'], explique: ['6 + 2 × 6 = 18.', '6 + 2 × 6 = 18.'] },
      { q: ['PO₄³⁻', 'PO₄³⁻'], rep: 32, tol: 0, unite: ['électrons', 'electrons'], explique: ['5 + 4 × 6 + 3 = 32.', '5 + 4 × 6 + 3 = 32.'] },
      { q: ['H₃O⁺', 'H₃O⁺'], rep: 8, tol: 0, unite: ['électrons', 'electrons'], explique: ['3 × 1 + 6 − 1 = 8.', '3 × 1 + 6 − 1 = 8.'] },
      { q: ['Combien de paires libres y a-t-il en tout dans CCl₄?', 'How many lone pairs are there in all in CCl₄?'], rep: 12, tol: 0, unite: ['paires', 'pairs'], explique: ['32 électrons font 16 paires. Quatre sont des liaisons, il en reste 12 : trois par chlore.', '32 electrons make 16 pairs. Four are bonds, 12 are left: three on each chlorine.'] }] },
    { type: 'trier', titre: ['Quelle liaison?', 'Which bond?'], texte: ['Cherche la liaison la plus forte de chaque molécule.', 'Look for the strongest bond in each molecule.'], boites: [['simple', 'single'], ['double', 'double'], ['triple', 'triple']], items: [
      [['CO₂', 'CO₂'], 1, ['O=C=O', 'O=C=O']], [['N₂', 'N₂'], 2, ['N≡N', 'N≡N']], [['F₂', 'F₂'], 0, ['14 électrons : une liaison et six paires libres.', '14 electrons: one bond and six lone pairs.']], [['C₂H₂', 'C₂H₂'], 2, ['H−C≡C−H', 'H−C≡C−H']], [['NH₃', 'NH₃'], 0, ['Trois liaisons N−H.', 'Three N−H bonds.']], [['CH₂O', 'CH₂O'], 1, ['C=O', 'C=O']]] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['L’oxygène peut avoir dix électrons autour de lui.', 'Oxygen can have ten electrons around it.'], false, ['Il est dans la rangée 2 : jamais plus de huit.', 'It is in row 2: never more than eight.']],
      [['Dans CO, la somme des charges formelles est zéro.', 'In CO, the formal charges add up to zero.'], true, ['C a −1 et O a +1. La somme est toujours la charge de la molécule.', 'C has −1 and O has +1. The sum is always the charge of the molecule.']],
      [['L’ozone passe sans cesse d’une structure à l’autre.', 'Ozone keeps switching from one structure to the other.'], false, ['Il a une seule structure, entre les deux dessins.', 'It has only one structure, in between the two drawings.']],
      [['Une liaison triple est plus courte qu’une liaison simple entre les mêmes atomes.', 'A triple bond is shorter than a single bond between the same atoms.'], true, ['C−C : 154 pm. C≡C : 120 pm.', 'C−C: 154 pm. C≡C: 120 pm.']]] },
    { type: 'ecrit', titre: ['Sur papier', 'On paper'], items: [
      [['Dessine l’ion carbonate, CO₃²⁻, avec toutes ses structures de résonance.', 'Draw the carbonate ion, CO₃²⁻, with all its resonance structures.'], ['24 électrons. C est au centre, avec une liaison double et deux simples. L’O double a deux paires libres, les O simples en ont trois et une charge formelle de −1. La liaison double peut être sur chacun des trois O : il y a trois structures, entre crochets, avec 2−.', '24 electrons. C is in the centre, with one double bond and two single ones. The double-bonded O has two lone pairs, the single-bonded O atoms have three and a formal charge of −1. The double bond can be on each of the three O atoms: there are three structures, in brackets, with 2−.']],
      [['Le XeF₄ existe. Combien de paires libres le xénon garde-t-il?', 'XeF₄ exists. How many lone pairs does xenon keep?'], ['8 + 4 × 7 = 36 électrons, donc 18 paires. Quatre sont des liaisons, douze sont sur les fluors, il en reste 2 sur Xe. Il a donc 12 électrons autour de lui, ce qui est possible à partir de la rangée 3.', '8 + 4 × 7 = 36 electrons, so 18 pairs. Four are bonds, twelve are on the fluorines, 2 are left on Xe. So it has 12 electrons around it, which is possible from row 3 on.']]] }
  ],
  quiz: [
    { q: ['Que représente un trait dans une structure de Lewis?', 'What does a line stand for in a Lewis structure?'], choix: [['un électron', 'one electron'], ['une paire d’électrons partagée', 'a shared pair of electrons'], ['une paire libre', 'a lone pair']], bon: 1, oui: ['Oui.', 'Yes.'], non: ['Un trait est une paire d’électrons partagée entre deux atomes.', 'A line is a pair of electrons shared between two atoms.'], voir: 1 },
    { q: ['Combien d’électrons de valence H₂O a-t-elle?', 'How many valence electrons does H₂O have?'], choix: [['10', '10'], ['6', '6'], ['8', '8']], bon: 2, oui: ['Oui. 2 × 1 + 6.', 'Yes. 2 × 1 + 6.'], non: ['2 × 1 + 6 = 8.', '2 × 1 + 6 = 8.'], voir: 2 },
    { q: ['Quel atome est au centre dans SO₂?', 'Which atom is in the centre in SO₂?'], choix: [['le soufre', 'sulfur'], ['l’oxygène', 'oxygen'], ['aucun, c’est un cercle', 'none, it is a ring']], bon: 0, oui: ['Oui. Il est le moins électronégatif.', 'Yes. It is the least electronegative.'], non: ['Le soufre, le moins électronégatif des deux.', 'Sulfur, the less electronegative of the two.'], voir: 2 },
    { q: ['Le carbone n’a que six électrons autour de lui. Que fais-tu?', 'Carbon has only six electrons around it. What do you do?'], choix: [['j’ajoute deux électrons', 'I add two electrons'], ['je change d’atome central', 'I change the central atom'], ['je transforme une paire libre d’un voisin en liaison', 'I turn a lone pair of a neighbour into a bond']], bon: 2, oui: ['Oui. Le total ne change pas.', 'Yes. The total does not change.'], non: ['Une paire libre d’un voisin devient une liaison. Le total des électrons ne change jamais.', 'A lone pair of a neighbour becomes a bond. The total number of electrons never changes.'], voir: 3 },
    { q: ['Combien d’électrons de valence l’ion H₃O⁺ a-t-il?', 'How many valence electrons does the H₃O⁺ ion have?'], choix: [['8', '8'], ['9', '9'], ['10', '10']], bon: 0, oui: ['Oui. 3 + 6 − 1.', 'Yes. 3 + 6 − 1.'], non: ['3 + 6 − 1 = 8. Une charge + enlève un électron.', '3 + 6 − 1 = 8. A + charge removes one electron.'], voir: 4 },
    { q: ['Un O a une liaison simple et trois paires libres. Quelle est sa charge formelle?', 'An O has one single bond and three lone pairs. What is its formal charge?'], choix: [['0', '0'], ['−1', '−1'], ['+1', '+1']], bon: 1, oui: ['Oui. 6 − 6 − 1 = −1.', 'Yes. 6 − 6 − 1 = −1.'], non: ['6 − 6 − 1 = −1.', '6 − 6 − 1 = −1.'], voir: 5 },
    { q: ['Les deux liaisons de l’ozone ont la même longueur. Pourquoi?', 'The two bonds of ozone have the same length. Why?'], choix: [['ce sont deux liaisons simples', 'they are two single bonds'], ['la molécule est un mélange de deux structures', 'the molecule is a blend of two structures'], ['ce sont deux liaisons doubles', 'they are two double bonds']], bon: 1, oui: ['Oui, c’est la résonance.', 'Yes, this is resonance.'], non: ['La molécule réelle est un mélange de deux structures de résonance.', 'The real molecule is a blend of two resonance structures.'], voir: 6 },
    { q: ['Quelle molécule ne respecte pas l’octet?', 'Which molecule does not obey the octet?'], choix: [['PCl₅', 'PCl₅'], ['NF₃', 'NF₃'], ['CCl₄', 'CCl₄']], bon: 0, oui: ['Oui. Le phosphore y a dix électrons.', 'Yes. Phosphorus has ten electrons there.'], non: ['PCl₅ : le phosphore y a dix électrons autour de lui.', 'PCl₅: phosphorus has ten electrons around it there.'], voir: 7 }
  ],
  loin: [
    { id: 'no', titre: ['Le NO, un poison qui soigne', 'NO, a poison that heals'], html: [
      '<p>NO est un radical : son électron seul le rend très réactif. Dans l’air, il vient des moteurs et contribue au smog. Dans le corps, les parois des vaisseaux sanguins en fabriquent de très petites quantités. Il détend le muscle du vaisseau, et le sang passe mieux. La nitroglycérine, donnée aux personnes qui ont une douleur au cœur, agit en libérant du NO. Trois chercheurs ont reçu le prix Nobel de médecine en 1998 pour cette découverte.</p>',
      '<p>NO is a radical: its single electron makes it very reactive. In the air, it comes from engines and contributes to smog. In the body, the walls of blood vessels make very small amounts of it. It relaxes the muscle of the vessel, and blood flows better. Nitroglycerin, given to people with heart pain, works by releasing NO. Three researchers received the Nobel Prize in medicine in 1998 for this discovery.</p>'] },
    { id: 'azote', titre: ['Briser N₂ pour nourrir la planète', 'Breaking N₂ to feed the planet'], html: [
      '<p>Les plantes ont besoin d’azote, mais elles ne peuvent pas utiliser N₂. Sa liaison triple est trop solide. Dans la nature, des bactéries la brisent avec une enzyme, et les éclairs aussi. En usine, on fait réagir N₂ avec H₂ sur du fer, à haute pression et à plus de 400 °C : c’est le procédé Haber. L’ammoniac obtenu sert surtout à faire des engrais.</p>',
      '<p>Plants need nitrogen, but they cannot use N₂. Its triple bond is too strong. In nature, bacteria break it with an enzyme, and so does lightning. In factories, N₂ reacts with H₂ on iron, at high pressure and above 400 °C: this is the Haber process. The ammonia it makes is mostly used for fertilizers.</p>'] }
  ],
  sources: [
    ['OpenStax, Chemistry 2e, 7.3 Lewis Symbols and Structures', 'https://openstax.org/books/chemistry-2e/pages/7-3-lewis-symbols-and-structures'],
    ['OpenStax, Chemistry 2e, 7.4 Formal Charges and Resonance', 'https://openstax.org/books/chemistry-2e/pages/7-4-formal-charges-and-resonance'],
    ['OpenStax, Chemistry 2e, 7.5 Strengths of Ionic and Covalent Bonds', 'https://openstax.org/books/chemistry-2e/pages/7-5-strengths-of-ionic-and-covalent-bonds'],
    ['LibreTexts, ChemPRIME, 7.14 Resonance', 'https://chem.libretexts.org/Bookshelves/General_Chemistry/ChemPRIME_(Moore_et_al.)/07%3A_Further_Aspects_of_Covalent_Bonding/7.14%3A_Resonance'],
    ['The Nobel Prize, Physiology or Medicine 1998', 'https://www.nobelprize.org/prizes/medicine/1998/press-release/'],
    ['Chemguide, The Haber process', 'https://chemguide.co.uk/physical/equilibria/haber.html']
  ],
  dire: { fr: {}, en: {} }
};
