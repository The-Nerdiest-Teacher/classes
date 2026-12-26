const ACTIVITES = {
  /* five pieces without a label, three liquids */
  bassin(root) {
    const PO = [['PP', ['polypropène', 'polypropene'], .90], ['PEHD', ['PEHD', 'HDPE'], .95], ['PS', ['polystyrène', 'polystyrene'], 1.05], ['PVC', ['PVC', 'PVC'], 1.37], ['PET', ['PET', 'PET'], 1.38]], LI = [[['eau', 'water'], 1.00, '#a9d3f5'], [['eau et alcool', 'water and alcohol'], .93, '#d9cdf3'], [['eau très salée', 'very salty water'], 1.20, '#a5dfd2']], TON = ['#c9d2e4', '#e3e7ee', '#b4bfd2', '#d7dbe6', '#c0c7d6'];
    let ord = [2, 0, 4, 1, 3], y = [3, 3, 3, 3, 3], C, etape = 0, trouve = {}, partie = 0, P = [];          // ord[i] = polymer of the piece i
    const CH = [2, 1, 0], flotte = i => PO[ord[i]][2] < LI[C.v][1];
    const A = Org.labo(root, 18, 7.8, [10, 10.4], (d, t, dt) => {
      if (!C) return; const v = d.v, W = v ? 9.2 : 12.5, X = v ? 0 : -2.3, bas = v ? -4.6 : -3.4, H = v ? 8.2 : 6.6, niv = bas + H * .80, r = v ? .72 : .78; d.plaque(X, (bas + niv) / 2, W - .2, niv - bas, LI[C.v][2], .75, .1); d.ligne([[X - W / 2 + .1, niv], [X + W / 2 - .1, niv]], sombre(LI[C.v][2], .3), .07, 1); d.ligne([[X - W / 2, bas + H], [X - W / 2, bas], [X + W / 2, bas], [X + W / 2, bas + H]], '#7f8dab', .14, 1);
      P = ord.map((q, i) => { const but = flotte(i) ? niv + .05 : bas + r * .85 + .1, dl = Math.abs(PO[q][2] - LI[C.v][1]), vit = 1.2 + 9 * dl; y[i] += Math.max(-vit * dt, Math.min(vit * dt, but - y[i])); const x = X + (i - 2) * (W - 1.6) / 4.7, Y = y[i] + (flotte(i) ? .06 * Math.sin(t * 2 + i) : 0); PL.eclat(x, Y, r, trouve[i] ? '#8fd3a8' : TON[i], 1, .15 * Math.sin(t * .8 + i) + i, i + 4, 'ABCDE'[i]); if (trouve[i]) d.big(PO[q][1][LG === 'en' ? 1 : 0], x, Y + (flotte(i) ? -1.1 : 1.1), v ? .36 : .42, 1, { w: 700 }); return [x, Y]; });
      const ma = (LG === 'en' ? s => s : s => s.replace('.', ','))(LI[C.v][1].toFixed(2)) + ' g/cm³'; d.big(ma, v ? 0 : 6.4, v ? 4.6 : .3, v ? .5 : .62, 1, { w: 700, c: '#1f55e0' }); if (!v) d.big(LI[C.v][0][LG === 'en' ? 1 : 0], 6.4, 1.3, .5, 1, { w: 600 });
    });
    const demande = () => { if (etape < 3) { const q = PO[CH[etape]], m = q[2].toFixed(2); A.dit(`Trouve le <b>${q[1][0]}</b> (${m.replace('.', ',')} g/cm³) et touche-le.`, `Find the <b>${q[1][1]}</b> (${m} g/cm³) and tap it.`); } else A.dit('Bravo. Les deux derniers, le PET et le PVC, coulent partout : leurs masses volumiques sont trop proches. À l’usine, on les sépare avec une lumière infrarouge.', 'Well done. The last two, PET and PVC, sink everywhere: their densities are too close. At the plant, they are separated with infrared light.'); };
    const zone = el('div', 'choisir'); A.z.append(zone); C = Ch.choix(zone, LI.map(q => q[0]), 0, () => {});
    Org.clic(A.d, (x, Y) => { if (etape > 2) return; let j = -1, m = 1.1; P.forEach((q, i) => { const l = Math.hypot(q[0] - x, q[1] - Y); if (l < m) { m = l; j = i; } }); if (j < 0 || trouve[j]) return; const q = ord[j]; if (q === CH[etape]) { trouve[j] = 1; etape++; return demande(); }
      const n = 'ABCDE'[j], bu = PO[CH[etape]]; const L0 = LI.find(l => (PO[q][2] < l[1]) !== (bu[2] < l[1])); if (L0) { const f = bu[2] < L0[1]; A.dit(`Pas le morceau ${n}. Essaie le liquide « ${L0[0][0]} » : le ${bu[1][0]} doit y ${f ? 'flotter' : 'couler'}.`, `Not piece ${n}. Try the liquid “${L0[0][1]}”: ${bu[1][1]} must ${f ? 'float' : 'sink'} in it.`); } });
    A.bouton('nouveaux morceaux', 'new pieces', () => { partie++; const S = [[2, 0, 4, 1, 3], [4, 1, 3, 2, 0], [1, 3, 0, 4, 2], [0, 4, 2, 3, 1]]; ord = S[partie % 4]; etape = 0; trouve = {}; y = [3, 3, 3, 3, 3]; demande(); }); demande();
  },

  /* the reusable bag against the throwaway one */
  sacs(root) {
    const SA = [[['papier', 'paper'], 3, '#d2a873'], [['plastique épais (PP)', 'thick plastic (PP)'], 11, '#cfdcf0'], [['coton', 'cotton'], 131, '#efe0bd']]; let C, K;
    const A = Org.labo(root, 18, 7.8, [10, 10.4], (d, t) => {
      if (!K) return; const v = d.v, [, N, c] = SA[C.v], n = K.v, X0 = v ? -3.4 : -5.6, L_ = v ? 7.2 : 12.6, max = Math.max(150, n, N), rows = [[_t('jetables', 'throwaway'), n, '#5b8def', '#e9f0fa', v ? 2.6 : 1.9], [_t(...SA[C.v][0]), N, '#c9772b', c, v ? -.9 : -1.2]];
      rows.forEach(([s, q, cc, cs, y], i) => { const w = Math.max(.12, q / max * L_), h = v ? 1.2 : 1.35; Org.objet('sac', v ? -4.2 : -7.4, y - (v ? .7 : 1.0), v ? 1.4 : 2.0, 1, { c: cs }); if (!i && n > 1 && !v) Org.objet('sac', -7.9, y - 1.0, 2.0, .5, { c: cs, ombre: false }); d.plaque(X0 + L_ / 2, y, L_, h, '#dbe2ee', 1, .1); d.plaque(X0 + w / 2, y, w, h, cc, 1, .1); const de = w > L_ - 1.5; d.big(String(q), de ? X0 + w - .85 : X0 + w + .75, y, .62, 1, { w: 750, c: de ? '#ffffff' : cc, note: false }); d.big(i ? _t(`1 sac de ${SA[C.v][0][0]}, ${n} usage${n > 1 ? 's' : ''}`, `1 ${SA[C.v][0][1]} bag, ${n} use${n > 1 ? 's' : ''}`) : _t(`${n} sac${n > 1 ? 's' : ''} jetable${n > 1 ? 's' : ''}`, `${n} throwaway bag${n > 1 ? 's' : ''}`), X0, y + h / 2 + .45, v ? .42 : .48, 1, { al: 'left', w: 650, min: d.min }); });
      d.big(_t('gaz à effet de serre (1 = un sac jetable)', 'greenhouse gases (1 = one throwaway bag)'), 0, v ? -3.0 : -3.1, v ? .40 : .46, 1, { w: 600 });
    });
    const _t = (fr, en) => LG === 'en' ? en : fr;
    const bilan = () => { if (!K) return; const [S, N] = SA[C.v], n = K.v; n < N ? A.dit(`Pas encore : il manque ${N - n} usage${N - n > 1 ? 's' : ''} pour rembourser la fabrication.`, `Not yet: ${N - n} more use${N - n > 1 ? 's are' : ' is'} needed to pay back the manufacturing.`) : n === N ? A.dit('Égalité. À partir d’ici, chaque usage de plus est un gain.', 'A tie. From here on, each extra use is a gain.') : A.dit(`Oui : ${n} usages ont évité ${n} sacs jetables. Une fois par semaine, ${N} usages prennent ${N < 53 ? `${N} semaines` : `${(N / 52).toFixed(1).replace('.', ',')} ans`}.`, `Yes: ${n} uses avoided ${n} throwaway bags. Once a week, ${N} uses take ${N < 53 ? `${N} weeks` : `${(N / 52).toFixed(1)} years`}.`); };
    const zone = el('div', 'choisir'); A.z.append(zone); C = Ch.choix(zone, SA.map(q => q[0]), 0, bilan); K = Ch.curseur(A.z, ['Nombre d’usages', 'Number of uses'], 1, 200, 1, 1, String, bilan); bilan();
  }
};
