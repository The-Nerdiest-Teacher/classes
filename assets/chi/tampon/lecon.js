const LECON = {
  volet: 'E', rang: 140, outils: 'equilibre',
  titre: ['Les solutions tampons', 'Buffer solutions'], court: ['Solutions tampons', 'Buffers'],
  intro: ['Un tampon garde presque le même pH quand on y ajoute un acide ou une base. Ton sang en est un.', 'A buffer keeps almost the same pH when an acid or a base is added. Your blood is one.'],
  codes: 'E1.7, E2.3, E3.2',
  vignette: [2, 1, 'proton'],
  couleurs: { h: '#c2262e', o: '#1f55e0', a: '#0f6f55' },
  blocs: [
    [['Comment il marche', 'How it works'], '#c9efd9', [1, 2, 3]],
    [['Le calculer, le choisir', 'Calculating it, choosing it'], '#cfe0ff', [4, 5, 6]],
    [['Dans le corps', 'In the body'], '#ffc9c2', [7]]
  ],
  scenes: [
    { id: 0, titre: ['Les solutions tampons', 'Buffer solutions'], phrases: [
      ['Voici de l’{eau}eau pure et une solution {tampon}tampon.', 'Here is pure {eau}water and a {tampon}buffer solution.'],
      ['On ajoute dans chacune un peu de {naoh}NaOH.', 'We add a little {naoh}NaOH to each one.'],
      ['Le pH de l’eau bondit de 7 à {onze}11. Celui du tampon ne bouge presque {pas}pas.', 'The pH of water jumps from 7 to {onze}11. That of the buffer {pas}hardly moves.']
    ] },
    { id: 1, titre: ['Ce qu’il y a dans un tampon', 'What is in a buffer'], tag: ['un acide faible et sa base', 'a weak acid and its base'], phrases: [
      ['Un tampon contient un {acide}acide faible et sa {base}base conjuguée.', 'A buffer contains a weak {acide}acid and its conjugate {base}base.'],
      ['Il en faut {beaucoup}beaucoup des deux.', 'It needs {beaucoup}plenty of both.'],
      ['Par exemple, de l’acide acétique et de l’{sel}acétate de sodium.', 'For example, acetic acid and {sel}sodium acetate.']
    ],
      ligne: [['Un acide faible et sa base conjuguée, en quantités semblables.', 'A weak acid and its conjugate base, in similar amounts.'], ['CH₃COOH et CH₃COO⁻, NH₄⁺ et NH₃.', 'CH₃COOH and CH₃COO⁻, NH₄⁺ and NH₃.']],
      question: { q: ['Quel mélange est un tampon?', 'Which mixture is a buffer?'], choix: [['HCl et NaCl', 'HCl and NaCl'], ['HF et NaF', 'HF and NaF'], ['NaOH et NaCl', 'NaOH and NaCl']], bon: 1, oui: ['Oui! Un acide faible, HF, et sa base, F⁻.', 'Yes! A weak acid, HF, and its base, F⁻.'], non: [['Pas tout à fait. HCl est un acide fort : Cl⁻ ne reprend pas de proton.', 'Not quite. HCl is a strong acid: Cl⁻ does not take a proton back.'], 0, ['Pas tout à fait. Il n’y a pas d’acide faible ici.', 'Not quite. There is no weak acid here.']] } },
    { id: 2, titre: ['On ajoute une base', 'We add a base'], tag: ['HA absorbe OH⁻', 'HA absorbs OH⁻'], phrases: [
      ['On ajoute des ions {oh}OH⁻.', 'We add {oh}OH⁻ ions.'],
      ['L’acide faible leur donne son {proton}proton.', 'The weak acid gives them its {proton}proton.'],
      ['Il se forme de l’{eau}eau et de la base conjuguée. Les OH⁻ ont {disparu}disparu.', 'This makes {eau}water and conjugate base. The OH⁻ ions are {disparu}gone.']
    ],
      ligne: [['HA + OH⁻ → A⁻ + H₂O', 'HA + OH⁻ → A⁻ + H₂O'], ['La base forte est remplacée par une base faible.', 'The strong base is replaced by a weak base.']],
      question: { q: ['On ajoute du NaOH à un tampon. Que devient la quantité de HA?', 'We add NaOH to a buffer. What happens to the amount of HA?'], choix: [['elle diminue', 'it goes down'], ['elle augmente', 'it goes up'], ['elle ne change pas', 'it does not change']], bon: 0, oui: ['Oui! Chaque OH⁻ transforme un HA en A⁻.', 'Yes! Each OH⁻ turns one HA into A⁻.'], non: [0, ['Pas tout à fait. C’est A⁻ qui augmente.', 'Not quite. A⁻ is the one that goes up.'], ['Pas tout à fait. HA donne son proton à OH⁻.', 'Not quite. HA gives its proton to OH⁻.']] } },
    { id: 3, titre: ['On ajoute un acide', 'We add an acid'], tag: ['A⁻ absorbe H₃O⁺', 'A⁻ absorbs H₃O⁺'], phrases: [
      ['Maintenant, on ajoute des ions {h}H₃O⁺.', 'Now we add {h}H₃O⁺ ions.'],
      ['Cette fois, la base conjuguée {prend}prend leur proton.', 'This time, the conjugate base {prend}takes their proton.'],
      ['Il se forme de l’acide faible, qui {garde}garde presque tous ses protons.', 'This makes weak acid, which {garde}keeps almost all its protons.']
    ],
      ligne: [['A⁻ + H₃O⁺ → HA + H₂O', 'A⁻ + H₃O⁺ → HA + H₂O'], ['L’acide fort est remplacé par un acide faible.', 'The strong acid is replaced by a weak acid.']],
      predis: { avant: 1, vu: [1, 'prend'], q: ['Laquelle des deux espèces va capter le proton de H₃O⁺?', 'Which of the two species will capture the proton of H₃O⁺?'], choix: [['HA', 'HA'], ['A⁻', 'A⁻'], ['les deux', 'both']], bon: 1 },
      question: { q: ['Pourquoi faut-il à la fois HA et A⁻?', 'Why do we need both HA and A⁻?'], choix: [['pour avoir un pH de 7', 'to have a pH of 7'], ['pour dissoudre le sel', 'to dissolve the salt'], ['l’un arrête les bases, l’autre les acides', 'one stops bases, the other stops acids']], bon: 2, oui: ['Oui! Chacun a son travail.', 'Yes! Each has its job.'], non: [['Pas tout à fait. Un tampon peut avoir un pH de 4 ou de 10.', 'Not quite. A buffer can have a pH of 4 or 10.'], ['Pas tout à fait. Le sel sert seulement à apporter A⁻.', 'Not quite. The salt is only there to supply A⁻.'], 0] } },
    { id: 4, titre: ['Le pH d’un tampon', 'The pH of a buffer'], tag: ['tout dépend du rapport', 'it all depends on the ratio'], phrases: [
      ['Le pH dépend du {rapport}rapport entre l’acide et sa base.', 'The pH depends on the {rapport}ratio between the acid and its base.'],
      ['S’il y en a autant, {egal}[H₃O⁺] est égale à K~a~. Ici, le pH vaut {ph}4,74.', 'If there is as much of each, {egal}[H₃O⁺] equals K~a~. Here, the pH is {ph}4.74.'],
      ['Ajoute un peu de base : le rapport change à {peine}peine, le pH aussi.', 'Add a little base: the ratio {peine}hardly changes, and so does the pH.']
    ],
      ligne: [['[H₃O⁺] = K~a~ × [HA] ÷ [A⁻]', '[H₃O⁺] = K~a~ × [HA] ÷ [A⁻]'], ['Avec autant de HA que de A⁻, pH = −log K~a~.', 'With as much HA as A⁻, pH = −log K~a~.']],
      question: { q: ['Un tampon contient autant de NH₄⁺ (K~a~ = 5,6 × 10⁻¹⁰) que de NH₃. Quel est son pH?', 'A buffer has as much NH₄⁺ (K~a~ = 5.6 × 10⁻¹⁰) as NH₃. What is its pH?'], choix: [['9,25', '9.25'], ['7,00', '7.00'], ['4,75', '4.75']], bon: 0, oui: ['Oui! −log (5,6 × 10⁻¹⁰).', 'Yes! −log (5.6 × 10⁻¹⁰).'], non: [0, ['Pas tout à fait. Il faut prendre −log K~a~.', 'Not quite. We must take −log K~a~.'], ['Pas tout à fait. C’est −log K~b~ de NH₃.', 'Not quite. That is −log K~b~ of NH₃.']] } },
    { id: 5, titre: ['La limite d’un tampon', 'The limit of a buffer'], tag: ['quand HA est épuisé', 'when HA runs out'], phrases: [
      ['On ajoute du NaOH, {encore}encore et encore.', 'We add NaOH, {encore}more and more.'],
      ['Le pH monte lentement, puis il {bondit}bondit : tout l’acide faible a été consommé.', 'The pH rises slowly, then it {bondit}jumps: all the weak acid has been used up.'],
      ['Un tampon plus {concentre}concentré tient plus longtemps.', 'A more {concentre}concentrated buffer lasts longer.']
    ],
      ligne: [['Quand HA ou A⁻ manque, le tampon ne protège plus.', 'When HA or A⁻ runs out, the buffer no longer protects.'], ['Plus il y a de HA et de A⁻, plus il résiste.', 'The more HA and A⁻ there is, the more it resists.']],
      predis: { avant: 1, vu: [1, 'bondit'], q: ['On ajoute du NaOH sans s’arrêter. Que fera le pH du tampon?', 'We keep adding NaOH. What will the pH of the buffer do?'], choix: [['il ne bougera jamais', 'it will never move'], ['il montera lentement, puis d’un coup', 'it will rise slowly, then suddenly'], ['il descendra', 'it will go down']], bon: 1 },
      question: { q: ['Un tampon contient 0,010 mol de HA. Combien de NaOH l’épuise?', 'A buffer contains 0.010 mol of HA. How much NaOH uses it up?'], choix: [['0,0010 mol', '0.0010 mol'], ['0,010 mol', '0.010 mol'], ['0,10 mol', '0.10 mol']], bon: 1, oui: ['Oui! Un OH⁻ consomme un HA.', 'Yes! One OH⁻ uses up one HA.'], non: [['Pas tout à fait. Il en resterait encore beaucoup.', 'Not quite. There would still be plenty left.'], 0, ['Pas tout à fait. C’est dix fois trop.', 'Not quite. That is ten times too much.']] } },
    { id: 6, titre: ['Choisir son tampon', 'Choosing a buffer'], tag: ['à une unité de −log K~a~', 'within one unit of −log K~a~'], phrases: [
      ['Un tampon marche bien à une {unite}unité de pH près de son meilleur point.', 'A buffer works well within one pH {unite}unit of its best point.'],
      ['Avec l’acide acétique, c’est autour de {ac}4,7.', 'With acetic acid, that is around {ac}4.7.'],
      ['Avec les phosphates, autour de {ph}7,2. Avec l’ammoniac, autour de {nh}9,3.', 'With phosphates, around {ph}7.2. With ammonia, around {nh}9.3.']
    ],
      ligne: [['Prends un acide dont −log K~a~ est proche du pH voulu.', 'Pick an acid whose −log K~a~ is close to the pH you want.'], ['Au-delà d’une unité, un des deux manque : moins de 10 % de l’autre.', 'Beyond one unit, one of the two is scarce: less than 10% of the other.']],
      question: { q: ['Tu veux garder une solution à pH 7,0. Quelle paire choisis-tu?', 'You want to keep a solution at pH 7.0. Which pair do you choose?'], choix: [['CH₃COOH et CH₃COO⁻', 'CH₃COOH and CH₃COO⁻'], ['NH₄⁺ et NH₃', 'NH₄⁺ and NH₃'], ['H₂PO₄⁻ et HPO₄²⁻', 'H₂PO₄⁻ and HPO₄²⁻']], bon: 2, oui: ['Oui! 7,0 est tout près de 7,2.', 'Yes! 7.0 is very close to 7.2.'], non: [['Pas tout à fait. Cette paire marche autour de 4,7.', 'Not quite. This pair works around 4.7.'], ['Pas tout à fait. Cette paire marche autour de 9,3.', 'Not quite. This pair works around 9.3.'], 0] } },
    { id: 7, titre: ['Le tampon de ton sang', 'The buffer in your blood'], tag: ['pH 7,4', 'pH 7.4'], phrases: [
      ['Ton sang garde un pH tout près de {sept}7,4.', 'Your blood keeps a pH very close to {sept}7.4.'],
      ['Son tampon principal est formé de H₂CO₃ et de {bic}HCO₃⁻.', 'Its main buffer is made of H₂CO₃ and {bic}HCO₃⁻.'],
      ['Quand des ions H₃O⁺ arrivent, HCO₃⁻ les {capte}capte.', 'When H₃O⁺ ions arrive, HCO₃⁻ {capte}captures them.'],
      ['Il se forme du {co}CO₂, que tu {expire}expires.', 'This makes {co}CO₂, which you {expire}breathe out.']
    ],
      ligne: [['HCO₃⁻ + H₃O⁺ → H₂CO₃ + H₂O, puis H₂CO₃ → CO₂ + H₂O', 'HCO₃⁻ + H₃O⁺ → H₂CO₃ + H₂O, then H₂CO₃ → CO₂ + H₂O'], ['Respirer plus vite enlève du CO₂ et remonte le pH.', 'Breathing faster removes CO₂ and raises the pH.']],
      question: { q: ['Ton sang devient un peu trop acide. Que fait ton corps en quelques minutes?', 'Your blood becomes a little too acidic. What does your body do within minutes?'], choix: [['il respire plus vite', 'it breathes faster'], ['il retient son souffle', 'it holds its breath'], ['il fabrique du HCl', 'it makes HCl']], bon: 0, oui: ['Oui! Moins de CO₂, donc moins de H₂CO₃.', 'Yes! Less CO₂, so less H₂CO₃.'], non: [0, ['Pas tout à fait. Le CO₂ s’accumulerait, et le pH baisserait encore.', 'Not quite. CO₂ would build up and the pH would drop further.'], ['Pas tout à fait. Cela rendrait le sang plus acide.', 'Not quite. That would make blood more acidic.']] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['Un tampon, c’est un acide faible {avec}avec sa base conjuguée.', 'A buffer is a weak acid {avec}with its conjugate base.'],
      ['L’un arrête les {oh}OH⁻, l’autre les {h}H₃O⁺.', 'One stops {oh}OH⁻, the other stops {h}H₃O⁺.'],
      ['Le pH dépend du {rapport}rapport entre les deux, jusqu’à ce que l’un {manque}manque.', 'The pH depends on the {rapport}ratio of the two, until one of them {manque}runs out.']
    ] }
  ],
  buts: [
    ['reconnaître un mélange qui forme un tampon', 'recognize a mixture that makes a buffer', 1],
    ['expliquer ce qu’un tampon fait d’un ajout de OH⁻ ou de H₃O⁺', 'explain what a buffer does with added OH⁻ or H₃O⁺', 3],
    ['calculer le pH d’un tampon', 'calculate the pH of a buffer', 4],
    ['choisir un tampon pour un pH donné', 'choose a buffer for a given pH', 6],
    ['décrire le tampon du sang', 'describe the buffer in blood', 7]
  ],
  comprendre: [
    { id: 'calcul', titre: ['Calculer, étape par étape', 'Calculating, step by step'], html: [
      '<p>100 mL de tampon : 0,010 mol de CH₃COOH et 0,010 mol de CH₃COO⁻. On ajoute 0,0010 mol de NaOH.</p><ol><li>La réaction d’abord : chaque OH⁻ transforme un CH₃COOH. Il reste 0,009 mol d’acide, et il y a maintenant 0,011 mol de base.</li><li>Le rapport ensuite : [H₃O⁺] = 1,8 × 10⁻⁵ × 0,009 ÷ 0,011 = 1,5 × 10⁻⁵ mol/L.</li><li>Le pH enfin : 4,83. Il est passé de 4,74 à 4,83.</li></ol><p>La même quantité de NaOH dans 100 mL d’eau pure donne un pH de 12.</p>',
      '<p>100 mL of buffer: 0.010 mol of CH₃COOH and 0.010 mol of CH₃COO⁻. We add 0.0010 mol of NaOH.</p><ol><li>The reaction first: each OH⁻ converts one CH₃COOH. There is 0.009 mol of acid left, and now 0.011 mol of base.</li><li>Then the ratio: [H₃O⁺] = 1.8 × 10⁻⁵ × 0.009 ÷ 0.011 = 1.5 × 10⁻⁵ mol/L.</li><li>Finally the pH: 4.83. It went from 4.74 to 4.83.</li></ol><p>The same amount of NaOH in 100 mL of pure water gives a pH of 12.</p>'] },
    { id: 'paires', titre: ['Quelques tampons', 'Some buffers'], html: [
      '<div class="defile"><table><thead><tr><th>Acide faible</th><th>Base conjuguée</th><th>−log K~a~</th><th>Domaine</th></tr></thead><tbody><tr><td>CH₃COOH</td><td>CH₃COO⁻</td><td>4,74</td><td>3,7 à 5,7</td></tr><tr><td>H₂PO₄⁻</td><td>HPO₄²⁻</td><td>7,21</td><td>6,2 à 8,2</td></tr><tr><td>NH₄⁺</td><td>NH₃</td><td>9,25</td><td>8,3 à 10,3</td></tr></tbody></table></div><p>Le nombre −log K~a~ s’écrit aussi pK~a~. On peut alors écrire : pH = pK~a~ + log ([A⁻] ÷ [HA]).</p>',
      '<div class="defile"><table><thead><tr><th>Weak acid</th><th>Conjugate base</th><th>−log K~a~</th><th>Range</th></tr></thead><tbody><tr><td>CH₃COOH</td><td>CH₃COO⁻</td><td>4.74</td><td>3.7 to 5.7</td></tr><tr><td>H₂PO₄⁻</td><td>HPO₄²⁻</td><td>7.21</td><td>6.2 to 8.2</td></tr><tr><td>NH₄⁺</td><td>NH₃</td><td>9.25</td><td>8.3 to 10.3</td></tr></tbody></table></div><p>The number −log K~a~ is also written pK~a~. Then we can write: pH = pK~a~ + log ([A⁻] ÷ [HA]).</p>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Croire qu’un tampon a toujours un pH de 7.</b> Son pH dépend de K~a~.</li><li><b>Croire que le pH ne change pas du tout.</b> Il change, mais très peu.</li><li><b>Oublier la réaction.</b> Fais d’abord réagir le OH⁻ ou le H₃O⁺ ajouté, puis calcule le rapport.</li><li><b>Prendre un acide fort.</b> HCl et Cl⁻ ne forment pas un tampon, car Cl⁻ ne reprend pas de proton.</li></ul>',
      '<ul><li><b>Thinking a buffer always has a pH of 7.</b> Its pH depends on K~a~.</li><li><b>Thinking the pH does not change at all.</b> It does, but very little.</li><li><b>Forgetting the reaction.</b> First let the added OH⁻ or H₃O⁺ react, then calculate the ratio.</li><li><b>Taking a strong acid.</b> HCl and Cl⁻ do not make a buffer, because Cl⁻ does not take a proton back.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'defie', titre: ['Défie le tampon', 'Challenge the buffer'], texte: ['Ajoute de l’acide ou de la base aux deux béchers. Trouve la limite du tampon.', 'Add acid or base to both beakers. Find the limit of the buffer.'] },
    { type: 'perso', id: 'prepare', titre: ['Prépare un tampon', 'Prepare a buffer'], texte: ['On te demande un pH. Choisis la paire, puis règle le rapport.', 'You are asked for a pH. Choose the pair, then set the ratio.'] },
    { type: 'trier', titre: ['Tampon ou pas?', 'Buffer or not?'], texte: ['Cherche un acide faible avec sa base conjuguée.', 'Look for a weak acid with its conjugate base.'], boites: [['un tampon', 'a buffer'], ['pas un tampon', 'not a buffer']], items: [
      [['HNO₂ et NaNO₂', 'HNO₂ and NaNO₂'], 0, ['HNO₂ est faible, et NO₂⁻ est sa base.', 'HNO₂ is weak, and NO₂⁻ is its base.']],
      [['HNO₃ et NaNO₃', 'HNO₃ and NaNO₃'], 1, ['HNO₃ est un acide fort.', 'HNO₃ is a strong acid.']],
      [['NH₄Cl et NH₃', 'NH₄Cl and NH₃'], 0, ['NH₄⁺ est l’acide, NH₃ est la base.', 'NH₄⁺ is the acid, NH₃ is the base.']],
      [['CH₃COOH et NaCl', 'CH₃COOH and NaCl'], 1, ['Il manque l’acétate : Cl⁻ n’est pas la base de cet acide.', 'Acetate is missing: Cl⁻ is not the base of this acid.']],
      [['NaHCO₃ et Na₂CO₃', 'NaHCO₃ and Na₂CO₃'], 0, ['HCO₃⁻ est l’acide, CO₃²⁻ est la base.', 'HCO₃⁻ is the acid, CO₃²⁻ is the base.']],
      [['KOH et KCl', 'KOH and KCl'], 1, ['KOH est une base forte.', 'KOH is a strong base.']]] },
    { type: 'calcul', titre: ['Tes calculs', 'Your calculations'], items: [
      { q: ['Un tampon contient 0,20 mol/L de CH₃COOH et 0,30 mol/L de CH₃COO⁻. K~a~ = 1,8 × 10⁻⁵. Calcule son pH.', 'A buffer contains 0.20 mol/L CH₃COOH and 0.30 mol/L CH₃COO⁻. K~a~ = 1.8 × 10⁻⁵. Calculate its pH.'], rep: 4.92, tol: .004, unite: ['', ''], explique: ['[H₃O⁺] = 1,8 × 10⁻⁵ × 0,20 ÷ 0,30 = 1,2 × 10⁻⁵ mol/L. pH = 4,92.', '[H₃O⁺] = 1.8 × 10⁻⁵ × 0.20 ÷ 0.30 = 1.2 × 10⁻⁵ mol/L. pH = 4.92.'] },
      { q: ['Avec la même paire, quel rapport [CH₃COO⁻] ÷ [CH₃COOH] donne un pH de 5,00?', 'With the same pair, what ratio [CH₃COO⁻] ÷ [CH₃COOH] gives a pH of 5.00?'], rep: 1.8, tol: .03, unite: ['', ''], explique: ['[A⁻] ÷ [HA] = K~a~ ÷ [H₃O⁺] = 1,8 × 10⁻⁵ ÷ (1,0 × 10⁻⁵) = 1,8.', '[A⁻] ÷ [HA] = K~a~ ÷ [H₃O⁺] = 1.8 × 10⁻⁵ ÷ (1.0 × 10⁻⁵) = 1.8.'] },
      { q: ['Un tampon contient 0,050 mol de HF et 0,050 mol de F⁻. On ajoute 0,010 mol de HCl. Combien de moles de HF y a-t-il maintenant?', 'A buffer contains 0.050 mol of HF and 0.050 mol of F⁻. We add 0.010 mol of HCl. How many moles of HF are there now?'], rep: .06, tol: .01, unite: ['mol', 'mol'], explique: ['F⁻ capte les protons : 0,010 mol de plus de HF, donc 0,060 mol.', 'F⁻ captures the protons: 0.010 mol more HF, so 0.060 mol.'] }] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['Deux tampons au même pH résistent toujours autant.', 'Two buffers at the same pH always resist equally well.'], false, ['Le plus concentré résiste plus longtemps.', 'The more concentrated one resists longer.']],
      [['On peut faire un tampon avec un acide faible et la moitié de la quantité de NaOH qu’il faut pour le neutraliser.', 'We can make a buffer from a weak acid and half the amount of NaOH needed to neutralize it.'], true, ['La moitié de HA devient A⁻ : il y a autant des deux.', 'Half of the HA becomes A⁻: there is as much of each.']],
      [['Un peu d’eau pure ajoutée à un tampon change beaucoup son pH.', 'A little pure water added to a buffer changes its pH a lot.'], false, ['Les deux concentrations baissent ensemble : le rapport reste le même.', 'Both concentrations drop together: the ratio stays the same.']]] }
  ],
  quiz: [
    { q: ['De quoi est fait un tampon?', 'What is a buffer made of?'], choix: [['d’un acide faible et de sa base conjuguée', 'a weak acid and its conjugate base'], ['d’un acide fort et d’une base forte', 'a strong acid and a strong base'], ['d’eau pure et de sel', 'pure water and salt']], bon: 0, oui: ['Oui. Il faut beaucoup des deux.', 'Yes. It needs plenty of both.'], non: ['D’un acide faible et de sa base conjuguée.', 'A weak acid and its conjugate base.'], voir: 1 },
    { q: ['On ajoute des OH⁻ à un tampon. Qui les arrête?', 'We add OH⁻ to a buffer. What stops them?'], choix: [['la base conjuguée A⁻', 'the conjugate base A⁻'], ['le sodium', 'sodium'], ['l’acide faible HA', 'the weak acid HA']], bon: 2, oui: ['Oui. Il leur donne un proton.', 'Yes. It gives them a proton.'], non: ['L’acide faible HA.', 'The weak acid HA.'], voir: 2 },
    { q: ['On ajoute des H₃O⁺ à un tampon. Que se forme-t-il?', 'We add H₃O⁺ to a buffer. What forms?'], choix: [['des ions OH⁻', 'OH⁻ ions'], ['de l’acide faible HA', 'weak acid HA'], ['de la base A⁻', 'the base A⁻']], bon: 1, oui: ['Oui. A⁻ prend le proton.', 'Yes. A⁻ takes the proton.'], non: ['De l’acide faible HA.', 'Weak acid HA.'], voir: 3 },
    { q: ['Dans un tampon, [HA] = [A⁻]. Que vaut [H₃O⁺]?', 'In a buffer, [HA] = [A⁻]. What is [H₃O⁺]?'], choix: [['10⁻⁷', '10⁻⁷'], ['K~b~', 'K~b~'], ['K~a~', 'K~a~']], bon: 2, oui: ['Oui. Le rapport vaut 1.', 'Yes. The ratio is 1.'], non: ['K~a~, car le rapport vaut 1.', 'K~a~, because the ratio is 1.'], voir: 4 },
    { q: ['Pourquoi le pH d’un tampon finit-il par bondir?', 'Why does the pH of a buffer end up jumping?'], choix: [['l’eau s’évapore', 'the water evaporates'], ['K~a~ change', 'K~a~ changes'], ['l’acide faible est épuisé', 'the weak acid has run out']], bon: 2, oui: ['Oui. Plus rien n’arrête les OH⁻.', 'Yes. Nothing stops the OH⁻ any more.'], non: ['L’acide faible est épuisé.', 'The weak acid has run out.'], voir: 5 },
    { q: ['Lequel résiste le plus à un ajout de NaOH?', 'Which one best resists added NaOH?'], choix: [['un tampon à 0,50 mol/L de chaque', 'a buffer with 0.50 mol/L of each'], ['un tampon à 0,010 mol/L de chaque', 'a buffer with 0.010 mol/L of each'], ['l’eau pure', 'pure water']], bon: 0, oui: ['Oui. Il contient plus de HA.', 'Yes. It contains more HA.'], non: ['Le plus concentré, à 0,50 mol/L.', 'The most concentrated one, 0.50 mol/L.'], voir: 5 },
    { q: ['Pour un pH de 9,0, quelle paire convient?', 'Which pair suits a pH of 9.0?'], choix: [['CH₃COOH et CH₃COO⁻', 'CH₃COOH and CH₃COO⁻'], ['NH₄⁺ et NH₃', 'NH₄⁺ and NH₃'], ['HF et F⁻', 'HF and F⁻']], bon: 1, oui: ['Oui. −log K~a~ = 9,25.', 'Yes. −log K~a~ = 9.25.'], non: ['NH₄⁺ et NH₃, autour de 9,3.', 'NH₄⁺ and NH₃, around 9.3.'], voir: 6 },
    { q: ['Dans le sang, quelle espèce capte les H₃O⁺ en trop?', 'In blood, which species captures extra H₃O⁺?'], choix: [['HCO₃⁻', 'HCO₃⁻'], ['CO₂', 'CO₂'], ['Na⁺', 'Na⁺']], bon: 0, oui: ['Oui. Le CO₂ formé sort par les poumons.', 'Yes. The CO₂ formed leaves through the lungs.'], non: ['HCO₃⁻', 'HCO₃⁻'], voir: 7 }
  ],
  loin: [
    { id: 'lacs', titre: ['Des lacs sans protection', 'Lakes with no protection'], html: [
      '<p>Un sol riche en calcaire (CaCO₃) protège les lacs : les ions carbonate et HCO₃⁻ captent les H₃O⁺ des pluies acides. Mais plus de la moitié du Canada repose sur des roches dures comme le granite, qui n’en contiennent presque pas. Selon le gouvernement du Canada, les provinces du Bouclier canadien, comme l’Ontario et le Québec, sont donc parmi les plus touchées par les pluies acides.</p>',
      '<p>Soil rich in limestone (CaCO₃) protects lakes: carbonate and HCO₃⁻ ions capture the H₃O⁺ from acid rain. But more than half of Canada lies on hard rock such as granite, which contains almost none. According to the Government of Canada, the provinces on the Canadian Shield, such as Ontario and Quebec, are therefore among the most affected by acid rain.</p>'] },
    { id: 'sang', titre: ['Vingt fois plus de base que d’acide', 'Twenty times more base than acid'], html: [
      '<p>Dans ton sang, [HCO₃⁻] vaut environ 0,024 mol/L et [H₂CO₃], environ 0,0012 mol/L. C’est un rapport de 20 à 1, loin du rapport idéal de 1 à 1. Ce tampon est donc bien meilleur contre les acides que contre les bases. Cela tombe bien : le corps produit surtout des acides. Et il a un avantage qu’un bécher n’a pas : les poumons enlèvent le CO₂, et les reins règlent la quantité de HCO₃⁻.</p>',
      '<p>In your blood, [HCO₃⁻] is about 0.024 mol/L and [H₂CO₃] about 0.0012 mol/L. That is a ratio of 20 to 1, far from the ideal ratio of 1 to 1. So this buffer is much better against acids than against bases. That is just right: the body mostly produces acids. And it has an advantage a beaker does not have: the lungs remove CO₂, and the kidneys adjust the amount of HCO₃⁻.</p>'] }
  ],
  sources: [
    ['OpenStax, Chemistry 2e, 14.6 Buffers', 'https://openstax.org/books/chemistry-2e/pages/14-6-buffers'],
    ['OpenStax, Chemistry 2e, Appendix H, Ionization Constants of Weak Acids', 'https://openstax.org/books/chemistry-2e/pages/h-ionization-constants-of-weak-acids'],
    ['Gouvernement du Canada, Acid rain: causes and effects', 'https://www.canada.ca/en/environment-climate-change/services/air-pollution/issues/acid-rain-causes-effects.html']
  ],
  dire: { fr: { 'NaOH': 'enne-a-o-hache', 'mol/L': 'mole par litre' }, en: { '[H₃O⁺]': 'H 3 O plus', 'mol/L': 'moles per litre' } }
};
