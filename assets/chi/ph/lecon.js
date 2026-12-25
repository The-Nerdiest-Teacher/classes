const LECON = {
  volet: 'E', rang: 120, outils: 'equilibre',
  titre: ['Le pH et l’eau', 'pH and water'], court: ['Le pH', 'pH'],
  intro: ['Même l’eau pure contient des ions H₃O⁺. Le pH les compte sur une échelle de 0 à 14.', 'Even pure water contains H₃O⁺ ions. pH counts them on a scale from 0 to 14.'],
  codes: 'E1.4, E2.3',
  vignette: [6, 1, 'quatorze'],
  couleurs: { h: '#c2262e', o: '#1f55e0', k: '#8a6400' },
  blocs: [
    [['L’eau et ses ions', 'Water and its ions'], '#cfe0ff', [1, 2, 3]],
    [['L’échelle', 'The scale'], '#ffe6b8', [4, 5, 6]],
    [['Les calculs', 'The calculations'], '#c9efd9', [7]]
  ],
  scenes: [
    { id: 0, titre: ['Le pH et l’eau', 'pH and water'], phrases: [
      ['Le jus de {lime}lime a un pH d’environ 2. L’ammoniac {menager}ménager, d’environ 12.', '{lime}Lime juice has a pH of about 2. Household {menager}ammonia, about 12.'],
      ['Sur l’échelle, dix {unites}unités les séparent.', 'On the scale, they are ten {unites}units apart.'],
      ['Pourtant, le jus de lime contient dix {milliards}milliards de fois plus de H₃O⁺.', 'Yet lime juice contains ten {milliards}billion times more H₃O⁺.']
    ] },
    { id: 1, titre: ['L’eau réagit avec elle-même', 'Water reacts with itself'], tag: ['très peu d’ions', 'very few ions'], phrases: [
      ['Dans l’eau pure, une molécule donne parfois un proton à sa {voisine}voisine.', 'In pure water, a molecule sometimes gives a proton to its {voisine}neighbour.'],
      ['Cela donne un H₃O⁺ et un {oh}OH⁻, qui se recombinent presque aussitôt.', 'That makes one H₃O⁺ and one {oh}OH⁻, which recombine almost at once.'],
      ['À 25 °C, l’eau contient très {peu}peu de ces ions, et autant de l’un que de l’{autre}autre.', 'At 25 °C, water contains very {peu}few of these ions, and as many of one as of the {autre}other.']
    ],
      ligne: [['[H₃O⁺] = [OH⁻] = 1,0 × 10⁻⁷ mol/L', '[H₃O⁺] = [OH⁻] = 1.0 × 10⁻⁷ mol/L'], ['Dans l’eau pure, à 25 °C.', 'In pure water, at 25 °C.']],
      question: { q: ['Dans l’eau pure, que peut-on dire de [H₃O⁺] et de [OH⁻]?', 'In pure water, what can we say about [H₃O⁺] and [OH⁻]?'], choix: [['elles valent zéro', 'they are zero'], ['[H₃O⁺] est plus grande', '[H₃O⁺] is larger'], ['elles sont égales', 'they are equal']], bon: 2, oui: ['Oui! Chaque transfert donne un ion de chaque sorte.', 'Yes! Each transfer makes one ion of each kind.'], non: [['Pas tout à fait. Il y en a un peu.', 'Not quite. There are a few.'], ['Pas tout à fait. Chaque transfert donne aussi un OH⁻.', 'Not quite. Each transfer also makes one OH⁻.'], 0] } },
    { id: 2, titre: ['Un produit qui ne change pas', 'A product that does not change'], tag: ['K~eau~ = 1,0 × 10⁻¹⁴', 'K~w~ = 1.0 × 10⁻¹⁴'], phrases: [
      ['Le produit des deux concentrations est une {constante}constante : le produit ionique de l’eau.', 'The product of the two concentrations is a {constante}constant: the ion product of water.'],
      ['Si on ajoute un acide, [H₃O⁺] {monte}monte.', 'If we add an acid, [H₃O⁺] goes {monte}up.'],
      ['Alors [OH⁻] {descend}descend, et le produit reste le {meme}même.', 'Then [OH⁻] goes {descend}down, and the product stays the {meme}same.']
    ],
      ligne: [['K~eau~ = [H₃O⁺][OH⁻] = 1,0 × 10⁻¹⁴', 'K~w~ = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴'], ['Vrai dans toute solution aqueuse, à 25 °C.', 'True in any aqueous solution, at 25 °C.']],
      question: { q: ['Dans une solution à 25 °C, [H₃O⁺] = 1,0 × 10⁻³ mol/L. Que vaut [OH⁻]?', 'In a solution at 25 °C, [H₃O⁺] = 1.0 × 10⁻³ mol/L. What is [OH⁻]?'], choix: [['1,0 × 10⁻¹¹ mol/L', '1.0 × 10⁻¹¹ mol/L'], ['1,0 × 10⁻⁷ mol/L', '1.0 × 10⁻⁷ mol/L'], ['1,0 × 10⁻³ mol/L', '1.0 × 10⁻³ mol/L']], bon: 0, oui: ['Oui! 10⁻³ × 10⁻¹¹ = 10⁻¹⁴.', 'Yes! 10⁻³ × 10⁻¹¹ = 10⁻¹⁴.'], non: [0, ['Pas tout à fait. C’est la valeur dans l’eau pure.', 'Not quite. That is the value in pure water.'], ['Pas tout à fait. Le produit doit donner 10⁻¹⁴.', 'Not quite. The product must give 10⁻¹⁴.']] } },
    { id: 3, titre: ['Acide, neutre ou basique', 'Acidic, neutral or basic'], tag: ['on compare H₃O⁺ et OH⁻', 'we compare H₃O⁺ and OH⁻'], phrases: [
      ['Solution {acide}acide : il y a plus de H₃O⁺ que de OH⁻.', '{acide}Acidic solution: there is more H₃O⁺ than OH⁻.'],
      ['Solution {neutre}neutre : il y en a autant.', '{neutre}Neutral solution: there is as much of each.'],
      ['Solution {basique}basique : il y a plus de OH⁻ que de H₃O⁺.', '{basique}Basic solution: there is more OH⁻ than H₃O⁺.']
    ],
      ligne: [['[H₃O⁺] > [OH⁻], [H₃O⁺] = [OH⁻], [H₃O⁺] < [OH⁻]', '[H₃O⁺] > [OH⁻], [H₃O⁺] = [OH⁻], [H₃O⁺] < [OH⁻]'], ['Les deux ions sont toujours là, même dans un acide.', 'Both ions are always there, even in an acid.']],
      question: { q: ['Une solution acide contient-elle des OH⁻?', 'Does an acidic solution contain OH⁻?'], choix: [['non, aucun', 'no, none'], ['oui, mais moins que de H₃O⁺', 'yes, but less than H₃O⁺'], ['oui, autant que de H₃O⁺', 'yes, as much as H₃O⁺']], bon: 1, oui: ['Oui! K~eau~ ne vaut jamais zéro.', 'Yes! K~w~ is never zero.'], non: [['Pas tout à fait. Le produit [H₃O⁺][OH⁻] ne vaut jamais zéro.', 'Not quite. The product [H₃O⁺][OH⁻] is never zero.'], 0, ['Pas tout à fait. Ce serait une solution neutre.', 'Not quite. That would be a neutral solution.']] } },
    { id: 4, titre: ['Le pH : un exposant', 'pH: an exponent'], tag: ['pH = −log [H₃O⁺]', 'pH = −log [H₃O⁺]'], phrases: [
      ['Ces concentrations sont minuscules. On retient surtout leur {exposant}exposant.', 'These concentrations are tiny. We mostly keep their {exposant}exponent.'],
      ['Le pH est le logarithme de [H₃O⁺], avec le {signe}signe contraire.', 'pH is the logarithm of [H₃O⁺], with the opposite {signe}sign.'],
      ['Ainsi, 1,0 × 10⁻³ mol/L donne un pH de {trois}3.', 'So 1.0 × 10⁻³ mol/L gives a pH of {trois}3.']
    ],
      ligne: [['pH = −log [H₃O⁺] et [H₃O⁺] = 10⁻ᵖᴴ', 'pH = −log [H₃O⁺] and [H₃O⁺] = 10⁻ᵖᴴ'], ['Les deux touches de ta calculatrice : log et 10ˣ.', 'Two keys on your calculator: log and 10ˣ.']],
      question: { q: ['Une solution a [H₃O⁺] = 2,0 × 10⁻⁵ mol/L. Que vaut son pH?', 'A solution has [H₃O⁺] = 2.0 × 10⁻⁵ mol/L. What is its pH?'], choix: [['5,00', '5.00'], ['5,30', '5.30'], ['4,70', '4.70']], bon: 2, oui: ['Oui! Un peu plus de H₃O⁺ que 10⁻⁵, donc un pH un peu plus bas que 5.', 'Yes! A little more H₃O⁺ than 10⁻⁵, so a pH a little below 5.'], non: [['Pas tout à fait. Ce serait 1,0 × 10⁻⁵.', 'Not quite. That would be 1.0 × 10⁻⁵.'], ['Pas tout à fait. Plus de H₃O⁺ fait baisser le pH.', 'Not quite. More H₃O⁺ lowers the pH.'], 0] } },
    { id: 5, titre: ['Une unité, dix fois plus', 'One unit, ten times more'], tag: ['une échelle de puissances', 'a scale of powers'], phrases: [
      ['Quand le pH baisse d’une unité, il y a {dix}dix fois plus de H₃O⁺.', 'When the pH drops by one unit, there is {dix}ten times more H₃O⁺.'],
      ['Quand il baisse de deux unités, c’est un facteur {cent}cent.', 'When it drops by two units, it is a factor of one {cent}hundred.'],
      ['Un pH plus {petit}petit veut donc dire une solution plus {acide}acide.', 'So a {petit}smaller pH means a more {acide}acidic solution.']
    ],
      ligne: [['pH 5 → pH 3 : [H₃O⁺] × 100', 'pH 5 → pH 3: [H₃O⁺] × 100'], ['Chaque unité est un facteur 10.', 'Each unit is a factor of 10.']],
      predis: { avant: 1, vu: [1, 'cent'], q: ['Le pH passe de 5 à 3. Par combien [H₃O⁺] est-elle multipliée?', 'The pH goes from 5 to 3. By how much is [H₃O⁺] multiplied?'], choix: [['2', '2'], ['100', '100'], ['20', '20']], bon: 1 },
      question: { q: ['Une boisson a un pH de 3 et un lait, un pH de 7. Combien de fois plus de H₃O⁺ dans la boisson?', 'A drink has a pH of 3 and milk has a pH of 7. How many times more H₃O⁺ is in the drink?'], choix: [['10 000', '10 000'], ['4', '4'], ['40', '40']], bon: 0, oui: ['Oui! Quatre unités : 10 × 10 × 10 × 10.', 'Yes! Four units: 10 × 10 × 10 × 10.'], non: [0, ['Pas tout à fait. Chaque unité multiplie par 10.', 'Not quite. Each unit multiplies by 10.'], ['Pas tout à fait. On multiplie les 10, on ne les additionne pas.', 'Not quite. We multiply the 10s, we do not add them.']] } },
    { id: 6, titre: ['Le pOH', 'pOH'], tag: ['pH + pOH = 14', 'pH + pOH = 14'], phrases: [
      ['On fait la même chose avec OH⁻ : c’est le {poh}pOH.', 'We do the same with OH⁻: that is the {poh}pOH.'],
      ['À 25 °C, le pH et le pOH font toujours {quatorze}14 ensemble.', 'At 25 °C, pH and pOH always add up to {quatorze}14.'],
      ['Si le pH vaut {ph}4, le pOH vaut {dix}10.', 'If the pH is {ph}4, the pOH is {dix}10.']
    ],
      ligne: [['pH + pOH = 14,00', 'pH + pOH = 14.00'], ['C’est K~eau~ écrit avec des exposants.', 'It is K~w~ written with exponents.']],
      question: { q: ['Une solution a un pOH de 3,0. Est-elle acide ou basique?', 'A solution has a pOH of 3.0. Is it acidic or basic?'], choix: [['acide', 'acidic'], ['neutre', 'neutral'], ['basique', 'basic']], bon: 2, oui: ['Oui! Son pH est de 11,0.', 'Yes! Its pH is 11.0.'], non: [['Pas tout à fait. Trouve d’abord le pH : 14 − 3.', 'Not quite. First find the pH: 14 − 3.'], ['Pas tout à fait. Une solution neutre a un pOH de 7.', 'Not quite. A neutral solution has a pOH of 7.'], 0] } },
    { id: 7, titre: ['Acides forts et bases fortes', 'Strong acids and strong bases'], tag: ['base : passer par le pOH', 'base: go through pOH'], phrases: [
      ['Un acide fort donne tous ses protons. HCl à {ca}0,010 mol/L a donc un pH de {deux}2.', 'A strong acid gives all its protons. So {ca}0.010 mol/L HCl has a pH of {deux}2.'],
      ['Une base forte libère tous ses OH⁻. On trouve d’abord le {poh}pOH.', 'A strong base releases all its OH⁻. We find the {poh}pOH first.'],
      ['Pour NaOH à {cb}0,010 mol/L, le pOH vaut 2, donc le pH vaut {douze}12.', 'For {cb}0.010 mol/L NaOH, the pOH is 2, so the pH is {douze}12.']
    ],
      ligne: [['Acide fort : pH = −log C. Base forte : pOH = −log C.', 'Strong acid: pH = −log C. Strong base: pOH = −log C.'], ['Pour un acide faible, il faudra K~a~.', 'For a weak acid, we will need K~a~.']],
      question: { q: ['Quel est le pH de NaOH à 0,0010 mol/L?', 'What is the pH of 0.0010 mol/L NaOH?'], choix: [['3,00', '3.00'], ['11,00', '11.00'], ['13,00', '13.00']], bon: 1, oui: ['Oui! pOH = 3,00, donc pH = 11,00.', 'Yes! pOH = 3.00, so pH = 11.00.'], non: [['Pas tout à fait. C’est le pOH. NaOH est une base.', 'Not quite. That is the pOH. NaOH is a base.'], 0, ['Pas tout à fait. 14 − 3 = 11.', 'Not quite. 14 − 3 = 11.']] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['Dans l’eau, [H₃O⁺] fois [OH⁻] donne {keau}toujours le même nombre.', 'In water, [H₃O⁺] times [OH⁻] {keau}always gives the same number.'],
      ['Le pH est un {exposant}exposant : une unité, c’est un facteur dix.', 'pH is an {exposant}exponent: one unit is a factor of ten.'],
      ['À 25 °C, pH + pOH = {quatorze}14.', 'At 25 °C, pH + pOH = {quatorze}14.']
    ] }
  ],
  buts: [
    ['écrire l’expression de K~eau~', 'write the K~w~ expression', 2],
    ['trouver [OH⁻] à partir de [H₃O⁺], et l’inverse', 'find [OH⁻] from [H₃O⁺], and the reverse', 2],
    ['calculer un pH et revenir à [H₃O⁺]', 'calculate a pH and go back to [H₃O⁺]', 4],
    ['comparer deux pH en nombre de fois', 'compare two pH values as a number of times', 5],
    ['calculer le pH d’un acide fort ou d’une base forte', 'calculate the pH of a strong acid or a strong base', 7]
  ],
  comprendre: [
    { id: 'chemins', titre: ['Quatre grandeurs, quatre chemins', 'Four quantities, four paths'], html: [
      '<div class="defile"><table><thead><tr><th>Tu as</th><th>Tu veux</th><th>Tu fais</th></tr></thead><tbody><tr><th>[H₃O⁺]</th><td>pH</td><td>−log [H₃O⁺]</td></tr><tr><th>pH</th><td>[H₃O⁺]</td><td>10⁻ᵖᴴ</td></tr><tr><th>[OH⁻]</th><td>pOH</td><td>−log [OH⁻]</td></tr><tr><th>pH</th><td>pOH</td><td>14,00 − pH</td></tr><tr><th>[H₃O⁺]</th><td>[OH⁻]</td><td>1,0 × 10⁻¹⁴ ÷ [H₃O⁺]</td></tr></tbody></table></div>',
      '<div class="defile"><table><thead><tr><th>You have</th><th>You want</th><th>You do</th></tr></thead><tbody><tr><th>[H₃O⁺]</th><td>pH</td><td>−log [H₃O⁺]</td></tr><tr><th>pH</th><td>[H₃O⁺]</td><td>10⁻ᵖᴴ</td></tr><tr><th>[OH⁻]</th><td>pOH</td><td>−log [OH⁻]</td></tr><tr><th>pH</th><td>pOH</td><td>14.00 − pH</td></tr><tr><th>[H₃O⁺]</th><td>[OH⁻]</td><td>1.0 × 10⁻¹⁴ ÷ [H₃O⁺]</td></tr></tbody></table></div>'] },
    { id: 'chiffres', titre: ['Combien de chiffres garder?', 'How many digits to keep?'], html: [
      '<p>Dans un pH, seuls les chiffres après la virgule sont significatifs. Le chiffre avant la virgule donne la puissance de dix. Ainsi, 2,0 × 10⁻⁵ a deux chiffres significatifs et donne pH = 4,70, avec deux décimales.</p>',
      '<p>In a pH, only the digits after the decimal point are significant. The digit before it gives the power of ten. So 2.0 × 10⁻⁵ has two significant digits and gives pH = 4.70, with two decimals.</p>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Croire qu’un pH ne descend pas sous 0.</b> HCl à 2 mol/L a un pH de −0,3. L’échelle de 0 à 14 couvre seulement les cas les plus courants.</li><li><b>Diluer un acide jusqu’à le rendre basique.</b> C’est impossible : on s’approche de 7, sans le dépasser, car l’eau apporte ses propres ions.</li><li><b>Oublier le 2 de Ca(OH)₂.</b> Chaque unité libère deux OH⁻.</li></ul>',
      '<ul><li><b>Thinking a pH cannot go below 0.</b> 2 mol/L HCl has a pH of −0.3. The 0 to 14 scale only covers the most common cases.</li><li><b>Diluting an acid until it becomes basic.</b> That is impossible: we get close to 7 without going past it, because water brings its own ions.</li><li><b>Forgetting the 2 in Ca(OH)₂.</b> Each unit releases two OH⁻.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'curseur', titre: ['Promène-toi sur l’échelle', 'Move along the scale'], texte: ['Déplace le curseur. Regarde les deux concentrations.', 'Move the slider. Watch the two concentrations.'] },
    { type: 'perso', id: 'dilue', titre: ['Dilue encore et encore', 'Dilute again and again'], texte: ['À chaque étape, on ajoute de l’eau pour diluer dix fois. Le pH finira-t-il par dépasser 7?', 'At each step, we add water to dilute ten times. Will the pH end up going past 7?'] },
    { type: 'ordre', titre: ['Du plus acide au plus basique', 'From most acidic to most basic'], texte: ['Compare les pH ou les concentrations.', 'Compare the pH values or the concentrations.'], items: [
      ['HCl à 0,10 mol/L', '0.10 mol/L HCl'], ['jus de lime, pH 2', 'lime juice, pH 2'], ['une solution où [H₃O⁺] = 10⁻⁵ mol/L', 'a solution where [H₃O⁺] = 10⁻⁵ mol/L'], ['eau pure', 'pure water'], ['une solution où pOH = 5', 'a solution where pOH = 5'], ['NaOH à 0,10 mol/L', '0.10 mol/L NaOH']] },
    { type: 'calcul', titre: ['Tes calculs', 'Your calculations'], items: [
      { q: ['Une solution a [H₃O⁺] = 3,5 × 10⁻⁴ mol/L. Calcule son pH.', 'A solution has [H₃O⁺] = 3.5 × 10⁻⁴ mol/L. Calculate its pH.'], rep: 3.46, tol: .006, unite: ['', ''], explique: ['pH = −log(3,5 × 10⁻⁴) = 3,46.', 'pH = −log(3.5 × 10⁻⁴) = 3.46.'] },
      { q: ['Le sang a un pH de 7,40. Calcule [H₃O⁺], en 10⁻⁸ mol/L.', 'Blood has a pH of 7.40. Calculate [H₃O⁺], in 10⁻⁸ mol/L.'], rep: 3.98, tol: .02, unite: ['× 10⁻⁸ mol/L', '× 10⁻⁸ mol/L'], explique: ['[H₃O⁺] = 10⁻⁷·⁴⁰ = 4,0 × 10⁻⁸ mol/L.', '[H₃O⁺] = 10⁻⁷·⁴⁰ = 4.0 × 10⁻⁸ mol/L.'] },
      { q: ['Calcule le pH de Ca(OH)₂ à 0,0050 mol/L.', 'Calculate the pH of 0.0050 mol/L Ca(OH)₂.'], rep: 12.0, tol: .002, unite: ['', ''], explique: ['[OH⁻] = 2 × 0,0050 = 0,010 mol/L. pOH = 2,00 et pH = 12,00.', '[OH⁻] = 2 × 0.0050 = 0.010 mol/L. pOH = 2.00 and pH = 12.00.'] }] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['Une solution de pH 4 contient deux fois plus de H₃O⁺ qu’une solution de pH 8.', 'A pH 4 solution has twice as much H₃O⁺ as a pH 8 solution.'], false, ['Elle en contient 10 000 fois plus.', 'It has 10 000 times more.']],
      [['Quand [H₃O⁺] augmente, le pH diminue.', 'When [H₃O⁺] increases, the pH decreases.'], true, ['À cause du signe moins dans la définition.', 'Because of the minus sign in the definition.']],
      [['L’eau pure ne contient aucun ion.', 'Pure water contains no ions.'], false, ['Elle contient 1,0 × 10⁻⁷ mol/L de H₃O⁺ et autant de OH⁻.', 'It contains 1.0 × 10⁻⁷ mol/L of H₃O⁺ and as much OH⁻.']]] }
  ],
  quiz: [
    { q: ['D’où viennent les ions de l’eau pure?', 'Where do the ions in pure water come from?'], choix: [['d’un proton passé d’une molécule d’eau à une autre', 'from a proton passed from one water molecule to another'], ['de saletés dans l’eau', 'from dirt in the water'], ['du verre du bécher', 'from the glass of the beaker']], bon: 0, oui: ['Oui. L’eau réagit avec elle-même.', 'Yes. Water reacts with itself.'], non: ['D’un proton passé d’une molécule d’eau à une autre.', 'From a proton passed from one water molecule to another.'], voir: 1 },
    { q: ['À 25 °C, que vaut [H₃O⁺] × [OH⁻]?', 'At 25 °C, what is [H₃O⁺] × [OH⁻]?'], choix: [['1,0 × 10⁻⁷', '1.0 × 10⁻⁷'], ['1,0 × 10⁻¹⁴', '1.0 × 10⁻¹⁴'], ['14', '14']], bon: 1, oui: ['Oui. C’est K~eau~.', 'Yes. That is K~w~.'], non: ['1,0 × 10⁻¹⁴ : c’est K~eau~.', '1.0 × 10⁻¹⁴: that is K~w~.'], voir: 2 },
    { q: ['[OH⁻] = 1,0 × 10⁻⁴ mol/L. La solution est…', '[OH⁻] = 1.0 × 10⁻⁴ mol/L. The solution is…'], choix: [['acide', 'acidic'], ['neutre', 'neutral'], ['basique', 'basic']], bon: 2, oui: ['Oui. [H₃O⁺] ne vaut que 10⁻¹⁰.', 'Yes. [H₃O⁺] is only 10⁻¹⁰.'], non: ['Basique : [H₃O⁺] ne vaut que 10⁻¹⁰.', 'Basic: [H₃O⁺] is only 10⁻¹⁰.'], voir: 3 },
    { q: ['[H₃O⁺] = 1,0 × 10⁻⁹ mol/L. Que vaut le pH?', '[H₃O⁺] = 1.0 × 10⁻⁹ mol/L. What is the pH?'], choix: [['9', '9'], ['−9', '−9'], ['5', '5']], bon: 0, oui: ['Oui. L’exposant, sans le signe moins.', 'Yes. The exponent, without the minus sign.'], non: ['9 : l’exposant, sans le signe moins.', '9: the exponent, without the minus sign.'], voir: 4 },
    { q: ['Le pH passe de 6 à 4. Que fait [H₃O⁺]?', 'The pH goes from 6 to 4. What does [H₃O⁺] do?'], choix: [['elle double', 'it doubles'], ['elle est divisée par 100', 'it is divided by 100'], ['elle est multipliée par 100', 'it is multiplied by 100']], bon: 2, oui: ['Oui. Deux unités, deux facteurs de 10.', 'Yes. Two units, two factors of 10.'], non: ['Elle est multipliée par 100.', 'It is multiplied by 100.'], voir: 5 },
    { q: ['Le pH est de 9,5. Que vaut le pOH, à 25 °C?', 'The pH is 9.5. What is the pOH, at 25 °C?'], choix: [['9,5', '9.5'], ['4,5', '4.5'], ['23,5', '23.5']], bon: 1, oui: ['Oui. 14 − 9,5.', 'Yes. 14 − 9.5.'], non: ['4,5, car 14 − 9,5 = 4,5.', '4.5, because 14 − 9.5 = 4.5.'], voir: 6 },
    { q: ['Quel est le pH de HNO₃, un acide fort, à 0,0010 mol/L?', 'What is the pH of 0.0010 mol/L HNO₃, a strong acid?'], choix: [['3,00', '3.00'], ['11,00', '11.00'], ['1,00', '1.00']], bon: 0, oui: ['Oui. Il donne tous ses protons.', 'Yes. It gives all its protons.'], non: ['3,00 : il donne tous ses protons.', '3.00: it gives all its protons.'], voir: 7 },
    { q: ['Pourquoi trouve-t-on d’abord le pOH pour NaOH?', 'Why do we find the pOH first for NaOH?'], choix: [['parce que c’est plus court', 'because it is shorter'], ['parce que NaOH libère des OH⁻', 'because NaOH releases OH⁻'], ['parce que son pH n’existe pas', 'because it has no pH']], bon: 1, oui: ['Oui. Sa concentration donne directement [OH⁻].', 'Yes. Its concentration gives [OH⁻] directly.'], non: ['Parce que NaOH libère des OH⁻.', 'Because NaOH releases OH⁻.'], voir: 7 }
  ],
  loin: [
    { id: 'chaude', titre: ['Une eau chaude neutre à pH 6,3', 'Neutral hot water at pH 6.3'], html: [
      '<p>K~eau~ est une constante d’équilibre : elle change avec la température. La réaction de l’eau avec elle-même est endothermique, donc chauffer donne plus d’ions. À 80 °C, [H₃O⁺] = 4,9 × 10⁻⁷ mol/L dans l’eau pure, et son pH est de 6,31. Est-elle acide? Non : elle contient toujours autant de OH⁻ que de H₃O⁺. Neutre veut dire « autant des deux », pas « pH 7 ».</p>',
      '<p>K~w~ is an equilibrium constant: it changes with temperature. The reaction of water with itself is endothermic, so heating makes more ions. At 80 °C, [H₃O⁺] = 4.9 × 10⁻⁷ mol/L in pure water, and its pH is 6.31. Is it acidic? No: it still has as much OH⁻ as H₃O⁺. Neutral means “as much of both”, not “pH 7”.</p>'] },
    { id: 'ocean', titre: ['Un dixième d’unité dans l’océan', 'One tenth of a unit in the ocean'], html: [
      '<p>L’océan absorbe une partie du CO₂ de l’air. Depuis le début de la révolution industrielle, son pH en surface est passé d’environ 8,2 à 8,1. Un dixième d’unité semble minuscule. Mais 10⁰·¹ = 1,26 : c’est environ 26 % de H₃O⁺ de plus (les scientifiques parlent d’environ 30 %, avec des valeurs plus précises). L’eau de mer reste basique, mais elle l’est moins, et les coquillages ont plus de mal à former leur coquille.</p>',
      '<p>The ocean absorbs part of the CO₂ in the air. Since the start of the industrial revolution, its surface pH has gone from about 8.2 to 8.1. One tenth of a unit seems tiny. But 10⁰·¹ = 1.26: that is about 26% more H₃O⁺ (scientists give about 30%, with more precise values). Seawater is still basic, but less so, and shellfish have a harder time building their shells.</p>'] }
  ],
  sources: [
    ['OpenStax, Chemistry 2e, 14.2 pH and pOH', 'https://openstax.org/books/chemistry-2e/pages/14-2-ph-and-poh'],
    ['OpenStax, Chemistry 2e, 14.1 Brønsted-Lowry Acids and Bases', 'https://openstax.org/books/chemistry-2e/pages/14-1-bronsted-lowry-acids-and-bases'],
    ['NOAA, A Primer on pH', 'https://pmel.noaa.gov/co2/story/A+primer+on+pH']
  ],
  dire: { fr: { 'mol/L': 'mole par litre', '[OH⁻]': 'o hache moins', 'NaOH': 'enne-a-o-hache', '+': 'plusse' }, en: { '[H₃O⁺]': 'H 3 O plus', '[OH⁻]': 'O H minus', 'A': 'a', 'mol/L': 'moles per litre' } }
};
