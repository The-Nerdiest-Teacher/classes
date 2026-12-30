/* 1. a test dummy falls from 1,500 m: how low can the parachute open? 2. coffee filters: the terminal speed grows with the root of the weight */
const ACTIVITES = {
  saut(root) {
    const H0 = 1500, HL = 6, libre = S => VLP / (S.pos ? 90 : VLv1) ** 2, KO = VLP / VLv2 ** 2, kk = S => S.u < 0 ? libre(S) : L(libre(S), KO, cl(S.u / 5) ** 3);
    const neuf = S => { S.alt = H0; S.vit = 0; S.tps = 0; S.u = -1; S.tr = [[0, 0]]; S.fini = 0; S.fac = 4; S.max = 0; };
    const S_ = Dc.sim(root, {
      cadre: [18, 9.2], tel: [10.8, 14.2], nom: ['Un mannequin d’essai qui tombe, son altitude et sa vitesse', 'A falling test dummy, its altitude and its speed'], etat: { alt: H0, vit: 0, tps: 0, u: -1, tr: [[0, 0]], fini: 0, fac: 4, bas: [0, 0] },
      choix: { pos: { nom: ['Position', 'Position'], options: [['à plat', 'flat'], ['la tête en bas', 'head down']], val: 0 } },
      curseurs: { ouv: { nom: ['Altitude d’ouverture', 'Opening altitude'], min: 50, max: 1000, pas: 10, val: 600, u: 'm', d: 0 } },
      boutons: { go: [['Larguer', 'Drop'], S => { neuf(S); S.zero(true); S.dit('', ''); }] },
      change(S) { neuf(S); S.zero(); S.dit('', ''); },
      tic(S, dt) {
        if (S.fini) return; S.fac = S.u < 0 ? 4 : S.u < 5.5 ? 1.5 : Math.max(6, (S.h6 || 0) / 5 / 3.2); let r = dt * S.fac;
        while (r > 0 && !S.fini) { const h = Math.min(r, .02); r -= h; S.vit += (9.8 - kk(S) * S.vit ** 2 / VLm) * h; S.alt -= S.vit * h; S.tps += h; if (S.u >= 0) { const a = S.u; S.u += h; if (a < 5.5 && S.u >= 5.5) S.h6 = S.alt; } else if (S.alt <= S.ouv) S.u = 0; if (S.tps - S.tr[S.tr.length - 1][0] > (S.u > 8 ? 1 : .12)) S.tr.push([S.tps, S.vit]); if (S.alt <= 0) { S.alt = 0; S.fini = 1; S.tr.push([S.tps, S.vit]); } }
        if (S.fini) { S.marche = false; const V = Dc.nb(S.vit, 1), i = S.pos; if (S.vit <= HL) { if (!S.bas[i] || S.ouv < S.bas[i]) S.bas[i] = S.ouv; S.dit(`Le mannequin se pose à ${V} m/s. Peux-tu ouvrir encore plus bas? En vrai, on ouvre bien plus haut, pour avoir le temps de réagir à un problème.`, `The dummy lands at ${V} m/s. Can you open even lower? In real life, people open much higher, to have time to react to a problem.`); } else if (S.u < 0) S.dit(`Le parachute ne s’est pas ouvert : ${V} m/s au sol.`, `The parachute did not open: ${V} m/s at the ground.`); else S.dit(`Trop vite : ${V} m/s au sol. Le parachute n’a pas eu le temps de ralentir le mannequin.`, `Too fast: ${V} m/s at the ground. The parachute did not have time to slow the dummy down.`); }
      },
      dessin(d, S) {
        const v = d.v, F = kk(S) * S.vit ** 2, ks = S.u < 0 ? 0 : ez(cl(S.u / 1.4)), ko = S.u < 0 ? 0 : cl(S.u / 4.4) ** 1.35, tt = S.pos ? 1 - ks : 0, s = v ? .38 : .40, A = v ? { x: -4.35, y: 3.35, w: 1.9, h: 7.1 } : { x: -7.65, y: 0, w: 2.5, h: 8.7 }, B = v ? { x: 1.6, y: 3.35, w: 7.4, h: 7.1 } : { x: -1.65, y: 0, w: 5.3, h: 8.7 }; D.plaque(0, 0, 40, 40, '#f3f6fb', 1, 0);
        /* the whole fall */
        const y0 = -A.h / 2 + .55, eh = (A.h - 1.75) / H0, Y = h => y0 + h * eh; Dc.vue(A.x, A.y, A.w, A.h, 1, (w, h) => { const g = D.g, q = g.createLinearGradient(0, D.Y(h / 2), 0, D.Y(y0)); q.addColorStop(0, '#6fb0ea'); q.addColorStop(1, '#d9edfb'); g.fillStyle = q; g.fillRect(D.X(-w), D.Y(h), 2 * w * D.u, 2 * h * D.u); for (let i = 0; i < 5; i++) Dc.nuage((hasard(i + 4) - .5) * w, y0 + .9 + i * h * .17, .9 + .5 * hasard(i), .8); D.plaque(0, y0 - .5, 2 * w, 1.0, '#7cba62', 1, 0);
          for (const q_ of [500, 1000, 1500]) { D.ligne([[-w / 2, Y(q_)], [-w / 2 + .3, Y(q_)]], '#2b3a5e', .05, 1); Dc.mot(Dc.nb(q_), -w / 2 + .38, Y(q_), s * .92, 1, { al: 'left', c: '#2b3a5e', w: 650 }); } D.ligne([[-w / 2, Y(S.ouv)], [w / 2, Y(S.ouv)]], VLco, .07, 1, { tirets: 1 }); const xm = v ? .55 : .72, z = v ? .34 : .40, Q = VLsaut(xm, Y(S.alt) + .02 + .30 * z * (1 - ks) + .80 * z * ks, z, ks, { tete: tt }); if (S.u >= 0) VLvoile(Q.epaule[0], Q.epaule[1], z * .42, ko, 1, S.tps); });
        Dc.mot(Dc.tr('altitude (m)', 'altitude (m)'), A.x + (v ? .0 : 0), A.y + A.h / 2 - .30, s * .9, 1, { c: '#2b3a5e', w: 700 }); if (!v) Dc.mot(Dc.tr('ouverture', 'opening'), A.x + A.w / 2 + .08, A.y + Y(S.ouv) + (S.ouv > 940 ? -.36 : .30), s, 1, { al: 'left', c: VLco, w: 720 });
        /* close to the dummy */
        Dc.vue(B.x, B.y, B.w, B.h, 1, (w, h) => { VLciel((H0 - S.alt) * 1.0 + S.tps * 2, S.vit, 1, { e: .05, bas: 1 }); const sol = -h / 2 + .55, z = L(v ? 1.7 : 1.5, v ? .92 : .76, ks), yh = L(.1, v ? -1.75 : -2.35, ks), pr = sol - (S.alt * z) + (ks > .5 ? .86 * z : .2 * z), ys = yh - (ks > .5 ? .86 * z : .2 * z) - S.alt * z; if (ys > -h / 2 - 1) Dc.sol(Math.min(ys, yh), 'herbe', 1, {}); const Q = VLsaut(0, yh, z, ks, { t: S.marche ? S.tps : 0, tete: tt, haut: '#ffb81c' }); if (S.u >= 0) VLvoile(Q.epaule[0], Q.epaule[1], z, ko, 1, S.tps * .6); const e = v ? .00125 : .00125, xf = .06 + (v ? .8 : .55) * ks + .5 * tt * (v ? 1.15 : 1), yb = yh + .22 * z * ks; VLfl(xf, yb - .03, -VLP * e, VLcg, 1, VLq(VLP), s * 1.05, { w: .18, p: .78, dx: .28 }); VLfl(xf, yb + .03, Math.min(F * e, h / 2 - yb - .5), VLca, 1, VLq(F), s * 1.05, { w: .18, p: .78, dx: .28, dy: F * e < .7 ? .32 : 0 }); });
        const fx = S.fac < 10 ? Dc.nb(S.fac, S.fac % 1 ? 1 : 0) : Dc.nb(Math.round(S.fac)); if (S.marche) Dc.mot(Dc.tr('temps × ', 'time × ') + fx, B.x - B.w / 2 + .25, B.y + B.h / 2 - .38, s, 1, { al: 'left', c: '#2b3a5e', w: 650 });
        /* the graph grows with the time */
        const xmax = [30, 60, 120, 240, 480].find(q => q >= S.tps) || 480, G = Dc.graphe({ x: v ? .45 : 5.60, y: v ? -3.25 : 1.15, w: v ? 8.6 : 5.7, h: v ? 4.1 : 5.3, xmin: 0, xmax, ymin: 0, ymax: 100, xs: [0, 1, 2, 3].map(q => q * xmax / 3), ys: [0, 20, 40, 60, 80, 100], xt: 't (s)', yt: 'v (m/s)', size: v ? .36 : .38, xtx: .22 }); G.axes(); const [a, b] = G.P(0, 0), [c, e] = G.P(xmax, HL); D.plaque((a + c) / 2, (b + e) / 2, c - a, e - b, '#8fdcae', .75, 0); if (S.tps > 0) G.trace(S.tr.concat([[S.tps, S.vit]]), VLcv, S.tps, 1, { w: .12, bout: 1 });
        const X = v ? [-2.65, 2.75] : [4.0, 7.35], ye = v ? -6.35 : -3.65, yt = v ? .62 : .68; Dc.mot(Dc.tr('altitude', 'altitude'), X[0] - (v ? 1.45 : 0), ye + (v ? 0 : yt), s, 1, { c: '#2b3a5e', w: 700 }); Dc.ecran(Dc.q(S.alt, 0, 'm'), X[0] + (v ? .75 : 0), ye, 1, v ? .46 : .48, { w: v ? 2.3 : 2.7 }); Dc.mot(Dc.tr('vitesse', 'speed'), X[1] - (v ? 1.35 : 0), ye + (v ? 0 : yt), s, 1, { c: VLcv, w: 700 }); Dc.ecran(VLs(S.vit, S.vit < 10 ? 1 : 0), X[1] + (v ? .75 : 0), ye, 1, v ? .46 : .48, { w: v ? 2.3 : 2.7 });
        const m = S.bas[S.pos]; if (m && !S.marche) Dc.mot(Dc.tr('ton record : ', 'your record: ') + Dc.q(m, 0, 'm'), B.x, B.y - B.h / 2 + .30, s * .95, 1, { c: '#0b6e41', w: 740 });
      }
    });
    Dc.reponse(root, ['La tête en bas, le mannequin atteint une vitesse constante de 90 m/s. Résistance de l’air', 'Head down, the dummy reaches a constant speed of 90 m/s. Air resistance'], ['N', 'N'], () => 784, .01, () => ['La vitesse est constante, donc la résistance égale le poids : 80 × 9,8 = 784 N, comme à plat.', 'The velocity is constant, so the resistance equals the weight: 80 × 9.8 = 784 N, the same as when flat.'], ['À vitesse constante, que vaut la force résultante?', 'At constant velocity, how large is the net force?']);
  },
  filtres(root) {
    const V1 = .9, vl = n => V1 * Math.sqrt(n), F = .8, bruit = i => 1 + .03 * (hasard(i * 3 + 7) - .5), noms = S => new Set(S.pts.map(p => p[0])).size;
    const fin = S => { let q = 0; while (VLd(q, vl(S.nn)) < 1.86) q += .005; return q / F; };
    const lache = (S, n) => { S.nn = n; S.lu = 0; S.dt_ = fin(S); S.zero(true); S.dit('', ''); };
    const S_ = Dc.sim(root, {
      cadre: [18, 8.6], tel: [10.8, 13.8], nom: ['Des filtres à café qui tombent au-dessus d’un détecteur, et le graphique des vitesses', 'Coffee filters falling above a sensor, and the graph of the speeds'], etat: { pts: [], nn: 1, lu: 0, dt_: 0, essais: 0 },
      choix: { axe: { nom: ['Axe vertical', 'Vertical axis'], options: [['v', 'v'], ['v²', 'v²']], val: 0 } },
      curseurs: { n: { nom: ['Filtres emboîtés', 'Nested filters'], min: 1, max: 6, pas: 1, val: 1, u: '', d: 0 } },
      boutons: { go: [['Lâcher', 'Drop'], S => lache(S, S.n)], neuf: [['Vérifier avec 9 filtres', 'Check with 9 filters'], S => lache(S, 9)], efface: [['Effacer les points', 'Clear the points'], S => { S.pts = []; S.lu = 0; S.zero(); S.dit('', ''); boutons(S); }] },
      change(S, n) { if (n === 'axe') return; S.nn = S.n; S.lu = 0; S.zero(); S.dit('', ''); },
      tic(S) { if (S.t >= S.dt_ && !S.lu) { S.essais++; S.lu = vl(S.nn) * bruit(S.essais); S.pts.push([S.nn, S.lu]); S.marche = false; const k = noms(S); if (S.nn === 9) S.dit('Neuf fois plus de poids, trois fois plus de vitesse.', 'Nine times the weight, three times the speed.'); else if (k === 1) S.dit('Un point de plus sur le graphique. Change le nombre de filtres.', 'One more point on the graph. Change the number of filters.'); else if (k === 3) S.dit('Essaie maintenant l’axe v² : les points s’alignent.', 'Now try the v² axis: the points line up.'); boutons(S); } },
      dessin(d, S) {
        const v = d.v, n = S.nn, s = v ? .40 : .44, sol = v ? .75 : -3.55, z = v ? 2.45 : 3.15, x = v ? -2.9 : -6.1, q = S.marche || S.lu ? Math.min(S.t, S.dt_ || 0) * F : 0, yb = sol + (2.0 - Math.min(1.86, VLd(q, vl(n)))) * z, zf = v ? 5.4 : 6.6, pris = !S.marche && !S.lu;
        B4.salle(sol, 1, { sol: 'bois', haut: d.bords.h + .2, h: v ? 1.0 : undefined }); if (v) D.plaque(0, -4.0, 30, 7.6, '#f3f6fb', 1, 0);
        const xr = x - (v ? 1.6 : 1.9); D.plaque(xr, sol + z * 1.05, .22, z * 2.1, '#e9c17a', 1, .03); for (let i = 0; i <= 20; i++) D.ligne([[xr + .11, sol + i * .1 * z], [xr + .11 - (i % 5 ? .10 : .20), sol + i * .1 * z]], '#5b4320', .035, 1); for (const h of [0, .5, 1, 1.5, 2]) Dc.mot(Dc.nb(h, h % 1 ? 1 : 0) + (h === 2 ? ' m' : ''), xr - .22, sol + h * z + (h ? 0 : .12), s * .92, 1, { al: 'right', c: '#5b4320', w: 650 });
        Dc.capteur(x, sol + .22, v ? .42 : .50, { rot: Math.PI / 2, t: S.marche ? S.t : undefined, l: Math.max(.5, yb - sol - .4), T: .5 });
        if (S.marche || S.lu) for (let j = 1; j < 20; j++) { const qj = j * .2, y = sol + (2.0 - VLd(qj, vl(n))) * z; if (qj < q - .02 && y > sol + .55) VLfiltre(x, y, zf, n, .25); } VLfiltre(x, yb, zf, n, 1); if (pris) B4.pince(x + .10 * zf * .92, yb + .055 * zf, zf * .9, 0, { peau: '#8d5a3a', manche: '#1f55e0' });
        Dc.lab(n + ' ' + Dc.tr(n > 1 ? 'filtres' : 'filtre', n > 1 ? 'filters' : 'filter'), x + (v ? 1.75 : 2.15), sol + (v ? 1.25 : 1.15) * z, 1, Dc.P.or, s * 1.1); const xe = v ? 2.9 : -2.55, ye = v ? 1.9 : -1.75; Dc.mot(Dc.tr('vitesse limite', 'terminal velocity'), xe, ye + (v ? .72 : .82), s, 1, { c: VLcv, w: 720 }); Dc.ecran(S.lu ? Dc.q(S.lu, 2, 'm/s') : '– – –', xe, ye, 1, v ? .56 : .60, { w: v ? 3.3 : 3.5 });
        /* the graph */
        const c2 = S.axe, gx = v ? .45 : 4.75, gy = v ? -3.55 : .15; D.carte(v ? 0 : 4.45, v ? -3.55 : 0, v ? 10.5 : 8.8, v ? 6.4 : 8.2, 1, '#ffffff'); const G = Dc.graphe({ x: gx, y: gy - (v ? .05 : .15), w: v ? 8.3 : 7.0, h: v ? 4.3 : 5.9, xmin: 0, xmax: 10, ymin: 0, ymax: c2 ? 9 : 3, xs: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], ys: c2 ? [0, 3, 6, 9] : [0, 1, 2, 3], xt: Dc.tr('nombre de filtres', 'number of filters'), yt: c2 ? 'v² (m²/s²)' : 'v (m/s)', size: v ? .36 : .40, fond: 0, xty: .40 }); G.axes();
        if (c2 && noms(S) >= 3) { let a = 0, b = 0; for (const [i, w] of S.pts) { a += i * w * w; b += i * i; } const m = a / b; G.trace(i => m * i, VLco, 10, 1, { w: .07, tirets: 1 }); Dc.mot('v² ≈ ' + Dc.nb(m, 2) + ' × n', ...G.P(2.6, 6.6), s * 1.15, 1, { c: VLco, w: 760 }); }
        for (const [i, w] of S.pts) D.ball_(G.P(i, c2 ? w * w : w), v ? .15 : .16, i === 9 ? '#12884f' : VLcv, 1);
      }
    });
    function boutons(S) { S.bouton_neuf.style.display = noms(S) >= 3 ? '' : 'none'; }
    boutons(S_);
    Dc.reponse(root, ['Prévois la vitesse limite de 9 filtres', 'Predict the terminal velocity of 9 filters'], ['m/s', 'm/s'], () => 2.7, .05, () => ['Un filtre tombe à environ 0,90 m/s. Avec 9 fois plus de poids, il faut 3 fois plus de vitesse : 2,7 m/s.', 'One filter falls at about 0.90 m/s. With 9 times the weight, it takes 3 times the speed: 2.7 m/s.'], ['Compare la vitesse d’un filtre et celle de quatre filtres.', 'Compare the speed of one filter with that of four filters.']);
  }
};
