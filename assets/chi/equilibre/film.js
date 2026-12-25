/* N₂O₄ that splits into two NO₂, atom by atom */
const EQD = { av: 'n2o4', ap: Ch.ensemble(Ch.pose('no2', { rz: -Math.PI / 2, dx: -2.0 }), Ch.pose('no2', { rz: Math.PI / 2, dx: 2.0 })), carte: [2, 1, 0, 4, 3, 5] };

/* water in a jar: N molecules, nv of them in the air. o.ouvert = the vapour leaves, o.part(i) = 0 to 1 on the way out */
function bocalEau(x, y, w, h, N, nv, t, o = {}) {
  const al = o.al ?? 1, r = o.r || .17, plein = o.plein || .5, H = h * plein * cl((N - (o.partis ?? nv)) / N), col = Math.floor(w / (r * 3.3)), g = D.g; if (al < .01) return y + H;
  D.pic('ombre', x, y - .1, w * 1.5, al * .35, 0, .16); D.plaque(x, y + h / 2, w, h, 'rgba(255,255,255,.55)', al, .3); if (H > .03) { D.plaque(x, y + H / 2, w, H, '#7cc3f2', al * .5, Math.min(.3, H / 2)); D.ligne([[x - w / 2, y + H], [x + w / 2, y + H]], '#4b9bd6', .05, al); }
  for (let i = 0; i < N; i++) {
    const ran = Math.floor(i / col), nr = Math.ceil(N / col), e = Ch.errer(i, t, r * .55), s = [x + ((i % col) - (col - 1) / 2) * (w - r * 3) / Math.max(1, col - 1) + e[0], y + (ran + .6) / (nr + .2) * h * plein * cl((N - (o.partis ?? nv)) / N + .02) + e[1] * .6]; let p, a = al;
    if (o.part) { const k = o.part(i); p = k <= 0 ? s : [s[0] + Math.sin(i * 7 + k * 5) * .5 * k, L(s[1], y + h + 2.2, k)]; a *= 1 - seg(k, .75, 1); } else { const k = Eq.q(i, N, nv, o.ph ?? t * .8, 1.1), v = Eq.vol(i, t, w - r * 4, (h - H) - r * 4, 1.5); p = mix(s, [x + v[0], y + H + (h - H) / 2 + v[1]], k); }
    if (a > .02) Eq.eau(p[0], p[1], r, i * 1.7 + t * (.4 + hasard(i)), a);
  }
  Eq.bocal(x, y, w, h, al); return y + H;
}
const couvercle = (x, y, w, al) => { D.plaque(x, y + .14, w + .5, .34, '#c65b34', al, .1); D.plaque(x, y + .22, w + .5, .08, '#e58a63', al, .04); };

