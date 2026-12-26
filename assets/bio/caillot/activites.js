/* A cut that bleeds until the clot holds: the student sets the wound, the platelets, the factors and the medicine */
const ACTIVITES = {
  plaie: r => {
    const TAILLE = [['une éraflure', 'a scrape'], ['une coupure nette', 'a clean cut'], ['une entaille profonde', 'a deep gash']];
    const MED = [['aucun', 'none'], ['de l’aspirine', 'aspirin'], ['un anticoagulant', 'an anticoagulant']];
    const FUITE = [.022, .13, .92];                          /* mL of blood per second of wound time, wide open */
    const zero = () => ({ s: 0, perdu: 0, tw: 0, fin: 0, presse: 0, h: [[0, 0]] });
    const duree = (q, en) => { const m = Math.floor(q / 60), s = Math.round(q % 60); return m ? m + (en ? ' min ' : ' min ') + (s < 10 ? '0' : '') + s + ' s' : s + ' s'; };
    return H.simu(r, {
      nom: ['Simulation : arrête le saignement', 'Simulation: stop the bleeding'], taille: [22, 8.8], tel: [11.4, 15.6], avance: 1, etat: zero(),
      reglages: [
        { id: 't', nom: ['La coupure', 'The cut'], min: 0, max: 2, pas: 1, v: 1, lu: w => TAILLE[w] },
        { id: 'p', nom: ['Les plaquettes', 'The platelets'], min: 20, max: 400, pas: 20, v: 250, lu: w => [w + ' × 10⁹/L', w + ' × 10⁹/L'] },
        { id: 'f', nom: ['Les facteurs de coagulation', 'The clotting factors'], min: 0, max: 100, pas: 10, v: 100, lu: w => [w + ' %', w + ' %'] },
        { id: 'm', nom: ['Le médicament pris', 'The medicine taken'], min: 0, max: 2, pas: 1, v: 0, lu: w => MED[w] } ],
      boutons: [
        { id: 'a', nom: ['Appuyer sur la plaie', 'Press on the wound'], fait: E => { E.presse = E.presse ? 0 : 1; } },
        { id: 'z', nom: ['Recommencer', 'Start again'], fait: E => { Object.assign(E, zero()); } } ],
      pas(dt, V, E) {
        const dw = dt * 20;                                   /* one second of the screen = twenty seconds at the wound */
        const plat = (V.p / 250) * (V.m === 1 ? .45 : 1), fact = (V.f / 100) * (V.m === 2 ? .35 : 1);
        E.s = cl(E.s + dw * .024 * (.05 + E.s) * plat * fact * (1 - E.s) * (E.presse ? 2.2 : 1), 0, 1);
        E.perdu += dw * FUITE[V.t] * Math.pow(1 - E.s, 1.6) * (E.presse ? .3 : 1);
        E.tw += dw; if (!E.fin && E.s > .92) E.fin = E.tw;
        const h = E.h; if (E.tw - h[h.length - 1][0] > 3) { h.push([E.tw, E.s * 100]); if (h.length > 420) h.splice(0, 1); }
      },
      dessin(t, V, E) {
        const v = D.v, en = LG === 'en', S = E.s, arrete = E.fin > 0;
        /* the wound: the plug grows in the tear, the drops slow down */
        const wy = v ? 5.8 : 2.0, ww = v ? 10.4 : 9.0, wh = v ? 2.0 : 2.2, wx = v ? 0 : 6.0, g = v ? 1.1 : 1.2;
        PLvaisseau(wx, wy, ww, wh, t, 1, { trou: g, n: v ? 4 : 4 });
        PLbouchon(wx, wy + wh / 2 + .15, g * .85, Math.min(1, S * 1.15), 1, { n: 15 });
        if (S > .5) PLfibrine(wx, wy + wh / 2 + .2, g * 2.0, g * 1.5, (S - .5) * 2, 1, { n: 11, w: .06 });
        PLfuite(wx, wy + wh / 2 + .3, t, 1, Math.pow(1 - S, 1.6) * (E.presse ? .4 : 1), v ? .65 : .85);
        if (E.presse) for (const s of [-1, 1]) D.arrow(wx + s * (g + 1.5), wy + wh / 2 + 1.5, wx + s * (g + .35), wy + wh / 2 + .5, .9, PLN, .13);
        /* the curve of the clot */
        const span = Math.max(4, Math.ceil(E.tw / 60) + 1), pas = span <= 6 ? 1 : span <= 14 ? 2 : span <= 34 ? 5 : 10, XS = [];
        for (let q = pas; q <= span; q += pas) XS.push(q);
        const G = D.graphe({ x: v ? 0 : -5.0, y: v ? 2.2 : .6, w: v ? 9.6 : 10.0, h: v ? 4.6 : 5.0, xmin: 0, xmax: span, ymin: 0, ymax: 100, xs: XS, ys: [25, 50, 75, 100], size: v ? .3 : .34,
          xt: en ? 'minutes since the cut' : 'minutes depuis la coupure', yt: v ? '' : (en ? 'strength of the clot (%)' : 'solidité du caillot (%)') });
        G.axes(1);
        D.ligne([G.P(0, 92), G.P(span, 92)], PLG, .05, .8, { tirets: [.22, .18] });
        G.trace(E.h.map(([a, b]) => [a / 60, b]), PLM, span, 1, { w: .13, aire: 1 });
        if (arrete) { const [X, Y] = G.P(E.fin / 60, 92); H.disque(X, Y, .22, '#ffffff', 1); H.disque(X, Y, .16, PLG, 1); }
        /* the numbers */
        const cx = v ? 0 : 6.0, s2 = v ? .3 : .38, perdu = Math.round(E.perdu);
        const mal = perdu > 900 ? 2 : perdu > 250 ? 1 : 0, CB = [{ bg: '#d5f2e1', fg: '#0a5a33' }, { bg: '#ffe7bf', fg: '#7a4500' }, { bg: '#ffd0ca', fg: '#96170f' }][mal];
        D.pill((en ? 'time: ' : 'temps écoulé : ') + duree(E.tw, en), cx, v ? -2.4 : .1, { size: s2, bg: '#e7ebf4', fg: '#3a4664' });
        D.pill((en ? 'clot: ' : 'caillot : ') + Math.round(S * 100) + ' %' + (arrete ? (en ? ' · bleeding stopped' : ' · saignement arrêté') : ''), cx, v ? -3.6 : -1.1, { size: s2, bg: arrete ? '#d5f2e1' : '#e7ddff', fg: arrete ? '#0a5a33' : '#4b2a9e' });
        D.pill((en ? 'blood lost: ' : 'sang perdu : ') + perdu + (en ? ' mL of 5 000' : ' mL sur 5 000'), cx, v ? -4.8 : -2.3, { size: s2, ...CB });
        const mot = arrete && perdu < 60 ? ['la plaie est bouchée, presque rien de perdu', 'the wound is plugged, almost nothing lost']
          : arrete ? ['ça a tenu, mais ça a saigné longtemps', 'it held, but it bled for a long time']
          : perdu > 900 ? ['urgence : appuie et appelle le 9-1-1', 'emergency: press and call 9-1-1']
          : ['le bouchon n’est pas encore solide', 'the plug is not solid yet'];
        D.pill(en ? mot[1] : mot[0], cx, v ? -6.0 : -3.5, { size: s2, ...CB });
        if (E.presse) D.pill(en ? 'pressure held on the wound' : 'tu appuies sur la plaie', cx, v ? -7.1 : -4.1, { size: v ? .28 : .34, bg: '#d6e4ff', fg: '#1b3f8f' });
      },
      dit: (V, E) => V.f <= 20 ? ['Sans facteurs, la cascade n’arrive jamais à la fibrine : le bouchon de plaquettes ne tient pas.', 'With no factors, the cascade never reaches fibrin: the platelet plug does not hold.']
        : V.p <= 60 ? ['Trop peu de plaquettes : le bouchon se construit, mais beaucoup trop lentement.', 'Too few platelets: the plug does build, but far too slowly.']
        : V.m === 2 ? ['L’anticoagulant freine la cascade exprès. C’est le prix à payer pour éviter une thrombose.', 'The anticoagulant slows the cascade on purpose. That is the price of avoiding a thrombosis.']
        : V.m === 1 ? ['L’aspirine empêche les plaquettes de s’appeler : le bouchon met deux fois plus de temps.', 'Aspirin stops platelets calling each other: the plug takes twice as long.']
        : E.presse ? ['En appuyant, tu aides le bouchon à tenir en place pendant que la fibrine se forme.', 'By pressing, you help the plug stay in place while the fibrin forms.']
        : V.t === 2 ? ['Une entaille profonde perd beaucoup de sang avant que le caillot soit prêt : appuie!', 'A deep gash loses a lot of blood before the clot is ready: press on it!']
        : ['Regarde la courbe : plate au début, puis elle s’emballe. C’est la rétroaction positive.', 'Look at the curve: flat at first, then it runs away. That is the positive feedback.']
    });
  }
};
