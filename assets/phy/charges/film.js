/* the drawings that only this lesson needs */
const CHA = {
  /* someone seen from the front who pulls a sweater over their head: (x, y) = the ground, z = units for one metre, o.h = the hair stands up (0 to 1), o.haut = how high the sweater is */
  tirer(x, y, z, t, o = {}) {
    const G = Dc.GENS[o.qui ?? 0], h = o.h ?? 1, m = o.haut ?? .1, k = .02 * Math.sin(t * 3);
    Dc.plume(x, y, z, { al: o.al }, (g, p) => {
      p('M-.17 .84 L-.155 .08 H-.045 L-.005 .78 L.005 .78 L.045 .08 H.155 L.17 .84 Z', G.bas);
      p('M-.05 1.36 H.05 V1.52 H-.05 Z', sombre(G.peau, .1)); p('M-.24 1.33 C-.22 1.42 -.12 1.44 -.06 1.45 C-.03 1.42 .03 1.42 .06 1.45 C.12 1.44 .22 1.42 .24 1.33 L.185 1.22 L.175 .82 H-.175 L-.185 1.22 Z', G.haut);
      if (h > 0) for (let i = 0; i < 19; i++) { const a = Ph.rad(172 - i * 9.1), l = h * (.13 + .07 * hasard(i + 3)), b = [Math.cos(a) * .10, 1.61 + Math.sin(a) * .125], d = a + (hasard(i) - .5) * .5 + .10 * Math.sin(t * 4 + i * 1.7); p(new Path2D(`M${b[0]} ${b[1]} q${Math.cos(a) * l * .5} ${Math.sin(a) * l * .5 + .01} ${Math.cos(d) * l} ${Math.sin(d) * l + .03}`), null, G.cheveux, .013); }
      g.fillStyle = G.peau; g.beginPath(); g.ellipse(0, 1.595, .10, .125, 0, 0, 7); g.fill(); p('M-.108 1.60 C-.13 1.78 .13 1.78 .108 1.60 C.09 1.68 .04 1.70 -.02 1.70 C-.07 1.70 -.09 1.66 -.108 1.60 Z', G.cheveux);
      g.fillStyle = '#241d3a'; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * .038, 1.60, .0135, 0, 7); g.fill(); } g.fillStyle = sombre(G.peau, .5); g.beginPath(); g.ellipse(0, 1.535, .016, .020, 0, 0, 7); g.fill();
      for (const s of [-1, 1]) { const e = [s * .215, 1.34], c = [s * .40, 1.52 + k], q = [s * .285, 1.80 + m + k]; g.lineCap = g.lineJoin = 'round'; g.lineWidth = .085; g.strokeStyle = G.peau; g.beginPath(); g.moveTo(...e); g.lineTo(...c); g.lineTo(...q); g.stroke(); g.lineWidth = .115; g.strokeStyle = sombre(G.haut, .08); g.beginPath(); g.moveTo(...e); g.lineTo(...mix(e, c, .7)); g.stroke(); }
    });
    Cp.chandail(x, y + z * (2.02 + m + k), z * .74, { al: o.al }); return [x, y + z * 1.61];
  },
  /* a window with snow falling outside */
  fenetre(x, y, w, h, t, al = 1) { D.plaque(x, y, w + .5, h + .5, '#ffffff', al, .12); Dc.vue(x, y, w, h, al, () => { Dc.ciel('gris', 1, { y: -h / 2 }); Dc.collines(-h / 2 + .4, .8, 1, { c: '#eef3f8', c2: '#dfe8f0' }); Dc.sapin(-w * .22, -h / 2 + .2, .22); Dc.sapin(w * .20, -h / 2 + .1, .30); for (let i = 0; i < 46; i++) D.ball_([(hasard(i) - .5) * w + .22 * Math.sin(t * 1.3 + i), h / 2 - mod(hasard(i + 60) * h + t * (.55 + .5 * hasard(i + 9)), h)], .035 + .04 * hasard(i + 3), '#ffffff', 1); }, { r: .05 }); D.plaque(x, y, .16, h, '#ffffff', al, .02); D.plaque(x, y, w, .16, '#ffffff', al, .02); D.plaque(x, y - h / 2 - .34, w + 1.0, .26, '#eef1f6', al, .06); },
  /* a door with its round knob at (x, y), to the right; h = its height */
  porte(x, y, l, h, z, al = 1) { D.plaque(x + l / 2 - .5 * z, y, l, h, '#a8743f', al, .05); D.plaque(x + l / 2 - .5 * z, y + h * .26, l * .66, h * .36, '#96642f', al, .08); D.plaque(x + l / 2 - .5 * z, y - h * .27, l * .66, h * .34, '#96642f', al, .08); D.plaque(x + .05 * z, y, .62 * z, 1.5 * z, '#d9b45a', al, .12); D.ball('#e8bd4a', x - .28 * z, y, .50 * z, al); },
  /* a lithium atom: 3 protons, 4 neutrons, 3 electrons */
  lithium(x, y, r, t, al = 1) {
    for (const k of [.52, 1]) Ph.chemin(x, y, r * k, al, { c: '#8fa0c4', w: .05 }); const n = r * .115, N = [[0, 1.25, 0], [-1.05, -.55, 0], [1.1, -.5, 0], [0, -.2, 0], [-.95, .75, 1], [.95, .8, 1], [.05, -1.25, 1]]; for (const [a, b, q] of N) { D.ball(q ? Cp.C.plus : Cp.C.neutre, x + a * n, y + b * n, n, al); if (q) Cp.signe_(x + a * n, y + b * n, n * .48, 1, al, '#fff', n * .22); }
    return [[r * .52, 40 + t * 46], [r * .52, 220 + t * 46], [r, 130 + t * 28]].map(([d, a]) => { const p = Ph.pol(x, y, d, a); D.electron(...p, al, r * .30); return p; });
  },
  /* two balls hanging from threads: q1, q2 their signs, k = how much they have moved (0 to 1), l = length of the threads, e = distance between the threads at the top. Gives the places of the balls */
  pendules(x, y, l, q1, q2, k, e, al = 1, r = .48) { const s = q1 * q2, a = (s > 0 ? 24 : Math.asin(Math.max(0, (e / 2 - r) / l)) * 57.3) * k, P = [-1, 1].map(d => Ph.pol(x + d * e / 2, y, l, -90 + d * s * a)); D.plaque(x, y + .12, e + 1.6, .24, '#6a7186', al, .1); P.forEach((p, i) => { D.ligne([[x + (i ? 1 : -1) * e / 2, y], p], '#8a6a45', .05, al); Cp.charge(...p, r, i ? q2 : q1, al); }); return P; },
  /* a piece of plastic: each electron stays around its own atom */
  plastique(x, y, w, h, nx, ny, t, al = 1) { D.plaque(x, y, w, h, '#fbe3bd', al, .28); for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const X = x - w / 2 + (i + .5) * w / nx, Y = y - h / 2 + (j + .5) * h / ny, r = Math.min(w / nx, h / ny) * .36, a = t * (90 + 50 * hasard(i * 7 + j)) + 360 * hasard(i + j * 9); D.ring(X, Y, r, al * .8, '#d6a458', .04); D.ball('#eaa39c', X, Y, r * .46, al); Cp.signe_(X, Y, r * .22, 1, al, '#b3342b', r * .10); D.ball('E', ...Ph.pol(X, Y, r, a), r * .30, al, '−', { ts: 1.7 }); } },
  /* the ball on its foot, the rod and the finger: g = how close the rod is (0 far, 1 near), e = how much the electrons have moved, d = the finger touches (0 to 1), f = part of the electrons that have left, u = the + charges are spread evenly. (x, y) = the middle of the ball, r its radius */
  induction(x, y, r, o = {}) {
    const al = o.al ?? 1, g = o.g ?? 1, e = o.e ?? 1, d = o.d ?? 0, f = o.f ?? 0, u = o.u ?? 0, n = 6, R = r - .24, L_ = o.l || 5; Cp.sphere(x, y, r, { pied: o.pied ?? 1.7, al });
    Cp.tige(x - r - .45 - L_ / 2 - (1 - g) * (o.loin || 5), y + r * .12, L_, { q: -1, n: Math.min(5, Math.round(L_ * 1.1)), al: al * (o.alt ?? 1), e: .5 });
    if (e > 0) { Cp.signes(x, y, R, 1, n, al * e, { a: 180, k: .62 * (1 - u), z: .17 }); Cp.signes(x, y, R, -1, n, al * e * (1 - seg(f, .05, .4)), { a: 0, k: .62, z: .17 }); }
    if (d > 0) { const X = x + r + .02 + (1 - d) * 3.2; Cp.doigt(X, y + r * .12, o.zd || 2.6, { rot: 180, envers: 1, al: al * cl(d * 2.5), manche: '#12884f' }); if (f > 0 && f < 1) for (let i = 0; i < n; i++) { const q = cl(f * 1.7 - i * .12); if (q > 0 && q < 1) D.electron(x + R + q * (o.zd || 2.6) * 1.6, y + r * .12 + .08 * Math.sin(q * 18 + i), al * cl((1 - q) * 6), .85); } }
  }
};

