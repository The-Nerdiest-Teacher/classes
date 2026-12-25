/* A small gene to mutate: each base is a button, the protein below follows */
const ACTIVITES = {
  mutateur(r) {
    const G0 = 'ATGGAGTATTGCCTGAAAGGTTAA', boite = $('.gene', r), g = $('.choixs', r), dit = $('.effet', r), defi = $('.defi', r); let s = G0, ici = 7; const lus = q => { const o = []; for (let i = 0; i + 3 <= q.length; i += 3) { const a = acide(q.slice(i, i + 3)); o.push(a); if (a === '') break; } return o; }, P0 = lus(G0).join();
    const VISES = { silencieuse: ['silencieuse', 'silent'], faux: ['faux-sens', 'missense'], non: ['non-sens', 'nonsense'], dephasage: ['par déphasage', 'frameshift'] }, faits = new Set;
    const juge = () => {
      if (s === G0) return ['', bi('C’est le gène normal. Choisis une base et change-la.', 'This is the normal gene. Pick a base and change it.')]; const p = lus(s), n = s.length - G0.length, diff = [...s].filter((l, i) => l !== G0[i]).length;
      if (s.slice(0, 3) !== 'ATG') return ['depart', bi('Le codon de départ ATG a changé : le ribosome ne commence plus ici, et la protéine n’est pas fabriquée.', 'The start codon ATG has changed: the ribosome no longer starts here, and the protein is not made.')];
      if (n % 3) return ['dephasage', bi('C’est un déphasage : à partir de là, la lecture est décalée et presque tous les codons changent.', 'This is a frameshift: from there on, the reading is shifted and almost every codon changes.')];
      if (n) return ['trois', bi('Le nombre de bases a changé de trois : la lecture n’est plus décalée à la fin du gène.', 'The number of bases changed by three: the reading is no longer shifted at the end of the gene.')];
      if (p.join() === P0) return [diff === 1 ? 'silencieuse' : '', bi('Mutation silencieuse : la protéine est la même.', 'Silent mutation: the protein is the same.')];
      if (p.length < 8 && p[p.length - 1] === '') return [diff === 1 ? 'non' : '', bi(`Mutation non-sens : la protéine s’arrête après ${p.length - 1} acide${p.length > 2 ? 's' : ''} aminé${p.length > 2 ? 's' : ''} au lieu de 7.`, `Nonsense mutation: the protein stops after ${p.length - 1} amino acid${p.length > 2 ? 's' : ''} instead of 7.`)];
      if (p[p.length - 1] !== '') return ['arret', bi('Le codon d’arrêt a disparu : le ribosome continue trop loin.', 'The stop codon is gone: the ribosome keeps going too far.')];
      return [diff === 1 ? 'faux' : '', bi('Mutation faux-sens : au moins un acide aminé a changé.', 'Missense mutation: at least one amino acid has changed.')];
    };
    const montre = () => {
      const p = lus(s), depart = s.slice(0, 3) === 'ATG'; boite.innerHTML = '';
      for (let i = 0; i < s.length; i += 3) { const c = el('div', 'codon'); for (let k = i; k < Math.min(i + 3, s.length); k++) { const b = bouton('', s[k], () => { ici = k; montre(); const q = boite.querySelectorAll('button')[k]; q && q.focus(); }); b.style.background = BASES[s[k]]; b.setAttribute('aria-pressed', k === ici); b.setAttribute('aria-label', `${s[k]}, ${k + 1}`); c.append(b); }
        const a = i / 3 < p.length && depart ? p[i / 3] : null, e = el('span', a === null || a === undefined ? 'vide' : a ? '' : 'arret', a === '' ? bi('ARRÊT', 'STOP') : a || ''); if (a) e.style.background = COULEUR_AA[a]; c.append(e); boite.append(c); }
      const [t, m] = juge(); dit.innerHTML = m; if (VISES[t]) faits.add(t); const reste = Object.keys(VISES).filter(k => !faits.has(k)), nom = (k, j) => VISES[k][j]; defi.innerHTML = reste.length ? bi('Essaie de faire une mutation ' + reste.map(k => nom(k, 0)).join(', puis une ') + '.', 'Try to make a ' + reste.map(k => nom(k, 1)).join(', then a ') + ' mutation.') : bi('Tu as fait les quatre types de mutations ponctuelles.', 'You have made all four types of point mutations.');
    };
    for (const l of 'ATGC') g.append(bouton('', bi('Mettre ' + l, 'Put ' + l), () => { s = s.slice(0, ici) + l + s.slice(ici + 1); montre(); }));
    g.append(bouton('', bi('Enlever', 'Remove'), () => { if (s.length < 7) return; s = s.slice(0, ici) + s.slice(ici + 1); ici = Math.min(ici, s.length - 1); montre(); }), bouton('', bi('Ajouter un A après', 'Add an A after'), () => { if (s.length > 29) return; s = s.slice(0, ici + 1) + 'A' + s.slice(ici + 1); montre(); }), bouton('', bi('Gène normal', 'Normal gene'), () => { s = G0; ici = 7; montre(); })); montre();
  }
};
