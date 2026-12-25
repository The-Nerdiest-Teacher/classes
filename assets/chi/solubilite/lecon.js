const LECON = {
  volet: 'E', rang: 90, outils: 'equilibre',
  titre: ['La solubilité et K~ps~', 'Solubility and K~sp~'], court: ['Solubilité et K~ps~', 'Solubility and K~sp~'],
  intro: ['Un solide « insoluble » se dissout toujours un peu. K~ps~ dit combien.', 'An “insoluble” solid always dissolves a little. K~sp~ says how much.'],
  codes: 'E1.4, E2.3',
  vignette: [7, 2, 'pluie'],
  couleurs: { c: '#5b6785', a: '#12884f', j: '#8a6400' },
  blocs: [
    [['L’équilibre', 'The equilibrium'], '#cfe0ff', [1, 2]],
    [['Les calculs', 'The calculations'], '#ffe6b8', [3, 4, 5]],
    [['Comparer et chauffer', 'Comparing and heating'], '#c9efd9', [6, 7]]
  ],
  scenes: [
    { id: 0, titre: ['La solubilité et K~ps~', 'Solubility and K~sp~'], phrases: [
      ['On met du chlorure d’argent dans l’{eau}eau. Il tombe au {fond}fond : il semble insoluble.', 'We put silver chloride in {eau}water. It sinks to the {fond}bottom: it seems insoluble.'],
      ['Pourtant, l’eau contient maintenant quelques {ions}ions.', 'Yet the water now contains a few {ions}ions.'],
      ['Combien? Un seul {nombre}nombre permet de le calculer.', 'How many? A single {nombre}number lets us work it out.']
    ] },
    { id: 1, titre: ['Un échange sans fin', 'An endless exchange'], tag: ['solution saturée', 'saturated solution'], phrases: [
      ['Des ions {quittent}quittent le cristal et passent dans l’eau.', 'Ions {quittent}leave the crystal and move into the water.'],
      ['D’autres ions {reviennent}reviennent se fixer sur le cristal.', 'Other ions {reviennent}come back and attach to the crystal.'],
      ['Quand les deux vitesses sont {egales}égales, la solution est {saturee}saturée.', 'When the two rates are {egales}equal, the solution is {saturee}saturated.']
    ],
      ligne: [['AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)', 'AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)'], ['Dissoudre est un équilibre comme les autres.', 'Dissolving is an equilibrium like any other.']],
      question: { q: ['Dans une solution saturée, que font les ions du cristal?', 'In a saturated solution, what do the crystal’s ions do?'], choix: [['ils ne bougent plus', 'they no longer move'], ['ils partent et reviennent à la même vitesse', 'they leave and return at the same rate'], ['ils partent sans jamais revenir', 'they leave and never return']], bon: 1, oui: ['Oui! C’est un équilibre dynamique.', 'Yes! It is a dynamic equilibrium.'], non: [['Pas tout à fait. Rien ne semble changer, mais l’échange continue.', 'Not quite. Nothing seems to change, but the exchange goes on.'], 0, ['Pas tout à fait. Tout le cristal finirait par disparaître.', 'Not quite. The whole crystal would end up disappearing.']] } },
    { id: 2, titre: ['L’expression de K~ps~', 'The K~sp~ expression'], tag: ['un produit d’ions', 'a product of ions'], phrases: [
      ['K~ps~ est le {produit}produit des concentrations des ions.', 'K~sp~ is the {produit}product of the ion concentrations.'],
      ['Le {solide}solide n’y figure pas : sa concentration ne change jamais.', 'The {solide}solid is left out: its concentration never changes.'],
      ['Ajouter du solide ne met donc pas {plus}plus d’ions dans l’eau.', 'So adding more solid does not put {plus}more ions in the water.']
    ],
      ligne: [['K~ps~ = [Ag⁺][Cl⁻]', 'K~sp~ = [Ag⁺][Cl⁻]'], ['Une expression sans dénominateur.', 'An expression with no denominator.']],
      question: { q: ['Quelle est l’expression de K~ps~ de PbI₂(s) ⇌ Pb²⁺ + 2 I⁻?', 'What is the K~sp~ expression for PbI₂(s) ⇌ Pb²⁺ + 2 I⁻?'], choix: [['[Pb²⁺][I⁻]² ÷ [PbI₂]', '[Pb²⁺][I⁻]² ÷ [PbI₂]'], ['[Pb²⁺][I⁻]', '[Pb²⁺][I⁻]'], ['[Pb²⁺][I⁻]²', '[Pb²⁺][I⁻]²']], bon: 2, oui: ['Oui! Le coefficient 2 devient un exposant.', 'Yes! The coefficient 2 becomes an exponent.'], non: [['Pas tout à fait. On laisse le solide de côté.', 'Not quite. The solid is left out.'], ['Pas tout à fait. Que devient le coefficient de I⁻?', 'Not quite. What happens to the coefficient of I⁻?'], 0] } },
    { id: 3, titre: ['De la solubilité à K~ps~', 'From solubility to K~sp~'], tag: ['K~ps~ = s²', 'K~sp~ = s²'], phrases: [
      ['La solubilité, {s}s, dit combien de moles se dissolvent par litre.', 'The solubility, {s}s, says how many moles dissolve per litre.'],
      ['Chaque AgCl dissous donne {un}un ion Ag⁺ et un ion Cl⁻.', 'Each dissolved AgCl gives {un}one Ag⁺ ion and one Cl⁻ ion.'],
      ['Les deux concentrations valent donc {ss}s, et K~ps~ vaut {carre}s au carré.', 'So both concentrations equal {ss}s, and K~sp~ equals {carre}s squared.']
    ],
      ligne: [['s = 1,3 × 10⁻⁵ mol/L, donc K~ps~ = 1,6 × 10⁻¹⁰', 's = 1.3 × 10⁻⁵ mol/L, so K~sp~ = 1.6 × 10⁻¹⁰'], ['On mesure s, on calcule K~ps~.', 'We measure s, we calculate K~sp~.']],
      question: { q: ['Un sel MX a une solubilité de 2,0 × 10⁻⁴ mol/L. Que vaut K~ps~?', 'A salt MX has a solubility of 2.0 × 10⁻⁴ mol/L. What is K~sp~?'], choix: [['4,0 × 10⁻⁸', '4.0 × 10⁻⁸'], ['4,0 × 10⁻⁴', '4.0 × 10⁻⁴'], ['1,4 × 10⁻²', '1.4 × 10⁻²']], bon: 0, oui: ['Oui! (2,0 × 10⁻⁴)².', 'Yes! (2.0 × 10⁻⁴)².'], non: [0, ['Pas tout à fait. On multiplie s par s, pas par 2.', 'Not quite. We multiply s by s, not by 2.'], ['Pas tout à fait. Tu as pris la racine carrée.', 'Not quite. You took the square root.']] } },
    { id: 4, titre: ['De K~ps~ à la solubilité', 'From K~sp~ to solubility'], tag: ['s = √K~ps~', 's = √K~sp~'], phrases: [
      ['On fait maintenant le chemin {inverse}inverse, avec un tableau IVÉ.', 'Now we go the {inverse}other way, with an ICE table.'],
      ['Au départ, il n’y a aucun ion. À l’équilibre, il y en a {s}s de chaque sorte.', 'At the start, there are no ions. At equilibrium, there is {s}s of each kind.'],
      ['K~ps~ égale s au carré : on prend la {racine}racine carrée.', 'K~sp~ equals s squared: we take the square {racine}root.']
    ],
      ligne: [['AgBr : s = √(5,0 × 10⁻¹³) = 7,1 × 10⁻⁷ mol/L', 'AgBr: s = √(5.0 × 10⁻¹³) = 7.1 × 10⁻⁷ mol/L'], ['Le K~ps~ d’une table donne la solubilité.', 'A K~sp~ from a table gives the solubility.']],
      question: { q: ['K~ps~ d’un sel MX vaut 1,0 × 10⁻¹⁰. Que vaut s?', 'K~sp~ of a salt MX is 1.0 × 10⁻¹⁰. What is s?'], choix: [['1,0 × 10⁻²⁰ mol/L', '1.0 × 10⁻²⁰ mol/L'], ['5,0 × 10⁻¹¹ mol/L', '5.0 × 10⁻¹¹ mol/L'], ['1,0 × 10⁻⁵ mol/L', '1.0 × 10⁻⁵ mol/L']], bon: 2, oui: ['Oui! La racine carrée de 10⁻¹⁰ est 10⁻⁵.', 'Yes! The square root of 10⁻¹⁰ is 10⁻⁵.'], non: [['Pas tout à fait. Tu as élevé au carré.', 'Not quite. You squared it.'], ['Pas tout à fait. On ne divise pas par 2.', 'Not quite. We do not divide by 2.'], 0] } },
    { id: 5, titre: ['Un sel qui donne trois ions', 'A salt that gives three ions'], tag: ['K~ps~ = 4s³', 'K~sp~ = 4s³'], phrases: [
      ['L’iodure de plomb, {pbi}PbI₂, donne un ion Pb²⁺ et {deux}deux ions I⁻.', 'Lead(II) iodide, {pbi}PbI₂, gives one Pb²⁺ ion and {deux}two I⁻ ions.'],
      ['Donc [Pb²⁺] vaut {s}s, mais [I⁻] vaut {ds}2s.', 'So [Pb²⁺] equals {s}s, but [I⁻] equals {ds}2s.'],
      ['Et [I⁻] est au carré. On obtient K~ps~ = {quatre}4s³.', 'And [I⁻] is squared. We get K~sp~ = {quatre}4s³.']
    ],
      ligne: [['K~ps~ = 4s³, donc s = 1,5 × 10⁻³ mol/L', 'K~sp~ = 4s³, so s = 1.5 × 10⁻³ mol/L'], ['Le 2 sert deux fois : dans 2s et en exposant.', 'The 2 is used twice: in 2s and as an exponent.']],
      question: { q: ['Pour CaF₂(s) ⇌ Ca²⁺ + 2 F⁻, s = 1,0 × 10⁻⁴ mol/L. Que vaut [F⁻]?', 'For CaF₂(s) ⇌ Ca²⁺ + 2 F⁻, s = 1.0 × 10⁻⁴ mol/L. What is [F⁻]?'], choix: [['1,0 × 10⁻⁴ mol/L', '1.0 × 10⁻⁴ mol/L'], ['2,0 × 10⁻⁴ mol/L', '2.0 × 10⁻⁴ mol/L'], ['1,0 × 10⁻⁸ mol/L', '1.0 × 10⁻⁸ mol/L']], bon: 1, oui: ['Oui! Deux F⁻ pour chaque CaF₂.', 'Yes! Two F⁻ for each CaF₂.'], non: [['Pas tout à fait. C’est [Ca²⁺].', 'Not quite. That is [Ca²⁺].'], 0, ['Pas tout à fait. L’exposant sert dans K~ps~, pas ici.', 'Not quite. The exponent is used in K~sp~, not here.']] } },
    { id: 6, titre: ['Comparer deux sels', 'Comparing two salts'], tag: ['attention au nombre d’ions', 'mind the number of ions'], phrases: [
      ['Le K~ps~ d’{agcl}AgCl est plus grand que celui d’{chrom}Ag₂CrO₄.', 'The K~sp~ of {agcl}AgCl is larger than that of {chrom}Ag₂CrO₄.'],
      ['Est-il plus soluble? On calcule les deux {sol}solubilités.', 'Is it more soluble? We calculate both {sol}solubilities.'],
      ['Surprise : c’est {chromate}Ag₂CrO₄, et sa solubilité est environ {dix}dix fois plus grande.', 'Surprise: it is {chromate}Ag₂CrO₄ that dissolves the most, about {dix}ten times more.'],
      ['On compare les K~ps~ {seulement}seulement si les sels donnent le même nombre d’ions.', 'We compare K~sp~ values {seulement}only if the salts give the same number of ions.']
    ],
      ligne: [['Même nombre d’ions : on compare K~ps~. Sinon : on calcule s.', 'Same number of ions: compare K~sp~. Otherwise: calculate s.'], ['On évite un piège classique.', 'We avoid a classic trap.']],
      predis: { avant: 2, vu: [2, 'chromate'], q: ['Lequel des deux sels est le plus soluble?', 'Which of the two salts is more soluble?'], choix: [['AgCl', 'AgCl'], ['Ag₂CrO₄', 'Ag₂CrO₄'], ['les deux autant', 'both equally']], bon: 1 },
      question: { q: ['AgCl : K~ps~ = 1,6 × 10⁻¹⁰. AgI : K~ps~ = 1,5 × 10⁻¹⁶. Lequel est le plus soluble?', 'AgCl: K~sp~ = 1.6 × 10⁻¹⁰. AgI: K~sp~ = 1.5 × 10⁻¹⁶. Which is more soluble?'], choix: [['AgCl', 'AgCl'], ['AgI', 'AgI'], ['on ne peut pas le savoir', 'we cannot know']], bon: 0, oui: ['Oui! Deux ions chacun : on compare directement.', 'Yes! Two ions each: we compare directly.'], non: [0, ['Pas tout à fait. Lequel des deux K~ps~ est le plus grand?', 'Not quite. Which K~sp~ is larger?'], ['Pas tout à fait. Les deux sels donnent deux ions.', 'Not quite. Both salts give two ions.']] } },
    { id: 7, titre: ['Chauffer, puis refroidir', 'Heating, then cooling'], tag: ['K~ps~ dépend de la température', 'K~sp~ depends on temperature'], phrases: [
      ['Quand on {chauffe}chauffe, la plupart des solides se dissolvent mieux.', 'When {chauffe}heated, most solids dissolve better.'],
      ['À 100 °C, l’eau dissout environ {cinq}cinq fois plus de PbI₂ qu’à 20 °C.', 'At 100 °C, water dissolves about {cinq}five times more PbI₂ than at 20 °C.'],
      ['On {refroidit}refroidit : le surplus forme des cristaux, une « {pluie}pluie d’or ».', 'We {refroidit}cool it: the excess forms crystals, a “golden {pluie}rain”.']
    ],
      ligne: [['K~ps~ change avec la température, comme toute constante.', 'K~sp~ changes with temperature, like any constant.'], ['Refroidir une solution saturée fait des cristaux.', 'Cooling a saturated solution makes crystals.']],
      question: { q: ['Pourquoi des cristaux se forment-ils quand on refroidit?', 'Why do crystals form on cooling?'], choix: [['l’eau s’évapore', 'the water evaporates'], ['les ions deviennent plus gros', 'the ions get bigger'], ['K~ps~ est plus petite à froid', 'K~sp~ is smaller when cold']], bon: 2, oui: ['Oui! Il y a trop d’ions pour cette température.', 'Yes! There are too many ions for that temperature.'], non: [['Pas tout à fait. Le volume d’eau ne change presque pas.', 'Not quite. The volume of water hardly changes.'], ['Pas tout à fait. Les ions restent les mêmes.', 'Not quite. The ions stay the same.'], 0] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['Dans une solution saturée, le solide et ses ions sont en {eq}équilibre.', 'In a saturated solution, the solid and its ions are in {eq}equilibrium.'],
      ['Pour deux ions, K~ps~ = {carre}s². Pour trois ions, K~ps~ = {cube}4s³.', 'For two ions, K~sp~ = {carre}s². For three ions, K~sp~ = {cube}4s³.'],
      ['Le {solide}solide ne figure jamais dans l’expression.', 'The {solide}solid never appears in the expression.']
    ] }
  ],
  buts: [
    ['décrire une solution saturée comme un équilibre dynamique', 'describe a saturated solution as a dynamic equilibrium', 1],
    ['écrire l’expression de K~ps~', 'write a K~sp~ expression', 2],
    ['calculer K~ps~ à partir de la solubilité', 'calculate K~sp~ from solubility', 3],
    ['calculer la solubilité à partir de K~ps~', 'calculate solubility from K~sp~', 5],
    ['comparer la solubilité de deux sels', 'compare the solubility of two salts', 6]
  ],
  comprendre: [
    { id: 'types', titre: ['Quelle formule pour quel sel?', 'Which formula for which salt?'], html: [
      '<div class="defile"><table><thead><tr><th>Sel</th><th>Ions</th><th>K~ps~</th><th>s</th></tr></thead><tbody><tr><th>AgCl, CaCO₃, BaSO₄</th><td>1 et 1</td><td>s²</td><td>√K~ps~</td></tr><tr><th>PbI₂, CaF₂, Ag₂CrO₄</th><td>1 et 2</td><td>4s³</td><td>∛(K~ps~ ÷ 4)</td></tr><tr><th>Fe(OH)₃</th><td>1 et 3</td><td>27s⁴</td><td>⁴√(K~ps~ ÷ 27)</td></tr></tbody></table></div><p>Ne les apprends pas par cœur : écris l’équation, remplace chaque concentration par s, 2s ou 3s, et la formule apparaît.</p>',
      '<div class="defile"><table><thead><tr><th>Salt</th><th>Ions</th><th>K~sp~</th><th>s</th></tr></thead><tbody><tr><th>AgCl, CaCO₃, BaSO₄</th><td>1 and 1</td><td>s²</td><td>√K~sp~</td></tr><tr><th>PbI₂, CaF₂, Ag₂CrO₄</th><td>1 and 2</td><td>4s³</td><td>∛(K~sp~ ÷ 4)</td></tr><tr><th>Fe(OH)₃</th><td>1 and 3</td><td>27s⁴</td><td>⁴√(K~sp~ ÷ 27)</td></tr></tbody></table></div><p>Do not memorize them: write the equation, replace each concentration with s, 2s or 3s, and the formula appears.</p>'] },
    { id: 'unites', titre: ['En grammes ou en moles?', 'In grams or in moles?'], html: [
      '<p>Une étiquette donne souvent la solubilité en grammes par litre. Avant de calculer K~ps~, divise par la masse molaire. Pour PbI₂ à 20 °C : 0,76 g/L ÷ 461 g/mol = 1,6 × 10⁻³ mol/L.</p>',
      '<p>A label often gives solubility in grams per litre. Before calculating K~sp~, divide by the molar mass. For PbI₂ at 20 °C: 0.76 g/L ÷ 461 g/mol = 1.6 × 10⁻³ mol/L.</p>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Mettre le solide au dénominateur.</b> K~ps~ est un simple produit.</li><li><b>Oublier un des deux 2.</b> Pour PbI₂, [I⁻] = 2s, puis on élève au carré : (2s)² = 4s².</li><li><b>Confondre s et K~ps~.</b> La solubilité est une concentration. K~ps~ est une constante.</li></ul>',
      '<ul><li><b>Putting the solid in the denominator.</b> K~sp~ is simply a product.</li><li><b>Forgetting one of the two 2s.</b> For PbI₂, [I⁻] = 2s, then we square it: (2s)² = 4s².</li><li><b>Mixing up s and K~sp~.</b> Solubility is a concentration. K~sp~ is a constant.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'sature', titre: ['Sature la solution', 'Saturate the solution'], texte: ['Ajoute du solide dans un litre d’eau. À partir de quand reste-t-il au fond?', 'Add solid to one litre of water. When does it start to stay at the bottom?'] },
    { type: 'perso', id: 'cherche', titre: ['Trouve s', 'Find s'], texte: ['Règle s pour que le produit des ions soit égal à K~ps~.', 'Set s so that the product of the ions equals K~sp~.'] },
    { type: 'trier', titre: ['s² ou 4s³?', 's² or 4s³?'], texte: ['Compte les ions que donne chaque sel.', 'Count the ions each salt gives.'], boites: [['K~ps~ = s²', 'K~sp~ = s²'], ['K~ps~ = 4s³', 'K~sp~ = 4s³']], items: [
      [['CaCO₃', 'CaCO₃'], 0, ['Ca²⁺ et CO₃²⁻ : deux ions.', 'Ca²⁺ and CO₃²⁻: two ions.']],
      [['Mg(OH)₂', 'Mg(OH)₂'], 1, ['Mg²⁺ et 2 OH⁻ : trois ions.', 'Mg²⁺ and 2 OH⁻: three ions.']],
      [['BaSO₄', 'BaSO₄'], 0, ['Ba²⁺ et SO₄²⁻ : deux ions.', 'Ba²⁺ and SO₄²⁻: two ions.']],
      [['Ag₂CrO₄', 'Ag₂CrO₄'], 1, ['2 Ag⁺ et CrO₄²⁻ : trois ions.', '2 Ag⁺ and CrO₄²⁻: three ions.']],
      [['AgI', 'AgI'], 0, ['Ag⁺ et I⁻ : deux ions.', 'Ag⁺ and I⁻: two ions.']],
      [['CaF₂', 'CaF₂'], 1, ['Ca²⁺ et 2 F⁻ : trois ions.', 'Ca²⁺ and 2 F⁻: three ions.']]] },
    { type: 'calcul', titre: ['Tes calculs', 'Your calculations'], items: [
      { q: ['K~ps~ de CaCO₃ = 8,7 × 10⁻⁹. Calcule s, en 10⁻⁵ mol/L.', 'K~sp~ of CaCO₃ = 8.7 × 10⁻⁹. Calculate s, in 10⁻⁵ mol/L.'], rep: 9.33, tol: .01, unite: ['× 10⁻⁵ mol/L', '× 10⁻⁵ mol/L'], explique: ['s = √(8,7 × 10⁻⁹) = 9,3 × 10⁻⁵ mol/L.', 's = √(8.7 × 10⁻⁹) = 9.3 × 10⁻⁵ mol/L.'] },
      { q: ['Dans une solution saturée de CaF₂, [Ca²⁺] = 2,15 × 10⁻⁴ mol/L. Calcule K~ps~, en 10⁻¹¹.', 'In a saturated CaF₂ solution, [Ca²⁺] = 2.15 × 10⁻⁴ mol/L. Calculate K~sp~, in 10⁻¹¹.'], rep: 3.98, tol: .02, unite: ['× 10⁻¹¹', '× 10⁻¹¹'], explique: ['[F⁻] = 4,30 × 10⁻⁴. K~ps~ = 2,15 × 10⁻⁴ × (4,30 × 10⁻⁴)² = 3,98 × 10⁻¹¹.', '[F⁻] = 4.30 × 10⁻⁴. K~sp~ = 2.15 × 10⁻⁴ × (4.30 × 10⁻⁴)² = 3.98 × 10⁻¹¹.'] },
      { q: ['K~ps~ de Ca(OH)₂ = 1,3 × 10⁻⁶. Calcule s, en 10⁻³ mol/L.', 'K~sp~ of Ca(OH)₂ = 1.3 × 10⁻⁶. Calculate s, in 10⁻³ mol/L.'], rep: 6.88, tol: .01, unite: ['× 10⁻³ mol/L', '× 10⁻³ mol/L'], explique: ['4s³ = 1,3 × 10⁻⁶, donc s = ∛(3,25 × 10⁻⁷) = 6,9 × 10⁻³ mol/L.', '4s³ = 1.3 × 10⁻⁶, so s = ∛(3.25 × 10⁻⁷) = 6.9 × 10⁻³ mol/L.'] }] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['Dans une solution saturée, plus rien ne se dissout.', 'In a saturated solution, nothing dissolves anymore.'], false, ['Des ions partent encore, mais autant reviennent.', 'Ions still leave, but just as many return.']],
      [['Doubler la quantité de solide double [Ag⁺].', 'Doubling the amount of solid doubles [Ag⁺].'], false, ['La concentration reste la même tant qu’il reste du solide.', 'The concentration stays the same as long as solid is left.']],
      [['K~ps~ dépend de la température.', 'K~sp~ depends on temperature.'], true, ['Comme toutes les constantes d’équilibre.', 'Like all equilibrium constants.']]] }
  ],
  quiz: [
    { q: ['Que contient une solution saturée d’AgCl avec du solide au fond?', 'What does a saturated AgCl solution with solid at the bottom contain?'], choix: [['des molécules AgCl dissoutes seulement', 'only dissolved AgCl molecules'], ['aucun ion', 'no ions'], ['des ions Ag⁺ et Cl⁻ en équilibre avec le solide', 'Ag⁺ and Cl⁻ ions in equilibrium with the solid']], bon: 2, oui: ['Oui. L’échange continue.', 'Yes. The exchange goes on.'], non: ['Des ions Ag⁺ et Cl⁻ en équilibre avec le solide.', 'Ag⁺ and Cl⁻ ions in equilibrium with the solid.'], voir: 1 },
    { q: ['Pourquoi le solide n’est-il pas dans K~ps~?', 'Why isn’t the solid in K~sp~?'], choix: [['sa concentration est constante', 'its concentration is constant'], ['il ne participe pas à la réaction', 'it does not take part in the reaction'], ['il est trop lourd', 'it is too heavy']], bon: 0, oui: ['Oui. Comme pour K~c~.', 'Yes. As for K~c~.'], non: ['Sa concentration est constante.', 'Its concentration is constant.'], voir: 2 },
    { q: ['Quelle est l’expression de K~ps~ d’Ag₂CrO₄?', 'What is the K~sp~ expression for Ag₂CrO₄?'], choix: [['[Ag⁺][CrO₄²⁻]', '[Ag⁺][CrO₄²⁻]'], ['[Ag⁺]²[CrO₄²⁻]', '[Ag⁺]²[CrO₄²⁻]'], ['2[Ag⁺][CrO₄²⁻]', '2[Ag⁺][CrO₄²⁻]']], bon: 1, oui: ['Oui. Le coefficient devient un exposant.', 'Yes. The coefficient becomes an exponent.'], non: ['[Ag⁺]²[CrO₄²⁻]', '[Ag⁺]²[CrO₄²⁻]'], voir: 2 },
    { q: ['Un sel MX a s = 1,0 × 10⁻³ mol/L. Que vaut K~ps~?', 'A salt MX has s = 1.0 × 10⁻³ mol/L. What is K~sp~?'], choix: [['1,0 × 10⁻⁶', '1.0 × 10⁻⁶'], ['2,0 × 10⁻³', '2.0 × 10⁻³'], ['3,2 × 10⁻²', '3.2 × 10⁻²']], bon: 0, oui: ['Oui. K~ps~ = s².', 'Yes. K~sp~ = s².'], non: ['K~ps~ = s² = 1,0 × 10⁻⁶.', 'K~sp~ = s² = 1.0 × 10⁻⁶.'], voir: 3 },
    { q: ['Pour PbI₂, à quoi [I⁻] est-elle égale?', 'For PbI₂, what is [I⁻] equal to?'], choix: [['s', 's'], ['s²', 's²'], ['2s', '2s']], bon: 2, oui: ['Oui. Deux I⁻ pour chaque PbI₂.', 'Yes. Two I⁻ for each PbI₂.'], non: ['2s : deux I⁻ pour chaque PbI₂.', '2s: two I⁻ for each PbI₂.'], voir: 5 },
    { q: ['Quand peut-on comparer directement deux K~ps~?', 'When can we compare two K~sp~ values directly?'], choix: [['toujours', 'always'], ['quand les sels donnent le même nombre d’ions', 'when the salts give the same number of ions'], ['jamais', 'never']], bon: 1, oui: ['Oui. Sinon, on calcule s.', 'Yes. Otherwise, we calculate s.'], non: ['Quand les sels donnent le même nombre d’ions.', 'When the salts give the same number of ions.'], voir: 6 },
    { q: ['On ajoute du solide dans une solution déjà saturée. Que fait [Ag⁺]?', 'Solid is added to a solution that is already saturated. What does [Ag⁺] do?'], choix: [['elle ne change pas', 'it does not change'], ['elle augmente', 'it increases'], ['elle diminue', 'it decreases']], bon: 0, oui: ['Oui. Le solide de plus reste au fond.', 'Yes. The extra solid stays at the bottom.'], non: ['Elle ne change pas.', 'It does not change.'], voir: 2 },
    { q: ['On refroidit une solution saturée et chaude de PbI₂. Que se passe-t-il?', 'A hot, saturated PbI₂ solution is cooled. What happens?'], choix: [['rien', 'nothing'], ['plus de solide se dissout', 'more solid dissolves'], ['des cristaux se forment', 'crystals form']], bon: 2, oui: ['Oui. K~ps~ est plus petite à froid.', 'Yes. K~sp~ is smaller when cold.'], non: ['Des cristaux se forment.', 'Crystals form.'], voir: 7 }
  ],
  loin: [
    { id: 'dure', titre: ['L’eau dure et l’adoucisseur', 'Hard water and the softener'], html: [
      '<p>Une eau « dure » contient beaucoup d’ions Ca²⁺ et Mg²⁺. Dans un chauffe-eau ou une bouilloire, ils finissent en tartre, surtout du CaCO₃, qui se dépose et réduit la durée de l’appareil. Un adoucisseur fait passer l’eau sur une résine couverte d’ions Na⁺. La résine retient Ca²⁺ et Mg²⁺ et relâche des Na⁺. Quand elle est pleine, on la rince avec de l’eau très salée : l’équilibre repart dans l’autre sens et la résine retrouve ses Na⁺.</p>',
      '<p>“Hard” water contains many Ca²⁺ and Mg²⁺ ions. In a water heater or a kettle, they end up as scale, mostly CaCO₃, which builds up and shortens the life of the appliance. A softener passes the water over a resin covered with Na⁺ ions. The resin holds on to Ca²⁺ and Mg²⁺ and releases Na⁺. When it is full, it is rinsed with very salty water: the equilibrium goes the other way and the resin gets its Na⁺ back.</p>'] },
    { id: 'grottes', titre: ['Des pierres qui poussent goutte à goutte', 'Stones that grow drop by drop'], html: [
      '<p>L’eau de pluie prend du CO₂ dans le sol et devient un peu acide. En traversant le calcaire, elle en dissout un peu : CaCO₃ + CO₂ + H₂O ⇌ Ca²⁺ + 2 HCO₃⁻. Quand une goutte arrive au plafond d’une grotte, le CO₂ s’échappe dans l’air. Un réactif s’en va, l’équilibre revient vers la gauche et un peu de CaCO₃ se dépose. Goutte après goutte, une stalactite se forme.</p>',
      '<p>Rainwater picks up CO₂ in the soil and becomes slightly acidic. As it goes through limestone, it dissolves a little of it: CaCO₃ + CO₂ + H₂O ⇌ Ca²⁺ + 2 HCO₃⁻. When a drop reaches the ceiling of a cave, the CO₂ escapes into the air. A reactant leaves, the equilibrium goes back to the left, and a little CaCO₃ is deposited. Drop after drop, a stalactite forms.</p>'] }
  ],
  sources: [
    ['OpenStax, Chemistry 2e, 15.1 Precipitation and Dissolution', 'https://openstax.org/books/chemistry-2e/pages/15-1-precipitation-and-dissolution'],
    ['OpenStax, Chemistry 2e, Appendix J, Solubility Products', 'https://openstax.org/books/chemistry-2e/pages/j-solubility-products'],
    ['Lead(II) iodide, Wikipedia (solubilité selon la température)', 'https://en.wikipedia.org/wiki/Lead(II)_iodide'],
    ['Royal Society of Chemistry, Golden rain', 'https://edu.rsc.org/exhibition-chemistry/golden-rain/2000048.article'],
    ['Penn State Extension, Water Softening', 'https://extension.psu.edu/water-softening'],
    ['National Park Service, How Stalactites and Stalagmites Form', 'https://www.nps.gov/ozar/learn/education/speleothems.htm']
  ],
  dire: { fr: { 'IVÉ': 'i-vé-hé', 'mol/L': 'mole par litre', 'AgCl': 'a-gé-cé-elle', 'd’AgCl': 'd’a-gé-cé-elle', '4s³': 'quatre esse au cube', '(2s)²': 'deux esse au carré', 's²': 'esse au carré', '2s': 'deux esse' }, en: { 'Lead(II)': 'led two', 'Lead(II': 'led two', 's)²': 's, squared', '4s³': 'four s cubed', '(2s)²': 'two s squared', 's²': 's squared', '[I⁻]': 'I minus', 'I⁻': 'I minus', '[Pb²⁺]': 'P B two plus', 'Pb²⁺': 'P B two plus', 'Ag₂CrO₄': 'silver chromate' } }
};
