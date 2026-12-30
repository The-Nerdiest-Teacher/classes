/* the lab on the rink: blue boot (0.27 and 0.20), red boot (0.12 and 0.10), green boot (0.25) */
const ME = {
  A: '#2f6fd6', B: '#c9482f', V: '#12884f', N: [9.8, 19.6, 29.4, 39.2, 49], F: [1.9, 3.9, 5.9, 7.7, 9.9], essais: [5.7, 6.1, 5.8, 6.2, 5.7],
  bruit: q => .07 * Math.sin(q * 23) + .05 * Math.sin(q * 41 + 1) + .04 * Math.sin(q * 67 + 2),
  /* what the sensor shows, q seconds after the start of the pull */
  capteur(q, k = 1) { return q < .2 ? 0 : k * (q < 2 ? 7.9 * (q - .2) / 1.8 + (q < 1.9 ? ME.bruit(q) * .6 : 0) : q < 2.15 ? L(7.9, 5.9, (q - 2) / .15) : 5.9 + ME.bruit(q)); },
  /* the rink, in a window W x H: y = the ice, dx = units travelled */
  patinoire(W, H, y, dx = 0) {
    D.plaque(0, 0, W, H, '#dfe9f6', 1, 0); const h = Math.min(2.1, H * .42); D.plaque(0, y + h / 2, W, h, '#fbfcfe', 1, 0); D.plaque(0, y + h - .06, W, .16, '#1f55e0', 1, 0); D.plaque(0, y + .16, W, .32, '#ffd23f', 1, 0); for (let i = -3; i < 5; i++) { const x = mod(i * 6.2 - dx * .8 + 18, 49.6) - 24.8; D.ligne([[x, y + .32], [x, y + h - .14]], '#cdd6e4', .05, 1); } Dc.sol(y, 'glace', 1, { dx });
  },
  /* a boot pulled by the sensor: (x, y) = the ice under it, z = its length in units, s = the screen */
  tire(x, y, z, s, o = {}) { const b = Dy.botte(x, y, z, { c: o.c || ME.A, masses: o.masses || 0 }), [a, c] = b.crochet, l = o.corde ?? .32 * z, e = Dy.capteur(a + l, c, s, o.l || .74 * z); Dc.corde([[a, c], [a + l, c]], 1); D.ligne([e, [e[0] + .35 * z, e[1]]], '#59607a', .09, 1, { fleche: 1, tete: .3 }); return { ...b, fin: e }; },
  graphe(x, y, w, h, o = {}) { return Dc.graphe({ x, y, w, h, xmin: 0, xmax: 55, ymin: 0, ymax: 12, xs: [0, 10, 20, 30, 40, 50], ys: [2, 4, 6, 8, 10], fx: q => String(q), xt: 'F~N~ (N)', yt: 'F~f~ (N)', ...o }); }
};

