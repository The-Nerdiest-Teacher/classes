const ACTIVITES = {
  /* the same friction stops two carts: same p, same time; same kinetic energy, same distance */
  freiner(root) {
    const F = 4, LONG = 8, A = { m: 2, v: 3 }, tr = Dc.tr, Q = (m, v) => ({ m, v, p: m * v, E: .5 * m * v * v, T: m * v / F, d: Math.min(LONG, .5 * m * v * v / F), libre: .5 * m * v * v / F }), a = Q(A.m, A.v);
    /* [mass of the lower cart, 't' = time or 'd' = distance, times] */
    const DEFIS = [[4, 't', 1], [.5, 'd', 1], [1.5, 't', 1], [4.5, 'd', 1], [3, 't', 2], [1, 'd', 2]], q = S => Q(DEFIS[S.i][0], S.v), place = (k, t) => { const u = Math.min(t, k.T), s = k.v * u - F / k.m * u * u / 2; return Math.min(LONG, s); }, fin = k => k.libre > LONG ? (k.v - Math.sqrt(k.v * k.v - 2 * F / k.m * LONG)) / (F / k.m) : k.T;
    const S = Dc.sim(root, {
      cadre: [18, 8.6], tel: [10.6, 11.6], nom: ['Deux chariots sur deux rails, avec leur temps et leur distance d’arrêt', 'Two carts on two tracks, with their stopping time and distance'],
      curseurs: { v: { nom: ['Vitesse du chariot du bas', 'Speed of the lower cart'], min: .5, max: 8, pas: .1, val: 3, u: 'm/s', texte: v => Dc.q(v, 1, 'm/s') } },
      boutons: { lancer: [['Lancer', 'Launch'], S => { S.fin = 0; S.zero(true); bouts(S); S.dit('…', '…'); }], suivant: [['Défi suivant', 'Next challenge'], S => { S.i = (S.i + 1) % DEFIS.length; S.fin = 0; S.zero(); bouts(S); dire(S); }] },
      etat: { i: 0, fin: 0 }, change: S => { S.fin = 0; S.zero(); bouts(S); dire(S); }, langue: S => S.fin ? bilan(S) : dire(S),
      tic: S => { if (S.t >= Math.max(a.T, fin(q(S))) + .15) { S.marche = false; S.fin = 1; bouts(S); bilan(S); } },
      dessin: (d, S) => {
        const v = d.v, C = Dc.C, b = q(S), z = v ? 1.10 : 1.34, x0 = v ? -4.45 : -7.95, w = v ? 1.6 : 2.0, D_ = DEFIS[S.i], temps = S.fin ? 99 : S.marche ? S.t : 0; D.plaque(0, 0, 24, 14, '#e9eff7', 1, 0);
        const quoi = D_[1] === 't' ? (D_[2] > 1 ? tr('deux fois plus de temps', 'twice as much time') : tr('même temps d’arrêt', 'same stopping time')) : (D_[2] > 1 ? tr('deux fois plus de distance', 'twice the distance') : tr('même distance d’arrêt', 'same stopping distance')); Dc.lab(`${tr('Défi', 'Challenge')} ${S.i + 1}${tr(' : ', ': ')}${quoi}`, v ? 0 : -3.2, v ? 5.05 : 3.55, 1, Dc.P.or, v ? .50 : .56);
        [[a, v ? 2.45 : .95, '#1f55e0', 0], [b, v ? -2.35 : -2.35, '#e86400', 1]].forEach(([k, y, c, bas]) => {
          const s = place(k, temps), X = x0 + s * z, arr = temps >= fin(k) && (S.marche || S.fin); Dc.rail([x0 - .9, y - .02], [x0 + LONG * z + .55, y - .02], 1); D.plaque(x0 + LONG * z + .62 + w / 2 - .5, y + .32, .22, .8, '#5b6680', 1, .05);
          for (let m = 0; m <= LONG; m++) { D.ligne([[x0 + m * z, y - .30], [x0 + m * z, y - .48]], INK, .04, 1); if (m % 2 === 0) D.big(m + (m === LONG ? ' m' : ''), x0 + m * z + (m === LONG ? .16 : 0), y - .78, .40, 1, { w: 650 }); }
          if (s > .02) D.ligne([[x0, y - .16], [X, y - .16]], C.F, .10, .75); Dc.chariot(X, y, w, { c, txt: Dc.q(k.m, 1, 'kg') }); if (S.marche && !arr) Dc.vec(X - w / 2 - .02, y + .38, -.95, 0, C.F, { nom: '', al: 1 }); if (!S.marche && !S.fin) Dc.vec(X + w / 2 + .04, y + .38, .30 * k.v + .25, 0, C.v, { nom: '', val: Dc.q(k.v, 1, 'm/s'), cote: 1, ou: .55, size: .46 }); if (arr) D.big(Dc.q(s, 2, 'm'), Math.min(X, x0 + LONG * z - .6), y + 1.45, .50, 1, { c: C.F, w: 740 });
          const montre = !bas || S.fin, T = Dc.q(Math.min(temps, fin(k)), 2, 's'); if (v) { const yy = y - 1.75; Dc.ecran(T, x0 + .95, yy, 1, .50); D.big('p = ' + (montre ? Dc.q(k.p, 1, 'kg·m/s') : '…'), -1.75, yy, .46, 1, { al: 'left', c: En.p, w: 740 }); D.big(`${En.Ec} = ` + (montre ? Dc.q(k.E, 1, 'J') : '…'), 2.35, yy, .46, 1, { al: 'left', c: C.Ec, w: 740 }); } else { Dc.ecran(T, 5.75, y + 1.05, 1, .62); D.big('p = ' + (montre ? Dc.q(k.p, 1, 'kg·m/s') : '…'), 4.55, y + .05, .50, 1, { al: 'left', c: En.p, w: 740 }); D.big(`${En.Ec} = ` + (montre ? Dc.q(k.E, 1, 'J') : '…'), 4.55, y - .72, .50, 1, { al: 'left', c: C.Ec, w: 740 }); }
        }); if (!v) D.big(tr('frottement : 4,0 N', 'friction: 4.0 N'), 6.1, 3.55, .48, 1, { c: C.F, w: 700 }); else D.big(tr('frottement : 4,0 N', 'friction: 4.0 N'), 0, -5.25, .44, 1, { c: C.F, w: 700 });
      }
    });
    function bouts(S) { S.bouton_lancer.disabled = S.marche; }
    function dire(S) { const [, k, n] = DEFIS[S.i]; if (k === 't') S.dit(`Le chariot du haut s’arrête en 1,50 s. Celui du bas doit s’arrêter en ${Dc.nb(1.5 * n, 2)} s.`, `The upper cart stops in 1.50 s. The lower one must stop in ${Dc.nb(1.5 * n, 2)} s.`); else S.dit(`Le chariot du haut s’arrête sur 2,25 m. Celui du bas doit s’arrêter sur ${Dc.nb(2.25 * n, 2)} m.`, `The upper cart stops in 2.25 m. The lower one must stop in ${Dc.nb(2.25 * n, 2)} m.`); }
    function bilan(S) {
      const b = q(S), [, k, n] = DEFIS[S.i], T = Dc.nb(b.T, 2), d = Dc.nb(b.libre, 2); if (b.libre > LONG + 1e-9) return S.dit('Trop vite! Le chariot du bas frappe le butoir avant de s’arrêter.', 'Too fast! The lower cart hits the end of the track before it stops.');
      if (k === 't') { const but = a.T * n; if (Math.abs(b.T - but) < .02 * but) return n > 1 ? S.dit(`Réussi! Deux fois plus de quantité de mouvement (${Dc.nb(b.p, 1)} kg·m/s) : il faut deux fois plus de temps.`, `You did it! Twice the momentum (${Dc.nb(b.p, 1)} kg·m/s): it takes twice as much time.`) : S.dit(`Réussi! Les deux ont ${Dc.nb(b.p, 1)} kg·m/s : la même force les arrête dans le même temps, mais pas sur la même distance.`, `You did it! Both have ${Dc.nb(b.p, 1)} kg·m/s: the same force stops them in the same time, but not in the same distance.`); return S.dit(`Le chariot du bas s’arrête en ${T} s : ${b.T > but ? 'trop long' : 'trop court'}. Compare les deux quantités de mouvement.`, `The lower cart stops in ${T} s: ${b.T > but ? 'too long' : 'too short'}. Compare the two momenta.`); }
      const but = a.libre * n; if (Math.abs(b.libre - but) < .02 * but) return n > 1 ? S.dit(`Réussi! Deux fois plus d’énergie cinétique (${Dc.nb(b.E, 1)} J) : il faut deux fois plus de distance.`, `You did it! Twice the kinetic energy (${Dc.nb(b.E, 1)} J): it takes twice the distance.`) : S.dit(`Réussi! Les deux ont ${Dc.nb(b.E, 1)} J : la même force les arrête sur la même distance, mais pas dans le même temps.`, `You did it! Both have ${Dc.nb(b.E, 1)} J: the same force stops them in the same distance, but not in the same time.`); S.dit(`Le chariot du bas s’arrête sur ${d} m : ${b.libre > but ? 'trop loin' : 'trop court'}. Compare les deux énergies cinétiques.`, `The lower cart stops after ${d} m: ${b.libre > but ? 'too far' : 'too short'}. Compare the two kinetic energies.`);
    }
    bouts(S); dire(S);
  },

  /* two skaters on the ice, seen from above: choose the second one to get the total asked for */
  somme(root) {
    const tr = Dc.tr, R = Math.PI / 180, vec = (p, a) => [p * Math.cos(a * R), p * Math.sin(a * R)];
    /* [mass A, speed A, direction A, mass B, total wanted, its direction]; directions in degrees from the east, towards the north */
    const DEFIS = [[60, 4, 0, 80, 0, 0], [50, 6, 0, 50, 500, 53], [60, 5, 90, 75, 300, 180], [70, 4, 30, 65, 500, 0], [55, 6, 270, 90, 450, 45]];
    const dir = (a, en) => { a = ((Math.round(a) % 360) + 360) % 360; const n = en ? ['north', 'east', 'south', 'west'] : ['nord', 'est', 'sud', 'ouest'], de = w => en ? ` of ${w}` : ` de l’${w}`, au = w => en ? ` ${w}` : ` au ${w}`; if (a % 90 === 0) return (en ? 'to the ' : 'vers ') + (en ? '' : [90, 270].includes(a) ? 'le ' : 'l’') + { 0: n[1], 90: n[0], 180: n[3], 270: n[2] }[a]; return a < 90 ? `${a}°${au(n[0])}${de(n[1])}` : a < 180 ? `${180 - a}°${au(n[0])}${de(n[3])}` : a < 270 ? `${a - 180}°${au(n[2])}${de(n[3])}` : `${360 - a}°${au(n[2])}${de(n[1])}`; };
    const calc = S => { const [mA, vA, dA, mB, T, dT] = DEFIS[S.i], pA = vec(mA * vA, dA), pB = vec(mB * S.v, S.a), tot = [pA[0] + pB[0], pA[1] + pB[1]], but = vec(T, dT), e = Math.hypot(tot[0] - but[0], tot[1] - but[1]); return { mA, vA, dA, mB, T, dT, pA, pB, tot, but, e, bon: e < Math.max(.05 * T, 12) }; };
    const S = Dc.sim(root, {
      cadre: [18, 8.8], tel: [10.6, 12.4], nom: ['Deux personnes qui patinent, vues d’en haut, avec leurs vecteurs quantité de mouvement', 'Two skaters seen from above, with their momentum vectors'],
      curseurs: { v: { nom: ['Vitesse de la 2^e^ personne', 'Speed of the 2nd skater'], min: 0, max: 9, pas: .1, val: 2, u: 'm/s', texte: v => Dc.q(v, 1, 'm/s') }, a: { nom: ['Direction de la 2^e^ personne', 'Direction of the 2nd skater'], min: 0, max: 355, pas: 5, val: 90, u: '°', texte: v => Dc.nb(v) + '°' } },
      boutons: { ajouter: [['Additionner', 'Add'], S => { S.fin = 0; S.zero(true); S.dit('…', '…'); }], suivant: [['Défi suivant', 'Next challenge'], S => { S.i = (S.i + 1) % DEFIS.length; S.fin = 0; S.zero(); dire(S); }] },
      etat: { i: 0, fin: 0 }, change: S => { S.fin = 0; S.zero(); dire(S); }, langue: S => S.fin ? bilan(S) : dire(S), tic: S => { if (S.t > 1.5) { S.marche = false; S.fin = 1; bilan(S); } },
      dessin: (d, S) => {
        const v = d.v, k = calc(S), e = [.0115, .0082, .0095, .0078, .0076][S.i] * (v ? .82 : 1), O = [[-1.5, 0], [-1.6, -1.5], [.9, -1.2], [-1.9, -.8], [-1.3, .3]][S.i], f = v ? [0, 1.55, 10.2, 7.6] : [-3.9, 0, 9.8, 8.4], u = S.fin ? 1 : S.marche ? ez(cl(S.t / .9)) : 0, w = S.fin ? 1 : S.marche ? seg(S.t, .95, 1.4) : 0; D.plaque(0, 0, 24, 14, '#eef3fa', 1, 0);
        Dc.vue(...f, 1, (W, H) => {
          D.plaque(0, 0, W, H, '#d8ebfa', 1, 0); for (let i = 0; i < 26; i++) { const X = (hasard(i) - .5) * W, Y = (hasard(i + 40) - .5) * H; D.ligne([[X, Y], [X + .7, Y + .12]], '#ffffff', .05, 1); }
          const B0 = [v ? 3.3 : 3.2, v ? -2.3 : -2.6], tipA = [O[0] + k.pA[0] * e, O[1] + k.pA[1] * e], sn = Math.abs(Math.sin((S.a - k.dA) * R)) < .08 ? .30 * u : 0, B = mix(B0, [tipA[0] + sn * Math.sin(k.dA * R), tipA[1] - sn * Math.cos(k.dA * R)], u), but = [O[0] + k.but[0] * e, O[1] + k.but[1] * e]; if (k.T) { Dc.vec(...O, k.but[0] * e, k.but[1] * e, '#8b7a9c', { nom: '', w: .15, tirets: 1 }); }
          B1.dessus(O[0], O[1], v ? 1.7 : 1.9, k.dA * R, { p: S.marche ? S.t * .7 : .1, qui: 1, al: 1 - .65 * u }); B1.dessus(B0[0], B0[1], v ? 1.7 : 1.9, S.a * R, { p: S.marche ? S.t * .7 : .35, qui: 4, al: 1 - .8 * u });
          Dc.vec(...O, k.pA[0] * e, k.pA[1] * e, En.p, { nom: '', w: .19 }); if (S.v > .05) Dc.vec(...B, k.pB[0] * e, k.pB[1] * e, '#d1318f', { nom: '', w: .19 }); if (w > 0 && Math.hypot(...k.tot) > 14) Dc.vec(...O, k.tot[0] * e, k.tot[1] * e, '#5d0f52', { nom: '', al: w, k: w, w: .24 }); if (!k.T && k.bon) D.ring(O[0], O[1], .36, w * .9, '#5d0f52', .10); void but;
          const bx = W / 2 - 1.35, by = H / 2 - 1.35; D.ball_([bx, by], 1.08, 'rgba(255,255,255,.82)', 1); for (const [a, s] of [[0, 'E'], [90, 'N'], [180, tr('O', 'W')], [270, 'S']]) { D.ligne([[bx, by], [bx + .52 * Math.cos(a * R), by + .52 * Math.sin(a * R)]], INK, .05, 1); D.big(s, bx + .80 * Math.cos(a * R), by + .80 * Math.sin(a * R), .38, 1, { w: 750, note: false }); } D.arrow(bx, by, bx + .55 * Math.cos(S.a * R), by + .55 * Math.sin(S.a * R), 1, '#d1318f', .12);
        });
        const X = v ? 0 : 5.15, Y = v ? -4.15 : -1.1, val = (m, s) => Dc.nb(m * s), L_ = [['', 'm', 'v', 'p'], [tr('1^re^', '1st'), Dc.q(k.mA, 0, 'kg'), Dc.q(k.vA, 1, 'm/s'), val(k.mA, k.vA)], [tr('2^e^', '2nd'), Dc.q(k.mB, 0, 'kg'), Dc.q(S.v, 1, 'm/s'), val(k.mB, S.v)], ['total', '', '', S.fin ? Dc.nb(Math.hypot(...k.tot)) : '?']]; Ph.tableau(X, Y, v ? [1.9, 2.4, 2.6, 2.3] : [1.5, 1.85, 2.05, 1.6], L_, { h: v ? .80 : .92, tete: v ? .80 : .92, size: v ? .46 : .48, centre: 1, fort: [3, S.fin && k.bon ? '#c9efd9' : En.Pp] });
        const s1 = tr('Total demandé', 'Total asked for'), s2 = k.T ? `${Dc.nb(k.T)} kg·m/s` : tr('nul', 'zero'), s3 = k.T ? tr(dir(k.dT, 0), dir(k.dT, 1)) : ''; if (v) D.big(`${s1}${tr(' : ', ': ')}${s2}${s3 ? ', ' + s3 : ''}`, 0, 5.75, .44, 1, { w: 720 }); else { D.carte(X, 2.75, 7.0, 2.6, 1); D.big(s1, X, 3.55, .50, 1, { w: 650 }); D.big(s2, X, 2.75, .72, 1, { w: 760, c: '#5d0f52' }); if (s3) D.big(s3, X, 1.98, .50, 1, { w: 650 }); }
      }
    });
    function dire(S) { const [mA, vA, dA] = DEFIS[S.i]; S.dit(`La première personne a ${Dc.nb(mA * vA)} kg·m/s ${dir(dA, 0)}. Règle la deuxième, puis additionne.`, `The first skater has ${Dc.nb(mA * vA)} kg·m/s ${dir(dA, 1)}. Set the second one, then add.`); }
    function bilan(S) {
      const k = calc(S), n = Dc.nb(Math.hypot(...k.tot)), a = Math.atan2(k.tot[1], k.tot[0]) / R, m = [k.but[0] - k.tot[0], k.but[1] - k.tot[1]], x = Math.round(Math.abs(m[0])), y = Math.round(Math.abs(m[1])), P = en => [x > 4 ? `${Dc.nb(x)} ${en ? 'to the ' + (m[0] > 0 ? 'east' : 'west') : 'vers l’' + (m[0] > 0 ? 'est' : 'ouest')}` : '', y > 4 ? `${Dc.nb(y)} ${en ? 'to the ' + (m[1] > 0 ? 'north' : 'south') : 'vers le ' + (m[1] > 0 ? 'nord' : 'sud')}` : ''].filter(Boolean).join(en ? ' and ' : ' et ');
      if (k.bon) return k.T ? S.dit(`Réussi! Le total est de ${n} kg·m/s, ${dir(a, 0)}.`, `You did it! The total is ${n} kg·m/s, ${dir(a, 1)}.`) : S.dit('Réussi! Les deux vecteurs sont opposés et de même grandeur : le total est nul.', 'You did it! The two vectors are opposite and the same size: the total is zero.');
      S.dit(`Tu obtiens ${n} kg·m/s, ${dir(a, 0)}. Il manque ${P(0)}.`, `You get ${n} kg·m/s, ${dir(a, 1)}. You are missing ${P(1)}.`);
    }
    dire(S);
  }
};
