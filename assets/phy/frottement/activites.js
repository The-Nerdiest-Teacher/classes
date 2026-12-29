const ACTIVITES = {
  /* 100 m, speeding up then braking, without the crate sliding */
  camion(root) {
    const D_ = 100, PLATS = [{ n: ['bois', 'wood'], mu: .50, k: .30 }, { n: ['acier', 'steel'], mu: .30, k: .20 }, { n: ['tapis de caoutchouc', 'rubber mat'], mu: .80, k: .60 }], n = (q, d = 1) => Dc.nb(q, d), T = S => 2 * Math.sqrt(D_ / S.a), RAL = 1.6;
    /* place of the truck, and of the crate on the bed (metres towards the back) */
    const route = (S, t) => { const h = T(S) / 2; t = cl(t, 0, 2 * h); return t < h ? S.a * t * t / 2 : D_ - S.a * (2 * h - t) ** 2 / 2; }, rel = (S, t) => { const p = PLATS[S.plat], h = T(S) / 2; if (S.a <= p.mu * 9.8 + 1e-9) return 0; const e = S.a - p.k * 9.8; return Math.min(t, h) ** 2 * e / 2; };
    const S = Dc.sim(root, {
      cadre: [19, 7.6], tel: [10.6, 9.6], nom: ['Un camion à plateau qui transporte une caisse', 'A flatbed truck carrying a crate'],
      curseurs: { a: { nom: ['Accélération du camion', 'Acceleration of the truck'], min: 1, max: 9, pas: .1, val: 2, u: 'm/s²', d: 1 }, m: { nom: ['Masse de la caisse', 'Mass of the crate'], min: 20, max: 200, pas: 10, val: 50, u: 'kg' } }, choix: { plat: { options: PLATS.map(p => p.n), val: 0 } },
      boutons: { rouler: [['Rouler', 'Drive'], S => { S.fini = 0; S.dit('…', '…'); S.zero(true); }] }, etat: { fini: 0, best: [0, 0, 0] }, change: S => { S.fini = 0; S.zero(); dire(S); }, langue: S => S.fini ? bilan(S) : dire(S),
      tic: S => { const t = S.t * RAL, r = rel(S, t); if (r > 3.9) { S.marche = false; S.fini = 2; bilan(S); } else if (t >= T(S)) { S.t = T(S) / RAL; S.marche = false; S.fini = 1; const b = S.best[S.plat]; if (!b || T(S) < b) S.best[S.plat] = T(S); bilan(S); } },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, p = PLATS[S.plat], t = S.t * RAL, x = route(S, t), r = rel(S, t), z = v ? 1.02 : 1.55, y = v ? -3.2 : -2.35, W = 2 * b.r + 4; Dc.ciel('jour', 1, { y: y + 1 }); Dc.collines(y, 1.3, 1, { dx: x * .4 }); for (let i = 0; i < 6; i++) Dc.sapin(mod((i + .6 * hasard(i)) * W / 6 - x * z * .35, W) - W / 2, y + .05, .22 + .1 * hasard(i + 3), {}); Dc.sol(y, 'route', 1, { dx: x, z: z * .8 });
        const cx = v ? .1 : -.3, q = Dy.plateau(cx, y - .25, z, { dx: x }), w = (.8 + S.m / 400) * z, h = (.62 + S.m / 420) * z; if (S.plat === 2) D.plaque(cx - 1.25 * z, q.y + .04 * z, 5.6 * z, .08 * z, '#2f3448', 1, 0); if (S.plat === 1) D.plaque(cx - 1.18 * z, q.y - .04 * z, 6.1 * z, .1 * z, '#aab2c2', 1, 0);
        const tombe = S.fini === 2, X = cx - (.4 + r) * z; Dc.caisse(tombe ? cx - 5.1 * z : X, tombe ? y - .2 : q.y + (S.plat === 2 ? .08 * z : 0), w, h, { txt: S.m + ' kg', size: .20 * z, rot: tombe ? .5 : 0 });
        const h2 = T(S) / 2, s = t < h2 ? 1 : -1, f = Math.min(S.m * S.a, (r > 0 ? p.k : p.mu) * S.m * 9.8); if (S.marche && !tombe) { const l = Math.min(2.6, .9 + f / 700); Dc.vec(X, q.y + .1, s * l, 0, Dc.C.Ff, { w: .2 }); Dc.lab(Math.round(f) + ' N', X + s * (l + .85), q.y + .55, 1, '#f0ddd2', .46); }
        /* the road travelled */
        const yb = b.b + .75, x0 = b.l + .9, x1 = b.r - .9; D.ligne([[x0, yb], [x1, yb]], '#ffffff', .12, .9); D.ligne([[x0, yb], [L(x0, x1, x / D_), yb]], '#ffb81c', .12, 1); D.ball('#ffb81c', L(x0, x1, x / D_), yb, .2, 1); D.big('0', x0, yb - .42, .38, 1, { c: '#ffffff', w: 700, note: false }); D.big('100 m', x1 - .2, yb - .42, .38, 1, { c: '#ffffff', w: 700, note: false });
        const by = b.h - .7; Dc.ecran(n(t) + ' s', v ? b.l + 1.5 : b.l + 1.7, by, 1, .5); D.plaque(v ? 1.9 : b.r - 5.0, by, v ? 6.4 : 9.4, .92, '#ffffff', .92, .12); PLATS.forEach((p, i) => { D.big(Dc.tr(...p.n).replace(Dc.tr('tapis de caoutchouc', 'rubber mat'), v ? Dc.tr('tapis', 'mat') : Dc.tr('caoutchouc', 'rubber')) + ' : '.replace(' :', Dc.tr(' :', ':')) + (S.best[i] ? n(S.best[i]) + ' s' : '–'), v ? -.2 + i * 2.1 : b.r - 8.1 + i * 3.1, by, v ? .36 : .44, 1, { w: i === S.plat ? 800 : 600, c: i === S.plat ? '#12884f' : '#59607a' }); });
      }
    });
    function dire(S) { const p = PLATS[S.plat]; S.dit(`Plateau en ${p.n[0]} : μ~s~ = ${n(p.mu, 2)}. Calcule la plus grande accélération permise, puis roule.`.replace('en tapis', 'avec tapis'), `Bed: ${p.n[1]}, μ~s~ = ${n(p.mu, 2)}. Calculate the greatest acceleration allowed, then drive.`); }
    function bilan(S) {
      const p = PLATS[S.plat], am = Math.floor(p.mu * 98 + 1e-6) / 10;
      if (S.fini === 2) return S.dit(`La caisse a glissé et elle est tombée. Il fallait ${n(S.m * S.a, 0)} N pour l’accélérer autant, mais le frottement ne peut pas dépasser μ~s~mg = ${n(p.mu * S.m * 9.8, 0)} N.`, `The crate slid and fell off. ${n(S.m * S.a, 0)} N were needed to accelerate it that much, but friction cannot be more than μ~s~mg = ${n(p.mu * S.m * 9.8, 0)} N.`);
      if (rel(S, T(S)) > 0) return S.dit('Arrivée, mais la caisse a glissé sur le plateau. Réduis un peu l’accélération.', 'Arrived, but the crate slid on the bed. Reduce the acceleration a little.');
      const fait = S.best.filter((b, i) => b && b < 2 * Math.sqrt(D_ / (Math.floor(PLATS[i].mu * 98 + 1e-6) / 10)) + .05).length;
      if (S.a >= am - .05) return S.dit(`${n(T(S))} s, sans glisser : le meilleur temps pour ce plateau. a~max~ = μ~s~g = ${n(p.mu * 9.8, 2)} m/s². ${fait === 3 ? 'Tu as les trois records!' : 'Change maintenant la masse, puis le plateau.'}`, `${n(T(S))} s, without sliding: the best time for this bed. a~max~ = μ~s~g = ${n(p.mu * 9.8, 2)} m/s². ${fait === 3 ? 'You have all three records!' : 'Now change the mass, then the bed.'}`);
      S.dit(`${n(T(S))} s, sans glisser. Le frottement a donné ${n(S.m * S.a, 0)} N, et il pouvait donner ${n(p.mu * S.m * 9.8, 0)} N. Tu peux aller plus vite.`, `${n(T(S))} s, without sliding. Friction gave ${n(S.m * S.a, 0)} N, and it could have given ${n(p.mu * S.m * 9.8, 0)} N. You can go faster.`);
    }
    dire(S);
  },

  /* push at an angle: forward push against the limit of friction */
  biais(root) {
    const m = 50, P = 490, SOLS = [{ n: ['bois sur bois', 'wood on wood'], mu: .5, s: 'bois' }, { n: ['bois sur neige', 'wood on snow'], mu: .14, s: 'neige' }, { n: ['tapis de caoutchouc', 'rubber mat'], mu: .8, s: 'beton' }], n = (q, d = 0) => Dc.nb(q, d), av = S => S.f * Math.cos(Ph.rad(S.a)), lim = S => SOLS[S.sol].mu * (P + S.f * Math.sin(Ph.rad(S.a))), bloc = S => Math.atan(1 / SOLS[S.sol].mu) * 180 / Math.PI;
    const S = Dc.sim(root, {
      cadre: [19, 8.4], tel: [10.6, 12.6], nom: ['Une caisse poussée en biais, et un graphique qui compare la poussée vers l’avant et la limite du frottement', 'A crate pushed at an angle, and a graph that compares the forward push with the limit of friction'],
      curseurs: { a: { nom: ['Angle vers le bas', 'Angle downwards'], min: 0, max: 85, pas: 1, val: 20, u: '°' }, f: { nom: ['Force', 'Force'], min: 0, max: 2000, pas: 20, val: 200, u: 'N' } }, choix: { sol: { options: SOLS.map(s => s.n), val: 0 } }, toujours: 1,
      etat: {}, change: S => { S.bouge = av(S) > lim(S); if (S.bouge && !S.marche) S.zero(true); else if (!S.bouge) { S.zero(); } dire(S); }, langue: S => dire(S), tic: S => { if (S.t > 2.2) { S.t = 2.2; S.marche = false; } },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, W = v ? 10.2 : 9.0, H = v ? 5.4 : 8.0, X = v ? 0 : b.l + .2 + W / 2, Y = v ? b.h - .2 - H / 2 : 0, z = v ? 1.7 : 1.9, y = -H / 2 + (v ? 1.0 : 1.7), go = av(S) > lim(S), dx = go ? .5 * 1.3 * S.t * S.t : 0, sol = SOLS[S.sol];
        Dc.vue(X, Y, W, H, 1, () => { D.plaque(0, 0, W, H, S.sol === 1 ? '#dcebfa' : '#f4ecdc', 1, 0); if (S.sol === 1) { Dc.ciel('jour', 1, { y: y + 1 }); Dc.collines(y, 1.2, 1, { dx }); for (let i = 0; i < 6; i++) Dc.sapin(mod(i * 2.2 + hasard(i) - dx * .5, 13) - 6.5, y + .04, .22 + .12 * hasard(i + 5), {}); } Dc.sol(y, sol.s, 1, { dx, z }); const w = 1.1 * z, h = .85 * z, cx = .9; Dc.caisse(cx, y, w, h, { txt: '50 kg', size: .24 * z }); const e = [cx - w / 2 + .1 * z, y + h - .05 * z], l = .9 + Math.min(1, S.f / 2000) * 2.3, R = Ph.pol(0, 0, l, -S.a); D.ligne([[e[0] - 1.7, e[1]], e], '#59607a', .05, .8, { tirets: 1 }); Dc.vec(e[0] - R[0], e[1] - R[1], ...R, Dc.C.Fa, { w: .22 }); Dc.lab(n(S.f) + ' N', cl(e[0] - R[0] - .2, -W / 2 + 1.0, W / 2), Math.min(H / 2 - .5, e[1] - R[1] + .55), 1, '#ffd0ea', .48); if (S.a > 4) Dc.lab(S.a + '°', e[0] - 1.35, e[1] - .55 * (S.a > 25 ? -1 : 1) + (S.a > 25 ? .0 : 0), 1, '#ffffff', .42); const mm = v ? .9 : 1; Dc.lab(go ? Dc.tr('elle part', 'it starts') : Dc.tr('elle ne bouge pas', 'it does not move'), .9, y - .55, 1, go ? '#c4ecd2' : '#ffffff', .46); });
        const G = Dc.graphe({ x: v ? .75 : b.r - 4.35, y: v ? b.b + 2.85 : -.3, w: v ? 8.0 : 7.2, h: v ? 3.9 : 5.8, xmin: 0, xmax: 2000, ymin: 0, ymax: 1600, xs: [0, 500, 1000, 1500, 2000], ys: [500, 1000, 1500], fx: e => e === 500 || e === 1500 ? '' : n(e), fy: n, xt: 'F (N)', yt: Dc.tr('forces (N)', 'forces (N)'), size: .42 }), c = Math.cos(Ph.rad(S.a)), k = sol.mu * Math.sin(Ph.rad(S.a)), A = f => c * f, B = f => sol.mu * P + k * f; G.axes(1); G.trace(B, Dc.C.Ff, 2000, 1, { w: .11 }); G.trace(A, Dc.C.Fa, 2000, 1, { w: .11 }); D.ligne([G.P(S.f, 0), G.P(S.f, 1600)], '#59607a', .05, .8, { tirets: 1 }); D.ball(Dc.C.Fa, ...G.P(S.f, Math.min(1600, A(S.f))), .15, 1); D.ball(Dc.C.Ff, ...G.P(S.f, Math.min(1600, B(S.f))), .15, 1);
        const ly = G.Y(1600) + .42, lx = G.X(2000); D.ball(Dc.C.Fa, lx - 4.35, ly, .12); D.big(Dc.tr('vers l’avant', 'forward'), lx - 4.12, ly, .38, 1, { al: 'left', w: 650 }); D.ball(Dc.C.Ff, lx - 1.25, ly, .12); D.big(Dc.tr('limite', 'limit'), lx - 1.02, ly, .38, 1, { al: 'left', w: 650 });
      }
    });
    function dire(S) {
      const A = av(S), B = lim(S), go = A > B, mu = SOLS[S.sol].mu, c = Math.cos(Ph.rad(S.a)), k = mu * Math.sin(Ph.rad(S.a)), nec = c - k > 1e-6 ? mu * P / (c - k) : Infinity, a = `${n(A)} N`, l = `${n(B)} N`;
      if (go) return S.dit(`Vers l’avant : ${a}. Limite : ${l}. La caisse part. À cet angle, ${n(nec)} N suffisaient tout juste.`, `Forward: ${a}. Limit: ${l}. The crate starts. At this angle, ${n(nec)} N were just enough.`);
      if (nec === Infinity) return S.dit(`Vers l’avant : ${a}. Limite : ${l}. Les deux droites ne se croisent jamais : à cet angle, la caisse est bloquée.`, `Forward: ${a}. Limit: ${l}. The two lines never cross: at this angle, the crate is locked.`);
      if (nec > 2000) return S.dit(`Vers l’avant : ${a}. Limite : ${l}. Les droites se croisent très loin, à ${n(nec)} N.`, `Forward: ${a}. Limit: ${l}. The lines cross very far away, at ${n(nec)} N.`);
      S.dit(`Vers l’avant : ${a}. Limite : ${l}. La caisse ne bouge pas. Augmente la force, ou change l’angle.`, `Forward: ${a}. Limit: ${l}. The crate does not move. Increase the force, or change the angle.`);
    }
    const R = Dc.reponse(root, ['Angle qui bloque sur le tapis de caoutchouc :', 'Locking angle on the rubber mat:'], ['°', '°'], () => 51.3, .02, () => ['tan θ = 1/0,80 = 1,25, donc θ = 51,3°.', 'tan θ = 1/0.80 = 1.25, so θ = 51.3°.'], ['Cherche l’angle où les deux droites sont parallèles.', 'Look for the angle where the two lines are parallel.']);
    dire(S);
  }
};
