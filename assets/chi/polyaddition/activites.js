const ACTIVITES = {
  /* one monomer at a time: the chain grows, the double bonds disappear */
  usine(root) {
    const MO = [['', ['éthène', 'ethene'], 28.05, ['polyéthylène', 'polyethylene']], ['CH3', ['propène', 'propene'], 42.08, ['polypropène', 'polypropene']], ['Cl', ['chloroéthène', 'chloroethene'], 62.49, ['PVC', 'PVC']], ['Ph', ['styrène', 'styrene'], 104.15, ['polystyrène', 'polystyrene']], ['F4', ['tétrafluoroéthène', 'tetrafluoroethene'], 100.02, ['téflon', 'Teflon']]];
    let C, etat = 0, n = 0, vu = 0, t0 = -9, T = 0;          // etat: 0 whole initiator, 1 growing, 2 stopped. n = links, vu = links drawn
    const mille = v => v < 10000 && LG !== 'en' ? String(v) : String(v).replace(/\B(?=(\d{3})+(?!\d))/g, LG === 'en' ? ',' : ' ');
    const A = Org.labo(root, 18, 7.8, [10, 10.4], (d, t) => {
      T = t; if (!C) return; const v = d.v, [s, nom, M0, pol] = MO[C.v], ph = s === 'Ph', z = (v ? 1.05 : 1.2) * (ph ? .86 : 1), c = Math.cos(Math.PI / 6) * z, y = (v ? 1.4 : .5) - (ph ? .7 : 0), xg = v ? -3.9 : -7.4, max = v ? 2 : 5, f = seg(t, t0, t0 + .8), m = Math.min(vu, max), long = vu > max, L_ = (2 * m + 1) * c;
      if (!etat) { const q = v ? 0 : -3; for (const e of [-.65, .65]) d.ball(PA.IN, q + e, y, .5, 1, ''); Ch.liaison([q - .25, y], [q + .25, y], 1, 1, .16); d.big(LG === 'en' ? 'initiator' : 'amorceur', q, y - 1.2, .5, 1, { w: 650 }); }
      else {
        const u = vu && f < 1 ? 1 : 0, faits = m - u, xc = k => xg + c * (2 * k + 1) - c / 2 + c, glisse = 0, bout = [xg, y];
        if (long) d.big('…', xg - .1, y, .8, 1, { note: false });
        const seg_ = (nb, x, al, ouvert) => { if (!nb) return; const Q = Org.motif(nb, s); const P = Ch.topo({ ...Q, b: Q.b.filter(b => !(ouvert && b.includes(Q.bouts[1]))) }, x, y, { z, al, w: .1 }); return P[2 * nb - 1]; };
        const fin = seg_(faits, xg + c * (faits + .5), 1, etat === 1 || u); let e = faits ? [fin[0] + .75, fin[1] - .28] : [xg + .85, y + .25 * z];
        if (u) { const g = ez(f), x1 = xg + c * (2 * faits + 1.5), Q = Org.motif(1, s, { mono: 1 }); Ch.topo(Q, x1 + (1 - g) * 3.2, y + (1 - g) * .8, { z, w: .1, al: 1 - seg(f, .85, 1), fond: [[[0, 1], '#ffe3a1']] }); const F = seg_(1, x1, seg(f, .85, 1), true), e2 = [x1 + c / 2 + .75, y + .25 * z - .28]; e = mix(e, e2, seg(f, .7, 1)); }
        else if (etat === 1) { const Q = Org.motif(1, s, { mono: 1 }), x1 = Math.min(xg + c * (2 * m + 1.5) + 3.0, v ? (s === 'F4' ? 3.45 : 3.9) : 7.6); Ch.topo(Q, x1, y + .5, { z, w: .1, fond: [[[0, 1], '#ffe3a1']] }); }
        if (!long) d.ball(PA.IN, xg, y + .25 * z, .5, 1, ''); if (etat === 1) { d.pic('halo', e[0], e[1], 1.7, .8); d.electron(e[0], e[1], 1, 1); }
        if (etat === 2 && !long && m) d.big('…', xg + c * (2 * m + 1.6), y, .8, 1, { note: false });
      }
      const L3 = LG === 'en' ? ['links', 'g/mol', 'C=C left in the chain'] : ['maillons', 'g/mol', 'C=C dans la chaîne'], V3 = [mille(n), mille(Math.round(n * M0)), '0']; [0, 1, 2].forEach(i => { const x = v ? 0 : (i - 1) * 5.6, Y = v ? -1.6 - i * 1.35 : -2.5; if (v) { d.big(V3[i], -2.4, Y, .72, 1, { c: ['#1f55e0', '#0f7a45', '#b4540a'][i], w: 750 }); d.big(L3[i], 2.0, Y, .44, 1, { w: 600 }); } else { d.big(V3[i], x, Y, .85, 1, { c: ['#1f55e0', '#0f7a45', '#b4540a'][i], w: 750 }); d.big(L3[i], x, Y - .8, .44, 1, { w: 600 }); } });
    });
    const neuf = () => { etat = n = vu = 0; t0 = -9; A.dit('Rien ne bouge : il manque un électron seul. Casse l’amorceur.', 'Nothing moves: a lone electron is missing. Break the initiator.'); };
    const z = el('div', 'choisir'); A.z.append(z); C = Ch.choix(z, MO.map(q => q[1]), 0, neuf);
    A.bouton('casser l’amorceur', 'break the initiator', () => { if (etat === 1) return; if (etat === 2) return A.dit('La chaîne est finie. Recommence pour en faire une autre.', 'The chain is finished. Start again to make another one.'); etat = 1; A.dit('Un électron seul est prêt. Ajoute un maillon.', 'A lone electron is ready. Add a link.'); });
    const ajoute = k => { if (!etat) return A.dit('Sans électron seul, la liaison double ne s’ouvre pas. Casse d’abord l’amorceur.', 'Without a lone electron, the double bond does not open. Break the initiator first.'); if (etat === 2) return A.dit('Plus d’électron seul, plus d’ajout : la chaîne est finie.', 'No more lone electron, no more additions: the chain is finished.'); n += k; vu = n; t0 = T; const N = MO[C.v][3]; n < 4 ? A.dit('La liaison C=C s’est ouverte pour attacher le maillon, et l’électron seul est rendu au nouveau bout.', 'The C=C bond opened to attach the link, and the lone electron is now at the new end.') : A.dit(`${mille(n)} maillons, donc ${mille(2 * n)} carbones dans la chaîne principale.`, `${mille(n)} links, so ${mille(2 * n)} carbons in the main chain.`); };
    A.bouton('+ 1 maillon', '+ 1 link', () => ajoute(1)); A.bouton('+ 1000', '+ 1000', () => ajoute(1000));
    A.bouton('arrêter', 'stop', () => { if (etat !== 1 || !n) return A.dit('Il n’y a pas encore de chaîne à arrêter.', 'There is no chain to stop yet.'); etat = 2; const N = MO[C.v][3]; A.dit(`Deux électrons seuls se sont rencontrés. Tu as une molécule de <b>${N[0]}</b>, sans aucune liaison C=C.`, `Two lone electrons have met. You have a molecule of <b>${N[1]}</b>, without any C=C bond.`); });
    A.bouton('recommencer', 'start again', neuf); neuf();
  },

  /* from the chain back to the small molecule */
  motif(root) {
    const Q = [['CH3', ['propène', 'propene'], ['éthène', 'ethene'], ['but-2-ène', 'but-2-ene'], ['le polypropène des cordes', 'the polypropylene of ropes']], ['Cl', ['1,2-dichloroéthène', '1,2-dichloroethene'], ['chloroéthène', 'chloroethene'], ['éthène', 'ethene'], ['le PVC des tuyaux', 'the PVC of pipes']], ['CH3CH3', ['propène', 'propene'], ['but-1-ène', 'but-1-ene'], ['but-2-ène', 'but-2-ene'], ['un polybutène', 'a polybutene']], ['Ph', ['styrène', 'styrene'], ['benzène', 'benzene'], ['propène', 'propene'], ['le polystyrène des emballages', 'the polystyrene of packaging']], ['2CH3', ['but-2-ène', 'but-2-ene'], ['2-méthylpropène', '2-methylpropene'], ['propène', 'propene'], ['le caoutchouc butyle des chambres à air', 'the butyl rubber of inner tubes']], ['F4', ['éthène', 'ethene'], ['fluoroéthène', 'fluoroethene'], ['tétrafluoroéthène', 'tetrafluoroethene'], ['le téflon des poêles', 'the Teflon of pans']]], BON = [0, 1, 2, 0, 1, 2];
    let i = 0, pris = [], ok = 0, t0 = -9, T = 0, P = [], U = 4;
    const A = Org.labo(root, 18, 7.8, [10, 10.4], (d, t) => {
      T = t; const v = d.v, s = Q[i][0], ph = s === 'Ph', M = Org.motif(U = 3, s), z = v ? 1.42 : 1.6, y = (v ? 2.4 : .2) - (ph ? .9 : 0), k = ok ? seg(t, t0, t0 + .6) : 0, zz = ph ? z * .82 : z; P = Ch.topo(M, v ? 0 : -3.2, y, { z: zz, carbones: 1, w: .1, fond: pris.length ? [[pris, '#ffe3a1']] : [] }).slice(0, 2 * U);
      if (pris.length === 2) { const [a, b] = [...pris].sort((p, q) => p - q), c = Math.cos(Math.PI / 6) * zz, x0 = P[a][0] - c * .55, x1 = P[b][0] + c * .55, h = zz * .72, Y = (P[a][1] + P[b][1]) / 2; for (const [x, e] of [[x0, 1], [x1, -1]]) d.ligne([[x + e * .25, Y + h], [x, Y + h], [x, Y - h], [x + e * .25, Y - h]], '#1f55e0', .1, 1); if (s !== 'F4') d.big('n', x1 + .3, Y - h, .5, 1, { c: '#1f55e0', w: 750, note: false }); }
      if (k > .02) { const X = v ? 0 : 5.6, Y = v ? -2.9 : .4; Ch.topo(Org.motif(1, s, { mono: 1 }), X - (v ? 2.6 : 0), Y - (ph ? 1.0 : 0), { z: v ? 1.0 : 1.2, al: k, w: .1, fond: [[[0, 1], '#c4ecd3']] }); d.big(Q[i][1 + BON[i]][LG === 'en' ? 1 : 0], X + (v ? 1.7 : 0), v ? Y : -2.6, v ? .5 : .56, k, { w: 750 }); }
    });
    const dire = () => { pris = []; ok = 0; A.dit(`Chaîne ${i + 1} sur ${Q.length}. Touche deux carbones voisins de la chaîne principale.`, `Chain ${i + 1} of ${Q.length}. Tap two neighbouring carbons of the main chain.`); boutons(); };
    Org.clic(A.d, (x, y) => { if (ok) return; let j = -1, m = 1.0; P.forEach((q, k) => { const l = Math.hypot(q[0] - x, q[1] - y); if (l < m) { m = l; j = k; } }); if (j < 0) return; if (pris.length === 2) pris = []; if (pris.includes(j)) return; pris.push(j); if (pris.length < 2) return A.dit('Maintenant, un carbone voisin.', 'Now, a neighbouring carbon.');
      if (Math.abs(pris[0] - pris[1]) !== 1) { pris = [j]; return A.dit('Ces deux carbones ne se touchent pas. Un monomère apporte deux carbones voisins.', 'These two carbons are not bonded. A monomer brings two neighbouring carbons.'); } A.dit('Bon motif. Remets la liaison double dans ta tête : quel est le monomère?', 'Good unit. Put the double bond back in your head: what is the monomer?'); });
    const z = el('div', 'rang'); z.style.marginBottom = '.8rem'; A.c.before(z);
    const boutons = () => { z.innerHTML = ''; if (ok) { z.append(bouton('clair', i + 1 < Q.length ? bi('chaîne suivante', 'next chain') : bi('recommencer', 'start again'), () => { i = (i + 1) % Q.length; dire(); })); return; }
      [1, 2, 3].forEach(k => z.append(bouton('clair', bi(...Q[i][k]), () => { if (pris.length < 2) return A.dit('Prends d’abord un motif : touche deux carbones voisins.', 'First pick a unit: tap two neighbouring carbons.'); if (k - 1 !== BON[i]) return A.dit('Pas celui-là. Compte ce qui est accroché à chacun des deux carbones.', 'Not that one. Count what is attached to each of the two carbons.'); ok = 1; t0 = T; const N = Q[i][k], O = Q[i][4]; A.dit(`Oui : <b>${N[0]}</b>. La chaîne, c’est ${O[0]}.`, `Yes: <b>${N[1]}</b>. The chain is ${O[1]}.`); boutons(); }))); };
    dire();
  }
};
