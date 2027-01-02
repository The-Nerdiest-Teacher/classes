/* the drawings of this lesson */
Ph.astres('terre');
const CLB = {
  /* two charged balls on a line and their two equal forces. A, B = [sign, number of signs], r = the two radii, l = length of each arrow, s = 1 apart, -1 towards each other */
  paire(xa, xb, y, r, A, B, l, al = 1, o = {}) {
    if (al < .01) return; const s = o.s ?? 1, w = o.w || .17, c = Cp.C.FE, z = o.z || .2, k = o.k ?? 1, kb = o.kb ?? k;
    Cp.sphere(xa, y, r[0], { q: A[0], n: A[1], al, z }); Cp.sphere(xb, y, r[1], { q: B[0], n: B[1], al, z });
    if (l > .02) { const a = s > 0 ? xa - r[0] - .06 : xa + r[0] + .06, b = s > 0 ? xb + r[1] + .06 : xb - r[1] - .06; Dc.vec(a, y, -s * l, 0, c, { al, w, k }); Dc.vec(b, y, s * l, 0, c, { al, w, k: kb }); }
  },
  /* two balloons on strings from two points that are 2a apart: the angle comes from the balance of the electric force and the weight */
  ballons(a, y0, l, z, t, al, fl, o = {}) {
    const n = 7, K = (o.K || 27) * (l / 4.6) ** 2; let i = 0, j = 1.3; for (let m = 0; m < 26; m++) { const h = (i + j) / 2; Math.tan(h) * (2 * (a + l * Math.sin(h))) ** 2 < K ? i = h : j = h; } const h = (i + j) / 2 + .015 * Math.sin(t * 1.9), F = Math.tan(h); if (al < .01) return [];
    return [-1, 1].map(s => { const x = s * (a + l * Math.sin(h)), y = y0 - l * Math.cos(h), k = (l - z * .56) / l; D.ligne([[s * a, y0], [s * (a + l * k * Math.sin(h)), y0 - l * k * Math.cos(h)]], '#6b7390', .05, al); Cp.ballon(x, y, z, { al, rot: 180 + s * h * 180 / Math.PI, q: -1, n, large: 300, a: 90, z: .19, fil: 0 }); if (fl > .01) Dc.vec(x + s * z * .47, y, s * (o.F || 2.75) * F * (l / 4.6), 0, Cp.C.FE, { al: al * fl, w: .17 }); return [x, y]; });
  },
  loi: (s = {}) => ['F~E~ = ', { t: 'k', c: s.k || INK }, ' ', { f: [{ t: '|q~1~q~2~|', c: s.q || INK }, { t: 'r^2^', c: s.r || INK }] }]
};

