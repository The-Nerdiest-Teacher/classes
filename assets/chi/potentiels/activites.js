const ACTIVITES = {
  /* any two half-cells: the meter, the place of both on the scale, the half-reactions */
  banc(root) {
    root.innerHTML = ''; const _ = (fr, en) => LG === 'en' ? en : fr, c = el('canvas'), dit = el('p', 'effet'), z = el('div'); dit.setAttribute('role', 'status'); c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Simulation');
    const N = POTS.map(p => [p[0], p[0]]), rangee = (fr, en, k) => { const r = el('div', 'reglages'), b = el('b'); b.innerHTML = bi(fr, en); r.append(b); z.append(r); return Ch.choix(r, N, k, () => voir()); };
    const A = rangee('À gauche, fil noir :', 'On the left, black wire:', 2), B = rangee('À droite, fil rouge :', 'On the right, red wire:', 6);
    Ch.anime(c, 18, 9.2, (d, t) => { const v = d.v, a = POTS[A.v], b = POTS[B.v], E = b[2] - a[2], x = v ? 0 : -3.75;
      pileDe(t, a[0], b[0], { x, y: v ? -5.8 : -4.4, dx: v ? 2.75 : 3.2, ym: v ? 1.3 : 2.75, wm: v ? 2.5 : 2.7, marche: Math.abs(E) < .005 ? 0 : 1, migre: Math.abs(E) < .005 ? .01 : 1 });
      const S = El.echelle({ x: v ? -.2 : 5.1, y: v ? 4.15 : -.2, h: v ? 2.9 : 7.0, min: -2.6, max: 1, size: v ? .42 : .46, titre: v ? 0 : undefined }); S.axe(1); const m = (p, k) => S.marque(p[2], p[1] + '  ' + El.volts(p[2]), 1, { cote: k, d: v ? .7 : .6, size: v ? .46 : .43, bg: Math.abs(E) < .005 ? '#ffffff' : p[2] === Math.max(a[2], b[2]) ? El.RE : El.OX }); m(a, -1); m(b, 1); if (Math.abs(E) > .2) { D.arrow(v ? -.2 : 5.1, S.Y(Math.min(a[2], b[2])), v ? -.2 : 5.1, S.Y(Math.max(a[2], b[2])), 1, '#12884f', .16); } }, [11, 12]);
    root.append(c, z, dit);
    function voir() { const a = POTS[A.v], b = POTS[B.v], E = b[2] - a[2], [an, ca] = E > 0 ? [a, b] : [b, a], w = m => m[0] === 'H₂' ? 'H₂ → 2 H⁺ + 2 e⁻' : m[0] + ' → ' + m[1] + ' + ' + (m[5] > 1 ? m[5] + ' ' : '') + 'e⁻', r = m => m[0] === 'H₂' ? '2 H⁺ + 2 e⁻ → H₂' : m[1] + ' + ' + (m[5] > 1 ? m[5] + ' ' : '') + 'e⁻ → ' + m[0], f = x => [El.volts(x).replace('.', ','), El.volts(x).replace(',', '.')], F = f(ca[2]), G = f(an[2]), R = [Math.abs(E).toFixed(2).replace('.', ','), Math.abs(E).toFixed(2)], p = s => s[0] === '−' ? '(' + s + ')' : s.replace('+', '');
      dit.innerHTML = Math.abs(E) < .005 ? bi('Les deux côtés sont identiques : aucune différence, donc 0 V. Il faut deux demi-piles différentes.', 'Both sides are identical: no difference, so 0 V. Two different half-cells are needed.') : bi('Anode : ' + w(an) + '. Cathode : ' + r(ca) + '. E° = ' + F[0].replace('+', '') + ' − ' + p(G[0]) + ' = ' + R[0] + ' V.' + (E < 0 ? ' Le voltmètre indique une valeur négative : l’anode est à droite, il suffit d’inverser les fils.' : ''), 'Anode: ' + w(an) + '. Cathode: ' + r(ca) + '. E° = ' + F[1].replace('+', '') + ' − ' + p(G[1]) + ' = ' + R[1] + ' V.' + (E < 0 ? ' The voltmeter shows a negative value: the anode is on the right, just swap the wires.' : '')); }
    voir(); quandLangue(voir);
  }
};
