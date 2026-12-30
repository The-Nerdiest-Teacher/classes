/* numbers in the sentences under the pictures */
const INfr = (v, d = 0) => v.toFixed(d).replace('.', ',').replace('-', '−'), INen = (v, d = 0) => v.toFixed(d).replace('-', '−');
/* a goal with its mark: a white disc, green when it is reached */
const INbut = (x, y, ok, s, size, r = size * .74) => { D.ball_([x, y], r, ok ? '#12884f' : '#ffffff', 1); if (ok) D.ligne([[x - r * .45, y], [x - r * .1, y - r * .38], [x + r * .5, y + r * .4]], '#ffffff', .09, 1); else Dc.angle(x, y, r, 0, 360, '', 1, { c: '#b9c2d6', w: .07 }); D.big(s, x + r + .20, y, size, 1, { al: 'left', w: 650, c: ok ? '#0f7a45' : INK }); };

/* the five manoeuvres of the bus: brake, start, turn left, turn right, constant velocity. The place of the bus and of the ball t seconds after the beginning; rb, fb = place of the ball in the bus, to the right and forward; V = velocity of the bus, U = velocity of the ball in the street */
const INman = (k, t) => {
  if (k === 2 || k === 3) {
    const w = .60, q = -.24 + w * t, m = IN.virage(q), s = k === 2 ? 1 : -1, a = Math.max(0, q), v = 5.4, tenu = q > IN.CONTACT, b = tenu ? seg(q, IN.CONTACT, IN.CONTACT + .25) * a : 0;
    return { bx: s * m.bx, by: m.by, a: s * m.a, rb: s * m.rb, fb: m.fb, x: s * m.x, y: m.y, rot: -m.by * .9, V: [-s * Math.sin(a) * v, Math.cos(a) * v], U: [-s * Math.sin(b) * v, Math.cos(b) * v], tenu, sens: s };
  }
  const [y0, v0, t0, a, bord] = [[-3.8, 5, .5, -2.5, 3.0], [-4.75, 0, .4, 2.5, -3.9], 0, 0, [-4.5, 4, 0, 0, 9]][k], u = Math.max(0, t - t0), fin = a < 0 ? -v0 / a : 9, q = Math.min(u, fin), by = y0 + v0 * Math.min(t, t0) + v0 * q + .5 * a * q * q, V = a < 0 && u >= fin ? 0 : v0 + a * u, y = y0 + v0 * t, tenu = Math.abs(y - by) >= Math.abs(bord), fb = tenu ? bord : y - by;
  return { bx: 0, by, a: 0, rb: 0, fb, x: 0, y: by + fb, rot: -(by + fb) * .9, V: [0, V], U: [0, tenu ? V : v0], tenu, sens: 0 };
};
const INfin = [2.75, 2.65, 2.15, 2.15, 1.65];

/* one of the dishes, X metres from the edge that is pulled last: how far it has moved after q seconds, with a cloth that speeds up at a (m/s²) and gives it at most f by friction. c = seconds since it left the table, v = its speed then */
const INplat = (X, q, a, f) => {
  const g = 2.94, l = IN.LARGE - X, seul = (k, te, v) => q < te ? { d: .5 * k * q * q } : { d: l, c: q - te, v }; if (a <= f) { const te = Math.sqrt(2 * l / a); return seul(a, te, a * te); }
  const t1 = Math.sqrt(2 * X / (a - f)), d1 = .5 * f * t1 * t1, v1 = f * t1; if (d1 >= l) { const te = Math.sqrt(2 * l / f); return seul(f, te, f * te); } if (q <= t1) return { d: .5 * f * q * q };
  const r = q - t1, arret = v1 / g; if (d1 + v1 * v1 / (2 * g) <= l) { const e = Math.min(r, arret); return { d: d1 + v1 * e - .5 * g * e * e }; }
  const re = (v1 - Math.sqrt(v1 * v1 - 2 * g * (l - d1))) / g; return r < re ? { d: d1 + v1 * r - .5 * g * r * r } : { d: l, c: r - re, v: v1 - g * re };
};

