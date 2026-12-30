Ph.astres('soleil', 'terre', 'mars', 'jupiter');

/* Halley: 0.587 AU and 54.5 km/s at the closest point, 35.1 AU and 0.91 km/s at the farthest, half the length 17.86 AU, 75.5 years; its orbit is drawn to scale, and so is the orbit of Neptune (30.1 AU). Mars 1.524 AU, 1.881 years; Jupiter 5.20 AU, 11.86 years. Io 422 000 km, 1.77 days: 1.90e27 kg, 318 Earths. Gamma Cephei: 1.6 Suns, 2.48 years, 2.14 AU */
const KP = {
  OR: '#ffdcbc', VI: '#e6dcfa', VE: '#c9efd5', BL: '#ffffff', JA: '#f7e3a1', BU: '#dbe4ff', RO: '#ffdcd9', A: 17.86, E: .9671, S1: '#f0a94a', S2: '#4f8fe0',
  sol(x, y, r, t = 0, al = 1) { Ph.astre('soleil', x, y, r, { rot: t * .06, al, halo: 1.9 }); },
  /* speed in km/s at r AU from the Sun on an orbit whose half length is a */
  vit: (r, a) => 29.785 * Math.sqrt(2 / r - 1 / a),
  espace(w, h) { D.plaque(0, 0, w + .1, h + .1, '#10142e', 1, 0); for (let i = 0; i < 46; i++) D.ball_([(hasard(i + 3) - .5) * w, (hasard(i + 90) - .5) * h], .02 + .035 * hasard(i + 40) ** 2, hasard(i) > .8 ? '#ffe2b0' : '#ffffff', .35 + .5 * hasard(i + 7)); },
  mois(O, n, al, M0 = 0) { for (let i = 0; i < n; i++) O.aire(M0 + i / 12, M0 + (i + 1) / 12, i % 2 ? KP.S1 : KP.S2, al); }
};

