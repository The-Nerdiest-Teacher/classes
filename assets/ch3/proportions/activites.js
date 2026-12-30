const ACTIVITES = {
  /* two masses to choose, a spark, and what is left. Each mixture that leaves nothing gives a point on the graph */
  melange(root) {
    const R = 16 / 2.02, V = { h: 2, o: 12, T: null, go: 0, pts: [] }, n = (x, d = 1) => S3.nb(x, d), f = (x, en) => x.toFixed(1).replace('.', en ? '.' : ','), cH = '#4a5f8c', cO = '#c2262e';
    const calc = () => { const o = Math.min(V.o, V.h * R), h = o / R; return { h, o, rh: V.h - h, ro: V.o - o, eau: h + o }; };
    const S = S3.labo(root, 18, 10, [10.6, 14.4], (d, t) => {
      const v = D.bords.r < 8, q = calc(), X = v ? 0 : -5.75, Y = v ? 4.6 : .1, w = v ? 9.0 : 5.4, h = v ? 3.6 : 7.6; if (V.go) { V.T = t; V.go = 0; } const e = V.T === null ? 0 : seg(t, V.T + .1, V.T + .3), ap = V.T === null ? 0 : seg(t, V.T + .35, V.T + .8);
      D.plaque(X, Y, w + .5, h + .5, '#8793aa', 1, .45); D.plaque(X, Y, w, h, '#f4f8ff', 1, .28); for (const s of [-1, 1]) D.tube([[X + s * .24, Y + h / 2 + .55], [X + s * .24, Y + h / 2 - .45], [X + s * .08, Y + h / 2 - .60]], .09, '#5a6377', 1);
      const m = .13, nh = Math.round(V.h / 2.02 / m), no = Math.round(V.o / 32 / m), ne = Math.min(nh, Math.round(q.o / 16 / m)), Z = v ? .52 : .56; if (e < 1 && nh + no) Qu.foule(X, Y - .15, w * .95, h * .88, [['H₂', nh], ['O₂', no]].filter(a => a[1]), { t, al: 1 - e, z: Z }); if (ap > 0) { const L_ = [['H₂O', ne], ['H₂', q.rh > .05 ? Math.max(1, Math.round(q.rh / 2.02 / m)) : 0], ['O₂', q.ro > .05 ? Math.max(1, Math.round(q.ro / 32 / m)) : 0]].filter(a => a[1]); if (L_.length) Qu.foule(X, Y - .15, w * .95, h * .88, L_, { t, al: ap, z: Z }); }
      if (V.T !== null) { Re.lueur(X, Y + .2, 3.4, bump(t, V.T, V.T + .9), '255,176,64'); Re.eclat(X, Y + h / 2 - .6, .7, bump(t, V.T - .1, V.T + .35), 1); }
      const x0 = v ? -4.9 : -2.35, g = v ? .20 : .238, y1 = v ? 1.35 : 3.35, y2 = v ? -.95 : .95, hb = v ? .72 : .86, z = v ? .48 : .54; D.big(S3.mot('avant', 'before'), x0, y1 + hb / 2 + z * .85, z, 1, { al: 'left', w: 700, note: false }); PP.barre([[PP.H, V.h, ''], [PP.O, V.o, '']], x0, y1, hb, g, 1); const L1 = [n(V.h) + ' g H₂', n(V.o) + ' g O₂'], l1 = D.width(L1[0], z * D.u, 750) / D.u; D.big(L1[0], x0, y1 - hb / 2 - z * .85, z, 1, { al: 'left', w: 750, note: false, c: cH }); D.big(L1[1], x0 + l1 + .55, y1 - hb / 2 - z * .85, z, 1, { al: 'left', w: 750, note: false, c: cO });
      if (ap > 0) { D.big(S3.mot('après', 'after'), x0, y2 + hb / 2 + z * .85, z, ap, { al: 'left', w: 700, note: false }); PP.barre([[PP.EAU, q.eau, q.eau > 6 ? S3.mot('eau', 'water') : ''], ['#d9e0ee', q.rh > .05 ? q.rh : 0, ''], ['#ffd9d4', q.ro > .05 ? q.ro : 0, '']], x0, y2, hb, g, ap, { size: z }); const a = n(q.eau) + S3.mot(' g d’eau', ' g water'), l = D.width(a, z * D.u, 750) / D.u, rien = q.ro <= .05 && q.rh <= .05, r = q.ro > .05 ? S3.mot('reste : ', 'left: ') + n(q.ro) + ' g O₂' : q.rh > .05 ? S3.mot('reste : ', 'left: ') + n(q.rh) + ' g H₂' : S3.mot('aucun reste', 'nothing left'); D.big(a, x0, y2 - hb / 2 - z * .85, z, ap, { al: 'left', w: 750, note: false, c: '#1f6fb8' }); D.big(r, x0 + l + .55, y2 - hb / 2 - z * .85, z, ap, { al: 'left', w: 750, note: false, c: rien ? '#157a45' : '#b85f00' }); }
      const G = D.graphe({ x: v ? .55 : 3.7, y: v ? -4.35 : -2.45, w: v ? 7.8 : 8.6, h: v ? 2.9 : 2.5, xmin: 0, xmax: 5, ymin: 0, ymax: 40, xs: [0, 1, 2, 3, 4, 5], ys: [0, 20, 40], fx: String, fy: String, xt: S3.mot('H₂ (g), sans reste', 'H₂ (g), nothing left'), yt: 'O₂ (g)', size: v ? .40 : .44 }); G.axes(1); if (V.pts.length > 2) D.ligne([G.P(0, 0), G.P(5, 5 * R)], '#1f55e0', .08, 1); V.pts.forEach(([a, b]) => { D.ball_(G.P(a, b), .19, '#ffffff', 1); D.ball_(G.P(a, b), .14, '#157a45', 1); });
    }, { bas: 1 });
    const dis = (k, a, b) => { S.p.className = 'effet' + k; S.dit(a, b); }; S.rang.before(S.p); let B;
    const neuf = () => { V.T = null; V.go = 0; if (B) B.disabled = false; dis('', 'Règle les deux masses, puis fais jaillir l’étincelle.', 'Set the two masses, then make the spark.'); };
    Ch.curseur(S.z, ['Dihydrogène, H₂', 'Hydrogen, H₂'], .5, 5, .5, V.h, x => S3.nb(x, 1) + ' g', x => { V.h = +x; neuf(); }); const C = Ch.curseur(S.z, ['Dioxygène, O₂', 'Oxygen, O₂'], 0, 40, .1, V.o, x => S3.nb(x, 1) + ' g', x => { V.o = Math.round(x * 10) / 10; neuf(); });
    const pas = k => () => C.met(Math.max(0, Math.min(40, Math.round((V.o + k) * 10) / 10)));
    B = S.bouton('Étincelle', 'Spark', () => {
      V.go = 1; B.disabled = true; const q = calc(); if (V.o < .05) return dis(' grave', 'Il n’y a pas de dioxygène : rien ne se passe.', 'There is no oxygen: nothing happens.');
      if (q.ro > .05) return dis('', `Il se forme ${f(q.eau)} g d’eau, et il reste ${f(q.ro)} g de dioxygène. Combien le dihydrogène en a-t-il pris?`, `${f(q.eau, 1)} g of water forms, and ${f(q.ro, 1)} g of oxygen is left. How much did the hydrogen take?`);
      if (q.rh > .05) return dis('', `Il se forme ${f(q.eau)} g d’eau, et il reste ${f(q.rh)} g de dihydrogène : il manquait du dioxygène.`, `${f(q.eau, 1)} g of water forms, and ${f(q.rh, 1)} g of hydrogen is left: there was not enough oxygen.`);
      const deja = V.pts.some(p => p[0] === V.h); if (!deja) V.pts.push([V.h, V.o]); const k = V.pts.length, r = f(V.o / V.h), re = f(V.o / V.h, 1);
      if (deja) return dis(' rien', 'Aucun reste, mais tu avais déjà ce mélange. Change la masse de dihydrogène.', 'Nothing left, but you already had this mixture. Change the mass of hydrogen.');
      if (k < 3) return dis(' rien', `Aucun reste! Il y a ${r} fois plus de dioxygène que de dihydrogène. Trouve encore ${3 - k} mélange${k === 1 ? 's' : ''}.`, `Nothing left! There is ${re} times more oxygen than hydrogen. Find ${3 - k} more mixture${k === 1 ? 's' : ''}.`);
      dis(' rien', `Aucun reste! ${k} points, une seule droite, et elle passe par zéro : la proportion de l’eau est toujours la même, environ 7,9 pour 1.`, `Nothing left! ${k} points, a single line, and it goes through zero: the proportion in water is always the same, about 7.9 to 1.`);
    });
    S.bouton('− 0,1 g de O₂', '− 0.1 g of O₂', pas(-.1), 'clair'); S.bouton('+ 0,1 g de O₂', '+ 0.1 g of O₂', pas(.1), 'clair'); neuf();
  },

  /* ribbons of magnesium to burn: the points of the graph, then a prediction */
  courbe(root) {
    const M = [.20, .40, .60, .90], OX = [.13, .27, .39, .60], CIBLES = [1.20, .50, 1.00, .30, .80, 1.10, .70], V = { i: 0, T: null, go: 0, vus: [], phase: 0, c: 0, p: .30, m: .20, o: .13, fait: [] }, f = (x, en) => x.toFixed(2).replace('.', en ? '.' : ','), vrai = m => Math.round(m * 65.82) / 100;
    const S = S3.labo(root, 18, 8.8, [10.6, 14], (d, t) => {
      const v = D.bords.r < 8, X = v ? -2.5 : -5.6, Y = v ? 2.6 : -.7, h = v ? 2.2 : 2.7; if (V.go) { V.T = t; V.go = 0; } const k = V.T === null ? 0 : t - V.T, feu = V.T === null ? 0 : seg(t, V.T, V.T + .3) * (1 - seg(t, V.T + 2.2, V.T + 2.6)), fini = V.T !== null && k > 2.6, pret = V.T === null;
      const P = Qu.chauffe(X, Y, h, t, { feu, air: 1, plein: pret ? .10 : .16, c: melange('#8f9bab', '#ffffff', pret ? 0 : seg(t, V.T + .3, V.T + 1.6)), rouge: feu * .8 }); D.pic('halo', P[0], P[1] + .35, 2.6, feu * (.7 + .2 * Math.sin(t * 17)));
      const xb = v ? 2.5 : X, yb = v ? 4.6 : -2.55, wb = v ? 4.4 : 4.6; Qu.balance(xb, yb, wb, pret ? V.m : V.m + V.o, 1, { texte: !pret && !fini ? '…' : undefined, dessus: Q => { if (pret) Qu.echantillon('Mg', Q[0], Q[1] + .04, wb * .8, 1, { g: 6 * V.m + .5, vase: 0 }); else if (fini) S3.poudre(Q[0], Q[1] + .02, wb * .30 * Math.cbrt(V.m / .4), wb * .10 * Math.cbrt(V.m / .4), '#ffffff', 1); } });
      const G = D.graphe({ x: v ? .5 : 3.55, y: v ? -2.55 : .35, w: v ? 7.9 : 9.0, h: v ? 6.2 : 6.0, xmin: 0, xmax: 1.4, ymin: 0, ymax: 1, xs: [0, .2, .4, .6, .8, 1, 1.2, 1.4], ys: [0, .2, .4, .6, .8, 1], fx: q => S3.nb(q, 1), fy: q => S3.nb(q, 1), xt: S3.mot('Magnésium (g)', 'Magnesium (g)'), yt: S3.mot('Oxygène (g)', 'Oxygen (g)'), size: v ? .42 : .46 }); G.axes(1); if (V.phase === 2) D.ligne([G.P(0, 0), G.P(1.4, 1.4 * .6582)], '#1f55e0', .07, .85);
      const L_ = [...V.vus.map(i => [M[i], OX[i]]), ...V.fait]; L_.forEach(([a, b], j) => { if (j === L_.length - 1 && !pret && !fini) return; D.ball_(G.P(a, b), .19, '#ffffff', 1); D.ball_(G.P(a, b), .14, j < V.vus.length ? '#4c5b70' : '#157a45', 1); });
      if (V.phase) { const c = CIBLES[V.c % CIBLES.length], p = G.P(c, V.p); D.ligne([G.P(c, 0), G.P(c, 1)], '#b85f00', .05, 1, { tirets: 1 }); D.ring(p[0], p[1], .24, 1, '#b85f00', .09); }
    }, { bas: 1 });
    const rang = (fr, en) => { const d = el('div', 'rang'); d.append(el('span', '', bi(fr, en))); d.style.flexBasis = '100%'; S.rang.append(d); return d; }, dis = (k, a, b) => { S.p.className = 'effet' + k; S.dit(a, b); }; S.rang.before(S.p); S.rang.before(S.z);
    let B, K, W, N; const r1 = rang('Ruban', 'Ribbon'), CH = Ch.choix(r1, M.map(m => [f(m) + ' g', f(m, 1) + ' g']), 0, i => { V.i = i; V.m = M[i]; V.o = OX[i]; V.T = null; const fait = V.vus.includes(i); B.disabled = fait; dis('', fait ? 'Ce ruban est déjà brûlé. Choisis-en un autre.' : 'Brûle ce ruban, puis regarde la balance.', fait ? 'This ribbon is already burned. Choose another one.' : 'Burn this ribbon, then look at the balance.'); });
    let minut = 0; const apres = g => { clearTimeout(minut); minut = setTimeout(() => { if (root.isConnected) g(); }, 2700); };
    B = S.bouton('Brûler et peser', 'Burn and weigh', () => {
      B.disabled = true; CH.b.forEach((b, i) => { b.disabled = true; if (i === V.i) b.style.color = 'var(--paper)'; }); V.go = 1; V.vus.push(V.i); const i = V.i; dis('', 'Le magnésium brûle…', 'The magnesium is burning…');
      apres(() => { CH.b.forEach(b => { b.disabled = false; b.style.color = ''; }); const k = V.vus.length, s = [`${f(M[i] + OX[i])} g − ${f(M[i])} g = ${f(OX[i])} g d’oxygène.`, `${f(M[i] + OX[i], 1)} g − ${f(M[i], 1)} g = ${f(OX[i], 1)} g of oxygen.`]; if (k < M.length) return dis(' rien', `${s[0]} Choisis un autre ruban.`, `${s[1]} Choose another ribbon.`); r1.remove(); B.remove(); prevoir(s); });
    });
    const prevoir = (s = ['', '']) => {
      const c = CIBLES[V.c % CIBLES.length]; V.phase = 1; V.m = c; V.o = vrai(c); V.T = null;
      if (!K) {
        K = Ch.curseur(S.z, ['Ta prédiction : masse d’oxygène', 'Your prediction: mass of oxygen'], 0, 1, .01, V.p, x => S3.nb(x, 2) + ' g', x => { V.p = Math.round(x * 100) / 100; });
        W = S.bouton('Brûler pour vérifier', 'Burn to check', () => { W.disabled = true; K.i.disabled = true; V.go = 1; const c = V.m, o = V.o, juste = Math.abs(V.p - o) <= .035; V.fait.push([c, o]); dis('', 'Le magnésium brûle…', 'The magnesium is burning…'); apres(() => { V.phase = 2; dis(juste ? ' rien' : ' grave', `${juste ? 'Bien prédit!' : 'Pas tout à fait.'} ${f(c)} g de magnésium prennent ${f(o)} g d’oxygène : ${f(c)} × 0,66. Les points sont sur une droite qui passe par zéro.`, `${juste ? 'Well predicted!' : 'Not quite.'} ${f(c, 1)} g of magnesium takes ${f(o, 1)} g of oxygen: ${f(c, 1)} × 0.66. The points are on a straight line through zero.`); N.style.display = ''; }); });
        N = S.bouton('Une autre masse', 'Another mass', () => { V.c++; N.style.display = 'none'; prevoir(); }, 'clair'); N.style.display = 'none';
      }
      K.i.disabled = false; W.disabled = false; dis(V.c ? '' : ' rien', `${s[0]} Où tombera le point de ${f(c)} g? Place le cercle orange, puis vérifie.`, `${s[1]} Where will the point for ${f(c, 1)} g fall? Place the orange circle, then check.`);
    };
    dis('', 'Choisis un ruban, puis brûle-le.', 'Choose a ribbon, then burn it.');
  },

  /* three samples made of the same two elements: one is another compound */
  intrus(root) {
    const E = { H: ['hydrogène', 'hydrogen', PP.H, 'd’'], O: ['oxygène', 'oxygen', PP.O, 'd’'], C: ['carbone', 'carbon', PP.C, 'de '], S: ['soufre', 'sulfur', '#e9c84a', 'de '], N: ['azote', 'nitrogen', '#8fa6e8', 'd’'], Cu: ['cuivre', 'copper', PP.Cu, 'de '], Fe: ['fer', 'iron', '#a3745a', 'de '], Cl: ['chlore', 'chlorine', '#8fd3a0', 'de '], P: ['phosphore', 'phosphorus', '#f0a94b', 'de '] };
    const L_ = [['C', 'O', ['CO', 1.332], ['CO₂', 2.664]], ['H', 'O', ['H₂O', 7.921], ['H₂O₂', 15.84]], ['S', 'O', ['SO₂', .9978], ['SO₃', 1.4967]], ['Cu', 'O', ['CuO', .2518], ['Cu₂O', .1259]], ['N', 'O', ['NO₂', 2.284], ['NO', 1.142]], ['Fe', 'Cl', ['FeCl₂', 1.2695], ['FeCl₃', 1.9042]], ['P', 'Cl', ['PCl₃', 3.434], ['PCl₅', 5.723]], ['C', 'O', ['CO₂', 2.664], ['CO', 1.332]], ['Cu', 'Cl', ['CuCl₂', 1.1157], ['CuCl', .5579]]], K = 'ABC';
    let Q = null, fini = 0; const sg = (x, en) => x.toPrecision(3).replace('.', en ? '.' : ',');
    const S = S3.labo(root, 18, 6.6, [10.6, 11.6], d => {
      if (!Q) return; const v = D.bords.r < 8; Q.s.forEach(([a, b, c], i) => {
        const x = v ? 0 : (i - 1) * 5.95, y = v ? 3.95 - i * 3.75 : 0, w = v ? 9.8 : 5.4, z = v ? .56 : .54, bon = fini && i === Q.bon, X0 = x - w / 2, al = v ? 'left' : undefined; if (bon) D.plaque(x, v ? y - .1 : 0, w + .3, v ? 3.4 : 6.0, '#ffeccb', 1, .12); if (v) S3.flacon(K[i], X0 + 1.0, y - 1.35, 2.6, 1, { contenu: '#c3cde0', niveau: .60 }); else S3.flacon(K[i], x, .15, 2.45, 1, { contenu: '#c3cde0', niveau: .60 });
        const xt = v ? X0 + 2.5 : x, y1 = v ? y + 1.05 : -.55, y2 = v ? y + .25 : -1.30; for (const [e, m, yy] of [[Q.a, a, y1], [Q.b, b, y2]]) D.big(S3.mot(E[e][0] + ' : ', E[e][1] + ': ') + S3.sig(m, 3) + ' g', xt, yy, z, 1, { al, w: 700, note: false });
        const wb = v ? 6.6 : 4.9, xb = v ? X0 + 2.5 : x - wb / 2, yb = v ? y - .62 : -2.05, T = a + b; if (fini) { PP.barre([[E[Q.a][2], a / T, ''], [E[Q.b][2], b / T, '']], xb, yb, .5, wb, 1); D.big(c + S3.mot(' : ', ': ') + S3.sig(100 * a / T, 3) + S3.mot(' % ', '% ') + Q.a, xt, v ? y - 1.30 : -2.65, z * .88, 1, { al, w: 700, note: false, c: bon ? '#b85f00' : '#157a45' }); }
      });
    }, { fixe: 1 }); S.p.remove(); S.rang.remove(); S.z.remove();
    const zone = el('div'); root.append(zone);
    S3.tirage(zone, n => {
      const [a, b, un, dx] = Qu.pige(n, L_), bon = Math.floor(3 * hasard(7 * n + 3)) % 3, s = [0, 1, 2].map(i => { const k = i === bon ? dx : un, m = [1.5, 2.4, 3.6][(i + n) % 3] * (.85 + .3 * hasard(5 * n + i)) * (a === 'H' ? .25 : 1), x = +m.toPrecision(3); return [x, +(x * k[1]).toPrecision(3), k[0]]; }), r = i => s[i][1] / s[i][0], A = [0, 1, 2].filter(i => i !== bon), ea = E[a], eb = E[b];
      return { a, b, s, bon, q: [`Échantillons faits ${ea[3]}${ea[0]} et ${eb[3]}${eb[0]}. Lequel n’est pas le même composé que les deux autres?`, `Samples made of ${ea[1]} and ${eb[1]}. Which one is not the same compound as the other two?`], choix: [['A', 'A'], ['B', 'B'], ['C', 'C']],
        oui: [`Dans ${K[A[0]]} et ${K[A[1]]}, il y a ${sg(r(A[0]))} g ${eb[3]}${eb[0]} par gramme ${ea[3]}${ea[0]} : c’est ${un[0]}. Dans ${K[bon]}, il y en a ${sg(r(bon))} g : c’est ${dx[0]}.`, `In ${K[A[0]]} and ${K[A[1]]}, there is ${sg(r(A[0]), 1)} g of ${eb[1]} per gram of ${ea[1]}: it is ${un[0]}. In ${K[bon]}, there is ${sg(r(bon), 1)} g: it is ${dx[0]}.`],
        non: [`Pour chaque échantillon, divise la masse ${eb[3]}${eb[0]} par la masse ${ea[3]}${ea[0]}, puis compare les trois résultats.`, `For each sample, divide the mass of ${eb[1]} by the mass of ${ea[1]}, then compare the three results.`] };
    }, { change(q) { Q = q; fini = 0; S.d.peindre(); }, oui() { fini = 1; S.d.peindre(); } });
  }
};
