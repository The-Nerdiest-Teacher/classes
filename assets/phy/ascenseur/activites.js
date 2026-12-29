const ACTIVITES = {
  /* a ride recorded by a scale: find the mass, the top speed and the height */
  mystere(root) {
    const R = [{ m: 50, a: .8, t1: 5, t2: 10 }, { m: 70, a: -1.5, t1: 2, t2: 6 }, { m: 80, a: 1.2, t1: 3, t2: 7 }, { m: 45, a: -.6, t1: 5, t2: 12 }], n = (q, d = 0) => Dc.nb(q, d), T = r => 2 * r.t1 + r.t2, vm = r => r.a * r.t1, D_ = r => vm(r) * (r.t1 + r.t2), P = r => r.m * 9.8;
    const acc = (r, q) => q < 0 ? 0 : q < r.t1 ? r.a : q < r.t1 + r.t2 ? 0 : q < T(r) ? -r.a : 0, haut = (r, q) => { const a = r.t1, b = a + r.t2, c = T(r); q = cl(q, 0, c); return q < a ? r.a * q * q / 2 : q < b ? r.a * a * a / 2 + vm(r) * (q - a) : r.a * a * a / 2 + vm(r) * r.t2 + vm(r) * (q - b) - r.a * (q - b) ** 2 / 2; };
    let rep = []; const S = Dc.sim(root, {
      cadre: [19, 8.4], tel: [10.6, 12.4], nom: ['Le graphique de la lecture d’une balance pendant un trajet, et la cabine cachée', 'The graph of the reading of a scale during a ride, and the hidden cabin'],
      boutons: { film: [['Voir le film du trajet', 'Watch the film of the ride'], S => { S.vu = 1; S.dit('…', '…'); S.zero(true); }], autre: [['Un autre trajet', 'Another ride'], S => { S.n = (S.n + 1) % R.length; S.vu = 0; S.zero(); rep.forEach(r => r.vide()); dire(S); }] }, etat: { n: 0, vu: 0 }, langue: S => S.vu && !S.marche ? bilan(S) : dire(S),
      tic: S => { const r = R[S.n]; if (S.t * 2 >= T(r) + 1.6) { S.t = (T(r) + 1.6) / 2; S.marche = false; bilan(S); } },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, r = R[S.n], p = P(r), f = r.m * Math.abs(r.a), q = S.vu ? S.t * 2 - .8 : -.8, x = v ? 0 : b.l + 3.3, y = v ? b.h - 3.1 : 0, w = v ? 7 : 6.2, h = v ? 5.8 : 8, z = v ? 1.4 : 1.7, h0 = r.a < 0 ? Math.ceil(-D_(r) / 3) * 3 : 0;
        const y0 = y - (v ? 1.35 : 1.9); Dy.puits(x, y, w, h, y0, h0 + haut(r, q), z, 1, { f: () => Dy.cabine(x, y0, z, { lecture: n(Math.round(p + r.m * acc(r, q))) + ' N', qui: [2, 5, 3, 4][S.n] }) }); if (!S.vu) { D.plaque(x, y, w, h, '#59607a', .93, .3); D.big('?', x, y, 2.6, 1, { c: '#ffffff', w: 800, note: false }); }
        const G = Dc.graphe({ x: v ? .55 : b.r - 6.1, y: v ? b.b + 3.05 : -.2, w: v ? 8.2 : 9.6, h: v ? 3.9 : 5.8, xmin: -.8, xmax: T(r) + .8, ymin: p - f * 1.7, ymax: p + f * 1.7, xs: [0, r.t1, r.t1 + r.t2, T(r)], ys: [p - f, p, p + f].map(e => Math.round(e)), fx: String, fy: e => n(e), xt: 't (s)', yt: 'F~N~ (N)', size: .42 }), a = p + r.m * r.a, c = p - r.m * r.a, L_ = [[-.8, p], [0, p], [0, a], [r.t1, a], [r.t1, p], [r.t1 + r.t2, p], [r.t1 + r.t2, c], [T(r), c], [T(r), p], [T(r) + .8, p]];
        G.axes(1); G.trace(L_, Dc.C.FN, 99, S.vu ? .3 : 1, { w: .13 }); if (S.vu) G.trace(L_, Dc.C.FN, q, 1, { w: .14, bout: 1 });
      }
    });
    const cal = (a, b) => () => { const r = R[S.n]; return [a(r), b(r)]; };
    rep = [
      Dc.reponse(root, ['Masse :', 'Mass:'], ['kg', 'kg'], () => R[S.n].m, .015, cal(r => `À l’arrêt, F~N~ = mg. Donc, m = ${n(P(r))} ÷ 9,8 = ${r.m} kg.`, r => `At rest, F~N~ = mg. So m = ${n(P(r))} ÷ 9.8 = ${r.m} kg.`), ['Que montre la balance quand la cabine est arrêtée?', 'What does the scale show when the cabin is at rest?']),
      Dc.reponse(root, ['Vitesse au milieu du trajet (− vers le bas) :', 'Velocity in the middle of the ride (− for down):'], ['m/s', 'm/s'], () => vm(R[S.n]), .02, cal(r => `a = (${n(Math.round(P(r) + r.m * r.a))} − ${n(P(r))}) ÷ ${r.m} = ${n(r.a, 2)} m/s². Pendant ${r.t1} s : v = ${n(vm(r), 1)} m/s.`, r => `a = (${n(Math.round(P(r) + r.m * r.a))} − ${n(P(r))}) ÷ ${r.m} = ${n(r.a, 2)} m/s². For ${r.t1} s: v = ${n(vm(r), 1)} m/s.`), ['Trouve d’abord l’accélération de la première phase, puis l’aire.', 'First find the acceleration of the first phase, then the area.']),
      Dc.reponse(root, ['Déplacement (− vers le bas) :', 'Displacement (− for down):'], ['m', 'm'], () => D_(R[S.n]), .02, cal(r => { const e = vm(r) * r.t1 / 2, k = vm(r) * r.t2; return `Deux triangles de ${n(e, 1)} m et un rectangle de ${n(k, 1)} m : ${n(D_(r), 1)} m.`; }, r => { const e = vm(r) * r.t1 / 2, k = vm(r) * r.t2; return `Two triangles of ${n(e, 1)} m and a rectangle of ${n(k, 1)} m: ${n(D_(r), 1)} m.`; }), ['Trace le graphique de la vitesse : un triangle, un rectangle, un triangle.', 'Sketch the velocity graph: a triangle, a rectangle, a triangle.'])
    ];
    function dire(S) { S.dit(`Trajet ${S.n + 1} sur ${R.length}. La cabine part de l’arrêt. Lis les trois paliers et les temps, puis réponds.`, `Ride ${S.n + 1} of ${R.length}. The cabin starts at rest. Read the three levels and the times, then answer.`); }
    function bilan(S) { const r = R[S.n], d = Math.abs(D_(r)); S.dit(`La cabine a ${r.a > 0 ? 'monté' : 'descendu'} : ${n(d)} m, soit ${n(d / 3)} étages. Compare avec ton calcul.`.replace('a monté', 'est montée').replace('a descendu', 'est descendue').replace(' : ', ' de '), `The cabin went ${r.a > 0 ? 'up' : 'down'} ${n(d)} m, or ${n(d / 3)} floors. Compare with your calculation.`); }
    dire(S);
  },

  /* program a ride of 60 m, comfortable and fast */
  programme(root) {
    const BUT = 60, TOL = .3, n = (q, d = 1) => Dc.nb(q, d), T = S => 2 * S.t1 + S.t2, vm = S => S.a * S.t1, H = S => vm(S) * (S.t1 + S.t2);
    const acc = (S, q) => q < 0 || q >= T(S) ? 0 : q < S.t1 ? S.a : q < S.t1 + S.t2 ? 0 : -S.a, vit = (S, q) => q <= 0 || q >= T(S) ? 0 : q < S.t1 ? S.a * q : q < S.t1 + S.t2 ? vm(S) : S.a * (T(S) - q), haut = (S, q) => { q = cl(q, 0, T(S)); const a = S.t1, b = a + S.t2; return q < a ? S.a * q * q / 2 : q < b ? vm(S) * (a / 2 + q - a) : H(S) - S.a * (T(S) - q) ** 2 / 2; };
    const S = Dc.sim(root, {
      cadre: [19, 9.4], tel: [10.6, 14.4], nom: ['Une cabine d’ascenseur, un étage à atteindre, et les graphiques du poids apparent et de la vitesse', 'An elevator cabin, a floor to reach, and the graphs of apparent weight and velocity'],
      curseurs: { a: { nom: ['Accélération', 'Acceleration'], min: .4, max: 1.6, pas: .1, val: 1.2, u: 'm/s²', d: 1 }, t1: { nom: ['Durée du départ et du freinage', 'Duration of the start and of the braking'], min: 1, max: 10, pas: .5, val: 3, u: 's', d: 1 }, t2: { nom: ['Durée à vitesse constante', 'Duration at constant speed'], min: 0, max: 30, pas: .1, val: 10, u: 's', d: 1 } },
      boutons: { partir: [['Partir', 'Go'], S => { S.fini = 0; S.dit('…', '…'); S.zero(true); }] }, etat: { fini: 0, best: 0 }, change: S => { S.fini = 0; S.zero(); dire(S); }, langue: S => S.fini ? bilan(S) : dire(S),
      tic: S => { if (S.t * 2.5 >= T(S)) { S.t = T(S) / 2.5; S.marche = false; S.fini = 1; const ok = Math.abs(H(S) - BUT) <= TOL && S.a / 9.8 <= .1; if (ok && (!S.best || T(S) < S.best)) S.best = T(S); bilan(S); } },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, q = S.t * 2.5, y = haut(S, q), x = v ? b.l + 1.9 : b.l + 2.6, y0 = v ? 1.0 : b.b + .7, k = (v ? 5.7 : 7.9) / 72, W = v ? 2.6 : 3.4;
        D.plaque(x, y0 + 36 * k, W, 72 * k, '#dfe5f0', 1, .08); for (let i = 0; i <= 24; i++) D.ligne([[x - W / 2, y0 + i * 3 * k], [x + W / 2, y0 + i * 3 * k]], i % 5 ? '#bcc6d8' : '#7d879c', i % 5 ? .03 : .05, 1); for (const e of [15, 30, 45]) D.big(e + ' m', x - W / 2 + .1, y0 + e * k + .22, .36, 1, { al: 'left', c: '#59607a', w: 600 });
        D.plaque(x, y0 + BUT * k, W + .5, .12, '#12884f', 1, .02); D.big('60 m', x + W / 2 + .35, y0 + BUT * k + .02, .46, 1, { al: 'left', c: '#12884f', w: 800 }); D.ligne([[x, y0 + 72 * k], [x, y0 + Math.min(y, 70) * k + .8]], '#23222e', .05, 1); const yc = y0 + Math.min(y, 70) * k; D.plaque(x + .15, yc + .42, 1.05, .9, '#59607a', 1, .06); D.plaque(x + .15, yc + .42, .9, .75, '#eef2f9', 1, .04); Dc.face(x + .15, yc + .06, .36, { qui: 2, ombre: 0 });
        /* the reading in % of the weight, then the velocity */
        const F = 100 * (1 + acc(S, S.marche || S.fini ? q : -1) / 9.8), M = Math.max(12, Math.ceil(T(S) / 6) * 6), pas = M > 40 ? 10 : M > 24 ? 6 : 4, xs = []; for (let i = 0; i <= M; i += pas) xs.push(i); const gw = v ? 8.0 : 10.4, gx = v ? .65 : b.r - gw / 2 - .75, z = .42;
        const G = Dc.graphe({ x: gx, y: v ? -1.7 : 2.15, w: gw, h: v ? 2.3 : 3.0, xmin: 0, xmax: M, ymin: 80, ymax: 120, xs, ys: [90, 100, 110], fx: String, fy: e => e + ' %'.replace(' ', Dc.tr('\u00a0', '')), xt: '', yt: Dc.tr('poids apparent', 'apparent weight'), size: z }), V = Dc.graphe({ x: gx, y: v ? -5.4 : -2.35, w: gw, h: v ? 2.3 : 3.0, xmin: 0, xmax: M, ymin: 0, ymax: Math.max(4, Math.ceil(vm(S) * 1.15)), xs, ys: [0, 2, 4, 6, 8, 10, 12, 14, 16].filter(e => e <= Math.max(4, Math.ceil(vm(S) * 1.15)) && (vm(S) < 7 || e % 4 === 0)), fx: String, xt: 't (s)', yt: 'v (m/s)', size: z });
        G.axes(1); V.axes(1); for (const e of [90, 110]) G.trace([[0, e], [M, e]], '#d8322a', 99, .85, { w: .06, tirets: 1 }); const A = S.a / .098, L_ = [[0, 100], [0, 100 + A], [S.t1, 100 + A], [S.t1, 100], [S.t1 + S.t2, 100], [S.t1 + S.t2, 100 - A], [T(S), 100 - A], [T(S), 100], [M, 100]].filter((e, i, l) => !i || e[0] >= l[i - 1][0]); const go = S.marche || S.fini;
        G.trace(L_, Dc.C.FN, 99, go ? .25 : .55, { w: .1 }); V.trace(e => vit(S, e), Dc.C.v, 99, go ? .25 : .55, { w: .1, n: 400 }); if (go) { G.trace(L_, Dc.C.FN, q, 1, { w: .13, bout: 1 }); V.aire(e => vit(S, e), 0, q, Dc.C.d, 1, '', { fort: .3 }); V.trace(e => vit(S, e), Dc.C.v, q, 1, { w: .13, bout: 1, n: 200 }); Dc.lab(n(y) + ' m', x + .15, yc - .42, 1, '#c4ecd2', .44); }
        if (v) { D.carte(2.35, 3.3, 5.2, 2.7, 1); D.big(Dc.tr('vitesse maximale', 'greatest speed'), 2.35, 4.05, .42, 1, { c: '#59607a', w: 650 }); Dc.eq([n(S.a) + ' × ' + n(S.t1) + ' = ', { t: n(vm(S)) + ' m/s', c: Dc.C.v, w: 800 }], 2.35, 2.95, .52, 1); } if (S.best) Dc.lab(Dc.tr('Meilleur temps : ', 'Best time: ') + n(S.best) + ' s', v ? 2.35 : gx + 2.6, v ? 5.6 : b.h - .55, 1, '#ffe7ad', .46);
      }
    });
    function dire(S) { S.dit(`Règle le trajet, puis pars. Le freinage dure aussi longtemps que le départ. L’aire sous la courbe de la vitesse doit valoir ${BUT} m.`, `Set the ride, then go. The braking lasts as long as the start. The area under the velocity curve must be ${BUT} m.`); }
    function bilan(S) {
      const h = H(S), e = h - BUT, tr = S.a / .098, ok = Math.abs(e) <= TOL, conf = S.a / 9.8 <= .1, t = n(T(S)), hh = n(h), v = n(vm(S));
      if (ok && conf) return S.dit(`Arrêt à ${hh} m en ${t} s, et tout le monde reste entre 90 % et 110 % de son poids.${T(S) <= 16.55 ? ' C’est presque le meilleur temps possible avec ce confort : la cabine accélère, puis freine presque aussitôt.' : ' Peux-tu aller plus vite? Pense à ce qui limite l’accélération.'}`, `Stopped at ${hh} m in ${t} s, and everyone stays between 90% and 110% of their weight.${T(S) <= 16.55 ? ' This is almost the best time possible with this comfort: the cabin accelerates, then brakes almost at once.' : ' Can you go faster? Think about what limits the acceleration.'}`);
      if (ok) return S.dit(`Bon étage, mais les gens pèsent jusqu’à ${n(100 + tr, 0)} % de leur poids. Quelle est la plus grande accélération permise?`, `Right floor, but people weigh up to ${n(100 + tr, 0)}% of their weight. What is the greatest acceleration allowed?`);
      S.dit(`La cabine s’arrête à ${hh} m, soit ${n(Math.abs(e))} m trop ${e > 0 ? 'haut' : 'bas'}. À ${v} m/s, combien de secondes faut-il ${e > 0 ? 'enlever' : 'ajouter'} au milieu?${conf ? '' : ' De plus, le départ est trop brusque.'}`, `The cabin stops at ${hh} m, ${n(Math.abs(e))} m too ${e > 0 ? 'high' : 'low'}. At ${v} m/s, how many seconds must you ${e > 0 ? 'remove from' : 'add to'} the middle?${conf ? '' : ' Also, the start is too sudden.'}`);
    }
    dire(S);
  }
};