function creerFilm({ at, SC, _, LG }) {
  const T = {
    chandail: at(0, 0, 'chandail'), cheveux: at(0, 0, 'cheveux'), etincelle: at(0, 1, 'etincelle'), tout: at(0, 2, 'tout'),
    proton: at(1, 0, 'proton'), electron: at(1, 0, 'electron'), neutre: at(1, 1, 'neutre'), repousse: at(1, 2, 'repousse'), attire: at(1, 2, 'attire'),
    ballon: at(2, 0, 'ballon'), passent: at(2, 0, 'passent'), neg: at(2, 1, 'neg'), pos: at(2, 1, 'pos'), noyau: at(2, 2, 'noyau'), totale: at(2, 3, 'totale'),
    coulomb: at(3, 0, 'coulomb'), e: at(3, 0, 'e'), qne: at(3, 1, 'qne'), dix: at(3, 2, 'dix'), n: at(3, 2, 'n'), mille: at(3, 3, 'mille'),
    libres: at(4, 0, 'libres'), cond: at(4, 0, 'cond'), retenu: at(4, 1, 'retenu'), isol: at(4, 1, 'isol'), la: at(4, 2, 'la'), etalent: at(4, 3, 'etalent'),
    six: at(5, 0, 'six'), neutre5: at(5, 0, 'neutre'), touchent: at(5, 1, 'touchent'), passent5: at(5, 1, 'passent'), moitie: at(5, 2, 'moitie'), meme: at(5, 3, 'meme'),
    mur: at(6, 0, 'mur'), repousses: at(6, 1, 'repousses'), pos6: at(6, 2, 'pos'), pol: at(6, 2, 'pol'), pres: at(6, 3, 'pres'),
    approche: at(7, 0, 'approche'), fuient: at(7, 0, 'fuient'), doigt: at(7, 1, 'doigt'), terre: at(7, 1, 'terre'), retire: at(7, 2, 'retire'), tige: at(7, 2, 'tige'), pos7: at(7, 3, 'pos'),
    sec: at(8, 0, 'sec'), tapis: at(8, 0, 'tapis'), sautent: at(8, 1, 'sautent'), volts: at(8, 1, 'volts'), foudre: at(8, 2, 'foudre'), trois: at(8, 2, 'trois'),
    frottement: at('bilan', 0, 'frottement'), contact: at('bilan', 0, 'contact'), induction: at('bilan', 0, 'induction'), entier: at('bilan', 1, 'entier')
  };
  const C = Dc.C, K = Cp.C, lab = Dc.lab, scene = Dc.scn, vu = Dc.vu, dbt = (n, i = 0) => SC[n].beats[i].t0, un = (t, a, d = .4) => seg(t, a - d / 2, a + d / 2), pt = q => LG === 'en' ? q.replace(/,/g, '.') : q;
  /* the finger, the doorknob and the spark between them: (x, y) = the knob, e = the gap */
  const poignee = (t, x, y, z, e, eclat, al) => { CHA.porte(x, y, z * 6, 40, z, al); const X = x - .78 * z - e; Cp.doigt(X, y, 3.4 * z, { al, manche: '#7a4fd6' }); if (eclat > 0) { Cp.eclair([X + .05, y], [x - .74 * z, y], Math.floor(t * 16), al * eclat, { w: .10 * z, d: .5 }); D.pic('halo', x - .76 * z - e / 2, y, 3.2 * z, al * eclat * (.6 + .3 * Math.sin(t * 40))); } return X; };

  return {
    0(t) {
      const v = D.v, b1 = dbt(0, 1), b2 = dbt(0, 2), A = scene(t, SC[0].t0 - 1, b1), B = scene(t, b1, b2), E = scene(t, b2); 
      if (A > 0) { const z = v ? 4.6 : 3.95, y = v ? -8.0 : -7.25, X0 = v ? 0 : -2.2; if (!v) CHA.fenetre(5.6, .75, 5.0, 4.4, t, A); const m = .34 * seg(t, T.chandail - .5, T.chandail + 1.2) - .10; const h = seg(t, T.chandail, T.cheveux + .3), tete = CHA.tirer(X0, y, z, t, { al: A, h, haut: m }); if (h > .2) for (let i = 0; i < 4; i++) { const n = Math.floor(t * 9 + i * 5); if (hasard(n + i * 31) > .45) continue; const X = tete[0] + (hasard(n + 5) - .5) * z * .34; Cp.eclair([X, tete[1] + z * .24], [X + (hasard(n + 8) - .5) * .8, tete[1] + z * (.30 + m * .6)], n, A * h, { w: .05 }); } }
      if (B > 0) { const z = v ? 1.25 : 1.35, p = seg(t, b1 + .1, T.etincelle - .25), e = L(3.4, .62, p) * z, k = bump(t, T.etincelle - .25, T.etincelle + 1.4); poignee(t, v ? 2.0 : 2.6, 0, z, e, k, B); lab(_('clac!', 'zap!'), v ? .4 : .75, v ? 2.4 : 2.2, B * vu(t, T.etincelle - .1, b2), '#ffe7ad', .62); }
      if (E > 0) {                                                                                  // the charges that were there all along
        const P = v ? [[0, 3.5], [-2.5, -.6], [1.2, -4.1]] : [[-6.6, .2], [0, .2], [7.0, .2]], s = v ? .72 : 1; Cp.chandail(P[0][0], P[0][1], 5.2 * s, { al: E }); D.plaque(P[1][0], P[1][1], 1.3 * s, 3.2 * s, '#d9b45a', E, .2); D.ball('#e8bd4a', P[1][0], P[1][1], 1.15 * s, E); Cp.doigt(P[2][0] + 1.4 * s, P[2][1], 4.0 * s, { al: E, manche: '#7a4fd6' });
        [[[-.9, .9], [.9, .9], [-.5, -.1], [.7, -.2], [-.7, -1.2], [.5, -1.3]], [[-.5, .5], [.5, .4], [-.45, -.5], [.5, -.55]], [[-3.0, .25], [-2.1, -.35], [-1.2, .15], [.2, .05]]].forEach((M, i) => M.forEach(([a, b], j) => { const k = un(t, T.tout - .7 + i * .35 + j * .1, .3) * E, x = P[i][0] + a * s * 1.15, y = P[i][1] + b * s * 1.15; Cp.pastille(x - .19 * s, y, 1, k, .19 * s + .02); Cp.pastille(x + .22 * s, y, -1, k, .19 * s + .02); }));
      }
    },

    1(t) {
      const v = D.v, s = SC[1].t0, b1 = dbt(1, 1), b2 = dbt(1, 2), A = scene(t, s - 1, b2), B = scene(t, b2);
      if (A > 0) {
        const x = v ? 0 : -4.6, y = v ? 2.1 : 0, r = v ? 2.9 : 3.3, E = CHA.lithium(x, y, r, t - s, A), p = un(t, T.proton), e = un(t, T.electron); D.ring(x, y, r * .30, A * vu(t, T.proton - .2, T.electron), GOLD, .11); for (const q of E) D.ring(...q, r * .12, A * vu(t, T.electron - .2, b1), GOLD, .09);
        D.nom(_('proton +', 'proton +'), v ? -3.6 : x - 4.4, v ? y - 3.0 : -3.0, [x - r * .13, y + r * .02], { al: A * p, size: .54, bg: Dc.P.rouge }); D.nom(_('électron −', 'electron −'), v ? 3.4 : x + 4.2, v ? y - 3.0 : 3.1, E[0], { al: A * e, size: .54, bg: Dc.P.bleu });
        const c = A * seg(t, b1 - .1, b1 + .4), X = v ? 0 : 5.1, Y = v ? -3.75 : 0, W = v ? 10 : 8.4, H = v ? 3.6 : 5.4, z = v ? .8 : 1; if (c > 0) { D.carte(X, Y, W, H, c); for (const [q, d] of [[1, 1.35], [-1, 0]]) for (let i = 0; i < 3; i++) { const px = X - 2.9 * z + i * 1.05 * z, py = Y + (d + .15) * z, k = c * seg(t, b1 + .1 + i * .12 + (q < 0 ? .4 : 0), b1 + .4 + i * .12 + (q < 0 ? .4 : 0)); q > 0 ? Cp.charge(px, py, .40 * z, 1, k) : D.electron(px, py, k, 1.9 * z); } Dc.mot('+3 e', X + 1.9 * z, Y + 1.5 * z, .62 * z, c, { c: '#c9302a' }); Dc.mot('−3 e', X + 1.9 * z, Y + .15 * z, .62 * z, c * seg(t, b1 + .5, b1 + .8), { c: K.moins }); D.ligne([[X - W * .42, Y - .72 * z], [X + W * .42, Y - .72 * z]], '#c9cedb', .05, c); D.big(_('total : 0, l’objet est neutre', 'total: 0, the object is neutral'), X, Y - 1.45 * z, .56 * z, c * un(t, T.neutre), { w: 700 }); }
      }
      if (B > 0) {
        const G = v ? [[-2.9, 4.7, 1, 1], [2.9, 4.7, -1, -1], [0, -1.0, 1, -1]] : [[-7.3, 3.2, 1, 1], [0, 3.2, -1, -1], [7.2, 3.2, 1, -1]], l = v ? 2.9 : 4.2, fl = .85;
        G.forEach(([x, y, a, c], i) => { const t0 = i < 2 ? T.repousse : T.attire, u = t - t0 + .25, k = u < 0 ? 0 : 1 - Math.exp(-2.6 * u) * Math.cos(5.5 * u), P = CHA.pendules(x, y, l, a, c, k, i < 2 ? (v ? .7 : 1.0) : 2.2, B, .52), o = B * seg(t, t0 + .3, t0 + .7), s_ = i < 2 ? 1 : -1; P.forEach((p, j) => { const d = j ? 1 : -1; if (i < 2) Dc.vec(p[0] + d * .54, p[1], d * fl, 0, K.FE, { al: o }); }); if (i === 2) { Dc.vec(P[0][0] - .5, P[0][1] - .95, 1.1, 0, K.FE, { al: o }); Dc.vec(P[1][0] + .5, P[1][1] - .95, -1.1, 0, K.FE, { al: o }); } });
        const o1 = B * un(t, T.repousse), o2 = B * un(t, T.attire); if (v) { lab(_('même signe : répulsion', 'same sign: repulsion'), 0, .35, o1, Dc.P.rose, .5); lab(_('signes contraires : attraction', 'opposite signs: attraction'), 0, -5.35, o2, Dc.P.rose, .5); } else { lab(_('même signe : répulsion', 'same sign: repulsion'), -3.65, -3.3, o1, Dc.P.rose, .54); lab(_('signes contraires : attraction', 'opposite signs: attraction'), 6.6, -3.3, o2, Dc.P.rose, .54); }
      }
    },

    2(t) {
      const v = D.v, s = SC[2].t0, b1 = dbt(2, 1), b2 = dbt(2, 2), n = 8, z = v ? 3.4 : 4.4, w = v ? 5.2 : 6.6, ym = v ? L(-1.7, 0, seg(t, b2 - .7, b2 - .1)) : 0, S = v ? [2.2, 2.3 + ym] : [5.0, .3], t0 = T.ballon - .2, k = w / 6.6;
      const arr = seg(t, s - .2, t0 + .4), par = seg(t, b1 - .35, b1 + .7), fr = (1 - par) * arr, ct = [S[0] - 1.75 * k, S[1] + .1], rep = v ? [-3.1, 2.4 + ym] : [-6.2, .3], dep = v ? [-3.4, 3.4 + ym] : [-6.5, 1.6], p0 = mix(dep, ct, arr), q0 = mix(p0, rep, par), B = [q0[0] + fr * .55 * k * Math.sin((t - t0) * 6.2), q0[1] + fr * .75 * k * Math.sin((t - t0) * 3.1)], t1 = T.passent - .5, pas = Math.max(.18, (b1 - .4 - t1) / n), nb = cl((t - t1) / pas - .6, 0, n);
      const PL = [[-1.25, 1.15], [-.62, .62], [-1.25, .05], [-.35, -.18], [-1.15, -.85], [-.45, -1.15], [.45, .35], [.55, -.75]].map(([a, b]) => [S[0] + a * k * 1.05, S[1] + b * k * 1.05]);
      Cp.chandail(S[0], S[1], w); PL.forEach((p, i) => Cp.pastille(...p, 1, cl(nb - i), .20)); Cp.ballon(B[0], B[1], z, { q: -1, n, nb, a: 0, large: 150, z: .19, fil: .25 });
      for (let i = 0; i < n; i++) { const u = (t - t1 - i * pas) / .55; if (u > 0 && u < 1) { const a = Ph.rad((i / (n - 1) - .5) * 150), q = [B[0] + z * .31 * Math.cos(a), B[1] + z * .31 * Math.sin(a)], m = mix(PL[i], q, u); D.electron(m[0], m[1] + .5 * Math.sin(Math.PI * u), 1, 1.1); } }
      const o1 = vu(t, T.neg - .2, b2 + (v ? 0 : 99)), o2 = vu(t, T.pos - .2, b2 + (v ? 0 : 99)); lab(v ? _('électrons|en trop', 'extra|electrons') : _('des électrons en trop', 'extra electrons'), v ? -3.4 : B[0], v ? S[1] - 2.85 : -3.35, un(t, T.neg) * par, Dc.P.bleu, .5); lab(v ? _('électrons|en moins', 'missing|electrons') : _('des électrons en moins', 'missing electrons'), v ? 3.0 : S[0], v ? S[1] - 2.85 : -3.35, un(t, T.pos) * par, Dc.P.rouge, .5);
      const lo = vu(t, b2 - .1, dbt(2, 3) + .1); if (lo > 0) { const X = v ? -.1 : -.75, Y = v ? -2.75 : .3, r = v ? 2.05 : 2.15; D.loupe([S[0] - .95 * k, S[1] - .4 * k], X, Y, r, lo, () => { [[-.85, .75], [.95, .55], [0, -.95]].forEach(([a, b], i) => { D.ring(a, b, .62, 1, '#9fb0d4', .04); D.ball(K.plus, a, b, .30, 1); Cp.signe_(a, b, .15, 1, 1); D.ring(a, b, .42 + .04 * Math.sin(t * 5), un(t, T.noyau), GOLD, .09); if (i !== 1) D.ball('E', ...Ph.pol(a, b, .62, t * 80 + i * 120), .17, 1, '−', { ts: 1.7 }); }); }); lab(_('les noyaux restent en place', 'the nuclei stay in place'), X, Y + (v ? -2.6 : 2.75), lo * un(t, T.noyau), '#ffffff', .48); }
      const e = seg(t, dbt(2, 3), dbt(2, 3) + .5); if (e > 0) { const X = v ? 0 : -.75, Y = v ? -3.7 : .3, W = v ? 8.4 : 4.3, H = v ? 2.9 : 3.4; D.carte(X, Y, W, H, e); D.big(_('charge totale', 'total charge'), X, Y + .85, .5, e, { w: 650, c: GREY }); Dc.eq([{ t: '−8', c: K.moins }, ' + ', { t: '8', c: '#c9302a' }, ' = 0'], X, Y - .35, .74, e * un(t, T.totale)); }
    },

    3(t) {
      const v = D.v, s = SC[3].t0, b1 = dbt(3, 1), b2 = dbt(3, 2), A = scene(t, s - 1, b1), B = scene(t, b1, b2), E = scene(t, b2), k0 = seg(t, T.e - 1.0, T.e - .3), X = v ? 0 : L(0, -5.6, k0), Y = v ? L(.4, 3.05, k0) : 0, z = v ? .52 : .64;
      const eN = _('1,60 × 10⁻¹⁹ C', '1.60 × 10⁻¹⁹ C');
      if (A > 0) { const k = un(t, T.e); D.electron(X, Y + .5, A, 5.2); Dc.mot(_('1 électron', '1 electron'), X, Y - (v ? 1.0 : 1.35), .6, A * k); Dc.mot('−' + eN, X, Y - (v ? 1.8 : 2.25), .62, A * k, { c: K.moins }); }
      if (B > 0) {                                                                                  // electrons that come in one by one: only whole numbers
        const n = Math.min(5, Math.floor((t - b1) / .62) + 1), w = v ? 1.65 : 1.45; for (let i = 0; i < 5; i++) { const u = seg(t, b1 + i * .62, b1 + i * .62 + .35), x = X + (i - 2) * w; D.ring(x, Y + .9, .52, B * .5, '#aeb8d0', .05); D.electron(x, Y + .9 + (1 - u) * 1.2, B * u, 2.3); }
        Dc.eq(['q = ', { t: '−' + n, c: K.moins }, ' × e'], X, Y - .7, .74, B); Dc.mot(_('jamais 2,5 e', 'never 2.5 e'), X, Y - 1.95, .54, B * un(t, T.qne + .5), { c: GREY }); const cx = B * un(t, T.qne + .7); D.ligne([[X - 1.75, Y - 1.95], [X + 1.75, Y - 1.95]], K.plus, .07, cx);
      }
      if (E > 0) { const h = v ? 3.0 : 4.7; Cp.ballon(X, Y + (v ? .3 : .45), h, { al: E, q: -1, n: 9, large: 330, a: 90, z: .19 }); Dc.mot('q = −' + _('0,10 µC', '0.10 µC'), X, Y - (v ? 1.95 : 3.15), .62, E * un(t, T.dix), { c: K.moins }); }
      const x = v ? 0 : 4.9, y = v ? -2.75 : 0, W = v ? 10.6 : 10.4, d = un(t, T.dix), n = un(t, T.n);
      Cp.feuille(x, y, W, [
        [['e = ', { t: eN, c: K.moins }], un(t, T.e)],
        [[{ b: ['q = Ne'], c: Dc.P.bleu }], un(t, T.qne)],
        [['N = ', { f: ['q', 'e'] }, ' = ', { f: [_('0,10 × 10⁻⁶ C', '0.10 × 10⁻⁶ C'), eN] }], d],
        [['N = ' + pt('6,3 × 10¹¹')], n],
        [[{ t: _('630 milliards d’électrons', '630 billion electrons'), w: 650, c: GREY }], n * (1 - 0), z * .82]], { al: seg(t, T.e - .7, T.e - .2), size: z, e: v ? .26 : .40 });
      const m = E * seg(t, T.mille - .6, T.mille); if (m > 0) lab(_('il en avait déjà environ 10²⁴', 'it already held about 10²⁴'), X, v ? 5.3 : 3.55, m, '#ffffff', .48);
    },

    4(t) {
      const v = D.v, b1 = dbt(4, 1), b2 = dbt(4, 2), b3 = dbt(4, 3), A = scene(t, SC[4].t0 - 1, b2), B = scene(t, b2);
      if (A > 0) {
        const M = v ? [0, 3.0, 9.6, 3.4] : [-5.0, .35, 8.6, 5.2], I = v ? [0, -2.7, 9.6, 3.4] : [5.0, .35, 8.6, 5.2], o = A * seg(t, b1 - .3, b1 + .3); Cp.metal(...M, A, { nx: v ? 6 : 6, ny: v ? 2 : 4, t: t * 1.5 }); CHA.plastique(...I, v ? 6 : 6, v ? 2 : 4, t, o);
        const y1 = v ? 5.2 : 3.55, y2 = v ? -.5 : 3.55; lab(_('métal : conducteur', 'metal: conductor'), M[0], y1, A * un(t, T.cond), Dc.P.bleu, .54); lab(_('plastique : isolant', 'plastic: insulator'), I[0], y2, A * un(t, T.isol), Dc.P.or, .54); lab(_('électrons libres', 'free electrons'), M[0], M[1] - M[3] / 2 - .55, A * un(t, T.libres), '#ffffff', .5); lab(_('chacun à son atome', 'each with its own atom'), I[0], I[1] - I[3] / 2 - .55, A * un(t, T.retenu), '#ffffff', .5);
      }
      if (B > 0) {
        const P = v ? [0, 3.4] : [5.2, .5], S = v ? [0, -1.7] : [-5.2, .9], r = v ? 1.55 : 1.75, l = v ? 8.6 : 8.2, n = 8, ta = b2 + .2, tb = b3 + .15, x0 = P[0] - l / 2 + .7; D.plaque(...P, l, 1.3, '#f2b85c', B, .3); D.plaque(P[0], P[1] + .34, l - .5, .2, '#fbe3bd', B, .1); D.plaque(P[0], P[1] - .5, l - .4, .12, '#d99a34', B, .06);
        const Q = [[0, .28], [.45, .30], [.9, .26], [.02, -.18], [.47, -.16], [.92, -.2], [1.32, .05], [-.32, .04]]; Q.forEach(([a, b], i) => { const u = seg(t, ta + i * .16, ta + i * .16 + .5), q = [x0 + a, P[1] + b]; if (u > 0) u < 1 ? D.electron(q[0] - (1 - u) * 1.6, q[1] + (1 - u) * 2.0, B, .95) : Cp.pastille(...q, -1, B, .19); });
        lab(_('ils restent là', 'they stay here'), P[0] + (v ? .9 : .2), P[1] - 1.45, B * un(t, T.la), Dc.P.or, .52);
        const o = B * seg(t, b3 - .2, b3 + .2) + B * (1 - seg(t, b3 - .2, b3 + .2)) * .35; Cp.sphere(S[0], S[1], r, { pied: v ? 1.2 : 1.9, al: o }); const g = seg(t, tb + 1.0, tb + 2.6); for (let i = 0; i < n; i++) { const u = seg(t, tb + i * .11, tb + i * .11 + .45), a = Ph.rad(150 + (1 - g) * ((i - 3.5) * 9) + g * (i - 3.5) * 45), q = [S[0] + (r - .26) * Math.cos(a), S[1] + (r - .26) * Math.sin(a)]; if (u > 0) u < 1 ? D.electron(q[0] - (1 - u) * 1.4, q[1] + (1 - u) * 1.6, B, .95) : Cp.pastille(...q, -1, B, .20); }
        lab(_('ils se répartissent', 'they spread out'), S[0] + (v ? 0 : 0), v ? S[1] - r - 1.75 : S[1] - r - 2.45, B * un(t, T.etalent), Dc.P.bleu, .52);
      }
    },

    5(t) {
      const v = D.v, s = SC[5].t0, r = v ? 1.25 : 1.55, y = v ? 1.3 : 1.0, e = v ? 3.0 : 4.6, tc = T.touchent - .1, ts = T.moitie - 1.0, g = seg(t, tc - .9, tc) - seg(t, ts, ts + .9), d = L(e, r, g), xa = -d, xb = d, n1 = seg(t, T.passent5 - .5, T.passent5 + .9), z = v ? .2 : .22, R = r - z * 1.3, fl = seg(t, T.meme - .2, T.meme + .3);
      Cp.sphere(xa, y, r, { pied: 1.7 }); Cp.sphere(xb, y, r, { pied: 1.7 }); const a1 = 1 - seg(n1, 0, .35), a2 = seg(n1, .45, .85), k = .30 * g;
      Cp.signes(xa, y, R, -1, 6, a1, { z, a: 90, k: 0 }); Cp.signes(xa, y, R, -1, 3, seg(n1, .1, .45), { z, a: 180, k: .1 + k }); Cp.signes(xb, y, R, -1, 3, a2, { z, a: 0, k: .1 + k });
      if (n1 > 0 && n1 < 1) for (let i = 0; i < 3; i++) { const u = cl(n1 * 1.6 - i * .22); if (u > 0 && u < 1) { const p = mix([xa + R * .5, y + (i - 1) * .55], Ph.pol(xb, y, R, (i - 1) * 100), u); D.electron(...p, 1, 1.15); } }
      const h = y + r + .72, ap = seg(t, T.moitie - .2, T.moitie + .2), av = 1 - seg(t, T.passent5 - .5, T.passent5); Dc.mot(_('−6,0 nC', '−6.0 nC'), xa, h, .66, un(t, T.six) * av, { c: K.moins }); Dc.mot('0', xb, h, .66, un(t, T.neutre5) * av, { c: GREY }); for (const x of [xa, xb]) Dc.mot(_('−3,0 nC', '−3.0 nC'), x, h, .66, ap, { c: K.moins });
      if (v) { const w = seg(t, T.six - .3, T.six + .2); D.carte(0, -4.0, 9.8, 2.0, w); D.big(_('total', 'total'), 0, -3.45, .46, w, { c: GREY, w: 650 }); Dc.eq([_('−6,0 + 0 = −6,0 nC', '−6.0 + 0 = −6.0 nC')], 0, -4.3, .60, w * (1 - ap)); Dc.eq([_('−3,0 + (−3,0) = −6,0 nC', '−3.0 + (−3.0) = −6.0 nC')], 0, -4.3, .60, w * ap); }
      else { const w = seg(t, T.six - .3, T.six + .2); D.carte(0, -3.35, 9.2, 1.2, w); Dc.eq([_('total : ', 'total: '), _('−6,0 + 0 = −6,0 nC', '−6.0 + 0 = −6.0 nC')], 0, -3.35, .56, w * (1 - ap)); Dc.eq([_('total : ', 'total: '), _('−3,0 + (−3,0) = −6,0 nC', '−3.0 + (−3.0) = −6.0 nC')], 0, -3.35, .56, w * ap); }
      for (const [x, q] of [[xa, -1], [xb, 1]]) Dc.vec(x + q * (r + .1), y, q * (v ? 1.05 : 2.2), 0, K.FE, { al: fl });
      if (fl > 0) lab(_('même signe', 'same sign'), 0, v ? 4.6 : y, fl, Dc.P.rose, .52);
    },

    6(t) {
      const v = D.v, s = SC[6].t0, b1 = dbt(6, 1), b2 = dbt(6, 2), b3 = dbt(6, 3), xm = v ? .9 : 1.6, z = v ? 3.6 : 4.6, y = v ? 2.1 : .35, colle = seg(t, T.mur - .5, T.mur + 1.1), x = L(v ? -3.4 : -7.2, xm - .405 * z, colle), pr = seg(t, T.repousses - .6, T.repousses + .5), H = v ? 7.2 : 8.6, r = v ? .50 : .60, nx = v ? 3 : 4, ny = 4, ya = y - (v ? .45 : .75), k = pr * .8;
      D.plaque((xm + 12) / 2, y, 12 - xm, v ? H : 12, '#e7dcc8', 1, v ? .1 : .01); D.plaque(xm + .09, y, .18, v ? H : 12, '#cdbd9f', 1, .02);
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const X = xm + .95 * (r / .6) + i * r * 2.75, Y = ya + (j - (ny - 1) / 2) * r * 2.65; Cp.atome(X, Y, r, k * (1 - i * .16), Math.atan2(Y - y, X - x) * 57.3, 1); }
      const f = un(t, T.pos6); for (let j = 0; j < ny + 1; j++) Cp.pastille(xm + .18, ya + (j - ny / 2) * r * 2.1, 1, f, .19);
      Cp.ballon(x, y, z, { q: -1, n: 7, a: 0, large: 130, z: .19, fil: .22 * (1 - un(t, T.pres - .4)) });
      lab(_('mur neutre', 'neutral wall'), v ? 3.2 : 5.9, v ? y + H / 2 - .1 : 3.75, vu(t, T.mur - .2, T.pol - .3), '#ffffff', .5); lab(_('mur polarisé, toujours neutre', 'polarized wall, still neutral'), v ? 2.2 : 5.9, v ? y + H / 2 - .1 : 3.75, un(t, T.pol), Dc.P.violet, .5);
      const lo = vu(t, b1 - .1, b3), XL = v ? 0 : -7.4, YL = v ? -3.8 : -1.9, R = v ? 1.75 : 1.95; if (lo > 0) { D.loupe([xm + .95 * (r / .6), ya - r * 1.32], XL, YL, R, lo, () => { Cp.atome(-.25, 0, 1.05, k * .9, 0, 1); }); D.arrow(XL - .4, YL - 1.32, XL + .75, YL - 1.32, lo * pr, K.moins, .09); }
      const a = un(t, T.pres); if (a > 0) { const X = v ? 0 : -6.0, Y = v ? -4.05 : -3.0, w = v ? 10.2 : 7.6; if (v) D.carte(X, Y, w, 2.6, a); const yy = v ? Y + .55 : y - 3.35; Dc.vec(v ? -4.2 : x - 1.2, v ? Y + .55 : -3.05, v ? 3.4 : 3.6, 0, K.FE, { al: a }); Dc.vec(v ? 4.2 : x - 1.2, v ? Y - .55 : -3.05, v ? -2.0 : -2.2, 0, K.moins, { al: a }); if (v) { D.big(_('attraction par les +', 'attraction by the +'), 2.0, Y + .55, .42, a, { c: K.FE }); D.big(_('répulsion par les −', 'repulsion by the −'), -1.9, Y - .55, .42, a, { c: K.moins }); } else { lab(_('attraction', 'attraction'), x + 1.0, -3.75, a, Dc.P.rose, .5); lab(_('répulsion', 'repulsion'), x - 2.9, -3.75, a, Dc.P.bleu, .5); } }
    },

    7(t) {
      const v = D.v, s = SC[7].t0, x = v ? 0 : -3.0, y = v ? 2.7 : .85, r = v ? 1.35 : 1.7, g = seg(t, T.approche - .5, T.approche + .6) * (1 - seg(t, T.tige - .2, T.tige + .9)), e = seg(t, T.fuient - .5, T.fuient + .4), d = seg(t, T.doigt - .6, T.doigt) * (1 - seg(t, T.retire - .3, T.retire + .4)), f = seg(t, T.terre - .1, dbt(7, 2) - .2), u = seg(t, T.tige + .3, T.tige + 1.4);
      CHA.induction(x, y, r, { g, e, d, f, u, l: v ? 3.4 : 4.4, pied: v ? 1.3 : 1.9, zd: v ? 2.2 : 2.7, loin: v ? 3 : 5, alt: v ? .15 + .85 * g : 1 });
      const LI = [_('approcher la tige', 'bring the rod near'), _('toucher du doigt', 'touch with a finger'), _('retirer le doigt', 'take the finger away'), _('retirer la tige', 'take the rod away')], q = [T.approche, T.doigt, T.retire, T.tige], X = v ? 0 : 7.05, Y = v ? -3.35 : .3, W = v ? 9.4 : 6.2, H = v ? 4.2 : 6.0, dy = v ? .95 : 1.3; D.carte(X, Y, W, H, 1);
      LI.forEach((m, i) => { const k = un(t, q[i]), fini = i < 3 ? un(t, q[i + 1]) : 0, py = Y + (1.5 - i) * dy; D.ball_([X - W / 2 + .75, py], .36, k > .5 ? '#1f55e0' : '#dfe4ef', 1); D.big(String(i + 1), X - W / 2 + .75, py, .42, 1, { c: k > .5 ? '#fff' : GREY, note: false }); D.big(m, X - W / 2 + 1.35, py, v ? .48 : .46, .35 + .65 * k, { al: 'left', w: k > .5 && fini < .5 ? 750 : 600 }); });
      lab(_('mise à la terre', 'grounding'), v ? 3.4 : x + 4.1, v ? y + 1.75 : y + 1.7, un(t, T.terre) * d, Dc.P.vert, .5); lab(_('la boule est positive', 'the ball is positive'), x, y + r + .75, un(t, T.pos7), Dc.P.rouge, .54); lab(_('les électrons fuient', 'the electrons run away'), x + (v ? 0 : .6), y + r + .75, vu(t, T.fuient, T.doigt), Dc.P.bleu, .5);
    },

    8(t) {
      const v = D.v, s = SC[8].t0, b1 = dbt(8, 1), b2 = dbt(8, 2), A = scene(t, s - 1, b1), B = scene(t, b1, b2), E = scene(t, b2);
      if (A > 0) {
        const y = v ? -3.6 : -3.0, z = v ? 4.1 : 3.4, u = cl((t - s) / (b1 - s)), x = L(v ? -2.6 : -5.0, v ? 1.6 : 3.2, u), n = Math.floor(cl((t - s - .5) / (b1 - s - 1)) * 12); D.groupe(A, () => { D.plaque(0, y - 6, 40, 12, '#c98f5c', 1, .01); D.plaque(0, y - .12, v ? 10.4 : 18, .36, '#b0394a', 1, .1); for (let i = 0; i < (v ? 26 : 45); i++) D.ligne([[(v ? -5.1 : -8.9) + i * .4, y - .30], [(v ? -5.1 : -8.9) + i * .4, y - .48]], '#d98a94', .05, 1); Dc.perso(x, y + .05, z, { qui: 2, pose: 'marche', p: u * (v ? 2.2 : 3.4), ombre: 0 }); });
        const Q = [[-.09, 1.64], [-.03, 1.18], [.08, 1.05], [-.05, .82], [.06, 1.32], [-.07, 1.42], [.10, .72], [-.02, .62], [.12, 1.22], [-.10, .98], [.02, .95], [0, 1.42]]; Q.slice(0, n).forEach(([a, b]) => Cp.pastille(x + a * z, y + b * z, -1, A, .17)); for (let i = 0; i < 3; i++) { const k = mod(t * 1.4 + i / 3, 1); D.electron(x + (hasard(i + Math.floor(t * 1.4 + i / 3)) - .5) * 1.2, y + .1 + k * z * .55, A * Math.sin(Math.PI * k), .9); }
        lab(_('air sec', 'dry air'), v ? -3.4 : -7.6, v ? 4.6 : 2.6, A * un(t, T.sec), '#ffffff', .54);
      }
      if (B > 0) { const z = v ? 1.25 : 1.35, p = seg(t, b1, T.sautent - .2), e = L(3.2, 1.35, p) * z, k = seg(t, T.sautent - .2, T.sautent) * (t < T.sautent + 1.0 ? 1 : .55 + .45 * Math.sin(t * 9)), x = v ? 2.6 : 3.4, X = poignee(t, x, 0, z, e, k, B), o = B * un(t, T.volts - .5); Dc.cote(X + .04, -1.15, x - .78 * z, -1.15, '1 cm', o, { cote: -1, size: .54, bouts: 1 }); lab(_('30 000 V', '30,000 V'), (X + x - .78 * z) / 2, v ? 2.3 : 2.1, B * un(t, T.volts), Dc.P.violet, .66); }
      if (E > 0) {
        const y = v ? -3.4 : -2.7, P = u => mod(u, 3), f = t - T.foudre + .1, q = f > 0 ? P(f) : 9, n = Math.floor(Math.max(0, f) / 3), c = v ? 3.6 : 2.6, X = [v ? 1.4 : 4.6, v ? -2.4 : -3.4, v ? 2.6 : 7.0][n % 3], ec = q < 1 ? 1 - seg(q, .55, 1) : 0; D.groupe(E, () => { Dc.ciel('nuit', 1, { y }); if (ec > 0) D.plaque(0, 0, 60, 40, '#c9d4ff', .35 * ec, .01); Dc.collines(y, 1.0, 1, { c: '#33506b', c2: '#2b465c' }); Dc.sol(y, 'herbe'); D.plaque(0, y - 5, 60, 10, '#101a44', .42 * (1 - ec * .6), .01); Dc.maison(v ? -2.4 : -6.6, y, v ? .42 : .5, { nuit: 1 }); for (const d of v ? [-.4] : [-1.4, 1.4]) Dc.arbre(d, y, v ? .4 : .45); for (const [a, b, w] of v ? [[-3.0, 0, 6], [2.4, .3, 6.6], [0, .9, 6]] : [[-6, 0, 8.5], [0, .5, 9.5], [6, 0, 8.5]]) Dc.nuage(a, c + b, w, 1, ec > .3 ? '#8f9bbd' : '#59638a'); for (let i = 0; i < (v ? 7 : 12); i++) Cp.pastille((i - (v ? 3 : 5.5)) * (v ? 1.35 : 1.55), c - (v ? .55 : .75) + .22 * Math.sin(i * 2.1), -1, 1, .2); for (let i = 0; i < (v ? 6 : 10); i++) Cp.pastille((i - (v ? 2.5 : 4.5)) * (v ? 1.5 : 1.7), y - .35, 1, 1, .2); });
        if (ec > 0) Cp.eclair([X * .8, c - .9], [X, y + .1], 7 + n * 3 + Math.floor(q * 12), E * ec, { w: .15, branches: 4, d: .28 }); lab(_('un coup toutes les 3 s, l’été', 'one strike every 3 s in summer'), 0, v ? -4.9 : -3.6, E * un(t, T.trois), '#ffffff', .52);
      }
    },

    bilan(t) {
      const v = D.v, W = v ? 5.0 : 6.3, H = v ? 4.6 : 5.4, P = v ? [[-2.7, 3.1], [2.7, 3.1], [0, -1.95]] : [[-6.8, .75], [0, .75], [6.8, .75]], K_ = [T.frottement, T.contact, T.induction], N = [_('frottement', 'friction'), _('contact', 'contact'), 'induction'], z = v ? .74 : .92;
      P.forEach(([x, y], i) => { const k = un(t, K_[i], .5); if (k < .01) return; D.carte(x, y, W, H, k); D.big(N[i], x, y - H / 2 + .5, .54, k, { w: 750 }); D.groupe(k, () => D.monde(x, y + .35, z, () => { const u = mod(t - K_[i], 3.2) / 3.2;
        if (i === 0) { Cp.chandail(1.2, 0, 3.6); Cp.ballon(-1.1 + .28 * Math.sin(t * 5), .1 + .3 * Math.sin(t * 2.5), 2.6, { q: -1, n: 5, a: 0, large: 120 }); [[.55, .7], [1.0, .0], [.6, -.6], [1.7, .5], [1.8, -.5]].forEach(p => Cp.pastille(...p, 1, 1, .18)); }
        if (i === 1) { Cp.sphere(-1.02, .3, 1.0, { q: -1, n: 4, a: 180, k: .3, pied: 1.0 }); Cp.sphere(1.02, .3, 1.0, { q: -1, n: 4, a: 0, k: .3, pied: 1.0 }); D.electron(L(-.7, .7, u), .3 + .3 * Math.sin(Math.PI * u), Math.sin(Math.PI * u), 1); }
        if (i === 2) CHA.induction(-.2, .35, .95, { g: 1, e: 1, d: 1, f: u, l: 1.55, pied: 1.0, zd: 1.3 }); })); });
      const e = un(t, T.entier); if (v) { D.carte(0, -5.15, 6.4, 1.1, e); Dc.eq(['q = Ne'], 0, -5.15, .7, e); } else { D.carte(0, -3.2, 5, 1.3, e); Dc.eq(['q = Ne'], 0, -3.2, .78, e); }
    }
  };
}

const PLANCHES = {
  induction: d => Dc.sur(d, () => { CHA.induction(0, .75, 1.95, { g: 1, e: 1, d: 1, f: 0, l: 4.4, pied: 1.9, zd: 2.6 }); })
};
