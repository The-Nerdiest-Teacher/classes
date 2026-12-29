/* the drawings that only this lesson needs */
const OND = {
  /* the height of the wave at x: crest at x = x0 when t = 0, moves to the right */
  h: (x, lo, tours, x0 = 0) => Math.cos(2 * Math.PI * ((x - x0) / lo - tours)),
  /* a curve y0 + f(x) from a to b */
  trait(f, a, b, y0, c, al = 1, w = .11, o = {}) { if (al < .01) return; const n = Math.ceil((b - a) * 14), P = Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, y0 + f(x)]; }); D.ligne(P, c, w, al, o); },
  /* the point where the distances to S1 and S2 are r1 and r2 (both sources at x = xs) */
  lieu(xs, y1, y2, r1, r2) { const d = y1 - y2, m = (y1 + y2) / 2, y = (r2 * r2 - r1 * r1) / (2 * d); return [xs + Math.sqrt(Math.max(0, r1 * r1 - (y - d / 2) ** 2)), m + y]; },
  /* a leaf of water lily seen from above, with its flower */
  nenuphar(x, y, r, a, fleur) { D.ball_([x + .06, y - .10], r * 1.02, 'rgba(8,40,80,.28)', 1); Dc.plume(x, y, r, { rot: a }, (g, p) => { p('M.10 .02 L.96 .24 A1 1 0 1 1 .98 -.16 Z', ['#6fbf5a', '#3d8f47', 1, -1], '#2f7538', .03); for (let i = 1; i < 7; i++) { const b = i * .9 + .25; p(`M.06 0 L${Math.cos(b) * .86} ${Math.sin(b) * .86}`, null, 'rgba(255,255,255,.28)', .025); } if (fleur) { for (let i = 0; i < 9; i++) { const b = i * .698, c = Math.cos(b), s = Math.sin(b); p(`M-.3 .1 Q${-.3 + c * .30 - s * .13} ${.1 + s * .30 + c * .13} ${-.3 + c * .46} ${.1 + s * .46} Q${-.3 + c * .30 + s * .13} ${.1 + s * .30 - c * .13} -.3 .1 Z`, i % 2 ? '#ffffff' : '#ffd9e6', '#e8a7bf', .012); } g.fillStyle = '#ffcf45'; g.beginPath(); g.arc(-.3, .1, .13, 0, 7); g.fill(); } }); },
  caillou(x, y, r, al = 1) { Dc.plume(x, y, r, { al }, (g, p) => { p('M-1 -.1 C-.95 -.7 -.3 -.85 .2 -.78 C.85 -.7 1.05 -.2 .95 .2 C.85 .7 .3 .85 -.2 .78 C-.75 .72 -1.02 .4 -1 -.1 Z', ['#9aa3b5', '#5b6378', .8, -.8]); p('M-.62 .3 C-.45 .55 -.1 .64 .2 .6', null, 'rgba(255,255,255,.5)', .12); }); }
};

