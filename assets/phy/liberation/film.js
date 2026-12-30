Ph.astres('terre', 'lune', 'mars', 'jupiter', 'soleil');

/* the drawings that only this lesson needs. On the graphs, distances are in radii of the Earth and energies in MJ for 1 kg */
const VL = {
  F: '#7a4fd6', G: '#12884f', C: '#1f55e0', M: '#b07a00', P: '#c9187a', E0: 62.41,
  /* a lump of rock: r = its mean radius, o.g = its shape, o.c = [light, dark], o.sy = flattening */
  bord: (a, s) => 1 + .085 * Math.sin(3 * a + s) + .05 * Math.sin(5 * a + 2.1 * s) + .024 * Math.sin(11 * a + 4 * s) + .010 * Math.sin(23 * a + s),
  roc(x, y, r, o = {}) {
    const g = D.g, u = D.u, s = o.g || 1, [c1, c2] = o.c || ['#8d857a', '#3a352f'], f = o.lisse ? a => 1 + (this.bord(a, s) - 1) * o.lisse : a => this.bord(a, s), al = o.al ?? 1; if (al < .01) return; g.save(); g.globalAlpha *= al; g.translate(D.X(x), D.Y(y)); g.rotate(-(o.rot || 0)); g.scale(1, o.sy || 1);
    g.beginPath(); for (let i = 0; i <= 140; i++) { const a = i / 140 * 2 * Math.PI, q = r * f(a) * u; g[i ? 'lineTo' : 'moveTo'](q * Math.cos(a), -q * Math.sin(a)); } g.closePath(); const q = g.createRadialGradient(-r * .35 * u, -r * .55 * u, r * .08 * u, 0, 0, r * 1.25 * u); q.addColorStop(0, c1); q.addColorStop(.55, melange(c1, c2, .45)); q.addColorStop(1, c2); g.fillStyle = q; g.fill(); g.save(); g.clip();
    for (let i = 0; i < (o.n || 26); i++) { const a = hasard(i + s * 31) * 6.283, d = Math.sqrt(hasard(i + s * 57 + 9)) * r * .98, e = r * (.022 + .085 * hasard(i + s * 13 + 40) ** 2.2), X = d * Math.cos(a) * u, Y = -d * Math.sin(a) * u, E = e * u; g.fillStyle = 'rgba(0,0,0,.20)'; g.beginPath(); g.ellipse(X, Y, E, E * .74, a, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.13)'; g.lineWidth = E * .20; g.beginPath(); g.ellipse(X, Y + E * .10, E, E * .74, a, .3, 2.7); g.stroke(); }
    g.restore(); g.restore();
  },
  /* the lander Philae: (x, y) = under its feet, z = its width */
  philae(x, y, z, o = {}) { Dc.plume(x, y, z, o, (g, p) => {
    for (const [a, b] of [[-.10, -.46], [.10, .46], [0, .06]]) { p(`M${a} .30 L${b} .035`, null, '#c9d0dc', .030); p(`M${b - .055} .0 H${b + .055} V.035 H${b - .055} Z`, '#8a93a8', '#3a4056', .006); }
    p('M-.27 .27 L-.31 .58 L-.18 .70 H.18 L.31 .58 L.27 .27 Z', ['#3f5fa8', '#16264f', .7, .27], '#c9d0dc', .014); for (let i = 1; i < 6; i++) p(`M${-.27 + i * .09} .27 L${-.27 + i * .09} .69`, null, '#7d93c9', .006); p('M-.29 .42 H.29 M-.30 .56 H.30', null, '#7d93c9', .006); p('M-.27 .27 L-.31 .58 L-.27 .62 L-.23 .27 Z', '#e8b84a'); p('M-.20 .24 H.20 V.29 H-.20 Z', '#e2b755', '#7d5f17', .006); p('M-.08 .70 V.86 M.10 .70 V.80', null, '#c9d0dc', .014); p('M-.105 .84 H-.055 V.90 H-.105 Z', '#ffffff');
  }); },
  /* a space probe with its dish towards the left, z = its length */
  sonde(x, y, z, o = {}) { const f = o.feu || 0; Dc.plume(x, y, z, o, (g, p) => {
    if (f > .01) { const l = .22 + .5 * f, q = g.createLinearGradient(-.30, 0, -.30 - l, 0); q.addColorStop(0, 'rgba(255,250,225,1)'); q.addColorStop(1, 'rgba(255,170,60,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(-.30, .05); g.lineTo(-.30 - l, .13); g.lineTo(-.30 - l, -.13); g.lineTo(-.30, -.05); g.closePath(); g.fill(); }
    p('M.02 .08 L-.10 .50 M.06 -.08 L.20 -.50', null, '#aab2c2', .016); p('M-.13 .46 H-.07 V.54 H-.13 Z M.17 -.54 H.23 V-.46 H.17 Z', '#e8b84a'); p('M-.24 -.13 H.16 V.13 H-.24 Z', ['#f7da86', '#a87d22', .13, -.13], '#7d5f17', .010); p('M-.30 -.06 H-.24 V.06 H-.30 Z', '#59617a'); p('M-.12 -.13 V.13 M.02 -.13 V.13', null, '#8f6a1c', .007);
    p('M.16 -.05 H.26 V.05 H.16 Z', '#8a93a8'); p('M.42 -.36 C.24 -.20 .24 .20 .42 .36 C.36 .20 .36 -.20 .42 -.36 Z', ['#ffffff', '#b9c1d0', .36, -.36], '#8a93a8', .010); p('M.30 0 H.52', null, '#8a93a8', .012); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(.52, 0, .028, 0, 7); g.fill();
  }); },
  /* a molecule of nitrogen: two balls */
  azote(x, y, r, a, al = 1, c = '#5b8cff') { for (const s of [-1, 1]) D.ball(c, x + s * r * .72 * Math.cos(a), y + s * r * .72 * Math.sin(a), r, al); },
  /* the ring of light around a black hole, r = radius of its shadow, t = time (it flickers slowly) */
  anneau(x, y, r, t, al = 1) {
    const g = D.g, u = D.u, X = D.X(x), Y = D.Y(y), R = r * u; if (al < .01) return; g.save(); g.globalAlpha *= al; const F = [[2.6, .10, '255,96,20'], [2.15, .16, '255,110,24'], [1.8, .26, '255,132,34']];
    for (const [k, a, c] of F) { const q = g.createRadialGradient(X, Y, R * .8, X, Y, R * k); q.addColorStop(0, `rgba(${c},${a * 2.4})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.beginPath(); g.arc(X, Y, R * k, 0, 7); g.fill(); }
    for (let i = 0; i < 90; i++) { const a = i / 90 * 2 * Math.PI, b = .34 + .66 * (.5 - .5 * Math.sin(a + .35)) ** 1.1 + .07 * Math.sin(3 * a + t * .5), c = melange('#7a1c04', b > .72 ? '#ffe9a8' : '#ff8a1e', cl(b)); g.strokeStyle = c; g.lineWidth = R * .46 * (.72 + .4 * b); g.globalAlpha = al * .55; g.beginPath(); g.arc(X, Y, R * 1.32, -a - .06, -a + .06); g.stroke(); }
    g.globalAlpha = al; const q = g.createRadialGradient(X, Y, R * .72, X, Y, R * 1.22); q.addColorStop(0, 'rgba(4,2,6,1)'); q.addColorStop(.55, 'rgba(8,3,4,.92)'); q.addColorStop(1, 'rgba(20,6,2,0)'); g.fillStyle = q; g.beginPath(); g.arc(X, Y, R * 1.22, 0, 7); g.fill(); g.restore();
  },
  /* the flight of something that leaves the ground of a globe at exactly the escape speed, deg = its direction above the ground. Places in radii of the globe, from (0, 1), at equal times */
  VOLS: {},
  fuite(deg) { if (this.VOLS[deg]) return this.VOLS[deg]; const P = [[0, 1]], h = .004, v = Math.SQRT2 * 1.0005; let x = 0, y = 1, u = v * Math.cos(deg / 57.29578), w = v * Math.sin(deg / 57.29578); for (let i = 1; i < 4200; i++) { let r3 = Math.hypot(x, y) ** 3; u -= x / r3 * h / 2; w -= y / r3 * h / 2; x += u * h; y += w * h; r3 = Math.hypot(x, y) ** 3; u -= x / r3 * h / 2; w -= y / r3 * h / 2; if (i % 10 === 0) P.push([x, y]); if (Math.hypot(x, y) > 9) break; } return this.VOLS[deg] = P; },
  /* the axis of distances of the graphs, with the Earth at its left end. Places for the computer and for the phone */
  axe: v => v ? { X: -5.05, Y: -4.35, k: 1.70, fin: 6.15, zl: 4.0, H: 6.0 } : { X: -10.15, Y: -3.05, k: 2.52, fin: 8.35, zl: 3.0, H: 4.6 },
  distances(A, al, o = {}) { const { X, Y, k, fin } = A; Ph.astre('terre', X, Y, k, { rot: 1.35, jour: 60, al }); D.ligne([[X + k, Y], [X + k * fin, Y]], '#8a93a8', .05, al, { tirets: 1 }); for (const n of [1, 2, 4, 8]) if (n < fin) { D.ligne([[X + k * n, Y - .13], [X + k * n, Y + .13]], INK, .05, al * (o.nums ?? 1)); D.big(n > 1 ? n + ' R' : 'R', X + k * n + (n < 2 ? .28 : 0), Y - .48, .46, al * (o.nums ?? 1), { w: 650, note: false }); } },
  /* energies hung on the line of zero. (x, y0) = the middle of that line, w = its width, p = units for one part, E = [[parts, colour, name, words at its end, opacity], ...] */
  barres(x, y0, w, p, E, al = 1, o = {}) { if (al < .01) return; const pas = w / E.length, l = o.l || Math.min(1.7, pas * .56), z = o.size || .62;
    E.forEach(([n, c, nom, bout, a = 1], i) => { const X = x - w / 2 + pas * (i + .5), H = n * p, s = n < 0 ? -1 : 1; if (Math.abs(H) > .02 && a > .01) { D.plaque(X, y0 + H / 2, l, Math.abs(H), c, al * a, .05); if (o.parts !== 0) for (let k = 1; k < Math.abs(n) - .04; k++) D.ligne([[X - l / 2 + .06, y0 + s * k * p], [X + l / 2 - .06, y0 + s * k * p]], '#ffffff', .05, al * a * .95); }
      if (nom) D.big(nom, X, y0 - s * (o.dn || .46), z, al, { c: sombre(c, .08), w: 760, note: false }); if (bout) D.big(bout, X, y0 + H + s * (o.db || .42), o.sb || .46, al * a, { c: sombre(c, .12), w: 700, note: false }); });
    D.ligne([[x - w / 2, y0], [x + w / 2, y0]], INK, .075, al); D.big('0', x - w / 2 - .32, y0, z * .82, al, { w: 700, note: false }); }
};

function creerFilm({ at, SC, _, LG }) {
  const T = {
    philae: at(0, 0, 'philae'), rebond: at(0, 1, 'rebond'), retombe: at(0, 1, 'retombe'), seuil: at(0, 2, 'seuil'), jamais: at(0, 2, 'jamais'),
    total: at(1, 0, 'total'), vitesse: at(1, 1, 'vitesse'), arrete: at(1, 1, 'arrete'), touche: at(1, 1, 'touche'), huit: at(1, 2, 'huit'), dix: at(1, 2, 'dix'), onze: at(1, 3, 'onze'), plate: at(1, 3, 'plate'),
    infini: at(2, 0, 'infini'), zero: at(2, 0, 'zero'), arret: at(2, 1, 'arret'), nul: at(2, 1, 'nul'), egaler: at(2, 2, 'egaler'), simplifie: at(2, 2, 'simplifie'), racine: at(2, 3, 'racine'), nom: at(2, 3, 'nom'),
    terre: at(3, 0, 'terre'), onze3: at(3, 0, 'onze'), caillou: at(3, 1, 'caillou'), camion: at(3, 1, 'camion'), direction: at(3, 2, 'direction'), fleche: at(3, 2, 'fleche'), lente: at(3, 3, 'lente'), moteur: at(3, 3, 'moteur'),
    masse: at(4, 0, 'masse'), rayon4: at(4, 0, 'rayon'), lune: at(4, 1, 'lune'), mars: at(4, 1, 'mars'), jupiter: at(4, 1, 'jupiter'), soleil4: at(4, 2, 'soleil'), velo: at(4, 3, 'velo'), tremplin: at(4, 3, 'tremplin'),
    tourne: at(5, 0, 'tourne'), moitie: at(5, 1, 'moitie'), zero5: at(5, 1, 'zero'), double: at(5, 2, 'double'), racine5: at(5, 2, 'racine'), manque: at(5, 3, 'manque'), etape: at(5, 3, 'etape'),
    quinze: at(6, 0, 'quinze'), arreter: at(6, 0, 'arreter'), dixkm: at(6, 1, 'dix'), energies: at(6, 2, 'energies'), carre: at(6, 2, 'carre'), soleil6: at(6, 3, 'soleil'), quarante: at(6, 3, 'quarante'),
    sens: at(7, 0, 'sens'), chaud: at(7, 0, 'chaud'), azote: at(7, 1, 'azote'), seuil7: at(7, 1, 'seuil'), evade: at(7, 1, 'evade'), atmosphere: at(7, 2, 'atmosphere'), garde: at(7, 3, 'garde'), hydrogene: at(7, 3, 'hydrogene'),
    rayon8: at(8, 0, 'rayon'), grimpe: at(8, 0, 'grimpe'), c: at(8, 1, 'c'), lumiere: at(8, 1, 'lumiere'), trou: at(8, 1, 'trou'), bille: at(8, 2, 'bille'), soleil8: at(8, 2, 'soleil'), image: at(8, 3, 'image'), milliards: at(8, 3, 'milliards'),
    zeroB: at('bilan', 0, 'zero'), monde: at('bilan', 1, 'monde'), objet: at('bilan', 1, 'objet')
  };
  const C = Dc.C, P = Dc.P, lab = Dc.lab, scene = Dc.scn, dbt = (n, i = 0) => SC[n].beats[i].t0, un = (t, a, d = .4) => seg(t, a - d / 2, a + d / 2), nb = (...a) => Dc.nb(...a), q_ = (...a) => Dc.q(...a), rad = Ph.rad;
  const vec = (x, y, dx, dy, c, al, w = .2) => { if (al > .01 && Math.hypot(dx, dy) > .02) Dc.vec(x, y, dx, dy, c, { nom: '', al, k: al, w: w * cl(Math.hypot(dx, dy) / .95, .3, 1) }); };
  const Eg = 'E~g~', Ec = _('E~c~', 'E~k~'), Em = 'E~m~', vl = _('v~lib~', 'v~esc~'), g_ = s => ({ t: s, c: VL.G, w: 780 }), c_ = s => ({ t: s, c: VL.C, w: 780 }), m_ = s => ({ t: s, c: VL.M, w: 780 }), kms = (n, d) => q_(n, d, 'km/s');
  const ciel = (x, y, w, h, al, f) => Dc.vue(x, y, w, h, al, () => { Dc.ciel('espace'); f(); }, { fond: '#0b1030', r: .35 });
  /* the paper of the graphs, its axis, the curve of 1 kg around the Earth. x(r) and y(energy in MJ) give the places */
  const papier = (v, o = {}) => {
    const A = { ...VL.axe(v), ...o }, x = r => A.X + A.k * r, y = e => A.zl + e * A.H / VL.E0, courbe = r => y(-VL.E0 / r);
    return { A, x, y, courbe,
      fond() { D.carte(0, 0, v ? 11.55 : 23.3, v ? 11.5 : 8.35, 1, '#f7f9fd'); D.coupe(() => D.rr(D.X(v ? -5.7 : -11.6), D.Y(v ? 5.7 : 4.13), (v ? 11.4 : 23.2) * D.u, (v ? 11.4 : 8.26) * D.u, .3 * D.u), () => VL.distances(A, 1)); D.ligne([[x(1), A.zl], [x(A.fin), A.zl]], INK, .07, 1); D.big('0', x(1) - (o.z0 || (v ? .3 : .42)), A.zl, v ? .7 : .8, 1, { w: 800, note: false }); const Q = []; for (let i = 0; i <= 120; i++) { const r = 1 / L(1, 1 / (A.fin - .08), i / 120); Q.push([x(r), courbe(r)]); } D.ligne(Q, VL.G, .11, 1); },
      /* the two bars at the distance r: down from zero to the curve (green), then up from the curve to the total (blue) */
      barres(r, e, al, larg) { if (al < .01) return; const X = x(r), l = larg || (v ? .30 : .36), Y = courbe(r); D.plaque(X - l * .55, (A.zl + Y) / 2, l, Math.max(.02, A.zl - Y), '#7fd3a8', al, .03); if (y(e) - Y > .02) D.plaque(X + l * .55, (y(e) + Y) / 2, l, y(e) - Y, '#5b8cff', al, .03); },
      total(e, r0, r1, al, w = .12) { if (al > .01 && r1 > r0) D.ligne([[x(r0), y(e)], [x(r1), y(e)]], VL.M, w, al); },
      caillou(r, al = 1) { D.ball('#6b7690', x(r) + (v ? .19 : .24), A.Y, v ? .19 : .24, al); } };
  };
  const E = v => v * v / 2 - VL.E0, haut = e => -VL.E0 / e;                                                     // the total for 1 kg launched at v km/s, and the distance (in R) where it stops
  /* the calculation of the escape speed: three lines that come one after the other */

  return {
    0(t) {
      const v = D.v, al = scene(t, SC[0].t0 - 1), s0 = SC[0].t0, u = t - s0; D.groupe(al, () => {
        Dc.ciel('espace'); const Yc = v ? -8.8 : -8.9, R = v ? 6.6 : 7.4, X0 = v ? -2.9 : -4.6, X1 = v ? 3.0 : 3.6, z = v ? 1.7 : 2.3, sol = x => Yc + Math.sqrt(Math.max(0, R * R - (x - (v ? .2 : -.4)) ** 2)) * 1.0;
        VL.roc(v ? -9.6 : -13.4, v ? -8.2 : -7.6, v ? 5.4 : 7.2, { g: 4, c: ['#5f594f', '#1f1c18'], n: 34 }); VL.roc(v ? .2 : -.4, Yc, R * .985, { g: 2, c: ['#a09688', '#37322b'], n: 46, rot: .12 });
        /* the landing, the bounce (1 km up, one hour and fifty minutes), and what could have been */
        const y0 = sol(X0) - .05, y1 = sol(X1) - .05, H = v ? 4.7 : 4.3, arc = k => [L(X0, X1, k), L(y0, y1, k) + 4 * H * k * (1 - k)], kr = lin(t, T.rebond - .1, T.retombe + .25), arrivee = ez(seg(t, s0 - .6, T.philae + .35)), d0 = [X0 - (v ? 1.6 : 3.2), y0 + (v ? 6.4 : 6.6)];
        const place = t < T.rebond - .1 ? mix(d0, [X0, y0], arrivee) : arc(kr); D.ligne([d0, mix(d0, [X0, y0], arrivee)], '#9fb0d8', .05, .55 * (1 - un(t, T.seuil - .4)), { tirets: 1 });
        if (kr > .01) { const Q = []; for (let i = 0; i <= 50; i++) Q.push(arc(kr * i / 50)); D.ligne(Q, '#ffd35c', .085, 1); }
        const f = seg(t, T.seuil - .2, T.jamais + 2.0); if (f > .01) { const F = k => [X0 + (v ? 5.2 : 8.4) * k ** 1.15, y0 + (v ? 11.5 : 9.6) * k ** .78], Q = []; for (let i = 0; i <= 50; i++) Q.push(F(ez(f) * i / 50)); D.ligne(Q, '#ff8cc6', .10, 1, { tirets: 1, fleche: 1 }); }
        VL.philae(place[0], place[1], z, { rot: t < T.rebond - .1 ? 0 : -kr * 6.283 + .0 });
        lab('Philae', place[0] + (v ? 1.75 : 2.15), place[1] + (v ? .75 : 1.05), un(t, T.philae - .2) * (1 - un(t, T.rebond - .15)), '#ffffff', v ? .56 : .62);
        const r = un(t, T.rebond + .3); lab(q_(38, 0, 'cm/s'), v ? 1.75 : arc(.5)[0] + 3.0, v ? arc(.62)[1] + .85 : arc(.5)[1] + .1, r, P.or, v ? .56 : .66);
        /* one kilometre, measured under the top of the bounce */
        const h = un(t, T.rebond + (T.retombe - T.rebond) * .55); if (h > .01) { const X = arc(.5)[0], a = sol(X) + .1, b = arc(.5)[1] - .15; D.ligne([[X, a], [X, b]], '#eaf0ff', .06, h, { tirets: 1 }); lab(q_(1, 0, 'km'), X - (v ? .85 : 1.05), (a + b) / 2, h, '#ffffff', v ? .52 : .6); }
        lab(_('1 h 50 min', '1 h 50 min'), v ? X1 + .1 : X1 + 3.0, y1 + (v ? 2.05 : 1.2), un(t, T.retombe + .3), '#ffffff', v ? .54 : .62); lab(q_(44, 0, 'cm/s'), v ? -3.2 : X0 + .6, v ? 3.55 : 3.35, un(t, T.seuil), P.rose, v ? .6 : .72); lab(_('comète', 'comet'), v ? 3.6 : .6, v ? -5.1 : -3.55, un(t, T.philae + .3) * (1 - un(t, T.seuil)), '#ffffff', v ? .5 : .58);
      });
    },

    1(t) {
      const v = D.v, al = scene(t, SC[1].t0); D.groupe(al, () => {
        const G = papier(v), { A, x, y } = G; G.fond();
        const V = [[8, dbt(1, 0) + .8, T.arrete + .15], [10, T.huit + .7, T.dix + .05], [11, dbt(1, 3) - .1, T.onze + 1.6]], n = t < V[1][1] - .3 ? 0 : t < V[2][1] - .3 ? 1 : 2, [vi, a, b] = V[n], e = E(vi), rm = haut(e), s = lin(t, a, b), r = n < 2 ? 1 + (rm - 1) * (1 - (1 - s) ** 2) : 1 + 8.6 * (1 - (1 - s) ** 1.5);
        /* the earlier throws leave their line and their mark */
        for (let i = 0; i < n; i++) { const ee = E(V[i][0]), rr = haut(ee); G.total(ee, 1, rr, .35); D.ball_([x(rr), y(ee)], .10, VL.M, .6); D.ligne([[x(rr), A.Y - .16], [x(rr), A.Y + .42]], VL.M, .09, .8); }
        const on = un(t, a - .15, .3), vu = Math.min(r, A.fin - .05); G.total(e, 1, vu, on); if (n < 2 && s > .98) { const p = un(t, (n ? T.dix : T.touche) - .1); D.ring(x(rm), y(e), (v ? .30 : .36) * (1 + .25 * bump(t, (n ? T.dix : T.touche) - .2, (n ? T.dix : T.touche) + .8)), p, VL.M, .08); D.ligne([[x(rm), A.Y - .16], [x(rm), A.Y + .42]], VL.M, .09, p); }
        if (r < A.fin - .1) { G.barres(r, e, on); G.caillou(r, on); const vit = Math.sqrt(Math.max(0, 2 * (e + VL.E0 / r))), l = vit * (v ? .16 : .20); if (l > .08) vec(x(r) + (v ? .42 : .52), A.Y, l, 0, VL.C, on, .2); if (vit > .4) Dc.mot(kms(Math.round(vit), 0), x(r) + (v ? .55 : .62), A.Y + (v ? .62 : .70), v ? .48 : .56, on, { al: 'left', c: VL.C, w: 740, bord: '#f7f9fd' }); }
        lab(_('total', 'total'), x(1) - (v ? 1.2 : 1.55), y(e) - (n === 2 ? (v ? .62 : .55) : 0), un(t, T.total) * (n ? on : 1), P.or, v ? .54 : .6); D.big(Eg, x(1) + (v ? 1.05 : 1.3), y(-VL.E0) + (v ? .32 : .3), v ? .66 : .8, 1, { c: VL.G, w: 780 }); D.big(Ec, x(r) + (v ? .62 : .8), (y(e) + G.courbe(r)) / 2, v ? .5 : .6, un(t, T.vitesse) * (n ? 0 : 1) * cl((.75 - s) / .2), { c: VL.C, w: 760 });
        /* what each throw gives */
        const X = v ? .55 : 4.7, Y0 = v ? .15 : .35, dy = v ? 1.05 : .98, z = v ? .50 : .66; V.forEach(([w], i) => { const Y = Y0 - i * dy, c = [T.huit, T.dix, T.onze][i], k = un(t, i ? V[i][1] : T.arrete + .2), k2 = un(t, c); D.big(kms(w, 0), X + .35, Y, z, k, { al: 'right', c: VL.C, w: 760 }); D.arrow(X + .65, Y, X + 1.35, Y, k2, INK, .07); D.big([q_(6700, 0, 'km'), q_(25700, 0, 'km'), q_(200000, 0, 'km')][i], X + 1.65, Y, z, k2, { al: 'left', w: 760 }); });
        const pl = un(t, T.plate); if (pl > .01) { const Q = []; for (let i = 0; i <= 40; i++) { const q = L(v ? 3.2 : 4, A.fin - .1, i / 40); Q.push([x(q), G.courbe(q)]); } D.ligne(Q, VL.G, .28, pl * .35); lab(_('presque plate', 'almost flat'), x(v ? 4.55 : 6.4), G.courbe(v ? 4.55 : 6.4) - (v ? .75 : .78), pl, P.vert, v ? .52 : .58); }
      });
    },

    2(t) {
      const v = D.v, al = scene(t, SC[2].t0); D.groupe(al, () => {
        const G = papier(v, { z0: v ? .74 : .98 }), { A, x, y } = G, s0 = SC[2].t0; G.fond();
        /* the zero line and infinity */
        const z = un(t, T.zero); D.ligne([[x(1), A.zl], [x(A.fin), A.zl]], INK, .07 + .07 * bump(t, T.zero - .2, T.zero + 1.4), z); lab(_('infini', 'infinity'), v ? _(3.75, 3.45) : _(8.6, 8.35), A.zl + (v ? .72 : .68), un(t, T.infini), P.vert, v ? .58 : .64); vec(v ? 4.75 : 9.85, A.zl + (v ? .72 : .68), v ? .8 : 1.2, 0, VL.G, un(t, T.infini), .17);
        /* the stone: far away first, then back to its start, then the whole climb */
        const rf = A.fin - .5, dep = dbt(2, 2) - .3, re = dbt(2, 3) + .3, w = seg(t, re, re + 5.2), r = t < dep ? L(1.0, rf, 1 - (1 - seg(t, s0 + .5, T.infini + .4)) ** 1.5) : t < re ? 1 : 1 + (A.fin + .6) * (1 - (1 - w) ** 1.45), dd = un(t, dep, .3), e0 = E(11);
        const nul = un(t, T.nul), ligne = t < T.nul - .2 ? 0 : seg(t, T.nul - .2, T.nul + .7); if (ligne > .01) D.ligne([[x(L(A.fin, 1, ligne)), A.zl], [x(A.fin), A.zl]], VL.M, .17, 1); lab(_('total = 0', 'total = 0'), v ? -.6 : -.9, A.zl + (v ? .72 : .68), nul, P.or, v ? .58 : .64);
        if (r < A.fin - .1) { if (t >= dep) G.barres(r, 0, 1, v ? .42 : .52); G.caillou(r, t < dep ? 1 - un(t, dep - .25, .3) : 1); }
        const ar = un(t, T.arret) * (1 - un(t, dep - .2, .3)); Dc.mot('v = 0', x(rf) + (v ? 0 : .2), A.Y + (v ? .72 : .82), v ? .6 : .72, ar, { c: VL.C, w: 780, bord: '#f7f9fd' });
        const n1 = un(t, dep + .4) * (1 - un(t, re)); D.big(Eg, x(1) + (v ? 1.45 : 1.75), y(-46), v ? .62 : .76, 0, { c: VL.G, w: 780 }); D.big(Ec, x(1) + (v ? .95 : 1.15), y(-20), v ? .62 : .76, n1, { c: VL.C, w: 780 }); D.big(Eg, x(1) - (v ? .92 : 1.12), y(-20), v ? .62 : .76, n1, { c: VL.G, w: 780 });
        /* the formula */
        const eq = un(t, T.egaler - .5), xe = v ? 2.2 : 5.1, sim = seg(t, T.simplifie - .1, T.simplifie + .5), ra = un(t, T.racine - .2), nm = un(t, T.nom - .1), m_x = { x: 'm', k: sim, c: '#d8322a' }; if (eq > .01) { const h = v ? 4.9 : 4.7, yc = v ? -1.35 : -.6, y1 = yc + (v ? 1.3 : 1.22), y2 = yc - (v ? 1.2 : 1.12); D.carte(xe, yc, v ? 6.9 : 9.6, h, eq);
          Dc.eq([c_('½'), m_x, c_('v²'), ' = ', { f: [['GM', m_x], 'R'] }], xe, y1, v ? .82 : .96, eq * (1 - nm)); lab(_('vitesse de libération', 'escape speed'), xe, y1 - (v ? .15 : .2), nm, P.bleu, v ? .58 : .72);
          D.plaque(xe, y2, v ? 6.3 : 8.9, v ? 1.95 : 1.95, '#fff3d6', ra, .2); Dc.eq([c_(vl), ' = ', { r: { f: ['2GM', 'R'] } }], xe, y2, v ? .84 : .98, ra); }
      });
    },

    3(t) {
      const v = D.v, al = scene(t, SC[3].t0), s0 = SC[3].t0; D.groupe(al, () => {
        const [wx, wy, ww, wh] = v ? [0, 3.0, 11.3, 5.2] : [-6.1, 0, 10.9, 8.1], [cx, cy, cw, ch] = v ? [0, -2.8, 11.3, 5.8] : [5.65, 0, 11.7, 8.1], b = [1, 2, 3].map(i => ez(seg(t, dbt(3, i) - (i > 1 ? .35 : .75), dbt(3, i) + (i > 1 ? .15 : -.25)))), k = [1 - b[0], b[0] * (1 - b[1]), b[1] * (1 - b[2]), b[2]], top = cy + ch / 2, gauche = cx - cw / 2;
        D.carte(cx, cy, cw, ch, 1);
        ciel(wx, wy, ww, wh, 1, () => {
          /* the Earth, and a stone that leaves for good */
          if (k[0] > .01) D.groupe(k[0], () => { const R = v ? 1.35 : 2.2, yc = v ? -.95 : -1.35, w = Math.max(0, t - T.onze3 + .3), h = mod(w, 2.7) * (v ? .9 : 1.25); Ph.astre('terre', 0, yc, R, { rot: 1.2 + .04 * Math.floor((t - s0) * 5) / 5, jour: 60 }); const y = yc + R + .2 + h, on = un(t, T.onze3 - .3); D.ball('#c9d0dc', 0, y, v ? .16 : .2, on); vec(0, y + .25, 0, v ? 1.2 : 1.6, '#5b8cff', on, .2); });
          /* a pebble and a truck, the same speed */
          if (k[1] > .01) D.groupe(k[1], () => { const R = 22, y0 = -wh / 2 + (v ? 1.0 : 1.3), xs = v ? [-3.4, 1.7] : [-3.0, 1.9], z = v ? .20 : .235, w = Math.max(0, t - T.camion - .5), h = w * w * .3 + w * .5, l = v ? 1.35 : 1.9, a = 1, c = 1, fa = un(t, T.caillou - .1), fc = un(t, T.camion - .1), qm = 1 - fc; D.big('?', xs[1], y0 + 4.15 * z + (v ? .8 : 1.0), v ? 1.0 : 1.3, qm, { c: '#ffffff', w: 800 }); Ph.astre('terre', 0, y0 - R, R, { rot: 1.2, lum: 0, incline: -.5 });
            D.ball('#c9d0dc', xs[0], y0 + .2 + h, v ? .17 : .21, a); if (h < .02) Dc.lab(_('caillou', 'pebble'), xs[0], y0 - .45, a, '#ffffff', .46); Dc.camion(xs[1], y0 + .02 + h, z, { al: c, ombre: 0, c: '#d8322a' }); vec(xs[0], y0 + .5 + h, 0, l, '#5b8cff', fa, .2); vec(xs[1], y0 + 4.15 * z + .1 + h, 0, l, '#5b8cff', fc, .2); });
          /* the same start, three directions */
          if (k[2] > .01) D.groupe(k[2], () => { const R = v ? .95 : 1.35, X = v ? -1.6 : -2.3, Y = v ? .1 : .3, w = Math.max(0, t - dbt(3, 2) - .1) * 78; Ph.astre('terre', X, Y, R, { rot: 1.2, jour: 60 }); [[90, '#ffd35c'], [42, '#ff8cc6'], [3, '#7fe0b0']].forEach(([a, c]) => { const Q = VL.fuite(a), n = Math.min(Q.length - 1, Math.floor(w)), S = Q.slice(0, n + 1).map(([p, q]) => [X + p * R, Y + q * R]); if (S.length > 1) D.ligne(S, c, .08, 1); const e = S[S.length - 1]; D.ball('#ffffff', e[0], e[1], v ? .13 : .16, 1); }); });
          /* a rocket that takes its time */
          if (k[3] > .01) D.groupe(k[3], () => { const w = Math.max(0, t - dbt(3, 3) - .2), h = .12 * w * w, z = v ? 2.6 : 3.7, y0 = -wh / 2 + (v ? .7 : .9), n = cl(h / 5.5), yr = y0 + z * .42 + .15 + Math.min(h, v ? .5 : .9), g = y0 - Math.max(0, h - (v ? .5 : .9)); D.groupe(1 - n, () => { Dc.ciel('jour', 1, { y: g }); Dc.collines(g, v ? .7 : 1.0); Dc.sol(g, 'herbe'); D.plaque(0, g + .08, 2.6, .18, '#8a93a8', 1, .05); }); Ph.fusee(0, yr, z, { feu: .55 + .45 * seg(w, 0, .8), t }); vec(v ? 1.0 : 1.35, yr, 0, v ? .55 : .7, '#1f55e0', un(t, T.lente), .18); lab(_('moteur allumé', 'engine on'), v ? -3.4 : -3.2, v ? -.2 : .3, un(t, T.moteur - .2), P.rose, v ? .46 : .52); });
        });
        /* on the sheet: the calculation */
        if (k[0] > .01) D.groupe(k[0], () => {
          Dc.eq([c_(vl), ' = ', { r: { f: ['2GM', 'R'] } }], cx, top - (v ? 1.05 : 1.35), v ? .70 : .86, 1);
          Dc.eq([' = ', { r: { f: [['2 × ', nb(6.67, 2), ' × 10⁻¹¹ × ', nb(5.97, 2), ' × 10²⁴'], [nb(6.38, 2), ' × 10⁶']] } }], cx - .15, top - (v ? 2.6 : 3.55), v ? .50 : .56, un(t, T.terre)); const o = un(t, T.onze3); D.big(kms(11.2, 1), cx, top - (v ? 4.05 : 5.5), v ? 1.05 : 1.3, o, { c: VL.C, w: 800 }); D.big(q_(40000, 0, 'km/h'), cx, top - (v ? 5.05 : 6.95), v ? .56 : .66, un(t, T.onze3 + 1.1), { c: GREY, w: 700 });
        });
        if (k[1] > .01) D.groupe(k[1], () => {
          const xs = [cx - cw * .23, cx + cw * .23], a = [1, 1], b2 = [1, un(t, T.camion)], y0 = cy - ch / 2 + (v ? .95 : 1.2), H = v ? 2.35 : 3.8, z = v ? .52 : .62; [[_('caillou, 1 kg', 'pebble, 1 kg'), q_(62.4, 1, 'MJ'), .04], [_('camion, 10 t', 'truck, 10 t'), q_(624000, 0, 'MJ'), H]].forEach(([m, e, h], i) => { D.big(m, xs[i], y0 - (v ? .45 : .55), z, a[i], { w: 700 }); D.big(kms(11.2, 1), xs[i], top - (v ? .62 : .75), v ? .62 : .76, b2[i], { c: VL.C, w: 780 }); if (i) D.big('?', xs[i], top - (v ? .62 : .75), v ? .8 : 1.0, 1 - b2[i], { c: VL.C, w: 800 }); const g = ez(seg(t, T.camion + .9, T.camion + 2.0)) * (i ? 1 : 1); D.plaque(xs[i], y0 + h * g / 2, v ? 2.0 : 2.6, Math.max(.03, h * g), VL.M, a[i] * cl(g * 6), .04); D.big(e, xs[i], y0 + h * g + (v ? .38 : .45), v ? .52 : .62, a[i] * cl(g * 3 - 1.4), { c: sombre(VL.M, .12), w: 740 }); });
          D.ligne([[gauche + .6, y0], [gauche + cw - .6, y0]], INK, .06, 1); D.big('=', cx, top - (v ? .62 : .75), v ? .7 : .85, b2[1], { w: 800 });
        });
        if (k[2] > .01) D.groupe(k[2], () => {
          const dy = v ? 1.15 : 1.55, y1 = top - (v ? .95 : 1.3); [[90, '#d99a00'], [42, '#c9187a'], [3, '#12884f']].forEach(([a, c], i) => { const y = y1 - i * dy, l = v ? .85 : 1.1, o = un(t, dbt(3, 2) + .4 + i * .5), X = gauche + (v ? 1.35 : 1.6); vec(X - Math.cos(rad(a)) * l / 2, y - Math.sin(rad(a)) * l / 2, Math.cos(rad(a)) * l, Math.sin(rad(a)) * l, c, o, .2); D.big(kms(11.2, 1), X + (v ? 1.0 : 1.2), y, v ? .56 : .68, o, { al: 'left', c: VL.C, w: 760 }); D.big(q_(62.4, 1, 'MJ'), gauche + cw - (v ? .7 : .8), y, v ? .56 : .68, o * un(t, T.fleche - 1.6 + i * .2), { al: 'right', c: sombre(VL.M, .1), w: 760 }); });
          D.big(_('la même énergie pour 1 kg', 'the same energy for 1 kg'), cx, cy - ch / 2 + (v ? 1.5 : 2.0), v ? .52 : .62, un(t, T.fleche - .3), { w: 700 }); D.big(_('sans direction', 'no direction'), cx, cy - ch / 2 + (v ? .75 : 1.1), v ? .50 : .58, un(t, T.fleche), { w: 650, c: GREY });
        });
        if (k[3] > .01) D.groupe(k[3], () => {
          /* the total climbs while the engine works */
          const yb = cy - ch / 2 + (v ? .75 : 1.0), H = v ? 3.7 : 5.3, X = v ? -1.6 : cx - 1.5, w = v ? 1.9 : 2.3, e = seg(t, T.moteur - .3, SC[4].t0 - .2) ** .9 * .82; D.plaque(X, yb + H / 2, w, H, '#eef1f7', 1, .05); D.plaque(X, yb + H * e / 2, w, Math.max(.05, H * e), VL.M, 1, .05); D.ligne([[X - w / 2 - .25, yb + H], [X + w / 2 + .25, yb + H]], VL.G, .10, 1); D.ligne([[X - w / 2 - .25, yb], [X + w / 2 + .25, yb]], INK, .07, 1);
          D.big('0', X - w / 2 - .6, yb + H, v ? .6 : .72, 1, { w: 760 }); D.big(_('libre', 'free'), X + w / 2 + .55, yb + H, v ? .6 : .72, 1, { al: 'left', c: VL.G, w: 760 }); D.big(q_(-62.4, 1, 'MJ'), X + w / 2 + .55, yb + .12, v ? .54 : .64, 1, { al: 'left', w: 720 }); D.big(_('total de 1 kg', 'total for 1 kg'), X, yb + H + (v ? .55 : .7), v ? .5 : .6, 1, { c: sombre(VL.M, .1), w: 740 });
          const mo = un(t, T.moteur); if (mo > .01) { vec(X + w / 2 + (v ? 1.0 : 1.3), yb + H * e * .5 - (v ? .1 : .2) + .35, 0, v ? 1.1 : 1.5, VL.P, mo, .22); D.big(_('énergie du moteur', 'engine’s energy'), X + w / 2 + (v ? 1.5 : 1.95), yb + H * e * .5 + (v ? .75 : .85), v ? .42 : .46, mo, { al: 'left', c: VL.P, w: 700 }); }
        });
      });
    },

    4(t) {
      const v = D.v, al = scene(t, SC[4].t0), s0 = SC[4].t0, d = ez(seg(t, dbt(4, 3) - .3, dbt(4, 3) + .3)); D.groupe(al, () => {
        Dc.ciel('espace');
        if (d < .99) D.groupe(1 - d, () => {
          const rot = 1.2 + .10 * Math.floor((t - s0) * 6) / 6, yw = v ? 1.15 : -.55, W = v ? [['lune', -4.25, 1.15, .5, 2.4, T.lune, _('Lune', 'Moon')], ['mars', -1.35, 1.15, .8, 5.0, T.mars, 'Mars'], ['terre', 2.9, 1.15, 1.25, 11.2, dbt(4, 1) - .4, _('Terre', 'Earth')], ['jupiter', -2.7, -2.95, 1.35, 60, T.jupiter, 'Jupiter']] : [['lune', -9.6, yw, .62, 2.4, T.lune, _('Lune', 'Moon')], ['mars', -6.2, yw, 1.0, 5.0, T.mars, 'Mars'], ['terre', -1.7, yw, 1.55, 11.2, dbt(4, 1) - .4, _('Terre', 'Earth')], ['jupiter', 4.2, yw, 2.15, 60, T.jupiter, 'Jupiter']];
          for (const [n, x, y, r, sp, ta, nom] of W) { const o = un(t, ta), k = cl((t - ta) / 1.6); Ph.astre(n, x, y, r, { rot, jour: 60 }); if (k > 0 && k < 1) { D.ball('#ffffff', x, y + r + 1.7 * (1 - (1 - k) ** 1.6), .09, 1 - k); } D.big(nom, x, v ? (y > 0 ? -.55 : -4.65) : -2.95, v ? .46 : .56, 1, { c: '#cfd8ee', w: 650 }); D.big(kms(sp, sp > 50 ? 0 : 1), x, v ? (y > 0 ? -1.15 : -5.25) : -3.62, v ? .50 : .62, o, { c: '#ffffff', w: 780 }); }
          const so = un(t, T.soleil4 - .3), xs = v ? 7.1 : 15.0, ys = v ? -4.1 : yw, rs = v ? 3.95 : 6.2; Ph.astre('soleil', L(xs + (v ? 3 : 4), xs, ez(so)), ys, rs, { rot: 1, halo: 1.12, al: so }); D.big(_('Soleil', 'Sun'), v ? 4.45 : 10.35, ys + (v ? .55 : .5), v ? .46 : .56, so, { c: INK, w: 700, note: false }); D.big(kms(618, 0), v ? 4.45 : 10.35, ys - (v ? .1 : .25), v ? .47 : .56, un(t, T.soleil4 + .5), { c: INK, w: 800, note: false });
          /* what the formula says */
          const X = 0, Y = v ? 4.35 : 2.78, km = bump(t, T.masse - .2, T.masse + 1.6), kr = bump(t, T.rayon4 - .2, T.rayon4 + 1.8), z = v ? .82 : .9; D.carte(X, Y + (v ? .05 : .05), v ? 6.6 : 7.8, v ? 2.4 : 2.6, 1); Dc.eq([c_(vl), ' = ', { r: { f: [['2G', { t: 'M', c: km > .02 ? VL.P : INK, z: 1 + .22 * km }], { t: 'R', c: kr > .02 ? VL.G : INK, z: 1 + .22 * kr }] } }], X, Y, z, 1);
          D.big(_('tailles non à l’échelle', 'sizes not to scale'), v ? -2.7 : -9.0, v ? -6.0 + .1 : 3.95, .36, 0, { c: '#9fb0d8', w: 600 });
        });
        if (d > .01) D.groupe(d, () => {
          /* Deimos, a bike and a ramp */
          const Xd = v ? -.4 : -1.2, Yd = v ? -9.6 : -10.6, R = v ? 7.2 : 8.6, sh = 5, li = .45, bo = a => { const f = 1 + (VL.bord(a, sh) - 1) * li; return [Xd + R * f * Math.cos(a), Yd + R * f * Math.sin(a)]; }, a0 = rad(v ? 122 : 124), a1 = rad(v ? 84 : 79), tj = T.tremplin - .1, k = seg(t, dbt(4, 3) - .2, tj) ** 1.15, a = L(a0, a1, k), z = v ? 1.05 : 1.35, w = Math.max(0, t - tj), P0 = bo(a1), tg = [Math.cos(rad(v ? 40 : 30)), Math.sin(rad(v ? 40 : 30))];
          Ph.astre('mars', v ? -3.3 : -7.4, v ? 2.7 : 1.5, v ? 1.9 : 2.5, { rot: 1, jour: 40 }); D.big('Mars', v ? -3.3 : -7.4, v ? .3 : -1.45, v ? .46 : .54, 1, { c: '#ffd9c2', w: 650 }); VL.roc(Xd, Yd, R, { g: sh, lisse: li, c: ['#b39c84', '#463b31'], n: 40 });
          /* the ramp */
          const q = bo(a1), qa = bo(a1 + .13), e = [q[0] + (v ? .35 : .5), q[1] + (v ? .75 : .95)]; D.ligne([qa, e, [e[0], q[1] - .25]], '#e8b84a', .05, 1, { ferme: 1, plein: '#e8b84a' }); D.ligne([qa, e], '#fff0c0', .09, 1);
          const g = cl((k - .86) / .14), sol = bo(a), pos = w > 0 ? [e[0] + tg[0] * 3.1 * w, e[1] + tg[1] * 3.1 * w] : mix(sol, e, g), ang = w > 0 ? rad(v ? 40 : 30) - .25 * w : L(a - Math.PI / 2, rad(v ? 40 : 30), g), dd = (k * 9 + w * 2.4) * 2; if (w > .05) D.ligne([e, pos], '#ffd35c', .06, .8, { tirets: 1 });
          D.tourne(pos[0], pos[1], ang, () => { const A = -dd / 2.6, F = [[-.02 + .17 * Math.cos(A), .28 + .17 * Math.sin(A) - .05], [-.02 - .17 * Math.cos(A), .28 - .17 * Math.sin(A) - .05]]; Dc.plume(pos[0], pos[1], z, {}, (gg, p) => Dc.velo_(gg, p, { d: dd, c: '#d8322a' })); Dc.astronaute(pos[0], pos[1], z, { ombre: 0, hanche: [-.20, .99], pose: { t: 40, te: -28 }, mains: [[.44, .95], [.43, .95]], pieds: F, coude: -1 }); });
          lab(q_(20, 0, 'km/h'), v ? 2.9 : 1.6, v ? 3.4 : 2.9, un(t, T.velo), P.bleu, v ? .66 : .8); lab(_('Déimos', 'Deimos'), v ? -.4 : -1.2, v ? -4.7 : -3.4, 1, '#ffffff', v ? .54 : .6); lab(_('il ne reviendra pas', 'it will not come back'), v ? 1.6 : 6.6, v ? 4.75 : -2.9, un(t, tj + 1.3), P.rose, v ? .52 : .56);
        });
      });
    },

    5(t) {
      const v = D.v, al = scene(t, SC[5].t0), s0 = SC[5].t0; D.groupe(al, () => {
        const [wx, wy, ww, wh] = v ? [0, 3.35, 11.3, 4.5] : [-7.0, 0, 9.0, 8.1], [cx, cy, cw, ch] = v ? [0, -2.45, 11.3, 6.5] : [4.75, 0, 13.5, 8.1], R = v ? .95 : 1.6, ro = v ? 1.42 : 2.3, X = v ? -1.6 : -1.1, Y = v ? .15 : -.2, td = T.racine5 - .2, om = v ? 46 : 40, a = 90 - om * (t - td), f = Math.max(0, t - td), Q = Ph.tir(1.4146, 0, 1), db = ez(seg(t, T.double - .1, T.double + 1.3)); D.carte(cx, cy, cw, ch, 1);
        ciel(wx, wy, ww, wh, 1, () => {
          Ph.astre('terre', X, Y, R, { rot: 1.2, jour: 60 }); const et = un(t, T.etape - .1); Ph.chemin(X, Y, ro, .85, { c: '#eaf0ff' }); if (et > .01) Ph.chemin(X, Y, ro, et, { c: '#ffd35c', w: .13, plein: 1 });
          const p = Ph.tour(X, Y, ro, a, -1), l = (v ? 1.0 : 1.4); Ph.station(p.x, p.y, v ? 1.0 : 1.35, { rot: rad(a - 90) }); if (f <= 0) vec(p.x + p.t[0] * .35, p.y + p.t[1] * .35, p.t[0] * l, p.t[1] * l, '#5b8cff', un(t, T.tourne - .3), .18);
          if (f > 0) { const w = Math.min(.9, f * om / 360), e = Ph.trace(Q, X, Y, ro, w, '#ff8cc6', 1, { w: .09 }), e2 = Ph.enVol(Q, w + .01), n = Math.hypot(X + e2[0] * ro - e[0], Y + e2[1] * ro - e[1]) || 1, u = [(X + e2[0] * ro - e[0]) / n, (Y + e2[1] * ro - e[1]) / n]; VL.sonde(e[0], e[1], v ? .85 : 1.1, { rot: Math.atan2(u[1], u[0]), feu: bump(t, td, td + 1.0) }); }
          lab(kms(7.66, 2), v ? 3.6 : -1.1, v ? 1.55 : 3.4, un(t, T.tourne), '#ffffff', v ? .5 : .56); lab(_('étape', 'stop'), X, Y - ro - (v ? -.02 : .45), et, P.or, v ? .46 : .52);
        });
        /* the energies of 1 kg on this orbit, in parts of 29,4 MJ */
        const p = v ? .86 : 1.06, yb = v ? -2.62 : -.35, wb = v ? 9.6 : 11.2, xb = cx + .2, l = v ? 1.7 : 2.1, xc = xb - wb / 2 + wb / 3 * 1.5, manque = un(t, T.moitie) * (1 - db);
        VL.barres(xb, yb, wb, p, [[-2, VL.G, Eg, nb(-58.7, 1)], [1 + db, VL.C, Ec, db > .98 ? nb(58.7, 1) : ''], [-(1 - db), VL.M, db > .98 ? '' : Em, db < .02 ? nb(-29.4, 1) : '']], 1, { l, size: v ? .58 : .7, sb: v ? .46 : .54 }); D.big(_('MJ pour 1 kg', 'MJ for 1 kg'), cx - cw / 2 + (v ? 1.45 : 1.75), cy - ch / 2 + .42, v ? .40 : .46, 1, { c: GREY, w: 620 });
        D.big(nb(29.4, 1), xc, yb + p / 2, v ? .46 : .54, 1 - cl(db * 4), { c: '#fff', w: 760, note: false }); if (manque > .01) { D.ligne([[xc - l / 2, yb + p], [xc - l / 2, yb + 2 * p], [xc + l / 2, yb + 2 * p], [xc + l / 2, yb + p]], VL.C, .07, manque, { tirets: 1 }); D.big('?', xc, yb + 1.5 * p, v ? .6 : .74, manque * (t > T.zero5 - .3 ? 1 : 0), { c: VL.C, w: 800 }); }
        const z0 = un(t, T.double + 1.2); lab(_('total = 0', 'total = 0'), xb - wb / 2 + wb / 3 * 2.5, yb - (v ? .62 : .75), z0, P.or, v ? .5 : .58);
        /* the speeds */
        const y = cy + ch / 2 - (v ? .7 : .85), x0 = v ? -3.6 : cx - 4.3, x1 = v ? 3.5 : cx + 4.0, ra = un(t, T.racine5); D.big(kms(7.66, 2), x0, y, v ? .60 : .76, 1, { c: VL.C, w: 780 }); D.arrow(x0 + (v ? 1.6 : 2.05), y - .05, x1 - (v ? 1.95 : 2.35), y - .05, ra, INK, .07); D.big('× √2', (x0 + x1) / 2, y + (v ? .38 : .45), v ? .5 : .62, ra, { w: 760 }); D.big(kms(10.8, 1), x1, y, v ? .66 : .84, un(t, T.racine5 + 1.0), { c: VL.C, w: 800 }); lab('+ ' + kms(3.2, 1), x1, y - (v ? .82 : 1.0), un(t, T.manque), P.rose, v ? .5 : .6);
      });
    },

    6(t) {
      const v = D.v, al = scene(t, SC[6].t0), s0 = SC[6].t0, k2 = ez(seg(t, dbt(6, 2) - .3, dbt(6, 2) + .2)), k3 = ez(seg(t, dbt(6, 3) - .3, dbt(6, 3) + .2)); D.groupe(al, () => {
        if (k2 < .99) D.groupe(1 - k2, () => {
          /* the total is above zero: the line never meets the curve */
          const G = papier(v, v ? { zl: 1.45, H: 4.5 } : { zl: .75, H: 3.3 }), { A, x, y } = G; G.fond(); const e = E(15), t1 = T.quinze - .3, t2 = dbt(6, 1) - .3, fin = A.fin - (v ? .75 : .8), rr = t < t2 ? L(1.05, v ? 2.1 : 2.3, 1 - (1 - seg(t, t1, t2)) ** 1.3) : L(v ? 2.1 : 2.3, fin, seg(t, t2 + .2, T.dixkm + .1) ** .9), on = un(t, t1 - .2);
          G.total(e, 1, A.fin, on); lab(_('total', 'total'), x(1) - (v ? 1.2 : 1.55), y(e) - (v ? .35 : .1), on, P.or, v ? .54 : .6); G.barres(rr, e, on, v ? .34 : .42);
          const vit = Math.sqrt(2 * (e + VL.E0 / rr)), l = vit * (v ? .095 : .13), zs = v ? 1.0 : 1.3, X = x(rr) + (v ? .1 : .2); vec(X + zs * .5, A.Y, l, 0, VL.C, on, .2); VL.sonde(X, A.Y, zs, { rot: Math.PI, al: on });
          Dc.mot(kms(15, 0), x(1) + (v ? 1.45 : 2.45), A.Y + (v ? .95 : 1.05), v ? .56 : .66, un(t, T.quinze) * (1 - un(t, T.dixkm)), { c: VL.C, w: 780, bord: '#f7f9fd' }); const ar = un(t, T.arreter); lab(_('ne touche jamais la courbe', 'never touches the curve'), v ? 1.4 : 3.2, y(e) - (v ? .75 : .72), ar * (1 - un(t, T.dixkm - .1)), P.or, v ? .46 : .54);
          D.big('?', x(fin) + (v ? .2 : .3), A.Y + (v ? .95 : 1.1), v ? .9 : 1.1, un(t, T.arreter) * (1 - un(t, dbt(6, 1))), { c: VL.C, w: 800 }); const dx = un(t, T.dixkm); Dc.mot(kms(10, 0), x(fin) - (v ? .3 : .1), A.Y + (v ? 1.0 : 1.15), v ? .8 : .98, dx, { c: VL.C, w: 800, bord: '#f7f9fd' });
          const no = un(t, T.dixkm + .9); if (no > .01) { const xn = v ? -.2 : 2.7, yn = v ? -1.9 : -1.05; D.big(nb(15, 0) + ' − ' + nb(11.2, 1) + ' = ' + nb(3.8, 1), xn, yn, v ? .58 : .7, no, { c: GREY, w: 700 }); D.ligne([[xn - (v ? 1.9 : 2.3), yn - .02], [xn + (v ? 1.9 : 2.3), yn + .02]], '#d8322a', .09, no * un(t, T.dixkm + 1.4)); }
        });
        if (k2 > .01 && k3 < .99) D.groupe(k2 * (1 - k3), () => {
          /* the squares of the speeds, drawn to scale */
          D.carte(0, 0, v ? 11.55 : 23.3, v ? 11.5 : 8.35, 1, '#f7f9fd'); const u = v ? .222 : .36, W = [[15, '#5b8cff', 225], [11.2, '#e0b54a', 125], [10, '#2f66e8', 100]], ga = v ? .92 : 1.75, tot = 36.2 * u + 2 * ga, yb = v ? -2.4 : -3.05; let X = -tot / 2;
          Dc.eq([c_('½v²'), ' − ', m_('½' + vl + '²'), ' = ', c_('½' + _('v~loin~', 'v~far~') + '²')], 0, v ? 3.6 : 3.45, v ? .66 : .78, un(t, T.energies - .3));
          W.forEach(([n, c, q], i) => { const a = un(t, T.carre - .5 + i * .75), w = n * u, m = X + w / 2; if (a > .01) { D.plaque(m, yb + w / 2, w * (.6 + .4 * a), w * (.6 + .4 * a), c, a, .04); D.big(nb(q, 0), m, yb + w / 2, v ? .78 : 1.05, a, { c: i === 1 ? '#4a3300' : '#fff', w: 800, note: false }); } D.big(kms(n, n % 1 ? 1 : 0), m, yb - (v ? .5 : .55), v ? .47 : .62, un(t, T.energies + i * .15), { c: i === 1 ? VL.M : VL.C, w: 760 }); if (i < 2) D.big(i ? '=' : '−', X + w + ga / 2, yb + 1.0, v ? .9 : 1.2, un(t, T.carre + i * .75), { w: 800 }); X += w + ga; });
        });
        if (k3 > .01) D.groupe(k3, () => {
          /* the Sun holds everything too: the path crosses the whole picture */
          Dc.ciel('espace'); const S = v ? [-2.3, -1.6] : [-6.3, -3.2], R = v ? 1.3 : 1.95, ro = v ? 3.5 : 4.7, R_ = [Math.cos(rad(120)), Math.sin(rad(120))], N_ = [R_[1], -R_[0]], pt = (a, b) => [S[0] + (a * N_[0] + b * R_[0]) * ro, S[1] + (a * N_[1] + b * R_[1]) * ro], q = v ? .068 : .082, f = Math.max(0, t - T.quarante - .35) * (v ? 62 : 74);
          Ph.astre('soleil', S[0], S[1], R, { rot: 1 + .02 * Math.floor((t - s0) * 4), halo: 1.35 }); D.big(_('Soleil', 'Sun'), S[0], S[1], v ? .5 : .66, 1, { c: INK, w: 750, note: false }); Ph.chemin(S[0], S[1], ro, .7, { c: '#eaf0ff' }); const Q = VL.fuite(0), n = Math.min(Q.length - 1, Math.floor(f)), Z = Q.slice(0, n + 1).map(([a, b]) => pt(a, b)); if (Z.length > 1) D.ligne(Z, '#ff8cc6', .10, 1);
          const P0 = pt(0, 1), o = v ? .55 : .75, a30 = un(t, dbt(6, 3) + .5), a12 = un(t, T.quarante - .1), B = [P0[0] + R_[0] * o, P0[1] + R_[1] * o], M_ = [B[0] + N_[0] * 30 * q, B[1] + N_[1] * 30 * q]; Ph.astre('terre', P0[0], P0[1], v ? .42 : .6, { rot: 1.2, jour: 300 }); vec(B[0], B[1], N_[0] * 30 * q, N_[1] * 30 * q, '#5b8cff', a30, .24); vec(M_[0], M_[1], N_[0] * 12 * q, N_[1] * 12 * q, '#ff8cc6', a12, .24);
          lab(_('Terre : 30 km/s', 'Earth: 30 km/s'), v ? -3.4 : B[0] + .2, B[1] + (v ? 1.9 : 2.1), a30, P.bleu, v ? .5 : .6); lab('+ ' + kms(12, 0), M_[0] + (v ? 2.9 : 3.5), M_[1] + (v ? .2 : .5), a12, P.rose, v ? .5 : .6);
          lab(_('pour fuir le Soleil : 42 km/s', 'to escape the Sun: 42 km/s'), v ? 0 : 5.4, v ? -4.5 : -2.6, un(t, T.quarante), '#ffffff', v ? .58 : .68);
          const e = Z[Z.length - 1], e2 = Z[Math.max(0, Z.length - 6)]; if (f > 0) VL.sonde(e[0], e[1], v ? .8 : 1.1, { rot: Z.length > 6 ? Math.atan2(e[1] - e2[1], e[0] - e2[0]) : rad(30) });
        });
      });
    },

    7(t) {
      const v = D.v, al = scene(t, SC[7].t0), s0 = SC[7].t0; D.groupe(al, () => {
        const [wx, wy, ww, wh] = v ? [0, 3.0, 11.3, 5.2] : [-6.1, 0, 10.9, 8.1], [cx, cy, cw, ch] = v ? [0, -2.8, 11.3, 5.8] : [5.65, 0, 11.7, 8.1], k = ez(seg(t, dbt(7, 3) - .35, dbt(7, 3) + .15)), y0 = -wh / 2 + (v ? .9 : 1.35), ht = wh / 2 - y0, tk = T.chaud, ch_ = ez(seg(t, tk - .2, tk + 1.0)), ph = .56 * (t - s0) + .44 * Math.max(0, t - tk - .4), kv = L(.56, 1, ch_), refl = (a, b, w) => { const m = mod(a + b, 2 * w); return m < w ? m : 2 * w - m; };
        const V = [.18, .24, .29, .33, .37, .40, .43, .46, .49, .52, .55, .58, .61, .65, .69, .74, .79, .85, .92, 1.0, 1.12, 1.3], N = V.length, vide = k => T.atmosphere - .4 + k / N * (SC[7].beats[3].t0 - T.atmosphere - .2), ordre = i => (i * 13 + 5) % N;
        D.carte(cx, cy, cw, ch, 1);
        ciel(wx, wy, ww, wh, 1, () => {
          if (k < .99) D.groupe(1 - k, () => {
            const R = 16; Ph.astre('lune', 0, y0 - R, R, { rot: .6, lum: 0, incline: -.35 }); const u = v ? 1.7 : 2.3, r = v ? .11 : .14;
            V.forEach((sp, i) => { const a = hasard(i + 3) * 6.283, W = ww - .7, H = ht - .75, X = -W / 2 + refl(hasard(i + 60) * W * 2, Math.cos(a) * sp * u * ph, W), Y0 = y0 + .35 + refl(hasard(i + 90) * H * 2, Math.sin(a) * sp * u * ph, H), tv = vide(ordre(i)), w = Math.max(0, t - tv), Y = Y0 + 4.5 * w * w + w * .5; if (Y > wh / 2 + .5) return;
              /* the direction it goes now, mirrored like its path */
              const mx = mod(hasard(i + 60) * W * 2 + Math.cos(a) * sp * u * ph, 2 * W) < W ? 1 : -1, my = mod(hasard(i + 90) * H * 2 + Math.sin(a) * sp * u * ph, 2 * H) < H ? 1 : -1, l = sp * kv * (v ? .95 : 1.25), fl = un(t, T.sens - .3 + i * .02) * (1 - un(t, T.seuil7 - .3)); if (fl > .01 && i % 2 === 0) D.arrow(X, Y, X + Math.cos(a) * mx * l, Y + Math.sin(a) * my * l, fl, '#ffd35c', .045); VL.azote(X, Y, r, i + ph * (1 + i % 3), 1, w > 0 ? '#ff8cc6' : '#5b8cff'); });
            /* the rare ones: fast enough to leave */
            const f = t - T.seuil7 + .3; if (f > 0) { const q = f * (v ? 1.5 : 2.2), X = (v ? -2.6 : -2.8) + q * .62, Y = y0 + .8 + q * .95; if (Y < wh / 2 + .6) { D.ligne([[(v ? -2.6 : -2.8), y0 + .8], [X, Y]], '#ff8cc6', .05, .7, { tirets: 1 }); VL.azote(X, Y, r * 1.25, f * 4, 1, '#ff8cc6'); vec(X + .1, Y + .15, v ? .75 : 1.0, v ? 1.15 : 1.5, '#ff8cc6', 1, .17); } }
            const at_ = un(t, dbt(7, 2) + .1), mx_ = at_ > .5 ? .4 : 0, mi = Math.min(4, 1 + Math.floor(3.999 * seg(t, T.atmosphere - .4, dbt(7, 3) - .5))); lab(at_ > .5 ? (LG === 'en' ? mi + ' billion year' + (mi > 1 ? 's' : '') : mi + (mi > 1 ? ' milliards d’années' : ' milliard d’années')) : ch_ > .5 ? _('jour : 120 °C', 'day: 120 °C') : _('nuit : −130 °C', 'night: −130 °C'), (v ? -3.1 : -2.6) + mx_, wh / 2 - (v ? .55 : .65), 1, at_ > .5 ? P.or : ch_ > .5 ? P.orange : P.bleu, v ? .48 : .56); lab(_('Lune', 'Moon'), v ? 4.4 : 4.1, y0 - (v ? .5 : .75), 1, '#ffffff', v ? .46 : .54);
          });
          if (k > .01) D.groupe(k, () => {
            const R = 18, u3 = Math.max(0, t - dbt(7, 3)); Ph.astre('terre', 0, y0 - .1 - R, R, { rot: 1.2, lum: 0, incline: -.5 }); const g = D.g, Y1 = D.Y(y0 - .3), Y2 = D.Y(y0 + (v ? 1.6 : 2.4)), q = g.createLinearGradient(0, Y1, 0, Y2); q.addColorStop(0, 'rgba(120,180,255,.55)'); q.addColorStop(1, 'rgba(120,180,255,0)'); g.fillStyle = q; g.fillRect(D.X(-ww / 2), Y2, ww * D.u, Y1 - Y2);
            for (let i = 0; i < 26; i++) { const a = hasard(i + 3) * 6.283, W = ww - .6, H = v ? 1.0 : 1.6, sp = .35 + .5 * hasard(i + 8), X = -W / 2 + refl(hasard(i + 61) * W * 2, Math.cos(a) * sp * u3 * 1.3, W), Y = y0 + .1 + refl(hasard(i + 91) * H * 2, Math.sin(a) * sp * u3 * 1.3, H); VL.azote(X, Y, v ? .10 : .125, i + u3, 1); }
            const h = un(t, T.hydrogene - .5); for (let i = 0; i < 12; i++) { const p = mod(u3 * (.22 + .1 * hasard(i)) + hasard(i + 30), 1), X = -ww / 2 + .6 + hasard(i + 12) * (ww - 1.2) + p * .8 * (hasard(i + 70) - .5), Y = y0 + .9 + p * (ht - .3); D.ball('#ffe08a', X, Y, v ? .075 : .095, h * cl(p * 5) * cl((1 - p) * 5)); }
            lab(_('azote', 'nitrogen'), v ? -3.9 : -3.9, y0 + (v ? 1.55 : 2.15), un(t, T.garde), P.bleu, v ? .46 : .54); lab(_('hydrogène', 'hydrogen'), v ? 3.4 : 3.3, wh / 2 - (v ? .55 : .7), h, P.or, v ? .46 : .54); lab(_('Terre', 'Earth'), v ? 4.4 : 4.1, y0 - (v ? .5 : .75), 1, '#ffffff', v ? .46 : .54);
          });
        });
        /* the speeds on a line: each dot is one molecule */
        const max = L(3, 13, k), gx = cx - cw / 2 + (v ? .8 : 1.0), gw = cw - (v ? 1.9 : 2.3), px = n => gx + n / max * gw, yb = cy - (v ? 1.45 : 1.75), rd = v ? .13 : .17; D.arrow(gx - .1, yb, gx + gw + .5, yb, 1, INK, .07);
        for (const n of k < .5 ? [0, 1, 2, 3] : [0, 4, 8, 12]) { const a = k < .5 ? 1 - 2 * k : 2 * k - 1; D.ligne([[px(n), yb - .12], [px(n), yb + .12]], INK, .06, a); D.big(nb(n, 0), px(n), yb - (v ? .42 : .5), v ? .46 : .54, a, { w: 650 }); }
        D.big(_('vitesse des molécules (km/s)', 'speed of the molecules (km/s)'), cx, cy - ch / 2 + (v ? .42 : .6), v ? .46 : .54, 1, { c: GREY, w: 650 });
        const pile = {}, seuil = L(2.37, 11.2, k); if (k < .5) V.forEach((sp, i) => { const s_ = sp * kv, b = Math.round(s_ / .115), n = pile[b] = (pile[b] || 0) + 1, w = Math.max(0, t - vide(ordre(i))); D.ball(w > 0 ? '#ff8cc6' : '#5b8cff', px(s_ + w * 1.6), yb + rd + (n - 1) * rd * 2.05 + .04, rd, (1 - 2 * k) * (1 - cl(w * 1.4))); });
        else { const a = 2 * k - 1; for (let i = 0; i < 16; i++) { const b = .35 + .17 * (i % 4), n = Math.floor(i / 4); D.ball('#5b8cff', px(b) + .0, yb + rd + n * rd * 2.05 + .04, rd, a); } const H = [2.2, 3.1, 3.9, 4.6, 5.2, 5.9, 6.7, 7.7, 9.0]; H.forEach((sp, i) => D.ball('#e8a800', px(sp), yb + rd + .04, rd * .85, a * un(t, T.hydrogene - .4 + i * .05))); const f = Math.max(0, t - T.hydrogene - .3), q = mod(f, 1.8); D.ball('#e8a800', px(L(9.8, 12.8, cl(q / 1.3))), yb + rd + .04, rd * .85, f > 0 ? cl(q * 5) * cl((1.8 - q) * 3) : 0); lab(_('azote', 'nitrogen'), px(.9) + (v ? .25 : .3), yb + (v ? 1.65 : 2.1), a * un(t, T.garde), P.bleu, v ? .44 : .52); lab(_('hydrogène', 'hydrogen'), px(5.6), yb + (v ? .95 : 1.15), a * un(t, T.hydrogene), P.or, v ? .44 : .52); lab(_('3 kg chaque seconde', '3 kg every second'), cx + (v ? .3 : .4), cy + ch / 2 - (v ? .62 : .95), un(t, T.hydrogene + .2), P.or, v ? .54 : .64); }
        /* the average, and the speed of no return */
        const am = un(t, T.azote) * (1 - un(t, dbt(7, 2))), se = un(t, T.seuil7 - .1) * (k > .02 && k < .98 ? 0 : 1); D.ligne([[px(.59), yb + .1], [px(.59), yb + (v ? 2.2 : 3.1)]], '#1f55e0', .06, am, { tirets: 1 }); lab(_('moyenne : ', 'average: ') + nb(.6, 1), px(.59) + (v ? .4 : .2), yb + (v ? 2.55 : 3.5), am, P.bleu, v ? .48 : .56);
        D.ligne([[px(seuil), yb - .1], [px(seuil), yb + (v ? 2.2 : 3.1)]], '#c9187a', .09, se); lab(_('libération : ', 'escape: ') + nb(seuil, 1), px(seuil) - (k > .5 ? (v ? .75 : .95) : (v ? .55 : .35)), yb + (v ? 2.55 : 3.5), se * (k > .5 ? un(t, dbt(7, 3) + .4) : 1), P.rose, v ? .48 : .56);
        const f = t - T.seuil7 + .3; if (f > 0 && k < .02) D.ball('#ff8cc6', px(Math.min(2.72, .9 + f * 2.4)), yb + rd + .04 + Math.max(0, t - T.evade) * 1.6, rd * 1.15, 1 - cl((t - T.evade - .8) * 2));
        const vd = un(t, dbt(7, 3) - .9) * (1 - k); lab(_('plus d’air', 'no air left'), cx - (v ? 0 : .3), yb + (v ? 1.2 : 1.5), vd, '#ffffff', v ? .6 : .7);
      });
    },

    8(t) {
      const v = D.v, al = scene(t, SC[8].t0), s0 = SC[8].t0, k2 = ez(seg(t, dbt(8, 2) + .05, dbt(8, 2) + .5)), k3 = ez(seg(t, dbt(8, 3) - .3, dbt(8, 3) + .3)); D.groupe(al, () => {
        if (k2 < .99) D.groupe(1 - k2, () => {
          const [wx, wy, ww, wh] = v ? [0, 2.9, 11.3, 5.4] : [-4.9, 0, 13.3, 8.1], [cx, cy, cw, ch] = v ? [0, -2.9, 11.3, 5.6] : [6.95, 0, 9.1, 8.1], q1 = ez(seg(t, T.rayon8 - .3, dbt(8, 1) - .4)), q2 = seg(t, dbt(8, 1) - .2, T.c + .1), lv = L(L(Math.log10(11.2), Math.log10(35.3), q1), Math.log10(3e5), ez(q2)), R0 = v ? 1.75 : 2.6, R = L(R0, R0 * .1, q1), noir = seg(t, T.c - .2, T.lumiere + .4);
          D.carte(cx, cy, cw, ch, 1); ciel(wx, wy, ww, wh, 1, () => {
            const rv = L(R, v ? .85 : 1.15, ez(seg(t, dbt(8, 1) - .3, T.c - .1))), zoom = seg(t, dbt(8, 1) - .3, T.c - .1);
            /* light that leaves, then light that falls back */
            const b = ez(noir), lu = un(t, dbt(8, 1) + .1); if (lu > .01) for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + .2, Lg = L(v ? 4.5 : 6.5, v ? 1.15 : 1.6, b), Q = []; for (let j = 0; j <= 30; j++) { const s = j / 30, rr = rv + Lg * (b > 0 ? L(s, 4 * s * (1 - s) * .62, b) : s), aa = a + b * s * .95; Q.push([rr * Math.cos(aa), rr * Math.sin(aa)]); } D.ligne(Q, '#ffe08a', .06, lu * .8 * (1 - .15 * b), { tirets: 1 }); const p = mod(t * .55 + i * .37, 1), z = Q[Math.min(30, Math.floor(p * 30))]; D.ball_(z, v ? .06 : .075, '#fff6d0', lu); }
            if (zoom < .99) Ph.astre('terre', 0, 0, rv, { rot: 1.2, jour: 60 }); const n = cl(zoom * .55 + noir * .6); if (n > .01) D.ball_([0, 0], rv, '#05040a', n); D.ring(0, 0, rv, un(t, T.trou - .1), '#ffb347', .05);
            lab(_('trou noir', 'black hole'), 0, -wh / 2 + (v ? .65 : .8), un(t, T.trou), P.violet, v ? .62 : .72); lab('R =\u00a0?', v ? -4.2 : -5.0, wh / 2 - (v ? .55 : .75), un(t, T.trou + .9), '#ffffff', v ? .54 : .62);
            const am = un(t, T.rayon8 - .2) * (1 - un(t, dbt(8, 1) - .3)); if (am > .01) { D.ligne([[0, 0], [rv, 0]], '#ffffff', .07, am); lab('R = ' + q_(Math.round(6380 * R / R0 / 10) * 10, 0, 'km'), v ? 3.3 : 3.9, v ? -1.9 : -2.9, am, '#ffffff', v ? .54 : .62); } lab(_('même masse', 'same mass'), v ? -3.6 : -4.4, wh / 2 - (v ? .55 : .7), 1 - un(t, T.trou), P.or, v ? .46 : .54);
          });
          /* the ladder of escape speeds, each step = ten times faster */
          const yb = cy - ch / 2 + (v ? .7 : .95), H = v ? 3.75 : 5.7, y = l => yb + (l - 1) / (Math.log10(3e5) - 1) * H, X = cx - (v ? .9 : .6), w = v ? .9 : 1.1; D.plaque(X, yb + H / 2, w, H, '#eef1f7', 1, .05); D.plaque(X, (yb + y(lv)) / 2, w, Math.max(.05, y(lv) - yb), VL.C, 1, .05);
          for (const [n, m] of [[2, q_(100, 0, '')], [3, q_(1000, 0, '')], [4, q_(10000, 0, '')], [5, q_(100000, 0, '')]]) { D.ligne([[X - w / 2 - .18, y(n)], [X - w / 2, y(n)]], INK, .06, 1); D.big(m.trim(), X - w / 2 - .32, y(n), v ? .40 : .46, 1, { al: 'right', w: 620 }); }
          D.ligne([[X - w / 2 - .3, y(Math.log10(3e5))], [X + w / 2 + .3, y(Math.log10(3e5))]], '#e8a800', .12, 1); D.big(_('lumière', 'light'), X + w / 2 + .45, y(Math.log10(3e5)), v ? .54 : .62, 1, { al: 'left', c: '#a87800', w: 760 });
          const n = 10 ** lv, tx = lv > 5.46 ? nb(300000, 0) : n < 100 ? nb(n, 1) : nb(+n.toPrecision(2), 0), yv = Math.min(y(lv), y(5.47) - (v ? .78 : 1.02)); D.big(tx, X + w / 2 + .45, yv + (v ? .16 : .2), v ? .66 : .8, 1, { al: 'left', c: VL.C, w: 800 }); D.big('km/s', X + w / 2 + .45, yv - (v ? .46 : .6), v ? .46 : .54, 1, { al: 'left', c: VL.C, w: 700 }); D.big(vl, cx - cw / 2 + (v ? .95 : .85), cy + ch / 2 - (v ? .55 : .65), v ? .6 : .7, 1, { c: VL.C, w: 780 });
        });
        if (k2 > .01 && k3 < .99) D.groupe(k2 * (1 - k3), () => {
          /* the Earth as a marble, to the scale of a hand */
          const A = v ? [0, 2.95, 11.3, 5.4] : [-5.9, 0, 11.2, 8.1], B = v ? [0, -2.9, 11.3, 5.6] : [5.9, 0, 11.2, 8.1], so = un(t, T.soleil8 - .3); Dc.vue(...A, 1, () => {
            const z = v ? 21 : 27, X = v ? .9 : -.2, Y = v ? -1.1 : -1.5, bi = un(t, T.bille - .1); Ph.astre('terre', v ? -3.6 : -3.5, v ? 1.35 : 2.15, v ? .95 : 1.35, { rot: 1.2, jour: 60 }); D.arrow(v ? -2.4 : -1.9, v ? .95 : 1.45, X - .45, Y + (v ? .95 : 1.2), 1, INK, .09); C5.main(X, Y, z, { haut: '#1f6fd6', l: .9 }); D.ball('#0a0912', X, Y, .009 * z, bi); D.ball_([X - .0032 * z, Y + .0034 * z], .0018 * z, '#ffffff', bi * .85);
            lab(_('rayon : 9 mm', 'radius: 9 mm'), X + (v ? 2.6 : 2.9), Y + (v ? .55 : .75), bi, '#ffffff', v ? .54 : .64); lab(_('Terre', 'Earth'), v ? -1.75 : -1.0, v ? 1.95 : 3.0, 1, '#ffffff', v ? .46 : .54);
          }, { fond: '#eaf1fb', r: .35 });
          /* the Sun as a black ball of 6 km, beside the CN Tower */
          Dc.vue(...B, 1, () => { const g = -B[3] / 2 + (v ? .8 : 1.1), r = v ? 2.15 : 3.05, X = v ? 2.5 : 1.9, tour = r * .553 / 3, xt = X - r - (v ? 1.0 : 1.3); Dc.ciel('soir', 1, { y: g }); D.plaque(0, g - 1.5, B[2] + 1, 3, '#3a4560', 1, 0); D.ball('#0a0912', X, g + r, r, so); D.ring(X, g + r, r, so, '#ffb347', .04); D.ligne([[X, g + r], [X + r, g + r]], '#ffffff', .06, so); D.big(q_(3, 0, 'km'), X + r / 2, g + r + (v ? .38 : .45), v ? .52 : .62, so, { c: '#fff', w: 760, note: false });
            for (let i = 0; i < 9; i++) D.plaque(xt - (v ? 1.3 : 1.7) + i * (v ? .24 : .3), g + .05 + .05 * hasard(i), .16, .12 + .14 * hasard(i + 4), '#59617a', 1, 0); D.ligne([[xt, g], [xt, g + tour]], '#1d2336', v ? .06 : .07, 1, { plein: 1 }); D.ball_([xt, g + tour * .63], v ? .06 : .075, '#1d2336', 1); lab(_('tour CN', 'CN Tower'), xt - (v ? .15 : .1), g + tour + (v ? .5 : .62), so, '#ffffff', v ? .42 : .5); Ph.astre('soleil', v ? -4.0 : -4.0, v ? 1.55 : 2.5, v ? .8 : 1.05, { rot: 1, halo: 1.4 }); lab(_('Soleil', 'Sun'), v ? -4.0 : -4.0, v ? .3 : .85, 1, '#ffffff', v ? .46 : .54); }, { fond: '#1a2140', r: .35 });
        });
        if (k3 > .01) D.groupe(k3, () => {
          Dc.ciel('espace'); const X = v ? 0 : -4.2, Y = v ? 1.5 : 0, im = ez(seg(t, T.image - .9, T.image + .5)); VL.anneau(X, Y, (v ? 1.6 : 1.85) * (1.12 - .12 * im), t, im); lab(_('le trou noir de M87', 'the black hole of M87'), v ? 0 : 5.4, v ? -3.05 : 1.55, un(t, T.image + .4), '#ffffff', v ? .58 : .68); lab(_('6,5 milliards de Soleils', '6.5 billion Suns'), v ? 0 : 5.4, v ? -4.1 : .3, un(t, T.milliards - .3), P.or, v ? .58 : .68); lab(_('à 55 millions d’années-lumière', '55 million light-years away'), v ? 0 : 5.4, v ? -5.1 : -.9, un(t, T.milliards + .8), '#ffffff', v ? .48 : .56);
        });
      });
    },

    bilan(t) {
      const v = D.v, al = scene(t, SC.bilan.t0), s0 = SC.bilan.t0, k = ez(seg(t, dbt('bilan', 1) - .35, dbt('bilan', 1) + .15)); D.groupe(al, () => {
        if (k < .99) D.groupe(1 - k, () => {
          const G = papier(v, { z0: v ? .74 : .98 }), { A, x, y } = G; G.fond(); const m = ez(seg(t, s0 + .3, T.zeroB - .05)), e = L(-52, 0, m), w = Math.max(0, t - T.zeroB - .1), rr = 1 + 2.3 * w * (1 - .06 * w), h = m < 1 ? haut(e) : A.fin; G.total(e, 1, Math.min(h, A.fin), 1, .15); lab(_('total', 'total'), x(1) - (v ? 1.2 : 1.55), y(e), 1 - cl((m - .72) * 6), P.or, v ? .54 : .6); lab(_('total = 0', 'total = 0'), x(1) + (v ? 1.5 : 1.9), y(0) + (v ? .68 : .62), un(t, T.zeroB), P.or, v ? .54 : .6);
          if (rr < A.fin - .2) { if (e > -61) G.barres(rr, e, 1, v ? .36 : .44); G.caillou(rr); if (w > .02) vec(x(rr) + (v ? .42 : .52), A.Y, (v ? 1.0 : 1.3) / Math.sqrt(rr), 0, VL.C, 1, .2); }
          const f = un(t, T.zeroB + .1), xe = v ? 2.2 : 5.0, ye = v ? -1.4 : -.7; D.plaque(xe, ye, v ? 6.4 : 8.6, v ? 2.0 : 2.4, '#fff3d6', f, .2); Dc.eq([c_(vl), ' = ', { r: { f: ['2GM', 'R'] } }], xe, ye, v ? .84 : 1.0, f);
        });
        if (k > .01) D.groupe(k, () => {
          Dc.ciel('espace'); const u = t - dbt('bilan', 1), rot = 1.2 + .10 * Math.floor(u * 6) / 6, W = v ? [['lune', -3.9, .45, 2.4], ['terre', -.6, .95, 11.2], ['jupiter', 3.4, 1.5, 60]] : [['lune', -8.6, .7, 2.4], ['terre', -4.4, 1.35, 11.2], ['jupiter', 1.2, 2.0, 60]], yw = v ? 1.05 : -.45, mo = un(t, T.monde - .4); for (const [n, X, r, sp] of W) { Ph.astre(n, X, yw, r, { rot, jour: 60 }); D.big(kms(sp, sp > 50 ? 0 : 1), X, yw - (v ? 2.1 : 2.75), v ? .52 : .68, mo, { c: '#fff', w: 780 }); }
          D.carte(v ? 0 : -3.8, v ? 4.3 : 2.9, v ? 6.6 : 7.6, v ? 2.45 : 2.45, 1); Dc.eq([c_(vl), ' = ', { r: { f: [['2G', { t: 'M', c: VL.P }], { t: 'R', c: VL.G }] } }], v ? 0 : -3.8, v ? 4.25 : 2.85, v ? .8 : .86, 1);
          const ob = un(t, T.objet - .4), X = v ? 0 : 8.0, Y = v ? -3.6 : -.4, h = .16 * Math.sin(u * 1.5); D.carte(X, Y, v ? 11.0 : 6.6, v ? 3.6 : 6.4, ob); if (ob > .01) D.groupe(ob, () => { const y1 = Y - (v ? .9 : 1.6), z = v ? .19 : .19, a = v ? -3.0 : X - 2.2, b = v ? 1.7 : X + .95, l = v ? 1.0 : 1.6; D.ball('#6b7690', a, y1 + .2 + h, .2, 1); Dc.camion(b, y1 + h, z, { ombre: 0, c: '#d8322a' }); vec(a, y1 + .55 + h, 0, l, VL.C, 1, .2); vec(b, y1 + 4.2 * z + .1 + h, 0, l, VL.C, 1, .2); D.big(_('même vitesse', 'same speed'), X, Y + (v ? 1.35 : 2.55), v ? .52 : .58, 1, { c: VL.C, w: 760 }); });
        });
      });
    }
  };
}

const PLANCHES = {
  /* a stone thrown upward: the curve, the total, and where they meet */
  puits: d => Dc.sur(d, () => {
    const zl = 2.0, H = 5.4, x = r => -5.2 + 1.9 * (r - 1), y = r => zl - H / r, e = zl - H / 5, Q = []; D.carte(0, 0, 13.6, 8.0, 1, '#ffffff'); D.coupe(() => D.rr(D.X(-6.75), D.Y(3.95), 13.5 * D.u, 7.9 * D.u, .3 * D.u), () => Ph.astre('terre', -8.6, -2.6, 3.4, { rot: 1.35, jour: 60 }));
    for (let i = 0; i <= 120; i++) { const r = 1 / L(1, 1 / 7.05, i / 120); Q.push([x(r), y(r)]); } D.plaque(x(1.37), (y(1.37) + e) / 2, .8, e - y(1.37), '#5b8cff', 1, .04); D.ligne([[x(1), zl], [x(7.2), zl]], INK, .09, 1); D.ligne([[x(1), e], [x(5), e]], '#b07a00', .15, 1); D.ligne(Q, '#12884f', .15, 1); D.ring(x(5), e, .34, 1, '#b07a00', .08); D.big('0', x(1) - .45, zl + .05, .8, 1, { w: 800 }); D.big(LG === 'en' ? 'distance →' : 'distance →', 4.6, -3.4, .5, 1, { c: GREY, w: 650 });
  })
};
