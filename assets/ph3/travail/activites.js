const ACTIVITES = {
  /* a drone pulls a sled and its boxes (30 kg) over 10 m, with a rope of 2 m. Real time, faster only if the trip would last more than 7 s. Each trip leaves a point on the graph: its height depends on the angle only */
  drone(root) {
    const SOLS = [[['glace', 'ice'], .03], [['neige tassée', 'packed snow'], .093], [['neige mouillée', 'wet snow'], .15], [['herbe', 'grass'], .35]], rad = Math.PI / 180, points = [], mille = (n, s) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, s), fr = n => mille(n, '\u00a0'), en = n => mille(n, ','); let trouve = false;
    /* av = part of the force that pulls forward, f = friction. The sled starts if av is larger than the static friction, 1.2 times the kinetic friction */
    const calc = S => { const c = S.a === 90 ? 0 : Math.cos(S.a * rad), s = Math.sin(S.a * rad), av = S.F * c, f = SOLS[S.sol][1] * (294 - S.F * s), part = av > 1.2 * f, a = part ? (av - f) / 30 : 0, T = part ? Math.sqrt(20 / a) : 1.5; return { c, s, av, f: part ? f : av, part, a, T, vite: Math.max(1, T / 7) }; };
    const dire = S => {
      const B = calc(S), W = S.F * 10 * B.c, max = S.F * 10; if (S.t <= 0) return S.dit(`À 0°, une force de ${S.F} N ferait un travail de ${fr(max)} J sur 10 m.`, `At 0°, a force of ${S.F} N would do ${en(max)} J of work over 10 m.`);
      if (S.marche) return B.part ? S.dit('La corde donne de l’énergie au traîneau, le frottement lui en prend.', 'The rope gives energy to the sled, friction takes some away.') : S.dit('Le drone tire, mais le traîneau résiste.', 'The drone pulls, but the sled holds.');
      if (S.a === 90) return S.dit('À 90°, la corde tire seulement vers le haut. Le traîneau n’avance pas : aucun travail.', 'At 90°, the rope only pulls upward. The sled does not move forward: no work.');
      if (!B.part) return S.dit(`Vers l’avant, la corde tire avec ${Math.round(B.av)} N seulement. Le frottement retient le traîneau : aucun déplacement, aucun travail.`, `Forward, the rope pulls with only ${Math.round(B.av)} N. Friction holds the sled back: no displacement, no work.`);
      if (S.a === 60) return S.dit(`Oui! cos 60° = 0,50 : la corde fait ${fr(W)} J, la moitié de ${fr(max)} J. C’est vrai pour toutes les forces et toutes les surfaces.`, `Yes! cos 60° = 0.50: the rope does ${en(W)} J, half of ${en(max)} J. This is true for every force and every surface.`);
      if (S.a === 0) return S.dit(`${S.F} N × 10 m × cos 0° = ${fr(W)} J : c’est le plus grand travail possible avec cette force.`, `${S.F} N × 10 m × cos 0° = ${en(W)} J: this is the most work possible with this force.`);
      S.dit(`${S.F} N × 10 m × cos ${S.a}° = ${fr(W)} J, soit ${Math.round(100 * B.c)} % du travail à 0°.` + (trouve ? '' : ' Cherche 50 %.'), `${S.F} N × 10 m × cos ${S.a}° = ${en(W)} J, or ${Math.round(100 * B.c)}% of the work at 0°.` + (trouve ? '' : ' Look for 50%.'));
    };
    /* the ground goes by: d = metres */
    const terrain = (i, sol, z, d) => {
      const b = D.bords, loin = sol + .13 * z, q = d * z; if (i === 3) { Dc.ciel('jour', 1, { y: loin }); Dc.collines(loin, 1.2, 1, { dx: q * .5 }); for (let k = Math.floor((b.l + q * .5 - 3) / 4.6); k * 4.6 - q * .5 < b.r + 3; k++) Dc.arbre(k * 4.6 + 1.6 * hasard(k + 4) - q * .5, loin, .36, { h: 5 + 2 * hasard(k), c: k % 2 ? '#4f9c46' : '#6fb35f' }); Dc.sol(loin, 'herbe', 1, { dx: q, z: 1 }); return; }
      TRA.hiver(sol, z, d, 1, { h: .17, mont: 1.2 }); if (i === 1) return; const y = sol + .10 * z, h = y - b.b + 1; D.plaque((b.l + b.r) / 2, y - h / 2, b.r - b.l + 1, h, i ? '#b9cadd' : '#bfe0f5', i ? .62 : 1, 0); if (!i) D.ligne([[b.l - 1, y], [b.r + 1, y]], '#8fbfe2', .06);
      for (let k = Math.floor((b.l + q) / 1.9) - 1; k * 1.9 - q < b.r + 1; k++) { const x = k * 1.9 - q + hasard(k) * .9, Y = y - .35 - hasard(k + 7) * 1.1; if (i) { D.g.fillStyle = '#8fb0d3'; D.g.beginPath(); D.g.ellipse(D.X(x), D.Y(Y), (.42 + .3 * hasard(k + 2)) * D.u, .10 * D.u, 0, 0, 7); D.g.fill(); } else D.ligne([[x, Y], [x + .9 + .5 * hasard(k + 2), Y + .16]], '#ffffff', .06, .85); }
    };
    Dc.sim(root, {
      cadre: [18, 9.4], tel: [10.8, 14], nom: ['Un drone tire un traîneau, avec le travail de chaque force', 'A drone pulls a sled, with the work done by each force'],
      curseurs: { F: { nom: ['Force de la corde', 'Force of the rope'], min: 20, max: 100, pas: 10, val: 60, u: 'N' }, a: { nom: ['Angle de la corde', 'Angle of the rope'], min: 0, max: 90, pas: 5, val: 30, u: '°' } },
      choix: { sol: { nom: ['Surface', 'Surface'], options: SOLS.map(s => s[0]), val: 1 } },
      boutons: { tirer: [['Tirer sur 10 m', 'Pull over 10 m'], S => { S.zero(true); dire(S); }], remettre: [['Remettre en place', 'Put back'], S => { S.zero(); dire(S); }] },
      change: S => { S.zero(); dire(S); }, debut: dire, langue: dire,
      tic: S => { const B = calc(S); if (S.t * B.vite >= B.T) { S.marche = false; if (B.part && !points.includes(S.a)) points.push(S.a); if (B.part && S.a === 60) trouve = true; } dire(S); },
      dessin(d, S) {
        const v = d.v, C = Dc.C, B = calc(S), m = B.part ? Math.min(10, .5 * B.a * (S.t * B.vite) ** 2) : 0, bat = S.marche ? S.t : 0;
        Dc.vue(v ? 0 : -3.95, v ? 3.95 : 0, v ? 10.5 : 9.8, v ? 5.9 : 9.1, 1, (w, h) => {
          const z = v ? 1.45 : 2.0, sol = -h / 2 + (v ? 1.6 : 2.1), x = v ? -1.6 : -1.4, tr = S.marche && !B.part ? .012 * z * Math.sin(S.t * 60) : 0, N = v ? .0155 : .018; terrain(S.sol, sol, z, m);
          const R = C4.traineau(x + tr, sol, z, { enfant: 0 }), A = R.corde, K = [A[0] + (v ? 2 : 1.72) * z * B.c, A[1] + (v ? 2 : 1.85) * z * B.s + (S.t > 0 && !S.marche ? 0 : .02 * z * Math.sin(bat * 5))]; for (const [a, b, l, t] of [[-.27, .25, .44, .33], [.17, .25, .36, .27], [-.20, .58, .34, .24]]) C4.carton(x + tr + a * z, sol + b * z, l * z, t * z);
          D.ligne([A, [A[0] + 1.35 * z, A[1]]], INK, .045, S.a > 4 ? 1 : 0, { tirets: 1 }); Dc.corde([A, K], 1, { c: '#e2a93c', w: .07 }); C4.drone(...K, z, { rot: -Math.atan2(B.av, 118 + S.F * B.s), t: bat }); if (S.a >= 10) Dc.angle(...A, 1.0 * z, 0, S.a, S.a + '°', 1, { size: v ? .46 : .52, dist: .5 });
          /* the force of the rope, its part along the snow, friction: one scale */
          const fx = S.F * N * B.c, fy = S.F * N * B.s; if (S.a > 4 && B.c > .02) { Dc.vec(...A, fx, 0, C.Fa, { w: .17, al: .5 }); D.ligne([[A[0] + fx, A[1]], [A[0] + fx, A[1] + fy]], C.Fa, .045, .8, { tirets: 1 }); } Dc.vec(...A, fx, fy, C.Fa, { w: .2 }); Dc.mot('F = ' + S.F + ' N', A[0] + fx - (S.a > 50 ? .25 : .1), A[1] + fy + (S.a > 50 ? -.1 : .55), v ? .5 : .56, 1, { c: C.Fa, w: 750, al: 'right' });
          const f = S.t > 0 ? B.f : 0; if (f > .5) { Dc.vec(x - .52 * z, sol + .06, -f * N, 0, C.Ff, { w: .2 }); Dc.mot('F~f~ = ' + Dc.nb(Math.round(f)) + ' N', x - .6 * z, sol + (v ? .5 : .62), .5, 1, { c: C.Ff, w: 750, al: 'right' }); }
          const y = -h / 2 + (v ? .78 : .95), a = -w / 2 + .7, b = w / 2 - .9; D.ligne([[a, y], [b, y]], '#7f93b0', .05); for (let i = 0; i <= 10; i += 2) { const q = L(a, b, i / 10); D.ligne([[q, y - .12], [q, y + .12]], '#5f7393', .05); D.big(i + (i === 10 ? ' m' : ''), q, y - .42, v ? .42 : .44, 1, { w: 650, note: false }); } if (m > .15) Dc.vec(a, y, (b - a) * m / 10, 0, C.d, { w: .17 }); if (m > 1.5) Dc.mot('Δd', L(a, b, m / 20), y + .4, .48, 1, { c: C.d, w: 750 });
        });
        /* the work of each force so far */
        const X = v ? 0 : 5.15, Y = v ? -.95 : -2.4, W = v ? 10.5 : 7.6, H = v ? 3.6 : 4.4; D.carte(X, Y, W, H, 1, '#ffffff'); C4.travaux(X, Y + .05, W - .4, v ? 1.15 : 1.45, [[0, C.FN, 'W~N~'], [0, C.Fg, 'W~g~'], [B.av * m, C.Fa, 'W~a~'], [-B.f * m, C.Ff, 'W~f~'], [(B.av - B.f) * m, C.F, 'total']], 1000, 1, { size: v ? .48 : .5, vsize: v ? .44 : .46, val: q => { const n = Math.round(q) || 0; return (n > 0 ? '+' : '') + Dc.nb(n) + ' J'; } });
        const G = Dc.graphe({ x: v ? .3 : 5.15, y: v ? -4.85 : 2.25, w: v ? 7.5 : 5.2, h: v ? 2.5 : 3.0, xmax: 95, ymax: 112, xs: [0, 30, 60, 90], ys: [0, 50, 100], xt: 'θ (°)', xtx: v ? .9 : .95, yt: Dc.tr('W~a~, en % du travail à 0°', 'W~a~, in % of the work at 0°'), fy: q => q + (Dc.tr('\u00a0%', '%')), size: v ? .44 : .44 }); G.axes(); D.ligne([G.P(0, 50), G.P(95, 50)], '#d99a00', .07, 1, { tirets: 1 });
        if (trouve) G.trace(q => 100 * Math.cos(q * rad), C.Fa, 90, .45, { w: .08 }); for (const a of points) G.point(a, 100 * Math.cos(a * rad), C.Fa, a === S.a && S.t > 0 ? 1 : .55, a === S.a && S.t > 0 ? .2 : .14); if (!points.length) Dc.mot(Dc.tr('un point par essai', 'one point per trial'), G.X(47), G.Y(74), v ? .44 : .46, .8, { w: 600 });
      }
    });
  },

  /* a bow whose force grows in a straight line. The work is the area of the triangle; 70 % of it goes to an arrow of 30 g, shot horizontally from 1.45 m at a target 12 m away. The flight is shown five times slower */
  tir(root) {
    const ARCS = [80, 120, 180], LENT = 5, ANNEAUX = [[.13, 'jaune', 'yellow'], [.25, 'rouge', 'red'], [.37, 'bleu', 'blue'], [.49, 'noir', 'black'], [.61, 'blanc', 'white']], zone = el('div'), f1 = (n, d) => n.toFixed(d).replace('.', ','); let R;
    const F = S => ARCS[S.arc] * S.x / .5, W = S => F(S) * S.x / 2, tertre = x => cl((x - 13.1) * .85, 0, 1.2);
    /* the end of the flight of the tip: s = duration, x and y in metres */
    const vol = S => { const v = Math.sqrt(2 * .7 * W(S) / .030), y = q => 1.45 - 4.9 * q * q; let s = 12 / v; if (y(s) > .74) return { v, s, x: 12, y: y(s), ou: 'cible' }; for (s = .05; s < .6 && y(s) > tertre(v * s); s += .002); return { v, s, x: v * s, y: y(s), ou: v * s > 13 ? 'tertre' : 'herbe' }; };
    const dire = S => {
      const V = vol(S), w = W(S), n = w < 9.95 ? 1 : 0; if (S.t <= 0) return S.dit('Lis la force au bout de la droite et calcule l’aire. Ensuite, tire!', 'Read the force at the end of the line and find the area. Then shoot!'); if (S.marche) return S.dit('Le vol est montré cinq fois plus lentement.', 'The flight is shown five times slower.');
      const q = Math.abs(S.x - .25) < .01 ? [' Avec la moitié de l’allonge, on ne fait que le quart du travail.', ' With half the draw length, only a quarter of the work is done.'] : ['', '']; if (V.ou === 'herbe') return S.dit(`La flèche tombe dans l’herbe, à ${f1(V.x, 0)} m : il faut plus de travail.` + q[0], `The arrow lands in the grass, ${V.x.toFixed(0)} m away: more work is needed.` + q[1]); if (V.ou === 'tertre') return S.dit('La flèche passe sous la cible : il manque quelques joules.' + q[0], 'The arrow passes under the target: a few joules are missing.' + q[1]);
      const c = ANNEAUX.find(a => Math.abs(V.y - 1.35) <= a[0]) || ANNEAUX[4]; S.dit(`Touché, dans l’anneau ${c[1]}! ` + (S.su ? `Tu as fait un travail de ${f1(w, n)} J. À moins de 21 J, la flèche passe sous la cible.` : 'Combien de joules as-tu fournis?'), `A hit, in the ${c[2]} ring! ` + (S.su ? `You did ${w.toFixed(n)} J of work. Below 21 J, the arrow passes under the target.` : 'How many joules did you supply?'));
    };
    const neuf = S => { S.su = 0; if (R) R.vide(); S.zero(); dire(S); };
    const S = Dc.sim(root, {
      cadre: [18, 9.8], tel: [10.8, 13.6], nom: ['Quelqu’un tend un arc, avec le graphique de la force, puis tire vers une cible', 'Someone draws a bow, with the graph of the force, then shoots at a target'], etat: { su: 0 },
      curseurs: { x: { nom: ['Allonge', 'Draw length'], min: .1, max: .5, pas: .05, val: .4, u: 'm', d: 2 } }, choix: { arc: { nom: ['Force de l’arc à 0,50 m', 'Force of the bow at 0.50 m'], options: ARCS.map(a => [a + ' N', a + ' N']), val: 1 } },
      boutons: { tirer: [['Tirer', 'Shoot'], S => { S.zero(true); dire(S); }], encore: [['Prendre une autre flèche', 'Take another arrow'], S => { S.zero(); dire(S); }] },
      change: neuf, langue: dire, tic: S => { if (S.t > vol(S).s * LENT + .35) S.marche = false; dire(S); },
      dessin(d, S) {
        const v = d.v, C = Dc.C, V = vol(S), parti = S.t > 0, s = Math.min(S.t / LENT, V.s), k = S.x / .5, f = F(S);
        Dc.vue(v ? 0 : -4.6, v ? 4.35 : 1.95, v ? 10.5 : 8.6, v ? 4.6 : 5.7, 1, (w, h) => {
          const z = v ? 1.78 : 2.25, sol = -h / 2 + (v ? .42 : .5), x = v ? -.2 : -.1; Dc.ciel('jour'); Dc.collines(sol, 1.3); Dc.arbre(v ? 3.9 : 3.2, sol + .1, .42, { h: 5 }); Dc.arbre(v ? -4.2 : -3.6, sol + .1, .36, { h: 6, c: '#6fb35f' }); Dc.sol(sol, 'herbe'); const A = C4.archer(x, sol, z, { k, parti }); if (parti) return;
          Dc.vec(...A.corde, -f * (v ? .0105 : .0115), 0, C.Fa, { w: .18 }); const y = sol + 1.13 * z, a = x + .49 * z; D.ligne([[a, y - .16], [a, sol + 1.40 * z]], '#0b5c33', .045, 1, { tirets: 1 }); Dc.vec(a, y, -S.x * z, 0, C.d, { w: .16 }); Dc.mot('Δd = ' + Dc.q(S.x, 2, 'm'), a + .12, y - .45, v ? .46 : .5, 1, { c: C.d, w: 750, al: 'left' });
        });
        const G = Dc.graphe({ x: v ? .5 : 4.55, y: v ? -.85 : 1.95, w: v ? 8.0 : 6.4, h: v ? 4.0 : 4.6, xmax: .56, ymax: 195, xs: [0, .1, .2, .3, .4, .5], ys: [0, 40, 80, 120, 160], xt: 'Δd (m)', xtx: v ? .85 : 1.1, yt: 'F (N)', size: v ? .46 : .46 }), g = e => ARCS[S.arc] * 2 * e; G.axes(); G.trace(g, C.Fa, .5, .3, { w: .09 }); G.aire(g, 0, S.x, C.Fa, 1, '', { fort: .34 }); G.trace(g, C.Fa, S.x, 1, { w: .14 }); G.viser(S.x, f, 1, sombre(C.Fa, .1)); G.point(S.x, f, C.Fa, 1, .18); Dc.mot(Dc.nb(Math.round(f)) + ' N', G.X(S.x) - .1, G.Y(f) + .48, v ? .54 : .56, 1, { c: C.Fa, w: 750, al: S.x < .16 ? 'left' : 'right' }); if (S.su) Dc.eq([{ b: [{ t: 'W = ' + Dc.q(W(S), W(S) < 9.95 ? 1 : 0, 'J'), w: 750 }] }], G.X(S.x < .22 ? .36 : S.x * .7), S.x < .22 ? G.Y(150) : Math.max(G.Y(0) + .5, G.Y(f * .28)), v ? .54 : .6, 1);
        /* the whole field at one scale: 0 is where the tip of the arrow starts */
        Dc.vue(0, v ? -5.2 : -3.05, v ? 10.5 : 17.8, v ? 2.9 : 3.4, 1, (w, h) => {
          const z = w / 15.9, sol = -h / 2 + (v ? .85 : .95), x = -w / 2 + .75 * z, X = m => x + (1.25 + m) * z, Y = m => sol + m * z; Dc.ciel('jour'); Dc.collines(sol, 1.0); for (const [a, h, c] of [[3.2, 6, '#6fb35f'], [6.6, 5, '#4f9c46'], [9.4, 7, '#6fb35f']]) Dc.arbre(X(a), sol + .1, .17 * z, { h, c }); Dc.sol(sol, 'herbe'); D.ligne([[X(13.1), Y(-.02)], [X(14.5), Y(1.2)], [X(17), Y(1.35)], [X(17), Y(-.02)]], '#6fa84f', 0, 1, { ferme: 1, plein: '#6fa84f' });
          for (let m = 0; m <= 12; m += 3) { D.ligne([[X(m), sol - .02], [X(m), sol - .18]], '#ffffff', .06); D.big(m + (m === 12 ? ' m' : ''), X(m), sol - .46, v ? .42 : .44, 1, { c: '#ffffff', w: 700, note: false }); } C4.archer(x, sol, z, { k, parti }); C4.cible(X(12.05), sol, z);
          if (parti) { const P = [], H = q => 1.45 - 4.9 * q * q; for (let i = 0; i <= 30; i++) P.push([X(V.v * s * i / 30), Y(H(s * i / 30))]); D.ligne(P, C.Fa, .055, .85, { tirets: 1 }); const e = P[30], a = Math.atan2(-9.8 * s, V.v), n = [e[0] - .76 * z * Math.cos(a), e[1] - .76 * z * Math.sin(a)]; D.ligne([n, e], '#5b3d1c', .075); D.ligne([n, mix(n, e, .22)], '#e23b2e', .16); D.ball_(e, .06, '#2f3448'); }
          if (S.marche) Dc.lab(Dc.tr('ralenti 5 fois', '5 times slower'), v ? 0 : -1, h / 2 - .55, 1, Dc.P.blanc, v ? .42 : .48);
        });
      }
    });
    root.append(zone); R = Dc.reponse(zone, ['Travail pour tendre l’arc :', 'Work needed to draw the bow:'], ['J', 'J'], () => W(S), .03, () => { S.su = 1; dire(S); S.peindre(); const w = W(S), n = w < 9.95 ? 1 : 0, f = Math.round(F(S)); return [`½ × ${f1(S.x, 2)} m × ${f} N = ${f1(w, n)} J.`, `½ × ${S.x.toFixed(2)} m × ${f} N = ${w.toFixed(n)} J.`]; }, ['C’est l’aire du triangle rose : la moitié de la base fois la hauteur.', 'It is the area of the pink triangle: half of the base times the height.']); dire(S);
  }
};
