const ACTIVITES = {
  /* reaction, then braking, before a moose 60 m away: the greatest speed on each road */
  frein(root) {
    const MU = [.70, .40, .20, .10], N = [['sèche', 'dry'], ['mouillée', 'wet'], ['enneigée', 'snowy'], ['glacée', 'icy']], g = 9.8, D0 = 60, calc = S => { const v = S.v / 3.6, a = MU[S.route] * g, dr = v * S.tr, df = v * v / 2 / a; return { v, a, dr, df, d: dr + df }; };
    const S = Dc.sim(root, {
      cadre: [18, 8.4], tel: [10.6, 11.4], nom: ['Une voiture roule vers un orignal arrêté à 60 mètres', 'A car drives towards a moose standing 60 metres away'],
      curseurs: { v: { nom: ['Vitesse', 'Speed'], min: 20, max: 120, pas: 5, val: 80, u: 'km/h' }, tr: { nom: ['Temps de réaction', 'Reaction time'], min: .7, max: 3, pas: .1, val: 1.5, u: 's' } },
      choix: { route: { nom: ['Route', 'Road'], options: [['Sèche', 'Dry'], ['Mouillée', 'Wet'], ['Neige', 'Snow'], ['Glace', 'Ice']], val: 0 } },
      boutons: { rouler: [['Rouler', 'Drive'], S => { S.fin = 0; S.zero(true); S.dit('…', '…'); }] }, etat: { fin: 0, rec: [0, 0, 0, 0] },
      change: (S, n) => { S.fin = 0; S.zero(); if (n === 'tr') S.rec = [0, 0, 0, 0]; dire(S); }, langue: S => S.fin ? bilan(S) : dire(S),
      tic: S => { const q = calc(S), e = etat(S); if (e.d >= D0 || e.v <= 0) { S.marche = false; S.fin = q.d <= D0 ? 1 : 2; if (S.fin === 1) S.rec[S.route] = Math.max(S.rec[S.route], S.v); bilan(S); } },
      dessin: (d, S) => {
        const v = d.v, q = calc(S), e = etat(S), z = v ? .115 : .213, zc = v ? .44 : .62, xs = v ? -3.25 : -6.4, y = v ? -2.0 : -2.05, x = xs + e.d * z, xr = xs + Math.min(e.d, q.dr) * z, ki = ['route', 'route', 'neige', 'glace'][S.route], mot = (s, x, y, c = INK, k = .46) => S.route > 1 ? Dc.mot(s, x, y, k, 1, { w: 720, c }) : D.big(s, x, y, k, 1, { c: '#ffffff', w: 720, note: false });
        Dc.ciel('jour', 1, { y }); Dc.collines(y, 1.2, 1, S.route > 1 ? { c: '#e6eef8', c2: '#d5e1ef' } : {}); for (let i = 0; i < 9; i++) Dc.sapin((v ? -5 : -8.6) + i * (v ? 1.28 : 2.15) + .5 * hasard(i), y, (v ? .24 : .30) * (.8 + .5 * hasard(i + 9))); Dc.sol(y, ki, 1, { z: .5 }); if (S.route === 1) { D.plaque(0, y - 3, 30, 6, 'rgba(120,165,230,.28)', 1, 0); for (let i = 0; i < 26; i++) { const X = (hasard(i) - .5) * 20, Y = mod(hasard(i + 30) * 8 - S.t * 9, 8) + y; D.ligne([[X, Y], [X - .05, Y - .35]], 'rgba(90,130,200,.45)', .04, 1); } }
        if (e.d > .05) { D.plaque((xs + xr) / 2, y - .26, xr - xs, .32, '#ffcf4d', 1, .03); if (e.d > q.dr) D.plaque((xr + x) / 2, y - .26, x - xr, .32, '#ef5b45', 1, .03); }
        const X = xs + D0 * z; Dc.ombre(X + 1.5 * zc, y, 2.6 * zc, 1); D.pic('orignal', X + 1.5 * zc, y + 1.42 * zc, 3.3 * zc, 1); D.ligne([[X, y - .55], [X, y + 2.9 * zc]], INK, .05, 1, { tirets: 1 }); mot('60 m', X, y - .92);
        if (e.d > q.dr) for (const k of [-3.55, -.85]) D.ligne([[xr + k * zc, y - .03], [x + k * zc, y - .03]], S.route > 1 ? 'rgba(90,110,150,.5)' : 'rgba(20,18,30,.55)', .09, 1); Dc.auto(x - 2.2 * zc, y, zc, { c: '#1f55e0', d: e.d, frein: e.d > q.dr, chauffeur: 1 });
        if (S.fin) { mot(Dc.nb(q.dr) + ' m', (xs + Math.min(xr, X)) / 2, y - .92, '#8a5a00', .44); if (x - xr > (v ? 1.0 : 1.2)) mot(Dc.nb(Math.min(q.df, D0 - q.dr)) + ' m', (xr + x) / 2, y - .92, '#b3261a', .44); }
        Dc.cadran(v ? -3.5 : -6.9, v ? 3.75 : 2.45, v ? 1.5 : 1.45, e.v * 3.6, 140, { n: 7, unit: 'km/h' });
        const T = [[Dc.tr('Route', 'Road'), Dc.tr('Arrêt réussi', 'Stopped in time')], ...N.map((n, i) => [Dc.tr(...n), S.rec[i] ? S.rec[i] + ' km/h' : '…'])]; Ph.tableau(v ? 1.75 : 4.6, v ? 3.6 : 2.3, v ? [2.5, 3.6] : [3.0, 4.2], T, { h: v ? .62 : .60, tete: v ? .66 : .64, size: v ? .42 : .44, fort: [S.route + 1, '#fff1cf'] });
      }
    });
    function etat(S) { const q = calc(S), t = S.t * 1.3; if (t < S.tr) return { d: q.v * t, v: q.v }; const r = Math.min(t - S.tr, q.v / q.a), d = q.dr + q.v * r - q.a * r * r / 2; return d >= D0 ? { d: D0, v: Math.sqrt(Math.max(0, q.v * q.v - 2 * q.a * Math.max(0, D0 - q.dr))) } : { d, v: q.v - q.a * r }; }
    function dire(S) { S.dit('Choisis une vitesse et une route, puis roule.', 'Choose a speed and a road, then drive.'); }
    function bilan(S) {
      const q = calc(S), a = Dc.nb(q.dr), b = Dc.nb(q.df), n = Dc.nb(q.d);
      if (S.fin === 1) S.dit(`Arrêt en ${n} m : ${a} m pour réagir et ${b} m pour freiner. Peux-tu rouler un peu plus vite sur cette route?`, `Stopped in ${n} m: ${a} m to react and ${b} m to brake. Can you drive a little faster on this road?`);
      else if (q.dr >= D0) S.dit(`La voiture arrive à l’orignal à ${S.v} km/h, avant même que les freins agissent. La réaction seule prend ${a} m.`, `The car reaches the moose at ${S.v} km/h, before the brakes even begin to act. The reaction alone takes ${a} m.`);
      else S.dit(`La voiture arrive à l’orignal à ${Dc.nb(etat(S).v * 3.6)} km/h. Pour s’arrêter, il aurait fallu ${n} m.`, `The car reaches the moose at ${Dc.nb(etat(S).v * 3.6)} km/h. Stopping would have taken ${n} m.`);
    }
    dire(S);
  },

  /* how long must the fan push so that the cart passes the gate at the right speed? */
  pousser(root) {
    const Q = [{ m: 2, F: 10, a: 0, b: 3 }, { m: 1.2, F: 12, a: 0, b: 5 }, { m: 3, F: 15, a: 2, b: 4 }, { m: 2, F: -8, a: 4, b: 2 }, { m: .8, F: 20, a: 1, b: 6 }], X0 = .5, X1 = 2.95, W = q => .5 * q.m * (q.b ** 2 - q.a ** 2), bon = q => W(q) / q.F;
    const v2 = (q, x, d) => q.a ** 2 + 2 * q.F / q.m * cl(x - X0, 0, d), S = Dc.sim(root, {
      cadre: [18, 8.2], tel: [10.6, 11], nom: ['Un chariot à ventilateur traverse une zone de poussée, puis passe un capteur', 'A fan cart crosses a pushing zone, then passes a photogate'],
      curseurs: { d: { nom: ['Longueur de la zone', 'Length of the zone'], min: .1, max: 2, pas: .05, val: .5, u: 'm', texte: v => Dc.nb(v, 2) + ' m' } },
      boutons: { lancer: [['Lancer', 'Launch'], S => { S.x = S.q.a ? 0 : X0; S.v = S.q.a; S.fin = 0; S.zero(true); S.dit('…', '…'); }], autre: [['Autre défi', 'Another challenge'], S => { S.n = (S.n + 1) % Q.length; neuf(S); }] },
      etat: { n: 0, q: Q[0], x: X0, v: 0, fin: 0 }, change: S => { S.x = S.q.a ? 0 : X0; S.v = S.q.a; S.fin = 0; S.zero(); dire(S); }, langue: S => S.fin ? bilan(S) : dire(S),
      tic: (S, dt) => { const q = S.q, h = dt * .5, dans = S.x >= X0 - 1e-9 && S.x < X0 + S.d, a = dans ? q.F / q.m : 0; S.x += S.v * h + a * h * h / 2; const w = v2(q, S.x, S.d); if (w <= 0) { S.v = 0; S.marche = false; S.fin = 3; return bilan(S); } S.v = Math.sqrt(w); if (S.x >= X1 && !S.fin) { S.fin = Math.abs(S.v - q.b) < .055 ? 1 : 2; bilan(S); } if (S.x >= 3.12) { S.x = 3.12; S.marche = false; } },
      dessin: (d, S) => {
        const v = d.v, q = S.q, z = v ? 2.85 : 4.35, x0 = v ? -4.75 : -8.2, y = v ? -2.4 : -2.0, X = x => x0 + x * z, on = S.marche && S.x >= X0 - .001 && S.x < X0 + S.d; D.plaque(0, 0, 24, 14, '#eef2f8', 1, 0); Dc.sol(y - .55, 'bois');
        D.plaque(X(X0 + S.d / 2), y + .75, S.d * z, 1.5, q.F > 0 ? 'rgba(201,24,122,.16)' : 'rgba(160,82,45,.18)', 1, .05); Dc.rail([X(-.12), y], [X(3.32), y], 1); Dc.cote(X(X0), y - .42, X(X0 + S.d), y - .42, Dc.q(S.d, 2, 'm'), 1, { size: .46, cote: -1 });
        Dc.porte(X(X1), y, v ? 1.25 : 1.6, { coupe: Math.abs(S.x - X1) < .08 }); Dc.chariot(X(S.x), y, .30 * z, { voile: 1, ventilo: on ? S.t : undefined, sens: q.F > 0 ? 1 : -1 }); if (on || (!S.marche && !S.fin)) Dc.vec(X(S.x) + (q.F > 0 ? .1 : -.1), y + (v ? 1.15 : 1.3), q.F * (v ? .085 : .11), 0, q.F > 0 ? Dc.C.Fa : Dc.C.Ff, { nom: 'F', val: Dc.nb(Math.abs(q.F)) + ' N', cote: 1, ou: .5, size: .44, al: S.marche ? 1 : .55 });
        Dc.ecran(S.fin && S.fin !== 3 ? Dc.q(Math.sqrt(Math.max(0, v2(q, X1, S.d))), 2, 'm/s') : '–', X(X1) - (v ? .35 : 0), y + (v ? 2.1 : 2.55), 1, .46);
        const L_ = [[Dc.tr('Masse', 'Mass'), Dc.q(q.m, 1, 'kg')], [Dc.tr('Force', 'Force'), Dc.nb(q.F) + ' N'], [Dc.tr('Vitesse au départ', 'Starting speed'), Dc.q(q.a, 1, 'm/s')], [Dc.tr('Vitesse demandée', 'Speed asked for'), Dc.q(q.b, 1, 'm/s')]]; Ph.tableau(v ? -1.25 : -3.6, v ? 3.45 : 2.15, v ? [3.9, 2.2] : [4.6, 2.6], [[Dc.tr('Défi ', 'Challenge ') + (S.n + 1), ''], ...L_], { h: .62, tete: .64, size: v ? .42 : .46, fort: [4, '#dfeaff'] });
        const E = .5 * q.m * S.v ** 2, but = .5 * q.m * q.b ** 2, mx = Math.max(but, .5 * q.m * q.a ** 2) * 1.5, xb = v ? 3.6 : 2.4, yb = v ? 2.05 : .75, hb = v ? 2.6 : 2.7; Dc.barres(xb, yb, .85, hb, [[Math.min(E, mx), Dc.C.Ec, '']], mx, 1); const yl = yb + hb * but / mx; D.ligne([[xb - .75, yl], [xb + .75, yl]], '#d8322a', .07, 1); D.big(Dc.tr('E~c~', 'E~k~'), xb, yb - .36, .48, 1, { c: sombre(Dc.C.Ec, .1), w: 750 }); D.big(Dc.tr('but', 'goal'), xb + (v ? 1.15 : 1.2), yl, .42, 1, { c: '#b3261a', w: 700 });
      }
    });
    function neuf(S) { S.q = Q[S.n]; S.x = S.q.a ? 0 : X0; S.v = S.q.a; S.fin = 0; S.zero(); dire(S); }
    function dire(S) { const q = S.q; q.F > 0 ? S.dit('Quelle longueur donne la bonne énergie? Calcule d’abord, puis lance.', 'What length gives the right energy? Calculate first, then launch.') : S.dit('Ici, le ventilateur souffle contre le mouvement : il freine le chariot.', 'Here, the fan blows against the motion: it slows the cart down.'); }
    function bilan(S) {
      const q = S.q, v = Dc.q(Math.sqrt(Math.max(0, v2(q, X1, S.d))), 2, 'm/s'), n = u => Dc.nb(u, 1); if (S.fin === 3) return S.dit('Le chariot s’arrête dans la zone : la force lui a retiré toute son énergie cinétique.', 'The cart stops inside the zone: the force has taken away all its kinetic energy.');
      if (S.fin === 1) return S.dit(`Bien calculé! Il fallait ${n(W(q))} J, et ${n(W(q))} ÷ ${q.F < 0 ? '(−' + -q.F + ')' : q.F} = ${Dc.nb(bon(q), 2)} m.`, `Well calculated! It took ${n(W(q))} J, and ${n(W(q))} ÷ ${q.F < 0 ? '(−' + -q.F + ')' : q.F} = ${Dc.nb(bon(q), 2)} m.`); const court = S.d < bon(q);
      S.dit(`Vitesse au capteur : ${v}. La zone est trop ${court ? 'courte' : 'longue'}. Trouve d’abord la variation de l’énergie cinétique, ½m(v₂² − v₁²).`, `Speed at the gate: ${v}. The zone is too ${court ? 'short' : 'long'}. First find the change in kinetic energy, ½m(v₂² − v₁²).`);
    }
    dire(S);
  }
};
