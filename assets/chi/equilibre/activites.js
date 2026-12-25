const ACTIVITES = {
  /* water carried from tub A to tub B and back: a share a of A, a share b of B at each turn */
  bacs(root) {
    const O = Eq.labo(root), _ = Eq._, pc = v => v + (LG === 'en' ? '%' : '\u00a0%'); let H, tour, geste = 0, dir = 0, auto = false;
    const A = Ch.curseur(O.z, ['Gobelet de A vers B', 'Cup from A to B'], 5, 50, 5, 40, pc, neuf), B = Ch.curseur(O.z, ['Gobelet de B vers A', 'Cup from B to A'], 5, 50, 5, 20, pc, neuf), S = Ch.choix(O.r, [['tout dans A', 'all in A'], ['tout dans B', 'all in B'], ['moitié, moitié', 'half and half']], 0, neuf);
    O.b.append(bouton('', bi('Un tour', 'One turn'), () => { auto = false; pas(); }), bouton('', bi('Vingt tours', 'Twenty turns'), () => { auto = true; pas(); }));
    const d = Ch.anime(O.c, 18, 8.4, (d, t, dt) => {
      const v = d.v; if (geste > 0) { geste = Math.max(0, geste - dt * (auto ? 6 : .9)); if (!geste) { if (auto && H.length < 25) pas(); else bilan(); } }
      const n = H.length, avant = H[n - 2] || H[n - 1], q = H[n - 1], k = geste ? 1 - geste : 1, a = L(avant, q, k), ga = avant * A.v / 100, gb = (100 - avant) * B.v / 100, y = v ? .9 : -3.1, h = v ? 2.8 : 4.4, w = v ? 3.4 : 3.6, X = v ? [-2.7, 2.7] : [-6.6, -1.4];
      [a, 100 - a].forEach((z, i) => { D.plaque(X[i], y + h / 2, w, h, 'rgba(255,255,255,.6)', 1, .4); D.plaque(X[i], y + h * z / 200, w, Math.max(.04, h * z / 100), i ? '#ee9a6b' : '#6fb6ee', 1, .4); Eq.bocal(X[i], y, w, h); D.big('AB'[i], X[i], y - .45, .5, 1); D.big(Ch.nombre(z, 0) + ' L', X[i], y + h * .5, .5, 1, { note: false }); });
      if (geste) for (const [s, g] of [[1, ga], [-1, gb]]) { const u = s > 0 ? k : 1 - k, r = .25 + .035 * Math.min(20, g); D.ball(s > 0 ? '#1f55e0' : '#c2460e', L(X[0], X[1], u), y + h + .5 + .8 * Math.sin(Math.PI * k) * (s > 0 ? 1 : .35), r * .7, 1, ''); }
      const G = D.graphe({ x: v ? .5 : 5.6, y: v ? -2.55 : -.1, w: v ? 7.8 : 5.4, h: v ? 2.7 : 4.8, xmax: 24, ymax: 100, xs: [0, 8, 16, 24], ys: [0, 50, 100], xt: _('Tours', 'Turns'), yt: _('Litres', 'Litres'), size: .38 }); G.axes(); if (n > 1) { G.trace(H.map((z, i) => [i, z]), '#1f55e0', 24); G.trace(H.map((z, i) => [i, 100 - z]), '#c2460e', 24); } H.forEach((z, i) => { G.point(i, z, '#1f55e0', 1, .1); G.point(i, 100 - z, '#c2460e', 1, .1); });
      if (!v) { const z = H[n - 1]; D.big(_('A → B : ', 'A → B: ') + Ch.nombre(z * A.v / 100, 1) + ' L', -4, 3.75, .42, 1, { c: '#1f55e0' }); D.big(_('B → A : ', 'B → A: ') + Ch.nombre((100 - z) * B.v / 100, 1) + ' L', -4, 3.1, .42, 1, { c: '#c2460e' }); }
    }, [10, 11]);
    function pas() { if (geste || H.length > 24) return; const a = H[H.length - 1]; H.push(a - a * A.v / 100 + (100 - a) * B.v / 100); geste = 1; }
    function bilan() { const n = H.length, a = H[n - 1], fin = 100 * B.v / (A.v + B.v), g = a * A.v / 100; Math.abs(a - fin) < .6 ? O.dis(`Équilibre : chaque gobelet porte ${Ch.nombre(g, 1)} L. Il y a ${Ch.nombre(a, 0)} L dans A et ${Ch.nombre(100 - a, 0)} L dans B. ${A.v === B.v ? 'Les gobelets sont pareils, donc les bacs aussi.' : 'Les gobelets portent autant, mais les bacs ne sont pas pareils.'}`, `Equilibrium: each cup carries ${Ch.nombre(g, 1)} L. There are ${Ch.nombre(a, 0)} L in A and ${Ch.nombre(100 - a, 0)} L in B. ${A.v === B.v ? 'The cups are the same, so the tubs are too.' : 'The cups carry the same amount, but the tubs are not the same.'}`, 'rien') : O.dis(`Tour ${n - 1}. Au prochain tour, A donnera ${Ch.nombre(g, 1)} L et recevra ${Ch.nombre((100 - a) * B.v / 100, 1)} L.`, `Turn ${n - 1}. At the next turn, A will give ${Ch.nombre(g, 1)} L and receive ${Ch.nombre((100 - a) * B.v / 100, 1)} L.`); }
    function neuf() { H = [[100, 0, 50][S.v]]; geste = 0; auto = false; O.dis('Où l’eau va-t-elle s’arrêter? Essaie de prédire, puis change le point de départ.', 'Where will the water settle? Try to predict, then change the starting point.'); if (d) d.peindre(); }
    H = [100]; neuf(); quandLangue(() => H.length > 1 && bilan());
  },

  /* a jar of water: evaporation follows the temperature, condensation follows the vapour. The lid can be taken off */
  bocal(root) {
    const O = Eq.labo(root), _ = Eq._, T = Ch.curseur(O.z, ['Température', 'Temperature'], 5, 60, 1, 25, v => v + ' °C'), C = Ch.choix(O.r, [['couvercle fermé', 'lid on'], ['sans couvercle', 'no lid']], 0, () => dire()); let n = 0, eau = 40, ph = 0, der = '';
    O.b.append(bouton('clair', bi('Remettre de l’eau', 'Refill with water'), () => { n = 0; eau = 40; dire(); }));
    const sat = v => 3.2 * Math.exp(.0355 * (v - 5)), d = Ch.anime(O.c, 18, 7.6, (d, t, dt) => {
      const v = d.v, ev = eau > .3 ? sat(T.v) : 0, co = n; if (C.v) { n += dt * (0 - n) * 2.5; eau = Math.max(0, eau - dt * sat(T.v) * .16); } else n += dt * (ev - co) * .55; n = Math.min(n, 26); ph += dt * ev * .09;
      const w = v ? 6 : 6.6, h = v ? 4.8 : 5.4, X = v ? 0 : -5, Y = v ? .4 : -2.9; if (C.v) bocalEau(X, Y, w, h, 40, 0, t, { partis: 40 - eau, r: .18, part: i => i >= eau ? 1 : cl(mod(t * sat(T.v) * .035 + i * .618, 1) * 6 - 5 + (i % 5 ? -2 : 0)) }); else bocalEau(X, Y, w, h, Math.max(1, Math.round(eau)), Math.min(n, eau), t, { ph, r: .18, partis: 40 - eau + Math.min(n, eau) * .5 }); if (!C.v) couvercle(X, Y + h, w, 1);
      const m = 26, x = v ? 0 : 4.6; Eq.vitesses(x, v ? -1.7 : 1.6, cl(ev / m), cl(co / m), v ? 8 : 7.4, 1, { n1: _('évaporation', 'evaporation'), n2: _('condensation', 'condensation'), e: .38 }); const e = Math.abs(ev - co) < .04 * Math.max(1, ev) && !C.v; D.pill(e ? _('équilibre', 'equilibrium') : C.v ? _('pas d’équilibre', 'no equilibrium') : ev > co ? _('la vapeur s’accumule', 'vapour builds up') : _('la vapeur redevient liquide', 'vapour turns back into liquid'), x, v ? -4.2 : -1.6, { size: .5, bg: e ? Eq.VERT : C.v ? Eq.ROUGE : Eq.OR }); const k = e ? 'e' : C.v ? eau < .4 ? 'v' : 'o' : 'm'; if (k !== der) { der = k; dire(); }
    }, [10, 11]);
    function dire() { der === 'e' ? O.dis('Les deux vitesses sont égales. Change la température : l’équilibre se défait, puis un autre s’installe.', 'The two rates are equal. Change the temperature: the equilibrium is upset, then a new one sets in.', 'rien') : der === 'v' ? O.dis('Il ne reste plus d’eau. Sans couvercle, l’équilibre n’arrive jamais.', 'No water is left. Without a lid, equilibrium never comes.') : der === 'o' ? O.dis('La vapeur s’en va, presque rien ne revient, et le niveau baisse.', 'The vapour leaves, almost nothing comes back, and the level drops.') : O.dis('Les vitesses sont différentes. Attends qu’elles se rejoignent.', 'The rates are different. Wait for them to meet.'); }
    dire(); quandLangue(dire);
  }
};
