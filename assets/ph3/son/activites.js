const ACTIVITES = {
  /* two curves on a screen: the sound to find (orange) and the student's (green). Frequency, volume, shape; both can be heard */
  generateur(root) {
    const CI = [[200, .8, 0], [500, .4, 0], [250, .7, 1], [1000, .5, 0], [400, .9, 2], [800, .3, 1]], FO = ['sine', 'triangle', 'square'], FR = [['ondulée', 'a smooth wave'], ['en pointes', 'with sharp points'], ['en créneaux', 'with flat tops']], cible = S => CI[S.n % CI.length];
    const depart = S => { S.ok = 0; S.dit('Combien de carreaux prend une vibration orange? Un carreau vaut 1 ms.', 'How many squares does one orange vibration take? One square is 1 ms.'); }, joue = (S, f, v, k) => { S.tj = 0; S.jf = f; S.jv = v; S.zero(true); On.son(f, 1.6, { vol: .30 * v * [1, 1, .45][k], forme: FO[k] }); };
    const S_ = Dc.sim(root, {
      cadre: [18, 8.2], tel: [10.8, 10.2], nom: ['L’écran d’un micro, avec le son à retrouver et le tien', 'The screen of a microphone, with the sound to find and yours'], etat: { n: 0, ok: 0, jf: 0, jv: 0 },
      curseurs: { F: { nom: ['Fréquence', 'Frequency'], min: 100, max: 1000, pas: 10, val: 300, u: 'Hz', d: 0 }, V: { nom: ['Volume', 'Volume'], min: 10, max: 100, pas: 5, val: 60, u: '%', d: 0 } },
      choix: { forme: { nom: ['Forme de l’onde', 'Shape of the wave'], options: [['sinus', 'sine'], ['triangle', 'triangle'], ['carré', 'square']], val: 0 } },
      boutons: {
        moi: [['Écouter mon son', 'Listen to my sound'], S => joue(S, S.F, S.V / 100, S.forme)],
        lui: [['Écouter le son mystère', 'Listen to the mystery sound'], S => joue(S, ...cible(S))],
        voir: [['Vérifier', 'Check'], S => {
          const [f, v, k] = cible(S), T = [C5.fr(1000 / f, f === 400 || f === 800 ? (f === 400 ? 1 : 2) : 0), C5.en(1000 / f, f === 400 || f === 800 ? (f === 400 ? 1 : 2) : 0)], s = [C5.fr(1 / f, f === 400 ? 4 : f === 800 ? 5 : 3), C5.en(1 / f, f === 400 ? 4 : f === 800 ? 5 : 3)];
          if (S.F !== f) return S.F < f ? S.dit('Tes vibrations sont trop longues : ton son est trop grave. Mesure la période orange, puis calcule f = 1 ÷ T.', 'Your vibrations are too long: your sound is too low. Measure the orange period, then calculate f = 1 ÷ T.') : S.dit('Tes vibrations sont trop courtes : ton son est trop aigu. Mesure la période orange, puis calcule f = 1 ÷ T.', 'Your vibrations are too short: your sound is too high. Measure the orange period, then calculate f = 1 ÷ T.');
          if (S.forme !== k) return S.dit(`La fréquence est bonne. Regarde la forme : la courbe orange est ${FR[k][0]}.`, `The frequency is right. Look at the shape: the orange curve is ${FR[k][1]}.`);
          if (Math.abs(S.V / 100 - v) > .051) return S.V / 100 < v ? S.dit('Même note, même timbre, mais ton son est trop faible.', 'Same note, same timbre, but your sound is too soft.') : S.dit('Même note, même timbre, mais ton son est trop fort.', 'Same note, same timbre, but your sound is too loud.');
          S.ok = 1; S.dit(`Oui! Une vibration dure ${T[0]} ms, donc f = 1 ÷ ${s[0]} s = ${f} Hz. Passe au son suivant.`, `Yes! One vibration lasts ${T[1]} ms, so f = 1 ÷ ${s[1]} s = ${f} Hz. Go on to the next sound.`);
        }],
        suite: [['Son suivant', 'Next sound'], S => { S.n++; S.zero(); depart(S); S.peindre(); }]
      },
      change: S => { if (S.ok) { S.ok = 0; S.dit('', ''); } }, tic: (S, dt) => { S.tj = (S.tj || 0) + dt; if (S.tj > 1.7) S.marche = false; }, debut: depart, langue: depart,
      dessin(d, S) {
        const v = d.v, [f, a, k] = cible(S), w = v ? 10.5 : 17.2, h = v ? 4.7 : 4.9, y = v ? 2.45 : 1.45, G = { a: -w / 2, W: w }; D.plaque(0, 0, 40, 40, '#eef1f7', 1, 0);
        On.oscillo(0, y, w, h, s => S.V / 100 * On.forme(S.F * s, FO[S.forme]), { T: .01, nu: 1, f2: s => a * On.forme(f * s, FO[k]), c: '#7df0a8', c2: '#ffa94d', ech: .88 }); D.ligne([[G.a, y], [G.a + w, y]], '#4f8478', .03);
        const yc = y - h / 2 - .22, c = w / 10; Dc.cote(G.a, yc, G.a + c, yc, '', 1, { c: '#3a4160' }); Dc.mot(Dc.tr('1 carreau = 1 ms', '1 square = 1 ms'), G.a + c + .25, yc - .14, v ? .46 : .48, 1, { c: '#3a4160', al: 'left' });
        const x0 = v ? -3.7 : -7.0, x1 = v ? 5.25 : 8.6, ys = v ? -3.35 : -2.8, H = v ? 2.3 : 2.1, hp = v ? 2.3 : 2.1, m = (x1 - x0) / (v ? 1.4 : 2.4), F = S.marche && S.jf ? S.jf : S.F, A0 = S.marche && S.jv ? S.jv : S.V / 100, l = 343 / F * m, A = .11 * l * (.25 + .75 * A0), q = (S.t || 0) * 1.1, M = X => -A * Math.sin(SNw * ((X - x0) / l - q));
        On.air((x0 + x1) / 2, ys, x1 - x0, H, M, { gauche: 0, r: .05, n: v ? 480 : 620 }); On.hautparleur(x0, ys, hp, M(x0)); Dc.mot(v ? Dc.tr('l’air devant le haut-parleur, au ralenti', 'the air in front of the loudspeaker, slowed') : Dc.tr('l’air devant le haut-parleur, au ralenti', 'the air in front of the loudspeaker, slowed down'), v ? .6 : 3.1, v ? ys + H / 2 + .36 : y - h / 2 - .36, v ? .40 : .46, 1, { c: '#3a4160' });
      }
    });
  },
  /* the bars of what four ears hear, and a frequency to choose */
  quientend(root) {
    const DE = [
      [['Appelle ton chien sans te faire mal aux oreilles : trouve un son que ton chien entend, mais pas toi.', 'Call your dog without hurting your ears: find a sound that your dog hears, but not you.'], [null, 0, 1, null]],
      [['Trouve un son que l’éléphant entend, mais pas toi.', 'Find a sound that the elephant hears, but not you.'], [1, 0, null, null]],
      [['Trouve un son que la chauve-souris entend, mais pas le chien.', 'Find a sound that the bat hears, but not the dog.'], [null, null, 0, 1]],
      [['Trouve un son que toi, l’éléphant et le chien entendez, mais pas la chauve-souris.', 'Find a sound that you, the elephant and the dog hear, but not the bat.'], [1, 1, 1, 0]],
      [['Trouve un son que tout le monde entend.', 'Find a sound that everybody hears.'], [1, 1, 1, 1]]
    ], LI = [['l’éléphant', 'the elephant'], ['toi', 'you'], ['le chien', 'the dog'], ['la chauve-souris', 'the bat']];
    const hz = S => { const f = 10 ** S.F, p = 10 ** (Math.floor(Math.log10(f)) - 1); return Math.round(Math.round(f / p) * p * 10) / 10; }, qui = S => SNQUI.map(q => hz(S) >= q.a && hz(S) <= q.b), nb = (x, l) => Math.round(x) < 10000 ? String(Math.round(x)) : String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, l ? ',' : '\u202f');
    const liste = (A, l) => { const L_ = A.map((x, i) => x ? LI[i][l] : 0).filter(Boolean); return L_.length ? L_.length === 1 ? L_[0] : L_.slice(0, -1).join(', ') + (l ? ' and ' : ' et ') + L_[L_.length - 1] : l ? 'nobody' : 'personne'; }, defi = S => S.dit(...DE[S.n][0]), jouable = S => hz(S) >= 80 && hz(S) <= 12000;
    const S_ = Dc.sim(root, {
      cadre: [18, 8], tel: [10.8, 11.2], nom: ['Ce que quatre oreilles entendent, et la fréquence choisie', 'What four ears hear, and the chosen frequency'], etat: { n: 0 },
      curseurs: { F: { nom: ['Fréquence du son', 'Frequency of the sound'], min: 1, max: 5.1, pas: .01, val: 2.6, texte: x => { const f = 10 ** x, p = 10 ** (Math.floor(x) - 1), r = Math.round(f / p) * p; return [nb(r, 0) + ' Hz', nb(r, 1) + ' Hz']; } } },
      boutons: {
        voir: [['Vérifier', 'Check'], S => { const A = qui(S), D_ = DE[S.n][1], ok = D_.every((x, i) => x === null || !!x === A[i]), f = hz(S); ok ? S.n === DE.length - 1 ? S.dit(`Oui! À ${nb(f, 0)} Hz, tout le monde entend le son. Tu as relevé les cinq défis.`, `Yes! At ${nb(f, 1)} Hz, everybody hears the sound. You have met all five challenges.`) : S.dit(`Oui! À ${nb(f, 0)} Hz, qui entend le son : ${liste(A, 0)}. Passe au défi suivant.`, `Yes! At ${nb(f, 1)} Hz, who hears the sound: ${liste(A, 1)}. Go on to the next challenge.`) : S.dit(`Pas encore. À ${nb(f, 0)} Hz, qui entend le son : ${liste(A, 0)}. ${DE[S.n][0][0]}`, `Not yet. At ${nb(f, 1)} Hz, who hears the sound: ${liste(A, 1)}. ${DE[S.n][0][1]}`); }],
        ecoute: [['Écouter ce son', 'Listen to this sound'], S => { if (jouable(S)) On.son(hz(S), 1.2, { vol: hz(S) > 3000 ? .10 : .22 }); }],
        suite: [['Défi suivant', 'Next challenge'], S => { S.n = (S.n + 1) % DE.length; defi(S); S.peindre(); }]
      },
      change: S => { S.bouton_ecoute.disabled = !jouable(S); }, debut: defi, langue: defi,
      dessin(d, S) {
        const v = d.v, xa = v ? -3.45 : -5.6, xz = v ? 5.2 : 8.2, X = f => L(xa, xz, (Math.log10(f) - 1) / 4.1), yy = v ? [3.55, 1.45, -.65, -2.75] : [2.55, .95, -.65, -2.25], yb = v ? -4.15 : -3.15, yh = v ? 4.8 : 3.45, f = hz(S), A = qui(S), px = v ? -4.5 : -7.55, pw = v ? 1.65 : 2.1, ph = v ? 1.6 : 1.35; D.plaque(0, 0, 40, 40, '#f4f6fb', 1, 0);
        for (const [a, e, c] of [[10, 20, '#dbe3f2'], [20, 20000, '#e2f1e6'], [20000, 126000, '#ebe2fa']]) D.plaque((X(a) + X(e)) / 2, (yb + yh) / 2, X(e) - X(a), yh - yb, c, 1, 0); D.ligne([[xa, yb], [xz, yb]], '#3a4160', .06); for (let i = 1; i <= 5; i++) { const x = X(10 ** i); D.ligne([[x, yb - .1], [x, yb + .1]], '#3a4160', .06); if (i < 5 || !v) Dc.mot(i === 5 ? Dc.tr('100 000', '100,000') : i === 4 ? Dc.tr('10 000', '10,000') : String(10 ** i), x, yb - .42, v ? .38 : .42, 1, { c: '#3a4160' }); }
        SNQUI.forEach((q, i) => { const a = X(q.a), e = X(q.b); SNportrait(i, px, yy[i], pw, ph, A[i] ? 1 : .45, .6); if (A[i]) D.ligne([[px - pw / 2 - .03, yy[i] - ph / 2 - .03], [px + pw / 2 + .03, yy[i] - ph / 2 - .03], [px + pw / 2 + .03, yy[i] + ph / 2 + .03], [px - pw / 2 - .03, yy[i] + ph / 2 + .03]], '#159a52', .11, 1, { ferme: 1 }); D.plaque((a + e) / 2, yy[i], e - a, .58, q.c, A[i] ? 1 : .55, .2); D.big(Dc.tr(...q.nom), (a + e) / 2, yy[i], .40, 1, { c: '#ffffff', w: 700, note: false }); });
        const x = X(f), s = Dc.tr(nb(f, 0), nb(f, 1)) + ' Hz'; D.ligne([[x, yb], [x, yh]], '#d8322a', .11); D.ball_([x, yb], .17, '#d8322a', 1); Dc.mot(s, cl(x, xa + .6, xz - (v ? 1.3 : 1.0)), yh + .34, v ? .50 : .52, 1, { c: '#b3261e', w: 760 });
      }
    });
  }
};
