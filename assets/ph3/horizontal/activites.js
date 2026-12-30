/* a number with d decimals in a sentence, in the French or the English way (en = 1) */
const HZn = (x, en, d = 2) => (x < 0 && +Math.abs(x).toFixed(d) ? '−' : '') + Math.abs(x).toFixed(d).replace('.', en ? '.' : ',');
/* a small dark screen: lines [name, value, colour] */
function HZlcd(x, y, w, h, L_, s) { D.plaque(x, y, w, h, '#2f3449', 1, .16); D.plaque(x, y, w - .18, h - .18, '#10231f', 1, .1); L_.forEach(([n, q, c], i) => { const Y = y + (h / 2 - .16) - (h - .32) * (i + .5) / L_.length; D.big(n, x - w / 2 + .35, Y, s, 1, { al: 'left', c: '#a9cfc3', w: 600, note: false }); D.big(q, x + w / 2 - .35, Y, s, 1, { al: 'right', c: c || '#8df0b4', w: 750, note: false }); }); }
/* a low open box on the floor, .20 m wide: its back, then (devant = 1) its front, so that the ball goes between them */
function HZboite(x, y, z, devant, ok) { const w = .20 * z, h = .055 * z; if (!devant) { D.plaque(x, y + h * .78, w, h * 1.56, '#9a6a35', 1, .02); return; } D.plaque(x, y + h / 2, w * 1.08, h, ok ? '#58b27c' : '#d9a467', 1, .02); D.ligne([[x - w * .54, y + h - .02], [x + w * .54, y + h - .02]], ok ? '#a9e2bf' : '#f3d3a2', .045, 1); }

