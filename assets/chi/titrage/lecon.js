const LECON = {
  volet: 'E', rang: 150, outils: 'equilibre',
  titre: ['Le titrage acide-base', 'Acid-base titration'], court: ['Titrage acide-base', 'Acid-base titration'],
  intro: ['Goutte après goutte, on neutralise un acide pour trouver sa concentration.', 'Drop by drop, we neutralize an acid to find its concentration.'],
  codes: 'E2.2, E2.4, E2.5',
  vignette: [1, 2, 'indic'],
  couleurs: { h: '#c2262e', o: '#1f55e0', e: '#c9187a' },
  blocs: [
    [['Le principe', 'The idea'], '#cfe0ff', [1, 2, 3]],
    [['Le calcul et la courbe', 'The calculation and the curve'], '#ffe6b8', [4, 5]],
    [['Un bon titrage', 'A good titration'], '#c9efd9', [6, 7]]
  ],
  scenes: [
    { id: 0, titre: ['Le titrage acide-base', 'Acid-base titration'], phrases: [
      ['Voici 20 mL d’acide chlorhydrique. Quelle est sa {conc}concentration?', 'Here is 20 mL of hydrochloric acid. What is its {conc}concentration?'],
      ['On ne peut pas {compter}compter ses ions un par un.', 'We cannot {compter}count its ions one by one.'],
      ['Mais on peut les {neutre}neutraliser, goutte par goutte.', 'But we can {neutre}neutralize them, drop by drop.']
    ] },
    { id: 1, titre: ['Le montage', 'The setup'], tag: ['une solution connue, une inconnue', 'one known solution, one unknown'], phrases: [
      ['La {burette}burette contient du NaOH. Sa concentration est {connue}connue.', 'The {burette}burette contains NaOH. Its concentration is {connue}known.'],
      ['L’{erlen}erlenmeyer contient 20,0 mL de l’acide {inconnu}inconnu.', 'The {erlen}flask contains 20.0 mL of the {inconnu}unknown acid.'],
      ['On y ajoute quelques gouttes d’un {indic}indicateur coloré.', 'We add a few drops of a colour {indic}indicator.']
    ],
      ligne: [['Burette : solution titrante, de concentration connue.', 'Burette: the titrant, whose concentration is known.'], ['Erlenmeyer : volume exact de l’acide, et un indicateur.', 'Flask: an exact volume of acid, and an indicator.']],
      question: { q: ['Que faut-il connaître avant de commencer?', 'What must we know before starting?'], choix: [['le pH de l’acide', 'the pH of the acid'], ['le volume exact d’acide et la concentration du NaOH', 'the exact volume of acid and the NaOH concentration'], ['la concentration de l’acide', 'the acid concentration']], bon: 1, oui: ['Oui! Le reste se mesure ou se calcule.', 'Yes! The rest is measured or calculated.'], non: [['Pas tout à fait. On n’en a pas besoin pour ce calcul.', 'Not quite. It is not needed for this calculation.'], 0, ['Pas tout à fait. C’est ce qu’on cherche.', 'Not quite. That is what we are looking for.']] } },
    { id: 2, titre: ['Ce qui se passe dans l’erlenmeyer', 'What happens in the flask'], tag: ['un pour un', 'one for one'], phrases: [
      ['Chaque ion {oh}OH⁻ qui tombe neutralise un ion H₃O⁺.', 'Each {oh}OH⁻ ion that falls neutralizes one H₃O⁺ ion.'],
      ['Ils forment de l’{eau}eau.', 'They form {eau}water.'],
      ['Les ions sodium et chlorure restent {spect}spectateurs.', 'The sodium and chloride ions remain {spect}spectators.']
    ],
      ligne: [['H₃O⁺ + OH⁻ → 2 H₂O', 'H₃O⁺ + OH⁻ → 2 H₂O'], ['Na⁺ et Cl⁻ ne réagissent pas.', 'Na⁺ and Cl⁻ do not react.']],
      question: { q: ['On ajoute 1 mmol de NaOH à 3 mmol de HCl. Que reste-t-il?', 'We add 1 mmol of NaOH to 3 mmol of HCl. What is left?'], choix: [['2 mmol de H₃O⁺', '2 mmol of H₃O⁺'], ['4 mmol de H₃O⁺', '4 mmol of H₃O⁺'], ['2 mmol de OH⁻', '2 mmol of OH⁻']], bon: 0, oui: ['Oui! 3 − 1 = 2.', 'Yes! 3 − 1 = 2.'], non: [0, ['Pas tout à fait. OH⁻ enlève des H₃O⁺.', 'Not quite. OH⁻ removes H₃O⁺.'], ['Pas tout à fait. L’acide est encore en excès.', 'Not quite. The acid is still in excess.']] } },
    { id: 3, titre: ['Le point d’équivalence', 'The equivalence point'], tag: ['autant de OH⁻ que de H₃O⁺', 'as much OH⁻ as H₃O⁺'], phrases: [
      ['Au point d’équivalence, on a versé {autant}autant de OH⁻ qu’il y avait de H₃O⁺.', 'At the equivalence point, we have poured as {autant}much OH⁻ as there was H₃O⁺.'],
      ['La goutte suivante fait changer la {couleur}couleur.', 'The next drop makes the {couleur}colour change.'],
      ['On s’{arrete}arrête et on lit le volume versé.', 'We {arrete}stop and read the volume poured.']
    ],
      ligne: [['Équivalence : n(OH⁻) versé = n(H₃O⁺) de départ.', 'Equivalence: n(OH⁻) poured = n(H₃O⁺) at the start.'], ['Le changement de couleur s’appelle le point de virage.', 'The colour change is called the end point.']],
      question: { q: ['Au point d’équivalence, que contient l’erlenmeyer?', 'At the equivalence point, what is in the flask?'], choix: [['des H₃O⁺ en trop', 'extra H₃O⁺'], ['des OH⁻ en trop', 'extra OH⁻'], ['de l’eau, Na⁺ et Cl⁻', 'water, Na⁺ and Cl⁻']], bon: 2, oui: ['Oui! C’est de l’eau salée.', 'Yes! It is salt water.'], non: [['Pas tout à fait. Ils ont tous réagi.', 'Not quite. They have all reacted.'], ['Pas tout à fait. Il y en a tout juste assez.', 'Not quite. There is just enough.'], 0] } },
    { id: 4, titre: ['Le calcul', 'The calculation'], tag: ['n = C × V', 'n = C × V'], phrases: [
      ['On a versé {vol}25,0 mL de NaOH à 0,100 mol/L.', 'We poured {vol}25.0 mL of 0.100 mol/L NaOH.'],
      ['Cela fait {moles}2,50 millimoles de OH⁻.', 'That is {moles}2.50 millimoles of OH⁻.'],
      ['Il y avait donc {meme}autant de H₃O⁺ dans les 20,0 mL d’acide.', 'So there was the {meme}same amount of H₃O⁺ in the 20.0 mL of acid.'],
      ['On {divise}divise : la concentration est de {rep}0,125 mol/L.', 'We {divise}divide: the concentration is {rep}0.125 mol/L.']
    ],
      ligne: [['0,100 mol/L × 0,0250 L = 2,50 × 10⁻³ mol', '0.100 mol/L × 0.0250 L = 2.50 × 10⁻³ mol'], ['2,50 × 10⁻³ mol ÷ 0,0200 L = 0,125 mol/L', '2.50 × 10⁻³ mol ÷ 0.0200 L = 0.125 mol/L']],
      question: { q: ['10,0 mL de HCl demandent 20,0 mL de NaOH à 0,100 mol/L. Quelle est la concentration du HCl?', '10.0 mL of HCl needs 20.0 mL of 0.100 mol/L NaOH. What is the HCl concentration?'], choix: [['0,0500 mol/L', '0.0500 mol/L'], ['0,200 mol/L', '0.200 mol/L'], ['0,100 mol/L', '0.100 mol/L']], bon: 1, oui: ['Oui! Deux fois moins de volume, donc deux fois plus concentré.', 'Yes! Half the volume, so twice as concentrated.'], non: [['Pas tout à fait. Tu as divisé par le mauvais volume.', 'Not quite. You divided by the wrong volume.'], 0, ['Pas tout à fait. Les volumes sont différents.', 'Not quite. The volumes are different.']] } },
    { id: 5, titre: ['La courbe de titrage', 'The titration curve'], tag: ['un saut à l’équivalence', 'a jump at equivalence'], phrases: [
      ['Traçons le pH selon le {volume}volume de NaOH versé.', 'Let us plot the pH against the {volume}volume of NaOH poured.'],
      ['Au début, il ne monte {peu}presque pas.', 'At first it {peu}hardly rises.'],
      ['Puis, autour de 25 mL, il {bondit}bondit de 3 à 11 en un seul millilitre.', 'Then, around 25 mL, it {bondit}jumps from 3 to 11 within a single millilitre.'],
      ['Au milieu du saut, le pH est de {sept}7.', 'In the middle of the jump, the pH is {sept}7.']
    ],
      ligne: [['Le point d’équivalence est au milieu du saut.', 'The equivalence point is in the middle of the jump.'], ['Acide fort et base forte : pH 7 à l’équivalence.', 'Strong acid and strong base: pH 7 at equivalence.']],
      predis: { avant: 2, vu: [2, 'bondit'], q: ['On approche de 25 mL. Que va faire le pH?', 'We are getting close to 25 mL. What will the pH do?'], choix: [['bondir d’un coup', 'jump suddenly'], ['continuer lentement', 'keep rising slowly'], ['redescendre', 'go back down']], bon: 0 },
      question: { q: ['Pourquoi le pH de l’équivalence est-il de 7 ici?', 'Why is the pH 7 at equivalence here?'], choix: [['il ne reste que de l’eau et des ions spectateurs', 'only water and spectator ions remain'], ['l’indicateur est neutre', 'the indicator is neutral'], ['le NaOH est neutre', 'NaOH is neutral']], bon: 0, oui: ['Oui! Ni H₃O⁺ ni OH⁻ en trop.', 'Yes! No extra H₃O⁺ or OH⁻.'], non: [0, ['Pas tout à fait. L’indicateur montre seulement le pH.', 'Not quite. The indicator only shows the pH.'], ['Pas tout à fait. NaOH est une base forte.', 'Not quite. NaOH is a strong base.']] } },
    { id: 6, titre: ['Choisir l’indicateur', 'Choosing the indicator'], tag: ['il doit virer dans le saut', 'it must change in the jump'], phrases: [
      ['Chaque indicateur change de couleur dans son propre {domaine}domaine de pH.', 'Each indicator changes colour in its own pH {domaine}range.'],
      ['Ce domaine doit tomber dans le {saut}saut.', 'That range must fall within the {saut}jump.'],
      ['Ici, le saut va de 3 à 11 : les trois {grand}conviennent.', 'Here, the jump goes from 3 to 11: all three {grand}work.']
    ],
      ligne: [['Méthylorange 3,1 à 4,4. Bleu de bromothymol 6,0 à 7,6. Phénolphtaléine 8,2 à 10.', 'Methyl orange 3.1 to 4.4. Bromothymol blue 6.0 to 7.6. Phenolphthalein 8.2 to 10.'], ['Avec un acide faible, il faudra choisir avec plus de soin.', 'With a weak acid, we will have to choose more carefully.']],
      question: { q: ['Un saut va de pH 7 à pH 11. Quel indicateur prends-tu?', 'A jump goes from pH 7 to pH 11. Which indicator do you use?'], choix: [['le méthylorange', 'methyl orange'], ['aucun ne convient', 'none works'], ['la phénolphtaléine', 'phenolphthalein']], bon: 2, oui: ['Oui! Elle vire entre 8,2 et 10, dans le saut.', 'Yes! It changes between 8.2 and 10, within the jump.'], non: [['Pas tout à fait. Il vire vers pH 4, bien avant.', 'Not quite. It changes near pH 4, well before.'], ['Pas tout à fait. Cherche un domaine entre 7 et 11.', 'Not quite. Look for a range between 7 and 11.'], 0] } },
    { id: 7, titre: ['Un titrage précis', 'A precise titration'], tag: ['lire, ralentir, recommencer', 'read, slow down, repeat'], phrases: [
      ['Lis la burette au bas du {menisque}ménisque, les yeux à la même hauteur.', 'Read the burette at the bottom of the {menisque}meniscus, with your eyes level.'],
      ['Près de la fin, verse {goutte}goutte à goutte.', 'Near the end, pour {goutte}drop by drop.'],
      ['Recommence jusqu’à obtenir {trois}trois volumes presque égaux, puis prends la {moyenne}moyenne.', 'Repeat until you get {trois}three almost equal volumes, then take the {moyenne}average.']
    ],
      ligne: [['Volume versé = lecture finale − lecture initiale.', 'Volume poured = final reading − initial reading.'], ['Le premier essai, rapide, donne seulement une idée.', 'The first, quick trial only gives an idea.']],
      question: { q: ['La burette indique 1,20 mL au début et 26,20 mL à la fin. Quel volume a-t-on versé?', 'The burette reads 1.20 mL at the start and 26.20 mL at the end. What volume was poured?'], choix: [['27,40 mL', '27.40 mL'], ['25,00 mL', '25.00 mL'], ['26,20 mL', '26.20 mL']], bon: 1, oui: ['Oui! 26,20 − 1,20.', 'Yes! 26.20 − 1.20.'], non: [['Pas tout à fait. Il faut soustraire.', 'Not quite. We must subtract.'], 0, ['Pas tout à fait. La burette n’était pas à zéro.', 'Not quite. The burette was not at zero.']] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['On verse une base connue jusqu’à l’{equi}équivalence.', 'We pour a known base until {equi}equivalence.'],
      ['Alors, les quantités de H₃O⁺ et de OH⁻ sont {egales}égales.', 'Then the amounts of H₃O⁺ and OH⁻ are {egales}equal.'],
      ['Avec les deux volumes, on {calcule}calcule la concentration inconnue.', 'With the two volumes, we {calcule}calculate the unknown concentration.']
    ] }
  ],
  buts: [
    ['nommer les parties du montage et leur rôle', 'name the parts of the setup and what they do', 1],
    ['expliquer le point d’équivalence', 'explain the equivalence point', 3],
    ['calculer une concentration à partir d’un titrage', 'calculate a concentration from a titration', 4],
    ['lire une courbe de titrage', 'read a titration curve', 5],
    ['choisir un indicateur', 'choose an indicator', 6]
  ],
  comprendre: [
    { id: 'ph', titre: ['Le pH à chaque moment', 'The pH at each moment'], html: [
      '<p>20,0 mL de HCl à 0,125 mol/L, soit 2,50 mmol. Le NaOH est à 0,100 mol/L. À chaque fois : combien reste-t-il, et dans quel volume total?</p><div class="defile"><table><thead><tr><th>NaOH versé</th><th>En excès</th><th>Volume total</th><th>pH</th></tr></thead><tbody><tr><td>0 mL</td><td>2,50 mmol de H₃O⁺</td><td>20,0 mL</td><td>0,90</td></tr><tr><td>10,0 mL</td><td>1,50 mmol de H₃O⁺</td><td>30,0 mL</td><td>1,30</td></tr><tr><td>24,5 mL</td><td>0,05 mmol de H₃O⁺</td><td>44,5 mL</td><td>2,95</td></tr><tr><td>25,0 mL</td><td>rien</td><td>45,0 mL</td><td>7,00</td></tr><tr><td>25,5 mL</td><td>0,05 mmol de OH⁻</td><td>45,5 mL</td><td>11,04</td></tr></tbody></table></div>',
      '<p>20.0 mL of 0.125 mol/L HCl, which is 2.50 mmol. The NaOH is 0.100 mol/L. Each time: how much is left, and in what total volume?</p><div class="defile"><table><thead><tr><th>NaOH poured</th><th>In excess</th><th>Total volume</th><th>pH</th></tr></thead><tbody><tr><td>0 mL</td><td>2.50 mmol of H₃O⁺</td><td>20.0 mL</td><td>0.90</td></tr><tr><td>10.0 mL</td><td>1.50 mmol of H₃O⁺</td><td>30.0 mL</td><td>1.30</td></tr><tr><td>24.5 mL</td><td>0.05 mmol of H₃O⁺</td><td>44.5 mL</td><td>2.95</td></tr><tr><td>25.0 mL</td><td>nothing</td><td>45.0 mL</td><td>7.00</td></tr><tr><td>25.5 mL</td><td>0.05 mmol of OH⁻</td><td>45.5 mL</td><td>11.04</td></tr></tbody></table></div>'] },
    { id: 'mots', titre: ['Le vocabulaire', 'The vocabulary'], html: [
      '<ul><li><b>Solution titrante</b> : la solution de concentration connue, dans la burette.</li><li><b>Point d’équivalence</b> : le moment où les deux quantités sont exactement celles de l’équation.</li><li><b>Point de virage</b> : le moment où l’indicateur change de couleur. On choisit l’indicateur pour que les deux tombent presque au même volume.</li></ul>',
      '<ul><li><b>Titrant</b>: the solution of known concentration, in the burette.</li><li><b>Equivalence point</b>: the moment when both amounts are exactly those of the equation.</li><li><b>End point</b>: the moment when the indicator changes colour. We choose the indicator so that both fall at almost the same volume.</li></ul>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Oublier l’équation.</b> H₂SO₄ donne deux protons : il faut deux NaOH pour un H₂SO₄.</li><li><b>Laisser les volumes en mL dans n = C × V.</b> Mets-les en litres, ou compte en millimoles.</li><li><b>Dépasser le virage.</b> Un rose foncé veut dire trop de base : le premier rose pâle qui reste suffit.</li><li><b>S’inquiéter de l’eau de rinçage.</b> Ajouter de l’eau dans l’erlenmeyer ne change pas la quantité d’acide.</li></ul>',
      '<ul><li><b>Forgetting the equation.</b> H₂SO₄ gives two protons: it takes two NaOH for one H₂SO₄.</li><li><b>Leaving volumes in mL in n = C × V.</b> Put them in litres, or count in millimoles.</li><li><b>Going past the end point.</b> A dark pink means too much base: the first pale pink that stays is enough.</li><li><b>Worrying about rinse water.</b> Adding water to the flask does not change the amount of acid.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'titre', titre: ['Fais ton titrage', 'Do your own titration'], texte: ['Verse le NaOH, trouve le point de virage, puis calcule la concentration de l’acide.', 'Pour the NaOH, find the end point, then calculate the acid concentration.'] },
    { type: 'perso', id: 'indicateur', titre: ['Quel indicateur?', 'Which indicator?'], texte: ['Regarde à quel volume chaque indicateur vire, avec des solutions concentrées ou diluées.', 'See at what volume each indicator changes, with concentrated or dilute solutions.'] },
    { type: 'nommer', titre: ['Le montage de titrage', 'The titration setup'], texte: ['Place chaque nom sur le bon numéro.', 'Place each name on the right number.'], image: 'montage', cadre: [14, 9.6], points: [
      [0, 2.6, ['burette', 'burette'], ['Elle mesure le volume versé.', 'It measures the volume poured.']],
      [.42, -.2, ['robinet', 'stopcock'], ['Il règle le débit, jusqu’à une goutte à la fois.', 'It controls the flow, down to one drop at a time.']],
      [-2.46, -1.4, ['support', 'stand'], ['Il tient la burette bien droite.', 'It holds the burette upright.']],
      [0, -3.0, ['erlenmeyer', 'Erlenmeyer flask'], ['Sa forme permet d’agiter sans éclabousser.', 'Its shape lets you swirl without splashing.']]] },
    { type: 'ordre', titre: ['Les étapes d’un titrage', 'The steps of a titration'], texte: ['Du début à la fin.', 'From start to finish.'], items: [
      ['Mesurer 20,0 mL d’acide avec une pipette', 'Measure 20.0 mL of acid with a pipette'], ['Ajouter l’indicateur', 'Add the indicator'], ['Noter la lecture initiale de la burette', 'Record the initial burette reading'], ['Verser le NaOH en agitant', 'Pour the NaOH while swirling'], ['S’arrêter au premier rose qui reste', 'Stop at the first pink that stays'], ['Noter la lecture finale', 'Record the final reading']] },
    { type: 'calcul', titre: ['Tes calculs', 'Your calculations'], items: [
      { q: ['25,00 mL de HCl demandent 18,75 mL de NaOH à 0,120 mol/L. Calcule la concentration du HCl.', '25.00 mL of HCl needs 18.75 mL of 0.120 mol/L NaOH. Calculate the HCl concentration.'], rep: .09, tol: .006, unite: ['mol/L', 'mol/L'], explique: ['0,120 × 18,75 = 2,25 mmol. 2,25 mmol ÷ 25,00 mL = 0,0900 mol/L.', '0.120 × 18.75 = 2.25 mmol. 2.25 mmol ÷ 25.00 mL = 0.0900 mol/L.'] },
      { q: ['10,0 mL de H₂SO₄ demandent 24,0 mL de NaOH à 0,100 mol/L. Chaque H₂SO₄ donne deux protons. Calcule la concentration du H₂SO₄.', '10.0 mL of H₂SO₄ needs 24.0 mL of 0.100 mol/L NaOH. Each H₂SO₄ gives two protons. Calculate the H₂SO₄ concentration.'], rep: .12, tol: .008, unite: ['mol/L', 'mol/L'], explique: ['2,40 mmol de OH⁻, donc 1,20 mmol de H₂SO₄. 1,20 ÷ 10,0 = 0,120 mol/L.', '2.40 mmol of OH⁻, so 1.20 mmol of H₂SO₄. 1.20 ÷ 10.0 = 0.120 mol/L.'] },
      { q: ['On verse 15,0 mL de NaOH à 0,100 mol/L dans 25,0 mL de HCl à 0,100 mol/L. Calcule le pH.', 'We pour 15.0 mL of 0.100 mol/L NaOH into 25.0 mL of 0.100 mol/L HCl. Calculate the pH.'], rep: 1.60, tol: .01, unite: ['', ''], explique: ['Il reste 2,50 − 1,50 = 1,00 mmol de H₃O⁺ dans 40,0 mL : 0,0250 mol/L. pH = 1,60.', '2.50 − 1.50 = 1.00 mmol of H₃O⁺ remains in 40.0 mL: 0.0250 mol/L. pH = 1.60.'] }] }
  ],
  quiz: [
    { q: ['Où met-on la solution de concentration connue?', 'Where do we put the solution of known concentration?'], choix: [['dans l’erlenmeyer', 'in the flask'], ['dans la burette', 'in the burette'], ['dans la pipette', 'in the pipette']], bon: 1, oui: ['Oui. C’est la solution titrante.', 'Yes. It is the titrant.'], non: ['Dans la burette, d’habitude.', 'In the burette, usually.'], voir: 1 },
    { q: ['Quelle est la vraie réaction entre HCl et NaOH?', 'What is the actual reaction between HCl and NaOH?'], choix: [['H₃O⁺ + OH⁻ → 2 H₂O', 'H₃O⁺ + OH⁻ → 2 H₂O'], ['Na⁺ + Cl⁻ → NaCl(s)', 'Na⁺ + Cl⁻ → NaCl(s)'], ['Na⁺ + H₂O → NaOH', 'Na⁺ + H₂O → NaOH']], bon: 0, oui: ['Oui. Na⁺ et Cl⁻ restent dans l’eau.', 'Yes. Na⁺ and Cl⁻ stay in the water.'], non: ['H₃O⁺ + OH⁻ → 2 H₂O', 'H₃O⁺ + OH⁻ → 2 H₂O'], voir: 2 },
    { q: ['Qu’est-ce que le point d’équivalence?', 'What is the equivalence point?'], choix: [['le moment où la burette est vide', 'when the burette is empty'], ['le moment où les volumes sont égaux', 'when the volumes are equal'], ['le moment où n(OH⁻) = n(H₃O⁺)', 'when n(OH⁻) = n(H₃O⁺)']], bon: 2, oui: ['Oui. Ce sont les moles qui comptent, pas les volumes.', 'Yes. Moles matter, not volumes.'], non: ['Le moment où n(OH⁻) = n(H₃O⁺).', 'When n(OH⁻) = n(H₃O⁺).'], voir: 3 },
    { q: ['On verse 30,0 mL de NaOH à 0,200 mol/L. Combien de moles de OH⁻?', 'We pour 30.0 mL of 0.200 mol/L NaOH. How many moles of OH⁻?'], choix: [['6,00 mol', '6.00 mol'], ['0,150 mol', '0.150 mol'], ['0,00600 mol', '0.00600 mol']], bon: 2, oui: ['Oui. 0,200 × 0,0300.', 'Yes. 0.200 × 0.0300.'], non: ['0,00600 mol : le volume se met en litres.', '0.00600 mol: the volume goes in litres.'], voir: 4 },
    { q: ['Que montre le saut d’une courbe de titrage?', 'What does the jump in a titration curve show?'], choix: [['le point d’équivalence', 'the equivalence point'], ['une erreur de mesure', 'a measuring error'], ['la fin du NaOH', 'the end of the NaOH']], bon: 0, oui: ['Oui. Il est au milieu du saut.', 'Yes. It is in the middle of the jump.'], non: ['Le point d’équivalence.', 'The equivalence point.'], voir: 5 },
    { q: ['Quel est le pH à l’équivalence pour HCl et NaOH?', 'What is the pH at equivalence for HCl and NaOH?'], choix: [['3', '3'], ['7', '7'], ['11', '11']], bon: 1, oui: ['Oui. Il ne reste que de l’eau salée.', 'Yes. Only salt water remains.'], non: ['7', '7'], voir: 5 },
    { q: ['Comment choisit-on un indicateur?', 'How do we choose an indicator?'], choix: [['sa couleur est jolie', 'its colour is pretty'], ['il vire toujours à pH 7', 'it always changes at pH 7'], ['il vire dans le saut de pH', 'it changes within the pH jump']], bon: 2, oui: ['Oui. Alors le virage tombe à l’équivalence.', 'Yes. Then the end point falls at equivalence.'], non: ['Il doit virer dans le saut de pH.', 'It must change within the pH jump.'], voir: 6 },
    { q: ['Essais : 25,9 mL, 25,1 mL, 25,0 mL et 25,2 mL. Quel volume utilises-tu?', 'Trials: 25.9 mL, 25.1 mL, 25.0 mL and 25.2 mL. Which volume do you use?'], choix: [['25,1 mL', '25.1 mL'], ['25,3 mL', '25.3 mL'], ['25,9 mL', '25.9 mL']], bon: 0, oui: ['Oui. La moyenne des trois volumes proches.', 'Yes. The average of the three close volumes.'], non: ['25,1 mL : on laisse de côté l’essai trop différent.', '25.1 mL: we leave out the trial that is too different.'], voir: 7 }
  ],
  loin: [
    { id: 'vinaigre', titre: ['Mesurer un vinaigre au 18e siècle', 'Measuring vinegar in the 18th century'], html: [
      '<p>Bien avant les burettes modernes, on mesurait la force d’un vinaigre en y ajoutant du carbonate de potassium, un peu à la fois. Tant qu’il restait de l’acide, le mélange faisait des bulles de CO₂. Quand les bulles s’arrêtaient, tout l’acide avait réagi. Plus il avait fallu de carbonate, plus le vinaigre était fort. C’était déjà un titrage : la fin des bulles jouait le rôle de l’indicateur.</p>',
      '<p>Long before modern burettes, the strength of a vinegar was measured by adding potassium carbonate a little at a time. As long as acid was left, the mixture made bubbles of CO₂. When the bubbling stopped, all the acid had reacted. The more carbonate it took, the stronger the vinegar. It was already a titration: the end of the bubbles played the part of the indicator.</p>'] },
    { id: 'chou', titre: ['Un indicateur dans la cuisine', 'An indicator in the kitchen'], html: [
      '<p>Beaucoup de pigments de fruits, de feuilles et de pétales changent de couleur avec le pH. Le plus connu est celui du chou rouge : son jus devient rouge ou rose dans un acide, reste violet en milieu neutre et passe au bleu puis au vert dans une base. Un indicateur de laboratoire fait la même chose : sa molécule est elle-même un acide faible, et les formes HA et A⁻ n’ont pas la même couleur.</p>',
      '<p>Many pigments in fruits, leaves and petals change colour with pH. The best known is in red cabbage: its juice turns red or pink in an acid, stays purple when neutral, and goes blue then green in a base. A laboratory indicator does the same: its molecule is itself a weak acid, and the HA and A⁻ forms do not have the same colour.</p>'] }
  ],
  sources: [
    ['OpenStax, Chemistry 2e, 4.5 Quantitative Chemical Analysis', 'https://openstax.org/books/chemistry-2e/pages/4-5-quantitative-chemical-analysis'],
    ['OpenStax, Chemistry 2e, 14.7 Acid-Base Titrations', 'https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations'],
    ['Royal Horticultural Society, Red cabbage indicator', 'https://www.rhs.org.uk/education-learning/school-gardening/resources/curriculum-linked/red-cabbage-indicator'],
    ['Royal Society of Chemistry, Making a pH indicator using red cabbage', 'https://edu.rsc.org/experiments/making-a-ph-indicator-using-red-cabbage/422.article']
  ],
  dire: { fr: { 'NaOH': 'enne-a-o-hache', 'mol/L': 'mole par litre', 'mL': 'millilitres' }, en: { 'mol/L': 'moles per litre', 'mL': 'millilitres' } }
};
