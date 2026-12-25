/* half-cells of this lesson: metal, ion, potential in volts, colour of the solution, colour of the ion, electrons */
const POTS = [['Mg', 'Mg²⁺', -2.37, El.SOL.Mg, '#7f93b4', 2], ['Al', 'Al³⁺', -1.66, El.SOL.Al, '#8793a8', 3], ['Zn', 'Zn²⁺', -.76, El.SOL.Zn, '#7486a8', 2], ['Fe', 'Fe²⁺', -.45, El.SOL.Fe, '#5d9440', 2], ['Ni', 'Ni²⁺', -.26, El.SOL.Ni, '#2f9b6b', 2], ['H₂', 'H⁺', 0, El.SOL.H, '#e2574c', 2], ['Cu', 'Cu²⁺', .34, El.SOL.Cu, '#2f86e0', 2], ['Ag', 'Ag⁺', .80, El.SOL.Ag, '#8a93a8', 1]];
const potDe = n => POTS.find(p => p[0] === n), demiPile = (n, o = {}) => { const p = potDe(n), h = n === 'H₂'; return { m: h ? 'Pt' : n, nom: h ? 'Pt' : n, c: p[3], ion: p[1], ci: p[4], ca: h ? '#3f9a4d' : undefined, an: h ? 'Cl⁻' : n === 'Ag' ? 'NO₃⁻' : 'SO₄²⁻', gaz: h ? 1 : 0, inerte: h ? 1 : 0, ...o }; };
/* a cell made of two half-cells of the list; the electrons go to the higher potential */
const pileDe = (t, a, b, o = {}) => { const v = D.v, E = potDe(b)[2] - potDe(a)[2], S = El.cellule({ x: 0, y: v ? -5.3 : -3.9, dx: v ? 2.75 : 3.3, h: v ? 3.9 : 4.0, ym: v ? 1.75 : 3.0, wm: v ? 2.3 : 2.5, t, sens: E < 0 ? -1 : 1, migre: 1, evt: false, valeur: (E < 0 ? '−' : '') + Ch.nombre(Math.abs(E), 2) + ' V', ...o, g: demiPile(a, o.g), d: demiPile(b, o.d) }); for (const [n, k] of [[a, 'g'], [b, 'd']]) if (n === 'H₂') El.cloche(S[k], o.al ?? 1, t, { l: v ? .35 : .9, nom: v ? false : undefined, size: .4 }); return S; };

