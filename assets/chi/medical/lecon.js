const LECON = {
  volet: 'E', rang: 170, outils: 'equilibre',
  titre: ['L’équilibre en médecine', 'Equilibrium in medicine'], court: ['Équilibre et médecine', 'Equilibrium and medicine'],
  intro: ['Des dents aux poumons, K~ps~, les tampons et la pression expliquent des maladies, des examens et des traitements.', 'From teeth to lungs, K~sp~, buffers and pressure explain diseases, tests and treatments.'],
  codes: 'E3.2',
  vignette: [7, 2, 'bulles'],
  couleurs: { d: '#8a6400', s: '#c2262e', p: '#1b6fa8' },
  blocs: [
    [['Des solides peu solubles', 'Slightly soluble solids'], '#ffe6b8', [1, 2, 3, 4]],
    [['Le sang, un tampon', 'Blood, a buffer'], '#ffd3cf', [5, 6]],
    [['Un gaz dissous', 'A dissolved gas'], '#cfe0ff', [7]]
  ],
  scenes: [
    { id: 0, titre: ['L’équilibre en médecine', 'Equilibrium in medicine'], phrases: [
      ['Il y a des équilibres dans tes {dents}dents, tes {reins}reins et ton {sang}sang.', 'There are equilibria in your {dents}teeth, your {reins}kidneys and your {sang}blood.'],
      ['Ils expliquent des maladies, des examens et des {soins}traitements.', 'They explain diseases, medical tests and {soins}treatments.']
    ] },
    { id: 1, titre: ['L’émail des dents', 'Tooth enamel'], tag: ['un solide très peu soluble', 'a solid that hardly dissolves'], phrases: [
      ['L’{email}émail de tes dents est un solide très peu soluble.', 'The {email}enamel of your teeth is a solid that hardly dissolves.'],
      ['Des ions calcium et phosphate {partent}partent dans la salive, d’autres {reviennent}reviennent.', 'Calcium and phosphate ions {partent}leave into the saliva, others {reviennent}come back.'],
      ['Tant que la salive contient {assez}assez d’ions, la dent reste intacte.', 'As long as saliva holds {assez}enough ions, the tooth stays intact.']
    ],
      ligne: [['Ca₁₀(PO₄)₆(OH)₂(s) ⇌ 10 Ca²⁺ + 6 PO₄³⁻ + 2 OH⁻', 'Ca₁₀(PO₄)₆(OH)₂(s) ⇌ 10 Ca²⁺ + 6 PO₄³⁻ + 2 OH⁻'], ['K~ps~ est de l’ordre de 10⁻¹¹⁷.', 'K~sp~ is on the order of 10⁻¹¹⁷.']],
      question: { q: ['Dans l’expression de K~ps~ de l’émail, quel ion porte l’exposant 10?', 'In the K~sp~ expression of enamel, which ion has the exponent 10?'], choix: [['Ca²⁺', 'Ca²⁺'], ['PO₄³⁻', 'PO₄³⁻'], ['OH⁻', 'OH⁻']], bon: 0, oui: ['Oui! C’est son coefficient dans l’équation.', 'Yes! It is its coefficient in the equation.'], non: [0, ['Pas tout à fait. Son coefficient est 6.', 'Not quite. Its coefficient is 6.'], ['Pas tout à fait. Son coefficient est 2.', 'Not quite. Its coefficient is 2.']] } },
    { id: 2, titre: ['L’attaque acide', 'The acid attack'], tag: ['sous pH 5,5, l’émail se dissout', 'below pH 5.5, enamel dissolves'], phrases: [
      ['Des bactéries transforment le {sucre}sucre en acide.', 'Bacteria turn {sucre}sugar into acid.'],
      ['L’acide enlève des OH⁻ : l’émail se {dissout}dissout pour les remplacer.', 'The acid removes OH⁻: enamel {dissout}dissolves to replace them.'],
      ['Cela commence sous un pH d’environ {cinq}5,5.', 'This starts below a pH of about {cinq}5.5.'],
      ['Le {fluor}fluorure rend l’émail encore moins soluble.', '{fluor}Fluoride makes enamel even less soluble.']
    ],
      ligne: [['H₃O⁺ + OH⁻ → 2 H₂O : l’équilibre de l’émail va vers les ions.', 'H₃O⁺ + OH⁻ → 2 H₂O: the enamel equilibrium shifts towards the ions.'], ['Le pH critique est d’environ 5,5. Il varie d’une personne à l’autre.', 'The critical pH is about 5.5. It varies from person to person.']],
      predis: { avant: 1, vu: [1, 'dissout'], q: ['L’acide enlève des OH⁻. Que fera l’émail?', 'The acid removes OH⁻. What will the enamel do?'], choix: [['il s’épaissit', 'it gets thicker'], ['rien ne change', 'nothing changes'], ['il se dissout', 'it dissolves']], bon: 2 },
      question: { q: ['Une boisson sucrée bue à petites gorgées pendant deux heures abîme plus les dents. Pourquoi?', 'A sugary drink sipped for two hours harms teeth more. Why?'], choix: [['elle contient plus de sucre', 'it holds more sugar'], ['le pH reste bas plus longtemps', 'the pH stays low longer'], ['K~ps~ de l’émail augmente', 'K~sp~ of enamel goes up']], bon: 1, oui: ['Oui! Chaque gorgée relance l’attaque.', 'Yes! Each sip restarts the attack.'], non: [['Pas tout à fait. C’est la même quantité de sucre.', 'Not quite. It is the same amount of sugar.'], 0, ['Pas tout à fait. K~ps~ ne dépend que de la température.', 'Not quite. K~sp~ depends only on temperature.']] } },
    { id: 3, titre: ['Les calculs rénaux', 'Kidney stones'], tag: ['quand Q dépasse K~ps~', 'when Q goes above K~sp~'], phrases: [
      ['L’urine transporte des ions {calcium}calcium et {oxalate}oxalate.', 'Urine carries {calcium}calcium and {oxalate}oxalate ions.'],
      ['Trop concentrés, ils forment un {cristal}cristal : c’est un calcul rénal.', 'Too concentrated, they form a {cristal}crystal: a kidney stone.'],
      ['Boire plus d’eau les {dilue}dilue, et Q {baisse}baisse.', 'Drinking more water {dilue}dilutes them, and Q {baisse}drops.']
    ],
      ligne: [['Ca²⁺ + C₂O₄²⁻ ⇌ CaC₂O₄(s)', 'Ca²⁺ + C₂O₄²⁻ ⇌ CaC₂O₄(s)'], ['Q > K~ps~ : le calcul grossit. Q < K~ps~ : il ne se forme pas.', 'Q > K~sp~: the stone grows. Q < K~sp~: it does not form.']],
      question: { q: ['Le volume d’urine double. Que devient Q = [Ca²⁺][C₂O₄²⁻]?', 'The volume of urine doubles. What happens to Q = [Ca²⁺][C₂O₄²⁻]?'], choix: [['il ne change pas', 'it does not change'], ['il est divisé par 2', 'it is divided by 2'], ['il est divisé par 4', 'it is divided by 4']], bon: 2, oui: ['Oui! Chaque concentration est divisée par 2.', 'Yes! Each concentration is divided by 2.'], non: [['Pas tout à fait. Les deux concentrations baissent.', 'Not quite. Both concentrations drop.'], ['Pas tout à fait. Il y a deux concentrations à diviser.', 'Not quite. There are two concentrations to divide.'], 0] } },
    { id: 4, titre: ['Le sulfate de baryum', 'Barium sulfate'], tag: ['toxique, mais presque pas dissous', 'toxic, but hardly dissolved'], phrases: [
      ['Les ions {baryum}baryum sont toxiques.', '{baryum}Barium ions are toxic.'],
      ['Pourtant, on en fait {boire}boire avant une {radio}radiographie, sous forme de sulfate.', 'Yet patients {boire}drink some before an {radio}X-ray, as barium sulfate.'],
      ['Ce sulfate est si peu soluble que presque {aucun}aucun ion ne passe dans l’eau.', 'This sulfate is so insoluble that almost {aucun}no ions go into the water.']
    ],
      ligne: [['BaSO₄(s) ⇌ Ba²⁺ + SO₄²⁻, K~ps~ = 1,1 × 10⁻¹⁰', 'BaSO₄(s) ⇌ Ba²⁺ + SO₄²⁻, K~sp~ = 1.1 × 10⁻¹⁰'], ['[Ba²⁺] ne dépasse pas 1,0 × 10⁻⁵ mol/L dans l’eau.', '[Ba²⁺] stays at or below 1.0 × 10⁻⁵ mol/L in water.']],
      question: { q: ['Pourquoi ne pas utiliser le carbonate de baryum, BaCO₃, lui aussi peu soluble?', 'Why not use barium carbonate, BaCO₃, which is also slightly soluble?'], choix: [['l’acide de l’estomac le dissout', 'stomach acid dissolves it'], ['il ne contient pas de baryum', 'it contains no barium'], ['son K~ps~ est nul', 'its K~sp~ is zero']], bon: 0, oui: ['Oui! H₃O⁺ prend CO₃²⁻, et des Ba²⁺ sont libérés.', 'Yes! H₃O⁺ takes CO₃²⁻, and Ba²⁺ ions are released.'], non: [0, ['Pas tout à fait. Regarde sa formule.', 'Not quite. Look at its formula.'], ['Pas tout à fait. Aucun solide n’a un K~ps~ nul.', 'Not quite. No solid has a K~sp~ of zero.']] } },
    { id: 5, titre: ['Le sang et la respiration', 'Blood and breathing'], tag: ['CO₂ et HCO₃⁻, un tampon', 'CO₂ and HCO₃⁻, a buffer'], phrases: [
      ['Ton sang reste tout près de pH {sept}7,4.', 'Your blood stays very close to pH {sept}7.4.'],
      ['Le CO₂ y forme des H₃O⁺ et des HCO₃⁻ : c’est un {tampon}tampon.', 'CO₂ forms H₃O⁺ and HCO₃⁻ in it: this is a {tampon}buffer.'],
      ['Si tu retiens ton souffle, le CO₂ s’accumule et le pH {baisse}baisse.', 'If you hold your breath, CO₂ builds up and the pH {baisse}drops.'],
      ['Si tu respires trop vite, le CO₂ s’en va et le pH {monte}monte.', 'If you breathe too fast, CO₂ leaves and the pH {monte}rises.']
    ],
      ligne: [['CO₂ + 2 H₂O ⇌ H₃O⁺ + HCO₃⁻', 'CO₂ + 2 H₂O ⇌ H₃O⁺ + HCO₃⁻'], ['Entre 7,35 et 7,45, tout va bien.', 'Between 7.35 and 7.45, all is well.']],
      predis: { avant: 2, vu: [2, 'baisse'], q: ['Tu retiens ton souffle. Que fera le pH de ton sang?', 'You hold your breath. What will the pH of your blood do?'], choix: [['il baissera', 'it will drop'], ['il montera', 'it will rise'], ['il ne changera pas', 'it will not change']], bon: 0 },
      question: { q: ['Le CO₂ quitte le sang. Vers où va CO₂ + 2 H₂O ⇌ H₃O⁺ + HCO₃⁻?', 'CO₂ leaves the blood. Which way does CO₂ + 2 H₂O ⇌ H₃O⁺ + HCO₃⁻ shift?'], choix: [['vers la droite', 'to the right'], ['vers la gauche', 'to the left'], ['il ne bouge pas', 'it does not move']], bon: 1, oui: ['Oui! Des H₃O⁺ disparaissent et le pH monte.', 'Yes! H₃O⁺ is used up and the pH rises.'], non: [['Pas tout à fait. Il faut refaire du CO₂.', 'Not quite. CO₂ has to be made again.'], 0, ['Pas tout à fait. Un réactif vient de partir.', 'Not quite. A reactant has just left.']] } },
    { id: 6, titre: ['Les poumons et les reins', 'Lungs and kidneys'], tag: ['deux réglages du même tampon', 'two controls for one buffer'], phrases: [
      ['Les {poumons}poumons changent la quantité de CO₂ en quelques minutes.', 'The {poumons}lungs change the amount of CO₂ within minutes.'],
      ['Les {reins}reins changent celle de HCO₃⁻, en quelques heures ou quelques jours.', 'The {reins}kidneys change the amount of HCO₃⁻, over hours or days.'],
      ['Des poumons malades gardent trop de CO₂ : le pH {tombe}tombe.', 'Diseased lungs keep too much CO₂: the pH {tombe}falls.'],
      ['Les reins gardent alors plus de HCO₃⁻, et le pH {revient}revient.', 'The kidneys then keep more HCO₃⁻, and the pH {revient}comes back.']
    ],
      ligne: [['[HCO₃⁻] ÷ [CO₂] = 20 donne un pH de 7,4.', '[HCO₃⁻] ÷ [CO₂] = 20 gives a pH of 7.4.'], ['C’est le rapport qui compte.', 'It is the ratio that matters.']],
      question: { q: ['Le CO₂ passe de 1,2 à 1,5 mmol/L. Quelle [HCO₃⁻] ramène le rapport à 20?', 'CO₂ goes from 1.2 to 1.5 mmol/L. Which [HCO₃⁻] brings the ratio back to 20?'], choix: [['19 mmol/L', '19 mmol/L'], ['24 mmol/L', '24 mmol/L'], ['30 mmol/L', '30 mmol/L']], bon: 2, oui: ['Oui! 20 × 1,5 = 30.', 'Yes! 20 × 1.5 = 30.'], non: [['Pas tout à fait. Il en faut plus, pas moins.', 'Not quite. It takes more, not less.'], ['Pas tout à fait. 24 ÷ 1,5 = 16.', 'Not quite. 24 ÷ 1.5 = 16.'], 0] } },
    { id: 7, titre: ['Le mal des caissons', 'Decompression sickness'], tag: ['la pression règle le gaz dissous', 'pressure controls the dissolved gas'], phrases: [
      ['En profondeur, la pression fait entrer plus d’{azote}azote dans le sang.', 'At depth, pressure pushes more {azote}nitrogen into the blood.'],
      ['Si la remontée est {lente}lente, l’azote ressort par les poumons.', 'If the ascent is {lente}slow, the nitrogen leaves through the lungs.'],
      ['Si elle est trop {vite}rapide, il forme des {bulles}bulles dans le corps.', 'If it is too {vite}fast, it forms {bulles}bubbles in the body.'],
      ['On soigne dans un caisson : la {pression}pression redissout les bulles.', 'It is treated in a chamber: {pression}pressure dissolves the bubbles again.']
    ],
      ligne: [['N₂(g) ⇌ N₂(aq)', 'N₂(g) ⇌ N₂(aq)'], ['À 30 m, la pression est 4 fois celle de la surface.', 'At 30 m, the pressure is 4 times that at the surface.']],
      question: { q: ['En quoi ouvrir une boisson gazeuse ressemble-t-il au mal des caissons?', 'How is opening a fizzy drink like decompression sickness?'], choix: [['la pression baisse et le gaz sort en bulles', 'pressure drops and the gas comes out as bubbles'], ['le liquide se réchauffe et bout', 'the liquid warms up and boils'], ['une réaction fabrique de l’azote', 'a reaction makes nitrogen']], bon: 0, oui: ['Oui! Le gaz est moins soluble à basse pression.', 'Yes! The gas is less soluble at low pressure.'], non: [0, ['Pas tout à fait. La température ne change presque pas.', 'Not quite. The temperature hardly changes.'], ['Pas tout à fait. Le gaz était déjà là, dissous.', 'Not quite. The gas was already there, dissolved.']] } },
    { id: 'bilan', titre: ['Bilan', 'Summary'], phrases: [
      ['K~ps~ explique les {dents}dents, les calculs rénaux et le baryum.', 'K~sp~ explains {dents}teeth, kidney stones and barium.'],
      ['Le sang est un {tampon}tampon, réglé par les poumons et les reins.', 'Blood is a {tampon}buffer, adjusted by the lungs and kidneys.'],
      ['Et la {pression}pression décide de l’azote dissous.', 'And {pression}pressure decides how much nitrogen dissolves.']
    ] }
  ],
  buts: [
    ['expliquer la dissolution de l’émail avec Le Chatelier', 'explain how enamel dissolves with Le Chatelier', 2],
    ['utiliser Q et K~ps~ pour les calculs rénaux et le baryum', 'use Q and K~sp~ for kidney stones and barium', 3],
    ['expliquer le rôle du tampon CO₂ / HCO₃⁻ dans le sang', 'explain the role of the CO₂ / HCO₃⁻ buffer in blood', 5],
    ['relier la pression au mal des caissons', 'connect pressure to decompression sickness', 7]
  ],
  comprendre: [
    { id: 'cinq', titre: ['Cinq situations, une même idée', 'Five situations, one idea'], html: [
      '<div class="defile"><table><thead><tr><th>Situation</th><th>L’équilibre</th><th>Ce qui le dérange</th><th>Ce qu’on fait</th></tr></thead><tbody><tr><td>Carie</td><td>émail ⇌ Ca²⁺, PO₄³⁻, OH⁻</td><td>l’acide enlève OH⁻ et PO₄³⁻</td><td>espacer le sucre, fluorure</td></tr><tr><td>Calcul rénal</td><td>CaC₂O₄ ⇌ Ca²⁺ + C₂O₄²⁻</td><td>une urine trop concentrée</td><td>boire plus d’eau</td></tr><tr><td>Radiographie</td><td>BaSO₄ ⇌ Ba²⁺ + SO₄²⁻</td><td>presque rien : K~ps~ est minuscule</td><td>ajouter un sulfate soluble réduit encore [Ba²⁺]</td></tr><tr><td>pH du sang</td><td>CO₂ + 2 H₂O ⇌ H₃O⁺ + HCO₃⁻</td><td>trop ou pas assez de CO₂</td><td>changer la respiration, puis HCO₃⁻</td></tr><tr><td>Plongée</td><td>N₂(g) ⇌ N₂(aq)</td><td>une baisse rapide de la pression</td><td>remonter lentement, caisson</td></tr></tbody></table></div>',
      '<div class="defile"><table><thead><tr><th>Situation</th><th>The equilibrium</th><th>What disturbs it</th><th>What we do</th></tr></thead><tbody><tr><td>Tooth decay</td><td>enamel ⇌ Ca²⁺, PO₄³⁻, OH⁻</td><td>acid removes OH⁻ and PO₄³⁻</td><td>space out sugar, fluoride</td></tr><tr><td>Kidney stone</td><td>CaC₂O₄ ⇌ Ca²⁺ + C₂O₄²⁻</td><td>urine that is too concentrated</td><td>drink more water</td></tr><tr><td>X-ray</td><td>BaSO₄ ⇌ Ba²⁺ + SO₄²⁻</td><td>almost nothing: K~sp~ is tiny</td><td>adding a soluble sulfate lowers [Ba²⁺] even more</td></tr><tr><td>Blood pH</td><td>CO₂ + 2 H₂O ⇌ H₃O⁺ + HCO₃⁻</td><td>too much or too little CO₂</td><td>change breathing, then HCO₃⁻</td></tr><tr><td>Diving</td><td>N₂(g) ⇌ N₂(aq)</td><td>a fast drop in pressure</td><td>come up slowly, pressure chamber</td></tr></tbody></table></div>'] },
    { id: 'phsang', titre: ['Calculer le pH du sang', 'Calculating the pH of blood'], html: [
      '<p>À 37 °C, la constante de CO₂ + 2 H₂O ⇌ H₃O⁺ + HCO₃⁻ vaut environ 7,9 × 10⁻⁷ (pK~a~ = 6,1). Donc [H₃O⁺] = 7,9 × 10⁻⁷ × [CO₂] ÷ [HCO₃⁻].</p><div class="defile"><table><thead><tr><th>Situation</th><th>[CO₂]</th><th>[HCO₃⁻]</th><th>Rapport</th><th>pH</th></tr></thead><tbody><tr><td>en bonne santé</td><td>1,2 mmol/L</td><td>24 mmol/L</td><td>20</td><td>7,40</td></tr><tr><td>poumons malades</td><td>1,5 mmol/L</td><td>24 mmol/L</td><td>16</td><td>7,31</td></tr><tr><td>après l’aide des reins</td><td>1,5 mmol/L</td><td>30 mmol/L</td><td>20</td><td>7,40</td></tr></tbody></table></div><p>Ici, [CO₂] compte le CO₂ dissous et le peu de H₂CO₃ qu’il forme.</p>',
      '<p>At 37 °C, the constant of CO₂ + 2 H₂O ⇌ H₃O⁺ + HCO₃⁻ is about 7.9 × 10⁻⁷ (pK~a~ = 6.1). So [H₃O⁺] = 7.9 × 10⁻⁷ × [CO₂] ÷ [HCO₃⁻].</p><div class="defile"><table><thead><tr><th>Situation</th><th>[CO₂]</th><th>[HCO₃⁻]</th><th>Ratio</th><th>pH</th></tr></thead><tbody><tr><td>healthy</td><td>1.2 mmol/L</td><td>24 mmol/L</td><td>20</td><td>7.40</td></tr><tr><td>diseased lungs</td><td>1.5 mmol/L</td><td>24 mmol/L</td><td>16</td><td>7.31</td></tr><tr><td>after the kidneys help</td><td>1.5 mmol/L</td><td>30 mmol/L</td><td>20</td><td>7.40</td></tr></tbody></table></div><p>Here, [CO₂] counts dissolved CO₂ and the little H₂CO₃ it forms.</p>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Croire qu’« insoluble » veut dire aucun ion.</b> Il y en a toujours un peu, et K~ps~ dit combien.</li><li><b>Croire qu’il faut arrêter le calcium pour éviter les calculs rénaux.</b> La Fondation nationale du rein, aux États-Unis, dit le contraire : trop peu de calcium peut augmenter le risque, car le calcium des repas retient l’oxalate dans l’intestin.</li><li><b>Croire que Q &gt; K~ps~ donne toujours un calcul.</b> L’urine contient d’autres substances qui retiennent ces ions. Elle dépasse souvent K~ps~ sans qu’un calcul se forme.</li><li><b>Mélanger les deux réglages.</b> Les poumons changent le CO₂. Les reins changent HCO₃⁻.</li></ul>',
      '<ul><li><b>Thinking “insoluble” means no ions.</b> There are always a few, and K~sp~ says how many.</li><li><b>Thinking we must stop eating calcium to avoid kidney stones.</b> The National Kidney Foundation in the United States says the opposite: too little calcium can raise the risk, because calcium in meals holds oxalate in the gut.</li><li><b>Thinking Q &gt; K~sp~ always gives a stone.</b> Urine contains other substances that hold on to these ions. It is often above K~sp~ without any stone forming.</li><li><b>Mixing up the two controls.</b> The lungs change CO₂. The kidneys change HCO₃⁻.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'sang', titre: ['Ramène le pH du sang à la normale', 'Bring the blood pH back to normal'], texte: ['Choisis une situation. Bouge ensuite le réglage que le corps utiliserait pour compenser.', 'Choose a situation. Then move the control the body would use to compensate.'] },
    { type: 'perso', id: 'dents', titre: ['Une journée pour tes dents', 'A day for your teeth'], texte: ['Ajoute des collations sucrées et regarde combien de temps l’émail se dissout.', 'Add sugary snacks and see how long the enamel dissolves.'] },
    { type: 'trier', titre: ['Quelle idée l’explique?', 'Which idea explains it?'], boites: [['K~ps~ et Q', 'K~sp~ and Q'], ['un tampon', 'a buffer'], ['un gaz et la pression', 'a gas and pressure']], items: [
      [['Boire beaucoup d’eau aide à prévenir les calculs rénaux.', 'Drinking plenty of water helps prevent kidney stones.'], 0, ['Les ions sont dilués et Q baisse.', 'The ions are diluted and Q drops.']],
      [['Le pH du sang change très peu pendant un effort.', 'Blood pH changes very little during exercise.'], 1, ['HCO₃⁻ prend les H₃O⁺ en trop.', 'HCO₃⁻ takes the extra H₃O⁺.']],
      [['Un plongeur s’arrête quelques minutes avant de sortir de l’eau.', 'A diver stops for a few minutes before leaving the water.'], 2, ['L’azote a le temps de sortir par les poumons.', 'The nitrogen has time to leave through the lungs.']],
      [['À l’hôpital, un patient peut boire du sulfate de baryum sans s’empoisonner.', 'In hospital, a patient can drink barium sulfate without being poisoned.'], 0, ['Presque aucun Ba²⁺ ne se dissout.', 'Almost no Ba²⁺ dissolves.']],
      [['Il vaut mieux attendre avant de prendre l’avion après une plongée.', 'It is better to wait before flying after a dive.'], 2, ['La pression est plus basse en cabine.', 'The pressure is lower in the cabin.']],
      [['Les reins gardent plus de HCO₃⁻ quand les poumons vont mal.', 'The kidneys keep more HCO₃⁻ when the lungs are ill.'], 1, ['Le rapport [HCO₃⁻] ÷ [CO₂] revient à 20.', 'The ratio [HCO₃⁻] ÷ [CO₂] returns to 20.']]] },
    { type: 'ordre', titre: ['Le mal des caissons, dans l’ordre', 'Decompression sickness, in order'], items: [
      ['Le plongeur descend et la pression augmente.', 'The diver goes down and the pressure rises.'],
      ['Plus d’azote se dissout dans le sang.', 'More nitrogen dissolves in the blood.'],
      ['Le plongeur remonte trop vite.', 'The diver comes up too fast.'],
      ['L’azote en trop forme des bulles.', 'The extra nitrogen forms bubbles.'],
      ['Dans un caisson, la pression redissout les bulles.', 'In a chamber, pressure dissolves the bubbles again.']] },
    { type: 'calcul', titre: ['Tes calculs', 'Your calculations'], items: [
      { q: ['K~ps~ de BaSO₄ = 1,1 × 10⁻¹⁰. Calcule [Ba²⁺] dans une solution saturée, en 10⁻⁵ mol/L.', 'K~sp~ of BaSO₄ = 1.1 × 10⁻¹⁰. Calculate [Ba²⁺] in a saturated solution, in 10⁻⁵ mol/L.'], rep: 1.05, tol: .05, unite: ['× 10⁻⁵ mol/L', '× 10⁻⁵ mol/L'], explique: ['s = √(1,1 × 10⁻¹⁰) = 1,0 × 10⁻⁵ mol/L.', 's = √(1.1 × 10⁻¹⁰) = 1.0 × 10⁻⁵ mol/L.'] },
      { q: ['On ajoute du sulfate de sodium : [SO₄²⁻] = 0,10 mol/L. Calcule la nouvelle [Ba²⁺], en 10⁻⁹ mol/L.', 'Sodium sulfate is added: [SO₄²⁻] = 0.10 mol/L. Calculate the new [Ba²⁺], in 10⁻⁹ mol/L.'], rep: 1.1, tol: .03, unite: ['× 10⁻⁹ mol/L', '× 10⁻⁹ mol/L'], explique: ['1,1 × 10⁻¹⁰ ÷ 0,10 = 1,1 × 10⁻⁹ mol/L. C’est l’effet d’ion commun.', '1.1 × 10⁻¹⁰ ÷ 0.10 = 1.1 × 10⁻⁹ mol/L. This is the common ion effect.'] },
      { q: ['Dans le sang d’un patient, [CO₂] = 1,8 mmol/L et [HCO₃⁻] = 24 mmol/L. K~a~ = 7,9 × 10⁻⁷. Calcule le pH.', 'In a patient’s blood, [CO₂] = 1.8 mmol/L and [HCO₃⁻] = 24 mmol/L. K~a~ = 7.9 × 10⁻⁷. Calculate the pH.'], rep: 7.23, tol: .002, unite: ['', ''], explique: ['[H₃O⁺] = 7,9 × 10⁻⁷ × 1,8 ÷ 24 = 5,9 × 10⁻⁸ mol/L. pH = 7,23 : c’est une acidose.', '[H₃O⁺] = 7.9 × 10⁻⁷ × 1.8 ÷ 24 = 5.9 × 10⁻⁸ mol/L. pH = 7.23: this is acidosis.'] }] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['BaSO₄ est sans danger parce que Ba²⁺ n’est pas toxique.', 'BaSO₄ is safe because Ba²⁺ is not toxic.'], false, ['Ba²⁺ est toxique. C’est la faible solubilité qui protège.', 'Ba²⁺ is toxic. The low solubility is what protects the patient.']],
      [['Le pH critique de l’émail change selon les ions déjà présents dans la salive.', 'The critical pH of enamel depends on the ions already in saliva.'], true, ['Plus il y a de calcium et de phosphate, plus il est bas.', 'The more calcium and phosphate there is, the lower it is.']],
      [['Quand tu respires trop vite, ton sang devient plus acide.', 'When you breathe too fast, your blood becomes more acidic.'], false, ['Le CO₂ part, H₃O⁺ diminue et le pH monte.', 'CO₂ leaves, H₃O⁺ decreases and the pH rises.']]] }
  ],
  quiz: [
    { q: ['Pourquoi l’acide dissout-il l’émail?', 'Why does acid dissolve enamel?'], choix: [['il augmente K~ps~', 'it raises K~sp~'], ['il enlève des ions, et l’équilibre les remplace', 'it removes ions, and the equilibrium replaces them'], ['il réchauffe la dent', 'it warms the tooth']], bon: 1, oui: ['Oui. C’est le principe de Le Chatelier.', 'Yes. It is Le Chatelier’s principle.'], non: ['Il enlève des ions, et l’équilibre les remplace.', 'It removes ions, and the equilibrium replaces them.'], voir: 2 },
    { q: ['Que fait le fluorure?', 'What does fluoride do?'], choix: [['il forme un émail moins soluble', 'it forms less soluble enamel'], ['il ajoute du calcium à la salive', 'it adds calcium to saliva'], ['il tue toutes les bactéries', 'it kills all the bacteria']], bon: 0, oui: ['Oui. Il prend la place de OH⁻ dans le solide.', 'Yes. It takes the place of OH⁻ in the solid.'], non: ['Il forme un émail moins soluble.', 'It forms less soluble enamel.'], voir: 2 },
    { q: ['Un calcul d’oxalate de calcium grossit. Que sais-tu?', 'A calcium oxalate stone is growing. What do you know?'], choix: [['Q < K~ps~', 'Q < K~sp~'], ['Q = K~ps~', 'Q = K~sp~'], ['Q > K~ps~', 'Q > K~sp~']], bon: 2, oui: ['Oui. L’urine contient trop d’ions.', 'Yes. The urine holds too many ions.'], non: ['Q > K~ps~ : l’urine contient trop d’ions.', 'Q > K~sp~: the urine holds too many ions.'], voir: 3 },
    { q: ['Pourquoi le sulfate de baryum ne rend-il pas malade?', 'Why does barium sulfate not make people ill?'], choix: [['presque aucun Ba²⁺ ne se dissout', 'almost no Ba²⁺ dissolves'], ['le sulfate détruit Ba²⁺', 'sulfate destroys Ba²⁺'], ['on en boit très peu', 'very little is drunk']], bon: 0, oui: ['Oui. Son K~ps~ est de 1,1 × 10⁻¹⁰.', 'Yes. Its K~sp~ is 1.1 × 10⁻¹⁰.'], non: ['Presque aucun Ba²⁺ ne se dissout.', 'Almost no Ba²⁺ dissolves.'], voir: 4 },
    { q: ['Une personne respire trop vite. Que se passe-t-il dans son sang?', 'A person breathes too fast. What happens in their blood?'], choix: [['moins de CO₂, pH plus bas', 'less CO₂, lower pH'], ['plus de CO₂, pH plus haut', 'more CO₂, higher pH'], ['moins de CO₂, pH plus haut', 'less CO₂, higher pH']], bon: 2, oui: ['Oui. L’équilibre va vers le CO₂ et use des H₃O⁺.', 'Yes. The equilibrium shifts towards CO₂ and uses up H₃O⁺.'], non: ['Moins de CO₂, pH plus haut.', 'Less CO₂, higher pH.'], voir: 5 },
    { q: ['Quel organe règle la quantité de HCO₃⁻?', 'Which organ controls the amount of HCO₃⁻?'], choix: [['l’estomac', 'the stomach'], ['les reins', 'the kidneys'], ['les poumons', 'the lungs']], bon: 1, oui: ['Oui, en quelques heures ou quelques jours.', 'Yes, over hours or days.'], non: ['Les reins. Les poumons règlent le CO₂.', 'The kidneys. The lungs control CO₂.'], voir: 6 },
    { q: ['Pourquoi remonter lentement après une plongée?', 'Why come up slowly after a dive?'], choix: [['pour garder l’azote dans le sang', 'to keep nitrogen in the blood'], ['pour que l’azote sorte sans faire de bulles', 'so nitrogen can leave without forming bubbles'], ['pour respirer moins d’oxygène', 'to breathe less oxygen']], bon: 1, oui: ['Oui. Il ressort par les poumons.', 'Yes. It leaves through the lungs.'], non: ['Pour que l’azote sorte sans faire de bulles.', 'So nitrogen can leave without forming bubbles.'], voir: 7 },
    { q: ['Le rapport [HCO₃⁻] ÷ [CO₂] passe de 20 à 10. Que fait le pH du sang?', 'The ratio [HCO₃⁻] ÷ [CO₂] goes from 20 to 10. What does blood pH do?'], choix: [['il baisse de 0,3', 'it drops by 0.3'], ['il monte de 0,3', 'it rises by 0.3'], ['il baisse de 10', 'it drops by 10']], bon: 0, oui: ['Oui. [H₃O⁺] double, et log 2 = 0,3.', 'Yes. [H₃O⁺] doubles, and log 2 = 0.3.'], non: ['Il baisse de 0,3 : [H₃O⁺] double, et log 2 = 0,3.', 'It drops by 0.3: [H₃O⁺] doubles, and log 2 = 0.3.'], voir: 6 }
  ],
  loin: [
    { id: 'fluor', titre: ['Le fluorure dans l’eau du robinet', 'Fluoride in tap water'], html: [
      '<p>Dans l’émail, un ion F⁻ peut prendre la place d’un ion OH⁻. Le nouveau solide, la fluorapatite, est moins soluble. Comme il ne contient pas de OH⁻, l’acide a aussi moins de prise sur lui : le pH critique descend. Au Canada, plusieurs villes ajoutent donc un peu de fluorure à l’eau. Santé Canada recommande 0,7 mg par litre et fixe un maximum de 1,5 mg par litre. Le dentifrice en contient beaucoup plus, mais on ne l’avale pas.</p>', '<p>In enamel, an F⁻ ion can take the place of an OH⁻ ion. The new solid, fluorapatite, is less soluble. Because it contains no OH⁻, acid also has less of a grip on it: the critical pH goes down. In Canada, several cities therefore add a little fluoride to their water. Health Canada recommends 0.7 mg per litre and sets a maximum of 1.5 mg per litre. Toothpaste contains much more, but we do not swallow it.</p>'] },
    { id: 'caisson', titre: ['Un caisson hyperbare à Toronto', 'A hyperbaric chamber in Toronto'], html: [
      '<p>L’Hôpital général de Toronto a un caisson pour huit personnes et trois caissons pour une seule personne. On y respire de l’oxygène pur sous pression. Pour le mal des caissons, cela aide de deux façons. La pression redissout l’azote des bulles. L’oxygène pur ne contient pas d’azote, donc celui du sang sort plus vite par les poumons : encore un déplacement d’équilibre. Le même caisson sert contre l’intoxication au monoxyde de carbone.</p>', '<p>Toronto General Hospital has one chamber for eight people and three chambers for one person. Patients breathe pure oxygen under pressure. For decompression sickness, this helps in two ways. Pressure dissolves the nitrogen of the bubbles again. Pure oxygen contains no nitrogen, so the nitrogen in the blood leaves faster through the lungs: another shift in equilibrium. The same chamber is used for carbon monoxide poisoning.</p>'] },
    { id: 'aspirine', titre: ['L’aspirine tamponnée', 'Buffered aspirin'], html: [
      '<p>L’aspirine est un acide faible. Dans l’estomac, très acide, elle garde son proton et peut irriter la paroi. Certains comprimés contiennent donc aussi une base, comme MgO ou CaCO₃, les mêmes que dans les antiacides. La base neutralise un peu d’acide autour du comprimé, et l’aspirine se dissout sous sa forme ionisée. L’idée est jolie, mais ses avantages réels sont encore discutés.</p>', '<p>Aspirin is a weak acid. In the very acidic stomach, it keeps its proton and can irritate the lining. Some tablets therefore also contain a base, such as MgO or CaCO₃, the same ones as in antacids. The base neutralizes some acid around the tablet, and the aspirin dissolves in its ionized form. It is a neat idea, but its real benefits are still debated.</p>'] }
  ],
  sources: [
    ['University of Waterloo, Critical pH and Le Châtelier', 'https://uwaterloo.ca/centre-advanced-science-education/news/critical-ph-and-chatelier-how-everyday-substances-and-habits'],
    ['Journal de l’Association dentaire canadienne, What Is the Critical pH and Why Does a Tooth Dissolve in Acid?', 'https://jcda.ca/sites/default/files/back_issues/vol-69/issue-11/722.pdf'],
    ['Dental Care, Frequency of Intake', 'https://www.dentalcare.com/en-us/ce-courses/ce713/frequency-of-intake'],
    ['University of Chicago, Kidney Stones: Fluid Prescription', 'https://kidneystones.uchicago.edu/fluid-prescription'],
    ['National Kidney Foundation, Kidney Stones Diet and Prevention', 'https://www.kidney.org/kidney-topics/kidney-stones-diet-and-prevention'],
    ['ATSDR, Public Health Statement for Barium', 'https://wwwn.cdc.gov/TSP/PHS/PHS.aspx?phsid=325&toxid=57'],
    ['University of Wisconsin, K~sp~ Table', 'https://www2.chem.wisc.edu/deptfiles/genchem/tables/KspTable.htm'],
    ['OpenStax, Anatomy and Physiology, 26.4 Acid-Base Balance', 'https://openstax.org/books/anatomy-and-physiology/pages/26-4-acid-base-balance'],
    ['OpenStax, Anatomy and Physiology, 26.5 Disorders of Acid-Base Balance', 'https://openstax.org/books/anatomy-and-physiology/pages/26-5-disorders-of-acid-base-balance'],
    ['Virginia Tech, Pulmonary Physiology, Alkalosis and Acidosis', 'https://pressbooks.lib.vt.edu/pulmonaryphysiology/?p=49'],
    ['Merck Manual, Decompression Sickness', 'https://www.merckmanuals.com/en-ca/professional/injuries-poisoning/injury-during-diving-or-work-in-compressed-air/decompression-sickness'],
    ['University Health Network, Hyperbaric Medicine Unit', 'https://www.uhn.ca/Surgery/Treatments_Procedures/Hyperbaric_Medicine_Unit'],
    ['Santé Canada, Fluoride and oral health', 'https://www.canada.ca/en/health-canada/services/healthy-living/your-health/environment/fluorides-human-health.html'],
    ['Frostburg State University, Buffered aspirin', 'https://antoine.frostburg.edu/chem/senese/101-hidden/acidbase/faq/buffered-aspirin.shtml']
  ],
  dire: { fr: { }, en: { } }
};
