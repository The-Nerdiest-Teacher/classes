const ACTIVITES = {
  /* metal atoms give, non-metal molecules take: add particles until nothing is left over */
  compte(root) {
    root.innerHTML = ''; const _ = (fr, en) => LG === 'en' ? en : fr, c = el('canvas'), z = el('div', 'choisir'), dit = el('p', 'effet'); dit.setAttribute('role', 'status'); c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Simulation');
    /* metal: symbol, charge, colour, names. Non-metal: atom, molecule, electrons for one molecule, ion, colour, names, atoms in a molecule */
    const ME = [['Na', 1, '#8a4fe0', ['sodium', 'sodium'], 'Na⁺'], ['Mg', 2, '#7f9e6a', ['magnésium', 'magnesium'], 'Mg²⁺'], ['Al', 3, '#a9b3c6', ['aluminium', 'aluminium'], 'Al³⁺']], NO = [['Cl', 'Cl₂', 2, 'Cl⁻', '#1fa855', ['chlore', 'chlorine'], 1], ['O', 'O₂', 4, 'O²⁻', '#e0241c', ['oxygène', 'oxygen'], 2], ['N', 'N₂', 6, 'N³⁻', '#3f62e8', ['azote', 'nitrogen'], 3]];
    const PR = { 'Na-Cl': 'NaCl', 'Na-O': 'Na₂O', 'Na-N': 'Na₃N', 'Mg-Cl': 'MgCl₂', 'Mg-O': 'MgO', 'Mg-N': 'Mg₃N₂', 'Al-Cl': 'AlCl₃', 'Al-O': 'Al₂O₃', 'Al-N': 'AlN' }, QP = { NaCl: [1, 1], 'Na₂O': [2, 1], 'Na₃N': [3, 1], 'MgCl₂': [1, 2], MgO: [1, 1], 'Mg₃N₂': [3, 2], 'AlCl₃': [1, 3], 'Al₂O₃': [2, 3], AlN: [1, 1] };
    let a = 1, b = 1; const titre = (fr, en) => z.append(el('p', 'nom_choix', bi(fr, en))); titre('Métal', 'Metal'); const M = Ch.choix(z, ME.map(q => q[3]), 0, () => neuf()); titre('Non-métal', 'Non-metal'); const N = Ch.choix(z, NO.map(q => q[5]), 0, () => neuf());
    const r1 = el('div', 'rang'), plus = (nom, f) => bouton('', deux(nom), () => { f(); d.peindre(); bilan(); }); r1.append(plus(['− un atome de métal', '− one metal atom'], () => { a = Math.max(1, a - 1); }), plus(['+ un atome de métal', '+ one metal atom'], () => { a = Math.min(12, a + 1); }), plus(['− une molécule', '− one molecule'], () => { b = Math.max(1, b - 1); }), plus(['+ une molécule', '+ one molecule'], () => { b = Math.min(3, b + 1); })); root.append(z, c, r1, dit);
    const d = Ch.anime(c, 18, 8, (d, t) => {
      const v = d.v, m = ME[M.v], n = NO[N.v], G = a * m[1], P = b * n[2], ok = G === P, col = v ? 6 : 4, x0 = v ? -4.4 : -8.1, y0 = v ? 4.0 : 2.7, r = v ? .50 : .60, px = v ? 1.76 : 1.7;
      d.big(_(`${G} électron${G > 1 ? 's' : ''} donné${G > 1 ? 's' : ''}`, `${G} electron${G > 1 ? 's' : ''} given`), v ? -2.6 : -5.6, v ? 5.0 : 3.6, .46, 1, { w: 650 }); d.big(_(`${P} places à remplir`, `${P} places to fill`), v ? 2.7 : 5.2, v ? 5.0 : 3.6, .46, 1, { w: 650 });
      const A = i => [x0 + (i % col) * px, y0 - Math.floor(i / col) * (v ? 1.45 : 1.75)], B = i => v ? [(i - (b - 1) / 2) * 3.65, -2.6] : [5.0, 2.0 - i * 2.35 + (b === 1 ? -1.6 : 0)], e = [], f = [];
      for (let i = 0; i < a; i++) { const [x, y] = A(i); d.ball(m[2], x, y, r, 1, ok ? m[4] : m[0], { ts: .8 }); for (let k = 0; k < m[1]; k++) e.push([x + r * .95, y + (k - (m[1] - 1) / 2) * .42]); }
      for (let i = 0; i < b; i++) { const [x, y] = B(i); for (const s of [-1, 1]) d.ball(n[4], x + s * r * (ok ? 1.5 : 1.0) * 1.05, y, r * 1.05, 1, ok ? n[3] : n[0], { ts: .74 }); for (let k = 0; k < n[2]; k++) { const h = n[2] / 2, q = k % h, s = k < h ? 1 : -1; f.push([x + s * (r * (ok ? 1.575 : 1.05) + r * 1.05 + .30), y + (q - (h - 1) / 2) * .46]); } }
      f.forEach(([x, y], i) => { if (i >= G) d.place(x, y, .19, 1, t); }); e.forEach((p, i) => { if (i < P) { const k = seg(t - debut, .15 + i * .06, .95 + i * .06), q = d.surCourbe(p, f[i], .16, k); El.e(q[0], q[1], 1, 1.05); } else El.e(p[0] + .06 * Math.sin(t * 9 + i), p[1], 1, 1.25); });
      if (ok) { const p = PR[m[0] + '-' + n[0]]; d.pill(p, v ? 0 : 0, v ? -4.9 : -3.3, { size: .7, bg: El.VERT }); }
    }, [11, 11.4]);
    let debut = 0; function neuf() { a = 1; b = 1; bilan(); d.peindre(); }
    function bilan() { const m = ME[M.v], n = NO[N.v], G = a * m[1], P = b * n[2]; if (G === P) { const p = PR[m[0] + '-' + n[0]], q = a / QP[p][0], f = k => k === 1 ? '' : k + ' '; dit.innerHTML = bi('Tous les électrons donnés sont reçus. ', 'All the electrons given are received. ') + '<b>' + signe(`${f(a)}${m[0]} + ${f(b)}${n[1]} → ${f(q)}${p}`) + '</b>'; } else dit.innerHTML = G < P ? bi(`Il manque ${P - G} électron${P - G > 1 ? 's' : ''}. Ajoute du métal.`, `${P - G} more electron${P - G > 1 ? 's are' : ' is'} needed. Add some metal.`) : bi(`Il reste ${G - P} électron${G - P > 1 ? 's' : ''} sans place. Ajoute une molécule ou enlève du métal.`, `${G - P} electron${G - P > 1 ? 's have' : ' has'} no place. Add a molecule or remove some metal.`); }
    bilan();
  }
};
