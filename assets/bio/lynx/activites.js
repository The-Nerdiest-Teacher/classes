/* Two populations that depend on each other: hares limited by their food, lynx that eat more when hares are numerous */
const ACTIVITES = {
  simu(root) {
    let R, d; const F = 25, CHASSE = 3.2, GAIN = .45;
    const calcul = () => {
      let h = 20, l = V.depart, s = 0; const P = [], dt = .005, som = []; let a = h, b = h;
      for (let i = 0; i <= 60 / dt; i++) { if (i % 20 === 0) P.push([i * dt, h, l]); const m = CHASSE * h / (F + h); const dh = V.repro * h * (1 - h / V.nourriture) - m * l, dl = (GAIN * m - V.mort) * l; h = Math.max(1e-6, h + dh * dt); l = Math.max(1e-6, l + dl * dt); if (b > a && b >= h && i * dt > 1) som.push([i * dt, b]); a = b; b = h; }
      const fin = P.filter(p => p[0] > 45), H = fin.map(p => p[1]), am = Math.max(...H) - Math.min(...H); R = { P, som, am, l: fin[fin.length - 1][2], per: som.length > 2 ? (som[som.length - 1][0] - som[0][0]) / (som.length - 1) : 0 };
    };
    const change = () => { calcul(); d && d.peindre(); dire(); };
    const V = curseurs(root, [['nourriture', ['Nourriture des lièvres :', 'Food for the hares:'], 10, 140, 5, 90, v => v + ' %'], ['repro', ['Reproduction des lièvres :', 'Hare reproduction:'], .6, 2.6, .1, 1.8], ['mort', ['Mortalité des lynx :', 'Lynx death rate:'], .3, 1.4, .05, .7], ['depart', ['Lynx au départ :', 'Lynx at the start:'], 2, 40, 1, 8]], change);
    calcul();
    const mots = el('p', 'effet'); mots.setAttribute('role', 'status');
    const dire = () => { const p = Math.round(R.per); mots.innerHTML = R.l < .4 ? bi('Les lynx disparaissent. Ils ne trouvent pas assez de lièvres pour compenser leurs morts, et les lièvres plafonnent à la limite de leur nourriture.', 'The lynx disappear. They cannot find enough hares to make up for their deaths, and the hares level off at the limit of their food.') : R.am < 6 ? bi('Les vagues s’éteignent. Les deux populations se stabilisent.', 'The waves die out. Both populations settle down.') : bi(`Un sommet de lièvres environ tous les ${p} ans. Le sommet des lynx vient toujours après.`, `A hare peak about every ${p} years. The lynx peak always comes after it.`); };
    d = tableau(root, d => {
      const v = d.v, G = graphe({ x: v ? -4.4 : -8.4, y: v ? -3.2 : -2.9, w: v ? 9.3 : 17.4, h: v ? 6.2 : 6, x1: 60, y1: Math.max(80, V.nourriture * 1.04), tx: v ? [0, 20, 40, 60] : [0, 10, 20, 30, 40, 50, 60], lx: LG === 'en' ? 'years' : 'années', ly: LG === 'en' ? 'number of animals' : 'nombre d’animaux', t: v ? .34 : .38, fond: 0 });
      courbe(G, R.P.map(p => [p[0], p[1]]), 0, 60, '#d9730d', { n: 1 }); courbe(G, R.P.map(p => [p[0], p[2]]), 0, 60, '#1f55e0');
      mot(LG === 'en' ? 'hares' : 'lièvres', G.x + G.w - 3.2, G.y + G.h - .1, { c: '#b9560a', w: 700, t: .42 }); mot('lynx', G.x + G.w - .7, G.y + G.h - .1, { c: '#1f55e0', w: 700, t: .42 });
    });
    root.append(mots); dire(); root.append(bouton('revoir clair', bi('Remettre au départ', 'Reset'), () => { V._nourriture(90); V._repro(1.8); V._mort(.7); V._depart(8); change(); }));
  }
};
