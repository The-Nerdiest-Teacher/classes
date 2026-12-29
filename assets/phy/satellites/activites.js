const ACTIVITES = {
  /* Newton's cannon, in real units: the height of the mountain and the speed of the ball; three challenges */
  canon(root) {
    const GM = Ph.G * Ph.ASTRES.terre.M, R = Ph.ASTRES.terre.R, fait = new Set, liste = el('p', 'commandes'); root.append(liste);
    const DEFIS = [['faire tomber le boulet à plus de 5 000 km du canon', 'land the ball more than 5,000 km from the cannon'], ['le mettre sur une orbite circulaire', 'put it on a circular orbit'], ['le faire partir pour toujours', 'make it leave for good']];
    const defis = () => { liste.innerHTML = bi('À réussir : ', 'Challenges: ') + DEFIS.map((d, i) => fait.has(i) ? `<s>${deux(d)}</s>` : `<b>${deux(d)}</b>`).join(', ') + '.'; }; defis();
    const pas = (S, dt) => { const n = Math.ceil(dt / 4), h = dt / n; for (let i = 0; i < n; i++) { let r = Math.hypot(S.x, S.y), k = GM / r ** 3; S.vx -= k * S.x * h / 2; S.vy -= k * S.y * h / 2; const x = S.x, y = S.y; S.x += S.vx * h; S.y += S.vy * h; r = Math.hypot(S.x, S.y); k = GM / r ** 3; S.vx -= k * S.x * h / 2; S.vy -= k * S.y * h / 2; S.temps += h; S.min = Math.min(S.min, r); S.max = Math.max(S.max, r); S.angle += Math.atan2(x * S.y - y * S.x, x * S.x + y * S.y); if (r < R) { S.sol = 1; return; } if (S.angle <= -2 * Math.PI) { S.tour = 1; return; } } };
    const rond = v => Dc.nb(Math.round(v / 100) * 100), prevu = S => { const r0 = R + S.h * 1e3, f2 = (S.v * 1e3) ** 2 * r0 / GM; return f2 >= 1.9999 ? Infinity : r0 * Math.max(1, f2 / (2 - f2)); };
    const S = Dc.sim(root, {
      cadre: [18, 9], tel: [10.5, 11.5], nom: ['Le canon tire un boulet autour de la Terre', 'The cannon fires a ball around the Earth'],
      curseurs: { h: { nom: ['Hauteur de la montagne', 'Height of the mountain'], min: 200, max: 6000, pas: 200, val: 1000, u: 'km' }, v: { nom: ['Vitesse du boulet', 'Speed of the ball'], min: 0, max: 12, pas: .1, val: 4, u: 'km/s' } },
      boutons: { tirer: [['Tirer', 'Fire'], S => lancer(S)], effacer: [['Effacer les traces', 'Clear the paths'], S => { S.traces = []; S.P = null; S.zero(); dire(S); }] },
      etat: { traces: [], P: null }, change: S => { if (S.marche) finir(S, false); S.P = null; S.zero(); dire(S); }, langue: S => { defis(); S.mot ? S.mot() : dire(S); },
      tic: (S, dt) => { if (!S.P) return; pas(S, dt * S.vite); S.P.push([S.x, S.y]); const loin = Math.hypot(S.x, S.y) > S.vue * 1.5; if (S.sol || S.tour || loin) { S.marche = false; finir(S, true, loin); } },
      dessin: (d, S) => {
        const v = d.v, cible = Math.max(R * 1.42, Math.min(prevu(S) * 1.08, R * 9)), b = d.bords, m = Math.min(b.h, v ? b.r : 99) - .35; S.vue = cible; const z = m / cible, r = R * z, h = S.h * 1e3 * z, P = ([x, y]) => [x * z, y * z]; d.plaque(0, 0, b.r - b.l, b.h - b.b, '#0d1233', 1, 0); Ph.etoiles(70, .8);
        Ph.astre('terre', 0, 0, r, { rot: 1.4, jour: 125 }); for (const q of S.traces) d.ligne(q.P.filter((_, i) => i % 2 === 0 || i === q.P.length - 1).map(P), q.c, .06, .55);
        const lancement = [0, r + h]; d.ligne([[-.35 - h * .22, Math.sqrt(Math.max(0, r * r - (.35 + h * .22) ** 2)) - .02], [-.08, r + h - .08], [.08, r + h - .08], [.35 + h * .22, Math.sqrt(Math.max(0, r * r - (.35 + h * .22) ** 2)) - .02]], '#8c8372', .02, 1, { ferme: 1, plein: '#8c8372' }); Dc.plume(0, r + h, .55, {}, (g, p) => { p('M-.5 -.16 C-.6 -.16 -.6 .16 -.5 .16 H.5 V-.16 Z', ['#aeb6c8', '#59607a', .16, -.16]); g.fillStyle = '#c79a63'; g.beginPath(); g.arc(-.1, -.2, .17, 0, 7); g.fill(); });
        if (S.P) { d.ligne(S.P.map(P), '#ffd35c', .09); const e = P(S.P[S.P.length - 1]); d.ball(S.sol ? '#e23b2e' : '#ffffff', ...e, .17); } else Dc.vec(.3, r + h, .35 + S.v * .17, 0, '#5f8dff', { nom: 'v', size: .5, cote: 1 });
        if (S.P) Dc.ecran(temps(S.temps), v ? 0 : b.l + 2.0, b.b + .75, 1, .42);
      }
    }), temps = s => s < 5400 ? Dc.nb(Math.round(s / 60)) + ' min' : Dc.nb(s / 3600, 1) + ' h';
    function lancer(S) { if (S.marche) return; if (S.P) S.traces.push({ P: S.P, c: '#c9d4ff' }); if (S.traces.length > 5) S.traces.shift(); const r0 = R + S.h * 1e3, f = S.v * 1e3 * Math.sqrt(r0 / GM), a = prevu(S), demi = isFinite(a) ? (r0 + a) / 2 : r0 * 3, T = 2 * Math.PI * Math.sqrt(demi ** 3 / GM); Object.assign(S, { x: 0, y: r0, vx: S.v * 1e3, vy: 0, temps: 0, min: r0, max: r0, angle: 0, sol: 0, tour: 0, P: [[0, r0]], vite: f < .9 ? 400 : Math.max(500, T / 9) }); S.mot = null; S.dit('…', '…'); S.zero(true); }
    function finir(S, fini, loin) {
      if (!fini) return; const r0 = R + S.h * 1e3, d = Math.abs(S.angle) * R / 1e3, bas = (S.min - R) / 1e3, haut = (S.max - R) / 1e3, bon = S.tour && (S.max - S.min) / r0 < .035;
      if (S.sol && d > 5000) fait.add(0); if (bon) fait.add(1); if (loin && !isFinite(prevu(S))) fait.add(2); const tous = fait.size === 3;
      S.mot = () => { defis(); if (S.sol) S.dit(S.v < .05 ? 'Sans vitesse, le boulet tombe tout droit.' : `Le boulet touche le sol à ${rond(d)} km du canon, après ${temps(S.temps)}.`, S.v < .05 ? 'Without any speed, the ball falls straight down.' : `The ball hits the ground ${rond(d)} km from the cannon, after ${temps(S.temps)}.`);
        else if (S.tour && bon) S.dit(`Orbite circulaire! Le boulet fait un tour en ${temps(S.temps)}. ${tous ? 'Les trois défis sont réussis.' : ''}`, `A circular orbit! The ball completes a lap in ${temps(S.temps)}. ${tous ? 'All three challenges are done.' : ''}`);
        else if (S.tour) S.dit(`Le boulet est en orbite, mais elle est ovale : son altitude varie de ${rond(bas)} à ${rond(haut)} km. Il fait un tour en ${temps(S.temps)}.`, `The ball is in orbit, but the orbit is oval: its altitude varies from ${rond(bas)} to ${rond(haut)} km. It completes a lap in ${temps(S.temps)}.`);
        else S.dit('Il va si vite que la gravité ne peut plus le ramener. Il s’éloigne pour toujours.', 'It is so fast that gravity can no longer bring it back. It is gone for good.'); }; S.mot();
    }
    function dire(S) { S.mot = null; S.dit('Règle la vitesse, puis tire. À quelle vitesse le boulet reste-t-il à la même hauteur?', 'Set the speed, then fire. At what speed does the ball stay at the same height?'); }
    dire(S);
  },

  /* one day above an antenna on the equator, seen from above the North Pole */
  geo(root) {
    const GM = Ph.G * Ph.ASTRES.terre.M, R = Ph.ASTRES.terre.R, JOUR = 86164, T = h => 2 * Math.PI * Math.sqrt((R + h * 1e3) ** 3 / GM), heure = s => { const m = Math.round(s / 60); return m < 120 ? m + ' min' : Math.floor(m / 60) + ' h ' + String(m % 60).padStart(2, '0'); };
    const S = Dc.sim(root, {
      cadre: [18, 8.6], tel: [10.5, 12], nom: ['Un satellite et une antenne, vus d’au-dessus du pôle Nord', 'A satellite and an antenna, seen from above the North Pole'],
      curseurs: { h: { nom: ['Altitude du satellite', 'Altitude of the satellite'], min: 400, max: 60000, pas: 100, val: 12000, u: 'km' } },
      boutons: { jour: [['Faire passer une journée', 'Let one day go by'], S => { S.dit('…', '…'); S.fini = 0; S.zero(true); }] }, etat: { fini: 0 },
      change: S => { S.fini = 0; S.zero(); dire(S); }, langue: S => S.fini ? bilan(S) : dire(S),
      tic: S => { if (S.t >= 12) { S.t = 12; S.marche = false; S.fini = 1; bilan(S); } },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, u = S.t / 12 * JOUR, X = v ? 0 : -4.1, Y = v ? 1.5 : 0, m = (v ? b.r : b.h) - .55, z = m / (R + 6e7), r = R * z, q = (R + S.h * 1e3) * z, a = 90 + 360 * u / JOUR, s = 90 + 360 * u / T(S.h), G = Ph.pol(X, Y, r, a), P = Ph.pol(X, Y, q, s); d.plaque(0, 0, b.r - b.l, b.h - b.b, '#0d1233', 1, 0); Ph.etoiles(70, .8);
        Ph.chemin(X, Y, q, .9, { c: '#eaf0ff' }); d.ligne([[X, Y], Ph.pol(X, Y, m, a)], '#ff8f84', .05, .8, { tirets: 1 }); Ph.astre('terre', X, Y, r, { pole: 1, rot: Ph.rad(a + 170), jour: 150 }); d.ball('#e23b2e', ...G, .15); let e = s - a; e -= 360 * Math.round(e / 360); const vu = Math.abs(e) < Math.acos(R / (R + S.h * 1e3)) * 57.3; if (vu) d.ligne([G, P], '#8df0b4', .08, 1);
        Ph.satellite(...P, v ? .95 : 1.1, { rot: Ph.rad(s - 90) }); const x = v ? 0 : 5.0, y = v ? -4.35 : .1; d.carte(x, y, v ? 9.6 : 7.2, v ? 2.7 : 6.2, 1); const A = [[Dc.tr('Un tour du satellite', 'One lap of the satellite'), heure(T(S.h))], [Dc.tr('Un tour de la Terre', 'One turn of the Earth'), '23 h 56'], [Dc.tr('Vitesse du satellite', 'Speed of the satellite'), Dc.q(Math.sqrt(GM / (R + S.h * 1e3)) / 1e3, 2, 'km/s')]];
        A.forEach(([n, w], i) => { if (v) { const X_ = x + (i - 1) * 3.15; d.big(n.replace(/ (du|de la|of the) /, '|$1 '), X_, y + .55, .34, 1, { w: 600, c: GREY, min: d.min * .86 }); d.big(w, X_, y - .62, .50, 1, { w: 750 }); } else { const Y_ = y + 2.0 - i * 1.95; d.big(n, x, Y_ + .4, .38, 1, { w: 600, c: GREY }); d.big(w, x, Y_ - .32, .66, 1, { w: 750 }); } });
      }
    });
    function dire(S) { S.dit('La ligne rouge suit l’antenne. Le trait vert apparaît quand l’antenne voit le satellite.', 'The red line follows the antenna. The green line appears when the antenna can see the satellite.'); }
    function bilan(S) { const t = T(S.h), e = 360 * (JOUR / t - 1), n = JOUR / t; if (Math.abs(e) < 2.5) S.dit(`Réussi! À ${Dc.nb(S.h)} km, le satellite tourne en même temps que la Terre. Il est géostationnaire.`, `Done! At ${Dc.nb(S.h)} km, the satellite turns along with the Earth. It is geostationary.`); else if (Math.abs(e) < 25) S.dit(`Tu y es presque : après une journée, le satellite a ${Dc.nb(Math.abs(e))}° ${e > 0 ? 'd’avance' : 'de retard'}.`, `Almost there: after one day, the satellite is ${Dc.nb(Math.abs(e))}° ${e > 0 ? 'ahead' : 'behind'}.`); else if (e > 0) S.dit(`Il a fait ${Dc.nb(n, 1)} tours pendant que la Terre en faisait un. Il va trop vite : place-le plus haut.`, `It completed ${Dc.nb(n, 1)} laps while the Earth made one turn. It is too fast: place it higher.`); else S.dit(`Il a fait seulement ${Dc.nb(n, 2)} tour pendant que la Terre en faisait un. Il est trop lent : place-le plus bas.`, `It completed only ${Dc.nb(n, 2)} of a lap while the Earth made one turn. It is too slow: place it lower.`); }
    dire(S);
    const p = el('p', '', bi('Vérifie ensuite par le calcul. ', 'Then check with a calculation. ') + deux(['Avec T = 86 164 s, que vaut r?', 'With T = 86,164 s, what is r?'])); root.append(p); Dc.reponse(root, ['r =', 'r ='], ['× 10⁷ m', '× 10⁷ m'], () => 4.215, .012, () => ['r³ = GMT²/4π² = 7,49 × 10²² m³, donc r = 4,22 × 10⁷ m. On enlève le rayon de la Terre : l’altitude est de 35 800 km.', 'r³ = GMT²/4π² = 7.49 × 10²² m³, so r = 4.22 × 10⁷ m. Subtract the radius of the Earth: the altitude is 35,800 km.'], ['Pars de r³/T² = GM/4π².', 'Start from r³/T² = GM/4π².']);
  }
};
