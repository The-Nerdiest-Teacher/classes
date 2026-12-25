/* the calcium bank. One second here = one day. V = blood calcium (mmol/L), P = PTH (0 to 1), os = what is left of the bone reserve (%) */
const ACTIVITES = {
  os: r => {
    const VIT = [[.30, ['presque pas', 'almost none']], [1, ['ce qu’il faut', 'what you need']], [1.4, ['beaucoup', 'plenty']]];
    const zero = () => ({ Ca: 2.40, P: .30, os: 100, taux: 0, x: 0, hist: [[0, 2.40]], r: 0, sans: 0, trop: 0 });
    const un = (E, diet, vd, dt) => {
      const cible = E.sans ? 0 : E.trop ? 1 : cl(.30 + 2.5 * (2.40 - E.Ca), 0, 1);
      E.P += (cible - E.P) * cl(dt * 4);
      const abs = diet * (.10 + .30 * vd * (.5 + .5 * E.P)), urine = 250 * (1 - .55 * E.P), sort = 900 * E.P - 350;
      E.taux = -sort * 365 / 10000;
      E.os = cl(E.os - sort * dt / 10000, 0, 160);
      E.Ca = cl(E.Ca + (abs - urine + sort) * dt / 560, 1.20, 3.60);
      E.x += dt; if (E.x - E.hist[E.hist.length - 1][0] >= .4) { E.hist.push([E.x, E.Ca]); if (E.hist.length > 320) E.hist.shift(); }
    };
    return H.simu(r, {
      nom: ['Simulation : la banque de calcium', 'Simulation: the calcium bank'], taille: [22, 8.8], tel: [11.4, 15.6], avance: 10, etat: zero(),
      reglages: [
        { id: 'd', nom: ['Le calcium de ton assiette', 'The calcium on your plate'], min: 0, max: 2000, pas: 100, v: 800, lu: w => [w + ' mg par jour', w + ' mg a day'] },
        { id: 'v', nom: ['La vitamine D', 'Vitamin D'], min: 0, max: 2, pas: 1, v: 1, lu: w => VIT[w][1] } ],
      boutons: [
        { id: 's', nom: ['Enlever les parathyroïdes', 'Take the parathyroid glands out'], fait: E => { E.sans = E.sans ? 0 : 1; E.trop = 0; } },
        { id: 't', nom: ['Une parathyroïde s’emballe', 'One parathyroid runs wild'], fait: E => { E.trop = E.trop ? 0 : 1; E.sans = 0; } },
        { id: 'z', nom: ['Recommencer', 'Start again'], fait: E => { Object.assign(E, zero()); } } ],
      pas(dt, V, E) { E.r += dt; let g = 0; while (E.r >= .05 && g++ < 200) { E.r -= .05; un(E, V.d, VIT[V.v][0], .05); } },
      dessin(t, V, E) {
        const v = D.v, bas = E.Ca < 2.2, haut = E.Ca > 2.6;
        CAos(v ? -3.0 : -8.6, v ? 5.0 : 1.9, v ? .46 : .66, 1, cl(E.P * 1.2), t);
        H.niveau(v ? 1.2 : -8.6, v ? 5.0 : -.6, v ? 4.2 : 4.6, v ? .8 : .8, cl(E.os / 120), 1, { c: '#e8830c', zone: [0, 0] });
        D.pill((LG === 'en' ? 'bone reserve ' + E.os.toFixed(1) : 'réserve de l’os ' + E.os.toFixed(1).replace('.', ',')) + ' %', v ? 1.2 : -8.6, v ? 3.8 : -1.7, { size: v ? .28 : .34, bg: '#ffe7bf', fg: '#7a4500' });
        D.pill((E.taux >= 0 ? '+' : '−') + (LG === 'en' ? Math.abs(E.taux).toFixed(1) : Math.abs(E.taux).toFixed(1).replace('.', ',')) + (LG === 'en' ? ' % a year' : ' % par année'), v ? 1.2 : -8.6, v ? 2.8 : -2.8, { size: v ? .3 : .38, bg: E.taux < -.4 ? '#ffd0ca' : E.taux > .4 ? '#d5f2e1' : '#e7ebf4', fg: E.taux < -.4 ? '#96170f' : E.taux > .4 ? '#0a5a33' : '#3a4664' });
        H.niveau(v ? 0 : -2.0, v ? 1.4 : 2.0, v ? 7.4 : 6.0, v ? 1.0 : .9, cl((E.Ca - 1.6) / 1.6), 1, { c: haut ? '#c2410c' : bas ? '#2c7fd8' : '#157a45', zone: [.375, .625] });
        D.pill((LG === 'en' ? 'blood calcium ' + E.Ca.toFixed(2) : 'calcium du sang ' + E.Ca.toFixed(2).replace('.', ',')), v ? 0 : -2.0, v ? .3 : .8, { size: v ? .3 : .36, bg: '#ffffff', fg: '#4b5570' });
        CApara(v ? -3.0 : -4.6, v ? -1.8 : -2.4, v ? .38 : .5, 1, cl(E.P * 1.3), t);
        H.niveau(v ? 1.2 : -.4, v ? -1.8 : -2.4, v ? 4.2 : 4.0, v ? .8 : .8, cl(E.P), 1, { c: '#8a4fe0', zone: [.2, .45] });
        D.pill(E.sans ? (LG === 'en' ? 'no PTH at all' : 'plus de PTH du tout') : (LG === 'en' ? 'PTH ' : 'PTH ') + Math.round(E.P * 100) + ' %', v ? 1.2 : -.4, v ? -2.8 : -3.5, { size: v ? .28 : .34, bg: '#e7ddff', fg: '#4b2a9e' });
        const x1 = Math.max(40, Math.ceil((E.x - .01) / 10) * 10), x0 = x1 - 40;
        const G = D.graphe({ x: v ? .4 : 6.6, y: v ? -5.3 : -.3, w: v ? 8.8 : 8.0, h: v ? 2.8 : 5.6, xmin: x0, xmax: x1, ymin: 1.1, ymax: 3.7, xs: [x0, x0 + 20, x1], ys: [1.2, 2.2, 2.6], size: v ? .32 : .36, xt: LG === 'en' ? 'days' : 'jours', yt: v ? '' : (LG === 'en' ? 'blood calcium' : 'calcium du sang') });
        G.axes(1);
        G.trace([[x0, 2.2], [x1, 2.2]], '#8a93ab', x1, .5, { tirets: [.22, .18] });
        G.trace([[x0, 2.6], [x1, 2.6]], '#8a93ab', x1, .5, { tirets: [.22, .18] });
        G.trace(E.hist.filter(q => q[0] >= x0), '#157a45', E.x, 1);
      },
      dit: (V, E) => E.Ca < 1.9 ? ['Sans PTH, le calcium s’effondre. Les muscles se crispent, les doigts picotent : c’est la tétanie.', 'With no PTH, the calcium collapses. Muscles cramp and fingers tingle: this is tetany.']
        : E.Ca > 2.9 ? ['Trop de calcium : les reins fabriquent des calculs, l’os se vide et la tête devient lente.', 'Too much calcium: the kidneys build stones, the bone empties and the head turns slow.']
        : E.taux < -1.5 ? ['Le sang reste normal, mais regarde la réserve : c’est l’os qui paie, année après année.', 'The blood stays normal, but look at the reserve: the bone is paying, year after year.']
        : E.taux > 1.5 ? ['Tu déposes du calcium dans tes os. C’est exactement ce que l’adolescence doit faire.', 'You are laying calcium down in your bones. That is exactly what adolescence is for.']
        : V.v === 0 ? ['Avec presque pas de vitamine D, l’intestin laisse passer très peu de calcium, quoi que tu manges.', 'With almost no vitamin D, the intestine lets very little calcium through, whatever you eat.']
        : ['Le calcium du sang tient dans sa fenêtre, et la réserve de l’os bouge à peine.', 'The blood calcium is holding in its window, and the bone reserve is barely moving.']
    });
  }
};
