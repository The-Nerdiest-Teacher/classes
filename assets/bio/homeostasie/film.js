H.charge('corps cerveau_coupe soleil muscle coureur globule tuque bebe pancreas');
function creerFilm({ at, SC, _, LG }) {
  const T = {
    froid: at(0, 0, 'froid'), chaud: at(0, 0, 'chaud'), reste: at(0, 1, 'reste'), mot: at(0, 2, 'mot'),
    cible: at(1, 1, 'cible'), corrige: at(1, 2, 'corrige'), gl: at(1, 3), ph: at(1, 3, 'ph'), sucre: at(1, 3, 'sucre'),
    stim: at(2, 0, 'stim'), recep: at(2, 1, 'recep'), msg: at(2, 1, 'msg'), integ: at(2, 2, 'integ'), compare: at(2, 2, 'compare'), effet: at(2, 3, 'effet'), rep: at(2, 3, 'rep'),
    chauffe: at(3, 0, 'chauffe'), monte: at(3, 0, 'monte'), capte: at(3, 1, 'capte'), hypo: at(3, 1, 'hypo'), large: at(3, 2, 'large'), perd: at(3, 2, 'perd'), sueur: at(3, 3, 'sueur'), evap: at(3, 3, 'evap'),
    baisse: at(4, 0, 'baisse'), serre: at(4, 1, 'serre'), garde: at(4, 1, 'reste'), muscle: at(4, 2, 'muscle'), frisson: at(4, 2, 'frisson'), prod: at(4, 3, 'prod'), remonte: at(4, 3, 'remonte'),
    refroidit: at(5, 0, 'refroidit'), rechauffe: at(5, 0, 'rechauffe'), contre: at(5, 1, 'contre'), atteint: at(5, 2, 'atteint'), arret: at(5, 2, 'arret'), presque: at(5, 3, 'presque'),
    ampli: at(6, 0, 'ampli'), appuie: at(6, 1, 'appuie'), ocyto: at(6, 2, 'ocyto'), fort: at(6, 2, 'fort'), encore: at(6, 3, 'encore'), naissance: at(6, 3, 'naissance'),
    lhypo: at(7, 0, 'hypo'), lhyper: at(7, 1, 'hyper'), coup: at(7, 1, 'coup'), mal: at(7, 2, 'mal'), urg: at(7, 2, 'urgence'),
    br: at('bilan', 0, 'r'), bi: at('bilan', 0, 'i'), bf: at('bilan', 0, 'f'), brep: at('bilan', 0, 'rep'), dim: at('bilan', 1, 'dim'), aug: at('bilan', 1, 'aug'), eau: at('bilan', 2, 'eau'), bph: at('bilan', 2, 'ph'), bsucre: at('bilan', 2, 'sucre')
  };
  const CR = GREEN, CI = '#6a3fc9', CF = '#d95b00', CS = '#5a6169';
  const pil = (s, x, y, al, o = {}) => D.pill(s, x, y, { al, size: .42, ...o });
  /* ---- the skin, cut open: dil = width of the vessels (0 to 1), su = sweat, th = heat leaving ---- */
  function peau(x, y, w, h, t, { dil = .4, su = 0, eva = 0, th = 0, poil = 0, al = 1, lab = 0 }) {
    const g = D.g, u = D.u, x0 = x - w / 2, haut = y + h / 2 - h * .24, epi = h * .13, W = L(.16, .62, dil);
    const bord = (X, k) => haut - k + Math.sin(X * 2.6) * .06 + Math.sin(X * 1.1 + 1) * .05;
    g.save(); g.globalAlpha = al; D.rr(D.X(x0), D.Y(y + h / 2), w * u, h * u, .45 * u); g.clip();
    g.fillStyle = '#eaf4ff'; g.fillRect(D.X(x0), D.Y(y + h / 2), w * u, h * u);
    const couche = (k, c, f = 0) => { g.fillStyle = c; g.beginPath(); g.moveTo(D.X(x0), D.Y(y - h / 2)); for (let i = 0; i <= 50; i++) { const X = x0 + w * i / 50; g.lineTo(D.X(X), D.Y(bord(X, k) + f * Math.sin(X * 4.2) * .13)); } g.lineTo(D.X(x0 + w), D.Y(y - h / 2)); g.fill(); };
    couche(0, '#c98a68'); couche(.09, '#e8a884'); couche(epi, '#f6c7ae', 1); couche(h * .56, '#ffe1a1', .6);
    g.fillStyle = '#ffd27d'; for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) { g.beginPath(); g.ellipse(D.X(x0 + (i + .5 + j * .5) * w / 9), D.Y(y - h / 2 + .22 + j * .5), .36 * u, .27 * u, 0, 0, 7); g.fill(); }
    /* hair */
    const px = x0 + w * .88, pa = L(-.55, 0, poil); g.lineCap = 'round'; g.strokeStyle = '#e8a884'; g.lineWidth = .42 * u; g.beginPath(); g.moveTo(D.X(px - Math.sin(-.4) * .1), D.Y(haut - .1)); g.lineTo(D.X(px - .2), D.Y(haut - h * .34)); g.stroke(); g.strokeStyle = '#5b3a2a'; g.lineWidth = .11 * u; g.beginPath(); g.moveTo(D.X(px - .2), D.Y(haut - h * .33)); g.lineTo(D.X(px - .02), D.Y(haut)); g.lineTo(D.X(px + Math.sin(-pa) * .85), D.Y(haut + Math.cos(pa) * .85)); g.stroke();
    /* vessels: a trunk below, a loop near the surface */
    const yb = haut - h * .5, ys = haut - epi - .32 - W * .35, A = [[x0 - .4, yb], [x0 + w * .10, yb], [x0 + w * .17, L(yb, ys, .5)], [x0 + w * .24, ys], [x0 + w * .42, ys + .04], [x0 + w * .58, ys - .03], [x0 + w * .66, L(yb, ys, .5)], [x0 + w * .74, yb], [x0 + w + .4, yb]];
    H.tube([[x0 - .5, yb - .42], [x0 + w * .4, yb - .5], [x0 + w + .5, yb - .42]], L(.62, .34, dil), H.SANG, al, { mat: 1 });
    H.tube(A, W, H.SANG, al, { mat: 1 }); const F = H.fil(A); H.globules(F, t, { n: Math.round(L(5, 17, dil)), v: L(.03, .075, dil), r: L(.07, .15, dil), ecart: W * .17, al });
    /* sweat gland */
    const sx = x0 + w * .335, sb = haut - h * .44, S = []; for (let i = 0; i < 22; i++) S.push([sx + Math.cos(i * .95) * (.36 - i * .008), sb + Math.sin(i * .95) * (.25 - i * .005) + i * .008]); S.push([sx, sb + .5], [sx + .07, L(sb, haut, .5)], [sx - .07, L(sb, haut, .72)], [sx + .04, haut - .1], [sx, haut + .02]);
    H.tube(S, .17, ['#3f86bb', '#8fd0f5', '#d3eefc'], al, { mat: 1, plat: 1 }); H.points(H.fil(S, 4), t, al * su, '#1c6fb0', { n: 10, v: .16, r: .055 });
    /* sweat on the surface, then vapour */
    if (su > .02) { const k = su; for (const [dx, r] of [[0, .2], [-.95, .13], [.8, .15], [-1.8, .1], [1.75, .11], [2.9, .13], [-2.6, .1]]) { const X = sx + dx; if (X < x0 + .2 || X > x0 + w - .2) continue; g.globalAlpha = al * k; g.fillStyle = '#5db4f0'; g.beginPath(); g.ellipse(D.X(X), D.Y(bord(X, 0) + r * .35), r * 1.25 * u * k, r * u * (1 - .35 * eva) * k, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.arc(D.X(X - r * .4), D.Y(bord(X, 0) + r * .6), r * .25 * u, 0, 7); g.fill(); } }
    g.globalAlpha = 1; g.restore();
    if (eva > .02) for (let i = 0; i < 6; i++) H.chaleur(x0 + w * (.12 + i * .13), haut + .3, Math.PI / 2, t + i * .7, eva * al * .8, .8, '#4aa3ee');
    if (th > .02) for (let i = 0; i < 5; i++) H.chaleur(x0 + w * (.2 + i * .1), haut + .22, Math.PI / 2, t * 1.2 + i * .6, th * al, .85);
    return { haut, ys, sx, sb, yb, x0, W, px };
  }
  /* ---- the parts of the loop ---- */
  const poste = {
    stim: (x, y, r, al, k = 1) => { H.thermo(x, y, r * 1.45, L(37, 39.6, k), { al, w: r * .34 }); },
    recep: (x, y, r, al) => { const g = D.g, u = D.u; H.tube([[x + r * .1, y - r * .62], [x + r * .05, y - r * .1], [x - r * .06, y + r * .12]], r * .15, H.NERF, al, { plat: 1, mat: 1 }); for (const q of [[-.5, .34], [-.26, .52], [.04, .58], [.34, .46]]) H.tube([[x - r * .06, y + r * .1], [x + q[0] * r * .6, y + q[1] * r * .72], [x + q[0] * r, y + q[1] * r]], r * .08, H.NERF, al, { plat: 1, mat: 1 }); },
    integ: (x, y, r, al) => H.mod('cerveau_coupe', x - r * .02, y + r * .06, r * .36, al),
    effet: (x, y, r, al, t = 0) => { D.pic('muscle', x, y + r * .22, r * 1.45, al); H.goutte(x - r * .2, y - r * .42, r * .15, al); H.goutte(x + r * .22, y - r * .5, r * .11, al); },
    rep: (x, y, r, al, k = 1) => { H.thermo(x - r * .22, y, r * 1.35, L(39.6, 37, k), { al, w: r * .32 }); H.fleche([[x + r * .38, y + r * .42], [x + r * .38, y - r * .42]], 1, BLUE, r * .13, al); }
  };
  function boucle(t, P, r, V, o = {}) {
    const N = ['stim', 'recep', 'integ', 'effet', 'rep'], C = [CS, CR, CI, CF, BLUE], noms = [_('stimulus', 'stimulus'), _('récepteur', 'receptor'), _('intégrateur', 'control centre'), _('effecteur', 'effector'), _('réponse', 'response')], bend = o.bend ?? .16;
    for (let i = 0; i < 5; i++) { const j = (i + 1) % 5, k = seg(t, V[j] - (j ? .55 : 0), V[j] + (j ? .05 : .8)); if (i === 4 && !o.ferme) continue; const F = H.lien(P[i], P[j], r + .14, i === 4 ? seg(t, o.ferme, o.ferme + .8) : k, C[i === 4 ? 4 : j], bend, .13); if (o.flux) H.points(F, t, o.flux, C[j], { n: 4, v: .5, r: .13 }); }
    N.forEach((n, i) => { const a = o.tout ? 1 : app(t, V[i] - .25, .45), z = .8 + .2 * pop((t - V[i] + .25) / .5); if (a < .01) { D.place(P[i][0], P[i][1], r, .28, t); return; } const act = o.actif === i ? 1 : o.tout ? 0 : bump(t, V[i] - .3, V[i] + 1.6); H.noeud(P[i][0], P[i][1], r * z, C[i], a, act); poste[n](P[i][0], P[i][1], r * .86 * z, a, i === 0 ? app(t, V[0], 1) : i === 4 ? app(t, V[4], 1.2) : t); const lx = P[i][2] || 0, ly = P[i][3] ?? -(r + .42); pil(noms[i], P[i][0] + lx, P[i][1] + ly, a, { bg: C[i], fg: '#fff', size: o.size || .42 }); });
  }
  const ovale = v => v ? [[0, 4.1, 0, 1.62], [3.55, 1.75], [2.3, -2.65], [-2.3, -2.65], [-3.55, 1.75]] : [[0, 2.35, 0, -1.72], [6.6, 1.0, 0, 1.72], [4.0, -2.3, 3.35, 0], [-4.0, -2.3, -2.9, 0], [-6.6, 1.0, 0, 1.72]];
  /* temperature curve of step 1 */
  const onde = k => .5 + .20 * Math.sin(k * 15) * (.75 + .25 * Math.sin(k * 6)) + .05 * Math.sin(k * 37);
  /* pictures of the snow side and of the sunny side */
  function neige(x, y, w, h, t, al) { if (al < .02) return; const g = D.g; g.fillStyle = '#fff'; for (let i = 0; i < 46; i++) { const a = (i * .618) % 1, b = ((i * .381 + t * (.035 + (i % 5) * .008)) % 1), r = .05 + (i % 4) * .025; g.globalAlpha = al * .95 * Math.min(1, b * 6, (1 - b) * 6); g.beginPath(); g.arc(D.X(x - w / 2 + a * w + Math.sin(t * .7 + i) * .15), D.Y(y + h / 2 - b * h), r * D.u, 0, 7); g.fill(); } g.globalAlpha = 1; }

  return {
    0(t) {
      const v = D.v, g = D.g, u = D.u, s = v ? .66 : .62, cy = v ? -1.3 : -.35, a1 = app(t, .1, .6), fr = app(t, T.froid - .3), ch = app(t, T.chaud - .3), r = app(t, T.reste - .2), m = app(t, T.mot - .35);
      /* two halves of the picture */
      g.globalAlpha = .75 * fr; let q = g.createLinearGradient(D.X(v ? -5.6 : -12), 0, D.X(-.2), 0); q.addColorStop(0, '#7fb0ea'); q.addColorStop(1, '#7fb0ea00'); g.fillStyle = q; g.fillRect(0, 0, D.X(0), D.H); g.globalAlpha = .75 * ch; q = g.createLinearGradient(D.X(.2), 0, D.X(v ? 5.6 : 12), 0); q.addColorStop(0, '#ffb35c00'); q.addColorStop(1, '#ffb35c'); g.fillStyle = q; g.fillRect(D.X(0), 0, D.W - D.X(0), D.H); g.globalAlpha = 1;
      neige(v ? -3.6 : -7.4, 0, v ? 4.4 : 9, v ? 12.4 : 9.6, t, fr); D.pic('soleil', v ? 3.7 : 7.2, v ? 2.6 : 1.7, v ? 2.9 : 4, ch, Math.sin(t * .3) * .12);
      H.halo(0, cy + s * 2, s * 3.6, '#ff9a4a', (.55 + .1 * Math.sin(t * 2)) * r); H.mod('corps', 0, cy, s, a1);
      const p = v ? 3.75 : 6.6, yy = v ? -.6 : -1.25; pil(_('−20 °C', '−20 °C'), -p, yy, fr, { bg: '#2f63d6', fg: '#fff', size: .56 }); pil('+35 °C', p, yy, ch, { bg: '#d9550a', fg: '#fff', size: .56 });
      pil(_('37 °C', '37 °C'), 0, cy + s * 2.35, r * (.9 + .1 * pop((t - T.reste) / .5)), { size: v ? .56 : .58, bg: '#fff', fg: '#c2410c', w: 750 });
      if (v) { H.carte(0, 4.55, 9.6, 1.9, m); H.mot(_('homéostasie', 'homeostasis'), 0, 4.88, .82, { al: m, w: 800 }); H.mot(_('homéo = semblable, stasie = rester', 'homeo = same, stasis = staying'), 0, 4.12, .36, { al: m, w: 550 }); }
      else { H.carte(0, -2.95, 9.4, 1.95, m); H.mot(_('homéostasie', 'homeostasis'), 0, -2.61, .92, { al: m, w: 800 }); H.mot(_('homéo = semblable, stasie = rester', 'homeo = same, stasis = staying'), 0, -3.43, .38, { al: m, w: 550 }); }
    },
    1(t) {
      const v = D.v, s = SC[1], k = cl((t - s.t0 - .4) / (T.gl - s.t0 - .4)), q = app(t, T.gl - .3, .6), x = v ? -4.5 : -7.6, w = v ? 9.6 : 16.6, h = v ? 5 : 4.9, y = v ? L(-2.2, .3, q) : L(-2.3, -.35, q), H1 = h * L(1, v ? .8 : .68, q), c = app(t, T.cible - .3);
      H.carte(x + w / 2 - (v ? .15 : .35), y + H1 / 2 + .1, w + (v ? 1.2 : 2.6), H1 + 1.6, .82);
      H.axes(x, y, w, H1, { x: _('temps', 'time'), y: _('température du corps', 'body temperature') });
      const g = D.g; g.globalAlpha = .16 * c; g.fillStyle = GREEN; g.fillRect(D.X(x), D.Y(y + H1 * .74), w * D.u, H1 * .48 * D.u); g.globalAlpha = 1;
      H.tirets(x, y + H1 * .5, x + w, y + H1 * .5, GREEN, c); H.courbe(x, y, w, H1, onde, k * .97, ORANGE, .15);
      const e = k * .97, X = x + e * w, Y = y + onde(e) * H1, d = onde(e) - .5, co = fen(t, T.corrige - .3, T.gl - .2); H.disque(X, Y, .24, '#fff'); H.disque(X, Y, .17, ORANGE);
      if (co > .02) { const f = cl(Math.abs(d) * 6); if (d > .03) D.arrow(X, Y + 1.15, X, Y + .35, co * f, BLUE, .14); if (d < -.03) D.arrow(X, Y - 1.15, X, Y - .35, co * f, RED, .14); }
      pil(_('valeur de consigne : 37 °C', 'set point: 37 °C'), x + 3.4, y + .55, c, { bg: '#d9f2e3', fg: '#0c5c35', size: .42 });
      /* four other values */
      const J = [[_('eau', 'water'), T.gl, '#3d95e6'], ['pH', T.ph, '#8a5cf0'], [_('ions', 'ions'), (T.ph + T.sucre) / 2, '#12884f'], [_('glucose', 'glucose'), T.sucre, '#e08a00']], yj = v ? -3.2 : -2.75;
      J.forEach(([n, a, c2], i) => { const al = app(t, a - .2), X0 = v ? (i % 2 ? 2.45 : -2.45) : -6.6 + i * 4.4, Y0 = v ? yj - (i >> 1) * 1.7 : yj, W = v ? 4.4 : 3.9; H.carte(X0, Y0, W, v ? 1.4 : 1.7, al); H.mot(n, X0 - W / 2 + .3, Y0 + (v ? .32 : .42), .38, { al, a: 'left' }); H.tirets(X0 - W / 2 + .3, Y0 - .28, X0 + W / 2 - .3, Y0 - .28, GREEN, al * .8, .05); H.courbe(X0 - W / 2 + .3, Y0 - .62, W - .6, .7, z => .5 + .4 * Math.sin(z * (9 + i * 2) + t * 1.5 + i), 1, c2, .09, al); });
    },
    2(t) { const v = D.v; boucle(t, ovale(v), v ? 1.18 : 1.25, [T.stim, T.recep, T.integ, T.effet, T.rep], { bend: v ? .1 : .13, ferme: T.rep + .2 }); const c = fen(t, T.compare - .2, T.effet - .3); if (c > .01) { const x = v ? -.4 : 0, y = -.75; pil(_('39,6 °C au lieu de 37 °C', '39.6 °C instead of 37 °C'), x, y, c, { size: .44, bg: '#efe8ff', fg: CI }); } const f = app(t, T.rep + .5); pil(_('retour vers la cible', 'back toward the target'), v ? 0 : 0, v ? -.75 : -.75, f, { size: .44, bg: '#e1ebff', fg: BLUE }); },
    3(t) {
      const v = D.v, mo = app(t, T.monte - .2, 1.2), ba = app(t, T.evap, 2.2) * .8 + app(t, T.perd, 2) * .3, Tc = 37 + 1.8 * mo - 1.3 * Math.min(1, ba), dil = L(.35, 1, app(t, T.large - .1, 1.3)), cap_ = app(t, T.capte - .2), hy = app(t, T.hypo - .1), th = app(t, T.perd - .3) * (.95 - .75 * app(t, T.evap - .4)), su = app(t, T.sueur, 1), ev = app(t, T.evap - .2, 1), g = D.g;
      const P = v ? [0, -2.35, 10.6, 6.4] : [3.55, -.35, 13.2, 7.1], S = peau(P[0], P[1], P[2], P[3], t, { dil, su, eva: ev, th });
      /* the runner, then the brain */
      const rx = v ? -3.75 : -7.7, ry = v ? 3.4 : 1.75, r = v ? 1.72 : 2.05; H.rond(rx, ry, r, () => { const b = fen(t, T.capte + .3, T.large - .3); D.pic('coureur', rx, ry - .05 + Math.abs(Math.sin(t * 5)) * .1, r * 1.55, 1 - b); for (let i = 0; i < 3; i++) H.chaleur(rx - .5 + i * .5, ry + r * .45, 1.57, t + i, (1 - b) * app(t, T.chauffe - .2), .6); if (b > .01) { H.mod('cerveau_coupe', rx + .15, ry + .1, r * .42, b); H.halo(rx + .15 - .28 * r * .42, ry + .1 - .36 * r * .42, r * .55, '#ffb02a', b * hy * (.7 + .3 * Math.sin(t * 6))); } });
      const tx = v ? 3.9 : -4.55, ty = v ? 3.4 : 1.7; H.thermo(tx, ty, v ? 3.4 : 3.9, Tc, { a: 35, b: 40, cible: 37, w: .6 }); pil(H.deg(Tc), v ? tx - 1.55 : tx + 0, v ? ty + 1.05 : ty - 2.45, 1, { size: .42, fg: '#c2410c', w: 750 });
      /* message from the skin to the brain */
      const F = H.fil(v ? [[P[0] - 2.2, S.haut - .5], [-2.6, 1.3], [rx + .6, ry - r - .05]] : [[P[0] - P[2] * .38, S.haut - .45], [P[0] - P[2] / 2 - .35, .3], [rx + r * .72, ry - r * .72]]); const me = fen(t, T.capte - .1, T.large - .2); H.points(F, t, me, CR, { n: 5, v: .55, r: .12 });
      const e = S.haut - .4; for (const d of [-.36, -.40, -.30]) { const X = P[0] + P[2] * d; H.halo(X, e, .55, '#2fbf7a', me * (.6 + .4 * Math.sin(t * 7 + d * 40))); H.disque(X, e, .13, CR, cap_); }
      pil(_('thermorécepteurs', 'thermoreceptors'), P[0] - P[2] * .27, S.haut - 1.0, fen(t, T.capte - .1, T.large - .1), { bg: CR, fg: '#fff' }); pil('hypothalamus', v ? rx + 3.3 : rx - .35, v ? ry - .85 : ry - r - .5, fen(t, T.hypo - .1, T.large - .3), { bg: CI, fg: '#fff' });
      pil(_('vaisseau élargi', 'widened vessel'), P[0] + P[2] * .06, S.ys - S.W * .5 - .42, fen(t, T.large + .5, T.sueur - .3), { bg: '#fff', fg: '#a3281f' }); pil(_('la chaleur sort', 'heat leaves'), P[0] + P[2] * .19, S.haut + 1.2, fen(t, T.perd, T.sueur - .3), { fg: '#c2410c' });
      pil(_('glande sudoripare', 'sweat gland'), S.sx + (v ? 2.0 : 2.4), S.sb - .1, app(t, T.sueur - .1), { bg: CF, fg: '#fff' }); pil(_('la sueur s’évapore', 'sweat evaporates'), P[0] + P[2] * .24, S.haut + 1.2, app(t, T.evap), { fg: '#1c6fb0' });
    },
    4(t) {
      const v = D.v, ba = app(t, T.baisse - .1, 1.5), re = app(t, T.remonte - .6, 2), Tc = 37 - 1.2 * ba + 1.0 * re, dil = L(.35, .02, app(t, T.serre - .1, 1.2)), fr = app(t, T.frisson - .5, .5), M = app(t, T.muscle - .4, .6);
      const P = v ? [0, -2.6, 10.6, 5.6] : [4.7, -.35, 11, 7.1], tr = Math.sin(t * 46) * .035 * fr * (1 - .5 * re);
      if (M < .99) { const S = peau(P[0], P[1], P[2], P[3], t, { dil, poil: app(t, T.serre, 1), al: 1 - M }); pil(_('vaisseau resserré', 'narrowed vessel'), P[0] + P[2] * .02, S.ys - .75, fen(t, T.serre + .4, T.muscle - .5), { fg: '#a3281f' }); }
      if (M > .01) { H.carte(P[0], P[1], P[2], P[3], M, '#fff3f0', .45); const w = P[2] * .78; for (const [dy, z] of [[P[3] * .2, 1], [-P[3] * .2, .9]]) D.pic('muscle', P[0] + tr * 2, P[1] + dy + tr, w * z, M, tr * .5, 1 - .06 * fr * (1 + Math.sin(t * 46))); const pr = app(t, T.prod - .3) * M; for (let i = 0; i < 5; i++) { H.chaleur(P[0] - P[2] * .3 + i * P[2] * .15, P[1] + P[3] * .36, 1.57, t * 1.2 + i * .5, pr, .8); } H.halo(P[0], P[1], P[2] * .45, '#ff8a3c', .35 * pr); pil(_('frisson', 'shivering'), P[0], P[1] - .02, fr * M, { bg: CF, fg: '#fff', size: .48 }); }
      /* the person in the cold */
      const bx = v ? -2.9 : -7.1, by = v ? 2.55 : -.55, s = v ? .56 : .6, cx = v ? 2.4 : -3.1; H.dans(bx, v ? 3.1 : -.2, v ? 4.9 : 5.6, v ? 5.1 : 7.9, .45, () => { const g = D.g; g.fillStyle = '#a9cdf2'; g.fillRect(0, 0, D.W, D.H); H.mod('corps', bx + tr * .7, by - (v ? 1.35 : 0), s * (v ? .62 / .56 : 1), 1); const S2 = s * (v ? .62 / .56 : 1); D.pic('tuque', bx + tr * .7, by - (v ? 1.35 : 0) + S2 * 6.0, S2 * 2.0); H.halo(bx, by - (v ? 1.35 : 0) + S2 * 2, S2 * 2.6, '#ff7a2c', .75 * app(t, T.garde - .2)); neige(bx, 0, 6, 12, t, 1); });
      H.thermo(cx, v ? 3.1 : .35, v ? 3.6 : 4.4, Tc, { a: 34, b: 39, cible: 37 }); pil(H.deg(Tc), cx + (v ? 1.6 : 0), v ? 3.9 : -2.4, 1, { size: .42, fg: Tc < 36.6 ? '#1f55b8' : '#c2410c', w: 750 });
      pil(_('la chaleur reste au centre', 'heat stays in the centre'), v ? 2.4 : bx, v ? .95 : -3.55, fen(t, T.garde - .1, T.muscle - .3), { fg: '#c2410c' });
    },
    5(t) {
      const v = D.v, x = v ? -4.6 : -9.3, w = v ? 9.4 : 11.4, h = v ? 5.2 : 5.6, y = v ? -5 : -2.9, s = SC[5], C = z => .5 + .36 * Math.exp(-(((z - .24) / .085) ** 2)) - .36 * Math.exp(-(((z - .62) / .085) ** 2)), k = t < T.refroidit ? .24 * app(t, s.t0 + .3, T.refroidit - s.t0 - .4) : t < T.rechauffe ? L(.24, .62, app(t, T.refroidit + .2, Math.max(.8, T.rechauffe - T.refroidit - .4))) : L(.62, 1, app(t, T.rechauffe + .3, Math.max(1, T.atteint - T.rechauffe - .4)));
      H.carte(x + w / 2 - .1, y + h / 2 + .15, w + 1.3, h + 1.7, .85); H.axes(x, y, w, h, { x: _('temps', 'time'), y: _('température du corps', 'body temperature') }); H.tirets(x, y + h * .5, x + w, y + h * .5, GREEN); H.mot('37 °C', x + w - .1, y + h * .5 + .34, .36, { a: 'right', c: '#0c5c35' });
      H.courbe(x, y, w, h, C, k, ORANGE, .16); const X = x + k * w, Y = y + C(k) * h; H.disque(X, Y, .25, '#fff'); H.disque(X, Y, .18, ORANGE);
      const a1 = app(t, T.refroidit - .3), a2 = app(t, T.rechauffe - .3), z = .1 * Math.sin(t * 5) * app(t, T.contre - .2) * (1 - app(t, T.atteint));
      D.arrow(x + w * .24, y + h * .5 + 1.45 - z, x + w * .24, y + h * .5 + .3 - z, a1, BLUE, .2); D.arrow(x + w * .62, y + h * .5 - 1.45 + z, x + w * .62, y + h * .5 - .3 + z, a2, RED, .2); pil(_('refroidir', 'cool'), x + w * .24, y + h * .5 - .55, a1, { bg: '#e1ebff', fg: BLUE }); pil(_('réchauffer', 'warm'), x + w * .62, y + h * .5 + .6, a2, { bg: '#ffe2dc', fg: '#b3261e' });
      /* the loop on the side: it goes quiet at the target */
      const c = v ? [0, 3.35] : [6.6, 0], R = v ? 1.75 : 2.55, act = 1 - app(t, T.arret - .2, .7), N = [[0, 1, CR, _('récepteur', 'receptor')], [.87, -.5, CI, _('intégrateur', 'control centre')], [-.87, -.5, CF, _('effecteur', 'effector')]].map(q => [c[0] + q[0] * R * (v ? 1.75 : 1), c[1] + q[1] * R * (v ? .72 : 1), q[2], q[3]]);
      for (let i = 0; i < 3; i++) { const a = N[i], b = N[(i + 1) % 3], F = H.lien(a, b, v ? .95 : 1.05, 1, H.col('#c3c8d2', b[2], act), .16, .13); H.points(F, t, act, b[2], { n: 4, v: .6, r: .14 }); }
      N.forEach((q, i) => { H.noeud(q[0], q[1], v ? .82 : .95, H.col('#b4bac6', q[2], .25 + .75 * act), 1, act * .5); poste[['recep', 'integ', 'effet'][i]](q[0], q[1], v ? .7 : .82, .35 + .65 * act); pil(q[3], q[0], q[1] - (v ? 1.05 : 1.3), 1, { size: .36, bg: H.col('#8a909c', q[2], act), fg: '#fff' }); });
      const m = app(t, T.contre - .2); H.disque(c[0], c[1] - (v ? .72 : .1), v ? .5 : .72, BLUE, m); H.mot('−', c[0], c[1] - (v ? .72 : .1), v ? .8 : 1.15, { al: m, c: '#fff', w: 800 }); pil(_('cible atteinte : la réponse s’arrête', 'target reached: the response stops'), v ? .5 : 6.6, v ? y + .6 : -3.55, app(t, T.arret), { size: .38, bg: '#d9f2e3', fg: '#0c5c35' });
    },
    6(t) {
      const v = D.v, n = app(t, T.naissance - .1, 1.1), g = D.g, u = D.u, ph = t < T.appuie ? 0 : (t - T.appuie), f = cl((t - T.fort) / Math.max(1, T.naissance - T.fort)), per = 2.2, c0 = app(t, T.appuie - .3), con = c0 * L(.35, 1, f) * Math.max(0, Math.sin((ph % per) / per * 6.283)) * (1 - n), ux = v ? 0 : -5.6, uy = v ? 2.1 : .35, z = v ? .92 : 1.12, ou = L(.12, .62, cl(f * .75 + n));
      /* the uterus: a thick wall, open at the bottom */
      const W = q => [[-.62 - ou * .55, -3.05 - q * .1], [-.62 - ou * .4, -2.55], [-1.55 + con * .12, -1.55], [-1.78 + con * .2, .1], [-1.25 + con * .12, 1.75], [0, 2.32 - con * .15], [1.25 - con * .12, 1.75], [1.78 - con * .2, .1], [1.55 - con * .12, -1.55], [.62 + ou * .4, -2.55], [.62 + ou * .55, -3.05 - q * .1]].map(p => [ux + p[0] * z, uy + p[1] * z]);
      g.save(); g.globalAlpha = .55; g.fillStyle = '#ffdfe0'; H.ligne(W(0)); g.fill(); g.restore(); const by = uy - (con * .16 + f * .25) * z - n * (v ? 2.2 : 1.5); H.mod('bebe', ux + .05, by + .1, z * 1.02, 1 - app(t, T.naissance + .5, .6)); H.tube(W(0), L(.62, .8, con) * z, ['#b8434f', H.col('#f08a92', '#e4505f', con), '#fbc0c2'], 1);
      const ap = fen(t, T.appuie - .1, T.naissance) * (.6 + .4 * con); D.arrow(ux, uy - 2.15 * z, ux, uy - 3.05 * z - .2, ap * .95, RED, .2); pil(_('col de l’utérus', 'cervix'), ux + 2.55 * z, uy - 2.75 * z, fen(t, T.appuie, T.ocyto - .3)); pil(_('naissance!', 'birth!'), ux, uy - 2.4 * z, app(t, T.naissance + .5), { bg: GREEN, fg: '#fff', size: .5 });
      for (const q of [-1, 1]) for (let i = 0; i < 3; i++) D.arrow(ux + q * (2.75 + .1) * z, uy + (1.1 - i * 1.1) * z, ux + q * (2.75 - .55 * con) * z - q * .2, uy + (1.1 - i * 1.1) * z, con * 1.2 > 1 ? 1 : con * 1.2, '#b3261e', .14);
      /* the loop: each turn is stronger */
      const cx = v ? 0 : 4.6, cy = v ? -3.55 : .95, N = v ? [[-3.5, cy + 1.2], [3.5, cy + 1.2]] : [[1.2, 2.55], [8.0, 2.55]], a = app(t, T.ocyto - .5), b = app(t, T.fort - .3);
      if (!v) { const p = fen(t, T.ampli - .4, T.appuie - .3); H.carte(cx, .2, 8.6, 5.6, p); H.axes(cx - 3.5, -1.7, 7, 3.6, { al: p, x: _('temps', 'time'), y: _('écart', 'change') }); H.courbe(cx - 3.5, -1.7, 7, 3.6, q => .06 + .9 * q ** 3, seg(t, T.ampli - .2, T.ampli + 2.2), RED, .17, p); }
      else { const p = fen(t, T.ampli - .4, T.appuie - .3); H.carte(0, -3.5, 9, 4, p); H.axes(-3.7, -4.9, 7.4, 2.6, { al: p, x: _('temps', 'time'), y: _('écart', 'change') }); H.courbe(-3.7, -4.9, 7.4, 2.6, q => .06 + .9 * q ** 3, seg(t, T.ampli - .2, T.ampli + 2.2), RED, .17, p); }
      const br = v ? [-3.3, -3.2] : [1.6, 1.75], gr = v ? [2.0, -3.6] : [6.6, .2], vis = app(t, T.appuie + .7);
      if (vis > .01) { H.rond(br[0], br[1], v ? 1.5 : 1.75, () => { H.mod('cerveau_coupe', br[0] + .1, br[1] + .15, v ? .6 : .72, vis); H.halo(br[0] + .1 - .62 * (v ? .6 : .72), br[1] + .15 - .93 * (v ? .6 : .72), .8, '#ff4aa8', app(t, T.ocyto - .4) * (.5 + .4 * con)); }, vis); pil(_('hypophyse', 'pituitary gland'), br[0], br[1] + (v ? -1.8 : 2.05), app(t, T.ocyto - .5), { size: .38 });
        const P = v ? [[br[0] - .9, br[1] + 1.3], [-4.5, -.3], [-3.6, .75], [ux - 1.75 * z, uy - 1.0]] : [[br[0] - 1.2, br[1] - 1.4], [-.9, -.9], [ux + 2.45 * z, uy - .2]], F = H.fil(P), oc = app(t, T.ocyto - .4), M = H.fil(v ? [[ux - 1.2, uy - 2.8 * z], [-2.6, -.9], [br[0] - .1, br[1] + 1.5]] : [[ux + 1.1 * z, uy - 2.9 * z], [-1.6, -2.7], [br[0], br[1] - 1.8]]); H.points(M, t, fen(t, T.appuie + .9, T.naissance), CR, { n: 6, v: .4, r: .11 }); if (!v) { H.tube(P, .5, H.SANG, oc * .9, { mat: 1 }); } H.points(F, t, oc * (1 - n), '#ff3d9a', { n: Math.round(L(5, 14, f)), v: .28, r: L(.12, .17, f) }); pil(_('ocytocine', 'oxytocin'), v ? -3.95 : 1.4, v ? 1.35 : -1.3, oc, { bg: '#c9187a', fg: '#fff' });
        /* force of the contractions */
        const gx = v ? -1.1 : 4.6, gy = v ? -5.1 : -3.05, gw = v ? 6.2 : 5.3, gh = v ? 2.6 : 3.3, pr = cl((t - T.fort + .2) / Math.max(1.5, T.naissance + .4 - T.fort)); H.carte(gx + gw / 2 - .1, gy + gh / 2 + .2, gw + .9, gh + 1.7, b); H.axes(gx, gy, gw, gh, { al: b, x: _('temps', 'time'), y: _('force des contractions', 'strength of contractions') }); H.courbe(gx, gy, gw, gh, q => q > .9 ? .03 : .03 + (.18 + .75 * q) * Math.max(0, Math.sin(q * (30 + 22 * q))) ** 2, pr, '#c9187a', .13, b); H.disque(v ? 4.6 : 9.5, v ? -1.2 : 3.35, .5, RED, b); H.mot('+', v ? 4.6 : 9.5, v ? -1.2 : 3.35, .85, { al: b, c: '#fff', w: 800 }); }
    },
    7(t) {
      const v = D.v, k1 = app(t, T.lhypo - .6, 1.6), k2 = app(t, T.lhyper - .8, 1.2), k3 = app(t, T.coup - .5, 1), Tc = 37 - 2.8 * k1 * (1 - k2) + k2 * 1.6 + k3 * 1.6, g = D.g, u = D.u, m = app(t, T.mal - .3), x = v ? -2.9 : -2.7, y = v ? .9 : 0, h = v ? 9 : 7.6, a = 33, b = 42, w = .85, y0 = y - h / 2 + w * 1.1, y1 = y + h / 2 - w * .5, Y = q => y0 + (y1 - y0) * (q - a) / (b - a), X = x + 1.05, Wz = v ? 6.9 : 5.2;
      const zone = (p, q, c, al, s, fg) => { g.globalAlpha = al; g.fillStyle = c; D.rr(D.X(X), D.Y(Y(q)), Wz * u, (Y(q) - Y(p)) * u, .2 * u); g.fill(); g.globalAlpha = 1; H.mot(s, X + .35, (Y(p) + Y(q)) / 2, .42, { a: 'left', al, c: fg }); };
      zone(33, 34.93, '#c9defa', .25 + .75 * k1, _('hypothermie', 'hypothermia'), '#163f8f'); zone(36.4, 37.6, '#cdeeda', 1, _('normale', 'normal'), '#0c5c35'); zone(38.2, 39.93, '#ffdcb8', .25 + .75 * k2, _('hyperthermie', 'hyperthermia'), '#9a3d00'); zone(40, 42, '#ffb9b0', .25 + .75 * k3, _('coup de chaleur', 'heat stroke'), '#96170f');
      H.thermo(x, y, h, Tc, { a, b, w, cible: 37 }); for (const q of [35, 37, 40]) H.mot(q + ' °C', x - .95, Y(q), .4, { a: 'right', w: 700 });
      const bx = v ? 0 : -7.6, by = v ? 0 : -.2, s = .6; if (!v) { H.mod('corps', bx, by, s); g.save(); g.globalCompositeOperation = 'source-atop'; g.restore(); H.halo(bx, by + 1.2, 3.1, Tc < 36 ? '#2f63d6' : '#f0502a', Tc < 36.2 ? k1 * (1 - k2) * .8 : Tc > 37.8 ? cl((Tc - 37.4) / 2) * .85 : 0); pil(H.deg(Tc), bx, by + 1.3, 1, { size: .52, w: 750, fg: Tc < 36 ? '#1f55b8' : Tc > 38 ? '#b3261e' : INK }); }
      /* an enzyme that loses its shape */
      const ex = v ? 0 : 6.7, ey = v ? -4.75 : 1.4; if (!v) { H.rond(ex, ey, 1.75, () => { H.mod('cerveau_coupe', ex + .1, ey + .1, .74); H.halo(ex, ey, 1.6, '#e23b2e', m * (.35 + .25 * Math.sin(t * 5))); }, .3 + .7 * m); H.disque(ex + 1.35, ey + 1.2, .55, RED, m); H.mot('!', ex + 1.35, ey + 1.2, .8, { al: m, c: '#fff', w: 800 }); }
      pil(_('urgence : appelle le 911', 'emergency: call 911'), ex, v ? ey : -1.55, app(t, T.urg - .3), { bg: RED, fg: '#fff', size: .5 });
    },
    bilan(t) {
      const v = D.v, d = app(t, T.dim - 1.2, .7), e = app(t, T.eau - .9, .7), P = ovale(v), z = v ? L(1, .56, d) : L(1, .60, d), dy = v ? 2.55 * d : 1.55 * d, Q = P.map(p => [p[0] * z, p[1] * z + dy, (p[2] || 0) * L(1, .82, d), p[3] == null ? -(1.2 * L(1, .56, d) + .42) : p[3] * L(1, .72, d)]);
      boucle(t, Q, 1.2 * L(1, .56, d), [SC.bilan.t0 + .4, T.br, T.bi, T.bf, T.brep], { bend: .12, ferme: T.brep + .4, flux: app(t, T.brep + .8), size: L(.42, .34, d) });
      const p = (cx, cy, f, c, n, a) => { const w = v ? 4.3 : 6, h = v ? 1.6 : 1.5; H.carte(cx, cy, w + .8, h + 1.45, a); H.axes(cx - w / 2, cy - h / 2 - .32, w, h, { al: a }); H.tirets(cx - w / 2, cy - h / 2 - .32 + h * .12, cx + w / 2, cy - h / 2 - .32 + h * .12, GREEN, a, .05); H.courbe(cx - w / 2, cy - h / 2 - .32, w, h, f, seg(t, a === d1 ? T.dim - .4 : T.aug - .4, (a === d1 ? T.dim : T.aug) + 1.4), c, .14, a); H.mot(n, cx, cy + h / 2 + .22, .36, { al: a, c }); }, d1 = app(t, T.dim - .9), d2 = app(t, T.aug - .9);
      const up = v ? .5 * e : 0; p(v ? -2.65 : -4.2, (v ? -2.6 : -2.55) + up * .9, q => .12 + .82 * Math.exp(-q * 4.5), BLUE, _('négative : l’écart diminue', 'negative: the change shrinks'), d1); p(v ? 2.65 : 4.2, (v ? -2.6 : -2.55) + up * .9, q => .12 + .82 * q ** 2.6, RED, _('positive : l’écart augmente', 'positive: the change grows'), d2);
      const ic = [[T.eau, '#3d95e6', _('l’eau', 'water')], [T.bph, '#8a5cf0', 'pH'], [T.bsucre, '#e08a00', 'glucose']]; ic.forEach(([a, c, n], i) => { const al = app(t, a - .2), x = v ? -3.4 + i * 3.4 : 8.7, y = v ? -4.62 : 2.6 - i * 2.3; H.noeud(x, y, .72, c, al, bump(t, a - .2, a + 1.4)); if (i === 0) H.goutte(x, y - .08, .27, al); else if (i === 1) H.mot('pH', x, y, .5, { al, c, w: 800 }); else { const g = D.g; g.globalAlpha = al; g.fillStyle = '#ffb02a'; g.beginPath(); for (let j = 0; j < 6; j++) g.lineTo(D.X(x + .36 * Math.cos(j * 1.047)), D.Y(y + .36 * Math.sin(j * 1.047))); g.fill(); g.globalAlpha = 1; } if (i !== 1) pil(n, x, y - 1.0, al, { size: .34 }); });
    }
  };
}
