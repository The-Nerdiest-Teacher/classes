const ACTIVITES = {
  /* a planet of any mass and radius, and someone who always jumps with the same push (3.0 m/s) */
  planete(root) {
    const V = 3, n = (q, d = 1) => Dc.nb(q, d), g = S => 9.78 * S.M / (S.R * S.R), densite = S => 5.49 * S.M / S.R ** 3, sorte = q => q < 1.7 ? 0 : q < 3.2 ? 1 : q < 8 ? 2 : 3;
    const SOL = [['#e9c79a', '#c99762'], ['#7fc4ee', '#2f7fc6'], ['#c39a6b', '#8f6a45'], ['#8d93a3', '#59607a']], fixe = (M, R) => S => { S.regler_M(M(S)); S.regler_R(R(S)); dire(S); };
    const S = Dc.sim(root, {
      cadre: [22, 9.6], tel: [10.6, 13.2], nom: ['Une planète dessinée à côté de la Terre, et quelqu’un qui saute à sa surface', 'A planet drawn beside the Earth, and someone jumping on its surface'],
      curseurs: { M: { nom: ['Masse', 'Mass'], min: .5, max: 10, pas: .1, val: 1, texte: q => [n(q) + ' fois la Terre', n(q) + ' times the Earth'] }, R: { nom: ['Rayon', 'Radius'], min: .5, max: 3, pas: .01, val: 1, texte: q => [n(q, 2) + ' fois la Terre', n(q, 2) + ' times the Earth'] } },
      boutons: { terre: [['La Terre', 'The Earth'], fixe(() => 1, () => 1)], m2: [['Doubler la masse', 'Double the mass'], fixe(S => Math.min(10, 2 * S.M), S => S.R)], r2: [['Doubler le rayon', 'Double the radius'], fixe(S => S.M, S => Math.min(3, 2 * S.R))] },
      etat: { h: 0, vy: 0, pause: .5 }, toujours: true, debut: S => S.zero(true), langue: S => dire(S), change: S => dire(S),
      tic: (S, dt) => { dt = Math.min(dt, .05); if (S.pause > 0) { S.pause -= dt; if (S.pause <= 0) S.vy = V; return; } S.vy -= g(S) * dt; S.h += S.vy * dt; if (S.h <= 0) { S.h = 0; S.vy = 0; S.pause = .55; } },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, C = Dc.C, q = g(S), ro = densite(S), k = sorte(ro), u = v ? 1.0 : 1.42, P = v ? [-1.9, 3.15] : [-6.3, .1], r = u * S.R, H = V * V / 2 / q; D.plaque(0, 0, 2 * b.r + 1, b.h - b.b + 1, '#10142e', 1, 0); for (let i = 0; i < 60; i++) D.ball_([(hasard(i + 3) - .5) * 2 * b.r, (hasard(i + 90) - .5) * (b.h - b.b)], .02 + .035 * hasard(i + 40) ** 2, '#ffffff', .3 + .5 * hasard(i + 7));
        const terre = S.M === 1 && S.R === 1; if (terre) Ph.astre('terre', ...P, r, { rot: 1.2, jour: 60 }); else { D.ball(SOL[k][0], ...P, r, 1); D.coupe(() => { D.g.beginPath(); D.g.arc(D.X(P[0]), D.Y(P[1]), r * D.u, 0, 7); }, () => { if (k === 0) for (let i = -4; i < 5; i++) D.plaque(P[0], P[1] + i * r * .23, 2 * r, r * (.05 + .06 * hasard(i + 9)), '#b98552', .35, 0); else for (let i = 0; i < 16; i++) { const a = hasard(i + 21) * 6.283, e = r * Math.sqrt(hasard(i + 5)) * .9; D.ball_([P[0] + e * Math.cos(a), P[1] + e * Math.sin(a)], r * (.05 + .11 * hasard(i + 60)), SOL[k][1], .30); } }); }
        if (S.R > 1.02 || S.R < .98) D.ring(...P, u, .9, '#9ec2ff', .05); Dc.lab(Dc.tr('masse volumique : ', 'density: ') + n(ro) + ' g/cm³', P[0], v ? P[1] - 3.35 : -4.25, 1, '#ffffff', v ? .40 : .48); if (S.R > 1.02 || S.R < .98) D.big(Dc.tr('cercle bleu : la Terre', 'blue circle: the Earth'), P[0], v ? P[1] + 3.2 : 4.25, v ? .36 : .42, 1, { c: '#9ec2ff', w: 650, note: false });
        const [X, Y, w, h] = v ? [0, -3.55, 10.2, 5.8] : [5.0, 0, 11.4, 9.0], z = v ? .82 : 1.05; Dc.vue(X, Y, w, h, 1, () => {
          const y0 = -h / 2 + (v ? .75 : 1.0), xr = -w / 2 + (v ? 1.2 : 1.5), y = q => y0 + q * z; D.plaque(0, 0, w + .2, h + .2, k === 0 ? '#f7e6cf' : k === 1 ? '#d7ecfb' : k === 2 ? '#cfe4f7' : '#dfe2ea', 1, 0); D.plaque(0, y0 - 1, w + .2, 2, SOL[k][1], 1, 0); D.plaque(0, y0 - .08, w + .2, .16, SOL[k][0], 1, 0); D.ligne([[xr, y0], [xr, h / 2]], '#3a4056', .06, 1); for (let i = 0; y(i) < h / 2 - .3; i++) { D.ligne([[xr - .12, y(i)], [xr + .12, y(i)]], '#3a4056', .05, 1); D.big(i + ' m', xr - .22, y(i), v ? .36 : .42, 1, { al: 'right', w: 600, note: false }); }
          if (y(H) < h / 2) { D.ligne([[xr, y(H)], [w / 2 - .3, y(H)]], '#12884f', .06, 1, { tirets: 1 }); Dc.lab('h = ' + Dc.nb(H, H < 1 ? 2 : 1) + ' m', w / 2 - (v ? 1.2 : 1.6), y(H) + (v ? .4 : .5), 1, '#c9efd5', v ? .42 : .5); } else Dc.lab(Dc.tr('plus haut que l’image', 'higher than the picture'), 0, h / 2 - .5, 1, '#c9efd5', v ? .42 : .5);
          const vole = S.h > 0; Dc.perso(v ? -.3 : -.6, y(S.h), z, { qui: 2, pose: vole ? 'saute' : S.pause < .2 ? 'accroupi' : 'debout' }); if (!v) D.big('g = ' + n(q, q < 100 ? 1 : 0) + ' N/kg', 2.5, h / 2 - 1.3, .78, 1, { w: 800, c: '#c75600', note: false });
        }); if (v) D.big('g =|' + n(q, q < 100 ? 1 : 0) + ' N/kg', 3.4, 3.4, .66, 1, { w: 800, c: '#ffb37a', note: false });
      }
    });
    Dc.reponse(root, ['À la surface de LHS 1140 b, g vaut :', 'On the surface of LHS 1140 b, g is:'], ['N/kg', 'N/kg'], () => 9.78 * 5.6 / 1.73 ** 2, .035, () => ['5,6 ÷ 1,73² = 1,87. Donc g = 1,87 × 9,8 = 18 N/kg.', '5.6 ÷ 1.73² = 1.87. So g = 1.87 × 9.8 = 18 N/kg.'], ['Règle la masse à 5,6 et le rayon à 1,73, puis lis g. Ou calcule 9,8 × 5,6 ÷ 1,73².', 'Set the mass to 5.6 and the radius to 1.73, then read g. Or calculate 9.8 × 5.6 ÷ 1.73².']);
    function dire(S) {
      const q = g(S), k = q / 9.78, c = [`g = 9,8 × ${n(S.M)} ÷ ${n(S.R, 2)}² = ${n(q)} N/kg. `, `g = 9.8 × ${n(S.M)} ÷ ${n(S.R, 2)}² = ${n(q)} N/kg. `], f = k > 1 ? [`C’est ${n(k)} fois plus que sur la Terre.`, `That is ${n(k)} times more than on the Earth.`] : [`C’est ${n(1 / k)} fois moins que sur la Terre.`, `That is ${n(1 / k)} times less than on the Earth.`];
      const e = q > 60 ? ['Personne ne pourrait s’y tenir debout.', 'Nobody could stand up there.'] : Math.abs(k - 1) < .03 ? ['C’est comme sur la Terre.', 'It is the same as on the Earth.'] : f; S.dit(c[0] + e[0], c[1] + e[1]);
    }
    dire(S);
  },

  /* a survey: a ball of dense ore and a cavern under 1200 m of flat ground. Anomaly of a ball: (4/3)πGR³Δρ z / (x² + z²)^1.5, in mGal; everything underground is to scale */
  gisement(root) {
    const n = (q, d = 0) => Dc.nb(q, d), al = (a, b) => a + (b - a) * Math.random(), boule = (x, r, rho, z) => 6.67e-11 * 4.18879 * r ** 3 * rho * z / (x * x + z * z) ** 1.5 * 1e5, vraie = (S, x) => boule(x - S.X, S.r, 2000, S.Z) - boule(x - S.Xc, 45, 2600, 85);
    const terrain = S => { S.X = 10 * Math.round(al(20, 100)); do S.Xc = 10 * Math.round(al(12, 108)); while (Math.abs(S.Xc - S.X) < 330); S.r = al(66, 82); S.Z = al(150, 210); S.points = []; S.trous = []; S.vu = 0; S.cible = 0; S.fini = false; }, mesure = (S, x) => S.points.push([x, vraie(S, x) + al(-.022, .022)]);
    const S = Dc.sim(root, {
      cadre: [22, 10.4], tel: [10.6, 13.0], nom: ['Un terrain plat, une géophysicienne avec son gravimètre, et le graphique de ses mesures', 'Flat ground, a geophysicist with her gravity meter, and the graph of her measurements'],
      curseurs: { x: { nom: ['Position du gravimètre', 'Position of the gravity meter'], min: 0, max: 1200, pas: 10, val: 100, u: 'm', d: 0 } },
      boutons: { un: [['Mesurer ici', 'Measure here'], S => { mesure(S, S.x); dire(S, 'm'); }], tous: [['Mesurer tous les 100 m', 'Measure every 100 m'], S => { for (let x = 0; x <= 1200; x += 100) mesure(S, x); dire(S, 't'); }], forer: [['Forer ici', 'Drill here'], S => { if (S.fini) return dire(S, 'f'); S.trous.push(S.x); const ok = Math.abs(S.x - S.X) < S.r * .95; if (ok || S.trous.length > 2) { S.cible = 1; S.fini = true; } dire(S, ok ? 'o' : S.fini ? 'r' : 'n'); }], neuf: [['Nouveau terrain', 'New ground'], S => { terrain(S); dire(S, '0'); }] },
      etat: { points: [], trous: [], vu: 0, cible: 0, fini: false }, toujours: true, debut: S => { terrain(S); S.zero(true); if (!S.X) terrain(S); }, langue: S => dire(S, S.dernier), tic: (S, dt) => { S.vu += (S.cible - S.vu) * Math.min(1, dt * 3); },
      dessin: (d, S) => {
        if (!S.X) terrain(S); const v = d.v, b = d.bords, C = Dc.C, x0 = v ? -4.15 : -8.9, k = (v ? 9.0 : 19.0) / 1200, X = m => x0 + m * k, ys = v ? -2.6 : -1.15; Dc.ciel('jour', 1, { y: ys }); Dy.sousSol(0, ys, 2 * b.r + .4, ys - b.b + .1, { minerai: [X(S.X), S.Z * k, S.r * k, S.r * k], caverne: [X(S.Xc), 85 * k, 45 * k, 45 * k], voir: S.vu });
        if (S.vu < .5) for (const m of [250, 600, 950]) D.big('?', X(m), ys - (v ? 1.75 : 2.2), v ? .8 : 1.0, .75 * (1 - 2 * S.vu), { w: 800, c: '#f3e6d6', note: false }); for (const m of S.trous) { D.ligne([[X(m), ys + .1], [X(m), ys - (S.Z + S.r * .4) * k]], '#2f3448', .13, 1); D.ligne([[X(m), ys + .1], [X(m), ys - (S.Z + S.r * .4) * k]], '#e9edf5', .05, 1, { tirets: 1 }); }
        const w = 1200 * k, h = v ? 5.2 : 3.6, G = Dc.graphe({ x: x0 + w / 2, y: v ? 2.65 : 2.75, w, h, xmin: 0, xmax: 1200, ymin: -1.1, ymax: 1.35, xs: [300, 600, 900], ys: [-1, -.5, 0, .5, 1], fx: q => n(q) + ' m', fy: q => q ? n(q, 1) : '0', xt: '', yt: Dc.tr('écart de g (mGal)', 'change in g (mGal)'), size: v ? .36 : .42, fond: 'rgba(255,255,255,.88)' }); G.axes(1);
        const L = [...S.points].sort((p, q) => p[0] - q[0]); for (const p of L) D.ball_(G.P(...p), v ? .11 : .13, C.a, .9); if (S.vu > .02) G.trace(x => vraie(S, x), C.a, 1200, S.vu, { w: .07 }); D.ligne([[X(S.x), ys + .8], [X(S.x), G.Y(-1.1)]], '#7d86a3', .04, .8, { tirets: 1 });
        Dc.perso(X(S.x) - (v ? .55 : .7), ys + .05, v ? .72 : .85, { qui: 4, pose: 'debout', haut: '#e8881c' }); Dy.gravimetre(X(S.x), ys + .08, v ? .5 : .6); if (S.vu > .5) Dc.lab(Dc.tr('minerai', 'ore'), X(S.X) + (S.X > 950 ? -1 : 1) * (S.r * k + (v ? .8 : 1.0)), ys - S.Z * k, S.vu, '#f3dc9c', v ? .42 : .48);
      }
    });
    Dc.reponse(root, ['Défi : la profondeur du centre du gisement', 'Challenge: the depth of the centre of the deposit'], ['m', 'm'], () => S.Z, .16, () => [`Le centre est à ${n(S.Z)} m sous le sol. À mi-hauteur, la bosse mesure ${n(1.533 * S.Z)} m de large, et 0,65 × ${n(1.533 * S.Z)} = ${n(S.Z)}.`, `The centre is ${n(S.Z)} m below the ground. At half its height, the bump is ${n(1.533 * S.Z)} m wide, and 0.65 × ${n(1.533 * S.Z)} = ${n(S.Z)}.`], ['Sur le graphique, mesure la largeur L de la bosse à la moitié de sa hauteur. Pour une boule, la profondeur vaut environ 0,65 × L.', 'On the graph, measure the width L of the bump at half its height. For a ball, the depth is about 0.65 × L.']);
    function dire(S, k = '0') {
      S.dernier = k; const p = S.points[S.points.length - 1], m = p ? n(p[1], 2) : ''; const M = {
        0: ['Commence par une série de mesures. Un gisement dense fait monter g, une caverne le fait baisser.', 'Start with a series of measurements. A dense deposit makes g go up, a cavern makes it go down.'],
        m: [`À ${n(S.x)} m, l’écart est de ${m} mGal.`, `At ${n(S.x)} m, the change is ${m} mGal.`],
        t: ['Où g est-il le plus grand? Prends d’autres mesures autour de cet endroit avant de forer.', 'Where is g the largest? Take more measurements around that place before drilling.'],
        n: [`Rien à ${n(S.trous[S.trous.length - 1] ?? 0)} m, seulement de la roche. Il te reste ${3 - S.trous.length} forage${S.trous.length < 2 ? 's' : ''}. Vise le sommet de la bosse.`, `Nothing at ${n(S.trous[S.trous.length - 1] ?? 0)} m, only rock. You have ${3 - S.trous.length} drilling${S.trous.length < 2 ? 's' : ''} left. Aim for the top of the bump.`],
        o: [`Trouvé! Le centre du gisement est à ${n(S.X)} m. La courbe orange montre la vraie valeur de g.`, `Found it! The centre of the deposit is at ${n(S.X)} m. The orange curve shows the true value of g.`],
        r: [`Trois forages sans succès. Le gisement était à ${n(S.X)} m, sous le sommet de la courbe. Essaie un nouveau terrain.`, `Three drillings without success. The deposit was at ${n(S.X)} m, below the top of the curve. Try new ground.`],
        f: ['Le gisement est déjà visible. Choisis un nouveau terrain.', 'The deposit can already be seen. Choose new ground.']
      }[k]; S.dit(...M);
    }
    dire(S);
  }
};
