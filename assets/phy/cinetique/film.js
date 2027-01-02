charger({ orignal: '/bio/outils/animaux/orignal1.webp' });

/* the drawings that only this lesson needs */
const CIN = {
  A: .7 * 9.8,       // a car that brakes on a dry road loses 6,86 m/s each second
  /* the front of a car q seconds after the brakes begin to act: d = metres after the line (negative before), v = speed */
  arret(v, q, a = CIN.A) { return q < 0 ? { d: v * q, v } : q < v / a ? { d: v * q - a * q * q / 2, v: v - a * q } : { d: v * v / 2 / a, v: 0 }; },
  /* trees behind the road, planted every p metres; dx = metres travelled by the camera */
  bois(y, z, dx, p = 9, e = .42, al = 1) { const b = D.bords; for (let i = Math.floor((b.l / z + dx) / p) - 1; (i * p - dx) * z < b.r + 2; i++) { const X = (i * p + 4 * hasard(i + 3) - dx) * z; if (hasard(i + 40) > .35) Dc.sapin(X, y, e * (.55 + .35 * hasard(i)), { al }); else Dc.arbre(X, y, e * (.7 + .3 * hasard(i)), { al }); } },
  /* two roads one above the other, each in its window. o.cam = metres travelled by each camera, o.z = units for one metre; f(i, y, w, h) draws in the window i, whose road is at the height y */
  duo(al, o, f) { const v = D.v, W = v ? 11.4 : 23.6, H = o.h || (v ? 5.4 : 3.98), Y = o.y || (v ? [2.9, -2.72] : [2.08, -2.08]); for (const i of [0, 1]) Dc.vue(0, Y[i], W, H, al, (w, h) => { const y = -h / 2 + (v ? 1.85 : 1.46), c = o.cam[i]; Dc.ciel('jour', 1, { y }); Dc.collines(y, 1.0, 1, { dx: c + i * 60 }); CIN.bois(y, o.z, c + i * 31, v ? 13 : 9, v ? .32 : .38); Dc.sol(y, 'route', 1, { dx: c, z: o.z * 2 }); f(i, y, w, h); }); },
  /* a car whose front is at x, with the brake lights and the marks of the tires since the place x0 */
  auto(x, y, zc, i, o = {}) { if (o.x0 !== undefined && x - o.x0 > .05) for (const k of [-3.55, -.85]) D.ligne([[o.x0 + k * zc, y - .03], [x + k * zc, y - .03]], 'rgba(20,18,30,.55)', .09, o.al ?? 1); Dc.auto(x - 2.2 * zc, y, zc, { c: ['#1f55e0', '#e86400'][i], chauffeur: 1, ...o }); },
  /* the line where the brakes begin to act */
  ligne(x, y, al = 1) { D.ligne([[x, y - .62], [x, y + 1.05]], '#d8322a', .07, al, { tirets: 1 }); D.ligne([[x, y + 1.05], [x + .55, y + 1.24], [x, y + 1.43]], '#d8322a', .03, al, { ferme: 1, plein: '#d8322a' }); },
  /* the square of a speed: n x n tiles of side s, the lower left corner at (x, y). K(i, j) = opacity of a tile */
  carreaux(x, y, s, n, K, al = 1, c = '#1f55e0') { for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const k = K(i, j) * al; if (k > .01) { D.plaque(x + (i + .5) * s, y + (j + .5) * s, s - .06, s - .06, clair(c, i || j ? .55 : .25), k, .06); } } },
  orignal(x, y, z, al = 1) { Dc.ombre(x, y, 2.2 * z, al); D.pic('orignal', x, y + 1.0 * z, 2.35 * z, al); },
  /* a player who takes a wrist shot; k from 0 (puck behind) to 1 (puck gone). (x, y) = the ice under the hips. Gives the place of the front of the blade */
  joueur(x, y, z, k, al = 1) { const b = [x + (.45 + .80 * k) * z, y + .05 * z], h = [x + (.10 + .30 * k) * z, y + (1.22 - .04 * k) * z], u = [b[0] - h[0], b[1] - h[1]], m = [h[0] + u[0] * .32, h[1] + u[1] * .32]; Dc.perso(x, y, z, { al, pose: { t: 26 + 8 * k, te: 2, j1: [30 + 10 * k, -10], j2: [-20 - 8 * k, -38] }, qui: 1, coiffure: 'casque', cheveux: '#d8322a', haut: '#d8322a', manches: 1, patins: 1, bas: '#2f3448', mains: [[(h[0] - x) / z, (h[1] - y) / z], [(m[0] - x) / z, (m[1] - y) / z]] }); En.baton([h[0] - u[0] * .16, h[1] - u[1] * .16], b, 1, .30 * z, al, .045 * z); return [b[0] + .30 * z, y]; },
  but(x, y, z, al = 1) { const h = 1.22 * z, p = 1.0 * z; for (let i = 0; i <= 6; i++) D.ligne([[x + p * i / 6, y], [x + p * i / 6 * .8, y + h]], '#c3cad8', .03, al); for (let i = 0; i <= 6; i++) D.ligne([[x, y + h * i / 6], [x + p * (1 - .2 * i / 6), y + h * i / 6]], '#c3cad8', .03, al); D.ligne([[x, y], [x, y + h], [x + p * .8, y + h]], '#d8322a', .13, al); D.ligne([[x, y + .02], [x + p, y + .02]], '#d8322a', .08, al); }
};

