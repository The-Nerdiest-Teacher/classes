/* two simulations: the stomata between thirst and hunger, and pollen carried by the wind or by insects. VGstomate, VGtige, VGcone and VGfleur are in film.js */
const ACTIVITES = {
  /* a leaf in the sun: the more the stomata open, the more sugar is made and the more water is lost */
  stomates(r) {
    const HEURE = 1.2;                                   /* simulated hours per real second */
    const sucre = O => 3.4 * (O / 100) / (O / 100 + .22);          /* mg of sugar an hour */
    const perte = (O, T, sec) => 2.6 * (O / 100) * (sec ? 1.7 : .75) * Math.pow(1.07, T - 20);  /* g of water an hour */
    const RACINE = 1.5;                                  /* what the roots bring up, g an hour */
    Bio.simu(r, {
      nom: ['Une feuille au soleil : tu choisis l’ouverture des stomates et le temps qu’il fait, et tu regardes le sucre fabriqué, l’eau perdue et la réserve de la plante', 'A leaf in the sun: you choose how far the stomata open and the weather, and you watch the sugar made, the water lost and the plant’s reserve'],
      taille: [20, 8.8], tel: [11.2, 13.2],
      reglages: [
        { id: 'O', nom: ['Ouverture des stomates', 'How far the stomata open'], min: 0, max: 100, pas: 5, v: 60, lu: q => [q + ' %', q + '%'] },
        { id: 'T', nom: ['Température', 'Temperature'], min: 10, max: 35, pas: 1, v: 22, lu: q => [q + ' °C', q + ' °C'] }
      ],
      choix: [{ id: 'h', nom: ['L’air', 'The air'], options: [['humide', 'humid'], ['sec', 'dry']], v: 0 }],
      recommencer: true, avance: 0,
      essais: [
        { nom: 'wide open, dry air', regle: { O: 100, T: 30, h: 1 }, avance: 10 },
        { nom: 'closed', regle: { O: 0, T: 30, h: 1 }, avance: 10 },
        { nom: 'half open, humid', regle: { O: 50, T: 22, h: 0 }, avance: 10 },
        { nom: 'half open, dry and hot', regle: { O: 50, T: 32, h: 1 }, avance: 10 }
      ],
      etat: V => ({ t: 0, w: 100, s: 0, G: [[0, 100]] }),
      pas: (dt, V, E) => {
        if (E.t >= 12) return;
        const h = Math.min(.5, dt) * HEURE, fane = E.w < 25;
        E.t = Math.min(12, E.t + h);
        E.w = cl((E.w + (RACINE - perte(V.O, V.T, V.h === 1)) * h) / 100) * 100;
        E.s += sucre(V.O) * (fane ? .2 : 1) * h;
        if (E.t - E.G[E.G.length - 1][0] >= .1) E.G.push([E.t, E.w]);
      },
      dessin: (t, V, E) => {
        const v = D.v, _ = Bio._, B = D.bords, sec = V.h === 1, fane = E.w < 25, O = V.O;
        Nat.bande(B.h, B.b, sec ? ['#f8f2de', '#f0e7cd'] : ['#e9f2e6', '#dcead6'], 1);
        const sy = v ? 3.0 : -1.0, cx = v ? -1.4 : -6.6;
        D.plaque(v ? 0 : -5.0, sy - (v ? 1.3 : 1.7), v ? 11.2 : 9.6, v ? 2.6 : 3.4, '#8d7a5c', 1, .1);
        /* the plant: it droops when the reserve runs out */
        const pen = fane ? .5 : 0, hh = v ? 2.0 : 2.8;
        VGtige(cx, sy, hh, t, 1, { fleur: fane ? 0 : '#f3cc2e', n: 2, c: fane ? '#9aa86a' : '#3f8a3a', ct: fane ? '#7d8a52' : '#3c7f33' });
        if (fane) D.pill(_('la plante fane', 'the plant wilts'), cx, sy + hh + (v ? 1.0 : 1.2), { al: 1, size: v ? .42 : .48, bg: '#f8ddd8', fg: '#8f1f1b' });
        for (let i = 0; i < 4; i++) D.ligne([[cx, sy], [cx + (i - 1.5) * .35, sy - (v ? .9 : 1.2)]], '#c9a97e', .09, .9);
        /* the magnifier on one stoma */
        const lx = v ? 1.9 : -1.4, ly = v ? 3.2 : 1.6, rr = v ? 1.6 : 2.0;
        D.loupe(null, lx, ly, rr, 1, () => {
          Nat.bande(rr, -rr, ['#f1f7ec', '#dfeada']);
          VGstomate(0, -rr * .1, rr * 1.5, .06 + .94 * (O / 100));
          for (let i = 0; i < 5; i++) {
            const u = mod(t * .5 + i * .2, 1), k = O / 100;
            D.ball_([-rr * .45 + (hasard(i) - .5) * .4, -rr * .1 + u * rr * .9], .09, '#8fc8dd', k * (1 - u) * .95);
            D.ball_([rr * .45 + (hasard(i + 4) - .5) * .4, rr * .8 - u * rr * .9], .08, '#b9a06a', k * (1 - u) * .9);
          }
        }, { bg: '#f1f7ec' });
        D.nom(_('l’eau sort', 'water goes out'), lx - (v ? 1.9 : 3.0), ly + (v ? 2.0 : 1.8), [lx - rr * .4, ly + rr * .2], { al: .95, size: v ? .36 : .44, bg: '#dbe6fb', fg: '#1f3f9e' });
        D.nom(_('le gaz entre', 'gas comes in'), lx - (v ? 1.9 : 3.0), ly - (v ? 2.0 : 1.8), [lx - rr * .4, ly - rr * .1], { al: .95, size: v ? .36 : .44, bg: '#d9efdf', fg: '#1d5c33' });
        /* the three numbers */
        const nx = v ? 0 : 5.6, ny = v ? .25 : 3.5, pw = v ? 9.8 : 7.8;
        const M = [[_('sucre fabriqué', 'sugar made'), E.s.toFixed(1).replace('.', _(',', '.')) + ' mg', '#1d5c33'],
          [_('eau perdue par heure', 'water lost an hour'), perte(V.O, V.T, sec).toFixed(1).replace('.', _(',', '.')) + ' g', perte(V.O, V.T, sec) > RACINE ? '#8f1f1b' : '#8a5a00'],
          [_('réserve d’eau', 'water reserve'), Math.round(E.w) + ' %', E.w < 25 ? '#8f1f1b' : '#1f3f9e']];
        M.forEach(([s2, val, c], i) => {
          const y = ny - i * (v ? 1.2 : 1.4);
          D.plaque(nx, y, pw, v ? 1.05 : 1.2, '#ffffff', .92, .22);
          D.big(s2, nx - pw / 2 + .35, y - (v ? .12 : .14), v ? .38 : .44, 1, { c: '#3b4650', w: 600, al: 'left' });
          D.big(val, nx + pw / 2 - .35, y - (v ? .14 : .16), v ? .52 : .60, 1, { c, w: 700, al: 'right' });
        });
        const g = D.graphe(v ? { x: 0, y: -4.2, w: 9.6, h: 2.6, xmin: 0, xmax: 12, ymin: 0, ymax: 100, xs: [0, 6, 12], ys: [0, 50, 100], size: .36, xt: _('heures', 'hours') }
          : { x: 5.6, y: -2.1, w: 7.8, h: 2.3, xmin: 0, xmax: 12, ymin: 0, ymax: 100, xs: [0, 3, 6, 9, 12], ys: [0, 50, 100], size: .38, xt: _('heures', 'hours'), yt: _('réserve (%)', 'reserve (%)') });
        g.axes(1); g.trace(E.G, '#2a6fb0', 1e9, 1);
        D.pill(O < 6 ? _(v ? 'stomates fermés : pas d’eau, pas de sucre' : 'stomates fermés : l’eau est sauvée, le sucre aussi est perdu', v ? 'stomata closed: no water, no sugar' : 'stomata closed: the water is saved, and so is the sugar lost')
          : fane ? _(v ? 'réserve vide : elle ferme et elle fane' : 'la plante a vidé sa réserve : elle ferme et elle fane', v ? 'reserve empty: it closes and wilts' : 'the plant has emptied its reserve: it closes up and wilts')
          : perte(V.O, V.T, sec) > RACINE ? _('elle perd plus d’eau que les racines n’en montent', 'it loses more water than the roots bring up')
          : _('entrée de gaz et sortie d’eau sont en équilibre', 'gas coming in and water going out are in balance'),
          cx, v ? 6.2 : -3.9, { al: 1, size: v ? .40 : .48, bg: '#e6ecd8', fg: '#2f4a1d' });
      },
      dit: (V, E) => {
        const p = perte(V.O, V.T, V.h === 1);
        if (V.O < 6) return ['Stomates fermés : presque pas d’eau perdue, mais presque pas de dioxyde de carbone non plus, donc presque pas de sucre.', 'Stomata closed: almost no water lost, but almost no carbon dioxide either, so almost no sugar.'];
        if (E.w < 25) return ['La réserve est vide : la plante ferme ses stomates et fane. Le sucre fabriqué tombe à presque rien.', 'The reserve is empty: the plant closes its stomata and wilts. The sugar made drops to almost nothing.'];
        if (p > RACINE) return ['À ' + V.O + ' % d’ouverture, la feuille perd ' + p.toFixed(1).replace('.', ',') + ' g d’eau par heure et les racines n’en montent que ' + RACINE.toFixed(1).replace('.', ',') + ' : la réserve descend.', 'At ' + V.O + '% open, the leaf loses ' + p.toFixed(1) + ' g of water an hour and the roots bring up only ' + RACINE.toFixed(1) + ': the reserve goes down.'];
        return ['À ' + V.O + ' % d’ouverture, la plante tient : elle fabrique du sucre sans vider sa réserve.', 'At ' + V.O + '% open, the plant holds: it makes sugar without emptying its reserve.'];
      }
    });
  },

  /* the wind or the insect: two ways of delivering pollen between two plants */
  pollen(r) {
    const part = (D2, N, insecte) => insecte ? 1 - Math.exp(-N * .28 * Math.exp(-D2 / 60)) : 1 - Math.exp(-260 / (D2 * D2));
    Bio.simu(r, {
      nom: ['Deux plantes séparées par une distance que tu choisis : le pollen part au vent, ou sur le dos des insectes. Combien d’ovules sont fécondés?', 'Two plants a distance apart that you choose: the pollen leaves on the wind, or on the backs of insects. How many ovules are fertilized?'],
      taille: [20, 8.8], tel: [11.2, 13.2],
      reglages: [
        { id: 'D', nom: ['Distance entre les deux plantes', 'Distance between the two plants'], min: 2, max: 40, pas: 1, v: 12, lu: q => [q + ' m', q + ' m'] },
        { id: 'N', nom: ['Insectes dans le secteur', 'Insects around'], min: 0, max: 20, pas: 1, v: 6, lu: q => [String(q), String(q)] }
      ],
      choix: [{ id: 'm', nom: ['Le pollen voyage', 'The pollen travels'], options: [['au vent', 'on the wind'], ['sur les insectes', 'on insects']], v: 0 }],
      recommencer: true, avance: 0,
      essais: [
        { nom: 'wind, close', regle: { D: 4, N: 6, m: 0 }, avance: 6 },
        { nom: 'wind, far', regle: { D: 34, N: 6, m: 0 }, avance: 6 },
        { nom: 'insects, far', regle: { D: 34, N: 10, m: 1 }, avance: 6 },
        { nom: 'insects, almost none', regle: { D: 20, N: 1, m: 1 }, avance: 6 }
      ],
      etat: V => ({ t: 0 }),
      pas: (dt, V, E) => { E.t += Math.min(.5, dt); },
      dessin: (t, V, E) => {
        const v = D.v, _ = Bio._, B = D.bords, ins = V.m === 1, q = part(V.D, V.N, ins);
        Nat.bande(B.h, B.b, ['#e4eff4', '#eef5ea'], 1);
        const sy = v ? 2.4 : -1.4, x1 = v ? -4.0 : -8.6, x2 = v ? 4.0 : -1.0;
        D.plaque(v ? 0 : -5.0, sy - (v ? 1.0 : 1.2), v ? 11.2 : 9.6, v ? 2.0 : 2.4, '#8fb45a', 1, .1);
        const d = x1 + (x2 - x1) * cl((V.D - 2) / 38 * .85 + .15);
        VGtige(x1, sy, v ? 1.7 : 2.2, t, 1, { fleur: '#f3cc2e', n: 2 });
        VGtige(d, sy, v ? 1.7 : 2.2, t, 1, { fleur: '#e8718f', n: 2 });
        D.arrow(x1 + .3, sy - (v ? .6 : .7), d - .3, sy - (v ? .6 : .7), .5, '#6b7a56', .05);
        D.big(V.D + ' m', (x1 + d) / 2, sy - (v ? 1.1 : 1.3), v ? .40 : .46, 1, { c: '#4a5a3a', w: 700 });
        /* the grains, or the insects */
        if (!ins) {
          for (let i = 0; i < 26; i++) {
            const u = mod(t * .30 + i * .038, 1), yy = sy + (v ? 1.9 : 2.5) + Math.sin(u * 4 + i) * (v ? .7 : .9);
            const xx = x1 + u * (v ? 9.0 : 14.0);
            const touche = Math.abs(xx - d) < .5;
            D.ball_([xx, yy], .09, touche ? '#c98a1a' : '#e3c75a', (1 - u * .35) * .9);
          }
        } else {
          for (let i = 0; i < Math.min(6, Math.max(1, Math.round(V.N / 3))); i++) {
            const u = mod(t * .20 + i * .17, 1), s = u < .5 ? u * 2 : (1 - u) * 2;
            const xx = L(x1, d, s), yy = sy + (v ? 2.0 : 2.6) + .5 * Math.sin(t * 3 + i * 2);
            D.pic('bourdon2', xx, yy, v ? .8 : 1.1, V.N ? .95 : .15);
          }
          if (!V.N) D.pill(_('aucun insecte : rien ne part', 'no insects: nothing leaves'), (x1 + d) / 2, sy + (v ? 3.0 : 3.6), { al: 1, size: v ? .38 : .46, bg: '#f8ddd8', fg: '#8f1f1b' });
        }
        /* the numbers */
        const nx = v ? 0 : 5.6, ny = v ? .25 : 3.5, pw = v ? 9.8 : 7.8;
        const M = [[_('ovules fécondés', 'ovules fertilized'), Math.round(q * 100) + ' %', q > .5 ? '#1d5c33' : q > .2 ? '#8a5a00' : '#8f1f1b'],
          [_('distance à franchir', 'distance to cross'), V.D + ' m', '#4a2a94'],
          [_('ce que la plante paie', 'what the plant pays'), ins ? _('du nectar', 'nectar') : _('du pollen', 'pollen'), '#1f3f9e']];
        M.forEach(([s2, val, c], i) => {
          const y = ny - i * (v ? 1.2 : 1.4);
          D.plaque(nx, y, pw, v ? 1.05 : 1.2, '#ffffff', .92, .22);
          D.big(s2, nx - pw / 2 + .35, y - (v ? .12 : .14), v ? .36 : .42, 1, { c: '#3b4650', w: 600, al: 'left' });
          D.big(val, nx + pw / 2 - .35, y - (v ? .14 : .16), v ? .46 : .54, 1, { c, w: 700, al: 'right' });
        });
        /* the curve: how the two ways fall off with distance */
        const g = D.graphe(v ? { x: 0, y: -4.2, w: 9.6, h: 2.6, xmin: 0, xmax: 40, ymin: 0, ymax: 100, xs: [0, 20, 40], ys: [0, 50, 100], size: .36, xt: _('distance (m)', 'distance (m)') }
          : { x: 5.6, y: -2.1, w: 7.8, h: 2.3, xmin: 0, xmax: 40, ymin: 0, ymax: 100, xs: [0, 10, 20, 30, 40], ys: [0, 50, 100], size: .38, xt: _('distance (m)', 'distance (m)'), yt: _('fécondés (%)', 'fertilized (%)') });
        g.axes(1);
        const C = n => Array.from({ length: 39 }, (_x, i) => [i + 2, part(i + 2, V.N, n) * 100]);
        g.trace(C(false), ins ? '#cfd6e2' : '#2a6fb0', 1e9, 1);
        g.trace(C(true), ins ? '#c98a1a' : '#e2dcc8', 1e9, 1);
        const [px, py] = g.P(V.D, q * 100); D.ball(ins ? '#c98a1a' : '#2a6fb0', px, py, .16, 1);
        D.pill(ins ? (V.N ? _('les insectes vont loin, tant qu’il y en a', 'insects go far, as long as there are any') : _('sans insectes, la pollinisation s’arrête', 'with no insects, pollination stops'))
          : _('le vent perd presque tout dès que la distance monte', 'the wind loses almost everything as the distance grows'),
          v ? 0 : -5.0, v ? 6.2 : -3.9, { al: 1, size: v ? .40 : .48, bg: '#e6ecd8', fg: '#2f4a1d' });
      },
      dit: (V, E) => {
        const ins = V.m === 1, q = part(V.D, V.N, ins);
        if (ins && !V.N) return ['Sans insecte, aucun grain ne quitte la fleur : une plante qui a parié sur les animaux dépend d’eux.', 'With no insect, no grain leaves the flower: a plant that bet on animals depends on them.'];
        if (ins) return ['Avec ' + V.N + (V.N > 1 ? ' insectes, ' : ' insecte, ') + Math.round(q * 100) + ' % des ovules sont fécondés à ' + V.D + ' m. Un insecte porte le pollen droit sur une autre fleur de la même espèce.', 'With ' + V.N + (V.N > 1 ? ' insects, ' : ' insect, ') + Math.round(q * 100) + '% of the ovules are fertilized at ' + V.D + ' m. An insect carries the pollen straight to another flower of the same species.'];
        return ['Au vent, à ' + V.D + ' m, ' + Math.round(q * 100) + ' % des ovules sont fécondés : le nuage se dilue, et il faut des millions de grains pour une seule graine.', 'On the wind, at ' + V.D + ' m, ' + Math.round(q * 100) + '% of the ovules are fertilized: the cloud thins out, and it takes millions of grains for a single seed.'];
      }
    });
  }
};
