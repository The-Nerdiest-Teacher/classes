/* numbers in the sentences under the pictures */
const RIVfr = (v, d = 0) => v.toFixed(d).replace('.', ',').replace('-', '−'), RIVen = (v, d = 0) => v.toFixed(d).replace('-', '−');
/* the river of both activities, 120 m wide, in a window of w x h units. x = the two docks, z = units for one metre */
const RIVlieu = (v, x) => ({ v, x, w: v ? 10.6 : 13.2, h: v ? 8 : 8.4, z: v ? .048 : .05, s: v ? -2.9 : -3.1, n: v ? 2.86 : 2.9 });
/* a goal with its mark, and a line of text with a small arrow of the same colour */
const RIVbut = (x, y, ok, s, size) => { const r = size * .78; D.ball_([x, y], r, ok ? '#12884f' : '#ffffff', 1); if (ok) D.ligne([[x - r * .45, y], [x - r * .1, y - r * .38], [x + r * .5, y + r * .4]], '#ffffff', .1, 1); else Dc.angle(x, y, r, 0, 360, '', 1, { c: '#b9c2d6', w: .07 }); D.big(s, x + r + .24, y, size, 1, { al: 'left', w: 650, c: ok ? '#0f7a45' : INK }); };

const ACTIVITES = {
  /* the bow and the current are chosen, then the boat crosses. Three goals with a current of 3,0 m/s; the sum of the two arrows is shown only when the boat has left */
  traversee(root) {
    const DEG = Math.PI / 180, VB = 4, K = 5, BUT = S => { const p = calcul(S); return [S.a === 0, Math.abs(p.d) <= 6, Math.abs(p.d - 60) <= 6]; }, fait = [false, false, false], f = RIVfr, g = RIVen;
    /* d = where it lands, in metres downstream; fin = when it touches the shore or leaves the map */
    const calcul = S => { const a = S.a * DEG, vx = VB * Math.sin(a) + S.c, vy = VB * Math.cos(a), T = 120 / vy, d = vx * T, v = S.tel_ ? 158 : 192, m = S.tel_ ? -46 : -54, fin = d > v ? v / vx : d < m ? m / vx : T; return { a, vx, vy, T, d, fin, sort: d > v || d < m, v: Math.hypot(vx, vy) }; };
    const dire = S => {
      const p = calcul(S), d = Math.round(p.d), n = fait.filter(q => q).length, loin = Math.abs(d), trois = Math.abs(S.c - 3) < .01; if (S.marche) return S.dit('Le bateau avance dans l’eau, et l’eau l’emporte vers l’aval.', 'The boat moves through the water, and the water carries it downstream.');
      if (!S.la) return S.dit(n === 3 ? 'Les trois défis sont réussis. Essaie un courant de 4,5 m/s : peux-tu encore atteindre le quai A?' : 'Choisis la direction de la pointe et le courant, puis pars.', n === 3 ? 'All three challenges are done. Try a current of 4.5 m/s: can you still reach dock A?' : 'Choose the heading and the current, then go.');
      if (p.sort) return S.dit(p.d > 0 ? 'Le bateau sort de la carte : il reste trop longtemps dans le courant. Pointe plus vers l’autre rive.' : 'Le bateau sort de la carte vers l’amont. Pointe plus vers l’autre rive.', p.d > 0 ? 'The boat leaves the map: it stays in the current too long. Point more toward the other shore.' : 'The boat leaves the map upstream. Point more toward the other shore.');
      const u = `Arrivée après ${f(p.T, 1)} s, ` + (loin < 2 ? 'juste en face, au quai A. ' : `${loin} m en ${d > 0 ? 'aval' : 'amont'} du quai A. `), w = `The boat lands after ${g(p.T, 1)} s, ` + (loin < 2 ? 'straight across, at dock A. ' : `${loin} m ${d > 0 ? 'downstream' : 'upstream'} of dock A. `);
      if (S.a === 0) return S.dit(u + 'C’est la traversée la plus rapide : toute la vitesse du bateau sert à traverser.', w + 'This is the fastest crossing: all the velocity of the boat goes into crossing.');
      if (Math.abs(p.d) <= 6) return S.dit(u + (S.c ? `Seuls ${f(p.vy, 1)} m/s servent à traverser : le reste annule le courant.` : ''), w + (S.c ? `Only ${g(p.vy, 1)} m/s goes into crossing: the rest cancels the current.` : ''));
      if (trois && Math.abs(p.d - 60) <= 6) return S.dit(u + 'Le quai B est atteint.', w + 'Dock B is reached.');
      if (S.c > 4 && S.a < 0) return S.dit(u + 'Le courant est plus rapide que le bateau : aucune direction ne mène au quai A.', w + 'The current is faster than the boat: no heading leads to dock A.');
      S.dit(u + (S.a > 0 ? 'Pointer vers l’aval allonge la traversée et la dérive.' : p.d > 6 ? 'Pour arriver plus près du quai A, pointe plus vers l’amont.' : 'Cette fois, la pointe est trop tournée vers l’amont.'), w + (S.a > 0 ? 'Pointing downstream makes the crossing and the drift longer.' : p.d > 6 ? 'To land closer to dock A, point more upstream.' : 'This time, the bow is turned too far upstream.'));
    };
    const S = Dc.sim(root, {
      cadre: [18, 8.6], tel: [10.8, 12.6], nom: ['Une rivière vue de haut : un bateau la traverse, emporté par le courant. Un chronomètre et trois défis sont à côté', 'A river seen from above: a boat crosses it, carried by the current. A stopwatch and three challenges are beside it'],
      curseurs: { a: { nom: ['Direction de la pointe', 'Heading of the bow'], min: -80, max: 80, pas: 1, val: 0, texte: v => v ? [`${Math.abs(v)}° vers l’${v < 0 ? 'amont' : 'aval'}`, `${Math.abs(v)}° ${v < 0 ? 'upstream' : 'downstream'}`] : ['tout droit', 'straight across'] }, c: { nom: ['Courant', 'Current'], min: 0, max: 5, pas: .5, val: 3, u: 'm/s', d: 1 } },
      boutons: { partir: [['Partir', 'Go'], S => { S.la = false; S.zero(true); dire(S); }], quai: [['Revenir au quai', 'Back to the dock'], S => { S.la = false; S.zero(); dire(S); }] },
      change: S => { S.la = false; S.zero(); dire(S); }, debut: dire, langue: dire,
      tic: S => { const p = calcul(S); if (S.t * K < p.fin) return; S.t = p.fin / K; S.marche = false; S.la = true; if (!p.sort && Math.abs(S.c - 3) < .01) BUT(S).forEach((q, i) => { fait[i] = fait[i] || q; }); dire(S); },
      dessin(d, S) {
        const v = d.v; S.tel_ = v; const R = RIVlieu(v, v ? -2.6 : -3.5), p = calcul(S), tau = Math.min(S.t * K, p.fin), k = tau / p.T, rot = Math.PI / 2 - p.a, F = v ? .40 : .43, px = v ? 0 : -2.3, py = v ? 2.2 : 0;
        Dc.vue(px, py, R.w, R.h, 1, (w, h) => {
          const B = R.x + 60 * R.z; RIV.carte(R.s, R.n, R.z, S.c * tau, 1, { gros: .95, vagues: 40, l: -w / 2, r: w / 2, vide: (x, y, r) => y > 0 ? x > R.x - 1.1 - r && x < B + 1.1 + r && y < R.n + 1.5 : Math.abs(x - R.x) < 1.1 + r && y > R.s - 1.2, fixe: () => { RIV.quai(R.x - .62, R.x + .62, R.n, 1); RIV.quai(B - .62, B + .62, R.n, 1); RIV.quai(R.x - .8, R.x + .8, R.s, -1); } });
          for (const [x, s] of [[R.x, 'A'], [B, 'B']]) Dc.lab(s, x, R.n + (v ? .80 : .86), 1, Dc.P.blanc, .52, { w: 750 }); const X = -w / 2 + (v ? .72 : .95);
          D.ligne([[X, R.s], [X, R.n]], '#ffffff', .18, .6); Dc.cote(X, R.s, X, R.n, '', 1, { c: INK, w: .07, bouts: 1 }); Dc.lab('120 m', X + (v ? .12 : 0), (R.s + R.n) / 2, 1, Dc.P.blanc, v ? .42 : .48, { w: 750 });
          const a = [R.x, R.s], q = [R.x + p.vx * tau * R.z, R.s + p.vy * tau * R.z]; if (tau > 0) { D.ligne([a, q], '#ffffff', .07, .95); for (let i = 0; i <= tau + .01; i += 5) D.ball_([R.x + p.vx * i * R.z, R.s + p.vy * i * R.z], .10, '#ffffff', 1); }
          const m = S.la ? a : RIV.milieu(q, k, rot, .18), t1 = [m[0] + VB * F * Math.sin(p.a), m[1] + VB * F * Math.cos(p.a)];
          Dc.vec(m[0], m[1], t1[0] - m[0], t1[1] - m[1], RIV.b, { w: .16 }); if (S.c) Dc.vec(t1[0], t1[1], S.c * F, 0, RIV.c, { w: .16 }); if (tau > 0 && p.v > .05) Dc.vec(m[0], m[1], p.vx * F, p.vy * F, RIV.t, { w: .2 }); RIV.bateau(q, k, rot, .18, { sillage: Math.min(1.8, VB * tau * R.z) * (S.la ? .3 : 1) });
          if (S.la && !p.sort && Math.abs(p.d) >= 2) { const xa = R.x + p.d * R.z, y = R.n - .42, s = Dc.nb(Math.abs(p.d)) + ' m'; D.ligne([[R.x, y], [xa, y]], '#ffffff', .2, .8); Dc.cote(R.x, y, xa, y, '', 1, { c: '#0b6b3a', w: .09, bouts: 1 }); Dc.lab(s, cl((R.x + xa) / 2, -w / 2 + 1.4, w / 2 - 1.2), y - .55, 1, Dc.P.vert, .5, { fg: '#0b6b3a', w: 750 }); }
        });
        /* the stopwatch, the three velocities, the three goals */
        const x0 = v ? 1.0 : 5.0, s = v ? .44 : .46, dec = S.la ? 1 : 0, ms = x => Dc.q(x, 1, 'm/s'), col = [RIV.b, RIV.c, RIV.t], T = ['v~b~ = ' + ms(VB), 'v~c~ = ' + ms(S.c), 'v~t~ = ' + (tau > 0 ? ms(p.v) : '…')]; Dc.chrono(v ? -4.35 : 6.7, v ? -3.05 : 2.85, v ? .72 : .92, tau, 1, { dec, size: v ? .42 : .48 });
        T.forEach((q, i) => D.big(q, v ? -2.95 : x0, v ? -2.65 - i * .82 : .55 - i * .72, v ? .48 : .5, 1, { al: 'left', w: 750, c: col[i] })); D.big(Dc.tr('Défis à 3,0 m/s', 'Challenges, 3.0 m/s'), v ? x0 - .3 : x0 - .1, v ? -2.5 : -1.75, s, 1, { al: 'left', w: 750 });
        [Dc.tr('la plus rapide', 'the fastest'), Dc.tr('quai A', 'dock A'), Dc.tr('quai B', 'dock B')].forEach((q, i) => RIVbut(x0 + (v ? .05 : .25), v ? -3.35 - i * .92 : -2.45 - i * .74, fait[i], q, s * (v ? 1 : .92)));
      }
    });
    Dc.reponse(root, ['Avec un courant de 2,0 m/s, quel angle vers l’amont mène au quai A?', 'With a current of 2.0 m/s, what angle upstream leads to dock A?'], ['°', '°'], () => 30, .03, () => ['sin θ = 2,0 ÷ 4,0 = 0,50, donc θ = 30°. Vérifie avec le bateau.', 'sin θ = 2.0 ÷ 4.0 = 0.50, so θ = 30°. Check it with the boat.'], ['La vitesse du bateau dans l’eau, 4,0 m/s, est le grand côté du triangle. Le courant est le côté opposé à l’angle.', 'The velocity of the boat through the water, 4.0 m/s, is the longest side of the triangle. The current is the side opposite the angle.']);
  },

  /* the same crossing seen from the shore, from the log and from the boat: the one who watches does not move in the picture. At any moment, the point of view can change */
  regard(root) {
    const VB = 4, K = 5, FIN = 30, vus = new Set([0]), f = RIVfr, g = RIVen, tot = S => Math.hypot(VB, S.c);
    const dire = S => {
      const v = tot(S), c = S.c; if (S.t <= 0) return S.dit('Lance la traversée, puis change de point de vue, même pendant le trajet.', 'Start the crossing, then change your point of view, even during the trip.');
      const t = vus.size < 3 ? ['', ''] : c ? [' C’est vue du bateau que la rive va le plus vite.', ' The shore moves fastest when seen from the boat.'] : ['', ''];
      if (S.vue === 0) return S.dit(c ? `La rive est immobile. Le bateau avance en diagonale à ${f(v, 1)} m/s, et sa pointe reste droite.` : 'Sans courant, le tronc reste sur place et le bateau va tout droit.', c ? `The shore does not move. The boat goes diagonally at ${g(v, 1)} m/s, and its bow stays straight.` : 'With no current, the log stays in place and the boat goes straight.');
      if (S.vue === 1) return S.dit((c ? `Vu du tronc, le bateau vient tout droit, et la rive recule à ${f(c, 1)} m/s.` : 'Sans courant, le tronc et la rive ne bougent pas l’un par rapport à l’autre.') + t[0], (c ? `Seen from the log, the boat comes straight on, and the shore moves back at ${g(c, 1)} m/s.` : 'With no current, the log and the shore do not move relative to each other.') + t[1]);
      S.dit((c ? `Vu du bateau, le tronc approche tout droit à 4,0 m/s, et la rive glisse en diagonale à ${f(v, 1)} m/s.` : 'Sans courant, le tronc et la rive approchent ensemble, à 4,0 m/s.') + t[0], (c ? `Seen from the boat, the log comes straight on at 4.0 m/s, and the shore slides diagonally at ${g(v, 1)} m/s.` : 'With no current, the log and the shore both come closer, at 4.0 m/s.') + t[1]);
    };
    Dc.sim(root, {
      cadre: [18, 8.6], tel: [10.8, 12.0], nom: ['La même traversée, vue de la rive, du tronc qui flotte ou du bateau. Celui qui regarde reste immobile dans l’image', 'The same crossing, seen from the shore, from the floating log or from the boat. The one who watches stays still in the picture'],
      choix: { vue: { nom: ['Regarder', 'Watch'], options: [['de la rive', 'from the shore'], ['du tronc', 'from the log'], ['du bateau', 'from the boat']], val: 0 } }, curseurs: { c: { nom: ['Courant', 'Current'], min: 0, max: 4, pas: .5, val: 3, u: 'm/s', d: 1 } },
      boutons: { partir: [['Partir', 'Go'], S => { S.zero(true); dire(S); }], debut: [['Revenir au départ', 'Back to the start'], S => { S.zero(); dire(S); }] },
      change: (S, n) => { if (n === 'vue') vus.add(S.vue); else S.zero(); dire(S); }, debut: dire, langue: dire, tic: S => { if (S.t * K >= FIN) { S.t = FIN / K; S.marche = false; } dire(S); },
      dessin(d, S) {
        const v = d.v, R = RIVlieu(v, v ? -.7 : -1.1), tau = Math.min(S.t * K, FIN), k = tau / FIN, c = S.c, vue = S.vue, F = v ? .40 : .43, Z = (R.n - R.s - 1.5) / 120, ox = vue ? -c * tau * Z : 0, oy = vue === 2 ? -VB * tau * Z : 0, s = R.s + oy, n = R.n + oy, xr = R.x + ox, xe = xr + c * tau * Z, up = Math.PI / 2, ms = x => Dc.q(x, 1, 'm/s'), l = 1.3;
        Dc.vue(v ? 0 : -2.3, v ? 1.9 : 0, R.w, R.h, 1, (w, h) => {
          RIV.carte(s, n, Z, c * tau, 1, { gros: .95, vagues: 40, libre: 1, dx: ox, l: -w / 2, r: w / 2, vide: (x, y, r) => Math.abs(x - R.x) < 1.2 + r && (y > n ? y < n + 1.4 : y > s - 1.4) || y > n && Math.abs(x + ox - (w / 2 - 2.0)) < 1.7 && y < n + 1.7, fixe: () => { RIV.quai(xr - .8, xr + .8, n, 1); RIV.quai(xr - .8, xr + .8, s, -1); } });
          const yl = n - .20, p = [xe, s + .55 + VB * tau * Z], vb = [vue ? 0 : c, vue === 2 ? 0 : VB], vl = [vue ? 0 : c, vue === 2 ? -VB : 0], vr = [vue ? -c : 0, vue === 2 ? -VB : 0];
          /* the ways, as the one who watches sees them */
          if (tau > 0) { const tr = (a, b, C) => { if (Math.hypot(b[0] - a[0], b[1] - a[1]) < .1) return; D.ligne([a, b], C, .07, .9, { tirets: 1 }); }; tr([R.x, R.s + .55], p, '#ffffff'); tr([R.x, R.n - .20], [xe, yl], '#ffe07a'); }
          const m = p, fl = (x, y, q, C) => { if (Math.hypot(...q) > .05) Dc.vec(x, y, q[0] * F, q[1] * F, C, { w: .17 }); };
          RIV.tronc(xe, yl, l, 0, 1); fl(xe, yl - (vue === 2 ? .1 : 0), vl, RIV.c); fl(m[0], m[1], vb, RIV.t); RIV.bateau(p, k, up, .18, { centre: 1, sillage: Math.min(1.8, VB * tau * Z) * (k < 1 ? 1 : .3) });
          fl(w / 2 - (v ? 1.2 : 1.5), n + (v ? .66 : .78), vr, '#8a4b16'); const M = vue === 0 ? [R.x - 2.0, n + .75] : vue === 1 ? [xe + (v ? 1.75 : 1.85), yl - .04] : [m[0] - 1.9, m[1]], T = [Dc.tr('immobile', 'at rest')]; Dc.lab(T[0], M[0], M[1], 1, Dc.P.or, .48);
        });
        /* what the one who watches measures */
        const X = v ? -4.9 : 4.75, Y = v ? -2.75 : .66, e = v ? .50 : .48, V = [[Dc.tr('la rive', 'the shore'), Math.hypot(vue ? c : 0, vue === 2 ? VB : 0), '#8a4b16'], [Dc.tr('le tronc', 'the log'), vue === 2 ? VB : vue ? 0 : c, RIV.c], [Dc.tr('le bateau', 'the boat'), vue === 2 ? 0 : vue ? VB : tot(S), RIV.t]];
        D.big([Dc.tr('Vu de la rive', 'From the shore'), Dc.tr('Vu du tronc', 'From the log'), Dc.tr('Vu du bateau', 'From the boat')][vue], X, Y, e * 1.08, 1, { al: 'left', w: 750 }); V.forEach((q, i) => { const y = Y - .95 - i * (v ? .85 : 1.22); D.big(q[0], X, y, e, 1, { al: 'left', w: 650, c: q[2] }); D.big(q[1] < .05 ? Dc.tr('immobile', 'at rest') : ms(q[1]), v ? X + 3.0 : X, v ? y : y - .58, e, 1, { al: 'left', w: 750, c: q[2] }); });
        Dc.chrono(v ? 3.7 : 6.7, v ? -3.2 : 2.95, v ? .82 : .85, tau, 1, { dec: 0, size: v ? .44 : .46 });
      }
    });
  }
};
