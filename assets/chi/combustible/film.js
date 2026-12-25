/* a city bus: (x, y) = middle of the ground line. o.roule = angle of the wheels, o.res = tanks on the roof */
const autobus = (x, y, w, al, o = {}) => { if (al < .01) return; const h = w * .34, r = w * .062, c = o.c || '#2f7fd0'; D.pic('ombre', x, y - .05, w * 1.1, al * .5, 0, .10); if (o.res !== 0) { D.plaque(x + w * .12, y + h * 1.16, w * .46, h * .16, '#dfe6f1', al, h * .08); D.big('H₂', x + w * .12, y + h * 1.155, h * .13, al, { note: false, w: 750 }); } D.plaque(x, y + h * .60, w, h * .96, sombre(c, .12), al, h * .12); D.plaque(x, y + h * .61, w * .985, h * .91, c, al, h * .11); D.plaque(x, y + h * .30, w * .985, h * .10, '#ffffff', al, .02); for (let i = 0; i < 6; i++) D.plaque(x - w * .37 + i * w * .145, y + h * .77, w * .125, h * .34, i === 5 ? '#e6f2ff' : '#cfe3f8', al, .05); D.plaque(x + w * .485, y + h * .30, w * .02, h * .10, '#ffd75e', al, .02);
  for (const s of [-.31, .30]) { const X = x + w * s, k = o.roule || 0; D.ball_([X, y + r], r * 1.12, '#262c3a', al); D.ball_([X, y + r], r * .60, '#cdd4e0', al); for (let i = 0; i < 3; i++) { const a = -k + i * 2.094; D.ligne([[X, y + r], [X + Math.cos(a) * r * .5, y + r + Math.sin(a) * r * .5]], '#6b748a', r * .16, al); } } };
