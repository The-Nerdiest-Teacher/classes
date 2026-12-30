const ACTIVITES = {
  /* a throw across a playground merry-go-round, seen from the ground and from the ride. Lengths in metres, k = seconds since the throw, everything three and a half times slower than in reality */
  manege(root) {
    const R0 = 1.42, RF = 1.6, LENT = .28, n = (q, d = 1) => Dc.nb(q, d), om = S => S.tpm * 2 * Math.PI / 60;
    const sol = (S, u) => { const a = Ph.rad(S.vise); return [(om(S) * R0 - S.vb * Math.sin(a)) * u, -R0 + S.vb * Math.cos(a) * u]; }, tour = (S, u) => FO.tourne(sol(S, u), -om(S) * u);
    /* the end of the flight: caught, or the moment when the ball is as far as the other person */
    const vol = S => { let u = 0, m = 9, um = 0; while (u < 6) { u += .004; const p = tour(S, u), l = Math.hypot(p[0], p[1] - RF); if (l < m) { m = l; um = u; } if (Math.hypot(...p) >= 2 && u > .15) break; } if (m < .30) return { u: um, pris: 1 }; let w = 0; while (w < u) { w += .004; if (Math.hypot(...tour(S, w)) >= RF && w > .15) break; } const p = tour(S, w); return { u, pris: 0, x: p[0], l: Math.hypot(p[0], p[1] - RF), dev: 0 }; };
    const aide = q => q === 0 ? ['tout droit', 'straight'] : q > 0 ? [`${n(q, 0)}° à gauche`, `${n(q, 0)}° to the left`] : [`${n(-q, 0)}° à droite`, `${n(-q, 0)}° to the right`];
    const S = Dc.sim(root, {
      cadre: [22, 10.2], tel: [10.6, 13.0], nom: ['Une balle lancée dans un manège, vue du sol et vue du manège', 'A ball thrown on a merry-go-round, seen from the ground and from the ride'],
      curseurs: { tpm: { nom: ['Tours par minute', 'Turns per minute'], min: -12, max: 12, pas: 1, val: 8, texte: q => q === 0 ? ['0', '0'] : [n(Math.abs(q), 0) + (q > 0 ? ', antihoraire' : ', horaire'), n(Math.abs(q), 0) + (q > 0 ? ', counterclockwise' : ', clockwise')] }, vb: { nom: ['Vitesse de la balle', 'Speed of the ball'], min: 2, max: 8, pas: .5, val: 4, u: 'm/s', d: 1 }, vise: { nom: ['Tu vises', 'You aim'], min: -75, max: 75, pas: 1, val: 0, texte: aide } },
      boutons: { tir: [['Lancer', 'Throw'], S => { S.k = 0; S.a0 = S.a; S.vol = vol(S); S.vole = 1; dire(S); }] },
      etat: { a: 0, a0: 0, k: 0, vole: 0, vol: null }, toujours: true, debut: S => S.zero(true), langue: S => dire(S), change: S => { S.vole = 0; dire(S); },
      tic: (S, dt) => { const e = Math.min(dt, .1) * LENT; S.a += om(S) * e; if (S.vole === 1) { S.k += e; if (S.k >= S.vol.u) { S.k = S.vol.u; S.vole = 2; S.a1 = S.a; dire(S); } } },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, C = Dc.C, z = v ? 1.32 : 1.92, P = v ? [[0, 3.05], [0, -3.35]] : [[-5.5, -.25], [5.5, -.25]], w = v ? 10.8 : 11.0, h = v ? 6.5 : 10.4, u = S.vole ? S.k : 0, pris = S.vole === 2 && S.vol.pris;
        const vue = (ici) => { const c = ici ? -S.a : 0, th = -Math.PI / 2 + S.a + c, a0 = S.vole ? S.a0 : S.a, E = p => [p[0] * z, p[1] * z], Q = q => ici ? tour(S, q) : FO.tourne(sol(S, q), a0); D.plaque(0, 0, 40, 30, '#cfe8c4', 1, 0); FO.parc(0, 0, z, c); Te.tourniquet(0, 0, z, S.a + c);
          const al = Ph.rad(90 + S.vise), dep = Dy.pt(0, 0, R0 * z, th); if (!S.vole) D.ligne([dep, [dep[0] + Math.cos(al + S.a + c) * 1.9 * z, dep[1] + Math.sin(al + S.a + c) * 1.9 * z]], '#23293c', .06, .8, { tirets: 1, fleche: 1 });
          if (S.vole && !ici && Math.abs(S.a - S.a0) > .03) { D.ring(...Dy.pt(0, 0, RF * z, Math.PI / 2 + S.a0), .24 * z, .9, '#1f55e0', .05); Dy.arc(0, 0, RF * z, Math.PI / 2 + S.a0, Math.PI / 2 + (S.vole === 2 ? S.a1 : S.a), '#1f55e0', .06, .9, { tirets: 1 }); }
          Te.gens(...Dy.pt(0, 0, 1.68 * z, Math.PI / 2 + S.a + c), z * 1.12, -Math.PI / 2 + S.a + c, { qui: 1, bras: S.vole ? 1 : .5 }); Te.gens(...Dy.pt(0, 0, 1.70 * z, th), z * 1.12, Math.PI / 2 + S.a + c, { qui: 0, bras: S.vole ? Math.max(0, 1 - u * 5) : 1 });
          const T = []; for (let i = 0; i <= 40; i++) T.push(E(Q(u * i / 40))); if (S.vole) D.ligne(T, ici ? C.Fa : FO.W, .10, 1, { rond: 1 }); const e = pris ? Dy.pt(0, 0, 1.34 * z, Math.PI / 2 + S.a + c) : S.vole ? T[40] : dep; D.ball_([e[0] + .05, e[1] - .08], .135 * z, 'rgba(27,22,51,.25)', 1); D.ball('#ffd23f', ...e, .13 * z, 1); };
        [false, true].forEach((ici, i) => { Dc.vue(...P[i], w + .1, h, 1, () => vue(ici), { r: .02, fond: '#cfe8c4' }); Dc.lab(ici ? Dc.tr('vu du manège', 'seen from the ride') : Dc.tr('vu du sol', 'seen from the ground'), P[i][0] + (v ? -3.3 : -3.5), P[i][1] + (v ? -2.75 : 4.75), 1, '#ffffff', v ? .4 : .46); }); D.ligne(v ? [[-6, -.15], [6, -.15]] : [[0, -5.2], [0, 5.2]], '#ffffff', .12, 1);
      }
    });
    function dire(S) {
      const s = S.tpm > 0 ? ['gauche', 'left'] : ['droite', 'right'], q = S.vol;
      if (S.vole === 1) S.dit('La balle est en l’air. Compare les deux trajectoires.', 'The ball is in the air. Compare the two paths.');
      else if (S.vole === 2) S.dit(...(q.pris ? S.tpm ? [`Attrapée! Tu as visé ${aide(S.vise)[0]}. Vue du sol, la balle est allée tout droit. Vue du manège, elle a dévié vers la ${S.tpm > 0 ? 'droite' : 'gauche'}. Et si le manège tournait dans l’autre sens?`, `Caught! You aimed ${aide(S.vise)[1]}. Seen from the ground, the ball went straight. Seen from the ride, it was deflected to the ${S.tpm > 0 ? 'right' : 'left'}. What if the ride turned the other way?`] : ['Attrapée! Le manège ne tourne pas : les deux vues sont pareilles, et rien ne dévie.', 'Caught! The ride does not turn: both views are the same, and nothing is deflected.']
        : [`Manqué. La balle passe à ${n(q.l)} m de la personne d’en face, du côté ${q.x > 0 ? 'droit' : 'gauche'}. Vise plus à ${q.x > 0 ? 'gauche' : 'droite'}.`, `Missed. The ball passes ${n(q.l)} m from the person across, on the ${q.x > 0 ? 'right' : 'left'}. Aim more to the ${q.x > 0 ? 'left' : 'right'}.`]));
      else S.dit(...(S.tpm ? ['Défi : fais attraper la balle par la personne en bleu. Le film est ralenti.', 'Challenge: get the person in blue to catch the ball. The film is slowed down.'] : ['Le manège est arrêté. Vise tout droit et lance.', 'The ride is stopped. Aim straight and throw.']));
    }
    dire(S);
  },

  /* a pendulum in an unknown city: the angle on the floor after some hours gives the latitude */
  pendule(root) {
    const n = (q, d = 1) => Dc.nb(q, d), V = [['Iqaluit', 'Iqaluit', 63.7, -68.5], ['Whitehorse', 'Whitehorse', 60.7, -135.1], ['Edmonton', 'Edmonton', 53.5, -113.5], ['Winnipeg', 'Winnipeg', 49.9, -97.1], ['Vancouver', 'Vancouver', 49.3, -123.1], ['Québec', 'Quebec City', 46.8, -71.2], ['Toronto', 'Toronto', 43.7, -79.4], ['Houston', 'Houston', 29.8, -95.4]];
    const taux = S => 15.04 * Math.sin(Ph.rad(V[S.ou][2])), neuf = S => { S.ou = (S.ou + 1 + Math.floor(Math.random() * 7)) % 8; S.vu = 0; S.q = 0; };
    const S = Dc.sim(root, {
      cadre: [22, 10.4], tel: [10.6, 13.0], nom: ['Le plancher d’un pendule de Foucault avec un cercle gradué', 'The floor of a Foucault pendulum with a circle marked in degrees'],
      curseurs: { heures: { nom: ['Heures écoulées', 'Hours gone by'], min: 0, max: 24, pas: .5, val: 0, texte: q => [n(q) + ' h', n(q) + ' h'] } },
      boutons: { neuve: [['Autre ville', 'Another city'], S => { neuf(S); S.regler_heures(0); rep.vide(); dire(S); }] },
      etat: { ou: 3, vu: 0, q: 0, k: 0 }, toujours: true, debut: S => { S.zero(true); neuf(S); }, langue: S => dire(S), change: S => dire(S), tic: (S, dt) => { const e = Math.min(dt, .1); S.k += e; const c = S.heures; S.q += (c - S.q) * Math.min(1, e * 7); if (Math.abs(c - S.q) < .004) S.q = c; },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, [x, y, R] = v ? [0, 2.0, 3.15] : [-5.2, 0, 3.55], th = Ph.rad(taux(S) * S.q), F = Te.dessus(x, y, R), dir = Math.PI / 2 - th; D.plaque(0, 0, 2 * b.r + 1, b.h - b.b + 1, '#eaf1fa', 1, 0); D.ball_([x, y], R * 1.415, '#ffffff', 1); D.ring(x, y, R * 1.415, 1, '#c9b48c', .05);
        for (let i = 0; i < 180; i++) { const g = i * 2, q = Math.PI / 2 - Ph.rad(g), l = g % 10 ? .10 : g % 30 ? .20 : .28; D.ligne([Dy.pt(x, y, R * 1.06, q), Dy.pt(x, y, R * 1.06 + l, q)], '#59607a', g % 10 ? .025 : .045, 1); if (g % 30 === 0) D.big(g + '°', ...Dy.pt(x, y, R * 1.06 + (v ? .60 : .68), q), v ? .34 : .4, 1, { w: 750, note: false }); }
        Te.sol(F, 0); Te.ligne(F, Math.PI / 2, 1.0, '#8a93a8', 1, { w: .06, tirets: 1 }); if (S.q > .05) { const P = []; for (let i = 0; i <= 50; i++) P.push(Dy.pt(x, y, R * .55, Math.PI / 2 - Math.min(th, 2 * Math.PI) * i / 50)); D.ligne(P, FO.W, .09, .9, { fleche: 1 }); } Te.ligne(F, dir, .82, FO.W, 1, { w: .09 }); D.ligne([Dy.pt(x, y, R * .8, dir), Dy.pt(x, y, R * 1.05, dir)], FO.W, .12, 1, { fleche: 1 }); Te.pendule(F, dir, Math.cos(S.k * 2.6), { r: v ? .22 : .26 });
        const [X, Y, r] = v ? [-2.6, -4.55, 1.55] : [5.6, 1.1, 3.0], c = V[S.ou], G = { rot: Ph.rad(-c[3]), vue: Math.min(60, c[2]) }; Ph.astre('terre', X, Y, r, { ...(S.vu ? G : { rot: S.k * .3, vue: 40 }), lum: 0 }); if (S.vu) { const s = Ph.surGlobe(X, Y, r, G)(c[2], c[3]); D.ball_(s.p, .2, '#ffffff', 1); D.ball_(s.p, .13, '#d8322a', 1); } else D.big('?', X, Y, r * 1.3, .95, { w: 800, c: '#ffffff', note: false });
        const s = S.vu ? Dc.tr(c[0], c[1]) + ' : ' + n(c[2]) + '°' : Dc.tr('quelle latitude?', 'what latitude?'); D.big(Dc.tr(s, s.replace(' : ', ': ')), v ? 2.4 : X, v ? Y + .35 : Y - r - 1.0, v ? .5 : .66, 1, { w: 800, note: false }); D.big(n(S.q) + ' h', v ? 2.4 : X, v ? Y - .6 : Y - r - 2.0, v ? .56 : .66, 1, { w: 800, c: FO.W, note: false });
      }
    });
    const rep = Dc.reponse(root, ['Latitude de la ville', 'Latitude of the city'], ['°', '°'], () => V[S.ou][2], .045, () => { S.vu = 1; const h = S.heures >= 2 ? S.heures : 10, a = taux(S) * h, c = V[S.ou]; return [`En ${n(h)} h, le balancement tourne de ${n(a, 0)}°, donc de ${n(taux(S))}° par heure. sin φ = ${n(taux(S))} ÷ 15,04 = ${n(taux(S) / 15.04, 2)}, donc φ = ${n(c[2], 0)}°. C’est ${c[0]}.`, `In ${n(h)} h, the swing turns by ${n(a, 0)}°, so by ${n(taux(S))}° per hour. sin φ = ${n(taux(S))} ÷ 15.04 = ${n(taux(S) / 15.04, 2)}, so φ = ${n(c[2], 0)}°. It is ${c[1]}.`]; }, ['Divise l’angle par le nombre d’heures, puis par 15,04. Tu obtiens sin φ.', 'Divide the angle by the number of hours, then by 15.04. You get sin φ.']);
    function dire(S) { S.dit(...(S.heures > 0 ? ['Lis l’angle à la pointe de la flèche orange. Plus tu attends, plus ta mesure est précise.', 'Read the angle at the tip of the orange arrow. The longer you wait, the more precise your measurement is.'] : ['Le balancement part de 0°. Laisse passer quelques heures avec le curseur.', 'The swing starts at 0°. Let a few hours go by with the slider.'])); }
    dire(S);
  }
};
