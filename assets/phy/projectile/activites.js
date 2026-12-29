const ACTIVITES = {
  /* a ball and an apple that let go at the same instant */
  pomme(root) {
    const G = [9.8, 1.62, 3.71], POMMES = [[9, 6], [11, 4], [7, 6.5], [10, 2.5]], n = (q, d = 0) => Dc.nb(q, d), but = S => Math.atan2(POMMES[S.n][1], POMMES[S.n][0]) * 180 / Math.PI;
    /* when the ball passes above or below the apple: the time, the gap, or the instant when it hits the ground first */
    const calc = S => { const g = G[S.lieu], [X, Y] = POMMES[S.n], a = Ph.rad(S.a), vx = S.v * Math.cos(a), vy = S.v * Math.sin(a), T = X / vx, solP = Math.sqrt(2 * (Y + 1.2) / g), solB = (vy + Math.sqrt(vy * vy + 2 * g * 1.2)) / g, ecart = vy * T - Y; return { g, vx, vy, T, ecart, court: T > solP, solB, fin: Math.min(T, solP, solB) }; };
    const S = Dc.sim(root, {
      cadre: [19, 9.6], tel: [10.6, 11.4], nom: ['Un lanceur au sol vise une pomme accrochée à une branche', 'A launcher on the ground aims at an apple hanging from a branch'],
      curseurs: { a: { nom: ['Angle du lanceur', 'Angle of the launcher'], min: 5, max: 75, pas: .5, val: 50, u: '°' }, v: { nom: ['Vitesse de la balle', 'Speed of the ball'], min: 6, max: 24, pas: .5, val: 14, u: 'm/s' } },
      choix: { lieu: { options: [['Terre', 'Earth'], ['Lune', 'Moon'], ['Mars', 'Mars']], val: 0 } },
      boutons: { tirer: [['Tirer', 'Shoot'], S => { S.fini = 0; S.dit('…', '…'); S.zero(true); }], autre: [['Autre pomme', 'Another apple'], S => { S.n = (S.n + 1) % POMMES.length; S.fini = 0; S.zero(); dire(S); }] }, etat: { n: 0, fini: 0 },
      change: S => { S.fini = 0; S.zero(); dire(S); }, langue: S => S.fini ? bilan(S) : dire(S), tic: S => { const c = calc(S); if (S.t * .6 >= c.fin) { S.t = c.fin / .6; S.marche = false; S.fini = 1; bilan(S); } },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, k = v ? .70 : .98, sol = v ? -3.9 : -4.0, M = [b.l + (v ? 1.7 : 3.4), sol + 1.2 * k], [X, Y] = POMMES[S.n], A = [M[0] + X * k, M[1] + Y * k], c = calc(S), t = S.t * .6, p = q => [M[0] + k * c.vx * q, M[1] + k * (c.vy * q - c.g * q * q / 2)], l = v ? 1.1 : 1.4;
        Dc.ciel(['jour', 'espace', 'soir'][S.lieu], 1, { y: sol + 1 }); if (S.lieu === 1) Ph.etoiles(60, .8); if (!S.lieu) Dc.collines(sol, 1.5, 1); Dc.sol(sol, ['herbe', 'lune', 'mars'][S.lieu], 1); Dy.branche(A[0], A[1] + .34, v ? 3 : 4.2);
        const e = Ph.pol(...M, Math.hypot(X, Y) * k + .4, S.a); D.ligne([M, e], S.lieu === 1 ? '#ffffff' : '#59607a', .05, .85, { tirets: 1 }); if (t > 0) { const P = []; for (let i = 0; i <= 50; i++) P.push(p(t * i / 50)); D.ligne(P, S.lieu ? '#ffd23f' : Dc.C.v, .08, 1); for (let q = .25; q < t; q += .25) { const L0 = [M[0] + k * c.vx * q, M[1] + k * c.vy * q], y = A[1] - k * c.g * q * q / 2; D.ligne([L0, p(q)], Dc.C.a, .07, .9); D.ball_(p(q), .08, Dc.C.v, 1); D.ligne([[A[0] + .55, A[1]], [A[0] + .55, y]], Dc.C.a, .07, .9); D.ball_([A[0] + .55, y], .08, '#c2261c', 1); } }
        const yp = Math.max(sol + .3, A[1] - k * c.g * t * t / 2); Dy.pomme(A[0], yp, .33); D.ball(Dc.C.v, ...p(t), .18); if (S.fini && !c.court && Math.abs(c.ecart) < .30) Dc.choc(A[0], yp, .35, 1);
        Dy.lanceur(...Ph.pol(...M, -l, S.a), l, S.a, 1, sol);
      }
    });
    function dire(S) { S.dit('La pomme tombe dès que la balle sort du lanceur. Où faut-il viser? Fais d’abord une prédiction.', 'The apple falls as soon as the ball leaves the launcher. Where must you aim? Make a prediction first.'); }
    function bilan(S) {
      const c = calc(S), vise = Math.abs(S.a - but(S)) < 1.2; if (c.court) return S.dit(vise ? 'Tu vises juste, mais la pomme touche le sol avant que la balle arrive. Augmente la vitesse.' : 'La pomme a touché le sol avant l’arrivée de la balle. Vise autrement, ou lance plus vite.', vise ? 'Your aim is right, but the apple hits the ground before the ball arrives. Increase the speed.' : 'The apple hit the ground before the ball arrived. Aim differently, or launch faster.');
      if (c.solB < c.T) return S.dit('La balle touche le sol trop tôt. Vise plus haut ou lance plus vite.', 'The ball hits the ground too soon. Aim higher or launch faster.');
      if (Math.abs(c.ecart) < .30) return S.dit(`Touchée, après ${n(c.T, 2)} s! Le lanceur vise droit sur la pomme. Change la vitesse ou la planète, sans toucher à l’angle : que se passe-t-il?`, `Hit, after ${n(c.T, 2)} s! The launcher aims straight at the apple. Change the speed or the planet, without touching the angle: what happens?`);
      S.dit(`La balle passe ${n(Math.abs(c.ecart), 1)} m ${c.ecart > 0 ? 'au-dessus' : 'au-dessous'} de la pomme. Compare les traits orange : les deux chutes sont-elles égales?`, `The ball passes ${n(Math.abs(c.ecart), 1)} m ${c.ecart > 0 ? 'above' : 'below'} the apple. Compare the orange lines: are the two falls equal?`);
    }
    dire(S);
  },

  /* the ski jump: work out the landing, plant the flag, jump */
  saut(root) {
    const JEUX = [[22, 32], [26, 30], [20, 36], [24, 34], [27, 28]], n = (q, d = 0) => Dc.nb(q, d), calc = S => { const [V, A] = JEUX[S.n], a = Ph.rad(A), T = 2 * V * Math.tan(a) / 9.8; return { V, A, a, T, x: V * T, L: V * T / Math.cos(a) }; };
    const S = Dc.sim(root, {
      cadre: [19, 9.6], tel: [10.6, 10.4], nom: ['Un tremplin de ski et une pente avec un drapeau', 'A ski jump and a slope with a flag'],
      curseurs: { f: { nom: ['Le drapeau, le long de la pente', 'The flag, along the slope'], min: 30, max: 130, pas: 1, val: 45, u: 'm' } },
      boutons: { sauter: [['Sauter', 'Jump'], S => { S.fini = 0; S.dit('…', '…'); S.zero(true); }], autres: [['Autres valeurs', 'Other values'], S => { S.n = (S.n + 1) % JEUX.length; S.fini = 0; S.rate = 0; S.zero(); dire(S); }] }, etat: { n: 0, fini: 0, rate: 0 },
      change: S => { S.fini = 0; S.zero(); dire(S); }, langue: S => S.fini ? bilan(S) : dire(S), tic: S => { const c = calc(S); if (S.t >= c.T + 1) { S.t = c.T + 1; S.marche = false; S.fini = 1; if (Math.abs(S.f - c.L) > 2) S.rate++; bilan(S); } },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, c = calc(S), k = v ? .073 : .118, x = b.l + (v ? 1.9 : 3.4), y = b.h - (v ? 2.6 : 1.9), ta = Math.tan(c.a), bas = b.b - 1, X1 = x + (y - bas) / ta, P = m => [x + k * m * Math.cos(c.a), y - k * m * Math.sin(c.a)], E = []; for (let i = 0; i <= 20; i++) { const q = i / 20, X = L(b.l - .5, x, q); E.push([X, y + 1.5 * (1 - q) ** 1.8]); }
        Dc.ciel('jour', 1, { y: b.b + 1 }); Dc.collines(b.b + .6, 2.6, 1, { c: '#d3e3ef', c2: '#dbe8f2' }); D.plaque(0, b.b, 60, 1.3, '#eef4fa', 1, 0); D.ligne([[b.l - 1, bas], ...E, [X1, bas]], '#fff', 0, 1, { ferme: 1, plein: '#f3f8fd' }); D.ligne(E, '#9db4cc', .10, 1); D.ligne([[x, y], [X1, bas]], '#b9cbe0', .06, 1);
        for (let m = 20; m <= 140; m += 20) { const p = P(m), o = [-Math.sin(c.a) * .12, -Math.cos(c.a) * .12]; if (p[1] < b.b + .3) break; D.ligne([p, [p[0] + o[0], p[1] + o[1]]], '#59607a', .05, 1); D.big(n(m), p[0] - .42, p[1] - .42, .34, 1, { c: '#59607a', w: 600, note: false }); }
        const fp = P(S.f); D.ligne([fp, [fp[0], fp[1] + 1.25]], '#59607a', .07, 1); D.ligne([[fp[0], fp[1] + 1.25], [fp[0] + .75, fp[1] + 1.0], [fp[0], fp[1] + .72]], '#fff', 0, 1, { ferme: 1, plein: '#d8322a' });
        const z = v ? .62 : .80, t = S.t - 1; if (t < 0) { const q = cl(S.t), i = Math.min(19.99, 20 * q * q), a = Math.floor(i), p = mix(E[a], E[a + 1], i - a), r = Math.atan2(E[a + 1][1] - E[a][1], E[a + 1][0] - E[a][0]) * 180 / Math.PI; Dy.skieur(Math.max(p[0], b.l + .8), S.t ? p[1] + .03 : Math.max(p[1], E[3][1]) + .03, z, r, { vol: 0 }); }
        else { const Q = q => [x + k * c.V * q, y - k * 4.9 * q * q], R = []; for (let i = 0; i <= 50; i++) R.push(Q(Math.min(t, c.T) * i / 50)); D.ligne(R, Dc.C.v, .08, .9); if (t < c.T) Dy.skieur(...Q(t), z, Math.max(-24, -Math.atan(9.8 * t / c.V) * 26), { vol: 1 }); else { const q = P(c.L); Dy.skieur(q[0], q[1] + .02, z, -c.A, { vol: 2 }); Dc.lab(n(c.L, 0) + ' m', q[0] + (v ? 1.3 : 1.7), q[1] + .9, 1, '#c4ecd2', .5); } }
        const X = b.r - (v ? 2.5 : 3.1), Y = b.h - (v ? 1.2 : 1.35); D.carte(X, Y, v ? 4.5 : 5.2, v ? 1.9 : 2.1, 1); D.big(Dc.tr('départ : ', 'start: ') + n(c.V) + ' m/s', X, Y + .42, v ? .46 : .5, 1, { w: 700, note: false }); D.big(Dc.tr('pente : ', 'slope: ') + n(c.A) + '°', X, Y - .42, v ? .46 : .5, 1, { w: 700, note: false });
      }
    });
    function dire(S) { const c = calc(S); S.dit(`La personne quitte le tremplin à ${n(c.V)} m/s, à l’horizontale, au-dessus d’une pente de ${n(c.A)}°. À combien de mètres, le long de la pente, plantes-tu le drapeau?`, `The skier leaves the jump at ${n(c.V)} m/s, horizontally, above a ${n(c.A)}° slope. How many metres along the slope do you plant the flag?`); }
    function bilan(S) {
      const c = calc(S), e = S.f - c.L; if (Math.abs(e) <= 2) return S.dit(`Réussi! t = 2v tan ${n(c.A)}°/g = ${n(c.T, 2)} s, x = ${n(c.x, 1)} m, puis ${n(c.x, 1)} ÷ cos ${n(c.A)}° = ${n(c.L, 0)} m. Essaie d’autres valeurs.`, `Done! t = 2v tan ${n(c.A)}°/g = ${n(c.T, 2)} s, x = ${n(c.x, 1)} m, then ${n(c.x, 1)} ÷ cos ${n(c.A)}° = ${n(c.L, 0)} m. Try other values.`);
      if (Math.abs(S.f - c.x) <= 1.5) return S.dit(`Presque : ${n(c.x, 0)} m, c’est la distance à l’horizontale. Le long de la pente, il faut diviser par cos ${n(c.A)}°.`, `Almost: ${n(c.x, 0)} m is the horizontal distance. Along the slope, you must divide by cos ${n(c.A)}°.`);
      if (S.rate < 2) return S.dit(`Le drapeau est ${n(Math.abs(e), 0)} m trop ${e > 0 ? 'loin' : 'près'}. À l’atterrissage, la chute divisée par la distance horizontale vaut tan ${n(c.A)}°.`, `The flag is ${n(Math.abs(e), 0)} m too ${e > 0 ? 'far' : 'close'}. At the landing, the fall divided by the horizontal distance equals tan ${n(c.A)}°.`);
      S.dit(`Reprends le calcul : tan ${n(c.A)}° = ½gt²/(${n(c.V)}t), donc t = ${n(c.T, 2)} s. Il te reste à trouver x, puis la distance le long de la pente.`, `Do the calculation again: tan ${n(c.A)}° = ½gt²/(${n(c.V)}t), so t = ${n(c.T, 2)} s. You still have to find x, then the distance along the slope.`);
    }
    dire(S);
  }
};
