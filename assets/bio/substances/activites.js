/* a week of coffee. One second here = 6 hours. h = hours since the first morning, C = caffeine in the blood (mg), A = adenosine built up, R = receptors (1 = usual number), bm = slow average of the blocking, S = how sleepy */
const ACTIVITES = {
  cafeine: r => {
    const zero = () => ({ h: 7, C: 0, pris: 0, A: .12, R: 1, bm: 0, S: .12, stop: 0, js: -1, der: 0, hist: [[7 / 24, .12]], r: 0 }), HRS = [7.5, 10.5, 13.5, 16.5, 19.5],
      bloc = E => E.C / (E.C + 100), cafes = (E, V) => E.stop ? 0 : V.c,
      un = (E, n, dh) => {
        const j0 = Math.floor(E.h / 24); E.h += dh; if (Math.floor(E.h / 24) !== j0) E.pris = 0;
        const h = E.h % 24, jour = h >= 7 && h < 23;
        while (E.pris < n && E.pris < 5 && h >= HRS[E.pris] && h < 21.5) { E.C += 95; E.pris++; }
        E.C *= Math.pow(.5, dh / 5);
        const b = bloc(E);
        E.bm += (b - E.bm) * (1 - Math.exp(-dh / 26)); E.R += (1 + 1.3 * E.bm - E.R) * (1 - Math.exp(-dh / 46));
        E.A = cl(E.A + (jour ? .058 * dh : -.26 * dh * (1 - .62 * b)), .06, 1.5);
        E.S = cl(E.A * E.R * (1 - b) / 1.7);
        if (E.h - E.der >= .5) { E.der = E.h; E.hist.push([E.h / 24, E.S]); if (E.hist.length > 1400) E.hist.shift(); }
      };
    return H.simu(r, {
      nom: ['Simulation : une semaine de café', 'Simulation: a week of coffee'], taille: [22, 8.6], tel: [11.4, 15.2], avance: 4, etat: zero(),
      reglages: [{ id: 'c', nom: ['Cafés par jour', 'Coffees a day'], min: 0, max: 5, pas: 1, v: 3, lu: v => [v + (v > 1 ? ' cafés' : ' café'), v + (v > 1 ? ' coffees' : ' coffee')] }],
      boutons: [
        { id: 'j', nom: ['Passer une journée', 'Skip a day'], fait: (E, V) => { for (let i = 0; i < 240; i++) un(E, cafes(E, V), .1); } },
        { id: 's', nom: ['Arrêter la caféine', 'Stop the caffeine'], fait: E => { if (!E.stop) { E.stop = 1; E.js = E.h / 24; } } },
        { id: 'z', nom: ['Recommencer', 'Start again'], fait: E => { Object.assign(E, zero()); } }
      ],
      pas(dt, V, E) { E.r += dt * 6; let g = 0; while (E.r >= .1 && g++ < 400) { E.r -= .1; un(E, cafes(E, V), .1); } },
      dessin(t, V, E) {
        const v = D.v, b = bloc(E), h = E.h % 24, jr = Math.floor(E.h / 24), jour = h >= 7 && h < 23;
        const n = Math.max(5, Math.min(11, Math.round(5 * E.R))), nb = Math.round(b * n), nv = v ? .34 : .38;
        const [mx, my, w, cy, ch] = v ? [0, 2.6, 10.0, 4.5, 6.2] : [-5.5, -1.6, 9.8, 0, 7.6];
        H.carte(mx, cy, w + 1.0, ch, 1, '#f6f9ff');
        const d = w / n, s = Math.min(v ? .44 : .48, d * .36), X = i => mx - w / 2 + d * (i + .5);
        H.carte(mx, my - (v ? .7 : 1.1), w + 1.0, v ? 1.4 : 2.2, 1, '#e2eed2', .1, 0);
        D.membrane(mx - w / 2 - .3, mx + w / 2 + .3, my, { al: 1, t, z: .42, c: '#8fb35d', trous: Array.from({ length: n }, (q, i) => [X(i) - .9 * s, X(i) + .9 * s]) });
        /* each seat: caffeine (brown) blocks it, adenosine (green) opens it */
        const nA = Math.round(cl(E.A / 1.15) * (n - nb));
        for (let i = 0; i < n; i++) {
          const caf = i < nb, ade = !caf && i < nb + nA, p = [X(i), my + 1.78 * s];
          if (ade) H.halo(X(i), my + .4, 1.5 * s, '#ffd166', .75);
          H.mod(ade ? 'rec_ouvert' : 'rec_ferme', X(i), my, s, 1);
          if (caf || ade) mol(p[0], p[1], s * .58, 1, caf ? '#8a5200' : '#0fa39b', caf ? 1 : 0);
        }
        for (let i = 0; i < 10; i++) { const q = (t * .22 + i * .618) % 1, x = mx + (((Math.sin(i * 91.7) * 4379) % 1 + 1) % 1 - .5) * (w - 1.4); mol(x, my + 1.2 + (v ? 2.9 : 2.8) * (1 - q), v ? .22 : .24, cl(E.A * 9 - i) * Math.min(1, q * 6, (1 - q) * 4), '#0fa39b', 0); }
        for (let i = 0; i < 8; i++) { const q = (t * .3 + i * .382) % 1, x = mx + (((Math.sin(i * 57.3 + 9) * 2731) % 1 + 1) % 1 - .5) * (w - 1.4); mol(x, my + 1.2 + (v ? 2.9 : 2.8) * (1 - q), v ? .2 : .22, cl(b * 9 - i) * Math.min(1, q * 6, (1 - q) * 4), '#8a5200', 1); }
        /* the clock of the week */
        const sx = mx - w / 2 + .9, sy = cy + ch / 2 - (v ? .85 : .95);
        H.disque(sx, sy, v ? .4 : .44, jour ? '#f6c23c' : '#cfd6e8', 1); if (!jour) H.disque(sx + .2, sy + .14, v ? .34 : .38, '#f6f9ff', 1);
        D.big(LG === 'en' ? 'Day ' + (jr + 1) + ' · ' + Math.floor(h) + ':00' : 'Jour ' + (jr + 1) + ' · ' + Math.floor(h) + ' h', sx + (v ? 1.9 : 2.1), sy, v ? .38 : .42, 1, { c: INK, w: 700 });
        D.pill(_('récepteurs à l’adénosine : ', 'adenosine receptors: ') + n, mx, cy - ch / 2 + (v ? .5 : .55), { size: nv, bg: '#dbe3ff', fg: '#22409e' });
        D.pill(jour ? _('éveillé', 'awake') : _('au lit', 'in bed'), mx + w / 2 - (v ? 1.2 : 1.4), sy, { size: nv, bg: jour ? '#ffe7bf' : '#dde3f2', fg: jour ? '#7a4500' : '#3a4664' });
        /* how sleepy, day after day */
        const j0 = Math.max(0, Math.ceil(E.h / 24) - 7), j1 = j0 + 7, G = D.graphe({ x: v ? .1 : 5.9, y: v ? -3.9 : -.4, w: v ? 9.0 : 8.4, h: v ? 4.6 : 5.2, xmin: j0, xmax: j1, ymin: 0, ymax: 1.1, xs: [0, 1, 2, 3, 4, 5, 6, 7].map(q => j0 + q), ys: [0, .5, 1], fx: q => String(q + 1), fy: q => Math.round(q * 100) + (LG === 'en' ? '%' : ' %'), size: v ? .34 : .36, xt: _('jour', 'day'), yt: _('envie de dormir', 'how sleepy') });
        G.axes(1); G.trace(E.hist.filter(([x]) => x >= j0 - .1), '#8a4fe0', E.h / 24, 1, { aire: 1 });
        if (E.js > j0 && E.js < j1) { D.ligne([G.P(E.js, 0), G.P(E.js, 1.05)], '#e2453c', .05, 1, { tirets: [.2, .18] }); D.pill(_('arrêt', 'stopped'), ...G.P(E.js, 1.05), { size: v ? .3 : .34, bg: '#ffd0ca', fg: '#96170f' }); }
      },
      dit(V, E) {
        const b = bloc(E), h = E.h % 24, nuit = !(h >= 7 && h < 23), n = cafes(E, V);
        if (E.stop && E.R > 1.22 && b < .2) return ['Tu as arrêté, mais les récepteurs en trop sont encore là. L’adénosine trouve toutes ces places : mal de tête et grande fatigue pendant quelques jours.', 'You stopped, but the extra receptors are still there. Adenosine finds all those seats: headache and heavy tiredness for a few days.'];
        if (E.R > 1.45 && b > .3) return ['Le cerveau a ajouté beaucoup de récepteurs. Le même café fait moins d’effet qu’au premier jour : c’est la tolérance.', 'The brain has added many receptors. The same coffee does less than on the first day: that is tolerance.'];
        if (nuit && b > .3) return ['Il reste de la caféine au coucher. La nuit efface moins l’adénosine, et la journée commence déjà fatiguée.', 'Caffeine is still there at bedtime. The night clears less adenosine, and the day starts tired already.'];
        if (b > .4) return ['La caféine occupe les récepteurs. L’adénosine ne peut plus dire au cerveau de ralentir.', 'Caffeine is sitting in the receptors. Adenosine can no longer tell the brain to slow down.'];
        if (E.S > .75) return ['L’envie de dormir est très forte : l’adénosine occupe presque toutes les places libres.', 'The urge to sleep is very strong: adenosine fills almost every free seat.'];
        if (!n && E.R < 1.08) return ['Sans caféine, l’envie de dormir monte pendant la journée et descend pendant la nuit.', 'With no caffeine, the urge to sleep rises during the day and falls during the night.'];
        return ['Fais passer les journées et regarde le nombre de récepteurs changer.', 'Let the days go by and watch the number of receptors change.'];
      }
    });
  }
};
