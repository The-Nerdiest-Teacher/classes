/* two simulations: walking a key down to a name, and choosing which question to ask first. CLfeuille and CLcode are in film.js */
const ACTIVITES = {
  /* follow the key of the six trees */
  clef(r) {
    const ARBRE = {
      pin: { k: 0, n: ['le pin blanc', 'white pine'], ph: 'pin' },
      epinette: { k: 1, n: ['l’épinette blanche', 'white spruce'], ph: 'epinette' },
      frene: { k: 2, n: ['le frêne blanc', 'white ash'], ph: 'frene_tronc' },
      bouleau: { k: 3, n: ['le bouleau à papier', 'paper birch'], ph: 'bouleau_tronc' },
      erable: { k: 4, n: ['l’érable à sucre', 'sugar maple'], ph: 'erable' },
      chene: { k: 5, n: ['le chêne rouge', 'red oak'], ph: 'chene' }
    };
    const CLE = {
      1: [[['des aiguilles', 'needles'], 2], [['une feuille large et plate', 'a wide, flat leaf'], 3]],
      2: [[['les aiguilles sont en paquets', 'the needles are in bundles'], 'pin'], [['les aiguilles sont seules sur le rameau', 'the needles are single on the twig'], 'epinette']],
      3: [[['plusieurs folioles sur une même tige', 'several leaflets on one stalk'], 'frene'], [['la feuille est d’une seule pièce', 'the leaf is a single piece'], 4]],
      4: [[['le bord est découpé en lobes', 'the edge is cut into lobes'], 5], [['le bord est denté, sans lobes', 'the edge is toothed, with no lobes'], 'bouleau']],
      5: [[['les nervures partent d’un même point', 'the veins start from one point'], 'erable'], [['les lobes suivent une nervure centrale', 'the lobes follow one central vein'], 'chene']]
    };
    const ORDRE = ['erable', 'pin', 'bouleau', 'chene', 'epinette', 'frene'];
    const LETTRE = ['a', 'b'];
    const va = (E, i) => {
      if (E.fini) return;
      const suite = CLE[E.noeud][i][1];
      E.chemin.push([E.noeud, i]);
      if (typeof suite === 'number') E.noeud = suite; else { E.fini = suite; }
    };
    Bio.simu(r, {
      nom: ['Une clé pour six arbres : à chaque couplet, tu choisis la ligne qui décrit ton échantillon, jusqu’à un nom', 'A key to six trees: at each couplet you choose the line that describes your specimen, down to a name'],
      taille: [20, 8.8], tel: [11.2, 13.2],
      choix: [{ id: 's', nom: ['L’échantillon', 'The specimen'], options: [['A', 'A'], ['B', 'B'], ['C', 'C'], ['D', 'D'], ['E', 'E'], ['F', 'F']], v: 0 }],
      repart: ['s'],
      boutons: [
        { id: 'a', nom: ['la ligne a', 'line a'], fait: (E) => va(E, 0), fort: 1 },
        { id: 'b', nom: ['la ligne b', 'line b'], fait: (E) => va(E, 1), fort: 1 },
        { id: 'r', nom: ['revenir en arrière', 'go back'], fait: (E) => { if (E.chemin.length) { const [n] = E.chemin.pop(); E.noeud = n; E.fini = 0; } } }
      ],
      recommencer: true,
      etat: () => ({ noeud: 1, chemin: [], fini: 0 }),
      dessin: (t, V, E) => {
        const v = D.v, _ = Bio._, vrai = ORDRE[V.s], A = ARBRE[vrai];
        Nat.bande(D.bords.h, D.bords.b, ['#f6f8f4', '#e8ece4']);
        const lx = v ? 0 : -7.0, ly = v ? 4.5 : 1.6;
        CLfeuille(A.k, lx, ly, v ? 1.15 : 1.7, 1);
        D.pill(_('échantillon ' + 'ABCDEF'[V.s], 'specimen ' + 'ABCDEF'[V.s]), lx, ly - (v ? 1.7 : 2.4), { al: 1, size: v ? .32 : .44, bg: '#ffffff', fg: '#3b4650' });
        if (!E.fini) {
          const C = CLE[E.noeud];
          D.pill(_('couplet ' + E.noeud, 'couplet ' + E.noeud), v ? 0 : 3.4, v ? 2.6 : 3.6, { al: 1, size: v ? .34 : .46, bg: '#dbe6fb', fg: '#1f3f9e' });
          C.forEach(([s2, suite], i) => {
            const y = v ? 1.2 - i * 1.9 : 1.8 - i * 1.9, bw = v ? 10.6 : 12.4, bh = v ? 1.6 : 1.5;
            D.plaque(v ? 0 : 3.4, y, bw, bh, '#ffffff', .95, .22);
            D.big(E.noeud + LETTRE[i], (v ? 0 : 3.4) - bw / 2 + (v ? .55 : .6), y - (v ? .12 : .12), v ? .36 : .44, 1, { c: '#2a6fb0', w: 800, al: 'left' });
            D.big(_(s2[0], s2[1]), (v ? 0 : 3.4) - bw / 2 + (v ? 1.5 : 1.7), y - (v ? .12 : .12), v ? .32 : .42, 1, { c: '#3b4650', w: 500, al: 'left' });
            D.big(typeof suite === 'number' ? _('→ ' + suite, '→ ' + suite) : _('→ un nom', '→ a name'), (v ? 0 : 3.4) + bw / 2 - (v ? .5 : .6), y - (v ? .12 : .12), v ? .30 : .40, 1, { c: '#6b7680', w: 600, al: 'right' });
          });
        } else {
          const B = ARBRE[E.fini], bon = E.fini === vrai;
          Bio.img(B.ph, v ? 0 : 3.4, v ? .6 : 1.4, v ? 4.6 : 6.0, { al: .95 });
          D.pill(_(B.n[0], B.n[1]), v ? 0 : 3.4, v ? -2.2 : -1.6, { al: 1, size: v ? .40 : .52, bg: bon ? '#d9efdf' : '#f8ddd8', fg: bon ? '#1d5c33' : '#8f1f1b' });
          D.pill(_(bon ? 'c’est bien lui, en ' + E.chemin.length + ' questions' : 'ce n’est pas l’échantillon : reviens en arrière', bon ? 'that is the one, in ' + E.chemin.length + ' questions' : 'that is not the specimen: go back'), v ? 0 : 3.4, v ? -3.4 : -3.0, { al: 1, size: v ? .32 : .42, bg: '#ffffff', fg: '#3b4650' });
        }
        E.chemin.forEach(([n, i], j) => {
          const x = v ? -3.9 + j * 2.6 : -10.6 + j * 2.8, y = v ? -5.3 : -3.4;
          D.pill(n + LETTRE[i], x, y, { al: 1, size: v ? .32 : .42, bg: '#ffecc2', fg: '#6d4800' });
          if (j) D.ligne([[x - (v ? 1.5 : 1.6), y], [x - (v ? 1.0 : 1.1), y]], '#b9a06a', .07, .8, { fleche: 1 });
        });
        if (!E.chemin.length) D.pill(_('ton chemin s’écrira ici', 'your path will be written here'), v ? 0 : -6.0, v ? -5.3 : -3.4, { al: .9, size: v ? .30 : .40, bg: '#eef1ec', fg: '#6b7680' });
      },
      dit: (V, E) => {
        const vrai = ORDRE[V.s];
        if (E.fini) {
          const B = ARBRE[E.fini];
          return E.fini === vrai
            ? ['La clé mène à ' + B.n[0] + ', et c’est bien l’échantillon : ' + E.chemin.length + ' questions ont suffi.', 'The key leads to ' + B.n[1] + ', and that is the specimen: ' + E.chemin.length + ' questions were enough.']
            : ['La clé mène à ' + B.n[0] + ', mais ce n’est pas cet échantillon : une ligne a été mal choisie. Reviens en arrière.', 'The key leads to ' + B.n[1] + ', but that is not this specimen: a line was picked wrongly. Go back.'];
        }
        const C = CLE[E.noeud];
        return ['Couplet ' + E.noeud + ' : ' + E.noeud + 'a, ' + C[0][0][0] + ' ; ' + E.noeud + 'b, ' + C[1][0][0] + '. Regarde l’échantillon, puis choisis.', 'Couplet ' + E.noeud + ': ' + E.noeud + 'a, ' + C[0][0][1] + '; ' + E.noeud + 'b, ' + C[1][0][1] + '. Look at the specimen, then choose.'];
      }
    });
  },

  /* which question cuts the pile best */
  couper(r) {
    const BETES = [
      { n: ['l’omble de fontaine', 'the brook trout'], c: [0, 0, 0, 1, 0, 0] },
      { n: ['le crapaud', 'the toad'], c: [0, 0, 0, 0, 0, 1] },
      { n: ['la couleuvre', 'the garter snake'], c: [0, 0, 0, 0, 0, 0] },
      { n: ['la tortue peinte', 'the painted turtle'], c: [0, 0, 0, 0, 1, 1] },
      { n: ['le huart', 'the loon'], c: [1, 1, 0, 0, 0, 0] },
      { n: ['le harfang', 'the snowy owl'], c: [1, 1, 0, 0, 0, 0] },
      { n: ['la chauve-souris', 'the bat'], c: [1, 0, 1, 0, 0, 0] },
      { n: ['le caribou', 'the caribou'], c: [1, 0, 1, 0, 0, 1] }
    ];
    const Q = [['le sang chaud', 'warm blood'], ['des plumes', 'feathers'], ['des poils', 'hair'], ['des branchies', 'gills'], ['une carapace', 'a shell'], ['quatre pattes qui marchent', 'four walking legs']];
    const QC = [['a-t-il le sang chaud ?', 'is it warm-blooded?'], ['a-t-il des plumes ?', 'does it have feathers?'], ['a-t-il des poils ?', 'does it have hair?'], ['a-t-il des branchies ?', 'does it have gills?'], ['a-t-il une carapace ?', 'does it have a shell?'], ['a-t-il quatre pattes qui marchent ?', 'does it have four walking legs?']];
    const paquets = posees => {
      const m = new Map();
      BETES.forEach((b, i) => { const cle = posees.map(q => b.c[q]).join(''); if (!m.has(cle)) m.set(cle, []); m.get(cle).push(i); });
      return [...m.values()];
    };
    const plusGros = P => P.reduce((n, p) => Math.max(n, p.length), 0);
    const reste = n => Math.ceil(Math.log2(Math.max(1, n)));
    Bio.simu(r, {
      nom: ['Huit animaux et six questions possibles : tu choisis une question, tu la poses, et tu regardes comment les paquets se coupent', 'Eight animals and six possible questions: you pick a question, you ask it, and you watch how the piles are cut'],
      taille: [20, 8.8], tel: [11.2, 13.2],
      choix: [{ id: 'q', nom: ['La question', 'The question'], options: Q, v: 0 }],
      boutons: [{ id: 'poser', nom: ['poser cette question', 'ask this question'], fort: 1, fait: (E, V) => { if (!E.posees.includes(V.q) && E.posees.length < 4) { E.posees.push(V.q); E.suite.push(plusGros(paquets(E.posees))); } } }],
      recommencer: true,
      etat: () => ({ posees: [], suite: [8] }),
      dessin: (t, V, E) => {
        const v = D.v, _ = Bio._, P = paquets(E.posees), gros = plusGros(P), seules = P.filter(p => p.length === 1).length;
        Nat.bande(D.bords.h, D.bords.b, ['#f6f8f4', '#e8ece4']);
        const bx = v ? 0 : -5.0, by = v ? 3.2 : .2, bw = v ? 10.6 : 9.6, bh = v ? 6.0 : 7.4;
        D.plaque(bx, by, bw, bh, '#ffffff', .6, .22);
        const col = Math.min(4, P.length), parCol = Math.ceil(P.length / col);
        P.forEach((p, i) => {
          const cx = bx - bw / 2 + bw * ((i % col) + .5) / col, base = by + bh / 2 - (v ? .5 : .6) - Math.floor(i / col) * (v ? 2.6 : 3.1);
          D.plaque(cx, base - (p.length - 1) * (v ? .33 : .38) / 1, bw / col - .25, (v ? .72 : .82) + (p.length - 1) * (v ? .66 : .76), p.length === 1 ? '#d9efdf' : '#eef1fb', .9, .18);
          p.forEach((b, j) => D.pill(_(BETES[b].n[0], BETES[b].n[1]), cx, base - j * (v ? .66 : .76), { al: 1, size: v ? .24 : .30, bg: '#ffffff', fg: '#3b4650', w: bw / col - .4 }));
        });
        D.pill(_(E.posees.length ? 'questions posées : ' + E.posees.map(q => QC[q][0].replace(' ?', '')).join(' ; ') : 'aucune question posée : huit espèces dans un seul paquet', E.posees.length ? 'asked: ' + E.posees.map(q => QC[q][1].replace('?', '')).join('; ') : 'no question asked: eight species in one pile'), v ? 0 : -5.0, v ? 6.1 : 3.9, { al: 1, size: v ? .26 : .36, bg: '#dbe6fb', fg: '#1f3f9e', w: v ? 10.8 : 18 });
        const nx = v ? 0 : 5.6, ny = v ? -.5 : 3.5, pw = v ? 9.8 : 7.8, pas = v ? 1.1 : 1.4;
        [[_('questions posées', 'questions asked'), String(E.posees.length), '#1f3f9e'],
        [_('plus gros paquet', 'biggest pile'), String(gros), gros <= 1 ? '#1d5c33' : gros <= 2 ? '#6d4800' : '#8f1f1b'],
        [_('questions encore nécessaires', 'questions still needed'), String(reste(gros)), reste(gros) ? '#8f1f1b' : '#1d5c33']].forEach(([s2, val, cc], i) => {
          const y = ny - i * pas;
          D.plaque(nx, y, pw, v ? 1.0 : 1.2, '#ffffff', .92, .22);
          D.big(s2, nx - pw / 2 + .35, y - (v ? .12 : .14), v ? .32 : .40, 1, { c: '#3b4650', w: 600, al: 'left' });
          D.big(val, nx + pw / 2 - .35, y - (v ? .14 : .16), v ? .44 : .54, 1, { c: cc, w: 700, al: 'right' });
        });
        const g = D.graphe(v ? { x: 0, y: -4.6, w: 9.6, h: 1.9, xmin: 0, xmax: 4, ymin: 0, ymax: 8, xs: [0, 2, 4], ys: [0, 4, 8], size: .32, xt: _('questions', 'questions'), yt: _('plus gros paquet', 'biggest pile') }
          : { x: 5.6, y: -2.1, w: 7.8, h: 2.3, xmin: 0, xmax: 4, ymin: 0, ymax: 8, xs: [0, 1, 2, 3, 4], ys: [0, 4, 8], size: .36, xt: _('questions posées', 'questions asked'), yt: _('plus gros paquet', 'biggest pile') });
        g.axes(1);
        g.trace([[0, 8], [1, 4], [2, 2], [3, 1], [4, 1]], '#9fb0bb', 1e9, .8);
        g.trace(E.suite.map((n, i) => [i, n]), '#2a6fb0', 1e9, 1);
        D.ball('#2a6fb0', ...g.P(E.posees.length, gros), .16, 1);
      },
      dit: (V, E) => {
        const P = paquets(E.posees), gros = plusGros(P), seules = P.filter(p => p.length === 1).length;
        if (!E.posees.length) return ['Huit espèces, un seul paquet. Choisis une question, puis pose-la : la meilleure coupe le paquet en deux parts égales.', 'Eight species, one pile. Pick a question, then ask it: the best one cuts the pile into two equal parts.'];
        if (gros === 1) return ['Chaque espèce est seule dans son paquet, après ' + E.posees.length + ' questions. Une clé idéale en demande trois pour huit espèces.', 'Every species is alone in its pile, after ' + E.posees.length + ' questions. An ideal key needs three for eight species.'];
        return ['Après ' + E.posees.length + ' question(s) : ' + seules + ' espèces sont déjà seules, mais le plus gros paquet en contient encore ' + gros + ', donc il reste au moins ' + reste(gros) + ' question(s).', 'After ' + E.posees.length + ' question(s): ' + seules + ' species are already alone, but the biggest pile still holds ' + gros + ', so at least ' + reste(gros) + ' more question(s) are needed.'];
      }
    });
  }
};
