/* an ion of nitrate (or any atom with three O around it) made of balls: (x, y) = middle */
const oxo = (c, x, y, r, al = 1, n = 3, a0 = Math.PI / 2) => { if (al < .02) return; for (let i = 0; i < n; i++) { const a = a0 + i / n * 6.2832; D.ball('O', x + Math.cos(a) * r * 1.35, y + Math.sin(a) * r * 1.35, r * .92, al, 'O', { ts: .85 }); } D.ball(c, x, y, r, al, c, { ts: .85 }); };
/* a plus or minus charge */
const jeton = (x, y, plus, al = 1, r = .36) => D.ball(plus ? '#e2574c' : '#4c78ee', x, y, r, al, plus ? '+' : '−', { ts: 1.35, tc: '#fff' });

function creerFilm({ at, SC, _, LG }) {
  const T = {
    cuivre: at(0, 0, 'cuivre'), bleu: at(0, 0, 'bleu'), gaz: at(0, 0, 'gaz'), atomes0: at(0, 1, 'atomes'), e0: at(0, 1, 'e'), meth: at(0, 2, 'methode'),
    cu: at(1, 0, 'cu'), no: at(1, 0, 'no'), deux1: at(1, 1, 'deux'), ox: at(1, 2, 'oxyde'), re: at(1, 2, 'reduit'),
    trois2: at(2, 0, 'trois'), un2: at(2, 0, 'un'), eau: at(2, 1, 'eau'), h2: at(2, 2, 'h'), hplus: at(2, 2, 'hplus'), egal: at(2, 3, 'egal'),
    g3: at(3, 0, 'gauche'), d3: at(3, 0, 'droite'), trois3: at(3, 1, 'trois'), zero3: at(3, 1, 'zero'), deux3: at(3, 2, 'deux'),
    deux4: at(4, 0, 'deux'), trois4: at(4, 0, 'trois'), six: at(4, 1, 'six'), fois: at(4, 2, 'fois'), barre: at(4, 2, 'barre'),
    at5: at(5, 0, 'atomes'), chaque: at(5, 0, 'chaque'), ch5: at(5, 1, 'charge'), g5: at(5, 1, 'g'), d5: at(5, 1, 'd'), err: at(5, 2, 'erreur'),
    comme: at(6, 0, 'comme'), oh: at(6, 1, 'oh'), cotes: at(6, 1, 'cotes'), eau6: at(6, 2, 'eau'), trop: at(6, 2, 'trop'),
    monte: at(7, 0, 'monte'), descend: at(7, 0, 'descend'), trois7: at(7, 1, 'trois'), deux7: at(7, 1, 'deux'), meme: at(7, 2, 'meme')
  };
  const dbt = (n, i = 0) => SC[n].beats[i].t0, scene = (t, a, b) => seg(t, a - .1, a + .45) * (b == null ? 1 : 1 - seg(t, b - .35, b + .05)), lab = El.label.bind(El), a_ = (t, m) => seg(t, m - .2, m + .25);
  /* a counter: name, number on the left, number on the right; green when both are equal */
  const compte = (nom, g, d, y, al, o = {}) => { if (al < .02) return; const v = D.v, X = v ? 2.75 : 5.2, ok = g === d, s = v ? .5 : .56, c = ok ? El.VERT : '#ffd9b8'; D.plaque(0, y, v ? 10.4 : 19, v ? 1.0 : 1.05, c, al * .9, .3); D.big(nom, 0, y, s, al, { w: 650, note: false }); D.big(String(g), -X, y, s * 1.15, al, { note: false }); D.big(String(d), X, y, s * 1.15, al, { note: false }); D.big(ok ? '=' : '≠', v ? -1.55 : -2.6, y, s * 1.1, al * .0, { note: false }); };
  const plateaux = al => { const v = D.v, X = v ? 2.75 : 5.2, w = v ? 5.0 : 9.2, h = v ? 4.6 : 3.7, y = v ? .3 : .1; for (const s of [-1, 1]) D.plaque(s * X, y, w, h, 'rgba(255,255,255,.72)', al, .35); return { X, y, w, h }; };

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, al = scene(t, s), x = v ? 0 : -5.6, y = v ? -4.9 : -3.8, h = v ? 5.4 : 6.2, k = seg(t, T.bleu - .8, T.bleu + 2.5), tombe = seg(t, T.cuivre - .5, T.cuivre + .3), g = seg(t, T.gaz - .6, T.gaz + .2), cy = L(y + h * 1.2, y + .55, tombe * tombe), w = L(1.9, 1.35, seg(t, T.bleu, SC[0].t1));
      Ch.verre('becher', x, y, h, { al, larg: 1.1, niveau: .62, couleur: melange('#e3ebf4', '#4aa6e6', k), opaque: .55, dans: () => { El.cyl(x, cy, w, .22, El.METAUX.Cu, al, { e: .17 }); for (let i = 0; i < 26; i++) { const f = mod(t * .38 + hasard(i + 3), 1); Ch.bulle(x + (hasard(i) - .5) * w * .9 + .1 * Math.sin(f * 9 + i), L(cy + .2, y + h * .62, f), .06 + .07 * hasard(i + 8), al * seg(t, T.cuivre + .3, T.cuivre + .8) * bump(f, -.02, 1.02)); } } });
      if (tombe < .97) El.cyl(x, cy, w, .22, El.METAUX.Cu, al * (cy > y + h * .62 ? 1 : 0), { e: .17 });
      for (let i = 0; i < 5; i++) { const f = mod(t * .2 + i / 5, 1); Ch.mol3('no', x + (hasard(i + 2) - .5) * h * .55 + .3 * Math.sin(t + i), L(y + h * .66, y + h * (v ? 1.35 : 1.18), f), { z: v ? .72 : .8, rz: t * .6 + i, ry: t * .5, al: al * g * bump(f, -.02, 1.02), lettres: false, ombre: false }); }
      lab('NO', x + (v ? 3.2 : 3.4), y + h * .98, al * a_(t, T.gaz), '#ffffff', .52);
      const X = v ? 0 : 4.6, c1 = a_(t, T.atomes0), c2 = a_(t, T.e0), m = a_(t, T.meth) * (v ? 0 : 1);
      if (!v) { lab(_('les atomes', 'the atoms'), X, 2.3, al * c1, '#ffffff', .62); for (const [i, a] of [[0, 'Cu'], [1, 'N'], [2, 'O'], [3, 'H']]) D.ball(a, X + (i - 1.5) * 1.35, 1.0, .5, al * c1, a, { ombre: 1, ts: .8 }); lab(_('et les électrons', 'and the electrons'), X, -.7, al * c2, El.E, .62); for (let i = 0; i < 6; i++) El.e(X + (i - 2.5) * .85, -2.0 + .12 * Math.sin(t * 2.4 + i), al * c2, 1.5); }
      else { lab(_('les atomes', 'the atoms'), -2.7, 5.1, al * c1, '#ffffff', .5); for (const [i, a] of [[0, 'Cu'], [1, 'N'], [2, 'O'], [3, 'H']]) D.ball(a, -2.7 + (i - 1.5) * .95, 4.0, .38, al * c1, a, { ts: .85 }); lab(_('et les électrons', 'and the electrons'), 2.7, 5.1, al * c2, El.E, .5); for (let i = 0; i < 6; i++) El.e(2.7 + (i - 2.5) * .62, 4.0 + .1 * Math.sin(t * 2.4 + i), al * c2, 1.15); }
    },

    1(t) {
      const v = D.v, s = SC[1].t0, al = scene(t, s), k1 = seg(t, T.cu - .2, T.cu + .5), k2 = seg(t, T.no - .2, T.no + .5), c = seg(t, T.deux1 - .3, T.deux1 + .3), w = v ? 5.2 : 9.4, X = v ? 2.8 : 5.0, yb = v ? 1.0 : .9, r = v ? .78 : 1.0;
      for (const [e, k, sorte, mm, n] of [[-1, k1, 'ox', T.ox, _('oxydation', 'oxidation')], [1, k2, 're', T.re, _('réduction', 'reduction')]]) {
        const x = e * X, f = a_(t, mm); D.plaque(x, v ? -.2 : -.1, w, v ? 9.8 : 7.6, e < 0 ? '#ffe9e6' : '#e7eeff', al * c, .4);
        const a = x - (v ? 1.35 : 2.5), b = x + (v ? 1.35 : 2.5); if (e < 0) { D.ball('Cu', a, yb, r, al * k, 'Cu', { ombre: 1, ts: .75 }); D.ball('Cu²⁺', b, yb, r, al * k, 'Cu²⁺', { ombre: 1, ts: .7 }); } else { oxo('N', a, yb, v ? .5 : .66, al * k); Ch.mol3('no', b, yb, { z: v ? 1.05 : 1.35, al: al * k }); }
        D.arrow(x - (v ? .32 : .8), yb, x + (v ? .38 : .9), yb, al * k, INK, .1); Ch.eq(e < 0 ? 'Cu → Cu²⁺' : 'NO₃⁻ → NO', x, v ? -1.7 : -1.9, v ? .72 : .92, al * c, { larg: w - .3 });
        El.etiq(e < 0 ? 0 : 5, a, yb + (v ? 1.8 : 2.0), al * f, v ? .5 : .56); El.etiq(2, b, yb + (v ? 1.8 : 2.0), al * f, v ? .5 : .56); lab(n, x, v ? -3.6 : -3.3, al * f, e < 0 ? El.OX : El.RE, .56);
      }
    },

    2(t) {
      const v = D.v, s = SC[2].t0, al = scene(t, s), e = seg(t, T.eau - .2, T.eau + .9), h = seg(t, T.hplus - .2, T.hplus + .9), ye = v ? 4.6 : 3.1, z = v ? .68 : .9, P = plateaux(al), q = [1, h, h, h, 1, 1, e, e, e];
      Ch.eq('NO₃⁻ + 4 H⁺ → NO + 2 H₂O', 0, ye, z, al, { al: i => q[i], larg: v ? 10.6 : 17, lignes: ['NO₃⁻ + 4 H⁺ → NO + 2 H₂O'], c: { 'H⁺': '#c2262e', 'H₂O': '#1f55e0' } });
      const Rn = v ? .52 : .62, xa = -P.X - (v ? 1.35 : 2.6), xb = P.X - (v ? 1.35 : 2.7); oxo('N', xa, P.y, Rn, al); Ch.mol3('no', xb, P.y, { z: v ? 1.0 : 1.2, al });
      const g = a_(t, T.trois2) * (1 - seg(t, T.eau - .3, T.eau)), u = a_(t, T.un2) * (1 - seg(t, T.eau - .3, T.eau)); for (let i = 0; i < 3; i++) { const a = Math.PI / 2 + i / 3 * 6.2832; D.ring(xa + Math.cos(a) * Rn * 1.35, P.y + Math.sin(a) * Rn * 1.35, Rn * 1.05, al * g, GOLD, .09); } D.ring(xb + (v ? .57 : .68), P.y, v ? .62 : .72, al * u, GOLD, .09);
      for (let i = 0; i < 2; i++) { const p = mix([P.X + (v ? .5 : 1), v ? -4.5 : -5], [P.X + (v ? 1.1 : .75 + i * 2.65), P.y + (v ? 1.1 - i * 2.2 : 0)], ez(cl(e * 1.3 - i * .25))); Ch.mol3('eau', p[0], p[1], { z: v ? 1.05 : 1.08, ry: .3 * Math.sin(t + i), al: al * seg(e, 0, .3), marque: a_(t, T.h2) * (1 - h) > .02 ? [[1, 2], '#ff8f84', .6 * a_(t, T.h2) * (1 - h)] : null }); }
      for (let i = 0; i < 4; i++) { const f = [-P.X + (v ? .75 + (i % 2) * 1.05 : .4 + (i % 2) * 1.5), P.y + (i < 2 ? 1 : -1) * (v ? .75 : .8)], p = mix([-P.X + 1, v ? -4.6 : -5], f, ez(cl(h * 1.4 - i * .13))), a = Ch.errer(i, t, .06); Ch.ion('H⁺', p[0] + a[0], p[1] + a[1], v ? .42 : .52, al * seg(h, 0, .3), '#f4b7b2'); }
      const y1 = v ? -3.0 : -2.65, y2 = v ? -4.15 : -3.72; compte(_('oxygène', 'oxygen'), 3, e > .7 ? 3 : 1, y1, al * a_(t, T.trois2)); compte(_('hydrogène', 'hydrogen'), h > .7 ? 4 : 0, 4, y2, al * a_(t, T.h2));
      const f = a_(t, dbt(2, 3) + 1.6); lab(_('et la charge?', 'and the charge?'), 0, v ? 3.25 : 2.25, al * f, El.E, .5);
    },

    3(t) {
      const v = D.v, s = SC[3].t0, b2 = dbt(3, 2), a = scene(t, s, b2), c = scene(t, b2), ye = v ? 4.6 : 3.1, z = v ? .6 : .84, y1 = v ? -3.2 : -2.9;
      if (a > 0) { const P = plateaux(a), k = seg(t, T.trois3 - .2, T.trois3 + .9), n = seg(t, T.zero3 - .4, T.zero3 + .2), g = seg(t, s + .2, T.g3), q = [1, 1, 1, 1, k, k, k, 1, 1, 1, 1, 1]; Ch.eq('NO₃⁻ + 4 H⁺ + 3 e⁻ → NO + 2 H₂O', 0, ye, z, a, { al: i => q[i], larg: v ? 10.8 : 18, lignes: ['NO₃⁻ + 4 H⁺ + 3 e⁻ → NO + 2 H₂O'], c: { 'e⁻': '#a06800' } });
        const x0 = -P.X - (v ? 1.65 : 2.6), e = v ? 1.1 : 1.7, R = v ? .44 : .52, ys = P.y + (v ? 1.0 : .85), yi = P.y - (v ? 1.0 : .85), pair = seg(t, T.g3 - .9, T.g3 - .2);
        for (let i = 0; i < 4; i++) { const pal = i === 0 ? 1 - .72 * pair : 1 - .72 * n; jeton(x0 + i * e, ys, true, a * seg(g, i * .12, i * .12 + .3) * pal, R); } jeton(x0, L(yi, ys - R * 1.6, pair * .55), false, a * seg(g, .5, .8) * (1 - .72 * pair), R); 
        for (let i = 0; i < 3; i++) { const p = mix([x0 + (i + 1) * e, v ? -5.4 : -5], [x0 + (i + 1) * e, L(yi, ys - R * 1.6, n * .55)], ez(cl(k * 1.3 - i * .15))); El.e(p[0], p[1], a * seg(k, 0, .3) * (1 - .3 * n), v ? 2.2 : 2.6); }
        lab(_('4 H⁺', '4 H⁺'), -P.X + (v ? .9 : 2.6), P.y + (v ? 1.95 : 0), 0, '#ffffff', .4); Ch.mol3('no', P.X - (v ? 1.2 : 2.7), P.y, { z: v ? 1 : 1.2, al: a }); for (const i of [0, 1]) Ch.mol3('eau', P.X + (v ? 1.1 : .75 + i * 2.65), P.y + (v ? 1.1 - i * 2.2 : 0), { z: v ? 1 : 1.08, al: a });
        compte(_('charge', 'charge'), n > .5 ? '0' : '+3', '0', y1, a * a_(t, T.g3)); }
      if (c > 0) { const P = plateaux(c), k = seg(t, T.deux3 - .2, T.deux3 + .8), R = v ? .8 : 1.0; Ch.eq('Cu → Cu²⁺ + 2 e⁻', 0, ye, v ? .8 : .95, c, { al: i => i > 2 ? k : 1, c: { 'e⁻': '#a06800' } }); D.ball('Cu', -P.X, P.y, R, c, 'Cu', { ombre: 1, ts: .75 }); D.ball('Cu²⁺', P.X - (v ? 1.1 : 1.8), P.y, R, c, 'Cu²⁺', { ombre: 1, ts: .7 }); for (const i of [0, 1]) { const p = mix([P.X - (v ? 1.1 : 1.8), P.y], [P.X + (v ? 1.3 : 1.7), P.y + (i ? -.8 : .8)], ez(cl(k * 1.2 - i * .15))); El.e(p[0], p[1], c * seg(k, 0, .2), v ? 2.2 : 2.6); } compte(_('charge', 'charge'), '0', k > .7 ? '0' : '+2', y1, c); }
    },

    4(t) {
      const v = D.v, s = SC[4].t0, b1 = dbt(4, 1), b2 = dbt(4, 2), a = scene(t, s, b2), c = scene(t, b2);
      if (a > 0) { const m = seg(t, b1 - .1, b1 + .6), xa = v ? -3.1 : -5.4, xb = v ? 2.9 : 5.0, R = v ? .72 : .85, YA = v ? [2.6, 0, -2.6] : [2.1, -.3, -2.7], YB = v ? [1.7, -1.7] : [1.2, -1.9];
        const cu = i => [xa, L(0, YA[i], m)], ni = i => [xb, L(0, YB[i], m)], va = [.0, .4]; let n = 0;
        for (let i = 0; i < 3; i++) { const k = i ? m : 1, p = cu(i); D.ball(t > (i ? T.six : T.six) ? 'Cu²⁺' : 'Cu', p[0], p[1], R, a * k, t > T.six ? 'Cu²⁺' : 'Cu', { ombre: 1, ts: .72 }); for (let j = 0; j < 2; j++) { const id = i * 2 + j, dep = [p[0] + R + .35, p[1] + (j ? -.34 : .34)], r = ni(id < 3 ? 0 : 1), arr = [r[0] - (v ? 1.55 : 1.75), r[1] + (1 - id % 3) * .62]; let u, vu; if (i === 0) { const d1 = mod((t - T.deux4) * .32, 1), av = t < b1 - .15; u = av ? (t > T.deux4 ? seg(d1, .15 + j * .05, .6 + j * .05) : 0) : seg(t, b1 + .8 + id * .14, b1 + 1.6 + id * .14); vu = av ? 1 - seg(d1, .92, 1) : 1; } else { u = seg(t, b1 + .8 + id * .14, b1 + 1.6 + id * .14); vu = m; } const q = D.surCourbe(dep, arr, .12, u); El.e(q[0], q[1], a * vu * (i ? m : 1), v ? 1.5 : 1.8); } }
        for (let i = 0; i < 2; i++) { const k = i ? m : 1, p = ni(i); oxo('N', p[0], p[1], v ? .5 : .58, a * k); for (let j = 0; j < 3; j++) D.place(p[0] - (v ? 1.55 : 1.75), p[1] + (1 - j) * .62, .26, a * k * a_(t, T.trois4) * .8, t); }
        lab(_('2 électrons donnés', '2 electrons given'), v ? -2.7 : xa, v ? -4.6 : -2.2, a * (1 - m) * a_(t, T.deux4), El.OX, .46); lab(_('3 places', '3 places'), v ? 2.9 : xb, v ? -4.6 : -2.2, a * (1 - m) * a_(t, T.trois4), El.RE, .46); const f = a_(t, T.six); lab(_('6 donnés', '6 given'), v ? -2.7 : 0, v ? -4.6 : 2.3, a * f, El.OX, .54); lab(_('6 reçus', '6 received'), v ? 2.9 : 0, v ? -4.6 : 1.1, a * f, El.RE, .54); }
      if (c > 0) { const k = seg(t, T.fois - .3, T.fois + .4), z = v ? .5 : .84, L1 = ['Cu → Cu²⁺ + 2 e⁻', 'NO₃⁻ + 4 H⁺ + 3 e⁻ → NO + 2 H₂O'], L2 = ['3 Cu → 3 Cu²⁺ + 6 e⁻', '2 NO₃⁻ + 8 H⁺ + 6 e⁻ → 2 NO + 4 H₂O'], Y = v ? [4.4, 2.7] : [2.9, 1.2], X = v ? -.4 : -1.2, w = v ? 9.9 : 15.4, B = seg(t, T.barre - .3, T.barre + .3), f = seg(t, T.barre + .2, T.barre + .8);
        for (const i of [0, 1]) { const o = { sorte: i ? 're' : 'ox', lignes: [L1[i]] }; El.carte(L1[i], X, Y[i], w, v ? 1.35 : 1.3, z, c * (1 - k), o); El.carte(L2[i], X, Y[i], w, v ? 1.35 : 1.3, z, c * k, { ...o, lignes: [L2[i]] }); D.pill(i ? '× 2' : '× 3', v ? 4.55 : 8.0, Y[i] + (v ? .95 : 0), { al: c * seg(t, T.fois - .4, T.fois), size: v ? .46 : .66, bg: i ? El.RE : El.OX, w: 750 }); const q = Ch.eq(L2[i], X, Y[i], z, 0, { larg: w - .7, lignes: [L2[i]] })['e⁻']; if (q && B > 0) D.ligne([[q[0] - z * 1.15, Y[i] - z * .42], [q[0] + z * .62, Y[i] + z * .42]], RED, .1, c, { k: B }); }
        D.ligne([[-(v ? 5 : 8.6), v ? 1.4 : -.1], [v ? 5 : 8.6, v ? 1.4 : -.1]], INK, .07, c * f); if (v) { D.big('3 Cu + 8 H⁺ + 2 NO₃⁻', 0, .2, .74, c * f, { w: 650 }); Ch.fleche(-.8, .8, -1.0, '→', c * f, .08); D.big('3 Cu²⁺ + 2 NO + 4 H₂O', 0, -2.2, .74, c * f, { w: 650 }); } else Ch.eq('3 Cu + 8 H⁺ + 2 NO₃⁻ → 3 Cu²⁺ + 2 NO + 4 H₂O', 0, -1.5, .92, c * f, { larg: 20 });
        for (let i = 0; i < 6; i++) El.e((i - 2.5) * (v ? 1.1 : 1.5), v ? -4.2 : -3.1, c * f * (1 - seg(t, T.barre + 1.0 + i * .08, T.barre + 1.5 + i * .08)), 1.7); }
    },

    5(t) {
      const v = D.v, s = SC[5].t0, al = scene(t, s), P = { X: v ? 2.75 : 5.2 }, b1 = dbt(5, 1), k = seg(t, b1 - .1, b1 + .4), R = v ? .235 : .31, W = [['Cu', 3], ['N', 2], ['O', 6], ['H', 8]], y0 = v ? 2.7 : 1.55, dy = v ? 1.2 : 1.02;
      Ch.eq('3 Cu + 8 H⁺ + 2 NO₃⁻ → 3 Cu²⁺ + 2 NO + 4 H₂O', 0, v ? 4.55 : 3.15, v ? .62 : .84, al, { larg: v ? 10.8 : 20 });
      for (let j = 0; j < 4; j++) { const [a, n] = W[j], y = y0 - j * dy, f = seg(t, T.at5 + j * .75, T.at5 + .5 + j * .75), ok = a_(t, T.at5 + 1.0 + j * .75); D.plaque(0, y, v ? 10.6 : 17.6, dy * .86, ok > .5 ? '#dff4e7' : 'rgba(255,255,255,.75)', al * f, .25); D.big(a, 0, y, v ? .46 : .52, al * f, { w: 700, note: false }); for (const e of [-1, 1]) { D.big(String(n), e * (v ? .95 : 1.5), y, v ? .5 : .56, al * f * ok, { note: false }); for (let i = 0; i < n; i++) D.ball(a, e * ((v ? 1.55 : 2.6) + i * (v ? .46 : .74)), y, R, al * f * seg(t, T.at5 + j * .75 + i * .06, T.at5 + .25 + j * .75 + i * .06), v ? '' : a, { ts: .85 }); } }
      const yc = v ? -2.55 : -2.72, G = _('8 − 2 = +6', '8 − 2 = +6'), Dr = _('3 × 2 = +6', '3 × 2 = +6'); D.plaque(0, yc, v ? 10.6 : 17.6, v ? 1.15 : 1.0, El.OR, al * k, .25); D.big(_('charge', 'charge'), 0, yc, v ? .46 : .52, al * k, { w: 700, note: false }); D.big(G, -(v ? 3.2 : 5.0), yc, v ? .5 : .62, al * k * a_(t, T.g5), { note: false }); D.big(Dr, v ? 3.2 : 5.0, yc, v ? .5 : .62, al * k * a_(t, T.d5), { note: false });
      lab(_('charges différentes : recompte les électrons', 'different charges: count the electrons again'), 0, v ? -4.4 : -3.75, al * a_(t, T.err), El.E, v ? .38 : .46);
    },

    6(t) {
      const v = D.v, s = SC[6].t0, b1 = dbt(6, 1), b2 = dbt(6, 2), al = scene(t, s), f = seg(t, T.trop + .5, T.trop + 1.1), z = v ? .56 : .82, ye = v ? 4.6 : 3.1, P = plateaux(al), k = seg(t, T.oh - .2, T.oh + .9), m = seg(t, T.eau6 - .4, T.eau6 + .5), x = seg(t, T.trop - .3, T.trop + .3), R = v ? .4 : .5;
      Ch.eq('MnO₄⁻ + 4 H⁺ + 3 e⁻ → MnO₂ + 2 H₂O', 0, ye, z, al * (1 - f), { larg: v ? 10.8 : 18, lignes: ['MnO₄⁻ + 4 H⁺ + 3 e⁻ → MnO₂ + 2 H₂O'], c: { 'H⁺': '#c2262e', 'e⁻': '#a06800' } }); Ch.eq('MnO₄⁻ + 2 H₂O + 3 e⁻ → MnO₂ + 4 OH⁻', 0, ye, z, al * f, { larg: v ? 10.8 : 18, lignes: ['MnO₄⁻ + 2 H₂O + 3 e⁻ → MnO₂ + 4 OH⁻'], c: { 'OH⁻': '#1f55e0', 'e⁻': '#a06800' } });
      const oh = (px, py, a, i = 0) => { D.ball('H', px + R * 1.05, py + R * .35, R * .66, a, '', {}); D.ball('O', px, py, R * 1.02, a, 'O', { ts: .85 }); };
      /* left: 4 H+ and 4 OH- that become 4 H2O, two of them cancel with the two H2O on the right */
      for (let i = 0; i < 4; i++) { const col = v ? i % 2 : i, row = v ? (i < 2 ? 1 : -1) : 0, cx = -P.X + (v ? (col - .5) * 2.4 : (i - 1.5) * 2.15), cy = P.y + (v ? row * 1.15 : 0), h = [cx - R * 1.25, cy + (v ? .5 : .95)], o = [cx + R * .3, L(cy - (v ? 2.6 : 3.6), cy - (v ? .35 : .55), k)], H = mix(h, [cx, cy], m), O = mix(o, [cx, cy], m), part = i > 1 ? 1 - x : 1; Ch.ion('H⁺', H[0], H[1], R * 1.02, al * (1 - m), '#f4b7b2'); if (m < .98) oh(O[0], O[1], al * k * (1 - m)); Ch.mol3('eau', cx, cy, { z: v ? 1.1 : .92, ry: .3 * Math.sin(t + i), al: al * m * (i > 1 ? 1 - .8 * x : 1), ombre: false }); if (i > 1) D.croix(cx, cy, .55, al * x * m, RED); }
      for (let i = 0; i < 2; i++) { const cx = P.X + (v ? (i - .5) * 2.4 : -3.25 + i * 2.2), cy = P.y + (v ? 1.45 : 0); Ch.mol3('eau', cx, cy, { z: v ? 1.1 : .92, ry: .3 * Math.sin(t + i + 2), al: al * (1 - .8 * x), ombre: false }); D.croix(cx, cy, .55, al * x, RED); }
      for (let i = 0; i < 4; i++) { const cx = P.X + (v ? (i - 1.5) * 1.18 - .15 : 1.35 + (i % 2) * 1.75), cy = P.y + (v ? -1.0 : i < 2 ? .75 : -.75); oh(cx, L(cy - 3, cy, k), al * k); }
      lab(_('4 OH⁻ de plus', '4 extra OH⁻'), -P.X, v ? -2.75 : -2.55, al * a_(t, T.oh) * (1 - m), El.EAU, .46); lab(_('4 OH⁻ de plus', '4 extra OH⁻'), P.X, v ? -2.75 : -2.55, al * a_(t, T.cotes) * (1 - m), El.EAU, .46); lab('4 H⁺ + 4 OH⁻ → 4 H₂O', -P.X, v ? -2.75 : -2.55, al * m * (1 - x), '#ffffff', v ? .36 : .46); lab(_('on retire 2 H₂O de chaque côté', 'remove 2 H₂O from each side'), 0, v ? -4.0 : -2.55, al * a_(t, T.trop), El.E, v ? .44 : .48); lab(_('milieu basique', 'basic solution'), 0, v ? -5.1 : -3.7, al, El.RE, .46);
    },

    7(t) {
      const v = D.v, s = SC[7].t0, b1 = dbt(7, 1), al = scene(t, s), x1 = v ? -2.6 : -5.0, x2 = v ? 2.6 : 5.0, u = v ? .72 : .78, y0 = v ? -3.6 : -2.9, w = v ? 1.7 : 2.1, y1 = y0, k = seg(t, T.monte - .3, T.monte + .3), d = seg(t, T.descend - .3, T.descend + .3), n1 = 1 + 2 * seg(t, T.trois7 - .4, T.trois7 + .6), n2 = 1 + seg(t, T.deux7 - .4, T.deux7 + .4);
      D.ligne([[x1 - w, y0], [x2 + w, y0]], INK, .06, al); const top = y0 + 6 * u; D.ligne([[x1 - w, top], [x2 + w, top]], '#12884f', .06, al * seg(t, T.deux7 + .2, T.deux7 + .7), { tirets: [.25, .2] });
      for (let i = 0; i < 3; i++) { const a = al * k * cl(n1 - i); D.plaque(x1, y0 + (i * 2 + 1) * u, w, 2 * u - .07, '#e2574c', a, .14); D.big('+2', x1, y0 + (i * 2 + 1) * u, .56, a, { c: '#fff', note: false }); D.ball('Cu', x1 - w / 2 - .75, y0 + (i * 2 + 1) * u, v ? .5 : .56, a, 'Cu', { ts: .8 }); }
      for (let i = 0; i < 2; i++) { const a = al * d * cl(n2 - i); D.plaque(x2, y0 + (i * 3 + 1.5) * u, w, 3 * u - .07, '#4c78ee', a, .14); D.big('−3', x2, y0 + (i * 3 + 1.5) * u, .56, a, { c: '#fff', note: false }); D.ball('N', x2 + w / 2 + .75, y0 + (i * 3 + 1.5) * u, v ? .5 : .56, a, 'N', { ts: .8 }); }
      lab(_('oxydé : 0 → +2', 'oxidized: 0 → +2'), x1 + (v ? -.2 : 0), y0 - (v ? .65 : .6), al * k, El.OX, v ? .4 : .46); lab(_('réduit : +5 → +2', 'reduced: +5 → +2'), x2 + (v ? .2 : 0), y0 - (v ? .65 : .6), al * d, El.RE, v ? .4 : .46); lab('6 = 6', 0, y0 + 3 * u, al * seg(t, T.deux7 + .2, T.deux7 + .6), El.VERT, .62);
      const m = seg(t, dbt(7, 2) - .1, dbt(7, 2) + .4), q = seg(t, T.meme - 1.4, T.meme - .4); Ch.eq('3 Cu + 8 H⁺ + 2 NO₃⁻ → 3 Cu²⁺ + 2 NO + 4 H₂O', 0, v ? 4.3 : 3.1, v ? .62 : .84, al * m, { larg: v ? 10.8 : 20, al: i => [2, 3, 4, 13, 14, 15].includes(i) ? q : 1, c: { 'H⁺': '#c2262e', 'H₂O': '#1f55e0' } });
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, al = scene(t, s), m = x => at('bilan', 0, x), I = [['O', 'H₂O', m('o'), '#1f55e0'], ['H', 'H⁺', m('h'), '#c2262e'], [_('charge', 'charge'), 'e⁻', m('c'), '#a06800']], b1 = SC.bilan.beats[1].t0, q = seg(t, b1 - .1, b1 + .4) * al;
      I.forEach(([a, b, mm, c], i) => { const x = v ? 0 : -5.4, y = v ? 4.4 - i * 1.55 : 2.2 - i * 2.1, k = al * a_(t, mm); D.plaque(x, y, v ? 9 : 8.4, v ? 1.25 : 1.6, '#ffffff', k, .3); if (i < 2) D.ball(a, x - 2.6, y, v ? .46 : .56, k, a, { ts: .85 }); else D.big(a, x - 2.6, y, .56, k, { note: false }); D.arrow(x - .7, y, x + .8, y, k, INK, .09); D.big(b, x + 2.5, y, v ? .78 : .9, k, { c, note: false }); });
      const x = v ? 0 : 5.4, y = v ? -2.5 : .3, dn = at('bilan', 1, 'donnes'), rc = at('bilan', 1, 'recus'); for (const [e, mm, n, bg] of [[-1, dn, _('donnés', 'given'), El.OX], [1, rc, _('reçus', 'received'), El.RE]]) { lab(n, x + e * 2.6, y - 1.9, q * a_(t, mm), bg, .56); for (let i = 0; i < 6; i++) { const f = seg(t, mm - .4 + i * .06, mm + .1 + i * .06); El.e(x + e * 2.6 + (i % 3 - 1) * .85, y + (i < 3 ? .5 : -.4) + (1 - f) * 1.2, q * f, 1.8); } } D.big('=', x, y, 1.1, q * a_(t, rc));
    }
  };
}
