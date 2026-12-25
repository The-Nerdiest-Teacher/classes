/* ethane -> ethene + H₂, atom by atom */
const CHN = {
  av: Ch.pose(Org.chaine(2), { ry: .35 }), ap: Ch.ensemble(Ch.pose(Org.chaine(2, { double: 1 }), { ry: .35 }), Ch.pose('dihydrogene', { dy: 1.75, dx: 2.3 })), carte: [0, 1, 2, 3, 5, 6, 4, 7],
  noms: [['méthane', 'methane'], ['éthane', 'ethane'], ['propane', 'propane'], ['butane', 'butane'], ['pentane', 'pentane'], ['hexane', 'hexane']], brut: ['CH₄', 'C₂H₆', 'C₃H₈', 'C₄H₁₀', 'C₅H₁₂', 'C₆H₁₄'],
  /* a line of 6 carbons that closes into a ring: k from 0 to 1 */
  boucle(k, p) { const P = [[0, 0]]; let a = L(-.52, 0, k), x = 0, y = 0; for (let i = 0; i < 5; i++) { x += p * Math.cos(a); y += p * Math.sin(a); P.push([x, y]); a += i % 2 ? L(-1.047, 1.047, k) : 1.047; } const m = [0, 1].map(e => P.reduce((s, q) => s + q[e], 0) / 6); return P.map(q => [q[0] - m[0], q[1] - m[1]]); }
};