function creerFilm({ at, SC, _, LG }) {
  const { lab, vu, sc, tot, BLEU, ROUGE, VERT, OR, EAU, VIOLET, GRIS } = Eq, dbt = (n, i = 0) => SC[n].beats[i].t0;
  // at 100 °C, [NO₂]² ÷ [N₂O₄] = 0.211: 0.100 mol/L of N₂O₄ gives 0.049 and 0.102
  const mont = u => 1 - Math.exp(-4.2 * u) * (1 - u ** 6), norm = u => mont(cl(u)) / mont(1);       // from 0 to 1, flat at the end

  return {
    0(t) {
      const v = D.v, a = sc(t, SC[0].t0), x = v ? 0 : -6, y = v ? .8 : -3.5, h = v ? 4.3 : 6.7, S = Ch.verre('flacon', x, y, h, { al: a, niveau: .72, couleur: '#a9dcf2', bouchon: 1 });
      lab('H₂O + CO₂', x, y + h * .3, a * seg(t, at(0, 0, 'gaz') - .2, at(0, 0, 'gaz') + .2) * (1 - seg(t, dbt(0, 1), dbt(0, 1) + .4)), '#ffffff', .48);
      const k = seg(t, dbt(0, 1) - .1, dbt(0, 1) + .6), R = v ? 2.45 : 3.35, X = v ? 0 : 3.2, Y = v ? -2.15 : 0;
      if (k > 0) { D.loupe([x, S.y], X, Y, R, a * k, () => { D.plaque(0, -R / 2 - .1, 2 * R, R, '#9bd3f0', .75, .01); D.ligne([[-R, -.1], [R, -.1]], '#4b9bd6', .06, 1);
        for (let i = 0; i < 26; i++) { const c = i % 9, e = Ch.errer(i, t, .15); Eq.eau((c - 4) * .78 + (Math.floor(i / 9) % 2 ? .35 : 0) + e[0], -.55 - Math.floor(i / 9) * .85 + e[1] * .6, .19, i + t * .6, .55); }
        const C = Eq.ecarte(Array.from({ length: 9 }, (_, i) => { const q = Eq.q(i, 9, 4.6, t * .75, 1.3), l = Eq.vol(i, t, 2 * R - 2, 1.5, .8), g = Eq.vol(i + 9, t, 2 * R - 2.2, 1.7, 1.4); return mix([l[0], -1.35 + l[1]], [g[0], 1.25 + g[1]], q); }), 1.05);
        C.forEach((p, i) => { const c = t * (.6 + hasard(i)) + i, d = [Math.cos(c) * .36, Math.sin(c) * .36]; for (const s of [-1, 1]) D.ball('O', p[0] + s * d[0], p[1] + s * d[1], .22, 1, ''); D.ball('C', p[0], p[1], .25, 1, ''); }); });
        const s = tot(t, at(0, 1, 'sortent')), r = tot(t, at(0, 1, 'rentrent')); D.arrow(X - 1, Y - .6, X - 1, Y + 1.0, a * s, '#1f55e0', .16); D.arrow(X + 1, Y + 1.0, X + 1, Y - .6, a * r, '#c2262e', .16); lab(_('sortent', 'leave'), v ? -3.9 : X - R - .9, v ? -1.1 : 1.9, a * s, BLEU, .48); lab(_('rentrent', 'go back in'), v ? 3.9 : X + R + 1.0, v ? -1.1 : 1.9, a * r, ROUGE, .48);
        lab(_('équilibre dynamique', 'dynamic equilibrium'), v ? 0 : X, v ? -5.35 : -3.8, a * tot(t, at(0, 2, 'eq')), OR, .54); }
    },

    1(t) {
      const v = D.v, a = sc(t, SC[1].t0), b1 = dbt(1, 1), w = v ? 4.4 : 5.6, h = v ? 5.4 : 5.6, X = v ? -2.75 : -4.6, Y = v ? -2.4 : -3.0, N = v ? 32 : 40, f = seg(t, b1 - .2, b1 + .5), T0 = SC[1].t0 + .8, T1 = at(1, 0, 'goutte') + .4;
      const u = cl((t - T0) / (T1 - T0)), part = i => cl((u * 1.25 - ((i * 7) % N) / N) / .25);
      bocalEau(X, Y, w, h, N, 0, t, { al: a * L(1, .55, f), part, partis: N * u, r: v ? .15 : .18 }); lab(_('ouvert', 'open'), X, Y - .75, a, ROUGE, .5); if (u > .04 && u < 1) D.arrow(X + w * .28, Y + h + .1, X + w * .28, Y + h + (v ? 1.2 : 1.0), a * (1 - f), '#1f55e0', .13); lab(_('la vapeur s’en va', 'the vapour leaves'), X, Y + h + (v ? 2.0 : .95), a * seg(u, .15, .3) * (1 - f), '#ffffff', .44); lab(_('vide', 'empty'), X, Y + h * .4, a * seg(t, T1, T1 + .4), '#ffffff', .46);
      if (f > 0) { const X2 = v ? 2.75 : 4.6, c = seg(t, at(1, 1, 'couvercle') - .6, at(1, 1, 'couvercle') + .1), n = 9 * seg(t, at(1, 1, 'couvercle'), at(1, 1, 'retombent') + 1.6); bocalEau(X2, Y, w, h, N, n, t, { al: a * f, r: v ? .15 : .18 }); couvercle(X2, Y + h + L(1.6, 0, c), w, a * f * seg(c, 0, .3)); lab(_('fermé', 'closed'), X2, Y - .75, a * tot(t, at(1, 2, 'ferme')), VERT, .5); const r = tot(t, at(1, 1, 'retombent')); D.arrow(X2 - w * .3, Y + h * .72, X2 - w * .3, Y + h * .47, a * r, '#c2262e', .14); D.arrow(X2 + w * .3, Y + h * .47, X2 + w * .3, Y + h * .72, a * r, '#1f55e0', .14); }
    },

    2(t) {
      const v = D.v, a = sc(t, SC[2].t0), T0 = SC[2].t0 + .2, T1 = at(2, 2, 'egales'), N = v ? 32 : 40, u = cl((t - T0) / (T1 - T0)), nv = 12 * norm(u), w = v ? 5.2 : 6.2, h = v ? 5.0 : 5.6, X = v ? 0 : -5.9, Y = v ? .55 : -2.9;
      bocalEau(X, Y, w, h, N, nv, t, { al: a, r: v ? .16 : .18 }); couvercle(X, Y + h, w, a); const G = D.graphe({ x: v ? .3 : 4.4, y: v ? -2.95 : .2, w: v ? 8.4 : 9.2, h: v ? 3.2 : 5.0, xmax: 1.4, ymax: 1.25, xt: _('Temps', 'Time'), yt: _('Vitesse', 'Rate'), size: .4 }), q = seg(t, T0, T0 + .6) * a, e = cl((t - T0) / (T1 - T0) * 1, 0, 1.4), f = Math.min(1.4, u < 1 ? e : 1 + .4 * seg(t, T1, T1 + 2.5));
      G.axes(a); G.trace(() => 1, '#1f55e0', f, q, { w: .13 }); G.trace(x => norm(x), '#c2262e', f, q, { w: .13, bout: 1 });
      lab(_('évaporation', 'evaporation'), G.P(v ? .62 : .32, 0)[0], G.P(0, 1)[1] + .55, a * tot(t, at(2, 0, 'evap')), BLEU, .46); lab(_('condensation', 'condensation'), G.P(v ? .62 : .5, 0)[0], G.P(0, .45)[1], a * tot(t, at(2, 1, 'cond')), ROUGE, .46);
      const g = tot(t, T1); if (g > 0) { D.ring(...G.P(1, 1), .42, a * g, GOLD, .1); lab(_('égales', 'equal'), G.P(1.08, 0)[0], G.P(0, 1)[1] - .85, a * g, OR, .5); }
      const p = tot(t, at(2, 3, 'passer')), yl = Y + h * .37; D.arrow(X - w * .3, yl + .8, X - w * .3, yl - .5, a * p, '#c2262e', .15); D.arrow(X + w * .3, yl - .5, X + w * .3, yl + .8, a * p, '#1f55e0', .15);
    },

    3(t) {
      const v = D.v, a = sc(t, SC[3].t0), b1 = dbt(3, 1), x = v ? -3 : -7.2, y = v ? 1.8 : -2.9, h = v ? 3.7 : 5.2, k = seg(t, SC[3].t0 + .3, at(3, 0, 'reste')), f = seg(t, b1 - .3, b1 + .3);
      Ch.verre('becher', x, y, h, { al: a, niveau: .62, couleur: '#bfe3f7', dans: (P, r) => { for (let i = 0; i < 40; i++) { const q = cl(k * 1.6 - i / 66), z = P((hasard(i + 4) - .5) * 1.5, L(1.0, .05 + .07 * hasard(i + 9), q)), fond = i < 22; if (q > 0) D.plaque(z[0], z[1], .13 * h / 5, .13 * h / 5, '#ffffff', a * (fond ? 1 : 1 - seg(q, .35, .9)), .02); } D.plaque(x, y + .055 * h, h * .5, .09 * h, '#ffffff', a * seg(k, .55, 1), .05 * h); } });
      lab(_('solution saturée', 'saturated solution'), v ? 1.4 : x, v ? 4.4 : y + h + .7, a * tot(t, at(3, 0, 'sature')), OR, .5); lab(_('sel qui reste', 'salt left over'), v ? 1.4 : x, v ? 2.4 : y - .65, a * tot(t, at(3, 0, 'reste')) * (v ? 1 : 1), '#ffffff', .46);
      if (f > 0) {
        const R = v ? 3.1 : 3.65, X = v ? 0 : 2.6, Y = v ? -2.3 : 0, p = v ? .72 : .84, col = 7, br = seg(t, at(3, 2, 'brise') - .4, at(3, 2, 'brise') + .1), rep = seg(t, at(3, 2, 'brise') + .3, at(3, 2, 'masse') + .8), ph = t * .8;
        D.loupe([x, y + .1 * h], X, Y, R, a * f, () => { D.plaque(0, 0, 2 * R, 2 * R, '#d9effa', 1, .01); const hh = L(4.4, 2.2, rep) - 0 * br, coin = 3 * rep;
          const I = []; for (let r = 0; r < 4; r++) for (let c = 0; c < col; c++) { const i = r * col + c, s = [(c - 3) * p, -R + .55 + r * p]; let q = 0; if (r === 3) q = 1 - Eq.q(c, col, hh, ph, 1.0); else if (c === 6 && r > 0) q = br * (1 - cl(coin - (r - 1))); else if (c === 5 && r === 2) q = br * (1 - cl(coin - 2)); const m = Eq.vol(i, t, 2 * R - 2.2, R - 1.2, .9); I.push([(r + c) % 2 === 0, s, q, [m[0], R * .34 + m[1]]]); }
          const E = Eq.ecarte(I.map(z => z[2] > 0 ? z[3] : null), p * 1.05); I.forEach(([pos, s, q], i) => { const z = q > 0 ? mix(s, E[i], q) : s; Ch.ion(pos ? 'Na⁺' : 'Cl⁻', z[0], z[1], pos ? p * .37 : p * .52, 1, pos ? '#8a4fe0' : '#1fa855'); }); });
        const q = tot(t, at(3, 1, 'quittent')) * (1 - br), c = tot(t, at(3, 1, 'collent')) * (1 - br); D.arrow(X - 1.6, Y - .5, X - 1.6, Y + .9, a * q, '#1f55e0', .16); D.arrow(X + 1.6, Y + .9, X + 1.6, Y - .5, a * c, '#c2262e', .16); lab(_('coin brisé', 'chipped corner'), v ? 3.4 : X + R + 1.6, v ? -5.2 : -1.4, a * br * (1 - seg(rep, .3, .6)), ROUGE, .46); lab(_('coin réparé', 'corner repaired'), v ? 3.4 : X + R + 1.6, v ? -5.2 : -1.4, a * seg(rep, .8, 1), VERT, .46);
        lab(_('masse : 4,0 g', 'mass: 4.0 g'), v ? -3.6 : X + R + 1.7, v ? -5.2 : 1.0, a * seg(t, dbt(3, 2), dbt(3, 2) + .4), '#ffffff', .46);
      }
    },

    4(t) {
      const v = D.v, b1 = dbt(4, 1), b2 = dbt(4, 2), b3 = dbt(4, 3), a = sc(t, SC[4].t0, b1), c = sc(t, b1);
      if (a > 0) { const k = seg(t, at(4, 0, 'incolore') + .6, at(4, 0, 'brun0') - .1), z = v ? 1.25 : 1.7, P = Ch.reaction(EQD.av, EQD.ap, EQD.carte, k, 0, v ? .8 : .5, { z, al: a, casse: [0, .3], va: [.05, 1], lie: [.9, 1] }); lab(_('N₂O₄, incolore', 'N₂O₄, colourless'), 0, v ? -2.6 : -2.6, a * tot(t, at(4, 0, 'incolore')) * (1 - seg(k, 0, .3)), '#ffffff', .54); const q = seg(k, .7, 1); for (const s of [-1, 1]) lab(_('NO₂, brun', 'NO₂, brown'), s * (v ? 2.6 : 3.6), -2.6, a * q, '#f0c4a2', v ? .46 : .54); }
      if (c > 0) {
        const N = v ? 9 : 11, T1 = at(4, 3, 'change') - .6, u = cl((t - b1) / (T1 - b1)), n = N - N * .55 * norm(u), w = v ? 7.2 : 8.4, h = v ? 5.4 : 6.0, X = v ? 1.4 : 2.0, Y = v ? .9 : .75, xt = v ? -4.1 : -6.6;
        const d = (N - n) / N; Ch.verre('eprouvette', xt, Y - h / 2, h, { al: c, larg: v ? 1.5 : 1.6, sur: P => { const r = h * .088 * 1.6; D.plaque(xt, Y, 2 * r, h * 1.02, Eq.BRUN, c * L(.02, .85, d), .02); } }); D.plaque(xt, Y + h / 2 + .12, v ? 1.2 : 1.4, .5, '#8d97ad', c, .1); Eq.gazNO2(X, Y, w, h, N, n, { al: c, t, ph: Math.max(0, t - b2) * .55, r: v ? .24 : .26, teinte: 1.1 });
        const m = vu(t, at(4, 2, 'touchent') - .2, b3); lab(_('2 NO₂ se recollent', '2 NO₂ join again'), X, Y - h / 2 - .55, c * m, ROUGE, .48); const e = seg(t, b3 - .1, b3 + .4); Ch.eq('N₂O₄ ⇌ 2 NO₂', v ? 0 : X, Y - h / 2 - (v ? 1.1 : .75), v ? .72 : .66, c * e, { c: { 'NO₂': '#a34a12' } }); if (v) lab(_('couleur constante', 'constant colour'), 0, -4.6, c * tot(t, at(4, 3, 'change')), OR, .5); else lab(_('couleur|constante', 'constant|colour'), xt - 2.2, Y, c * tot(t, at(4, 3, 'change')), OR, .46);
      }
    },

    5(t) {
      const v = D.v, a = sc(t, SC[5].t0), b1 = dbt(5, 1), b2 = dbt(5, 2), T1 = at(5, 2, 'memes'), N = 10, w = v ? 5.2 : 5.6, h = v ? 4.4 : 5.2, X = v ? 2.8 : 7.3, Y = v ? 2.9 : .3, u1 = cl((t - at(5, 0, 'n2o4') - .8) / 5), u2 = cl((t - b2 + .1) / (T1 - b2 + .5)), n1 = N - 5.1 * norm(u1), n2 = 4.9 * norm(u2), q2 = seg(t, b1 - .1, b1 + .4);
      Eq.gazNO2(-X, Y, w, h, N, n1, { al: a, t, ph: Math.max(0, t - at(5, 0, 'n2o4') - .8) * .5, r: v ? .2 : .22, teinte: 1 }); Eq.gazNO2(X, Y, w, h, N, n2, { al: a * q2, t: t + 7, ph: Math.max(0, t - b2) * .5, r: v ? .2 : .22, teinte: 1 });
      lab(_('départ : N₂O₄', 'start: N₂O₄'), -X, Y - h / 2 - .55, a * tot(t, at(5, 0, 'n2o4')), '#ffffff', .46); lab(_('départ : NO₂', 'start: NO₂'), X, Y - h / 2 - .55, a * tot(t, at(5, 1, 'no2')), '#f0c4a2', .46);
      const G = D.graphe({ x: v ? .5 : .35, y: v ? -2.95 : .35, w: v ? 8.0 : 6.4, h: v ? 3.0 : 5.0, xmax: 1.2, ymax: .2, ys: [0, .1, .2], fy: q => Ch.nombre(q, 2), xt: _('Temps', 'Time'), yt: _('[NO₂] en mol/L', '[NO₂] in mol/L'), size: v ? .36 : .4 }), e = u => u < 1 ? u : 1.2;
      G.axes(a); G.trace(x => .102 * norm(x), '#5f6d8a', Math.min(1.2, u1 + .2 * seg(t, T1 - 1, T1)), a, { w: .12 }); G.trace(x => .2 - .098 * norm(x), '#b5541c', Math.min(1.2, u2 + .2 * seg(t, T1, T1 + 1)), a * q2, { w: .12 }); if (q2 > .5 && u2 <= 0) G.point(0, .2, '#b5541c', a);
      const g = tot(t, T1); D.ring(...G.P(1.08, .102), .4, a * g, GOLD, .1); lab(_('même équilibre', 'same equilibrium'), G.P(.72, 0)[0], G.P(0, .102)[1] - (v ? .75 : .95), a * g, OR, .46);
    },

    6(t) {
      const v = D.v, a = sc(t, SC[6].t0), b1 = dbt(6, 1), x = v ? .5 : 5.3, w = v ? 8.0 : 7.4, h = v ? 3.0 : 4.6, y1 = v ? 2.9 : .3, y2 = v ? -2.9 : .3, u = 1.2 * seg(t, SC[6].t0 + .1, at(6, 0, 'vitesses') + .8), u2 = 1.2 * seg(t, b1 - .1, at(6, 1, 'pareil')), c = seg(t, b1 - .3, b1 + .2);
      const G = D.graphe({ x: v ? x : -x + .3, y: y1, w, h, xmax: 1.2, ymax: 1.15, xt: _('Temps', 'Time'), yt: _('Vitesses', 'Rates'), size: .4 }), M = q => .102 * norm(q), O = q => .1 - M(q) / 2; G.axes(a); G.trace(q => O(q) / .1, '#1f55e0', u, a, { w: .13 }); G.trace(q => .491 * (M(q) / .102) ** 2, '#c2262e', u, a, { w: .13 });
      lab(_('directe', 'forward'), G.P(.27, 0)[0], G.P(0, .93)[1], a * seg(u, .4, .7), BLEU, .44); lab(_('inverse', 'reverse'), G.P(.42, 0)[0], G.P(0, .14)[1], a * seg(u, .4, .7), ROUGE, .44); const e = tot(t, at(6, 0, 'vitesses')); lab(_('égales', 'equal'), G.P(1.0, 0)[0], G.P(0, .74)[1], a * e, OR, .5);
      const Q = D.graphe({ x: x + (v ? 0 : .4), y: y2, w, h, xmax: 1.2, ymax: .115, ys: [0, .05, .1], fy: q => Ch.nombre(q, 2), xt: _('Temps', 'Time'), yt: _('Concentrations (mol/L)', 'Concentrations (mol/L)'), size: .4 }); Q.axes(a * c); Q.trace(O, '#5f6d8a', u2, a * c, { w: .13 }); Q.trace(M, '#b5541c', u2, a * c, { w: .13 });
      lab('NO₂', Q.P(1.05, 0)[0], Q.P(0, .102)[1] - .6, a * seg(u2, .9, 1.1), '#f0c4a2', .46); lab('N₂O₄', Q.P(1.05, 0)[0], Q.P(0, .049)[1] - .6, a * seg(u2, .9, 1.1), GRIS, .46); lab(_('constantes, pas égales', 'constant, not equal'), Q.P(v ? .42 : .6, 0)[0], Q.P(0, v ? .013 : .010)[1], a * tot(t, at(6, 1, 'pareil')), OR, .46);
      const p = tot(t, at(6, 2, 'plus')); if (p > 0) D.ring(Q.P(1.05, 0)[0], Q.P(0, .102)[1] - .6, .85, a * p * (1 - seg(t, at(6, 2, 'plus') + 1.6, at(6, 2, 'plus') + 2)), GOLD, .09);
    },

    7(t) {
      const v = D.v, a = sc(t, SC[7].t0), b1 = dbt(7, 1), x = v ? -3 : -7.3, y = v ? 1.6 : -2.9, h = v ? 3.9 : 5.2, k = seg(t, SC[7].t0 + .4, SC[7].t0 + 1), m = seg(t, at(7, 1, 'radio') - .5, at(7, 1, 'radio') + .1), T = at(7, 2, 'solution') - 2.0, ech = j => j > 3 ? 0 : seg(t, T + j * .85, T + j * .85 + 1.5);
      Ch.verre('eprouvette', x, y, h, { al: a, larg: v ? 1.7 : 1.8, niveau: .74, couleur: '#dfeef7', bouchon: 1, dans: (P, r) => { D.plaque(x, y + .10 * h, h * .4, .22 * h, '#f5c518', a, .06); for (let i = 0; i < 14; i++) D.ball_([x + (hasard(i) - .5) * h * .27, y + (.21 + .02 * hasard(i + 5)) * h], .03 * h, '#f7d23e', a); } });
      lab('PbI₂', x + (v ? 2.5 : -1.7), y + .13 * h, a * tot(t, at(7, 0, 'jaune')), '#ffe27a', .5);
      const R = v ? 3.1 : 3.75, X = v ? .0 : 1.2, Y = v ? -2.4 : 0, p = v ? .84 : 1.0, col = 7; if (k > 0) {
        const marque = (z, r, q) => { if (q > .02) { D.ball_(z, r * 1.38, '#39d353', q * .5); D.ball('#25b34b', z[0], z[1], r, q, 'I⁻', { tc: '#fff' }); } };
        D.loupe([x, y + .22 * h], X, Y, R, a * k, () => { D.plaque(0, 0, 2 * R, 2 * R, '#e6f2f9', 1, .01); const I = []; for (let r = 0; r < 3; r++) for (let c = 0; c < col; c++) { const i = r * col + c, pb = c % 3 === (r % 3), s = [(c - 3) * p, -R + .55 + r * p * .92]; if (pb) Ch.ion('Pb²⁺', s[0], s[1], p * .40, 1, '#5c6478'); else I.push([s, r]); }
          const haut = I.filter(q => q[1] === 2), W = Eq.ecarte(Array.from({ length: 7 }, (_, j) => { const l = Eq.vol(j + 2, t, 2 * R - 2.4, R - 1.3, .7); return [l[0], R * .36 + l[1]]; }), p * 1.05); haut.forEach(([s], j) => { const e = ech(j), A = mix(s, W[j], e), B = mix(W[j], s, e); Ch.ion('I⁻', B[0], B[1], p * .46, 1, '#7a3fc0'); if (m < 1) Ch.ion('I⁻', A[0], A[1], p * .46, 1, '#7a3fc0'); marque(A, p * .46, m); }); I.filter(q => q[1] < 2).forEach(([s]) => Ch.ion('I⁻', s[0], s[1], p * .46, 1, '#7a3fc0')); for (let i = 5; i < 7; i++) Ch.ion('Pb²⁺', W[i][0], W[i][1], p * .40, 1, '#5c6478'); });
        const val = Math.round(120 * (ech(0) + ech(1) + ech(2) + ech(3)) / 4), xg = v ? 3.2 : 7.6, yg = v ? 3.6 : 1.4, g = seg(t, b1 + .2, b1 + .7); D.plaque(xg, yg, v ? 3.0 : 3.4, 1.7, '#39435a', a * g, .16); D.plaque(xg, yg + .15, v ? 2.6 : 3.0, .95, '#dff3e4', a * g, .06); D.big(String(val), xg, yg + .15, .66, a * g, { note: false }); D.big(_('coups/s dans l’eau', 'counts/s in water'), xg, yg + 1.25, .38, a * g, { w: 650, min: D.min });
        lab(_('iode marqué', 'labelled iodine'), v ? 3.4 : 7.6, v ? -5.2 : -1.7, a * m, '#a8e6b4', .46); lab(_('même concentration', 'same concentration'), v ? -2.6 : 7.6, v ? -5.35 : -.55, a * seg(t, at(7, 2, 'solution') + 1, at(7, 2, 'solution') + 1.5) * (v ? 0 : 1), '#ffffff', .42); }
    },

    bilan(t) {
      const v = D.v, a = sc(t, SC.bilan.t0), w = v ? 5.0 : 6.4, h = v ? 5.2 : 5.4, X = v ? -1.2 : -3.4, Y = v ? -.7 : -2.9, f = tot(t, at('bilan', 0, 'ferme')), k = tot(t, at('bilan', 0, 'temp')), s = tot(t, at('bilan', 1, 'sens')), m = tot(t, at('bilan', 1, 'mesure'));
      bocalEau(X, Y, w, h, v ? 32 : 40, 12, t, { al: a, r: v ? .16 : .18 }); couvercle(X, Y + h, w, a); if (f > 0) D.ring(X, Y + h + .15, .5, a * f * (1 - seg(t, at('bilan', 0, 'ferme') + 1, at('bilan', 0, 'ferme') + 1.4)), GOLD); lab(_('fermé', 'closed'), X, Y + h + 1.0, a * f, VERT, .5);
      Ch.thermometre(X + w / 2 + (v ? 1.5 : 1.8), Y + .4, h * .85, .5, { al: a * k }); lab('25 °C', X + w / 2 + (v ? 1.6 : 3.6), v ? Y + h + 1.0 : Y + h * .5, a * k, '#ffffff', .48);
      Eq.vitesses(v ? 0 : 6.6, v ? -2.9 : .6, .9, .9, v ? 5 : 5, a * s, { n1: _('évaporation', 'evaporation'), n2: _('condensation', 'condensation') }); lab(_('tout est constant', 'everything is constant'), v ? 0 : 6.6, v ? -4.9 : -2.0, a * m, OR, .5);
    }
  };
}
