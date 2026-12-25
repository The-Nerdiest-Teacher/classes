/* Capture and recapture in a pond. The number of turtles is drawn at random, then stays hidden until the student asks for it */
const ACTIVITES = {
  peche(root) {
    const au = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), TO = ['tortue1', 'tortue2', 'tortue4'];
    let N, L, prise, essais, vu, d; const neuf = () => { N = au(38, 90); L = [...Array(N).keys()].sort(() => Math.random() - .5); prise = []; essais = []; vu = false; };
    neuf(); const mots = el('p', 'effet'), table = el('div', 'defile'), rang = el('div'); mots.setAttribute('role', 'status'); rang.style.cssText = 'display:flex;flex-wrap:wrap;gap:10px;margin:0 0 14px';
    const V = curseurs(root, [['m', ['Tortues que tu marques :', 'Turtles you mark:'], 5, 35, 1, 15], ['n', ['Tortues que tu captures ensuite :', 'Turtles you capture next:'], 5, 35, 1, 15]], () => { prise = []; d.peindre(); });
    const marques = () => new Set(L.slice(0, V.m));
    const capture = () => { const M = marques(); prise = [...L].sort(() => Math.random() - .5).slice(0, V.n); const r = prise.filter(i => M.has(i)).length; essais.push({ M: V.m, n: V.n, m: r, e: r ? Math.round(V.m * V.n / r) : null }); d.peindre(); montre(); };
    const montre = () => {
      const q = essais.filter(e => e.e), moy = q.length ? Math.round(q.reduce((s, e) => s + e.e, 0) / q.length) : 0, x = essais[essais.length - 1];
      mots.innerHTML = vu ? bi(`Il y a ${N} tortues dans l’étang.${moy ? ` La moyenne de tes estimations est ${moy}.` : ''}`, `There are ${N} turtles in the pond.${moy ? ` The average of your estimates is ${moy}.` : ''}`) : !x ? bi('Fais une première capture.', 'Make a first capture.') : x.e ? bi(`${x.m} tortues marquées sur ${x.n}. N = ${x.M} × ${x.n} ÷ ${x.m} ≈ ${x.e}. Recommence plusieurs fois : la moyenne est plus fiable qu’un seul essai.`, `${x.m} marked turtles out of ${x.n}. N = ${x.M} × ${x.n} ÷ ${x.m} ≈ ${x.e}. Do it several times: the average is more reliable than a single try.`) : bi('Aucune tortue marquée : impossible de calculer. Marque ou capture plus de tortues.', 'No marked turtle: no way to calculate. Mark or capture more turtles.');
      table.innerHTML = essais.length ? `<table><thead><tr><th>${bi('Essai', 'Try')}</th><th>M</th><th>n</th><th>m</th><th>${bi('N estimé', 'Estimated N')}</th></tr></thead><tbody>${essais.slice(-6).map((e, i) => `<tr><td>${Math.max(0, essais.length - 6) + i + 1}</td><td>${e.M}</td><td>${e.n}</td><td>${e.m}</td><td>${e.e ?? bi('impossible', 'impossible')}</td></tr>`).join('')}</tbody></table>` : '';
    };
    d = tableau(root, d => {
      const v = d.v, rx = v ? 5.2 : 9.3, ry = v ? 4.2 : 3.8, M = marques(), S = new Set(prise); terre('herbe', 0, .15, rx, ry, { eau: [0, -.05, rx * .88, ry * .84] });
      const P = places(90, rx * .8, ry * .74, 77); L.map((i, k) => [i, P[k]]).sort((a, b) => b[1].y - a[1].y).forEach(([i, p]) => { const w = v ? .82 : 1.05, pris = S.has(i), al = !prise.length || pris ? 1 : .3; bete(TO[i % 3], p.x, p.y, w, { al, flip: i % 2 > 0, ombre: .4, saut: 0 });
        if (M.has(i)) { const g = D.g; g.save(); g.globalAlpha = al; g.beginPath(); g.ellipse(D.X(p.x), D.Y(p.y + w * .34), w * .15 * D.u, w * .1 * D.u, 0, 0, 7); g.fillStyle = '#e4501b'; g.fill(); g.lineWidth = 1.4; g.strokeStyle = '#fff'; g.stroke(); g.restore(); } });
    });
    rang.append(bouton('revoir', bi('Capturer', 'Capture'), capture), bouton('revoir clair', bi('Compter toutes les tortues', 'Count every turtle'), () => { vu = true; montre(); }), bouton('revoir clair', bi('Changer d’étang', 'New pond'), () => { neuf(); d.peindre(); montre(); })); rang.style.marginTop = '14px';
    root.append(rang, mots, table); montre();
  }
};
