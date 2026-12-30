/* flat ramp of 50 m: 22.1, 14.0 and 7.0 m/s (mu 1.0, 0.40, 0.10) = 80, 50, 25 km/h; velodrome 42 degrees, 22 m: ideal 13.9 m/s = 50 km/h, limits 29 and 82 km/h with mu 0.48; highway 100 km/h, 440 m: v2/(rg) = 0.18, slope 0.06; plane 60 m/s, 30 degrees: 636 m */
const VI = {
  RO: '#ffdcd9', TE: '#cfeaf0', VL: '#e6dcfa', OR: '#ffe0cc', BL: '#dbe4ff', BR: '#f0dccd', PO: '#f7d6e6', GO: '#f3e2b0', PI: Math.PI, H2: Math.PI / 2,
  /* a ramp from above in units: straight up at x = xr, then a left turn of radius R around (xr - R, y0), then straight to the left */
  rampe(xr, y0, R, l = 6) { const P = [[xr, y0 - l]]; for (let i = 0; i <= 40; i++) { const q = i * Math.PI / 80; P.push([xr - R + R * Math.cos(q), y0 + R * Math.sin(q)]); } P.push([xr - R - l, y0 + R]); P.V = Dy.voie(P); P.l = l; P.R = R; P.c = [xr - R, y0]; return P; },
  /* the lean of a rider in balance at v km/h in a curve of 22 m, in radians from the vertical */
  equil: v => Math.atan((v / 3.6) ** 2 / 22 / 9.8),
  /* friction and normal force in mg on the track of slope th at v km/h (radius 22 m): positive friction = down the slope */
  piste(v, th = 42) { const q = Ph.rad(th), a = (v / 3.6) ** 2 / 22 / 9.8; return { f: a * Math.cos(q) - Math.sin(q), n: Math.cos(q) + a * Math.sin(q) }; }
};

