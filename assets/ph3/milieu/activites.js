/* the three challenges of the two rows: ok = has the bottom row done it? q = the task, r = what it shows */
const MIdefis = [
  { ok: S => S.ra === 4 * S.ma, q: ['Défi 1 : fais arriver l’impulsion du bas en deux fois moins de temps que celle du haut.', 'Challenge 1: make the bottom pulse arrive in half the time of the top one.'], r: ['Raideur ÷ masse est quatre fois plus grand, et l’impulsion va deux fois plus vite.', 'Stiffness ÷ mass is four times larger, and the pulse goes twice as fast.'] },
  { ok: S => S.ma === 4 && S.ra === 4, q: ['Défi 2 : prends les billes les plus lourdes, puis fais arriver les deux impulsions en même temps.', 'Challenge 2: take the heaviest balls, then make both pulses arrive at the same time.'], r: ['Quatre fois plus lourd et quatre fois plus raide : les deux effets s’annulent.', 'Four times heavier and four times stiffer: the two effects cancel out.'] },
  { ok: S => S.ma === 4 && S.ra === 1, q: ['Défi 3 : fais arriver l’impulsion du bas en deux fois plus de temps que celle du haut.', 'Challenge 3: make the bottom pulse arrive in twice the time of the top one.'], r: ['Des billes quatre fois plus lourdes, et l’impulsion va deux fois moins vite.', 'Balls four times heavier, and the pulse goes half as fast.'] }
];
/* a row of balls from x0, one each pas, as far as the edge of the picture. k = stiffness, m = mass, g(X) = displacement, j = number of the marked ball, vu = 1 when the pulse is there */
function MIrang(x0, pas, y, k, m, r0, g, j, vu) {
  const r = r0 * Math.cbrt(m), n = Math.ceil((D.bords.r + 1 - x0) / pas), X = i => x0 + i * pas + g(x0 + i * pas), c = melange('#97a0b5', '#0a7d8c', (k - 1) / 8), w = L(.045, .13, (k - 1) / 8);
  for (let i = 0; i < n; i++) { const a = X(i) + r * .9, b = X(i + 1) - r * .9, P = [[a, y]]; for (let q = 0; q < 10; q++) P.push([L(a, b, (q + 1) / 11), y + (q % 2 ? -.15 : .15)]); P.push([b, y]); D.ligne(P, c, w, 1); }
  for (let i = 0; i <= n; i++) D.ball(i === j ? (vu ? '#1ba35a' : '#e86400') : '#3b78d8', X(i), y, r, 1); return X(j);
}

