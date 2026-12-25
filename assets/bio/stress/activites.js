/* ACTH, cortisol and adrenaline over a few hours; 1 = the usual level. One second here = 5 minutes */
const ACTIVITES = {
  axe: r => H.simu(r, {
    nom: ['Simulation : la réponse au stress', 'Simulation: the stress response'], taille: [20, 9], tel: [11.4, 14.6], avance: 1, etat: { K: 1, F: 1, A: .1, s: 0, e: 0, x: 0, r: 0, h: [], n: 0 },
    reglages: [{ id: 'p', nom: ['Comprimés de prednisone', 'Prednisone tablets'], min: 0, max: 2, pas: 1, v: 0, lu: v => [['aucun', 'petite dose', 'forte dose'][v], ['none', 'small dose', 'large dose'][v]] }],
    boutons: [{ id: 's', nom: ['Sursauter', 'Get a fright'], fait: E => { E.s = 1; } }, { id: 'e', nom: ['Passer un examen de 2 heures', 'Write a 2-hour exam'], fait: E => { E.e = 120; } }],
    pas(dt, V, E) {
      const P = [0, 1.1, 2.6][V.p], un = () => { const q = 1 + 2.6 * E.s + (E.e > 0 ? 2.4 : 0), but = Math.min(6, q * 2 / (1 + (E.F + P) ** 2) * (P ? .8 : 1)); E.K += (but - E.K) / 9; E.F += (E.K - E.F) / 26; E.A += (.1 + 3.4 * E.s + (E.e > 0 ? .9 : 0) - E.A) / 1.6; E.s *= .8; if (E.s < .01) E.s = 0; E.e = Math.max(0, E.e - 1); E.x++; if (E.x % 2 === 0) E.h.push([E.x, E.A, E.K, E.F]); while (E.h.length && E.h[0][0] < E.x - 240) E.h.shift(); };
      if (!E.n) { E.n = 1; for (let i = 0; i < 240; i++) un(); } E.r += dt * 5; while (E.r >= 1) { E.r--; un(); }
    },
    dessin(t, V, E) {
      const v = D.v, hx = v ? -3.4 : -7.6, hy = v ? 5.1 : 2.3, ax = v ? -3.4 : -7.6, ay = v ? 1.3 : -2.3, c = [SCK, SCA, SCC]; const P = [0, 1.1, 2.6][V.p], fre = cl((E.F + P - .9) / 1.6); H.halo(hx, hy, 2.4, '#ff8a1e', .5 * cl(E.s + (E.e > 0 ? .7 : 0))); H.mod('hypophyse', hx, hy, v ? .85 : 1.0, 1); H.halo(ax, ay, 2.6, SCA, .5 * cl(E.A / 2)); H.mod('surrenale', ax, ay, v ? .95 : 1.05, 1);
      const x1 = hx - .4, n = Math.round(cl(E.K / 2.2) * 7 + .6); for (let i = 0; i < 8; i++) { const k = (t * .4 + i / 8) % 1; D.ball(SCK, x1 + .22 * Math.sin(i * 2.4), L(hy - (v ? 1.2 : 1.45), ay + 1.2, k), .13, (i < n ? 1 : 0) * Math.min(1, k * 7, (1 - k) * 7), ''); } const m = Math.round(cl(E.F / 2.2) * 6 + .4); for (let i = 0; i < 7; i++) { const k = (t * .35 + i / 7) % 1; stero(ax + 1.6 + 1.7 * k, ay + .3 * Math.sin(i * 2), .36, (i < m ? 1 : 0) * Math.min(1, k * 7, (1 - k) * 6)); }
      if (fre > .02) { H.fleche([[ax + 2.0, ay + 1.0], [ax + 2.5, (ay + hy) / 2 + .3], [hx + 1.2, hy - .7]], 1, SFR, L(.05, .2, fre), L(.35, 1, fre)); H.disque(hx + 1.6, hy - .95, .32, SFR, fre); D.big('−', hx + 1.6, hy - .95, .55, fre, { c: '#fff', w: 800, note: false }); }
      const b = v ? [[.6, 'ACTH', E.K, SCK], [2.5, _('adrénaline', 'adrenaline'), E.A + .5, SCA], [4.4, 'cortisol', E.F + P, SCC]] : [[-3.6, 'ACTH', E.K, SCK], [-1.9, _('adrénal.', 'adren.'), E.A + .5, SCA], [-.2, 'cortisol', E.F + P, SCC]]; b.forEach(([X, nom, q, col], i) => { const Y = v ? 3.1 : -.1, h = v ? 4.0 : 5.6; H.niveau(X, Y, .5, h, cl(q / 3.6, .03, .97), 1, { zone: [.12, .42], c: col }); H.mot(nom, X, Y + h / 2 + .45, v ? .36 : .4); }); if (P) pil_(_('avec la prednisone', 'with prednisone'), v ? 3.6 : -1.9, v ? .45 : -3.45);
      function pil_(s, x, y) { D.pill(s, x, y, { size: .36, bg: '#e8dcff', fg: '#4a1d96' }); }
      const Q = D.graphe({ x: v ? .2 : 5.2, y: v ? -3.7 : .1, w: v ? 9.4 : 6.7, h: v ? 5.2 : 5.8, xmin: -240, xmax: 0, ymin: 0, ymax: 4.4, xs: [-240, -120, 0], fx: q => q ? (LG === 'en' ? `${-q / 60} h ago` : `il y a ${-q / 60} h`) : _('maintenant', 'now'), ys: [1], fy: () => '', size: .4, yt: _('Quantité dans le sang', 'Amount in the blood') }); Q.axes(1); for (const i of [1, 2, 3]) { const h = E.h.map(q => [q[0] - E.x, Math.min(4.3, q[i])]).filter(q => q[0] <= 0); if (h.length > 1) Q.trace(h, [SCA, SCK, SCC][i - 1], 0); }
    },
    dit(V, E) {
      const P = V.p; if (P && E.K < .75) return ['<b>L’ACTH est basse.</b> Le médicament freine l’hypophyse comme le ferait le cortisol, et la surrénale fabrique moins de son propre cortisol.', '<b>ACTH is low.</b> The medicine slows the pituitary gland just as cortisol would, and the adrenal gland makes less of its own cortisol.'];
      if (E.A > 1.4) return ['L’adrénaline monte en quelques secondes. Le cortisol n’a presque pas encore bougé.', 'Adrenaline rises within seconds. Cortisol has hardly moved yet.']; if (E.e > 0) return E.F > 1.35 ? ['L’examen dure. Le cortisol est monté, et il freine déjà l’ACTH.', 'The exam goes on. Cortisol has risen, and it is already slowing ACTH.'] : ['L’examen commence. L’ACTH monte, puis le cortisol la suit.', 'The exam is starting. ACTH rises, then cortisol follows.'];
      if (E.F > 1.12) return ['L’adrénaline est déjà redescendue, mais le cortisol reste plus haut que d’habitude pendant un moment.', 'Adrenaline has already come back down, but cortisol stays higher than usual for a while.']; return ['Tout est calme : les trois hormones sont à leur taux habituel.', 'All is calm: the three hormones are at their usual level.'];
    }
  })
};
