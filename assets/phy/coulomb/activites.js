const ACTIVITES = {
  /* two charges in microcoulombs, r in centimetres: F = 89,9 |q1 q2| / r² newtons */
  labo(root) {
    const F = Cp.defis(root, [['obtenir une attraction de plus de 2 N', 'get an attraction of more than 2 N'], ['diviser par 4 la force du départ sans toucher aux charges', 'cut the starting force to a quarter without touching the charges'], ['obtenir 0,90 N avec deux charges égales', 'get 0.90 N with two equal charges']]);
    const mu = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + ' µC', force = S => 89.9 * Math.abs(S.qa * S.qb) / S.r ** 2, nb = f => Dc.nb(f, f >= 10 ? 0 : f >= 1 ? 1 : f >= .1 ? 2 : 3);
    const S = Dc.sim(root, {
      cadre: [18, 9.4], tel: [10.5, 11.5], nom: ['Deux charges, leurs deux forces, et la courbe de la force selon la distance', 'Two charges, their two forces, and the curve of the force against the distance'],
      curseurs: { qa: { nom: ['Charge q₁', 'Charge q₁'], min: -5, max: 5, pas: 1, val: 2, texte: mu }, qb: { nom: ['Charge q₂', 'Charge q₂'], min: -5, max: 5, pas: 1, val: 3, texte: mu }, r: { nom: ['Distance r', 'Distance r'], min: 10, max: 100, pas: 5, val: 30, u: 'cm' } },
      boutons: { neuf: [['Revenir au départ', 'Back to the start'], S => { S.regler_qa(2); S.regler_qb(3); S.regler_r(30); dire(S); }] },
      change: S => dire(S), langue: S => dire(S),
      dessin: (d, S) => {
        const v = d.v, b = d.bords, f = force(S), s = Math.sign(S.qa * S.qb), u = v ? .060 : .092, e = S.r * u / 2, y = v ? 2.95 : 2.35, max = v ? 1.75 : 3.5, l = Math.min(max, f * (v ? .85 : 1.6)), R = q => (v ? .19 : .24) + Math.abs(q) * (v ? .020 : .036);
        [[-e, S.qa, -1, 'q₁'], [e, S.qb, 1, 'q₂']].forEach(([x, q, c, n]) => { const r = R(q); Cp.charge(x, y, r, Math.sign(q), 1); Dc.mot(n, x, y - r - .45, .46, 1, { c: q > 0 ? '#c9302a' : q < 0 ? Cp.C.moins : GREY });
          if (s) { const k = s * c, haut = s < 0 && 2 * l > 2 * e - R(S.qa) - R(S.qb) - .4, x0 = haut ? x : x + k * (r + .06), Y = haut ? y + R(5) + (c < 0 ? .22 : .62) : y; Dc.vec(x0, Y, k * l, 0, Cp.C.FE, { w: v ? .13 : .15 }); if (l >= max) [-.09, .09].forEach(a => d.ligne([[x0 + k * l * .45 + a - .08, Y - .2], [x0 + k * l * .45 + a + .08, Y + .2]], '#eaf0fb', .08, 1)); } });
        Dc.cote(-e, y + (v ? 1.45 : 1.5), e, y + (v ? 1.45 : 1.5), Dc.q(S.r, 0, 'cm'), 1, { size: .46 });
        const p = 89.9 * Math.abs(S.qa * S.qb), ym = Cp.rond(Math.max(p / 400, f) || .1), G = Dc.graphe({ x: v ? .45 : .3, y: v ? -2.5 : -2.05, w: v ? 7.6 : 13.5, h: v ? 4.3 : 3.5, xmin: 0, xmax: 100, ymin: 0, ymax: ym, xs: v ? [0, 50, 100] : [0, 20, 40, 60, 80, 100], ys: [ym / 2, ym], xt: 'r (cm)', yt: Dc.tr('force (N)', 'force (N)'), size: .42 });
        G.axes(1); if (p) { G.trace(q => p / q / q, Cp.C.FE, 100, 1, { de: 8 }); G.viser(S.r, f, 1); G.point(S.r, f, Cp.C.FE, 1, .18); }
      }
    });
    function dire(S) {
      const f = force(S), s = S.qa * S.qb; if (s < 0 && f > 2) F.ok(0); if (S.qa === 2 && S.qb === 3 && S.r === 60) F.ok(1); if (Math.abs(S.qa) === Math.abs(S.qb) && Math.abs(f / .9 - 1) < .02) F.ok(2);
      if (!s) return S.dit('Sans charge d’un côté, il n’y a pas de force.', 'With no charge on one side, there is no force.');
      const a = Math.abs(S.qa), b = Math.abs(S.qb), m = (S.r / 100), T = F.tous ? [' Les trois défis sont réussis.', ' All three challenges are done.'] : ['', ''], c = (q, x) => `F = ${q('8,99')} × 10⁹ × ${a} × 10⁻⁶ × ${b} × 10⁻⁶ ÷ ${q(m.toFixed(2).replace('.', ','))}² = `;
      S.dit(c(q => q) + nbf(f, 'fr') + ` N. Les charges ${s > 0 ? 'se repoussent' : 's’attirent'}.` + T[0], c(q => q.replace(',', '.')) + nbf(f, 'en') + ` N. The charges ${s > 0 ? 'repel' : 'attract'}.` + T[1]);
    }
    function nbf(f, l) { const s = f.toFixed(f >= 10 ? 0 : f >= 1 ? 1 : f >= .1 ? 2 : 3); return l === 'fr' ? s.replace('.', ',') : s; }
    dire(S);
  },

  /* before and after: which multiple of F? */
  rapport(root) {
    const V = [[2, 1, 1], [1, 1, 2], [2, 2, 1], [1, 1, 3], [3, 1, 1], [1, 1, .5], [2, 1, 2], [2, 2, 2], [3, 2, 1], [4, 1, 2], [3, 3, 3], [.5, 1, 1], [1, 2, .5], [6, 1, 2], [2, 3, 3], [.5, .5, .5]], M = v => v === .5 ? '½' : v === 1 ? '' : String(v), mult = c => c[0] * c[1] / c[2] ** 2; let k = 0, bons = 0;
    const frac = c => { const m = mult(c); return Math.abs(m - Math.round(m)) < 1e-9 ? String(Math.round(m)) : Dc.nb(m, 2).replace(/0$/, ''); };
    const S = Dc.sim(root, {
      cadre: [18, 8.4], tel: [10.5, 9.6], nom: ['Deux charges avant et après un changement', 'Two charges before and after a change'],
      boutons: { autre: [['Autre changement', 'Another change'], S => { k = (k + 1) % V.length; S.vu = 0; R.vide(); dire(S); S.zero(true); }] }, etat: { vu: 0 }, langue: S => dire(S), tic: S => { if (S.t > 3) S.marche = false; },
      dessin: (d, S) => {
        const v = d.v, c = V[k], e0 = v ? 1.15 : 1.7, r0 = v ? .42 : .5, Y = v ? [2.6, -2.0] : [2.1, -1.9], a = seg(S.t, .2, 1.4), m = S.vu;
        [[1, 1, 1], c].forEach((q, i) => {
          const y = Y[i], w = i ? [L(1, q[0], a), L(1, q[1], a), L(1, q[2], a)] : q, e = e0 * w[2], g = x => r0 * Math.cbrt(x), f = w[0] * w[1] / w[2] ** 2, l = Math.min(v ? 3.0 : 5.0, (v ? .62 : .95) * (i ? mult(c) : 1)); Dc.lab(i ? Dc.tr('après', 'after') : Dc.tr('avant', 'before'), v ? -3.6 : -7.6, v ? y + 1.75 : y, 1, i ? Dc.P.rose : '#ffffff', .48);
          Cp.charge(-e, y, g(w[0]), 1, 1); Cp.charge(e, y, g(w[1]), 1, 1); Dc.mot((i ? M(q[0]) : '') + 'q₁', -e, y + g(w[0]) + .38, .5, 1, { c: '#c9302a' }); Dc.mot((i ? M(q[1]) : '') + 'q₂', e, y + g(w[1]) + .38, .5, 1, { c: '#c9302a' }); Dc.cote(-e, y - .95, e, y - .95, (i ? M(q[2]) : '') + 'r', 1, { size: .5, cote: -1 });
          if (!i || m) { const x = e + g(w[1]) + .06; Dc.vec(x, y, l, 0, Cp.C.FE, { w: .16 }); Dc.vec(-e - g(w[0]) - .06, y, -l, 0, Cp.C.FE, { w: .16 }); } Dc.mot(i ? m ? (mult(c) === 1 ? '' : frac(c) + ' ') + 'F' : '?' : 'F', v ? 3.5 : 7.2, v ? y + 1.75 : y, v ? .66 : .72, 1, { c: Cp.C.FE });
        });
      }
    });
    const N = v => v === .5 ? ['réduite de moitié', 'cut in half'] : [['', '', 'doublée', 'triplée', 'multipliée par 4', '', 'multipliée par 6'][v], ['', '', 'doubled', 'tripled', 'multiplied by 4', '', 'multiplied by 6'][v]];
    function dire(S) { const c = V[k], P = [], Q = []; if (c[0] !== 1) { P.push(`la première charge est ${N(c[0])[0]}`); Q.push(`the first charge is ${N(c[0])[1]}`); } if (c[1] !== 1) { P.push(`la deuxième charge est ${N(c[1])[0]}`); Q.push(`the second charge is ${N(c[1])[1]}`); } if (c[2] !== 1) { P.push(`la distance est ${N(c[2])[0]}`); Q.push(`the distance is ${N(c[2])[1]}`); }
      const j = (A, e) => { const s = A.length > 1 ? A.slice(0, -1).join(', ') + e + A[A.length - 1] : A[0]; return s[0].toUpperCase() + s.slice(1); }; S.dit(j(P, ' et ') + `. Que devient F?${bons ? ` Réussites : ${bons}.` : ''}`, j(Q, ' and ') + `. What happens to F?${bons ? ` Correct so far: ${bons}.` : ''}`); }
    const R = Dc.reponse(root, ['La nouvelle force vaut', 'The new force is'], ['× F', '× F'], () => mult(V[k]), .015, () => { if (!S.vu) { S.vu = 1; bons++; S.peindre(); } const c = V[k], h = M(c[0] || 1) || '1', q = [h, M(c[1]) || '1', M(c[2]) || '1']; const t = `${q[0]} × ${q[1]} ÷ ${q[2] === '½' ? '(½)' : q[2]}² = ${frac(c)}.`; return [t, t]; }, ['Multiplie les deux changements des charges, puis divise par le carré du changement de la distance.', 'Multiply the two charge changes, then divide by the square of the distance change.']);
    dire(S);
  }
};