function creerFilm({ at, SC, _, LG }) {
  const T = {
    demi: at(0, 0, 'demi'), neptune: at(0, 0, 'neptune'), lente: at(0, 1, 'lente'), an61: at(0, 1, 'an61'), rapide: at(0, 1, 'rapide'), trois: at(0, 2, 'trois'),
    clous: at(1, 0, 'clous'), boucle: at(1, 0, 'boucle'), tour: at(1, 0, 'tour'), foyer: at(1, 1, 'foyer'), ellipse: at(1, 2, 'ellipse'), soleil: at(1, 2, 'soleil'), vide: at(1, 2, 'vide'), terre: at(1, 3, 'terre'), halley: at(1, 3, 'halley'),
    ligne: at(2, 0, 'ligne'), aire: at(2, 0, 'aire'), durees: at(2, 1, 'durees'), egales: at(2, 1, 'egales'), longue: at(2, 2, 'longue'), courte: at(2, 2, 'courte'), vite: at(2, 2, 'vite'), soixante: at(2, 3, 'soixante'), soixante2: at(2, 3, 'soixante2'),
    comment: at(3, 0, 'comment'), pourquoi: at(3, 0, 'pourquoi'), grav: at(3, 0, 'grav'), approche: at(3, 1, 'approche'), avant: at(3, 1, 'avant'), eloigne: at(3, 2, 'eloigne'), arriere: at(3, 2, 'arriere'), bouts: at(3, 3, 'bouts'), droit: at(3, 3, 'droit'),
    loin: at(4, 0, 'loin'), lent: at(4, 0, 'lent'), jupiter: at(4, 1, 'jupiter'), douze: at(4, 1, 'douze'), ua: at(4, 2, 'ua'), cube: at(4, 2, 'cube'), loi3: at(4, 3, 'loi3'), moitie: at(4, 3, 'moitie'),
    ronde: at(5, 0, 'ronde'), g5: at(5, 0, 'g5'), f5: at(5, 0, 'f5'), periode: at(5, 1, 'periode'), annule: at(5, 1, 'annule'), reste: at(5, 2, 'reste'), centre: at(5, 2, 'centre'),
    envers: at(6, 0, 'envers'), lune: at(6, 0, 'lune'), masse: at(6, 0, 'masse'), io: at(6, 1, 'io'), r6: at(6, 1, 'r6'), t6: at(6, 1, 't6'), metres: at(6, 2, 'metres'), jup6: at(6, 2, 'jup6'), fois: at(6, 2, 'fois'),
    tire: at(7, 0, 'tire'), petit: at(7, 0, 'petit'), cb: at(7, 1, 'cb'), gamma: at(7, 1, 'gamma'), deux: at(7, 1, 'deux'), distance: at(7, 2, 'distance'), ua7: at(7, 2, 'ua7'), confirmee: at(7, 3, 'confirmee'), milliers: at(7, 3, 'milliers'),
    ellipse8: at('bilan', 0, 'ellipse8'), pres8: at('bilan', 0, 'pres8'), eq8: at('bilan', 1, 'eq8'), montre8: at('bilan', 1, 'montre8')
  };
  const C = Dc.C, lab = Dc.lab, dbt = (n, i = 0) => SC[n].beats[i].t0, un = (t, a, d = .4) => seg(t, a - d / 2, a + d / 2), PI = Math.PI, K = (q, c, o = {}) => ({ t: q, c, w: 800, ...o }), big = (s, x, y, z, al, c = C.d, w = 800, o = {}) => D.big(s, x, y, z, al, { c, w, note: false, ...o });
  const N = s => LG === 'en' ? s.replace(',', '.') : s, UA = _('UA', 'AU'), ANS = _('ans', 'years'), CL = '#c7d2ee';
  /* a comet on its orbit: its tails grow near the Sun */
  const com = (O, M, z, k = 1, al = 1) => Dy.comete(...O.P(M), z, { S: O.F, q: Math.min(1, .16 * k / O.r(M)), al });
  /* the orbit of Halley, k = units for one astronomical unit */
  const halley = (F, k, q) => Dy.orbite(F, KP.A * k, KP.E, q);
  /* the force on a comet at the time M, cut in two along the path: f = length of the arrow, part = the part along the path */
  const force = (O, M, f, al, o = {}) => {
    const p = O.P(M), w = O.v(M), n = Math.hypot(...w), u = [w[0] / n, w[1] / n], d = [O.F[0] - p[0], O.F[1] - p[1]], l = Math.hypot(...d), F = [d[0] / l * f, d[1] / l * f], k = F[0] * u[0] + F[1] * u[1], A = [u[0] * k, u[1] * k], pa = o.part ?? 0;
    if (pa > 0) { D.ligne([[p[0] + A[0], p[1] + A[1]], [p[0] + F[0], p[1] + F[1]]], '#ffffff', .05, al * pa * .8, { tirets: 1 }); }
    Dc.vec(p[0], p[1], w[0] * (o.kv ?? 1), w[1] * (o.kv ?? 1), '#5a8bff', { al: al * (o.v ?? 1), k: o.v ?? 1, w: .17 }); Dc.vec(p[0], p[1], ...F, C.Fg, { al: al * (o.g ?? 1), k: o.g ?? 1, w: .2 }); if (pa > 0) Dc.vec(p[0], p[1], ...A, C.F, { al: al * pa, k: pa, w: .24 });
    return { p, u, A, F };
  };

  return {
    0(t) {
      const v = D.v, k = v ? .288 : .60, F = v ? [.2, -5.0] : [-10.3, .1], O = halley(F, k, v ? -PI / 2 : PI), b2 = dbt(0, 2), g = seg(t, b2 + .1, b2 + .7), g0 = Math.max(T.lente + 1.9, T.an61 - 1.2), g1 = Math.max(g0 + 2.2, T.rapide - .1);
      const M = t < g0 ? L(.452, .5, ez(seg(t, 0, T.demi + .3))) + .006 * seg(t, T.demi + .3, g0) : L(.506, 1, ez(seg(t, g0, g1)) * .55 + .45 * seg(t, g0, g1)) + .0035 * seg(t, g1, g1 + 5), r = O.r(M) * KP.A, V = KP.vit(r, KP.A), an = t < g0 + .3 ? 2023 : Math.min(2061, Math.floor(2023.94 + (M - .5) * 75.26 + (M >= .999 ? .1 : 0)));
      Dc.ciel('espace'); D.groupe(1 - .82 * g, () => {
        const R = 30.07 * k, q0 = v ? [.28, .72] : [-.085, .085], X = i => Dy.pt(...F, R, L(q0[0], q0[1], i) * PI); D.ligne(Array.from({ length: 41 }, (_, i) => X(i / 40)), '#5b7bd0', .05, .9); const n = X(v ? .3 : .8); D.ball('#4a78e0', ...n, v ? .2 : .24, 1); lab('Neptune', n[0] + (v ? -.1 : -1.55), n[1] + (v ? .55 : .1), un(t, T.neptune), KP.BU, v ? .44 : .52);
        D.ring(...F, k, .8, '#7fb0ff', .04); O.trace(.75, { w: .05, tirets: 1 }); KP.sol(...F, v ? .13 : .2, t);
        const p = O.P(M); com(O, M, v ? .26 : .3, 1); { const a = un(t, T.demi) * (1 - un(t, T.lente - .2)), c = O.P(.5), P = Array.from({ length: 21 }, (_, i) => { const w = O.pl(PI + L(-.34, .34, i / 20)); return [w[0] + (v ? 0 : .75), w[1] + (v ? .42 : 0)]; }); D.ligne(P, '#ffe08a', .1, a, { fleche: 1 }); }
        const s0 = un(t, .7) * (1 - un(t, T.lente - .5)); lab(_('comète de Halley', 'Halley’s comet'), ...(v ? [p[0] + 2.7, p[1] - .1] : [p[0] - 2.9, p[1] - .9]), s0, KP.BL, v ? .44 : .54);
        const s1 = un(t, T.lente) * (1 - g), sv = V < 10 ? Dc.nb(V, 1) : Math.floor(V) + ''; if (s1 > 0) lab(sv + ' km/s', ...(t < g0 + .25 ? (v ? [p[0] + 1.6, p[1] - .1] : [p[0] - 1.3, p[1] - 1.0]) : t < g1 - .2 ? [0, 99] : (v ? [F[0] + 1.75, F[1] + .1] : [F[0] + 1.0, F[1] - 1.25])), s1 * (t < g0 + .25 ? 1 - seg(t, g0 - .1, g0 + .25) : seg(t, g1 - .1, g1 + .25)), KP.BU, v ? .5 : .62);
      });
      if (g < 1) { const [x, y] = v ? [-3.4, -.6] : [0, 3.35]; big(an + '', x, y, v ? 1.05 : 1.3, un(t, T.demi - .8) * (1 - g), '#ffffff'); if (t < g0) big(_('9 décembre', 'December 9'), x, y - (v ? .85 : .95), v ? .44 : .52, un(t, T.demi - .8) * (1 - seg(t, g0 - .4, g0)), CL, 650); else big(_('juillet', 'July'), x, y - (v ? .85 : .95), v ? .44 : .52, seg(t, g1 - .1, g1 + .3) * (1 - g), CL, 650); }
      const noms = [_('1. la forme', '1. the shape'), _('2. la vitesse', '2. the speed'), _('3. la durée', '3. the time')]; for (let i = 0; i < 3; i++) {
        const a = seg(t, Math.max(b2 + .7, T.trois - .4) + i * .45, Math.max(b2 + .7, T.trois - .4) + i * .45 + .4); if (a <= 0) continue; const [x, y] = v ? [0, 3.8 - i * 3.8] : [-7.6 + i * 7.6, -.1], w = v ? 10.4 : 6.9, h = v ? 3.4 : 6.3;
        D.groupe(a, () => { D.plaque(x, y, w, h, KP.BL, 1, .25); const cx = v ? x - 2.55 : x, cy = v ? y : y + .6, A = v ? 2.05 : 2.6, Q = Dy.orbite([cx - A * .6, cy], A, .6, PI); if (i === 1) { Q.aire(-.06, .06, '#f3c27a', 1); Q.aire(.44, .56, '#f3c27a', 1); } Q.trace(1, { c: '#3a4056', w: .07 }); KP.sol(cx - A * .6, cy, v ? .22 : .28); const m = i === 2 ? t * .22 : i === 1 ? t * .16 : .32; D.ball('#3f78d8', ...Q.P(m), .17, 1); if (i === 2) Dc.chrono(cx + (v ? .35 : .45), cy - .05, v ? .62 : .78, (t * .22 % 1) * 60, 1, { nombre: 0 }); big(noms[i], v ? x + 2.4 : x, v ? y : y - 2.45, v ? .56 : .66, 1, '#23293c'); });
      }
    },

    1(t) {
      const v = D.v, b2 = dbt(1, 2), b3 = dbt(1, 3), a = v ? 4.7 : 4.75, e = .6, X = 0, Y = v ? .3 : 0, O = Dy.orbite([X - a * e, Y], a, e, PI), bo = 1 - seg(t, b2 - .35, b2 + .05), es = seg(t, b2 + .05, b2 + .45) * (1 - seg(t, b3 - .35, b3 + .05)), co = seg(t, b3 + .05, b3 + .45);
      if (bo > 0) D.groupe(bo, () => {
        D.plaque(0, 0, 40, 30, '#c0905c', 1, 0); for (let i = 0; i < 9; i++) D.ligne([[-16, -6 + i * 1.45], [16, -6 + i * 1.45]], '#a9794a', .04, .8); D.plaque(X, Y, v ? 10.6 : 13.2, v ? 9.4 : 8.05, '#fffdf7', 1, .12);
        const f1 = O.F, f2 = O.G, c = un(t, T.clous), s = un(t, T.boucle), q0 = -.62 * PI, d0 = Math.min(T.tour - .9, T.boucle + 1.4), k = ez(seg(t, d0, d0 + 3.0)), u = q0 + 2 * PI * k, p = O.pl(PI + u), w = seg(t, T.boucle - .1, T.boucle + .9), P = [L(X, p[0], w), L(Y - .3, p[1], w)];
        if (k > 0) D.ligne(Array.from({ length: 81 }, (_, i) => O.pl(PI + L(q0, u, i / 80))), '#2b2f3c', .085, 1, { rond: 1 });
        if (s > 0) D.ligne([f1, P, f2, f1], '#d2473a', .075, s, { rond: 1 }); for (const f of [f1, f2]) if (c > 0) { const b = 1 + .5 * bump(t, T.foyer - .1, T.foyer + 1.0); D.ball('#7d879c', f[0], f[1], .2 * b * c, c); }
        const cr = seg(t, T.boucle + .3, T.boucle + .9); if (cr > 0) Dy.crayon(...P, v ? 2.7 : 3.0, { rot: .9 + .25 * Math.sin(u), al: cr });
        const fo = un(t, T.foyer); for (const f of [f1, f2]) lab(_('foyer', 'focus'), f[0], f[1] - .72, fo, KP.JA, v ? .52 : .6);
      });
      if (bo < 1) Dc.ciel('espace');
      if (es > 0) D.groupe(es, () => {
        const M = .28 + (t - b2) * .085; O.trace(.95, { w: .06 }); D.ball('#5f9bf0', ...O.P(M), v ? .3 : .34, 1); const s = un(t, T.soleil), d = 1 - s; if (d > 0) D.ball('#7d879c', ...O.F, .2, d); if (s > 0) KP.sol(...O.F, .55 * s, t, s); lab(_('le Soleil', 'the Sun'), O.F[0], O.F[1] - 1.1, s, KP.JA, v ? .52 : .6);
        const z = un(t, T.vide); if (z < 1) D.ball('#7d879c', ...O.G, .2, 1 - z); if (z > 0) { D.ring(...O.G, .3, z, '#ffffff', .05); lab(_('foyer vide', 'empty focus'), O.G[0] + (v ? -.2 : 0), O.G[1] - 1.0, z, KP.BL, v ? .52 : .6); }
      });
      if (co > 0) D.groupe(co, () => {
        const A = v ? [0, 2.9, 1.85] : [-7.6, .45, 2.7], B = v ? [0, -2.2, 4.9] : [4.6, .45, 6.4], T1 = un(t, T.terre - .1), H = un(t, T.halley - .1), O1 = Dy.orbite([A[0] - A[2] * .0167, A[1]], A[2], .0167, PI), O2 = Dy.orbite([B[0] - B[2] * KP.E, B[1]], B[2], KP.E, PI);
        if (T1 > 0) D.groupe(T1, () => { O1.trace(1, { w: .06 }); KP.sol(...O1.F, v ? .36 : .45, t); Ph.astre('terre', ...O1.P((t - b3) * .1 + .1), v ? .24 : .3, { rot: t, jour: 180 }); if (v) { lab(_('la Terre : e = 0,017', 'the Earth: e = 0.017'), 0, A[1] - 2.35, 1, KP.BU, .46); } else lab(_('la Terre : e = 0,017', 'the Earth: e = 0.017'), A[0], A[1] - 3.4, 1, KP.BU, .56); });
        if (H > 0) D.groupe(H, () => { O2.trace(1, { w: .06 }); KP.sol(...O2.F, v ? .12 : .16, t); com(O2, .62 + (t - T.halley) * .035, v ? .24 : .28, .8); lab(_('Halley : e = 0,967', 'Halley: e = 0.967'), B[0], v ? B[1] - 1.85 : B[1] - 3.4, 1, KP.BU, v ? .46 : .56); }); big(_('les deux orbites ne sont pas à la même échelle', 'the two orbits are not drawn to the same scale'), 0, v ? -5.3 : -3.85, v ? .34 : .40, Math.min(T1, H), '#9fb0d8', 600);
      });
    },

    2(t) {
      const v = D.v, b1 = dbt(2, 1), b2 = dbt(2, 2), b3 = dbt(2, 3), A = 1 - seg(t, b3 - .35, b3 + .05), H = seg(t, b3 + .05, b3 + .45), a = v ? 5.0 : 6.4, e = .8, O = v ? Dy.orbite([0, -4.0], a, e, -PI / 2) : Dy.orbite([-a * e, 0], a, e, PI); Dc.ciel('espace');
      if (A > 0) D.groupe(A, () => {
        const s = seg(t, b1 - .1, b1 + .4), M0 = .27, a0 = T.ligne + .9, k = seg(t, a0, b1 - .2), M = t < b1 ? M0 + .16 * k : .45 + .1 * ((t - b1) / 3.2 % 1);
        if (s < 1) O.aire(M0, M, KP.S1, .85 * (1 - s) * seg(t, a0, a0 + .3));
        const d = 1 / 24, x1 = un(t, T.durees - .3, .6), x2 = un(t, T.durees + .3, .6); O.aire(.5 - d, .5 - d + 2 * d * x1, KP.S1, .9 * (x1 > 0 ? 1 : 0)); O.aire(-d, -d + 2 * d * x2, KP.S1, .9 * (x2 > 0 ? 1 : 0)); O.trace(.9, { w: .06 });
        const lo = un(t, T.longue), co = un(t, T.courte); if (lo > 0) O.trace(lo, { de: .5 - d, a: .5 + d, c: '#ffe08a', w: .2 }); if (co > 0) O.trace(co, { de: -d, a: d, c: '#ffe08a', w: .2 });
        KP.sol(...O.F, v ? .42 : .5, t); if (s < 1) { const p = O.P(M), li = un(t, T.ligne); if (li > 0) D.ligne([O.F, [L(O.F[0], p[0], li), L(O.F[1], p[1], li)]], '#ffffff', .07, li * (1 - s)); com(O, M, .34, 1, 1 - s); }
        if (s > 0) { const m = (t - b1) * .24 % 1, p = O.P(m); D.ligne([O.F, p], '#ffffff', .06, .8 * s); com(O, m, .34, 1, s); }
        const du = un(t, T.durees + .5), eg = un(t, T.egales), un1 = _('1 mois', '1 month'), P1 = v ? [2.2, 5.2] : [a + 1.45, 1.0], P2 = v ? [-3.7, -4.9] : [-a - 1.75, 2.35]; lab(un1, ...P1, du, KP.BL, v ? .48 : .58); lab(un1, ...P2, du, KP.BL, v ? .48 : .58);
        if (v) { lab(_('aire A', 'area A'), 2.0, 2.0, eg, KP.OR, .5); lab(_('aire A', 'area A'), 3.4, -3.3, eg, KP.OR, .5); if (eg > 0) { D.ligne([[1.15, 2.0], [.12, 2.2]], '#ffdcbc', .05, eg); D.ligne([[2.5, -3.4], [.9, -3.7]], '#ffdcbc', .05, eg); } }
        else { lab(_('aire A', 'area A'), 1.0, -1.5, eg, KP.OR, .6); lab(_('aire A', 'area A'), -3.0, -2.6, eg, KP.OR, .6); if (eg > 0) { D.ligne([[1.4, -1.15], [2.1, -.12]], '#ffdcbc', .05, eg); D.ligne([[-3.6, -2.25], [-5.0, -1.3]], '#ffdcbc', .05, eg); } }
        for (const [m, w] of [[0, 2.6], [.5, 2.6 / 9]]) { const vi = m ? lo : un(t, T.courte + .7); if (vi <= 0) continue; const p = O.P(m), w0 = O.v(m), n = Math.hypot(...w0), o = v ? [0, m ? .5 : -.45] : [m ? .5 : -.5, 0]; Dc.vec(p[0] + o[0] - w0[0] / n * w / 2, p[1] + o[1] - w0[1] / n * w / 2, w0[0] / n * w, w0[1] / n * w, '#5a8bff', { al: vi, k: vi, w: m ? .16 : .24, bord: m ? 0 : undefined }); }
      });
      if (H > 0) D.groupe(H, () => {
        const k = v ? .285 : .60, F = v ? [-3.2, -4.6] : [-10.3, 1.35], Q = halley(F, k, v ? -PI / 2 : PI), fa = Q.P(.5), pr = Q.P(0), x = un(t, T.soixante), y = un(t, T.soixante2); Q.trace(.85, { w: .05 }); KP.sol(...F, v ? .13 : .2, t); com(Q, .5, v ? .26 : .3); com(Q, 1, v ? .24 : .28, .6);
        const de = un(t, b3 + .8), G = '#9be3b8'; Dc.cote(...F, ...fa, '', de, { c: G, w: .08 }); lab('35,1 '.replace(',', LG === 'en' ? '.' : ',') + UA, ...(v ? [F[0] + .1, .7] : [1.2, F[1]]), de, KP.VE, v ? .46 : .58); lab(N('0,587 ') + UA, ...(v ? [F[0] + 2.2, F[1] - .35] : [F[0] + .8, F[1] + 1.35]), de, KP.VE, v ? .44 : .56);
        lab(N('0,91 km/s'), ...(v ? [fa[0] + 2.0, fa[1] + .1] : [fa[0] - 1.5, fa[1] + 1.35]), y, KP.BU, v ? .44 : .56); lab(N('54,5 km/s'), ...(v ? [F[0] + 2.2, F[1] + .55] : [F[0] + .8, F[1] - 1.35]), y, KP.BU, v ? .44 : .56);
        const E1 = [{ f: [K(N('35,1 ') + UA, C.d), K(N('0,587 ') + UA, C.d)] }, ' = ', K(_('60 fois plus près', '60 times closer'), C.d)], E2 = [{ f: [K(N('54,5 km/s'), C.v), K(N('0,91 km/s'), C.v)] }, ' = ', K(_('60 fois plus vite', '60 times faster'), C.v)];
        if (v) { if (x > 0) D.groupe(x, () => { D.plaque(2.05, L(1.5, .2, y), 6.7, L(1.9, 4.4, y), KP.BL, 1, .22); Dc.eq(E1, 2.05, L(1.5, 1.25, y), .46, 1); Dc.eq(E2, 2.05, -.85, .46, y); }); }
        else if (x > 0) D.groupe(x, () => { D.plaque(0, -2.95, L(9.6, 19.6, y), 2.05, KP.BL, 1, .22); Dc.eq(E1, L(0, -4.9, y), -2.95, .66, 1); Dc.eq(E2, 4.9, -2.95, .66, y); });
      });
    },

    3(t) {
      const v = D.v, b1 = dbt(3, 1), b2 = dbt(3, 2), b3 = dbt(3, 3), a = v ? 4.6 : 4.35, e = .6, c = v ? [0, -.2] : [0, -.15], O = Dy.orbite([c[0] - a * e, c[1]], a, e, PI); Dc.ciel('espace'); O.trace(.85, { w: .06 }); KP.sol(...O.F, .5, t);
      const M = t < b1 - .2 ? L(.60, .66, seg(t, 0, b1)) : t < b2 - .2 ? L(.66, .86, seg(t, b1 - .2, b2 - .2)) : t < b3 - .2 ? L(.86, 1.33, Math.min(1, 1.4 * seg(t, b2 - .2, b3 - .2))) : L(1.33, 1.5, seg(t, b3 - .2, b3 + .7)), f = .9 / Math.max(.3, O.r(M)) ** 1.35 + .35, g = un(t, T.grav), fin = seg(t, b3 + .6, b3 + 1.0), pa = Math.max(un(t, T.avant) * (1 - seg(t, b2 - .5, b2 - .1)), un(t, T.arriere) * (1 - seg(t, b3 - .5, b3 - .1)));
      com(O, M, .34, 1); const kv = v ? 1.25 : 1.3, Q = force(O, M, f * 1.75, 1, { g, part: pa, v: 1, kv }); if (fin > 0) { com(O, 1, .34, 1, fin); force(O, 1, 2.0, fin, { g: 1, kv: kv }); }
      const A = [Q.p[0] + Q.F[0], Q.p[1] + Q.F[1]]; if (t < b1) lab(_('gravité', 'gravity'), A[0] + (v ? .3 : -.2), A[1] - .6, g, KP.VI, v ? .48 : .56);
      if (pa > 0) { const m = [Q.p[0] + Q.A[0], Q.p[1] + Q.A[1]], h = t < b2; lab(h ? _('vers l’avant : elle accélère', 'forward: it speeds up') : _('vers l’arrière : elle ralentit', 'backward: it slows down'), v ? 0 : h ? 6.6 : 6.9, v ? (h ? 5.0 : -5.15) : (h ? 3.3 : -3.3), pa, KP.RO, v ? .5 : .6); }
      const co = un(t, T.comment) * (1 - seg(t, b1 - .3, b1 + .1)), po = un(t, T.pourquoi) * (1 - seg(t, b1 - .3, b1 + .1)); if (v) { lab(_('1609, Kepler : comment', '1609, Kepler: how'), 0, 5.1, co, KP.BL, .5); lab(_('1687, Newton : pourquoi', '1687, Newton: why'), 0, -5.2, po, KP.BL, .5); } else { lab(_('1609, Kepler : comment', '1609, Kepler: how'), -8.5, 3.2, co, KP.BL, .56); lab(_('1687, Newton : pourquoi', '1687, Newton: why'), 8.4, 3.2, po, KP.BL, .56); }
      const dr = un(t, T.droit); if (dr > 0) { for (const m of [1, 1.5]) { const p = O.P(m), s = m === 1 ? 1 : -1, z = .42; D.ligne([[p[0] + s * z, p[1]], [p[0] + s * z, p[1] - s * z], [p[0], p[1] - s * z]], '#ffffff', .06, dr); } for (const [m, s] of [[1, 1], [1.5, -1]]) { const p = O.P(m); lab('90°', p[0] + s * 1.15, p[1] - s * .85, dr, KP.BL, v ? .46 : .52); } }
    },

    4(t) {
      const v = D.v, b1 = dbt(4, 1), b2 = dbt(4, 2), b3 = dbt(4, 3), gl = seg(t, b2 - .2, b2 + .5), hd = Math.max(T.loi3 + 1.8, T.moitie - 1.7), F = v ? [0, L(.2, 2.35, gl)] : [L(0, -7.75, gl), 0], k = v ? L(.96, .61, gl) : .73, PL = [['terre', 1, 1, 29.8, .26], ['mars', 1.524, 1.881, 24.1, .21], ['jupiter', 5.2, 11.86, 13.1, .52]], sy = 1 - seg(t, hd - .4, hd), hl = seg(t, hd, hd + .4); Dc.ciel('espace');
      const c0 = Math.max(b1 + .3, T.jupiter + .5), c1 = Math.max(c0 + 3.6, T.douze + 1.4), ans = 11.86 * seg(t, c0, c1), an = t < b1 ? (t - SC[4].t0) * .035 : ans + (b1 - SC[4].t0) * .035;
      if (sy > 0) D.groupe(sy, () => {
        PL.forEach(([n, r, T0], i) => D.ring(...F, r * k, .75, ['#7fb0ff', '#ff9d7a', '#f1cf9a'][i], .05)); KP.sol(...F, v ? .26 : .3, t); const li = un(t, T.loin) * (1 - seg(t, b1 - .3, b1));
        PL.forEach(([n, r, T0, V, z], i) => { const q = [2.6, .5, .62][i] + 2 * PI * an / T0, p = Dy.pt(...F, r * k, q); if (i === 2 && ans > 0) Dy.arc(...F, r * k, .62 + 2 * PI * (b1 - SC[4].t0) * .035 / 11.86, q, '#ffe08a', .13, 1 - gl); Ph.astre(n, ...p, z * (v ? .9 : 1), { rot: t * .6, jour: q * 180 / PI + 180 }); const ve = un(t, T.lent) * (1 - seg(t, b1 - .4, b1)); if (ve > 0 && i !== 1) Dc.vec(p[0], p[1], -Math.sin(q) * V * .075, Math.cos(q) * V * .075, '#5a8bff', { al: ve, k: ve, w: .18 }); if (li > 0 && i === 2) D.ligne([F, p], '#9be3b8', .07, li, { tirets: 1 }); if (i === 2) { const o = Dy.pt(...F, r * k, q), s = o[1] > F[1] ? 1 : -1; lab('Jupiter', o[0] + (gl > .5 ? (v ? 1.35 : 0) : 1.6 * (o[0] > F[0] ? 1 : 1)), o[1] + (gl > .5 ? (v ? .2 : -.85) : .1), Math.max(un(t, T.loin), un(t, T.jupiter)) * (t > b2 && t < b2 + .6 ? 0 : 1), KP.OR, v ? .44 : .54); } });
        const cp = un(t, c0) * (1 - seg(t, b2 - .4, b2)); if (cp > 0) { const [x, y] = v ? [0, -5.15] : [-9.0, 0]; if (v) big(_('tours de la Terre : ', 'Earth turns: ') + Math.min(12, Math.round(ans)), x, y, .6, cp, '#a9c8ff'); else { big(Math.min(12, Math.round(ans)) + '', x, y + .25, 2.0, cp, '#a9c8ff'); big(_('tours de la Terre', 'turns of the Earth'), x, y - 1.15, .54, cp, '#a9c8ff', 650); big(_('1 tour', '1 turn'), 8.6, y + .35, .95, un(t, c1), '#ffe08a'); big(_('de Jupiter', 'of Jupiter'), 8.6, y - .5, .54, un(t, c1), '#ffe08a', 650); } }
      });
      const u = un(t, T.ua), cu = un(t, T.cube), ta = seg(t, Math.max(b2 + .5, T.ua - .8), Math.max(b2 + .9, T.ua - .4)), lo = un(t, T.loi3); if (hl > 0) D.groupe(hl, () => { const kk = v ? .295 : .245, Q = halley(v ? [-5.05, 2.6] : [-11.5, .2], kk, PI); Q.trace(.85, { w: .05 }); KP.sol(...Q.F, .13, t); com(Q, .5 + .06 * Math.sin(t * .5), .24); D.ball_(Q.C, .08, '#ffffff', 1); const rr = un(t, T.moitie - .2); Dc.cote(...Q.C, ...Q.P(0), '', rr, { c: '#9be3b8', w: .08 }); lab(N('r = 17,86 ') + UA, Q.C[0] - Q.a * .5, Q.C[1] + (v ? .8 : .8), rr, KP.VE, v ? .46 : .5); lab('Halley', Q.C[0] + Q.a * .55, Q.C[1] - .0 + (v ? 2.0 : 2.0), 1, KP.BL, v ? .46 : .54); });
      if (ta > 0 && sy > 0) D.groupe(ta * sy, () => {
        const [x, y] = v ? [0, -3.35] : [4.35, L(0, .85, lo)], W = v ? [2.3, 1.9, 2.1, 1.9, 1.9] : [2.9, 2.5, 2.7, 2.6, 2.6], tt = W.reduce((p, q) => p + q), h = v ? .82 : 1.1, z = v ? .44 : .62, H = h * 4 + .4; D.plaque(x, y, tt + .4, H, KP.BL, 1, .22); const R = [['', 'r (' + UA + ')', 'T (' + ANS + ')', 'r³', 'T²'], [_('Terre', 'Earth'), '1', '1', '1', '1'], ['Mars', N('1,524'), N('1,881'), N('3,54'), N('3,54')], ['Jupiter', N('5,20'), N('11,86'), '141', '141']];
        R.forEach((L0, j) => { let X = x - tt / 2; const yy = y + H / 2 - .2 - h * (j + .5); if (j) D.ligne([[x - tt / 2, yy + h / 2], [x + tt / 2, yy + h / 2]], '#d6dbe8', .03, 1); L0.forEach((s, i) => { const al = i > 2 ? cu : 1; if (i > 2 && j && cu > 0) D.plaque(X + W[i] / 2, yy, W[i] - .25, h - .16, i === 3 ? KP.VE : KP.OR, cu, .12); if (s) D.big(s, X + W[i] / 2, yy, z, i ? al : 1, { c: j === 0 ? '#59607a' : i === 1 || i === 3 ? C.d : i ? '#b04c00' : '#23293c', w: j ? 750 : 650, note: false }); X += W[i]; }); });
        if (lo > 0 && !v) D.groupe(lo, () => { D.plaque(x, -3.0, 9.6, 1.75, KP.BL, 1, .22); Dc.eq([{ f: ['r³', 'T²'] }, _(' est le même pour tous', ' is the same for all')], x, -3.0, .66, 1); }); if (lo > 0 && v) D.groupe(lo, () => { D.plaque(0, -.75, 7.6, 1.15, KP.JA, 1, .2); big(_('r³/T² : le même pour tous', 'r³/T²: the same for all'), 0, -.75, .46, 1, '#23293c'); });
      });
      if (hl > 0) { const m1 = un(t, T.moitie + .5), m2 = un(t, T.moitie + 1.2); Ph.feuille(...(v ? [0, -2.9, 10.4, 4.9] : [5.6, 0, 11.6, 6.3]), [[[K('T² = r³', '#23293c'), N(' = 17,86³'), ' = ', K(_('5 697', '5,697'))], un(t, T.moitie - .1), v ? .56 : .72], [['T = ', K(N('75,5 ') + ANS, '#b04c00')], m1, v ? .62 : .82], [[N('1986,1 + 75,5'), ' = ', K('2061', C.v), '!'], m2, v ? .62 : .82]], { al: hl, e: v ? .5 : .62 }); }
    },

    5(t) {
      const v = D.v, F = v ? [0, 2.9] : [-7.4, 0], R = v ? 2.2 : 3.2, q = .5 + t * .22, p = Dy.pt(...F, R, q), g = un(t, T.g5), f = un(t, T.f5), pe = un(t, T.periode), an = seg(t, T.annule - .25, T.annule + .4), re = un(t, T.reste), ce = un(t, T.centre), b1 = dbt(5, 1), s1 = seg(t, b1 - .3, b1 + .3), s2 = seg(t, T.reste - .8, T.reste - .2); Dc.ciel('espace');
      const X = L(v ? 0 : 0, F[0], seg(t, T.g5 - .9, T.g5 - .3)), G = [v ? 0 : X, F[1]], P = [p[0] - F[0] + G[0], p[1]]; Ph.chemin(...G, R, 1, { c: CL, plein: 1 }); KP.sol(...G, (v ? .55 : .75) * (1 + .25 * bump(t, T.centre - .1, T.centre + 1.0)), t); if (ce > 0) big('M', G[0], G[1] - (v ? 1.0 : 1.3), v ? .6 : .78, ce, '#ffe08a'); Ph.astre('terre', ...P, v ? .32 : .42, { rot: t, jour: q * 180 / PI + 180 }); big('m', P[0] + Math.cos(q) * .72, P[1] + Math.sin(q) * .72, v ? .5 : .62, 1, '#ffffff');
      Dc.vec(P[0] - Math.cos(q) * .3, P[1] - Math.sin(q) * .3, -Math.cos(q) * (v ? 1.0 : 1.5), -Math.sin(q) * (v ? 1.0 : 1.5), C.Fg, { al: g, k: g, w: .22 });
      const M = c => ({ x: K('m', '#3a4056'), k: an, c: C.F }), LI = [[[K('F~g~', C.Fg), ' = ', K('F~c~', C.F, { al: f })], g, v ? .6 : .86], [[{ f: [['G M ', M()], K('r²', C.d)] }, ' = ', { f: [['4π² ', M(), K(' r', C.d)], K('T²', '#b04c00')] }], pe, v ? .6 : .84], [[{ f: [K('r³', C.d), K('T²', '#b04c00')] }, ' = ', { f: [['G ', ce > .3 ? { b: K('M'), c: KP.JA } : K('M')], '4π²'] }], re, v ? .72 : 1.0]];
      const [x, y, w] = v ? [0, -2.75, 10.2] : [4.3, 0, 13.6], h = v ? L(L(1.5, 3.5, s1), 5.8, s2) : L(L(1.9, 4.5, s1), 7.6, s2); if (g > 0) Ph.feuille(x, y, w, h, LI.slice(0, s2 > .6 ? 3 : s1 > .6 ? 2 : 1), { al: g, e: v ? .3 : .4 });
    },

    6(t) {
      const v = D.v, b1 = dbt(6, 1), b2 = dbt(6, 2), gr = seg(t, T.fois - .75, T.fois - .35), gd = seg(t, T.fois - .3, T.fois + .1), F = v ? [0, 2.55] : [-7.6, 0], k = v ? .5 : .62, R = 5.90 * k, tt = L(-.5, 0, seg(t, 0, b1)), i0 = Math.max(b1 + .2, T.t6 - 1.6), i1 = Math.max(i0 + 2.2, T.t6 + .7), q = 1.0 + 2 * PI * (tt + seg(t, i0, i1) + .12 * Math.max(0, t - i1 - .4)); Dc.ciel('espace');
      if (gr < 1) D.groupe(1 - gr, () => {
        const ma = un(t, T.masse) * (1 - seg(t, b1 - .3, b1)), lu = un(t, T.lune), r6 = un(t, T.r6), io = un(t, T.io); Ph.chemin(...F, R, .9, { c: CL }); if (t > i0) Dy.arc(...F, R, 1.0, Math.min(q, 1.0 + 2 * PI), '#ffe08a', .12, 1); Ph.astre('jupiter', ...F, k * (1 + .2 * bump(t, T.masse, T.masse + .9)), { rot: t * .5, jour: 150 }); const p = Dy.pt(...F, R, q); D.ball('#f2d469', ...p, v ? .18 : .22, 1); lab(io > 0 ? 'Io' : _('lune', 'moon'), p[0] + (p[0] > F[0] ? 1 : -1) * (v ? .75 : .85), p[1] + .25, Math.max(lu, io), KP.JA, v ? .46 : .56); if (r6 > 0) { const a = [F[0], F[1]], z = Dy.pt(...F, R, -.5 * PI); Dc.cote(...a, ...z, '', r6, { c: '#9be3b8', w: .08 }); lab(_('422 000 km', '422,000 km'), F[0], F[1] - R * .58, r6, KP.VE, v ? .46 : .56); }
        lab(_('1,77 jour', '1.77 days'), F[0] + (v ? 0 : 0), F[1] + R * .58, un(t, T.t6), KP.OR, v ? .46 : .56);
        const e1 = un(t, T.envers), e2 = un(t, T.masse), me = un(t, T.metres), j6 = un(t, T.jup6), g2 = seg(t, b2 - .1, b2 + .4), [x, y, w] = v ? [0, -3.35, 10.6] : [4.4, 0, 13.8], h = v ? 4.5 : L(L(2.6, 5.0, seg(t, T.masse - .8, T.masse - .2)), 6.9, g2);
        if (e1 > 0) { const MM = K('M', '#23293c'), f1 = [{ f: [K('r³', C.d), K('T²', '#b04c00')] }, ' = ', { f: [['G ', MM], '4π²'] }], f2 = [MM, ' = ', { f: [['4π² ', K('r³', C.d)], ['G ', K('T²', '#b04c00')]] }], f3 = [MM, ' = ', { f: [['4π² × (', K(N('4,22 × 10⁸'), C.d), ')³'], [N('6,67 × 10⁻¹¹ × ('), K(N('1,53 × 10⁵'), '#b04c00'), ')²']] }], f4 = [MM, ' = ', K(N('1,9 × 10²⁷ kg'), '#6a34c9')]; Ph.feuille(x, y, w, h, g2 > .5 ? [[f2, 1, v ? .52 : .72], [f3, me, v ? .46 : .66], [f4, j6, v ? .6 : .84]] : e2 > .02 ? [[f1, 1, v ? .62 : .84], [f2, e2, v ? .68 : .98]] : [[f1, 1, v ? .68 : .92]], { al: e1, e: v ? .26 : .36 }); }
      });
      if (gd > 0) D.groupe(gd, () => { const J = v ? [0, 3.1, 2.0] : [-7.9, 0, 2.9], s = v ? .46 : .47, n = v ? 22 : 26, x0 = v ? -n * s / 2 + s / 2 : -3.0, y0 = v ? -.4 : 2.85, m = Math.round(318 * ez(seg(t, T.fois - .1, T.fois + 1.3))); Ph.astre('jupiter', ...J, { rot: t * .2, jour: 150 }); big('=', v ? 0 : -4.2, v ? .55 : 0, v ? .9 : 1.1, 1, '#ffffff'); for (let i = 0; i < m; i++) { const X = x0 + (i % n) * s, Y = y0 - Math.floor(i / n) * s, r = .185; D.ball_([X, Y], r, '#4b8ff0', 1); D.ball_([X - .04, Y + .03], r * .52, '#62b36a', 1); } big('318 × ' + _('la Terre', 'the Earth'), v ? 0 : x0 + (n - 1) * s / 2, v ? -5.25 : y0 - 12 * s - .95, v ? .62 : .72, seg(t, T.fois + .9, T.fois + 1.3), '#ffffff'); });
    },

    7(t) {
      const v = D.v, b1 = dbt(7, 1), b2 = dbt(7, 2), b3 = dbt(7, 3), A = 1 - seg(t, b1 - .35, b1 + .05), B = seg(t, b1 + .05, b1 + .45) * (1 - seg(t, b2 - .35, b2 + .05)), G = seg(t, b2 + .05, b2 + .45), OE = '#ffa24d', mi = seg(t, T.milliers - .7, T.milliers - .3), q = .7 + t * .8; if (A > 0 || G > 0) Dc.ciel('espace');
      const etoile = (x, y, r, al = 1) => { D.ball_([x, y], r * 1.5, '#ff9a3d', .22 * al); D.ball_([x, y], r * 1.22, '#ffb867', .3 * al); D.ball(OE, x, y, r, al); };
      if (A > 0) D.groupe(A, () => { const c = [0, v ? .3 : 0], R = v ? 4.2 : 3.55, z = v ? .55 : .5, p = Dy.pt(...c, R, q), s = Dy.pt(...c, z, q + PI), pe = un(t, T.petit), ti = un(t, T.tire); Ph.chemin(...c, R, .8, { c: CL }); etoile(...s, v ? .95 : 1.0); if (pe > 0) { D.ring(...c, z, pe, '#ffffff', .06); D.croix(...c, .1, pe); } D.ball('#c99a6a', ...p, v ? .34 : .36, 1); const n = [Math.cos(q), Math.sin(q)], l = v ? 1.1 : 1.15; Dc.vec(p[0], p[1], -n[0] * l, -n[1] * l, C.Fg, { al: ti, k: ti, w: .2 }); Dc.vec(s[0], s[1], n[0] * l, n[1] * l, C.Fg, { al: ti, k: ti, w: .2 }); big(_('mouvement de l’étoile exagéré', 'motion of the star exaggerated'), 0, v ? -5.3 : -3.85, v ? .36 : .4, pe, '#9fb0d8', 600); });
      if (B > 0) D.groupe(B, () => {
        const de = un(t, T.deux - .5), gl = seg(t, T.deux - 1.4, T.deux - .8), x = v ? 0 : L(0, -6.6, gl), yS = v ? -.55 : -2.3; Dc.ciel('nuit', 1, { y: yS }); Ph.etoiles(70, .8); const w = v ? 1 : 1.25; D.ligne([[x - 17, yS - 5], [x - 12 * w, yS - 1.4], [x - 5.5 * w, yS - .55], [x - 2.4 * w, yS - .05], [x + 2.4 * w, yS - .05], [x + 6 * w, yS - .7], [x + 12 * w, yS - 1.6], [x + 18, yS - 5]], '#3a2c2c', 0, 1, { ferme: 1, plein: '#3a2c2c' }); D.plaque(x, yS - 5.5, 40, 8, '#3a2c2c', gl < 1 && !v ? .0 : 0, 0); Dy.dome(x, yS - .08, v ? 3.4 : 4.2, {}); Dy.dome(x + (v ? 3.6 : 4.4), yS - .5, 1.3, { ouvert: 0 });
        const S = [x + (v ? 2.3 : 3.1), v ? 4.2 : 2.55], gm = un(t, T.gamma), wb = .16 * Math.sin((t - b1) * 2.4) * gm; if (gm > 0) { D.ball_([S[0] + wb, S[1]], .28, '#ffb867', .35 * gm); D.ball_([S[0] + wb, S[1]], .13, '#ffe0b8', gm); lab('Gamma Cephei', S[0] + (v ? .2 : 0), S[1] + .72, gm, KP.OR, v ? .46 : .54); } big(_('télescope Canada-France-Hawaï', 'Canada-France-Hawaii Telescope'), x, yS - (v ? 0 : 1.15) - (v ? .55 : 0), v ? .38 : .46, un(t, T.cb) * (v ? 1 - de : 1), '#e9e2da', 650);
        if (de > 0) D.groupe(de, () => { const [X, Y, W, H] = v ? [0, -3.3, 10.7, 4.8] : [5.3, 0, 12.0, 6.6]; D.plaque(X, Y, W, H, KP.BL, 1, .22); const gr = Dc.graphe({ x: X + (v ? .2 : .25), y: Y + (v ? .25 : .25), w: W - (v ? 1.6 : 2.0), h: H - (v ? 1.9 : 2.6), xmin: 0, xmax: 8, ymin: -1.35, ymax: 1.35, xs: [], ys: [], xt: '', yt: '', fx: q => Dc.nb(q, q % 1 ? 1 : 0), size: v ? .36 : .46, fond: '#ffffff' }); gr.axes(1); for (const q of [2.5, 5, 7.5]) { D.ligne([[gr.X(q), gr.Y(-1.35)], [gr.X(q), gr.Y(1.35)]], '#d6dbe8', .03, 1); big(Dc.nb(q, q % 1 ? 1 : 0), gr.X(q), gr.Y(-1.35) - (v ? .22 : .28), v ? .36 : .44, 1, '#3a4056', 700); } const f = q => Math.cos(q / 2.5 * 2 * PI), T0 = T.deux - .2, u = 8 * seg(t, T0, T0 + 2.2); gr.trace(f, OE, u, 1, { w: .09 }); for (let i = 0; i < 26; i++) { const q = .15 + i * .3 + .1 * hasard(i); if (q < u) D.ball_([gr.X(q), gr.Y(f(q) + .34 * (hasard(i + 60) - .5))], v ? .09 : .12, '#23293c', 1); } big(_('l’étoile s’éloigne', 'the star moves away'), gr.X(0) + .25, Y + H / 2 - .38, v ? .36 : .44, 1, '#b3402e', 700, { al: 'left' }); big(_('l’étoile s’approche', 'the star comes closer'), gr.X(0) + .25, gr.Y(-1.35) + (v ? .12 : .2), v ? .36 : .44, 1, '#1f55e0', 700, { al: 'left' }); big(_('temps (années)', 'time (years)'), X, Y - H / 2 + .38, v ? .38 : .46, 1, '#59607a', 650); });
      });
      if (G > 0) D.groupe(G * (1 - mi), () => {
        const F = v ? [0, 2.75] : [-7.4, 0], k = v ? 1.22 : 1.68, c3 = un(t, T.confirmee), di = un(t, T.distance), u7 = un(t, T.ua7), q2 = 1.0 + (t - b2) * .45; D.ring(...F, k, .7, '#7fb0ff', .05); Ph.chemin(...F, 2.14 * k, .9, { c: CL }); etoile(...F, v ? .42 : .52); const p = Dy.pt(...F, 2.14 * k, q2), e = Dy.pt(...F, k, -.5 * PI); if (c3 < 1) D.ring(...p, .34, 1 - c3, '#ffffff', .05); D.ball('#c99a6a', ...p, .36, .25 + .75 * c3); lab(_('orbite de la Terre', 'Earth’s orbit'), e[0], e[1] - .02, di * (1 - c3), KP.BU, v ? .38 : .44); if (u7 > 0) { D.ligne([F, p], '#9be3b8', .08, u7); }
        const an = seg(t, b3 - .3, b3 + .1); if (an < 1) Ph.feuille(...(v ? [0, -3.35, 10.2, 4.2] : [4.6, 0, 12.6, 6.2]), [[[K('r³', C.d), ' = ', K('M', '#23293c'), ' × ', K('T²', '#b04c00')], 1, v ? .62 : .84], [[K('r³', C.d), ' = ', N('1,6 × 2,48²'), ' = ', N('9,8')], di, v ? .62 : .84], [[K('r', C.d), ' = ', K(N('2,1 ') + UA, C.d)], u7, v ? .68 : .96]], { al: seg(t, b2 + .5, b2 + .9) * (1 - an), e: v ? .34 : .5 });
        const an2 = seg(t, b3 + .1, b3 + .5); if (an2 > 0) D.groupe(an2, () => { const [x0, x1, y] = v ? [-3.6, 3.6, -3.2] : [.6, 9.2, 0], xx = x => L(x0, x1, (x - 1988) / 15), u = Math.min(1, Math.max(0, (t - b3 - .4) / Math.max(.8, T.confirmee - b3 - .3))); D.ligne([[x0, y], [x1, y]], '#7f8bb0', .09, 1, { rond: 1 }); D.ligne([[x0, y], [L(x0, x1, u), y]], '#ffe08a', .13, 1, { rond: 1 }); for (const [a, s, z] of [[1988, _('annoncée', 'announced'), 1], [2003, _('confirmée', 'confirmed'), c3]]) { D.ball_([xx(a), y], .2, z > .5 ? '#ffe08a' : '#7f8bb0', 1); big(a + '', xx(a), y + .85, v ? .7 : .95, a === 1988 ? 1 : c3, '#ffffff'); big(s, xx(a), y - .72, v ? .46 : .56, a === 1988 ? 1 : c3, CL, 650); } });
      });
      if (mi > 0) D.groupe(mi, () => { const n = v ? 60 : 96, nx = v ? 6 : 12; for (let i = 0; i < n; i++) { const a = seg(t, T.milliers - .3 + 1.6 * i / n, T.milliers + 1.6 * i / n); if (a <= 0) continue; const w = v ? 11.2 / nx : 24 / nx, h = v ? 1.16 : 1.05, x = -nx * w / 2 + w * (i % nx + .5) + (hasard(i) - .5) * w * .35, y = (v ? 5.2 : 3.65) - Math.floor(i / nx) * h + (hasard(i + 50) - .5) * .25, r = .24 + .2 * hasard(i + 9), q3 = t * (.9 - r) * 2.2 + i; D.ring(x, y, r, .55 * a, CL, .03); D.ball_([x, y], .1 + .06 * hasard(i + 5), ['#ffd98a', '#ffb06a', '#ff8f6a', '#cfe0ff'][i % 4], a); D.ball_(Dy.pt(x, y, r, q3), .06, '#ffffff', a); } });
    },

    bilan(t) {
      const v = D.v, b1 = SC.bilan.beats[1].t0; Dc.ciel('espace'); const W = v ? 10.8 : 11.5, H = v ? 5.5 : 8.0, P = v ? [[0, 2.95], [0, -2.95]] : [[-6.0, 0], [6.0, 0]], a0 = un(t, SC.bilan.t0 + .4), a1 = un(t, b1 + .2);
      Dc.vue(...P[0], W, H, a0, () => { KP.espace(W, H); const a = v ? 3.75 : 4.7, O = Dy.orbite([-a * .75, v ? 0 : .1], a, .75, PI), m = (t - SC.bilan.t0) * .13 + .5; KP.mois(O, 12, .32 + .4 * un(t, T.pres8)); O.trace(1, { w: .07 }); KP.sol(...O.F, .45, t); com(O, m, .32); });
      Dc.vue(...P[1], W, H, a1, () => { KP.espace(W, H); const F = v ? [-2.75, 0] : [-2.6, 0], k = v ? .36 : .42, R = 5.9 * k, q = (t - b1) * .8; Ph.chemin(...F, R, .9, { c: CL }); Ph.astre('jupiter', ...F, k, { rot: t * .3, jour: 150 }); D.ball('#f2d469', ...Dy.pt(...F, R, q), .2, 1); const e = un(t, T.eq8), X = v ? 2.6 : 2.95; if (e > 0) D.groupe(e, () => { D.plaque(X, v ? .9 : 1.0, v ? 4.6 : 5.0, v ? 2.3 : 2.7, KP.BL, 1, .2); Dc.eq([{ f: [K('r³', C.d), K('T²', '#b04c00')] }, ' = ', { f: [['G ', K('M', '#6a34c9')], '4π²'] }], X, v ? .9 : 1.0, v ? .68 : .8, 1); }); Dc.chrono(X, v ? -1.35 : -1.75, v ? .72 : .95, (q / (2 * PI) % 1) * 60, un(t, T.montre8), { nombre: 0 }); });
    }
  };
}

const PLANCHES = {
  schema: d => Dc.sur(d, () => { D.plaque(0, 0, 14, 7.6, '#10142e', 1, 0); for (let i = 0; i < 60; i++) D.ball_([(hasard(i + 3) - .5) * 14, (hasard(i + 90) - .5) * 7.6], .02 + .03 * hasard(i + 40) ** 2, '#ffffff', .3 + .5 * hasard(i + 7)); const O = Dy.orbite([-5.3 * .75, 0], 5.3, .75, Math.PI); O.aire(.68, .68 + 1 / 12, KP.S1, .85); O.trace(1, { w: .07 }); Dc.cote(...O.C, ...O.P(.5), '', 1, { c: '#9be3b8', w: .09 }); D.ball_(O.C, .09, '#ffffff', 1); KP.sol(...O.F, .45); D.ball_(O.G, .22, '#10142e', 1); D.ring(...O.G, .22, 1, '#ffffff', .05); D.ball('#5f9bf0', ...O.P(.68 + 1 / 12), .26, 1); })
};
