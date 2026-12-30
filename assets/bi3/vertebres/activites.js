/* two simulations: the lizard and the mouse on the same day, and the tadpole racing a drying pond. VRthermo is in film.js */
const ACTIVITES = {
  /* same mass, same place: what the body temperature and the day's food become */
  chaleur(r) {
    /* a small lizard on its stone, and a mouse of the same mass */
    const VRlezard = (x, y, s, al = 1, t = 0, bouge = 1) => {
      if (al < .02) return;
      const c = '#8a8f5a', on = Math.sin(t * 2.2) * s * .06 * bouge;
      D.ligne([[x + s * .52, y + on * .4], [x + s * 1.05, y + s * .10 + on], [x + s * 1.52, y - s * .02]], c, s * .12, al, { k: 1 });
      D.ligne(VRcercle(x, y, s * .62, s * .26), sombre(c, .25), s * .05, al, { ferme: 1, plein: c });
      D.ligne(VRcercle(x - s * .78, y + s * .04, s * .26, s * .17), sombre(c, .25), s * .04, al, { ferme: 1, plein: clair(c, .12) });
      D.ball_([x - s * .86, y + s * .08], s * .045, '#20303a', al);
      [-.26, .28].forEach(u => D.ligne([[x + s * u, y - s * .16], [x + s * (u - .12), y - s * .40], [x + s * (u + .10), y - s * .46]], c, s * .09, al, { k: 1 }));
      for (let i = 0; i < 5; i++) D.ligne([[x - s * .34 + i * s * .17, y + s * .22], [x - s * .34 + i * s * .17, y - s * .22]], sombre(c, .16), s * .035, al * .45);
    };
    const VRsouris = (x, y, s, al = 1, t = 0) => {
      if (al < .02) return;
      const c = '#9b8f84', on = Math.sin(t * 6) * s * .03;
      D.ligne([[x + s * .52, y - s * .10], [x + s * 1.00, y + s * .18 + on], [x + s * 1.30, y - s * .10 + on]], melange(c, '#e8d8d0', .4), s * .06, al, { k: 1 });
      D.ligne(VRcercle(x, y, s * .58, s * .44), sombre(c, .25), s * .05, al, { ferme: 1, plein: c });
      D.ligne(VRcercle(x - s * .62, y + s * .10, s * .30, s * .27), sombre(c, .25), s * .04, al, { ferme: 1, plein: clair(c, .10) });
      D.ligne(VRcercle(x - s * .58, y + s * .40, s * .20, s * .20), sombre(c, .25), s * .04, al, { ferme: 1, plein: '#d9b7b0' });
      D.ball_([x - s * .80, y + s * .14], s * .05, '#20303a', al);
      D.ball_([x - s * .92, y + s * .04], s * .04, '#d9a0a0', al);
      [[-.22, 1], [.24, 1]].forEach(([u, d]) => D.ligne([[x + s * u, y - s * .28], [x + s * (u - .06), y - s * .52]], c, s * .08, al, { k: 1 }));
      for (let i = 0; i < 6; i++) D.ligne([[x - s * .92, y + s * .06], [x - s * (1.20 + .1 * (i % 2)), y + s * (.02 + .10 * (i - 2.5))]], melange(c, '#ffffff', .5), s * .025, al * .8);
    };
    const TC = (T, soleil) => Math.min(40, T + (soleil ? 9 : 1.5));                  /* body temperature of the ectotherm */
    const ECTO = (T, soleil) => { const b = TC(T, soleil); return b < 15 ? 0 : 9 * Math.pow(2, (b - 30) / 10); };
    const ENDO = T => 60 + 1.8 * (37 - T);
    const etat = (T, soleil) => { const b = TC(T, soleil); return b < 15 ? 0 : b < 25 ? 1 : 2; };   /* stopped, slow, active */
    Bio.simu(r, {
      nom: ['Un lézard et une souris de 40 g, au même endroit : tu changes la température de l’air, et tu regardes la température du corps et le repas de la journée', 'A lizard and a mouse of 40 g, in the same place: you change the air temperature, and you watch the body temperature and the day’s food'],
      taille: [20, 8.8], tel: [11.2, 13.2],
      reglages: [
        { id: 'T', nom: ['Température de l’air', 'Air temperature'], min: -10, max: 36, pas: 1, v: 18, lu: q => [q + ' °C', q + ' °C'] }
      ],
      choix: [
        { id: 'a', nom: ['L’animal', 'The animal'], options: [['un lézard', 'a lizard'], ['une souris', 'a mouse']], v: 0 },
        { id: 's', nom: ['Le ciel', 'The sky'], options: [['du soleil', 'sunshine'], ['de l’ombre', 'shade']], v: 0 }
      ],
      recommencer: true, avance: 0,
      essais: [
        { nom: 'cool lizard in the sun', regle: { T: 12, a: 0, s: 0 }, avance: 5 },
        { nom: 'cool lizard in the shade', regle: { T: 12, a: 0, s: 1 }, avance: 5 },
        { nom: 'the mouse in the cold', regle: { T: -6, a: 1, s: 0 }, avance: 5 },
        { nom: 'warm day, both', regle: { T: 30, a: 0, s: 0 }, avance: 5 }
      ],
      etat: () => ({ t: 0 }),
      pas: (dt, V, E) => { E.t += Math.min(.5, dt); },
      dessin: (t, V, E) => {
        const v = D.v, _ = Bio._, lez = V.a === 0, soleil = V.s === 0, T = V.T;
        const bx = v ? 0 : -5.0, by = v ? 3.4 : .2, bw = v ? 10.4 : 9.0, bh = v ? 5.4 : 6.4;
        D.plaque(bx, by, bw, bh, T < 0 ? '#e6eef4' : T < 18 ? '#eaf1ee' : '#f6efdf', 1, .2);
        const sol = by - bh / 2 + (v ? 1.3 : 1.5);
        D.plaque(bx, sol - (v ? .9 : 1.0), bw - .3, v ? 1.8 : 2.0, '#cfc3a6', 1, .12);
        D.plaque(bx + (v ? 2.4 : 2.2), sol + (v ? .18 : .2), v ? 3.0 : 3.4, v ? .55 : .6, '#b9ae95', 1, .14);   /* a flat stone */
        if (soleil) {
          D.ball(melange('#f3cc2e', '#f0a020', .35), bx - bw / 2 + (v ? 1.4 : 1.5), by + bh / 2 - (v ? 1.1 : 1.2), v ? .55 : .62, .95);
          for (let i = 0; i < 7; i++) { const u = mod(t * .25 + i * .14, 1), x0 = bx - bw / 2 + 1.0 + u * (bw - 2.0); D.ligne([[x0, by + bh / 2 - .5], [x0 - .5, by + bh / 2 - 1.6]], '#f0c850', .07, .4); }
        } else {
          const tx = bx - bw / 2 + (v ? 1.8 : 2.0), ty = by + bh / 2 - (v ? 1.1 : 1.2), r = v ? .9 : 1.05;
          D.ligne([[tx, ty], [tx + r * .2, ty - r * 1.5]], '#8a7152', r * .22, .95);
          [[-.6, .1, 1], [.5, .25, .95], [-.05, .5, 1.05]].forEach(([dx, dy, f]) => VRovale(tx + r * dx, ty + r * dy, r * f, r * .62 * f, '#8fae7e', .95));
        }
        const corps = lez ? TC(T, soleil) : 37, e = etat(T, soleil), kJ = lez ? ECTO(T, soleil) : ENDO(T);
        const ax = bx + (v ? 2.2 : 2.0), ay = sol + (v ? 1.0 : 1.1);
        if (lez) VRlezard(ax - (v ? .5 : .6), ay, v ? 1.5 : 1.8, 1, t, e === 2 ? 1 : 0);
        else VRsouris(ax - (v ? .5 : .6), ay, v ? 1.4 : 1.7, 1, t);
        if (lez) D.pill(_(e === 0 ? 'trop froid : il s’arrête' : e === 1 ? 'il se chauffe, encore lent' : 'assez chaud : il chasse', e === 0 ? 'too cold: it stops' : e === 1 ? 'warming up, still slow' : 'warm enough: it hunts'), ax, ay - (v ? 1.5 : 1.7), { al: 1, size: v ? .32 : .40, bg: e === 2 ? '#d9efdf' : e === 1 ? '#ffecc2' : '#dbe6fb', fg: e === 2 ? '#1d5c33' : e === 1 ? '#6d4800' : '#1f3f9e' });
        else D.pill(_('37 °C, par tous les temps', '37 °C, whatever the weather'), ax, ay - (v ? 1.5 : 1.7), { al: 1, size: v ? .32 : .40, bg: '#f8ddd8', fg: '#8f1f1b' });
        VRthermo(bx - bw / 2 + (v ? 1.2 : 1.3), by - (v ? .6 : .4), v ? 2.4 : 3.0, (corps + 10) / 50, 1, corps >= 30 ? '#b23a2e' : corps >= 15 ? '#c98a1a' : '#2a6fb0');
        const nx = v ? 0 : 5.6, ny = v ? -.1 : 3.5, pw = v ? 9.8 : 7.8, pas = v ? 1.1 : 1.4;
        [[_('température du corps', 'body temperature'), Math.round(corps) + ' °C', corps >= 30 ? '#8f1f1b' : corps >= 15 ? '#6d4800' : '#1f3f9e'],
        [_('repas de la journée', 'the day’s food'), (kJ < 1 ? kJ.toFixed(1) : Math.round(kJ)) + ' kJ', kJ > 60 ? '#8f1f1b' : '#1d5c33'],
        [_('part du repas de la souris', 'share of the mouse’s food'), Math.round(100 * kJ / ENDO(T)) + ' %', '#4a2a94']].forEach(([s2, val, cc], i) => {
          const y = ny - i * pas;
          D.plaque(nx, y, pw, v ? 1.05 : 1.2, '#ffffff', .92, .22);
          D.big(s2, nx - pw / 2 + .35, y - (v ? .12 : .14), v ? .34 : .40, 1, { c: '#3b4650', w: 600, al: 'left' });
          D.big(val, nx + pw / 2 - .35, y - (v ? .14 : .16), v ? .46 : .54, 1, { c: cc, w: 700, al: 'right' });
        });
        const g = D.graphe(v ? { x: 0, y: -4.2, w: 9.6, h: 2.0, xmin: -10, xmax: 36, ymin: 0, ymax: 140, xs: [-10, 10, 30], ys: [0, 70, 140], size: .34, xt: _('air (°C)', 'air (°C)'), yt: _('kJ / jour', 'kJ / day') }
          : { x: 5.6, y: -2.1, w: 7.8, h: 2.3, xmin: -10, xmax: 36, ymin: 0, ymax: 140, xs: [-10, 0, 10, 20, 30], ys: [0, 70, 140], size: .38, xt: _('température de l’air (°C)', 'air temperature (°C)'), yt: _('kJ / jour', 'kJ / day') });
        g.axes(1);
        g.trace(Array.from({ length: 47 }, (_x, i) => [-10 + i, ENDO(-10 + i)]), '#b23a2e', 1e9, .85);
        g.trace(Array.from({ length: 47 }, (_x, i) => [-10 + i, ECTO(-10 + i, soleil)]), '#2a6fb0', 1e9, .85);
        D.ball(lez ? '#2a6fb0' : '#b23a2e', ...g.P(T, Math.min(140, kJ)), .17, 1);
      },
      dit: (V) => {
        const lez = V.a === 0, soleil = V.s === 0, T = V.T, corps = lez ? TC(T, soleil) : 37, e = etat(T, soleil);
        const kJ = lez ? ECTO(T, soleil) : ENDO(T), part = Math.round(100 * ECTO(T, soleil) / ENDO(T));
        if (!lez) return ['La souris tient son corps à 37 °C : à ' + T + ' °C, il lui faut ' + Math.round(kJ) + ' kJ, et plus l’air est froid, plus elle doit manger.', 'The mouse holds its body at 37 °C: at ' + T + ' °C it needs ' + Math.round(kJ) + ' kJ, and the colder the air, the more it has to eat.'];
        if (e === 0) return ['À ' + T + ' °C' + (soleil ? ' au soleil' : ' à l’ombre') + ', le corps du lézard tombe à ' + Math.round(corps) + ' °C : il ne chasse plus, mais il ne mange presque rien non plus.', 'At ' + T + ' °C' + (soleil ? ' in the sun' : ' in the shade') + ', the lizard’s body drops to ' + Math.round(corps) + ' °C: it stops hunting, but it hardly eats either.'];
        return ['Le lézard est à ' + Math.round(corps) + ' °C et demande ' + (kJ < 1 ? kJ.toFixed(1) : Math.round(kJ)) + ' kJ : environ ' + part + ' % du repas de la souris.', 'The lizard is at ' + Math.round(corps) + ' °C and needs ' + (kJ < 1 ? kJ.toFixed(1) : Math.round(kJ)) + ' kJ: about ' + part + '% of the mouse’s food.'];
      }
    });
  },

  /* the tadpole has to finish before the pond does */
  tetard(r) {
    const JOURS = T => 40 * Math.pow(2, (20 - T) / 8);                 /* days to metamorphosis */
    const PERTE = (T, soleil) => .10 + (.10 + .018 * (T - 8)) * (soleil ? 1 : .5);   /* cm of water lost a day */
    const SEC = (T, P, soleil) => Math.min(400, P / PERTE(T, soleil));   /* days before the pond is dry */

    Bio.simu(r, {
      nom: ['Une mare de printemps : le têtard doit finir sa métamorphose avant que l’eau disparaisse. L’eau chaude le fait grandir plus vite, mais elle fait aussi baisser la mare plus vite', 'A spring pond: the tadpole has to finish its metamorphosis before the water is gone. Warm water makes it grow faster, but it also makes the pond drop faster'],
      taille: [20, 8.8], tel: [11.2, 13.2],
      reglages: [
        { id: 'T', nom: ['Température de l’eau', 'Water temperature'], min: 8, max: 28, pas: 1, v: 16, lu: q => [q + ' °C', q + ' °C'] },
        { id: 'P', nom: ['Profondeur de la mare', 'Depth of the pond'], min: 10, max: 60, pas: 2, v: 30, lu: q => [q + ' cm', q + ' cm'] }
      ],
      choix: [{ id: 's', nom: ['La mare est', 'The pond is'], options: [['au soleil', 'in the sun'], ['à l’ombre', 'in the shade']], v: 0 }],
      recommencer: true, avance: 0,
      essais: [
        { nom: 'warm and shallow', regle: { T: 26, P: 12, s: 0 }, avance: 14 },
        { nom: 'cold and deep', regle: { T: 10, P: 56, s: 1 }, avance: 14 },
        { nom: 'warm and deep', regle: { T: 26, P: 50, s: 0 }, avance: 14 },
        { nom: 'cold and shallow', regle: { T: 10, P: 14, s: 0 }, avance: 14 }
      ],
      etat: () => ({ j: 0 }),
      pas: (dt, V, E) => { E.j = Math.min(130, E.j + Math.min(.5, dt) * 9); },
      dessin: (t, V, E) => {
        const v = D.v, _ = Bio._, soleil = V.s === 0, T = V.T, P = V.P, j = E.j;
        const nJ = JOURS(T), nS = SEC(T, P, soleil), tient = nJ <= nS;
        const bx = v ? 0 : -5.0, by = v ? 3.4 : .2, bw = v ? 10.4 : 9.0, bh = v ? 5.4 : 6.4;
        D.plaque(bx, by, bw, bh, '#eef4ea', 1, .2);
        const bas = by - bh / 2 + (v ? .5 : .55), haut0 = by + bh / 2 - (v ? 1.3 : 1.4);
        const reste = Math.max(0, 1 - j / nS), k = cl(j / nJ);
        const haut = bas + (haut0 - bas) * reste;
        D.plaque(bx, (bas + by - bh / 2) / 2, bw - .3, (bas - (by - bh / 2)) + .3, '#bba77f', 1, .1);
        if (reste > .01) {
          D.plaque(bx, (bas + haut) / 2, bw - 1.2, haut - bas, '#bfdfe8', .92, .12);
          for (let i = 0; i < 8; i++) { const u = mod(t * .18 + i * .13, 1); D.ligne([[bx - bw / 2 + .9 + u * (bw - 1.8), haut - .12], [bx - bw / 2 + 1.5 + u * (bw - 1.8), haut - .12]], '#ffffff', .06, .4); }
        }
        if (k < 1 && reste > .01) VRtetard(bx, (bas + haut) / 2, v ? .85 : 1.0, k, 1, t);
        else if (k >= 1) { VRtetard(bx + (v ? 3.2 : 2.9), Math.max(bas + (v ? .55 : .6), haut + (v ? .5 : .55)) + Math.abs(Math.sin(t * 2)) * (v ? .45 : .5), v ? .85 : 1.0, 1, 1, t); }
        else VRtetard(bx, bas + (v ? .25 : .3), v ? .85 : 1.0, k, .45, 0);
        D.pill(_('jour ' + Math.round(j), 'day ' + Math.round(j)), bx - bw / 2 + (v ? 1.5 : 1.6), by + bh / 2 - (v ? .45 : .5), { al: 1, size: v ? .34 : .42, bg: '#ffffff', fg: '#3b4650' });
        if (k >= 1) D.pill(_('la métamorphose est finie : il sort', 'metamorphosis is over: it climbs out'), bx + (v ? 0 : 1.6), by + bh / 2 - (v ? 1.5 : .5), { al: 1, size: v ? .32 : .42, bg: '#d9efdf', fg: '#1d5c33' });
        else if (reste <= .01) D.pill(_('la mare est à sec, trop tôt', 'the pond is dry, too soon'), bx + (v ? 0 : 1.6), by + bh / 2 - (v ? 1.5 : .5), { al: 1, size: v ? .32 : .42, bg: '#f8ddd8', fg: '#8f1f1b' });
        const nx = v ? 0 : 5.6, ny = v ? -.1 : 3.5, pw = v ? 9.8 : 7.8, pasy = v ? 1.1 : 1.4;
        [[_('métamorphose en', 'metamorphosis in'), Math.round(nJ) + _(' jours', ' days'), '#1d5c33'],
        [_('mare à sec en', 'pond dry in'), Math.round(nS) + _(' jours', ' days'), '#1f3f9e'],
        [_('marge', 'margin'), (tient ? '+' : '') + Math.round(nS - nJ) + _(' jours', ' days'), tient ? '#1d5c33' : '#8f1f1b']].forEach(([s2, val, cc], i) => {
          const y = ny - i * pasy;
          D.plaque(nx, y, pw, v ? 1.05 : 1.2, '#ffffff', .92, .22);
          D.big(s2, nx - pw / 2 + .35, y - (v ? .12 : .14), v ? .34 : .40, 1, { c: '#3b4650', w: 600, al: 'left' });
          D.big(val, nx + pw / 2 - .35, y - (v ? .14 : .16), v ? .44 : .52, 1, { c: cc, w: 700, al: 'right' });
        });
        const g = D.graphe(v ? { x: 0, y: -4.2, w: 9.6, h: 2.0, xmin: 8, xmax: 28, ymin: 0, ymax: 130, xs: [8, 18, 28], ys: [0, 65, 130], size: .34, xt: _('eau (°C)', 'water (°C)'), yt: _('jours', 'days') }
          : { x: 5.6, y: -2.1, w: 7.8, h: 2.3, xmin: 8, xmax: 28, ymin: 0, ymax: 130, xs: [8, 13, 18, 23, 28], ys: [0, 65, 130], size: .38, xt: _('température de l’eau (°C)', 'water temperature (°C)'), yt: _('jours', 'days') });
        g.axes(1);
        g.trace(Array.from({ length: 21 }, (_x, i) => [8 + i, Math.min(130, JOURS(8 + i))]), '#2e7d46', 1e9, .9);
        g.trace(Array.from({ length: 21 }, (_x, i) => [8 + i, Math.min(130, SEC(8 + i, P, soleil))]), '#2a6fb0', 1e9, .9);
        D.ball(tient ? '#1d5c33' : '#b23a2e', ...g.P(T, Math.min(130, nJ)), .17, 1);
      },
      dit: (V, E) => {
        const soleil = V.s === 0, nJ = Math.round(JOURS(V.T)), nS = Math.round(SEC(V.T, V.P, soleil));
        if (E.j < 1) return ['Au départ, la mare a ' + V.P + ' cm d’eau à ' + V.T + ' °C : il faut ' + nJ + ' jours au têtard, et l’eau devrait durer ' + nS + ' jours.', 'At the start the pond has ' + V.P + ' cm of water at ' + V.T + ' °C: the tadpole needs ' + nJ + ' days, and the water should last ' + nS + ' days.'];
        if (nJ <= nS) return ['Il s’en sort : ' + nJ + ' jours de métamorphose contre ' + nS + ' jours d’eau, soit ' + (nS - nJ) + ' jours de marge.', 'It makes it: ' + nJ + ' days of metamorphosis against ' + nS + ' days of water, so ' + (nS - nJ) + ' days of margin.'];
        return ['Il manque ' + (nJ - nS) + ' jours : la mare sèche avant que les poumons soient prêts.', 'It is ' + (nJ - nS) + ' days short: the pond dries before the lungs are ready.'];
      }
    });
  }
};
