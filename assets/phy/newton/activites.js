const ACTIVITES = {
  /* a crate of 40 kg pulled by a rope: which angle gives the largest acceleration? */
  traineau(root) {
    const m = 40, P = m * 9.8, MU = [.10, .30], n = (q, d = 0) => Dc.nb(q, d), DUREE = 2.6;
    const calc = S => { const a = Ph.rad(S.a), fx = S.f * Math.cos(a), fy = S.f * Math.sin(a), N = P - fy, vole = N <= 0, f = vole ? 0 : Math.min(MU[S.sol] * N, fx); return { fx, fy, N: Math.max(0, N), f, vole, acc: vole ? 0 : (fx - f) / m }; };
    const S = Dc.sim(root, {
      cadre: [19, 9], tel: [10.6, 14.2], nom: ['Une caisse tirée par une corde, ses forces, et un graphique de l’accélération selon l’angle', 'A crate pulled by a rope, its forces, and a graph of acceleration against angle'],
      curseurs: { f: { nom: ['Force', 'Force'], min: 100, max: 400, pas: 20, val: 200, u: 'N' }, a: { nom: ['Angle de la corde', 'Angle of the rope'], min: -40, max: 80, pas: 1, val: 45, u: '°' } },
      choix: { sol: { options: [['Neige', 'Snow'], ['Plancher de bois', 'Wooden floor']], val: 0 } },
      boutons: { tirer: [['Tirer', 'Pull'], S => { S.fini = 0; S.dit('…', '…'); S.zero(true); }], effacer: [['Effacer les essais', 'Clear the trials'], S => { S.essais = []; S.fini = 0; S.zero(); dire(S); }] }, etat: { essais: [], fini: 0 },
      change: (S, q) => { if (q === 'f') S.essais = []; S.fini = 0; S.zero(); dire(S); }, langue: S => S.fini ? bilan(S) : dire(S),
      tic: S => { if (S.t >= DUREE) { S.t = DUREE; S.marche = false; S.fini = 1; const c = calc(S); if (!c.vole) { S.essais = S.essais.filter(e => e.a !== S.a || e.sol !== S.sol); S.essais.push({ a: S.a, sol: S.sol, acc: c.acc }); } bilan(S); } },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, c = calc(S), w = v ? 10.2 : 10.0, h = v ? 7.2 : 8.6, X = v ? 0 : b.l + .2 + w / 2, Y = v ? b.h - .2 - h / 2 : 0, sy = -h / 2 + (v ? 2.5 : 3.1), t = Math.min(S.t, DUREE), dep = c.vole ? 0 : .5 * c.acc * t * t, k = (v ? 2.0 : 2.5) / 392, z = 1.9, bx = v ? -1.0 : -1.0;
        Dc.vue(X, Y, w, h, 1, () => {
          if (S.sol) { D.plaque(0, 0, w, h, '#f3ead9', 1, 0); for (let i = -4; i < 5; i++) { const x = mod(i * 2.6 - dep * 1.1 + 11.7, 23.4) - 11.7; D.plaque(x, sy + 2.6, 1.7, 2.2, '#e2d3b8', 1, .12); D.plaque(x, sy + 2.6, 1.45, 1.95, '#cfe6f7', 1, .08); } Dc.sol(sy, 'bois', 1, { dx: dep, z: 1.6 }); }
          else { Dc.ciel('jour', 1, { y: sy + 1 }); Dc.collines(sy, 1.3, 1, { dx: dep }); for (let i = 0; i < 6; i++) Dc.sapin(mod(i * 2.7 + hasard(i) - dep * .5, 16) - 8, sy + .04, .26 + .13 * hasard(i + 5), {}); Dc.sol(sy, 'neige', 1, { dx: dep, z: 1.6 }); }
          const haut = c.vole ? .9 * cl(S.t / 1.2) ** 2 + .05 * Math.sin(S.t * 5) : 0; Dc.caisse(bx, sy + haut, z, z * .74, {});
          const cx = bx, cy = sy + haut + z * .37, e = [bx + z / 2, cy], R = Ph.pol(0, 0, S.f * k, S.a); Dc.vec(...e, ...R, Dc.C.T, { w: .19 }); lab(n(S.f) + ' N', e[0] + R[0] + (S.a > 60 ? .95 : .55), e[1] + R[1] + (S.a < 0 ? -.42 : .42), '#ffe7ad'); D.ligne([e, [e[0] + 1.7, e[1]]], '#59607a', .04, .8, { tirets: 1 }); if (Math.abs(S.a) > 3) Dc.angle(...e, .95, Math.min(0, S.a), Math.max(0, S.a), Math.abs(S.a) > 14 ? Math.abs(S.a) + '°' : '', 1, { size: .42 });
          Dc.vec(cx, cy, 0, -P * k, Dc.C.Fg, { w: .19 }); lab('392 N', cx + .95, cy - P * k + .25, '#e6dcfb'); if (c.N > 1) { Dc.vec(cx, cy, 0, c.N * k, Dc.C.FN, { w: .19 }); } lab(n(Math.round(c.N)) + ' N', cx - .95, cy + Math.max(.9, c.N * k) - .1, '#d3f1f3'); if (c.f > 2) { Dc.vec(bx - z / 2, sy + .10, -c.f * k * 1.0 - .12, 0, Dc.C.Ff, { w: .19 }); } lab(n(Math.round(c.f)) + ' N', bx - z / 2 - (v ? 1.2 : 1.2), sy - .55, '#f0ddd2');
          function lab(s, x, y, bg) { Dc.lab(s, x, y, 1, bg, .44); }
        });
        /* the graph: one point for each trial */
        const gw = v ? 8.2 : 6.6, gh = v ? 4.0 : 6.0, gx = v ? .45 : b.r - gw / 2 - .55, gy = v ? b.b + 1.35 + gh / 2 : -.1, top = Math.ceil(S.f / m + .4), G = Dc.graphe({ x: gx, y: gy, w: gw, h: gh, xmin: -40, xmax: 80, ymin: 0, ymax: top, xs: [-40, -20, 0, 20, 40, 60, 80], ys: top > 6 ? [0, 2, 4, 6, 8, 10].filter(q => q <= top) : [0, 1, 2, 3, 4, 5, 6].filter(q => q <= top), xt: Dc.tr('angle (°)', 'angle (°)'), yt: 'a (m/s²)' });
        G.axes(1); for (const e of S.essais) D.ball(e.sol ? '#a0522d' : '#1f55e0', ...G.P(e.a, e.acc), .13); if (S.fini && !c.vole) D.ring(...G.P(S.a, c.acc), .24, 1, '#e86400', .07); const lx = gx + (v ? 1.6 : 1.4), ly = gy + gh / 2 + .5; D.ball('#1f55e0', lx - 2.6, ly, .12); D.big(Dc.tr('neige', 'snow'), lx - 2.3, ly, .40, 1, { al: 'left', w: 650 }); D.ball('#a0522d', lx + .2, ly, .12); D.big(Dc.tr('bois', 'wood'), lx + .5, ly, .40, 1, { al: 'left', w: 650 });
      }
    });
    function dire(S) { S.dit(`Règle l’angle, puis tire. Chaque essai laisse un point sur le graphique. Cherche le sommet pour ${n(S.f)} N.`, `Set the angle, then pull. Each trial leaves a point on the graph. Look for the top for ${n(S.f)} N.`); }
    function bilan(S) {
      const c = calc(S), but = Math.atan(MU[S.sol]) * 180 / Math.PI, E = S.essais.filter(e => e.sol === S.sol), a = n(c.acc, 2), lieu = S.sol ? ['sur le bois', 'on wood'] : ['sur la neige', 'on snow'];
      if (c.vole) return S.dit('La corde porte tout le poids : la caisse quitte le sol. Diminue la force ou l’angle.', 'The rope carries the whole weight: the crate leaves the ground. Reduce the force or the angle.');
      if (c.acc < .005) return S.dit(`La caisse ne bouge pas. En poussant vers le bas, tu augmentes la normale à ${n(c.N)} N, et le frottement suffit à la retenir.`, `The crate does not move. By pushing down, you raise the normal force to ${n(c.N)} N, and friction is enough to hold it.`);
      if (Math.abs(S.a - but) <= 3 && E.length >= 3) return S.dit(`Tu as trouvé le sommet ${lieu[0]} : ${a} m/s². L’angle parfait est de ${n(but, 1)}°. Autour de lui, la courbe est presque plate.${S.sol ? '' : ' Essaie maintenant sur le bois.'}`, `You found the top ${lieu[1]}: ${a} m/s². The perfect angle is ${n(but, 1)}°. Around it, the curve is almost flat.${S.sol ? '' : ' Now try on wood.'}`);
      if (E.length < 3) return S.dit(`À ${n(S.a)}° ${lieu[0]} : ${a} m/s². Fais au moins trois essais pour voir la forme de la courbe.`, `At ${n(S.a)}° ${lieu[1]}: ${a} m/s². Make at least three trials to see the shape of the curve.`);
      const best = E.reduce((p, q) => q.acc > p.acc ? q : p); S.dit(`À ${n(S.a)}° : ${a} m/s². Ton meilleur essai ${lieu[0]} est à ${n(best.a)}°. ${S.a > but ? 'Ici, la composante vers l’avant devient trop petite.' : 'Ici, la caisse appuie trop fort sur le sol.'}`, `At ${n(S.a)}°: ${a} m/s². Your best trial ${lieu[1]} is at ${n(best.a)}°. ${S.a > but ? 'Here, the forward component gets too small.' : 'Here, the crate presses too hard on the ground.'}`);
    }
    dire(S);
  },

  /* a curling stone that already slides east: one constant push to send it through the centre of the target */
  pierre(root) {
    const m = 20, V = 2.0, BUT = [6, 4], TOL = .22, n = (q, d = 0) => Dc.nb(q, d), acc = S => [S.f * Math.cos(Ph.rad(S.a)) / m, S.f * Math.sin(Ph.rad(S.a)) / m], place = (S, t) => { const [x, y] = acc(S); return [V * t + x * t * t / 2, y * t * t / 2]; };
    const passe = S => { let r = [9, 0]; for (let t = 0; t < 8; t += .005) { const [x, y] = place(S, t), q = Math.hypot(x - BUT[0], y - BUT[1]); if (q < r[0]) r = [q, t]; } const [x, y] = place(S, r[1]), [ax, ay] = acc(S), vx = V + ax * r[1], vy = ay * r[1]; return { d: r[0], t: r[1], cote: Math.sign(vx * (BUT[1] - y) - vy * (BUT[0] - x)) }; };
    const S = Dc.sim(root, {
      cadre: [19, 9], tel: [10.6, 11.6], nom: ['Une pierre de curling vue d’en haut, qui glisse vers l’est, et une cible au nord-est', 'A curling stone seen from above, sliding east, and a target to the north-east'],
      curseurs: { f: { nom: ['Force', 'Force'], min: 0, max: 60, pas: 1, val: 30, u: 'N' }, a: { nom: ['Direction, au nord de l’est', 'Direction, north of east'], min: 0, max: 130, pas: 1, val: 30, u: '°' } },
      boutons: { pousser: [['Pousser', 'Push'], S => { S.fini = 0; S.dit('…', '…'); S.zero(true); }], retour: [['Replacer la pierre', 'Put the stone back'], S => { S.fini = 0; S.zero(); dire(S); }] }, etat: { fini: 0, trouve: [], rate: null },
      change: S => { S.fini = 0; S.zero(); dire(S); }, langue: S => S.fini ? bilan(S) : dire(S),
      tic: S => { const p = passe(S), [x, y] = place(S, S.t), fin = p.d <= TOL ? S.t >= p.t : x > 11 || y > 6 || x < -1.5 || S.t > 7; if (fin) { if (p.d <= TOL) S.t = p.t; S.marche = false; S.fini = 1; if (p.d <= TOL) { if (!S.trouve.some(q => Math.abs(q.a - S.a) < 6)) S.trouve.push({ f: S.f, a: S.a, t: p.t }); S.rate = null; } else S.rate = { f: S.f, a: S.a, t: S.t }; bilan(S); } },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, z = v ? 1.06 : 1.36, o = v ? [b.l + 1.3, -2.4] : [b.l + 1.9, -3.05], P = ([x, y]) => [o[0] + x * z, o[1] + y * z], q = P(place(S, S.t)), r = .40 * z, [ax, ay] = acc(S), trace = (e, c, al, T) => { const L = []; for (let t = 0; t <= T + .001; t += .05) L.push(P(place(e, t))); D.ligne(L, c, .07, al); };
        Dy.piste(0, 0, 2 * b.r - .3, b.h - b.b - .3, 1, { R: 1.25 * z, cx: P(BUT)[0], cy: P(BUT)[1] }); D.ligne([P([0, 0]), P([v ? 8 : 12, 0])], '#8a93a8', .04, .7, { tirets: 1 });
        for (const e of S.trouve) trace(e, '#12884f', .55, e.t); if (S.rate && !S.marche && S.t === 0) trace(S.rate, '#8a93a8', .55, S.rate.t);
        if (S.t > 0) { trace(S, '#e86400', .9, S.t); for (let t = 0; t <= S.t; t += .4) D.ball_(P(place(S, t)), .085, '#59607a', .9); }
        Dy.pierre(...q, r, {}); const vx = V + ax * S.t, vy = ay * S.t, kv = v ? .38 : .48; Dc.vec(...q, vx * kv, vy * kv, Dc.C.v, { w: .16, nom: 'v', cote: -1, size: .5 }); if (S.f > 0) Dc.vec(...q, ...Ph.pol(0, 0, S.f * (v ? .032 : .038), S.a), Dc.C.F, { w: .19, nom: 'F', cote: 1, size: .5 });
        const X = v ? 0 : b.r - 2.95, Y = v ? b.b + 1.35 : -2.6, A = Math.hypot(ax, ay); D.carte(X, Y, v ? 9.6 : 5.0, v ? 1.7 : 2.7, 1); if (v) { Dc.eq(['a = ', { f: [n(S.f) + ' N', '20 kg'] }, ' = ', { t: n(A, 2) + ' m/s²', c: Dc.C.a, w: 800 }], X, Y, .5, 1); } else { Dc.eq(['a = ', { f: [n(S.f) + ' N', '20 kg'] }], X, Y + .52, .52, 1); D.big(n(A, 2) + ' m/s²', X, Y - .78, .54, 1, { c: Dc.C.a, w: 800, note: false }); }
        if (S.trouve.length) Dc.lab(Dc.tr('Solutions trouvées : ', 'Solutions found: ') + S.trouve.length, v ? -2.4 : X - .1, v ? b.h - .85 : b.h - .9, 1, '#c4ecd2', .46);
      }
    });
    function dire(S) { S.dit('La pierre avance déjà à 2,0 m/s. La poussée est constante, en grandeur et en direction. Où ira-t-elle?', 'The stone is already moving at 2.0 m/s. The push is constant, in size and in direction. Where will it go?'); }
    function bilan(S) {
      const p = passe(S), k = S.trouve.length; if (p.d <= TOL) return S.dit(k === 1 ? `Réussi, après ${n(p.t, 1)} s! Il y a d’autres solutions. Trouves-en une avec une autre direction.` : `Encore réussi, après ${n(p.t, 1)} s! Moins la poussée est forte, plus il faut la tourner vers le nord. Vois-tu pourquoi?`, k === 1 ? `Done, after ${n(p.t, 1)} s! There are other solutions. Find one with another direction.` : `Done again, after ${n(p.t, 1)} s! The weaker the push, the more you have to turn it to the north. Can you see why?`);
      if (S.f === 0) return S.dit('Sans force, la vitesse ne change pas : la pierre continue tout droit vers l’est.', 'With no force, the velocity does not change: the stone keeps going straight east.');
      S.dit(p.cote > 0 ? `La pierre passe à ${n(p.d, 1)} m du centre, au sud. Il lui faut une plus grande accélération vers le nord.` : `La pierre passe à ${n(p.d, 1)} m du centre, au nord. Elle gagne trop de vitesse vers le nord, ou pas assez vers l’est.`, p.cote > 0 ? `The stone passes ${n(p.d, 1)} m from the centre, to the south. It needs a larger acceleration to the north.` : `The stone passes ${n(p.d, 1)} m from the centre, to the north. It gains too much velocity to the north, or not enough to the east.`);
    }
    dire(S);
  }
};
