/* the student sets what is drunk and what is lost in sweat; the blood, the hormone and the urine follow */
const ACTIVITES = {
  urine: r => H.simu(r, {
    nom: ['Simulation : la paroi du tubule collecteur, le sang et l’urine', 'Simulation: the wall of the collecting duct, the blood and the urine'],
    taille: [20, 9.4], tel: [11.4, 15.2], avance: 14, etat: { c: .5, a: .45, pos: .45, fonce: .45, debit: .45 },
    reglages: [
      { id: 'eau', nom: ['Eau bue', 'Water drunk'], min: 0, max: 2, pas: .25, v: .75, lu: v => [`${String(v).replace('.', ',')} L`, `${v} L`] },
      { id: 'sueur', nom: ['Eau perdue par la sueur', 'Water lost as sweat'], min: 0, max: 2, pas: .25, v: .25, lu: v => [`${String(v).replace('.', ',')} L`, `${v} L`] } ],
    /* c = concentration of the blood (0 to 1, target .5), a = ADH, pos = aquaporins in the membrane */
    pas(dt, V, E) { const vise = cl(.5 + (V.sueur - V.eau + .5) * .3), k = (a, b, v) => a + (b - a) * Math.min(1, dt * v); E.c = k(E.c, L(vise, .5, .35), .9); E.a = k(E.a, cl((E.c - .32) / .36), 1.1); E.pos = k(E.pos, E.a, 1); E.fonce = k(E.fonce, E.pos, .9); E.debit = k(E.debit, 1 - E.pos, .9); },
    dessin(t, V, E) {
      const v = D.v, x = v ? 0 : 1.1, y = v ? 1.35 : .55, w = v ? 10.6 : 11.2, h = 7.4, P = tubule(x, y, w, h, t, { n: v ? 2 : 3, adh: E.a, lie: E.a, pos: E.pos, eau: E.pos, fonce: .8 * E.fonce }), bx = v ? -3.6 : 8.3, by = v ? -6.5 : -2.6, nx = v ? 2.1 : -7.6, c = H.col('#fdf0a6', FONCE, E.fonce);
      D.pill(_('filtrat', 'filtrate'), P.x0 + .3, P.y1 - .45, { left: 1, size: .38, bg: '#fff7dc' }); D.pill(_('sang', 'blood'), P.x0 + .3, P.d + .32, { left: 1, size: .38, bg: '#ffe2dc' }); D.pill('ADH', P.x0 + w - 1.2, P.d + .32, { al: cl(E.a * 4), size: .42, bg: ADH_, fg: '#fff' });
      H.becher(bx, by, v ? 2.6 : 2.7, v ? 3.2 : 5.2, L(.1, .94, E.debit), c); D.pill('urine', bx, by - .6, { size: .42, bg: '#ffe6a6', fg: '#7a5200' });
      if (v) { H.mot(_('concentration du sang', 'concentration of the blood'), nx, -3.6, .4, { w: 700 }); H.niveau(nx, -4.25, 6, .4, cl(E.c), 1, { haut: '#5a2fc0', bas: '#1c6fb0', zone: [.42, .58] }); H.mot(_('ADH', 'ADH'), nx - 3, -5.5, .4, { a: 'left', w: 700 }); H.niveau(nx + .9, -5.5, 4.2, .4, E.a, 1, { zone: [0, 0], c: ADH_ }); }
      else { const g = (z, Y, m, c) => H.mot(m, z, Y, .4, { w: 650, c }); g(nx - 1.15, 4.2, _('sang|concentré', 'concentrated|blood'), '#5a2fc0'); g(nx - 1.15, -2.95, _('sang|dilué', 'dilute|blood'), '#1c6fb0'); H.niveau(nx - 1.15, .65, .45, 5.4, cl(E.c), 1, { haut: '#5a2fc0', bas: '#1c6fb0', zone: [.42, .58] }); g(nx + 1.35, 4.2, _('beaucoup|d’ADH', 'a lot|of ADH'), '#8a1050'); g(nx + 1.35, -2.95, _('peu|d’ADH', 'little|ADH'), '#8a1050'); H.niveau(nx + 1.35, .65, .45, 5.4, E.a, 1, { zone: [0, 0], c: ADH_ }); }
    },
    dit(V, E) {
      return E.c > .57 ? ['<b>Le sang est trop concentré.</b> L’hypophyse libère beaucoup d’ADH, les aquaporines sont en place et l’eau retourne dans le sang. L’urine est rare et foncée.', '<b>The blood is too concentrated.</b> The pituitary gland releases a lot of ADH, the aquaporins are in place and water returns to the blood. There is little urine, and it is dark.']
        : E.c < .43 ? ['<b>Le sang est trop dilué.</b> Il y a très peu d’ADH et les aquaporines restent dans les cellules. L’eau en trop part dans une urine abondante et pâle.', '<b>The blood is too dilute.</b> There is very little ADH and the aquaporins stay inside the cells. The extra water leaves in a lot of pale urine.']
        : ['<b>Le sang est près de sa cible.</b> Il y a un peu d’ADH et une partie des aquaporines est en place.', '<b>The blood is near its target.</b> There is some ADH and part of the aquaporins are in place.'];
    }
  })
};
