const AB = { A: '#c2262e', B: '#1f55e0', G: '#12884f', P: '#8a6400' };

function creerFilm({ at, SC, _, LG }) {
  const { lab, vu, sc, tot, BLEU, ROUGE, VERT, OR } = Eq, dbt = (n, i = 0) => SC[n].beats[i].t0;
  const CO = { HCl: AB.A, 'Cl⁻': AB.G, HF: AB.A, 'F⁻': AB.G, 'NH₃': AB.B, 'NH₄⁺': '#5b3fb8', 'CH₃COOH': AB.A, 'CH₃COO⁻': AB.B, 'H₃O⁺': AB.A, 'OH⁻': AB.B }, eqn = (s, x, y, z, al, o = {}) => Ch.eq(s, x, y, z, al, { c: CO, ...o });
  const or = (x, y, r, al, s = '') => D.ball(Eq.PROTON, x, y, r, al, s, { ts: s.length > 1 ? .9 : 1 });
  /* the partner of a transfer: k rises from 0 to 1 between a and b */
  const pas = (t, a, b) => cl((t - a) / (b - a));

  return {
    0(t) {
      const v = D.v, a = sc(t, SC[0].t0), e = at(0, 0, 'eau'), d = at(0, 1, 'donne'), p = at(0, 1, 'prend'), pr = at(0, 2, 'proton'), P = v ? 3.75 : 6.8, h = v ? 3.6 : 4.2, y = v ? -2.2 : -2.9;
      Ch.verre('erlen', -P, y, h, { al: a, niveau: .5, couleur: '#f0dfa8', opaque: .6 }); Ch.verre('becher', 0, y, h, { al: a * tot(t, e), niveau: .55, couleur: '#8ccbf3', opaque: .5 }); Ch.verre('erlen', P, y, h, { al: a, niveau: .5, couleur: '#dfe9fb', opaque: .5 });
      lab(_('vinaigre', 'vinegar'), -P, y - .8, a, ROUGE, v ? .42 : .5); lab(_('eau', 'water'), 0, y - .8, a * tot(t, e), '#ffffff', v ? .42 : .5); lab(_('ammoniac', 'ammonia'), P, y - .8, a, BLEU, v ? .42 : .5);
      const s = tot(t, pr) > .5 ? 'H⁺' : '?', arc = (x0, x1, m) => { if (t < m - .2) return; for (let i = 0; i < 2; i++) { const u = mod((t - m + .2) * .42 + i / 2, 1); if (t - m + .2 < i / 2 / .42) continue; or(L(x0, x1, ez(u)), y + h + .1 + 1.5 * Math.sin(Math.PI * u) - .5 * (u < .5 ? 0 : (u - .5) * 2), v ? .36 : .44, a * bump(u, 0, 1) ** .35, s); } D.ligne(Array.from({ length: 15 }, (_, i) => { const u = i / 14; return [L(x0, x1, .1 + .8 * u), y + h + .75 + 1.5 * Math.sin(Math.PI * (.1 + .8 * u))]; }), '#8a93a8', .07, a * tot(t, m), { fleche: 1 }); };
      arc(-P, -.5, d); arc(.5, P, p); if (tot(t, pr) > 0) lab(_('un proton, H⁺', 'a proton, H⁺'), 0, v ? 4.6 : 3.45, a * tot(t, pr), OR, .54);
    },

    1(t) {
      const v = D.v, a = sc(t, SC[1].t0), no = at(1, 0, 'noyau'), el_ = at(1, 0, 'electron'), hp = at(1, 1, 'hplus'), h3 = at(1, 2, 'h3o'), b1 = dbt(1, 1), b2 = dbt(1, 2), x0 = v ? 0 : -5.4, y0 = v ? 2.4 : .2, R = v ? 1.7 : 2.3, part = seg(t, b1 + .2, b1 + 1.5), g = seg(t, b2 + .3, h3 - .2), X = v ? 0 : 4.4, Y = v ? -2.6 : .2, r = v ? .95 : 1.25;
      D.ring(x0, y0, R, a * (1 - part), '#a9b4cc', .06); const w = t * 2.2, ex = x0 + Math.cos(w) * R, ey = y0 + Math.sin(w) * R; D.electron(L(ex, x0 - (v ? 5 : 4.5), part), L(ey, y0 + (v ? 3 : 4), part), a * (1 - seg(part, .7, 1)) * tot(t, SC[1].t0 + .4), v ? 1.3 : 1.5);
      const S = [x0, y0], E = [X - 1.2 * r, Y]; if (t > b2 - .6 || g > 0) Eq.esp('eau', X, Y, r, -1, a * seg(t, b2 - .5, b2 + .2)); const p = mix(S, E, g); or(p[0], p[1] + (v ? 0 : 1.1 * Math.sin(Math.PI * g)), L(v ? .5 : .62, r * .54, g), a, 'H⁺'); if (g > .98) Ch.charge(1, X - .5 * r, Y + 1.12 * r, a * tot(t, h3 - .2), r * .3);
      lab(_('proton', 'proton'), x0, y0 - (v ? .95 : 1.15), a * vu(t, no, b1), OR, .46); lab(_('électron', 'electron'), x0 + R + (v ? 1.3 : 1.4), y0 + (v ? 1 : 1.3), a * vu(t, el_, b1), BLEU, .46); lab(_('H⁺, un proton seul', 'H⁺, a proton alone'), x0, y0 - (v ? 1.3 : 1.5), a * vu(t, hp, b2 + .2), OR, .5);
      lab('H₂O', X, Y - 2.1 * r, a * vu(t, b2 + .2, h3 - .1), '#ffffff', .54); lab(_('H₃O⁺, ion hydronium', 'H₃O⁺, hydronium ion'), X, Y - 2.1 * r, a * tot(t, h3), ROUGE, .54);
    },

    2(t) {
      const v = D.v, a = sc(t, SC[2].t0), d = at(2, 0, 'donneur'), c = at(2, 1, 'cl'), h = at(2, 2, 'h3o'), b = dbt(2, 1), r = v ? .95 : 1.35, y = v ? .4 : .1; const k = pas(t, b - .6, h - .4);
      const n = Eq.transfert(0, y, 'cl', 'eau', k, r, a, { qa: [0, -1], qb: [0, 1], na: ['HCl', 'Cl⁻'], nb: ['H₂O', 'H₃O⁺'], c: [AB.A, INK], loin: v ? 3.3 : 4.4, size: v ? .62 : .74 });
      lab(_('acide : donneur de proton', 'acid: proton donor'), v ? 0 : n[0], v ? 3.2 : y + 2.6, a * vu(t, d, v ? null : c - .3), ROUGE, .5); eqn('HCl + H₂O → Cl⁻ + H₃O⁺', 0, v ? 4.7 : 3.1, v ? .6 : .8, a * tot(t, c - .3), { al: i => i < 6 || t > h - .3 ? 1 : i < 7 ? 1 : 0 });
    },

    3(t) {
      const v = D.v, a = sc(t, SC[3].t0), d = at(3, 0, 'accepteur'), n4 = at(3, 1, 'nh4'), oh = at(3, 2, 'oh'), b = dbt(3, 1), r = v ? .95 : 1.35, y = v ? .4 : .1; const k = pas(t, b - .4, n4 + 1.5);
      const n = Eq.transfert(0, y, 'oh', 'nh3', k, r, a, { qa: [0, t > oh - .3 ? -1 : 0], qb: [0, 1], na: ['H₂O', t > oh - .3 ? 'OH⁻' : '?'], nb: ['NH₃', 'NH₄⁺'], c: [INK, AB.B], loin: v ? 3.3 : 4.4, size: v ? .62 : .74 });
      lab(_('base : accepteur de proton', 'base: proton acceptor'), v ? 0 : n[1], v ? 3.2 : y + 2.6, a * vu(t, d, v ? null : n4 - .3), BLEU, .5); eqn('H₂O + NH₃ ⇌ OH⁻ + NH₄⁺', 0, v ? 4.7 : 3.1, v ? .6 : .8, a * tot(t, oh)); lab(_('solution basique', 'basic solution'), 0, v ? -3.4 : -3.4, a * tot(t, oh + 1.4), BLEU, .5);
    },

    4(t) {
      const v = D.v, a = sc(t, SC[4].t0), d = at(4, 0, 'donne'), re = at(4, 1, 'reprend'), pa = at(4, 2, 'paire'), r = v ? .78 : 1.02, y = v ? -1.9 : -1.0; const k = t < dbt(4, 1) - .1 ? pas(t, d - 1.3, d + 1.6) : 1 - pas(t, re - 1.3, re + 1.6);
      Eq.transfert(v ? .8 : 1.2, y, 'ac', 'eau', k, r, a, { qa: [0, -1], qb: [0, 1], na: ['CH₃COOH', 'CH₃COO⁻'], nb: ['H₂O', 'H₃O⁺'], c: [AB.A, INK], loin: v ? 3.2 : 4.2, size: v ? .5 : .6, bas: 2.45 });
      const P = eqn('CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺', 0, v ? 2.6 : 2.45, v ? .5 : .74, a * tot(t, d)); Eq.pont(P, 'CH₃COOH', 'CH₃COO⁻', v ? 1.5 : 1.05, AB.A, a * tot(t, pa), _('paire conjuguée', 'conjugate pair'), ROUGE, v ? .46 : .5); const q = a * vu(t, re, pa - .4); if (q > 0) lab(_('acétate : base', 'acetate: base'), v ? 0 : 0, v ? 4.3 : 3.45, q, BLEU, .5);
    },

    5(t) {
      const v = D.v, a = sc(t, SC[5].t0), pr = at(5, 0, 'proton'), p1 = at(5, 1, 'pa'), p2 = at(5, 2, 'pb'), r = v ? .82 : 1.0, y = v ? -2.9 : -2.0, k = t < dbt(5, 1) - .2 ? pas(t, pr - 1.2, pr + 1.6) * 0 : pas(t, dbt(5, 1) - .2, dbt(5, 2) + 1.4);
      Eq.transfert(0, y, 'f', 'nh3', k, r, a, { qa: [0, -1], qb: [0, 1], loin: v ? 3.2 : 4.6, size: .6 }); const P = eqn('HF + NH₃ ⇌ F⁻ + NH₄⁺', 0, v ? 2.4 : 1.8, v ? .74 : .96, a); Eq.pont(P, 'HF', 'F⁻', 1.4, AB.A, a * tot(t, p1), _('paire 1', 'pair 1'), ROUGE, .5); Eq.pont(P, 'NH₃', 'NH₄⁺', -1.4, AB.B, a * tot(t, p2), _('paire 2', 'pair 2'), BLEU, .5);
      const q = a * tot(t, pr) * (1 - seg(t, dbt(5, 1) - .4, dbt(5, 1))); if (q > 0) { const h = (v ? 3.2 : 4.6) * r; D.ring(-h + 1.2 * r, y, r * .85, q, AB.P, .1); }
    },

    6(t) {
      const v = D.v, a = sc(t, SC[6].t0), ba = at(6, 0, 'base'), ac = at(6, 1, 'acide'), am = at(6, 2, 'ampho'), hc = at(6, 3, 'hco'), r = v ? .68 : .82, X = v ? 0 : 5.1, Y1 = v ? 3.8 : 1.6, Y2 = v ? .2 : 1.6, b1 = dbt(6, 1);
      Eq.transfert(-X, Y1, 'cl', 'eau', pas(t, SC[6].t0 + .4, ba - .1), r, a, { qa: [0, -1], qb: [0, 1], na: ['HCl', 'Cl⁻'], nb: ['H₂O', 'H₃O⁺'], loin: v ? 3.4 : 3.2, size: v ? .48 : .56, bas: 2.0, c: [INK, AB.B] }); const q = a * seg(t, b1 - .3, b1 + .2); Eq.transfert(X, Y2, 'oh', 'nh3', pas(t, b1 + .3, ac), r, q, { qa: [0, -1], qb: [0, 1], na: ['H₂O', 'OH⁻'], nb: ['NH₃', 'NH₄⁺'], loin: v ? 3.4 : 3.2, size: v ? .48 : .56, bas: 2.0, c: [AB.A, INK] });
      lab(_('l’eau : base', 'water: base'), v ? 0 : -X, v ? 5.0 : 3.5, a * tot(t, ba), BLEU, v ? .42 : .5); lab(_('l’eau : acide', 'water: acid'), v ? 0 : X, v ? 1.55 : 3.5, a * tot(t, ac), ROUGE, v ? .42 : .5);
      const Z = v ? .5 : .66, y3 = v ? -2.6 : -1.7, y4 = v ? -4.3 : -3.1, f = (A, s, y, al) => { if (al < .01) return; const e = v ? 3.8 : 4.8, w = v ? 1.3 : 1.6; D.big(s[0], -e, y, Z, al, { w: 700 }); D.big(s[1], 0, y, Z * 1.1, al, { w: 800, c: AB.P }); D.big(s[2], e, y, Z, al, { w: 700 }); D.ligne([[-w + .2, y], [-e + w - .1, y]], AB.B, .1, al, { fleche: 1 }); D.ligne([[w - .2, y], [e - w + .1, y]], AB.A, .1, al, { fleche: 1 }); D.big('+ H⁺', -e / 2, y + .5, Z * .66, al, { c: AB.B, w: 700 }); D.big('− H⁺', e / 2, y + .5, Z * .66, al, { c: AB.A, w: 700 }); };
      f(0, ['H₃O⁺', 'H₂O', 'OH⁻'], y3, a * tot(t, am)); f(0, ['H₂CO₃', 'HCO₃⁻', 'CO₃²⁻'], y4, a * tot(t, hc));
    },

    7(t) {
      const v = D.v, a = sc(t, SC[7].t0), tr = at(7, 0, 'tous'), pe = at(7, 1, 'peu'), ac = at(7, 1, 'acetate'), fo = at(7, 2, 'fort'), fa = at(7, 2, 'faible'), w = v ? 5.0 : 6.2, h = v ? 4.0 : 4.6, y = v ? 2.4 : -.3, X = v ? [-2.75, 2.75] : [-7.0, 0], r = v ? .40 : .48, b1 = dbt(7, 1);
      const boite = (x, al, N, n, c, nA, k0, ph) => { if (al < .01) return; D.plaque(x, y, w, h, 'rgba(207,232,250,.75)', al, .4); D.cadreFin(x, y, w, h, al, '#8fa3c0', .05); const W = w - 1.6, H = h - 1.6, P = [], q = []; for (let i = 0; i < N; i++) { q.push(n === N ? k0(i) : Eq.q(i, N, n, ph, .5) * k0(i)); P.push(Eq.vol(i, t, W, H, .45)); } for (let i = 0; i < N; i++) P.push(q[i] > .3 ? Eq.vol(i + 30, t, W, H, .5) : null); const E = Eq.ecarte(P, r * 2.7, 7), C = p => [x + cl(p[0], -W / 2 - .1, W / 2 + .1), y + cl(p[1], -H / 2 - .1, H / 2 + .1)];
        for (let i = 0; i < N; i++) { const p = C(E[i]), an = 1.2 + i * 2.1; Eq.ha(p[0], p[1], r, an, 1 - cl(q[i] * 2), al, { c, n: nA[q[i] > .5 ? 1 : 0], ts: nA[1] === '−' ? 1.4 : .8 }); if (E[N + i]) { const z = C(E[N + i]), s = [p[0] + Math.cos(an) * r * 1.3, p[1] + Math.sin(an) * r * 1.3], u = mix(s, z, ez((q[i] - .3) / .7)); Eq.h3o(u[0], u[1], r * .62, i + t * .4, al * cl(q[i] * 3 - .9)); } } };
      const T0 = SC[7].t0; boite(X[0], a, v ? 6 : 7, v ? 6 : 7, '#1fa855', ['HCl', 'Cl⁻'], i => seg(t, T0 + .7 + i * .16, T0 + 1.5 + i * .16)); boite(X[1], a * seg(t, b1 - .4, b1 + .2), v ? 6 : 7, 1, '#7a5230', ['', '−'], () => seg(t, b1 + .3, b1 + 1), Math.max(0, t - b1 - .5) * .45);
      lab('HCl', X[0], y + h / 2 + (v ? .1 : .5), a, ROUGE, .5); lab('CH₃COOH', X[1], y + h / 2 + (v ? .1 : .5), a * seg(t, b1 - .4, b1 + .2), ROUGE, .5); const yb = y - h / 2 - (v ? .75 : .7); lab(_('Cl⁻ : base très faible', 'Cl⁻: very weak base'), X[0], yb, a * tot(t, tr + .8), VERT, v ? .4 : .46); lab(_('CH₃COO⁻ : base plus forte', 'CH₃COO⁻: stronger base'), X[1], yb, a * tot(t, ac), BLEU, v ? .36 : .46);
      const xt = v ? 0 : 7.0, yt = v ? -2.3 : 2.6, q = a * tot(t, fo - .8), L4 = [['HCl', 'Cl⁻'], ['HF', 'F⁻'], ['CH₃COOH', 'CH₃COO⁻'], ['H₂O', 'OH⁻']], dy = v ? .72 : 1.3, e = v ? 1.6 : 1.6, H4 = dy * 3; D.big(_('acide', 'acid'), xt - e, yt + (v ? .75 : 1.0), v ? .42 : .48, q, { w: 700, c: AB.A }); D.big('base', xt + e, yt + (v ? .75 : 1.0), v ? .42 : .48, q, { w: 700, c: AB.B }); L4.forEach(([A, B], i) => { D.big(A, xt - e, yt - i * dy, v ? .42 : .48, q, { w: 650 }); D.big(B, xt + e, yt - i * dy, v ? .42 : .48, q, { w: 650 }); });
      const tri = (x, s, c, m) => { const k = a * tot(t, m); if (k > 0) D.ligne([[x - (s > 0 ? .28 : .04), yt + .3], [x + (s > 0 ? .28 : .04), yt + .3], [x + (s > 0 ? .04 : .28), yt - H4 - .3], [x - (s > 0 ? .04 : .28), yt - H4 - .3]], c, .02, k, { ferme: 1, plein: c }); }; const f = v ? 3.6 : 3.15; tri(xt - f, 1, AB.A, fo); tri(xt + f, -1, AB.B, fa);
    },

    bilan(t) {
      const v = D.v, a = sc(t, SC.bilan.t0), d = at('bilan', 0, 'donne'), p = at('bilan', 0, 'prend'), u = at('bilan', 1, 'un'), de = at('bilan', 2, 'deux'), Y = i => v ? 3.7 - i * 3.7 : 2.35 - i * 2.45, w = v ? 10.4 : 18, h = v ? 3.3 : 2.15, Z = v ? .54 : .7, M = [d, u, de]; [OR, ROUGE, BLEU].forEach((b, i) => D.plaque(0, Y(i), w, h, b, a * L(.3, .85, tot(t, M[i])), .3));
      const X = v ? 0 : 4.6, dy = v ? .75 : 0; D.mots([[_('acide', 'acid'), AB.A, 800], [_(' : donne H⁺', ': gives H⁺'), INK, 700]], -X, Y(0) + dy, Z, a * tot(t, d)); D.mots([['base', AB.B, 800], [_(' : prend H⁺', ': takes H⁺'), INK, 700]], X, Y(0) - dy, Z, a * tot(t, p));
      const q = a * tot(t, u); D.mots([['CH₃COOH', AB.A, 750], ['   −  H⁺   =   ', INK, 700], ['CH₃COO⁻', AB.B, 750]], 0, Y(1), Z * (v ? .92 : 1.1), q); D.mots([['H₃O⁺', INK, 700], ['   ←   ', AB.B, 800], ['H₂O', AB.P, 800], ['   →   ', AB.A, 800], ['OH⁻', INK, 700]], 0, Y(2), Z * 1.1, a * tot(t, de));
    }
  };
}