function creerFilm({ at, SC, _, LG }) {
  const T = {
    a0: at(0, 0, 'a'), b0: at(0, 0, 'b'), prev: at(0, 1, 'prevoir'), table0: at(0, 2, 'table'),
    deux: at(1, 0, 'deux'), alt: at(1, 1, 'alt'), zero: at(1, 1, 'zero'), seule: at(1, 2, 'seule'),
    h: at(2, 0, 'h'), gaz: at(2, 0, 'gaz'), eq2: at(2, 1, 'eq'), zero2: at(2, 2, 'zero'),
    v3: at(3, 0, 'v'), cu3: at(3, 1, 'cu'), pos: at(3, 2, 'pos'),
    v4: at(4, 0, 'v'), autre: at(4, 0, 'autre'), moins: at(4, 1, 'moins'), signe: at(4, 1, 'signe'),
    cond: at(5, 0, 'cond'), haut: at(5, 1, 'haut'), bas: at(5, 2, 'bas'),
    haut6: at(6, 0, 'haut'), cat6: at(6, 0, 'cat'), an6: at(6, 1, 'an'), res: at(6, 2, 'res'), mes: at(6, 2, 'mes'),
    deux7: at(7, 0, 'deux'), pas: at(7, 1, 'pas'), r7: at(7, 1, 'r'), petite: at(7, 2, 'petite'), long: at(7, 2, 'long')
  };
  const dbt = (n, i = 0) => SC[n].beats[i].t0, scene = (t, a, b) => seg(t, a - .1, a + .45) * (b == null ? 1 : 1 - seg(t, b - .35, b + .05)), lab = El.label.bind(El), a_ = (t, m) => seg(t, m - .2, m + .25);
  const V = (x, s = true) => El.volts(x, 2, s) + ' V';

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, al = scene(t, s), b1 = dbt(0, 1), f = seg(t, b1 - .3, b1 + .3), g = seg(t, T.b0 - 1.6, T.b0 - 1.0), H = v ? 3.1 : 3.4;
      const paire = (a, b, x, y, k, val) => { if (k < .01) return; El.cellule({ x, y, dx: v ? 2.3 : 2.5, h: H, ym: y + (v ? 5.5 : 6.0), wm: v ? 2.2 : 2.4, t, al: k, migre: 1, evt: false, ri: .26, g: demiPile(a), d: demiPile(b), valeur: Ch.nombre(val, 2) + ' V' }); };
      paire('Zn', 'Cu', v ? 0 : -5.1, v ? -4.9 : -3.6, al * (v ? 1 - g : 1), 1.10 * a_(t, T.a0 - .3)); paire('Cu', 'Ag', v ? 0 : 5.1, v ? -4.9 : -3.6, al * (v ? g : seg(t, T.b0 - 1.6, T.b0 - 1.0)), .46 * a_(t, T.b0 - .3));
      const q = a_(t, T.prev), y = v ? 4.2 : 1.6; if (v) { lab(g < .5 ? _('zinc et cuivre', 'zinc and copper') : _('cuivre et argent', 'copper and silver'), 0, 3.0, al, '#ffffff', .5); D.big('?', 0, 4.6, 1.5, al * q * (1 - seg(t, T.table0 - .4, T.table0)), { c: '#c98a00' }); lab(_('potentiels standards', 'standard potentials'), 0, 4.5, al * a_(t, T.table0), El.OR, .6); } else { D.big('?', 0, 1.4, 2.0, al * q * (1 - seg(t, T.table0 - .4, T.table0)), { c: '#c98a00' }); lab(_('potentiels|standards', 'standard|potentials'), 0, 1.3, al * a_(t, T.table0), El.OR, .56); }
    },

    1(t) {
      const v = D.v, s = SC[1].t0, b1 = dbt(1, 1), b2 = dbt(1, 2), al = scene(t, s), A = al * (1 - seg(t, b1 - .3, b1 + .1)), B = al * seg(t, b1 - .1, b1 + .4) * (1 - seg(t, b2 - .3, b2 + .1)), C = al * seg(t, b2 - .1, b2 + .4);
      if (A > .01) { const R = pileDe(t, 'Zn', 'Cu', { al: A, marche: .6 }), k = a_(t, T.deux); D.ring(R.fil[0][0], R.fil[0][1] + .1, .36, A * k, GOLD, .1); const e = R.fil[R.fil.length - 1]; D.ring(e[0], e[1] + .1, .36, A * k, GOLD, .1); }
      if (B > .01) { /* stairs, and a ruler whose zero moves: the step stays 3 */
        const x = v ? -.6 : 1.2, y = v ? -4.2 : -3.4, u = v ? .92 : .86, z = 2 * ez(seg(t, T.zero - 1.4, T.zero)) - 0 * 1, n = [0, 2, 5], L_ = v ? 2.9 : 4.0, X0 = x - (v ? 3.6 : 5.4); for (let i = 0; i < 3; i++) { const H = n[i] * u + .8, X = X0 + (i + .5) * L_; D.plaque(X, y + H / 2, L_, H, ['#b9c6de', '#a3b4d3', '#8a9ec4'][i], B, .04); D.plaque(X, y + H - .07, L_, .14, '#e8eefa', B, .03); }
        const xr = X0 - (v ? .9 : 1.3), y0 = y + .8; D.plaque(xr, y0 + 2.7 * u, .62, 7.0 * u + .5, '#ffe9b0', B, .08); for (let k = -2; k <= 6; k++) { const Y = y0 + (k + z) * u; if (Y < y0 - .75 || Y > y0 + 6.05 * u) continue; D.ligne([[xr - .31, Y], [xr - .05, Y]], INK, .045, B); D.big(k < 0 ? '−' + -k : '' + k, xr + .13, Y, k ? .32 : .40, B, { c: k ? INK : '#c2262e', w: 800, note: false }); if (!k) D.ligne([[xr + .35, Y], [X0 + 3 * L_, Y]], '#c2262e', .05, B * .8, { tirets: [.2, .16] }); }
        const xa = X0 + 2.5 * L_, k = a_(t, T.alt); D.ligne([[xa - L_ * .5, y0 + 2 * u], [xa + .35, y0 + 2 * u]], '#12884f', .05, B * k, { tirets: [.16, .12] }); D.arrow(xa, y0 + 2 * u + .05, xa, y0 + 5 * u - .05, B * k, '#12884f', .13); D.arrow(xa, y0 + 5 * u - .05, xa, y0 + 2 * u + .05, B * k, '#12884f', .13); lab(_('différence : 3', 'difference: 3'), v ? xa - 2.9 : xa - 4.3, y0 + 3.6 * u, B * k, El.VERT, .52); lab(_('le zéro est un choix', 'zero is a choice'), v ? 0 : 0, v ? 4.6 : 3.55, B * a_(t, T.zero), El.OR, .5); }
      if (C > .01) { const x = v ? 0 : -2.0, y = v ? -4.6 : -3.9, h = v ? 4.4 : 3.7, w = h * .26, b = El.bornes(x + (v ? 1.9 : 4.6), v ? 3.6 : 2.6, v ? 3.0 : 3.2); El.plaque('Cu', x - .4, y + .4, w, h * 1.15, { al: C, niveau: .5, nom: 'Cu' }); Ch.verre('becher', x, y, h, { al: C, niveau: .62, couleur: El.SOL.Cu, opaque: .5, larg: 1.1 }); const p = [x - .4, y + .4 + h * 1.15 - .1]; El.fil(El.coude([p, [p[0], b[0][1] - .55], [b[0][0], b[0][1] - .55], b[0]], .4), { al: C }); El.voltmetre(x + (v ? 1.9 : 4.6), v ? 3.6 : 2.6, v ? 3.0 : 3.2, '- - -', C); const q = [b[1][0] + (v ? .3 : 1.2), b[1][1] - (v ? 2.2 : 2.6)], bal = .12 * Math.sin(t * 1.6); El.fil(El.coude([b[1], [b[1][0], b[1][1] - 1.0], [q[0] + bal, q[1] + .5], [q[0] + bal, q[1]]], .5), { al: C }); D.ball('#d8322a', q[0] + bal, q[1], .16, C); lab('?', q[0] + bal, q[1] - .7, C * a_(t, T.seule), El.E, .6); }
    },

    2(t) {
      const v = D.v, s = SC[2].t0, al = scene(t, s), x = v ? -.2 : -3.4, y = v ? -5.2 : -3.9, h = v ? 4.6 : 4.7, xe = x - .1, w = h * .24, he = h * 1.2, g = a_(t, T.gaz), S = { xe, w, pied: y + .12 * h, haut: y + .12 * h + he, surf: y + .66 * h, s: -1 };
      El.fil([[xe, S.haut - .1], [xe, S.haut + 1.1]], { al }); El.plaque('Pt', xe, S.pied, w, he, { al, niveau: .5, nom: 'Pt', nomY: .82 }); D.plaque(xe, S.haut - .06, .34, .34, '#2b3040', al, .06);
      Ch.verre('becher', x, y, h, { al, larg: 1.22, niveau: .66, couleur: El.SOL.H, opaque: .55, dans: () => { El.plaque('Pt', xe, S.pied, w, he, { al: al * .7, niveau: .5 }); for (let i = 0; i < 18; i++) { const f = mod(t * .42 + hasard(i + 4), 1), a = i % 2 ? 1 : -1; Ch.bulle(xe + a * (w / 2 + .10 + .16 * hasard(i) + .05 * Math.sin(f * 11 + i)), L(S.pied + .2 + .4 * hasard(i + 9), S.surf, f), .06 + .07 * hasard(i + 2), al * g * bump(f, -.02, 1.02)); } for (let i = 0; i < 5; i++) { const b = Ch.errer(i, t, .13), q = i % 2 ? 1 : -1; Ch.ion(i === 2 || i === 3 ? 'Cl⁻' : 'H⁺', x + q * h * (.34 + .05 * (i % 3)) + b[0], y + h * (.14 + .10 * i) + b[1], .33, al, i === 2 || i === 3 ? '#3f9a4d' : '#e2574c'); } } });
      El.cloche(S, al * L(.35, 1, g), g > .1 ? t : 0, { l: v ? 1.2 : 1.7, nom: _('H₂ à 100 kPa', 'H₂ at 100 kPa').split(v ? ' ' : '§')[0], size: .44 });
      const X = v ? 0 : 5.6; if (!v) { D.nom(_('platine', 'platinum'), 1.0, 3.55, [xe + w * .45, S.haut - .9], { al: al * a_(t, T.h), size: .48 }); D.nom(_('H⁺ à 1 mol/L', 'H⁺ at 1 mol/L'), 1.9, -3.2, [x + h * .42, y + h * .3], { al: al * a_(t, T.h + 1.4), size: .46 }); }
      else { lab(_('platine', 'platinum'), 3.6, 1.35, al * a_(t, T.h), '#ffffff', .44); D.ligne([[2.6, 1.25], [xe + w * .4, .1]], INK, .04, al * a_(t, T.h)); lab(_('H⁺, 1 mol/L', 'H⁺, 1 mol/L'), 3.5, .25, al * a_(t, T.h + 1.4), '#ffffff', .42); }
      El.carte('2 H⁺ + 2 e⁻ ⇌ H₂', X + (v ? 0 : .6), v ? 4.7 : 2.2, v ? 8.2 : 7.4, v ? 1.35 : 1.5, v ? .76 : .78, al * a_(t, T.eq2), { lignes: ['2 H⁺ + 2 e⁻ ⇌ H₂'] }); const z = a_(t, T.zero2); D.big(_('E° = 0,00 V', 'E° = 0.00 V'), X + (v ? 0 : .6), v ? 3.0 : .1, v ? .95 : 1.25, al * z, {}); if (!v) lab(_('par convention', 'by convention'), X + .6, -1.2, al * z, El.OR, .5);
    },

    3(t) { mesure(t, 3, 'Cu'); },
    4(t) { mesure(t, 4, 'Zn'); },

    5(t) {
      const v = D.v, s = SC[5].t0, al = scene(t, s), M = [['F₂', 'F⁻', 2.87, 1], ['Cl₂', 'Cl⁻', 1.36, 1], ['Ag⁺', 'Ag', .80, -1], ['Cu²⁺', 'Cu', .34, 1], ['H⁺', 'H₂', 0, -1], ['Zn²⁺', 'Zn', -.76, 1], ['Al³⁺', 'Al', -1.66, -1], ['Mg²⁺', 'Mg', -2.37, 1], ['Li⁺', 'Li', -3.04, -1]];
      const S = El.echelle({ x: 0, y: v ? -.5 : -.2, h: v ? 8.6 : 6.9, min: -3.2, max: 3, size: v ? .42 : .42, titre: 'E° (V)' }); S.axe(al); const o0 = dbt(5, 0) + .3, ord = [4, 3, 5, 2, 6, 1, 7, 0, 8], h = a_(t, T.haut), b = a_(t, T.bas);
      ord.forEach((i, k) => { const [o, r, E, c] = M[i], q = al * a_(t, o0 + k * .42), f = E > .5 ? h : E < -.5 ? b : 0; S.marque(E, o + ' → ' + r + '  ' + El.volts(E), q, { cote: c, d: v ? .55 : .8, size: v ? .40 : .46, bg: f > .3 ? (E > 0 ? El.RE : El.OX) : '#ffffff' }); });
      if (!v) { const yh = 2.6, yb = -2.7; lab(_('attirent le plus|les électrons', 'attract electrons|the most'), -7.8, yh, al * h, El.RE, .5); D.arrow(-7.8, yh - 2.4, -7.8, yh - .8, al * h, '#1f55e0', .2); lab(_('meilleurs oxydants', 'best oxidizing agents'), 7.4, 2.75, al * h, El.RE, .46); lab(_('donnent le plus|facilement', 'give them away|most easily'), 7.9, yb + .1, al * b, El.OX, .5); D.arrow(7.9, yb + 2.4, 7.9, yb + 1.0, al * b, '#c2262e', .2); lab(_('meilleurs réducteurs', 'best reducing agents'), -7.3, -2.75, al * b, El.OX, .46); }
      else { lab(_('meilleurs|oxydants', 'best oxidizing|agents'), -3.2, 2.9, al * h, El.RE, .42); lab(_('meilleurs|réducteurs', 'best reducing|agents'), 3.6, S.Y(-1.56), al * b, El.OX, .42); }
      lab(_('1 mol/L, 25 °C, 100 kPa', '1 mol/L, 25 °C, 100 kPa'), v ? 0 : -7.4, v ? 5.35 : 3.5, al * a_(t, T.cond) * (v ? 1 : 1 - seg(t, dbt(5, 1) - .3, dbt(5, 1))), El.OR, v ? .42 : .44);
    },

    6(t) {
      const v = D.v, s = SC[6].t0, al = scene(t, s), x = v ? -3.3 : -6.6, S = El.echelle({ x, y: v ? 1.9 : -.3, h: v ? 5.6 : 6.6, min: -1, max: .6, size: .44 }); S.axe(al); const c = a_(t, T.cat6), a = a_(t, T.an6), h = a_(t, T.haut6), r = a_(t, T.res);
      S.marque(.34, 'Cu²⁺ → Cu  ' + V(.34), al, { d: 1.5, size: v ? .44 : .5, bg: c > .3 ? El.RE : '#ffffff' }); S.marque(-.76, 'Zn²⁺ → Zn  ' + V(-.76), al, { d: 1.5, size: v ? .44 : .5, bg: a > .3 ? El.OX : '#ffffff' }); D.land(x, S.Y(.34), seg(t, T.haut6 - .1, T.haut6 + .9), GOLD, 1.2);
      const xl = v ? .9 : -1.8, yc = S.Y(.34) + .95, ya = S.Y(-.76) - .95; lab(_('cathode', 'cathode'), xl, yc, al * c, El.RE, .5); lab(_('anode', 'anode'), xl, ya, al * a, El.OX, .5); S.ecart(-.76, .34, V(1.10, false), al * r, { x: x + (v ? 1.05 : 1.1), size: .5, cote: 1 });
      const X = v ? 0 : 5.0, Y = v ? -2.5 : 2.6; D.big(_('E°pile = E°cathode − E°anode', 'E°cell = E°cathode − E°anode'), X, Y, v ? .56 : .66, al * a, {}); D.big('= ' + Ch.nombre(.34, 2) + ' − (−' + Ch.nombre(.76, 2) + ')', X, Y - (v ? .95 : 1.15), v ? .56 : .66, al * seg(t, dbt(6, 2) - .1, dbt(6, 2) + .4), {}); D.big('= ' + V(1.10, false), X, Y - (v ? 1.95 : 2.35), v ? .74 : .9, al * r, { c: '#0f7a46' });
      const m = a_(t, T.mes); if (!v) El.voltmetre(X, -2.6, 3.0, Ch.nombre(1.10, 2) + ' V', al * m); else D.ring(X, Y - 1.95, .01, 0);
    },

    7(t) {
      const v = D.v, s = SC[7].t0, b2 = dbt(7, 2), al = scene(t, s), A = al * (1 - seg(t, b2 - .3, b2 + .1)), B = al * seg(t, b2 - .1, b2 + .4), d = a_(t, T.deux7), p = a_(t, T.pas), r = a_(t, T.r7);
      if (A > .01) { const X = v ? 0 : -3.4, W = v ? 9.6 : 9.4, z = v ? .68 : .84, XE = v ? 0 : 6.6, y1 = v ? 3.6 : 2.2, y2 = v ? .1 : -.4; El.carte('Cu → Cu²⁺ + 2 e⁻', X, y1, W, 1.7, z, A, { sorte: 'ox', lignes: ['Cu → Cu²⁺ + 2 e⁻'] }); El.carte(d > .5 ? '2 Ag⁺ + 2 e⁻ → 2 Ag' : 'Ag⁺ + e⁻ → Ag', X, y2, W, 1.7, z, A, { sorte: 're', lignes: [d > .5 ? '2 Ag⁺ + 2 e⁻ → 2 Ag' : 'Ag⁺ + e⁻ → Ag'] }); D.land(X, y2, seg(t, T.deux7 - .1, T.deux7 + .9), GOLD, 2.5);
        const e1 = v ? y1 - 1.45 : y1, e2 = v ? y2 - 1.45 : y2; D.big('E° = ' + V(.34), XE, e1, v ? .6 : .72, A, { c: '#c2262e' }); D.big('E° = ' + V(.80), XE - (v ? 1.6 * p : 0), e2, v ? .6 : .72, A, { c: '#1f55e0' }); const xf = v ? 2.7 : XE, yf = v ? e2 : e2 - 1.05; D.big(V(1.60), xf, yf, v ? .5 : .6, A * p, { c: '#8a93a8', note: false }); D.ligne([[xf - 1.15, yf - .18], [xf + 1.15, yf + .18]], '#c2262e', .09, A * p);
        D.big(_('0,80 − 0,34 = 0,46 V', '0.80 − 0.34 = 0.46 V'), v ? 0 : 1.2, v ? -3.6 : -3.2, v ? .74 : .95, A * r, { c: '#0f7a46' }); }
      if (B > .01) { const k = lin(t, b2 + .6, SC[7].t1 - .1), q = a_(t, T.petite), l = a_(t, T.long), Y = v ? -1.2 : -.6; [[v ? -2.6 : -4.8, v ? 5.4 : 5.4, 1, _('grande', 'large')], [v ? 2.9 : 4.6, v ? 3.4 : 3.2, q, _('petite', 'small')]].forEach(([x, h, a, n], i) => { const yb = v ? -3.9 : -3.6; El.pile(x, yb + h / 2, h, B * a, { w: i ? .30 : .46, c: i ? '#c2262e' : '#1f55e0' }); El.voltmetre(x + (v ? 0 : i ? 3.2 : 3.6), v ? 3.6 : 1.4, v ? 2.8 : 2.9, Ch.nombre(1.5, 1) + ' V', B * a); if (!v) lab(n, x + (i ? 3.2 : 3.6), -.6, B * a, '#ffffff', .5); const L_ = v ? 3.6 : 3.4, X = x + (v ? 0 : i ? 3.2 : 3.6), yj = v ? -4.95 : -2.3, u = 1 - (i ? 1 : .22) * k; if (l > .01) { D.plaque(X, yj, L_, .52, '#dfe4ee', B * l * a, .2); D.plaque(X - L_ * (1 - u) / 2, yj, Math.max(.05, L_ * u), .52, i ? '#e0665c' : '#5b86ec', B * l * a, .2); lab(_('reste', 'left'), X, yj - .7, v ? 0 : B * l * a, '#ffffff', .4); } }); }
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, al = scene(t, s), m = (i, x) => at('bilan', i, x), S = El.echelle({ x: v ? 0 : -3.0, y: v ? .9 : -.1, h: v ? 7.2 : 6.6, min: -1, max: 1, size: .44, titre: 'E° (V)' }); S.axe(al); const h = al * a_(t, m(0, 'h')), c = a_(t, m(1, 'c')), a = a_(t, m(1, 'a')); const d = v ? .8 : 1.2, z = v ? .44 : .5; S.marque(0, 'H⁺ → H₂  ' + Ch.nombre(0, 2) + ' V', al, { cote: -1, d, size: z, bg: h > .3 ? El.E : '#ffffff' });
      S.marque(.34, 'Cu²⁺ → Cu  ' + V(.34), al, { d: v ? 1.0 : 2.4, size: z, bg: c > .3 ? El.RE : '#fff' }); S.marque(-.76, 'Zn²⁺ → Zn  ' + V(-.76), al, { d: v ? 1.0 : 2.4, size: z, bg: a > .3 ? El.OX : '#fff' }); S.marque(.80, 'Ag⁺ → Ag  ' + V(.80), al * (1 - .5 * c), { cote: -1, d, size: z }); S.ecart(-.76, .34, V(1.10, false), al * a, { x: v ? .8 : -1.4, size: .5 });
      lab(_('cathode', 'cathode'), v ? 3.0 : 7.5, S.Y(.34) + (v ? .95 : 0), al * c, El.RE, .5); lab(_('anode', 'anode'), v ? 3.0 : 7.5, S.Y(-.76) - (v ? .95 : 0), al * a, El.OX, .5); if (v) D.big(_('E°cathode − E°anode', 'E°cathode − E°anode'), 0, -4.4, .6, al * a);
    }
  };

  /* steps 3 and 4: a metal against hydrogen, and its place on the scale */
  function mesure(t, n, m) {
    const v = D.v, s = SC[n].t0, al = scene(t, s), cu = m === 'Cu', q = a_(t, cu ? T.v3 : T.v4), sg = cu ? T.pos : T.signe, k = a_(t, sg), E = potDe(m)[2], e = a_(t, cu ? T.cu3 - 1.2 : T.autre - .6);
    const R = pileDe(t, 'H₂', m, { al, x: v ? 0 : -3.3, valeur: Ch.nombre(Math.abs(E) * q, 2) + ' V', marche: q, evt: false, bg: cu ? undefined : '#d8322a', bd: cu ? undefined : '#15181f' }), xc = v ? 0 : -3.3, d = cu ? 1 : -1, ya = v ? 1.75 : R.yf + .55;
    if (!v) { for (const z of [-1, 1]) D.arrow(xc + z * 2.6 - d * 1.0, ya, xc + z * 2.6 + d * 1.0, ya, al * e, '#d6a400', .18); if (cu) lab(_('attire mieux', 'pulls harder'), R.d.x + .1, ya + .85, al * a_(t, T.cu3), El.RE, .46); else lab(_('attire moins', 'pulls less'), R.d.x + .1, ya + .85, al * a_(t, T.moins), El.OX, .46); }
    else { for (const z of [-1, 1]) D.arrow(z * 2.9 - d * .7, 1.75, z * 2.9 + d * .7, 1.75, al * e, '#d6a400', .16); }
    const S = El.echelle({ x: v ? -.4 : 6.0, y: v ? 4.05 : -.3, h: v ? 2.3 : 6.4, min: -1, max: 1, size: .42, titre: v ? 0 : undefined }), z = v ? .42 : .48; S.axe(al); S.marque(0, 'H⁺ → H₂  0', al, { cote: -1, d: v ? .5 : .5, size: z, bg: '#ffffff' }); if (!cu) S.marque(.34, 'Cu²⁺ → Cu', al, { d: .5, size: z, bg: '#ffffff' });
    S.marque(E, (cu ? 'Cu²⁺ → Cu  ' : 'Zn²⁺ → Zn  ') + V(E), al * k, { d: .5, size: z, bg: cu ? El.RE : El.OX }); D.land(v ? -.4 : 6.0, S.Y(E), seg(t, sg - .1, sg + .9), GOLD, 1.2);
  }
}
/* the picture of the exercise "name the parts" */
const PLANCHES = { hydrogene: d => Ch.sur(d, () => { const w = D.v; D.v = 0; const x = 0, y = -3.9, h = 4.5, W = 1.1, S = { xe: 0, w: W, pied: y + .5, haut: y + .5 + 5.2, surf: y + .66 * h, s: -1 }; El.fil([[0, S.haut - .1], [0, 3.7]], { al: 1 }); El.plaque('Pt', 0, S.pied, W, 5.2, { niveau: .5 }); Ch.verre('becher', x, y, h, { larg: 1.5, niveau: .66, couleur: '#cfe0f4', opaque: .6, dans: () => { El.plaque('Pt', 0, S.pied, W, 5.2, { al: .7, niveau: .5 }); for (let i = 0; i < 18; i++) { const f = hasard(i + 4), a = i % 2 ? 1 : -1; Ch.bulle(a * (W / 2 + .10 + .16 * hasard(i)), L(S.pied + .2, S.surf, f), .06 + .07 * hasard(i + 2), 1); } for (const [a, b, n] of [[-2.0, .7, 0], [1.9, 1.9, 0], [-1.9, 2.1, 1], [2.1, .8, 1]]) Ch.ion(n ? 'Cl⁻' : 'H⁺', a, y + b, .34, 1, n ? '#3f9a4d' : '#e2574c'); } }); El.cloche(S, 1, 1.3, { l: 2.4, nom: false }); D.v = w; }) };
