/* a number with d decimals in a sentence, in the French or the English way (en = 1) */
const LPn = (x, en, d = 2) => (x < 0 && +Math.abs(x).toFixed(d) ? '−' : '') + Math.abs(x).toFixed(d).replace('.', en ? '.' : ',');
/* chance: around 0, almost always between -1 and 1, never beyond 1.9 */
const LPhasard = () => Math.max(-1.9, Math.min(1.9, (Math.random() + Math.random() + Math.random() - 1.5) / .5));
/* a small dark screen: lines [name, value] */
function LPlcd(x, y, w, h, L_, s) { D.plaque(x, y, w, h, '#2f3449', 1, .16); D.plaque(x, y, w - .18, h - .18, '#10231f', 1, .1); L_.forEach(([n, q], i) => { const Y = y + (h / 2 - .16) - (h - .32) * (i + .5) / L_.length; D.big(n, x - w / 2 + .32, Y, s, 1, { al: 'left', c: '#a9cfc3', w: 600, note: false }); D.big(q, x + w / 2 - .32, Y, s, 1, { al: 'right', c: '#8df0b4', w: 750, note: false }); }); }
const LPmoy = M => M.reduce((s, x) => s + x, 0) / M.length;
/* the same shot from the side: S = the simulation, H = height of the exit, th = angle, boite = place of the box or null */
function LPscene(w, h, v, z, x0, S, H, th, boite) {
  const y0 = -h / 2 + (v ? .92 : 1.0), c = { x: x0, y: y0 + H * z, z }, X = m => x0 + m * z, E = S.E, vole = S.marche && S.k > 0, pret = !S.marche || S.k <= 0;
  B4.salle(y0, 1, { x0: -w / 2 - .1, x1: w / 2 + .1, haut: h / 2 + .1, h: 1.4 }); LPtable(X(-.035), y0, z, .95, 1, H - .23); LPlanceur(c.x, c.y, z, th, pret ? 0 : 1, 1, { bille: pret }); D.ligne([[x0, c.y - .03], [x0, y0 + .28]], '#3c4156', .045, 1); Dc.plume(x0, y0 + .02, .30, {}, (g, p) => { p('M-.26 .92 C-.34 .6 -.2 .3 0 0 C.2 .3 .34 .6 .26 .92 Z', ['#e8bd5c', '#a8741d', .9, 0], '#7d5512', .04); });
  Dc.regle([x0, y0 - .05], [X(2.5), y0 - .05], { de: 0, a: 2.5, pas: .5, sub: 5, dec: 1, unit: 'm', h: v ? .40 : .44, size: v ? .34 : .38 }); if (boite != null) LPboite(X(boite), y0, z, 0); if (vole && E) LPvol(c, E, S.k, 1, { r: v ? .13 : .15, w: .06 }); if (boite != null) LPboite(X(boite), y0, z, 1); return { c, X, y0 };
}