/* one hydrogen fuel cell, cut open. o: h2, split, hplus, elec, eau = 0 to 1: how much of each part of the reaction is shown; o.appareil(x, y) draws what the current feeds. Everything repeats: 2 H2 + O2 give 2 H2O */
const pac = (x, y, w, h, t, al, o = {}) => {
  if (al < .01) return {}; const v = D.v, u = w / 10, wc = 2.35 * u, we = .85 * u, wm = 1.7 * u, xm = x, xa = x - wm / 2 - we / 2, xk = -xa + 2 * x, xg = xa - we / 2 - wc / 2, xo = 2 * x - xg, ha = y + h / 2, ya = ha + (o.dy || 1.1), z = o.z || 1, C = [xa, xk];
  D.plaque(x, y, w + .3, h + .3, '#aab4c8', al, .14); D.plaque(xg, y, wc, h, '#f4f7fc', al, .05); D.plaque(xo, y, wc, h, '#e6f1ff', al, .05); for (const X of C) { D.plaque(X, y, we, h, '#454b5a', al, .03); for (let i = 0; i < 22; i++) D.ball_([X + (hasard(i + X) - .5) * we * .8, y + (hasard(i + 30) - .5) * h * .95], .075 * z, '#d5dbe6', al * .9); } D.plaque(xm, y, wm, h, '#f6e7b8', al, .02); for (let i = 0; i < 7; i++) D.ligne([[xm - wm / 2 + .05, y - h / 2 + (i + .5) * h / 7], [xm + wm / 2 - .05, y - h / 2 + (i + .5) * h / 7]], '#e2c977', .05, al * .7, { tirets: [.12, .1] });
  const bx = o.bx || 1.0, F1 = El.coude([[xa, ha], [xa, ya], [x - bx, ya]], .35), F2 = El.coude([[x + bx, ya], [xk, ya], [xk, ha]], .35); El.fil(F1, { al }); El.fil(F2, { al }); const L1 = El.chemin(F1), L2 = El.chemin(F2), H2 = (X, Y, a) => { D.ball('H', X - .13 * z, Y, .19 * z, a, 'H'); D.ball('H', X + .13 * z, Y, .19 * z, a, 'H'); }, O2 = (X, Y, a) => { D.ball('O', X, Y - .19 * z, .27 * z, a, 'O'); D.ball('O', X, Y + .19 * z, .27 * z, a, 'O'); };
  const N = o.n || 2, T = o.T || 6; for (let i = 0; i < N; i++) { const f = mod(t / T + i / N, 1), n = Math.floor(t / T + i / N), yy = y + (N === 1 ? 0 : (i - (N - 1) / 2) * h * .46), d = h * .10, q = [d, -d];
    /* two molecules of hydrogen come to the anode */ const p = ez(cl(f / .22)); for (const e of q) if (f < .25) H2(L(xg - wc * .2, xa - we * .55, p), L(y + h * .5 - .35, yy + e, p), al * (o.h2 ?? 1) * bump(f, -.03, .27));
    /* four H+ cross the membrane */ const s = ez(cl((f - .27) / .38)), vus = o.hplus ?? 1, ns = o.split ?? 1; for (let j = 0; j < 4; j++) { const Y = yy + (j - 1.5) * d * .95, k = vus > .01 ? s * vus : 0; if (f > .24 && f < .74) D.ball('H', L(xa + we * .1, xk - we * .1, k), Y + .05 * Math.sin(t * 5 + j), .17 * z, al * ns * bump(f, .22, .76), '+', { ts: 1.5 }); }
    /* four electrons go round */ const ve = o.elec ?? 1; for (let j = 0; j < 4; j++) { const g = cl((f - .27 - j * .035) / .34); if (f < .24 || f > .76) continue; const total = L1.l + L2.l + 2 * bx, S = (ve > .01 ? g * ve : 0) * (total + 2 * h * .3), a = al * ns * bump(f, .22, .78); let P; const mont = Math.max(.01, ha - yy); if (S < h * .3) P = [xa, L(yy + (j - 1.5) * d * .6, ha, S / (h * .3))]; else if (S < h * .3 + L1.l) P = L1.at(S - h * .3); else if (S < h * .3 + L1.l + 2 * bx) { if (o.cache !== 0) continue; P = [x - bx + S - h * .3 - L1.l, ya]; } else if (S < h * .3 + total) P = L2.at(S - h * .3 - L1.l - 2 * bx); else P = [xk, L(ha, yy + (j - 1.5) * d * .6, (S - h * .3 - total) / (h * .3))]; El.e(P[0], P[1], a, .9 * z); }
    /* oxygen comes, water goes */ const we_ = o.eau ?? 1, po = ez(cl((f - .40) / .28)); if (f > .38 && f < .73) O2(L(xo + wc * .2, xk + we * .62, po), L(y + h * .5 - .5, yy, po), al * we_ * bump(f, .36, .75)); const w_ = f > .72 ? (f - .72) / .28 : -1; if (w_ >= 0) for (const e of q) { const X = L(xk + we * .75, xo + wc * .12, ez(cl(w_ * 1.4))), Y = L(yy + e, y - h * .5 + .45 + (e > 0 ? .5 : 0), ez(cl(w_ * 1.1))); D.ball('O', X, Y, .25 * z, al * we_ * bump(w_, -.05, 1.05), 'O'); for (const k of [-1, 1]) D.ball('H', X + k * .24 * z, Y - .15 * z, .15 * z, al * we_ * bump(w_, -.05, 1.05), ''); } }
  if (o.appareil) o.appareil(x, ya); return { xg, xa, xm, xk, xo, ha, ya, bas: y - h / 2 };
};
/* the electric motor the cell feeds */
const moteur = (x, y, r, t, al, k = 1) => { D.plaque(x, y, r * 2.7, r * 1.9, '#5b6a8a', al, r * .3); D.ball_([x, y], r * .78, '#dfe5ef', al); for (let i = 0; i < 3; i++) { const a = -t * 5 * k + i * 2.094; D.ligne([[x, y], [x + Math.cos(a) * r * .62, y + Math.sin(a) * r * .62]], '#c2262e', r * .17, al); } D.ball_([x, y], r * .17, '#26304a', al); };

