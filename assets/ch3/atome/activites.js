const ACTIVITES = {
  /* sliders for the three particles, the notation follows. Four particles to find */
  atelier(root) {
    const V = { p: 6, n: 6, e: 6 }, A = { ...V }, fait = new Set, STABLE = { 1: [1, 2], 2: [3, 4], 3: [6, 7], 4: [9], 5: [10, 11], 6: [12, 13], 7: [14, 15], 8: [16, 17, 18], 9: [19], 10: [20, 21, 22], 11: [23], 12: [24, 25, 26], 13: [27], 14: [28, 29, 30], 15: [31], 16: [32, 33, 34, 36], 17: [35, 37], 18: [36, 38, 40], 19: [39, 41], 20: [40, 42, 43, 44, 46, 48] };
    const BUT = [[6, 8, 6, ['carbone 14', 'carbon 14']], [12, 12, 10, ['ion magnésium 24, Mg²⁺', 'magnesium 24 ion, Mg²⁺']], [13, 14, 13, ['aluminium 27', 'aluminum 27']], [8, 10, 10, ['ion oxyde 18, O²⁻', 'oxide 18 ion, O²⁻']]];
    const charge = q => q ? (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '−') : '', vers = (a, b, d) => a < b ? Math.min(b, a + d) : Math.max(b, a - d);
    const S = S3.labo(root, 18, 8, [10, 11], (d, t, dt) => {
      const v = d.v; for (const k in A) A[k] = vers(A[k], V[k], dt * (Math.abs(A[k] - V[k]) > 3 ? 14 : 4)); const x = v ? 0 : -4.6, y = v ? 2.2 : 0;
      Ma.atome(x, y, { Z: A.p, N: A.n, e: A.e, C: Ma.niveaux(A.e), u: v ? .31 : .36, r0: v ? 1.0 : 1.15, dr: v ? .62 : .78, t, v: .2, te: v ? .15 : .18, den: [3.4, -2.6], de: [3, 2.4] });
      const q = V.p - V.e, X = v ? .2 : 4.4; Ma.notation(X, v ? -2.75 : .9, v ? 1.7 : 2.2, { s: SYMBOLES[V.p - 1], A: V.p + V.n, Z: V.p, q: charge(q), c: { A: '#1b1633' } }); S3.lab(q > 0 ? 'cation' : q < 0 ? 'anion' : S3.mot('atome neutre', 'neutral atom'), v ? 0 : 4.4, v ? -4.7 : -2.0, 1, q > 0 ? S3.BLEU : q < 0 ? S3.ROUGE : S3.VERT, .5);
    }, { but: ['', ''] });
    const liste = () => { S.but.innerHTML = bi('À trouver : ', 'To find: ') + BUT.map(([, , , n], i) => fait.has(i) ? `<s>${deux(n)}</s>` : `<b>${deux(n)}</b>`).join(', '); };
    const dire = () => {
      const { p, n, e } = V, q = p - e, a = p + n, nom = [NOMS_EL[p - 1][0], NOMS_EL[p - 1][1]], ok = (STABLE[p] || []).includes(a), i = BUT.findIndex(b => b[0] === p && b[1] === n && b[2] === e); if (i >= 0) { fait.add(i); liste(); }
      const G = (s, n, f = 's') => n + ' ' + s + (n > 1 ? f : ''), noyau = ok ? ['Ce noyau est stable.', 'This nucleus is stable.'] : ['Ce noyau est instable : s’il se forme, il se transforme.', 'This nucleus is unstable: if it forms, it changes into another one.'];
      const ch = q === 0 ? ['Autant d’électrons que de protons : l’atome est neutre.', 'As many electrons as protons: the atom is neutral.'] : q > 0 ? [`Il manque ${G('électron', q)} : c’est un cation, de charge ${q}+.`, `${G('electron', q)} missing: this is a cation, with a charge of ${q}+.`] : [`Il y a ${G('électron', -q)} de trop : c’est un anion, de charge ${-q}−.`, `${G('extra electron', -q)}: this is an anion, with a charge of ${-q}−.`];
      S.dit((i >= 0 ? '<b>Trouvé!</b> ' : '') + `${p} proton${p > 1 ? 's' : ''} : ${/^[aeéioh]/.test(nom[0]) ? 'de l’' : 'du '}${nom[0]} ${a}. ${noyau[0]} ${ch[0]}`, (i >= 0 ? '<b>Found!</b> ' : '') + `${p} proton${p > 1 ? 's' : ''}: ${nom[1]} ${a}. ${noyau[1]} ${ch[1]}`);
    };
    const c = (k, n, a, b) => Ch.curseur(S.z, n, a, b, 1, V[k], v => String(v), v => { V[k] = +v; dire(); }); c('p', ['Protons', 'Protons'], 1, 20); c('n', ['Neutrons', 'Neutrons'], 0, 24); c('e', ['Électrons', 'Electrons'], 0, 20); liste(); dire();
  },
  /* a notation, three numbers to write */
  compter(root) {
    const L_ = [['Na', 11, 23, 1], ['C', 6, 14, 0], ['O', 8, 16, -2], ['Fe', 26, 56, 3], ['Cl', 17, 35, -1], ['He', 2, 4, 0], ['Ca', 20, 40, 2], ['U', 92, 235, 0], ['Al', 13, 27, 3], ['S', 16, 34, -2], ['Cu', 29, 63, 2], ['N', 7, 15, -3], ['Co', 27, 60, 0], ['K', 19, 39, 1], ['Br', 35, 79, -1], ['I', 53, 131, 0], ['Zn', 30, 66, 2], ['F', 9, 19, -1], ['Pb', 82, 208, 2], ['Mg', 12, 25, 2], ['P', 15, 31, -3], ['Ag', 47, 107, 1], ['Ti', 22, 48, 4], ['Sr', 38, 90, 2]];
    let Q = L_[0]; const charge = q => q ? (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '−') : '', S = S3.labo(root, 18, 4.6, [10, 4.6], d => Ma.notation(.3, 0, d.v ? 2.2 : 2.6, { s: Q[0], A: Q[2], Z: Q[1], q: charge(Q[3]), c: { A: '#1b1633' } }), { fixe: 1, bas: 1 }); S.p.remove(); S.rang.remove(); S.z.remove(); S.but.remove();
    S3.champs(root, n => { const [s, z, a, q] = L_[(n * 7 + 3) % L_.length], e = z - q; return { x: L_[(n * 7 + 3) % L_.length], q: ['Combien y a-t-il de protons, de neutrons et d’électrons?', 'How many protons, neutrons and electrons are there?'], champs: [[['protons', 'protons'], z], [['neutrons', 'neutrons'], a - z], [['électrons', 'electrons'], e]], oui: [`${z} protons, ${a} − ${z} = ${a - z} neutrons, ${q ? `${z} ${q > 0 ? '−' : '+'} ${Math.abs(q)} = ` : ''}${e} électrons.`, `${z} protons, ${a} − ${z} = ${a - z} neutrons, ${q ? `${z} ${q > 0 ? '−' : '+'} ${Math.abs(q)} = ` : ''}${e} electrons.`], aide: ['Protons : le nombre du bas. Neutrons : le haut moins le bas. Électrons : les protons, corrigés par la charge.', 'Protons: the bottom number. Neutrons: top minus bottom. Electrons: the protons, corrected by the charge.'] }; }, { change(q) { Q = q.x; S.d.peindre(); } });
  }
};
