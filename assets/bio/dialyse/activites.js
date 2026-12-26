/* One week on dialysis: three sessions, and what climbs in between */
const ACTIVITES = {
  machine: r => {
    const DUR = [2, 3, 4, 5], DEB = [200, 300, 400, 500], BOIT = [.6, 1.0, 1.6];
    const NOMD = [['2 heures', '2 hours'], ['3 heures', '3 hours'], ['4 heures', '4 hours'], ['5 heures', '5 hours']];
    const NOMQ = [['200 mL/min', '200 mL/min'], ['300 mL/min', '300 mL/min'], ['400 mL/min', '400 mL/min'], ['500 mL/min', '500 mL/min']];
    const NOMB = [['peu : 0,6 L par jour', 'little: 0.6 L a day'], ['moyen : 1 L par jour', 'middling: 1 L a day'], ['beaucoup : 1,6 L par jour', 'a lot: 1.6 L a day']];
    const DEBUT = [12, 60, 108];                                   /* the three sessions start on day 0.5, 2.5 and 4.5 */
    const depart = V => ({ t: 0, u: 9, k: 4.2, eau: 0, ret: 0, h: [[0, 9]], lu: `${V.d}|${V.q}|${V.e}` });
    return H.simu(r, {
      nom: ['Simulation : une semaine de dialyse', 'Simulation: a week of dialysis'], taille: [22, 8.8], tel: [11.4, 15.6], avance: 1,
      etat: { t: 0, u: 9, k: 4.2, eau: 0, ret: 0, h: [[0, 9]], lu: '2|2|1' },
      reglages: [
        { id: 'd', nom: ['La durée des séances', 'How long each session'], min: 0, max: 3, pas: 1, v: 2, lu: w => NOMD[w] },
        { id: 'q', nom: ['Le débit de la pompe', 'The pump’s flow'], min: 0, max: 3, pas: 1, v: 2, lu: w => NOMQ[w] },
        { id: 'e', nom: ['Ce qu’on boit entre les séances', 'What is drunk between sessions'], min: 0, max: 2, pas: 1, v: 1, lu: w => NOMB[w] } ],
      boutons: [ { id: 'z', nom: ['Recommencer', 'Start again'], fait: (E, V) => { Object.assign(E, depart(V)); } } ],
      pas(dt, V, E) {
        const lu = `${V.d}|${V.q}|${V.e}`;
        if (lu !== E.lu) { Object.assign(E, depart(V)); return; }
        if (E.t >= 168) return;                                     /* one week, then it stops */
        const pas = dt * 12;                                        /* twelve hours of the week for one second on the screen */
        const duree = DUR[V.d], f = DEB[V.q] / 400;
        for (let n = 0; n < 4; n++) {                               /* small steps, so a session is never jumped over */
          const d = pas / 4, t0 = E.t;
          const i = DEBUT.findIndex(x => t0 >= x && t0 < x + duree);
          if (i >= 0) {
            if (E.ret <= 0) E.ret = E.eau;                          /* the water to take out, decided when the session starts */
            E.u = Math.max(4, E.u * Math.exp(-.28 * f * d));
            E.k = 3.5 + (E.k - 3.5) * Math.exp(-.5 * f * d);
            E.eau = Math.max(0, E.eau - E.ret / duree * d);
          } else {
            E.ret = 0;
            E.u += 7 * d / 24; E.k += .7 * d / 24; E.eau += BOIT[V.e] * d / 24;
          }
          E.t += d;
          const h = E.h; if (E.t / 24 - h[h.length - 1][0] > .012) { h.push([E.t / 24, E.u]); if (h.length > 700) h.splice(0, 1); }
        }
      },
      dessin(t, V, E) {
        const v = D.v, en = LG === 'en', duree = DUR[V.d];
        const dans = DEBUT.some(x => E.t >= x && E.t < x + duree), vit = dans ? E.ret / duree : 0;
        /* the person and the machine */
        const cx = v ? -3.6 : -9.8, cy = v ? 6.0 : 1.4;
        H.mod('corps', cx, cy, v ? .2 : .3, 1);
        DIfiltre(v ? -.4 : -5.4, v ? 6.4 : 1.8, v ? 2.6 : 3.6, v ? 1.4 : 1.9, 1, t, dans ? 1 : 0);
        if (dans) H.tube([[cx + (v ? .5 : .8), cy - (v ? .4 : .6)], [v ? -1.7 : -7.2, v ? 5.7 : 1.0]], v ? .18 : .24, DISANG, 1, { mat: 1 });
        D.big(dans ? (en ? 'session running' : 'séance en cours') : (en ? 'between sessions' : 'entre deux séances'), v ? -1.6 : -7.4, v ? 4.8 : -.6, v ? .28 : .34, .95, { c: dans ? '#1b3f8f' : '#6b7490', w: 700, note: false });
        DIbarre(v ? -1.6 : -7.4, v ? 3.4 : -2.0, v ? 5.4 : 6.0, v ? .56 : .76, 1, cl(E.eau / 5), '#4a90e2', (en ? 'extra water ' : 'eau en trop ') + E.eau.toFixed(1).replace('.', en ? '.' : ',') + ' L');
        if (dans) D.big((en ? 'taking out ' : 'on retire ') + (E.ret / duree).toFixed(1).replace('.', en ? '.' : ',') + (en ? ' L an hour' : ' L par heure'), v ? -1.6 : -7.4, v ? 2.7 : -2.9, v ? .26 : .32, .95, { c: E.ret / duree > 1 ? '#96170f' : '#3a4664', w: 700, note: false });
        /* the week */
        const G = D.graphe({ x: v ? .4 : 4.4, y: v ? 1.6 : .8, w: v ? 8.8 : 10.4, h: v ? 4.2 : 5.0, xmin: 0, xmax: 7, ymin: 0, ymax: 34,
          xs: [1, 3, 5, 7], ys: [10, 20, 30], size: v ? .28 : .34, xt: en ? 'days' : 'jours', yt: v ? '' : _('urée dans le sang, en mmol/L', 'urea in the blood, in mmol/L') });
        G.axes(1);
        DEBUT.forEach(x => D.ligne([G.P(x / 24, 1.1), G.P((x + duree) / 24, 1.1)], DIB, .16, .9));
        G.trace(E.h, '#8a4fe0', 7, 1, { w: .13 });
        D.big(en ? 'normal, under 7' : 'normal, sous 7', ...G.P(4.6, 4.4), v ? .26 : .3, .85, { c: '#0a5a33', w: 700, note: false });
        G.trace([[0, 7], [7, 7]], '#157a45', 7, .5, { w: .06, tirets: 1 });
        /* the numbers */
        const s2 = v ? .3 : .36, vg = (x, n) => x.toFixed(n).replace('.', en ? '.' : ',');
        D.pill((en ? 'urea: ' : 'urée : ') + vg(E.u, 1) + ' mmol/L', v ? 0 : -6.4, v ? -2.2 : -3.3, { size: s2, bg: '#e7ddff', fg: '#4b2a9e' });
        D.pill((en ? 'potassium: ' : 'potassium : ') + vg(E.k, 1), v ? 0 : -.4, v ? -3.2 : -3.3, { size: s2, bg: '#ffd0ca', fg: '#96170f' });
        D.pill((en ? 'day ' : 'jour ') + vg(E.t / 24, 1), v ? 0 : 5.6, v ? -4.2 : -3.3, { size: s2, bg: '#e7ebf4', fg: '#3a4664' });
        const mot = E.k > 6.5 ? [en ? 'potassium over 6.5: the heart is in danger' : 'potassium au-dessus de 6,5 : le cœur est en danger', '#ffd0ca', '#96170f']
          : vit > 1.0 ? [en ? 'over 1 L an hour: pressure drops, cramps' : 'plus de 1 L par heure : la pression chute, crampes', '#ffe7bf', '#7a4500']
          : E.u > 25 ? [en ? 'urea is high: the long gap is the hard one' : 'l’urée est haute : c’est le long intervalle qui pèse', '#e7ddff', '#4b2a9e']
          : dans ? [en ? 'diffusion is doing the work, hour after hour' : 'la diffusion travaille, heure après heure', '#d6e4ff', '#1b3f8f']
          : [en ? 'between sessions, everything climbs again' : 'entre deux séances, tout remonte', '#e7ebf4', '#3a4664'];
        D.pill(mot[0], v ? 0 : 3.4, v ? -6.0 : -4.1, { size: v ? .26 : .36, bg: mot[1], fg: mot[2], w: 750 });
      },
      dit: (V, E) => E.k > 6.5 ? ['Le potassium dépasse 6,5 mmol/L : à ce niveau, le rythme du cœur devient dangereux. Des séances plus longues ou plus fréquentes le feraient redescendre.', 'Potassium is over 6.5 mmol/L: at that level the heart’s rhythm becomes dangerous. Longer or more frequent sessions would bring it down.']
        : V.e === 2 && E.eau > 2.5 ? ['Beaucoup de liquide entre les séances : la machine doit tout retirer dans le même temps, donc plus vite, et la pression artérielle tombe.', 'A lot of fluid between sessions: the machine must take it all out in the same time, so faster, and blood pressure falls.']
        : V.d === 0 ? ['Deux heures ne suffisent pas : l’urée ne redescend pas assez bas, et l’eau part trop vite. La durée compte autant que le débit.', 'Two hours is not enough: urea does not come down far enough, and water leaves too fast. The length matters as much as the flow.']
        : ['Chaque séance fait plonger l’urée, puis elle remonte en ligne droite. Le plus long intervalle, celui de la fin de semaine, donne le plus haut sommet.', 'Each session makes urea dive, then it climbs back in a straight line. The longest gap, the weekend one, gives the highest peak.']
    });
  }
};
