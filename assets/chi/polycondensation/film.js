/* Condensation polymers. PC.petA/B: flat chains cut in pieces; PC.croit adds the pieces one by one and lets the water go; PC.maillon draws a molecule as a bar with its two ends */
const PC = (() => {
  const E = Ch.ensemble, P = Ch.pose;
  /* PET, piece by piece: diacid, diol, diacid, diol... The atom 0 is the O of the first OH */
  const pet = n => { const E_ = [['O']], t = [null]; let s = 1; for (let i = 0; i < n; i++) { E_.push('|'); if (i % 2 === 0) { E_.push([i ? -60 * s : -60, 'C', i ? -120 * s : -120], [0, 'R']); if (i) s = -s; E_.push([0, 'C', 60 * s]); t.push({ g: 1, d: 1 }); } else { E_.push([-60 * s, 'O'], [0, 'C'], [60 * s, 'C'], [0, 'O']); t.push({ g: 0, d: 0 }); } } if (n % 2) E_.push('|', [-60 * s, 'O']); return Object.assign(Org.trace(E_), { t }); };
  /* the same thing with a flat zigzag: M = shape, L_ = number of chain atoms in each piece, t = its ends */
  const coupe = (s, L_, t, o) => { const M = Org.fil(s, { ...o, brut: 1 }), n = s.length, q = []; L_.forEach((k, i) => { for (let j = 0; j < k; j++) q.push(i); }); M.p = M.f.map((_, i) => i < n ? q[i] : q[M.b.find(b => b[1] === i)[0]]); M.t = t; return M; };
  const joint = (M, k) => { const b = M.b.find(([i, j]) => Math.min(M.p[i], M.p[j]) === k - 1 && Math.max(M.p[i], M.p[j]) === k); return M.p[b[0]] < M.p[b[1]] ? b : [b[1], b[0]]; };
  /* cellulose: rings with an O, every second one upside down */
  const sucre = n => { const f = [['O', 0, 0, 0]], b = [], p = [0], t = [null], met = (e, x, y, k) => { f.push([e, x, y, 0]); p.push(k); return f.length - 1; }; let av = 0, x = 0, y = 0; const h = Math.sqrt(3) / 2; for (let i = 0; i < n; i++) { const s = i % 2 ? -1 : 1, cx = x + h + 1, k = i + 1; if (!i) y = -.5; const V = [180, 120, 60, 0, 300, 240].map((a, q) => met(q === 2 ? 'O' : 'C', cx + Math.cos(a * Math.PI / 180), y + s * Math.sin(a * Math.PI / 180), k)); V.forEach((a, q) => b.push([a, V[(q + 1) % 6], 1])); b.push([av, V[0], 1]); const c6 = met('C', cx - 1, y + s * 2 * h, k), o6 = met('O', cx - .5, y + s * 3 * h, k); b.push([V[1], c6, 1], [c6, o6, 1]); for (const [q, e] of [[4, 1], [5, -1]]) b.push([V[q], met('O', cx + e, y - s * 2 * h, k), 1]); av = met('O', cx + 1 + h, y + s * .5, k); b.push([V[3], av, 1]); x = cx + 1 + h; t.push({ g: 1, d: 0 }); } return { f, b, a: f, p, t }; };
  return {
    pet, coupe, joint, sucre,
    est: { av: E(P('ethanoique', { dx: -2.75 }), P('ethanol', { ry: Math.PI, dx: 2.85, dy: -.1 })), ap: E(P('ethanoate_ethyle', { ry: Math.PI, dy: -.1 }), P('eau', { dx: .1, dy: -2.5 })), carte: [0, 1, 2, 10, 9, 8, 4, 5, 6, 14, 15, 11, 12, 13, 3, 7, 16] },
    /* u = number of pieces already in place (with a fraction: the next one is coming). x, y = place of the origin of the shape */
    croit(M, u, x, y, z, al, o = {}) {
      if (al < .02) return; const k = Math.floor(u), f = u - k, n = M.t.length - 1, J = M.f.map((_, i) => i), dans = a => J.filter(i => a(M.p[i])), fd = (S, G) => (G || []).map(([I, c]) => [I.filter(i => S.de.includes(i)).map(i => S.de.indexOf(i)), c]).filter(q => q[0].length), des = (S, dx, a) => Ch.topo(S, x + dx, y, { z, al: a, w: o.w || .1, fond: fd(S, o.fond) });
      const bout = q => { const j = M.b.find(([a, b]) => Math.min(M.p[a], M.p[b]) === q && Math.max(M.p[a], M.p[b]) === q + 1); return j && [joint(M, q + 1)[1]]; }, cap = q => M.t[q] && M.t[q].d && bout(q) ? { [bout(q)[0]]: 'O' } : {};
      if (f < .001 || k >= n) return des(Org.sous(M, dans(p => p <= k), cap(k)), 0, al); const pr = o.pres || 2.0, lie = f >= .72, [a, b] = joint(M, k + 1), dx = f < .5 ? L(o.de || 9, pr, ez(f / .5)) : L(pr, 0, ez(seg(f, .5, .72))), part = seg(f, .48, .58);
      if (lie) des(Org.sous(M, dans(p => p <= k + 1), cap(k + 1)), 0, al); else { des(Org.sous(M, dans(p => p <= k), part < .5 ? cap(k) : {}), 0, al); des(Org.sous(M, dans(p => p === k + 1), { ...(part < .5 && M.t[k + 1].g ? { [a]: 'O' } : {}), ...cap(k + 1) }), dx, al * seg(f, 0, .12)); }
      const s = o.vers || 1, m = [(M.f[a][1] + M.f[b][1]) / 2, (M.f[a][2] + M.f[b][2]) / 2], e = ez(seg(f, .5, 1)); if (part > .3) Ch.mol3('eau', x + m[0] * z + e * .5, y + m[1] * z + s * (.95 + 1.8 * e) * (o.mont || 1), { z: o.ze || .75, al: al * seg(f, .5, .6) * (1 - seg(f, .9, 1)), ombre: false });
    },
    /* a molecule seen from far: a bar and two ends. 'a' = COOH, 'o' = OH, 'n' = NH2, 'c' = CH3 (does not react), 'e' = ester, 'm' = amide, '' = nothing drawn */
    BOUT: { a: ['COOH', '#e5604c'], o: ['OH', '#2f9e6e'], n: ['NH₂', '#4a74e8'], c: ['CH₃', '#a9b1c2'], e: ['ester', '#ffcf5a'], m: ['amide', '#b59cf5'] },
    maillon(d, x, y, w, g, dr, al, c = '#c9d2e4', r = .62, h = .36) { if (al < .02) return; d.ligne([[x - w / 2, y], [x + w / 2, y]], sombre(c, .25), h, al); d.ligne([[x - w / 2, y], [x + w / 2, y]], c, h * .76, al); [[g, -1], [dr, 1]].forEach(([q, s]) => { if (q) this.bout(d, q, x + s * w / 2, y, r, al); }); },
    bout(d, q, x, y, r, al) { const [n, c] = this.BOUT[q]; d.ball(c, x, y, r, al, LG === 'en' || n !== 'ester' ? n : 'ester', { ts: n.length > 3 ? .52 : .7, tc: q === 'e' || q === 'c' ? INK : '#ffffff' }); },
    /* chains seen from far: they fold (e = 0) or lie side by side (e = 1), with the hydrogen bonds between them */
    fils(d, x, y, w, h, n, e, t, al, liens = 0) { const N = 60, pt = (j, u) => [x + (u - .5) * w, y + (j / (n - 1) - .5) * h * L(1, .82, e) + (1 - e) * (.55 * Math.sin(u * 15 + j * 2.3 + .4 * Math.sin(t * .9 + j)) + .38 * Math.sin(u * 27 + j * 4.1 - t * .5)) + .05 * Math.sin(u * 90)]; if (liens > .02) for (let j = 0; j < n - 1; j++) for (let i = 1; i < 12; i++) { const u = (i + (j % 2) * .5) / 12; if (u > .97) continue; const a = pt(j, u), b = pt(j + 1, u); d.ligne([[a[0], a[1] + .1], [b[0], b[1] - .1]], '#c2262e', .07, al * liens * seg(liens, i / 26, i / 26 + .3), { tirets: [.12, .1] }); } for (let j = 0; j < n; j++) d.ligne(Array.from({ length: N + 1 }, (_, i) => pt(j, i / N)), ['#1f55e0', '#0f7a45', '#b4540a', '#7a55d8', '#2f8fa8', '#c2262e'][j % 6], .14, al); },
    gilet(x, y, h, al) { if (al < .02) return; const g = D.g, k = h * D.u; D.pic('ombre', x, y, h * .9, al * .5, 0, .2); g.save(); g.globalAlpha = al; g.translate(D.X(x), D.Y(y)); g.scale(k, -k); const tr = (f, c, s) => { g.beginPath(); f(); if (c) { g.fillStyle = c; g.fill(); } if (s) { g.strokeStyle = s; g.lineWidth = .014; g.lineJoin = 'round'; g.stroke(); } }; const q = g.createLinearGradient(-.4, 0, .4, 0); [[0, '#2b3550'], [.3, '#53628a'], [.55, '#46547a'], [1, '#232c44']].forEach(([a, c]) => q.addColorStop(a, c)); tr(() => { g.moveTo(-.38, .02); g.lineTo(.38, .02); g.lineTo(.38, .56); g.quadraticCurveTo(.26, .66, .29, .97); g.lineTo(.14, .97); g.quadraticCurveTo(.12, .74, 0, .74); g.quadraticCurveTo(-.12, .74, -.14, .97); g.lineTo(-.29, .97); g.quadraticCurveTo(-.26, .66, -.38, .56); g.closePath(); }, q, '#1b2235'); for (const Y of [.14, .27, .40]) tr(() => { g.moveTo(-.36, Y); g.lineTo(.36, Y); }, null, 'rgba(255,255,255,.22)'); tr(() => g.roundRect(-.27, .43, .24, .17, .02), '#3a4666', '#1b2235'); tr(() => g.roundRect(-.40, .10, .10, .12, .02), '#1b2235'); tr(() => g.roundRect(.30, .10, .10, .12, .02), '#1b2235'); g.restore(); }
  };
})();
Object.assign(MOL, { mhet:{a:[['O',5.37,0.16,0],['C',4.45,-0.82,0],['O',4.77,-2,0],['C',3.06,-0.3,0],['C',2,-1.23,0],['C',0.68,-0.78,0],['C',0.39,0.59,0],['C',1.45,1.51,0],['C',2.78,1.07,0],['C',-1,1.12,0],['O',-1.27,2.31,0],['O',-1.9,0.1,0],['C',-3.27,0.53,0],['C',-4.16,-0.7,0],['O',-5.53,-0.32,0],['H',6.22,-0.32,0],['H',2.21,-2.29,0],['H',-0.12,-1.52,0],['H',1.24,2.58,0],['H',3.58,1.8,0],['H',-3.47,1.14,-0.89],['H',-3.47,1.14,0.89],['H',-3.97,-1.32,0.88],['H',-3.97,-1.32,-0.88],['H',-6.06,-1.14,0]],b:[[0,1,1],[1,2,2],[1,3,1],[3,4,1],[4,5,2],[5,6,1],[6,7,2],[7,8,1],[6,9,1],[9,10,2],[9,11,1],[11,12,1],[12,13,1],[13,14,1],[8,3,2],[0,15,1],[4,16,1],[5,17,1],[7,18,1],[8,19,1],[12,20,1],[12,21,1],[13,22,1],[13,23,1],[14,24,1]],f:[['O',3.02,-2.01,1,0],['C',3.03,-1.01,0,0],['O',3.89,-0.51,0,0],['C',2.16,-0.5,0,0],['C',2.17,0.5,1,0],['C',1.3,1,1,0],['C',0.43,0.5,0,0],['C',0.43,-0.5,1,0],['C',1.29,-1,1,0],['C',-0.43,1.01,0,0],['O',-0.43,2.01,0,0],['O',-1.3,0.51,0,0],['C',-2.16,1.01,2,0],['C',-3.03,0.52,2,0],['O',-3.89,1.02,1,0]]} });
PC.mhet = (() => { const ap0 = Ch.pose('mhet', { ry: Math.PI }), ap = Ch.ensemble(ap0, Ch.pose('eau', { dx: 2.6, dy: -2.7 })), a = Ch.pose(Org.caler('terephtalique', ap0, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => [i, i])), { dx: -1.6 }), b = Ch.pose(Org.caler('glycol', ap0, [[3, 11], [2, 12], [1, 13], [0, 14]]), { dx: 2.2, dy: -.2 }), av = Ch.ensemble(a, b), n = MOL.terephtalique.a.length; return { av, ap, n, carte: Org.carte(av, ap, [...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => [i, i]), [11, n + 3], [12, n + 2], [13, n + 1], [14, n], [MOL.mhet.a.length, 11]]) }; })();
PC.PET4 = PC.pet(4); PC.PET3 = PC.pet(3); PC.PETu = Org.trace([['C'], [0, 'O'], [-60, 'C', -120], [0, 'R'], [0, 'C', 60], [-60, 'O'], [0, 'C'], [60, 'C'], [0, 'C']], { centre: 1 }); PC.PETu.bouts = [0, PC.PETu.f.length - 1];
PC.NYL = PC.coupe('OCCCCCCNCCCCCCN', [1, 6, 8], [null, { g: 1, d: 1 }, { g: 0, d: 0 }], { O: [1, 6] });
PC.NYLu = Org.fil('CCCCCCCNCCCCCCNC', { O: [1, 6] }); PC.NYLu.bouts = [0, 15];
PC.SOIE = PC.coupe('NCCNCCNCCNCCO', [3, 3, 3, 4], [{ g: 0, d: 1 }, { g: 0, d: 1 }, { g: 0, d: 1 }, { g: 0, d: 0 }], { O: [2, 5, 8, 11], r: { 4: 'C', 10: 'C' } });
PC.SUC = PC.sucre(4);

