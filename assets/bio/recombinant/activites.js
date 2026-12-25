/* A strand of DNA to cut: choose the enzyme, then the right place between two bases */
const ACTIVITES = {
  ciseaux(r) {
    const E = [['EcoRI', 'GAATTC', 1], ['BamHI', 'GGATCC', 1], ['HindIII', 'AAGCTT', 1], ['SmaI', 'CCCGGG', 3]], SQ = 'ATGGATCCTTACCCGGGATAAGCTTCAGAATTCGTA'; let e = 0; const faits = new Set;
    const g = $('.choixs', r), ru = $('.ruban', r), dit = $('.effet', r); ru.classList.add('brin-a-couper');
    const lettres = [...SQ].map((l, i) => { const s = el('span', 'base', l); s.style.background = BASES[l]; return s; }), fentes = lettres.slice(1).map((q, i) => bouton('fente', '', () => coupe(i + 1)));
    lettres.forEach((s, i) => { ru.append(s); if (i < fentes.length) ru.append(fentes[i]); });
    const nomme = () => fentes.forEach((b, i) => b.setAttribute('aria-label', LG === 'en' ? `cut between ${SQ[i]} and ${SQ[i + 1]}, place ${i + 1}` : `couper entre ${SQ[i]} et ${SQ[i + 1]}, place ${i + 1}`));
    const B = E.map(([n, s], i) => { const b = bouton('', n, () => { e = i; peint_(); dit.innerHTML = bi(`${n} cherche ${s} et coupe ${s.slice(0, E[i][2])} | ${s.slice(E[i][2])}.`, `${n} looks for ${s} and cuts ${s.slice(0, E[i][2])} | ${s.slice(E[i][2])}.`); }); g.append(b); return b; });
    const peint_ = () => { B.forEach((b, i) => b.setAttribute('aria-pressed', i === e)); fentes.forEach((b, i) => b.classList.toggle('coupee', [...faits].some(k => SQ.indexOf(E[k][1]) + E[k][2] === i + 1))); };
    const coupe = i => { const [n, s, k] = E[e], d = SQ.indexOf(s), bon = d + k; if (i === bon) { faits.add(e); peint_(); const c = k === 1; dit.innerHTML = (c ? bi(`Oui! ${n} laisse des bouts collants : ${s.slice(1, 5)}.`, `Yes! ${n} leaves sticky ends: ${s.slice(1, 5)}.`) : bi(`Oui! ${n} coupe au milieu, sur les deux brins : les bouts sont francs.`, `Yes! ${n} cuts in the middle, on both strands: the ends are blunt.`)) + (faits.size === E.length ? bi(' Les quatre enzymes ont donné cinq morceaux.', ' The four enzymes gave five pieces.') : ''); }
      else if (i > d && i < d + s.length) dit.innerHTML = bi(`C’est la bonne suite, ${s}, mais ${n} coupe entre ${s[k - 1]} et ${s[k]}.`, `This is the right sequence, ${s}, but ${n} cuts between ${s[k - 1]} and ${s[k]}.`); else dit.innerHTML = bi(`${n} ne coupe pas ici. Cherche ${s}.`, `${n} does not cut here. Look for ${s}.`); };
    B[0].click(); nomme(); quandLangue(nomme);
  }
};
