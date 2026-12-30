const ACTIVITES = {
  /* a pendulum and a stopwatch: the student counts the cycles, starts and stops the stopwatch by hand. The error comes from the student's own reaction time */
  chrono(root) {
    const f = C5.fr, g = C5.en, E = [], tab = el('div', 'defile'), P = S => On.pendule(S.l / 100, S.a), longueurs = () => new Set(E.map(q => q.l)).size; let R;
    const table = () => { tab.style.display = E.length ? '' : 'none'; const n = (x, d) => bi(f(x, d), g(x, d)), c = ' style="padding:.5em .7em .5em 0"'; tab.innerHTML = `<table><thead><tr>${[['longueur', 'length'], ['masse', 'mass'], ['amplitude', 'amplitude'], ['T', 'T']].map(q => `<th${c}>${deux(q)}</th>`).join('')}</tr></thead><tbody>${E.map(q => `<tr>${[q.l + ' cm', q.m + ' g', q.a + '°', n(q.T, 2) + ' s'].map(x => `<td${c}>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`; };
    const nomme = S => { S.bouton_chrono.innerHTML = deux(S.c0 != null && S.c1 == null ? ['Arrêter le chronomètre', 'Stop the stopwatch'] : ['Démarrer le chronomètre', 'Start the stopwatch']); S.bouton_chrono.disabled = !S.marche; };
    const dire = S => {
      nomme(S); const q = E[E.length - 1];
      if (S.juste) {
        const o = E.filter(o => o !== q && o.l === q.l), m = o.find(o => o.m !== q.m && o.a === q.a), a = o.find(o => o.a !== q.a);
        if (Math.abs(q.T - 2) <= .021) return S.dit(`Un fil de ${q.l} cm donne 2,0 s : une seconde pour l’aller, une seconde pour le retour. C’est le pendule des grandes horloges d’autrefois.`, `A string of ${q.l} cm gives 2.0 s: one second there, one second back. This is the pendulum of old grandfather clocks.`);
        if (m) return S.dit('Même longueur, autre masse : la période est la même.', 'Same length, different mass: the period is the same.');
        if (a) return S.dit('Même longueur, autre amplitude : la période a à peine changé.', 'Same length, different amplitude: the period has hardly changed.');
        if (longueurs() > 3) return S.dit('Tes points suivent une courbe : quatre fois plus de fil, et la période double. Trouve la longueur qui donne 2,0 s.', 'Your points follow a curve: four times the string, and the period doubles. Find the length that gives 2.0 s.');
        if (E.length > 2) return S.dit('Un point de plus sur le graphique. Trouve maintenant la longueur qui donne une période de 2,0 s.', 'One more point on the graph. Now find the length that gives a period of 2.0 s.');
        return S.dit('Un point de plus sur le graphique. Change une seule chose, puis recommence.', 'One more point on the graph. Change only one thing, then try again.');
      }
      if (!S.marche && S.c1 == null) return S.t > 0 ? S.dit('Le pendule s’est arrêté. Lâche la bille encore une fois.', 'The pendulum has stopped. Release the ball again.') : S.dit('Choisis la longueur, la masse et l’amplitude, puis lâche la bille.', 'Choose the length, the mass and the amplitude, then release the ball.');
      if (S.c0 == null) return S.dit('Démarre le chronomètre quand la bille est au bout de sa course, à gauche. Ce moment compte pour zéro.', 'Start the stopwatch when the ball is at the end of its path, on the left. That moment counts as zero.');
      if (S.c1 == null) return S.dit('Compte chaque retour à gauche. Au dixième, arrête le chronomètre.', 'Count each return to the left. At the tenth, stop the stopwatch.');
      S.dit(`Le chronomètre indique ${f(S.c1 - S.c0, 1)} s. Divise par le nombre de cycles que tu as comptés, puis écris la période.`, `The stopwatch reads ${g(S.c1 - S.c0, 1)} s. Divide by the number of cycles that you counted, then write the period.`);
    };
    const neuf = S => { S.c0 = S.c1 = null; S.juste = false; R.vide(); };
    const S_ = Dc.sim(root, {
      cadre: [18, 9.2], tel: [10.8, 13.4], nom: ['Un pendule à régler, un chronomètre, et le graphique de la période selon la longueur du fil', 'An adjustable pendulum, a stopwatch, and the graph of the period against the length of the string'], etat: { c0: null, c1: null, juste: false },
      curseurs: { l: { nom: ['Longueur du fil', 'Length of the string'], min: 20, max: 200, pas: 1, val: 60, u: 'cm' }, m: { nom: ['Masse de la bille', 'Mass of the ball'], min: 50, max: 500, pas: 50, val: 100, u: 'g' }, a: { nom: ['Amplitude', 'Amplitude'], min: 5, max: 30, pas: 1, val: 12, u: '°' } },
      boutons: {
        lacher: [['Lâcher la bille', 'Release the ball'], S => { neuf(S); S.zero(true); dire(S); }],
        chrono: [['Démarrer le chronomètre', 'Start the stopwatch'], S => { if (S.c0 == null || S.c1 != null) { S.juste = false; S.c0 = S.t; S.c1 = null; R.vide(); } else S.c1 = S.t; dire(S); }],
        effacer: [['Effacer les essais', 'Clear the trials'], S => { E.length = 0; neuf(S); S.zero(); table(); dire(S); }]
      },
      change: S => { neuf(S); S.zero(); dire(S); }, langue: dire,
      tic: S => { if (S.t > 75) { S.marche = false; if (S.c0 != null && S.c1 == null) S.c0 = null; dire(S); } },
      dessin(d, S) {
        const v = d.v, p = P(S), a = S.t > 0 ? -p.a(S.t) : -S.a, W = v ? [0, 3.0, 10.8, 7.4] : [-4.6, 0, 8.8, 9.2], x = v ? -1.2 : -.7, Y = v ? 3.1 : 3.85, z = v ? 2.8 : 3.3, l = S.l / 100 * z, rb = .19 * (S.m / 100) ** (1 / 3), Q = (l, a) => [x + Math.sin(a * Math.PI / 180) * l, Y - Math.cos(a * Math.PI / 180) * l];
        Dc.vue(...W, 1, () => {
          C5.labo(-9, 1, { banc: 0 }); for (const c of [50, 100, 150, 200]) { const r = c / 100 * z; D.ligne(Array.from({ length: 41 }, (_, i) => Q(r, (i / 20 - 1) * 31)), '#a9b7cc', .04); const [X, y] = Q(r, 36 + (c === 50 ? 5 : 0)); D.big(c + ' cm', X, y + .05, .40, 1, { w: 600, c: '#6a7692', note: false }); }
          const [X, y] = Q(l, a); D.ligne(Array.from({ length: 41 }, (_, i) => Q(l, (i / 20 - 1) * S.a)), '#4b5165', .05, .8, { tirets: 1 }); On.balancier(x, Y, l, a, { r: rb, arc: 0 });
          const o = S.t > 0 ? Math.min(1, S.t / .25) : 0; if (o < 1) C5.main(X - rb - .02 - o * .8, y - .02, 4.6, { rot: .10, l: 2, ouvre: o, al: 1 - o });
          const xc = v ? 3.75 : 3.2, yc = v ? 2.0 : 2.75, s = S.c0 == null ? 0 : (S.c1 ?? S.t) - S.c0; Dc.chrono(xc, yc, .95, s, 1); Dc.ecran(Dc.q(s, 1, 's'), xc, yc - 1.65, 1, .50, { w: 2.3 });
        });
        const G = Dc.graphe({ x: v ? .45 : 4.95, y: v ? -3.45 : .15, w: v ? 8.6 : 6.6, h: v ? 4.3 : 6.9, xmax: 2.1, ymax: 3.1, xs: [0, .5, 1, 1.5, 2], ys: [0, 1, 2, 3], xt: Dc.tr('longueur (m)', 'length (m)'), yt: Dc.tr('période (s)', 'period (s)'), size: .44 }); G.axes();
        if (E.length > 2) { D.ligne([[G.X(0), G.Y(2)], [G.X(2.1), G.Y(2)]], VBor, .05, .8, { tirets: 1 }); Dc.mot(Dc.q(2, 1, 's'), G.X(2.0) - .1, G.Y(2) + .36, .44, 1, { c: VBor }); }
        if (longueurs() > 3) G.trace(x => 2 * Math.PI * Math.sqrt(x / 9.8), '#1f55e0', 2.1, 1, { w: .08 }); E.forEach((q, i) => G.point(q.l / 100, q.T, i === E.length - 1 && S.juste ? '#d8322a' : '#c25000', 1, .16));
      }
    });
    R = C5.repond(root, ['Période T :', 'Period T:'], ['s', 's'], () => P(S_).T, .04, () => [`Un cycle dure ${f(P(S_).T, 2)} s.`, `One cycle lasts ${g(P(S_).T, 2)} s.`], ['Chronomètre dix cycles, puis divise la durée par dix. Un seul cycle ne suffit pas : ton doigt a environ 0,2 s de retard.', 'Time ten cycles, then divide the time by ten. One cycle is not enough: your finger is about 0.2 s late.'], () => { S_.juste = true; if (E.length > 6) E.shift(); E.push({ l: S_.l, m: S_.m, a: S_.a, T: Math.round(P(S_).T * 100) / 100 }); table(); dire(S_); S_.peindre(); });
    root.append(tab); table(); dire(S_);
  },

  /* the mass writes on a moving sheet: 2 units a second, so a square of half a unit is worth 0.25 s. The line in the middle stays at the same height, the support moves */
  papier(root) {
    const f = C5.fr, g = C5.en, E = [], tab = el('div', 'defile'), per = S => 2 * Math.PI * Math.sqrt(S.m / 1000 / S.k), V = 2, large = S => S.d && S.d.v ? 7.1 : 13.1, duree = S => large(S) / V - .1; let R;
    const table = () => { tab.style.display = E.length ? '' : 'none'; const n = (x, d) => bi(f(x, d), g(x, d)), c = ' style="padding:.5em .7em .5em 0"'; tab.innerHTML = `<table><thead><tr>${[['masse', 'mass'], ['raideur', 'stiffness'], ['T', 'T'], ['f', 'f']].map(q => `<th${c}>${deux(q)}</th>`).join('')}</tr></thead><tbody>${E.map(q => `<tr>${[q.m + ' g', q.k + ' N/m', n(q.T, 2) + ' s', n(1 / q.T, 2) + ' Hz'].map(x => `<td${c}>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`; };
    const bon = q => Math.abs(1 / q.T - 1) <= .031;
    const dire = S => {
      const q = E[E.length - 1];
      if (S.juste) {
        const o = E.find(o => o !== q && bon(o) && Math.abs(o.m - q.m) >= 40), j = E.filter(o => o !== q && o.m === q.m && o.k === q.k);
        if (bon(q) && o) return S.dit(`Deux réglages pour 1,0 Hz : ${o.m} g avec ${o.k} N/m, et ${q.m} g avec ${q.k} N/m. Une masse plus grande demande un ressort plus raide, dans la même proportion.`, `Two settings for 1.0 Hz: ${o.m} g with ${o.k} N/m, and ${q.m} g with ${q.k} N/m. A larger mass needs a stiffer spring, in the same proportion.`);
        if (bon(q)) return S.dit('Voilà une fréquence de 1,0 Hz. Change maintenant la masse, puis cherche la raideur qui redonne 1,0 Hz.', 'Here is a frequency of 1.0 Hz. Now change the mass, then look for the stiffness that gives 1.0 Hz again.');
        if (j.some(o => o.lieu !== q.lieu)) return S.dit('Sur la Lune, la masse pend moins bas, mais la période est la même que sur Terre.', 'On the Moon, the mass hangs less low, but the period is the same as on Earth.');
        if (j.some(o => o.a !== q.a)) return S.dit('Autre amplitude, même période : la masse va plus loin, mais aussi plus vite.', 'Different amplitude, same period: the mass goes farther, but also faster.');
        return 1 / q.T > 1 ? S.dit(`f = 1 ÷ ${f(q.T, 2)} = ${f(1 / q.T, 2)} Hz. Pour 1,0 Hz, il faut une vibration plus lente.`, `f = 1 ÷ ${g(q.T, 2)} = ${g(1 / q.T, 2)} Hz. For 1.0 Hz, the vibration must be slower.`) : S.dit(`f = 1 ÷ ${f(q.T, 2)} = ${f(1 / q.T, 2)} Hz. Pour 1,0 Hz, il faut une vibration plus rapide.`, `f = 1 ÷ ${g(q.T, 2)} = ${g(1 / q.T, 2)} Hz. For 1.0 Hz, the vibration must be faster.`);
      }
      if (S.marche) return S.dit('La feuille avance de deux carreaux chaque demi-seconde.', 'The sheet moves forward two squares every half second.');
      if (S.t > 0) return S.dit('Compte plusieurs cycles et les carreaux qu’ils occupent. Chaque carreau vaut 0,25 s. Quelle est la période?', 'Count several cycles and the squares that they take up. Each square is worth 0.25 s. What is the period?');
      S.dit('Règle la masse, le ressort et l’amplitude, puis lâche. La raideur dit combien de newtons il faudrait pour étirer le ressort d’un mètre.', 'Set the mass, the spring and the amplitude, then let go. The stiffness says how many newtons it would take to stretch the spring by one metre.');
    };
    const S_ = Dc.sim(root, {
      cadre: [18, 10], tel: [10.8, 10.6], nom: ['Une masse suspendue à un ressort écrit sa position sur une feuille qui avance', 'A mass on a spring writes its position on a moving sheet of paper'], etat: { juste: false },
      curseurs: { m: { nom: ['Masse', 'Mass'], min: 100, max: 600, pas: 10, val: 200, u: 'g' }, k: { nom: ['Raideur du ressort', 'Stiffness of the spring'], min: 15, max: 60, pas: 1, val: 30, u: 'N/m' }, a: { nom: ['Amplitude', 'Amplitude'], min: 2, max: 10, pas: 1, val: 7, u: 'cm' } }, choix: { lieu: { nom: ['Où?', 'Where?'], options: [['sur Terre', 'on Earth'], ['sur la Lune', 'on the Moon']] } },
      boutons: { lacher: [['Lâcher la masse', 'Release the mass'], S => { S.juste = false; R.vide(); R.bloc.style.display = 'none'; S.zero(true); dire(S); }], effacer: [['Effacer les essais', 'Clear the trials'], S => { E.length = 0; S.juste = false; R.vide(); R.bloc.style.display = 'none'; S.zero(); table(); dire(S); }] },
      change: S => { S.juste = false; R.vide(); R.bloc.style.display = 'none'; S.zero(); dire(S); }, langue: dire,
      tic: S => { if (S.t < duree(S)) return; S.t = duree(S); S.marche = false; R.bloc.style.display = ''; dire(S); },
      dessin(d, S) {
        const v = d.v, y0 = v ? -2.5 : -2.1, xp = v ? 1.95 : 4.9, w = v ? 7.1 : 13.1, T = per(S), A = S.a / 10, z = 10, gr = S.lieu ? 1.6 : 9.8, F = s => -A * Math.cos(2 * Math.PI * s / T), wm = .74 * (S.m / 200) ** (1 / 3), hm = wm * 1.25, xm = xp + (v ? 1.75 : 2.1), y1 = y0 + (.14 + S.m / 1000 * gr / S.k) * z + hm / 2 + wm * .44, s = v ? -4.6 : -4.3, y = y0 + F(S.t);
        if (S.lieu) { Dc.ciel('espace'); Dc.sol(s, 'lune'); } else { Dc.ciel('jour', 1, { y: s }); Dc.nuage(v ? -2.6 : -5.6, v ? 3.4 : 3.2, 2.6, .95); Dc.nuage(v ? .8 : 1.2, v ? 1.6 : 2.3, 1.8, .85); Dc.collines(s, 1.6); Dc.sol(s, 'herbe'); }
        On.papier(xp, y0, w, 3.2, F, S.t, { v: V, reste: v ? .7 : 1.0, w: .10, plume: 0 });
        for (let i = 0; i <= 6; i++) { const X = xp - V * (S.t - i); if (S.t > 0 && X > xp - w + .2 && X <= xp + .01) { D.ligne([[X, y0 - 1.6], [X, y0 + 1.6]], '#9fb2cf', .05); Dc.mot(Dc.q(i, 0, 's'), X, y0 - 2.1, .44, 1, { w: 650 }); } }
        VBmasse(xm, y1, y, wm, hm, { l: v ? 2.2 : 2.8, n: 11 }); VBcrayon(xp, xm - wm / 2 + .02, y);
        const o = S.t > 0 ? Math.min(1, S.t / .25) : 0; if (o < 1) C5.main(xm + (v ? .25 : .55) * wm + o * .6, y - hm / 2 - .02 - o * .5, 4.4, { sens: -1, rot: v ? -.9 : -.5, l: 1, ouvre: o, al: 1 - o });
      }
    });
    R = C5.repond(root, ['Période T :', 'Period T:'], ['s', 's'], () => per(S_), .06, () => [`En 3 s, la courbe fait ${f(3 / per(S_), 1)} cycles : T = 3 ÷ ${f(3 / per(S_), 1)} = ${f(per(S_), 2)} s.`, `In 3 s, the curve does ${g(3 / per(S_), 1)} cycles: T = 3 ÷ ${g(3 / per(S_), 1)} = ${g(per(S_), 2)} s.`], ['Compte les carreaux entre la première et la dernière crête. Multiplie par 0,25 s, puis divise par le nombre de cycles.', 'Count the squares between the first and the last crest. Multiply by 0.25 s, then divide by the number of cycles.'], () => { S_.juste = true; if (E.length > 6) E.shift(); E.push({ m: S_.m, k: S_.k, a: S_.a, lieu: S_.lieu, T: Math.round(per(S_) * 100) / 100 }); table(); dire(S_); });
    R.bloc.style.display = 'none'; root.append(tab); table(); dire(S_);
  }
};
