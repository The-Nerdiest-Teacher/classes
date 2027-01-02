const ACTIVITES = {
  /* N identical drills of 90 dB: how many for 93, 96, 100, 110 dB? Then a thousand, without lighting them */
  machines(root) {
    const NB = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 25, 32, 40, 50, 64, 80, 100], BUT = [[93, 2], [96, 4], [100, 10], [103, 20], [110, 100]], n = S => NB[S.N], dB = S => 90 + 10 * Math.log10(n(S)); let R = null;
    const defi = S => { if (S.n < BUT.length) S.dit(`Allume juste assez de perceuses pour lire ${BUT[S.n][0]} dB.`, `Switch on just enough drills to read ${BUT[S.n][0]} dB.`); else S.dit('Tu as tout trouvé : 2 fois plus, 3 dB de plus. 10 fois plus, 10 dB de plus. Prévois maintenant le niveau de 1000 perceuses.', 'You have found them all: 2 times more, 3 dB more. 10 times more, 10 dB more. Now predict the level of 1000 drills.'); if (R) R.bloc.style.display = S.n >= BUT.length ? '' : 'none'; };
    const tab = el('div', 'defile'), table = S => { tab.innerHTML = `<table><thead><tr><th>${deux(['perceuses', 'drills'])}</th><th>${deux(['énergie', 'energy'])}</th><th>${deux(['niveau', 'level'])}</th></tr></thead><tbody><tr><td>1</td><td>× 1</td><td>90 dB</td></tr>${BUT.slice(0, S.n).map(([d, m]) => `<tr><td>${m}</td><td>× ${m}</td><td>${d} dB</td></tr>`).join('')}</tbody></table>`; };
    const S_ = Dc.sim(root, {
      cadre: [18, 7.6], tel: [10.8, 11], nom: ['Des perceuses identiques et un sonomètre', 'Identical drills and a sound level meter'], etat: { n: 0 },
      curseurs: { N: { nom: ['Perceuses allumées', 'Drills switched on'], min: 0, max: NB.length - 1, pas: 1, val: 0, texte: x => String(NB[x]) } },
      boutons: {
        voir: [['Vérifier', 'Check'], S => { if (S.n >= BUT.length) return defi(S); const [d, m] = BUT[S.n], q = n(S); if (q === m) { S.n++; table(S); if (S.n < BUT.length) S.dit(`Oui! ${m} perceuses, ${d} dB. Allume maintenant juste assez de perceuses pour lire ${BUT[S.n][0]} dB.`, `Yes! ${m} drills, ${d} dB. Now switch on just enough drills to read ${BUT[S.n][0]} dB.`); else defi(S); } else q < m ? S.dit(`Pas assez. Il faut lire ${d} dB.`, `Not enough. You need to read ${d} dB.`) : S.dit(`Trop. Il faut lire ${d} dB.`, `Too many. You need to read ${d} dB.`); }],
        zero: [['Recommencer', 'Start again'], S => { S.n = 0; S.regler_N(0); table(S); if (R) R.vide(); defi(S); S.peindre(); }]
      },
      debut: defi, langue: S => { defi(S); table(S); },
      dessin(d, S) {
        const v = d.v, q = n(S); D.plaque(0, 0, 40, 40, '#eef1f7', 1, 0); const W = v ? 10.2 : 11.6, H = v ? 6.0 : 6.6, x0 = v ? 0 : -2.9, y0 = v ? 2.2 : .1; D.plaque(x0, y0, W + .2, H + .2, '#dfe5f0', 1, .15); let c = 1, e = 0; for (let j = 1; j < 30; j++) { const z = Math.min(W / j, H / Math.ceil(q / j) / .82, v ? 4 : 4.4); if (z > e + 1e-6) { e = z; c = j; } } const l = Math.ceil(q / c), h = e * .74;
        for (let i = 0; i < q; i++) { const r = Math.floor(i / c), dans = r === l - 1 ? q - r * c : c; On.objet('perceuse', x0 + ((i % c) - (dans - 1) / 2) * e, y0 + ((l - 1) / 2 - r) * e * .82, h); }
        On.sonometre(v ? -2.9 : 6.3, v ? -3.2 : 0, v ? 4.2 : 6.8, dB(S), { unit: 'dB' }); if (v) { Dc.mot(Dc.tr('énergie', 'energy'), 2.4, -2.4, .54, 1, { c: DBit }); Dc.mot('× ' + q, 2.4, -3.5, .9, 1, { c: DBit }); } else Dc.mot(Dc.tr('énergie × ', 'energy × ') + q, x0, y0 - H / 2 - .02, .0001, 0);
      }
    });
    root.append(tab); table(S_); R = C5.repond(root, ['Niveau avec 1000 perceuses', 'Level with 1000 drills'], ['dB', 'dB'], () => 120, () => .6, () => ['1000, c’est 10 × 10 × 10 : trois pas de 10 dB, donc 90 + 30 = 120 dB. Ce bruit fait mal.', '1000 is 10 × 10 × 10: three steps of 10 dB, so 90 + 30 = 120 dB. This noise hurts.'], ['Combien de fois faut-il multiplier par 10 pour aller de 1 à 1000?', 'How many times do you have to multiply by 10 to go from 1 to 1000?'], () => 0); defi(S_);
  },
  /* an outdoor concert: distance, number of loudspeakers, ear plugs. Level at the ear and time allowed; find the closest place for a given time */
  concert(root) {
    const HP = [1, 2, 4], MI = [[0, 0, 120, 8, ['Un seul haut-parleur, sans bouchons. Trouve l’endroit le plus proche où tu peux rester 2 heures.', 'A single loudspeaker, no ear plugs. Find the closest place where you can stay for 2 hours.']], [2, 0, 120, 16, ['Quatre haut-parleurs, sans bouchons. Où te mettre maintenant pour rester 2 heures?', 'Four loudspeakers, no ear plugs. Where should you stand now to stay for 2 hours?']], [2, 1, 120, 3, ['Quatre haut-parleurs, avec des bouchons qui enlèvent 15 dB. Jusqu’où peux-tu t’approcher pour rester 2 heures?', 'Four loudspeakers, with ear plugs that take away 15 dB. How close can you get and stay for 2 hours?']]];
    const niveau = S => 103 + 10 * Math.log10(HP[S.hp]) - 20 * Math.log10(S.R / 2) - 15 * S.bo, temps = S => 480 / 2 ** ((niveau(S) - 85) / 3), dur = m => m >= 480 ? ['plus de 8 h', 'over 8 h'] : m >= 59.5 ? (() => { const r = Math.round(m / 5) * 5, h = Math.floor(r / 60), q = r % 60, s = q ? `${h} h ${String(q).padStart(2, '0')}` : `${h} h`; return [s, s]; })() : m >= 1 ? [`${Math.round(m)} min`, `${Math.round(m)} min`] : ['moins de 1 min', 'under 1 min'], mission = S => S.n < MI.length ? S.dit(...MI[S.n][4]) : S.dit('Les trois places sont trouvées. Avec les bouchons, tu passes de 16 m à 3 m.', 'You have found all three places. The ear plugs bring you from 16 m to 3 m.');
    const S_ = Dc.sim(root, {
      cadre: [18, 7.4], tel: [10.8, 9], nom: ['Un concert en plein air, et le niveau à ton oreille', 'An outdoor concert, and the level at your ear'], etat: { n: 0 },
      curseurs: { R: { nom: ['Distance des haut-parleurs', 'Distance from the loudspeakers'], min: 1, max: 20, pas: 1, val: 2, u: 'm', d: 0 } },
      choix: { hp: { nom: ['Haut-parleurs', 'Loudspeakers'], options: [['1', '1'], ['2', '2'], ['4', '4']], val: 0 }, bo: { nom: ['Bouchons', 'Ear plugs'], options: [['sans', 'without'], ['avec', 'with']], val: 0 } },
      boutons: {
        voir: [['Vérifier ma place', 'Check my place'], S => { if (S.n >= MI.length) return mission(S); const [h, b, m, r, q] = MI[S.n]; if (S.hp !== h || S.bo !== b) return S.dit('Règle d’abord les haut-parleurs et les bouchons. ' + q[0], 'First set the loudspeakers and the ear plugs. ' + q[1]); if (S.R < r) return S.dit('Trop près : la limite arrive avant 2 heures. Il faut 91 dB au plus.', 'Too close: the limit comes before 2 hours. You need 91 dB at most.'); if (S.R > r) return S.dit('Tu peux rester 2 heures ici, mais il existe une place plus proche.', 'You can stay for 2 hours here, but there is a closer place.'); S.n++; S.dit(`Oui! ${r} m : ${Math.round(niveau(S))} dB à ton oreille. ${S.n < MI.length ? MI[S.n][4][0] : 'Les trois places sont trouvées. Avec les bouchons, tu passes de 16 m à 3 m.'}`, `Yes! ${r} m: ${Math.round(niveau(S))} dB at your ear. ${S.n < MI.length ? MI[S.n][4][1] : 'You have found all three places. The ear plugs bring you from 16 m to 3 m.'}`); }],
        zero: [['Recommencer', 'Start again'], S => { S.n = 0; S.regler_R(2); mission(S); S.peindre(); }]
      },
      debut: mission, langue: mission,
      dessin(d, S) {
        const v = d.v, g = v ? -2.5 : -2.1, x0 = v ? -4.3 : -7.4, u = v ? .455 : .765, N = HP[S.hp], X = r => x0 + r * u, xp = X(S.R), z = v ? 1.25 : 1.35, he = v ? 1.0 : 1.15, L_ = niveau(S), tp = temps(S), [tf, te] = dur(tp); Dc.ciel('soir', 1, { y: g }); Dc.collines(g, .8, .6); Dc.sol(g, 'herbe', 1); D.plaque(x0 - .7, g + .12, 2.2, .28, '#3a4160', 1, .04);
        for (let i = 0; i < N; i++) On.enceinte(x0 - .25 - (i % 2) * he * .64, g + .26 + Math.floor(i / 2) * he, he * .98, .05); On.arcs(x0, g + 1.3, 3.4, { pas: .7, r0: .5, r1: 6, ouv: 26, c: '#ffffff', w: .07, al: .7 }); Dc.perso(xp, g, z, { qui: 3, sens: -1, pose: 'debout' }); if (S.bo) D.ball_([xp, g + 1.575 * z], .075 * z, '#ff9a2e', 1);
        D.ligne([[x0, g - .42], [xp, g - .42]], '#ffffff', .07); for (const q of [x0, xp]) D.ligne([[q, g - .58], [q, g - .26]], '#ffffff', .07); Dc.mot(S.R + ' m', Math.max((x0 + xp) / 2, x0 + .5), g - .92, .48, 1, { c: DBg });
        const y = v ? 3.3 : 2.5, c = L_ <= 85 ? DBv : L_ <= 91.5 ? '#a86a00' : DBr; D.plaque(v ? 0 : .6, y, v ? 10.2 : 12.4, v ? 1.7 : 1.6, '#ffffff', .94, .15); Dc.mot(Dc.tr('à ton oreille', 'at your ear'), v ? -2.6 : -2.6, y + .42, v ? .42 : .44, 1, { c: DBg }); D.big(Math.round(L_) + ' dB', -2.6, y - .28, .76, 1, { c: DBn, note: false }); Dc.mot(Dc.tr('temps permis', 'time allowed'), v ? 2.5 : 3.8, y + .42, v ? .42 : .44, 1, { c: DBg }); D.big(Dc.tr(tf, te), v ? 2.5 : 3.8, y - .28, v ? .68 : .76, 1, { c, note: false });
      }
    });
  }
};
