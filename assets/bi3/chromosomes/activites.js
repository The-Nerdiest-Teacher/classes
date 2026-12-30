/* the karyotype to finish: nine chromosomes are left, each goes beside its homologue. The last pair may be XX or XY */
const ACTIVITES = {
  caryotype(r) {
    const JEUX = [[1, 3, 6, 9, 12, 16, 17, 20, 'Y'], [2, 5, 7, 8, 11, 13, 18, 21, 'X'], [1, 4, 7, 10, 14, 15, 19, 22, 'Y']], N = i => i < 22 ? i + 1 : 'X', C = '#9a93c6', B = '#4d4678';
    const place = (i, v) => { const c = v ? 6 : 12, l = Math.floor(i / c), n = i % c; return v ? { x: -4.6 + n * 1.84, y: 5.35 - l * 2.42, h: 1.95, w: .30 } : { x: -9.0 + n * 1.64 + (l ? .8 : 0), y: 2.3 - l * 3.1, h: 2.5, w: .34 }; };
    const plateau = (k, v) => v ? { x: -4.2 + (k % 5) * 2.1 + (k > 4 ? 1.05 : 0), y: -5.1 - Math.floor(k / 5) * 2.2 } : { x: -8.4 + k * 2.1, y: -4.55 };
    const longueur = (n, h) => h * (.16 + .84 * Her.HUMAIN[n][0] / 248), nom = n => typeof n === 'number' ? String(n) : n, case_ = n => typeof n === 'number' ? n - 1 : 22;
    const debout = (n, x, y, h, w, o = {}) => { const l = longueur(n, h); Her.humain(n, x, y + l * (1 - Her.HUMAIN[n][1]) + w * .5, h, { c: C, bandes: B, w, ...o }); };
    const neuf = (E, j) => { E.jeu = j; E.P = JEUX[j].map((_, i) => i).sort((a, b) => hasard(a + 3 + j * 11) - hasard(b + 3 + j * 11)).map((i, k) => ({ n: JEUX[j][i], k, x: null, y: null, ok: false })); E.mot = null; E.der = null; E.fini = false; return E; };
    const essaie = (E, p, i) => {
      if (i === case_(p.n)) { p.ok = true; p.x = null; E.der = p; E.fini = E.P.every(q => q.ok); E.mot = E.fini ? 'fini' : 'bon'; return; }
      const a = Her.HUMAIN[p.n], b = Her.HUMAIN[N(i)], d = (a[0] - b[0]) / b[0]; E.der = null; E.mot = Math.abs(d) > .12 ? (d > 0 ? 'long' : 'court') : Math.abs(a[1] - b[1]) > .05 ? 'centro' : 'bandes'; E.vise = i; p.x = null;
    };
    Bio.simu(r, {
      nom: ['Caryotype humain à terminer : glisser neuf chromosomes à côté de leur homologue', 'Human karyotype to finish: drag nine chromosomes next to their homologue'], taille: [20.4, 10.6], tel: [11.2, 17.4],
      etat: () => neuf({}, 0),
      boutons: [{ id: 'aide', nom: ['Donne-moi un indice', 'Give me a hint'], fait: E => { const p = E.P.find(q => !q.ok); if (p) { E.mot = 'indice'; E.vise = case_(p.n); E.der = p; } } }, { id: 'pose', nom: ['Place le suivant', 'Place the next one'], fait: E => { const p = E.P.find(q => !q.ok); if (p) essaie(E, p, case_(p.n)); } }, { id: 'autre', nom: ['Une autre cellule', 'Another cell'], fait: E => { neuf(E, (E.jeu + 1) % JEUX.length); } }],
      essais: [{ nom: 'hint', bouton: 0 }, { nom: 'one placed', bouton: 1 }],
      prend(x, y, V, E, essai) { let m = null, d = .95; const v = D.v; E.P.forEach((p, i) => { if (p.ok) return; const q = plateau(p.k, v), c = place(0, v), e = Math.hypot(q.x - x, (q.y + longueur(p.n, c.h) / 2 - y) * .62); if (e < d) { d = e; m = i; } }); if (m != null && !essai) { E.mot = null; E.der = null; E.P[m].x = x; E.P[m].y = y; } return m; },
      bouge(i, x, y, V, E) { E.P[i].x = x; E.P[i].y = y; },
      lache(i, x, y, V, E) { const v = D.v; let m = null, d = v ? 1.15 : 1.25; for (let k = 0; k < 23; k++) { const c = place(k, v), e = Math.hypot(c.x - x, (c.y + longueur(N(k), c.h) / 2 - y) * .7); if (e < d) { d = e; m = k; } } if (m == null) { E.P[i].x = null; return; } essaie(E, E.P[i], m); },
      dit(V, E) {
        const reste = E.P.filter(p => !p.ok).length, f = E.vise == null ? '' : E.vise < 22 ? E.vise + 1 : 'X', t = { fini: E.jeu === 1 ? ['<b>Terminé.</b> 23 paires, et la dernière est XX : le plus souvent, c’est la cellule d’une femme.', '<b>Finished.</b> 23 pairs, and the last one is XX: most often, this is the cell of a woman.'] : ['<b>Terminé.</b> 23 paires, et la dernière est XY : le plus souvent, c’est la cellule d’un homme. X et Y n’ont pas la même taille.', '<b>Finished.</b> 23 pairs, and the last one is XY: most often, this is the cell of a man. X and Y do not have the same size.'],
          bon: [`<b>Oui, c’est le chromosome ${E.der ? nom(E.der.n) : ''}.</b> Même longueur, même centromère, mêmes bandes. Il en reste ${reste}.`, `<b>Yes, it is chromosome ${E.der ? nom(E.der.n) : ''}.</b> Same length, same centromere, same bands. ${reste} left.`], long: [`Il est plus long que le chromosome ${f}. Cherche avant lui dans l’image.`, `It is longer than chromosome ${f}. Look earlier in the picture.`], court: [`Il est plus court que le chromosome ${f}. Cherche plus loin dans l’image.`, `It is shorter than chromosome ${f}. Look further along in the picture.`], centro: [`La longueur est proche de celle du chromosome ${f}, mais la taille la plus mince, le centromère, n’est pas à la même hauteur.`, `The length is close to that of chromosome ${f}, but the narrowest point, the centromere, is not at the same height.`], bandes: [`La forme ressemble à celle du chromosome ${f}, mais les bandes ne correspondent pas.`, `The shape looks like chromosome ${f}, but the bands do not match.`], indice: [`Regarde la case ${E.vise < 22 ? E.vise + 1 : 23} : le chromosome entouré en bas ressemble à celui qui y est déjà.`, `Look at place ${E.vise < 22 ? E.vise + 1 : 23}: the circled chromosome at the bottom looks like the one already there.`] };
        return E.mot ? t[E.mot] : [`Glisse un chromosome du bas à côté de celui qui lui ressemble. Il en reste ${reste}.`, `Drag a chromosome from the bottom next to the one it looks like. ${reste} left.`];
      },
      dessin(t, V, E) {
        const v = D.v, c0 = place(0, v), d = v ? .30 : .31; D.carte(0, v ? 2.65 : 1.83, v ? 11.0 : 20.0, v ? 10.6 : 6.55, 1); const manque = new Set(E.P.filter(p => !p.ok).map(p => case_(p.n)));
        for (let i = 0; i < 23; i++) { const n = N(i), c = place(i, v), m = manque.has(i); if ((E.mot === 'indice' || (E.mot && 'long court centro bandes'.includes(E.mot))) && E.vise === i) D.plaque(c.x, c.y + (v ? .72 : .95), v ? 1.7 : 1.55, v ? 2.35 : 3.1, E.mot === 'indice' ? '#ffecc2' : '#fbe0dc', 1, .2); debout(n, c.x - d, c.y, c.h, c.w); if (m) { const l = longueur(n, c.h); D.ligne([[c.x + d, c.y + .1], [c.x + d, c.y + (v ? 1.2 : 1.6)]], '#c9c4e2', .05, 1, { tirets: 1 }); } else { const p = E.P.find(q => case_(q.n) === i), nn = p ? p.n : n; debout(nn, c.x + d, c.y, c.h, c.w); if (E.der && E.der.ok && case_(E.der.n) === i) D.cadreDe(c.x, c.y + longueur(n, c.h) / 2 - .08, 1.5, longueur(n, c.h) + 1.32, 1, '#2f9e62'); } D.big(i < 22 ? String(n) : (E.P.some(p => case_(p.n) === 22 && p.ok) ? 'X' + E.P.find(p => case_(p.n) === 22).n : '23'), c.x, c.y - .32, v ? .42 : .4, 1, { w: 700, note: false }); }
        let tenu = null; for (const p of E.P) { if (p.ok) continue; const q = plateau(p.k, v); if (p.x != null) { tenu = p; continue; } if (E.mot === 'indice' && E.der === p) D.plaque(q.x, q.y + longueur(p.n, c0.h) / 2 + .1, 1.35, longueur(p.n, c0.h) + .7, '#ffecc2', 1, .2); debout(p.n, q.x, q.y, c0.h, c0.w); }
        if (tenu) { const l = longueur(tenu.n, c0.h); D.shade(tenu.x + .1, tenu.y - .1, .5, .7); debout(tenu.n, tenu.x, tenu.y - l / 2 - c0.w * .5, c0.h, c0.w); }
        if (E.fini) D.pill(Bio._('caryotype terminé', 'karyotype finished'), 0, v ? -6 : -3.85, { size: .55, ...Her.VERT, w: 750 });
      }
    });
  }
};
