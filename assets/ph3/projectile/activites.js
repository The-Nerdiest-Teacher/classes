/* a number with d decimals in a sentence, in the French or the English way (en = 1) */
const PJn = (x, en, d = 2) => (x < 0 && +Math.abs(x).toFixed(d) ? '−' : '') + Math.abs(x).toFixed(d).replace('.', en ? '.' : ',');
/* a small dark screen: lines [name, value, colour] */
function PJlcd(x, y, w, h, L_, s) { D.plaque(x, y, w, h, '#2f3449', 1, .16); D.plaque(x, y, w - .18, h - .18, '#10231f', 1, .1); L_.forEach(([n, q, c], i) => { const Y = y + (h / 2 - .16) - (h - .32) * (i + .5) / L_.length; D.big(n, x - w / 2 + .35, Y, s, 1, { al: 'left', c: '#a9cfc3', w: 600, note: false }); D.big(q, x + w / 2 - .35, Y, s, 1, { al: 'right', c: c || '#8df0b4', w: 750, note: false }); }); }
/* heights in metres: the heads of the wall when it jumps, the crossbar, the width of the ball */
const PJtetes = 1.9, PJbarre = 2.44, PJlarge = .22;
/* what becomes of a free kick: speed, angle, distance of the goal. fin = the moment something happens */
function PJissue(v, a, D_) {
  const F = PJtir(v, a), h = x => F.p(x / F.vx)[1], hm = h(PJmurX), hb = h(D_), r = F.R < PJmurX ? 'court' : hm < PJtetes ? 'mur' : F.R < D_ ? 'court' : hb + PJlarge < PJbarre ? 'but' : hb < PJbarre + PJlarge / 2 ? 'barre' : 'haut';
  return { v, a, D: D_, F, hm, hb, r, fin: r === 'mur' ? (PJmurX - .2) / F.vx : r === 'court' ? F.T : r === 'haut' ? Math.min(F.T, (D_ + 5) / F.vx) : D_ / F.vx };
}
/* where the ball is, k seconds after the kick, and after the net, the wall, the bar or the ground */
function PJou(E, k) {
  if (k <= E.fin) return E.F.p(Math.max(0, k)); const f = cl((k - E.fin) / .45), [x, y] = E.F.p(E.fin); if (E.r === 'haut') return [x, y];
  if (E.r === 'court') return [x + 1.6 * f * (1 - f * .4), .45 * Math.abs(Math.sin(f * Math.PI)) * (1 - f * .5)]; return [x + (E.r === 'but' ? 1.25 : E.r === 'mur' ? -1.2 : -1.7) * f, y * (1 - f * f)];
}
const PJk_ = .5 * 1.2 * Math.PI * .11 * .11 * .20 / .43, PJvols = {};
/* a kick at 20 m/s and a degrees, with or without the air: its points every hundredth of a second, its time and its range */
function PJvol(a, air) {
  const c = a + '|' + air; if (PJvols[c]) return PJvols[c]; const F = PJtir(20, a), P = [[0, 0]], K = air ? PJk_ : 0, h = .001; let x = 0, y = 0, vx = F.vx, vy = F.vy, T = 0, R = 0;
  for (let i = 1; i < 6000; i++) { const s = Math.hypot(vx, vy), ox = x, oy = y; x += vx * h; y += vy * h - PJg * h * h / 2; vx -= K * s * vx * h; vy -= (PJg + K * s * vy) * h; if (y < 0) { const u = oy / (oy - y); R = ox + (x - ox) * u; T = (i - 1 + u) * h; break; } if (i % 10 === 0) P.push([x, y]); }
  if (!air) { T = F.T; R = F.R; } P.push([R, 0]); return PJvols[c] = { a, air, P, T, R };
}

