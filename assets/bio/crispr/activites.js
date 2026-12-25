/* Choose a guide RNA, see where Cas9 cuts, then choose how the cell repairs */
const ACTIVITES = {
  guide(r) {
    const G1 = 'GATCACGGTCAGAAGG', G2 = 'CTGATCATGGTTACGC', GUIDES = ['GAUCA', 'GGUCA', 'UCAGA', 'UCACA'], n = 5, faute = 11, juste = 'C'; let g = -1, rep = 0;
    const places = (S, q) => { const o = []; const m = q.replace(/U/g, 'T'); for (let i = S.indexOf(m); i >= 0; i = S.indexOf(m, i + 1)) o.push([i, S.slice(i + n + 1, i + n + 3) === 'GG']); return o; };
    const c = $('canvas', r), cg = $('.guides', r), cr = $('.reparer', r), dit = $('.effet', r);
    const d = toile(c, 20, 8.6, d => {
      [[G1, 1.35, ['gène malade', 'faulty gene']], [G2, -2.95, ['autre gène', 'other gene']]].forEach(([S, y, nm], q) => {
        const w = 1.16, P_ = g < 0 ? [] : places(S, GUIDES[g]), cp = P_.find(p => p[1]), ct = cp ? cp[0] + n - 3 : 99, fini = q === 0 && rep, L_ = [...S].map((l, i) => ({ l, i })).filter(({ i }) => !(fini && rep === 1 && (i === ct || i === ct + 1))), x0 = -(L_.length - 1) / 2 * w;
        d.big(nm[LG === 'en' ? 1 : 0], -9.6, y + 2.42, .60, 1, { al: 'left', w: 700 }); d.ligne([[x0 - .8, y - .78], [x0 + L_.length * w - .3, y - .78]], BRIN1, .20, 1);
        L_.forEach(({ l, i }, k) => { const X = x0 + k * w + (cp && !fini ? (i < ct ? -.28 : .28) : 0), bon = q === 0 && i === faute; d.tuile(bon && fini && rep === 2 ? juste : l, X, y, w, 1); if (bon) d.cadreDe(X, y, w * .96, w * .96, 1, fini && rep === 2 ? GREEN : RED); });
        if (!fini) P_.forEach(([p, ok]) => { [...GUIDES[g]].forEach((l, j) => d.tuile(l, x0 + (p + j) * w + (ok ? (p + j < ct ? -.28 : .28) : 0), y + 1.25, w * .84, 1)); if (ok) { const X = x0 + (ct - .5) * w; d.ligne([[X, y + 1.9], [X, y - 1.2]], RED, .13, 1, { tirets: 1 }); d.cadreDe(x0 + (p + n + 1.5) * w + .28, y, w * 2.0, w * 1.04, 1, GOLD); } });
      });
    });
    const M = [
      ['Ce guide va avec les deux gènes, et chaque fois deux G suivent. Cas9 coupe aussi le gène sain : c’est une coupure hors cible.', 'This guide matches both genes, and two G’s follow each time. Cas9 also cuts the healthy gene: this is an off-target cut.'],
      ['Ce guide va bien avec le gène malade, mais il n’y a pas deux G une lettre plus loin. Cas9 n’ouvre pas l’ADN et ne coupe pas.', 'This guide matches the faulty gene, but there are not two G’s one letter farther. Cas9 does not open the DNA and does not cut.'],
      ['Oui! Une seule place va avec ce guide, et deux G la suivent. Cas9 coupe tout près de la mutation. Choisis maintenant comment réparer.', 'Yes! Only one place matches this guide, and two G’s follow it. Cas9 cuts right beside the mutation. Now choose how to repair.'],
      ['Une lettre de ce guide ne va pas. Il ne s’accroche nulle part, donc rien n’est coupé.', 'One letter of this guide does not match. It attaches nowhere, so nothing is cut.'] ];
    const B = GUIDES.map((q, i) => { const b = bouton('', q, () => { g = i; rep = 0; maj(); dit.innerHTML = bi(...M[i]); }); cg.append(b); return b; });
    const R = [[['Sans modèle', 'Without a template'], ['La cellule recolle les bouts et perd deux lettres. Le cadre de lecture est décalé : le gène est éteint, mais la mutation n’est pas corrigée.', 'The cell joins the ends and loses two letters. The reading frame shifts: the gene is turned off, but the mutation is not corrected.']], [['Avec un modèle', 'With a template'], ['La cellule copie le modèle. La lettre fausse est remplacée : la mutation est corrigée.', 'The cell copies the template. The wrong letter is replaced: the mutation is corrected.']]].map(([nm, m], i) => { const b = bouton('', bi(...nm), () => { rep = i + 1; maj(); dit.innerHTML = bi(...m); }); cr.append(b); return b; });
    const maj = () => { B.forEach((b, i) => b.setAttribute('aria-pressed', i === g)); R.forEach((b, i) => { b.disabled = g !== 2; b.setAttribute('aria-pressed', rep === i + 1); }); d.peindre(); };
    maj(); dit.innerHTML = bi('Choisis un guide. Cas9 coupe seulement si le guide va avec l’ADN et si deux G suivent, une lettre plus loin.', 'Choose a guide. Cas9 cuts only if the guide matches the DNA and if two G’s follow, one letter farther.'); quandLangue(d.peindre);
  }
};
