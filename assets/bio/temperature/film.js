H.charge('corps cerveau_coupe soleil muscle coureur globule bebe');
/* the skin, cut open: copied from the homéostasie lesson. dil = how wide the vessels are, su = sweat, eva = it evaporates, th = heat leaving, poil = goose bumps */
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
const TBLEU = '#2c7fd8', TROUGE = '#d8472e', TVERT = '#157a45', TMAUVE = '#8a4fe0', TEAU = '#4aa3ee';
const sh2 = (i, j = 0) => { const q = Math.sin(i * 91.7 + j * 47.3) * 3187.4; return q - Math.floor(q); };
/* a snowflake */
function flocon(x, y, s, al) { if (al < .02) return; const g = D.g, u = D.u * s; g.save(); g.globalAlpha = al; g.translate(D.X(x), D.Y(y)); g.strokeStyle = '#7fb2ee'; g.lineCap = 'round'; g.lineWidth = .14 * u; for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; g.beginPath(); g.moveTo(-Math.cos(a) * u, -Math.sin(a) * u); g.lineTo(Math.cos(a) * u, Math.sin(a) * u); g.stroke(); for (const k of [-1, 1]) for (const d of [.45, .78]) { const bx = Math.cos(a) * d * u * k, by = Math.sin(a) * d * u * k; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + Math.cos(a + k * 2.2) * .3 * u, by + Math.sin(a + k * 2.2) * .3 * u); g.stroke(); } } g.restore(); }
/* a thermostat dial: the needle shows the set point */
function cadran(x, y, r, cons, al, nom) {
  if (al < .02) return; const A = w => Math.PI * (1.18 - 1.36 * cl((w - 35) / 6));
  H.disque(x, y, r, '#f6f9ff', al); D.ring(x, y, r, al, '#c3cbe0', .08);
  for (let w = 35; w <= 41; w++) { const a = A(w), c = Math.cos(a), s = Math.sin(a); D.ligne([[x + c * r * .74, y + s * r * .74], [x + c * r * .9, y + s * r * .9]], w === 37 ? TVERT : '#8a93ab', .05, al); if (w % 2 === 1) D.big(String(w), x + c * r * .58, y + s * r * .58, r * .22, al * .9, { c: '#4b5570', w: 600, note: false }); }
  const a = A(cons); D.ligne([[x - Math.cos(a) * r * .14, y - Math.sin(a) * r * .14], [x + Math.cos(a) * r * .66, y + Math.sin(a) * r * .66]], TMAUVE, .13, al); H.disque(x, y, r * .15, TMAUVE, al);
  if (nom) D.pill(nom, x, y - r - .45, { al, size: D.v ? .34 : .4, bg: '#e7ddff', fg: '#4b2a9e' });
}
/* a sweat gland with its duct, drawn on its own */
function glande(x, y, s, al, su, t) { if (al < .02) return; const S = []; for (let i = 0; i < 22; i++) S.push([x + Math.cos(i * .95) * (.36 - i * .008) * s, y + Math.sin(i * .95) * (.25 - i * .005) * s + i * .008 * s]); S.push([x, y + .5 * s], [x + .07 * s, y + 1.4 * s]); H.tube(S, .17 * s, ['#3f86bb', '#8fd0f5', '#d3eefc'], al, { mat: 1, plat: 1 }); H.points(H.fil(S, 4), t, al * su, '#1c6fb0', { n: 10, v: .16, r: .055 * s }); if (su > .05) H.goutte(x + .1 * s, y + 1.75 * s, .22 * s, al * su); }
/* a short piece of vessel, seen from outside: w = how wide it is */
function tuyau(x, y, L_, w, al, t) { if (al < .02) return; const P = [[x - L_, y - .12], [x, y + .1], [x + L_, y - .12]]; H.tube(P, w, H.SANG, al, { mat: 1 }); H.globules(H.fil(P), t, { n: Math.round(L(4, 12, w)), v: L(.05, .09, w), r: L(.08, .15, w), al }); }
/* the loop: skin and its receptor, hypothalamus, three effectors */
function boucleT(G, t, o = {}) {
  const al = o.al ?? 1, S = peau(G.p[0], G.p[1], G.p[2], G.p[3], t, { dil: o.dil ?? .45, al, su: o.su || 0 }), rx = G.p[0], ry = S.haut - .35;
  if (o.r > .02) { H.halo(rx, ry, .62, '#2fbf7a', o.r * (.55 + .35 * Math.sin(t * 6))); H.disque(rx, ry, .15, TVERT, o.r); for (const d of [-.8, .85]) { H.halo(rx + d, ry + .05, .5, '#2fbf7a', o.r * .5); H.disque(rx + d, ry + .05, .11, TVERT, o.r * .9); } }
  H.mod('cerveau_coupe', G.c[0], G.c[1], G.c[2], o.h ?? al);
  if (o.h > .02) { H.halo(G.y[0], G.y[1], .72, '#b79bff', o.h * (.5 + .3 * Math.sin(t * 3))); H.disque(G.y[0], G.y[1], .17, TMAUVE, o.h); }
  const E = o.e || [1, 1, 1];
  tuyau(G.e[0][0], G.e[0][1], G.k * 1.05, L(.3, .72, o.dil ?? .45), E[0] * al, t);
  glande(G.e[1][0], G.e[1][1] - .4 * G.k, G.k, E[1] * al, o.su || 0, t);
  { const [mx, my] = G.e[2], d = o.fr ? [Math.sin(t * 34) * .07, Math.cos(t * 41) * .06] : [0, 0]; D.pic('muscle', mx + d[0], my + d[1], G.k * 2.3, E[2] * al, d[0] * .3); }
  if (o.f1 > .02) { const F = H.fil(G.a1); H.tube(G.a1, .11, [TVERT, '#8fe0b8', '#d8f6e6'], o.f1 * .55, { mat: 1, plat: 1 }); H.points(F, t, o.f1, TVERT, { n: 4, v: .5, r: .13 }); D.arrow(G.a1[G.a1.length - 2][0], G.a1[G.a1.length - 2][1], G.a1[G.a1.length - 1][0], G.a1[G.a1.length - 1][1], o.f1, TVERT, .1); }
  (o.f2 || []).forEach((k, i) => { if (k < .02) return; const P = G.a2[i], F = H.fil(P); H.tube(P, .1, [TMAUVE, '#c3aaff', '#ece3ff'], k * .5, { mat: 1, plat: 1 }); H.points(F, t, k, TMAUVE, { n: 3, v: .55, r: .12 }); D.arrow(P[P.length - 2][0], P[P.length - 2][1], P[P.length - 1][0], P[P.length - 1][1], k, TMAUVE, .1); });
  return S;
}
const GB = { p: [-6.5, .4, 3.6, 3.4], c: [-1.75, 2.1, .52], y: [-1.2, 2.2], k: .95, e: [[4.6, 2.5], [4.6, .3], [4.6, -2.3]], a1: [[-6.3, 1.9], [-4.6, 2.9], [-3.3, 2.6]], a2: [[[-.3, 2.3], [1.6, 2.6], [3.1, 2.5]], [[-.3, 2.0], [1.4, 1.0], [3.0, .5]], [[-.4, 1.8], [1.4, -.9], [3.0, -2.0]]] };
const PLANCHES = { boucle: H.planche(() => { boucleT(GB, 0, { al: 1, r: 1, h: 1, dil: .5, su: .5, f1: 1, f2: [1, 1, 1] }); }) };

