const ACTIVITES = {
  /* Galileo's two ramps: the slope of the second one and the friction are free. The highest points stay on the picture, the distances go on the graph */
  rampes(root) {
    const MU = [0, .04, .10], COUL = ['#1f55e0', '#c98a3c', '#8a3f1c'], FIN = 12, zone = el('div'), vus = new Map; let R;
    const Q = S => GApiste(1, 35, S.pente, MU[S.frott]), loin = q => q.bout - q.creux, haut = q => q.P(q.bout)[1], n1 = (x, k = 1) => x.toFixed(k), fr = x => x.replace('.', ',');
    const dire = S => { const q = Q(S), T = Math.min(q.duree, FIN); if (S.t <= 0) return S.dit('Choisis une pente et un frottement, puis lâche la bille.', 'Choose a slope and a friction, then let go of the ball.'); if (S.t < T) return q.sans && S.t > 4 ? S.dit('Rien ne la ralentit. Elle garde sa vitesse.', 'Nothing slows it down. It keeps its velocity.') : S.dit('Regarde jusqu’où elle va et jusqu’à quelle hauteur elle monte.', 'Watch how far it goes and how high it climbs.');
      if (q.sans) return S.dit('Après 40 m, elle roule toujours à 3,7 m/s. Elle ne s’arrêterait jamais : c’est l’idée de Galilée.', 'After 40 m, it is still rolling at 3.7 m/s. It would never stop: this is Galileo’s idea.'); const d = n1(loin(q)), h = n1(haut(q), 2), k = [0, 5, 10, 15, 20, 25, 30].filter(p => vus.has('0-' + p)).length;
      if (S.frott) return S.pente ? S.dit(`Avec ce frottement, elle roule ${fr(d)} m et ne remonte qu’à ${fr(h)} m. Il manque ${Math.round(100 - 100 * haut(q))} cm.`, `With this friction, it rolls ${d} m and climbs back to only ${h} m. ${Math.round(100 - 100 * haut(q))} cm are missing.`) : S.dit(`Sur le plat, le frottement finit par l’arrêter, après ${fr(d)} m.`, `On the flat, friction ends up stopping it, after ${d} m.`);
      S.dit(`Pente de ${S.pente}° : elle roule ${fr(d)} m et remonte à ${fr(h)} m. ${k > 2 ? 'Toujours la même hauteur, mais une distance bien différente.' : 'Essaie une autre pente.'}`, `Slope of ${S.pente}°: it rolls ${d} m and climbs back to ${h} m. ${k > 2 ? 'Always the same height, but a very different distance.' : 'Try another slope.'}`); };
    const S = Dc.sim(root, {
      cadre: [18, 10.4], tel: [10.8, 12.6], nom: ['Une bille descend une rampe et en remonte une autre', 'A ball rolls down one ramp and up another'],
      curseurs: { pente: { nom: ['Pente de la deuxième rampe', 'Slope of the second ramp'], min: 0, max: 30, pas: 5, val: 25, u: '°' } },
      choix: { frott: { nom: ['Frottement', 'Friction'], options: [['aucun', 'none'], ['faible', 'weak'], ['fort', 'strong']], val: 0 } },
      boutons: { lacher: [['Lâcher la bille', 'Let go of the ball'], S => { S.zero(true); dire(S); }], effacer: [['Effacer les essais', 'Clear the trials'], S => { vus.clear(); S.zero(); dire(S); }] },
      change: S => { S.zero(); dire(S); }, langue: dire,
      tic: S => { const q = Q(S), T = Math.min(q.duree, FIN); if (S.t >= T) { S.t = T; S.marche = false; vus.set(S.frott + '-' + S.pente, { p: S.pente, f: S.frott, d: q.sans ? Infinity : loin(q), P: q.sans ? null : q.P(q.bout) }); } dire(S); },
      dessin(d, S) {
        const v = d.v, q = Q(S), T = Math.min(q.duree, FIN), t = Math.min(S.t, T), [s, vit] = q.S(t), fini = t >= T && t > 0, W = v ? 10.8 : 18, Hh = v ? 5.3 : 5.5, z = v ? 1.95 : 2.2, r = v ? .24 : .27;
        Dc.vue(0, v ? 3.6 : 2.4, W, Hh, 1, (w, h) => {
          const sol = -h / 2 + .75, y0 = sol + .30 * z + r, H = y0 + z, X0 = -w / 2 + (v ? 1.72 * z : 2.62 * z), xb = q.P(s)[0], cam = Math.max(0, xb - (v ? 2.2 : 4.0)), x0 = X0 - cam * z, g = (a, n) => mod(a, n);
          Dc.ciel('jour'); Dc.collines(sol, 1.5, 1, { dx: cam * 2.2, c: '#c3d8a2', c2: '#a9c587' }); for (let i = -1; i < w / 3.4 + 2; i++) { const k = i + Math.floor(cam * z * .45 / 3.4); GAcypres(-w / 2 + k * 3.4 - cam * z * .45 + 1.6 * hasard(k + 50), sol, 1.7 + .9 * hasard(k + 8)); } Dc.sol(sol, 'herbe', 1, { dx: cam * z });
          if (x0 > -w / 2 - 1) GAgens('galilee', x0 - 1.57 * z - (v ? .62 : .66), sol, z, { pose: { t: 5, te: 4, b1: [L(72, 22, seg(t, 0, .4)), L(92, 48, seg(t, 0, .4))], b2: [-4, 6] } });
          const vu = (w / 2 - x0) / z, dl = q.sans || S.pente < 1 ? vu + 1 : Math.min(vu + 2, loin(q) + .35), Bo = GArampes(q, x0, y0, z, r, sol, { fin: Math.max(.6, dl), pieds: [] }); D.ligne([[-w / 2, H], [w / 2, H]], '#b8322a', .05, .85, { tirets: 1 }); if (cam < .3) Dc.mot(Dc.q(1, 0, 'm'), x0 - (v ? .30 : .34), H + .38, .46, 1, { c: '#b8322a', w: 750 });
          /* posts and metres on the second ramp */
          const de = Math.max(1, Math.ceil((-w / 2 - x0) / z / Math.cos(q.f(1e5)))), pas = S.pente > 12 || (v && S.pente > 6) ? 1 : 2; for (let k = de; k < Math.min(dl - .05, vu + 1); k++) { const e = q.creux + k, [X, Y] = Bo(e, .075 * z), [a, b] = Bo(e, .02), [a2, b2] = Bo(e, .15); if (k % 2 === 1 && Y - sol > .15) { D.ligne([[X, Y], [X, sol]], '#8a5a34', .14, 1); D.plaque(X, sol + .04, .42, .10, '#7a4c2a', 1, .03); } D.ligne([[a, b], [a2, b2]], '#5a3416', .055, 1); if (k % pas === 0 && a > -w / 2 + .5 && a < w / 2 - .5) Dc.mot(Dc.nb(k), a, sol - .38, .42, 1, { w: 700 }); } Dc.mot('m', w / 2 - .32, sol - .38, .42, 1, { w: 700 });
          /* the highest points of the earlier trials */
          for (const o of vus.values()) if (o.P) { const X = x0 + o.P[0] * z, Y = y0 + o.P[1] * z; if (Math.abs(X) > w / 2) continue; const moi = o.p === S.pente && o.f === S.frott; D.ball_([X, Y], r * .8, COUL[o.f], moi ? 0 : .5); if (!moi && !o.f) Dc.mot(o.p + '°', X, Y + .50, .40, 1, { c: COUL[o.f], w: 700 }); }
          const [X, Y] = GAbille(q, x0, y0, z, s, r); if (vit > .25 && !fini) { const f = q.f(s); Dc.vec(X + Math.cos(f) * r, Y + Math.sin(f) * r, vit * .42 * Math.cos(f), vit * .42 * Math.sin(f), Dc.C.v, { w: .15 }); }
          if (fini && !q.sans) { D.ligne([[X, Y], [X, Y + 1.0]], INK, .05); D.ligne([[X, Y + 1.0], [X + .62, Y + .84], [X, Y + .66]], COUL[S.frott], .03, 1, { ferme: 1, plein: COUL[S.frott] }); }
        });
        /* what is measured */
        const cx = v ? 0 : 6.0, mesure = (x, y, n, val, c) => { D.big(Dc.tr(...n), x, y + .48, .44, 1, { w: 600 }); Dc.ecran(val, x, y - .32, 1, v ? .56 : .62, { w: v ? 3.6 : 3.8, c: c || '#8df0b4' }); }, dist = Math.max(0, s - q.creux), ht = q.P(s)[1], val1 = Dc.nb(dist, 1) + ' m', val2 = Dc.nb(Math.max(0, ht), 2) + ' m';
        mesure(v ? -2.6 : cx, v ? .05 : -1.35, ['distance sur la rampe 2', 'distance on ramp 2'], val1, fini ? '#ffe08a' : 0); mesure(v ? 2.6 : cx, v ? .05 : -3.55, ['hauteur de la bille', 'height of the ball'], val2, fini ? '#ffe08a' : 0);
        /* the distance against the slope */
        const G = Dc.graphe({ x: v ? .1 : -3.0, y: v ? -3.55 : -2.72, w: v ? 7.9 : 10.4, h: v ? 3.75 : 3.5, xmin: 0, xmax: 31, ymax: 26, xs: [0, 10, 20, 30], ys: [0, 5, 10, 15, 20, 25], xt: Dc.tr('pente (°)', 'slope (°)'), yt: Dc.tr('distance (m)', 'distance (m)'), size: .42 }); G.axes();
        for (let f = 0; f < 3; f++) { const L_ = [...vus.values()].filter(o => o.f === f && o.d < 1e6).sort((a, b) => a.p - b.p); if (L_.length > 1) D.ligne(L_.map(o => G.P(o.p, o.d)), COUL[f], .05, .8, { tirets: 1 }); for (const o of L_) D.ball_(G.P(o.p, o.d), .15, COUL[f], 1); }
        if (vus.has('0-0')) { const [X, Y] = G.P(0, 21); D.arrow(X + .16, Y, X + .16, Y + .62, 1, COUL[0], .13); Dc.mot(Dc.tr('sans fin', 'no end'), X + .5, Y + .32, .44, 1, { al: 'left', c: COUL[0], w: 700 }); }
      }
    });
    root.append(zone); R = Dc.reponse(zone, ['Sans frottement, sur une pente de 2°, la bille roulerait :', 'Without friction, on a slope of 2°, the ball would roll:'], ['m', 'm'], () => 1 / Math.sin(2 * Math.PI / 180), .03, () => ['La hauteur ne change pas : sin 2° = 1,00 m ÷ distance, donc distance = 1,00 ÷ sin 2° = 29 m.', 'The height does not change: sin 2° = 1.00 m ÷ distance, so distance = 1.00 ÷ sin 2° = 29 m.'], ['La rampe est l’hypoténuse d’un triangle et la hauteur de 1,00 m est le côté opposé à la pente.', 'The ramp is the hypotenuse of a triangle, and the height of 1.00 m is the side opposite the slope.']); dire(S);
  },

  /* four bells on a gentle ramp: a = 0.40 m/s², so the bells must stand at 20, 80, 180 and 320 cm for one ring every second */
  clochettes(root) {
    const zone = el('div'), A = .4, FIN = 3.5, quand = x => Math.sqrt(2 * x / 100 / A), lieux = S => [20, S.b2, S.b3, S.b4], fin = Math.sqrt(2 * FIN / A); let R, son = null;
    const ding = S => { if (!S.son) return; try { son = son || new (window.AudioContext || window.webkitAudioContext)(); const o = son.createOscillator(), g = son.createGain(), q = son.currentTime; o.frequency.value = 1320; g.gain.setValueAtTime(.22, q); g.gain.exponentialRampToValueAtTime(.001, q + .7); o.connect(g); g.connect(son.destination); o.start(q); o.stop(q + .75); } catch (e) { } };
    const ecarts = S => { const T = lieux(S).map(quand); return T.map((x, i) => x - (i ? T[i - 1] : 0)); }, f2 = x => x.toFixed(2).replace('.', ',');
    const dire = S => { if (S.t <= 0) return S.dit('Lâche la bille et regarde les coups sur la ligne du temps.', 'Let go of the ball and watch the rings on the time line.'); if (S.t < fin) return S.dit('Les coups sont-ils réguliers?', 'Are the rings regular?'); const E = ecarts(S), i = E.findIndex(x => Math.abs(x - 1) > .025); if (i < 0) return S.dit('Oui! Un coup par seconde. Les clochettes sont à 20, 80, 180 et 320 cm, soit 1, 4, 9 et 16 fois 20 cm.', 'Yes! One ring per second. The bells are at 20, 80, 180 and 320 cm, which is 1, 4, 9 and 16 times 20 cm.'); const court = E[i] < 1; S.dit(`Entre les clochettes ${i} et ${i + 1}, il passe ${f2(E[i])} s : c’est trop ${court ? 'court' : 'long'}. ${court ? 'Éloigne' : 'Rapproche'} la clochette ${i + 1}.`, `Between bells ${i} and ${i + 1}, ${E[i].toFixed(2)} s go by: it is too ${court ? 'short' : 'long'}. Move bell ${i + 1} ${court ? 'farther away' : 'closer'}.`); };
    const S = Dc.sim(root, {
      cadre: [18, 9.4], tel: [10.8, 11.6], nom: ['Une bille descend une rampe et fait sonner quatre clochettes', 'A ball rolls down a ramp and rings four bells'],
      curseurs: { b2: { nom: ['Clochette 2', 'Bell 2'], min: 30, max: 200, pas: 5, val: 40, u: 'cm' }, b3: { nom: ['Clochette 3', 'Bell 3'], min: 40, max: 270, pas: 5, val: 60, u: 'cm' }, b4: { nom: ['Clochette 4', 'Bell 4'], min: 50, max: 340, pas: 5, val: 80, u: 'cm' } },
      choix: { son: { nom: ['Son', 'Sound'], options: [['éteint', 'off'], ['allumé', 'on']], val: 0 } },
      boutons: { lacher: [['Lâcher la bille', 'Let go of the ball'], S => { S.k = 0; R.vide(); R.montre(false); S.zero(true); dire(S); }], remettre: [['Remettre en haut', 'Put back at the top'], S => { S.zero(); dire(S); }] },
      change: S => { if (S.b3 < S.b2 + 10) S.regler_b3(S.b2 + 10); if (S.b4 < S.b3 + 10) S.regler_b4(S.b3 + 10); S.zero(); dire(S); }, langue: dire,
      tic: S => { const T = lieux(S).map(quand); while (S.k < 4 && S.t >= T[S.k]) { S.k++; ding(S); } if (S.t >= fin) { S.t = fin; S.marche = false; if (ecarts(S).every(x => Math.abs(x - 1) <= .025)) R.montre(true); } dire(S); },
      dessin(d, S) {
        const v = d.v, W = v ? 10.8 : 18, Hh = v ? 5.4 : 5.6, t = Math.min(S.t, fin), X_ = lieux(S), TT = X_.map(quand), COUL = ['#c9187a', '#1f55e0', '#0f8a50', '#c25000'];
        Dc.vue(0, v ? 3.0 : 1.85, W, Hh, 1, (w, h) => {
          const sol = -h / 2 + .7, z = v ? 2.78 : 4.75, r = v ? .2 : .27, al = Math.asin(A / 7), x0 = -w / 2 + (v ? .55 : .85), y0 = sol + .50 * z * (v ? 1.35 : .82); GAchambre(sol, 1, []); const P = GApente(x0, y0, z, al, FIN + .06, r, sol);
          for (let k = 1; k <= 35; k++) { const a = P(k / 10, -r - .02), b = P(k / 10, -r - (k % 10 ? .16 : .30)); D.ligne([a, b], '#5a3416', k % 10 ? .035 : .06, 1); }
          X_.forEach((c, i) => { const u = t - TT[i], son_ = u > 0 && t > 0 ? Math.exp(-2.2 * u) : 0, p = P(c / 100), hb = (v ? 1.15 : 1.45), [xb, yb] = [p[0], p[1] + hb], a = .55 * son_ * Math.sin(16 * u), e = v ? .30 : .36; D.ligne([[xb, p[1] - r - .1], [xb, yb + .22]], '#7a5a30', .06, .9); D.ligne([[xb - .16, yb + .22], [xb + .16, yb + .22]], '#7a5a30', .08, 1);
            D.tourne(xb, yb + .2, a, () => { Dc.plume(xb, yb - e * 1.15, e, {}, (g, p) => { p('M-.72 .10 C-.50 .30 -.52 .70 -.40 .95 C-.30 1.18 .30 1.18 .40 .95 C.52 .70 .50 .30 .72 .10 Z', ['#ffe08a', '#d99a1c', 1.2, .1]); p('M-.80 .06 H.80', null, '#a8700f', .14); }); D.ball_([xb, yb - e * 1.22], e * .20, '#7a4a10', 1); });
            for (const k of [.55, .85]) if (son_ > .15) for (const s of [-1, 1]) { const g = D.g; g.save(); g.globalAlpha *= son_; g.strokeStyle = COUL[i]; g.lineWidth = .06 * D.u; g.beginPath(); g.arc(D.X(xb), D.Y(yb - .15), k * (v ? .85 : 1) * D.u, s > 0 ? -.6 : Math.PI - .6, s > 0 ? .6 : Math.PI + .6); g.stroke(); g.restore(); }
            const m = P(c / 100, -r - (v ? .62 : .72)), prox = i && X_[i] - X_[i - 1] < (v ? 24 : 16); Dc.mot(Dc.nb(c), m[0], m[1] - (prox && i % 2 ? (v ? .42 : .46) : 0), v ? .42 : .48, 1, { c: COUL[i], w: 750 }); D.big(String(i + 1), xb, yb + (v ? .56 : .62), v ? .42 : .50, 1, { c: COUL[i], w: 750 }); });
          const cm = v ? P(FIN - .12, -r - 1.04) : [x0 + .05, P(0, -r - .72)[1]]; Dc.mot('cm', ...cm, v ? .42 : .48, 1, { w: 700 }); const s = .5 * A * t * t; GAboule(...P(s), r, -s * z / r);
        });
        /* the rings on the line of time: every bar is the time between two rings */
        const w = v ? 9.4 : 15.8, x = -w / 2 + (v ? .1 : 0), y = v ? -2.55 : -3.05, u = w / 4.4, h = v ? .62 : .66; D.big(Dc.tr('temps entre les coups', 'time between the rings'), v ? 0 : -w / 2, y + (v ? 2.05 : 1.42), .48, 1, { al: v ? 'center' : 'left', w: 700 });
        for (let k = 0; k <= 4; k++) { D.ligne([[x + k * u, y - h / 2 - .2], [x + k * u, y + h / 2 + .2]], '#b9c1d6', .05, 1); D.big(k + ' s', x + k * u, y - (v ? 1.52 : 1.32), .42, 1, { c: '#5a6078', w: 600 }); } D.ligne([[x, y - h / 2], [x + 4.4 * u, y - h / 2]], '#8b93ad', .06, 1);
        TT.forEach((T, i) => { const a = i ? TT[i - 1] : 0, b = Math.min(T, t); if (b - a < .03) return; D.plaque(x + (a + b) / 2 * u, y, Math.max(.02, (b - a) * u - .06), h, COUL[i], .85, .06); if (t >= T) { const E = T - a; D.big(Dc.nb(E, 2) + ' s', x + (a + T) / 2 * u, y + (i % 2 ? -1 : 1) * (h / 2 + .42), v ? .40 : .48, 1, { c: COUL[i], w: 750 }); D.ball_([x + T * u, y], .16, INK, 1); D.ball_([x + T * u, y], .10, '#ffd35c', 1); } });
        if (t > 0) D.ligne([[x + t * u, y - h / 2 - .18], [x + t * u, y + h / 2 + .18]], INK, .07, 1);
      }
    });
    root.append(zone); R = Dc.reponse(zone, ['Pour un cinquième coup régulier, il faudrait une clochette à :', 'For a fifth regular ring, a bell would have to stand at:'], ['cm', 'cm'], () => 500, .02, () => ['En 5 fois plus de temps, la bille fait 5 × 5 = 25 fois plus de distance : 25 × 20 = 500 cm.', 'In 5 times the time, the ball goes 5 × 5 = 25 times as far: 25 × 20 = 500 cm.'], ['Regarde la suite : 1, 4, 9, 16… Quel nombre vient ensuite?', 'Look at the pattern: 1, 4, 9, 16… Which number comes next?']); R.montre(false); dire(S);
  }
};
