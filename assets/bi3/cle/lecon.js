const LECON = {
  volet: 'B', rang: 120, outils: ['vivant', 'nature'], fond: '#eef3ef',
  titre: ['La clé dichotomique', 'The dichotomous key'], court: ['La clé', 'The key'],
  intro: ['Tu as une feuille dans la main et tu veux le nom de l’arbre. Comparer avec deux mille espèces, une par une, est impossible. Une clé fait autre chose : elle pose une question à deux réponses, et chaque réponse jette la moitié de la pile. Trois ou quatre questions plus tard, il ne reste qu’un nom. C’est l’outil le plus simple de la biologie de terrain, et il tient sur une page.', 'You have a leaf in your hand and you want the name of the tree. Comparing it with two thousand species, one by one, is impossible. A key does something else: it asks a question with two answers, and each answer throws away half the pile. Three or four questions later, one name is left. It is the simplest tool in field biology, and it fits on one page.'],
  codes: 'B2.3',
  mots: ['clé dichotomique, couplet, caractère, échantillon, identification, taxonomie, espèce, nom scientifique, feuille simple, feuille composée, foliole, nervure, nervation palmée, nervation pennée, lobe, bord denté, aiguille, rameau, variation, polymorphisme, larve, guide de terrain, code-barres ADN, séquence, BOLD, espèce envahissante, étiquetage', 'dichotomous key, couplet, character, specimen, identification, taxonomy, species, scientific name, simple leaf, compound leaf, leaflet, vein, palmate venation, pinnate venation, lobe, toothed edge, needle, twig, variation, polymorphism, larva, field guide, DNA barcode, sequence, BOLD, invasive species, labelling'],
  vignette: [0, 2, 'moitie'],
  couleurs: { g: '#2e7d46', b: '#2a6fb0', r: '#b23a2e', v: '#6a3fb8', o: '#c98a1a' },
  blocs: [[['Le principe', 'The idea'], '#cfd8f5', [0, 1]], [['Bien choisir', 'Choosing well'], '#cfe3b8', [2, 3]], [['En faire une', 'Making one'], '#ffd08a', [4, 5]], [['Ici, aujourd’hui', 'Here, today'], '#f6cfc9', [6]]],
  scenes: [
    { id: 0, titre: ['Écarter la moitié', 'Throwing half away'], phrases: [
      ['Tu {trouve}trouves une feuille et tu veux son {nom}nom : impossible de la comparer avec deux mille espèces, une par une.', 'You {trouve}find a leaf and you want its {nom}name: comparing it with two thousand species, one by one, is impossible.'],
      ['Alors tu poses une question à {deux}deux réponses, et tu {choix}choisis celle qui colle.', 'So you ask a question with {deux}two answers, and you {choix}pick the one that fits.'],
      ['Chaque réponse écarte une {moitie}moitié de la {pile}pile, d’un coup.', 'Each answer throws away half the {moitie}pile, in one {pile}go.'],
      ['La bonne réponse mène à un numéro : tu le {suivre}suis, et tu recommences au {numero}numéro suivant.', 'The right answer leads to a number: you {suivre}follow it, and start again at the next {numero}number.'],
      ['C’est une [w:{dichotomique}clé dichotomique] : une {cle}suite de questions à deux réponses, qui finit par un nom.', 'That is a [w:{dichotomique}dichotomous key]: a {cle}run of questions with two answers, ending in a name.'] ],
      ligne: [['Une question à deux réponses, et la moitié de la pile part.', 'One question with two answers, and half the pile is gone.'], ['« Dichotomique » veut dire « coupé en deux ».', '“Dichotomous” means “cut in two”.']],
      question: { q: ['Pourquoi une clé est-elle plus rapide que de comparer une à une?', 'Why is a key faster than comparing one by one?'], choix: [['parce qu’elle donne tout de suite la bonne réponse', 'because it gives the right answer straight away'], ['parce que chaque question écarte la moitié des espèces restantes', 'because each question throws away half the species that are left'], ['parce qu’elle ne contient que les espèces rares', 'because it only holds the rare species']], bon: 1, oui: ['Oui : huit espèces tombent à une en trois questions seulement.', 'Yes: eight species come down to one in only three questions.'], non: [['Elle y mène par étapes, une question à la fois.', 'It leads there step by step, one question at a time.'], ['', ''], ['Au contraire : une clé couvre les espèces courantes d’une région.', 'The opposite: a key covers the common species of a region.']] } },

    { id: 1, titre: ['Lire une clé', 'Reading a key'], tag: ['lire', 'reading'], phrases: [
      ['Une clé est faite de [w:{couplet}couplets] {numerote}numérotés : 1, 2, 3, et ainsi de suite.', 'A key is made of numbered [w:{couplet}couplets]: 1, 2, 3, and so {numerote}on.'],
      ['Dans un couplet, deux {lettres}lettres, {ab}a et b : deux descriptions opposées.', 'In a couplet, two {lettres}letters, {ab}a and b: two opposite descriptions.'],
      ['Au bout de la ligne choisie, un numéro : tu le {suit}suis jusqu’au {numero2}numéro indiqué.', 'At the end of the line you chose, a number: you {suit}follow it to the {numero2}number it gives.'],
      ['Ou bien un {nom}nom d’espèce : tu es arrivé, et c’est la {fin}fin du chemin.', 'Or else a species {nom}name: you have arrived, and that is the {fin}end of the path.'],
      ['Ici, la feuille a des lobes et des nervures qui partent d’un même point : c’est l’{erable}érable, en trois questions. Voilà un {exemple}exemple de chemin.', 'Here, the leaf has lobes and veins from a single point: it is the {erable}maple, in three questions. That is an {exemple}example of a path.'] ],
      ligne: [['Chaque couplet : deux lignes, a et b, et où aller ensuite.', 'Each couplet: two lines, a and b, and where to go next.'], ['On arrive à un numéro, ou à un nom.', 'You land on a number, or on a name.']],
      predis: { avant: 3, vu: [3, 'fin'], q: ['Au bout d’une ligne de couplet, qu’est-ce qu’on peut trouver?', 'At the end of a couplet line, what can you find?'], choix: [['un numéro, ou un nom d’espèce', 'a number, or a species name'], ['toujours un nom d’espèce', 'always a species name'], ['une photo de l’espèce', 'a photo of the species']], bon: 0 },
      question: { q: ['Dans un couplet, que veulent dire les lettres a et b?', 'In a couplet, what do the letters a and b mean?'], choix: [['deux espèces différentes', 'two different species'], ['les deux descriptions opposées entre lesquelles tu choisis', 'the two opposite descriptions you choose between'], ['la première et la deuxième clé du livre', 'the first and second key in the book']], bon: 1, oui: ['Oui : une seule des deux décrit ton échantillon.', 'Yes: only one of the two describes your specimen.'], non: [['Pas encore : ce sont des descriptions, pas des noms.', 'Not yet: they are descriptions, not names.'], ['', ''], ['Non : a et b sont les deux moitiés d’un même couplet.', 'No: a and b are the two halves of one couplet.']] } },

    { id: 2, titre: ['Le bon caractère', 'The right character'], tag: ['caractère', 'character'], phrases: [
      ['Un bon caractère est {stable}stable : il ne {change}change pas d’un individu à l’autre.', 'A good character is {stable}stable: it does not {change}change from one individual to the next.'],
      ['Les meilleurs se {compter}comptent ou se décrivent : cinq pétales, huit pattes, la {forme}forme du bord.', 'The best ones can be {compter}counted or described: five petals, eight legs, the {forme}shape of the edge.'],
      ['La {couleur}couleur, elle, {varie}varie beaucoup : ces trois coquilles sont de la même espèce.', 'Colour, on the other hand, {couleur}varies a lot: these three shells are the same {varie}species.'],
      ['La {taille}taille ne suffit pas non plus, sans point de {reference}référence : grand par rapport à quoi?', 'Size is not enough either, with no point of {taille}reference: big compared with {reference}what?'],
      ['Et un bon caractère est {visible}visible quand tu regardes, pas seulement une semaine par {annee}année.', 'And a good character is {visible}there when you look, not only one week a {annee}year.'] ],
      ligne: [['On compte et on décrit ; on ne se fie pas à la couleur.', 'Count and describe; do not trust colour.'], ['Grand, petit, joli : ces mots ne servent pas dans une clé.', 'Big, small, pretty: those words are no use in a key.']],
      question: { q: ['Pourquoi la couleur est-elle un mauvais caractère pour une clé?', 'Why is colour a poor character for a key?'], choix: [['parce qu’elle est difficile à voir', 'because it is hard to see'], ['parce qu’elle change souvent à l’intérieur d’une même espèce', 'because it often changes inside one single species'], ['parce qu’elle n’existe pas chez les plantes', 'because plants do not have any']], bon: 1, oui: ['Oui : l’escargot des haies et la coccinelle asiatique en sont des exemples célèbres.', 'Yes: the grove snail and the harlequin ladybird are famous examples.'], non: [['Elle se voit très bien : c’est justement le piège.', 'It shows very well: that is exactly the trap.'], ['', ''], ['Les plantes ont des couleurs, qui varient aussi.', 'Plants have colours, which vary too.']] } },

    { id: 3, titre: ['Couper la pile en deux', 'Cutting the pile in two'], tag: ['couper', 'cutting'], phrases: [
      ['Chaque question {coupe}coupe la pile en {deux2}deux, et c’est là toute sa force.', 'Each question {coupe}cuts the pile in {deux2}two, and that is where its power lies.'],
      ['{huit}Huit espèces deviennent deux {paquets}paquets de quatre.', '{huit}Eight species become two {paquets}piles of four.'],
      ['Puis quatre paquets de deux, puis un seul : trois {questions}questions suffisent pour huit espèces, et {quatre}quatre pour seize.', 'Then four piles of two, then one: three {questions}questions are enough for eight species, and {quatre}four for sixteen.'],
      ['Une {mauvaise}mauvaise question laisse une espèce d’un côté et {sept}sept de l’autre : il reste presque tout à faire.', 'A {mauvaise}poor question leaves one species on one side and {sept}seven on the other: almost everything is still to do.'],
      ['Couper en {moitie3}moitiés égales, c’est ce qui va le plus {vite}vite.', 'Cutting into equal {moitie3}halves is what goes {vite}fastest.'] ],
      ligne: [['Huit espèces, trois questions ; seize espèces, quatre.', 'Eight species, three questions; sixteen species, four.'], ['Une question qui laisse 1 et 7 ne fait presque rien.', 'A question that leaves 1 and 7 does almost nothing.']],
      predis: { avant: 2, vu: [2, 'questions'], q: ['Combien de questions faut-il, au minimum, pour trouver une espèce parmi seize?', 'How many questions does it take, at least, to find one species among sixteen?'], choix: [['quinze', 'fifteen'], ['huit', 'eight'], ['quatre', 'four']], bon: 2 },
      question: { q: ['Quelle question est la meilleure, pour une pile de huit espèces?', 'Which question is the best, for a pile of eight species?'], choix: [['celle qui sépare quatre espèces et quatre espèces', 'the one that separates four species and four species'], ['celle qui sépare une espèce et sept espèces', 'the one that separates one species and seven species'], ['celle qui est la plus facile à voir', 'the one that is easiest to see']], bon: 0, oui: ['Oui : chaque question doit enlever le plus de travail possible.', 'Yes: each question should take away as much work as possible.'], non: [['', ''], ['Elle n’enlève qu’une espèce : il en reste sept.', 'It removes only one species: seven are left.'], ['Un caractère facile à voir est précieux, mais il doit aussi couper la pile.', 'A character that is easy to see is precious, but it also has to cut the pile.']] } },

    { id: 4, titre: ['Construire une clé', 'Building a key'], tag: ['construire', 'building'], phrases: [
      ['Prends {six}six {especes}espèces et étale-les devant toi.', 'Take {six}six {especes}species and lay them out in front of you.'],
      ['Cherche un {caractere}caractère qui en sépare une partie de l’autre, le plus également {partage}partagé possible.', 'Look for a {caractere}character that separates one part from the other, as evenly {partage}shared as possible.'],
      ['{ecrire}Écris le {couplet}couplet : 1a d’un côté, 1b de l’autre, et le numéro où chacun mène.', '{ecrire}Write the {couplet}couplet: 1a on one side, 1b on the other, and the number each one leads to.'],
      ['{recommencer}Recommence dans chaque {paquet}paquet, jusqu’à ce qu’il ne reste qu’une espèce.', '{recommencer}Start again inside each {paquet}pile, until only one species is left.'],
      ['Fais {tester}tester ta clé par un {camarade}camarade : s’il se trompe, c’est la clé qu’il faut corriger, pas lui.', 'Have a {tester}classmate {camarade}test your key: if they go wrong, it is the key that needs fixing, not them.'] ],
      ligne: [['Couper, écrire le couplet, recommencer dans chaque moitié.', 'Cut, write the couplet, start again inside each half.'], ['Une clé se teste sur quelqu’un qui ne l’a pas écrite.', 'A key is tested on someone who did not write it.']],
      question: { q: ['Ton camarade se trompe en suivant ta clé. Que fais-tu?', 'Your classmate goes wrong following your key. What do you do?'], choix: [['tu lui expliques ce qu’il fallait comprendre', 'you explain what they should have understood'], ['tu changes l’espèce qui pose problème', 'you change the species that causes trouble'], ['tu récris le couplet avec des mots plus précis', 'you rewrite the couplet with sharper words']], bon: 2, oui: ['Oui : une clé doit marcher sans son auteur à côté.', 'Yes: a key has to work without its author standing next to it.'], non: [['Si tu dois être là pour expliquer, la clé n’est pas finie.', 'If you have to be there to explain, the key is not finished.'], ['L’espèce existe : c’est la description qu’il faut revoir.', 'The species exists: it is the description that needs work.'], ['', '']] } },

    { id: 5, titre: ['Ce qu’une clé ne peut pas faire', 'What a key cannot do'], tag: ['limites', 'limits'], phrases: [
      ['Un {jeune}jeune ne ressemble pas toujours à l’{adulte}adulte : un têtard, une larve, une plantule.', 'A {jeune}young one does not always look like the {adulte}adult: a tadpole, a larva, a seedling.'],
      ['Un échantillon {abime}abîmé, ou une pièce qui {manque}manque, peut bloquer le chemin.', 'A {abime}damaged specimen, or a part that is {manque}missing, can block the path.'],
      ['La {variation}variation existe dans une même {espece}espèce : taille, couleur, nombre de taches.', 'There is {variation}variation inside one single {espece}species: size, colour, number of spots.'],
      ['Une clé couvre une {region}région et une {liste}liste d’espèces : hors de là, elle donne une réponse fausse, et avec aplomb.', 'A key covers one {region}region and one {liste}list of species: outside that, it gives a wrong answer, and confidently.'],
      ['« Je ne suis {pasur}pas sûr » est une réponse {honnete}honnête : on note, on photographie, on y revient.', '“I am {pasur}not sure” is an {honnete}honest answer: write it down, photograph it, come back to it.'] ],
      ligne: [['Jeunes, pièces manquantes, variation, espèces absentes de la liste.', 'Young ones, missing parts, variation, species not on the list.'], ['Une clé répond toujours, même quand elle a tort.', 'A key always answers, even when it is wrong.']],
      question: { q: ['Ton animal n’est pas dans la clé. Que va faire la clé?', 'Your animal is not in the key. What will the key do?'], choix: [['elle te donnera quand même un nom, et il sera faux', 'it will still give you a name, and it will be wrong'], ['elle s’arrêtera et dira qu’elle ne sait pas', 'it will stop and say it does not know'], ['elle ajoutera l’espèce automatiquement', 'it will add the species automatically']], bon: 0, oui: ['Oui : c’est pourquoi on regarde toujours si la réponse a du sens.', 'Yes: that is why you always check whether the answer makes sense.'], non: [['', ''], ['Une clé n’a aucun moyen de savoir qu’une espèce lui manque.', 'A key has no way of knowing that a species is missing from it.'], ['Une clé de papier ne s’écrit pas toute seule.', 'A paper key does not write itself.']] } },

    { id: 6, titre: ['Du papier à l’ADN', 'From paper to DNA'], tag: ['ADN', 'DNA'], phrases: [
      ['Sur le terrain, un {guide}guide de {papier}papier, une clé et une loupe suffisent souvent.', 'In the field, a paper {guide}guide, a key and a hand lens are often {papier}enough.'],
      ['Une {appli}appli de {photo}photos propose un nom en deux secondes, mais c’est toi qui vérifies les caractères.', 'A photo {appli}app suggests a name in two seconds, but you are the one who {photo}checks the characters.'],
      ['Depuis vingt ans, on lit aussi un court bout d’{adn}ADN comme un code à {barres}barres.', 'For twenty years, a short piece of {adn}DNA has also been read like a {barres}barcode.'],
      ['L’idée est née ici : à {guelph}Guelph, en Ontario, en 2003, avec Paul {hebert}Hebert et son équipe.', 'The idea was born here: at {guelph}Guelph, in Ontario, in 2003, with Paul {hebert}Hebert and his team.'],
      ['En dix ans, {cinqcent}500 000 espèces ont reçu leur code ; des relevés ont montré que de 10 à 50 % des {poisson}poissons vendus étaient mal étiquetés.', 'In ten years, {cinqcent}500,000 species got their code; surveys showed that 10 to 50% of the {poisson}fish sold were mislabelled.'] ],
      ligne: [['Le papier, la photo et l’ADN répondent à la même question.', 'Paper, photo and DNA answer the same question.'], ['Le code-barres de la vie est né en Ontario, en 2003.', 'The barcode of life was born in Ontario, in 2003.']],
      question: { q: ['Qu’est-ce qu’un code-barres ADN?', 'What is a DNA barcode?'], choix: [['tout le génome d’une espèce', 'the whole genome of a species'], ['un court bout d’ADN qui sert à reconnaître l’espèce', 'a short piece of DNA used to recognize the species'], ['une étiquette collée sur l’échantillon', 'a label stuck on the specimen']], bon: 1, oui: ['Oui : on le compare à une base de données, comme un code à la caisse.', 'Yes: it is compared with a database, like a code at the till.'], non: [['Le génome entier serait beaucoup trop long à lire pour cet usage.', 'The whole genome would be far too long to read for this job.'], ['', ''], ['L’étiquette, elle, peut mentir : c’est justement ce que le code révèle.', 'A label can lie: that is exactly what the code shows up.']] } },

    { id: 'bilan', titre: ['Ce qu’il faut retenir', 'What to keep'], phrases: [
      ['{lire2}Lire une clé : un couplet, deux choix, un numéro, puis un nom.', '{lire2}Reading a key: one couplet, two choices, a number, then a name.'],
      ['Choisir un {caractere2}caractère stable : on compte et on décrit, on ne se fie pas à la couleur.', 'Choosing a stable {caractere2}character: count and describe, do not trust colour.'],
      ['Chaque question {couper2}coupe la pile en deux : huit espèces, trois questions.', 'Each question {couper2}cuts the pile in two: eight species, three questions.'],
      ['Une clé a des {limites2}limites : les jeunes, la variation, les espèces absentes de la liste.', 'A key has {limites2}limits: young ones, variation, species that are not on the list.'],
      ['Et l’{adn2}ADN sert de clé aussi, depuis Guelph, en 2003.', 'And {adn2}DNA works as a key too, from Guelph, in 2003.'] ] }
  ],
  buts: [
    ['expliquer comment une clé écarte la moitié des espèces à chaque question', 'explain how a key throws away half the species at each question', 0],
    ['suivre une clé dichotomique jusqu’à un nom', 'follow a dichotomous key down to a name', 1],
    ['distinguer un bon caractère d’un mauvais', 'tell a good character from a poor one', 2],
    ['dire combien de questions il faut pour 8 ou 16 espèces', 'say how many questions it takes for 8 or 16 species', 3],
    ['construire une clé pour quelques espèces, et la faire tester', 'build a key for a few species, and have it tested', 4],
    ['nommer trois limites d’une clé', 'name three limits of a key', 5],
    ['dire ce qu’est un code-barres ADN et d’où il vient', 'say what a DNA barcode is and where it comes from', 6]
  ],
  comprendre: [
    { id: 'cles', titre: ['La clé des six arbres', 'The key to the six trees'], html: [`<div class="defile"><table class="compare">
      <thead><tr><th>Couplet</th><th>Ce que tu vois</th><th>Va à</th></tr></thead>
      <tbody>
      <tr><td>1a</td><td>des aiguilles</td><td>2</td></tr>
      <tr><td>1b</td><td>une feuille large et plate</td><td>3</td></tr>
      <tr><td>2a</td><td>les aiguilles sont groupées en paquets</td><td><strong>le pin blanc</strong></td></tr>
      <tr><td>2b</td><td>les aiguilles sont seules sur le rameau</td><td><strong>l’épinette blanche</strong></td></tr>
      <tr><td>3a</td><td>plusieurs folioles sur une même tige</td><td><strong>le frêne blanc</strong></td></tr>
      <tr><td>3b</td><td>la feuille est d’une seule pièce</td><td>4</td></tr>
      <tr><td>4a</td><td>le bord est découpé en lobes</td><td>5</td></tr>
      <tr><td>4b</td><td>le bord est denté, sans lobes</td><td><strong>le bouleau à papier</strong></td></tr>
      <tr><td>5a</td><td>les nervures partent toutes d’un même point</td><td><strong>l’érable à sucre</strong></td></tr>
      <tr><td>5b</td><td>les lobes se suivent le long d’une nervure centrale</td><td><strong>le chêne rouge</strong></td></tr>
      </tbody></table></div>`, `<div class="defile"><table class="compare">
      <thead><tr><th>Couplet</th><th>What you see</th><th>Go to</th></tr></thead>
      <tbody>
      <tr><td>1a</td><td>needles</td><td>2</td></tr>
      <tr><td>1b</td><td>a wide, flat leaf</td><td>3</td></tr>
      <tr><td>2a</td><td>the needles are in bundles</td><td><strong>white pine</strong></td></tr>
      <tr><td>2b</td><td>the needles are single on the twig</td><td><strong>white spruce</strong></td></tr>
      <tr><td>3a</td><td>several leaflets on one stalk</td><td><strong>white ash</strong></td></tr>
      <tr><td>3b</td><td>the leaf is a single piece</td><td>4</td></tr>
      <tr><td>4a</td><td>the edge is cut into lobes</td><td>5</td></tr>
      <tr><td>4b</td><td>the edge is toothed, with no lobes</td><td><strong>paper birch</strong></td></tr>
      <tr><td>5a</td><td>the veins all start from one point</td><td><strong>sugar maple</strong></td></tr>
      <tr><td>5b</td><td>the lobes follow one central vein</td><td><strong>red oak</strong></td></tr>
      </tbody></table></div>`] },
    { id: 'bonmauvais', titre: ['Bon caractère, mauvais caractère', 'Good character, poor character'], html: [`<div class="defile"><table class="compare">
      <thead><tr><th>Ça marche</th><th>Pourquoi</th><th>Ça ne marche pas</th><th>Pourquoi</th></tr></thead>
      <tbody>
      <tr><td>compter (5 pétales, 8 pattes)</td><td>un nombre ne se discute pas</td><td>la couleur</td><td>elle varie dans l’espèce</td></tr>
      <tr><td>la forme du bord, des nervures</td><td>elle se décrit avec des mots précis</td><td>« grand » ou « petit »</td><td>sans référence, ça ne veut rien dire</td></tr>
      <tr><td>la position (opposées, alternes)</td><td>elle se voit sur n’importe quel rameau</td><td>la beauté, l’odeur « bizarre »</td><td>chacun la juge autrement</td></tr>
      <tr><td>ce qui se voit toute l’année</td><td>la clé sert aussi en hiver</td><td>les fleurs seulement</td><td>elles durent une semaine ou deux</td></tr>
      </tbody></table></div>`, `<div class="defile"><table class="compare">
      <thead><tr><th>Works</th><th>Why</th><th>Does not work</th><th>Why</th></tr></thead>
      <tbody>
      <tr><td>counting (5 petals, 8 legs)</td><td>a number is not up for debate</td><td>colour</td><td>it varies inside the species</td></tr>
      <tr><td>the shape of the edge, of the veins</td><td>it can be described with sharp words</td><td>“big” or “small”</td><td>with no reference it means nothing</td></tr>
      <tr><td>position (opposite, alternate)</td><td>it shows on any twig</td><td>beauty, a “strange” smell</td><td>everyone judges it differently</td></tr>
      <tr><td>what shows all year</td><td>the key works in winter too</td><td>flowers only</td><td>they last a week or two</td></tr>
      </tbody></table></div>`] },
    { id: 'combien', titre: ['Combien de questions?', 'How many questions?'], html: [`<div class="defile"><table class="compare">
      <thead><tr><th>Espèces dans la clé</th><th>Questions, si chaque coupe est égale</th><th>Questions, si chaque coupe enlève une seule espèce</th></tr></thead>
      <tbody>
      <tr><td>4</td><td>2</td><td>3</td></tr>
      <tr><td>8</td><td>3</td><td>7</td></tr>
      <tr><td>16</td><td>4</td><td>15</td></tr>
      <tr><td>64</td><td>6</td><td>63</td></tr>
      <tr><td>1 024</td><td>10</td><td>1 023</td></tr>
      </tbody></table></div>`, `<div class="defile"><table class="compare">
      <thead><tr><th>Species in the key</th><th>Questions, if each cut is even</th><th>Questions, if each cut removes one species</th></tr></thead>
      <tbody>
      <tr><td>4</td><td>2</td><td>3</td></tr>
      <tr><td>8</td><td>3</td><td>7</td></tr>
      <tr><td>16</td><td>4</td><td>15</td></tr>
      <tr><td>64</td><td>6</td><td>63</td></tr>
      <tr><td>1,024</td><td>10</td><td>1,023</td></tr>
      </tbody></table></div>`] }
  ],
  exercices: [
    { type: 'perso', id: 'clef', titre: ['Suis la clé jusqu’au nom', 'Follow the key to the name'], texte: ['Un échantillon t’est donné. À chaque couplet, choisis la ligne qui lui correspond. Compte tes questions : en faut-il toujours le même nombre?', 'You are given a specimen. At each couplet, choose the line that fits it. Count your questions: is it always the same number?'] },
    { type: 'perso', id: 'couper', titre: ['Quelle question poser en premier?', 'Which question to ask first?'], texte: ['Huit espèces, quatre questions possibles. Choisis la première, puis la deuxième, et regarde la taille du plus gros paquet qui reste.', 'Eight species, four possible questions. Choose the first, then the second, and watch the size of the biggest pile that is left.'] },
    { type: 'nommer', titre: ['Reconnaître les six feuilles', 'Recognizing the six leaves'], image: 'feuilles', cadre: [12, 7.4], points: [
      [-4.6, 1.5, ['le pin : des aiguilles en paquets', 'pine: needles in bundles'], ['Chez le pin blanc, elles vont par cinq.', 'In white pine they go in fives.']],
      [0, 1.5, ['l’épinette : des aiguilles seules', 'spruce: single needles'], ['Une par une, tout autour du rameau.', 'One by one, all around the twig.']],
      [4.6, 1.5, ['le frêne : une feuille composée', 'ash: a compound leaf'], ['Plusieurs folioles sur une même tige.', 'Several leaflets on one stalk.']],
      [-4.6, -1.9, ['le bouleau : un bord denté', 'birch: a toothed edge'], ['Une seule pièce, sans lobes.', 'A single piece, with no lobes.']],
      [0, -1.9, ['l’érable : des nervures palmées', 'maple: palmate veins'], ['Toutes les nervures partent d’un même point.', 'All the veins start from one point.']],
      [4.6, -1.9, ['le chêne : des lobes pennés', 'oak: pinnate lobes'], ['Les lobes se suivent le long d’une nervure centrale.', 'The lobes follow one central vein.']] ] },
    { type: 'trierphotos', titre: ['Deux espèces, beaucoup de couleurs', 'Two species, many colours'], boites: [['L’escargot des haies', 'The grove snail'], ['La coccinelle asiatique', 'The harlequin ladybird']], items: [
      ['photos/cepaea1', ['une coquille jaune rayée', 'a striped yellow shell'], 0, ['Cepaea nemoralis : la coquille change, l’espèce non.', 'Cepaea nemoralis: the shell changes, the species does not.']],
      ['photos/cepaea2', ['une coquille brune', 'a brown shell'], 0, ['Même espèce, autre forme de coquille.', 'Same species, another shell form.']],
      ['photos/cepaea4', ['une coquille rose', 'a pink shell'], 0, ['Même espèce encore.', 'The same species again.']],
      ['photos/cepaea6', ['une coquille sans bande', 'a shell with no band'], 0, ['Le nombre de bandes varie aussi.', 'The number of bands varies too.']],
      ['photos/harm1', ['une coccinelle orange', 'an orange ladybird'], 1, ['Harmonia axyridis : de 0 à 19 points selon l’individu.', 'Harmonia axyridis: from 0 to 19 spots depending on the individual.']],
      ['photos/harm3', ['une coccinelle très tachetée', 'a heavily spotted ladybird'], 1, ['Même espèce que la précédente.', 'The same species as the one before.']],
      ['photos/harm5', ['une coccinelle noire et rouge', 'a black and red ladybird'], 1, ['La forme noire existe aussi.', 'The black form exists too.']],
      ['photos/harm8', ['une coccinelle pâle', 'a pale ladybird'], 1, ['Compter les points ne donne pas l’espèce ici.', 'Counting spots does not give the species here.']] ] },
    { type: 'trier', titre: ['Bon caractère ou mauvais caractère?', 'Good character or poor character?'], boites: [['Bon caractère', 'Good character'], ['Mauvais caractère', 'Poor character']], items: [
      [['le nombre de pattes', 'the number of legs'], 0, ['Un nombre se compte, et il ne change pas.', 'A number can be counted, and it does not change.']],
      [['la couleur de la coquille', 'the colour of the shell'], 1, ['Elle varie dans une même espèce.', 'It varies inside one species.']],
      [['la forme du bord de la feuille', 'the shape of the leaf edge'], 0, ['Dentée, lobée, lisse : ça se décrit.', 'Toothed, lobed, smooth: that can be described.']],
      [['« c’est un gros oiseau »', '“it is a big bird”'], 1, ['Gros par rapport à quoi?', 'Big compared with what?']],
      [['les feuilles opposées ou alternes', 'leaves opposite or alternate'], 0, ['La position se voit sur n’importe quel rameau.', 'Position shows on any twig.']],
      [['la couleur des fleurs, en février', 'the colour of the flowers, in February'], 1, ['Il n’y a pas de fleurs : la clé doit servir toute l’année.', 'There are no flowers: the key has to work all year.']],
      [['le nombre de bandes sur la coquille', 'the number of bands on the shell'], 1, ['Il varie aussi chez l’escargot des haies.', 'It varies too in the grove snail.']],
      [['la présence d’une mâchoire', 'having a jaw or not'], 0, ['Soit elle est là, soit elle ne l’est pas.', 'Either it is there, or it is not.']] ] },
    { type: 'associer', titre: ['Chaque ligne et son arbre', 'Each line and its tree'], items: [
      [['des aiguilles en paquets', 'needles in bundles'], ['le pin blanc', 'white pine']],
      [['des aiguilles seules sur le rameau', 'single needles on the twig'], ['l’épinette blanche', 'white spruce']],
      [['plusieurs folioles sur une tige', 'several leaflets on one stalk'], ['le frêne blanc', 'white ash']],
      [['une seule pièce, bord denté', 'a single piece, toothed edge'], ['le bouleau à papier', 'paper birch']],
      [['des lobes, nervures d’un même point', 'lobes, veins from one point'], ['l’érable à sucre', 'sugar maple']],
      [['des lobes le long d’une nervure centrale', 'lobes along one central vein'], ['le chêne rouge', 'red oak']] ] },
    { type: 'ordre', titre: ['Construire une clé, dans l’ordre', 'Building a key, in order'], items: [
      ['Rassemble les espèces et observe-les toutes avant d’écrire.', 'Gather the species and look at them all before writing anything.'],
      ['Cherche un caractère qui coupe le groupe en deux parts semblables.', 'Look for a character that cuts the group into two similar parts.'],
      ['Écris le couplet 1a et 1b, avec le numéro où chacun mène.', 'Write couplet 1a and 1b, with the number each one leads to.'],
      ['Recommence à l’intérieur de chaque moitié, jusqu’à une seule espèce.', 'Start again inside each half, down to a single species.'],
      ['Donne ta clé à un camarade et corrige ce qui l’a fait hésiter.', 'Give your key to a classmate and fix whatever made them hesitate.'] ] },
    { type: 'calcul', titre: ['Compter les questions', 'Counting the questions'], items: [
      { q: ['Une clé coupe la pile en deux parts égales à chaque question. Combien de questions faut-il pour trouver une espèce parmi 16?', 'A key cuts the pile into two equal parts at each question. How many questions does it take to find one species among 16?'], rep: 4, tol: .02, unite: ['questions', 'questions'], explique: ['16 → 8 → 4 → 2 → 1 : quatre questions, car 2⁴ = 16.', '16 → 8 → 4 → 2 → 1: four questions, because 2⁴ = 16.'] },
      { q: ['Et pour 64 espèces, toujours avec des coupes égales?', 'And for 64 species, still with even cuts?'], rep: 6, tol: .02, unite: ['questions', 'questions'], explique: ['2⁶ = 64, donc six questions.', '2⁶ = 64, so six questions.'] },
      { q: ['Une clé de 8 espèces pose des questions qui n’enlèvent qu’une espèce à la fois. Combien de questions au pire?', 'A key of 8 species asks questions that remove only one species at a time. How many questions at worst?'], rep: 7, tol: .02, unite: ['questions', 'questions'], explique: ['Il faut écarter 7 espèces une par une : 7 questions.', 'Seven species have to go one by one: 7 questions.'] },
      { q: ['En dix ans, 500 000 espèces ont reçu un code-barres ADN. Combien par jour, en moyenne? (Prends 3 650 jours.)', 'In ten years, 500,000 species got a DNA barcode. How many a day, on average? (Take 3,650 days.)'], rep: 137, tol: .05, unite: ['espèces par jour', 'species a day'], explique: ['500 000 ÷ 3 650 ≈ 137 espèces par jour.', '500,000 ÷ 3,650 ≈ 137 species a day.'] } ] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['Dans un couplet, les deux lignes décrivent deux espèces.', 'In a couplet, the two lines describe two species.'], false, ['Elles décrivent deux caractères opposés, et mènent plus loin.', 'They describe two opposite characters, and lead further on.']],
      [['Une bonne question coupe la pile en deux parts semblables.', 'A good question cuts the pile into two similar parts.'], true, ['C’est ce qui réduit le travail le plus vite.', 'That is what cuts the work down fastest.']],
      [['La couleur est un bon caractère, parce qu’elle se voit bien.', 'Colour is a good character, because it shows well.'], false, ['Elle se voit bien, mais elle varie dans une même espèce.', 'It shows well, but it varies inside one species.']],
      [['Si ton espèce n’est pas dans la clé, la clé te le dira.', 'If your species is not in the key, the key will tell you.'], false, ['Elle donnera un nom quand même : à toi de vérifier.', 'It will give a name anyway: it is up to you to check.']],
      [['Une clé écrite pour l’Ontario marche partout dans le monde.', 'A key written for Ontario works anywhere in the world.'], false, ['Une clé couvre une région et une liste d’espèces.', 'A key covers one region and one list of species.']],
      [['Le code-barres ADN sert à reconnaître une espèce avec un court bout d’ADN.', 'The DNA barcode is used to recognize a species from a short piece of DNA.'], true, ['L’idée vient de Guelph, en Ontario, en 2003.', 'The idea comes from Guelph, in Ontario, in 2003.']] ] },
    { type: 'ecrit', titre: ['Explique', 'Explain'], items: [
      [['Explique pourquoi une clé qui coupe la pile en deux à chaque question est bien plus rapide qu’une comparaison une par une.', 'Explain why a key that cuts the pile in two at each question is far faster than comparing one by one.'], ['Comparer une par une demande, au pire, autant de regards qu’il y a d’espèces : 1 000 espèces, 999 comparaisons. Une clé qui coupe en deux enlève la moitié du travail à chaque question : 1 000, puis 500, puis 250, et ainsi de suite. Dix questions suffisent pour plus de mille espèces, parce que 2¹⁰ = 1 024. C’est le même principe que chercher un mot dans un dictionnaire en ouvrant au milieu.', 'Comparing one by one takes, at worst, as many looks as there are species: 1,000 species, 999 comparisons. A key that cuts in two removes half the work at each question: 1,000, then 500, then 250, and so on. Ten questions are enough for more than a thousand species, because 2¹⁰ = 1,024. It is the same idea as finding a word in a dictionary by opening it in the middle.']],
      [['Tu écris une clé pour les arbres de la cour d’école. Donne deux caractères que tu utiliserais et deux que tu éviterais, avec la raison.', 'You are writing a key for the trees in the schoolyard. Give two characters you would use and two you would avoid, with the reason.'], ['J’utiliserais : aiguilles ou feuille plate, parce que c’est net et visible toute l’année ; et feuille simple ou composée, parce que ça se compte. J’éviterais : la couleur des feuilles, parce qu’elle change avec la saison et d’un arbre à l’autre ; et la hauteur, parce qu’un jeune arbre de la même espèce est petit. J’éviterais aussi les fleurs, qui ne durent qu’une ou deux semaines.', 'I would use: needles or a flat leaf, because it is sharp and shows all year; and simple or compound leaf, because it can be counted. I would avoid: leaf colour, because it changes with the season and from one tree to the next; and height, because a young tree of the same species is small. I would also avoid flowers, which only last a week or two.']] ] },
    { type: 'cartes', titre: ['Les mots de la leçon', 'The words of the lesson'], items: [
      [['clé dichotomique', 'dichotomous key'], ['une suite de questions à deux réponses', 'a run of questions with two answers']],
      [['couplet', 'couplet'], ['les deux lignes a et b d’une même question', 'the two lines, a and b, of one question']],
      [['caractère', 'character'], ['ce qu’on observe pour décider : forme, nombre, position', 'what you look at to decide: shape, number, position']],
      [['feuille composée', 'compound leaf'], ['une feuille faite de plusieurs folioles', 'a leaf made of several leaflets']],
      [['nervation palmée', 'palmate venation'], ['les nervures partent toutes d’un même point', 'the veins all start from one point']],
      [['variation', 'variation'], ['les différences entre individus d’une même espèce', 'the differences between individuals of one species']],
      [['guide de terrain', 'field guide'], ['le livre qui réunit clés, descriptions et images', 'the book that holds keys, descriptions and pictures']],
      [['code-barres ADN', 'DNA barcode'], ['un court bout d’ADN qui identifie l’espèce', 'a short piece of DNA that identifies the species']] ] }
  ],
  quiz: [
    { q: ['Que veut dire « dichotomique »?', 'What does “dichotomous” mean?'], choix: [['qui donne deux noms', 'that gives two names'], ['coupé en deux', 'cut in two'], ['très ancien', 'very old']], bon: 1, oui: ['Oui : chaque couplet coupe la pile en deux.', 'Yes: each couplet cuts the pile in two.'], non: ['Le mot vient du grec : coupé en deux.', 'The word comes from Greek: cut in two.'], voir: 0 },
    { q: ['Dans un couplet, que trouve-t-on au bout de la ligne choisie?', 'At the end of the line you choose in a couplet, what do you find?'], choix: [['un numéro de couplet, ou un nom d’espèce', 'a couplet number, or a species name'], ['une photo', 'a photo'], ['la liste de toutes les espèces', 'the list of every species']], bon: 0, oui: ['Oui : on suit le numéro, ou on s’arrête sur le nom.', 'Yes: you follow the number, or you stop at the name.'], non: ['Un numéro, qui mène au couplet suivant, ou bien un nom.', 'A number, which leads to the next couplet, or else a name.'], voir: 1 },
    { q: ['Pourquoi la couleur est-elle à éviter dans une clé?', 'Why should colour be avoided in a key?'], choix: [['parce qu’elle est difficile à décrire', 'because it is hard to describe'], ['parce qu’elle varie à l’intérieur d’une même espèce', 'because it varies inside one single species'], ['parce que les daltoniens ne la voient pas', 'because colour-blind people cannot see it']], bon: 1, oui: ['Oui : l’escargot des haies a des coquilles jaunes, roses ou brunes.', 'Yes: the grove snail has yellow, pink or brown shells.'], non: ['Parce qu’elle change d’un individu à l’autre dans l’espèce.', 'Because it changes from one individual to the next inside the species.'], voir: 2 },
    { q: ['Combien de questions faut-il, au minimum, pour une clé de 8 espèces?', 'How many questions does it take, at least, for a key of 8 species?'], choix: [['sept', 'seven'], ['quatre', 'four'], ['trois', 'three']], bon: 2, oui: ['Oui : 8 → 4 → 2 → 1, parce que 2³ = 8.', 'Yes: 8 → 4 → 2 → 1, because 2³ = 8.'], non: ['Trois, si chaque question coupe la pile en deux parts égales.', 'Three, if each question cuts the pile into two equal parts.'], voir: 3 },
    { q: ['Une question sépare 1 espèce d’un côté et 7 de l’autre. Que peut-on en dire?', 'A question separates 1 species on one side and 7 on the other. What can you say about it?'], choix: [['elle fait avancer très peu', 'it moves you forward very little'], ['elle est la meilleure possible', 'it is the best one possible'], ['elle est interdite dans une clé', 'it is not allowed in a key']], bon: 0, oui: ['Oui : il reste presque toute la pile à trier.', 'Yes: nearly the whole pile is still to sort.'], non: ['Elle est permise, mais elle n’enlève qu’une espèce sur huit.', 'It is allowed, but it removes only one species out of eight.'], voir: 3 },
    { q: ['Quelle est la bonne façon de tester ta clé?', 'What is the right way to test your key?'], choix: [['la relire toi-même', 'read it over yourself'], ['la faire suivre par quelqu’un qui ne l’a pas écrite', 'have someone who did not write it follow it'], ['la comparer à une clé de livre', 'compare it with a key from a book']], bon: 1, oui: ['Oui : si cette personne hésite, c’est le couplet qu’il faut récrire.', 'Yes: if that person hesitates, it is the couplet that needs rewriting.'], non: ['En la faisant suivre par quelqu’un d’autre : toi, tu sais déjà la réponse.', 'By having someone else follow it: you already know the answer.'], voir: 4 },
    { q: ['Ton échantillon n’est pas dans la clé. Que se passe-t-il?', 'Your specimen is not in the key. What happens?'], choix: [['la clé s’arrête d’elle-même', 'the key stops by itself'], ['la clé donne quand même un nom, qui sera faux', 'the key still gives a name, which will be wrong'], ['la clé propose d’ajouter l’espèce', 'the key offers to add the species']], bon: 1, oui: ['Oui : une clé répond toujours, même quand elle a tort.', 'Yes: a key always answers, even when it is wrong.'], non: ['Elle donnera un nom : c’est à toi de voir si la réponse a du sens.', 'It will give a name: it is up to you to see whether the answer makes sense.'], voir: 5 },
    { q: ['Où et quand est née l’idée du code-barres ADN?', 'Where and when was the idea of the DNA barcode born?'], choix: [['à Guelph, en Ontario, en 2003', 'at Guelph, in Ontario, in 2003'], ['à Paris, en 1960', 'in Paris, in 1960'], ['à Toronto, en 1990', 'in Toronto, in 1990']], bon: 0, oui: ['Oui, avec Paul Hebert et son équipe, à l’Université de Guelph.', 'Yes, with Paul Hebert and his team, at the University of Guelph.'], non: ['À Guelph, en Ontario, en 2003, avec Paul Hebert.', 'At Guelph, in Ontario, in 2003, with Paul Hebert.'], voir: 6 }
  ],
  loin: [
    { id: 'motcle', titre: ['Pourquoi deux réponses, et pas trois', 'Why two answers, and not three'], html: [`<p>« Dichotomique » vient du grec : <em>dikha</em>, en deux, et <em>temnein</em>, couper. Une clé dichotomique coupe donc en deux, encore et encore.</p>
      <p>On pourrait écrire des clés à trois ou quatre choix, et il en existe. Mais deux choix ont un avantage : la question devient une question fermée, qui a une réponse claire. « Des aiguilles ou une feuille plate? » se tranche vite. « Aiguilles, feuille plate, écaille ou rien? » demande déjà de comparer quatre descriptions à la fois, et la fatigue fait les erreurs.</p>
      <p>Le gain de vitesse, lui, vient du découpage, pas du nombre de choix : avec deux choix bien placés, dix questions suffisent pour plus de mille espèces. C’est exactement ce que fait ton cerveau quand tu cherches un mot dans un dictionnaire : tu ouvres au milieu, tu regardes la lettre, et tu jettes la moitié du livre.</p>`,
      `<p>“Dichotomous” comes from Greek: <em>dikha</em>, in two, and <em>temnein</em>, to cut. So a dichotomous key cuts in two, again and again.</p>
      <p>Keys with three or four choices could be written, and some exist. But two choices have an advantage: the question becomes a closed question, with a clear answer. “Needles or a flat leaf?” is settled fast. “Needles, flat leaf, scale or nothing?” already means comparing four descriptions at once, and tiredness is what makes mistakes.</p>
      <p>The gain in speed comes from the cutting, not from the number of choices: with two well-placed choices, ten questions are enough for more than a thousand species. It is exactly what your brain does when you look for a word in a dictionary: you open it in the middle, look at the letter, and throw half the book away.</p>`] },
    { id: 'guelph', titre: ['Le code-barres de la vie est né en Ontario', 'The barcode of life was born in Ontario'], html: [`<p>En 2003, Paul Hebert et son équipe de l’Université de Guelph ont proposé une idée simple : lire toujours le même court bout d’ADN chez tous les animaux, et s’en servir comme d’un code à barres pour reconnaître l’espèce.</p>
      <p>La base de données qui les rassemble, BOLD, est hébergée à Guelph, à l’Institut de la biodiversité de l’Ontario. En dix ans, elle contenait des codes pour 500 000 espèces et plus de quatre millions de séquences.</p>
      <p>À quoi ça sert, concrètement? À reconnaître une larve, un fragment, un bout de patte, là où aucune clé ne fonctionne. À repérer tôt une espèce envahissante, avant qu’elle coûte des milliards aux forêts et à l’agriculture. Et à vérifier ce qu’on nous vend : des relevés menés en 2011 ont trouvé que de 10 à 50 % des produits de poisson étaient mal étiquetés.</p>
      <p>Le code-barres ne remplace pas la clé : il répond à la même question avec un autre outil, et il échoue aussi, par exemple quand deux espèces très proches partagent presque la même séquence.</p>`,
      `<p>In 2003, Paul Hebert and his team at the University of Guelph proposed a simple idea: read the same short piece of DNA in every animal, and use it as a barcode to recognize the species.</p>
      <p>The database that gathers them, BOLD, is hosted at Guelph, at the Biodiversity Institute of Ontario. Within ten years it held codes for 500,000 species and more than four million sequences.</p>
      <p>What is it for, in practice? For recognizing a larva, a fragment, a piece of a leg, where no key works at all. For spotting an invasive species early, before it costs forestry and farming billions. And for checking what is being sold to us: surveys in 2011 found that 10 to 50% of fish products were mislabelled.</p>
      <p>The barcode does not replace the key: it answers the same question with another tool, and it fails too, for instance when two very close species share almost the same sequence.</p>`] },
    { id: 'terrain', titre: ['Ce qu’un bon carnet de terrain contient', 'What a good field notebook holds'], html: [`<p>Une identification qui ne s’écrit pas se perd. Sur le terrain, quatre choses se notent avant de chercher le nom : la date, l’endroit (le plus précis possible), ce que tu vois autour (sol, lumière, voisins), et les caractères que tu as utilisés.</p>
      <p>Ce dernier point est le plus souvent oublié, et c’est le plus utile. Écrire « feuille composée, 7 folioles, feuilles opposées » permet à quelqu’un d’autre, ou à toi dans six mois, de vérifier ton chemin. Écrire seulement « frêne » ne permet rien du tout.</p>
      <p>Une photo aide, si elle montre ce qui sert à décider : la feuille entière à plat, le bord de près, le rameau avec deux feuilles pour voir leur position, et un objet connu à côté pour l’échelle. Et si le doute reste, on écrit le doute : « frêne, probable ; je n’ai pas vu le bourgeon ».</p>`,
      `<p>An identification that is not written down is lost. In the field, four things are noted before looking for the name: the date, the place (as precisely as possible), what is around (soil, light, neighbours), and the characters you used.</p>
      <p>That last point is the one most often skipped, and the most useful. Writing “compound leaf, 7 leaflets, leaves opposite” lets someone else, or you in six months, check your path. Writing only “ash” lets nobody check anything.</p>
      <p>A photo helps, if it shows what decides: the whole leaf laid flat, the edge close up, the twig with two leaves to show their position, and a known object beside it for scale. And if doubt remains, write the doubt: “ash, probably; I did not see the bud”.</p>`] }
  ],
  sources: [
    [['Université de Guelph, « 10 things to know about DNA barcoding »', 'University of Guelph, “10 things to know about DNA barcoding”'], 'https://www.uoguelph.ca/research/sites/default/files/public/ten_things_dna_barcoding_v2.pdf'],
    [['OpenStax, Biology 2e, 20.1 : classer le vivant', 'OpenStax, Biology 2e, 20.1: organizing life on Earth'], 'https://openstax.org/books/biology-2e/pages/20-1-organizing-life-on-earth'],
    [['Photo de Dominic (Necturus maculosus, CC BY 4.0), détourée, iNaturalist', 'Photo by Dominic (Necturus maculosus, CC BY 4.0), cut out, iNaturalist'], 'https://www.inaturalist.org/photos/545512637'],
    [['Photos dans le domaine public (CC0), iNaturalist : Aidan Hamilton, Aleksandra Pogorzelska, Allan Harris, Andrew Cunnington, Carter Dorscht, empressmoth, Erin Springinotic, hhkaaks, Jason Thompson, lightbed, Lynn Harper, Philip Precey, Sarah Adamson, tasty_y', 'Photos in the public domain (CC0), iNaturalist: Aidan Hamilton, Aleksandra Pogorzelska, Allan Harris, Andrew Cunnington, Carter Dorscht, empressmoth, Erin Springinotic, hhkaaks, Jason Thompson, lightbed, Lynn Harper, Philip Precey, Sarah Adamson, tasty_y'], 'https://www.inaturalist.org/']
  ],
  dire: { fr: { 'dichotomique': 'di-kotomique', 'dichotomiques': 'di-kotomiques', 'foliole': 'folio-le', 'folioles': 'folio-les', 'Guelph': 'Guelf', 'Hebert': 'Hébeur', 'BOLD': 'bold', 'ADN': 'a dé enne', 'nervation': 'nèr-vacion' }, en: { 'dichotomous': 'dye kot a mus', 'Guelph': 'gwelf', 'Hebert': 'hee bert', 'BOLD': 'bold', 'DNA': 'dee en ay', 'palmate': 'pal mate' } }
};
