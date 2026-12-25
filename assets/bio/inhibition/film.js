B.images('allo0', 'allo1', 'allo2', 'allo3', 'glc', 'e1', 'e2', 'e3', 'comprime');

function creerFilm({ at, SC, _, LG }) {
  const T = {
    ibu: at(0, 0, 'ibu'), signal: at(0, 1, 'signal'), inh0: at(0, 2, 'inh'),
    inh: at(1, 0, 'inh'), sub: at(1, 0, 'sub'), bloque: at(1, 1, 'bloque'), sort: at(1, 2, 'sort'), gagne: at(1, 2, 'gagne'),
    pas: at(2, 0, 'pas'), ail: at(2, 0, 'ailleurs'), forme: at(2, 1, 'forme'), marche: at(2, 1, 'marche'), rien: at(2, 2, 'rien'),
    vmax: at(3, 0, 'vmax'), comp: at(3, 1, 'comp'), meme: at(3, 1, 'meme'), non: at(3, 2, 'non'), basse: at(3, 2, 'basse'),
    site: at(4, 0, 'site'), act: at(4, 1, 'act'), active: at(4, 1, 'active'), inh4: at(4, 2, 'inh'), inactive: at(4, 2, 'inactive'), comp4: at(4, 3, 'comp'),
    file: at(5, 0, 'file'), final: at(5, 1, 'final'), prem: at(5, 1, 'prem'), use: at(5, 2, 'use'), repart: at(5, 2, 'repart'),
    cov: at(6, 0, 'cov'), part: at(6, 0, 'part'), pen: at(6, 1, 'pen'), paroi: at(6, 1, 'paroi'), eclate: at(6, 2, 'eclate'), rien6: at(6, 2, 'rien')
  };
  const enzyme = (k, x = 0, y = 0, z = 1, al = 1) => { D.pic('ombre', x + .3 * z, y - 1.4 * z, 7.6 * z, al * .28); B.serie('allo', k, x, y, z, al); };
  const scene = f => D.v ? B.dans(0, -.8, 1.05, f) : B.dans(0, -.35, 1.06, f);
  const SA = [0, 1.0], SB = [2.42, -1.12];                       // middle of the active site and of the second site, in the units of the picture
  /* the substrate: blue hexagon. The competitive inhibitor has the same outline, in red, with a bar. The other one is a small square */
  const sub = (x, y, al = 1, r = 1, rot = 0) => B.sucre('glc', x, y, r, al, rot);
  const hexa = (x, y, r, c, al, rot = 0) => { if (al < .01) return; const p = []; for (let i = 0; i < 6; i++) p.push([x + r * Math.cos(rot + i * Math.PI / 3), y + r * Math.sin(rot + i * Math.PI / 3)]); D.shade(x, y, r * .8, al * .7); B.ligne(p, c[0], .12 * r, al, { ferme: 1, fond: c[0] }); B.ligne(p.map(q => [x + (q[0] - x) * .78, y + (q[1] - y) * .78 + .02 * r]), c[1], .08 * r, al, { ferme: 1, fond: c[1] }); };
  const faux = (x, y, al = 1, r = .98) => { hexa(x, y, r, ['#a92a1f', '#e0493c'], al); B.ligne([[x - .38 * r, y], [x + .38 * r, y]], '#fff', .2 * r, al); };
  const carre = (x, y, al = 1, c = ['#a92a1f', '#e0493c'], signe = '−', r = .62, rot = Math.PI / 4) => { if (al < .01) return; const p = [], q = []; for (let i = 0; i < 4; i++) { const a = rot + Math.PI / 4 + i * Math.PI / 2; p.push([x + r * Math.cos(a), y + r * Math.sin(a)]); q.push([x + r * .74 * Math.cos(a), y + r * .74 * Math.sin(a) + .02]); } D.shade(x, y, r * .7, al * .7); B.ligne(p, c[0], .16 * r, al, { ferme: 1, fond: c[0] }); B.ligne(q, c[1], .1 * r, al, { ferme: 1, fond: c[1] }); B.mots(signe, x, y, r * .95, al, { c: '#fff', w: 800, min: 8 }); };
  const VERT = ['#8a6200', '#d99a13'];
  const produits = (x, y, u, al = 1) => { for (const s of [-1, 1]) B.bille('#3f8df0', x + s * (.45 + 3.2 * u), y + 2.4 * u * (1 + .3 * s), .42, al * (1 - seg(u, .7, 1))); };
  const inh = _('inhibiteur', 'inhibitor'), subs = _('substrat', 'substrate');
  /* one normal turn of the enzyme: u from 0 to 1 */
  const tour = u => { if (u < .55) sub(0, L(4.4, SA[1], seg(u, 0, .35)), seg(u, 0, .12)); else produits(SA[0], SA[1], seg(u, .55, 1)); D.land(SA[0], SA[1], (u - .52) / .22, GOLD, 1.1); };

  return {
    0(t) {
      const v = D.v, a = seg(t, T.ibu - .2, T.ibu + .6), b = seg(t, SC[0].beats[1].t0 - .1, SC[0].beats[1].t0 + 1), s = T.signal - .2, stop = seg(t, s, s + .5), x = L(0, v ? 0 : -6, b), y = L(0, v ? 3.8 : .3, b);
      B.img('comprime', x, y, L(1.7, v ? .9 : 1.2, b), Math.max(a, seg(t, SC[0].t0, SC[0].t0 + .8))); D.pill(_('ibuprofène', 'ibuprofen'), x, y - L(2.5, v ? 1.6 : 2, b), { al: a * (v ? 1 - seg(t, T.inh0 - .5, T.inh0 - .2) : 1), size: .5, bg: '#ffe6b8' });
      B.alpha(b, () => {
        const X = v ? 0 : 2.6, Y = v ? -1.9 : -.6, z = v ? 1 : 1.1; B.dans(X, Y, z, () => {
          enzyme(0, 0, 0, 1, b); const k = seg(t, SC[0].beats[1].t0 + .8, s), P = [L((x - X) / z, SA[0], k), L((y - Y) / z, SA[1], k) + 1.6 * Math.sin(Math.PI * k)]; faux(P[0], P[1], Math.min(1, k * 6), L(.6, .98, k));
          if (t < s) { const u = ((t - SC[0].beats[1].t0) / 1.4) % 1; B.ligne([[2.9, 1 - .3 + 0], [2.9 + .01, .7]], 'rgba(0,0,0,0)', 0, 0); for (let i = 0; i < 3; i++) { const w = (u + i / 3) % 1; D.ball('#f2b632', 1.6 + w * 4.6, 1.4 + 1.2 * w, .24, bump(w, 0, 1) * b * (1 - k)); } }
        });
        const S = v ? [3.6, 1.2] : [8.2, 1.4]; D.pill(_('signal de|la douleur', 'pain|signal'), S[0], S[1], { al: b, size: .42, bg: '#fff1c4' }); B.croix(S[0], S[1] - 1.35, .5, stop, stop); D.pill('enzyme', X, Y - z * 3.35, { al: b, size: .46, bg: '#1d8a56', fg: '#fff' });
        D.pill(inh, v ? 0 : 2.6, v ? 2 : 3.3, { al: seg(t, T.inh0 - .2, T.inh0 + .3), size: .54, bg: RED, fg: '#fff' });
      });
    },

    1(t) {
      const v = D.v, s = SC[1].t0, k = seg(t, T.inh + .2, T.sub + 1.2), o = seg(t, T.sort - .2, T.sort + .8);
      scene(() => {
        enzyme(0); const y = L(4.6, SA[1], k) + 4 * o, x = -2.2 * (1 - k) - 4.6 * o;
        // the substrate knocks and cannot come in
        const b0 = SC[1].beats[1].t0 - .3, b2 = SC[1].beats[2].t0, n = Math.floor((t - b0) / 1.5), u = ((t - b0) / 1.5) % 1, q = seg(t, s + .6, s + 1.4);
        const yb = t < b0 ? 2.9 : 3.0 - .75 * Math.sin(Math.PI * cl(u * 1.3)); const X = t < b0 ? 3.0 : L(3, 1.2, seg(t, b0, b0 + .6)) * (1 - 0 * n);
        const g = seg(t, T.gagne - 1.1, T.gagne + .1);
        if (g < 1) sub(L(X, 0, g), L(yb, SA[1], g), q);
        else { const w = (t - T.gagne - .1) / 1.9; if (w < .45) sub(0, SA[1], 1); else tour(((w - .45) * 1.05) % 1); }
        // more and more substrate
        const m = seg(t, T.sort + .2, T.gagne - .3); for (let i = 0; i < 7; i++) sub(-3.8 + i * 1.28 + .12 * Math.sin(t * 1.7 + i), (v ? 3.7 : 2.55) + (i % 2) * .55 + .12 * Math.cos(t * 1.4 + i * 2) + 3 * (1 - m) - (Math.abs(i - 3) < 2 && !v ? -.35 : 0), m * .95, .5, i);
        faux(x, y, seg(t, T.inh - .6, T.inh) * (1 - seg(o, .6, 1)));
        D.pill(inh, x - (k > .5 ? 0 : 0) - 2.3 * (1 - k), y + (k > .6 ? 1.6 : 0) * 0 , { al: seg(t, T.inh, T.inh + .4) * (1 - seg(k, .1, .5)), size: .4, bg: RED, fg: '#fff' }); D.pill(subs, 3.2, 1.55, { al: seg(t, T.sub, T.sub + .4) * (1 - seg(t, b0, b0 + .4)), size: .4, bg: '#3f8df0', fg: '#fff' });
        B.croix(0, 2.35, .4, vu(t, T.bloque, b2 - .1), seg(t, T.bloque, T.bloque + .4));
        D.pill(_('inhibition compétitive', 'competitive inhibition'), 0, v ? -3.5 : -2.55, { al: seg(t, T.bloque + .7, T.bloque + 1.1), size: .42, bg: '#ffe6b8' });
      });
    },

    2(t) {
      const v = D.v, s = SC[2].t0, k = seg(t, T.ail - .5, T.ail + .8), d = seg(t, T.forme - .2, T.forme + .9), b2 = SC[2].beats[2].t0;
      scene(() => {
        enzyme(d); carre(L(v ? 4.4 : 7, SB[0] - .1 * d, k), L(v ? -2.6 : -1.4, SB[1], k), seg(t, s + .5, s + 1.2)); D.land(SB[0], SB[1], (t - T.ail - .7) / .8, RED, 1);
        D.pill(inh, v ? 3.4 : 5.6, v ? -3.4 : -2.55, { al: seg(t, s + .8, s + 1.3), size: .4, bg: RED, fg: '#fff' });
        for (const q of [-1, 1]) D.arrow(q * 3.6, 1.6, q * 2.7, 1.5, bump(t, T.forme - .2, T.forme + 1.6), VIOLET, .12);
        const u = ((t - T.forme) / 1.7) % 1; if (t > T.forme + .3) sub(0, 3.3 - .75 * Math.sin(Math.PI * cl(u * 1.3)), seg(t, T.forme + .3, T.forme + .8)); else { sub(0, 3.3 + .1 * Math.sin(t * 2), seg(t, s + .6, s + 1.2)); }
        B.croix(2.0, 2.05, .36, seg(t, T.marche, T.marche + .2) * (1 - seg(t, b2, b2 + .4)), seg(t, T.marche, T.marche + .4));
        const m = seg(t, b2 + .2, b2 + 1.6); for (let i = 0; i < 7; i++) if (i !== 3) sub(-4.6 + i * 1.53 + .12 * Math.sin(t * 1.7 + i), 2.7 + (i % 2) * .55 + 3 * (1 - m), m * .95, .5, i);
        D.pill(_('inhibition non compétitive', 'noncompetitive inhibition'), 0, v ? -4.3 : -2.55, { al: seg(t, b2 + .3, b2 + .8), size: .42, bg: '#ffe6b8' });
      });
    },

    3(t) {
      const v = D.v, w = v ? 8.4 : 14, h = v ? 6.4 : 5.9, x = v ? -3.9 : -6.6, y = v ? -3.2 : -3, s = SC[3].t0, V = .88, f = (K, m) => q => V * m * q * (1 + K) / (K + q) * 1;
      const f0 = f(.09, .96), f1 = q => V * .93 * q * 1.33 / (.33 + q), f2 = f(.09, .5), g = seg(t, s + .5, T.vmax), k1 = seg(t, T.comp - .2, T.meme + .6), k2 = seg(t, T.non - .2, T.basse + .4);
      B.axes(x, y, w, h, _('quantité de substrat', 'amount of substrate'), _('vitesse', 'speed'), seg(t, s, s + .5));
      B.ligne([[x, y + V * .97 * h], [x + w * seg(t, T.vmax - .2, T.vmax + .6), y + V * .97 * h]], INK, .05, .6, { tirets: [.18, .16] }); D.pill('Vmax', x + (v ? 1.1 : 1.3), y + V * .97 * h + .5, { al: seg(t, T.vmax, T.vmax + .4), size: .48, bg: '#ffffff' });
      B.trace(x, y, w, h, f0, '#1d8a56', g, 1, .14); B.trace(x, y, w, h, f1, '#e8763c', k1, 1, .14); B.trace(x, y, w, h, f2, '#c0392b', k2, 1, .14);
      D.pill(_('enzyme seule', 'enzyme alone'), x + w * .62, y + V * .97 * h + .5, { al: seg(t, T.vmax - .4, T.vmax) * (1), size: .4, fg: '#12794a' });
      D.pill(_('compétitif', 'competitive'), x + w * .60, y + f1(.6) * h - (v ? .75 : .72), { al: seg(t, T.comp + .5, T.comp + .9), size: .4, bg: '#e8763c', fg: '#fff' });
      D.pill(_('non compétitif', 'noncompetitive'), x + w * .72, y + f2(.7) * h - .6, { al: seg(t, T.non + .5, T.non + .9), size: .4, bg: '#c0392b', fg: '#fff' });
      D.ring(x + w, y + f1(1) * h, .4, vu(t, T.meme, T.non), GOLD, .1); D.arrow(x + w * .97, y + V * .95 * h, x + w * .97, y + f2(1) * h + .15, seg(t, T.basse - .1, T.basse + .4), RED, .12);
    },

    4(t) {
      const v = D.v, s = SC[4].t0, a = seg(t, T.act - .4, T.act + .7), i = seg(t, T.inh4 - .4, T.inh4 + .8), d = seg(t, T.inh4 + .3, T.inactive + .2), f = SC[4].beats[3].t0;
      const cyc = t > f ? ((t - f) / 3.2) % 2 : -1, kI = cyc < 0 ? d : cyc < 1 ? 1 - seg(cyc, 0, .3) : seg(cyc, 1, 1.3);
      scene(() => {
        enzyme(cyc < 0 ? d : kI); const q = seg(t, T.site - .1, T.site + .4) * (1 - seg(t, T.inh4 - .5, T.inh4 - .1));
        D.ring(SB[0] - .05, SB[1], .95, vu(t, T.site, T.act), GOLD, .1); B.nom(_('site allostérique', 'allosteric site'), v ? 2.3 : 5.4, -2.75, SB[0] + .1, SB[1] - .3, q * 1, { size: .4 });
        const P = (k, sgn) => [L(v ? 4.5 : 6.4, SB[0] - .08, k), L(sgn * 1.6 + .2, SB[1], k)];
        const ka = cyc < 0 ? a * (1 - i) : 1 - kI, ki = cyc < 0 ? i : kI, A = P(ka, 1), I = P(ki, -1);
        carre(A[0], A[1], seg(t, T.act - .7, T.act - .2), VERT, '+'); carre(I[0], I[1], seg(t, T.inh4 - .7, T.inh4 - .2), undefined, '−');
        D.pill(_('activateur', 'activator'), v ? 3.7 : 5.6, v ? 3 : 2.9, { al: seg(t, T.act - .2, T.act + .3), size: .4, bg: '#d99a13' }); D.pill(inh, v ? 3.7 : 5.6, v ? -3.6 : -2.55, { al: seg(t, T.inh4 - .2, T.inh4 + .3) * (t < f ? 1 : 1), size: .4, bg: RED, fg: '#fff' });
        const on = cyc < 0 ? 1 - d : 1 - kI; if (t > T.active - .4) { const u = ((t - T.active + .4) / 2) % 1; if (on > .7) tour(u); else sub(0, 3.3 - .6 * Math.sin(Math.PI * u), .9 * (1 - on)); }
        D.pill(on > .5 ? _('forme active', 'active shape') : _('forme inactive', 'inactive shape'), v ? -2.6 : -5, v ? -3.4 : -1.9, { al: seg(t, T.active, T.active + .4), size: .44, bg: on > .5 ? '#1d8a56' : '#6a7086', fg: '#fff' });
      });
    },

    5(t) {
      const v = D.v, s = SC[5].t0, X = v ? [-3.2, .4, 3.2] : [-6.0, -.4, 5.2], Y = v ? [3.7, .9, -1.7] : [0, 0, 0], z = v ? .95 : 1.25, n = ['A', 'B', 'C', 'D'], C = ['#3f8df0', '#a06bf0', '#e8763c', '#d63c30'];
      const tA = SC[5].beats[1].t0, arr = seg(t, T.prem - .2, T.prem + .8), lib = seg(t, T.use, T.use + 1.1), stop = arr * (1 - lib);
      const file = [0, 1, 2].map(i => seg(t, s + .2 + i * .5, s + .8 + i * .5));
      const P = i => v ? [[-4.3, 5.2], [-1.4, 2.6], [1.8, .1], [3.9, -4.1]][i] : [[-9.2, 2], [-3.2, 2], [2.4, 2], [8.2, 2]][i];
      [0, 1, 2].forEach(i => { const d = i === 0 ? stop : 0; D.pic('ombre', X[i] + .2, Y[i] - .7 * z, 4 * z, file[i] * .28); B.img('e' + (i + 1), X[i], Y[i], z, file[i]); D.pill(_('enzyme ', 'enzyme ') + (i + 1), X[i], Y[i] - 2.05 * z + (v ? .3 : 0), { al: file[i], size: .4, bg: d > .5 ? '#6a7086' : '#ffffff', fg: d > .5 ? '#fff' : INK }); });
      [0, 1, 2, 3].forEach(i => B.mots(n[i], P(i)[0], P(i)[1] + (v ? 0 : .95), .5, seg(t, s + .3 + i * .5, s + .8 + i * .5) * (v ? 0 : 1), { c: C[i], w: 800 }));
      // molecules going through the three enzymes; one leaves every 1.3 s while the first enzyme works
      const d = 1.25, D0 = 5.2, debit = m => { const t0 = s + 1.2 + m * d; return t0; };
      let nb = 0; for (let m = 0; m < 60; m++) {
        const t0 = debit(m); if (t0 > t) break; if (t0 > T.prem - .4 && t0 < T.repart - .2) continue;
        const u = (t - t0) / D0 * 3, i = Math.floor(u); if (u < 3) { const w = u - i, a = P(i), b = P(i + 1), e = [X[i], Y[i] + .78 * z], c = w < .5 ? mix(a, e, seg(w, 0, .42)) : mix(e, b, seg(w, .58, 1)); D.ball(C[w < .5 ? i : i + 1], c[0], c[1] + .5 * Math.sin(Math.PI * w * 2) * (v ? .3 : .6), .36, Math.min(1, u * 5)); } else { nb++; }
      }
      // the end product piles up at the end of the chain
      const pris = Math.round(5 * seg(t, T.use - .3, T.use + 1.2)), reste = Math.max(0, Math.min(8, nb) - pris); for (let j = 0; j < reste; j++) { const q = P(3); D.ball(C[3], q[0] + ((j % 3) - 1) * .72 * (v ? .9 : 1), q[1] - .6 - Math.floor(j / 3) * .72, .34, 1); }
      D.pill(_('produit final', 'end product'), P(3)[0] - (v ? 2.9 : .1), P(3)[1] + (v ? -.9 : -3.4), { al: seg(t, T.final - .2, T.final + .3), size: .42, bg: C[3], fg: '#fff' });
      // one of them goes back to the first enzyme
      const E = [X[0] + 1.32 * z, Y[0] - .72 * z], q3 = P(3), k = arr; if (t > T.prem - .3 && lib < 1) { const a = [q3[0], q3[1] - .6], x = L(a[0], E[0], k) + 1.5 * lib, y = L(a[1], E[1], k) - (v ? 0 : 2.6 * Math.sin(Math.PI * k)) - 1.2 * lib; D.ball(C[3], x, y, .36, 1 - lib); }
      const f = seg(t, T.prem + .2, T.prem + .9), p = []; for (let i = 0; i <= 24; i++) { const w = i / 24; p.push(v ? [L(q3[0] - 1.3, E[0] - .1, w) - 2.6 * Math.sin(Math.PI * w), L(q3[1], E[1] - .5, w)] : [L(q3[0] - .8, E[0] + .25, w), L(q3[1] - 3.2, E[1] - .55, w) - 1.25 * Math.sin(Math.PI * w)]); }
      B.ligne(p, RED, .12, f * (1 - .75 * lib), { tirets: [.02, .26] }); B.croix(X[0], Y[0] + .1, .7, stop, stop);
      D.pill(_('rétroaction inhibitrice', 'feedback inhibition'), v ? -2.6 : 1.2, v ? -3.2 : -3.8, { al: f, size: .46, bg: '#ffe6b8' });
    },

    6(t) {
      const v = D.v, s = SC[6].t0, b1 = SC[6].beats[1].t0, a = 1 - seg(t, b1 - .3, b1 + .4), k = seg(t, s + .5, T.cov), b = seg(t, b1, b1 + .8);
      if (a > 0) scene(() => B.alpha(a, () => {
        enzyme(0, 0, 0, 1, a); const y = L(4.6, SA[1], k); faux(0, y, a); const c = seg(t, T.cov - .1, T.cov + .4); D.bond([0, SA[1] - .55], [0, SA[1] - 1.6], 1, c * a, .3); D.land(0, SA[1] - 1, (t - T.cov) / .8, GOLD, 1.2);
        B.nom(_('liaison covalente', 'covalent bond'), v ? 2.6 : 4.8, v ? 3.2 : 2.6, .1, SA[1] - 1.15, c * a, { size: .42 }); const w = t > T.part - .2 ? .06 * Math.sin(t * 40) * (1 - seg(t, T.part + .4, T.part + .9)) : 0; if (w) faux(w, SA[1], a);
      }));
      if (b > 0) {
        // a bacterium and its wall
        const e = seg(t, T.eclate - .1, T.eclate + .7), g = seg(t, T.paroi, T.eclate), X = v ? 0 : -3.6, Y = v ? 1.9 : .3, w = (v ? 7.6 : 8.6) * (1 + .10 * g), h = (v ? 3.6 : 4) * (1 + .16 * g), G = D.g, n = 44;
        const pt = u => { const q = u * 2 * Math.PI, c = Math.cos(q), i = Math.sin(q), p = 3.2; return [X + w / 2 * Math.sign(c) * Math.abs(c) ** (2 / p), Y + h / 2 * Math.sign(i) * Math.abs(i) ** (2 / p)]; };
        const P = Array.from({ length: n }, (_x, i) => pt(i / n));
        B.ligne(P.map(q => [X + (q[0] - X) * (1 - .06), Y + (q[1] - Y) * (1 - .12)]), '#7fae45', .1, b * (1 - e), { ferme: 1, fond: '#d9ecb8' });
        for (let i = 0; i < 9; i++) { const q = [X - w * .3 + (i % 5) * w * .15, Y + (i % 2 ? .5 : -.5)]; D.ball('#8dbb52', q[0] + (e ? (q[0] - X) * e : 0), q[1] + e * (i % 2 ? 1.5 : -1.5), .2, b * (1 - e)); }
        const trou = i => B.hasard(i) < .34; P.forEach((q, i) => { const r = P[(i + 1) % n], al = trou(i) ? 1 - seg(t, T.paroi + .2 + B.hasard(i + 50), T.paroi + 1 + B.hasard(i + 50)) : 1; const dx = (q[0] - X) * e * .35, dy = (q[1] - Y) * e * .5; B.ligne([[q[0] + dx, q[1] + dy], [r[0] + dx, r[1] + dy]], '#4d7d1f', .3, b * al * (1 - .5 * e)); });
        B.nom(_('paroi', 'wall'), X - w * .3, Y + h / 2 + 1, X - w * .22, Y + h / 2 - .02, seg(t, T.paroi - .3, T.paroi + .2) * (1 - e), { size: .44 }); D.pill(_('bactérie', 'bacterium'), X, Y - h / 2 - .75, { al: b, size: .46, bg: '#7fae45', fg: '#fff' });
        for (let i = 0; i < 6; i++) { const u = ((t - T.pen) / 2.4 + i / 6) % 1; const q = P[Math.floor(i * n / 6)]; faux(L(X + (v ? 0 : 0) + (q[0] - X) * 1.9, q[0], u), L(Y + (q[1] - Y) * 1.9, q[1], u), bump(u, 0, 1) * seg(t, T.pen, T.pen + .4) * (1 - e), .3); }
        D.pill(_('pénicilline', 'penicillin'), v ? 3 : 1.9, v ? 4.8 : 3.4, { al: seg(t, T.pen - .1, T.pen + .3) * (1 - e), size: .44, bg: RED, fg: '#fff' });
        // a human cell, without a wall
        const c = seg(t, T.eclate + .8, T.eclate + 1.5), CX = v ? 0 : 6, CY = v ? -3.6 : .2, R = v ? 1.7 : 2.3; if (c > 0) { const A = Array.from({ length: 30 }, (_x, i) => { const q = i / 30 * 2 * Math.PI; return [CX + R * 1.15 * Math.cos(q) * (1 + .03 * Math.sin(3 * q + t)), CY + R * Math.sin(q) * (1 + .03 * Math.sin(2 * q + t))]; }); B.ligne(A, '#d97a5c', .12, c, { ferme: 1, fond: '#ffd9cc' }); D.ball('#7a5be0', CX + .1, CY, R * .36, c); D.pill(_('ta cellule', 'your cell'), CX, CY - R - .5, { al: c, size: .46 }); B.coche(CX + R * .9, CY + R * .9, .5, seg(t, T.rien6, T.rien6 + .3)); }
      }
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, m = [at('bilan', 0, 'un') - .3, at('bilan', 0, 'un') + .9, at('bilan', 0, 'trois') - .3], r = seg(t, at('bilan', 1, 'retro') - .3, at('bilan', 1, 'retro') + .5), z = v ? .56 : .82;
      const P = v ? [[-2.7, 3.3], [2.7, 3.3], [-2.7, -1.9]] : [[-6.8, .6], [0, .6], [6.8, .6]], N = [_('même endroit|compétitif', 'same place|competitive'), _('ailleurs|non compétitif', 'elsewhere|noncompetitive'), _('pour toujours|irréversible', 'for good|irreversible')];
      P.forEach(([x, y], i) => { const q = Math.max(.3 * seg(t, s, s + .5), seg(t, m[i], m[i] + .6)); B.dans(x, y, z, () => { enzyme(i === 1 ? 1 : 0, 0, 0, 1, q); if (i !== 1) faux(0, SA[1], q); else carre(SB[0] - .1, SB[1], q); if (i === 2) D.bond([0, SA[1] - .55], [0, SA[1] - 1.6], 1, q, .3); }); D.pill(N[i], x, y - (v ? 2.4 : 3.2), { al: q, size: v ? .4 : .44, bg: '#ffffff' }); });
      const X = v ? 2.7 : 0, Y = v ? -1.9 : -3.75; if (v) { ['A', 'B', 'C', 'D'].forEach((c, i) => { D.ball(['#3f8df0', '#a06bf0', '#e8763c', '#d63c30'][i], X - 1.65 + i * 1.1, Y + .5, .38, r, c, { tc: '#fff' }); if (i < 3) D.arrow(X - 1.22 + i * 1.1, Y + .5, X - .98 + i * 1.1, Y + .5, r, INK, .06); }); B.ligne(B.courbe([[X + 1.65, Y], [X + .9, Y - .75], [X - .9, Y - .75], [X - 1.4, Y]]), RED, .1, r, { tirets: [.02, .2] }); D.pill(_('rétroaction', 'feedback'), X, Y - 1.6, { al: r, size: .4, bg: '#ffe6b8' }); }
      else { D.pill(_('rétroaction : le produit final arrête la première enzyme', 'feedback: the end product stops the first enzyme'), X, Y, { al: r, size: .46, bg: '#ffe6b8' }); }
    }
  };
}
