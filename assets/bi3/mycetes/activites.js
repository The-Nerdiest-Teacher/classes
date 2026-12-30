/* two simulations: a dead log colonized and decomposed by a mycelium, and two seedlings with and without a mycorrhizal partner. MYreseau, MYfils, MYchampi and MYracine are in film.js */
const ACTIVITES = {
  /* a log on the forest floor. Humidity and temperature set the speed; the mycelium spreads first, then the mass falls, and mushrooms come out when the mycelium is well established and the wood is damp. */
  bois(r) {
    const MOIS = 3;                                        /* simulated months per real second */
    const vitesse = (H, T) => cl((H - 20) / 60) * Math.pow(2, (T - 20) / 10);
    Bio.simu(r, {
      nom: ['Un tronc mort sur le sol de la forêt : le mycélium le colonise, le bois perd sa masse, et des champignons sortent quand il fait assez humide', 'A dead log on the forest floor: the mycelium colonizes it, the wood loses mass, and mushrooms come out when it is damp enough'],
      taille: [20, 8.8], tel: [11.2, 13.2],
      reglages: [
        { id: 'H', nom: ['Humidité du bois', 'Humidity of the wood'], min: 10, max: 95, pas: 5, v: 70, lu: q => [q + ' %', q + '%'] },
        { id: 'T', nom: ['Température', 'Temperature'], min: 0, max: 30, pas: 1, v: 18, lu: q => [q + ' °C', q + ' °C'] }
      ],
      choix: [{ id: 'm', nom: ['Les mycètes', 'The fungi'], options: [['sont là', 'are there'], ['sont absents', 'are absent']], v: 0 }],
      recommencer: true, avance: 0,
      essais: [
        { nom: 'damp and warm', regle: { H: 85, T: 24, m: 0 }, avance: 20 },
        { nom: 'dry', regle: { H: 25, T: 24, m: 0 }, avance: 20 },
        { nom: 'cold', regle: { H: 85, T: 3, m: 0 }, avance: 20 },
        { nom: 'no fungi', regle: { H: 85, T: 24, m: 1 }, avance: 20 }
      ],
      etat: V => ({ t: 0, c: 0, mas: 1, ch: 0, G: [[0, 100]] }),
      pas: (dt, V, E) => {
        if (E.t >= 60) return;
        const h = Math.min(.5, dt) * MOIS, vi = V.m === 1 ? 0 : vitesse(V.H, V.T);
        E.t = Math.min(60, E.t + h);
        E.c = cl(E.c + .30 * vi * h);
        E.mas = Math.max(.08, E.mas - E.mas * .022 * vi * E.c * h);
        const fruit = (E.c > .55 && V.H >= 55 && V.T >= 6 && V.m === 0) ? cl((E.c - .55) / .35) : 0;
        E.ch += (fruit - E.ch) * Math.min(1, h * .5);
        if (E.t - (E.G[E.G.length - 1][0]) >= .5) E.G.push([E.t, E.mas * 100]);
      },
      dessin: (t, V, E) => {
        const v = D.v, _ = Bio._, B = D.bords;
        Nat.bande(B.h, B.b, ['#eef2e6', '#e3ead6'], 1);
        const sy = v ? 3.2 : -1.1;                          /* the ground line */
        D.plaque(v ? 0 : -5.0, sy - (v ? 1.2 : 1.6), v ? 11.2 : 9.6, v ? 2.4 : 3.2, '#8d7a5c', 1, .1);
        D.plaque(v ? 0 : -5.0, sy - (v ? .12 : .12), v ? 11.2 : 9.6, v ? .25 : .25, '#6f5e44', .5, .05);
        const cx = v ? 0 : -5.0, lw = v ? 3.6 : 3.4, hh = (v ? .85 : .95) * (.38 + .62 * E.mas);
        /* the mycelium inside the wood and in the soil under it */
        const R1 = MYreseau('b1', cx - lw * .8, sy + .5, .15, 1.5, 3, 2), R2 = MYreseau('b2', cx + lw * .6, sy + .5, 3.0, 1.5, 3, 5), R3 = MYreseau('b3', cx - .4, sy - .25, -1.45, v ? 1.0 : 1.3, 3, 9);
        MYfils(R3, E.c, .85, '#e7dcc6', .07);
        /* the log: a thick round line, greyer and thinner as it rots */
        const col = melange('#8a6a46', '#6b6358', 1 - E.mas);
        D.ligne([[cx - lw, sy + hh], [cx + lw, sy + hh]], col, hh * 2, 1);
        D.ligne([[cx - lw * .96, sy + hh + hh * .45], [cx + lw * .96, sy + hh + hh * .45]], clair(col, .22), hh * .5, .8);
        for (let i = -3; i <= 3; i++) D.ligne([[cx + i * lw * .3, sy + hh - hh * .7], [cx + i * lw * .3 + .18, sy + hh + hh * .75]], sombre(col, .25), .06, .45);
        MYovale(cx + lw, sy + hh, hh * .30, hh, '#b79a74', 1);
        for (let i = 0; i < 4; i++) MYovale(cx + lw + .02, sy + hh, hh * .30 * (1 - i * .22), hh * (1 - i * .22), i % 2 ? '#a6885f' : '#c6a87f', .9);
        MYfils(R1, E.c, .95, '#f6efe1', .08); MYfils(R2, E.c, .95, '#f6efe1', .08);
        /* what is left of the wood crumbles into the soil */
        if (E.mas < .5) for (let i = 0; i < 12; i++) { const a = hasard(i * 3) * 6.283; D.ball_([cx + Math.cos(a) * lw * .9, sy + .1 + hasard(i * 5) * .3], .09, '#6b5a42', (.5 - E.mas) * 1.4); }
        /* the mushrooms */
        if (E.ch > .02) { const n = 1 + Math.round(E.ch * 3); for (let i = 0; i < n; i++) { const u = (i + .5) / n, s = (v ? .9 : 1.05) * E.ch * (.6 + .5 * hasard(i * 7)); MYchampi(cx - lw * .75 + u * lw * 1.5, sy + hh * 2 - .05, s, { al: 1, points: i % 2 }); } }
        /* the numbers */
        const nx = v ? 0 : 5.6, ny = v ? .25 : 3.5, pw = v ? 9.8 : 7.8;
        const M = [[_('bois colonisé', 'wood colonized'), Math.round(E.c * 100) + ' %', '#1d5c33'],
          [_('masse du tronc', 'mass of the log'), Math.round(E.mas * 100) + ' %', E.mas < .5 ? '#8f1f1b' : '#8a5a00'],
          [_('temps écoulé', 'time gone by'), (E.t < 12 ? Math.round(E.t) + _(' mois', ' months') : (E.t / 12).toFixed(1).replace('.', _(',', '.')) + _(' ans', ' years')), '#1f3f9e']];
        M.forEach(([s2, val, c], i) => {
          const y = ny - i * (v ? 1.2 : 1.4);
          D.plaque(nx, y, pw, v ? 1.05 : 1.2, '#ffffff', .92, .22);
          D.big(s2, nx - pw / 2 + .35, y - (v ? .12 : .14), v ? .38 : .44, 1, { c: '#3b4650', w: 600, al: 'left' });
          D.big(val, nx + pw / 2 - .35, y - (v ? .14 : .16), v ? .52 : .60, 1, { c, w: 700, al: 'right' });
        });
        /* the graph of the mass */
        const g = D.graphe(v ? { x: 0, y: -4.2, w: 9.6, h: 2.6, xmin: 0, xmax: 60, ymin: 0, ymax: 100, xs: [0, 30, 60], ys: [0, 50, 100], size: .36, xt: _('mois', 'months') }
          : { x: 5.6, y: -2.1, w: 7.8, h: 2.3, xmin: 0, xmax: 60, ymin: 0, ymax: 100, xs: [0, 12, 24, 36, 48, 60], ys: [0, 50, 100], size: .38, xt: _('mois', 'months'), yt: _('masse (%)', 'mass (%)') });
        g.axes(1); g.trace(E.G, '#8a6a46', 1e9, 1);
        D.pill(V.m === 1 ? _('sans mycètes : rien ne décompose le bois', 'with no fungi: nothing breaks the wood down')
          : vitesse(V.H, V.T) < .12 ? _('trop sec ou trop froid : le bois pourrit très lentement', 'too dry or too cold: the wood rots very slowly')
          : E.ch > .2 ? _('le mycélium fructifie : voilà les champignons', 'the mycelium is fruiting: here are the mushrooms')
          : _('le mycélium traverse le bois', 'the mycelium is running through the wood'),
          cx, v ? 6.2 : -3.9, { al: 1, size: v ? .42 : .50, bg: '#e6ecd8', fg: '#2f4a1d' });
      },
      dit: (V, E) => {
        const vi = vitesse(V.H, V.T);
        if (V.m === 1) return ['Sans mycètes, le tronc garde sa masse : presque personne d’autre ne sait digérer la cellulose et la lignine du bois.', 'With no fungi, the log keeps its mass: almost nothing else can digest the cellulose and lignin of wood.'];
        if (vi < .12) return ['À ' + V.H + ' % d’humidité et ' + V.T + ' °C, le bois pourrit très lentement : il peut rester là des dizaines d’années.', 'At ' + V.H + '% humidity and ' + V.T + ' °C the wood rots very slowly: it can stay there for decades.'];
        const an = E.t / 12;
        return ['Après ' + an.toFixed(1).replace('.', ',') + ' an' + (an >= 2 ? 's' : '') + ', le tronc a perdu ' + Math.round((1 - E.mas) * 100) + ' % de sa masse' + (E.ch > .2 ? ', et le mycélium fait des champignons.' : '.'), 'After ' + an.toFixed(1) + ' year' + (an >= 2 ? 's' : '') + ', the log has lost ' + Math.round((1 - E.mas) * 100) + '% of its mass' + (E.ch > .2 ? ', and the mycelium is making mushrooms.' : '.')];
      }
    });
  },

  /* two seedlings, one with a mycorrhiza and one without, in a soil whose phosphorus you choose, with or without a drought */
  mycorhize(r) {
    const SEM = 2.5, GMAX = 1.9, COUT = .78, PORTEE = 4;    /* weeks a second, cm a week, the share the plant keeps, how much more soil the hyphae reach */
    const pousse = (P, avec, sec) => {
      const up = avec ? (PORTEE * P) / (PORTEE * P + 12) * COUT : P / (P + 12);
      return GMAX * up * (sec ? (avec ? .72 : .45) : 1);
    };
    Bio.simu(r, {
      nom: ['Deux semis dans le même sol : l’un a une mycorhize, l’autre non. Tu choisis le phosphore du sol et la sécheresse', 'Two seedlings in the same soil: one has a mycorrhiza, the other does not. You choose the phosphorus of the soil and the drought'],
      taille: [20, 8.8], tel: [11.2, 13.2],
      reglages: [{ id: 'P', nom: ['Phosphore du sol', 'Phosphorus of the soil'], min: 1, max: 40, pas: 1, v: 5, lu: q => [q + ' mg/kg', q + ' mg/kg'] }],
      choix: [{ id: 's', nom: ['L’eau', 'The water'], options: [['pluie normale', 'normal rain'], ['sécheresse', 'drought']], v: 0 }],
      recommencer: true, avance: 0,
      essais: [
        { nom: 'poor soil', regle: { P: 3, s: 0 }, avance: 10 },
        { nom: 'rich soil', regle: { P: 35, s: 0 }, avance: 10 },
        { nom: 'poor soil and drought', regle: { P: 3, s: 1 }, avance: 10 },
        { nom: 'rich soil and drought', regle: { P: 35, s: 1 }, avance: 10 }
      ],
      etat: V => ({ t: 0, a: 4, b: 4, A: [[0, 4]], Bc: [[0, 4]] }),
      pas: (dt, V, E) => {
        if (E.t >= 24) return;
        const h = Math.min(.5, dt) * SEM; E.t = Math.min(24, E.t + h);
        E.a += pousse(V.P, 1, V.s === 1) * h; E.b += pousse(V.P, 0, V.s === 1) * h;
        if (E.t - E.A[E.A.length - 1][0] >= .25) { E.A.push([E.t, E.a]); E.Bc.push([E.t, E.b]); }
      },
      dessin: (t, V, E) => {
        const v = D.v, _ = Bio._, B = D.bords, sec = V.s === 1;
        Nat.bande(B.h, B.b, sec ? ['#f6f0e0', '#efe6cf'] : ['#eaf1e4', '#dfe9d4'], 1);
        const sy = v ? 1.4 : .1;
        D.plaque(v ? 0 : -5.2, sy - (v ? 1.9 : 2.1), v ? 11.2 : 9.2, v ? 3.8 : 4.2, sec ? '#b79a6e' : '#8d7a5c', 1, .1);
        /* a dot of phosphorus for every few mg, so that a rich soil looks rich */
        for (let i = 0; i < 26; i++) { const u = hasard(i * 11), w2 = hasard(i * 7); if (u * 42 > V.P) continue; D.ball_([(v ? 0 : -5.2) + (w2 - .5) * (v ? 10.2 : 8.4), sy - .25 - hasard(i * 13) * (v ? 3.2 : 3.6)], .11, '#e0a93c', .9); }
        const plant = (x, h, avec, k) => {
          const hu = h / (v ? 13 : 17);                      /* cm to units */
          const P = MYracine(x, sy - .1, Math.min(v ? 2.6 : 3.0, hu * 1.1), 1, '#c9a97e', .20);
          if (avec) { const R = MYreseau('m' + k, x, sy - .5, -1.57, Math.min(2.4, hu * 1.0), 3, 21 + k); MYfils(R, 1, .95, '#f3ece0', .07);
            P.forEach(([px, py], i) => { if (i % 3) return; MYovale(px, py, .13, .13, '#f6efe1', .9); }); }
          D.ligne([[x, sy], [x + .04 * Math.sin(t * .6), sy + hu]], '#3f7a33', .16, 1);
          const np = Math.max(1, Math.round(hu * 1.5));
          for (let i = 0; i < np; i++) {
            const u = (i + 1) / (np + .4), y = sy + hu * u, l = .55 + .25 * u, c = sec ? '#8fa05a' : '#4a9142';
            [-1, 1].forEach(d => Nat.feuille(x + d * l * .52, y + (sec ? -.12 : .04), l, l * .46, d > 0 ? (sec ? -.45 : .18) : Math.PI - (sec ? -.45 : .18), { c, al: 1 }));
          }
          MYovale(x, sy + hu + .1, .14, .14, '#4a9142', .9);
          return hu;
        };
        const x1 = v ? -2.5 : -7.6, x2 = v ? 2.5 : -2.6;
        plant(x1, E.a, 1, 1); plant(x2, E.b, 0, 2);
        D.pill(_('avec une mycorhize', 'with a mycorrhiza'), x1, sy - (v ? 3.3 : 3.6), { al: 1, size: v ? .40 : .44, bg: '#e6ecd8', fg: '#2f4a1d' });
        D.pill(_('sans partenaire', 'with no partner'), x2, sy - (v ? 3.3 : 3.6), { al: 1, size: v ? .40 : .44, bg: '#efe6d8', fg: '#6a4a1d' });
        D.big(Math.round(E.a) + ' cm', x1, sy + E.a / (v ? 13 : 17) + (v ? .5 : .55), v ? .50 : .58, 1, { c: '#1d5c33', w: 700 });
        D.big(Math.round(E.b) + ' cm', x2, sy + E.b / (v ? 13 : 17) + (v ? .5 : .55), v ? .50 : .58, 1, { c: '#8a5a00', w: 700 });
        /* the graph of the two heights */
        const g = D.graphe(v ? { x: 0, y: -4.2, w: 9.6, h: 2.6, xmin: 0, xmax: 24, ymin: 0, ymax: 40, xs: [0, 12, 24], ys: [0, 20, 40], size: .36, xt: _('semaines', 'weeks') }
          : { x: 5.4, y: -.6, w: 8.4, h: 5.0, xmin: 0, xmax: 24, ymin: 0, ymax: 40, xs: [0, 6, 12, 18, 24], ys: [0, 10, 20, 30, 40], size: .40, xt: _('semaines', 'weeks'), yt: _('hauteur (cm)', 'height (cm)') });
        g.axes(1); g.trace(E.Bc, '#c98a1a', 1e9, 1); g.trace(E.A, '#2e7d46', 1e9, 1);
        const d = E.b > 0 ? (E.a / E.b - 1) * 100 : 0;
        D.pill(E.t < 1 ? _('au départ, les deux semis font 4 cm', 'at the start, both seedlings are 4 cm') : Math.abs(d) < 6 ? _(v ? 'les deux poussent pareil' : 'les deux poussent pareil : le partenaire coûte ce qu’il rapporte', v ? 'both grow the same' : 'both grow the same: the partner costs what it brings')
          : d > 0 ? _('le semis avec mycorhize a ' + Math.round(d) + ' % d’avance', 'the seedling with a mycorrhiza is ' + Math.round(d) + '% ahead')
          : _('le semis sans partenaire a ' + Math.round(-d) + ' % d’avance', 'the seedling with no partner is ' + Math.round(-d) + '% ahead'),
          v ? 0 : -5.2, v ? 6.1 : 3.8, { al: 1, size: v ? .42 : .50, bg: '#dbe6fb', fg: '#1f3f9e' });
      },
      dit: (V, E) => {
        const d = E.b > 0 ? (E.a / E.b - 1) * 100 : 0, sec = V.s === 1;
        if (E.t < 1) return ['Les deux semis partent à 4 cm. Lance la simulation pour voir lequel pousse le plus vite.', 'Both seedlings start at 4 cm. Run the simulation to see which one grows faster.'];
        if (V.P <= 8) return ['Dans un sol pauvre en phosphore (' + V.P + ' mg/kg), les hyphes fouillent un volume de terre bien plus grand que la racine : le semis avec mycorhize prend ' + Math.round(d) + ' % d’avance' + (sec ? ', et la sécheresse creuse encore l’écart.' : '.'), 'In a soil poor in phosphorus (' + V.P + ' mg/kg), the hyphae search a far bigger volume of soil than the root: the seedling with a mycorrhiza is ' + Math.round(d) + '% ahead' + (sec ? ', and the drought widens the gap.' : '.')];
        if (Math.abs(d) < 6) return ['Dans un sol riche (' + V.P + ' mg/kg), la racine seule trouve déjà assez de phosphore : le sucre versé au mycète coûte à peu près ce qu’il rapporte.', 'In a rich soil (' + V.P + ' mg/kg), the root alone already finds enough phosphorus: the sugar paid to the fungus costs about as much as it brings.'];
        return [(d > 0 ? 'Avec ' : 'Sans ') + 'partenaire, le semis mène de ' + Math.round(Math.abs(d)) + ' %. Plus le sol est riche, moins la mycorhize rapporte, parce que la plante paie toujours son sucre.', (d > 0 ? 'With ' : 'Without ') + 'a partner, the seedling leads by ' + Math.round(Math.abs(d)) + '%. The richer the soil, the less the mycorrhiza brings, because the plant always pays its sugar.'];
      }
    });
  }
};
