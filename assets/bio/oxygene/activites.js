/* the same litre of blood, from the lungs to the tissue: what it carries and what it hands over */
const ACTIVITES = {
  transport: r => {
    const EFF = [['au repos', 'at rest'], ['à l’effort', 'working'], ['à fond', 'flat out']];
    const ALT = [['bord de la mer', 'sea level'], ['1 500 m', '1 500 m'], ['3 500 m', '3 500 m']];
    const CO = [['aucun', 'none'], ['un feu qui couve', 'a smouldering fire'], ['un garage fermé', 'a closed garage']];
    const PT = [40, 25, 18], PH = [7.40, 7.32, 7.22], TE = [37, 38.5, 39.5], PL = [100, 75, 55], FCO = [0, .20, .40];
    const zero = () => ({ o2: 0, cok: 1 });
    return H.simu(r, {
      nom: ['Simulation : un litre de sang en voyage', 'Simulation: one litre of blood on its way'], taille: [22, 8.8], tel: [11.4, 15.6], avance: 1, etat: zero(),
      reglages: [
        { id: 'e', nom: ['Ce que fait le muscle', 'What the muscle is doing'], min: 0, max: 2, pas: 1, v: 0, lu: w => EFF[w] },
        { id: 'b', nom: ['L’hémoglobine du sang', 'The haemoglobin of the blood'], min: 60, max: 170, pas: 10, v: 150, lu: w => [w + ' g/L', w + ' g/L'] },
        { id: 'a', nom: ['L’altitude', 'The altitude'], min: 0, max: 2, pas: 1, v: 0, lu: w => ALT[w] },
        { id: 'c', nom: ['Le monoxyde de carbone', 'Carbon monoxide'], min: 0, max: 2, pas: 1, v: 0, lu: w => CO[w] } ],
      boutons: [
        { id: 'o', nom: ['Donner de l’oxygène à 100 %', 'Give 100 % oxygen'], fait: E => { E.o2 = 14; } },
        { id: 'z', nom: ['Recommencer', 'Start again'], fait: E => { Object.assign(E, zero()); } } ],
      pas(dt, V, E) {
        if (E.o2 > 0) { E.o2 -= dt; E.cok = Math.max(.07, E.cok - dt * .2); }
        else E.cok = Math.min(1, E.cok + dt * .1);
      },
      dessin(t, V, E) {
        const v = D.v, co = FCO[V.c] * E.cok, pl = E.o2 > 0 ? 520 : PL[V.a], pt = PT[V.e];
        const p50 = 26.6 * Math.pow(10, -.48 * (PH[V.e] - 7.4)) * Math.pow(10, .024 * (TE[V.e] - 37)) * (1 - .5 * co);
        const p50l = 26.6 * (1 - .5 * co);
        const sl = OXsat(pl, p50l), st = OXsat(pt, p50), cap = 1.34 * V.b * (1 - co);
        const CL = cap * sl + .03 * pl, CT = cap * st + .03 * pt, liv = Math.max(0, CL - CT);
        const G = D.graphe({ x: v ? .2 : -4.6, y: v ? 3.9 : .5, w: v ? 9.4 : 10.4, h: v ? 4.6 : 5.4, xmin: 0, xmax: 110, ymin: 0, ymax: 100, xs: [0, 20, 40, 60, 80, 100], ys: [25, 50, 75, 100], size: v ? .3 : .34, xt: D.v ? 'mm Hg' : (LG === 'en' ? 'oxygen pressure' : 'pression d’oxygène'), yt: v ? '' : (LG === 'en' ? 'saturation (%)' : 'saturation (%)') });
        G.axes(1);
        G.trace(p => OXsat(p, 26.6) * 100, '#b7bfd0', 110, 1, { w: .09, tirets: [.26, .2] });
        G.trace(p => OXsat(p, p50) * 100, OXR, 110, 1, { w: .13 });
        const pt1 = (p, s, c) => { const [X, Y] = G.P(Math.min(p, 110), s * 100), [, Y0] = G.P(0, 0); D.ligne([[X, Y0], [X, Y]], c, .06, .8, { tirets: [.2, .16] }); H.disque(X, Y, v ? .22 : .25, '#ffffff', 1); H.disque(X, Y, v ? .16 : .19, c, 1); };
        pt1(pl, sl, OXG); pt1(pt, st, OXB);
        const cx = v ? 0 : 5.8, s2 = v ? .3 : .38;
        D.pill((LG === 'en' ? 'leaving the lungs: ' : 'en sortant des poumons : ') + Math.round(sl * 100) + ' %', cx, v ? -.4 : 3.0, { size: s2, bg: '#d5f2e1', fg: '#0a5a33' });
        D.pill((LG === 'en' ? 'coming back: ' : 'au retour du muscle : ') + Math.round(st * 100) + ' %', cx, v ? -1.6 : 1.6, { size: s2, bg: '#d6e4ff', fg: '#1b3f8f' });
        D.pill((LG === 'en' ? 'delivered: ' : 'oxygène livré : ') + Math.round(liv) + (LG === 'en' ? ' mL per litre' : ' mL par litre'), cx, v ? -2.8 : .2, { size: s2, bg: liv < 30 ? '#ffd0ca' : liv < 45 ? '#ffe7bf' : '#d5f2e1', fg: liv < 30 ? '#96170f' : liv < 45 ? '#7a4500' : '#0a5a33' });
        const mot = liv < 30 ? ['le muscle manque d’oxygène', 'the muscle is short of oxygen'] : liv < 45 ? ['tout juste assez', 'just barely enough'] : ['le muscle est bien servi', 'the muscle is well served'];
        D.pill(LG === 'en' ? mot[1] : mot[0], cx, v ? -4.0 : -1.3, { size: s2, bg: liv < 30 ? '#ffd0ca' : liv < 45 ? '#ffe7bf' : '#d5f2e1', fg: liv < 30 ? '#96170f' : liv < 45 ? '#7a4500' : '#0a5a33' });
        if (E.o2 > 0) D.pill(LG === 'en' ? 'pure oxygen' : 'oxygène à 100 %', cx, v ? -5.1 : -2.5, { size: s2, bg: '#e7ddff', fg: '#4b2a9e' });
        /* the bar: what a litre of blood carries, and the part handed over */
        const bx0 = v ? -4.6 : 1.0, bx1 = v ? 4.6 : 10.6, by = v ? -6.4 : -3.3, X = q => bx0 + cl(q / 230) * (bx1 - bx0);
        H.carte((bx0 + bx1) / 2, by, bx1 - bx0, v ? .52 : .6, 1, '#e7ebf4', .16, 0);
        H.carte((bx0 + X(CT)) / 2, by, Math.max(.04, X(CT) - bx0), v ? .52 : .6, 1, '#9fc0ff', .16, 0);
        H.carte((X(CT) + X(CL)) / 2, by, Math.max(.04, X(CL) - X(CT)), v ? .52 : .6, 1, '#e9896f', .16, 0);
        D.big(LG === 'en' ? 'what a litre carries, and what it hands over' : 'ce qu’un litre transporte, et ce qu’il donne', (bx0 + bx1) / 2, by - (v ? .62 : .72), v ? .28 : .34, 1, { c: '#6b7490', w: 600, note: false });
      },
      dit: (V, E) => E.o2 > 0 ? ['L’oxygène pur chasse le monoxyde et sature le plasma : c’est le premier geste à l’hôpital.', 'Pure oxygen drives the carbon monoxide out and saturates the plasma: that is the first move at the hospital.']
        : FCO[V.c] * E.cok > .05 ? ['Le chiffre de saturation reste beau, mais les sièges sont pris : le sang ne livre presque rien.', 'The saturation number still looks fine, but the seats are taken: the blood hands over almost nothing.']
        : V.b < 110 ? ['Il manque des transporteurs. Même saturé à 97 %, ce sang livre peu d’oxygène à chaque passage.', 'Carriers are missing. Even at 97 % saturation, this blood delivers little oxygen on each pass.']
        : V.a > 0 && V.e === 0 ? ['En altitude, le sang part moins chargé. Le corps répond en fabriquant plus de globules rouges.', 'At altitude, blood leaves less loaded. The body answers by making more red blood cells.']
        : V.e === 2 ? ['Acide et chaud, le muscle fait lâcher prise à l’hémoglobine : la courbe est partie à droite.', 'Acid and warm, the muscle makes haemoglobin let go: the curve has moved to the right.']
        : V.e === 1 ? ['À l’effort, la pression tombe dans le muscle et la livraison double sans rien changer d’autre.', 'During effort, the pressure drops in the muscle and delivery doubles with nothing else changing.']
        : ['Au repos, le sang livre environ un quart de sa charge et garde le reste en réserve.', 'At rest, blood hands over about a quarter of its load and keeps the rest in reserve.']
    });
  }
};
