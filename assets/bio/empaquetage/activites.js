/* Zoom into a chromosome: four levels, from the X down to the double helix */
const ACTIVITES = {
  zoom(r) {
    const c = $('canvas', r), re = $('.reglages', r), dit = $('.effet', r); let q = 0;
    const N = [
      [['Le chromosome en X. Une chromatide mesure environ 700 nm de large.', 'The X-shaped chromosome. A chromatid is about 700 nm wide.'], '1 µm', 2.6], [['Des boucles de chromatine, tenues par des protéines. Environ 300 nm.', 'Chromatin loops, held by proteins. About 300 nm.'], '200 nm', 2.6],
      [['Les nucléosomes : l’ADN fait presque deux tours autour de huit histones. Environ 10 nm.', 'Nucleosomes: the DNA makes almost two turns around eight histones. About 10 nm.'], '10 nm', 3], [['La double hélice. Elle mesure 2 nm de large, partout.', 'The double helix. It is 2 nm wide everywhere.'], '1 nm', 2.1] ];
    const d = toile(c, 20, 10.4, d => { for (let i = 0; i < 4; i++) { const e = q - i, al = cl(1.6 - Math.abs(e) * 2.2), z = Math.pow(3.2, e); if (al < .01) continue; d.groupe(al, () => {
      if (i === 0) for (const s of [-1, 1]) d.brosse(d.brasX(0, .3, 1.55 * z, s), 34, .95 * z, 1, s < 0 ? BRIN1 : '#3d8bea', { w: .3 * z, bout: 1 }); if (i === 0) d.ball('#e8830c', 0, .3 + .46 * z, .5 * z, 1);
      if (i === 1) for (let j = -4; j <= 4; j++) d.boucle(j * 3.3 * z, 0, (j % 2 ? -1 : 1) * 3.9 * z, 1.65 * z, .27 * z, 1, { anneau: 1, large: .27 }); if (i === 2) d.collier([-3, -2, -1, 0, 1, 2, 3].map(j => [j * 4.6 * z, (j % 2 ? .8 : -.6) * z]), 1.35 * z, 1, { h1: 1 }); if (i === 3) d.helice(-11, 11, 0, { r: 2.1 * Math.min(1.2, z), pas: 9 * Math.min(1.2, z) }); }); }
      const k = Math.round(q), x = 9.1, l = N[k][2]; d.ligne([[x - l, -4.55], [x, -4.55]], INK, .09, 1); d.ligne([[x - l, -4.35], [x - l, -4.75]], INK, .09, 1); d.ligne([[x, -4.35], [x, -4.75]], INK, .09, 1); d.big(N[k][1], x - l / 2, -4.0, .62, 1, { w: 750 }); });
    const dire = () => { dit.innerHTML = bi(...N[Math.round(q)][0]); d.peindre(); };
    const l = el('label', '', `<span>${bi('Zoom', 'Zoom')} <output></output></span><input type="range" min="0" max="3" step=".02" value="0">`), i = $('input', l), o = $('output', l); const lire = () => { q = +i.value; o.textContent = Math.round(q) + 1 + ' / 4'; dire(); }; i.oninput = lire; re.append(l); lire(); quandLangue(dire);
  }
};
