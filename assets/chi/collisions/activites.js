const ACTIVITES = {
  viser(root) {
    const _ = (a, b) => LG === 'en' ? b : a, nb = Th.nb, L = Th.labo(root); let sens = -1, vit = 2.5, t0 = null, ok = 0, n = 0, r = 0, T = 0;
    const SEUIL = 3.4;
    const S = Ch.anime(L.c, 18, 7.6, (d, t) => {
      T = t; const v = D.v, Z = v ? .78 : 1.15, X = v ? .9 : 1.4, Y = v ? .9 : .3, tau = t0 == null ? -1.35 : Math.max(-1.35, (t - t0) * 1 - 1.35), V = 1 + vit * .75, k = cl(vit / 5);
      Th.rencontre(tau * (t0 == null ? 1 : 1), { x: X, y: Y, z: Z, v: V, sens, ok, pause: ok ? .7 : .1, al: 1, loin: v ? 2.6 : 6 });
      const jx = v ? -4.2 : -7.6, jh = v ? 5.4 : 5.0, jy = v ? .3 : -.1; D.plaque(jx, jy, .7, jh, '#e3e8f1', 1, .12); D.plaque(jx, jy - jh / 2 + jh * k / 2, .7, Math.max(.05, jh * k), Th.feu(k), 1, .12); D.cadreFin(jx, jy, .7, jh, 1, '#7f8dab', .03); const ys = jy - jh / 2 + jh * SEUIL / 5; D.ligne([[jx - .6, ys], [jx + .6, ys]], INK, .09, 1); D.big('E~a~', jx + 1.05, ys, .5, 1, { w: 750 }); D.big(_('énergie', 'energy'), jx + (v ? .1 : 0), jy - jh / 2 - .5, .42, 1, { w: 650 });
      if (t0 != null && tau > .5) { const a = seg(tau, .5, .8), s = ok ? _('Ça réagit!', 'It reacts!') : sens !== 1 && vit < SEUIL ? _('mauvais bout, et trop lent', 'wrong end, and too slow') : sens !== 1 ? _('mauvaise orientation', 'wrong orientation') : _('pas assez d’énergie', 'not enough energy'); lab(s, v ? .3 : 1.4, v ? -3.4 : -2.9, a, ok ? '#bff0d3' : Th.ROSE, .56); }
      if (t0 != null && ok && tau > 0) D.land(X, Y, cl(tau / .9) * 1.2, GOLD, 1.6);
    }, [10, 11]);
    const go = () => { t0 = T; ok = sens === 1 && vit >= SEUIL ? 1 : 0; n++; r += ok; L.dit('Essais : ' + n + '. Chocs efficaces : ' + r + '.', 'Tries: ' + n + '. Effective collisions: ' + r + '.'); };
    Ch.choix(L.rang, [['le carbone devant', 'carbon first'], ['l’oxygène devant', 'oxygen first']], 1, i => { sens = i ? -1 : 1; t0 = null; S.peindre(); });
    Ch.curseur(L.z, ['Vitesse', 'Speed'], 10, 50, 1, 25, v => nb(v / 10, 1), v => { vit = v / 10; t0 = null; S.peindre(); });
    L.bouton('Lancer', 'Launch', go);
    L.dit('Trouve une combinaison qui marche, puis la plus petite vitesse qui suffit.', 'Find a combination that works, then the smallest speed that is enough.');
  },
  boite(root) {
    const L_ = Th.labo(root), _ = (a, b) => LG === 'en' ? b : a, nb = Th.nb, DUREE = 20; let G = null, n = [8, 8], T = 300, choc = 0, oui = 0, tele = null, fini = false, graine = 11; const R = [];
    const neuf = v => { tele = v; choc = oui = 0; fini = false; const S = Th.COURANT(v ? .95 : 1); S[0].n = n[0]; S[1].n = n[1]; S[2].n = S[3].n = 0; G = Th.gaz({ w: v ? 9.8 : 11.2, h: v ? 7.4 : 7.0, T, v: 3.2, sortes: S, graine: graine++, couple: 4, reagit: (a, b, e, g, al) => { if (!(a === 0 && b === 1 || a === 1 && b === 0)) return null; choc++; if (e > 2.4 && al() < .5) { oui++; return a === 0 ? [2, 3] : [3, 2]; } return null; } }); };
    const S = Ch.anime(L_.c, 18, 7.6, (d, t, dt) => {
      const v = d.v; if (!G || v !== tele) neuf(v); if (marche && !fini && dt) { G.pas(Math.min(dt, .1)); for (const p of G.P) if (p.s > 1) { if (!p.q) p.q = G.t; else if (G.t - p.q > 1.6) { p.s -= 2; p.r = G.t; p.q = 0; } } if (G.t >= DUREE) { fini = true; marche = 0; R.push([T, n[0], choc, oui]); if (R.length > 4) R.shift(); texte(); } }
      Th.montre(G, v ? 0 : -3.2, v ? -1.5 : 0, 1, { eclairs: 1, voile: p => p.q ? 1 - seg(G.t, p.q + 1.1, p.q + 1.6) : p.r ? seg(G.t, p.r, p.r + .5) : 1 }); const q = [[_('chocs CO + NO₂', 'CO + NO₂ collisions'), choc, INK], [_('chocs efficaces', 'effective collisions'), oui, Th.PROD], [_('temps', 'time'), Math.floor(Math.min(G.t, DUREE)) + ' s', INK]];
      q.forEach(([s, k, c], i) => { if (v) { D.big(s.replace(' CO + NO₂', '').replace('CO + NO₂ ', '').replace(_('chocs efficaces', 'effective collisions'), _('efficaces', 'effective')), -3.6 + i * 3.6, 4.9, .44, 1, { w: 600 }); D.big(String(k), -3.6 + i * 3.6, 3.8, .84, 1, { c, w: 800 }); } else { D.big(s, 5.9, 2.8 - i * 2.4, .46, 1, { w: 600 }); D.big(String(k), 5.9, 1.9 - i * 2.4, .84, 1, { c, w: 800 }); } });
    }, [10, 11]);
    let marche = 0; const depart = () => { neuf(tele); marche = 1; texte(); };
    Ch.curseur(L_.z, ['Température', 'Temperature'], 200, 600, 50, T, v => v + ' K', v => { T = v; neuf(tele); marche = 0; S.peindre(); });
    Ch.curseur(L_.z, ['Molécules de CO', 'CO molecules'], 2, 16, 1, 8, v => String(v), v => { n[0] = v; neuf(tele); marche = 0; S.peindre(); });
    L_.bouton('Observer pendant 20 s', 'Watch for 20 s', depart); const tab = el('p', 'dit'); L_.p.after(tab);
    function texte() { tab.innerHTML = R.map(([t, k, c, o]) => bi(`${t} K, ${k} CO : ${c} chocs, ${o} efficaces.`, `${t} K, ${k} CO: ${c} collisions, ${o} effective.`)).join('<br>'); L_.dit(R.length ? 'Change une seule chose à la fois, puis recommence. Le hasard joue un peu : refais chaque essai deux fois.' : 'Lance un premier essai à 300 K. Les produits sortent de la boîte et de nouveaux réactifs les remplacent.', R.length ? 'Change only one thing at a time, then start again. Chance plays a small part: do each trial twice.' : 'Start with a first trial at 300 K. The products leave the box and new reactants replace them.'); }
    texte();
  }
};
