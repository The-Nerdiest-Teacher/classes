const PTfr = (v, d = 1) => v.toFixed(d).replace('.', ',').replace('-', '−'), PTen = (v, d = 1) => v.toFixed(d).replace('-', '−');

const ACTIVITES = {
  /* the student chooses the velocity of someone in front of the sensor, and the line must follow a model */
  refais(root) {
    const courbe = [[0, 1], [1, 1]]; for (let i = 1; i <= 16; i++) courbe.push([1 + i / 4, 1 + .1875 * i * i / 16]); courbe.push([7, 4], [10, 1]);
    const VAL = [-1.5, -1, -.5, 0, .5, 1, 1.5], FIN = 10, MOD = [
      { P: [[0, 1], [4, 5], [7, 5], [10, 2]], h: ['Départ à 1 m. Éloigne-toi à 1 m/s pendant 4 s, reste immobile pendant 3 s, puis reviens à 1 m/s.', 'Start at 1 m. Move away at 1 m/s for 4 s, stand still for 3 s, then come back at 1 m/s.'],
        s: [[0, 4, 'le modèle monte, sa pente est de +1 m/s', 'the model goes up, its slope is +1 m/s'], [4, 7, 'le modèle est horizontal, donc la vitesse est nulle', 'the model is flat, so the velocity is zero'], [7, 10, 'le modèle descend, sa pente est de −1 m/s', 'the model goes down, its slope is −1 m/s']] },
      { P: [[0, 5], [2, 2], [5, 2], [10, 4.5]], h: ['Départ à 5 m. Reviens vers le capteur à 1,5 m/s pendant 2 s, reste immobile pendant 3 s, puis éloigne-toi à 0,5 m/s.', 'Start at 5 m. Come back toward the sensor at 1.5 m/s for 2 s, stand still for 3 s, then move away at 0.5 m/s.'],
        s: [[0, 2, 'le modèle descend vite, sa pente est de −1,5 m/s', 'the model goes down quickly, its slope is −1.5 m/s'], [2, 5, 'le modèle est horizontal, donc la vitesse est nulle', 'the model is flat, so the velocity is zero'], [5, 10, 'le modèle monte doucement, sa pente est de +0,5 m/s', 'the model goes up gently, its slope is +0.5 m/s']] },
      { P: courbe, h: ['Départ à 1 m. Attends 1 s, puis éloigne-toi de plus en plus vite pendant 4 s. Reste à 4 m pendant 2 s, puis reviens à 1 m/s.', 'Start at 1 m. Wait 1 s, then move away faster and faster for 4 s. Stay at 4 m for 2 s, then come back at 1 m/s.'],
        s: [[0, 5, 'le modèle se courbe, donc la vitesse doit augmenter peu à peu', 'the model bends, so the velocity must increase little by little'], [5, 7, 'le modèle est horizontal, donc la vitesse est nulle', 'the model is flat, so the velocity is zero'], [7, 10, 'le modèle descend, sa pente est de −1 m/s', 'the model goes down, its slope is −1 m/s']] }];
    const dire = S => {
      const M = MOD[S.n]; if (S.fini) {
        const e = S.err.reduce((a, b) => a + b, 0) / FIN, i = S.err.map((x, j) => x / (M.s[j][1] - M.s[j][0])).reduce((m, x, j, A) => x > A[m] ? j : m, 0), [a, b, f, g] = M.s[i], fr = `Écart moyen avec le modèle : ${PTfr(e, 2)} m. `, en = `Average gap with the model: ${PTen(e, 2)} m. `;
        if (e < .25) return S.dit(fr + (S.aide ? 'Tu as marché l’histoire presque parfaitement, sans voir la ligne.' : 'Les deux lignes se suivent presque partout. Essaie maintenant avec l’histoire seulement.'), en + (S.aide ? 'You walked the story almost perfectly, without seeing the line.' : 'The two lines follow each other almost everywhere. Now try with the story only.'));
        return S.dit(fr + (e < .5 ? 'La forme est bonne. ' : '') + `L’écart est le plus grand entre ${a} s et ${b} s : ${f}.`, en + (e < .5 ? 'The shape is right. ' : '') + `The gap is largest between ${a} s and ${b} s: ${g}.`);
      }
      if (S.aide) return S.dit(...M.h); if (S.marche) return S.dit('Le capteur mesure. Change la vitesse au bon moment.', 'The sensor is measuring. Change the velocity at the right moment.');
      S.n === 2 ? S.dit('Une courbe se refait avec plusieurs petites droites : augmente la vitesse par étapes. La marche dure 10 secondes.', 'A curve can be made with several short straight lines: increase the velocity in steps. The walk lasts 10 seconds.') : S.dit('Lis la première pente et choisis cette vitesse, puis fais partir la personne. La marche dure 10 secondes.', 'Read the first slope and choose this velocity, then start the walk. It lasts 10 seconds.');
    };
    const neuf = S => { const d = MOD[S.n].P[0][1]; Object.assign(S, { T: 0, d, s: 0, tr: [[0, d]], err: [0, 0, 0], fini: 0 }); };
    Dc.sim(root, {
      cadre: [18, 8.6], tel: [10.8, 12.4], nom: ['Une personne marche devant un capteur, et sa ligne se dessine sur un graphique position-temps', 'Someone walks in front of a sensor, and their line is drawn on a position–time graph'],
      choix: { n: { nom: ['Ligne', 'Line'], options: [['1', '1'], ['2', '2'], ['3', '3']], val: 0 }, aide: { nom: ['Ce que tu vois', 'What you see'], options: [['le modèle', 'the model'], ['l’histoire', 'the story']], val: 0 }, v: { nom: ['Vitesse de la personne, en m/s', 'Velocity of the person, in m/s'], options: VAL.map(x => [(x > 0 ? '+' : '') + PTfr(x), (x > 0 ? '+' : '') + PTen(x)]), val: 3 } },
      boutons: { part: [['Faire partir', 'Start the walk'], S => { neuf(S); S.zero(true); dire(S); }] }, etat: { T: 0, d: 1, s: 0, tr: [[0, 1]], err: [0, 0, 0], fini: 0 },
      change: (S, n) => { if (n !== 'v') { neuf(S); S.zero(); S.regler_v(3); dire(S); } else if (S.fini) { neuf(S); dire(S); } }, debut: S => { neuf(S); dire(S); }, langue: dire,
      tic: (S, dt) => { const M = MOD[S.n], d = cl(S.d + VAL[S.v] * dt, .2, 6); S.s += Math.abs(d - S.d); S.d = d; S.T = Math.min(FIN, S.T + dt); S.tr.push([S.T, d]); const i = M.s.findIndex(q => S.T <= q[1]); S.err[i < 0 ? 2 : i] += Math.abs(d - PTlin(M.P, S.T)) * dt; if (S.T >= FIN) { S.marche = false; S.fini = 1; S.regler_v(3); dire(S); } },
      dessin(d, S) {
        const v = d.v, C = Dc.C, M = MOD[S.n], V = VAL[S.v], bouge = S.marche && V && S.d > .2 && S.d < 6;
        Dc.vue(v ? 0 : -4.62, v ? 4.05 : 1.25, v ? 10.6 : 8.4, v ? 4.0 : 5.6, 1, (w, h) => {
          const z = v ? 1.12 : 1.04, x0 = v ? -3.75 : -3.05, y = v ? -.88 : -1.5, X = m => x0 + m * z; PTcorridor(w, h, { z, x0, y, n: 6, ym: y - (v ? .8 : .88) }); if (S.d > .3) Dc.vec(X(0), y - .36, S.d * z, 0, C.d, { w: .15 });
          Dc.perso(X(S.d), y - .1, z, { pose: bouge ? 'marche' : 'debout', p: S.s / 1.4, sens: V < 0 ? -1 : 1, ...PTleo }); if (V) Dc.vec(X(S.d) + (V > 0 ? .1 : -.1), y + 1.72 * z + .36, V * .85, 0, C.v, { w: .17 });
        });
        const yb = v ? 1.42 : -2.4, xb = v ? -2.6 : -6.6; Dc.ecran(Dc.q(S.T, 1, 's'), xb, yb, 1, v ? .56 : .6, { w: 2.3 }); Dc.eq([{ t: 'v⃗ = ', c: C.v, w: 750 }, { b: [{ t: (V > 0 ? '+' : '') + Dc.q(V, 1, 'm/s'), c: C.v, w: 750 }], c: Dc.P.bleu }], v ? 1.9 : -2.85, yb, v ? .56 : .6, 1);
        const G = Dc.graphe({ x: v ? .4 : 4.75, y: v ? -2.42 : .2, w: v ? 8.7 : 7.1, h: v ? 5.1 : 6.2, xmin: 0, xmax: 10.3, ymin: 0, ymax: 6, xs: [0, 2, 4, 6, 8, 10], ys: [0, 1, 2, 3, 4, 5, 6], xt: Dc.tr('temps (s)', 'time (s)'), yt: Dc.tr('position (m)', 'position (m)'), size: .46, xtx: .55, xty: -.98 }); G.axes(1);
        if (!S.aide || S.fini) G.trace(M.P, '#aab2c4', FIN, 1, { w: .3 }); G.trace(S.tr, C.d, FIN, 1, { w: .14 }); D.ball(C.d, ...G.P(S.T, S.d), .19, 1);
      }
    });
  },

  /* the slope between two points of a curve, until the two points meet */
  tangente(root) {
    const f = x => .6 * x * x, INST = [1, 2, 3], t1 = S => INST[S.n];
    const dire = S => {
      const n = S.ok.filter(q => q).length, a = t1(S); if (n === 3) return S.dit('1,2 m/s, puis 2,4 m/s, puis 3,6 m/s : la vitesse augmente de 1,2 m/s à chaque seconde.', '1.2 m/s, then 2.4 m/s, then 3.6 m/s: the velocity increases by 1.2 m/s every second.');
      if (S.ok[S.n]) return S.dit(`C’est trouvé pour ${PTfr(a)} s. Choisis un autre instant.`, `You found it for ${PTen(a)} s. Choose another moment.`);
      if (S.dt < .05) return S.dit('Les deux points sont au même endroit : 0 m ÷ 0 s ne se calcule pas. La droite est maintenant la tangente. Vers quel nombre allait la pente?', 'The two points are in the same place: 0 m ÷ 0 s cannot be calculated. The line is now the tangent. Which number was the slope heading for?');
      if (S.dt < .35) return S.dit('La sécante se confond presque avec la courbe. La pente ne change presque plus : de quel nombre s’approche-t-elle?', 'The secant is almost the same as the curve. The slope hardly changes any more: which number is it getting close to?');
      S.dit('Cette pente est une moyenne entre les deux points. Rapproche le deuxième point pour connaître la vitesse à un seul instant.', 'This slope is an average between the two points. Bring the second point closer to find the velocity at a single moment.');
    };
    const S_ = Dc.sim(root, {
      cadre: [18, 10], tel: [10.8, 13.8], nom: ['Une personne démarre à vélo. Sous la route, un graphique position-temps avec une courbe et une sécante', 'Someone starts off on a bike. Below the road, a position–time graph with a curve and a secant'],
      choix: { n: { nom: ['Instant choisi', 'Chosen moment'], options: [['1,0 s', '1.0 s'], ['2,0 s', '2.0 s'], ['3,0 s', '3.0 s']], val: 1 } }, curseurs: { dt: { nom: ['Écart Δt entre les deux points', 'Gap Δt between the two points'], min: 0, max: 2, pas: .1, val: 2, u: 's', d: 1 } },
      etat: { ok: [0, 0, 0] }, change: (S, n) => { if (n === 'n') { S.regler_dt(2); R.vide(); } dire(S); }, debut: dire, langue: dire,
      dessin(d, S) {
        const v = d.v, C = Dc.C, P = Dc.P, a = t1(S), b = a + S.dt, da = f(a), db = f(b), tan = S.dt < .05, p = tan ? 1.2 * a : (db - da) / S.dt, vert = '#0b6b3a';
        Dc.vue(0, v ? 5.42 : 3.42, v ? 10.6 : 17.8, v ? 2.7 : 2.96, 1, (w, h) => { const z = v ? .56 : 1.0, X = m => (v ? -4.5 : -7.9) + m * z, y = -h / 2 + (v ? 1.0 : 1.05); B2.route(0, v ? .5 : .82, y, 1, { maisons: 1, pas: 6, poteaux: 0 }); if (!tan) Dc.cycliste(X(db), y - .1, z, { qui: 1, c: '#2a63d8', d: db, al: .5 }); Dc.cycliste(X(da), y - .1, z, { qui: 1, c: '#2a63d8', d: da }); if (db - da > .12) Dc.vec(X(da), y - .5, (db - da) * z, 0, C.d, { w: .15 }); });
        const G = Dc.graphe({ x: v ? .4 : -3.0, y: v ? 1.0 : -1.35, w: v ? 8.6 : 10.2, h: v ? 4.7 : 4.6, xmin: 0, xmax: 5.3, ymin: 0, ymax: 16, xs: [0, 1, 2, 3, 4, 5], ys: [0, 5, 10, 15], xt: Dc.tr('temps (s)', 'time (s)'), yt: Dc.tr('position (m)', 'position (m)'), size: .46, xtx: .55, xty: -.98 }); G.axes(1); G.trace(f, PTorange, 5.1, 1, { w: .17 });
        const g = x => da + p * (x - a), x0 = Math.max(0, a - da / p); G.trace(g, C.v, 5.3, 1, { w: .1, de: x0 }); if (S.dt > .25) { const c0 = G.P(a, da), c1 = G.P(b, da), c2 = G.P(b, db); D.ligne([c0, c1], INK, .07, 1, { tirets: 1 }); D.ligne([c1, c2], C.d, .1, 1, { tirets: 1 }); } G.point(a, da, C.v, 1, .21); if (!tan) G.point(b, db, C.v, 1, .21); Dc.lab(tan ? Dc.tr('tangente', 'tangent') : Dc.tr('sécante', 'secant'), G.X(1.05), G.Y(12.6), 1, P.bleu, v ? .5 : .56);
        const E1 = [Dc.tr('pente = ', 'slope = '), { f: [{ t: Dc.q(db - da, S.dt < .35 ? 3 : 2, 'm'), c: vert, w: 700 }, Dc.q(S.dt, 1, 's')] }], E2 = ['= ', { b: [{ t: tan ? '…' : Dc.q(p, 2, 'm/s'), c: C.v, w: 750 }], c: P.bleu }]; if (v) Dc.eq([...E1, ' ', ...E2], 0, -3.2, .58, 1); else { Dc.eq(E1, 5.95, .35, .66, 1); Dc.eq(E2, 5.95, -1.05, .66, 1); }
        INST.forEach((q, i) => { const w = v ? 3.3 : 5.2, x = v ? -3.55 + i * 3.55 : 5.95, y = v ? -5.35 : -2.2 - i * .92, e = i === S.n, t = S.ok[i] ? Dc.q(1.2 * q, 1, 'm/s') : '…'; D.plaque(x, y, w, v ? 1.75 : .8, e ? '#dfe8fb' : '#f1f3f8', 1, .12); if (v) { D.big(Dc.tr('à ', 'at ') + Dc.q(q, 1, 's'), x, y + .4, .48, 1, { w: 650, note: false }); D.big(t, x, y - .38, .54, 1, { w: 750, c: C.v, note: false }); } else { D.big(Dc.tr('à ', 'at ') + Dc.q(q, 1, 's'), x - w / 2 + .3, y, .5, 1, { al: 'left', w: 650, note: false }); D.big(t, x + w / 2 - .3, y, .54, 1, { al: 'right', w: 750, c: C.v, note: false }); } });
      }
    });
    const R = Dc.reponse(root, ['Vitesse à l’instant choisi :', 'Velocity at the chosen moment:'], ['m/s', 'm/s'], () => 1.2 * t1(S_), .02, () => { const a = t1(S_), q = .6 * (2 * a + .1); S_.ok[S_.n] = 1; dire(S_); S_.peindre(); return [`Avec Δt = 0,1 s, la pente est de ${PTfr(q, 2)} m/s. Quand Δt devient de plus en plus petit, elle s’approche de ${PTfr(1.2 * a)} m/s.`, `With Δt = 0.1 s, the slope is ${PTen(q, 2)} m/s. As Δt gets smaller and smaller, it gets closer to ${PTen(1.2 * a)} m/s.`]; }, ['Note la pente pour Δt = 0,3 s, 0,2 s et 0,1 s. Elle baisse chaque fois d’autant : où arrive-t-elle à 0 s?', 'Write down the slope for Δt = 0.3 s, 0.2 s and 0.1 s. It drops by the same amount each time: where does it end up at 0 s?']);
  }
};
