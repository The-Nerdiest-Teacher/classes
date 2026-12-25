/* which regions of the brain are busy, for a few everyday situations. cerv() and the region names are in film.js */
const ACTIVITES = {
  regions: r => {
    const NOM = [['cortex', 'cortex'], ['thalamus', 'thalamus'], ['hypothalamus', 'hypothalamus'], ['tronc cérébral', 'brainstem'], ['cervelet', 'cerebellum']];
    const CLE = ['cortex', 'thalamus', 'hypo', 'tronc', 'cervelet'];
    const SIT = [['il fait froid dehors', 'it is cold outside'], ['tu cours', 'you are running'], ['tu lis un texte', 'you are reading'], ['tu dors', 'you are asleep'], ['tu marches sur une bordure', 'you walk along a curb'], ['tu n’as pas mangé depuis douze heures', 'you have not eaten for twelve hours']];
    const CIB = [[.55, .6, 1, .5, .25], [.6, .6, .85, 1, .9], [1, .7, .3, .4, .3], [.12, .2, .75, 1, .1], [.6, .65, .3, .45, 1], [.35, .5, 1, .5, .35]];
    const DIT = [
      ['L’hypothalamus compare la mesure avec 37 °C et commande les vaisseaux de la peau. Le cortex te fait chercher un manteau.', 'The hypothalamus compares the reading with 37 °C and commands the skin vessels. The cortex sends you looking for a coat.'],
      ['Le tronc cérébral pousse le cœur et la respiration, le cervelet tient la foulée, l’hypothalamus déclenche la sueur.', 'The brainstem pushes the heart and the breathing, the cerebellum holds your stride, the hypothalamus starts the sweat.'],
      ['Le cortex travaille fort : lire, comprendre, retenir. Le thalamus laisse passer les mots et atténue le bruit de fond.', 'The cortex is working hard: reading, understanding, remembering. The thalamus lets the words through and turns down the background noise.'],
      ['Le cortex se repose, mais le tronc cérébral ne s’arrête pas : cœur, respiration, réflexes. L’hypothalamus garde la température et libère des hormones.', 'The cortex is resting, but the brainstem does not stop: heart, breathing, reflexes. The hypothalamus keeps the temperature and releases hormones.'],
      ['Le cervelet compare chaque pas avec l’ordre reçu et corrige l’équilibre en continu, bien plus vite que ta pensée.', 'The cerebellum compares every step with the order it got and corrects your balance without stopping, far faster than your thinking.'],
      ['L’hypothalamus donne faim. Comme le cerveau n’a aucune réserve de glucose, le cortex devient plus lent et les mots viennent mal.', 'The hypothalamus makes you hungry. Since the brain has no glucose reserve, the cortex gets slower and words come out badly.'] ];
    const zero = () => ({ A: [.4, .4, .5, .6, .3], x: 0 });
    return H.simu(r, {
      nom: ['Simulation : qui s’allume?', 'Simulation: who lights up?'], taille: [22, 8.8], tel: [11.4, 14.4], avance: 4, etat: zero(),
      reglages: [ { id: 's', nom: ['La situation', 'The situation'], min: 0, max: 5, pas: 1, v: 0, lu: w => SIT[w] } ],
      boutons: [
        { id: 'c', nom: ['Couper le sang du cortex', 'Cut the blood to the cortex'], fait: E => { E.avc = E.avc ? 0 : 1; } },
        { id: 'z', nom: ['Recommencer', 'Start again'], fait: E => { Object.assign(E, zero()); E.avc = 0; } } ],
      pas(dt, V, E) { const C = CIB[V.s]; for (let i = 0; i < 5; i++) { const b = i === 0 && E.avc ? .04 : 1; E.A[i] += (C[i] * b - E.A[i]) * cl(dt * 1.7); } E.x += dt; },
      dessin(t, V, E) {
        const v = D.v, K = {}; CLE.forEach((n, i) => { K[n] = E.A[i]; }); K.hyp2 = E.A[2] * .8; K.calleux = E.A[0] * .3;
        const bx = v ? 0 : -6.6, by = v ? 3.8 : .1, bs = v ? 1.0 : 1.45;
        cerv(bx, by, bs, 1, K, t);
        if (E.avc) { H.halo(bx - 1.1 * bs, by + 1.4 * bs, 2.0 * bs, '#5c6880', .72); H.halo(bx + .9 * bs, by + 1.35 * bs, 1.8 * bs, '#5c6880', .62); }
        D.pill(SIT[V.s][LG === 'en' ? 1 : 0], bx, v ? by - 2.9 : by + 3.4, { size: v ? .34 : .42, bg: '#e7ebf4', fg: '#3a4664' });
        if (E.avc) D.pill(LG === 'en' ? 'blood cut off: the cortex goes quiet' : 'sang coupé : le cortex s’éteint', bx, v ? by - 3.7 : by - 3.4, { size: v ? .32 : .4, bg: '#ffd0ca', fg: '#96170f' });
        const tx = v ? -.9 : 3.2, tw = v ? 5.4 : 6.2, y0 = v ? -1.3 : 2.6, dy = v ? 1.15 : 1.35;
        for (let i = 0; i < 5; i++) {
          const y = y0 - i * dy, k = cl(E.A[i]), c = ['#0a7d73', '#2c7fd8', '#8a4fe0', '#d8472e', '#157a45'][i];
          D.big(NOM[i][LG === 'en' ? 1 : 0], tx - (v ? 3.9 : 4.6), y, v ? .3 : .36, 1, { al: 'left', c: '#4b5570', w: 600 });
          H.carte(tx + tw / 2, y - (v ? .5 : .52), tw, v ? .4 : .46, .9, '#e4e9f3', .2, 0);
          H.carte(tx + Math.max(.2, tw * k) / 2, y - (v ? .5 : .52), Math.max(.2, tw * k), v ? .4 : .46, 1, c, .2, 0);
          D.big(Math.round(k * 100) + ' %', tx + tw + (v ? .75 : .85), y - (v ? .5 : .52), v ? .28 : .34, 1, { c, w: 700 });
        }
        D.big(LG === 'en' ? 'how busy each region is' : 'à quel point chaque région travaille', tx - (v ? 3.9 : 4.6), y0 + (v ? 1.0 : 1.3), v ? .3 : .38, 1, { al: 'left', c: '#8a93ab', w: 600 });
      },
      dit: (V, E) => E.avc
        ? ['Sans sang, le cortex s’éteint en quelques minutes : la personne ne parle plus, ne comprend plus, ne décide plus. Les autres régions, elles, continuent.', 'With no blood, the cortex goes quiet within minutes: the person no longer speaks, understands or decides. The other regions carry on.']
        : DIT[V.s]
    });
  }
};