function creerFilm({ at, SC, _, LG }) {
  const T = {
    milton: at(0, 0, 'milton'), angle: at(0, 0, 'angle'), escalier: at(0, 0, 'escalier'), cinquante: at(0, 1, 'cinquante'), pente: at(0, 1, 'pente'), ralentis: at(0, 1, 'ralentis'),
    vertical: at(1, 0, 'vertical'), centre: at(1, 0, 'centre'), frott: at(1, 0, 'frott'), statique: at(1, 1, 'statique'), eq: at(1, 1, 'eq'),
    max: at(2, 0, 'max'), masse: at(2, 0, 'masse'), vmax: at(2, 0, 'vmax'), bretelle: at(2, 1, 'bretelle'), sec: at(2, 1, 'sec'), neige: at(2, 1, 'neige'), glace: at(2, 1, 'glace'), glissent: at(2, 2, 'glissent'), droit: at(2, 2, 'droit'),
    penche: at(3, 0, 'penche'), angle3: at(3, 0, 'angle3'), sin: at(3, 1, 'sin'), centre3: at(3, 1, 'centre3'), verglas: at(3, 1, 'verglas'), horizontal: at(3, 2, 'horizontal'), pente3: at(3, 2, 'pente3'),
    cos4: at(4, 0, 'cos4'), sin4: at(4, 0, 'sin4'), tan: at(4, 1, 'tan'), chaises: at(4, 1, 'chaises'), ideale: at(4, 2, 'ideale'), cinquante4: at(4, 2, 'cinquante4'), rien: at(4, 2, 'rien'),
    lent: at(5, 0, 'lent'), bas: at(5, 0, 'bas'), haut: at(5, 0, 'haut'), vingtneuf: at(5, 1, 'vingtneuf'), decrochent: at(5, 1, 'decrochent'), rapide: at(5, 2, 'rapide'), bas5: at(5, 2, 'bas5'),
    six: at(6, 0, 'six'), peu: at(6, 0, 'peu'), cent: at(6, 1, 'cent'), tiers: at(6, 1, 'tiers'), pneus: at(6, 1, 'pneus'), glace6: at(6, 2, 'glace6'), glisserait: at(6, 2, 'glisserait'),
    incline: at(7, 0, 'incline'), portance: at(7, 0, 'portance'), centre7: at(7, 0, 'centre7'), t7: at(7, 1, 't7'), n7: at(7, 1, 'n7'), l7: at(7, 1, 'l7'), tan7: at(7, 1, 'tan7'),
    plat: at('bilan', 0, 'plat'), vmax8: at('bilan', 0, 'vmax8'), incline8: at('bilan', 1, 'incline8'), ideale8: at('bilan', 1, 'ideale8'), tan8: at('bilan', 1, 'tan8')
  };
  const C = Dc.C, lab = Dc.lab, dbt = (n, i = 0) => SC[n].beats[i].t0, un = (t, a, d = .4) => seg(t, a - d / 2, a + d / 2), nb = (q, d = 1) => Dc.nb(q, d), { PI, H2 } = VI;
  const cadre = (g = 1) => D.v ? { w: 10.9, h: L(8.8, 5.9, g), cx: 0, cy: L(0, 2.7, g), X: 0, Y: -3.1, fw: 10.9, fh: 5.0 } : { w: L(16.6, 12.4, g), h: 8.1, cx: L(0, -5.7, g), cy: 0, X: 6.35, Y: 0, fw: 10.4, fh: 6.6 };
  const K = (q, c, o = {}) => ({ t: q, c, w: 800, ...o }), FN = K('F~N~', C.FN), MG = K('mg', C.Fg), FF = K('F~f~', C.Ff), F2 = { f: ['mv²', 'r'], c: C.F }, TA = K('tan θ', C.a), V2 = { f: ['v²', 'rg'], c: C.a };
  const Gv = (x, y, th, h) => [x - Math.sin(Ph.rad(th)) * h, y + Math.cos(Ph.rad(th)) * h], fl = (g, q, l, c, al, w = .26, o = {}) => { if (al > .01 && l > .04) Dc.vec(g[0], g[1], l * Math.cos(q), l * Math.sin(q), c, { al, k: al, w, ...o }); };
  /* the tilted force of length n from G and its two parts; th in degrees, c = colour, noms = [force, vertical part, horizontal part] */
  const triangle = (g, th, n, c, noms, e, o = {}) => {
    const q = Ph.rad(th), X = g[0] - n * Math.sin(q), Y = g[1] + n * Math.cos(q), s = o.size || .54, [e1, e2, e3] = e; if (e2 + e3 > .01) { D.ligne([[g[0], Y], [X, Y]], '#8d96a8', .04, Math.max(e2, e3) * .8, { tirets: 1 }); D.ligne([[X, g[1]], [X, Y]], '#8d96a8', .04, Math.max(e2, e3) * .8, { tirets: 1 }); }
    if (e2 > .01) { Dc.vec(g[0], g[1], 0, Y - g[1], c, { al: e2, k: e2, w: .2, tirets: 1 }); lab(noms[1], g[0] + (o.dc ?? 1.15), Y - .1, e2, o.bg || VI.TE, s * .9); } if (e3 > .01) { Dc.vec(g[0], g[1], X - g[0], 0, C.F, { al: e3, k: e3, w: .22, tirets: 1 }); lab(noms[2], X - (o.ds ?? 1.15), g[1] - (o.dy ?? 0), e3, VI.RO, s * .9); }
    if (e1 > .01) { Dc.vec(g[0], g[1], X - g[0], Y - g[1], c, { al: e1, k: e1, w: .3 }); lab(noms[0], X - (o.dn ?? .5), Y + .3, e1, o.bg || VI.TE, s); } return [X, Y];
  };
  const poids = (g, l, al, o = {}) => { if (al < .01) return; Dc.vec(g[0], g[1], 0, -l, C.Fg, { al, k: al, w: .26 }); lab(o.nom || 'mg', g[0] + (o.dx ?? .75), g[1] - l * (o.ou ?? .9), al, VI.VL, o.size || .54); };

  return {
    0(t) {
      const v = D.v, b0 = dbt(0), g = seg(t, T.milton, T.milton + .9), A = v ? [0, L(0, 3.0, g), 10.9, L(8.6, 5.4, g)] : [L(0, -5.6, g), 0, L(18, 12.4, g), 8.1], B = v ? [0, -2.85, 10.9, 5.8] : [6.3, 0, 10.9, 8.1];
      Dc.vue(...A, 1, () => { D.plaque(0, 0, A[2], A[3], '#e9f1fa', 1, 0); const z = v ? .088 : L(.128, .102, g), f = Dy.velodrome(0, 0, z), kz = v ? .34 : .42; [[0, 1.2, '#d8322a'], [6, 1.2, '#1f55e0'], [12, 1.2, '#12884f'], [120, 3.4, '#e8a11c'], [128, 3.4, '#7a4fd6']].forEach(([s, r, c]) => { const [x, y, q] = f(s + 13.9 * .9 * (t - b0), r); Dy.cyclisteHaut(x, y, kz, q, c); }); D.big('Milton', 0, .1, v ? .7 : L(1.0, .8, g), un(t, T.milton), { w: 800, c: '#59607a', note: false }); });
      if (g > .3) Dc.vue(...B, seg(t, T.milton + .5, T.milton + 1.0), () => {
        const w = B[2], h = B[3], z = v ? 1.75 : 2.35, x = v ? .5 : .5, y = v ? -.95 : -1.1, l = v ? 2.9 : 3.7, q = Ph.rad(42); D.plaque(0, 0, w, h, '#f3ead9', 1, 0); const P = Dy.talus(x, y, w, h, 42, { quoi: 'bois', l, terre: '#c9d3e2' }), A0 = P(-l), e = un(t, T.escalier) * (1 - seg(t, T.cinquante - .8, T.cinquante - .4)), r = v ? 1.5 : 1.9;
        if (e > .01) { const S = [[A0[0], A0[1]]], n = v ? 7 : 8, m = (v ? .50 : .56); for (let i = 0; i < n; i++) { const [a, b] = S[S.length - 1]; S.push([a, b + m * .67], [a + m, b + m * .67]); } D.ligne([...S, [S[S.length - 1][0], A0[1]]], '#ffffff', 0, e * .92, { ferme: 1, plein: '#ffffff' }); D.ligne(S, '#1f55e0', .07, e); lab(_('un escalier', 'a staircase'), A0[0] + (v ? 2.3 : 3.0), A0[1] - .1 + (v ? .5 : .55), e, VI.BL, v ? .46 : .5); }
        const ea = un(t, T.angle) * (1 - e); Dy.arc(...A0, r, 0, q, C.a, .08, ea); D.ligne([A0, [A0[0] + r + .4, A0[1]]], '#23222e', .05, ea, { tirets: 1 }); lab('42°', A0[0] + r + (v ? .75 : .85), A0[1] + (v ? .75 : .95), ea, VI.OR, v ? .56 : .66);
        const u = Math.max(0, t - T.ralentis), k = 50 * (1 - seg(t, T.ralentis - .3, T.ralentis + 1.6) * .6), s = -(v ? 1.5 : 2.0) * seg(u, 1.3, 2.6), p = P(s); const ph = t < T.ralentis ? 1.6 * (t - b0) : 1.6 * (T.ralentis - b0) + .5 * (1 - Math.exp(-u)); D.ligne([P(-l), P(l)], '#ffffff', .14, un(t, T.pente) * (1 - seg(t, T.pente + .9, T.pente + 1.3))); Dy.cyclisteDos(...p, z, { rot: VI.equil(k) + .5 * seg(u, 1.5, 2.6), p: ph });
        Dc.ecran(nb(k, 0) + ' km/h', v ? -3.6 : -3.3, h / 2 - (v ? .7 : .85), un(t, T.cinquante), v ? .56 : .66); lab('?', p[0] + (v ? 1.25 : 1.6), p[1] + (v ? 2.5 : 3.3), seg(u, .5, .9), VI.RO, .8);
      });
    },

    1(t) {
      const v = D.v, b0 = dbt(1), g = seg(t, b0 + 1.0, b0 + 1.9), A = v ? [0, L(0, 3.0, g), 10.9, L(8.6, 5.4, g)] : [L(0, -6.9, g), 0, L(16.6, 9.8, g), 8.1], B = v ? [0, -2.85, 10.9, 5.8] : [5.1, 0, 13.6, 8.1];
      Dc.vue(...A, 1, () => {
        const w = A[2], h = A[3], R = v ? 3.6 : 5.0, P = VI.rampe(v ? 2.6 : 2.9, v ? -1.4 : -2.0, R, 8), s0 = 8 - 3.4, sm = 8 + R * PI / 4, s = t < T.centre ? L(s0, sm, 1 - (1 - lin(t, b0 - .2, T.centre)) ** 1.7) : t < T.statique ? sm : sm + (v ? .28 : .4) * (t - T.statique), [x, y, q] = P.V.at(Math.min(s, 8 + R * H2 + 4)); D.plaque(0, 0, w, h, '#a9d18e', 1, 0); for (let i = 0; i < 7; i++) { const X = -w / 2 + .5 + hasard(i + 3) * (w * .42), Y = -h / 2 + .5 + hasard(i * 3 + 1) * (h * .5); D.ball_([X, Y], .26 + .1 * hasard(i), '#5f9f63', 1); D.ball_([X - .06, Y + .06], .16, '#7db77c', 1); }
        Dy.route(P, v ? 1.5 : 1.9); const e = un(t, T.centre), f = un(t, T.frott); D.ligne([P.c, [x, y]], C.a, .06, e, { tirets: 1 }); D.ball_(P.c, .12, C.a, e); lab(_('centre', 'centre'), P.c[0], P.c[1] - .55, e, VI.OR, v ? .48 : .54); Dy.auto(x, y, v ? .36 : .46, q, { c: '#d8322a' }); const d = Math.atan2(P.c[1] - y, P.c[0] - x), arc = 1 - seg(s, 8 + R * H2 - .4, 8 + R * H2 + .1); fl([x, y], d, v ? 1.5 : 2.0, C.Ff, f * arc, .3); lab('F\u20d7~f~', ...Dy.pt(...Dy.pt(x, y, v ? 1.5 : 2.0, d), .62, d + H2), f * arc, VI.BR, v ? .5 : .56);
      });
      if (g > .3) Dc.vue(...B, seg(t, b0 + 1.4, b0 + 1.9), () => {
        const w = B[2], h = B[3], z = v ? 1.55 : 2.25, x = v ? -1.4 : 0, y = v ? -1.35 : -1.2, k = v ? 1.75 : 2.2; Dc.ciel('jour', 1, { y }); Dy.talus(x, y, w, h, 0, { l: v ? 3.6 : 5.0 }); Dy.autoDos(x, y, z, {}); const G = [x, y + .6 * z], e = un(t, T.vertical), f = un(t, T.frott); D.big(_('vue de derrière', 'seen from behind'), x, h / 2 - .5, v ? .46 : .52, 1, { w: 650, c: '#3b4256', note: false });
        fl(G, H2, k, C.FN, e, .3); lab('F\u20d7~N~', G[0] + .75, G[1] + k * .85, e, VI.TE, .54); poids(G, k, e, { nom: 'F\u20d7~g~' }); const y1 = y + .1; fl([x, y1], PI, k * .9, C.Ff, f, .32); lab('F\u20d7~f~', x - k * .9 - .65, y1, f, VI.BR, .54); lab(_('vers le centre', 'to the centre'), v ? -3.5 : -4.7, v ? .75 : .6, un(t, T.centre), VI.OR, v ? .44 : .5); D.arrow(v ? -2.4 : -3.6, v ? .2 : 0, v ? -4.6 : -5.9, v ? .2 : 0, un(t, T.centre), C.a, .14);
        const ee = un(t, T.eq); if (v) { D.plaque(3.5, .5, 3.3, 1.9, '#ffffff', ee, .2); Dc.eq([FF, ' = ', F2], 3.5, .5, .72, ee); } else { D.plaque(4.4, 2.35, 4.2, 2.1, '#ffffff', ee, .2); Dc.eq([FF, ' = ', F2], 4.4, 2.35, .85, ee); }
      });
    },

    2(t) {
      const v = D.v, b0 = dbt(2), b1 = dbt(2, 1), b2 = dbt(2, 2), f1 = 1 - seg(t, b1 - .4, b1), f2 = seg(t, b1, b1 + .4) * (1 - seg(t, b2 - .4, b2)), f3 = seg(t, b2, b2 + .4), c = cadre(1);
      if (f1 > .01) D.groupe(f1, () => {
        Dc.vue(c.cx, c.cy, c.w, c.h, 1, () => {
          const R = v ? 4.6 : 6.6, P = VI.rampe(v ? 3.2 : 3.6, v ? -2.2 : -3.0, R, 9), P2 = VI.rampe(v ? 4.0 : 4.65, v ? -2.2 : -3.0, R + (v ? .8 : 1.05), 9), P3 = VI.rampe(v ? 3.6 : 4.12, v ? -2.2 : -3.0, R + (v ? .4 : .52), 9), w = (t - b0 + .3) * (v ? .95 : 1.25), z = v ? .34 : .46; D.plaque(0, 0, c.w, c.h, '#a9d18e', 1, 0); Dy.route(P3, v ? 1.9 : 2.5); const p1 = P.V.at(5.4 + w), p2 = P2.V.at(5.0 + w * (R + (v ? .8 : 1.05)) / R); Dy.camionHaut(p2[0], p2[1], z, p2[2], P2.V, 5.0 + w * (R + (v ? .8 : 1.05)) / R); Dy.auto(p1[0], p1[1], z, p1[2], { c: '#d8322a' });
          const e = un(t, T.masse - .8); lab('1200 kg', P.c[0] + (v ? 1.7 : 2.2), P.c[1] + (v ? 1.35 : 2.0), e, '#ffffff', v ? .5 : .58); lab('12\u00a0000 kg', P.c[0] + (v ? 1.7 : 2.2), P.c[1] + (v ? .55 : 1.0), e, '#ffffff', v ? .5 : .58); lab(_('même vitesse maximale', 'same maximum speed'), P.c[0] + (v ? 1.4 : 1.9), P.c[1] - (v ? .4 : .2), un(t, T.vmax + .5), VI.BL, v ? .46 : .54);
        });
        const m = seg(t, T.masse - .1, T.masse + .5), M = { x: 'm', k: m, c: '#e2432a' }, S = v ? .62 : .72; Ph.feuille(c.X, c.Y, c.fw, c.fh, [[[FF, ' ≤ ', K('μ~s~mg', C.Ff)], un(t, T.max), S], [[{ f: [[M, 'v²'], 'r'] }, ' = μ~s~', M, 'g'], un(t, T.max + 1.2), S, .1], [[K('v = √(μ~s~rg)', C.v)], un(t, T.vmax), S * 1.3, .1]], { e: v ? .24 : .4, al: 1 });
      });
      if (f2 > .01) D.groupe(f2, () => {
        const Q = v ? [[0, 3.88], [0, 0], [0, -3.88]] : [[-7.95, 0], [0, 0], [7.95, 0]], w = v ? 10.9 : 7.7, h = v ? 3.65 : 8.1, N = [[_('asphalte', 'asphalt'), 80, 'μ~s~ = 1' + _(',', '.') + '0', T.sec, '#59607a', '#a9d18e'], [_('neige', 'snow'), 50, 'μ~s~ = 0' + _(',', '.') + '40', T.neige, '#f4f8fd', '#dfe9f5'], [_('glace', 'ice'), 25, 'μ~s~ = 0' + _(',', '.') + '10', T.glace, '#a9d6f2', '#dfe9f5']];
        Q.forEach((q, i) => Dc.vue(...q, w, h, 1, () => { const [nom, vit, mu, tm, cr, cs] = N[i], R = v ? 2.6 : 4.4, P = VI.rampe(v ? -1.4 : 2.9, v ? -1.5 : -2.6, R, 7), e = un(t, tm), pr = ((t - b1) * vit / 3.6 * (v ? .034 : .055)) % (7 + R * H2 + 5) , s = 7 - 3 + pr, p = P.V.at(s); D.plaque(0, 0, w, h, cs, 1, 0); Dy.route(P, v ? .95 : 1.35, 1, i ? { c: cr, bord: i === 1 ? '#c4d3e6' : '#e8f5fd' } : {}); Dy.auto(p[0], p[1], v ? .26 : .36, p[2], { c: '#d8322a' });
          const xl = v ? 2.9 : -1.0, yl = v ? .35 : -.65; D.big(nom, xl, yl + (v ? .85 : 1.15), v ? .56 : .62, 1, { w: 700, c: '#3b4256', note: false }); D.big(vit + ' km/h', xl, yl, v ? .8 : .95, e, { w: 800, c: C.v, note: false }); D.big(mu, xl, yl - (v ? .95 : 1.05), v ? .48 : .54, 1, { w: 650, c: C.Ff, note: false }); if (i === 0) { const eb = un(t, T.bretelle); D.ball_(P.c, .09, '#23222e', eb); D.ligne([P.c, Dy.pt(...P.c, R, 0)], '#23222e', .05, eb, { tirets: 1 }); lab('50 m', ...Dy.pt(...P.c, R * .42, 0), eb, '#ffffff', v ? .4 : .46); } }));
      });
      if (f3 > .01) D.groupe(f3, () => {
        const w = v ? 10.9 : 20, h = v ? 9.6 : 8.1, z = v ? .105 : .105, k = v ? 2.9 : 2.9; Dc.vue(0, 0, w, h, 1, () => {
          D.plaque(0, 0, w, h, '#dfe9f5', 1, 0); const R = 50 * z, x0 = v ? 2.2 : 3.2, y0 = v ? -1.6 : -2.7, P = VI.rampe(x0, y0, R, 7); for (let i = 0; i < 9; i++) Dc.sapin(-w / 2 + .8 + hasard(i + 2) * w * .32, -h / 2 + .3 + hasard(i * 2 + 5) * h * .5, .2 + .08 * hasard(i), {}); Dy.route(P, 9.5 * z, 1, { c: '#a9d6f2', bord: '#e8f5fd' });
          const vit = 11.1, m = 5.0, tg = T.glissent - .5, R2 = 126 * z, u = (t - tg) * 1.0, vu = vit * z * .55; let p; const trace = []; const pos = s => s < 0 ? [x0, y0 + s, H2] : [x0 - R2 + R2 * Math.cos(s / R2), y0 + R2 * Math.sin(s / R2), H2 + s / R2]; const sl = u < 0 ? u * vu : u < 5 ? u * vu : 5 * vu + vu * 1.2 * (1 - Math.exp(-(u - 5) / 1.2)); p = pos(sl); const yaw = Math.max(0, Math.min(.55, sl * .11));
          const A = []; for (let i = 0; i <= 30; i++) A.push(pos(Math.max(0, sl) * i / 30)); for (const s of [-1, 1]) D.ligne(A.map(([X, Y, q]) => [X + Math.sin(q) * s * .8 * z * k * .5, Y - Math.cos(q) * s * .8 * z * k * .5]), '#6d8fae', .06, sl > 0 ? .9 : 0); Dy.auto(p[0], p[1], z * k, p[2] + yaw, { c: '#d8322a', frein: 1 });
          const ec = un(t, tg + .6), pc = Math.atan2(y0 - p[1], x0 - R - p[0]), on = 1 - seg(t, T.droit - .2, T.droit + .2); fl(p, pc, v ? .9 : 1.0, C.Ff, ec * on, .28); lab('F~f~', ...Dy.pt(...Dy.pt(...p, v ? .9 : 1.0, pc), .55, pc + H2), ec * on, VI.BR, .5); Dc.vec(p[0], p[1] - .32, Math.cos(pc) * 2.5, Math.sin(pc) * 2.5, C.F, { al: ec * on * .9, w: .14, tirets: 1 }); lab(_('force nécessaire', 'force needed'), p[0] + Math.cos(pc) * 2.5 - (v ? .4 : 1.3), p[1] - 1.0 + Math.sin(pc) * 2.5, ec * on, VI.RO, v ? .44 : .5);
          Dc.ecran('40 km/h', v ? -3.5 : -7.6, h / 2 - (v ? .8 : .95), 1, v ? .6 : .72); lab(_('presque tout droit', 'almost straight'), v ? p[0] - 1.6 : p[0] + 2.7, p[1] + (v ? 1.2 : .2), un(t, T.droit), '#ffffff', v ? .5 : .56);
        });
      });
    },

    3(t) {
      const v = D.v, w = v ? 10.9 : 18, h = v ? 9.6 : 8.1, th = 25 * ez(lin(t, T.penche - .1, T.penche + 1.8)), z = v ? 2.05 : 2.35, x = v ? 1.0 : 1.4, y = v ? -1.3 : -1.55, k = v ? 2.5 : 2.6, gl = un(t, T.verglas);
      Dc.vue(0, 0, w, h, 1, () => {
        Dc.ciel('jour', 1, { y: -2 }); const P = Dy.talus(x, y, w, h, th, { l: v ? 3.2 : 3.9, g: gl }), q = Ph.rad(th), e4 = un(t, T.angle3) * (1 - seg(t, T.sin - .6, T.sin - .1)); D.groupe(1 - .72 * e4, () => Dy.autoDos(x, y, z, { rot: q })); const G = Gv(x, y, th, .6 * z), n = k / Math.cos(q), e1 = un(t, dbt(3) + .5), e2 = un(t, T.sin); poids(G, k, e1, { ou: .92 });
        const ec = un(t, T.centre3), ax = v ? -4.6 : -7.4; D.ligne([[G[0] - (v ? 2.6 : 3.1), G[1]], [ax + .3, G[1]]], C.a, .06, ec, { tirets: 1 }); D.ball_([ax + .15, G[1]], .13, C.a, ec); lab(_('centre', 'centre'), ax + (v ? .35 : .3), G[1] + .6, ec, VI.OR, .5);
        triangle(G, th, n, C.FN, ['F\u20d7~N~', 'F~N~ cos θ', 'F~N~ sin θ'], [e1, un(t, T.sin + .5), e2], { ds: v ? .2 : 1.2, dy: v ? .62 : 0, dc: 1.35 });
        if (e4 > .01) { const p = P(0, .02), m = .62, u = [Math.cos(q), Math.sin(q)], nn = [-Math.sin(q), Math.cos(q)], A = [p[0] + u[0] * m, p[1] + u[1] * m], B = [A[0] + nn[0] * m, A[1] + nn[1] * m], E = [p[0] + nn[0] * m, p[1] + nn[1] * m]; D.ligne([p, G], C.FN, .08, e4, { tirets: 1 }); D.ligne([A, B, E], '#23222e', .09, e4); lab('90°', B[0] + .85, B[1] + .35, e4, '#ffffff', .56); }
        const e5 = un(t, T.horizontal), ya = v ? 3.0 : 2.9, xa = v ? -3.4 : -4.2; D.arrow(xa + 1.1, ya, xa - 1.1, ya, e5, C.a, .28); lab('a\u20d7', xa, ya + .65, e5, VI.OR, .56); const e6 = un(t, T.pente3), yb = v ? 1.55 : 1.45; if (e6 > .01) { D.groupe(e6 * .65, () => D.arrow(xa + 1.0 * Math.cos(q), yb + 1.0 * Math.sin(q), xa - 1.0 * Math.cos(q), yb - 1.0 * Math.sin(q), 1, C.a, .24)); D.croix(xa, yb, .5, e6); }
      });
    },

    4(t) {
      const v = D.v, c = cadre(1), b1 = dbt(4, 1), b2 = dbt(4, 2), e2 = seg(t, T.chaises - .3, T.chaises + .1) * (1 - seg(t, b2 - .3, b2 + .1)), e3 = seg(t, b2 + .1, b2 + .5), e1 = 1 - seg(t, T.chaises - .6, T.chaises - .3);
      Dc.vue(c.cx, c.cy, c.w, c.h, 1, () => {
        const w = c.w, h = c.h; Dc.ciel('jour', 1, { y: -h / 2 });
        if (e1 > .01) D.groupe(e1, () => { Dc.ciel('jour', 1, { y: -2 }); const th = 25, z = v ? 1.5 : 2.1, x = v ? 1.2 : 1.1, y = v ? -1.05 : -1.5, k = v ? 1.85 : 2.45, G = Gv(x, y, th, .6 * z); Dy.talus(x, y, w, h, th, { l: v ? 2.7 : 3.6, g: 1 }); Dy.autoDos(x, y, z, { rot: Ph.rad(th) }); poids(G, k, 1, { ou: .9 }); triangle(G, th, k / Math.cos(Ph.rad(th)), C.FN, ['F\u20d7~N~', 'F~N~ cos θ', 'F~N~ sin θ'], [1, .35 + .65 * un(t, T.cos4), .35 + .65 * un(t, T.sin4)], { ds: 1.2, dc: 1.3, size: v ? .48 : .54 }); });
        if (e2 > .01) D.groupe(e2, () => { Dc.ciel('jour', 1, { y: -h / 2 }); const th = 25, q = Ph.rad(th), z = v ? 1.9 : 2.75, k = v ? 1.75 : 2.3, X = v ? 1.1 : 1.0, Y = v ? 1.35 : 1.95, l = v ? 2.6 : 3.2, P0 = [X - l * Math.sin(q), Y + l * Math.cos(q)]; D.ligne([P0, [X, Y]], '#59607a', .06, 1); D.plaque(P0[0] - 1.6, P0[1] + .15, 3.8, .3, '#d8322a', 1, .1); Dy.siege(X, Y, z, { rot: -q * -1, qui: 3, sens: -1, k: 1 }); const G = [X + .75 * z * Math.sin(q), Y - .9 * z]; poids(G, k * .9, 1, { ou: .9 }); triangle(G, th, k * .9 / Math.cos(q), C.T, ['T\u20d7', 'T cos θ', 'T sin θ'], [1, 1, 1], { ds: 1.0, dc: 1.15, size: v ? .48 : .54, bg: VI.GO }); });
        if (e3 > .01) D.groupe(e3, () => { D.plaque(0, 0, w, h, '#f3ead9', 1, 0); const th = 42, z = v ? 1.75 : 2.3, x = v ? .7 : .7, y = v ? -1.0 : -1.2, k = v ? 1.65 : 2.05, G = Gv(x, y, th, 1.0 * z); Dy.talus(x, y, w, h, th, { quoi: 'bois', l: v ? 2.8 : 3.8, terre: '#c9d3e2' }); Dy.cyclisteDos(x, y, z, { rot: Ph.rad(th), p: 1.6 * (t - b2) }); poids(G, k, 1, { ou: .9 }); triangle(G, th, k / Math.cos(Ph.rad(th)), C.FN, ['F\u20d7~N~', '', ''], [1, 0, 0]); Dc.ecran('50 km/h', v ? 3.6 : 4.1, h / 2 - (v ? .7 : .85), un(t, T.cinquante4), v ? .56 : .68); lab(_('frottement : 0', 'friction: 0'), x + (v ? 2.4 : 2.9), y - (v ? 1.05 : 1.1), un(t, T.rien), VI.BR, v ? .5 : .56); });
      });
      const S = v ? .56 : .64; Ph.feuille(c.X, c.Y, c.fw, c.fh, v ? [[[FN, K(' cos θ', C.FN), ' = ', MG], un(t, T.cos4), S], [[FN, K(' sin θ', C.FN), ' = ', F2], un(t, T.sin4), S], [[TA, ' = ', V2], un(t, T.tan), S * 1.15], [[_('√(22 × 9,8 × tan 42°) = 13,9 m/s', '√(22 × 9.8 × tan 42°) = 13.9 m/s')], un(t, T.cinquante4), S * .8]] : [[[FN, K(' cos θ', C.FN), ' = ', MG], un(t, T.cos4), S], [[FN, K(' sin θ', C.FN), ' = ', F2], un(t, T.sin4), S], [[TA, ' = ', V2], un(t, T.tan), S * 1.25, .05], [[_('√(22 × 9,8 × tan 42°) = 13,9 m/s', '√(22 × 9.8 × tan 42°) = 13.9 m/s')], un(t, T.cinquante4), S * .82, .05]], { e: v ? .1 : .22, al: 1 });
    },

    5(t) {
      const v = D.v, c = cadre(1), b1 = dbt(5, 1), b2 = dbt(5, 2), ch = T.decrochent, vit = t < b1 ? L(50, 35, seg(t, T.lent - .4, T.lent + 1.2)) : t < b2 - .3 ? L(35, 24, lin(t, b1, ch + .3)) : L(24, 65, seg(t, b2 + .2, T.rapide + 1.6)), { f, n } = VI.piste(vit), tomb = t < b2 - .1 ? Math.max(0, t - ch) : 0, voile = seg(t, b2 - .5, b2 - .1) * (1 - seg(t, b2, b2 + .4));
      Dc.vue(c.cx, c.cy, c.w, c.h, 1, () => {
        const w = c.w, h = c.h, th = 42, q = Ph.rad(th), z = v ? 1.75 : 2.3, x = v ? .9 : .9, y = v ? -1.0 : -1.2, k = v ? 1.5 : 1.85, l = v ? 2.8 : 3.8; D.plaque(0, 0, w, h, '#f3ead9', 1, 0); const P = Dy.talus(x, y, w, h, th, { quoi: 'bois', l, terre: '#c9d3e2' });
        const gl = (v ? 1.7 : 2.4) * (1 - Math.exp(-tomb * tomb * 1.2)), [X, Y] = P(-gl), rot = VI.equil(vit) + 1.0 * seg(tomb, .1, .9); D.groupe(1 - voile, () => { Dy.cyclisteDos(X, Y, z, { rot, p: 1.6 * (t - dbt(5)) * (tomb ? 0 : 1) }); if (tomb > .15) { for (let i = 0; i < 3; i++) D.ligne([P(-gl + .7 + i * .35, .12 + .1 * i), P(-gl + 1.3 + i * .4, .12 + .1 * i)], C.F, .06, .8); }
          const e = 1 - seg(tomb, 0, .3), G = Gv(X, Y, rot * 180 / PI, 1.0 * z); poids(G, k, e, { ou: .85, dx: -.75, size: v ? .48 : .54 }); triangle(G, th, k * n, C.FN, ['F\u20d7~N~', '', ''], [e, 0, 0], { size: v ? .48 : .54 }); const o = P(0, .02), fs = Math.abs(f) * k * 2.4, ef = e * seg(Math.abs(f), .06, .16), s = f < 0 ? 1 : -1, d = f < 0 ? q : q + PI; fl(P(s * .25, .03), d, fs, C.Ff, ef, .32); lab('F\u20d7~f~', ...(s > 0 ? P(.25 + fs + .1, v ? -.62 : -.7) : P(-fs * .5, v ? -.75 : -.85)), ef, VI.BR, v ? .5 : .56); });
        Dc.ecran(nb(vit, 0) + ' km/h', v ? 3.6 : 4.1, h / 2 - (v ? .7 : .85), 1, v ? .56 : .68);
      });
      D.groupe(1, () => { Dc.vue(c.X, c.Y, c.fw, c.fh, 1, () => {
        const w = c.fw, h = c.fh; D.plaque(0, 0, w, h, '#ffffff', 1, 0); const xb = v ? -2.6 : -2.4, y0 = -h / 2 + (v ? .5 : .65), H = h - (v ? 1.0 : 1.3), Y = q => y0 + H * (q - 10) / 82, bar = (a, b, col) => D.plaque(xb, (Y(a) + Y(b)) / 2, v ? .7 : .85, Y(b) - Y(a), col, 1, 0), s = v ? .42 : .48, tx = (m, q, al, col, wt = 700) => D.big(m, xb + (v ? .65 : .8), Y(q), s, al, { al: 'left', w: wt, c: col, note: false }); bar(10, 28.6, '#f3b3ad'); bar(28.6, 50, '#d9b79d'); bar(50, 82.4, '#c08a66'); bar(82.4, 92, '#f3b3ad'); for (const q of [28.6, 50, 82.4]) D.ligne([[xb - .5, Y(q)], [xb + .5, Y(q)]], '#23222e', .05, 1);
        const a1 = un(t, T.haut), a2 = un(t, T.vingtneuf), a3 = un(t, T.bas5); tx(_('50 km/h : frottement nul', '50 km/h: no friction'), 50, 1, C.d, 800); tx(_('frottement vers le haut', 'friction up the slope'), 39, a1, C.Ff); tx('29 km/h', 28.6, a2, C.F, 800); tx(_('chute', 'fall'), 19, un(t, ch), C.F); tx(_('frottement vers le bas', 'friction down the slope'), 66, a3, C.Ff); tx('82 km/h', 82.4, un(t, T.bas5 + .8), C.F, 800);
        const yv = Y(vit), xp = xb - (v ? .45 : .55); D.ligne([[xp, yv], [xp - .38, yv + .22], [xp - .38, yv - .22]], C.v, 0, 1, { ferme: 1, plein: C.v }); D.big(nb(vit, 0), xp - (v ? .85 : .95), yv, v ? .5 : .56, 1, { w: 800, c: C.v, note: false });
      }); });
    },

    6(t) {
      const v = D.v, c = cadre(1), b1 = dbt(6, 1), b2 = dbt(6, 2), f = seg(t, b2 - .4, b2 + .1), th = 3.43;
      Dc.vue(c.cx, c.cy, c.w, c.h, 1, () => {
        const w = c.w, h = c.h, z = v ? 1.55 : 2.1, x = v ? .4 : .4, y = v ? -1.1 : -1.4, k = v ? 1.75 : 2.3;
        if (f < .99) D.groupe(1 - f, () => { Dc.ciel('jour', 1, { y: -2 }); const l = v ? 4.2 : 5.2, P = Dy.talus(x, y, w, h, th, { l }), A = P(-l + .3), e = un(t, T.six); Dy.autoDos(x, y, z, { rot: Ph.rad(th) }); D.ligne([A, [x + l * .98, A[1]]], '#ffffff', .06, e, { tirets: 1 }); D.arrow(x + l * .9, A[1] - .02, x + l * .9, P(l * .9)[1], 0, '#ffffff', .06); lab('3' + _(',', '.') + '4°', x + l * .55, A[1] - (v ? .32 : .42), e, '#ffffff', v ? .48 : .54); lab('6' + _(' %', '%'), v ? -3.6 : -4.2, h / 2 - .8, e, VI.OR, v ? .7 : .84); const e1 = un(t, T.cent); Dc.ecran('100 km/h', v ? 2.9 : 3.6, h / 2 - (v ? .7 : .85), e1, v ? .54 : .66); const o = P(0, .06), e2 = un(t, T.tiers), e3 = un(t, T.pneus), G = Gv(x, y, th, .6 * z); fl(G, PI, k * .5, C.FN, e2, .3); lab(_('la pente', 'the slope'), G[0] - k * .5 - (v ? 1.15 : 1.35), G[1], e2, VI.TE, v ? .46 : .52); fl(o, PI, k, C.Ff, e3, .3); lab(_('les pneus', 'the tires'), o[0] - k - (v ? 1.15 : 1.4), o[1] + .1, e3, VI.BR, v ? .46 : .52); });
        if (f > .01) D.groupe(f, () => { D.plaque(0, 0, w, h, '#dbe8f6', 1, 0); const q = 6.84, l = v ? 4.0 : 5.0, u = Math.max(0, t - T.glisserait + .2), s = -Math.min(v ? 2.0 : 2.6, .55 * u * u), P = Dy.talus(x, y, w, h, q, { l, g: 1, terre: '#eef4fb' }), [X, Y] = P(s); Dy.autoDos(X, Y, z, { rot: Ph.rad(q), frein: 1, c: '#1f55e0' }); for (let i = 0; i < 34; i++) { const a = hasard(i + 1) * w - w / 2, b = h / 2 - ((hasard(i * 7 + 2) * h + t * (.5 + .4 * hasard(i))) % h); D.ball_([a, b], .05 + .03 * hasard(i + 5), '#ffffff', .95); } lab('0 km/h', v ? 2.9 : 3.6, h / 2 - .8, 1, '#ffffff', v ? .56 : .64); lab(_('pente de 12 %', '12% slope'), v ? -2.6 : -3.6, h / 2 - .8, 1, VI.OR, v ? .5 : .58); const e = un(t, T.glisserait); D.arrow(X - 1.2 * z, Y + .5 * z, X - 1.2 * z - 1.2, Y + .5 * z - .14, e, C.F, .28); });
      });
      Dc.vue(c.X, c.Y, c.fw, c.fh, 1, () => {
        const w = c.fw, h = c.fh; D.plaque(0, 0, w, h, '#ffffff', 1, 0); if (f < .99) D.groupe(1 - f, () => { const W = w - 1.6, x0 = -W / 2, hb = v ? .95 : 1.15, y1 = v ? .85 : 1.0, e1 = un(t, T.cent + .5), e2 = seg(t, T.tiers - .2, T.tiers + .5), e3 = seg(t, T.pneus - .2, T.pneus + .5); const e0 = un(t, T.six + .3) * (1 - seg(t, b1 - .3, b1)); if (e0 > .01) { const a = v ? 7.0 : 7.4, x1 = -a / 2 - .5, y0 = v ? -.1 : -.2; D.ligne([[x1, y0], [x1 + a, y0], [x1 + a, y0 + a * .06]], C.a, 0, e0, { ferme: 1, plein: '#ffb98a' }); D.ligne([[x1, y0], [x1 + a, y0 + a * .06]], '#59607a', .12, e0); D.big('1 m', x1 + a / 2, y0 - .6, .56, e0, { w: 750, c: '#3b4256', note: false }); D.big('6 cm', x1 + a + .85, y0 + a * .03, .56, e0, { w: 750, c: C.a, note: false }); } D.big(_('force vers le centre', 'force towards the centre'), 0, y1 + hb / 2 + .5, v ? .46 : .52, e1, { w: 650, c: '#59607a', note: false }); D.plaque(0, y1, W, hb, C.F, e1, 0); D.big('mv² ÷ r', 0, y1, .56, e1, { w: 800, c: '#ffffff', note: false }); const y2 = y1 - hb - .12, a = W * .335; D.plaque(x0 + a * e2 / 2, y2, a * e2, hb, C.FN, 1, 0); D.big(_('pente', 'slope'), x0 + a / 2, y2, .5, seg(e2, .7, 1), { w: 800, c: '#ffffff', note: false }); D.plaque(x0 + a + (W - a) * e3 / 2, y2, (W - a) * e3, hb, C.Ff, 1, 0); D.big(_('frottement', 'friction'), x0 + a + (W - a) / 2, y2, .5, seg(e3, .7, 1), { w: 800, c: '#ffffff', note: false }); });
        if (f > .01) D.groupe(f, () => { const S = v ? .62 : .72; Dc.eq([TA, _(' = 0,12', ' = 0.12')], 0, v ? 1.35 : 1.75, S, un(t, T.glace6 + .3)); Dc.eq([K('μ~s~', C.Ff), _(' = 0,10', ' = 0.10')], 0, v ? .2 : .35, S, un(t, T.glace6 + .9)); D.big(_('le frottement ne suffit pas', 'friction is not enough'), 0, v ? -1.1 : -1.35, v ? .52 : .58, un(t, T.glisserait), { w: 800, c: C.F, note: false }); });
      });
    },

    7(t) {
      const v = D.v, b0 = dbt(7), b1 = dbt(7, 1), f = seg(t, b1 - .4, b1 + .1), th = 30 * ez(lin(t, T.incline - .2, T.incline + 1.4)), avion = (x, y, z, k, th, e, o = {}) => { const q = Ph.rad(th); Dy.cessnaDos(x, y, z, q); const G = [x, y + .2 * z]; poids(G, k, e[0], { ou: .92, size: o.size }); return triangle(G, th, k / Math.cos(q), C.Fa, ['L\u20d7', 'L cos θ', 'L sin θ'], [e[0], e[1], e[2]], { bg: VI.PO, ds: 1.05, dc: 1.15, ...o }); };
      if (f < .99) D.groupe(1 - f, () => Dc.vue(0, 0, v ? 10.9 : 18, v ? 9.6 : 8.1, 1, () => {
        const w = v ? 10.9 : 18, h = v ? 9.6 : 8.1; Dc.ciel('jour', 1, { y: -h / 2 }); for (const [X, Y, s] of [[-6.8, -2.4, 1], [5.2, -2.9, 1.3], [7.2, 2.6, .8], [-3.2, 3.1, .9]]) { const u = ((X + .25 * (t - b0) * s + w / 2 + 2) % (w + 4)) - w / 2 - 2; for (const [a, b, r] of [[0, 0, .5], [.55, .1, .42], [-.55, .02, .38], [1.0, -.05, .28]]) D.ball_([u + a * s, Y + b * s], r * s, '#ffffff', .85); }
        const k = v ? 2.5 : 2.5, x = v ? .7 : 1.2, y = v ? .1 : -.2, e = un(t, T.portance), G = [x, y + .2 * (v ? .8 : .95)]; avion(x, y, v ? .8 : .95, k, th, [un(t, b0 + .6), un(t, T.portance + .9), un(t, T.centre7 - .5)], { size: .56, ds: 1.05, dy: 0 }); const ec = un(t, T.centre7), ax = v ? -4.4 : -7.2; D.ligne([[G[0] - k * .58 - 2.0, G[1]], [ax + .3, G[1]]], C.a, .06, ec, { tirets: 1 }); D.ball_([ax + .15, G[1]], .13, C.a, ec); lab(_('centre', 'centre'), ax + .35, G[1] + .6, ec, VI.OR, .5);
      }));
      if (f > .01) D.groupe(f, () => {
        const Q = v ? [[0, 4.05], [0, .75], [0, -2.55]] : [[-7.95, .95], [0, .95], [7.95, .95]], w = v ? 10.9 : 7.7, h = v ? 3.15 : 6.2, k = v ? .86 : 1.75, s = v ? .44 : .54, A = [T.t7, T.n7, T.l7], x = v ? -2.4 : .7;
        Q.forEach((q, i) => Dc.vue(...q, w, h, 1, () => {
          Dc.ciel('jour', 1, { y: -h / 2 }); const e = un(t, A[i]), qq = Ph.rad(30), o = { size: s, ds: v ? 1.0 : 1.05, dc: v ? 1.05 : 1.15 }; if (i === 0) { const z = v ? .95 : 1.75, X = x + (v ? .1 : .2), Y = v ? .75 : 1.75, l = v ? .95 : 1.7, P0 = [X - l * Math.sin(qq), Y + l * Math.cos(qq)]; D.ligne([P0, [X, Y]], '#59607a', .05, 1); D.plaque(P0[0] - 1.0, P0[1] + .12, 2.4, .24, '#d8322a', 1, .08); Dy.siege(X, Y, z, { rot: qq, qui: 3, sens: -1, k: 1 }); const G = [X + .75 * z * Math.sin(qq), Y - .9 * z]; poids(G, k, e, { ou: .9, size: s }); triangle(G, 30, k / Math.cos(qq), C.T, ['T\u20d7', '', 'T sin θ'], [e, 0, e], { ...o, bg: VI.GO }); }
          if (i === 1) { const z = v ? .85 : 1.4, Y = v ? -.75 : -.9, X = x, G = Gv(X, Y, 30, .6 * z); Dy.talus(X, Y, w, h, 30, { l: v ? 1.5 : 2.4 }); Dy.autoDos(X, Y, z, { rot: qq }); poids(G, k, e, { ou: .9, size: s }); triangle(G, 30, k / Math.cos(qq), C.FN, ['F\u20d7~N~', '', 'F~N~ sin θ'], [e, 0, e], { ...o, ds: v ? 1.25 : 1.3 }); }
          if (i === 2) avion(x, v ? -.15 : .35, v ? .40 : .56, k, 30, [e, 0, e], { ...o });
          D.plaque(v ? 3.4 : 0, v ? 0 : -h / 2 + .5, v ? 4.1 : w, v ? h : 1.0, '#ffffff', 1, 0); D.big([_('tension', 'tension'), _('normale', 'normal force'), _('portance', 'lift')][i], v ? 3.4 : 0, v ? 0 : -h / 2 + .5, v ? .56 : .62, e, { w: 800, c: [C.T, C.FN, C.Fa][i], note: false });
        }));
        const e = un(t, T.tan7); D.plaque(0, v ? -5.0 : -3.3, v ? 10.9 : 23.6, v ? 1.5 : 1.75, '#ffffff', e, .25); Dc.eq([TA, ' = ', V2], 0, v ? -5.0 : -3.3, v ? .66 : .78, e);
      });
    },

    bilan(t) {
      const v = D.v, Q = v ? [[0, 2.92], [0, -2.92]] : [[-6.0, 0], [6.0, 0]], w = v ? 10.9 : 11.7, h = v ? 5.6 : 7.6, z = v ? 1.45 : 1.95, k = v ? 1.6 : 2.0;
      Q.forEach((q, i) => Dc.vue(...q, w, h, 1, () => {
        const th = i ? 25 : 0, x = v ? (i ? 1.0 : 1.0) : .9, y = v ? -.75 : -.9, G = Gv(x, y, th, .6 * z), e = un(t, i ? T.incline8 : T.plat), e2 = un(t, i ? T.tan8 : T.vmax8); Dc.ciel('jour', 1, { y: -2 }); Dy.talus(x, y, w, h, th, { l: v ? 2.5 : 3.2 }); Dy.autoDos(x, y, z, { rot: Ph.rad(th), c: i ? '#1f55e0' : '#d8322a' }); poids(G, k, .35 + .65 * e, { ou: .9, size: v ? .46 : .52 });
        if (i) triangle(G, th, k / Math.cos(Ph.rad(th)), C.FN, ['F\u20d7~N~', '', 'F~N~ sin θ'], [.35 + .65 * e, 0, un(t, T.ideale8)], { size: v ? .48 : .54, ds: 1.2 }); else { fl(G, H2, k, C.FN, .35 + .65 * e, .28); lab('F\u20d7~N~', G[0] + .75, G[1] + k * .85, .35 + .65 * e, VI.TE, v ? .46 : .52); fl([x, y + .1], PI, k * 1.05, C.Ff, e, .32); lab('F\u20d7~f~', x - k * 1.05 - .65, y + .1, e, VI.BR, v ? .5 : .56); }
        D.plaque(0, -h / 2 + (v ? .55 : .75), w, v ? 1.1 : 1.5, '#ffffff', e2, 0); if (i) Dc.eq([TA, ' = ', V2], 0, -h / 2 + (v ? .55 : .75), v ? .44 : .60, e2); else D.big('v = √(μ~s~rg)', 0, -h / 2 + (v ? .55 : .75), v ? .60 : .74, e2, { w: 800, c: C.v, note: false });
      }));
    }
  };
}

