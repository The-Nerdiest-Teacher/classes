const VTmil = (x, d, sep, dec) => { const [a, b] = Math.abs(x).toFixed(d).split('.'); return (x < 0 ? '−' : '') + a.replace(/\B(?=(\d{3})+$)/g, sep) + (b ? dec + b : ''); }, VTfr = (x, d = 0) => VTmil(x, d, '\u00a0', ','), VTen = (x, d = 0) => VTmil(x, d, ',', '.');

const ACTIVITES = {
  /* a trip to plan with the graph: the area must equal the distance of the station, and nobody may lose their balance */
  station(root) {
    const DIS = [600, 900, 1200], VIT = [12, 16, 20], LIM = 1.35, dst = S => DIS[S.n], V = S => VIT[S.m], tot = S => S.t1 + S.t2 + S.t3, plan = S => V(S) * (S.t2 + (S.t1 + S.t3) / 2), a1 = S => V(S) / S.t1, a3 = S => V(S) / S.t3, dur = S => a1(S) > LIM || a3(S) > LIM, P_ = S => [[0, 0], [S.t1, V(S)], [S.t1 + S.t2, V(S)], [tot(S), 0]];
    const lieu = (S, T) => { const v = V(S), a = S.t1, b = a + S.t2, c = b + S.t3; T = cl(T, 0, c); return T <= a ? v * T * T / 2 / a : T <= b ? v * a / 2 + v * (T - a) : v * a / 2 + v * S.t2 + v * (T - b) - v * (T - b) ** 2 / 2 / S.t3; };
    const dire = S => {
      S.bouton_part.disabled = dur(S) || S.marche; const D0 = dst(S), e = Math.round(plan(S) - D0), n = Math.abs(e), v = V(S);
      if (dur(S)) { const d = a1(S) > LIM; return S.dit(`${d ? 'Au démarrage' : 'Au freinage'}, l’accélération serait de ${VTfr(d ? a1(S) : a3(S), 2)} m/s². Au-dessus de 1,35 m/s², des gens debout tomberaient : allonge cette partie.`, `${d ? 'While speeding up' : 'While braking'}, the acceleration would be ${VTen(d ? a1(S) : a3(S), 2)} m/s². Above 1.35 m/s², people who are standing would fall: make this part longer.`); }
      if (S.marche) return S.dit('L’aire verte se remplit pendant que le métro avance.', 'The green area fills up while the train moves.');
      if (!S.fini) return S.dit(`La station est à ${VTfr(D0)} m. Règle les trois durées, puis calcule l’aire avant de partir.`, `The station is ${VTen(D0)} m away. Set the three times, then calculate the area before you leave.`);
      if (n <= 5) { const m = D0 / 20 + 15, b = tot(S) - m; return S.dit(`Arrêt réussi : ${VTfr(plan(S))} m en ${tot(S)} s. ` + (b > .9 ? `On peut faire ce trajet en ${VTfr(m)} s sans faire tomber personne. Comment?` : 'Il est difficile de faire plus vite sans faire tomber personne.'), `The train stops at the station: ${VTen(plan(S))} m in ${tot(S)} s. ` + (b > .9 ? `This trip can be done in ${VTen(m)} s without anyone falling. How?` : 'It is hard to go faster without anyone falling.')); }
      e < 0 ? S.dit(`Le métro s’arrête ${n} m trop tôt. À ${v} m/s, combien de secondes de plus faut-il à vitesse constante?`, `The train stops ${n} m too early. At ${v} m/s, how many more seconds at constant velocity does it need?`) : S.dit(`Le métro s’arrête ${n} m trop loin. À ${v} m/s, combien de secondes à vitesse constante faut-il enlever?`, `The train stops ${n} m too far. At ${v} m/s, how many seconds at constant velocity must you take away?`);
    };
    const S_ = Dc.sim(root, {
      cadre: [18, 9.8], tel: [10.8, 13.6], nom: ['Un métro entre deux stations et, dessous, le graphique vitesse-temps du trajet', 'A subway train between two stations and, below, the velocity–time graph of the trip'],
      choix: { n: { nom: ['Distance de la station', 'Distance to the station'], options: DIS.map(x => [Dc.nb(x, 0) + ' m', Dc.nb(x, 0) + ' m']), val: 1 }, m: { nom: ['Vitesse maximale', 'Maximum velocity'], options: VIT.map(x => [x + ' m/s', x + ' m/s']), val: 1 } },
      curseurs: { t1: { nom: ['Durée du démarrage', 'Time spent speeding up'], min: 10, max: 30, pas: 1, val: 20, u: 's' }, t2: { nom: ['Durée à vitesse constante', 'Time at constant velocity'], min: 0, max: 95, pas: 1, val: 20, u: 's' }, t3: { nom: ['Durée du freinage', 'Time spent braking'], min: 10, max: 30, pas: 1, val: 20, u: 's' } },
      boutons: { part: [['Faire partir le métro', 'Start the train'], S => { S.T = 0; S.fini = 0; S.zero(true); dire(S); }] }, etat: { T: 0, fini: 0 },
      change: S => { S.T = 0; S.fini = 0; S.zero(); R.vide(); dire(S); }, debut: dire, langue: dire, tic: (S, dt) => { S.T = Math.min(tot(S), S.T + dt * tot(S) / 8); if (S.T >= tot(S)) { S.marche = false; S.fini = 1; dire(S); } },
      dessin(d, S) {
        const v = d.v, C = Dc.C, P = Dc.P, q = v ? { y: 5.4, w: 10.6, h: 2.5, e: .00705, x0: -4.2, H: .42, pas: 400 } : { y: 3.42, w: 17.8, h: 2.65, e: .0118, x0: -7.02, H: .5, pas: 200 }, X = m => q.x0 + m * q.e, D0 = dst(S), u = lieu(S, S.T), v0 = V(S), ch = tot(S), z = v ? .48 : .54;
        Dc.vue(0, q.y, q.w, q.h, 1, (w, h) => { const y = .12; VTbande(w, h, X, y, q.e, u, q.H, { gares: [[-150, 14], [D0 - 150, D0 + 14]] }); D.ligne([[X(D0), y + .02], [X(D0), y + q.H * 1.75]], '#d8322a', .07, 1); D.ball_([X(D0), y + q.H * 1.85], .11, '#d8322a', 1); for (let m = 0; m <= 1200; m += q.pas) { D.ligne([[X(m), y - .1], [X(m), y - .26]], '#c8cfdd', .04, 1); D.big(Dc.nb(m, 0) + (m === 1200 ? ' m' : ''), X(m), y - .55, v ? .42 : .44, 1, { c: '#e6eaf2', w: 600, note: false }); } if (u * q.e > .3) Dc.vec(X(0), y - (v ? 1.02 : 1.08), u * q.e, 0, C.d, { w: .15 }); });
        const M = ch < 77 ? 80 : ch < 117 ? 120 : 160, xs = []; for (let i = 0; i <= M; i += M > 100 && v ? 40 : 20) xs.push(i); const G = Dc.graphe({ x: v ? .42 : -1.55, y: v ? -2.35 : -1.88, w: v ? 8.6 : 12.4, h: v ? 6.0 : 4.4, xmin: 0, xmax: M, ymin: 0, ymax: 22, xs, ys: [0, 4, 8, 12, 16, 20], xt: Dc.tr('temps (s)', 'time (s)'), yt: Dc.tr('vitesse (m/s)', 'velocity (m/s)'), size: .46, xtx: v ? .55 : 2.72, xty: v ? -1.0 : 0 });
        const f = x => VTlin(P_(S), x), mal = '#c4231a'; G.axes(1); if (S.T > 0) G.aire(f, 0, S.T, C.d, 1, '', { fort: .36 }); G.trace(P_(S), C.v, ch, 1, { w: .15 }); if (dur(S)) { if (a1(S) > LIM) D.ligne([G.P(0, 0), G.P(S.t1, v0)], mal, .17, 1); if (a3(S) > LIM) D.ligne([G.P(S.t1 + S.t2, v0), G.P(ch, 0)], mal, .17, 1); } if (S.T > 0 && S.T < ch) D.ball(C.v, ...G.P(S.T, f(S.T)), .19, 1);
        const ac = (t_, a, x, y) => Dc.eq([t_ + ' ', { b: [{ t: (a > 0 ? '+' : '') + Dc.q(a, 2, 'm/s²'), c: Math.abs(a) > LIM ? mal : '#c25000', w: 750 }], c: Math.abs(a) > LIM ? P.rouge : P.orange }], x, y, v ? .46 : .52, 1), ya = v ? 2.45 : 1.54; ac(Dc.tr('démarrage', 'start'), a1(S), v ? -2.55 : -5.0, ya); ac(Dc.tr('freinage', 'braking'), -a3(S), v ? 2.8 : 2.0, ya);
        if (v) { Dc.ecran(Dc.q(S.T, 0, 's'), -2.6, 3.5, 1, .56, { w: 2.6 }); Dc.ecran(Dc.q(u, 0, 'm'), 2.6, 3.5, 1, .56, { w: 3.2 }); } else { Dc.ecran(Dc.q(S.T, 0, 's'), 7.25, .35, 1, .62, { w: 2.7 }); Dc.ecran(Dc.q(u, 0, 'm'), 7.25, -.85, 1, .62, { w: 2.7 }); }
      }
    });
    const R = Dc.reponse(root, ['Déplacement prévu, d’après l’aire :', 'Planned displacement, from the area:'], ['m', 'm'], () => plan(S_), .006, () => { const v = V(S_), A = v * S_.t1 / 2, B = v * S_.t2, E = v * S_.t3 / 2, g = f => `${f(A)} + ${f(B)} + ${f(E)} = ${f(plan(S_))} m`; return [`½ × ${S_.t1} × ${v} + ${S_.t2} × ${v} + ½ × ${S_.t3} × ${v} = ${g(VTfr)}.`, `½ × ${S_.t1} × ${v} + ${S_.t2} × ${v} + ½ × ${S_.t3} × ${v} = ${g(VTen)}.`]; }, ['Un triangle, un rectangle, un triangle : calcule chaque aire, puis additionne-les.', 'A triangle, a rectangle, a triangle: calculate each area, then add them.']);
  },

  /* from the slopes of a position-time graph to the heights of a velocity-time graph */
  barres(root) {
    const MOD = [{ d: 0, v: [2, 0, -1, 3] }, { d: 20, v: [-3, 1, 3, 0] }, { d: 5, v: [1, 3, -2, -2] }], moi = S => [S.v1, S.v2, S.v3, S.v4], lieu = (M, W, t) => W.reduce((d, x, i) => d + x * cl(t - 5 * i, 0, 5), M.d), ligne = (M, W) => [0, 5, 10, 15, 20].map(t => [t, lieu(M, W, t)]), VTsig = x => x > 0 ? '+' : '';
    const dire = S => {
      const M = MOD[S.n], W = moi(S), i = M.v.findIndex((x, j) => x !== W[j]), a = 5 * i, b = a + 5;
      if (S.marche) return S.dit('Le robot suit ta ligne verte. Compare sa flèche bleue avec la hauteur des barres.', 'The robot follows your green line. Compare its blue arrow with the height of the bars.');
      if (i < 0) return S.dit('Les deux lignes se superposent. La hauteur de chaque barre est la pente au-dessus d’elle, et son aire donne les mètres gagnés ou perdus.', 'The two lines match. The height of each bar is the slope above it, and its area gives the metres gained or lost.');
      const x = M.v[i], p = lieu(M, M.v, a), q = lieu(M, M.v, b);
      if (!x) return S.dit(`De ${a} s à ${b} s, la ligne grise est horizontale. Quelle est sa pente?`, `From ${a} s to ${b} s, the grey line is flat. What is its slope?`);
      if (x * W[i] < 0) return S.dit(`De ${a} s à ${b} s, la ligne grise ${x > 0 ? 'monte' : 'descend'} : le robot va dans le sens ${x > 0 ? 'positif' : 'négatif'}.`, `From ${a} s to ${b} s, the grey line goes ${x > 0 ? 'up' : 'down'}: the robot moves in the ${x > 0 ? 'positive' : 'negative'} direction.`);
      S.dit(`De ${a} s à ${b} s, la ligne grise passe de ${p} m à ${q} m. Quelle est sa pente?`, `From ${a} s to ${b} s, the grey line goes from ${p} m to ${q} m. What is its slope?`);
    };
    const cur = i => ({ nom: [`Vitesse de ${5 * i} s à ${5 * i + 5} s`, `Velocity from ${5 * i} s to ${5 * i + 5} s`], min: -3, max: 3, pas: 1, val: 0, texte: x => VTsig(x) + Dc.q(x, 0, 'm/s') });
    Dc.sim(root, {
      cadre: [18, 10.2], tel: [10.8, 14.2], nom: ['Un robot sur un trottoir, son graphique position-temps et son graphique vitesse-temps', 'A robot on a sidewalk, its position–time graph and its velocity–time graph'],
      choix: { n: { nom: ['Trajet', 'Trip'], options: [['1', '1'], ['2', '2'], ['3', '3']], val: 0 } }, curseurs: { v1: cur(0), v2: cur(1), v3: cur(2), v4: cur(3) }, boutons: { voir: [['Voir ton trajet', 'See your trip'], S => { S.T = 0; S.zero(true); dire(S); }] }, etat: { T: 0 },
      change: (S, n) => { S.T = 0; S.zero(); if (n === 'n') { S.regler_v1(0); S.regler_v2(0); S.regler_v3(0); S.regler_v4(0); } dire(S); }, debut: dire, langue: dire, tic: (S, dt) => { S.T = Math.min(20, S.T + dt * 3.5); if (S.T >= 20) { S.marche = false; dire(S); } },
      dessin(d, S) {
        const v = d.v, C = Dc.C, M = MOD[S.n], W = moi(S), T = S.T, i = Math.min(3, Math.floor(T / 5)), V = W[i], x = lieu(M, W, T), tps = [0, 5, 10, 15, 20], bon = M.v.map((q, j) => q === W[j]);
        Dc.vue(0, v ? 5.62 : 3.68, v ? 10.6 : 17.8, v ? 2.75 : 2.65, 1, (w, h) => {
          const e = v ? .318 : .54, x0 = v ? -4.75 : -8.1, X = m => x0 + m * e, y = -h / 2 + 1.05; B2.route(0, v ? .36 : .42, y, 1, { maisons: 1, pas: 6, poteaux: 0 }); for (let m = 0; m <= 30; m += 5) { D.ligne([[X(m), y - .1], [X(m), y - .28]], '#ffffff', .05, 1); D.big(m + (m === 30 && !v ? ' m' : ''), X(m), y - .76, v ? .42 : .46, 1, { c: '#ffffff', w: 650, note: false }); }
          VTrobot(X(x), y - .12, v ? .92 : 1.1, { d: x * (v ? .5 : .6), sens: V < 0 ? -1 : 1 }); if (S.marche && V) Dc.vec(X(x) + (V > 0 ? .62 : -.62) * (v ? .92 : 1.1), y + .42 * (v ? .92 : 1.1), V * (v ? .42 : .55), 0, C.v, { w: .17 });
        });
        const H = Dc.graphe({ x: v ? .45 : -4.35, y: v ? 1.55 : -1.38, w: v ? 8.5 : 7.0, h: v ? 3.6 : 4.7, xmin: 0, xmax: 21, ymin: 0, ymax: 31, xs: tps, ys: [0, 5, 10, 15, 20, 25, 30], xt: v ? '' : Dc.tr('temps (s)', 'time (s)'), yt: Dc.tr('position (m)', 'position (m)'), size: .44, xtx: .5, xty: -.98 }), G = Dc.graphe({ x: v ? .45 : 4.85, y: v ? -4.2 : -1.38, w: v ? 8.5 : 7.0, h: v ? 4.3 : 4.7, xmin: 0, xmax: 21, ymin: -3.5, ymax: 3.5, xs: tps, ys: [-3, -2, -1, 0, 1, 2, 3], xt: Dc.tr('temps (s)', 'time (s)'), yt: Dc.tr('vitesse (m/s)', 'velocity (m/s)'), size: .44, xtx: .5, xty: v ? -2.6 : -2.78 });
        H.axes(1); G.axes(1); H.trace(ligne(M, M.v), '#aab2c4', 20, 1, { w: .32 }); H.trace(ligne(M, W), C.d, 20, 1, { w: .13 });
        W.forEach((q, j) => { const a = 5 * j, c = q > 0 ? C.d : VTrose; if (q) { VTquad([G.P(a, 0), G.P(a, q), G.P(a + 5, q), G.P(a + 5, 0)], c, .3); Dc.mot(VTsig(q) + Dc.q(5 * q, 0, 'm'), G.X(a + 2.5), G.Y(Math.abs(q) < 2 ? q * 1.62 : q / 2), .44, 1, { c: q > 0 ? '#0b6b3a' : VTrose, w: 700 }); } D.ligne([G.P(a, q), G.P(a + 5, q)], C.v, .17, 1); if (j) D.ligne([G.P(a, W[j - 1]), G.P(a, q)], C.v, .05, 1, { tirets: 1 }); });
        if (T > 0) { D.ball(C.d, ...H.P(T, cl(x, 0, 31)), .18, 1); D.ball(C.v, ...G.P(T, V), .18, 1); D.ligne([H.P(T, 0), H.P(T, 31)], '#8b93a5', .045, .8, { tirets: 1 }); D.ligne([G.P(T, -3.5), G.P(T, 3.5)], '#8b93a5', .045, .8, { tirets: 1 }); }
      }
    });
  }
};
