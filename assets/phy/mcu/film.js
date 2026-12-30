/* hammer: 28 m/s, 1.8 m from the axis (436 m/s2); merry-go-round: one turn in 10 s; cars at 10 m/s in curves of 20 m and 40 m; washer: 1200 rev/min, drum of .25 m */
const MC = {
  r: '#12884f', v: '#1f55e0', a: '#e86400', VE: '#cdebd6', BL: '#dbe4ff', OR: '#ffe0cc', H2: Math.PI / 2,
  A: { c: '#d8322a', haut: '#d8322a', robe: '#ffffff', enfant: 1, k: 1.75, cheveux: '#5a3a24' }, B: { c: '#1f55e0', haut: '#1f55e0', robe: '#ffffff', enfant: 1, k: 1.75, cheveux: '#23222e' },
  P: (x, y, r, q) => [x + r * Math.cos(q), y + r * Math.sin(q)],
  /* an arrow of n units from the point p in the direction q (radians) */
  fl(p, q, n, c, al, w = .2, o = {}) { if (al > .01) Dc.vec(p[0], p[1], n * Math.cos(q), n * Math.sin(q), c, { al, k: o.k ?? al, w, ...o }); },
  arc(x, y, r, q0, q1, c, w, al, o = {}) { if (al < .01 || Math.abs(q1 - q0) < .01) return; const n = Math.max(2, Math.ceil(Math.abs(q1 - q0) * 14)); D.ligne(Array.from({ length: n + 1 }, (_, i) => MC.P(x, y, r, L(q0, q1, i / n))), c, w, al, o); },
  droit(p, q, s, al) { if (al < .01) return; const u = [Math.cos(q), Math.sin(q)], n = [-u[1], u[0]]; D.ligne([[p[0] - s * u[0], p[1] - s * u[1]], [p[0] - s * u[0] + s * n[0], p[1] - s * u[1] + s * n[1]], [p[0] + s * n[0], p[1] + s * n[1]]], '#23222e', .06, al); }
};

