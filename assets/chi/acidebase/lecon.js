const LECON = {
  volet: 'E', rang: 110, outils: 'equilibre',
  titre: ['Acides et bases : une histoire de protons', 'Acids and bases: a matter of protons'], court: ['Acides et bases', 'Acids and bases'],
  intro: ['La théorie de Brønsted-Lowry : l’acide donne un proton, la base le prend.', 'The Brønsted-Lowry theory: the acid gives a proton, the base takes it.'],
  codes: 'E1.5, E1.6',
  vignette: [2, 2, 'h3o'],
  couleurs: { a: '#c2262e', b: '#1f55e0', p: '#8a6400' },
  blocs: [
    [['Donner et prendre', 'Giving and taking'], '#ffe6b8', [1, 2, 3]],
    [['Les paires', 'The pairs'], '#cfe0ff', [4, 5]],
    [['Qui gagne?', 'Who wins?'], '#c9efd9', [6, 7]]
  ],
  scenes: [
    { id: 0, titre: ['Acides et bases', 'Acids and bases'], phrases: [
      ['Le vinaigre et l’ammoniac réagissent tous les deux avec l’{eau}eau.', 'Vinegar and ammonia both react with {eau}water.'],
      ['Le vinaigre lui {donne}donne quelque chose. L’ammoniac lui {prend}prend quelque chose.', 'Vinegar {donne}gives it something. Ammonia {prend}takes something from it.'],
      ['Dans les deux cas, c’est la même particule : un {proton}proton.', 'In both cases, it is the same particle: a {proton}proton.']
    ] },
    { id: 1, titre: ['Un proton tout seul', 'A proton on its own'], tag: ['H⁺ = un proton', 'H⁺ = a proton'], phrases: [
      ['Un atome d’hydrogène, c’est un {noyau}proton et un {electron}électron.', 'A hydrogen atom is one {noyau}proton and one {electron}electron.'],
      ['S’il perd son électron, il ne reste que le proton : {hplus}H⁺.', 'If it loses its electron, only the proton is left: {hplus}H⁺.'],
      ['Dans l’eau, ce proton se fixe sur H₂O. Cela donne l’ion hydronium, {h3o}H₃O⁺.', 'In water, this proton attaches to H₂O. That makes the hydronium ion, {h3o}H₃O⁺.']
    ],
      ligne: [['H⁺ + H₂O → H₃O⁺', 'H⁺ + H₂O → H₃O⁺'], ['Dans l’eau, H⁺ n’est jamais seul.', 'In water, H⁺ is never alone.']],
      question: { q: ['Que reste-t-il d’un atome d’hydrogène sans son électron?', 'What is left of a hydrogen atom without its electron?'], choix: [['un neutron', 'a neutron'], ['une molécule', 'a molecule'], ['un proton', 'a proton']], bon: 2, oui: ['Oui! H⁺ est un simple proton.', 'Yes! H⁺ is just a proton.'], non: [['Pas tout à fait. Presque tous les atomes d’hydrogène n’ont pas de neutron.', 'Not quite. Almost all hydrogen atoms have no neutron.'], ['Pas tout à fait. Il n’y a qu’un seul atome ici.', 'Not quite. There is only one atom here.'], 0] } },
    { id: 2, titre: ['Un acide donne un proton', 'An acid gives a proton'], tag: ['donneur de proton', 'proton donor'], phrases: [
      ['Un acide est un {donneur}donneur de proton.', 'An acid is a proton {donneur}donor.'],
      ['HCl donne son proton à l’eau. Il ne lui reste que {cl}Cl⁻.', 'HCl gives its proton to water. All that is left is {cl}Cl⁻.'],
      ['L’eau a reçu le proton : elle devient {h3o}H₃O⁺.', 'Water received the proton: it becomes {h3o}H₃O⁺.']
    ],
      ligne: [['HCl + H₂O → Cl⁻ + H₃O⁺', 'HCl + H₂O → Cl⁻ + H₃O⁺'], ['Ce sont les H₃O⁺ qui rendent la solution acide.', 'The H₃O⁺ ions are what make the solution acidic.']],
      question: { q: ['HNO₃ donne un proton à l’eau. Que devient HNO₃?', 'HNO₃ gives a proton to water. What does HNO₃ become?'], choix: [['H₂NO₃⁺', 'H₂NO₃⁺'], ['NO₃⁻', 'NO₃⁻'], ['HNO₃⁻', 'HNO₃⁻']], bon: 1, oui: ['Oui! Un H de moins et une charge positive de moins.', 'Yes! One H less and one positive charge less.'], non: [['Pas tout à fait. Il donne un proton, il n’en prend pas.', 'Not quite. It gives a proton, it does not take one.'], 0, ['Pas tout à fait. Il doit perdre un H.', 'Not quite. It must lose an H.']] } },
    { id: 3, titre: ['Une base prend un proton', 'A base takes a proton'], tag: ['accepteur de proton', 'proton acceptor'], phrases: [
      ['Une base est un {accepteur}accepteur de proton.', 'A base is a proton {accepteur}acceptor.'],
      ['L’ammoniac, NH₃, prend un proton à l’eau et devient {nh4}NH₄⁺.', 'Ammonia, NH₃, takes a proton from water and becomes {nh4}NH₄⁺.'],
      ['L’eau a perdu un proton : il reste {oh}OH⁻. La solution est basique.', 'Water lost a proton: {oh}OH⁻ is left. The solution is basic.']
    ],
      ligne: [['H₂O + NH₃ ⇌ OH⁻ + NH₄⁺', 'H₂O + NH₃ ⇌ OH⁻ + NH₄⁺'], ['Une base peut agir sans contenir de OH⁻.', 'A base can act without containing any OH⁻.']],
      predis: { avant: 2, vu: [2, 'oh'], q: ['L’eau a donné un proton à NH₃. Que reste-t-il de la molécule d’eau?', 'Water gave a proton to NH₃. What is left of the water molecule?'], choix: [['OH⁻', 'OH⁻'], ['H₃O⁺', 'H₃O⁺'], ['O²⁻', 'O²⁻']], bon: 0 },
      question: { q: ['Dans H₂O + F⁻ ⇌ OH⁻ + HF, quelle espèce de gauche est la base?', 'In H₂O + F⁻ ⇌ OH⁻ + HF, which species on the left is the base?'], choix: [['H₂O', 'H₂O'], ['F⁻', 'F⁻'], ['aucune', 'neither']], bon: 1, oui: ['Oui! F⁻ prend un proton et devient HF.', 'Yes! F⁻ takes a proton and becomes HF.'], non: [['Pas tout à fait. L’eau devient OH⁻ : elle a donné un proton.', 'Not quite. Water becomes OH⁻: it gave a proton.'], 0, ['Pas tout à fait. Si un proton est donné, quelqu’un le prend.', 'Not quite. If a proton is given, something takes it.']] } },
    { id: 4, titre: ['Des paires conjuguées', 'Conjugate pairs'], tag: ['un seul proton de différence', 'only one proton apart'], phrases: [
      ['L’acide acétique du vinaigre {donne}donne un proton à l’eau.', 'The acetic acid in vinegar {donne}gives a proton to water.'],
      ['Dans l’autre sens, l’ion acétate {reprend}reprend un proton : c’est une base.', 'In the other direction, the acetate ion {reprend}takes a proton back: it is a base.'],
      ['L’acide acétique et l’acétate forment une {paire}paire conjuguée : un seul proton les sépare.', 'Acetic acid and acetate form a conjugate {paire}pair: only one proton separates them.']
    ],
      ligne: [['CH₃COOH et CH₃COO⁻', 'CH₃COOH and CH₃COO⁻'], ['L’acide, moins un proton, donne sa base conjuguée.', 'The acid minus one proton gives its conjugate base.']],
      question: { q: ['Quelle est la base conjuguée de HF?', 'What is the conjugate base of HF?'], choix: [['F⁻', 'F⁻'], ['H₂F⁺', 'H₂F⁺'], ['OH⁻', 'OH⁻']], bon: 0, oui: ['Oui! HF moins un proton.', 'Yes! HF minus one proton.'], non: [0, ['Pas tout à fait. Tu as ajouté un proton.', 'Not quite. You added a proton.'], ['Pas tout à fait. OH⁻ est la base conjuguée de l’eau.', 'Not quite. OH⁻ is the conjugate base of water.']] } },
    { id: 5, titre: ['Trouver les deux paires', 'Finding both pairs'], tag: ['suivre le proton', 'follow the proton'], phrases: [
      ['Pour trouver les paires, on suit le {proton}proton.', 'To find the pairs, we follow the {proton}proton.'],
      ['HF le donne et devient F⁻ : c’est la première {pa}paire.', 'HF gives it and becomes F⁻: that is the first {pa}pair.'],
      ['NH₃ le reçoit et devient NH₄⁺ : c’est la deuxième {pb}paire.', 'NH₃ receives it and becomes NH₄⁺: that is the second {pb}pair.']
    ],
      ligne: [['HF et F⁻, NH₄⁺ et NH₃', 'HF and F⁻, NH₄⁺ and NH₃'], ['Chaque réaction acide-base contient deux paires.', 'Every acid-base reaction contains two pairs.']],
      question: { q: ['HCO₃⁻ + OH⁻ ⇌ CO₃²⁻ + H₂O. Quelle est la base conjuguée de HCO₃⁻?', 'HCO₃⁻ + OH⁻ ⇌ CO₃²⁻ + H₂O. What is the conjugate base of HCO₃⁻?'], choix: [['OH⁻', 'OH⁻'], ['H₂O', 'H₂O'], ['CO₃²⁻', 'CO₃²⁻']], bon: 2, oui: ['Oui! HCO₃⁻ a donné son proton.', 'Yes! HCO₃⁻ gave its proton.'], non: [['Pas tout à fait. Cherche ce que HCO₃⁻ devient.', 'Not quite. Look for what HCO₃⁻ becomes.'], ['Pas tout à fait. H₂O vient de OH⁻.', 'Not quite. H₂O comes from OH⁻.'], 0] } },
    { id: 6, titre: ['Acide ou base? Cela dépend', 'Acid or base? It depends'], tag: ['amphotère', 'amphoteric'], phrases: [
      ['Avec HCl, l’eau prend un proton : elle agit comme une {base}base.', 'With HCl, water takes a proton: it acts as a {base}base.'],
      ['Avec NH₃, elle en donne un : elle agit comme un {acide}acide.', 'With NH₃, it gives one: it acts as an {acide}acid.'],
      ['Une espèce qui peut faire les deux est {ampho}amphotère.', 'A species that can do both is {ampho}amphoteric.'],
      ['C’est aussi le cas du bicarbonate, {hco}HCO₃⁻, dans ton sang.', 'So is the bicarbonate, {hco}HCO₃⁻, in your blood.']
    ],
      ligne: [['H₃O⁺ ← H₂O → OH⁻', 'H₃O⁺ ← H₂O → OH⁻'], ['L’eau prend un proton ou en donne un, selon son partenaire.', 'Water takes a proton or gives one, depending on its partner.']],
      question: { q: ['Laquelle de ces espèces est amphotère?', 'Which of these species is amphoteric?'], choix: [['Na⁺', 'Na⁺'], ['HPO₄²⁻', 'HPO₄²⁻'], ['CO₃²⁻', 'CO₃²⁻']], bon: 1, oui: ['Oui! Elle a un H à donner et une charge négative qui attire un H⁺.', 'Yes! It has an H to give and a negative charge that attracts an H⁺.'], non: [['Pas tout à fait. Na⁺ n’a aucun proton à donner.', 'Not quite. Na⁺ has no proton to give.'], 0, ['Pas tout à fait. CO₃²⁻ peut prendre un proton, mais n’en a aucun à donner.', 'Not quite. CO₃²⁻ can take a proton but has none to give.']] } },
    { id: 7, titre: ['Fort d’un côté, faible de l’autre', 'Strong on one side, weak on the other'], tag: ['une compétition', 'a competition'], phrases: [
      ['HCl donne tous ses protons. Cl⁻ ne les {tous}reprend pas : c’est une base très faible.', 'HCl gives away all its protons. Cl⁻ does not {tous}take them back: it is a very weak base.'],
      ['L’acide acétique en donne {peu}peu, car l’acétate les {acetate}reprend facilement.', 'Acetic acid gives {peu}few, because acetate {acetate}takes them back easily.'],
      ['Plus un acide est {fort}fort, plus sa base conjuguée est {faible}faible.', 'The {fort}stronger an acid, the {faible}weaker its conjugate base.']
    ],
      ligne: [['Acide fort, base conjuguée très faible', 'Strong acid, very weak conjugate base'], ['Les deux moitiés d’une paire vont en sens contraire.', 'The two halves of a pair go in opposite directions.']],
      question: { q: ['HCN est un acide plus faible que HF. Quelle base est la plus forte?', 'HCN is a weaker acid than HF. Which base is stronger?'], choix: [['CN⁻', 'CN⁻'], ['F⁻', 'F⁻'], ['les deux autant', 'both equally']], bon: 0, oui: ['Oui! L’acide le plus faible a la base conjuguée la plus forte.', 'Yes! The weaker acid has the stronger conjugate base.'], non: [0, ['Pas tout à fait. F⁻ vient de l’acide le plus fort des deux.', 'Not quite. F⁻ comes from the stronger of the two acids.'], ['Pas tout à fait. Les deux acides n’ont pas la même force.', 'Not quite. The two acids do not have the same strength.']] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['Un acide {donne}donne un proton. Une base {prend}prend un proton.', 'An acid {donne}gives a proton. A base {prend}takes a proton.'],
      ['Un acide et sa base conjuguée diffèrent d’un {un}seul proton.', 'An acid and its conjugate base differ by {un}one proton.'],
      ['L’eau peut jouer les {deux}deux rôles.', 'Water can play {deux}both parts.']
    ] }
  ],
  buts: [
    ['définir un acide et une base selon Brønsted-Lowry', 'define an acid and a base according to Brønsted-Lowry', 3],
    ['écrire l’équation d’un transfert de proton', 'write the equation of a proton transfer', 2],
    ['trouver les deux paires conjuguées d’une réaction', 'find both conjugate pairs of a reaction', 5],
    ['reconnaître une espèce amphotère', 'recognize an amphoteric species', 6],
    ['relier la force d’un acide à celle de sa base conjuguée', 'relate the strength of an acid to that of its conjugate base', 7]
  ],
  comprendre: [
    { id: 'theories', titre: ['Et la définition d’Arrhenius?', 'What about the Arrhenius definition?'], html: [
      '<div class="defile"><table><thead><tr><th></th><th>Acide</th><th>Base</th></tr></thead><tbody><tr><th>Arrhenius</th><td>produit des H⁺ dans l’eau</td><td>produit des OH⁻ dans l’eau</td></tr><tr><th>Brønsted-Lowry</th><td>donne un proton</td><td>prend un proton</td></tr></tbody></table></div><p>La seconde définition explique pourquoi NH₃ est une base même si sa formule ne contient pas de OH, et elle marche aussi sans eau.</p>',
      '<div class="defile"><table><thead><tr><th></th><th>Acid</th><th>Base</th></tr></thead><tbody><tr><th>Arrhenius</th><td>produces H⁺ in water</td><td>produces OH⁻ in water</td></tr><tr><th>Brønsted-Lowry</th><td>gives a proton</td><td>takes a proton</td></tr></tbody></table></div><p>The second definition explains why NH₃ is a base even though its formula has no OH, and it also works without water.</p>'] },
    { id: 'table', titre: ['Les paires à connaître', 'Pairs worth knowing'], html: [
      '<div class="defile"><table><thead><tr><th>Acide</th><th>Base conjuguée</th></tr></thead><tbody><tr><th>HCl</th><td>Cl⁻</td></tr><tr><th>H₃O⁺</th><td>H₂O</td></tr><tr><th>HF</th><td>F⁻</td></tr><tr><th>CH₃COOH</th><td>CH₃COO⁻</td></tr><tr><th>H₂CO₃</th><td>HCO₃⁻</td></tr><tr><th>NH₄⁺</th><td>NH₃</td></tr><tr><th>H₂O</th><td>OH⁻</td></tr></tbody></table></div><p>De haut en bas, l’acide est de plus en plus faible et sa base conjuguée de plus en plus forte.</p>',
      '<div class="defile"><table><thead><tr><th>Acid</th><th>Conjugate base</th></tr></thead><tbody><tr><th>HCl</th><td>Cl⁻</td></tr><tr><th>H₃O⁺</th><td>H₂O</td></tr><tr><th>HF</th><td>F⁻</td></tr><tr><th>CH₃COOH</th><td>CH₃COO⁻</td></tr><tr><th>H₂CO₃</th><td>HCO₃⁻</td></tr><tr><th>NH₄⁺</th><td>NH₃</td></tr><tr><th>H₂O</th><td>OH⁻</td></tr></tbody></table></div><p>From top to bottom, the acid gets weaker and its conjugate base gets stronger.</p>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Oublier la charge.</b> Quand un H⁺ part, la charge baisse de 1 : HCO₃⁻ devient CO₃²⁻.</li><li><b>Chercher la paire du même côté.</b> Les deux membres d’une paire sont toujours de part et d’autre de la flèche.</li><li><b>Dire que tout H est acide.</b> Dans CH₃COOH, seul le H fixé sur l’oxygène part. Les trois H du carbone restent.</li></ul>',
      '<ul><li><b>Forgetting the charge.</b> When an H⁺ leaves, the charge drops by 1: HCO₃⁻ becomes CO₃²⁻.</li><li><b>Looking for the pair on the same side.</b> The two members of a pair are always on opposite sides of the arrow.</li><li><b>Saying every H is acidic.</b> In CH₃COOH, only the H attached to the oxygen leaves. The three H on the carbon stay.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'passe', titre: ['Fais passer le proton', 'Pass the proton'], texte: ['Choisis un acide et une base. Prédis les produits, puis regarde.', 'Choose an acid and a base. Predict the products, then watch.'] },
    { type: 'perso', id: 'paires', titre: ['Trouve les paires', 'Find the pairs'], texte: ['Touche les deux membres d’une paire conjuguée. Il y a deux paires par réaction.', 'Tap the two members of a conjugate pair. There are two pairs in each reaction.'] },
    { type: 'trier', titre: ['Donne ou prend?', 'Gives or takes?'], texte: ['Regarde ce que chaque espèce devient.', 'Look at what each species becomes.'], boites: [['acide : donne un proton', 'acid: gives a proton'], ['base : prend un proton', 'base: takes a proton']], items: [
      [['HBr qui devient Br⁻', 'HBr that becomes Br⁻'], 0, ['Il a perdu un H⁺.', 'It lost an H⁺.']],
      [['CO₃²⁻ qui devient HCO₃⁻', 'CO₃²⁻ that becomes HCO₃⁻'], 1, ['Il a gagné un H⁺.', 'It gained an H⁺.']],
      [['H₂O qui devient H₃O⁺', 'H₂O that becomes H₃O⁺'], 1, ['Ici, l’eau prend un proton.', 'Here, water takes a proton.']],
      [['NH₄⁺ qui devient NH₃', 'NH₄⁺ that becomes NH₃'], 0, ['Il a donné un H⁺.', 'It gave an H⁺.']],
      [['H₂O qui devient OH⁻', 'H₂O that becomes OH⁻'], 0, ['Ici, l’eau donne un proton.', 'Here, water gives a proton.']],
      [['CN⁻ qui devient HCN', 'CN⁻ that becomes HCN'], 1, ['Il a gagné un H⁺.', 'It gained an H⁺.']]] },
    { type: 'cartes', titre: ['Quelle est sa base conjuguée?', 'What is its conjugate base?'], items: [
      [['H₂SO₄', 'H₂SO₄'], ['HSO₄⁻', 'HSO₄⁻']], [['H₃PO₄', 'H₃PO₄'], ['H₂PO₄⁻', 'H₂PO₄⁻']], [['HCO₃⁻', 'HCO₃⁻'], ['CO₃²⁻', 'CO₃²⁻']], [['NH₄⁺', 'NH₄⁺'], ['NH₃', 'NH₃']], [['H₃O⁺', 'H₃O⁺'], ['H₂O', 'H₂O']], [['HCOOH', 'HCOOH'], ['HCOO⁻', 'HCOO⁻']]] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['Une base contient toujours OH dans sa formule.', 'A base always has OH in its formula.'], false, ['NH₃ et CO₃²⁻ sont des bases : elles prennent un proton.', 'NH₃ and CO₃²⁻ are bases: they take a proton.']],
      [['H₃O⁺ et OH⁻ forment une paire conjuguée.', 'H₃O⁺ and OH⁻ form a conjugate pair.'], false, ['Deux protons les séparent, pas un seul.', 'Two protons separate them, not one.']],
      [['Un acide ne peut donner son proton que si une base le prend.', 'An acid can only give its proton if a base takes it.'], true, ['Le transfert demande toujours deux partenaires.', 'The transfer always needs two partners.']]] }
  ],
  quiz: [
    { q: ['Selon Brønsted-Lowry, qu’est-ce qu’un acide?', 'According to Brønsted-Lowry, what is an acid?'], choix: [['un donneur de proton', 'a proton donor'], ['un donneur d’électron', 'an electron donor'], ['un accepteur de proton', 'a proton acceptor']], bon: 0, oui: ['Oui. Il donne un H⁺.', 'Yes. It gives an H⁺.'], non: ['Un donneur de proton.', 'A proton donor.'], voir: 2 },
    { q: ['Quel ion se forme quand H₂O prend un proton?', 'Which ion forms when H₂O takes a proton?'], choix: [['OH⁻', 'OH⁻'], ['H₃O⁺', 'H₃O⁺'], ['O²⁻', 'O²⁻']], bon: 1, oui: ['Oui. L’ion hydronium.', 'Yes. The hydronium ion.'], non: ['H₃O⁺, l’ion hydronium.', 'H₃O⁺, the hydronium ion.'], voir: 1 },
    { q: ['Pourquoi une solution de NH₃ est-elle basique?', 'Why is an NH₃ solution basic?'], choix: [['NH₃ contient des OH⁻', 'NH₃ contains OH⁻'], ['NH₃ donne des protons', 'NH₃ gives protons'], ['NH₃ prend des protons à l’eau, ce qui laisse des OH⁻', 'NH₃ takes protons from water, which leaves OH⁻']], bon: 2, oui: ['Oui. L’eau devient OH⁻.', 'Yes. Water becomes OH⁻.'], non: ['NH₃ prend des protons à l’eau, ce qui laisse des OH⁻.', 'NH₃ takes protons from water, which leaves OH⁻.'], voir: 3 },
    { q: ['Quelle est la base conjuguée de H₂PO₄⁻?', 'What is the conjugate base of H₂PO₄⁻?'], choix: [['H₃PO₄', 'H₃PO₄'], ['HPO₄²⁻', 'HPO₄²⁻'], ['PO₄³⁻', 'PO₄³⁻']], bon: 1, oui: ['Oui. Un proton de moins.', 'Yes. One proton less.'], non: ['HPO₄²⁻ : un proton de moins.', 'HPO₄²⁻: one proton less.'], voir: 4 },
    { q: ['Quel est l’acide conjugué de NH₃?', 'What is the conjugate acid of NH₃?'], choix: [['NH₄⁺', 'NH₄⁺'], ['NH₂⁻', 'NH₂⁻'], ['H₃O⁺', 'H₃O⁺']], bon: 0, oui: ['Oui. Un proton de plus.', 'Yes. One proton more.'], non: ['NH₄⁺ : un proton de plus.', 'NH₄⁺: one proton more.'], voir: 5 },
    { q: ['HSO₃⁻ + HF ⇌ H₂SO₃ + F⁻. Quel est l’acide à gauche?', 'HSO₃⁻ + HF ⇌ H₂SO₃ + F⁻. Which is the acid on the left?'], choix: [['HSO₃⁻', 'HSO₃⁻'], ['H₂SO₃', 'H₂SO₃'], ['HF', 'HF']], bon: 2, oui: ['Oui. HF devient F⁻.', 'Yes. HF becomes F⁻.'], non: ['HF : il donne son proton et devient F⁻.', 'HF: it gives its proton and becomes F⁻.'], voir: 5 },
    { q: ['Que veut dire « amphotère »?', 'What does “amphoteric” mean?'], choix: [['ni acide ni base', 'neither acid nor base'], ['acide ou base, selon le partenaire', 'acid or base, depending on the partner'], ['très acide', 'very acidic']], bon: 1, oui: ['Oui. Comme l’eau.', 'Yes. Like water.'], non: ['Acide ou base, selon le partenaire.', 'Acid or base, depending on the partner.'], voir: 6 },
    { q: ['Un acide est très fort. Que peut-on dire de sa base conjuguée?', 'An acid is very strong. What can we say about its conjugate base?'], choix: [['elle est très faible', 'it is very weak'], ['elle est très forte aussi', 'it is very strong too'], ['elle n’existe pas', 'it does not exist']], bon: 0, oui: ['Oui. Elle ne reprend presque aucun proton.', 'Yes. It takes back almost no protons.'], non: ['Elle est très faible.', 'It is very weak.'], voir: 7 }
  ],
  loin: [
    { id: 'gaz', titre: ['Une réaction acide-base sans eau', 'An acid-base reaction without water'], html: [
      '<p>Place deux bouteilles ouvertes côte à côte, l’une de HCl concentré et l’autre d’ammoniac : une fumée blanche apparaît entre les deux. Dans l’air, HCl donne son proton à NH₃. Il se forme NH₄⁺ et Cl⁻, donc de petits grains solides de NH₄Cl. Aucun OH⁻, pas d’eau liquide, et pourtant un proton est passé d’un acide à une base. (C’est une démonstration pour la hotte, faite par ton enseignant.)</p>',
      '<p>Place two open bottles side by side, one of concentrated HCl and one of ammonia: white smoke appears between them. In the air, HCl gives its proton to NH₃. NH₄⁺ and Cl⁻ form, which makes tiny solid grains of NH₄Cl. No OH⁻, no liquid water, and yet a proton moved from an acid to a base. (This is a fume hood demonstration, done by your teacher.)</p>'] },
    { id: 'noms', titre: ['Deux personnes, la même idée', 'Two people, the same idea'], html: [
      '<p>En 1923, Johannes Brønsted, au Danemark, et Thomas Lowry, en Angleterre, ont proposé la même définition sans travailler ensemble. C’est pourquoi la théorie porte les deux noms. La même année, Gilbert Lewis a proposé une définition encore plus large, fondée sur les paires d’électrons.</p>',
      '<p>In 1923, Johannes Brønsted in Denmark and Thomas Lowry in England proposed the same definition without working together. That is why the theory carries both names. That same year, Gilbert Lewis proposed an even broader definition, based on electron pairs.</p>'] }
  ],
  sources: [
    ['OpenStax, Chemistry 2e, 14.1 Brønsted-Lowry Acids and Bases', 'https://openstax.org/books/chemistry-2e/pages/14-1-bronsted-lowry-acids-and-bases'],
    ['OpenStax, Chemistry 2e, 14.3 Relative Strengths of Acids and Bases', 'https://openstax.org/books/chemistry-2e/pages/14-3-relative-strengths-of-acids-and-bases'],
    ['Thomas Martin Lowry and Acid-Base Theory, ChemistryViews', 'https://chemistryviews.org/?p=88191'],
    ['Royal Society of Chemistry, Diffusion of ammonia and hydrogen chloride', 'https://edu.rsc.org/exhibition-chemistry/demonstrating-the-diffusion-of-ammonia-and-hydrogen-chloride/4013696.article']
  ],
  dire: { fr: {}, en: { 'separates': 'separrates' } }
};
