/* an electron pushed uphill or rolling down: the two kinds of cells. (x, y) = foot of the slope, w = width, sens = 1 rolls down to the right, -1 is pushed up from the left */
const pente = (x, y, w, h, t, al, monte) => { if (al < .01) return; const f = i => { const u = cl(i); return u * u * (3 - 2 * u); }, P = []; for (let i = 0; i <= 30; i++) { const u = i / 30; P.push([x - w / 2 + w * u, y + h * (monte ? f((u - .12) / .76) : 1 - f((u - .12) / .76))]); } D.ligne([...P, [x + w / 2, y - .35], [x - w / 2, y - .35]], '#8f98aa', .03, al, { ferme: 1, plein: '#c9d2e2' }); D.ligne(P, '#6b748a', .09, al); const T_ = monte ? 3.6 : 2.6, k = mod(t, T_) / T_, u = monte ? L(.06, .90, ez(cl(k * 1.25))) : L(.05, .95, cl(k * 1.2) ** 2), Y = i => y + h * (monte ? f((i - .12) / .76) : 1 - f((i - .12) / .76)), s = (Y(u + .02) - Y(u - .02)) / (.04 * w), n = Math.hypot(1, s), X = x - w / 2 + w * u, r = .26, a = al * Math.min(1, k * 10, (1 - k) * 10); D.ball(monte ? '#e2902f' : '#2f9e6e', X - s / n * r, Y(u) + r / n, r, a); if (monte) D.arrow(X - s / n * r - 1.15 / n, Y(u) + r / n - 1.15 * s / n, X - s / n * r - .40 / n, Y(u) + r / n - .40 * s / n, a, '#c2262e', .13); };

