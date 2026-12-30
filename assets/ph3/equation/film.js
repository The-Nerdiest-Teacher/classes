const EOor = '#e86400', EObl = '#1f55e0', EOda = 1.6;
/* a lake and a long dock seen from the water: S = units for one metre, y = level of the water, V = the wave, xp = the orange post, gens(H) draws the people who stand on the dock at the height H */
function EOquai(S, y, V, o = {}) {
  const b = D.bords, H = y + EOda * S; Dc.ciel('jour'); Dc.nuage(b.l + .16 * (b.r - b.l), b.h - 1.0, 2.0, .9); Dc.nuage(b.l + .8 * (b.r - b.l), b.h - 1.5, 1.6, .85); Dc.collines(y + .5, 1.8); for (let i = 0; i < 10; i++) Dc.sapin(b.l + (i + .3 + .5 * hasard(i)) * (b.r - b.l) / 10, y + .55, .20 + .10 * hasard(i + 5)); D.plaque(0, y + .2, 60, 1.0, '#8fc3ea', 1, 0);
  for (let i = Math.floor((b.l / S - 1) / 3); i <= Math.ceil((b.r / S + 1) / 3); i++) { const x = (i * 3 + 1.2) * S; D.plaque(x, H - 1.6 * S, .24 * S, 3.0 * S, '#7a5230', 1, 0); D.plaque(x - .07 * S, H - 1.6 * S, .07 * S, 3.0 * S, '#9a6c42', 1, 0); }
  D.plaque(0, H - .13 * S, 60, .26 * S, '#b98252', 1, 0); D.plaque(0, H - .03 * S, 60, .06 * S, '#d7a673', 1, 0); D.plaque(0, H - .29 * S, 60, .08 * S, '#7a5230', 1, 0);
  if (o.xp != null) { D.plaque(o.xp, H - 1.2 * S, .22 * S, 3.6 * S, EOor, 1, .05); for (const q of [.35, 1.05]) D.plaque(o.xp, H + .60 * S - q * S, .22 * S, .20 * S, '#ffffff', 1, 0); }
  if (o.gens) o.gens(H); On.eau(b.l - .5, b.r + .5, y, V, { fond: 9 });
}
const EOvague = (S, q) => On.vague({ a: .30 * S, l: 6 * S, T: 2, t: q });
/* somebody who runs at 3 m/s: q = seconds */
const EOcourt = (x, y, z, q, o = {}) => Dc.perso(x, y, z, { qui: 3, pose: Dc.poses('court', mod(1.45 * q, 1)), sens: 1, ...o });
/* a thumb that points up: (x, y) = the middle of its nail, w = its width */
const EOpouce = (x, y, w, al = 1) => Dc.plume(x, y, w, { al }, (g, p) => {
  p('M-.50 -4 V-.35 C-.54 .10 -.46 .56 -.26 .74 C-.10 .88 .10 .88 .26 .74 C.46 .56 .54 .10 .50 -.35 V-4 Z', ['#e2b088', '#c98f66', .9, -2.5]); p('M.50 -4 V-.35 C.54 .10 .46 .56 .26 .74 C.40 .50 .36 .10 .32 -.30 C.28 -1.2 .30 -2.6 .30 -4 Z', 'rgba(150,90,55,.28)'); p('M-.33 -.42 C-.36 .10 -.30 .46 -.16 .58 C-.06 .66 .06 .66 .16 .58 C.30 .46 .36 .10 .33 -.42 C.20 -.55 -.20 -.55 -.33 -.42 Z', ['#fbe3d6', '#efc3ab', .6, -.5]); p('M-.33 -.42 C-.20 -.55 .20 -.55 .33 -.42 C.20 -.30 -.20 -.30 -.33 -.42 Z', '#fff4ec'); p('M-.24 .10 C-.24 .32 -.20 .44 -.12 .50', null, 'rgba(255,255,255,.75)', .04); for (const q of [-1.55, -1.72, -1.88]) p(`M-.30 ${q} C-.10 ${q - .07} .10 ${q - .07} .30 ${q}`, null, 'rgba(130,75,45,.45)', .025);
});
/* a basketball hoop seen from the side: x = the pole, y = the ground, z = units for one metre; the rim is 3.05 m high, on the left. Gives the place of the rim */
function EOpanier(x, y, z, al = 1) {
  Dc.plume(x, y, z, { al }, (g, p) => { p('M-.09 0 H.09 V3.2 H-.09 Z', ['#6d7690', '#4a5268', 3.2, 0]); p('M0 3.02 L-.75 3.26 L-.75 3.14 L0 2.86 Z', '#59617a'); p('M-.84 2.90 H-.75 V3.96 H-.84 Z', '#f6f8fc'); p('M-.84 2.90 H-.75 V3.96 H-.84 Z', null, '#39415a', .03); p('M-.80 3.14 H-.80 V3.56', null, '#d8322a', .05); p('M-.84 3.02 H-1.42 V3.08 H-.84 Z', '#e8540f'); for (const q of [0, 1, 2, 3, 4]) p(`M${-1.40 + .135 * q} 3.02 L${-1.29 + .08 * q} 2.60`, null, '#ffffff', .022); for (const q of [0, 1, 2, 3, 4]) p(`M${-.86 - .135 * q} 3.02 L${-.97 - .08 * q} 2.60`, null, '#ffffff', .022); });
  return [x - 1.15 * z, y + 3.05 * z];
}
/* the picture of the list */
function EOimage() {
  const S = 2.05, y = -3.0, xp = -5.6, V = EOvague(S, 2 * xp / (6 * S)); EOquai(S, y, V, { gens: H => { Dc.perso(-7.2, H, S, { qui: 1, sens: 1, mains: [[.44, 1.28], null] }); EOcourt(6.2, H, S, .30, { qui: 4 }); } });
  On.entre([xp, y + .3 * S], [xp + 6 * S, y + .3 * S], y + .66 * S, 'λ', { size: 1.2, w: .16 }); Dc.chrono(.4, 3.0, 1.9, 2, 1, { nombre: 0, tour: 12 });
}

