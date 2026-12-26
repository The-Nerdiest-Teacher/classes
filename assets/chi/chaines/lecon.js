const LECON = {
  volet: 'B', rang: 10, outils: 'organique',
  titre: ['Les chaînes de carbone', 'Carbon chains'], court: ['Chaînes de carbone', 'Carbon chains'],
  intro: ['L’essence, la cire et le plastique sont faits de chaînes de carbone. Voici comment on les bâtit, comment on les dessine et pourquoi les plus longues sont plus difficiles à faire bouillir.', 'Gasoline, wax and plastic are made of carbon chains. Here is how we build them, how we draw them and why the longest ones are harder to boil.'],
  codes: 'B1.1, B1.2, B2.2',
  vignette: [2, 1, 'pentane'],
  couleurs: { s: '#1f55e0', d: '#b4540a', t: '#c2262e', a: '#0f7a45' },
  blocs: [
    [['Bâtir', 'Build'], '#cfe0ff', [1, 2]],
    [['Dessiner', 'Draw'], '#ddd2fb', [3]],
    [['Doubles, triples, anneaux', 'Double, triple, rings'], '#ffd9b8', [4, 5]],
    [['Bouillir', 'Boil'], '#c9efd9', [6]]
  ],
  scenes: [
    { id: 0, titre: ['Les chaînes de carbone', 'Carbon chains'], phrases: [
      ['Le gaz d’un {briquet}briquet, l’{essence}essence et la {bougie}cire d’une bougie se ressemblent beaucoup.', 'The gas in a {briquet}lighter, {essence}gasoline and the {bougie}wax of a candle are very much alike.'],
      ['Tous les trois sont faits de carbone et d’hydrogène : ce sont des [w:{hydro}hydrocarbures].', 'All three are made of carbon and hydrogen: they are [w:{hydro}hydrocarbons].'],
      ['Une seule chose change : la {longueur}longueur de la chaîne.', 'Only one thing changes: the {longueur}length of the chain.']
    ] },
    { id: 1, titre: ['Quatre liaisons', 'Four bonds'], tag: ['4 liaisons', '4 bonds'], phrases: [
      ['Le carbone a quatre électrons à partager. Il forme toujours {quatre}quatre liaisons.', 'Carbon has four electrons to share. It always forms {quatre}four bonds.'],
      ['Dans le {methane}méthane, les quatre H s’éloignent le plus possible les uns des autres. L’angle est de {angle}109,5°.', 'In {methane}methane, the four H stay as far from one another as possible. The angle is {angle}109.5°.'],
      ['Un carbone peut aussi se lier à un {autre}autre carbone, puis à un {encore}autre. Voilà pourquoi il fait des chaînes.', 'A carbon can also bond to {autre}another carbon, then to {encore}another. This is why it makes chains.']
    ],
      ligne: [['Chaque carbone forme quatre liaisons.', 'Each carbon forms four bonds.'], ['Les carbones peuvent se suivre en longues chaînes.', 'Carbons can follow one another in long chains.']],
      question: { q: ['Dans une chaîne, un carbone est lié à deux autres carbones par des liaisons simples. Combien d’hydrogènes porte-t-il?', 'In a chain, a carbon is bonded to two other carbons by single bonds. How many hydrogens does it carry?'], choix: [['un', 'one'], ['deux', 'two'], ['quatre', 'four']], bon: 1, oui: ['Oui! Deux liaisons vers les carbones, deux vers des H : quatre en tout.', 'Yes! Two bonds to carbons, two to H: four in all.'], non: [['Pas tout à fait. Il aurait seulement trois liaisons.', 'Not quite. It would have only three bonds.'], 0, ['Pas tout à fait. Avec les deux carbones, cela ferait six liaisons.', 'Not quite. With the two carbons, that would make six bonds.']] } },
    { id: 2, titre: ['Les alcanes', 'Alkanes'], tag: ['alcanes', 'alkanes'], phrases: [
      ['À chaque pas, on ajoute un C et deux H : méthane, {ethane}éthane, {propane}propane.', 'At each step, we add one C and two H: methane, {ethane}ethane, {propane}propane.'],
      ['Puis viennent le {butane}butane, le {pentane}pentane, l’{hexane}hexane.', 'Then come {butane}butane, {pentane}pentane, {hexane}hexane.'],
      ['Toutes les liaisons sont [s:simples]. Avec n carbones, un [w:{alcane}alcane] porte {formule}2n + 2 hydrogènes.', 'All the bonds are [s:single]. With n carbons, an [w:{alcane}alkane] carries {formule}2n + 2 hydrogens.'],
      ['Il n’y a plus de place pour un H de plus. On dit que l’alcane est [w:{sature}saturé].', 'There is no room for one more H. We say that the alkane is [w:{sature}saturated].']
    ],
      ligne: [['Des liaisons simples seulement : CₙH₂ₙ₊₂.', 'Single bonds only: CₙH₂ₙ₊₂.'], ['Le nom dit combien de carbones il y a.', 'The name tells how many carbons there are.']],
      question: { q: ['Quelle est la formule de l’alcane qui a huit carbones, l’octane?', 'What is the formula of the alkane with eight carbons, octane?'], choix: [['C₈H₁₈', 'C₈H₁₈'], ['C₈H₁₆', 'C₈H₁₆'], ['C₈H₈', 'C₈H₈']], bon: 0, oui: ['Oui! 2 × 8 + 2 = 18.', 'Yes! 2 × 8 + 2 = 18.'], non: [0, ['Pas tout à fait. Tu as oublié les deux H des bouts de la chaîne.', 'Not quite. You forgot the two H at the ends of the chain.'], ['Pas tout à fait. Chaque carbone du milieu porte deux H.', 'Not quite. Each carbon in the middle carries two H.']] } },
    { id: 3, titre: ['Trois façons de dessiner', 'Three ways to draw'], tag: ['formules', 'formulas'], phrases: [
      ['La formule {dev}développée montre toutes les liaisons. C’est clair, mais long à écrire.', 'The {dev}complete structural formula shows every bond. It is clear, but slow to write.'],
      ['La formule {semi}semi-développée regroupe les H avec leur carbone.', 'The {semi}condensed formula groups the H with their carbon.'],
      ['La formule {sq}squelettique ne garde que la ligne. Il y a un carbone à chaque {coin}coin et à chaque {bout}bout.', 'The {sq}skeletal formula keeps only the line. There is a carbon at every {coin}corner and at every {bout}end.'],
      ['Les H ne sont pas dessinés. Tu les {compte}comptes : chaque carbone en a assez pour faire quatre liaisons.', 'The H are not drawn. You {compte}count them: each carbon has enough to make four bonds.']
    ],
      ligne: [['Trois dessins de la même molécule.', 'Three drawings of the same molecule.'], ['Le dessin squelettique est le plus rapide pour les grandes molécules.', 'The skeletal drawing is the fastest for large molecules.']],
      question: { q: ['Une ligne brisée a cinq coins et deux bouts. Quelle molécule est-ce?', 'A zigzag line has five corners and two ends. Which molecule is it?'], choix: [['le pentane', 'pentane'], ['l’hexane', 'hexane'], ['l’heptane', 'heptane']], bon: 2, oui: ['Oui! Cinq coins et deux bouts font sept carbones.', 'Yes! Five corners and two ends make seven carbons.'], non: [['Pas tout à fait. Les bouts comptent aussi.', 'Not quite. The ends count too.'], ['Pas tout à fait. Il y a deux bouts, pas un seul.', 'Not quite. There are two ends, not just one.'], 0] } },
    { id: 4, titre: ['Doubles et triples liaisons', 'Double and triple bonds'], tag: ['alcènes, alcynes', 'alkenes, alkynes'], phrases: [
      ['Enlevons un H à deux carbones voisins. Ils se tiennent maintenant par une [d:{double}liaison double].', 'Let’s remove one H from two neighbouring carbons. They now hold each other with a [d:{double}double bond].'],
      ['C’est un [w:{alcene}alcène]. Il a deux H de moins que l’alcane : {f2}CₙH₂ₙ.', 'This is an [w:{alcene}alkene]. It has two fewer H than the alkane: {f2}CₙH₂ₙ.'],
      ['Autour d’une liaison simple, la molécule {tourne}tourne. Une liaison double la {bloque}bloque.', 'Around a single bond, the molecule {tourne}turns. A double bond {bloque}locks it.'],
      ['Avec une [t:{triple}liaison triple], c’est un [w:{alcyne}alcyne], CₙH₂ₙ₋₂. Les quatre atomes sont {droite}en ligne droite.', 'With a [t:{triple}triple bond], it is an [w:{alcyne}alkyne], CₙH₂ₙ₋₂. The four atoms are {droite}in a straight line.']
    ],
      ligne: [['Une liaison double ou triple remplace des H.', 'A double or triple bond replaces some H.'], ['La molécule est insaturée : elle peut encore recevoir des H.', 'The molecule is unsaturated: it can still take in H.']],
      predis: { avant: 2, vu: [2, 'bloque'], q: ['On essaie de tordre une liaison double. Que se passe-t-il?', 'We try to twist a double bond. What happens?'], choix: [['elle tourne comme une simple', 'it turns like a single one'], ['elle résiste', 'it resists'], ['elle devient triple', 'it becomes triple']], bon: 1 },
      question: { q: ['Une chaîne ouverte a pour formule C₅H₁₀. Que contient-elle?', 'An open chain has the formula C₅H₁₀. What does it contain?'], choix: [['une liaison double', 'one double bond'], ['une liaison triple', 'one triple bond'], ['des liaisons simples seulement', 'single bonds only']], bon: 0, oui: ['Oui! Le pentane a 12 H. Ici il en manque deux.', 'Yes! Pentane has 12 H. Here two are missing.'], non: [0, ['Pas tout à fait. Une liaison triple enlève quatre H, pas deux.', 'Not quite. A triple bond removes four H, not two.'], ['Pas tout à fait. Un alcane à cinq carbones a 12 H.', 'Not quite. An alkane with five carbons has 12 H.']] } },
    { id: 5, titre: ['Des anneaux', 'Rings'], tag: ['cycles', 'rings'], phrases: [
      ['Une chaîne peut se {ferme}refermer. Les deux bouts perdent chacun un H.', 'A chain can {ferme}close up. The two ends each lose one H.'],
      ['L’hexane devient du [w:{cyclo}cyclohexane]. Il n’est pas plat : il ressemble à une {chaise}chaise longue.', 'Hexane becomes [w:{cyclo}cyclohexane]. It is not flat: it looks like a {chaise}lounge chair.'],
      ['Le [a:{benzene}benzène] est un anneau à part, {plat}plat, avec six électrons partagés par les six carbones.', '[a:{benzene}Benzene] is a special ring, {plat}flat, with six electrons shared by the six carbons.'],
      ['Une molécule qui contient cet anneau est [w:{aroma}aromatique].', 'A molecule that contains this ring is [w:{aroma}aromatic].']
    ],
      ligne: [['La chaîne se referme en perdant deux H.', 'The chain closes up and loses two H.'], ['Le benzène est plat et très stable.', 'Benzene is flat and very stable.']],
      question: { q: ['Le cyclohexane a la même formule que…', 'Cyclohexane has the same formula as…'], choix: [['l’hexane, C₆H₁₄', 'hexane, C₆H₁₄'], ['le benzène, C₆H₆', 'benzene, C₆H₆'], ['l’hex-1-ène, C₆H₁₂', 'hex-1-ene, C₆H₁₂']], bon: 2, oui: ['Oui! Un anneau ou une liaison double coûte deux H.', 'Yes! A ring or a double bond costs two H.'], non: [['Pas tout à fait. En se refermant, la chaîne perd deux H.', 'Not quite. The chain loses two H when it closes up.'], ['Pas tout à fait. Le benzène a six H seulement.', 'Not quite. Benzene has only six H.'], 0] } },
    { id: 6, titre: ['Plus longue, plus difficile à faire bouillir', 'Longer, harder to boil'], tag: ['point d’ébullition', 'boiling point'], phrases: [
      ['Deux chaînes voisines s’attirent un peu, sur toute leur {longueur}longueur. Ce sont les [w:{london}forces de London].', 'Two neighbouring chains attract each other a little, along their whole {longueur}length. These are [w:{london}London forces].'],
      ['Plus la chaîne est longue, plus il faut {chauffe}chauffer pour les séparer.', 'The longer the chain, the more we must {chauffe}heat to separate them.'],
      ['À 20 °C, le butane est un {gaz}gaz, l’octane un {liquide}liquide, et la cire un {solide}solide.', 'At 20 °C, butane is a {gaz}gas, octane a {liquide}liquid, and wax a {solide}solid.'],
      ['Une raffinerie s’en sert. Dans la {tour}tour, les petites molécules montent {haut}en haut, les grandes restent {bas}en bas.', 'A refinery uses this. In the {tour}tower, small molecules rise {haut}to the top, large ones stay {bas}at the bottom.']
    ],
      ligne: [['Les longues chaînes s’attirent davantage.', 'Long chains attract each other more.'], ['On peut les trier selon leur point d’ébullition.', 'They can be sorted by boiling point.']],
      question: { q: ['Lequel bout à la température la plus haute?', 'Which one boils at the highest temperature?'], choix: [['le propane', 'propane'], ['l’hexane', 'hexane'], ['le décane', 'decane']], bon: 2, oui: ['Oui! Dix carbones : 174 °C, contre 69 °C pour l’hexane.', 'Yes! Ten carbons: 174 °C, compared with 69 °C for hexane.'], non: [['Pas tout à fait. Le propane bout déjà à −42 °C.', 'Not quite. Propane already boils at −42 °C.'], ['Pas tout à fait. Cherche la chaîne la plus longue.', 'Not quite. Look for the longest chain.'], 0] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['Quatre liaisons par carbone. Simples : {ane}alcane. Double : {ene}alcène. Triple : {yne}alcyne.', 'Four bonds for each carbon. Single: {ane}alkane. Double: {ene}alkene. Triple: {yne}alkyne.'],
      ['Et plus la chaîne {long}s’allonge, plus le point d’ébullition {monte}monte.', 'And the {long}longer the chain, the {monte}higher the boiling point.']
    ] }
  ],
  buts: [
    ['expliquer pourquoi le carbone forme des chaînes', 'explain why carbon forms chains', 1],
    ['trouver la formule d’un alcane à partir du nombre de carbones', 'find the formula of an alkane from its number of carbons', 2],
    ['passer d’une formule développée à une formule squelettique', 'go from a complete structural formula to a skeletal formula', 3],
    ['distinguer un alcane, un alcène et un alcyne', 'tell an alkane, an alkene and an alkyne apart', 4],
    ['reconnaître un cycle et un composé aromatique', 'recognize a ring and an aromatic compound', 5],
    ['expliquer comment la longueur change le point d’ébullition', 'explain how length changes the boiling point', 6]
  ],
  comprendre: [
    { id: 'racines', titre: ['Les dix premiers noms', 'The first ten names'], html: [
      '<div class="defile"><table><thead><tr><th>Carbones</th><th>Alcane</th><th>Formule</th><th>Point d’ébullition</th></tr></thead><tbody><tr><th>1</th><td>méthane</td><td>CH₄</td><td>−164 °C</td></tr><tr><th>2</th><td>éthane</td><td>C₂H₆</td><td>−89 °C</td></tr><tr><th>3</th><td>propane</td><td>C₃H₈</td><td>−42 °C</td></tr><tr><th>4</th><td>butane</td><td>C₄H₁₀</td><td>−1 °C</td></tr><tr><th>5</th><td>pentane</td><td>C₅H₁₂</td><td>36 °C</td></tr><tr><th>6</th><td>hexane</td><td>C₆H₁₄</td><td>69 °C</td></tr><tr><th>7</th><td>heptane</td><td>C₇H₁₆</td><td>98 °C</td></tr><tr><th>8</th><td>octane</td><td>C₈H₁₈</td><td>125 °C</td></tr><tr><th>9</th><td>nonane</td><td>C₉H₂₀</td><td>151 °C</td></tr><tr><th>10</th><td>décane</td><td>C₁₀H₂₂</td><td>174 °C</td></tr></tbody></table></div><p>Les quatre premiers noms sont à apprendre par cœur. À partir de cinq, ce sont les chiffres grecs ou latins : pent, hex, hept, oct, non, déc.</p>',
      '<div class="defile"><table><thead><tr><th>Carbons</th><th>Alkane</th><th>Formula</th><th>Boiling point</th></tr></thead><tbody><tr><th>1</th><td>methane</td><td>CH₄</td><td>−164 °C</td></tr><tr><th>2</th><td>ethane</td><td>C₂H₆</td><td>−89 °C</td></tr><tr><th>3</th><td>propane</td><td>C₃H₈</td><td>−42 °C</td></tr><tr><th>4</th><td>butane</td><td>C₄H₁₀</td><td>−1 °C</td></tr><tr><th>5</th><td>pentane</td><td>C₅H₁₂</td><td>36 °C</td></tr><tr><th>6</th><td>hexane</td><td>C₆H₁₄</td><td>69 °C</td></tr><tr><th>7</th><td>heptane</td><td>C₇H₁₆</td><td>98 °C</td></tr><tr><th>8</th><td>octane</td><td>C₈H₁₈</td><td>125 °C</td></tr><tr><th>9</th><td>nonane</td><td>C₉H₂₀</td><td>151 °C</td></tr><tr><th>10</th><td>decane</td><td>C₁₀H₂₂</td><td>174 °C</td></tr></tbody></table></div><p>The first four names have to be learned by heart. From five on, they are Greek or Latin numbers: pent, hex, hept, oct, non, dec.</p>'] },
    { id: 'famille', titre: ['Trois familles, trois formules', 'Three families, three formulas'], html: [
      '<div class="defile"><table><thead><tr><th>Famille</th><th>Liaison entre deux carbones</th><th>Fin du nom</th><th>Chaîne ouverte</th><th>Avec 4 carbones</th></tr></thead><tbody><tr><th>Alcane</th><td>simple seulement</td><td>-ane</td><td>CₙH₂ₙ₊₂</td><td>C₄H₁₀</td></tr><tr><th>Alcène</th><td>une double</td><td>-ène</td><td>CₙH₂ₙ</td><td>C₄H₈</td></tr><tr><th>Alcyne</th><td>une triple</td><td>-yne</td><td>CₙH₂ₙ₋₂</td><td>C₄H₆</td></tr></tbody></table></div><p>Chaque anneau et chaque liaison double enlève deux H. Une liaison triple en enlève quatre.</p>',
      '<div class="defile"><table><thead><tr><th>Family</th><th>Bond between two carbons</th><th>End of the name</th><th>Open chain</th><th>With 4 carbons</th></tr></thead><tbody><tr><th>Alkane</th><td>single only</td><td>-ane</td><td>CₙH₂ₙ₊₂</td><td>C₄H₁₀</td></tr><tr><th>Alkene</th><td>one double</td><td>-ene</td><td>CₙH₂ₙ</td><td>C₄H₈</td></tr><tr><th>Alkyne</th><td>one triple</td><td>-yne</td><td>CₙH₂ₙ₋₂</td><td>C₄H₆</td></tr></tbody></table></div><p>Each ring and each double bond removes two H. A triple bond removes four.</p>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Donner cinq liaisons à un carbone.</b> Vérifie chaque carbone : le total est toujours quatre.</li><li><b>Oublier les bouts</b> dans une formule squelettique. Un bout de ligne est un CH₃.</li><li><b>Croire que la chaîne est droite.</b> Les angles sont d’environ 109,5°, donc elle fait des zigzags, et elle se plie sans cesse.</li><li><b>Dire que les liaisons se brisent quand un alcane bout.</b> Les molécules se séparent les unes des autres. Elles restent entières.</li></ul>',
      '<ul><li><b>Giving a carbon five bonds.</b> Check each carbon: the total is always four.</li><li><b>Forgetting the ends</b> in a skeletal formula. The end of a line is a CH₃.</li><li><b>Thinking that the chain is straight.</b> The angles are about 109.5°, so it zigzags, and it keeps bending.</li><li><b>Saying that bonds break when an alkane boils.</b> The molecules move away from one another. They stay whole.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'atelier', titre: ['L’atelier des molécules', 'The molecule workshop'], texte: ['Bâtis une chaîne, puis place une liaison double ou triple. Trouve les molécules demandées.', 'Build a chain, then place a double or triple bond. Find the molecules on the list.'] },
    { type: 'perso', id: 'etat', titre: ['Gaz, liquide ou solide?', 'Gas, liquid or solid?'], texte: ['Change la température et regarde l’état de chaque alcane.', 'Change the temperature and look at the state of each alkane.'] },
    { type: 'trier', titre: ['Alcane, alcène ou alcyne?', 'Alkane, alkene or alkyne?'], texte: ['Ce sont toutes des chaînes ouvertes. Compte les H.', 'They are all open chains. Count the H.'], boites: [['alcane', 'alkane'], ['alcène', 'alkene'], ['alcyne', 'alkyne']], items: [
      [['C₃H₈', 'C₃H₈'], 0, ['2 × 3 + 2 = 8 : saturé.', '2 × 3 + 2 = 8: saturated.']],
      [['C₆H₁₂', 'C₆H₁₂'], 1, ['Deux H de moins que les 14 de l’hexane.', 'Two H fewer than the 14 of hexane.']],
      [['C₂H₂', 'C₂H₂'], 2, ['C’est l’éthyne, le gaz des chalumeaux.', 'This is ethyne, the gas used in welding torches.']],
      [['C₇H₁₆', 'C₇H₁₆'], 0, ['2 × 7 + 2 = 16.', '2 × 7 + 2 = 16.']],
      [['C₅H₈', 'C₅H₈'], 2, ['Quatre H de moins que les 12 du pentane.', 'Four H fewer than the 12 of pentane.']],
      [['C₂H₄', 'C₂H₄'], 1, ['C’est l’éthène, qui fait mûrir les fruits.', 'This is ethene, which ripens fruit.']]] },
    { type: 'ordre', titre: ['Du plus facile au plus difficile à faire bouillir', 'From the easiest to the hardest to boil'], texte: ['Commence par le point d’ébullition le plus bas.', 'Start with the lowest boiling point.'], items: [['méthane', 'methane'], ['butane', 'butane'], ['pentane', 'pentane'], ['octane', 'octane'], ['décane', 'decane']] },
    { type: 'calcul', titre: ['Compte les hydrogènes', 'Count the hydrogens'], items: [
      { q: ['Combien d’atomes d’hydrogène contient une molécule de nonane?', 'How many hydrogen atoms does a molecule of nonane contain?'], rep: 20, tol: 0, unite: ['H', 'H'], explique: ['2 × 9 + 2 = 20.', '2 × 9 + 2 = 20.'] },
      { q: ['Et une molécule de cyclooctane, un anneau de huit carbones?', 'And a molecule of cyclooctane, a ring of eight carbons?'], rep: 16, tol: 0, unite: ['H', 'H'], explique: ['L’octane en a 18. L’anneau en enlève deux : 16.', 'Octane has 18. The ring removes two: 16.'] },
      { q: ['Un alcane a 32 hydrogènes. Combien a-t-il de carbones?', 'An alkane has 32 hydrogens. How many carbons does it have?'], rep: 15, tol: 0, unite: ['C', 'C'], explique: ['2n + 2 = 32, donc n = 15.', '2n + 2 = 32, so n = 15.'] }] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['Une molécule d’octane a tous ses carbones sur une ligne droite.', 'An octane molecule has all its carbons on a straight line.'], false, ['Les angles autour de chaque carbone la font zigzaguer.', 'The angles around each carbon make it zigzag.']],
      [['Dans l’éthène, les six atomes sont dans un même plan.', 'In ethene, all six atoms are in one plane.'], true, ['La liaison double bloque la rotation et la garde plate.', 'The double bond stops rotation and keeps it flat.']],
      [['Quand le butane bout, ses liaisons C–H se brisent.', 'When butane boils, its C–H bonds break.'], false, ['Les molécules s’éloignent les unes des autres, sans se briser.', 'The molecules move away from one another without breaking.']],
      [['Le pétrole et l’eau ne se mélangent pas parce que les hydrocarbures ne sont pas polaires.', 'Oil and water do not mix because hydrocarbons are not polar.'], true, ['L’eau forme des liaisons hydrogène avec elle-même, pas avec un hydrocarbure.', 'Water forms hydrogen bonds with itself, not with a hydrocarbon.']]] },
    { type: 'ecrit', titre: ['Explique avec tes mots', 'Explain in your own words'], items: [
      [['En hiver, une bonbonne de butane fonctionne mal dehors, mais une bonbonne de propane fonctionne. Pourquoi?', 'In winter, a butane tank works poorly outdoors, but a propane tank works. Why?'], ['Le butane bout vers −1 °C. Quand il fait plus froid, il reste liquide et presque aucun gaz ne sort. Le propane bout à −42 °C, car sa chaîne est plus courte : il continue de s’évaporer.', 'Butane boils near −1 °C. When it is colder, it stays liquid and almost no gas comes out. Propane boils at −42 °C, because its chain is shorter: it keeps evaporating.']],
      [['Quelqu’un dessine un carbone avec une liaison double et trois H. Que lui dis-tu?', 'Someone draws a carbon with a double bond and three H. What do you say?'], ['La liaison double compte pour deux. Avec trois H, cela fait cinq liaisons, et un carbone n’en forme que quatre. Il faut enlever un H.', 'The double bond counts for two. With three H, that makes five bonds, and a carbon forms only four. One H has to go.']]] }
  ],
  quiz: [
    { q: ['Combien de liaisons un carbone forme-t-il?', 'How many bonds does a carbon form?'], choix: [['quatre', 'four'], ['deux', 'two'], ['cela dépend de la chaîne', 'it depends on the chain']], bon: 0, oui: ['Oui. Toujours quatre.', 'Yes. Always four.'], non: ['Toujours quatre. Une double compte pour deux, une triple pour trois.', 'Always four. A double one counts for two, a triple one for three.'], voir: 1 },
    { q: ['Quelle est la formule du décane?', 'What is the formula of decane?'], choix: [['C₁₀H₁₀', 'C₁₀H₁₀'], ['C₁₀H₂₀', 'C₁₀H₂₀'], ['C₁₀H₂₂', 'C₁₀H₂₂']], bon: 2, oui: ['Oui. 2 × 10 + 2 = 22.', 'Yes. 2 × 10 + 2 = 22.'], non: ['CₙH₂ₙ₊₂ avec n = 10 donne C₁₀H₂₂.', 'CₙH₂ₙ₊₂ with n = 10 gives C₁₀H₂₂.'], voir: 2 },
    { q: ['Dans une formule squelettique, que veut dire le bout d’une ligne?', 'In a skeletal formula, what does the end of a line mean?'], choix: [['un H', 'one H'], ['un CH₃', 'one CH₃'], ['une liaison vide', 'an empty bond']], bon: 1, oui: ['Oui. Un carbone et trois H.', 'Yes. One carbon and three H.'], non: ['C’est un carbone. Il lui faut trois H pour faire quatre liaisons.', 'It is a carbon. It needs three H to make four bonds.'], voir: 3 },
    { q: ['Quel mot décrit l’éthène?', 'Which word describes ethene?'], choix: [['insaturé', 'unsaturated'], ['saturé', 'saturated'], ['aromatique', 'aromatic']], bon: 0, oui: ['Oui. Sa liaison double peut encore recevoir des H.', 'Yes. Its double bond can still take in H.'], non: ['Il a une liaison double : il est insaturé.', 'It has a double bond: it is unsaturated.'], voir: 4 },
    { q: ['Qu’est-ce qui ne peut pas tourner librement?', 'What cannot turn freely?'], choix: [['une liaison C–C', 'a C–C bond'], ['une liaison C–H', 'a C–H bond'], ['une liaison C=C', 'a C=C bond']], bon: 2, oui: ['Oui. C’est important pour les isomères.', 'Yes. This matters for isomers.'], non: ['La liaison double, C=C, bloque la rotation.', 'The double bond, C=C, stops rotation.'], voir: 4 },
    { q: ['Comment est l’anneau du benzène?', 'What is the benzene ring like?'], choix: [['en forme de chaise', 'shaped like a chair'], ['plat', 'flat'], ['ouvert', 'open']], bon: 1, oui: ['Oui. Ses six carbones sont dans un même plan.', 'Yes. Its six carbons are in one plane.'], non: ['Il est plat. C’est le cyclohexane qui a la forme d’une chaise.', 'It is flat. Cyclohexane is the one shaped like a chair.'], voir: 5 },
    { q: ['Pourquoi l’octane bout-il plus haut que le butane?', 'Why does octane boil at a higher temperature than butane?'], choix: [['ses liaisons C–C sont plus fortes', 'its C–C bonds are stronger'], ['ses molécules s’attirent davantage', 'its molecules attract each other more'], ['il est polaire', 'it is polar']], bon: 1, oui: ['Oui. Plus de surface, plus de forces de London.', 'Yes. More surface, more London forces.'], non: ['Ses molécules plus longues s’attirent davantage par les forces de London.', 'Its longer molecules attract each other more through London forces.'], voir: 6 },
    { q: ['Où sort le gaz propane dans une tour de distillation?', 'Where does propane gas come out of a distillation tower?'], choix: [['en haut', 'at the top'], ['au milieu', 'in the middle'], ['en bas', 'at the bottom']], bon: 0, oui: ['Oui. Il reste gazeux même là où la tour est la moins chaude.', 'Yes. It stays a gas even where the tower is coolest.'], non: ['En haut : les petites molécules restent gazeuses jusqu’à l’endroit le moins chaud.', 'At the top: small molecules stay gaseous all the way to the coolest place.'], voir: 6 }
  ],
  loin: [
    { id: 'sables', titre: ['Du bitume à l’essence', 'From bitumen to gasoline'], html: [
      '<p>Le bitume des sables bitumineux de l’Alberta contient des molécules de plusieurs dizaines de carbones. Il est si épais qu’il ne coule presque pas à la température de la pièce. Pour en faire du carburant, on brise les longues chaînes en les chauffant : c’est le craquage. On obtient des alcanes plus courts et des alcènes, comme l’éthène, qui servent à fabriquer des plastiques. Le chauffage demande beaucoup d’énergie, ce qui ajoute des émissions de CO₂ à celles du carburant brûlé.</p>',
      '<p>The bitumen in Alberta’s oil sands contains molecules with dozens of carbons. It is so thick that it barely flows at room temperature. To turn it into fuel, the long chains are broken by heating: this is cracking. It gives shorter alkanes and also alkenes, such as ethene, which are used to make plastics. The heating takes a lot of energy, which adds CO₂ emissions to those of the fuel itself.</p>'] },
    { id: 'silicium', titre: ['Et le silicium?', 'What about silicon?'], html: [
      '<p>Le silicium est juste sous le carbone dans le tableau périodique et forme aussi quatre liaisons. Pourtant, les longues chaînes Si–Si sont rares. La liaison C–C est plus courte et plus forte (environ 347 kJ/mol) que la liaison Si–Si (environ 226 kJ/mol). Avec de l’oxygène autour, le silicium préfère se lier à lui : c’est ainsi qu’on obtient le quartz et le sable.</p>',
      '<p>Silicon is just below carbon in the periodic table and also forms four bonds. Yet long Si–Si chains are rare. The C–C bond is shorter and stronger (about 347 kJ/mol) than the Si–Si bond (about 226 kJ/mol). With oxygen around, silicon prefers to bond to it: this is how quartz and sand form.</p>'] }
  ],
  sources: [
    ['LibreTexts Chemistry, Properties of Alkanes', 'https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Chemistry_(Morsch_et_al.)/03:_Organic_Compounds-_Alkanes_and_Their_Stereochemistry/3.05:_Properties_of_Alkanes'],
    ['OpenStax, Organic Chemistry, 3.4 Naming Alkanes', 'https://openstax.org/books/organic-chemistry/pages/3-4-naming-alkanes'],
    ['Chemguide, Crude oil and fractional distillation', 'https://chemguide.co.uk/14to16/organic/distilling.html'],
    ['Penn State, Refining of Petroleum into Fuels', 'https://courses.ems.psu.edu/egee439/book/export/html/7']
  ],
  dire: { fr: {}, en: { 'separate': 'separrate', 'close': 'cloze' } }
};
