/* The lac operon to run: two sugars and four bacteria */
const ACTIVITES = {
  boutons(r) {
    charger({ ...forme_('cap'), arnpol: 'proteines/arnpol.webp', repr: 'proteines/repr.webp', repr2: 'proteines/repr2.webp', bgal: 'proteines/bgal.webp', lac: 'proteines/lac.webp', glc: 'proteines/glc.webp' });
    const c = $('canvas', r), g = $('.choixs', r), dit = $('.effet', r); let lac = 0, glu = 1, type = 0, temps = 0, tourne = 0;
    const T = [['bactérie normale', 'normal bacterium'], ['répresseur absent', 'no repressor'], ['opérateur changé', 'changed operator'], ['répresseur sourd au lactose', 'repressor deaf to lactose']], pose = () => type === 0 ? !lac : type === 3, niveau = () => pose() ? 0 : glu ? 1 : 2;
    const d = toile(c, 20, 10, d => {
      const n = niveau(), pol = n === 0 ? [0] : n === 1 ? [cl(.45 + temps * .06)] : [0, 1, 2, 3].map(j => mod(j / 4 + .08 + temps * .16, 1)); d.big(LG === 'en' ? 'lactose' : 'lactose', -9.6, 4.3, .5, 1, { w: 650, al: 'left', min: 12 }); d.big('glucose', .7, 4.3, .5, 1, { w: 650, al: 'left', min: 12 });
      for (let i = 0; i < 4; i++) { d.pic('lac', -5.2 + i * 1.45, 4.25, 1.3, lac ? 1 : .15); d.pic('glc', 4.6 + i * 1.3, 4.25, .95, glu ? 1 : .15); }
      const y = .1, Z = 1.28; d.petitLac(0, y, Z, 1, { bas: 1, pol, cap: glu ? 0 : 1, rep: type === 1 ? null : pose() ? 1 : 0, allo: lac && type !== 3 ? 1 : 0 }); if (type === 2) d.croix(-1.0 * Z, y, .5, 1); if (type === 1) d.big(LG === 'en' ? 'no repressor' : 'pas de répresseur', -1.0 * Z, y + 2.0, .44, 1, { w: 650, c: '#b3243f' });
      const nb = [0, 1, 11][n]; d.big(LG === 'en' ? 'enzymes' : 'enzymes', -9.6, -4.1, .5, 1, { w: 650, al: 'left', min: 12 }); for (let i = 0; i < nb; i++) d.pic('bgal', -5.8 + i * 1.4, -4.1, 1.25, 1); if (!nb) d.big(LG === 'en' ? 'almost none' : 'presque aucune', -5.9, -4.1, .5, 1, { al: 'left', w: 550, min: 12 });
    });
    const dire = () => { const n = niveau(); dit.innerHTML = [
      () => n === 0 ? bi('Le répresseur est sur l’opérateur : l’opéron est fermé.', 'The repressor is on the operator: the operon is closed.') : n === 1 ? bi('Le répresseur est parti, mais il reste du glucose. La CAP n’aide pas : la copie est très lente.', 'The repressor is gone, but there is still glucose. CAP does not help: copying is very slow.') : bi('Le répresseur est parti et la CAP aide la polymérase : l’opéron tourne à fond.', 'The repressor is gone and CAP helps the polymerase: the operon runs at full speed.'),
      () => bi('Sans répresseur, l’opéron n’est jamais fermé, même sans lactose. ', 'With no repressor, the operon is never closed, even without lactose. ') + (n === 2 ? bi('Et sans glucose, il tourne à fond.', 'And without glucose, it runs at full speed.') : bi('Le glucose le ralentit quand même.', 'Glucose still slows it down.')),
      () => bi('Le répresseur ne reconnaît plus l’opérateur : l’opéron n’est jamais fermé. ', 'The repressor no longer recognizes the operator: the operon is never closed. ') + (n === 2 ? bi('Un gène normal du répresseur, ajouté sur un plasmide, n’y changerait rien.', 'A normal repressor gene, added on a plasmid, would change nothing.') : bi('Le glucose le ralentit quand même.', 'Glucose still slows it down.')),
      () => bi('L’allolactose ne peut pas s’accrocher à ce répresseur : l’opéron reste fermé, même avec du lactose.', 'Allolactose cannot attach to this repressor: the operon stays closed, even with lactose.') ][type](); };
    const anime = () => { dire(); cancelAnimationFrame(tourne); const t0 = performance.now(); const pas = t => { temps = Math.max(0, (t - t0) / 1000); d.peindre(); if (temps < 6) tourne = requestAnimationFrame(pas); }; tourne = requestAnimationFrame(pas); };
    const B = []; const bas = (fr, en, est, f) => { const b = bouton('', bi(fr, en), () => { f(); B.forEach(q => q()); anime(); }); B.push(() => b.setAttribute('aria-pressed', !!est())); g.append(b); };
    bas('avec du lactose', 'with lactose', () => lac, () => lac = 1 - lac); bas('avec du glucose', 'with glucose', () => glu, () => glu = 1 - glu); T.forEach(([f, e], i) => bas(f, e, () => type === i, () => type = i)); B.forEach(q => q()); dire(); quandLangue(d.peindre);
  }
};
