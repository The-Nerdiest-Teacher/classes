const LECON = {
  volet: 'C', rang: 100, outils: ['reactions', 'decor'],
  titre: ['Le déplacement double', 'Double displacement'],
  court: ['Déplacement double', 'Double displacement'],
  intro: ['On mélange deux liquides clairs, et un solide de couleur apparaît. Les ions ont changé de partenaire : on apprend à prévoir ce qui se forme.', 'We mix two clear liquids, and a coloured solid appears. The ions have changed partners: we learn to predict what forms.'],
  codes: 'C1.4, C2.2',
  mots: ['précipitation, réaction de précipitation, double décomposition, métathèse, échange d’ions, tableau de solubilité, pluie d’or, iodure de plomb, chlorure d’argent, bleu de Prusse, sulfate de baryum, calculs rénaux', 'precipitation reaction, metathesis, exchange reaction, solubility rules, golden rain, lead iodide, silver chloride, Prussian blue, barium sulfate, barium meal, kidney stones'],
  vignette: [3, 0, 'jaune'],
  blocs: [
    [['L’échange', 'The exchange'], '#cfe0ff', [1, 2]],
    [['Solide ou non', 'Solid or not'], '#ffe3a1', [3, 4, 5]],
    [['Ailleurs', 'Elsewhere'], '#c9efd9', [6, 7]]
  ],
  scenes: [
    { id: 0, titre: ['Le bleu de Berlin', 'Berlin blue'], phrases: [
      ['À Berlin, vers 1706, Johann Jacob Diesbach prépare une couleur {rouge}rouge à partir d’{insectes}insectes.', 'In Berlin, around 1706, Johann Jacob Diesbach is making a {rouge}red colour from {insectes}insects.'],
      ['Il ajoute une {potasse}potasse souillée, et un solide d’un {bleu}bleu profond tombe au fond.', 'He adds some impure {potasse}potash, and a deep {bleu}blue solid sinks to the bottom.'],
      ['Deux liquides mélangés ont donné un nouveau solide : leurs ions ont changé de {partenaires}partenaires.', 'Two mixed liquids have given a new solid: their ions have changed {partenaires}partners.']
    ] },
    { id: 1, titre: ['Quatre ions, un échange', 'Four ions, one exchange'], tag: ['L’échange', 'The exchange'], phrases: [
      ['Le nitrate d’{argent}argent et le chlorure de {sodium}sodium sont dissous : leurs ions nagent {separes}séparés.', '{argent}Silver nitrate and {sodium}sodium chloride are dissolved: their ions swim {separes}apart.'],
      ['On mélange. Chaque ion positif peut maintenant rencontrer l’{autre}autre ion négatif.', 'We mix them. Each positive ion can now meet the {autre}other negative ion.'],
      ['L’argent et le chlorure s’accrochent en un solide {blanc}blanc, le chlorure d’{agcl}argent.', 'Silver and chloride lock together in a {blanc}white solid, silver {agcl}chloride.'],
      ['Deux composés échangent leurs parties : c’est un [w:{double}déplacement double].', 'Two compounds exchange their parts: this is a [w:{double}double displacement].']
    ], ligne: [
      ['AB + CD → AD + CB : chaque partie positive change de partie négative.', 'AB + CD → AD + CB: each positive part changes its negative part.'],
      ['Dans l’eau, les ions sont libres : l’échange se fait en un instant.', 'In water, the ions are free: the exchange takes only an instant.']
    ], question: { q: ['Dans un déplacement double, qu’est-ce qui s’échange?', 'What is exchanged in a double displacement?'], choix: [['Les partenaires des ions positifs', 'The partners of the positive ions'], ['Un élément seul et un métal', 'A single element and a metal'], ['Les noyaux des atomes', 'The nuclei of the atoms']], bon: 0,
      oui: ['Oui! Ag⁺ quitte NO₃⁻ pour Cl⁻, et Na⁺ fait l’échange inverse.', 'Yes! Ag⁺ leaves NO₃⁻ for Cl⁻, and Na⁺ does the reverse.'],
      non: [0, ['Pas tout à fait. Un élément seul intervient dans le déplacement simple. Ici, il y a deux composés.', 'Not quite. A single element takes part in a single displacement. Here, there are two compounds.'], ['Pas tout à fait. Les atomes restent les mêmes. Seules leurs associations changent.', 'Not quite. The atoms stay the same. Only their groupings change.']] } },
    { id: 2, titre: ['Écrire les deux produits', 'Writing the two products'], tag: ['Les formules', 'The formulas'], phrases: [
      ['Prenons le chlorure de calcium et le carbonate de sodium. Les ions positifs {echangent}échangent leur place.', 'Take calcium chloride and sodium carbonate. The positive ions {echangent}swap places.'],
      ['Dans chaque formule, on écrit d’abord l’ion {positif}positif, puis l’ion {negatif}négatif.', 'In each formula, we write the {positif}positive ion first, then the {negatif}negative ion.'],
      ['Les anciens {indices}indices ne suivent pas les ions : on repart des {charges}charges.', 'The old {indices}subscripts do not follow the ions: we start again from the {charges}charges.'],
      ['On obtient du carbonate de calcium et du chlorure de sodium, puis on {equilibre}équilibre l’équation.', 'We get calcium carbonate and sodium chloride, and then we {equilibre}balance the equation.']
    ], ligne: [
      ['CaCl₂ + Na₂CO₃ → CaCO₃ + 2 NaCl.', 'CaCl₂ + Na₂CO₃ → CaCO₃ + 2 NaCl.'],
      ['Une formule dépend des charges de ses deux ions, pas de l’endroit d’où ils viennent.', 'A formula depends on the charges of its two ions, not on where they came from.']
    ], predis: { avant: 2, vu: [2, 'charges'], q: ['Le calcium vient de CaCl₂. Quelle sera la formule de son carbonate?', 'The calcium comes from CaCl₂. What will the formula of its carbonate be?'], choix: [['Ca(CO₃)₂', 'Ca(CO₃)₂'], ['Ca₂CO₃', 'Ca₂CO₃'], ['CaCO₃', 'CaCO₃']], bon: 2 },
      question: { q: ['Quels sont les produits de BaCl₂ et de Na₂SO₄?', 'What are the products of BaCl₂ and Na₂SO₄?'], choix: [['BaNa₂ et Cl₂SO₄', 'BaNa₂ and Cl₂SO₄'], ['BaSO₄ et NaCl', 'BaSO₄ and NaCl'], ['Ba₂SO₄ et NaCl₂', 'Ba₂SO₄ and NaCl₂']], bon: 1,
      oui: ['Oui! Ba²⁺ avec SO₄²⁻, un pour un, et Na⁺ avec Cl⁻, un pour un.', 'Yes! Ba²⁺ with SO₄²⁻, one to one, and Na⁺ with Cl⁻, one to one.'],
      non: [['Pas tout à fait. Deux ions positifs se repoussent. Un composé réunit un positif et un négatif.', 'Not quite. Two positive ions repel each other. A compound brings together a positive and a negative.'], 0, ['Pas tout à fait. Les indices de départ ne suivent pas. Repars des charges : Ba²⁺, SO₄²⁻, Na⁺, Cl⁻.', 'Not quite. The old subscripts do not come along. Start again from the charges: Ba²⁺, SO₄²⁻, Na⁺, Cl⁻.']] } },
    { id: 3, titre: ['Le précipité', 'The precipitate'], tag: ['Le précipité', 'The precipitate'], phrases: [
      ['On verse de l’iodure de potassium dans du nitrate de {pb}plomb : tout devient {jaune}jaune.', 'We pour potassium iodide into {pb}lead nitrate: everything turns {jaune}yellow.'],
      ['Le plomb et l’iodure s’attirent trop {fort}fort pour que l’{eau}eau les sépare.', 'Lead and iodide attract each other too {fort}strongly for {eau}water to pull them apart.'],
      ['Le solide formé dans le liquide est un [w:{precipite}précipité]. Peu à peu, il {tombe}tombe au fond.', 'The solid formed in the liquid is a [w:{precipite}precipitate]. Little by little, it {tombe}sinks to the bottom.'],
      ['Le potassium et le nitrate, eux, restent {dissous}dissous. Rien n’a {change}changé pour eux.', 'Potassium and nitrate stay {dissous}dissolved. Nothing has {change}changed for them.']
    ], ligne: [
      ['Pb(NO₃)₂(aq) + 2 KI(aq) → PbI₂(s) + 2 KNO₃(aq).', 'Pb(NO₃)₂(aq) + 2 KI(aq) → PbI₂(s) + 2 KNO₃(aq).'],
      ['Des ions quittent la solution pour former un solide : voilà pourquoi il y a réaction.', 'Ions leave the solution to form a solid: that is why there is a reaction.']
    ], question: { q: ['Dans ce mélange, que deviennent les ions potassium et nitrate?', 'In this mixture, what happens to the potassium and nitrate ions?'], choix: [['Ils forment le solide jaune', 'They form the yellow solid'], ['Ils s’évaporent', 'They evaporate'], ['Ils restent dissous dans l’eau', 'They stay dissolved in the water']], bon: 2,
      oui: ['Oui! KNO₃ est soluble : ses ions nagent encore, chacun de son côté.', 'Yes! KNO₃ is soluble: its ions are still swimming, each on its own.'],
      non: [['Pas tout à fait. Le jaune est PbI₂. Regarde quels ions sont restés dans le liquide.', 'Not quite. The yellow is PbI₂. Look at which ions stayed in the liquid.'], ['Pas tout à fait. Des ions ne s’évaporent pas : si l’eau partait, il resterait un sel.', 'Not quite. Ions do not evaporate: if the water left, a salt would remain.'], 0] } },
    { id: 4, titre: ['Soluble ou insoluble?', 'Soluble or insoluble?'], tag: ['La solubilité', 'Solubility'], phrases: [
      ['Lequel des deux produits est solide? On le lit dans un {tableau}tableau de solubilité.', 'Which of the two products is a solid? We read it in a {tableau}solubility table.'],
      ['Les composés du sodium, du potassium et de l’ammonium sont tous {solubles}solubles. Tous les {nitrates}nitrates aussi.', 'Compounds of sodium, potassium and ammonium are all {solubles}soluble. So are all {nitrates}nitrates.'],
      ['Les chlorures sont solubles, {sauf}sauf ceux de l’argent et du plomb.', 'Chlorides are soluble, {sauf}except those of silver and lead.'],
      ['Les carbonates, les phosphates et les {oh}hydroxydes sont presque tous {insolubles}insolubles.', 'Carbonates, phosphates and {oh}hydroxides are almost all {insolubles}insoluble.']
    ], ligne: [
      ['On cherche chacun des deux produits dans le tableau. L’insoluble est le précipité.', 'We look up each of the two products in the table. The insoluble one is the precipitate.'],
      ['Le tableau résume des milliers d’essais : il permet de prévoir sans mélanger.', 'The table sums up thousands of tests: it lets us predict without mixing.']
    ], predis: { avant: 2, vu: [2, 'sauf'], q: ['Le chlorure de sodium se dissout. Et le chlorure d’argent?', 'Sodium chloride dissolves. What about silver chloride?'], choix: [['Oui, comme tous les chlorures', 'Yes, like all chlorides'], ['Non, c’est une exception', 'No, it is an exception'], ['Oui, mais il colore l’eau', 'Yes, but it colours the water']], bon: 1 },
      question: { q: ['On mélange du chlorure de cuivre(II) et de l’hydroxyde de sodium. Quel produit précipite?', 'We mix copper(II) chloride and sodium hydroxide. Which product precipitates?'], choix: [['L’hydroxyde de cuivre(II)', 'Copper(II) hydroxide'], ['Le chlorure de sodium', 'Sodium chloride'], ['Les deux', 'Both']], bon: 0,
      oui: ['Oui! Presque tous les hydroxydes sont insolubles. Le chlorure de sodium reste dissous.', 'Yes! Almost all hydroxides are insoluble. Sodium chloride stays dissolved.'],
      non: [0, ['Pas tout à fait. Les composés du sodium sont toujours solubles.', 'Not quite. Sodium compounds are always soluble.'], ['Pas tout à fait. L’un des deux contient du sodium : il reste dissous.', 'Not quite. One of the two contains sodium: it stays dissolved.']] } },
    { id: 5, titre: ['Quand rien ne se forme', 'When nothing forms'], tag: ['Rien', 'Nothing'], phrases: [
      ['On mélange du chlorure de sodium et du nitrate de potassium. Le liquide reste {clair}clair.', 'We mix sodium chloride and potassium nitrate. The liquid stays {clair}clear.'],
      ['Les deux nouveaux composés sont {solubles}solubles : les quatre ions nagent comme {avant}avant.', 'The two new compounds are both {solubles}soluble: the four ions swim as {avant}before.'],
      ['Aucune substance ne s’est formée. Il n’y a donc pas de {reaction}réaction.', 'No substance has formed. So there is no {reaction}reaction.']
    ], ligne: [
      ['Si tous les produits possibles restent dissous, on écrit « aucune réaction ».', 'If all the possible products stay dissolved, we write “no reaction”.'],
      ['Échanger des noms sur le papier ne suffit pas : il faut que des ions quittent la solution.', 'Swapping names on paper is not enough: ions must leave the solution.']
    ], question: { q: ['Pourquoi écrit-on « aucune réaction » ici?', 'Why do we write “no reaction” here?'], choix: [['Les deux solutions ont la même couleur', 'The two solutions have the same colour'], ['Les ions ont disparu', 'The ions have disappeared'], ['Les quatre ions restent libres dans l’eau', 'The four ions stay free in the water']], bon: 2,
      oui: ['Oui! Avant et après, ce sont les mêmes quatre ions dissous.', 'Yes! Before and after, there are the same four dissolved ions.'],
      non: [['Pas tout à fait. La couleur ne décide pas : deux liquides incolores donnent parfois un solide.', 'Not quite. Colour does not decide: two colourless liquids sometimes give a solid.'], ['Pas tout à fait. Ils sont toujours là, dissous. C’est justement pour cela que rien n’a changé.', 'Not quite. They are still there, dissolved. That is exactly why nothing has changed.'], 0] } },
    { id: 6, titre: ['Un gaz ou de l’eau', 'A gas or water'], tag: ['Gaz et eau', 'Gas and water'], phrases: [
      ['Un solide n’est pas la seule {issue}issue : des ions peuvent aussi former un gaz.', 'A solid is not the only {issue}outcome: ions can also form a gas.'],
      ['L’acide chlorhydrique et le carbonate de sodium donnent de l’acide {h2co3}carbonique, qui se {brise}brise aussitôt.', 'Hydrochloric acid and sodium carbonate give {h2co3}carbonic acid, which {brise}breaks down at once.'],
      ['Il devient de l’eau et du dioxyde de {co2}carbone : le mélange {mousse}mousse.', 'It becomes water and {co2}carbon dioxide: the mixture {mousse}fizzes.'],
      ['Un acide et une base, eux, forment de l’{eau}eau : c’est la [w:{neutre}neutralisation].', 'An acid and a base form {eau}water: this is [w:{neutre}neutralization].']
    ], ligne: [
      ['2 HCl + Na₂CO₃ → 2 NaCl + H₂O + CO₂.', '2 HCl + Na₂CO₃ → 2 NaCl + H₂O + CO₂.'],
      ['Un solide, un gaz ou de l’eau : trois signes qu’un déplacement double a lieu.', 'A solid, a gas or water: three signs that a double displacement takes place.']
    ], question: { q: ['Pourquoi le mélange d’acide et de carbonate mousse-t-il?', 'Why does the mixture of acid and carbonate fizz?'], choix: [['L’eau se met à bouillir', 'The water starts to boil'], ['L’acide carbonique se décompose et libère du CO₂', 'Carbonic acid decomposes and releases CO₂'], ['Le sel remonte à la surface', 'The salt rises to the surface']], bon: 1,
      oui: ['Oui! H₂CO₃ donne H₂O et CO₂, et le gaz monte en bulles.', 'Yes! H₂CO₃ gives H₂O and CO₂, and the gas rises in bubbles.'],
      non: [['Pas tout à fait. Le mélange reste tiède. Cherche quel gaz peut naître du carbonate.', 'Not quite. The mixture stays lukewarm. Look for the gas that can come from the carbonate.'], 0, ['Pas tout à fait. Le sel reste dissous. Les bulles sont faites d’un gaz.', 'Not quite. The salt stays dissolved. The bubbles are made of a gas.']] } },
    { id: 7, titre: ['Un précipité à l’hôpital', 'A precipitate at the hospital'], tag: ['À l’hôpital', 'At the hospital'], phrases: [
      ['Dissous, les ions baryum sont {toxiques}toxiques. Pourtant, on boit du sulfate de baryum avant certaines {radio}radiographies.', 'Dissolved barium ions are {toxiques}toxic. Yet people drink barium sulfate before some {radio}X-ray exams.'],
      ['Ce solide est si peu {soluble}soluble que ses ions ne passent pas dans le {corps}corps.', 'This solid is so poorly {soluble}soluble that its ions do not pass into the {corps}body.'],
      ['Il arrête les {rayons}rayons X : sur l’image, l’{estomac}estomac apparaît en blanc.', 'It stops {rayons}X-rays: on the image, the {estomac}stomach shows up in white.']
    ], ligne: [
      ['BaCl₂ + Na₂SO₄ → BaSO₄ + 2 NaCl : le baryum se retrouve enfermé dans un solide.', 'BaCl₂ + Na₂SO₄ → BaSO₄ + 2 NaCl: the barium ends up locked in a solid.'],
      ['La solubilité décide ici entre un poison et un examen sans danger.', 'Here, solubility makes the difference between a poison and a safe exam.']
    ], question: { q: ['Pourquoi le sulfate de baryum n’empoisonne-t-il pas la personne qui le boit?', 'Why does barium sulfate not poison the person who drinks it?'], choix: [['Le baryum n’est jamais toxique', 'Barium is never toxic'], ['Presque aucun ion baryum ne se dissout', 'Almost no barium ions dissolve'], ['Les rayons X détruisent le baryum', 'X-rays destroy the barium']], bon: 1,
      oui: ['Oui! Le solide traverse le corps et en ressort sans se dissoudre.', 'Yes! The solid goes through the body and comes out without dissolving.'],
      non: [['Pas tout à fait. Le chlorure de baryum, qui est soluble, est un poison. Compare les solubilités.', 'Not quite. Barium chloride, which is soluble, is a poison. Compare the solubilities.'], 0, ['Pas tout à fait. Les rayons X sont arrêtés par le baryum, ils ne le détruisent pas.', 'Not quite. X-rays are stopped by the barium, they do not destroy it.']] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['On échange les {partenaires}partenaires, on écrit les formules avec les {charges}charges, puis on équilibre.', 'We swap the {partenaires}partners, write the formulas from the {charges}charges, then balance.'],
      ['Il y a réaction si des ions quittent la solution : dans un {solide}solide, un {gaz}gaz ou de l’{eau}eau.', 'There is a reaction if ions leave the solution: into a {solide}solid, a {gaz}gas or {eau}water.'],
      ['Quant au bleu de Berlin, il a coloré des images jusqu’au {japon}Japon.', 'As for Berlin blue, it coloured pictures as far away as {japon}Japan.']
    ] }
  ],
  buts: [
    ['Reconnaître un déplacement double', 'Recognize a double displacement', 1],
    ['Écrire les formules des deux produits à partir des charges', 'Write the formulas of the two products from the charges', 2],
    ['Expliquer pourquoi un précipité se forme', 'Explain why a precipitate forms', 3],
    ['Prévoir le précipité avec un tableau de solubilité', 'Predict the precipitate with a solubility table', 4],
    ['Reconnaître les cas où il n’y a pas de réaction', 'Recognize the cases where there is no reaction', 5],
    ['Nommer deux autres issues : un gaz, de l’eau', 'Name two other outcomes: a gas, water', 6],
    ['Écrire l’équation équilibrée avec les états', 'Write the balanced equation with the states', 3]
  ],
  comprendre: [
    { id: 'methode', titre: ['La méthode en quatre temps', 'The method in four steps'], html: [
      '<ol><li><b>Sépare les ions.</b> CuSO₄ donne Cu²⁺ et SO₄²⁻. NaOH donne Na⁺ et OH⁻.</li><li><b>Échange.</b> Cu²⁺ va avec OH⁻, Na⁺ va avec SO₄²⁻.</li><li><b>Écris les formules avec les charges.</b> Cu(OH)₂ et Na₂SO₄.</li><li><b>Consulte le tableau de solubilité, puis équilibre.</b> Cu(OH)₂ est insoluble, Na₂SO₄ est soluble :<br>CuSO₄(aq) + 2 NaOH(aq) → Cu(OH)₂(s) + Na₂SO₄(aq)</li></ol><p>Pour équilibrer, compte les ions polyatomiques en bloc : un SO₄ de chaque côté, deux OH de chaque côté.</p>',
      '<ol><li><b>Separate the ions.</b> CuSO₄ gives Cu²⁺ and SO₄²⁻. NaOH gives Na⁺ and OH⁻.</li><li><b>Swap.</b> Cu²⁺ goes with OH⁻, Na⁺ goes with SO₄²⁻.</li><li><b>Write the formulas from the charges.</b> Cu(OH)₂ and Na₂SO₄.</li><li><b>Look at the solubility table, then balance.</b> Cu(OH)₂ is insoluble, Na₂SO₄ is soluble:<br>CuSO₄(aq) + 2 NaOH(aq) → Cu(OH)₂(s) + Na₂SO₄(aq)</li></ol><p>To balance, count the polyatomic ions as blocks: one SO₄ on each side, two OH on each side.</p>'] },
    { id: 'solubilite', titre: ['Le tableau de solubilité', 'The solubility table'], html: [
      '<table><thead><tr><th>Ion</th><th>Soluble?</th><th>Sauf avec</th></tr></thead><tbody><tr><td>Na⁺, K⁺, NH₄⁺</td><td>oui</td><td></td></tr><tr><td>NO₃⁻</td><td>oui</td><td></td></tr><tr><td>Cl⁻, Br⁻, I⁻</td><td>oui</td><td>Ag⁺, Pb²⁺</td></tr><tr><td>SO₄²⁻</td><td>oui</td><td>Ba²⁺, Pb²⁺, Sr²⁺</td></tr><tr><td>OH⁻</td><td>non</td><td>Na⁺, K⁺, Ba²⁺</td></tr><tr><td>CO₃²⁻, PO₄³⁻</td><td>non</td><td>Na⁺, K⁺, NH₄⁺</td></tr></tbody></table><p>« Insoluble » veut dire « très peu soluble » : quelques ions passent toujours dans l’eau. Le sulfate et l’hydroxyde de calcium sont entre les deux : ils se dissolvent un peu.</p>',
      '<table><thead><tr><th>Ion</th><th>Soluble?</th><th>Except with</th></tr></thead><tbody><tr><td>Na⁺, K⁺, NH₄⁺</td><td>yes</td><td></td></tr><tr><td>NO₃⁻</td><td>yes</td><td></td></tr><tr><td>Cl⁻, Br⁻, I⁻</td><td>yes</td><td>Ag⁺, Pb²⁺</td></tr><tr><td>SO₄²⁻</td><td>yes</td><td>Ba²⁺, Pb²⁺, Sr²⁺</td></tr><tr><td>OH⁻</td><td>no</td><td>Na⁺, K⁺, Ba²⁺</td></tr><tr><td>CO₃²⁻, PO₄³⁻</td><td>no</td><td>Na⁺, K⁺, NH₄⁺</td></tr></tbody></table><p>“Insoluble” means “only very slightly soluble”: a few ions always go into the water. Calcium sulfate and calcium hydroxide are in between: they dissolve a little.</p>'] },
    { id: 'simpledouble', titre: ['Simple ou double?', 'Single or double?'], html: [
      '<p>Regarde les réactifs.</p><ul><li><b>Un élément et un composé</b> : déplacement simple.<br>Zn + CuSO₄ → ZnSO₄ + Cu</li><li><b>Deux composés</b> : déplacement double.<br>CuSO₄ + 2 NaOH → Cu(OH)₂ + Na₂SO₄</li></ul><p>Dans un déplacement simple, des électrons passent d’un métal à un ion : les charges changent. Dans un déplacement double, chaque ion garde sa charge du début à la fin.</p>',
      '<p>Look at the reactants.</p><ul><li><b>One element and one compound</b>: single displacement.<br>Zn + CuSO₄ → ZnSO₄ + Cu</li><li><b>Two compounds</b>: double displacement.<br>CuSO₄ + 2 NaOH → Cu(OH)₂ + Na₂SO₄</li></ul><p>In a single displacement, electrons go from a metal to an ion: the charges change. In a double displacement, each ion keeps its charge from start to finish.</p>'] },
    { id: 'pieges', titre: ['Les pièges', 'Common mistakes'], html: [
      '<ul><li><b>Garder les anciens indices.</b> CaCl₂ et Na₂CO₃ ne donnent pas Ca(CO₃)₂. Le 2 de CaCl₂ servait à équilibrer les charges de Ca²⁺ et de Cl⁻.</li><li><b>Réunir deux ions positifs.</b> CaNa n’existe pas.</li><li><b>Couper un ion polyatomique.</b> NO₃⁻, SO₄²⁻, CO₃²⁻ et OH⁻ se déplacent d’un seul bloc.</li><li><b>Écrire une réaction quand tout reste dissous.</b> NaCl(aq) + KNO₃(aq) : aucune réaction.</li><li><b>Laisser H₂CO₃ dans les produits.</b> Il se décompose : écris H₂O + CO₂.</li></ul>',
      '<ul><li><b>Keeping the old subscripts.</b> CaCl₂ and Na₂CO₃ do not give Ca(CO₃)₂. The 2 in CaCl₂ was there to balance the charges of Ca²⁺ and Cl⁻.</li><li><b>Putting two positive ions together.</b> CaNa does not exist.</li><li><b>Cutting up a polyatomic ion.</b> NO₃⁻, SO₄²⁻, CO₃²⁻ and OH⁻ move as one block.</li><li><b>Writing a reaction when everything stays dissolved.</b> NaCl(aq) + KNO₃(aq): no reaction.</li><li><b>Leaving H₂CO₃ among the products.</b> It decomposes: write H₂O + CO₂.</li></ul>'] }
  ],
  exercices: [
    { type: 'perso', id: 'etagere', titre: ['L’étagère de solutions', 'The shelf of solutions'], texte: ['Choisis deux solutions et mélange-les. Six résultats sont à obtenir : trouve une paire pour chacun.', 'Choose two solutions and mix them. There are six results to get: find a pair for each one.'] },
    { type: 'perso', id: 'plaque', titre: ['Prévoir toute une plaque', 'Predicting a whole plate'], texte: ['Chaque puits recevra une goutte de deux solutions. Marque ceux où tu prévois un solide, puis verse.', 'Each well will get a drop of two solutions. Mark the ones where you expect a solid, then pour.'] },
    { type: 'trier', titre: ['Quelle issue?', 'Which outcome?'], texte: ['Range chaque mélange selon ce qui se forme.', 'Sort each mixture according to what forms.'], boites: [['Un solide', 'A solid'], ['Un gaz', 'A gas'], ['De l’eau', 'Water'], ['Aucune réaction', 'No reaction']], items: [
      [['AgNO₃ et KCl', 'AgNO₃ and KCl'], 0, ['AgCl est insoluble.', 'AgCl is insoluble.']],
      [['HCl et K₂CO₃', 'HCl and K₂CO₃'], 1, ['H₂CO₃ se décompose et libère CO₂.', 'H₂CO₃ decomposes and releases CO₂.']],
      [['HCl et NaOH', 'HCl and NaOH'], 2, ['H⁺ et OH⁻ forment H₂O.', 'H⁺ and OH⁻ form H₂O.']],
      [['NaNO₃ et KCl', 'NaNO₃ and KCl'], 3, ['Les deux produits possibles, NaCl et KNO₃, sont solubles.', 'The two possible products, NaCl and KNO₃, are soluble.']],
      [['BaCl₂ et K₂SO₄', 'BaCl₂ and K₂SO₄'], 0, ['BaSO₄ est insoluble.', 'BaSO₄ is insoluble.']],
      [['FeCl₃ et NaOH', 'FeCl₃ and NaOH'], 0, ['Fe(OH)₃ est insoluble, de couleur rouille.', 'Fe(OH)₃ is insoluble, with the colour of rust.']],
      [['HNO₃ et NaHCO₃', 'HNO₃ and NaHCO₃'], 1, ['H₂CO₃ se décompose et libère CO₂.', 'H₂CO₃ decomposes and releases CO₂.']],
      [['NH₄Cl et Na₂SO₄', 'NH₄Cl and Na₂SO₄'], 3, ['Les composés de Na⁺ et de NH₄⁺ sont tous solubles.', 'Compounds of Na⁺ and NH₄⁺ are all soluble.']],
      [['H₂SO₄ et KOH', 'H₂SO₄ and KOH'], 2, ['H⁺ et OH⁻ forment H₂O.', 'H⁺ and OH⁻ form H₂O.']]
    ] },
    { type: 'perso', id: 'sansfin', titre: ['De la formule à l’équation', 'From formula to equation'], texte: ['Écris les deux produits, trouve celui qui précipite, puis équilibre. Les mélanges ne finissent jamais.', 'Write the two products, find the one that precipitates, then balance. There is always another mixture.'] },
    { type: 'equation', titre: ['À équilibrer', 'To balance'], texte: ['Compte les ions polyatomiques en bloc.', 'Count the polyatomic ions as blocks.'], items: [
      { e: 'Pb(NO₃)₂ + KI → PbI₂ + KNO₃', rep: [1, 2, 1, 2], explique: ['Deux NO₃ à gauche et deux I dans PbI₂ : il faut 2 KI et 2 KNO₃.', 'Two NO₃ on the left and two I in PbI₂: it takes 2 KI and 2 KNO₃.'] },
      { e: 'FeCl₃ + NaOH → Fe(OH)₃ + NaCl', rep: [1, 3, 1, 3], explique: ['Trois OH autour de Fe³⁺ : 3 NaOH, donc 3 NaCl.', 'Three OH around Fe³⁺: 3 NaOH, so 3 NaCl.'] },
      { e: 'CaCl₂ + Na₃PO₄ → Ca₃(PO₄)₂ + NaCl', rep: [3, 2, 1, 6], explique: ['Trois Ca et deux PO₄ dans le solide : 3 CaCl₂ et 2 Na₃PO₄, puis 6 NaCl.', 'Three Ca and two PO₄ in the solid: 3 CaCl₂ and 2 Na₃PO₄, then 6 NaCl.'] },
      { e: 'HCl + Na₂CO₃ → NaCl + H₂O + CO₂', rep: [2, 1, 2, 1, 1], explique: ['Deux Na et deux H : 2 NaCl et 2 HCl.', 'Two Na and two H: 2 NaCl and 2 HCl.'] }
    ] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['Tous les nitrates sont solubles dans l’eau', 'All nitrates are soluble in water'], true, ['C’est une règle sans exception courante.', 'This is a rule with no common exception.']],
      [['Un précipité est un solide qui se forme dans un liquide', 'A precipitate is a solid that forms in a liquid'], true, ['Il apparaît quand des ions s’accrochent plus fort que l’eau ne les retient.', 'It appears when ions hold on to each other more strongly than water holds them.']],
      [['Mélanger deux solutions donne toujours une réaction', 'Mixing two solutions always gives a reaction'], false, ['Si tout reste dissous, il n’y a pas de réaction.', 'If everything stays dissolved, there is no reaction.']],
      [['Dans AgNO₃ + NaCl, l’argent finit avec le chlorure', 'In AgNO₃ + NaCl, silver ends up with chloride'], true, ['Chaque ion positif change de partenaire négatif.', 'Each positive ion changes its negative partner.']],
      [['Le 2 de CaCl₂ suit le calcium dans son nouveau composé', 'The 2 in CaCl₂ follows calcium into its new compound'], false, ['On repart des charges : Ca²⁺ et CO₃²⁻ donnent CaCO₃.', 'We start again from the charges: Ca²⁺ and CO₃²⁻ give CaCO₃.']],
      [['Le sulfate de baryum est toxique, car il contient du baryum', 'Barium sulfate is toxic because it contains barium'], false, ['Il ne se dissout presque pas : le baryum reste enfermé dans le solide.', 'It hardly dissolves: the barium stays locked in the solid.']]
    ] },
    { type: 'ecrit', titre: ['Avec tes mots', 'In your own words'], items: [
      [['On mélange du nitrate d’argent et du chlorure de potassium. Écris l’équation équilibrée avec les états.', 'We mix silver nitrate and potassium chloride. Write the balanced equation with the states.'], ['AgNO₃(aq) + KCl(aq) → AgCl(s) + KNO₃(aq). Le chlorure d’argent est une exception parmi les chlorures, il précipite. Le nitrate de potassium est soluble.', 'AgNO₃(aq) + KCl(aq) → AgCl(s) + KNO₃(aq). Silver chloride is an exception among the chlorides, it precipitates. Potassium nitrate is soluble.']],
      [['Quelle solution ajouterais-tu à une eau qui contient des ions Pb²⁺ pour les retirer? Explique.', 'Which solution would you add to water that contains Pb²⁺ ions in order to remove them? Explain.'], ['Une solution dont l’ion négatif forme un solide avec Pb²⁺, par exemple Na₂CO₃ ou Na₂SO₄. Le plomb précipite en PbCO₃ ou en PbSO₄, et il suffit de filtrer. Les ions Na⁺ restent dissous, sans danger.', 'A solution whose negative ion forms a solid with Pb²⁺, such as Na₂CO₃ or Na₂SO₄. The lead precipitates as PbCO₃ or PbSO₄, and filtering is enough. The Na⁺ ions stay dissolved, without danger.']],
      [['Pourquoi n’écrit-on pas d’équation pour NaCl(aq) + KNO₃(aq)?', 'Why do we not write an equation for NaCl(aq) + KNO₃(aq)?'], ['Les produits possibles, NaNO₃ et KCl, sont solubles. Les quatre ions restent libres, avant comme après : aucune substance ne se forme.', 'The possible products, NaNO₃ and KCl, are soluble. The four ions stay free, before and after: no substance forms.']]
    ] }
  ],
  quiz: [
    { q: ['Quels produits donnent K₂CrO₄ et Pb(NO₃)₂?', 'Which products do K₂CrO₄ and Pb(NO₃)₂ give?'], choix: [['PbCrO₄ et KNO₃', 'PbCrO₄ and KNO₃'], ['Pb₂CrO₄ et K(NO₃)₂', 'Pb₂CrO₄ and K(NO₃)₂'], ['PbK et CrO₄NO₃', 'PbK and CrO₄NO₃']], bon: 0, oui: ['Oui! Pb²⁺ avec CrO₄²⁻, et K⁺ avec NO₃⁻.', 'Yes! Pb²⁺ with CrO₄²⁻, and K⁺ with NO₃⁻.'], non: ['Pas tout à fait. Repars des charges : Pb²⁺, CrO₄²⁻, K⁺, NO₃⁻.', 'Not quite. Start again from the charges: Pb²⁺, CrO₄²⁻, K⁺, NO₃⁻.'], voir: 2 },
    { q: ['Lequel de ces composés est insoluble?', 'Which of these compounds is insoluble?'], choix: [['KNO₃', 'KNO₃'], ['NaOH', 'NaOH'], ['CaCO₃', 'CaCO₃']], bon: 2, oui: ['Oui! C’est la craie, le marbre, la coquille d’œuf.', 'Yes! It is chalk, marble, eggshell.'], non: ['Pas tout à fait. Les composés du sodium et du potassium sont toujours solubles.', 'Not quite. Sodium and potassium compounds are always soluble.'], voir: 4 },
    { q: ['Pourquoi PbI₂ forme-t-il un solide?', 'Why does PbI₂ form a solid?'], choix: [['Il est jaune', 'It is yellow'], ['Ses ions s’attirent plus fort que l’eau ne les sépare', 'Its ions attract each other more strongly than water separates them'], ['L’eau s’est évaporée', 'The water has evaporated']], bon: 1, oui: ['Oui! L’eau n’arrive pas à les tenir à distance.', 'Yes! Water cannot keep them apart.'], non: ['Pas tout à fait. Pense à la lutte entre l’attraction des ions et l’eau.', 'Not quite. Think of the contest between the attraction of the ions and the water.'], voir: 3 },
    { q: ['On mélange NaCl(aq) et Ca(NO₃)₂(aq). Que se passe-t-il?', 'We mix NaCl(aq) and Ca(NO₃)₂(aq). What happens?'], choix: [['CaCl₂ précipite', 'CaCl₂ precipitates'], ['NaNO₃ précipite', 'NaNO₃ precipitates'], ['Aucune réaction', 'No reaction']], bon: 2, oui: ['Oui! CaCl₂ et NaNO₃ sont solubles tous les deux.', 'Yes! CaCl₂ and NaNO₃ are both soluble.'], non: ['Pas tout à fait. Cherche les deux produits dans le tableau de solubilité.', 'Not quite. Look up both products in the solubility table.'], voir: 5 },
    { q: ['Quel réactif libère du CO₂ avec un acide?', 'Which reactant releases CO₂ with an acid?'], choix: [['K₂CO₃', 'K₂CO₃'], ['K₂SO₄', 'K₂SO₄'], ['KCl', 'KCl']], bon: 0, oui: ['Oui! Un carbonate et un acide donnent H₂CO₃, qui se décompose.', 'Yes! A carbonate and an acid give H₂CO₃, which decomposes.'], non: ['Pas tout à fait. Le gaz contient du carbone : cherche-le dans la formule.', 'Not quite. The gas contains carbon: look for it in the formula.'], voir: 6 },
    { q: ['Laquelle de ces réactions est un déplacement double?', 'Which of these reactions is a double displacement?'], choix: [['Zn + 2 HCl → ZnCl₂ + H₂', 'Zn + 2 HCl → ZnCl₂ + H₂'], ['BaCl₂ + Na₂SO₄ → BaSO₄ + 2 NaCl', 'BaCl₂ + Na₂SO₄ → BaSO₄ + 2 NaCl'], ['2 Mg + O₂ → 2 MgO', '2 Mg + O₂ → 2 MgO']], bon: 1, oui: ['Oui! Deux composés y échangent leurs ions.', 'Yes! Two compounds exchange their ions.'], non: ['Pas tout à fait. Cherche deux composés parmi les réactifs.', 'Not quite. Look for two compounds among the reactants.'], voir: 1 },
    { q: ['CuCl₂(aq) + NaOH(aq) : quel coefficient reçoit NaOH?', 'CuCl₂(aq) + NaOH(aq): which coefficient does NaOH get?'], choix: [['1', '1'], ['2', '2'], ['3', '3']], bon: 1, oui: ['Oui! Cu(OH)₂ demande deux OH⁻.', 'Yes! Cu(OH)₂ needs two OH⁻.'], non: ['Pas tout à fait. Écris d’abord l’hydroxyde de Cu²⁺, puis compte les OH.', 'Not quite. First write the hydroxide of Cu²⁺, then count the OH.'], voir: 2 },
    { q: ['Dans quel état se trouve KNO₃ après la réaction de Pb(NO₃)₂ et de KI?', 'What state is KNO₃ in after the reaction of Pb(NO₃)₂ and KI?'], choix: [['(s)', '(s)'], ['(g)', '(g)'], ['(aq)', '(aq)']], bon: 2, oui: ['Oui! Ses ions sont restés dissous.', 'Yes! Its ions have stayed dissolved.'], non: ['Pas tout à fait. Il est soluble : ses ions sont encore dans l’eau.', 'Not quite. It is soluble: its ions are still in the water.'], voir: 3 }
  ],
  loin: [
    { id: 'reins', titre: ['Des cristaux dans les reins', 'Crystals in the kidneys'], html: [
      '<p>L’urine contient des ions calcium et des ions oxalate. Quand elle est trop concentrée, ils se rencontrent et précipitent :</p><p>Ca²⁺(aq) + C₂O₄²⁻(aq) → CaC₂O₄(s)</p><p>Les petits cristaux peuvent grossir et devenir des calculs rénaux. Ceux qui contiennent du calcium sont les plus courants. Le premier conseil de la National Kidney Foundation est de boire assez, afin que les ions restent dissous. L’organisme ajoute qu’il ne faut pas se priver de calcium.</p>',
      '<p>Urine contains calcium ions and oxalate ions. When it is too concentrated, they meet and precipitate:</p><p>Ca²⁺(aq) + C₂O₄²⁻(aq) → CaC₂O₄(s)</p><p>The small crystals can grow into kidney stones. Those that contain calcium are the most common. The National Kidney Foundation’s first advice is to drink enough, so that the ions stay dissolved. It adds that people should not cut out calcium.</p>'] },
    { id: 'photo', titre: ['Des précipités sensibles à la lumière', 'Precipitates that react to light'], html: [
      '<p>Le chlorure d’argent tout frais est blanc. À la lumière vive, il fonce en quelques minutes : la lumière en tire de minuscules grains d’argent métallique. Le bromure d’argent réagit plus lentement, et l’iodure presque pas.</p><p>La photographie en noir et blanc repose sur cette réaction. Le film porte des grains de bromure d’argent, préparés par déplacement double : AgNO₃(aq) + KBr(aq) → AgBr(s) + KNO₃(aq). Là où la lumière a frappé, l’image devient noire. Voilà pourquoi le film s’appelle un négatif.</p>',
      '<p>Fresh silver chloride is white. In bright light, it darkens within minutes: the light draws out tiny grains of silver metal. Silver bromide reacts more slowly, and the iodide hardly at all.</p><p>Black and white photography relies on this reaction. The film carries grains of silver bromide, prepared by double displacement: AgNO₃(aq) + KBr(aq) → AgBr(s) + KNO₃(aq). Where the light has struck, the image turns black. That is why the film is called a negative.</p>'] },
    { id: 'bleu', titre: ['Le secret du bleu', 'The secret of the blue'], html: [
      '<p>Diesbach voulait obtenir une laque rouge à partir de cochenilles, des insectes séchés. La potasse que lui avait donnée Johann Konrad Dippel avait servi à traiter du sang : elle apportait des ions qui contiennent du fer et du cyanure. Avec le fer de la recette, ils ont formé un solide bleu très peu soluble.</p><p>Avant lui, le seul bleu vif qui durait venait du lapis-lazuli, une pierre hors de prix. Le bleu de Berlin, aussi appelé bleu de Prusse, a vite conquis les peintres : Watteau, les impressionnistes, Picasso, et Hokusai au Japon.</p>',
      '<p>Diesbach wanted a red lake pigment from cochineal, which is made of dried insects. The potash that Johann Konrad Dippel had given him had been used to treat blood: it brought ions that contain iron and cyanide. With the iron in the recipe, they formed a blue solid that hardly dissolves.</p><p>Before it, the only bright blue that lasted came from lapis lazuli, an extremely expensive stone. Berlin blue, also called Prussian blue, soon won over painters: Watteau, the Impressionists, Picasso, and Hokusai in Japan.</p>'] }
  ],
  sources: [
    ['Musée national suisse, L’alchimiste suisse et son nouveau bleu', 'https://blog.nationalmuseum.ch/en/2026/03/the-swiss-alchemist-who-invented-a-new-shade-of-blue/'],
    ['Royal Society of Chemistry, Precipitation reactions of lead nitrate', 'https://edu.rsc.org/experiments/precipitation-reactions-of-lead-nitrate/515.article'],
    ['Royal Society of Chemistry, Silver and lead halides', 'https://edu.rsc.org/experiments/silver-and-lead-halides/1770.article'],
    ['The Open University, Metals in medicine : le sulfate de baryum', 'https://www.open.edu/openlearn/science-maths-technology/metals-medicine/content-section-2.2.1'],
    ['National Kidney Foundation, Calcium oxalate stones', 'https://www.kidney.org/kidney-topics/calcium-oxalate-stones'],
    ['American Chemical Society, Developing photographs', 'https://acs.org/content/dam/acsorg/education/outreach/celebrating-chemistry/2024-ncw/developing-photographs.pdf'],
    ['Royal Society of Chemistry, An effervescent universal indicator rainbow', 'https://edu.rsc.org/resources/an-effervescent-universal-indicator-rainbow/701.article']
  ],
  dire: { fr: {}, en: {} }
};
