const LECON = {
  volet: 'D', rang: 170, outils: 'thermo',
  titre: ['Comparer les sources d’énergie', 'Comparing energy sources'], court: ['Sources d’énergie', 'Energy sources'],
  intro: ['Atomes, rivières, vent, gaz, soleil : aucune source d’énergie n’est parfaite. Des nombres et des images pour les comparer.', 'Atoms, rivers, wind, gas, sun: no energy source is perfect. Numbers and pictures to compare them.'],
  codes: 'D3.1, D1.1',
  vignette: [2, 1, 'turbine'],
  couleurs: { r: '#12884f', n: '#c2420e' },
  blocs: [
    [['D’où vient l’électricité', 'Where electricity comes from'], '#cfe0ff', [1, 2]],
    [['Comparer', 'Compare'], '#ffe08a', [3, 4, 5]],
    [['Au-delà de la centrale', 'Beyond the power plant'], '#bff0d3', [6, 7]]
  ],
  scenes: [
    { id: 0, titre: ['Au bout du fil', 'At the end of the wire'], phrases: [
      ['Tu branches ton {tel}téléphone. L’énergie arrive par un fil, mais elle vient de loin.', 'You plug in your {tel}phone. The energy comes through a wire, but it comes from far away.'],
      ['Elle vient d’un {noyau}noyau qui se casse, d’une {riviere}rivière qui tombe, du {vent}vent, ou d’un gaz qui {brule}brûle.', 'It comes from a {noyau}nucleus that splits, a {riviere}river that falls, the {vent}wind, or a gas that {brule}burns.']
    ] },
    { id: 1, titre: ['L’électricité de l’Ontario', 'Ontario’s electricity'], tag: ['en Ontario', 'in Ontario'], phrases: [
      ['En Ontario, près de la moitié de l’électricité vient du {nucleaire}nucléaire, et presque un quart vient de l’{eau}eau.', 'In Ontario, nearly half of the electricity comes from {nucleaire}nuclear power, and almost a quarter from {eau}water.'],
      ['Le {gaz}gaz en donne un cinquième. Le {vent}vent et le soleil donnent presque tout le reste.', '{gaz}Gas provides a fifth. {vent}Wind and sun give almost all the rest.'],
      ['L’eau, le vent et le soleil sont [r:{renouv}renouvelables]. La réserve d’uranium et de gaz, elle, [n:{epuise}s’épuise].', 'Water, wind and sun are [r:{renouv}renewable]. The supply of uranium and gas [n:{epuise}runs out].']
    ],
      ligne: [['En 2025 : nucléaire 46 %, eau 23 %, gaz 19 %, vent 9 %, soleil 2 %.', 'In 2025: nuclear 46%, water 23%, gas 19%, wind 9%, sun 2%.'], ['Renouvelable : la nature le refait aussi vite qu’on l’utilise.', 'Renewable: nature replaces it as fast as we use it.']],
      question: { q: ['Laquelle de ces sources n’est pas renouvelable?', 'Which of these sources is not renewable?'], choix: [['le vent', 'wind'], ['l’uranium', 'uranium'], ['la biomasse', 'biomass']], bon: 1, oui: ['Oui! On l’extrait de mines, et il ne se refait pas.', 'Yes! It is dug out of mines, and it does not come back.'], non: [['Pas tout à fait. Le Soleil refait du vent chaque jour.', 'Not quite. The Sun makes new wind every day.'], 0, ['Pas tout à fait. Les plantes repoussent.', 'Not quite. Plants grow back.']] } },
    { id: 2, titre: ['Faire tourner un alternateur', 'Turning a generator'], tag: ['la chaîne', 'the chain'], phrases: [
      ['Charbon, uranium ou biomasse : dans ces centrales, on {chauffe}chauffe de l’eau.', 'Coal, uranium or biomass: in these plants, we {chauffe}heat water.'],
      ['La {vapeur}vapeur fait tourner une {turbine}turbine, qui entraîne un alternateur. Le courant part dans les {fils}fils.', 'The {vapeur}steam turns a {turbine}turbine, which drives a generator. The current leaves through the {fils}wires.'],
      ['Un barrage ou une éolienne {saute}saute l’étape de la chaleur. Un panneau solaire n’a même pas de {rien}turbine.', 'A dam or a wind turbine {saute}skips the heat step. A solar panel does not even have a {rien}turbine.']
    ],
      ligne: [['Énergie chimique ou nucléaire → chaleur → mouvement → électricité', 'Chemical or nuclear energy → heat → motion → electricity'], ['À chaque conversion, une partie de l’énergie part en chaleur.', 'At each conversion, part of the energy leaves as heat.']],
      question: { q: ['Quelle source produit de l’électricité sans rien faire tourner?', 'Which source makes electricity without turning anything?'], choix: [['la biomasse', 'biomass'], ['l’énergie marémotrice', 'tidal power'], ['le panneau solaire', 'the solar panel']], bon: 2, oui: ['Oui! La lumière met directement des électrons en mouvement.', 'Yes! Light sets electrons moving directly.'], non: [['Pas tout à fait. On la brûle pour faire de la vapeur.', 'Not quite. It is burned to make steam.'], ['Pas tout à fait. La marée fait tourner une turbine.', 'Not quite. The tide turns a turbine.'], 0] } },
    { id: 3, titre: ['Le rendement', 'Efficiency'], tag: ['rendement', 'efficiency'], phrases: [
      ['Le {rendement}rendement est la part de l’énergie de départ qui devient de l’électricité.', '{rendement}Efficiency is the share of the starting energy that becomes electricity.'],
      ['Une centrale au charbon ou à l’uranium n’en garde qu’un {tiers}tiers. Le reste part en {chaleur}chaleur.', 'A coal or uranium plant keeps only a {tiers}third. The rest leaves as {chaleur}heat.'],
      ['Une éolienne capte environ la {moitie}moitié de l’énergie du vent. Un barrage garde neuf {dixiemes}dixièmes de celle de l’eau.', 'A wind turbine captures about {moitie}half of the energy of the wind. A dam keeps nine {dixiemes}tenths of the energy of the water.']
    ],
      predis: { avant: 1, vu: [1, 'tiers'], q: ['Quelle part de l’énergie du charbon devient de l’électricité?', 'What share of the energy of coal becomes electricity?'], choix: [['un tiers', 'a third'], ['deux tiers', 'two thirds'], ['presque tout', 'almost all']], bon: 0 },
      ligne: [['Rendement = énergie utile ÷ énergie fournie × 100', 'Efficiency = useful energy ÷ energy supplied × 100'], ['Un panneau solaire a un rendement d’environ 20 %, mais la lumière est gratuite.', 'A solar panel has an efficiency of about 20%, but light is free.']],
      question: { q: ['Une centrale reçoit 500 MJ de combustible et livre 200 MJ d’électricité. Son rendement est de…', 'A plant receives 500 MJ of fuel and delivers 200 MJ of electricity. Its efficiency is…'], choix: [['250 %', '250%'], ['40 %', '40%'], ['60 %', '60%']], bon: 1, oui: ['Oui! 200 ÷ 500 = 0,40.', 'Yes! 200 ÷ 500 = 0.40.'], non: [['Pas tout à fait. Aucune centrale ne crée de l’énergie.', 'Not quite. No power plant creates energy.'], 0, ['Pas tout à fait. 60 %, c’est la part perdue.', 'Not quite. 60% is the share that is lost.']] } },
    { id: 4, titre: ['Les gaz à effet de serre', 'Greenhouse gases'], tag: ['CO₂', 'CO₂'], phrases: [
      ['Pour comparer, on compte {tout}tout : la construction, le combustible et le démontage.', 'To compare, we count {tout}everything: building, fuel and dismantling.'],
      ['Pour un même kilowattheure, le {charbon}charbon émet environ huit cent vingt grammes de CO₂, et le {gaz}gaz, quatre cent quatre-vingt-dix.', 'For the same kilowatt-hour, {charbon}coal emits about eight hundred and twenty grams of CO₂, and {gaz}gas, four hundred and ninety.'],
      ['Le {solaire}solaire en émet moins de cinquante, l’eau vingt-quatre, le nucléaire et le vent environ {douze}douze.', '{solaire}Solar emits less than fifty, water twenty-four, nuclear and wind about {douze}twelve.']
    ],
      ligne: [['Valeurs médianes publiées par le GIEC en 2014, en g de CO₂ par kWh.', 'Median values published by the IPCC in 2014, in g of CO₂ per kWh.'], ['Renouvelable ne veut pas dire zéro : la biomasse est à 230.', 'Renewable does not mean zero: biomass is at 230.']],
      question: { q: ['D’où viennent surtout les émissions d’un panneau solaire?', 'Where do the emissions of a solar panel mostly come from?'], choix: [['de sa fabrication', 'from making it'], ['de la lumière qu’il absorbe', 'from the light it absorbs'], ['de son nettoyage', 'from cleaning it']], bon: 0, oui: ['Oui! Purifier le silicium demande beaucoup d’énergie.', 'Yes! Purifying silicon takes a lot of energy.'], non: [0, ['Pas tout à fait. Rien ne brûle quand il fonctionne.', 'Not quite. Nothing burns while it works.'], ['Pas tout à fait. La pluie s’en charge souvent.', 'Not quite. Rain often takes care of that.']] } },
    { id: 5, titre: ['L’eau, la terre, les animaux', 'Water, land, animals'], tag: ['autres effets', 'other effects'], phrases: [
      ['Un barrage {inonde}inonde une vallée et bloque le passage des {poissons}poissons.', 'A dam {inonde}floods a valley and blocks the way of the {poissons}fish.'],
      ['En Nouvelle-Écosse, la centrale {maree}marémotrice d’Annapolis a fermé en deux mille dix-neuf : sa turbine {tuait}tuait trop de poissons.', 'In Nova Scotia, the Annapolis {maree}tidal station closed in twenty nineteen: its turbine {tuait}killed too many fish.'],
      ['Le nucléaire, lui, laisse un combustible {use}usé qui reste radioactif très longtemps. Il faut le garder {isole}isolé.', 'Nuclear power leaves {use}used fuel that stays radioactive for a very long time. It must be kept {isole}isolated.']
    ],
      ligne: [['Le Canada garde environ 3,4 millions de grappes de combustible usé.', 'Canada stores about 3.4 million bundles of used fuel.'], ['Bien placer une éolienne réduit beaucoup le nombre d’oiseaux tués.', 'Placing a wind turbine well greatly reduces the number of birds killed.']],
      question: { q: ['Pourquoi un barrage nuit-il au saumon?', 'Why does a dam harm salmon?'], choix: [['il réchauffe toute la mer', 'it warms the whole sea'], ['il rend l’eau salée', 'it makes the water salty'], ['il bloque sa remontée vers les frayères', 'it blocks its way up to the spawning grounds']], bon: 2, oui: ['Oui! Certaines échelles à poissons aident, mais pas toujours assez.', 'Yes! Some fish ladders help, but not always enough.'], non: [['Pas tout à fait. Pense à son trajet dans la rivière.', 'Not quite. Think of its journey in the river.'], ['Pas tout à fait. L’eau reste douce.', 'Not quite. The water stays fresh.'], 0] } },
    { id: 6, titre: ['De l’énergie pour obtenir de l’énergie', 'Energy to get energy'], tag: ['énergie nette', 'net energy'], phrases: [
      ['Extraire un combustible demande aussi de l’{energie}énergie. Seul le {surplus}surplus est utile.', 'Extracting a fuel also takes {energie}energy. Only the {surplus}surplus is useful.'],
      ['Pour un baril de bitume des sables de l’Alberta, il en faut {trois}trois fois plus que pour un baril de pétrole ordinaire.', 'A barrel of bitumen from Alberta’s oil sands takes {trois}three times as much as a barrel of ordinary oil.'],
      ['Le bioéthanol de {mais}maïs rend environ {deux}deux unités d’énergie pour une dépensée. Et ce maïs occupe des champs.', 'Ethanol from {mais}corn returns about {deux}two units of energy for one spent. And this corn takes up fields.']
    ],
      ligne: [['Énergie nette = énergie obtenue − énergie dépensée', 'Net energy = energy obtained − energy spent'], ['Une source peut être renouvelable et rapporter peu.', 'A source can be renewable and yield little.']],
      question: { q: ['Un carburant rend 2 MJ pour 1 MJ dépensé. Quelle est l’énergie nette?', 'A fuel returns 2 MJ for 1 MJ spent. What is the net energy?'], choix: [['2 MJ', '2 MJ'], ['1 MJ', '1 MJ'], ['3 MJ', '3 MJ']], bon: 1, oui: ['Oui! 2 − 1 = 1 MJ vraiment gagné.', 'Yes! 2 − 1 = 1 MJ really gained.'], non: [['Pas tout à fait. Enlève ce qu’on a dépensé.', 'Not quite. Subtract what was spent.'], 0, ['Pas tout à fait. On soustrait, on n’additionne pas.', 'Not quite. We subtract, we do not add.']] } },
    { id: 7, titre: ['La maison chauffée par le sol', 'The house heated by the ground'], tag: ['géothermie', 'geothermal'], phrases: [
      ['À quelques mètres de profondeur, le {sol}sol garde presque la même température toute l’année.', 'A few metres down, the {sol}ground keeps almost the same temperature all year.'],
      ['Un liquide y {circule}circule et ramasse de la chaleur. Une pompe la {concentre}concentre dans la maison.', 'A liquid {circule}flows through it and picks up heat. A pump {concentre}concentrates it in the house.'],
      ['Elle {deplace}déplace trois à cinq fois plus d’énergie qu’elle n’en consomme. L’été, elle travaille à l’{envers}envers.', 'It {deplace}moves three to five times as much energy as it uses. In summer, it works in {envers}reverse.']
    ],
      ligne: [['Une pompe à chaleur ne crée pas la chaleur : elle la déplace.', 'A heat pump does not create heat: it moves it.'], ['L’installation coûte cher, mais les tuyaux durent plus de 50 ans.', 'Installing it is expensive, but the pipes last more than 50 years.']],
      question: { q: ['Une pompe consomme 1 kWh d’électricité et livre 4 kWh de chaleur. D’où viennent les 3 autres?', 'A pump uses 1 kWh of electricity and delivers 4 kWh of heat. Where do the other 3 come from?'], choix: [['du sol', 'from the ground'], ['de nulle part', 'from nowhere'], ['du liquide, qui brûle', 'from the liquid, which burns']], bon: 0, oui: ['Oui! L’énergie totale est conservée.', 'Yes! The total energy is conserved.'], non: [0, ['Pas tout à fait. L’énergie ne se crée pas.', 'Not quite. Energy is not created.'], ['Pas tout à fait. Le liquide circule sans brûler.', 'Not quite. The liquid flows without burning.']] } },
    { id: 'bilan', titre: ['Bilan', 'The big picture'], phrases: [
      ['On compare les sources sur plusieurs plans : le {rendement}rendement, les {gaz}émissions, l’eau, la terre et les animaux.', 'We compare sources in several ways: {rendement}efficiency, {gaz}emissions, water, land and animals.'],
      ['Aucune n’est parfaite. Le meilleur choix dépend du {lieu}lieu, et souvent on en {melange}mélange plusieurs.', 'None is perfect. The best choice depends on the {lieu}place, and often several are {melange}mixed.']
    ] }
  ],
  buts: [
    ['distinguer une source renouvelable d’une source non renouvelable', 'tell a renewable source from a non-renewable one', 1],
    ['suivre les conversions d’énergie dans une centrale', 'follow the energy conversions in a power plant', 2],
    ['calculer et comparer des rendements', 'calculate and compare efficiencies', 3],
    ['comparer les émissions sur toute la vie d’une centrale', 'compare emissions over the whole life of a plant', 4],
    ['nommer des effets sur l’eau, la terre et les animaux', 'name effects on water, land and animals', 5],
    ['tenir compte de l’énergie dépensée pour en obtenir', 'take into account the energy spent to get energy', 6],
    ['expliquer le chauffage géothermique d’une maison', 'explain geothermal heating of a house', 7]
  ],
  comprendre: [
    { id: 'chiffres', titre: ['Les chiffres de la leçon', 'The numbers in this lesson'], html: [
      '<table><tr><th>Source</th><th>Rendement</th><th>g CO₂</th></tr><tr><td>eau</td><td>90 %</td><td>24</td></tr><tr><td>vent</td><td>50 %</td><td>11</td></tr><tr><td>gaz</td><td>45 %</td><td>490</td></tr><tr><td>charbon</td><td>34 %</td><td>820</td></tr><tr><td>nucléaire</td><td>33 %</td><td>12</td></tr><tr><td>soleil</td><td>20 %</td><td>48</td></tr></table><p>La dernière colonne donne les grammes de CO₂ par kWh. Le gaz est celui d’une centrale à cycle combiné. Ce sont des ordres de grandeur. Une centrale neuve et une vieille centrale ne donnent pas le même résultat.</p>',
      '<table><tr><th>Source</th><th>Efficiency</th><th>g CO₂</th></tr><tr><td>water</td><td>90%</td><td>24</td></tr><tr><td>wind</td><td>50%</td><td>11</td></tr><tr><td>gas</td><td>45%</td><td>490</td></tr><tr><td>coal</td><td>34%</td><td>820</td></tr><tr><td>nuclear</td><td>33%</td><td>12</td></tr><tr><td>sun</td><td>20%</td><td>48</td></tr></table><p>The last column gives the grams of CO₂ per kWh. The gas plant is a combined cycle plant. These are orders of magnitude. A new plant and an old plant do not give the same result.</p>'] },
    { id: 'critique', titre: ['Deux sources, deux chiffres', 'Two sources, two numbers'], html: [
      '<p>Le programme de l’Ontario, publié en 2008, dit qu’un baril de bitume demande environ quatre barils d’eau, qui ne peut pas être recyclée. Ressources naturelles Canada écrit aujourd’hui qu’environ 80 % de l’eau est recyclée dans les mines établies, et 94 % quand on extrait le bitume sous terre.</p><p>Avant de choisir un chiffre, demande-toi : de quelle année est-il? Qui l’a publié, et dans quel but? Parle-t-on de toute l’eau utilisée, ou seulement de l’eau nouvelle?</p>',
      '<p>The Ontario curriculum, published in 2008, says that a barrel of bitumen takes about four barrels of water, which cannot be recycled. Natural Resources Canada now writes that about 80% of the water is recycled in established mines, and 94% when the bitumen is extracted underground.</p><p>Before choosing a number, ask yourself: what year is it from? Who published it, and why? Is it all the water used, or only new water?</p>'] },
    { id: 'rendementbas', titre: ['Un rendement bas, est-ce grave?', 'Is a low efficiency bad?'], html: [
      '<p>Cela dépend de ce qu’on perd. Si une centrale au gaz perd la moitié de l’énergie, on a brûlé deux fois plus de gaz et émis deux fois plus de CO₂. Si un panneau perd 80 % de la lumière, on n’a rien brûlé : il faut seulement une plus grande surface.</p><p>La chaleur perdue peut aussi servir. Une usine de cogénération produit de l’électricité et chauffe des bâtiments avec la vapeur qui reste.</p>',
      '<p>It depends on what is lost. If a gas plant loses half of the energy, twice as much gas was burned and twice as much CO₂ was emitted. If a panel loses 80% of the light, nothing was burned: only a larger area is needed.</p><p>The lost heat can also be used. A cogeneration plant makes electricity and heats buildings with the steam that is left.</p>'] }
  ],
  exercices: [
    { type: 'perso', id: 'reseau', titre: ['Compose un réseau', 'Build a grid'], texte: ['Choisis la part de chaque source. Regarde les émissions moyennes et la part renouvelable.', 'Choose the share of each source. Watch the average emissions and the renewable share.'] },
    { type: 'perso', id: 'cent', titre: ['Cent carreaux d’énergie', 'One hundred tiles of energy'], texte: ['Choisis une source. Chaque carreau est un centième de l’énergie de départ.', 'Choose a source. Each tile is one hundredth of the starting energy.'] },
    { type: 'nommer', titre: ['Une centrale thermique', 'A thermal power plant'], texte: ['Choisis le nom du numéro allumé.', 'Choose the name of the lit number.'], image: 'centrale', points: [
      [-4.45, -.3, ['chaudière', 'boiler'], ['Le combustible y chauffe l’eau.', 'The fuel heats the water there.']],
      [-2.9, 3.2, ['vapeur', 'steam'], ['Elle sort sous forte pression.', 'It leaves under high pressure.']],
      [.4, 3.0, ['turbine', 'turbine'], ['La vapeur pousse ses pales.', 'The steam pushes its blades.']],
      [5.0, 3.0, ['alternateur', 'generator'], ['Il change le mouvement en électricité.', 'It turns motion into electricity.']],
      [4.2, -2.5, ['condenseur', 'condenser'], ['L’eau froide d’un lac y retransforme la vapeur en eau.', 'Cold lake water turns the steam back into water there.']]] },
    { type: 'trier', titre: ['Renouvelable ou non?', 'Renewable or not?'], boites: [['renouvelable', 'renewable'], ['non renouvelable', 'non-renewable']], items: [
      [['la marée', 'tides'], 0, ['La Lune et le Soleil l’entretiennent.', 'The Moon and the Sun keep them going.']], [['le gaz naturel', 'natural gas'], 1, ['Il lui a fallu des millions d’années.', 'It took millions of years to form.']], [['le bois d’une forêt bien gérée', 'wood from a well-managed forest'], 0, ['À condition de replanter autant qu’on coupe.', 'As long as we replant as much as we cut.']], [['l’uranium', 'uranium'], 1, ['On l’extrait de mines.', 'It is dug out of mines.']], [['la chaleur du sol', 'the heat of the ground'], 0, ['Le Soleil et la Terre la refont.', 'The Sun and the Earth replace it.']], [['le bitume', 'bitumen'], 1, ['C’est un combustible fossile.', 'It is a fossil fuel.']]] },
    { type: 'calcul', titre: ['Quelques calculs', 'Some calculations'], items: [
      { q: ['Une centrale au charbon a un rendement de 34 %. Combien de kWh de charbon faut-il pour livrer 100 kWh d’électricité?', 'A coal plant has an efficiency of 34%. How many kWh of coal are needed to deliver 100 kWh of electricity?'], rep: 294, tol: .01, unite: ['kWh', 'kWh'], explique: ['100 ÷ 0,34 = 294 kWh. Les 194 autres partent en chaleur.', '100 ÷ 0.34 = 294 kWh. The other 194 leave as heat.'] },
      { q: ['Une maison utilise 750 kWh par mois. Combien de kg de CO₂ cela fait-il avec du gaz, à 490 g/kWh?', 'A house uses 750 kWh a month. How many kg of CO₂ is that with gas, at 490 g/kWh?'], rep: 367.5, tol: .01, unite: ['kg', 'kg'], explique: ['750 × 490 = 367 500 g, donc environ 368 kg. Avec du vent, à 11 g/kWh, ce serait 8 kg.', '750 × 490 = 367,500 g, so about 368 kg. With wind, at 11 g/kWh, it would be 8 kg.'] },
      { q: ['Une pompe géothermique livre 4,0 kWh de chaleur pour 1,0 kWh d’électricité. Combien d’électricité faut-il pour livrer 60 kWh de chaleur?', 'A geothermal heat pump delivers 4.0 kWh of heat for 1.0 kWh of electricity. How much electricity is needed to deliver 60 kWh of heat?'], rep: 15, tol: .01, unite: ['kWh', 'kWh'], explique: ['60 ÷ 4,0 = 15 kWh. Les 45 autres viennent du sol.', '60 ÷ 4.0 = 15 kWh. The other 45 come from the ground.'] }] },
    { type: 'cartes', titre: ['Le vocabulaire', 'Vocabulary'], items: [
      [['rendement', 'efficiency'], ['part de l’énergie fournie qui devient utile', 'share of the energy supplied that becomes useful']],
      [['alternateur', 'generator'], ['change un mouvement en électricité', 'turns motion into electricity']],
      [['biomasse', 'biomass'], ['matière vivante ou récente utilisée comme source d’énergie', 'living or recent matter used as an energy source']],
      [['cycle de vie', 'life cycle'], ['de la construction au démontage', 'from building to dismantling']],
      [['énergie nette', 'net energy'], ['énergie obtenue moins énergie dépensée', 'energy obtained minus energy spent']],
      [['géothermie', 'geothermal energy'], ['utilise la chaleur du sol', 'uses the heat of the ground']]] },
    { type: 'vraifaux', titre: ['Vrai ou faux?', 'True or false?'], items: [
      [['Une source renouvelable n’émet aucun gaz à effet de serre.', 'A renewable source emits no greenhouse gas.'], false, ['Il faut compter la construction, le transport et parfois la combustion.', 'Building, transport and sometimes burning must be counted.']],
      [['Une centrale nucléaire produit de la vapeur.', 'A nuclear plant makes steam.'], true, ['La fission chauffe l’eau, comme le ferait un feu.', 'Fission heats the water, as a fire would.']],
      [['Le nucléaire est une source renouvelable, car il émet peu de CO₂.', 'Nuclear power is renewable, because it emits little CO₂.'], false, ['Peu d’émissions et renouvelable sont deux choses différentes.', 'Low emissions and renewable are two different things.']],
      [['Une éolienne ne pourra jamais capter toute l’énergie du vent.', 'A wind turbine will never capture all the energy of the wind.'], true, ['La limite théorique est de 59 %.', 'The theoretical limit is 59%.']]] },
    { type: 'ecrit', titre: ['Explique avec tes mots', 'Explain in your own words'], items: [
      [['Une communauté du Nord utilise des génératrices au diesel. Propose une autre source, et défends ton choix avec le rendement et les effets sur l’environnement.', 'A northern community uses diesel generators. Suggest another source, and defend your choice with efficiency and effects on the environment.'], ['Je propose des éoliennes avec des batteries, en gardant une génératrice en réserve. Une éolienne capte environ la moitié de l’énergie du vent, et ses émissions sur toute sa vie sont d’environ 11 g de CO₂ par kWh, contre plusieurs centaines pour un combustible fossile. On évite aussi le transport du diesel et les déversements. Il faut toutefois bien placer les éoliennes, loin des couloirs d’oiseaux, et prévoir les jours sans vent. L’hiver, les panneaux solaires seraient un moins bon choix, car les journées sont très courtes.', 'I suggest wind turbines with batteries, keeping a generator in reserve. A wind turbine captures about half of the energy of the wind, and its emissions over its whole life are about 11 g of CO₂ per kWh, against several hundred for a fossil fuel. This also avoids transporting diesel and spills. However, the turbines must be placed well, away from bird routes, and days without wind must be planned for. In winter, solar panels would be a poorer choice, because the days are very short.']]] }
  ],
  quiz: [
    { q: ['En Ontario, en 2025, la plus grande part de l’électricité vient…', 'In Ontario, in 2025, the largest share of electricity comes from…'], choix: [['du nucléaire', 'nuclear power'], ['du gaz', 'gas'], ['du vent', 'wind']], bon: 0, oui: ['Oui. Environ 46 %.', 'Yes. About 46%.'], non: ['Du nucléaire, environ 46 %.', 'Nuclear power, about 46%.'], voir: 1 },
    { q: ['Dans une centrale au charbon, l’ordre des énergies est…', 'In a coal plant, the order of the energies is…'], choix: [['mouvement, chaleur, chimique, électricité', 'motion, heat, chemical, electricity'], ['chimique, chaleur, mouvement, électricité', 'chemical, heat, motion, electricity'], ['chaleur, chimique, électricité, mouvement', 'heat, chemical, electricity, motion']], bon: 1, oui: ['Oui.', 'Yes.'], non: ['Chimique, chaleur, mouvement, électricité.', 'Chemical, heat, motion, electricity.'], voir: 2 },
    { q: ['Quelle source a le meilleur rendement?', 'Which source has the best efficiency?'], choix: [['le panneau solaire', 'the solar panel'], ['la centrale nucléaire', 'the nuclear plant'], ['le barrage', 'the dam']], bon: 2, oui: ['Oui. Environ 90 %.', 'Yes. About 90%.'], non: ['Le barrage, avec environ 90 %.', 'The dam, with about 90%.'], voir: 3 },
    { q: ['Sur toute sa vie, une centrale au gaz émet moins de CO₂ par kWh…', 'Over its whole life, a gas plant emits less CO₂ per kWh…'], choix: [['qu’une centrale au charbon', 'than a coal plant'], ['qu’un barrage', 'than a dam'], ['qu’une éolienne', 'than a wind turbine']], bon: 0, oui: ['Oui. 490 g contre 820 g.', 'Yes. 490 g against 820 g.'], non: ['Qu’une centrale au charbon : 490 g contre 820 g.', 'Than a coal plant: 490 g against 820 g.'], voir: 4 },
    { q: ['Le combustible nucléaire usé doit être isolé, parce qu’il…', 'Used nuclear fuel must be isolated, because it…'], choix: [['émet beaucoup de CO₂', 'emits a lot of CO₂'], ['prend feu à l’air', 'catches fire in air'], ['reste radioactif très longtemps', 'stays radioactive for a very long time']], bon: 2, oui: ['Oui.', 'Yes.'], non: ['Il reste radioactif très longtemps.', 'It stays radioactive for a very long time.'], voir: 5 },
    { q: ['Le bioéthanol de maïs est renouvelable. Quelle est sa principale faiblesse?', 'Corn ethanol is renewable. What is its main weakness?'], choix: [['il ne brûle pas', 'it does not burn'], ['il rend peu d’énergie nette et occupe des champs', 'it gives little net energy and takes up fields'], ['il est radioactif', 'it is radioactive']], bon: 1, oui: ['Oui.', 'Yes.'], non: ['Il rend peu d’énergie nette et occupe des champs.', 'It gives little net energy and takes up fields.'], voir: 6 },
    { q: ['Une pompe géothermique livre plus de chaleur qu’elle ne consomme d’électricité, car…', 'A geothermal heat pump delivers more heat than the electricity it uses, because…'], choix: [['elle crée de l’énergie', 'it creates energy'], ['elle prend de la chaleur au sol', 'it takes heat from the ground'], ['elle brûle du gaz en secret', 'it secretly burns gas']], bon: 1, oui: ['Oui. Elle la déplace.', 'Yes. It moves it.'], non: ['Elle prend de la chaleur au sol.', 'It takes heat from the ground.'], voir: 7 }
  ],
  loin: [
    { id: 'betz', titre: ['Pourquoi pas 100 % du vent?', 'Why not 100% of the wind?'], html: [
      '<p>Pour prendre toute l’énergie du vent, il faudrait arrêter l’air net derrière les pales. Mais alors l’air resterait là et bloquerait celui qui arrive. L’air doit donc garder assez de vitesse pour s’en aller. Le calcul donne une limite de 59 %, appelée limite de Betz. Les bonnes éoliennes atteignent environ 50 %.</p>',
      '<p>To take all the energy of the wind, the air would have to stop dead behind the blades. But then the air would stay there and block the air coming in. So the air must keep enough speed to leave. The calculation gives a limit of 59%, called the Betz limit. Good wind turbines reach about 50%.</p>'] },
    { id: 'grappe', titre: ['Une bûche d’uranium', 'A log of uranium'], html: [
      '<p>Les réacteurs CANDU ont été conçus au Canada. Leur combustible a la forme d’une grappe de tubes, de la taille d’une bûche. Selon L’Encyclopédie canadienne, une seule grappe donne autant d’énergie que 400 tonnes de charbon ou 2 000 barils de pétrole. Une fois usée, elle passe de sept à dix ans dans une piscine, puis elle est placée dans un conteneur sec.</p>',
      '<p>CANDU reactors were designed in Canada. Their fuel has the shape of a bundle of tubes, the size of a log. According to The Canadian Encyclopedia, a single bundle gives as much energy as 400 tonnes of coal or 2,000 barrels of oil. Once used, it spends seven to ten years in a pool, and then it is placed in a dry container.</p>'] }
  ],
  sources: [
    ['Commission de l’énergie de l’Ontario, 2025 Supply Mix Data', 'https://www.oeb.ca/sites/default/files/2025-supply-mix-data-update.pdf'],
    ['U.S. Energy Information Administration, Electric Power Annual, tableau 8.2', 'https://www.eia.gov/electricity/annual/html/epa_08_02.html'],
    ['Bonneville Power Administration, Hydropower 101', 'https://www.bpa.gov/-/media/Aep/education/hydropower-flows-here/education-resources/hydropower-in-the-nw-101-facts.pdf'],
    ['University of Michigan, Wind Energy Factsheet', 'https://css.umich.edu/publications/factsheets/energy/wind-energy-factsheet'],
    ['University of Michigan, Photovoltaic Energy Factsheet', 'https://css.umich.edu/factsheets/photovoltaic-energy-factsheet'],
    ['Wikipedia, Life-cycle greenhouse gas emissions of energy sources (GIEC 2014)', 'https://en.wikipedia.org/wiki/Life-cycle_greenhouse_gas_emissions_of_energy_sources'],
    ['Wikipedia, Annapolis Royal Generating Station', 'https://en.wikipedia.org/wiki/Annapolis_Royal_Generating_Station'],
    ['Société de gestion des déchets nucléaires, Canada’s used nuclear fuel', 'https://nwmo.ca/Canadas-used-nuclear-fuel'],
    ['L’Encyclopédie canadienne, Nuclear Power Plants', 'https://thecanadianencyclopedia.ca/en/article/nuclear-power-plants'],
    ['Ressources naturelles Canada, 7 facts on the oil sands and the environment', 'https://natural-resources.canada.ca/energy-sources/fossil-fuels/7-facts-oil-sands-environment'],
    ['Environmental and Energy Study Institute, Energy efficiency of corn ethanol', 'https://www.eesi.org/articles/view/usda-energy-efficiency-of-corn-ethanol-production-has-improved-significantl'],
    ['U.S. Department of Energy, Energy Saver 101, Geothermal Heat Pumps', 'https://www.energy.gov/sites/default/files/2021-08/ES-Geothermal%20heat%20pumps_080221.pdf'],
    ['U.S. Department of Energy, Geothermal Heat Pumps', 'https://www.energy.gov/energysaver/geothermal-heat-pumps'],
    ['Ministère de l’Éducation de l’Ontario, Sciences, 11e et 12e année, 2008', 'https://www.edu.gov.on.ca/fre/curriculum/secondary/2009science11_12Fr.pdf']
  ],
  dire: { fr: {}, en: {} }
};