const ACTIVITES = {
  /* a ball leaves a shelf horizontally. The student works out where it lands and puts the box there */
  boite(root) {
    const LENT = 4, tps = h => Math.sqrt(2 * h / HZg), COTE = .10;
    const dire = S => {
      S.bouton_lance.disabled = S.marche; if (S.marche) return S.dit('Au ralenti : une image de la balle est gardée tous les dixièmes de seconde.', 'In slow motion: a picture of the ball is kept every tenth of a second.');
      if (!S.fini) return S.dit('Calcule la portée, place la boîte à cette distance, puis lance la balle.', 'Calculate the range, put the box at this distance, then throw the ball.');
      const T = tps(S.E.h), x = S.E.v * T, e = x - S.place, n = HZn, a = Math.abs(e); if (a <= COTE) return S.dit(`Dans la boîte! La balle touche le sol à ${n(x, 0)} m, après ${n(T, 0)} s de chute.`, `In the box! The ball lands at ${n(x, 1)} m, after falling for ${n(T, 1)} s.`);
      S.dit(`Raté : la balle touche le sol à ${n(x, 0)} m, soit ${n(a, 0)} m ${e < 0 ? 'avant' : 'après'} la boîte. Reprends ton calcul : d’abord le temps, puis la portée.`, `Missed: the ball lands at ${n(x, 1)} m, which is ${n(a, 1)} m ${e < 0 ? 'before' : 'beyond'} the box. Go over your calculation: first the time, then the range.`);
    };
    const S_ = Dc.sim(root, {
      cadre: [18, 10.2], tel: [10.8, 11.6], nom: ['Une balle lancée à l’horizontale, une règle et une boîte sur le sol', 'A ball thrown horizontally, a ruler and a box on the floor'],
      curseurs: { haut: { nom: ['Hauteur de départ', 'Starting height'], min: .4, max: 2, pas: .1, val: .8, u: 'm', d: 2 }, vit: { nom: ['Vitesse du lancer', 'Velocity of the throw'], min: 1, max: 5, pas: .1, val: 2.5, u: 'm/s', d: 1 }, place: { nom: ['Place de la boîte', 'Position of the box'], min: .3, max: 3.3, pas: .02, val: 1.6, u: 'm', d: 2 } },
      choix: { temoin: { nom: ['Deuxième balle', 'Second ball'], options: [['Aucune', 'None'], ['Lâchée au même instant', 'Dropped at the same instant']], val: 0 } },
      boutons: { lance: [['Lancer', 'Throw'], S => { if (S.fait) S.vieux = S.E; S.E = { h: S.haut, v: S.vit }; S.fait = 0; S.k = 0; S.fini = 0; S.zero(true); R.vide(); dire(S); }] }, etat: { k: 0, fini: 0, fait: 0, E: null, vieux: null },
      change: (S, n) => { if (n === 'temoin') return dire(S); S.k = 0; S.fini = 0; S.zero(); R.vide(); dire(S); }, debut: S => dire(S), langue: S => dire(S),
      tic: (S, dt) => { S.k += dt / LENT; const T = tps(S.E.h); if (S.k >= T) { S.k = T; S.marche = false; S.fini = 1; S.fait = 1; dire(S); } },
      dessin(d, S) {
        const v = d.v, C = Dc.C, z = v ? 2.5 : 3.9, x0 = v ? -4.2 : -5.95, y0 = v ? -.35 : -4.0, X0 = x0 + HZxb * z, h = S.haut, on = S.marche || S.fini, yt = y0 + h * z, r = Math.max(.13, HZr * z), X = m => X0 + m * z, Y = (H, q) => y0 + (H - HZfall(q, H)) * z + r, rr = p => Dc.balle(HZbal, p[0], p[1], r, 0); B4.salle(y0, 1); if (!v) { B4.fenetre(-.9, 2.6, 2.6, 2.6, 1); }
        HZtable(x0, y0, z, v ? .42 : .60, 1, h); Dc.regle([X(0), y0 - (v ? .10 : .12)], [X(3.5), y0 - (v ? .10 : .12)], { al: 1, de: 0, a: 3.5, pas: .5, dec: 1, sub: 5, h: v ? .5 : .55, size: v ? .40 : .44, unit: 'm' }); D.ligne([[X(0), yt - .05], [X(0), y0]], '#7b8499', .05, 1, { tirets: 1 });
        /* the way of one throw: a picture every tenth of a second */
        const vole = (E, k, c, a) => { const T = Math.min(k, tps(E.h)), P_ = Array.from({ length: 41 }, (_, i) => [X(E.v * T * i / 40), Y(E.h, T * i / 40)]); if (T > .005) D.ligne(P_, c, .06, a, { tirets: 1 }); for (let i = 0; i / 10 <= T + 1e-6; i++) if (i / 10 <= T) D.ball_([X(E.v * i / 10), Y(E.h, i / 10)], r * .95, c, a * .55); };
        const G = on ? S.vieux : S.fait ? S.E : null; if (G) vole(G, 9, '#98a1b3', .8); HZboite(X(S.place), y0, z, 0); HZlanceur(x0, yt, z, on ? 1 : 0); const q = on ? S.k : 0, p = [X(S.vit * q), Y(h, q)], red = [x0 + HZxr * z, Y(h, q)];
        if (S.temoin) { if (on) for (let i = 0; i / 10 <= q; i++) { D.ligne([[red[0], Y(h, i / 10)], [X(S.vit * i / 10), Y(h, i / 10)]], '#7b8499', .04, .9, { tirets: 1 }); D.ball_([red[0], Y(h, i / 10)], r * .95, HZrouge, .4); } Dc.balle(HZrouge, red[0], red[1], r, 0); }
        if (on) vole(S.E, S.k, HZbal, 1); rr(p); const ok = S.fini && Math.abs(S.E.v * tps(S.E.h) - S.place) <= COTE; if (S.fini && !ok) Dc.choc(p[0], y0 + .06, .45, .5); HZboite(X(S.place), y0, z, 1, ok);
        if (!on) { Dc.vec(p[0] + r + .06, p[1], S.vit * (v ? .42 : .6), 0, HZcx, { w: v ? .16 : .19 }); D.big('v~x~', p[0] + r + .06 + S.vit * (v ? .21 : .3), p[1] + (v ? .42 : .5), v ? .52 : .58, 1, { c: HZcx, w: 750 }); }
        if (!v) Dc.cote(-8.62, y0, -8.62, yt, '', 1, { c: C.d, w: .07, bouts: 1 });
        const T_ = [[Dc.tr('Δt', 'Δt'), Dc.q(q, 2, 's')], ['Δd~x~', Dc.q(S.vit * q, 2, 'm'), '#7fe0ea'], ['Δd~y~', Dc.q(HZfall(q, h), 2, 'm'), '#c9b2ff']]; if (v) HZlcd(0, -2.95, 9.6, 2.7, T_, .58); else HZlcd(6.2, 3.45, 5.0, 2.7, T_, .64);
        const yl = v ? -5.0 : 1.55, xl = v ? -4.6 : 2.95; if (G) { D.ball_([xl, yl], .14, '#98a1b3', 1); D.big(Dc.tr('avant : ', 'before: ') + Dc.q(G.h, 2, 'm') + Dc.tr(' ; ', '; ') + Dc.q(G.v, 1, 'm/s'), xl + .35, yl, v ? .48 : .5, 1, { al: 'left', w: 600 }); }
      }
    });
    const R = Dc.reponse(root, ['Vitesse juste avant le sol :', 'Speed just before the floor:'], ['m/s', 'm/s'], () => S_.fini ? Math.hypot(S_.E.v, HZg * tps(S_.E.h)) : NaN, .03, () => {
      if (!S_.fini) return ['Lance d’abord la balle.', 'Throw the ball first.']; const { h, v } = S_.E, T = tps(h), y = HZg * T, w = e => { const n = (x, d) => HZn(x, e, d); return `Δt = √(2 × ${n(h, 2)} ÷ ${n(9.8, 1)}) = ${n(T, 2)} s${e ? ';' : ' ;'} v<sub>y</sub> = ${n(9.8, 1)} × ${n(T, 2)} = ${n(y, 1)} m/s${e ? ';' : ' ;'} v = √(${n(v, 1)}² + ${n(y, 1)}²) = ${n(Math.hypot(v, y), 1)} m/s`; }; return [w(0) + '.', w(1) + '.'];
    }, ['La vitesse horizontale n’a pas changé. Trouve la vitesse verticale, puis utilise Pythagore.', 'The horizontal velocity has not changed. Find the vertical velocity, then use Pythagoras.']);
  },

  /* the water bomber, seen from the ground and seen from the plane at the same time */
  citerne(root) {
    const tps = S => Math.sqrt(2 * S.alt / HZg), AV = 45, BON = 10, but = S => S.vit * tps(S) - S.dist, t0 = S => AV / S.vit;
    const dire = S => {
      S.bouton_vol.disabled = S.marche; if (S.marche) return S.k < t0(S) ? S.dit('L’avion approche du point de largage.', 'The plane is approaching the drop point.') : S.dit('L’eau garde la vitesse de l’avion : elle reste juste au-dessous.', 'The water keeps the velocity of the plane: it stays right below it.');
      if (!S.fini) return S.dit('Calcule le temps de chute, puis la distance que l’eau parcourt. Règle le point de largage et lance le vol.', 'Calculate the time of the fall, then the distance the water travels. Set the drop point and start the flight.');
      const e = but(S), a = Math.round(Math.abs(e)); if (Math.abs(e) <= BON) return S.dit('L’eau tombe sur le feu. Essaie une autre altitude ou une autre vitesse.', 'The water lands on the fire. Try another altitude or another velocity.');
      S.dit(`L’eau tombe ${a} m ${e < 0 ? 'avant' : 'après'} le feu. ${e < 0 ? 'Il fallait la larguer plus tard.' : 'Il fallait la larguer plus tôt.'}`, `The water lands ${a} m ${e < 0 ? 'before' : 'beyond'} the fire. ${e < 0 ? 'It should have been dropped later.' : 'It should have been dropped earlier.'}`);
    };
    const S_ = Dc.sim(root, {
      cadre: [18, 10.6], tel: [10.8, 13.4], nom: ['Un avion-citerne largue son eau avant un feu de forêt, vu du sol et vu de l’avion', 'A water bomber drops its water before a forest fire, seen from the ground and from the plane'],
      curseurs: { alt: { nom: ['Altitude', 'Altitude'], min: 20, max: 50, pas: 5, val: 40, u: 'm' }, vit: { nom: ['Vitesse de l’avion', 'Velocity of the plane'], min: 40, max: 60, pas: 5, val: 50, u: 'm/s' }, dist: { nom: ['Largage avant le feu', 'Drop before the fire'], min: 60, max: 210, pas: 2, val: 90, u: 'm' } },
      boutons: { vol: [['Lancer le vol', 'Start the flight'], S => { S.k = 0; S.fini = 0; S.dit_ = 0; S.zero(true); dire(S); }] }, etat: { k: 0, fini: 0, dit_: 0, essais: [] },
      change: (S, n) => { S.k = 0; S.fini = 0; S.zero(); if (n !== 'dist') R.vide(); dire(S); }, debut: S => dire(S), langue: S => dire(S),
      tic: (S, dt) => { S.k += dt; if (!S.dit_ && S.k >= t0(S)) { S.dit_ = 1; dire(S); } if (S.k >= t0(S) + tps(S) + 1.1) { S.marche = false; S.fini = 1; S.essais = [{ a: S.alt, v: S.vit, d: S.dist, e: but(S) }, ...S.essais].slice(0, 3); dire(S); } },
      dessin(d, S) {
        const v = d.v, C = Dc.C, T = tps(S), k = S.k, q = cl(k - t0(S), 0, T), parti = k > t0(S), bas = k >= t0(S) + T, Xp = -S.dist - AV + S.vit * k, Xw = -S.dist + S.vit * q, bon = Math.abs(but(S)) <= BON, kf = bas && bon ? 1 - .85 * seg(k, t0(S) + T, t0(S) + T + .9) : 1, clap = (k - t0(S) - T) / .9, alt = S.alt;
        /* seen from the ground */
        const W = v ? { y: 4.75, w: 10.6, h: 3.7 } : { y: 2.85, w: 17.8, h: 4.7 }; Dc.vue(0, W.y, W.w, W.h, 1, (w, h) => {
          const z = v ? .0435 : .059, y = -h / 2 + (v ? .95 : 1.02), mi = w / 2 / z, X0 = 30 - mi, X = X0 + (parti ? Math.max(0, Xw - (X0 + mi - 26)) : 0), px = m => (m - X) * z, py = m => y + m * z; HZbois({ X, z, y }, 1, { trous: [-S.dist] }); HZfeu(px(0), y, z, k, 1, kf);
          D.ligne([[px(-S.dist), y], [px(-S.dist), py(alt)]], '#e86400', .07, 1, { tirets: 1 }); Dc.cote(px(-S.dist), y - (v ? .34 : .36), px(0), y - (v ? .34 : .36), '', 1, { c: C.d, w: .08, bouts: 1 }); Dc.mot(Dc.q(S.dist, 0, 'm'), (px(-S.dist) + px(0)) / 2, y - (v ? .66 : .72), v ? .46 : .5, 1, { c: HZvert, w: 750 });
          if (parti) { D.ligne(Array.from({ length: 31 }, (_, i) => { const u = q * i / 30; return [px(-S.dist + S.vit * u), py(alt - 4.9 * u * u)]; }), '#1d6fc0', .07, 1, { tirets: 1 }); if (!bas) HZeau(px(Xw), py(alt - 4.9 * q * q), Math.max(.15, 1.7 * z)); HZplouf(px(Xw), y + .05, v ? .55 : .8, clap); } HZciterne(px(Xp), py(alt), z, { portes: seg(k, t0(S) - .15, t0(S) + .05) });
          lab_(_t('vu du sol', 'from the ground'), w / 2 - (v ? 1.95 : 1.6), h / 2 - .42, Dc.P.gris, .46); lab_(_t('largage', 'drop'), px(-S.dist) + (v ? .85 : 1.15), py(alt * .52), Dc.P.orange, .44);
        });
        /* seen from the plane: it stays in the middle, the ground goes by */
        const V = v ? { x: 0, y: .35, w: 10.6, h: 4.8 } : { x: -3.9, y: -2.42, w: 10.0, h: 5.55 }; Dc.vue(V.x, V.y, V.w, V.h, 1, (w, h) => {
          const z = Math.min(v ? .092 : .108, (h - 1.75) / alt), y = -h / 2 + .62, py = m => y + m * z; HZbois({ X: Xp, z, y }, 1); HZfeu(-Xp * z, y, z, k, 1, kf); if (parti) { D.ligne([[0, py(alt)], [0, bas ? y : py(alt - 4.9 * q * q)]], '#1d6fc0', .07, 1, { tirets: 1 }); if (!bas) HZeau(0, py(alt - 4.9 * q * q), Math.max(.18, 1.8 * z)); else HZplouf((Xw - Xp) * z, y + .05, .8, clap); } HZciterne(0, py(alt), z, { portes: seg(k, t0(S) - .15, t0(S) + .05) }); lab_(_t('vu de l’avion', 'from the plane'), -w / 2 + (v ? 1.75 : 1.85), h / 2 - .42, Dc.P.gris, .46);
        });
        /* the numbers of the fall, then the last flights */
        const T_ = [['Δt', Dc.q(q, 2, 's')], ['Δd~x~', Dc.q(S.vit * q, 0, 'm'), '#7fe0ea'], ['Δd~y~', Dc.q(Math.min(alt, 4.9 * q * q), 1, 'm'), '#c9b2ff']]; if (v) HZlcd(0, -3.5, 10.2, 2.3, T_, .54); else HZlcd(5.15, -1.05, 7.3, 2.6, T_, .62);
        const xs = v ? [-4.0, -1.35, 1.2, 3.9] : [2.3, 4.25, 6.2, 8.05], yh = v ? -5.05 : -2.85, F = v ? .44 : .46, pas = v ? .5 : .62; [Dc.tr('altitude', 'altitude'), Dc.tr('vitesse', 'velocity'), Dc.tr('largage', 'drop'), Dc.tr('écart', 'error')].forEach((n, i) => D.big(n, xs[i], yh, F, 1, { w: 700, note: false })); S.essais.slice(0, v ? 2 : 3).forEach((E, j) => [Dc.q(E.a, 0, 'm'), Dc.q(E.v, 0, 'm/s'), Dc.q(E.d, 0, 'm'), (E.e >= .5 ? '+' : '') + Dc.q(Math.round(E.e), 0, 'm')].forEach((n, i) => D.big(n, xs[i], yh - (j + 1) * pas, F, 1, { w: i === 3 ? 750 : 550, c: i === 3 ? (Math.abs(E.e) <= BON ? HZvert : '#b3261c') : undefined, note: false })));
      }
    });
    const R = Dc.reponse(root, ['Durée de la chute :', 'Time of the fall:'], ['s', 's'], () => tps(S_), .025, () => { const T = tps(S_), w = e => { const n = (x, d) => HZn(x, e, d); return `√(2 × ${S_.alt} ÷ ${n(9.8, 1)}) = ${n(T, 2)} s`; }; return [`Δt = ${w(0)}. Pendant ce temps, l’eau avance de ${S_.vit} × ${HZn(T, 0)} = ${Math.round(S_.vit * T)} m.`, `Δt = ${w(1)}. During this time, the water moves forward ${S_.vit} × ${HZn(T, 1)} = ${Math.round(S_.vit * T)} m.`]; }, ['La vitesse de l’avion n’intervient pas : utilise seulement l’altitude et g.', 'The velocity of the plane plays no part: use only the altitude and g.']);
  }
};