function creerFilm({ at, SC, _, LG }) {
  const T = {
    eau0: at(0, 0, 'eau'), pac0: at(0, 1, 'pac'),
    fermee: at(1, 0, 'fermee'), entre: at(1, 1, 'entre'), h2: at(1, 1, 'h2'), o2: at(1, 1, 'o2'), sort: at(1, 1, 'sort'),
    platine: at(2, 0, 'platine'), sep: at(2, 1, 'sep'),
    memb: at(3, 0, 'memb'), hp: at(3, 0, 'hp'), bloq: at(3, 1, 'bloq'), mot: at(3, 1, 'moteur'),
    oxy: at(4, 0, 'oxy'), eau4: at(4, 1, 'eau'),
    glob: at(5, 0, 'glob'), e: at(5, 1, 'e'), rend: at(5, 2, 'rend'),
    un: at(6, 0, 'un'), emp: at(6, 1, 'emp'), plein: at(6, 2, 'plein'),
    gaz: at(7, 0, 'gaz'), co2: at(7, 0, 'co2'), elec: at(7, 1, 'elec'), prop: at(7, 1, 'propre')
  };
  const dbt = (n, i = 0) => SC[n].beats[i].t0, scene = (t, a, b) => seg(t, a - .1, a + .45) * (b == null ? 1 : 1 - seg(t, b - .35, b + .05)), lab = El.label.bind(El), a_ = (t, m) => seg(t, m - .2, m + .25);
  const G = () => D.v ? { x: 0, y: -1.7, w: 10.4, h: 5.4, z: 1.05, dy: 1.0 } : { x: -3.0, y: -1.05, w: 11.8, h: 5.2, z: 1.12, dy: 1.05 };
  const cel = (t, al, o = {}) => { const g = G(); return pac(g.x, g.y, g.w, g.h, t, al, { z: g.z, dy: g.dy, bx: D.v ? 1.15 : 1.3, appareil: (x, y) => moteur(x, y, D.v ? .8 : .85, t, al, o.tourne ?? 1), ...o }); };

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, al = scene(t, s), w = v ? 8.6 : 11.0, x = v ? .4 : .6, y = v ? -1.8 : -2.6, r = (t - s) * 2.2; D.plaque(0, y - .35, v ? 11.6 : 30, .7, '#8f98aa', al, 0); for (let i = 0; i < 8; i++) { const X = mod(i * 3 - (t - s) * 2.4, 24) - 12; if (Math.abs(X) < (v ? 5.1 : 14)) D.plaque(X, y - .38, 1.3, .09, '#ffffff', al * .9, .03); } autobus(x, y, w, al, { roule: r * 2 });
      for (let i = 0; i < 9; i++) { const f = mod(t * .45 + i / 9, 1), k = a_(t, T.eau0); D.ball_([x - w * .5 - f * 2.2, y + .55 + f * 1.1 + .25 * Math.sin(f * 7 + i)], .16 + .42 * f, '#c9dff5', al * k * .6 * bump(f, 0, 1)); } lab(_('vapeur d’eau', 'water vapour'), v ? -3.6 : -8.2, y + (v ? -1.5 : 2.7), al * a_(t, T.eau0), El.EAU, .5); lab(_('pile à combustible', 'fuel cell'), 0, v ? 3.8 : 3.4, al * a_(t, T.pac0), El.OR, .64);
    },

    1(t) {
      const v = D.v, s = SC[1].t0, b1 = dbt(1, 1), al = scene(t, s), g = seg(t, b1 - .3, b1 + .3), A = al * (1 - g), B = al * g;
      if (A > .01) { El.pile(0, v ? 0 : -.2, 5.4, A, { c: '#c2262e' }); lab(_('réactifs enfermés', 'reactants locked inside'), 0, v ? 3.9 : 3.3, A * a_(t, T.fermee), '#ffffff', .52); const k = 1 - lin(t, T.fermee, b1), X = v ? 3.4 : 4.4; D.plaque(X, 0, .6, 4.4, '#dfe4ee', A, .2); D.plaque(X, -2.2 * (1 - k), .6, 4.4 * k, '#e0665c', A, .2); }
      if (B > .01) { const w = v ? 4.2 : 5.4, h = v ? 4.2 : 4.6; D.plaque(0, 0, w, h, '#5b6a8a', B, .25); D.plaque(0, 0, w * .94, h * .94, '#7384a8', B, .2); lab(_('pile à|combustible', 'fuel|cell'), 0, 0, B, '#ffffff', v ? .5 : .6);
        const L_ = v ? 1.5 : 3.0, x0 = w / 2 + .15; const flux = (a, c, mol, y, e) => { if (e < .01) return; for (let i = 0; i < 3; i++) { const f = mod(t * .4 + i / 3, 1), X = a[0] + (a[1] - a[0]) * f; mol(X, y, B * e * bump(f, -.02, 1.02)); } }; const H2 = (X, Y, a) => { D.ball('H', X - .2, Y, .28, a, 'H'); D.ball('H', X + .2, Y, .28, a, 'H'); }, O2 = (X, Y, a) => { D.ball('O', X - .24, Y, .34, a, 'O'); D.ball('O', X + .24, Y, .34, a, 'O'); }, HO = (X, Y, a) => { D.ball('O', X, Y, .34, a, 'O'); D.ball('H', X - .3, Y - .2, .21, a, ''); D.ball('H', X + .3, Y - .2, .21, a, ''); };
        flux([-x0 - L_, -x0], 0, H2, h * .22, a_(t, T.h2)); flux([x0 + L_, x0], 0, O2, h * .22, a_(t, T.o2)); flux([x0, x0 + L_], 0, HO, -h * .26, a_(t, T.sort)); lab(_('dihydrogène', 'hydrogen'), v ? -3.6 : -x0 - 1.8, h * .22 + 1.0, B * a_(t, T.h2), El.OX, .46); lab(_('air (O₂)', 'air (O₂)'), v ? 3.6 : x0 + 1.8, h * .22 + 1.0, B * a_(t, T.o2), El.RE, .46); lab(_('eau', 'water'), v ? 3.6 : x0 + 1.8, -h * .26 - 1.0, B * a_(t, T.sort), El.EAU, .46);
        const F = [[-.6, h / 2], [-.6, h / 2 + .75], [.6, h / 2 + .75], [.6, h / 2]]; El.fil(El.coude(F, .3), { al: B, e: 1, t, pas: .9 }); }
    },

    2(t) {
      const v = D.v, s = SC[2].t0, al = scene(t, s), P = cel(t, al, { hplus: 0, elec: 0, eau: 0, h2: a_(t, s + .6), split: a_(t, T.sep - .6), tourne: 0 }); D.cadreDe(P.xa, G().y, .85 * G().w / 10 + .22, G().h + .2, al * a_(t, T.platine) * (1 - seg(t, T.sep - .6, T.sep)));
      cote(P, t, al, a_(t, dbt(2, 0) + .4), 0); const X = v ? 0 : 7.2; El.carte('H₂ → 2 H⁺ + 2 e⁻', X, v ? 4.9 : 1.6, v ? 7.4 : 6.2, 1.3, v ? .68 : .62, al * a_(t, T.sep), { sorte: 'ox', lignes: ['H₂ → 2 H⁺ + 2 e⁻'] }); lab(_('oxydation', 'oxidation'), X, v ? 3.75 : 2.85, al * a_(t, T.sep), El.OX, .48); if (!v) D.nom(_('platine', 'platinum'), 7.2, -2.4, [P.xa + .1, -2.6], { al: al * a_(t, T.platine), size: .5 }); 
    },

    3(t) {
      const v = D.v, s = SC[3].t0, al = scene(t, s), P = cel(t, al, { hplus: a_(t, T.hp - .4), elec: a_(t, T.mot - 1.2), eau: 0, tourne: a_(t, T.mot) }); cote(P, t, al, 1, 0); const X = v ? 0 : 7.2;
      lab(_('membrane', 'membrane'), P.xm, P.bas - (v ? .6 : .52), al * a_(t, T.memb), '#f9edc8', .46); lab(_('laisse passer H⁺', 'lets H⁺ through'), X - (v ? 2.6 : 0), v ? 4.9 : 1.6, al * a_(t, T.hp), El.VERT, v ? .42 : .5); lab(_('bloque les électrons', 'blocks electrons'), X + (v ? 2.6 : 0), v ? 4.9 : .3, al * a_(t, T.bloq), '#f3c9c4', v ? .42 : .5);
      const b = a_(t, T.bloq) * (1 - seg(t, T.mot - .6, T.mot)); D.croix(P.xm - .4, G().y + 1.0, .45, al * b, RED);
    },

    4(t) {
      const v = D.v, s = SC[4].t0, al = scene(t, s), P = cel(t, al, { eau: a_(t, T.oxy - .5) }); cote(P, t, al, 1, a_(t, T.oxy)); const X = v ? 0 : 7.0; El.carte('O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O', X, v ? 4.9 : 1.5, v ? 10.4 : 6.8, v ? 1.3 : 2.0, v ? .62 : .6, al * a_(t, T.eau4), { sorte: 're', lignes: v ? ['O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O'] : ['O₂ + 4 H⁺ + 4 e⁻', '→ 2 H₂O'] }); lab(_('réduction', 'reduction'), X, v ? 3.75 : 3.1, al * a_(t, T.eau4), El.RE, .48); if (!v) lab(_('l’eau s’en va', 'water leaves'), X, -2.6, al * a_(t, T.eau4 + .5), El.EAU, .48);
    },

    5(t) {
      const v = D.v, s = SC[5].t0, b2 = dbt(5, 2), al = scene(t, s), g = seg(t, b2 - .3, b2 + .2), A = al * (1 - g), B = al * g, X = 0;
      if (A > .01) { const y = v ? 3.6 : 2.6; El.carte('2 H₂ → 4 H⁺ + 4 e⁻', X, y, v ? 9.6 : 9.4, 1.4, v ? .68 : .76, A, { sorte: 'ox', lignes: ['2 H₂ → 4 H⁺ + 4 e⁻'] }); El.carte('O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O', X, y - 1.65, v ? 9.6 : 9.4, 1.4, v ? .60 : .70, A, { sorte: 're', lignes: ['O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O'] }); D.ligne([[-4.6, y - 2.7], [4.6, y - 2.7]], '#b9c2d3', .05, A * a_(t, T.glob)); Ch.eq('2 H₂ + O₂ → 2 H₂O', X, y - 3.6, v ? .92 : 1.05, A * a_(t, T.glob), { lignes: ['2 H₂ + O₂ → 2 H₂O'] }); D.big('E° = ' + Ch.nombre(1.23, 2) + ' − ' + Ch.nombre(0, 2) + ' = ' + Ch.nombre(1.23, 2) + ' V', X, y - 5.3, v ? .66 : .84, A * a_(t, T.e), { c: '#0f7a46' }); }
      if (B > .01) { const W = v ? 9.4 : 13.6, x0 = v ? -W / 2 : -W / 2 + 1.6, k = ez(lin(t, b2 + .2, T.rend + .6)); [[_('moteur à essence', 'gasoline engine'), 20, 25, '#8a93a8', v ? 2.4 : 1.9], [_('pile à combustible', 'fuel cell'), 50, 75, '#2f9e6e', v ? -.6 : -.7]].forEach(([n, a, b, c, y]) => { D.big(n, x0, y + 1.0, .54, B, { al: 'left', w: 650 }); D.plaque(x0 + W / 2, y, W, .95, '#e4e9f2', B, .12); D.plaque(x0 + W * b / 200 * k, y, W * b / 100 * k, .95, clair(c, .5), B, .12); D.plaque(x0 + W * a / 200 * k, y, W * a / 100 * k, .95, c, B, .12); D.big(LG === 'en' ? `${a} to ${b}%` : `${a} à ${b} %`, x0 + W * b / 100 + (b > 60 ? (v ? 1.2 : -1.6) : 1.5), y, .5, B * seg(t, T.rend - .3, T.rend + .3), { note: false, c: INK }); }); lab(_('part de l’énergie convertie en travail', 'part of the energy turned into work'), 0, v ? -3.0 : -2.9, B, '#ffffff', v ? .42 : .48); }
    },

    6(t) {
      const v = D.v, s = SC[6].t0, b2 = dbt(6, 2), al = scene(t, s), n = 1 + Math.floor(13 * ez(lin(t, T.emp - 1.2, T.emp + 1.2)) + .001), x0 = v ? -4.3 : -9.0, y = v ? 1.4 : .5, h = v ? 4.0 : 5.0, w = v ? .52 : .66;
      const flo = seg(t, b2 - .3, b2 + .3), A = al; for (let i = 0; i < n; i++) { const X = x0 + i * w * 1.18; const g = D.g; for (const [d, c, e] of [[0, '#8e9ab3', .22], [w * .24, '#454b5a', .13], [w * .40, '#f1dc9c', .16], [w * .56, '#454b5a', .13]]) { const P = [[X + d, y - h / 2], [X + d + .9, y - h / 2 + .55], [X + d + .9, y + h / 2 + .55], [X + d, y + h / 2]]; D.ligne(P, sombre(c, .3), .025, A, { ferme: 1, plein: c }); D.plaque(X + d + e * w / 2, y, e * w * 1.2, h, clair(c, .12), A, .01); } }
      const xe = x0 + n * w * 1.18 + .5, u = n === 1 ? .7 : 0; if (n === 1) { D.big(_('moins de 1 V', 'less than 1 V'), v ? 1.0 : -2.8, y, v ? .8 : 1.0, A * a_(t, T.un)); } else { lab(_('des centaines de cellules', 'hundreds of cells'), v ? 0 : xe - 5.2, y - h / 2 - .75, A * a_(t, T.emp), '#ffffff', .5); }
      const X = v ? 0 : 7.2, Y = v ? -4.6 : -2.2; autobus(X, Y, v ? 5.2 : 5.4, A * flo, { roule: t * 3 }); if (!v) lab(_('plein en quelques minutes', 'refuelled in minutes'), X - .1, 2.2, A * a_(t, T.plein), El.VERT, .46);
    },

    7(t) {
      const v = D.v, s = SC[7].t0, b1 = dbt(7, 1), al = scene(t, s), e = a_(t, b1 + .2); const ligne = (y, k, src, res, bg, co) => { if (k < .01) return; const x0 = v ? -3.3 : -7.4, xm = v ? 0 : -1.2, x1 = v ? 3.6 : 4.8; lab(src, x0, y, k, bg, v ? .40 : .54); D.arrow(x0 + (v ? 1.75 : 3.0), y, x1 - (v ? 1.35 : 2.6), y, k, '#5b6a8a', .15); D.ball('H', x1 - .30, y, .42, k, 'H'); D.ball('H', x1 + .30, y, .42, k, 'H'); if (co > 0) { for (let i = 0; i < 6; i++) { const f = mod(t * .3 + i / 6, 1); D.ball_([xm + (hasard(i) - .5) * 1.6 + .3 * Math.sin(f * 5 + i), y + .4 + f * 1.6], .25 + .4 * f, '#8a8f9c', k * co * .5 * bump(f, 0, 1)); } lab('CO₂', xm, y + 1.25, k * co, '#d8dbe2', .52); } };
      ligne(v ? 1.6 : 1.4, al, _('gaz naturel', 'natural gas'), 0, El.OR, a_(t, T.co2)); D.big(_('10 à 14 kg de CO₂ par kg de H₂', '10 to 14 kg of CO₂ per kg of H₂'), 0, v ? .2 : .1, v ? .46 : .54, al * a_(t, T.co2 + .5), { w: 600 }); ligne(v ? -2.4 : -1.9, al * e, _('eau et électricité', 'water and electricity').replace(v ? ' et ' : '§', '|et ').replace(v ? ' and ' : '§', '|and '), 0, El.EAU, 0); D.big(_('sans CO₂ si l’électricité est propre', 'no CO₂ if the electricity is clean'), 0, v ? -4.0 : -3.2, v ? .46 : .54, al * a_(t, T.prop), { w: 600, c: '#0f7a46' });
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, al = scene(t, s), m = (i, x) => at('bilan', i, x), P = cel(t, al); cote(P, t, al, a_(t, m(0, 'h2')), a_(t, m(0, 'o2'))); const X = v ? 0 : 7.2; if (v) Ch.eq('2 H₂ + O₂ → 2 H₂O', 0, 4.9, .74, al * a_(t, m(0, 'eau')), { lignes: ['2 H₂ + O₂ → 2 H₂O'] }); else { Ch.eq('2 H₂ + O₂ → 2 H₂O', X, 1.7, .62, al * a_(t, m(0, 'eau')), { larg: 6.4, lignes: ['2 H₂ + O₂ → 2 H₂O'] }); lab(_('aussi propre|que son hydrogène', 'as clean|as its hydrogen'), X, -.6, al * a_(t, m(1, 'propre')), El.VERT, .52); }
    }
  };

  function cote(P, t, al, a, k) { const v = D.v, yb = P.bas - (v ? .6 : .52), ye = P.ha + .55; lab(_('anode', 'anode'), P.xg + (v ? .3 : .4), ye, al * a, El.OX, v ? .42 : .46); lab(_('cathode', 'cathode'), P.xo - (v ? .3 : .4), ye, al * k, El.RE, v ? .42 : .46); lab('H₂', P.xg, yb, al * a, '#ffffff', .46); lab(_('air', 'air'), P.xo, yb, al * k, '#ffffff', .46); }
}
/* the picture of the exercise "name the parts" */
const PLANCHES = { pac: d => Ch.sur(d, () => { const w = D.v; D.v = 0; pac(0, -.75, 11.4, 5.4, 8.2, 1, { z: 1.1, dy: 1.0, bx: 1.2, appareil: (x, y) => moteur(x, y, .8, 0, 1) }); D.v = w; }) };
