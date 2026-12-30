const ACTIVITES = {
  /* blocks, as in the lesson before, but some of them are groups: the compound asked for, then the choices of each row */
  groupes: root => Ma.blocs(root, [['Ca²⁺', 'OH⁻', ['Na⁺', 'Ca²⁺', 'Al³⁺'], ['O²⁻', 'OH⁻', 'NO₃⁻']], ['Na⁺', 'CO₃²⁻', ['Na⁺', 'Mg²⁺', 'NH₄⁺'], ['Cl⁻', 'HCO₃⁻', 'CO₃²⁻']], ['Al³⁺', 'NO₃⁻', ['Ag⁺', 'Zn²⁺', 'Al³⁺'], ['NO₂⁻', 'NO₃⁻', 'N³⁻']], ['NH₄⁺', 'SO₄²⁻', ['K⁺', 'NH₄⁺', 'Ba²⁺'], ['S²⁻', 'SO₃²⁻', 'SO₄²⁻']], ['Ca²⁺', 'PO₄³⁻', ['Ca²⁺', 'Cu²⁺', 'Fe³⁺'], ['PO₄³⁻', 'HPO₄²⁻', 'P³⁻']], ['Fe³⁺', 'SO₄²⁻', ['Fe²⁺', 'Fe³⁺', 'Cr³⁺'], ['HSO₄⁻', 'SO₃²⁻', 'SO₄²⁻']]]),

  /* endless: count the atoms of each element. The drawing of the ions comes with the help, or with the right answer */
  atomes(root) {
    const P = [['Mg²⁺', 'NO₃⁻'], ['Na⁺', 'CO₃²⁻'], ['Al³⁺', 'OH⁻'], ['NH₄⁺', 'NO₃⁻'], ['Al³⁺', 'SO₄²⁻'], ['Ca²⁺', 'PO₄³⁻'], ['NH₄⁺', 'CO₃²⁻'], ['Fe³⁺', 'NO₃⁻'], ['K⁺', 'PO₄³⁻'], ['Ca²⁺', 'HCO₃⁻'], ['Ba²⁺', 'OH⁻'], ['NH₄⁺', 'PO₄³⁻'], ['Cu²⁺', 'SO₄²⁻'], ['Ca²⁺', 'ClO⁻'], ['Fe³⁺', 'SO₄²⁻'], ['Zn²⁺', 'ClO₃⁻']], V = { Q: null, vu: 0, k: 0 };
    const S = S3.labo(root, 18, 5.8, [10, 8.4], (d, t, dt) => {
      const v = d.v, Q = V.Q; if (!Q) return; V.k += (V.vu - V.k) * Math.min(1, (dt || .02) * 5); const k = V.k, [c, a] = Q.p, s = Q3.sel(c, a), n = s.a + s.b, C = Q3.ion(c), col = v ? Math.min(n, 3) : n, lig = Math.ceil(n / col); D.mots(Ma.ecrit(c, a), 0, L(0, v ? 3.1 : 1.95, k), v ? 1.5 : 1.7, 1); if (k < .02) return;
      const dx = v ? 3.2 : Math.min(4.6, 17 / n), dy = v ? 2.9 : 0, z = v ? .72 : Math.min(1.0, dx / 3.5); for (let i = 0; i < n; i++) { const I = i < s.a ? c : a, L_ = Math.floor(i / col), m = L_ === lig - 1 ? n - L_ * col : col, X = (i % col - (m - 1) / 2) * dx, Y = v ? .1 - L_ * dy + (lig === 1 ? -1 : 0) : -.95; if (Q3.ion(I).poly) Ma.groupe(I, X, Y, { z, ry: .6 * Math.sin(t * .6 + i), al: k, q: 0, lettres: true }); else So.ion(I, X, Y, v ? .72 : .85, k); }
    }, { bas: 1 }); S.z.style.display = 'block'; S.p.remove();
    S3.champs(S.z, n => {
      const p = P[(n * 5) % P.length], [c, a] = p, s = Q3.sel(c, a), T = Q3.atomes(s.f), ac = Q3.atomes(Q3.ion(c).f), aa = Q3.atomes(Q3.ion(a).f), E = Object.keys(T), calc = e => { const L_ = [[ac[e], s.a], [aa[e], s.b]].filter(q => q[0]).map(([q, k]) => k > 1 && q > 1 ? `${k} × ${q}` : String(k * q)), t = T[e]; return L_.length > 1 || /×/.test(L_[0]) ? `${e} : ${L_.join(' + ')} = ${t}` : `${e} : ${t}`; }, tout = E.map(calc);
      return { p, q: [`Combien d’atomes de chaque sorte y a-t-il dans une formule <b>${s.f}</b>?`, `How many atoms of each kind are there in one <b>${s.f}</b> formula?`], champs: E.map(e => [[e, e], T[e]]), tol: 0, oui: [tout.join('; ') + '.', tout.map(q => q.replace(' : ', ': ')).join('; ') + '.'], aide: [/\(/.test(s.f) ? 'L’indice placé après la parenthèse multiplie tout le groupe.' : E.some(e => ac[e] && aa[e]) ? 'Le même élément peut se trouver dans les deux ions.' : 'Sans indice, il y a un seul atome.', /\(/.test(s.f) ? 'The subscript after the parenthesis multiplies the whole group.' : E.some(e => ac[e] && aa[e]) ? 'The same element can be in both ions.' : 'With no subscript, there is only one atom.'] };
    }, { change(Q) { V.Q = Q; V.vu = 0; V.k = 0; }, oui() { V.vu = 1; } });
    S.bouton('Voir les ions', 'See the ions', () => { V.vu = 1; }, 'clair');
  },

  /* endless: from the name to the formula, or the other way */
  noms: root => Ma.nommeur(root, [['Na⁺', 'NO₃⁻'], ['Ca²⁺', 'OH⁻'], ['Al³⁺', 'SO₄²⁻'], ['NH₄⁺', 'Cl⁻'], ['Fe²⁺', 'SO₄²⁻'], ['Mg²⁺', 'CO₃²⁻'], ['Cu²⁺', 'NO₃⁻'], ['K⁺', 'PO₄³⁻'], ['Fe³⁺', 'OH⁻'], ['Na⁺', 'HCO₃⁻'], ['Ba²⁺', 'SO₄²⁻'], ['NH₄⁺', 'NO₃⁻'], ['Ca²⁺', 'PO₄³⁻'], ['Ag⁺', 'NO₃⁻'], ['Na⁺', 'NO₂⁻'], ['Al³⁺', 'NO₃⁻'], ['Pb²⁺', 'CO₃²⁻'], ['NH₄⁺', 'SO₄²⁻'], ['K⁺', 'ClO₃⁻'], ['Zn²⁺', 'OH⁻'], ['Na⁺', 'SO₃²⁻'], ['Fe³⁺', 'PO₄³⁻'], ['Ca²⁺', 'ClO⁻'], ['Cu⁺', 'SO₄²⁻'], ['Mg²⁺', 'ClO₄⁻'], ['NH₄⁺', 'CO₃²⁻'], ['Sn²⁺', 'SO₄²⁻'], ['Li⁺', 'OH⁻'], ['Ca²⁺', 'HCO₃⁻'], ['Na⁺', 'ClO₂⁻']])
};
