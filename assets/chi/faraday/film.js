/* a stopwatch: k = 0 to 1, how far the hand has gone */
const chrono = (x, y, r, k, al, s) => { if (al < .01) return; D.plaque(x, y + r * 1.16, r * .34, r * .32, '#59647e', al, .04); D.ball_([x, y], r * 1.06, '#59647e', al); D.ball_([x, y], r * .92, '#ffffff', al); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; D.ligne([[x + Math.cos(a) * r * .72, y + Math.sin(a) * r * .72], [x + Math.cos(a) * r * .84, y + Math.sin(a) * r * .84]], '#8a94aa', r * .05, al); } const a = Math.PI / 2 - k * 2 * Math.PI; D.ligne([[x, y], [x + Math.cos(a) * r * .68, y + Math.sin(a) * r * .68]], '#c2262e', r * .08, al); D.ball_([x, y], r * .09, '#26304a', al); if (s) D.big(s, x, y - r * 1.55, r * .46, al); };
/* a box of the calculation path */
const etape = (x, y, w, h, haut, bas, al, c) => { if (al < .01) return; D.plaque(x, y - .06, w, h, 'rgba(27,22,51,.12)', al, .16); D.plaque(x, y, w, h, c || '#ffffff', al, .16); D.big(haut, x, y + h * (D.v ? .21 : .19), D.v ? .48 : h * .34, al, { note: false }); D.big(bas, x, y - h * (D.v ? .25 : .24), D.v ? .41 : h * .205, al, { w: 600, note: false, c: '#4a5470' }); };
const MASSE_ = { Ag: 107.87, Cu: 63.55, Zn: 65.38, Al: 26.98, Ni: 58.69 };

