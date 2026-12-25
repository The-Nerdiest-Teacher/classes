/* A short piece of DNA: the student picks the bases, then heats it until the strands let go.
   Rule for short strands: 2 °C for each A–T pair, 4 °C for each G–C pair */
const ACTIVITES = {
  chauffe(root) {
    root.innerHTML = ''; const seq = [...'ATTGACATCA'], ORDRE = 'ATGC', c = el('canvas'), dit = el('p', 'effet'), rang = el('div', 'rang'), reg = el('div', 'reglages'); dit.setAttribute('role', 'status'); c.setAttribute('role', 'img'); c.style.aspectRatio = matchMedia('(max-width:640px)').matches ? '10 / 7' : '18 / 6.4'; let temp = 10, vue = 10, avant = 0, pret = false;
    const fusion = () => seq.reduce((n, l) => n + (l === 'A' || l === 'T' ? 2 : 4), 0), gc = () => seq.filter(l => l === 'G' || l === 'C').length;
    const B_ = seq.map((l, i) => { const b = bouton('', l, () => { seq[i] = ORDRE[(ORDRE.indexOf(seq[i]) + 1) % 4]; ecrit(); }); b.style.cssText = 'min-width:2.6em;padding:.35em .2em;font-weight:750;color:#1b1633'; rang.append(b); return b; });
    const lab = el('label', '', `<span>${deux(['Température', 'Temperature'])} <b></b></span>`), i = el('input'); Object.assign(i, { type: 'range', min: 0, max: 60, step: 1, value: temp }); lab.append(i); reg.append(lab); i.oninput = () => { temp = +i.value; ecrit(); }; root.append(rang, reg, c, dit);
    /* how far apart pair k is: the ends and the A–T pairs give way first */
    const ouvert = k => { const n = seq.length, bord = Math.min(k, n - 1 - k), l = seq[k], q = fusion() + (l === 'A' || l === 'T' ? -2.5 : 1.5) + Math.min(3, bord) * .8 - 1; return 1 / (1 + Math.exp((q - vue) / 1.1)); };
    const d = toile(c, 18, 6.4, d => B.sur(d, () => {
      const v = d.v, z = v ? 1.3 : 1.5, pas = v ? .98 : 1.62, x0 = -(seq.length - 1) / 2 * pas, tout = 1 / (1 + Math.exp((fusion() + 3 - vue) / .8)), y = k => .55 * z * ouvert(k) + tout * (v ? .75 : .26) + .05 * Math.sin(phase * (2 + vue / 12) + k) * (1 + vue / 30), h = seq.map((_, k) => y(k)), m = [...complement(seq.join(''))], o = { z, pas: pas / z };
      seq.forEach((l, k) => { const a = 1 - cl(ouvert(k) * 1.6), n = l === 'A' || l === 'T' ? 2 : 3, X = x0 + k * pas, haut = l === 'A' || l === 'G' ? 1 : .74, y1 = 1.12 * z + h[k] - haut * z, y2 = -1.12 * z - h[k] + (haut === 1 ? .74 : 1) * z; if (a > .02) for (let j = 0; j < n; j++) { const e = (j - (n - 1) / 2) * .17 * z; B.faible([X + e, y1 - .02], [X + e, y2 + .02], a, '#1f55e0', .09 * z); } });
      d.brin(seq.join(''), x0, 1.12 * z, -1, { ...o, y: k => h[k], c: '#2f50d8' }); d.brin(m.join(''), x0, -1.12 * z, 1, { ...o, y: k => -h[k], c: '#ee8420' });
    }), [10, 7]); let phase = 0;
    function ecrit() {
      const F = fusion(), g = gc(), n = seq.length; B_.forEach((b, k) => { b.textContent = seq[k]; b.style.background = BASES[seq[k]]; b.setAttribute('aria-label', (LG === 'en' ? 'Base ' : 'Base ') + (k + 1) + ' : ' + seq[k]); }); $('b', lab).textContent = temp + ' °C';
      const t1 = `${n - g} × 2 + ${g} × 4 = ${F} °C.`; let s;
      if (temp > F + 3) s = [`${t1} Il fait plus chaud que cela : les deux brins se séparent. Chaque brin, lui, reste entier.`, `${t1} It is hotter than that: the two strands separate. Each strand stays whole.`];
      else if (temp >= F - 4) s = [`${t1} On y est presque : les bouts et les paires A–T s’ouvrent en premier.`, `${t1} Almost there: the ends and the A–T pairs open first.`];
      else s = [`${t1} Il fait moins chaud que cela : les brins tiennent.`, `${t1} It is cooler than that: the strands hold.`];
      if (F >= 38) s = [s[0] + ' Défi réussi : cet ADN tient à 37 °C.', s[1] + ' Challenge met: this DNA holds at 37 °C.']; else s = [s[0] + ' Défi : change les bases pour que cet ADN tienne à 37 °C, la température de ton corps.', s[1] + ' Challenge: change the bases so that this DNA holds at 37 °C, the temperature of your body.'];
      dit.innerHTML = bi(...s); c.setAttribute('aria-label', LG === 'en' ? 'Two strands of DNA' : 'Deux brins d’ADN'); if (pret) d.peindre();
    }
    pret = true; ecrit(); quandLangue(ecrit); addEventListener('pret', d.peindre);
    let vu_ = false; new IntersectionObserver(e => { vu_ = e[0].isIntersecting; if (vu_) requestAnimationFrame(tic); }).observe(c);
    function tic(m) { if (!vu_) { avant = 0; return; } const dt = avant ? Math.min(.05, (m - avant) / 1000) : 0; avant = m; phase += dt; vue += (temp - vue) * Math.min(1, dt * 3); d.peindre(); requestAnimationFrame(tic); }
  }
};
