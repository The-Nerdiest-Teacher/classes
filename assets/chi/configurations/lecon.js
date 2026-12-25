const LECON = {
  volet: 'C', rang: 40, outils: 'structure',
  titre: ['Les configurations électroniques', 'Electron configurations'], court: ['Configurations', 'Configurations'],
  intro: ['Trois règles suffisent pour savoir où se placent les électrons d’un atome, et le tableau périodique les suit déjà.', 'Three rules are enough to know where the electrons of an atom go, and the periodic table already follows them.'],
  codes: 'C1.3, C2.1, C2.6',
  vignette: [1, 2, 'premier'],
  couleurs: { s: '#b4540a', p: '#1f55e0', d: '#12884f', f: '#8a35b8' },
  blocs: [
    [['Les règles', 'The rules'], '#ffe6b8', [1, 2]],
    [['Écrire', 'Writing'], '#c6d4ff', [3, 4, 5]],
    [['Les cas particuliers', 'Special cases'], '#ddd2fb', [6, 7]]
  ],
  scenes: [
    { id: 0, titre: ['Vingt-six électrons à placer', 'Twenty-six electrons to place'], phrases: [
      ['Un atome de {fer}fer a vingt-six électrons. Ils ne sont pas tous au même {endroit}endroit.', 'An atom of {fer}iron has twenty-six electrons. They are not all in the same {endroit}place.'],
      ['Leur répartition s’appelle la [w:{config}configuration électronique]. Elle explique les {propriete}propriétés de l’élément.', 'Their arrangement is called the [w:{config}electron configuration]. It explains the {propriete}properties of the element.']
    ] },
    { id: 1, titre: ['Les étages d’énergie', 'The levels of energy'], tag: ['du bas vers le haut', 'from the bottom up'], phrases: [
      ['Chaque {case}case est une orbitale. Plus elle est {haute}haute, plus son énergie est grande.', 'Each {case}box is an orbital. The {haute}higher it is, the more energy it has.'],
      ['Regarde bien : [s:{quatre}4s] est un peu plus bas que [d:{trois}3d].', 'Look closely: [s:{quatre}4s] is slightly lower than [d:{trois}3d].'],
      ['Les électrons remplissent d’abord les cases du {premier}bas. C’est le [w:{aufbau}principe de l’aufbau], un mot allemand pour construction.', 'Electrons fill the {premier}lowest boxes first. This is the [w:{aufbau}aufbau principle], from a German word for building up.']
    ],
      ligne: [['Les électrons vont d’abord vers l’énergie la plus basse.', 'Electrons first go to the lowest energy.'], ['4s se remplit avant 3d.', '4s fills before 3d.']],
      question: { q: ['Quelle sous-couche se remplit juste après 3p?', 'Which subshell fills right after 3p?'], choix: [['3d', '3d'], ['4p', '4p'], ['4s', '4s']], bon: 2, oui: ['Oui! Son énergie est un peu plus basse que celle de 3d.', 'Yes! Its energy is slightly lower than that of 3d.'], non: [['Pas tout à fait. Compare les hauteurs de 3d et de 4s.', 'Not quite. Compare the heights of 3d and 4s.'], ['Pas tout à fait. 4p est tout en haut.', 'Not quite. 4p is at the very top.'], 0] } },
    { id: 2, titre: ['Une case, puis une autre', 'One box, then another'], tag: ['Pauli et Hund', 'Pauli and Hund'], phrases: [
      ['Une case contient deux électrons au plus, de spins opposés : c’est le {pauli}principe de Pauli.', 'A box holds two electrons at most, with opposite spins: this is the {pauli}Pauli principle.'],
      ['Le carbone a six électrons. Les quatre premiers remplissent {un}1s et {deux}2s. Il en reste deux pour 2p.', 'Carbon has six electrons. The first four fill {un}1s and {deux}2s. Two are left for 2p.'],
      ['Ils prennent chacun leur {case}case, avec le même spin. Ils se repoussent moins : c’est la [w:{hund}règle de Hund].', 'Each one takes its own {case}box, with the same spin. They repel each other less: this is [w:{hund}Hund’s rule].'],
      ['Les paires se forment seulement quand toutes les cases ont un {plein}électron.', 'Pairs form only when every box has an {plein}electron.']
    ],
      ligne: [['Deux électrons par case, de spins opposés.', 'Two electrons per box, with opposite spins.'], ['Dans des cases de même énergie, on place d’abord un électron partout.', 'In boxes of equal energy, one electron goes in each box first.']],
      predis: { avant: 2, vu: [2, 'case'], q: ['Où vont les deux derniers électrons du carbone?', 'Where do the last two electrons of carbon go?'], choix: [['dans deux cases 2p différentes', 'in two different 2p boxes'], ['ensemble dans la première case 2p', 'together in the first 2p box'], ['un en 2p, un en 3s', 'one in 2p, one in 3s']], bon: 0 },
      question: { q: ['Combien d’électrons seuls dans leur case l’azote a-t-il? (7 électrons)', 'How many electrons are alone in their box in nitrogen? (7 electrons)'], choix: [['1', '1'], ['3', '3'], ['5', '5']], bon: 1, oui: ['Oui! Un dans chaque case 2p.', 'Yes! One in each 2p box.'], non: [['Pas tout à fait. Il y a trois électrons 2p et trois cases.', 'Not quite. There are three 2p electrons and three boxes.'], 0, ['Pas tout à fait. Les électrons 2s forment déjà une paire.', 'Not quite. The 2s electrons are already a pair.']] } },
    { id: 3, titre: ['La notation', 'The notation'], tag: ['1s² 2s² 2p⁴', '1s² 2s² 2p⁴'], phrases: [
      ['Pour l’{oxygene}oxygène, on écrit {config}1s² 2s² 2p⁴.', 'For {oxygene}oxygen, we write {config}1s² 2s² 2p⁴.'],
      ['Le {nombre}nombre donne la couche. La {lettre}lettre donne la forme de l’orbitale.', 'The {nombre}number gives the shell. The {lettre}letter gives the shape of the orbital.'],
      ['L’{exposant}exposant donne le nombre d’électrons.', 'The {exposant}superscript gives the number of electrons.'],
      ['La somme des exposants vaut {huit}huit : c’est le numéro atomique de l’oxygène.', 'The superscripts add up to {huit}eight: this is the atomic number of oxygen.']
    ],
      ligne: [['Couche, forme, nombre d’électrons.', 'Shell, shape, number of electrons.'], ['La somme des exposants doit donner Z.', 'The superscripts must add up to Z.']],
      question: { q: ['Quel élément a la configuration 1s² 2s² 2p⁶ 3s¹?', 'Which element has the configuration 1s² 2s² 2p⁶ 3s¹?'], choix: [['le sodium', 'sodium'], ['le magnésium', 'magnesium'], ['le néon', 'neon']], bon: 0, oui: ['Oui! 2 + 2 + 6 + 1 = 11.', 'Yes! 2 + 2 + 6 + 1 = 11.'], non: [0, ['Pas tout à fait. Fais la somme des exposants.', 'Not quite. Add up the superscripts.'], ['Pas tout à fait. Le néon n’a rien en 3s.', 'Not quite. Neon has nothing in 3s.']] } },
    { id: 4, titre: ['Le tableau périodique est une carte', 'The periodic table is a map'], tag: ['blocs s, p, d, f', 's, p, d, f blocks'], phrases: [
      ['Le tableau a des blocs : [s:{s}s] à gauche, [p:{p}p] à droite, [d:{d}d] au milieu, [f:{f}f] en bas.', 'The table has blocks: [s:{s}s] on the left, [p:{p}p] on the right, [d:{d}d] in the middle, [f:{f}f] at the bottom.'],
      ['Leurs largeurs sont {largeurs}2, 6, 10 et 14 : le nombre d’électrons de chaque sous-couche.', 'Their widths are {largeurs}2, 6, 10 and 14: the number of electrons in each subshell.'],
      ['Pour le {soufre}soufre, on lit de gauche à droite, ligne par ligne, jusqu’à sa {arrive}case.', 'For {soufre}sulfur, read from left to right, row by row, until you reach its {arrive}box.'],
      ['Attention : dans le bloc d, on écrit le numéro de la rangée {moins}moins un.', 'Careful: in the d block, we write the number of the row {moins}minus one.']
    ],
      ligne: [['La place dans le tableau donne la dernière sous-couche.', 'The position in the table gives the last subshell.'], ['On lit la configuration comme un texte.', 'We read the configuration like a text.']],
      question: { q: ['Le nickel est dans le bloc d, à la rangée 4. Quelle est sa dernière sous-couche?', 'Nickel is in the d block, in row 4. What is its last subshell?'], choix: [['4d', '4d'], ['3d', '3d'], ['4p', '4p']], bon: 1, oui: ['Oui! Dans le bloc d, on enlève un.', 'Yes! In the d block, we subtract one.'], non: [['Pas tout à fait. Dans le bloc d, le numéro est celui de la rangée moins un.', 'Not quite. In the d block, the number is the row minus one.'], 0, ['Pas tout à fait. Le bloc p commence après le zinc.', 'Not quite. The p block starts after zinc.']] } },
    { id: 5, titre: ['La forme abrégée', 'The short form'], tag: ['[Ne] 3s² 3p⁴', '[Ne] 3s² 3p⁴'], phrases: [
      ['Le début est toujours pareil. On le remplace par le {gaz}gaz noble qui précède, entre crochets.', 'The beginning is always the same. We replace it with the previous noble {gaz}gas, in brackets.'],
      ['Le soufre devient {ne}néon, puis trois s deux, trois p {quatre}quatre.', 'Sulfur becomes {ne}neon, then three s two, three p {quatre}four.'],
      ['Ce qui reste, ce sont les [w:{valence}électrons de valence], sur la couche extérieure. Le soufre en a six.', 'What is left are the [w:{valence}valence electrons], in the outer shell. Sulfur has six.'],
      ['Les éléments d’une même {colonne}colonne ont les mêmes électrons de valence. Voilà pourquoi ils se ressemblent.', 'Elements of the same {colonne}column have the same valence electrons. This is why they are alike.']
    ],
      ligne: [['Le cœur s’écrit avec un gaz noble.', 'The core is written with a noble gas.'], ['Les électrons de valence décident de la chimie.', 'The valence electrons decide the chemistry.']],
      question: { q: ['Combien d’électrons de valence le brome a-t-il? [Ar] 4s² 3d¹⁰ 4p⁵', 'How many valence electrons does bromine have? [Ar] 4s² 3d¹⁰ 4p⁵'], choix: [['5', '5'], ['17', '17'], ['7', '7']], bon: 2, oui: ['Oui! Ceux de la couche 4 : 2 + 5.', 'Yes! Those of shell 4: 2 + 5.'], non: [['Pas tout à fait. Compte aussi les électrons 4s.', 'Not quite. Count the 4s electrons too.'], ['Pas tout à fait. Les 3d, quand ils sont complets, ne comptent pas.', 'Not quite. The 3d electrons do not count when they are full.'], 0] } },
    { id: 6, titre: ['Les ions', 'Ions'], tag: ['perdre, gagner', 'lose, gain'], phrases: [
      ['Le sodium {perd}perd son électron 3s. L’ion {na}Na⁺ a la configuration du néon.', 'Sodium {perd}loses its 3s electron. The {na}Na⁺ ion has the configuration of neon.'],
      ['L’oxygène en {gagne}gagne deux. L’ion {o}O²⁻ a aussi la configuration du néon.', 'Oxygen {gagne}gains two. The {o}O²⁻ ion also has the configuration of neon.'],
      ['Pour le {fer}fer, attention : ce sont les électrons {quatre}4s qui partent en premier, avant les 3d.', 'For {fer}iron, be careful: the {quatre}4s electrons leave first, before the 3d ones.']
    ],
      ligne: [['Beaucoup d’ions ont la configuration d’un gaz noble.', 'Many ions have the configuration of a noble gas.'], ['Les métaux de transition perdent d’abord leurs électrons s.', 'Transition metals lose their s electrons first.']],
      question: { q: ['Quelle est la configuration de Fe²⁺? (Fe : [Ar] 4s² 3d⁶)', 'What is the configuration of Fe²⁺? (Fe: [Ar] 4s² 3d⁶)'], choix: [['[Ar] 3d⁶', '[Ar] 3d⁶'], ['[Ar] 4s² 3d⁴', '[Ar] 4s² 3d⁴'], ['[Ar] 4s¹ 3d⁵', '[Ar] 4s¹ 3d⁵']], bon: 0, oui: ['Oui! Les deux électrons 4s sont partis.', 'Yes! The two 4s electrons have left.'], non: [0, ['Pas tout à fait. Quelle couche est la plus loin du noyau?', 'Not quite. Which shell is the farthest from the nucleus?'], ['Pas tout à fait. Les deux électrons partent de la même couche.', 'Not quite. Both electrons leave from the same shell.']] } },
    { id: 7, titre: ['Le chrome et le cuivre', 'Chromium and copper'], tag: ['exceptions', 'exceptions'], phrases: [
      ['Pour le {chrome}chrome, on attend 4s² 3d⁴. Mais un électron {passe}passe de 4s à 3d.', 'For {chrome}chromium, we expect 4s² 3d⁴. But one electron {passe}moves from 4s to 3d.'],
      ['Avec une sous-couche d à {moitie}moitié pleine, l’énergie de l’atome est plus basse.', 'With a {moitie}half-full d subshell, the energy of the atom is lower.'],
      ['Même chose pour le {cuivre}cuivre : 3d devient {pleine}pleine, avec dix électrons, et 4s n’en garde qu’un.', 'It is the same for {cuivre}copper: 3d becomes {pleine}full, with ten electrons, and 4s keeps only one.']
    ],
      ligne: [['Cr : [Ar] 4s¹ 3d⁵. Cu : [Ar] 4s¹ 3d¹⁰.', 'Cr: [Ar] 4s¹ 3d⁵. Cu: [Ar] 4s¹ 3d¹⁰.'], ['Une sous-couche d à moitié pleine ou pleine est favorable.', 'A half-full or full d subshell is favourable.']],
      question: { q: ['Combien d’électrons seuls dans leur case un atome de chrome a-t-il?', 'How many electrons are alone in their box in a chromium atom?'], choix: [['4', '4'], ['6', '6'], ['5', '5']], bon: 1, oui: ['Oui! Un en 4s et cinq en 3d.', 'Yes! One in 4s and five in 3d.'], non: [['Pas tout à fait. C’est ce qu’on attendrait sans l’exception.', 'Not quite. That is what we would expect without the exception.'], 0, ['Pas tout à fait. N’oublie pas celui de 4s.', 'Not quite. Do not forget the one in 4s.']] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['Remplis du {bas}bas vers le haut, un électron par {case}case, puis fais les {paires}paires.', 'Fill from the {bas}bottom up, one electron per {case}box, then make the {paires}pairs.'],
      ['Pour les vingt-six électrons du {fer}fer, il reste quatre électrons {seuls}seuls. C’est grâce à eux qu’un aimant l’attire.', 'For the twenty-six electrons of {fer}iron, four electrons are left {seuls}alone. They are the reason why a magnet attracts it.']
    ] }
  ],
  buts: [
    ['placer les sous-couches dans l’ordre de leur énergie', 'put the subshells in order of energy', 1],
    ['appliquer le principe de Pauli et la règle de Hund', 'apply the Pauli principle and Hund’s rule', 2],
    ['écrire et lire une configuration électronique', 'write and read an electron configuration', 3],
    ['trouver une configuration avec le tableau périodique', 'find a configuration with the periodic table', 4],
    ['donner la forme abrégée et les électrons de valence', 'give the short form and the valence electrons', 5],
    ['écrire la configuration d’un ion', 'write the configuration of an ion', 6],
    ['reconnaître les exceptions du chrome et du cuivre', 'recognize the exceptions of chromium and copper', 7]
  ],
  comprendre: [
    { id: 'methode', titre: ['La méthode, sur un exemple', 'The method, on an example'], html: [
      '<p>Le fer a Z = 26.</p><ol><li>On lit le tableau ligne par ligne : 1s, puis 2s 2p, puis 3s 3p, puis 4s 3d.</li><li>On remplit jusqu’à 26 : 2 + 2 + 6 + 2 + 6 + 2 = 20, il en reste 6 pour 3d.</li><li>Fe : 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶.</li><li>L’argon a 18 électrons : [Ar] 4s² 3d⁶.</li><li>Vérification : 18 + 2 + 6 = 26.</li></ol><p>Certains livres écrivent [Ar] 3d⁶ 4s², dans l’ordre des couches. Les deux écritures sont acceptées.</p>',
      '<p>Iron has Z = 26.</p><ol><li>Read the table row by row: 1s, then 2s 2p, then 3s 3p, then 4s 3d.</li><li>Fill up to 26: 2 + 2 + 6 + 2 + 6 + 2 = 20, so 6 are left for 3d.</li><li>Fe: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶.</li><li>Argon has 18 electrons: [Ar] 4s² 3d⁶.</li><li>Check: 18 + 2 + 6 = 26.</li></ol><p>Some books write [Ar] 3d⁶ 4s², in the order of the shells. Both are accepted.</p>'] },
    { id: 'pourquoi', titre: ['Pourquoi 4s part-il avant 3d?', 'Why does 4s leave before 3d?'], html: [
      '<p>Dans un atome de potassium ou de calcium, 4s a une énergie plus basse que 3d, donc elle se remplit d’abord. Quand le noyau gagne des protons et que des électrons entrent en 3d, ceux-ci sont attirés plus près du noyau. L’électron 4s est alors le plus loin et le moins retenu : c’est lui qui part. La règle à retenir : dans un ion, on enlève d’abord les électrons de la couche dont le numéro est le plus grand.</p>',
      '<p>In an atom of potassium or calcium, 4s has a lower energy than 3d, so it fills first. When the nucleus gains protons and electrons enter 3d, these are pulled closer to the nucleus. The 4s electron is then the farthest and the least strongly held: it is the one that leaves. The rule to remember: in an ion, first remove the electrons of the shell with the largest number.</p>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Écrire 4d pour le fer.</b> La rangée 4 du bloc d est 3d.</li><li><b>Faire des paires trop tôt.</b> Un électron dans chaque case d’abord.</li><li><b>Oublier 3d après 4s.</b> Le gallium est [Ar] 4s² 3d¹⁰ 4p¹.</li><li><b>Compter les électrons 3d complets comme de la valence.</b> Pour les éléments du bloc p, on compte seulement s et p de la dernière couche.</li><li><b>Garder 4s² dans Fe²⁺.</b></li></ul>',
      '<ul><li><b>Writing 4d for iron.</b> Row 4 of the d block is 3d.</li><li><b>Making pairs too soon.</b> One electron in each box first.</li><li><b>Forgetting 3d after 4s.</b> Gallium is [Ar] 4s² 3d¹⁰ 4p¹.</li><li><b>Counting full 3d electrons as valence electrons.</b> For the elements of the p block, count only s and p of the last shell.</li><li><b>Keeping 4s² in Fe²⁺.</b></li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'remplir', titre: ['Place les électrons', 'Place the electrons'], texte: ['Clique sur une case pour y mettre un électron, puis un deuxième. Un troisième clic la vide.', 'Click on a box to put one electron in it, then a second one. A third click empties it.'] },
    { type: 'perso', id: 'explorer', titre: ['Lis le tableau périodique', 'Read the periodic table'], texte: ['Clique sur un élément, ou avance avec le curseur. Observe l’ordre dans lequel les blocs se remplissent.', 'Click on an element, or move with the slider. Watch the order in which the blocks fill.'] },
    { type: 'ordre', titre: ['Par ordre d’énergie', 'In order of energy'], texte: ['Du plus bas au plus haut.', 'From the lowest to the highest.'], items: [['1s', '1s'], ['2s', '2s'], ['2p', '2p'], ['3s', '3s'], ['3p', '3p'], ['4s', '4s'], ['3d', '3d'], ['4p', '4p']] },
    { type: 'trier', titre: ['Quel bloc?', 'Which block?'], boites: [['bloc s', 's block'], ['bloc p', 'p block'], ['bloc d', 'd block']], items: [
      [['[Kr] 5s²', '[Kr] 5s²'], 0, ['Le strontium.', 'Strontium.']],
      [['[Ar] 4s² 3d¹⁰', '[Ar] 4s² 3d¹⁰'], 2, ['Le zinc. La dernière sous-couche remplie est 3d.', 'Zinc. The last subshell filled is 3d.']],
      [['[Ne] 3s² 3p¹', '[Ne] 3s² 3p¹'], 1, ['L’aluminium.', 'Aluminum.']],
      [['[Ar] 4s² 3d²', '[Ar] 4s² 3d²'], 2, ['Le titane.', 'Titanium.']],
      [['[Kr] 5s² 4d¹⁰ 5p⁵', '[Kr] 5s² 4d¹⁰ 5p⁵'], 1, ['L’iode, un halogène.', 'Iodine, a halogen.']],
      [['[Xe] 6s¹', '[Xe] 6s¹'], 0, ['Le césium, un alcalin.', 'Cesium, an alkali metal.']]] },
    { type: 'calcul', titre: ['Compte les électrons', 'Count the electrons'], items: [
      { q: ['Quel est le numéro atomique de l’élément [Ar] 4s² 3d¹⁰ 4p³?', 'What is the atomic number of the element [Ar] 4s² 3d¹⁰ 4p³?'], rep: 33, tol: 0, unite: ['', ''], explique: ['18 + 2 + 10 + 3 = 33 : l’arsenic.', '18 + 2 + 10 + 3 = 33: arsenic.'] },
      { q: ['Combien d’électrons seuls dans leur case un atome de soufre a-t-il?', 'How many electrons are alone in their box in a sulfur atom?'], rep: 2, tol: 0, unite: ['électrons', 'electrons'], explique: ['3p⁴ : une paire et deux électrons seuls.', '3p⁴: one pair and two single electrons.'] },
      { q: ['Combien d’électrons y a-t-il en 3d dans l’ion Zn²⁺?', 'How many electrons are there in 3d in the Zn²⁺ ion?'], rep: 10, tol: 0, unite: ['électrons', 'electrons'], explique: ['Zn est [Ar] 4s² 3d¹⁰. Il perd ses deux électrons 4s, et 3d reste pleine.', 'Zn is [Ar] 4s² 3d¹⁰. It loses its two 4s electrons, and 3d stays full.'] }] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['Na⁺, Mg²⁺, F⁻ et Ne ont la même configuration.', 'Na⁺, Mg²⁺, F⁻ and Ne have the same configuration.'], true, ['Tous ont dix électrons : 1s² 2s² 2p⁶. On dit qu’ils sont isoélectroniques.', 'They all have ten electrons: 1s² 2s² 2p⁶. We say that they are isoelectronic.']],
      [['La sous-couche 3d se remplit avant 4s.', 'The 3d subshell fills before 4s.'], false, ['4s a une énergie un peu plus basse et se remplit d’abord.', '4s has a slightly lower energy and fills first.']],
      [['Dans le schéma [↑↓][↑][ ] d’une sous-couche p³, tout est correct.', 'In the diagram [↑↓][↑][ ] of a p³ subshell, everything is correct.'], false, ['La règle de Hund demande un électron dans chaque case : [↑][↑][↑].', 'Hund’s rule asks for one electron in each box: [↑][↑][↑].']],
      [['Le cuivre est [Ar] 4s¹ 3d¹⁰.', 'Copper is [Ar] 4s¹ 3d¹⁰.'], true, ['C’est une des deux exceptions de la rangée 4.', 'It is one of the two exceptions of row 4.']]] },
    { type: 'ecrit', titre: ['Écris la configuration', 'Write the configuration'], items: [
      [['Le sélénium (Z = 34) : forme complète, forme abrégée, électrons de valence.', 'Selenium (Z = 34): full form, short form, valence electrons.'], ['1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p⁴, soit [Ar] 4s² 3d¹⁰ 4p⁴. Il a 6 électrons de valence, comme l’oxygène et le soufre.', '1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p⁴, or [Ar] 4s² 3d¹⁰ 4p⁴. It has 6 valence electrons, like oxygen and sulfur.']],
      [['L’ion Fe³⁺. Pourquoi est-il plus stable que Fe²⁺ dans bien des composés?', 'The Fe³⁺ ion. Why is it more stable than Fe²⁺ in many compounds?'], ['Fe³⁺ est [Ar] 3d⁵ : le fer a perdu ses deux électrons 4s et un électron 3d. Il lui reste une sous-couche 3d à moitié pleine, ce qui est favorable.', 'Fe³⁺ is [Ar] 3d⁵: iron has lost its two 4s electrons and one 3d electron. It is left with a half-full 3d subshell, which is favourable.']]] }
  ],
  quiz: [
    { q: ['Que dit le principe de l’aufbau?', 'What does the aufbau principle say?'], choix: [['les électrons remplissent d’abord l’énergie la plus basse', 'electrons fill the lowest energy first'], ['une case contient deux électrons', 'a box holds two electrons'], ['les électrons se mettent toujours en paires', 'electrons always form pairs']], bon: 0, oui: ['Oui.', 'Yes.'], non: ['Les électrons remplissent d’abord les niveaux d’énergie les plus bas.', 'Electrons fill the lowest energy levels first.'], voir: 1 },
    { q: ['Quel schéma d’une sous-couche 2p³ est correct?', 'Which diagram of a 2p³ subshell is correct?'], choix: [['[↑↓][↑][ ]', '[↑↓][↑][ ]'], ['[↑][↑][↑]', '[↑][↑][↑]'], ['[↑][↓][↑]', '[↑][↓][↑]']], bon: 1, oui: ['Oui. Un électron par case, tous de même spin.', 'Yes. One electron per box, all with the same spin.'], non: ['[↑][↑][↑] : un électron par case, tous de même spin.', '[↑][↑][↑]: one electron per box, all with the same spin.'], voir: 2 },
    { q: ['Quelle est la configuration du magnésium (Z = 12)?', 'What is the configuration of magnesium (Z = 12)?'], choix: [['1s² 2s² 2p⁸', '1s² 2s² 2p⁸'], ['1s² 2s² 2p⁶ 2d²', '1s² 2s² 2p⁶ 2d²'], ['1s² 2s² 2p⁶ 3s²', '1s² 2s² 2p⁶ 3s²']], bon: 2, oui: ['Oui.', 'Yes.'], non: ['1s² 2s² 2p⁶ 3s². La sous-couche 2p a six places, et 2d n’existe pas.', '1s² 2s² 2p⁶ 3s². The 2p subshell has six places, and 2d does not exist.'], voir: 3 },
    { q: ['Combien d’éléments de large mesure le bloc d?', 'How many elements wide is the d block?'], choix: [['10', '10'], ['6', '6'], ['14', '14']], bon: 0, oui: ['Oui, comme les dix places d’une sous-couche d.', 'Yes, like the ten places of a d subshell.'], non: ['Dix, comme les dix places d’une sous-couche d.', 'Ten, like the ten places of a d subshell.'], voir: 4 },
    { q: ['Quelle est la forme abrégée du calcium (Z = 20)?', 'What is the short form of calcium (Z = 20)?'], choix: [['[Ne] 4s²', '[Ne] 4s²'], ['[Ar] 3d²', '[Ar] 3d²'], ['[Ar] 4s²', '[Ar] 4s²']], bon: 2, oui: ['Oui. 18 + 2 = 20.', 'Yes. 18 + 2 = 20.'], non: ['[Ar] 4s² : 18 + 2 = 20, et 4s se remplit avant 3d.', '[Ar] 4s²: 18 + 2 = 20, and 4s fills before 3d.'], voir: 5 },
    { q: ['Quel ion a la configuration du néon?', 'Which ion has the configuration of neon?'], choix: [['Cl⁻', 'Cl⁻'], ['Al³⁺', 'Al³⁺'], ['K⁺', 'K⁺']], bon: 1, oui: ['Oui. 13 − 3 = 10 électrons.', 'Yes. 13 − 3 = 10 electrons.'], non: ['Al³⁺ : 13 − 3 = 10 électrons, comme le néon.', 'Al³⁺: 13 − 3 = 10 electrons, like neon.'], voir: 6 },
    { q: ['Quels électrons le cobalt perd-il en premier?', 'Which electrons does cobalt lose first?'], choix: [['les 4s', 'the 4s electrons'], ['les 3d', 'the 3d electrons'], ['les 3p', 'the 3p electrons']], bon: 0, oui: ['Oui. Ceux de la couche la plus éloignée.', 'Yes. Those of the farthest shell.'], non: ['Les 4s, ceux de la couche la plus éloignée.', 'The 4s electrons, those of the farthest shell.'], voir: 6 },
    { q: ['Pourquoi le chrome est-il [Ar] 4s¹ 3d⁵?', 'Why is chromium [Ar] 4s¹ 3d⁵?'], choix: [['il a perdu un électron', 'it has lost an electron'], ['une sous-couche d à moitié pleine est favorable', 'a half-full d subshell is favourable'], ['4s n’a qu’une place', '4s has only one place']], bon: 1, oui: ['Oui.', 'Yes.'], non: ['Une sous-couche d à moitié pleine donne une énergie plus basse.', 'A half-full d subshell gives a lower energy.'], voir: 7 }
  ],
  loin: [
    { id: 'aimant', titre: ['Pourquoi le fer attire l’aimant', 'Why iron is attracted to magnets'], html: [
      '<p>Un électron se comporte comme un tout petit aimant. Dans une paire, les deux spins opposés s’annulent. Un atome de fer garde quatre électrons seuls en 3d : il reste donc magnétique. Dans le fer, le nickel et le cobalt, ces petits aimants s’alignent en plus d’un atome à l’autre. C’est rare : le cuivre et l’aluminium ne collent pas à un aimant.</p><p>Les aimants des casques d’écoute contiennent du néodyme, un élément du bloc f, qui a lui aussi des électrons seuls.</p>',
      '<p>An electron behaves like a very small magnet. In a pair, the two opposite spins cancel out. An iron atom keeps four single electrons in 3d: so it stays magnetic. In iron, nickel and cobalt, these small magnets also line up from one atom to the next. This is rare: copper and aluminum do not stick to a magnet.</p><p>The magnets in headphones contain neodymium, an element of the f block, which also has single electrons.</p>'] },
    { id: 'rubis', titre: ['Le rubis et l’émeraude, un même ion', 'Ruby and emerald, the same ion'], html: [
      '<p>Le rubis est de l’oxyde d’aluminium, un solide incolore. Environ un ion aluminium sur cent y est remplacé par un ion chrome, Cr³⁺. Al³⁺ a des sous-couches pleines, mais Cr³⁺ a trois électrons 3d, qui peuvent absorber de la lumière visible. Il absorbe le violet et le vert jaune : il reste du rouge. Dans l’émeraude, le même ion est entouré autrement. Ses niveaux d’énergie sont un peu décalés, et la pierre est verte.</p>',
      '<p>Ruby is aluminum oxide, a colourless solid. About one aluminum ion in a hundred is replaced by a chromium ion, Cr³⁺. Al³⁺ has full subshells, but Cr³⁺ has three 3d electrons, which can absorb visible light. It absorbs violet and yellow-green: red is left. In emerald, the same ion has different surroundings. Its energy levels are slightly shifted, and the stone is green.</p>'] }
  ],
  sources: [
    ['OpenStax, Chemistry 2e, 6.4 Electronic Structure of Atoms', 'https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations'],
    ['Causes of Color, Ruby', 'https://www.webexhibits.org/causesofcolor/6AA.html'],
    ['Causes of Color, Emerald', 'https://webexhibits.org/causesofcolor/6AB.html'],
    ['Utrecht University, Why is iron magnetic, unlike other metals?', 'https://www.uu.nl/en/news/why-is-iron-magnetic-unlike-other-metals'],
    ['DoITPoMS, Why are some materials magnetic?', 'https://doitpoms.ac.uk/tlplib/ferromagnetic/why_magnetic.php']
  ],
  dire: { fr: { '1s²': 'un-èsse-deux', '2s²': 'deux-èsse-deux', '2p⁴': 'deux-pé-quatre', '4s²': 'quatre-èsse-deux', '3d⁴': 'trois-dé-quatre', '4s': 'quatre-èsse', '3s': 'trois-èsse', '1s': 'un-èsse', '2s': 'deux-èsse' }, en: { 'Hund’s': 'hoond’s', '1s²': 'one S two', '2s²': 'two S two', '2p⁴': 'two P four', '4s²': 'four S two', '3d⁴': 'three D four', '4s': 'four S', '3s': 'three S', '1s': 'one S', '2s': 'two S' } }
};
