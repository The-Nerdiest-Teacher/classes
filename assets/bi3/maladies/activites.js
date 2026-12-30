/* the genetic code, in the order T C A G for each of the three letters */
const MACODE = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG', MANOM = { F: 'Phe', L: 'Leu', S: 'Ser', Y: 'Tyr', C: 'Cys', W: 'Trp', P: 'Pro', H: 'His', Q: 'Gln', R: 'Arg', I: 'Ile', M: 'Met', T: 'Thr', N: 'Asn', K: 'Lys', V: 'Val', A: 'Ala', D: 'Asp', E: 'Glu', G: 'Gly', '*': '' };
const MAaa = m => MACODE[[...m].reduce((a, l) => a * 4 + 'TCAG'.indexOf(l), 0)];
const ACTIVITES = {
  /* ---- 1. the real beginning of the hemoglobin gene: replace, remove or add a letter ---- */
  lettre(r) {
    const DEBUT = 'ATGGTGCATCTGACTCCTGAGGAGAAGTCTGCCGTTACTGCCCTGTGG', N = 36, M = N / 3, HAB = Array.from({ length: M }, (_, j) => MAaa(DEBUT.slice(3 * j, 3 * j + 3))), nom = a => MANOM[a];
    const plan = v => v ? { x: 0, y: 4.95, p: .84, n: 12, h: 4.1, m: M } : { x: 0, y: 2.95, p: .95, n: 18, h: 4.15, m: M };
    /* what is read: words, amino acids, where it stops. A word whose three letters still stand together as in the usual text is compared with that word, any other one with the word usually at that place */
    const usuel = (E, j) => { const o = [0, 1, 2].map(k => (E.L[3 * j + k] || {}).o); return o[0] != null && o[0] % 3 === 0 && o[1] === o[0] + 1 && o[2] === o[0] + 2 ? MAaa(DEBUT.slice(o[0], o[0] + 3)) : HAB[j]; };
    const lit = E => { const s = E.L.slice(0, N).map(q => q.l).join(''), mots = Array.from({ length: M }, (_, j) => s.slice(3 * j, 3 * j + 3)), aa = mots.map(MAaa), depart = mots[0] === 'ATG', stop = aa.indexOf('*'), n = !depart ? 0 : stop < 0 ? M : stop, sub = E.L.filter((q, i) => q.o != null && q.l !== DEBUT[q.o]).length, chg = aa.map((a, j) => a !== usuel(E, j)), dif = chg.slice(0, n).filter(q => q).length; return { mots, aa, chg, depart, stop, n, sub, dif, de: (E.plus - E.moins) / 3, bouge: E.plus + E.moins, dec: ((E.plus - E.moins) % 3 + 3) % 3 }; };
    const DEFIS = [[['Fais apparaître l’allèle de la drépanocytose.', 'Make the sickle cell allele appear.'], (E, R) => R.bouge === 0 && R.sub === 1 && R.mots[6] === 'GTG'], [['Remplace une lettre sans changer la chaîne.', 'Replace a letter without changing the chain.'], (E, R) => R.bouge === 0 && R.sub === 1 && R.n === M && R.dif === 0], [['Arrête la chaîne trop tôt en remplaçant une seule lettre.', 'Stop the chain too early by replacing only one letter.'], (E, R) => R.bouge === 0 && R.sub === 1 && R.depart && R.stop > 0], [['Décale la lecture de toute la suite.', 'Shift the reading of everything that follows.'], (E, R) => R.dec !== 0 && R.depart], [['Enlève un acide aminé sans changer les autres.', 'Remove one amino acid without changing the others.'], (E, R) => R.de === -1 && R.depart && R.dif === 0 && R.stop < 0]], fait = [0, 0, 0, 0, 0]; let liste;
    const montre = () => { if (liste) $$('li', liste).forEach((e, i) => { e.className = fait[i] ? 'fait' : ''; $('i', e).textContent = fait[i] ? '✓' : ''; }); };
    Bio.simu(r, {
      nom: ['Les 36 premières lettres du gène de l’hémoglobine et les acides aminés qu’elles donnent', 'The first 36 letters of the hemoglobin gene and the amino acids they give'], taille: [20, 8.9], tel: [11.4, 12.6],
      choix: [{ id: 'm', nom: ['Toucher une lettre pour', 'Touch a letter to'], options: [['la remplacer', 'replace it'], ['l’enlever', 'remove it'], ['en ajouter une', 'add one']], v: 0 }],
      etat: () => ({ L: [...DEBUT].map((l, o) => ({ l, o })), plus: 0, moins: 0, der: -1, x: 1 }), recommencer: true, pas(dt, V, E) { E.x = Math.min(1, E.x + dt * 2.2); },
      clic(x, y, V, E) {
        const o = plan(D.v); let k = -1, d = 1e9; for (let i = 0; i < N; i++) { const [a, b] = MApos(i, o), q = Math.hypot(x - a, (y - b) * .7); if (q < d) { d = q; k = i; } } if (d > o.p * .85) return;
        const q = E.L[k]; E.x = 0; E.der = k;
        if (V.m === 0) q.l = 'ACGT'[('ACGT'.indexOf(q.l) + 1) % 4]; else if (V.m === 1) { E.L.splice(k, 1); if (q.o == null) E.plus--; else E.moins++; } else { E.L.splice(k, 0, { l: 'A', o: null }); E.plus++; }
      },
      essais: [{ nom: 'start' }, { nom: 'sickle cell', clic: [[-7.13, -1.2], [-7.13, -1.2], [-7.13, -1.2]], avance: 1 }, { nom: 'remove a letter', regle: { m: 1 }, clic: [[-3.4, 2.95]], avance: 1 }],
      dit(V, E) {
        const R = lit(E); DEFIS.forEach(([, f], i) => { if (f(E, R)) fait[i] = 1; }); montre();
        const l = (a, b) => [a, b], c = 'une seule lettre'; if (!R.bouge && !R.sub) return l('C’est le texte habituel. Chaque mot de trois lettres donne un acide aminé. Touche une lettre.', 'This is the usual text. Each word of three letters gives one amino acid. Touch a letter.');
        if (!R.depart) return l('Le premier mot n’est plus ATG. C’est lui qui lance la lecture : sans lui, la protéine n’est pas faite.', 'The first word is no longer ATG. That word starts the reading: without it, the protein is not made.');
        if (R.stop > 0) return l(`${R.mots[R.stop]} est un mot d’arrêt. La chaîne s’arrête après <b>${R.n} acide${R.n > 1 ? 's' : ''} aminé${R.n > 1 ? 's' : ''}</b>, au lieu de 147.`, `${R.mots[R.stop]} is a stop word. The chain ends after <b>${R.n} amino acid${R.n > 1 ? 's' : ''}</b>, instead of 147.`);
        if (R.dec) return l(`La lecture est décalée. <b>${R.dif} acides aminés sur 12</b> ont changé, et toute la suite changera aussi.`, `The reading is shifted. <b>${R.dif} amino acids out of 12</b> have changed, and everything that follows will change too.`);
        if (R.bouge) { const n = Math.abs(R.de), k = Math.max(0, R.dif - Math.max(0, R.de)), o = R.de ? 1 : 0, fr = R.de < 0 ? `Il y a ${3 * n} lettres de moins : la chaîne perd <b>${n} acide${n > 1 ? 's' : ''} aminé${n > 1 ? 's' : ''}</b>` : R.de > 0 ? `Il y a ${3 * n} lettres de plus : la chaîne gagne <b>${n} acide${n > 1 ? 's' : ''} aminé${n > 1 ? 's' : ''}</b>` : 'Il y a autant de lettres qu’avant', an = R.de < 0 ? `There are ${3 * n} fewer letters: the chain loses <b>${n} amino acid${n > 1 ? 's' : ''}</b>` : R.de > 0 ? `There are ${3 * n} more letters: the chain gains <b>${n} amino acid${n > 1 ? 's' : ''}</b>` : 'There are as many letters as before'; return l(`${fr}, et la suite se lit de nouveau bien.${k ? ` ${k}${o ? ` autre${k > 1 ? 's' : ''}` : ''} acide${k > 1 ? 's' : ''} aminé${k > 1 ? 's' : ''} ${k > 1 ? 'ont' : 'a'} changé.` : ''}`, `${an}, and what follows reads well again.${k ? ` ${k}${o ? ' other' : ''} amino acid${k > 1 ? 's' : ''} ${k > 1 ? 'have' : 'has'} changed.` : ''}`); }
        const j = R.aa.findIndex((a, i) => a !== HAB[i]), w = R.mots.findIndex((m, i) => m !== DEBUT.slice(3 * i, 3 * i + 3));
        if (R.dif === 0) return l(`${DEBUT.slice(3 * w, 3 * w + 3)} est devenu ${R.mots[w]}, mais les deux donnent <b>${nom(R.aa[w])}</b>. La chaîne ne change pas.`, `${DEBUT.slice(3 * w, 3 * w + 3)} has become ${R.mots[w]}, but both give <b>${nom(R.aa[w])}</b>. The chain does not change.`);
        if (R.sub === 1 && R.mots[6] === 'GTG') return l('GAG est devenu GTG, et <b>Glu est devenu Val</b> : c’est l’allèle de la drépanocytose.', 'GAG has become GTG, and <b>Glu has become Val</b>: this is the sickle cell allele.');
        if (R.dif === 1) return l(`${DEBUT.slice(3 * j, 3 * j + 3)} est devenu ${R.mots[j]}. <b>Un seul acide aminé change</b> : ${nom(HAB[j])} devient ${nom(R.aa[j])}.`, `${DEBUT.slice(3 * j, 3 * j + 3)} has become ${R.mots[j]}. <b>Only one amino acid changes</b>: ${nom(HAB[j])} becomes ${nom(R.aa[j])}.`);
        return l(`Tu as changé plusieurs lettres : <b>${R.dif} acides aminés</b> sont différents.`, `You have changed several letters: <b>${R.dif} amino acids</b> are different.`);
      },
      dessin(t, V, E) {
        const v = D.v, o = plan(v), R = lit(E), fin = R.stop < 0 ? M : R.stop, x = E.x == null ? 1 : E.x; D.plaque(0, 0, v ? 11.3 : 19.9, v ? 12.5 : 8.8, '#f4f5fd', 1, .3);
        MAtexte(E.L.slice(0, N).map((q, i) => ({ l: q.l, i, vif: q.o == null || q.l !== DEBUT[q.o] ? 1 : 0, dy: i === E.der ? Math.sin(Math.PI * x) * .28 : 0 })), { ...o, faux: j => R.depart && (j < R.n || j === R.stop) && R.chg[j] ? 1 : 0, al: 1, plat: j => 1 });
        const P = j => { const a = MApos(j * 3 + 1, o); return [a[0], a[1] - (v ? 1.55 : 1.62)]; }, ro = v ? .60 : .68; if (!R.depart) { D.big(Bio._('pas de protéine', 'no protein'), 0, v ? P(0)[1] : P(0)[1], .52, 1, { c: MAOT, w: 750, note: false }); return; }
        for (let j = 1; j < fin; j++) if (j % (o.n / 3)) D.ligne([P(j - 1), P(j)], '#6f6a94', .17, 1); for (let j = 0; j < fin; j++) MAperle(nom(R.aa[j]), ...P(j), ro, 1, { c: R.chg[j] ? MAO : MAG });
        if (R.stop > 0) { const [a, b] = P(R.stop); D.hexagone(a, b, ro * 1.08, '#c4202e', 1, '', 8, Math.PI / 8); D.big('STOP', a, b, ro * .50, 1, { c: '#fff', w: 850, note: false }); } else { const [a, b] = P(M - 1); D.big('…', a + ro + .28, b, .6, 1, { note: false, w: 800 }); }
      }
    });
    liste = el('ul', 'defis_'); DEFIS.forEach(([m]) => liste.append(el('li', '', `<i></i><span>${deux(m)}</span>`))); r.append(liste); montre();
  },
  /* ---- 2. how many channels does it take? ---- */
  canal(r) {
    const vit = p => p / (p + 8) * 1.08, MM = 100;      // share of the usual speed of the mucus, p in %
    Bio.simu(r, {
      nom: ['La paroi d’une bronche, ses canaux, son mucus et la vitesse de ce mucus', 'The wall of an airway, its channels, its mucus and the speed of this mucus'], taille: [20, 9.4], tel: [11.4, 15.4],
      reglages: [{ id: 'p', nom: ['Canaux qui fonctionnent', 'Working channels'], min: 0, max: 100, pas: 1, v: 0, lu: p => [`${p} %`, `${p}%`] }],
      boutons: [{ nom: ['Deux allèles changés', 'Two changed alleles'], fait() { S.regle('p', 0); } }, { nom: ['Un seul allèle changé', 'Only one changed allele'], fait() { S.regle('p', 50); } }, { nom: ['Aucun allèle changé', 'No changed allele'], fait() { S.regle('p', 100); } }],
      etat: () => ({ av: 0, k: null }), pas(dt, V, E) { const u = Math.min(1, vit(V.p)); if (E.k == null) E.k = 1 - u; E.k += (1 - u - E.k) * Math.min(1, dt * 2.2); E.av += dt * 1.9 * (1 - E.k); },
      essais: [{ nom: '0 %', avance: 2 }, { nom: '10 %', regle: { p: 10 }, avance: 3 }, { nom: '50 %', regle: { p: 50 }, avance: 3 }, { nom: '100 %', regle: { p: 100 }, avance: 3 }],
      dit(V, E) {
        const p = V.p, u = Math.round(Math.min(1, vit(p)) * 100), a = p === 0 ? ['Aucun chlorure ne sort, et l’eau ne suit pas. Le mucus épais ne bouge pas : c’est la <b>fibrose kystique</b>.', 'No chloride goes out, and water does not follow. The thick mucus does not move: this is <b>cystic fibrosis</b>.'] : p < 15 ? [`Un peu de chlorure sort et un peu d’eau suit. Le mucus avance déjà à <b>${u} %</b> de sa vitesse habituelle.`, `A little chloride goes out and a little water follows. The mucus already moves at <b>${u}%</b> of its usual speed.`] : p < 45 ? [`Le mucus devient plus fluide. Il avance à <b>${u} %</b> de sa vitesse habituelle.`, `The mucus becomes thinner. It moves at <b>${u}%</b> of its usual speed.`] : p <= 60 ? [`Avec la moitié des canaux, le mucus avance presque aussi vite que d’habitude (<b>${u} %</b>). Une personne qui porte un seul allèle changé va donc bien.`, `With half the channels, the mucus moves almost as fast as usual (<b>${u}%</b>). So a person who carries only one changed allele is healthy.`] : [`Le mucus est fluide et avance bien : <b>${u} %</b> de sa vitesse habituelle.`, `The mucus is thin and moves well: <b>${u}%</b> of its usual speed.`]; return a;
      },
      dessin(t, V, E) {
        const v = D.v, _ = Bio._, k = E.k == null ? 1 : E.k, W = v ? 5.65 : 9.95, H = v ? 15.3 : 9.3, g = D.g, n = Math.round(V.p / 100 * (v ? 5 : 10)), nn = v ? 5 : 10; D.plaque(0, 0, 2 * W, H, '#eaf4fd', 1, .3); g.save(); D.rr(D.X(-W), D.Y(H / 2), 2 * W * D.u, H * D.u, .3 * D.u); g.clip();
        const yb = v ? -4.6 : -2.55; MAbronche(W + .4, yb, k, t, E.av, 1, { h: v ? 3.2 : 2.2, haut: v ? 2.5 : 2.1, pous: v ? 9 : 14 });
        /* the membrane of one cell, seen closely */
        const ym = v ? 3.1 : 2.55, z = v ? .62 : .60, x0 = v ? -W : -W, x1 = v ? W : 4.7, pas = (x1 - x0) / nn, X = i => x0 + (i + .5) * pas; D.plaque((x0 + x1) / 2, ym, x1 - x0, v ? 4.4 : 3.3, '#ffffff', 1, .01); D.plaque((x0 + x1) / 2, ym - (v ? 1.35 : 1.05), x1 - x0, v ? 1.7 : 1.2, '#fdeee6', 1, .01); D.plaque((x0 + x1) / 2, ym + (v ? 1.35 : 1.05), x1 - x0, v ? 1.7 : 1.2, '#e2f1fd', 1, .01);
        const O = [2, 7, 4, 9, 0, 5, 3, 8, 1, 6].filter(i => i < nn), ouv = i => O.indexOf(i) < n; D.membrane(x0, x1, ym, { z, trous: Array.from({ length: nn }, (_, i) => ouv(i) ? [X(i) - .46, X(i) + .46] : [99, 99]).filter(q => q[0] < 90), t });
        for (let i = 0; i < nn; i++) if (ouv(i)) { MAcanal(X(i), ym, .52, 1, 1, 1); for (let q = 0; q < 3; q++) { const u = (t * .45 + q / 3 + i * .17) % 1, y = L(ym - (v ? 1.9 : 1.45), ym + (v ? 1.9 : 1.45), u); MAclo(X(i) + (Math.abs(y - ym) > .8 ? .25 * Math.sin(i + q * 2) * (Math.abs(y - ym) - .8) : 0), y, .15, Math.min(1, 8 * u, 8 * (1 - u))); } for (const s of [-1, 1]) { const u = (t * .33 + i * .31 + (s > 0 ? .5 : 0)) % 1; MAgout(X(i) + s * pas * .36, L(ym - (v ? 1.8 : 1.4), ym + (v ? 1.8 : 1.4), u), .15, Math.min(1, 6 * u, 6 * (1 - u))); } }
        if (!n) for (let i = 0; i < 5; i++) MAclo(L(x0 + (v ? 4.5 : 4.9), x1 - .6, i / 4), ym - (v ? 1.35 : 1.1) + .12 * Math.sin(t * 1.4 + i * 2), .15, 1);
        g.restore(); D.ligne([[x0, ym - (v ? 2.2 : 1.65)], [x1, ym - (v ? 2.2 : 1.65)]], '#b9c2dc', .05, 1);
        D.pill(_('dehors', 'outside'), x0 + (v ? 1.25 : 1.3), ym + (v ? 1.75 : 1.33), { al: 1, size: .40, w: 700 }); D.pill(_('dans la cellule', 'inside the cell'), x0 + (v ? 1.95 : 2.0), ym - (v ? 1.75 : 1.33), { al: 1, size: .40, w: 700 });
        /* the speed */
        const u = 1 - k; if (v) { D.plaque(0, 6.75, 10.9, 1.25, '#ffffff', 1, .25); D.big(_('vitesse du mucus', 'speed of the mucus'), -5.2, 6.75, .42, 1, { al: 'left', w: 700, note: false }); D.plaque(2.6, 6.75, 4.6, .56, '#dfe2f0', 1, .12); D.plaque(2.6 - 2.3 + 2.3 * Math.max(.02, u), 6.75, 4.6 * Math.max(.02, u), .56, u > .75 ? '#0f8a8a' : MAO, 1, .12); }
        else { D.plaque(7.3, 2.35, 4.3, 3.9, '#ffffff', 1, .25); D.big(_('vitesse|du mucus', 'speed of|the mucus'), 7.3, 3.55, .46, 1, { w: 700, note: false }); D.big(Bio.nb(Math.round(u * 100)) + _(' %', '%'), 7.3, 2.15, .86, 1, { w: 820, note: false, c: u > .75 ? '#0b7285' : MAOT }); D.plaque(7.3, 1.05, 3.5, .5, '#dfe2f0', 1, .12); D.plaque(7.3 - 1.75 + 1.75 * Math.max(.02, u), 1.05, 3.5 * Math.max(.02, u), .5, u > .75 ? '#0f8a8a' : MAO, 1, .12); }
      }
    });
    const S = r.simu;
  },
  /* ---- 3. two villages, the same allele: with malaria and without ---- */
  moustiques(r) {
    const NG = 60, d = .8, F = (q0, s) => MAgen(q0 / 100, s, d, NG), COU = ['#a5a9cf', '#f0a36f', MAO];
    const village = (nom_, q, x, y, w, h, c, mou, t) => { const v = D.v, _ = Bio._; D.plaque(x, y, w, h, '#ffffff', 1, .3); D.big(nom_, x - w / 2 + .35, y + h / 2 - .52, .46, 1, { al: 'left', w: 780, note: false, c }); const cols = 10, rows = 4, n = 40, p = (w - .8) / cols, nS = q * q, nH = 2 * q * (1 - q), a = Math.round(n * nS), b = Math.round(n * (nS + nH)), O = Array.from({ length: n }, (_, i) => i).sort((i, j) => hasard(i + 3) - hasard(j + 3)); for (let i = 0; i < n; i++) { const k = O.indexOf(i), g = k < a ? 2 : k < b ? 1 : 0; MApion(x - w / 2 + .4 + (i % cols + .5) * p, y + h / 2 - 1.42 - Math.floor(i / cols) * (h - 1.75) / rows, Math.min(p * 1.02, (h - 1.75) / rows * .92), COU[g], 1); }
      if (mou) for (let i = 0; i < 2; i++) D.pic('moustique_a', x + w / 2 - 1.1 - i * 1.4 + .15 * Math.sin(t * 2 + i * 2), y + h / 2 - .50 + .12 * Math.sin(t * 3.1 + i), 1.15, 1); };
    Bio.simu(r, {
      nom: ['Deux villages de quarante personnes et la part de l’allèle changé au fil des générations', 'Two villages of forty people and the share of the changed allele over the generations'], taille: [20, 9.8], tel: [11.4, 17.2],
      reglages: [{ id: 'q', nom: ['Part de l’allèle au départ', 'Share of the allele at the start'], min: 1, max: 30, pas: 1, v: 5, lu: p => [`${p} %`, `${p}%`] }, { id: 's', nom: ['Enfants sans cet allèle qui meurent du paludisme', 'Children without this allele who die of malaria'], min: 0, max: 30, pas: 1, v: 15, lu: p => [`${p} %`, `${p}%`] }], repart: ['q', 's'],
      boutons: [{ nom: ['Laisser passer les générations', 'Let the generations go by'], fort: 1, fait(E) { if (E.g >= NG) E.g = 0; E.go = 1; } }, { nom: ['Une génération', 'One generation'], fait(E) { E.go = 0; E.g = Math.min(NG, Math.floor(E.g) + 1); } }], recommencer: true,
      etat: () => ({ g: 0, go: 0 }), pas(dt, V, E) { if (E.go) { E.g = Math.min(NG, E.g + dt * 7); if (E.g >= NG) E.go = 0; } },
      essais: [{ nom: 'start' }, { nom: 'after 60 generations', bouton: 0, avance: 10 }, { nom: 'no danger', regle: { s: 0, q: 20 }, bouton: 0, avance: 10 }, { nom: 'half way', regle: { s: 30, q: 2 }, bouton: 0, avance: 3 }],
      dit(V, E) {
        const A = F(V.q, V.s / 100), B = F(V.q, 0), g = Math.floor(E.g), a = Bio.nb(Math.round(A[g] * 1000) / 10), b = Bio.nb(Math.round(B[g] * 1000) / 10);
        if (!g) return [`Au départ, <b>${V.q} %</b> des allèles sont changés dans les deux villages.`, `At the start, <b>${V.q}%</b> of the alleles are changed in both villages.`];
        const deb = [`Après ${g} génération${g > 1 ? 's' : ''}, l’allèle fait <b>${a} %</b> avec paludisme et <b>${b} %</b> sans paludisme.`, `After ${g} generation${g > 1 ? 's' : ''}, the allele makes up <b>${a}%</b> with malaria and <b>${b}%</b> without malaria.`]; if (g < NG) return deb;
        if (V.s === 0) return [`${deb[0]} Sans danger de paludisme, rien ne favorise cet allèle : il devient rare partout.`, `${deb[1]} With no danger of malaria, nothing favours this allele: it becomes rare everywhere.`];
        return [`${deb[0]} Avec paludisme, il se stabilise : les personnes qui ont un seul allèle changé survivent le mieux.`, `${deb[1]} With malaria, it settles: people with only one changed allele survive best.`];
      },
      dessin(t, V, E) {
        const v = D.v, _ = Bio._, A = F(V.q, V.s / 100), B = F(V.q, 0), g = E.g, i = Math.floor(g), f = g - i, en = M => L(M[i], M[Math.min(NG, i + 1)], f), qa = en(A), qb = en(B), BV = '#0b7285';
        if (v) { village(_('avec paludisme', 'with malaria'), qa, 0, 6.05, 10.9, 4.7, MAOT, V.s > 0, t); village(_('sans paludisme', 'without malaria'), qb, 0, 1.1, 10.9, 4.7, BV, 0, t); } else { village(_('avec paludisme', 'with malaria'), qa, -5.2, 2.55, 9.2, 4.55, MAOT, V.s > 0, t); village(_('sans paludisme', 'without malaria'), qb, -5.2, -2.35, 9.2, 4.55, BV, 0, t); }
        const ym = Math.max(20, 10 * Math.ceil(Math.max(V.q, ...A.map(q => q * 100)) / 10)), G = D.graphe({ ...(v ? { x: .75, y: -4.35, w: 8.7, h: 3.6 } : { x: 5.45, y: 1.0, w: 7.4, h: 5.4 }), xmin: 0, xmax: NG, ymax: ym, xs: [0, 20, 40, 60], ys: ym > 20 ? [0, 10, 20, 30].filter(q => q <= ym) : [0, 5, 10, 15, 20], fy: q => q + _(' %', '%'), size: .42, xt: _('générations', 'generations'), yt: _('part de l’allèle changé', 'share of the changed allele') });
        if (v) D.plaque(0, -4.95, 10.9, 6.9, '#ffffff', 1, .3); else D.plaque(4.75, 0, 10.1, 9.45, '#ffffff', 1, .3); G.axes(1); G.trace(A.map((q, j) => [j, q * 100]), MAO, g, 1, { w: .12 }); G.trace(B.map((q, j) => [j, q * 100]), BV, g, 1, { w: .12 }); G.point(g, qa * 100, MAO, 1, .17); G.point(g, qb * 100, BV, 1, .17);
        const K = [[COU[0], _('aucun allèle changé', 'no changed allele')], [COU[1], _('un seul', 'only one')], [COU[2], _('deux : malade', 'two: ill')]]; if (v) K.forEach(([c, m], j) => { const x = [-5.2, .55, 2.95][j]; D.ball_([x + .1, -8.02], .15, c, 1); D.big(m, x + .38, -8.02, .36, 1, { al: 'left', w: 600, note: false }); }); else K.forEach(([c, m], j) => { const x = [-.05, 4.4, 6.65][j]; D.ball_([x, -4.1], .17, c, 1); D.big(m, x + .32, -4.1, .40, 1, { al: 'left', w: 600, note: false }); });
      }
    });
  }
};
{ const s = document.createElement('style'); s.textContent = `
.bio .defis_{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:6px;max-width:44em}
.bio .defis_ li{display:flex;gap:12px;align-items:flex-start;padding:.45em .7em;border:1px solid var(--line);border-radius:4px;background:var(--paper)}
.bio .defis_ li i{flex:none;width:24px;height:24px;border-radius:50%;border:1.5px solid var(--soft);display:grid;place-items:center;font-style:normal;font-size:14px;color:#fff}
.bio .defis_ li.fait{border-color:var(--good);background:var(--good-p)}
.bio .defis_ li.fait i{background:var(--good);border-color:var(--good)}`; document.head.append(s); }