function creerFilm({ at, SC, _, LG }) {
  const T = {
    bottes: at(0, 0, 'bottes'), tient: at(0, 0, 'tient'), nombre: at(0, 1, 'nombre'), fier: at(0, 1, 'fier'),
    double: at(1, 0, 'double'), frottement: at(1, 0, 'frottement'), change: at(1, 1, 'change'), mesure: at(1, 1, 'mesure'), rester: at(1, 2, 'rester'), temperature: at(1, 2, 'temperature'),
    horizontale: at(2, 0, 'horizontale'), part: at(2, 0, 'part'), sommet: at(2, 1, 'sommet'), plateau: at(2, 1, 'plateau'), constante: at(2, 2, 'constante'), equilibrent: at(2, 2, 'equilibrent'),
    recommence: at(3, 0, 'recommence'), varient: at(3, 0, 'varient'), moyenne: at(3, 1, 'moyenne'), incertitude: at(3, 1, 'incertitude'),
    charges: at(4, 0, 'charges'), droite: at(4, 0, 'droite'), pente: at(4, 1, 'pente'), vingt: at(4, 1, 'vingt'),
    zero: at(5, 0, 'zero'), un: at(5, 0, 'un'), faux: at(5, 1, 'faux'), pente5: at(5, 1, 'pente'), axe: at(5, 2, 'axe'), taille: at(5, 2, 'taille'),
    incline: at(6, 0, 'incline'), glisse: at(6, 0, 'glisse'), simplifie: at(6, 1, 'simplifie'), tan: at(6, 1, 'tan'), val: at(6, 2, 'val'), piece: at(6, 2, 'piece'),
    a: at(7, 0, 'a'), b: at(7, 0, 'b'), touchent: at(7, 0, 'touchent'), c: at(7, 1, 'c'), chevauche: at(7, 1, 'chevauche'),
    prediction: at('bilan', 0, 'prediction'), repetees: at('bilan', 0, 'repetees'), droiteb: at('bilan', 1, 'droite'), incb: at('bilan', 1, 'incertitude')
  };
  const C = Dc.C, lab = Dc.lab, vu = Dc.vu, dbt = (n, i = 0) => SC[n].beats[i].t0, un = (t, a, d = .4) => seg(t, a - d / 2, a + d / 2), nb = (q, d = 1) => Dc.nb(q, d);
  const plein = () => [2 * D.bords.r + .4, D.bords.h - D.bords.b + .4];

  return {
    0(t) {
      const v = D.v, [W, H] = plein(), z = v ? 3.0 : 3.7, y = v ? -1.9 : -2.4; ME.patinoire(W, H, y); const a = seg(t, T.bottes - .7, T.bottes - .1), b = seg(t, T.bottes - .4, T.bottes + .2), xa = v ? -2.9 : -5.6, xb = v ? 2.5 : 3.9, g = un(t, T.tient), m = un(t, T.nombre), p = un(t, T.fier);
      [[xa, a, ME.A], [xb, b, ME.B]].forEach(([x, k, c], i) => {
        if (k < .01) return; const B = Dy.botte(x, y + (1 - k) * 2.2, z, { c, al: k }), tx = x + (v ? .7 : 2.6), ty = y + (v ? 4.9 : 3.3) + .06 * Math.sin(t * 1.6 + i), tw = v ? 4.2 : 4.4, th = v ? 2.7 : 2.9; D.ligne([[B.haut[0] + .3, B.haut[1] - .3], [tx - tw / 2 + .5, ty]], '#8a93a8', .05, k); D.carte(tx, ty, tw, th, k);
        D.big('−40 °C', tx, ty + th * .27, v ? .44 : .48, k, { w: 650 }); D.big(_('imperméable', 'waterproof'), tx, ty, v ? .44 : .48, k, { w: 650 }); D.big(_('et la glace?', 'and on ice?'), tx, ty - th * .27, v ? .5 : .54, g, { w: 800, c: C.F });
        lab(p > .5 ? 'μ =\u00a0? ±\u00a0?' : 'μ =\u00a0?', x, y - (v ? 1.3 : .95), m * Math.max(.0, Math.abs(1 - 2 * p)), '#ffffff', .66);
      });
    },

    1(t) {
      const v = D.v, b1 = dbt(1, 1), b2 = dbt(1, 2), o = seg(t, b1 - .4, b1), i = seg(t, b1 - .05, b1 + .3);
      if (o < 1) D.groupe(1 - o, () => {
        const w = v ? 10.9 : 11.4, h = v ? 5.4 : 8.1, z = v ? 2.5 : 3.0, y = -h / 2 + (v ? 1.7 : 2.6), k = v ? .9 : 1.15; [[v ? 0 : -5.95, v ? 2.95 : 0, 0, 1], [v ? 0 : 5.95, v ? -2.95 : 0, un(t, T.double - .3), 2]].forEach(([cx, cy, al, n]) => { const a = n === 1 ? 1 : al, X = v ? -.9 : -.6, f = n === 1 ? un(t, dbt(1) + .6) : un(t, T.frottement); Dc.vue(cx, cy, w, h, a, () => { ME.patinoire(w, h, y); Dy.botte(X, y, z, { c: ME.A, masses: n * 2 }); Dc.vec(X + .3, y - .1, 0, -.62 * n - .1, C.Fg, { w: .2 }); Dc.vec(X - .46 * z, y + .14, -k * n, 0, C.Ff, { al: f, k: f, w: .24, tirets: n === 2 ? 1 : 0 }); }); lab(n === 1 ? _('charge × 1', 'load × 1') : _('charge × 2', 'load × 2'), cx + (v ? 2.9 : 2.7), cy + h / 2 - .75, a, '#e6dcfb', .52); lab(n === 1 ? 'F~f~' : '2 F~f~ ?', cx + X - .46 * z - k * n / 2, cy + y + .8, f * a, '#f0ddd2', .54); });
      });
      if (i > 0) D.groupe(i, () => {
        const w = v ? 10.9 : 11.4, h = v ? 5.0 : 8.1, cx = v ? 0 : -5.95, cy = v ? 3.15 : 0, z = v ? 2.4 : 2.9, y = -h / 2 + (v ? 1.2 : 2.5), n = t < T.change ? 0 : Math.min(4, Math.floor((t - T.change) / .8) + 1), m = seg(t, T.mesure - .3, T.mesure + .3), q = t - b1; Dc.vue(cx, cy, w, h, 1, () => { ME.patinoire(w, h, y, m ? (t - T.mesure) * .9 : 0); ME.tire(v ? -2.6 : -2.7, y, z, m > .5 ? nb(ME.F[n]) + ' N' : '0,0 N'.replace(',', _(',', '.')), { masses: n }); });
        const X = v ? 0 : 6.0, Y = v ? -2.7 : 0, cw = v ? 10.9 : 11.2, ch = v ? 5.9 : 7.2, r = [un(t, T.change), un(t, T.mesure), un(t, T.rester)], hh = ch / 3, L_ = [[_('on change', 'we change'), 'F~N~', C.FN], [_('on mesure', 'we measure'), 'F~f~', C.Ff], [_('on garde|pareil', 'we keep|the same'), _('la botte, la glace,|sa température, la vitesse', 'the boot, the ice, its|temperature, the speed'), '#3d4560']]; D.carte(X, Y, cw, ch, 1);
        L_.forEach(([a, b, c], j) => { const yy = Y + (1 - j) * hh; if (j) D.ligne([[X - cw / 2 + .5, yy + hh / 2], [X + cw / 2 - .5, yy + hh / 2]], '#d3d9e4', .05, 1); D.big(a, X - cw / 2 + .6, yy, .52, r[j], { al: 'left', c: '#59607a', w: 650 }); const xx = X - cw / 2 + (v ? 3.9 : 4.2); if (j < 2) Dc.mot(b, xx, yy, .8, r[j], { al: 'left', c, w: 800, fleche: 1 }); else D.big(b, xx, yy, v ? .46 : .5, r[j], { al: 'left', c, w: 700 }); });
      });
    },

    2(t) {
      const v = D.v, q = t < T.part ? L(0, 2, lin(t, T.horizontale - .6, T.part)) : Math.min(7.6, 2 + (t - T.part) * .42), f = ME.capteur(q), d = Math.max(0, q - 2.05) * 1.5, w = v ? 10.9 : 23.2, h = v ? 4.9 : 4.0, cy = v ? 3.2 : 2.1, y = -h / 2 + (v ? 1.15 : .85), z = v ? 2.5 : 2.7, X = v ? -2.5 : -4.2; let B; Dc.vue(0, cy, w, h, 1, () => { ME.patinoire(w, h, y, d); B = ME.tire(X, y, z, nb(f) + ' N', { masses: 2 }); });
      const e = un(t, T.equilibrent - .9), c = un(t, T.constante); Dc.vec(B.crochet[0] + .1, cy + B.crochet[1] + (v ? .95 : .95), v ? 1.9 : 2.6, 0, C.Fa, { al: e, k: e, w: .22 }); Dc.vec(X - .46 * z, cy + y + .14, v ? -1.9 : -2.6, 0, C.Ff, { al: e, k: e, w: .22 }); lab('5,9 N'.replace(',', _(',', '.')), B.crochet[0] + (v ? 1.1 : 1.5), cy + B.crochet[1] + 1.6, un(t, T.equilibrent), '#ffd0ea', .48); lab('5,9 N'.replace(',', _(',', '.')), X - .46 * z - (v ? 1.0 : 1.5), cy + y + .85, un(t, T.equilibrent), '#f0ddd2', .48); lab(_('vitesse constante : a = 0', 'constant speed: a = 0'), v ? 1.9 : 7.4, cy + h / 2 - .6, c, '#dbe4ff', v ? .46 : .54);
      const G = Dc.graphe({ x: v ? .55 : .5, y: v ? -2.75 : -2.05, w: v ? 8.7 : 18.4, h: v ? 4.2 : 2.7, xmin: 0, xmax: 7.6, ymin: 0, ymax: 9.4, xs: [0, 2, 4, 6], ys: [], fx: q => String(q), xt: 't (s)', yt: _('capteur (N)', 'sensor (N)'), size: v ? .4 : .46 }), s = un(t, T.sommet), p = un(t, T.plateau); G.axes(1); G.trace(x => ME.capteur(x), C.Ff, q, 1, { w: .13, n: 420, bout: 1 });
      D.ligne([G.P(0, 7.9), G.P(2, 7.9)], '#8a93a8', .05, s, { tirets: 1 }); D.ligne([G.P(0, 5.9), G.P(7.6, 5.9)], '#8a93a8', .05, p, { tirets: 1 }); D.big(_('7,9', '7.9'), G.X(0) - .16, G.Y(7.9), v ? .42 : .5, s, { al: 'right', w: 750, c: C.Ff }); D.big(_('5,9', '5.9'), G.X(0) - .16, G.Y(5.9), v ? .42 : .5, p, { al: 'right', w: 750, c: C.Ff }); D.ring(...G.P(2, 7.9), .28, s, C.F, .09); lab(_('limite statique', 'static limit'), G.X(2) + (v ? 2.1 : 2.3), G.Y(8.1) + .15, s, '#ffffff', .48); lab(_('frottement cinétique', 'kinetic friction'), G.X(5.2), G.Y(5.9) - (v ? .95 : .85), p, '#f0ddd2', .48);
    },

    3(t) {
      const v = D.v, s = T.recommence - .2, dt = Math.max(.75, (T.varient - s) / 4.6), n = t < s ? -1 : Math.min(4, Math.floor((t - s) / dt)), k = n < 0 ? 0 : cl((t - s - n * dt) / dt), w = v ? 10.9 : 23.2, h = v ? 4.0 : 3.3, cy = v ? 3.65 : 2.4, y = -h / 2 + (v ? .8 : .65), z = v ? 2.1 : 2.2; const fini = t > s + 5 * dt; Dc.vue(0, cy, w, h, 1, () => { ME.patinoire(w, h, y, fini ? 0 : k * 2.5); ME.tire(v ? -2.3 : -3.6, y, z, n < 0 ? '0,0 N'.replace(',', _(',', '.')) : nb(ME.essais[n]) + ' N', { masses: 2 }); }); if (n >= 0) lab(_('essai ', 'trial ') + (n + 1), v ? 3.9 : -9.4, cy + h / 2 - .6, 1, '#ffffff', .5);
      /* the number line */
      const x0 = v ? -4.7 : -8.6, x1 = -x0, Y = v ? -3.1 : -2.7, X = q => L(x0, x1, (q - 5.4) / 1.2), m = un(t, T.moyenne), i = un(t, T.incertitude, .6), va = un(t, T.varient); D.plaque((X(5.6) + X(6.2)) / 2, Y + (v ? 1.25 : 1.1), (X(6.2) - X(5.6)), v ? 2.5 : 2.2, '#c9efd5', i, .05); D.arrow(x0 - .3, Y, x1 + .5, Y, 1, '#59607a', .08); for (const q of [5.4, 5.6, 5.8, 6, 6.2, 6.4, 6.6]) { D.ligne([[X(q), Y - .14], [X(q), Y + .14]], '#59607a', .06, 1); D.big(nb(q), X(q), Y - .55, v ? .42 : .5, 1, { c: '#59607a', w: 650 }); } D.big('F~f~ (N)', x1 + .4, Y + .55, .5, 1, { al: 'right', w: 750 });
      const vus = {}; ME.essais.forEach((q, j) => { const a = seg(t, s + (j + .55) * dt, s + (j + 1) * dt), r = vus[q] = (vus[q] || 0) + 1; if (a > 0) { const yy = Y + .32 + (r - 1) * .62 + (1 - a) * 2.0; D.ball(C.Ff, X(q), yy, .29, Math.min(1, a * 2), String(j + 1), { tc: '#ffffff', ts: .34 }); } });
      const by = Y + (v ? 2.0 : 1.75); Dc.cote(X(5.7), by, X(6.2), by, '', va * (1 - i), { c: '#59607a' }); lab(_('de 5,7 à 6,2 N', 'from 5.7 to 6.2 N'), X(5.95), by + .6, va * (1 - un(t, T.moyenne - .3)), '#ffffff', .48); D.ligne([[X(5.9), Y], [X(5.9), Y + (v ? 2.5 : 2.2)]], C.FN, .1, m); lab(i > .5 ? '5,9 ± 0,3 N'.replace(/,/g, _(',', '.')) : _('moyenne : 5,9 N', 'mean: 5.9 N'), X(5.9), Y + (v ? 3.1 : 2.75), m * Math.max(.0, Math.abs(1 - 2 * i)), '#d3f1f3', .62);
    },

    4(t) { points(t, 0); },

    5(t) {
      const v = D.v, d = seg(t, T.un - .5, T.un + .5), w = v ? 10.9 : 8.2, h = v ? 3.6 : 8.1, cx = v ? 0 : -7.6, cy = v ? 3.9 : 0, l = v ? 4.6 : 4.6; Dc.vue(cx, cy, w, h, 1, () => { D.plaque(0, 0, w, h, '#e6ecf6', 1, 0); if (!v) { D.plaque(0, -h / 2 + 1.0, w, 2.0, '#c39a6b', 1, 0); D.ligne([[-w / 2, -h / 2 + 2], [w / 2, -h / 2 + 2]], '#a8733b', .08, 1); } });
      const sy = cy + (v ? .55 : .6), sx = cx - l / 2 - .1; Dy.capteur(sx, sy, d > .5 ? _('1,0 N', '1.0 N') : '?\u00a0N', l); lab(_('rien n’est accroché', 'nothing is attached'), cx, sy - (v ? 1.55 : 1.75), un(t, T.zero), '#ffffff', .48); D.ring(sx, sy, .42, un(t, T.zero) * (1 - un(t, T.faux - .5)), '#e86400', .08);
      const G = ME.graphe(v ? .75 : 4.6, v ? -2.45 : -.2, v ? 8.2 : 12.2, v ? 5.2 : 6.2, { size: v ? .4 : .46 }), f = un(t, T.faux - .4), p = un(t, T.pente5), a = un(t, T.axe), droite = (k, b, c, al, o) => G.trace([[0, b], [55, b + 55 * k]], c, 99, al, o); G.axes(1); droite(.202, -.08, C.v, .35, { w: .08 }); ME.N.forEach((n, i) => { D.ball(C.v, ...G.P(n, ME.F[i]), .15, .35); const [x, y] = G.P(n, ME.F[i] + d); if (d > 0) D.ball('#e86400', x, y, .2, d); D.arrow(x, G.Y(ME.F[i]) + .2, x, y - .22, bump(t, T.un - .3, T.un + 1.3), '#e86400', .07); });
      if (f > 0) { droite(.296, 0, C.F, f * (1 - .5 * p), { w: .1, tirets: 1 }); lab(_('un seul essai : 0,30', 'a single trial: 0.30'), G.X(v ? 18 : 17), G.Y(10.4), f * (1 - p), '#ffdcd9', .5); D.ring(...G.P(9.8, 2.9), .34, f * (1 - p), C.F, .08); } droite(.202, .92, '#e86400', p, { w: .14 }); lab(_('pente : 0,20', 'slope: 0.20'), G.X(v ? 41 : 42), G.Y(v ? 6.0 : 6.6), p, '#ffe0cc', .54);
      D.ring(...G.P(0, .92), .3, a, '#e86400', .1); lab('1 N', G.X(0) - 1.3, G.Y(.92), un(t, T.taille), '#ffe0cc', .54);
    },

    6(t) {
      const v = D.v, b1 = dbt(6, 1), b2 = dbt(6, 2), g = seg(t, b1 - .5, b1 + .2), out = seg(t, T.piece - 1.3, T.piece - .8), th = 15 * lin(t, T.incline - .3, T.glisse - .1), gl = seg(t, b1 - .4, b1) ? 0 : Math.max(0, t - T.glisse), d = Math.min(3.0, .55 * gl * gl);
      if (out < 1) D.groupe(1 - out, () => {
        const w = v ? 10.9 : L(18, 12.2, g), h = v ? L(8.6, 5.8, g) : 8.1, cx = v ? 0 : L(0, -5.55, g), cy = v ? L(0, 2.8, g) : 0, l = v ? 9.2 : L(13.5, 10.4, g), z = v ? L(3.4, 2.9, g) : L(4.0, 3.4, g); let B, S; const y0 = -h / 2 + (v ? 1.4 : 1.5), x0 = -l / 2 + .1; Dc.vue(cx, cy, w, h, 1, () => { D.plaque(0, 0, w, h, '#e6ecf6', 1, 0); D.plaque(0, -h / 2 + .3, w, .6, '#c39a6b', 1, 0); S = Dy.glace(x0, y0, l, th); const A = S.P(l * .92, -.62); D.ligne([[A[0], -h / 2 + .6], A], '#59607a', .22, 1); D.ligne([S.P(0, -.62), [x0 + l * .9, S.P(0, -.62)[1]]], '#8a93a8', .05, 1, { tirets: 1 }); B = Dy.botte(...S.P(l * .56 - d), z, { rot: S.r }); });
        const P0 = S.P(0, -.62), al = un(t, T.incline); Dc.angle(cx + P0[0], cy + P0[1], v ? 1.9 : 2.4, 0, th, '', al * (th > 2 ? 1 : 0), {}); lab(Math.round(th) + '°', cx + P0[0] + (v ? 2.6 : 3.2), cy + P0[1] - .55, al, '#ffffff', .56); D.ring(cx + B.centre[0], cy + B.centre[1], 1.5, bump(t, T.glisse - .1, T.glisse + 1), C.a, .1);
        if (g > 0) { const [x, y] = [cx + B.centre[0], cy + B.centre[1]], f = un(t, b1 + .5), k = v ? 2.2 : 2.9, r = Ph.rad(15), u = [Math.cos(r), Math.sin(r)], n = [-Math.sin(r), Math.cos(r)], s = k * Math.sin(r) * 1.7, c = k * Math.cos(r); Dc.vec(x, y, -u[0] * s, -u[1] * s, C.Fg, { al: f, k: f, w: .2, tirets: 1 }); Dc.mot('mg sin θ', x - u[0] * s - (v ? .9 : 1.2), y - u[1] * s + .45, v ? .44 : .5, f, { c: C.Fg, w: 750 }); const q = S.P(l * .56, .06); Dc.vec(cx + q[0] - .1 * z, cy + q[1], u[0] * s, u[1] * s, C.Ff, { al: f, k: f, w: .24 }); Dc.mot('F~f~', cx + q[0] + u[0] * s + (v ? .95 : 1.35), cy + q[1] + u[1] * s + .75, .54, f, { c: C.Ff, fleche: 1 }); Dc.vec(x, y, -n[0] * -0 + n[0] * -c, -n[1] * c, C.Fg, { al: f * .8, k: f, w: .16, tirets: 1 }); Dc.mot('mg cos θ', x + (v ? 1.9 : 2.2), y - c * .97, v ? .44 : .5, f, { c: C.Fg, w: 750 }); }
        const X = v ? 0 : 6.9, Y = v ? -3.2 : 0, k = un(t, T.simplifie), M = { x: 'mg', k, c: '#e2432a' }; if (g > 0) Ph.feuille(X, Y, v ? 10.9 : 8.6, v ? 4.6 : 5.6, [[[M, ' sin θ = μ~s~ ', M, ' cos θ'], un(t, b1 + 1.4), .62], [[{ t: 'tan θ = μ~s~', c: C.Ff, w: 800 }], un(t, T.tan), .78, .1], [[_('μ~s~ = tan 15° = 0,27', 'μ~s~ = tan 15° = 0.27')], un(t, T.val), .62, .1]], { al: g, e: .36 });
      });
      if (out > 0) D.groupe(out, () => {
        /* the WinterLab: the whole room tilts on its legs */
        const w = v ? 9.0 : 11.6, h = v ? 4.2 : 4.0, a = Ph.rad(7.5 - 7.5 * Math.cos((t - T.piece + 1) * .9)), cx = 0, cy = v ? .6 : .3, y = cy - h / 2, base = v ? -4.4 : -3.8, R = (x, y_) => [cx + (x - cx) * Math.cos(a) - (y_ - cy) * Math.sin(a), cy + (x - cx) * Math.sin(a) + (y_ - cy) * Math.cos(a)]; D.plaque(0, base - 1, 2 * D.bords.r + 1, 2, '#aab2c2', 1, 0); for (const s of [-1, 1]) { const p = R(cx + s * w * .36, y - .25), q = [cx + s * w * .30, base]; D.ligne([q, p], '#3a4054', .5, 1); D.ligne([mix(q, p, .45), p], '#c9cfdb', .24, 1); D.ball_(q, .32, '#3a4054', 1); D.ball_(p, .26, '#3a4054', 1); }
        D.tourne(cx, cy, a, () => { D.plaque(cx, cy, w + .5, h + .5, '#59607a', 1, .25); D.plaque(cx, cy, w, h, '#f3f7fd', 1, .1); D.plaque(cx, cy + h / 2 - .35, w - .8, .16, '#8a93a8', 1, .05); D.plaque(cx, y + .28, w, .56, '#bfe3f7', 1, 0); D.ligne([[cx - w / 2, y + .56], [cx + w / 2, y + .56]], '#ffffff', .07, 1); const x = cx + (v ? 2.2 : 3.6) * Math.sin((t - T.piece) * .55 - .5), z = v ? 1.75 : 1.85, s = Math.cos((t - T.piece) * .55 - .5) >= 0 ? 1 : -1; D.ligne([[x, cy + h / 2 - .4], [x, y + .56 + 1.35 * z]], '#e86400', .06, 1); D.plaque(x, cy + h / 2 - .4, .5, .24, '#e86400', 1, .06); Dc.perso(x, y + .56, z, { qui: 3, pose: 'marche', p: mod(t * .8, 1), sens: s, coiffure: 'casque', manches: 1, ombre: 0 }); });
        lab('WinterLab, Toronto', v ? 0 : -8.6, v ? 4.9 : 3.3, un(t, T.piece), '#ffffff', .56); lab(Math.round(a * 180 / Math.PI) + '°', v ? 4.2 : 9.3, base + .75, 1, '#ffffff', .6);
      });
    },

    7(t) {
      const v = D.v, x0 = v ? -3.6 : -6.6, x1 = v ? 5.0 : 10.2, X = m => L(x0, x1, m / .34), yb = v ? -4.4 : -3.1, b1 = dbt(7, 1), R = [[ME.A, .27, .02, v ? 3.3 : 2.4, T.a], [ME.B, .12, .02, v ? .7 : .35, T.b], [ME.V, .25, .03, v ? -1.9 : -1.7, T.c]]; const tc = un(t, T.touchent) * (1 - seg(t, b1 - .4, b1)), ch = un(t, T.chevauche);
      D.arrow(x0 - .3, yb, x1 + .5, yb, 1, '#59607a', .08); for (const m of [0, .1, .2, .3]) { D.ligne([[X(m), yb - .14], [X(m), yb + .14]], '#59607a', .06, 1); D.ligne([[X(m), yb + .14], [X(m), R[0][3] + 1]], '#d3d9e4', .04, 1); D.big(m ? nb(m) : '0', X(m), yb - .55, v ? .44 : .5, 1, { c: '#59607a', w: 650 }); } D.big('μ~s~', x1 + .4, yb + .6, .58, 1, { al: 'right', w: 750 });
      D.plaque((X(.14) + X(.25)) / 2, (R[0][3] + R[1][3]) / 2, X(.25) - X(.14), R[0][3] - R[1][3] + 1.2, '#ffffff', tc * .9, .05); lab(_('aucun contact', 'no contact'), (X(.14) + X(.25)) / 2, R[0][3], tc, '#ffe7ad', v ? .42 : .5); D.plaque((X(.25) + X(.28)) / 2, (R[0][3] + R[2][3]) / 2, X(.28) - X(.25), R[0][3] - R[2][3] + 1.2, '#ffcf5a', ch * .75, .05);
      R.forEach(([c, m, e, y, a], i) => { const k = un(t, a, .5), j = i === 2 ? un(t, b1 + .1) : 1; Dy.botte(v ? -4.6 : -9.0, y - .75, v ? 1.55 : 1.75, { c, al: j * (i === 1 && ch > 0 ? 1 - .5 * ch : 1) }); const q = i === 1 ? 1 - .5 * ch : 1; D.plaque(X(m), y, (X(m + e) - X(m - e)) * k, .62, c, k * q, .12); D.ligne([[X(m), y - .5], [X(m), y + .5]], '#23222e', .1, k * q); lab(nb(m, 2) + ' ± ' + nb(e, 2), i === 0 ? X(m) - (v ? .3 : 0) : X(m), y + (v ? .95 : .85), k * q, '#ffffff', v ? .5 : .54); });
    },

    bilan(t) {
      const v = D.v, Q = [[_('Prédire', 'Predict'), T.prediction], [_('Mesurer et répéter', 'Measure and repeat'), T.repetees], [_('Tracer la droite', 'Draw the line'), T.droiteb], [_('Comparer', 'Compare'), T.incb]], X = v ? 0 : -6.6, Y = v ? 3.1 : 0, w = v ? 10.8 : 9.4, h = v ? 5.2 : 7.6; D.carte(X, Y, w, h, 1); Q.forEach(([s, a], i) => { const k = un(t, a), y = Y + (1.5 - i) * h * .225, u = [C.v, C.Ff, C.a, C.d][i]; D.ball(u, X - w / 2 + 1.0, y, .42, .25 + .75 * k, String(i + 1), { tc: '#ffffff', ts: .44 }); D.big(s, X - w / 2 + 1.9, y, .62, .25 + .75 * k, { al: 'left', w: 700 }); });
      const G = ME.graphe(v ? .75 : 5.4, v ? -2.95 : -.2, v ? 8.2 : 11.0, v ? 4.3 : 6.2, { size: v ? .4 : .46 }), p = un(t, T.prediction), d = seg(t, T.droiteb - .4, T.droiteb + .4), i = un(t, T.incb); G.axes(1); G.trace([[0, 0], [55, 11]], '#8a93a8', 99, p * (1 - d), { w: .08, tirets: 1 }); if (i > 0) D.ligne([G.P(0, 0), G.P(55, 55 * .213), G.P(55, 55 * .187)], '#1f55e0', 0, i * .22, { ferme: 1, plein: '#1f55e0' }); G.trace([[0, 0], [55, 11]], C.v, 55 * d, 1, { w: .14 });
      ME.N.forEach((n, j) => { const a = seg(t, T.repetees - 1.2 + j * .35, T.repetees - .8 + j * .35); if (a <= 0) return; for (const e of [-.3, .24, .05]) D.ball_(G.P(n, ME.F[j] + e * (1 + .2 * hasard(j * 3 + e * 10))), .09, C.Ff, a * .55); D.ball(C.Ff, ...G.P(n, ME.F[j]), .19, a); }); lab(_('μ~k~ = 0,20 ± 0,01', 'μ~k~ = 0.20 ± 0.01'), G.X(v ? 21 : 20), G.Y(10.2), i, '#dbe4ff', .54);
    }
  };

  /* step 4: five loads, five points, a line */
  function points(t) {
    const v = D.v, s = dbt(4) + .5, dt = Math.max(.7, (T.droite - .6 - s) / 5), n = Math.min(4, Math.max(0, Math.floor((t - s) / dt))), w = v ? 10.9 : 9.6, h = v ? 4.6 : 8.1, cx = v ? 0 : -6.9, cy = v ? 3.4 : 0, z = v ? 2.3 : 2.6, y = -h / 2 + (v ? .95 : 2.3), d = seg(t, T.droite - .4, T.droite + .5), p = un(t, T.pente, .5), m = un(t, T.vingt); Dc.vue(cx, cy, w, h, 1, () => { ME.patinoire(w, h, y, Math.min(t - s, 5 * dt) * 1.3); ME.tire(v ? -2.6 : -2.55, y, z, nb(ME.F[n]) + ' N', { masses: n, l: .66 * z, corde: .24 * z }); });
    const G = ME.graphe(v ? .75 : 5.3, v ? -2.75 : -.2, v ? 8.2 : 11.2, v ? 4.6 : 6.2, { size: v ? .4 : .46 }); G.axes(1); G.trace([[0, 0], [55, 11]], C.v, 55 * d, 1, { w: .14 }); ME.N.forEach((q, i) => { const a = seg(t, s + (i + .4) * dt, s + (i + .8) * dt); D.ball(C.Ff, ...G.P(q, ME.F[i]), .2, a); });
    D.ligne([G.P(0, 0), G.P(49, 0), G.P(49, 9.8)], C.a, .1, p, { tirets: 1 }); Dc.mot('49 N', G.X(27), G.Y(.9), .52, p, { c: C.a, w: 800 }); Dc.mot(_('9,8 N', '9.8 N'), G.X(49) - .22, G.Y(4.4), .52, p, { c: C.a, w: 800, al: 'right' }); lab(_('μ~k~ = 0,20', 'μ~k~ = 0.20'), G.X(17), G.Y(9.6), m, '#dbe4ff', .62);
  }
}
const PLANCHES = {};
