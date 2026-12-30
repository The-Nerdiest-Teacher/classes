/* two echoes: the speed of someone who moves in front of the sensor. Three circles: find a person on a map */
const DTecran = (x, y, w, h, L_, s) => DTlcd(x, y, w, h, L_, s, 1);

const ACTIVITES = {
  echos(root) {
    const GENRES = [[.30, .70], [1.0, 1.8], [2.6, 4.2]], LENT = 42, T0 = .35, LOIN = 8, PRES = .4, n = DTn, d = (S, q) => S.d0 + S.v * q, dist = e => DTson * e / 2000;
    const tire = S => { const [a, b] = GENRES[S.qui], g = Math.random() < .5 ? -1 : 1; S.v = g * (a + (b - a) * Math.random()); S.d0 = g < 0 ? 5.4 + 1.8 * Math.random() : 1.0 + .9 * Math.random(); vide(S); };
    const vide = S => { S.E = [null, null]; S.k = 0; S.u = null; S.i = 0; S.fini = 0; S.perdu = 0; S.zero(); if (R_) R_.vide(); dire(S); };
    const dire = S => {
      S.bouton_go.disabled = S.marche; const [e1, e2] = S.E; if (S.marche) return S.u != null ? S.dit(`Écho ${S.i + 1} : le son est montré 42 fois plus lent.`, `Echo ${S.i + 1}: the sound is shown 42 times slower.`) : 0;
      if (S.perdu) return S.perdu < 0 ? S.dit('Le deuxième son est parti trop tard : il n’y a plus personne devant le capteur. Réduis le temps entre les deux sons.', 'The second sound left too late: there is nobody left in front of the sensor. Reduce the time between the two sounds.') : S.dit('Le deuxième son est parti trop tard : l’écho est trop faible au-delà de 8 m. Réduis le temps entre les deux sons.', 'The second sound left too late: the echo is too weak beyond 8 m. Reduce the time between the two sounds.');
      if (e2 == null) return S.dit('Envoie deux sons vers la personne ou le robot qui bouge.', 'Send two sounds toward the person or the robot that is moving.'); S.dit('Deux échos reçus. Trouve les deux distances, puis la vitesse. Attention : l’aller et le retour!', 'Two echoes received. Find the two distances, then the speed. Watch out: there and back!');
    };
    let R_ = null;
    const S_ = Dc.sim(root, {
      cadre: [18, 9.2], tel: [10.8, 12.8], nom: ['Un capteur à ultrasons, quelqu’un qui bouge devant lui, la durée des deux échos et un graphique position-temps', 'An ultrasonic sensor, someone moving in front of it, the time of the two echoes and a position–time graph'],
      curseurs: { ecart: { nom: ['Temps entre les deux sons', 'Time between the two sounds'], min: .2, max: 1.5, pas: .1, val: .5, u: 's', d: 1 } }, choix: { qui: { nom: ['Qui bouge?', 'Who is moving?'], options: [['un robot', 'a robot'], ['quelqu’un qui marche', 'someone walking'], ['quelqu’un qui court', 'someone running']], val: 1 } },
      boutons: { go: [['Envoyer les deux sons', 'Send the two sounds'], S => { S.E = [null, null]; S.k = 0; S.u = null; S.i = 0; S.fini = 0; S.perdu = 0; S.zero(true); R_.vide(); dire(S); }], autre: [['Une autre vitesse', 'Another speed'], S => tire(S)] }, etat: { v: 1, d0: 1, k: 0, u: null, i: 0, E: [null, null], fini: 0, perdu: 0 },
      change: (S, q) => q === 'qui' ? tire(S) : vide(S), debut: S => tire(S), langue: S => dire(S),
      tic: (S, dt) => {
        if (S.u != null) { const x = 2000 * d(S, S.k) / DTson; S.u += dt * 1000 / LENT; if (S.u >= x) { S.E[S.i] = Math.round(x * 10) / 10; S.u = null; S.i++; dire(S); } return; }
        const but = S.i < 2 ? T0 + S.i * S.ecart : T0 + S.ecart + .25, k = S.k + dt; if (k < but) { S.k = k; return; } S.k = but; if (S.i === 2) { S.marche = false; return dire(S); }
        const x = d(S, but); if (S.i && (x < PRES || x > LOIN)) { S.perdu = x < PRES ? -1 : 1; S.marche = false; return dire(S); } S.u = 0; dire(S);
      },
      dessin(c, S) {
        const v = c.v, W = v ? [0, 3.95, 10.6, 4.7] : [0, 1.95, 17.8, 5.1], g = -W[3] / 2 + (v ? .9 : 1.0), z = v ? 1.13 : 1.92, xs = -W[2] / 2 + (v ? .75 : 1.0), ys = g + (v ? 1.0 : 1.0) * z, x = d(S, S.k), X = xs + x * z, s = Math.sign(S.v) || 1;
        Dc.vue(...W, 1, (w, h) => {
          D.plaque(0, 0, w, h, '#e4eaf4', 1, 0); D.plaque(0, g + .16, w, .32, '#c3cedf', 1, 0); Dc.sol(g, 'bois', 1); Dc.potence ? D.ligne([[xs - .02, g], [xs - .02, ys]], '#59607a', .1, 1) : 0; D.plaque(xs - .02, g + .06, .7, .12, '#59607a', 1, .03); Dc.capteur(xs, ys, v ? .62 : .72);
          if (x > .1 && X < w / 2 + 2) { if (S.qui) Dc.perso(X + (s > 0 ? .16 : .12) * z, g, z, { qui: S.qui === 1 ? 1 : 5, pose: S.qui === 1 ? 'marche' : 'court', p: Math.abs(S.v) * S.k / (S.qui === 1 ? 1.4 : 2.6) + .1, sens: s }); else Dc.plume(X + .2 * z, g, z, { sens: s }, (G, p) => { for (const a of [-.16, .16]) { G.fillStyle = '#23263c'; G.beginPath(); G.arc(a, .08, .08, 0, 7); G.fill(); G.fillStyle = '#8a93a8'; G.beginPath(); G.arc(a, .08, .035, 0, 7); G.fill(); } p('M-.24 .12 H.24 V.62 C.24 .68 .2 .7 .16 .7 H-.16 C-.2 .7 -.24 .68 -.24 .62 Z', ['#ffb545', '#d9822b', .7, .12], '#8a4a10', .012); p('M-.17 .74 H.17 C.2 .74 .22 .76 .22 .79 V1.08 C.22 1.12 .2 1.14 .17 1.14 H-.17 C-.2 1.14 -.22 1.12 -.22 1.08 V.79 C-.22 .76 -.2 .74 -.17 .74 Z', ['#ffcf7a', '#e09a3c', 1.14, .74], '#8a4a10', .012); G.fillStyle = '#1d2138'; G.beginPath(); G.arc(.1, .96, .04, 0, 7); G.arc(-.05, .96, .04, 0, 7); G.fill(); p('M0 1.14 V1.26', null, '#59607a', .025); G.fillStyle = '#e0572a'; G.beginPath(); G.arc(0, 1.28, .035, 0, 7); G.fill(); }); }
          if (S.u != null) { DTonde([xs + .2, ys], X, 2 * S.u / (2000 * x / DTson), 1, { w: .1, b: v ? .16 : .15, e: v ? .22 : .3 }); Dc.lab(Dc.tr('42 fois plus lent', '42 times slower'), w / 2 - (v ? 2.4 : 2.7), h / 2 - .55, 1, Dc.P.or, v ? .46 : .5); }
        }, { r: .25 });
        const e = i => S.E[i] != null ? Dc.q(S.E[i], 1, 'ms') : S.u != null && S.i === i ? Dc.q(S.u, 1, 'ms') : '–', L_ = v ? [0, .2, 10.6, 2.6] : [-5.35, -2.65, 7.1, 3.7]; DTecran(...L_, [[Dc.tr('écho 1', 'echo 1'), e(0)], [Dc.tr('écho 2', 'echo 2'), e(1)], [Dc.tr('entre les deux', 'between them'), Dc.q(S.ecart, 1, 's')]], v ? .56 : .6);
        /* the graph is drawn once the answer is found */
        const B = v ? [0, -3.75, 10.6, 5.0] : [3.75, -2.65, 10.3, 3.7]; D.plaque(...B, '#ffffff', 1, .22); const tm = T0 * 0 + S.ecart, xm = Math.max(1, tm * 1.45), p = tm > 1 ? .5 : tm > .5 ? .5 : .2, G = Dc.graphe({ x: B[0] + (v ? .55 : .5), y: B[1] + (v ? .28 : .3), w: v ? 7.8 : 7.9, h: v ? 2.7 : 1.75, xmin: 0, xmax: xm, ymin: 0, ymax: 8.6, xs: [0, p, 2 * p, 3 * p, 4 * p].filter(q => q < xm), ys: [0, 2, 4, 6, 8].filter(q => v || q % 4 === 0), xt: Dc.tr('temps (s)', 'time (s)'), yt: Dc.tr('distance (m)', 'distance (m)'), size: v ? .42 : .42, xtx: .5, xty: v ? -.95 : -.9 }); G.axes(1);
        if (S.E[1] != null && S.fini) { const a = dist(S.E[0]), b = dist(S.E[1]); G.trace([[0, a], [tm, b]], Dc.C.v, 99, 1, { w: .11 }); G.point(0, a, Dc.C.d, 1, .15); G.point(tm, b, Dc.C.d, 1, .15); const P0 = G.P(0, a), P1 = G.P(tm, b), hb = b > 6 ? -.42 : .42, ha = a > 6 ? -.42 : .42; Dc.mot(Dc.q(a, 2, 'm'), P0[0] + .85, P0[1] + (a > b ? .36 : -.4) * (a > 7 ? 0 : 1) + (a > 7 ? .1 : 0), v ? .46 : .46, 1, { c: DTvert, w: 750 }); Dc.mot(Dc.q(b, 2, 'm'), P1[0] + .95, P1[1] + .1, v ? .46 : .46, 1, { c: DTvert, w: 750 }); }
        else D.big(Dc.tr('Trouve la vitesse|pour voir la droite.', 'Find the speed|to see the line.'), B[0] + .8, B[1] + (v ? .5 : .42), v ? .46 : .46, 1, { w: 600, c: '#6d7690' });
      }
    });
    R_ = Dc.reponse(root, ['À quelle vitesse la personne ou le robot bouge-t-il?', 'How fast is the person or the robot moving?'], ['m/s', 'm/s'], () => S_.E[1] != null ? Math.abs(dist(S_.E[1]) - dist(S_.E[0])) / S_.ecart : NaN, r => .03 * r + .012 / S_.ecart, () => {
      if (S_.E[1] == null) return ['Envoie d’abord les deux sons.', 'Send the two sounds first.']; S_.fini = 1; S_.peindre(); const [a, b] = S_.E, da = dist(a), db = dist(b), f = en => `${en ? 'Distance' : 'Distance'} 1${en ? ':' : ' :'} ${n(DTson, en, 0)} × ${n(a / 1000, en, 4)} ÷ 2 = ${n(da, en, 2)} m. Distance 2${en ? ':' : ' :'} ${n(DTson, en, 0)} × ${n(b / 1000, en, 4)} ÷ 2 = ${n(db, en, 2)} m. v = ${n(Math.abs(db - da), en, 2)} ÷ ${n(S_.ecart, en, 1)} = ${n(Math.abs(db - da) / S_.ecart, en, S_.qui ? 1 : 2)} m/s, ${en ? db < da ? 'toward the sensor' : 'away from the sensor' : db < da ? 'vers le capteur' : 'en s’éloignant du capteur'}.`; return [f(0), f(1)];
    }, ['Change les millisecondes en secondes. Multiplie par 343, puis divise par deux. Fais-le pour les deux échos.', 'Change the milliseconds into seconds. Multiply by 343, then divide by two. Do it for both echoes.']);
    dire(S_);
  },

  /* three towers instead of the satellites: distances in kilometres, 0.300 km per microsecond */
  cercles(root) {
    const TOURS = [[-9.8, -4.3], [9.9, -3.1], [-1.3, 4.4]], CO = [Dc.C.v, '#e07b1a', DTviolet], FO = ['#1a49bd', '#a8500f', '#5a2aa8'], C0 = .3, LIEUX = [[-5.6, 1.7, 'au belvédère', 'at the lookout'], [3.5, -2.4, 'près de la chute', 'near the waterfall'], [5.9, 2.6, 'au refuge', 'at the cabin'], [-2.2, -3.4, 'près du pont', 'near the bridge'], [1.4, .7, 'au camp', 'at the camp'], [-7.2, -.6, 'au bord du lac', 'by the lake'], [7.6, .2, 'au pied de la colline', 'at the foot of the hill']];
    const di = (S, i) => Math.hypot(S.p[0] - TOURS[i][0], S.p[1] - TOURS[i][1]), lu = (S, i) => Math.round((di(S, i) / C0 + (S.montre ? S.faux : 0)) * 10) / 10, ray = (S, i) => S.montre ? Math.max(0, C0 * (lu(S, i) - S.corr)) : S['r' + (i + 1)], n = DTn;
    const montrer = S => [...root.querySelectorAll('.reglages label')].forEach((l, i) => l.style.display = (S.montre ? i === 3 : i < 3) ? '' : 'none');
    const dire = S => {
      if (S.ok) return S.montre ? S.dit(`Trouvé, ${S.p[2]}! L’horloge du téléphone avançait de ${S.faux} µs. Avec un satellite de plus, un vrai téléphone fait cette correction tout seul.`, `Found, ${S.p[3]}! The clock of the phone was ${S.faux} µs fast. With one more satellite, a real phone makes this correction by itself.`) : S.dit(`Trouvé, ${S.p[2]}! Les trois cercles se coupent en un seul point.`, `Found, ${S.p[3]}! The three circles cross at a single point.`);
      if (S.rate) { if (S.montre) return S.dit('Les secours ne trouvent personne. Les trois cercles doivent passer par un même point.', 'The rescuers find nobody. The three circles must go through the same point.'); const l = 'ABC'[S.rate - 1], i = S.rate - 1; return S.dit(`Les secours ne trouvent personne. Vérifie le rayon du cercle ${l} : calcule 0,300 × ${n(lu(S, i), 0)}.`, `The rescuers find nobody. Check the radius of circle ${l}: calculate 0.300 × ${n(lu(S, i), 1)}.`); }
      S.montre ? S.dit('L’horloge du téléphone avance : les trois temps sont trop longs. Augmente la correction jusqu’à ce que les cercles passent par un même point.', 'The clock of the phone is fast: the three times are too long. Increase the correction until the circles go through the same point.') : S.dit('Calcule la distance de chaque tour et règle les trois rayons. Envoie ensuite les secours.', 'Calculate the distance to each tower and set the three radii. Then send the rescuers.');
    };
    const autre = S => { let q; do q = LIEUX[Math.floor(Math.random() * LIEUX.length)]; while (q === S.q0); S.q0 = q; S.p = [q[0] + .8 * (Math.random() - .5), q[1] + .8 * (Math.random() - .5), q[2], q[3]]; S.faux = 4 + Math.floor(Math.random() * 9); S.ok = S.rate = 0; S.h = 0; S.regler_corr(0); S.zero(); dire(S); };
    const S_ = Dc.sim(root, {
      cadre: [18, 9.8], tel: [10.8, 10.2], nom: ['La carte d’un parc, trois tours radio et un cercle autour de chacune', 'The map of a park, three radio towers and a circle around each one'],
      curseurs: { r1: { nom: ['Rayon du cercle A', 'Radius of circle A'], min: 0, max: 22, pas: .1, val: 4, u: 'km', d: 1 }, r2: { nom: ['Rayon du cercle B', 'Radius of circle B'], min: 0, max: 22, pas: .1, val: 4, u: 'km', d: 1 }, r3: { nom: ['Rayon du cercle C', 'Radius of circle C'], min: 0, max: 22, pas: .1, val: 4, u: 'km', d: 1 }, corr: { nom: ['Correction de l’horloge', 'Correction of the clock'], min: 0, max: 15, pas: .5, val: 0, u: 'µs', d: 1 } },
      choix: { montre: { nom: ['Horloge du téléphone', 'Clock of the phone'], options: [['exacte', 'exact'], ['déréglée', 'wrong']], val: 0 } },
      boutons: { go: [['Envoyer les secours', 'Send the rescuers'], S => { if (S.montre) { S.ok = Math.abs(S.corr - S.faux) < .3 ? 1 : 0; S.rate = S.ok ? 0 : 1; } else { const e = [0, 1, 2].find(i => Math.abs(ray(S, i) - di(S, i)) > .26); S.ok = e == null ? 1 : 0; S.rate = e == null ? 0 : e + 1; } S.h = 0; if (S.ok) S.zero(true); dire(S); }], autre: [['Une autre personne', 'Another hiker'], S => autre(S)] },
      etat: { p: [0, 0, '', ''], faux: 7, ok: 0, rate: 0, h: 0, q0: null }, change: (S, q) => { S.ok = S.rate = 0; S.h = 0; S.marche = false; if (q === 'montre') { S.regler_corr(0); montrer(S); } dire(S); }, debut: S => { montrer(S); autre(S); }, langue: S => dire(S),
      tic: (S, dt) => { S.h = Math.min(1, S.h + dt / 2.2); if (S.h >= 1 && S.t > 60) S.marche = false; },
      dessin(c, S) {
        const v = c.v, W = v ? 10.6 : 17.8, H = v ? 10.0 : 9.6, e = v ? 2.12 : 1.42, X = q => q / e, Y = q => q / e;
        Dc.vue(0, 0, W, H, 1, (w, h) => {
          D.plaque(0, 0, w, h, '#dbe8c6', 1, 0); const P = L_ => L_.map(([a, b]) => [X(a), Y(b)]);
          D.ligne(D.lisse(P([[-13.5, 1.6], [-11.2, 2.4], [-9.1, 1.4], [-8.4, -.6], [-9.3, -2.0], [-11.4, -2.4], [-14, -1.4]])), '#9fcde9', .1, 1, { ferme: 1, plein: '#a9d4ef' }); D.ligne(D.lisse(P([[-8.6, -.9], [-5.8, -2.2], [-2.3, -3.9], [1.2, -3.0], [3.4, -2.9], [5.4, -5.4], [6.4, -12]])), '#a9d4ef', v ? .2 : .26, 1);
          for (let i = 0; i < 150; i++) { const a = (hasard(i + 3) - .5) * 27, b = (hasard(i + 207) - .5) * 21; if (a < -8 && b > -3 && b < 3) continue; const s = v ? .15 : .19, x = X(a), y = Y(b); if (Math.abs(x) > w / 2 + .3 || Math.abs(y) > h / 2 + .3) continue; D.ligne([[x - s, y - s * .8], [x, y + s * 1.2], [x + s, y - s * .8]], '#8dbb7c', 0, 1, { ferme: 1, plein: hasard(i + 400) > .5 ? '#a7cb93' : '#97c085' }); }
          D.ligne(D.lisse(P([[-13, 6.6], [-7.5, 3.4], [-5.6, 1.9], [-2.2, -1.2], [1.4, .8], [4.6, 1.7], [6.2, 2.9], [13, 4.6]])), '#b08a5a', .07, 1, { tirets: 1 });
          for (let i = 0; i < 3; i++) { const R = ray(S, i); D.ring(X(TOURS[i][0]), Y(TOURS[i][1]), Math.max(.02, R / e), 1, CO[i], v ? .1 : .11); }
          TOURS.forEach(([a, b], i) => { const x = X(a), y = Y(b), z = v ? .62 : .8; Dc.plume(x, y - .1, z, {}, (G, p) => { p('M-.3 0 L0 1.3 L.3 0 M-.22 .34 H.22 M-.14 .7 H.14 M-.26 .16 L.2 .5 M.26 .16 L-.2 .5', null, '#4c5568', .07); G.fillStyle = '#e0572a'; G.beginPath(); G.arc(0, 1.34, .09, 0, 7); G.fill(); }); const g = i === 2 ? 1 : i === 1 ? -1 : 1, t_ = `${'ABC'[i]}${Dc.tr(' : ', ': ')}${Dc.q(lu(S, i), 1, 'µs')}`; Dc.lab(t_, x + (i === 2 ? (v ? 2.1 : 2.5) : g * (v ? 1.25 : 1.4)), y - (i === 2 ? -.1 : v ? .5 : .55), 1, [Dc.P.bleu, Dc.P.orange, Dc.P.violet][i], v ? .48 : .54); });
          const x0 = w / 2 - .5 - 5 / e, y0 = -h / 2 + .42; D.ligne([[x0, y0 + .12], [x0, y0], [x0 + 5 / e, y0], [x0 + 5 / e, y0 + .12]], '#3f4a63', .06, 1); D.big('5 km', x0 + 2.5 / e, y0 + .34, v ? .4 : .42, 1, { w: 650, c: '#3f4a63' });
          if (S.ok) { const x = X(S.p[0]), y = Y(S.p[1]), k = ez(cl(S.h)), hx = L(-w / 2 - 1.5, x - .1, k), hy = L(h / 2 - .5, y + (v ? 1.15 : 1.4), k); D.ring(x, y, .3, 1, Dc.C.F, .1); Dc.perso(x, y - .1, v ? .55 : .68, { qui: 4, pose: 'debout' }); DThelico(hx, hy, v ? .15 : .19, S.t); if (S.h >= 1) Dc.lab(Dc.tr(S.p[2], S.p[3]), x, y - (v ? .55 : .6), 1, Dc.P.vert, v ? .46 : .52); }
        }, { r: .25 });
      }
    });
    dire(S_);
  }
};
