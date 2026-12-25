/* a person who lies down, sits and stands. One second here = one second. V = blood volume (L), Pm = mean pressure, HR = beats a minute, ton = how tight the arterioles are. PRcoeur and PRcarte are in film.js */
const ACTIVITES = {
  debout: r => {
    const POS = [['couchée', 'lying down'], ['assise', 'sitting'], ['debout', 'standing']];
    const zero = () => ({ V: 5.0, HR: 70, ton: .5, Pm: 93, bas: 0, x: 0, hist: [[0, 93]], r: 0, SV: 78.5 });
    const un = (E, pos, bloque, dt) => {
      const flaque = [0, .25, 1][pos] * .70 * (1 - .25 * E.ton);
      const SV = 72 * cl((E.V - 2.6 - flaque) / 2.2, .30, 1.20);
      const Q = E.HR * SV / 1000, R = 16.9 * (.62 + .76 * E.ton); E.SV = SV;
      E.Pm += (Q * R - E.Pm) * cl(dt * 2.2);
      const err = E.Pm - 93;
      const hc = bloque ? 70 : cl(70 - 2.1 * err, 48, 150), tc = bloque ? .5 : cl(.5 - .026 * err, .05, 1);
      E.HR += (hc - E.HR) * cl(dt * 1.5); E.ton += (tc - E.ton) * cl(dt * 1.1);
      E.bas += ((E.Pm < 72 ? 1 : 0) - E.bas) * cl(dt * 2.5);
      E.x += dt; if (E.x - E.hist[E.hist.length - 1][0] >= .4) { E.hist.push([E.x, E.Pm]); if (E.hist.length > 320) E.hist.shift(); }
    };
    return H.simu(r, {
      nom: ['Simulation : couché, assis, debout', 'Simulation: lying, sitting, standing'], taille: [22, 8.8], tel: [11.4, 15.6], avance: 6, etat: zero(),
      reglages: [
        { id: 'p', nom: ['La position', 'The position'], min: 0, max: 2, pas: 1, v: 0, lu: w => POS[w] },
        { id: 'b', nom: ['Le réflexe des barorécepteurs', 'The baroreceptor reflex'], min: 0, max: 1, pas: 1, v: 0, lu: w => w ? ['coupé', 'switched off'] : ['au travail', 'at work'] } ],
      boutons: [
        { id: 'd', nom: ['Perdre 500 mL de sang', 'Lose 500 mL of blood'], fait: E => { E.V = cl(E.V - .5, 3.2, 6); } },
        { id: 'r', nom: ['Boire et récupérer', 'Drink and recover'], fait: E => { E.V = cl(E.V + .5, 3.2, 5.4); } },
        { id: 'z', nom: ['Recommencer', 'Start again'], fait: E => { Object.assign(E, zero()); } } ],
      pas(dt, V, E) { E.r += dt; let g = 0; while (E.r >= .05 && g++ < 200) { E.r -= .05; un(E, V.p, V.b, .05); } },
      dessin(t, V, E) {
        const v = D.v, pp = cl(40 * E.SV / 78.5, 16, 64), sys = E.Pm + pp * 2 / 3, dia = E.Pm - pp / 3, bas = E.bas;
        const bx = (v ? -3.2 : -9.0) + [v ? .2 : .5, v ? .3 : .6, 0][V.p], by = v ? 5.4 : .9, bs = (v ? .34 : .44) * (V.p === 0 ? .75 : 1);
        H.mod('corps', bx, by, bs, 1, [-1.52, -.35, 0][V.p]);
        H.halo(bx, by + 1.6 * bs, 3.4 * bs, '#2b2f45', .45 * bas);
        for (let i = 0; i < 5; i++) { const q = ((t * .5 + i / 5) % 1), f = V.p === 2 ? 1 : V.p === 1 ? .4 : 0; H.disque(bx + (i % 3 - 1) * .7 * bs * 2, by - (1.6 + q * 3.2) * bs, .15, '#c62828', f * .85 * Math.min(1, q * 5, (1 - q) * 4)); }
        D.pill(POS[V.p][LG === 'en' ? 1 : 0], v ? -3.2 : -9.0, v ? 2.6 : -2.4, { size: v ? .32 : .4, bg: '#e7ebf4', fg: '#3a4664' });
        PRcarte(v ? 2.2 : -3.6, v ? 5.2 : 2.9, v ? 4.6 : 4.8, sys, dia, 1);
        H.niveau(v ? 0 : -3.6, v ? 1.2 : .7, v ? 7.4 : 5.0, v ? 1.0 : .9, cl((E.Pm - 50) / 80), 1, { c: E.Pm > 105 ? '#d8472e' : E.Pm < 72 ? '#2c7fd8' : '#157a45', zone: [.25, .75] });
        D.pill(LG === 'en' ? 'mean pressure ' + Math.round(E.Pm) : 'pression moyenne ' + Math.round(E.Pm), v ? 0 : -3.6, v ? -.2 : -.5, { size: v ? .3 : .36, bg: '#ffffff', fg: '#4b5570' });
        PRcoeur(v ? -3.0 : -6.2, v ? -1.6 : -2.4, v ? .34 : .42, 1, cl((E.HR - 60) / 80), t);
        D.pill(Math.round(E.HR) + (LG === 'en' ? ' beats a minute' : ' battements par minute'), v ? 1.0 : -2.2, v ? -1.6 : -2.4, { size: v ? .3 : .36, bg: '#ffd9cf', fg: '#8c2614' });
        D.pill(E.ton > .66 ? (LG === 'en' ? 'vessels tight' : 'vaisseaux serrés') : E.ton < .34 ? (LG === 'en' ? 'vessels relaxed' : 'vaisseaux relâchés') : (LG === 'en' ? 'vessels in between' : 'vaisseaux à moitié'), v ? 1.2 : -2.2, v ? -2.9 : -3.6, { size: v ? .3 : .36, bg: '#d5f2e1', fg: '#0a5a33' });
        D.pill((LG === 'en' ? 'blood: ' : 'sang : ') + E.V.toFixed(1) + ' L', v ? -3.0 : -6.2, v ? -2.9 : -3.6, { size: v ? .3 : .36, bg: '#d6e4ff', fg: '#1b3f8f' });
        const x1 = Math.max(40, Math.ceil((E.x - .01) / 10) * 10), x0 = x1 - 40;
        const G = D.graphe({ x: v ? .4 : 6.4, y: v ? -5.3 : -.3, w: v ? 8.8 : 8.4, h: v ? 2.8 : 5.6, xmin: x0, xmax: x1, ymin: 40, ymax: 140, xs: [x0, x0 + 20, x1], ys: [60, 93, 120], size: v ? .32 : .36, xt: LG === 'en' ? 'seconds' : 'secondes', yt: v ? '' : (LG === 'en' ? 'mean pressure' : 'pression moyenne') });
        G.axes(1); G.trace([[x0, 93], [x1, 93]], '#8a93ab', x1, .5, { tirets: [.22, .18] }); G.trace(E.hist.filter(q => q[0] >= x0), '#8a4fe0', E.x, 1);
      },
      dit: (V, E) => E.Pm < 60 ? ['La pression est trop basse : la personne risque de perdre conscience. Il faut l’allonger et lever ses jambes.', 'The pressure is far too low: the person may pass out. Lay them down and raise their legs.']
        : E.Pm < 72 ? ['Le cerveau reçoit moins de sang : points noirs et étourdissements. C’est l’hypotension orthostatique.', 'The brain is getting less blood: black spots and dizziness. This is orthostatic hypotension.']
        : V.b ? ['Le réflexe est coupé. Le cœur garde le même rythme et les vaisseaux la même largeur, quoi qu’il arrive.', 'The reflex is switched off. The heart keeps the same rhythm and the vessels the same width, whatever happens.']
        : E.V < 4.6 ? ['Il manque du volume. Le cœur bat plus vite et les vaisseaux se serrent pour tenir la pression.', 'Volume is missing. The heart beats faster and the vessels tighten to hold the pressure.']
        : E.HR > 88 ? ['Le sympathique travaille : cœur plus vite, artérioles serrées. La pression remonte.', 'The sympathetic is at work: faster heart, tighter arterioles. The pressure is climbing back.']
        : ['La pression tient près de 93 millimètres de mercure. La boucle corrige sans que tu le sentes.', 'The pressure is holding near 93 millimetres of mercury. The loop corrects without you feeling it.']
    });
  }
};