function creerFilm({ at, SC, _, LG }) {
  const T = {
    depot: at(0, 0, 'depot'), calc: at(0, 1, 'calc'),
    sec: at(1, 0, 'sec'), cb: at(1, 0, 'cb'), temps: at(1, 1, 'temps'), q: at(1, 1, 'q'),
    f: at(2, 0, 'f'), let_: at(2, 0, 'let'), n: at(2, 1, 'n'),
    ag: at(3, 0, 'ag'), cu: at(3, 1, 'cu'), al: at(3, 1, 'al'), six: at(3, 2, 'six'), trois: at(3, 2, 'trois'), deux: at(3, 2, 'deux'),
    c1: at(4, 0, 'c1'), c2: at(4, 0, 'c2'), c3: at(4, 1, 'c3'), c4: at(4, 1, 'c4'), c5: at(4, 1, 'c5'),
    i: at(5, 0, 'i'), q5: at(5, 1, 'q'), n5: at(5, 1, 'n'), cu5: at(5, 2, 'cu'), m: at(5, 2, 'm'),
    ag6: at(6, 0, 'ag'), inv: at(6, 1, 'inv'), e6: at(6, 1, 'e'), q6: at(6, 1, 'q'), h: at(6, 2, 'h'),
    ka: at(7, 0, 'ka'), t7: at(7, 1, 't'), cent: at(7, 1, 'cent'),
    tb: at('bilan', 0, 'temps'), el: at('bilan', 0, 'el'), atome: at('bilan', 1, 'atome'), masse: at('bilan', 1, 'masse')
  };
  const dbt = (n, i = 0) => SC[n].beats[i].t0, scene = (t, a, b) => seg(t, a - .1, a + .45) * (b == null ? 1 : 1 - seg(t, b - .35, b + .05)), lab = El.label.bind(El), a_ = (t, m) => seg(t, m - .2, m + .25), nb = (v, d) => Ch.nombre(v, d);
  const CUSO4 = { c: '#7db9f0', op: .6 };
  const cuivrage = (t, al, x, d, o = {}) => El.bac({ x, y: D.v ? -2.6 : -3.7, w: D.v ? 8.6 : 8.4, h: D.v ? 4.0 : 4.2, ym: D.v ? 3.9 : 3.0, wm: D.v ? 2.9 : 2.7, t, al, marche: 1, valeur: '2,00 A'.replace(',', LG === 'en' ? '.' : ','), ...CUSO4, g: { m: 'Cu', nom: 'Cu', w: 1.0, ronge: .3 * d }, d: { m: 'Fe', nom: '', w: 1.0, depot: d, cd: 'Cu', grains: 110 }, ions: [{ n: 'Cu²⁺', c: '#2f86e0', s: 1, nb: 4, r: .40 }], ...o });
  const lignes = (L_, X, y0, pas, al, size) => L_.forEach(([s, m, c], i) => D.big(s, X, y0 - i * pas, size, al * m, { al: 'left', c: c || INK, w: c ? 750 : 600 }));

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, al = scene(t, s), d = lin(t, s + .5, T.calc + 3), P = cuivrage(t, al, v ? 0 : -2.8, d, {}); const x = v ? 0 : 6.4, y = v ? -4.4 : .2; D.plaque(x, y, v ? 5.0 : 4.8, v ? 1.7 : 2.0, '#ffffff', al, .2); D.big(t < T.calc ? '? g' : nb(1.19 * lin(t, T.calc - .2, T.calc + 1.4), 2) + ' g', x, y, v ? .95 : 1.15, al, { c: '#b3622a', note: false }); void P;
    },

    1(t) {
      const v = D.v, s = SC[1].t0, al = scene(t, s), y = v ? 1.4 : .9, W = v ? 10.2 : 15.5, x = v ? 0 : -1.6, k = lin(t, T.sec - .4, T.sec + 40), sec = Math.max(0, t - T.sec + .4), S_ = Math.min(10, Math.floor(sec)); D.plaque(x, y, W, 1.5, '#b9c2d3', al, .1); D.plaque(x, y, W, 1.32, '#e8edf6', al, .08); D.plaque(x, y + .45, W, .16, '#ffffff', al * .9, .05);
      for (let i = 0; i < (v ? 9 : 14); i++) { const u = mod(i * 1.13 + (t - s) * 1.13, W - .6), Y = y + (hasard(i * 3 + 1) - .5) * .72; El.e(x - W / 2 + .3 + u, Y, al * cl(Math.min(u, W - .6 - u) / .4), 1.05); }
      D.ring(x, y, 1.1, al * a_(t, T.sec - .5), '#c2262e', .1); D.arrow(x, y + 2.1, x, y + 1.25, al * a_(t, T.sec - .5), '#c2262e', .13); chrono(v ? -2.7 : 8.4, v ? -2.0 : .9, v ? 1.05 : 1.15, k * 4, al * a_(t, T.sec - .3)); lab(_('1 A = 1 C par seconde', '1 A = 1 C per second'), v ? 0 : x, v ? 4.6 : 3.45, al * a_(t, T.cb), El.OR, .56);
      const X = v ? 2.3 : x, Y = v ? -1.9 : -1.4, e = a_(t, dbt(1, 1)); D.big('2 A', X, Y, .62, al * (1 - e) * 0); if (v) { D.big(nb(S_ * 2, 0) + ' C', X, Y, .9, al * a_(t, T.cb) * (1 - e * .0), { c: '#1f55e0' }); } else D.big(_('charge passée', 'charge gone by') + ' : ' + nb(S_ * 2, 0) + ' C', x, -.9, .62, al * a_(t, T.cb + .3) * (1 - e), { c: '#1f55e0' });
      const yq = v ? -4.4 : -1.7; Ch.eq('Q = I × t', v ? 0 : x, yq, v ? 1.0 : 1.35, al * a_(t, T.temps - .3), { lignes: ['Q = I × t'] }); if (!v) { D.big(_('coulombs', 'coulombs'), x - 2.1, yq - 1.25, .46, al * a_(t, T.q), { c: '#4a5470', w: 600 }); D.big(_('ampères', 'amperes'), x + .3, yq - 1.25, .46, al * a_(t, T.q), { c: '#4a5470', w: 600 }); D.big(_('secondes', 'seconds'), x + 2.6, yq - 1.25, .46, al * a_(t, T.q), { c: '#4a5470', w: 600 }); }
    },

    2(t) {
      const v = D.v, s = SC[2].t0, al = scene(t, s), x = v ? 0 : -5.2, y = v ? 1.9 : .1, R = v ? 2.3 : 2.6, k = ez(lin(t, s + .2, s + 2.2)); D.ball_([x, y], R + .12, '#d9c27a', al * .9); D.ball_([x, y], R, '#fff8dd', al); for (let i = 0; i < 130 * k; i++) { const a = i * 2.39996, r = R * .93 * Math.sqrt((i + .5) / 130), j = Ch.errer(i, t, .05); D.ball('E', x + Math.cos(a) * r + j[0], y + Math.sin(a) * r + j[1], .15, al, '−', { ts: 1.7 }); }
      lab(_('1 mole d’électrons', '1 mole of electrons'), x, y - R - .55, al, '#ffffff', .5); const X = v ? 0 : 4.2; D.big(LG === 'en' ? '96,485 C' : '96 485 C', X, v ? -2.4 : 2.1, v ? .95 : 1.25, al * a_(t, T.f), { c: '#b46a00' }); lab(_('constante de Faraday, F', 'Faraday constant, F'), X, v ? -3.4 : .85, al * a_(t, T.let_), El.OR, .5); Ch.eq('n(e⁻) = Q ÷ F', X, v ? -4.75 : -1.6, v ? .85 : 1.15, al * a_(t, T.n - .4), { lignes: ['n(e⁻) = Q ÷ F'] });
    },

    3(t) {
      const v = D.v, s = SC[3].t0, al = scene(t, s), C = [['Ag', 'Ag⁺', 1, T.ag, T.six, 6], ['Cu', 'Cu²⁺', 2, T.cu, T.trois, 3], ['Al', 'Al³⁺', 3, T.al, T.deux, 2]], dx = v ? 3.6 : 6.2, r = v ? .44 : .52, g = a_(t, dbt(3, 2)); if (g < .5 && g > .01) void 0;
      C.forEach(([m, ion, n, tt, tf, N], i) => { const x = (i - 1) * dx, a = al * a_(t, tt - .5), un = a * (1 - g); if (un > .01) { const k = lin(t, tt, tt + 1.6), y = v ? 1.2 : .9, fini = k >= 1; Ch.ion(fini ? m : ion, x, y, r * 1.5, un, !fini && i === 1 ? '#2f86e0' : undefined); for (let j = 0; j < n; j++) { const u = lin(t, tt + .15 + j * .25, tt + .9 + j * .25), X0 = x + (j - (n - 1) / 2) * 1.0; El.e(L(X0, x, ez(u)), L(y + 2.3, y + .5, ez(u)), un * (1 - seg(u, .9, 1)), v ? 1.1 : 1.3); } lab(n + ' e⁻', x, y - 1.6, un, El.OR, .56); D.plaque(x, v ? -2.6 : -2.6, v ? 3.5 : 5.0, 1.0, '#eef1f8', un, .15); D.big(`${ion} + ${n > 1 ? n + ' ' : ''}e⁻ → ${m}`, x, -2.6, v ? .43 : .56, un, { note: false }); }
        if (g > .01) { const G_ = al * g, k = lin(t, dbt(3, 2) + .2, tf + .4), top = v ? 4.6 : 3.4; for (let j = 0; j < 6; j++) { const X0 = x + (j % 3 - 1) * (v ? .75 : .85), Y0 = top - Math.floor(j / 3) * .8, u = ez(cl(k * 1.8 - j * .13)), at_ = Math.floor(j / n), c = at_ % (v ? 2 : 3), Xa = x + (N === 6 ? (at_ % 3 - 1) : at_ - (N - 1) / 2) * (v ? 1.05 : 1.45), Ya = (v ? -.6 : -.2) - (N === 6 ? Math.floor(at_ / 3) * (v ? 1.1 : 1.35) : .5); void c; El.e(L(X0, Xa, u), L(Y0, Ya, u), G_ * (1 - seg(u, .85, 1)), 1.05); }
          for (let j = 0; j < N; j++) { const Xa = x + (N === 6 ? (j % 3 - 1) : j - (N - 1) / 2) * (v ? 1.05 : 1.45), Ya = (v ? -.6 : -.2) - (N === 6 ? Math.floor(j / 3) * (v ? 1.1 : 1.35) : .5), pr = cl(k * 1.8 - ((j + 1) * n - 1) * .13) > .95; Ch.ion(pr ? m : ion, Xa, Ya, r, G_, !pr && i === 1 ? '#2f86e0' : undefined); } lab('6 e⁻', x, top - 1.75, G_ * 0, El.OR, .46); D.big(N + ' ' + m, x, v ? -3.6 : -3.1, v ? .8 : .95, G_ * a_(t, tf), { c: ['#5b6a8a', '#b3622a', '#59647e'][i] }); } });
    },

    4(t) {
      const v = D.v, s = SC[4].t0, al = scene(t, s), E = [[_('I et t', 'I and t'), _('courant et temps', 'current and time'), T.c1, '#fff1cf'], ['Q', _('charge (C)', 'charge (C)'), T.c2, '#ffffff'], ['n(e⁻)', _('moles d’électrons', 'moles of electrons'), T.c3, '#ffffff'], ['n(Cu)', _('moles de métal', 'moles of metal'), T.c4, '#ffffff'], ['m', _('masse (g)', 'mass (g)'), T.c5, '#d8f3e3']], O = ['Q = I × t', '÷ 96 485'.replace(' 4', LG === 'en' ? ',4' : ' 4'), _('÷ 2 (demi-réaction)', '÷ 2 (half-reaction)'), '× 63,55 g/mol'.replace(',', LG === 'en' ? '.' : ',')];
      E.forEach(([a, b, m, c], i) => { const x = v ? 0 : (i - 2) * 4.15, y = v ? 4.6 - i * 2.25 : 1.2 - (i % 2) * 0, al2 = al * a_(t, m - .1); etape(x, y, v ? 5.6 : 3.6, v ? 1.35 : 2.0, a, b, al2, c); if (i < 4) { const k = al * a_(t, E[i + 1][2] - .4); if (v) { D.arrow(-1.0, y - .72, -1.0, y - 1.52, k, '#c2262e', .11); D.big(O[i], -.6, y - 1.12, .42, k, { al: 'left', w: 650, c: '#8a1c22', note: false }); } else { D.arrow(x + 1.75, y, x + 2.42, y, k, '#c2262e', .12); D.big(O[i], x + 2.08, y - (i % 2 ? 2.5 : 1.75), .44, k, { w: 650, c: '#8a1c22' }); } } });
      if (!v) D.big('m = I × t ÷ F ÷ 2 × M', 0, -2.9, .8, al * a_(t, T.c5 + 1.2), { c: '#0f7a46' });
    },

    5(t) {
      const v = D.v, s = SC[5].t0, al = scene(t, s), d = lin(t, T.i - 1, T.m), P = cuivrage(t, al, v ? 0 : -5.4, d, v ? { y: -.6, h: 3.4, ym: 4.7, wm: 2.6, w: 8.0 } : { w: 8.4 }); void P; const X = v ? -4.6 : .6, y0 = v ? -1.7 : 2.9, z = v ? .50 : .62, p = v ? .82 : 1.25;
      lignes([[LG === 'en' ? '30 min = 1800 s' : '30 min = 1800 s', a_(t, T.i)], ['Q = ' + nb(2, 2) + ' × 1800 = 3600 C', a_(t, T.q5)], ['n(e⁻) = 3600 ÷ F = ' + nb(.0373, 4) + ' mol', a_(t, T.n5)], ['n(Cu) = ' + nb(.0373, 4) + ' ÷ 2 = ' + nb(.0187, 4) + ' mol', a_(t, T.cu5)], ['m = ' + nb(.0187, 4) + ' × ' + nb(63.55, 2) + ' = ' + nb(1.19, 2) + ' g', a_(t, T.m), '#0f7a46']], X, y0, p, al, z);
    },

    6(t) {
      const v = D.v, s = SC[6].t0, al = scene(t, s), d = lin(t, T.ag6, T.h + 1), P = El.bac({ x: v ? 0 : -5.4, y: v ? -.6 : -3.7, w: v ? 8.0 : 8.4, h: v ? 3.4 : 4.2, ym: v ? 4.7 : 3.0, wm: v ? 2.6 : 2.7, t, al, marche: 1, valeur: nb(2.5, 2) + ' A', c: '#dfe6f2', g: { m: 'Ag', nom: 'Ag', w: 1.0, ronge: .3 * d }, d: { sans: 1, forme(p, a) { const h = p.haut - p.pied, y = p.pied + h * .32; D.ligne([[p.x, p.haut - .1], [p.x, y + 1.0]], '#7d879c', .10, a); D.ball_([p.x, y], 1.06, melange('#7a5f37', '#76819a', d), a); D.ball_([p.x, y], 1.0, melange('#b08d57', '#c3ccdb', d), a); D.ball_([p.x, y], .76, melange('#8f7043', '#97a2b8', d), a); D.ball_([p.x, y], .71, melange('#c39f69', '#d9e0ea', d), a); D.ligne([[p.x - .42, y + .10], [p.x - .10, y + .46]], '#ffffff', .10, a * (.25 + .7 * d)); } }, ions: [{ n: 'Ag⁺', s: 1, nb: 4, r: .38 }] }); void P; const X = v ? -4.6 : .6, y0 = v ? -1.7 : 2.9, z = v ? .50 : .62, p = v ? .82 : 1.25;
      lignes([['m = ' + nb(10, 1) + ' g', a_(t, T.ag6)], ['n(Ag) = 10,0 ÷ 107,87 = 0,0927 mol'.replace(/,/g, LG === 'en' ? '.' : ','), a_(t, T.inv + .4)], ['n(e⁻) = 0,0927 mol'.replace(',', LG === 'en' ? '.' : ','), a_(t, T.e6)], ['Q = n(e⁻) × F = 8945 C', a_(t, T.q6)], ['t = 8945 ÷ 2,50 = 3578 s'.replace(',', LG === 'en' ? '.' : ','), a_(t, dbt(6, 2) + .8)], [_('environ 1 heure', 'about 1 hour'), a_(t, T.h), '#0f7a46']], X, y0 + (v ? .25 : 0), v ? .74 : 1.12, al, v ? .47 : .60);
    },

    7(t) {
      const v = D.v, s = SC[7].t0, al = scene(t, s), n = a_(t, T.cent), y = v ? -1.4 : -2.2; D.plaque(0, y - .45, 30, .9, '#c4cad6', al, 0); const cuve = (x, z, a, k) => { if (a < .01) return; D.plaque(x, y + .95 * z, 4.6 * z, 1.9 * z, '#6b748a', a, .1); D.plaque(x, y + 1.05 * z, 4.1 * z, 1.5 * z, '#3a3f4c', a, .08); D.plaque(x, y + .62 * z, 4.0 * z, .55 * z, '#d5dbe6', a, .04); D.plaque(x, y + 1.25 * z, 4.0 * z, .75 * z, melange('#ff9a4a', '#ffb870', .5 + .5 * Math.sin(t * 2 + x)), a, .04); for (const q of [-1, 1]) { D.plaque(x + q * .95 * z, y + 1.85 * z, 1.45 * z, 1.1 * z, '#2b2f3a', a, .06); D.plaque(x + q * .95 * z, y + 2.7 * z, .20 * z, .8 * z, '#8a94aa', a, .02); } D.plaque(x, y + 3.05 * z, 4.6 * z, .26 * z, '#b9793f', a, .04); if (k) for (let i = 0; i < 5; i++) { const f = mod(t * .5 + i / 5, 1); El.e(x - 2.2 * z + f * 4.4 * z, y + 3.05 * z, a * bump(f, -.05, 1.05), z); } };
      if (n > .01) { const N = v ? 3 : 5; for (let i = 0; i < N; i++) cuve((i - (N - 1) / 2) * (v ? 3.5 : 4.1), v ? .68 : .80, al * n, 1); } cuve(0, v ? 1.35 : 1.45, al * (1 - n), 1);
      lab(LG === 'en' ? '300,000 A' : '300 000 A', v ? 0 : -6.5, v ? 4.4 : 2.9, al * a_(t, T.ka), El.OR, .66); const f = a_(t, T.t7), X = v ? 0 : 6.8, Y = v ? -3.8 : 2.9; lab(_('2,4 tonnes par jour', '2.4 tonnes a day'), X, Y, al * f, El.VERT, .56);
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, al = scene(t, s), E = [[_('I et t', 'I and t'), _('courant et temps', 'current and time'), T.tb - .6, '#fff1cf'], ['n(e⁻)', _('moles d’électrons', 'moles of electrons'), T.el, '#ffffff'], ['n', _('moles de métal', 'moles of metal'), T.atome, '#ffffff'], ['m', _('masse', 'mass'), T.masse - 1.1, '#d8f3e3']], O = ['÷ F', _('demi-réaction', 'half-reaction'), '× M'];
      E.forEach(([a, b, m, c], i) => { const x = v ? 0 : (i - 1.5) * 4.9, y = v ? 3.7 - i * 2.6 : .4, al2 = al * a_(t, m); etape(x, y, v ? 5.6 : 3.7, v ? 1.5 : 2.1, a, b, al2, c); if (i < 3) { const k = al * a_(t, E[i + 1][2] - .3); if (v) { D.arrow(-1.0, y - .8, -1.0, y - 1.75, k, '#c2262e', .11); D.big(O[i], -.6, y - 1.28, .46, k, { al: 'left', w: 650, c: '#8a1c22', note: false }); } else { D.arrow(x + 1.9, y, x + 3.0, y, k, '#c2262e', .13); D.big(O[i], x + 2.45, y - 1.75, .5, k, { w: 650, c: '#8a1c22' }); } } });
    }
  };
}
