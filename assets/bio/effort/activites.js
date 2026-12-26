/* One effort, minute by minute: the heart, the heat and the fuel */
const ACTIVITES = {
  effort: r => {
    const FRAC = [.08, .35, .65, .85];
    const NOMI = [['au repos', 'at rest'], ['marche rapide', 'brisk walk'], ['course', 'running'], ['course rapide', 'running hard']];
    const NOMC = [['peu entraîné', 'untrained'], ['actif', 'active'], ['athlète d’endurance', 'endurance athlete']];
    const NOMT = [['5 °C', '5 °C'], ['22 °C', '22 °C'], ['32 °C et humide', '32 °C and humid']];
    const NOMB = [['tu ne bois pas', 'you do not drink'], ['tu bois ce que tu perds', 'you drink what you lose']];
    const REPOS = [76, 66, 52], CHAUD = [-.25, 0, .75], MAXHR = 196, STOCK = 400;
    const depart = V => ({ t: 0, fc: REPOS[V.c], tc: 37, gly: STOCK, eau: 0, h: [[0, REPOS[V.c], 37]], lu: `${V.i}|${V.c}|${V.t}|${V.b}` });
    return H.simu(r, {
      nom: ['Simulation : mène ton effort', 'Simulation: run your own effort'], taille: [22, 8.8], tel: [11.4, 15.6], avance: 1,
      etat: { t: 0, fc: 66, tc: 37, gly: 400, eau: 0, h: [[0, 66, 37]], lu: '2|1|1|0' },
      reglages: [
        { id: 'i', nom: ['L’intensité', 'The intensity'], min: 0, max: 3, pas: 1, v: 2, lu: w => NOMI[w] },
        { id: 'c', nom: ['Ta condition', 'Your fitness'], min: 0, max: 2, pas: 1, v: 1, lu: w => NOMC[w] },
        { id: 't', nom: ['Dehors, il fait', 'Outside it is'], min: 0, max: 2, pas: 1, v: 1, lu: w => NOMT[w] },
        { id: 'b', nom: ['L’eau', 'Water'], min: 0, max: 1, pas: 1, v: 0, lu: w => NOMB[w] } ],
      boutons: [ { id: 'z', nom: ['Recommencer', 'Start again'], fait: (E, V) => { Object.assign(E, depart(V)); } } ],
      pas(dt, V, E) {
        const lu = `${V.i}|${V.c}|${V.t}|${V.b}`;
        if (lu !== E.lu) { Object.assign(E, depart(V)); return; }
        if (E.t > 90) return;
        const d = dt * 3.0;                                   /* 3 minutes of effort for one second on the screen */
        E.t += d;
        const f = FRAC[V.i], vide = E.gly <= 0 ? .55 : 1, fr = f * vide;
        /* water lost, in percent of body mass */
        const sueur = (.3 + 1.5 * fr + .35 * CHAUD[V.t]) * (V.b === 1 ? .25 : 1);
        E.eau = cl(E.eau + sueur * d / 60 / 60 * 100, 0, 8);   /* 60 kg: one litre is about 1.7 % */
        /* core temperature moves towards what this effort holds in this weather */
        const cible = 37 + 2.1 * fr + .45 * CHAUD[V.t] * (fr > .1 ? 1 : .2) + .22 * E.eau;
        E.tc = cl(E.tc + (cible - E.tc) * Math.min(1, d / 9), 36.4, 41);
        /* heart rate: the effort, then the drift from heat and from water lost */
        const base = REPOS[V.c] + (MAXHR - REPOS[V.c]) * fr;
        const derive = 4 * Math.max(0, E.eau - .5) + 5 * Math.max(0, E.tc - 38.2);
        E.fc = cl(base + derive * (f > .1 ? 1 : 0), 40, MAXHR);
        /* glycogen: the harder the effort, the faster it goes */
        E.gly = cl(E.gly - (1.0 + 5.5 * f * f) * d, 0, STOCK);
        const h = E.h; if (E.t - h[h.length - 1][0] > .6) { h.push([E.t, E.fc, E.tc]); if (h.length > 300) h.splice(0, 1); }
      },
      dessin(t, V, E) {
        const v = D.v, en = LG === 'en', f = FRAC[V.i];
        /* the runner, the heart and the skin */
        const cx = v ? -3.4 : -9.6, cy = v ? 6.4 : 1.6;
        EFcorps(cx, cy, v ? .22 : .3, 1, { jambes: f, torse: f * .8, peau: cl((E.tc - 37.2) / 1.2) }, t);
        EFcoeur(v ? -.2 : -6.2, v ? 6.6 : 1.8, v ? .5 : .72, 1, cl((E.fc - 60) / 130), t);
        D.big(en ? 'the heart' : 'le cœur', v ? -.2 : -6.2, v ? 5.0 : -.6, v ? .26 : .3, .9, { c: '#6b7490', w: 600, note: false });
        H.mod('poumons', v ? 2.6 : -3.2, v ? 6.4 : 1.6, (v ? .34 : .5) * (1 + .05 * Math.sin(t * (2 + 6 * f))), 1);
        D.big(en ? 'the breath' : 'le souffle', v ? 2.6 : -3.2, v ? 5.0 : -.6, v ? .26 : .3, .9, { c: '#6b7490', w: 600, note: false });
        /* the graph of the pulse */
        const G = D.graphe({ x: v ? 0 : 3.4, y: v ? 1.4 : 1.0, w: v ? 9.6 : 10.4, h: v ? 4.2 : 4.8, xmin: 0, xmax: 90, ymin: 40, ymax: 200,
          xs: [30, 60, 90], ys: [80, 140, 200], size: v ? .3 : .34, xt: en ? 'minutes of effort' : 'minutes d’effort', yt: v ? '' : _('pouls, battements par minute', 'pulse, beats per minute') });
        G.axes(1);
        G.trace(E.h.map(([a, b]) => [a, b]), '#d8472e', 90, 1, { w: .14 });
        D.big(en ? 'your pulse' : 'ton pouls', ...G.P(62, 178), v ? .26 : .32, .95, { c: '#8c2614', w: 700, note: false });
        /* the numbers */
        const s2 = v ? .3 : .36;
        D.pill((en ? 'pulse: ' : 'pouls : ') + Math.round(E.fc), v ? 0 : -6.6, v ? -2.4 : -3.3, { size: s2, bg: '#ffd0ca', fg: '#96170f' });
        D.pill((en ? 'core: ' : 'centrale : ') + E.tc.toFixed(1).replace('.', en ? '.' : ',') + ' °C', v ? 0 : -1.6, v ? -3.4 : -3.3, { size: s2, bg: '#ffe7bf', fg: '#7a4500' });
        D.pill((en ? 'glycogen: ' : 'glycogène : ') + Math.round(E.gly) + ' g', v ? 0 : 3.4, v ? -4.4 : -3.3, { size: s2, bg: '#d6e4ff', fg: '#1b3f8f' });
        D.pill((en ? 'water lost: ' : 'eau perdue : ') + E.eau.toFixed(1).replace('.', en ? '.' : ',') + ' %', v ? 0 : 8.4, v ? -5.4 : -3.3, { size: s2, bg: '#d2f0ee', fg: '#0a5a54' });
        D.pill((en ? 'minute ' : 'minute ') + Math.round(E.t), v ? 0 : 11.0, v ? -6.4 : 3.6, { size: s2, bg: '#e7ebf4', fg: '#3a4664' });
        const mot = E.gly <= 0 ? [en ? 'glycogen is gone: this is the wall' : 'le glycogène est fini : c’est le mur', '#ffd0ca', '#96170f']
          : E.eau > 2 ? [en ? 'over 2 % lost: the pulse drifts up' : 'plus de 2 % perdus : le pouls dérive', '#e7ddff', '#4b2a9e']
          : E.tc > 38.8 ? [en ? 'the skin is taking blood to shed heat' : 'la peau prend du sang pour évacuer la chaleur', '#ffe7bf', '#7a4500']
          : f < .1 ? [en ? 'at rest: the muscles take a fifth of the blood' : 'au repos : les muscles prennent un cinquième du sang', '#e7ebf4', '#3a4664']
          : [en ? 'steady state: delivery matches the demand' : 'régime stable : la livraison suit la demande', '#d5f2e1', '#0a5a33'];
        D.pill(mot[0], v ? 0 : 3.4, v ? -7.4 : -4.1, { size: v ? .28 : .36, bg: mot[1], fg: mot[2], w: 750 });
      },
      dit: (V, E) => E.gly <= 0 ? ['Les réserves de glycogène sont vides : l’allure tombe, même si tu veux continuer. C’est le mur.', 'The glycogen stores are empty: the pace falls, even if you want to keep going. That is the wall.']
        : E.eau > 2 ? ['Tu as perdu plus de 2 % de ta masse en eau : il reste moins de volume sanguin, alors le cœur bat plus vite pour le même effort.', 'You have lost more than 2 % of your mass in water: less blood volume is left, so the heart beats faster for the same effort.']
        : V.t === 2 ? ['Par 32 degrés et humide, la sueur s’évapore mal : la peau réclame du sang et la température centrale monte plus haut.', 'At 32 degrees and humid, sweat evaporates poorly: the skin claims blood and core temperature climbs higher.']
        : V.i === 0 ? ['Au repos, environ un cinquième du débit va aux muscles, et le cœur tourne autour de son rythme de base.', 'At rest, about one fifth of the output goes to the muscles, and the heart runs near its baseline rate.']
        : ['Le pouls monte avec l’intensité, puis dérive lentement avec la chaleur et l’eau perdue.', 'The pulse rises with the intensity, then drifts slowly with the heat and the water lost.']
    });
  }
};
