const ACTIVITES = {
  /* a swing ride: period and mass; the angle is read on a protractor, the radius on a ruler */
  chaises(root) {
    const n = (q, d = 1) => Dc.nb(q, d), g = 9.8, r0 = 6, l = 7, ray = th => r0 + l * Math.sin(Ph.rad(th)), angle = P => { let a = 0, b = 89; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; Math.tan(Ph.rad(m)) < 4 * Math.PI ** 2 * ray(m) / (g * P * P) ? a = m : b = m; } return a; };
    const S = Dc.sim(root, {
      cadre: [19, 9.4], tel: [10.6, 14.2], nom: ['Des chaises volantes vues de côté, avec un rapporteur, une règle et le schéma des forces d’un siège', 'A swing ride seen from the side, with a protractor, a ruler and the force diagram of one seat'],
      curseurs: { P: { nom: ['Période', 'Period'], min: 5, max: 14, pas: .5, val: 10, u: 's', d: 1 }, m: { nom: ['Masse du passager', 'Mass of the rider'], min: 0, max: 100, pas: 10, val: 60, u: 'kg', d: 0 } },
      etat: { a: 0, th: 0 }, debut: S => { S.th = angle(S.P); S.zero(true); }, change: (S, k) => { R.vide(); dire(S, k); }, langue: S => dire(S, S.dernier),
      tic: (S, dt) => { S.a += 2 * Math.PI / S.P * dt; S.th += (angle(S.P) - S.th) * Math.min(1, 1.6 * dt); },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, z = v ? .375 : .40, x = v ? 0 : -3.9, y = v ? 5.0 : 2.9, th = S.th, q = Ph.rad(th), yr = v ? -1.55 : -3.35, W = 2 * b.r + 1; Dc.ciel('jour', 1, { y: yr - .3 }); D.plaque(0, yr - 5.3, W, 10, '#a9d18e', 1, 0);
        const r = ray(th) * z, P0 = [x + r0 * z, y], E = [x + r, y - l * z * Math.cos(q)], k = 2 * Math.PI * .5; D.ligne([E, [E[0], yr]], '#23222e', .045, 1, { tirets: 1 });
        Dy.chaises(x, y, z, S.a, th, { r0, l, n: 10, zs: z * 1.7, bas: yr - .2, vides: S.m ? [] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] });
        /* the protractor */
        const R0 = l * z * .62, A = (a, f) => [P0[0] + f * Math.sin(Ph.rad(a)), P0[1] - f * Math.cos(Ph.rad(a))], arc = (f, s) => Array.from({ length: 31 }, (_, i) => A(s > 0 ? i * 3 : 90 - i * 3, f)); D.ligne([...arc(R0 - .1, 1), ...arc(R0 + .62, -1)], '#ffffff', 0, .92, { ferme: 1, plein: '#ffffff' }); for (let a = 0; a <= 90; a += 5) { D.ligne([A(a, R0 - .1), A(a, R0 + (a % 10 ? .06 : .15))], '#3d4560', a % 10 ? .03 : .05, 1); if (a % 20 === 0 || a === 90) D.big(a + '°', ...A(a, R0 + .38), .30, 1, { w: 700, c: '#3d4560', note: false }); }
        D.ligne([P0, A(th, R0 - .12)], '#d8322a', .07, 1);
        /* the ruler */
        const w = 13.5 * z; D.plaque(x + w / 2, yr - .32, w + .3, .64, '#fff7d6', 1, .05); for (let i = 0; i <= 26; i++) D.ligne([[x + i * z / 2, yr], [x + i * z / 2, yr - (i % 2 ? .13 : .22)]], '#23222e', .03, 1); for (let i = 0; i <= 13; i += v ? 2 : 1) D.big(String(i), x + i * z, yr - .43, v ? .32 : .27, 1, { w: 750, note: false }); D.big('m', x + w + .38, yr - .32, .34, 1, { w: 700, note: false });
        /* forces on one seat */
        const X = v ? 0 : 5.6, Y = v ? -4.75 : 0, w2 = v ? 10.0 : 6.9, h2 = v ? 4.3 : 8.4, mg = (S.m + 10) * g, f = v ? .0017 : .0026, O = v ? [-1.0, Y - .35] : [X + .9, Y - .9], te = mg / Math.cos(Ph.rad(angle(S.P))), lim = v ? 2.9 : 4.6, f2 = Math.min(1, lim / (te * f)); D.plaque(X, Y, w2, h2, '#ffffff', 1, .25); D.big(Dc.tr('un siège et son passager', 'one seat and its rider'), X, Y + h2 / 2 - .5, .42, 1, { w: 650, c: '#59607a', note: false }); Dc.vec(...O, 0, -mg * f * f2, Dc.C.Fg, { w: .2 }); Dc.vec(...O, -te * f * f2 * Math.sin(q), te * f * f2 * Math.cos(q), Dc.C.T, { w: .2 }); D.ligne([O, [O[0], O[1] + mg * f * f2]], '#8d96a8', .04, 1, { tirets: 1 }); D.ball_(O, .12, '#23222e', 1);
        D.big('mg = ' + n(mg, 0) + ' N', v ? 2.1 : X + 1.0, v ? O[1] - .75 : Y - h2 / 2 + .55, .46, 1, { w: 800, c: Dc.C.Fg, note: false }); D.big('T = ' + n(te, 0) + ' N', v ? 2.1 : X - 1.2, v ? O[1] + .65 : Y + h2 / 2 - 1.25, .46, 1, { w: 800, c: Dc.C.T, note: false });
      }
    });
    const R = Dc.reponse(root, ['Vitesse des sièges :', 'Speed of the seats:'], ['m/s', 'm/s'], () => 2 * Math.PI * ray(angle(S.P)) / S.P, .04, () => { const a = angle(S.P), r = ray(a), w = 2 * Math.PI * r / S.P; return [`√(rg tan θ) = √(${n(r)} × 9,8 × tan ${n(a, 0)}°) = ${n(w)} m/s. Vérifie avec 2πr ÷ période : 2π × ${n(r)} ÷ ${n(S.P)} = ${n(w)} m/s.`, `√(rg tan θ) = √(${n(r)} × 9.8 × tan ${n(a, 0)}°) = ${n(w)} m/s. Check with 2πr ÷ period: 2π × ${n(r)} ÷ ${n(S.P)} = ${n(w)} m/s.`]; }, ['Lis θ sur le rapporteur et r sur la règle, puis v = √(rg tan θ).', 'Read θ on the protractor and r on the ruler, then v = √(rg tan θ).']);
    function dire(S, k) { S.dernier = k; if (k === 'm') S.dit('La masse change le poids et la tension, mais pas l’angle : elle se simplifie.', 'The mass changes the weight and the tension, but not the angle: it cancels.'); else if (k === 'P') S.dit('Plus la période est courte, plus l’accélération est grande, et plus les chaînes s’écartent.', 'The shorter the period, the larger the acceleration, and the farther out the chains swing.'); else S.dit('L’angle se lit entre la verticale et la chaîne. Le rayon va de l’axe du manège au siège.', 'Read the angle between the vertical and the chain. The radius goes from the axis of the ride to the seat.'); }
    dire(S);
  },

  /* the Rotor: a frequency, a coefficient of friction, and the floor goes down */
  rotor(root) {
    const n = (q, d = 1) => Dc.nb(q, d), g = 9.8, r = 2.4, MU = [.25, .4, .6], acc = f => 4 * Math.PI ** 2 * r * (f / 60) ** 2, mini = S => 60 / (2 * Math.PI) * Math.sqrt(g / (MU[S.mu] * r));
    const S = Dc.sim(root, {
      cadre: [17, 9], tel: [10.6, 9.4], nom: ['Le Rotor vu de côté : un cylindre qui tourne, avec des personnes de masses différentes contre son mur', 'The Rotor from the side: a spinning cylinder with people of different masses against its wall'],
      curseurs: { f: { nom: ['Fréquence', 'Frequency'], min: 12, max: 45, pas: 1, val: 20, u: ['tr/min', 'rpm'], d: 0 } }, choix: { mu: { nom: ['μ~s~ entre le mur et les vêtements', 'μ~s~ between wall and clothes'], options: [['0,25', '0.25'], ['0,40', '0.40'], ['0,60', '0.60']], val: 1 } },
      boutons: { baisser: [['Baisser le plancher', 'Lower the floor'], S => { if (S.bas) return; S.bas = 1; S.tb = S.t; S.vs = 0; S.g = 0; dire(S); }], monter: [['Remonter', 'Raise it'], S => { S.bas = 0; S.g = 0; S.pl = 0; dire(S); S.peindre(); }] },
      etat: { a: 0, bas: 0, tb: 0, pl: 0, vs: 0, g: 0 }, debut: S => S.zero(true), langue: S => dire(S), change: (S, k) => { if (k === 'mu') R.vide(); dire(S); },
      tic: (S, dt) => { S.a += 2 * Math.PI * S.f / 60 * dt; if (S.bas) { S.pl = Math.min(1.05, S.pl + dt * .8); const m = MU[S.mu] * acc(S.f); if (m < g || S.vs > 0) { S.vs = Math.max(0, S.vs + (g - (S.vs > 0 ? .85 : 1) * m) * dt * .5); S.g = Math.min(S.pl, S.g + S.vs * dt); if (S.g >= S.pl) S.vs = Math.min(S.vs, .8); } if (S.pl >= 1.05 && !S.dit_) { S.dit_ = 1; dire(S); } } else S.dit_ = 0; },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, z = v ? 1.72 : 1.95, x = v ? 0 : -3.0, y = b.b + 1.35 * z + .25; D.plaque(0, 0, 2 * b.r + 1, b.h - b.b + 1, '#dbe7f6', 1, 0); Dy.rotorCote(x, y, z, S.a, { bas: S.pl, gens: [[0, 0, S.g, 1.8], [Math.PI / 2, 2, S.g, 1.25], [Math.PI, 3, S.g, 1.68], [3 * Math.PI / 2, 5, S.g, 1.5]] });
        if (!v) { const X = 5.6, N = acc(S.f) / g; D.plaque(X, 0, 5.0, 7.6, '#ffffff', 1, .25); D.big(Dc.tr('pour chaque personne', 'for each person'), X, 3.2, .42, 1, { w: 650, c: '#59607a', note: false }); const k = .66, O = [X + 1.6, -.2]; Ph.forces(...O, [{ n: 'F~N~', a: 180, l: Math.max(.25, N * k), c: Dc.C.FN }, { n: 'F~g~', a: -90, l: k, c: Dc.C.Fg }, S.bas ? { n: 'F~f~', a: 90, l: k * Math.min(1, MU[S.mu] * N), c: Dc.C.Ff } : { n: Dc.tr('F~plancher~', 'F~floor~'), a: 90, l: k, c: '#59607a' }], { size: .5, w: .2 }); D.big('F~N~ = ' + n(N) + ' mg', X, -3.05, .54, 1, { w: 800, c: Dc.C.FN, note: false }); }
        else { const N = acc(S.f) / g; Dc.lab('F~N~ = ' + n(N) + ' mg', 0, b.h - .45, 1, '#cfeaf0', .5); }
      }
    });
    const R = Dc.reponse(root, ['Plus petite fréquence :', 'Lowest frequency:'], ['tr/min', 'rpm'], () => mini(S), .03, () => { const m = MU[S.mu], a = g / m; return [`μ~s~ × 4π²r f² = g, donc f = √(9,8 ÷ (${n(m, 2)} × 4π² × 2,4)) = ${n(mini(S) / 60, 2)} Hz, ou ${n(mini(S), 0)} tours par minute.`, `μ~s~ × 4π²r f² = g, so f = √(9.8 ÷ (${n(m, 2)} × 4π² × 2.4)) = ${n(mini(S) / 60, 2)} Hz, or ${n(mini(S), 0)} revolutions per minute.`]; }, ['Le rayon est de 2,4 m. Écris μ~s~F~N~ = mg avec F~N~ = m × 4π²r f², puis multiplie par 60.', 'The radius is 2.4 m. Write μ~s~F~N~ = mg with F~N~ = m × 4π²r f², then multiply by 60.']);
    function dire(S) { const N = acc(S.f) / g, m = MU[S.mu] * N; if (!S.bas) return S.dit('Rayon du cylindre : 2,4 m. Choisis une fréquence, puis baisse le plancher.', 'Radius of the cylinder: 2.4 m. Choose a frequency, then lower the floor.'); if (S.pl < 1.05) return; if (m >= 1) S.dit(`Personne ne glisse : le frottement peut aller jusqu’à ${n(MU[S.mu], 2)} × ${n(N)} mg = ${n(m, 2)} mg, et il suffit de mg.`, `Nobody slides: friction can reach ${n(MU[S.mu], 2)} × ${n(N)} mg = ${n(m, 2)} mg, and mg is enough.`); else S.dit(`Tout le monde glisse, enfant comme adultes : le frottement ne dépasse pas ${n(MU[S.mu], 2)} × ${n(N)} mg = ${n(m, 2)} mg.`, `Everyone slides, child and adults alike: friction cannot exceed ${n(MU[S.mu], 2)} × ${n(N)} mg = ${n(m, 2)} mg.`); }
    dire(S);
  }
};
