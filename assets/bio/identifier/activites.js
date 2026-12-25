/* A small laboratory: six samples without a label, four tests with their controls, then a conclusion */
const ACTIVITES = {
  labo(root) {
    root.innerHTML = '';
    /* r = colour reached by the heated Benedict (0 = blue), a = starch, p = protein, l = lipid */
    const E = [
      { r: .95, nom: ['du jus de pomme', 'apple juice'], note: ['Son glucose et son fructose sont des sucres réducteurs.', 'Its glucose and fructose are reducing sugars.'] },
      { a: 1, nom: ['de la fécule de maïs dans de l’eau', 'corn starch in water'], note: ['Sans enzyme pour le couper, l’amidon ne réagit pas au Benedict.', 'With no enzyme to cut it, starch does not react with Benedict.'] },
      { r: .74, p: 1, l: 1, nom: ['du lait', 'milk'], note: ['Du lactose, des protéines et du gras, mais pas d’amidon.', 'Lactose, proteins and fat, but no starch.'] },
      { p: 1, nom: ['de la gélatine dissoute', 'dissolved gelatin'], note: ['C’est une protéine, le collagène, tirée de la peau et des os d’animaux.', 'It is a protein, collagen, taken from the skin and bones of animals.'] },
      { nom: ['de l’eau avec du sucre de table', 'water with table sugar'], note: ['Le saccharose n’est pas réducteur. Quatre tests négatifs ne prouvent donc pas que c’est de l’eau pure.', 'Sucrose is not a reducing sugar. So four negative tests do not prove that it is pure water.'] },
      { l: 1, nom: ['de l’huile et de l’eau, bien agitées', 'oil and water, well shaken'], note: ['Le gras monte à la surface, et le colorant avec lui.', 'The fat rises to the surface, and the dye goes with it.'] }];
    const R = [['Benedict', 'Benedict', CO.ben], ['Iode', 'Iodine', CO.iode], ['Biuret', 'Biuret', '#7db7ea'], ['Soudan IV', 'Sudan IV', CO.soudan]], M = [['sucre réducteur', 'reducing sugar'], ['amidon', 'starch'], ['protéines', 'proteins'], ['lipides', 'lipids']], tests = [['le Benedict', 'Benedict'], ['l’iode', 'iodine'], ['le biuret', 'biuret'], ['le Soudan IV', 'Sudan IV']];
    const vrai = e => [!!e.r, !!e.a, !!e.p, !!e.l]; let ech = 0, T = [0, 0, 0, 0], chaud = 0, h = 0, avant = 0, dernier = ['', ''];
    const c = el('canvas'), dit = el('p', 'effet'), r1 = el('div', 'rang'), r2 = el('div', 'rang'), r3 = el('div', 'rang'); dit.setAttribute('role', 'status'); c.setAttribute('role', 'img'); c.style.marginTop = '.8em'; c.style.aspectRatio = matchMedia('(max-width:640px)').matches ? '10 / 11' : '18 / 8';
    const S = E.map((e, i) => { const b = bouton('', 'ABCDEF'[i], () => { ech = i; vide(); }); r1.append(b); return b; }); S.forEach((b, i) => b.setAttribute('aria-label', 'ABCDEF'[i]));
    const A = R.map((q, i) => { const b = bouton('', bi(q[0], q[1]), () => { if (T[i]) return; T[i] = h + .01; mot(i ? RES : ['Le Benedict est ajouté aux trois tubes. Ils sont tous bleus, même le témoin positif. Que faut-il faire ensuite?', 'Benedict is added to the three tubes. They are all blue, even the positive control. What comes next?']); etat(); }); r2.append(b); return b; });
    const RES = ['Compare le tube du milieu aux deux témoins : le négatif (−) à gauche, le positif (+) à droite.', 'Compare the middle tube with the two controls: the negative (−) on the left, the positive (+) on the right.'];
    const feu = bouton('', bi('Chauffer le Benedict', 'Heat the Benedict'), () => { if (!T[0] || chaud) return; chaud = Math.max(h, T[0] + 1.4) + .01; mot(RES); etat(); }), lave = bouton('clair', bi('Vider les tubes', 'Empty the tubes'), () => vide()); r2.append(feu, lave);
    const K = M.map(m => { const l = el('label', '', ''), i = el('input'); i.type = 'checkbox'; l.style.cssText = 'display:inline-flex;gap:.4em;align-items:center;padding:.35em .2em'; l.append(i, el('span', '', bi(...m))); r3.append(l); return i; });
    r3.append(bouton('', bi('Vérifier ma conclusion', 'Check my conclusion'), () => {
      const v = vrai(E[ech]), fait = [chaud, T[1], T[2], T[3]], reste = tests.filter((_, i) => !fait[i]); if (reste.length) return mot([`Pas encore. Il te reste à faire : ${reste.map(q => q[0]).join(', ')}${!chaud && T[0] ? '. Le Benedict doit être chauffé' : ''}.`, `Not yet. You still have to do: ${reste.map(q => q[1]).join(', ')}${!chaud && T[0] ? '. Benedict must be heated' : ''}.`]);
      const f = K.findIndex((k, i) => k.checked !== v[i]); if (f >= 0) return mot([`Pas tout à fait. Regarde de nouveau ${tests[f][0]} : à quel témoin ressemble le tube du milieu?`, `Not quite. Look at ${tests[f][1]} again: which control does the middle tube look like?`]);
      const e = E[ech]; S[ech].innerHTML = 'ABCDEF'[ech] + ' ✓'; mot([`Oui! C’est ${e.nom[0]}. ${e.note[0]}`, `Yes! It is ${e.nom[1]}. ${e.note[1]}`]);
    }));
    const t1 = el('p', '', bi('Échantillon', 'Sample')), t2 = el('p', '', bi('Tests', 'Tests')), t3 = el('p', '', bi('Mon échantillon contient', 'My sample contains')); for (const t of [t1, t2, t3]) t.style.cssText = 'font-weight:700;margin:.7em 0 .2em'; root.append(t1, r1, t2, r2, c, t3, r3, dit);
    const d = toile(c, 18, 8, d => B.sur(d, dessin), [10, 11]);
    function dessin() {
      const v = D.v, e = E[ech], H1 = v ? 2.9 : 4.2, H2 = v ? 1.95 : 2.75, q = v ? 1.25 : 1.35, X = i => v ? (i % 2 ? 2.5 : -2.5) : -6.6 + i * 4.4, Y = i => v ? (i < 2 ? .95 : -4.3) : -2.55, pale = '#f1efe4', oui = [CO.brique, CO.noir, CO.violet, CO.eau], non = [CO.ben, CO.iode, CO.biu, CO.eau];
      for (let i = 0; i < 4; i++) {
        const x = X(i), y = Y(i), a = T[i] ? h - T[i] : -1, k = seg(a, .3, 1.2), f = i ? seg(a, 1, 2.2) : chaud ? seg(h - chaud, .5, 3.4) : 0, w = v ? 4.7 : 4.15; B.plaque(x, y - .18, w, .4, 1, '#c4935a', .1);
        const col = (z, base) => i === 0 ? (f > 0 ? ben(f * z) : B.couleur(base, CO.ben, k)) : i === 3 ? base : z ? B.couleur(B.couleur(base, non[i], k), oui[i], f) : B.couleur(base, non[i], k), po = i === 0 ? e.r || 0 : [0, e.a, e.p, e.l][i] ? 1 : 0, co = z => i === 3 && z ? { couche: CO.soudan, kc: f, ec: .13 } : {};
        const g = i === 0 && chaud ? vu(h - chaud, 0, 4.9, .5) : 0; if (g > .01) bain(x, y - .35, w * (v ? .88 : .94), v ? 1.9 : 2.5, g, h, g, () => 0);
        tub(x - q, y, H2, col(0, CO.eau), T[i] ? 1 : .35, co(0)); tub(x, y, H1, col(po, pale), 1, co(po)); tub(x + q, y, H2, col(1, '#eef3f7'), T[i] ? 1 : .35, co(1)); D.big('−', x - q, y + H2 + .42, .55, T[i] ? 1 : .35); D.big('+', x + q, y + H2 + .42, .55, T[i] ? 1 : .35);
        if (a >= 0 && a < 1.7) for (const [p, z] of [[-q, H2], [0, H1], [q, H2]]) pip(x + p, y + z + (v ? -.45 : .25), v ? .34 : .36, R[i][2], vu(a, 0, 1.7, .25), a - .15, y + z * .5, 3);
        D.pill(_l(R[i]), x, y - .85 - .28 * g, { size: v ? .42 : .46, bg: '#ffffff' });
      }
    }
    const _l = p => p[LG === 'en' ? 1 : 0];
    function mot(p) { dernier = p; dit.innerHTML = bi(...p); }
    function etat() { S.forEach((b, i) => { b.setAttribute('aria-pressed', i === ech); b.style.cssText = 'min-width:2.6em;font-weight:700;' + (i === ech ? 'outline:3px solid #ffb000;outline-offset:1px' : ''); }); A.forEach((b, i) => { b.disabled = !!T[i]; b.style.opacity = T[i] ? .5 : 1; }); feu.disabled = !T[0] || !!chaud; feu.style.opacity = feu.disabled ? .5 : 1; c.setAttribute('aria-label', LG === 'en' ? 'Four tests, each with two controls' : 'Quatre tests, chacun avec deux témoins'); d.peindre(); }
    function vide() { T = [0, 0, 0, 0]; chaud = 0; K.forEach(k => { k.checked = false; }); mot([`Échantillon ${'ABCDEF'[ech]} : un liquide pâle. Ajoute un réactif.`, `Sample ${'ABCDEF'[ech]}: a pale liquid. Add a reagent.`]); etat(); }
    vide(); quandLangue(etat); addEventListener('pret', d.peindre);
    let vu_ = false; new IntersectionObserver(e => { vu_ = e[0].isIntersecting; if (vu_) requestAnimationFrame(tic); }).observe(c);
    function tic(m) { if (!vu_) { avant = 0; return; } h += avant ? Math.min(.05, (m - avant) / 1000) : 0; avant = m; d.peindre(); requestAnimationFrame(tic); }
  }
};