function creerFilm({ at, SC, _, LG }) {
  const T = {
    fort: at(0, 1, 'fort'), ligne: at(0, 2, 'ligne'),
    pousse: at(1, 0, 'pousse'), autre: at(1, 0, 'autre'), trois: at(1, 1, 'trois'), meme: at(1, 1, 'meme'), opposes: at(1, 2, 'opposes'),
    premiere: at(2, 0, 'premiere'), double: at(2, 0, 'double'), deuxieme: at(2, 1, 'deuxieme'), quatre: at(2, 1, 'quatre'), produit: at(2, 2, 'produit'),
    loin: at(3, 0, 'loin'), quart: at(3, 0, 'quart'), d3: at(3, 1, 'trois'), neuvieme: at(3, 1, 'neuvieme'), moitie: at(3, 2, 'moitie'), q4: at(3, 2, 'quatre'), carre: at(3, 3, 'carre'),
    haut: at(4, 0, 'haut'), bas: at(4, 0, 'bas'), k: at(4, 1, 'k'), milliards: at(4, 1, 'milliards'), poids: at(4, 2, 'poids'), micro: at(4, 3, 'micro'),
    grandeur: at(5, 0, 'grandeur'), memes: at(5, 1, 'memes'), ecartent: at(5, 1, 'ecartent'), contraires: at(5, 2, 'contraires'), face: at(5, 2, 'face'),
    q: at(6, 0, 'q'), r: at(6, 0, 'r'), metres: at(6, 1, 'metres'), rcarre: at(6, 1, 'carre'), force: at(6, 2, 'force'), pese: at(6, 3, 'pese'),
    jumelle: at(7, 0, 'jumelle'), hydrogene: at(7, 1, 'hydrogene'), forces: at(7, 1, 'forces'), quarante: at(7, 2, 'quarante'), annulent: at(7, 3, 'annulent'), additionne: at(7, 3, 'additionne'),
    bp: at('bilan', 0, 'produit'), bc: at('bilan', 0, 'carre'), bs: at('bilan', 1, 'signes'), bf: at('bilan', 1, 'fleches')
  };
  const C = Dc.C, K = Cp.C, lab = Dc.lab, scene = Dc.scn, vu = Dc.vu, dbt = (n, i = 0) => SC[n].beats[i].t0, un = (t, a, d = .4) => seg(t, a - d / 2, a + d / 2), pt = q => LG === 'en' ? q.replace(/,/g, '.') : q;
  const FG = Dc.C.Fg;

  return {
    0(t) {
      const v = D.v, b1 = dbt(0, 1), a = L(v ? 2.2 : 4.0, v ? .4 : .5, seg(t, b1 + .1, T.fort + .4)), y0 = v ? 5.0 : 3.85, l = v ? 4.7 : 4.6, k = un(t, T.ligne);
      D.plaque(0, y0 + .12, v ? 9.4 : 14, .24, '#8a6a4a', 1, .06);
      CLB.ballons(a, y0, l, v ? 2.4 : 2.9, t, 1, seg(t, 1.2, 1.8), v ? { K: 9.5, F: 3.6 } : {});
      if (k > 0) { const y = v ? -3.4 : -2.75; D.carte(0, y, v ? 7.4 : 7.0, v ? 2.7 : 2.3, k); Dc.eq(CLB.loi(), 0, y, .78, k); }
    },

    1(t) {
      const v = D.v, e = v ? 2.05 : 3.6, y = v ? 1.2 : .55, r = v ? [1.05, .72] : [1.45, .95], l = v ? 1.95 : 3.1, k1 = seg(t, T.pousse - .2, T.pousse + .5), k2 = seg(t, T.autre - .2, T.autre + .5), m = un(t, T.meme), p = 1 + .10 * bump(t, T.meme, T.meme + .9);
      const n1 = Math.round(L(3, 9, seg(t, T.trois - .5, T.trois + .3)));
      CLB.paire(-e, e, y, r, [1, n1], [1, 3], l * p, 1, { k: k2, kb: k1, w: .19 });
      const yn = y + (v ? 1.75 : 2.05); Dc.mot(_('F⃗~1 sur 2~', 'F⃗~1 on 2~'), e + r[1] + l / 2 + (v ? -.1 : .1), yn - (v ? .55 : .75), .62, k1, { c: K.FE }); Dc.mot(_('F⃗~2 sur 1~', 'F⃗~2 on 1~'), -e - r[0] - l / 2 + (v ? .1 : -.1), yn - (v ? .55 : .75), .62, k2, { c: K.FE });
      const g = un(t, T.trois); Dc.mot('q~1~' + (g > .5 ? ' = 3q' : ''), -e, y - r[0] - .6, .6, 1, { c: K.plus }); Dc.mot('q~2~' + (g > .5 ? ' = q' : ''), e, y - r[0] - .6, .6, 1, { c: K.plus });
      lab(_('même grandeur', 'same size'), 0, v ? 4.3 : 3.3, m, Dc.P.rose, .56);
      const o = un(t, T.opposes); if (o > 0) { const Y = v ? -3.4 : -2.75; lab(_('sens opposés', 'opposite directions'), 0, Y, o, '#ffffff', .56); if (!v) { D.arrow(-3.0, Y, -4.6, Y, o, K.FE, .10); D.arrow(3.0, Y, 4.6, Y, o, K.FE, .10); } }
    },

    2(t) {
      const v = D.v, e = v ? 1.45 : 2.1, r = v ? .60 : .70, u = v ? .62 : .98, H = v ? [4.0, 1.25, -1.5] : [3.05, .75, -1.55], x2 = v ? 0 : -1.0, z = v ? .16 : .17, al1 = seg(t, dbt(2, 0) - .6, dbt(2, 0)), k2 = seg(t, T.premiere - .7, T.premiere - .1), k3 = seg(t, T.deuxieme - .7, T.deuxieme - .1);
      const n = (a, b, w) => Math.round(L(a, b, w));
      const R = [[H[0], 4, 4, 1, al1], [L(H[0], H[1], k2), n(4, 8, seg(t, T.premiere - .1, T.premiere + .3)), 4, L(1, 2, seg(t, T.double - .3, T.double + .3)), k2], [L(H[1], H[2], k3), 8, n(4, 8, seg(t, T.deuxieme - .1, T.deuxieme + .3)), L(2, 4, seg(t, T.quatre - .3, T.quatre + .3)), k3]];
      for (let i = 2; i >= 0; i--) { const [y, a, b, f, al] = R[i]; CLB.paire(x2 - e, x2 + e, y, [r, r], [1, a], [1, b], u * f, al, { z, w: .15 }); }
      const NQ = [['q', 'q'], ['2q', 'q'], ['2q', '2q']], tx = [al1, un(t, T.double), un(t, T.quatre)], NF = ['F', '2F', '4F'];
      R.forEach(([y, , , , al], i) => { const s = i === 0 ? al1 : i === 1 ? un(t, T.premiere + .2) : un(t, T.deuxieme + .2); Dc.mot(NQ[i][0], x2 - e, y - r - .42, .5, al * s, { c: K.plus }); Dc.mot(NQ[i][1], x2 + e, y - r - .42, .5, al * s, { c: K.plus }); Dc.mot(NF[i], v ? 0 : 7.6, v ? y + .02 : y, v ? .66 : .84, al * tx[i], { c: K.FE }); });
      const p = un(t, T.produit); if (p > 0) { if (v) lab(_('F varie comme q₁ × q₂', 'F varies as q₁ × q₂'), 0, -4.3, p, Dc.P.rose, .58); else { R.forEach(([y], i) => Dc.mot(['1 × 1', '2 × 1', '2 × 2'][i], 7.6, y - .78, .46, p, { c: GREY })); lab(_('F varie comme q₁ × q₂', 'F varies as q₁ × q₂'), v ? 0 : -1.0, -3.55, p, Dc.P.rose, .56); } }
    },

    3(t) {
      const v = D.v, r1 = 1, x = keys(t, 1, [[T.loin - .6, T.loin + .3, 2], [T.d3 - .7, T.d3 + .2, 3], [T.moitie - 1.2, T.moitie + .2, .5], [T.carre - 1.6, T.carre + 1.4, 3]]), F = 1 / x / x, u = v ? 2.42 : 4.05, X0 = v ? -4.3 : -7.4, yb = v ? 3.35 : 2.35, XM = v ? 3.75 : 3.95, w = XM * u, h = v ? 5.0 : 3.7, yg = v ? -1.55 : -1.55;
      const G = Dc.graphe({ x: X0 + w / 2, y: yg, w, h, xmin: 0, xmax: XM, ymin: 0, ymax: 4.5, xs: [.5, 1, 2, 3], ys: [1, 4], fx: q => q === .5 ? 'r/2' : q === 1 ? 'r' : q + 'r', fy: q => q === 1 ? 'F' : q + 'F', xt: _('distance', 'distance'), yt: _('force', 'force'), size: v ? .44 : .46, xty: .46 });
      G.axes(1); const f = q => 1 / q / q, c1 = un(t, T.carre, .6), passe = keys(t, 1, [[T.loin - .6, T.loin + .3, 2], [T.d3 - .7, T.d3 + .2, 3]]), mn = t > T.moitie - 1.2 ? t > T.carre - 1.6 ? .5 : Math.min(1, x) : 1;
      G.trace(f, K.FE, passe, 1, { de: mn, w: .12 }); if (c1 > 0) G.trace(f, K.FE, XM, c1, { de: .46, w: .12 });
      const xx = X0 + x * u, l = 1.9 * F, rA = v ? .42 : .5; D.ligne([[xx, yb], G.P(x, F)], GREY, .05, .9, { tirets: 1 });
      Cp.charge(X0, yb, rA, 1, 1); Cp.charge(xx, yb, rA, 1, 1); Dc.vec(xx + rA + .05, yb, l, 0, K.FE, { w: .17 }); G.point(x, F, K.FE, 1, .19);
      const ym = yb + (v ? .95 : 1.0); Dc.cote(X0, ym, xx, ym, x > .4 ? (Math.abs(x - 1) < .02 ? 'r' : Math.abs(x - 2) < .02 ? '2r' : Math.abs(x - 3) < .02 ? '3r' : Math.abs(x - .5) < .02 ? 'r/2' : '') : '', 1, { size: .54 });
      const n = (T_, s, q, dx, dy) => { const a = un(t, T_); if (a > 0) { const [a1, b1] = G.P(q, f(q)); Dc.mot(s, a1 + dx, b1 + dy, .56, a, { c: K.FE }); } }; n(T.quart, 'F/4', 2, .15, .62); n(T.neuvieme, 'F/9', 3, v ? .1 : 0, v ? .95 : .62); n(T.q4, '4F', .5, .85, .1);
      const k = un(t, T.carre); if (k > 0) { const [a, b] = v ? [1.4, -.2] : [.75, -.35]; D.carte(a, b, v ? 6.0 : 7.2, v ? 1.9 : 2.0, k); Dc.eq([_('F varie comme ', 'F varies as '), { f: ['1', 'r^2^'] }], a, b, v ? .58 : .66, k); }
    },

    4(t) {
      const v = D.v, b2 = dbt(4, 2), b3 = dbt(4, 3), A = scene(t, SC[4].t0 - 1, b2), B = scene(t, b2, b3), E = scene(t, b3);
      if (A > 0) {
        const y = v ? 3.4 : 2.3, e = v ? 2.6 : 3.4, r = v ? .85 : .88, l = v ? 1.35 : 2.2; CLB.paire(-e, e, y, [r, r], [1, 6], [1, 6], l, A, { z: .19 }); Dc.mot('q~1~', -e, y + r + .5, .6, A, { c: K.plus }); Dc.mot('q~2~', e, y + r + .5, .6, A, { c: K.plus }); Dc.cote(-e, y - r - .4, e, y - r - .4, 'r', A, { size: .56, cote: -1 });
        const h = un(t, T.haut), g = un(t, T.bas), k = un(t, T.k), m = un(t, T.milliards), Y = v ? -1.55 : -1.45, z = v ? 1.0 : 1.12; D.carte(0, Y, v ? 9.4 : 10.6, v ? 3.3 : 3.2, A * Math.max(h, .001)); Dc.eq(['F~E~ = ', { t: k > .5 ? 'k' : '?', c: C.Fg, al: Math.max(g, k) }, ' ', { f: [{ t: '|q~1~q~2~|', c: K.plus, al: h }, { t: 'r^2^', c: C.d, al: g }] }], 0, Y, z, A * h);
        if (m > 0) lab('k = ' + pt('8,99 × 10⁹ N·m²/C²'), 0, v ? -4.35 : -3.6, A * m, Dc.P.violet, .56);
      }
      if (B > 0) {                                                                                 // the weight of 600 000 cars: rows that go on and on
        const g = seg(t, b2 + .3, T.poids + .9), y0 = v ? -2.5 : -1.1; Dc.sol(y0 + .1, 'beton'); const R = v ? 5 : 6; D.groupe(B, () => { for (let i = R - 1; i >= 0; i--) { const z = (v ? .46 : .5) * .80 ** i, y = y0 - 1.5 + (v ? 2.5 : 2.35) * (1 - .74 ** i) / .74 * .72, pas = 4.9 * z, n = Math.ceil((D.bords.r + 2) / pas); for (let j = -n; j <= n; j++) if (hasard(i * 57 + j + 90) < g * 1.4 - .2) Dc.auto(j * pas + (i % 2 ? pas / 2 : 0), y, z, { c: ['#d8322a', '#1f55e0', '#e9edf5', '#3a4056', '#12884f', '#e9b44c', '#8f98ad'][Math.floor(hasard(i * 31 + j * 7 + 400) * 7)] }); } });
        const y = v ? 3.8 : 2.35, n = Math.round(600000 * seg(t, b2 + .3, T.poids + .9) / 10000) * 10000, e = v ? 2.2 : 3.4; Cp.charge(-e, y, v ? .55 : .6, 1, B, { nom: '1 C', dy: -1.05, size: .54 }); Cp.charge(e, y, v ? .55 : .6, 1, B, { nom: '1 C', dy: -1.05, size: .54 }); Dc.vec(-e - .7, y, v ? -1.9 : -3.6, 0, K.FE, { al: B, w: .24 }); Dc.vec(e + .7, y, v ? 1.9 : 3.6, 0, K.FE, { al: B, w: .24 }); Dc.cote(-e, y + .92, e, y + .92, '1 m', B, { size: .5 }); lab(Dc.nb(n) + _(' autos', ' cars'), 0, v ? .9 : .62, B * seg(t, b2 + .3, b2 + .7), '#ffffff', .62);
      }
      if (E > 0) {
        const k = un(t, T.micro); Cp.ballon(v ? 0 : -5.6, v ? 2.7 : .3, v ? 3.9 : 5.0, { al: E, q: -1, n: 9, large: 330, a: 90, z: .22 }); const X = v ? 0 : 3.6, W = v ? 10 : 10.4;
        Cp.feuille(X, v ? -2.4 : 0, W, [[['1 µC = ', { t: pt('0,000 001 C'), c: K.moins }], k], [['1 µC = 10⁻⁶ C'], un(t, T.micro + .8)], [['1 nC = 10⁻⁹ C'], un(t, T.micro + 1.8)]], { al: E, size: v ? .68 : .76, e: .42 });
      }
    },

    5(t) {
      const v = D.v, b1 = dbt(5, 1), A = scene(t, SC[5].t0 - 1, b1), B = scene(t, b1);
      if (A > 0) {
        const g = un(t, T.grandeur), y = v ? 3.0 : 2.0; Cp.charge(v ? -2.4 : -3.4, y, v ? 1.0 : 1.05, 1, A, { nom: '+3 µC', dy: -1.65, size: .64, c: K.plus }); Cp.charge(v ? 2.4 : 3.4, y, v ? 1.0 : 1.05, -1, A, { nom: '−4 µC', dy: -1.65, size: .64, c: K.moins });
        const Y = v ? -2.4 : -2.0, W = v ? 10.6 : 12.8; D.carte(0, Y, W, v ? 2.8 : 2.7, A * g); Dc.eq(['F~E~ = k ', { f: [[{ t: pt(v ? '3 × 10⁻⁶ × 4 × 10⁻⁶' : '3,0 × 10⁻⁶ × 4,0 × 10⁻⁶') }], 'r^2^'] }], 0, Y, v ? .68 : .84, A * g); lab(_('sans le signe', 'without the sign'), v ? 0 : 0, v ? .15 : .1, A * un(t, T.grandeur + .5), Dc.P.jaune || Dc.P.or, .5);
      }
      if (B > 0) {
        const R = [[1, 1, 1, T.memes, T.ecartent], [-1, -1, 1, T.memes, T.ecartent], [1, -1, -1, T.contraires, T.face]], H = v ? [3.7, .4, -2.9] : [2.55, 0, -2.55], e = v ? 1.95 : 2.6, r = v ? .72 : .8, x = v ? 0 : -1.6;
        R.forEach(([a, b, s, t1, t2], i) => { const al = B * seg(t, t1 - .5 + (i === 1 ? .15 : 0), t1 + (i === 1 ? .15 : 0)), k = seg(t, t2 - .3, t2 + .4), l = s > 0 ? (v ? 1.9 : 2.5) : (v ? .95 : 1.45); if (al < .01) return; Cp.charge(x - e, H[i], r, a, al); Cp.charge(x + e, H[i], r, b, al); const d = r + .08; if (k > 0) { Dc.vec(x - e - s * d, H[i], -s * l, 0, K.FE, { al, k, w: .19 }); Dc.vec(x + e + s * d, H[i], s * l, 0, K.FE, { al, k, w: .19 }); } lab(s > 0 ? _('répulsion', 'repulsion') : _('attraction', 'attraction'), v ? 0 : 7.0, v ? H[i] + 1.15 : H[i], al * seg(t, t2, t2 + .4), s > 0 ? Dc.P.rose : Dc.P.violet, .56); });
      }
    },

    6(t) {
      const v = D.v, X = v ? 0 : -5.45, y = v ? 3.1 : .6, e = v ? 2.5 : 2.2, z = v ? 2.9 : 3.2, f = un(t, T.force), p = un(t, T.pese), q = un(t, T.q), l = v ? 1.2 : 1.15;
      [-1, 1].forEach(s => { Cp.ballon(X + s * e, y, z, { q: -1, n: 7, large: 300, a: 90, z: .19 }); Dc.mot(pt('−0,50 µC'), X + s * e, y - z * .5 - (v ? .75 : .85), .54, q, { c: K.moins }); if (f > 0) Dc.vec(X + s * (e + z * .47), y + .1, s * l, 0, K.FE, { al: f, w: .17 }); if (p > 0) Dc.vec(X + s * e, y - z * .05, 0, -l * 1.0, FG, { al: p, w: .17 }); });
      Dc.cote(X - e, y + z * .5 + .35, X + e, y + z * .5 + .35, '30 cm', un(t, T.r), { size: .54 });
      const m = un(t, T.metres), r2 = un(t, T.rcarre), sz = v ? .56 : .60;
      Cp.feuille(v ? 0 : 5.1, v ? -2.9 : 0, v ? 10.8 : 10.2, [
        [['F~E~ = k ', { f: ['|q~1~q~2~|', { t: 'r^2^', c: C.d }] }], un(t, dbt(6, 0) + .8)],
        [['F~E~ = ', { f: [pt('8,99 × 10⁹ × (0,50 × 10⁻⁶)²'), [{ t: pt('0,30'), c: C.d }, { t: '^2^', c: C.d, al: r2 }]] }], m, v ? .5 : .56],
        [['F~E~ = ', { t: pt('0,025 N'), c: K.FE }], f, v ? .66 : .74],
        [[{ t: _('poids d’un ballon de 2,5 g : 0,025 N', 'weight of a 2.5 g balloon: 0.025 N'), c: FG, w: 650 }], p, v ? .46 : .48]], { size: sz, e: v ? .26 : .38 });
    },

    7(t) {
      const v = D.v, b1 = dbt(7, 1), b2 = dbt(7, 2), b3 = dbt(7, 3), A = scene(t, SC[7].t0 - 1, b1), B = scene(t, b1, b3), E = scene(t, b3);
      if (A > 0) {
        const j = un(t, T.jumelle), P = v ? [[0, 2.7], [0, -2.3]] : [[-5.0, .3], [5.0, .3]], W = v ? 8.6 : 8.6, H = v ? 3.4 : 3.6;
        [[_('électricité', 'electricity'), ['F~E~ = ', { t: 'k', c: K.FE }, ' ', { f: [{ t: '|q~1~q~2~|', c: K.FE }, 'r^2^'] }], K.FE, 1], [_('gravité', 'gravity'), ['F~g~ = ', { t: 'G', c: FG }, ' ', { f: [{ t: 'm~1~m~2~', c: FG }, 'r^2^'] }], FG, j]].forEach(([n, F, c, a], i) => { D.carte(P[i][0], P[i][1], W, H, A * a); D.big(n, P[i][0], P[i][1] + H / 2 + .5, .6, A * a, { c, w: 700 }); Dc.eq(F, P[i][0], P[i][1], .98, A * a); });
      }
      if (B > 0) {
        const k = seg(t, b2 - .5, b2 + .2), X = v ? 0 : L(0, -5.6, k), Y = v ? L(1.1, 3.0, k) : L(-.1, .4, k), r = v ? L(2.7, 1.75, k) : L(2.75, 2.4, k), a = 25 + t * 38, [ex, ey] = Ph.pol(X, Y, r, a), f = un(t, T.forces);
        D.ring(X, Y, r, B, '#aeb8d0', .05); D.ball(K.plus, X, Y, .42, B); Cp.signe_(X, Y, .22, 1, B); D.electron(ex, ey, B, 1.7); if (f > 0) { const u = [Math.cos(Ph.rad(a)), Math.sin(Ph.rad(a))]; Dc.vec(ex - u[0] * .34, ey - u[1] * .34, -u[0] * r * .55, -u[1] * r * .55, K.FE, { al: B * f, w: .17 }); }
        lab(_('proton', 'proton'), X, Y - .95, B * (1 - k), '#ffffff', .46);
        const Z = [['F~E~ = ', { t: pt('8,2 × 10⁻⁸ N'), c: K.FE }], ['F~g~ = ', { t: pt('3,6 × 10⁻⁴⁷ N'), c: FG }]], q = un(t, T.quarante);
        if (k < 1) { const al = B * f * (1 - k); Dc.eq(Z[0], v ? 0 : 6.2, v ? -3.1 : .7, .66, al); Dc.eq(Z[1], v ? 0 : 6.2, v ? -4.2 : -.6, .66, al); }
        if (k > 0) { const N = '2270000000000000000000000000000000000000', n = Math.max(1, Math.floor(40 * seg(t, b2 + 1.4, T.quarante + .5))), li = [[0, 16], [16, 28], [28, 40]].map(([a, b]) => { let q = ''; for (let i = a; i < Math.min(n, b); i++) q += (i > a && (40 - i) % 3 === 0 ? ' ' : '') + N[i]; return q; }); Cp.feuille(v ? 0 : 4.6, v ? -2.4 : 0, v ? 10.6 : 11.0, [[Z[0], 1], [Z[1], 1], [[{ f: ['F~E~', 'F~g~'] }, ' = ', { t: pt('2,3 × 10³⁹') }], q], ...li.map((s, i) => [[{ t: s || ' ', c: K.FE, w: 700 }], s ? 1 : 0, v ? .44 : .5, i ? -.18 : .05])], { al: B * k, size: v ? .56 : .62, e: v ? .24 : .32 }); }
      }
      if (E > 0) {                                                                                 // two neutral people: the arrows cancel; then the Earth, where gravity only adds
        const m = T.additionne - 1.1, e1 = E * (1 - seg(t, m - .2, m + .3)), e2 = E * seg(t, m - .1, m + .4), an = un(t, T.annulent, .7);
        if (e1 > 0) { const z = v ? 3.1 : 3.0, y = v ? -3.6 : -3.3, x = v ? 2.5 : 4.0; Dc.sol(y, 'bois'); [-1, 1].forEach((s, i) => { Dc.perso(s * x, y, z, { al: e1, sens: -s, ...Dc.GENS[i ? 3 : 1], pose: 'debout' }); for (let j = 0; j < 10; j++) { const a = s * x + (hasard(j + i * 40) - .5) * z * .20, b = y + z * (.35 + 1.2 * hasard(j + 9 + i * 40)); Cp.pastille(a, b, j % 2 ? 1 : -1, e1, .17); } }); const l = L(v ? 1.5 : 2.5, v ? 1.5 : 2.5, 1), yy = y + z * 1.95; [-1, 1].forEach(s => { Dc.vec(s * x, yy, -s * l, 0, K.FE, { al: e1, w: .16 }); Dc.vec(s * x, yy, s * l, 0, '#2b62e3', { al: e1, w: .16 }); }); lab(_('attractions et répulsions : total 0', 'attractions and repulsions: total 0'), 0, v ? 4.6 : 3.55, e1 * an, '#ffffff', .52); }
        if (e2 > 0) { const R = v ? 2.5 : 2.35, Y = v ? .5 : -.2; Ph.astre('terre', 0, Y, R, { rot: t * 6, al: e2 }); const n = 12, k = seg(t, T.additionne - .4, T.additionne + .6); for (let i = 0; i < n; i++) { const a = i * 360 / n + 15, [x, y] = Ph.pol(0, Y, R + (v ? 1.9 : 1.75), a), u = [Math.cos(Ph.rad(a)), Math.sin(Ph.rad(a))]; Dc.vec(x, y, -u[0] * (v ? 1.7 : 1.55), -u[1] * (v ? 1.7 : 1.55), FG, { al: e2, k, w: .17 }); } lab(v ? _('la gravité s’additionne', 'gravity adds up') : _('la gravité|s’additionne', 'gravity|adds up'), v ? 0 : 7.4, v ? -5.0 : -.2, e2 * un(t, T.additionne + .5), Dc.P.violet, .56); }
      }
    },

    bilan(t) {
      const v = D.v, y = v ? 2.6 : 1.6, e = v ? 2.2 : 3.2, x = e + .35 * Math.sin(t * .9), F = (e / x) ** 2, l = (v ? 1.6 : 2.6) * F, r = v ? .85 : .95, p = un(t, T.bp), c = un(t, T.bc), f = un(t, T.bf), s = un(t, T.bs);
      CLB.paire(-x, x, y, [r, r], [1, 6], [1, 6], l, 1, { z: .19, k: Math.max(.999, f) }); Dc.mot('q~1~', -x, y + r + .5, .6, 1, { c: K.plus }); Dc.mot('q~2~', x, y + r + .5, .6, 1, { c: K.plus }); Dc.cote(-x, y - r - .4, x, y - r - .4, 'r', 1, { size: .56, cote: -1 });
      const Y = v ? -2.4 : -2.2; D.carte(0, Y, v ? 9.4 : 10.0, v ? 3.2 : 3.0, 1); Dc.eq(['F~E~ = k ', { f: [{ t: '|q~1~q~2~|', c: p > .5 ? K.FE : INK }, { t: 'r^2^', c: c > .5 ? C.d : INK }] }], 0, Y, 1.06, 1);
    }
  };
}

const PLANCHES = {
  schema: d => Dc.sur(d, () => {
    const K = Cp.C, e = 4.2, y = .55, r = 1.0; Cp.charge(-e, y, r, 1); Cp.charge(e, y, r, -1); Dc.vec(-e + r + .08, y, 1.95, 0, K.FE, { w: .2 }); Dc.vec(e - r - .08, y, -1.95, 0, K.FE, { w: .2 });
    D.ligne([[-e, y - 1.2], [-e, -2.3]], GREY, .05, 1, { tirets: 1 }); D.ligne([[e, y - 1.2], [e, -2.3]], GREY, .05, 1, { tirets: 1 }); Dc.cote(-e, -1.75, e, -1.75, '', 1, {});
  })
};