function creerFilm({ at, SC, _, LG }) {
  const m = (s, i, ...n) => Object.fromEntries(n.map(q => [q, at(s, i, q)])), T = {
    0: { ...m(0, 0, 'ester', 'eau', 'fini'), ...m(0, 1, 'deux', 'continue') }, 1: { ...m(1, 0, 'diacide', 'diol', 'eau'), ...m(1, 1, 'acide', 'autre', 'pet') }, 2: { ...m(2, 0, 'diamine', 'amide'), ...m(2, 1, 'nylon', 'becher', 'fil') }, 3: { ...m(3, 0, 'co', 'hydrogene'), ...m(3, 1, 'etire', 'alignent', 'solide') },
    4: { ...m(4, 0, 'cycles', 'droite'), ...m(4, 1, 'feuilles', 'acier', 'gilets') }, 5: { ...m(5, 0, 'amine', 'proteine'), ...m(5, 1, 'glucoses', 'cellulose', 'eau') }, 6: { ...m(6, 0, 'hydrolyse', 'eau', 'coupe'), ...m(6, 1, 'monomeres', 'polyethylene') }, b: { ...m('bilan', 0, 'addition', 'condensation'), ...m('bilan', 1, 'carbones', 'ester', 'amide') }
  };
  const { scene, lab } = Org, dbt = (n, i = 0) => SC[n].beats[i].t0, op = (t, a) => seg(t, a - .3, a + .15), B_ = '#1f55e0', AC = '#ffcfc8', AL = '#c4ecd3', AM = '#cfe0ff', OR = '#ffe3a1', VI = '#ddd2fb';
  const coupeSi = (x, y, w, h, f) => { const g = D.g; g.save(); g.beginPath(); g.rect(D.X(x - w / 2), D.Y(y + h / 2), w * D.u, h * D.u); g.clip(); f(); g.restore(); };
  /* a sheet of three chains with their hydrogen bonds. A = [shape of a chain, places of the pairs O, N] */
  const tirets = (a, b, al) => D.ligne([a, b], '#c2262e', .09, al, { tirets: [.14, .12] });

  return {
    0(t) {
      const v = D.v, b1 = dbt(0, 1), a = scene(t, SC[0].t0, b1), c = scene(t, b1);
      if (a > 0) {
        const k = seg(t, T[0].ester - .9, T[0].eau + .4), z = v ? .98 : 1.35, y = v ? .6 : .5, R = PC.est, kf = op(t, T[0].fini), P = Ch.reaction(R.av, R.ap, R.carte, k, 0, y, { z, al: a, ombre: false, marque: [[2, 3, 7, 16, 10], '#ffd257', a * (1 - seg(k, .2, .5)) * .9] });
        lab(_('acide', 'acid'), v ? -2.9 : -3.9, y + (v ? 2.4 : 2.7), a * (1 - seg(k, 0, .2)), AC, .56); lab(_('alcool', 'alcohol'), v ? 2.7 : 3.9, y + (v ? 2.4 : 2.7), a * (1 - seg(k, 0, .2)), AL, .56); lab('ester', 0, y + (v ? 2.4 : 2.7), a * seg(k, .85, 1), OR, .56); lab(_('eau', 'water'), v ? 2.2 : 2.8, y - 2.5 * z, a * op(t, T[0].eau) * seg(k, .85, 1), AM, .5);
        if (kf > .02 && P.length) for (const i of [0, 8]) { const p = P[i]; if (p) D.ring(p.x, p.y, 1.42 * z, a * kf, '#c2262e', .09); } lab(_('plus rien à attacher', 'nothing left to link'), v ? 0 : -5.6, v ? -4.0 : -2.9, a * kf, '#ffffff', .54);
      }
      if (c > 0) {
        const w = v ? 2.7 : 3.5, r = v ? .62 : .72, x0 = v ? -3.6 : -7.6, y = v ? .2 : .2, per = 1.05, t0 = b1 + .5, u = Math.max(0, (t - t0) / per), k = Math.floor(u), f = u - k, vis = v ? 3 : 5, pas = w + .25, cam = Math.max(0, L(k, k + 1, ez(seg(f, .3, .8))) - vis + 1) * pas, ty = i => i % 2 ? 'o' : 'a', co = i => i % 2 ? '#bfe3cf' : '#f3c9c1';
        for (const q_ of [0, 1]) { if (q_) { const i = k + 1; PC.maillon(D, x0 + i * pas + w / 2 - cam - (v ? 1.4 : 1.6) + (1 - ez(seg(f, 0, .5))) * (v ? 4.5 : 7) + .9 * (1 - seg(f, .4, .55)), y, w, '', '', c * seg(f, 0, .2), co(i)); } for (let i = Math.max(0, k - vis - 1); i <= k; i++) { const X = x0 + i * pas + w / 2 - cam - (v ? 1.4 : 1.6); if (q_ === 0) { PC.maillon(D, X, y, w, '', '', c, co(i)); continue; } if (!i) PC.bout(D, 'a', X - w / 2, y, r, c); if (i < k || f > .55) PC.bout(D, 'e', X + w / 2 + .12, y, r, c); else PC.bout(D, ty(i), X + w / 2, y, r, c); } }
        { const i = k + 1, X = x0 + i * pas + w / 2 - cam - (v ? 1.4 : 1.6) + (1 - ez(seg(f, 0, .5))) * (v ? 4.5 : 7) + .9 * (1 - seg(f, .4, .55)), q = c * seg(f, 0, .2); if (f < .55) PC.bout(D, ty(i), X - w / 2, y, r, q); PC.bout(D, ty(i), X + w / 2, y, r, q); const xj = x0 + k * pas + w + .12 - cam - (v ? 1.4 : 1.6), e = ez(seg(f, .5, 1)); Ch.goutte(xj + e * .4, y + 1.0 + e * (v ? 1.1 : 1.7), .32, '#5fb3ee', c * seg(f, .5, .6) * (1 - seg(f, .88, 1))); }
        lab(_('deux bouts qui réagissent', 'two ends that react'), 0, v ? 3.8 : 3.4, c * op(t, T[0].deux), '#ffffff', .56); lab(_('et une eau de plus à chaque lien', 'and one more water at each link'), 0, v ? -2.6 : -2.5, c * op(t, T[0].continue), AM, v ? .46 : .54);
      }
    },

    1(t) {
      const v = D.v, b1 = dbt(1, 1), a = scene(t, SC[1].t0, b1), c = scene(t, b1);
      if (a > 0) {
        const k = seg(t, T[1].eau - 2.3, T[1].eau + .2), R = PC.mhet, z = v ? L(.70, .82, k) : L(1.0, 1.2, k), y = v ? .5 : L(.1, -.1, k), kp = a * op(t, T[1].diol + .3) * (1 - seg(k, .2, .5)); Ch.reaction(R.av, R.ap, R.carte, k, v ? 0 : 0, y, { z, al: a, ombre: false, rx: .35, marque: [[11, 17, R.n + 9], '#ffd257', kp * .95] });
        lab(_('diacide', 'diacid'), v ? -2.4 : -3.6, y - (v ? 3.0 : 3.6), a * op(t, T[1].diacide) * (1 - seg(k, 0, .2)), AC, .56); lab('diol', v ? 3.7 : 5.6, y - (v ? 3.0 : 3.6), a * op(t, T[1].diol) * (1 - seg(k, 0, .2)), AL, .56); lab('ester', 1.27 * z + (v ? 1.7 : 1.9), y + 2.5 * z, a * seg(k, .85, 1), OR, .56); lab(_('eau', 'water'), v ? 4.2 : 5.2, y - 2.6 * z, a * seg(k, .85, 1), AM, .5);
      }
      if (c > 0) {
        const M = PC.PET4, z = v ? .62 : 1.08, W = 16.5, x = v ? -5.0 : -8.9, kp = op(t, T[1].pet - .3), y = (v ? 1.2 : 1.9) + kp * (v ? 2.0 : 1.6), k2 = seg(t, T[1].acide + .7, T[1].autre - .9), k3 = seg(t, T[1].autre - .8, T[1].autre + .8), u = 2 + (k3 > 0 ? 1 + k3 : k2), ka = op(t, T[1].acide) * (1 - seg(k2, 0, .1)), iA = [0, 1, 2], fin = PC.joint(M, 3)[0], P0 = [x + M.f[fin][1] * z, y + M.f[fin][2] * z];
        PC.croit(M, u >= 4 ? 4 : u, x, y, z, c, { fond: [[iA, melange('#eef3fb', AC, ka)], [[fin], melange('#eef3fb', AL, ka)]].filter(() => ka > .3), de: v ? 8 : 9, vers: -1, ze: v ? .6 : .8 });
        lab(_('acide', 'acid'), x + .6, y + (v ? 1.3 : 1.7), c * ka, AC, .5); lab(_('alcool', 'alcohol'), P0[0], y + (v ? 1.3 : 1.7), c * ka, AL, .5);
        if (kp > .02) { Org.crochets(PC.PETu, v ? 0 : -3.2, v ? -.6 : -2.05, { z: v ? .98 : 1.12, al: c * kp, t: 1.75, w: .1 }); Org.objet('bouteille', v ? 1.9 : 6.6, v ? -5.5 : -4.0, v ? 3.0 : 4.2, c * kp); lab('PET', v ? -1.5 : 9.1, v ? -4.0 : -2.0, c * kp, '#ffffff', .7); }
      }
    },

    2(t) {
      const v = D.v, b1 = dbt(2, 1), a = scene(t, SC[2].t0, b1), c = scene(t, b1), M = PC.NYL, h = Math.sqrt(3) / 2;
      if (a > 0) {
        const z = v ? .67 : 1.24, pres = v ? 1.9 : 2.0, k = seg(t, T[2].amide - 2.4, T[2].amide), y = v ? .6 : .2, x = -(14 * h) / 2 * z - (k < .72 ? 0 : 0), kd = op(t, T[2].diamine), ox = -pres / 2 * z, O6 = M.f.length - 1;
        if (k <= 0) { const S = Org.sous(M, M.f.map((_, i) => i).filter(i => M.p[i] <= 1), { 7: 'O' }), Q = Org.sous(M, M.f.map((_, i) => i).filter(i => M.p[i] === 2)); Ch.topo(S, x + ox, y, { z, al: a, w: .1, fond: [[[S.de.indexOf(6), S.de.indexOf(O6), S.de.indexOf(7)], melange('#ffffff', AC, op(t, T[2].amide - 3.2))]].filter(() => t > T[2].amide - 3.2) }); Ch.topo(Q, x + ox + pres * z + (1 - ez(kd)) * 5, y, { z, al: a * kd, w: .1, fond: t > T[2].amide - 3.2 ? [[[0], AM]] : [] }); }
        else PC.croit(M, k >= 1 ? 2 : 1 + L(.5, 1, k), x + ox * (1 - seg(k, 0, .44)), y, z, a, { pres, vers: 1, ze: v ? .7 : 1.0, mont: 1.2, fond: k > .5 ? [[[6, O6, 7], AM]] : [] });
        const xm = x + 6.5 * h * z; lab(_('diacide', 'diacid'), x + 3 * h * z + ox, y - (v ? 2.0 : 2.9), a * (1 - seg(k, 0, .3)), AC, .56); lab('diamine', x + 10.5 * h * z + ox + pres * z, y - (v ? 2.0 : 2.9), a * kd * (1 - seg(k, 0, .3)), AM, .56); lab('amide', xm, y + (v ? -1.9 : -2.5), a * seg(k, .8, 1), AM, .6);
      }
      if (c > 0) {
        const z = v ? .74 : .88, x = v ? .1 : -3.4, y = v ? 3.6 : 1.4, kn = op(t, T[2].nylon - .6), k6 = seg(t, b1 + .2, T[2].nylon - .5); const P = Org.crochets(PC.NYLu, x, y, { z, al: c, k: kn, t: 1.6, w: .1 }), X = i => P[i] ? P[i][0] : 0; if (P.length) { D.accolade(X(1) - .2, X(6) + .2, y - 1.9 * z, .25, c * k6, INK); D.accolade(X(7) + .1, X(14) - .1, y - 1.9 * z, .25, c * seg(k6, .4, 1), INK); D.big('6 C', (X(1) + X(6)) / 2, y - 1.9 * z - .75, .56, c * k6, { w: 700 }); D.big('6 C', (X(7) + X(14)) / 2, y - 1.9 * z - .75, .56, c * seg(k6, .4, 1), { w: 700 }); }
        lab('nylon 6,6', v ? -3.2 : -3.4, v ? .2 : -2.7, c * kn, '#ffffff', .62);
        const kb = c * op(t, T[2].becher - .4), xb = v ? 1.6 : 7.2, yb = v ? -5.4 : -3.9, H = v ? 2.9 : 3.3, yr = yb + H + (v ? 1.9 : 2.5), tire = Math.max(0, t - T[2].fil + .9), tour = tire * 1.6, r = v ? .62 : .8, lev = seg(t, T[2].fil - .9, T[2].fil + .2), yi = yb + H * .36;
        Ch.verre('becher', xb, yb, H, { al: kb, niveau: .62, couleur: '#f3d9a4', surface: '#f3d9a4', opaque: .5, dans: (Q, w) => { const g = D.g; g.globalAlpha = kb * .75; g.fillStyle = '#a9d3f5'; g.fillRect(D.X(xb - 3), D.Y(yi), 6 * D.u, 3 * D.u); g.fillStyle = '#ffffff'; g.fillRect(D.X(xb - 3), D.Y(yi + .06), 6 * D.u, .12 * D.u); g.globalAlpha = 1; } });
        if (kb > .02 && lev > 0) { const top = L(yi, yr - r, lev), w = Array.from({ length: 13 }, (_, i) => { const q = i / 12; return [xb + (lev >= 1 ? r * seg(q, .6, 1) : 0) + .03 * Math.sin(q * 9 - t * 5), L(yi, top + (lev >= 1 ? r : 0), q)]; }); D.ligne([[xb - .55, yi], [xb, yi + .5], [xb + .55, yi]], '#ffffff', .12, kb); D.ligne(w, '#c9bfae', .17, kb); D.ligne(w, '#ffffff', .11, kb); }
        if (kb > .02) { const g = D.g; D.ball_([xb, yr], r + .12 * seg(tire, 0, 6) + .06, '#c9bfae', kb); D.ball_([xb, yr], r + .12 * seg(tire, 0, 6), '#fbf8f1', kb); D.ball_([xb, yr], r * .62, '#b98355', kb); D.ball_([xb, yr], r * .16, '#5b4630', kb); for (const q of [0, 1, 2]) { const an = -tour + q * 2.094; D.ligne([[xb + r * .2 * Math.cos(an), yr + r * .2 * Math.sin(an)], [xb + r * .55 * Math.cos(an), yr + r * .55 * Math.sin(an)]], '#7a5636', .08, kb); } }
        lab('diamine', v ? -2.4 : 3.6, yb + .55, kb, '#a9d3f5', .48); lab(_('diacide', 'diacid'), v ? -2.4 : 3.6, yb + H * .52, kb, '#f3d9a4', .48);
      }
    },

    3(t) {
      const v = D.v, b1 = dbt(3, 1), a = scene(t, SC[3].t0, b1), c = scene(t, b1), h = Math.sqrt(3) / 2;
      if (a > 0) {
        const z = v ? .84 : .86, D_ = 3.2, n = v ? 17 : 27, x0 = -(n - 1) / 2 * h * z, y0 = -3.45 * z, kc = op(t, T[3].co), kh = seg(t, T[3].hydrogene - .6, T[3].hydrogene + .8), co = ['#eef3fb', '#ffffff'], seq = 'NCCCCCCNCCCCCC', dep = v ? 3 : 6;
        const at_ = []; for (let j = 0; j < 3; j++) { const ks = Array.from({ length: n }, (_, i) => mod(i + dep - j, 14)), s = ks.map(k => seq[k]).join(''), M = Org.fil(s, { brut: 1, bas: (dep - j) % 2 === 0 ? 1 : 0, O: ks.flatMap((k, i) => k === 8 || k === 13 ? [i] : []) }), F = []; const ni = [...s].flatMap((e, i) => e === 'N' ? [i] : []), oi = M.f.flatMap((q, i) => q[0] === 'O' ? [i] : []); if (kc > .1) { F.push([ni, melange('#ffffff', AM, kc)], [oi, melange('#ffffff', AC, kc)]); } const glis = (1 - seg(t, SC[3].t0, SC[3].t0 + .9)) * (j - 1) * 2, P = Ch.topo(M, x0 + glis, y0 + j * D_ * z, { z, al: a, w: .1, fond: F, lettres: Object.fromEntries([0, n - 1].map(i => [i, s[i] === 'N' ? 'NH' : ''])) }); at_.push({ P, ni, oi, haut: i => M.f[i][2] }); }
        for (let j = 0; j < 2; j++) { const bas = at_[j], ht = at_[j + 1], paire = (A, B) => { for (const i of A.oi) for (const k of B.ni) { const p = A.P[i], q = B.P[k]; if (Math.abs(p[0] - q[0]) < .1 && Math.abs(p[1] - q[1]) < 1.9 * z) { const s = Math.sign(q[1] - p[1]); tirets([p[0], p[1] + s * .34 * z], [p[0], q[1] - s * .86 * z], a * seg(kh, 0, .6)); } } }; paire(bas, ht); paire(ht, bas); }
        lab(_('liaisons hydrogène', 'hydrogen bonds'), 0, v ? -4.7 : 0, v ? a * op(t, T[3].hydrogene) : 0, '#ffffff', .56);
      }
      if (c > 0) {
        const e = ez(seg(t, T[3].etire, T[3].alignent + .5)), kl = seg(t, T[3].alignent, T[3].alignent + 1.1), ks = op(t, T[3].solide), W = v ? 10.2 : 15.5, H = v ? 5.2 : 4.2, Y = v ? 2.2 : 1.1; D.plaque(0, Y, W, H, '#ffffff', c, .2); coupeSi(0, Y, W - .2, H - .2, () => PC.fils(D, 0, Y, W + .8, H * .78, v ? 5 : 5, e, t, c, kl));
        const yf = v ? -2.6 : -2.1, lg = L(v ? 2.2 : 3.6, v ? 8.2 : 13.5, e), ep = L(.62, .17, e), f_ = ks * .35, bal = .06 * Math.sin(t * 2.2) * ks; for (const [cc, q] of [['#c9bfae', 1], ['#fbf8f1', .72]]) D.ligne([[-lg / 2, yf], [bal, yf - f_], [lg / 2, yf]], cc, ep * q, c); for (const s of [-1, 1]) { D.plaque(s * (lg / 2 + .3), yf, .7, .9, '#6b7690', c, .12); if (e < 1 && e > 0) D.arrow(s * (lg / 2 + .9), yf, s * (lg / 2 + 2.1), yf, c * bump(e, 0, 1), B_, .12); }
        if (ks > .02) { const xm = bal * 1.6, ym = yf - f_ - 1.35; D.ligne([[bal, yf - f_], [xm, ym + .5]], '#6b7690', .07, c * ks); D.plaque(xm, ym, 1.5, .95, '#8d97aa', c * ks, .14); D.plaque(xm, ym + .22, 1.3, .3, '#b9c1d0', c * ks, .1); }
        lab(_('le fil', 'the thread'), v ? -3.7 : -8.6, yf - 1.3, c * (1 - ks), '#ffffff', .5); lab(_('liaisons hydrogène', 'hydrogen bonds'), v ? 0 : 0, Y + H / 2 + .55, c * op(t, T[3].alignent + .4), AC, .5);
      }
    },

    4(t) {
      const v = D.v, b1 = dbt(4, 1), a = scene(t, SC[4].t0, b1), c = scene(t, b1), kev = (n, cc) => { const E = [['C']]; for (let i = 0; i < n; i++) E.push([0, 'R'], ...(i % 2 ? [[0, 'N'], [60, 'C', 120]] : [[0, 'C', 60], [-60, 'N']])); return Org.trace(E, { centre: 1 }); };
      if (a > 0) {
        const n = v ? 3 : 5, M = kev(n), z = v ? .74 : .86, y = v ? -1.6 : -1.3, kc = op(t, T[4].cycles), kd = op(t, T[4].droite), cy = M.s.filter(Array.isArray).flat(), der = M.s[M.s.length - 1]; if (M.f[der][0] === 'N') M.f[der][3] = 1;
        const N = v ? 26 : 40, p = v ? .38 : .42, pts = Array.from({ length: N }, (_, i) => { const q = i - (N - 1) / 2; return [q * p, (v ? 2.8 : 2.3) + .75 * Math.sin(q * .34 + t * 1.1) * Math.sin(q * .13 + t * .5) + .28 * Math.sin(q * .8 - t * 1.6) + (i % 2 ? .11 : -.11)]; }); D.ligne(pts, '#1f55e0', .16, a); lab('nylon', v ? -4.2 : -8.6, v ? 4.9 : 3.8, a, AM, .54);
        Ch.topo(M, 0, y, { z, al: a, w: .1, fond: kc > .1 ? cy.length && M.s.filter(Array.isArray).map(q => [q, melange('#ffffff', OR, kc)]) : [], lettres: { 0: '' } }); lab('kevlar', v ? -4.0 : -8.6, y + (v ? 1.9 : 1.9), a, OR, .54);
        const yr = y - (v ? 2.1 : 2.0), w = v ? 10.4 : 19.4; D.plaque(0, yr, w, .85, '#f3d48a', a * kd, .06); D.cadreFin && D.cadreFin(0, yr, w, .85, a * kd); for (let i = 1; i < w / .38 - 1; i++) D.ligne([[-w / 2 + i * .38, yr + .42], [-w / 2 + i * .38, yr + (i % 5 ? .2 : .02)]], '#7a5a1e', .035, a * kd);
      }
      if (c > 0) {
        const X = v ? 0 : -4.7, Y = v ? 2.5 : 0, W = v ? 10.6 : 11.2, H = v ? 5.8 : 7.6, z = v ? .74 : .84, D_ = 3.15, M = kev(4), kh = seg(t, T[4].feuilles - .4, T[4].feuilles + .7); D.plaque(X, Y, W, H, '#ffffff', c, .2); const Q = []; coupeSi(X, Y, W - .1, H - .1, () => { for (let j = 0; j < 3; j++) { const y = Y + (j - 1) * D_ * z + (1 - ez(seg(t, b1, T[4].feuilles - .2))) * (j - 1) * .5; Q.push(Ch.topo(M, X, y, { z, al: c, w: .1, lettres: { 0: '' } })); } for (let j = 0; j < 2; j++) if (Q[j].length) M.f.forEach((q, i) => { if (q[0] !== 'O') return; const k = M.f.findIndex((r, s) => r[0] === 'N' && Math.abs(r[1] - q[1]) < .1); if (k >= 0) tirets([Q[j][i][0], Q[j][i][1] + .34 * z], [Q[j][i][0], Q[j + 1][k][1] - .86 * z], c * kh); }); });
        const xb = v ? -4.3 : 2.4, yb = v ? -4.6 : -2.6, u = v ? .62 : 1.0, w = v ? 1.3 : 1.5, ka = op(t, T[4].acier - .5); [[_('acier', 'steel'), 1, '#9aa5ba'], ['kevlar', 5, '#e6a92b']].forEach(([n, q, cc], i) => { const x = xb + i * (v ? 2.2 : 2.5), hh = q * u * ez(ka); if (ka < .02) return; D.plaque(x, yb + hh / 2, w, hh, cc, c * ka, .06); D.big(String(q), x, yb + hh + .42, .56, c * ka, { w: 750 }); D.big(n, x, yb - .5, .48, c * ka, { w: 600 }); }); if (!v) D.big(_('solidité, à masse égale', 'strength, for the same mass'), xb + 1.6, 3.75, .46, c * ka, { w: 600 }); PC.gilet(v ? 2.8 : 8.2, v ? -5.2 : -2.9, v ? 3.8 : 4.6, c * op(t, T[4].gilets - .3));
      }
    },

    5(t) {
      const v = D.v, b1 = dbt(5, 1), a = scene(t, SC[5].t0, b1), c = scene(t, b1), h = Math.sqrt(3) / 2;
      if (a > 0) {
        const M = PC.SOIE, z = v ? .86 : 1.5, x = v ? -4.5 : -7.7, y = v ? .3 : -.1, t1 = T[5].amine + 1.3, t2 = T[5].proteine - .1, u = t < t1 ? 0 : Math.min(3, 3 * seg(t, t1, t2)), ka = op(t, T[5].amine) * (1 - seg(t, t1, t1 + .3)), kp = op(t, T[5].proteine), iO = M.f.findIndex((q, i) => i > 12 && q[0] === 'O'); PC.croit(M, u, x, y, z, a, { fond: ka > .3 ? [[[0], AM], [[2, 3, iO], AC]] : u > .75 ? [1, 2, 3].filter(q => u >= q - .25).map(q => { const n = 3 * q; return [[n - 1, n, M.b.find(b => b[0] === n - 1 && M.f[b[1]][0] === 'O')[1]], AM]; }) : [], de: v ? 6 : 6, vers: 1, ze: v ? .7 : .9, mont: v ? 1 : 1.0 });
        lab('amine', x + (v ? 0 : -.3), y + (v ? 1.9 : 2.3), a * ka, AM, .5); lab(_('acide', 'acid'), x + 2.6 * h * z + (v ? .9 : 1.3), y + (v ? 1.9 : 2.3), a * ka, AC, .5); lab(_('glycine', 'glycine'), x + h * z, y - (v ? 2.2 : 3.0), a * ka, '#ffffff', .5); lab(_('protéine', 'protein'), 0, v ? 4.0 : 3.5, a * kp, '#cfe0ff', .6); D.big(_('glycine et alanine : la soie', 'glycine and alanine: silk'), 0, v ? -3.6 : -3.5, .5, a * kp, { w: 600 });
      }
      if (c > 0) {
        const n = v ? 3 : 4, M = v ? PC.SUC3 || (PC.SUC3 = PC.sucre(3)) : PC.SUC, z = v ? .78 : 1.04, larg = (n * 3.732) * z, x = -larg / 2, y = v ? 1.2 : .9, t1 = b1 + .3, t2 = T[5].eau + .3, u = 1 + (n - 1) * seg(t, t1 + .4, t2), kc = op(t, T[5].cellulose), kg = op(t, T[5].glucoses) * (1 - seg(u, 1, 1.3)); PC.croit(M, Math.min(n, u), x, y, z, c, { de: v ? 6 : 8, vers: 1, ze: v ? .75 : .95, mont: 1.1 });
        lab('glucose', x + 1.9 * z, y - (v ? 3.0 : 3.3), c * kg, AL, .54); lab('cellulose', v ? -1.6 : -3.4, v ? -3.6 : -3.4, c * kc, AL, .6); const xc = v ? 2.8 : 3.2, yc = v ? -3.6 : -3.05, kk = c * kc, s_ = v ? 1 : .8; if (kk > .02) { D.ligne([[xc + .15 * s_, yc - 1.7 * s_], [xc, yc - .6 * s_]], '#8a6a3f', .16 * s_, kk); for (const [X, Y, r] of [[-.72, .05, .66], [.72, .05, .66], [-.36, .52, .6], [.38, .55, .6], [0, .1, .72]]) D.ball('#f4f6fb', xc + X * s_, yc + Y * s_, r * s_, kk, ''); for (const s of [-1, 0, 1]) D.ligne([[xc, yc - .75 * s_], [xc + s * .5 * s_, yc - (s ? .55 : .5) * s_], [xc + s * .95 * s_, yc - (s ? .1 : .3) * s_]], '#9a7a4a', .15 * s_, kk); }
      }
    },

    6(t) {
      const v = D.v, b1 = dbt(6, 1), a = scene(t, SC[6].t0, b1), c = scene(t, b1), M = PC.PET3, z = v ? .72 : 1.18;
      if (a > 0) {
        const X = M.f.map(q => q[1]), l = Math.max(...X), k = seg(t, T[6].coupe - .5, T[6].coupe + .9), x = -l / 2 * z, y = v ? .7 : .8, J = [1, 2].map(q => PC.joint(M, q + 1)), I = M.f.map((_, i) => i), e = ez(seg(k, .35, 1)), P = q => I.filter(i => M.p[i] === q), iE = J.flatMap(([i, j]) => { const C = M.f[i][0] === 'C' ? i : j, O = M.b.find(([p, r, n]) => n === 2 && (p === C && M.f[r][0] === 'O' || r === C && M.f[p][0] === 'O')); return [i, j, O[0] === C ? O[1] : O[0]]; }), kh = op(t, T[6].hydrolyse);
        if (k < .35) Ch.topo(Org.sous(M, I), x, y, { z, al: a, w: .1, fond: kh > .1 ? [[iE, melange('#ffffff', OR, kh)]] : [] });
        else { const dy = v ? 2.2 : 2.3, S1 = Org.sous(M, [0, ...P(1)], { [J[0][1]]: 'O' }), S2 = Org.sous(M, P(2)), S3 = Org.sous(M, [...P(3), ...P(4)], { [J[1][0]]: 'O' }), g = v ? .25 : 1.0; const f = (S, ids, cc) => [[ids.map(i => S.de.indexOf(i)).filter(i => i >= 0), cc]]; Ch.topo(S1, x - g * e, y + dy * .3 * e, { z, al: a, w: .1, fond: f(S1, [J[0][1]], AM) }); Ch.topo(S2, x, y - dy * e, { z, al: a, w: .1, fond: f(S2, [J[0][1], J[1][0]], AM) }); Ch.topo(S3, x + g * e, y + dy * .6 * e, { z, al: a, w: .1, fond: f(S3, [J[1][0]], AM) }); }
        J.forEach(([i, j], q) => { const mx = x + (M.f[i][1] + M.f[j][1]) / 2 * z, my = y + (M.f[i][2] + M.f[j][2]) / 2 * z, w = ez(seg(t, T[6].eau - .4, T[6].coupe - .3)), d = 1 - w; Ch.mol3('eau', mx + (q ? 1 : -1) * d * 2 + .1 * Math.sin(t * 2 + q), my - 1.0 * z - d * 2.2 - (v ? .3 : .2) + .1 * Math.cos(t * 1.7 + q), { z: v ? .72 : 1.0, al: a * seg(t, T[6].eau - .4, T[6].eau) * (1 - seg(k, .2, .4)), ombre: false, rz: .4 * Math.sin(t + q) }); });
        lab(_('hydrolyse', 'hydrolysis'), 0, v ? 4.2 : 3.6, a * kh, AM, .6);
      }
      if (c > 0) {
        const A1 = PC.TER || (PC.TER = Org.trace([['O'], [-60, 'C', -120], [0, 'R'], [0, 'C', 60], [-60, 'O']], { centre: 1 })), B1 = PC.GLY || (PC.GLY = Org.fil('OCCO')), z1 = v ? .85 : 1.12, y1 = v ? 3.6 : 1.9, x1 = v ? -2.2 : -6.4, x2 = v ? 3.4 : .1, km = op(t, T[6].monomeres), ke = op(t, T[6].polyethylene); Ch.topo(A1, x1, y1, { z: z1, al: c, w: .1 }); Ch.topo(B1, x2, y1, { z: z1, al: c, w: .1 }); lab(_('diacide', 'diacid'), x1, y1 - (v ? 1.9 : 2.0), c * km, AC, .54); lab('diol', x2, y1 - (v ? 1.9 : 2.0), c * km, AL, .54); if (v) D.arrow(-.8, .3, .6, .3, c * km, INK, .11); else D.arrow(2.7, y1, 4.6, y1, c * km, INK, .13); Org.objet('bouteille', v ? 2.6 : 6.6, v ? -1.4 : -.2, v ? 2.3 : 3.7, c * op(t, T[6].monomeres + .5));
        const n = v ? 13 : 19, z2 = v ? .82 : .98, y2 = v ? -3.2 : -2.5; Ch.topo(Org.fil('C'.repeat(n)), 0, y2, { z: z2, al: c * ke, w: .1, carbones: 1 }); lab(_('polyéthylène', 'polyethylene'), v ? 0 : -7.4, v ? -4.7 : -3.7, c * ke, '#ffffff', .54); const q = Math.max(0, t - T[6].polyethylene), px = (v ? .3 : 3.0) + .3 * Math.sin(q), py = y2 + 1.0 + (v ? .9 : .9) * Math.abs(Math.cos(q * 2.2)); Ch.mol3('eau', px, py, { z: v ? .7 : .85, al: c * ke, ombre: false, rz: .5 * Math.sin(q * 2) }); D.croix(v ? -2.4 : -2.0, y2 + 1.35, .42, c * op(t, T[6].polyethylene + 1.2));
      }
    },

    bilan(t) {
      const v = D.v, b1 = dbt('bilan', 1), a = scene(t, SC.bilan.t0, b1), c = scene(t, b1);
      if (a > 0) {
        const kd = op(t, T.b.condensation - .2), ko = seg(t, T.b.addition + .4, T.b.addition + 1.0), X1 = v ? 0 : -5.3, Y1 = v ? 2.7 : 0, X2 = v ? 0 : 5.3, Y2 = v ? -2.6 : 0, z = v ? 1.35 : 1.45; lab('addition', X1, Y1 + (v ? 2.1 : 3.0), a, OR, .6); Ch.topo(Org.motif(1, 'CH3', { mono: 1 }), X1 - (v ? 3.0 : 3.3), Y1 - .2, { z, al: a, w: .1, fond: [[[0, 1], OR]] }); D.arrow(X1 - (v ? 1.6 : 1.7), Y1, X1 - (v ? .4 : .4), Y1, a * ko, INK, .12); Org.crochets(Org.motif(1, 'CH3'), X1 + (v ? 2.1 : 2.2), Y1 - .2, { z, al: a * ko, w: .1 });
        lab('condensation', X2, Y2 + (v ? 2.1 : 3.0), a * kd, AM, .6); const k = seg(t, T.b.condensation + .6, T.b.condensation + 2.0), w = v ? 2.6 : 2.5, r = v ? .62 : .64, g = (1 - ez(seg(k, 0, .5))) * 1.0 + .0, xa = X2 - w / 2 - .12 - (1 - seg(k, .4, .6)) * .55 - g * .3, xb = X2 + w / 2 + .12 + (1 - seg(k, .4, .6)) * .55 + g * .3; PC.maillon(D, xa, Y2, w, 'a', k < .6 ? 'a' : '', a * kd, '#f3c9c1', r); PC.maillon(D, xb, Y2, w, k < .6 ? 'o' : '', 'o', a * kd, '#bfe3cf', r); if (k >= .6) PC.bout(D, 'e', X2, Y2, r, a * kd); const e = ez(seg(k, .55, 1)); Ch.goutte(X2 + .3 * e, Y2 - .6 - 1.4 * e, .42, '#5fb3ee', a * kd * seg(k, .55, .7)); D.big('H₂O', X2 + 1.3, Y2 - 2.0, .5, a * kd * seg(k, .8, 1), { w: 700 });
      }
      if (c > 0) {
        const M2 = PC.PETu, M3 = PC.AMu || (PC.AMu = Org.fil('CCCNCCCCCCNCC', { O: [2, 11] })), y = v ? [3.5, 0, -3.55] : [2.95, .3, -2.4], xl = v ? 0 : -7.4, xf = v ? 0 : 2.6, z = v ? .92 : 1.05, dy = v ? 1.95 : 0, est = [], ami = []; M2.b.forEach(([i, j, k]) => { if (M2.f[i][0] === 'C' && M2.f[j][0] === 'O' && k === 1 || M2.f[j][0] === 'C' && M2.f[i][0] === 'O' && k === 1) { const C = M2.f[i][0] === 'C' ? i : j, O = i + j - C, d = M2.b.find(([p, r, n]) => n === 2 && (p === C && M2.f[r][0] === 'O')); if (d) est.push([[C, O, d[1]], OR]); } }); M3.b.forEach(([i, j]) => { const N = M3.f[i][0] === 'N' ? i : M3.f[j][0] === 'N' ? j : -1; if (N < 0) return; const C = i + j - N, d = M3.b.find(([p, r, n]) => n === 2 && p === C); if (d) ami.push([[C, N, d[1]], AM]); });
        [[_('addition', 'addition'), T.b.carbones, '#ffffff'], ['ester', T.b.ester, OR], ['amide', T.b.amide, AM]].forEach(([n, mk, cc], i) => { const k = c * op(t, mk - .25), Y = y[i] - (v ? .3 : 0); if (i === 0) Ch.topo(Org.fil('C'.repeat(v ? 12 : 12)), xf, Y, { z, al: k, w: .1, carbones: 1 }); else if (i === 1) Ch.topo(M2, xf, Y, { z, al: k, w: .1, fond: est }); else Ch.topo(M3, xf, Y, { z, al: k, w: .1, fond: ami }); lab(n, xl, Y + dy, k, cc, .56); });
      }
    }
  };
}
const PLANCHES = {};