function creerFilm({ at, SC, _, LG }) {
  const T = {
    fr0: at(0, 0, 'froid'), ch0: at(0, 0, 'chaud'), ce: at(0, 0, 'centre'), pr: at(0, 1, 'produit'), pe: at(0, 1, 'perd'), ti: at(0, 2, 'tient'), mo: at(0, 2, 'monte'),
    re: at(1, 0, 'recepteurs'), hy: at(1, 1, 'hypothalamus'), co: at(1, 1, 'consigne'), ef: at(1, 2, 'effecteurs'), va: at(1, 2, 'vaisseaux'), mu: at(1, 2, 'muscles'),
    di: at(2, 0, 'dilatent'), ro: at(2, 0, 'rougit'), su: at(2, 1, 'sudoripares'), ev: at(2, 1, 'evaporant'), kj: at(2, 1, 'kj'), hu: at(2, 2, 'humide'), ri: at(2, 2, 'rien'),
    se: at(3, 0, 'serrent'), rf: at(3, 0, 'refroidissent'), fi: at(3, 1, 'frissons'), tr: at(3, 1, 'tripler'), br: at(3, 2, 'brune'), pu: at(3, 2, 'peu'),
    cha: at(4, 0, 'chaleur'), int: at(4, 1, 'interieur'), au: at(4, 1, 'augmente'), li: at(4, 1, 'litre'), sue: at(4, 2, 'sueur'), vi: at(4, 2, 'vite'),
    qu: at(5, 0, 'quarante'), cp: at(5, 0, 'chaleur'), ne: at(5, 1, 'neuf'), fa: at(5, 1, 'frais'), t35: at(5, 2, 'trentecinq'), t32: at(5, 2, 'trentedeux'),
    py: at(6, 0, 'pyrogenes'), mn: at(6, 0, 'monter'), fs: at(6, 1, 'frissonnes'), cd: at(6, 1, 'chaud'), ra: at(6, 2, 'rabaisse'), tp: at(6, 2, 'transpirer'),
    bi: at('bilan', 0, 'integrateur'), bt: at('bilan', 0, 'temperature'), bd: at('bilan', 1, 'dilater'), bs: at('bilan', 1, 'serrer'), bp: at('bilan', 2, 'depassee'), bc: at('bilan', 2, 'consigne')
  };
  const pil = (s, x, y, al, o = {}) => D.pill(s, x, y, { al, size: .42, ...o });
  const PC = { bg: '#ffd9cf', fg: '#8c2614' }, PF = { bg: '#d6e4ff', fg: '#1b3f8f' }, PV = { bg: '#d5f2e1', fg: '#0a5a33' }, PM = { bg: '#e7ddff', fg: '#4b2a9e' }, PJ = { bg: '#ffe7bf', fg: '#7a4500' }, KO = { bg: '#ffd0ca', fg: '#96170f' };
  const GT = () => D.v
    ? { p: [-2.9, 4.0, 4.4, 2.8], c: [2.95, 4.15, .44], y: [2.6, 4.3], k: .78, e: [[-3.3, -1.9], [0, -2.1], [3.3, -1.9]], a1: [[-1.0, 4.5], [.5, 4.9], [1.4, 4.7]], a2: [[[3.2, 3.0], [1.0, .4], [-2.5, -1.3]], [[3.4, 2.9], [2.2, .7], [.5, -1.3]], [[3.9, 2.9], [4.3, .9], [3.6, -1.1]]] }
    : GB;
  /* the core temperature, as a thermometer with its pill */
  const therm = (x, y, h, Tc, al, o = {}) => { H.thermo(x, y, h, Tc, { a: o.a ?? 30, b: o.b ?? 42, cible: o.cible ?? 37, w: o.w || .6, al }); pil(H.deg(Tc), x, y - h / 2 - .5, al, { size: D.v ? .36 : .42, fg: Tc > 38 ? '#c2410c' : Tc < 36 ? '#1b3f8f' : '#4b5570', w: 750 }); };

  return {
    0(t) {
      const v = D.v, a = app(t, .15, .6);
      let air = 12; air = L(air, -10, ez(cl((t - T.fr0 + .5) / 1.3))); air = L(air, 30, ez(cl((t - T.ch0 + .5) / 1.3)));
      const ax = v ? 0 : -9.6, ay = v ? 4.5 : 0, ah = v ? 6.4 : 4.6;
      H.niveau(ax, ay, v ? ah : ah * .18, v ? ah * .11 : ah, cl((air + 14) / 48), a, { c: air > 20 ? TROUGE : air < 4 ? TBLEU : '#6b7a99', zone: [0, 0] });
      flocon(v ? ax - ah / 2 - .7 : ax, v ? ay : ay - ah / 2 - .55, v ? .3 : .34, a); D.pic('soleil', v ? ax + ah / 2 + .75 : ax, v ? ay : ay + ah / 2 + .6, v ? .9 : 1.1, a);
      pil(H.deg(air, 0), ax, v ? ay - .95 : ay - ah / 2 - 1.45, a, { size: v ? .36 : .42, ...(air > 20 ? PC : PF) });
      pil(_('l’air dehors', 'the air outside'), ax, v ? ay + .95 : ay + ah / 2 + 1.65, a * (v ? 1 - app(t, T.ti - 1.0) : 1), { size: v ? .34 : .4 });
      const bx = v ? -2.7 : -4.6, by = v ? 1.7 : -.3, bs = v ? .28 : .4, Tc = 37 + .9 * app(t, T.mo - .2, 1.6);
      H.mod('corps', bx, by, bs, a); H.halo(bx, by + 2.2 * bs, 3.2 * bs, '#ffb199', .5 * a * app(t, T.pr - .4));
      for (let i = 0; i < 4; i++) H.chaleur(bx - .9 * bs + i * .6 * bs, by + (2.6 + i % 2 * .5) * bs, Math.PI / 2, t + i * .5, a * app(t, T.pr - .3) * .9, bs * 2.2);
      for (const d of [-1, 1]) for (let i = 0; i < 2; i++) H.chaleur(bx + d * 2.3 * bs, by + (1.4 + i * 1.6) * bs, d > 0 ? 0 : Math.PI, t * 1.1 + i, a * app(t, T.pe - .3) * .9, bs * 2.0, '#9aa8c6');
      therm(v ? 1.8 : -1.2, v ? 2.0 : .2, v ? 3.2 : 4.8, Tc, a * app(t, T.ce - .9), { a: 34, b: 40 });
      pil(_('produit de la chaleur', 'makes heat'), v ? 0 : -4.6, v ? -4.5 : -2.9, a * app(t, T.pr - .2), { size: v ? .34 : .4, ...PC });
      pil(_('en perd par la peau', 'loses it through the skin'), v ? 0 : -4.6, v ? -5.3 : -3.9, a * app(t, T.pe - .2), { size: v ? .34 : .4, ...PF });
      /* the two bars: what the body makes, what it loses */
      const gx = v ? 0 : 6.2, gy = v ? -3.0 : -1.4, hp = 1.6 + .9 * app(t, T.mo - .2, 1.6), hq = 1.6, k = app(t, T.ti - 1.2, 1.0);
      if (k > .02) { const bw = v ? 1.5 : 1.7; H.carte(gx, gy - .05, v ? 7.0 : 6.4, .09, k * a, '#8a93ab', .04, 0);
        H.carte(gx - bw * .85, gy + hp / 2, bw, hp, k * a, '#f08a2c', .12, 0); H.carte(gx + bw * .85, gy + hq / 2, bw, hq, k * a, '#6ba8e8', .12, 0);
        D.big(_('produite', 'made'), gx - bw * .85, gy - (v ? .5 : .5), v ? .3 : .36, k * a, { c: '#8c4a10', w: 600 }); D.big(_('perdue', 'lost'), gx + bw * .85, gy - (v ? .5 : .5), v ? .3 : .36, k * a, { c: '#1b3f8f', w: 600 });
        pil(_('équilibre : la température tient', 'balance: the temperature holds'), gx, v ? 5.45 : gy + 3.4, k * a * (1 - app(t, T.mo - .4)), { size: v ? .3 : .4, ...PV });
        pil(_('déséquilibre : elle monte', 'out of balance: it rises'), gx, v ? 5.45 : gy + 3.4, a * app(t, T.mo - .3), { size: v ? .32 : .4, ...KO }); }
    },
    1(t) {
      const v = D.v, a = app(t, SC[1].t0 + .1, .6), G = GT(), S = boucleT(G, t, { al: a, dil: .5, su: .35 * app(t, T.ef - .5),
        r: a * app(t, T.re - .6, .9), h: a * app(t, T.hy - .6, .9), e: [a * app(t, T.va - .7, .7), a * app(t, T.va - .4, .7), a * app(t, T.mu - .7, .7)],
        f1: a * app(t, T.re + .2, .8) * (1 - .0), f2: [a * app(t, T.va - .5, .7), a * app(t, T.va - .2, .7), a * app(t, T.mu - .5, .7)] });
      pil(_('récepteurs', 'receptors'), G.p[0] + (v ? 0 : .2), v ? 2.3 : S.haut + 1.15, a * app(t, T.re - .4), { size: v ? .34 : .42, ...PV });
      pil(_('peau', 'skin'), G.p[0], G.p[1] - G.p[3] / 2 - (v ? .95 : .45), a * app(t, T.re - .6), { size: v ? .3 : .36 });
      pil('hypothalamus', v ? 2.9 : 0, v ? 2.3 : 3.95, a * app(t, T.hy - .4), { size: v ? .32 : .42, ...PM });
      pil(_('consigne : 37 °C', 'set point: 37 °C'), v ? .2 : -4.2, v ? 1.3 : 3.5, a * app(t, T.co - .3), { size: v ? .3 : .38, ...PV });
      const N = [_('vaisseau de la peau', 'skin vessel'), _('glande sudoripare', 'sweat gland'), _('muscle', 'muscle')], K = [T.va - .3, T.va, T.mu - .2];
      G.e.forEach(([x, y], i) => pil(N[i], x + (v ? 0 : 1.9), v ? (i === 1 ? -4.2 : -3.4) : y + .05, a * app(t, K[i]), { size: v ? .3 : .38, ...PJ }));
      pil(_('effecteurs', 'effectors'), v ? 0 : 8.0, v ? -5.3 : 3.5, a * app(t, T.ef - .2), { size: v ? .36 : .44, ...PJ });
    },
    2(t) {
      const v = D.v, a = app(t, SC[2].t0 + .1, .6), dil = L(.35, 1, app(t, T.di - .4, 1.4)), su = app(t, T.su - .3, 1.2), hum = app(t, T.hu - .3, 1.2);
      const ev = su * (1 - .92 * hum), P = v ? [0, -2.1, 10.6, 6.4] : [-1.4, -.4, 13.4, 7.0];
      const S = peau(P[0], P[1], P[2], P[3], t, { dil, su, eva: ev, th: app(t, T.di - .2) * (1 - .5 * su) * .9, al: a });
      D.pic('soleil', v ? 3.6 : 8.2, v ? 4.4 : 2.6, v ? 2.4 : 3.4, a * .95, Math.sin(t * .4) * .1);
      if (hum > .02) for (let i = 0; i < 16; i++) { const q = (t * .12 + sh2(i)) % 1; H.disque(P[0] - P[2] / 2 + sh2(i, 1) * P[2], S.haut + .5 + 2.6 * q, .14 + .07 * sh2(i, 2), '#9fd4f5', a * hum * .5 * Math.min(1, q * 5, (1 - q) * 4)); }
      pil(_('vaisseaux dilatés', 'vessels widened'), v ? -2.4 : P[0] - P[2] * .3, S.ys + (v ? 1.2 : 1.35), a * app(t, T.di - .2) * (1 - app(t, T.su - .6)), { size: v ? .32 : .4, ...PC });
      pil(_('la peau rougit', 'the skin reddens'), v ? 2.2 : P[0] + P[2] * .3, S.haut + (v ? .9 : 1.0), a * app(t, T.ro - .2) * (1 - app(t, T.su - .6)), { size: v ? .32 : .4, ...PC });
      pil(_('glande sudoripare', 'sweat gland'), S.sx + (v ? 2.1 : 2.6), S.sb + (v ? .1 : .1), a * app(t, T.su - .1) * (1 - app(t, T.hu - .6)), { size: v ? .3 : .38, ...PF });
      pil(_('la sueur s’évapore', 'the sweat evaporates'), v ? 0 : P[0] + P[2] * .22, S.haut + (v ? 2.0 : 2.3), a * app(t, T.ev - .2) * (1 - app(t, T.hu - .6)), { size: v ? .32 : .4, ...PF });
      pil(_('2 400 kJ par litre', '2 400 kJ per litre'), v ? 0 : P[0] - P[2] * .26, S.haut + (v ? 2.9 : 2.3), a * app(t, T.kj - .2) * (1 - app(t, T.hu - .6)), { size: v ? .34 : .42, ...PV });
      pil(_('air déjà humide', 'air already humid'), v ? 0 : P[0] - P[2] * .2, S.haut + (v ? 2.2 : 2.3), a * app(t, T.hu - .1), { size: v ? .34 : .42, ...PF });
      pil(_('la sueur coule et ne refroidit rien', 'the sweat drips and cools nothing'), v ? 0 : P[0] + P[2] * .2, S.haut + (v ? 3.0 : 3.1), a * app(t, T.ri - .3), { size: v ? .3 : .4, ...KO });
    },
    3(t) {
      const v = D.v, a = app(t, SC[3].t0 + .1, .6), dil = L(.45, .04, app(t, T.se - .3, 1.3)), fr = app(t, T.fi - .3, .8), be = app(t, T.br - .5, 1.0);
      const P = v ? [0, 2.0, 10.6, 5.4] : [-3.8, -.3, 11.6, 7.0];
      const S = peau(P[0], P[1], P[2], P[3], t, { dil, poil: app(t, T.se - .1, 1.4), al: a });
      pil(_('vaisseaux serrés', 'vessels tightened'), v ? -2.3 : P[0] - P[2] * .28, S.ys + (v ? 1.15 : 1.3), a * app(t, T.se - .1), { size: v ? .32 : .4, ...PF });
      pil(_('chair de poule', 'goose bumps'), v ? 2.4 : P[0] + P[2] * .3, S.haut + (v ? .9 : 1.0), a * app(t, T.rf - .2), { size: v ? .3 : .38, ...PF });
      const mx = v ? -2.7 : 7.2, my = v ? -2.8 : 1.9, d = fr ? [Math.sin(t * 33) * .09 * fr, Math.cos(t * 41) * .07 * fr] : [0, 0];
      D.pic('muscle', mx + d[0], my + d[1], v ? 2.6 : 3.4, a * app(t, T.fi - .8), d[0] * .4);
      pil(_('frissons', 'shivering'), mx, my - (v ? 1.7 : 1.9), a * app(t, T.fi - .2), { size: v ? .34 : .42, ...PJ });
      pil(_('chaleur × 3', 'heat × 3'), mx, my + (v ? 1.5 : 1.9), a * app(t, T.tr - .2), { size: v ? .34 : .42, ...PC });
      const bx = v ? 2.9 : 6.3, by = v ? -3.0 : -1.4;
      H.halo(bx, by + .4, 1.9, '#a9712f', .55 * a * be); H.mod('bebe', bx, by, v ? .85 : .95, a * be);
      pil(_('graisse brune', 'brown fat'), v ? 2.9 : 9.6, v ? -4.9 : -1.2, a * app(t, T.br - .2), { size: v ? .32 : .4, bg: '#e8d3b9', fg: '#6b4318' });
      pil(_('chez l’adulte, il en reste peu', 'little of it left in an adult'), v ? -1.4 : 9.6, v ? -5.5 : -2.4, a * app(t, T.pu - .2), { size: v ? .3 : .36 });
    },
    4(t) {
      const v = D.v, a = app(t, SC[4].t0 + .1, .6), ch = app(t, T.cha - .5, 1.2), eau = 1 - .72 * app(t, T.li - .4, 2.6), sec = app(t, T.vi - .6, 1.4);
      const Tc = 37 + .55 * app(t, T.int - .3, 2.0) + .85 * sec, rx = v ? -2.6 : -8.0, ry = v ? 3.2 : .4, rr = v ? 2.3 : 3.1;
      D.pic('coureur', rx, ry + Math.abs(Math.sin(t * 5)) * .12, rr, a);
      for (let i = 0; i < 4; i++) H.chaleur(rx - 1.0 + i * .7, ry + rr * .42, Math.PI / 2, t * 1.2 + i * .6, a * ch * .95, 1.0);
      pil(_('les muscles chauffent', 'the muscles heat up'), rx, ry - (v ? 2.3 : 2.8), a * app(t, T.cha - .2), { size: v ? .32 : .4, ...PC });
      therm(v ? 2.4 : -3.2, v ? 3.2 : .4, v ? 3.4 : 5.0, Tc, a * app(t, T.int - .8), { a: 35, b: 41 });
      if (su2(t, T) > .02) for (let i = 0; i < 7; i++) { const q = (t * .5 + i / 7) % 1; H.goutte(rx + (sh2(i) - .5) * 2.4, ry + 1.2 - 2.6 * q, .17, a * su2(t, T) * Math.min(1, q * 5, (1 - q) * 3)); }
      const wx = v ? 0 : 3.2, wy = v ? -1.4 : .4, wh = v ? 1.0 : 4.6, wl = v ? 6.4 : .85;
      H.niveau(wx, wy, wl, v ? wh * .22 : wh, eau, a * app(t, T.au - .6), { c: TEAU, zone: [0, 0] });
      pil(_('l’eau du corps', 'the water in your body'), wx, wy - (v ? .85 : wh / 2 + .5), a * app(t, T.au - .5), { size: v ? .32 : .38, ...PF });
      pil(_('jusqu’à 1 litre par heure', 'up to 1 litre an hour'), v ? 0 : 8.9, v ? -3.2 : 2.0, a * app(t, T.li - .2), { size: v ? .34 : .42, ...PF });
      pil(_('moins d’eau, moins de sueur', 'less water, less sweat'), v ? 0 : 8.9, v ? -4.2 : -1.0, a * app(t, T.sue - .2), { size: v ? .32 : .4, ...PJ });
      pil(_('la température monte plus vite', 'the temperature rises faster'), v ? 0 : 8.9, v ? -5.2 : -2.3, a * app(t, T.vi - .2), { size: v ? .3 : .4, ...KO });
    },
    5(t) {
      const v = D.v, a = app(t, SC[5].t0 + .1, .6);
      let Tc = 37; Tc = L(Tc, 41.2, ez(cl((t - T.qu + .6) / 1.4))); Tc = L(Tc, 34.2, ez(cl((t - T.t35 + .5) / 1.3))); Tc = L(Tc, 31.2, ez(cl((t - T.t32 + .4) / 1.2)));
      const sx = v ? -3.6 : -7.0, sy = v ? .6 : .1, sh = v ? 8.2 : 7.0, S = ech(sx, sy, sh, a, v);
      const yT = S(Tc); D.ligne([[sx + (v ? .95 : 1.05), yT], [sx + (v ? 1.55 : 1.75), yT]], INK, .09, a); H.disque(sx + (v ? .6 : .7), yT, v ? .2 : .22, INK, a);
      pil(H.deg(Tc), sx + (v ? 2.5 : 2.9), yT, a, { size: v ? .36 : .44, ...(Tc > 40 ? KO : Tc < 35 ? PF : PV) });
      const cx = v ? 1.9 : 3.0, C = [[_('appelle le 9-1-1', 'call 9-1-1'), T.ne, KO], [_('au frais, à l’ombre', 'somewhere cool, in the shade'), T.fa, PJ], [_('de l’eau froide sur la peau', 'cold water on the skin'), T.fa + .8, PF]];
      C.forEach(([n, k, c], i) => pil(n, v ? cx + .9 : cx + 3.0, v ? 3.4 - i * 1.15 : 2.6 - i * 1.25, a * app(t, k - .2) * (1 - app(t, T.t35 - .5)), { size: v ? .3 : .42, ...c }));
      pil(_('coup de chaleur : urgence', 'heat stroke: an emergency'), v ? cx + .9 : cx + 3.0, v ? 5.0 : 3.9, a * app(t, T.cp - .2) * (1 - app(t, T.t35 - .6)), { size: v ? .32 : .44, ...KO });
      pil(_('hypothermie', 'hypothermia'), v ? cx + .9 : cx + 3.0, v ? 5.0 : 3.9, a * app(t, T.t35 - .3), { size: v ? .34 : .46, ...PF });
      pil(_('sous 32 °C, les frissons s’arrêtent', 'below 32 °C, shivering stops'), v ? cx + .9 : cx + 3.0, v ? -1.6 : -2.2, a * app(t, T.t32 - .2), { size: v ? .3 : .42, ...KO });
    },
    6(t) {
      const v = D.v, a = app(t, SC[6].t0 + .1, .6), mo = app(t, T.mn - .4, 1.4), ba = app(t, T.ra - .3, 1.3);
      const cons = 37 + 2 * mo * (1 - ba), Tc = 37 + 1.9 * app(t, T.fs - .6, 2.6) * (1 - .95 * app(t, T.tp - .2, 2.0));
      const dx = v ? -1.4 : -6.6, dy = v ? 3.4 : .4, dr = v ? 1.9 : 2.7;
      cadran(dx, dy, dr, cons, a, v ? 0 : _('point de consigne', 'set point'));
      therm(v ? -3.0 : -1.4, v ? -2.8 : .4, v ? 3.0 : 5.0, Tc, a * app(t, T.mn - 1.0), { a: 35, b: 41, cible: cons });
      const bx = v ? 2.2 : 4.2, by = v ? -3.0 : -.4, bs = v ? .26 : .36, fr = app(t, T.fs - .3, .8) * (1 - app(t, T.tp - .3, .8)), d = [Math.sin(t * 30) * .08 * fr, Math.cos(t * 37) * .06 * fr];
      H.halo(bx, by + 2.2 * bs, 3.4 * bs, fr > .3 ? '#9fc4f5' : '#ffb199', .55 * a * app(t, T.fs - .8)); H.mod('corps', bx + d[0], by + d[1], bs, a * app(t, T.fs - 1.0));
      if (fr > .05) for (const q of [-1, 1]) for (let i = 0; i < 2; i++) H.chaleur(bx + q * 2.4 * bs, by + (1.6 + i * 1.5) * bs, q > 0 ? 0 : Math.PI, t * 1.4 + i, a * fr * .8, bs * 1.8, '#6ba8e8');
      if (app(t, T.tp - .2) > .05) for (let i = 0; i < 6; i++) { const q = (t * .45 + i / 6) % 1; H.goutte(bx + (sh2(i, 4) - .5) * 2.4 * bs * 2, by + 3.6 * bs - 2.4 * q, .16, a * app(t, T.tp - .2) * Math.min(1, q * 5, (1 - q) * 3)); }
      pil(_('pyrogènes', 'pyrogens'), v ? 3.2 : dx, v ? 4.8 : dy + dr + .8, a * app(t, T.py - .2) * (1 - app(t, T.ra - .5)), { size: v ? .34 : .42, ...PM });
      pil(_('la consigne monte à 39 °C', 'the set point goes up to 39 °C'), v ? 0 : 3.4, v ? .6 : 3.4, a * app(t, T.mn - .2) * (1 - app(t, T.ra - .5)), { size: v ? .32 : .42, ...PM });
      pil(_('tu frissonnes même en étant chaud', 'you shiver even while hot'), v ? 0 : 3.4, v ? -.5 : 2.2, a * app(t, T.cd - .2) * (1 - app(t, T.ra - .5)), { size: v ? .3 : .4, ...PF });
      pil(_('antipyrétique : la consigne redescend', 'antipyretic: the set point comes down'), v ? 0 : 3.4, v ? .6 : 3.4, a * app(t, T.ra - .2), { size: v ? .3 : .4, ...PV });
      pil(_('tu transpires, la fièvre tombe', 'you sweat, the fever drops'), v ? 0 : 3.4, v ? -.5 : 2.2, a * app(t, T.tp - .2), { size: v ? .3 : .4, ...PC });
    },
    bilan(t) {
      const v = D.v, a = app(t, SC.bilan.t0 + .05, .5), W = v ? 10.9 : 7.4, h = v ? 3.5 : 8.0, P = v ? [[0, 3.8], [0, .1], [0, -3.7]] : [[-7.9, 0], [0, 0], [7.9, 0]], M = [T.bi - .5, T.bd, T.bp], al = i => a * L(.3, 1, app(t, M[i] - .5));
      P.forEach(([x, y], i) => H.carte(x, y, W, h, al(i), ['#eef9f6', '#fff4ec', '#f3f6ff'][i]));
      { const [x, y] = P[0], A = al(0), X = i => v ? x - 3.3 + i * 3.3 : x, Y = i => v ? y + .4 : y + 1.9 - i * 1.9;
        H.disque(X(0), Y(0), .19, TVERT, A); H.halo(X(0), Y(0), .7, '#2fbf7a', .5 * A); H.mod('cerveau_coupe', X(1) - .5, Y(1) - .2, v ? .4 : .42, A); D.pic('muscle', X(2), Y(2), v ? 1.5 : 1.7, A);
        [_('récepteur', 'receptor'), _('intégrateur', 'integrator'), _('effecteur', 'effector')].forEach((n, i) => pil(n, X(i), Y(i) - (v ? 1.0 : .95), A * app(t, T.bi - .6 + i * .35), { size: v ? .3 : .4, ...[PV, PM, PJ][i] }));
        pil(_('une seule boucle', 'one single loop'), x, v ? y + 1.45 : y + 3.5, A, { size: v ? .34 : .44, ...PV }); pil(_('au dixième de degré', 'to a tenth of a degree'), x, v ? y - 1.45 : y - 3.5, A * app(t, T.bt - .2), { size: v ? .3 : .4 }); }
      { const [x, y] = P[1], A = al(1), k1 = app(t, T.bd - .3, .9), k2 = app(t, T.bs - .3, .9), Y = i => v ? y + .55 - i * 1.15 : y + 1.4 - i * 2.4;
        tuyau(x - (v ? 2.2 : 1.5), Y(0), v ? .9 : 1.0, .72, A * k1, t); tuyau(x - (v ? 2.2 : 1.5), Y(1), v ? .9 : 1.0, .22, A * k2, t);
        pil(_('chaud : dilater, transpirer', 'hot: widen, sweat'), x + (v ? 1.2 : .9), Y(0), A * k1, { size: v ? .3 : .38, ...PC }); pil(_('froid : serrer, frissonner', 'cold: tighten, shiver'), x + (v ? 1.2 : .9), Y(1), A * k2, { size: v ? .3 : .38, ...PF });
        H.goutte(x - (v ? 2.2 : 1.5) + .1, Y(0) + (v ? .75 : .85), .18, A * k1); pil(_('les mêmes pièces', 'the same parts'), x, v ? y + 1.45 : y + 3.5, A, { size: v ? .34 : .44, ...PJ }); }
      { const [x, y] = P[2], A = al(2), k = app(t, T.bc - .3, 1.2), sx = v ? x - 4.2 : x - 2.2, sy = v ? y - .4 : y - .2, sh = v ? 2.2 : 5.0, S = ech(sx, sy, sh, A, v, 1);
        D.ligne([[sx + (v ? .75 : .95), S(41)], [sx + (v ? 1.2 : 1.5), S(41)]], INK, .08, A * app(t, T.bp - .1)); D.ligne([[sx + (v ? .75 : .95), S(33)], [sx + (v ? 1.2 : 1.5), S(33)]], INK, .08, A * app(t, T.bp - .1));
        pil(_('la boucle est dépassée', 'the loop is beaten'), x + (v ? 1.3 : 1.4), v ? y + .8 : y + 1.6, A * app(t, T.bp - .2), { size: v ? .28 : .38, ...KO });
        cadran(v ? x + 2.8 : x + 1.6, v ? y - .8 : y - 1.7, v ? .8 : 1.25, L(37, 39, k), A * app(t, T.bc - .5));
        pil(_('ou la consigne a bougé', 'or the set point moved'), x + (v ? -1.2 : 0), v ? y - 1.45 : y - 3.6, A * k, { size: v ? .3 : .4, ...PM });
        pil(_('les deux dangers', 'the two dangers'), x, v ? y + 1.45 : y + 3.5, A, { size: v ? .34 : .44, ...KO }); }
    }
  };
  /* sweat during effort */
  function su2(tt, T) { return app(tt, T.au - .4, 1.2); }
  /* the scale of temperatures, with its zones. Returns v -> y */
  function ech(x, y, h, al, v, mini) {
    const a0 = 30, a1 = 43, Y = w => y - h / 2 + h * cl((w - a0) / (a1 - a0)), w_ = mini ? (v ? .5 : .6) : (v ? .8 : .9);
    H.carte(x, y, w_, h, al, '#e7ebf4', .2, 0);
    const bande = (p, q, c) => H.carte(x, (Y(p) + Y(q)) / 2, w_ - .12, Math.max(.05, Y(q) - Y(p)), al, c, .12, 0);
    bande(a0, 35, '#bcd6f7'); bande(35, 38, '#cdeed9'); bande(38, 40, '#ffe3ae'); bande(40, a1, '#ffbcae');
    if (!mini) for (const w of [32, 35, 37, 40]) { D.ligne([[x - w_ / 2, Y(w)], [x + w_ / 2, Y(w)]], '#6b7a99', .035, al * .9); D.big(w + ' °C', x - w_ / 2 - .18, Y(w), v ? .3 : .36, al, { al: 'right', c: '#4b5570', w: 600, note: false }); }
    return Y;
  }
}