function creerFilm({ at, SC, _, LG }) {
  const m = (s, i, ...n) => Object.fromEntries(n.map(q => [q, at(s, i, q)])), T = {
    0: { ...m(0, 0, 'briquet', 'essence', 'bougie'), ...m(0, 1, 'hydro'), ...m(0, 2, 'longueur') }, 1: { ...m(1, 0, 'quatre'), ...m(1, 1, 'methane', 'angle'), ...m(1, 2, 'autre', 'encore') },
    2: { ...m(2, 0, 'ethane', 'propane'), ...m(2, 1, 'butane', 'pentane', 'hexane'), ...m(2, 2, 'alcane', 'formule'), ...m(2, 3, 'sature') }, 3: { ...m(3, 0, 'dev'), ...m(3, 1, 'semi'), ...m(3, 2, 'sq', 'coin', 'bout'), ...m(3, 3, 'compte') },
    4: { ...m(4, 0, 'double'), ...m(4, 1, 'alcene', 'f2'), ...m(4, 2, 'tourne', 'bloque'), ...m(4, 3, 'triple', 'alcyne', 'droite') }, 5: { ...m(5, 0, 'ferme'), ...m(5, 1, 'cyclo', 'chaise'), ...m(5, 2, 'benzene', 'plat'), ...m(5, 3, 'aroma') },
    6: { ...m(6, 0, 'longueur', 'london'), ...m(6, 1, 'chauffe'), ...m(6, 2, 'gaz', 'liquide', 'solide'), ...m(6, 3, 'tour', 'haut', 'bas') }, b: { ...m('bilan', 0, 'ane', 'ene', 'yne'), ...m('bilan', 1, 'long', 'monte') }
  };
  const { vu, scene, lab } = Org, dbt = (n, i = 0) => SC[n].beats[i].t0, R = Org.ROUGE, B = Org.BLEU, V = Org.VERT, O = '#ffd9b8';
  const objet = {
    briquet(x, y, z, t, al) { Ch.flamme(x + .05 * z, y + .78 * z, 1.0 * z, t, al); D.plaque(x, y - .35 * z, .95 * z, 1.7 * z, '#2f8f86', al, .14 * z); D.plaque(x - .25 * z, y - .35 * z, .12 * z, 1.4 * z, 'rgba(255,255,255,.35)', al, .05 * z); D.plaque(x, y + .62 * z, .95 * z, .3 * z, '#c3cbda', al, .05 * z); D.ball('#6d7690', x + .28 * z, y + .72 * z, .17 * z, al, ''); },
    essence(x, y, z, t, al) { D.pic('ombre', x + .1, y - 1.15 * z, 3 * z, al * .4, 0, .25); D.ligne([[x - .1 * z, y + .75 * z], [x - .1 * z, y + 1.12 * z], [x + .62 * z, y + 1.12 * z], [x + .62 * z, y + .75 * z]], '#a3281d', .2 * z, al); D.ligne([[x - .75 * z, y + .6 * z], [x - 1.1 * z, y + 1.15 * z]], '#e9ecf3', .24 * z, al); D.plaque(x, y - .2 * z, 1.9 * z, 1.9 * z, '#d8392b', al, .2 * z); D.ligne([[x - .6 * z, y + .4 * z], [x + .6 * z, y - .8 * z]], '#b32c20', .14 * z, al); D.ligne([[x + .6 * z, y + .4 * z], [x - .6 * z, y - .8 * z]], '#b32c20', .14 * z, al); },
    bougie(x, y, z, t, al) { D.pic('ombre', x + .1, y - 1.2 * z, 2.2 * z, al * .4, 0, .25); Ch.flamme(x, y + .72 * z, 1.0 * z, t, al); D.ligne([[x, y + .5 * z], [x, y + .85 * z]], '#2b2f3f', .07 * z, al); D.plaque(x, y - .35 * z, .95 * z, 1.8 * z, '#f6e7bd', al, .1 * z); D.plaque(x - .28 * z, y - .35 * z, .12 * z, 1.6 * z, 'rgba(255,255,255,.7)', al, .05 * z); D.plaque(x + .22 * z, y + .25 * z, .16 * z, .7 * z, '#ecd79c', al, .08 * z); }
  };

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, a = scene(t, s), X = v ? -4.2 : -8.4, x0 = v ? 1.2 : 1.6, Y = v ? [3.7, .1, -3.6] : [2.45, 0, -2.6], z = v ? 1.05 : .86, N = ['briquet', 'essence', 'bougie'], q = seg(t, T[0].hydro - .5, T[0].hydro + .1), l = seg(t, T[0].longueur - .4, T[0].longueur + .2);
      N.forEach((n, i) => {
        const k = seg(t, T[0][n] - .4, T[0][n] + .1); objet[n](X, Y[i], z * (.85 + .15 * pop(k)), t, a * Math.max(.2, k)); const w = v ? .62 : .74, u = seg(t, T[0][n] + .1, T[0][n] + .9) * a;
        if (i < 2) Ch.mol3(Org.chaine([4, 8][i]), v ? [-.7, 1.4][i] : [-3.4, -.55][i], Y[i], { z: w, ry: .3 * Math.sin(t * .6 + i), rx: .12 * Math.sin(t * .8), al: u, lettres: q > .5 ? undefined : false });
        else Org.zig(25, v ? 1.35 : 2.45, Y[i], { p: v ? .30 : .55, t, souple: .5, al: u, w: v ? .24 : .34 });
        lab([4, 8, 25][i] + _(' carbones', ' carbons'), v ? 1.3 : [2.2, 6.9, 7.4][i], Y[i] + (v ? -1.45 : i < 2 ? 0 : 1.0), a * l, [B, V, O][i], .46);
      });
      if (!v) { D.ball('C', 6.9, 2.2, .46, a * q, 'C'); D.ball('H', 7.95, 2.2, .36, a * q, 'H'); } lab(_('hydrocarbures', 'hydrocarbons'), v ? 3 : 7.4, v ? 5.2 : 3.4, a * q, '#ffe6b8', .5);
    },

    1(t) {
      const v = D.v, s = SC[1].t0, b1 = dbt(1, 1), b2 = dbt(1, 2), a = scene(t, s, b1), c = scene(t, b1, b2), d = scene(t, b2), q = seg(t, T[1].quatre - .5, T[1].quatre + .2);
      if (a > 0) {                                                                                  // a carbon and its four electrons
        const x = 0, y = v ? .8 : .4, r = v ? 1.5 : 1.45; D.shade(x, y, r, a); D.ball('C', x, y, r, a, 'C'); for (let i = 0; i < 4; i++) { const w = Math.PI / 4 + i * Math.PI / 2, e = seg(t, s + .5 + i * .2, s + .9 + i * .2), p = [x + Math.cos(w) * L(r * 1.35, r * 1.35, q), y + Math.sin(w) * r * 1.35], z = [x + Math.cos(w) * r * 2.1, y + Math.sin(w) * r * 2.1]; if (q > 0) D.bond([x + Math.cos(w) * r * .98, y + Math.sin(w) * r * .98], mix(p, z, q), 1, a * q, .3); if (q < 1) D.electron(...p, a * e * (1 - q), 1.3); Org.num([x + Math.cos(w) * r * 2.35, y + Math.sin(w) * r * 2.35], i + 1, a * seg(t, T[1].quatre - .1 + i * .13, T[1].quatre + .2 + i * .13), PINK, .36); }
        lab(q > .5 ? _('4 liaisons', '4 bonds') : _('4 électrons à partager', '4 electrons to share'), 0, v ? -4.3 : -3.6, a * seg(t, s + 1.0, s + 1.4), '#ffffff', .52);
      }
      if (c > 0) {
        const k = seg(t, b1 + .1, T[1].methane + .7), z = v ? 2.1 : 2.2, y = v ? .4 : .2, tr = t * .5; const P = Ch.mol3({ ...MOL.methane, a: MOL.methane.a.map(([n, ...p], i) => i ? [n, ...p.map(w => w * L(.55, 1, k))] : [n, ...p]) }, 0, y, { z, ry: .5 + .35 * Math.sin(tr), rx: .12, al: c });
        const e = seg(t, T[1].angle - .7, T[1].angle - .2); if (e > 0) { const o = P[0], h = [1, 2].map(i => { const l = Math.hypot(P[i].x - o.x, P[i].y - o.y); return Math.atan2(P[i].y - o.y, P[i].x - o.x); }); let [p, q] = h; if (q - p > Math.PI) q -= 6.2832; if (p - q > Math.PI) q += 6.2832; const rr = 1.45; D.ligne(Array.from({ length: 25 }, (_, i) => { const w = L(p, q, i / 24 * e); return [o.x + rr * Math.cos(w), o.y + rr * Math.sin(w)]; }), PINK, .1, c); const w = (p + q) / 2; lab(_('109,5°', '109.5°'), o.x + 2.6 * Math.cos(w), o.y + 2.6 * Math.sin(w), c * seg(t, T[1].angle - .2, T[1].angle + .2), '#ffc9e0', .56); }
        lab(_('méthane, CH₄', 'methane, CH₄'), 0, v ? -4.3 : -3.55, c, '#ffffff', .52);
      }
      if (d > 0) {
        const k = seg(t, T[1].autre - .4, T[1].autre + .2), e = seg(t, T[1].encore - .4, T[1].encore + .2), L_ = seg(t, T[1].encore + .9, T[1].encore + 2), z = v ? 1.35 : 1.75, y = v ? .5 : .3, tour = .3 * Math.sin(t * .8);
        for (const [n, al] of [[1, 1 - k], [2, k * (1 - e)], [3, e * (1 - L_)]]) if (al > .01) Ch.mol3(n === 1 ? Org.chaine(1) : Org.chaine(n), 0, y, { z, ry: tour, al: d * al }); if (L_ > 0) Ch.mol3(Org.chaine(v ? 6 : 9), 0, y, { z: v ? 1.02 : 1.35, ry: tour, al: d * L_ });
        lab(_('et ainsi de suite', 'and so on'), 0, v ? -3.6 : -3.4, d * L_, '#ffffff', .5);
      }
    },

    2(t) {
      const v = D.v, s = SC[2].t0, b2 = dbt(2, 2), b3 = dbt(2, 3), a = scene(t, s), M = [s, T[2].ethane - .25, T[2].propane - .25, T[2].butane - .25, T[2].pentane - .25, T[2].hexane - .25]; let n = 0; M.forEach((m, i) => { if (t >= m) n = i; }); const k = seg(t, M[n], M[n] + .45), x = v ? 0 : -3.3, y = v ? 2.9 : .55, z = v ? .98 : 1.15, r = .22 * Math.sin(t * .7);
      const F = seg(t, T[2].formule - .3, T[2].formule + .3), S = seg(t, b3 - .1, b3 + .3); if (n && k < 1) Ch.mol3(Org.chaine(n), x, y, { z, ry: r, al: a * (1 - k) }); const M_ = Org.chaine(n + 1), P = Ch.mol3(M_, x, y, { z, ry: r, al: a * (n ? k : 1), marque: n && t < b2 ? [[n, ...Org.hde(M_, n).slice(1)], GOLD, .6 * (1 - seg(t, M[n] + .8, M[n] + 1.3))] : F > 0 ? [[Org.hde(M_, 0)[0], Org.hde(M_, n)[0]], '#ff9ec7', .9 * F * (1 - S)] : null });
      if (n) lab('+ CH₂', P[n].x, y + (v ? 2.1 : 2.5), a * vu(t, M[n], M[n] + 1.2) * (t < b2 ? 1 : 0), '#ffe08a', .48);
      if (F > 0) { lab(_('2 par carbone', '2 for each carbon'), x, y + (v ? 2.1 : 2.6), a * F * (1 - S), '#ffffff', .46); lab(_('+ 2 aux bouts', '+ 2 at the ends'), x, y - (v ? 1.95 : 2.3), a * F * (1 - S), '#ffc9e0', .46); }
      if (S > 0) { const u = mod((t - b3) / 1.9, 1), h = [x + L(v ? 4.6 : 5.6, v ? .4 : .5, u < .5 ? seg(u, 0, .5) : 1 - seg(u, .5, 1)), y + (v ? 2.15 : 2.6) + .2 * Math.sin(u * 6)]; D.ball('H', h[0], h[1], .33 * z, a * S * bump(u, -.05, 1.05), 'H'); if (u > .42 && u < .72) D.croix(h[0] - .1, h[1] - .1, .35, a * S * bump(u, .42, .72)); lab(_('saturé', 'saturated'), x, y - (v ? 1.95 : 2.3), a * seg(t, T[2].sature - .1, T[2].sature + .3), '#ffe6b8', .54); }
      const X = v ? 0 : 7.5, Y0 = v ? -.1 : 3.1, dy = v ? .76 : 1.02; CHN.noms.forEach((q, i) => { const e = seg(t, M[i] - .05, M[i] + .3) * a, on = i === n && t < b2 + .3; if (on) D.plaque(X, Y0 - i * dy, v ? 7.4 : 5.6, dy * .9, '#ffe9b0', e, .15); D.big(_(...q), X - (v ? 3.2 : 2.5), Y0 - i * dy, v ? .5 : .52, e, { al: 'left', w: 650 }); D.big(CHN.brut[i], X + (v ? 3.2 : 2.5), Y0 - i * dy, v ? .5 : .52, e, { al: 'right', w: 650 }); });
      if (F > 0) { D.plaque(X, Y0 - 6 * dy - .12, v ? 7.4 : 5.6, dy, '#cbd8ff', a * F, .15); D.big(_('n carbones', 'n carbons'), X - (v ? 3.2 : 2.5), Y0 - 6 * dy - .12, v ? .46 : .48, a * F, { al: 'left', w: 650 }); D.big('C~n~H~2n+2~', X + (v ? 3.2 : 2.5), Y0 - 6 * dy - .12, v ? .54 : .58, a * F, { al: 'right' }); }
    },

    3(t) {
      const v = D.v, s = SC[3].t0, b1 = dbt(3, 1), b2 = dbt(3, 2), b3 = dbt(3, 3), a = scene(t, s), k1 = seg(t, b1 - .3, b1 + .4), k2 = seg(t, b2 - .2, b2 + .5), y1 = L(v ? .6 : .3, v ? 2.75 : 2.0, k1), y2 = v ? -.75 : -.72, y3 = v ? -3.75 : -2.75, x = v ? 0 : 1.1, p = v ? .74 : .82;
      const P = Ch.plan(['  H H H H H  ', '  | | | | |  ', 'H-C-C-C-C-C-H', '  | | | | |  ', '  H H H H H  '], x, y1, { p, al: a, size: p * .8, fond: k1 > 0 && t < b2 + .3 ? [[[0, 6, 12], O], [[1, 7, 13], V], [[2, 8, 14], O], [[3, 9, 15], V], [[4, 10, 16], O]].map(([G]) => [G, '#dfe7fb']) : null });
      const g = v ? .82 : .92, w = ['CH₃', 'CH₂', 'CH₂', 'CH₂', 'CH₃'], sx = v ? 2.05 : 2.35; w.forEach((q, i) => { const e = seg(t, T[3].semi - .5 + i * .12, T[3].semi - .1 + i * .12) * a, X = x + (i - 2) * sx; D.big(q, X, y2, v ? .62 : .74, e, { w: 650 }); if (i) D.ligne([[X - sx * .64, y2], [X - sx * .38, y2]], INK, .08, e); });
      const S = Ch.topo('pentane', x, y3, { z: v ? 1.75 : 1.9, al: a * k2, k: seg(t, T[3].sq - .4, T[3].sq + .8), w: .1 }), c = seg(t, T[3].coin - .3, T[3].coin + .1), b = seg(t, T[3].bout - .3, T[3].bout + .1), h = seg(t, b3, b3 + .4);
      if (k2 > 0) S.forEach((q, i) => { const bout = i === 0 || i === 4, e = bout ? b : c; D.ball_(q, .22, bout ? '#c9187a' : '#1f55e0', a * e); if (h > 0) { const haut = q[1] > y3; lab(bout ? '3 H' : '2 H', q[0], q[1] + (haut ? .66 : -.66), a * seg(t, T[3].compte - .3 + i * .15, T[3].compte + .1 + i * .15), bout ? '#ffc9e0' : B, .42); } });
      if (!v) { [[_('développée', 'complete'), y1, seg(t, T[3].dev - .1, T[3].dev + .3)], [_('semi-développée', 'condensed'), y2, seg(t, T[3].semi - .1, T[3].semi + .3)], [_('squelettique', 'skeletal'), y3, seg(t, T[3].sq - .1, T[3].sq + .3)]].forEach(([n, y, e]) => lab(n, -8.4, y, a * e, '#ffffff', .48)); } else { [[_('développée', 'complete'), y1 + 2.2, seg(t, T[3].dev - .1, T[3].dev + .3)], [_('semi-développée', 'condensed'), y2 + .95, seg(t, T[3].semi - .1, T[3].semi + .3)], [_('squelettique', 'skeletal'), y3 + 1.75, seg(t, T[3].sq - .1, T[3].sq + .3)]].forEach(([n, y, e]) => lab(n, -3.7, y, a * e, '#ffffff', .42)); }
    },

    4(t) {
      const v = D.v, s = SC[4].t0, b2 = dbt(4, 2), b3 = dbt(4, 3), a = scene(t, s, b2), c = scene(t, b2, b3), d = scene(t, b3);
      if (a > 0) {
        const k = seg(t, s + .6, T[4].double + .1), y = v ? .9 : .2, z = v ? 1.55 : 1.65; Ch.reaction(CHN.av, CHN.ap, CHN.carte, k, v ? 0 : -3.2, y - .3, { z, al: a, marque: [[4, 7], GOLD, .8 * (1 - seg(k, .6, 1))] }); lab('H₂', (v ? 0 : -3.2) + 2.3 * z, y - .3 + 1.75 * z - 1.0, a * seg(k, .85, 1), '#ffffff', .46);
        const e = seg(t, T[4].alcene - .3, T[4].alcene + .2), f = seg(t, T[4].f2 - .3, T[4].f2 + .2), X = v ? 0 : 6.1; if (v) { lab(_('éthène, un alcène', 'ethene, an alkene'), 0, -3.0, a * e, O, .5); D.big('C₂H₆  →  C₂H₄', 0, -4.1, .6, a * e * (1 - f), { w: 650 }); D.big('C~n~H~2n~', 0, -4.2, .85, a * f); } else { lab(_('éthane', 'ethane'), X, 2.7, a, B, .5); D.big('C₂H₆', X, 1.8, .7, a); D.ligne([[X, 1.2], [X, .2]], INK, .08, a * k, { fleche: 1 }); lab('− 2 H', X + 1.5, .7, a * k, '#ffe08a', .44); lab(_('éthène, un alcène', 'ethene, an alkene'), X, -.4, a * e, O, .5); D.big('C₂H₄', X, -1.35, .7, a * e); D.big('C~n~H~2n~', X, -2.9, .95, a * f); }
      }
      if (c > 0) {
        const x = v ? 0 : 5.2, y = v ? 2.9 : .4, z = v ? 1.15 : 1.6, A = Org.chaine(2), E = Org.chaine(2, { double: 1 }), w = (t - T[4].tourne + .4) * 2.2 * seg(t, T[4].tourne - .4, T[4].tourne + .2), q = seg(t, T[4].bloque - .5, T[4].bloque), f = .32 * Math.sin((t - T[4].bloque) * 7) * q * (.35 + .65 * Math.exp(-Math.max(0, t - T[4].bloque) * .5));
        Ch.mol3(Org.tord(A, 0, 1, [5, 6, 7], w), -x, y, { z, ry: .35, rx: .15, al: c }); lab(_('simple : ça tourne', 'single: it turns'), -x, y - (v ? 2.2 : 3.3), c * seg(t, T[4].tourne - .2, T[4].tourne + .2), V, .5); const Y = v ? -2.2 : y; Ch.mol3(Org.tord(E, 0, 1, Org.hde(E, 1), f), x, Y, { z, ry: .35, rx: .35, al: c }); lab(_('double : bloqué', 'double: locked'), x, Y - (v ? 2.2 : 3.3), c * seg(t, T[4].bloque - .2, T[4].bloque + .2), R, .5);
        const g = (X, Y, al, sens) => { const P = Array.from({ length: 22 }, (_, i) => { const w = -1.2 + i / 21 * 4.4; return [X + .34 * Math.cos(w), Y + .85 * Math.sin(w)]; }); D.ligne(P, PINK, .1, al, { fleche: 1 }); }; g(-x + z * 1.95, y + .45, c * seg(t, T[4].tourne - .2, T[4].tourne + .2)); if (q > 0) { g(x + z * 1.95, Y + .45, c * q * .5); D.croix(x + z * 1.95, Y + .45, .5, c * q); }
      }
      if (d > 0) {
        const x = 0, y = v ? 1.2 : .7, z = v ? 1.9 : 2.5, e = seg(t, T[4].alcyne - .3, T[4].alcyne + .2), f = seg(t, T[4].droite - .5, T[4].droite + .1), P = Ch.mol3('ethyne', x, y, { z, ry: .12 * Math.sin(t), al: d }), l = Math.max(...P.map(q => q.x)) + .6; D.ligne([[-l - .6, y - 1.35], [l + .6, y - 1.35]], PINK, .09, d * f, { tirets: 1 }); lab('180°', 0, y - 1.35, d * f, '#ffc9e0', .5);
        lab(_('éthyne, un alcyne', 'ethyne, an alkyne'), v ? 0 : -3, v ? -2.4 : -2.4, d * e, R, .54); D.big('C₂H₂', v ? -2.4 : 2.7, v ? -3.7 : -2.4, .7, d * e); D.big('C~n~H~2n−2~', v ? 2 : 6.2, v ? -3.7 : -2.4, .85, d * e);
      }
    },

    5(t) {
      const v = D.v, s = SC[5].t0, b1 = dbt(5, 1), b2 = dbt(5, 2), b3 = dbt(5, 3), a = scene(t, s, b1), c = scene(t, b1, b2), d = scene(t, b2, b3), e = scene(t, b3);
      if (a > 0) {
        const k = seg(t, T[5].ferme - .9, T[5].ferme + .9), p = v ? 1.75 : 2.1, P = CHN.boucle(k, p).map(q => [q[0], q[1] + (v ? .4 : .2)]), h = seg(t, T[5].ferme + .2, T[5].ferme + 1.2); for (let i = 0; i < 5; i++) D.bond(P[i], P[i + 1], 1, a, .24); D.bond(P[5], P[0], 1, a * seg(k, .9, 1), .24); P.forEach((q, i) => D.ball('C', q[0], q[1], .56, a, 'C'));
        [[0, -1], [5, 1]].forEach(([i, s_]) => { const q = P[i], w = [q[0] + s_ * L(1.05, v ? 1.4 : 3.4, h), q[1] + L(-.4, v ? 2.6 : 1.6, h)]; if (h < .4) D.bond(q, w, 1, a * (1 - seg(h, 0, .3)), .16); D.ball('H', w[0], w[1], .38, a * (1 - seg(t, T[5].ferme + 2.4, T[5].ferme + 3)), 'H'); }); lab(_('− 2 H', '− 2 H'), v ? 0 : 6.6, v ? 4.7 : 3.0, a * seg(h, .7, 1), '#ffe08a', .54); lab(k > .9 ? _('un cycle', 'a ring') : _('6 carbones en chaîne', 'chain of 6 carbons'), 0, v ? -3.9 : -3.6, a, '#ffffff', .5);
      }
      if (c > 0) {
        const f = seg(t, T[5].chaise - .6, T[5].chaise + .1), z = v ? 1.25 : 1.4, y = v ? 2.3 : .5, x = v ? 0 : L(0, -3.8, f), P = Ch.mol3('cyclohexane', x, y, { z, ry: .4 * Math.sin(t * .6) * (1 - f), rx: L(.35, 1.38, f), rz: .0, al: c }); lab(_('cyclohexane, C₆H₁₂', 'cyclohexane, C₆H₁₂'), x, v ? -1.4 : -3.5, c * seg(t, T[5].cyclo - .2, T[5].cyclo + .2), B, .5);
        const X = v ? 0 : 5.4, Y = v ? -4.0 : -.2, w = v ? .55 : 1.05; if (f > 0) { const Q = [[-2.9, -.4], [-1.5, -.4], [.9, -.4], [2.6, 1.5]].map(q => [X + q[0] * w, Y + q[1] * w]); D.ligne([[X - 2.9 * w, Y - 1.1 * w], [X - 1.5 * w, Y - .4 * w]], '#d97a2a', .3 * w, c * f); D.ligne([Q[1], Q[2], Q[3]], '#d97a2a', .3 * w, c * f); for (const [p, q] of [[-1.1, -1.7], [.6, -1.7]]) D.ligne([[X + p * w, Y - .5 * w], [X + p * w, Y + q * w]], '#8a5a34', .16 * w, c * f); lab(_('la forme « chaise »', 'the “chair” shape'), X, v ? Y + 1.5 : Y + 2.9, c * f, '#ffffff', .46); }
      }
      if (d > 0) {
        const f = seg(t, T[5].plat - .5, T[5].plat + .3), z = v ? 1.25 : 1.4, y = v ? 2.3 : .3, x = v ? 0 : -4.6, rx = L(1.35, .32 - Math.PI / 2 * 0, f); const M = MOL.benzene, plan = Math.max(...M.a.map(q => Math.abs(q[3]))) < .05;
        Ch.mol3('benzene', x, y, { z, rx: L(0, 1.32, f), ry: .15 * Math.sin(t * .7), al: d }); const el_ = Array.from({ length: 61 }, (_, i) => i / 60 * 6.2832); for (const h of [.35, -.35]) D.ligne(el_.map(w => [x + 1.35 * z * Math.cos(w), y + 1.35 * z * Math.sin(w) * L(1, Math.cos(1.32), f) + h * z * f]), '#7a4fd6', .16, d * .55 * f); for (let i = 0; i < 6; i++) { const w = t * 1.1 + i * 1.0472, h = i % 2 ? .35 : -.35; D.electron(x + 1.35 * z * Math.cos(w), y + 1.35 * z * Math.sin(w) * L(1, Math.cos(1.32), f) + h * z * f, d * seg(t, T[5].plat + .2, T[5].plat + .7), .9); }
        const X = v ? 0 : 5.4, Y = v ? -2.9 : .3, q = seg(t, T[5].benzene + .2, T[5].benzene + .8), Z = v ? 1.05 : 1.5; Ch.topo('benzene', X - (v ? 2.3 : 2.6), Y, { z: Z, al: d * q }); D.big('↔', X, Y, .8, d * q * 0); const H = Array.from({ length: 7 }, (_, i) => [X + (v ? 2.3 : 2.6) + Z * Math.cos(Math.PI / 6 + i * Math.PI / 3), Y + Z * Math.sin(Math.PI / 6 + i * Math.PI / 3)]); D.ligne(H, INK, .1, d * q); D.ligne(el_.map(w => [X + (v ? 2.3 : 2.6) + Z * .6 * Math.cos(w), Y + Z * .6 * Math.sin(w)]), INK, .09, d * q); D.big(_('ou', 'or'), X, Y, .5, d * q, { w: 600 }); lab(_('benzène, C₆H₆', 'benzene, C₆H₆'), v ? 0 : X, v ? -4.7 : -3.0, d * q, V, .5);
      }
      if (e > 0) { const L_ = [['toluene', _('toluène', 'toluene'), _('solvant', 'solvent')], ['vanilline', _('vanilline', 'vanillin'), _('vanille', 'vanilla')], ['aspirine', _('aspirine', 'aspirin'), _('médicament', 'medicine')]]; L_.forEach(([n, a_, b_], i) => { const M = MOL[n], A = M.b.filter(q => q[0] < M.f.length && q[1] < M.f.length), nb = {}; A.forEach(([p, q]) => { (nb[p] = nb[p] || []).push(q); (nb[q] = nb[q] || []).push(p); }); let an = M.f.map((_, j) => j); for (let g = 0; g < 20; g++) an = an.filter(j => nb[j].filter(q => an.includes(q)).length > 1); const k = seg(t, b3 + .2 + i * .5, b3 + .7 + i * .5), x = v ? -1.6 : (i - 1) * 7.0, y = v ? 3.8 - i * 3.75 : .7, l = seg(t, T[5].aroma - .4, T[5].aroma + .1); Ch.topo(n, x, y, { z: v ? .92 : 1.15, al: e * k, fond: l > 0 ? [[an, melange('#e9effa', '#bfe8cc', l)]] : null }); lab(a_, v ? 3.6 : x, v ? y : -3.0, e * k, '#ffffff', .48); }); }
    },

    6(t) {
      const v = D.v, s = SC[6].t0, b1 = dbt(6, 1), b2 = dbt(6, 2), b3 = dbt(6, 3), a = scene(t, s, b2), c = scene(t, b2, b3), d = scene(t, b3);
      if (a > 0) {
        const h = seg(t, T[6].chauffe - .3, T[6].chauffe + 1.8), l = seg(t, T[6].longueur - .7, T[6].longueur + .5), temp = L(.08, .92, seg(t, b1, T[6].chauffe + 3.2)); const paire = (n, X, Y, sep, nom, bg) => { const p = v ? .56 : .66, e = L(.95, v ? 2.5 : 3.0, sep), j = .05 * (1 + 3 * temp * seg(t, b1, b1 + .5)); for (const q of [1, -1]) Org.zig(n, X + .04 * Math.sin(t * 9 + q) * temp, Y + q * (e / 2) + j * Math.sin(t * 8 * (q > 0 ? 1 : 1.2)), { p, w: .36, a: q * .12 * sep, al: a }); const N = n - 1; for (let i = 0; i < N; i++) D.ligne([[X + (i - (N - 1) / 2) * p, Y + .28], [X + (i - (N - 1) / 2) * p, Y - .28]], PINK, .07, a * cl(l * N - i) * (1 - seg(sep, 0, .4)), { tirets: 1 }); lab(nom, X, Y - (v ? 2.15 : 2.4), a, bg, .46); };
        const x = v ? 0 : 4.9; paire(4, v ? 0 : -6.9, v ? 3.1 : .7, seg(temp, .25, .45), _('butane : bout à −1 °C', 'butane: boils at −1 °C'), B); paire(v ? 10 : 11, v ? 0 : 2.0, v ? -1.7 : .7, seg(temp, .80, .98), v ? _('décane : 174 °C', 'decane: 174 °C') : _('undécane : bout à 196 °C', 'undecane: boils at 196 °C'), V); Ch.thermometre(v ? 5.0 : 9.0, v ? -4.6 : -2.9, v ? 8.4 : 5.8, temp, { al: a * seg(t, b1 - .3, b1 + .2) }); lab(_('forces de London', 'London forces'), v ? -1 : -1.9, v ? 5.2 : 3.6, a * seg(t, T[6].london - .1, T[6].london + .3) * (1 - seg(t, b1, b1 + .4)), '#ffc9e0', .5);
      }
      if (c > 0) {
        const N = [[4, _('butane|gaz', 'butane|gas'), B, T[6].gaz], [8, _('octane|liquide', 'octane|liquid'), V, T[6].liquide], [22, _('cire|solide', 'wax|solid'), O, T[6].solide]]; N.forEach(([n, nom, bg, m], i) => {
          const k = seg(t, m - .6, m - .1) * c, X = v ? -1.9 : (i - 1) * 6.9, Y = v ? 3.8 - i * 3.75 : .7, w = v ? 6.4 : 5.8, hh = v ? 3.2 : 4.6; D.plaque(X, Y, w, hh, 'rgba(255,255,255,.65)', k, .2); D.coupe(() => D.rr(D.X(X - w / 2), D.Y(Y + hh / 2), w * D.u, hh * D.u, .2 * D.u), () => {
            if (i === 0) for (let j = 0; j < 6; j++) { const p = Ch.vol(j, t, w - 1.3, hh - .8, 1.5); Org.zig(4, X + p[0], Y + p[1], { p: .30, a: j + t * (.8 + .3 * hasard(j)), al: k, c: '#2f50d8' }); }
            if (i === 1) for (let j = 0; j < 24; j++) { const p = Ch.errer(j, t, .32), r = Math.floor(j / 3); Org.zig(8, X + (j % 3 - 1) * 2.15 + (r % 2) * .6 - .3 + p[0], Y - hh / 2 + .28 + r * hh * .072 + p[1] * .5, { p: .23, a: (hasard(j) - .5) * .7 + .25 * Math.sin(t * .8 + j), al: k, c: '#1f8a55' }); }
            if (i === 2) for (let j = 0; j < 9; j++) Org.zig(22, X, Y - hh / 2 + .3 + j * hh * .078, { p: w / 24.5, w: .17, al: k, c: '#b4691f', t: t * 1.6, souple: .12, i: j });
          }); D.cadreFin(X, Y, w, hh, k); lab(nom, v ? 3.6 : X, v ? Y : Y - 3.25, k * seg(t, m - .2, m + .2), bg, .48); });
        lab('20 °C', v ? 3.6 : 9.1, v ? 5.3 : 3.75, c, '#ffffff', .46);
      }
      if (d > 0) {                                                                                  // the tower: hot at the bottom
        const X = v ? -2.6 : -3.4, W = v ? 3.6 : 4.4, y0 = v ? -4.9 : -3.7, H = v ? 9.8 : 7.3, N = [[2, _('gaz (1 à 4 C)', 'gas (1 to 4 C)'), .92], [6, _('essence (5 à 8 C)', 'gasoline (5 to 8 C)'), .72], [10, _('kérosène, diesel|(8 à 15 C)', 'kerosene, diesel|(8 to 15 C)'), .46], [30, _('bitume (longues chaînes)', 'bitumen (long chains)'), .08]], g = D.g, q = g.createLinearGradient(0, D.Y(y0), 0, D.Y(y0 + H)); q.addColorStop(0, '#ff9d78'); q.addColorStop(.5, '#ffd9b8'); q.addColorStop(1, '#d9e8fb'); g.globalAlpha = d; g.fillStyle = q; D.rr(D.X(X - W / 2), D.Y(y0 + H), W * D.u, H * D.u, .5 * D.u); g.fill(); g.globalAlpha = 1; D.cadreFin(X, y0 + H / 2, W, H, d);
        for (const f of [.24, .60, .83]) for (const s_ of [0, 1]) D.ligne([[X - W / 2 + (s_ ? W * .32 : 0) + .05, y0 + f * H], [X - W / 2 + (s_ ? W : W * .22) - .05, y0 + f * H]], '#7f8dab', .09, d);
        for (let j = 0; j < 22; j++) { const k = j % 4, [n, , f] = N[k], u = mod((t - SC[6].beats[3].t0) * .19 + hasard(j + 2), 1), dep = seg(u, 0, .16), mont = k === 3 ? 0 : seg(u, .16, .62), sort = k === 3 ? seg(u, .3, .9) : seg(u, .66, .95), px = X + (hasard(j * 3) - .5) * (W - 1.6) * (1 - sort), yb = y0 + .14 * H, x = L(L(X - W / 2 - 1.4, px, dep), X + W / 2 + 1.1, sort), y = L(yb, y0 + f * H, k === 3 ? seg(u, .1, .3) : mont) + .1 * Math.sin(t * 3 + j); Org.zig(Math.min(n, 13), x, y, { p: n > 20 ? .15 : .2, w: .15, a: k === 3 ? 0 : Math.sin(t + j) * .6, al: d * bump(u, -.03, 1.0), c: ['#2f50d8', '#c9187a', '#1f8a55', '#3a3f52'][k] }); }
        N.forEach(([, nom, f], k) => { D.arrow(X + W / 2 + .1, y0 + f * H, X + W / 2 + (v ? .8 : 1.3), y0 + f * H, d, INK, .08); const m = k === 0 ? T[6].haut : k === 3 ? T[6].bas : (T[6].haut + T[6].bas) / 2 - .2; D.pill(nom, v ? 3.1 : 3.9, y0 + f * H, { al: d * seg(t, m - .2, m + .2), size: .46, bg: [B, '#ffc9e0', V, Org.GRIS][k] }); });
        const L1 = seg(t, T[6].tour - .2, T[6].tour + .3); if (!v) { lab('25 °C', X - W / 2 - 1.3, y0 + .92 * H, d * L1, '#d9e8fb', .46); lab('350 °C', X - W / 2 - 1.4, y0 + .32 * H, d * L1, '#ff9d78', .46); lab(_('pétrole|chauffé', 'heated|crude oil'), X - W / 2 - 3.6, y0 + .14 * H, d, '#ffffff', .46); } else { lab('25 °C', X, y0 + H - .45, d * L1, '#d9e8fb', .4); lab('350 °C', X, y0 + .33 * H, d * L1, '#ff9d78', .4); }
      }
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, b1 = dbt('bilan', 1), a = scene(t, s, b1), c = scene(t, b1), Q = [[Org.chaine(3), _('alcane', 'alkane'), 'C~n~H~2n+2~', B, T.b.ane], [Org.chaine(3, { double: 1 }), _('alcène', 'alkene'), 'C~n~H~2n~', O, T.b.ene], ['propyne', _('alcyne', 'alkyne'), 'C~n~H~2n−2~', R, T.b.yne]];
      if (a > 0) Q.forEach(([M, n, f, bg, m], i) => { const k = seg(t, m - .5, m), x = v ? -2.3 : (i - 1) * 7.0, y = v ? 3.6 - i * 3.6 : .9; Ch.mol3(M, x, y, { z: v ? 1.0 : 1.35, ry: .3 * Math.sin(t * .8 + i), al: a * Math.max(.15, k) }); lab(n, v ? 3.2 : x, v ? y + .5 : -1.6, a * k, bg, .54); D.big(f, v ? 3.2 : x, v ? y - .65 : -2.8, v ? .62 : .74, a * k); });
      if (c > 0) { const E = [-164, -89, -42, -1, 36, 69, 98, 125, 151, 174], G = D.graphe({ x: v ? .7 : .8, y: v ? .5 : .3, w: v ? 8.6 : 15.5, h: v ? 7.4 : 5.6, xmin: .5, xmax: 10.5, ymin: -200, ymax: 200, xs: v ? [2, 4, 6, 8, 10] : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], ys: [-200, -100, 0, 100, 200], fy: q => (q < 0 ? '−' + -q : q) + ' °C', xt: _('Nombre de carbones', 'Number of carbons'), yt: _('Point d’ébullition', 'Boiling point'), size: .4 }); G.axes(c); const f = L(1, 10, seg(t, b1 + .2, T.b.monte + .5)), P = E.map((e, i) => [i + 1, e]); G.trace(P, '#c9187a', f, c); P.forEach(([x, y]) => x <= f + .05 && G.point(x, y, '#c9187a', c, .17)); const w = G.P(.5, 20); D.ligne([G.P(.5, 20), G.P(10.5, 20)], '#1f55e0', .05, c, { tirets: 1 }); lab(_('température de la pièce', 'room temperature'), G.P(v ? 7.6 : 8.4, 0)[0], G.P(0, 20)[1] - .5, c * seg(t, b1 + .6, b1 + 1), B, .42); }
    }
  };
}

const PLANCHES = {};