function creerFilm({ at, SC, _, LG }) {
  const T = {
    cailloux: at(0, 0, 'cailloux'), ronds: at(0, 0, 'ronds'), haut: at(0, 1, 'haut'), plus: at(0, 1, 'plus'), meme: at(0, 2, 'meme'),
    cretes: at(1, 0, 'cretes'), creux1: at(1, 0, 'creux'), lo: at(1, 1, 'lo'), lambda: at(1, 1, 'lambda'), bouee: at(1, 2, 'bouee'), energie: at(1, 2, 'energie'), v: at(1, 3, 'v'), calc: at(1, 3, 'calc'),
    cycle: at(2, 0, 'cycle'), aig: at(2, 1, 'aig'), osc: at(2, 1, 'osc'), phase: at(2, 2, 'phase'), en: at(2, 3, 'en'), opp: at(2, 4, 'opp'),
    add: at(3, 0, 'add'), sup: at(3, 0, 'sup'), ren: at(3, 1, 'ren'), cons: at(3, 1, 'cons'), creux3: at(3, 2, 'creux'), des: at(3, 2, 'des'), suite: at(3, 3, 'suite'),
    s1: at(4, 0, 's1'), s2: at(4, 0, 's2'), p: at(4, 0, 'p'), dm: at(4, 1, 'dm'), une: at(4, 2, 'une'), cons4: at(4, 2, 'cons'), demi: at(4, 3, 'demi'), calme: at(4, 3, 'calme'),
    moteur: at(5, 0, 'moteur'), coh: at(5, 0, 'coh'), place: at(5, 1, 'place'), ampoules: at(5, 2, 'ampoules'), hasard: at(5, 2, 'hasard'), moyenne: at(5, 3, 'moyenne'),
    quatre: at(6, 0, 'quatre'), sept: at(6, 0, 'sept'), cheveu: at(6, 1, 'cheveu'), cent: at(6, 1, 'cent'), petit: at(6, 2, 'petit'), effets: at(6, 2, 'effets'),
    ren_: at('bilan', 0, 'ren'), ann_: at('bilan', 0, 'ann'), coh_: at('bilan', 1, 'coh'), dm_: at('bilan', 1, 'dm')
  };
  const lab = Dc.lab, scene = Dc.scn, vu = Dc.vu, dbt = (n, i = 0) => SC[n].beats[i].t0, un = (t, a, d = .4) => seg(t, a - d / 2, a + d / 2), K = Lu.C, pt = q => LG === 'en' ? q.replace(/,/g, '.') : q;

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, W = v ? 14 : 25, H = v ? 15 : 12, A = v ? [[-1.9, 1.6], [2.0, -1.5]] : [[-3.9, .3], [3.9, -.3]], c = v ? .95 : 1.1, lo = v ? 1.35 : 1.6, t1 = T.cailloux + 1.5, d = Math.max(0, t - t1) * c;
      Lu.ronds('lac' + v, W, H, lo, A.map(q => [...q, d]), { queue: lo * 14 });
      for (const [x, y, z, a, f] of v ? [[-4.5, 4.9, .8, 1, 1], [4.7, 4.2, .62, 2.6, 0], [-4.7, -4.6, .7, 4, 0], [4.4, -5.0, .85, .3, 1]] : [[-9.3, 3.2, .85, 1, 1], [-10.2, 1.5, .55, 3, 0], [9.6, -2.9, .9, 2.4, 1], [10.6, -1.2, .55, .4, 0], [-9.9, -3.2, .6, 5, 0]]) { const r = Math.min(...A.map(q => Math.hypot(x - q[0], y - q[1]))), e = d > r ? .05 * Math.sin((d - r) * 6.283 / lo) : 0; OND.nenuphar(x, y, z * (1 + e), a + e * .6, f); }
      A.forEach(([x, y], i) => { const k = cl((t - (t1 - 1.5)) / 1.5); if (k < 1 && k > 0) { const z = L(1.5, .42, k * k); D.shade(x + L(2.2, 0, k * k), y - L(1.6, 0, k * k), z * .8, .5 * k); OND.caillou(x, y, z * .62, Math.min(1, k * 4)); } if (t >= t1) Dc.choc(x, y, (t - t1) / .5, .8, '#ffffff'); });
      const h = seg(t, T.haut - .3, T.haut + .2), p = seg(t, T.plus - .3, T.plus + .2), S = [0, 0], y1 = v ? 2.95 : 2.35, N = Math.hypot(A[1][0] - A[0][0], A[1][1] - A[0][1]), u = [(A[1][0] - A[0][0]) / N, (A[1][1] - A[0][1]) / N], n = [-u[1], u[0]];
      /* on the line at equal distances the two crests arrive together; the calm point has half a wavelength more on one side */
      const F = [S[0] + n[0] * y1, S[1] + n[1] * y1], cal = OND_calme(A, lo, v ? -2.2 : -1.9, n, u);
      if (h > 0) { D.ring(F[0], F[1], .48, h, '#ffd35c', .12); D.nom(_('2 fois plus haut', 'twice as high'), F[0] + (v ? 1.9 : 3.3), F[1] + (v ? 1.0 : .7), F, { al: h, size: .5 }); }
      if (p > 0) { D.ring(cal[0], cal[1], .48, p, '#ffffff', .12); D.nom(_('calme', 'calm'), cal[0] - (v ? 1.9 : 2.9), cal[1] - (v ? 1.2 : .6), cal, { al: p, size: .5 }); }
      lab(_('Et la lumière?', 'What about light?'), 0, v ? -4.9 : -3.6, seg(t, T.meme - .8, T.meme - .3), Dc.P.or, .6);
    },

    1(t) {
      const v = D.v, s = SC[1].t0, b1 = dbt(1, 1), b2 = dbt(1, 2), b3 = dbt(1, 3), lo = v ? 4.6 : 6.0, A = v ? .62 : .72, y0 = v ? -.55 : -.95, tr = (t - s) * .30, x0 = v ? -3.9 : -6.4, f = x => y0 + A * OND.h(x, lo, tr, x0), xb = v ? 1.2 : 3.2, pente = (f(xb + .05) - f(xb - .05)) / .1;
      Dc.ciel('jour', 1, { y: y0 + 1.2 }); Dc.nuage(v ? 2.4 : 6.6, v ? 4.6 : 3.1, 2.6, .9); Dc.collines(y0 + .1, v ? 1.5 : 1.5); Lu.bouee(xb, f(xb) + .26, v ? .58 : .66, Math.atan(pente) * .35); Lu.eau(f);
      /* the crests follow the wave */
      const xc = k => x0 + lo * (tr + k), pr = (k, a = -4.4, b = 4.4) => { let q = xc(k); while (q > b) q -= lo; while (q < a) q += lo; return q; };
      const c = vu(t, T.cretes - .3, b1), cr = vu(t, T.creux1 - .3, b1), lim = v ? 4.6 : 9.4;
      for (let k = -8; k < 8; k++) { const q = xc(k); if (Math.abs(q) < lim) { D.ball_([q, y0 + A], .13, '#ffffff', c); if (Math.abs(q) < lim - 1) lab(_('crête', 'crest'), q, y0 + A + .55, c * cl((Math.abs(q - xb) - 1.2) / .5), '#ffffff', .46); } const e = q + lo / 2; if (Math.abs(e) < lim) { D.ball_([e, y0 - A], .13, '#ffffff', cr); if (Math.abs(e) < lim - 1) lab(_('creux', 'trough'), e, y0 - A - .58, cr, '#ffffff', .46); } }
      const l = vu(t, T.lo - .3, v ? b2 : b3 + 99); if (l > 0) { let q = xc(0); while (q > (v ? -.6 : -2.2)) q -= lo; while (q < (v ? -.6 - lo : -2.2 - lo)) q += lo; const Y = y0 + A + (v ? .75 : .8); D.ligne([[q, y0 + A], [q, Y + .25]], K.lo, .06, l); D.ligne([[q + lo, y0 + A], [q + lo, Y + .25]], K.lo, .06, l); Dc.cote(q, Y, q + lo, Y, 'λ', l, { c: K.lo, size: .75, cote: 1 }); }
      const b = vu(t, T.bouee - .3, b3); if (b > 0) { D.ligne([[xb, y0 + A + .5 + (v ? 1.2 : 1.4)], [xb, y0 - A - (v ? 1.6 : 1.5)]], '#ffffff', .05, b * .9, { tirets: 1 }); Dc.cote(xb + (v ? 1.05 : 1.25), y0 - A, xb + (v ? 1.05 : 1.25), y0 + A, '', b, { c: '#d8322a', w: .10 }); }
      const e = vu(t, T.energie - .3, b3); if (e > 0) { const X = v ? -1.6 : -3.4, Y = v ? -3.4 : -3.1; D.arrow(X, Y, X + (v ? 3.2 : 5.2), Y, e, '#ffe08a', .20); lab(_('énergie', 'energy'), X + (v ? 1.4 : 2.4), Y + .62, e, Dc.P.or, .52); }
      const F = seg(t, T.v - .4, T.v + .1), n = un(t, T.calc), X = v ? 0 : -4.6, Y = v ? 3.9 : 2.85; if (F > 0) { D.carte(X, Y, v ? 8.8 : 8.6, v ? 2.7 : 2.2, F); Dc.eq(['v = f', { t: 'λ', c: K.lo }], X, Y + .5, .82, F); Dc.eq(['v = ', _('0,88 Hz', '0.88 Hz'), ' × ', { t: _('2,0 m', '2.0 m'), c: K.lo }, ' = ', { t: _('1,8 m/s', '1.8 m/s'), w: 800 }], X, Y - .62, v ? .46 : .52, F * n); D.arrow(v ? 1.7 : 6.0, v ? 1.6 : .85, v ? 4.3 : 9.0, v ? 1.6 : .85, F, INK, .14); Dc.mot('v', v ? 3.0 : 7.5, v ? 2.12 : 1.42, .62, F); }
    },

    2(t) {
      const v = D.v, s = SC[2].t0, b3 = dbt(2, 3), b4 = dbt(2, 4), lo = v ? 4.0 : 6.0, A = v ? .85 : 1.0, y0 = v ? -2.0 : -1.35, xa = v ? -2.9 : -6.0, tr = (t - s) * .34 + .06, f = x => A * OND.h(x, lo, tr, xa), phi = x => tr - (x - xa) / lo, R = v ? .82 : 1.0, yh = v ? 2.2 : 2.35;
      D.ligne([[D.bords.l, y0], [D.bords.r, y0]], '#8a93a8', .05, .8, { tirets: 1 }); OND.trait(f, D.bords.l - .1, D.bords.r + .1, y0, '#4d93cf', 1, .13);
      const P = [[xa, K.un, 1], [xa + lo, K.un, un(t, b3 + .3)], [xa + lo * 1.5, K.deux, un(t, b4 + .3)]], q = un(t, T.aig - .2), G = seg(t, s, s + .4), mil = seg(t, b3 - .2, b3 + .4);
      P.forEach(([x, c, k], i) => { const e = G * k; if (e < .01) return; const y = y0 + f(x); D.ligne([[x, y0 - A - .3], [x, yh - R - .05]], c, .045, e * .55 * q, { tirets: 1 }); D.ball(c, x, y, v ? .24 : .28, e, 'ABC'[i], { ts: 1.1, tc: '#fff' }); if (q > 0) Lu.aiguille(x, yh, R, phi(x), c, e * q); });
      /* the four moments of the cycle, beside the first point */
      const cy = vu(t, T.cycle - .3, T.aig - .5); if (cy > 0) { const X = xa + (v ? .75 : .9); [[1, _('en haut', 'up')], [0, _('au milieu', 'middle')], [-1, _('en bas', 'down')]].forEach(([h, m]) => { const p = Math.abs(f(xa) / A - h) < .3; lab(m, X + (v ? .7 : .9), y0 + h * A * 1.12, cy, p ? '#ffe08a' : '#ffffff', .42); }); }
      const ph = vu(t, T.phase - .3, b3 + .2); lab(_('la phase', 'the phase'), xa + (v ? 2.9 : 3.4), yh, ph, Dc.P.or, .6); if (ph > 0) D.arrow(xa + (v ? 1.65 : 1.9), yh, xa + R + .15, yh, ph, INK, .08);
      const yc = y0 - A - (v ? .75 : .6), e1 = vu(t, T.en - .4, b4), e2 = un(t, T.opp - .4), en = v ? .5 : .56; if (e1 > 0) { Dc.cote(xa, yc, xa + lo, yc, 'λ', e1, { c: K.lo, cote: -1, size: .66 }); } if (e2 > 0) Dc.cote(xa + lo, yc, xa + lo * 1.5, yc, 'λ/2', e2, { c: K.lo, cote: -1, size: .6 });
      lab(_('en phase', 'in phase'), xa + lo / 2, yh, un(t, T.en) * (v ? 1 - e2 : 1), Dc.P.bleu, en); lab(_('opposition|de phase', 'opposite|phase'), v ? xa + lo * 1.25 : xa + lo * 1.5 + 2.6, v ? yh + 1.75 : yh, e2, Dc.P.vert, v ? .46 : .5);
    },

    3(t) {
      const v = D.v, s = SC[3].t0, b1 = dbt(3, 1), b2 = dbt(3, 2), b3 = dbt(3, 3), A = scene(t, s - 1, b3), B = scene(t, b3);
      if (A > 0) D.groupe(A, () => {
        const lo = v ? 3.6 : 5.0, a = v ? .62 : .60, x0 = v ? -4.5 : -6.6, x1 = v ? 4.6 : 9.4, Y = v ? [3.9, 1.7, -2.6] : [3.0, 1.15, -2.15], dec = L(L(.22, 0, seg(t, b1 - .3, b1 + .5)), .5, seg(t, b2 - .2, b2 + .9)), tr = (t - s) * .28, f1 = x => a * OND.h(x, lo, tr), f2 = x => a * OND.h(x, lo, tr - dec), so = seg(t, T.add - .5, T.add + .2), xl = v ? 0 : -8.6, r = un(t, T.ren) * (1 - seg(t, b2 - .3, b2));
        for (const [i, c, f] of [[0, K.un, f1], [1, K.deux, f2]]) { D.ligne([[x0, Y[i]], [x1, Y[i]]], '#8a93a8', .04, .8, { tirets: 1 }); OND.trait(f, x0, x1, Y[i], c, 1, .12); }
        Dc.mot('+', v ? -5.1 : xl + .0, (Y[0] + Y[1]) / 2, .9, so); D.plaque((x0 + x1) / 2, Y[2], x1 - x0 + .5, a * 4 + .7, '#ffe9e5', so, .25); D.ligne([[x0, Y[2]], [x1, Y[2]]], '#8a93a8', .04, so * .8, { tirets: 1 }); OND.trait(x => f1(x) + f2(x), x0, x1, Y[2], K.somme, so, .17);
        lab(_('onde 1', 'wave 1'), v ? -3.9 : xl, v ? Y[0] + 1.15 : Y[0], 1, Dc.P.bleu, .46); lab(_('onde 2', 'wave 2'), v ? -3.9 : xl, v ? Y[1] - 1.15 : Y[1], 1, Dc.P.vert, .46); lab(_('somme', 'sum'), v ? -3.9 : xl, v ? Y[2] + 1.95 : Y[2], so, Dc.P.rouge, .46);
        /* the three heights at one place, one on top of the other */
        const g = vu(t, T.add - .3, T.des + 9), X = v ? 1.2 : 2.4; if (g > 0) { D.ligne([[X, Y[0] + .9], [X, Y[2] - 1.5]], INK, .04, g * .5, { tirets: 1 }); for (const [i, h, c] of [[0, f1(X), K.un], [1, f2(X), K.deux], [2, f1(X) + f2(X), K.somme]]) { D.ligne([[X, Y[i]], [X, Y[i] + h]], c, .17, g); D.ball_([X, Y[i] + h], .15, c, g); } }
        lab(_('interférence constructive', 'constructive interference'), v ? .4 : (x0 + x1) / 2, v ? -5.1 : -3.95, vu(t, T.cons - .3, b2), '#ffffff', .5); lab(_('interférence destructive', 'destructive interference'), v ? .4 : (x0 + x1) / 2, v ? -5.1 : -3.95, seg(t, T.des - .3, T.des + .1), '#ffffff', .5);
      });
      if (B > 0) {                                                                                  // two pulses cross on a rope
        const y0 = v ? -.9 : -.75, w = v ? .55 : .85, X = v ? 3.4 : 7.4, z = v ? 1.95 : 2.15, sol = y0 - z * 1.02, xm = v ? 4.35 : 8.9, u = (t - (b3 + .4)) / 2.3, c = X * u, bosse = (x, m) => Math.exp(-(((x - m) / w) ** 2) * 1.6), h1 = v ? 1.25 : 1.3, h2 = v ? 1.75 : 1.85, F = x => h1 * bosse(x, -X + c) + h2 * bosse(x, X - c), croise = Math.abs(c - X) < w * .9, b = { l: -xm, r: xm }; Dc.sol(sol, 'bois', B);
        for (const [q, sg] of [[3, 1], [6, -1]]) { const px = -sg * (xm + z * .30); D.groupe(B, () => Dc.perso(px, sol, z, { qui: q, sens: sg, pose: { t: 4, te: 0, b1: [40, 62], b2: [34, 66], j1: [10, 4], j2: [-12, -16] }, mains: [[z ? .34 : 0, 1.02], [.30, 1.0]] })); }
        OND.trait(x => h1 * bosse(x, -X + c), b.l, b.r, y0, K.un, B * .55, .07, { tirets: 1 }); OND.trait(x => h2 * bosse(x, X - c), b.l, b.r, y0, K.deux, B * .55, .07, { tirets: 1 }); OND.trait(F, b.l, b.r, y0, '#8a5a2c', B, .20); OND.trait(F, b.l, b.r, y0 + .03, '#e2b67c', B, .08);
        const m1 = -X + c, m2 = X - c, k = B * (croise ? 0 : 1), fl = .95; if (Math.abs(m1) < b.r - 1) { D.arrow(m1 - .3, y0 + h1 + .55, m1 + fl, y0 + h1 + .55, k, K.un, .13); } if (Math.abs(m2) < b.r - 1) { D.arrow(m2 + .3, y0 + h2 + .55, m2 - fl, y0 + h2 + .55, k, K.deux, .13); }
        lab(_('elles s’additionnent', 'they add up'), 0, y0 + h1 + h2 + .9, B * (croise ? 1 : 0), Dc.P.rouge, .5); lab(_('chacune continue', 'each one goes on'), 0, y0 - 1.1, B * seg(u, 1.25, 1.4), '#ffffff', .54);
      }
    },

    4(t) {
      const v = D.v, s = SC[4].t0, b1 = dbt(4, 1), b2 = dbt(4, 2), b3 = dbt(4, 3), lo = v ? 1.12 : 1.5, xs = v ? -4.5 : -9.2, Y1 = v ? 3.9 : 1.35, Y2 = v ? 1.3 : -1.85, k = seg(t, b3 + .2, b3 + 1.5), r1 = 4 * lo, r2 = L(5, 4.5, k) * lo, P = OND.lieu(xs, Y1, Y2, r1, r2), tr = (t - s) * .5, S1 = [xs, Y1], S2 = [xs, Y2], a = v ? .22 : .28, G = (e, d = .5) => seg(t, e - d, e), g1 = G(T.s1 + .1), g2 = G(T.s2 + .1), part = lin(t, T.p - .8, T.p + .6);
      /* the two waves run along the two paths */
      const chemin = (S, r, c, al) => { const u = [(P[0] - S[0]) / r, (P[1] - S[1]) / r], n = Math.ceil(r / lo * 20), Q = []; for (let i = 0; i <= n * part; i++) { const d = r * i / n, h = a * Math.cos(2 * Math.PI * (d / lo - tr)); Q.push([S[0] + u[0] * d - u[1] * h, S[1] + u[1] * d + u[0] * h]); } D.ligne([S, [S[0] + u[0] * r * part, S[1] + u[1] * r * part]], c, .035, al * .5, { tirets: 1 }); if (Q.length > 1) D.ligne(Q, c, .10, al); return u; };
      const u1 = chemin(S1, r1, K.un, g1), u2 = chemin(S2, r2, K.deux, g2), d = seg(t, T.dm - .3, T.dm + .3);
      /* the part of the second path that is longer, in orange */
      if (d > 0) { const m = r2 - r1, Q = [[P[0] - u2[0] * r1, P[1] - u2[1] * r1], S2], q = [-u2[1], u2[0]], e = v ? .45 : .55; D.ligne(Q, K.dm, .26, d * .55); const A = Q[0].map((z, i) => z - q[i] * e), B = S2.map((z, i) => z - q[i] * e); Dc.cote(B[0], B[1], A[0], A[1], '', d, { c: K.dm, w: .08 }); const n4 = seg(t, b2, b2 + .4); lab(k > .5 ? 'λ/2' : 'λ', (A[0] + B[0]) / 2 + (v ? .55 : .5), (A[1] + B[1]) / 2 - (v ? .5 : .55), d * n4, Dc.P.orange, .56); lab(_('différence de marche', 'path difference'), v ? -2.6 : -5.9, v ? -.35 : -3.35, vu(t, T.dm - .1, b2 + .1), Dc.P.orange, .48); }
      const vib = c => .06 * Math.sin(2 * Math.PI * (tr + .25)); D.ball(K.un, S1[0], S1[1] + vib(), v ? .34 : .42, g1, 'S₁', { tc: '#fff', ts: 1 }); D.ball(K.deux, S2[0], S2[1] + vib(), v ? .34 : .42, g2, 'S₂', { tc: '#fff', ts: 1 });
      const p = seg(t, T.p - .3, T.p + .1); D.ball_(P, .20, INK, p); Dc.mot('P', P[0] + .1, P[1] + .55, .62, p);
      const n = seg(t, b2 - .3, b2 + .2) * (v ? 0 : 1) * (1 - k); if (n > 0) { Dc.mot('4λ', S1[0] + u1[0] * r1 * .5 - .05, S1[1] + u1[1] * r1 * .5 + .75, .54, n, { c: K.un }); Dc.mot('5λ', S2[0] + u2[0] * r2 * .62 + .5, S2[1] + u2[1] * r2 * .62 - .72, .54, n, { c: K.deux }); }
      /* what happens at P, during the time */
      const X = v ? 0 : 5.35, Y = v ? -3.35 : -.15, W = v ? 10.2 : 9.2, H = v ? 4.6 : 7.4, c = seg(t, T.p + .1, T.p + .7), h1 = Math.cos(2 * Math.PI * (r1 / lo - tr)), h2 = Math.cos(2 * Math.PI * (r2 / lo - tr)), z = v ? .55 : .72; if (c > 0) {
        D.carte(X, Y, W, H, c); D.big(_('au point P', 'at point P'), X, Y + H / 2 - .5, .46, c, { w: 650, c: GREY }); const xa = X - W / 2 + (v ? 3.1 : 3.0), xb = X + W / 2 - .45, li = v ? [Y + 1.05, Y + .02, Y - 1.35] : [Y + 1.75, Y + .15, Y - 2.0], A = v ? .36 : .52, larg = 2.6, f = q => (x => A * Math.cos(2 * Math.PI * (q / lo - tr - (x - xb) / (xb - xa) * larg)));
        const F1 = f(r1), F2 = f(r2); [[F1, K.un, 'S₁'], [F2, K.deux, 'S₂'], [x => F1(x) + F2(x), K.somme, _('somme', 'sum')]].forEach(([q, col, nom], i) => { D.ligne([[xa, li[i]], [xb, li[i]]], '#8a93a8', .035, c * .7, { tirets: 1 }); OND.trait(q, xa, xb, li[i], col, c, i === 2 ? .14 : .10); D.ball_([xb, li[i] + q(xb)], .13, col, c); D.big(nom, X - W / 2 + (i === 2 ? (v ? 1.7 : 1.55) : v ? 2.35 : 2.2), li[i], i === 2 ? .46 : .46, c, { c: col, w: 700 }); });
        const co = seg(t, T.cons4 - .2, T.cons4 + .2) * (1 - k), de = seg(t, T.calme - .4, T.calme); if (!v) { Lu.aiguille(X - W / 2 + .98, li[0], .5, tr - r1 / lo, K.un, c); Lu.aiguille(X - W / 2 + .98, li[1], .5, tr - r2 / lo, K.deux, c); } else { Lu.aiguille(X - W / 2 + .95, li[0], .42, tr - r1 / lo, K.un, c); Lu.aiguille(X - W / 2 + .95, li[1], .42, tr - r2 / lo, K.deux, c); }
        lab('constructive', v ? 1.9 : X, v ? Y + H / 2 + .62 : Y - H / 2 + .02, co, Dc.P.rouge, .5); lab(_('destructive : eau calme', 'destructive: calm water'), v ? 1.9 : X, v ? Y + H / 2 + .62 : Y - H / 2 + .02, de, Dc.P.rouge, .5);
      }
    },

    5(t) {
      const v = D.v, s = SC[5].t0, b1 = dbt(5, 1), b2 = dbt(5, 2), b3 = dbt(5, 3), A = scene(t, s - 1, b2), B = scene(t, b2), w = v ? 10.6 : 13.2, h = v ? 7.4 : 7.7, lo = v ? .95 : 1.05, X = v ? 0 : -3.4, Y = v ? .9 : 0, e = v ? 1.35 : 1.6, ys = -h / 2 + (v ? 1.5 : 1.35);
      if (A > 0) D.groupe(A, () => {
        const F = Lu.champ('coh' + v, { w, h, lo, sources: [[-e, ys], [e, ys]], r0: lo * 1.4 }), tr = (t - s) * .8; D.plaque(X, Y, w + .5, h + .5, '#7f88a0', 1, .3); Lu.jouer(F, X, Y, tr, { front: (t - s + .6) * 3.6 });
        const m = seg(t, T.moteur - .6, T.moteur - .1), yb = Y + ys - .02; D.plaque(X, yb - (v ? .95 : .85), 2 * e + 1.1, .34, '#59607a', 1, .08); for (const q of [-e, e]) D.plaque(X + q, yb - .45, .16, .85, '#59607a', 1, .04); Lu.pointe(X - e, yb, .26, tr, K.un); Lu.pointe(X + e, yb, .26, tr, K.deux);
        D.plaque(X, yb - (v ? 1.0 : .88), 1.35, .74, '#e8a13a', 1, .12); D.ball_([X + .32 * Math.cos(tr * 6.283), yb - (v ? 1.0 : .88) + .2 * Math.sin(tr * 6.283)], .11, '#5b3a10', 1); D.ring(X, yb - (v ? 1.0 : .88), .24, 1, '#5b3a10', .06);
        lab(_('même moteur', 'same motor'), v ? X + 3.2 : X + 3.7, yb - (v ? .95 : .85), m, '#ffffff', .46);
        /* the calm lines: hyperbolas where the difference is half a wavelength */
        const n = un(t, T.place - .3); for (const q of [.5, 1.5]) for (const sg of [-1, 1]) { const a_ = q * lo / 2, c2 = e * e, b_ = Math.sqrt(Math.max(0, c2 - a_ * a_)), P = []; if (a_ >= e) continue; for (let y = .25; y < h - (v ? 1.6 : 1.45); y += .2) P.push([X + sg * a_ * Math.sqrt(1 + (y / b_) ** 2), Y + ys + y]); D.ligne(P.filter(p => Math.abs(p[0] - X) < w / 2 - .1), '#ffffff', .09, n, { tirets: 1 }); }
        const co = un(t, T.coh); if (v) { lab(_('décalage constant', 'constant shift'), 0, -4.35, co, Dc.P.or, .54); lab(_('calme', 'calm'), X + .9 * 1.9, Y + h / 2 - .75, n, '#ffffff', .44); }
        else { const x = 6.95; D.carte(x, .2, 6.2, 5.6, co); D.big(_('sources cohérentes', 'coherent sources'), x, 2.35, .50, co, { w: 750 }); Lu.aiguille(x - 1.35, .75, .85, tr, K.un, co); Lu.aiguille(x + 1.35, .75, .85, tr, K.deux, co); D.big(_('les deux aiguilles|tournent ensemble', 'the two hands|turn together'), x, -1.35, .46, co, { w: 600, c: GREY }); lab(_('calme', 'calm'), X + 2.0, Y + h / 2 - .7, n, '#ffffff', .44); }
      });
      if (B > 0) D.groupe(B, () => {
        Lu.salle(); const u = t - b2, fin = seg(t, T.moyenne - 1.2, T.moyenne - .2), hz = 2.2, i = Math.max(0, Math.floor(u * hz)), e = seg(u * hz - i, .1, .75), hd = (n, m) => L(hasard(i * n + m), hasard((i + 1) * n + m), e), ph = hd(7, 3), y = v ? -3.6 : -2.35, xs = v ? 2.1 : 3.4, ym = v ? 2.2 : 1.9, W = v ? 10 : 15, H = v ? 2.6 : 2.3;
        const I = x => { const q = .5 + .5 * Math.cos(2 * Math.PI * (x * 3.5 + ph)); return .85 * L(q, .5, fin); }; for (const [q, c] of [[-xs, K.un], [xs, K.deux]]) { Lu.nappe([[q - .3, y], [-W / 2, ym - H / 2]], [[q + .3, y], [W / 2, ym - H / 2]], '#ffd873', .10); }
        Lu.figure(0, ym, W, H, I, { c: '#ffd873', expo: 3.2 }); Lu.ampoule(-xs, y, v ? .72 : .78, .86 + .14 * hd(3, 1)); Lu.ampoule(xs, y, v ? .72 : .78, .86 + .14 * hd(5, 2));
        const r = un(t, T.hasard - .2), X_ = v ? 0 : 0; Lu.aiguille(-(v ? .72 : 1.0), y, v ? .58 : .8, hd(11, 1), K.un, r); Lu.aiguille(v ? .72 : 1.0, y, v ? .58 : .8, hd(13, 5), K.deux, r);
        lab(_('au hasard', 'at random'), 0, y + (v ? 1.15 : 1.35), r, '#ffffff', .48); lab(_('lumière uniforme', 'even light'), 0, ym - H / 2 - (v ? .75 : .7), un(t, T.moyenne), Dc.P.or, .54);
      });
    },

    6(t) {
      const v = D.v, s = SC[6].t0, b1 = dbt(6, 1), b2 = dbt(6, 2), A = scene(t, s - 1, b1), B = scene(t, b1); Lu.salle();
      if (A > 0) D.groupe(A, () => {                                                                // violet and red to the same scale, and the spectrum
        const q = seg(t, T.quatre - .5, T.quatre + .1), r = seg(t, T.sept - .5, T.sept + .1), W = v ? 9.6 : 16, z = v ? 1 : 1.35, y1 = v ? 3.2 : 2.55, y2 = v ? .9 : .45, k = (v ? 2.5 : 3.6) / 700, x0 = -W / 2; Lu.spectre(0, v ? -2.9 : -2.35, W, v ? 1.1 : .95, 1, { nm: [400, 500, 600, 700], c: '#eef2ff', size: .44 });
        for (const [y, l, al] of [[y1, 400, q], [y2, 700, r]]) { if (al < .01) continue; const lo = l * k; Lu.onde(x0, y, -x0, y, lo, v ? .5 : .55, (t - s) * .9 * 700 / l * .7, l, al, { lueur: 1 }); const X = Math.round(-1.2 / lo) * lo; Dc.cote(X, y + (v ? .85 : .9), X + lo, y + (v ? .85 : .9), '', al, { c: '#ffffff', w: .06 }); lab(l + ' nm', X + lo + (v ? 1.3 : 1.5), y + (v ? .9 : .95), al, '#ffffff', .48); }
      });
      if (B > 0) D.groupe(B, () => {                                                                // a hair, 70 µm wide, and the waves that fit across it
        const Xc = v ? 0 : -4.6, Yc = v ? 2.55 : -.1, w = v ? 7.0 : 7.4, h = v ? 5.0 : 6.6, k = w / 70, c = seg(t, T.cheveu - .5, T.cheveu + .1), l = seg(t, T.cent - .7, T.cent - .1), R = v ? 2.05 : 2.75, Xl = v ? 0 : 5.7, Yl = v ? -3.1 : .3;
        Lu.cheveu(Xc, Yc, w, h);
        const yo = Yc + .1; if (l > 0) { D.plaque(Xc, yo, w, .5, '#0b0e20', l, 0); Lu.onde(Xc - w / 2, yo, Xc + w / 2, yo, .55 * k, .16, 0, 550, l, { w: .022 }); }
        const yq = v ? Yc + h / 2 + .32 : Yc + h / 2 + .32; Dc.cote(Xc - w / 2, yq - .02, Xc + w / 2, yq - .02, '', c, { c: '#ffffff', w: .07 }); lab(_('un cheveu : 70 µm', 'a hair: 70 µm'), Xc, v ? Yc + 1.7 : Yc + 2.1, c, '#ffffff', .5);
        if (l > 0) { const a = [Xc + (v ? .0 : 1.6), yo]; D.ring(a[0], a[1], .36, l, '#ffe08a', .07); D.ligne([[a[0] + .3 * (v ? 0 : 1), a[1] - .3], [Xl - (v ? 0 : R * .86), Yl + (v ? R : -R * .4)]], '#ffe08a', .05, l * .8); D.coupe(() => { D.g.beginPath(); D.g.arc(D.X(Xl), D.Y(Yl), R * D.u, 0, 7); }, () => { Lu.cheveu(Xl, Yl, w * 5, 2 * R, l); D.plaque(Xl, Yl, 2 * R, R * 1.0, '#0b0e20', l, 0); Lu.onde(Xl - R, Yl, Xl + R, Yl, .55 * k * (v ? 10 : 10), .42, (t - b1) * .6, 550, l, { lueur: 1, w: .10 }); }); D.ring(Xl, Yl, R, l, '#ffe08a', .10); lab('× 10', Xl + (v ? 2.6 : 0), Yl + (v ? 1.6 : R + .5), l, Dc.P.or, .46); lab(_('plus de 100 crêtes', 'more than 100 crests'), v ? Xl : Xl, Yl - R - (v ? .12 : .55), un(t, T.cent), '#c9f2a8', .5); }
        lab(_('diffraction et interférence', 'diffraction and interference'), v ? 0 : -4.6, v ? -.32 : -2.4, un(t, T.effets), Dc.P.or, .52);
      });
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, b1 = dbt('bilan', 1), w = v ? 12 : 26, h = v ? 7.6 : 9.4, lo = v ? 1.05 : 1.25, e = v ? 1.6 : 2.15, X = 0, Y = v ? 2.2 : 0, ys = v ? -2.6 : -2.9, F = Lu.champ('bil' + v, { w, h, lo, sources: [[-e, ys], [e, ys]], r0: lo * 1.6 }), tr = (t - s) * .75 + 6; Lu.jouer(F, X, Y, tr); Lu.pointe(X - e, Y + ys, .32, tr, K.un, 1, ''); Lu.pointe(X + e, Y + ys, .32, tr, K.deux, 1, '');
      const lieu = (d, y) => { const a = d * lo / 2, b = Math.sqrt(e * e - a * a); return [a * Math.sqrt(1 + (y / b) ** 2), Y + ys + y]; }, P1 = [0, Y + ys + (v ? 5.0 : 5.2)], P2 = lieu(.5, v ? 3.3 : 3.6), r = un(t, T.ren_ - .2), a = un(t, T.ann_ - .2), d = un(t, T.dm_ - .2);
      for (const [P, al, c, m, dx, dy] of [[P1, r, '#ffd35c', _('crête + crête', 'crest + crest'), v ? -2.7 : -4.2, v ? .4 : .3], [P2, a, '#ffffff', _('crête + creux', 'crest + trough'), v ? 2.6 : 4.4, v ? -.3 : .1]]) { D.ligne([[-e, Y + ys], P], K.un, .09, al * d); D.ligne([[e, Y + ys], P], K.deux, .09, al * d); D.ring(P[0], P[1], .42, al, c, .12); D.nom(m, P[0] + dx, P[1] + dy, P, { al, size: .48 }); }
      const y = v ? -3.75 : 0; for (const [i, al, m, f] of [[0, d, _('constructive', 'constructive'), 'mλ'], [1, d, _('destructive', 'destructive'), '(n − ½)λ']]) { const x = v ? 0 : (i ? 7.6 : -7.6), yy = v ? -2.85 - i * 1.75 : -1.6; D.carte(x, yy, v ? 9.4 : 5.0, v ? 1.5 : 2.5, al); if (v) { D.big(m, x - 2.4, yy, .48, al, { w: 650 }); Dc.eq([{ t: f, c: '#c25000' }], x + 2.3, yy, .62, al); } else { D.big(m, x, yy + .55, .46, al, { w: 650 }); Dc.eq([{ t: f, c: '#c25000' }], x, yy - .45, .72, al); } }
    }
  };
}
/* the calm place of the opening: below the middle, where one path is half a wavelength longer than the other */
function OND_calme(A, lo, y, n, u) { const e = Math.hypot(A[1][0] - A[0][0], A[1][1] - A[0][1]) / 2, a = lo / 4, b = Math.sqrt(e * e - a * a), x = a * Math.sqrt(1 + (y / b) ** 2); return [u[0] * x + n[0] * y, u[1] * x + n[1] * y]; }

/* the picture to label */
const PLANCHES = { schema: d => { const garde = D; D = d; try { const lo = 6, A = 1.75, f = x => A * OND.h(x, lo, 0, -4.5), y = .2; D.ligne([[-7.8, y], [7.8, y]], '#8a93a8', .07, 1, { tirets: 1 }); OND.trait(f, -7.8, 7.8, y, '#1f55e0', 1, .15); D.ball_([-4.5, y + A], .13, INK, 1); D.ball_([-1.5, y - A], .13, INK, 1); D.ligne([[-4.5, y + A], [-4.5, 3.0]], K_LO, .05, 1); D.ligne([[1.5, y + A], [1.5, 3.0]], K_LO, .05, 1); Dc.cote(-4.5, 2.85, 1.5, 2.85, '', 1, { c: K_LO, w: .09 }); Dc.cote(1.5, y, 1.5, y + A - .08, '', 1, { c: '#c25000', w: .09 }); } finally { D = garde; } } }, K_LO = '#c9187a';