const PLANCHES = {
  schema: d => Dc.sur(d, () => {
    const C = Dc.C, z = 2.0, th = 25, q = Ph.rad(th), x = 1.1, y = -1.55, G = [x - Math.sin(q) * .6 * z, y + Math.cos(q) * .6 * z], n = 2.4 / Math.cos(q), F = (dx, dy, c, o = {}) => Dc.vec(G[0], G[1], dx, dy, c, { al: 1, w: .26, ...o }); D.plaque(0, 0, 14, 7.6, '#dcecfb', 1, 0); Dy.talus(x, y, 14, 7.6, th, { l: 3.4 }); Dy.autoDos(x, y, z, { rot: q });
    const X = G[0] - n * Math.sin(q), Y = G[1] + n * Math.cos(q); D.ligne([[G[0], Y], [X, Y], [X, G[1]]], '#8d96a8', .04, .9, { tirets: 1 }); D.ligne([[X - .3, G[1]], [-5.4, G[1]]], C.a, .05, 1, { tirets: 1 }); D.ball_([-5.6, G[1]], .13, C.a, 1); F(0, Y - G[1], C.FN, { tirets: 1, w: .2 }); F(X - G[0], 0, C.F, { tirets: 1, w: .22 }); F(X - G[0], Y - G[1], C.FN, { w: .3 }); F(0, -2.4, C.Fg);
  })
};
