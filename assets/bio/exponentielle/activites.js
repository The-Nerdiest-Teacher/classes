/* N = N₀ e^(rt), with the doubling time read on the curve */
const ACTIVITES = {
  simu(root) {
    let d; const mots = el('p', 'effet'); mots.setAttribute('role', 'status'); const n2 = v => CHIF(Math.round(v * 100) / 100);
    const dire = () => { const r = V.r, T = Math.log(2) / Math.abs(r), n = Math.round(V.n0 * Math.exp(r * 30)), an = Math.round(T * 10) / 10; mots.innerHTML = !r ? bi('Quand r est égal à 0, les naissances et les morts s’équilibrent : la population ne change pas.', 'When r equals 0, births and deaths balance: the population does not change.') : r > 0 ? bi(`Temps de doublement : 0,69 ÷ ${String(r).replace('.', ',')} ≈ ${String(an).replace('.', ',')} ans. Après 30 ans : ${n.toLocaleString('fr-CA')} individus.`, `Doubling time: 0.69 ÷ ${r} ≈ ${an} years. After 30 years: ${n.toLocaleString('en-CA')} individuals.`) : bi(`Le taux est négatif : la population perd la moitié de ses individus tous les ${String(an).replace('.', ',')} ans.`, `The rate is negative: the population loses half of its individuals every ${an} years.`); };
    const V = curseurs(root, [['n0', ['Taille de départ, N₀ :', 'Starting size, N₀:'], 10, 500, 10, 100], ['r', ['Taux de croissance, r (par an) :', 'Growth rate, r (per year):'], -.1, .3, .01, .1, n2]], () => { V.r = Math.round(V.r * 100) / 100; d.peindre(); dire(); });
    d = tableau(root, d => {
      const v = d.v, f = x => V.n0 * Math.exp(V.r * x), h = 1600, G = graphe({ x: v ? -3.9 : -8, y: v ? -3.2 : -2.9, w: v ? 8.9 : 17, h: v ? 6.2 : 6, x1: 30, y1: h, tx: v ? [0, 10, 20, 30] : [0, 5, 10, 15, 20, 25, 30], ty: [0, 400, 800, 1200, 1600], lx: LG === 'en' ? 'years' : 'années', ly: LG === 'en' ? 'number of individuals, N' : 'nombre d’individus, N', t: v ? .34 : .38, fond: 0 });
      courbe(G, f, 0, 30, '#1f55e0', { plein: .1 }); if (V.r <= 0) return; const T = Math.log(2) / V.r; let x = 0, k = 0;
      while (f(x + T) <= h && x + T <= 30 && k < 8) { const y = f(x); fleche(G.X(x), G.Y(y), G.X(x + T), G.Y(y), { c: '#7434c9', w: .06 }); point(G, x, y, '#7434c9'); point(G, x + T, 2 * y, '#7434c9'); if (G.Y(2 * y) - G.Y(y) > .5) { const g = D.g; g.save(); g.setLineDash([4, 4]); g.strokeStyle = '#7434c9'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(D.X(G.X(x + T)), D.Y(G.Y(y))); g.lineTo(D.X(G.X(x + T)), D.Y(G.Y(2 * y))); g.stroke(); g.restore(); mot('× 2', G.X(x + T) + .15, (G.Y(y) + G.Y(2 * y)) / 2, { a: 'left', c: '#7434c9', w: 700, t: .4, halo: '#eaf0fb' }); } x += T; k++; }
    });
    root.append(mots); dire();
  }
};