function creerFilm({ at, SC, _, LG }) {
  const { vu, scn, lab, C, P } = Dc, q = (v, d, u) => Dc.q(v, d, u), P2 = 2 * Math.PI, pc = c => (s, al) => ({ t: s, c, w: 780, al: al == null ? undefined : Math.max(.001, al) }), pl = pc(On.C.l), pT = pc(On.C.T), pf = pc(On.C.f), pv = pc(On.C.v);
  const ici = (i, t) => { const s = SC[i].t0; return { v: D.v, s, al: scn(t, s), T: (j, m, p = 0) => at(i, j, m) + p, k: (j, m, d = .3, e = .2) => seg(t, at(i, j, m) - d, at(i, j, m) + e), b: j => SC[i].beats[j].t0 }; };
  const fin = i => SC[i + 1] ? SC[i + 1].t0 : SC.bilan.t0;
  const fleche = (a, b, c, w, al, k = 1) => { if (al > .01 && k > .01) D.ligne([a, mix(a, b, k)], c, w, al, { fleche: 1, tete: w * 2.9 }); };
  /* a wave drawn as a line between x0 and x1, y = its middle, with an envelope if there is one */
  const trait = (f, x0, x1, c, w, al = 1, n = 160) => D.ligne(Array.from({ length: n + 1 }, (_, i) => { const x = L(x0, x1, i / n); return [x, f(x)]; }), c, w, al);

  return {
    0(t) {
      if (!D.v && D.toile.width === 1200 && D.toile.height === 675) return EOimage();
      const { v, al, T, k, b } = ici(0, t), S = v ? .95 : 1.2, y = v ? -2.6 : -2.2, l = 6 * S, B = D.bords, tr = b(2) - .3, xa = B.l - .4, V = EOvague(S, 2 * xa / l + t - tr), xc = xa + 3 * S * (t - tr), H = y + EOda * S, k1 = vu(t, T(1, 'montre') - .3, b(2) - .1), k2 = vu(t, T(1, 'metre') - .3, b(2) - .1), xm = v ? -2.6 : -4.4;
      D.groupe(al, () => {
        EOquai(S, y, V, { gens: H => { Dc.perso(xm, H, S, { qui: 1, sens: 1, mains: t > b(1) ? [[.42, 1.26], null] : undefined }); Dc.perso(v ? 2.4 : 4.6, H, S, { qui: 4, sens: -1 }); if (t > tr) EOcourt(xc, H, S, t - tr); } });
        if (t > tr) { D.ligne([[xc, y + .3 * S], [xc, H - .3 * S]], EObl, .05, .9, { tirets: 1 }); D.ball_([xc, y + .3 * S], .17, EObl, 1); }
        if (k1 > .01) Dc.chrono(v ? 0 : xm + 2.0, v ? 3.75 : 2.5, v ? 1.15 : .95, 0, k1); if (k2 > .01) { const Y = v ? 1.4 : 2.75, a = v ? -4.5 : -.6, e = v ? 4.5 : 8.4; D.groupe(k2, () => Dc.regle([a, Y], [a + (e - a) * ez(k2), Y], { de: 0, a: 6, pas: 1, unit: 'm', h: v ? .75 : .8, size: v ? .42 : .46 })); }
        const kq = k(2, 'apres', 1.6, -1.2); if (kq > .01) Dc.eq([pv('v'), ' = ?'], v ? 0 : 0, v ? 3.6 : 3.1, v ? 1.0 : 1.05, kq);
      });
    },
    1(t) {
      const { v, al, T, k, b } = ici(1, t), S = v ? .95 : 1.2, y = v ? -1.5 : -1.3, l = 6 * S, a = .30 * S, xp = v ? -2.95 : -4.2, tf = T(0, 'cretes') - .7, t0 = T(1, 'poteau') + .1, t1 = t0 + 2, tr = b(3) - .2, s = t < tf ? t - tf : t < t0 ? 0 : t < t1 ? t - t0 : t < tr ? 2 : 2 + t - tr, V = EOvague(S, 2 * xp / l + s), H = y + EOda * S, x1 = xp + 3 * S * cl(s, 0, 2), kr = vu(t, T(0, 'cretes') - .2, b(1) + .1), kl = vu(t, T(0, 'lambda') - .3, b(1) + .1), kd = vu(t, t0 - .3, tr + .1), k2 = vu(t, b(2) - .1, tr + .1);
      D.groupe(al, () => {
        EOquai(S, y, V, { xp, gens: H => { Dc.perso(v ? -4.6 : -7.0, H, S, { qui: 1, sens: 1, mains: [[.42, 1.26], null] }); Dc.perso(v ? 4.6 : 6.4, H, S, { qui: 4, sens: -1 }); } });
        if (kr > .01) D.groupe(kr, () => Dc.regle([xp, H + (v ? .32 : .34)], [L(xp, xp + l, seg(t, T(0, 'cretes') - .2, T(0, 'cretes') + .7)), H + (v ? .32 : .34)], { de: 0, a: 6, pas: 1, unit: 'm', h: v ? .62 : .66, size: v ? .38 : .42 }));
        for (const x of [xp, xp + l]) D.ligne([[x, y + a], [x, H + .05]], On.C.l, .05, kr * .9, { tirets: 1 }); if (kl > .01) On.entre([xp, y + a], [xp + l, y + a], y + .68 * S, 'λ', { al: kl, k: kl, size: v ? .58 : .66, cote: -1 });
        const kc = k(1, 'poteau', .8, -.3); if (kc > .01 && t < tr + .3) Dc.chrono(v ? 0 : .3, v ? 3.4 : 2.6, v ? 1.25 : 1.0, cl(t - t0, 0, 2), kc * (1 - seg(t, tr, tr + .3)), {});
        if (kd > .01) { D.ball_([x1, y + a], .19, EObl, kd); if (t > t1 - .05) D.ring(xp, y + a, .24, kd * seg(t, t1 - .1, t1 + .2), EObl, .08); } if (k2 > .01) { fleche([xp + .3, y + a + .42], [xp + l - .25, y + a + .42], On.C.l, .13, k2, k(2, 'exacte', .7, .1)); Dc.mot('λ', xp + l / 2, y + a + .85, v ? .58 : .66, k(2, 'exacte', .3, .2) * k2, { c: On.C.l }); }
        const k3 = k(3, 'vitesse', .6, .1), Y = v ? -4.2 : -3.15; if (k3 > .01) { D.carte(0, Y, v ? 10.4 : 12.6, v ? 2.0 : 1.75, k3); Dc.eq([pv('v'), ' = ', { f: [pl('λ'), pT('T')] }, ' = ', { f: [pl(q(6, 1, 'm')), pT(q(2, 1, 's'))] }, { t: ' = ', al: Math.max(.001, k(3, 'parseconde', .4, .1)) }, pv(q(3, 1, 'm/s'), k(3, 'parseconde', .4, .1))], 0, Y, v ? .72 : .78, k3); }
      });
    },
    2(t) {
      const { v, al, T, k, b } = ici(2, t), W = v ? [0, 3.5, 10.8, 4.2] : [-5.6, 0, 9.2, 7.6], S = v ? .95 : .95, l = 6 * S, xp = v ? -4.1 : -2.95, y = v ? -1.1 : -1.9, a = .30 * S, s = mod(t - SC[2].t0, 2.6), u = Math.min(s, 2), X = v ? 0 : 5.3, Y = v ? [.25, -1.55, -3.3, -4.95] : [2.95, 1.0, -.95, -2.95], z = v ? .82 : .92, ks = k(3, 'seconde', 1.9, -1.2);
      D.groupe(al, () => {
        Dc.vue(...W, 1, () => { EOquai(S, y, EOvague(S, 2 * xp / l + u), { xp }); On.entre([xp, y + a], [xp + l, y + a], y + .66 * S, 'λ', { size: .6 }); D.ball_([xp + 3 * S * u, y + a], .17, EObl, 1); if (!v) { Dc.chrono(0, 2.2, 1.0, u, 1); } }); if (v) Dc.chrono(3.7, 4.2, .95, u, 1);
        const e = k(2, 'fois', .4, .1); Dc.eq([pv('v'), ' = ', { f: [pl('λ'), pT('T')] }], X, Y[0], z, k(0, 'periode', 1.6, -.9)); Dc.eq([{ f: ['1', pT('T')] }, ' = ', pf('f')], X, Y[1], z, k(1, 'un', .2, .4)); if (e > .01) { D.plaque(X, Y[2], v ? 5.4 : 6.2, v ? 1.35 : 1.55, '#cfe0ff', e, .3); Dc.eq([pv('v'), ' = ', pf('f'), { t: ' ', al: 1 }, pl('λ')], X, Y[2], z * 1.35, e); }
        if (ks > .01) Dc.eq([pf('Hz'), ' × ', pl('m'), ' = ', { f: ['1', 's'] }, ' × ', pl('m'), { t: ' = ', al: Math.max(.001, k(3, 'seconde', .5, .1)) }, pv('m/s', k(3, 'seconde', .5, .1))], X, Y[3], z * .74, ks);
      });
    },
    3(t) {
      const { v, al, T, k, b } = ici(3, t), x0 = v ? -4.4 : -8.0, x1 = v ? 7 : 13, vv = v ? 2.7 : 3.7, f0 = .6, la = vv / f0, A = v ? .85 : .95, km = seg(t, b(1) - .25, b(1) + .35), y1 = L(0, v ? 2.5 : 1.75, km), y2 = v ? -2.1 : -2.2, k2 = seg(t, b(1) + .05, b(1) + .6), tz = b(2) - .1, ks = seg(t, tz, tz + .4), ta = T(2, 'premieres') - (v ? 1.1 : 1.4), neuf = t > tz + .2, lim = v ? 5.2 : 10.2;
      const W1 = { v: vv, f: f0, a: A, partout: 1 }, W2 = { v: vv, f: 2 * f0, a: A, partout: 1 }, t2 = ta + .25 / f0 - .125 / f0, fa = neuf ? x => t < ta ? 0 : On.onde(x - x0, t - ta, { ...W1, partout: 0 }) : x => On.onde(x - x0, t, W1), fb = neuf ? x => t < t2 ? 0 : On.onde(x - x0, t - t2, { ...W2, partout: 0 }) : x => On.onde(x - x0, t, W2), am = neuf ? seg(t, tz + .2, tz + .45) : 1 - seg(t, tz - .1, tz + .2);
      const rang = (f, y, aa, n, m) => { D.ligne([[x0, y], [x1, y]], '#8a93a8', .05, .7 * aa, { tirets: 1 }); On.corde(x => am * f(x), x0, x1, y, { al: aa }); On.main(x0, y + am * f(x0), v ? .95 : 1.15, { al: aa }); lab(n, v ? -4.5 : -8.9, y + (v ? 1.95 : 2.05), aa, P.rose, v ? .50 : .56); };
      const crete = (W, aa) => { const w = W.v / W.f, c = []; for (let n = -30; n < 30; n++) { const x = x0 + w * (W.f * t - .25 - n); if (x > x0 + .9 && x < lim) c.push(x); } return c.sort((i, j) => i - j); };
      D.groupe(al, () => {
        C5.labo(-9, 1, { banc: 0 }); rang(fa, y1, 1, 'f', 1); if (k2 > .01) rang(fb, y2, k2, '2f', 2);
        const kl = k(1, 'serrees', .8, .0) * (1 - seg(t, tz - .2, tz)); if (kl > .01) { const a = crete(W1), c = crete(W2), i = a.length > 2 ? 1 : 0, e = a[i], j = c.reduce((m, x, n) => Math.abs(x - e) < Math.abs(c[m] - e) ? n : m, 0); if (a.length > 1) On.entre([a[i], y1 + A], [a[i + 1], y1 + A], y1 + A + .5, 'λ', { al: kl, size: v ? .56 : .64 }); if (c[j + 1]) On.entre([c[j], y2 + A], [c[j + 1], y2 + A], y2 + A + .5, 'λ ÷ 2', { al: kl, size: v ? .52 : .60 }); }
        if (neuf && t > ta + .25 / f0 + .15) { const x = x0 + vv * (t - ta - .25 / f0), kk = seg(t, ta + .25 / f0 + .15, ta + .25 / f0 + .5) * (1 - seg(x, lim - .3, lim)); if (kk > .01) { D.ligne([[x, y2 - A - .3], [x, y1 + A + .35]], EObl, .08, kk, { tirets: 1 }); for (const y of [y1, y2]) D.ball_([x, y + A], .19, EObl, kk); } }
        lab(_('même vitesse v', 'same speed v'), v ? 0 : 0, v ? -4.6 : 0, k(3, 'meme', .8, -.2), P.bleu, v ? .62 : .66);
      });
    },
    4(t) {
      const { v, al, T, k, b } = ici(4, t), w = v ? 10.8 : 6.6, h = v ? 3.55 : 6.3, F = v ? [[0, 3.85], [0, 0], [0, -3.85]] : [[-7.0, .55], [0, .55], [7.0, .55]], K = [seg(t, b(0) - .1, b(0) + .4), seg(t, b(1) - .1, b(1) + .4), seg(t, b(2) - .1, b(2) + .4)], N = [[_('source', 'source'), 'f', P.rose, T(0, 'source')], [_('milieu', 'medium'), 'v', P.bleu, T(1, 'milieu')], [_('résultat', 'result'), 'λ', P.violet, T(2, 'lambda')]];
      const titre = (i, x, y) => { const a = seg(t, N[i][3] - .2, N[i][3] + .3); if (v) { lab(N[i][0], x - w / 2 + 1.45, y + h / 2 - .46, a, N[i][2], .46); Dc.mot(N[i][1], x + w / 2 - .7, y + h / 2 - .60, .80, a, { c: [On.C.f, On.C.v, On.C.l][i] }); } else { lab(N[i][0], x - 1.2, -3.55, a, N[i][2], .56); Dc.mot(N[i][1], x + 1.6, -3.55, .95, a, { c: [On.C.f, On.C.v, On.C.l][i] }); } };
      D.groupe(al, () => {
        Dc.vue(F[0][0], F[0][1], w, h, K[0], () => { C5.labo(-9, 1, { banc: 0 }); const z = v ? 12 : 13, s = Math.sin(t * 15); On.guitare(v ? -2.6 : -1.6, v ? -.25 : -.2, z, { corde: 4, d: .010 * s, flou: .010, rot: v ? 0 : .18 }); });
        Dc.vue(F[1][0], F[1][1], w, h, K[1], () => {
          C5.labo(-9, 1, { banc: 0 }); const xa = -w / 2 - .5, xb = w / 2 - (v ? 1.5 : 1.25), R = v ? [[.42, 1.7, 1], [-.78, 3.2, 3]] : [[1.55, 1.5, 1], [-1.0, 2.8, 3]], p = mod(t - b(1), 3.6); R.forEach(([y, vv, m]) => { const q = v ? .26 : .30, r = .24, x = xa + 1 + vv * 1.05 * p - .8, hh = (m === 1 ? .55 : .85) * (v ? .62 : 1), cr = v ? .16 : .30, f = X => (v ? .44 : .66) * On.impulsion(X - x, v ? 1.7 : 1.9) * seg(X, xb, xb - .5 - .01) * 1; const g = X => X > xb - .6 ? f(X) * cl((xb - X) / .6) : f(X); D.ball('#8f9bb4', xb, y - r, r, 1); D.ligne([[xb + r, y - r], [xb + r, y - r - cr]], '#b98f5a', .09); C5.laiton(xb + r, y - r - cr - hh * .72, hh * .72, hh, 0, { txt: m + ' kg' }); On.corde(g, xa, xb, y, { w: .11 }); });
        });
        Dc.vue(F[2][0], F[2][1], w, h, K[2], () => { C5.labo(-9, 1, { banc: 0 }); const s0 = T(2, 'suit') - .7, la = keys(t, v ? 3.8 : 3.4, [[s0, s0 + .9, v ? 2.0 : 1.7], [s0 + 1.5, s0 + 2.4, v ? 5.0 : 4.4]]), xg = v ? -4.0 : -2.3, A = v ? .62 : .85, y = v ? -.55 : -.25; On.corde(x => A * Math.cos(P2 * (x - xg) / la), -w / 2 - .5, w / 2 + .5, y); On.entre([xg, y + A], [xg + la, y + A], y + A + (v ? .32 : .55), v ? '' : 'λ', { size: .7 }); });
        for (const i of [0, 1, 2]) if (K[i] > .01) titre(i, ...F[i]);
      });
    },
    5(t) {
      const { v, al, T, k, b } = ici(5, t), c2 = seg(t, b(2) - .4, b(2) + .3), z = v ? 1.25 : 1.55, sol = v ? -3.4 : -3.2, xs = v ? -4.0 : -8.2, xe = v ? 4.3 : 8.6, xh = v ? -2.2 : -6.0, te = T(1, 'ensemble') + .35, vv = v ? 3.4 : 5.4, X = xe - .1 - vv * Math.max(0, te - t), lw = v ? 2.6 : 3.6, en = x => { const u = (x - (X - lw)) / lw; return u > 0 && u < 1 ? Math.sin(Math.PI * u) ** .7 : 0; }, on = t > b(1) - .2 && t < te + .1;
      if (c2 < .99) D.groupe(al * (1 - c2), () => {
        const B = D.bords; D.plaque(0, 0, 60, 60, '#2d2a4a', 1, 0); D.plaque(0, sol + (v ? 4.9 : 4.6), 60, .10, '#4a4672', 1, 0); D.plaque(0, sol - 5, 60, 10, '#1f1c36', 1, 0); for (const i of [0, 1, 2, 3, 4, 5, 6]) D.plaque(B.l + (i + .5) * (B.r - B.l) / 7, sol + 3.0, .10, 4.0, '#3a3660', 1, 0);
        D.plaque(xs - 3.6, sol + .45, 9.0 - (v ? 1.2 : 0), .9, '#9a6a3f', 1, .05); D.plaque(xs - 3.6, sol + .86, 9.0 - (v ? 1.2 : 0), .10, '#c98f5a', 1, .03); const pl_ = t > SC[5].t0 + .4 ? .05 * Math.sin(t * 40) : 0; On.enceinte(xh - (v ? .15 : .4), sol + .9, v ? 2.0 : 2.5, Math.abs(pl_)); Dc.perso(xs + (v ? .3 : -.6), sol + .9, z, { qui: 7, sens: 1, mains: [[.24, 1.40], null] }); D.ligne([[xs + (v ? .3 : -.6) + .24 * z, sol + .9 + 1.38 * z], [xs + (v ? .3 : -.6) + .25 * z, sol + .9 + 1.56 * z]], '#20242f', .10, 1);
        const G = v ? [.4, 1.7, 3.0, 4.3] : [-2.4, -.6, 1.2, 3.0, 4.8, 6.7, 8.6]; G.forEach((x, i) => Dc.perso(x, sol, z * .92, { qui: x === G[G.length - 1] ? 5 : [2, 0, 6, 3, 1, 4][i % 6], sens: -1 }));
        const Y = v ? [1.2, 3.5] : [.55, 2.65], ka = seg(t, b(1) - .1, b(1) + .3); if (t < b(1)) On.arcs(xh, sol + 2.4, vv * (t - T(0, 'seconde') + 1.4), { ouv: 34, n: 5, pas: .55, r1: v ? 7 : 14, c: '#cfe0ff' }); const k0 = vu(t, T(0, 'seconde') - 1.9, b(1) - .1); if (k0 > .01) { Dc.lab(q(343, 0, 'm/s'), v ? .6 : 1.2, v ? 2.2 : 1.9, k0, P.bleu, v ? .80 : .92); Dc.mot(_('air à 20 °C', 'air at 20 °C'), v ? .6 : 1.2, v ? 3.35 : 3.1, v ? .54 : .60, k0, { c: C.v }); }
        if (on) { const f1 = v ? 1.7 : 2.4, f2 = v ? .42 : .60; trait(x => Y[0] + .55 * en(x) * Math.sin(P2 * (x - X) / f1), X - lw, X, '#b79bff', .12, ka); trait(x => Y[1] + .55 * en(x) * Math.sin(P2 * (x - X) / f2), X - lw, X, '#ffb27a', .10, ka, 320); } const m = X - lw / 2, kg = Math.max(k(1, 'grave', .3, .2), 0), ki = k(1, 'aigu', .3, .2); Dc.mot(_('grave', 'low'), Math.min(m, xe - lw / 2), Y[0] + .98, v ? .52 : .58, kg, { c: '#5a35b5' }); Dc.mot(_('aigu', 'high'), Math.min(m, xe - lw / 2), Y[1] + .98, v ? .52 : .58, ki, { c: '#c25000' });
        const kt = seg(t, te - .05, te + .25); if (kt > .01) { D.ring(xe, sol + 1.62 * z * .92, v ? .55 : .62, kt, '#ffe08a', .10); D.ring(xe, sol + 1.62 * z * .92, v ? .85 : .98, kt * .7, '#ffe08a', .07); }
      });
      if (c2 > .01) D.groupe(al * c2, () => {
        C5.labo(-9, 1, { banc: 0 }); const m = v ? 7.0 : 11.5, la = .7795 * m, xf = v ? -4.3 : -8.7, xa = v ? -3.3 : -7.3, y = v ? .9 : .6, h = v ? 2.6 : 2.6, x1 = v ? 5.6 : 10.6, f = .5, W = { v: la * f, f, a: la * .10, partout: 1 }, g = x => On.onde(x - xa, t, W); On.diapason(xf, y - (v ? 3.0 : 2.7), v ? 3.6 : 3.9, { d: .10 * Math.sin(P2 * f * t), txt: '440 Hz' }); On.air((xa + x1) / 2, y, x1 - xa, h, g);
        const c = []; for (let n = -20; n < 40; n++) { const x = xa + la * (f * t - n); if (x > xa + .1 && x + la < x1 - .1) c.push(x); } const kl = k(2, 'cm', 1.2, -.4), x = c[0]; if (x != null && kl > .01) On.entre([x, y + h / 2], [x + la, y + h / 2], y + h / 2 + .55, _('λ = 78 cm', 'λ = 78 cm'), { al: kl * seg(x, xa + .1, xa + .6) * (1 - seg(x + la, x1 - .6, x1 - .1)), size: v ? .60 : .66 });
        Dc.regle([xa, y - h / 2 - .75], [xa + m, y - h / 2 - .75], { de: 0, a: 100, pas: 20, unit: 'cm', h: .85, size: v ? .42 : .48 }); Dc.mot(_('la', 'A'), xf, y - (v ? 3.0 : 2.7) - .55, v ? .56 : .64, k(2, 'fois', 1.6, -1.2), { c: On.C.f });
      });
    },
    6(t) {
      const { v, al, T, k, b } = ici(6, t), c1 = seg(t, b(1) - .4, b(1) + .3), c2 = seg(t, b(2) - .4, b(2) + .3);
      if (c1 < .99) D.groupe(al * (1 - c1), () => {
        const S = v ? .56 : .98, y = v ? -1.6 : -2.5, l = 17.15 * S, x0 = -l / 2, Y = v ? 2.6 : 1.55; Dc.ciel('jour'); Dc.nuage(v ? -3 : -7.6, v ? 5.0 : 3.5, 1.8, .85); Dc.collines(y, 1.7); Dc.sol(y, 'route'); Dc.autobus(0, y, S); const kw = k(0, 'grave', .6, .4); trait(x => Y + (v ? .7 : .75) * Math.cos(P2 * (x - x0) / l), x0, L(x0, -x0, kw), On.C.l, .16, 1); const km = k(0, 'metres', .9, -.1);
        On.entre([x0, Y + .7], [-x0, Y + .7], Y + (v ? 1.35 : 1.25), q(17, 0, 'm'), { al: km, k: km, c: On.C.l, size: v ? .72 : .80 }); lab(q(20, 0, 'Hz'), v ? 0 : 0, Y - (v ? .15 : .1), kw, P.rose, v ? .60 : .66); const ka = k(0, 'autobus', .3, .2); Dc.cote(-5.5 * S, y - (v ? .55 : .55), 5.5 * S, y - (v ? .55 : .55), q(11, 0, 'm'), ka, { c: INK, size: v ? .56 : .62, cote: -1 });
      });
      if (c1 > .01 && c2 < .99) D.groupe(al * c1 * (1 - c2), () => {
        const cm = v ? 2.5 : 2.2, l = 1.715 * cm, w = 1.95 * cm, y = v ? -1.15 : -1.4, Y = v ? 2.85 : 2.35, a = v ? .5 : .4; C5.labo(-9, 1, { banc: 0 }); EOpouce(0, y - .5, w, 1); const x0 = -l / 2; for (const x of [x0, -x0]) D.ligne([[x, Y + a - .1], [x, v ? -3.9 : -3.2]], On.C.l, .05, .8 * k(1, 'pouce', .6, 0), { tirets: 1 }); trait(x => Y + a * Math.cos(P2 * (x - x0) / l), x0, -x0, On.C.l, .15, k(1, 'aigu', .4, .2)); const ke = k(1, 'pouce', 1.4, -.8); On.entre([x0, Y + a], [-x0, Y + a], Y + a + .36, q(1.7, 1, 'cm'), { al: ke, k: ke, c: On.C.l, size: v ? .64 : .70 });
        Dc.regle([-2 * cm, v ? -3.9 : -3.2], [2 * cm, v ? -3.9 : -3.2], { de: 0, a: 4, pas: 1, sub: 10, unit: 'cm', h: .85, size: .46 }); lab(q(20000, 0, 'Hz'), v ? 0 : 6.6, v ? 5.4 : Y, k(1, 'aigu', .2, .3), P.rose, v ? .56 : .64);
      });
      if (c2 > .01) D.groupe(al * c2, () => {
        C5.labo(-9, 1, { banc: 0 }); const xe = v ? 0 : 4.6, ye = v ? 2.2 : 0, we = v ? 9.0 : 9.4, he = v ? 5.6 : 6.6, xs = v ? -2.9 : -5.6, ys = v ? -2.5 : .8, hp = v ? 1.9 : 2.7, wp = v ? 4.2 : 6.6; Dc.vue(xs, v ? -3.55 : -.6, wp + (v ? 1 : 0), v ? 4.2 : 6.6, 1, (w, h) => { const yp = v ? .55 : .8; D.plaque(0, 0, 20, 20, '#e9eff7', 1, 0); D.plaque(0, yp - 10, 40, 20, '#e6a98d', 1, 0); D.plaque(0, yp - .14, 40, .28, '#d18f70', 1, 0); D.plaque(0, yp - 10.6, 40, 20, '#c9705c', 1, 0); On.arcs(0, yp + .4, 2.2 * (t - SC[6].t0), { rot: -Math.PI / 2, ouv: 30, pas: .20, r0: .6, r1: v ? 3.0 : 4.6, c: '#ffffff' }); On.sonde(0, yp, hp, { gel: 1 }); });
        On.echographie(xe, ye, we, he); const km = k(2, 'mm', .7, .1); lab('λ = ' + q(.77, 2, 'mm'), v ? 2.7 : xs, v ? -3.0 : 3.35, km, P.violet, v ? .54 : .62); lab(q(2, 0, 'MHz'), v ? 2.7 : xs, v ? -4.2 : -3.35, k(2, 'ultrasons', .3, .3), P.rose, v ? .54 : .62);
      });
    },
    7(t) {
      const { v, al, T, k, b } = ici(7, t), c1 = seg(t, b(1) - .3, b(1) + .4), c3 = seg(t, b(3) - .4, b(3) + .3), sol = v ? -3.6 : -3.3, X = v ? -2.9 : -7.4, h = v ? 6.4 : 5.6;
      if (c3 < .99) D.groupe(al * (1 - c3), () => {
        Dc.ciel('soir'); Dc.collines(sol, 1.6); Dc.sol(sol, 'herbe'); const s = On.antenne(X, sol, h), u = 2.4 * (t - SC[7].t0), [sx, sy] = Array.isArray(s) ? s : [X, sol + h]; for (const r of [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]) { const R = u - r * 1.6; if (R > .2 && R < 22) D.ring(sx, sy, R, .75 * (1 - R / 22), '#fff3c9', .09); }
        Dc.maison(v ? 3.0 : 7.6, sol, v ? .62 : .72, {}); const Y = v ? [2.7, 1.3, -1.0] : [2.6, 1.15, -1.1], x = v ? .9 : 1.6, w = v ? 8.8 : 10.4;
        if (c1 > .01) { D.carte(x, v ? .9 : .9, w, v ? 5.4 : 5.6, c1); Dc.eq([pf('f'), ' = ', pf(q(100, 0, 'MHz')), { t: ' = ', al: Math.max(.001, k(1, 'millions', .3, .2)) }, pf(_('1,00 × 10^8^ Hz', '1.00 × 10^8^ Hz'), k(1, 'millions', .3, .2))], x, Y[0], v ? .50 : .62, k(1, 'millions', 1.8, -1.4)); Dc.eq([pv('v'), ' = ', pv(_('3,00 × 10^8^ m/s', '3.00 × 10^8^ m/s'))], x, Y[1], v ? .50 : .62, k(1, 'lumiere', .6, .0)); const k2 = k(2, 'cherche', .3, .2), k3 = k(2, 'par', .2, .3); Dc.eq([pl('λ'), ' = ', { f: [pv('v'), pf('f')] }, { t: ' = ', al: Math.max(.001, k3) }, { t: { f: [pv(_('3,00 × 10^8^', '3.00 × 10^8^')), pf(_('1,00 × 10^8^', '1.00 × 10^8^'))] }, al: Math.max(.001, k3) }, { t: ' = ', al: Math.max(.001, k3) }, pl(q(3, 2, 'm'), k3)], x, Y[2], v ? .50 : .62, k2); }
      });
      if (c3 > .01) D.groupe(al * c3, () => {
        const z = v ? 1.75 : 1.75, y = v ? -3.4 : -3.3, xp = v ? 3.6 : 4.2; Dc.ciel('jour'); Dc.nuage(v ? -2.6 : -6.6, v ? 4.6 : 3.3, 2.0, .9); Dc.collines(y, 1.7); Dc.sol(y, 'beton'); const P_ = EOpanier(xp, y, z); Dc.perso(v ? 1.0 : 1.2, y, z, { qui: 2, sens: 1 }); D.ball('#e8762a', v ? 1.0 + .5 : 1.75, y + .24 * z, .12 * z, 1); const xw = v ? -1.75 : -3.2, hy = 3 * z, kw = k(3, 'trois', .7, .1); D.ligne(Array.from({ length: 81 }, (_, i) => [xw + .55 * Math.sin(P2 * i / 80), y + hy * i / 80 * Math.max(.001, kw)]), On.C.l, .16, kw); Dc.cote(xw - 1.0, y, xw - 1.0, y + hy, '', kw, { c: On.C.l, w: .09 }); Dc.mot(q(3, 2, 'm'), xw - (v ? 1.2 : 1.3), y + hy / 2, v ? .62 : .72, kw, { c: On.C.l, al: 'right' }); const kp = k(3, 'panier', .4, .2); D.ligne([[xw + .7, y + hy], [P_[0], y + hy]], INK, .05, kp, { tirets: 1 });
      });
    },
    bilan(t) {
      const v = D.v, al = scn(t, SC.bilan.t0), K = (i, m, d = .3, e = .3) => seg(t, at('bilan', i, m) - d, at('bilan', i, m) + e), x0 = v ? -4.4 : -7.6, x1 = v ? 7 : 13, vv = v ? 2.4 : 3.2, f = .5, la = vv / f, A = v ? .85 : .95, y = v ? 1.6 : 1.2, W = { v: vv, f, a: A, partout: 1 }, g = x => On.onde(x - x0, t, W), Y = v ? -2.6 : -2.55;
      D.groupe(al, () => {
        D.ligne([[x0, y], [x1, y]], '#8a93a8', .05, .6, { tirets: 1 }); On.corde(g, x0, x1, y); On.main(x0, y + g(x0), v ? .95 : 1.15); const c = []; for (let n = -30; n < 60; n++) { const x = x0 + la * (f * t - .25 - n); if (x > x0 + 1.0 && x + la < (v ? 5.4 : 10.4)) c.push(x); } const kl = K(0, 'lambda'), x = c.sort((i, j) => i - j)[0]; if (x != null) On.entre([x, y + A], [x + la, y + A], y + A + .55, 'λ', { al: kl * seg(x, x0 + 1.0, x0 + 1.4), size: v ? .62 : .72 });
        const kv = K(0, 'vitesse'); D.plaque(0, Y, v ? 5.6 : 6.4, v ? 1.6 : 1.7, '#cfe0ff', kv, .3); Dc.eq([pv('v'), ' = ', pf('f'), { t: ' ', al: 1 }, pl('λ')], 0, Y, v ? 1.2 : 1.3, kv);
        lab(_('source', 'source') + ' : f', v ? -3.2 : -6.9, v ? -4.7 : Y, K(1, 'source'), P.rose, v ? .48 : .60); lab(_('milieu', 'medium') + ' : v', v ? 3.2 : 6.9, v ? -4.7 : Y, K(1, 'milieu'), P.bleu, v ? .48 : .60);
      });
    }
  };
}
