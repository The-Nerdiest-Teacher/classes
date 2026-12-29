/* A box of books, a shopping cart, a sled, a bow. In each scene the arrows of the forces keep one scale: N = units of the picture for one newton. The force whose work is counted is pink in the whole lesson.
   Cart: 60 N over 5.0 m, from rest with 0.50 m/s²: 4.5 s. Sled and child: 30 kg, 294 N; the rope pulls with 50 N at 30°, friction 25 N, so the normal force is 269 N and a = 0.61 m/s²: 20 m take 8.1 s, 4.9 m/s at the end.
   Box of books: 100 N, carried over 20 m at 1.15 m/s. Bow: 240 N for one metre, drawn by 0.50 m: 120 N. */
const TRA = {
  cos: Math.cos(Math.PI / 6), a: (50 * Math.cos(Math.PI / 6) - 25) / 30, T: 0, ac: .5, Tc: Math.sqrt(20),
  /* the legs of someone who starts from rest with the acceleration a and has reached the speed v: a walk, then a run. Two steps are 1 m + 0.45 s × v long. p0 = where the walk begins */
  allure(v, a, p0 = 0) {
    const p = mod((v / .45 - Math.log(1 + .45 * v) / .2025) / a + p0, 1), k = seg(v, 2, 3), m = Dc.poses('marche', p); if (k <= 0) return m; const c = Dc.poses('court', p), q = (a, b) => Array.isArray(a) ? mix(a, b, k) : L(a || 0, b || 0, k);
    return { t: q(m.t, c.t), te: q(m.te, c.te), j1: q(m.j1, c.j1), j2: q(m.j2, c.j2), b1: q(m.b1, c.b1), b2: q(m.b2, c.b2), saut: q(0, c.saut) };
  },
  /* a strip across the whole picture, from the height y0 up to y1 */
  bande(y0, y1, c, al = 1) { const b = D.bords; D.plaque((b.l + b.r) / 2, (y0 + y1) / 2, b.r - b.l + 1, y1 - y0, c, al, 0); },
  /* winter goes by: d = metres travelled. The snow begins behind the sled, at the foot of the far trees. o.h = size of the trees */
  hiver(sol, z, d, al, o = {}) {
    const loin = sol + .13 * z, b = D.bords, s = d * z * .5, p = 4.4, h = o.h || .19, q = d * z; Dc.ciel('jour', al, { y: loin }); Dc.collines(loin - .02, o.mont || 1.3, al, { dx: d * z * 1.4, c: '#e4edf8', c2: '#d2e0f1' });
    for (let i = Math.floor((b.l + s - 3) / p); i * p - s < b.r + 3; i++) for (const [e, f] of [[1.7, .7], [0, 1]]) Dc.sapin(i * p + e + hasard(i + 50 + e) * 1.5 - s, loin, h * f * (.8 + .5 * hasard(i + 9 + e)), { h: 7, al: al * (f < 1 ? .65 : .92) });
    Dc.sol(loin, 'neige', al); for (let i = Math.floor((b.l + q) / 1.1); i * 1.1 - q < b.r + 1; i++) { const x = i * 1.1 - q + hasard(i) * .8, y = loin - .16 - hasard(i + 7) * (.13 * z + .75); D.ligne([[x, y], [x + .34 + .3 * hasard(i + 2), y]], '#c9d9ec', .06, al * .9); }
  },
  /* a street goes by: the far side with its houses, the road, then the sidewalk on which people walk. o.autos = [[x, direction, colour], ...] */
  rue(sol, z, d, al, o = {}) {
    const b = D.bords, loin = sol + .52 * z, bord = sol + .13 * z, s = d * z * .3, u = d * z * .5, C = ['#c3cfe0', '#d6cbbf', '#bfd0cf', '#d3c4cc', '#c9d2bd'], p = 5.3, q = d * z; Dc.ciel('jour', al, { y: loin });
    for (let i = Math.floor((b.l + s - 4) / p); i * p - s < b.r + 4; i++) Dc.immeuble(i * p - s, loin, .235, { w: 15 + 5 * hasard(i + 5), h: (D.v ? 18 : 12) + Math.floor(hasard(i + 60) * 4) * 3, c: C[mod(i, 5)], al });
    for (let i = Math.floor((b.l + u - 2) / 6.3); i * 6.3 - u < b.r + 2; i++) Dc.arbre(i * 6.3 + 2.4 - u, loin, .40, { h: 5.6, al, c: '#6fb35f' });
    TRA.bande(bord, loin, '#d3d9e4', al); TRA.bande(bord, loin - .10 * z, '#7b8397', al); for (let i = Math.floor((b.l + q * .8) / 2.6); i * 2.6 - q * .8 < b.r; i++) { const x = i * 2.6 - q * .8; D.ligne([[x, (bord + loin - .1 * z) / 2], [x + 1.2, (bord + loin - .1 * z) / 2]], '#f0dfa6', .05, al); }
    for (const [x, sens, c] of o.autos || []) Dc.auto(x, bord + .05 * z, z * .62, { sens, c, d: sens * x / z / .62, al, chauffeur: 1 });
    Dc.sol(bord, 'beton', al); D.ligne([[b.l - 1, bord], [b.r + 1, bord]], '#eef1f6', .12, al); for (let i = Math.floor((b.l + q) / (1.5 * z)); i * 1.5 * z - q < b.r + 2; i++) { const x = i * 1.5 * z - q; D.ligne([[x, bord - .08], [x - .62, bord - 1.3]], '#a3abbb', .045, al); } D.ligne([[b.l - 1, bord - 1.3], [b.r + 1, bord - 1.3]], '#9aa3b4', .07, al);
  },
  /* the inside of a grocery store: x0 = the place of the zero mark, so that the shelves move with the camera */
  magasin(x0, sol, z, o = {}) {
    const b = D.bords, loin = sol + .13 * z; TRA.bande(loin, b.h + 1, '#f4f0e6'); C4.rayons(x0 - 9.1 * z, x0 + (o.long || 14.3) * z, loin, z, 1);
    if (o.lampes) for (let i = -3; i < 6; i++) { const x = x0 + (i * 2.6 + .9) * z; D.ligne([[x, b.h], [x, o.lampes + .2]], '#b9c2d2', .05); D.plaque(x, o.lampes, 1.5 * z, .16, '#8a94aa', 1, .06); D.plaque(x, o.lampes - .12, 1.4 * z, .12, '#fff6cf', 1, .05); }
    Dc.sol(loin, 'beton'); for (let i = -9; i < (o.long || 16); i++) D.ligne([[x0 + i * z, loin - .06], [x0 + (i - .34) * z, loin - .13 * z - 2.4]], '#b7bfcd', .04, .7);
  },
  /* someone who holds or carries the box of books (100 N): o.p = phase of the walk, o.arret = 0 (walks) to 1 (stands), o.tremble. Gives the middle of the box */
  porteur(x, sol, z, o = {}) {
    const j = o.tremble || 0, dy = j * (.011 * Math.sin(o.t * 41) + .008 * Math.sin(o.t * 67)), w = .40, h = .29, X = .335, Y = .985 + dy, m = Dc.poses('marche', o.p || 0), e = Dc.poses('debout'), a = o.p == null ? 1 : o.arret || 0;
    Dc.perso(x, sol, z, { qui: 1, al: o.al, pose: { t: L(-2, -5, a), te: L(2, 5, a), j1: mix(m.j1, e.j1, a), j2: mix(m.j2, e.j2, a) }, mains: [[.30, Y - .015], [.36, Y - .01]], coude: -1, dans: g => C4.carton_(g, X, Y, w, h) }); D.big(Dc.tr('livres', 'books'), x + (X + .02) * z, sol + (Y + h * .46) * z, .105 * z, o.al ?? 1, { c: '#6e4a26', w: 750, note: false }); return [x + X * z, sol + (Y + h / 2) * z];
  },
  /* someone pushes the cart, which has travelled d metres from rest (o.p: at a steady speed instead). Gives the place of the hands */
  chariot(x, sol, z, d, o = {}) {
    const pose = o.p == null ? TRA.allure(Math.sqrt(2 * TRA.ac * Math.max(0, d)), TRA.ac, .12) : Dc.poses('marche', o.p); C4.epicerie(x, sol, z, { d }); Dc.perso(x - 1.12 * z, sol, z, { qui: 4, pose: { ...pose, t: 11, te: -5 }, mains: [[.565, 1.035], [.545, 1.03]], coude: -1 }); return [x - .54 * z, sol + 1.035 * z];
  }
};
TRA.T = Math.sqrt(40 / TRA.a);

