/* The dough: temperature and sugar change how much CO₂ the yeast makes. A simple model: the enzymes go faster when it is warmer, then lose their shape near 45 °C */
const ACTIVITES = {
  pate(r) {
    const c = $('canvas', r), g = $('.reglages', r), dit = $('.effet', r); let T = 20, S = 2, n = 0, t0 = 0;
    const regle = (fr, en, min, max, pas, v, unite, f) => { const l = el('label', '', `<span>${bi(fr, en)} <output></output></span><input type="range" min="${min}" max="${max}" step="${pas}" value="${v}">`), i = $('input', l), o = $('output', l), u = () => { o.textContent = i.value + '\u00a0' + unite; f(+i.value); lancer(); }; i.oninput = u; g.append(l); return u; };
    /* mL of CO₂ after m minutes */
    const vitesse = T => T <= 0 ? 0 : 1.9 * Math.pow(2.1, (T - 35) / 10) / (1 + Math.exp((T - 44) / 1.6)), sucre = S => S / (S + 1.2), gaz = m => { const v = vitesse(T) * sucre(S), max = S * 62; return max ? max * (1 - Math.exp(-v * Math.max(0, m - 6) / max)) : 0; };
    const d = toile(c, 20, 9, d => {
      const haut = 1 + gaz(n) / 62 * .85, x = -6.6, G = d.graphe({ x: 4.0, y: .55, w: 9.4, h: 5.6, xmax: 60, ymax: 120, xs: [0, 20, 40, 60], ys: [0, 40, 80, 120], xt: LG === 'en' ? 'Time (minutes)' : 'Temps (minutes)', yt: LG === 'en' ? 'CO₂ (mL)' : 'CO₂ (mL)', size: .42 });
      d.plaque(x, -3.7 + 1.5 * haut, 4.0, 3.0 * haut, '#f0d6a4', 1, .5); for (let i = 0; i < 40; i++) { const q = hasard(i + 9) * .92 + .04; d.ball_([x - 1.75 + hasard(i) * 3.5, -3.6 + q * 2.9 * haut], (.05 + .15 * hasard(i + 50)) * Math.min(1.4, .3 + gaz(n) / 55), '#fff6e2', 1); } d.ligne([[x - 2.1, 4.1], [x - 2.1, -3.8], [x + 2.1, -3.8], [x + 2.1, 4.1]], '#8e98b8', .14); d.big(`${T} °C`, x, 3.55, .56, 1, { w: 750, c: T > 45 ? RED : INK });
      G.axes(1); G.trace(gaz, '#c9187a', n, 1, { bout: 1, w: .13 });
    });
    function lancer() { t0 = performance.now(); n = 0; const v = vitesse(T); dit.innerHTML = ''; requestAnimationFrame(function pas(q) { if (!c.isConnected) return; n = Math.min(60, Math.max(0, (q - t0) / 45)); d.peindre(); if (n < 60) return requestAnimationFrame(pas); const m = Math.round(gaz(60)); dit.innerHTML = bi(`${m} mL de CO₂ en une heure. `, `${m} mL of CO₂ in one hour. `) + (!S ? bi('Sans sucre, la levure n’a rien à fermenter.', 'Without sugar, the yeast has nothing to ferment.') : T >= 48 ? bi('Il fait trop chaud : les enzymes perdent leur forme et la levure meurt.', 'It is too hot: the enzymes lose their shape and the yeast dies.') : T > 42 ? bi('Trop chaud : une partie des enzymes perd sa forme.', 'Too hot: some of the enzymes lose their shape.') : T >= 32 ? bi('C’est près de la meilleure température.', 'This is close to the best temperature.') : T < 12 ? bi('Au froid, les enzymes sont lentes. C’est pour ça qu’on peut garder une pâte au réfrigérateur.', 'In the cold, enzymes are slow. That is why dough can be kept in the refrigerator.') : bi('La pâte lève. Essaie plus chaud.', 'The dough rises. Try warmer.')); }); }
    const a = regle('Température', 'Temperature', 4, 60, 2, 20, '°C', v => T = v), b = regle('Sucre', 'Sugar', 0, 5, 1, 2, 'g', v => S = v); a(); b(); quandLangue(d.peindre);
  }
};
