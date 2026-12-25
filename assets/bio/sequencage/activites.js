/* The curve of a sequencing machine, to read letter by letter */
const ACTIVITES = {
  lire(r) {
    const c = $('canvas', r), g = $('.choixs', r), dit = $('.effet', r), N = 10; let S = '', lu = '', faux = 0;
    const tire = () => { S = ''; while (S.length < N) { const l = 'ATGC'[Math.floor(Math.random() * 4)]; if (S.slice(-2) !== l + l) S += l; } lu = ''; faux = 0; };
    const d = toile(c, 20, 7.2, d => { const w = 18.4, x = -w / 2, u = w / N; d.chromato(S, x, -1.6, w, 4.3, 1, 99, { lettres: 0 }); const i = lu.length; if (i < N) { d.cadreDe(x + (i + .5) * u, -.1, u * .94, 6.2, 1, GOLD); } [...S].forEach((l, j) => { d.plaque(x + (j + .5) * u, -2.45, u * .66, 1.15, j < i ? clair(COULEUR[l], .75) : '#fff', 1, .12); if (j < i) d.big(l, x + (j + .5) * u, -2.45, .84, 1, { w: 800, c: sombre(COULEUR[l], .15) }); }); });
    const dire = m => dit.innerHTML = m || (lu.length === N ? bi(`La copie est 5′-${S}-3′. Le brin lu est donc 3′-${complement(S)}-5′.`, `The copy is 5′-${S}-3′. So the strand that was read is 3′-${complement(S)}-5′.`) + (faux ? '' : bi(' Aucune erreur!', ' No mistakes!')) : bi('Quelle est la lettre du pic encadré? Vert : A. Rouge : T. Jaune : G. Bleu : C.', 'Which letter is the framed peak? Green: A. Red: T. Yellow: G. Blue: C.'));
    [...'ATGC'].forEach(l => { const b = bouton('', l, () => { if (lu.length >= N) return; if (S[lu.length] === l) { lu += l; dire(); } else { faux++; dire(bi(`Ce pic n’est pas celui du ${l}. Regarde sa couleur.`, `This peak is not that of ${l}. Look at its colour.`)); } d.peindre(); }); b.style.minWidth = '54px'; b.style.boxShadow = 'inset 0 -5px 0 ' + COULEUR[l]; g.append(b); });
    g.append(bouton('', bi('Un autre ADN', 'Another DNA'), () => { tire(); dire(); d.peindre(); })); tire(); dire(); quandLangue(d.peindre);
  }
};
