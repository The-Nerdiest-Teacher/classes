/* A small laboratory: four sliders, the enzymes at work and the rate on a graph */
const ACTIVITES = {
  simu(root) {
    const R = [
      ['temp', ['Température', 'Temperature'], 0, 80, 1, 25, v => v + ' °C'],
      ['ph', ['pH', 'pH'], 1, 13, .5, 7, v => String(v).replace('.', LG === 'fr' ? ',' : '.')],
      ['sub', ['Substrat', 'Substrate'], 0, 100, 5, 40, v => v + ' mmol/L'],
      ['enz', ['Enzyme', 'Enzyme'], 1, 6, 1, 3, v => '× ' + v]
    ];
    const S = {}; root.innerHTML = '';
    const c = el('canvas'), dit = el('p', 'effet'), reg = el('div', 'reglages'); dit.setAttribute('role', 'status'); c.style.aspectRatio = matchMedia('(max-width:640px)').matches ? '10 / 11' : '18 / 8'; c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Simulation');
    const eff = { temp: v => 2 ** ((v - 37) / 10) / (1 + Math.exp((v - 41) / 2.2)) / .87, ph: v => Math.exp(-(((v - 7.2) / 2) ** 2)), sub: v => v / (20 + v), enz: v => v };
    const vitesse = s => 100 / 6 * 1.2 * eff.temp(s.temp) * eff.ph(s.ph) * eff.sub(s.sub) * eff.enz(s.enz), forme = s => Math.min(1 / (1 + Math.exp((s.temp - 50) / 3)), Math.exp(-((Math.max(0, Math.abs(s.ph - 7.2) - 2.2) / 1.6) ** 2)));
    let axe = 'temp', phase = 0, avant = 0, mur = [], total = 0; const essais = { temp: [], ph: [], sub: [], enz: [] };
    for (const [k, nom, a, b, pas_, v, f] of R) {
      S[k] = v; const l = el('label', '', `<span>${deux(nom)} <b></b></span>`), i = el('input'); Object.assign(i, { type: 'range', min: a, max: b, step: pas_, value: v }); l.append(i); reg.append(l);
      const ecrit = () => { $('b', l).textContent = f(S[k]); }; ecrit(); quandLangue(ecrit); i.oninput = () => { if (axe !== k) { axe = k; } S[k] = +i.value; ecrit(); bilan(); }; i.dataset.k = k;
    }
    const clear = bouton('clair', bi('Effacer les points', 'Clear the dots'), () => { for (const k in essais) essais[k] = []; bilan(); }), note = bouton('', bi('Noter ce point', 'Record this point'), () => { essais[axe].push([S[axe], vitesse(S)]); bilan(); }), rang = el('div', 'rang'); rang.append(note, clear); root.append(reg, c, rang, dit);
    const d = toile(c, 18, 8, d => B.sur(d, () => dessin(d)), [10, 11]);
    function dessin(d) {
      const v = d.v, n = S.enz, q = forme(S), V = vitesse(S), tour = eff.temp(S.temp) * eff.ph(S.ph) * eff.sub(S.sub);
      for (let i = 0; i < n; i++) {
        const x = v ? -3.4 + (i % 3) * 3.4 : -7.3 + (i % 3) * 3.2, y = v ? (i < 3 ? 3.5 : 1.0) : (i < 3 ? 1.5 : -2.2), z = v ? .66 : .8; d.pic('ombre', x + .1, y - .7 * z, 4 * z, .26);
        if (q > .4) B.img('e4', x, y, z, 1); else d.tube(d.lisse(Array.from({ length: 9 }, (_, j) => [x + (-1.4 + j * .35 + .35 * Math.sin(j * 2.4 + i)) * z * 1.1, y + (.55 * Math.cos(j * 2.4 + i) - .2) * z])), .3 * z, '#1fa294');
        const u = (phase * (.9 + .1 * i / 6) + i * .37) % 1; if (q > .4 && S.sub > 0) { if (u < .5) { const k = seg(u, 0, .3); B.sucre('glc', x + (1 - k) * .5, y + L(1.8, .82, k) * z, .42 * z, tour > .01 ? seg(u, 0, .1) : 0); } else { const k = seg(u, .55, 1); for (const s of [-1, 1]) B.bille('#c9187a', x + s * (.25 + 1.2 * k) * z, y + (.9 + 1.1 * k) * z, .2 * z, 1 - seg(k, .6, 1)); } }
      }
      const N = Math.round(S.sub / 6); for (let i = 0; i < N; i++) { const a = v ? [-4.7 + 9.4 * hasard(i + 3), 5.1 - .5 * hasard(i + 9) - (i % 2 ? 2.6 : 0)] : [-8.7 + 9 * hasard(i + 3), (i % 2 ? 3.4 : -.3) + .4 * hasard(i + 9)]; B.sucre('glc', a[0] + .12 * Math.sin(phase * 5 + i), a[1] + .1 * Math.cos(phase * 6 + i), .17, .95, i); }
      const [, nom, a, b] = R.find(r => r[0] === axe), w = v ? 7.6 : 6, h = v ? 3.6 : 5.6, x = v ? -3.6 : 2.4, y = v ? -4.6 : -2.9; B.axes(x, y, w, h, nom[LG === 'en' ? 1 : 0], LG === 'en' ? 'rate' : 'vitesse');
      for (const [p, r] of essais[axe]) d.ball('#1f55e0', x + (p - a) / (b - a) * w, y + r / 105 * h, .17); d.ball('#c9187a', x + (S[axe] - a) / (b - a) * w, y + V / 105 * h, .26);
      d.pill((LG === 'en' ? 'rate: ' : 'vitesse : ') + Math.round(V), x + w * .5, y + h + .1, { size: .5, bg: '#c9187a', fg: '#fff' });
    }
    function bilan() {
      const V = vitesse(S), q = forme(S);
      dit.innerHTML = S.sub === 0 ? bi('Sans substrat, l’enzyme n’a rien à couper.', 'Without substrate, the enzyme has nothing to cut.')
        : S.temp > 47 && q < .8 ? bi('Il fait trop chaud : l’enzyme est dénaturée.', 'It is too hot: the enzyme is denatured.') : q < .4 ? bi('Ce pH déforme l’enzyme : son site actif a disparu.', 'This pH distorts the enzyme: its active site is gone.')
        : S.temp < 12 ? bi('Au froid, l’enzyme garde sa forme, mais elle travaille lentement.', 'In the cold, the enzyme keeps its shape but works slowly.') : S.sub >= 80 && axe === 'sub' ? bi('L’enzyme est presque saturée : ajouter du substrat ne change presque plus rien.', 'The enzyme is almost saturated: adding substrate changes almost nothing.')
        : bi(`Vitesse : ${Math.round(V)}. Bouge un curseur, note quelques points et regarde la forme de la courbe.`, `Rate: ${Math.round(V)}. Move a slider, record a few points and look at the shape of the curve.`);
      d.peindre();
    }
    bilan(); quandLangue(d.peindre); addEventListener('pret', d.peindre);
    let vu_ = false; new IntersectionObserver(e => { vu_ = e[0].isIntersecting; if (vu_) requestAnimationFrame(tic); }).observe(c);
    function tic(m) { if (!vu_) { avant = 0; return; } const dt = avant ? Math.min(.05, (m - avant) / 1000) : 0; avant = m; phase += dt * Math.min(1.4, .02 + .75 * eff.temp(S.temp) * eff.ph(S.ph) * eff.sub(S.sub)); d.peindre(); requestAnimationFrame(tic); }
  }
};