function creerFilm({ at, SC, _, LG }) {
  const T = {
    bulles: at(0, 0, 'bulles'), el: at(0, 1, 'el'),
    prod: at(1, 0, 'prod'), gen: at(1, 1, 'gen'), seul: at(1, 1, 'seul'),
    tire: at(2, 0, 'tire'), an: at(2, 0, 'an'), pousse: at(2, 1, 'pousse'), ca: at(2, 1, 'ca'), ox: at(2, 2, 'ox'), re: at(2, 2, 're'), sig: at(2, 2, 'sig'),
    fondu: at(3, 0, 'fondu'), na: at(3, 1, 'na'), cl: at(3, 2, 'cl'),
    elec: at(4, 0, 'elec'), h2: at(4, 1, 'h2'), oh: at(4, 1, 'oh'), o2: at(4, 2, 'o2'), hp: at(4, 2, 'hp'),
    quatre: at(5, 0, 'quatre'), dbl: at(5, 1, 'double'), atm: at(5, 2, 'at'),
    e: at(6, 0, 'e'), prat: at(6, 1, 'prat'), sur: at(6, 1, 'sur'),
    beca: at(7, 0, 'beca'), huit: at(7, 0, 'huit'), renouv: at(7, 1, 'renouv'), co2: at(7, 1, 'co2'),
    force: at('bilan', 0, 'force'), deux: at('bilan', 1, 'deux')
  };
  const dbt = (n, i = 0) => SC[n].beats[i].t0, scene = (t, a, b) => seg(t, a - .1, a + .45) * (b == null ? 1 : 1 - seg(t, b - .35, b + .05)), lab = El.label.bind(El), a_ = (t, m) => seg(t, m - .2, m + .25);
  const H = (t, al, o = {}) => El.hofmann({ t, al, wm: D.v ? 2.7 : 2.4, ...o, x: D.v ? 0 : o.x ?? -4.4, y: D.v ? -2.0 : -1.55, h: D.v ? 5.6 : 4.8 });
  const gaz = (P, al, k, o = {}) => { lab(_('dioxygène', 'oxygen'), P.xg - (D.v ? .55 : 1.75), D.v ? P.T0 + 1.25 : L(P.T0, P.T1, .35), al * (o.a ?? 1), '#fbdcd9', .46); lab(_('dihydrogène', 'hydrogen'), P.xd + (D.v ? .55 : 1.95), D.v ? P.T0 + 1.25 : L(P.T0, P.T1, .35), al * k, '#ffffff', .46); };

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, al = scene(t, s), k = a_(t, T.bulles - .4), P = H(t, al, { x: 0, m: k, vg: .05 + .13 * lin(t, T.bulles, T.bulles + 9), vd: .05 + .26 * lin(t, T.bulles, T.bulles + 9), valeur: k > .5 ? Ch.nombre(6, 1) + ' V' : Ch.nombre(0, 1) + ' V' }); lab(_('électrolyse', 'electrolysis'), v ? 0 : 6.0, v ? 5.1 : 1.0, al * a_(t, T.el), El.OR, .66);
    },

    1(t) {
      const v = D.v, s = SC[1].t0, al = scene(t, s), g = a_(t, dbt(1, 1) + .1), A = v ? al * (1 - g) : al, B = al * g, xa = v ? 0 : -5.2, xb = v ? 0 : 5.2, y = v ? -1.6 : -1.3, h = v ? 3.6 : 3.0;
      if (A > .01) { El.cellule({ x: xa, y, dx: v ? 2.9 : 2.35, h, ym: v ? 4.0 : 3.15, wm: v ? 2.9 : 2.3, t, al: A, appareil: 'ampoule', nb: 0, evt: false, ions: 0, g: { m: 'Zn', c: '#dfe8f5' }, d: { m: 'Cu', c: '#8fc4f2', op: .6 } }); pente(xa, v ? -4.3 : -3.5, v ? 7.0 : 6.4, 1.15, t, A * a_(t, T.prod), false); lab(_('réaction spontanée', 'spontaneous reaction'), xa + (v ? .9 : .9), v ? -2.55 : -2.0, A * a_(t, T.prod), El.VERT, .46); }
      if (B > .01) { El.bac({ x: xb, y, w: v ? 7.6 : 6.6, h: h * .92, ym: v ? 4.0 : 3.1, wm: v ? 2.8 : 2.4, t, al: B, marche: a_(t, T.gen), valeur: Ch.nombre(6, 1) + ' V', c: '#cfe3fb', g: { m: 'C', nom: '', gaz: a_(t, T.gen) * .6, w: .75 }, d: { m: 'C', nom: '', gaz: a_(t, T.gen), w: .75 } }); pente(xb, v ? -4.3 : -3.5, v ? 7.0 : 6.4, 1.15, t, B * a_(t, T.seul - .8), true); lab(_('réaction forcée', 'forced reaction'), xb - (v ? 1.1 : 1.1), v ? -2.55 : -2.0, B * a_(t, T.seul - .8), El.OX, .46); }
    },

    2(t) {
      const v = D.v, s = SC[2].t0, al = scene(t, s), P = El.bac({ x: 0, y: v ? -3.2 : -3.7, w: v ? 9.6 : 10.6, h: v ? 4.2 : 4.1, ym: v ? 3.9 : 2.9, wm: v ? 3.2 : 3.0, t, al, marche: a_(t, T.tire), valeur: Ch.nombre(6, 1) + ' V', c: '#d5e4f4', g: { m: 'C', nom: '', w: 1.0 }, d: { m: 'C', nom: '', w: 1.0 }, ions: [{ n: '+', c: '#c25a62', s: 1, nb: 4, r: .30 }, { n: '−', c: '#5a74c8', s: -1, nb: 4, r: .30 }] }), sg = 1 + .25 * bump(t, T.sig - .3, T.sig + 1.2);
      D.ball('#d8322a', P.g.x, P.g.haut - .95, .42 * sg, al * a_(t, T.an - .3), '+', { ts: 1.5, tc: '#fff' }); D.ball('#2b3a78', P.d.x, P.d.haut - .95, .42 * sg, al * a_(t, T.ca - .3), '−', { ts: 1.5, tc: '#fff' });
      const y = v ? -4.1 : -1.4, xl = v ? P.g.x : -8.0, xr = v ? P.d.x : 8.0; lab('anode', xl, v ? y : y + 1.6, al * a_(t, T.an), El.OX, .56); lab('cathode', xr, v ? y : y + 1.6, al * a_(t, T.ca), El.RE, .56); lab(_('oxydation', 'oxidation'), xl, v ? y - .95 : y + .55, al * a_(t, T.ox), '#ffffff', .48); lab(_('réduction', 'reduction'), xr, v ? y - .95 : y + .55, al * a_(t, T.re), '#ffffff', .48);
    },

    3(t) {
      const v = D.v, s = SC[3].t0, al = scene(t, s), f = seg(t, T.fondu - .6, T.fondu + 1.4), n = a_(t, T.na), c = a_(t, T.cl), y = v ? -2.7 : -2.9, m = seg(t, dbt(3, 1) - .1, dbt(3, 1) + .6), x = v ? 0 : 0;
      Ch.flamme(x - .8, y - 1.15, 1.0, t, al * .95); Ch.flamme(x + .8, y - 1.15, 1.0, t + 3, al * .95);
      const na = 26, P = El.bac({ x, y, w: v ? 8.8 : 9.6, h: v ? 4.2 : 4.0, ym: v ? 4.2 : 3.1, wm: v ? 2.9 : 2.7, t, al, marche: m, valeur: m > .5 ? Ch.nombre(7, 1) + ' V' : Ch.nombre(0, 1) + ' V', verre: '#6b748a', c: melange('#eef1f6', '#ffb36b', f), op: .85, g: { m: 'C', nom: 'C', w: .95, gaz: 0 }, d: { m: 'Fe', nom: 'Fe', w: .95 }, ions: f > .5 ? [{ n: 'Na⁺', s: 1, nb: 5, r: .40, al: f }, { n: 'Cl⁻', s: -1, nb: 5, r: .46, al: f }] : [], dans(P) {
        if (f < .98) for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) { const X = x + (i - 4) * .56, Y = y + .45 + j * .56, a = Ch.errer(i * 7 + j, t, f * .5); Ch.ion((i + j) % 2 ? 'Cl⁻' : 'Na⁺', X + a[0] * 2, Y + a[1] * 2, .27, al * (1 - seg(f, .3, 1))); }
        /* liquid sodium floats up along the cathode */ if (n > .01) for (let i = 0; i < na; i++) { const u = lin(t, T.na - .3 + i * .22, T.na + .9 + i * .22); if (u <= 0) continue; const X = P.d.x + (P.d.w / 2 + .18) * (i % 2 ? 1 : -1) + (i % 2 ? .5 : -.5) * hasard(i) * u, Y = L(P.d.pied + .6 + 1.2 * hasard(i + 4), P.surf - .10 - .16 * Math.floor(i / 9), ez(u)); D.ball('#c9d1de', X, Y, .16, al * Math.min(1, u * 5)); }
        if (c > .01) for (let i = 0; i < 9; i++) { const u = mod(t * .28 + i / 9, 1), X = P.g.x + (i % 2 ? 1 : -1) * (P.g.w / 2 + .30) + .1 * Math.sin(u * 9 + i), Y = L(P.g.pied + .5, P.surf + (u > .8 ? .9 : .1), u); D.ball('Cl', X - .15, Y, .20, al * c * bump(u, -.03, 1.03), ''); D.ball('Cl', X + .15, Y, .20, al * c * bump(u, -.03, 1.03), ''); } } });
      lab('800 °C', v ? 0 : 6.7, v ? -4.9 : -3.6, al * a_(t, T.fondu), El.OR, .5); lab(_('sodium', 'sodium'), v ? P.d.x + .3 : 7.0, v ? P.surf + 2.25 : .6, al * n, '#ffffff', .5); lab(_('dichlore', 'chlorine'), v ? P.g.x - .3 : -7.0, v ? P.surf + 2.25 : .6, al * c, '#e1f3c4', .5);
      if (!v) { El.carte('Na⁺ + e⁻ → Na', 7.9, -.75, 4.6, 1.15, .54, al * n, { sorte: 're', lignes: ['Na⁺ + e⁻ → Na'] }); El.carte('2 Cl⁻ → Cl₂ + 2 e⁻', -7.9, -.75, 4.8, 1.15, .50, al * c, { sorte: 'ox', lignes: ['2 Cl⁻ → Cl₂ + 2 e⁻'] }); }
    },

    4(t) {
      const v = D.v, s = SC[4].t0, al = scene(t, s), m = a_(t, dbt(4, 1)), kb = seg(t, T.oh - .3, T.oh + 1.5), ka = seg(t, T.hp - .3, T.hp + 1.5), P = H(t, al, { m, vg: .03 + .10 * lin(t, dbt(4, 1), dbt(4, 1) + 14), vd: .03 + .20 * lin(t, dbt(4, 1), dbt(4, 1) + 14), c: '#bfe3c0', cd: melange('#bfe3c0', '#7fa6f5', kb), cg: melange('#bfe3c0', '#f6dd6b', ka), valeur: Ch.nombre(m > .5 ? 6 : 0, 1) + ' V' });
      const X = v ? 0 : 5.0, y = v ? 4.65 : 1.0, dec = v ? 0 : 1; lab(_('électrolyte : Na₂SO₄', 'electrolyte: Na₂SO₄'), X, v ? 5.0 : 2.9, al * a_(t, T.elec) * (v ? 1 - a_(t, T.h2 - .5) : 1), El.OR, .48);
      if (v) { El.carte('2 H₂O + 2 e⁻ → H₂ + 2 OH⁻', 0, 5.0, 10.4, 1.15, .56, al * a_(t, T.h2) * (1 - a_(t, dbt(4, 2))), { sorte: 're', lignes: ['2 H₂O + 2 e⁻ → H₂ + 2 OH⁻'] }); El.carte('2 H₂O → O₂ + 4 H⁺ + 4 e⁻', 0, 5.0, 10.4, 1.15, .56, al * a_(t, T.o2), { sorte: 'ox', lignes: ['2 H₂O → O₂ + 4 H⁺ + 4 e⁻'] }); }
      else { lab('cathode', X, 1.75, al * a_(t, T.h2 - .6), El.RE, .46); El.carte('2 H₂O + 2 e⁻ → H₂ + 2 OH⁻', X, .72, 9.0, 1.2, .62, al * a_(t, T.h2), { sorte: 're', lignes: ['2 H₂O + 2 e⁻ → H₂ + 2 OH⁻'] }); lab('anode', X, -.95, al * a_(t, T.o2 - .6), El.OX, .46); El.carte('2 H₂O → O₂ + 4 H⁺ + 4 e⁻', X, -1.98, 9.0, 1.2, .62, al * a_(t, T.o2), { sorte: 'ox', lignes: ['2 H₂O → O₂ + 4 H⁺ + 4 e⁻'] }); }
      const yl = L(P.T1, P.yc, .1); lab(_('basique', 'basic'), v ? 4.15 : P.xd + 1.5, v ? -.2 : -.2, al * kb, '#cfdcff', .42); lab(_('acide', 'acidic'), v ? -4.25 : P.xg - 1.3, v ? -.2 : -.2, al * ka, '#fbeeb0', .42);
    },

    5(t) {
      const v = D.v, s = SC[5].t0, al = scene(t, s), q = lin(t, T.dbl - .8, T.dbl + 3.2), P = H(t, al, { x: -5.6, m: 1, vg: .10 + .36 * q, vd: .20 + .72 * q, valeur: Ch.nombre(6, 1) + ' V' }), k = a_(t, T.dbl), X = v ? 0 : 5.4;
      gaz(P, al, 1); D.big('20 mL', P.xg - (v ? 1.35 : 1.75), L(P.T0, P.T1, v ? .30 : .60), v ? .48 : .56, al * k * seg(q, .7, 1), { c: '#c2262e' }); D.big('40 mL', P.xd + (v ? 1.35 : 1.95), L(P.T0, P.T1, v ? .30 : .60), v ? .48 : .56, al * k * seg(q, .7, 1), { c: '#1f55e0' });
      if (!v) { const u = al * (1 - a_(t, T.dbl - .6)); Ch.eq('2 H₂O → 2 H₂ + O₂', X, 2.3, .84, al * a_(t, T.quatre + 1), { lignes: ['2 H₂O → 2 H₂ + O₂'] });
        [0, 1].forEach(i => { const f = seg(t, T.quatre + 1.2 + i * .3, T.quatre + 2.6 + i * .3), xm = X + (i ? 2.1 : -2.1); D.ball('O', L(xm, X + (i ? .26 : -.26), f), L(.5, -1.9, f), .36, al * a_(t, T.quatre), 'O'); for (const c of [-1, 1]) D.ball('H', L(xm + c * .34, X + (i ? 2.9 : -2.9) + c * .24, f), L(.22, -.55, f), .24, al * a_(t, T.quatre), 'H'); }); lab('H₂', X - 2.9, -1.35, al * seg(t, T.quatre + 2.4, T.quatre + 2.9), '#ffffff', .44); lab('H₂', X + 2.9, -1.35, al * seg(t, T.quatre + 2.4, T.quatre + 2.9), '#ffffff', .44); lab('O₂', X, -2.8, al * seg(t, T.quatre + 2.7, T.quatre + 3.2), '#fbdcd9', .44); }
      else { Ch.eq('2 H₂O → 2 H₂ + O₂', 0, -5.2, .62, al * a_(t, T.quatre + 1), { lignes: ['2 H₂O → 2 H₂ + O₂'] }); }
    },

    6(t) {
      const v = D.v, s = SC[6].t0, al = scene(t, s), w = v ? 8.4 : 12.5, h = v ? 5.0 : 5.0, x = v ? -w / 2 + .3 : -6.4, y = v ? -2.6 : -2.6, G = D.graphe({ x: x + w / 2, y: y + h / 2, w, h, xmax: 3, ymax: 1, xs: [0, 1, 2, 3], ys: [], xt: _('tension (V)', 'voltage (V)'), yt: _('courant', 'current'), size: v ? .42 : .48 }), f = u => u < 1.7 ? .012 * Math.max(0, u - 1.23) : .0056 + (u - 1.7) * .62, X = u => x + w * u / 3, m = 3 * (t < T.prat ? .41 * ez(lin(t, s + 1, T.e)) : L(.41, .94, ez(lin(t, T.prat - .4, T.prat + 4)))); G.axes(al); G.trace(f, '#1f55e0', Math.max(.02, m), al, { w: .12 }); G.point(m, f(m), '#1f55e0', al);
      D.ligne([[X(1.23), y], [X(1.23), y + h * .92]], '#c2262e', .06, al * a_(t, T.e), { tirets: [.2, .16] }); lab(Ch.nombre(1.23, 2) + ' V', X(1.23), y + h * .97, al * a_(t, T.e), El.OX, .5); const S_ = al * a_(t, T.sur); D.plaque((X(1.23) + X(1.7)) / 2, y + h * .5, X(1.7) - X(1.23), h * .80, '#ffd9a0', S_ * .55, .02); D.nom(_('surtension', 'overpotential'), v ? X(2.35) : X(2.25), y + h * (v ? 1.0 : .93), [(X(1.23) + X(1.7)) / 2, y + h * .72], { al: S_, size: .48 }); lab(_('rien', 'nothing'), X(.6), y + h * .16, al * a_(t, T.e + .5), '#ffffff', .44); lab(_('bulles', 'bubbles'), X(v ? 2.6 : 2.72), y + h * .30, al * a_(t, T.sur + .8), El.EAU, .46);
    },

    7(t) {
      const v = D.v, s = SC[7].t0, al = scene(t, s), x = v ? 0 : -1.5, y = v ? -1.6 : -2.0; D.plaque(0, y - .4, 30, .8, '#cfd8c6', al, 0);
      /* a dam, its lake and a power line */ const xd = v ? -4.75 : -7.6, hd = v ? 2.2 : 3.0, z = v ? .8 : 1.1; D.plaque(xd - 5, y + hd * .42, 10, hd * .84, '#5f9be0', al, 0); D.plaque(xd - 5, y + hd * .84, 10, .07, '#cfe3fb', al, 0); D.ligne([[xd - .15 * z, y], [xd - .15 * z, y + hd], [xd + .35 * z, y + hd], [xd + 1.15 * z, y]], '#7f8799', .04, al, { ferme: 1, plein: '#b9c0cd' }); for (let i = 0; i < 12; i++) { const f = mod(t * .8 + i / 12, 1); D.ball_([xd + 1.0 * z + f * .9 * z, y + .32 * z - .28 * z * f * f + .08 * (hasard(i) - .5)], .09 + .10 * f, '#8fc0f5', al * .8 * bump(f, -.05, 1.05)); }
      if (!v) { const X = -5.0, P1 = [[X - .45, y], [X - .12, y + 2.9], [X + .12, y + 2.9], [X + .45, y]]; D.ligne(P1, '#7d879c', .07, al); for (const k of [.25, .5, .75]) D.ligne([[X - L(.45, .12, k), y + 2.9 * k], [X + L(.45, .12, k), y + 2.9 * k]], '#7d879c', .05, al); D.ligne([[X - .7, y + 2.6], [X + .7, y + 2.6]], '#7d879c', .07, al); const F = [[xd + .3, y + hd], [X - .7, y + 2.55]], G2 = [[X + .7, y + 2.55], [-3.5, y + 2.45]]; for (const [p, q] of [F, G2]) { const P = []; for (let i = 0; i <= 12; i++) { const u = i / 12; P.push([L(p[0], q[0], u), L(p[1], q[1], u) - .5 * u * (1 - u)]); } D.ligne(P, '#59647e', .045, al); El.courant(P, t, { al, z: .7, pas: .9 }); } }
      /* the electrolyser: four stacks, pipes and a tank */ const n = 4, u = v ? 1.15 : 1.55, x0 = v ? -2.6 : -2.9; D.plaque(x0 + u * (n - 1) / 2, y + .18, u * n + .3, .36, '#7d879c', al, .05); for (let i = 0; i < n; i++) { const X = x0 + i * u; D.plaque(X, y + 1.35, u * .78, 2.0, '#4a6fb5', al, .08); for (let j = 0; j < 7; j++) D.plaque(X, y + .62 + j * .25, u * .78, .06, j % 2 ? '#e6ecf7' : '#c9d6ee', al, 0); D.plaque(X, y + 2.42, u * .86, .20, '#39517f', al, .04); El.fil([[X, y + 2.5], [X, y + 2.95]], { al, w: .10, c: '#9aa6bd' }); }
      const xt = v ? 3.0 : 5.6; El.fil([[x0, y + 2.95], [v ? 2.2 : 4.2, y + 2.95]], { al, w: .14, c: '#9aa6bd' }); const Q = El.coude([[v ? 2.2 : 4.2, y + 2.95], [xt, y + 2.95], [xt, y + 2.3]], .3); El.fil(Q, { al, w: .14, c: '#9aa6bd' }); El.cyl(xt, y + 1.2, v ? 1.7 : 2.4, 2.2, '#e8ecf3', al, { e: .12 }); D.big('H₂', xt, y + 1.15, v ? .7 : .9, al, { w: 750, note: false, c: '#1f55e0' });
      for (let i = 0; i < 6; i++) { const f = mod(t * .22 + i / 6, 1), X = L(x0, xt, f); D.ball('H', X - .11, y + 2.95, .13, al * bump(f, -.02, 1.02), ''); D.ball('H', X + .11, y + 2.95, .13, al * bump(f, -.02, 1.02), ''); }
      lab(_('Bécancour, Québec', 'Bécancour, Québec'), v ? 0 : 1.2, v ? 4.6 : 3.5, al * a_(t, T.beca), El.OR, .56); lab(_('plus de 8 tonnes de H₂ par jour', 'over 8 tonnes of H₂ a day'), v ? 0 : 1.2, v ? 3.55 : 2.35, al * a_(t, T.huit), '#ffffff', v ? .46 : .5); lab(_('99 % renouvelable', '99% renewable'), v ? -2.7 : -7.4, v ? -3.6 : -3.4, al * a_(t, T.renouv), El.VERT, v ? .40 : .46); lab(_('27 000 t de CO₂ évitées', '27,000 t of CO₂ avoided'), v ? 0 : 2.6, v ? -4.7 : -3.4, al * a_(t, T.co2), El.VERT, v ? .44 : .46);
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, al = scene(t, s), q = lin(t, s, T.deux + 1), k = a_(t, T.deux), P = H(t, al, { x: 0, m: 1, vg: .08 + .38 * q, vd: .16 + .76 * q, valeur: Ch.nombre(6, 1) + ' V' }); const f = a_(t, T.force + .8); lab(_('anode +', 'anode +'), v ? -3.9 : -5.0, v ? -4.6 : -2.6, al * f, El.OX, .5); lab(_('cathode −', 'cathode −'), v ? 3.9 : 5.0, v ? -4.6 : -2.6, al * f, El.RE, .5); lab(_('1 volume de O₂', '1 volume of O₂'), v ? -2.7 : -5.0, v ? 4.9 : 2.2, al * k, '#fbdcd9', v ? .42 : .5); lab(_('2 volumes de H₂', '2 volumes of H₂'), v ? 2.7 : 5.0, v ? 4.9 : 2.2, al * k, '#ffffff', v ? .42 : .5);
    }
  };
}

const PLANCHES = { appareil: d => Ch.sur(d, () => { El.hofmann({ x: 0, y: -1.5, h: 4.5, dx: 1.55, t: 0, m: 0, vg: .36, vd: .72, wm: 2.4, valeur: Ch.nombre(6, 1) + ' V' }); }) };
