/* One meal, minute by minute: does the satiety signal arrive before or after the last bite? */
const ACTIVITES = {
  repas: r => {
    const ASSIETTE = [15, 22, 30], VITESSE = [1, 2, 4], SEUIL = [1.15, 1, .97], GHR = [1.28, 1, .95];
    const NOMA = [['petite assiette', 'small plate'], ['assiette normale', 'normal plate'], ['grande assiette', 'large plate']];
    const NOMV = [['tu manges lentement', 'you eat slowly'], ['à ton rythme habituel', 'at your usual pace'], ['tu manges très vite', 'you eat very fast']];
    const NOMS = [['4 heures de sommeil', '4 hours of sleep'], ['7 heures de sommeil', '7 hours of sleep'], ['9 heures de sommeil', '9 hours of sleep']];
    const NOMB = [['de l’eau', 'water'], ['une boisson sucrée', 'a sugary drink']];
    const depart = V => ({ t: 0, pris: 0, S: 0, I: 0, liq: 0, sig: 0, fin: 0, tf: 0, pf: 0, h: [[0, 0, 0]], lu: `${V.a}|${V.v}|${V.s}|${V.b}` });
    return H.simu(r, {
      nom: ['Simulation : un repas, minute par minute', 'Simulation: a meal, minute by minute'], taille: [22, 8.8], tel: [11.4, 15.6], avance: 1,
      etat: { t: 0, pris: 0, S: 0, I: 0, liq: 0, sig: 0, fin: 0, tf: 0, pf: 0, h: [[0, 0, 0]], lu: '1|1|1|0' },
      reglages: [
        { id: 'a', nom: ['Ton assiette', 'Your plate'], min: 0, max: 2, pas: 1, v: 1, lu: w => NOMA[w] },
        { id: 'v', nom: ['Ta vitesse', 'Your speed'], min: 0, max: 2, pas: 1, v: 1, lu: w => NOMV[w] },
        { id: 's', nom: ['Ta nuit', 'Last night'], min: 0, max: 2, pas: 1, v: 1, lu: w => NOMS[w] },
        { id: 'b', nom: ['Ta boisson', 'Your drink'], min: 0, max: 1, pas: 1, v: 0, lu: w => NOMB[w] } ],
      boutons: [ { id: 'z', nom: ['Recommencer', 'Start again'], fait: (E, V) => { Object.assign(E, depart(V)); } } ],
      pas(dt, V, E) {
        const lu = `${V.a}|${V.v}|${V.s}|${V.b}`;
        if (lu !== E.lu) { Object.assign(E, depart(V)); return; }
        if (E.t > 30 || (E.tf && E.t > E.tf + 5)) return;
        const d = dt * 1.6, ASS = ASSIETTE[V.a];
        if (E.fin === 0) { const q = Math.min(VITESSE[V.v] * d, ASS - E.pris); E.pris += q; E.S += q; if (E.pris >= ASS - 1e-9) E.fin = 2; }
        if (V.b === 1 && E.liq < 5) { const q = Math.min(1.8 * d, 5 - E.liq); E.liq += q; E.I += q * .22; }
        const vid = .055 * E.S * d; E.S -= vid; E.I += vid - .011 * E.I * d;
        E.sig = (.009 * E.S + .105 * E.I) / SEUIL[V.s];
        if (E.sig >= 1 && !E.tf) { E.tf = E.t; E.pf = E.pris; if (E.fin === 0) E.fin = 1; }
        E.t += d;
        const h = E.h; if (E.t - h[h.length - 1][0] > .35) { h.push([E.t, 100 * E.sig, 100 * E.pris / ASS]); if (h.length > 300) h.splice(0, 1); }
      },
      dessin(t, V, E) {
        const v = D.v, en = LG === 'en', ASS = ASSIETTE[V.a], ghr = Math.max(.08, GHR[V.s] * (1 - .78 * Math.min(1, E.pris / 12)));
        /* the stomach and the intestine, filling */
        const sx = v ? -2.6 : -8.9, sy = v ? 5.6 : 1.9, ss = v ? .76 : .92;
        FAestomac(sx, sy, ss, Math.min(1, E.S / 16), 1, { etire: Math.min(1, E.S / 14) });
        D.big(en ? 'stomach' : 'estomac', sx, sy - (v ? 1.8 : 2.1), v ? .28 : .3, .9, { c: '#6b7490', w: 600, note: false });
        FAintestin(v ? 1.0 : -6.0, v ? 5.4 : 1.4, v ? .5 : .56, 1, { actif: Math.min(1, E.I / 8), t });
        D.big(en ? 'intestine' : 'intestin', v ? 1.0 : -6.0, v ? 3.7 : -.2, v ? .28 : .3, .9, { c: '#6b7490', w: 600, note: false });
        /* the plate, with what is left on it */
        const px = v ? 3.6 : -8.9, py = v ? 5.4 : -1.9, pr = v ? .9 : .95;
        H.disque(px, py, pr, '#e3e9f6', 1); H.disque(px, py, pr * .78, '#fbfcfe', 1);
        const reste = 1 - E.pris / ASS;
        for (let i = 0; i < Math.round(reste * 9); i++) { const a2 = i * 2.399; D.ball(i % 3 ? '#b4762f' : '#8f5f2a', px + Math.cos(a2) * pr * .4, py + Math.sin(a2) * pr * .4, pr * .17, 1, ''); }
        D.big(en ? 'the plate' : 'l’assiette', px, py - pr - (v ? .45 : .5), v ? .28 : .3, .9, { c: '#6b7490', w: 600, note: false });
        /* the graph */
        const G = D.graphe({ x: v ? 0 : 2.6, y: v ? 1.0 : 1.0, w: v ? 9.6 : 12.4, h: v ? 4.2 : 4.8, xmin: 0, xmax: 30, ymin: 0, ymax: 150,
          xs: [10, 20, 30], ys: [50, 100, 150], size: v ? .3 : .34, xt: en ? 'minutes of the meal' : 'minutes de repas', yt: v ? '' : '%' });
        G.axes(1);
        D.ligne([G.P(0, 100), G.P(30, 100)], '#157a45', .05, .8, { tirets: [.22, .18] });
        G.trace(E.h.map(([a, , c]) => [a, c]), '#e08a2e', 30, 1, { w: .13 });
        G.trace(E.h.map(([a, b]) => [a, b]), '#157a45', 30, 1, { w: .13 });
        D.big(en ? 'the plate' : 'l’assiette', ...G.P(6.4, 128), v ? .26 : .32, .95, { c: '#e08a2e', w: 700, note: false });
        D.big(en ? 'satiety signal' : 'signal de satiété', ...G.P(23.0, 38), v ? .26 : .32, .95, { c: '#157a45', w: 700, note: false });
        /* the numbers */
        const s2 = v ? .3 : .36;
        D.pill((en ? 'bites eaten: ' : 'bouchées prises : ') + Math.round(E.pris) + ' / ' + ASS, v ? 0 : -1.8, v ? -2.5 : -3.3, { size: s2, bg: '#ffe7bf', fg: '#7a4500' });
        D.pill((en ? 'satiety signal: ' : 'signal de satiété : ') + Math.round(100 * E.sig) + ' %', v ? 0 : 4.2, v ? -3.6 : -3.3, { size: s2, bg: '#d5f2e1', fg: '#0a5a33' });
        D.pill((en ? 'ghrelin: ' : 'ghréline : ') + Math.round(100 * ghr) + ' %', v ? 0 : 9.2, v ? -4.7 : -3.3, { size: s2, bg: '#e7ebf4', fg: '#3a4664' });
        const mot = E.tf && E.fin === 2 ? [en ? 'you finished the plate before the signal' : 'tu as fini l’assiette avant le signal', 1]
          : E.tf ? [(en ? 'you stop at ' : 'tu arrêtes à ') + Math.round(E.pf) + (en ? ' bites, ' : ' bouchées, ') + Math.round(ASS - E.pf) + (en ? ' left' : ' restent'), 0]
          : [(en ? 'the signal is still climbing' : 'le signal monte encore'), 0];
        D.pill(mot[0], v ? 0 : 2.6, v ? -5.8 : -4.1, { size: v ? .28 : .36, bg: mot[1] ? '#ffd0ca' : '#e7ddff', fg: mot[1] ? '#96170f' : '#4b2a9e', w: 750 });
      },
      dit: (V, E) => E.fin === 2 && E.tf ? ['Ton assiette était finie avant l’arrivée du signal : ce jour-là, c’est l’assiette qui a décidé de la quantité, pas ton corps.', 'Your plate was empty before the signal arrived: that day the plate decided the amount, not your body.']
        : V.v === 2 ? ['À cette vitesse, les bouchées arrivent bien plus vite que le message de l’intestin.', 'At this speed, the bites arrive far faster than the message from the intestine.']
        : V.v === 0 ? ['En mangeant lentement, le signal arrive pendant le repas : tu t’arrêtes avec de la nourriture dans l’assiette.', 'Eating slowly, the signal arrives during the meal: you stop with food left on the plate.']
        : V.s === 0 ? ['Après une nuit de quatre heures, il faut davantage de nourriture pour atteindre le même signal.', 'After a four-hour night, it takes more food to reach the same signal.']
        : V.b === 1 ? ['La boisson sucrée apporte de l’énergie, mais presque rien au signal : elle ne remplit ni n’étire grand-chose.', 'The sugary drink brings energy but almost nothing to the signal: it neither fills nor stretches much.']
        : ['Le signal monte pendant que tu manges, mais il met quinze à vingt minutes à atteindre le seuil.', 'The signal climbs while you eat, but it takes fifteen to twenty minutes to reach the line.']
    });
  }
};
