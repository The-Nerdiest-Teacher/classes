const MIR = (() => {
  const H = '#eef0f7', R = '#e23b2e', B = '#3f62e8', V = '#1fa855', A = Org.tetra(H, R, B, V), P = Org.tetra(H, R, B, B);
  /* a lab glove seen flat: s = 1 or -1 (which hand) */
  const gant = (x, y, z, s, al, c = '#4f7fe0') => {
    if (al < .02) return; const D_ = [[[-.62, .55], [-.84, 1.75], .42], [[-.22, .75], [-.28, 2.25], .44], [[.20, .75], [.26, 2.15], .43], [[.60, .55], [.76, 1.65], .38], [[-.62, -.55], [-1.55, .45], .46]], p = ([a, b]) => [x + s * a * z, y + b * z], paume = D.lisse([[-.82, .62], [0, .92], [.80, .62], [.80, -.5], [.55, -1.15], [-.50, -1.15], [-.86, -.4]].map(p), 6, true);
    D.groupe(al, () => { for (const [k, w] of [[sombre(c, .38), .12], [c, 0]]) { D_.forEach(([a, b, l]) => D.ligne([p(a), p(b)], k, (l + w) * z)); D.ligne(paume, k, (.12 + w) * z, 1, { ferme: 1, plein: k }); D.ligne([p([-.42, -1.6]), p([.42, -1.6])], k === c ? clair(c, .25) : k, (.62 + w) * z); } D_.forEach(([a, b]) => D.ligne([p([L(a[0], b[0], .35) - .08 * 1, L(a[1], b[1], .35)]), p([b[0] - .08, b[1]])], clair(c, .45), .07 * z, .8)); });
  };
  /* a place on a protein with three coloured hollows, and the molecule that goes in: M = shape, k = 0 (far) to 1 (in), bon = it fits */
  const poche = (x, y, z, al, o = {}) => { if (al < .02) return; const c = o.c || '#b9a3ee', g = o.actif ? 1 : 0; if (g) D.pic('halo', x, y, 7.5 * z, al * .9 * o.actif); const P = D.lisse([[-2.3, 1.5], [-1.1, 2.15], [.6, 1.95], [2.1, 1.75], [2.5, .2], [2.1, -1.6], [.5, -2.1], [-1.4, -1.95], [-2.45, -.6]].map(([a, b]) => [x + a * z, y + b * z]), 6, true); D.ligne(P, sombre(c, .25), .1 * z, al, { ferme: 1, plein: c }); D.ball_([x, y], 1.62 * z, sombre(c, .16), al); };
  return { A, P, H, R, B, V, gant, poche };
})();
function creerFilm({ at, SC, _, LG }) {
  const m = (s, i, ...n) => Object.fromEntries(n.map(q => [q, at(s, i, q)])), T = {
    0: { ...m(0, 0, 'mains', 'miroir'), ...m(0, 1, 'superposer'), ...m(0, 2, 'chirales') }, 1: { ...m(1, 0, 'quatre', 'image'), ...m(1, 1, 'autre', 'non'), ...m(1, 2, 'chiral', 'enantio'), ...m(1, 3, 'pareils', 'juste') }, 2: { ...m(2, 0, 'un'), ...m(2, 1, 'deux', 'diff'), ...m(2, 2, 'etoile', 'trois'), ...m(2, 3, 'complet', 'bout') },
    3: { ...m(3, 0, 'menthe', 'carvi'), ...m(3, 1, 'recepteurs', 'gant'), ...m(3, 2, 'premier', 'entre'), ...m(3, 3, 'autre', 'odeur') }, 4: { ...m(4, 0, 't231', 'solub'), ...m(4, 1, 'polar'), ...m(4, 2, 'gauche', 'droite'), ...m(4, 3, 'racemique') }, 5: { ...m(5, 0, 'main'), ...m(5, 1, 'ibu', 'enzyme'), ...m(5, 2, 'thalidomide', 'bebes'), ...m(5, 3, 'change'), ...m(5, 4, 'chaque') },
    b: { ...m('bilan', 0, 'quatre', 'image'), ...m('bilan', 1, 'pareil', 'polar', 'corps') }
  };
  const { vu, scene, lab } = Org, { A, P, H, R, B, V, gant, poche } = MIR, dbt = (n, i = 0) => SC[n].beats[i].t0, G = Org.ROUGE, BL = Org.BLEU, VE = Org.VERT, O = '#ffd9b8', MA = '#ddd2fb', op = (t, a) => seg(t, a - .3, a + .15), Am = Org.miroir(A), Pm = Org.miroir(P), MU = { lettres: Org.MUET };
  const glace = (x, y, h, al) => { if (al < .02) return; D.plaque(x, y, .22, h, '#c3d6f3', al, .1); D.ligne([[x, y - h / 2], [x, y + h / 2]], '#7f9bcb', .05, al); for (let i = 0; i < 4; i++) D.ligne([[x - .08, y - h / 2 + .5 + i * h * .25], [x + .08, y - h / 2 + .8 + i * h * .25]], '#ffffff', .05, al * .9); };
  const ok = (x, y, r, al) => { if (al < .02) return; D.ball_([x, y], r * 1.55, '#ffffff', al); D.ligne([[x - r * .75, y], [x - r * .15, y - r * .6], [x + r * .85, y + r * .7]], '#0f8a4a', r * .42, al); };
  /* rings with the colours of another shape, over places already drawn */
  const cercles = (Q, c, al) => Q.slice(1).forEach((q, i) => D.ring(q.x, q.y, q.r * 1.42, al, c[i] === H ? '#8f98ad' : c[i], .13));
  const etoile = (x, y, r, al) => { if (al < .02) return; const p = Array.from({ length: 10 }, (_, i) => { const w = Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .42 : r; return [x + q * Math.cos(w), y + q * Math.sin(w)]; }); D.ligne(p, '#8a5a00', .05, al, { ferme: 1, plein: '#ffb81c' }); };
  const feuille = (x, y, z, al, rot = 0) => { if (al < .02) return; D.tourne(x, y, rot, () => { const b = [], N = 9; for (let i = 0; i <= N * 2; i++) { const u = i / (N * 2), w = Math.sin(Math.PI * u ** .8) * .62 + (i % 2 ? .06 : 0); b.push([x + (u - .5) * 2.6 * z, y + w * z]); } const q = [...b, ...b.slice(1, -1).reverse().map(([a, c]) => [a, 2 * y - c])]; D.ligne(q, '#1c6b35', .05 * z, al, { ferme: 1, plein: '#3fae5a' }); D.ligne([[x - 1.75 * z, y], [x + 1.25 * z, y]], '#1c6b35', .07 * z, al); for (let i = 1; i < 6; i++) for (const s of [-1, 1]) D.ligne([[x + (i * .4 - 1.25) * z, y], [x + (i * .4 - .95) * z, y + s * .42 * z]], '#1f7a3d', .035 * z, al * .8); }); };
  const graine = (x, y, z, al, rot = 0) => { if (al < .02) return; D.tourne(x, y, rot, () => { const p = D.lisse([[-1, .05], [-.3, .32], [.45, .30], [1, -.05], [.4, -.10], [-.3, -.14]].map(([a, b]) => [x + a * z, y + b * z]), 6, true); D.ligne(p, '#4a2c12', .06 * z, al, { ferme: 1, plein: '#8a5a2c' }); D.ligne(D.lisse([[-.85, .06], [-.2, .20], [.45, .16], [.9, -.02]].map(([a, b]) => [x + a * z, y + b * z]), 6), '#e0bd8a', .05 * z, al); D.ligne(D.lisse([[-.8, .0], [-.2, .06], [.45, .04], [.85, -.05]].map(([a, b]) => [x + a * z, y + b * z]), 6), '#e0bd8a', .04 * z, al); }); };
  const graines = (x, y, z, al) => [[-1.1, .2, .4], [.2, .55, -.3], [1.2, -.1, .9], [-.3, -.5, 2.8], [.9, -.8, .1]].forEach(([a, b, r]) => graine(x + a * z, y + b * z, .62 * z, al, r));
  /* the hollows of a pocket: colours seen from the front, for the shape N turned by ry */
  const creux = (N, x, y, z, al, ry) => { if (al < .02) return; const q = Ch.mol3(N, x, y, { ...MU, z, ry, rx: .45, al: 0 }); [2, 3, 4].forEach(i => { D.ball_([q[i].x, q[i].y], q[i].r * 1.5, clair(N.a[i][0], .55), al); D.ring(q[i].x, q[i].y, q[i].r * 1.5, al, N.a[i][0], .09); }); };
  /* the disc that shows in which direction the light vibrates, w = angle */
  const cadran = (x, y, r, w, al, c = '#b4540a') => { if (al < .02) return; D.ball_([x, y], r, '#ffffff', al); D.ring(x, y, r, al, '#7f8dab', .06); D.ligne([[x, y - r * .8], [x, y + r * .8]], '#c9d0de', .04, al, { tirets: 1 }); const a = [x + r * .82 * Math.sin(w), y + r * .82 * Math.cos(w)], b = [2 * x - a[0], 2 * y - a[1]]; D.ligne([b, a], c, .12, al, { fleche: 1 }); D.ligne([a, b], c, .12, al, { fleche: 1 }); };
  const banc = (x, y, z, al, w, t, mol, on = 1) => { if (al < .02) return; const X = q => x + q * z; D.plaque(X(-7.6), y, 1.5 * z, 1.3 * z, '#4b5570', al, .2); D.ball_([X(-6.8), y], .42 * z, '#ffe07a', al); const k = al * on; D.ligne([[X(-6.4), y], [X(7.2), y]], '#ffdf80', .34 * z, k * .75); D.plaque(X(0), y, 6.4 * z, 1.9 * z, 'rgba(188,220,250,.55)', al, .3); D.cadreFin(X(0), y, 6.4 * z, 1.9 * z, al); mol.forEach((c, i) => { const q = Ch.errer(i + 3, t, .22), p = [X(-2.6 + (i % 6) * 1.05), y + (i % 2 ? .45 : -.45) * z]; Ch.mol3(c ? Am : A, p[0] + q[0] * z, p[1] + q[1] * z, { ...MU, z: .24 * z, ry: t * .7 + i, rx: i, al, ombre: false }); }); cadran(X(-4.7), y, .95 * z, 0, al); for (let i = 1; i < 4; i++) { const u = X(-3 + i * 1.5), v = w * i / 4; D.ligne([[u - .5 * z * Math.sin(v), y - .5 * z * Math.cos(v)], [u + .5 * z * Math.sin(v), y + .5 * z * Math.cos(v)]], '#b4540a', .07, k * .8); } cadran(X(5.4), y, 1.15 * z, w, k); };

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, a = scene(t, s), k = seg(t, T[0].superposer - 2.2, T[0].superposer - .4), c = seg(t, T[0].chirales - .8, T[0].chirales), z = v ? 1.35 : 1.5, X = v ? 2.9 : 4.6, y = v ? .3 : -.1, x1 = L(-X, 0, k), x2 = L(X, 0, k), q = a * (1 - c);
      glace(0, y + .2, v ? 6.6 : 6.4, a * op(t, T[0].miroir) * (1 - seg(k, 0, .3)) * (1 - c)); glace(0, y + .2, v ? 6.6 : 6.4, a * c);
      gant(x1, y, z, 1, q, '#4f7fe0'); gant(x2, y, z, -1, q * L(1, .62, k), '#e08a3c'); const f = op(t, T[0].superposer) * q; for (const s_ of [-1, 1]) D.croix(s_ * 1.55 * z, y + .42 * z, .42, f);
      const g = op(t, T[0].mains) * q * (1 - seg(k, 0, .2)); lab(_('main gauche', 'left hand'), x1, y - (v ? 3.5 : 3.55), g, BL, .52); lab(_('main droite', 'right hand'), x2, y - (v ? 3.5 : 3.55), g, O, .52);
      if (c > 0) { const w = .35 * Math.sin(t * .8); Ch.mol3(A, -X, y + .2, { ...MU, z: v ? 1.35 : 1.6, ry: w, rx: .25, al: a * c }); Ch.mol3(Am, X, y + .2, { ...MU, z: v ? 1.35 : 1.6, ry: -w, rx: .25, al: a * c }); lab(_('molécules chirales', 'chiral molecules'), 0, y - (v ? 4.4 : 3.5), a * op(t, T[0].chirales), '#ffe6b8', .58); }
    },

    1(t) {
      const v = D.v, s = SC[1].t0, b1 = dbt(1, 1), b3 = dbt(1, 3), a = scene(t, s, b3), c = scene(t, b3), z = v ? 1.4 : 1.75, X = v ? 2.9 : 4.8, y = v ? .5 : .1, rx = .32;
      const jeu = (M, N, col, al, d0, d1, dd, img) => { const w = seg(t, d0, d1), k = seg(t, d0 + (d1 - d0) * .45, d1 + .3), tour = .5 * Math.sin(Math.max(0, t - d1 - .6) * .9), r0 = .30 * Math.sin((t - s) * .8) * (1 - w), x2 = L(X, 0, k), x1 = L(-X, 0, k); const Q = Ch.mol3(M, x1, y, { ...MU, z, rx, ry: r0 + tour, al: al * dd }); if (k < 1) Ch.mol3(N, x2, y, { ...MU, z, rx, ry: -r0 + Math.PI * seg(w, 0, .6) + tour, al: al * img * (1 - seg(k, .75, 1)) }); if (k > .75) cercles(Q, col, al * seg(k, .75, 1)); return [Q, k]; };
      if (a > 0) {
        const im = op(t, T[1].image), fin = op(t, T[1].enantio), e = seg(t, T[1].chiral - .8, T[1].chiral - .1); glace(0, y, v ? 6.4 : 6.2, a * im * (1 - seg(t, b1 - .1, b1 + .5)) + a * e);
        if (e < 1) { const [Q, k] = jeu(A, Am, [H, R, V, B], a * (1 - e), b1 + .1, T[1].autre + .4, 1, im), q = a * (1 - e); [1, 2].forEach(i => ok(Q[i].x + .85, Q[i].y + .55, .30, q * op(t, T[1].autre + .9))); [3, 4].forEach(i => D.croix(Q[i].x + (Q[i].x > 0 ? .9 : -.9), Q[i].y - .55, .32, q * op(t, T[1].non))); }
        if (e > 0) { Ch.mol3(A, -X, y, { ...MU, z, rx, ry: .3 * Math.sin(t * .8), al: a * e }); Ch.mol3(Am, X, y, { ...MU, z, rx, ry: -.3 * Math.sin(t * .8), al: a * e }); }
        lab(_('quatre groupements différents', 'four different groups'), v ? 0 : -X, v ? 4.9 : -3.4, a * vu(t, T[1].quatre, b1), '#ffe6b8', .48); lab(_('image', 'image'), X, y - (v ? 3.4 : 3.5), a * im * (1 - seg(t, b1 - .1, b1 + .2)), '#d8e6fb', .52); if (e > 0) { etoile(-X + .9, y + .6, .42, a * op(t, T[1].chiral)); etoile(X - .9, y + .6, .42, a * op(t, T[1].chiral)); lab(_('énantiomères', 'enantiomers'), 0, v ? -4.0 : -3.5, a * fin, BL, .58); }
      }
      if (c > 0) { const [Q] = jeu(P, Pm, [H, R, B, B], c, T[1].pareils + .3, T[1].juste - .2, 1, 1); glace(0, y, v ? 6.4 : 6.2, c * (1 - seg(t, T[1].pareils + .2, T[1].pareils + .7))); [1, 2, 3, 4].forEach((i, j) => ok(Q[i].x + (Q[i].x < -1 ? -.95 : .95), Q[i].y + .3, .28, c * op(t, T[1].juste + j * .12))); lab(_('la même molécule : pas chirale', 'the same molecule: not chiral'), 0, v ? -4.0 : -3.5, c * op(t, T[1].juste + .5), G, .54); }
    },

    2(t) {
      const v = D.v, s = SC[2].t0, b1 = dbt(2, 1), b2 = dbt(2, 2), b3 = dbt(2, 3), a = scene(t, s, b3), c = scene(t, b3), z = v ? 2.1 : 2.4, M = Org.plat({ n: 4, G: 'ol', p: 2 });
      if (a > 0) {
        const x = 0, y = v ? .4 : -.4, d = seg(t, T[2].deux - .3, T[2].deux + .3) * (1 - seg(t, T[2].trois - .6, T[2].trois - .2)), o = [[[0], O], [[2, 3], '#cfe0ff'], [[4], '#ffd0ca']].map(([i, q]) => [i, melange('#eef3fb', q, d)]), p0 = Ch.topo(M, x, y, { z, al: 0 }), un = vu(t, T[2].un, b1), tr = op(t, T[2].trois);
        const h = [p0[1][0] - z * .72, p0[1][1] + z * .62]; D.ball_(h, .62, '#e4e7ef', a * d); const Q = Ch.topo(M, x, y, { z, al: a, carbones: 1, w: .1, fond: d > .02 ? o : [] }); D.ligne([Q[1], [L(Q[1][0], h[0], .62), L(Q[1][1], h[1], .62)]], '#6f7a94', .1, a * d); D.big('H', h[0], h[1] - .02, .8, a * d, { c: '#4b5570' });
        D.ring(Q[0][0], Q[0][1], .55, a * un, '#c2262e', .1); lab('3 H', Q[0][0] - .2, Q[0][1] - 1.15, a * un, '#e4e7ef', .56); D.croix(Q[0][0] - 1.5, Q[0][1] - 1.15, .3, a * un);
        D.ring(Q[2][0], Q[2][1], .55, a * tr, '#c2262e', .1); lab('2 H', Q[2][0], Q[2][1] - 1.15, a * tr, '#e4e7ef', .56); D.croix(Q[2][0] + 1.3, Q[2][1] - 1.15, .3, a * tr);
        lab(_('méthyle', 'methyl'), Q[0][0] - (v ? 0 : .3), Q[0][1] - 1.2, a * d, O, .48); lab(_('éthyle', 'ethyl'), (Q[2][0] + Q[3][0]) / 2 + .3, Q[2][1] - 1.2, a * d, '#cfe0ff', .48); etoile(Q[1][0], Q[1][1] - .95, .48, a * op(t, T[2].etoile)); lab(_('butan-2-ol', 'butan-2-ol'), v ? 0 : -7.2, v ? -4.4 : -3.5, a, '#ffffff', .52); lab(_('4 groupements différents', '4 different groups'), v ? 0 : 6.6, v ? 5.0 : 2.4, a * vu(t, T[2].diff, T[2].trois - .3), VE, .5);
      }
      if (c > 0) {
        const N = Org.plat({ n: 6, ram: [[3, 'méthyl']] }), y = v ? .3 : -.1, zz = v ? 1.72 : 2.3, k = op(t, T[2].bout), F = [[[6], O], [[0, 1], '#cfe0ff'], [[3, 4, 5], '#c4ecd3']], p0 = Ch.topo(N, 0, y, { z: zz, al: 0 }), Q = Ch.topo(N, 0, y, { z: zz, al: c, carbones: 1, w: .1, fond: F.map(([i, q]) => [k > .02 ? i : [i.includes(1) ? 1 : i[0]], q]) }); D.ring(Q[2][0], Q[2][1], .5, c * (1 - k), GOLD, .12);
        etoile(Q[2][0], Q[2][1] - .85, .42, c * k); lab(_('méthyle', 'methyl'), Q[6][0] + (v ? 0 : 1.9), Q[6][1] + (v ? -1.15 : .1), c * k, O, .46); lab(_('éthyle', 'ethyl'), Q[0][0] + .3, Q[0][1] - 1.15, c * k, '#cfe0ff', .46); lab(_('propyle', 'propyl'), Q[4][0], Q[4][1] + (Q[4][1] > Q[3][1] ? 1.15 : -1.15), c * k, '#c4ecd3', .46); lab(_('trois fois un C, mais trois groupements différents', 'a C three times, but three different groups').replace(v ? /, / : /§/, ',|'), 0, v ? -4.4 : -3.5, c * op(t, T[2].bout + .3), '#ffffff', .48);
      }
    },

    3(t) {
      const v = D.v, s = SC[3].t0, b1 = dbt(3, 1), b2 = dbt(3, 2), a = scene(t, s, b1), c = scene(t, b1);
      if (a > 0) {
        const X = v ? 0 : 5.0, y1 = v ? 2.6 : .6, y2 = v ? -2.9 : .6, z = v ? .78 : .92, M = MOL.carvoneR, w = .25 * Math.sin(t * .8); Ch.mol3(M, -X, y1, { z, ry: w, al: a * op(t, s + .3), marque: [[4], '#ffb81c', .9] }); Ch.mol3(Org.miroir(M), X, y2, { z, ry: -w, al: a * op(t, s + .3), marque: [[4], '#ffb81c', .9] });
        if (v) D.ligne([[-5.2, -.1], [5.2, -.1]], '#7f9bcb', .07, a, { tirets: 1 }); else glace(0, .5, 6.2, a);
        const k1 = a * op(t, T[3].menthe), k2 = a * op(t, T[3].carvi); if (v) { feuille(-4.1, 4.9, .62, k1, .4); graines(-4.2, -.95, .62, k2); lab(_('menthe verte', 'spearmint'), 3.1, 5.2, k1, VE, .48); lab(_('carvi', 'caraway'), 3.6, -.9, k2, O, .48); } else { feuille(-8.6, -3.0, .85, k1, .35); graines(8.4, -3.0, .8, k2); lab(_('menthe verte', 'spearmint'), -5.0, -3.4, k1, VE, .52); lab(_('carvi', 'caraway'), 5.0, -3.4, k2, O, .52); }
      }
      if (c > 0) {
        /* two receptors: the left one made for A, the right one for its image */
        const X = v ? 2.75 : 4.1, y = v ? -1.3 : -.3, z = v ? 1.02 : 1.25, zm = v ? .98 : 1.2, r2 = Math.PI, in1 = seg(t, T[3].premier - .9, T[3].premier - .1), es = seg(t, T[3].entre - 1.2, T[3].entre - .3), re = seg(t, T[3].autre - 1.4, T[3].autre - .8), in2 = seg(t, T[3].autre - .7, T[3].autre + .1), k = op(t, T[3].recepteurs), od = op(t, T[3].odeur), top = v ? 3.6 : 1.3, ec = v ? 0 : 4.8;
        poche(-X, y, z, c * k, { actif: in1 * .8 }); poche(X, y, z, c * k, { actif: in2 * .8, c: '#a9c6ef' }); creux(A, -X, y, zm, c * k, 0); creux(Am, X, y, zm, c * k, r2);
        const p1 = [L(-X - ec, -X, in1), L(top, y, in1)], out = in1 * es; Ch.mol3(A, p1[0] - (v ? .0 : 0) * out, p1[1], { ...MU, z: zm, rx: .45, ry: 0, al: c * (b2 - .2 < t ? 1 : op(t, T[3].recepteurs)) * (1 - .82 * es * (1 - re)), ombre: in1 < .5 });
        /* the image tries the first one, does not fit, then finds its own */
        const h = [X + ec, top], g = [-X, y + .25], u = es * (1 - re), q = [L(L(h[0], g[0], es), X, re) * 1 , L(L(h[1], g[1], es), L(v ? top - .3 : 1.6, y, in2), re)], sec = .10 * Math.sin(t * 22) * vu(t, T[3].entre - .3, T[3].entre + .5); Ch.mol3(Am, q[0] + sec, q[1], { ...MU, z: zm, rx: .45, ry: r2, al: c * op(t, T[3].recepteurs), ombre: in2 < .5 }); D.croix(-X + 2.5 * z, y + 2.0 * z, .5, c * vu(t, T[3].entre - .1, T[3].autre - 1.3));
        lab(_('récepteur', 'receptor'), -X, y - 2.75 * z, c * k * (1 - in1), MA, .48); lab(_('récepteur', 'receptor'), X, y - 2.75 * z, c * k * (1 - in2), '#d3e2f8', .48); lab(_('menthe', 'mint'), -X, y - 2.75 * z, c * in1, VE, .56); lab(_('carvi', 'caraway'), X, y - 2.75 * z, c * od, O, .56); lab(_('comme un gant', 'like a glove'), 0, v ? 1.5 : 3.6, c * vu(t, T[3].gant, b2 + .3), '#ffe6b8', .5);
      }
    },

    4(t) {
      const v = D.v, s = SC[4].t0, b1 = dbt(4, 1), a = scene(t, s, b1), c = scene(t, b1);
      if (a > 0) {
        const X = v ? 2.7 : 4.6, y = v ? 2.9 : 1.4, z = v ? .5 : .82, w = .3 * Math.sin(t * .8), M = MOL.carvoneR; Ch.mol3(M, -X, y, { z, ry: w, al: a }); Ch.mol3(Org.miroir(M), X, y, { z, ry: -w, al: a }); D.ligne([[0, y + 2.1], [0, y - 2.1]], '#7f9bcb', .07, a, { tirets: 1 });
        [[_('point d’ébullition', 'boiling point'), '231 °C', T[4].t231], [_('masse volumique', 'density'), _('0,96 g/mL', '0.96 g/mL'), (T[4].t231 + T[4].solub) / 2 + .3], [_('solubilité dans l’eau', 'solubility in water'), _('faible', 'low'), T[4].solub]].forEach(([n, q, m], i) => { const k = a * op(t, m), Y = (v ? -.6 : -1.7) - i * (v ? 1.55 : .95); if (v) { lab(n, 0, Y + .1, k, '#ffffff', .42); D.big(q, -3.9, Y + .1 - .0, .56, k); D.big(q, 3.9, Y + .1, .56, k); } else { D.big(q, -6.6, Y, .66, k); D.big(q, 6.6, Y, .66, k); lab(n, 0, Y, k, '#ffffff', .46); D.big('=', -3.7, Y, .6, k, { c: '#7f8dab' }); D.big('=', 3.7, Y, .6, k, { c: '#7f8dab' }); } });
      }
      if (c > 0) {
        const z = v ? .62 : 1.0, dx = v ? .35 : -1.6, Y = v ? [3.8, .5, -2.8] : [2.65, 0, -2.65], g = seg(t, T[4].gauche - .6, T[4].gauche + .6), d = seg(t, T[4].droite - .6, T[4].droite + .6), al1 = c * op(t, b1 + .3), al2 = c * op(t, T[4].gauche - .9), al3 = c * op(t, dbt(4, 3) + .2), W = .95; const tx = i => v ? [2.5, Y[i] - 1.45] : [8.0, Y[i]];
        banc(dx, Y[0], z, al1, -W * g, t, [0, 0, 0, 0, 0, 0]); banc(dx, Y[1], z, al2, W * d, t, [1, 1, 1, 1, 1, 1]); banc(dx, Y[2], z, al3, 0, t, [0, 1, 1, 0, 0, 1]);
        lab(_('vers la gauche', 'to the left'), ...tx(0), c * op(t, T[4].gauche), VE, .46); lab(_('vers la droite', 'to the right'), ...tx(1), c * op(t, T[4].droite), O, .46); lab(_('racémique : 0°', 'racemic: 0°'), ...tx(2), c * op(t, T[4].racemique), '#ffe6b8', .46);
        lab(_('lumière polarisée', 'polarized light'), dx - 4.7 * z + (v ? .6 : .4), Y[0] - (v ? 1.35 : 1.45), c * vu(t, T[4].polar, T[4].gauche - 1), '#ffffff', .42);
      }
    },

    5(t) {
      const v = D.v, s = SC[5].t0, B_ = [1, 2, 3, 4].map(i => dbt(5, i)), a = scene(t, s, B_[0]), c = scene(t, B_[0], B_[1]), d = scene(t, B_[1], B_[2]), e = scene(t, B_[2], B_[3]), f = scene(t, B_[3]);
      if (a > 0) { const N = v ? 5 : 9, pas = v ? 2.2 : 2.25; for (let i = 0; i < N; i++) { const x = (i - (N - 1) / 2) * pas, y = (v ? .6 : .3) + .45 * Math.sin(i * 1.1 + t * .8), x2 = x + pas, y2 = (v ? .6 : .3) + .45 * Math.sin((i + 1) * 1.1 + t * .8); if (i < N - 1) D.ligne([[x, y], [x2, y2]], '#aab3c8', .26, a); } for (let i = 0; i < N; i++) Ch.mol3(A, (i - (N - 1) / 2) * pas, (v ? .6 : .3) + .45 * Math.sin(i * 1.1 + t * .8), { ...MU, z: v ? .62 : .68, rx: .35, ry: 0, al: a * seg(t, s + i * .08, s + .4 + i * .08), ombre: false }); lab(_('acides aminés : tous de la forme L', 'amino acids: all of the L form'), 0, v ? -2.4 : -2.6, a * op(t, T[5].main), '#ffe6b8', .54); }
      if (c > 0) {
        const X = v ? 0 : 4.1, y = v ? -2.0 : -.2, z = v ? 1.05 : 1.25, zm = v ? 1.0 : 1.2, ec = v ? 0 : 4.8, k = seg(t, T[5].ibu + .2, T[5].ibu + 1.2), n = seg(t, T[5].enzyme - 1.0, T[5].enzyme - .1); if (v) { poche(-2.7, y, z, c, { c: '#f1c6a8', actif: k }); poche(2.7, y, z, c, { c: '#f1c6a8' }); creux(A, -2.7, y, zm, c, 0); creux(A, 2.7, y, zm, c, 0); } else { poche(-X, y, z, c, { c: '#f1c6a8', actif: k }); poche(X, y, z, c, { c: '#f1c6a8' }); creux(A, -X, y, zm, c, 0); creux(A, X, y, zm, c, 0); }
        const x = v ? 2.7 : X; Ch.mol3(A, -x - ec * (1 - k), L(v ? 3.2 : 1.3, y, k), { ...MU, z: zm, rx: .45, al: c, ombre: k < .5 }); Ch.mol3(Am, x + ec * (1 - n) + .1 * Math.sin(t * 20) * bump(n, .7, 1), L(v ? 3.2 : 1.3, y + .9, n), { ...MU, z: zm, rx: .45, ry: Math.PI, al: c, ombre: false }); lab(_('soulage la douleur', 'relieves pain'), -x, y - 2.75 * z, c * op(t, T[5].ibu + 1.3), VE, v ? .42 : .52); lab(_('n’entre pas', 'does not fit'), x, y - 2.75 * z, c * op(t, T[5].enzyme), G, v ? .42 : .52); lab(_('ibuprofène', 'ibuprofen'), 0, v ? 5.2 : 3.5, c, '#ffffff', .5); lab('enzyme', 0, v ? y + 2.6 : y - 2.75 * z, c * op(t, T[5].enzyme), '#f8dcc9', .46);
      }
      const Th = (x, y, z, al) => { const Q = Ch.topo('thalidomide', x, y, { z, al, w: .1, fond: [[[4], '#ffe08a']] }); return Q; };
      if (d > 0) { const x = v ? 0 : -4.8, y = v ? 2.4 : .4; Th(x, y, v ? 1.12 : 1.35, d); lab(_('thalidomide', 'thalidomide'), x, y - (v ? 2.7 : 3.2), d, '#ffffff', .52); lab(_('vendue au Canada|d’avril 1961 à mars 1962', 'sold in Canada|April 1961 to March 1962'), v ? 0 : 5.4, v ? -2.2 : 1.5, d * op(t, T[5].thalidomide + .8), '#d8e6fb', .5); lab(_('plus de cent bébés|nés avec des malformations', 'more than a hundred babies|born with malformations'), v ? 0 : 5.4, v ? -4.3 : -1.3, d * op(t, T[5].bebes), G, .5); }
      if (e > 0) { const X = v ? 2.9 : 5.2, y = v ? 1.0 : .5, z = v ? 1.15 : 1.5, p = T[5].change, u = cl((t - p + .3) / 6), n = (1 - Math.cos(Math.PI * 2 * u)) / 2; Ch.mol3(A, -X, y, { ...MU, z, rx: .3, ry: .25 * Math.sin(t), al: e }); Ch.mol3(Am, X, y, { ...MU, z, rx: .3, ry: -.25 * Math.sin(t), al: e }); const k = seg(t, p - .5, p + .2), l = v ? .9 : 1.5; D.arrow(-l, y + .35, l, y + .35, e, INK, .11, k); D.arrow(l, y - .35, -l, y - .35, e, INK, .11, k); lab('R', -X, y - (v ? 2.6 : 3.2), e, BL, .56); lab('S', X, y - (v ? 2.6 : 3.2), e, O, .56); lab(_('dans le corps', 'in the body'), 0, y + (v ? 2.6 : 1.6), e * k, '#ffd0ca', .5); }
      if (f > 0) { const X = v ? 2.75 : 5.0, y = v ? 1.2 : .9, z = v ? 1.05 : 1.3; [[A, -1, BL, 'R'], [Am, 1, O, 'S']].forEach(([M, s_, bg, n], i) => { const k = op(t, T[5].chaque + i * .5), x = s_ * X; D.plaque(x, y - .5, v ? 5.0 : 7.0, v ? 7.6 : 6.6, '#ffffff', f * .8, .3); D.cadreFin(x, y - .5, v ? 5.0 : 7.0, v ? 7.6 : 6.6, f); Ch.mol3(M, x, y + .6, { ...MU, z, rx: .3, ry: s_ * .3 * Math.sin(t), al: f }); lab(n, x - (v ? 1.7 : 2.7), y + (v ? 2.6 : 2.1), f, bg, .5); [_('utile?', 'useful?'), _('sans danger?', 'safe?')].forEach((q, j) => { const Y = y - (v ? 2.4 : 2.0) - j * (v ? 1.0 : .95); D.big(q, x + .3, Y, v ? .46 : .54, f * k, { w: 600 }); D.plaque(x - (v ? 1.8 : 2.2), Y, .5, .5, '#ffffff', f * k, .08); D.cadreFin(x - (v ? 1.8 : 2.2), Y, .5, .5, f * k); ok(x - (v ? 1.8 : 2.2), Y, .17, f * seg(t, T[5].chaque + .9 + j * .4 + i * .2, T[5].chaque + 1.2 + j * .4 + i * .2)); }); }); }
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, b1 = SC.bilan.beats[1].t0, a = scene(t, s), k = seg(t, b1 - .2, b1 + .7), X = v ? 2.8 : L(4.8, 3.4, k), y = v ? L(.6, 2.6, k) : L(.2, 1.5, k), z = L(v ? 1.35 : 1.75, v ? 1.05 : 1.1, k), w = .3 * Math.sin(t * .8), im = op(t, T.b.image);
      glace(0, y, L(6, 4, k), a * im); Ch.mol3(A, -X, y, { ...MU, z, rx: .32, ry: w, al: a }); Ch.mol3(Am, X, y, { ...MU, z, rx: .32, ry: -w, al: a * im }); etoile(-X + .75 * z / 1.3, y + .5, .4 * z / 1.5, a * op(t, T.b.quatre)); etoile(X - .75 * z / 1.3, y + .5, .4 * z / 1.5, a * im);
      const N = [[_('même point|d’ébullition', 'same boiling|point'), '#ffffff', T.b.pareil], [_('lumière : gauche|ou droite', 'light: left|or right'), '#ffe6b8', T.b.polar], [_('récepteurs|et enzymes', 'receptors|and enzymes'), MA, T.b.corps]]; N.forEach(([n, bg, m], i) => { const x = v ? 1.4 : (i - 1) * 7.0, Y = v ? -1.3 - i * 1.65 : -2.9, q = a * op(t, m); lab(n, x, Y, q, bg, .48); if (v) { if (i === 0) D.big('=', -3.0, Y, .9, q); if (i === 1) { cadran(-3.8, Y, .62, -.8, q); cadran(-2.3, Y, .62, .8, q); } if (i === 2) { poche(-3.0, Y, .30, q); } } else { if (i === 0) D.big('=', x, -1.45, .9, q); if (i === 1) { cadran(x - .9, -1.4, .66, -.8, q); cadran(x + .9, -1.4, .66, .8, q); } if (i === 2) poche(x, -1.45, .34, q); } });
    }
  };
}
const PLANCHES = {};
