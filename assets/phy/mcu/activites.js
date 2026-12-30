const ACTIVITES = {
  /* release the hammer at the right moment: the athlete close up, and the field from above */
  marteau(root) {
    const n = (q, d = 1) => Dc.nb(q, d), om = 2 * Math.PI / 3.6, H2 = Math.PI / 2, DEMI = 17.46, portee = v => v * v * Math.sin(Ph.rad(84)) / 9.8, FILET = 42;
    const S = Dc.sim(root, {
      cadre: [19, 8.4], tel: [10.6, 12.2], nom: ['Une lanceuse de marteau vue d’en haut et, à côté, le terrain avec le secteur et les distances', 'A hammer thrower seen from above and, beside her, the field with the sector and the distances'],
      curseurs: { v: { nom: ['Vitesse au lâcher', 'Release speed'], min: 20, max: 30, pas: .5, val: 26, u: 'm/s', d: 1 } },
      choix: { aide: { nom: ['Vecteur vitesse', 'Velocity vector'], options: [['caché', 'hidden'], ['visible', 'visible']], val: 0 } },
      boutons: { lacher: [['Lâcher', 'Let go'], S => { if (S.vol) return; S.vol = 1; S.tl = S.t; S.al = S.a; let q = (S.a + H2) * 180 / Math.PI; q = mod(q + 180, 360) - 180; S.dir = q; S.vl = S.v; S.D_ = Math.abs(q) > FILET ? 4 : portee(S.v); dire(S); }] },
      etat: { a: 0, vol: 0, tl: 0, al: 0, dir: 0, vl: 0, D_: 0, P: [], best: 0 }, langue: S => dire(S), debut: S => S.zero(true), change: S => { if (!S.vol) S.peindre(); },
      tic: (S, dt) => { if (!S.vol) S.a += om * dt; else if (S.vol === 1 && S.t - S.tl > 2.2) { S.vol = 2; S.P = [...S.P, [S.D_, S.dir]].slice(-6); dire(S); } else if (S.vol === 2 && S.t - S.tl > 4.6) { S.vol = 0; S.a = S.al; } },
      dessin: (d, S) => {
        const v = d.v, w1 = v ? 10.5 : 8.9, h1 = v ? 5.9 : 8.3, w2 = v ? 10.5 : 9.9, h2 = v ? 6.0 : 8.3, x1 = v ? 0 : -5.0, y1 = v ? 3.1 : 0, x2 = v ? 0 : 4.5, y2 = v ? -3.05 : 0, z = v ? 1.25 : 1.6, R = 1.8 * z, u = S.t - S.tl, vol = S.vol, a = vol ? S.al + .7 * seg(u, 0, .9) : S.a, th = S.al;
        Dc.vue(x1, y1, w1, h1, 1, () => { const x = v ? -1.2 : -.7, y = v ? .1 : .2; Dy.aire(x, y, z, w1, h1); D.ligne(Array.from({ length: 73 }, (_, i) => Ph.pol(x, y, R, i * 5)), '#ffffff', .05, .9, { tirets: 1 }); if (!vol) Dy.trainee(x, y, R, a, { len: .9, w: .26 }); const p0 = [x + R * Math.cos(th), y + R * Math.sin(th)], dr = th + H2, s = vol ? om * R * 1.5 * Math.min(u, Math.abs(S.dir) > FILET ? 3.7 * z / (om * R * 1.5) : 9) : 0, p = vol ? [p0[0] + s * Math.cos(dr), p0[1] + s * Math.sin(dr)] : [x + R * Math.cos(a), y + R * Math.sin(a)], q = vol ? dr : a + H2; if (vol) D.ligne([p0, p], '#ffffff', .08, 1, { tirets: 1 }); const f = vol === 2 ? seg(u, 4.2, 4.6) : 0; Dy.lanceuse(x, y, z, a, { tenu: vol ? 0 : 1, al: 1 }); if (vol) Dy.marteau(...p, z, th + H2 * seg(u, 0, .8), 1 - f); if (S.aide || vol) Dc.vec(p[0] + .2 * Math.cos(q), p[1] + .2 * Math.sin(q), 1.5 * Math.cos(q), 1.5 * Math.sin(q), Dc.C.v, { al: 1 - f, w: .22, k: 1 }); });
        Dc.vue(x2, y2, w2, h2, 1, () => {
          D.plaque(0, 0, w2, h2, '#a9d18e', 1, 0); const k = (w2 - 1.3) / 100, X = -w2 / 2 + .7, P = (r, q) => Ph.pol(X, 0, r * k, q); D.ligne([[X, 0], ...Array.from({ length: 21 }, (_, i) => P(96, -DEMI + i * 2 * DEMI / 20))], '#b9dea1', 0, 1, { ferme: 1, plein: '#b9dea1' }); for (const s of [-1, 1]) D.ligne([[X, 0], P(99, s * DEMI)], '#ffffff', .07, 1);
          for (const r of [20, 40, 60, 80]) { D.ligne(Array.from({ length: 21 }, (_, i) => P(r, -DEMI + i * 2 * DEMI / 20)), '#ffffff', .045, .95); D.big(r + ' m', P(r, -DEMI)[0], P(r, -DEMI)[1] - .42, .42, 1, { w: 700, c: '#2f5a24', note: false }); } D.ligne(Array.from({ length: 25 }, (_, i) => P(80.51, -DEMI + i * 2 * DEMI / 24)), '#d8322a', .09, 1); D.big('80,51 m'.replace(',', Dc.tr(',', '.')), P(80.51, DEMI)[0], P(80.51, DEMI)[1] + .45, .46, 1, { w: 800, c: '#d8322a', note: false });
          D.ball_([X, 0], .18, '#dcdfe8', 1); D.ring(X, 0, .18, 1, '#ffffff', .06); S.P.forEach(([r, q], i) => { if (r > 5 && !(vol === 2 && i === S.P.length - 1)) D.croix(...P(r, q), .15, .55); });
          if (vol) { const f = Math.min(1, u / 2.2), r = S.D_ * f, p = P(r, S.dir), g = 4 * f * (1 - f); D.ligne([[X, 0], p], '#ffffff', .07, 1, { tirets: 1 }); D.ball_([p[0] + .5 * g, p[1] - .5 * g], .15, 'rgba(27,22,51,.25)', 1); D.ball_(p, .16 + .12 * g, '#3a4056', 1); if (vol === 2) { D.ring(...p, .2 + .35 * Math.min(1, u - 2.2), Math.max(0, 1 - (u - 2.2)), '#ffffff', .08); if (S.D_ > 5) Dc.lab(n(S.D_) + ' m', Math.min(p[0], w2 / 2 - 1.3), p[1] + (p[1] > 1.5 ? -.7 : .7), 1, '#ffffff', .56); } }
        });
      }
    });
    function dire(S) {
      const q = S.dir, bon = Math.abs(q) <= DEMI, tot = q < 0; if (!S.vol && !S.P.length) return S.dit('Au ralenti, un tour dure 3,6 s. Lâche au moment où la vitesse du marteau pointe vers le terrain.', 'In slow motion, a turn takes 3.6 s. Let go when the velocity of the hammer points towards the field.'); if (S.vol === 1) return S.dit('Le marteau suit la tangente...', 'The hammer follows the tangent...'); if (!S.vol) return;
      const de = n(Math.abs(q), 0); if (S.D_ < 5) S.dit(`Dans le filet! Lâché ${tot ? 'trop tôt' : 'trop tard'}, le marteau est parti à ${de}° de l’axe du terrain.`, `Into the net! Released ${tot ? 'too early' : 'too late'}, the hammer left at ${de}° from the axis of the field.`);
      else if (!bon) S.dit(`Lancer nul : lâché un peu ${tot ? 'trop tôt' : 'trop tard'}, le marteau est tombé hors du secteur, à ${de}° de l’axe.`, `Foul throw: released a little ${tot ? 'too early' : 'too late'}, the hammer landed outside the sector, at ${de}° from the axis.`);
      else if (S.D_ > 80.51) S.dit(`${n(S.D_)} m : tu dépasses les 80,51 m de Camryn Rogers! La portée dépend du carré de la vitesse.`, `${n(S.D_)} m: you beat Camryn Rogers’s 80.51 m! The range depends on the square of the speed.`);
      else S.dit(`Bon lancer : ${n(S.D_)} m. Au lâcher, le câble était à ${n(90 - Math.abs(q), 0)}° de l’axe du terrain. Peux-tu aller plus loin?`, `Good throw: ${n(S.D_)} m. At release, the wire was at ${n(90 - Math.abs(q), 0)}° from the axis of the field. Can you throw farther?`);
    }
    dire(S);
  },

  /* time the red horse, read its radius, find its acceleration */
  chrono(root) {
    const n = (q, d = 1) => Dc.nb(q, d), L_ = [[4.0, 6.2], [2.5, 4.3], [5.0, 8.4], [3.5, 5.1], [4.5, 7.3], [3.0, 3.8]]; let no = 0; const acc = S => 4 * Math.PI ** 2 * S.rr / S.T ** 2;
    const S = Dc.sim(root, {
      cadre: [19, 9.2], tel: [10.6, 13.4], nom: ['Un manège vu d’en haut, avec un cheval rouge, une règle graduée en mètres et un chronomètre', 'A merry-go-round seen from above, with a red horse, a ruler marked in metres and a stopwatch'],
      boutons: { chrono: [['Départ ou arrêt', 'Start or stop'], S => { if (S.c === 1) { S.c = 2; S.s = S.t - S.tc; } else { S.c = 1; S.tc = S.t; S.s = 0; } }], nouveau: [['Nouveau manège', 'New merry-go-round'], S => { no++; [S.rr, S.T] = L_[no % L_.length]; S.c = 0; S.s = 0; S.fin = 0; R.vide(); dire(S); S.peindre(); }] },
      etat: { a: 1, rr: L_[0][0], T: L_[0][1], c: 0, tc: 0, s: 0, fin: 0 }, langue: S => S.fin ? bilan(S) : dire(S), debut: S => S.zero(true), tic: (S, dt) => { S.a += 2 * Math.PI / S.T * dt; },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, z = v ? .74 : .68, x = v ? 0 : -2.9, y = v ? 1.55 : .22; D.plaque(0, 0, 2 * b.r + 1, b.h - b.b + 1, '#d9e6c6', 1, 0); for (const [X, Y, r] of v ? [[-4.6, 6.2, .8], [4.7, 6.0, .9]] : [[-9.0, 4.0, .9], [-9.2, -3.9, .8], [3.0, 4.3, .7]]) { D.ball_([X, Y], r, '#5f9f63', 1); D.ball_([X - r * .22, Y + r * .22], r * .62, '#7db77c', 1); }
        Dy.manege(x, y, z, S.a, { montre: [[S.rr, 0, { c: '#d8322a', haut: '#d8322a', robe: '#ffffff', enfant: 1, k: 1.7, cheveux: '#5a3a24' }]], sous: () => D.ring(x, y, S.rr * z, .8, '#d8322a', .05) });
        /* the ruler, from the axis to the edge, and the mark on the ground */
        const w = 6 * z, Y = y - .30; D.plaque(x + w / 2, Y, w + .3, .60, '#fff7d6', .96, .05); D.ring(x, y, .05, 1, '#23222e', .05); for (let i = 0; i <= 60; i++) if (i % 5 === 0) D.ligne([[x + i * z / 10, Y + .30], [x + i * z / 10, Y + (i % 10 ? .12 : .02)]], '#23222e', .035, 1); for (let i = 0; i <= 6; i++) D.big(String(i), x + i * z, Y - .13, v ? .36 : .30, 1, { w: 750, note: false }); D.big('m', x + w + .02, Y + .12, .24, 0);
        const xm = x - 6.15 * z; D.ligne([[xm - .05, y], [xm - .75, y]], '#d8322a', .13, 1); D.ligne([[xm - .75, y], [xm - .75, y + .8], [xm - .2, y + .58], [xm - .75, y + .36]], '#d8322a', .06, 1, { ferme: 1, plein: '#d8322a' });
        const X = v ? -2.7 : 6.2, C = v ? -4.45 : .9, r = v ? 1.0 : 1.75; Dc.chrono(X, C, r, S.c === 1 ? S.t - S.tc : S.s); if (!v) D.big(Dc.tr('Le repère rouge|t’aide à compter|les tours.', 'The red flag|helps you count|the turns.'), 6.2, -3.4, .44, 1, { w: 600, c: '#3d4560', note: false }); else D.big(Dc.tr('Le repère rouge|t’aide à compter|les tours.', 'The red flag|helps you count|the turns.'), 2.2, -4.9, .46, 1, { w: 600, c: '#3d4560', note: false });
      }
    });
    const R = Dc.reponse(root, ['Accélération du cheval rouge :', 'Acceleration of the red horse:'], ['m/s²', 'm/s²'], () => acc(S), .06, () => { S.fin = 1; bilan(S); return [`T = ${n(S.T)} s et r = ${n(S.rr)} m : 4π² × ${n(S.rr)} ÷ ${n(S.T)}² = ${n(acc(S), 2)} m/s².`, `T = ${n(S.T)} s and r = ${n(S.rr)} m: 4π² × ${n(S.rr)} ÷ ${n(S.T)}² = ${n(acc(S), 2)} m/s².`]; }, ['Chronomètre cinq tours et divise par 5. Puis a = 4π²r ÷ T².', 'Time five turns and divide by 5. Then a = 4π²r ÷ T².']);
    function dire(S) { S.dit('Le manège tourne à vitesse constante. Déclenche le chronomètre quand le cheval rouge passe au repère.', 'The merry-go-round turns at constant speed. Start the stopwatch when the red horse passes the flag.'); }
    function bilan(S) { S.dit('Si tu te trompes de 0,2 s en appuyant, l’erreur sur T est de 0,2 s avec un tour, mais de 0,04 s avec cinq tours.', 'If you are 0.2 s off when you press, the error on T is 0.2 s with one turn, but only 0.04 s with five turns.'); }
    dire(S);
  }
};
