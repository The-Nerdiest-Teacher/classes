/* the eight waves of the second activity: b = 0 transverse, 1 longitudinal, 2 both. m(v) = where the arrow of the matter goes, o(v) = the arrow of the wave */
const ONsortes = [
  { b: 1, fr: 'Une main pousse et tire un long ressort.', en: 'A hand pushes and pulls a long spring.', pf: 'Le ruban va et vient dans le sens du ressort, comme l’onde.', pe: 'The ribbon goes back and forth along the spring, like the wave.',
    f(v, t) { const x0 = v ? -4.4 : -7.4, W = { v: v ? 2.6 : 3.4, f: .55, a: v ? .52 : .74, partout: 1 }, g = x => On.onde(x - x0, t, W), xr = v ? .6 : 1.0; C5.labo(-9, 1, { banc: 0 }); On.slinky(g, x0, v ? 7 : 11, 0, v ? 1.8 : 2.2, { ruban: xr }); On.main(x0 + g(x0) - .05, 0, v ? 1.1 : 1.3); return [xr, v ? 1.7 : 2.0]; } },
  { b: 0, fr: 'Une main secoue le même ressort de haut en bas.', en: 'A hand shakes the same spring up and down.', pf: 'Le ruban monte et descend, alors que l’onde suit le ressort vers la droite.', pe: 'The ribbon goes up and down, while the wave follows the spring to the right.',
    f(v, t) { const x0 = v ? -4.4 : -7.4, W = { v: v ? 2.5 : 3.4, f: .5, a: v ? .9 : 1.05, partout: 1 }, g = x => On.onde(x - x0, t, W), xr = v ? .6 : 1.0; C5.labo(-9, 1, { banc: 0 }); On.slinky(() => 0, x0, v ? 7 : 11, 0, v ? 1.0 : 1.2, { ruban: xr, trans: g }); On.main(x0 - .05, g(x0), v ? 1.1 : 1.3); return [xr, 0]; } },
  { b: 2, fr: 'Des vagues passent à la surface d’un lac.', en: 'Waves pass at the surface of a lake.', pf: 'La goutte orange monte et descend, mais elle avance et recule aussi : elle décrit un cercle.', pe: 'The orange drop goes up and down, but it also moves forward and back: it goes in a circle.',
    f(v, t, r) { const V = On.vague({ a: v ? .62 : .72, l: v ? 6.4 : 8.4, t }), y = .3, x = v ? .6 : 1.0, b = D.bords; Dc.ciel('jour'); Dc.nuage(v ? -2.6 : -5.6, v ? 3.4 : 3.1, 2.2, .9); Dc.collines(y - .2, 1.4); On.eau(b.l - .5, b.r + .5, y, V, { fond: v ? 4.6 : 3.8 }); const p = V.P(x, 0); if (r) On.orbites(V, y, [[x, 0]], { r: .24, ct: ONor }); else D.ball(ONor, p[0], y + p[1], .24, 1); return [x, y]; } },
  { b: 1, fr: 'Un haut-parleur fait vibrer l’air d’une pièce.', en: 'A loudspeaker makes the air of a room vibrate.', pf: 'La particule orange avance et recule : l’air se serre, puis s’écarte.', pe: 'The orange particle moves forward and back: the air bunches up, then spreads out.',
    f(v, t) { const x0 = v ? -3.4 : -5.8, W = { v: v ? 2.4 : 3.2, f: .55, a: v ? .42 : .56, partout: 1 }, g = X => On.onde(X - x0, t, W), x = v ? .8 : 1.2, x1 = v ? 5.0 : 8.4, h = v ? 3.2 : 3.6; C5.labo(-9, 1, { banc: 0 }); On.air((x0 + x1) / 2, 0, x1 - x0, h, g, { gauche: 0, une: [x, 0], r1: .20 }); On.hautparleur(x0, 0, h + .1, g(x0) * .8); return [x, v ? 2.2 : 2.4]; } },
  { b: 0, fr: 'Dans un stade, chaque personne se lève à son tour.', en: 'In a stadium, each person stands up in turn.', pf: 'Chaque personne monte et descend, alors que la vague fait le tour du stade.', pe: 'Each person goes up and down, while the wave goes around the stadium.',
    f(v, t) { const z = v ? 1.35 : 1.7, y = v ? -2.6 : -2.5, u = v ? 5 : 11, p = v ? 14 : 24; ONstade([0, 1].map(i => D.bords.l - 3 + mod(4 * t, p) + i * p - (i ? 0 : 0)).concat(D.bords.l - 3 + mod(4 * t, p) - p), y, z, v ? 4 : 3, v ? 6 : 8, { une: u }); return [On.foule(D.bords.l - .5, D.bords.r + .5, y, z, () => 0, { al: 0 }).X(u), y + .9 * z]; } },
  { b: 1, fr: 'Pendant un séisme, une onde P traverse la roche.', en: 'During an earthquake, a P wave crosses the rock.', pf: 'Le point orange va et vient dans le sens de l’onde : la roche est comprimée, puis étirée.', pe: 'The orange point goes back and forth along the wave: the rock is squeezed, then stretched.',
    f(v, t) { return ONroche(v, t, 0); } },
  { b: 0, fr: 'Pendant le même séisme, une onde S traverse la roche.', en: 'During the same earthquake, an S wave crosses the rock.', pf: 'Le point orange monte et descend, alors que l’onde va vers la droite.', pe: 'The orange point goes up and down, while the wave goes to the right.',
    f(v, t) { return ONroche(v, t, 1); } },
  { b: 1, fr: 'Dans une file très serrée, une petite poussée passe d’une personne à l’autre.', en: 'In a very tight line, a small push passes from one person to the next.', pf: 'Chaque personne avance un peu puis recule, dans le sens de la file.', pe: 'Each person moves forward a little, then back, along the line.',
    f(v, t) { const y = v ? -3.2 : -3.4, z = v ? 2.2 : 2.7, pas = v ? 1.35 : 1.75, p = v ? 13 : 24, X = D.bords.l - 2 + mod(3.4 * t, p), n = v ? 9 : 14, x0 = -(n - 1) / 2 * pas, i0 = v ? 5 : 8; Dc.ciel('jour'); Dc.collines(y, 1.8); Dc.sol(y, 'beton'); for (let i = n - 1; i >= 0; i--) { const x = x0 + i * pas, d = On.impulsion(x - X, v ? 4.2 : 6) * (v ? .42 : .55); const d1 = On.impulsion(x + pas - X, v ? 4.2 : 6) * (v ? .42 : .55), M = [(pas + d1 - d) / z - .08, 1.34]; Dc.perso(x + d, y, z, { qui: i === i0 ? 5 : (i * 3 + 1) % 5, pose: 'debout', sens: 1, mains: [M, M] }); } return [x0 + i0 * pas, y + z * 1.22]; } }
];
/* a block of rock: s = 0 squeezed along the wave, 1 shaken across it */
function ONroche(v, t, s) {
  const w = v ? 10.2 : 16.4, h = v ? 4.8 : 4.6, W = { v: v ? 3.0 : 4.0, f: .5, a: s ? (v ? .55 : .62) : (v ? .50 : .66), partout: 1 }, g = x => On.onde(x + 9, t, W), x = 0, y = v ? -.4 : -.7; D.plaque(0, 0, 60, 60, '#eef2f8', 1, 0); On.grille(0, y, w, h, X => s ? [0, g(X)] : [g(X), 0], { pas: v ? .5 : .55, c: '#b9a48c' }); D.ball(ONor, x + (s ? 0 : g(x)), y + (s ? g(x) : 0), .26, 1); return [x, y];
}

