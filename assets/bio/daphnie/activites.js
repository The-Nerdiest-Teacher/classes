/* Run the experiment */
const ACTIVITES = {
  labo: r => {
    const NOMP = [['eau de l’étang (témoin)', 'pond water (control)'], ['caféine', 'caffeine'], ['alcool', 'alcohol']];
    const COUL = ['#1b3f8f', '#8a4fe0', '#157a45'];
    const FACT = [1, 1.18, .78];
    const taux = (T, p) => DAtaux(T) * FACT[p];
    const depart = () => ({ t: 0, ph: 0, ph0: 0, w: 0, pts: [] });
    return H.simu(r, {
      nom: ['Simulation : compte les battements et note tes mesures', 'Simulation: count the beats and record your measures'], taille: [22, 8.8], tel: [11.4, 15.6], avance: 2,
      etat: depart(),
      reglages: [
        { id: 't', nom: ['La température de l’eau', 'The temperature of the water'], min: 6, max: 30, pas: 2, v: 20, lu: w => [w + ' °C', w + ' °C'] },
        { id: 'p', nom: ['Ce qu’il y a dans la goutte', 'What is in the drop'], min: 0, max: 2, pas: 1, v: 0, lu: w => NOMP[w] },
        { id: 'n', nom: ['Combien d’animaux mesurés', 'How many animals measured'], min: 1, max: 5, pas: 2, v: 1, lu: w => [w === 1 ? '1 animal' : w + ' animaux', w === 1 ? '1 animal' : w + ' animals'] } ],
      boutons: [
        { id: 'm', nom: ['Noter la mesure', 'Record the measure'], fait: (E, V) => { const q = taux(V.t, V.p); let s = 0; for (let i = 0; i < V.n; i++) s += q * (1 + (Math.random() - .5) * .22); E.pts.push([V.t, s / V.n, V.p]); if (E.pts.length > 40) E.pts.shift(); } },
        { id: 'z', nom: ['Tout effacer', 'Clear everything'], fait: E => { E.pts = []; } } ],
      pas(dt, V, E) {
        E.t += dt; E.ph += dt * taux(V.t, V.p) / 60; E.w += dt;
        if (E.w >= 20) { E.w -= 20; E.ph0 = E.ph; }
      },
      dessin(t, V, E) {
        const v = D.v, en = LG === 'en', q = taux(V.t, V.p), n = Math.floor(E.ph - E.ph0);
        const fx = v ? 0 : -7.2, fy = v ? 5.2 : 1.1, fr = v ? 2.5 : 3.0;
        DAchamp(fx, fy, fr, 1, E.t, { bpm: q, s: fr * .35 });
        const kx = fx, ky = v ? 1.7 : -2.6, kw = v ? 10.0 : 7.8, kh = v ? 2.2 : 2.3;
        H.carte(kx, ky, kw, kh, 1, '#ffffff', .3, 1);
        H.mot((en ? 'beats counted: ' : 'battements comptés : ') + n, kx, ky + (v ? .3 : .35), v ? .3 : .36, { c: '#8c2614', w: 750 });
        D.plaque(kx, ky - (v ? .55 : .6), kw - 1.2, .26, '#e2e7f2', 1, .13);
        D.plaque(kx - (kw - 1.2) / 2 * (1 - E.w / 20), ky - (v ? .55 : .6), (kw - 1.2) * E.w / 20, .26, '#2c7fd8', 1, .13);
        H.mot(Math.floor(E.w) + (en ? ' s of 20' : ' s sur 20'), kx, ky - (v ? 1.0 : 1.05), v ? .24 : .3, { c: '#5a6169', w: 600 });
        const G = D.graphe({ x: v ? .4 : 4.2, y: v ? -2.4 : .5, w: v ? 8.8 : 11.4, h: v ? 5.0 : 5.6, xmin: 5, xmax: 31, ymin: 0, ymax: 600, xs: [10, 20, 30], ys: [0, 200, 400, 600], size: v ? .28 : .32, xt: en ? 'water temperature (°C)' : 'température de l’eau (°C)', yt: en ? 'beats / minute' : 'battements / minute' });
        G.axes(1);
        for (const [a, b, p] of E.pts) G.point(a, b, COUL[p], .85, v ? .13 : .15);
        const m = E.pts.length === 0 ? [en ? 'press “Record the measure” to place a point' : 'appuie sur « Noter la mesure » pour poser un point', '#ffe7bf', '#7a4500']
          : E.pts.length < 3 ? [en ? 'one point is not a result: repeat' : 'un point n’est pas un résultat : répète', '#ffe7bf', '#7a4500']
          : V.n === 1 ? [en ? 'with one animal at a time, the cloud is wide' : 'avec un seul animal à la fois, le nuage est large', '#e7ebf4', '#3a4664']
          : [en ? 'averages of ' + V.n + ' animals: the cloud tightens' : 'des moyennes de ' + V.n + ' animaux : le nuage se resserre', '#d5f2e1', '#0a5a33'];
        D.pill(m[0], v ? 0 : 4.2, v ? -6.6 : -3.9, { size: v ? .26 : .34, bg: m[1], fg: m[2], w: 750 });
      },
      dit: (V, E) => {
        const n = E.pts.length;
        return n === 0 ? ['Le cœur bat sous tes yeux. Compte vingt secondes, puis note la mesure : elle ira sur le graphique.', 'The heart beats before your eyes. Count twenty seconds, then record the measure: it goes onto the graph.']
          : V.p === 1 ? ['La caféine déplace tous les points vers le haut, à toutes les températures. Compare toujours avec le témoin pris à la même température.', 'Caffeine moves every point upwards, at every temperature. Always compare with the control taken at the same temperature.']
          : V.p === 2 ? ['L’alcool ralentit le cœur. À forte dose, il tuerait l’animal : en classe, on reste à une goutte très diluée.', 'Alcohol slows the heart. At a high dose it would kill the animal: in class, stay with one very dilute drop.']
          : V.n > 1 ? ['Chaque point est maintenant la moyenne de plusieurs animaux. Le nuage se resserre, et la montée avec la température devient claire.', 'Each point is now the average of several animals. The cloud tightens, and the rise with temperature becomes clear.']
          : ['Les points s’étalent même à température égale : c’est la variation entre individus. C’est pour ça qu’on répète et qu’on moyenne.', 'The points spread out even at the same temperature: that is the variation between animals. That is why you repeat and average.'];
      }
    });
  }
};
