const LECON = {
  volet: 'B', rang: 20, outils: 'biochimie',
  titre: ['Les quatre réactions de la cellule', 'The four reactions of the cell'], court: ['Les quatre réactions', 'The four reactions'],
  intro: ['Des milliers de réactions ont lieu dans une cellule. Presque toutes entrent dans quatre familles, faciles à reconnaître.', 'Thousands of reactions take place in a cell. Almost all of them belong to four families that are easy to recognize.'],
  codes: 'B1.5, B2.2, B2.5',
  vignette: [1, 1, 'eau'],
  couleurs: { e: '#1f55e0', o: '#c2262e', r: '#12794a', a: '#b4540a' },
  blocs: [
    [['Assembler, couper', 'Joining, cutting'], '#cfe0ff', [1, 2]],
    [['Les électrons', 'Electrons'], '#c9efd9', [3]],
    [['Les ions H⁺', 'H⁺ ions'], '#ffd9b8', [4, 5]]
  ],
  scenes: [
    { id: 0, titre: ['Les quatre réactions de la cellule', 'The four reactions of the cell'], phrases: [
      ['Aujourd’hui, ton corps va {defaire}défaire une pomme, {fabriquer}fabriquer du muscle, {bruler}brûler du sucre et {regler}régler son acidité.', 'Today, your body will {defaire}take an apple apart, {fabriquer}make muscle, {bruler}burn sugar and {regler}adjust its acidity.'],
      ['Des milliers de réactions, mais seulement {quatre}quatre familles.', 'Thousands of reactions, but only {quatre}four families.'],
      ['Pour les reconnaître, il suffit de suivre les {bons}bons atomes.', 'To recognize them, you just have to follow the {bons}right atoms.']
    ] },
    { id: 1, titre: ['La condensation', 'Condensation'], tag: ['condensation', 'condensation'], phrases: [
      ['Deux molécules vont s’assembler. L’une perd un {oh}OH, l’autre perd un {h}H.', 'Two molecules are about to join. One loses an {oh}OH, the other loses an {h}H.'],
      ['Ces atomes forment de l’[e:{eau}eau], et les deux molécules sont maintenant {liees}liées.', 'These atoms form [e:{eau}water], and the two molecules are now {liees}bonded.'],
      ['C’est la [w:{cond}condensation]. La cellule construit ainsi de longues {chaines}chaînes, un morceau à la fois. Cela demande de l’énergie.', 'This is [w:{cond}condensation]. This is how the cell builds long {chaines}chains, one piece at a time. It requires energy.']
    ],
      ligne: [['Un OH et un H partent, une liaison se forme.', 'An OH and an H leave, a bond forms.'], ['Une molécule d’eau sort à chaque liaison.', 'One water molecule comes out for each bond.']],
      question: { q: ['On assemble 10 sucres en une chaîne. Combien de molécules d’eau sortent?', '10 sugars are joined into a chain. How many water molecules come out?'], choix: [['10', '10'], ['9', '9'], ['1', '1']], bon: 1, oui: ['Oui! Il y a 9 liaisons entre 10 sucres.', 'Yes! There are 9 bonds between 10 sugars.'], non: [['Pas tout à fait. Compte les liaisons, pas les sucres.', 'Not quite. Count the bonds, not the sugars.'], 0, ['Pas tout à fait. Une molécule d’eau sort pour chaque liaison.', 'Not quite. One water molecule comes out for each bond.']] } },
    { id: 2, titre: ['L’hydrolyse', 'Hydrolysis'], tag: ['hydrolyse', 'hydrolysis'], phrases: [
      ['Voici l’inverse. Une molécule d’[e:{eau}eau] s’approche de la {liaison}liaison.', 'Here is the reverse. A [e:{eau}water] molecule comes up to the {liaison}bond.'],
      ['Elle donne son {oh}OH à un morceau et son {h}H à l’autre. La liaison est {rompue}rompue.', 'It gives its {oh}OH to one piece and its {h}H to the other. The bond is {rompue}broken.'],
      ['C’est l’[w:{hydro}hydrolyse] : couper avec de l’eau. Ta {digestion}digestion coupe ainsi l’amidon, les protéines et les graisses.', 'This is [w:{hydro}hydrolysis]: cutting with water. This is how your {digestion}digestion cuts starch, proteins and fats.']
    ],
      ligne: [['Une molécule d’eau se partage entre deux morceaux.', 'A water molecule is shared between two pieces.'], ['Les longues chaînes redeviennent de petites molécules.', 'Long chains become small molecules again.']],
      predis: { avant: 1, vu: [1, 'rompue'], q: ['Que va devenir la molécule d’eau?', 'What will happen to the water molecule?'], choix: [['elle repart entière', 'it leaves whole'], ['elle reste entre les deux', 'it stays between the two'], ['elle se partage entre les deux morceaux', 'it splits between the two pieces']], bon: 2 },
      question: { q: ['Pourquoi la digestion a-t-elle besoin de beaucoup d’eau?', 'Why does digestion need a lot of water?'], choix: [['chaque liaison coupée utilise une molécule d’eau', 'each bond that is cut uses one water molecule'], ['l’eau refroidit l’estomac', 'water cools the stomach'], ['l’eau fournit l’énergie', 'water supplies the energy']], bon: 0, oui: ['Oui! Des milliers de liaisons, des milliers de molécules d’eau.', 'Yes! Thousands of bonds, thousands of water molecules.'], non: [0, ['Pas tout à fait. Regarde ce que devient l’eau quand une liaison est coupée.', 'Not quite. Look at what happens to water when a bond is cut.'], ['Pas tout à fait. L’eau ne fournit pas d’énergie. Que devient-elle?', 'Not quite. Water does not supply energy. What happens to it?']] } },
    { id: 3, titre: ['L’oxydoréduction', 'Redox'], tag: ['oxydoréduction', 'redox'], phrases: [
      ['Une molécule {perd}perd des électrons : elle est [o:{ox}oxydée]. Une autre les {gagne}gagne : elle est [r:{red}réduite].', 'One molecule {perd}loses electrons: it is [o:{ox}oxidized]. Another one {gagne}gains them: it is [r:{red}reduced].'],
      ['Les deux vont toujours {ensemble}ensemble. Dans la cellule, les électrons voyagent souvent avec des {hydro}hydrogènes.', 'The two always go {ensemble}together. In the cell, electrons often travel with {hydro}hydrogens.'],
      ['Dans le foie, l’{etoh}éthanol perd deux hydrogènes : il est oxydé.', 'In the liver, {etoh}ethanol loses two hydrogens: it is oxidized.'],
      ['Le [w:{nad}NAD⁺] prend les électrons et devient {nadh}NADH : il est réduit.', '[w:{nad}NAD⁺] takes the electrons and becomes {nadh}NADH: it is reduced.']
    ],
      ligne: [['Des électrons passent d’une molécule à une autre.', 'Electrons go from one molecule to another.'], ['L’énergie du sucre change de main par petites étapes.', 'The energy of sugar changes hands in small steps.']],
      question: { q: ['Le FAD gagne deux hydrogènes et devient FADH₂. Il est…', 'FAD gains two hydrogens and becomes FADH₂. It is…'], choix: [['neutralisé', 'neutralized'], ['oxydé', 'oxidized'], ['réduit', 'reduced']], bon: 2, oui: ['Oui! Gagner des électrons, c’est être réduit.', 'Yes! Gaining electrons means being reduced.'], non: [['Pas tout à fait. Il n’y a ni acide ni base ici. Il gagne des électrons.', 'Not quite. There is no acid or base here. It gains electrons.'], ['Pas tout à fait. Oxydé veut dire qui a perdu des électrons.', 'Not quite. Oxidized means having lost electrons.'], 0] } },
    { id: 4, titre: ['La neutralisation', 'Neutralization'], tag: ['neutralisation', 'neutralization'], phrases: [
      ['Ton {estomac}estomac est très acide, autour de pH {deux}2. Il contient beaucoup d’ions [a:{h}H⁺].', 'Your {estomac}stomach is very acidic, around pH {deux}2. It contains a lot of [a:{h}H⁺] ions.'],
      ['Un acide donne un H⁺, une base le {prend}prend. Les deux se {neutral}neutralisent.', 'An acid gives away an H⁺, a base {prend}takes it. The two {neutral}neutralize each other.'],
      ['Quand le repas arrive dans l’{intestin}intestin, le pancréas envoie du [e:{bic}bicarbonate]. Il prend les H⁺, et le pH {monte}monte jusqu’à 7 ou 8.', 'When the meal reaches the {intestin}intestine, the pancreas sends [e:{bic}bicarbonate]. It takes the H⁺, and the pH {monte}rises to 7 or 8.']
    ],
      ligne: [['Une base prend les H⁺ de l’acide.', 'A base takes the H⁺ from the acid.'], ['Les enzymes de l’intestin travaillent à leur pH.', 'The enzymes of the intestine work at their own pH.']],
      question: { q: ['Que forme HCl avec NaOH?', 'What does HCl form with NaOH?'], choix: [['du sel et de l’eau', 'salt and water'], ['du dihydrogène', 'hydrogen gas'], ['deux acides', 'two acids']], bon: 0, oui: ['Oui! H⁺ et OH⁻ donnent de l’eau, Na⁺ et Cl⁻ donnent le sel.', 'Yes! H⁺ and OH⁻ give water, Na⁺ and Cl⁻ give the salt.'], non: [0, ['Pas tout à fait. Que devient H⁺ quand il rencontre OH⁻?', 'Not quite. What does H⁺ become when it meets OH⁻?'], ['Pas tout à fait. NaOH est une base. Que devient H⁺ quand il rencontre OH⁻?', 'Not quite. NaOH is a base. What does H⁺ become when it meets OH⁻?']] } },
    { id: 5, titre: ['Garder le bon pH', 'Keeping the right pH'], tag: ['tampon', 'buffer'], phrases: [
      ['Ajoute de l’acide à de l’{pure}eau pure : son pH {tombe}tombe tout de suite.', 'Add acid to {pure}pure water: its pH {tombe}drops right away.'],
      ['Ajoutes-en à du {sang}sang : son pH reste près de {ph}7,4. Pourquoi?', 'Add some to {sang}blood: its pH stays near {ph}7.4. Why?'],
      ['Le bicarbonate {prend}prend les H⁺ en trop. S’il en manque, l’acide carbonique en {redonne}redonne.', 'Bicarbonate {prend}takes the extra H⁺. If some are missing, carbonic acid {redonne}gives them back.'],
      ['Un acide et une base qui travaillent ensemble forment un [w:{tampon}système tampon].', 'An acid and a base that work together form a [w:{tampon}buffer].']
    ],
      ligne: [['Le bicarbonate attrape des H⁺ ou en relâche.', 'Bicarbonate picks up H⁺ or lets some go.'], ['Le pH du sang reste entre 7,35 et 7,45.', 'The pH of blood stays between 7.35 and 7.45.']],
      question: { q: ['Tu cours vite, et tes muscles libèrent des H⁺. Qui les prend dans le sang?', 'You run fast, and your muscles release H⁺. What takes them in the blood?'], choix: [['l’acide carbonique', 'carbonic acid'], ['le dioxygène', 'oxygen'], ['le bicarbonate', 'bicarbonate']], bon: 2, oui: ['Oui! Il devient de l’acide carbonique, puis du CO₂ que tu expires.', 'Yes! It becomes carbonic acid, then CO₂ that you breathe out.'], non: [['Pas tout à fait. C’est la forme qui porte déjà un H⁺. Qui n’en a pas encore?', 'Not quite. That form already carries an H⁺. Which one does not yet?'], ['Pas tout à fait. Il sert à la respiration. Cherche la base du système tampon.', 'Not quite. It is used in respiration. Look for the base of the buffer.'], 0] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['De l’eau {sort}sort : condensation. De l’eau {entre}entre : hydrolyse.', 'Water {sort}comes out: condensation. Water {entre}goes in: hydrolysis.'],
      ['Des {electrons}électrons changent de molécule : oxydoréduction. Une base prend un {h}H⁺ : neutralisation.', '{electrons}Electrons change molecules: redox. A base takes an {h}H⁺: neutralization.']
    ] }
  ],
  buts: [
    ['décrire une condensation et compter les molécules d’eau', 'describe a condensation and count the water molecules', 1],
    ['expliquer comment l’eau coupe une liaison', 'explain how water cuts a bond', 2],
    ['dire quelle molécule est oxydée et laquelle est réduite', 'tell which molecule is oxidized and which is reduced', 3],
    ['expliquer une neutralisation', 'explain a neutralization', 4],
    ['expliquer comment un système tampon garde le pH stable', 'explain how a buffer keeps pH steady', 5]
  ],
  comprendre: [
    { id: 'indices', titre: ['L’indice à chercher', 'The clue to look for'], html: [
      '<div class="defile"><table><thead><tr><th>Réaction</th><th>Indice</th><th>Exemple</th></tr></thead><tbody><tr><th>Condensation</th><td>H₂O parmi les produits, deux molécules en font une</td><td>glucose + glucose → maltose + H₂O</td></tr><tr><th>Hydrolyse</th><td>H₂O parmi les réactifs, une molécule en fait deux</td><td>saccharose + H₂O → glucose + fructose</td></tr><tr><th>Oxydoréduction</th><td>NAD⁺, NADH, FAD, O₂, ou des H qui changent de place</td><td>lactate + NAD⁺ → pyruvate + NADH + H⁺</td></tr><tr><th>Neutralisation</th><td>un acide et une base, un H⁺ change de place</td><td>HCl + NaOH → NaCl + H₂O</td></tr></tbody></table></div>',
      '<div class="defile"><table><thead><tr><th>Reaction</th><th>Clue</th><th>Example</th></tr></thead><tbody><tr><th>Condensation</th><td>H₂O among the products, two molecules make one</td><td>glucose + glucose → maltose + H₂O</td></tr><tr><th>Hydrolysis</th><td>H₂O among the reactants, one molecule makes two</td><td>sucrose + H₂O → glucose + fructose</td></tr><tr><th>Redox</th><td>NAD⁺, NADH, FAD, O₂, or H atoms that move</td><td>lactate + NAD⁺ → pyruvate + NADH + H⁺</td></tr><tr><th>Neutralization</th><td>an acid and a base, an H⁺ moves</td><td>HCl + NaOH → NaCl + H₂O</td></tr></tbody></table></div>'] },
    { id: 'energie', titre: ['Et l’énergie?', 'What about energy?'], html: [
      '<p>Une condensation demande de l’énergie, que la cellule paie avec de l’ATP. On parle de réaction <b>anabolique</b> : elle construit. Une hydrolyse en libère. On parle de réaction <b>catabolique</b> : elle défait.</p><p>Libérer de l’énergie ne veut pas dire aller vite. Un bol de riz dans l’eau ne se défait pas tout seul en une heure. Il faut une enzyme pour chacune de ces réactions.</p>',
      '<p>Condensation requires energy, which the cell pays for with ATP. It is called an <b>anabolic</b> reaction: it builds. Hydrolysis releases some. It is called a <b>catabolic</b> reaction: it takes apart.</p><p>Releasing energy does not mean going fast. A bowl of rice in water does not break down by itself in an hour. Each of these reactions needs an enzyme.</p>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>« Oxyder, c’est ajouter de l’oxygène. »</b> Pas toujours. L’éthanol est oxydé sans recevoir d’oxygène : il perd des électrons.</li><li><b>« Réduit veut dire plus petit. »</b> Non. La molécule réduite a gagné des électrons, souvent avec des hydrogènes.</li><li><b>« L’eau dissout la liaison. »</b> Non. Dans l’hydrolyse, l’eau réagit : ses atomes se retrouvent dans les deux produits.</li><li><b>L’échelle de pH est à l’envers et elle multiplie.</b> pH 2 contient dix fois plus de H⁺ que pH 3, et cent mille fois plus que pH 7.</li></ul>',
      '<ul><li><b>“Oxidizing means adding oxygen.”</b> Not always. Ethanol is oxidized without receiving any oxygen: it loses electrons.</li><li><b>“Reduced means smaller.”</b> No. The reduced molecule has gained electrons, often with hydrogens.</li><li><b>“Water dissolves the bond.”</b> No. In hydrolysis, water reacts: its atoms end up in both products.</li><li><b>The pH scale is upside down, and it multiplies.</b> pH 2 has ten times more H⁺ than pH 3, and a hundred thousand times more than pH 7.</li></ul>'] }
  ],
  exercices: [
    { type: 'trier', titre: ['Quelle réaction?', 'Which reaction?'], texte: ['Cherche l’eau, les électrons ou le H⁺.', 'Look for water, electrons or H⁺.'], boites: [['condensation', 'condensation'], ['hydrolyse', 'hydrolysis'], ['oxydoréduction', 'redox'], ['neutralisation', 'neutralization']], items: [
      [['acide aminé + acide aminé → dipeptide + H₂O', 'amino acid + amino acid → dipeptide + H₂O'], 0, ['De l’eau sort.', 'Water comes out.']],
      [['lactose + H₂O → glucose + galactose', 'lactose + H₂O → glucose + galactose'], 1, ['De l’eau entre.', 'Water goes in.']],
      [['malate + NAD⁺ → oxaloacétate + NADH + H⁺', 'malate + NAD⁺ → oxaloacetate + NADH + H⁺'], 2, ['NAD⁺ prend des électrons.', 'NAD⁺ takes electrons.']],
      [['HCO₃⁻ + H⁺ → H₂CO₃', 'HCO₃⁻ + H⁺ → H₂CO₃'], 3, ['Une base prend un H⁺.', 'A base takes an H⁺.']],
      [['ATP + H₂O → ADP + phosphate', 'ATP + H₂O → ADP + phosphate'], 1, ['De l’eau coupe la liaison.', 'Water cuts the bond.']],
      [['glycérol + 3 acides gras → triglycéride + 3 H₂O', 'glycerol + 3 fatty acids → triglyceride + 3 H₂O'], 0, ['Trois liaisons, trois molécules d’eau.', 'Three bonds, three water molecules.']],
      [['glucose + 6 O₂ → 6 CO₂ + 6 H₂O', 'glucose + 6 O₂ → 6 CO₂ + 6 H₂O'], 2, ['Attention, l’eau sort aussi, mais ce sont des électrons qui passent du glucose au dioxygène.', 'Careful, water also comes out, but here electrons go from glucose to oxygen.']]] },
    { type: 'ecrit', titre: ['Compte les molécules', 'Count the molecules'], items: [
      [['Une chaîne de 300 glucoses est fabriquée. Combien de molécules d’eau sont formées?', 'A chain of 300 glucoses is made. How many water molecules are formed?'], ['299. Il y a une liaison de moins que de glucoses, et une molécule d’eau par liaison.', '299. There is one bond fewer than glucoses, and one water molecule per bond.']],
      [['Une protéine de 51 acides aminés, en une seule chaîne, est complètement digérée. Combien de molécules d’eau faut-il?', 'A protein of 51 amino acids, in a single chain, is completely digested. How many water molecules are needed?'], ['50. Il faut couper 50 liaisons, et chacune utilise une molécule d’eau.', '50. There are 50 bonds to cut, and each one uses one water molecule.']]] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['Une oxydation peut avoir lieu sans réduction.', 'An oxidation can take place without a reduction.'], false, ['Les électrons perdus par une molécule vont toujours vers une autre.', 'The electrons lost by one molecule always go to another.']],
      [['La condensation et l’hydrolyse sont l’inverse l’une de l’autre.', 'Condensation and hydrolysis are the reverse of each other.'], true, ['L’une libère de l’eau, l’autre en utilise.', 'One releases water, the other uses it.']],
      [['Un système tampon empêche tout changement de pH.', 'A buffer prevents any change in pH.'], false, ['Il le rend très petit. Avec trop d’acide, il est débordé.', 'It makes the change very small. With too much acid, it is overwhelmed.']]] },
    { type: 'ecrit', titre: ['Explique avec tes mots', 'Explain in your own words'], items: [
      [['Un comprimé contre l’acidité contient du CaCO₃. Que fait-il dans l’estomac, et pourquoi a-t-on parfois envie de roter?', 'An antacid tablet contains CaCO₃. What does it do in the stomach, and why do you sometimes feel like burping?'], ['CaCO₃ est une base. Il prend les H⁺ de l’acide chlorhydrique : c’est une neutralisation. Il se forme de l’eau, un sel (CaCl₂) et du CO₂, un gaz.', 'CaCO₃ is a base. It takes the H⁺ from hydrochloric acid: this is a neutralization. Water, a salt (CaCl₂) and CO₂, a gas, are formed.']],
      [['Pourquoi dit-on que la digestion et la construction d’un muscle sont deux réactions inverses?', 'Why do we say that digestion and building muscle are two reverse reactions?'], ['La digestion hydrolyse les protéines : l’eau coupe chaque liaison et libère des acides aminés. Le muscle assemble ces acides aminés par condensation et libère de l’eau à chaque liaison.', 'Digestion hydrolyzes proteins: water cuts each bond and releases amino acids. The muscle joins these amino acids by condensation and releases water for each bond.']]] }
  ],
  quiz: [
    { q: ['Que produit toujours une condensation?', 'What does a condensation always produce?'], choix: [['de l’eau', 'water'], ['du CO₂', 'CO₂'], ['du NADH', 'NADH']], bon: 0, oui: ['Oui. Une molécule d’eau par liaison.', 'Yes. One water molecule per bond.'], non: ['Elle libère une molécule d’eau par liaison.', 'It releases one water molecule per bond.'], voir: 1 },
    { q: ['Dans l’hydrolyse, que devient l’eau?', 'In hydrolysis, what happens to water?'], choix: [['elle s’évapore', 'it evaporates'], ['elle donne son OH à un morceau et son H à l’autre', 'it gives its OH to one piece and its H to the other'], ['elle reste entière', 'it stays whole']], bon: 1, oui: ['Oui. C’est pour cela que la liaison reste coupée.', 'Yes. This is why the bond stays cut.'], non: ['Elle donne son OH à un morceau et son H à l’autre.', 'It gives its OH to one piece and its H to the other.'], voir: 2 },
    { q: ['Une molécule qui perd des électrons est…', 'A molecule that loses electrons is…'], choix: [['réduite', 'reduced'], ['hydrolysée', 'hydrolyzed'], ['oxydée', 'oxidized']], bon: 2, oui: ['Oui. Une autre les gagne en même temps.', 'Yes. Another one gains them at the same time.'], non: ['Elle est oxydée.', 'It is oxidized.'], voir: 3 },
    { q: ['Que devient NAD⁺ quand il est réduit?', 'What does NAD⁺ become when it is reduced?'], choix: [['ATP', 'ATP'], ['NADH', 'NADH'], ['NaOH', 'NaOH']], bon: 1, oui: ['Oui. Il porte maintenant deux électrons.', 'Yes. It now carries two electrons.'], non: ['Il devient NADH et porte deux électrons.', 'It becomes NADH and carries two electrons.'], voir: 3 },
    { q: ['Que fait une base?', 'What does a base do?'], choix: [['elle prend un H⁺', 'it takes an H⁺'], ['elle donne un H⁺', 'it gives away an H⁺'], ['elle donne des électrons au NAD⁺', 'it gives electrons to NAD⁺']], bon: 0, oui: ['Oui. L’acide, lui, en donne un.', 'Yes. An acid gives one away.'], non: ['Une base prend un H⁺, un acide en donne un.', 'A base takes an H⁺, an acid gives one away.'], voir: 4 },
    { q: ['Qu’est-ce qui neutralise l’acide de l’estomac dans l’intestin?', 'What neutralizes stomach acid in the intestine?'], choix: [['le glucose', 'glucose'], ['la pepsine', 'pepsin'], ['le bicarbonate', 'bicarbonate']], bon: 2, oui: ['Oui. Il vient du pancréas.', 'Yes. It comes from the pancreas.'], non: ['C’est le bicarbonate, envoyé par le pancréas.', 'It is bicarbonate, sent by the pancreas.'], voir: 4 },
    { q: ['À quoi sert un système tampon?', 'What is a buffer for?'], choix: [['à garder le pH presque stable', 'to keep the pH almost steady'], ['à fabriquer de l’ATP', 'to make ATP'], ['à couper les protéines', 'to cut proteins']], bon: 0, oui: ['Oui. Il prend des H⁺ ou en redonne.', 'Yes. It takes H⁺ or gives them back.'], non: ['Il garde le pH presque stable.', 'It keeps the pH almost steady.'], voir: 5 },
    { q: ['« ATP + H₂O → ADP + phosphate » est une…', '“ATP + H₂O → ADP + phosphate” is a…'], choix: [['condensation', 'condensation'], ['hydrolyse', 'hydrolysis'], ['neutralisation', 'neutralization']], bon: 1, oui: ['Oui. L’eau coupe la liaison du phosphate.', 'Yes. Water cuts the phosphate bond.'], non: ['C’est une hydrolyse : l’eau est un réactif et coupe la liaison.', 'It is a hydrolysis: water is a reactant and cuts the bond.'], voir: 'bilan' }
  ],
  loin: [
    { id: 'antiox', titre: ['Pourquoi une pomme coupée brunit', 'Why a cut apple turns brown'], html: [
      '<p>Quand tu coupes une pomme, l’air touche des molécules qui étaient à l’abri. Une enzyme les oxyde, et elles forment un pigment brun. Le jus de citron ralentit la réaction de deux façons : il est acide, ce qui gêne l’enzyme, et sa vitamine C donne ses électrons à la place des molécules de la pomme. On dit que c’est un antioxydant.</p>',
      '<p>When you cut an apple, air touches molecules that were sheltered. An enzyme oxidizes them, and they form a brown pigment. Lemon juice slows the reaction in two ways: it is acidic, which hinders the enzyme, and its vitamin C gives away its electrons instead of the molecules of the apple. It is called an antioxidant.</p>'] },
    { id: 'souffle', titre: ['Respirer règle le pH', 'Breathing adjusts pH'], html: [
      '<p>Dans le sang, le CO₂ et l’eau forment de l’acide carbonique, qui donne un H⁺ et du bicarbonate. Ces réactions vont dans les deux sens. Quand tu cours, tu respires plus vite : tu élimines du CO₂, et des H⁺ disparaissent avec lui. Si tu respires trop vite sans bouger, tu en élimines trop, le pH monte et tu as la tête qui tourne.</p>',
      '<p>In the blood, CO₂ and water form carbonic acid, which gives an H⁺ and bicarbonate. These reactions go both ways. When you run, you breathe faster: you get rid of CO₂, and H⁺ disappear with it. If you breathe too fast without moving, you get rid of too much, the pH rises and you feel dizzy.</p>'] }
  ],
  sources: [
    ['OpenStax, Biology 2e, 2.2 Water', 'https://openstax.org/books/biology-2e/pages/2-2-water'],
    ['OpenStax, Biology 2e, 3.1 Synthesis of Biological Macromolecules', 'https://openstax.org/books/biology-2e/pages/3-1-synthesis-of-biological-macromolecules'],
    ['OpenStax, Biology 2e, 7.1 Energy in Living Systems', 'https://openstax.org/books/biology-2e/pages/7-1-energy-in-living-systems']
  ],
  dire: { fr: { 'pancréas': 'pancréasse' } }
};
