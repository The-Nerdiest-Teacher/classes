/* a crash test: speed, front of the car, what holds the dummy; the student calculates the average acceleration of the chest in g. A helmet: how much foam must be crushed */
const ACTIVITES = {
  essai(root) {
    const AV = [.10, .60], ARRET = [[.05, .05], [.15, .50], [.25, .65]], LENT = 26, FIN = .15, n = PRn, V = S => S.vit / 3.6, arret = S => ARRET[S.retenu][S.avant], G_ = (vit, d) => (vit / 3.6) ** 2 / (2 * d) / PRg, g_ = S => G_(S.vit, arret(S));
    const MOTS = { avant: [['rigide', 'rigid'], ['plié', 'folds']], retenu: [['rien', 'nothing'], ['ceinture', 'belt'], ['coussin', 'airbag']] };
    let R_ = null;
    const dire = S => {
      S.bouton_go.disabled = !!S.marche; if (S.marche) return S.dit(`Ralenti : ${LENT} fois plus lent.`, `Slow motion: ${LENT} times slower.`); if (!S.fini) return S.dit('Fais tes choix, puis lance l’essai.', 'Make your choices, then run the test.');
      if (!S.su) return S.dit(`La poitrine s’est arrêtée en ${n(arret(S) * 100, 0)} cm. Calcule l’accélération moyenne en g.`, `The chest stopped in ${n(arret(S) * 100, 1)} cm. Calculate the average acceleration in g.`);
      const a = g_(S), f = n(a, 0), nom = !S.retenu ? ['Sans ceinture, l’avant qui se plie ne sert presque à rien.', 'Without a belt, the folding front is almost useless.'] : S.avant ? ['Essaie une plus grande vitesse ou d’autres choix.', 'Try a higher speed or other choices.'] : ['L’avant rigide ne laisse presque pas de distance.', 'The rigid front leaves almost no distance.'];
      if (a > 60) return S.dit(`${f} g : c’est plus que la limite de 60 g. ${nom[0]}`, `${f} g: that is more than the limit of 60 g. ${nom[1]}`);
      return S.vit >= 70 ? S.dit(`${f} g à 70 km/h : réussi! Ces choix restent sous la limite de 60 g.`, `${f} g at 70 km/h: well done! These choices stay below the limit of 60 g.`) : S.dit(`${f} g : c’est sous la limite de 60 g. Essaie maintenant à 70 km/h.`, `${f} g: that is below the limit of 60 g. Now try at 70 km/h.`);
    };
    const vide = S => { S.q = -.055; S.fini = 0; S.su = 0; S.zero(); if (R_) R_.vide(); dire(S); };
    const S_ = Dc.sim(root, {
      cadre: [18, 10.6], tel: [10.8, 13.6], nom: ['Une voiture coupée en deux frappe un mur au ralenti, avec un mannequin au volant, et la liste des essais déjà faits', 'A car cut open hits a wall in slow motion, with a dummy at the wheel, and the list of the tests already done'],
      curseurs: { vit: { nom: ['Vitesse', 'Speed'], min: 30, max: 70, pas: 5, val: 50, u: 'km/h', d: 0 } },
      choix: { avant: { nom: ['Avant de la voiture', 'Front of the car'], options: [['rigide', 'rigid'], ['qui se plie', 'that folds']], val: 0 }, retenu: { nom: ['Le mannequin est retenu par', 'The dummy is held by'], options: [['rien', 'nothing'], ['une ceinture', 'a belt'], ['ceinture et coussin', 'belt and airbag']], val: 0 } },
      boutons: { go: [['Lancer l’essai', 'Run the test'], S => { S.q = -.055; S.fini = 0; S.su = 0; R_.vide(); S.zero(true); dire(S); }] }, etat: { q: -.055, fini: 0, su: 0, tests: [] },
      change: S => vide(S), debut: S => vide(S), langue: S => dire(S),
      tic: (S, dt) => { S.q += dt / LENT; if (S.q >= FIN) { S.q = FIN; S.marche = false; S.fini = 1; dire(S); } },
      dessin(c, S) {
        const v = c.v, W = v ? [0, 4.45, 10.6, 4.5] : [0, 2.55, 17.8, 5.3], z = v ? 1.9 : 2.6, y = -W[3] / 2 + (v ? .55 : .62), xw = W[2] / 2 - (v ? .8 : 1.5), D0 = AV[S.avant], u = V(S), q = S.q, dv = PRc(q, D0, u), cr = Math.max(0, dv), e = S.retenu === 2 ? .2 : .1;
        let s, tt, te, w = 0; if (!S.retenu) { const [d, , q1] = PRlibre(q, D0, u); s = q > 0 ? Math.max(0, d - cr) : 0; const h = cl((q - q1) / .012); tt = -16 + 20 * cl(s / .33) + 5 * h; te = 10 - 8 * cl(s / .33) + 34 * h; w = -Math.max(0, s - .33); } else { s = q > 0 ? Math.min(e, Math.max(0, PRc(q, D0 + e, u) - cr)) : 0; const h = cl(s / e); tt = -16 + (e > .15 ? 26 : 16) * h; te = 10 + 26 * h; }
        Dc.vue(...W, 1, (vw, vh) => {
          PRsalle(y, 1); PRmur(xw, y, vh, 1); const X = xw - 2.17 * z + dv * z; PRauto(X, y, z, { c: cr, w, col: S.avant ? '#2f6fc4' : '#59668c', mann: { s: PRh(s, tt), t: tt, te, mains: q > .02 ? 0 : undefined, b1: [L(50, 78, cl(s / e)), 84], b2: [L(44, 74, cl(s / e)), 80] }, ceinture: S.retenu ? 1 : 0, sac: S.retenu === 2 ? cl((q - .02) / .03) : 0, presse: cl(s / e) }); if (q > 0 && q < .03) Dc.choc(xw - .1, y + .6 * z, q / .03, 1);
          if (S.fini) { const xa = xw - 2.17 * z - .335 * z, yt = y + 1.47 * z, a = arret(S) * z; D.ligne([[xa, yt + .12], [xa, yt + .62]], PRvert, .05, 1); D.ligne([[xa + a, yt + .12], [xa + a, yt + .62]], PRvert, .05, 1); D.plaque(xa + a / 2, yt + .37, Math.max(.06, a), .22, '#3fb27a', 1, 0); Dc.mot(Dc.q(arret(S) * 100, 0, 'cm'), xa - .25, yt + .4, v ? .5 : .58, 1, { al: 'right', c: PRvert, w: 800 }); }
        }, { r: .25 });
        const L_ = v ? [0, 1.02, 10.6, 1.95] : [-5.85, -2.75, 6.1, 4.8]; PRlcd(...L_, [[Dc.tr('vitesse', 'speed'), Dc.q(u, 1, 'm/s')], [Dc.tr('arrêt', 'stop'), S.fini ? Dc.q(arret(S) * 100, 0, 'cm') : '–']], v ? .56 : .62, 1);
        /* the tests already done */
        const B = v ? [0, -3.45, 10.6, 6.6] : [3.2, -2.75, 11.4, 4.8]; D.plaque(...B, '#ffffff', 1, .2); const X0 = B[0] - B[2] / 2, sz = v ? .42 : .42, xc = [X0 + .3, X0 + (v ? 2.25 : 2.4), X0 + (v ? 3.75 : 4.05)], xb = X0 + (v ? 5.65 : 6.1), m = (v ? 3.6 : 4.0) / 250, y0 = B[1] + B[3] / 2 - .5, dy = v ? .82 : .62, N = S.tests.length; if (N) [[Dc.tr('vitesse', 'speed')], [Dc.tr('avant', 'front')], [Dc.tr('retenu', 'held')]].forEach(([s2], i) => D.big(s2, xc[i], y0, sz, 1, { al: 'left', w: 600, c: '#5b6784' }));
        if (N) { D.ligne([[xb, y0 - .4], [xb, B[1] - B[3] / 2 + .3]], '#3c4a6b', .05, 1); D.ligne([[xb + 60 * m, y0 - .35], [xb + 60 * m, B[1] - B[3] / 2 + .3]], '#d8322a', .06, 1, { tirets: 1 }); D.big(Dc.tr('limite 60 g', 'limit 60 g'), xb + 60 * m + (v ? .55 : .6), y0, sz, 1, { w: 700, c: PRrouge }); }
        S.tests.forEach((e2, i) => { const Y = y0 - .78 - dy * i, a = G_(e2[0], ARRET[e2[2]][e2[1]]), l = Math.min(250, a) * m, bon = a <= 60; D.big(Dc.q(e2[0], 0, 'km/h'), xc[0], Y, sz, 1, { al: 'left', w: 650 }); D.big(Dc.tr(...MOTS.avant[e2[1]]), xc[1], Y, sz, 1, { al: 'left', w: 650 }); D.big(Dc.tr(...MOTS.retenu[e2[2]]), xc[2], Y, sz, 1, { al: 'left', w: 650 }); D.plaque(xb + l / 2, Y, l, dy * .62, bon ? '#3fb27a' : '#e2685e', 1, .06); D.big(Dc.q(a, 0, 'g'), xb + l + .12, Y, sz, 1, { al: 'left', c: bon ? PRvert : PRrouge, w: 800 }); });
        if (!N) D.big(Dc.tr('Tes essais apparaissent ici|quand tu trouves l’accélération.', 'Your tests appear here|when you find the acceleration.'), B[0], B[1], v ? .5 : .52, 1, { w: 600, c: '#5b6784' });
      }
    });
    R_ = Dc.reponse(root, ['Quelle est la grandeur de l’accélération moyenne de la poitrine?', 'What is the magnitude of the average acceleration of the chest?'], ['g', 'g'], () => S_.fini ? g_(S_) : NaN, .04, () => {
      if (!S_.fini) return ['Lance d’abord l’essai.', 'Run the test first.']; const d = arret(S_), u = V(S_), a = u * u / (2 * d), f = en => `a = v² ÷ (2Δd) = ${n(u, en, 1)}² ÷ (2 × ${n(d, en, 2)}) = ${n(Math.round(a / 10) * 10 >= 1000 ? Math.round(a / 10) * 10 : a, en, 0)} m/s². ${en ? 'Divided by 9.8:' : 'Divisée par 9,8 :'} ${n(a / PRg, en, 0)} g.`;
      if (!S_.su) { S_.su = 1; const k = [S_.vit, S_.avant, S_.retenu]; S_.tests = S_.tests.filter(q => q.join() !== k.join()); S_.tests.push(k); while (S_.tests.length > 6) S_.tests.shift(); dire(S_); S_.peindre(); } return [f(0), f(1)];
    }, ['Prends la vitesse en m/s et la distance en mètres. L’équation est a = v² ÷ (2Δd). Divise ensuite par 9,8 pour avoir des g.', 'Take the speed in m/s and the distance in metres. The equation is a = v² ÷ (2Δd). Then divide by 9.8 to get g’s.']);
    dire(S_);
  },

  /* a head falls from h; the foam is crushed by a few centimetres; average acceleration in g = h ÷ crushed thickness */
  casque(root) {
    const HS = [.8, 1.0, 1.2, 1.4, 1.6, 1.8], LIM = [80, 100, 120], n = PRn, v_ = S => Math.sqrt(2 * PRg * S.h), a_ = S => S.h / (S.mousse / 100), besoin = S => S.h / S.lim * 100, DUR = 1.3;
    let R_ = null;
    const dire = S => {
      S.bouton_go.disabled = !!S.marche; if (S.marche) return S.ph === 1 ? S.dit('La tête tombe, deux fois plus lentement qu’en vrai.', 'The head falls, twice as slowly as in reality.') : S.dit('La mousse s’écrase, au grand ralenti.', 'The foam is crushed, in very slow motion.');
      if (S.ph !== 3) return S.dit(`Hauteur : ${n(S.h, 0, 2)} m. Limite pour ce casque : ${S.lim} g. Calcule la vitesse, règle la mousse, puis fais l’essai.`, `Height: ${n(S.h, 1, 2)} m. Limit for this helmet: ${S.lim} g. Calculate the velocity, set the foam, then run the test.`);
      const a = a_(S), f = n(a, 0), b = besoin(S); if (a > S.lim * 1.005) return S.dit(`${f} g : l’arrêt est trop court. La limite est de ${S.lim} g.`, `${f} g: the stop is too short. The limit is ${S.lim} g.`);
      return S.mousse > b * 1.35 + .1 ? S.dit(`${f} g : la tête est protégée, mais le casque est plus gros que nécessaire. Essaie avec moins de mousse.`, `${f} g: the head is protected, but the helmet is bigger than needed. Try with less foam.`) : S.dit(`${f} g : réussi! La tête reste sous ${S.lim} g, et le casque n’est pas trop gros.`, `${f} g: well done! The head stays below ${S.lim} g, and the helmet is not too big.`);
    };
    const vide = S => { S.ph = 0; S.u = 0; S.w = 0; S.zero(); dire(S); };
    const tire = S => { let h, l; do { h = HS[Math.floor(Math.random() * 6)]; l = LIM[Math.floor(Math.random() * 3)]; } while (h === S.h); S.h = h; S.lim = l; S.su = 0; if (R_) R_.vide(); S.regler_mousse(.5); vide(S); };
    const S_ = Dc.sim(root, {
      cadre: [18, 9.4], tel: [10.8, 12.6], nom: ['Une tête d’essai avec un casque tombe sur du béton. À côté, la mousse qui s’écrase, vue de près', 'A test head with a helmet falls onto concrete. Beside it, the foam being crushed, seen from close up'],
      curseurs: { mousse: { nom: ['Épaisseur de mousse écrasée', 'Thickness of foam crushed'], min: .3, max: 4, pas: .1, val: .5, u: 'cm', d: 1 } }, boutons: { go: [['Laisser tomber', 'Drop it'], S => { S.ph = 1; S.u = 0; S.w = 0; S.zero(true); dire(S); }], autre: [['Un autre casque', 'Another helmet'], S => tire(S)] }, etat: { h: 1.2, lim: 100, ph: 0, u: 0, w: 0, su: 0 },
      change: S => vide(S), debut: S => tire(S), langue: S => dire(S),
      tic: (S, dt) => { if (S.ph === 1) { S.u += dt / 2; if (.5 * PRg * S.u ** 2 >= S.h) { S.ph = 2; S.w = 0; dire(S); } return; } S.w += dt / DUR; if (S.w >= 1) { S.w = 1; S.ph = 3; S.marche = false; dire(S); } },
      dessin(c, S) {
        const v = c.v, m = S.mousse / 100 / .7, y = S.ph === 1 ? Math.max(0, S.h - .5 * PRg * S.u ** 2) : S.ph ? 0 : S.h, k = S.ph >= 2 ? .7 * (2 * S.w - S.w * S.w) : 0, S2 = v ? .5 : .54;
        const W = v ? [-3.45, 2.35, 3.7, 7.7] : [-5.7, 0, 6.4, 9.2]; Dc.vue(...W, 1, (w, h) => { const z = v ? 2.9 : 3.35, g = -h / 2 + .8, x = v ? .72 : .7; D.plaque(0, 0, w, h, '#e6ebf5', 1, 0); Dc.sol(g, 'beton', 1); D.plaque(x + (v ? .34 : .32) * z, g + 1.15 * z, .12, 2.3 * z, '#8d97ab', 1, 0); D.plaque(x + .2 * z, g + (y + .2) * z, .22 * z, .07 * z, '#5b6784', 1, .04); PRcasque(x, g + y * z, z, { m, k }); Dc.cote(x - .26 * z, g, x - .26 * z, g + S.h * z, '', 1, { c: Dc.C.d, w: .08, bouts: 1 }); Dc.mot(Dc.q(S.h, 2, 'm'), x - .26 * z - .15, g + S.h * z * .5, v ? .46 : S2, 1, { al: 'right', c: PRvert, w: 750 }); }, { r: .25 });
        const Z = v ? [1.95, 2.35, 6.7, 7.7] : [3.4, 1.6, 11.2, 6.0]; Dc.vue(...Z, 1, (w, h) => { const z = v ? 15 : 14.5, g = -h / 2 + (v ? 1.5 : 1.1), x = v ? 0 : -.6; D.plaque(0, 0, w, h, '#eef2fa', 1, 0); D.plaque(0, (g - h / 2) / 2, w, g + h / 2, '#aab3c4', 1, 0); D.ligne([[-w / 2, g], [w / 2, g]], '#7f8aa0', .08, 1); PRcasque(x, g + (S.ph === 1 ? Math.min(y, .6) : S.ph ? 0 : .035) * z, z, { m, k });
          if (S.ph >= 2) { const y1 = g + m * z, y2 = g + m * (1 - k) * z, xl = x + .19 * z; D.ligne([[x - .02 * z, y1], [xl + .3, y1]], PRvert, .05, 1, { tirets: 1 }); D.ligne([[x - .02 * z, y2], [xl + .3, y2]], PRvert, .05, 1, { tirets: 1 }); if (S.ph === 3) Dc.mot(Dc.q(S.mousse, 1, 'cm'), xl + (v ? -.55 : .45), v ? y1 + .5 : (y1 + y2) / 2, S2, 1, { al: v ? undefined : 'left', c: PRvert, w: 800 }); } }, { r: .25 });
        const L_ = v ? [0, -3.95, 10.6, 4.5] : [3.4, -3.05, 11.2, 3.1], fait = S.ph === 3, a = a_(S), c2 = fait && a > S.lim * 1.005 ? '#ff9d8f' : '#8df0b4'; PRlcd(...L_, v ? [[Dc.tr('vitesse à l’arrivée', 'velocity on arrival'), S.su ? Dc.q(v_(S), 2, 'm/s') : '?'], [Dc.tr('mousse écrasée', 'foam crushed'), Dc.q(S.mousse, 1, 'cm')], [Dc.tr('accélération', 'acceleration'), fait ? Dc.q(a, 0, 'g') : '–', c2], [Dc.tr('limite', 'limit'), Dc.q(S.lim, 0, 'g')]] : [[Dc.tr('vitesse à l’arrivée', 'velocity on arrival'), S.su ? Dc.q(v_(S), 2, 'm/s') : '?'], [Dc.tr('accélération', 'acceleration'), fait ? Dc.q(a, 0, 'g') : '–', c2], [Dc.tr('limite', 'limit'), Dc.q(S.lim, 0, 'g')]], v ? .56 : .58, 1);
      }
    });
    R_ = Dc.reponse(root, ['À quelle vitesse la tête arrive-t-elle en bas?', 'At what speed does the head arrive at the bottom?'], ['m/s', 'm/s'], () => v_(S_), .02, () => { S_.su = 1; S_.peindre(); const f = en => `v² = 2 × ${n(9.8, en, 1)} × ${n(S_.h, en, 2)} = ${n(2 * PRg * S_.h, en, 1)}, ${en ? 'so' : 'donc'} v = ${n(v_(S_), en, 2)} m/s.`; return [f(0), f(1)]; }, ['La tête part sans vitesse : v² = 2gΔd, avec la hauteur en mètres. Prends la racine carrée.', 'The head starts at rest: v² = 2gΔd, with the height in metres. Take the square root.']);
    dire(S_);
  }
};