const ACTIVITES = {
  /* the same puck on four surfaces: its speed on a graph, its stop on a track of 40 m, and a target */
  surfaces(root) {
    const f = INfr, g = INen, A = IN.SURF.map(e => e.a), MAX = 12, sur = [['Sur l’asphalte', 'On asphalt'], ['Sur le bois', 'On wood'], ['Sur la glace', 'On ice'], ['Sur le coussin d’air', 'On the air table']], CIBLES = [1.5, 2.5, 4, 6, 9, 12, 16, 20, 25, 30];
    const essai = (i, v) => ({ i, v, a: A[i], fin: Math.min(MAX, v / A[i]), x: v * v / (2 * A[i]) }), lieu = (e, t) => e.v * t - .5 * e.a * t * t, tol = c => c < 5 ? .4 : .75;
    const dire = S => {
      const e = S.cours; S.bouton_fin.disabled = !S.marche; if (!e) return S.cible ? S.dit(`La cible est à ${f(S.cible, 1)} m. Choisis la surface et la vitesse pour que la rondelle s’arrête dessus.`, `The target is at ${g(S.cible, 1)} m. Choose the surface and the speed so that the puck stops on it.`) : S.dit('Choisis une surface et une vitesse, puis lance la rondelle.', 'Choose a surface and a speed, then launch the puck.');
      const [a, b] = sur[e.i]; if (S.marche) return e.i === 3 ? S.dit(a + ', il ne reste presque aucun frottement.', b + ', there is almost no friction left.') : S.dit(`${a}, le frottement lui enlève ${f(e.a, 2)} m/s à chaque seconde.`, `${b}, friction takes ${g(e.a, 2)} m/s from it each second.`);
      if (e.i === 3) return S.dit(`Après 12 s, la rondelle avance encore à ${f(e.v - .12, 2)} m/s. À ce rythme, elle s’arrêterait après ${f(e.x / 1000, 1)} km.`, `After 12 s, the puck still moves at ${g(e.v - .12, 2)} m/s. At this rate, it would stop after ${g(e.x / 1000, 1)} km.`);
      const p = `${a}, elle s’arrête après ${f(e.fin, 1)} s et ${f(e.x, 1)} m.`, q = `${b}, it stops after ${g(e.fin, 1)} s and ${g(e.x, 1)} m.`; if (!S.cible) { const o = S.avant; return o && o.i === e.i && Math.abs(e.v / o.v - 2) < .02 ? S.dit(p + ' La vitesse a doublé, et la distance est quatre fois plus grande.', q + ' The speed has doubled, and the distance is four times larger.') : S.dit(p, q); }
      const h = e.x - S.cible; if (Math.abs(h) <= tol(S.cible)) return S.dit(p + ' C’est dans la cible! Peux-tu l’atteindre sur une autre surface?', q + ' That is on the target! Can you reach it on another surface?'); S.dit(p + (h < 0 ? ` Il manque ${f(-h, 1)} m.` : ` C’est ${f(h, 1)} m trop loin.`), q + (h < 0 ? ` It is ${g(-h, 1)} m short.` : ` That is ${g(h, 1)} m too far.`));
    };
    const finir = S => { const e = S.cours; S.t = e.fin; S.marche = false; S.avant = S.essais[e.i]; S.essais[e.i] = e; if (S.cible && e.i < 3 && Math.abs(e.x - S.cible) <= tol(S.cible) && !S.touche.includes(e.i)) { S.touche.push(e.i); if (S.touche.length === 1) S.reussi++; } dire(S); };
    const remet = S => { S.cours = null; S.zero(); dire(S); };
    Dc.sim(root, {
      cadre: [18, 9.2], tel: [10.8, 14.4], nom: ['Une rondelle qui glisse sur une surface choisie, sa place sur une piste de 40 mètres, le graphique de sa vitesse et un tableau des derniers lancers', 'A puck that slides on a chosen surface, its place on a 40-metre track, the graph of its speed and a table of the last launches'],
      curseurs: { v0: { nom: ['Vitesse au départ', 'Speed at the start'], min: 1, max: 6, pas: .1, val: 5, u: 'm/s', d: 1 } }, choix: { surf: { nom: ['Surface', 'Surface'], options: IN.SURF.map(e => e.n), val: 1 } },
      boutons: { lancer: [['Lancer', 'Launch'], S => { S.cours = essai(S.surf, S.v0); S.zero(true); dire(S); }], fin: [['Aller à l’arrêt', 'Skip to the stop'], S => { if (S.marche) finir(S); }], cible: [['Nouvelle cible', 'New target'], S => { let c; do c = CIBLES[Math.floor(Math.random() * CIBLES.length)]; while (c === S.cible); S.cible = c; S.touche = []; remet(S); }] },
      etat: { cours: null, essais: [null, null, null, null], avant: null, cible: 0, touche: [], reussi: 0 }, change: remet, debut: dire, langue: dire, tic: S => { if (S.t >= S.cours.fin) finir(S); },
      dessin(d, S) {
        const v = d.v, C = Dc.C, e = S.cours || essai(S.surf, S.v0), i = e.i, q = S.cours ? Math.min(S.t, e.fin) : 0, x = lieu(e, q), V = Math.max(0, e.v - e.a * q), w = v ? 10.5 : 17.7, h = v ? 2.5 : 2.4, yl = v ? 5.85 : 3.3, m = v ? .42 : .62, xs = -w / 2 + (v ? 1.2 : 1.9), loin = v ? 15 : 19, cam = Math.max(0, x - loin), X = a => xs + (a - cam) * m, r = .27, s = v ? .42 : .44;
        Dc.vue(0, yl, w, h, 1, () => {
          IN.surface(i, -w / 2 - .2, w / 2 + .2, 0, h, 1, cam * m); for (let n = Math.ceil((cam - 3) / 5); X(n * 5) < w / 2; n++) if (n >= 0) { D.ligne([[X(n * 5), -h / 2], [X(n * 5), -h / 2 + .34]], '#ffffff', .12, 1); D.ligne([[X(n * 5), -h / 2], [X(n * 5), -h / 2 + .34]], INK, .05, 1); if (n && X(n * 5) < w / 2 - .5) Dc.mot(Dc.q(n * 5, 0, 'm'), X(n * 5), -h / 2 + .60, s * .92, 1, { w: 650 }); }
          if (S.cible) { const c = X(S.cible), R = Math.max(.42, tol(S.cible) * m); D.ball_([c, 0], R, 'rgba(216,50,42,.35)', 1); D.ring(c, 0, R, 1, '#d8322a', .09); D.ball_([c, 0], .10, '#d8322a', 1); }
          D.ligne([[X(0), -h / 2], [X(0), h / 2]], '#ffffff', .13, 1); D.ligne([[X(0), -h / 2], [X(0), h / 2]], '#d8322a', .06, 1); for (let j = 0; j * .5 <= q + .001 && q > 0; j++) { const p = [X(lieu(e, j * .5)), 0]; D.ball_(p, .10, '#ffffff', 1); D.ball_(p, .07, C.v, 1); }
          const p = X(x), F = .17 * e.a; if (i < 3 && (V > 0 || !S.cours)) { const l = Math.max(.34, F * 1.9); Dc.vec(p - r - .02, 0, -l, 0, C.Ff, { w: .18 }); } if (V > 0) Dc.vec(p + r, 0, V * .36, 0, C.v, { w: .20 }); IN.palet(p, 0, r); if (V > 0) Dc.mot(Dc.q(V, i === 3 && q ? 2 : 1, 'm/s'), p + r + V * .36 + .12, 0, s, 1, { c: C.v, al: 'left' });
          Dc.mot(i === 3 ? Dc.tr('presque aucun frottement', 'almost no friction') : Dc.tr('frottement : ', 'friction: ') + Dc.q(F, i === 2 ? 3 : 2, 'N'), v ? -w / 2 + 1.35 : -w / 2 + 2.05, h / 2 - .36, s, 1, { c: C.Ff, al: 'left' }); Dc.ecran(Dc.nb(q, 1) + ' s', w / 2 - 1.0, h / 2 - .42, 1, s, { w: 1.6 });
        });
        /* the whole track, 40 m, with the last stop on each surface */
        const Y = v ? 3.35 : 1.15, x0 = v ? -4.8 : -8.2, k = (v ? 9.6 : 16.4) / 40, P = a => x0 + a * k; D.ligne([[P(0), Y], [P(40), Y]], '#8d98b0', .10, 1); for (let a = 0; a <= 40; a += 10) { D.ligne([[P(a), Y - .16], [P(a), Y + .16]], '#8d98b0', .07, 1); D.big(a ? Dc.q(a, 0, 'm') : '0', P(a), Y - .46, s * .9, 1, { c: GREY, w: 550, note: false }); }
        if (S.cible) { D.ring(P(S.cible), Y, .24, 1, '#d8322a', .10); Dc.mot(Dc.tr('cible : ', 'target: ') + Dc.q(S.cible, S.cible % 1 ? 1 : 0, 'm'), cl(P(S.cible), x0 + 1.2, -x0 - 1.0), Y + .58, s, 1, { c: '#d8322a', w: 750 }); } S.essais.forEach((t, j) => { if (t && j < 3) D.ligne([[P(t.x) - .13, Y + .32], [P(t.x) + .13, Y + .32], [P(t.x), Y + .08]], IN.SURF[j].c, .02, 1, { ferme: 1, plein: IN.SURF[j].c }); }); if (P(x) < -x0 + .2) IN.palet(P(x), Y, .17); else D.arrow(P(40) - .5, Y + .42, P(40) + .1, Y + .42, 1, INK, .07);
        /* the graph: each surface keeps the line of its last launch */
        const G = Dc.graphe(v ? { x: .35, y: .15, w: 8.7, h: 3.3, xmax: 12, ymax: 6, xs: [0, 2, 4, 6, 8, 10, 12], ys: [0, 2, 4, 6], xt: 't (s)', yt: 'v (m/s)', size: .40 } : { x: -4.15, y: -2.18, w: 7.7, h: 3.2, xmax: 12, ymax: 6, xs: [0, 2, 4, 6, 8, 10, 12], ys: [0, 2, 4, 6], xt: 't (s)', yt: 'v (m/s)', size: .40 }); G.axes(); const trait = (t, T, l, al) => { G.trace([[0, t.v], [T, t.v - t.a * T]], IN.SURF[t.i].c, 12, al, { w: l }); }; S.essais.forEach((t, j) => { if (t && t !== S.cours) trait(t, t.fin, .10, S.cours && S.cours.i === j ? .35 : .8); }); if (S.cours) { trait(e, Math.max(q, .01), .15, 1); G.point(q, V, IN.SURF[i].c, 1, .14); } else G.point(0, S.v0, IN.SURF[i].c, 1, .14);
        const K = v ? [-4.95, -.95, 1.55, 4.0] : [.85, 4.55, 6.3, 8.05], y0 = v ? -3.0 : -.62, dy = v ? .72 : .66, z = .42; [['', INK], [Dc.tr('départ', 'start'), C.v], [Dc.tr('durée', 'time'), INK], [Dc.tr('distance', 'distance'), INK]].forEach((t, j) => j && D.big(t[0], K[j], y0, z, 1, { c: t[1], w: 700 })); D.ligne([[K[0], y0 - .34], [K[3] + .95, y0 - .34]], '#b9c2d6', .04, 1);
        IN.SURF.forEach((t, j) => { const y = y0 - .14 - (j + 1) * dy, o = S.essais[j]; if (j === i) D.plaque((K[0] + K[3] + .85) / 2, y, K[3] - K[0] + 1.15, dy * .92, '#ffffff', 1, .1); D.big(Dc.tr(...t.n), K[0], y, z, 1, { al: 'left', w: 700, c: sombre(t.c, .12) }); (o ? [Dc.q(o.v, 1, 'm/s'), j === 3 ? Dc.tr('plus de 12 s', 'over 12 s') : Dc.q(o.fin, 1, 's'), j === 3 ? '' : Dc.q(o.x, 1, 'm')] : ['–', '–', '–']).forEach((n, l) => n && D.big(n, K[l + 1], y, z, 1, { w: l === 2 ? 700 : 550, c: o ? INK : GREY })); });
        if (S.reussi) INbut(v ? -4.65 : .75, v ? -6.72 : -4.18, 1, Dc.tr('cibles réussies : ', 'targets reached: ') + S.reussi, .42, .24);
      }
    });
    Dc.reponse(root, ['Sur la glace, une rondelle part à 3,0 m/s. Durée jusqu’à l’arrêt :', 'On ice, a puck starts at 3.0 m/s. Time until it stops:'], ['s', 's'], () => 6, .03, () => ['Elle perd 0,50 m/s à chaque seconde : 3,0 ÷ 0,50 = 6,0 s.', 'It loses 0.50 m/s each second: 3.0 ÷ 0.50 = 6.0 s.'], ['Lance-la sur la glace et regarde la pente de la droite : combien de vitesse perd-elle à chaque seconde?', 'Launch it on ice and look at the slope of the line: how much speed does it lose each second?']);
  },

  /* where does the ball go? First a prediction, then the same scene from the bus and from the street */
  virage(root) {
    const M = [
      { n: ['L’autobus freine.', 'The bus brakes.'], c: ['freiner', 'braking'], r: 0, e: ['Le ballon garde sa vitesse pendant que l’autobus ralentit. Vu de l’autobus, il part vers l’avant.', 'The ball keeps its velocity while the bus slows down. Seen from the bus, it goes forward.'] },
      { n: ['L’autobus démarre.', 'The bus starts.'], c: ['démarrer', 'starting'], r: 1, e: ['Dans la rue, le ballon reste d’abord au repos, et c’est l’autobus qui avance. Vu de l’autobus, il part vers l’arrière.', 'In the street, the ball first stays at rest, and it is the bus that moves forward. Seen from the bus, it goes backward.'] },
      { n: ['L’autobus tourne à gauche.', 'The bus turns left.'], c: ['tourner à gauche', 'turning left'], r: 3, e: ['Le ballon continue tout droit pendant que l’autobus tourne. Vu de l’autobus, il part vers la droite, jusqu’à la paroi.', 'The ball keeps going straight while the bus turns. Seen from the bus, it goes to the right, up to the wall.'] },
      { n: ['L’autobus tourne à droite.', 'The bus turns right.'], c: ['tourner à droite', 'turning right'], r: 2, e: ['Le ballon continue tout droit pendant que l’autobus tourne. Vu de l’autobus, il part vers la gauche, jusqu’à la paroi.', 'The ball keeps going straight while the bus turns. Seen from the bus, it goes to the left, up to the wall.'] },
      { n: ['L’autobus garde la même vitesse.', 'The bus keeps the same velocity.'], c: ['vitesse constante', 'constant velocity'], r: 4, e: ['Le ballon et l’autobus gardent la même vitesse. Vu de l’autobus, il ne bouge pas.', 'The ball and the bus keep the same velocity. Seen from the bus, the ball does not move.'] }];
    const melange = () => { const L_ = [0, 1, 2, 3, 4]; for (let i = 4; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [L_[i], L_[j]] = [L_[j], L_[i]]; } return L_; };
    const dire = S => {
      const m = M[S.file[0]], tout = S.ok.every(x => x); S.bouton_voir.disabled = S.ou < 0 || S.marche; S.bouton_suite.disabled = !S.vu || S.marche;
      if (S.marche) return S.dit('Au ralenti : compare la flèche du ballon et celle de l’autobus.', 'In slow motion: compare the arrow of the ball and that of the bus.'); if (!S.vu) return S.dit(m.n[0] + (S.ou < 0 ? ' Choisis ta réponse avant de regarder.' : ' Regarde maintenant la scène.'), m.n[1] + (S.ou < 0 ? ' Choose your answer before you watch.' : ' Now watch the scene.'));
      const b = S.pris === m.r; S.dit((b ? 'Oui! ' : 'Pas cette fois. ') + m.e[0] + (tout ? ' Les cinq manœuvres sont réussies.' : b ? '' : ' Cette manœuvre reviendra.'), (b ? 'Yes! ' : 'Not this time. ') + m.e[1] + (tout ? ' All five manoeuvres are done.' : b ? '' : ' This manoeuvre will come back.'));
    };
    Dc.sim(root, {
      cadre: [18, 9.4], tel: [10.8, 14.4], nom: ['Un autobus vu de dessus et un ballon sur son plancher : à côté, la même scène vue de la rue', 'A bus seen from above and a ball on its floor: beside it, the same scene seen from the street'],
      choix: { ou: { nom: ['Vu de l’autobus, où ira le ballon?', 'Seen from the bus, where will the ball go?'], options: [['vers l’avant', 'forward'], ['vers l’arrière', 'backward'], ['vers la gauche', 'to the left'], ['vers la droite', 'to the right'], ['il ne bougera pas', 'it will not move']], val: -1 } },
      boutons: { voir: [['Regarder', 'Watch'], S => { if (S.ou < 0) return; S.pris = S.vu ? S.pris : S.ou; S.zero(true); dire(S); }], suite: [['Manœuvre suivante', 'Next manoeuvre'], S => { const k = S.file.shift(); if (S.pris !== M[k].r) S.file.push(k); if (!S.file.length) { S.file = melange(); S.ok = [0, 0, 0, 0, 0]; } S.vu = 0; S.pris = -1; S.regler_ou(-1); S.zero(); dire(S); }] },
      etat: { file: melange(), ok: [0, 0, 0, 0, 0], vu: 0, pris: -1 }, change: S => { if (S.vu || S.marche) S.regler_ou(S.pris); dire(S); }, debut: dire, langue: dire,
      tic: S => { const k = S.file[0]; if (S.t * .55 < INfin[k]) return; S.t = INfin[k] / .55; S.marche = false; if (!S.vu) { S.vu = 1; if (S.pris === M[k].r) S.ok[k] = 1; } dire(S); },
      dessin(d, S) {
        const v = d.v, C = Dc.C, k = S.file[0], fini = INfin[k], q = S.t ? Math.min(S.t * .55, fini) : S.vu ? fini : 0, m = INman(k, q), tourne = k === 2 || k === 3, sens = m.sens, s = v ? .46 : .48, A = v ? [0, -2.05, 10.5, 5.0] : [-5.45, .02, 6.8, 6.7], B = v ? [0, 3.25, 10.5, 5.2] : [3.5, .02, 10.7, 6.7], zb = v ? (tourne ? .38 : .28) : tourne ? .48 : .36, za = v ? .64 : .70, u = tourne ? .62 : .50, suit = k => { const a = IN.virage(Math.max(IN.CONTACT, -.24 + .60 * q)), b = IN.virage(IN.CONTACT); return [k * (-2.6 + (a.bx - b.bx) * .85), 1.7 + (a.by - b.by) * .85]; };
        D.big(Dc.tr(...M[k].n), 0, v ? 6.45 : 4.05, v ? .50 : .62, 1, { w: 750 });
        const fleches = m => { const l = Math.hypot(...m.V), a = Math.atan2(m.V[1], m.V[0]); if (l > .3) Dc.vec(m.bx - Math.sin(m.a) * 5.0, m.by + Math.cos(m.a) * 5.0, m.V[0] * u, m.V[1] * u, '#17142a', { w: .42 }); if (Math.hypot(...m.U) > .3) Dc.vec(m.x, m.y, m.U[0] * u, m.U[1] * u, C.v, { w: .42 }); };
        const trace = [], relatif = []; for (let i = 0; i <= 40; i++) { const e = INman(k, q * i / 40); trace.push([e.x, e.y]); relatif.push([e.rb, e.fb]); }
        Dc.vue(B[0], B[1], B[2], B[3], 1, () => { IN.scene(0, zb, { m, rue: sens, centre: tourne ? suit(sens) : [-1.9, 0], dessus: m => { if (q > 0) D.ligne(trace, C.v, .22, .85); D.ball_([m.x, m.y], .52, '#ffffff', 1); D.ball_([m.x, m.y], .40, '#e0453b', 1); fleches(m); } }); Dc.lab(Dc.tr('vu de la rue', 'seen from the street'), -B[2] / 2 + .22, B[3] / 2 - .42, 1, Dc.P.blanc, s, { left: 1 }); });
        Dc.vue(A[0], A[1], A[2], A[3], 1, () => {
          const e = ([a, b]) => [a * za, b * za + (v ? .1 : -.05)]; IN.scene(0, za, { suit: 1, m, rue: sens, centre: [0, v ? -.14 : .07] }); if (q > 0) D.ligne(relatif.map(e), '#59627c', .07, .9, { tirets: 1 }); const [X, Y] = e([m.rb, m.fb]); Dc.balle('plage', X, Y, (IN.BALLE + .07) * za, m.rot, 1); if (!q) Dc.mot('?', X + .52, Y + .02, .80, 1, { w: 800 });
          if (m.tenu && S.t) { const c = tourne ? [-sens * 1.35, 0] : [0, k === 0 ? -1.35 : 1.35]; Dc.vec(X, Y, c[0], c[1], C.F, { w: .20 }); }
          Dc.lab(Dc.tr('vu de l’autobus', 'seen from the bus'), -A[2] / 2 + .22, A[3] / 2 - .42, 1, Dc.P.blanc, s, { left: 1 }); const g1 = v ? 2.9 : 2.25; Dc.mot(Dc.tr('gauche', 'left'), -g1, -A[3] / 2 + .40, s * .92, 1, { w: 650 }); Dc.mot(Dc.tr('droite', 'right'), g1, -A[3] / 2 + .40, s * .92, 1, { w: 650 });
        });
        /* the two arrows, and the five manoeuvres */
        const fl = (x, y, c, n, z) => { D.arrow(x, y, x + .62, y, 1, c, .10); D.big(n, x + 1.05, y, z, 1, { al: 'left', w: 600, c }); }, y1 = v ? -6.62 : -3.62, z = v ? .37 : .40; fl(v ? -5.15 : -1.6, y1, '#17142a', Dc.tr('vitesse de l’autobus', 'velocity of the bus'), z); fl(v ? .45 : 4.1, y1, C.v, Dc.tr('vitesse du ballon', 'velocity of the ball'), z); if (!v && m.tenu && S.t) fl(-8.6, y1, C.F, Dc.tr('force de la paroi', 'force of the wall'), z);
        /* the names side by side, with the same space between them */
        const rang = (L_, y, a, b) => { const z = v ? .42 : .42, n = L_.map(i => Dc.tr(...M[i].c)), l = n.map(t => .68 + D.width(t, z * D.u, 650) / D.u), e = L_.length > 1 ? Math.min(1.1, (b - a - l.reduce((x, y) => x + y, 0)) / (L_.length - 1)) : 0; let x = a; L_.forEach((i, j) => { INbut(x + .24, y, S.ok[i], n[j], z, .24); x += l[j] + e; }); }; if (v) { rang([0, 1, 4], -5.05, -5.2, 5.2); rang([2, 3], -5.80, -5.2, 5.2); } else rang([0, 1, 2, 3, 4], -4.28, -8.85, 8.85);
      }
    });
  },

  /* the tablecloth trick: how fast must the cloth speed up? Each pull leaves a point on the graph */
  nappe(root) {
    const f = INfr, g = INen, NAPPES = [{ n: ['lisse', 'smooth'], f: 1.47, c: '#1f55e0' }, { n: ['ordinaire', 'ordinary'], f: 2.94, c: '#c2410c' }, { n: ['rugueuse', 'rough'], f: 4.9, c: '#7a4fd6' }], NOMS = { pichet: ['pichet', 'jug'], assiette: ['assiette', 'plate'], bougie: ['bougie', 'candle'], bol: ['bol', 'bowl'], verre: ['verre', 'glass'] }, CHUTE = Math.sqrt(2 * .74 / 9.8);
    const essai = S => { const a = S.acc, k = S.tissu, F = NAPPES[k].f, P = IN.MISE.map(([n, X, p]) => { const e = INplat(X, 99, a, F); return { n, X, p, tombe: e.c !== undefined, d: e.d }; }), part = Math.sqrt(2 * IN.LARGE / a); let fin = part + .12; for (const e of P) { let t = 0; while (t < 4 && (e.tombe ? !((INplat(e.X, t, a, F).c || 0) > CHUTE + .12) : INplat(e.X, t, a, F).d < e.d - 1e-4)) t += .01; fin = Math.max(fin, t); } return { a, k, F, P, part, fin, reste: P.filter(e => !e.tombe).length }; };
    const N = [['aucun objet', 'no dishes'], ['un objet', 'one dish'], ['deux objets', 'two dishes'], ['trois objets', 'three dishes'], ['quatre objets', 'four dishes'], ['les cinq objets', 'all five dishes']];
    const dire = S => {
      const e = S.cours; if (!e) return S.dit('Règle l’accélération, puis tire la nappe.', 'Set the acceleration, then pull the cloth.'); if (S.marche) return S.dit('Au ralenti : le frottement entraîne la vaisselle tant que la nappe passe dessous.', 'In slow motion: friction drags the dishes along as long as the cloth is passing under them.');
      if (e.a <= e.F) return S.dit(`Le frottement suffit pour donner ${f(e.a)} m/s² à la vaisselle : elle suit la nappe sans glisser, et tout tombe.`, `Friction is enough to give the dishes ${g(e.a)} m/s²: they follow the cloth without sliding, and everything falls.`);
      const p = `La nappe est partie en ${f(e.part, 2)} s. `, q = `The cloth was gone in ${g(e.part, 2)} s. `; if (e.reste === 5) return S.dit(p + `Le verre a bougé de ${f(e.P[4].d * 100)} cm, et toute la vaisselle reste sur la table.`, q + `The glass moved ${g(e.P[4].d * 100)} cm, and all the dishes stay on the table.`);
      S.dit(p + (e.reste ? `Il reste ${N[e.reste][0]} sur la table.` : 'Il ne reste rien sur la table.'), q + (e.reste ? `${N[e.reste][1][0].toUpperCase() + N[e.reste][1].slice(1)} ${e.reste > 1 ? 'are' : 'is'} left on the table.` : 'Nothing is left on the table.'));
    };
    const remet = S => { S.cours = null; S.zero(); dire(S); };
    Dc.sim(root, {
      cadre: [18, 9.2], tel: [10.8, 14.4], nom: ['Une table mise dont on tire la nappe, le déplacement de chaque objet et un graphique des essais', 'A set table whose cloth is pulled away, how far each dish moved and a graph of the tries'],
      curseurs: { acc: { nom: ['Accélération de la nappe', 'Acceleration of the cloth'], min: 1, max: 60, pas: 1, val: 10, u: 'm/s²', d: 0 } }, choix: { tissu: { nom: ['Nappe', 'Tablecloth'], options: NAPPES.map(e => e.n), val: 1 } },
      boutons: { tirer: [['Tirer la nappe', 'Pull the cloth'], S => { S.cours = essai(S); S.zero(true); dire(S); }], mettre: [['Remettre la table', 'Set the table again'], remet], effacer: [['Effacer le graphique', 'Clear the graph'], S => { S.points = []; remet(S); }] },
      etat: { cours: null, points: [] }, change: remet, debut: dire, langue: dire,
      tic: S => { const e = S.cours; if (S.t < 3.2) return; S.t = 3.2; S.marche = false; S.points = S.points.filter(p => p.a !== e.a || p.k !== e.k); S.points.push(e); dire(S); },
      dessin(d, S) {
        const v = d.v, C = Dc.C, e = S.cours, a = e ? e.a : S.acc, F = NAPPES[S.tissu].f, q = e ? Math.min(1, S.t / 3.2) * e.fin : 0, st = .5 * a * q * q, L0 = IN.LARGE, s = .42, w = v ? 10.5 : 10.9, h = v ? 5.9 : 6.5, z = v ? 2.75 : 3.3;
        Dc.vue(v ? 0 : -3.45, v ? 4.1 : 1.2, w, h, 1, () => {
          const sol = -h / 2 + .34, H = sol + .74 * z, xl = -w / 2 + (v ? .35 : .45), xr = xl + L0 * z, lent = a < 12, fini = st >= L0, kt = cl(st / (lent ? 1.1 : 1)), vol = st > 1 ? cl((q - Math.sqrt(2 / a)) / .45) : 0, corps = lent ? Math.min(st, .88) : .60 * ez(cl(st)) + .10 * vol, dm = .28 + (lent ? Math.min(st, .88) + .12 * cl((st - .88) / .4) : Math.min(st, 1) + .16 * ez(vol)), xm = xr + dm * z, ym = H + (lent ? .06 : L(.06, .24, kt)) * z - .10 * vol * z * (lent ? 0 : 1), xp = xr + (.80 + corps) * z; IN.salle(0, sol, z);
          IN.nappe(xl, xr, H, z, st * z, { sol, main: fini ? null : [xm, ym] }); const P = IN.MISE.map(([n, X, p]) => ({ n, X, p, ...INplat(X, q, a, F) }));
          for (const o of P) if (o.c === undefined) IN.objet(o.n, xl + (o.X + o.d) * z, H + o.p * .20 * z, z, 0, 1, S.reel || 0);
          for (const o of P) if (o.c !== undefined) {
            const yc = H + o.p * .20 * z - 4.9 * o.c * o.c * z, x = xl + (L0 + .02 + Math.max(.25, Math.min(o.v, 1.6)) * Math.min(o.c, CHUTE)) * z, bas = sol + .03 * z; if (yc > bas + .06 * z) { IN.objet(o.n, x, yc, z, -o.c * 4, 1, S.reel || 0); continue; }
            for (let i = 0; i < 9; i++) { const A = hasard(i + o.X * 50) * 3.1, r = .04 + .15 * hasard(i + 20), X = x + Math.cos(A) * r * z, Y = bas + (-.02 + .06 * hasard(i + 3)) * z, T = (.018 + .02 * hasard(i + 11)) * z; D.ligne([[X - T, Y], [X + T, Y + T * .4], [X + T * .2, Y - T * .9]], '#8a94aa', .015, 1, { ferme: 1, plein: { verre: '#cfe8f5', pichet: '#3fae9f', bougie: '#f3e7c6', bol: i % 3 ? '#ffffff' : '#e8a800', assiette: '#ffffff' }[o.n] }); }
          }
          if (fini) IN.volant(xm, ym, z, ez(cl((vol - .25) / .75))); const pas = lent && st > .001 && st < .88 && S.marche; IN.tireur(xp, sol, z, [(xp - xm) / z, (ym - sol) / z], lent ? .15 + .15 * cl(st * 4) : L(.12, .85, kt), pas ? { pieds: [[.26 + .13 * Math.sin(st * 22), .05 * Math.max(0, Math.cos(st * 22))], [-.12 - .13 * Math.sin(st * 22), .05 * Math.max(0, -Math.cos(st * 22))]] } : {});
          Dc.ecran(Dc.nb(q, 2) + ' s', -w / 2 + 1.15, h / 2 - .50, 1, s, { w: 1.9 }); if (S.marche) Dc.lab(Dc.tr('au ralenti', 'slow motion'), -w / 2 + 2.3, h / 2 - .50, 1, Dc.P.gris, s * .95, { left: 1 });
        });
        /* how far each dish has moved */
        const yt = v ? .55 : -2.62, X0 = v ? -4.2 : -7.6, pasx = v ? 2.1 : 2.1, fait = e && !S.marche; D.big(fait ? Dc.tr('déplacement', 'how far each one moved') : Dc.tr('déplacement de chaque objet', 'how far each one moves'), X0 - (v ? .95 : 1.1), yt, s, 1, { al: 'left', w: 600, c: GREY }); IN.MISE.forEach(([n], i) => { const x = X0 + i * pasx, o = e && e.P[i]; D.plaque(x, yt - 1.0, pasx - .16, 1.30, fait ? (o.tombe ? '#fde3df' : '#dff3e6') : '#f1f4fa', 1, .14); D.big(Dc.tr(...NOMS[n]), x, yt - .72, s, 1, { w: 650 }); D.big(fait ? (o.tombe ? Dc.tr('par terre', 'on the floor') : Dc.q(o.d * 100, o.d < .0095 ? 1 : 0, 'cm')) : '–', x, yt - 1.27, o && o.tombe ? (Dc.tr(0, 1) ? .33 : .38) : s, 1, { w: 750, c: fait ? (o.tombe ? '#b3261e' : '#0f7a45') : GREY }); });
        const G = Dc.graphe(v ? { x: .3, y: -4.0, w: 8.6, h: 3.5, xmax: 60, ymax: 5.4, xs: [0, 10, 20, 30, 40, 50, 60], ys: [0, 1, 2, 3, 4, 5], xt: 'a (m/s²)', yt: Dc.tr('objets encore sur la table', 'dishes still on the table'), size: .40 } : { x: 5.65, y: .1, w: 5.0, h: 6.6, xmax: 60, ymax: 5.4, xs: [0, 10, 20, 30, 40, 50, 60], ys: [0, 1, 2, 3, 4, 5], xt: 'a (m/s²)', yt: Dc.tr('objets encore sur la table', 'dishes still on the table'), size: .42 }); G.axes(); D.ligne([[G.X(a), G.Y(0)], [G.X(a), G.Y(5.2)]], NAPPES[S.tissu].c, .05, .5, { tirets: 1 }); for (const p of S.points) { D.ball_(G.P(p.a, p.reste), .17, '#ffffff', 1); D.ball_(G.P(p.a, p.reste), .13, NAPPES[p.k].c, 1); }
        NAPPES.forEach((n, i) => { const x = v ? -4.3 + i * 3.1 : [3.1, 4.5, 6.8][i], y = v ? -6.85 : -4.2; D.ball_([x, y], .14, n.c, 1); D.big(Dc.tr(...n.n), x + .26, y, .39, 1, { al: 'left', w: S.tissu === i ? 750 : 550, c: n.c }); });
      }
    });
    Dc.reponse(root, ['Nappe ordinaire : la plus petite accélération qui garde les cinq objets sur la table :', 'Ordinary cloth: the smallest acceleration that keeps all five dishes on the table:'], ['m/s²', 'm/s²'], () => 27, () => .5, () => ['À 26 m/s², le verre tombe encore. À 27 m/s², il s’arrête juste avant le bord.', 'At 26 m/s², the glass still falls. At 27 m/s², it stops just before the edge.'], ['Cherche entre deux points du graphique : un essai où le verre tombe, un autre où tout reste.', 'Search between two points of the graph: one try where the glass falls, another where everything stays.']);
  }
};