/* the picture of the exercise: a crate of 20 kg pulled over a wooden floor with 120 N at 30°. Friction 60 N, normal force 136 N, all at the same scale. 18 × 8 units */
const PLANCHES = { forces(d) { Dc.sur(d, () => {
  const sol = -1.05, x = -3.4, w = 2.1, h = 1.5, N = .0172, c = [x, sol + h / 2], z = 2.35, A = [x + w / 2, c[1]], H = [A[0] + 2.75, A[1] + 2.75 * Math.tan(Math.PI / 6)]; TRA.bande(sol, 5, '#f1ece2'); D.plaque(6.6, 1.5, 2.6, 2.9, '#ffffff', 1, .05); D.plaque(6.6, 1.5, 2.3, 2.6, '#bfe0f7', 1, .03); D.plaque(6.6, 1.5, 2.3, .1, '#ffffff', 1, 0); Dc.sol(sol, 'bois');
  Dc.corde([A, H], 1, { c: '#e9d3a8', w: .1 }); Dc.perso(H[0] + .46 * z, sol, z, { qui: 5, manches: 1, pose: { ...Dc.poses('marche', .22), t: 16, te: -6 }, mains: [[-.46, (H[1] - sol) / z], [-.42, (H[1] - sol) / z]], coude: 1 }); Dc.caisse(x, sol, w, h, {});
  Dc.vec(...c, 0, 136 * N, Dc.C.FN, { w: .22 }); Dc.vec(...c, 0, -196 * N, Dc.C.Fg, { w: .22 }); Dc.vec(...A, 120 * N * TRA.cos, 60 * N, Dc.C.Fa, { w: .22 }); Dc.vec(x - w / 2, sol + .1, -60 * N, 0, Dc.C.Ff, { w: .22 }); Dc.vec(.3, -2.6, 5.4, 0, Dc.C.d, { w: .22 });
}); } };

