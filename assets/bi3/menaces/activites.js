/* two simulations: cutting a woodland into pieces, and a road beside a turtle wetland. MEarbre, MEroute, MEauto and MEtortue are in film.js */
const ACTIVITES = {
  /* the same forest, in one piece or in many */
  habitat(r) {
    const BORD = 100;                                  /* the interior starts 100 m from an edge */
    const mesure = (part, n) => {
      const aire = 100 * part / 100;                   /* hectares kept */
      const cote = Math.sqrt(aire * 10000 / (n * n));  /* side of one piece, in metres */
      const dedans = Math.max(0, cote - 2 * BORD);
      return { aire, cote, bordure: n * n * 4 * cote / 1000, interieur: n * n * dedans * dedans / 10000 };
    };
    Bio.simu(r, {
      nom: ['Cent hectares de forêt au départ : tu en gardes une partie, et tu la coupes en morceaux. La surface se voit tout de suite, l’intérieur du boisé beaucoup moins', 'A hundred hectares of forest to start: you keep part of it, and cut that into pieces. The area is easy to see, the woodland interior much less so'],
      taille: [20, 8.8], tel: [11.2, 13.2],
      reglages: [
        { id: 'p', nom: ['Forêt gardée', 'Forest kept'], min: 25, max: 100, pas: 25, v: 100, lu: q => [q + ' %', q + '%'] },
        { id: 'n', nom: ['Morceaux par côté', 'Pieces per side'], min: 1, max: 5, pas: 1, v: 1, lu: q => [q * q + (q > 1 ? ' morceaux' : ' morceau'), q * q + (q > 1 ? ' pieces' : ' piece')] }
      ],
      recommencer: true,
      etat: () => ({}),
      dessin: (t, V, E) => {
        const v = D.v, _ = Bio._, M = mesure(V.p, V.n);
        Nat.bande(D.bords.h, D.bords.b, ['#f6f6f2', '#eae9e2']);
        const cx = v ? 0 : -5.8, cy = v ? 3.6 : 0, cadre = v ? 5.4 : 8.0;
        D.plaque(cx, cy, cadre, cadre, '#e4ddc8', .9, .16);
        /* the pieces keep their true area; the gaps between them are the fragmentation */
        const ech = cadre * .72 / 1000;            /* a whole square kilometre fills most of the frame */
        const pas = cadre * .92 / V.n, taille = M.cote * ech, dd = Math.max(0, M.cote - 2 * BORD) * ech;
        for (let i = 0; i < V.n; i++) for (let j = 0; j < V.n; j++) {
          const x = cx - cadre * .46 + (i + .5) * pas, y = cy - cadre * .46 + (j + .5) * pas;
          D.plaque(x, y, taille, taille, '#9fc08a', .97, Math.min(.08, taille * .1));
          if (dd > .10) D.plaque(x, y, dd, dd, '#3f7a3c', .97, Math.min(.06, dd * .1));
          if (dd > 1.5) D.big(_('intérieur', 'interior'), x, y - .12, v ? .30 : .36, .95, { c: '#e8f3e0', w: 700 });
          if (dd > 1.5 && taille - dd > .9) D.big(_('bordure', 'edge'), x, y - (taille + dd) / 4 - .10, v ? .26 : .32, .95, { c: '#3b5230', w: 700 });
        }
        D.pill(_(V.n === 1 ? 'un seul morceau' : V.n * V.n + ' morceaux', V.n === 1 ? 'one piece' : V.n * V.n + ' pieces'), cx, cy - cadre / 2 - (v ? .5 : .55), { al: 1, size: v ? .30 : .40, bg: '#ffffff', fg: '#3b4650' });
        const nx = v ? 0 : 5.8, ny = v ? -.2 : 3.4, pw = v ? 9.8 : 7.6, dec = v ? 1.05 : 1.4;
        [[_('forêt gardée', 'forest kept'), M.aire.toFixed(0) + ' ha', '#1f3f9e'],
        [_('longueur de bordure', 'length of edge'), M.bordure.toFixed(1).replace('.', _(',', '.')) + ' km', '#6d4800'],
        [_('intérieur du boisé', 'woodland interior'), M.interieur.toFixed(M.interieur < 10 ? 1 : 0).replace('.', _(',', '.')) + ' ha', M.interieur > 40 ? '#1d5c33' : M.interieur > 10 ? '#6d4800' : '#8f1f1b']].forEach(([s2, val, cc], i) => {
          const y = ny - i * dec;
          D.plaque(nx, y, pw, v ? 1.0 : 1.2, '#ffffff', .92, .22);
          D.big(s2, nx - pw / 2 + .35, y - (v ? .12 : .14), v ? .32 : .40, 1, { c: '#3b4650', w: 600, al: 'left' });
          D.big(val, nx + pw / 2 - .35, y - (v ? .14 : .16), v ? .42 : .52, 1, { c: cc, w: 700, al: 'right' });
        });
        const g = D.graphe(v ? { x: 0, y: -4.4, w: 9.6, h: 1.9, xmin: 1, xmax: 5, ymin: 0, ymax: 70, xs: [1, 3, 5], ys: [0, 35, 70], size: .30, xt: _('morceaux par côté', 'pieces per side'), yt: _('intérieur (ha)', 'interior (ha)') }
          : { x: 5.8, y: -2.1, w: 7.6, h: 2.3, xmin: 1, xmax: 5, ymin: 0, ymax: 70, xs: [1, 2, 3, 4, 5], ys: [0, 35, 70], size: .34, xt: _('morceaux par côté', 'pieces per side'), yt: _('intérieur (ha)', 'interior (ha)') });
        g.axes(1);
        g.trace(Array.from({ length: 5 }, (_2, i) => [i + 1, mesure(100, i + 1).interieur]), '#9fb0bb', 1e9, .9);
        g.trace(Array.from({ length: 5 }, (_2, i) => [i + 1, mesure(V.p, i + 1).interieur]), '#2e7d46', 1e9, 1);
        D.ball('#2e7d46', ...g.P(V.n, M.interieur), .16, 1);
      },
      dit: (V) => {
        const M = mesure(V.p, V.n), M1 = mesure(100, 1), Mun = mesure(V.p, 1);
        const part = Math.round(M.interieur / M1.interieur * 100);
        const fr = M.aire.toFixed(0) + ' ha gardés, en ' + (V.n === 1 ? 'un seul morceau' : V.n * V.n + ' morceaux') + ' de ' + Math.round(M.cote) + ' m de côté : ' + M.bordure.toFixed(1).replace('.', ',') + ' km de bordure, et ' + M.interieur.toFixed(M.interieur < 10 ? 1 : 0).replace('.', ',') + ' ha d’intérieur, soit ' + part + ' % de l’intérieur du boisé de départ.'
          + (M.interieur < 1 ? ' Il ne reste plus de cœur de forêt du tout : tout est bordure.' : '')
          + (V.n > 1 ? ' La même forêt en un seul morceau en garderait ' + Mun.interieur.toFixed(Mun.interieur < 10 ? 1 : 0).replace('.', ',') + ' ha.' : '');
        const en = M.aire.toFixed(0) + ' ha kept, in ' + (V.n === 1 ? 'one piece' : V.n * V.n + ' pieces') + ' of ' + Math.round(M.cote) + ' m a side: ' + M.bordure.toFixed(1) + ' km of edge, and ' + M.interieur.toFixed(M.interieur < 10 ? 1 : 0) + ' ha of interior, that is ' + part + '% of the interior of the woodland you started with.'
          + (M.interieur < 1 ? ' No forest core is left at all: it is all edge.' : '')
          + (V.n > 1 ? ' The same forest in one piece would keep ' + Mun.interieur.toFixed(Mun.interieur < 10 ? 1 : 0) + ' ha.' : '');
        return [fr, en];
      },
      essais: [
        { nom: 'one whole block', regle: { p: 100, n: 1 }, avance: 2 },
        { nom: 'nine pieces', regle: { p: 100, n: 3 }, avance: 2 },
        { nom: 'half kept, in one block', regle: { p: 50, n: 1 }, avance: 2 },
        { nom: 'half kept, in sixteen pieces', regle: { p: 50, n: 4 }, avance: 2 }
      ]
    });
  },

  /* a road beside a turtle wetland */
  tortues(r) {
    const ANS = 30, DEPART = 100;
    const risque = tr => Math.min(.45, .0007 * tr);
    const suite = (tr, trav, passage) => {
      const p = risque(tr) * (passage ? .1 : 1), garde = Math.pow(1 - p, trav), S = [];
      let n = DEPART;
      for (let an = 0; an <= ANS; an++) { S.push([an, n]); n = n * garde; }
      return { S, p, garde };
    };
    Bio.simu(r, {
      nom: ['Cent tortues femelles adultes vivent autour d’un marais, et une route passe à côté : sans la route, la population se maintient. Avec elle, tout dépend de la circulation', 'A hundred adult female turtles live around a wetland, and a road runs beside it: with no road the population holds steady. With it, everything depends on the traffic'],
      taille: [20, 8.8], tel: [11.2, 13.2],
      reglages: [
        { id: 'tr', nom: ['Circulation', 'Traffic'], min: 10, max: 200, pas: 10, v: 60, lu: q => [q + ' autos à l’heure', q + ' cars an hour'] },
        { id: 'tv', nom: ['Traversées par année', 'Crossings a year'], min: 1, max: 4, pas: 1, v: 2, lu: q => [String(q), String(q)] }
      ],
      choix: [{ id: 'ps', nom: ['Sous la route', 'Under the road'], options: [['rien', 'nothing'], ['un passage et des clôtures', 'a crossing and fences']], v: 0 }],
      recommencer: true,
      etat: () => ({}),
      dessin: (t, V, E) => {
        const v = D.v, _ = Bio._, R = suite(V.tr, V.tv, V.ps), reste = R.S[ANS][1];
        Nat.bande(D.bords.h, D.bords.b, ['#f3f6f1', '#e6ece1']);
        const mx = v ? 0 : -5.9, my = v ? 4.9 : 2.0, mw = v ? 9.4 : 8.0, mr = v ? 1.2 : 1.5;
        D.ligne(MEcercle(mx, my, mw / 2, mr, 30), sombre('#8fb8d8', .25), .06, .95, { ferme: 1, plein: '#8fb8d8' });
        for (let i = 0; i < 4; i++) D.ligne(MEcercle(mx - mw * .30 + i * mw * .20, my + (i % 2 ? .3 : -.35) * mr, mw * .045, mr * .22, 14), '#5f8f4f', .03, .85, { ferme: 1, plein: '#8fbb6a' });
        for (let i = 0; i < 7; i++) { const rx = mx - mw * .44 + i * mw * .146; for (let j = -1; j <= 1; j++) D.ligne([[rx + j * .09, my - mr * .92], [rx + j * .20, my - mr * .92 + (v ? .5 : .65)]], '#6f7f4a', .05, .8); }
        D.pill(_('le marais', 'the wetland'), mx, my, { al: .9, size: v ? .30 : .40, bg: '#ffffff', fg: '#3b4650' });
        const ry = my - (v ? 2.1 : 2.2);
        MEroute(mx - (v ? mw : 9.6) / 2, mx + (v ? mw : 9.6) / 2, ry, v ? .9 : 1.1, 1);
        const autos = Math.max(1, Math.round(V.tr / 45));
        const rl = v ? mw : 9.6;
        for (let i = 0; i < autos; i++) MEauto(mx - rl / 2 + mod(t * 2.0 + i * rl / autos, rl), ry + (i % 2 ? .24 : -.24), v ? 1.0 : 1.3, 1, i % 2 ? '#2a6fb0' : '#c0392b');
        if (V.ps) {
          D.ligne([[mx - (v ? 1.0 : 1.2), ry - (v ? .55 : .65)], [mx - (v ? 1.0 : 1.2), ry - (v ? .1 : .1)], [mx + (v ? 1.0 : 1.2), ry - (v ? .1 : .1)], [mx + (v ? 1.0 : 1.2), ry - (v ? .55 : .65)]], '#8d959c', .05, 1, { ferme: 1, plein: '#e8ece6' });
          for (let i = 0; i < 6; i++) { const fx = mx - (v ? mw : 9.6) / 2 + .4 + i * ((v ? mw : 9.6) - .8) / 5; D.ligne([[fx, ry - (v ? .75 : .85)], [fx, ry - (v ? 1.15 : 1.3)]], '#9aa7b2', .05, .9); }
        }
        /* one turtle for each ten females still alive after thirty years */
        const vivantes = Math.round(reste / 10);
        const large = v ? 9.4 : 9.6;
        for (let i = 0; i < 10; i++) {
          const x = mx - large / 2 + (i % 5 + .5) * large / 5 + (i < 5 ? 0 : large * .1), y = ry - (v ? 1.2 : 1.3) - (i < 5 ? 0 : (v ? .8 : .95));
          MEtortue(x, y, v ? .62 : .78, i < vivantes ? 1 : .14, i % 2 ? .12 : -.12);
        }
        if (!v) D.pill(_('après 30 ans', 'after 30 years'), mx, ry - 3.2, { al: 1, size: v ? .28 : .38, bg: '#ffffff', fg: '#3b4650' });
        const nx = v ? 0 : 5.8, ny = v ? -.4 : 3.4, pw = v ? 9.8 : 7.6, dec = v ? 1.05 : 1.4;
        [[_('risque par traversée', 'risk per crossing'), (R.p * 100).toFixed(1).replace('.', _(',', '.')) + ' %', R.p < .05 ? '#1d5c33' : R.p < .15 ? '#6d4800' : '#8f1f1b'],
        [_('perte par année', 'lost each year'), ((1 - R.garde) * 100).toFixed(1).replace('.', _(',', '.')) + ' %', '#4a2a94'],
        [_('femelles après 30 ans', 'females after 30 years'), String(Math.round(reste)), reste > 70 ? '#1d5c33' : reste > 30 ? '#6d4800' : '#8f1f1b']].forEach(([s2, val, cc], i) => {
          const y = ny - i * dec;
          D.plaque(nx, y, pw, v ? 1.0 : 1.2, '#ffffff', .92, .22);
          D.big(s2, nx - pw / 2 + .35, y - (v ? .12 : .14), v ? .32 : .40, 1, { c: '#3b4650', w: 600, al: 'left' });
          D.big(val, nx + pw / 2 - .35, y - (v ? .14 : .16), v ? .42 : .52, 1, { c: cc, w: 700, al: 'right' });
        });
        const g = D.graphe(v ? { x: 0, y: -4.7, w: 9.6, h: 1.8, xmin: 0, xmax: ANS, ymin: 0, ymax: 110, xs: [0, 15, 30], ys: [0, 50, 100], size: .30, xt: _('années', 'years'), yt: _('femelles', 'females') }
          : { x: 5.8, y: -2.1, w: 7.6, h: 2.3, xmin: 0, xmax: ANS, ymin: 0, ymax: 110, xs: [0, 10, 20, 30], ys: [0, 50, 100], size: .34, xt: _('années', 'years'), yt: _('femelles adultes', 'adult females') });
        g.axes(1);
        g.trace([[0, DEPART], [ANS, DEPART]], '#9fb0bb', 1e9, .9);
        g.trace(R.S, '#b23a2e', 1e9, 1);
        D.ball('#b23a2e', ...g.P(ANS, reste), .16, 1);
      },
      dit: (V) => {
        const R = suite(V.tr, V.tv, V.ps), reste = Math.round(R.S[ANS][1]), perte = ((1 - R.garde) * 100).toFixed(1);
        const moitie = R.S.findIndex(q => q[1] < DEPART / 2);
        const fr = 'Avec ' + V.tr + ' autos à l’heure et ' + V.tv + (V.tv > 1 ? ' traversées' : ' traversée') + ' par année' + (V.ps ? ', et un passage sous la route' : '') + ' : ' + (R.p * 100).toFixed(1).replace('.', ',') + ' % de risque à chaque traversée, soit ' + perte.replace('.', ',') + ' % des femelles perdues chaque année. Après 30 ans il en reste ' + reste + ' sur 100'
          + (moitie > 0 ? ', et la population est tombée de moitié en ' + moitie + ' ans.' : '.') + (V.ps ? '' : ' Essaie le passage sous la route.');
        const en = 'With ' + V.tr + ' cars an hour and ' + V.tv + (V.tv > 1 ? ' crossings' : ' crossing') + ' a year' + (V.ps ? ', and a crossing under the road' : '') + ': ' + (R.p * 100).toFixed(1) + '% risk at each crossing, so ' + perte + '% of the females lost every year. After 30 years ' + reste + ' are left out of 100'
          + (moitie > 0 ? ', and the population halved in ' + moitie + ' years.' : '.') + (V.ps ? '' : ' Try the crossing under the road.');
        return [fr, en];
      },
      essais: [
        { nom: 'quiet road', regle: { tr: 10, tv: 1, ps: 0 }, avance: 2 },
        { nom: 'busy road', regle: { tr: 160, tv: 2, ps: 0 }, avance: 2 },
        { nom: 'busy road with a crossing', regle: { tr: 160, tv: 2, ps: 1 }, avance: 2 },
        { nom: 'four crossings a year', regle: { tr: 60, tv: 4, ps: 0 }, avance: 2 }
      ]
    });
  }
};