const ACTIVITES = {
  /* a row of beads, its photo (position) and the film of the orange bead (time). 2 m/s, 10 m, 8 s */
  suivre(root) {
    const f = C5.fr, g = C5.en, E = [], tab = el('div', 'defile'), V = 2, M = 10, FIN = 8, XO = 3; let L_, T_;
    const u = (S, x, s) => On.onde(x, s, { v: V, f: S.f, a: S.A });
    const table = () => { tab.style.display = E.length ? '' : 'none'; const n = (x, d) => bi(f(x, d), g(x, d)), c = ' style="padding:.5em .9em .5em 0"'; tab.innerHTML = `<table><thead><tr>${[['f', 'f'], ['T', 'T'], ['λ', 'λ']].map(q => `<th${c}>${deux(q)}</th>`).join('')}</tr></thead><tbody>${E.map(q => `<tr>${[n(q.f, 2) + ' Hz', n(1 / q.f, 2) + ' s', n(V / q.f, 2) + ' m'].map(x => `<td${c}>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`; };
    const dire = S => {
      S.bouton_pause.innerHTML = deux(S.marche || !S.t ? ['Mettre en pause', 'Pause'] : ['Continuer', 'Continue']); S.bouton_pause.disabled = !S.marche && (!S.t || S.t >= FIN);
      if (S.jl && S.jt) {
        const o = E.filter(o => o !== S.der && o.f === S.f), n = new Set(E.map(o => o.f)).size;
        if (o.some(o => o.long !== S.long)) return S.dit('Même fréquence, autre sorte d’onde : λ et T sont les mêmes. Seule la direction des billes a changé.', 'Same frequency, other kind of wave: λ and T are the same. Only the direction of the beads has changed.');
        if (o.some(o => o.A !== S.A)) return S.dit('Autre amplitude : les courbes sont plus hautes ou plus basses, mais λ et T n’ont pas changé.', 'Different amplitude: the curves are taller or shorter, but λ and T have not changed.');
        if (n > 2) return S.dit('Regarde ton tableau : quand la fréquence augmente, la période et la longueur d’onde diminuent toutes les deux.', 'Look at your table: when the frequency goes up, the period and the wavelength both go down.');
        if (n === 2) return S.dit('Une ligne de plus dans ton tableau. Essaie une troisième fréquence.', 'One more row in your table. Try a third frequency.');
        return S.dit('Pendant une période, l’onde avance d’une longueur d’onde. Essaie maintenant une autre fréquence.', 'During one period, the wave moves forward by one wavelength. Now try another frequency.');
      }
      if (S.jl) return S.dit('Voilà λ. Il reste la période : elle se lit sur le film.', 'There is λ. The period is left: read it on the film.');
      if (S.jt) return S.dit('Voilà T. Il reste la longueur d’onde : elle se lit sur la photo.', 'There is T. The wavelength is left: read it on the photo.');
      if (S.marche) return S.dit('La photo montre toutes les billes en ce moment. Le film suit seulement la bille orange.', 'The photo shows all the beads right now. The film follows only the orange bead.');
      if (!S.t) return S.long ? S.dit('Ici, un déplacement positif veut dire « vers la droite ». Lance l’onde.', 'Here, a positive displacement means “to the right”. Start the wave.') : S.dit('Règle la fréquence et l’amplitude, puis lance l’onde.', 'Set the frequency and the amplitude, then start the wave.');
      S.dit('Mesure d’une crête à la suivante : en mètres sur la photo, en secondes sur le film.', 'Measure from one crest to the next: in metres on the photo, in seconds on the film.');
    };
    const neuf = S => { S.jl = S.jt = false; L_.vide(); T_.vide(); };
    const juste = k => { S_[k] = true; if (S_.jl && S_.jt) { if (E.length > 7) E.shift(); S_.der = { f: S_.f, A: S_.A, long: S_.long }; E.push(S_.der); table(); } dire(S_); S_.peindre(); };
    const S_ = Dc.sim(root, {
      cadre: [18, 11.6], tel: [10.8, 13.8], nom: ['Une rangée de billes où passe une onde, la photo de toute la rangée et le film de la bille orange', 'A row of beads with a wave passing through, the photo of the whole row and the film of the orange bead'], etat: { jl: false, jt: false },
      curseurs: { f: { nom: ['Fréquence de la main', 'Frequency of the hand'], min: .3, max: 1, pas: .05, val: .5, d: 2, u: 'Hz' }, A: { nom: ['Amplitude', 'Amplitude'], min: 2, max: 10, pas: 1, val: 8, u: 'cm' } }, choix: { long: { nom: ['Sorte d’onde', 'Kind of wave'], options: [['transversale', 'transverse'], ['longitudinale', 'longitudinal']] } },
      boutons: { depart: [['Lancer l’onde', 'Start the wave'], S => { neuf(S); S.zero(true); dire(S); }], pause: [['Mettre en pause', 'Pause'], S => { S.marche = !S.marche; dire(S); }], effacer: [['Effacer le tableau', 'Clear the table'], S => { E.length = 0; table(); neuf(S); S.zero(); dire(S); }] },
      change: S => { neuf(S); S.zero(); dire(S); }, langue: dire, tic: S => { if (S.t >= FIN) { S.t = FIN; S.marche = false; dire(S); } },
      dessin(d, S) {
        const v = d.v, w = v ? 9.0 : 15.4, xc = v ? .40 : .55, h = v ? 3.9 : 3.1, y0 = v ? 5.85 : 4.7, y1 = v ? 2.25 : 1.05, y2 = v ? -3.75 : -3.80, k = w / 10.95, x0 = xc - w / 2, z = v ? .44 : .46, ax = { x: xc, w, h, ymin: -11.5, ymax: 11.5, ys: [-10, -5, 0, 5, 10], yt: Dc.tr('déplacement (cm)', 'displacement (cm)'), size: z }, t = S.t, la = V / S.f;
        const a = S.long ? Math.min(.034 * S.A * (v ? .8 : 1), la * k / 9) / S.A : .075 * (v ? .9 : 1), m = X => a * u(S, (X - x0) / k, t), io = Math.round(XO / M * 40), ho = u(S, XO, t);
        On.perles(m, x0, x0 + M * k, y0, { pas: M * k / 40, une: io, a: a * S.A, long: S.long, r: v ? .10 : .135 }); S.long ? On.main(x0 + m(x0) - .06, y0, v ? .75 : .95) : On.main(x0 - .02, y0 + m(x0), v ? .75 : .95);
        const G = Dc.graphe({ ...ax, y: y1, xmax: 10.95, xs: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], xt: 'x (m)' }), H = Dc.graphe({ ...ax, y: y2, xmax: 8.76, xs: [0, 1, 2, 3, 4, 5, 6, 7, 8], xt: 't (s)' }); G.axes(); H.axes();
        D.ligne([[G.X(XO), y0 - (v ? 1.0 : 1.05)], [G.X(XO), G.Y(-11.5)]], ONor, .06, .55, { tirets: 1 }); if (t > 0) { G.trace(x => u(S, x, t), '#1f7fe0', M, 1, { w: .10, n: 260 }); H.trace(s => u(S, XO, s), ONor, t, 1, { w: .10, n: 260 }); D.ball(ONor, H.X(t), H.Y(ho), v ? .15 : .17, 1); } D.ball(ONor, G.X(XO), G.Y(ho), v ? .17 : .19, 1);
        Dc.mot(Dc.tr('photo à ', 'photo at ') + Dc.q(t, 1, 's'), x0 + w, y1 + h / 2 + .38, z * 1.1, 1, { al: 'right', w: 780 }); Dc.mot(Dc.tr('film de la bille', 'film of the bead'), x0 + w, y2 + h / 2 + .38, z * 1.1, 1, { al: 'right', w: 780, c: '#c25000' });
        const X1 = [], T1 = []; for (let n = 0; n < 12; n++) { const x = la * (S.f * t - .25 - n), s = XO / V + (n + .25) / S.f; if (x > 0 && x < M) X1.unshift(x); if (s < t) T1.push(s); }
        if (S.jl && X1.length > 1) On.entre([G.X(X1[0]), G.Y(S.A)], [G.X(X1[1]), G.Y(S.A)], Math.min(G.Y(S.A) + .3, G.Y(11)), 'λ', { size: z * 1.25, cote: -1 }); if (S.jt && T1.length > 1) On.entre([H.X(T1[0]), H.Y(S.A)], [H.X(T1[1]), H.Y(S.A)], Math.min(H.Y(S.A) + .3, H.Y(11)), 'T', { size: z * 1.25, cote: -1 });
      }
    });
    L_ = C5.repond(root, ['Longueur d’onde λ :', 'Wavelength λ:'], ['m', 'm'], () => V / S_.f, .06, () => [`D’une crête à la suivante, il y a ${f(V / S_.f, 2)} m.`, `From one crest to the next, there are ${g(V / S_.f, 2)} m.`], ['Sur la photo, l’axe est en mètres. S’il y a plusieurs crêtes, mesure de la première à la dernière et divise par le nombre d’intervalles.', 'On the photo, the axis is in metres. If there are several crests, measure from the first to the last and divide by the number of gaps.'], () => juste('jl'));
    T_ = C5.repond(root, ['Période T :', 'Period T:'], ['s', 's'], () => 1 / S_.f, .06, () => [`D’une crête à la suivante, il y a ${f(1 / S_.f, 2)} s.`, `From one crest to the next, there are ${g(1 / S_.f, 2)} s.`], ['Sur le film, l’axe est en secondes. Mesure le temps entre deux crêtes de la courbe orange.', 'On the film, the axis is in seconds. Measure the time between two crests of the orange curve.'], () => juste('jt'));
    root.append(tab); table(); dire(S_);
  },

  /* eight waves: which kind? */
  quelle(root) {
    const N = ONsortes.length, NOM = [['transversale', 'transverse'], ['longitudinale', 'longitudinal'], ['les deux à la fois', 'both at once']], F = [['Pas encore. La matière ne bouge pas à angle droit avec l’onde. ', 'Not yet. Matter does not move at a right angle to the wave. '], ['Pas encore. La matière ne va pas seulement dans le sens de l’onde. ', 'Not yet. Matter does not only move along the wave. '], ['Pas encore. La matière bouge dans une seule direction. ', 'Not yet. Matter moves in only one direction. ']];
    const dire = S => {
      const c = ONsortes[S.i], r = S.rep; for (const i of [0, 1, 2]) S['bouton_r' + i].classList.toggle('principal', r === i); S.bouton_suite.disabled = r !== c.b;
      if (r == null) return S.dit(`Situation ${S.i + 1} de ${N}. ${c.fr} Quelle sorte d’onde est-ce?`, `Situation ${S.i + 1} of ${N}. ${c.en} Which kind of wave is it?`);
      if (r !== c.b) return S.dit(F[r][0] + 'Regarde encore ce qui est marqué en couleur.', F[r][1] + 'Look again at the coloured mark.');
      const fin = S.i === N - 1 ? [` C’était la dernière : ${S.bien} sur ${N} du premier coup.`, ` That was the last one: ${S.bien} out of ${N} on the first try.`] : ['', '']; S.dit(`Oui. ${c.pf}${fin[0]}`, `Yes. ${c.pe}${fin[1]}`);
    };
    const choisir = (S, r) => { const c = ONsortes[S.i]; if (S.rep === c.b) return; if (S.rep == null && r === c.b) S.bien++; S.rep = r; dire(S); };
    const S_ = Dc.sim(root, {
      cadre: [18, 8.4], tel: [10.8, 9.6], nom: ['Une onde passe, un endroit de la matière est marqué en couleur', 'A wave passes, one place in the matter is marked in colour'], toujours: true, etat: { i: 0, rep: null, bien: 0 },
      boutons: { r0: [NOM[0], S => choisir(S, 0)], r1: [NOM[1], S => choisir(S, 1)], r2: [NOM[2], S => choisir(S, 2)], suite: [['Onde suivante', 'Next wave'], S => { S.i = (S.i + 1) % N; if (!S.i) S.bien = 0; S.rep = null; S.reel = 0; dire(S); }] },
      dessin(d, S) {
        const v = d.v, c = ONsortes[S.i], ok = S.rep === c.b, [x, y] = c.f(v, 30 + (S.reel || 0), ok), a = v ? 1.0 : 1.2, yo = v ? 4.15 : 3.45, l = v ? 2.4 : 3.2, xo = v ? 3.4 : 6.6; if (!ok) return;
        D.ligne([[xo - l / 2, yo - .1], [xo + l / 2, yo - .1]], ONbl, .16, 1, { fleche: 1, tete: .46 }); Dc.mot(Dc.tr('onde', 'wave'), xo - l / 2 - .2, yo - .1, v ? .52 : .60, 1, { c: ONbl, al: 'right' }); if (c.b === 1) Dc.cote(x - a, y, x + a, y, '', 1, { c: ONor, w: .15 }); if (c.b === 0) Dc.cote(x + .55, y - a, x + .55, y + a, '', 1, { c: ONor, w: .15 });
      },
      langue: S => dire(S)
    });
    dire(S_);
  }
};
