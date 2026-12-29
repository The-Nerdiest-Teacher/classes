const ACTIVITES = {
  /* the experiment of the film, with the height and the mass of your choice. The student calculates the first trial, the page calculates the next ones */
  labo(root) {
    const f = C5.fr, g = C5.en, E = [], zone = el('div'), tab = el('div', 'defile'); let nb = 0, etape = 0, appris = false, defi = false, R = [];
    /* a trial: the ruler is read to within 1.5 mm, 1% of the energy is lost, the photogate shows tenths of a millisecond */
    const essai = (h, m) => { const ms = Math.round(250 / Math.sqrt(19.6 * .99 * (h / 100 + (hasard(nb * 7 + 2) - .5) * .003))) / 10, v = Math.round(2500 / ms) / 100; return { h, m, ms, v, eg: m * 9.8 * h / 1e5, ec: m * v * v / 2000 }; };
    const faits = () => E.filter(q => q.fait), pente = () => { const F = faits(); return F.reduce((s, q) => s + q.eg * q.ec, 0) / F.reduce((s, q) => s + q.eg * q.eg, 0); }, demander = i => { zone.replaceChildren(...(i < 0 ? [] : [R[i].bloc])); };
    const table = () => { tab.style.display = E.length ? '' : 'none'; const n = (x, d) => bi(f(x, d), g(x, d)), c = ' style="padding:.5em .55em .5em 0"'; tab.innerHTML = `<table><thead><tr>${[['m (g)', 'm (g)'], ['Δh (cm)', 'Δh (cm)'], ['Δt (ms)', 'Δt (ms)'], ['v (m/s)', 'v (m/s)'], ['E~g~ (J)', 'E~g~ (J)'], ['E~c~ (J)', 'E~k~ (J)']].map(q => `<th${c}>${deux(q)}</th>`).join('')}</tr></thead><tbody>${E.map((q, i) => `<tr>${[q.m, n(q.h, 1), n(q.ms, 1), q.fait || etape === 2 ? n(q.v, 2) : '?', n(q.eg, 3), q.fait ? n(q.ec, 3) : '?'].map(x => `<td${c}>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`; };
    const dire = S => {
      const q = E[E.length - 1]; if (S.marche) return S.dit('Tout en bas, la masse coupe le faisceau. Lis la durée sur l’écran.', 'At the very bottom, the mass cuts the beam. Read the time on the screen.');
      if (etape === 1) return S.dit(`La masse, large de 0,0250 m, a coupé le faisceau pendant ${f(q.ms, 1)} ms. Calcule sa vitesse.`, `The mass, 0.0250 m wide, cut the beam for ${g(q.ms, 1)} ms. Calculate its speed.`);
      if (etape === 2) return S.dit(`Oui, v = 0,0250 ÷ ${f(q.ms / 1000, 4)} = ${f(q.v, 2)} m/s. Calcule maintenant son énergie cinétique.`, `Yes, v = 0.0250 ÷ ${g(q.ms / 1000, 4)} = ${g(q.v, 2)} m/s. Now calculate its kinetic energy.`);
      if (!S.lu) return defi ? S.dit('Règle la hauteur que tu as calculée, puis lâche. Prends la masse que tu veux.', 'Set the height that you calculated, then let go. Take any mass you like.') : S.dit('Choisis une hauteur et une masse, puis lâche.', 'Choose a height and a mass, then let go.');
      const p = Math.abs(q.eg - q.ec) / q.eg * 100, j = E.findIndex(o => o !== q && o.h === q.h && o.m !== q.m), a = `${f(q.eg, 3)} J au départ, ${f(q.ec, 3)} J en bas : ${f(p, 1)} % d’écart. `, b = `${g(q.eg, 3)} J at the start, ${g(q.ec, 3)} J at the bottom: a ${g(p, 1)}% difference. `;
      if (defi && Math.abs(q.v - 2.2) <= .031) return S.dit(`${f(q.v, 2)} m/s : ta prédiction est bonne. Change la masse et recommence, pour voir.`, `${g(q.v, 2)} m/s: your prediction is right. Change the mass and try again, to see.`);
      if (j >= 0) return S.dit(a + 'Une autre masse, lâchée de la même hauteur, a presque la même vitesse : regarde le tableau.', b + 'Another mass, released from the same height, has almost the same speed: look at the table.');
      if (q.h <= 8 && p >= 1.5) return S.dit(a + 'Sur une si petite hauteur, un millimètre d’erreur compte beaucoup.', b + 'Over such a small height, an error of one millimetre matters a lot.');
      if (faits().length > 3) return S.dit(a + `Les points sont alignés, et la pente vaut ${f(pente(), 2)}.`, b + `The points lie on a line, and the slope is ${g(pente(), 2)}.`);
      S.dit(a + 'Change la hauteur ou la masse, puis recommence.', b + 'Change the height or the mass, then try again.');
    };
    const S = Dc.sim(root, {
      cadre: [18, 8.6], tel: [10.8, 13.2], nom: ['Un pendule, une règle et une porte photoélectrique, avec le graphique de l’énergie cinétique gagnée selon l’énergie gravitationnelle perdue', 'A pendulum, a ruler and a photogate, with the graph of the kinetic energy gained against the gravitational energy lost'],
      curseurs: { h: { nom: ['Hauteur Δh', 'Height Δh'], min: 5, max: 35, pas: .5, val: 20, u: 'cm', d: 1 }, m: { nom: ['Masse', 'Mass'], min: 100, max: 300, pas: 50, val: 200, u: 'g' } },
      boutons: {
        lacher: [['Lâcher', 'Let go'], S => { S.q = essai(S.h, S.m); S.lu = false; S.zero(true); dire(S); }],
        effacer: [['Effacer les essais', 'Clear the trials'], S => { E.length = 0; etape = 0; defi = false; S.q = null; S.lu = false; S.bouton_lacher.disabled = false; demander(-1); table(); S.zero(); dire(S); }]
      },
      change: S => { S.q = null; S.lu = false; S.zero(); dire(S); }, debut: dire, langue: dire,
      tic: S => {
        if (S.t < C5.pend(1, S.h / 100).T) return; S.marche = false; S.t = 0; S.lu = true; nb++; if (E.length > 7) E.shift(); E.push(S.q);
        if (appris) { S.q.fait = true; if (faits().length > 3 && !zone.children.length) { R[2].vide(); demander(2); } } else { etape = 1; S.bouton_lacher.disabled = true; R[0].vide(); R[1].vide(); demander(0); } table(); dire(S);
      },
      dessin(d, S) {
        const v = d.v, P = C5.pend(1, S.h / 100), va = S.marche, a = va ? P.a(S.t) : -P.a0, z = v ? 3.95 : 5.5, Y = v ? 2.35 : 3.3, yl = Y - z, ba = yl - (v ? .80 : .95), zf = v ? 10.6 : 12.6, hd = yl + S.h / 100 * z, wm = v ? .44 : .52, xr = v ? 1.2 : 1.5, xe = v ? 3.75 : 3.95;
        Dc.vue(v ? 0 : -3.6, v ? 3.4 : 0, 10.6, v ? 6.2 : 8.4, 1, () => {
          C5.labo(ba, 1); C5.portique(0, Y, 4.8, ba); D.ligne([[.5, ba + .09], [xe, ba + .09]], '#3c4156', .06); C5.toise(xr, yl, z, 40, ba, 1, { w: v ? .86 : 1.0, size: v ? .36 : .42 }); Dc.ecran((S.q && (!va || S.t > P.q) ? Dc.nb(S.q.ms, 1) : Dc.nb(0, 1)) + ' ms', xe, ba + (v ? .46 : .52), 1, v ? .44 : .50, { w: v ? 1.9 : 2.2 });
          D.ligne(C5.arc(0, Y, z, -P.a0, P.a0), '#8a94ac', .05, .9, { tirets: 1 }); D.ligne([[-z * Math.sin(P.a0), hd], [xr, hd]], Dc.C.d, .06, 1, { tirets: 1 }); D.ligne([[0, yl], [xr, yl]], Dc.C.d, .06, 1, { tirets: 1 }); Dc.cote(xr - .38, yl, xr - .38, hd, '', 1, { c: Dc.C.d, w: .08 });
          const c = va && Math.abs(z * Math.sin(a)) < .26 ? 1 : 0; C5.fourche(0, yl, zf, 'fond', { coupe: c, pied: ba * -1 + yl - .075 * zf }); const M = C5.pendule(0, Y, z, a, { w: wm, h: wm * S.m * .0081 }), o = va ? Math.min(cl(S.t / .22), cl((P.T - S.t) / .22)) : 0; C5.fourche(0, yl, zf, 'avant', { coupe: c });
          if (o < 1) C5.main(M[0] - wm * .45 - .4 * o, M[1] - .03, v ? 3.7 : 4.8, { al: 1 - o, ouvre: o, rot: .12, l: 2 });
        });
        const G = Dc.graphe({ x: v ? .55 : 5.7, y: v ? -2.95 : .4, w: v ? 8.3 : 5.6, h: v ? 4.3 : 6.2, xmax: 1.1, ymax: 1.1, xs: [0, .2, .4, .6, .8, 1], ys: [0, .2, .4, .6, .8, 1], xt: Dc.tr('E~g~ perdue (J)', 'E~g~ lost (J)'), yt: Dc.tr('E~c~ gagnée (J)', 'E~k~ gained (J)'), size: .42, xty: -.95, xtx: .3 }), F = faits(), q = E[E.length - 1]; G.axes();
        if (S.lu && q.fait) G.viser(q.eg, q.ec, .8, '#7f8aa5'); if (F.length > 3) { const p = pente(); G.trace(x => p * x, Dc.C.Ec, 1.1, 1, { w: .09 }); Dc.lab(Dc.tr('pente : ', 'slope: ') + Dc.nb(p, 2), v ? 2.6 : 6.9, v ? -4.35 : -1.75, 1, Dc.P.or, .50); } F.forEach(q => G.point(q.eg, q.ec, '#e86400', 1, .11 + q.m * .00035));
      }
    });
    root.append(zone, tab); const q = () => E[E.length - 1];
    R = [
      C5.repond(zone, ['Vitesse en bas :', 'Speed at the bottom:'], ['m/s', 'm/s'], () => q().v, .02, () => [`v = 0,0250 ÷ ${f(q().ms / 1000, 4)} = ${f(q().v, 2)} m/s.`, `v = 0.0250 ÷ ${g(q().ms / 1000, 4)} = ${g(q().v, 2)} m/s.`], ['Divise la largeur par la durée, et change d’abord les millisecondes en secondes.', 'Divide the width by the time, and first change the milliseconds into seconds.'], () => { etape = 2; demander(1); table(); dire(S); $('input', R[1].bloc).focus({ preventScroll: true }); }),
      C5.repond(zone, ['Énergie cinétique :', 'Kinetic energy:'], ['J', 'J'], () => q().ec, .02, () => [`E~c~ = ½ × ${f(q().m / 1000, 3)} × ${f(q().v, 2)}² = ${f(q().ec, 3)} J.`, `E~k~ = ½ × ${g(q().m / 1000, 3)} × ${g(q().v, 2)}² = ${g(q().ec, 3)} J.`], ['Prends la masse en kilogrammes, et n’oublie ni le carré ni le demi.', 'Take the mass in kilograms, and do not forget the square or the half.'], () => { etape = 0; appris = true; q().fait = true; S.lu = true; S.bouton_lacher.disabled = false; demander(-1); table(); dire(S); S.peindre(); }),
      C5.repond(zone, ['De quelle hauteur faut-il lâcher la masse pour qu’elle passe en bas à 2,20 m/s?', 'From what height must the mass be released to pass the bottom at 2.20 m/s?'], ['cm', 'cm'], () => 24.7, .025, () => ['Δh = v² ÷ (2g) = 2,20² ÷ 19,6 = 0,247 m, soit 24,7 cm. Vérifie avec le pendule.', 'Δh = v² ÷ (2g) = 2.20² ÷ 19.6 = 0.247 m, or 24.7 cm. Check it with the pendulum.'], ['L’énergie cinétique en bas vient de la hauteur : mgΔh = ½mv². La masse s’annule.', 'The kinetic energy at the bottom comes from the height: mgΔh = ½mv². The mass cancels.'], () => { defi = true; S.lu = false; dire(S); })
    ];
    demander(-1); table();
  },

  /* Galileo's peg, at any height. The energy bar has the same vertical scale as the picture: the top of the green part is the height of the mass */
  clou(root) {
    const f = C5.fr, g = C5.en, K = S => C5.trajet(1, S.r / 100, S.h / 100), eg = y => 1.96 * y, ec = q => .1 * (q.vx * q.vx + q.vy * q.vy), zone = el('div'), gagne = new Set; let R;
    const dire = S => {
      const k = K(S), m = Math.round(k.haut * 100), e = ec(k.lit(k.sommet)); if (S.t <= 0) return S.dit(`Le clou est à ${S.r} cm au-dessus du point le plus bas. Jusqu’où la masse va-t-elle remonter?`, `The peg is ${S.r} cm above the lowest point. How far up will the mass climb?`);
      if (S.marche) return S.dit('Au ralenti, deux fois plus lent. En descendant, le vert devient bleu. Au sommet, regarde s’il reste du bleu.', 'In slow motion, two times slower. On the way down, green turns into blue. At the top, look whether any blue is left.');
      if (k.genre === 'meme') return S.dit(`Elle est remontée à ${m} cm, comme au départ. Au sommet, elle s’est arrêtée : toute son énergie était redevenue gravitationnelle.`, `It climbed back to ${m} cm, as at the start. At the top, it stopped: all its energy was gravitational again.`);
      if (k.genre === 'mou' && m === S.h) return S.dit(`Le fil s’est à peine détendu : la masse est remontée à ${m} cm, comme au départ.`, `The string hardly went slack: the mass climbed back to ${m} cm, as at the start.`);
      if (k.genre === 'mou') { const c = k.lit(k.fin).th * .2 > .012; return S.dit(`Le fil s’est détendu : la masse n’a atteint que ${m} cm, et il lui restait ${f(e, 2)} J d’énergie cinétique. ${c ? 'La secousse du fil a ensuite produit de l’énergie thermique. ' : ''}Pour un tour complet, descends le clou${S.h < 20 ? ' et pars de plus haut' : ''}.`, `The string went slack: the mass only reached ${m} cm, and it still had ${g(e, 2)} J of kinetic energy. ${c ? 'The jerk of the string then produced thermal energy. ' : ''}For a full turn, lower the peg${S.h < 20 ? ' and start from higher up' : ''}.`); }
      const a = `Tour complet! En haut du petit cercle, à ${m} cm, il reste ${f(e, 2)} J d’énergie cinétique. `, b = `A full turn! At the top of the small circle, ${m} cm up, ${g(e, 2)} J of kinetic energy is left. `; if (S.r < Math.floor(.4 * S.h + .001)) return S.dit(a + 'Peux-tu monter encore le clou?', b + 'Can you raise the peg even more?');
      if (gagne.size > 1) return S.dit(a + 'Voici la règle : le clou peut monter jusqu’à 40 % de la hauteur de départ.', b + 'Here is the rule: the peg can go up to 40% of the starting height.'); S.dit(a + 'Un centimètre plus haut, et le fil se détend. Trouve la limite pour une autre hauteur de départ, puis cherche une règle.', b + 'One centimetre higher, and the string goes slack. Find the limit for another starting height, then look for a rule.');
    };
    const S = Dc.sim(root, {
      cadre: [18, 9], tel: [10.8, 8.3], nom: ['Un pendule dont le fil s’accroche à un clou, avec une barre d’énergie à la même échelle que les hauteurs', 'A pendulum whose string catches on a peg, with an energy bar on the same scale as the heights'],
      curseurs: { h: { nom: ['Hauteur de départ', 'Starting height'], min: 10, max: 60, pas: 5, val: 30, u: 'cm' }, r: { nom: ['Hauteur du clou', 'Height of the peg'], min: 8, max: 90, pas: 1, val: 50, u: 'cm' } },
      boutons: { lacher: [['Lâcher', 'Let go'], S => { S.zero(true); dire(S); }], remettre: [['Remettre en place', 'Put back'], S => { S.zero(); dire(S); }] },
      change: (S, k) => { if (k === 'h') R.vide(); S.zero(); dire(S); }, debut: dire, langue: dire,
      tic: S => { const k = K(S); if (S.t * .5 >= k.fin) { S.t = k.fin * 2; S.marche = false; if (k.genre === 'tour' && S.r >= Math.floor(.4 * S.h + .001)) gagne.add(S.h); } dire(S); },
      dessin(d, S) {
        const v = d.v, k = K(S), u = S.t * .5, q = k.lit(u), z = v ? 3.75 : 5.2, X = v ? -1.5 : -.9, Y = v ? 2.35 : 3.3, yl = Y - z, ba = yl - (v ? .80 : .95), x0 = v ? 0 : -2.8, y0 = v ? .8 : 0, wm = v ? .46 : .56, hm = wm * 1.62, hd = yl + S.h / 100 * z, clou = [X, yl + S.r / 100 * z], M = [X + q.x * z, yl + q.y * z], xb = v ? 4.45 : 4.6, wb = v ? 1.0 : 1.3, H = S.h / 100 * z;
        Dc.vue(x0, y0, v ? 10.6 : 12.2, v ? 6.2 : 8.8, 1, () => {
          C5.labo(ba, 1); C5.portique(X, Y, v ? 3.65 : 5.05, ba); C5.toise(v ? 2.55 : 4.5, yl, z, 90, ba, 1, { w: v ? .86 : 1.0, size: v ? .36 : .42, pas: v ? 20 : 10 }); D.ligne(C5.arc(X, Y, z, -Math.acos(1 - S.h / 100), 0), '#8a94ac', .05, .9, { tirets: 1 });
          const T = []; for (let i = 0; i < u; i += .012) { const p = k.lit(i); T.push([X + p.x * z, yl + p.y * z]); } if (T.length > 1) D.ligne([...T, M], '#e07a1f', .07, .8);
          D.ball_(clou, v ? .15 : .19, '#59607a', 1); D.ball_([clou[0] - .04, clou[1] + .04], v ? .08 : .10, '#c3cad7', 1); C5.pendule(X, Y, z, 0, { en: M, par: q.coude ? clou : null, lache: q.mou ? S.r / 100 * z : 0, w: wm, h: hm });
          const o = S.t > 0 ? cl(u / .12) : 0; if (o < 1) C5.main(M[0] - wm * .45 - .4 * o, M[1] - .03, v ? 3.5 : 4.8, { al: 1 - o, ouvre: o, rot: .12, l: 2 });
        });
        /* the height of the start goes on to the bar, whose top is the total energy. Then the highest point that was reached */
        D.ligne([[x0 + X - z * Math.sin(Math.acos(1 - S.h / 100)), y0 + hd], [xb + wb / 2 + .3, y0 + hd]], Dc.C.d, .06, 1, { tirets: 1 }); const A = eg(q.y), B = ec(q), C = eg(S.h / 100) - A - B, m = (x, n) => x / eg(S.h / 100) * H > .6 ? n : ''; Dc.barres(xb, y0 + yl, wb, H, [[A, Dc.C.Eg, m(A, 'E~g~')], [B, Dc.C.Ec, m(B, Dc.tr('E~c~', 'E~k~'))], [C > .012 ? C : 0, Dc.C.Eth, m(C, 'E~th~')]], eg(S.h / 100), 1, { size: v ? .42 : .50 });
        if (u > k.sommet) { const p = k.lit(k.sommet), a = [x0 + X + p.x * z, y0 + yl + p.y * z]; D.ring(...a, .16, 1, '#b0560a', .06); Dc.lab(Dc.nb(k.haut * 100) + ' cm', cl(a[0] + (v ? 1.15 : 1.4), -9, x0 + (v ? 1.6 : 3.4)), a[1] + (v ? .7 : .85), 1, Dc.P.or, .46); }
        const n = (s, x, i, c) => D.big(s + ' = ' + Dc.nb(Math.abs(x) < .0005 ? 0 : x, 2) + ' J', v ? (i - 1) * 3.55 : 5.6, v ? -3.1 : y0 + yl + .35 + i * .85, v ? .46 : .50, 1, { c, w: 750, al: v ? 'center' : 'left', note: false }); n('E~g~', A, 0, Dc.C.Eg); n(Dc.tr('E~c~', 'E~k~'), B, 1, Dc.C.Ec); if (C > .012) n('E~th~', C, 2, Dc.C.Eth);
      }
    });
    root.append(zone); R = Dc.reponse(zone, ['Vitesse au point le plus bas :', 'Speed at the lowest point:'], ['m/s', 'm/s'], () => Math.sqrt(.196 * S.h), .03, () => { const a = S.h / 100, b = Math.sqrt(.196 * S.h); return [`v = √(2 × 9,8 × ${f(a, 2)}) = ${f(b, 2)} m/s. La place du clou n’y change rien.`, `v = √(2 × 9.8 × ${g(a, 2)}) = ${g(b, 2)} m/s. The place of the peg changes nothing.`]; }, ['En bas, toute l’énergie de la hauteur est devenue cinétique : v = √(2gΔh).', 'At the bottom, all the energy of the height has become kinetic: v = √(2gΔh).']);
  }
};
