const ACTIVITES = {
  /* the same ball dropped on the Earth, on Mars and on the Moon */
  mondes(root) {
    const M = [[['Terre', 'Earth'], 9.8, 'herbe', ['#a9d3f7', '#eaf5ff']], [['Mars', 'Mars'], 3.7, 'mars', ['#e2b48c', '#f6dfc6']], [['Lune', 'Moon'], 1.6, 'lune', ['#0b1030', '#1a2150']]], duree = (h, g) => Math.sqrt(2 * h / g); let trouve = false;
    const dire = S => { const T = M.map(m => duree(S.h, m[1])); if (S.t <= 0) return S.dit('La même balle, à la même hauteur, sur trois mondes.', 'The same ball, at the same height, on three worlds.'); if (S.t < T[2]) return S.dit('Regarde les chronomètres.', 'Watch the stopwatches.'); if (Math.abs(T[0] - 2) < .026) { trouve = true; return S.dit('Oui! De 19,6 m, la chute dure 2,0 s sur Terre : ½ × 9,8 × 2,0² = 19,6 m.', 'Yes! From 19.6 m, the fall lasts 2.0 s on Earth: ½ × 9.8 × 2.0² = 19.6 m.'); } S.dit(`Sur Terre : ${T[0].toFixed(1).replace('.', ',')} s. Pour obtenir 2,0 s, il faut lâcher la balle ${T[0] < 2 ? 'de plus haut' : 'de plus bas'}.`, `On Earth: ${T[0].toFixed(1)} s. To get 2.0 s, the ball must be dropped from ${T[0] < 2 ? 'higher' : 'lower'}.`); };
    Dc.sim(root, {
      cadre: [18, 9.2], tel: [10.8, 11.2], nom: ['Trois balles tombent de la même hauteur sur la Terre, sur Mars et sur la Lune', 'Three balls fall from the same height on Earth, on Mars and on the Moon'],
      curseurs: { h: { nom: ['Hauteur', 'Height'], min: 2, max: 40, pas: .2, val: 10, u: 'm', d: 1 } },
      boutons: { lacher: [['Lâcher', 'Let go'], S => S.zero(true)], remettre: [['Remettre en place', 'Put back'], S => { S.zero(); dire(S); }] },
      change: S => { S.zero(); dire(S); }, debut: dire, langue: dire,
      tic: S => { if (S.t > duree(S.h, 1.6) + .4) { S.marche = false; } dire(S); },
      dessin(d, S) {
        const v = d.v, W = v ? 3.35 : 5.5, H = v ? 8.0 : 6.2, y = v ? .55 : .52, haut = Math.max(S.h, 10), pas = haut > 25 ? 10 : 5;
        M.forEach(([n, g, sol, c], i) => {
          const x = (i - 1) * (W + (v ? .2 : .5)), T = duree(S.h, g), dt = Math.min(S.t, T), nuit = i === 2;
          Dc.vue(x, y, W, H, 1, (w, h) => {
            const q = D.g.createLinearGradient(0, D.Y(h / 2), 0, D.Y(-h / 2)); q.addColorStop(0, c[0]); q.addColorStop(1, c[1]); D.g.fillStyle = q; D.g.fillRect(D.X(-w / 2), D.Y(h / 2), w * D.u, h * D.u); if (nuit) for (let k = 0; k < 26; k++) D.ball_([(hasard(k) - .5) * w, (hasard(k + 60) - .2) * h * .7], .025, '#fff', .7);
            const s = -h / 2 + .8, z = (h - 1.75) / haut, ink = nuit ? '#ffffff' : INK, X = -w / 2 + .32; Dc.sol(s, sol); D.ligne([[X, s], [X, s + haut * z]], ink, .05); for (let j = 0; j <= haut + .01; j += pas) { D.ligne([[X, s + j * z], [X + .22, s + j * z]], ink, .05); if (j) D.big(Dc.nb(j) + (j + pas > haut ? ' m' : ''), X + .34, s + j * z, .40, 1, { al: 'left', c: ink, w: 650, note: false }); }
            const Y = s + (S.h - .5 * g * dt * dt) * z, bx = v ? .55 : .5; D.ligne([[bx - (v ? .42 : .8), s + S.h * z], [bx + .8, s + S.h * z]], ink, .05, .8, { tirets: 1 }); for (let k = .5; k < dt; k += .5) Dc.balle('basket', bx, s + (S.h - .5 * g * k * k) * z + .24, .24, 0, .32); Dc.balle('basket', bx, Y + .24, .24, 0);
            if (S.t > .1 && S.t < T) Dc.vec(bx + .52, Y + .3, 0, -Math.max(.3, g * dt * (v ? .055 : .065)), Dc.C.v, { w: .14 }); if (S.t >= T) Dc.mot(Dc.nb(g * T, g * T < 9.95 ? 1 : 0) + ' m/s', bx, Y + .86, v ? .5 : .54, 1, { c: Dc.C.v, w: 750 });
          });
          D.big(Dc.tr(...n), x, y + H / 2 + .42, .56, 1, { w: 750 }); Dc.ecran(Dc.nb(dt, 1) + ' s', x, y - H / 2 - .6, 1, v ? .54 : .58, { w: 2.4, c: S.t >= T ? '#ffe08a' : '#8df0b4' }); if (v) D.big('g = ' + Dc.nb(g, 1), x, y - H / 2 - 1.5, .48, 1, { c: Dc.C.a, w: 750 }); else D.big('g = ' + Dc.nb(g, 1) + ' m/s²', x, y - H / 2 - 1.46, .46, 1, { c: Dc.C.a, w: 750 });
        });
      }
    });
  },

  /* a ball thrown straight up, with the two graphs drawn at the same time */
  lancer(root) {
    const fin = S => 2 * S.v0 / 9.8, zone = el('div'); let R;
    const dire = S => { const v = S.v0 - 9.8 * S.t, f = q => Dc.nb(q, 1); if (S.t <= 0) return S.dit('Choisis une vitesse, puis lance.', 'Choose a speed, then throw.'); if (S.t >= fin(S)) return S.dit(`La balle est de retour après ${(fin(S)).toFixed(1).replace('.', ',')} s. À quelle hauteur est-elle montée?`, `The ball is back after ${fin(S).toFixed(1)} s. How high did it go?`); if (S.marche) return S.dit(v > 0 ? 'Elle monte et ralentit.' : 'Elle descend et accélère.', v > 0 ? 'It is rising and slowing down.' : 'It is coming down and speeding up.'); S.dit(Math.abs(v) < .9 ? 'Ici, la vitesse est presque nulle. L’accélération, elle, n’a pas changé.' : v > 0 ? 'La vitesse pointe vers le haut, l’accélération vers le bas.' : 'La vitesse et l’accélération pointent vers le bas.', Math.abs(v) < .9 ? 'Here, the velocity is almost zero. The acceleration has not changed.' : v > 0 ? 'The velocity points up, the acceleration points down.' : 'The velocity and the acceleration both point down.'); };
    const S = Dc.sim(root, {
      cadre: [18, 8.4], tel: [10.8, 13.4], nom: ['Une balle lancée vers le haut, avec ses graphiques position-temps et vitesse-temps', 'A ball thrown upward, with its position–time and velocity–time graphs'],
      curseurs: { v0: { nom: ['Vitesse de départ', 'Starting speed'], min: 4, max: 14, pas: .5, val: 10, u: 'm/s', d: 1 } },
      boutons: { lancer: [['Lancer', 'Throw'], S => { R.vide(); R.montre(false); S.zero(true); dire(S); }], pause: [['Arrêter ou reprendre', 'Stop or go on'], S => { if (S.t > 0 && S.t < fin(S)) S.marche = !S.marche; dire(S); }], sommet: [['Aller au sommet', 'Go to the top'], S => { S.marche = false; S.t = S.v0 / 9.8; dire(S); S.peindre(); }] },
      change: S => { R.vide(); R.montre(false); S.zero(); dire(S); }, langue: dire,
      tic: S => { if (S.t >= fin(S)) { S.t = fin(S); S.marche = false; R.montre(true); } dire(S); },
      dessin(d, S) {
        const v = d.v, t = S.t, h = q => S.v0 * q - 4.9 * q * q, V = q => S.v0 - 9.8 * q, T = fin(S), H = S.v0 ** 2 / 19.6, W = v ? 10.4 : 6.0, Hh = v ? 5.6 : 8.1, x = v ? 0 : -5.9, y = v ? 3.8 : 0;
        Dc.vue(x, y, W, Hh, 1, (w, hh) => { const s = -hh / 2 + (v ? .5 : .9), z = (hh - (v ? 1.1 : 1.6)) / 12.6, bx = v ? .2 : .4, m = s + 1.95 * z; Dc.ciel('jour'); Dc.collines(s, .9); Dc.arbre(v ? 3.9 : -2.2, s, z, { h: v ? 6 : 5 }); if (v) Dc.maison(-3.4, s, z * .8); Dc.sol(s, 'herbe'); Dc.perso(bx - .26 * z, s, z, { qui: 1, mains: [[.25, 1.88], null], pose: { t: 0, te: t > .1 && t < T - .1 ? -20 : -10 } }); D.ligne([[bx - .5, m + H * z], [bx + .5, m + H * z]], '#7f8aa5', .05, t > 0 ? .9 : 0, { tirets: 1 }); const Y = m + h(t) * z; Dc.balle('tennis', bx, Y, .20, 0); const q = V(t) * (v ? .075 : .11); if (t > 0 && Math.abs(q) > .06) Dc.vec(bx - .55, Y, 0, q, Dc.C.v, { w: .15 }); if (t > 0) { Dc.vec(bx + .55, Y, 0, -.95, Dc.C.a, { w: .15 }); D.big('a', bx + 1.0, Y - .5, .5, 1, { c: Dc.C.a, w: 750, note: false }); D.big(Math.abs(q) > .06 ? 'v' : 'v = 0', bx - (Math.abs(q) > .06 ? 1.0 : 1.35), Y + q / 2, .5, 1, { c: Dc.C.v, w: 750, note: false }); } });
        const g = { w: v ? 8.0 : 9.0, x: v ? .55 : 3.8, size: .42, xmax: 3.1, xs: [0, 1, 2, 3], xt: 't (s)' }, G1 = Dc.graphe({ ...g, y: v ? -1.05 : 2.1, h: v ? 2.5 : 2.7, ymax: 11, ys: [0, 5, 10], yt: 'd (m)' }), G2 = Dc.graphe({ ...g, y: v ? -4.95 : -2.1, h: v ? 2.7 : 3.1, ymin: -15.5, ymax: 15.5, ys: [-10, 0, 10], yt: 'v (m/s)' });
        G1.axes(); G2.axes(); if (t > 0) { G2.aire(V, 0, Math.min(t, S.v0 / 9.8), Dc.C.d, 1); G1.trace(h, Dc.C.d, t, 1, { bout: 1 }); G2.trace(V, Dc.C.v, t, 1, { bout: 1 }); }
      }
    });
    root.append(zone); R = Dc.reponse(zone, ['Hauteur gagnée :', 'Height gained:'], ['m', 'm'], () => S.v0 ** 2 / 19.6, .03, () => { const a = S.v0.toFixed(1), b = (S.v0 ** 2 / 19.6).toFixed(1), c = q => q.replace('.', ','); return [`Au sommet, v~2~ = 0 : ${c(a)}² ÷ (2 × 9,8) = ${c(b)} m. C’est aussi l’aire verte.`, `At the top, v~2~ = 0: ${a}² ÷ (2 × 9.8) = ${b} m. It is also the green area.`]; }, ['La hauteur est l’aire du triangle vert : la moitié de la base fois la hauteur.', 'The height is the area of the green triangle: half of the base times the height.']); R.montre(false); dire(S);
  }
};
