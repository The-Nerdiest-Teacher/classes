const ACTIVITES = {
  /* from a quantity to another one: choose the operation, watch the units. The map shows where one stands */
  chemin(root) {
    const SORTES = ['m>n', 'n>m', 'm>N', 'N>n', 'N>m', 'n>N', 'm>N', 'N>m'], V = { n: 0, T: null, go: 0, L: [], faux: null }, NA = () => Me.ecris('6,02 × 10²³'), g = x => S3.sig(x, 3), val = k => k === 'm' ? g(V.Q.masse) + ' g' : k === 'n' ? g(V.Q.mol) + ' mol' : S3.sci(V.Q.N, 2), UN = k => ({ m: 'g', n: 'mol', N: '' })[k];
    const pose = n => { V.Q = Qu.probleme(n, [SORTES[n % SORTES.length]], { min: .05, max: 5 }); V.but = V.Q.sorte[2]; V.pos = V.de = V.Q.sorte[0]; V.route = V.Q.sorte.includes('n') ? [V.pos, V.but] : [V.pos, 'n', V.but]; V.L = []; V.T = null; V.faux = null; };
    /* a step, written with its units crossed out */
    const ligne = (a, b) => { const M = S3.nb(V.Q.c.M, 2); return a === 'm' ? { P: ['n =', [val('m').replace(' g', ' <g>'), M + ' <g>/mol'], '= ' + val('n')], c: { 0: CV.Cn, 2: CV.Cn }, r: 2 } : a === 'N' ? { P: ['n =', [val('N'), NA() + '/mol'], '= ' + val('n')], c: { 0: CV.Cn, 2: CV.Cn }, r: 2 } : b === 'm' ? { P: ['m =', val('n').replace('mol', '<mol>'), '× ' + M + ' g/<mol>', '= ' + val('m')], c: { 0: CV.Cm, 3: CV.Cm }, r: 3 } : { P: ['N =', val('n').replace('mol', '<mol>'), '× ' + NA() + '/<mol>', '= ' + val('N')], c: { 0: CV.CN, 3: CV.CN }, r: 3 }; };
    const S = S3.labo(root, 18, 8.6, [10.6, 13.6], (d, t) => {
      const v = D.bords.r < 8; if (V.go) { V.T = t; V.go = 0; } const k = V.T === null ? 1 : cl((t - V.T) / 1.0), i = V.route.indexOf(V.pos), pas = V.T === null ? i : i - 1 + ez(k), vus = {}, kv = {}; V.route.forEach((q, j) => { vus[q] = j <= i ? val(q) : '?'; kv[q] = j === i && V.T !== null && k < 1 ? seg(k, .8, 1) : 1; });
      Qu.carte({ x: 0, y: v ? 3.2 : 2.25, w: v ? 8.6 : 16.4, h: 6.6, size: v ? .50 : .54, val: vus, kv, pas, chemin: V.route.length < 3 ? V.route : V.route, ops: { 'm>n': '÷ M', 'n>m': '× M' }, k: { m: V.route.includes('m') ? 1 : .25, n: 1, N: V.route.includes('N') ? 1 : .25 }, noms: { N: S3.mot(...V.Q.c.p) } });
      const z = v ? .56 : .76, y = j => (v ? -2.2 : -1.1) - j * (v ? 2.3 : 2.05); V.L.forEach(([a, b], j) => { const q = ligne(a, b), der = j === V.L.length - 1, e = der && V.T !== null ? t - V.T : 9; S3.calc(q.P, 0, y(j), z, seg(e, .3, .6), { c: q.c, k: i => i === q.r ? seg(e, 1.4, 1.7) : 1, barre: seg(e, .7, 1.2), larg: v ? 10.2 : 16.5 }); });
      if (V.faux) S3.calc([V.faux[0], '= … ' + V.faux[1]], 0, y(V.L.length), z, 1, { c: { 1: '#c2262e' }, larg: v ? 10.2 : 16.5 });
    }, { bas: 1 });
    const dis = (k, a, b) => { S.p.className = 'effet' + k; S.dit(a, b); }; S.rang.before(S.p); S.z.remove(); const P = el('div', 'choixs'); S.rang.before(P); let N;
    const OPS = [['÷', 'M'], ['×', 'M'], ['÷', 'N'], ['×', 'N']], nom = { m: ['la masse', 'the mass'], n: ['les moles', 'moles'], N: ['le nombre de particules', 'the number of particles'] };
    const pret = () => {
      P.innerHTML = ''; const M = V.Q.c.M.toFixed(2); OPS.forEach(([o, q]) => { const fr = q === 'M' ? `${o} ${M.replace('.', ',')} g/mol` : o === '÷' ? '÷ (6,02 × 10²³)' : '× 6,02 × 10²³', en = q === 'M' ? `${o} ${M} g/mol` : o === '÷' ? '÷ (6.02 × 10²³)' : '× 6.02 × 10²³'; P.append(bouton('', bi(fr, en), () => joue(o, q))); }); N.style.display = 'none'; dis('', V.Q.q[0], V.Q.q[1]);
    };
    const joue = (o, q) => {
      if (V.pos === V.but) return; const M = S3.nb(V.Q.c.M, 2) + ' g/mol', a = V.pos, vers = a === 'm' ? (o + q === '÷M' ? 'n' : 0) : a === 'N' ? (o + q === '÷N' ? 'n' : 0) : o === '×' ? (q === 'M' ? 'm' : 'N') : 0;
      if (!vers) { const pa = S3.mot('particules', 'particles'), U = { m: { '×M': 'g²/mol', '÷N': 'g·mol', '×N': 'g/mol' }, n: { '÷M': 'mol²/g', '÷N': 'mol²' }, N: { '×M': S3.mot('g/mol', 'g/mol'), '÷M': 'mol/g', '×N': S3.mot('1/mol', '1/mol') } }[a][o + q]; V.faux = [val(a) + ` ${o} ` + (q === 'M' ? (o === '÷' ? '(' + M + ')' : M) : (o === '÷' ? '(' + NA() + '/mol)' : NA() + '/mol')), U]; S.d.peindre && S.d.peindre(); return dis(' grave', `Pas tout à fait. L’unité serait ${U} : on n’arrive nulle part sur la carte. Essaie une autre opération.`, `Not quite. The unit would be ${U}: that leads nowhere on the map. Try another operation.`); }
      V.faux = null; const i = V.route.indexOf(a); if (V.route[i + 1] !== vers) return dis(' grave', `Ce calcul est possible, mais il mène vers ${nom[vers][0]}. Ce n’est pas ce qu’on cherche.`, `This calculation is possible, but it leads to ${nom[vers][1]}. That is not what we are looking for.`);
      V.pos = vers; V.L.push([a, vers]); V.go = 1; if (vers !== V.but) return dis(' rien', `Oui! Tu es rendu aux moles. Il reste une étape.`.replace('Tu es rendu', 'On arrive'), 'Yes! You have reached moles. One step left.'); P.querySelectorAll('button').forEach(b => { b.disabled = true; }); N.style.display = ''; dis(' rien', 'Oui! ' + V.Q.oui[0], 'Yes! ' + V.Q.oui[1]);
    };
    N = S.bouton('Un autre trajet', 'Another trip', () => { pose(++V.n); pret(); }); pose(0); pret();
  },

  /* an amount in moles to weigh: the balance only knows grams */
  peser(root) {
    const L_ = [['NaCl', .15, 'de sel, NaCl', 'of salt, NaCl'], ['CuSO₄·5H₂O', .1, 'de sulfate de cuivre(II) pentahydraté, CuSO₄·5H₂O', 'of copper(II) sulfate pentahydrate, CuSO₄·5H₂O'], ['CaCO₃', .25, 'de carbonate de calcium, CaCO₃', 'of calcium carbonate, CaCO₃'], ['C₁₂H₂₂O₁₁', .05, 'de sucre, C₁₂H₂₂O₁₁', 'of sugar, C₁₂H₂₂O₁₁'], ['S', .5, 'de soufre, S', 'of sulfur, S'], ['NaHCO₃', .3, 'de bicarbonate de sodium, NaHCO₃', 'of baking soda, NaHCO₃'], ['Cu', .4, 'de cuivre, Cu', 'of copper, Cu'], ['KNO₃', .2, 'de nitrate de potassium, KNO₃', 'of potassium nitrate, KNO₃'], ['C₆H₁₂O₆', .15, 'de glucose, C₆H₁₂O₆', 'of glucose, C₆H₁₂O₆'], ['Zn', .25, 'de zinc, Zn', 'of zinc, Zn'], ['KMnO₄', .075, 'de permanganate de potassium, KMnO₄', 'of potassium permanganate, KMnO₄'], ['Na₂CO₃', .125, 'de carbonate de sodium, Na₂CO₃', 'of sodium carbonate, Na₂CO₃']];
    const V = { n: 0, g: 0, juste: 0 }, Q = () => L_[(V.n * 5) % L_.length], tr = (x, k = 3) => +x.toPrecision(k), mo = x => x.toPrecision(3);
    const S = S3.labo(root, 18, 7.6, [10.6, 9.8], (d, t) => {
      const v = D.bords.r < 8, [f, n] = Q(), M = Q3.mm(f), xb = v ? 0 : -4.2, yb = v ? -1.7 : -.2, w = v ? 7.0 : 7.6; Qu.balance(xb, yb, w, V.g, 1, { d: 1, dessus: P => { Qu.vase('nacelle', P[0], P[1] + .06, w * .60, 1); if (V.g > .05) Qu.echantillon(f, P[0], P[1] + .06, w * .60, 1, { g: V.g * 1.1 + .3, vase: 'nacelle' }); } });
      const x = v ? 0 : 4.6, y = v ? 3.6 : 1.5, l = v ? 8.6 : 7.8; D.plaque(x, y, l, v ? 2.1 : 3.4, '#fffdf4', 1, .1); D.cadreFin(x, y, l, v ? 2.1 : 3.4, 1, '#d7c9a0', .05); D.big(S3.mot('à peser :', 'to weigh:'), x, y + (v ? .55 : .95), v ? .46 : .54, 1, { w: 600, note: false }); const s = Me.ecris(mo(n).replace('.', ',')) + ' mol', z = Math.min(v ? .74 : .86, l * .92 / (D.width(s + S3.mot(' de ', ' of ') + f, 100, 800) / 100)); D.big(s + S3.mot(' de ', ' of ') + f, x, y - (v ? .35 : .35), z, 1, { w: 800, note: false });
      lab_(`M = ${S3.nb(M, 2)} g/mol`, x, v ? 1.75 : -1.35, v ? .52 : .60); if (V.juste && !v) S3.calc([Me.ecris(mo(n).replace('.', ',')) + ' mol', '× ' + S3.nb(M, 2) + ' g/mol', '= ' + S3.nb(n * M, 1) + ' g'], x, -2.7, .54, 1, { c: { 2: CV.Cm }, larg: 8.6 });
    }, { bas: 1 }), lab_ = (s, x, y, z) => S3.lab(s, x, y, 1, '#ffffff', z);
    const dis = (k, a, b) => { S.p.className = 'effet' + k; S.dit(a, b); }; S.rang.before(S.p); S.rang.before(S.z); let C, B, N;
    const consigne = () => { const [, n, fr, en] = Q(); V.juste = 0; dis('', `Pèse ${mo(n).replace('.', ',')} mol ${fr}.`, `Weigh ${mo(n)} mol ${en}.`); };
    C = Ch.curseur(S.z, ['Masse versée', 'Mass poured'], 0, 60, .1, 0, x => S3.nb(x, 1) + ' g', x => { V.g = Math.round(x * 10) / 10; if (S.p.className !== 'effet') consigne(); }); const pas = k => () => C.met(Math.max(0, Math.min(60, Math.round((V.g + k) * 10) / 10)));
    B = S.bouton('Vérifier', 'Check', () => {
      const [f, n] = Q(), M = Q3.mm(f), but = n * M, r = V.g / M, fr = s => s.replace('.', ','), rs = r < .0005 ? '0' : mo(tr(r)), bs = but.toFixed(1), ps = V.g.toFixed(1); if (Math.abs(V.g - but) <= Math.max(.051, .006 * but)) { V.juste = 1; [B, ...R].forEach(b => { b.disabled = true; }); C.i.disabled = true; N.style.display = ''; return dis(' rien', `Oui! ${fr(mo(n))} mol × ${fr(M.toFixed(2))} g/mol = ${fr(bs)} g.`, `Yes! ${mo(n)} mol × ${M.toFixed(2)} g/mol = ${bs} g.`); }
      if (V.g < .05) return dis(' grave', 'Le bateau de pesée est vide. Calcule d’abord la masse : m = n × M.', 'The weighing boat is empty. Calculate the mass first: m = n × M.'); const h = V.g > but; dis(' grave', `Tu as versé ${fr(ps)} g, soit ${fr(rs)} mol. Il en faut ${fr(mo(n))} : c’est ${h ? 'trop' : 'trop peu'}. Calcule m = n × M.`, `You poured ${ps} g, or ${rs} mol. You need ${mo(n)}: that is ${h ? 'too much' : 'too little'}. Calculate m = n × M.`);
    });
    const R = [S.bouton('− 0,1 g', '− 0.1 g', pas(-.1), 'clair'), S.bouton('+ 0,1 g', '+ 0.1 g', pas(.1), 'clair')]; N = S.bouton('Une autre substance', 'Another substance', () => { V.n++; [B, ...R].forEach(b => { b.disabled = false; }); C.i.disabled = false; N.style.display = 'none'; C.met(0); V.g = 0; consigne(); }); N.style.display = 'none'; consigne();
  },

  problemes(root) {
    let Q = null, fini = false; const S = S3.labo(root, 18, 4.0, [10.4, 9.4], d => {
      if (!Q) return; const v = D.bords.r < 8, a = Q.sorte[0], b = Q.sorte[2], val = { m: S3.sig(Q.masse, 3) + ' g', n: S3.sig(Q.mol, 3) + ' mol', N: S3.sci(Q.N, 2) }, vu = {}, k = {}; for (const q of ['m', 'n', 'N']) { vu[q] = q === a || (fini && (q === b || q === 'n')) ? val[q] : '?'; k[q] = q === a || q === b || q === 'n' ? 1 : .25; } const chemin = a === 'n' || b === 'n' ? [a, b] : [a, 'n', b];
      Qu.carte({ x: 0, y: 0, w: v ? 8.6 : 16.4, h: 8.4, size: v ? .54 : .56, val: vu, k, chemin, pas: fini ? chemin.length - 1 : 0, noms: { N: S3.mot(...Q.c.p) } });
    }, { fixe: 1, bas: 1 }); S.p.remove(); S.rang.remove(); S.z.remove(); S.but.remove();
    Qu.champs(root, n => Qu.probleme(n, ['m>n', 'n>m', 'm>N', 'N>m'], { min: .02, max: 6 }), { change(q) { Q = q; fini = false; S.d.peindre(); }, oui() { fini = true; S.d.peindre(); }, vu() { fini = true; S.d.peindre(); } });
  }
};
