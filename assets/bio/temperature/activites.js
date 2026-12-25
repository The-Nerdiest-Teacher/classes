/* an hour outside. One second here = 2 minutes. Tc = core temperature, cons = set point, eau = water left for sweating, dil = how wide the skin vessels are, su = sweating, fr = shivering, x = minutes */
const ACTIVITES = {
  dehors: r => {
    const zero = () => ({ Tc: 37, cons: 37, eau: 1, dil: .4, su: 0, fr: 0, fievre: 0, x: 0, bu: 0, hist: [[0, 37]], r: 0 }),
      MET = [90, 330, 700], NOM = [['au repos', 'at rest'], ['en marchant', 'walking'], ['en courant', 'running']],
      un = (E, Tair, act, dt) => {
        E.cons = E.fievre ? 39 : 37; const err = E.Tc - E.cons;
        E.dil = cl(.4 + 3.2 * err, .03, 1);
        const manque = cl(E.eau * 2.4 - .35), cmd = cl((err - .04) * 2.4) * manque;
        E.su += (cmd - E.su) * cl(dt / 60);
        E.fr = cl((-err - .08) * 2.6);
        const M = MET[act] + 420 * E.fr, Tp = E.Tc - (1 - E.dil) * 4.5,
          sec = 14 * (Tp - Tair) * (.3 + .7 * E.dil), Sr = E.su * 1.5, evap = Math.min(Sr * 667, 580) + 18,
          perte = sec + evap;
        E.Tc = cl(E.Tc + (M - perte) * dt / 245000, 33.4, 42);
        E.eau = cl(E.eau - Sr * dt / 3600 / 1.5);
        E.x += dt / 60; if (E.x - E.hist[E.hist.length - 1][0] >= .5) { E.hist.push([E.x, E.Tc]); if (E.hist.length > 400) E.hist.shift(); }
      };
    return H.simu(r, {
      nom: ['Simulation : une heure dehors', 'Simulation: an hour outside'], taille: [22, 8.8], tel: [11.4, 16.2], avance: 5, etat: zero(),
      reglages: [
        { id: 't', nom: ['Température de l’air', 'Air temperature'], min: -10, max: 40, pas: 5, v: 25, lu: w => [H.deg(w, 0), H.deg(w, 0)] },
        { id: 'a', nom: ['Ce que fait la personne', 'What the person is doing'], min: 0, max: 2, pas: 1, v: 1, lu: w => NOM[w] } ],
      boutons: [
        { id: 'b', nom: ['Boire 500 mL', 'Drink 500 mL'], fait: E => { E.eau = cl(E.eau + .33); E.bu = E.x; } },
        { id: 'f', nom: ['Fièvre : mettre ou enlever', 'Fever: on or off'], fait: E => { E.fievre = 1 - E.fievre; } },
        { id: 'z', nom: ['Recommencer', 'Start again'], fait: E => { Object.assign(E, zero()); } } ],
      pas(dt, V, E) { E.r += dt * 120; let g = 0; while (E.r >= 2 && g++ < 400) { E.r -= 2; un(E, V.t, V.a, 2); } },
      dessin(t, V, E) {
        const v = D.v, ch = cl((E.Tc - 36.8) * 1.6), fr = E.fr, d = fr > .05 ? [Math.sin(t * 30) * .07 * fr, Math.cos(t * 37) * .05 * fr] : [0, 0];
        const [bx, by, bs] = v ? [-3.3, 2.4, .34] : [-8.6, -.2, .46], nv = v ? .32 : .38;
        H.halo(bx, by + 2.2 * bs, 3.6 * bs, ch > .3 ? '#ff9a7d' : fr > .2 ? '#9fc4f5' : '#ffd2c0', a_(.3 + .5 * Math.max(ch, fr)));
        H.mod('corps', bx + d[0], by + d[1], bs, 1);
        if (E.su > .08) for (let i = 0; i < 7; i++) { const q = (t * .5 + i / 7) % 1; H.goutte(bx + (hz(i) - .5) * 4.6 * bs, by + 3.4 * bs - 3.0 * q * bs * 2, .17, cl(E.su * 2) * Math.min(1, q * 5, (1 - q) * 3)); }
        if (fr > .05) for (const q of [-1, 1]) for (let i = 0; i < 2; i++) H.chaleur(bx + q * 2.5 * bs, by + (1.6 + i * 1.5) * bs, q > 0 ? 0 : Math.PI, t * 1.4 + i, fr * .8, bs * 1.8, '#6ba8e8');
        if (ch > .25) for (const q of [-1, 1]) for (let i = 0; i < 2; i++) H.chaleur(bx + q * 2.5 * bs, by + (1.6 + i * 1.5) * bs, q > 0 ? 0 : Math.PI, t * 1.2 + i, ch * .8, bs * 1.8);
        D.pill(NOM[V.a][LG === 'en' ? 1 : 0], bx, by - (v ? 2.4 : 3.2), { size: nv, bg: '#e7ebf4', fg: '#3a4664' });
        D.pill(H.deg(V.t, 0) + (LG === 'en' ? ' outside' : ' dehors'), bx, by + (v ? 2.6 : 3.4), { size: nv, bg: V.t > 24 ? '#ffd9cf' : V.t < 8 ? '#d6e4ff' : '#e7ebf4', fg: V.t > 24 ? '#8c2614' : V.t < 8 ? '#1b3f8f' : '#3a4664' });
        const [tx, ty, th] = v ? [.8, 2.4, 4.4] : [-4.2, -.2, 5.6];
        H.thermo(tx, ty, th, E.Tc, { a: 30, b: 43, cible: E.cons, w: .62 });
        D.pill(H.deg(E.Tc), tx, ty - th / 2 - .5, { size: v ? .36 : .42, fg: E.Tc > 38.5 ? '#c2410c' : E.Tc < 35.5 ? '#1b3f8f' : '#4b5570', w: 750 });
        D.pill(LG === 'en' ? 'set point ' + H.deg(E.cons) : 'consigne ' + H.deg(E.cons), tx, ty + th / 2 + .5, { size: nv, bg: '#e7ddff', fg: '#4b2a9e' });
        const [wx, wy, ww] = v ? [-.2, -1.3, 7.0] : [-1.0, -2.6, 5.4];
        H.niveau(wx, wy, ww, ww * .13, E.eau, 1, { c: '#4aa3ee', zone: [0, 0] });
        D.pill(LG === 'en' ? 'water for sweating' : 'eau pour la sueur', wx, wy - (v ? .85 : .9), { size: nv, bg: '#d6e4ff', fg: '#1b3f8f' });
        const E_ = [[cl(E.dil * 1.2), LG === 'en' ? 'vessels open' : 'vaisseaux dilatés', '#ffd9cf', '#8c2614'], [cl(E.su * 1.6), LG === 'en' ? 'sweating' : 'sueur', '#d6e4ff', '#1b3f8f'], [cl(fr * 1.6), LG === 'en' ? 'shivering' : 'frissons', '#e7ddff', '#4b2a9e']];
        E_.forEach(([k, n, bg, fg], i) => { if (k < .15) return; D.pill(n, v ? -3.4 + i * 3.4 : 1.2, v ? -2.9 : 2.6 - i * 1.0, { al: k, size: nv, bg, fg }); });
        const x1 = Math.max(60, Math.ceil((E.x - .01) / 15) * 15), x0 = x1 - 60;
        const G = D.graphe({ x: v ? .4 : 7.4, y: v ? -5.1 : -.2, w: v ? 8.6 : 7.0, h: v ? 3.4 : 5.6, xmin: x0, xmax: x1, ymin: 33, ymax: 42, xs: [x0, x0 + 15, x0 + 30, x0 + 45, x1], ys: [34, 37, 40], fy: w => H.deg(w, 0), size: v ? .32 : .36, xt: LG === 'en' ? 'minutes outside' : 'minutes dehors', yt: v ? '' : LG === 'en' ? 'core temperature' : 'température au centre' });
        G.axes(1); G.trace([[x0, 40], [x1, 40]], '#e2453c', x1, .5, { tirets: [.22, .18] }); G.trace([[x0, 35], [x1, 35]], '#2c7fd8', x1, .5, { tirets: [.22, .18] }); G.trace(E.hist.filter(q => q[0] >= x0), '#8a4fe0', E.x, 1);
        function a_(q) { return cl(q); }
      },
      dit(V, E) {
        if (E.Tc > 40) return ['Coup de chaleur : la boucle est dépassée. Il faut appeler le 9-1-1 et refroidir la peau.', 'Heat stroke: the loop is beaten. Call 9-1-1 and cool the skin.'];
        if (E.Tc < 35) return ['Hypothermie. Sous 32 °C, les frissons s’arrêtent, et c’est encore plus grave.', 'Hypothermia. Below 32 °C, shivering stops, and it gets worse still.'];
        if (E.eau < .3 && E.su > .2) return ['Il reste peu d’eau : la sueur diminue, et la température monte plus vite. Fais boire la personne.', 'Little water is left: sweating drops, and the temperature rises faster. Give them a drink.'];
        if (E.fievre && E.Tc < E.cons - .25) return ['La consigne est à 39 °C. Le corps se croit trop froid : il serre ses vaisseaux et frissonne.', 'The set point is 39 °C. The body believes it is too cold: it tightens its vessels and shivers.'];
        if (E.fievre) return ['La température a rejoint la consigne de 39 °C. Les frissons s’arrêtent, mais la fièvre reste.', 'The temperature has reached the 39 °C set point. Shivering stops, but the fever stays.'];
        if (E.fr > .25) return ['Il fait froid : les vaisseaux de la peau se serrent et les muscles frissonnent.', 'It is cold: the skin vessels tighten and the muscles shiver.'];
        if (E.su > .25) return ['Il fait chaud : les vaisseaux se dilatent et la sueur emporte la chaleur en s’évaporant.', 'It is hot: the vessels widen and the sweat carries heat away as it evaporates.'];
        return ['La chaleur produite et la chaleur perdue s’équilibrent : la température tient.', 'The heat made and the heat lost balance out: the temperature holds.'];
      }
    });
  }
};
const hz = i => { const q = Math.sin(i * 73.3 + 11.1) * 4517.7; return q - Math.floor(q); };
