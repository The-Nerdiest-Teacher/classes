const ACTIVITES = {
  /* one amount is given: set the others so that every row of the recipe is full. One box = one mole, one row = one time the recipe */
  quantites(root) {
    const L_ = [['N₂ + 3 H₂ → 2 NH₃', 2, 3], ['2 H₂ + O₂ → 2 H₂O', 0, 4], ['CH₄ + 2 O₂ → CO₂ + 2 H₂O', 3, 3], ['4 Al + 3 O₂ → 2 Al₂O₃', 1, 2], ['C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O', 2, 3], ['2 H₂O₂ → 2 H₂O + O₂', 2, 4], ['Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂', 1, 3], ['N₂ + 3 H₂ → 2 NH₃', 1, 5], ['2 CO + O₂ → 2 CO₂', 1, 5], ['C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O', 1, 2], ['4 Al + 3 O₂ → 2 Al₂O₃', 2, 3], ['CH₄ + 2 O₂ → CO₂ + 2 H₂O', 1, 5]], MAX = 6, V = { n: 0, N: [], vu: 0, ok: 0 }, { mot } = S3;
    const E = () => V.E, S = S3.labo(root, 18, 7.6, [10.6, 7.8], d => {
      const v = D.bords.r < 8, { C, F, g, d: don } = E(), tot = C.reduce((a, b) => a + b, 0), W = v ? 9.9 : 17.2, W0 = (z, w, gap, plus) => C.reduce((a, c, i) => a + Math.max(c * w, D.width((c > 1 ? c + ' ' : '') + F[i], z * D.u, 700) / D.u), 0) + gap * (C.length - 1) + plus; let gap = v ? .58 : 1.10, plus = v ? .42 : .80, z = v ? .56 : .74, w = Math.min(v ? .82 : .92, (W - gap * (C.length - 1) - plus) / Math.max(tot, C.length * (v ? 2 : 2.6))); const k_ = Math.min(1, W / W0(z, w, gap, plus)); gap *= k_; plus *= k_; z *= k_; w *= k_; const ecart = i => gap + (i === g - 1 ? plus : 0), larg = C.map((c, i) => Math.max(c * w, D.width((c > 1 ? c + ' ' : '') + F[i], z * D.u, 700) / D.u)), T = larg.reduce((a, b) => a + b, 0) + gap * (C.length - 1) + plus, y0 = v ? 3.15 : 3.05, pas = v ? Math.min(.98, w * 1.16) : .98; let x = -T / 2;
      for (let r = 0; r < MAX; r++) D.plaque(0, y0 - .95 - r * pas, T + .5, pas - .07, r < V.k ? '#e2e9f8' : '#f0f3fa', 1, .10);
      C.forEach((c, i) => {
        const X = x + larg[i] / 2, faux = V.vu && V.N[i] !== V.k * c, c0 = i === don ? RP.CON : V.vu ? (faux ? RP.ROUGE : '#157a45') : INK; D.mots([...(c > 1 ? [[c + ' ', i === don ? RP.CON : '#1f55e0', 800]] : []), [F[i], c0, 750]], X, y0, z, 1);
        if (i < C.length - 1) { const e = ecart(i), Xs = x + larg[i] + e / 2; if (i === g - 1) D.arrow(Xs - e * .34, y0, Xs + e * .34, y0, 1, INK, .07); else D.big('+', Xs, y0, z * .9, 1, { w: 650, note: false }); }
        for (let j = 0; j < V.N[i]; j++) { const r = Math.floor(j / c), q = j % c; if (r >= MAX) break; const bx = X + (q - (c - 1) / 2) * w, by = y0 - .95 - r * pas, plein = r < V.k; D.plaque(bx, by, w * .90, Math.min(pas - .16, w * .90), i === don ? '#7f9fe8' : V.vu && !plein ? '#e58d83' : '#a9b6cf', 1, .10); D.plaque(bx, by, w * .90 - .06, Math.min(pas - .16, w * .90) - .06, i === don ? '#e6edff' : V.vu && !plein ? '#ffe3de' : F[i] === 'H₂' ? '#dbe3f1' : '#ffffff', 1, .08); Qu.petit(F[i], bx, by, w * .42 * (/C₃|O₃/.test(F[i]) ? .8 : 1), 1, 0); }
        x += larg[i] + ecart(i);
      });
    }, { fixe: 1, bas: 1, tel: 1 }); S.rang.before(S.p);
    const dis = (c, a, b) => { S.p.className = 'effet' + c; S.dit(S3.vg(a), b); }, B = S.bouton('Vérifier', 'Check', () => verifier()), N = S.bouton('Une autre recette', 'Another recipe', () => { V.n++; pose(); });
    const verifier = () => {
      const { C, F, d } = E(), i = C.findIndex((c, j) => V.N[j] !== V.k * c); V.vu = 1; S.d.peindre();
      if (i < 0) { V.ok = 1; B.style.display = 'none'; N.style.display = ''; [...S.z.querySelectorAll('input')].forEach(z => { z.disabled = true; }); const k = V.k, q = l => C.map((c, j) => `${c * k} mol ${l ? 'of' : 'de'} ${F[j]}`), g = E().g, ph = l => q(l).slice(0, g).join(l ? ' and ' : ' et ') + (l ? ' give ' : ' donnent ') + q(l).slice(g).join(l ? ' and ' : ' et '); return dis(' rien', `Oui! La recette est faite ${k} fois : ${g > 1 ? ph(0) : ph(0).replace('donnent', 'donnent')}.`, `Yes! The recipe is made ${k} times: ${ph(1)}.`); }
      const c = C[i], n = V.N[i], f = F[i], G = F[d], Z = V.k * C[d]; if (!n) return dis(' grave', `Règle aussi la quantité de ${f}.`, `Set the amount of ${f} too.`);
      if (n % c) return dis(' grave', `${f} : ${n} mol ne remplissent pas des rangées de ${c}.`, `${f}: ${n} mol do not fill rows of ${c}.`);
      if (n === Z && c !== C[d]) return dis(' grave', `${f} : le rapport n’est pas de 1 pour 1. Il faut ${c} mol de ${f} pour ${C[d]} mol de ${G}.`, `${f}: the ratio is not 1 to 1. It takes ${c} mol of ${f} for ${C[d]} mol of ${G}.`);
      dis(' grave', n < V.k * c ? `${f} : ${n} mol suffisent pour ${n / c === 1 ? 'une seule recette' : n / c + ' recettes'}. Avec ${Z} mol de ${G}, la recette est faite ${V.k} fois.` : `${f} : ${n} mol, c’est pour ${n / c} recettes. Avec ${Z} mol de ${G}, elle est faite ${V.k} fois.`, n < V.k * c ? `${f}: ${n} mol are enough for ${n / c === 1 ? 'one recipe only' : n / c + ' recipes'}. With ${Z} mol of ${G}, the recipe is made ${V.k} times.` : `${f}: ${n} mol are for ${n / c} recipes. With ${Z} mol of ${G}, it is made ${V.k} times.`);
    };
    const pose = () => {
      const [e, d, k] = L_[V.n % L_.length], Q = RP.eq(e); V.E = { ...Q, d }; Object.assign(V, { k, vu: 0, ok: 0, N: Q.C.map((c, i) => i === d ? k * c : 0) }); S.z.innerHTML = ''; B.style.display = ''; N.style.display = 'none';
      Q.F.forEach((f, i) => { if (i !== d) Ch.curseur(S.z, [f, f], 0, MAX * Q.C[i], 1, 0, z => z + ' mol', z => { V.N[i] = z; V.vu = 0; S.d.peindre(); dis('', 'Une case, c’est 1 mole. Une rangée, c’est une fois la recette.', 'One box is 1 mole. One row is one time the recipe.'); }); }); S.d.peindre();
      dis('', `On a ${k * Q.C[d]} mol de ${Q.F[d]}. Règle les autres quantités.`, `We have ${k * Q.C[d]} mol of ${Q.F[d]}. Set the other amounts.`);
    }; pose();
  },

  /* four fractions: only one cancels the known unit and leaves the wanted one. The picture shows what each of them gives */
  facteur(root) {
    let Q = null, R = null; const { vg, nb } = S3, F = (a, b) => `<span style="display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.3"><span style="padding:0 .5em .1em;border-bottom:2px solid currentColor">${a}</span><span style="padding:.1em .5em 0">${b}</span></span>`, vrai = x => String(+x.toFixed(3));
    const S = S3.labo(root, 18, 5.6, [10.6, 7.4], () => {
      if (!Q) return; const v = D.bords.r < 8, { E, a, b, n } = Q; Re.equation(E.nu, 0, v ? 2.35 : 1.95, v ? .74 : .92, 1, { c: E.C, un: 1, larg: v ? 10 : 17, coul: { [a]: RP.CON, [b]: RP.CHE } }); const y = v ? -.85 : -.95, z = v ? .66 : .84, u = n + ' <mol ' + E.F[a] + '>', j = R && R.juste;
      if (!R) return S3.calc([Me.ecris(vg(u)), '×', ['…', '…'], '=', '… mol ' + E.F[b]], 0, y, z, 1, { c: { 0: RP.CON, 4: RP.CHE }, larg: v ? 10 : 17 });
      S3.calc([Me.ecris(vg(u)), '×', [R.h.replace(/(mol|g) (.*)/, (m, q, f) => f === E.F[a] ? `${q} ${f}` : m), j || R.annule ? R.b.replace(/(mol .*)/, '<$1>') : R.b], '¦', ...(j ? ['= ' + Me.ecris(vg(vrai(R.x))) + ' mol ' + E.F[b]] : [])], j ? 0 : -.6, y, z, 1, { barre: j || R.annule ? 1 : 0, c: { 0: RP.CON, 3: j ? RP.CHE : RP.ROUGE }, larg: v ? 10 : 17 }); if (!j) D.croix(v ? 4.3 : 7.2, y, .5, 1, RP.ROUGE);
    }, { fixe: 1, bas: 1, tel: 1 }); S.p.remove(); S.rang.remove(); S.z.remove(); S.but.remove();
    S3.tirage(root, n => {
      const [e, fr, en] = Qu.pige(n, RP.EQ), E = RP.eq(e), m = E.F.length, a = n < 2 ? (n ? E.g : 0) : Math.floor(hasard(n * 7 + 3) * m), b = n < 2 ? (n ? 0 : E.g) : (a + 1 + Math.floor(hasard(n * 5 + 1) * (m - 1))) % m, ca = E.C[a], cb = E.C[b], A = E.F[a], Z = E.F[b], q = [2, .5, 3, .25, 1.5, .1, 5][n % 7], nn = vrai(ca * q), autre = E.F.map((_, i) => i).filter(i => i !== a && i !== b), o = autre.length ? autre[n % autre.length] : -1, x = cb * q;
      const P = [{ h: `${cb} mol ${Z}`, b: `${ca} mol ${A}`, x, juste: 1 }, { h: `${ca} mol ${A}`, b: `${cb} mol ${Z}`, non: [`Les moles de ${A} sont en haut deux fois : elles ne s’annulent pas. Retourne le rapport.`, `The moles of ${A} are on top twice: they do not cancel out. Turn the ratio over.`] }];
      if (o >= 0) P.push({ h: `${E.C[o]} mol ${E.F[o]}`, b: `${ca} mol ${A}`, annule: 1, non: [`Les unités s’annulent, mais ce rapport donne des moles de ${E.F[o]}.`, `The units cancel out, but this ratio gives moles of ${E.F[o]}.`] });
      P.push(ca !== cb ? { h: `${ca} mol ${Z}`, b: `${cb} mol ${A}`, annule: 1, non: [`Les coefficients sont échangés : ${cb} va avec ${Z}, et ${ca} avec ${A}.`, `The coefficients are swapped: ${cb} goes with ${Z}, and ${ca} with ${A}.`] } : { h: `${cb} g ${Z}`, b: `${ca} g ${A}`, non: ['Un coefficient compte des moles, pas des grammes.', 'A coefficient counts moles, not grams.'] });
      const M = P.map((p, i) => [hasard(n * 11 + i * 3 + 2), p]).sort((p, q_) => p[0] - q_[0]).map(p => p[1]);
      return { E, a, b, n: nn, M, q: [vg(`${fr} On connaît ${nn} mol de ${A} et on cherche les moles de ${Z}. Quel rapport faut-il?`), `${en} We know ${nn} mol of ${A} and want the moles of ${Z}. Which ratio is needed?`], choix: M.map(p => [F(p.h, p.b), F(p.h, p.b)]), bon: M.findIndex(p => p.juste), oui: [vg(`Les moles de ${A} s’annulent : ${nn} × ${cb} ÷ ${ca} = ${vrai(x)} mol de ${Z}.`), `The moles of ${A} cancel out: ${nn} × ${cb} ÷ ${ca} = ${vrai(x)} mol of ${Z}.`], non: M.map(p => p.non || 0) };
    }, { change: q => { Q = q; R = null; S.d.peindre(); }, oui: q => { R = q.M[q.bon]; S.d.peindre(); }, non: (q, n, i) => { R = q.M[i]; S.d.peindre(); } });
  },

  /* endless: from the moles of one substance to the moles of another. The ratio is shown after a mistake, the whole calculation at the end */
  calculs(root) {
    let Q = null, vu = 0; const { vg, T } = S3, VAL = ['0.250', '1.50', '3.20', '0.0450', '12.0', '0.750', '0.120', '8.40', '2.10', '0.0600', '5.25', '0.360'];
    const S = S3.labo(root, 18, 5.6, [10.6, 7.4], () => {
      if (!Q) return; const v = D.bords.r < 8, { E, a, b, n, x } = Q; Re.equation(E.nu, 0, v ? 2.35 : 1.95, v ? .74 : .92, 1, { c: E.C, un: 1, larg: v ? 10 : 17, coul: { [a]: RP.CON, [b]: RP.CHE } });
      S3.calc([Me.ecris(vg(n)) + ' <mol ' + E.F[a] + '>', '×', vu ? [`${E.C[b]} mol ${E.F[b]}`, `${E.C[a]} <mol ${E.F[a]}>`] : ['…', '…'], '¦', vu > 1 ? '= ' + Me.ecris(vg(T(x))) + ' mol ' + E.F[b] : '= … mol ' + E.F[b]], 0, v ? -.85 : -.95, v ? .66 : .84, 1, { barre: vu > 1 ? 1 : 0, c: { 0: RP.CON, 3: RP.CHE }, larg: v ? 10 : 17 });
    }, { fixe: 1, bas: 1, tel: 1 }); S.p.remove(); S.rang.remove(); S.z.remove(); S.but.remove(); const montre = k => { vu = Math.max(vu, k); S.d.peindre(); };
    S3.saisie(root, i => {
      const [e, fr, en] = Qu.pige(i + 4, RP.EQ), E = RP.eq(e), g = E.g, m = E.F.length, genre = i % 3, dans = (p, q, s) => p + Math.floor(hasard(s) * (q - p)); let a, b; if (genre === 0) { a = dans(0, g, i * 7 + 1); b = dans(g, m, i * 5 + 2); } else if (genre === 1) { a = dans(g, m, i * 7 + 1); b = dans(0, g, i * 5 + 2); } else { a = dans(0, m, i * 7 + 1); b = (a + 1 + dans(0, m - 1, i * 5 + 2)) % m; } if (E.C[a] === E.C[b]) { const j = E.C.findIndex((c, q) => q !== a && c !== E.C[a]); if (j >= 0) b = j; }
      const ca = E.C[a], cb = E.C[b], A = E.F[a], Z = E.F[b], n = VAL[(i * 5 + 2) % VAL.length], x = n * cb / ca, prod = a >= g, react = b < g, pres = (p, q) => S3.pres(p, q, .012);
      return { E, a, b, n, x, q: [vg(`${fr} ${prod && react ? `Combien de moles de ${Z} faut-il pour obtenir ${n} mol de ${A}?` : react ? `Combien de moles de ${Z} réagissent avec ${n} mol de ${A}?` : prod ? `Combien de moles de ${Z} se forment en même temps que ${n} mol de ${A}?` : `Combien de moles de ${Z} obtient-on avec ${n} mol de ${A}?`}`), `${en} ${prod && react ? `How many moles of ${Z} are needed to make ${n} mol of ${A}?` : react ? `How many moles of ${Z} react with ${n} mol of ${A}?` : prod ? `How many moles of ${Z} form along with ${n} mol of ${A}?` : `How many moles of ${Z} are made from ${n} mol of ${A}?`}`],
        rep: S3.rep(x, 'mol'), oui: [vg(`${n} × ${cb} ÷ ${ca} = ${T(x)} mol de ${Z}`), `${n} × ${cb} ÷ ${ca} = ${T(x)} mol of ${Z}`],
        aide: s => { const w = S3.lire(s); montre(1); if (!isFinite(w)) return ['Écris un nombre.', 'Write a number.']; if (ca !== cb && pres(w, +n)) return [`Le rapport n’est pas de 1 pour 1 : lis les coefficients de ${Z} et de ${A}.`, `The ratio is not 1 to 1: read the coefficients of ${Z} and ${A}.`]; if (pres(w, n * ca / cb)) return [`Le rapport est à l’envers. On cherche ${Z} : son coefficient va en haut.`, `The ratio is upside down. We want ${Z}: its coefficient goes on top.`]; if (ca > 1 && pres(w, n * cb)) return [`Il reste à diviser par ${ca}.`, `You still have to divide by ${ca}.`]; if (cb > 1 && pres(w, n / ca)) return [`Il reste à multiplier par ${cb}.`, `You still have to multiply by ${cb}.`]; return [`Multiplie par ${cb}, puis divise par ${ca}.`, `Multiply by ${cb}, then divide by ${ca}.`]; } };
    }, { nom: ['Quantité en moles', 'Amount in moles'], change: q => { Q = q; vu = 0; S.d.peindre(); }, oui: () => montre(2) });
  }
};
