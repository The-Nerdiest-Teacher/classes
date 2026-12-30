/* numbers in the sentences under the pictures */
const DXfr = (v, d = 0) => v.toFixed(d).replace('.', ',').replace('-', '−'), DXen = (v, d = 0) => v.toFixed(d).replace('-', '−');
/* a goal with its mark: a white disc, green when it is reached */
const DXbut = (x, y, ok, s, size, r = size * .78) => { D.ball_([x, y], r, ok ? '#12884f' : '#ffffff', 1); if (ok) D.ligne([[x - r * .45, y], [x - r * .1, y - r * .38], [x + r * .5, y + r * .4]], '#ffffff', .1, 1); else Dc.angle(x, y, r, 0, 360, '', 1, { c: '#b9c2d6', w: .07 }); D.big(s, x + r + .24, y, size, 1, { al: 'left', w: 650, c: ok ? '#0f7a45' : INK }); };

const ACTIVITES = {
  /* a cart pushed by its fans: force, friction and mass are chosen, the runs stay in a graph and in a table */
  chariot(root) {
    const f = DXfr, g = DXen, COUL = ['#1f55e0', '#c2410c', '#12884f', '#7a4fd6'], fait = [false, false, false], pareil = (a, b) => Math.abs(a - b) < .004;
    const essai = S => { const n = S.F - S.f > .001 ? S.F - S.f : 0, a = n / S.m, l = S.d && S.d.v ? 1.4 : 2; return { F: S.F, f: S.f, m: S.m, n, a, fin: a ? Math.min(6, Math.sqrt(2 * l / a)) : 1.6 }; };
    /* "deux fois plus grande": k = the ratio, more than 1 */
    const fois = k => { const n = Math.round(k), d = Math.abs(k * 10 - Math.round(k * 10)) < .06 ? 1 : 2; return Math.abs(k - n) < .02 && n < 5 ? [['', 'une', 'deux', 'trois', 'quatre'][n], ['', 'one', 'two', 'three', 'four'][n]] : Math.abs(k - n) < .02 ? [String(n), String(n)] : [f(k, d), g(k, d)]; };
    const compare = (p, q) => {
      if (!p || !p.a || !q.a) return ['', '']; const dm = !pareil(p.m, q.m), dn = !pareil(p.n, q.n);
      if (pareil(p.a, q.a) && (dm || dn || !pareil(p.F, q.F))) return [' C’est la même accélération qu’à l’essai précédent, avec d’autres réglages.', ' This is the same acceleration as in the last run, with other settings.'];
      if (dm && !dn) { const k = q.m / p.m, [a, b] = fois(k > 1 ? k : 1 / k); return k > 1 ? [` La masse est ${a} fois plus grande, l’accélération ${a} fois plus petite.`, ` The mass is ${b} times larger, the acceleration ${b} times smaller.`] : [` La masse est ${a} fois plus petite, l’accélération ${a} fois plus grande.`, ` The mass is ${b} times smaller, the acceleration ${b} times larger.`]; }
      if (dn && !dm) { const k = q.n / p.n, [a, b] = fois(k > 1 ? k : 1 / k); return k > 1 ? [` La force résultante est ${a} fois plus grande, l’accélération aussi.`, ` The net force is ${b} times larger, and so is the acceleration.`] : [` La force résultante est ${a} fois plus petite, l’accélération aussi.`, ` The net force is ${b} times smaller, and so is the acceleration.`]; }
      return dm && dn ? [' Deux réglages ont changé à la fois : difficile de dire lequel a compté.', ' Two settings changed at once: it is hard to tell which one mattered.'] : ['', ''];
    };
    const dire = S => {
      const c = S.cours, L_ = S.essais; if (!c) return S.dit(fait.every(x => x) ? 'Les trois défis sont réussis.' : L_.length ? 'Relance le chariot avec le nouveau réglage.' : 'Choisis les réglages, puis lance le chariot.', fait.every(x => x) ? 'All three challenges are done.' : L_.length ? 'Launch the cart again with the new setting.' : 'Choose the settings, then launch the cart.');
      const n = [`F~rés~ = ${f(c.F, 2)} − ${f(c.f, 2)} = ${f(c.n, 2)} N`, `F~net~ = ${g(c.F, 2)} − ${g(c.f, 2)} = ${g(c.n, 2)} N`];
      if (!c.a) return S.dit(`Les ventilateurs poussent avec ${f(c.F, 2)} N, mais le frottement peut retenir le chariot jusqu’à ${f(c.f, 2)} N : il ne part pas.`, `The fans push with ${g(c.F, 2)} N, but friction can hold the cart back with up to ${g(c.f, 2)} N: it does not start.`);
      if (S.marche) return S.dit(n[0] + '.', n[1] + '.'); const [p, q] = compare(L_[L_.length - 2], c); S.dit(`${n[0]}, donc a = ${f(c.n, 2)} ÷ ${f(c.m, 2)} = ${f(c.a, 2)} m/s².` + p, `${n[1]}, so a = ${g(c.n, 2)} ÷ ${g(c.m, 2)} = ${g(c.a, 2)} m/s².` + q);
    };
    const finir = S => {
      const c = S.cours, meme = e => pareil(e.F, c.F) && pareil(e.f, c.f) && pareil(e.m, c.m); S.essais = S.essais.filter(e => !meme(e)); S.essais.push(c); if (S.essais.length > 4) S.essais.shift();
      fait[0] = fait[0] || S.essais.some(e => e !== c && c.a && pareil(e.a, c.a)); fait[1] = fait[1] || (pareil(c.a, .3) && pareil(c.m, 1.5)); fait[2] = fait[2] || !c.a; dire(S);
    };
    const remet = S => { S.cours = null; S.zero(); dire(S); };
    Dc.sim(root, {
      cadre: [18, 9.8], tel: [10.8, 17.2], nom: ['Un chariot à ventilateurs sur un rail, le graphique de sa vitesse pour chaque essai et un tableau des essais', 'A cart with fans on a track, the graph of its speed for each run and a table of the runs'],
      curseurs: { F: { nom: ['Poussée des ventilateurs', 'Push of the fans'], min: .05, max: .6, pas: .05, val: .3, u: 'N', d: 2 }, m: { nom: ['Masse du chariot', 'Mass of the cart'], min: .5, max: 2, pas: .25, val: .5, u: 'kg', d: 2 }, f: { nom: ['Frottement', 'Friction'], min: 0, max: .3, pas: .05, val: 0, u: 'N', d: 2 } },
      boutons: { lancer: [['Lancer', 'Launch'], S => { S.cours = { ...essai(S), c: COUL[S.n % 4], no: ++S.n }; S.zero(true); dire(S); }], effacer: [['Effacer les essais', 'Clear the runs'], S => { S.essais = []; S.n = 0; remet(S); }] },
      etat: { cours: null, essais: [], n: 0 }, change: remet, debut: dire, langue: dire,
      tic: S => { if (S.t < S.cours.fin) return; S.t = S.cours.fin; S.marche = false; finir(S); },
      dessin(d, S) {
        const v = d.v, C = Dc.C, c = S.cours, e = c || essai(S), q = c ? Math.min(S.t, c.fin) : 0, a = e.a, N = x => Dc.q(x, 2, 'N'), on = S.marche || !c ? (S.marche ? Math.ceil(e.F / .2 - .001) : 0) : 0, w = v ? 1.3 : 1.7, u = w / .30, x0 = v ? -3.6 : -6.6, x = x0 + .5 * a * q * q * u, Y = v ? -1.75 : -1.8;
        Dc.vue(0, v ? 6.05 : 2.4, v ? 10.6 : 17.6, 4.8, 1, () => {
          C2.paillasse(v ? -.1 : 0, 1); C2.voie(v ? -5.2 : -8.65, v ? 5.2 : 8.65, Y, 1, { pas: u / 10 }); for (let j = 0; a && j * .5 <= q + .001 && q > 0; j++) D.ball_([x0 + .5 * a * (j * .5) ** 2 * u, Y - .12], .08, C.v, 1);
          C2.tour(x, Y, w, { on: S.marche ? on : 0, t: S.t, vent: .5 + e.F, masses: Math.round((e.m - .5) / .25), txt: v ? '' : Dc.q(e.m, 2, 'kg'), size: .32 });
          /* the push and the friction on the cart, the net force above it */
          const k = v ? 2.3 : 2.7, s = v ? .42 : .46, fr = a ? e.f : Math.min(e.f, e.F), l1 = e.F * k, l2 = fr * k, X = x + .62 * w, R = x - .60 * w, y1 = Y + .24 * w; Dc.vec(X, y1, l1, 0, C.Fa, { w: .17 }); Dc.mot(N(e.F), X + .02, y1 + .46, s, 1, { c: C.Fa, w: 750, al: 'left' });
          if (fr) { Dc.vec(R, Y + .16 * w, -l2, 0, C.Ff, { w: .15 }); Dc.mot(N(fr), Math.max(R - .02, v ? -3.95 : -7.25), Y + .16 * w + .44, s, 1, { c: C.Ff, w: 750, al: 'right' }); }
          const y2 = Y + 1.30 * w, X2 = x - .28 * w; if (e.n) { Dc.vec(X2, y2, e.n * k, 0, C.F, { w: .21 }); Dc.mot(Dc.tr('F~rés~ = ', 'F~net~ = ') + N(e.n), X2 - .05, y2 + .48, s, 1, { c: C.F, w: 750, al: 'left' }); }
          Dc.ecran(Dc.nb(q, 1) + ' s', v ? 4.25 : 7.7, 1.85, 1, v ? .48 : .5, { w: v ? 1.7 : 1.8 }); Dc.mot('v = ' + Dc.q(a * q, 2, 'm/s'), v ? 3.2 : 6.6, 1.85, v ? .46 : .5, 1, { c: C.v, w: 750, al: 'right' });
        });
        /* the graph: each run keeps its colour and its number */
        const G = Dc.graphe(v ? { x: .35, y: 1.0, w: 8.8, h: 3.4, xmax: 6, ymax: 2.4, xs: [0, 1, 2, 3, 4, 5, 6], ys: [0, 1, 2], xt: 't (s)', yt: 'v (m/s)', size: .42 } : { x: -4.15, y: -2.5, w: 7.6, h: 3.2, xmax: 6, ymax: 2.4, xs: [0, 1, 2, 3, 4, 5, 6], ys: [0, .5, 1, 1.5, 2], xt: 't (s)', yt: 'v (m/s)', size: .42 }), T = S.essais.filter(t => t !== c); G.axes();
        const num = (t, X, y, s) => { D.ball_([X, y], s * .62, t.c, 1); D.big(String(t.no), X, y, s * .86, 1, { c: '#fff', w: 750, note: false }); };
        [...T, ...(c ? [c] : [])].forEach(t => { const vif = t === c, r = vif ? q : t.fin; G.trace(z => t.a * z, t.c, r, vif ? 1 : .75, { w: vif ? .15 : .10 }); if (!vif || !S.marche) { const [X, y] = G.P(t.fin, t.a * t.fin); num(t, Math.min(X + .24, G.X(6) + .1), y + (t.a ? .24 : .26), v ? .40 : .38); } else G.point(q, t.a * q, t.c, 1, .13); });
        /* the table of the runs, then the goals */
        const K = v ? [-4.9, -3.35, -1.15, 1.15, 3.85] : [.75, 2.25, 4.1, 5.95, 7.9], y0 = v ? -2.05 : -.52, dy = v ? .66 : .52, z = .42; [['', INK], [Dc.tr('poussée', 'push'), C.Fa], [Dc.tr('frottem.', 'friction'), C.Ff], [Dc.tr('masse', 'mass'), INK], ['a (m/s²)', '#c25000']].forEach((h, i) => i && D.big(h[0], K[i], y0, z, 1, { c: h[1], w: 750 }));
        D.ligne([[K[0] - .35, y0 - .32], [K[4] + (v ? 1.1 : .85), y0 - .32]], '#b9c2d6', .04, 1); const L_ = S.essais; if (!L_.length) D.big(Dc.tr('aucun essai pour l’instant', 'no run yet'), (K[0] + K[4]) / 2 + .3, y0 - dy * 1.6, z, 1, { c: GREY, w: 500 }); L_.forEach((t, i) => { const y = y0 - .12 - (i + 1) * dy; num(t, K[0], y, .40); [N(t.F), N(t.f), Dc.q(t.m, 2, 'kg'), Dc.nb(t.a, 2)].forEach((s, j) => D.big(s, K[j + 1], y, z, 1, { w: j === 3 ? 750 : 550, c: j === 3 ? '#c25000' : INK })); });
        [Dc.tr('deux réglages, la même droite', 'two settings, the same line'), Dc.tr(`${f(.3, 2)} m/s² avec 1,50 kg`, `${g(.3, 2)} m/s² with 1.50 kg`), Dc.tr('une poussée, mais rien ne bouge', 'a push, but nothing moves')].forEach((s, i) => DXbut(v ? -4.75 : .85, (v ? -5.85 : -3.42) - i * (v ? .92 : .58), fait[i], s, v ? .46 : .41, v ? .34 : .25));
      }
    });
    Dc.reponse(root, ['Poussée 0,55 N, frottement 0,10 N : un chariot passe de 0 à 0,90 m/s en 2,0 s. Sa masse :', 'Push 0.55 N, friction 0.10 N: a cart goes from 0 to 0.90 m/s in 2.0 s. Its mass:'], ['kg', 'kg'], () => 1, .03, () => ['F~rés~ = 0,55 − 0,10 = 0,45 N et a = 0,90 ÷ 2,0 = 0,45 m/s². m = 0,45 ÷ 0,45 = 1,0 kg. Vérifie avec le chariot.', 'F~net~ = 0.55 − 0.10 = 0.45 N and a = 0.90 ÷ 2.0 = 0.45 m/s². m = 0.45 ÷ 0.45 = 1.0 kg. Check it with the cart.'], ['Il faut deux nombres : la force résultante, puis l’accélération (la vitesse gagnée chaque seconde).', 'You need two numbers: the net force, then the acceleration (the speed gained each second).']);
  },

  /* measuring a mass in orbit: an arm with springs pushes the person with a known force over .9 m, a sensor follows the speed */
  station(root) {
    const f = DXfr, g = DXen, LONG = .9, LENT = .5, GENS = [{ n: 'Alex', m: 64, qui: 3, c: '#1f55e0' }, { n: 'Mei', m: 53, qui: 2, c: '#7a4fd6' }, { n: 'Sami', m: 82, qui: 5, c: '#12884f' }], sait = [false, false, false], runs = [null, null, null], forces = new Set(); let R = null;
    const course = S => { const a = S.F / GENS[S.p].m; return { F: S.F, a, fin: Math.sqrt(2 * LONG / a) }; }, vus = r => [Math.round(r.a * r.fin * 100) / 100, Math.round(r.fin * 100) / 100];
    const dire = S => {
      const p = GENS[S.p], r = course(S); if (S.marche) return S.dit(`Le bras pousse avec ${S.F} N tout au long du trajet, et la vitesse augmente.`, `The arm pushes with ${S.F} N all along the way, and the speed grows.`);
      if (!S.la) return S.dit(sait.every(x => x) ? 'Les trois masses sont trouvées. Change la force : le calcul redonne-t-il la même masse?' : 'Choisis une personne et une force, puis lance le bras.', sait.every(x => x) ? 'All three masses are found. Change the force: does the calculation give the same mass again?' : 'Choose a person and a force, then launch the arm.');
      const [v, t] = vus(r), m = [`Le capteur a vu la vitesse passer de 0 à ${f(v, 2)} m/s en ${f(t, 2)} s.`, `The sensor saw the speed go from 0 to ${g(v, 2)} m/s in ${g(t, 2)} s.`];
      S.dit(m[0] + (sait[S.p] ? ` a = ${f(r.a, 2)} m/s², et ${S.F} ÷ ${f(r.a, 2)} = ${p.m} kg${forces.size > 1 ? ' : la masse ne dépend pas de la force choisie' : ''}.` : ' Trouve l’accélération, puis la masse.'), m[1] + (sait[S.p] ? ` a = ${g(r.a, 2)} m/s², and ${S.F} ÷ ${g(r.a, 2)} = ${p.m} kg${forces.size > 1 ? ': the mass does not depend on the force you choose' : ''}.` : ' Find the acceleration, then the mass.'));
    };
    /* the inside of the station: panels, a rail, a round window on the Earth */
    const lieu = (w, h, sol) => {
      const l = -w / 2, r = w / 2; PN_fond(l, r, h); const n = Math.round(w / 2.9), e = w / n; for (let i = 0; i < n; i++) { const X = l + (i + .5) * e; D.plaque(X, .55, e - .16, h - 1.9, '#f7f9fc', 1, .22); D.plaque(X, .55, e - .34, h - 2.08, '#eceff6', 1, .16); for (const s of [-1, 1]) { D.ball_([X + s * (e / 2 - .34), h / 2 - .75], .07, '#aeb7c8', 1); D.ball_([X + s * (e / 2 - .34), sol + .62], .07, '#aeb7c8', 1); } }
      D.plaque(0, h / 2 - .16, w + 1, .32, '#cdd5e2', 1, 0); for (let i = 0; i < n; i++) D.plaque(l + (i + .5) * e, h / 2 - .20, e * .6, .14, '#fffbe6', 1, .07); D.plaque(0, sol - .55, w + 1, 1.3, '#c6cedc', 1, 0); D.plaque(0, sol + .06, w + 1, .12, '#dfe4ed', 1, 0); D.ligne([[l + .3, sol - .62], [r - .3, sol - .62]], '#3f78d8', .13, 1); for (let X = l + .8; X < r; X += 1.7) D.ligne([[X, sol - .62], [X, sol - .84]], '#3f78d8', .10, 1);
    }, PN_fond = (l, r, h) => D.plaque((l + r) / 2, 0, r - l + 1, h + 1, '#d9dfea', 1, 0);
    const hublot = (x, y, r) => { D.ball_([x, y], r + .20, '#aab3c5', 1); D.ball_([x, y], r + .10, '#e7ebf2', 1); D.coupe(() => { const c = D.g; c.beginPath(); c.arc(D.X(x), D.Y(y), r * D.u, 0, 7); }, () => { D.plaque(x, y, 2 * r + .2, 2 * r + .2, '#0b1030', 1, 0); for (let i = 0; i < 14; i++) D.ball_([x + (hasard(i + 5) * 2 - 1) * r, y + hasard(i + 31) * r], .025, '#ffffff', .8); Dc.astre('terre', x - .25 * r, y - 1.72 * r, 1.75 * r, 1, .3); }); };
    const S_ = Dc.sim(root, {
      cadre: [18, 8.6], tel: [10.8, 15], nom: ['Dans la Station spatiale, une personne est poussée par un bras à ressorts. À côté, le graphique de sa vitesse et la liste des trois personnes', 'In the Space Station, a person is pushed by an arm with springs. Beside it, the graph of the speed and the list of the three people'],
      choix: { p: { nom: ['Personne', 'Person'], options: GENS.map(q => [q.n, q.n]), val: 0 } }, curseurs: { F: { nom: ['Force du bras', 'Force of the arm'], min: 60, max: 150, pas: 10, val: 80, u: 'N' } },
      boutons: { lancer: [['Lancer', 'Launch'], S => { S.la = false; S.zero(true); dire(S); }], retour: [['Revenir au départ', 'Back to the start'], S => { S.la = false; S.zero(); dire(S); }] },
      etat: { la: false }, change: (S, k) => { S.la = false; if (k === 'p' && R) R.vide(); S.zero(); dire(S); }, debut: dire, langue: dire,
      tic: S => { const r = course(S); if (S.t * LENT < r.fin) return; S.t = r.fin / LENT; S.marche = false; S.la = true; runs[S.p] = r; forces.add(S.F); dire(S); },
      dessin(d, S) {
        const v = d.v, C = Dc.C, P = GENS[S.p], r = course(S), q = Math.min(S.t * LENT, r.fin), w = v ? 10.6 : 8.8, h = v ? 7.1 : 8.2, z = v ? 2.55 : 2.85, sol = v ? -2.75 : -3.15;
        Dc.vue(v ? 0 : -4.45, v ? 3.85 : 0, w, h, 1, () => {
          lieu(w, h, sol); hublot(w / 2 - (v ? 1.75 : 1.55), v ? 1.55 : 2.05, v ? 1.05 : 1.0); const x = (v ? -2.35 : -1.85) + .5 * r.a * q * q * z, hy = sol + 1.42 * z, xb = -w / 2 + .55;
          /* the rail, the fixed block with its two springs, the arm that slides */
          D.plaque(0, sol + .30, w - .5, .20, '#8a94aa', 1, .08); D.plaque(0, sol + .35, w - .5, .07, '#e3e8f1', 1, .03); D.plaque(xb, sol + .9 * z, 1.0, 1.5 * z, '#59627c', 1, .14); D.plaque(xb, sol + .9 * z, .78, 1.36 * z, '#6f7994', 1, .1); D.ball_([xb + .1, sol + 1.44 * z], .13, S.marche ? '#6cf0a0' : '#ffd27a', 1);
          for (const y of [hy - .10 * z, hy + .12 * z]) Dc.ressort([xb + .45, y], [x - .10 * z, y], 9, .30); D.plaque(x, sol + .42, .62 * z, .30, '#3c4156', 1, .1); D.plaque(x - .05 * z, (sol + .4 + hy + .25 * z) / 2, .11 * z, hy + .25 * z - sol - .4, '#59627c', 1, .07); D.plaque(x - .05 * z, hy + .02 * z, .16 * z, .52 * z, '#7d88a3', 1, .1);
          /* the person floats, the belly against the cushion, the legs around the support */
          Dc.perso(x + .245 * z, hy - .66 * z, z, { qui: P.qui, haut: P.c, sens: -1, ombre: 0, pose: { t: 2, te: 0, b1: [38, 92], b2: [30, 86], j1: [62, -48], j2: [54, -56], air: 1 } }); D.plaque(x + .055 * z, hy + .03 * z, .10 * z, .40 * z, '#e8a800', 1, .1);
          if (S.t > 0 && !S.la || S.la) { const l = S.F / (v ? 62 : 95), ya = hy - .05 * z; Dc.vec(x + .12 * z, ya, l, 0, C.F, { w: .24 }); Dc.mot(Dc.q(S.F, 0, 'N'), x + .12 * z + l + .16, ya, v ? .54 : .56, 1, { c: C.F, w: 750, al: 'left' }); }
          const X = v ? -w / 2 + 1.45 : -w / 2 + 1.35, y = h / 2 - .78; Dc.ecran(Dc.nb(q, 2) + ' s', X, y, 1, v ? .52 : .54, { w: 2.1 }); Dc.mot('v = ' + Dc.q(r.a * q, 2, 'm/s'), X - 1.1, y - (v ? .86 : .92), v ? .52 : .56, 1, { c: C.v, w: 750, al: 'left' }); Dc.lab(Dc.tr('au ralenti', 'slow motion'), w / 2 - 1.35, -h / 2 + .48, 1, Dc.P.blanc, .44);
        });
        const G = Dc.graphe(v ? { x: .35, y: -2.25, w: 8.6, h: 3.3, xmax: 2.3, ymax: 2.6, xs: [0, .5, 1, 1.5, 2], ys: [0, 1, 2], xt: 't (s)', yt: 'v (m/s)', size: .44 } : { x: 4.95, y: 1.55, w: 6.6, h: 4.2, xmax: 2.3, ymax: 2.6, xs: [0, .5, 1, 1.5, 2], ys: [0, 1, 2], xt: 't (s)', yt: 'v (m/s)', size: .44 }); G.axes();
        const noms = []; runs.forEach((e, i) => { if (!e || i === S.p) return; G.trace(t => e.a * t, GENS[i].c, e.fin, .55, { w: .09 }); noms.push([...G.P(e.fin, e.a * e.fin), `${GENS[i].n}, ${e.F} N`, GENS[i].c, 650]); });
        if (S.t > 0) { G.trace(t => r.a * t, P.c, q, 1, { w: .16 }); G.point(q, r.a * q, P.c, 1, .15); if (S.la) { G.viser(q, r.a * q, 1); noms.push([...G.P(q, r.a * q), `${P.n}, ${S.F} N`, P.c, 750]); } }
        noms.sort((a, b) => b[1] - a[1]); let bas = 99; for (const [X, y, s, c, w] of noms) { const Y = Math.min(y + .14, bas - .46); bas = Y; D.big(s, X + .24, Y, .40, 1, { al: 'left', c, w }); }
        GENS.forEach((p, i) => DXbut(v ? -4.6 + i * 3.45 : 2.2, v ? -6.15 : -1.85 - i * .85, sait[i], v ? `${p.n}|${sait[i] ? p.m + ' kg' : '…'}` : `${p.n} : ${sait[i] ? p.m + ' kg' : '…'}`.replace(' :', Dc.tr('\u00a0:', ':')), v ? .46 : .5));
      }
    });
    R = Dc.reponse(root, ['Sa masse :', 'Mass:'], ['kg', 'kg'], () => GENS[S_.p].m, .03, () => { const r = course(S_), [v, t] = vus(r); sait[S_.p] = true; dire(S_); S_.peindre(); return [`a = ${f(v, 2)} ÷ ${f(t, 2)} = ${f(r.a, 2)} m/s², puis m = ${S_.F} ÷ ${f(r.a, 2)} = ${GENS[S_.p].m} kg.`, `a = ${g(v, 2)} ÷ ${g(t, 2)} = ${g(r.a, 2)} m/s², then m = ${S_.F} ÷ ${g(r.a, 2)} = ${GENS[S_.p].m} kg.`]; }, ['Divise la vitesse atteinte par le temps : c’est l’accélération. Divise ensuite la force par cette accélération.', 'Divide the speed reached by the time: this is the acceleration. Then divide the force by this acceleration.']);
  }
};
