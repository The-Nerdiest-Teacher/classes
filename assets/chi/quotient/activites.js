const ACTIVITES = {
  /* choose the start, predict, watch Q travel to K */
  sens(root) {
    const O = Eq.labo(root), _ = Eq._, mol = v => Ch.nombre(v, 2) + ' mol/L'; let etat = 0, temps = 0, t0 = 0, fin = null, avis = 0;
    const A = Ch.curseur(O.z, ['N₂O₄', 'N₂O₄'], 0, .2, .01, .1, mol, neuf), B = Ch.curseur(O.z, ['NO₂', 'NO₂'], 0, .2, .01, .02, mol, neuf);
    const N = [[1, 'Vers la droite', 'To the right'], [-1, 'Vers la gauche', 'To the left'], [0, 'Rien ne changera', 'Nothing will change']]; N.forEach(([s, fr, en]) => O.b.append(bouton('', bi(fr, en), () => go(s))));
    const vrai = () => { const q = qQ(A.v, B.v); return Math.abs(q - QK) < .012 ? 0 : q < QK ? 1 : -1; };
    const d = Ch.anime(O.c, 18, 7.6, (d, t) => {
      temps = t; const v = d.v, k = etat ? cl((t - t0) / 3) : 0, u = 1 - Math.exp(-4 * k) * (1 - k); if (etat === 1 && k >= 1) { etat = 2; setTimeout(verdict, 0); } const a = etat ? L(A.v, fin[0], u) : A.v, b = etat ? L(B.v, fin[1], u) : B.v, q = b * b / Math.max(a, 1e-9), M = Math.round((2 * A.v + B.v) / 2 * 80), X = v ? 0 : -4.4, Y = v ? 3.3 : 1.3, w = v ? 9.6 : 8.2, h = v ? 3.4 : 3.7;
      Eq.gazNO2(X, Y, w, h, M, M ? a / (2 * A.v + B.v) * 2 * M : 0, { t, ph: etat ? (t - t0) * .5 : 0, r: .18, teinte: .95 }); D.mots([['[N₂O₄] = ' + Ch.nombre(a, 3), '#1f55e0'], ['    [NO₂] = ' + Ch.nombre(b, 3), '#a34a12']], X, Y - h / 2 - .55, v ? .42 : .42); const xf = v ? 0 : 4.6, yf = v ? -.6 : 1.4; Ch.frac('[NO₂]²', '[N₂O₄]', xf, yf, v ? .54 : .62, 1, { avant: 'Q =', apres: a < 1e-6 ? _('= immense', '= huge') : '= ' + (q < .0005 ? '0' : Eq.sig(q, 2)), ch: '#a34a12', cb: '#1f55e0' });
      const y = v ? -3.6 : -2.1, X_ = Eq.axe(0, y, v ? 9 : 16, -3, 1, 1, { size: .34 }), xk = X_(QK), xq = X_(q); D.ligne([[xk, y], [xk, y + .7]], '#12884f', .09); Eq.lab('K~c~ = ' + Ch.nombre(QK, 2), xk, y + 1.0, 1, Eq.VERT, .42); D.ball('#c9187a', xq, y, .27, 1, 'Q', { tc: '#fff' });
    }, [10.6, 10.6]);
    function go(s) { if (A.v + B.v === 0 || etat === 1) return; avis = s; fin = qFin(A.v, B.v); etat = 1; t0 = temps; O.dis('Regarde où va Q…', 'Watch where Q goes…'); }
    function verdict() { const v = vrai(), q = Eq.sig(qQ(A.v, B.v), 2), i = A.v < .005; const s = v > 0 ? ['Q était plus petit que K~c~ : la réaction est allée vers la droite.', 'Q was smaller than K~c~: the reaction went to the right.'] : v < 0 ? ['Q était plus grand que K~c~ : la réaction est allée vers la gauche.', 'Q was larger than K~c~: the reaction went to the left.'] : ['Q était déjà presque égal à K~c~ : rien n’a bougé.', 'Q was already almost equal to K~c~: nothing moved.']; avis === v ? O.dis('Oui. ' + s[0], 'Yes. ' + s[1], 'rien') : O.dis('Pas cette fois. ' + s[0], 'Not this time. ' + s[1], 'grave'); }
    function neuf() { etat = 0; O.dis('Calcule Q, puis choisis ta prédiction.', 'Work out Q, then choose your prediction.'); d && d.peindre(); }
    neuf();
  },

  /* a tube at equilibrium that the student disturbs: Q on a running graph */
  derange(root) {
    const O = Eq.labo(root), _ = Eq._; let a, b, T, H, but, der; const init = () => { [a, b] = qFin(.1, .05); T = 0; H = [[0, QK]]; but = null; der = 0; O.dis('Le tube est à l’équilibre. Ajoute ou retire un gaz.', 'The tube is at equilibrium. Add or remove a gas.'); };
    const ch = (da, db, fr, en) => () => { a = Math.max(.012, a + da); b = Math.max(.02, b + db); if (2 * a + b > .62) { init(); return O.dis('Le tube était trop plein. On recommence avec un tube neuf.', 'The tube was too full. We start again with a new one.', 'grave'); } H.push([T, qQ(a, b)]); der = 1; O.dis(fr, en); };
    for (const [n, m, da, db, fr, en] of [['+ N₂O₄', '+ N₂O₄', .06, 0, 'Le bas de la fraction a grandi : Q descend, puis la réaction va vers la droite.', 'The bottom of the fraction has grown: Q drops, then the reaction goes to the right.'], ['+ NO₂', '+ NO₂', 0, .06, 'Le haut de la fraction a grandi : Q monte, puis la réaction va vers la gauche.', 'The top of the fraction has grown: Q rises, then the reaction goes to the left.'], ['− N₂O₄', '− N₂O₄', -.04, 0, 'Le bas de la fraction a diminué : Q monte, puis la réaction va vers la gauche.', 'The bottom of the fraction has shrunk: Q rises, then the reaction goes to the left.'], ['− NO₂', '− NO₂', 0, -.05, 'Le haut de la fraction a diminué : Q descend, puis la réaction va vers la droite.', 'The top of the fraction has shrunk: Q drops, then the reaction goes to the right.']]) O.b.append(bouton('', bi(n, m), ch(da, db, fr, en))); O.b.append(bouton('', bi('Recommencer', 'Start again'), () => init())); init();
    Ch.anime(O.c, 18, 7.6, (d, t, dt) => {
      const [fa, fb] = qFin(a, b), k = 1 - Math.exp(-dt * .9); a = L(a, fa, k); b = L(b, fb, k); T += dt; H.push([T, qQ(a, b)]); while (H.length > 2 && H[1][0] < T - 20) H.shift(); const v = d.v, X = v ? 0 : -5.3, Y = v ? 3.1 : .5, w = v ? 9.6 : 6.6, h = v ? 3.6 : 5.2, M = 34, n = (2 * a + b) / 2 * 100, S = Math.max(1, Math.round(n));
      Eq.gazNO2(X, Y, w, h, S, a / (2 * a + b) * 2 * S, { t, ph: t * .35, r: v ? .16 : .17, teinte: .8 }); D.mots([['[N₂O₄] = ' + Ch.nombre(a, 3), '#1f55e0'], ['   [NO₂] = ' + Ch.nombre(b, 3), '#a34a12']], X, Y - h / 2 - .55, v ? .42 : .36);
      const t0 = Math.max(0, T - 18), G = D.graphe({ x: v ? .5 : 4.0, y: v ? -2.5 : .3, w: v ? 8.4 : 8.6, h: v ? 3.6 : 5.4, xmin: t0, xmax: t0 + 20, ymax: .8, ys: [0, .2, .4, .6, .8], xt: _('Temps', 'Time'), yt: 'Q', size: v ? .34 : .36 }); G.axes(); const p = G.P(t0, QK), q = G.P(t0 + 20, QK); D.ligne([p, q], '#12884f', .07, 1, { tirets: 1 }); Eq.lab('K~c~', q[0] - .5, p[1] - .5, 1, Eq.VERT, .4); G.trace(H.filter(q => q[0] >= t0).map(([x, y]) => [x, Math.min(.8, y)]), '#c9187a'); const e = G.P(T, Math.min(.8, qQ(a, b))); D.ball('#c9187a', e[0], e[1], .22, 1, 'Q', { tc: '#fff' });
    }, [10.6, 10.4]);
  }
};
