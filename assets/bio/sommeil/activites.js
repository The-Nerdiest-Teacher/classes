/* seven nights in a row. One second here = one night. Hours count from midnight of the first day: 22 = 22 h, 31 = 7 h the next morning */
const ACTIVITES = {
  nuit: r => {
    const ECR = [['aucun', 'none'], ['une heure', 'one hour'], ['trois heures', 'three hours']];
    const LUM = [['rideaux fermés', 'curtains shut'], ['par la fenêtre', 'through the window'], ['dehors', 'outside']];
    const zero = () => ({ phi: 21.6, dette: 4, jour: 0, r: 0, hist: [], nuit: { on: 23.2, re: 30.5, dur: 7.3 }, forme: .5 });
    const une = (E, bed, lever, ecr, lum) => {
      const cible = 21.4 + .7 * ecr - .55 * lum + .35 * (lever - 30.5);
      E.phi = cl(E.phi + (cible - E.phi) * .45, 20, 26);
      const on = Math.max(bed, E.phi + 1.6), dur = Math.max(0, lever - on);
      E.nuit = { on, re: lever, dur };
      E.dette = cl(E.dette + (9 - dur) - .25 * E.dette, 0, 24);
      E.forme = cl(1 - E.dette / 12 - Math.max(0, 9 - dur) / 8, 0, 1);
      E.jour++; E.hist.push([E.jour, dur]); if (E.hist.length > 14) E.hist.shift();
    };
    return H.simu(r, {
      nom: ['Simulation : sept nuits de suite', 'Simulation: seven nights in a row'], taille: [22, 8.8], tel: [11.4, 15.6], avance: 3, etat: zero(),
      reglages: [
        { id: 'c', nom: ['L’heure du coucher', 'Bedtime'], min: 21, max: 26, pas: .5, v: 23, lu: w => { const s = SOheure(w); return [s, s]; } },
        { id: 'l', nom: ['L’heure du réveil', 'Wake-up time'], min: 29, max: 34, pas: .5, v: 30.5, lu: w => { const s = SOheure(w); return [s, s]; } },
        { id: 'e', nom: ['Les écrans du soir', 'Screens in the evening'], min: 0, max: 2, pas: 1, v: 1, lu: w => ECR[w] },
        { id: 'm', nom: ['La lumière du matin', 'Light in the morning'], min: 0, max: 2, pas: 1, v: 1, lu: w => LUM[w] } ],
      boutons: [
        { id: 'r', nom: ['Une nuit de rattrapage', 'One catch-up night'], fait: E => { E.dette = cl(E.dette - 6, 0, 24); E.nuit = { on: E.nuit.on, re: E.nuit.on + 11, dur: 11 }; E.hist.push([++E.jour, 11]); if (E.hist.length > 14) E.hist.shift(); } },
        { id: 'z', nom: ['Recommencer', 'Start again'], fait: E => { Object.assign(E, zero()); } } ],
      pas(dt, V, E) { E.r += dt; let g = 0; while (E.r >= 1 && g++ < 20) { E.r -= 1; une(E, V.c, V.l, V.e, V.m); } },
      dessin(t, V, E) {
        const v = D.v, X0 = v ? -5.2 : -10.2, X1 = v ? 5.2 : 10.2, h0 = 18, h1 = 36;
        const P = h => X0 + (cl(h, h0, h1) - h0) / (h1 - h0) * (X1 - X0);
        const yl = v ? 4.2 : 2.6, hh = v ? .9 : 1.0, s1 = v ? .28 : .34;
        /* the night, hour by hour */
        H.carte((X0 + X1) / 2, yl, X1 - X0, hh, 1, '#e7ebf4', .18, 0);
        const m0 = E.phi, m1 = Math.min(V.l, E.phi + 9);
        H.carte((P(m0) + P(m1)) / 2, yl + hh * .62, Math.max(.06, P(m1) - P(m0)), .3, .75, '#b79bf0', .14, 0);
        D.pill(LG === 'en' ? 'melatonin' : 'mélatonine', P(m0) + 1.1, yl + hh * .62 + (v ? .62 : .72), { size: s1, bg: '#e7ddff', fg: '#4b2a9e' });
        H.carte((P(V.c) + P(V.l)) / 2, yl, Math.max(.06, P(V.l) - P(V.c)), hh * .74, .95, '#c8d2e6', .14, 0);
        H.carte((P(E.nuit.on) + P(E.nuit.re)) / 2, yl, Math.max(.06, P(E.nuit.re) - P(E.nuit.on)), hh * .5, 1, E.nuit.dur < 8 ? '#e9896f' : '#5bb98a', .12, 0);
        D.ligne([[P(E.phi + 1.6), yl + hh * .55], [P(E.phi + 1.6), yl - hh * .55]], '#5b2bbd', .07, .9, { tirets: [.16, .14] });
        D.ligne([[P(V.l), yl + hh * .62], [P(V.l), yl - hh * .62]], '#c2410c', .09, 1);
        D.pill(LG === 'en' ? 'alarm' : 'réveil', P(V.l), yl + hh * .62 + (v ? .62 : .72), { size: s1, bg: '#ffd0ca', fg: '#96170f' });
        (v ? [18, 24, 30, 36] : [18, 21, 24, 27, 30, 33, 36]).forEach(h => D.big(SOcourt(h), P(h), yl - hh * .62 - (v ? .38 : .46), v ? .28 : .32, 1, { c: '#6b7490', w: 600, note: false }));
        /* what it costs you */
        const cx = v ? 0 : -7.0, s2 = v ? .3 : .38;
        D.pill((LG === 'en' ? 'night ' : 'nuit ') + E.jour, cx, v ? 2.6 : .8, { size: s2, bg: '#ffffff', fg: '#4b5570' });
        D.pill((LG === 'en' ? 'slept ' : 'tu dors ') + SOduree(E.nuit.dur), cx, v ? 1.6 : -.4, { size: s2, bg: E.nuit.dur < 8 ? '#ffd0ca' : '#d5f2e1', fg: E.nuit.dur < 8 ? '#96170f' : '#0a5a33' });
        D.pill((LG === 'en' ? 'debt ' : 'dette ') + SOduree(E.dette), cx, v ? .6 : -1.6, { size: s2, bg: E.dette > 4 ? '#ffd0ca' : '#e7ebf4', fg: E.dette > 4 ? '#96170f' : '#3a4664' });
        const mot = E.forme > .55 ? ['en forme à 8 h 30', 'sharp at 8:30'] : E.forme > .22 ? ['ça passe, sans plus', 'getting by, barely'] : ['tu dors en classe', 'asleep in class'];
        D.pill(LG === 'en' ? mot[1] : mot[0], cx, v ? -.4 : -2.8, { size: s2, bg: E.forme > .55 ? '#d5f2e1' : E.forme > .22 ? '#ffe7bf' : '#ffd0ca', fg: E.forme > .55 ? '#0a5a33' : E.forme > .22 ? '#7a4500' : '#96170f' });
        if (!v) SOlit(-9.9, -.6, .55, 1, t);
        /* the nights, one bar each */
        const d0 = Math.max(1, E.jour - 13), d1 = d0 + 13;
        const G = D.graphe({ x: v ? .2 : 4.4, y: v ? -4.0 : -1.6, w: v ? 9.4 : 10.4, h: v ? 4.8 : 4.4, xmin: d0 - .5, xmax: d1 + .5, ymin: 0, ymax: 12, xs: [], ys: [8, 10], size: v ? .3 : .36, xt: LG === 'en' ? 'the nights' : 'les nuits', yt: v ? '' : (LG === 'en' ? 'hours of sleep' : 'heures de sommeil') });
        G.axes(1);
        G.trace([[d0 - .5, 8], [d1 + .5, 8]], '#157a45', d1 + .5, .6, { tirets: [.2, .16] });
        G.trace([[d0 - .5, 10], [d1 + .5, 10]], '#157a45', d1 + .5, .6, { tirets: [.2, .16] });
        E.hist.forEach(([j, h]) => { const [bx, by] = G.P(j, 0), [, ty] = G.P(j, Math.min(h, 12)); H.carte(bx, (by + ty) / 2, v ? .5 : .52, Math.max(.05, ty - by), 1, h < 8 ? '#f6b6ab' : '#b9e3c9', .12, 0); });
      },
      dit: (V, E) => E.nuit.dur < 6 ? ['Moins de six heures : la dette grimpe vite et la journée de demain va coûter cher.', 'Under six hours: the debt climbs fast and tomorrow is going to cost you.']
        : E.nuit.on > V.c + .3 ? ['Tu es au lit, mais la porte de la nuit n’est pas ouverte : tu fixes le plafond.', 'You are in bed, but the door of the night is not open: you are staring at the ceiling.']
        : E.phi > 22.6 ? ['Ton horloge a reculé : la mélatonine monte tard et le réveil, lui, ne bouge pas.', 'Your clock has moved back: melatonin rises late and the alarm does not move.']
        : E.phi < 21.0 ? ['La lumière du matin a ramené ton horloge en avant. Tu as sommeil plus tôt, sans effort.', 'Morning light has pulled your clock forward. You get sleepy earlier, with no effort.']
        : E.dette > 5 ? ['La dette dépasse cinq heures. Une seule grasse matinée ne la remboursera pas.', 'The debt is over five hours. One lie-in will not pay it back.']
        : E.dette < 2 ? ['Coucher, horloge et réveil sont d’accord : tes nuits tiennent le rythme.', 'Bedtime, clock and alarm agree: your nights are holding up.']
        : ['Il te manque un peu de sommeil chaque nuit, et ça s’additionne tranquillement.', 'You are a little short every night, and it quietly adds up.']
    });
  }
};