const ACTIVITES = {
  /* horizontal shots: read the marks, find the speed */
  mesurer(root) {
    const CRANS = [2.9, 3.7, 4.6], LENT = 1.7, PLEINE = 10, chute = S => Math.sqrt(2 * S.haut / LPg), n = LPn;
    const dire = S => {
      const m = S.M.length; S.bouton_tire.disabled = S.marche || m >= PLEINE; S.bouton_feuille.disabled = S.marche || !m; if (S.marche) return S.dit('Au ralenti, la bille vole vers la feuille.', 'In slow motion, the ball flies toward the sheet.');
      if (!m) return S.dit('Tire au moins trois fois. Lis ensuite les marques sur le ruban.', 'Shoot at least three times. Then read the marks on the tape.'); if (m < 3) return S.dit(`${m === 1 ? 'Une marque' : 'Deux marques'}. Tire encore, car deux tirs ne tombent jamais au même endroit.`, `${m === 1 ? 'One mark' : 'Two marks'}. Shoot again, because two shots never land in the same place.`);
      S.dit(`${m} marques. Lis-les sur le ruban, calcule leur moyenne, puis trouve la vitesse.${m >= PLEINE ? ' La feuille est pleine.' : ''}`, `${m} marks. Read them on the tape, calculate their mean, then find the velocity.${m >= PLEINE ? ' The sheet is full.' : ''}`);
    };
    const propre = S => { S.M = []; S.k = -9; S.E = null; S.zero(); dire(S); };
    const S_ = Dc.sim(root, {
      cadre: [18, 10.6], tel: [10.8, 11.4], nom: ['Un lanceur horizontal vu de côté, et la feuille vue d’en haut avec les marques de la bille', 'A horizontal launcher seen from the side, and the sheet seen from above with the marks of the ball'],
      curseurs: { haut: { nom: ['Hauteur de la sortie', 'Height of the exit'], min: .8, max: 1.2, pas: .05, val: .95, u: 'm', d: 2 } }, choix: { cran: { nom: ['Cran du ressort', 'Notch of the spring'], options: [['1', '1'], ['2', '2'], ['3', '3']], val: 1 } },
      boutons: { tire: [['Tirer', 'Shoot'], S => { S.E = LPtir(CRANS[S.cran] * (1 + .009 * LPhasard()), 0, S.haut); S.k = -.3; S.zero(true); dire(S); }], feuille: [['Nouvelle feuille', 'New sheet'], S => propre(S)] }, etat: { k: -9, E: null, M: [] },
      change: S => { propre(S); R.vide(); }, debut: S => dire(S), langue: S => dire(S),
      tic: (S, dt) => { S.k += dt / (S.k < 0 ? 1 : LENT); if (S.k >= S.E.T + .06) { S.M = [...S.M, { m: S.E.R, y: .55 * Math.random() * (S.M.length % 2 ? 1 : -1) }]; S.marche = false; dire(S); } },
      dessin(d, S) {
        const v = d.v, H = S.haut, W1 = v ? [0, 2.95, 10.6, 5.3] : [0, 2.2, 17.8, 6.0], W2 = v ? [0, -2.85, 10.6, 5.4] : [0, -3.1, 17.8, 4.2], c0 = Math.round(CRANS[S.cran] * chute(S) * 20) / 20;
        Dc.vue(...W1, 1, (w, h) => { const z = v ? 3.1 : 3.9, q = LPscene(w, h, v, z, v ? -3.3 : -5.6, S, H, 0, null), xh = q.X(v ? .30 : .32); D.plaque(q.X(c0), q.y0 + .05, .36 * z, .10, '#2b3350', 1, .02); D.ligne([[q.c.x, q.c.y], [xh + .25, q.c.y]], LPcy, .045, .8, { tirets: 1 }); Dc.cote(xh, q.y0, xh, q.c.y, '', 1, { c: LPcy, w: .08, bouts: 1 }); Dc.mot(Dc.q(H, 2, 'm'), xh + .25, q.y0 + H * z * .42, v ? .50 : .54, 1, { al: 'left', c: LPcy, w: 750 });
          LPlcd(v ? 3.25 : 6.05, h / 2 - (v ? .95 : 1.25), v ? 3.7 : 5.0, v ? 1.45 : 1.8, [[Dc.tr('cran du ressort', 'spring notch'), String(S.cran + 1)], [Dc.tr('tirs', 'shots'), String(S.M.length)]], v ? .40 : .50); }, { r: .25 });
        Dc.vue(...W2, 1, (w, h) => { LPfeuille(w, h, c0 - .1, c0 + .1, S.M.map(q => [q.m, q.y * (v ? 1.5 : 1), 1]), { fils: 1, sub: 10, size: v ? .40 : .44 }); D.big(Dc.tr('distance du fil à plomb, en mètres', 'distance from the plumb line, in metres'), 0, -h / 2 + (v ? .38 : .30), v ? .42 : .44, 1, { w: 600, c: '#3f4a63' }); }, { r: .25 });
      }
    });
    const R = Dc.reponse(root, ['À quelle vitesse la bille sort-elle du lanceur?', 'At what velocity does the ball leave the launcher?'], ['m/s', 'm/s'], () => S_.M.length >= 3 ? CRANS[S_.cran] : NaN, .04, () => {
      if (S_.M.length < 3) return ['Tire d’abord au moins trois fois.', 'Shoot at least three times first.']; const T = chute(S_), m = LPmoy(S_.M.map(q => q.m)), f = en => `Δt = √(2 × ${n(S_.haut, en)} ÷ ${n(9.8, en, 1)}) = ${n(T, en, 3)} s. ${en ? 'Mean range' : 'Portée moyenne'}${en ? ':' : ' :'} ${n(m, en)} m. v = ${n(m, en)} ÷ ${n(T, en, 3)} = ${n(CRANS[S_.cran], en, 1)} m/s.`; return [f(0), f(1)];
    }, ['La hauteur donne le temps de la chute. Divise ensuite la portée moyenne par ce temps.', 'The height gives the time of the fall. Then divide the mean range by this time.']);
  },

  /* a shot at an angle: predict, place the box, shoot */
  predire(root) {
    const V = 3.7, LENT = 1.15, DEMI = .05, vraie = a => Math.sqrt(V * V - 2 * LPg * .06 * LPsi(a)), calc = a => LPtir(V, a), n = LPn, nouveau = S => LPtir(vraie(S.ang) * (1 + .0045 * LPhasard()), S.ang), dans = (S, m) => Math.abs(m - S.boite) <= DEMI;
    const dire = S => {
      S.bouton_une.disabled = S.bouton_dix.disabled = S.marche; if (S.marche) return S.reste ? 0 : S.dit('Au ralenti.', 'In slow motion.'); const M = S.M, k = M.length;
      if (!k) return S.dit('Calcule la portée et vérifie ton nombre. Pose ensuite la boîte et tire.', 'Calculate the range and check your number. Then place the box and shoot.'); const m = LPmoy(M), e = m - S.boite, ici = M.filter(q => dans(S, q)).length, cm = Math.round(Math.abs(e) * 100);
      if (k === 1) return ici ? S.dit('Dans la boîte du premier coup!', 'In the box on the first shot!') : S.dit(`Raté : la bille tombe ${cm} cm ${e < 0 ? 'avant' : 'après'} le centre de la boîte.`, `Missed: the ball lands ${cm} cm ${e < 0 ? 'before' : 'beyond'} the centre of the box.`);
      const bien = Math.abs(S.boite - calc(S.ang).R) < .025, court = calc(S.ang).R - m; const f = [`${ici} ${ici > 1 ? 'billes' : 'bille'} sur ${k} dans la boîte. Moyenne : ${n(m, 0)} m.`, `${ici} ${ici === 1 ? 'ball' : 'balls'} out of ${k} in the box. Mean: ${n(m, 1)} m.`];
      if (bien && court > .025) return S.dit(f[0] + ` La boîte est à la portée calculée, mais il manque ${Math.round(court * 100)} cm : la bille sort moins vite quand le lanceur est penché.`, f[1] + ` The box is at the calculated range, but ${Math.round(court * 100)} cm are missing: the ball comes out slower when the launcher is tilted.`);
      if (ici < k / 2) return S.dit(f[0] + ` ${e < 0 ? 'Rapproche' : 'Éloigne'} la boîte d’environ ${cm} cm.`, f[1] + ` Move the box about ${cm} cm ${e < 0 ? 'closer' : 'farther away'}.`); S.dit(f[0], f[1]);
    };
    const part = (S, q) => { S.reste = q - 1; S.E = nouveau(S); S.k = q > 1 ? -.05 : -.3; S.zero(true); dire(S); };
    const S_ = Dc.sim(root, {
      cadre: [18, 10.9], tel: [10.8, 11.8], nom: ['Un lanceur incliné, une boîte posée sur le sol, et l’endroit où chaque bille tombe', 'A tilted launcher, a box on the floor, and the place where each ball lands'],
      curseurs: { ang: { nom: ['Angle du lanceur', 'Angle of the launcher'], min: 0, max: 60, pas: 5, val: 30, u: '°' }, boite: { nom: ['Centre de la boîte', 'Centre of the box'], min: .5, max: 2.45, pas: .01, val: 1.5, u: 'm', d: 2 } },
      boutons: { une: [['Tirer une bille', 'Shoot one ball'], S => { S.M = []; part(S, 1); }], dix: [['Tirer dix billes', 'Shoot ten balls'], S => { S.M = []; part(S, 10); }] }, etat: { k: -9, E: null, M: [], reste: 0 },
      change: (S, q) => { S.M = []; S.k = -9; S.E = null; S.reste = 0; S.zero(); if (q === 'ang') R.vide(); dire(S); }, debut: S => dire(S), langue: S => dire(S),
      tic: (S, dt) => { S.k += dt / (S.k < 0 ? 1 : S.reste || S.M.length ? .8 : LENT); if (S.k < S.E.T + .05) return; S.M = [...S.M, S.E.R]; if (S.reste > 0) { S.reste--; S.E = nouveau(S); S.k = -.06; } else { S.marche = false; dire(S); } },
      dessin(d, S) {
        const v = d.v, W1 = v ? [0, 2.4, 10.6, 6.8] : [0, 1.95, 17.8, 6.9], W2 = v ? [0, -3.55, 10.6, 4.5] : [0, -3.55, 17.8, 3.6], a = S.ang, z = v ? 3.1 : 3.9;
        Dc.vue(...W1, 1, (w, h) => {
          const q = LPscene(w, h, v, z, v ? -3.3 : -5.6, S, LPh, a, S.boite), g = v ? .42 : .48, c = q.c; if (!S.marche) { if (a) { D.ligne([[c.x, c.y], [c.x + (v ? 1.5 : 1.8), c.y]], LProuge, .045, 1, { tirets: 1 }); Dc.angle(c.x, c.y, v ? .95 : 1.1, 0, a, '', 1, { c: Dc.C.F, w: .06 }); } Dc.vec(c.x, c.y, V * g * LPco(a), V * g * LPsi(a), Dc.C.v, { w: v ? .15 : .17 }); if (a) Dc.mot(a + '°', c.x + (v ? 1.65 : 1.95), c.y - (v ? .36 : .40), v ? .48 : .52, 1, { c: LProuge, w: 750 }); }
          if (S.M.length === 1 && S.E) D.ligne(LParc(S.E, c), LPgris, .06, .9, { tirets: 1 }); LPlcd(v ? 2.55 : 5.75, h / 2 - (v ? .95 : 1.15), v ? 5.1 : 5.6, v ? 1.45 : 1.75, [[Dc.tr('vitesse à 0°', 'velocity at 0°'), Dc.q(V, 1, 'm/s')], [Dc.tr('hauteur', 'height'), Dc.q(LPh, 2, 'm')]], v ? .42 : .50);
        }, { r: .25 });
        D.plaque(W2[0], W2[1], W2[2], W2[3], '#ffffff', 1, .25); const w = v ? 9.3 : 15.6, a0 = Math.round((S.boite - .15) * 20) / 20, b0 = a0 + .3, X = m => -w / 2 + (m - a0) / .3 * w, yl = W2[1] - (v ? .95 : .55), hb = v ? 2.0 : 1.6, r = v ? .14 : .17;
        D.plaque(X(S.boite), yl + hb / 2, X(S.boite + DEMI) - X(S.boite - DEMI), hb, '#ffe1c0', 1, .04); for (const e of [-1, 1]) D.ligne([[X(S.boite + e * DEMI), yl], [X(S.boite + e * DEMI), yl + hb]], '#d9853a', .06, 1); D.big(Dc.tr('boîte', 'box'), X(S.boite), yl + hb + .32, v ? .46 : .48, 1, { w: 700, c: '#a8500f' });
        B4.axe(0, yl, w, a0, b0, .05, 1, { d: 2, size: v ? .38 : .42, un: v ? 2 : 1 }); D.big(Dc.tr('portée (m)', 'range (m)'), w / 2 + .25, yl - (v ? .92 : .88), v ? .40 : .42, 1, { al: 'right', w: 650, c: '#3f4a63' }); const T = S.M.filter(m => m > a0 && m < b0); B4.pile(T, X, r).forEach(([x, y], i) => D.ball(dans(S, T[i]) ? LPin : LPout, x, yl + .06 + y, r, 1));
        /* a ball that lands far from the box: only an arrow on its side */
        const hors = S.M.filter(m => m <= a0 || m >= b0); if (hors.length && !S.marche) { const g = hors[0] <= a0 ? -1 : 1, x = g * w / 2; D.ligne([[x - g * 1.1, yl + .55], [x, yl + .55]], LPout, .10, 1, { fleche: 1, tete: .3 }); D.big(Dc.q(LPmoy(hors), 2, 'm'), x - g * .75, yl + 1.05, v ? .44 : .46, 1, { w: 700, c: '#a8500f' }); }
        if (S.M.length > 1 && !S.marche) { const m = LPmoy(S.M), dehors = m < a0 || m > b0, x = X(cl(m, a0, b0)), xb = X(S.boite), g = x < xb ? -1 : 1, e = v ? 3.0 : 3.55; if (!dehors) D.ligne([[x, yl], [x, yl + hb + .05]], LPvert, .09, 1); Dc.lab(Dc.tr('moyenne : ', 'mean: ') + Dc.q(m, 2, 'm'), cl(g < 0 ? Math.min(x, xb - e) : Math.max(x, xb + e), -w / 2 + 1.7, w / 2 - 1.7), yl + hb + .36, 1, Dc.P.vert, v ? .46 : .48); }
      }
    });
    const R = Dc.reponse(root, ['Quelle portée prédis-tu, avec 3,7 m/s à la sortie?', 'What range do you predict, with 3.7 m/s at the exit?'], ['m', 'm'], () => calc(S_.ang).R, .02, () => {
      const F = calc(S_.ang), vf = Math.sqrt(F.vy ** 2 + 2 * LPg * LPh), f = en => `v<sub>iy</sub> = ${n(V, en, 1)} × sin ${S_.ang}° = ${n(F.vy, en)} m/s. v<sub>fy</sub> = √(${n(F.vy, en)}² + 2 × ${n(9.8, en, 1)} × ${n(LPh, en)}) = ${n(vf, en)} m/s ${en ? 'downward' : 'vers le bas'}. Δt = (${n(F.vy, en)} + ${n(vf, en)}) ÷ ${n(9.8, en, 1)} = ${n(F.T, en, 3)} s. Δd<sub>x</sub> = ${n(F.vx, en)} × ${n(F.T, en, 3)} = ${n(F.R, en)} m.`; return [f(0), f(1)];
    }, ['Trouve les deux composantes de la vitesse. La verticale donne le temps du vol, et l’horizontale donne la portée.', 'Find the two components of the velocity. The vertical one gives the time of flight, and the horizontal one gives the range.']);
  }
};
