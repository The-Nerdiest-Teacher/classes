const LECON = {
  volet: 'E', rang: 40, outils: 'equilibre',
  titre: ['Le tableau IVÉ', 'The ICE table'], court: ['Tableau IVÉ', 'ICE table'],
  intro: ['On connaît le départ et K~c~. Trois lignes et une inconnue donnent les concentrations à l’équilibre.', 'We know the start and K~c~. Three rows and one unknown give the equilibrium concentrations.'],
  codes: 'E2.3',
  vignette: [3, 1, 'hi'],
  couleurs: { p: '#8a3fc4', r: '#1f55e0' },
  blocs: [
    [['Remplir le tableau', 'Filling in the table'], '#cfe0ff', [1, 2, 3]],
    [['Trouver x', 'Finding x'], '#ffd9b8', [4]],
    [['Les autres cas', 'The other cases'], '#c9efd9', [5, 6, 7]]
  ],
  scenes: [
    { id: 0, titre: ['Le tableau IVÉ', 'The ICE table'], phrases: [
      ['On sait ce qu’on met dans le {ballon}ballon. On connaît aussi {k}K~c~.', 'We know what we put in the {ballon}flask. We also know {k}K~c~.'],
      ['Mais que restera-t-il à l’{eq}équilibre?', 'But what will be left at {eq}equilibrium?'],
      ['Un tableau de trois {lignes}lignes permet de le calculer.', 'A table with three {lignes}rows lets us calculate it.']
    ] },
    { id: 1, titre: ['I : le départ', 'I: the start'], tag: ['initiale', 'initial'], phrases: [
      ['À 425 °C, on met 0,100 mol/L de [r:{h2}H₂] et autant de [r:{i2}I₂] dans un ballon.', 'At 425 °C, we put 0.100 mol/L of [r:{h2}H₂] and the same of [r:{i2}I₂] in a flask.'],
      ['Dans le tableau, chaque {col}substance a sa colonne.', 'In the table, each {col}substance has its column.'],
      ['La première ligne donne la concentration [w:{init}initiale]. Il n’y a pas encore de [p:{hi}HI].', 'The first row gives the [w:{init}initial] concentration. There is no [p:{hi}HI] yet.']
    ],
      ligne: [['On écrit les concentrations du départ, en mol/L.', 'We write the starting concentrations, in mol/L.'], ['On part de ce qu’on a vraiment mis dans le ballon.', 'We start from what we really put in the flask.']],
      question: { q: ['On met 0,60 mol de H₂ dans un ballon de 3,0 L. Qu’écrit-on dans la ligne I?', 'We put 0.60 mol of H₂ in a 3.0 L flask. What do we write in row I?'], choix: [['0,60', '0.60'], ['1,8', '1.8'], ['0,20', '0.20']], bon: 2, oui: ['Oui! 0,60 ÷ 3,0 = 0,20 mol/L.', 'Yes! 0.60 ÷ 3.0 = 0.20 mol/L.'], non: [['Pas tout à fait. Ce sont des moles. Il faut des mol/L.', 'Not quite. Those are moles. We need mol/L.'], ['Pas tout à fait. On divise par le volume, on ne multiplie pas.', 'Not quite. We divide by the volume, we do not multiply.'], 0] } },
    { id: 2, titre: ['V : la variation', 'C: the change'], tag: ['variation', 'change'], phrases: [
      ['La deuxième ligne est la [w:{var}variation]. On ne la connaît pas : appelons-la {x}x.', 'The second row is the [w:{var}change]. We do not know it: let’s call it {x}x.'],
      ['Une molécule de H₂ réagit avec {une}une de I₂ et donne {deux}deux HI.', 'One H₂ molecule reacts with {une}one I₂ and gives {deux}two HI.'],
      ['On écrit donc {moins}−x, −x et {plus}+2x, comme les coefficients de l’équation.', 'So we write {moins}−x, −x and {plus}+2x, just like the coefficients of the equation.']
    ],
      ligne: [['Ce qui disparaît a un signe −, ce qui se forme a un signe +.', 'What disappears gets a − sign, what forms gets a + sign.'], ['Une seule inconnue suffit pour toutes les colonnes.', 'A single unknown is enough for every column.']],
      predis: { avant: 2, vu: [2, 'plus'], q: ['H₂ et I₂ perdent x chacun. Qu’arrive-t-il à HI?', 'H₂ and I₂ lose x each. What happens to HI?'], choix: [['il gagne 2x', 'it gains 2x'], ['il gagne x', 'it gains x'], ['il perd 2x', 'it loses 2x']], bon: 0 },
      question: { q: ['Pour N₂ + 3 H₂ ⇌ 2 NH₃, qu’écrit-on sous H₂?', 'For N₂ + 3 H₂ ⇌ 2 NH₃, what do we write under H₂?'], choix: [['−x', '−x'], ['−3x', '−3x'], ['+3x', '+3x']], bon: 1, oui: ['Oui! Trois H₂ disparaissent pour chaque N₂.', 'Yes! Three H₂ disappear for each N₂.'], non: [['Pas tout à fait. Regarde le coefficient de H₂.', 'Not quite. Look at the coefficient of H₂.'], 0, ['Pas tout à fait. H₂ est un réactif. Que fait-il?', 'Not quite. H₂ is a reactant. What does it do?']] } },
    { id: 3, titre: ['É : l’équilibre', 'E: equilibrium'], tag: ['équilibre', 'equilibrium'], phrases: [
      ['La troisième ligne est l’[w:{eq}équilibre]. On {add}additionne les deux premières.', 'The third row is [w:{eq}equilibrium]. We {add}add up the first two.'],
      ['Il reste {reste}0,100 − x de chaque réactif, et il y a {hi}2x de [p:HI].', '{reste}0.100 − x of each reactant is left, and there is {hi}2x of [p:HI].']
    ],
      ligne: [['Équilibre = initiale + variation.', 'Equilibrium = initial + change.'], ['Cette ligne ira dans l’expression de K~c~.', 'This row goes into the K~c~ expression.']],
      question: { q: ['Si 0,050 mol/L de HI était déjà là au départ, qu’écrirait-on sous HI, à la ligne É?', 'If 0.050 mol/L of HI were already there at the start, what would we write under HI in row E?'], choix: [['2x', '2x'], ['0,050 − 2x', '0.050 − 2x'], ['0,050 + 2x', '0.050 + 2x']], bon: 2, oui: ['Oui! On additionne ce qu’il y avait et ce qui se forme.', 'Yes! We add what was there and what forms.'], non: [['Pas tout à fait. N’oublie pas ce qu’il y avait au départ.', 'Not quite. Do not forget what was there at the start.'], ['Pas tout à fait. Ici, HI se forme.', 'Not quite. Here, HI forms.'], 0] } },
    { id: 4, titre: ['Trouver x avec K~c~', 'Finding x with K~c~'], tag: ['on trouve x', 'finding x'], phrases: [
      ['On met la dernière ligne dans l’{expr}expression de K~c~, qui vaut 54.', 'We put the last row into the K~c~ {expr}expression, which equals 54.'],
      ['En haut et en bas, tout est au carré : on prend la {racine}racine carrée des deux côtés.', 'Top and bottom are both squared: we take the {racine}square root of both sides.'],
      ['Puis on isole x, et on trouve {val}0,0786.', 'Then we isolate x, and we find {val}0.0786.'],
      ['On {remplace}remplace x dans le tableau. Voilà les concentrations à l’équilibre.', 'We {remplace}replace x in the table. There are the equilibrium concentrations.']
    ],
      ligne: [['K~c~ transforme la ligne É en une équation.', 'K~c~ turns row E into an equation.'], ['Une fois x trouvé, tout le tableau est connu.', 'Once x is found, the whole table is known.']],
      question: { q: ['Comment vérifier que x = 0,0786 est juste?', 'How can we check that x = 0.0786 is right?'], choix: [['calculer 0,157² ÷ 0,0214² et trouver 54', 'work out 0.157² ÷ 0.0214² and find 54'], ['additionner les trois concentrations', 'add up the three concentrations'], ['vérifier que x est plus petit que 1', 'check that x is smaller than 1']], bon: 0, oui: ['Oui! Si on retrouve K~c~, la réponse est bonne.', 'Yes! If we get K~c~ back, the answer is right.'], non: [0, ['Pas tout à fait. Que doivent donner ces nombres une fois dans la fraction?', 'Not quite. What should these numbers give once in the fraction?'], ['Pas tout à fait. x doit surtout redonner K~c~.', 'Not quite. Above all, x must give K~c~ back.']] } },
    { id: 5, titre: ['Partir d’un mélange', 'Starting from a mixture'], tag: ['Q d’abord', 'Q first'], phrases: [
      ['Et si le ballon contient déjà beaucoup de [p:{hi}HI]? On calcule d’abord {q}Q : 100.', 'What if the flask already holds a lot of [p:{hi}HI]? We first work out {q}Q: 100.'],
      ['C’est plus que 54. La réaction ira vers la {gauche}gauche.', 'That is more than 54. The reaction will go to the {gauche}left.'],
      ['Les signes {changent}changent : +x pour les réactifs, −2x pour HI.', 'The signs {changent}change: +x for the reactants, −2x for HI.'],
      ['Le reste du calcul est pareil. On trouve x = {x}0,028.', 'The rest of the calculation is the same. We find x = {x}0.028.']
    ],
      ligne: [['Q donne le sens, et le sens donne les signes.', 'Q gives the direction, and the direction gives the signs.'], ['On évite une réponse impossible.', 'We avoid an impossible answer.']],
      question: { q: ['On met seulement du NO₂ dans un ballon. N₂O₄ ⇌ 2 NO₂. Quelle est la ligne V?', 'We put only NO₂ in a flask. N₂O₄ ⇌ 2 NO₂. What is row C?'], choix: [['−x et +2x', '−x and +2x'], ['+x et −2x', '+x and −2x'], ['+x et −x', '+x and −x']], bon: 1, oui: ['Oui! Sans N₂O₄, la réaction ne peut aller que vers la gauche.', 'Yes! Without N₂O₄, the reaction can only go to the left.'], non: [['Pas tout à fait. Il n’y a pas de N₂O₄ à enlever.', 'Not quite. There is no N₂O₄ to take away.'], 0, ['Pas tout à fait. Regarde le coefficient de NO₂.', 'Not quite. Look at the coefficient of NO₂.']] } },
    { id: 6, titre: ['Quand ce n’est pas un carré', 'When it is not a square'], tag: ['second degré', 'quadratic'], phrases: [
      ['Pour PCl₅, à partir de 1,00 mol/L, l’{expr}expression n’est pas un carré parfait.', 'For PCl₅, starting from 1.00 mol/L, the {expr}expression is not a perfect square.'],
      ['On obtient une équation du [w:{second}second degré], et elle a {deux}deux réponses.', 'We get a [w:{second}quadratic equation], and it has {deux}two answers.'],
      ['L’une donne une concentration {neg}négative : impossible. On garde {x}0,135 mol/L.', 'One gives a {neg}negative concentration: impossible. We keep {x}0.135 mol/L.']
    ],
      ligne: [['On utilise la formule quadratique, puis on garde la réponse possible.', 'We use the quadratic formula, then keep the possible answer.'], ['La chimie choisit entre les deux réponses.', 'Chemistry chooses between the two answers.']],
      question: { q: ['On part de 0,20 mol/L de réactif, avec 0,20 − x à l’équilibre. Les réponses sont 0,15 et 0,34. Laquelle garder?', 'We start with 0.20 mol/L of reactant, with 0.20 − x at equilibrium. The answers are 0.15 and 0.34. Which one do we keep?'], choix: [['0,34', '0.34'], ['les deux', 'both'], ['0,15', '0.15']], bon: 2, oui: ['Oui! Avec 0,34, il resterait −0,14 mol/L de réactif.', 'Yes! With 0.34, −0.14 mol/L of reactant would be left.'], non: [['Pas tout à fait. Calcule 0,20 − 0,34.', 'Not quite. Work out 0.20 − 0.34.'], ['Pas tout à fait. Une seule est possible dans un vrai ballon.', 'Not quite. Only one is possible in a real flask.'], 0] } },
    { id: 7, titre: ['Quand x est minuscule', 'When x is tiny'], tag: ['approximation', 'approximation'], phrases: [
      ['Voici un acide très faible, HCN. Sa constante est {k}minuscule, et x aussi.', 'Here is a very weak acid, HCN. Its constant is {k}tiny, and so is x.'],
      ['Enlever x à 0,15 ne change {rien}presque rien. On écrit donc {approx}0,15 tout court.', 'Taking x away from 0.15 changes {rien}almost nothing. So we just write {approx}0.15.'],
      ['Le calcul devient plus {court}court, et x vaut {val}8,6 × 10⁻⁶ mol/L.', 'The calculation gets {court}shorter, and x is {val}8.6 × 10⁻⁶ mol/L.'],
      ['À la fin, on {verifie}vérifie que x reste sous {cinq}5 % de la concentration de départ.', 'At the end, we {verifie}check that x stays under {cinq}5% of the starting concentration.']
    ],
      ligne: [['Si K est très petite, 0,15 − x ≈ 0,15.', 'If K is very small, 0.15 − x ≈ 0.15.'], ['On évite l’équation du second degré.', 'We avoid the quadratic equation.']],
      question: { q: ['On part de 0,10 mol/L et on trouve x = 0,020. L’approximation était-elle permise?', 'We start from 0.10 mol/L and find x = 0.020. Was the approximation allowed?'], choix: [['oui, 0,020 est petit', 'yes, 0.020 is small'], ['non, c’est 20 %', 'no, that is 20%'], ['oui, x est positif', 'yes, x is positive']], bon: 1, oui: ['Oui! Il faut refaire le calcul avec 0,10 − x.', 'Yes! The calculation must be done again with 0.10 − x.'], non: [['Pas tout à fait. Petit par rapport à quoi? Calcule 0,020 ÷ 0,10.', 'Not quite. Small compared to what? Work out 0.020 ÷ 0.10.'], 0, ['Pas tout à fait. Compare x à la concentration de départ.', 'Not quite. Compare x to the starting concentration.']] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['{i}Initiale, {v}variation, {e}équilibre : trois lignes et une inconnue.', '{i}Initial, {v}change, {e}equilibrium: three rows and one unknown.'],
      ['On met la dernière ligne dans {k}K~c~, on trouve x, puis on {verifie}vérifie.', 'We put the last row into {k}K~c~, we find x, then we {verifie}check.']
    ] }
  ],
  buts: [
    ['remplir les trois lignes d’un tableau IVÉ', 'fill in the three rows of an ICE table', 3],
    ['écrire la variation avec les coefficients et les bons signes', 'write the change with the coefficients and the right signs', 2],
    ['trouver x et les concentrations à l’équilibre', 'find x and the equilibrium concentrations', 4],
    ['choisir la bonne réponse d’une équation du second degré', 'choose the right answer of a quadratic equation', 6],
    ['utiliser et vérifier la règle du 5 %', 'use and check the 5% rule', 7]
  ],
  comprendre: [
    { id: 'quadratique', titre: ['Le calcul complet pour PCl₅', 'The full calculation for PCl₅'], html: [
      '<p>PCl₅ ⇌ PCl₃ + Cl₂, avec K~c~ = 0,0211 et 1,00 mol/L de PCl₅ au départ.</p><ol><li>x² ÷ (1,00 − x) = 0,0211</li><li>x² + 0,0211 x − 0,0211 = 0</li><li>La formule quadratique, x = (−b ± √(b² − 4ac)) ÷ 2a, donne 0,135 ou −0,156.</li><li>x est ici une quantité formée : elle ne peut pas être négative. On garde 0,135.</li><li>[PCl₅] = 0,87 mol/L et [PCl₃] = [Cl₂] = 0,135 mol/L.</li><li>On vérifie : 0,135² ÷ 0,865 = 0,0211.</li></ol>',
      '<p>PCl₅ ⇌ PCl₃ + Cl₂, with K~c~ = 0.0211 and 1.00 mol/L of PCl₅ at the start.</p><ol><li>x² ÷ (1.00 − x) = 0.0211</li><li>x² + 0.0211 x − 0.0211 = 0</li><li>The quadratic formula, x = (−b ± √(b² − 4ac)) ÷ 2a, gives 0.135 or −0.156.</li><li>Here, x is an amount that forms: it cannot be negative. We keep 0.135.</li><li>[PCl₅] = 0.87 mol/L and [PCl₃] = [Cl₂] = 0.135 mol/L.</li><li>We check: 0.135² ÷ 0.865 = 0.0211.</li></ol>'] },
    { id: 'choisir', titre: ['Quelle méthode choisir?', 'Which method to choose?'], html: [
      '<div class="defile"><table><thead><tr><th>Ce que tu vois</th><th>Ce que tu fais</th></tr></thead><tbody><tr><td>tout est au carré, en haut et en bas</td><td>la racine carrée des deux côtés</td></tr><tr><td>concentration de départ ÷ K plus grande que 400</td><td>l’approximation, puis la vérification du 5 %</td></tr><tr><td>rien de cela</td><td>la formule quadratique</td></tr></tbody></table></div>',
      '<div class="defile"><table><thead><tr><th>What you see</th><th>What you do</th></tr></thead><tbody><tr><td>everything is squared, top and bottom</td><td>the square root of both sides</td></tr><tr><td>starting concentration ÷ K larger than 400</td><td>the approximation, then the 5% check</td></tr><tr><td>none of these</td><td>the quadratic formula</td></tr></tbody></table></div>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Oublier le coefficient dans la variation.</b> Pour 2 HI, c’est 2x, pas x.</li><li><b>Mettre au carré seulement le x.</b> (2x)² = 4x², pas 2x².</li><li><b>S’arrêter à x.</b> La question demande souvent une concentration, comme 2x ou 0,100 − x.</li><li><b>Mettre des moles dans le tableau.</b> Il faut des mol/L.</li></ul>',
      '<ul><li><b>Forgetting the coefficient in the change.</b> For 2 HI, it is 2x, not x.</li><li><b>Squaring only the x.</b> (2x)² = 4x², not 2x².</li><li><b>Stopping at x.</b> The question often asks for a concentration, such as 2x or 0.100 − x.</li><li><b>Putting moles in the table.</b> We need mol/L.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'glisse', titre: ['Cherche x', 'Look for x'], texte: ['Déplace x jusqu’à ce que la fraction soit égale à K~c~. Le tableau et les barres suivent.', 'Move x until the fraction equals K~c~. The table and the bars follow.'] },
    { type: 'perso', id: 'variation', titre: ['Écris la ligne V', 'Write row C'], texte: ['Regarde l’équation et ce qu’il y a au départ. Choisis le signe et le nombre de x pour chaque substance.', 'Look at the equation and at what is there at the start. Choose the sign and the number of x for each substance.'] },
    { type: 'ordre', titre: ['Remets la méthode en ordre', 'Put the method in order'], items: [
      ['Écrire l’équation équilibrée', 'Write the balanced equation'],
      ['Changer les moles en mol/L', 'Change moles into mol/L'],
      ['Remplir la ligne I', 'Fill in row I'],
      ['Trouver le sens, puis remplir la ligne V avec x', 'Find the direction, then fill in row C with x'],
      ['Additionner pour obtenir la ligne É', 'Add up to get row E'],
      ['Mettre la ligne É dans K~c~ et trouver x', 'Put row E into K~c~ and find x'],
      ['Calculer les concentrations et vérifier', 'Calculate the concentrations and check']] },
    { type: 'calcul', titre: ['À toi de calculer', 'Your turn to calculate'], items: [
      { q: ['A + B ⇌ 2 C, K~c~ = 4,0. On part de 0,20 mol/L de A et de B. Que vaut [C] à l’équilibre, en mol/L?', 'A + B ⇌ 2 C, K~c~ = 4.0. We start with 0.20 mol/L of A and of B. What is [C] at equilibrium, in mol/L?'], rep: .20, tol: .03, unite: ['mol/L', 'mol/L'], explique: ['(2x)² ÷ (0,20 − x)² = 4,0. La racine donne 2x ÷ (0,20 − x) = 2,0, donc x = 0,10 et [C] = 2x = 0,20.', '(2x)² ÷ (0.20 − x)² = 4.0. The square root gives 2x ÷ (0.20 − x) = 2.0, so x = 0.10 and [C] = 2x = 0.20.'] },
      { q: ['CO + H₂O ⇌ CO₂ + H₂, K~c~ = 0,64 à 800 °C. On part de 1,0 mol/L de CO et de H₂O. Que vaut [CO₂] à l’équilibre, en mol/L?', 'CO + H₂O ⇌ CO₂ + H₂, K~c~ = 0.64 at 800 °C. We start with 1.0 mol/L of CO and of H₂O. What is [CO₂] at equilibrium, in mol/L?'], rep: .444, tol: .03, unite: ['mol/L', 'mol/L'], explique: ['x² ÷ (1,0 − x)² = 0,64. La racine donne x ÷ (1,0 − x) = 0,80, donc x = 0,80 ÷ 1,80 = 0,44.', 'x² ÷ (1.0 − x)² = 0.64. The square root gives x ÷ (1.0 − x) = 0.80, so x = 0.80 ÷ 1.80 = 0.44.'] },
      { q: ['2 SO₃ ⇌ 2 SO₂ + O₂. On met 0,50 mol/L de SO₃. À l’équilibre, il en reste 0,30. Que vaut K~c~?', '2 SO₃ ⇌ 2 SO₂ + O₂. We put in 0.50 mol/L of SO₃. At equilibrium, 0.30 is left. What is K~c~?'], rep: .0444, tol: .04, unite: ['', ''], explique: ['2x = 0,20, donc x = 0,10. [SO₂] = 0,20 et [O₂] = 0,10. K~c~ = 0,20² × 0,10 ÷ 0,30² = 0,044.', '2x = 0.20, so x = 0.10. [SO₂] = 0.20 and [O₂] = 0.10. K~c~ = 0.20² × 0.10 ÷ 0.30² = 0.044.'] },
      { q: ['A ⇌ B + C, K~c~ = 1,8 × 10⁻⁹. On part de 0,20 mol/L de A. Combien vaut x, en 10⁻⁵ mol/L?', 'A ⇌ B + C, K~c~ = 1.8 × 10⁻⁹. We start with 0.20 mol/L of A. What is x, in 10⁻⁵ mol/L?'], rep: 1.9, tol: .03, unite: ['× 10⁻⁵ mol/L', '× 10⁻⁵ mol/L'], explique: ['x² ÷ 0,20 = 1,8 × 10⁻⁹, donc x² = 3,6 × 10⁻¹⁰ et x = 1,9 × 10⁻⁵. C’est bien moins que 5 % de 0,20.', 'x² ÷ 0.20 = 1.8 × 10⁻⁹, so x² = 3.6 × 10⁻¹⁰ and x = 1.9 × 10⁻⁵. That is much less than 5% of 0.20.'] }] },
    { type: 'ecrit', titre: ['Explique avec tes mots', 'Explain in your own words'], items: [
      [['Pourquoi les coefficients servent-ils dans la ligne V, mais pas dans la ligne I?', 'Why are the coefficients used in row C, but not in row I?'], ['On met ce qu’on veut dans le ballon : la ligne I ne dépend pas de l’équation. Mais la réaction, elle, consomme et forme les substances dans les proportions de l’équation.', 'We can put whatever we want in the flask: row I does not depend on the equation. But the reaction uses and makes the substances in the proportions of the equation.']],
      [['Pourquoi peut-on oublier x dans 0,15 − x, mais pas dans l’autre partie de la fraction?', 'Why can we ignore x in 0.15 − x, but not in the other part of the fraction?'], ['Enlever un nombre minuscule à 0,15 ne le change presque pas. Mais dans x², x est tout seul : le remplacer par zéro donnerait K = 0.', 'Taking a tiny number away from 0.15 hardly changes it. But in x², x is on its own: replacing it with zero would give K = 0.']]] }
  ],
  quiz: [
    { q: ['Que veulent dire les lettres I, V et É?', 'What do the letters I, C and E stand for?'], choix: [['ion, volume, énergie', 'ion, concentration, energy'], ['initiale, variation, équilibre', 'initial, change, equilibrium'], ['initiale, vitesse, équation', 'initial, constant, equation']], bon: 1, oui: ['Oui. Trois moments d’un même ballon.', 'Yes. Three moments of the same flask.'], non: ['Initiale, variation, équilibre.', 'Initial, change, equilibrium.'], voir: 1 },
    { q: ['2 NOCl ⇌ 2 NO + Cl₂, à partir de NOCl seulement. Quelle est la ligne V?', '2 NOCl ⇌ 2 NO + Cl₂, starting from NOCl only. What is row C?'], choix: [['−2x, +2x, +x', '−2x, +2x, +x'], ['−x, +x, +x', '−x, +x, +x'], ['+2x, −2x, −x', '+2x, −2x, −x']], bon: 0, oui: ['Oui. Ce sont les coefficients de l’équation.', 'Yes. They are the coefficients of the equation.'], non: ['−2x, +2x, +x : les coefficients, avec un signe − pour le réactif.', '−2x, +2x, +x: the coefficients, with a − sign for the reactant.'], voir: 2 },
    { q: ['Initiale : 0,40. Variation : −2x. Qu’écrit-on à l’équilibre?', 'Initial: 0.40. Change: −2x. What do we write at equilibrium?'], choix: [['2x', '2x'], ['0,40 + 2x', '0.40 + 2x'], ['0,40 − 2x', '0.40 − 2x']], bon: 2, oui: ['Oui. On additionne les deux lignes.', 'Yes. We add the two rows.'], non: ['0,40 − 2x : la somme des deux lignes.', '0.40 − 2x: the sum of the two rows.'], voir: 3 },
    { q: ['(2x)² est égal à…', '(2x)² equals…'], choix: [['2x²', '2x²'], ['4x²', '4x²'], ['4x', '4x']], bon: 1, oui: ['Oui. Le 2 est aussi au carré.', 'Yes. The 2 is squared too.'], non: ['4x² : le 2 est aussi au carré.', '4x²: the 2 is squared too.'], voir: 4 },
    { q: ['Le ballon contient seulement des produits. Quel signe pour les réactifs, à la ligne V?', 'The flask contains only products. Which sign do the reactants get in row C?'], choix: [['un signe +', 'a + sign'], ['un signe −', 'a − sign'], ['aucun, ils valent zéro', 'none, they are zero']], bon: 0, oui: ['Oui. La réaction va vers la gauche et en forme.', 'Yes. The reaction goes to the left and makes some.'], non: ['Un signe + : la réaction va vers la gauche.', 'A + sign: the reaction goes to the left.'], voir: 5 },
    { q: ['On part de 0,30 mol/L et on trouve x = 0,12 ou x = −0,40 pour un produit formé. Que garde-t-on?', 'We start from 0.30 mol/L and find x = 0.12 or x = −0.40 for a product that forms. Which do we keep?'], choix: [['−0,40', '−0.40'], ['0,12', '0.12'], ['la moyenne', 'the average']], bon: 1, oui: ['Oui. Une quantité formée est positive.', 'Yes. An amount that forms is positive.'], non: ['0,12 : une concentration ne peut pas être négative.', '0.12: a concentration cannot be negative.'], voir: 6 },
    { q: ['Quand peut-on remplacer 0,25 − x par 0,25?', 'When can we replace 0.25 − x with 0.25?'], choix: [['quand K est très grande', 'when K is very large'], ['toujours', 'always'], ['quand K est très petite', 'when K is very small']], bon: 2, oui: ['Oui. x est alors négligeable.', 'Yes. Then x is negligible.'], non: ['Quand K est très petite : x reste sous 5 % de 0,25.', 'When K is very small: x stays under 5% of 0.25.'], voir: 7 },
    { q: ['Quelle est la meilleure vérification à la fin?', 'What is the best check at the end?'], choix: [['remettre les concentrations dans K~c~', 'put the concentrations back into K~c~'], ['vérifier que x est un nombre rond', 'check that x is a round number'], ['additionner toutes les concentrations', 'add up all the concentrations']], bon: 0, oui: ['Oui. On doit retrouver la constante.', 'Yes. We must get the constant back.'], non: ['Remettre les concentrations dans K~c~ : on doit retrouver la constante.', 'Put the concentrations back into K~c~: we must get the constant back.'], voir: 4 }
  ],
  loin: [
    { id: 'algebre', titre: ['Un nom vieux de douze siècles', 'A name twelve centuries old'], html: [
      '<p>Le mot « algèbre » vient du titre d’un livre écrit à Bagdad vers l’an 820 par Al-Khwarizmi. Il y résout des équations du second degré, sans aucun symbole : tout est écrit en mots. Il dessine un carré de côté x, lui ajoute des rectangles, puis complète la figure pour trouver la réponse. La formule que tu utilises pour x vient de cette idée.</p>',
      '<p>The word “algebra” comes from the title of a book written in Baghdad around the year 820 by Al-Khwarizmi. In it, he solves quadratic equations without a single symbol: everything is written in words. He draws a square of side x, adds rectangles to it, then completes the figure to find the answer. The formula you use for x comes from this idea.</p>'] },
    { id: 'eaux', titre: ['Des centaines d’équilibres à la fois', 'Hundreds of equilibria at once'], html: [
      '<p>L’eau d’un puits ou d’une mine contient des dizaines d’ions qui réagissent entre eux. Personne ne remplit un tableau à la main pour chacun. Les hydrogéologues mesurent la composition de l’eau et la donnent à un logiciel, comme PHREEQC, un programme gratuit du service géologique des États-Unis. Il résout toutes les expressions d’équilibre ensemble et dit quels minéraux vont se dissoudre ou se déposer. On s’en sert pour étudier le drainage des mines et le traitement de l’eau.</p>',
      '<p>Water from a well or a mine contains dozens of ions that react with one another. Nobody fills in a table by hand for each one. Hydrogeologists measure the composition of the water and give it to a program such as PHREEQC, free software from the United States Geological Survey. It solves all the equilibrium expressions together and tells which minerals will dissolve or settle out. It is used to study mine drainage and water treatment.</p>'] }
  ],
  sources: [
    ['OpenStax, Chemistry 2e, 13.4 Equilibrium Calculations', 'https://openstax.org/books/chemistry-2e/pages/13-4-equilibrium-calculations'],
    ['OpenStax, Chemistry 2e, Appendix H (HCN)', 'https://openstax.org/books/chemistry-2e/pages/h-ionization-constants-of-weak-acids'],
    ['MacTutor, Al-Khwarizmi', 'https://mathshistory.st-andrews.ac.uk/Biographies/Al-Khwarizmi/'],
    ['USGS, PHREEQC', 'https://pubs.usgs.gov/fs/2002/0031/report.pdf']
  ],
  dire: { fr: { '−x': 'moins ixe', '+x': 'plus ixe', '−2x': 'moins deux ixe', '+2x': 'plus deux ixe', 'mol/L': 'mole par litre', 'IVÉ': 'i-vé-hé' }, en: { '−x': 'minus ex', '+x': 'plus ex', '−2x': 'minus two ex', '+2x': 'plus two ex', '2x': 'two ex', 'mol/L': 'moles per litre' } }
};