function creerFilm({ at, SC, _, LG }) {
  const { lab, C, P } = Dc, c30 = TRA.cos;
  /* what every scene needs: tall picture?, opacity of the step, moment of a word, k = "this word has been said" (0 to 1), ap = the same some seconds later, start of a sentence */
  const ici = (n, t) => { const T = (i, m) => at(n, i, m); return { v: D.v, al: Dc.scn(t, SC[n].t0), T, k: (i, m, d) => C4.dit(t, T(i, m), d), ap: (i, m, s) => seg(t, T(i, m) + s, T(i, m) + s + .5), b: i => SC[n].beats[i].t0 }; };
  /* metres travelled by the sled or by the cart when its film starts at t0, and again at t1: the film first goes back to its beginning */
  const run = (t, a, T, t0, t1) => { const p = q => .5 * a * C4.film(t, q, T, .5) ** 2; return t1 == null || t < t1 - .7 ? p(t0) : t < t1 ? p(t0) * (1 - seg(t, t1 - .65, t1 - .1)) : p(t1); };

  /* the bus stop, e metres farther along the sidewalk than the person at x */
  const arret = (x, sol, z, e, al) => { C4.abribus(x + (e - .15) * z, sol + .06 * z, z, { al }); C4.arret(x + (e + 2.12) * z, sol + .04 * z, z * .88, { al }); };
  /* the sled scene after d metres. o = { x, z, sol, derriere: what is drawn behind the sled, ... }. Gives the places of C4.traineau and the hand that pulls */
  const luge = (al, d, o = {}) => {
    const v = D.v, z = o.z || (v ? 2.6 : 2.9), sol = o.sol ?? (v ? -1.9 : -2.5), x = o.x ?? (v ? -3.2 : -7.2), w = Math.sqrt(2 * TRA.a * d); TRA.hiver(sol, z, d, al, o); if (o.derriere) o.derriere(); const S = C4.traineau(x, sol, z, { al });
    for (let i = 0; i < 9; i++) { const q = mod(d * .9 + i / 9 + hasard(i), 1), X = x - (.50 + .62 * q) * z; D.ball_([X, sol + (.03 + (.30 + .30 * hasard(i + 3)) * q * (1 - q)) * z], .045 + .05 * hasard(i + 6), '#ffffff', al * cl(w / 3) * (1 - q)); }
    const H = C4.tireur(S.corde, sol, z, 30, { al, pose: TRA.allure(w, TRA.a, .2), penche: L(12, 17, cl(w / 4)) }); return { ...S, H, z, sol, x, w };
  };
  /* the 20 m travelled, as a map at the foot of the picture */
  const carte = (x0, x1, y, d, al) => {
    if (al < .01) return; const X = L(x0, x1, cl(d / 20)); D.ligne([[x0, y], [x1, y]], '#8fa3c0', .05, al); for (let i = 0; i <= 4; i++) { const q = L(x0, x1, i / 4); D.ligne([[q, y - .12], [q, y + .12]], '#6f83a3', .05, al); D.big(i * 5 + (i === 4 ? ' m' : ''), q, y - .44, .42, al, { w: 600, note: false }); }
    if (X - x0 > .1) Dc.vec(x0, y, X - x0, 0, C.d, { al, w: .17 }); Dc.mot('Δd', (x0 + X) / 2, y + .42, .5, al * seg(X - x0, 1.2, 2), { c: C.d, w: 750 });
  };

  return {
    0(t) {
      const { v, al, T, k } = ici(0, t), z = v ? 2.35 : 2.5, sol = v ? -3.5 : -2.75, x = v ? -.6 : -1.7, a = T(0, 'boite') - 1.2, b = T(0, 'tremblent'), q = seg(t, b - 1.1, b + .9), Z = L(1, 1.28, q), cx = L(0, v ? .72 : .3, q), cy = L(0, v ? -.95 : .48, q), tr = seg(t, b - .5, b + .4), autos = []; let B;
      /* one minute goes by in a few seconds: the cars rush past */
      for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1, u = (t - a - .2 - i * (b - a - 1.4) / 5) / 1.0; if (u > 0 && u < 1) autos.push([s * L(-15, 15, u), s, ['#d8322a', '#1f7fe0', '#ffb81c', '#f4f6fa', '#12884f', '#7a4fd6'][i]]); }
      D.camera(cx, cy, Z, () => { TRA.rue(sol, z, 20, al, { autos }); arret(x, sol, z, 0, al); B = TRA.porteur(x, sol, z, { al, tremble: tr, t }); if (tr > .02) { for (const [e, c] of [[-1, 0], [-1, .5], [1, .3]]) { const u = mod(t * .9 + c, 1), X = x + (e < 0 ? -.13 : .13) * z; D.ball_([X + e * .12 * z * u, sol + (1.70 - .38 * u * u) * z], .055 * (1 - .4 * u), '#3f9be0', al * tr * Math.sin(Math.PI * u)); } for (const e of [-1, 1]) for (const [r, w] of [[.10, 1], [.17, .6]]) D.ligne([-1, 0, 1].map(m => [B[0] + e * (.22 * z + r * z) - e * Math.abs(m) * .05 * z, B[1] + m * .11 * z]), INK, .035, al * tr * w * (.55 + .45 * Math.sin(t * 34 + r * 60))); } });
      const p = [(B[0] - cx) * Z, (B[1] - cy) * Z], u = k(1, 'aucun'); Dc.nom(_('travail sur la boîte :|0 joule', 'work done on the box:|0 joules'), v ? 1.9 : 6.4, v ? -4.1 : -1.0, p, .25 * z * Z, { al: al * u, size: v ? .52 : .6, bg: P.or });
      Dc.chrono(v ? -3.9 : 8.4, v ? 4.1 : 2.45, v ? .95 : 1.0, 60 * lin(t, a, b), al, { dec: 0, size: .5 });
    },

    1(t) {
      const { v, al, T, k, ap, b } = ici(1, t), p = seg(t, b(3) - .25, b(3) + .35);
      if (p < .99) D.groupe(al * (1 - p), () => {
        const z = v ? 1.62 : 2.4, sol = v ? -1.75 : -2.1, t2 = b(1) + .55, d = run(t, TRA.ac, TRA.Tc, T(0, 'chariot') - 1.0, t2), x0 = v ? L(-1.5, -4.6, d / 5) : -6.1, X = x0 + d * z, N = v ? .030 : .040, e = seg(t, t2 - .1, t2 + .3), yA = sol - (v ? .85 : 1.4), yT = sol - (v ? 2.35 : .62);
        TRA.magasin(x0, sol, z, v ? { lampes: 5.0 } : {}); const H = TRA.chariot(X, sol, z, d), f = k(0, 'force'), dd = k(0, 'dist', .9);
        Dc.vec(H[0], H[1] + .02, 60 * N, 0, C.Fa, { al: f, k: f, w: .2, nom: 'F', val: '60 N', nu: 1, size: v ? .52 : .6, ou: .62 }); C4.flux([H[0] + .2, H[1] + .15], [X + .2 * z, sol + .72 * z], t, k(1, 'sens') * (1 - seg(t, b(2) - .5, b(2))), { h: -.5, large: .35, r: v ? .08 : .1 });
        D.ligne([[x0, sol - .04], [x0, yA - .24]], '#0b5c33', .05, dd, { tirets: 1 }); if (d > .06) Dc.vec(x0, yA, d * z, 0, C.d, { al: dd, w: .18 }); Dc.mot('Δd = ' + Dc.q(d, 1, 'm'), v ? x0 : x0 - .35, v ? yA - .56 : yA, v ? .54 : .58, dd, { c: C.d, w: 750, al: v ? 'left' : 'right' });
        /* 60 J for each metre of floor */
        if (e > 0) for (let i = 0; i < 5; i++) { const q = cl(d - i); D.plaque(x0 + (i + .5) * z, yT, z - .09, .7, 'rgba(255,255,255,.55)', e, .1); if (q > .03) D.plaque(x0 + i * z + .045 + q * (z - .09) / 2, yT, q * (z - .09), .7, '#ffc0db', e, .1); if (q > .9) D.big('60 J', x0 + (i + .5) * z, yT, v ? .44 : .5, e * seg(q, .9, 1), { c: '#8f0f56', w: 750 }); }
        Dc.mot(_('travail', 'work'), v ? x0 : x0 - .35, v ? yT - .78 : yT, v ? .54 : .6, k(1, 'travail'), { c: '#8f0f56', w: 750, al: v ? 'left' : 'right' });
        const r = k(2, 'res'), c = seg(t, T(2, 'd') + .35, T(2, 'd') + .85), F = [{ t: 'W', w: 750 }, ' = ', { t: 'F', c: C.Fa, w: 750, al: k(2, 'f') }, ' ', { t: 'Δd', c: C.d, w: 750, al: k(2, 'd') }]; if (v) { Dc.eq(F, 0, 3.95, .9, k(2, 'f', .7)); Dc.eq([{ t: '= 60 N × ' + Dc.q(5, 1, 'm') + ' = ', al: c }, { b: [{ t: '300 J', w: 750 }], al: r }], 0, 2.6, .74, c); } else Dc.eq([...F, { t: '  =  60 N × ' + Dc.q(5, 1, 'm') + '  =  ', al: c }, { b: [{ t: '300 J', w: 750 }], al: r }], 0, 3.62, .78, k(2, 'f', .7));
      });
      if (p > .01) D.groupe(al * p, () => {
        /* a kitchen: an apple goes up one metre along a ruler */
        const z = 4.5, tab = v ? -3.0 : -2.7, S = tab - .74 * z, x = v ? -3.5 : -5.7, h = seg(t, T(3, 'pomme') - .7, T(3, 'metre') + .5), xp = x + .37 * z, yp = tab + (.042 + h) * z, xr = xp + (v ? 2.35 : 2.6), q = D.bords; TRA.bande(q.b - 1, q.h + 1, '#f5ead9'); TRA.bande(q.b - 1, tab + .55, '#e6d5bb'); TRA.bande(tab + .5, tab + .62, '#cfb992');
        const wx = v ? 2.9 : 6.3, wy = v ? 1.6 : 2.0; D.plaque(wx, wy, v ? 3.8 : 5.0, 3.4, '#ffffff', 1, .06); Dc.vue(wx, wy, v ? 3.4 : 4.6, 3.0, 1, (w, H) => { Dc.ciel('jour'); Dc.collines(-H / 2 + .2, 1.0); Dc.arbre(w * .22, -H / 2, .42, { h: 5 }); Dc.nuage(-w * .2, .7, 1.5); }, { r: .02 }); D.plaque(wx, wy, .12, 3.0, '#ffffff', 1, 0); D.plaque(wx, wy - 1.75, v ? 4.2 : 5.5, .2, '#ffffff', 1, .05);
        if (!v) { D.plaque(-9.9, S + .9 * z, 3.3, 1.8 * z, '#dfe5ee', 1, .18); D.ligne([[-11.5, S + 1.12 * z], [-8.3, S + 1.12 * z]], '#b9c2d2', .07); for (const [a, c] of [[1.22, 1.5], [.72, 1.04]]) D.ligne([[-8.65, S + a * z], [-8.65, S + c * z]], '#8a94aa', .13); }
        for (const a of [v ? -3.0 : -4.2, v ? 4.6 : 3.4]) D.ligne([[a, tab - .3], [a, q.b - 1]], '#a06f3c', .3, 1); D.plaque(v ? .8 : -.4, tab - .16, v ? 9.0 : 8.9, .34, '#c98f58', 1, .06); D.plaque(v ? .8 : -.4, tab - .04, v ? 9.0 : 8.9, .10, '#e3b277', 1, .04);
        const bx = v ? 3.9 : 2.9; for (const [a, c, m] of [[-.42, .52, '#d8322a'], [.38, .52, '#e0563a'], [0, .78, '#c9281f']]) C4.pomme(bx + a, tab + c, .25, 1, m); Dc.plume(bx, tab, 1, {}, (g, p_) => p_('M-1.0 .55 H1.0 C.92 .18 .60 .02 .34 0 H-.34 C-.60 .02 -.92 .18 -1.0 .55 Z', ['#5f9fd6', '#3b76b4', .55, 0]));
        Dc.regle([xr, tab], [xr, tab + z], { de: 0, a: 100, pas: 20, unit: 'cm', h: .56, size: .36 }); Dc.perso(x, S, z, { qui: 2, h: 1.75, pose: { t: 2, te: L(10, -16, h) }, mains: [[.37 - .045, .74 + .025 + h], null], coude: -1 });
        const f = k(3, 'pomme', .2) * seg(h, .02, .1), e = k(3, 'metre'), g = ap(3, 'metre', .5); if (f > .02) Dc.vec(xp, yp, 0, 1.3, C.Fa, { al: f, k: f, w: .19 }); C4.pomme(xp, yp, .058 * z); Dc.mot('F = 1 N', xp + .3, yp + .95, .54, f, { c: C.Fa, w: 750, al: 'left' });
        if (h > .02) Dc.vec(xr + .95, tab, 0, h * z, C.d, { al: e, w: .19 }); Dc.mot('Δd = 1 m', xr + 1.25, tab + 2.0, .54, e, { c: C.d, w: 750, al: 'left' }); Dc.eq([{ b: ['W = 1 N × 1 m = ', { t: '1 J', w: 750 }] }], v ? 0 : 6.3, v ? 4.75 : -.75, v ? .76 : .78, g);
      });
    },

    2(t) {
      const { v, al, T, k, b } = ici(2, t), t0 = T(0, 'traineau') - .9, d = run(t, TRA.a, TRA.T, t0, b(2) + .3), s = luge(al, d), A = s.corde, N = v ? .060 : .070, an = k(0, 'corde'), f = k(1, 'force'), hx = k(1, 'avant'), hy = k(1, 'haut'), nul = k(2, 'monte'), oui = k(2, 'fait'); carte(v ? -4.6 : -9.3, v ? 4.6 : -.3, v ? -2.85 : -3.45, d, al * seg(t, t0 - .3, t0 + .2));
      D.ligne([A, [A[0] + (v ? 3.1 : 3.4), A[1]]], INK, .05, al * an, { tirets: 1 }); Dc.angle(...A, v ? 1.35 : 1.5, 0, 30, '30°', al * an, { size: v ? .48 : .52, dist: .62 });
      Dc.vec(...A, 50 * N * c30, 25 * N, C.Fa, { al: al * f * (1 - .62 * nul), k: f, w: .21 }); Dc.mot('50 N', A[0] + 25 * N * c30 - .5, A[1] + 12.5 * N + .62, v ? .52 : .58, al * f * (1 - nul), { c: C.Fa, w: 750 }); if (oui > 0) { Dc.vec(...A, 50 * N * c30, 0, C.Fa, { al: al * oui, k: oui, w: .24 }); C4.flux([A[0] + .7, A[1] + .15], [s.centre[0], s.centre[1] + .1], t, al * oui * (1 - seg(t, b(4) - .4, b(4))), { h: .3, large: .3 }); }
      /* the arrow of the force is copied beside the scene, larger, and cut into its two components */
      const O = v ? [-1.2, 3.3] : [4.2, 1.6], M = v ? .074 : .088, g = seg(t, T(1, 'force') + .5, T(1, 'force') + 1.3), o = mix(A, O, g), m = L(N, M, g), X = 50 * M * c30, Y = 25 * M, z = v ? .48 : .52; if (g < .02) return; if (g > .9) D.ligne([O, [O[0] + X + .5, O[1]]], INK, .04, al * seg(g, .9, 1) * (1 - hx), { tirets: 1 });
      const pr = al * hy * (1 - .55 * nul); D.ligne([[O[0], O[1] + Y], [O[0] + X, O[1] + Y]], C.Fa, .045, pr, { tirets: 1 }); D.ligne([[O[0] + X, O[1]], [O[0] + X, O[1] + Y]], C.Fa, .045, al * hx * (1 - .55 * nul), { tirets: 1 }); Dc.vec(...O, 0, Y, C.Fa, { al: al * hy * (1 - .68 * nul), k: hy, w: .19 }); Dc.vec(...O, X, 0, C.Fa, { al: al * hx, k: hx, w: .19 + .06 * oui });
      Dc.vec(o[0], o[1], 50 * m * c30, 25 * m, C.Fa, { al: al * (1 - .5 * nul), w: .21 }); Dc.angle(...O, 1.15, 0, 30, '30°', al * seg(g, .9, 1), { size: z, dist: .58 }); Dc.mot('F = 50 N', O[0] + X + .3, O[1] + Y - .25, v ? .54 : .6, al * seg(g, .8, 1), { c: C.Fa, w: 750, al: 'left' });
      lab(nul > .5 ? _('aucun travail', 'no work') : _('vers le haut', 'upward'), O[0] - (v ? 2.2 : 2.4), O[1] + Y * .72, al * hy * (1 - seg(t, b(3) - .3, b(3) + .1)) * (nul > .5 ? 2 * nul - 1 : 1 - 2 * nul), nul > .5 ? P.gris : P.rose, z); lab(oui > .5 ? _('fait un travail', 'does work') : _('vers l’avant', 'forward'), O[0] + X / 2, O[1] - .55, al * hx * (1 - seg(t, b(3) - .3, b(3) + .1)) * (oui > .5 ? 2 * oui - 1 : 1 - 2 * oui), oui > .5 ? P.or : P.rose, z); D.croix(O[0], O[1] + Y * .5, .25, al * nul * (1 - seg(t, b(3) - .3, b(3) + .1)));
      const x = v ? 0 : 6.2; Dc.eq(['50 N × cos 30° = ', { t: Dc.q(43.3, 1, 'N'), c: C.Fa, w: 750, al: k(3, 'val') }], v ? .2 : x - .1, O[1] - .72, v ? .56 : .66, al * k(3, 'cos')); Dc.eq(['W = ', { t: Dc.q(43.3, 1, 'N'), c: C.Fa, w: 750 }, ' × ', { t: '20 m', c: C.d, w: 750 }, ' = ', { t: '866 J', w: 750 }], x, v ? -4.15 : -.14, v ? .6 : .7, al * k(3, 'res', .9)); C4.travail(x, v ? -5.02 : -1.35, v ? .74 : 1.0, al * k(4, 'f', .6), { k: [1, .15 + .85 * k(4, 'd'), .15 + .85 * k(4, 'c')] });
    },

    3(t) {
      const { v, al, T, k, ap, b } = ici(3, t), z = v ? 2.35 : 2.5, sol = v ? -2.7 : -2.45, x = v ? -1.5 : 3.9, fin = b(3) + .1, H = fin - SC[3].t0 + 1, d = 20 + 1.15 * (C4.film(t, fin - H, H, .35) - H), la = seg(d, 19.2, 20), N = .025, voit = 1 - seg(t, b(3) - .1, b(3) + .4);
      const auto = (q, s) => { const u = (t - q) / 2.6; return u > 0 && u < 1 ? [[s * L(-15, 15, u), s, s > 0 ? '#1f7fe0' : '#ffb81c']] : []; }; TRA.rue(sol, z, d, al, { autos: [...auto(SC[3].t0 + 1, 1), ...auto(b(1) + 3.2, -1)] }); arret(x, sol, z, 20 - d, al); carte(v ? -4.6 : -9.3, v ? 4.6 : -.3, v ? -4.0 : -3.3, Math.max(0, d), al * voit);
      const tr = seg(t, b(3) + .9, b(3) + 1.6), B = TRA.porteur(x, sol, z, { al, p: mod(d / 1.4, 1), arret: la, tremble: tr, t }), h = k(1, 'haut'), e = k(1, 'avant'), g = k(1, 'angle'), plat = seg(t, T(1, 'angle') + .6, T(1, 'angle') + 1.2) * voit;
      /* the box keeps its height: a dashed line where it has been */
      D.ligne([[Math.max(D.bords.l, B[0] - Math.max(0, d) * z), B[1]], [B[0] - .24 * z, B[1]]], INK, .055, al * plat, { tirets: 1 }); lab(_('même hauteur', 'same height'), v ? -3.9 : .3, B[1] + (v ? .55 : -.55), al * plat, P.blanc, v ? .42 : .5);
      Dc.vec(...B, v ? 2.6 : 3.1, 0, C.d, { al: al * e * voit, k: e, w: .2 }); Dc.mot('Δd', B[0] + (v ? 2.2 : 2.6), B[1] + .5, .58, al * e * voit, { c: C.d, w: 750 }); Dc.vec(...B, 0, 100 * N, C.Fa, { al: al * h * voit, k: h, w: .2 }); Dc.mot('F = 100 N', B[0] + .34, B[1] + 100 * N - .1, v ? .56 : .6, al * h * voit, { c: C.Fa, w: 750, al: 'left' }); Dc.droit(...B, .4, 0, al * g * voit); Dc.mot('90°', B[0] + .52, B[1] + .74, .54, al * g * voit, { al: 'left' });
      const X = v ? 0 : -4.9, Y = v ? [4.85, 3.7] : [3.0, 1.65], a = v ? .66 : .84; Dc.eq([{ b: ['cos 90° = ', { t: '0', w: 750, c: C.F }], c: '#ffffff' }], X, Y[0], a, al * k(2, 'zero') * voit); Dc.eq([{ b: ['W = 100 N × 20 m × 0 = ', { t: '0 J', w: 750 }] }], X, Y[1], v ? .58 : .7, al * k(2, 'nul') * voit);
      /* at the stop: the muscles warm up, nothing goes to the box */
      Dc.eq([{ b: ['Δd = 0'], c: P.vert }], X, Y[0], a, al * ap(3, 'arret', .5)); Dc.eq([{ b: ['W = 100 N × 0 m = ', { t: '0 J', w: 750 }] }], X, Y[1], v ? .58 : .7, al * k(3, 'aussi')); const mu = al * k(3, 'muscles', .1), E = [x - .08 * z, sol + 1.18 * z]; C4.flux(E, [E[0] - (v ? 1.3 : 2.0), E[1] + (v ? 1.5 : 1.1)], t, mu, { h: -.2, c: '#ff8a3c', large: .7 }); lab(_('chaleur', 'heat'), E[0] - (v ? 1.7 : 2.7), E[1] + (v ? 1.95 : 1.35), mu, P.orange, v ? .5 : .56);
    },

    4(t) {
      const { v, al, T, k, b } = ici(4, t), d = run(t, TRA.a, TRA.T, SC[4].t0 + .35, b(2) + .2), lo = al * k(3, 'sort', 1.0), R = v ? 1.5 : 1.95, Q = v ? [-2.6, 4.0] : [5.5, .1], N = v ? .062 : .07, f = k(0, 'frottement'), fin = seg(t, b(3) - .15, b(3) + .35),
        s = luge(al, d, { x: v ? -2.2 : -5.5, derriere: () => { const a = v ? [-2.46, -1.85] : [-5.8, -2.45], e = Math.hypot(Q[0] - a[0], Q[1] - a[1]), n = [-(Q[1] - a[1]) / e * R * .96, (Q[0] - a[0]) / e * R * .96]; D.ligne([a, [Q[0] + n[0], Q[1] + n[1]], [Q[0] - n[0], Q[1] - n[1]]], '#fff', 0, lo * .5, { ferme: 1, plein: '#fff' }); } }), G = [s.x - .52 * s.z, s.sol + .07]; carte(v ? -4.6 : -9.3, v ? 4.6 : -.3, v ? -2.85 : -3.45, d, al);
      Dc.vec(...G, -25 * N, 0, C.Ff, { al: al * f, k: f, w: .22 }); Dc.mot('F~f~ = 25 N', v ? -4.3 : G[0] - 1.75, G[1] + (v ? .98 : .66), v ? .52 : .6, al * f, { c: C.Ff, w: 750 }); C4.flux([s.x - .1 * s.z, s.sol + .1], [s.x - .55 * s.z, s.sol - (v ? .55 : .6)], t, al * k(2, 'prend'), { h: .3, c: '#ff8a3c' });
      /* the two arrows from the same point, to read the angle */
      const X = v ? 0 : 6.3, Y = v ? 4.25 : 2.6, an = al * k(1, 'angle') * (1 - fin), l = v ? 2.4 : 2.5; if (an > .01) { Dc.vec(X, Y, l, 0, C.d, { al: an, w: .2, nom: 'Δd', nu: 1, size: .58, cote: -1, ou: .62 }); Dc.vec(X, Y, -l, 0, C.Ff, { al: an, w: .2, nom: 'F~f~', nu: 1, size: .58, cote: 1, ou: .62 }); Dc.angle(X, Y, .62, 0, 180, '180°', an, { size: .54, dist: .42 }); D.ball_([X, Y], .13, INK, an); }
      Dc.eq(['cos 180° = ', { t: '−1', w: 750, c: C.F }], X, v ? 2.75 : 1.02, v ? .66 : .78, al * k(1, 'moins') * (1 - fin)); Dc.eq(['W = 25 N × 20 m × (−1)'], X, v ? -4.1 : -.06, v ? .6 : .68, al * k(2, 'res', 1.7) * (1 - fin));
      Dc.eq([{ b: [{ t: 'W = −500 J', w: 750 }], c: '#f6d9c6' }], v ? 0 : L(X, 5.5, fin), v ? -5.0 : L(-1.2, 3.2, fin), v ? .72 : .84, al * k(2, 'res')); const cr = al * k(3, 'direction', .1) * (1 - seg(t, T(3, 'sort') - 1.3, T(3, 'sort') - .9)), ax = v ? 3.95 : 9.8, ay = v ? -5.0 : 3.2; Dc.vec(ax + 1.15, ay, -2.3, 0, '#8a94ab', { al: cr, w: .22 }); D.croix(ax + .1, ay, .34, cr);
      if (lo > .01) { D.ring(s.x - .1 * s.z, s.sol + .06, .2, lo, '#ffffff', .07); D.loupe(null, ...Q, R, lo, () => C4.patin(R, d * 1.5 + t * .5, t, seg(t, T(3, 'sort') - .6, T(3, 'sort') + .3))); lab(_('la neige et le patin|se réchauffent un peu', 'the snow and the runner|warm up a little'), v ? 2.35 : Q[0], v ? 4.2 : -2.95, al * k(3, 'sort'), P.orange, v ? .46 : .52); }
    },

    5(t) {
      const { v, T, k, b } = ici(5, t), al = 1, t3 = b(3) + .25, d = run(t, TRA.a, TRA.T, T(1, 'frottement') + .3 - TRA.T - .5, t3), dB = t > t3 - .7 ? 20 : d, N = v ? .0098 : .0125, s = luge(al, d, { z: v ? 1.62 : 2.0, sol: v ? 1.75 : -.72, x: v ? -2.3 : -6.9, h: v ? .15 : .17, mont: 1.0 }), M = [s.x - .05 * s.z, s.sol + .42 * s.z], gr = k(0, 'grandes') * (1 - seg(t, b(1) - .2, b(1) + .2)), pale = 1 - .55 * seg(t, b(1) - .2, b(1) + .3), m = v ? .48 : .56, w = .17;
      Dc.vec(...M, 0, 269 * N, C.FN, { al: pale, w: w + .07 * gr }); Dc.vec(...M, 0, -294 * N, C.Fg, { al: pale, w: w + .07 * gr }); Dc.vec(...s.corde, 50 * N * c30, 25 * N, C.Fa, { w: w + .05 * k(1, 'corde') }); Dc.vec(s.x - .52 * s.z, s.sol + .05, -25 * N, 0, C.Ff, { w: w + .05 * k(1, 'frottement') });
      Dc.mot('F~N~ = 269 N', M[0] - .3, M[1] + 269 * N - .3, m, pale, { c: C.FN, w: 750, al: 'right' }); Dc.mot('F~g~ = 294 N', M[0] - .3, M[1] - 294 * N + .3, m, pale, { c: C.Fg, w: 750, al: 'right' }); Dc.mot('F~a~ = 50 N', s.corde[0] + (v ? .15 : .2), s.corde[1] + (v ? .95 : 1.1), m, 1, { c: C.Fa, w: 750 }); Dc.mot('F~f~ = 25 N', s.x - .62 * s.z, s.sol + (v ? .42 : .5), m, 1, { c: C.Ff, w: 750, al: 'right' });
      /* the displacement, at 90° to the two largest forces */
      const yd = s.sol - (v ? .85 : 1.1), ld = d * (v ? .27 : .235); Dc.droit(M[0], yd, .3, 0, seg(ld, .5, 1)); if (ld > .1) { Dc.vec(M[0], yd, ld, 0, C.d, { w: .17 }); Dc.mot('Δd = ' + Dc.q(d, 0, 'm'), M[0] + .5, yd - .5, m, seg(ld, .3, .8), { c: C.d, w: 750, al: 'left' }); }
      /* the work of each force grows with the distance */
      const X = v ? 0 : 5.35, W = v ? 10.5 : 9.3, cy = v ? -3.12 : 0, hh = v ? 4.95 : 7.8, y = v ? -3.45 : -.95, e = v ? .0022 : .0039, p = (W - .5) / 5, x = i => X - W / 2 + .25 + p * (i + .5), bw = p * .6, B = [[0, C.FN, 'W~N~'], [0, C.Fg, 'W~g~'], [50 * c30 * dB, C.Fa, 'W~a~'], [-25 * dB, C.Ff, 'W~f~']], z = v ? .5 : .58, q = v ? .44 : .52, a1 = seg(t, T(2, 'additionne') - .4, T(2, 'additionne') + .3), a2 = seg(t, T(2, 'additionne') + .3, T(2, 'reste') - .1), a3 = seg(t, T(2, 'reste') - .1, T(2, 'reste') + .3), J = n => (Math.round(n) > 0 ? '+' : '') + Dc.nb(Math.round(n)) + ' J'; D.carte(X, cy, W, hh, 1, '#ffffff');
      B.forEach(([n, c, s_], i) => { if (Math.abs(n) * e > .02) D.plaque(x(i), y + n * e / 2, bw, Math.abs(n) * e, c, 1, .04); D.big(s_, x(i), y + (n < -1 ? .42 : -.42), z, 1, { c: sombre(c, .08), w: 750, note: false }); D.big(J(n), x(i), y + n * e + (n < -1 ? -.36 : .36), q, 1, { w: 700, note: false }); if (i < 2 && gr > .01) D.cadreDe(x(i), y, p * .92, 1.7, gr, GOLD); });
      if (a1 > 0) { const H = 866 * e, h = 500 * e; D.plaque(L(x(2), x(4), a1), y + H / 2, bw, H, C.Fa, a1 * (1 - a3), .04); if (a2 > 0) D.plaque(L(x(3), x(4), a2), L(y - h / 2, y + H - h / 2, a2), bw, h, C.Ff, a2 * (1 - .82 * a3), .04); if (a3 > 0) { D.plaque(x(4), y + (H - h) / 2, bw, H - h, C.F, a3, .04); D.big('+366 J', x(4), y + (H - h) + .36, q, a3, { w: 750, note: false }); } D.big('total', x(4), y - .42, z * .94, a1, { c: sombre(C.F, .1), w: 750, note: false }); }
      const xs = x(1) + (v ? .62 : .42), ys = y + (v ? 2.1 : 3.4), dy = v ? .56 : .74, zs = v ? .52 : .66; Dc.eq([{ t: '866 J', c: C.Fa, w: 700 }], xs, ys, zs, a1, { al: 'right' }); Dc.eq([{ t: '−\u2002500 J', c: C.Ff, w: 700 }], xs, ys - dy, zs, a2, { al: 'right' }); D.ligne([[xs - 4.2 * zs, ys - dy * 1.55], [xs + .1, ys - dy * 1.55]], INK, .05, a3); Dc.eq([{ t: '366 J', c: C.F, w: 750 }], xs, ys - dy * 2.15, zs, a3, { al: 'right' }); D.ligne([[X - W / 2 + .2, y], [X + W / 2 - .2, y]], INK, .06, 1);
      const r = k(3, 'vite', 1.2); if (r > 0 && t > t3) Dc.vec(s.x + .55 * s.z, s.sol + 1.5 * s.z, (v ? .36 : .5) * s.w + .1, 0, C.v, { al: r, w: .2, nom: 'v', nu: 1, size: .6 });
    },

    6(t) {
      const { v, al, T, k, b } = ici(6, t), p = seg(t, b(2) - .25, b(2) + .35);
      if (p < .99) D.groupe(al * (1 - p), () => {
        /* the graph stands under the floor, at the scale of the floor: the point is always below the cart */
        const z = v ? 1.4 : 1.95, x0 = v ? -3.1 : -5.1, sol = v ? 1.75 : .72, bas = v ? .75 : -.05, d = run(t, TRA.ac, TRA.Tc, T(0, 'graphique') - .2), X = x0 + d * z, h = v ? 4.7 : 2.75, G = Dc.graphe({ x: x0 + 2.75 * z, y: bas - .65 - h / 2, w: 5.5 * z, h, xmax: 5.5, ymax: 80, xs: [0, 1, 2, 3, 4, 5], ys: [0, 20, 40, 60], xt: 'Δd (m)', xtx: v ? .9 : 1.2, yt: 'F (N)', size: v ? .44 : .46 }), rc = k(0, 'rect'), ai = k(1, 'aire'), q = D.bords;
        TRA.magasin(x0, sol, z, v ? { lampes: 5.45 } : {}); const H = TRA.chariot(X, sol, z, d); Dc.vec(...H, 60 * (v ? .026 : .03), 0, C.Fa, { w: .18, nom: 'F', val: '60 N', nu: 1, size: v ? .5 : .54, ou: .7 }); D.ligne([[x0, sol - .04], [x0, bas]], '#0b5c33', .05, 1, { tirets: 1 }); TRA.bande(q.b - 1, bas, '#f3f6fc'); G.axes(); D.ligne([[X, sol - .1], G.P(d, 60)], C.d, .05, .9 * seg(d, .8, 1.3), { tirets: 1 });
        for (let i = 0; i < 5; i++) { const u = cl(d - i); if (u < .02) continue; const [xa, ya] = G.P(i, 0), [xb, yb] = G.P(i + u, 60); D.plaque((xa + xb) / 2, (ya + yb) / 2, xb - xa - .05, yb - ya, '#f29cc4', 1, .02); if (u > .9) D.big('60 J', G.X(i + .5), G.Y(9), v ? .42 : .46, seg(u, .9, 1), { c: '#7d0d4b', w: 750 }); }
        if (d > .02) D.ligne([G.P(0, 60), G.P(d, 60)], C.Fa, .14, 1); D.ball(C.Fa, ...G.P(d, 60), .17, 1); D.ligne([G.P(0, 0), G.P(0, 60), G.P(5, 60), G.P(5, 0)], C.Fa, .13, rc, { ferme: 1, k: 1 }); Dc.mot(_('aire', 'area') + ' = 60 N × ' + Dc.q(5, 1, 'm'), G.X(2.5), G.Y(v ? 44 : 42), v ? .56 : .64, ai, { w: 700 }); Dc.eq([{ b: [{ t: 'W = 300 J', w: 750 }] }], v ? G.X(2.5) : 8.35, G.Y(v ? 28 : 36), v ? .7 : .84, k(1, 'travail'));
      });
      if (p > .01) D.groupe(al * p, () => {
        const q0 = lin(t, T(2, 'arc') - .3, T(2, 'max') + .1), tir = T(3, 'fleche') - .35, u = cl((t - tir) / 1.6), parti = t > tir, q = parti ? 0 : q0, GX = v ? .45 : 4.75, GY = v ? -2.25 : -.05, GW = v ? 8.1 : 9.3, GH = v ? 4.7 : 6.0;
        Dc.vue(v ? 0 : -6.0, v ? 3.3 : 0, v ? 10.8 : 9.4, v ? 4.7 : 7.8, 1, (w, h) => {
          /* 18 m to the target: the camera goes with the arrow, about four times slower than in reality */
          const z = v ? 1.82 : 2.8, sol = -h / 2 + (v ? .45 : .95), x = v ? -2.6 : -2.2, gx = x + .69 * z, S = 18 * z, cam = parti ? S * u - L(0, v ? .6 : -.4, ez(u * 1.6)) : 0, Y = f => sol + (1.45 - .12 * f + .95 * f * (1 - f)) * z, xc = gx + S + .74 * z - cam; Dc.ciel('jour'); Dc.collines(sol, 1.4, 1, { dx: cam * 1.2 }); for (let i = 0; i < 5; i++) Dc.arbre(4.6 + i * 6.2 - cam * .7, sol + .1, .5, { h: 5 + 2 * hasard(i), c: i % 2 ? '#4f9c46' : '#6fb35f' }); Dc.sol(sol, 'herbe', 1, { dx: cam, z: 1 }); if (xc < w) C4.cible(xc, sol, z);
          if (x - cam > -w) { const R = C4.archer(x - cam, sol, z, { k: q, parti }); if (!parti && q > .05) { Dc.vec(...R.corde, -q * (v ? 1.4 : 1.9), 0, C.Fa, { w: .18 }); const y = sol + 1.13 * z, x1 = gx - .20 * z; D.ligne([[x1, y - .16], [x1, sol + 1.40 * z]], '#0b5c33', .045, seg(q, .1, .3), { tirets: 1 }); Dc.vec(x1, y, -.5 * q * z, 0, C.d, { al: seg(q, .1, .3), w: .16 }); Dc.mot('Δd', x1 - .25 * q * z, y - .42, v ? .46 : .54, seg(q, .35, .55), { c: C.d, w: 750 }); } }
          if (parti) { const f = u, X = gx - .2 * z * (1 - Math.min(1, u * 8)) + S * u - cam, a = Math.atan2(-.12 + .95 * (1 - 2 * f), 18), y = Y(f); if (u < 1) { Dc.vent(X - .2, y, 3, .9, t, .8); C4.flux([X + .02 * z, y], [X + .74 * z, y], t, 1, { h: 0, n: 6, v: 1.3, r: .07, large: .25 }); } C4.fleche(X, y, z, { rot: a }); }
        });
        /* thin strips: in each one the force hardly changes. Together they make the triangle */
        const G = Dc.graphe({ x: GX, y: GY, w: GW, h: GH, xmax: .56, ymax: 140, xs: [0, .1, .2, .3, .4, .5], ys: [0, 40, 80, 120], xt: 'Δd (m)', xtx: v ? .8 : .95, yt: 'F (N)', size: v ? .46 : .48 }), f = e => 240 * e, x = .5 * q0, tri = k(2, 'triangle'), r = seg(t, b(3) + .25, b(3) + .75), rs = k(3, 'res'); G.axes(); for (let i = 0; i < 10; i++) { const a = .05 * i, c = Math.min(.05 * (i + 1), x); if (c - a < .003) continue; const [xa, ya] = G.P(a, 0), [xb, yb] = G.P(c, 240 * (a + .025)); D.plaque((xa + xb) / 2, (ya + yb) / 2, Math.max(.02, xb - xa - .045), yb - ya, '#f29cc4', 1 - tri, .01); }
        G.aire(f, 0, x, C.Fa, tri, '', { fort: .46 }); G.trace(f, C.Fa, x, 1, { w: .14, bout: q0 < 1 }); if (q0 > .99) { D.ligne([G.P(0, 0), G.P(.5, 0), G.P(.5, 120)], C.Fa, .10, tri); G.point(.5, 120, C.Fa, 1, .18); Dc.mot('120 N', G.X(.5) - .9, G.Y(120) + .42, v ? .52 : .6, k(2, 'max', .1) * (1 - r), { c: C.Fa, w: 750 }); }
        Dc.eq([{ t: 'W', w: 750 }, ' = ', { f: ['1', '2'] }, ' × ' + Dc.q(.5, 2, 'm') + ' × 120 N'], G.X(.262), G.Y(v ? 128 : 127), v ? .52 : .6, r); Dc.eq([{ b: [{ t: 'W = 30 J', w: 750 }] }], G.X(.345), G.Y(27), v ? .64 : .8, rs);
      });
    },

    bilan(t) {
      const { v, al, T, k } = ici('bilan', t), s = SC.bilan.t0, W = v ? 7.0 : 6.6, H = v ? 2.75 : 4.5, d = 1.2 * (t - s); C4.travail(0, v ? 4.85 : 3.3, v ? .94 : 1.16, al * seg(t, s + .5, s + 1), { k: [1, 1, .3 + .7 * k(0, 'angle')] });
      [['positif', P.vert, 'θ = 0°', '+300 J', _('donne', 'gives')], ['negatif', P.rouge, 'θ = 180°', '−500 J', _('prend', 'takes')], ['nul', P.gris, 'θ = 90°', '0 J', '']].forEach(([n, bg, an, J], i) => {
        const x = v ? -1.75 : (i - 1) * 7.0, y = v ? 2.35 - i * 2.95 : -.05, z = v ? 1.18 : 1.75, o = k(1, n), a = al * seg(t, s + .4, s + 1); Dc.vue(x, y, W, H, a, (w, h) => { const sol = -h / 2 + (v ? .42 : .6), xc = v ? -.7 : -.55;
          if (i === 0) { TRA.magasin(xc - d * z, sol, z, { long: 40 }); const h_ = TRA.chariot(xc + .55 * z, sol, z, d, { p: mod(d / 1.4, 1) }); Dc.vec(h_[0], h_[1], 1.9, 0, C.Fa, { w: .17 }); Dc.vec(h_[0], h_[1] + .5, 1.9, 0, C.d, { w: .15 }); C4.flux([h_[0] + .1, h_[1]], [xc + .7 * z, sol + .7 * z], t, o, { h: -.4, n: 5, r: .08, large: .3 }); }
          if (i === 1) { TRA.hiver(sol, z, d * 1.6, 1, { h: .13, mont: 1 }); C4.traineau(xc + .5 * z, sol, z); Dc.corde([[xc + 1.1 * z, sol + .30 * z], [xc + 1.1 * z + 4, sol + .30 * z + 4 * Math.tan(Math.PI / 6)]], 1, { c: '#f0c56a', w: .07 }); Dc.vec(xc - .02 * z, sol + .06, -1.3, 0, C.Ff, { w: .17 }); Dc.vec(xc + .45 * z, sol + 1.12 * z, 1.7, 0, C.d, { w: .15 }); C4.flux([xc + .4 * z, sol + .1], [xc - .1 * z, sol - .45], t, o, { h: .3, n: 5, c: '#ff8a3c', r: .08, large: .3 }); }
          if (i === 2) { TRA.rue(sol, z, d, 1); const B = TRA.porteur(xc, sol, z, { p: mod(d / 1.4, 1), t }); Dc.vec(...B, 0, v ? 1.05 : 1.5, C.Fa, { w: .17 }); Dc.vec(...B, 1.8, 0, C.d, { w: .15 }); }
        }); if (v) { D.big(an, 3.65, y + .62, .54, a, { w: 700 }); Dc.eq([{ b: [{ t: 'W = ' + J, w: 750 }], c: bg }], 3.65, y - .32, .52, al * o); } else { D.big(an, x, y - H / 2 - .42, .58, a, { w: 700 }); Dc.eq([{ b: [{ t: 'W = ' + J, w: 750 }], c: bg }], x, y - H / 2 - 1.22, .64, al * o); }
      });
    }
  };
}
