/* 1. three systems to solve, then to launch. 2. a long train with three locomotives */
const BLg_ = 9.8;
const ACTIVITES = {
  systeme(root) {
    /* what the calculation gives: a = acceleration, T = the force between the two objects, f1, f2 = friction */
    const calc = S => {
      if (S.sys === 0) { const m1 = S.a1, m2 = S.a2, mu = S.neige ? .1 : 0, f1 = mu * m1 * BLg_, f2 = mu * m2 * BLg_, a = (S.F - f1 - f2) / (m1 + m2); return { m1, m2, f1, f2, a, T: m2 * a + f2, net: S.F - f1 - f2 }; }
      if (S.sys === 1) { const m1 = S.b1, m2 = S.b2, a = m2 * BLg_ / (m1 + m2); return { m1, m2, a, T: m1 * a, net: m2 * BLg_ }; }
      const m1 = S.c1, m2 = S.c2, a = (m1 - m2) * BLg_ / (m1 + m2); return { m1, m2, a: Math.abs(a), sens: Math.sign(a), T: 2 * m1 * m2 * BLg_ / (m1 + m2), net: Math.abs(m1 - m2) * BLg_ };
    };
    const kg = d => u => Dc.nb(u, d);
    const S_ = Dc.sim(root, {
      cadre: [18, 8.8], tel: [10.8, 11.4], nom: ['Deux objets reliés et leurs forces', 'Two connected objects and their forces'], etat: { fini: 0, q: 0 },
      choix: { sys: { nom: ['Système', 'System'], options: [['deux traîneaux', 'two sleds'], ['un chariot et une masse', 'a cart and a mass'], ['deux masses', 'two masses']], val: 0 }, neige: { nom: ['Neige', 'Snow'], options: [['glacée (sans frottement)', 'icy (no friction)'], ['collante (μ~k~ = 0,10)', 'sticky (μ~k~ = 0.10)']], val: 0 } },
      curseurs: {
        a1: { nom: ['Premier traîneau', 'First sled'], min: 40, max: 120, pas: 5, val: 60, u: 'kg', d: 0 }, a2: { nom: ['Second traîneau', 'Second sled'], min: 40, max: 120, pas: 5, val: 40, u: 'kg', d: 0 }, F: { nom: ['Traction', 'Pull'], min: 240, max: 480, pas: 10, val: 300, u: 'N', d: 0 },
        b1: { nom: ['Chariot', 'Cart'], min: .4, max: 1.6, pas: .1, val: .8, u: 'kg', d: 1 }, b2: { nom: ['Masse suspendue', 'Hanging mass'], min: .1, max: .8, pas: .1, val: .2, u: 'kg', d: 1 },
        c1: { nom: ['Masse de gauche', 'Left mass'], min: .2, max: 1.2, pas: .1, val: .6, u: 'kg', d: 1 }, c2: { nom: ['Masse de droite', 'Right mass'], min: .2, max: 1.2, pas: .1, val: .4, u: 'kg', d: 1 }
      },
      boutons: { lance: [['Lancer', 'Launch'], S => { S.zero(true); S.fini = 0; S.q = 0; S.dit('', ''); }] },
      change(S, n) { S.fini = 0; S.q = 0; S.zero(); S.dit('', ''); regle(S); if (R1) { R1.vide(); R2.vide(); } },
      tic(S, dt) { S.q = S.t; const fin = S.sys === 0 ? 3.2 : 2.6; if (S.t >= fin && !S.fini) { S.fini = 1; S.marche = false; const c = calc(S); if (S.sys === 2 && c.a < .001) S.dit('Les deux poids s’équilibrent : rien ne bouge.', 'The two weights balance: nothing moves.'); else S.dit('L’accéléromètre et le dynamomètre donnent les vraies valeurs.', 'The accelerometer and the spring scale give the real values.'); } },
      dessin(d, S) {
        const v = d.v, c = calc(S), run = S.marche || S.fini, k = S.fini ? 1 : cl(S.q / .4), fin = S.sys === 0 ? 3.2 : 2.6, q = Math.min(S.q, fin), al = run ? k : 0, lu = run && S.q > .3;
        if (S.sys === 0) {
          const z = v ? 1.22 : 2.02, y = v ? .2 : -1.25, m = v ? 3.15 : 5.2, dist = .5 * c.a * q * q, cam = [m, y, z], w = v ? .17 : .20; BLdecor(cam, dist, 1, S.neige ? { ciel: 'gris' } : {}); const Q = { c1: m + BLC1 * z, c2: m + BLC2 * z }, H = y + .30 * z, h1 = Q.c1 + .87 * z, h2 = Q.c2 + .87 * z, e = .0044 * z;
          Dc.corde([[m - 1.44 * z, y + .36 * z], [h1, H]], 1, { w: .055 * z + .03 }); Dc.corde([[Q.c1 - .8 * z, y + .27 * z], [h2, H]], 1, { w: .055 * z + .03 }); B2.motoneige(m, y, z, { d: dist, t: S.q, poudre: S.marche ? .45 : 0 }); const taille = M => [.72 + M / 240, .40 + M / 190]; for (const [x, M, n] of [[Q.c1, S.a1, 1], [Q.c2, S.a2, 2]]) { const [W, Hh] = taille(M); BLluge(x, y, z, n, { W, H: Hh, txt: Dc.q(M, 0, 'kg') }); }
          BLfl(h1, H, S.F * e, BLcF, 1, Dc.q(S.F, 0, 'N'), v ? .46 : .54, { w, dy: v ? .50 : .56 }); if (S.neige) for (const [x, f] of [[Q.c1, c.f1], [Q.c2, c.f2]]) BLfl(x - .78 * z, y + .05 * z, -f * e, BLcf, 1, '', .4, { w }); BLfl(h2, H, c.T * e, BLcT, al, lu ? Dc.q(c.T, 0, 'N') : '', v ? .46 : .54, { w, ct: BLcTt, dy: v ? .50 : .56, dx: .1 });
          const Y = v ? -1.75 : -2.85, X = v ? 2.75 : 4.6; ecran(S, X, Y, 'a', lu ? Dc.q(c.a, 2, 'm/s²') : '– – –', BLcat, v); ecran(S, -X, Y, 'T', lu ? Dc.q(c.T, 0, 'N') : '– – –', BLcTt, v); Dc.mot(Dc.tr('vitesse : ', 'speed: ') + Dc.q(c.a * q, 1, 'm/s'), 0, v ? -3.95 : -3.95, v ? .46 : .50, 1, { c: '#1f55e0', w: 700 });
          if (S.neige) Dc.mot(Dc.tr('frottement : ', 'friction: ') + Dc.q(c.f1, 0, 'N') + Dc.tr(' et ', ' and ') + Dc.q(c.f2, 0, 'N'), 0, v ? -3.15 : -1.80, v ? .42 : .46, 1, { c: BLcf, w: 700 });
        } else if (S.sys === 1) {
          const cc = v ? { x0: -3.55, y: 1.9, w: 2.2, r: 1.45, sol: -2.2, wm: .45 + .75 * Math.sqrt(S.b2 / .8), l: -6 } : { x0: -7.2, y: .75, w: 2.5, r: -.9, sol: -4.1, wm: .5 + .85 * Math.sqrt(S.b2 / .8), l: -9.6 }, course = v ? 2.0 : 2.5, dist = Math.min(course, course * (q / fin) ** 2), Q = BLbanc(cc, dist, 1), n = Math.round((S.b1 - .4) / .1), E = (c.net < 2.6 ? .52 : c.net < 5.2 ? .30 : .19) * (v ? .9 : 1), w = v ? .18 : .20;
          for (let i = 0; i < n; i++) { const a = Q.X + ((i % 4) - 1.5) * .15 * cc.w, b = Q.y + (.52 + .09 * Math.floor(i / 4)) * cc.w; D.plaque(a, b, .13 * cc.w, .08 * cc.w, '#8a5a30', 1, .02); D.plaque(a, b + .01, .115 * cc.w, .055 * cc.w, '#dcae40', 1, .02); } if (!run) BLmain(Q, 0);
          Dc.lab(Dc.q(S.b1, 1, 'kg'), Q.X, Q.y + (.60 + .09 * Math.ceil(n / 4)) * cc.w + .5, 1, Dc.P.bleu, v ? .46 : .52); Dc.lab(Dc.q(S.b2, 1, 'kg'), Q.xm + .5 * Q.wm + (v ? .85 : 1.15), Q.ym, 1, Dc.P.or, v ? .46 : .52);
          Dc.vec(Q.xm, Q.yb + .1, 0, -c.net * E, BLcg, { w }); Dc.mot(Dc.q(c.net, 2, 'N'), Q.xm + .3, Q.yb - c.net * E + .1, v ? .44 : .50, 1, { al: 'left', c: BLcg, w: 760 }); Dc.vec(Q.nez + .04, Q.yc, c.T * E, 0, BLcT, { w, al });
          const X = v ? 2.75 : 5.6; if (v) { ecran(S, X, -3.6, 'a', lu ? Dc.q(c.a, 2, 'm/s²') : '– – –', BLcat, v); ecran(S, -X, -3.6, 'T', lu ? Dc.q(c.T, 2, 'N') : '– – –', BLcTt, v); } else { ecran(S, X, 2.35, 'a', lu ? Dc.q(c.a, 2, 'm/s²') : '– – –', BLcat, v); ecran(S, X, .05, 'T', lu ? Dc.q(c.T, 2, 'N') : '– – –', BLcTt, v); }
        } else {
          C2.paillasse(v ? -4.75 : -3.7, 1, {}); const taille = M => .72 + .62 * Math.sqrt(M / 1.2), cc = v ? { x: -2.6, y: 4.0, R: .85, yh: 1.35, w: [taille(S.c1) * 1.05, taille(S.c2) * 1.05] } : { x: -4.6, y: 2.75, R: .95, yh: .35, w: [taille(S.c1) * 1.15, taille(S.c2) * 1.15] }, course = c.a < .001 ? 0 : (v ? 1.1 : 1.0) * (q / fin) ** 2 * c.sens, Q = BLatwood(cc, course, 1, { txt: 0 }), mx = Math.max(S.c1, S.c2), E = (mx < .41 ? .36 : mx < .81 ? .20 : .125) * (v ? 1.1 : 1), w = v ? .18 : .20;
          [[S.c1, 0], [S.c2, 1]].forEach(([M, i]) => { const s = i ? 1 : -1, P0 = M * BLg_; Dc.vec(Q.x[i], Q.yb[i] + .1, 0, -P0 * E, BLcg, { w }); Dc.mot(Dc.q(P0, 2, 'N'), Q.x[i] + s * .3, Q.yb[i] - P0 * E * .6, v ? .44 : .50, 1, { al: i ? 'left' : 'right', c: BLcg, w: 760 }); Dc.vec(Q.x[i], Q.Y[i], 0, c.T * E, BLcT, { w, al }); Dc.lab(Dc.q(M, 1, 'kg'), Q.x[i] + s * (cc.w[i] / 2 + (v ? .88 : 1.12)), Q.ym[i], 1, Dc.P.or, v ? .44 : .50); });
          const X = v ? 3.15 : 4.4, Y = v ? [3.6, 1.2] : [1.9, -.7]; ecran(S, X, Y[0], 'a', lu ? Dc.q(c.a, 2, 'm/s²') : '– – –', BLcat, v); ecran(S, X, Y[1], 'T', lu ? Dc.q(c.T, 2, 'N') : '– – –', BLcTt, v);
        }
      }
    });
    /* a screen with its name */
    function ecran(S, x, y, q, txt, c, v) { const s = v ? .40 : .46; Dc.mot(q === 'a' ? Dc.tr('accélération', 'acceleration') : Dc.tr(S.sys === 0 ? 'corde du milieu' : 'tension du fil', S.sys === 0 ? 'middle rope' : 'tension in the string'), x, y + (v ? .80 : .98), s, 1, { c, w: 720 }); Dc.ecran(txt, x, y, 1, v ? .62 : .74, { w: v ? 4.3 : 5.2 }); }
    function regle(S) { const L_ = [...root.querySelectorAll('.reglages label')], n = ['a1', 'a2', 'F', 'b1', 'b2', 'c1', 'c2'], vis = [['a1', 'a2', 'F'], ['b1', 'b2'], ['c1', 'c2']][S.sys]; L_.forEach((e, i) => { if (n[i]) e.style.display = vis.includes(n[i]) ? '' : 'none'; }); for (const c of ['.nom_choix', '.rang.caches']) { const g = root.querySelectorAll(c)[1]; if (g) g.style.display = S.sys === 0 ? '' : 'none'; } }
    const val = () => calc(S_), nb = Dc.nb;
    const R1 = Dc.reponse(root, ['Accélération', 'Acceleration'], ['m/s²', 'm/s²'], () => val().a, .03, () => { const c = val(), M = c.m1 + c.m2; return S_.sys === 0 ? [`Force résultante : ${nb(c.net, 0)} N. Masse totale : ${M} kg. a = ${nb(c.net, 0)} ÷ ${M} = ${nb(c.a, 2)} m/s².`, `Net force: ${nb(c.net, 0)} N. Total mass: ${M} kg. a = ${nb(c.net, 0)} ÷ ${M} = ${nb(c.a, 2)} m/s².`] : S_.sys === 1 ? [`Le poids suspendu, ${nb(c.net, 2)} N, accélère ${nb(M, 1)} kg : a = ${nb(c.a, 2)} m/s².`, `The hanging weight, ${nb(c.net, 2)} N, accelerates ${nb(M, 1)} kg: a = ${nb(c.a, 2)} m/s².`] : [`La différence des poids, ${nb(c.net, 2)} N, accélère ${nb(M, 1)} kg : a = ${nb(c.a, 2)} m/s².`, `The difference between the weights, ${nb(c.net, 2)} N, accelerates ${nb(M, 1)} kg: a = ${nb(c.a, 2)} m/s².`]; }, ['Regarde le tout : quelle force résultante, et quelle masse totale?', 'Look at the whole: which net force, and which total mass?']);
    const R2 = Dc.reponse(root, ['Tension', 'Tension'], ['N', 'N'], () => val().T, .03, () => { const c = val(); return S_.sys === 0 ? [S_.neige ? `Second traîneau : ${c.m2} × ${nb(c.a, 2)} + ${nb(c.f2, 0)} = ${nb(c.T, 0)} N.` : `Second traîneau : ${c.m2} × ${nb(c.a, 2)} = ${nb(c.T, 0)} N.`, S_.neige ? `Second sled: ${c.m2} × ${nb(c.a, 2)} + ${nb(c.f2, 0)} = ${nb(c.T, 0)} N.` : `Second sled: ${c.m2} × ${nb(c.a, 2)} = ${nb(c.T, 0)} N.`] : S_.sys === 1 ? [`Chariot seul : ${nb(c.m1, 1)} × ${nb(c.a, 2)} = ${nb(c.T, 2)} N.`, `Cart alone: ${nb(c.m1, 1)} × ${nb(c.a, 2)} = ${nb(c.T, 2)} N.`] : [`Isole une masse. Pour la plus légère : son poids plus sa masse fois a, donc ${nb(c.T, 2)} N.`, `Isolate one mass. For the lighter one: its weight plus its mass times a, so ${nb(c.T, 2)} N.`]; }, ['Isole un seul objet. Quelles forces agissent sur lui?', 'Isolate a single object. Which forces act on it?']);
    regle(S_);
  },
  /* a train of 120 wagons that climbs. Each wagon needs 15 kN, each locomotive pulls with 600 kN */
  train(root) {
    const N = 120, f = 15, FL = 600, LIM = 1200;
    /* the force in the coupler just behind the first x wagons, when the locomotives give the part k of their pull */
    const T = (S, x, k = 1) => k * (FL * (1 + (S.p2 <= x ? 1 : 0) + (S.p3 <= x ? 1 : 0)) - f * x), av = (S, x, k = 1) => k * (FL * (1 + (S.p2 < x ? 1 : 0) + (S.p3 < x ? 1 : 0)) - f * x);
    const bilan = S => { let m = 0, ou = 0, bas = 0; for (let x = 0; x <= N; x++) for (const q of [T(S, x), av(S, x)]) { if (x === 0 && q !== T(S, 0)) continue; if (Math.abs(q) > Math.abs(m)) { m = q; ou = x; } bas = Math.min(bas, q); } return { m, ou, bas }; };
    const S_ = Dc.sim(root, {
      cadre: [18, 8.6], tel: [10.8, 10.4], nom: ['Un train de 120 wagons et ses trois locomotives', 'A train of 120 wagons and its three locomotives'], etat: { casse: 0, fini: 0 },
      curseurs: { p2: { nom: ['Wagons devant la 2^e^ locomotive', 'Wagons ahead of locomotive 2'], min: 0, max: 120, pas: 5, val: 0, u: '', d: 0 }, p3: { nom: ['Wagons devant la 3^e^ locomotive', 'Wagons ahead of locomotive 3'], min: 0, max: 120, pas: 5, val: 0, u: '', d: 0 } },
      boutons: { go: [['Démarrer', 'Start'], S => { S.zero(true); S.casse = 0; S.fini = 0; S.dit('', ''); }] },
      change(S) { S.zero(); S.casse = 0; S.fini = 0; S.dit('', ''); },
      tic(S, dt) {
        const b = bilan(S), k = cl(S.t / 2.4); if (!S.casse && Math.abs(b.m) * k > LIM) { S.casse = S.t; S.dit(`L’attelage se brise : il devait transmettre plus de ${Dc.nb(LIM)} kN.`, `The coupler breaks: it had to pass on more than ${Dc.nb(LIM)} kN.`); }
        if (S.casse ? S.t > S.casse + 2.4 : S.t > 5) { S.marche = false; if (!S.casse && !S.fini) { S.fini = 1; const m = Math.round(Math.abs(b.m)); if (m <= 600) S.dit('Défi réussi! Chaque locomotive tire seulement les 40 wagons qui la suivent.', 'Challenge met! Each locomotive pulls only the 40 wagons behind it.'); else S.dit(`Le train monte. La plus grande force dans un attelage est de ${Dc.nb(m)} kN.`, `The train climbs. The largest force in a coupler is ${Dc.nb(m)} kN.`); } }
      },
      dessin(d, S) {
        const v = d.v, b = d.bords, k = S.t > 0 || S.fini ? cl(S.t / 2.4) : 0, kk = S.casse ? cl(S.casse / 2.4) : k, B = bilan(S), xg = v ? -4.95 : -7.25, xd = v ? 4.75 : 8.3, e = (xd - xg - (v ? 1.35 : 1.8)) / N, loco = v ? .42 : .56, y0 = v ? 3.05 : 2.35, h = v ? .26 : .34, dt = S.casse ? Math.max(0, S.t - S.casse) : 0, av_ = S.casse ? .5 * .55 * Math.min(dt, 2.4) ** 2 : 0, dx = S.t > 0 ? 1.1 * Math.max(0, Math.min(S.casse || 99, S.t) - .4) ** 1.5 : 0;
        Dc.ciel('jour', 1, { y: y0 - .2 }); Dc.collines(y0 - .2, v ? 1.1 : 1.3, 1, { dx }); for (let i = -1; i < 26; i++) { const w = b.r - b.l + 3, a = mod(i * 1.9 + hasard(i + 2) * 1.2 - dx, w) + b.l - 1.5; Dc.sapin(a, y0 - .2, v ? .13 : .17, { h: 3.4 + 3 * hasard(i + 9) }); } D.plaque(0, (y0 - .2 + b.b) / 2 - .2, b.r - b.l + 1, y0 - b.b + .4, '#eef1ea', 1, 0); D.plaque(0, y0 - .26, b.r - b.l + 1, .16, '#a59a86', 1, 0); D.plaque(0, y0 - .16, b.r - b.l + 1, .07, '#5b6376', 1, 0);
        /* the train goes to the right: the first locomotive is at the right */
        const L3 = [0, Math.min(S.p2, S.p3), Math.max(S.p2, S.p3)], X = x => xd - (1 + (L3[1] <= x ? 1 : 0) + (L3[2] <= x ? 1 : 0)) * loco - x * e, coupe = S.casse ? B.ou : 999;
        for (let i = 0; i < N; i++) { const a = X(i) + (i < coupe ? av_ : 0); D.plaque(a - e / 2, y0 + h / 2, e * .86, h, i % 2 ? '#a2643a' : '#8d5430', 1, .02); }
        L3.forEach((p, j) => { const a = xd - (j) * loco - p * e + (p < coupe || p === 0 ? av_ : 0); D.plaque(a - loco / 2 + .02, y0 + h * .68, loco * .92, h * 1.36, '#d8322a', 1, .05); D.plaque(a - loco * .22, y0 + h * 1.02, loco * .26, h * .42, '#cfe5f8', 1, .02); D.plaque(a - loco / 2 + .02, y0 + .06, loco * .92, .10, '#2b3040', 1, .02); });
        Dc.mot(Dc.tr('avant', 'front'), v ? 4.95 : 8.45, y0 + h * 1.5 + .42, v ? .40 : .44, 1, { al: 'right', c: BLgris, w: 700 }); Dc.mot(Dc.tr('arrière', 'back'), v ? -5.1 : -8.4, y0 + h * 1.5 + .42, v ? .40 : .44, 1, { al: 'left', c: BLgris, w: 700 });
        /* the force along the train */
        const gb = v ? -4.35 : -3.45, gh = v ? 5.9 : 4.55, ymin = -700, ymax = 1950, Y = q => gb + (q - ymin) / (ymax - ymin) * gh; D.plaque((xg + xd) / 2, gb + gh / 2, xd - xg + .3, gh, '#ffffff', 1, .1);
        D.plaque((xg + xd) / 2, (Y(600) + Y(-600)) / 2, xd - xg + .3, Y(600) - Y(-600), '#dcf3e4', 1, 0); for (const q of [-600, 0, 600, 1200, 1800]) { D.ligne([[xg - .15, Y(q)], [xd + .15, Y(q)]], q ? '#c9cfdb' : '#59607a', q ? .035 : .06, 1); if (!v || q !== 1800 || 1) Dc.mot(Dc.nb(q), xg - .28 + (v ? .1 : 0), Y(q) + (v ? .22 : 0), v ? .34 : .40, 1, { al: v ? 'left' : 'right', c: BLgris, w: 650 }); }
        D.ligne([[xg - .15, Y(1200)], [xd + .15, Y(1200)]], BLcr, .07, 1, { tirets: 1 }); Dc.mot(Dc.tr('limite de l’attelage', 'limit of the coupler'), xg + (v ? 1.5 : .1), Y(1200) + .30, v ? .36 : .42, 1, { al: 'left', c: BLcr, w: 720 }); Dc.mot(Dc.tr('force dans l’attelage (kN)', 'force in the coupler (kN)'), v ? 0 : .3, Y(1800) + (v ? .52 : .42), v ? .40 : .44, 1, { c: BLcTt, w: 740 });
        const K = S.marche || S.casse || S.fini ? (S.fini ? 1 : kk) : 0; const P = []; for (let x = 0; x <= N; x++) { P.push([X(x) + (x > 0 && (x === L3[1] || x === L3[2]) ? loco * ((x === L3[1] ? 1 : 0) + (x === L3[2] ? 1 : 0)) : 0), Y(av(S, x, K))]); if (x === 0) P.pop(); P.push([X(x), Y(T(S, x, K))]); }
        if (K > 0) { D.ligne([[P[0][0], Y(0)], ...P, [P[P.length - 1][0], Y(0)]], 'rgba(176,122,0,.18)', 0, 1, { ferme: 1, plein: 'rgba(176,122,0,.18)' }); D.ligne(P, BLcT, .11, 1); const q = B.m * K, xm = X(B.ou); D.ball_([xm, Y(q)], .14, BLcTt, 1); Dc.mot(Dc.q(Math.round(q), 0, 'kN'), xm - .25, Y(q) + (q > 0 ? .36 : -.40), v ? .46 : .54, 1, { al: xm < xg + 2.2 ? 'left' : 'right', c: BLcTt, w: 780 }); if (B.bas < 0) Dc.mot(Dc.tr('sous zéro : les wagons sont poussés', 'below zero: the wagons are pushed'), v ? 0 : .3, Y(-700) + .22, v ? .36 : .42, 1, { c: BLcb, w: 700 }); }
        if (S.casse) { const xc = X(B.ou) + av_ / 2, r = .35 + .5 * cl(dt / .4); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + .3; D.ligne([[xc + Math.cos(a) * r * .5, y0 + h / 2 + Math.sin(a) * r * .5], [xc + Math.cos(a) * r, y0 + h / 2 + Math.sin(a) * r]], BLcr, .07, cl(1.4 - dt)); } }
      }
    });
  }
};
