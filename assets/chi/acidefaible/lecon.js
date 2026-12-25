const LECON = {
  volet: 'E', rang: 130, outils: 'equilibre',
  titre: ['Acides et bases faibles', 'Weak acids and weak bases'], court: ['Acides faibles, K~a~ et K~b~', 'Weak acids, K~a~ and K~b~'],
  intro: ['Un acide faible garde presque tous ses protons. K~a~ dit combien il en donne.', 'A weak acid keeps almost all its protons. K~a~ says how many it gives.'],
  codes: 'E1.4, E1.6, E2.3',
  vignette: [1, 1, 'une'],
  couleurs: { x: '#c9187a', a: '#0f6f55', h: '#c2262e', o: '#1f55e0' },
  blocs: [
    [['Fort ou faible', 'Strong or weak'], '#ffe6b8', [1, 2]],
    [['Calculer un pH', 'Calculating a pH'], '#cfe0ff', [3, 4, 5]],
    [['Les bases', 'The bases'], '#c9efd9', [6, 7]]
  ],
  scenes: [
    { id: 0, titre: ['Acides et bases faibles', 'Weak acids and weak bases'], phrases: [
      ['Voici deux acides à la même {conc}concentration.', 'Here are two acids at the same {conc}concentration.'],
      ['Le premier a un pH de {un}1. Le second, un pH de {deux}2,9.', 'The first has a pH of {un}1. The second, a pH of {deux}2.9.'],
      ['Pourquoi le second donne-t-il si {peu}peu de H₃O⁺?', 'Why does the second one give so {peu}little H₃O⁺?']
    ] },
    { id: 1, titre: ['Tout donner, ou presque rien', 'Giving everything, or almost nothing'], tag: ['faible ne veut pas dire dilué', 'weak does not mean dilute'], phrases: [
      ['HCl est un acide fort : {toutes}toutes ses molécules donnent leur proton.', 'HCl is a strong acid: {toutes}all its molecules give their proton.'],
      ['L’acide acétique est faible : sur 75 molécules, {une}une seule a donné le sien.', 'Acetic acid is weak: out of 75 molecules, only {une}one has given its proton.'],
      ['Faible ne veut pas dire {dilue}dilué. Les deux solutions sont aussi concentrées.', 'Weak does not mean {dilue}dilute. Both solutions are just as concentrated.']
    ],
      ligne: [['Fort : 100 % ionisé. Faible : une petite partie.', 'Strong: 100% ionized. Weak: a small part.'], ['À 0,10 mol/L, l’acide acétique est ionisé à 1,3 %.', 'At 0.10 mol/L, acetic acid is 1.3% ionized.']],
      question: { q: ['Que trouve-t-on surtout dans une solution d’acide acétique?', 'What is there mostly in an acetic acid solution?'], choix: [['des ions acétate', 'acetate ions'], ['des ions H₃O⁺', 'H₃O⁺ ions'], ['des molécules entières', 'whole molecules']], bon: 2, oui: ['Oui! Presque toutes gardent leur proton.', 'Yes! Almost all of them keep their proton.'], non: [['Pas tout à fait. Il s’en forme très peu.', 'Not quite. Very few form.'], ['Pas tout à fait. Il y en a autant que d’acétate : très peu.', 'Not quite. There are as many as acetate ions: very few.'], 0] } },
    { id: 2, titre: ['La constante K~a~', 'The constant K~a~'], tag: ['petite K~a~, acide faible', 'small K~a~, weak acid'], phrases: [
      ['Un acide faible est en {eq}équilibre avec ses ions.', 'A weak acid is in {eq}equilibrium with its ions.'],
      ['Sa constante s’appelle {ka}K~a~ : les ions en haut, l’acide en {bas}bas.', 'Its constant is called {ka}K~a~: the ions on top, the acid at the {bas}bottom.'],
      ['Plus K~a~ est {petite}petite, plus l’acide est faible.', 'The {petite}smaller K~a~ is, the weaker the acid.']
    ],
      ligne: [['K~a~ = [H₃O⁺][A⁻] ÷ [HA]', 'K~a~ = [H₃O⁺][A⁻] ÷ [HA]'], ['L’eau n’y figure pas : c’est le solvant.', 'Water is left out: it is the solvent.']],
      question: { q: ['HF : K~a~ = 6,4 × 10⁻⁴. HCN : K~a~ = 4,9 × 10⁻¹⁰. Lequel est le plus faible?', 'HF: K~a~ = 6.4 × 10⁻⁴. HCN: K~a~ = 4.9 × 10⁻¹⁰. Which one is weaker?'], choix: [['HCN', 'HCN'], ['HF', 'HF'], ['les deux autant', 'both equally']], bon: 0, oui: ['Oui! Sa K~a~ est la plus petite.', 'Yes! Its K~a~ is the smallest.'], non: [0, ['Pas tout à fait. Compare les exposants : −10 est plus petit que −4.', 'Not quite. Compare the exponents: −10 is smaller than −4.'], ['Pas tout à fait. Les deux K~a~ sont très différentes.', 'Not quite. The two K~a~ values are very different.']] } },
    { id: 3, titre: ['Le tableau IVÉ d’un acide', 'The ICE table of an acid'], tag: ['x = [H₃O⁺]', 'x = [H₃O⁺]'], phrases: [
      ['On part de {dix}0,10 mol/L d’acide acétique, sans aucun ion.', 'We start with {dix}0.10 mol/L acetic acid and no ions.'],
      ['Une partie, {x}x, donne son proton.', 'A part, {x}x, gives its proton.'],
      ['Il se forme donc {xx}x de H₃O⁺ et x d’acétate.', 'So {xx}x of H₃O⁺ and x of acetate form.'],
      ['Il {reste}reste 0,10 − x d’acide.', 'There is 0.10 − x of acid {reste}left.']
    ],
      ligne: [['K~a~ = x² ÷ (0,10 − x)', 'K~a~ = x² ÷ (0.10 − x)'], ['Trouver x, c’est trouver le pH.', 'Finding x means finding the pH.']],
      question: { q: ['Pourquoi [H₃O⁺] et [CH₃COO⁻] sont-elles égales?', 'Why are [H₃O⁺] and [CH₃COO⁻] equal?'], choix: [['par hasard', 'by chance'], ['chaque proton donné laisse un acétate', 'each proton given leaves one acetate'], ['l’eau est neutre', 'water is neutral']], bon: 1, oui: ['Oui! Les deux ions naissent ensemble.', 'Yes! The two ions are born together.'], non: [['Pas tout à fait. Regarde l’équation : 1 pour 1.', 'Not quite. Look at the equation: 1 for 1.'], 0, ['Pas tout à fait. Regarde ce que donne chaque molécule d’acide.', 'Not quite. Look at what each acid molecule gives.']] } },
    { id: 4, titre: ['Trouver x, puis le pH', 'Finding x, then the pH'], tag: ['x² = K~a~ × C', 'x² = K~a~ × C'], phrases: [
      ['Ici, x est très petit : {reste}0,10 − x vaut presque 0,10.', 'Here, x is very small: {reste}0.10 − x is almost 0.10.'],
      ['Donc x au carré égale {ka}K~a~ fois 0,10.', 'So x squared equals {ka}K~a~ times 0.10.'],
      ['On prend la {racine}racine carrée, puis le logarithme.', 'We take the square {racine}root, then the logarithm.'],
      ['Le pH vaut {ph}2,87.', 'The pH is {ph}2.87.']
    ],
      ligne: [['x = √(1,8 × 10⁻⁵ × 0,10) = 1,3 × 10⁻³ mol/L', 'x = √(1.8 × 10⁻⁵ × 0.10) = 1.3 × 10⁻³ mol/L'], ['Vérifie : x vaut moins de 5 % de 0,10.', 'Check: x is less than 5% of 0.10.']],
      question: { q: ['Un acide a K~a~ = 1,0 × 10⁻⁶ et C = 0,010 mol/L. Que vaut son pH?', 'An acid has K~a~ = 1.0 × 10⁻⁶ and C = 0.010 mol/L. What is its pH?'], choix: [['8,00', '8.00'], ['2,00', '2.00'], ['4,00', '4.00']], bon: 2, oui: ['Oui! x = √(10⁻⁸) = 10⁻⁴.', 'Yes! x = √(10⁻⁸) = 10⁻⁴.'], non: [['Pas tout à fait. Il manque la racine carrée.', 'Not quite. The square root is missing.'], ['Pas tout à fait. Ce serait un acide fort.', 'Not quite. That would be a strong acid.'], 0] } },
    { id: 5, titre: ['Le pourcentage d’ionisation', 'Percent ionization'], tag: ['diluer ionise davantage', 'diluting ionizes more'], phrases: [
      ['Le pourcentage d’ionisation, c’est {x}x divisé par la concentration de départ.', 'The percent ionization is {x}x divided by the starting concentration.'],
      ['Pour l’acide acétique à 0,10 mol/L, c’est {un}1,3 %.', 'For 0.10 mol/L acetic acid, it is {un}1.3%.'],
      ['Si on {dilue}dilue cent fois, il monte à {treize}13 %.', 'If we {dilue}dilute it a hundred times, it rises to {treize}13%.'],
      ['L’eau ajoutée déplace l’équilibre vers les {ions}ions.', 'The added water shifts the equilibrium towards the {ions}ions.']
    ],
      ligne: [['% = x ÷ C × 100', '% = x ÷ C × 100'], ['K~a~ ne change pas, mais le pourcentage, oui.', 'K~a~ does not change, but the percentage does.']],
      predis: { avant: 2, vu: [2, 'treize'], q: ['On dilue l’acide cent fois. Que fait le pourcentage d’ionisation?', 'We dilute the acid a hundred times. What does the percent ionization do?'], choix: [['il baisse', 'it goes down'], ['il monte', 'it goes up'], ['il ne change pas', 'it does not change']], bon: 1 },
      question: { q: ['Un acide à 0,20 mol/L a [H₃O⁺] = 0,0040 mol/L. Quel est son pourcentage d’ionisation?', 'A 0.20 mol/L acid has [H₃O⁺] = 0.0040 mol/L. What is its percent ionization?'], choix: [['2,0 %', '2.0%'], ['0,40 %', '0.40%'], ['50 %', '50%']], bon: 0, oui: ['Oui! 0,0040 ÷ 0,20 × 100.', 'Yes! 0.0040 ÷ 0.20 × 100.'], non: [0, ['Pas tout à fait. Il faut diviser par 0,20.', 'Not quite. We must divide by 0.20.'], ['Pas tout à fait. Tu as divisé à l’envers.', 'Not quite. You divided the wrong way round.']] } },
    { id: 6, titre: ['Les bases faibles et K~b~', 'Weak bases and K~b~'], tag: ['x = [OH⁻]', 'x = [OH⁻]'], phrases: [
      ['L’ammoniac est une base faible : il prend {peu}peu de protons à l’eau.', 'Ammonia is a weak base: it takes {peu}few protons from water.'],
      ['Sa constante s’appelle {kb}K~b~, et x est maintenant la concentration de {oh}OH⁻.', 'Its constant is called {kb}K~b~, and x is now the concentration of {oh}OH⁻.'],
      ['On trouve donc le {poh}pOH, puis le pH : environ {onze}11,1.', 'So we find the {poh}pOH, then the pH: about {onze}11.1.']
    ],
      ligne: [['NH₃ + H₂O ⇌ NH₄⁺ + OH⁻, K~b~ = 1,8 × 10⁻⁵', 'NH₃ + H₂O ⇌ NH₄⁺ + OH⁻, K~b~ = 1.8 × 10⁻⁵'], ['Même méthode que pour un acide, puis 14 − pOH.', 'Same method as for an acid, then 14 − pOH.']],
      question: { q: ['Pour une base faible, x = 1,0 × 10⁻⁴ mol/L. Que vaut le pH?', 'For a weak base, x = 1.0 × 10⁻⁴ mol/L. What is the pH?'], choix: [['4,00', '4.00'], ['7,00', '7.00'], ['10,00', '10.00']], bon: 2, oui: ['Oui! pOH = 4,00, donc pH = 10,00.', 'Yes! pOH = 4.00, so pH = 10.00.'], non: [['Pas tout à fait. C’est le pOH.', 'Not quite. That is the pOH.'], ['Pas tout à fait. Une base a un pH plus grand que 7.', 'Not quite. A base has a pH above 7.'], 0] } },
    { id: 7, titre: ['K~a~ et K~b~ sont liées', 'K~a~ and K~b~ are linked'], tag: ['K~a~ × K~b~ = K~eau~', 'K~a~ × K~b~ = K~w~'], phrases: [
      ['Pour une paire conjuguée, K~a~ × K~b~ = {keau}10⁻¹⁴.', 'For a conjugate pair, K~a~ × K~b~ = {keau}10⁻¹⁴.'],
      ['Si l’une est {grande}grande, l’autre est {petite}petite.', 'If one is {grande}large, the other is {petite}small.'],
      ['Les tables ne donnent souvent que {ka}K~a~. Tu calcules K~b~ avec une {division}division.', 'Tables often only give {ka}K~a~. You find K~b~ with one {division}division.']
    ],
      ligne: [['K~b~ (CH₃COO⁻) = 10⁻¹⁴ ÷ (1,8 × 10⁻⁵) = 5,6 × 10⁻¹⁰', 'K~b~ (CH₃COO⁻) = 10⁻¹⁴ ÷ (1.8 × 10⁻⁵) = 5.6 × 10⁻¹⁰'], ['Seulement pour un acide et sa propre base conjuguée.', 'Only for an acid and its own conjugate base.']],
      question: { q: ['K~a~ de HCN = 4,9 × 10⁻¹⁰. Que vaut K~b~ de CN⁻?', 'K~a~ of HCN = 4.9 × 10⁻¹⁰. What is K~b~ of CN⁻?'], choix: [['4,9 × 10⁻¹⁰', '4.9 × 10⁻¹⁰'], ['2,0 × 10⁻⁵', '2.0 × 10⁻⁵'], ['4,9 × 10⁻²⁴', '4.9 × 10⁻²⁴']], bon: 1, oui: ['Oui! 10⁻¹⁴ ÷ (4,9 × 10⁻¹⁰).', 'Yes! 10⁻¹⁴ ÷ (4.9 × 10⁻¹⁰).'], non: [['Pas tout à fait. Les deux ne sont pas égales : leur produit vaut 10⁻¹⁴.', 'Not quite. They are not equal: their product is 10⁻¹⁴.'], 0, ['Pas tout à fait. Tu as multiplié au lieu de diviser.', 'Not quite. You multiplied instead of dividing.']] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['Un acide faible n’est ionisé qu’en {partie}partie, et K~a~ le mesure.', 'A weak acid is only {partie}partly ionized, and K~a~ measures it.'],
      ['Pour le pH, on trouve {x}x avec une racine carrée.', 'For the pH, we find {x}x with a square root.'],
      ['Pour une paire conjuguée, K~a~ × K~b~ = {keau}10⁻¹⁴.', 'For a conjugate pair, K~a~ × K~b~ = {keau}10⁻¹⁴.']
    ] }
  ],
  buts: [
    ['distinguer un acide faible d’un acide dilué', 'tell a weak acid from a dilute acid', 1],
    ['écrire l’expression de K~a~ ou de K~b~', 'write a K~a~ or K~b~ expression', 2],
    ['calculer le pH d’un acide faible', 'calculate the pH of a weak acid', 4],
    ['calculer un pourcentage d’ionisation', 'calculate a percent ionization', 5],
    ['passer de K~a~ à K~b~ pour une paire conjuguée', 'go from K~a~ to K~b~ for a conjugate pair', 7]
  ],
  comprendre: [
    { id: 'fortfaible', titre: ['Fort, faible, concentré, dilué', 'Strong, weak, concentrated, dilute'], html: [
      '<div class="defile"><table><thead><tr><th></th><th>Concentré</th><th>Dilué</th></tr></thead><tbody><tr><th>Fort</th><td>HCl à 6 mol/L</td><td>HCl à 0,001 mol/L (pH 3)</td></tr><tr><th>Faible</th><td>acide acétique à 6 mol/L (pH 2)</td><td>acide acétique à 0,001 mol/L (pH 3,9)</td></tr></tbody></table></div><p>Fort ou faible : quelle part des molécules donne son proton. Concentré ou dilué : combien de molécules par litre. Ce sont deux questions différentes.</p>',
      '<div class="defile"><table><thead><tr><th></th><th>Concentrated</th><th>Dilute</th></tr></thead><tbody><tr><th>Strong</th><td>6 mol/L HCl</td><td>0.001 mol/L HCl (pH 3)</td></tr><tr><th>Weak</th><td>6 mol/L acetic acid (pH 2)</td><td>0.001 mol/L acetic acid (pH 3.9)</td></tr></tbody></table></div><p>Strong or weak: what part of the molecules gives its proton. Concentrated or dilute: how many molecules per litre. These are two different questions.</p>'] },
    { id: 'cinq', titre: ['Quand peut-on négliger x?', 'When can we neglect x?'], html: [
      '<p>Fais d’abord le calcul rapide, puis vérifie : si x vaut moins de 5 % de la concentration de départ, le résultat est bon. Pour l’acide acétique à 0,10 mol/L, le calcul complet donne un pH de 2,88 au lieu de 2,87. Sinon, garde C − x et résous l’équation du second degré : x² + K~a~x − K~a~C = 0. Exemple : HF à 0,010 mol/L. Le calcul rapide donne x = 2,5 × 10⁻³, soit 25 % de 0,010. C’est trop. L’équation complète donne x = 2,2 × 10⁻³ mol/L.</p>',
      '<p>Do the quick calculation first, then check: if x is less than 5% of the starting concentration, the result is fine. For 0.10 mol/L acetic acid, the full calculation gives a pH of 2.88 instead of 2.87. If not, keep C − x and solve the quadratic equation: x² + K~a~x − K~a~C = 0. Example: 0.010 mol/L HF. The quick calculation gives x = 2.5 × 10⁻³, which is 25% of 0.010. That is too much. The full equation gives x = 2.2 × 10⁻³ mol/L.</p>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Oublier la racine carrée.</b> x² = K~a~ × C, donc x = √(K~a~ × C).</li><li><b>Prendre −log x pour le pH d’une base.</b> Pour une base, x est [OH⁻] : tu obtiens le pOH.</li><li><b>Appliquer K~a~ × K~b~ à deux espèces sans lien.</b> Cela marche pour NH₄⁺ et NH₃, pas pour CH₃COOH et NH₃.</li></ul>',
      '<ul><li><b>Forgetting the square root.</b> x² = K~a~ × C, so x = √(K~a~ × C).</li><li><b>Taking −log x as the pH of a base.</b> For a base, x is [OH⁻]: you get the pOH.</li><li><b>Using K~a~ × K~b~ for two unrelated species.</b> It works for NH₄⁺ and NH₃, not for CH₃COOH and NH₃.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'force', titre: ['Force et concentration', 'Strength and concentration'], texte: ['Change l’acide, puis la concentration. Compare le pH et la part ionisée.', 'Change the acid, then the concentration. Compare the pH and the ionized part.'] },
    { type: 'perso', id: 'mystere', titre: ['L’acide mystère', 'The mystery acid'], texte: ['La solution est à 0,10 mol/L. Mesure son pH, calcule K~a~, puis nomme l’acide.', 'The solution is 0.10 mol/L. Measure its pH, calculate K~a~, then name the acid.'] },
    { type: 'ordre', titre: ['Du plus fort au plus faible', 'From strongest to weakest'], texte: ['Sers-toi des K~a~.', 'Use the K~a~ values.'], items: [
      ['HCl, acide fort', 'HCl, strong acid'], ['H₃PO₄, K~a~ = 7,5 × 10⁻³', 'H₃PO₄, K~a~ = 7.5 × 10⁻³'], ['HF, K~a~ = 6,4 × 10⁻⁴', 'HF, K~a~ = 6.4 × 10⁻⁴'], ['CH₃COOH, K~a~ = 1,8 × 10⁻⁵', 'CH₃COOH, K~a~ = 1.8 × 10⁻⁵'], ['HCN, K~a~ = 4,9 × 10⁻¹⁰', 'HCN, K~a~ = 4.9 × 10⁻¹⁰']] },
    { type: 'calcul', titre: ['Tes calculs', 'Your calculations'], items: [
      { q: ['Calcule le pH de l’acide formique, HCOOH, à 0,25 mol/L. K~a~ = 1,8 × 10⁻⁴.', 'Calculate the pH of 0.25 mol/L formic acid, HCOOH. K~a~ = 1.8 × 10⁻⁴.'], rep: 2.17, tol: .009, unite: ['', ''], explique: ['x = √(1,8 × 10⁻⁴ × 0,25) = 6,7 × 10⁻³ mol/L. pH = 2,17.', 'x = √(1.8 × 10⁻⁴ × 0.25) = 6.7 × 10⁻³ mol/L. pH = 2.17.'] },
      { q: ['Un acide faible à 0,10 mol/L a un pH de 3,00. Calcule K~a~, en 10⁻⁵.', 'A 0.10 mol/L weak acid has a pH of 3.00. Calculate K~a~, in 10⁻⁵.'], rep: 1.0, tol: .03, unite: ['× 10⁻⁵', '× 10⁻⁵'], explique: ['x = 1,0 × 10⁻³. K~a~ = x² ÷ 0,10 = 1,0 × 10⁻⁵.', 'x = 1.0 × 10⁻³. K~a~ = x² ÷ 0.10 = 1.0 × 10⁻⁵.'] },
      { q: ['K~a~ de HF = 6,4 × 10⁻⁴. Calcule K~b~ de F⁻, en 10⁻¹¹.', 'K~a~ of HF = 6.4 × 10⁻⁴. Calculate K~b~ of F⁻, in 10⁻¹¹.'], rep: 1.56, tol: .04, unite: ['× 10⁻¹¹', '× 10⁻¹¹'], explique: ['K~b~ = 1,0 × 10⁻¹⁴ ÷ (6,4 × 10⁻⁴) = 1,6 × 10⁻¹¹.', 'K~b~ = 1.0 × 10⁻¹⁴ ÷ (6.4 × 10⁻⁴) = 1.6 × 10⁻¹¹.'] }] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['Un acide faible est toujours moins dangereux qu’un acide fort.', 'A weak acid is always less dangerous than a strong acid.'], false, ['HF est un acide faible, mais très dangereux. Lis « Aller plus loin ».', 'HF is a weak acid, but very dangerous. Read “Going further”.']],
      [['Diluer un acide faible change sa K~a~.', 'Diluting a weak acid changes its K~a~.'], false, ['Seule la température change K~a~.', 'Only temperature changes K~a~.']],
      [['À concentration égale, l’acide qui a la plus petite K~a~ a le pH le plus élevé.', 'At equal concentration, the acid with the smallest K~a~ has the highest pH.'], true, ['Il donne moins de H₃O⁺.', 'It gives less H₃O⁺.']]] }
  ],
  quiz: [
    { q: ['Qu’est-ce qui rend un acide « faible »?', 'What makes an acid “weak”?'], choix: [['il est très dilué', 'it is very dilute'], ['une petite partie seulement donne son proton', 'only a small part gives its proton'], ['son pH est de 7', 'its pH is 7']], bon: 1, oui: ['Oui. Le reste garde son proton.', 'Yes. The rest keeps its proton.'], non: ['Une petite partie seulement donne son proton.', 'Only a small part gives its proton.'], voir: 1 },
    { q: ['Quelle est l’expression de K~a~ de HF?', 'What is the K~a~ expression for HF?'], choix: [['[H₃O⁺][F⁻] ÷ [HF]', '[H₃O⁺][F⁻] ÷ [HF]'], ['[HF] ÷ [H₃O⁺][F⁻]', '[HF] ÷ [H₃O⁺][F⁻]'], ['[H₃O⁺][F⁻] ÷ [HF][H₂O]', '[H₃O⁺][F⁻] ÷ [HF][H₂O]']], bon: 0, oui: ['Oui. Les ions en haut, l’acide en bas.', 'Yes. The ions on top, the acid at the bottom.'], non: ['[H₃O⁺][F⁻] ÷ [HF]', '[H₃O⁺][F⁻] ÷ [HF]'], voir: 2 },
    { q: ['Dans le tableau IVÉ d’un acide faible, que représente x?', 'In the ICE table of a weak acid, what is x?'], choix: [['K~a~', 'K~a~'], ['le pH', 'the pH'], ['[H₃O⁺] à l’équilibre', '[H₃O⁺] at equilibrium']], bon: 2, oui: ['Oui. Il reste à calculer −log x.', 'Yes. Then we calculate −log x.'], non: ['[H₃O⁺] à l’équilibre.', '[H₃O⁺] at equilibrium.'], voir: 3 },
    { q: ['K~a~ = 1,0 × 10⁻⁵ et C = 0,10 mol/L. Que vaut x?', 'K~a~ = 1.0 × 10⁻⁵ and C = 0.10 mol/L. What is x?'], choix: [['1,0 × 10⁻³ mol/L', '1.0 × 10⁻³ mol/L'], ['1,0 × 10⁻⁶ mol/L', '1.0 × 10⁻⁶ mol/L'], ['1,0 × 10⁻⁴ mol/L', '1.0 × 10⁻⁴ mol/L']], bon: 0, oui: ['Oui. La racine carrée de 10⁻⁶.', 'Yes. The square root of 10⁻⁶.'], non: ['1,0 × 10⁻³, la racine carrée de 10⁻⁶.', '1.0 × 10⁻³, the square root of 10⁻⁶.'], voir: 4 },
    { q: ['On dilue un acide faible. Que fait son pourcentage d’ionisation?', 'A weak acid is diluted. What does its percent ionization do?'], choix: [['il baisse', 'it goes down'], ['il monte', 'it goes up'], ['il reste le même', 'it stays the same']], bon: 1, oui: ['Oui. L’équilibre va vers les ions.', 'Yes. The equilibrium goes towards the ions.'], non: ['Il monte.', 'It goes up.'], voir: 5 },
    { q: ['Pour une solution de NH₃, que donne −log x?', 'For an NH₃ solution, what does −log x give?'], choix: [['le pH', 'the pH'], ['K~b~', 'K~b~'], ['le pOH', 'the pOH']], bon: 2, oui: ['Oui. Ensuite, 14 − pOH.', 'Yes. Then 14 − pOH.'], non: ['Le pOH, car x = [OH⁻].', 'The pOH, because x = [OH⁻].'], voir: 6 },
    { q: ['Un acide a une K~a~ très petite. Que peut-on dire de K~b~ de sa base conjuguée?', 'An acid has a very small K~a~. What can we say about K~b~ of its conjugate base?'], choix: [['elle est très petite aussi', 'it is very small too'], ['elle est plus grande', 'it is larger'], ['elle vaut 7', 'it is 7']], bon: 1, oui: ['Oui. Leur produit est fixe.', 'Yes. Their product is fixed.'], non: ['Elle est plus grande : leur produit est fixe.', 'It is larger: their product is fixed.'], voir: 7 },
    { q: ['HCl et HF sont tous deux à 0,10 mol/L. Lequel a le pH le plus bas?', 'HCl and HF are both 0.10 mol/L. Which has the lower pH?'], choix: [['HCl', 'HCl'], ['HF', 'HF'], ['ils ont le même pH', 'they have the same pH']], bon: 0, oui: ['Oui. Il donne tous ses protons.', 'Yes. It gives all its protons.'], non: ['HCl : il donne tous ses protons.', 'HCl: it gives all its protons.'], voir: 1 }
  ],
  loin: [
    { id: 'cola', titre: ['L’acide de ton cola', 'The acid in your cola'], html: [
      '<p>Le goût piquant d’un cola vient en partie de l’acide phosphorique, H₃PO₄. Il peut donner trois protons, un à la fois, avec trois constantes de plus en plus petites : 7,5 × 10⁻³, puis 6,2 × 10⁻⁸, puis environ 10⁻¹³. Le deuxième proton est donc beaucoup plus difficile à enlever que le premier, et seul le premier compte vraiment pour le pH. Une étude américaine de 2016 a mesuré un pH d’environ 2,4 pour un cola classique. L’émail des dents commence à perdre ses minéraux dès que le pH descend sous 5,5.</p>',
      '<p>The tangy taste of a cola comes partly from phosphoric acid, H₃PO₄. It can give three protons, one at a time, with three smaller and smaller constants: 7.5 × 10⁻³, then 6.2 × 10⁻⁸, then about 10⁻¹³. So the second proton is much harder to remove than the first, and only the first really counts for the pH. A 2016 American study measured a pH of about 2.4 for a classic cola. Tooth enamel starts to lose minerals as soon as the pH drops below 5.5.</p>'] },
    { id: 'hf', titre: ['HF : faible, mais très dangereux', 'HF: weak, but very dangerous'], html: [
      '<p>L’acide fluorhydrique est faible. Presque toutes ses molécules restent entières et sans charge, et c’est justement ce qui lui permet de traverser la peau. Une fois à l’intérieur, il libère des ions F⁻ qui se lient au Ca²⁺ et au Mg²⁺ du corps. On traite ces brûlures avec un gel qui contient du calcium : il apporte des Ca²⁺ pour capter les F⁻. « Faible » décrit un équilibre, pas un danger.</p>',
      '<p>Hydrofluoric acid is weak. Almost all its molecules stay whole and uncharged, and that is exactly what lets it pass through skin. Once inside, it releases F⁻ ions that bind to the body’s Ca²⁺ and Mg²⁺. These burns are treated with a gel that contains calcium: it brings Ca²⁺ to capture the F⁻. “Weak” describes an equilibrium, not a danger.</p>'] }
  ],
  sources: [
    ['OpenStax, Chemistry 2e, 14.3 Relative Strengths of Acids and Bases', 'https://openstax.org/books/chemistry-2e/pages/14-3-relative-strengths-of-acids-and-bases'],
    ['OpenStax, Chemistry 2e, Appendix H, Ionization Constants of Weak Acids', 'https://openstax.org/books/chemistry-2e/pages/h-ionization-constants-of-weak-acids'],
    ['Reddy et coll., The pH of beverages in the United States (2016)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4808596'],
    ['Cornell University, Environment, Health and Safety, Hydrofluoric Acid', 'https://ehs.cornell.edu/book/export/html/1411']
  ],
  dire: { fr: { 'mol/L': 'mole par litre' }, en: { '[H₃O⁺]': 'H 3 O plus', '[OH⁻]': 'O H minus', 'A': 'a', 'mol/L': 'moles per litre' } }
};
