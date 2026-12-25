const LECON = {
  volet: 'E', rang: 100, outils: 'equilibre',
  titre: ['L’ion commun et les précipités', 'The common ion and precipitates'], court: ['Ion commun et précipités', 'Common ion, precipitates'],
  intro: ['Ajouter un ion déjà présent fait sortir un solide de l’eau. En enlever un le dissout.', 'Adding an ion that is already there brings a solid out of the water. Removing one dissolves it.'],
  codes: 'E1.3, E2.3',
  vignette: [5, 3, 'jaune'],
  couleurs: { c: '#5b6785', a: '#12884f', j: '#8a6400' },
  blocs: [
    [['L’ion commun', 'The common ion'], '#cfe0ff', [1, 2, 3]],
    [['Prédire un précipité', 'Predicting a precipitate'], '#ffe6b8', [4, 5, 6]],
    [['Dissoudre', 'Dissolving'], '#c9efd9', [7]]
  ],
  scenes: [
    { id: 0, titre: ['L’ion commun et les précipités', 'The common ion and precipitates'], phrases: [
      ['Voici une solution {saturee}saturée de chlorure d’argent. Elle est limpide.', 'Here is a {saturee}saturated silver chloride solution. It is clear.'],
      ['On y ajoute du sel de {table}table dissous. Un voile {blanc}blanc apparaît.', 'We add dissolved {table}table salt. A {blanc}white cloud appears.'],
      ['Pourtant, on n’a pas ajouté d’{argent}argent. Que s’est-il passé?', 'Yet we added no {argent}silver. What happened?']
    ] },
    { id: 1, titre: ['Un ion déjà présent', 'An ion that is already there'], tag: ['retour vers le solide', 'back to the solid'], phrases: [
      ['Le sel de table apporte des ions {cl}Cl⁻. Il y en avait déjà dans l’eau.', 'Table salt brings {cl}Cl⁻ ions. The water already had some.'],
      ['L’équilibre se déplace : des Ag⁺ et des Cl⁻ forment du {solide}solide.', 'The equilibrium shifts: Ag⁺ and Cl⁻ ions form {solide}solid.'],
      ['Cl⁻ est l’ion {commun}commun. Il rend AgCl {moins}moins soluble.', 'Cl⁻ is the {commun}common ion. It makes AgCl {moins}less soluble.']
    ],
      ligne: [['AgCl(s) ⇌ Ag⁺ + Cl⁻', 'AgCl(s) ⇌ Ag⁺ + Cl⁻'], ['Plus de Cl⁻ : l’équilibre va vers la gauche.', 'More Cl⁻: the equilibrium goes left.']],
      predis: { avant: 1, vu: [1, 'solide'], q: ['On ajoute des Cl⁻. Dans quel sens l’équilibre se déplace-t-il?', 'We add Cl⁻. Which way does the equilibrium shift?'], choix: [['vers les ions', 'towards the ions'], ['il ne bouge pas', 'it does not move'], ['vers le solide', 'towards the solid']], bon: 2 },
      question: { q: ['Quel autre sel rendrait AgCl moins soluble?', 'Which other salt would make AgCl less soluble?'], choix: [['AgNO₃', 'AgNO₃'], ['KNO₃', 'KNO₃'], ['Mg(NO₃)₂', 'Mg(NO₃)₂']], bon: 0, oui: ['Oui! Il apporte des Ag⁺, l’autre ion d’AgCl.', 'Yes! It brings Ag⁺, the other ion of AgCl.'], non: [0, ['Pas tout à fait. Ni K⁺ ni NO₃⁻ ne font partie d’AgCl.', 'Not quite. Neither K⁺ nor NO₃⁻ is part of AgCl.'], ['Pas tout à fait. Il faut un ion qui fait partie d’AgCl.', 'Not quite. We need an ion that is part of AgCl.']] } },
    { id: 2, titre: ['Le tableau ne part plus de zéro', 'The table no longer starts at zero'], tag: ['[Cl⁻] de départ : 0,10', 'starting [Cl⁻]: 0.10'], phrases: [
      ['Combien d’AgCl se dissout dans du NaCl à {dix}0,10 mol/L?', 'How much AgCl dissolves in {dix}0.10 mol/L NaCl?'],
      ['Au départ, il y a {deja}déjà des Cl⁻, mais aucun Ag⁺.', 'At the start, there is {deja}already some Cl⁻, but no Ag⁺.'],
      ['À l’équilibre, [Ag⁺] vaut {s}s et [Cl⁻] vaut {somme}0,10 + s.', 'At equilibrium, [Ag⁺] equals {s}s and [Cl⁻] equals {somme}0.10 + s.']
    ],
      ligne: [['K~ps~ = s × (0,10 + s)', 'K~sp~ = s × (0.10 + s)'], ['L’ion commun entre dans la ligne initiale.', 'The common ion goes in the initial row.']],
      question: { q: ['On dissout AgCl dans du AgNO₃ à 0,050 mol/L. Que vaut [Ag⁺] au départ?', 'AgCl is dissolved in 0.050 mol/L AgNO₃. What is [Ag⁺] at the start?'], choix: [['0', '0'], ['0,050 mol/L', '0.050 mol/L'], ['s', 's']], bon: 1, oui: ['Oui! Cette fois, Ag⁺ est l’ion commun.', 'Yes! This time, Ag⁺ is the common ion.'], non: [['Pas tout à fait. AgNO₃ apporte déjà des Ag⁺.', 'Not quite. AgNO₃ already brings Ag⁺.'], 0, ['Pas tout à fait. s s’ajoute ensuite, quand AgCl se dissout.', 'Not quite. s is added afterwards, as AgCl dissolves.']] } },
    { id: 3, titre: ['Un s minuscule', 'A tiny s'], tag: ['0,10 + s ≈ 0,10', '0.10 + s ≈ 0.10'], phrases: [
      ['Ici, s est si {petit}petit que 0,10 + s vaut presque {presque}0,10.', 'Here, s is so {petit}small that 0.10 + s is almost {presque}0.10.'],
      ['On divise K~ps~ par 0,10 et on trouve {s}s.', 'We divide K~sp~ by 0.10 and find {s}s.'],
      ['C’est environ {huit}huit mille fois moins que dans l’eau pure.', 'That is about {huit}eight thousand times less than in pure water.']
    ],
      ligne: [['s = 1,6 × 10⁻¹⁰ ÷ 0,10 = 1,6 × 10⁻⁹ mol/L', 's = 1.6 × 10⁻¹⁰ ÷ 0.10 = 1.6 × 10⁻⁹ mol/L'], ['Une division suffit.', 'One division is enough.']],
      question: { q: ['K~ps~ d’un sel MX vaut 2,0 × 10⁻¹⁰. Que vaut s si [X⁻] = 0,20 mol/L?', 'K~sp~ of a salt MX is 2.0 × 10⁻¹⁰. What is s if [X⁻] = 0.20 mol/L?'], choix: [['1,4 × 10⁻⁵ mol/L', '1.4 × 10⁻⁵ mol/L'], ['4,0 × 10⁻¹¹ mol/L', '4.0 × 10⁻¹¹ mol/L'], ['1,0 × 10⁻⁹ mol/L', '1.0 × 10⁻⁹ mol/L']], bon: 2, oui: ['Oui! 2,0 × 10⁻¹⁰ ÷ 0,20.', 'Yes! 2.0 × 10⁻¹⁰ ÷ 0.20.'], non: [['Pas tout à fait. C’est la réponse dans l’eau pure.', 'Not quite. That is the answer in pure water.'], ['Pas tout à fait. On divise par 0,20, on ne multiplie pas.', 'Not quite. We divide by 0.20, we do not multiply.'], 0] } },
    { id: 4, titre: ['Précipité ou non?', 'Precipitate or not?'], tag: ['on compare Q et K~ps~', 'we compare Q and K~sp~'], phrases: [
      ['Pour {predire}prédire, on calcule {q}Q : le produit des ions en ce moment.', 'To {predire}predict, we calculate {q}Q: the product of the ions right now.'],
      ['Si Q est plus {petit}petit que K~ps~, tout reste dissous.', 'If Q is {petit}smaller than K~sp~, everything stays dissolved.'],
      ['Si Q est plus {grand}grand que K~ps~, un précipité se forme.', 'If Q is {grand}larger than K~sp~, a precipitate forms.'],
      ['Il se forme jusqu’à ce que Q soit {egal}égal à K~ps~.', 'It keeps forming until Q is {egal}equal to K~sp~.']
    ],
      ligne: [['Q > K~ps~ : précipité', 'Q > K~sp~: precipitate'], ['Même expression que K~ps~, avec les concentrations du moment.', 'Same expression as K~sp~, with the concentrations right now.']],
      question: { q: ['Pour AgCl, Q = 3 × 10⁻¹² et K~ps~ = 1,6 × 10⁻¹⁰. Que se passe-t-il?', 'For AgCl, Q = 3 × 10⁻¹² and K~sp~ = 1.6 × 10⁻¹⁰. What happens?'], choix: [['un précipité se forme', 'a precipitate forms'], ['aucun précipité', 'no precipitate'], ['la solution est juste saturée', 'the solution is exactly saturated']], bon: 1, oui: ['Oui! Q est plus petit que K~ps~.', 'Yes! Q is smaller than K~sp~.'], non: [['Pas tout à fait. Compare bien les exposants : 10⁻¹² est plus petit que 10⁻¹⁰.', 'Not quite. Compare the exponents carefully: 10⁻¹² is smaller than 10⁻¹⁰.'], 0, ['Pas tout à fait. Il faudrait que Q égale K~ps~.', 'Not quite. Q would have to equal K~sp~.']] } },
    { id: 5, titre: ['Mélanger deux solutions', 'Mixing two solutions'], tag: ['d’abord la dilution', 'dilution first'], phrases: [
      ['On mélange 50 mL de nitrate de {plomb}plomb et 50 mL d’iodure de {potassium}potassium.', 'We mix 50 mL of {plomb}lead nitrate and 50 mL of {potassium}potassium iodide.'],
      ['Le volume double, donc chaque concentration est divisée par {deux}deux.', 'The volume doubles, so each concentration is divided by {deux}two.'],
      ['On calcule {q}Q avec ces nouvelles concentrations.', 'We calculate {q}Q with these new concentrations.'],
      ['Q dépasse K~ps~ : un précipité {jaune}jaune de PbI₂ apparaît.', 'Q is above K~sp~: a {jaune}yellow PbI₂ precipitate appears.']
    ],
      ligne: [['Q = 0,0010 × (0,010)² = 1,0 × 10⁻⁷ > 1,4 × 10⁻⁸', 'Q = 0.0010 × (0.010)² = 1.0 × 10⁻⁷ > 1.4 × 10⁻⁸'], ['On dilue, on calcule Q, on compare.', 'Dilute, calculate Q, compare.']],
      predis: { avant: 3, vu: [3, 'jaune'], q: ['Q = 1,0 × 10⁻⁷ et K~ps~ de PbI₂ = 1,4 × 10⁻⁸. Un précipité va-t-il se former?', 'Q = 1.0 × 10⁻⁷ and K~sp~ of PbI₂ = 1.4 × 10⁻⁸. Will a precipitate form?'], choix: [['oui', 'yes'], ['non', 'no']], bon: 0 },
      question: { q: ['On mélange 20 mL de AgNO₃ à 0,010 mol/L et 80 mL de NaCl. Que vaut [Ag⁺] juste après le mélange?', 'We mix 20 mL of 0.010 mol/L AgNO₃ and 80 mL of NaCl. What is [Ag⁺] right after mixing?'], choix: [['0,010 mol/L', '0.010 mol/L'], ['0,0050 mol/L', '0.0050 mol/L'], ['0,0020 mol/L', '0.0020 mol/L']], bon: 2, oui: ['Oui! 0,010 × 20 ÷ 100.', 'Yes! 0.010 × 20 ÷ 100.'], non: [['Pas tout à fait. Le volume total est maintenant 100 mL.', 'Not quite. The total volume is now 100 mL.'], ['Pas tout à fait. Le volume passe de 20 à 100 mL, il ne double pas.', 'Not quite. The volume goes from 20 to 100 mL, it does not double.'], 0] } },
    { id: 6, titre: ['Séparer deux ions', 'Separating two ions'], tag: ['le moins soluble d’abord', 'the least soluble first'], phrases: [
      ['Cette solution contient des Cl⁻ et des I⁻. On ajoute des {ag}Ag⁺ goutte à goutte.', 'This solution contains Cl⁻ and I⁻. We add {ag}Ag⁺ drop by drop.'],
      ['AgI a le plus petit K~ps~ : il précipite en {premier}premier, en jaune.', 'AgI has the smaller K~sp~: it forms {premier}first, in yellow.'],
      ['On {filtre}filtre le solide. Les Cl⁻ sont encore dans l’eau.', 'We {filtre}filter out the solid. The Cl⁻ is still in the water.']
    ],
      ligne: [['AgI : 1,5 × 10⁻¹⁶, AgCl : 1,6 × 10⁻¹⁰', 'AgI: 1.5 × 10⁻¹⁶, AgCl: 1.6 × 10⁻¹⁰'], ['Deux ions se séparent si leurs K~ps~ sont très différents.', 'Two ions separate if their K~sp~ values are very different.']],
      question: { q: ['Une eau contient autant de Cl⁻ que de Br⁻. On ajoute des Ag⁺. Quel solide apparaît d’abord? K~ps~ : AgCl 1,6 × 10⁻¹⁰, AgBr 5,0 × 10⁻¹³.', 'A water sample has as much Cl⁻ as Br⁻. We add Ag⁺. Which solid appears first? K~sp~: AgCl 1.6 × 10⁻¹⁰, AgBr 5.0 × 10⁻¹³.'], choix: [['AgBr', 'AgBr'], ['AgCl', 'AgCl'], ['les deux ensemble', 'both together']], bon: 0, oui: ['Oui! Son K~ps~ est atteint avec moins d’Ag⁺.', 'Yes! Its K~sp~ is reached with less Ag⁺.'], non: [0, ['Pas tout à fait. Quel K~ps~ est atteint avec le moins d’Ag⁺?', 'Not quite. Which K~sp~ is reached with the least Ag⁺?'], ['Pas tout à fait. Les deux K~ps~ sont très différents.', 'Not quite. The two K~sp~ values are very different.']] } },
    { id: 7, titre: ['Enlever un ion', 'Removing an ion'], tag: ['l’équilibre va vers les ions', 'the equilibrium goes to the ions'], phrases: [
      ['Cette eau est {trouble}trouble : elle contient de l’hydroxyde de magnésium solide.', 'This water is {trouble}cloudy: it contains solid magnesium hydroxide.'],
      ['On ajoute un acide. Ses ions H₃O⁺ {prennent}prennent les OH⁻ et forment de l’eau.', 'We add an acid. Its H₃O⁺ ions {prennent}take the OH⁻ and form water.'],
      ['Q devient plus petit que K~ps~ : le solide se {dissout}dissout.', 'Q becomes smaller than K~sp~: the solid {dissout}dissolves.']
    ],
      ligne: [['Mg(OH)₂(s) ⇌ Mg²⁺ + 2 OH⁻', 'Mg(OH)₂(s) ⇌ Mg²⁺ + 2 OH⁻'], ['Moins de OH⁻ : l’équilibre va vers la droite.', 'Less OH⁻: the equilibrium goes right.']],
      question: { q: ['Pourquoi l’acide fait-il disparaître le solide?', 'Why does the acid make the solid disappear?'], choix: [['il augmente K~ps~', 'it raises K~sp~'], ['il ajoute des Mg²⁺', 'it adds Mg²⁺'], ['il enlève des OH⁻ de la solution', 'it removes OH⁻ from the solution']], bon: 2, oui: ['Oui! Q baisse, donc du solide se dissout.', 'Yes! Q drops, so solid dissolves.'], non: [['Pas tout à fait. K~ps~ ne dépend que de la température.', 'Not quite. K~sp~ only depends on temperature.'], ['Pas tout à fait. Cela ferait plus de solide, pas moins.', 'Not quite. That would make more solid, not less.'], 0] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['Un ion {commun}commun rend un sel moins soluble.', 'A {commun}common ion makes a salt less soluble.'],
      ['Quand Q dépasse K~ps~, un {prec}précipité se forme.', 'When Q goes above K~sp~, a {prec}precipitate forms.'],
      ['{enlever}Enlever un ion fait l’inverse : le solide se dissout.', '{enlever}Removing an ion does the opposite: the solid dissolves.']
    ] }
  ],
  buts: [
    ['expliquer l’effet d’un ion commun avec le principe de Le Chatelier', 'explain the common ion effect with Le Chatelier’s principle', 1],
    ['calculer la solubilité d’un sel en présence d’un ion commun', 'calculate the solubility of a salt with a common ion', 3],
    ['prédire un précipité en comparant Q et K~ps~', 'predict a precipitate by comparing Q and K~sp~', 4],
    ['tenir compte de la dilution quand on mélange deux solutions', 'account for dilution when two solutions are mixed', 5],
    ['expliquer comment un acide dissout un hydroxyde', 'explain how an acid dissolves a hydroxide', 7]
  ],
  comprendre: [
    { id: 'etapes', titre: ['La méthode pour un mélange', 'The method for a mixture'], html: [
      '<ol><li>Trouve le sel peu soluble qui pourrait se former et écris son K~ps~.</li><li>Calcule chaque concentration <b>après</b> le mélange : C × V ÷ V total.</li><li>Calcule Q avec la même expression que K~ps~.</li><li>Compare : Q &gt; K~ps~, un précipité se forme. Q &lt; K~ps~, tout reste dissous.</li></ol>',
      '<ol><li>Find the slightly soluble salt that could form and write its K~sp~.</li><li>Calculate each concentration <b>after</b> mixing: C × V ÷ total V.</li><li>Calculate Q with the same expression as K~sp~.</li><li>Compare: Q &gt; K~sp~, a precipitate forms. Q &lt; K~sp~, everything stays dissolved.</li></ol>'] },
    { id: 'trois', titre: ['Et si le sel donne trois ions?', 'What if the salt gives three ions?'], html: [
      '<p>Pour PbI₂ dans du KI à 0,10 mol/L, [Pb²⁺] = s et [I⁻] ≈ 0,10. L’exposant reste : K~ps~ = s × (0,10)². Donc s = 1,4 × 10⁻⁸ ÷ 0,010 = 1,4 × 10⁻⁶ mol/L. Attention : les 0,10 mol/L viennent du KI. On ne les double pas.</p>',
      '<p>For PbI₂ in 0.10 mol/L KI, [Pb²⁺] = s and [I⁻] ≈ 0.10. The exponent stays: K~sp~ = s × (0.10)². So s = 1.4 × 10⁻⁸ ÷ 0.010 = 1.4 × 10⁻⁶ mol/L. Careful: the 0.10 mol/L comes from the KI. We do not double it.</p>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Oublier la dilution.</b> Dès qu’on mélange, le volume total augmente et les deux concentrations baissent.</li><li><b>Croire que K~ps~ change.</b> L’ion commun change s, pas K~ps~.</li><li><b>Dire « insoluble ».</b> Même après un précipité, il reste un peu de chaque ion dans l’eau.</li></ul>',
      '<ul><li><b>Forgetting the dilution.</b> As soon as we mix, the total volume grows and both concentrations drop.</li><li><b>Thinking K~sp~ changes.</b> The common ion changes s, not K~sp~.</li><li><b>Saying “insoluble”.</b> Even after a precipitate forms, a little of each ion stays in the water.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'verse', titre: ['Précipité ou non?', 'Precipitate or not?'], texte: ['Choisis deux solutions, prédis, puis mélange 50 mL de chacune.', 'Choose two solutions, predict, then mix 50 mL of each.'] },
    { type: 'perso', id: 'separe', titre: ['Sépare l’iodure du chlorure', 'Separate iodide from chloride'], texte: ['Augmente [Ag⁺] peu à peu. Enlève presque tout l’iodure sans toucher au chlorure.', 'Raise [Ag⁺] little by little. Remove almost all the iodide without touching the chloride.'] },
    { type: 'ordre', titre: ['Dans quel ordre?', 'In what order?'], texte: ['Pour prédire si un mélange donne un précipité.', 'To predict whether a mixture gives a precipitate.'], items: [
      ['trouver le sel peu soluble et son K~ps~', 'find the slightly soluble salt and its K~sp~'], ['calculer les concentrations après le mélange', 'calculate the concentrations after mixing'], ['calculer Q', 'calculate Q'], ['comparer Q et K~ps~', 'compare Q and K~sp~'], ['conclure : précipité ou non', 'conclude: precipitate or not']] },
    { type: 'calcul', titre: ['Tes calculs', 'Your calculations'], items: [
      { q: ['K~ps~ de CaCO₃ = 8,7 × 10⁻⁹. Calcule s dans du Na₂CO₃ à 0,010 mol/L, en 10⁻⁷ mol/L.', 'K~sp~ of CaCO₃ = 8.7 × 10⁻⁹. Calculate s in 0.010 mol/L Na₂CO₃, in 10⁻⁷ mol/L.'], rep: 8.7, tol: .01, unite: ['× 10⁻⁷ mol/L', '× 10⁻⁷ mol/L'], explique: ['s = 8,7 × 10⁻⁹ ÷ 0,010 = 8,7 × 10⁻⁷ mol/L.', 's = 8.7 × 10⁻⁹ ÷ 0.010 = 8.7 × 10⁻⁷ mol/L.'] },
      { q: ['On mélange 100 mL de AgNO₃ à 4,0 × 10⁻⁴ mol/L et 100 mL de NaCl à 2,0 × 10⁻⁴ mol/L. Calcule Q, en 10⁻⁸.', '100 mL of 4.0 × 10⁻⁴ mol/L AgNO₃ and 100 mL of 2.0 × 10⁻⁴ mol/L NaCl are mixed. Calculate Q, in 10⁻⁸.'], rep: 2.0, tol: .03, unite: ['× 10⁻⁸', '× 10⁻⁸'], explique: ['Après le mélange : 2,0 × 10⁻⁴ et 1,0 × 10⁻⁴ mol/L. Q = 2,0 × 10⁻⁸, plus grand que 1,6 × 10⁻¹⁰ : AgCl précipite.', 'After mixing: 2.0 × 10⁻⁴ and 1.0 × 10⁻⁴ mol/L. Q = 2.0 × 10⁻⁸, larger than 1.6 × 10⁻¹⁰: AgCl precipitates.'] },
      { q: ['K~ps~ de PbI₂ = 1,4 × 10⁻⁸. Calcule s dans du KI à 0,20 mol/L, en 10⁻⁷ mol/L.', 'K~sp~ of PbI₂ = 1.4 × 10⁻⁸. Calculate s in 0.20 mol/L KI, in 10⁻⁷ mol/L.'], rep: 3.5, tol: .02, unite: ['× 10⁻⁷ mol/L', '× 10⁻⁷ mol/L'], explique: ['s = 1,4 × 10⁻⁸ ÷ (0,20)² = 3,5 × 10⁻⁷ mol/L.', 's = 1.4 × 10⁻⁸ ÷ (0.20)² = 3.5 × 10⁻⁷ mol/L.'] }] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['Un ion commun change la valeur de K~ps~.', 'A common ion changes the value of K~sp~.'], false, ['Il change la solubilité, pas K~ps~.', 'It changes the solubility, not K~sp~.']],
      [['AgCl est plus soluble dans l’eau pure que dans l’eau salée.', 'AgCl is more soluble in pure water than in salt water.'], true, ['L’eau salée contient déjà des Cl⁻.', 'Salt water already contains Cl⁻.']],
      [['Après un précipité, il ne reste aucun ion dans l’eau.', 'After a precipitate forms, no ions are left in the water.'], false, ['Il en reste juste assez pour que Q égale K~ps~.', 'Just enough are left for Q to equal K~sp~.']]] }
  ],
  quiz: [
    { q: ['Qu’est-ce qu’un ion commun?', 'What is a common ion?'], choix: [['un ion qu’on trouve partout', 'an ion found everywhere'], ['un ion ajouté qui fait déjà partie de l’équilibre', 'an added ion that is already part of the equilibrium'], ['un ion sans charge', 'an ion with no charge']], bon: 1, oui: ['Oui. Comme Cl⁻ pour AgCl.', 'Yes. Like Cl⁻ for AgCl.'], non: ['Un ion ajouté qui fait déjà partie de l’équilibre.', 'An added ion that is already part of the equilibrium.'], voir: 1 },
    { q: ['Dans laquelle de ces solutions PbI₂ est-il le moins soluble?', 'In which of these is PbI₂ the least soluble?'], choix: [['KI à 0,10 mol/L', '0.10 mol/L KI'], ['l’eau pure', 'pure water'], ['KNO₃ à 0,10 mol/L', '0.10 mol/L KNO₃']], bon: 0, oui: ['Oui. I⁻ est l’ion commun.', 'Yes. I⁻ is the common ion.'], non: ['KI : I⁻ est l’ion commun.', 'KI: I⁻ is the common ion.'], voir: 1 },
    { q: ['On dissout AgCl dans du NaCl à 0,10 mol/L. Que vaut [Cl⁻] à l’équilibre?', 'AgCl is dissolved in 0.10 mol/L NaCl. What is [Cl⁻] at equilibrium?'], choix: [['s', 's'], ['0,10 × s', '0.10 × s'], ['0,10 + s', '0.10 + s']], bon: 2, oui: ['Oui. Et s est négligeable.', 'Yes. And s is negligible.'], non: ['0,10 + s, presque 0,10.', '0.10 + s, almost 0.10.'], voir: 2 },
    { q: ['Pourquoi écrit-on 0,10 au lieu de 0,10 + s?', 'Why do we write 0.10 instead of 0.10 + s?'], choix: [['s est beaucoup plus petit que 0,10', 's is much smaller than 0.10'], ['s vaut zéro', 's is zero'], ['Cl⁻ ne réagit pas', 'Cl⁻ does not react']], bon: 0, oui: ['Oui. Ici, s vaut environ 10⁻⁹.', 'Yes. Here, s is about 10⁻⁹.'], non: ['s est beaucoup plus petit que 0,10.', 's is much smaller than 0.10.'], voir: 3 },
    { q: ['Q est plus grand que K~ps~. Que se passe-t-il?', 'Q is larger than K~sp~. What happens?'], choix: [['le solide se dissout', 'the solid dissolves'], ['un précipité se forme', 'a precipitate forms'], ['K~ps~ augmente', 'K~sp~ increases']], bon: 1, oui: ['Oui. Jusqu’à ce que Q = K~ps~.', 'Yes. Until Q = K~sp~.'], non: ['Un précipité se forme.', 'A precipitate forms.'], voir: 4 },
    { q: ['On mélange 50 mL de A à 0,020 mol/L et 50 mL de B. Que vaut [A] juste après?', 'We mix 50 mL of 0.020 mol/L A and 50 mL of B. What is [A] right after?'], choix: [['0,010 mol/L', '0.010 mol/L'], ['0,020 mol/L', '0.020 mol/L'], ['0,040 mol/L', '0.040 mol/L']], bon: 0, oui: ['Oui. Le volume double.', 'Yes. The volume doubles.'], non: ['0,010 mol/L : le volume double.', '0.010 mol/L: the volume doubles.'], voir: 5 },
    { q: ['On ajoute des Ag⁺ à un mélange de Cl⁻ et de I⁻. Pourquoi AgI se forme-t-il d’abord?', 'Ag⁺ is added to a mixture of Cl⁻ and I⁻. Why does AgI form first?'], choix: [['I⁻ est plus lourd', 'I⁻ is heavier'], ['AgI est jaune', 'AgI is yellow'], ['son K~ps~ est le plus petit', 'its K~sp~ is the smallest']], bon: 2, oui: ['Oui. Il est atteint avec très peu d’Ag⁺.', 'Yes. It is reached with very little Ag⁺.'], non: ['Son K~ps~ est le plus petit.', 'Its K~sp~ is the smallest.'], voir: 6 },
    { q: ['Que fait un acide à Mg(OH)₂ solide?', 'What does an acid do to solid Mg(OH)₂?'], choix: [['il en forme davantage', 'it forms more of it'], ['il le dissout', 'it dissolves it'], ['rien', 'nothing']], bon: 1, oui: ['Oui. Il enlève les OH⁻.', 'Yes. It removes the OH⁻.'], non: ['Il le dissout, car il enlève les OH⁻.', 'It dissolves it, because it removes the OH⁻.'], voir: 7 }
  ],
  loin: [
    { id: 'lacs', titre: ['Un précipité pour protéger les lacs', 'A precipitate that protects lakes'], html: [
      '<p>Trop de phosphate dans un lac nourrit les algues. Le lac Érié en souffre encore : l’Ontario et le Canada veulent y réduire de 40 % l’arrivée de phosphore par rapport à 2008. Dans une usine de traitement des eaux usées, on peut enlever le phosphate avec de la chaux, Ca(OH)₂. Les ions Ca²⁺ et PO₄³⁻ dépassent alors le K~ps~ d’un solide, Ca₅(PO₄)₃OH, qu’on filtre. Des sels de fer ou d’aluminium font le même travail.</p>',
      '<p>Too much phosphate in a lake feeds algae. Lake Erie still suffers from it: Ontario and Canada want to cut the phosphorus reaching it by 40% compared with 2008. In a wastewater treatment plant, phosphate can be removed with lime, Ca(OH)₂. The Ca²⁺ and PO₄³⁻ ions then go above the K~sp~ of a solid, Ca₅(PO₄)₃OH, which is filtered out. Iron or aluminum salts do the same job.</p>'] },
    { id: 'sang', titre: ['Un tube où le sang ne coagule pas', 'A tube where blood does not clot'], html: [
      '<p>Le sang a besoin d’ions Ca²⁺ pour coaguler. Certains tubes de prise de sang contiennent un sel d’oxalate. Avec Ca²⁺, l’oxalate forme un solide très peu soluble, CaC₂O₄ (K~ps~ = 1,96 × 10⁻⁹). Presque tous les Ca²⁺ sont alors enlevés du sang, qui reste liquide pour l’analyse.</p>',
      '<p>Blood needs Ca²⁺ ions to clot. Some blood collection tubes contain an oxalate salt. With Ca²⁺, oxalate forms a solid with very low solubility, CaC₂O₄ (K~sp~ = 1.96 × 10⁻⁹). Almost all the Ca²⁺ is then removed from the blood, which stays liquid for testing.</p>'] }
  ],
  sources: [
    ['OpenStax, Chemistry 2e, 15.1 Precipitation and Dissolution', 'https://openstax.org/books/chemistry-2e/pages/15-1-precipitation-and-dissolution'],
    ['OpenStax, Chemistry 2e, Appendix J, Solubility Products', 'https://openstax.org/books/chemistry-2e/pages/j-solubility-products'],
    ['Ontario, Plan d’action Canada-Ontario pour le lac Érié (en anglais)', 'https://www.ontario.ca/page/canada-ontario-lake-erie-action-plan']
  ],
  dire: { fr: { 'mol/L': 'mole par litre', 'AgCl': 'a-gé-cé-elle', 'd’AgCl': 'd’a-gé-cé-elle', 'AgI': 'a-gé-i', 'NaCl': 'enne-a-cé-elle', '+': 'plusse' }, en: { 'I⁻': 'I minus', 'AgI': 'A G I', 'mL': 'millilitres', '[Ag⁺]': 'A G plus', '[Cl⁻]': 'C L minus', 'lead': 'led' } }
};
