/* Forget one step of the extraction and see what is left in the tube */
const ACTIVITES = {
  oubli(r) {
    const c = $('canvas', r), g = $('.choixs', r), dit = $('.effet', r); let e = 0;
    const E = [   // name, amount of threads, threads mixed (1) or tidy, bits of fruit, alcohol there, text
      [['Aucune', 'None'], 1, 0, 0, 1, ['Tout est là : de longs filaments blancs se forment entre les deux liquides.', 'Everything is there: long white threads form between the two liquids.']],
      [['Écraser', 'Mashing'], .18, 0, 0, 1, ['Le savon n’a touché que la surface des gros morceaux. Il n’y a presque pas d’ADN.', 'The soap reached only the surface of the big chunks. There is almost no DNA.']],
      [['Le savon', 'Soap'], .10, 0, 0, 1, ['Les membranes sont restées entières dans la plupart des cellules. L’ADN y est encore enfermé, et il est parti avec la purée.', 'The membranes stayed whole in most cells. The DNA is still locked in, and it left with the pulp.']],
      [['Le sel', 'Salt'], .30, 1, 0, 1, ['Les molécules d’ADN se repoussent. Elles se rassemblent mal : les filaments sont fins et peu nombreux.', 'The DNA molecules repel each other. They gather poorly: the threads are thin and few.']],
      [['Filtrer', 'Filtering'], .8, 0, 1, 1, ['L’ADN précipite, mais il est mêlé à des morceaux de fruit et à des pépins. On ne peut pas l’enrouler proprement.', 'The DNA precipitates, but it is mixed with pieces of fruit and seeds. It cannot be wound up cleanly.']],
      [['L’alcool', 'Alcohol'], 0, 0, 0, 0, ['L’ADN est bien dans le liquide, mais il est dissous. On ne voit rien du tout.', 'The DNA is in the liquid, but it is dissolved. Nothing at all can be seen.']] ];
    const d = toile(c, 20, 8.6, d => { const [, k, fin, bits, alc] = E[e]; [[0, -5.2], [e, 5.2]].forEach(([q, x], i) => { const [, k, f, b, al] = E[q]; d.eprouvette(x, -3.3, 3.4, 6.7, 1, { n: al ? .86 : .42, c: al ? '#dbeaf8' : '#d3e59a', n2: .42, c2: '#d3e59a', milieu: y => { d.filaments(x, y + .25, f ? 1.9 : 2.5, k, f ? .75 : 1); if (b) for (let j = 0; j < 16; j++) { const u = x + (hasard(j) - .5) * 2.4, v = y + .5 - hasard(j + 5) * 2.7; d.ball_([u, v], j % 3 ? .20 : .10, j % 3 ? '#86b93c' : '#2a1d16', 1); } } }); d.big(i ? (LG === 'en' ? 'your tube' : 'ton tube') : (LG === 'en' ? 'complete' : 'complet'), x, -3.82, .56, 1, { w: 700 }); }); });
    const B = E.map(([n], i) => { const b = bouton('', bi(...n), () => { e = i; B.forEach((q, j) => q.setAttribute('aria-pressed', j === e)); d.peindre(); dit.innerHTML = bi(...E[i][5]); }); g.append(b); return b; });
    B[0].click(); quandLangue(d.peindre);
  }
};