const ACTIVITES = {
  /* a free kick: over the wall, under the crossbar */
  coupfranc(root) {
    const LENT = 2, BUTS = [18, 20, 25], MOTS = { but: ['but', 'goal'], mur: ['dans le mur', 'in the wall'], barre: ['sur la barre', 'on the bar'], haut: ['trop haut', 'too high'], court: ['trop court', 'too short'] }, reste = E => (E.r === 'haut' ? 0 : .45);
    const regle = S => PJissue(S.vit, S.ang, BUTS[S.but]), possible = (v, D_) => { for (let a = 10; a <= 50; a++) if (PJissue(v, a, D_).r === 'but') return 1; return 0; };
    const dire = S => {
      S.bouton_tire.disabled = S.marche; if (S.marche) return S.dit('Au ralenti, deux fois plus lent que dans la réalité.', 'In slow motion, two times slower than in reality.');
      if (!S.fini) return S.dit('Calcule la hauteur du ballon au but et vérifie ton nombre. Tire ensuite.', 'Calculate the height of the ball at the goal and check your number. Then kick.');
      const E = S.E, n = PJn, m = E.hm - PJtetes, b = E.hb - PJbarre, non = !possible(E.v, E.D);
      if (E.r === 'but') return S.dit(`But! Le ballon passe ${n(m, 0)} m au-dessus des têtes, et il entre ${n(-b - PJlarge, 0)} m sous la barre.`, `Goal! The ball goes ${n(m, 1)} m over the heads, and it goes in ${n(-b - PJlarge, 1)} m under the crossbar.`);
      const Z = E.r === 'mur' ? [`Dans le mur : le ballon arrive ${n(-m, 0)} m trop bas.`, `In the wall: the ball is ${n(-m, 1)} m too low.`, 'Il faut un angle plus grand.', 'A larger angle is needed.'] : E.r === 'barre' ? ['Le ballon frappe la barre.', 'The ball hits the crossbar.', 'Il faut un angle un peu plus petit.', 'A slightly smaller angle is needed.'] : E.r === 'haut' ? [`Trop haut : le ballon passe ${n(b, 0, 1)} m au-dessus de la barre.`, `Too high: the ball goes ${n(b, 1, 1)} m over the crossbar.`, 'Il faut un angle plus petit.', 'A smaller angle is needed.'] : [`Trop court : le ballon touche le sol à ${n(E.F.R, 0, 1)} m, avant le but.`, `Too short: the ball lands at ${n(E.F.R, 1, 1)} m, before the goal.`, 'Il faut un angle plus grand.', 'A larger angle is needed.'];
      if (!non) return S.dit(Z[0] + ' ' + Z[2], Z[1] + ' ' + Z[3]); if (E.v < 18) return S.dit(Z[0] + ` À ${E.v} m/s, aucun angle n’atteint le but : augmente la vitesse.`, Z[1] + ` At ${E.v} m/s, no angle reaches the goal: increase the speed.`);
      S.dit(Z[0] + ` À ${E.v} m/s, un ballon qui passe au-dessus du mur passe aussi au-dessus du but : réduis la vitesse.`, Z[1] + ` At ${E.v} m/s, a ball that goes over the wall also goes over the goal: lower the speed.`);
    };
    const S_ = Dc.sim(root, {
      cadre: [18, 10.6], tel: [10.8, 13.4], nom: ['Un coup franc vu de côté, avec deux vues rapprochées : au mur et au but', 'A free kick seen from the side, with two close-ups: at the wall and at the goal'],
      curseurs: { ang: { nom: ['Angle du tir', 'Angle of the kick'], min: 10, max: 50, pas: 1, val: 35, u: '°' }, vit: { nom: ['Vitesse du ballon', 'Speed of the ball'], min: 15, max: 30, pas: 1, val: 20, u: 'm/s' } },
      choix: { but: { nom: ['Distance du but', 'Distance of the goal'], options: [['18 m', '18 m'], ['20 m', '20 m'], ['25 m', '25 m']], val: 1 } },
      boutons: { tire: [['Tirer', 'Kick'], S => { if (S.fini) S.vieux = S.E; S.E = regle(S); S.k = -.75; S.fini = 0; S.zero(true); dire(S); }] }, etat: { k: -9, fini: 0, E: null, vieux: null, essais: [] },
      change: (S, n) => { if (S.fini) S.vieux = S.E; if (n === 'but') S.vieux = null; S.k = -9; S.fini = 0; S.zero(); R.vide(); dire(S); }, debut: S => dire(S), langue: S => dire(S),
      tic: (S, dt) => { S.k += dt / (S.k < 0 ? 1 : LENT); if (S.k >= S.E.fin + reste(S.E)) { S.k = S.E.fin + reste(S.E); S.marche = false; S.fini = 1; S.essais = [S.E, ...S.essais].slice(0, 3); dire(S); } },
      dessin(d, S) {
        const v = d.v, C = Dc.C, D_ = BUTS[S.but], on = S.marche || S.fini, E = on ? S.E : regle(S), k = on ? S.k : 0, kf = Math.max(0, k), p = PJou(E, kf), saut = kf > 0 ? Math.sin(cl((kf - .15) / .7) * Math.PI) * .8 : 0, filet = E.r === 'but' ? cl((kf - E.fin) / .3) : 0;
        /* one way, drawn in any of the three views */
        const chemin = (F, k0, k1, px, py, c, w) => { if (k1 - k0 > .01) D.ligne(Array.from({ length: 41 }, (_, i) => { const q = F.p(L(k0, k1, i / 40)); return [px(q[0]), py(q[1])]; }), c, w, 1, { tirets: 1 }); };
        /* the whole field */
        const W = v ? { y: 4.35, w: 10.6, h: 4.5 } : { y: 2.6, w: 17.8, h: 5.2 }; Dc.vue(0, W.y, W.w, W.h, 1, (w, h) => {
          const z = v ? 9.6 / (D_ + 6.1) : Math.min(.66, 16.6 / (D_ + 6.1)), x0 = v ? -w / 2 + .25 + 3.95 * z : -(D_ - 1.6) * z / 2, y0 = -h / 2 + (v ? 1.15 : 1.35), X = m => x0 + m * z, Y = m => y0 + (m + .11) * z, g = v ? .075 : .11, a = E.a;
          PJterrain(y0, z, 1, { h: 1.0, arbres: .7, nuages: 0 }); PJbut(X(D_), y0, z, 1, filet); PJgarde(X(D_ - .5), y0, z); PJmur(X(PJmurX), y0, z, 1, saut);
          if (S.vieux) chemin(S.vieux.F, 0, Math.min(S.vieux.fin, S.vieux.F.T), X, Y, '#8a93a8', .05); if (on) chemin(E.F, 0, Math.min(kf, E.fin), X, Y, '#ffffff', .08);
          PJfrappe(x0, y0, z, on ? (k < 0 ? k * 1.5 : k * 1.2) : -2, 1); if (on) PJballon([X(p[0]), Y(p[1])], z, 1, kf * 6); if (!on) { Dc.vec(X(0), Y(0), E.F.vx * g, E.F.vy * g, C.v, { w: v ? .16 : .19 }); Dc.angle(X(0), Y(0), v ? 1.0 : 1.35, 0, a, '', 1, { c: C.F, w: .07 }); Dc.mot(a + '°', X(0) + (v ? 1.45 : 1.85) * PJco(a * .42) + .1, Y(0) + (v ? 1.45 : 1.85) * PJsi(a * .42) + .05, v ? .48 : .54, 1, { c: '#b3261c', w: 750 }); PJballon([X(0), Y(0)], z); }
          const e = v ? .36 : .42; [[PJmurX, 1, Dc.q(9.15, 2, 'm')], [D_, 2, Dc.q(D_, 0, 'm')]].forEach(([m, i, n]) => { Dc.cote(X(0), y0 - e * i, X(m), y0 - e * i, '', 1, { c: C.d, w: .07, bouts: 1 }); Dc.mot(n, X(i === 1 ? m / 2 : m * .7), y0 - e * i, v ? .44 : .48, 1, { c: PJvert, w: 750 }); });
          if (S.fini) Dc.lab(Dc.tr(...MOTS[E.r]), E.r === 'mur' ? X(PJmurX) : E.r === 'court' ? Math.min(X(E.F.R), X(D_) - 1) : X(D_) - (v ? .6 : .3), y0 + (v ? 1.55 : 2.35), 1, E.r === 'but' ? Dc.P.vert : Dc.P.rouge, v ? .5 : .58, { w: 750 });
        });
        /* two close-ups: at the wall, at the goal */
        const gros = (V, m0, h0, nom, f) => { D.plaque(V[0], V[1], V[2] + .14, V[3] + .14, '#ffffff', 1, .32); D.plaque(V[0], V[1], V[2] + .2, V[3] + .2, 'rgba(60,75,110,.18)', 1, .34); Dc.vue(V[0], V[1], V[2], V[3], 1, (w, h) => {
          const zz = (h - .55) / 3.55, y = -h / 2 + .42, x = v ? .35 : .3, px = m => x + (m - m0) * zz, py = m => y + (m + .11) * zz; Dc.ciel('jour', 1, { y }); Dc.collines(y, .8, .7); Dc.sol(y, 'herbe', 1); [1, 2, 3].forEach(i => { D.ligne([[-w / 2 + (v ? .95 : 1.1), y + i * zz], [w / 2, y + i * zz]], '#ffffff', .03, .75); D.big(i + ' m', -w / 2 + (v ? .52 : .6), y + i * zz, v ? .42 : .46, 1, { w: 600, note: false }); });
          f(px, y, zz); D.ligne([[-w / 2 + (v ? 1.0 : 1.15), y + h0 * zz], [w / 2, y + h0 * zz]], '#b3261c', .05, 1, { tirets: 1 }); if (on) { const gauche = m0 + (-w / 2 + (v ? 1.05 : 1.2) - x) / zz, tm = m0 / E.F.vx; chemin(E.F, Math.max(0, gauche / E.F.vx), Math.min(kf, E.fin, (m0 + 4) / E.F.vx), px, py, '#3f4a63', .07); if (kf > tm && E.fin >= tm - 1e-6) { const hh = E.F.p(tm)[1]; PJballon([px(m0), py(hh)], zz, .55, 1, .11 * zz); } PJballon([px(p[0]), py(p[1])], zz, 1, kf * 6, .11 * zz); }
          Dc.lab(Dc.tr(...nom), w / 2 - (v ? 1.22 : 1.1), h / 2 - (v ? .38 : .42), 1, Dc.P.gris, v ? .42 : .48);
        }); };
        const V1 = v ? [-2.68, .13, 5.15, 3.5] : [-6.35, -2.7, 5.1, 4.7], V2 = v ? [2.68, .13, 5.15, 3.5] : [-1.0, -2.7, 5.1, 4.7]; gros(V1, PJmurX, PJtetes, ['au mur', 'at the wall'], (px, y, z) => PJmur(px(PJmurX + .1), y, z, 1, saut)); gros(V2, D_, PJbarre, ['au but', 'at the goal'], (px, y, z) => { PJbut(px(D_), y, z, 1, filet); PJgarde(px(D_ - .55), y, z); });
        /* time and velocities, then the last kicks */
        const u = E.F.u(Math.min(kf, E.fin)), T_ = [['Δt', Dc.q(Math.min(kf, E.fin), 2, 's')], ['v~x~', Dc.q(u[0], 1, 'm/s'), '#7fe0ea'], ['v~y~', Dc.q(u[1], 1, 'm/s'), '#c9b2ff']]; if (v) PJlcd(0, -2.95, 10.2, 2.2, T_, .54); else PJlcd(5.35, -1.55, 7.0, 2.3, T_, .56);
        const xs = v ? [-4.25, -2.3, -.1, 3.0] : [2.4, 3.95, 5.5, 7.6], yh = v ? -4.5 : -3.25, F = v ? .44 : .46, pas = v ? .56 : .52; [Dc.tr('angle', 'angle'), Dc.tr('vitesse', 'speed'), Dc.tr('but à', 'goal at'), Dc.tr('résultat', 'result')].forEach((n, i) => D.big(n, xs[i], yh, F, 1, { w: 700, note: false }));
        S.essais.forEach((e, j) => [e.a + '°', Dc.q(e.v, 0, 'm/s'), Dc.q(e.D, 0, 'm'), Dc.tr(...MOTS[e.r])].forEach((n, i) => D.big(n, xs[i], yh - (j + 1) * pas, F, 1, { w: i === 3 ? 750 : 550, c: i === 3 ? (e.r === 'but' ? PJvert : '#b3261c') : undefined, note: false })));
      }
    });
    const R = Dc.reponse(root, ['Hauteur du ballon au but :', 'Height of the ball at the goal:'], ['m', 'm'], () => { const E = regle(S_); return E.hb > 0 ? E.hb : NaN; }, r => Math.max(.06, r * .04), () => {
      const { F, hb, D: D_, v, a } = regle(S_), t = D_ / F.vx; if (hb <= 0) return ['Avec ces réglages, le ballon touche le sol avant le but. Change l’angle ou la vitesse.', 'With these settings, the ball lands before the goal. Change the angle or the speed.'];
      const w = e => { const n = (x, d) => PJn(x, e, d); return `v<sub>x</sub> = ${v} × cos ${a}° = ${n(F.vx, 1)} m/s ${e ? 'and' : 'et'} v<sub>iy</sub> = ${v} × sin ${a}° = ${n(F.vy, 1)} m/s. Δt = ${D_} ÷ ${n(F.vx, 1)} = ${n(t, 2)} s. Δd<sub>y</sub> = ${n(F.vy, 1)} × ${n(t, 2)} − 4${e ? '.' : ','}9 × ${n(t, 2)}² = ${n(hb, 2)} m.`; }; return [w(0), w(1)];
    }, ['Trouve d’abord v~x~ et v~iy~. Le temps pour atteindre le but vient de v~x~.'.replace(/~(\w+)~/g, '<sub>$1</sub>'), 'First find v~x~ and v~iy~. The time to reach the goal comes from v~x~.'.replace(/~(\w+)~/g, '<sub>$1</sub>')]);
  },

  /* always 20 m/s: the range for each angle, and the two angles that hit a target */
  cible(root) {
    const haut = air => air ? 43 : 45, SOL = 45; let Z = null;
    const tirage = (S, premier) => { let D_ = 31, n = 0; if (!premier) do { D_ = Math.round(PJvol((S.air ? 16 : 14) + Math.floor(Math.random() * (S.air ? 13 : 25)), S.air).R); } while (D_ === S.cible_ && n++ < 9); S.cible_ = D_; S.vu = {}; };
    const dire = S => {
      S.bouton_tire.disabled = S.marche; const D_ = S.cible_, n = PJn; if (S.marche) return S.dit('Le ballon est en vol.', 'The ball is in the air.'); if (!S.fini) return S.vu.b && S.vu.h ? S.dit('Les deux angles sont trouvés. Choisis une nouvelle cible.', 'Both angles are found. Choose a new target.') : S.dit(`La cible est à ${D_} m. Choisis un angle, puis tire.`, `The target is at ${D_} m. Choose an angle, then kick.`);
      const E = S.E, e = E.R - D_, m = haut(S.air), bas = E.a < m; if (Math.abs(e) <= 1) {
        if (S.vu.b && S.vu.h) { const s = S.vu.b + S.vu.h; return S.air ? S.dit(`Les deux angles : ${S.vu.b}° et ${S.vu.h}°. Avec l’air, leur somme n’est que de ${s}°.`, `The two angles: ${S.vu.b}° and ${S.vu.h}°. With the air, they add up to only ${s}°.`) : S.dit(`Les deux angles : ${S.vu.b}° et ${S.vu.h}°. Leur somme est ${s === 90 ? 'de' : 'près de'} 90°. Regarde la courbe : elle est la même de chaque côté de 45°.`, `The two angles: ${S.vu.b}° and ${S.vu.h}°. They add up to ${s === 90 ? '' : 'about '}90°. Look at the curve: it is the same on each side of 45°.`); }
        return S.dit(`Dans la cible à ${E.a}°! Un angle plus ${bas ? 'grand' : 'petit'} donne la même portée : trouve-le.`, `On target at ${E.a}°! A ${bas ? 'larger' : 'smaller'} angle gives the same range: find it.`); }
      S.dit(`Le ballon tombe à ${n(E.R, 0, 1)} m : c’est ${n(Math.abs(e), 0, 1)} m trop ${e < 0 ? 'court' : 'loin'}. ${e < 0 ? 'Rapproche' : 'Éloigne'} l’angle de ${m}°.`, `The ball lands at ${n(E.R, 1, 1)} m: this is ${n(Math.abs(e), 1, 1)} m too ${e < 0 ? 'short' : 'far'}. Move the angle ${e < 0 ? 'closer to' : 'away from'} ${m}°.`);
    };
    const S_ = Z = Dc.sim(root, {
      cadre: [18, 8.4], tel: [10.8, 13.4], nom: ['Des tirs à 20 m/s vers une cible au sol, et le graphique de la portée selon l’angle', 'Kicks at 20 m/s toward a target on the ground, and the graph of the range against the angle'],
      curseurs: { ang: { nom: ['Angle du tir', 'Angle of the kick'], min: 5, max: 85, pas: 1, val: 45, u: '°' } }, choix: { air: { nom: ['Air', 'Air'], options: [['Sans air', 'Without air'], ['Avec l’air', 'With the air']], val: 0 } },
      boutons: { tire: [['Tirer', 'Kick'], S => { S.E = PJvol(S.ang, S.air); S.k = 0; S.fini = 0; S.zero(true); dire(S); }], neuve: [['Nouvelle cible', 'New target'], S => { tirage(S); S.k = 0; S.fini = 0; S.zero(); dire(S); }] }, etat: { k: 0, fini: 0, E: null, cible_: 31, vu: {}, pts: [{}, {}], faits: [] },
      change: (S, n) => { if (n === 'air') { tirage(S); S.faits = []; } S.k = 0; S.fini = 0; S.zero(); R.vide(); dire(S); }, debut: S => { tirage(S, 1); dire(S); }, langue: S => dire(S),
      tic: (S, dt) => { S.k += dt; if (S.k < S.E.T) return; S.k = S.E.T; S.marche = false; S.fini = 1; const E = S.E; S.pts[S.air][E.a] = E.R; S.faits = [E, ...S.faits.filter(f => f.a !== E.a)].slice(0, 6); if (Math.abs(E.R - S.cible_) <= 1) S.vu = { ...S.vu, [E.a < haut(S.air) ? 'b' : 'h']: E.a }; dire(S); },
      dessin(d, S) {
        const v = d.v, C = Dc.C, on = S.marche || S.fini, k = on ? S.k : 0, D_ = S.cible_, tout = S.vu.b && S.vu.h;
        const W = v ? [0, 3.45, 10.6, 6.2] : [-3.5, 0, 10.8, 8.1]; Dc.vue(...W, 1, (w, h) => {
          const z = (w - .75) / 45.6, x0 = -w / 2 + .4, y0 = -h / 2 + 1.05, r = .19, X = m => x0 + m * z, Y = m => y0 + m * z + r; PJterrain(y0, z, 1, { h: 1.0, arbres: .5, nuages: 0 }); if (!v) [[-3.0, 3.1, 1.9], [2.6, 3.4, 1.6]].forEach(q => Dc.nuage(q[0], q[1], q[2], .8));
          Dc.regle([X(0), y0 - .10], [X(45), y0 - .10], { al: 1, de: 0, a: 45, pas: 10, sub: 5, h: .46, size: .4, unit: 'm', nombres: 0 }); for (let i = 0; i < 5; i++) D.big(PJn(i * 10, 0, 0) + (i === 4 ? ' m' : ''), X(i * 10) + (i ? 0 : .12), y0 - .43, .40, 1, { w: 650, note: false });
          const xc = X(D_); D.plaque(xc, y0 + .02, 2 * z + .08, .16, '#ffffff', 1, .08); D.plaque(xc, y0 + .02, 2 * z, .12, '#d92d3a', 1, .06); D.ligne([[xc, y0 + .05], [xc, y0 + 1.15]], '#5b6478', .06, 1); D.ligne([[xc, y0 + 1.15], [xc + .62, y0 + .95], [xc, y0 + .75]], '#b3261c', .03, 1, { ferme: 1, plein: '#d92d3a' }); Dc.mot(Dc.q(D_, 0, 'm'), xc, y0 + 1.5, .5, 1, { c: '#b3261c', w: 750 });
          const trace = (E, kk, c, w, a) => { const n = Math.min(E.P.length - 1, Math.floor(kk * 100)), Q = E.P.slice(0, kk >= E.T ? E.P.length : n + 1).map(p => [X(p[0]), Y(p[1])]); if (Q.length > 1) D.ligne(Q, c, w, a, { tirets: 1 }); return Q[Q.length - 1]; };
          S.faits.forEach(f => { if (!on || f !== S.E) trace(f, 9, '#7b859c', .05, .75); }); const p = on ? trace(S.E, k, '#ffffff', .08, 1) : [X(0), Y(0)], a = S.ang; if (!on) { Dc.vec(X(0), Y(0), 1.9 * PJco(a), 1.9 * PJsi(a), C.v, { w: .17 }); Dc.angle(X(0), Y(0), .85, 0, a, '', 1, { c: C.F, w: .07 }); Dc.mot(a + '°', X(0) + 2.4 * PJco(a) + .12, Y(0) + 2.4 * PJsi(a) + .1, .52, 1, { c: '#b3261c', w: 750 }); }
          PJballon(p, z, 1, k * 6, r); if (S.fini) Dc.choc(p[0], y0 + .06, .4, .4);
        });
        const B_ = v ? [0, -2.18, 10.6, 4.75] : [5.45, 1.15, 6.8, 5.8]; D.plaque(...B_, '#ffffff', 1, .2); const G = Dc.graphe({ x: v ? .45 : 5.8, y: v ? -2.0 : 1.25, w: v ? 8.2 : 5.1, h: v ? 2.8 : 3.8, xmin: 0, xmax: 90, ymin: 0, ymax: SOL, xs: v ? [0, 15, 30, 45, 60, 75, 90] : [0, 30, 60, 90], ys: [0, 10, 20, 30, 40], xt: Dc.tr('angle (°)', 'angle (°)'), yt: Dc.tr('portée (m)', 'range (m)'), size: .42, xtx: .5, xty: -.92 });
        D.plaque((G.X(0) + G.X(90)) / 2, G.Y(D_), G.X(90) - G.X(0), G.Y(1) - G.Y(-1), '#ffb9b1', 1, .02); G.axes(1); const courbe = (air, c, a) => G.trace(Array.from({ length: 43 }, (_, i) => { const q = 2 + i * 2.05; return [q, PJvol(Math.round(q), air).R]; }), c, 90, a, { w: .06, tirets: 1 }); if (tout) { if (S.air) courbe(0, '#b4bccb', 1); courbe(S.air, PJbleu, 1); }
        [1 - S.air, S.air].forEach((m, i) => Object.entries(S.pts[m]).forEach(([a, q]) => G.point(+a, q, i ? (Math.abs(q - D_) <= 1 ? '#0f7a45' : '#1f55e0') : '#b4bccb', 1, i ? .16 : .12)));
        const T_ = [[Dc.tr('temps de vol', 'time of flight'), Dc.q(k, 2, 's')], [Dc.tr('distance', 'distance'), Dc.q(on ? (S.fini ? S.E.R : S.E.P[Math.min(S.E.P.length - 1, Math.floor(k * 100))][0]) : 0, 1, 'm'), '#7fe0ea']]; if (v) PJlcd(0, -5.58, 10.2, 1.75, T_, .56); else PJlcd(5.45, -2.95, 6.8, 2.0, T_, .56);
      }
    });
    const R = Dc.reponse(root, ['Hauteur au sommet, sans air :', 'Height at the top, without air:'], ['m', 'm'], () => PJtir(20, S_.ang).H, r => Math.max(.06, r * .03), () => {
      const a = S_.ang, F = PJtir(20, a), w = e => { const n = (x, d) => PJn(x, e, d); return `v<sub>iy</sub> = 20 × sin ${a}° = ${n(F.vy, 1)} m/s. ${e ? 'At the top' : 'Au sommet'}, v<sub>y</sub> = 0${e ? ':' : ' :'} Δd<sub>y</sub> = ${n(F.vy, 1)}² ÷ (2 × ${n(9.8, 1)}) = ${n(F.H, 1)} m.`; }; return [w(0), w(1)];
    }, ['Seule la composante verticale compte : 20 fois le sinus de l’angle. Au sommet, elle est nulle.', 'Only the vertical component matters: 20 times the sine of the angle. At the top, it is zero.']);
  }
};
