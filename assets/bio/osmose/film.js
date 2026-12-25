B.images('canal', 'port0', 'port1', 'glc', 'gr_iso', 'gr_hypo', 'gr_hyper', 'carotte0', 'carotte1');

function creerFilm({ at, SC, _, LG }) {
  const T = {
    molle: at(0, 0, 'molle'), dure: at(0, 0, 'dure'), salee: at(0, 1, 'salee'), ram: at(0, 1, 'ramollit'), eau: at(0, 2, 'eau'),
    hasard: at(1, 0, 'hasard'), grad: at(1, 1, 'grad'), diff: at(1, 2, 'diff'), autant: at(1, 3, 'autant'), deux: at(1, 3, 'deux'),
    o2: at(2, 0, 'o2'), passe: at(2, 0, 'passe'), use: at(2, 1, 'utilise'), int: at(2, 1, 'int'), co2: at(2, 2, 'co2'), inv: at(2, 2, 'inverse'),
    ions: at(3, 0, 'ions'), porte: at(3, 0, 'porte'), glc: at(3, 1, 'glc'), forme: at(3, 1, 'forme'), grad3: at(3, 2, 'grad'), fac: at(3, 2, 'fac'),
    eau4: at(4, 0, 'eau'), sucre: at(4, 0, 'sucre'), libre: at(4, 1, 'libre'), s2: at(4, 2, 'sucre2'), monte: at(4, 2, 'monte'), osm: at(4, 3, 'osm'),
    iso: at(5, 0, 'iso'), forme5: at(5, 0, 'forme'), hypo: at(5, 1, 'hypo'), eclate: at(5, 1, 'eclate'), hyper: at(5, 2, 'hyper'), rat: at(5, 2, 'ratatine'),
    paroi: at(6, 0, 'paroi'), remplit: at(6, 0, 'remplit'), turg: at(6, 1, 'turg'), croq: at(6, 1, 'croq'), sort: at(6, 2, 'sort'), dec: at(6, 2, 'decolle')
  };
  const H = i => hasard(i), ROSE = '#e0398c', VIOL = '#8a5cf0', EAU = '#3d8ff0', SEL = '#6b7288';
  const large = () => D.v ? 6.4 : 13.6;
  const cotes = (y1, y0, al, a, b) => { const x = D.v ? -5.2 : -10.2; B.mots(a || _('extérieur', 'outside'), x, y1, .4, al, { al: 'left', c: '#2a5fb0' }); B.mots(b || _('intérieur', 'inside'), x, y0, .4, al, { al: 'left', c: '#a05a14' }); };
  const goutte = (x, y, al, r = .2) => B.goutte(x, y - r * .5, r, EAU, al);
  const carotte = (k, x, y, z, al, rot) => { B.img('carotte0', x, y, z, al * (1 - seg(k, .35, .65)), rot); B.img('carotte1', x, y, z, al * seg(k, .3, .6), rot); };

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, b1 = SC[0].beats[1].t0, a = seg(t, s, s + .6), g = seg(t, b1 - .3, b1 + .5), x1 = v ? L(0, -2.8, g) : L(0, -5, g), x2 = v ? 2.8 : 5, w = v ? 4.6 : 6, h = v ? 6.6 : 6.4, y = v ? -3.4 : -3.6, z = v ? .92 : 1.02;
      const verre = (x, al, k, sel, q) => { B.verre(x, y, w, h, .82, sel ? 'rgba(170,190,235,.6)' : 'rgba(150,200,245,.5)', al, () => { if (sel) for (let i = 0; i < 26; i++) D.ball('#ffffff', x + (H(i) - .5) * w * .86 + .1 * Math.sin(t + i), y + .5 + H(i + 40) * h * .7, .11, al); carotte(k, x + .1, y + h * .52, z, al, -1.45); if (q > 0) for (let i = 0; i < 6; i++) { const u = ((t * .5 + i / 6) % 1), d = i % 2 ? 1 : -1, yy = y + 1.5 + i * .7, X0 = x + d * w * .42, X1 = x + d * .5, m = sel ? 1 - u : u; goutte(L(X0, X1, m), yy, al * q * bump(u, 0, 1), .22); } }); };
      const k1 = seg(t, T.molle + .8, T.dure + .3), k2 = 1 - seg(t, T.salee + .6, T.ram + .3), q = seg(t, T.eau - .3, T.eau + .3);
      verre(x1, a, k1, 0, q); if (g > 0) verre(x2, g, k2, 1, q);
      D.pill(_('eau', 'water'), x1, y - .65, { al: a, size: .5, bg: '#cfeaff' }); D.pill(_('eau salée', 'salty water'), x2, y - .65, { al: g, size: .5, bg: '#e2e5ee' });
      D.pill(_('molle', 'limp'), x1, y + h + .75, { al: a * (1 - seg(k1, .3, .5)), size: .5 }); D.pill(_('croquante', 'crisp'), x1, y + h + .75, { al: seg(k1, .5, .8), size: .5, bg: '#ffd9b0' }); D.pill(_('croquante', 'crisp'), x2, y + h + .75, { al: g * seg(k2, .5, .8), size: .5, bg: '#ffd9b0' }); D.pill(_('molle', 'limp'), x2, y + h + .75, { al: g * (1 - seg(k2, .3, .5)), size: .5 });
    },

    1(t) {
      const v = D.v, s = SC[1].t0, a = seg(t, s, s + .5), W = v ? 5 : 8.6, Hh = v ? 3.2 : 2.7, Y = v ? .6 : .2, N = v ? 34 : 44, t1 = T.diff - 1.2;
      B.plaque(0, Y, 2 * W + .4, 2 * Hh + .4, a, 'rgba(180,215,250,.55)', .4); const porte = 1 - seg(t, t1 - .3, t1 + .3); B.ligne([[0, Y + Hh + .15], [0, Y + Hh + .15 - (2 * Hh + .3) * porte]], '#8b97ad', .18, a * (porte > .02 ? 1 : 0));
      let nG = 0, nD = 0; for (let i = 0; i < N; i++) {
        // before the door opens each one bounces in its half; then in the whole box. 95: a draw where both sides end up equal
        const g0 = i % 11 !== 0, vx = (.5 + 2.8 * H(i * 7.3 + 95)) * (H(i * 3.1 + 104) < .5 ? -1 : 1), vy = (.7 + 1.4 * H(i * 4.3 + 17)) * (H(i * 2.9 + 21) < .5 ? -1 : 1), lo = g0 ? -W : .3, hi = g0 ? -.3 : W, x0 = lo + H(i * 5.7 + 126) * (hi - lo);
        const x = t < t1 ? B.rebond(x0, vx, t - t1, lo, hi) : B.rebond(x0, vx, t - t1, -W, W), y = Y + B.rebond(-Hh + H(i * 6.1 + 41) * 2 * Hh, vy, t - s, -Hh, Hh); x < 0 ? nG++ : nD++;
        D.ball(ROSE, x, y, .26, a); if (i === 5) { D.ring(x, y, .42, vu(t, T.hasard - .5, T.grad - .5), GOLD, .1); }
      }
      const q = seg(t, T.grad - .2, T.grad + .4), yb = v ? -4 : -3.45, tot = N, eq = seg(t, T.autant - .3, T.autant + .4); // bar that shows how many are on each side
      const barre = (x, n, c) => { const l = W * .9 * n / tot; B.ligne([[x, yb], [x + (x < 0 ? -l : l), yb]], c, .42, q); D.big(String(n), x + (x < 0 ? -l - .55 : l + .55), yb, .5, q, { c: INK, note: false }); };
      barre(-.25, nG, ROSE); barre(.25, nD, ROSE); if (v) D.pill(_('gradient de concentration', 'concentration gradient'), 0, 4.9, { al: q * (1 - eq), size: .44, bg: '#ffc9e0' }); else D.pill(_('gradient de concentration', 'concentration gradient'), 0, 3.55, { al: q * (1 - eq), size: .46, bg: '#ffc9e0' });
      const y1 = v ? -5.1 : -2.0; D.arrow(-1.8, Y, 1.8, Y, vu(t, T.diff - .5, T.autant - .3), ROSE, .26); D.arrow(-1.6, Y + .5, 1.6, Y + .5, seg(t, T.deux - .2, T.deux + .3), ROSE, .2); D.arrow(1.6, Y - .5, -1.6, Y - .5, seg(t, T.deux - .2, T.deux + .3), ROSE, .2);
      D.pill(_('équilibre dynamique', 'dynamic equilibrium'), 0, v ? 4.9 : 3.55, { al: eq * seg(t, T.deux + .3, T.deux + .7), size: .48, bg: '#ffe6b8' });
    },

    2(t) {
      const v = D.v, s = SC[2].t0, a = seg(t, s, s + .5), S = v ? .85 : .95, Y = v ? .2 : .1, W = large(), h = v ? 4.6 : 3.5, co = seg(t, T.co2 - .4, T.co2 + .3), x0 = v ? 0 : -3.6, dx = v ? 4.6 : 5;
      B.milieux(Y + 1.5 * S, Y - 1.5 * S, a); cotes(Y + (v ? 5.1 : 3.6), Y - (v ? 5.1 : 3.6), a, _('sang', 'blood'), _('cellule', 'cell')); B.bicouche(-W, W, Y, t, { s: S, al: a });
      const o2 = (x, y, al, r = 0) => { for (const q of [-1, 1]) B.bille('O', x + q * .24 * Math.cos(r), y + q * .24 * Math.sin(r), .3, al); }, co2 = (x, y, al, r = 0) => { for (const q of [-1, 1]) B.bille('O', x + q * .46 * Math.cos(r), y + q * .46 * Math.sin(r), .25, al); B.bille('C', x, y, .28, al); };
      // a crowd of oxygen above, a few below; some go through and are used up
      const xo = v ? -2.3 : -4.6, xc = v ? 2.9 : 4.8, wo = v ? 2.7 : 4.6; const F = 1 - (v ? .55 : 0) * co * 0;
      for (let i = 0; i < (v ? 9 : 12); i++) { const n = v ? 9 : 12, x = xo + ((i + .5) / n - .5) * 2.1 * wo + .3 * Math.sin(t * .9 + i), y = Y + 2.1 * S + ((i * 5) % 7) / 6 * (h - 2.7) + .18 * Math.sin(t * 1.3 + i * 2); o2(x, y, a * seg(t, T.o2 - .6, T.o2), i + t * .4); }
      for (let i = 0; i < 6; i++) { const u = ((t - T.passe) / 3 + i / 6), k = u % 1; if (t < T.passe - .3 || u < 0) continue; const x = xo + (i - 2.5) * wo * .32, y = Y + L(2.4 * S, -h * .72, k); o2(x + .15 * Math.sin(k * 8), y, (1 - seg(k, .84, 1)) * seg(k, 0, .08), i + k * 3); if (t > T.use - .4) D.land(x, Y - h * .72, (k - .86) / .14, GREEN, .5); }
      D.pill('O₂', xo - (v ? 0 : 4.4), Y + (v ? 3.6 : 2.4) + (v ? .9 : 0), { al: seg(t, T.o2, T.o2 + .4), size: .54, bg: '#ffd0ca' }); D.pill(_('utilisé', 'used up'), xo, Y - (v ? 4.4 : 3.3), { al: seg(t, T.use, T.use + .4), size: .42, bg: '#c9efd9' });
      if (co > 0) { for (let i = 0; i < (v ? 6 : 9); i++) { const n = v ? 6 : 9, x = xc + ((i + .5) / n - .5) * 1.7 * wo + .25 * Math.sin(t + i), y = Y - 2.1 * S - ((i * 4) % 5) / 4 * (h - 2.6) + .15 * Math.sin(t * 1.4 + i); co2(x, y, co, .4 * Math.sin(t + i)); }
        for (let i = 0; i < 4; i++) { const k = ((t - T.co2) / 3.2 + i / 4) % 1; co2(xc + (i - 1.5) * wo * .4, Y + L(-2.4 * S, h * .8, k), co * (1 - seg(k, .85, 1)) * seg(k, 0, .08), .4 * Math.sin(k * 6)); }
        D.pill('CO₂', xc + (v ? 0 : 4.3), Y - (v ? 4.4 : 2.5), { al: co, size: .54, bg: '#dfe2ea' }); D.arrow(xc + (v ? 2.1 : 3.3), Y - 1, xc + (v ? 2.1 : 3.3), Y + 1, seg(t, T.inv - .2, T.inv + .3), INK, .16); }
      D.arrow(xo - (v ? 2.3 : 3.2), Y + 1, xo - (v ? 2.3 : 3.2), Y - 1, seg(t, T.passe - .1, T.passe + .4), RED, .16);
    },

    3(t) {
      const v = D.v, s = SC[3].t0, a = seg(t, s, s + .5), S = v ? .95 : 1, Y = v ? .1 : 0, W = large(), h = v ? 4.6 : 3.5, xc = v ? -2.8 : -4.8, xp = v ? 2.7 : 4.8, g = seg(t, T.glc - 1, T.glc - .2);
      B.milieux(Y + 1.5 * S, Y - 1.5 * S, a); cotes(Y + (v ? 5.2 : 3.7), Y - (v ? 5.2 : 3.7), a); B.bicouche(-W, W, Y, t, { s: S, al: a, trous: [[xc - 1.4 * S, xc + 1.4 * S], [xp - 1.5 * S, xp + 1.5 * S]] });
      B.img('canal', xc, Y, S, a); const o = seg(t, T.porte - .2, T.porte + .6);
      // the gate of the channel: two flaps
      const yp = Y + 1.9 * S; for (const d of [-1, 1]) B.ligne([[xc + d * .55 * S, yp], [xc + d * (.55 - .52 * Math.cos(o * 1.45)) * S, yp - .52 * Math.sin(o * 1.45) * S]], '#12633c', .24 * S, a);
      const cyc = ((t - T.forme + 1.1) / 3.2), u = t < T.forme - 1.1 ? 0 : cyc % 1, op = seg(u, .28, .45) * (1 - seg(u, .84, .98)); B.img('port0', xp, Y, S, Math.max(.3 * a, g)); B.img('port1', xp, Y, S, g * op);
      for (let i = 0; i < 9; i++) { const x = xc + ((i + .5) / 9 - .5) * (v ? 4.6 : 7) + .2 * Math.sin(t * 1.1 + i), y = Y + 2.7 * S + ((i * 5) % 7) / 6 * (h - 2.75) + .15 * Math.cos(t * 1.3 + i); D.ball(VIOL, x, y, .3, seg(t, T.ions - .5, T.ions), v ? '' : 'Na⁺', { tc: '#fff' }); }
      if (t > T.porte + .3) for (let i = 0; i < 4; i++) { const k = ((t - T.porte - .3) / 2.4 + i / 4); if (k < 0) continue; const q = k % 1; D.ball(VIOL, xc + .05 * Math.sin(q * 20), Y + L(3, -h * .95, q) * 1, .3, (1 - seg(q, .85, 1)) * seg(q, 0, .1), v ? '' : 'Na⁺', { tc: '#fff' }); }
      for (let i = 0; i < 8; i++) { const x = xp + ((i + .5) / 8 - .5) * (v ? 4.6 : 6) + .15 * Math.sin(t + i), y = Y + 3.05 * S + ((i * 3) % 5) / 4 * (h - 2.95) + .12 * Math.cos(t * 1.2 + i); if (i === 0) continue; B.sucre('glc', x, y, .36, g, i + t * .2); }
      if (g > 0) { const y = u < .28 ? L(3.4, .95, seg(u, .02, .25)) : u < .5 ? .95 - 1.05 * seg(u, .4, .5) : L(-.1, -h * .9, seg(u, .5, .8)); B.sucre('glc', xp, Y + y * (u < .5 ? S : 1), .46 * S, g * (1 - seg(u, .84, .96)) * seg(u, 0, .05)); }
      D.pill(_('canal', 'channel'), xc + (v ? 0 : 3.2), Y - (v ? 3.6 : 2.4), { al: seg(t, T.ions, T.ions + .4), size: .48, bg: '#c9efd9' }); D.pill(_('transporteur', 'carrier'), xp + (v ? 0 : 3.8), Y - (v ? 3.6 : 2.4), { al: g, size: .48, bg: '#ddd2fb' });
      const q = seg(t, T.grad3 - .2, T.grad3 + .4), X = v ? 0 : 0; D.arrow(X, Y + (v ? 3.6 : 2.6), X, Y - (v ? 3.4 : 2.2), q, INK, .2); B.mots(_('beaucoup', 'many'), X + .35, Y + (v ? 4.2 : 2.9), .42, q, { al: 'left', w: 700 }); B.mots(_('peu', 'few'), X + .35, Y - (v ? 4.2 : 2.7), .42, q, { al: 'left', w: 700 });
    },

    4(t) {
      const v = D.v, s = SC[4].t0, a = seg(t, s, s + .5), W = v ? 4.9 : 7.6, y0 = v ? -4.2 : -3.5, Hh = v ? 7.6 : 6.6, n0 = v ? 4.6 : 4.1, d = seg(t, T.s2 - .4, T.monte + 1.4) * (v ? 1.35 : 1.15), hG = n0 - d, hD = n0 + d;
      const bac = [[-W, y0 + Hh], [-W, y0 + .3], [-W + .3, y0], [W - .3, y0], [W, y0 + .3], [W, y0 + Hh]]; B.ligne(bac, '#fff', 0, a * .5, { fond: '#fff', ferme: 1 });
      B.ligne([[-W, y0 + hG], [-W, y0 + .3], [-W + .3, y0], [0, y0], [0, y0 + hG]], '#fff', 0, a, { fond: 'rgba(140,195,250,.5)', ferme: 1 }); B.ligne([[W, y0 + hD], [W, y0 + .3], [W - .3, y0], [0, y0], [0, y0 + hD]], '#fff', 0, a, { fond: 'rgba(140,195,250,.5)', ferme: 1 }); B.ligne([[-W, y0 + hG], [0, y0 + hG]], '#5a8cc8', .06, a); B.ligne([[0, y0 + hD], [W, y0 + hD]], '#5a8cc8', .06, a);
      B.ligne([[-W, y0 + n0], [W, y0 + n0]], INK, .05, .45 * seg(t, T.s2 - .4, T.s2), { tirets: [.2, .18] });
      B.ligne(bac, '#8b97ad', .14, a); B.ligne([[0, y0 + .1], [0, y0 + Hh]], '#8a6a2a', .26, a, { tirets: [.34, .42], cap: 'butt' });
      // sugar bounces in its half; it cannot cross. Water crosses
      const su = (i, lo, hi) => { const vx = .5 + .6 * H(i + 3), vy = .4 + .6 * H(i + 7), x = B.rebond(lo + H(i * 3.7 + 11) * (hi - lo), vx, t - s, lo, hi), top = (lo < 0 ? hG : hD) - .5, y = y0 + .5 + (B.rebond(H(i * 5.3 + 19) * 3, vy, t - s, 0, 3) / 3) * (top - .5); const al = a * seg(t, T.sucre - .8, T.sucre - .2); B.tourne(x, y, .5 * Math.sin(t * .6 + i), () => B.duo('glc', 'fru', x, y, .3, al)); };
      for (let i = 0; i < 2; i++) su(i, -W + .5, -.55); for (let i = 0; i < 11; i++) su(i + 20, .55, W - .5);
      const e = seg(t, T.eau4 - .4, T.eau4); for (let i = 0; i < (v ? 26 : 40); i++) { const g0 = i % 3 !== 0, lo = g0 ? -W + .25 : .25, hi = g0 ? -.25 : W - .25, vx = .8 + H(i + 90), vy = .5 + .7 * H(i + 95), x = B.rebond(lo + H(i + 70) * (hi - lo), vx, t - s, lo, hi), top = (g0 ? hG : hD) - .3, y = y0 + .25 + B.rebond(H(i + 77) * 3, vy, t - s, 0, 3) / 3 * (top - .25); D.ball(EAU, x, y, .13, a * e * .9); }
      const net = seg(t, T.s2 - .5, T.s2 + .2), dep = t > T.eau4 ? 1 : 0; for (let i = 0; i < 7; i++) { const k = ((t - T.eau4) / 1.9 + i / 7) % 1, retour = i % 7 >= (net > .5 ? 5 : 3); if (!dep) break; D.ball(EAU, retour ? L(1.5, -1.5, k) : L(-1.5, 1.5, k), y0 + .7 + i * .46, .16, bump(k, 0, 1)); }
      D.arrow(-1.7, y0 + 1.9, 1.7, y0 + 1.9, net, BLUE, .28); D.pill(_('eau', 'water'), -2.6, y0 + 1.9, { al: net, size: .46, bg: '#cfeaff' }); D.pill(_('moins d’eau libre', 'less free water'), W * .55, y0 + Hh + .35, { al: seg(t, T.libre - .3, T.libre + .2) * (1 - seg(t, T.monte, T.monte + .4)), size: .44 });
      D.arrow(W * .82, y0 + n0, W * .82, y0 + n0 + 1.25, seg(t, T.monte - .1, T.monte + .4), GREEN, .2); D.pill(_('osmose', 'osmosis'), -W * .5, y0 + Hh + .1, { al: seg(t, T.osm - .1, T.osm + .4), size: .56, bg: '#ffe6b8' });
    },

    5(t) {
      const v = D.v, s = SC[5].t0, X = v ? [-3.75, 0, 3.75] : [-7, 0, 7], w = v ? 3.4 : 6, y0 = v ? -2.9 : -2.7, h = v ? 6.6 : 5.9, M = [T.iso, T.hypo, T.hyper], N = [_('isotonique', 'isotonic'), _('hypotonique', 'hypotonic'), _('hypertonique', 'hypertonic')], q = [18, 3, 44], C = ['#ffe6b8', '#cfeaff', '#ffd0ca'], z = v ? .82 : 1.22;
      const fin = [0, seg(t, T.hypo + .3, T.eclate), seg(t, T.hyper + .3, T.rat + .2)], ecl = seg(t, T.eclate, T.eclate + .5);
      X.forEach((x, i) => {
        const al = Math.max(i ? .25 * seg(t, s, s + .5) : 0, seg(t, i ? M[i] - .6 : s, i ? M[i] - .1 : s + .5)), k = fin[i], y = y0 + h * .44;
        B.verre(x, y0, w, h, .88, i === 1 ? 'rgba(165,212,250,.5)' : 'rgba(150,190,240,.5)', al, () => {
          for (let j = 0; j < (v ? Math.round(q[i] * .6) : q[i]); j++) { const px = (H(j + i * 50) - .5) * w * .86, py = .35 + H(j + i * 50 + 25) * h * .78, dd = Math.hypot(px, y0 + py - y); if (dd < 1.85 * z) { const f = 1.95 * z / Math.max(.2, dd); if (Math.abs(px * f) < w * .45 && py < h * .85) { const Y = y + (y0 + py - y) * f; if (Y > y0 + .3 && Y < y0 + h * .84) D.ball(SEL, x + px * f, Y, .12, al); } } else D.ball(SEL, x + px + .06 * Math.sin(t + j), y0 + py, .12, al); }
          const r = (1 + (i === 1 ? .16 * k : i === 2 ? -.10 * k : 0)) * z, b = 1 - (i === 1 ? ecl : 0); if (i === 0) B.img('gr_iso', x, y, r, al); else { B.img('gr_iso', x, y, r, al * b * (1 - seg(k, .15, .6))); B.img(i === 1 ? 'gr_hypo' : 'gr_hyper', x, y, r * (i === 1 ? .94 : 1), al * b * seg(k, .1, .55)); }
          if (i === 1 && ecl > 0) for (let j = 0; j < 14; j++) { const a = j / 14 * 6.283, R = (1.45 + ecl * .38) * z; const p = []; for (let m = 0; m <= 4; m++) p.push([x + R * Math.cos(a + m * .07), y + R * Math.sin(a + m * .07)]); B.ligne(p, '#c9251c', .22 * z, al * ecl); D.ball('#ef6a5c', x + R * .6 * Math.cos(a * 2.3), y + R * .6 * Math.sin(a * 2.3), .13, al * ecl * .8); }
          // drops of water: both ways, in, out
          const m = seg(t, M[i] + .2, M[i] + .7) * (1 - (i === 1 ? ecl : 0)); for (let j = 0; j < 6; j++) { const u = (t * .55 + j / 6) % 1, a = j / 6 * 6.283 + .5, inn = i === 0 ? j % 2 : i === 1, R = L(inn ? 2.35 : 1.0, inn ? 1.0 : 2.35, u) * z; goutte(x + R * Math.cos(a), y + R * Math.sin(a) * .95, m * bump(u, 0, 1), v ? .17 : .22); }
        });
        D.pill(N[i], x, y0 - .7, { al, size: v ? .4 : .48, bg: C[i] }); const res = [_('garde sa forme', 'keeps its shape'), ecl > .5 ? _('éclate', 'bursts') : _('gonfle', 'swells'), _('se ratatine', 'shrivels')]; D.pill(res[i], x, y0 + h + .6, { al: [seg(t, T.forme5 - .1, T.forme5 + .3), seg(t, T.hypo + 1, T.hypo + 1.4), seg(t, T.rat - .1, T.rat + .3)][i], size: v ? .38 : .46 });
      });
    },

    6(t) {
      const v = D.v, s = SC[6].t0, a = seg(t, s, s + .6), b2 = SC[6].beats[2].t0, k = pas(t, .45, [[T.paroi + .4, T.remplit + 1, 1], [T.sort - .4, T.dec + 1.2, 0]]), sel = seg(t, b2, b2 + .8), x = v ? 0 : -3.4, y = v ? 1.4 : 0, w = v ? 7 : 8.4, h = v ? 5 : 5.6;
      for (let i = 0; i < 26; i++) { const an = i / 26 * 6.283, px = x + (w * .5 + .7 + H(i) * (v ? .8 : 1.1)) * Math.cos(an) * 1.1, py = y + (h * .5 + .55 + H(i + 9) * .5) * Math.sin(an) * 1.1; D.ball(SEL, px, py, .14, sel * a); }
      B.vegetale(x, y, w, h, k, a, t);
      const E = vu(t, T.paroi + .4, T.turg + .2), S_ = seg(t, T.sort - .3, T.sort + .2); for (let i = 0; i < 10; i++) { const u = (t * .5 + i / 10) % 1, an = i / 10 * 6.283 + .3, R = q => [x + w * q * Math.cos(an), y + h * q * Math.sin(an)], p = E > 0 ? mix(R(.68), R(.38), u) : mix(R(.3), R(.68), u); goutte(p[0], p[1], Math.max(E, S_ * (1 - seg(t, T.dec + 1.4, T.dec + 2.4))) * bump(u, 0, 1), .26); }
      for (let i = 0; i < 4; i++) { const an = [0, Math.PI / 2, Math.PI, -Math.PI / 2][i], c = Math.cos(an), q = Math.sin(an); D.arrow(x + c * w * .26, y + q * h * .24, x + c * w * .44, y + q * h * .42, vu(t, T.turg - .4, b2) , BLUE, .2); }
      B.nom(_('paroi', 'wall'), v ? -3.6 : -9.4, v ? 5.2 : 3.3, x - w * .36, y + h * .5, seg(t, T.paroi - .1, T.paroi + .3), { size: .46, bg: '#dcefc0' }); B.nom(_('membrane', 'membrane'), v ? 3.4 : 2.3, v ? 5.2 : 3.4, x + w * L(.2, .3, k), y + h * L(.31, .46, k), seg(t, T.dec - .3, T.dec + .2), { size: .46, bg: '#cfe9ae' });
      D.pill(_('turgescente', 'turgid'), v ? -2.6 : x, v ? -2.1 : -3.75, { al: vu(t, T.turg - .1, b2 + .1), size: .5, bg: '#cfeaff' }); D.pill(_('plasmolyse', 'plasmolysis'), v ? -2.6 : x, v ? -2.1 : -3.75, { al: seg(t, T.dec + .3, T.dec + .7), size: .5, bg: '#ffd0ca' });
      const kc = pas(t, 0, [[T.turg, T.croq + .3, 1], [T.dec, T.dec + 1.6, 0]]); carotte(kc, v ? .4 : 7, v ? -3.9 : -.2, v ? 1.1 : 1.25, a, 0); D.pill(kc > .5 ? _('croquante', 'crisp') : _('molle', 'limp'), v ? 3.6 : 7, v ? -2.1 : -2.6, { al: seg(t, T.croq - .2, T.croq + .2), size: .46, bg: kc > .5 ? '#ffd9b0' : '#e2e5ee' });
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, S = v ? .72 : .95, Y = v ? 1 : .1, W = large(), a = seg(t, s, s + .5), M = ['simple', 'fac', 'osm'].map(n => at('bilan', 0, n) - .2), X = v ? [-3.8, .1, 3.9] : [-7, 0, 7], A = M.map(m => seg(t, m, m + .4)), h = v ? 3.4 : 3.1;
      B.milieux(Y + 1.5 * S, Y - 1.5 * S, a); B.bicouche(-W, W, Y, t, { s: S, al: a, trous: [[X[1] - 1.45 * S, X[1] + 1.45 * S]] }); B.img('port0', X[1], Y, S, a); const u = ((t - M[1]) / 2.8) % 1, op = A[1] * seg(u, .28, .45) * (1 - seg(u, .84, .98)); B.img('port1', X[1], Y, S, op);
      for (let i = 0; i < 5; i++) { const x = X[0] + (i - 2) * .7 * S, k = ((t - M[0]) / 2.6 + i / 5) % 1; if (A[0]) for (const q of [-1, 1]) B.bille('O', x + q * .2 * S, Y + L(h, -h, k), .26 * S, A[0] * bump(k, 0, 1) ** .5); }
      if (A[1]) { for (let i = 0; i < 4; i++) B.sucre('glc', X[1] + (i - 1.5) * 1.2 * S, Y + h * .92 + .15 * Math.sin(t + i), .34 * S, A[1], i); const y = u < .28 ? L(h * .8, .95 * S, seg(u, 0, .25)) : u < .5 ? (.95 - 1.05 * seg(u, .4, .5)) * S : L(-.1 * S, -h, seg(u, .5, .8)); B.sucre('glc', X[1], Y + y, .44 * S, A[1] * (1 - seg(u, .84, .95))); }
      for (let i = 0; i < 9; i++) { const k = ((t - M[2]) / 2.4 + i / 9) % 1; goutte(X[2] + (i % 5 - 2) * .62 * S, Y + L(h, -h, k), A[2] * bump(k, 0, 1) ** .5, .2 * S); } for (let i = 0; i < 6; i++) D.ball(SEL, X[2] + (i - 2.5) * .55 * S, Y - 2.2 * S - (i % 2) * .5, .16, A[2]);
      const N = [_('diffusion|simple', 'simple|diffusion'), _('diffusion|facilitée', 'facilitated|diffusion'), _('osmose', 'osmosis')], C = ['#ffd0ca', '#ddd2fb', '#cfeaff']; X.forEach((x, i) => D.pill(N[i], x, Y - (v ? 4.3 : 3.6), { al: Math.max(.25 * a, A[i]), size: v ? .4 : .46, bg: C[i] }));
      const p = seg(t, at('bilan', 1, 'payer') - .5, at('bilan', 1, 'payer')); D.arrow(v ? -5 : -10.2, Y - 1.4, v ? -5 : -10.2, Y + 1.6, p, VIOLET, .24); if (p > 0) D.pill('ATP', v ? -4.6 : -10, Y + (v ? 2.6 : 2.4), { al: p, size: .5, bg: GOLD });
    }
  };
}
