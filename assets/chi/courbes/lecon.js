const LECON = {
  volet: 'E', rang: 160, outils: 'equilibre',
  titre: ['Titrer un acide faible', 'Titrating a weak acid'], court: ['Titrage d’un acide faible', 'Weak acid titration'],
  intro: ['La courbe d’un acide faible n’a ni le même départ, ni le même saut, ni le même pH à l’équivalence.', 'The curve of a weak acid has a different start, a different jump and a different pH at equivalence.'],
  codes: 'E2.2, E2.4',
  vignette: [5, 2, 'trop'],
  couleurs: { f: '#3f49b5', a: '#0f6f55', e: '#c9187a' },
  blocs: [
    [['Comparer les courbes', 'Comparing the curves'], '#cfe0ff', [1, 2]],
    [['Deux points à lire', 'Two points to read'], '#c9efd9', [3, 4, 5]],
    [['Bases et sels', 'Bases and salts'], '#ffe6b8', [6, 7]]
  ],
  scenes: [
    { id: 0, titre: ['Titrer un acide faible', 'Titrating a weak acid'], phrases: [
      ['Voici un acide {fort}fort et un acide {faible}faible.', 'Here are a {fort}strong acid and a {faible}weak acid.'],
      ['Même volume, même {conc}concentration.', 'Same volume, same {conc}concentration.'],
      ['Lequel demandera le plus de {naoh}NaOH?', 'Which one will need more {naoh}NaOH?']
    ] },
    { id: 1, titre: ['Le même volume de NaOH', 'The same volume of NaOH'], tag: ['tous les protons finissent par partir', 'all the protons leave in the end'], phrases: [
      ['Voici la courbe de l’acide {fort}fort. Elle bondit à 25 mL.', 'Here is the curve of the {fort}strong acid. Its jump is at 25 mL.'],
      ['L’acide faible fait son saut au {meme}même volume.', 'The weak acid jumps at the {meme}same volume.'],
      ['Chaque OH⁻ arrache un proton, même à un acide {faible}faible.', 'Each OH⁻ pulls off one proton, even from a {faible}weak acid.']
    ],
      ligne: [['CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O', 'CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O'], ['Le volume à l’équivalence dépend des moles, pas de la force.', 'The volume at equivalence depends on moles, not on strength.']],
      predis: { avant: 1, vu: [1, 'meme'], q: ['Où sera le saut de l’acide faible?', 'Where will the jump of the weak acid be?'], choix: [['avant 25 mL', 'before 25 mL'], ['après 25 mL', 'after 25 mL'], ['à 25 mL aussi', 'at 25 mL too']], bon: 2 },
      question: { q: ['0,0020 mol de HCl et 0,0020 mol de CH₃COOH. Lequel demande le plus de NaOH?', '0.0020 mol of HCl and 0.0020 mol of CH₃COOH. Which needs more NaOH?'], choix: [['autant l’un que l’autre', 'both the same'], ['HCl', 'HCl'], ['CH₃COOH', 'CH₃COOH']], bon: 0, oui: ['Oui! 0,0020 mol dans les deux cas.', 'Yes! 0.0020 mol in both cases.'], non: [0, ['Pas tout à fait. Il a autant de protons à donner que l’autre.', 'Not quite. It has as many protons to give as the other.'], ['Pas tout à fait. Il en donne peu à l’eau, mais tous à OH⁻.', 'Not quite. It gives few to water, but all of them to OH⁻.']] } },
    { id: 2, titre: ['Le départ et la zone tampon', 'The start and the buffer zone'], tag: ['HA et A⁻ ensemble', 'HA and A⁻ together'], phrases: [
      ['L’acide faible part de plus haut : pH {depart}2,9 au lieu de 1.', 'The weak acid starts higher: pH {depart}2.9 instead of 1.'],
      ['Puis la courbe devient presque {plate}plate.', 'Then the curve becomes almost {plate}flat.'],
      ['Il y a alors de l’acide et de sa base : c’est un {tampon}tampon.', 'By then there is some acid and some of its base: it is a {tampon}buffer.']
    ],
      ligne: [['Zone tampon : le mélange contient HA et A⁻.', 'Buffer zone: the mixture contains HA and A⁻.'], ['Le pH y change lentement.', 'The pH changes slowly there.']],
      question: { q: ['Pourquoi la courbe est-elle presque plate vers 12 mL?', 'Why is the curve almost flat around 12 mL?'], choix: [['le NaOH ne réagit plus', 'the NaOH no longer reacts'], ['le mélange est un tampon', 'the mixture is a buffer'], ['l’acide est épuisé', 'the acid has run out']], bon: 1, oui: ['Oui! Il contient HA et A⁻.', 'Yes! It contains HA and A⁻.'], non: [['Pas tout à fait. Il transforme HA en A⁻.', 'Not quite. It turns HA into A⁻.'], 0, ['Pas tout à fait. Il en reste la moitié.', 'Not quite. Half of it is left.']] } },
    { id: 3, titre: ['La demi-équivalence', 'The half-equivalence point'], tag: ['pH = −log K~a~', 'pH = −log K~a~'], phrases: [
      ['À la moitié du volume, la {moitie}moitié de l’acide est devenue sa base.', 'At half the volume, {moitie}half of the acid has become its base.'],
      ['Il y en a donc {autant}autant de l’un que de l’autre.', 'So there is as {autant}much of one as of the other.'],
      ['Alors [H₃O⁺] est égale à {ka}K~a~ : on la lit sur la courbe.', 'Then [H₃O⁺] equals {ka}K~a~: we can read it off the curve.']
    ],
      ligne: [['À 12,5 mL, pH = 4,74, donc K~a~ = 1,8 × 10⁻⁵.', 'At 12.5 mL, pH = 4.74, so K~a~ = 1.8 × 10⁻⁵.'], ['C’est une façon de mesurer K~a~ au laboratoire.', 'This is a way to measure K~a~ in the lab.']],
      question: { q: ['L’équivalence est à 30 mL. À quel volume lis-tu −log K~a~?', 'Equivalence is at 30 mL. At what volume do you read −log K~a~?'], choix: [['0 mL', '0 mL'], ['30 mL', '30 mL'], ['15 mL', '15 mL']], bon: 2, oui: ['Oui! À la moitié.', 'Yes! Halfway.'], non: [['Pas tout à fait. Il n’y a pas encore de A⁻.', 'Not quite. There is no A⁻ yet.'], ['Pas tout à fait. Il n’y a plus de HA.', 'Not quite. There is no HA left.'], 0] } },
    { id: 4, titre: ['Le pH à l’équivalence', 'The pH at equivalence'], tag: ['plus grand que 7', 'above 7'], phrases: [
      ['À l’équivalence, il ne reste que la base {conj}conjuguée, l’acétate.', 'At equivalence, only the {conj}conjugate base is left: acetate.'],
      ['Elle prend quelques protons à l’eau et forme des {oh}OH⁻.', 'It takes a few protons from water and forms {oh}OH⁻.'],
      ['Le pH n’est donc pas de 7, mais de {huit}8,7.', 'So the pH is not 7, but {huit}8.7.']
    ],
      ligne: [['CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻', 'CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻'], ['Acide faible et base forte : pH plus grand que 7.', 'Weak acid and strong base: pH above 7.']],
      predis: { avant: 1, vu: [2, 'huit'], q: ['Il ne reste que de l’acétate. Quel sera le pH?', 'Only acetate is left. What will the pH be?'], choix: [['exactement 7', 'exactly 7'], ['plus grand que 7', 'above 7'], ['plus petit que 7', 'below 7']], bon: 1 },
      question: { q: ['On titre HF avec du NaOH. Quel ion rend la solution basique à l’équivalence?', 'We titrate HF with NaOH. Which ion makes the solution basic at equivalence?'], choix: [['F⁻', 'F⁻'], ['Na⁺', 'Na⁺'], ['H₃O⁺', 'H₃O⁺']], bon: 0, oui: ['Oui! C’est la base conjuguée de HF.', 'Yes! It is the conjugate base of HF.'], non: [0, ['Pas tout à fait. Na⁺ est spectateur.', 'Not quite. Na⁺ is a spectator.'], ['Pas tout à fait. Il rendrait la solution acide.', 'Not quite. It would make the solution acidic.']] } },
    { id: 5, titre: ['Un saut plus petit', 'A smaller jump'], tag: ['bien choisir l’indicateur', 'choose the indicator carefully'], phrases: [
      ['Maintenant, le saut devient plus {petit}petit, entre 7 et 11 environ.', 'The jump is now {petit}smaller, from about 7 to 11.'],
      ['La {phph}phénolphtaléine vire dedans : elle convient.', '{phph}Phenolphthalein changes within it: it works.'],
      ['Le méthylorange vire beaucoup {trop}trop tôt.', 'Methyl orange changes far {trop}too early.']
    ],
      ligne: [['L’indicateur doit virer près du pH de l’équivalence.', 'The indicator must change near the equivalence pH.'], ['Acide faible et NaOH : phénolphtaléine.', 'Weak acid and NaOH: phenolphthalein.']],
      question: { q: ['Avec le méthylorange, on s’arrêterait vers 5 mL au lieu de 25. Que dirait le calcul?', 'With methyl orange, we would stop around 5 mL instead of 25. What would the calculation say?'], choix: [['la bonne concentration', 'the right concentration'], ['une concentration trop petite', 'a concentration that is too low'], ['une concentration trop grande', 'a concentration that is too high']], bon: 1, oui: ['Oui! Moins de NaOH versé, donc moins de moles calculées.', 'Yes! Less NaOH poured, so fewer moles calculated.'], non: [['Pas tout à fait. Le volume lu serait faux.', 'Not quite. The volume read would be wrong.'], 0, ['Pas tout à fait. n = C × V : avec un petit V, n est petit.', 'Not quite. n = C × V: with a small V, n is small.']] } },
    { id: 6, titre: ['Titrer une base faible', 'Titrating a weak base'], tag: ['la courbe descend', 'the curve goes down'], phrases: [
      ['Titrons maintenant de l’ammoniac avec du {hcl}HCl.', 'Now let us titrate ammonia with {hcl}HCl.'],
      ['Le pH part de 11 et {descend}descend.', 'The pH starts at 11 and {descend}goes down.'],
      ['À l’équivalence, il reste NH₄⁺, un acide faible : le pH est de {cinq}5,3.', 'At equivalence, NH₄⁺ is left, a weak acid: the pH is {cinq}5.3.']
    ],
      ligne: [['NH₃ + H₃O⁺ → NH₄⁺ + H₂O', 'NH₃ + H₃O⁺ → NH₄⁺ + H₂O'], ['Base faible et acide fort : pH plus petit que 7.', 'Weak base and strong acid: pH below 7.']],
      question: { q: ['Que lit-on à la demi-équivalence de cette courbe?', 'What do we read at half-equivalence on this curve?'], choix: [['le pH 7', 'pH 7'], ['−log K~a~ de NH₄⁺', '−log K~a~ of NH₄⁺'], ['−log K~a~ de HCl', '−log K~a~ of HCl']], bon: 1, oui: ['Oui! Il y a autant de NH₃ que de NH₄⁺ : pH 9,25.', 'Yes! There is as much NH₃ as NH₄⁺: pH 9.25.'], non: [['Pas tout à fait. Le mélange contient NH₃ et NH₄⁺ en parts égales.', 'Not quite. The mixture contains equal parts of NH₃ and NH₄⁺.'], 0, ['Pas tout à fait. HCl est un acide fort.', 'Not quite. HCl is a strong acid.']] } },
    { id: 7, titre: ['Les sels ne sont pas tous neutres', 'Not all salts are neutral'], tag: ['regarder d’où vient chaque ion', 'look at where each ion comes from'], phrases: [
      ['À l’équivalence, il reste toujours un {sel}sel dans l’eau.', 'At equivalence, a {sel}salt is always left in the water.'],
      ['NaCl est {neutre}neutre : ses ions viennent d’un acide fort et d’une base forte.', 'NaCl is {neutre}neutral: its ions come from a strong acid and a strong base.'],
      ['L’acétate de sodium est {basique}basique. Le chlorure d’ammonium est {acide}acide.', 'Sodium acetate is {basique}basic. Ammonium chloride is {acide}acidic.']
    ],
      ligne: [['Base conjuguée d’un acide faible : solution basique.', 'Conjugate base of a weak acid: basic solution.'], ['Acide conjugué d’une base faible : solution acide.', 'Conjugate acid of a weak base: acidic solution.']],
      question: { q: ['Comment est une solution de NaF?', 'What is a solution of NaF like?'], choix: [['neutre', 'neutral'], ['acide', 'acidic'], ['basique', 'basic']], bon: 2, oui: ['Oui! F⁻ est la base conjuguée de HF, un acide faible.', 'Yes! F⁻ is the conjugate base of HF, a weak acid.'], non: [['Pas tout à fait. F⁻ prend des protons à l’eau.', 'Not quite. F⁻ takes protons from water.'], ['Pas tout à fait. F⁻ prend des protons, il n’en donne pas.', 'Not quite. F⁻ takes protons; it does not give any.'], 0] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['Le volume à l’équivalence donne la {conc}concentration.', 'The volume at equivalence gives the {conc}concentration.'],
      ['Le pH à la moitié donne {ka}K~a~.', 'The pH at the halfway point gives {ka}K~a~.'],
      ['Le pH à l’équivalence dépend du {sel}sel formé.', 'The pH at equivalence depends on the {sel}salt formed.']
    ] }
  ],
  buts: [
    ['comparer la courbe d’un acide faible à celle d’un acide fort', 'compare the curve of a weak acid with that of a strong acid', 2],
    ['trouver K~a~ sur une courbe de titrage', 'find K~a~ on a titration curve', 3],
    ['expliquer et calculer le pH à l’équivalence', 'explain and calculate the pH at equivalence', 4],
    ['choisir un indicateur pour un acide faible', 'choose an indicator for a weak acid', 5],
    ['prédire si un sel est acide, basique ou neutre', 'predict whether a salt is acidic, basic or neutral', 7]
  ],
  comprendre: [
    { id: 'quatre', titre: ['Quatre calculs pour une courbe', 'Four calculations for one curve'], html: [
      '<p>25,0 mL de CH₃COOH à 0,100 mol/L, avec du NaOH à 0,100 mol/L.</p><div class="defile"><table><thead><tr><th>NaOH versé</th><th>Ce qu’il y a</th><th>Le calcul</th><th>pH</th></tr></thead><tbody><tr><td>0 mL</td><td>HA</td><td>acide faible : √(K~a~ × 0,100)</td><td>2,87</td></tr><tr><td>10,0 mL</td><td>1,50 mmol de HA, 1,00 mmol de A⁻</td><td>tampon : K~a~ × 1,50 ÷ 1,00</td><td>4,57</td></tr><tr><td>25,0 mL</td><td>A⁻ à 0,0500 mol/L</td><td>base faible : √(K~b~ × 0,0500)</td><td>8,72</td></tr><tr><td>30,0 mL</td><td>0,50 mmol de OH⁻ en trop</td><td>base forte : 0,50 ÷ 55,0</td><td>11,96</td></tr></tbody></table></div>',
      '<p>25.0 mL of 0.100 mol/L CH₃COOH, with 0.100 mol/L NaOH.</p><div class="defile"><table><thead><tr><th>NaOH poured</th><th>What is there</th><th>The calculation</th><th>pH</th></tr></thead><tbody><tr><td>0 mL</td><td>HA</td><td>weak acid: √(K~a~ × 0.100)</td><td>2.87</td></tr><tr><td>10.0 mL</td><td>1.50 mmol of HA, 1.00 mmol of A⁻</td><td>buffer: K~a~ × 1.50 ÷ 1.00</td><td>4.57</td></tr><tr><td>25.0 mL</td><td>0.0500 mol/L A⁻</td><td>weak base: √(K~b~ × 0.0500)</td><td>8.72</td></tr><tr><td>30.0 mL</td><td>0.50 mmol of extra OH⁻</td><td>strong base: 0.50 ÷ 55.0</td><td>11.96</td></tr></tbody></table></div>'] },
    { id: 'equi', titre: ['Le pH à l’équivalence, pas à pas', 'The pH at equivalence, step by step'], html: [
      '<ol><li>Les moles : 2,50 mmol de HA sont devenues 2,50 mmol de A⁻.</li><li>Le volume total : 25,0 + 25,0 = 50,0 mL. Donc [A⁻] = 0,0500 mol/L.</li><li>La base faible : K~b~ = 10⁻¹⁴ ÷ (1,8 × 10⁻⁵) = 5,6 × 10⁻¹⁰.</li><li>[OH⁻] = √(5,6 × 10⁻¹⁰ × 0,0500) = 5,3 × 10⁻⁶ mol/L. pOH = 5,28, donc pH = 8,72.</li></ol>',
      '<ol><li>The moles: 2.50 mmol of HA became 2.50 mmol of A⁻.</li><li>The total volume: 25.0 + 25.0 = 50.0 mL. So [A⁻] = 0.0500 mol/L.</li><li>The weak base: K~b~ = 10⁻¹⁴ ÷ (1.8 × 10⁻⁵) = 5.6 × 10⁻¹⁰.</li><li>[OH⁻] = √(5.6 × 10⁻¹⁰ × 0.0500) = 5.3 × 10⁻⁶ mol/L. pOH = 5.28, so pH = 8.72.</li></ol>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Croire que l’équivalence est toujours à pH 7.</b> C’est vrai seulement pour un acide fort avec une base forte.</li><li><b>Croire qu’un acide faible demande moins de base.</b> Il en demande autant, à nombre de moles égal.</li><li><b>Oublier le volume total.</b> À l’équivalence, la solution est diluée : ici, deux fois.</li><li><b>Confondre équivalence et demi-équivalence.</b> K~a~ se lit à la moitié du volume.</li></ul>',
      '<ul><li><b>Thinking equivalence is always at pH 7.</b> That is only true for a strong acid with a strong base.</li><li><b>Thinking a weak acid needs less base.</b> It needs the same amount, for equal moles.</li><li><b>Forgetting the total volume.</b> At equivalence, the solution is diluted: twofold here.</li><li><b>Mixing up equivalence and half-equivalence.</b> K~a~ is read at half the volume.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'courbe', titre: ['Parcours la courbe', 'Travel along the curve'], texte: ['Choisis un mélange, puis verse. Regarde ce que contient l’erlenmeyer à chaque moment.', 'Choose a mixture, then pour. See what the flask contains at each moment.'] },
    { type: 'perso', id: 'ka', titre: ['Quel est cet acide?', 'Which acid is this?'], texte: ['Trouve l’équivalence, puis la demi-équivalence. Lis −log K~a~ et nomme l’acide.', 'Find the equivalence point, then the half-equivalence point. Read −log K~a~ and name the acid.'] },
    { type: 'trier', titre: ['Acide, basique ou neutre?', 'Acidic, basic or neutral?'], texte: ['Chaque sel est dissous dans l’eau.', 'Each salt is dissolved in water.'], boites: [['acide', 'acidic'], ['neutre', 'neutral'], ['basique', 'basic']], items: [
      [['KNO₃', 'KNO₃'], 1, ['Ses ions viennent de KOH et de HNO₃, tous deux forts.', 'Its ions come from KOH and HNO₃, both strong.']],
      [['NaCN', 'NaCN'], 2, ['CN⁻ est la base conjuguée de HCN, un acide faible.', 'CN⁻ is the conjugate base of HCN, a weak acid.']],
      [['NH₄NO₃', 'NH₄NO₃'], 0, ['NH₄⁺ est un acide faible, NO₃⁻ ne fait rien.', 'NH₄⁺ is a weak acid, NO₃⁻ does nothing.']],
      [['KBr', 'KBr'], 1, ['Ses ions viennent de KOH et de HBr, tous deux forts.', 'Its ions come from KOH and HBr, both strong.']],
      [['Na₂CO₃', 'Na₂CO₃'], 2, ['CO₃²⁻ est la base conjuguée de HCO₃⁻.', 'CO₃²⁻ is the conjugate base of HCO₃⁻.']],
      [['NH₄Cl', 'NH₄Cl'], 0, ['NH₄⁺ donne quelques protons à l’eau.', 'NH₄⁺ gives a few protons to water.']]] },
    { type: 'calcul', titre: ['Tes calculs', 'Your calculations'], items: [
      { q: ['À la demi-équivalence, un acide inconnu a un pH de 4,20. Calcule K~a~, en 10⁻⁵.', 'At half-equivalence, an unknown acid has a pH of 4.20. Calculate K~a~, in 10⁻⁵.'], rep: 6.3, tol: .02, unite: ['× 10⁻⁵', '× 10⁻⁵'], explique: ['K~a~ = 10⁻⁴·²⁰ = 6,3 × 10⁻⁵.', 'K~a~ = 10⁻⁴·²⁰ = 6.3 × 10⁻⁵.'] },
      { q: ['20,0 mL de HCOOH à 0,200 mol/L sont titrés par du NaOH à 0,200 mol/L. K~b~ de HCOO⁻ = 5,6 × 10⁻¹¹. Calcule le pH à l’équivalence.', '20.0 mL of 0.200 mol/L HCOOH is titrated with 0.200 mol/L NaOH. K~b~ of HCOO⁻ = 5.6 × 10⁻¹¹. Calculate the pH at equivalence.'], rep: 8.37, tol: .002, unite: ['', ''], explique: ['[HCOO⁻] = 0,100 mol/L. [OH⁻] = √(5,6 × 10⁻¹¹ × 0,100) = 2,4 × 10⁻⁶ mol/L. pOH = 5,63, donc pH = 8,37.', '[HCOO⁻] = 0.100 mol/L. [OH⁻] = √(5.6 × 10⁻¹¹ × 0.100) = 2.4 × 10⁻⁶ mol/L. pOH = 5.63, so pH = 8.37.'] },
      { q: ['25,0 mL de vinaigre dilué demandent 21,0 mL de NaOH à 0,100 mol/L. Calcule la concentration de l’acide acétique.', '25.0 mL of diluted vinegar needs 21.0 mL of 0.100 mol/L NaOH. Calculate the acetic acid concentration.'], rep: .084, tol: .006, unite: ['mol/L', 'mol/L'], explique: ['2,10 mmol ÷ 25,0 mL = 0,0840 mol/L. L’acide est faible, mais le calcul est le même.', '2.10 mmol ÷ 25.0 mL = 0.0840 mol/L. The acid is weak, but the calculation is the same.'] }] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['À l’équivalence d’un acide faible, il n’y a plus d’ions dans l’eau.', 'At the equivalence point of a weak acid, there are no ions left in the water.'], false, ['Il reste le sel : Na⁺ et la base conjuguée.', 'The salt remains: Na⁺ and the conjugate base.']],
      [['Plus l’acide est faible, plus le saut est petit.', 'The weaker the acid, the smaller the jump.'], true, ['Il part de plus haut, donc il lui reste moins à monter.', 'It starts higher, so it has less left to rise.']],
      [['Le bleu de bromothymol est le meilleur choix pour titrer l’acide acétique, car il vire vers pH 7.', 'Bromothymol blue is the best choice to titrate acetic acid because it changes near pH 7.'], false, ['L’équivalence est à pH 8,7 : la phénolphtaléine est meilleure.', 'Equivalence is at pH 8.7: phenolphthalein is better.']]] }
  ],
  quiz: [
    { q: ['Un acide fort et un acide faible ont le même nombre de moles. Qu’ont leurs courbes en commun?', 'A strong acid and a weak acid have the same number of moles. What do their curves share?'], choix: [['le pH de départ', 'the starting pH'], ['le volume à l’équivalence', 'the volume at equivalence'], ['le pH à l’équivalence', 'the pH at equivalence']], bon: 1, oui: ['Oui. Il faut autant de OH⁻.', 'Yes. They need the same amount of OH⁻.'], non: ['Le volume à l’équivalence.', 'The volume at equivalence.'], voir: 1 },
    { q: ['Que contient l’erlenmeyer dans la zone tampon?', 'What does the flask contain in the buffer zone?'], choix: [['HA et A⁻', 'HA and A⁻'], ['seulement A⁻', 'only A⁻'], ['des OH⁻ en trop', 'extra OH⁻']], bon: 0, oui: ['Oui. Une partie de HA est devenue A⁻.', 'Yes. Part of HA has become A⁻.'], non: ['HA et A⁻', 'HA and A⁻'], voir: 2 },
    { q: ['L’équivalence est à 40 mL, et le pH est de 3,7 à 20 mL. Que vaut −log K~a~?', 'Equivalence is at 40 mL, and the pH is 3.7 at 20 mL. What is −log K~a~?'], choix: [['7,4', '7.4'], ['1,85', '1.85'], ['3,7', '3.7']], bon: 2, oui: ['Oui. 20 mL est la demi-équivalence.', 'Yes. 20 mL is the half-equivalence point.'], non: ['3,7 : 20 mL est la demi-équivalence.', '3.7: 20 mL is the half-equivalence point.'], voir: 3 },
    { q: ['Pourquoi le pH est-il plus grand que 7 à l’équivalence d’un acide faible?', 'Why is the pH above 7 at the equivalence point of a weak acid?'], choix: [['il y a trop de NaOH', 'there is too much NaOH'], ['Na⁺ est une base', 'Na⁺ is a base'], ['la base conjuguée prend des protons à l’eau', 'the conjugate base takes protons from water']], bon: 2, oui: ['Oui. Elle forme un peu de OH⁻.', 'Yes. It forms a little OH⁻.'], non: ['La base conjuguée prend des protons à l’eau.', 'The conjugate base takes protons from water.'], voir: 4 },
    { q: ['Quel indicateur pour l’acide acétique et NaOH?', 'Which indicator for acetic acid and NaOH?'], choix: [['la phénolphtaléine, 8,2 à 10', 'phenolphthalein, 8.2 to 10'], ['le méthylorange, 3,1 à 4,4', 'methyl orange, 3.1 to 4.4'], ['les deux conviennent', 'both work']], bon: 0, oui: ['Oui. L’équivalence est à 8,7.', 'Yes. Equivalence is at 8.7.'], non: ['La phénolphtaléine : l’équivalence est à 8,7.', 'Phenolphthalein: equivalence is at 8.7.'], voir: 5 },
    { q: ['On titre NH₃ avec HCl. Comment est le pH à l’équivalence?', 'We titrate NH₃ with HCl. What is the pH at equivalence like?'], choix: [['égal à 7', 'equal to 7'], ['plus petit que 7', 'below 7'], ['plus grand que 7', 'above 7']], bon: 1, oui: ['Oui. NH₄⁺ est un acide faible.', 'Yes. NH₄⁺ is a weak acid.'], non: ['Plus petit que 7, à cause de NH₄⁺.', 'Below 7, because of NH₄⁺.'], voir: 6 },
    { q: ['Quel sel donne une solution basique?', 'Which salt gives a basic solution?'], choix: [['KCl', 'KCl'], ['NH₄Cl', 'NH₄Cl'], ['CH₃COONa', 'CH₃COONa']], bon: 2, oui: ['Oui. CH₃COO⁻ est une base faible.', 'Yes. CH₃COO⁻ is a weak base.'], non: ['CH₃COONa, car CH₃COO⁻ est une base faible.', 'CH₃COONa, because CH₃COO⁻ is a weak base.'], voir: 7 },
    { q: ['Une courbe part de pH 1 et passe par 7 à l’équivalence. Quel est l’acide?', 'A curve starts at pH 1 and goes through 7 at equivalence. What is the acid?'], choix: [['un acide fort', 'a strong acid'], ['un acide faible', 'a weak acid'], ['on ne peut pas savoir', 'we cannot tell']], bon: 0, oui: ['Oui. Avec une base forte, l’équivalence est à 7.', 'Yes. With a strong base, equivalence is at 7.'], non: ['Un acide fort.', 'A strong acid.'], voir: 4 }
  ],
  loin: [
    { id: 'fromage', titre: ['Titrer le lait pour faire du fromage', 'Titrating milk to make cheese'], html: [
      '<p>À l’Université de Guelph, on enseigne aux fromagers à titrer le lait : du NaOH à 0,1 mol/L, quelques gouttes de phénolphtaléine, et on s’arrête quand un rose pâle tient 30 secondes. Le résultat s’exprime en pourcentage d’acide lactique, environ 0,12 à 0,25 % pour du lait frais. Quand les bactéries se mettent au travail, elles fabriquent de l’acide lactique : une hausse de 0,005 à 0,010 % en une demi-heure ou une heure montre qu’elles sont actives. Au début, ce titrage voit mieux le changement que le pH, car il compte aussi les protons retenus par les protéines et les sels du lait.</p>', '<p>At the University of Guelph, cheese makers learn to titrate milk: 0.1 mol/L NaOH, a few drops of phenolphthalein, and we stop when a pale pink lasts 30 seconds. The result is given as a percentage of lactic acid, about 0.12 to 0.25% for fresh milk. When the bacteria get to work, they make lactic acid: a rise of 0.005 to 0.010% within half an hour to an hour shows they are active. At first, this titration sees the change better than pH does, because it also counts the protons held by the proteins and salts in milk.</p>'] },
    { id: 'deux', titre: ['Deux protons, deux sauts', 'Two protons, two jumps'], html: [
      '<p>Certains acides peuvent donner deux protons : on les appelle diprotiques. Leur ionisation se fait en deux étapes, et la deuxième constante est toujours plus petite. Pour H₂CO₃, K~a~ vaut 4,3 × 10⁻⁷ pour le premier proton et 4,7 × 10⁻¹¹ pour le second. Quand les deux constantes sont très différentes et qu’aucune n’est trop petite, la courbe de titrage montre deux sauts, un pour chaque proton, et le second demande le double du volume du premier.</p>',
      '<p>Some acids can give two protons: they are called diprotic. They ionize in two steps, and the second constant is always smaller. For H₂CO₃, K~a~ is 4.3 × 10⁻⁷ for the first proton and 4.7 × 10⁻¹¹ for the second. When the two constants are very different and neither is too small, the titration curve shows two jumps, one for each proton, and the second one comes at twice the volume of the first.</p>'] }
  ],
  sources: [
    ['OpenStax, Chemistry 2e, 14.7 Acid-Base Titrations', 'https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations'],
    ['OpenStax, Chemistry 2e, 14.4 Hydrolysis of Salts', 'https://openstax.org/books/chemistry-2e/pages/14-4-hydrolysis-of-salts'],
    ['OpenStax, Chemistry 2e, 14.5 Polyprotic Acids', 'https://openstax.org/books/chemistry-2e/pages/14-5-polyprotic-acids'],
    ['Université de Guelph, Cheese Making Technology e-Book, Titratable Acidity', 'https://books.lib.uoguelph.ca/cheesemakingtechnologyebook/chapter/titratable-acidity/']
  ],
  dire: { fr: { 'NaOH': 'enne-a-o-hache', 'NaCl': 'enne-a-cé-elle', 'mL': 'millilitres' }, en: { '[H₃O⁺]': 'H 3 O plus', 'mL': 'millilitres' } }
};