const ACTIVITES = {
  /* two rows of balls joined by springs: the time to reach the marked ball is 4 s ÷ √(stiffness ÷ mass) */
  billes(root) {
    const f = C5.fr, g = C5.en, E = [], tab = el('div', 'defile'), T1 = 4; let defi = 0;
    const duree = S => T1 / Math.sqrt(S.ra / S.ma), fin = S => Math.max(T1, duree(S)) + .5;
    const table = () => { tab.style.display = E.length ? '' : 'none'; const c = ' style="padding:.5em .9em .5em 0"'; tab.innerHTML = `<table><thead><tr>${[['Raideur', 'Stiffness'], ['Masse', 'Mass'], ['Temps', 'Time']].map(q => `<th${c}>${deux(q)}</th>`).join('')}</tr></thead><tbody>${E.map(q => `<tr>${['× ' + q.ra, '× ' + q.ma, bi(f(q.s, 2), g(q.s, 2)) + ' s'].map(x => `<td${c}>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`; };
    const dire = S => {
      const q = MIdefis[defi]; if (S.marche) return S.dit('Regarde la bille orange de chaque rangée : elle devient verte quand l’impulsion arrive.', 'Watch the orange ball in each row: it turns green when the pulse arrives.');
      if (!S.fini) return q ? S.dit(...q.q) : S.dit('Les trois défis sont réussis. Tu peux essayer d’autres réglages.', 'All three challenges are done. You can try other settings.');
      const s = duree(S), a = `En bas : ${f(s, 2)} s, en haut : 4,00 s. `, b = `Bottom: ${g(s, 2)} s, top: 4.00 s. `;
      if (S.bon) { const p = MIdefis[S.bon - 1]; return q ? S.dit(`${a}Défi réussi. ${p.r[0]} ${q.q[0]}`, `${b}Challenge done. ${p.r[1]} ${q.q[1]}`) : S.dit(`${a}Défi réussi. ${p.r[0]} Relis ton tableau : pour doubler la vitesse, il faut multiplier raideur ÷ masse par quatre.`, `${b}Challenge done. ${p.r[1]} Read your table again: to double the speed, stiffness ÷ mass has to be multiplied by four.`); }
      q ? S.dit(a + q.q[0], b + q.q[1]) : S.dit(a + 'Compare avec les autres lignes de ton tableau.', b + 'Compare with the other rows of your table.');
    };
    const S_ = Dc.sim(root, {
      cadre: [18, 8.4], tel: [10.8, 10.4], nom: ['Deux rangées de billes reliées par des ressorts, où avance une impulsion', 'Two rows of balls joined by springs, with a pulse moving along'], etat: { fini: false, bon: 0 },
      curseurs: { ra: { nom: ['Raideur des ressorts du bas', 'Stiffness of the bottom springs'], min: 1, max: 9, pas: 1, val: 1, texte: v => '× ' + v }, ma: { nom: ['Masse des billes du bas', 'Mass of the bottom balls'], min: 1, max: 4, pas: 1, val: 1, texte: v => '× ' + v } },
      boutons: { depart: [['Lancer les deux impulsions', 'Start both pulses'], S => { S.fini = false; S.bon = 0; S.zero(true); dire(S); }], effacer: [['Effacer le tableau', 'Clear the table'], S => { E.length = 0; table(); S.fini = false; S.bon = 0; S.zero(); dire(S); }] },
      change: S => { S.fini = false; S.bon = 0; S.zero(); dire(S); }, langue: dire,
      tic: S => { if (S.t < fin(S)) return; S.marche = false; S.fini = true; const q = MIdefis[defi]; if (q && q.ok(S)) { defi++; S.bon = defi; } if (!E.some(o => o.ra === S.ra && o.ma === S.ma)) { if (E.length > 7) E.shift(); E.push({ ra: S.ra, ma: S.ma, s: duree(S) }); } table(); dire(S); },
      dessin(d, S) {
        const v = d.v, x0 = v ? -3.9 : -7.2, pas = v ? .98 : 1.18, j = v ? 8 : 11, L_ = j * pas, Y = v ? [2.0, -2.6] : [1.2, -2.45], r0 = v ? .20 : .235, l0 = v ? 3.7 : 5.4; D.plaque(0, 0, 60, 60, '#f4f7fc', 1, 0);
        [[1, 1], [S.ra, S.ma]].forEach(([k, m], i) => {
          const s = i ? duree(S) : T1, u = L_ / s, l = l0 * T1 / s, A = Math.min(v ? .36 : .48, .30 * l / Math.PI), h = X => (S.t > 0 ? A * On.impulsion(X - x0 - u * S.t + l / 2, l) : 0), vu = S.t >= s, X = MIrang(x0, pas, Y[i], k, m, r0, h, j, vu), z = v ? .50 : .54;
          On.main(x0 + h(x0) - r0 * Math.cbrt(m) - .08, Y[i], v ? .95 : 1.1); Dc.mot(i ? Dc.tr('raideur × ', 'stiffness × ') + k + Dc.tr(', masse × ', ', mass × ') + m : Dc.tr('raideur × 1, masse × 1', 'stiffness × 1, mass × 1'), x0 - .3, Y[i] + (v ? 1.35 : 1.4), z, 1, { al: 'left' }); Dc.ecran(Dc.nb(Math.min(S.t, s), 2) + ' s', X - h(X) + (v ? -.1 : 0), Y[i] + (v ? 1.35 : 1.4), 1, v ? .50 : .56);
        });
      }
    });
    root.append(tab); table(); dire(S_);
  },

  /* the cannon of 1825: the student starts and stops the stopwatch. The flash comes after a delay that changes; the sound, distance ÷ speed later */
  canon(root) {
    const f = C5.fr, g = C5.en, E = [], tab = el('div', 'defile'), DI = [500, 1500, 3930], mil = (x, n) => String(x).replace(/\B(?=(\d{3})+$)/g, n === f ? '\u202f' : ','), va = S => 331.3 + .606 * S.te, D_ = S => DI[S.di], trajet = S => D_(S) / va(S); let R, coup = 0;
    const lache = S => S.del + trajet(S), eclair = S => S.tire && S.t >= S.del;
    const table = () => { tab.style.display = E.length ? '' : 'none'; const c = ' style="padding:.5em .9em .5em 0"'; tab.innerHTML = `<table><thead><tr>${[['T', 'T'], ['Distance', 'Distance'], ['Temps', 'Time'], ['v', 'v']].map(q => `<th${c}>${deux(q)}</th>`).join('')}</tr></thead><tbody>${E.map(q => `<tr>${[String(q.te).replace('-', '−') + ' °C', bi(mil(q.d, f), mil(q.d, g)) + ' m', bi(f(q.s, 2), g(q.s, 2)) + ' s', bi(f(q.d / q.s, 0), g(q.d / q.s, 0)) + ' m/s'].map(x => `<td${c}>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`; };
    const dire = S => {
      S.bouton_chrono.innerHTML = deux(S.t1 != null && S.t2 == null ? ['Arrêter le chronomètre', 'Stop the stopwatch'] : ['Démarrer le chronomètre', 'Start the stopwatch']); S.bouton_chrono.disabled = !S.marche || S.t2 != null; S.bouton_feu.disabled = S.marche; if (R) R.bloc.style.display = S.mes ? '' : 'none';
      if (S.err === 1) return S.dit('Tu as démarré avant l’éclair. Tire encore une fois.', 'You started before the flash. Fire once more.');
      if (S.err === 2) return S.dit('Tu as arrêté avant l’arrivée du son. Tire encore une fois.', 'You stopped before the sound arrived. Fire once more.');
      if (S.err === 3) return S.dit('Le son est déjà passé. Tire encore une fois et garde le doigt sur le bouton.', 'The sound has already gone by. Fire once more and keep your finger on the button.');
      if (S.juste) {
        const v = D_(S) / S.mes, w = va(S), e = Math.abs(v - w) / w * 100, p = e < .95 ? ['moins de 1 %', 'less than 1%'] : [`${f(e, 0)} %`, `${g(e, 0)}%`], a = `Tu trouves ${f(v, 0)} m/s. La formule 331,3 + 0,606 T donne ${f(w, 0)} m/s : ${p[0]} d’écart. `, b = `You get ${g(v, 0)} m/s. The formula 331.3 + 0.606 T gives ${g(w, 0)} m/s: ${p[1]} apart. `, dd = new Set(E.map(o => o.d)).size, tt = E.map(o => o.te), n = tt.length ? Math.max(...tt) - Math.min(...tt) : 0;
        if (S.di === 0) return S.dit(a + 'Le son ne met qu’environ une seconde et demie : le moindre retard de ton doigt compte beaucoup. Essaie une distance plus longue.', b + 'The sound only takes about a second and a half: the smallest delay of your finger matters a lot. Try a longer distance.');
        if (n > 20 && dd > 1) return S.dit(a + 'Regarde ton tableau : dans l’air froid, le son va moins vite.', b + 'Look at your table: in cold air, sound goes slower.');
        return n > 20 ? S.dit(a + 'Regarde ton tableau : dans l’air froid, le son va moins vite. Essaie aussi une autre distance.', b + 'Look at your table: in cold air, sound goes slower. Try another distance too.') : S.dit(a + 'Change maintenant beaucoup la température.', b + 'Now change the temperature a lot.');
      }
      if (S.mes) return S.dit(`Ton chronomètre indique ${f(S.mes, 2)} s. Calcule la vitesse du son.`, `Your stopwatch shows ${g(S.mes, 2)} s. Calculate the speed of sound.`);
      if (S.marche) return S.t1 == null ? S.dit('Surveille le canon. Démarre au moment de l’éclair.', 'Watch the cannon. Start at the moment of the flash.') : S.dit('Le son est en route. Arrête quand il arrive à l’observateur.', 'The sound is on its way. Stop when it reaches the observer.');
      S.dit('Choisis une distance et une température, puis tire. L’éclair part après quelques secondes. Sur le dessin, la distance est raccourcie.', 'Choose a distance and a temperature, then fire. The flash comes after a few seconds. In the drawing, the distance is shortened.');
    };
    const neuf = S => { S.tire = false; S.t1 = S.t2 = null; S.mes = 0; S.err = 0; S.juste = false; S.joue = false; if (R) R.vide(); }, stop = (S, e) => { S.err = e; S.marche = false; dire(S); };
    const S_ = Dc.sim(root, {
      cadre: [18, 8.4], tel: [10.8, 10.6], nom: ['Un canon sur la glace d’une baie, un navire et un observateur au loin, un thermomètre et un chronomètre', 'A cannon on the ice of a bay, a ship and an observer far away, a thermometer and a stopwatch'], etat: { tire: false, t1: null, t2: null, mes: 0, err: 0, juste: false, joue: false, del: 2 },
      curseurs: { te: { nom: ['Température de l’air', 'Temperature of the air'], min: -40, max: 30, pas: 1, val: -39, u: '°C' } }, choix: { di: { nom: ['Distance', 'Distance'], options: [['500 m', '500 m'], ['1\u202f500 m', '1,500 m'], ['3\u202f930 m', '3,930 m']], val: 1 } },
      boutons: {
        feu: [['Tirer le canon', 'Fire the cannon'], S => { neuf(S); S.del = 1.3 + 1.8 * hasard(7 + coup++); S.zero(true); S.tire = true; dire(S); }],
        chrono: [['Démarrer le chronomètre', 'Start the stopwatch'], S => { if (!S.marche) return; if (S.t1 == null) { S.t1 = S.t; if (S.t < S.del) return stop(S, 1); return dire(S); } S.t2 = S.t; if (S.t < lache(S)) return stop(S, 2); S.mes = Math.round((S.t2 - S.t1) * 100) / 100; dire(S); }],
        effacer: [['Effacer le tableau', 'Clear the table'], S => { E.length = 0; table(); neuf(S); S.zero(); dire(S); }]
      },
      change: S => { neuf(S); S.zero(); dire(S); }, langue: dire,
      tic: S => { if (!S.joue && S.t >= lache(S)) { S.joue = true; On.bruit(1.6, { rt: 1.5, grave: 700 }); } if (S.t > lache(S) + 2.5) { if (S.mes) { S.marche = false; dire(S); } else stop(S, 3); } },
      dessin(d, S) {
        const v = d.v, H = v ? -1.2 : -1.35, z = v ? 1.1 : 1.35, xc = v ? -3.7 : -6.7, xo = v ? 4.1 : 7.0, k = eclair(S) ? cl((S.t - S.del) / 2.6) : 0, e = S.tire ? cl((S.t - lache(S)) / 1.1) : 0; MIbaie(H, { xc, xo, z, k, choc: e, xn: v ? .5 : .6, zn: v ? 3.5 : 5.2 });
        On.thermometre(v ? -4.3 : -8.1, v ? 2.9 : 2.2, v ? 3.2 : 2.7, S.te, { min: -45, max: 45, size: v ? .48 : .52 }); Dc.chrono(v ? 2.6 : 4.0, v ? 3.4 : 2.45, v ? .95 : .85, S.t1 == null ? 0 : (S.t2 ?? Math.max(S.t, S.t1)) - S.t1, 1);
        Dc.cote(xc + .4, H - (v ? 1.7 : 1.55), xo, H - (v ? 1.7 : 1.55), Dc.q(D_(S), 0, 'm'), 1, { c: INK, size: v ? .54 : .56 });
      }
    });
    R = C5.repond(root, ['Vitesse du son :', 'Speed of sound:'], ['m/s', 'm/s'], () => D_(S_) / (S_.mes || 1), .02, () => [`v = ${mil(D_(S_), f)} m ÷ ${f(S_.mes, 2)} s = ${f(D_(S_) / S_.mes, 0)} m/s.`, `v = ${mil(D_(S_), g)} m ÷ ${g(S_.mes, 2)} s = ${g(D_(S_) / S_.mes, 0)} m/s.`], ['Divise la distance par le temps lu sur ton chronomètre.', 'Divide the distance by the time on your stopwatch.'], () => { S_.juste = true; if (E.length > 7) E.shift(); E.push({ te: S_.te, d: D_(S_), s: S_.mes }); table(); dire(S_); S_.peindre(); });
    root.append(tab); table(); dire(S_);
  }
};
