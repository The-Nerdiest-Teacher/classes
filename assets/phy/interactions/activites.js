const ACTIVITES = {
  /* choose the protons and the neutrons, then wait: the weak force repairs, or the nucleus falls apart */
  noyau(root) {
    const STABLES = { 1: [0, 1], 2: [1, 2], 3: [3, 4], 4: [5], 5: [5, 6], 6: [6, 7], 7: [7, 8], 8: [8, 9, 10], 9: [10], 10: [10, 11, 12], 11: [12], 12: [12, 13, 14], 13: [14], 14: [14, 15, 16], 15: [16], 16: [16, 17, 18, 20], 17: [18, 20], 18: [18, 20, 22], 19: [20, 22], 20: [20, 22, 23, 24, 26, 28], 21: [24], 22: [24, 25, 26, 27, 28] };
    /* for each number of protons, the fewest and the most neutrons a nucleus can hold for a moment; X = holes in between */
    const LIEN = { 1: [0, 2], 2: [1, 6], 3: [3, 8], 4: [3, 10], 5: [3, 14], 6: [3, 16], 7: [5, 16], 8: [5, 16], 9: [8, 22], 10: [7, 24], 11: [9, 28], 12: [8, 28], 13: [9, 32], 14: [8, 32], 15: [11, 32], 16: [11, 32], 17: [14, 34], 18: [13, 36], 19: [16, 38], 20: [15, 40], 21: [19, 40], 22: [17, 42] }, X = ['2,3', '2,5', '3,7', '4,4', '4,9', '5,4', '5,13', '6,15'], PLUS = ['18,19', '20,21'];
    const NOMS = [['', ''], ['Hydrogène', 'Hydrogen'], ['Hélium', 'Helium'], ['Lithium', 'Lithium'], ['Béryllium', 'Beryllium'], ['Bore', 'Boron'], ['Carbone', 'Carbon'], ['Azote', 'Nitrogen'], ['Oxygène', 'Oxygen'], ['Fluor', 'Fluorine'], ['Néon', 'Neon'], ['Sodium', 'Sodium'], ['Magnésium', 'Magnesium'], ['Aluminium', 'Aluminum'], ['Silicium', 'Silicon'], ['Phosphore', 'Phosphorus'], ['Soufre', 'Sulfur'], ['Chlore', 'Chlorine'], ['Argon', 'Argon'], ['Potassium', 'Potassium'], ['Calcium', 'Calcium'], ['Scandium', 'Scandium'], ['Titane', 'Titanium']];
    const sort = (z, n) => { const [a, b] = LIEN[z]; if (n < a) return 'p'; if (n > b) return 'n'; if (X.includes(z + ',' + n)) return n > z ? 'n' : 'p'; const S = STABLES[z]; if (S.includes(n)) return 'ok'; return PLUS.includes(z + ',' + n) || n < S[0] ? '+' : '-'; };
    const S = Dc.sim(root, {
      cadre: [18, 8.4], tel: [10.6, 11.4], nom: ['Un noyau fait de protons et de neutrons', 'A nucleus made of protons and neutrons'],
      curseurs: { z: { nom: ['Protons', 'Protons'], min: 1, max: 20, pas: 1, val: 2 }, n: { nom: ['Neutrons', 'Neutrons'], min: 0, max: 28, pas: 1, val: 0 } },
      boutons: { lacher: [['Observer le noyau', 'Watch the nucleus'], S => { S.Z = S.z; S.N = S.n; S.k = 0; S.fin = ''; S.dit('…', '…'); S.zero(true); }] }, etat: { Z: 2, N: 0, k: 0, fin: '', vus: 0 },
      change: S => { S.Z = S.z; S.N = S.n; S.k = 0; S.fin = ''; S.zero(); dire(S); }, langue: S => S.fin ? bilan(S) : dire(S),
      tic: S => { const q = sort(S.Z, S.N); if (q === 'ok' && S.t > 1.2) { S.fin = 'ok'; S.marche = false; bilan(S); } else if ((q === 'p' || q === 'n') && S.t > 2.6) { S.fin = q; S.marche = false; bilan(S); } else if ((q === '+' || q === '-') && S.t > 2.2) { S.sens = q; S.Z += q === '-' ? 1 : -1; S.N += q === '-' ? -1 : 1; S.k++; S.zero(true); } },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, A = S.Z + S.N, X = v ? 0 : -3.6, Y = v ? 1.3 : 0, r = Math.min(.95, (v ? 3.1 : 3.0) / (Math.cbrt(A) * 1.12 + .35)), q = S.fin || !S.marche ? '' : sort(S.Z, S.N), t = S.marche ? S.t : 0, ec = (q === 'p' || q === 'n') ? 1 : 0; let fl = null, i0 = -1; D.carte(0, 0, v ? 10.4 : 17.6, v ? 11.2 : 8.2, 1);
        const parti = S.fin === 'p' || S.fin === 'n' ? 2.6 : ec ? S.t : 0, sort_ = parti ? S.fin || q : '';
        if (sort_) {                                                                                // some of the balls leave
          const Q = INT.amas(A), R = INT.rang(A), P = new Set(R.slice(0, S.Z)), part = new Set(sort_ === 'p' ? (S.N < 1 || S.Z - S.N > 3 ? R : R.slice(0, Math.max(1, Math.min(S.Z, S.Z - S.N)))) : R.slice(-Math.max(1, S.N - (LIEN[S.Z][1])))), e = 1 - Math.exp(-Math.max(0, parti - .7) * 1.6), loin = v ? 1.4 : 1.7; Q.forEach((p, i) => { const l = Math.hypot(p[0], p[1]) || 1, g = 1, a = 1, x = X + r * (p[0] * g + 0) + (part.has(i) ? p[0] / l * e * loin : 0) + r * .08 * (1 - e) * Math.sin(S.t * 11 + i), y = Y + r * (p[1] * g + 0) + (part.has(i) ? p[1] / l * e * loin : 0) + r * .08 * (1 - e) * Math.cos(S.t * 12 + i * 2); D.ball(P.has(i) ? INT.P : INT.N, x, y, r, a, P.has(i) ? '+' : '', { tc: '#fff', ts: 1.15 }); });
        } else {
          if (S.k && S.marche && S.t < 1.4) { const R = INT.rang(A), der = S.sens === '-' ? R[S.Z - 1] : R[S.Z]; i0 = der; fl = [der, 1 - seg(S.t, .5, 1.4), INT.F.w]; } else if ((q === '+' || q === '-') && S.t > 1.2) { const R = INT.rang(A); i0 = q === '-' ? R[S.Z] : R[S.Z - 1]; fl = [i0, seg(S.t, 1.2, 2.1), INT.F.w]; }
          const O = INT.noyau(X, Y, r, S.Z, S.N, 1, { t: S.t, g: S.marche ? .06 : .03, flash: fl }); if (S.k && S.marche && S.t < 1.8) { const p = O[i0 < 0 ? 0 : i0], q = Ph.pol(p[0], p[1], S.t * 6, v ? 35 : 48); D.ball(S.sens === '-' ? INT.E : '#d8322a', ...q, .28, 1 - seg(S.t, 1.1, 1.7), S.sens === '-' ? '−' : '+', { tc: '#fff', ts: 1.4 }); }
        }
        const x = v ? 0 : 4.6, y = v ? -3.4 : 1.6, n = NOMS[S.Z]; D.big(sort_ === 'p' || sort_ === 'n' ? '?' : Dc.tr(...n) + (LG_() === 'en' ? '-' : ' ') + A, x, y, .84, 1, { w: 750 }); D.big(`${S.Z} proton${S.Z > 1 ? 's' : ''}, ${S.N} neutron${S.N > 1 ? 's' : ''}`, x, y - .95, .52, 1, { c: GREY, w: 650 });
        const M = { ok: [Dc.tr('stable', 'stable'), INT.FOND.w], p: [Dc.tr('trop de répulsion', 'too much repulsion'), INT.FOND.e], n: [Dc.tr('neutrons en trop', 'too many neutrons'), '#e4e9f2'] }[S.fin]; if (M) Dc.lab(M[0], x, y - 1.95, 1, M[1], .52);
        if (!v && !S.fin && S.k && S.marche) Dc.lab(Dc.tr('force faible', 'weak force'), x, y - 1.95, 1, INT.FOND.w, .52);
      }
    });
    function LG_() { return Dc.tr('fr', 'en'); }
    function dire(S) { S.dit('Choisis, puis observe : le noyau tient-il?', 'Choose, then watch: does the nucleus hold?'); }
    function bilan(S) { const nom = NOMS[S.Z], A = S.Z + S.N;
      if (S.fin === 'p') S.dit('Le noyau éclate. Il n’a pas assez de neutrons : la force forte ne suffit pas contre la répulsion des protons.', 'The nucleus bursts. It does not have enough neutrons: the strong force is not enough against the repulsion of the protons.');
      else if (S.fin === 'n') S.dit('Des neutrons s’échappent. La force forte a une portée trop courte pour en retenir autant.', 'Some neutrons escape. The strong force has too short a range to hold so many.');
      else if (!S.k) S.dit(`Ce noyau est stable : ${nom[0].toLowerCase()} ${A}. ${S.Z === 2 ? 'Passe maintenant à 8 protons.' : S.Z === 8 ? 'Et avec 20 protons?' : S.Z >= 16 ? 'Remarque : plus un noyau est gros, plus il lui faut de neutrons.' : 'Essaie un noyau plus gros.'}`, `This nucleus is stable: ${nom[1].toLowerCase()}-${A}. ${S.Z === 2 ? 'Now try 8 protons.' : S.Z === 8 ? 'What about 20 protons?' : S.Z >= 16 ? 'Notice: the larger a nucleus is, the more neutrons it needs.' : 'Try a larger nucleus.'}`);
      else S.dit(S.sens === '-' ? `Il y avait trop de neutrons. La force faible en a changé ${S.k > 1 ? S.k : 'un'} en proton${S.k > 1 ? 's' : ''}. Il reste un noyau stable : ${nom[0].toLowerCase()} ${A}.` : `Il manquait de neutrons. La force faible a changé ${S.k > 1 ? S.k + ' protons en neutrons' : 'un proton en neutron'}. Il reste un noyau stable : ${nom[0].toLowerCase()} ${A}.`, S.sens === '-' ? `There were too many neutrons. The weak force changed ${S.k > 1 ? S.k + ' of them into protons' : 'one of them into a proton'}. What is left is a stable nucleus: ${nom[1].toLowerCase()}-${A}.` : `Neutrons were missing. The weak force changed ${S.k > 1 ? S.k + ' protons into neutrons' : 'one proton into a neutron'}. What is left is a stable nucleus: ${nom[1].toLowerCase()}-${A}.`);
    }
    dire(S);
  },

  /* a body that grows: its own weight against the strength of the rock */
  rond(root) {
    const LIM = [600, 400], REELS = [[[.5, 'Itokawa'], [33, 'Éros'], [530, 'Vesta'], [945, 'Cérès'], [3475, 'la Lune']], [[4, 'la comète Tchouri'], [270, 'Hypérion'], [396, 'Mimas'], [504, 'Encelade'], [1527, 'Rhéa']]], EN = { 'Éros': 'Eros', 'Cérès': 'Ceres', 'la Lune': 'the Moon', 'la comète Tchouri': 'comet 67P', 'Hypérion': 'Hyperion', 'Encelade': 'Enceladus', 'Rhéa': 'Rhea' };
    const taille = S => 10 ** S.g, k = S => (taille(S) / LIM[S.m]) ** 2, n = (q, a = 2) => { const p = 10 ** Math.max(0, Math.floor(Math.log10(q)) - a + 1); return Dc.nb(q >= 10 ? Math.round(q / p) * p : q, q < 10 ? 1 : 0); }, voisin = S => REELS[S.m].reduce((a, b) => Math.abs(Math.log(b[0] / taille(S))) < Math.abs(Math.log(a[0] / taille(S))) ? b : a), nk = q => q < .1 ? Dc.nb(Math.max(q, 1e-6), q < .00001 ? 6 : q < .0001 ? 5 : q < .001 ? 4 : q < .01 ? 3 : 2) : Dc.nb(q, q < 10 ? 1 : 0);
    const S = Dc.sim(root, {
      cadre: [18, 8.4], tel: [10.6, 12.2], nom: ['Un astre qui grandit et devient rond', 'A body that grows and becomes round'],
      curseurs: { g: { nom: ['Largeur de l’astre', 'Width of the body'], min: 0, max: 3.6, pas: .02, val: 1.5, texte: q => n(10 ** q) + ' km' } }, choix: { m: { options: [['Roche', 'Rock'], ['Glace', 'Ice']], val: 0 } }, change: S => dire(S), langue: S => dire(S),
      dessin: (d, S) => {
        const v = d.v, q = k(S), rond = seg(Math.log10(q), -.55, .38), X = v ? 0 : -3.9, Y = v ? 2.0 : 0, r = L(v ? 1.1 : 1.0, v ? 2.8 : 2.65, S.g / 3.6), b = d.bords; D.plaque(0, 0, b.r - b.l + 1, b.h - b.b + 1, '#0e1230', 1, 0); Ph.etoiles(70, 1);
        INT.roche(X, Y, r, 1 - rond, 1, { c: S.m ? '#a9bccb' : '#a39a90', rot: .4, crat: L(1.2, .55, S.g / 3.6) }); for (let i = 0; i < 8; i++) { const a = i * 45 + 22, l = .25 + 1.0 * Math.min(1, q ** .35), p = Ph.pol(X, Y, r * 1.16 + l + .15, a); if (q > .02) Dc.vec(...p, ...Ph.pol(0, 0, l, a + 180), '#b59cff', { w: .08 + .08 * Math.min(1, q) }); }
        const x = v ? 0 : 4.8, y = v ? -4.0 : 0, w = v ? 10.0 : 7.4, h = v ? 3.7 : 6.6; D.carte(x, y, w, h, 1); const lg = w - 1.2, x0 = x - lg / 2, bar = (Y, f, c, nom) => { D.big(nom, x0, Y + .56, .46, 1, { al: 'left', w: 700, c }); D.plaque(x, Y, lg, .42, '#e9ecf3', 1, .1); const u = Math.min(1, f); if (u * lg > .05) D.plaque(x0 + u * lg / 2, Y, u * lg, .42, c, 1, .1); };
        const top = v ? y + .55 : y + 1.95; bar(top, q / 2, INT.F.g, Dc.tr('écrasement par la gravité', 'crushing by gravity')); bar(top - (v ? 1.45 : 1.6), .5, INT.F.e, S.m ? Dc.tr('résistance de la glace', 'strength of ice') : Dc.tr('résistance de la roche', 'strength of rock')); if (!v) { D.big(Dc.tr('gravité ÷ résistance', 'gravity ÷ strength'), x, y - 1.55, .46, 1, { w: 650, c: GREY }); D.big(nk(q), x, y - 2.45, .82, 1, { w: 750, c: q < 1 ? INK : INT.F.g }); }
      }
    });
    function dire(S) { const q = k(S), [g, m] = voisin(S), fr = ` À peu près la taille de ${m.startsWith('la ') ? m : m}, ${Dc.nb(g, g < 1 ? 1 : 0)} km.`.replace('de Itokawa', 'd’Itokawa').replace('de Éros', 'd’Éros').replace('de Hypérion', 'd’Hypérion').replace('de Encelade', 'd’Encelade'), en = ` About the size of ${EN[m] || m}, ${Dc.nb(g, g < 1 ? 1 : 0)} km.`, pres = Math.abs(Math.log(g / taille(S))) < .12;
      if (q < .55) S.dit('La gravité est trop faible pour déformer cet astre : il garde une forme irrégulière.' + (pres ? fr : ''), 'Gravity is too weak to deform this body: it keeps an irregular shape.' + (pres ? en : '')); else if (q < 1) S.dit('Presque! La gravité commence à arrondir les bosses.' + (pres ? fr : ''), 'Almost! Gravity is starting to smooth out the bumps.' + (pres ? en : '')); else S.dit(`La gravité est plus forte que ${S.m ? 'la glace' : 'la roche'} : l’astre est rond.` + (pres ? fr : ''), `Gravity is stronger than ${S.m ? 'ice' : 'rock'}: the body is round.` + (pres ? en : '')); }
    dire(S);
  }
};
