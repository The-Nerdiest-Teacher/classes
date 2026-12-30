const ACTIVITES = {
  /* a coaster to build: the start and two hills, no motor. The second hill has to be passed between 50 and 60 km/h */
  manege(root) {
    const X = [28, 52, 76, 100, 122, 131], g = 9.8, kmh = S => 3.6 * Math.sqrt(2 * g * Math.max(0, S.h0 - S.h2)), piste = S => En.piste([[-7, S.h0], [2, S.h0], [6, S.h0 - Math.min(2.2, S.h0 * .06)], [15, 2 + (S.h0 - 2) * .5], [X[0], 2], [X[0] + 11, 2 + (S.h1 - 2) * .5], [X[1], S.h1], [X[1] + 13, 2 + (S.h1 - 2) * .5], [X[2], 2], [X[2] + 11, 2 + (S.h2 - 2) * .5], [X[3], S.h2], [X[3] + 11, 2 + (S.h2 - 2) * .5], [X[4], 2], [X[5], 2]]);
    const S = Dc.sim(root, {
      cadre: [18, 8.6], tel: [10.6, 8.4], nom: ['Un train de montagnes russes sans moteur, un départ et deux bosses', 'A roller coaster train with no motor, a start and two hills'],
      curseurs: { h0: { nom: ['Départ', 'Start'], min: 10, max: 50, pas: 1, val: 30, u: 'm' }, h1: { nom: ['Première bosse', 'First hill'], min: 5, max: 45, pas: 1, val: 33, u: 'm' }, h2: { nom: ['Deuxième bosse', 'Second hill'], min: 5, max: 45, pas: 1, val: 8, u: 'm' } },
      boutons: { lancer: [['Lancer', 'Launch'], S => { S.fin = 0; S.vu = 0; S.q = En.glisse(S.R, { s0: S.R.s(1), v0: .7, T: 60 }); S.zero(true); S.dit('…', '…'); }] }, etat: { fin: 0, vu: 0, q: null, R: null },
      change: S => { S.fin = 0; S.vu = 0; S.q = null; S.R = piste(S); S.zero(); dire(S); }, langue: S => S.fin ? bilan(S) : dire(S),
      tic: S => { const q = S.q.at(S.t * 1.7); S.max = Math.max(S.t ? S.max || 0 : 0, q.x); if (!S.fin) { if (q.x >= X[3]) { const k = Math.round(kmh(S)); S.vu = 1; S.fin = k < 50 ? 2 : k > 60 ? 3 : 1; bilan(S); } else if (q.v < -1.5) { S.fin = S.max < X[1] ? 4 : 5; S.arret = S.t + 1.6; bilan(S); } } if (S.fin > 3 && S.t > S.arret || S.t * 1.7 >= S.q.T) S.marche = false; },
      dessin: (d, S) => {
        const v = d.v, z = v ? .068 : .112, x = v ? -4.5 : -8.05, y = v ? -3.1 : -3.35, R = S.R || (S.R = piste(S)), q = S.q ? S.q.at(S.t * 1.7) : { s: R.s(1), x: 1, h: S.h0, v: 0 }, H = S.h0, Y = h => y + h * z, W = v ? 5.3 : 9; Dc.ciel('jour', 1, { y }); Dc.collines(y, 1.1, 1); for (const [i, a] of [16, 33, 62, 80, 118, 132].entries()) Dc.arbre(x + a * z, y, (v ? .15 : .2) + .04 * (i % 3), {}); Dc.sol(y, 'herbe', 1);
        En.montagne(R, x, y, z, { pas: 8 }); if (S.q) { const Q = R.pts.filter(p => p[0] >= 1 && p[0] <= Math.min(S.fin ? S.max : 1e3, Math.max(S.max || 0, q.x))); if (Q.length > 1) { const P = Q.map(p => [x + p[0] * z, Y(p[1])]), a = P[0][0], b = P[P.length - 1][0]; D.ligne([[a, y], ...P, [b, y]], Dc.C.Eg, 0, .28, { ferme: 1, plein: Dc.C.Eg }); D.ligne([[a, Y(H)], ...P, [b, Y(H)]], Dc.C.Ec, 0, .28, { ferme: 1, plein: Dc.C.Ec }); } }
        D.ligne([[-W + .15, Y(H)], [v ? W - .15 : 6.9, Y(H)]], '#d8322a', .06, 1, { tirets: 1 }); En.convoi(R, q.s, x, y, z, v ? .27 : .36, { n: 2, bras: q.v > 9 });
        Dc.mot(S.h1 + ' m', x + X[1] * z, Y(S.h1) + (v ? .42 : .5), v ? .40 : .44, S.fin || !S.q || Math.abs(q.x - X[1]) > 9 ? 1 : 0, { w: 700 }); Dc.mot(S.h2 + ' m', x + X[3] * z, Y(S.h2) + (v ? .42 : .5), v ? .40 : .44, !S.q || Math.abs(q.x - X[3]) > 9 && !S.vu ? 1 : 0, { w: 700 }); D.big(H + ' m', x + (v ? 8 : 8.5) * z + (v ? .55 : .62), Y(H) + (v ? .32 : .36), v ? .40 : .44, 1, { w: 700, c: '#b3261a' });
        if (S.vu) Dc.lab(Math.round(kmh(S)) + ' km/h', x + X[3] * z, Y(S.h2) + (v ? .62 : .85), 1, S.fin === 1 ? Dc.P.vert : Dc.P.or, v ? .44 : .5); const h = cl(q.h, 0, H), E = H;
        if (v) { D.carte(0, 2.95, 10.0, 1.9, 1); Dc.cadran(-3.7, 2.95, .82, Math.abs(q.v) * 3.6, 120, { n: 4 }); D.big(Math.round(Math.abs(q.v) * 3.6) + ' km/h', -1.75, 2.95, .44, 1, { w: 720 }); const w = 5.0, a = -.45, u = h / E; D.plaque(a + w * u / 2, 2.95, w * u, .8, Dc.C.Eg, 1, .03); D.plaque(a + w * (1 + u) / 2, 2.95, w * (1 - u), .8, Dc.C.Ec, 1, .03); if (u > .16) D.big('E~g~', a + w * u / 2, 2.95, .46, 1, { c: '#ffffff', w: 750, note: false }); if (u < .84) D.big(En.Ec, a + w * (1 + u) / 2, 2.95, .46, 1, { c: '#ffffff', w: 750, note: false }); }
        else { Dc.barres(7.95, -2.55, 1.0, 5.0, [[h, Dc.C.Eg, ''], [E - h, Dc.C.Ec, '']], E, 1); const Yb = k => -2.55 + 5.0 * k / E; if (h > E * .14) D.big('E~g~', 7.95, Yb(h / 2), .46, 1, { c: '#ffffff', w: 750, note: false }); if (h < E * .86) D.big(En.Ec, 7.95, Yb((h + E) / 2), .46, 1, { c: '#ffffff', w: 750, note: false }); Dc.cadran(5.0, 3.05, 1.05, Math.abs(q.v) * 3.6, 120, { n: 4, unit: 'km/h' }); }
      }
    });
    S.R = piste(S);
    function dire(S) { S.dit('Quelle différence de hauteur donne 50 km/h? Et 60 km/h? Règle les hauteurs, puis lance.', 'What difference in height gives 50 km/h? And 60 km/h? Set the heights, then launch.'); }
    function bilan(S) {
      const k = Math.round(kmh(S)), d = S.h0 - S.h2, ms = Dc.nb(kmh(S) / 3.6, 1);
      if (S.fin === 1) S.dit(`Réussi! Le train est ${d} m plus bas que son départ : √(2 × 9,8 × ${d}) = ${ms} m/s, soit ${k} km/h. Change maintenant la première bosse : la vitesse sur la deuxième change-t-elle?`, `You did it! The train is ${d} m lower than its start: √(2 × 9.8 × ${d}) = ${ms} m/s, or ${k} km/h. Now change the first hill: does the speed on the second one change?`);
      else if (S.fin === 2) S.dit(`Trop lent : ${k} km/h. Le train n’est que ${d} m plus bas que son départ. Il lui faut une plus grande différence de hauteur.`, `Too slow: ${k} km/h. The train is only ${d} m lower than its start. It needs a greater difference in height.`);
      else if (S.fin === 3) S.dit(`Trop vite : ${k} km/h. Le train est ${d} m plus bas que son départ. Il faut une plus petite différence de hauteur.`, `Too fast: ${k} km/h. The train is ${d} m lower than its start. The difference in height must be smaller.`);
      else S.dit(`Le train s’arrête à ${S.h0} m, puis recule. Sans moteur, il ne peut pas monter plus haut que son départ. La ${S.fin === 4 ? 'première' : 'deuxième'} bosse est trop haute.`, `The train stops at ${S.h0} m, then rolls back. With no motor, it cannot go higher than its start. The ${S.fin === 4 ? 'first' : 'second'} hill is too high.`);
    }
    dire(S); S.peindre();
  },

  /* throws from a balcony: the angle, the speed and the height. Does the angle change the speed at the ground? */
  lancers(root) {
    const g = 9.8, K = ['#c9187a', '#1f55e0', '#e86400', '#12884f'], vol = q => { const a = Ph.rad(q.a), vx = Math.abs(q.a) === 90 ? 0 : q.v * Math.cos(a), vy = q.v * Math.sin(a); return { vx, vy, T: (vy + Math.sqrt(vy * vy + 2 * g * q.h)) / g, vf: Math.sqrt(q.v * q.v + 2 * g * q.h) }; };
    const S = Dc.sim(root, {
      cadre: [18, 8.6], tel: [10.6, 11.6], nom: ['Des balles lancées d’un balcon à différents angles', 'Balls thrown from a balcony at different angles'],
      curseurs: { a: { nom: ['Angle', 'Angle'], min: -90, max: 90, pas: 15, val: 60, texte: v => (v < 0 ? '−' + -v : v) + '°' }, v: { nom: ['Vitesse du lancer', 'Speed of the throw'], min: 6, max: 14, pas: 1, val: 12, u: 'm/s' }, h: { nom: ['Hauteur du lancer', 'Height of the throw'], min: 2, max: 10, pas: 1, val: 5, u: 'm' } },
      boutons: { lancer: [['Lancer', 'Throw'], S => { S.L = [...S.L, { a: S.a, v: S.v, h: S.h, n: S.n++ }].slice(-4); S.fin = 0; S.zero(true); S.dit('…', '…'); }], effacer: [['Effacer', 'Clear'], S => { S.L = []; S.fin = 0; S.zero(); dire(S); }] }, etat: { L: [], fin: 0, n: 0 },
      change: S => { S.marche = false; if (S.L.length) S.fin = 1; dire(S); }, langue: S => S.fin ? bilan(S) : dire(S), tic: S => { if (S.t >= vol(S.L[S.L.length - 1]).T) { S.marche = false; S.fin = 1; bilan(S); } },
      dessin: (d, S) => {
        const v = d.v, z = v ? .30 : .335, x = v ? -4.0 : -6.9, y = v ? -4.7 : -3.55, W = v ? 5.4 : 9.1, N = S.L.length, yb = y + S.h * z; Dc.ciel('jour', 1, { y }); Dc.collines(y, 1.0, 1); Dc.sol(y, 'herbe', 1);
        const w = x + W; D.plaque(-W + w / 2 - .06, y + 5, w - .1, 10, '#c98f6b', 1, 0); for (let i = 0; i < 26; i++) D.ligne([[-W, y + i * .4], [x - .1, y + i * .4]], 'rgba(120,70,45,.32)', .03, 1); for (let i = 0; i < 26; i++) D.ligne([[-W + .5 + (i % 2) * .45, y + i * .4], [-W + .5 + (i % 2) * .45, y + i * .4 + .4]], 'rgba(120,70,45,.32)', .03, 1);
        const pied = yb - 1.75 * z * 1.15; D.plaque(x - .3, pied - .07, 1.1, .16, '#8d8f9c', 1, .03); D.plaque(x + .12, (pied + yb) / 2 - .12, .05, .42, '#6f7280', 1, 0); Dc.perso(x - .22, pied, z * 1.15, { pose: 'lance', p: S.marche ? .75 : .45, qui: 1, ombre: 0 }); Dc.cote(x - (v ? 1.15 : 1.75), y, x - (v ? 1.15 : 1.75), yb, S.h + ' m', 1, { size: v ? .40 : .44, cote: -1 });
        const O = q => [x + .12, y + q.h * z]; S.L.forEach((q, i) => { const F = vol(q), c = K[q.n % 4], der = i === N - 1, t = der && !S.fin ? Math.min(S.t, F.T) : F.T, P = k => [O(q)[0] + F.vx * k * z, O(q)[1] + (F.vy * k - g * k * k / 2) * z], T = []; for (let k = 0; k <= 36; k++) T.push(P(t * k / 36)); if (t > .02) D.ligne(T, c, .07, der ? 1 : .55, { tirets: 1 }); const p = P(t); Dc.balle('tennis', p[0], p[1] + .02, v ? .13 : .14, t * 6, 1); if (t >= F.T - 1e-6) { const l = F.vf * (v ? .085 : .095), n = Math.hypot(F.vx, F.vf), vf = Math.sqrt(F.vf ** 2 - F.vx ** 2); void n; Dc.vec(p[0] - F.vx / F.vf * l, p[1] + vf / F.vf * l, F.vx / F.vf * l, -vf / F.vf * l, c, { w: .11, al: der ? 1 : .55 }); } });
        if (!S.marche) { const a = Ph.rad(S.a), l = S.v * (v ? .085 : .095); Dc.vec(...O(S), l * Math.cos(a), l * Math.sin(a), Dc.C.v, { w: .11 }); }
        const T = [[Dc.tr('Angle', 'Angle'), Dc.tr('Départ', 'Start'), Dc.tr('Hauteur', 'Height'), Dc.tr('Durée', 'Time'), Dc.tr('Au sol', 'At ground')], ...(N ? S.L : [{ a: S.a, v: S.v, h: S.h, essai: 1 }]).map((q, i) => { const f = !q.essai && (i < N - 1 || S.fin) ? vol(q) : null; return [(q.a < 0 ? '−' + -q.a : q.a) + '°', q.v + ' m/s', q.h + ' m', f ? Dc.q(f.T, 1, 's') : '…', f ? Dc.q(f.vf, 1, 'm/s') : '…']; })], ht = v ? .60 : .58;
        Ph.tableau(v ? .1 : 4.35, (v ? 5.35 : 3.95) - .2 - (.62 + (T.length - 1) * ht) / 2, v ? [1.75, 1.75, 1.75, 1.45, 2.1] : [1.75, 1.6, 1.6, 1.45, 1.9], T, { h: ht, tete: .62, size: v ? .38 : .40, puces: N ? S.L.map(q => K[q.n % 4]) : [Dc.C.v] }); 
      }
    });
    function dire(S) { if (!S.L.length) S.dit('Lance une première balle. Change ensuite l’angle, sans toucher au reste, et lance encore.', 'Throw a first ball. Then change the angle, without touching the rest, and throw again.'); }
    function bilan(S) {
      const L_ = S.L, q = L_[L_.length - 1], f = vol(q), n = Dc.nb(f.vf, 1), T = Dc.nb(f.T, 1), P = L_.slice(0, -1), meme = P.filter(p => p.v === q.v && p.h === q.h && p.a !== q.a), plus = P.some(p => p.h === q.h && p.v !== q.v), haut = P.some(p => p.v === q.v && p.h !== q.h);
      if (plus && haut) S.dit(`Tu as les deux façons : lancer plus vite ou partir de plus haut. Ici, la balle touche le sol à ${n} m/s.`, `You have both ways: throw faster or start higher. Here, the ball hits the ground at ${n} m/s.`);
      else if (meme.length) S.dit(`Encore ${n} m/s! L’angle change la durée et la direction, pas la vitesse d’arrivée. L’énergie totale est la même.`, `${n} m/s again! The angle changes the time and the direction, not the final speed. The total energy is the same.`);
      else if (plus || haut) S.dit(`${plus ? 'Un lancer plus rapide donne plus d’énergie cinétique au départ' : 'Une plus grande hauteur donne plus d’énergie gravitationnelle au départ'} : la vitesse au sol n’est plus la même, ${n} m/s. Trouve l’autre façon de la changer.`, `${plus ? 'A faster throw gives more kinetic energy at the start' : 'A greater height gives more gravitational energy at the start'}: the speed at the ground is no longer the same, ${n} m/s. Find the other way to change it.`);
      else if (P.some(p => p.v !== q.v && p.h !== q.h)) S.dit(`Vitesse au sol : ${n} m/s. Tu as changé la vitesse et la hauteur en même temps. Change une seule chose à la fois pour savoir laquelle agit.`, `Speed at the ground: ${n} m/s. You changed the speed and the height at the same time. Change only one thing at a time to know which one matters.`);
      else S.dit(`La balle touche le sol à ${n} m/s, après ${T} s. Change l’angle et lance encore.`, `The ball hits the ground at ${n} m/s, after ${T} s. Change the angle and throw again.`);
    }
    dire(S);
  }
};
