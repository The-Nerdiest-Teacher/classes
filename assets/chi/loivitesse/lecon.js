const LECON = {
  volet: 'D', rang: 160, outils: 'thermo',
  titre: ['La loi de vitesse', 'The rate law'], court: ['Loi de vitesse', 'Rate law'],
  intro: ['On double un réactif, et la vitesse double, quadruple ou ne bouge pas. Trois essais suffisent pour trouver la formule qui le prévoit.', 'Double a reactant, and the rate doubles, quadruples or does not move. Three trials are enough to find the formula that predicts it.'],
  codes: 'D1.6, D1.7, D2.7',
  vignette: [3, 1, 'ordre'],
  couleurs: { u: '#1f6fc4', d: '#c2420e', k: '#12884f' },
  blocs: [
    [['Trois essais', 'Three trials'], '#cfe0ff', [1]],
    [['Les ordres', 'The orders'], '#ffe08a', [2, 3, 4]],
    [['La formule', 'The formula'], '#bff0d3', [5, 6, 7]]
  ],
  scenes: [
    { id: 0, titre: ['On double, et après?', 'Double it, and then?'], phrases: [
      ['On double la concentration d’un réactif. La vitesse double-t-elle? Pas {toujours}toujours.', 'We double the concentration of a reactant. Does the rate double? Not {toujours}always.'],
      ['Parfois elle ne {bouge}bouge pas, parfois elle {quadruple}quadruple. Seule l’{experience}expérience peut le dire.', 'Sometimes it does not {bouge}move, sometimes it {quadruple}quadruples. Only an {experience}experiment can tell.']
    ] },
    { id: 1, titre: ['Trois essais bien choisis', 'Three well-chosen trials'], tag: ['trois essais', 'three trials'], phrases: [
      ['Prenons deux gaz, {no}NO et Cl₂, qui s’unissent pour former NOCl.', 'Take two gases, {no}NO and Cl₂, which combine to form NOCl.'],
      ['Pour chaque essai, on prépare un {melange}mélange et on mesure la vitesse {initiale}initiale.', 'For each trial, we prepare a {melange}mixture and measure the {initiale}initial rate.'],
      ['D’un essai à l’autre, on change {un}un seul gaz. L’autre reste {pareil}pareil.', 'From one trial to the next, we change only {un}one gas. The other stays the {pareil}same.']
    ],
      ligne: [['2 NO + Cl₂ → 2 NOCl', '2 NO + Cl₂ → 2 NOCl'], ['On mesure la vitesse au tout début, quand on connaît encore les concentrations.', 'The rate is measured at the very start, while the concentrations are still known.']],
      question: { q: ['Pourquoi ne changer qu’un seul gaz à la fois?', 'Why change only one gas at a time?'], choix: [['pour économiser du gaz', 'to save gas'], ['pour garder la même vitesse', 'to keep the same rate'], ['pour savoir lequel a changé la vitesse', 'to know which one changed the rate']], bon: 2, oui: ['Oui! Sinon, on ne sait pas à qui attribuer l’effet.', 'Yes! Otherwise, we cannot tell which one caused the effect.'], non: [['Pas tout à fait. Imagine qu’on change les deux en même temps.', 'Not quite. Imagine changing both at the same time.'], ['Pas tout à fait. C’est justement la vitesse qu’on veut voir changer.', 'Not quite. The rate is exactly what we want to see change.'], 0] } },
    { id: 2, titre: ['L’ordre un', 'Order one'], tag: ['ordre 1', 'order 1'], phrases: [
      ['Compare les essais un et {deux}deux. On a doublé le {cl2}Cl₂, et la vitesse a {double}doublé aussi.', 'Compare trials one and {deux}two. We doubled the {cl2}Cl₂, and the rate {double}doubled too.'],
      ['La réaction est d’[u:{ordre}ordre un] pour Cl₂. La vitesse suit sa concentration, comme la longueur d’une {rangee}rangée.', 'The reaction is of [u:{ordre}order one] for Cl₂. The rate follows its concentration, like the length of a {rangee}row.'],
      ['Trois fois plus de Cl₂ la {triple}triplerait.', 'Three times as much Cl₂ would {triple}triple it.']
    ],
      ligne: [['Ordre 1 : concentration × 2, vitesse × 2.', 'Order 1: concentration × 2, rate × 2.'], ['Deux fois plus de molécules, c’est deux fois plus de chocs.', 'Twice as many molecules means twice as many collisions.']],
      question: { q: ['Une réaction est d’ordre 1 pour A. On divise [A] par 2. La vitesse…', 'A reaction is of order 1 for A. We divide [A] by 2. The rate…'], choix: [['est divisée par 2', 'is divided by 2'], ['est divisée par 4', 'is divided by 4'], ['ne change pas', 'does not change']], bon: 0, oui: ['Oui! Elle suit [A].', 'Yes! It follows [A].'], non: [0, ['Pas tout à fait. Ce serait l’ordre 2.', 'Not quite. That would be order 2.'], ['Pas tout à fait. Ce serait l’ordre 0.', 'Not quite. That would be order 0.']] } },
    { id: 3, titre: ['L’ordre deux', 'Order two'], tag: ['ordre 2', 'order 2'], phrases: [
      ['Compare maintenant les essais un et {trois}trois. On a doublé le {no}NO, et la vitesse a {quadruple}quadruplé.', 'Now compare trials one and {trois}three. We doubled the {no}NO, and the rate {quadruple}quadrupled.'],
      ['Deux fois deux font quatre. L’[d:{ordre}ordre est deux] pour NO, comme l’aire d’un {carre}carré dont on double le côté.', 'Two times two is four. The [d:{ordre}order is two] for NO, like the area of a {carre}square whose side is doubled.'],
      ['Trois fois plus de NO donnerait une vitesse {neuf}neuf fois plus grande.', 'Three times as much NO would give a rate {neuf}nine times as great.']
    ],
      predis: { avant: 2, vu: [2, 'neuf'], q: ['On triple NO, qui est d’ordre 2. La vitesse est multipliée par…', 'We triple NO, which is of order 2. The rate is multiplied by…'], choix: [['3', '3'], ['9', '9'], ['6', '6']], bon: 1 },
      ligne: [['Ordre 2 : concentration × 2, vitesse × 4.', 'Order 2: concentration × 2, rate × 4.'], ['On élève au carré : 2² = 4, 3² = 9.', 'We square it: 2² = 4, 3² = 9.']],
      question: { q: ['[A] passe de 0,10 à 0,40 mol/L et la vitesse est multipliée par 16. Quel est l’ordre pour A?', '[A] goes from 0.10 to 0.40 mol/L and the rate is multiplied by 16. What is the order for A?'], choix: [['1', '1'], ['2', '2'], ['4', '4']], bon: 1, oui: ['Oui! [A] est multipliée par 4, et 4² = 16.', 'Yes! [A] is multiplied by 4, and 4² = 16.'], non: [['Pas tout à fait. À l’ordre 1, la vitesse serait multipliée par 4.', 'Not quite. With order 1, the rate would be multiplied by 4.'], 0, ['Pas tout à fait. 4, c’est le facteur de [A]. Quel exposant donne 16?', 'Not quite. 4 is the factor for [A]. Which exponent gives 16?']] } },
    { id: 4, titre: ['L’ordre zéro', 'Order zero'], tag: ['ordre 0', 'order 0'], phrases: [
      ['Prenons une autre réaction : NO₂ et CO, à cent degrés. On {double}double le CO, et la vitesse ne {change}change pas.', 'Take another reaction: NO₂ and CO, at one hundred degrees. We {double}double the CO, and the rate does not {change}change.'],
      ['L’ordre est {zero}zéro pour CO : il ne participe pas à l’étape {lente}lente.', 'The order is {zero}zero for CO: it takes no part in the {lente}slow step.'],
      ['Pourtant, il est bien dans l’{equation}équation. L’ordre ne s’y lit donc {jamais}jamais : il se mesure.', 'Yet it is in the {equation}equation. So the order can {jamais}never be read there: it is measured.']
    ],
      ligne: [['Ordre 0 : concentration × 2, vitesse × 1.', 'Order 0: concentration × 2, rate × 1.'], ['NO₂ + CO → NO + CO₂ : ordre 2 pour NO₂, ordre 0 pour CO.', 'NO₂ + CO → NO + CO₂: order 2 for NO₂, order 0 for CO.']],
      question: { q: ['A + 2 B → C. Quel est l’ordre pour B?', 'A + 2 B → C. What is the order for B?'], choix: [['2, à cause du coefficient', '2, because of the coefficient'], ['1, comme pour A', '1, as for A'], ['on ne peut pas le savoir sans mesures', 'we cannot know without measurements']], bon: 2, oui: ['Oui! Il faut des essais.', 'Yes! Trials are needed.'], non: [['Pas tout à fait. Pense à CO : coefficient 1, ordre 0.', 'Not quite. Think of CO: coefficient 1, order 0.'], ['Pas tout à fait. Rien dans l’équation ne le dit.', 'Not quite. Nothing in the equation says so.'], 0] } },
    { id: 5, titre: ['La formule complète', 'The complete formula'], tag: ['v = k[A]²[B]', 'rate = k[A]²[B]'], phrases: [
      ['On rassemble tout : la vitesse est égale à k, fois la concentration de {no}NO au carré, fois celle de {cl2}Cl₂.', 'Put it all together: the rate equals k, times the concentration of {no}NO squared, times that of {cl2}Cl₂.'],
      ['[k:{k}k] est la constante de vitesse. Elle ne dépend pas des concentrations, mais elle grandit quand on {chauffe}chauffe.', '[k:{k}k] is the rate constant. It does not depend on the concentrations, but it grows when we {chauffe}heat.'],
      ['Un seul {essai}essai suffit alors pour la calculer. Ici, k vaut {trois}trois.', 'A single {essai}trial is then enough to calculate it. Here, k is {trois}three.']
    ],
      ligne: [['k = 0,0030 ÷ (0,10² × 0,10) = 3,0', 'k = 0.0030 ÷ (0.10² × 0.10) = 3.0'], ['Son unité est ici L²/(mol²·s). Elle change avec l’ordre total.', 'Its unit here is L²/(mol²·s). It changes with the overall order.']],
      question: { q: ['On double les concentrations, à la même température. Que devient k?', 'We double the concentrations, at the same temperature. What happens to k?'], choix: [['elle reste la même', 'it stays the same'], ['elle double', 'it doubles'], ['elle est divisée par 2', 'it is divided by 2']], bon: 0, oui: ['Oui! Seule la vitesse change.', 'Yes! Only the rate changes.'], non: [0, ['Pas tout à fait. k ne dépend pas des concentrations.', 'Not quite. k does not depend on the concentrations.'], ['Pas tout à fait. k ne dépend pas des concentrations.', 'Not quite. k does not depend on the concentrations.']] } },
    { id: 6, titre: ['Prévoir une vitesse', 'Predicting a rate'], tag: ['prévoir', 'predict'], phrases: [
      ['Avec la formule, on prévoit un essai qu’on n’a {jamais}jamais fait. Doublons les {deux}deux gaz.', 'With the formula, we predict a trial that was {jamais}never done. Let us double {deux}both gases.'],
      ['Le NO multiplie la vitesse par {quatre}quatre, et le Cl₂ la multiplie encore par deux. En tout, {huit}huit fois plus vite.', 'The NO multiplies the rate by {quatre}four, and the Cl₂ multiplies it again by two. In all, {huit}eight times as fast.']
    ],
      predis: { avant: 1, vu: [1, 'huit'], q: ['On double NO, d’ordre 2, et Cl₂, d’ordre 1. La vitesse est multipliée par…', 'We double NO, of order 2, and Cl₂, of order 1. The rate is multiplied by…'], choix: [['4', '4'], ['6', '6'], ['8', '8']], bon: 2 },
      ligne: [['3,0 × 0,20² × 0,20 = 0,024 mol/(L·s)', '3.0 × 0.20² × 0.20 = 0.024 mol/(L·s)'], ['L’ordre total est 2 + 1 = 3 : tout doubler donne 2³ = 8.', 'The overall order is 2 + 1 = 3: doubling everything gives 2³ = 8.']],
      question: { q: ['v = k[A][B]. On double [A] et on divise [B] par 2. La vitesse…', 'rate = k[A][B]. We double [A] and divide [B] by 2. The rate…'], choix: [['double', 'doubles'], ['ne change pas', 'does not change'], ['est divisée par 4', 'is divided by 4']], bon: 1, oui: ['Oui! 2 × ½ = 1.', 'Yes! 2 × ½ = 1.'], non: [['Pas tout à fait. Compte aussi l’effet de B.', 'Not quite. Count the effect of B as well.'], 0, ['Pas tout à fait. Multiplie les deux facteurs : 2 et ½.', 'Not quite. Multiply the two factors: 2 and ½.']] } },
    { id: 7, titre: ['La demi-vie', 'Half-life'], tag: ['demi-vie', 'half-life'], phrases: [
      ['À quarante degrés, le peroxyde d’hydrogène perd la {moitie}moitié de ses molécules en six heures.', 'At forty degrees, hydrogen peroxide loses {moitie}half of its molecules in six hours.'],
      ['Six heures plus tard, il en perd encore la moitié : il reste un {quart}quart, puis un {huitieme}huitième.', 'Six hours later, it loses half again: a {quart}quarter is left, then an {huitieme}eighth.'],
      ['Une {demi}demi-vie toujours pareille, c’est la marque de l’[u:{ordre}ordre un].', 'A {demi}half-life that never changes is the mark of [u:{ordre}order one].']
    ],
      predis: { avant: 1, vu: [1, 'quart'], q: ['Il reste la moitié après 6 h. Que reste-t-il après 12 h?', 'Half is left after 6 h. What is left after 12 h?'], choix: [['un quart', 'a quarter'], ['un huitième', 'an eighth'], ['plus rien', 'nothing']], bon: 0 },
      ligne: [['Ordre 1 : la demi-vie ne dépend pas de la concentration.', 'Order 1: the half-life does not depend on the concentration.'], ['La désintégration radioactive suit la même règle.', 'Radioactive decay follows the same rule.']],
      question: { q: ['Une substance disparaît à l’ordre 1, avec une demi-vie de 10 min. Quelle part reste-t-il après 40 min?', 'A substance disappears with order 1 and a half-life of 10 min. What share is left after 40 min?'], choix: [['un quart', 'a quarter'], ['un huitième', 'an eighth'], ['un seizième', 'a sixteenth']], bon: 2, oui: ['Oui! Quatre demi-vies : ½ × ½ × ½ × ½.', 'Yes! Four half-lives: ½ × ½ × ½ × ½.'], non: [['Pas tout à fait. Compte les demi-vies dans 40 min.', 'Not quite. Count the half-lives in 40 min.'], ['Pas tout à fait. Il y a quatre demi-vies, pas trois.', 'Not quite. There are four half-lives, not three.'], 0] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['Des essais où l’on change un seul réactif donnent l’{ordre}ordre pour chacun : zéro, un ou deux.', 'Trials where a single reactant changes give the {ordre}order for each one: zero, one or two.'],
      ['La loi de {loi}vitesse les rassemble avec la constante k. Elle permet de {prevoir}prévoir n’importe quel mélange.', 'The {loi}rate law puts them together with the constant k. It can {prevoir}predict any mixture.']
    ] }
  ],
  buts: [
    ['préparer des essais qui se comparent', 'plan trials that can be compared', 1],
    ['reconnaître un ordre 1 dans des mesures', 'recognize order 1 in measurements', 2],
    ['reconnaître un ordre 2 dans des mesures', 'recognize order 2 in measurements', 3],
    ['expliquer pourquoi l’ordre ne se lit pas dans l’équation', 'explain why the order cannot be read in the equation', 4],
    ['écrire la loi de vitesse et calculer k', 'write the rate law and calculate k', 5],
    ['prévoir l’effet d’un changement de concentration', 'predict the effect of a change in concentration', 6],
    ['utiliser une demi-vie constante', 'use a constant half-life', 7]
  ],
  comprendre: [
    { id: 'programme', titre: ['Pour aller vers l’université', 'Getting ready for university'], html: [
      '<p>Le programme de l’Ontario demande de trouver par l’expérience les facteurs qui changent la vitesse. Il ne demande pas la formule v = k[A]<sup>m</sup>[B]<sup>n</sup>. Cette leçon va un pas plus loin : c’est ce que tu reverras dans un premier cours de chimie à l’université. Demande à ton enseignant ce qui compte pour l’évaluation.</p>',
      '<p>The Ontario curriculum asks you to find by experiment the factors that change the rate. It does not ask for the formula rate = k[A]<sup>m</sup>[B]<sup>n</sup>. This lesson goes one step further: you will see this again in a first chemistry course at university. Ask your teacher what counts for evaluation.</p>'] },
    { id: 'methode', titre: ['Trouver un ordre, pas à pas', 'Finding an order, step by step'], html: [
      '<ol><li>Cherche deux essais où <b>un seul</b> réactif change.</li><li>Divise les deux concentrations. Tu trouves le facteur du réactif.</li><li>Divise les deux vitesses, dans le même sens. Tu trouves le facteur de la vitesse.</li><li>Cherche l’exposant : facteur du réactif <sup>ordre</sup> = facteur de la vitesse.</li></ol><p>Exemple avec 1,5 au lieu de 2 : si [NO] est multipliée par 1,5 et la vitesse par 2,25, l’ordre est 2, car 1,5² = 2,25.</p>',
      '<ol><li>Look for two trials where <b>only one</b> reactant changes.</li><li>Divide the two concentrations. This gives the factor of the reactant.</li><li>Divide the two rates, in the same direction. This gives the factor of the rate.</li><li>Find the exponent: factor of the reactant <sup>order</sup> = factor of the rate.</li></ol><p>Example with 1.5 instead of 2: if [NO] is multiplied by 1.5 and the rate by 2.25, the order is 2, because 1.5² = 2.25.</p>'] },
    { id: 'unites', titre: ['L’unité de k', 'The unit of k'], html: [
      '<p>L’unité de k s’arrange pour que la vitesse soit toujours en mol/(L·s).</p><ul><li>Ordre total 0 : mol/(L·s)</li><li>Ordre total 1 : 1/s</li><li>Ordre total 2 : L/(mol·s)</li><li>Ordre total 3 : L²/(mol²·s)</li></ul><p>Les essais de cette leçon sont calculés avec la loi publiée par OpenStax pour 2 NO + Cl₂, où k = 3,0 L²/(mol²·s).</p>',
      '<p>The unit of k adjusts so that the rate is always in mol/(L·s).</p><ul><li>Overall order 0: mol/(L·s)</li><li>Overall order 1: 1/s</li><li>Overall order 2: L/(mol·s)</li><li>Overall order 3: L²/(mol²·s)</li></ul><p>The trials in this lesson are calculated with the law published by OpenStax for 2 NO + Cl₂, where k = 3.0 L²/(mol²·s).</p>'] }
  ],
  exercices: [
    { type: 'perso', id: 'enquete', titre: ['Trouve les ordres', 'Find the orders'], texte: ['A et B réagissent, mais leurs ordres sont cachés. Choisis les concentrations, mesure la vitesse, puis conclus.', 'A and B react, but their orders are hidden. Choose the concentrations, measure the rate, then conclude.'] },
    { type: 'perso', id: 'tuiles', titre: ['Vois l’ordre', 'See the order'], texte: ['Change l’ordre et la concentration. Chaque carreau représente la vitesse de départ.', 'Change the order and the concentration. Each tile stands for the starting rate.'] },
    { type: 'nommer', titre: ['Les morceaux de la formule', 'The parts of the formula'], texte: ['Choisis le nom du numéro allumé.', 'Choose the name of the lit number.'], image: 'formule', points: [
      [-6.2, 1.9, ['vitesse', 'rate'], ['En mol/(L·s).', 'In mol/(L·s).']],
      [-2.05, 1.9, ['constante de vitesse', 'rate constant'], ['Elle change avec la température.', 'It changes with temperature.']],
      [.75, -1.9, ['concentration de NO', 'concentration of NO'], ['Les crochets veulent dire « concentration en mol/L ».', 'The brackets mean “concentration in mol/L”.']],
      [2.75, 2.2, ['ordre pour NO', 'order for NO'], ['Trouvé par l’expérience, pas dans l’équation.', 'Found by experiment, not in the equation.']],
      [5.4, -1.9, ['concentration de Cl₂', 'concentration of Cl₂'], ['Sans exposant : l’ordre est 1.', 'With no exponent: the order is 1.']]] },
    { type: 'calcul', titre: ['Des mesures à la formule', 'From measurements to the formula'], texte: ['Voici des mesures pour 2 NO + Cl₂ → 2 NOCl. Essai 1 : [NO] = 0,10, [Cl₂] = 0,10, vitesse 0,00300. Essai 2 : 0,10 et 0,15, vitesse 0,00450. Essai 3 : 0,15 et 0,10, vitesse 0,00675.', 'Here are measurements for 2 NO + Cl₂ → 2 NOCl. Trial 1: [NO] = 0.10, [Cl₂] = 0.10, rate 0.00300. Trial 2: 0.10 and 0.15, rate 0.00450. Trial 3: 0.15 and 0.10, rate 0.00675.'], items: [
      { q: ['Entre les essais 1 et 3, par combien la vitesse est-elle multipliée?', 'Between trials 1 and 3, by how much is the rate multiplied?'], rep: 2.25, tol: .005, unite: ['fois', 'times'], explique: ['0,00675 ÷ 0,00300 = 2,25. [NO] est multipliée par 1,5, et 1,5² = 2,25 : l’ordre est 2.', '0.00675 ÷ 0.00300 = 2.25. [NO] is multiplied by 1.5, and 1.5² = 2.25: the order is 2.'] },
      { q: ['Calcule k avec l’essai 2.', 'Calculate k with trial 2.'], rep: 3, tol: .01, unite: ['L²/(mol²·s)', 'L²/(mol²·s)'], explique: ['0,00450 ÷ (0,10² × 0,15) = 0,00450 ÷ 0,00150 = 3,0.', '0.00450 ÷ (0.10² × 0.15) = 0.00450 ÷ 0.00150 = 3.0.'] },
      { q: ['Prévois la vitesse pour [NO] = 0,30 mol/L et [Cl₂] = 0,10 mol/L.', 'Predict the rate for [NO] = 0.30 mol/L and [Cl₂] = 0.10 mol/L.'], rep: .027, tol: .01, unite: ['mol/(L·s)', 'mol/(L·s)'], explique: ['3,0 × 0,30² × 0,10 = 3,0 × 0,090 × 0,10 = 0,027 mol/(L·s).', '3.0 × 0.30² × 0.10 = 3.0 × 0.090 × 0.10 = 0.027 mol/(L·s).'] }] },
    { type: 'trier', titre: ['Quel est l’ordre?', 'What is the order?'], boites: [['ordre 0', 'order 0'], ['ordre 1', 'order 1'], ['ordre 2', 'order 2']], items: [
      [['On double [A], la vitesse double.', 'We double [A], the rate doubles.'], 1, ['2¹ = 2.', '2¹ = 2.']], [['On triple [A], la vitesse est multipliée par 9.', 'We triple [A], the rate is multiplied by 9.'], 2, ['3² = 9.', '3² = 9.']], [['On double [A], rien ne change.', 'We double [A], nothing changes.'], 0, ['2⁰ = 1.', '2⁰ = 1.']], [['On divise [A] par 2, la vitesse est divisée par 4.', 'We divide [A] by 2, the rate is divided by 4.'], 2, ['(½)² = ¼.', '(½)² = ¼.']], [['La demi-vie est toujours la même.', 'The half-life is always the same.'], 1, ['C’est la marque de l’ordre 1.', 'This is the mark of order 1.']], [['A n’agit qu’après l’étape lente.', 'A only acts after the slow step.'], 0, ['Comme CO avec NO₂, à 100 °C.', 'Like CO with NO₂, at 100 °C.']]] },
    { type: 'cartes', titre: ['Le vocabulaire', 'Vocabulary'], items: [
      [['loi de vitesse', 'rate law'], ['formule qui donne la vitesse selon les concentrations', 'formula that gives the rate from the concentrations']],
      [['ordre pour un réactif', 'order for a reactant'], ['l’exposant de sa concentration', 'the exponent of its concentration']],
      [['ordre total', 'overall order'], ['la somme des exposants', 'the sum of the exponents']],
      [['constante de vitesse', 'rate constant'], ['k, qui change avec la température', 'k, which changes with temperature']],
      [['vitesse initiale', 'initial rate'], ['celle qu’on mesure au tout début', 'the one measured at the very start']],
      [['demi-vie', 'half-life'], ['temps pour perdre la moitié du réactif', 'time to lose half of the reactant']]] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['Le coefficient d’un réactif donne toujours son ordre.', 'The coefficient of a reactant always gives its order.'], false, ['L’ordre se trouve par l’expérience.', 'The order is found by experiment.']],
      [['Si on chauffe, k augmente.', 'If we heat, k increases.'], true, ['Plus de chocs dépassent l’énergie d’activation.', 'More collisions exceed the activation energy.']],
      [['Un réactif d’ordre 0 n’est pas nécessaire à la réaction.', 'A reactant of order 0 is not needed for the reaction.'], false, ['Il est consommé, mais après l’étape lente.', 'It is used up, but after the slow step.']],
      [['Une réaction peut être d’ordre 2 pour A et d’ordre 0 pour B.', 'A reaction can be of order 2 for A and of order 0 for B.'], true, ['C’est le cas de NO₂ et CO à 100 °C.', 'This is the case of NO₂ and CO at 100 °C.']]] },
    { type: 'ecrit', titre: ['Explique avec tes mots', 'Explain in your own words'], items: [
      [['NO₂ + CO → NO + CO₂ a pour loi v = k[NO₂]² à 100 °C. Que nous apprend cette loi sur l’étape lente?', 'NO₂ + CO → NO + CO₂ has the law rate = k[NO₂]² at 100 °C. What does this law tell us about the slow step?'], ['L’ordre est 2 pour NO₂ : l’étape lente est une rencontre entre deux molécules de NO₂. L’ordre est 0 pour CO : il n’est pas dans l’étape lente. Il réagit ensuite, à une étape rapide, avec l’intermédiaire NO₃. Une réaction en une seule étape entre NO₂ et CO donnerait plutôt v = k[NO₂][CO], ce qui ne correspond pas aux mesures.', 'The order is 2 for NO₂: the slow step is a meeting of two NO₂ molecules. The order is 0 for CO: it is not in the slow step. It reacts afterwards, in a fast step, with the intermediate NO₃. A single-step reaction between NO₂ and CO would instead give rate = k[NO₂][CO], which does not match the measurements.']]] }
  ],
  quiz: [
    { q: ['[A] double et la vitesse quadruple. L’ordre pour A est…', '[A] doubles and the rate quadruples. The order for A is…'], choix: [['2', '2'], ['1', '1'], ['4', '4']], bon: 0, oui: ['Oui. 2² = 4.', 'Yes. 2² = 4.'], non: ['2, car 2² = 4.', '2, because 2² = 4.'], voir: 3 },
    { q: ['L’ordre d’un réactif se trouve…', 'The order for a reactant is found…'], choix: [['dans l’équation équilibrée', 'in the balanced equation'], ['par l’expérience', 'by experiment'], ['dans le tableau périodique', 'in the periodic table']], bon: 1, oui: ['Oui.', 'Yes.'], non: ['Par l’expérience.', 'By experiment.'], voir: 4 },
    { q: ['v = k[A][B]². L’ordre total est…', 'rate = k[A][B]². The overall order is…'], choix: [['1', '1'], ['2', '2'], ['3', '3']], bon: 2, oui: ['Oui. 1 + 2 = 3.', 'Yes. 1 + 2 = 3.'], non: ['3, car 1 + 2 = 3.', '3, because 1 + 2 = 3.'], voir: 6 },
    { q: ['v = k[A][B]². On double [B] seulement. La vitesse est multipliée par…', 'rate = k[A][B]². We double only [B]. The rate is multiplied by…'], choix: [['2', '2'], ['4', '4'], ['8', '8']], bon: 1, oui: ['Oui. 2² = 4.', 'Yes. 2² = 4.'], non: ['4, car B est d’ordre 2.', '4, because B is of order 2.'], voir: 6 },
    { q: ['Qu’est-ce qui change la valeur de k?', 'What changes the value of k?'], choix: [['la température', 'the temperature'], ['la concentration de A', 'the concentration of A'], ['le volume du flacon', 'the volume of the flask']], bon: 0, oui: ['Oui.', 'Yes.'], non: ['La température.', 'The temperature.'], voir: 5 },
    { q: ['Une substance d’ordre 1 a une demi-vie de 3 h. Que reste-t-il après 9 h?', 'A substance with order 1 has a half-life of 3 h. What is left after 9 h?'], choix: [['un tiers', 'a third'], ['un sixième', 'a sixth'], ['un huitième', 'an eighth']], bon: 2, oui: ['Oui. Trois demi-vies.', 'Yes. Three half-lives.'], non: ['Un huitième : trois demi-vies.', 'An eighth: three half-lives.'], voir: 7 },
    { q: ['Entre deux essais, [A] double et [B] double aussi. Peut-on trouver l’ordre pour A?', 'Between two trials, [A] doubles and [B] doubles too. Can we find the order for A?'], choix: [['oui, c’est le facteur de la vitesse', 'yes, it is the factor of the rate'], ['non, car deux choses ont changé', 'no, because two things changed'], ['oui, c’est toujours 1', 'yes, it is always 1']], bon: 1, oui: ['Oui. On ne peut pas séparer les deux effets.', 'Yes. The two effects cannot be separated.'], non: ['Non : on ne peut pas séparer les deux effets.', 'No: the two effects cannot be separated.'], voir: 1 }
  ],
  loin: [
    { id: 'carbone', titre: ['Dater avec une demi-vie', 'Dating with a half-life'], html: [
      '<p>Le carbone 14 se désintègre à l’ordre 1, avec une demi-vie de 5 730 ans. Un arbre vivant en absorbe sans cesse avec le CO₂. Quand il meurt, il n’en reçoit plus, et la quantité diminue de moitié tous les 5 730 ans. S’il en reste un quart dans une vieille poutre, deux demi-vies ont passé : elle a environ 11 500 ans.</p>',
      '<p>Carbon-14 decays with order 1 and a half-life of 5,730 years. A living tree keeps absorbing it with CO₂. When it dies, it gets no more, and the amount drops by half every 5,730 years. If a quarter is left in an old beam, two half-lives have gone by: it is about 11,500 years old.</p>'] },
    { id: 'zero', titre: ['Quand la surface est pleine', 'When the surface is full'], html: [
      '<p>L’ammoniac se décompose sur du tungstène chaud à une vitesse constante : l’ordre est 0. La réaction se fait seulement sur la surface du métal. Si elle est entièrement couverte, ajouter de l’ammoniac ne sert à rien, car les nouvelles molécules attendent leur tour. C’est comme une file devant trois caisses : une file plus longue ne fait pas sortir les gens plus vite.</p>',
      '<p>Ammonia breaks down on hot tungsten at a constant rate: the order is 0. The reaction happens only on the surface of the metal. If it is completely covered, adding ammonia does not help, because the new molecules wait their turn. It is like a line in front of three checkouts: a longer line does not get people out faster.</p>'] }
  ],
  sources: [
    ['OpenStax, Chemistry 2e, 12.3 Rate Laws', 'https://openstax.org/books/chemistry-2e/pages/12-3-rate-laws'],
    ['OpenStax, Chemistry 2e, 12.4 Integrated Rate Laws', 'https://openstax.org/books/chemistry-2e/pages/12-4-integrated-rate-laws'],
    ['OpenStax, Chemistry, 21.3 Radioactive Decay', 'https://openstax.org/books/chemistry/pages/21-3-radioactive-decay']
  ],
  dire: { fr: { 'NOCl': 'enne o cé elle',}, en: { 'read': 'red' } }
};
