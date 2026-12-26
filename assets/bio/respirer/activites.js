/* A breath-hold, second by second: which comes first, the urge to breathe or the lack of oxygen? */
const ACTIVITES = {
  apnee: r => {
    const FAIT = [['tu restes immobile', 'you stay still'], ['tu marches', 'you walk'], ['tu nages sous l’eau', 'you swim underwater']];
    const ENTR = [['débutant', 'beginner'], ['habitué', 'used to it'], ['plongeur entraîné', 'trained diver']];
    const METAB = [1, 1.8, 2.6], SEUIL = [48, 55, 65], OFAC = [1, .9, .8], NOIR = 28;
    const depart = V => ({ t: 0, co: 40 - 1.6 * V.h, ox: 100 + .8 * V.h, fin: 0, h: [[0, 100 + .8 * V.h, 40 - 1.6 * V.h]], lu: `${V.h}|${V.e}|${V.s}` });
    const duree = q => { const m = Math.floor(q / 60), s = Math.round(q % 60); return m ? m + ' min ' + (s < 10 ? '0' : '') + s + ' s' : Math.round(q) + ' s'; };
    return H.simu(r, {
      nom: ['Simulation : retiens ton souffle', 'Simulation: hold your breath'], taille: [22, 8.8], tel: [11.4, 15.6], avance: 1, etat: { t: 0, co: 40, ox: 100, fin: 0, h: [[0, 100, 40]], lu: '0|0|0' },
      reglages: [
        { id: 'h', nom: ['Grandes respirations avant', 'Big breaths beforehand'], min: 0, max: 12, pas: 2, v: 0, lu: w => [w === 0 ? 'aucune' : w + (w > 1 ? ' respirations' : ' respiration'), w === 0 ? 'none' : w + (w > 1 ? ' breaths' : ' breath')] },
        { id: 'e', nom: ['Pendant que tu retiens', 'While you hold'], min: 0, max: 2, pas: 1, v: 0, lu: w => FAIT[w] },
        { id: 's', nom: ['Ton entraînement', 'How trained you are'], min: 0, max: 2, pas: 1, v: 0, lu: w => ENTR[w] } ],
      boutons: [ { id: 'z', nom: ['Recommencer', 'Start again'], fait: (E, V) => { Object.assign(E, depart(V)); } } ],
      pas(dt, V, E) {
        const lu = `${V.h}|${V.e}|${V.s}`;
        if (lu !== E.lu) { Object.assign(E, depart(V)); return; }
        if (E.fin) return;
        const d = dt * 3, m = METAB[V.e];
        E.co += d * .30 * Math.pow(m, .6) * 50 / (E.co + 25);
        E.ox -= d * .62 * m * OFAC[V.s];
        E.t += d;
        if (E.ox <= NOIR) E.fin = 2; else if (E.co >= SEUIL[V.s]) E.fin = 1;
        const h = E.h; if (E.t - h[h.length - 1][0] > 1) { h.push([E.t, E.ox, E.co]); if (h.length > 400) h.splice(0, 1); }
      },
      dessin(t, V, E) {
        const v = D.v, en = LG === 'en', noir = E.fin === 2, seuil = SEUIL[V.s];
        /* the water, and the person under it */
        const wy = v ? 7.0 : 3.7;
        for (let i = 0; i < 3; i++) { const Q = []; for (let j = 0; j <= 26; j++) { const u = j / 26; Q.push([(v ? -5.7 : -11) + u * (v ? 11.4 : 22), wy - i * .28 + Math.sin(u * 9 + t * 1.2 + i) * .11]); } D.ligne(Q, '#8fc6ef', .085, .85 - i * .22); }
        H.mod('corps', v ? -2.6 : -7.4, v ? 5.9 : 2.5, v ? .26 : .32, noir ? .55 : 1, noir ? -1.05 : -1.4);
        if (!E.fin) for (let i = 0; i < 3; i++) { const u = ((t * .3 + i / 3) % 1); H.disque((v ? -1.6 : -5.6) + i * .1, (v ? 5.2 : 1.9) + u * (v ? 1.5 : 1.5), (.12 - .04 * u) * (v ? .8 : 1), '#bfe0f7', Math.min(1, u * 5, (1 - u) * 4)); }
        if (E.fin) D.pill(E.fin === 2 ? (en ? 'blackout' : 'perte de connaissance') : (en ? 'you breathe!' : 'tu respires!'), v ? 1.8 : -2.4, v ? 5.9 : 2.5, { size: v ? .3 : .4, bg: noir ? '#ffd0ca' : '#d5f2e1', fg: noir ? '#96170f' : '#0a5a33', w: 750 });
        /* the two curves */
        const xm = Math.max(60, Math.ceil(E.t / 30) * 30 + 15), pas = xm <= 90 ? 30 : xm <= 180 ? 60 : 120, XS = [];
        for (let q = pas; q <= xm; q += pas) XS.push(q);
        const G = D.graphe({ x: v ? 0 : -5.0, y: v ? 2.6 : -.6, w: v ? 9.6 : 10.0, h: v ? 4.4 : 5.4, xmin: 0, xmax: xm, ymin: 0, ymax: 120, xs: XS, ys: [30, 60, 90, 120], size: v ? .3 : .34,
          xt: en ? 'seconds held' : 'secondes retenues', yt: v ? '' : 'mm Hg' });
        G.axes(1);
        D.ligne([G.P(0, seuil), G.P(xm, seuil)], '#2c7fd8', .05, .8, { tirets: [.22, .18] });
        D.ligne([G.P(0, NOIR), G.P(xm, NOIR)], '#d8472e', .05, .8, { tirets: [.22, .18] });
        G.trace(E.h.map(([a, b]) => [a, b]), '#d8472e', xm, 1, { w: .13 });
        G.trace(E.h.map(([a, , c]) => [a, c]), '#2c7fd8', xm, 1, { w: .13 });
        D.big(en ? 'urge to breathe' : 'envie de respirer', ...G.P(xm * .25, seuil + 7), v ? .26 : .3, .9, { c: '#2c7fd8', w: 650, note: false });
        D.big(en ? 'blackout' : 'perte de connaissance', ...G.P(xm * .5, NOIR - 9), v ? .26 : .3, .9, { c: '#d8472e', w: 650, note: false });
        /* the numbers */
        const cx = v ? 0 : 5.6, s2 = v ? .3 : .38;
        D.pill((en ? 'held: ' : 'tu tiens depuis ') + duree(E.t), cx, v ? -1.6 : 2.0, { size: s2, bg: '#e7ebf4', fg: '#3a4664' });
        D.pill('CO₂ : ' + Math.round(E.co) + (en ? ' · urge at ' : ' · alarme à ') + seuil, cx, v ? -2.9 : .6, { size: s2, bg: '#d6e4ff', fg: '#1b3f8f' });
        D.pill((en ? 'oxygen: ' : 'oxygène : ') + Math.round(Math.max(0, E.ox)) + (en ? ' · blackout at ' : ' · syncope à ') + NOIR, cx, v ? -4.2 : -.8, { size: s2, bg: E.ox < 45 ? '#ffd0ca' : '#d5f2e1', fg: E.ox < 45 ? '#96170f' : '#0a5a33' });
        const mot = E.fin === 2 ? ['tu t’éteins avant d’avoir eu envie de respirer', 'you switch off before ever wanting to breathe']
          : E.fin === 1 ? (E.ox < 45 ? ['tu respires, mais ton oxygène était bas', 'you breathe, but your oxygen was low'] : ['tu respires : l’alarme a fait son travail', 'you breathe: the alarm did its job'])
          : ['le CO₂ monte, l’oxygène descend…', 'CO₂ is rising, oxygen is falling…'];
        D.pill(en ? mot[1] : mot[0], cx, v ? -5.5 : -2.4, { size: s2, bg: E.fin === 2 ? '#ffd0ca' : E.fin ? '#d5f2e1' : '#e7ddff', fg: E.fin === 2 ? '#96170f' : E.fin ? '#0a5a33' : '#4b2a9e' });
      },
      dit: (V, E) => E.fin === 2 ? ['L’oxygène est passé sous le seuil avant que le CO₂ ait pu déclencher l’alarme : c’est exactement la syncope hypoxique.', 'Oxygen crossed the line before CO₂ could set off the alarm: that is exactly hypoxic blackout.']
        : V.h >= 8 ? ['Ces grandes respirations n’ajoutent presque pas d’oxygène : elles effacent le CO₂, donc l’alarme.', 'Those big breaths add almost no oxygen: they wipe out the CO₂, and with it the alarm.']
        : V.e === 2 ? ['Sous l’eau, les muscles brûlent l’oxygène bien plus vite, et le temps avant la syncope fond.', 'Underwater, the muscles burn oxygen much faster, and the time before blackout melts away.']
        : V.s === 2 ? ['Un plongeur entraîné supporte plus de CO₂ : son alarme arrive si tard qu’elle peut arriver trop tard.', 'A trained diver tolerates more CO₂: their alarm comes so late that it can come too late.']
        : V.h > 0 ? ['Chaque grande respiration enlève environ 1,6 mm Hg de CO₂ au départ : l’alarme part plus tard.', 'Each big breath removes about 1.6 mm Hg of CO₂ at the start: the alarm goes off later.']
        : ['Sans rien faire de spécial, l’envie de respirer arrive bien avant que l’oxygène devienne dangereux.', 'With nothing special done, the urge to breathe comes well before oxygen gets dangerous.']
    });
  }
};
