B.images('canal', 'glc', 'pompe0', 'pompe1', 'sym0', 'sym1');
charger({ bact: 'proteines/bact.webp' });

function creerFilm({ at, SC, _, LG }) {
  const T = {
    descend: at(0, 0, 'descend'), pousser: at(0, 0, 'pousser'), tiers: at(0, 1, 'tiers'), ions: at(0, 1, 'ions'), bact: at(0, 2, 'bact'),
    na: at(1, 0, 'na'), k: at(1, 0, 'k'), fuient: at(1, 1, 'fuient'), ramene: at(1, 2, 'ramene'), nrj: at(1, 2, 'energie'),
    trois: at(2, 0, 'trois'), atp: at(2, 1, 'atp'), phos: at(2, 1, 'phos'), forme: at(2, 1, 'forme'), sortent: at(2, 2, 'sortent'), place: at(2, 2, 'place'), det: at(2, 3, 'detache'), forme2: at(2, 3, 'forme2'), entrent: at(2, 3, 'entrent'),
    tour: at(3, 0, 'tour'), deux: at(3, 0, 'deux'), fuit: at(3, 1, 'fuient'), neg: at(3, 1, 'neg'), pile: at(3, 2, 'pile'), signal: at(3, 2, 'signal'),
    rentrer: at(4, 0, 'rentrer'), glc: at(4, 0, 'glc'), suit: at(4, 1, 'suit'), contre: at(4, 1, 'contre'), pompe: at(4, 2, 'pompe'), paye: at(4, 2, 'paye'), sec: at(4, 3, 'sec'),
    ves: at(5, 0, 'ves'), touche: at(5, 1, 'touche'), fusion: at(5, 1, 'fusion'), vide: at(5, 2, 'vide'), insu: at(5, 2, 'insu'),
    endo: at(6, 0, 'endo'), phago: at(6, 1, 'phago'), avale: at(6, 1, 'avale'), pino: at(6, 2, 'pino'), gorgee: at(6, 2, 'gorgee'), recept: at(6, 3, 'recept'), choisit: at(6, 3, 'choisit')
  };
  const ease = x => { x = cl(x); return x * x * (3 - 2 * x); };
  const H = i => hasard(i), NA = '#8a5cf0', K = '#149a86', INS = '#c9187a', LDL = '#e8a21c', EAU = 'rgba(190,222,255,.95)';
  const large = () => D.v ? 6.4 : 13.6;
  const cotes = (y1, y0, al, x) => { x = x === undefined ? (D.v ? -5.2 : -10.2) : x; B.mots(_('extérieur', 'outside'), x, y1, .4, al, { al: 'left', c: '#2a5fb0' }); B.mots(_('intérieur', 'inside'), x, y0, .4, al, { al: 'left', c: '#a05a14' }); };
  const na = (x, y, al, r = .3) => D.ball(NA, x, y, r, al, r * D.u < 9 ? '' : 'Na⁺', { tc: '#fff' }), k_ = (x, y, al, r = .33) => D.ball(K, x, y, r, al, r * D.u < 9 ? '' : 'K⁺', { tc: '#fff' });
  /* places on the pump: ions in its pocket, open to the inside (0) or to the outside (1), and the place of the phosphate */
  const poche3 = (i, o) => [(i - 1) * .52, L(-.2, .18, o)], poche2 = (i, o) => [(i - .5) * .66, L(-.18, .16, o)], PH = [2.82, -3.02];
  const pompe = (x, y, s, o, al = 1) => { B.img('pompe1', x, y, s, al); B.img('pompe0', x, y, s, al * o); };
  /* one full cycle of the pump, u from 0 to 1: used where the pump works in the background */
  const tour = (x, y, s, u, al, n = 0) => {
    const o = seg(u, .30, .38) * (1 - seg(u, .76, .84)), p = q => [x + q[0] * s, y + q[1] * s]; pompe(x, y, s, o, al);
    for (let i = 0; i < 3; i++) { const q = p(poche3(i, o)), a = mix([q[0], y - 3.6 * s], q, seg(u, .02 + i * .03, .16 + i * .03)), b = seg(u, .40 + i * .02, .56 + i * .02), f = b > 0 ? mix(q, [q[0] + (i - 1) * .7 * s, y + 4 * s], b) : a; if (u < .6) na(f[0], f[1], al * seg(u, .01, .05) * (1 - seg(b, .7, 1)), .27 * s); }
    for (let i = 0; i < 2; i++) { const q = p(poche2(i, o)), a = mix([q[0], y + 3.8 * s], q, seg(u, .52 + i * .03, .66 + i * .03)), b = seg(u, .86, .99), f = b > 0 ? mix(q, [q[0] + (i - .5) * .8 * s, y - 3.6 * s], b) : a; if (u > .5) k_(f[0], f[1], al * seg(u, .5, .56) * (1 - seg(b, .7, 1)), .31 * s); }
    const P = p(PH), a = seg(u, .17, .27); if (u < .5) D.atp(P[0] + 1.6 * s * (1 - a) + 1.25 * s, P[1] - .2 * s * (1 - a), 0, u < .30 ? 3 : 2, al * seg(u, .15, .22) * (1 - seg(u, .36, .5)), Math.max(.5 * s, 12 / D.u)); D.ball('P', P[0], P[1], .3 * s, al * seg(u, .28, .30) * (1 - seg(u, .68, .76)), 'P');
  };
  /* a crowd of ions that hold their place on one side */
  const foule = (n, f, x0, x1, y0, y1, al, t, r, d = 0) => { for (let i = 0; i < n; i++) f(L(x0, x1, (i + .5) / n) + .16 * Math.sin(t * .9 + i * 2 + d), L(y0, y1, ((i * 5 + 2) % 7) / 6) + .12 * Math.sin(t * 1.2 + i + d), al, r); };
  const amas = (x, y, r, al, c = INS) => { for (const [a, b] of [[-.55, .3], [.55, .3], [0, -.55], [0, .1]]) D.ball(c, x + a * r, y + b * r, r * .62, al); };
  const ldl = (x, y, r, al) => { D.ball(LDL, x, y, r, al); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + .4; D.ball('#fff0b8', x + r * .62 * Math.cos(a), y + r * .62 * Math.sin(a), r * .16, al); } };
  const recepteur = (x, y, a, s, al) => { const c = Math.cos(a), i = Math.sin(a), P = (l, m) => [x + s * (l * c - m * i), y + s * (l * i + m * c)]; for (const [k, w] of [['#0c6b4a', .30], ['#25b07d', .18]]) { B.ligne([P(-.62, 0), P(.72, 0)], k, w * s, al); B.ligne([P(1.12, .46), P(.72, .30), P(.72, -.30), P(1.12, -.46)], k, w * s, al); } };

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, b1 = SC[0].beats[1].t0, b2 = SC[0].beats[2].t0, a = seg(t, s, s + .5) * (1 - seg(t, b1 - .3, b1 + .1)), c = seg(t, b1 - .1, b1 + .5) * (1 - seg(t, b2 - .3, b2 + .1)), f = seg(t, b2 - .1, b2 + .5);
      if (a > 0) { // the slope
        const W = v ? 5 : 8, h = v ? 2.6 : 2.4, pente = x => h * Math.tanh(-x / (v ? 1.7 : 2.6)), pts = Array.from({ length: 60 }, (_, i) => { const x = L(-W, W, i / 59); return [x, pente(x) - .6]; });
        B.ligne([...pts, [W, -4], [-W, -4]], '#fff', 0, a, { ferme: 1, fond: 'rgba(143,176,226,.55)' }); B.ligne(pts, '#6f8fc4', .16, a);
        const d = seg(t, T.descend - .7, T.descend + 1), m = seg(t, T.pousser - .9, T.pousser + 1.1), x = L(L(-W * .72, W * .66, d), -W * .5, m), r = v ? .75 : .85, y = pente(x) - .6 + r + .06; B.tourne(x, y, -x / r, () => { D.ball('#f08a24', x, y, r, a); D.ligne(Array.from({ length: 9 }, (_, i) => [x - r * .9 * Math.cos(i / 8 * 3.14), y + r * .28 * Math.sin(i / 8 * 3.14)]), '#8f4a06', .08, a); });
        const e = vu(t, T.pousser - 1.1, b1 + .5); D.arrow(x + r + 1.9, y - .6, x + r + .35, y + .1, a * e, GREEN, .3); D.pill(_('énergie', 'energy'), x + r + (v ? 1.9 : 3), y - (v ? 1.3 : .8), { al: a * e, size: .5, bg: '#c9efd9' }); D.arrow(x + r + .3, y + .3, x + r + 1.8, y - .4, a * vu(t, T.descend - .5, T.descend + .9), INK, .14);
      }
      if (c > 0) { // pumps at work and the share of the energy
        const S = v ? .72 : .8, Y = v ? 1.2 : .1, X = v ? [-3.1, 1.9] : [-7.4, 0], W = large(); B.milieux(Y + 1.5 * S, Y - 1.5 * S, c); B.bicouche(-W, W, Y, t, { s: S, al: c, trous: X.map(x => [x - 2.6 * S, x + 2.6 * S]) }); X.forEach((x, i) => tour(x, Y, S, ((t - b1) / 3.2 + .1 + i * .45) % 1, c));
        const q = seg(t, T.tiers - .4, T.tiers + .5), x = v ? 0 : 7.6, y = v ? -4 : .1, r = v ? 1.35 : 2.1, g = D.g; g.globalAlpha = c * q; D.g.fillStyle = '#ffffff'; g.beginPath(); g.arc(D.X(x), D.Y(y), (r + .22) * D.u, 0, 7); g.fill(); g.fillStyle = '#d5dbea'; g.beginPath(); g.arc(D.X(x), D.Y(y), r * D.u, 0, 7); g.fill(); g.fillStyle = '#f08a24'; g.beginPath(); g.moveTo(D.X(x), D.Y(y)); g.arc(D.X(x), D.Y(y), r * D.u, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * .32 * q); g.closePath(); g.fill(); g.globalAlpha = 1;
        D.pill(_('énergie de la cellule', 'energy of the cell'), x, y - r - .75, { al: c * q, size: .42 }); B.mots(_('ions', 'ions'), x + r * .5, y + r * .34, .42, c * q, { c: '#fff', w: 700 });
      }
      if (f > 0) { // a white blood cell swallows
        const Y = v ? .4 : .2, u = seg(t, T.bact - .8, T.bact + 1.7), w = v ? 2 : 2.2, h = u * (v ? 3.6 : 3.9), W = large(), p = B.poche(-W, W, Y, [[0, L(w, w * .72, u), h, .9 * bump(u, 0, 1.15)]]); B.cotes(p, f); B.peau(p, t, { s: .62, al: f }); D.pic('bact', 0, L(v ? 3.6 : 3.2, Y - h * .52, seg(u, 0, .8)), v ? 3 : 3.4, f, .3 + .15 * Math.sin(t)); D.pill(_('bactérie', 'bacterium'), v ? 3.2 : 4.6, v ? 3.4 : 2.9, { al: f * (1 - seg(u, .5, .8)), size: .48, bg: '#dcefc0' });
      }
    },

    1(t) {
      const v = D.v, s = SC[1].t0, a = seg(t, s, s + .5), S = v ? .85 : .95, Y = 0, W = large(), h = v ? 4.7 : 3.7, xa = v ? -3.3 : -7.4, xb = v ? 3.3 : 7.4, b2 = SC[1].beats[2].t0, g = seg(t, b2 - .2, b2 + .5), n = seg(t, T.na - .3, T.na + .3), k = seg(t, T.k - .3, T.k + .3), xm = v ? .4 : 0;
      B.milieux(Y + 1.5 * S, Y - 1.5 * S, a); cotes(Y + h, Y - h, a); const c = seg(t, T.fuient - 1, T.fuient - .3), sc = v ? .58 : .8;
      const trous = []; if (c > .5) trous.push([xa - 1.35 * sc, xa + 1.35 * sc], [xb - 1.35 * sc, xb + 1.35 * sc]); if (g > .5) trous.push([xm - 2.4 * S * (v ? .75 : 1), xm + 2.4 * S * (v ? .75 : 1)]); B.bicouche(-W, W, Y, t, { s: S, al: a, trous });
      const r = v ? .25 : .3; foule(v ? 11 : 20, na, -W * .84, W * .84, Y + 2.1 * S, Y + h - .55, n, t, r); foule(2, na, -W * .3, W * .7, Y - 2.9 * S, Y - 2.6 * S, n, t, r, 4); foule(v ? 11 : 20, k_, -W * .84, W * .84, Y - 2.1 * S, Y - h + .55, k, t, r, 2); foule(2, k_, -W * .46, W * .47, Y + (v ? 4.9 : 3.95), Y + (v ? 4.8 : 3.85), k, t, r, 7);
      for (const [x, dir, f] of [[xa, -1, na], [xb, 1, k_]]) { B.img('canal', x, Y, sc, c); if (t > T.fuient - .3) for (let i = 0; i < 3; i++) { const u = ((t - T.fuient + .3) / 2.6 + i / 3) % 1; f(x + .1 * Math.sin(i + u * 9), Y + dir * L(-h * .8, h * .8, u), bump(u, 0, 1) ** .5, r); } D.arrow(x + (v ? 1 : 1.6), Y - dir * 1.5, x + (v ? 1 : 1.6), Y + dir * 1.5, seg(t, T.fuient - .1, T.fuient + .4), dir < 0 ? NA : K, .18); }
      if (g > 0) { const z = S * (v ? .72 : .95); tour(xm, Y, z, t < T.ramene - 1 ? 0 : ((t - T.ramene + 1) / 4) % 1, g); }
      D.pill(_('transport actif', 'active transport'), xm - (v ? 0 : 0), Y + (v ? h + .1 : h - .1), { al: seg(t, T.nrj + .5, T.nrj + 1), size: .5, bg: '#ffdcae' });
    },

    2(t) {
      const v = D.v, s = SC[2].t0, a = seg(t, s, s + .5), S = v ? 1.02 : 1, x = v ? -.6 : -1, Y = v ? .5 : .75, W = large(), y1 = v ? 4.6 : 3.9, y0 = v ? -5.3 : -3.95; const P = q => [x + q[0] * S, Y + q[1] * S], ph = P(PH);
      const o = seg(t, T.forme - .3, T.forme + .4) * (1 - seg(t, T.forme2 - .3, T.forme2 + .4));
      B.milieux(Y + 1.5 * S, Y - 1.5 * S, a); cotes(v ? 5.2 : y1 - .1, v ? -5.3 : y0, a); B.bicouche(-W, W, Y, t, { s: S, al: a, trous: [[x - 2.7 * S, x + 2.6 * S]] }); pompe(x, Y, S, o, a);
      // the crowds
      if (v) { foule(5, na, -4.6, 4.8, Y + 3.6, Y + 4.1, a, t, .3); foule(3, k_, -4.6, 1.2, Y - 4.4, Y - 5.1, a, t, .33, 3); } else { foule(7, na, -10, -4.4, Y + 1.9, Y + 2.9, a, t, .3); foule(6, na, 3.6, 10, Y + 1.85, Y + 2.3, a, t, .3, 5); foule(7, k_, -10, -4.6, Y - 2.1, Y - 3.9, a, t, .33, 3); foule(3, k_, 7.6, 10.4, Y - 2, Y - 3.8, a, t, .33, 8); }
      // three sodium ions: from the inside to the pocket, then outside
      for (let i = 0; i < 3; i++) { const q = P(poche3(i, o)), e = seg(t, T.trois - .3 + i * .28, T.trois + .6 + i * .28), z = seg(t, T.sortent - .5 + i * .2, T.sortent + .7 + i * .2), d = [q[0] + (i - 1) * .9 * S - .3, Y - 3.9 * S - (v ? .5 : 0)], f = [q[0] + (i - 1) * (v ? 1.1 : 1.6), Y + (v ? 3.9 : 2.95) - (i === 1 ? 0 : .15)], c = z > 0 ? mix(q, f, z) : mix(d, q, e); na(c[0] + (e < .02 ? .08 * Math.sin(t * 2 + i) : 0), c[1], a, .31 * S); }
      // two potassium ions: from the outside to the pocket, then inside
      for (let i = 0; i < 2; i++) { const q = P(poche2(i, o)), e = seg(t, T.place - .7 + i * .3, T.place + .4 + i * .3), z = seg(t, T.entrent - .5 + i * .2, T.entrent + .7 + i * .2), d = [x + (i ? 1.9 : -2) * S, Y + (v ? 3 : 2.95)], f = [q[0] + (i - .5) * 1.4, Y - 3.9 * S], c = z > 0 ? mix(q, f, z) : [L(d[0], q[0], seg(e, 0, .5)), L(d[1], q[1], seg(e, .3, 1))]; k_(c[0], c[1], a, .34 * S); }
      // ATP brings a phosphate, ADP leaves
      const e = seg(t, T.atp - .7, T.atp + .3), z = seg(t, T.phos + .3, T.phos + 1.4), Z = v ? .62 : .7, bx = ph[0] + 1.6 * Z, bout = v ? [ph[0] - 1.8, ph[1] - 1.9] : [bx + 3.6, ph[1] - .15]; if (t > T.atp - .8 && z < 1) { const c = z > 0 ? mix([bx, ph[1]], bout, z) : mix(v ? [bx, ph[1] - 2.2] : [bx + 3.4, ph[1] - .3], [bx, ph[1]], e); D.atp(c[0], c[1], 0, t < T.phos + .1 ? 3 : 2, a * seg(e, 0, .3) * (1 - seg(z, .75, 1)), Z); D.pill(t < T.phos + .1 ? 'ATP' : 'ADP', c[0] + (v ? .1 : .6), c[1] - 1, { al: a * seg(e, .3, .6) * (1 - seg(z, .6, .9)), size: .46, bg: '#ffe08a' }); }
      const d = seg(t, T.det - .3, T.det + .9); if (t > T.phos + .1) D.ball('P', ph[0] + d * (v ? .8 : 2.4), ph[1] - d * (v ? 1.9 : .5), .42 * S, a * (1 - seg(d, .75, 1)), 'P');
      D.pill(_('trois Na⁺ sortent', 'three Na⁺ leave'), v ? 3 : 6.6, v ? 5.25 : 3.75, { al: vu(t, T.sortent + .2, T.det - .2), size: .46, bg: '#e2d8fd' }); D.pill(_('deux K⁺ entrent', 'two K⁺ go in'), v ? 3 : -4.4, v ? -5.2 : -3.95, { al: seg(t, T.entrent + .2, T.entrent + .6), size: .46, bg: '#c6efe8' });
    },

    3(t) {
      const v = D.v, s = SC[3].t0, a = seg(t, s, s + .5), S = v ? .85 : .9, Y = v ? .8 : .4, W = large(), x = v ? -2.4 : -5.4, xc = v ? 2.6 : 1.6, sc = v ? .62 : .8, b2 = SC[3].beats[2].t0, c = seg(t, T.fuit - .8, T.fuit - .1);
      B.milieux(Y + 1.5 * S, Y - 1.5 * S, a); cotes(v ? 5.2 : 3.75, v ? -5.2 : -3.85, a, v ? -5.2 : -10.2); const z = v ? .72 : .85; const trous = [[x - 2.65 * z, x + 2.6 * z]]; if (c > .5) trous.push([xc - 1.35 * sc, xc + 1.35 * sc]); B.bicouche(-W, W, Y, t, { s: S, al: a, trous });
      // the signal runs along the membrane
      const g = seg(t, T.signal - .3, T.signal + .1); if (g > 0) { const u = ((t - T.signal + .3) / 1.9) % 1, X = L(-W, W, u); B.ligne([[X - 1.1, Y], [X - .3, Y + .1], [X, Y + 1.2 * S], [X + .3, Y - 1 * S], [X + .6, Y], [X + 1.3, Y]], '#fff', .5, g * .8); B.ligne([[X - 1.1, Y], [X - .3, Y + .1], [X, Y + 1.2 * S], [X + .3, Y - 1 * S], [X + .6, Y], [X + 1.3, Y]], '#e09a00', .24, g); }
      tour(x, Y, z, ((t - T.tour + 2.4) / 4.6) % 1, a);
      B.img('canal', xc, Y, sc, c); if (t > T.fuit - .3) for (let i = 0; i < 3; i++) { const u = ((t - T.fuit + .3) / 2.4 + i / 3) % 1; k_(xc + .08 * Math.sin(u * 9), Y + L(-3, 3, u) * (v ? 1 : .95), c * bump(u, 0, 1) ** .5, v ? .26 : .3); }
      const q = seg(t, T.neg - .4, T.neg + .6), n = v ? 12 : 26, tot = s < t ? seg(t, T.tour, T.neg + .6) : 0; for (let i = 0; i < n; i++) { const X = L(-W + 1, W - 1, (i + .5) / n); if (trous.some(q => X > q[0] - .3 && X < q[1] + .3)) continue; const al = a * seg(tot * n, (i * 5) % n, (i * 5) % n + 2); signe(X, Y + 2.05 * S, 1, al, S); signe(X, Y - 2.05 * S, 0, al, S); }
      function signe(X, y, plus, al, S) { D.ball(plus ? '#e0563c' : '#2f6be0', X, y, .23 * S, al, ''); const l = .12 * S; B.ligne([[X - l, y], [X + l, y]], '#fff', .055 * S, al); if (plus) B.ligne([[X, y - l], [X, y + l]], '#fff', .055 * S, al); }
      D.pill(_('3 charges +', '3 + charges'), x, Y + (v ? 3.7 : 3.05), { al: vu(t, T.tour + .1, T.fuit - .6), size: v ? .42 : .46, bg: '#e2d8fd' }); D.pill(_('2 charges +', '2 + charges'), x - (v ? .6 : 1), Y - (v ? 3.5 : 3.2), { al: vu(t, T.deux - .1, T.fuit - .6), size: v ? .42 : .46, bg: '#c6efe8' });
      // a battery and a voltmeter
      const p = seg(t, T.pile - .4, T.pile + .2), px = v ? 3.2 : 7.4, py = v ? -3.9 : Y; if (p > 0) { B.dans(px, py, v ? .72 : 1, () => { B.ligne([[-.32, 2.1], [.32, 2.1]], '#6b7288', .42, p); D.g.globalAlpha = p; const G = D.g, X = D.X(-.85), Yy = D.Y(1.95), w = 1.7 * D.u, h = 3.9 * D.u, r = .25 * D.u; const gr = G.createLinearGradient(X, 0, X + w, 0); gr.addColorStop(0, '#c9431f'); gr.addColorStop(.35, '#ff9a70'); gr.addColorStop(1, '#b23613'); G.fillStyle = gr; D.rr(X, Yy, w, h, r); G.fill(); const g2 = G.createLinearGradient(X, 0, X + w, 0); g2.addColorStop(0, '#1d49a8'); g2.addColorStop(.35, '#7fa6f6'); g2.addColorStop(1, '#173c8c'); G.fillStyle = g2; D.rr(X, Yy + h / 2, w, h / 2, r); G.fill(); G.globalAlpha = 1; B.mots('+', 0, 1, 1, p, { c: '#fff', w: 800 }); B.mots('−', 0, -1, 1, p, { c: '#fff', w: 800 }); }); }
    },

    4(t) {
      const v = D.v, s = SC[4].t0, a = seg(t, s, s + .5), S = v ? .8 : .95, Y = v ? .5 : .1, W = large(), xs = v ? 2.75 : 3.2, xp = v ? -2.75 : -6.2, z = v ? .72 : .9, p = seg(t, T.pompe - 1, T.pompe - .3), h = v ? 4.6 : 3.6, zp = v ? .66 : .84;
      const trous = [[xs - 2.75 * z, xs + 2.75 * z]]; if (p > .5) trous.push([xp - 2.65 * zp, xp + 2.6 * zp]); B.milieux(Y + 1.5 * S, Y - 1.5 * S, a); cotes(v ? 5.2 : 3.75, v ? -5.2 : -3.85, a); B.bicouche(-W, W, Y, t, { s: S, al: a, trous });
      foule(v ? 6 : 13, na, -W * .84, v ? .6 : 5.6, Y + 2.35 * S, Y + h - .7, a, t, v ? .26 : .3); const g = seg(t, T.glc - .6, T.glc); foule(3, sucre, xs + (v ? .3 : 3.2), xs + (v ? 2.6 : 7), Y + (v ? 3.2 : 2.5), Y + h - .5, g, t, .36, 3); foule(v ? 9 : 14, sucre, v ? -.6 : -1.6, v ? 5.2 : 10.4, Y - 2.6 * S - .3, Y - h + .3, g, t, .36, 1);
      function sucre(x, y, al, r) { B.sucre('glc', x, y, r, al, x + t * .1); }
      const d0 = T.rentrer - 1, u = t < d0 ? 0 : ((t - d0) / 3.6) % 1, o = seg(u, .42, .52) * (1 - seg(u, .88, .98)); B.img('sym0', xs, Y, z, a * (1 - .0 * o)); B.img('sym1', xs, Y, z, a * o);
      const NAp = [[.58, .6], [.6, -.56]], GP = [[-.34, .25], [-.31, -.18]], q = i => [xs + L(i[0][0], i[1][0], o) * z, Y + L(i[0][1], i[1][1], o) * z], A = q(NAp), G = q(GP), e1 = seg(u, .02, .20), e2 = seg(u, .16, .36), f = seg(u, .56, .82);
      const A1 = f > 0 ? mix(A, [A[0] + 1.6, Y - h * .82], f) : mix([xs + 2.2, Y + h * .8], A, e1), G1 = f > 0 ? mix(G, [G[0] - .7, Y - h * .85], f) : mix([xs - 1.9, Y + h * .85], G, e2); if (t > d0) { na(A1[0], A1[1], a * seg(u, 0, .05) * (1 - seg(f, .8, 1)), .33 * z); sucre(G1[0], G1[1], Math.min(a, g) * seg(u, .12, .18) * (1 - seg(f, .8, 1)), .56 * z); }
      // which way each one goes
      const e = vu(t, T.suit - .3, SC[4].beats[2].t0), k = vu(t, T.contre - .3, SC[4].beats[2].t0), xa = xs + (v ? 2.55 : 3.7), xb = xs - (v ? 2.55 : 3.7); D.arrow(xa, Y + 1.7, xa, Y - 1.7, e, NA, .22); D.arrow(xb, Y + 1.7, xb, Y - 1.7, k, BLUE, .22); D.pill(_('selon|son gradient', 'along|its gradient'), v ? 4.1 : xa + 2.1, v ? Y - 2.6 : Y, { al: e, size: v ? .38 : .42, bg: '#e2d8fd' }); D.pill(_('contre|son gradient', 'against|its gradient'), v ? -1.4 : xb - 2.1, v ? Y - 2.6 : Y, { al: k, size: v ? .38 : .42, bg: '#cfe0ff' });
      if (p > 0) { tour(xp, Y, zp, ((t - T.pompe + 1) / 3.8) % 1, p); if (t > T.paye - .2) D.pill('ATP', xp + (v ? 1.2 : 2.6), Y - (v ? 3.2 : 3.35), { al: seg(t, T.paye - .1, T.paye + .3), size: .46, bg: '#ffe08a' }); const m = seg(t, T.paye + .4, T.paye + 1.4); if (m > 0) D.courbe([xp + .5, Y + 3.1 * zp + .1], [xs - .3, Y + 3.1 * z], .10, m, 1, NA, .16); }
    },

    5(t) {
      const v = D.v, s = SC[5].t0, a = seg(t, s, s + .5), Y = v ? 1.3 : 1, W = large(), r = v ? 1.5 : 1.55, sz = v ? .55 : .6;
      // each vesicle: place, moment when it touches, moment when it opens
      const V = [[0, T.touche - .1, T.fusion - .1], ...(v ? [[-3.9, T.insu + 1.2, T.insu + 1.7], [3.9, T.insu + .3, T.insu + .8]] : [[-6.6, T.insu + .1, T.insu + .6], [6.6, T.insu + 1, T.insu + 1.5]])];
      const P = [], fermees = []; V.forEach(([x, a0, b0], i) => {
        const m = seg(t, a0 - 2.4, a0), o = t - b0, bas = Y - 2 * r - 1.3 - (i ? .5 : 0); if (o < 0) { fermees.push([x + (1 - m) * (i ? .5 * (x < 0 ? 1 : -1) : -.6) + .08 * Math.sin(t + i), L(i ? -5.6 + (v ? 0 : 1.6) : Math.min(bas, -2.8), Y - r - 1.9 * sz + 1.4 * sz * seg(o, -.35, 0), m) + .05 * (1 - m) * Math.sin(t * 1.3 + i), i]); return; }
        const u = cl(o / 2.4), w = L(.35, r * 1.5, ease(seg(o, 0, 2.2))), h = (2 * r + .5 * sz) * (1 - ease(seg(o, .25, 2.4))); P.push([x, w, h, 0, i, u]);
      });
      P.sort((p, q) => p[0] - q[0]); const c = B.poche(-W, W, Y, P); B.cotes(c, a); cotes(v ? 5.2 : 3.75, v ? -5.2 : -3.85, a); B.peau(c, t, { s: sz, al: a });
      const grains = (i, x, y, o) => { for (let j = 0; j < 7; j++) { const an = j / 7 * 6.283 + i, q = j ? .56 * r : 0, X = x + q * Math.cos(an + t * .15), Yy = y + q * Math.sin(an + t * .15), e = o < 0 ? 0 : 1 - (1 - cl((o - .35 - (j % 4) * .12) / 3)) ** 2, f = [x + (j - 3) * (v ? .62 : .95) + .1 * Math.sin(t + j), Y + (v ? 2 : 1.35) + (j * 3 % 4) * (v ? .5 : .36)], p = mix([X, Yy], f, e); if (o >= 0 && e < .5) p[0] = L(p[0], x + (p[0] - x) * .5, bump(e, 0, 1)); amas(p[0], p[1], .27 * (v ? 1 : 1.1), a); } };
      for (const [x, y, i] of fermees) { B.peau(B.rond(x, y, r), t, { s: sz, al: a, ferme: 1, fond: EAU }); grains(i, x, y, -1); } for (const [x, , , , i] of P) grains(i, x, Y - r - .5 * sz, t - V[i][2]);
      const q = fermees.find(f => f[2] === 0); if (q) B.nom(_('vésicule', 'vesicle'), v ? 3.4 : 5.2, v ? -3.6 : -2.6, q[0] + r * .92, q[1] - r * .2, vu(t, T.ves - .1, T.fusion - .1), { size: .5, bg: '#ffcfc4' });
      D.pill(_('fusion', 'fusion'), v ? 3.2 : 4.6, v ? -1.4 : -1.4, { al: vu(t, T.fusion - .1, T.vide + .2), size: .5, bg: '#ffe6b8' }); D.pill(_('exocytose', 'exocytosis'), v ? 0 : 0, v ? -1.6 : -1.4, { al: vu(t, T.vide + .9, T.insu + (v ? .2 : 60)), size: .52, bg: '#ffcfc4' }); D.pill(_('insuline', 'insulin'), v ? -3.6 : -3.6, v ? 4.4 : 3.1, { al: seg(t, T.insu - .1, T.insu + .4), size: .5, bg: '#ffc9e0' });
    },

    6(t) {
      const v = D.v, s = SC[6].t0, a = seg(t, s, s + .5), Y = v ? 1.7 : 1.45, W = large(), sz = v ? .55 : .5, X = v ? [0, 0, 0] : [-6.5, .6, 7.2], M = [T.phago, T.pino, T.recept], fin = [SC[6].beats[2].t0, SC[6].beats[3].t0, 1e9];
      const cache = v ? i => i === 0 ? 1 - seg(t, fin[0] - .2, fin[0] + .2) : seg(t, M[i] - .5, M[i]) * (1 - seg(t, fin[i] - .2, fin[i] + .2)) : () => 1;
      // [start, how long, radius, edges that rise]
      const E = [[T.avale - .7, 3, v ? 1.75 : 1.45, .8], [T.gorgee - .9, 2.2, v ? 1.15 : 1, .1], [T.choisit - .6, 2.6, v ? 1.5 : 1.3, .1]], G = seg(t, T.endo - 1.6, T.endo), g0 = v ? 1 : 1;
      const etat = i => { const [d, l, r, e] = E[i], u = (t - d) / l; let w, h, y; if (u < .72) { const k = ease(cl(u / .72)); w = L(r * 1.25, .32, seg(k, .35, 1) ** 1.4) * 1; h = (2 * r + .4) * k; return { p: [X[i], w, h, e * bump(cl(u), 0, .95), i], y: Y - h * .5, r, u }; } const m = ease(cl((u - .72) / .3)); return { v: 1, x: X[i], y: Y - r - .55 - m * (v ? 1.3 : i === 1 ? .9 : .65), r, u, m }; };
      // first sentence: the general movement, in the middle
      const deb = t < T.phago - .5; const S0 = deb ? (() => { const u = (t - T.endo + 2.2) / 2.8, r = 1.35, x = 0; if (u < .72) { const k = ease(cl(u / .72)), h = (2 * r + .4) * k; return [{ p: [x, L(r * 1.25, .32, seg(k, .35, 1) ** 1.4), h, 0, 9], r, u }]; } return [{ v: 1, x, y: Y - r - .55 - ease(cl((u - .72) / .5)) * 1.2, r, u }]; })() : [0, 1, 2].filter(i => !v || cache(i) > .01).map(etat);
      const P = S0.filter(q => q.p && q.p[2] > .04).map(q => q.p), dess = (q, al) => { if (q.v) B.peau(B.rond(q.x, q.y, q.r), t, { s: sz, al, ferme: 1, fond: EAU }); };
      const c = B.poche(-W, W, Y, P); B.cotes(c, a); cotes(v ? 5.2 : 3.75, v ? -5.2 : -3.85, a); if (deb) S0.forEach(q => dess(q, a * (1 - seg(t, T.phago - 1, T.phago - .5)))); else S0.forEach((q, j) => dess(q, a * cache(v ? [0, 1, 2].filter(i => cache(i) > .01)[j] : j))); B.peau(c, t, { s: sz, al: a });
      if (deb) return void D.pill(_('endocytose', 'endocytosis'), v ? 0 : 5.4, v ? -4.4 : -1.6, { al: vu(t, T.endo - .1, T.phago - .5), size: .54, bg: '#ffcfc4' });
      const Q = i => etat(i), al = i => a * cache(i);
      { const q = Q(0), y = q.v ? q.y : L(Y + 2.1, Y - q.p[2] * .5, seg(q.u, .02, .6)), b = seg(t, T.phago - .5, T.phago), dg = q.v ? seg(q.u, 1.5, 2.6) : 0; D.pic('bact', X[0], y, (v ? 2.5 : 1.95) * (1 - .3 * dg), al(0) * b * (1 - .55 * dg), .35 + .1 * Math.sin(t)); if (dg > 0) for (let j = 0; j < 9; j++) D.ball(['#7fae3f', '#e8a21c', '#3f8df0'][j % 3], X[0] + q.r * .62 * Math.cos(j * 2.4 + t * .4) * L(.3, 1, dg), q.y + q.r * .62 * Math.sin(j * 1.9 + t * .3) * L(.3, 1, dg), .11, al(0) * dg); }
      { const q = Q(1), b = seg(t, T.pino - .5, T.pino); for (let j = 0; j < 16; j++) { const dedans = j < 7, y = dedans ? (q.v ? q.y : L(Y + 1.6, Y - q.p[2] * .52, seg(q.u, .05, .6))) : Y + 1.5, x = X[1] + (dedans ? .62 * q.r * Math.cos(j * 2.2) : (H(j) - .5) * (v ? 8.6 : 5.2)), yy = dedans ? y + .55 * q.r * Math.sin(j * 2.2) : y + H(j + 9) * (v ? 2.2 : 1.2); B.goutte(x + .06 * Math.sin(t + j), yy, j % 3 ? .15 : .1, j % 3 ? '#3d8ff0' : '#7a5be0', al(1) * b); } }
      { const q = Q(2), b = seg(t, T.recept - .5, T.recept), n = 5, prof = q.v ? 0 : q.p[2]; const pts = q.v ? null : c;
        for (let j = 0; j < n; j++) { let x, y, an; const f = (j - (n - 1) / 2) / (n - 1); if (q.v) { an = -Math.PI / 2 + f * 4.6; x = q.x + q.r * Math.cos(an); y = q.y + q.r * Math.sin(an); an += Math.PI; } else { const w = q.p[1], h = Math.max(.02, prof), R = (w * w + h * h) / (2 * h); if (h < .15) { x = X[2] + f * w * 2.4; y = Y; an = Math.PI / 2; } else { const cy = Y - h + R, dA = Math.min(2.3, Math.PI - Math.atan2(cy - Y, w) * -1 - Math.PI / 2, Math.asin(Math.min(1, w / R)) > 0 && h < w ? Math.asin(w / R) : Math.PI - Math.asin(Math.min(1, w / R))), A = -Math.PI / 2 + f * 2 * Math.min(2.3, h < w ? Math.asin(w / R) * 1.0 : Math.PI - Math.asin(Math.min(1, w / R)) - .25); x = X[2] + R * Math.cos(A); y = cy + R * Math.sin(A); an = A + Math.PI; const e = seg(h, .15, .6); x = L(X[2] + f * w * 2.4, x, e); y = L(Y, y, e); an = L(Math.PI / 2, an, e); } }
          recepteur(x, y, an, .62, al(2) * b); const e = seg(t, T.recept + .3 + j * .12, T.recept + 1.3 + j * .12), px = x + .92 * Math.cos(an) * .82, py = y + .92 * Math.sin(an) * .82, d = [X[2] + f * (v ? 8 : 5.6), Y + (v ? 3 : 2.1) - (j % 2) * .4], z = mix(d, [px, py], e); ldl(z[0], z[1], v ? .33 : .3, al(2) * b); }
      }
      const N = [_('phagocytose', 'phagocytosis'), _('pinocytose', 'pinocytosis'), _('par récepteurs', 'receptor-mediated')], C = ['#dcefc0', '#cfeaff', '#ffe6b8']; for (let i = 0; i < 3; i++) D.pill(N[i], X[i], v ? -4.6 : -3.8, { al: cache(i) * seg(t, M[i] - .1, M[i] + .3), size: v ? .54 : .48, bg: C[i] }); D.pill(_('cholestérol|(LDL)', 'cholesterol|(LDL)'), v ? 4 : 10.4, v ? 4.6 : 3.4, { al: cache(2) * vu(t, T.recept + .2, T.choisit + 60), size: .4, bg: '#ffe6b8' });
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, S = v ? .74 : .9, Y = v ? 1.5 : 1.1, W = large(), a = seg(t, s, s + .5), m = [at('bilan', 0, 'pompe'), at('bilan', 0, 'co'), at('bilan', 1, 'ves')].map(q => q - .2), A = m.map(q => seg(t, q, q + .5)), X = v ? [-3.6, .5, 4] : [-7, .4, 7.4], zp = v ? .56 : .82, zs = v ? .52 : .8, r = v ? 1.05 : 1.1;
      B.milieux(Y + 1.5 * S, Y - 1.5 * S, a); const u5 = ((t - m[2]) / 4.4) % 1, o = u5 * 4.4 - 1.2; B.bicouche(-W, W, Y, t, { s: S, al: a, trous: [[X[0] - 2.65 * zp, X[0] + 2.6 * zp], [X[1] - 2.75 * zs, X[1] + 2.75 * zs]] });
      tour(X[0], Y, zp, t < m[0] ? 0 : ((t - m[0]) / 3.6) % 1, Math.max(.3 * a, A[0]));
      const u = t < m[1] ? 0 : ((t - m[1]) / 3.4) % 1, q = seg(u, .42, .52) * (1 - seg(u, .88, .98)), ay = Math.max(.3 * a, A[1]); B.img('sym0', X[1], Y, zs, ay); B.img('sym1', X[1], Y, zs, ay * q); if (A[1]) { const f = seg(u, .56, .82), ga = [X[1] - .33 * zs, Y + L(.25, -.18, q) * zs], na0 = [X[1] + .59 * zs, Y + L(.6, -.56, q) * zs], g1 = f ? mix(ga, [ga[0] - .5, Y - 3.6 * zs], f) : mix([X[1] - 1.4 * zs, Y + 3.6 * zs], ga, seg(u, .1, .34)), n1 = f ? mix(na0, [na0[0] + .8, Y - 3.6 * zs], f) : mix([X[1] + 1.8 * zs, Y + 3.6 * zs], na0, seg(u, .02, .2)); B.sucre('glc', g1[0], g1[1], .56 * zs, A[1] * (1 - seg(f, .8, 1)), u); na(n1[0], n1[1], A[1] * (1 - seg(f, .8, 1)), .33 * zs); }
      { const y = Y - 1.5 * S - r - .5 + .1 * Math.sin(t * 1.2), al = Math.max(.3 * a, A[2]); B.peau(B.rond(X[2], y, r), t, { s: .5, al, ferme: 1, fond: EAU }); for (let j = 0; j < 7; j++) amas(X[2] + (j ? .54 * r : 0) * Math.cos(j / 6 * 6.283 + t * .2), y + (j ? .54 * r : 0) * Math.sin(j / 6 * 6.283 + t * .2), v ? .2 : .22, al); D.arrow(X[2], y + r + .2, X[2], Y + 2.6 * S, A[2], INS, .2); }
      const N = [_('pompe', 'pump'), _('cotransport', 'cotransport'), _('vésicule', 'vesicle')], C = ['#ffdcae', '#c6efe8', '#ffcfc4'], E = ['ATP', _('gradient', 'gradient'), 'ATP']; X.forEach((x, i) => D.pill(N[i], x, v ? -3.2 : -3.85, { al: Math.max(.3 * a, A[i]), size: v ? .4 : .5, bg: C[i] }));
    }
  };
}
