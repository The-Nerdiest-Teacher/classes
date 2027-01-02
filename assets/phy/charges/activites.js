const ACTIVITES = {
  /* an electroscope, a rod that comes near, a finger. Q = the charge of the electroscope, in discs; the rod pushes electrons to the leaves or pulls them to the ball */
  electroscope(root) {
    const fait = new Set, liste = el('p', 'commandes'); root.append(liste); let chemin = [];
    const DEFIS = [['écarter les feuilles sans rien toucher', 'spread the leaves without touching anything'], ['charger l’électroscope par contact', 'charge the electroscope by contact'], ['le charger positivement avec la tige négative', 'charge it positively with the negative rod']];
    const defis = () => { liste.innerHTML = bi('À réussir : ', 'Challenges: ') + DEFIS.map((d, i) => fait.has(i) ? `<s>${deux(d)}</s>` : `<b>${deux(d)}</b>`).join(', ') + '.'; }; defis();
    /* what the rod does to the leaves: + a charge of its own sign pushed down */
    const infl = S => (S.tige ? S.tige === 1 ? -6 : 6 : 0) * (S.dist >= 10 || S.dist <= 0 ? 0 : 1 / (1 + (S.dist / 3) ** 2)), feuilles = S => S.doigt ? 0 : S.Q + infl(S), angle = q => 48 * (1 - Math.exp(-Math.abs(q) / 4));
    const S = Dc.sim(root, {
      cadre: [18, 9], tel: [10.5, 11.5], nom: ['Un électroscope, une tige chargée et un doigt', 'An electroscope, a charged rod and a finger'],
      curseurs: { dist: { nom: ['Distance entre la tige et la boule', 'Distance between the rod and the ball'], min: 0, max: 10, pas: .5, val: 10, texte: v => v >= 10 ? ['loin', 'far'] : v <= 0 ? ['contact', 'touching'] : [Dc.nb(v, 1) + ' cm', Dc.nb(v, 1) + ' cm'] } },
      choix: { tige: { options: [['Pas de tige', 'No rod'], ['Tige négative', 'Negative rod'], ['Tige positive', 'Positive rod']], val: 1 } },
      boutons: { main: [['Toucher la boule du doigt', 'Touch the ball with a finger'], S => { S.doigt = !S.doigt; if (S.doigt) { S.Q = -infl(S); chemin.push('doigt'); } else chemin.push('sans'); nommer(S); dire(S); }], neuf: [['Recommencer', 'Start over'], S => { S.Q = 0; S.doigt = false; S.regler_dist(10); nommer(S); dire(S); }] },
      etat: { Q: 0, doigt: false, a: 0, m: 0, f: 0 }, toujours: 1,
      change: (S, n) => { if (S.doigt) S.Q = -infl(S); else if (S.dist <= 0 && S.tige) { S.Q = S.tige === 1 ? -4 : 4; if (!fait.has(1)) { S.neuf1 = 1; } } dire(S); }, langue: S => { defis(); nommer(S); dire(S); },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, x = v ? .6 : -.9, y = v ? -2.0 : -1.35, z = v ? 1.75 : 1.65, q = feuilles(S), haut = S.Q - q, but = angle(q); S.a += (but - S.a) * .16; S.m += ((S.doigt ? 1 : 0) - S.m) * .18; d.plaque(0, b.b + .55, 60, 1.6, '#d9b98c', 1, .01); d.plaque(0, b.b + 1.32, 60, .10, '#c39c69', 1, .01);
        const n = Math.min(4, Math.round(Math.abs(q) / 1.4 + .2)), t = S.doigt ? S.Q : haut, nh = Math.min(5, Math.round(Math.abs(t))), E = Cp.electroscope(x, y, z, { a: S.a, q: Math.sign(q) || -1, nf: Math.abs(q) < .35 ? 0 : Math.max(1, n), nh, qh: Math.sign(t) || 1, ah: 180, kh: S.tige && S.dist < 10 ? .30 : 0, z: .18 }); if (S.Q && !S.doigt && Math.abs(haut) < .3 && nh === 0) Cp.signes(E.tete[0], E.tete[1], E.r - .24, Math.sign(S.Q), 5, 1, { z: .19 });
        if (S.tige) { const l = v ? 3.0 : 4.6; Cp.tige(E.tete[0] - E.r - .02 - S.dist * (v ? .20 : .28) - l / 2, E.tete[1], l, { c: S.tige === 1 ? '#4a5266' : '#a9d5de', q: S.tige === 1 ? -1 : 1, n: v ? 5 : 6, e: .56 }); }
        if (S.m > .02) Cp.doigt(E.tete[0] + E.r + .02 + (1 - S.m) * 3, E.tete[1], v ? 2.1 : 3.0, { rot: 180, envers: 1, al: Math.min(1, S.m * 1.6), manche: '#12884f' });
        const T = Dc.nb(Math.abs(S.Q) < .05 ? 0 : S.Q, 1).replace(/[.,]0$/, ''); Dc.lab(Dc.tr('charge de l’électroscope : ', 'charge of the electroscope: ') + (S.Q > .05 ? '+' : '') + T + ' nC', v ? 0 : 5.2, v ? b.h - .65 : y - .1, 1, Math.abs(S.Q) < .05 ? '#ffffff' : S.Q > 0 ? Dc.P.rouge : Dc.P.bleu, .46);
      }
    });
    function nommer(S) { const B = S.bouton_main; if (B) B.innerHTML = deux(S.doigt ? ['Retirer le doigt', 'Take the finger away'] : ['Toucher la boule du doigt', 'Touch the ball with a finger']); }
    function dire(S) {
      const q = feuilles(S), loin = !S.tige || S.dist >= 10, avant = fait.size; if (!S.doigt && !loin && S.dist > 0 && S.Q === 0 && Math.abs(q) > 2) fait.add(0); if (!S.doigt && S.dist <= 0 && S.tige) fait.add(1); if (!S.doigt && loin && S.Q > 1 && S.tige === 1) fait.add(2); if (fait.size !== avant) defis();
      const s = S.tige === 1, plus = fait.size === 3 && avant === 2 ? [' Les trois défis sont réussis.', ' All three challenges are done.'] : ['', ''];
      if (S.doigt && loin) S.dit('Le doigt relie l’électroscope à la terre : il est neutre, et les feuilles pendent.', 'The finger grounds the electroscope: it is neutral, and the leaves hang down.');
      else if (S.doigt) S.dit(s ? 'Des électrons sont partis par le doigt. Retire maintenant le doigt, puis éloigne la tige.' : 'Des électrons sont venus par le doigt. Retire maintenant le doigt, puis éloigne la tige.', s ? 'Electrons have left through the finger. Now take the finger away, then move the rod back.' : 'Electrons have come in through the finger. Now take the finger away, then move the rod back.');
      else if (S.dist <= 0 && S.tige) S.dit(`La tige touche la boule : des électrons ${s ? 'entrent' : 'sortent'}. L’électroscope est chargé du même signe que la tige.${plus[0]}`, `The rod touches the ball: electrons ${s ? 'enter' : 'leave'}. The electroscope has the same sign as the rod.${plus[1]}`);
      else if (loin && Math.abs(S.Q) < .05) S.dit('Autant de protons que d’électrons partout : les feuilles pendent.', 'As many protons as electrons everywhere: the leaves hang down.');
      else if (loin) S.dit(`L’électroscope garde une charge ${S.Q > 0 ? 'positive' : 'négative'}, et ses feuilles se repoussent.${plus[0]}`, `The electroscope keeps a ${S.Q > 0 ? 'positive' : 'negative'} charge, and its leaves repel each other.${plus[1]}`);
      else if (Math.abs(S.Q) < .05) S.dit(`La tige ${s ? 'pousse des électrons vers les feuilles' : 'attire des électrons vers la boule'}. Le total reste nul : c’est une polarisation.${plus[0]}`, `The rod ${s ? 'pushes electrons down to the leaves' : 'pulls electrons up to the ball'}. The total is still zero: this is polarization.${plus[1]}`);
      else if (Math.abs(q) < .3) S.dit('Les feuilles pendent encore : la tige retient la charge sur la boule. Éloigne-la.', 'The leaves still hang down: the rod holds the charge on the ball. Move it away.');
      else if (Math.abs(q) > Math.abs(S.Q) + .05) S.dit('Les feuilles s’écartent davantage : la tige a le même signe que l’électroscope.', 'The leaves spread farther apart: the rod has the same sign as the electroscope.');
      else S.dit('Les feuilles se rapprochent : la tige a le signe contraire de l’électroscope.', 'The leaves come closer together: the rod has the opposite sign to the electroscope.');
    }
    dire(S);
  },

  /* two identical balls that touch and share their electrons */
  partage(root) {
    const S = Dc.sim(root, {
      cadre: [18, 7.6], tel: [10.5, 10], nom: ['Deux boules de métal identiques sur des pieds isolants', 'Two identical metal balls on insulating feet'],
      curseurs: { a: { nom: ['Charge de la boule A', 'Charge of ball A'], min: -10, max: 10, pas: 1, val: -9, texte: v => signe(v) }, b: { nom: ['Charge de la boule B', 'Charge of ball B'], min: -10, max: 10, pas: 1, val: 3, texte: v => signe(v) } },
      boutons: { go: [['Faire toucher les boules', 'Let the balls touch'], S => { if (S.fini) { S.fini = 0; S.zero(); R.montre(false); } S.dit('…', '…'); S.zero(true); }] }, etat: { fini: 0 },
      change: S => { S.fini = 0; S.zero(); R.montre(false); dire(S); }, langue: S => S.fini ? bilan(S) : dire(S),
      tic: S => { if (S.t >= 3.6) { S.t = 3.6; S.marche = false; S.fini = 1; bilan(S); R.vide(); R.montre(S.a !== S.b); } },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, t = S.t, r = v ? 1.2 : 1.4, y = v ? .3 : .15, e = v ? 2.9 : 4.4, g = seg(t, 0, .9) - seg(t, 2.6, 3.5), D_ = L(e, r, g), f = seg(t, 1.0, 2.4), m = (S.a + S.b) / 2, A = [S.a, S.b], n = Math.min(8, Math.round(Math.abs(S.a - S.b) / 2)), z = .19; d.plaque(0, b.b + .5, 60, 1.6, '#d9b98c', 1, .01);
        [-1, 1].forEach((s, i) => { const x = s * D_; Cp.sphere(x, y, r, { pied: v ? 1.7 : 1.7 }); const q0 = A[i]; for (const [q, al] of [[q0, 1 - f], [m, f]]) { const k = Math.min(12, Math.round(Math.abs(q))); if (k && al > .02) Cp.signes(x, y, r - .27, Math.sign(q), k, al, { z, a: i ? 0 : 180, k: .25 * g }); } Dc.mot(signe(f > .5 ? m : q0), x, y + r + .65, .6, 1, { c: (f > .5 ? m : q0) > 0 ? '#c9302a' : (f > .5 ? m : q0) < 0 ? Cp.C.moins : GREY }); Dc.mot(i ? 'B' : 'A', x, y - r - .55, .5, 1, { c: INK }); });
        if (f > 0 && f < 1) for (let i = 0; i < n; i++) { const u = cl(f * 1.7 - i * .7 / n); if (u > 0 && u < 1) { const s = S.a < S.b ? 1 : -1; d.electron(L(-s * r * .8, s * r * .8, u), y + (hasard(i) - .5) * 1.0, 1, 1); } }
      }
    });
    function signe(v) { return (v > 0 ? '+' : '') + Dc.nb(v, Number.isInteger(v) ? 0 : 1) + ' nC'; }
    function dire(S) { S.dit('Prévois la charge de chaque boule après le contact, puis vérifie.', 'Predict the charge of each ball after contact, then check.'); }
    function bilan(S) { const m = (S.a + S.b) / 2, tot = S.a + S.b; if (S.a === S.b) S.dit('Les boules étaient déjà pareilles : aucun électron ne passe de l’une à l’autre.', 'The balls were already alike: no electrons flow from one to the other.'); else S.dit(`Le total est de ${signe(tot)}. Chaque boule en porte la moitié, ${signe(m)}. Les électrons sont allés de ${S.a < S.b ? 'A vers B' : 'B vers A'}.`, `The total is ${signe(tot)}. Each ball carries half of it, ${signe(m)}. The electrons went from ${S.a < S.b ? 'A to B' : 'B to A'}.`); }
    const R = Dc.reponse(root, ['Combien d’électrons ont changé de boule? N =', 'How many electrons changed balls? N ='], ['× 10¹⁰', '× 10¹⁰'], () => Math.abs(S.a - S.b) / 2 * 1e-9 / 1.6e-19 / 1e10, .025, () => { const q = Math.abs(S.a - S.b) / 2, N = q * 1e-9 / 1.6e-19 / 1e10; return [`Chaque charge a changé de ${Dc.nb(q, 1)} nC. N = ${Dc.nb(q, 1)} × 10⁻⁹ ÷ 1,60 × 10⁻¹⁹ = ${Dc.nb(N, 2)} × 10¹⁰ électrons.`, `Each charge changed by ${Dc.nb(q, 1)} nC. N = ${Dc.nb(q, 1)} × 10⁻⁹ ÷ 1.60 × 10⁻¹⁹ = ${Dc.nb(N, 2)} × 10¹⁰ electrons.`]; }, ['De combien la charge de A a-t-elle changé? Divise par e.', 'By how much did the charge of A change? Divide by e.']);
    R.montre(false); dire(S);
  }
};
