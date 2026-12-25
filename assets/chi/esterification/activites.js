const ACTIVITES = {
  /* an acid + an alcohol = an ester, its name and its smell */
  parfum(root) {
    root.innerHTML = '';
    const AC = [['éthanoïque', 'ethanoic', 'ethanoique', 'éthanoate', 'ethanoate'], ['butanoïque', 'butanoic', 'butanoique', 'butanoate', 'butanoate'], ['salicylique', 'salicylic', 'salicylique', 'salicylate', 'salicylate']],
      AL = [['méthanol', 'methanol', 'methanol', 'méthyle', 'methyl'], ['éthanol', 'ethanol', 'ethanol', 'éthyle', 'ethyl'], ['pentan-1-ol', 'pentan-1-ol', 'pentan1ol', 'pentyle', 'pentyl'], ['octan-1-ol', 'octan-1-ol', 'octan1ol', 'octyle', 'octyl']];
    /* molecule, picture, smell */
    const E = { '0-0': ['ethanoate_methyle', 'vernis', ['la colle et le dissolvant', 'glue and nail polish remover']], '0-1': ['ethanoate_ethyle', 'vernis', ['le vernis à ongles', 'nail polish']], '0-2': ['ethanoate_pentyle', 'banane', ['la banane', 'banana']], '0-3': ['ethanoate_octyle', 'orange', ['l’orange', 'orange']],
      '1-0': ['butanoate_methyle', 'pomme', ['la pomme', 'apple']], '1-1': ['butanoate_ethyle', 'ananas', ['l’ananas', 'pineapple']], '1-2': ['butanoate_pentyle', 'poire', ['la poire', 'pear']], '1-3': ['butanoate_octyle', 'orange', ['les fruits mûrs, faiblement', 'ripe fruit, faintly']],
      '2-0': ['salicylate_methyle', 'feuille', ['le thé des bois, comme certaines pommades', 'wintergreen, like some muscle creams']], '2-1': ['salicylate_ethyle', 'feuille', ['la menthe, en plus doux', 'mint, but milder']], '2-2': ['salicylate_pentyle', 'parfum', ['le trèfle, dans les parfums', 'clover, in perfumes']], '2-3': ['salicylate_octyle', 'parfum', ['presque rien : la molécule s’évapore très peu', 'almost nothing: this molecule barely evaporates']] };
    const VOULU = [['1-1', ['ananas', 'pineapple']], ['0-2', ['banane', 'banana']], ['2-0', ['thé des bois', 'wintergreen']], ['0-3', ['orange', 'orange']]], fait = new Set;
    const c = el('canvas'), z = el('div', 'choisir'), dit = el('p', 'effet'), liste = el('p', 'commandes'); dit.setAttribute('role', 'status'); c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Simulation');
    const titre = (fr, en) => z.append(el('p', 'nom_choix', bi(fr, en)));
    titre('Acide', 'Acid'); const A = Ch.choix(z, AC.map(q => [q[0], q[1]]), 0, () => neuf()); titre('Alcool', 'Alcohol'); const B = Ch.choix(z, AL.map(q => [q[0], q[1]]), 1, () => neuf());
    const go = bouton('', bi('Chauffer à reflux', 'Heat under reflux'), () => { if (etat === 0) { etat = 1; debut = null; go.disabled = true; d.peindre(); } }), rang = el('div', 'rang'); rang.append(go); let etat = 0, debut = null, temps = 0;                       // 0 = choosing, 1 = heating, 2 = done
    root.append(liste, z, c, rang, dit);
    const cle = () => A.v + '-' + B.v, nom = () => bi(`le ${AC[A.v][3]} ${/^[éo]/.test(AL[B.v][3]) ? 'd’' : 'de '}${AL[B.v][3]}`, `${AL[B.v][4]} ${AC[A.v][4]}`);
    const commandes = () => { liste.innerHTML = bi('À trouver : ', 'To find: ') + VOULU.map(([k, n]) => fait.has(k) ? `<s>${deux(n)}</s>` : `<b>${deux(n)}</b>`).join(', ') + '.'; };
    const d = Ch.anime(c, 18, 7.4, (d, t) => {
      temps = t; if (etat === 1 && debut === null) debut = t; const v = d.v, e = E[cle()], k = etat === 0 ? 0 : etat === 1 ? cl((t - debut) / 2.6) : 1; if (etat === 1 && k >= 1) { etat = 2; setTimeout(fini, 0); }
      const w = v ? 2.6 : 4.6, a = 1 - seg(k, .35, .6), b = seg(k, .55, .9), taille = n => { const M = MOL[n], e = i => Math.max(...M.a.map(q => q[i])) - Math.min(...M.a.map(q => q[i])) + 1.4; return Math.max(e(1), e(2) * (v ? 2 : 1.9)); };
      const zz = (n, L_) => Math.min(v ? .95 : 1.15, L_ / taille(n)); if (k > .15 && k < .9) for (let i = 0; i < 12; i++) { const q = mod(t * .9 + i / 12, 1); Ch.bulle((hasard(i + 3) - .5) * (v ? 9 : 15), L(v ? -5 : -3.4, v ? 5 : 3.4, q), .09 + .1 * hasard(i), bump(q, 0, 1) * seg(k, .15, .3) * (1 - seg(k, .7, .9))); }
      if (a > 0) { const u = seg(k, .1, .6), [x1, y1, x2, y2] = v ? [0, L(2.9, 1.3, u), 0, L(-2.6, -1.3, u)] : [L(-4.5, -2.6, u), .5, L(4.5, 2.6, u), .5]; Ch.mol3(AC[A.v][2], x1, y1, { z: zz(AC[A.v][2], v ? 8.5 : 7.6), ry: .25 * Math.sin(t * .8), al: a }); Ch.mol3(AL[B.v][2], x2, y2, { z: zz(AL[B.v][2], v ? 8.5 : 7.6), ry: Math.PI + .25 * Math.sin(t * .8), al: a }); D.pill((LG === 'en' ? AC[A.v][1] + ' acid' : 'acide ' + AC[A.v][0]), x1, v ? .7 : -2.4, { al: a * (1 - seg(k, .05, .2)), bg: Org.ROUGE, size: .5 }); D.pill(AL[B.v][LG === 'en' ? 1 : 0], x2, v ? -4.7 : -2.4, { al: a * (1 - seg(k, .05, .2)), bg: Org.BLEU, size: .5 }); D.big('+', 0, v ? -.35 : .5, .9, a * (1 - seg(k, 0, .2))); }
      if (b > 0) { Ch.mol3(e[0], v ? 0 : -2.3, v ? 1.9 : .5, { z: zz(e[0], v ? 9.4 : 11.2), ry: .35 * Math.sin(t * .7), al: b }); Org.odeur(e[1], v ? -2.4 : 6.6, v ? -3.0 : .8, v ? 1.3 : 1.45, b); Ch.mol3('eau', v ? 2.6 : 6.6, v ? -3.0 : -2.2, { z: .8, al: b, ry: .3 * Math.sin(t) }); D.pill(_('+ eau', '+ water'), v ? 2.6 : 4.8, v ? -4.4 : -2.2, { al: b, size: .44, bg: '#cfe6ff' }); D.pill(LG === 'en' ? `${AL[B.v][4]} ${AC[A.v][4]}` : `${AC[A.v][3]} ${/^[éo]/.test(AL[B.v][3]) ? 'd’' : 'de '}${AL[B.v][3]}`, v ? 0 : -2.3, v ? -.6 : -2.4, { al: b, size: .52, bg: Org.VERT }); }
    }, [10, 11]);
    const _ = (fr, en) => LG === 'en' ? en : fr;
    function neuf() { etat = 0; go.disabled = false; dit.innerHTML = bi('Avant de chauffer, essaie de deviner le nom de l’ester.', 'Before heating, try to guess the name of the ester.'); d.peindre(); }
    function fini() { const e = E[cle()]; fait.add(cle()); commandes(); go.disabled = false; const reste = VOULU.filter(([k]) => !fait.has(k)).length; dit.innerHTML = bi('Tu obtiens ', 'You get ') + '<b>' + nom() + '</b>. ' + bi('Odeur : ', 'Smell: ') + deux(e[2]) + '. ' + (VOULU.some(([k]) => k === cle()) && !reste ? bi('Tu as trouvé les quatre esters demandés.', 'You have found all four esters on the list.') : ''); }
    commandes(); neuf(); quandLangue(d.peindre);
  },

  /* 1 mole of acid, a moles of alcohol, part of the water removed: K = 4 */
  equilibre(root) {
    root.innerHTML = ''; const c = el('canvas'), z = el('div', 'reglages'), dit = el('p', 'effet'), rang = el('div', 'rang'); dit.setAttribute('role', 'status'); c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Simulation');
    const _ = (fr, en) => LG === 'en' ? en : fr, pc = v => Math.round(v * 100) + (LG === 'en' ? '%' : '\u00a0%');
    const A = Ch.curseur(z, ['Alcool au départ', 'Alcohol at the start'], 1, 10, .5, 1, v => Ch.nombre(v, 1) + ' mol', bilan), W = Ch.curseur(z, ['Eau enlevée', 'Water removed'], 0, 95, 5, 0, v => pc(v / 100), bilan), cat = Ch.choix(rang, [['sans catalyseur', 'no catalyst'], ['avec H₂SO₄', 'with H₂SO₄']], 1, bilan);
    const note = bouton('clair', bi('Garder cette courbe', 'Keep this curve'), () => { gardees.push([A.v, W.v, cat.v]); if (gardees.length > 3) gardees.shift(); d.peindre(); }); rang.append(note); root.append(z, rang, c, dit); const gardees = [];
    /* x² (1 − r) = 4 (1 − x)(a − x): amount of ester at equilibrium */
    const fin = (a, r) => { let l = 0, h = Math.min(1, a) - 1e-9; for (let i = 0; i < 50; i++) { const x = (l + h) / 2; x * x * (1 - r) < 4 * (1 - x) * (a - x) ? l = x : h = x; } return l; };
    const courbe = (a, r, k) => { const v = k ? 1.1 : .06, P = [[0, 0]]; let x = 0; for (let i = 1; i <= 240; i++) { for (let j = 0; j < 4; j++) x += v * ((1 - x) * (a - x) - x * x * (1 - r) / 4) * 10 / 960; P.push([i / 24, Math.max(0, x) * 100]); } return P; };
    const d = toile(c, 18, 7.6, d => Ch.sur(d, () => {
      const v = d.v, G = d.graphe({ x: v ? .5 : -2.1, y: v ? 1.8 : .3, w: v ? 7.8 : 10.0, h: v ? 5.4 : 5.0, xmax: 10, ymax: 100, xs: [0, 2, 4, 6, 8, 10], ys: [0, 25, 50, 75, 100], fy: q => q + _('\u00a0%', '%'), xt: _('Temps (heures)', 'Time (hours)'), yt: _('Rendement en ester', 'Ester yield'), size: .38 }); G.axes();
      gardees.forEach(g => G.trace(courbe(g[0], g[1] / 100, g[2]), '#aab0c2', 10)); const P = courbe(A.v, W.v / 100, cat.v), x = fin(A.v, W.v / 100), r = P[P.length - 1][1] / 100; d.ligne([G.P(0, x * 100), G.P(10, x * 100)], GREY, .05, 1, { tirets: 1 }); G.trace(P, '#12884f', 10); d.pill(_('limite : ', 'limit: ') + pc(x), G.P(v ? 5.6 : 7.4, 0)[0], G.P(0, x * 100)[1] + .55, { size: .42, bg: '#ffe6b8' });
      const N = [[_('acide', 'acid'), 1 - r, '#d8483c'], [_('alcool', 'alcohol'), A.v - r, '#2f62e0'], [_('ester', 'ester'), r, '#12884f'], [_('eau', 'water'), r * (1 - W.v / 100), '#58b4ee']], X = v ? -3.6 : 4.45, Y = v ? -4.6 : -2.4, hh = v ? 2.0 : 4.6; N.forEach(([n, q, col], i) => { const px = X + i * (v ? 2.35 : 1.35), h = Math.min(1, q / Math.max(1, A.v)) * hh; d.plaque(px, Y + h / 2, v ? 1.0 : .8, Math.max(.05, h), col, 1, .08); d.big(n, px, Y - .4, .34, 1, { w: 600, min: d.min }); d.big(Ch.nombre(q, 2), px, Y + h + .32, .34, 1, { w: 650, min: d.min }); });
      if (!v) d.big(_('moles après 10 h', 'moles after 10 h'), X + 2.0, Y + hh + 1.0, .36, 1, { w: 600 });
    }), [10, 11]);
    function bilan() { const x = fin(A.v, W.v / 100); dit.innerHTML = !cat.v ? bi('Sans catalyseur, il faudrait des jours pour s’approcher de la limite.', 'Without a catalyst, it would take days to get near the limit.') : W.v >= 50 ? bi(`L’eau manque pour couper l’ester : la limite monte à ${Math.round(x * 100)}\u00a0%.`, `There is not enough water to cut the ester: the limit rises to ${Math.round(x * 100)}%.`) : A.v >= 3 ? bi(`Avec beaucoup d’alcool, presque tout l’acide réagit : ${Math.round(x * 100)}\u00a0%.`, `With a lot of alcohol, almost all the acid reacts: ${Math.round(x * 100)}%.`) : A.v === 1 && W.v === 0 ? bi('Une mole d’alcool pour une mole d’acide : le rendement s’arrête à 67\u00a0%.', 'One mole of alcohol for one mole of acid: the yield stops at 67%.') : bi(`Limite : ${Math.round(x * 100)}\u00a0%. Continue à bouger les curseurs.`, `Limit: ${Math.round(x * 100)}%. Keep moving the sliders.`); d.peindre(); }
    bilan(); quandLangue(() => bilan());
  }
};
