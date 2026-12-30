Dc.charge('terre');                                                                                  // for the window of the space station (activites.js)

/* the speed of a bus between two stops: [time, speed]. For the exercise "nommer" */
const DXtrajet = [[0, 0], [3, 6], [9, 9], [13, 9], [16, 0], [20, 0]];
const PLANCHES = { trajet(d) { Dc.sur(d, () => { const G = Dc.graphe({ x: .25, y: -.15, w: 15.6, h: 6.3, xmax: 20, ymax: 10.5, xs: [0, 5, 10, 15, 20], ys: [0, 5, 10], xt: 't (s)', yt: 'v (m/s)', size: .5 }); G.axes(); G.trace(DXtrajet, Dc.C.v, 20, 1, { w: .16 }); for (const [a, b] of DXtrajet.slice(1, -1)) G.point(a, b, Dc.C.v, 1, .15); }); } };

function creerFilm({ at, SC, _, LG }) {
  const { vu, scn, lab, C, P } = Dc, RES = _('F~rés~', 'F~net~');
  /* the moments of one step: T(sentence, mark); k = a passage from 0 to 1 around that word */
  const temps = (t, id) => { const T = (i, m, p = 0) => at(id, i, m) + p; return { T, k: (i, m, d = .3, e = .2) => seg(t, T(i, m) - d, T(i, m) + e) }; };
  const dist = (a, q) => .5 * a * Math.max(0, q) ** 2;                                                // metres travelled from rest

  /* ---- the store: one cart in a window, with the arrow of the push. b = the floor, X = the cart, o.f = the push from -1 (holds back) to 1, o.a = its acceleration, drawn above */
  const allee = (x, y, W, H, al, plein, z, X, o) => Dc.vue(x, y, W, H, al, () => {
    const b = -H / 2 + .45, f = o.f ?? 0, h = b + (o.h || 1.44) * z, l = (o.l || 1.15) * z; C2.rayon(b, z, 1, { dx: o.dx, haut: o.haut }); C2.panier(X, b, z, { plein, d: o.d });
    C2.pousseur(X - (f < 0 ? .97 : 1.02 + .1 * plein) * z, b, z, { hx: f < 0 ? .45 : .50 + .1 * plein, hy: 1.02, d: o.d + .3, v: o.v, pente: f < 0 ? -13 : L(10, 27, plein) });
    if (f) Dc.vec(X + (f < 0 ? .5 : -.5) * z, h, Math.sign(f) * l, 0, o.c || C.Fa, { al: Math.abs(f), k: Math.abs(f), w: .10 * z }); if (o.a) Dc.vec(X - .5 * z, h + .30 * z, o.a * l, 0, C.a, { al: o.ka, k: o.ka, w: .10 * z });
  });

  /* ---- the lab: three tracks on a table. E = [[fans on, slabs, acceleration, mass], ...]; q = seconds since the start: the picture stops at FIN, so the distances can be compared ---- */
  const LAB = v => ({ w: v ? 2.1 : 2.25, m: (v ? 2.1 : 2.25) / .30, x0: v ? -4.25 : -8.2, Y: v ? [2.05, -1.45, -4.95] : [1.42, -1.20, -3.82], fin: v ? 1.5 : 2, u: v ? .62 : .92, s: v ? .30 : .25 });
  const course = (v, t, t0, al, E, o = {}) => {
    const { w, m, x0, Y, fin, s } = LAB(v), q = cl(t - t0, 0, fin), te = Math.min(t, t0 + fin); C2.paillasse(v ? 3.35 : 2.38, al);
    const R = E.map(([on, masses, a, kg], i) => {
      const y = Y[i], x = x0 + dist(a, q) * m; C2.voie(v ? -5.4 : -10.2, v ? 5.4 : 10.2, y, al, { pas: m / 10 }); if (t > t0) for (let j = 0; j * .5 <= q + .001; j++) D.ball_([x0 + dist(a, j * .5) * m, y - .12], .08, C.v, al);
      C2.tour(x, y, w, { on: o.on ? Math.round(o.on[i]) * on : on, t: te + i * .3, masses, txt: Dc.q(kg, 2, 'kg'), size: v ? .36 : .34, s, al }); return [x, y, w]; });
    if (o.montre !== 0) Dc.ecran(Dc.nb(q, 1) + ' s', v ? 3.95 : 9.0, v ? 4.95 : 3.42, al, v ? .60 : .62, { w: 2.3, c: q >= fin ? '#ffe08a' : '#8df0b4' }); D.plaque(0, 0, 40, 20, '#ffffff', al * .55 * (t > t0 + fin ? 1 - seg(t, t0 + fin, t0 + fin + .35) : 0), 0); return R;
  };

  /* ---- the rink: someone on skates pulls a box of 1 kg with a spring scale that reads 1 N. The places after 0, 1, 2, 3 s stay on the ice ---- */
  const glace = (v, t, al, q) => {
    const z = v ? 2.4 : 2.5, y = v ? -2.2 : -2.3, x0 = v ? -4.85 : -8.7, X = s => x0 + dist(1, s) * z, x = X(q), n = v ? 2 : 3, e = v ? .80 : .95, H = [x + 1.20 * z, y + .95 * z], a = [x + .17 * z, y + .22 * z], b = [L(a[0], H[0], .36), L(a[1], H[1], .36)], xp = x + 1.45 * z;
    C2.bande(y + .35, z, al); D.groupe(al, () => {
      for (let s = 0; s <= n; s++) if (q >= s - (s < n ? .001 : .15)) { const c = X(s), k = s < n ? seg(q, s - .01, s + .12) : seg(q, n - .15, n); if (q > s + .02) Dc.caisse(c, y, .34 * z, .30 * z, { c: '#d9b382', nue: 1, al: .4 }); D.big(Dc.q(s, 0, 's'), c, y - .42, .48, 1, { w: 700, note: false }); if (s) { Dc.vec(c, y - 1.02, s * e, 0, C.v, { al: k, k, w: .19 }); Dc.mot(Dc.q(s, 0, 'm/s'), c + s * e + .18, y - 1.02, .52, k, { c: C.v, al: 'left', w: 750, note: false }); } }
      Dc.ombre(x, y, .5 * z); Dc.caisse(x, y, .34 * z, .30 * z, { c: '#d9b382', nue: 1, txt: '1 kg', size: .155 * z }); D.ligne([a, b], '#7a4b22', .06);
      Dc.perso(xp, y, z, { qui: 7, patins: 1, coiffure: 'tuque', cheveux: '#1f55e0', haut: '#12884f', manches: 1, pose: { ...Dc.poses('patine', q * .55 + .1), t: 20, te: -14 }, mains: [[(H[0] - xp) / z, (H[1] - y) / z], null], coude: -1 }); Dc.dynamometre(H, b, 1, 2, { w: .40, txt: 0 });
    });
    return [x, y, z];
  };

  /* ---- the car that has broken down ---- */
  const voiture = (X, y, z, t, o = {}) => C2.trio(X, y, z, () => C2.panne(X, y, z, { t, d: o.d }), o);

  return {
    0(t) {
      const v = D.v, al = scn(t, SC[0].t0), { T, k } = temps(t, 0), b1 = SC[0].beats[1].t0, tard = seg(t, b1 - .15, b1 + .35), z = v ? 2.95 : 2.75, y = v ? -4.1 : -3.5;
      const scene = (A, plein, a, q, x0, suit, heure) => {
        const d = dist(a, q), dx = d * suit, x = x0 + (d - dx) * z, f = A * seg(q, -.25, .1); C2.rayon(y, z, A, { dx: dx + plein * 1.35, haut: v ? 2.72 : 2.5, heure }); C2.panier(x, y, z, { plein, d, al: A }); C2.pousseur(x - (1.02 + .1 * plein) * z, y, z, { hx: .50 + .1 * plein, hy: 1.02, d: d + .3, v: a * q, pente: L(10, 28, plein), al: A });
        Dc.vec(x - .5 * z, y + 1.02 * z + (plein ? .95 : .42), 2.3, 0, C.Fa, { al: f, k: seg(q, -.25, .15), w: .24 }); return [x, f];
      };
      if (tard < 1) { const [x] = scene(al, 0, 1.2, t - T(0, 'vide') + .1, v ? -1.1 : -6.3, v ? .82 : .45, [10, 10]); lab(_('vide', 'empty'), x + .45 * z, y + 1.62 * z, al * k(0, 'vide') * (1 - tard), P.bleu, .62); }
      if (tard > 0) { const m = 70 + 60 * ez(cl((t - b1 - .2) / 1.2)), [x, f] = scene(tard, 1, .3, t - T(1, 'poussee') + .1, v ? -.55 : -2.4, v ? .75 : .2, [9, m]); lab(_('plein', 'full'), x + .62 * z, y + 1.62 * z, tard * k(1, 'plein'), P.or, .62); lab(_('même poussée', 'same push'), x - (v ? .55 : .72) * z, y + 2.02 * z, f, P.rose, .58); }
    },

    1(t) {
      const v = D.v, al = scn(t, SC[1].t0), { T, k } = temps(t, 1), t0 = T(2, 'lache') + .05, { w, fin, u } = LAB(v), on = [k(1, 'un'), k(1, 'deux'), k(1, 'trois')], R = course(v, t, t0, al, [[1, 0, .2, .5], [2, 0, .4, .5], [3, 0, .6, .5]], { on, montre: t > SC[1].beats[1].t0 ? 1 : 0 }), ka = [seg(t, t0 + fin + .1, t0 + fin + .5), k(3, 'double'), k(3, 'triple')];
      R.forEach(([x, y], i) => { const l = (i + 1) * u, ya = y + w * .23, yb = v ? y + w * .86 : ya + .72, xb = v ? x - w * .10 : x + w * .60, s = v ? .48 : .54; Dc.vec(x + w * .60, ya, l, 0, C.F, { al: al * on[i], k: on[i], w: .20 }); Dc.mot(Dc.q(.1 * (i + 1), 2, 'N'), x + w * .60 + l + .18, ya, s, al * on[i], { c: C.F, w: 750, al: 'left' }); Dc.vec(xb, yb, l, 0, C.a, { al: al * ka[i], k: ka[i], w: .20 }); Dc.mot(Dc.q(.2 * (i + 1), 2, 'm/s²'), xb + l + .18, yb, s, al * ka[i], { c: '#c25000', w: 750, al: 'left' }); });
      const [x, y] = R[0]; Dc.nom(_('trois ventilateurs', 'three fans'), v ? 1.0 : -3.4, y + (v ? 2.55 : 1.70), [x - w * .40, y + w * .80], w * .16, { al: al * k(0, 'ventilos') * (1 - k(1, 'un', .7, -.1)), size: .54, bg: P.blanc });
    },

    2(t) {
      const v = D.v, b1 = SC[2].beats[1].t0, b2 = SC[2].beats[2].t0, al = scn(t, SC[2].t0), { T, k } = temps(t, 2), a1 = al * (1 - seg(t, b2 - .1, b2 + .35)), ts = T(3, 'arreter') - 1.35, a2 = seg(t, b2 - .05, b2 + .4) * (1 - seg(t, ts - .3, ts + .15)), a3 = seg(t, ts - .3, ts + .15);
      if (a1 > .01) {
        const tc = T(0, 'charge'), n = (i, p) => seg(t, tc - .1 + (i + p) * .35, tc + .2 + (i + p) * .35) > .5 ? 1 : 0, M = [0, n(0, 0) + n(0, 1), n(0, .5) + n(0, 1.5) + n(1, 1.5) + n(1, 2.5)], t0 = b1 - .5, { w, fin, u } = LAB(v), kf = k(0, 'force');
        const R = course(v, t, t0, a1, [[3, 0, .6], [3, M[1], .3], [3, M[2], .2]].map((e, i) => [...e, .5 + .25 * M[i]])), te = t0 + fin + .1, ka = [seg(t, te, te + .4), seg(t, Math.max(te + .3, T(1, 'deux')), Math.max(te + .3, T(1, 'deux')) + .4), k(1, 'trois')];
        R.forEach(([x, y], i) => { const l = 3 * u, lb = l / (i + 1), ya = y + w * .23, yb = v ? y + w * (i ? .345 + .115 * M[i] + .16 : .86) : ya + .72, xb = v ? x - w * .10 : x + w * .60, s = v ? .48 : .54; Dc.vec(x + w * .60, ya, l, 0, C.F, { al: a1 * kf, k: kf, w: .20 }); Dc.mot(Dc.q(.3, 2, 'N'), x + w * .60 + l + .18, ya, s, a1 * kf, { c: C.F, w: 750, al: 'left' }); Dc.vec(xb, yb, lb, 0, C.a, { al: a1 * ka[i], k: ka[i], w: .20 }); Dc.mot(Dc.q([.6, .3, .2][i], 2, 'm/s²'), xb + lb + .18, yb, s, a1 * ka[i], { c: '#c25000', w: 750, al: 'left' }); });
      }
      /* the same push on the two carts, one above the other; then the same pull to stop them */
      const W = v ? 10.9 : 20.8, H = v ? 5.5 : 3.95, Y = v ? 2.86 : 2.07, z = v ? 1.4 : 1.52, noms = (A, f) => [[Dc.q(15, 0, 'kg'), P.bleu], [Dc.q(60, 0, 'kg'), P.or]].forEach(([m, c], i) => lab(m, W / 2 - (v ? 1.35 : 1.6), (i ? -Y : Y) + H / 2 - .62, A, c, .6));
      if (a2 > .01) { const tp = T(2, 'resiste') + .05, q = Math.max(0, t - tp), a = 2 * (v ? 5.4 : 8.3) / (ts + .15 - tp) ** 2, g = v ? dist(a / 4, q) : 0, f = seg(t, tp - .2, tp + .15); [a, a / 4].forEach((a, i) => { const d = dist(a, q); allee(0, i ? -Y : Y, W, H, a2, i, z, (v ? -3.1 : -7.3) + (d - g) * z, { d, v: a * q, dx: g, f, haut: 0 }); }); noms(a2); lab(_('plus d’inertie', 'more inertia'), v ? -3.2 : 5.2, -Y + H / 2 - .62, a2 * k(2, 'inertie'), P.blanc, .56); }
      if (a3 > .01) { const q = t - ts - .55, v0 = 1.7; [-1.8, -.45].forEach((a, i) => { const T0 = -v0 / a, r = cl(q, -9, T0), d = v0 * (r + 1.2) + (r > 0 ? .5 * a * r * r : 0), V = r < 0 ? v0 : v0 + a * r; allee(0, i ? -Y : Y, W, H, a3, i, z, (v ? -4.1 : -7.3) + d * z * (v ? .92 : 1), { d, v: V, dx: d * (v ? .08 : 0), f: q > -.2 && q < T0 ? -seg(q, -.2, .1) : 0, haut: 0 }); }); noms(a3); }
    },

    3(t) {
      const v = D.v, b3 = SC[3].beats[3].t0, al = scn(t, SC[3].t0), a1 = al * (1 - seg(t, b3 - .1, b3 + .35)), a2 = seg(t, b3 - .05, b3 + .45), { T, k } = temps(t, 3);
      if (a1 > .01) {
        const w = v ? 3.1 : 4.7, x = v ? -1.5 : -6.0, y = v ? 1.45 : -2.9, m = w / .30, X = v ? 0 : 5.0, Y = v ? -1.0 : 2.15, z = v ? .98 : 1.18, q = (t - SC[3].t0) * .17; C2.paillasse(v ? 3.1 : -.35, a1); D.plaque(v ? 0 : 5.55, v ? -2.58 : 0, v ? 11.0 : 9.6, v ? 6.35 : 8.0, 'rgba(255,255,255,.90)', a1, .3);
        C2.voie(v ? -7 : -13, v ? 7 : .45, y, a1, { pas: m / 25, dx: dist(.6, q) * m, h: .34, bouts: 0 }); C2.tour(x, y, w, { on: 3, t, al: a1, vent: .8 }); const pF = [x + w * .60, y + w * .23], pA = [x - w * .08, y + w * .74], lf = v ? 2.2 : 2.45; Dc.vec(...pF, lf, 0, C.F, { al: a1, w: .26 }); Dc.vec(...pA, lf, 0, C.a, { al: a1, w: .26 });
        const nn = k(1, 'n1', .7, -.2), l0 = { F: [pF[0] + lf / 2, pF[1] + .74], a: [pA[0] + lf / 2, pA[1] + .70], m: [x, y + w * .235] }, G = (s, p, sz, A, c, f) => Dc.mot(s, p[0], p[1], sz, A, { c, fleche: f, w: 750, halo: c === '#fff' ? 0 : 1, note: false }); G('F', l0.F, .8, a1 * (1 - nn), C.F, 1); G(Dc.q(.3, 2, 'N'), l0.F, .66, a1 * nn, C.F); G('a', l0.a, .8, a1, C.a, 1); G('m', l0.m, .95, a1 * (1 - nn), '#fff'); G(Dc.q(.5, 2, 'kg'), l0.m, .66, a1 * nn, '#fff');
        /* the letters leave the cart and make the formula: a = F / m, then the numbers, then F = m a */
        const vol = (s, de, a, i, mk, c, f, sz) => { const e = seg(t, T(i, mk) - .55, T(i, mk) + .25); if (e <= 0) return; const p = mix(de, a, e); G(s, [p[0], p[1] + Math.sin(Math.PI * e) * .6], L(.8, sz, e), a1, c, f); }, un = [X - 1.75 * z, Y], F1 = [X + .55 * z, Y + .74 * z], m1 = [X + .55 * z, Y - .70 * z];
        vol('a', l0.a, un, 0, 'acc', C.a, 1, z); vol('F', l0.F, F1, 0, 'force', C.F, 1, z); vol('m', l0.m, m1, 0, 'masse', INK, 0, z); D.big('=', X - .72 * z, Y, z, a1 * k(0, 'force', .5), { w: 700, note: false }); D.ligne([[X - .1 * z, Y + .02], [X + 1.2 * z, Y + .02]], INK, .09, a1 * k(0, 'divise'));
        const Y1 = v ? -3.02 : -.38, zn = v ? .66 : .78; Dc.eq([{ f: [{ t: Dc.q(.3, 2, 'N'), c: C.F, w: 750, al: k(1, 'n1') }, { t: Dc.q(.5, 2, 'kg'), al: k(1, 'n2') }] }, { t: ' = ', al: k(1, 'res') }, { t: Dc.q(.6, 2, 'm/s²'), c: '#c25000', w: 750, al: k(1, 'res') }], X, Y1, zn, a1 * k(1, 'n1'));
        const Y2 = v ? -4.82 : -2.72, kp = k(2, 'f', .5, .1), z2 = z * 1.02; D.plaque(X, Y2, 5.7 * z2, 1.55 * z2, P.or, a1 * kp, .35); vol('F', F1, [X - 1.78 * z2, Y2], 2, 'f', C.F, 1, z2); D.big('=', X - .66 * z2, Y2, z2, a1 * k(2, 'f', 0, .3), { w: 700, note: false }); vol('m', m1, [X + .48 * z2, Y2], 2, 'm', INK, 0, z2); vol('a', un, [X + 1.68 * z2, Y2], 2, 'a', C.a, 1, z2);
      }
      if (a2 > .01) {
        const q = cl(t - T(3, 'kilo') + .4, 0, v ? 2 : 3), [x, y, z] = glace(v, t, a2, q), kn = k(3, 'newton'), xl = x + .92 * z, yl = y + 1.05 * z; lab(Dc.q(1, 0, 'N'), xl - .28 * z, yl + .05 * z, a2 * kn, P.rouge, v ? .58 : .64);
        Dc.eq([{ b: [{ t: Dc.q(1, 0, 'N'), c: C.F, w: 750 }, ' = 1 kg × ', { t: '1 m/s²', c: '#c25000', w: 750 }], c: P.or }], 0, v ? 4.3 : 3.3, v ? .76 : .92, a2 * k(3, 'un'));
      }
    },

    4(t) {
      const v = D.v, al = scn(t, SC[4].t0), { T, k } = temps(t, 4), q = .42 * Math.max(0, t - T(0, 'poussent') - .1), d = dist(.3, q), gr = 1 - ez(cl((t - SC[4].beats[1].t0 + .3) / 1)), W = v ? 11 : L(11.9, 21, gr), H = v ? L(5.1, 10.9, gr) : 7.9, x = v ? 0 : L(-4.45, 0, gr), y = v ? L(3.1, .1, gr) : 0, z = v ? L(.98, 1.5, gr) : L(1.34, 1.8, gr), yr = v ? L(-1.05, -2.0, gr) : L(-1.75, -2.05, gr), yc = yr - .2 * z, X = v ? L(1.05, .8, gr) : 1.3, u = v ? .0078 : .009, s = v ? .5 : .58;
      const ka = k(0, 'poussent', .1, .4), kf = k(1, 'freine'), kr = k(1, 'reste'), fort = seg(t, T(0, 'poussent') - .5, T(0, 'poussent') + .2);
      Dc.vue(x, y, W, H, al, () => {
        C2.rue(yr, z, 1, { dx: d }); const [xa, ya] = voiture(X, yc, z, t, { d, v: .3 * q, fort }); lab(Dc.nb(1200) + ' kg', X - .1, yc + 1.47 * z + (v ? .42 : .52), k(0, 'auto'), P.blanc, v ? .48 : .54);
        Dc.vec(xa, ya, 600 * u, 0, C.Fa, { al: ka, k: ka, w: .23 }); Dc.mot(Dc.q(600, 0, 'N'), xa + 600 * u + .15, ya, s, ka, { c: C.Fa, al: 'left', w: 750 }); const xf = X + 1.34 * z, yf = yc - (v ? .24 : .30); Dc.vec(xf, yf, -240 * u, 0, C.Ff, { al: kf, k: kf, w: .21 }); Dc.mot(Dc.q(240, 0, 'N'), xf - 240 * u - .18, yf, s, kf, { c: C.Ff, al: 'right', w: 750 });
      });
      /* the two arrows end to end: what is left is the net force */
      const X0 = v ? -4.9 : 2.5, Y = v ? [.02, -.62, -1.36] : [3.25, 2.42, 1.38], ks = seg(t, T(1, 'freine') + .3, T(1, 'freine') + .9), kt = seg(t, T(1, 'freine') + .8, T(1, 'freine') + 1.4), n = (m, X, Y, c, a, e = 1) => Dc.mot(m, X, Y, s * e, al * a, { c, al: 'left', w: 750 });
      Dc.vec(X0, Y[0], 600 * u, 0, C.Fa, { al: al * ks, k: ks, w: .20 }); n(Dc.q(600, 0, 'N'), X0 + 600 * u + .2, Y[0], C.Fa, ks); Dc.vec(X0 + 600 * u, Y[1], -240 * u, 0, C.Ff, { al: al * kt, k: kt, w: .20 }); n(Dc.q(240, 0, 'N'), X0 + 600 * u + .2, Y[1], C.Ff, kt);
      D.ligne([[X0 + 360 * u, Y[1] - .22], [X0 + 360 * u, Y[2] + .22]], GREY, .045, al * kr, { tirets: 1 }); Dc.vec(X0, Y[2], 360 * u, 0, C.F, { al: al * kr, k: kr, w: .27 }); Dc.mot(RES + ' = ' + Dc.q(360, 0, 'N'), X0 + 360 * u + .22, Y[2], s * 1.12, al * kr, { c: C.F, al: 'left', w: 750, fleche: 0 });
      const ex = v ? 0 : 6.15, kd = k(2, 'divise'); Dc.eq([{ v: 'a', c: C.a, w: 750 }, ' = ', { f: [{ v: RES, c: C.F, w: 750 }, 'm'] }, { t: ' = ', al: kd }, { f: [{ t: Dc.q(360, 0, 'N'), c: C.F, w: 750 }, Dc.nb(1200) + ' kg'], al: kd }], ex, v ? -3.0 : -.72, v ? .70 : .86, al * k(2, 'formule', .5)); Dc.eq([{ b: [{ v: 'a', c: C.a, w: 750 }, { t: ' = ' + Dc.nb(.3, 2) + ' m/s²', c: '#c25000', w: 750 }], c: P.orange }], ex, v ? -4.85 : -2.85, v ? .78 : .98, al * k(2, 'res'));
    },

    5(t) {
      const v = D.v, al = scn(t, SC[5].t0), { T, k } = temps(t, 5), t0 = SC[5].beats[0].on - .3, t1 = T(1, 'trois'), t2 = T(2, 'relache') + .2, q = t < t1 ? 10 * cl((t - t0) / (t1 - t0)) : 10 + cl(t - t2, 0, 5), V = Math.min(3, .3 * q), d = q < 10 ? .15 * q * q : 15 + 3 * (q - 10), moins = seg(t, t2 - .3, t2 + .3);
      const W = v ? 11 : 20.8, H = v ? 4.5 : 3.95, x = 0, y = v ? 3.45 : 2.1, z = v ? .47 : .82, yr = v ? -.75 : -.62, yc = yr - .2 * z, zo = v ? L(1.9, 1, seg(t, T(1, 'quinze') - 1.2, T(1, 'quinze') - .3)) : 1, X0 = -W / 2 + (v ? 1.02 : 1.9) + 2.2 * z;
      Dc.vue(x, y, W, H, al, (w, h) => {
        const dx = Math.max(0, d - 15), X = X0 + (d - dx) * z, hw = w / 2 / zo, cx = cl(X + .9, -w / 2 + hw, w / 2 - hw), cy = L(yr - (-h / 2 + 1.85) / zo, 0, v ? seg(1.9 - zo, 0, .9) : 1);
        D.camera(v ? cx : 0, v ? cy : 0, zo, () => {
          const kd = k(1, 'quinze'); C2.rue(yr, z, 1, { dx }); for (let m = 0; m <= 15; m += 5) { const a = X0 + (m - dx) * z + 2.2 * z; D.ligne([[a, yc - .10 * z - .10], [a, yc - .10 * z - .34]], '#fff', .06); D.big(m + (m === 15 ? ' m' : ''), a, yc - .10 * z - (v ? .60 : .66), v ? .40 : .46, m === 15 && !v ? 1 - kd * (1 - moins) : 1, { c: '#fff', w: 700, note: false }); }
          const [xa, ya] = voiture(X, yc, z, t, { d, v: V, fort: 1 - .75 * moins }), Fp = L(600, 240, moins) * .005 * z; Dc.vec(xa, ya, Fp, 0, C.Fa, { w: .17 * z }); Dc.vec(X + 1.34 * z, yc - .02 * z, -240 * .005 * z, 0, C.Ff, { w: .16 * z }); if (V > .15) Dc.vec(X - .3 * z, yc + 1.80 * z, V * .95 * z, 0, C.v, { w: .19 * z });
          const xd = X0 + (2.2 - dx) * z; if (kd * (1 - moins) > 0 && v) Dc.cote(xd, yc + 2.75 * z, xd + 15 * z, yc + 2.75 * z, Dc.q(15, 0, 'm'), kd * (1 - moins), { c: C.d, size: .56, w: .09, bouts: 1 }); else if (kd * (1 - moins) > 0) { Dc.vec(xd, yc - .10 * z - .16, 15 * z, 0, C.d, { al: kd * (1 - moins), k: kd, w: .15 }); lab(Dc.q(15, 0, 'm'), xd + 15 * z, yc - .10 * z - .68, kd * (1 - moins), P.vert, .50); }
        });
      });
      Dc.ecran(Dc.nb(q, 1) + ' s', v ? 4.15 : 9.0, y + H / 2 - (v ? .66 : .70), al, v ? .50 : .56, { w: v ? 1.95 : 2.2 }); lab('v = ' + Dc.q(V, 1, 'm/s'), v ? -3.75 : -8.6, y + H / 2 - (v ? .60 : .66), al, P.bleu, v ? .46 : .54); lab(RES + ' = ' + (moins > .5 ? '0' : Dc.q(360, 0, 'N')), v ? -.35 : -5.0, y + H / 2 - (v ? .60 : .66), al, P.rouge, v ? .46 : .54);
      const G = Dc.graphe({ x: v ? .45 : -4.3, y: v ? -1.15 : -1.95, w: v ? 8.7 : 10.4, h: v ? 2.9 : 2.62, xmax: 15.6, ymax: 3.5, xs: [0, 5, 10, 15], ys: [0, 1, 2, 3], xt: 't (s)', yt: 'v (m/s)', size: .44 }); G.axes(al); G.trace(a => Math.min(3, .3 * a), C.v, q, al, { w: .15, bout: 1 });
      const kp = vu(t, T(0, 'ajoute') - .2, t2 - .3), n = Math.floor(cl(q, 0, 9)); if (n >= 2) { const a = Math.min(n - 1, 5); G.pente([a, .3 * a], [a + 1, .3 * a + .3], al * kp, { c: INK }); Dc.mot('+' + Dc.q(.3, 2, 'm/s') + _(' par seconde', ' every second'), G.X(a + 1) + .2, G.Y(.3 * a + .02) - .10, .46, al * kp, { al: 'left', c: '#c25000' }); }
      const g = k(3, 'garde'); if (g > 0) { const [a, b] = G.P(10, 3); D.ring(a, b, .28, al * g, GOLD, .08); } Dc.mot(_('résultante nulle,|vitesse constante', 'zero net force,|constant speed'), G.X(12.9), G.Y(1.95), v ? .44 : .48, al * g, { c: INK, w: 700 });
      const X1 = v ? 0 : 6.05, Yf = v ? [-3.95, -5.2] : [-1.05, -2.95], sz = v ? .54 : .64; Dc.eq([{ t: 'v~2~', c: C.v, w: 750 }, ' = aΔt = ' + Dc.nb(.3, 2) + ' × 10 = ', { t: Dc.q(3, 1, 'm/s'), c: C.v, w: 750 }], X1, Yf[0], sz, al * k(1, 'trois')); Dc.eq([{ t: 'Δd', c: C.d, w: 750 }, ' = ', { f: ['1', '2'] }, ' a(Δt)² = ', { t: Dc.q(15, 0, 'm'), c: C.d, w: 750 }], X1, Yf[1], sz, al * k(1, 'quinze'));
    },

    6(t) {
      const v = D.v, b2 = SC[6].beats[2].t0, al = scn(t, SC[6].t0), a1 = al * (1 - seg(t, b2 - .1, b2 + .35)), a2 = seg(t, b2 - .05, b2 + .45), { T, k } = temps(t, 6), sz = v ? .58 : .64;
      if (a1 > .01) {
        const ta = SC[6].t0, tb = T(1, 'freine') - .1, v0 = 1.8, ac = .55, vb = v0 + ac * (tb - ta), de = -(vb - 1.1) / Math.max(1, b2 - tb), dt = t - ta, u = t - tb, V = u < 0 ? v0 + ac * dt : vb + de * u, d = u < 0 ? v0 * dt + .5 * ac * dt * dt : v0 * (tb - ta) + .5 * ac * (tb - ta) ** 2 + vb * u + .5 * de * u * u;
        const z = v ? 1.95 : 2.2, y = v ? -3.7 : -3.1, x = v ? -1.2 : -1.9, b = D.bords, h = y + .32; Dc.ciel('jour', a1, { y: h }); Dc.nuage(v ? 3.2 : 7.6, v ? 5.0 : 3.4, 2.4, a1 * .8); if (!v) Dc.nuage(-8.2, 3.0, 2.8, a1 * .8); Dc.collines(h, 1.5, a1, { dx: d * .8, c: '#cfe4cb', c2: '#b7d6ad' });
        for (let i = Math.floor((b.l + d * z * .45) / (3.3 * z)) - 1; i * 3.3 * z - d * z * .45 < b.r + 3; i++) Dc.arbre(i * 3.3 * z - d * z * .45, h, z * .42, { al: a1, h: 3.3 + 1.1 * hasard(i + 4), c: mod(i, 2) ? '#7dbd6c' : '#6fb062' });
        Dc.sol(h, 'herbe', a1, { dx: d * .7, z }); D.plaque(0, y - .42, 60, .98, '#8b92a5', a1, 0); D.ligne([[-14, y + .07], [14, y + .07]], '#d5dae4', .07, a1); for (let i = Math.floor((b.l + d * z) / (2.2 * z)) - 1; i * 2.2 * z - d * z < b.r + 1; i++) D.ligne([[i * 2.2 * z - d * z, y - .60], [i * 2.2 * z - d * z + 1.0 * z, y - .60]], '#ffe9a8', .08, a1);
        Dc.cycliste(x, y, z, { al: a1, d, qui: 6, c: '#e8a800' }); const av = seg(t, tb - .1, tb + .3), ar = k(1, 'arriere'), y1 = y + 2.02 * z, ev = v ? .50 : .56, fl = (l, kf, ka, A) => { const g = Math.sign(l), c = g > 0 ? 'left' : 'right', X0 = x + .05; Dc.vec(X0, y1 + .15, l * kf, 0, C.F, { al: a1 * A * kf, w: .23 }); Dc.mot(RES, X0 + l + g * .22, y1 + .17, sz, a1 * A * kf, { c: C.F, fleche: 1, al: c }); Dc.vec(X0, y1 + .95, l * ka, 0, C.a, { al: a1 * A * ka, w: .23 }); Dc.mot('a', X0 + l + g * .30, y1 + .97, sz * 1.1, a1 * A * ka, { c: C.a, fleche: 1, al: c }); };
        const kv = k(0, 'vit', .4); Dc.vec(x + .64 * z, y + .95 * z, V * ev, 0, C.v, { al: a1 * kv, k: kv, w: .23 }); Dc.mot('v', x + .64 * z + V * ev + .40, y + .95 * z, sz * 1.1, a1 * kv, { c: C.v, fleche: 1 }); if (av < 1) fl(1.75, k(0, 'force'), k(0, 'acc'), 1 - av); if (ar > 0) fl(-2.35, ar, ar, 1);
        lab(_('il accélère', 'speeding up'), v ? 0 : 6.6, v ? 5.0 : 2.0, a1 * k(0, 'vite') * (1 - av), P.vert, .58); lab(_('il freine', 'braking'), v ? 0 : 6.6, v ? 5.0 : 2.0, a1 * av, P.rouge, .58);
      }
      if (a2 > .01) {
        const z = v ? 1.6 : 1.72, y = v ? -4.4 : -3.45, xl = v ? -3.45 : -4.3, g = 9.8, L0 = 4.2, h0 = 2.12, vx = 4.135, vy = 5.906, TT = L0 / vx, tr = T(2, 'ballon') - .15, tf = T(2, 'retombe') + .75, q = t < tr ? 0 : t < tf ? (t - tr) / (tf - tr) * TT : TT + (t - tf) * .8, B = s => s < TT ? [vx * s, h0 + vy * s - 4.9 * s * s] : [L0 + .02, Math.max(.12, 3.05 - (s - TT) * 2.1 - 4.9 * (s - TT) ** 2)], pos = s => { const [a, b] = B(s); return [xl + a * z, y + b * z]; }, filet = q > TT ? Math.sin(Math.min(1, (q - TT) / .35) * Math.PI) : 0, xp = xl + (L0 + .89) * z, regle = k(3, 'sens', .9, -.3);
        Dc.ciel('jour', a2, { y }); Dc.nuage(v ? -2.8 : -8.4, v ? 4.6 : 3.0, 2.4, a2 * .8); Dc.collines(y, v ? 1.6 : 1.4, a2, { c: '#cfe4cb', c2: '#b7d6ad' }); if (!v) { Dc.arbre(-9.2, y, 1.0, { al: a2, h: 4.4, c: '#7dbd6c' }); Dc.arbre(8.6, y, .95, { al: a2, h: 4.6, c: '#6fb062' }); } Dc.sol(y, 'beton', a2);
        D.groupe(a2, () => {
          C2.panneau(xp, y, z); Dc.perso(xl - .34 * z, y, z, { qui: 5, short: 1, haut: '#7a4fd6', pose: { t: 2, te: 6, j1: [4, -2], j2: [-6, -10] }, mains: q > .02 ? [[.36, 1.92], [.20, 1.94]] : [[.30, 2.02], [.24, 2.0]], coude: -1 }); if (q > 0) D.ligne(Array.from({ length: 41 }, (_, i) => pos(Math.min(q, TT - .001) * i / 40)), '#7f8aa5', .055, .9, { tirets: 1 });
          const p = pos(q); C2.anneau(xp, y, z, { filet }); Dc.balle('basket', p[0], p[1], .125 * z, -q * 3); if (q > TT) C2.anneau(xp, y, z, { filet, devant: 1 });
          const e = v ? .27 : .29, bas = 1.35, fleches = (s, kv, kb, nom, A = 1) => { const [X, Y] = pos(s), V = [vx, vy - g * s], l = Math.hypot(...V); Dc.vec(X - .13, Y, 0, -bas, C.F, { al: kb * A, k: kb, w: .19 }); Dc.vec(X + .16, Y, 0, -bas, C.a, { al: kb * A, k: kb, w: .19 }); Dc.vec(X, Y, V[0] * e, V[1] * e, C.v, { al: kv * A, k: kv, w: .19 }); if (nom) { Dc.mot('v', X + V[0] * e + .32 * V[0] / l, Y + V[1] * e + .34 * V[1] / l + .05, .58, kv * A, { c: C.v, fleche: 1 }); Dc.mot(RES, X - .36, Y - 1.05, .54, kb * A, { c: C.F, fleche: 1, al: 'right' }); Dc.mot('a', X + .56, Y - 1.05, .58, kb * A, { c: C.a, fleche: 1 }); } };
          if (q < TT + .05) fleches(Math.min(q, TT), q > 0 ? 1 : 0, k(2, 'bas'), 1); if (regle > 0) for (const s of [.12, .603, .93]) { const [X, Y] = pos(s); Dc.balle('basket', X, Y, .125 * z, -s * 3, regle); fleches(s, k(3, 'ailleurs', .5, 0), regle, s === .603 ? 1 : 0); }
        }); lab(_('au ralenti', 'slow motion'), v ? 3.5 : 7.4, v ? 5.1 : 3.5, a2 * (1 - seg(t, tf, tf + .4)), P.gris, .46);
      }
    },

    7(t) {
      const v = D.v, al = scn(t, SC[7].t0), { T, k } = temps(t, 7), tv = T(0, 'v') + .1, tb = SC[7].beats[1].t0, te = SC[7].t1 - .4, rejoue = seg(t, tb - .2, tb + .3), q1 = t - tv + 4, dA = q => q < 0 ? 0 : q < 4 ? .375 * q * q : 6 + 3 * (q - 4), q2 = 4 * cl((t - tb) / (te - tb));
      const z = v ? 1.25 : 1.95, y = v ? -3.1 : -2.6, x = v ? -3.2 : -5.6, hz = v ? -1.72 : -1.05, scene = (A, q) => { const d = dA(q); C2.banquise(hz, z, A, { dx: d, soleil: v ? 0 : [9.3, 1.2] }); return C2.attelage(x, y, z, { d, v: Math.min(3, .75 * Math.max(0, q)), arret: q <= 0, al: A, neige: 1, e: v ? .60 : .70 }); };
      if (rejoue < 1) scene(al, q1); if (rejoue > 0) scene(al * rejoue, q2); const q = rejoue > .5 ? q2 : cl(q1, 0, 4), V = .75 * q, f = v ? .0088 : .0100, xe = v ? -4.3 : -9.2, ye = v ? 5.0 : 3.35;
      Dc.ecran(Dc.nb(q, 1) + ' s', xe, ye, al, .56, { w: 2.1 }); Dc.mot(Dc.q(V, 1, 'm/s'), v ? xe + 1.35 : xe, v ? ye : ye - 1.0, .62, al, { c: C.v, w: 750, al: v ? 'left' : 'center', note: false }); lab(Dc.nb(300) + ' kg', x + (v ? .1 : .05) * z, y + (v ? .62 : .52) * z, al * k(0, 'traineau'), P.blanc, v ? .46 : .56);
      const ks = [k(1, 'acc', .6), k(1, 'f', 1.5, -.6), k(1, 'f'), k(2, 'retient'), k(2, 'total', .9, -.3), k(2, 'total')], ym = y + (v ? 1.62 : 1.34) * z, xs = x + (v ? 0 : .2), sz = v ? .52 : .60; 
      Dc.vec(xs, ym + (v ? .66 : .78), 225 * f, 0, C.F, { al: al * ks[2], k: ks[2], w: .24 }); Dc.mot(Dc.q(225, 0, 'N'), xs + 225 * f + .2, ym + (v ? .68 : .80), sz, al * ks[2], { c: C.F, al: 'left', w: 750 }); Dc.vec(xs, ym, -150 * f, 0, C.Ff, { al: al * ks[3], k: ks[3], w: .22 }); Dc.mot(Dc.q(150, 0, 'N'), xs - 150 * f * .5 - .34, ym + .52, sz, al * ks[3], { c: C.Ff, w: 750 }); Dc.vec(xs, ym, 375 * f, 0, C.Fa, { al: al * ks[5], k: ks[5], w: .24 }); Dc.mot(Dc.q(375, 0, 'N'), xs + 375 * f + .2, ym, sz, al * ks[5], { c: C.Fa, al: 'left', w: 750 });
      const Y = v ? [3.45, 1.95, .85] : [3.36, 1.98, 1.0], cz = v ? .58 : .70, cx = v ? 0 : 3.4; Dc.eq([{ v: 'a', c: C.a, w: 750 }, ' = ', { f: ['Δv', 'Δt'] }, ' = ', { f: [Dc.q(3, 1, 'm/s'), Dc.q(4, 1, 's')] }, ' = ', { t: Dc.nb(.75, 2) + ' m/s²', c: '#c25000', w: 750 }], cx, Y[0], cz, al * ks[0]); Dc.eq([{ v: RES, c: C.F, w: 750 }, ' = m', { v: 'a', c: C.a, w: 750 }, ' = 300 × ' + Dc.nb(.75, 2) + ' = ', { t: Dc.q(225, 0, 'N'), c: C.F, w: 750 }], cx, Y[1], cz, al * ks[1]); Dc.eq([{ t: Dc.q(225, 0, 'N'), c: C.F, w: 750 }, ' + ', { t: Dc.q(150, 0, 'N'), c: C.Ff, w: 750 }, ' = ', { t: Dc.q(375, 0, 'N'), c: C.Fa, w: 750 }], cx, Y[2], cz * 1.05, al * ks[4]);
    },

    bilan(t) {
      const v = D.v, al = scn(t, SC.bilan.t0), { T, k } = temps(t, 'bilan'), q = 2.55 * cl((t - T(0, 'F') + .4) / (SC.bilan.t1 - T(0, 'F') + .4)), W = v ? 5.35 : 10.0, H = v ? 5.4 : 3.95, z = v ? 1.32 : 1.52;
      [[0, 1.0], [1, .25]].forEach(([plein, a], i) => { const d = dist(a, q), dx = v ? d * .8 : 0; allee(v ? (i ? 2.78 : -2.78) : -5.3, v ? 2.8 : (i ? -2.07 : 2.07), W, H, al, plein, z, (v ? -.35 : -2.5) + (d - dx) * z, { d, v: a * q, dx, f: k(0, 'F'), c: C.F, a, ka: k(0, 'a'), haut: v ? 2.72 : 0, l: v ? 1.05 : 1.3 }); });
      const X = v ? 0 : 5.3, s = v ? .92 : 1.15, Y = v ? [-1.45, -4.0] : [1.85, -1.65], ks = k(1, 'somme'), kd = k(1, 'divise'); Dc.eq([{ v: RES, c: C.F, w: 750, al: k(0, 'F') }, { t: ' = ', al: k(0, 'a') }, { t: 'm', al: k(0, 'm') }, { t: ' ', al: 0 }, { v: 'a', c: C.a, w: 750, al: k(0, 'a') }], X, Y[0], s, al, { note: false }); Dc.eq([{ b: [{ v: 'a', c: C.a, w: 750 }, ' = ', { f: [{ v: RES, c: C.F, w: 750, al: ks }, { t: 'm', al: kd }] }], c: P.or }], X, Y[1], s * .95, al * ks);
    }
  };
}
