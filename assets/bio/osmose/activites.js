/* One cell in a beaker: the salt outside decides which way the water goes */
const ACTIVITES = {
  cellule(root) {
    let plante = false, sel = 9, vol = 1, cible = 1, eclat = 0, phase = 0, avant = 0, vu_ = false; // salt outside in g/L; the inside is worth 9
    const c = el('canvas'), dit = el('p', 'effet'), reg = el('div', 'reglages'), choix = el('div', 'rang'), l = el('label', '', `<span>${bi('Sel dehors', 'Salt outside')} <b></b></span>`), i = el('input'); dit.setAttribute('role', 'status'); c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Simulation'); c.style.aspectRatio = matchMedia('(max-width:640px)').matches ? '10 / 10' : '18 / 8';
    Object.assign(i, { type: 'range', min: 0, max: 30, step: 1, value: 9 }); l.append(i); reg.append(l);
    const animal = bouton('', bi('Globule rouge', 'Red blood cell'), () => { plante = false; neuf(); }), vegetal = bouton('', bi('Cellule de carotte', 'Carrot cell'), () => { plante = true; neuf(); }), encore = bouton('clair', bi('Nouvelle cellule', 'New cell'), () => neuf()); choix.append(animal, vegetal, encore); root.append(choix, reg, c, dit);
    const ecrit = () => { $('b', l).textContent = sel + ' g/L'; }; quandLangue(() => { ecrit(); d.peindre(); }); i.oninput = () => { sel = +i.value; maj(); };
    const d = toile(c, 18, 8, d => B.sur(d, () => dessin(d)), [10, 10]);
    function neuf() { eclat = 0; vol = plante ? .8 : 1; maj(); }
    function maj() {
      ecrit(); animal.setAttribute('aria-pressed', !plante); vegetal.setAttribute('aria-pressed', plante); cible = plante ? cl(1.12 - sel / 30, .12, 1) : cl(1 + (9 - sel) * .055, .55, 1.6);
      const etat = sel < 9 ? 0 : sel === 9 ? 1 : 2;
      dit.innerHTML = '<b>' + [bi('Milieu hypotonique.', 'Hypotonic solution.'), bi('Milieu isotonique.', 'Isotonic solution.'), bi('Milieu hypertonique.', 'Hypertonic solution.')][etat] + '</b> ' + (plante
        ? [bi('L’eau entre. La membrane pousse contre la paroi : la cellule est turgescente.', 'Water comes in. The membrane pushes against the wall: the cell is turgid.'), bi('Il entre autant d’eau qu’il en sort. La cellule est un peu molle.', 'As much water comes in as goes out. The cell is a little limp.'), bi('L’eau sort. La membrane se décolle de la paroi : c’est la plasmolyse.', 'Water leaves. The membrane pulls away from the wall: this is plasmolysis.')]
        : [sel < 4 ? bi('L’eau entre si vite que le globule éclate.', 'Water comes in so fast that the cell bursts.') : bi('L’eau entre et le globule gonfle.', 'Water comes in and the cell swells.'), bi('Il entre autant d’eau qu’il en sort. Le globule garde sa forme.', 'As much water comes in as goes out. The cell keeps its shape.'), bi('L’eau sort et le globule se ratatine.', 'Water leaves and the cell shrivels.')])[etat];
      d.peindre();
    }
    function dessin(d) {
      const v = d.v, w = v ? 9 : 15, h = v ? 8.6 : 7, y0 = v ? -4.4 : -3.6, y = y0 + h * .44, R = v ? 2.1 : 2;
      B.verre(0, y0, w, h, .9, 'rgba(150,195,242,.5)', 1, () => {
        for (let j = 0; j < sel * 3; j++) { const a = hasard(j) * w * .92 - w * .46, b = y0 + .3 + hasard(j + 200) * h * .82, ww = plante ? 3.9 : 2.6, hh = plante ? 2.7 : 2.6; if (Math.abs(a) < ww && Math.abs(b - y) < hh) continue; d.ball('#6b7288', a + .07 * Math.sin(phase * 2 + j), b, .12); }
        if (plante) B.vegetale(0, y, 6.6, 4.6, vol, 1, phase);
        else if (eclat) { const k = Math.min(1, eclat); for (let j = 0; j < 14; j++) { const a = j / 14 * 6.283, r = R * (1 + .5 * k), p = []; for (let m = 0; m <= 4; m++) p.push([r * Math.cos(a + m * .07), y + r * Math.sin(a + m * .07)]); B.ligne(p, '#c9251c', .3, 1); d.ball('#ef6a5c', r * .6 * Math.cos(a * 2.3), y + r * .6 * Math.sin(a * 2.3), .16, .8); } }
        else { const z = R / 1.55; if (vol >= 1) { const k = cl((vol - 1) / .35); B.img('gr_iso', 0, y, z * (1 + .2 * (vol - 1)), 1 - seg(k, .2, .8)); B.img('gr_hypo', 0, y, z * .94 * (1 + .3 * (vol - 1)), seg(k, .1, .7)); } else { const k = cl((1 - vol) / .3); B.img('gr_iso', 0, y, z * L(1, .92, k), 1 - seg(k, .2, .8)); B.img('gr_hyper', 0, y, z * L(1, .92, k), seg(k, .1, .7)); } }
        const n = sel < 9 ? 1 : sel > 9 ? -1 : 0, f = Math.min(1, .35 + Math.abs(sel - 9) / 8), A = plante ? [4.2, 2] : [R + 1.2, R * .55]; if (!eclat) for (let j = 0; j < 8; j++) { const u = (phase * .55 + j / 8) % 1, a = j / 8 * 6.283 + .4, dans_ = n ? n > 0 : j % 2, r = L(dans_ ? A[0] : A[1], dans_ ? A[1] : A[0], u); B.goutte(r * Math.cos(a), y + r * Math.sin(a) * (plante ? .7 : 1) - .1, .2, '#3d8ff0', f * bump(u, 0, 1)); }
      });
    }
    neuf(); addEventListener('pret', () => d.peindre()); new IntersectionObserver(e => { vu_ = e[0].isIntersecting; if (vu_) requestAnimationFrame(tic); }).observe(c);
    function tic(m) { if (!vu_) { avant = 0; return; } const dt = avant ? Math.min(.05, (m - avant) / 1000) : 0; avant = m; phase += dt; vol += (cible - vol) * Math.min(1, dt * .9); if (!plante && sel < 4 && vol > 1.24 && !eclat) eclat = .01; if (eclat) eclat = Math.min(1, eclat + dt * 1.5); d.peindre(); requestAnimationFrame(tic); }
  }
};
