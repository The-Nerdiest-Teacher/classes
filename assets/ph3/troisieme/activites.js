const TLfr = (v, d = 0) => v.toFixed(d).replace('.', ',').replace('-', '−'), TLen = (v, d = 0) => v.toFixed(d).replace('-', '−');
/* the push of the simulation is a little shorter than in the film, so that the arms are long enough for 240 N */
const TLPs = .4, TLtaille = m => 1.50 + (m - 40) / 60 * .42;

/* the situations of the second exercise. place(v) = [x, y, z]; dessin = the drawing, that gives its places; F = the forces: [start, direction (degrees), what it is, why it is not the other one]. The first is the given one, bon = the number of the right one */
const TLcas = [
  { place: v => v ? [0, .55, .92] : [0, .35, 1.0], bon: 3, dessin: (x, y, z) => { const Q = TLtable(x, y, z, 1); return [[Q.livre[0] + .55 * z, Q.livre[1]], [Q.livre[0] - .55 * z, Q.livre[1]], [Q.terre[0], Q.terre[1] - .1], [Q.table[0] + 1.6 * z, Q.table[1]]]; }, F: [
    [90, 'la table pousse le livre vers le haut', 'the table pushes the book up'], [270, 'la Terre attire le livre', 'the Earth attracts the book', 'Cette force agit aussi sur le livre.', 'This force also acts on the book.'], [90, 'le livre attire la Terre', 'the book attracts the Earth', 'C’est la partenaire du poids du livre.', 'It is the partner of the weight of the book.'], [270, 'le livre pousse la table vers le bas', 'the book pushes the table down']] },
  { place: v => v ? [-1.5, -.4, 2.0] : [-1.6, -.2, 2.35], bon: 2, dessin: (x, y, z, t) => TLnageur(x, y, z, t), F: [
    [180, 'les pieds poussent le mur vers la gauche', 'the feet push the wall to the left'], [180, 'l’eau freine la personne', 'the water slows the swimmer', 'Cette force vient de l’eau, et non du mur.', 'This force comes from the water, not from the wall.'], [0, 'le mur pousse les pieds vers la droite', 'the wall pushes the feet to the right'], [90, 'l’eau pousse la personne vers le haut', 'the water pushes the swimmer up', 'Cette force vient de l’eau, et non du mur.', 'This force comes from the water, not from the wall.']] },
  { place: v => v ? [-.2, -2.6, 2.45] : [-.4, -2.5, 2.7], bon: 1, dessin: (x, y, z) => { TLparc(y, z); const R = Dc.perso(x, y, z, { qui: 1, manches: 1, pose: Dc.poses('marche', .75) }), p = [x - .42 * z, y]; return [[p[0], y - .32], [p[0] + .26 * z, y + .28], [R.hanche[0] + .10 * z, R.hanche[1] + .3 * z], [R.hanche[0] - .05 * z, R.hanche[1]]]; }, F: [
    [180, 'le pied pousse le sol vers l’arrière', 'the foot pushes the ground backward'], [0, 'le sol pousse le pied vers l’avant', 'the ground pushes the foot forward'], [90, 'le sol pousse la personne vers le haut', 'the ground pushes the person up', 'Cette force vient bien du sol, mais elle est verticale. La bonne doit être opposée à la flèche rose.', 'This force does come from the ground, but it is vertical. The right one must be opposite to the pink arrow.'], [270, 'la Terre attire la personne', 'the Earth attracts the person', 'Cette force ne vient pas du sol qu’on pousse. C’est le poids.', 'This force does not come from the push on the ground. It is the weight.']] },
  { place: v => v ? [0, .9, .86] : [0, .75, .80], bon: 3, dessin: (x, y, z, t) => { Dc.ciel('jour', 1, { y: -6 }); for (let i = 0; i < 7; i++) { const n = 22, q = mod(hasard(i + 3) * n - t * 1.8, n) - n / 2; Dc.nuage((hasard(i + 50) - .5) * 17, q, 1.7 + hasard(i) * 1.4, .9); } const P = TLfusee(x, y, z, Math.PI / 2, t, 1); return [[x + .02, y + .3 * z], [x - .95 * z, y - .5 * z], [x + 1.05 * z, y + 2.0 * z], [x + 1.25 * z, y - 2.6 * z]]; }, F: [
    [90, 'les gaz poussent la fusée vers le haut', 'the gases push the rocket up'], [270, 'la Terre attire la fusée', 'the Earth attracts the rocket', 'Cette force agit aussi sur la fusée.', 'This force also acts on the rocket.'], [270, 'l’air freine la fusée', 'the air slows the rocket down', 'Cette force agit aussi sur la fusée.', 'This force also acts on the rocket.'], [270, 'la fusée pousse les gaz vers le bas', 'the rocket pushes the gases down']] },
  { place: v => v ? [0, 1.5, 1.0] : [.2, 1.3, 1.0], bon: 2, dessin: (x, y, z, t) => { const s = -3.0; Dc.ciel('jour', 1, { y: s }); Dc.collines(s, 1.5); Dc.arbre(x - 3.4, s, 1.15, { h: 6.4 }); Dc.sol(s, 'herbe'); C4.pomme(x + .3, y, .62 * z); return [[x + .3, y], [x - .62, y - .1], [x + .3, s - .2], [x + 1.45, y - .1]]; }, F: [
    [270, 'la Terre attire la pomme', 'the Earth attracts the apple'], [90, 'l’air freine la pomme', 'the air slows the apple down', 'Cette force agit aussi sur la pomme.', 'This force also acts on the apple.'], [90, 'la pomme attire la Terre', 'the apple attracts the Earth'], [270, 'la pomme pousse l’air vers le bas', 'the apple pushes the air down', 'C’est la partenaire du frottement de l’air.', 'It is the partner of air resistance.']] },
  { place: v => v ? [.35, -2.1, 1.25] : [0, -2.4, 2.05], bon: 1, dessin: (x, y, z) => { TLneige(y + .9 * z, z, 0); const xs = x - 1.55 * z, xp = x + 1.35 * z, Q = TLtire(xs, xp, y, z, 0); return [Q.a, Q.m, [xs - .60 * z, y + .10 * z], [xp + .16 * z, y + .10 * z]]; }, F: [
    [0, 'tu tires le traîneau vers l’avant', 'you pull the sled forward'], [180, 'le traîneau te tire vers l’arrière', 'the sled pulls you backward'], [180, 'la neige freine le traîneau', 'the snow slows the sled down', 'Cette force agit aussi sur le traîneau.', 'This force also acts on the sled.'], [0, 'la neige te pousse vers l’avant', 'the snow pushes you forward', 'Cette force vient de la neige, et non du traîneau.', 'This force comes from the snow, not from the sled.']] },
  { place: v => v ? [0, 2.6, 1.0] : [0, 2.1, .96], bon: 3, dessin: (x, y, z, t) => TLlampe(x, y, z, t), F: [
    [90, 'le fil tire la lampe vers le haut', 'the cord pulls the lamp up'], [270, 'la Terre attire la lampe', 'the Earth attracts the lamp', 'Cette force agit aussi sur la lampe.', 'This force also acts on the lamp.'], [90, 'le plafond tire le fil vers le haut', 'the ceiling pulls the cord up', 'Cette force vient du plafond, et non de la lampe.', 'This force comes from the ceiling, not from the lamp.'], [270, 'la lampe tire le fil vers le bas', 'the lamp pulls the cord down']] },
  { place: v => v ? [0, -.6, .92] : [0, -.5, 1.15], bon: 2, dessin: (x, y, z) => TLaimant(x, y, z), F: [
    [180, 'l’aimant attire le clou vers la gauche', 'the magnet attracts the nail to the left'], [270, 'la Terre attire le clou', 'the Earth attracts the nail', 'Cette force agit aussi sur le clou.', 'This force also acts on the nail.'], [0, 'le clou attire l’aimant vers la droite', 'the nail attracts the magnet to the right'], [90, 'la table pousse le clou vers le haut', 'the table pushes the nail up', 'Cette force agit aussi sur le clou.', 'This force also acts on the nail.']] }
];
/* a park, for the walk */
function TLparc(y, z) { Dc.ciel('jour', 1, { y: y + .5 }); Dc.collines(y + .10 * z, 1.7, 1); for (const X of [-7.6, -2.4, 4.0, 8.6]) Dc.arbre(X, y + .12 * z, z * .36, { h: 4.6 + hasard(X + 9) }); Dc.sol(y + .10 * z, 'terre', 1, { z }); }
/* a swimmer who pushes the wall of the pool, seen under the water */
function TLnageur(x, y, z, t) {
  const b = D.bords, m = (b.l + b.r) / 2, l = b.r - b.l + 1, sf = y + 1.35 * z, xm = x - .98 * z, g = D.g, q = g.createLinearGradient(0, D.Y(sf), 0, D.H); q.addColorStop(0, '#8fd3ee'); q.addColorStop(1, '#2f86bd'); g.fillStyle = '#e8f3fa'; g.fillRect(0, 0, D.W, D.H); g.fillStyle = q; g.fillRect(0, D.Y(sf), D.W, D.H);
  D.ligne(Array.from({ length: 60 }, (_, i) => [b.l - .5 + i / 59 * (l + .5), sf + .06 * Math.sin(i * .9 + t * 1.6)]), '#ffffff', .08, .9); for (let i = 0; i < 6; i++) { const X = b.l + (i + .5) * l / 6; D.ligne([[X, sf - .3], [X - 1.4, b.b]], 'rgba(255,255,255,.12)', .7, 1); }
  D.plaque((b.l + xm) / 2 - .5, 0, xm - b.l + 1, b.h - b.b + 1, '#dfe9ef', 1, 0); for (let Y = b.b; Y < b.h; Y += .62) D.ligne([[b.l - 1, Y], [xm, Y]], '#b8ccd8', .035, 1); for (let X = xm; X > b.l - 1; X -= .62) D.ligne([[X, b.b - 1], [X, b.h + 1]], '#b8ccd8', .035, 1); D.ligne([[xm, b.b - 1], [xm, b.h + 1]], '#8fa9b8', .10, 1);
  const w = .03 * Math.sin(t * 1.4) * z; D.tourne(x, y + w, -Math.PI / 2, () => Dc.perso(x, y + w - .94 * z, z, { qui: 1, ombre: 0, coiffure: 'chauve', haut: '#1a49bd', bas: '#1a49bd', pied: '#8d5a3b', short: 1, hanche: [0, .84], pose: { t: 2, te: 6, b1: [172, 178], b2: [168, 176] }, pieds: [[.10, .04], [.02, .04]] }));
  for (let i = 0; i < 7; i++) { const u = mod(t * .35 + i / 7, 1); D.ring(x + 1.55 * z + .25 * Math.sin(i * 2 + u * 5), y + .1 + u * 1.2 * z, .05 + .05 * hasard(i), 1 - u, '#ffffff', .03); }
  return [[xm, y + .04 * z], [x + 1.35 * z, y + .42 * z], [xm + .03 * z, y - .46 * z], [x - .10 * z, y + .24 * z]];
}
/* a lamp that hangs from the ceiling of a room */
function TLlampe(x, y, z) {
  const b = D.bords, m = (b.l + b.r) / 2, l = b.r - b.l + 1, lo = 2.25 * z, Y = y - lo; D.plaque(m, 0, l, b.h - b.b + 1, '#f3ead8', 1, 0); D.plaque(m, (y + b.h) / 2 + .5, l, b.h - y + 1, '#fbf8f1', 1, 0); D.ligne([[b.l - 1, y], [b.r + 1, y]], '#d9cdb2', .08, 1); D.ball_([x, Y - 1.05 * z], 2.9 * z, 'rgba(255,222,130,.20)', 1); D.ball_([x, Y - 1.05 * z], 1.9 * z, 'rgba(255,222,130,.28)', 1);
  D.plaque(x, y - .08, .9 * z, .20, '#8a93a8', 1, .05); D.ligne([[x, y - .1], [x, Y]], '#2b2f3f', .07 * z, 1); Dc.plume(x, Y, z, {}, (g, p) => { p('M-.16 -.22 H.16 V.06 H-.16 Z', '#59607a'); g.fillStyle = '#fff3c4'; g.beginPath(); g.arc(0, -.98, .34, 0, 7); g.fill(); p('M-.24 -.18 C-.60 -.34 -1.10 -.72 -1.24 -1.10 H1.24 C1.10 -.72 .60 -.34 .24 -.18 Z', ['#2f9c8a', '#1c6b5e', -.18, -1.1], '#14504a', .03); });
  return [[x, Y - .55 * z], [x + .75 * z, Y - 1.05 * z], [x - .50 * z, y - .75], [x + .66 * z, Y + 1.15 * z]];
}
/* a bar magnet and a nail on a table */
function TLaimant(x, y, z) {
  const b = D.bords, m = (b.l + b.r) / 2, l = b.r - b.l + 1; D.plaque(m, 0, l, b.h - b.b + 1, '#eaf1fb', 1, 0); Dc.sol(y, 'bois', 1, { z }); const h = 1.15 * z, xa = x - 2.9 * z, w = 3.4 * z; Dc.ombre(xa, y - .02, w * 1.05); D.plaque(xa - w / 4, y + h / 2, w / 2, h, '#1a49bd', 1, .05); D.plaque(xa + w / 4, y + h / 2, w / 2, h, '#d8322a', 1, .05); D.plaque(xa, y + h * .86, w, h * .14, 'rgba(255,255,255,.22)', 1, .03); D.big('S', xa - w / 4, y + h / 2, .62, 1, { c: '#ffffff', w: 800, note: false }); D.big('N', xa + w / 4, y + h / 2, .62, 1, { c: '#ffffff', w: 800, note: false });
  const xc = x + 2.0 * z; Dc.ombre(xc, y - .02, 2.3 * z); Dc.plume(xc, y + .20 * z, z, {}, (g, p) => { p('M-1.15 0 L-.82 .11 H.95 V-.11 H-.82 Z', ['#c3cbd9', '#7d879c', .11, -.11], '#59607a', .02); p('M.95 .26 H1.08 V-.26 H.95 Z', ['#c3cbd9', '#7d879c', .26, -.26], '#59607a', .02); });
  return [[xc - 1.15 * z, y + .20 * z], [xc + .5 * z, y + .1 * z], [xa + w / 2 - .2 * z, y + h * .84], [xc - .1 * z, y + .34 * z]];
}

