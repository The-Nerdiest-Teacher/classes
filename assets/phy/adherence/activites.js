const ACTIVITES = {
  /* a car on a wet test track, seen from above: 90 km/h, a foam block 30 m ahead of its front, μs = .80, μk = .68. b and s = the parts of the limit used to brake and to turn. Metres and seconds, two and a half times slower than in reality */
  esquive(root) {
    const V0 = 25, D0 = 30, MS = .80 * 9.8, MK = .68 * 9.8, IL = 2.4, n = (q, d = 0) => Dc.nb(q, d), tot = S => Math.hypot(S.frein, S.virage) / 100;
    /* where the car is, k seconds after it starts: x, y in metres, v = its speed, fini = it is past the block or has hit it */
    const lieu = (S, k) => {
      const g = S.glisse, a = g ? MK : MS * S.frein / 100, l = g ? 0 : MS * S.virage / 100, q = V0 * V0 - 2 * a * D0, T0 = q <= 0 ? V0 / a : a > .01 ? (V0 - Math.sqrt(q)) / a : D0 / V0, h = .5 * l * T0 * T0, ok = q > 0 && h >= IL; const u = Math.min(k, T0); let x = V0 * u - a * u * u / 2, y = .5 * l * u * u, v = V0 - a * u;
      if (k > T0 && ok) { const r = Math.min(k - T0, .55), vy = l * T0; x += v * r - a * r * r / 2; y += vy * r * (1 - r / 1.1); v -= a * r; return { x, y, v, T0, h, ok, vb: Math.sqrt(q), fini: k - T0 >= .55 }; } return { x, y, v, T0, h, ok, vb: q > 0 ? Math.sqrt(q) : 0, fini: k >= T0 };
    };
    const S = Dc.sim(root, {
      cadre: [22, 10.4], tel: [10.6, 12.4], nom: ['Une auto vue d’en haut, un bloc de mousse et le cercle d’adhérence', 'A car seen from above, a foam block and the friction circle'],
      curseurs: { frein: { nom: ['Freinage', 'Braking'], min: 0, max: 100, pas: 1, val: 50, texte: q => [n(q) + ' %', n(q) + '%'] }, virage: { nom: ['Virage', 'Turning'], min: 0, max: 100, pas: 1, val: 20, texte: q => [n(q) + ' %', n(q) + '%'] } },
      boutons: { roule: [['Rouler', 'Drive'], S => { S.glisse = tot(S) > 1.0001 ? 1 : 0; S.k = 0; S.va = 1; S.fin = 0; S.zero(true); dire(S); }] },
      etat: { k: 0, va: 0, fin: 0, glisse: 0, bon: 0 }, langue: S => dire(S), change: S => { if (S.fin || S.va) { S.k = 0; S.va = 0; S.fin = 0; S.glisse = 0; S.marche = false; } dire(S); },
      tic: (S, dt) => { if (!S.va) return; S.k += Math.min(dt, .05) * .4; const L_ = lieu(S, S.k); if (L_.fini) { S.va = 0; S.marche = false; S.fin = L_.ok ? 1 : 2; if (L_.ok && (!S.bon || L_.vb < S.bon)) S.bon = L_.vb; dire(S); } },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, z = v ? .235 : .50, x0 = v ? -4.1 : -8.4, yc = v ? 3.95 : 2.95, h = 7.4 * z, y0 = yc - 1.85 * z, W = v ? 10.4 : 21.6, [px, py, ph] = v ? [0, 3.75, 4.5] : [0, 2.6, 5.0]; D.plaque(0, 0, 2 * b.r + 1, b.h - b.b + 1, '#e4ebf5', 1, 0);
        const c = lieu(S, S.k), X = q => x0 + q * z, Y = q => y0 + q * z, Lx = S.fin === 2 ? Math.min(c.x, D0) : c.x;
        D.coupe(() => D.rr(D.X(px - W / 2), D.Y(py + ph / 2), W * D.u, ph * D.u, .3 * D.u), () => {
          D.plaque(px, py, W, ph, '#cfe5c4', 1, 0); D.plaque(px, yc, W + 1, h, '#6a7282', 1, 0); for (const s of [-1, 1]) D.plaque(px, yc + s * (h / 2 - .12), W + 1, .08, '#ffffff', 1, 0); for (let i = -8; i < 9; i++) D.plaque(px + i * (v ? 1.3 : 2.3), yc, v ? .7 : 1.2, .08, '#ffd23f', .9, 0);
          D.ligne([[X(0), Y(-1.5)], [X(0), Y(1.5)]], '#ffffff', .07, .9); for (let i = 0; i < 2; i++) D.plaque(X(D0 + .7), Y(-.55 + 1.1 * i), 1.3 * z, .95 * z, '#f2b84b', 1, .05); 
          const N = Math.max(2, Math.round(S.k * 60)), P = Array.from({ length: N + 1 }, (_, i) => { const q = lieu(S, S.k * i / N); return [X(q.x), Y(q.y)]; }); if (S.k > .02) D.ligne(P, S.glisse ? '#23222e' : '#ffffff', S.glisse ? .1 : .07, .9, S.glisse ? {} : { tirets: 1 });
          const e = lieu(S, S.k + .02), f = lieu(S, Math.max(0, S.k - .02)), a = S.k > .02 && !c.fini ? Math.atan2(e.y - f.y, Math.max(.01, e.x - f.x)) : 0; Dy.auto(X(Lx) - 2.2 * z * Math.cos(a), Y(c.y) - 2.2 * z * Math.sin(a), z, a, { c: '#1f55e0', frein: S.frein > 0 ? 1 : 0 }); if (S.fin === 2 && c.vb > .5) Dc.choc(X(D0), Y(0), .7, v ? .8 : 1.2);
          const ym = yc - h / 2 - (v ? .55 : .5); D.ligne([[X(0), ym], [X(D0), ym]], '#23293c', .05, 1); for (const q of [0, D0]) D.ligne([[X(q), ym - .16], [X(q), ym + .16]], '#23293c', .05, 1); Dc.lab('30 m', (X(0) + X(D0)) / 2, ym, 1, '#ffffff', v ? .42 : .5);
        });
        const [cx, cy, R] = v ? [-1.5, -2.75, 1.85] : [-5.6, -2.9, 1.8], T_ = tot(S), sort = T_ > 1.0001, F = [-S.frein / 100, S.virage / 100], co = sort ? Dc.C.F : Dc.C.Ff; D.plaque(0, v ? -2.4 : -2.62, v ? 10.4 : 21.6, v ? 7.2 : 5.0, '#ffffff', 1, .3); D.ball_([cx, cy], R, '#f7ebe2', 1); D.ring(cx, cy, R, 1, Dc.C.Ff, .09); D.ligne([[cx - R * 1.1, cy], [cx + R * 1.1, cy]], '#c3cad9', .04, 1, { tirets: 1 }); D.ligne([[cx, cy - R * 1.1], [cx, cy + R * 1.1]], '#c3cad9', .04, 1, { tirets: 1 });
        D.ligne([[cx + F[0] * R, cy], [cx + F[0] * R, cy + F[1] * R], [cx, cy + F[1] * R]], '#8a93a8', .05, 1, { tirets: 1 }); if (T_ > .05) Dc.vec(cx, cy, F[0] * R, F[1] * R, co, { w: .2 }); D.ball_([cx, cy], .11, '#23293c', 1); Dc.lab('μ~s~F~N~', cx + R * 1.12, cy + R * .88, 1, '#f3e2d6', v ? .4 : .46); big_(Dc.tr('tourner', 'turn'), cx, cy + R + (v ? .42 : .4), v ? .38 : .46, '#59607a'); big_(Dc.tr('freiner', 'brake'), cx - R - (v ? .9 : 1.15), cy, v ? .38 : .46, '#59607a');
        const tx = S.bon ? 1.9 : 3.9, ty = v ? -1.75 : -2.1; big_(Dc.tr('adhérence utilisée', 'grip used'), v ? 3.15 : tx, ty, v ? .36 : .46, '#59607a'); big_(n(T_ * 100) + Dc.tr('\u00a0%', '%'), v ? 3.15 : tx, ty - (v ? .72 : .95), v ? .74 : .95, sort ? Dc.C.F : '#23293c'); if (S.bon) { const y = v ? ty - 2.0 : ty, x = v ? 3.15 : 7.5; big_(Dc.tr('ton meilleur passage', 'your best pass'), x, y, v ? .36 : .46, '#59607a'); big_(n(S.bon * 3.6) + ' km/h', x, y - (v ? .72 : .95), v ? .66 : .95, S.bon * 3.6 < 55 ? '#12884f' : '#23293c'); }
      }
    });
    function big_(s, x, y, z, c) { D.big(s, x, y, z, 1, { c, w: 800, note: false }); }
    function dire(S) {
      const c = lieu(S, 99), v = n(c.vb * 3.6), T_ = n(tot(S) * 100);
      if (S.fin === 1) return S.dit(...(c.vb * 3.6 < 55 ? [`Réussi! Tu passes à ${v} km/h, avec ${T_} % de l’adhérence. À la limite, plus on freine, moins on peut tourner.`, `Well done! You pass at ${v} km/h, using ${T_}% of the grip. At the limit, the more you brake, the less you can turn.`] : [`Tu passes, mais à ${v} km/h. Peux-tu passer à moins de 55 km/h?`, `You get past, but at ${v} km/h. Can you pass at less than 55 km/h?`]));
      if (S.fin === 2) return S.dit(...(S.glisse ? [`${T_} % de la limite : les pneus glissent. L’auto file tout droit et frappe le bloc à ${v} km/h.`, `${T_}% of the limit: the tires slide. The car goes straight and hits the block at ${v} km/h.`] : [`L’auto s’est déplacée de ${n(c.h, 1)} m vers la gauche. Il fallait 2,4 m. Elle frappe le bloc à ${v} km/h.`, `The car moved ${n(c.h, 1)} m to the left. It needed 2.4 m. It hits the block at ${v} km/h.`]));
      if (S.va) return S.dit('Regarde la trajectoire.', 'Watch the path.');
      S.dit(...(tot(S) > 1.0001 ? ['Ta flèche sort du cercle : les pneus vont glisser.', 'Your arrow leaves the circle: the tires will slide.'] : ['Défi : passe à côté du bloc à moins de 55 km/h.', 'Challenge: get past the block at less than 55 km/h.']));
    }
    dire(S);
  },
  /* braking tests on a road with an unknown μ: d = v² ÷ (2μg). Tests go up to 40 km/h only; the question is the speed that stops the car in 45 m */
  essai(root) {
    const n = (q, d = 1) => Dc.nb(q, d), LI = 45, dist = (S, k) => (k / 3.6) ** 2 / (2 * S.mu * 9.8), vmax = S => Math.sqrt(2 * S.mu * 9.8 * LI) * 3.6, noms = m => m < .33 ? ['de la neige, avec des pneus d’été', 'snow, with summer tires'] : m < .48 ? ['de la neige, avec des pneus d’hiver', 'snow, with winter tires'] : m < .72 ? ['de l’asphalte mouillé', 'wet pavement'] : ['de l’asphalte sec', 'dry pavement'];
    const neuve = S => { let m, i = 0; do m = .25 + .05 * Math.floor(Math.random() * 13); while (Math.abs(m - S.mu) < .08 && i++ < 30); S.mu = m; S.P = []; S.vu = 0; S.k = 0; S.va = 0; S.marche = false; };
    const S = Dc.sim(root, {
      cadre: [22, 10.4], tel: [10.6, 12.4], nom: ['Une auto freine sur une route inconnue, et un graphique de la distance de freinage', 'A car brakes on an unknown road, and a graph of the braking distance'],
      curseurs: { vit: { nom: ['Vitesse de l’essai', 'Speed of the test'], min: 20, max: 40, pas: 5, val: 30, texte: q => [n(q, 0) + ' km/h', n(q, 0) + ' km/h'] } },
      boutons: { frein: [['Freiner', 'Brake'], S => { S.k = 0; S.va = 1; S.ve = S.vit; S.zero(true); dire(S); }], route: [['Autre route', 'Another road'], S => { neuve(S); rep.vide(); dire(S); }] },
      etat: { mu: .4, k: 0, va: 0, ve: 30, P: [], vu: 0 }, debut: S => neuve(S), langue: S => dire(S), change: S => { if (!S.va) { S.k = 0; } dire(S); },
      tic: (S, dt) => { if (!S.va) return; S.k += Math.min(dt, .05); const w = S.ve / 3.6, f = 8 / w + w / (S.mu * 9.8); if (S.k >= f) { S.k = f; S.va = 0; S.marche = false; const d = Math.round(dist(S, S.ve) * 10) / 10; if (!S.P.some(p => p[0] === S.ve)) S.P.push([S.ve, d]); S.dern = [S.ve, d]; dire(S); } },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, z = v ? .325 : .66, x0 = v ? -2.9 : -6.6, y = v ? -4.5 : -3.6, X = q => x0 + q * z, w = S.ve / 3.6, t1 = 8 / w, a = S.mu * 9.8, u = cl(S.k - t1, 0, w / a), x = S.k < t1 ? -8 + w * S.k : w * u - a * u * u / 2, neige = S.vu && S.mu < .48; D.plaque(0, 0, 2 * b.r + 1, b.h - b.b + 1, '#dff0fb', 1, 0);
        D.plaque(0, y - 3, 2 * b.r + 1, 6, S.vu ? neige ? '#f3f8fd' : S.mu < .72 ? '#4d5564' : '#6a7282' : '#9aa3b8', 1, 0); D.ligne([[b.l, y], [b.r, y]], '#59607a', .05, 1); const cn = neige || !S.vu ? '#23293c' : '#ffffff'; for (let i = 0; i <= 25; i += 5) { D.ligne([[X(i), y - .08], [X(i), y - .34]], cn, .05, 1); big_(n(i, 0) + (i ? '' : ' m'), X(i), y - .68, v ? .36 : .42, cn); }
        D.ligne([[X(0), y], [X(0), y + (v ? 1.5 : 2.2)]], '#d8322a', .06, 1, { tirets: 1 }); if (x > 0) D.ligne([[X(0), y - .05], [X(x), y - .05]], '#c24e00', .11, 1); Dc.auto(X(x) - 2.2 * z, y, z, { c: '#1f55e0', d: x, frein: S.k > t1 ? 1 : 0 }); if (!S.va && S.k > t1) Dc.lab('d = ' + n(dist(S, S.ve)) + ' m', v ? Math.min(4.2, X(x) - .7) : x > 17 ? X(x) - 4.6 * z - 1.6 : X(x) + 1.75, y + (v ? 1.3 : .75), 1, '#fbe6a6', v ? .46 : .56);
        const [gx, gy, gw, gh] = v ? [.25, 2.2, 8.0, 5.0] : [3.6, 1.75, 11.4, 5.0]; D.plaque(gx - (v ? .25 : .2), gy, v ? 10.4 : 14.6, v ? 7.4 : 6.6, '#ffffff', 1, .3); const G = Dc.graphe({ x: gx, y: gy - .1, w: gw, h: gh, xmin: 0, xmax: 100, ymin: 0, ymax: 50, xs: [0, 20, 40, 60, 80, 100], ys: [0, 10, 20, 30, 40, 50], xt: 'v (km/h)', yt: 'd (m)' }); G.axes(1); D.ligne([G.P(0, LI), G.P(98, LI)], '#d8322a', .06, 1, { tirets: 1 }); Dc.lab('45 m', ...G.P(v ? 14 : 10, LI), 1, '#ffdfda', v ? .4 : .46);
        if (S.vu) { const V = vmax(S); D.ligne(Array.from({ length: 41 }, (_, i) => G.P(V * i / 40, dist(S, V * i / 40))), '#1f55e0', .08, 1); D.ligne([G.P(V, LI), G.P(V, 0)], '#59607a', .05, 1, { tirets: 1 }); D.ball_(G.P(V, LI), v ? .16 : .19, '#d8322a', 1); Dc.lab(n(V, 0) + ' km/h', G.P(V, 0)[0], G.P(V, 7)[1], 1, '#ffffff', v ? .42 : .5); } for (const [p, q] of S.P) D.ball_(G.P(p, q), v ? .16 : .19, '#c24e00', 1);
        if (!v) { big_(S.vu ? 'μ = ' + n(S.mu, 2) : 'μ = \u00a0?', -7.6, 3.0, 1.0, S.vu ? '#12884f' : '#23293c'); S.P.slice(-3).forEach(([p, q], i) => big_(n(p, 0) + ' km/h' + Dc.tr(' : ', ': ') + n(q) + ' m', -7.6, 1.7 - i * .8, .52, '#c24e00')); } else Dc.lab(S.vu ? 'μ = ' + n(S.mu, 2) : 'μ = \u00a0?', -4.1, -2.35, 1, '#ffffff', .5);
      }
    });
    function big_(s, x, y, z, c) { D.big(s, x, y, z, 1, { c, w: 800, note: false }); }
    const rep = Dc.reponse(root, ['Vitesse maximale pour s’arrêter en 45 m', 'Highest speed that stops within 45 m'], ['km/h', 'km/h'], () => vmax(S), .04, () => { S.vu = 1; const [p, q] = S.dern && S.P.length ? S.P[S.P.length - 1] : [40, Math.round(dist(S, 40) * 10) / 10], r = LI / q, V = vmax(S), m = noms(S.mu); return [`À ${n(p, 0)} km/h, l’auto freine sur ${n(q)} m. 45 ÷ ${n(q)} = ${n(r, 2)}, et √${n(r, 2)} = ${n(Math.sqrt(r), 2)}. Donc v = ${n(Math.sqrt(r), 2)} × ${n(p, 0)} = ${n(V, 0)} km/h. C’était ${m[0]}.`, `At ${n(p, 0)} km/h, the car brakes over ${n(q)} m. 45 ÷ ${n(q)} = ${n(r, 2)}, and √${n(r, 2)} = ${n(Math.sqrt(r), 2)}. So v = ${n(Math.sqrt(r), 2)} × ${n(p, 0)} = ${n(V, 0)} km/h. It was ${m[1]}.`]; }, ['La distance est proportionnelle à v². Compare 45 m avec la distance d’un de tes essais.', 'The distance is proportional to v². Compare 45 m with the distance of one of your tests.']);
    function dire(S) { S.dit(...(S.va ? ['Les freins s’allument à la ligne rouge.', 'The brakes come on at the red line.'] : S.P.length ? ['Fais un autre essai pour vérifier, ou calcule. Les essais ne dépassent pas 40 km/h.', 'Do another test to check, or calculate. Tests do not go above 40 km/h.'] : ['Choisis une vitesse, puis freine. L’auto laisse une trace.', 'Choose a speed, then brake. The car leaves a mark.'])); }
    dire(S);
  }
};
