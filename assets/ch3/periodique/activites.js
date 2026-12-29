const ACTIVITES = {
  /* a clue, then two more if needed: the student clicks on the element. The last two clues always give the box: number of levels, number of valence electrons */
  quisuisje(root) {
    const E = [
      [1, 'Je suis le gaz le plus léger. Dans une pile à combustible, je fais rouler des autobus.', 'I am the lightest gas. In a fuel cell, I power buses.'],
      [2, 'Je gonfle les ballons qui montent, et je refroidis les aimants des appareils d’IRM.', 'I fill balloons that rise, and I cool the magnets of MRI scanners.'],
      [3, 'Je suis le métal des piles rechargeables des téléphones.', 'I am the metal in rechargeable phone batteries.'],
      [4, 'Métal léger et rigide, je forme les miroirs du télescope spatial James Webb.', 'I am a light, stiff metal. The mirrors of the James Webb Space Telescope are made of me.'],
      [6, 'Je suis le graphite des crayons, et aussi le diamant.', 'I am the graphite in pencils, and also diamond.'],
      [7, 'Je forme environ 78 % de l’air.', 'I make up about 78% of the air.'],
      [8, 'Je forme environ 21 % de l’air. Sans moi, une bougie s’éteint.', 'I make up about 21% of the air. Without me, a candle goes out.'],
      [9, 'Mon ion est ajouté au dentifrice pour protéger les dents.', 'My ion is added to toothpaste to protect teeth.'],
      [10, 'Je brille en rouge orangé dans les enseignes lumineuses.', 'I glow orange-red in lighted signs.'],
      [11, 'Métal mou, je forme le sel de table avec le chlore.', 'I am a soft metal. With chlorine, I form table salt.'],
      [12, 'Métal léger, je brûle avec une lumière blanche éblouissante.', 'I am a light metal. I burn with a dazzling white light.'],
      [13, 'Métal léger, je sers à faire des canettes et des cadres de vélo.', 'I am a light metal. Cans and bicycle frames are made of me.'],
      [14, 'On me trouve dans le sable, et dans les puces électroniques.', 'I am found in sand, and in computer chips.'],
      [15, 'Ma forme rouge est sur le grattoir des boîtes d’allumettes.', 'My red form is on the striking strip of matchboxes.'],
      [16, 'Je suis un solide jaune. Un de mes composés donne leur odeur aux œufs pourris.', 'I am a yellow solid. One of my compounds gives rotten eggs their smell.'],
      [17, 'Gaz jaune-vert et toxique, je sers à désinfecter l’eau.', 'I am a toxic yellow-green gas used to disinfect water.'],
      [18, 'Je forme presque 1 % de l’air. On m’enferme entre les vitres des fenêtres doubles.', 'I make up almost 1% of the air. I am sealed between the panes of double-glazed windows.'],
      [19, 'Mon ion est dans les bananes et les pommes de terre. Tes nerfs en ont besoin.', 'My ion is in bananas and potatoes. Your nerves need it.'],
      [20, 'On me trouve dans la craie, les os et les coquillages.', 'I am found in chalk, bones and seashells.'],
      [31, 'Je suis un métal, mais je fonds dans la main.', 'I am a metal, but I melt in your hand.'],
      [35, 'Je suis le seul non-métal liquide à la température de la pièce.', 'I am the only non-metal that is liquid at room temperature.'],
      [38, 'Je donne leur couleur rouge aux feux d’artifice.', 'I give fireworks their red colour.'],
      [49, 'Avec l’étain et l’oxygène, je forme la couche transparente des écrans tactiles.', 'With tin and oxygen, I form the clear layer on touch screens.'],
      [50, 'Je recouvre l’acier des boîtes de conserve pour l’empêcher de rouiller.', 'I coat the steel of food cans to keep it from rusting.'],
      [53, 'On m’ajoute au sel de table, car la glande thyroïde a besoin de moi.', 'I am added to table salt because the thyroid gland needs me.']
    ];
    const niv = z => St.lieu(z)[1] + 1, val = z => { const g = St.lieu(z)[0] + 1; return z === 2 ? 2 : g < 3 ? g : g - 10; }, le = z => (/^[aeéèioôuyh]/.test(NOMS_EL[z - 1][0]) ? 'L’' : 'Le ') + NOMS_EL[z - 1][0], The = z => { const n = NOMS_EL[z - 1][1]; return n[0].toUpperCase() + n.slice(1); }, s_ = (n, m) => n + ' ' + m + (n > 1 ? 's' : '');
    let n = -1, Q = E[0], ind = 1, trouve = false, essai = [], P = null, C = 1;
    /* the table, and beside it what the clues say about the atom: its card, its levels, its valence electrons */
    const S = S3.labo(root, 18.9, 5.5, [10.2, 10.3], (d, t) => {
      const v = d.v; C = v ? 1.155 : 1.04;
      P = PER.tab(0, v ? 2.2 : 0, C, { rangs: 5, bande: v ? .7 : 0, mot: S3.mot('3 à 12', '3 to 12'), couleur: z => { const g = St.lieu(z)[0]; return g > 1 && g < 12 ? '#eceef4' : trouve && z !== Q[0] ? melange(Ma.FAMILLE[Ma.famille(z)], '#f1f3f8', .65) : essai.includes(z) ? '#d7dbe6' : Ma.FAMILLE[Ma.famille(z)]; }, cache: z => { const g = St.lieu(z)[0]; return g > 1 && g < 12 ? .75 : essai.includes(z) ? .55 : 1; } });
      const z = Q[0], k = trouve ? 4 : ind, L_ = PER.niveaux(z), m = L_.length, e = val(z), y = v ? -2.95 : P.rang(2), R = v ? 1.6 : 1.3, w = v ? 2.45 : 2.3, x1 = v ? -3.6 : P.col(4.15), x = v ? -.2 : P.col(7.4), x3 = v ? 3.35 : P.col(10.75), r0 = m < 2 ? R * .8 : R * .30, dr = m < 2 ? 0 : (R - r0) / (m - 1), s = v ? .44 : .42;
      if (trouve) { const p = P(z); D.cadreDe(p[0], p[1], C, C, 1); Ma.carreau(z, x1, y, w, 1); } else { D.ligne([[x1 - w / 2, y - w / 2], [x1 + w / 2, y - w / 2], [x1 + w / 2, y + w / 2], [x1 - w / 2, y + w / 2]], '#7683a0', .06, 1, { ferme: 1, tirets: 1, plein: 'rgba(255,255,255,.6)' }); D.big('?', x1, y, .5 * w, 1, { c: '#7683a0', note: false }); }
      D.ball(Ma.P, x, y, R * .15, 1); if (k > 1) Ma.couches(x, y, k > 3 ? L_ : L_.map((n, i) => k > 2 && i === m - 1 ? n : 0), r0, dr, { t, v: .2, te: m > 3 ? .085 : .12, valence: k > 2 ? '#ffd24d' : 0, kv: .85 }); else D.ligne(Array.from({ length: 72 }, (_, i) => [x + R * Math.cos(i * Math.PI / 36), y + R * Math.sin(i * Math.PI / 36)]), '#7683a0', .05, 1, { ferme: 1, tirets: 1 });
      S3.lab((k > 1 ? m : '?') + ' ' + (k > 1 && m < 2 ? S3.mot('niveau', 'level') : S3.mot('niveaux', 'levels')), x3, y + .74, 1, k > 1 ? S3.BLEU : S3.GRIS, s); S3.lab((k > 2 ? e : '?') + ' ' + (k > 2 && e < 2 ? S3.mot('électron|de valence', 'valence|electron') : S3.mot('électrons|de valence', 'valence|electrons')), x3, y - .46, 1, k > 2 ? S3.OR : S3.GRIS, s);
    }, { but: ['', ''] });
    const indices = () => { const z = Q[0], F = [Q[1], `J’ai ${s_(niv(z), 'niveau').replace('niveaus', 'niveaux')} d’énergie ${niv(z) > 1 ? 'occupés' : 'occupé'}.`, `J’ai ${val(z) > 1 ? val(z) + ' électrons' : 'un seul électron'} de valence.`], A = [Q[2], `I have ${s_(niv(z), 'occupied energy level')}.`, `I have ${val(z) > 1 ? val(z) + ' valence electrons' : 'a single valence electron'}.`]; S.but.innerHTML = F.slice(0, ind).map((f, i) => `<b>${bi('Indice', 'Clue')} ${i + 1}.</b> ${deux([f, A[i]])}`).join('<br>'); };
    const plus = S.bouton('Un autre indice', 'Another clue', () => { if (ind < 3) ind++; indices(); boutons(); }, 'clair'), suite = S.bouton('Un autre élément', 'Another element', () => suivant());
    const boutons = () => { plus.style.display = trouve || ind > 2 ? 'none' : ''; suite.style.display = trouve ? '' : 'none'; };
    const suivant = () => { Q = E[(++n * 9 + 8) % E.length]; ind = 1; trouve = false; essai = []; S.p.className = 'effet'; S.dit('Clique sur un élément.', 'Click on an element.'); indices(); boutons(); };
    S3.clic(S.d, (x, y) => {
      if (trouve || !P) return; let z = 0; for (let i = 1; i <= 54; i++) { const p = P(i), g = St.lieu(i)[0]; if (S.d.v && g > 1 && g < 12) continue; if (Math.abs(x - p[0]) < C / 2 && Math.abs(y - p[1]) < C / 2) z = i; } if (!z) return; const g = St.lieu(z)[0], T = Q[0];
      if (z === T) { trouve = true; S.p.className = 'effet rien'; S.dit(`Oui, c’est ${le(z).replace(/^L/, 'l')}. Période ${niv(z)} : ${s_(niv(z), 'niveau').replace('niveaus', 'niveaux')}. Groupe ${St.lieu(z)[0] + 1} : ${s_(val(z), 'électron')} de valence.${z === 2 ? ' Son seul niveau est complet avec deux électrons.' : ''}`, `Yes, it is ${NOMS_EL[z - 1][1]}. Period ${niv(z)}: ${s_(niv(z), 'level')}. Group ${St.lieu(z)[0] + 1}: ${s_(val(z), 'valence electron')}.${z === 2 ? ' Its only level is full with two electrons.' : ''}`); boutons(); return; }
      S.p.className = 'effet grave'; if (g > 1 && g < 12) { S.dit(`${le(z)} est un métal de transition. La réponse est dans les groupes 1, 2 ou 13 à 18.`, `${The(z)} is a transition metal. The answer is in groups 1, 2 or 13 to 18.`); return; }
      if (!essai.includes(z)) essai.push(z); const a = niv(z), b = val(z), av = ind; if (ind < 3) ind++; indices(); boutons();
      const f = `Pas tout à fait. ${le(z)} a ${s_(a, 'niveau').replace('niveaus', 'niveaux')} et ${s_(b, 'électron')} de valence. `, e = `Not quite. ${The(z)} has ${s_(a, 'level')} and ${s_(b, 'valence electron')}. `;
      if (av < 2) S.dit(f + 'Voici un autre indice.', e + 'Here is another clue.'); else if (a !== niv(T)) S.dit(f + `On cherche ${s_(niv(T), 'niveau').replace('niveaus', 'niveaux')} : change de rangée.`, e + `We want ${s_(niv(T), 'level')}: change rows.`); else S.dit(f + 'C’est la bonne rangée. Compte maintenant les électrons de valence.', e + 'This is the right row. Now count the valence electrons.');
    });
    suivant();
  },
  /* one element is missing: its neighbours above and below give its mass, a temperature and a formula. h, b = above, below: [z, mass, temperature, compound]; g, d = left, right */
  trou(root) {
    const F_ = ['Point de fusion', 'Melting point'], B_ = ['Point d’ébullition', 'Boiling point'], T_ = [
      { z: 32, h: [14, 28.1, 1414, 'SiCl₄'], b: [50, 118.7, 232, 'SnCl₄'], g: [31, 69.7], d: [33, 74.9], n: F_, mm: [20, 140], tt: [0, 1600, 10], m: 72.6, t: 938, f: ['GeCl', 'GeCl₃', 'GeCl₄'], bon: 2, note: ['Il manquait aussi au temps de Mendeleïev, tout comme le gallium.', 'It was also missing in Mendeleev’s time, just like gallium.'] },
      { z: 38, h: [20, 40.1, 842, 'CaCl₂'], b: [56, 137.3, 727, 'BaCl₂'], g: [37, 85.5], d: [39, 88.9], n: F_, mm: [20, 160], tt: [690, 880, 5], m: 87.6, t: 777, f: ['SrCl', 'SrCl₂', 'SrCl₃'], bon: 1, note: ['Ses composés colorent les feux d’artifice en rouge.', 'Its compounds colour fireworks red.'] },
      { z: 35, h: [17, 35.5, -34, 'NaCl'], b: [53, 126.9, 184, 'NaI'], g: [34, 79.0], d: [36, 83.8], n: B_, mm: [20, 150], tt: [-100, 250, 5], m: 79.9, t: 59, f: ['NaBr', 'NaBr₂', 'Na₂Br'], bon: 0, note: ['Entre un gaz et un solide, c’est un liquide à la température de la pièce.', 'Between a gas and a solid, it is a liquid at room temperature.'] },
      { z: 34, h: [16, 32.1, 445, 'H₂S'], b: [52, 127.6, 988, 'H₂Te'], g: [33, 74.9], d: [35, 79.9], n: B_, mm: [20, 150], tt: [300, 1100, 5], m: 79.0, t: 685, f: ['HSe', 'H₂Se', 'H₄Se'], bon: 1, note: ['On l’utilise dans certains verres et certaines cellules solaires.', 'It is used in some types of glass and some solar cells.'] },
      { z: 36, h: [18, 39.9, -186, ['ne réagit|pas', 'does not|react']], b: [54, 131.3, -108, ['réagit|très peu', 'reacts|very little']], g: [35, 79.9], n: B_, mm: [20, 160], tt: [-220, -80, 1], m: 83.8, t: -153, f: [['KrCl₂ se forme facilement', 'KrCl₂ forms easily'], ['NaKr se forme facilement', 'NaKr forms easily'], ['il ne réagit presque pas', 'it hardly reacts']], vu: ['ne réagit|presque pas', 'hardly|reacts'], bon: 2, note: ['Son dernier niveau est complet, comme celui de l’argon.', 'Its last level is full, like that of argon.'] },
      { z: 37, h: [19, 39.1, 63.5, 'KCl'], b: [55, 132.9, 28.5, 'CsCl'], d: [38, 87.6], n: F_, mm: [20, 160], tt: [24, 68, .5], m: 85.5, t: 39.3, f: ['RbCl₂', 'Rb₂Cl', 'RbCl'], bon: 2, note: ['Il fond par une journée très chaude.', 'It melts on a very hot day.'] }
    ];
    const deg = v => S3.nb(v, v % 1 ? 1 : 0) + '\u00a0°C', un = v => S3.nb(v, 1) + '\u00a0u', val = z => { const g = St.lieu(z)[0] + 1; return g < 3 ? g : g - 10; }; let n = -1, Q = T_[0], ouvert = false, essais = 0, Cm = { v: 25 }, Ct = { v: 0 }, Cf = { v: -1 };
    const S = S3.labo(root, 19, 8.6, [10.2, 15.9], (d, t) => {
      const v = d.v, w = v ? 2.2 : 2.3, X = v ? 0 : -5.75, Y = v ? 4.4 : 0, p = w * 1.05, dit = f => Array.isArray(f) ? S3.mot(...f) : f;
      /* a card of the table: symbol, mass, and a compound for the elements of the column */
      const carte = (z, x, y, m, f) => { const M = (q, dy, s, g = 600) => D.big(q, x, y + dy * w, Math.min(s, 90 / Math.max(...q.split('|').map(l => D.width(l, 100, g)))) * w, 1, { w: g, note: false }), r = f && dit(f), h = r && r.includes('|') ? 1 : 0; D.plaque(x + .04, y - .07, w, w, 'rgba(27,22,51,.15)', 1, .12); D.plaque(x, y, w, w, Ma.FAMILLE[Ma.famille(z)], 1, .12); M(SYMBOLES[z - 1], r ? .24 + .04 * h : .13, .34, 750); M(un(m), r ? -.06 + .07 * h : -.2, .175); if (r) M(r, -.29 + .02 * h, .175 - .01 * h, 700); };
      D.big(S3.mot('période ', 'period ') + (St.lieu(Q.z)[1] + 1) + '|' + S3.mot('groupe ', 'group ') + (St.lieu(Q.z)[0] + 1), X - p, Y + p, .19 * w, 1, { w: 650, c: '#55617f' });
      carte(Q.h[0], X, Y + p, Q.h[1], Q.h[3]); carte(Q.b[0], X, Y - p, Q.b[1], Q.b[3]); if (Q.g) carte(Q.g[0], X - p, Y, Q.g[1]); if (Q.d) carte(Q.d[0], X + p, Y, Q.d[1]);
      if (ouvert) { carte(Q.z, X, Y, Q.m, Q.vu || Q.f[Q.bon]); D.cadreDe(X, Y, w, w, 1); } else { D.ligne([[X - w / 2, Y - w / 2], [X + w / 2, Y - w / 2], [X + w / 2, Y + w / 2], [X - w / 2, Y + w / 2]], '#7683a0', .06, 1, { ferme: 1, tirets: 1, plein: 'rgba(255,255,255,.6)' }); D.big('?', X, Y, .5 * w, 1, { c: '#7683a0', note: false }); }
      /* an axis. Above it the two neighbours of the column, then the real element; below it what the student predicts */
      const axe = (y, nom, [a, b], h, q, g, r, f) => { const x0 = v ? -4.4 : -1.2, x1 = v ? 4.4 : 8.8, x = u => L(x0, x1, cl((u - a) / (b - a))), G = x(g), E = cl(G, x0 + 1.1, x1 - 1.1); D.big(nom, (x0 + x1) / 2, y + 2.3, .46, 1, { w: 700 }); D.ligne([[x0, y], [x1, y]], '#7683a0', .07, 1); D.ligne([[x(h[1]), y], [x(q[1]), y]], '#ffd98a', .26, 1); D.ligne([[G, y], [E, y - .8]], '#7683a0', .05, 1); D.ball(ouvert ? '#aab2c4' : GOLD, G, y, .24, 1);
        const repere = (z, u, c) => { const X = x(u); D.ligne([[X, y - .16], [X, y + .6]], c, .06, 1); D.plaque(X, y + 1.14, 1.75, 1.32, Ma.FAMILLE[Ma.famille(z)], 1, .12); D.big(SYMBOLES[z - 1], X, y + 1.4, .46, 1, { w: 750, note: false }); D.big(f(u), X, y + .84, .37, 1, { w: 600, note: false }); }; repere(h[0], h[1], INK); repere(q[0], q[1], INK); if (ouvert) { repere(Q.z, r, GREEN); D.cadreDe(x(r), y + 1.14, 1.75, 1.32, 1); }
        S3.lab(S3.mot('prévu ', 'predicted ') + f(g), E, y - .95, 1, ouvert ? S3.GRIS : S3.OR, .44); };
      axe(v ? -1.85 : 1.55, S3.mot('Masse atomique', 'Atomic mass'), Q.mm, Q.h, Q.b, Cm.v, Q.m, un); axe(v ? -6.05 : -2.65, S3.mot(...Q.n), Q.tt, [Q.h[0], Q.h[2]], [Q.b[0], Q.b[2]], Ct.v, Q.t, deg);
    }, { bas: 1, but: ['', ''] });
    const nom = z => /^[aeéèioôuyh]/.test(NOMS_EL[z - 1][0]) ? 'l’' + NOMS_EL[z - 1][0] : 'le ' + NOMS_EL[z - 1][0];
    /* a prediction is good when it is near the middle of the two neighbours of the column */
    const ok = S.bouton('Comparer avec l’élément réel', 'Compare with the real element', () => {
      const s = SYMBOLES[Q.h[0] - 1], s2 = SYMBOLES[Q.b[0] - 1], mm = (Q.h[1] + Q.b[1]) / 2, mt = (Q.h[2] + Q.b[2]) / 2, bm = Math.abs(Cm.v - mm) <= .09 * mm, bt = Math.abs(Ct.v - mt) <= .3 * Math.abs(Q.h[2] - Q.b[2]), bf = Cf.v === Q.bon, e = val(Q.z); if (Cf.v < 0) { S.p.className = 'effet grave'; S.dit('Choisis aussi un composé.', 'Choose a compound too.'); return; }
      if (bm && bt && bf || essais > 1) { const r = bm && bt && bf; ouvert = true; Cf.met(Q.bon); for (const b of [Cm.i, Ct.i, ...Cf.b]) b.disabled = true; S.p.className = 'effet' + (r ? ' rien' : ''); S.dit(`${r ? 'Bien prévu.' : 'Voici la réponse.'} C’est ${nom(Q.z)} : ${un(Q.m)} et ${deg(Q.t)}. La moyenne de ${s} et de ${s2} donnait ${un(mm)} et ${deg(Math.round(mt))}. ${Q.note[0]}`, `${r ? 'Well predicted.' : 'Here is the answer.'} This is ${NOMS_EL[Q.z - 1][1]}: ${un(Q.m)} and ${deg(Q.t)}. The average of ${s} and ${s2} gave ${un(mm)} and ${deg(Math.round(mt))}. ${Q.note[1]}`); ok.style.display = 'none'; suite.style.display = ''; return; }
      essais++; const fr = [], en = []; if (!bm || !bt) { fr.push(`${bm ? 'Température' : bt ? 'Masse' : 'Masse et température'} : ${bm || bt ? 'cherche une valeur' : 'cherche des valeurs'} vers le milieu, entre celles de ${s} et de ${s2}.`); en.push(`${bm ? 'Temperature' : bt ? 'Mass' : 'Mass and temperature'}: look for ${bm || bt ? 'a value' : 'values'} near the middle, between those of ${s} and ${s2}.`); } if (!bf) { fr.push(`Composé : même colonne que ${s}, donc ${e > 1 ? e + ' électrons' : 'un électron'} de valence et le même genre de composé.`); en.push(`Compound: same column as ${s}, so ${e > 1 ? e + ' valence electrons' : 'one valence electron'} and the same kind of compound.`); } S.p.className = 'effet grave'; S.dit('Pas encore. ' + fr.join(' '), 'Not yet. ' + en.join(' '));
    }), suite = S.bouton('Un autre élément', 'Another element', () => suivant());
    const suivant = () => { Q = T_[++n % T_.length]; ouvert = false; essais = 0; ok.style.display = ''; suite.style.display = 'none'; S.z.innerHTML = ''; S.p.className = 'effet'; Cm = Ch.curseur(S.z, ['Masse atomique prévue', 'Predicted atomic mass'], ...Q.mm, .5, Q.mm[0] + 5, un, v => { Cm.v = v; }); Ct = Ch.curseur(S.z, [Q.n[0] + ' prévu', 'Predicted ' + Q.n[1].toLowerCase()], ...Q.tt, Q.tt[0], deg, v => { Ct.v = v; }); if (choix) choix.remove(); choix = el('div', 'rang'); S.z.after(choix); const q = el('p', 'commandes', bi('Composé prévu :', 'Predicted compound:')); q.style.alignSelf = 'center'; q.style.margin = '0'; choix.append(q); Cf = Ch.choix(choix, Q.f.map(f => Array.isArray(f) ? f : [f, f]), -1, () => {}); Cf.zone.style.margin = '0'; S.but.innerHTML = bi(`Il manque un élément dans la colonne du ${NOMS_EL[Q.h[0] - 1][0]}.`.replace(/du ([aeéioh])/, 'de l’$1'), `One element is missing in the column of ${NOMS_EL[Q.h[0] - 1][1]}.`); S.dit('Règle les deux curseurs, puis choisis un composé.', 'Set the two sliders, then choose a compound.'); };
    let choix = null; suivant();
  }
};
