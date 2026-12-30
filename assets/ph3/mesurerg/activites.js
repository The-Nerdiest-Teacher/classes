/* numbers in the sentences under the pictures; the middle and the size of a list */
const MGfr = (v, d = 0) => v.toFixed(d).replace('.', ',').replace('-', '−'), MGen = (v, d = 0) => v.toFixed(d).replace('-', '−'), MGmoy = V => V.reduce((a, b) => a + b, 0) / V.length, MGhasard = () => (Math.random() + Math.random() + Math.random() - 1.5) * 2;

const ACTIVITES = {
  /* two ways to measure g. By hand: the student really starts and stops the stopwatch while the ball falls. With the gate: the ruler falls, the computer gives the slope */
  labo(root) {
    const f = MGfr, g = MGen, H = [2, 4.6, 8], chute = S => Math.sqrt(2 * H[S.h] / 9.8), gde = (S, t) => 2 * H[S.h] / t / t;
    const boutons = S => { if (!S.bouton_lacher) return; S.bouton_lacher.disabled = S.marche; S.bouton_chrono.disabled = !!S.m || !S.marche; S.bouton_equipe.disabled = !!S.m || S.marche; };
    const etendue = V => Math.max(...V) - Math.min(...V);
    const dire = S => {
      boutons(S); const n = (S.m ? S.P : S.T).length, h = H[S.h];
      if (S.marche) return S.m ? S.dit('Chaque bande coupe le rayon, et l’ordinateur note l’instant.', 'Each band blocks the beam, and the computer records the time.') : S.c0 == null ? S.dit('Regarde la balle : appuie dès qu’elle part…', 'Watch the ball: press as soon as it leaves…') : S.dit('… et encore quand elle touche le sol.', '… and again when it hits the ground.');
      if (S.rate) return S.dit(S.rate === 1 ? 'Le chronomètre n’a pas été arrêté : cet essai ne compte pas. Recommence.' : 'Le chronomètre a été arrêté tout de suite : cet essai ne compte pas. Recommence.', S.rate === 1 ? 'The stopwatch was not stopped: this trial does not count. Try again.' : 'The stopwatch was stopped right away: this trial does not count. Try again.');
      const deux = S.T.length === 5 && S.P.length === 5 ? [` À la main, les cinq valeurs de g s’étalent sur ${f(etendue(S.T.map(t => gde(S, t))), 1)} m/s². Avec la porte, sur ${f(etendue(S.P), 2)} m/s².`, ` By hand, the five values of g spread over ${g(etendue(S.T.map(t => gde(S, t))), 1)} m/s². With the gate, over ${g(etendue(S.P), 2)} m/s².`] : ['', ''];
      if (S.m) {
        if (!n) return S.dit('Appuie sur Lâcher : la règle tombe dans la porte.', 'Press Drop: the ruler falls through the gate.'); const p = S.P[n - 1], m = MGmoy(S.P);
        return n < 5 ? S.dit(`Pente de la droite : ${f(p, 2)} m/s². Essais faits : ${n} sur 5.`, `Slope of the line: ${g(p, 2)} m/s². Trials done: ${n} out of 5.`) : S.dit(`Moyenne des cinq pentes : ${f(m, 2)} m/s², à ${f(Math.abs(m - 9.8) / .098, 1)} % de la valeur acceptée.` + deux[0], `Mean of the five slopes: ${g(m, 2)} m/s², ${g(Math.abs(m - 9.8) / .098, 1)}% from the accepted value.` + deux[1]);
      }
      if (!n) return S.dit('Appuie sur Lâcher. Appuie ensuite sur Chronomètre (ou sur l’image) quand la balle part, puis quand elle touche le sol.', 'Press Drop. Then press Stopwatch (or the picture) when the ball leaves, and again when it hits the ground.'); const t = S.T[n - 1];
      n < 5 ? S.dit(`Temps lu : ${f(t, 2)} s, donc g = 2 × ${f(h, 1)} ÷ ${f(t, 2)}² = ${f(gde(S, t), 1)} m/s². Essais faits : ${n} sur 5.`, `Time read: ${g(t, 2)} s, so g = 2 × ${g(h, 1)} ÷ ${g(t, 2)}² = ${g(gde(S, t), 1)} m/s². Trials done: ${n} out of 5.`) : S.dit(`Temps moyen des cinq essais : ${f(MGmoy(S.T), 2)} s. Calcule g avec cette moyenne.` + deux[0], `Mean time of the five trials: ${g(MGmoy(S.T), 2)} s. Calculate g with this mean.` + deux[1]);
    };
    const pose = S => { Object.assign(S, { c0: null, c1: null, pouce: -9, rate: 0, vu: 0 }); S.zero(); }, appuyer = S => { if (!S.marche || S.m) return; if (S.c0 == null) S.c0 = S.t; else if (S.c1 == null) S.c1 = S.t; else return; S.pouce = S.t; dire(S); };
    const finir = S => { S.marche = false; S.vu = 1; if (S.m) S.P.push(+(9.72 + .075 * MGhasard()).toFixed(2)); else if (S.c1 == null) S.rate = 1; else if (S.c1 - S.c0 < .15) S.rate = 2; else S.T.push(+(S.c1 - S.c0).toFixed(2)); dire(S); };
    const S_ = Dc.sim(root, {
      cadre: [18, 9.2], tel: [10.8, 17.2], nom: ['La chute à mesurer, un tableau de cinq essais et les valeurs de g placées sur un axe', 'The fall to be measured, a table of five trials and the values of g placed on a line'],
      choix: { m: { nom: ['Méthode', 'Method'], options: [['à la main', 'by hand'], ['porte photoélectrique', 'photogate']], val: 0 }, h: { nom: ['Hauteur de la balle', 'Height of the ball'], options: [['2,0 m', '2.0 m'], ['4,6 m', '4.6 m'], ['8,0 m', '8.0 m']], val: 0 } },
      boutons: {
        lacher: [['Lâcher', 'Drop'], S => { const V = S.m ? S.P : S.T; if (V.length === 5) { V.length = 0; if (!S.m) S.gm = 0; } pose(S); S.att = S.m ? 0 : 1 + Math.random() * 1.2; S.zero(true); dire(S); if (!S.m) S.bouton_chrono.focus({ preventScroll: true }); }],
        chrono: [['Chronomètre', 'Stopwatch'], appuyer],
        equipe: [['Laisser une équipe faire les essais', 'Let a team do the trials'], S => { if (S.T.length === 5) S.T.length = 0; S.gm = 0; pose(S); while (S.T.length < 5) S.T.push(+(chute(S) + .075 * MGhasard()).toFixed(2)); dire(S); }],
        vider: [['Tout effacer', 'Clear all'], S => { S.T.length = 0; S.P.length = 0; S.gm = 0; pose(S); dire(S); }]
      },
      etat: { T: [], P: [], att: 0, c0: null, c1: null, pouce: -9, rate: 0, vu: 0 }, change: (S, k) => { if (k === 'h') { S.T.length = 0; S.gm = 0; } pose(S); dire(S); }, debut: dire, langue: dire,
      tic: S => { if (S.m) { if (S.t > 1.45) finir(S); return; } const q = S.t - S.att; if ((S.c1 != null && q > chute(S) + .4) || q > chute(S) + 3) finir(S); },
      dessin(d, S) {
        const v = d.v, C = Dc.C, w = v ? 10.6 : 8.2, hh = v ? 6.8 : 8.9, b = -hh / 2, h = H[S.h], sol = b + (v ? .6 : .7), q = S.marche || S.vu ? S.t - S.att : -1;
        Dc.vue(v ? 0 : -4.8, v ? 5.1 : 0, w, hh, 1, () => {
          if (S.m) {
            const x = v ? -2.4 : -1.75, y = v ? -.05 : .25, z = v ? 5.9 : 7.2, s = S.marche || S.vu ? MGd(MGD0 + Math.min(S.t, 1.3) / 4) : B4.S0; B4.salle(b - 1, 1, { haut: hh / 2 }); B4.banc(x, y, z, s, 1, { main: S.vu ? null : S.marche ? Math.min(1, S.t * 4) : 0 });
            B4.moniteur(v ? 2.7 : 1.92, v ? .2 : -.4, v ? 4.6 : 3.7, v ? 3.3 : 2.9, 1, (a, c) => { const G = Dc.graphe({ x: .16, y: -.10, w: a - 1.8, h: c - 1.15, xmax: .23, ymax: 3, xs: [0, .1, .2], ys: [0, 1, 2, 3], xt: 't (s)', yt: 'v (m/s)', size: .34, fond: 0 }), n = S.P.length; G.axes(); if (S.vu && n) G.trace(t => .62 + S.P[n - 1] * t, C.a, .225, 1, { w: .07 }); MGM.forEach((t, i) => { if (S.vu || (S.marche && MGD0 + S.t / 4 > MGT[i + 1])) G.point(t, .62 + (S.vu && n ? S.P[n - 1] : 9.7) * t + .025 * (hasard(i + 3 * n) - .5), C.v, 1, .10); }); }, { pied: .5 });
            if (S.marche) Dc.lab(Dc.tr('au ralenti', 'slow motion'), v ? 3.9 : 2.7, hh / 2 - .55, 1, Dc.P.gris, .44); return;
          }
          const cx = v ? -2.7 : -1.75, z = v ? [2.3, 1.12, .68][S.h] : [2.9, 1.42, .86][S.h], y = Math.max(0, h - 4.9 * cl(q, 0, 9) ** 2), choc = q > chute(S) ? 1 - seg(q, chute(S), chute(S) + .35) : 0;
          if (!S.h) { B4.salle(sol, 1, { haut: hh / 2 }); B4.fenetre(v ? 1.0 : 2.1, v ? 1.6 : 2.3, v ? 1.7 : 1.9, v ? 1.7 : 1.9, 1); MGlache(cx - .62 * z, sol, z, q < 0 ? -1 : q, 1, { r: .06 }); }
          else {
            Dc.ciel('jour', 1); MGcage(cx, sol, z, v ? 6 : 5, hh / z + 1, 1); const pas = [0, 3.4, 6.8][S.h], e = 1.12; Dc.perso(cx + 1.45 * z, sol + pas * z, z * e, { qui: 1, sens: -1, mains: [q > .02 ? [.50, 1.12] : [.54, 1.07], [.16, .98]], pose: { t: 12, te: q > 0 ? 24 : 14 }, ombre: 0 }); const R = Math.max(.11, .07 * z); Dc.balle(MGballe, cx + .72 * z, sol + y * z + R, R, 0);
          }
          const bx = S.h ? cx + .72 * z : cx; if (choc > 0) Dc.choc(bx, sol + .1, 1 - choc, v ? .5 : .6); const xm = S.h ? cx - .35 * z : cx + .62 * z; Dc.cote(xm, sol, xm, sol + h * z, '', 1, { c: C.d, w: .10, bouts: 1 }); Dc.lab(Dc.q(h, 1, 'm'), xm, sol + h * z * (S.h || v ? .52 : .80), 1, Dc.P.vert, v ? .48 : .5, { fg: '#0b6b3a', w: 750 });
          /* the stopwatch in the hand of the student */
          const X = v ? 2.9 : 1.95, Y = v ? -.7 : -1.6, T = S.c0 == null ? 0 : (S.c1 ?? S.t) - S.c0; D.plaque(X + .35, Y - .2, v ? 3.9 : 3.6, v ? 4.1 : 4.2, 'rgba(255,255,255,.80)', 1, .3); D.coupe(() => D.rr(D.X(X + .35 - (v ? 1.95 : 1.8)), D.Y(Y - .2 + (v ? 2.05 : 2.1)), (v ? 3.9 : 3.6) * D.u, (v ? 4.1 : 4.2) * D.u, .3 * D.u), () => B4.mainChrono(X, Y, v ? 1.15 : 1.12, T, S.t - S.pouce < .18 && S.marche ? 1 : 0, { peau: '#c98e63', manche: '#1f55e0' }));
        });
        /* the table: five trials, then the mean */
        const x0 = v ? -5.2 : -.35, X = i => (v ? -2.7 : 2.08) + i * (v ? 1.2 : 1.11) + (i === 5 ? .26 : 0), y0 = v ? 1.2 : 4.05, dy = v ? .62 : .64, s = v ? .43 : .44, cell = (t, i, l, c, k = 550) => D.big(t, X(i), y0 - l * dy, l ? s * .93 : s, 1, { w: k, c, note: false }), titre = (t, l, c) => D.big(t, x0, y0 - l * dy, s, 1, { al: 'left', w: 700, c }), nom = (t, l, c) => D.big(t, x0 + .25, y0 - l * dy, s * .95, 1, { al: 'left', w: 550, c });
        for (let i = 0; i < 5; i++) cell(String(i + 1), i, 0, GREY); D.big(Dc.tr('moyenne', 'mean'), X(5), y0, s, 1, { w: 700 }); D.big(Dc.tr('essai', 'trial'), x0, y0, s, 1, { al: 'left', w: 550, c: GREY }); D.ligne([[x0, y0 - dy * .5], [X(5) + .85, y0 - dy * .5]], '#b9c2d6', .04, 1); D.ligne([[x0, y0 - dy * 3.5], [X(5) + .85, y0 - dy * 3.5]], '#d3dae8', .03, 1);
        titre(Dc.tr('à la main, ', 'by hand, ') + Dc.q(h, 1, 'm'), 1, C.Fa); nom('t (s)', 2, INK); nom('g (m/s²)', 3, C.Fa); titre(Dc.tr('avec la porte photoélectrique', 'with the photogate'), 4, C.v); nom('g (m/s²)', 5, C.v);
        S.T.forEach((t, i) => { cell(Dc.nb(t, 2), i, 2, INK); cell(Dc.nb(gde(S, t), 1), i, 3, C.Fa); }); S.P.forEach((p, i) => cell(Dc.nb(p, 2), i, 5, C.v)); if (S.T.length === 5) { cell(Dc.nb(MGmoy(S.T), 2), 5, 2, INK, 750); cell(S.gm ? Dc.nb(gde(S, +MGmoy(S.T).toFixed(2)), 1) : '…', 5, 3, C.Fa, 750); } if (S.P.length === 5) cell(Dc.nb(MGmoy(S.P), 2), 5, 5, C.v, 750);
        /* the values of g on a line: by hand above, with the gate below */
        const ax = v ? 0 : 4.15, aw = v ? 9.6 : 8.6, ya = v ? -7.35 : -3.75, yh = v ? -4.85 : -1.45, R = v ? .17 : .16, A = B4.axe(ax, ya, aw, 4, 18, 2, 1, { size: v ? .43 : .42 }), k = V => V.map(z => cl(z, 4, 18)); D.big('g (m/s²)', A(18) + .25, ya + .46, .42, 1, { al: 'right', w: 700 }); D.ligne([[A(4) - .2, yh], [A(18) + .25, yh]], '#aeb7c8', .05, 1);
        D.ligne([[A(9.8), ya - .1], [A(9.8), yh + 1.55]], C.d, .08, 1); Dc.mot('9,8'.replace(',', Dc.tr(',', '.')), A(9.8) + .14, yh + 1.38, .44, 1, { al: 'left', c: C.d, w: 750 }); D.big(Dc.tr('à la main', 'by hand'), A(18) + .25, yh + .46, .42, 1, { al: 'right', w: 650, c: C.Fa }); D.big(Dc.tr('avec la porte', 'with the gate'), A(18) + .25, ya + 1.06, .42, 1, { al: 'right', w: 650, c: C.v });
        B4.points(k(S.T.map(t => gde(S, t))), A, yh, R, C.Fa); B4.points(k(S.P), A, ya, R, C.v);
      }
    });
    root.querySelector('canvas').addEventListener('pointerdown', () => { appuyer(S_); S_.peindre(); });
    Dc.reponse(root, ['g avec le temps moyen :', 'g from the mean time:'], ['m/s²', 'm/s²'], () => S_.T.length === 5 ? gde(S_, +MGmoy(S_.T).toFixed(2)) : NaN, .02, () => { if (S_.T.length < 5) return ['Il faut d’abord cinq essais à la main.', 'First, you need five trials by hand.']; const h = H[S_.h], t = +MGmoy(S_.T).toFixed(2), x = gde(S_, t); S_.gm = 1; S_.peindre(); return [`g = 2 × ${f(h, 1)} ÷ ${f(t, 2)}² = ${f(x, 1)} m/s², soit ${f(Math.abs(x - 9.8) / .098, 0)} % d’erreur.`, `g = 2 × ${g(h, 1)} ÷ ${g(t, 2)}² = ${g(x, 1)} m/s², an error of ${g(Math.abs(x - 9.8) / .098, 0)}%.`]; }, ['Fais d’abord cinq essais à la main. Ensuite, divise deux fois la hauteur par le carré du temps moyen.', 'First do five trials by hand. Then divide twice the height by the square of the mean time.']);
  },

  /* the best line by eye: its two ends are moved, the gaps of the seven points shrink */
  droite(root) {
    const f = MGfr, g = MGen, XF = .25; let n = 0;
    const serie = k => { if (!k) return { M: MGM, V: MGV }; const p = [9.62, 9.74, 9.69, 9.81, 9.66, 9.34][k % 6], v0 = .5 + .45 * hasard(k * 5 + 1), T = MGT.map((_, i) => (Math.sqrt(v0 * v0 + 2 * p * .05 * i) - v0) / p); return { M: T.slice(1).map((b, i) => (b + T[i]) / 2), V: T.slice(1).map((b, i) => +(.05 / (b - T[i]) * (1 + .030 * (hasard(k * 11 + i) - .5))).toFixed(2)) }; };
    const mieux = Z => { const m = MGmoy(Z.M), u = MGmoy(Z.V), p = Z.M.reduce((s, t, i) => s + (t - m) * (Z.V[i] - u), 0) / Z.M.reduce((s, t) => s + (t - m) ** 2, 0); return { p, a: u - p * m, b: u - p * m + p * XF }; };
    const etat = S => { const B = mieux(S.Z), p = (S.b - S.a) / XF, r = S.Z.M.map((t, i) => S.Z.V[i] - S.a - p * t); return { B, p, r, e: MGmoy(r.map(Math.abs)), da: S.a - B.a, db: S.b - B.b, ok: Math.abs(S.a - B.a) < .055 && Math.abs(S.b - B.b) < .085 }; };
    const dire = S => {
      const q = etat(S); if (S.mont) return S.dit(`En gris, la droite calculée par l’ordinateur : sa pente est ${f(q.B.p, 2)} m/s².${q.ok ? ' La tienne est presque la même.' : ''}`, `In grey, the line calculated by the computer: its slope is ${g(q.B.p, 2)} m/s².${q.ok ? ' Yours is almost the same.' : ''}`);
      if (q.ok) return S.dit('La droite passe au plus près des sept points. Calcule maintenant sa pente avec ses deux bouts.', 'The line passes as close as possible to the seven points. Now calculate its slope from its two ends.');
      const G_ = Math.abs(q.da) * 1.5 >= Math.abs(q.db), h = (G_ ? q.da : q.db) > 0; S.dit(G_ ? `À gauche, la droite passe trop ${h ? 'haut' : 'bas'}.` : `À droite, la droite passe trop ${h ? 'haut' : 'bas'}.`, `On the ${G_ ? 'left' : 'right'}, the line is too ${h ? 'high' : 'low'}.`);
    };
    const S_ = Dc.sim(root, {
      cadre: [18, 8.8], tel: [10.8, 11.6], nom: ['Le graphique vitesse-temps d’une règle qui tombe : sept points, et une droite dont on règle les deux bouts', 'The velocity–time graph of a falling ruler: seven points, and a line whose two ends can be moved'],
      curseurs: { a: { nom: ['Bout gauche de la droite', 'Left end of the line'], min: .4, max: 1.6, pas: .05, val: 1.3, u: 'm/s', d: 2 }, b: { nom: ['Bout droit de la droite', 'Right end of the line'], min: 1.8, max: 4, pas: .05, val: 2.2, u: 'm/s', d: 2 } },
      boutons: { autre: [['Une autre chute', 'Another drop'], S => { n++; S.Z = serie(n); S.mont = 0; S.regler_a(1.3); S.regler_b(2.2); R.vide(); dire(S); }], voir: [['Montrer la droite de l’ordinateur', 'Show the computer’s line'], S => { S.mont = 1; dire(S); }] },
      etat: { Z: serie(0), mont: 0 }, change: S => { S.mont = 0; dire(S); }, debut: dire, langue: dire,
      dessin(d, S) {
        const v = d.v, C = Dc.C, q = etat(S), G = Dc.graphe(v ? { x: .45, y: .75, w: 8.7, h: 8.2, xmax: .265, ymax: 4.2, xs: [0, .05, .1, .15, .2, .25], ys: [0, 1, 2, 3, 4], xt: 't (s)', yt: 'v (m/s)', size: .43 } : { x: -2.75, y: -.05, w: 11.0, h: 7.2, xmax: .265, ymax: 4.2, xs: [0, .05, .1, .15, .2, .25], ys: [0, 1, 2, 3, 4], xt: 't (s)', yt: 'v (m/s)', size: .46 });
        G.axes(); if (S.mont) G.trace(t => q.B.a + q.B.p * t, '#8a94aa', XF, 1, { w: .22 }); G.trace(t => S.a + q.p * t, C.a, XF, 1, { w: .13 }); S.Z.M.forEach((t, i) => { D.ligne([G.P(t, S.Z.V[i]), G.P(t, S.a + q.p * t)], C.F, .09, 1); G.point(t, S.Z.V[i], C.v, 1, v ? .16 : .17); });
        const pe = (G.P(XF, S.b)[1] - G.P(0, S.a)[1]) / (G.P(XF, 0)[0] - G.P(0, 0)[0]) * 1.9; for (const [t, u, al, dx, dy] of [[0, S.a, 'left', .24, q.da > 0 ? .46 + pe : -.40], [XF, S.b, 'right', -.05, q.db < 0 ? -.48 - pe : .48]]) { const [X, Y] = G.P(t, u); D.ball_([X, Y], v ? .22 : .24, '#ffffff', 1); D.ball_([X, Y], v ? .15 : .17, C.a, 1); Dc.mot(Dc.q(u, 2, 'm/s'), X + dx, Y + dy, v ? .46 : .5, 1, { al, c: '#c25000', w: 750 }); }
        const x = v ? -4.9 : 3.85, y = v ? -4.5 : 2.6, z = v ? .47 : .48, l = v ? 4.2 : 4.4, k = cl(q.e / .5); D.big(Dc.tr('écart moyen', 'mean gap'), x, y, z, 1, { al: 'left', w: 650 }); D.plaque(x + l / 2, y - .72, l, .34, '#dfe4ee', 1, .17); D.plaque(x + l * k / 2 + .1, y - .72, l * k + .2, .34, q.ok ? '#12884f' : C.F, 1, .17); Dc.mot(Dc.q(q.e, 2, 'm/s'), v ? x + l + .3 : x, v ? y - .72 : y - 1.5, z, 1, { al: 'left', w: 750, c: q.ok ? '#0f7a45' : C.F });
        if (!v) { D.big(Dc.tr('pente = ', 'slope = '), x, -.6, z, 1, { al: 'left', w: 650 }); Dc.eq([{ f: ['v~2~ − v~1~', '0,25 s'.replace(',', Dc.tr(',', '.'))] }], x + 1.95, -.6, z, 1, { al: 'left' }); }
      }
    }), R = Dc.reponse(root, ['Pente de ta droite :', 'Slope of your line:'], ['m/s²', 'm/s²'], () => (S_.b - S_.a) / XF, .012, () => { const p = (S_.b - S_.a) / XF, e = Math.abs(p - 9.8) / .098; return [`(${f(S_.b, 2)} − ${f(S_.a, 2)}) ÷ 0,25 = ${f(p, 2)} m/s². C’est à ${f(e, 1)} % de 9,8 m/s².`, `(${g(S_.b, 2)} − ${g(S_.a, 2)}) ÷ 0.25 = ${g(p, 2)} m/s². This is ${g(e, 1)}% from 9.8 m/s².`]; }, ['Prends les deux bouts de la droite : la vitesse gagnée, divisée par 0,25 s.', 'Use the two ends of the line: the speed gained, divided by 0.25 s.']);
  }
};