const ACTIVITES = {
  /* two people on skates push each other: the masses and the force are chosen, the speeds are measured; then the mass of B is hidden */
  poussee(root) {
    const f = TLfr, g = TLen, LIMITE = v => v ? 4.2 : 6.6, FL = .52;
    const mB = S => S.mode ? S.mys : S.mB, acc = S => [S.F / S.mA, S.F / mB(S)], vit = S => acc(S).map(a => a * TLPs), fini = S => S.fait && !S.marche;
    const dire = S => {
      const v = vit(S), m = [S.mA, mB(S)]; if (S.marche) return S.dit(`La poussée dure ${f(TLPs, 2)} s, puis plus rien ne pousse.`, `The push lasts ${g(TLPs, 2)} s, then nothing pushes any more.`);
      if (S.mode) return S.fait ? S.dit(`A a une masse de ${S.mA} kg et part à ${f(v[0], 2)} m/s. B part à ${f(v[1], 2)} m/s. Quelle est la masse de B?`, `A has a mass of ${S.mA} kg and leaves at ${g(v[0], 2)} m/s. B leaves at ${g(v[1], 2)} m/s. What is the mass of B?`) : S.dit('La masse de B est cachée. Lance la poussée et lis les deux vitesses.', 'The mass of B is hidden. Start the push and read the two speeds.');
      if (!S.fait) return S.dit(`Règle les masses et la force, puis lance la poussée. Elle dure ${f(TLPs, 2)} s.`, `Set the masses and the force, then start the push. It lasts ${g(TLPs, 2)} s.`);
      if (m[0] === m[1]) return S.dit(`Deux forces de ${S.F} N, deux masses égales : les deux partent à la même vitesse.`, `Two forces of ${S.F} N, two equal masses: both leave at the same speed.`);
      const k = Math.max(...m) / Math.min(...m), l = m[0] < m[1] ? 'A' : 'B', o = l === 'A' ? 'B' : 'A'; S.dit(`Les deux forces sont de ${S.F} N. La masse de ${l} est ${f(k, 2)} fois plus petite, donc ${l} part ${f(k, 2)} fois plus vite que ${o}.`, `Both forces are ${S.F} N. The mass of ${l} is ${g(k, 2)} times smaller, so ${l} leaves ${g(k, 2)} times faster than ${o}.`);
    };
    const remet = S => { S.fait = 0; S.zero(); S.bouton_go.disabled = false; if (S.R) S.R.vide(); dire(S); };
    const tire = S => { let m; do m = 45 + 5 * Math.floor(Math.random() * 11); while (m === S.mys || m === S.mA); S.mys = m; };
    const S_ = Dc.sim(root, {
      cadre: [18, 8.8], tel: [10.8, 11.4], nom: ['Deux personnes en patins qui se poussent, avec les flèches des forces, les accélérations et les vitesses', 'Two people on skates who push each other, with the arrows of the forces, the accelerations and the speeds'],
      curseurs: { mA: { nom: ['Masse de A', 'Mass of A'], min: 40, max: 100, pas: 5, val: 50, u: 'kg' }, mB: { nom: ['Masse de B', 'Mass of B'], min: 40, max: 100, pas: 5, val: 75, u: 'kg' }, F: { nom: ['Force de la poussée', 'Force of the push'], min: 60, max: 240, pas: 10, val: 150, u: 'N' } },
      choix: { mode: { nom: ['Masse de B', 'Mass of B'], options: [['connue', 'known'], ['mystère', 'mystery']], val: 0 } },
      boutons: { go: [['Pousser', 'Push'], S => { S.fait = 1; S.zero(true); S.bouton_go.disabled = true; dire(S); }], encore: [['Recommencer', 'Start again'], S => remet(S)], autre: [['Autre masse', 'Another mass'], S => { tire(S); remet(S); }] },
      etat: { fait: 0, mys: 60 },
      change: (S, k) => { if (k === 'mode') { if (S.mode) tire(S); montre(S); } remet(S); },
      tic: S => { const v = S.d.v, z = v ? 1.55 : 2.0, q = S.t * FL, x = Math.max(...acc(S).map(a => TLx(q, a, TLPs))) * z; if (x > LIMITE(v) - (v ? .6 : 1.0) || S.t > 14) { S.marche = false; S.bouton_go.disabled = false; dire(S); } },
      dessin(d, S) {
        const v = d.v, z = v ? 1.55 : 2.0, y = v ? -3.1 : -3.0, q = S.t * FL, a = acc(S), V = vit(S), m = [S.mA, mB(S)], cache = S.mode, H = [TLtaille(m[0]), cache ? 1.72 : TLtaille(m[1])], s = v ? .46 : .54, apres = q > TLPs;
        C2.bande(v ? -1.3 : -1.1, v ? 1.35 : 1.75, 1); const lim = LIMITE(v);
        /* one mark on the ice each half second after the push */
        if (apres) for (const i of [0, 1]) for (let n = 0; TLPs + n * .5 <= q; n++) { const X = (i ? 1 : -1) * (.2 + TLx(TLPs + n * .5, a[i], TLPs)) * z; D.plaque(X, y - .42, .09, .34, i ? '#12884f' : '#e0932f', 1, .02); }
        const R = TLduo(0, y, z, q, 1, { a, h: H, P: TLPs }), Y = y + 1.12 * z, l = S.F / 240 * (v ? 2.6 : 3.7) + .5;
        for (const i of [0, 1]) { const e = i ? 1 : -1, X = e * Math.max(v ? 1.42 : 1.72, Math.abs(R[i].tete[0]) + .1); if (!apres) { Dc.vec(R[i].dos, Y, e * l, 0, TLr, { w: .22 }); Dc.mot(S.F + ' N', R[i].dos + e * l * .5, Y + .58, v ? .52 : .60, 1, { c: TLr, w: 800 }); } else { const L_ = V[i] * (v ? .75 : 1.2), x1 = R[i].dos; Dc.vec(x1, Y, e * L_, 0, TLb, { w: .20 }); }
          Dc.lab(['A', 'B'][i] + ' (' + (cache && i ? '?' : m[i]) + ' kg)', X, R[i].haut + .42, 1, Dc.P.or, s); }
        const T = v ? 4.95 : 3.55, dy = v ? .82 : .86; for (const i of [0, 1]) { const X = (i ? 1 : -1) * (v ? 2.72 : 5.5), w = v ? 5.1 : 6.3; D.plaque(X, T - dy * .5, w, dy * 2 + .24, 'rgba(255,255,255,.94)', 1, .15); if (cache) Dc.eq([{ t: Dc.tr('la même force', 'the same force'), c: TLr }], X, T, v ? .44 : .52, 1); else Dc.eq([{ t: 'a = ', c: TLo }, `${S.F} ÷ ${m[i]} = `, { t: Dc.q(a[i], 1, 'm/s²'), c: TLo, w: 800 }], X, T, v ? .42 : .52, 1); Dc.eq([{ t: 'v = ', c: TLb }, { t: apres ? Dc.q(V[i], 2, 'm/s') : '…', c: TLb, w: 800 }], X, T - dy, v ? .46 : .56, 1); }
      },
      langue: S => dire(S)
    });
    S_.R = Dc.reponse(root, ['Masse de B :', 'Mass of B:'], ['kg', 'kg'], () => S_.mys, .03, () => { const [a, b] = vit(S_); return [`La force et la durée sont les mêmes, donc m~B~ = m~A~ × v~A~ ÷ v~B~ = ${S_.mA} × ${f(a, 2)} ÷ ${f(b, 2)} = ${S_.mys} kg.`, `The force and the time are the same, so m~B~ = m~A~ × v~A~ ÷ v~B~ = ${S_.mA} × ${g(a, 2)} ÷ ${g(b, 2)} = ${S_.mys} kg.`]; }, ['La plus petite vitesse va avec la plus grande masse.', 'The smaller speed goes with the larger mass.']);
    const montre = S => { root.querySelectorAll('.reglages label')[1].style.display = S.mode ? 'none' : ''; S.bouton_autre.style.display = S.mode ? '' : 'none'; if (S.R) S.R.montre(!!S.mode); }; montre(S_); dire(S_);
  },

  /* one force is pink: which numbered arrow is the other force of its pair? */
  paire(root) {
    const N = TLcas.length, G = '#33456f', dire = S => {
      const c = TLcas[S.i], [, fr, en] = c.F[0], r = S.rep; for (const i of [1, 2, 3]) S['bouton_b' + i].classList.toggle('principal', r === i); if (!r) return S.dit(`Situation ${S.i + 1} de ${N}. En rose : ${fr}. Quel numéro montre l’autre force de la paire?`, `Situation ${S.i + 1} of ${N}. In pink: ${en}. Which number shows the other force of the pair?`);
      const [, a, b, pf, pe] = c.F[r]; if (r === c.bon) return S.dit(`Oui : ${a}. Les deux noms sont échangés, et la force est aussi grande.`, `Yes: ${b}. The two names are swapped, and the force is just as large.`); S.dit(`Pas encore. Le numéro ${r} dit : ${a}. ${pf} Échange les deux noms de la force rose.`, `Not yet. Number ${r} says: ${b}. ${pe} Swap the two names of the pink force.`);
    };
    const choisir = (S, r) => { if (S.rep === TLcas[S.i].bon) return; S.rep = r; S.bouton_suite.disabled = r !== TLcas[S.i].bon; dire(S); };
    const S_ = Dc.sim(root, {
      cadre: [18, 8.8], tel: [10.8, 10.4], nom: ['Une situation avec quatre forces : une flèche rose et trois flèches numérotées', 'A situation with four forces: one pink arrow and three numbered arrows'], toujours: true, etat: { i: 0, rep: 0 },
      boutons: { b1: [['1', '1'], S => choisir(S, 1)], b2: [['2', '2'], S => choisir(S, 2)], b3: [['3', '3'], S => choisir(S, 3)], suite: [['Situation suivante', 'Next situation'], S => { S.i = (S.i + 1) % N; S.rep = 0; dire(S); }] },
      dessin(d, S) {
        const v = d.v, c = TLcas[S.i], [x, y, z] = c.place(v), P = c.dessin(x, y, z, S.reel || 0), l = v ? 1.55 : 1.85, gagne = S.rep === c.bon, r = .36; S.lieux = [];
        for (const i of [1, 2, 3, 0]) { const a = c.F[i][0] * Math.PI / 180, X = P[i][0], Y = P[i][1], dx = Math.cos(a) * l, dy = Math.sin(a) * l, rose = i === 0 || (gagne && i === c.bon), al = gagne && !rose ? .35 : 1; Dc.vec(X, Y, dx, dy, rose ? TLr : G, { w: .24, al }); if (i) { const plat = Math.abs(dx) > .1, nx = plat ? X + dx + Math.sign(dx) * .60 : X + (X >= x ? .64 : -.64), ny = plat ? Y : Y + dy * .42; S.lieux[i] = [nx, ny]; D.ball_([nx, ny], r + .06, rose ? TLr : S.rep === i ? '#d8322a' : G, al); D.ball_([nx, ny], r, '#ffffff', al); D.big(String(i), nx, ny - .01, .46, al, { c: rose ? TLr : G, w: 800, note: false }); } }
        Dc.lab(Dc.tr(c.F[0][1], c.F[0][2]), 0, v ? 4.65 : 3.85, 1, Dc.P.rose, v ? .46 : .56); if (gagne) Dc.lab(Dc.tr(c.F[c.bon][1], c.F[c.bon][2]), 0, v ? -4.6 : -3.85, 1, Dc.P.rose, v ? .46 : .56);
      },
      langue: S => dire(S)
    });
    /* a click on a number does the same as the button */
    const T = root.querySelector('canvas'); T.style.cursor = 'pointer'; T.addEventListener('click', e => { const q = T.getBoundingClientRect(), d = S_.d, px = (e.clientX - q.left) * T.width / q.width, py = (e.clientY - q.top) * T.height / q.height, X = (px - d.X(0)) / (d.X(1) - d.X(0)), Y = (py - d.Y(0)) / (d.Y(1) - d.Y(0)); let m = 0, D_ = .95; for (const i of [1, 2, 3]) { const p = S_.lieux && S_.lieux[i]; if (!p) continue; const k = Math.hypot(p[0] - X, p[1] - Y); if (k < D_) { D_ = k; m = i; } } if (m) { choisir(S_, m); S_.peindre(); } });
    dire(S_);
  }
};