function creerFilm({ at, SC, _, LG }) {
  const T = {
    ligne: at(0, 0, 'ligne'), v50: at(0, 0, 'v50'), v100: at(0, 0, 'v100'), d10: at(0, 1, 'd1'), loin: at(0, 2, 'loin'),
    panne: at(1, 0, 'panne'), pousse: at(1, 0, 'pousse'), res: at(1, 1, 'res'), d: at(1, 1, 'd'), w: at(1, 1, 'w'), mouv: at(1, 2, 'mouv'), vit: at(1, 2, 'vit'), ec: at(1, 3, 'ec'),
    res2: at(2, 0, 'res'), depl: at(2, 0, 'depl'), newton: at(2, 1, 'newton'), vites: at(2, 2, 'vites'), deux: at(2, 3, 'deux'), var2: at(2, 4, 'var'),
    m: at(3, 0, 'm'), v3: at(3, 0, 'v'), rond: at(3, 1, 'rond'), j1: at(3, 1, 'j1'), court: at(3, 2, 'court'), j2: at(3, 2, 'j2'), auto: at(3, 3, 'auto'), ms: at(3, 3, 'ms'), j3: at(3, 3, 'j3'),
    carre: at(4, 0, 'carre'), double: at(4, 1, 'double'), quatre: at(4, 1, 'quatre'), e1: at(4, 2, 'e1'), e2: at(4, 2, 'e2'), raide: at(4, 3, 'raide'), para: at(4, 3, 'para'),
    frot: at(5, 0, 'frot'), d1: at(5, 1, 'd1'), d2: at(5, 1, 'd2'), meme: at(5, 2, 'meme'), quatre5: at(5, 2, 'quatre'), masse: at(5, 3, 'masse'),
    reagir: at(6, 0, 'reagir'), sec: at(6, 0, 'sec'), r1: at(6, 1, 'r1'), r2: at(6, 1, 'r2'), arret: at(6, 2, 'arret'), t1: at(6, 2, 't1'), t2: at(6, 2, 't2'), orig: at(6, 3, 'orig'), reste: at(6, 3, 'reste'),
    f: at(7, 0, 'f'), d7: at(7, 0, 'd'), w7: at(7, 1, 'w'), e7: at(7, 1, 'e'), v7: at(7, 2, 'v'), kmh: at(7, 2, 'kmh'), temps: at(7, 3, 'temps'),
    varb: at('bilan', 0, 'var'), ecb: at('bilan', 0, 'ec'), quatreb: at('bilan', 1, 'quatre'), freinb: at('bilan', 1, 'frein')
  };
  const blanc = (s, x, y, size, al = 1, c = '#ffffff') => D.big(s, x, y, size, al, { c, w: 750, note: false });
  const C = Dc.C, P = Dc.P, lab = Dc.lab, scene = Dc.scn, vu = Dc.vu, dbt = (n, i = 0) => SC[n].beats[i].t0, un = (t, a, d = .4) => seg(t, a - d / 2, a + d / 2), V = [50 / 3.6, 100 / 3.6], dial = (x, y, r, v, al = 1) => Dc.cadran(x, y, r, v * 3.6, 140, { n: 7, unit: 'km/h', al });

  return {
    0(t) {
      const v = D.v, z = v ? .152 : .287, zc = v ? .46 : .62, xs = v ? -2.4 : -5.6, q = [t - dbt(0, 1) + 1.1, t - dbt(0, 2) + .1], e = [CIN.arret(V[0], q[0]), { d: Math.min(0, V[1] * q[1]), v: V[1] }];
      CIN.duo(1, { z, cam: e.map(a => Math.min(0, a.d)) }, (i, y, w, h) => {
        const d = Math.max(0, e[i].d), x = xs + d * z, r = v ? 1.12 : .98; CIN.ligne(xs + Math.max(0, -e[i].d) * z, y); CIN.auto(x, y, zc, i, { x0: d > 0 ? xs : undefined, d: e[i].d, frein: q[i] > 0 });
        dial(v ? -4.35 : -9.9, h / 2 - r - .22, r, e[i].v, un(t, i ? T.v100 : T.v50)); if (!i) Dc.cote(xs, y - .42, x, y - .42, '14 m', un(t, T.d10), { size: .6, cote: -1 }); else { const k = un(t, dbt(0, 2) + .9); D.ligne([[xs, y - .42], [xs + (v ? 6.2 : 13.5) * k, y - .42]], INK, .07, k, { tirets: 1, fleche: 1 }); lab('? m', xs + (v ? 3.1 : 6.8), y - .95, un(t, T.loin), P.or, .62); }
      });
    },

    1(t) {
      const v = D.v, al = scene(t, SC[1].t0), z = v ? .90 : 1.28, y = v ? -3.35 : -2.75, x0 = v ? -1.95 : -5.4, ta = T.pousse + .1, tb = T.w - .1, u = cl((t - ta) / (tb - ta)), d = 6 * u * u, roule = 1.7 * Math.max(0, t - tb), S = (v ? 4.6 : 3.4) / z, dx = roule + S * ez(cl((t - tb - .3) / 2.2)), x = x0 + (d + roule - dx) * z, b = D.bords;
      Dc.ciel('jour', al, { y }); Dc.collines(y, 1.4, al, { dx }); for (let i = -2; i < 7; i++) { const X = (i * 11.5 - dx) * z + (v ? 1 : 0); if (X > b.l - 6 && X < b.r + 6) { Dc.maison(X, y, z * .62, { al, c: ['#e9d2b4', '#cfe0ea', '#e6c9c0'][((i % 3) + 3) % 3] }); Dc.arbre(X + 5.2 * z, y, z * .62, { al }); } } Dc.sol(y, 'route', al, { dx, z });
      const lache = 1 - seg(t, tb + .2, tb + 1.4), pas = d / 1.05, G = (dy, qui, p, dec) => Dc.perso(x0 + (d - dx) * z - 2.2 * z - .84 * z - dec * z, y + dy, z, { al: al, pose: lache > .5 ? { ...Dc.poses('pousse'), j1: [-34 + 22 * Math.sin((pas + p) * 6.28), -46 + 10 * Math.sin((pas + p) * 6.28)], j2: [30 - 26 * Math.sin((pas + p) * 6.28), 4 - 18 * Math.sin((pas + p) * 6.28)] } : 'debout', mains: lache > .5 ? [[.86 + dec, .98], [.86 + dec, .90]] : undefined, qui });
      G(.10, 4, .5, .34); Dc.auto(x, y, z, { al, c: '#3b8f6a', d: d + roule, chauffeur: 1 }); G(0, 2, 0, 0);
      const f = un(t, T.res), k = cl(1 - (t - tb - .2) / .5), m = un(t, T.mouv), vv = un(t, T.vit); Dc.vec(x - .4 * z, y + 1.72 * z, v ? 2.3 : 2.9, 0, C.F, { nom: En.Fr, val: '400 N', al: al * f * k, k: f, cote: 1, ou: .6, size: .56 }); Dc.vec(x - .1 * z, y + 1.78 * z, v ? 2.5 : 3.2, 0, C.v, { nom: 'v', val: vv > .5 ? Dc.q(2, 1, 'm/s') : undefined, al: al * m, k: m, cote: 1, ou: .6, size: .58 });
      const g = un(t, T.d - .5), yd = y - (v ? .62 : .55), xa = x0 - 2.2 * z; Dc.vec(xa, yd, Math.max(.01, d * z), 0, C.d, { al: al * g * k, w: .14 }); lab('Δd = ' + Dc.q(d, 1, 'm'), v ? xa + d * z + 1.6 : xa + d * z + 1.8, yd, al * g * k, P.vert, .5);
      /* the work becomes kinetic energy */
      const w = un(t, T.res + .5), n = seg(t, T.ec - .5, T.ec + .1), X = v ? -4.35 : 8.6, Y = v ? .35 : -1.2, hb = v ? 1.9 : 2.7, c = n > .5 ? C.Ec : C.F; Dc.barres(X, Y, .85, hb, [[2400 * d / 6, melange(C.F, C.Ec, n), '']], 2400, al * w); Dc.mot(n > .5 ? En.Ec : En.Wt, X, Y + hb + .42, .58, al * w, { w: 750, c: sombre(c, .1) }); Dc.mot(Dc.q(Math.round(2400 * d / 6 / 10) * 10, 0, 'J'), X, Y - .4, .5, al * w, { w: 700 });
      const F = v ? [.95, 4.35, 8.6, 1.9] : [0, 3.05, 13.6, 1.45], q = al * un(t, T.d - .2), r = un(t, T.w), s = un(t, T.d + .3); if (q > 0) { D.carte(...F, q); if (v) { Dc.eq([En.Wt, ' = ', { t: En.Fr, c: C.F }, ' ', { t: 'Δd', c: C.d }], F[0], F[1] + .42, .6, q); Dc.eq([{ t: '400 N', c: C.F }, ' × ', { t: Dc.q(6, 1, 'm'), c: C.d }, { t: ' = ' + Dc.nb(2400) + ' J', w: 760, al: r }], F[0], F[1] - .42, .56, q * s); } else Dc.eq([En.Wt, ' = ', { t: En.Fr, c: C.F }, ' ', { t: 'Δd', c: C.d }, { t: ' = ', al: s }, { t: '400 N', c: C.F, al: s }, { t: ' × ', al: s }, { t: Dc.q(6, 1, 'm'), c: C.d, al: s }, { t: ' = ' + Dc.nb(2400) + ' J', w: 760, al: r }], F[0], F[1], .7, q); }
    },

    2(t) {
      const v = D.v, al = scene(t, SC[2].t0), s = SC[2].t0, F = v ? [0, 3.95, 11.4, 3.3] : [-6.0, .1, 11.2, 7.0]; D.plaque(0, 0, 30, 14, '#e6ecf6', al, 0);
      Dc.vue(...F, al, (w, h) => {
        const y = -h / 2 + (v ? .95 : 1.75), z = v ? .56 : .66, u = mod((t - s) / 5.2, 1), k = cl(u / .78), x1 = v ? -3.9 : -3.7, l = v ? 6.4 : 6.0, a = .35, d = l * (a * k + (1 - a) * k * k), vi = a + 2 * (1 - a) * k, x = x1 + d, fin = 1 - seg(u, .92, 1), n1 = un(t, T.vites - .3), n2 = un(t, T.vites + .1), p1 = 1 + .35 * bump(t, T.deux + 1.6, T.deux + 2.9), p2 = 1 + .35 * bump(t, T.deux + .5, T.deux + 1.6);
        Dc.ciel('jour', 1, { y }); Dc.collines(y, v ? .7 : 1.3, 1); for (const [i, X] of (v ? [-5.0, -1.6, 2.2, 5.0] : [-5.0, -2.2, .9, 3.4, 5.1]).entries()) Dc.sapin(X, y, (v ? .22 : .42) * (1 + .3 * (i % 2))); Dc.sol(y, 'route', 1, { z: z * 1.4 });
        Dc.auto(x1, y, z, { c: '#8a93a8', al: .45 }); Dc.auto(x1 + l, y, z, { c: '#8a93a8', al: .45 }); Dc.auto(x, y, z, { c: '#e0a51f', d: d / z, chauffeur: 1, al: Math.min(1, seg(u, 0, .06) * 1.4) * fin });
        const yh = y + (v ? 1.05 : 1.45); Dc.vec(x + .5, y + .55 * z, v ? 1.5 : 1.9, 0, C.F, { nom: En.Fr, al: fin * un(t, T.res2), cote: 1, ou: v ? .95 : .9, size: v ? .46 : .54, w: .13 }); Dc.vec(x1 - .5, yh, (v ? 1.0 : 1.15) * p1, 0, C.v, { nom: 'v~1~', al: n1, cote: 1, ou: .5, size: v ? .5 : .58, w: .13 }); Dc.vec(x1 + l - .7, yh, (v ? 1.9 : 2.3) * p2, 0, C.v, { nom: 'v~2~', al: n2, cote: 1, ou: .5, size: v ? .5 : .58, w: .13 });
        { const k = un(t, T.depl), yd = y - (v ? .48 : .62); Dc.vec(x1, yd, l, 0, C.d, { al: k, k, w: .13 }); lab('Δd', x1 + l + (v ? .62 : .72), yd, k, P.vert, v ? .46 : .54); }
      });
      const a = { b: ['aΔd'], c: P.or }, LI = [[[En.Wt, ' = ', { t: En.Fr, c: C.F, al: un(t, T.res2) }, ' ', { t: 'Δd', c: C.d, al: un(t, T.depl) }], un(t, s + .5)], [[En.Wt, ' = m ', a], un(t, T.newton + .5)], [['v~2~² = v~1~² + 2', a], un(t, T.vites - .5)], [[a, ' = ', { f: ['v~2~² − v~1~²', '2'] }], un(t, T.vites + 1.0)], [[En.Wt, ' = ', { t: '½mv~2~²', c: C.v, w: 720 }, ' − ', { t: '½mv~1~²', c: C.v, w: 720 }], un(t, T.deux)], [[{ b: [En.Wt, ' = Δ', { t: En.Ec, c: C.v }], c: P.bleu }], un(t, T.var2 - .3), v ? .74 : .8, .1]];
      if (v) Ph.feuille(0, -1.85, 11.2, 7.6, LI, { al, size: .62, e: .30 }); else Ph.feuille(5.75, .1, 10.8, 7.7, LI, { al, size: .66, e: .30 });
    },

    3(t) {
      const v = D.v, al = scene(t, SC[3].t0), b1 = dbt(3, 1), m = seg(t, b1 - .5, b1 + .3); D.plaque(0, 0, 30, 14, '#e6ecf6', al, 0); const Y = L(v ? 1.0 : .2, v ? 4.45 : 3.1, m), q = un(t, SC[3].t0 + .5), pm = 1 + .22 * bump(t, T.m - .3, T.m + .7), pv = 1 + .22 * bump(t, T.v3 - .3, T.v3 + .9), S = L(v ? 1.25 : 1.45, v ? .86 : .9, m); void pm; void pv;
      D.carte(0, Y, L(v ? 8.6 : 9.6, v ? 6.6 : 6.4, m), L(2.6, 1.5, m), al * q); Dc.eq([{ t: En.Ec, c: C.Ec }, ' = ½ ', { t: 'm', w: 760, c: t > T.m - .2 ? '#a34a00' : INK }, ' ', { t: 'v²', w: 760, c: t > T.v3 - .2 ? C.v : INK }], 0, Y, S, al * q);
      { const k = (1 - m) * al, h = v ? 1.75 : 1.85; if (k > .02) { lab(_('masse, en kg', 'mass, in kg'), v ? -1.9 : -2.6, Y - h - .2, k * un(t, T.m), P.orange, .52); lab(_('vitesse, en m/s', 'speed, in m/s'), v ? 2.6 : 2.9, Y - h - .2 - (v ? .9 : 0), k * un(t, T.v3), P.bleu, .52); } }
      const K = [un(t, T.rond - .5), un(t, T.court - .7), un(t, T.auto - .5)], R = [un(t, T.j1), un(t, T.j2), un(t, T.j3)], pos = v ? [[0, 1.8], [0, -1.28], [0, -4.36]] : [[-7.75, -.95], [0, -.95], [7.75, -.95]], W = v ? 11.2 : 7.45, H = v ? 2.92 : 6.1, val = [['½ × ' + Dc.nb(.17, 3) + ' × 40²', 136], ['½ × 60 × ' + Dc.nb(8, 1) + '²', 1920], ['½ × ' + Dc.nb(1500) + ' × ' + Dc.nb(13.9, 1) + '²', 145e3]];
      pos.forEach(([X, Yv], i) => { if (K[i] < .01) return; Dc.vue(X, Yv, W, H, al * K[i], (w, h) => {
        const y = v ? -h / 2 + .85 : -h / 2 + 2.45, xo = v ? -3.0 : 0; if (i === 0) { En.arena(y, v ? 1.35 : 1.6, 1, { dx: (t - T.rond) * 5, x0: -w / 2, x1: w / 2, haut: h / 2 }); Dc.vent(xo - .75, y + .3, 1.5, .4, t, 1, 1, '#9db7cf'); En.rondelle(xo + .1, y, 1.35); Dc.vec(xo + .85, y + .25, v ? 1.6 : 2.0, 0, C.v, { nom: 'v', val: '40 m/s', cote: 1, ou: v ? .8 : .45, size: .5, w: .13, nu: 1 }); }
        if (i === 1) { const d = (t - T.court) * 5; Dc.ciel('jour', 1, { y }); Dc.collines(y, .7, 1, { dx: d }); for (let j = -3; j < 4; j++) Dc.arbre(mod(j * 3.4 - d * .5, 17) - 8.5, y, .4); Dc.sol(y, 'terre', 1, { dx: d }); const zz = v ? 1.22 : 1.6; Dc.perso(xo, y, zz, { pose: 'court', p: d / 2.4, qui: 3 }); Dc.vec(xo + .5 * zz, y + 1.1 * zz, v ? 1.4 : 1.7, 0, C.v, { nom: 'v', val: Dc.q(8, 1, 'm/s'), cote: 1, ou: v ? .95 : .55, size: .5, w: .13, nu: 1 }); }
        if (i === 2) { const d = (t - T.auto) * 13.9; Dc.ciel('jour', 1, { y }); Dc.collines(y, .9, 1, { dx: d }); CIN.bois(y, .42, d * .7, 7, .42); Dc.sol(y, 'route', 1, { dx: d, z: .7 }); const zz = v ? .85 : .95; Dc.auto(xo, y, zz, { c: '#1f55e0', d, chauffeur: 1 }); Dc.vec(xo + 1.1 * zz, y + 1.05 * zz, v ? 1.3 : 1.35, 0, C.v, { cote: 1, ou: .5, w: .13 }); Dc.mot(Dc.q(13.9, 1, 'm/s'), xo + (v ? 2.3 : 1.7), y + 1.55 * zz, .5, un(t, T.ms), { c: sombre(C.v, .1), w: 700 }); }
        if (v) { D.plaque(3.15, 0, 4.9, h, '#ffffff', 1, 0); Dc.eq([val[i][0]], 3.1, .5, .46, 1); Dc.eq([{ t: '= ' + Dc.nb(val[i][1]) + ' J', w: 780 }], 3.1, -.45, .62, R[i]); }
        else { D.plaque(0, -h / 2 + .78, w, 1.6, '#ffffff', 1, 0); Dc.eq([val[i][0]], 0, -h / 2 + 1.16, .48, 1); Dc.eq([{ t: '= ' + Dc.nb(val[i][1]) + ' J', w: 780 }], 0, -h / 2 + .48, .62, R[i]); }
      }); });
    },

    4(t) {
      const v = D.v, al = scene(t, SC[4].t0), m = seg(t, T.e1 - 1.4, T.e1 - .4), s = v ? L(1.95, 1.42, m) : L(2.3, 1.75, m), k2 = ez(cl((t - T.double + .3) / 1.0)), q = un(t, T.carre), four = un(t, T.quatre), n = 1 + k2; D.plaque(0, 0, 30, 14, '#f1f5fb', al, 0);
      /* the car on its road, at the bottom, until the graph comes */
      const x = v ? L(-1.95, -.35, m) : L(-.6, -8.9, m), y = v ? L(-2.05, 1.75, m) : L(-1.25, -2.2, m), yr = v ? -4.55 : -3.35, a0 = al * (1 - m), cam = V[0] * (t - SC[4].t0) + V[0] * Math.max(0, t - T.double) * k2; if (a0 > 0) D.groupe(a0, () => { D.plaque(0, yr + .75, 30, 1.5, '#dcebfa', 1, 0); Dc.collines(yr, .55, 1, { dx: cam }); CIN.bois(yr, v ? .26 : .34, cam, 11, .30); Dc.sol(yr, 'route', 1, { dx: cam, z: .5 }); CIN.auto(v ? .9 : -5.3, yr, v ? .46 : .62, 0, { d: cam }); });
      /* the dial of the car, then the square of its speed */
      dial(v ? L(0, -3.85, m) : L(-6.7, -7.15, m), v ? L(3.9, 3.35, m) : L(.9, 2.75, m), v ? L(1.25, 1.3, m) : L(1.85, 1.15, m), V[0] * n, al);
      CIN.carreaux(x, y, s, 2, (i, j) => (i || j) ? k2 * seg(t, T.double - .1 + .16 * (i + 2 * j), T.double + .5 + .16 * (i + 2 * j)) : q, al); D.ligne([[x, y], [x + s * n, y], [x + s * n, y + s * n], [x, y + s * n]], C.v, .09, al * q, { ferme: 1 });
      const e = s * n; Dc.mot(k2 > .5 ? '2v' : 'v', x + e / 2, y - .42, .62, al * q, { c: C.v, w: 750 }); Dc.mot(k2 > .5 ? '2v' : 'v', x - .5, y + e / 2, .62, al * q, { c: C.v, w: 750 }); blanc(_('aire = v²', 'area = v²'), x + s / 2, y + s / 2, v ? .38 : .46, al * un(t, T.carre + .9) * (1 - four)); if (four > 0) for (let i = 0; i < 4; i++) blanc(String(i + 1), x + (i % 2 + .5) * s, y + (Math.floor(i / 2) + .5) * s, .5 * s, al * seg(t, T.quatre - .3 + i * .15, T.quatre + i * .15));
      if (four > 0) lab('× 4', v ? L(3.4, 3.7, m) : L(5.7, -3.9, m), v ? L(-.1, 3.25, m) : L(1.05, 2.4, m), al * four, P.or, v ? .8 : L(.8, .7, m));
      if (m > 0) {
        const G = Dc.graphe({ x: v ? .35 : 4.4, y: v ? -2.55 : -.25, w: v ? 8.6 : 11.0, h: v ? 5.2 : 6.0, xmin: 0, xmax: 160, ymin: 0, ymax: 1400, xs: [0, 50, 100, 150], ys: [0, 200, 400, 600, 800, 1000, 1200], xt: 'v (km/h)', yt: En.Ec + ' (kJ)' }), E = x => 750 * (x / 3.6) ** 2 / 1e3, p = seg(t, T.raide - .6, T.para + .4), a = al * m; D.carte(v ? 0 : 4.6, v ? -2.35 : 0, v ? 11.2 : 14.2, v ? 6.7 : 8.1, a); G.axes(a);
        const e1 = un(t, T.e1), e2 = un(t, T.e2); if (p > 0) G.trace(E, C.Ec, Math.max(.5, 158 * p), a, { w: .13 }); G.viser(50, E(50), a * e1); G.point(50, E(50), C.Ec, a * e1, .19); { const [X, Y_] = G.P(50, E(50)); lab('145 kJ', X - (v ? .3 : .5), Y_ + .62, a * e1, P.bleu, .5); } G.viser(100, E(100), a * e2); G.point(100, E(100), C.Ec, a * e2, .19); { const [X, Y_] = G.P(100, E(100)); lab('579 kJ', X - (v ? 1.35 : 1.45), Y_ + .42, a * e2, P.bleu, .5); }
        const [X3, Y3] = G.P(150, E(150)), e3 = un(t, T.para + .6); G.point(150, E(150), C.Ec, a * e3, .16); lab('× 9', X3 - .95, Y3 + .1, a * e3, P.or, .5); }
    },

    5(t) {
      const v = D.v, s = SC[5].t0, b1 = dbt(5, 1) - .9, a0 = scene(t, s, b1), a1 = scene(t, b1);
      if (a0 > 0) D.groupe(a0, () => { const z = v ? 1.0 : 1.32, y = v ? -2.6 : -2.5, q = (t - T.frot + 1.0) * .82, e = CIN.arret(V[0], q), dx = e.d + 40, x = v ? -.7 : -2.6, k = e.v / V[0], f = q > 0 && e.v > 0 ? 1 : 0, ap = Math.min(1, seg(q, 0, .15)) * (e.v > 0 ? 1 : 1 - seg(q, V[0] / CIN.A, V[0] / CIN.A + .5)); void f; Dc.ciel('jour', 1, { y }); Dc.collines(y, 1.6, 1, { dx }); CIN.bois(y, z * .55, dx, 7, z * .62); Dc.sol(y, 'route', 1, { dx, z }); if (q > 0) for (const j of [-1.35, 1.35]) D.ligne([[Math.max(D.bords.l, x + j * z - Math.min(e.d, 14.1) * z), y - .05], [x + j * z, y - .05]], 'rgba(20,18,30,.55)', .2, 1); Dc.auto(x, y, z, { c: '#1f55e0', d: dx, frein: q > 0, chauffeur: 1 });
        Dc.vec(x - 1.0 * z, y - .32, -(v ? 1.9 : 2.7), 0, C.Ff, { nom: 'F~f~', al: ap, cote: -1, ou: .8, size: .6 }); if (e.v > .3) Dc.vec(x + 1.2 * z, y + 1.05 * z, (v ? 2.1 : 2.9) * k + .2, 0, C.v, { nom: 'v', cote: 1, ou: .75, size: .6 });
        const X = v ? 3.9 : 7.4, Y = v ? .6 : -1.35, hb = v ? 3.6 : 3.7; Dc.barres(X, Y, 1.1, hb, [[145 * k * k, C.Ec, '']], 145, 1); Dc.mot(En.Ec, X, Y + hb + .42, .62, 1, { c: C.Ec, w: 750 }); Dc.mot(Dc.q(145 * k * k, 0, 'kJ'), X, Y - .42, .56, 1, { w: 700 }); dial(v ? -2.6 : -7.4, v ? 3.4 : 2.0, v ? 1.6 : 1.7, e.v); });
      if (a1 > 0) {
        const z = v ? .152 : .287, zc = v ? .46 : .62, xs = v ? -3.6 : -7.4, q = [t - T.d1 + 1.8, t - T.d2 + 3.3], e = [0, 1].map(i => CIN.arret(V[i], q[i])), c1 = seg(t, dbt(5, 2) - .1, dbt(5, 2) + .4);
        CIN.duo(a1, { z, cam: e.map(a => Math.min(0, a.d)) }, (i, y, w, h) => {
          const d = Math.max(0, e[i].d), x = xs + d * z, r = v ? 1.08 : .95, R = 14.06 * z, xd = v ? -4.4 : -10.2; CIN.ligne(xs + Math.max(0, -e[i].d) * z, y); const n = un(t, i ? T.d2 : T.d1), qk = un(t, T.quatre5); if (i && d > 1) for (let j = 0; j < 4; j++) { const a = xs + j * R, b = Math.min(x, a + R); if (b > a) D.plaque((a + b) / 2, y - .24, b - a - .04, .28, j % 2 ? '#ffd76a' : '#ffb81c', 1, .03); } else if (!i && d > 0) D.plaque((xs + x) / 2, y - .24, x - xs - .04, .28, '#ffb81c', 1, .03);
          CIN.auto(x, y, zc, i, { x0: d > 0 ? xs : undefined, d: e[i].d, frein: q[i] > 0 }); if (!i) blanc('14 m', xs + R / 2, y - .84, .58, n); else { blanc('56 m', xs + 2 * R, y - .84, .58, n * (1 - qk)); for (let j = 0; j < 4; j++) blanc('14 m', xs + (j + .5) * R, y - .84, v ? .46 : .54, qk); if (qk > 0) lab('56 m', xs + 4 * R + (v ? -.95 : 1.15), y + (v ? 1.35 : .55), qk, P.or, .58); }
          dial(xd, h / 2 - r - .2, r, e[i].v, 1); blanc(i ? '100 km/h' : '50 km/h', v ? -4.62 : -9.4, y - (v ? 1.05 : .92), v ? .44 : .54, 1, i ? '#ffc79a' : '#b9d0ff');
          if (!i && c1 > 0) { const X = v ? 1.95 : 4.9, Y = v ? .78 : .42, wc = v ? 7.2 : 13.0, hc = v ? 3.6 : 2.85, g = un(t, T.masse - 1.4), a = c1 * (1 - g), k4 = un(t, T.quatre5), me = un(t, T.meme); D.carte(X, Y, wc, hc, c1);
            Dc.eq([{ t: 'F~f~', c: C.Ff }, ' ', { t: 'd', c: C.d }, ' = ½mv²'], X, Y + (v ? .55 : .42), v ? .78 : .84, a); if (a > 0) { const yb = Y - (v ? .68 : .74), sz = v ? .42 : .5; lab(_('même force', 'same force'), X - (v ? 2.05 : 3.9), yb, a * me, '#f1ddcf', sz); lab('d × 4', X + (v ? .5 : .2), yb, a * k4, P.vert, sz); lab(En.Ec + ' × 4', X + (v ? 2.4 : 3.7), yb, a * k4, P.bleu, sz); }
            const cr = un(t, T.masse + .2, .8), r2 = un(t, T.masse + 1.5); Dc.eq([{ t: 'μ', c: C.Ff }, { x: 'm', k: cr, c: '#d8322a' }, { t: 'g', c: C.Ff }, ' ', { t: 'd', c: C.d }, ' = ½', { x: 'm', k: cr, c: '#d8322a' }, 'v²'], v ? X : X - 2.6, Y + (v ? .88 : 0), v ? .68 : .78, c1 * g); Dc.eq([{ t: 'd', c: C.d }, ' = ', { f: ['v²', '2μg'] }], v ? X : X + 3.7, Y - (v ? .62 : 0), v ? .66 : .78, c1 * g * r2); }
        });
      }
    },

    6(t) {
      const v = D.v, al = scene(t, SC[6].t0), z = v ? .092 : .184, zc = v ? .42 : .55, xs = v ? -3.72 : -7.6, b1 = dbt(6, 1), b2 = dbt(6, 2), b3 = dbt(6, 3), re = V.map(a => a * 1.5), rep = t > b3 - .3; void b2;
      /* the front of each car: reaction (slowed down), braking (slowed down), then again with the moose, at real speed */
      const u1 = cl((t - T.r1 + 1.0) / (T.r2 - T.r1 + 1.3)), u2 = cl((t - T.arret + .3) / (T.t2 - T.arret + .3)), run = (i, q) => { const a = CIN.arret(V[i], q - 1.5); return { d: re[i] + a.d, v: a.v }; }, u3 = Math.max(0, t - T.orig - .3), stop = 1.5 + (V[1] - Math.sqrt(V[1] * V[1] - 2 * CIN.A * (60 - re[1]))) / CIN.A, E = [0, 1].map(i => rep ? run(i, i ? Math.min(u3, stop) : u3) : t < b1 - .2 ? { d: 0, v: V[i], c: V[i] * (t - b1 + .2) } : u2 > 0 ? (() => { const a = CIN.arret(V[i], u2 * V[1] / CIN.A); return { d: re[i] + a.d, v: a.v }; })() : { d: Math.min(re[i], re[1] * u1), v: V[i] }), cam = E.map(e => e.c || 0);
      CIN.duo(al, { z, cam }, (i, y, w, h) => {
        const e = E[i], x = xs + e.d * z, r = v ? 1.05 : .95, xr = xs + Math.min(e.d, re[i]) * z, freine = e.d > re[i] + .01; if (e.d > .1) { D.plaque((xs + xr) / 2, y - .24, xr - xs, .30, '#ffcf4d', 1, .03); if (freine) D.plaque((xr + x) / 2, y - .24, x - xr, .30, '#ef5b45', 1, .03); }
        if (rep) { const a = seg(t, T.orig - .4, T.orig); CIN.orignal(xs + 60 * z + 1.45 * zc, y - .02, zc * 1.45, a); D.ligne([[xs + 60 * z, y - .5], [xs + 60 * z, y + 1.5]], INK, .05, a, { tirets: 1 }); blanc('60 m', xs + 60 * z, y - .86, .52, a); }
        CIN.auto(x, y, zc, i, { x0: freine ? xs + re[i] * z : undefined, d: e.d + (e.c || 0), frein: freine }); dial(v ? -4.42 : -10.25, h / 2 - r - .2, r, e.v, 1);
        const n1 = un(t, i ? T.r2 : T.r1) * (rep ? 0 : 1), n2 = un(t, i ? T.t2 : T.t1) * (rep ? 0 : 1); blanc(i ? '42 m' : '21 m', xs + re[i] * z / 2, y - .86, .54, n1, '#ffe08a'); if (n2 > 0) { const xf = xs + (re[i] + V[i] ** 2 / 2 / CIN.A) * z; blanc(i ? '56 m' : '14 m', (xs + re[i] * z + xf) / 2, y - .86, .54, n2, '#ffb5a8'); lab(i ? '98 m' : '35 m', i ? xf - .95 : xf + 1.05, y + (i ? 1.3 : v ? 1.0 : .7), n2, P.or, .62); }
        if (rep && i && u3 >= stop) { Dc.choc(x, y + .5 * zc, (u3 - stop) / .6, 1.1); lab('82 km/h', x - (v ? 1.7 : 2.1), y + (v ? 1.45 : 1.5), un(t, Math.max(T.reste, T.orig + .3 + stop)), P.rouge, .62); } if (rep && !i && E[0].v === 0) lab(_('à temps', 'in time'), x - (v ? .3 : .8), y + (v ? 1.25 : 1.35), 1, P.vert, .54);
      });
      /* see, decide, brake: 1.5 s on a line of time */
      const c = al * vu(t, T.reagir - .6, b1 - .1); if (c > 0) { const w = v ? 10.2 : 13.0, X = v ? 0 : 2.4, Y = v ? .82 : 0, s = cl((t - T.reagir) / Math.max(1.4, T.sec - T.reagir + .5)), l = w - (v ? 2.6 : 2.9), g = X - w / 2 + .45; D.carte(X, Y, w, v ? 1.9 : 1.95, c); [[0, .34, _('voir', 'see'), P.bleu], [.34, .70, _('décider', 'decide'), P.or], [.70, 1, _('freiner', 'brake'), P.rouge]].forEach(([a, b, n, col]) => { const k = cl((s - a) / (b - a)); D.plaque(g + l * (a + b) / 2, Y, l * (b - a) - .08, .82, '#eef1f6', c, .08); if (k > 0) D.plaque(g + l * (a + (b - a) * k / 2) , Y, Math.max(.02, l * (b - a) * k - .08), .82, col, c, .08); D.big(n, g + l * (a + b) / 2, Y, v ? .44 : .52, c * (.45 + .55 * Math.min(1, k * 3)), { w: 700, note: false }); }); Dc.ecran(Dc.nb(1.5 * s, 2) + ' s', X + w / 2 - (v ? 1.15 : 1.28), Y, c, v ? .5 : .56); }
    },

    7(t) {
      const v = D.v, al = scene(t, SC[7].t0), z = v ? 2.0 : 2.15, y = v ? -3.9 : -3.05, x = v ? -3.9 : -8.3, t0 = T.f - .2, t1 = T.d7 + .7, k = ez(cl((t - t0) / (t1 - t0))) , m = seg(t, dbt(7, 1) - .4, dbt(7, 1) + .3); En.arena(y, z, al);
      const f = CIN.joueur(x, y, z, k, al), a0 = x + .75 * z, vol = Math.max(0, t - t1), px = f[0] + .09 * z + vol * 14; if (v) { if (px < 7) En.rondelle(px, y, .17 * z, al); } else { CIN.but(7.9, y, 1.7, al); if (px < 8.6) En.rondelle(px, y + vol * .5, .17 * z, al); else En.rondelle(9.0, y, .17 * z, al); }
      const ff = un(t, T.f), dd = un(t, T.d7), fa = al * ff * (1 - m * .0); Dc.vec(f[0] + (k < 1 ? .25 * z : -.2 * z), y + .10 * z, v ? 1.9 : 2.3, 0, C.Fa, { nom: 'F', val: '110 N', al: fa * (1 - seg(t, t1, t1 + .3)), k: ff, cote: 1, ou: .7, size: .56 }); Dc.vec(a0, y - .5, .80 * z, 0, C.d, { al: al * dd, k: dd }); lab('Δd = ' + Dc.q(.8, 2, 'm'), a0 + .8 * z + 1.7, y - .5, al * dd, P.vert, .5);
      const LI = [[['W = FΔd = ', { t: '110 N', c: C.Fa }, ' × ', { t: Dc.q(.8, 2, 'm'), c: C.d }], un(t, T.w7 - .9)], [['W = ', { t: Dc.q(88, 1, 'J'), w: 760 }], un(t, T.w7)], [['½mv² = ', { t: Dc.q(88, 1, 'J'), w: 760 }], un(t, T.e7)], [[{ t: 'v', c: C.v }, ' = ', { r: { f: ['2 × ' + Dc.nb(88, 1), Dc.nb(.17, 3)] } }], un(t, T.v7 - .3), undefined, .06], [[{ b: [{ t: 'v = ' + Dc.q(32.2, 1, 'm/s'), c: C.v, w: 760 }], c: P.bleu }], un(t, T.v7 + .6)]];
      if (v) Ph.feuille(1.0, 2.55, 8.9, 5.7, LI, { al: al * m, size: .56, e: .18 }); else Ph.feuille(2.6, 1.55, 8.4, 5.1, LI, { al: al * m, size: .56, e: .16 }); lab('116 km/h', v ? 3.4 : 8.9, v ? -1.15 : .1, al * un(t, T.kmh), P.or, .72);
      const n = un(t, T.temps); if (n > 0) { const X = v ? -4.62 : 9.0, Y = v ? 2.3 : 2.75, r = v ? .72 : .95; Dc.chrono(X, Y, r, 0, al * n * .8); D.ligne([[X - r * 1.15, Y - r * 1.15], [X + r * 1.15, Y + r * 1.15]], '#d8322a', .16, al * seg(t, T.temps + .2, T.temps + .6)); }
    },

    bilan(t) {
      const v = D.v, al = scene(t, SC.bilan.t0), a = un(t, T.varb - .8), b1 = dbt('bilan', 1), n = un(t, T.ecb), q = un(t, T.quatreb), f = un(t, T.freinb - .3); D.plaque(0, 0, 30, 14, '#eaf0f9', al, 0); const Y = v ? 4.3 : 3.0; D.carte(0, Y, v ? 10.8 : 13.4, v ? 1.7 : 1.6, al * a); Dc.eq([En.Wt, ' = Δ', { t: En.Ec, c: C.Ec }, { t: '     ' }, { t: En.Ec + ' = ½mv²', c: C.Ec, w: 740, al: un(t, T.ecb) }], 0, Y, v ? .66 : .84, al * a);
      const s = v ? 1.05 : 1.3, x0 = v ? -4.4 : -9.6, y0 = v ? .55 : -2.35; CIN.carreaux(x0, y0, s, 1, () => 1, al * n); Dc.mot('v', x0 + s / 2, y0 - .4, .54, al * n, { c: C.v, w: 750 }); CIN.carreaux(x0 + s * 1.8, y0, s, 2, (i, j) => (i || j) ? seg(t, T.quatreb - .5 + .15 * (i + 2 * j), T.quatreb - .1 + .15 * (i + 2 * j)) : 1, al * n); Dc.mot(q > .3 ? '2v' : 'v', x0 + s * (q > .3 ? 2.8 : 2.3), y0 - .4, .54, al * n, { c: C.v, w: 750 }); lab(_('énergie × 4', 'energy × 4'), v ? 2.9 : x0 + s * 2.8, v ? y0 + s : y0 + 2 * s + .55, al * q, P.bleu, .52);
      const z = v ? .142 : .185, tb = b1 + .4, W = v ? 11.2 : 14.4; Dc.vue(v ? 0 : 4.0, v ? -3.05 : -1.25, W, v ? 5.0 : 5.6, al, (w, h) => { D.plaque(0, 0, w, h, '#d6e7f8', 1, 0); for (const i of [0, 1]) { const y = [h / 2 - (v ? 1.55 : 1.75), -h / 2 + (v ? .92 : .98)][i], g = CIN.arret(V[i], t - tb), X0 = -w / 2 + (v ? 2.4 : 3.1), x = X0 + Math.max(0, g.d) * z, cam = Math.min(0, g.d); CIN.bois(y, z, cam + 30 * i, v ? 15 : 13, v ? .20 : .25); D.plaque(0, y - .36, w, .72, '#4b5164', 1, 0); for (let j = -1; j < 14; j++) { const X = -w / 2 + mod(j * 1.5 - cam * z, w + 1.5) - .75; D.ligne([[X, y - .36], [X + .6, y - .36]], '#ffe9a0', .05, 1); } if (g.d > 0) D.plaque((X0 + x) / 2, y - .2, Math.max(.01, x - X0), .24, '#ffb81c', 1, .02); CIN.auto(x, y, v ? .42 : .5, i, { frein: g.d > 0, d: g.d }); if (g.d < 0) Dc.vec(x + .15, y + .42, (v ? .8 : 1.0) * (i + 1), 0, C.v, { nom: i ? '2v' : 'v', nu: 1, cote: 1, ou: .5, size: .46, w: .11 }); Dc.mot(['14 m', '56 m'][i], x + (i ? (v ? -2.9 : -3.5) : .95), y + .5, .58, f, { w: 740 }); } });
    }
  };
}
