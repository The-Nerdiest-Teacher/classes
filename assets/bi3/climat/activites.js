/* two simulations: the climate band that moves north, and the spring that comes earlier. CMcercle, CMforme, CMarbre, CMoiseau, CMchenille and CMthermo are in film.js */
const ACTIVITES = {
  /* the climate band moves north: does the species catch up? */
  remonte(r) {
    const ANS = 80, PAR_DEGRE = 150, LARGE = 400;        /* km a degree, and the width of the band */
    const mesure = (rc, vi, co) => {
      const bande = rc * PAR_DEGRE;                       /* how far the band has moved, in km */
      const espece = vi * (ANS / 10) * (co ? 1 : .45);    /* how far the species has moved */
      const ecart = Math.max(0, bande - espece);
      return { bande, espece, ecart, reste: Math.max(0, (LARGE - ecart)) / LARGE };
    };
    Bio.simu(r, {
      nom: ['En 80 ans, la bande de climat qui convient à une espèce remonte vers le nord. Ici, on compte 150 km par degré : l’espèce la rattrape, ou elle ne la rattrape pas', 'In 80 years, the band of climate that suits a species moves north. Here we count 150 km a degree: the species catches up with it, or it does not'],
      taille: [20, 8.8], tel: [11.2, 13.2],
      reglages: [
        { id: 'rc', nom: ['Réchauffement en 80 ans', 'Warming over 80 years'], min: .5, max: 4, pas: .5, v: 2, lu: q => [q.toFixed(1).replace('.', ',') + ' °C', q.toFixed(1) + ' °C'] },
        { id: 'vi', nom: ['Vitesse de l’espèce', 'Speed of the species'], min: 0, max: 60, pas: 10, v: 20, lu: q => [q + ' km par décennie', q + ' km a decade'] }
      ],
      choix: [{ id: 'co', nom: ['Le paysage', 'The landscape'], options: [['coupé en morceaux', 'cut into pieces'], ['relié par des corridors', 'linked by corridors']], v: 0 }],
      recommencer: true,
      etat: () => ({}),
      dessin: (t, V, E) => {
        const v = D.v, _ = Bio._, M = mesure(V.rc, V.vi, V.co);
        Nat.bande(D.bords.h, D.bords.b, ['#f7f6f2', '#e9ece6']);
        const cx = v ? 0 : -5.8, cy = v ? 3.4 : 0, cw = v ? 8.8 : 8.4, ch = v ? 5.4 : 7.6;
        const ECH = ch * .60 / 800;                        /* 800 km fill most of the map */
        CMcarte(cx, cy, cw, ch, 1);
        const y0 = cy - ch * .22;                          /* where the band starts */
        const yb = y0 + M.bande * ECH, ye = y0 + M.espece * ECH, dy = LARGE * ECH / 2;
        D.ligne([[cx - cw * .42, y0 - dy], [cx + cw * .42, y0 - dy], [cx + cw * .42, y0 + dy], [cx - cw * .42, y0 + dy]], '#9fb0bb', .05, .8, { ferme: 1, tirets: 1 });
        D.ligne([[cx - cw * .42, yb - dy], [cx + cw * .42, yb - dy], [cx + cw * .42, yb + dy], [cx - cw * .42, yb + dy]], sombre('#8fbb6a', .25), .04, .8, { ferme: 1, plein: '#b6d79a' });
        if (M.bande * ECH > .9) D.big(_('la bande au départ', 'the band at the start'), cx + cw * .20, y0 - .12, v ? .28 : .32, .8, { c: '#6b7680', w: 600 });
        D.big(_('la bande en 2100', 'the band in 2100'), cx + cw * .20, yb - .12, v ? .30 : .34, .95, { c: '#2f5a22', w: 700 });
        if (M.bande * ECH > .3) D.arrow(cx + cw * .40, y0 + .15, cx + cw * .40, yb - .15, .9, '#8f1f1b', .09);
        CMarbre(cx - cw * .30, ye - .35, v ? 1.2 : 1.4, 1, M.reste > .35 ? '#3f7a3c' : '#9a8f6a', 1);
        CMoiseau(cx - cw * .11, ye + .30, v ? .85 : 1.0, 1, M.reste > .35 ? '#2a6fb0' : '#9aa7b2');
        D.pill(_('l’espèce', 'the species'), cx - cw * .24, ye - (v ? 1.0 : 1.1), { al: .95, size: v ? .28 : .34, bg: '#ffffff', fg: '#3b4650' });
        D.pill(_('le nord', 'north'), cx, cy + ch / 2 - (v ? .35 : .4), { al: .85, size: v ? .26 : .32, bg: '#ffffff', fg: '#3b4650' });
        const nx = v ? 0 : 5.8, ny = v ? -.6 : 3.4, pw = v ? 9.8 : 7.6, dec = v ? 1.05 : 1.4;
        [[_('la bande a monté de', 'the band moved'), Math.round(M.bande) + ' km', '#1f3f9e'],
        [_('l’espèce a suivi de', 'the species followed'), Math.round(M.espece) + ' km', '#1d5c33'],
        [_('elle reste au bon climat', 'still in suitable climate'), Math.round(M.reste * 100) + ' %', M.reste > .6 ? '#1d5c33' : M.reste > .25 ? '#6d4800' : '#8f1f1b']].forEach(([s2, val, cc], i) => {
          const y = ny - i * dec;
          D.plaque(nx, y, pw, v ? 1.0 : 1.2, '#ffffff', .92, .22);
          D.big(s2, nx - pw / 2 + .35, y - (v ? .12 : .14), v ? .32 : .40, 1, { c: '#3b4650', w: 600, al: 'left' });
          D.big(val, nx + pw / 2 - .35, y - (v ? .14 : .16), v ? .42 : .52, 1, { c: cc, w: 700, al: 'right' });
        });
        const g = D.graphe(v ? { x: 0, y: -4.5, w: 9.6, h: 1.4, xmin: .5, xmax: 4, ymin: 0, ymax: 105, xs: [1, 2, 3, 4], ys: [0, 50, 100], size: .30, xt: _('réchauffement (°C)', 'warming (°C)'), yt: _('au bon climat (%)', 'in suitable climate (%)') }
          : { x: 5.8, y: -2.1, w: 7.6, h: 2.3, xmin: .5, xmax: 4, ymin: 0, ymax: 105, xs: [1, 2, 3, 4], ys: [0, 50, 100], size: .34, xt: _('réchauffement (°C)', 'warming (°C)'), yt: _('au bon climat (%)', 'in suitable climate (%)') });
        g.axes(1);
        g.trace(Array.from({ length: 36 }, (_2, i) => { const q = .5 + i * .1; return [q, mesure(q, V.vi, 1).reste * 100]; }), '#9fb0bb', 1e9, .9);
        g.trace(Array.from({ length: 36 }, (_2, i) => { const q = .5 + i * .1; return [q, mesure(q, V.vi, V.co).reste * 100]; }), '#2e7d46', 1e9, 1);
        D.ball('#2e7d46', ...g.P(V.rc, M.reste * 100), .16, 1);
      },
      dit: (V) => {
        const M = mesure(V.rc, V.vi, V.co), pc = Math.round(M.reste * 100);
        const fr = 'Avec ' + V.rc.toFixed(1).replace('.', ',') + ' °C en 80 ans, la bande de climat monte de ' + Math.round(M.bande) + ' km. L’espèce avance de ' + Math.round(M.espece) + ' km' + (V.co ? ', aidée par les corridors' : ', freinée par un paysage coupé') + ' : elle reste ' + Math.round(M.ecart) + ' km derrière, et ' + pc + ' % de son aire est encore au bon climat. '
          + (pc === 0 ? 'Ici, elle a perdu toute sa zone : c’est une extinction locale.' : pc < 40 ? 'En dessous de la moitié, la population fond vite.' : 'Essaie 4 °C, ou une espèce plus lente, comme un arbre.');
        const en = 'With ' + V.rc.toFixed(1) + ' °C over 80 years, the climate band moves up ' + Math.round(M.bande) + ' km. The species advances ' + Math.round(M.espece) + ' km' + (V.co ? ', helped by corridors' : ', held back by a cut-up landscape') + ': it stays ' + Math.round(M.ecart) + ' km behind, and ' + pc + '% of its range is still in suitable climate. '
          + (pc === 0 ? 'Here it has lost its whole zone: that is a local extinction.' : pc < 40 ? 'Below half, the population melts away fast.' : 'Try 4 °C, or a slower species, such as a tree.');
        return [fr, en];
      },
      essais: [
        { nom: 'a slow warming, a fast species', regle: { rc: 1, vi: 40, co: 1 }, avance: 2 },
        { nom: 'a fast warming, a slow species', regle: { rc: 4, vi: 10, co: 0 }, avance: 2 },
        { nom: 'the same, with corridors', regle: { rc: 4, vi: 10, co: 1 }, avance: 2 },
        { nom: 'a tree that cannot move', regle: { rc: 3, vi: 0, co: 1 }, avance: 2 }
      ]
    });
  },

  /* spring comes earlier: is there food left at hatching? */
  printemps(r) {
    const PIC = 34, LC = 7, LO = 5.5;                      /* day of the caterpillar peak, and the widths */
    const mesure = (rc, oi) => {
      const chen = PIC - 6.0 * rc;                         /* caterpillars follow the temperature */
      const oiseau = PIC - (oi ? 4.0 : 1.5) * rc;          /* a resident follows it in part, a migrant hardly at all */
      const ecart = oiseau - chen;
      const part = Math.exp(-(ecart * ecart) / (2 * (LC * LC + LO * LO) / 2));
      return { chen, oiseau, ecart, part };
    };
    Bio.simu(r, {
      nom: ['Les chenilles suivent la température, et leur pic ne dure qu’une ou deux semaines. Les oisillons, eux, éclosent à la date que leurs parents ont choisie au départ', 'Caterpillars follow the temperature, and their peak lasts only a week or two. The chicks hatch on the date their parents settled on at the start'],
      taille: [20, 8.8], tel: [11.2, 13.2],
      reglages: [
        { id: 'rc', nom: ['Printemps plus doux de', 'Spring warmer by'], min: 0, max: 4, pas: .5, v: 2, lu: q => [q.toFixed(1).replace('.', ',') + ' °C', q.toFixed(1) + ' °C'] }
      ],
      choix: [{ id: 'oi', nom: ['L’oiseau', 'The bird'], options: [['un migrateur d’Afrique', 'a migrant from Africa'], ['un oiseau qui reste ici', 'a bird that stays here']], v: 0 }],
      recommencer: true,
      etat: () => ({}),
      dessin: (t, V, E) => {
        const v = D.v, _ = Bio._, M = mesure(V.rc, V.oi), pc = Math.round(M.part * 100);
        Nat.bande(D.bords.h, D.bords.b, ['#f7f6f2', '#e9ece6']);
        const gx = v ? 0 : -5.6, gy = v ? 3.6 : .9, gw = v ? 9.6 : 10.2, gh = v ? 5.0 : 6.6;
        D.plaque(gx, gy, gw, gh, '#ffffff', .92, .16);
        const g = D.graphe({ x: gx, y: gy - (v ? .3 : .35), w: gw - (v ? 1.5 : 1.8), h: gh - (v ? 1.5 : 1.8), xmin: 0, xmax: 60, ymin: 0, ymax: 1.25, xs: [0, 15, 30, 45, 60], ys: [], size: v ? .30 : .34, xt: _('jour du printemps', 'day of spring') });
        g.axes(1);
        const cloche = (c0, l) => Array.from({ length: 61 }, (_2, i) => [i, Math.exp(-Math.pow((i - c0) / l, 2))]);
        g.trace(cloche(M.chen, LC), '#6a9a3a', 1e9, 1);
        g.trace(cloche(M.oiseau, LO), '#2a6fb0', 1e9, 1);
        CMchenille(...g.P(M.chen, 1.12), v ? .9 : 1.1, 1);
        CMoiseau(...g.P(M.oiseau, 1.12), v ? .9 : 1.1, 1, '#2a6fb0');
        D.big(_('les chenilles', 'the caterpillars'), ...g.P(Math.max(7, M.chen - 15), .55), v ? .28 : .34, 1, { c: '#4b7a22', w: 700 });
        D.big(_('les oisillons', 'the chicks'), ...g.P(Math.min(54, M.oiseau + 15), .55), v ? .28 : .34, 1, { c: '#1f3f9e', w: 700 });
        if (Math.abs(M.ecart) > .6) D.arrow(...g.P(M.chen, .22), ...g.P(M.oiseau, .22), .95, '#8f1f1b', .08);
        const nx = v ? 0 : 5.8, ny = v ? -.6 : 3.4, pw = v ? 9.8 : 7.6, dec = v ? 1.05 : 1.4;
        [[_('le pic des chenilles', 'the caterpillar peak'), _('jour ', 'day ') + Math.round(M.chen), '#1d5c33'],
        [_('l’éclosion des oisillons', 'the chicks hatch'), _('jour ', 'day ') + Math.round(M.oiseau), '#1f3f9e'],
        [_('nourriture au nid', 'food at the nest'), pc + ' %', pc > 70 ? '#1d5c33' : pc > 35 ? '#6d4800' : '#8f1f1b']].forEach(([s2, val, cc], i) => {
          const y = ny - i * dec;
          D.plaque(nx, y, pw, v ? 1.0 : 1.2, '#ffffff', .92, .22);
          D.big(s2, nx - pw / 2 + .35, y - (v ? .12 : .14), v ? .32 : .40, 1, { c: '#3b4650', w: 600, al: 'left' });
          D.big(val, nx + pw / 2 - .35, y - (v ? .14 : .16), v ? .42 : .52, 1, { c: cc, w: 700, al: 'right' });
        });
        const gr = D.graphe(v ? { x: 0, y: -4.5, w: 9.6, h: 1.4, xmin: 0, xmax: 4, ymin: 0, ymax: 105, xs: [0, 2, 4], ys: [0, 50, 100], size: .30, xt: _('printemps plus doux (°C)', 'spring warmer by (°C)'), yt: _('nourriture (%)', 'food (%)') }
          : { x: 5.8, y: -2.1, w: 7.6, h: 2.3, xmin: 0, xmax: 4, ymin: 0, ymax: 105, xs: [0, 1, 2, 3, 4], ys: [0, 50, 100], size: .34, xt: _('printemps plus doux (°C)', 'spring warmer by (°C)'), yt: _('nourriture au nid (%)', 'food at the nest (%)') });
        gr.axes(1);
        gr.trace(Array.from({ length: 41 }, (_2, i) => [i * .1, mesure(i * .1, 1).part * 100]), '#9fb0bb', 1e9, .9);
        gr.trace(Array.from({ length: 41 }, (_2, i) => [i * .1, mesure(i * .1, V.oi).part * 100]), '#b23a2e', 1e9, 1);
        D.ball('#b23a2e', ...gr.P(V.rc, M.part * 100), .16, 1);
      },
      dit: (V) => {
        const M = mesure(V.rc, V.oi), pc = Math.round(M.part * 100), j = Math.round(Math.abs(M.ecart));
        const qui = V.oi ? 'L’oiseau qui reste ici sent le printemps doux et pond plus tôt' : 'Le migrateur part d’Afrique à la même date';
        const fr = 'Avec un printemps plus doux de ' + V.rc.toFixed(1).replace('.', ',') + ' °C, le pic des chenilles avance au jour ' + Math.round(M.chen) + '. ' + qui + ' : ses oisillons éclosent au jour ' + Math.round(M.oiseau) + ', soit ' + j + (j > 1 ? ' jours' : ' jour') + ' après le pic. Il reste ' + pc + ' % de la nourriture au nid. '
          + (pc > 85 ? 'Ici, le décalage ne coûte presque rien.' : pc < 40 ? 'À ce point, la plupart des oisillons ne seront pas élevés.' : 'Compare avec l’autre oiseau, au même réchauffement.');
        const en = 'With a spring ' + V.rc.toFixed(1) + ' °C milder, the caterpillar peak moves to day ' + Math.round(M.chen) + '. ' + (V.oi ? 'The bird that stays here feels the mild spring and lays earlier' : 'The migrant leaves Africa on the same date') + ': its chicks hatch on day ' + Math.round(M.oiseau) + ', that is ' + j + (j > 1 ? ' days' : ' day') + ' after the peak. ' + pc + '% of the food is left at the nest. '
          + (pc > 85 ? 'Here the mismatch costs almost nothing.' : pc < 40 ? 'At this point, most chicks will not be raised.' : 'Compare with the other bird, at the same warming.');
        return [fr, en];
      },
      essais: [
        { nom: 'no warming', regle: { rc: 0, oi: 0 }, avance: 2 },
        { nom: 'a migrant, 2 degrees', regle: { rc: 2, oi: 0 }, avance: 2 },
        { nom: 'a resident, 2 degrees', regle: { rc: 2, oi: 1 }, avance: 2 },
        { nom: 'a migrant, 4 degrees', regle: { rc: 4, oi: 0 }, avance: 2 }
      ]
    });
  }
};
