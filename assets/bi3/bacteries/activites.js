/* two simulations: a potato salad left out, and a resistance gene that travels from one bacterium to another. BAbac, BAadn, BAplas, BAcercle and BAOR are in film.js */
const ACTIVITES = {
  /* growth rate in doublings per hour: the usual square-root model, calibrated at about 25 minutes per division at 37 °C and nothing below 6 °C */
  salade(r) {
    const TMIN = 6, TMAX = 48, B = .0519, dbl = T => { if (T <= TMIN || T >= TMAX) return 0; const q = B * (T - TMIN) * (1 - Math.exp(.3 * (T - TMAX))); return q * q; };
    const N0 = 1000, LMAX = 12, lieu = T => T < 6 ? 0 : T < 30 ? 1 : T < 55 ? 2 : 3;
    Bio.simu(r, {
      nom: ['Salade de pommes de terre laissée à une température choisie, et courbe du nombre de bactéries par gramme', 'Potato salad left at a chosen temperature, and curve of the number of bacteria per gram'], taille: [20, 8.8], tel: [11.2, 13.2],
      reglages: [{ id: 'T', nom: ['Température de la pièce', 'Temperature of the room'], min: 0, max: 80, pas: 2, v: 22, lu: q => [q + ' °C', q + ' °C'] }],
      recommencer: true, avance: 0,
      essais: [{ nom: '22 degrees, 6 hours', regle: { T: 22 }, avance: 12 }, { nom: '4 degrees, 12 hours', regle: { T: 4 }, avance: 24 }, { nom: '35 degrees, 4 hours', regle: { T: 36 }, avance: 8 }, { nom: '70 degrees', regle: { T: 70 }, avance: 8 }],
      etat: V => ({ h: 0, l: Math.log10(N0), P: [[0, Math.log10(N0)]], T: V.T }),
      pas: (dt, V, E) => {
        if (E.h >= 24) return; const T = V.T, pas_ = Math.min(.25, dt * .5);
        E.h = Math.min(24, E.h + pas_);
        E.l = T >= 60 ? Math.max(0, E.l - pas_ * 9) : Math.min(LMAX, E.l + pas_ * dbl(T) * Math.log10(2));
        if (E.h - E.P[E.P.length - 1][0] > .12 || E.h === 24) E.P.push([E.h, E.l]);
        if (Math.abs(T - E.T) > .5) { E.T = T; }
      },
      dessin: (t, V, E) => {
        const v = D.v, _ = Bio._, B_ = D.bords, T = V.T, L_ = lieu(T), x = v ? 0 : -5.3, y = v ? 2.9 : .4, w = v ? 9.6 : 10.4;
        const FOND = [['#dbeaf3', '#c6dde9'], ['#f3efe4', '#e6dfcd'], ['#fbe9cd', '#f6d9ab'], ['#f6d8cf', '#eeb9a9']][L_];
        Nat.bande(B_.h + .3, B_.b - .3, FOND);
        Bio.img('salade', x, y, w * .52); 
        const n = Math.min(90, Math.round(Math.max(0, E.l - 3) * 11));
        for (let i = 0; i < n; i++) { const a = hasard(i * 3 + 1) * 6.283, q = Math.sqrt(hasard(i * 3 + 2)) * w * .20, bx = x + q * Math.cos(a), by = y + q * Math.sin(a) * .5 + w * .02; BAbac(bx, by, w * .018, w * .011, { al: .95 }); }
        const tx = x - w * .40, t0 = y - w * .20, t1 = y + w * .22, ty = L(t0, t1, cl(T / 80));
        D.plaque(tx, (t0 + t1) / 2, w * .055, t1 - t0 + w * .05, '#ffffff', .95, w * .03);
        D.plaque(tx, L(t0, t1, 4 / 80) / 2 + L(t0, t1, 60 / 80) / 2, w * .035, (60 - 4) / 80 * (t1 - t0), '#f3c0a8', .9, w * .012);
        D.ligne([[tx, t0], [tx, ty]], T >= 60 ? '#c62f2b' : T <= 4 ? '#3f7fd0' : '#e07a2a', w * .022, 1); D.ball_([tx, ty], w * .030, T >= 60 ? '#c62f2b' : T <= 4 ? '#3f7fd0' : '#e07a2a', 1);
        D.pill(T + ' °C', tx + (v ? 1.15 : 1.35), ty, { size: v ? .44 : .5, bg: '#ffffff', fg: '#36414d' });
        D.pill(_('zone de 4|à 60 °C', 'the 4 to|60 °C zone'), tx - (v ? 1.15 : 1.35), (t0 + t1) / 2, { size: v ? .38 : .44, bg: '#f8ddd8', fg: '#8f1f1b' });
        D.pill(_([['au froid', 'in the cold'], ['sur le comptoir', 'on the counter'], ['au soleil', 'in the sun'], ['sur le feu', 'on the stove']][L_][0], [['au froid', 'in the cold'], ['sur le comptoir', 'on the counter'], ['au soleil', 'in the sun'], ['sur le feu', 'on the stove']][L_][1]), x, y + w * .30, { size: v ? .44 : .5, bg: '#ffffff', fg: '#36414d' });
        const G = D.graphe({ x: v ? .9 : 5.9, y: v ? -2.5 : .2, w: v ? 8.6 : 10.6, h: v ? 3.6 : 6.0, xmin: 0, xmax: 24, ymin: 3, ymax: 12, xs: [0, 6, 12, 18, 24], ys: [3, 6, 9, 12], fy: q => v ? ['10³', '10⁶', '10⁹', '10¹²'][(q - 3) / 3] : _(['1 000', '1 million', '1 milliard', '1 000 milliards'][(q - 3) / 3], ['1,000', '1 million', '1 billion', '1 trillion'][(q - 3) / 3]), size: v ? .36 : .34, xt: _('heures', 'hours'), yt: v ? '' : _('bactéries par gramme', 'bacteria per gram') });
        G.axes(1); G.trace(E.P.map(q => [q[0], Math.max(3, Math.min(12, q[1]))]), '#2e7d46', 1e9, 1);
        const [dx0, dy0] = G.P(2, 3), [, dy1] = G.P(2, 11.4); D.ligne([[dx0, dy0], [dx0, dy1]], '#c62f2b', .06, .8, { tirets: 1 });
        D.pill(_('2 heures', '2 hours'), dx0, G.P(2, 9.4)[1], { size: v ? .38 : .44, bg: '#f8ddd8', fg: '#8f1f1b' });
        const [px, py] = G.P(E.h, Math.max(3, Math.min(12, E.l))); D.ball_([px, py], .14, '#2e7d46', 1);
        D.pill(_(Math.round(E.h * 10) / 10 + ' h', Math.round(E.h * 10) / 10 + ' h'), px, py + .55, { size: v ? .4 : .46, bg: '#d9efdf', fg: '#1d5c33' });
      },
      dit: (V, E) => {
        const T = V.T, f = Math.round(Math.pow(10, E.l - 3));
        if (T >= 60) return ['<b>Plus de 60 °C.</b> Les bactéries meurent : c’est pour ça qu’on garde les plats chauds au-dessus de 60 °C et qu’on réchauffe les restes jusqu’à 74 °C. Les endospores, elles, restent.', '<b>Over 60 °C.</b> The bacteria die: that is why hot dishes are kept above 60 °C and leftovers reheated to 74 °C. The endospores, though, stay.'];
        if (T <= 4) return ['<b>4 °C ou moins.</b> Les bactéries sont encore là, mais elles se divisent si lentement que le nombre bouge à peine.', '<b>4 °C or less.</b> The bacteria are still there, but they divide so slowly that the number hardly moves.'];
        const d = dbl(T), tps = d > 0 ? Math.round(60 / d) : 0;
        return [`<b>${T} °C, après ${Math.round(E.h * 10) / 10} h : ${f} fois plus de bactéries.</b> ` + (d > 0 ? `À cette température, elles doublent toutes les ${tps} minutes. ` : 'À cette température, elles ne se multiplient presque pas. ') + 'Entre 4 et 60 °C, deux heures au maximum.',
          `<b>${T} °C, after ${Math.round(E.h * 10) / 10} h: ${f} times more bacteria.</b> ` + (d > 0 ? `At that temperature they double every ${tps} minutes. ` : 'At that temperature they barely multiply. ') + 'Between 4 and 60 °C, two hours at most.'];
      }
    });
  },

  /* 40 bacteria in a dish: one carries a resistance plasmid, which conjugation can pass on */
  plasmide(r) {
    const N = 40, POS = Array.from({ length: N }, (_q, i) => { const a = i * 2.39996, q = Math.sqrt((i + .6) / N); return [q * Math.cos(a), q * Math.sin(a)]; });
    const voisins = POS.map((p, i) => POS.map((q, j) => [j, Math.hypot(p[0] - q[0], p[1] - q[1])]).filter(([j, d]) => j !== i && d < .42).map(([j]) => j));
    Bio.simu(r, {
      nom: ['Boîte de 40 bactéries dont une résistante, avec ou sans conjugaison, et part des résistantes au fil du temps', 'Dish of 40 bacteria, one of them resistant, with or without conjugation, and share of resistant ones over time'], taille: [20, 8.8], tel: [11.2, 13.2],
      choix: [{ id: 'c', nom: ['Conjugaison', 'Conjugation'], options: [['non', 'off'], ['oui', 'on']], v: 0 }],
      boutons: [{ nom: ['Donner l’antibiotique', 'Give the antibiotic'], fait: (E) => { if (E.anti < 0) E.anti = E.h; } }],
      repart: ['c'], recommencer: true, avance: 0,
      essais: [{ nom: 'no conjugation, 6 hours', regle: { c: 0 }, avance: 9 }, { nom: 'conjugation on, 6 hours', regle: { c: 1 }, avance: 9 }, { nom: 'conjugation on, then antibiotic', regle: { c: 1 }, avance: 9, bouton: 0 }],
      etat: V => ({ h: 0, R: Array.from({ length: N }, (_q, i) => i === 0), V_: Array.from({ length: N }, () => true), anti: -1, P: [[0, 100 / N]], c: V.c }),
      pas: (dt, V, E) => {
        if (E.h >= 12) return; const av = E.h; E.h = Math.min(12, E.h + dt * .5);
        if (V.c === 1) for (let i = 0; i < N; i++) if (E.R[i] && E.V_[i]) voisins[i].forEach(j => { if (!E.R[j] && E.V_[j] && Math.random() < dt * .16) E.R[j] = true; });
        if (E.anti >= 0 && av < E.anti + .6 && E.h >= E.anti + .6) for (let i = 0; i < N; i++) if (!E.R[i]) E.V_[i] = false;
        if (E.anti >= 0 && E.h > E.anti + 1.4) for (let i = 0; i < N; i++) if (!E.V_[i] && Math.random() < dt * .35 && voisins[i].some(j => E.V_[j])) { E.V_[i] = true; E.R[i] = true; }
        const part = E.V_.filter((q, i) => q && E.R[i]).length / Math.max(1, E.V_.filter(Boolean).length) * 100;
        if (E.h - E.P[E.P.length - 1][0] > .15 || E.h === 12) E.P.push([E.h, part]);
      },
      dessin: (t, V, E) => {
        const v = D.v, _ = Bio._, x = v ? 0 : -5.4, y = v ? 2.8 : .3, R = v ? 2.8 : 3.9;
        Nat.bande(D.bords.h + .3, D.bords.b - .3, ['#f2f7f6', '#e1eeeb']);
        const mort = E.anti >= 0 && E.h > E.anti && E.h < E.anti + .6;
        D.ligne(BAcercle(x, y, R), '#c6d2d6', .22, 1, { ferme: 1, plein: mort ? '#f7eaea' : '#f3f7f4' });
        D.ligne(BAcercle(x, y, R * .93), '#dde7e6', .08, .9, { ferme: 1 });
        POS.forEach((p, i) => { const bx = x + p[0] * R * .84, by = y + p[1] * R * .84, res = E.R[i], viv = E.V_[i];
          BAbac(bx, by, R * .072, R * .046, { al: viv ? 1 : .22, c: res ? '#c62f2b' : '#d8ae4c' }); if (res && viv) BAplas(bx, by, R * .028, .95);
          if (V.c === 1 && res && viv) voisins[i].forEach(j => { if (!E.R[j] || !E.V_[j]) return; if (j < i) return; const q = POS[j]; D.ligne([[bx, by], [x + q[0] * R * .84, y + q[1] * R * .84]], '#8fcfae', .05, .35); }); });
        D.pill(_('résistante', 'resistant'), x - (v ? 1.7 : R * .55), v ? -.9 : y - R - .6, { size: v ? .4 : .46, bg: '#f8ddd8', fg: '#8f1f1b' });
        D.pill(_('sensible', 'sensitive'), x + (v ? 1.7 : R * .55), v ? -.9 : y - R - .6, { size: v ? .4 : .46, bg: '#ffecc2', fg: '#6d4800' });
        if (E.anti >= 0) Bio.img('gelule', x + (v ? 3.3 : 2.9), y + R * (v ? 1.0 : .86), v ? 1.8 : 2.2, { al: .95, rot: -.35 });
        const G = D.graphe({ x: v ? .6 : 6.0, y: v ? -3.4 : .2, w: v ? 9.2 : 10.4, h: v ? 2.8 : 5.8, xmin: 0, xmax: 12, ymin: 0, ymax: 100, xs: [0, 3, 6, 9, 12], ys: [0, 50, 100], fy: q => _(q + ' %', q + '%'), size: v ? .36 : .34, xt: _('heures', 'hours'), yt: v ? '' : _('bactéries résistantes', 'resistant bacteria') });
        G.axes(1); G.trace(E.P, '#c62f2b', 1e9, 1);
        if (E.anti >= 0 && E.anti <= 12) { const [ax, ay0] = G.P(E.anti, 0), [, ay1] = G.P(E.anti, 100); D.ligne([[ax, ay0], [ax, ay1]], '#4a2a94', .06, .8, { tirets: 1 }); D.pill(_('antibiotique', 'antibiotic'), ax, ay1 + .45, { size: v ? .38 : .44, bg: '#e8dffa', fg: '#4a2a94' }); }
      },
      dit: (V, E) => {
        const viv = E.V_.filter(Boolean).length, res = E.V_.filter((q, i) => q && E.R[i]).length, p = Math.round(res / Math.max(1, viv) * 100);
        if (E.anti >= 0 && E.h > E.anti + .6) return [`<b>Après l’antibiotique : ${viv} bactéries vivantes, toutes résistantes.</b> Les sensibles sont mortes. Celles qui restent se divisent et remplissent la boîte : la population entière porte maintenant le plasmide.`, `<b>After the antibiotic: ${viv} living bacteria, all resistant.</b> The sensitive ones died. The ones left divide and fill the dish: the whole population now carries the plasmid.`];
        if (V.c === 0) return [`<b>Sans conjugaison : ${res} résistante sur ${viv}.</b> Le gène reste dans sa cellule et dans ses filles. Donne l’antibiotique pour voir ce qui survit.`, `<b>Without conjugation: ${res} resistant out of ${viv}.</b> The gene stays in its own cell and its daughters. Give the antibiotic to see what survives.`];
        return [`<b>Avec conjugaison : ${p} % des bactéries sont résistantes.</b> Chaque tube vert passe une copie du plasmide à une voisine, même d’une autre espèce. Donne l’antibiotique quand tu veux.`, `<b>With conjugation: ${p} % of the bacteria are resistant.</b> Every green tube passes a copy of the plasmid to a neighbour, even of another species. Give the antibiotic whenever you like.`];
      }
    });
  }
};