function creerFilm({ at, SC, _, LG }) {
  const T = {
    marteau: at(0, 0, 'marteau'), vite: at(0, 0, 'vite'), lache: at(0, 1, 'lache'), direction: at(0, 1, 'direction'), tirer: at(0, 1, 'tirer'),
    dix: at(1, 0, 'dix'), freq: at(1, 0, 'frequence'), circ: at(1, 1, 'circ'), v1: at(1, 1, 'v1'), meme: at(1, 2, 'meme'), v2: at(1, 2, 'v2'),
    tangente: at(2, 0, 'tangente'), rayon: at(2, 0, 'rayon'), ligne: at(2, 1, 'ligne'), ext: at(2, 1, 'exterieur'),
    meme3: at(3, 0, 'meme3'), acc: at(3, 0, 'acceleration'), delta: at(3, 1, 'delta'), centre: at(3, 1, 'centre'), tourne: at(3, 2, 'tourne'), centri: at(3, 2, 'centripete'),
    point: at(4, 0, 'point'), cercle: at(4, 0, 'cercle'), vit: at(4, 1, 'vit'), deuxpi: at(4, 1, 'deuxpi'), a: at(4, 1, 'a'), rempl: at(4, 2, 'remplace'), formule: at(4, 2, 'formule'), quatre: at(4, 2, 'quatre'),
    meme5: at(5, 0, 'meme5'), grande: at(5, 0, 'grande'), manege: at(5, 1, 'manege'), plus: at(5, 1, 'plus'), constant: at(5, 2, 'constant'),
    mille: at(6, 0, 'mille'), vingt: at(6, 0, 'vingt'), trois: at(6, 1, 'trois'), centre6: at(6, 1, 'centre6'), trou: at(6, 2, 'trou'), droite: at(6, 2, 'droite'),
    acc7: at('bilan', 0, 'accelerer'), centre7: at('bilan', 0, 'centre7'), periode: at('bilan', 1, 'periode'), r7: at('bilan', 1, 'r'), tout: at('bilan', 1, 'tout')
  };
  const C = Dc.C, lab = Dc.lab, dbt = (n, i = 0) => SC[n].beats[i].t0, un = (t, a, d = .4) => seg(t, a - d / 2, a + d / 2), nb = (q, d = 1) => Dc.nb(q, d), { H2, P, fl, arc, droit, BL, OR, VE } = MC, V = '\u20d7';
  const cadre = (g = 1) => D.v ? { w: 10.9, h: L(8.8, 5.9, g), cx: 0, cy: L(0, 2.7, g), X: 0, Y: -3.1, fw: 10.9, fh: 5.0 } : { w: L(16.6, 12.4, g), h: 8.1, cx: L(0, -5.7, g), cy: 0, X: 6.35, Y: 0, fw: 10.4, fh: 6.6 };

  return {
    0(t) {
      const v = D.v, W = 2 * D.bords.r + .3, H = D.bords.h - D.bords.b + .3, z = v ? 1.75 : 2.0, x = v ? -1.3 : -2.4, y = v ? -1.0 : -.2, R = 1.8 * z, tV = T.vite, tL = T.lache - .1, t0 = dbt(0) - .6, k = 5.6, w = q => L(1.4, k, seg(q, t0, tV)); let a = 0; { const u = Math.min(t, tL), n = 90, h = (tL - u) / n; for (let i = 0; i < n; i++) a -= w(u + (i + .5) * h) * h; }
      const fr = seg(t, tL - .1, tL + .4), s = 28 * w(Math.min(t, tL)) / k, m = un(t, tV + 1.7) * (1 - seg(t, tL - .6, tL - .2)); Dy.aire(x, y, z, W, H); arc(x, y, R, 0, 2 * Math.PI, '#ffffff', .05, .8, { tirets: 1 }); Dy.trainee(x, y, R, a, { len: .32 * w(t), w: .34, al: 1 - fr }); Dy.lanceuse(x, y, z, a); Dc.cote(x, y, ...P(x, y, R, 2.45), _('1,8 m', '1.8 m'), m, { c: '#23222e', size: .6 });
      Dc.ecran(nb(s, 0) + ' m/s', v ? 2.9 : 8.0, v ? 4.6 : 3.0, un(t, T.marteau), .95); const p = [x + R, y], d = un(t, T.direction, .7), f = un(t, T.tirer - .1);
      if (d > 0) { const o = 1 - .55 * f; D.arrow(p[0] + .35, p[1], p[0] + .35 + 2.2 * d, p[1], d * o, '#ffffff', .24); D.arrow(p[0], p[1] + .4, p[0], p[1] + .4 + 2.2 * d, d * o, '#ffffff', .24); arc(x, y, R, .13, .13 + .85 * d, '#ffffff', .24, d * o, { fleche: 1 }); lab('?', p[0] + (v ? 1.7 : 2.0), p[1] + (v ? 1.7 : 1.9), d * o, '#ffffff', 1); }
      D.arrow(p[0] - .3, p[1], p[0] - .3 - 2.3 * f, p[1], f, C.F, .34); lab('?', p[0] - 1.4, p[1] - .95, f, '#ffdcd9', .8);
    },

    1(t) {
      const v = D.v, g = seg(t, T.freq - 1.4, T.freq - .3), c = cadre(g), z = (c.h / 2 - .22) / 6.4, b0 = dbt(1), PT = 4.0, t0 = b0 + .9, A = Math.PI + 2 * Math.PI * (t - t0) / PT, q = cl((t - t0) / PT, 0, 1), kv = v ? .50 : .52;
      const f0 = 1 - seg(t, dbt(1, 1) - .5, dbt(1, 1) - .1), tA = T.circ - 1.0, tB = T.meme - 1.3, qA = t < tB - .3 ? cl((t - tA) / PT, 0, 1) : cl((t - tB) / PT, 0, 1), aA = t < tB - .3 ? seg(t, tA, tA + .2) * (1 - seg(t, tB - .7, tB - .3)) : seg(t, tB, tB + .2), qB = cl((t - tB) / PT, 0, 1), aAt = u => Math.PI + 2 * Math.PI * (u - t0) / PT, e1 = un(t, T.v1), e2 = un(t, T.v2);
      Dc.vue(c.cx, c.cy, c.w, c.h, 1, () => {
        D.plaque(0, 0, c.w, c.h, '#d9e6c6', 1, 0); for (const [X, Y, r] of [[-.46, .43, .75], [.47, .40, .9], [.45, -.42, .8], [-.35, .46, .5]]) { const x = X * c.w, y = Y * c.h; D.ball_([x + .08, y - .12], r, 'rgba(27,22,51,.14)', 1); D.ball_([x, y], r, '#5f9f63', 1); D.ball_([x - r * .22, y + r * .22], r * .62, '#7db77c', 1); }
        Dy.manege(0, 0, z, A, { toit: 1 - seg(t, b0 + .1, b0 + .9), montre: [[5, 0, { ...MC.A, k: v ? 2.1 : 1.8 }], [3, 0, { ...MC.B, k: v ? 2.1 : 1.8 }]], sous: () => { arc(0, 0, 5 * z, Math.PI, Math.PI + 2 * Math.PI * q, '#ffffff', .13, f0 * seg(t, t0, t0 + .2)); arc(0, 0, 5 * z, aAt(t < tB - .3 ? tA : tB), aAt(t < tB - .3 ? tA : tB) + 2 * Math.PI * qA, MC.r, .15, aA); arc(0, 0, 3 * z, aAt(tB), aAt(tB) + 2 * Math.PI * qB, MC.r, .15, seg(t, tB, tB + .2)); } });
        const y0 = -6.35 * z; D.ligne([[y0 - .1, 0], [y0 - .75, 0]], C.F, .14, f0); D.ligne([[y0 - .75, 0], [y0 - .75, .75], [y0 - .25, .55], [y0 - .75, .35]], C.F, .06, f0, { ferme: 1, plein: C.F });
        const pa = P(0, 0, 5 * z, A), pb = P(0, 0, 3 * z, A); fl(P(...pa, 1.35 * z, A + H2), A + H2, 3.14 * kv, MC.v, e1, .22); fl(P(...pb, 1.35 * z, A + H2), A + H2, 1.885 * kv, MC.v, e2, .22);
        const m5 = un(t, dbt(1, 1) + .8), m3 = un(t, dbt(1, 2) + .5); Dc.cote(0, 0, 5 * z, 0, '', m5, { c: '#23222e' }); lab(_('5,0 m', '5.0 m'), 4.05 * z, -.42, m5, '#ffffff', v ? .4 : .48); Dc.cote(0, 0, ...P(0, 0, 3 * z, -2.3), '', m3, { c: '#23222e' }); lab(_('3,0 m', '3.0 m'), ...P(-.42 * 1.2, .1, 2.5 * z, -2.35), m3, '#ffffff', v ? .4 : .48);
        const ch = un(t, b0 + .8) * f0, r = v ? .95 : 1.1; Dc.chrono(-c.w / 2 + r + .35, -c.h / 2 + r + (v ? .95 : 1.2), r, 10 * q, ch);
      });
      if (g > .5) { const al = seg(t, T.freq - .5, T.freq - .1), s = v ? .44 : .55, bl = q => ({ t: q, c: MC.v, w: 800 }), b1 = un(t, dbt(1, 1) + .6); Ph.feuille(c.X, c.Y, c.fw, c.fh, [[[_('T = 10 s', 'T = 10 s'), '\u2003\u2003f = ', { f: ['1', 'T'] }, _(' = 0,10 Hz', ' = 0.10 Hz')], un(t, Math.max(T.freq, t0 + PT)), s], [['v = ', { f: [{ t: '2πr', c: MC.r, w: 700 }, 'T'] }], un(t, T.circ), s * 1.15, .06], [[_('à 5,0 m : ', 'at 5.0 m: '), { f: [_('2π × 5,0', '2π × 5.0'), '10'] }, ' = ', bl(_('3,1 m/s', '3.1 m/s'))], e1, s, .06], [[_('à 3,0 m : ', 'at 3.0 m: '), { f: [_('2π × 3,0', '2π × 3.0'), '10'] }, ' = ', bl(_('1,9 m/s', '1.9 m/s'))], e2, s]], { e: v ? .10 : .26, al }); }
    },

    2(t) {
      const v = D.v, W = 2 * D.bords.r + .3, H = D.bords.h - D.bords.b + .3, z = v ? 1.6 : 1.55, R = 1.8 * z, w = 1.5, th = v ? 0 : -H2, tR = T.ligne - .15, b1 = dbt(2, 1), pan = seg(t, b1 - .1, tR + .9), x = v ? L(0, -2.6, pan) : L(0, -7.4, pan), y = v ? L(0, -3.0, pan) : L(0, .75, pan), a = t < tR ? th + w * (t - tR) : th + .7 * seg(t, tR, tR + 1.2), li = t > tR;
      Dy.aire(x, y, z, W, H, { vers: v ? 90 : 0 }); arc(x, y, R, 0, 2 * Math.PI, '#ffffff', .07, .9, { tirets: 1 });
      const t1 = dbt(2) + .3, gh = 1 - seg(t, b1 - .8, b1 - .4), n = v ? 1.7 : 1.75; if (gh > 0) for (let i = 0; i < 8; i++) { const q = i * Math.PI / 4, q1 = th + w * (t1 - tR), tk = t1 + mod(q - q1, 2 * Math.PI) / w, e = seg(t, tk, tk + .35) * gh; if (e > 0) { const p = P(x, y, R, q); D.arrow(...p, ...P(...p, n * e, q + H2), .55 * e, MC.v, .15); } }
      const p0 = P(x, y, R, th), d = th + H2, s = li ? w * R * (t - tR) : 0, p = li ? P(...p0, s, d) : P(x, y, R, a), dir = li ? d : a + H2; if (li) { D.ligne([p0, p], '#ffffff', .10, 1, { tirets: 1 }); lab(_('la tangente', 'the tangent'), ...(v ? [p0[0] + 1.75, p0[1] + 2.4] : [p0[0] + 4.2, p0[1] - .75]), un(t, T.ligne + 1.3), '#ffffff', .6); }
      Dy.lanceuse(x, y, z, a, { tenu: li ? 0 : 1 }); if (li) Dy.marteau(...p, z, th + H2 * seg(t, tR, tR + 1.0));
      if (!li) { const e = un(t, T.tangente) * (1 - seg(t, b1 - .8, b1 - .4)); D.ligne([P(...p, -3.6 * e, dir), P(...p, 3.6 * e, dir)], '#23222e', .05, e * .7, { tirets: 1 }); const r = un(t, T.rayon) * (1 - seg(t, b1 - .8, b1 - .4)); D.ligne([[x, y], p], MC.r, .12, r); droit(p, a, .42, r); lab('90°', ...P(x, y, R - 1.1, a + .56), r, '#ffffff', .46); }
      fl(P(...p, .24, dir), dir, n, MC.v, 1, .26); lab('v' + V, ...P(...P(...p, .24 + n * .5, dir), .82, li ? d + H2 : a), 1, BL, .56);
      const e = un(t, T.ext), q = P(...p0, 2.0, th); D.arrow(...P(...p0, .25, th), ...P(...p0, .25 + 2.1 * e, th), e * .9, '#8d96a8', .22); D.croix(...P(...p0, 1.25, th), .42, e);
    },

    3(t) {
      const v = D.v, b1 = dbt(3, 1), b2 = dbt(3, 2), g = seg(t, b1 - .3, b1 + .8), c = cadre(g), R = v ? L(2.7, 1.75, g) : 2.55, lv = v ? L(2.0, 1.5, g) : 2.0, oy = v ? L(-.75, -.35, g) : L(-.1, -.2, g), w = 1.15, q1 = Ph.rad(65), q2 = Ph.rad(115), f0 = 1 - seg(t, b1 - .3, b1 + .1), f2 = seg(t, b2 - .1, b2 + .4), O = [c.cx, c.cy + oy], tA = b1 + 1.7, tB = T.delta;
      Dc.vue(c.cx, c.cy, c.w, c.h, 1, () => {
        D.plaque(0, 0, c.w, c.h, '#ffffff', 1, 0); const o = [0, oy]; D.ring(...o, R, 1, '#b9c1d1', .08); D.ball_(o, .10, '#59607a', 1);
        const u = t < b1 + .1 ? t - dbt(3) : t - b2, a = (t < b1 + .1 ? -.4 : 1.2) + w * u, al = Math.max(f0, f2), p = P(...o, R, a); if (al > 0) { D.ligne([o, p], '#c9cedb', .06, al); if (f0 > 0) { Dy.trainee(...o, R, a, { len: 1.0, w: .2, c: '#8d96a8', al: f0 * .8 }); const i = un(t, T.meme3); D.big(_('grandeur', 'size'), v ? -3.5 : -6.1, v ? 4.0 : 1.75, .46, i * f0, { c: '#59607a', w: 650, note: false }); Dc.ecran('28 m/s', v ? -3.5 : -6.1, v ? 2.95 : .35, i * f0, v ? .56 : .72); const X = v ? 3.5 : 6.1, Y = v ? 2.85 : .15; D.big('direction', X, v ? 4.0 : 1.75, .46, i * f0, { c: '#59607a', w: 650, note: false }); D.ball_([X, Y], v ? .82 : 1.15, '#eef1f6', i * f0); D.ring(X, Y, v ? .82 : 1.15, i * f0, '#aab2c2', .06); fl(P(X, Y, v ? .6 : .85, a - H2), a + H2, v ? 1.2 : 1.7, MC.v, i * f0, .2, { k: 1 }); }
          fl(p, a + H2, lv, MC.v, al, .24, { k: 1 }); if (f2 > 0) fl(p, a + Math.PI, lv * .62, MC.a, f2, .24, { nom: 'a' }); D.ball_(p, .24, '#3a4056', al); D.ball_([p[0] - .07, p[1] + .07], .06, '#c9cedb', al); if (f0 > 0) Dc.eq([_('la vitesse change : ', 'the velocity changes: '), { t: _('accélération', 'acceleration'), c: MC.a, w: 800 }], 0, -c.h / 2 + (v ? .55 : .62), v ? .52 : .56, un(t, T.acc) * f0); }
        const m = seg(t, b1 + .2, b1 + .7) * (1 - seg(t, b2 - .3, b2 + .1)); if (m > 0) for (const [q, n] of [[q1, 1], [q2, 2]]) { const k = P(...o, R, q); fl(k, q + H2, lv, MC.v, m, .22, { k: 1 }); D.ball_(k, .24, '#3a4056', m); D.big(String(n), ...P(...o, R - .52, q), .46, m, { w: 750, c: '#3a4056', note: false }); }
        const e = un(t, T.centre) * m, M = P(...o, R, H2); D.ligne([M, o], MC.a, .06, e, { tirets: 1 }); fl(M, -H2, lv * .845 * .8, MC.a, e, .26); lab(_('centre', 'centre'), 0, oy - .5, e, OR, .46);
      });
      const al = seg(t, b1 + .3, b1 + .7); if (al > 0) {
        D.plaque(c.X, c.Y, c.fw, c.fh, '#ffffff', al, .25); const f = 1 - seg(t, b2 - .4, b2), LV = v ? 4.7 : 5.6, Q = [c.X + (v ? 3.0 : 3.0), c.Y], tip = q => P(...Q, LV, q + H2);
        for (const [q, d, n] of [[q1, 0, '1'], [q2, .7, '2']]) { const k = seg(t, tA + d, tA + d + 1.0), a = seg(t, tA + d - .1, tA + d + .1) * f; if (a > 0) { const p = mix(P(...O, R, q), Q, k), l = L(lv, LV, k); Dc.vec(...p, l * Math.cos(q + H2), l * Math.sin(q + H2), MC.v, { al: a, w: .28, nom: k > .9 ? 'v~' + n + '~' : '', cote: n === '1' ? -1 : 1, size: .62, ou: .5 }); } }
        const d = un(t, tB) * f; if (d > 0) { const p = tip(q1), q = tip(q2); Dc.vec(...p, q[0] - p[0], q[1] - p[1], MC.a, { al: d, k: d, w: .30 }); D.big('Δv' + V, p[0] - .75, c.Y, .66, d, { w: 750, c: MC.a, note: false }); }
        if (f2 > 0) { const e = un(t, T.centri); Dc.eq([{ v: 'a' }, _(' : toujours vers le centre', ': always towards the centre')], c.X, c.Y + (v ? 1.35 : 1.7), v ? .58 : .62, un(t, b2 + .7)); D.big(_('centripète', 'centripetal'), c.X, c.Y - .25, v ? 1.0 : 1.05, e, { w: 800, c: MC.a, note: false }); D.big(_('qui tend vers le centre', 'seeking the centre'), c.X, c.Y - (v ? 1.35 : 1.5), v ? .54 : .58, un(t, T.centri + .5), { w: 600, c: '#59607a', note: false }); }
      }
    },

    4(t) {
      const v = D.v, b0 = dbt(4), b1 = dbt(4, 1), b2 = dbt(4, 2), g = seg(t, b2 - .4, b2 + .7), w = v ? 5.3 : L(9.2, 7.5, g), h = v ? 5.0 : 5.7, g1 = seg(t, b1 - .5, b1 + .3), xs = v ? [-2.8, 2.8] : [L(-4.9, -8.05, g), L(4.9, -.15, g)], y = v ? L(L(0, 1.5, g1), 3.2, g) : L(0, 1.2, g1), R = v ? 1.40 : 1.62, wT = 4.2, om = 2 * Math.PI / wT, tT = T.vit - 1.1, a = -.6 + om * (t - tT), o = v ? [-.1, -.28] : [0, -.32], sy = y - h / 2 - (v ? 1.05 : 1.2), sh = v ? 1.7 : 2.0;
      const q = cl((t - tT) / wT, 0, 1), tr = seg(t, tT, tT + .2), gh = 1 - .8 * seg(t, b1 - .5, b1), O2 = [xs[1] + o[0], y + o[1]], O1 = [xs[0] + o[0], y + o[1]], vis = seg(t, b1 - .4, b1 + .1), t1 = T.point - .9;
      for (const i of [0, 1]) Dc.vue(xs[i], y, w, h, 1, () => { D.plaque(0, 0, w, h, '#ffffff', 1, 0); D.ball_(o, .09, '#59607a', 1); D.big(i ? _('toutes les vitesses', 'all the velocities') : _('les positions', 'the positions'), 0, h / 2 - (v ? .42 : .48), v ? .42 : .48, i ? un(t, T.point) : 1, { w: 650, c: '#59607a', note: false }); });
      D.ring(...O1, R, 1, '#b9c1d1', .07); { const k = seg(t, T.cercle - .7, T.cercle + .5); arc(...O2, R, .97, .97 + 2 * Math.PI * k, MC.v, .06, .8, { tirets: 1 }); }
      const s0 = b0 + .3; for (let i = 0; i < 8; i++) { const k = -.6 + i * Math.PI / 4, m = seg(t, t1 + .09 * i, t1 + .09 * i + 1.0), e = seg(t, s0 + .1 * i, s0 + .1 * i + .3), p1 = P(...O1, R, k); if (e > 0) { const f = 1 - seg(t, b1 - .4, b1); D.ball_(p1, .13, '#3a4056', e * f); D.arrow(...p1, ...P(...p1, R * .82, k + H2), e * .35 * f, MC.v, .14); const p = mix(p1, O2, m), l = L(R * .82, R, m); D.arrow(...p, ...P(...p, l, k + H2), e * (m > 0 ? 1 : 0) * (m < 1 ? .9 : .75) * gh, MC.v, .14); } }
      if (vis > 0) { const p = P(...O1, R, a), k = P(...O2, R, a + H2), f = un(t, T.deuxpi - .3); arc(...O1, R, a - om * Math.min(t - tT, wT), a, MC.r, .17, tr); arc(...O2, R, a + H2 - om * Math.min(t - tT, wT), a + H2, MC.a, .17, tr * f); D.arrow(...O1, ...p, vis, MC.r, .16); D.arrow(...p, ...P(...p, R * .82, a + H2), vis, MC.v, .20); D.ball_(p, .19, '#3a4056', vis); D.arrow(...O2, ...k, vis, MC.v, .20); D.arrow(...k, ...P(...k, R * .72, a + Math.PI), vis * f, MC.a, .20); lab('r' + V, ...P(...O1, R * .55, a - .45), vis, VE, v ? .4 : .46); lab('v' + V, ...P(...O2, R * .55, a + H2 - .45), vis, BL, v ? .4 : .46); }
      const z = v ? .66 : .72, e1 = un(t, T.vit), e2 = un(t, T.deuxpi), e3 = un(t, T.a); for (const i of [0, 1]) { const al = i ? e2 : e1; D.plaque(xs[i], sy, w, sh, '#ffffff', al, .22); if (i) Dc.eq([{ t: 'a', c: MC.a, w: 800, al: e3 }, { t: ' = ', al: e3 }, { f: [{ t: '2πv', c: MC.a, w: 700 }, { t: 'T', al: e3 }] }], xs[i], sy, z, al); else Dc.eq([{ t: 'v', c: MC.v, w: 800 }, ' = ', { f: [{ t: '2πr', c: MC.r, w: 700 }, 'T'] }], xs[i], sy, z, al); }
      if (g > .4) { const al = seg(t, b2 + .4, b2 + .8), X = v ? 0 : 8.05, Y = v ? -3.6 : 0, k = seg(t, T.formule - 1.0, T.formule - .5), R_ = '#e2432a', dp = { x: '2π', k, c: R_ }, s = v ? .60 : .66, f = un(t, T.formule), n = un(t, T.quatre), i = un(t, T.rempl), L1 = [['T = ', { f: ['2πr', 'v'] }], i, s], L2 = [['a = ', { f: ['2πv', 'T'] }, ' = ', { f: [[dp, 'v × v'], [dp, 'r']] }], i, s], L3 = [[{ t: 'a = ', c: MC.a, w: 800 }, { f: [{ t: 'v²', c: MC.a, w: 800 }, { t: 'r', c: MC.a, w: 800 }] }], f, v ? .9 : 1.05], L4 = [[_('28² ÷ 1,8 = 440 m/s²', '28² ÷ 1.8 = 440 m/s²'), { t: ' = 44 g', c: MC.a, w: 800, al: un(t, T.quatre + .9) }], n, v ? .54 : .52];
        if (!v) Ph.feuille(X, Y, 7.3, 8.1, [L1, L2, [L3[0], f, 1.05, .15], [L4[0], n, .5, .2]], { e: .28, al }); else { D.plaque(X, Y, 10.9, 4.1, '#ffffff', al, .25); Dc.eq(L1[0], X - 3.6, Y + .95, s, i * al); Dc.eq(L2[0], X + 1.4, Y + .95, s, i * al); Dc.eq(L3[0], X - 3.5, Y - 1.0, .85, f); Dc.eq(L4[0], X + 1.55, Y - 1.0, .50, n); } }
    },

    5(t) {
      const v = D.v, b0 = dbt(5), b1 = dbt(5, 1), b2 = dbt(5, 2), g = seg(t, b1 - .4, b1 + .7), w = v ? 10.9 : L(16.6, 11.6, g), h = v ? L(9.2, 5.6, g) : 8.1, cx = v ? 0 : L(0, -6.0, g), cy = v ? L(0, 2.95, g) : 0, W2 = v ? 10.9 : 11.6, x2 = v ? 0 : 6.0, y2 = v ? -2.95 : 0, H2_ = v ? 5.6 : 8.1, G0 = 1 - seg(t, b2 - .4, b2), G1 = seg(t, b2 + .05, b2 + .5), cap = v ? 1.32 : 1.55, pl = 1 + .10 * bump(t, T.constant - .3, T.constant + 1.2);
      const bande = (W, H, F, al, f, fond = al) => { D.plaque(0, -H / 2 + cap / 2, W, cap, '#ffffff', fond, 0); Dc.eq(F, 0, -H / 2 + cap / 2, (v ? .47 : .60) * f, al); }, mv = _('même vitesse : ', 'same speed: '), mT = _('même période : ', 'same period: ');
      /* the two curves */
      Dc.vue(cx, cy, w, h, 1, () => {
        const r2 = v ? L(5.4, 3.35, g) : 5.35, r1 = r2 / 2, O = [-r2 / 2 - (v ? .4 : .2), -h / 2 + cap + (v ? .35 : .4)], x = T.grande - .5 - t, ta = x > .8 ? -(x - .4) : x > 0 ? -x * x / 1.6 : 0, V0 = r2 * .52, ch = (r, k) => { const s = r * Math.PI / 4 + V0 * ta, q = s / r; return s < 0 ? [[O[0] + r, O[1] + s], H2] : [P(...O, r, q), q + H2]; };
        D.plaque(0, 0, w, h, '#a9d18e', 1, 0); for (let i = 0; i < 13; i++) { const X = (hasard(i + 5) - .5) * w, Y = (hasard(i + 40) - .5) * h, q = Math.hypot(X - O[0], Y - O[1]); if (Math.abs(q - r1) > 1.3 && Math.abs(q - r2) > 1.3 && Math.abs(X - O[0] - r2) > 1.3) { D.ball_([X + .06, Y - .08], .42, 'rgba(27,22,51,.14)', 1); D.ball_([X, Y], .42, '#5f9f63', 1); D.ball_([X - .1, Y + .1], .25, '#7db77c', 1); } }
        for (const r of [r2, r1]) { const M = [[O[0] + r, -h]]; for (let i = 0; i <= 30; i++) M.push(P(...O, r, i * H2 / 30)); M.push([-w, O[1] + r]); Dy.route(M, v ? .92 : 1.1); }
        const e = un(t, T.grande) * G0; D.ball_(O, .11, '#23222e', 1); for (const [r, c, a, n] of [[r2, '#d8322a', 2.5, _('2,5 m/s²', '2.5 m/s²')], [r1, '#1f55e0', 5, _('5,0 m/s²', '5.0 m/s²')]]) { const [p, q] = ch(r); Dy.auto(...p, v ? .30 : .36, q, { c }); if (e > 0) { D.ligne([p, O], MC.a, .05, e * .7, { tirets: 1 }); const k = v ? .30 : .38; fl(p, q + H2, a * k, MC.a, e, .26); if (r === r2) lab(n, ...P(...p, v ? 1.35 : 1.65, q - H2), e, OR, v ? .46 : .54); else lab(n, O[0] + (v ? L(.05, -.95, g) : -.1), O[1] + (v ? L(1.75, .74, g) : 1.72), e, OR, v ? .46 : .54); } const m = un(t, T.meme5) * (1 - seg(t, T.grande - .5, T.grande - .1)); if (m > 0) fl(P(...p, .85, q), q, 1.5, MC.v, m, .22, { k: 1 }); }
        if (G0 < 1) D.plaque(0, 0, w, h, '#ffffff', 1 - G0, 0); if (G1 > 0) graphe(w, h, cap, r => 100 / r, [10, 50], [0, 20, 40], 10, [0, 5, 10], [20, 40], '#1f55e0', '#d8322a', L(20, 40, .5 - .5 * Math.cos((t - b2 - .6) * 1.1)), G1);
        bande(w, h, [mv, { t: 'a = ', w: 800, c: MC.a }, { f: [{ t: 'v²', w: 800, c: MC.a }, { t: 'r', w: 800, c: MC.a }] }], un(t, T.grande + .5), pl);
      });
      /* the merry-go-round */
      Dc.vue(x2, y2, W2, H2_, seg(t, b1 + .5, b1 + .9), () => {
        const cy2 = cap / 2, z = (H2_ - cap) / 2 / 6.6, A = (t - b1) * 1.05, e = un(t, T.plus), k = v ? .72 : .95; D.plaque(0, 0, W2, H2_, '#d9e6c6', 1, 0); if (G0 > 0) { Dy.manege(0, cy2, z, A, { montre: [[5, 0, { ...MC.A, k: v ? 2.5 : 2.1 }], [3, 2.6, { ...MC.B, k: v ? 2.5 : 2.1 }]] }); for (const [r, a, o] of [[5, 1.97, 0], [3, 1.18, 2.6]]) fl(P(0, cy2, r * z, A + o), A + o + Math.PI, a * k, MC.a, e, .24); const X = 6.2 * z + (v ? 1.55 : 1.35); for (const [s, c, m, a] of [[1, '#d8322a', _('à 5,0 m', 'at 5.0 m'), _('2,0 m/s²', '2.0 m/s²')], [-1, '#1f55e0', _('à 3,0 m', 'at 3.0 m'), _('1,2 m/s²', '1.2 m/s²')]]) { D.big(m, s * X, cy2 + .45, .48, un(t, T.manege), { w: 750, c, note: false }); D.big(a, s * X, cy2 - .3, .52, e, { w: 800, c: MC.a, note: false }); } }
        if (G0 < 1) D.plaque(0, 0, W2, H2_, '#ffffff', 1 - G0, 0); if (G1 > 0) graphe(W2, H2_, cap, r => .3948 * r, [0, 6], [0, 3, 5], 2.5, [0, 1, 2], [3, 5], '#1f55e0', '#d8322a', L(3, 5, .5 - .5 * Math.cos((t - b2 - .6) * 1.1)), G1);
        bande(W2, H2_, [mT, { t: 'a = ', w: 800, c: MC.a }, { f: [{ t: '4π²r', w: 800, c: MC.a }, { t: 'T²', w: 800, c: MC.a }] }], un(t, T.plus + .5), pl, 1);
      });
    },

    6(t) {
      const v = D.v, b0 = dbt(6), b1 = dbt(6, 1), b2 = dbt(6, 2), g = seg(t, b1 - .4, b1 + .8), c = cadre(g), z = v ? L(7.0, 7.7, g) : L(7.4, 10.8, g), y = v ? L(.55, 0, g) : L(-.28, 0, g), x = v ? 0 : L(-2.4, 0, g), tl = b1 - .2, eau = [], N = 12, ang = u => u < tl ? 5.5 * (u - b0) : 5.5 * (tl - b0) + .55 * (u - tl) + (5.5 - .55) * .5 * (1 - Math.exp(-(u - tl) / .5)), te = T.trou - .3, a0 = ang(te), q0 = a0 + Math.round((-.55 - a0) * N / 2 / Math.PI) * 2 * Math.PI / N, a = ang(t);
      for (let j = 0; j < 30; j++) { const u = te + j * 2 * Math.PI / N / .55, k = (t - u) / 1.15; if (k > 0 && k < 1.4) for (let m = 0; m < 4; m++) eau.push([q0 + m * Math.PI / 2, k]); }
      Dc.vue(c.cx, c.cy, c.w, c.h, 1, () => {
        D.plaque(0, 0, c.w, c.h, '#dfe9f5', 1, 0); D.plaque(0, -c.h / 2 + .3, c.w, 1.0 * (1 - g) + .01, '#c5b79c', 1 - g, 0); Dy.laveuse(x, y, z, a, { linge: 1, txt: un(t, T.mille) > .5 ? _('1200 tr/min', '1200 rpm') : '', eau });
        const f = 1 - seg(t, b1 - .6, b1 - .3), e = un(t, T.vingt), r = un(t, T.vingt + 2.4), X = v ? 0 : 4.9; D.plaque(X, v ? -3.72 : 1.0, v ? 8.4 : 5.6, v ? 1.0 : 1.7, '#ffffff', e * f, .2); Dc.eq(['f = 1200 ÷ 60 = 20 Hz'], X, v ? -3.72 : 1.0, v ? .56 : .50, e * f); Dc.cote(x, y, ...P(x, y, .243 * z, -.35), '25 cm', r * f, { c: '#23222e', size: .5 });
        lab(_('au ralenti', 'slow motion'), -c.w / 2 + (v ? 1.5 : 1.7), -c.h / 2 + .5, seg(t, b1 + .6, b1 + 1), '#ffffff', .44);
        const n = un(t, T.centre6) * (1 - .6 * seg(t, b2 - .3, b2 + .1)); if (n > 0) for (let i = 0; i < 9; i++) { const q = a + i * 2 * Math.PI / 9 + .45; fl(P(x, y, .236 * z, q), q + Math.PI, .13 * z, C.FN, n, .2); }
        const d = un(t, T.droite), p = P(x, y, .262 * z, q0); if (d > 0) { D.ligne([p, P(...p, .23 * z * d, q0 + H2)], '#0b6f93', .06, d, { tirets: 1 }); }
        lab(_('eau', 'water'), ...P(x, y, v ? .40 * z : .405 * z, v ? 2.3 : 2.55), un(t, T.trou), '#cfeaf5', .5);
      });
      if (g > .5) { const al = seg(t, b1 + .4, b1 + .8), s = v ? .58 : .62; Ph.feuille(c.X, c.Y, c.fw, c.fh, [[['a = 4π²r f²'], un(t, b1 + 1.0), s * 1.15], [[_('a = 4π² × 0,25 × 20²', 'a = 4π² × 0.25 × 20²')], un(t, b1 + 1.8), s, .1], [[{ t: 'a = 3900 m/s²', c: MC.a, w: 800 }], un(t, T.trois), s * 1.35, .15], [[_('≈ 400 fois g', '≈ 400 times g')], un(t, T.trois + 1.3), s]], { e: v ? .20 : .42, al }); }
    },

    bilan(t) {
      const v = D.v, W = v ? 10.9 : 7.7, H = v ? 3.7 : 7.2, Q = v ? [[0, 3.85], [0, 0], [0, -3.85]] : [[-7.95, 0], [0, 0], [7.95, 0]], b0 = dbt('bilan'), u = t - b0, ac = un(t, T.acc7), ce = un(t, T.centre7), pe = un(t, T.periode), r7 = un(t, T.r7), to = un(t, T.tout), z = v ? .82 : 1.12;
      Dc.vue(...Q[0], W, H, 1, () => { const a = 1.3 * u, R = 1.8 * z, x = v ? -2.6 : 0, y = v ? 0 : .5, p = P(x, y, R, a); Dy.aire(x, y, z, W, H, { cage: 0 }); arc(x, y, R, 0, 2 * Math.PI, '#ffffff', .05, .9, { tirets: 1 }); Dy.lanceuse(x, y, z, a); fl(p, a + H2, v ? 1.2 : 1.5, MC.v, 1, .2, { k: 1 }); fl(p, a + Math.PI, (v ? .9 : 1.15) * (1 + .25 * bump(t, T.centre7 - .2, T.centre7 + 1)), MC.a, ac, .22); lab(_('vers le centre', 'towards the centre'), v ? 2.6 : 0, v ? 0 : -H / 2 + .55, ce, OR, .52); });
      Dc.vue(...Q[1], W, H, 1, () => { const zm = v ? .27 : .40, x = v ? -3.3 : 0, y = v ? 0 : .95; D.plaque(0, 0, W, H, '#ffffff', 1, 0); const A = Math.PI / 2 + 1.2 * u; Dy.manege(x, y, zm, A, { montre: [[5, 0, { ...MC.A, k: 2.1 }]] }); arc(x, y, 5 * zm, A - Math.min(2 * Math.PI, 1.2 * Math.max(0, t - T.periode + .6)), A, MC.r, .13, pe); fl(P(x, y, 5 * zm, A), A + H2, v ? 1.0 : 1.4, MC.v, un(t, T.periode + 1.2), .2, { k: 1 }); const F1 = [{ t: 'v = ', c: MC.v, w: 800 }, { f: [{ t: '2πr', c: MC.v, w: 800 }, { t: 'T', c: MC.v, w: 800 }] }], F2 = [{ t: 'a = ', c: MC.a, w: 800 }, { f: [{ t: 'v²', c: MC.a, w: 800 }, { t: 'r', c: MC.a, w: 800 }] }], s = v ? .66 : .62; Dc.eq(F1, v ? 1.0 : -1.7, v ? 0 : -2.65, s, un(t, T.periode + 1.2)); Dc.eq(F2, v ? 3.8 : 1.7, v ? 0 : -2.65, s, r7); });
      Dc.vue(...Q[2], W, H, 1, () => { const x = v ? -3.0 : -.9, y = v ? .35 : -1.5, R = 1.8 * z, th = v ? -H2 : 0, w = 1.6, D_ = (v ? 9 : 7) / (w * R), cyc = 2.2 + D_, q = t < T.tout - .3 ? -(T.tout - .3 - t) : mod(t - T.tout + .3, cyc), rec = q > D_, tq = rec ? q - cyc : q, li = tq > 0, a = li ? th + .5 * seg(tq, 0, 1) : th + w * tq, p0 = P(x, y, R, th), p = li ? P(...p0, w * R * tq, th + H2) : P(x, y, R, a); Dy.aire(x, y, z, W, H, { cage: 0, vers: v ? 0 : 90 }); arc(x, y, R, 0, 2 * Math.PI, '#ffffff', .05, .9, { tirets: 1 }); const f = rec ? seg(q, D_ + .1, D_ + .5) : 1; Dy.lanceuse(x, y, z, a, { tenu: li ? 0 : 1, al: f }); if (li) { D.ligne([p0, p], '#ffffff', .08, 1, { tirets: 1 }); Dy.marteau(...p, z, th + H2 * seg(tq, 0, 1)); } fl(p, li ? th + H2 : a + H2, v ? 1.1 : 1.4, MC.v, f, .2, { k: 1 }); lab(_('tout droit', 'straight on'), v ? 2.4 : -1.9, v ? .9 : 2.6, to, '#ffffff', .52); });
    }
  };

  /* a graph of a against r in a panel w x h with a strip of cap units at the bottom; two marked radii and a moving one */
  function graphe(w, h, cap, f, [r0, r1], xs, ymax, ys, M, cb, ca, r, al) {
    const v = D.v, G = Dc.graphe({ x: v ? .35 : .4, y: cap / 2 + (v ? .02 : .05), w: w - (v ? 3.6 : 3.6), h: h - cap - (v ? 1.75 : 2.2), xmin: 0, xmax: r1 * 1.15, ymin: 0, ymax, xs, ys, xt: 'r (m)', yt: 'a (m/s²)', size: v ? .40 : .46 }); G.axes(al); G.trace(f, MC.a, r1, al, { w: .13, de: r0 }); G.point(M[0], f(M[0]), cb, al, .15); G.point(M[1], f(M[1]), ca, al, .15); G.viser(r, f(r), al); G.point(r, f(r), MC.a, al, .2);
  }
}
const PLANCHES = {};
