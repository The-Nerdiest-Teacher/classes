/* two simulations: laying quadrats in a meadow, and marking fish in a pond. ECplante, ECcadre and ECpoisson are in film.js */
const ACTIVITES = {
  /* lay quadrats, at random or on the best patch, and watch the estimate */
  quadrat(r) {
    const COTE = 10, AIRE = COTE * COTE;            /* the meadow is 10 m by 10 m */
    /* 300 plants, more than half of them crowded in one corner */
    const PLANTES = Array.from({ length: 300 }, (_, i) => {
      const serre = i < 170, u = hasard(i * 7 + 1), w = hasard(i * 5 + 3);
      return serre
        ? [3.4 + Math.sqrt(u) * 2.7 * Math.cos(w * 6.283), 6.4 + Math.sqrt(u) * 2.6 * Math.sin(w * 6.283), Math.floor(hasard(i * 11 + 5) * 4)]
        : [.3 + u * 9.4, .3 + w * 9.4, Math.floor(hasard(i * 11 + 5) * 4)];
    });
    /* the meadow is a grid of cells of the quadrat's size: every cell has the same chance */
    const centres = (nb, cote, mode, graine) => {
      const N = Math.round(COTE / cote), pris = [], C = [];
      const bornes = mode === 1 ? [Math.floor(1.0 / cote), Math.ceil(5.6 / cote) - 1, Math.floor(4.2 / cote), Math.ceil(8.8 / cote) - 1] : [0, N - 1, 0, N - 1];
      for (let i = 0; i < nb; i++) {
        let ix = 0, iy = 0;
        for (let essai = 0; essai < 9; essai++) {
          const u = hasard(graine * 97 + i * 13 + essai * 211 + 1), w = hasard(graine * 61 + i * 7 + essai * 173 + 5);
          ix = bornes[0] + Math.floor(u * (bornes[1] - bornes[0] + 1));
          iy = bornes[2] + Math.floor(w * (bornes[3] - bornes[2] + 1));
          if (!pris.includes(ix + ',' + iy)) break;
        }
        pris.push(ix + ',' + iy);
        C.push([(ix + .5) * cote, (iy + .5) * cote]);
      }
      return C;
    };
    const compte = (C, cote) => C.reduce((s, [cx, cy]) => s + PLANTES.filter(p => Math.abs(p[0] - cx) <= cote / 2 && Math.abs(p[1] - cy) <= cote / 2).length, 0);
    const estime = (nb, cote, mode, graine) => {
      const C = centres(nb, cote, mode, graine), n = compte(C, cote);
      return [n, Math.round(n / (nb * cote * cote) * AIRE)];
    };
    Bio.simu(r, {
      nom: ['Un pré de 10 m sur 10 m, et un nombre de plantes que tu ne connais pas : pose des quadrats, et compare ton estimation au vrai nombre', 'A meadow 10 m by 10 m, holding a number of plants you do not know: lay quadrats, and compare your estimate with the true number'],
      taille: [20, 8.8], tel: [11.2, 13.2],
      reglages: [
        { id: 'n', nom: ['Nombre de quadrats', 'Number of quadrats'], min: 1, max: 20, pas: 1, v: 4, lu: q => [String(q), String(q)] },
        { id: 'c', nom: ['Côté du quadrat', 'Side of the quadrat'], min: .5, max: 2, pas: .5, v: 1, lu: q => [q + ' m', q + ' m'] }
      ],
      choix: [{ id: 'm', nom: ['Où les poser', 'Where to lay them'], options: [['au hasard', 'at random'], ['là où ça pousse bien', 'where it grows well']], v: 0 }],
      repart: ['n', 'c', 'm'],
      boutons: [{ id: 'tirer', nom: ['poser les quadrats ailleurs', 'lay the quadrats elsewhere'], fort: 1, fait: (E) => { E.graine = (E.graine + 1) % 40; } }],
      recommencer: true,
      etat: () => ({ graine: 1 }),
      dessin: (t, V, E) => {
        const v = D.v, _ = Bio._;
        Nat.bande(D.bords.h, D.bords.b, ['#f6f8f4', '#e9ece3']);
        const cx = v ? 0 : -5.6, cy = v ? 2.6 : .2, cote = v ? 7.6 : 7.4;
        const X = x => cx + (x / COTE - .5) * cote, Y = y => cy + (y / COTE - .5) * cote;
        D.plaque(cx, cy, cote, cote, '#eef4e6', .95, .16);
        const C = centres(V.n, V.c, V.m, E.graine);
        const dedans = p => C.some(([qx, qy]) => Math.abs(p[0] - qx) <= V.c / 2 && Math.abs(p[1] - qy) <= V.c / 2);
        PLANTES.forEach(p => D.ball_([X(p[0]), Y(p[1])], cote * .0075, dedans(p) ? '#1d5c33' : ['#e8b920', '#8fa98a', '#c47fa8', '#5f8f49'][p[2]], dedans(p) ? 1 : .55));
        C.forEach(([qx, qy]) => ECcadre(X(qx), Y(qy), V.c / COTE * cote, V.c / COTE * cote, .95, '#b24a2e', .055));
        D.pill(_('le pré, vu d’en haut : 10 m × 10 m', 'the meadow from above: 10 m × 10 m'), cx, cy + cote / 2 + (v ? .5 : .55), { al: 1, size: v ? .30 : .40, bg: '#ffffff', fg: '#3b4650' });
        const [n, est] = estime(V.n, V.c, V.m, E.graine);
        const nx = v ? 0 : 5.8, ny = v ? -2.6 : 3.4, pw = v ? 9.8 : 7.6, pas = v ? 1.1 : 1.4;
        [[_('plantes comptées', 'plants counted'), String(n), '#1f3f9e'],
        [_('surface regardée', 'area looked at'), (V.n * V.c * V.c).toFixed(2).replace('.', _(',', '.')) + ' m²', '#4a2a94'],
        [_('ton estimation', 'your estimate'), String(est), Math.abs(est - 300) <= 30 ? '#1d5c33' : Math.abs(est - 300) <= 75 ? '#6d4800' : '#8f1f1b']].forEach(([s2, val, cc], i) => {
          const y = ny - i * pas;
          D.plaque(nx, y, pw, v ? 1.0 : 1.2, '#ffffff', .92, .22);
          D.big(s2, nx - pw / 2 + .35, y - (v ? .12 : .14), v ? .32 : .40, 1, { c: '#3b4650', w: 600, al: 'left' });
          D.big(val, nx + pw / 2 - .35, y - (v ? .14 : .16), v ? .42 : .52, 1, { c: cc, w: 700, al: 'right' });
        });
        const g = D.graphe(v ? { x: 0, y: -5.0, w: 9.6, h: 1.9, xmin: 1, xmax: 20, ymin: 0, ymax: 700, xs: [1, 10, 20], ys: [0, 300, 600], size: .30, xt: _('quadrats', 'quadrats'), yt: _('estimation', 'estimate') }
          : { x: 5.8, y: -2.1, w: 7.6, h: 2.3, xmin: 1, xmax: 20, ymin: 0, ymax: 700, xs: [1, 5, 10, 15, 20], ys: [0, 300, 600], size: .34, xt: _('nombre de quadrats', 'number of quadrats'), yt: _('estimation', 'estimate') });
        g.axes(1);
        g.trace([[1, 300], [20, 300]], '#9fb0bb', 1e9, .9);
        g.trace(Array.from({ length: 20 }, (_2, i) => [i + 1, Math.min(700, estime(i + 1, V.c, V.m, E.graine)[1])]), V.m ? '#b23a2e' : '#2a6fb0', 1e9, 1);
        D.ball(V.m ? '#b23a2e' : '#2a6fb0', ...g.P(V.n, Math.min(700, est)), .16, 1);
      },
      dit: (V, E) => {
        const [n, est] = estime(V.n, V.c, V.m, E.graine), ecart = Math.round((est - 300) / 3);
        const fr = V.n + (V.n > 1 ? ' quadrats de ' : ' quadrat de ') + V.c + ' m de côté : ' + n + ' plantes comptées, donc une estimation de ' + est + ' plantes. Le pré en contient vraiment 300, soit un écart de ' + (ecart >= 0 ? '+' : '') + ecart + ' %. '
          + (V.m ? 'Les quadrats sont tous posés sur le coin le plus fourni : l’estimation reste trop haute, même avec beaucoup de quadrats.' : 'Au hasard, l’estimation se resserre autour du vrai nombre quand tu ajoutes des quadrats.');
        const en = V.n + (V.n > 1 ? ' quadrats of ' : ' quadrat of ') + V.c + ' m: ' + n + (n > 1 ? ' plants counted' : ' plant counted') + ', so an estimate of ' + est + ' plants. The meadow really holds 300, a gap of ' + (ecart >= 0 ? '+' : '') + ecart + '%. '
          + (V.m ? 'The quadrats all land on the fullest corner: the estimate stays too high, even with many quadrats.' : 'At random, the estimate tightens around the true number as you add quadrats.');
        return [fr, en];
      },
      essais: [
        { nom: 'one random quadrat', regle: { n: 1, c: 1, m: 0 }, avance: 2 },
        { nom: 'sixteen random quadrats', regle: { n: 16, c: 1, m: 0 }, avance: 2 },
        { nom: 'sixteen chosen quadrats', regle: { n: 16, c: 1, m: 1 }, avance: 2 },
        { nom: 'four big quadrats', regle: { n: 4, c: 2, m: 0 }, bouton: 0, avance: 2 }
      ]
    });
  },

  /* mark a few fish, let them mix, catch again */
  recapture(r) {
    const VRAI = 36;
    /* a deterministic second catch: the fish are shuffled with the seed, the first C are caught */
    const peche = (C, graine) => Array.from({ length: VRAI }, (_, i) => [i, hasard(graine * 131 + i * 17 + 3)]).sort((a, b) => a[1] - b[1]).slice(0, C).map(q => q[0]);
    const compte = (M, C, graine) => peche(C, graine).filter(i => i < M).length;
    const place = i => [(i % 6) + .5, Math.floor(i / 6) + .5];
    Bio.simu(r, {
      nom: ['Un étang et ses crapets : tu en marques quelques-uns, tu les relâches, puis tu repêches. Le nombre de marqués repêchés donne la population', 'A pond and its sunfish: you mark a few, let them go, then catch again. The number of marked fish caught gives the population'],
      taille: [20, 8.8], tel: [11.2, 13.2],
      reglages: [
        { id: 'M', nom: ['Poissons marqués', 'Fish marked'], min: 4, max: 24, pas: 2, v: 12, lu: q => [String(q), String(q)] },
        { id: 'C', nom: ['Poissons repêchés', 'Fish caught again'], min: 4, max: 24, pas: 2, v: 12, lu: q => [String(q), String(q)] }
      ],
      repart: ['M', 'C'],
      boutons: [{ id: 'encore', nom: ['repêcher une autre fois', 'catch again another time'], fort: 1, fait: (E) => { E.graine = (E.graine + 1) % 40; } }],
      recommencer: true,
      etat: () => ({ graine: 1 }),
      dessin: (t, V, E) => {
        const v = D.v, _ = Bio._;
        Nat.bande(D.bords.h, D.bords.b, ['#f3f7f8', '#e6eef1']);
        const px = v ? 0 : -5.6, py = v ? 2.6 : .4, pw = v ? 9.8 : 11.6, ph = v ? 5.6 : 6.4;
        D.ligne(ECcercle(px, py, pw / 2, ph / 2, 30), sombre('#8fb8d8', .25), .07, .9, { ferme: 1, plein: '#8fb8d8' });
        const pris = peche(V.C, E.graine);
        for (let i = 0; i < VRAI; i++) {
          const [u, w] = place(i);
          const x = px + (u / 6 - .5) * pw * .82 + Math.sin(t * .5 + i * 1.3) * (v ? .12 : .16);
          const y = py + (w / 6 - .5) * ph * .82 + Math.cos(t * .4 + i * 2.1) * (v ? .10 : .14);
          const marque = i < V.M, repeche = pris.includes(i);
          ECpoisson(x, y, v ? .85 : 1.0, repeche ? 1 : .40, marque ? '#6f8fa8' : '#86a3b8', marque ? 1 : 0, Math.sin(t * .35 + i) * .14);
          if (repeche) D.ligne(ECcercle(x, y, v ? .54 : .64, v ? .33 : .39, 18), '#1f3f9e', .05, .8, { ferme: 1 });
        }
        D.pill(_('les poissons entourés sont ceux de la deuxième pêche', 'the circled fish are the second catch'), px, py + ph / 2 + (v ? .5 : .55), { al: 1, size: v ? .28 : .38, bg: '#ffffff', fg: '#3b4650' });
        const R = compte(V.M, V.C, E.graine), est = R ? Math.round(V.M * V.C / R) : 0;
        const nx = v ? 0 : 5.8, ny = v ? -2.6 : 3.4, pw2 = v ? 9.8 : 7.6, pas = v ? 1.1 : 1.4;
        [[_('marqués repêchés', 'marked ones caught'), String(R), R ? '#1f3f9e' : '#8f1f1b'],
        [_('ton estimation', 'your estimate'), R ? String(est) : _('impossible', 'impossible'), !R ? '#8f1f1b' : Math.abs(est - VRAI) <= 6 ? '#1d5c33' : Math.abs(est - VRAI) <= 14 ? '#6d4800' : '#8f1f1b'],
        [_('le vrai nombre', 'the true number'), String(VRAI), '#4a2a94']].forEach(([s2, val, cc], i) => {
          const y = ny - i * pas;
          D.plaque(nx, y, pw2, v ? 1.0 : 1.2, '#ffffff', .92, .22);
          D.big(s2, nx - pw2 / 2 + .35, y - (v ? .12 : .14), v ? .32 : .40, 1, { c: '#3b4650', w: 600, al: 'left' });
          D.big(val, nx + pw2 / 2 - .35, y - (v ? .14 : .16), v ? .42 : .52, 1, { c: cc, w: 700, al: 'right' });
        });
        const g = D.graphe(v ? { x: 0, y: -5.0, w: 9.6, h: 1.9, xmin: 4, xmax: 24, ymin: 0, ymax: 110, xs: [4, 14, 24], ys: [0, 36, 100], size: .30, xt: _('marqués', 'marked'), yt: _('estimation', 'estimate') }
          : { x: 5.8, y: -2.1, w: 7.6, h: 2.3, xmin: 4, xmax: 24, ymin: 0, ymax: 110, xs: [4, 9, 14, 19, 24], ys: [0, 36, 72, 108], size: .34, xt: _('poissons marqués', 'fish marked'), yt: _('estimation', 'estimate') });
        g.axes(1);
        g.trace([[4, VRAI], [24, VRAI]], '#9fb0bb', 1e9, .9);
        const SUITE = [];
        for (let m = 4; m <= 24; m += 2) { const rr = compte(m, V.C, E.graine); if (rr) SUITE.push([m, Math.min(110, Math.round(m * V.C / rr))]); }
        g.trace(SUITE, '#2a6fb0', 1e9, 1);
        if (R) D.ball('#2a6fb0', ...g.P(V.M, Math.min(110, est)), .16, 1);
      },
      dit: (V, E) => {
        const R = compte(V.M, V.C, E.graine), est = R ? Math.round(V.M * V.C / R) : 0;
        if (!R) return ['Aucun poisson marqué dans la deuxième pêche : le calcul est impossible, parce qu’on diviserait par zéro. Marque plus de poissons, ou repêches-en davantage.', 'Not one marked fish in the second catch: the calculation is impossible, because you would divide by zero. Mark more fish, or catch more of them.'];
        return [V.M + ' marqués, ' + V.C + ' repêchés, dont ' + R + (R > 1 ? ' marqués : ' : ' marqué : ') + V.M + ' × ' + V.C + ' ÷ ' + R + ' ≈ ' + est + ' poissons. L’étang en contient 36. ' + (V.M <= 8 ? 'Avec si peu de marqués, un poisson de plus ou de moins change l’estimation du tout au tout.' : 'Plus tu marques de poissons, plus l’estimation se tient près du vrai nombre.'),
          V.M + ' marked, ' + V.C + ' caught, ' + R + ' of them marked: ' + V.M + ' × ' + V.C + ' ÷ ' + R + ' ≈ ' + est + ' fish. The pond holds 36. ' + (V.M <= 8 ? 'With so few marked, one fish more or less swings the estimate completely.' : 'The more fish you mark, the closer the estimate stays to the true number.')];
      },
      essais: [
        { nom: 'few marked, few caught', regle: { M: 4, C: 4 }, avance: 2 },
        { nom: 'half the pond marked', regle: { M: 18, C: 18 }, avance: 2 },
        { nom: 'many marked, few caught', regle: { M: 24, C: 4 }, avance: 2 },
        { nom: 'another draw', regle: { M: 12, C: 12 }, bouton: 0, avance: 2 }
      ]
    });
  }
};
