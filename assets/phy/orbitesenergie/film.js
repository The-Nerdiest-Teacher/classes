Ph.astres('terre');

/* the drawings that only this lesson needs. Distances are in radii of the Earth, energies in parts: one part = GMm/2r on the low orbit */
const OE = {
  F: '#7a4fd6', G: '#12884f', C: '#1f55e0', M: '#b07a00', P: '#c9187a',
  /* the angle (radians) reached on an ellipse of eccentricity e when the time is M (a turn = 2 pi), counted from the lowest point */
  vraie(M, e) { const n = Math.round(M / (2 * Math.PI)), m = M - n * 2 * Math.PI; let E = m; for (let i = 0; i < 9; i++) E -= (E - e * Math.sin(E) - m) / (1 - e * Math.cos(E)); return 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2)) + n * 2 * Math.PI; },
  /* what the crew of one capsule sees of another after a push, s = angle travelled since then (radians), k = strength (positive: forward). Gives [ahead, above] */
  relatif(s, k) { return [k * (4 * Math.sin(s) - 3 * s), 2 * k * (1 - Math.cos(s))]; },

  /* the Gemini capsule, its nose to the right, z = its length. o.feu = 0 to 1: the two jets at its back */
  gemini(x, y, z, o = {}) { const f = o.feu || 0; Dc.plume(x, y, z, o, (g, p) => {
    if (f > .01) for (const s of [-1, 1]) { const l = .16 + .52 * f, q = g.createLinearGradient(-.5, 0, -.5 - l, 0); q.addColorStop(0, 'rgba(255,250,225,1)'); q.addColorStop(1, 'rgba(255,200,90,.0)'); g.fillStyle = q; g.beginPath(); g.moveTo(-.5, s * .15); g.lineTo(-.5 - l, s * (.17 + .11 * f)); g.lineTo(-.5 - l, s * (.17 - .07 * f)); g.closePath(); g.fill(); }
    p('M-.50 -.27 L-.12 -.205 V.205 L-.50 .27 Z', ['#ffffff', '#aeb7c8', .27, -.27], '#6b7690', .010); p('M-.50 -.27 H-.465 V.27 H-.50 Z', '#e2b755'); p('M-.35 -.243 V.243 M-.23 -.223 V.223', null, '#8a93a8', .010);
    p('M-.12 -.205 L.26 -.098 V.098 L-.12 .205 Z', ['#59617a', '#191e2f', .2, -.2], '#0d101c', .010); p('M.26 -.082 H.46 C.49 -.082 .5 -.05 .5 0 C.5 .05 .49 .082 .46 .082 H.26 Z', ['#6d7690', '#262c3f', .08, -.08], '#0d101c', .010); p('M-.08 -.10 L.24 -.03 M-.10 0 L.25 0', null, '#7a839b', .007);
    p('M.02 .035 L.14 .028 L.13 .098 L.03 .128 Z', '#ffe08a', '#0d101c', .012); p('M.33 -.082 V.082 M.41 -.082 V.082', null, '#0d101c', .008);
  }); },
  /* the empty stage of its rocket, engine to the left, with its two lamps. o.t = time: they blink */
  etage(x, y, z, o = {}) { const b = mod((o.t || 0) * .9, 1) < .5; Dc.plume(x, y, z, o, (g, p) => {
    p('M-.34 -.07 L-.50 -.16 V.16 L-.34 .07 Z', ['#8a93a8', '#3a4056', .15, -.15], '#2b3044', .010); p('M-.34 -.24 H.42 V.24 H-.34 Z', ['#ffffff', '#a2abbe', .24, -.24], '#6b7690', .010); p('M.42 -.24 H.475 V.24 H.42 Z', ['#59617a', '#2b3044', .24, -.24]); p('M-.20 -.24 V.24 M.24 -.24 V.24', null, '#8a93a8', .012); p('M-.10 -.24 H.10 V-.02 H-.10 Z', '#2f3a55'); p('M-.10 .06 H.10 V.13 H-.10 Z', '#c23a2f');
    for (const q of [-.27, .33]) { g.fillStyle = b ? 'rgba(255,214,90,.45)' : 'rgba(255,214,90,0)'; g.beginPath(); g.arc(q, .26, .10, 0, 7); g.fill(); g.fillStyle = b ? '#ffe9a0' : '#7a6a3a'; g.beginPath(); g.arc(q, .26, .034, 0, 7); g.fill(); }
  }); },
  /* a satellite of the RADARSAT Constellation: its long antenna looks down to the Earth, z = its length */
  radar(x, y, z, o = {}) { Dc.plume(x, y, z, o, (g, p) => {
    p('M-.28 .16 H.28 V.36 H-.28 Z', ['#4a70d6', '#1f3686', .36, .16], '#d5def2', .012); for (let i = 1; i < 6; i++) p(`M${-.28 + i * .0933} .16 V.36`, null, '#8ba3e2', .007); p('M-.28 .26 H.28', null, '#8ba3e2', .007); p('M-.03 .10 H.03 V.17 H-.03 Z', '#8a93a8');
    p('M-.12 -.08 H.12 V.11 H-.12 Z', ['#f7da86', '#b98a2c', .11, -.08], '#7d5f17', .010); p('M-.04 -.08 V.11 M.05 -.08 V.11', null, '#a87d22', .007);
    p('M-.50 -.19 H.44 L.50 -.08 H-.44 Z', ['#ffffff', '#aeb7c8', -.08, -.19], '#6b7690', .010); for (let i = 1; i < 6; i++) p(`M${-.5 + i * .157} -.19 L${-.44 + i * .157} -.08`, null, '#8a93a8', .008);
  }); },
  /* the satellite on its circle of radius r around (x, y): a = angle in degrees, its antenna towards the Earth */
  surOrbite(x, y, r, a, z, o = {}) { const q = Ph.tour(x, y, r, a); this.radar(q.x, q.y, z, { rot: Ph.rad(a - 90), ...o }); return q; },
  /* energies hung on the line of zero. (x, y0) = the middle of that line, w = its width, p = units for one part, E = [[parts, colour, name, opacity, words at its end], ...] */
  barres(x, y0, w, p, E, al = 1, o = {}) { if (al < .01) return; const pas = w / E.length, l = o.l || Math.min(1.7, pas * .56), z = o.size || .62;
    E.forEach(([n, c, nom, a = 1, bout], i) => { const X = x - w / 2 + pas * (i + .5), H = n * p, s = n < 0 ? -1 : 1; if (Math.abs(H) > .02 && a > .01) { D.plaque(X, y0 + H / 2, l, Math.abs(H), c, al * a, .05); for (let k = 1; k < Math.abs(n) - .04; k++) D.ligne([[X - l / 2 + .06, y0 + s * k * p], [X + l / 2 - .06, y0 + s * k * p]], '#ffffff', .05, al * a * .95); }
      if (nom) D.big(nom, X, y0 - s * (o.dn || .46), z, al * (o.noms ?? 1), { c: sombre(c, .08), w: 760, note: false }); if (bout) D.big(bout, X, y0 + H + s * (o.db || .42), o.sb || .46, al * a, { c: sombre(c, .12), w: 700, note: false }); });
    D.ligne([[x - w / 2, y0], [x + w / 2, y0]], INK, .075, al); D.big('0', x - w / 2 - .32, y0, z * .82, al, { w: 700, note: false }); },
  colX: (x, w, n, i) => x - w / 2 + w / n * (i + .5),
  /* the graph of scenes 1 and 2: the Earth on the left, distances from its centre. Places for the computer and for the phone */
  axe: v => v ? { X: -5.05, Y: -4.35, k: 1.70, fin: 6.15 } : { X: -10.15, Y: -3.05, k: 2.52, fin: 8.35 },
  distances(A, al, o = {}) { const { X, Y, k, fin } = A; Ph.astre('terre', X, Y, k, { rot: 1.35, jour: 60, al }); D.ligne([[X + k, Y], [X + k * fin, Y]], '#8a93a8', .05, al, { tirets: 1 }); for (const n of [1, 2, 4, 8]) if (n < fin) { D.ligne([[X + k * n, Y - .13], [X + k * n, Y + .13]], INK, .05, al * (o.nums ?? 1)); if (n > 1 || !o.sansR) D.big(n > 1 ? n + ' R' : 'R', X + k * n + (n < 2 ? .28 : 0), Y - .48, .46, al * (o.nums ?? 1), { w: 650, note: false }); } }
};

function creerFilm({ at, SC, _, LG }) {
  const T = {
    etage: at(0, 0, 'etage'), pousse: at(0, 1, 'pousse'), descend: at(0, 1, 'descend'), freiner: at(0, 2, 'freiner'),
    force: at(1, 0, 'force'), mgh: at(1, 0, 'mgh'), centre: at(1, 1, 'centre'), quatre: at(1, 1, 'quatre'), aire: at(1, 2, 'aire'), rect: at(1, 3, 'rect'),
    zero: at(2, 0, 'zero'), inf: at(2, 0, 'inf'), approche: at(2, 1, 'approche'), sous: at(2, 1, 'sous'), formule: at(2, 2, 'formule'), centre2: at(2, 2, 'centre'), remonter: at(2, 3, 'remonter'),
    grav: at(3, 0, 'grav'), centri: at(3, 0, 'centri'), egal: at(3, 1, 'egal'), rsur: at(3, 1, 'rsur'), demi: at(3, 2, 'demi'), moitie: at(3, 3, 'moitie'),
    additionne: at(4, 0, 'additionne'), reste: at(4, 0, 'reste'), neg: at(4, 1, 'neg'), lie: at(4, 1, 'lie'), manque: at(4, 2, 'manque'), basse: at(4, 3, 'basse'),
    moteur: at(5, 0, 'moteur'), large: at(5, 0, 'large'), deux: at(5, 1, 'deux'), une: at(5, 2, 'une'), lent5: at(5, 2, 'lent'), fournie: at(5, 3, 'fournie'),
    avant: at(6, 0, 'avant'), etire: at(6, 1, 'etire'), ralentit: at(6, 1, 'ralentit'), sommet: at(6, 2, 'sommet'), ronde: at(6, 2, 'ronde'), deuxfois: at(6, 3, 'deuxfois'), lent6: at(6, 3, 'lent'),
    arriere: at(7, 0, 'arriere'), descend7: at(7, 1, 'descend'), vitesse7: at(7, 1, 'vitesse'), devant: at(7, 2, 'devant'), mince: at(7, 3, 'mince'), vite: at(7, 3, 'vite'),
    sol: at(8, 0, 'sol'), monter: at(8, 1, 'monter'), restent: at(8, 2, 'restent'), vitesse8: at(8, 2, 'vitesse'), couche: at(8, 3, 'couche'),
    negB: at('bilan', 0, 'neg'), moitieB: at('bilan', 0, 'moitie'), haut: at('bilan', 1, 'haut'), vitesseB: at('bilan', 1, 'vitesse')
  };
  const C = Dc.C, P = Dc.P, lab = Dc.lab, scene = Dc.scn, dbt = (n, i = 0) => SC[n].beats[i].t0, un = (t, a, d = .4) => seg(t, a - d / 2, a + d / 2), nb = (...a) => Dc.nb(...a), q_ = (...a) => Dc.q(...a), rad = Ph.rad, pc = n => nb(n, 0) + _('\u00a0%', '%');
  const vec = (x, y, dx, dy, c, al, w = .2) => { if (al > .01 && Math.hypot(dx, dy) > .02) Dc.vec(x, y, dx, dy, c, { nom: '', al, k: al, w: w * cl(Math.hypot(dx, dy) / .95, .3, 1) }); };
  const Eg = 'E~g~', Ec = _('E~c~', 'E~k~'), Em = 'E~m~', g_ = s => ({ t: s, c: OE.G, w: 780 }), c_ = s => ({ t: s, c: OE.C, w: 780 }), m_ = s => ({ t: s, c: OE.M, w: 780 }), f_ = s => ({ t: s, c: OE.F, w: 780 });
  const E10 = (n, d = 2) => nb(n, d) + ' × 10¹⁰ J';
  /* a length measured on a drawing that is dark in places */
  const mesure = (x0, x1, y, al) => { if (al < .01) return; for (const [c, w] of [['#ffffff', .2], [INK, .07]]) D.ligne([[x0, y], [x1, y]], c, w, al); for (const q of [x0, x1]) for (const [c, w] of [['#ffffff', .2], [INK, .07]]) D.ligne([[q, y - .22], [q, y + .22]], c, w, al); };
  /* a dark window on space, and a white sheet */
  const ciel = (x, y, w, h, al, f) => Dc.vue(x, y, w, h, al, () => { Dc.ciel('espace'); f(); }, { fond: '#0b1030', r: .35 });

  return {
    0(t) {
      const v = D.v, al = scene(t, SC[0].t0 - 1); D.groupe(al, () => {
        const R = v ? 13 : 17, Yc = v ? -17.4 : -19.9, ro = R + (v ? 4.7 : 3.5), z = v ? 2.5 : 3.0, s0 = SC[0].t0, u = t - s0, tp = T.pousse, w = cl((t - tp) / (v ? 5.2 : 5.0), 0, 2.55) * .92, k = v ? -.92 : -1.12, [dx, dz] = OE.relatif(w, k), haut = x => Math.sqrt(ro * ro - x * x) + Yc;
        Dc.ciel('espace'); Ph.astre('terre', 0, Yc, R, { rot: 1.2, lum: 0, incline: -.55 - .010 * u });
        const a0 = Ph.rad(66), a1 = Ph.rad(114); Ph.chemin(0, Yc, ro, .8, { c: '#eaf0ff', de: 66, a: 114 });
        const xe = v ? -3.35 : -5.2, xg = (v ? 2.0 : 2.6) + dx, yg = haut(v ? 2.0 : 2.6) + dz, ye = haut(xe);
        /* the path of the capsule since the push */
        if (w > .02) { const Q = []; for (let i = 0; i <= 50; i++) { const [a, b] = OE.relatif(w * i / 50, k); Q.push([(v ? 2.0 : 2.6) + a, haut(v ? 2.0 : 2.6) + b]); } D.ligne(Q, '#ffd35c', .07, 1, { tirets: 1 }); }
        OE.etage(xe, ye, z, { rot: -xe / ro, t: u }); OE.gemini(xg, yg, z, { rot: Math.PI + (w > 0 ? -.10 * w : 0) - xg / ro * .6, feu: bump(t, tp - .15, tp + 1.5) * (.8 + .2 * Math.sin(t * 23)) });
        lab('Gemini 4', cl(xg, v ? -4.2 : -9.6, v ? 4.2 : 9.6), yg + (v ? 1.35 : 1.45), 1, '#ffffff', v ? .56 : .6); const e = un(t, T.etage); lab(_('étage de la fusée', 'rocket stage'), xe, ye + (v ? 1.55 : 1.55), e, P.or, v ? .54 : .6);
        const f = un(t, T.freiner); if (f > .01) { const lv = v ? 2.0 : 2.6; vec(xe + z * .56, ye, lv * .62, 0, '#5b8cff', f, .2); vec(xg + z * .58, yg, lv * (v ? .8 : 1.1), 0, '#5b8cff', f, .2); lab(_('plus vite!', 'faster!'), v ? 1.4 : xg - 3.3, v ? yg - 1.15 : yg - .1, f, P.bleu, v ? .6 : .66); }
        /* the way they all go */
        const o = 1 - un(t, T.freiner - .5); lab(_('sens du mouvement', 'direction of motion'), v ? -1.2 : 6.9, v ? 5.1 : 3.4, o, '#ffffff', .5); vec(v ? 2.1 : 9.85, v ? 5.1 : 3.4, v ? 1.4 : 1.3, 0, '#5b8cff', o, .17);
      });
    },

    1(t) {
      const v = D.v, al = scene(t, SC[1].t0), g = ez(seg(t, dbt(1, 1) + .1, dbt(1, 1) + .9)); D.groupe(al, () => {
        /* near the ground: someone lifts 1 kg, the force stays the same */
        if (g < .99) D.groupe(1 - g, () => {
          const so = v ? .75 : -2.55, z = v ? 2.05 : 2.6, X = v ? -2.9 : -7.4, u = ez(seg(t, T.force - 1.0, T.mgh - .7)), h = 2 * u, xb = X + .46 * z, y0 = so + .16 * z, yb = y0 + h * z * .93; Dc.ciel('jour', 1, { y: so }); Dc.collines(so, v ? .9 : 1.5); Dc.sol(so, 'herbe'); if (!v) D.plaque(0, -4.6, 26, .9, '#7fbf6b', 0, 0); Dc.ombre(X, so, 1.8, 1);
          for (const [i, q] of [0, 1, 2].entries()) { const yy = y0 + q * z * .93, a = un(t, T.force + i * .25) * (h > q - .06 ? 1 : 0); if (Math.abs(q - h) > .1) D.ring(xb, yy, .2 * z * .62, a * .7, '#59607a', .05); vec(xb + .28 * z, yy + .10, 0, -(v ? .95 : 1.25), OE.F, a, .17); if (a > .02) D.big(q_(9.8, 1, 'N'), xb + .28 * z + .22, yy - (v ? .35 : .5), v ? .50 : .56, a, { al: 'left', c: OE.F, w: 720 }); }
          Dc.perso(X, so, z, { qui: 1, pose: { t: L(38, 0, cl(u * 2.2)), te: L(-14, 6, u), j1: [L(38, 3, cl(u * 2.2)), L(-46, 0, cl(u * 2.2))], j2: [L(30, -5, cl(u * 2.2)), L(-52, -5, cl(u * 2.2))] }, mains: [[.44, (yb - so) / z - .02], [.46, (yb - so) / z - .02]] }); D.ball('#6b7690', xb, yb, .17 * z); D.big('1 kg', xb, yb, v ? .31 : .37, 1, { c: '#fff', w: 800, note: false, min: 0 });
          const x1 = v ? .15 : 5.0, y1 = v ? -2.75 : .15, w1 = v ? 11.2 : 11.6, h1 = v ? 5.5 : 7.4; D.carte(x1, y1, w1, h1, 1); const G = Dc.graphe({ x: x1 + .45, y: y1 - .1, w: w1 - 2.9, h: h1 - 2.5, xmin: 0, xmax: 2.5, ymin: 0, ymax: 14, xs: [0, 1, 2], ys: [0, 9.8], fy: q => nb(q, q ? 1 : 0), xt: _('hauteur (m)', 'height (m)'), yt: _('force (N)', 'force (N)'), size: .48 }); G.axes(1);
          G.aire(() => 9.8, 0, h, OE.G, 1); G.trace(() => 9.8, OE.F, Math.max(h, .02), 1, { bout: 1 }); D.big('mgh', ...G.P(1, 4.9), v ? 1.05 : 1.35, un(t, T.mgh - .4), { c: sombre(OE.G, .15), w: 800 });
        });
        /* far away: the force fades, the area stays under the size of a rectangle */
        if (g > .01) D.groupe(g, () => {
          const A = OE.axe(v), yb = v ? -2.2 : -.35, H = v ? 5.4 : 3.75, x = r => A.X + A.k * r, y = r => yb + H / (r * r), fin = A.fin - .35, ra = L(1, 2, ez(seg(t, dbt(1, 1) + .8, T.centre + .5))), r = L(ra, fin, seg(t, dbt(1, 3) + .2, T.rect + 2.2) ** 1.5), rs = t < dbt(1, 3) + .2 ? L(1, 2, ez(seg(t, T.aire - .7, T.aire + .9))) : r, W = 1 - 1 / rs, ar = un(t, T.aire - .5), re = un(t, dbt(1, 3) + .1), li = un(t, dbt(1, 1) + .5);
          D.carte(0, 0, v ? 11.55 : 23.3, v ? 11.5 : 8.35, 1, '#f7f9fd'); D.coupe(() => D.rr(D.X(v ? -5.7 : -11.6), D.Y(v ? 5.7 : 4.13), (v ? 11.4 : 23.2) * D.u, (v ? 11.4 : 8.26) * D.u, .3 * D.u), () => OE.distances(A, 1));
          /* the rectangle on the left, filled by the area */
          D.plaque(x(.5), yb + H / 2, A.k, H, '#e7f5ec', re, 0); D.plaque(x(.5), yb + H * W / 2, A.k, Math.max(.01, H * W), '#5cc48f', re, 0); D.ligne([[x(0), yb], [x(0), yb + H], [x(1), yb + H], [x(1), yb]], OE.G, .06, re, { tirets: 1 }); D.big('mg × R', x(.5), yb + H - (v ? .45 : .42), v ? .46 : .56, re, { c: sombre(OE.G, .2), w: 760 }); D.big(pc(100 * W), x(.5), yb + Math.max(.4, H * W / 2), v ? .62 : .72, re, { c: '#0c5c35', w: 800 });
          /* the area under the curve */
          if (ar > .01 && rs > 1.01) { const Q = [[x(1), yb]]; for (let i = 0; i <= 80; i++) { const q = L(1, rs, i / 80); Q.push([x(q), y(q)]); } Q.push([x(rs), yb]); D.ligne(Q, '#5cc48f', 0, ar * .95, { ferme: 1, plein: '#5cc48f' }); }
          D.ligne([[x(1), yb + H + .25], [x(1), yb], [x(A.fin) - .2, yb]], INK, .065, 1); const Q = []; for (let i = 0; i <= 120; i++) { const q = L(1, A.fin - .1, i / 120); Q.push([x(q), y(q)]); } D.ligne(Q, OE.F, .11, 1);
          D.big(_('force sur 1 kg', 'force on 1 kg'), v ? x(1) + .35 : x(1) + 2.25, yb + H + (v ? .45 : -.05), v ? .50 : .58, 1, { al: 'left', c: OE.F, w: 720 }); D.big(q_(9.8, 1, 'N'), x(1) + .34, yb + H - (v ? .28 : .05), v ? .52 : .6, 1, { al: 'left', c: OE.F, w: 740 });
          /* twice as far, four times weaker */
          const q4 = un(t, T.quatre) * (1 - un(t, dbt(1, 3) + .1)); D.ligne([[x(2), yb], [x(2), y(2)]], OE.F, .07, un(t, T.centre + .4) * (1 - un(t, dbt(1, 3) + .1))); D.big(q_(2.45, 2, 'N'), x(2) + .22, y(2) + .38, v ? .52 : .6, q4, { al: 'left', c: OE.F, w: 740 }); lab('÷ 4', x(2) + (v ? .55 : .75), y(2) + (v ? 1.25 : 1.35), q4, P.violet, v ? .62 : .7);
          const a2 = un(t, T.centre) * (1 - un(t, T.aire - .4)); mesure(A.X, x(ra) + .1, A.Y + (v ? 1.05 : 1.2), a2); D.big('2R', (x(1) + x(2)) / 2 + (v ? .1 : .2), A.Y + (v ? 1.5 : 1.7), v ? .52 : .6, a2 * un(t, T.centre + .5), { w: 760 });
          /* the ball and the pull of the Earth, drawn on its line */
          const F = 1 / (r * r), xb = x(r) + .22; if (F > .03) vec(xb - .3, A.Y, -(v ? 1.5 : 2.1) * F, 0, OE.F, 1, .2); D.ball('#6b7690', xb, A.Y, v ? .25 : .30); Dc.mot('1 kg', xb + (v ? .1 : .15), A.Y + (v ? .55 : .62), v ? .42 : .48, li, { w: 700, bord: '#f7f9fd' });
          /* the work, as a number */
          const yw = v ? 1.4 : 2.05, xw = v ? 2.6 : 5.2; D.big(_('travail pour 1 kg', 'work for 1 kg'), xw, yw + (v ? .78 : .9), v ? .5 : .58, ar, { c: GREY, w: 650 }); D.big(nb(6.24 * W, 2) + ' × 10⁷ J', xw, yw - .12, v ? .78 : .95, ar, { c: sombre(OE.G, .12), w: 800 });
          D.big(_('jamais plus que le rectangle', 'never more than the rectangle'), xw, yw - (v ? 1.0 : 1.15), v ? _(.46, .41) : .54, un(t, T.rect + .8), { w: 650 });
        });
      });
    },

    2(t) {
      const v = D.v, al = scene(t, SC[2].t0); D.groupe(al, () => {
        const A = OE.axe(v), zl = v ? 4.0 : 3.0, H = v ? 6.0 : 4.6, x = r => A.X + A.k * r, y = r => zl - H / r, loin = A.fin - .45, r1 = 1.094, bas = ez(seg(t, T.approche - .8, T.sous + 1.0)), re = seg(t, T.remonter - .7, T.remonter + 3.2), r = t < T.remonter - .7 ? 1 / L(1 / loin, 1 / r1, bas) : 1 / L(1 / r1, 1 / loin, ez(re)), X = x(r), Eg_ = 8.158 * r1 / r;
        D.carte(0, 0, v ? 11.55 : 23.3, v ? 11.5 : 8.35, 1, '#f7f9fd'); D.coupe(() => D.rr(D.X(v ? -5.7 : -11.6), D.Y(v ? 5.7 : 4.13), (v ? 11.4 : 23.2) * D.u, (v ? 11.4 : 8.26) * D.u, .3 * D.u), () => OE.distances(A, 1));
        /* the line of zero */
        const z0 = un(t, T.zero); D.ligne([[x(0), zl], [x(A.fin), zl]], INK, .08, z0); D.big('0', x(0) - (v ? .28 : .4), zl, v ? .7 : .8, z0, { w: 800 }); const inf = un(t, T.inf); lab(_('infini', 'infinity'), v ? _(3.75, 3.45) : _(8.6, 8.35), zl + (v ? .72 : .68), inf, P.vert, v ? .58 : .64); vec(v ? 4.75 : 9.85, zl + (v ? .72 : .68), v ? .8 : 1.2, 0, OE.G, inf, .17);
        const ou = un(t, SC[2].t0 + .9) * (1 - un(t, T.inf + .1)); lab(_('zéro ici?', 'zero here?'), v ? -1.35 : -5.2, A.Y + (v ? 1.35 : 1.5), ou, '#ffffff', v ? .58 : .64); if (ou > .01) D.arrow(v ? -2.1 : -6.2, A.Y + (v ? .95 : 1.05), v ? -3.1 : -7.4, A.Y + .25, ou, INK, .08); lab(_('ou très loin?', 'or very far?'), v ? 3.3 : 7.6, v ? 1.3 : .6, ou, '#ffffff', v ? .58 : .64); if (ou > .01) D.arrow(v ? 4.3 : 9.0, v ? .75 : .15, v ? 5.0 : 10.2, v ? .0 : -.6, ou, INK, .08);
        /* the curve, drawn where the satellite has been */
        const vuR = t < T.remonter - .7 ? r : r1, Q = []; for (let i = 0; i <= 120; i++) { const q = 1 / L(1 / vuR, 1 / (A.fin - .1), i / 120); Q.push([x(q), y(q)]); } D.ligne(Q, OE.G, .11, un(t, T.inf + .2));
        /* the energy: a bar that hangs from zero */
        const b = un(t, T.approche - .5), lb = v ? .42 : .5; D.plaque(X, (zl + y(r)) / 2, lb, Math.max(.02, zl - y(r)), '#5cc48f', b, .04); D.ligne([[X, y(r) - .1], [X, A.Y + (v ? .45 : .55)]], '#8a93a8', .045, b, { tirets: 1 });
        const gauche = X > (v ? 2 : 6); lab('−' + E10(Eg_).trim(), gauche ? X - (v ? 2.15 : 2.7) : X + (v ? 2.45 : 2.7), y(r) - (gauche ? v ? .85 : .15 : v ? .42 : -.05), b, P.vert, v ? .54 : .62);
        OE.radar(X, A.Y, v ? 1.35 : 1.6, { rot: 0 }); Dc.mot(q_(1430, 0, 'kg'), X - (gauche ? .1 : 0), A.Y + (v ? .85 : 1.0), v ? .46 : .54, un(t, SC[2].t0 + .6) * cl((r - 1.7) / .3), { w: 700, bord: '#f7f9fd' });
        /* the formula, and r from the centre */
        const f = un(t, T.formule) * (v && t > T.remonter - 1.1 ? Math.max(1 - un(t, T.remonter - .9, .3), cl((y(r) - 1.65) / .35)) : 1); if (f > .01) { const xf = v ? 2.0 : 4.3, yf = v ? -.15 : -.55; D.carte(xf, yf, v ? 6.3 : 7.6, v ? 2.1 : 2.5, f); Dc.eq([g_(Eg), ' = −', { f: ['GMm', 'r'] }], xf, yf, v ? .92 : 1.1, f); }
        const d = un(t, T.centre2) * (1 - un(t, T.remonter - .6)); if (d > .01) { const yd = A.Y + (v ? 1.0 : 1.35); D.ball_([A.X, A.Y], .13, '#ffffff', d); mesure(A.X, X, yd, d); D.big('r', A.X + (v ? .62 : .85), yd + (v ? .42 : .5), v ? .72 : .9, d, { w: 800, c: '#fff' }); }
        const j = un(t, T.remonter + 2.2); lab(_('toujours sous zéro', 'always below zero'), v ? -1.0 : -3.6, zl - (v ? .85 : .75), j, '#ffffff', v ? .54 : .6);
      });
    },

    3(t) {
      const v = D.v, al = scene(t, SC[3].t0), s0 = SC[3].t0; D.groupe(al, () => {
        const X = v ? 0 : -7.15, Y = v ? 3.35 : 0, W = v ? 11.3 : 8.7, H = v ? 4.5 : 8.0, R = v ? 1.02 : 1.72, ro = v ? 1.68 : 3.0, a = (v ? 150 : 128) - 24 * (t - s0), q = Ph.tour(X, Y, ro, a, -1), g = un(t, T.grav), z = v ? 1.05 : 1.4;
        ciel(X, Y, W, H, 1, () => { Ph.astre('terre', 0, 0, R, { rot: 1.2 + .03 * (t - s0), jour: 60 }); Ph.chemin(0, 0, ro, .8, { c: '#eaf0ff' }); });
        vec(q.x + q.n[0] * .2, q.y + q.n[1] * .2, q.n[0] * (v ? .95 : 1.55), q.n[1] * (v ? .95 : 1.55), '#a98bff', g, .19); vec(q.x, q.y, q.t[0] * (v ? 1.25 : 1.75), q.t[1] * (v ? 1.25 : 1.75), '#5b8cff', un(t, s0 + .6), .17); OE.surOrbite(X, Y, ro, a, z);
        if (v) { lab(_('gravité', 'gravity'), -4.1, 5.05, g, P.violet, .5); lab(_('vitesse', 'speed'), 4.3, 5.05, un(t, s0 + .6), P.bleu, .5); } else { lab(_('gravité', 'gravity'), -9.9, 3.45, g, P.violet, .54); lab(_('vitesse', 'speed'), -4.6, 3.45, un(t, s0 + .6), P.bleu, .54); }
        /* the calculation: the two sides are multiplied by r/2 */
        const k = ez(seg(t, T.moitie - 1.1, T.moitie - .4)), x = v ? 0 : 4.35, y0 = v ? -2.55 : 0, w = v ? 11.3 : 13.4, h = v ? 6.4 : 8.0; D.carte(x, y0, w, h, 1);
        const xg = v ? -2.45 : 1.5, xd = v ? 2.55 : 7.25, mots = 1 - k, e1 = un(t, T.egal), e2 = un(t, T.rsur), e3 = un(t, T.demi), z1 = v ? .60 : .78, k0 = ez(seg(t, T.egal - .7, T.egal - .1)), y1 = L(v ? -2.4 : .1, v ? .02 : 3.15, k0), y2 = v ? -1.42 : 1.5, y3 = v ? -3.12 : -.5, y4 = v ? -4.88 : -2.75, zm = L(v ? .60 : _(.76, .68), v ? .50 : .64, k0), rr = seg(t, T.rsur + .7, T.rsur + 1.3);
        if (mots > .01) D.groupe(mots, () => {
          lab(_('force centripète', 'centripetal force'), v ? -2.85 : L(_(.75, .92), .95, k0), y1, un(t, T.centri), P.rouge, zm); D.big('=', x + (v ? .25 : .1), y1, .8, 1, { w: 750 }); D.big('?', v ? -2.85 : .55, y1, v ? 1.1 : 1.4, 1 - un(t, T.centri - .2), { w: 800, c: GREY }); lab(_('gravité', 'gravity'), v ? 2.75 : L(7.5, 7.25, k0), y1, 1, P.violet, zm);
          Dc.eq([{ f: ['mv²', 'r'] }], xg, y2, z1, e1); D.big('=', x, y2, z1, e1, { w: 700 }); Dc.eq([{ f: ['GMm', 'r²'] }], xd, y2, z1, e1);
          const r2 = { f: ['r', '2'] }; Dc.eq([{ f: [{ x: 'r', k: rr, c: '#d8322a' }, '2'] }, ' · ', { f: ['mv²', { x: 'r', k: rr, c: '#d8322a' }] }], xg, y3, z1, e2); D.big('=', x, y3, z1, e2, { w: 700 }); Dc.eq([{ f: [{ x: 'r', k: rr, c: '#d8322a' }, '2'] }, ' · ', { f: ['GMm', [{ x: 'r', k: rr, c: '#d8322a' }, '·r']] }], xd, y3, z1, e2);
        });
        /* what is left goes to the top of the sheet, then the bars come */
        const ty = L(y4, v ? -.2 : 2.95, k); D.plaque(x, ty, v ? 8.6 : 9.6, v ? 1.62 : 2.02, '#eaf0ff', e3, .2); Dc.eq([c_(Ec), ' = ', c_('½mv²'), ' = ', { f: ['GMm', '2r'] }], x, ty, v ? .72 : .92, e3);
        if (k > .01) D.groupe(k, () => {
          const wb = v ? 7.6 : 8.4, yb = v ? -2.72 : -.45, p = v ? .95 : 1.28, x0 = x, f = ez(seg(t, T.moitie + .1, T.moitie + 1.3)), gx = OE.colX(x0, wb, 2, 0), cx = OE.colX(x0, wb, 2, 1), l = v ? 1.7 : 1.9;
          OE.barres(x0, yb, wb, p, [[-2, OE.G, Eg], [0, OE.C, Ec]], 1, { l, size: v ? .62 : .72, noms: 1 });
          /* half of the green bar goes up on the other side, and turns blue */
          if (f > .001) { const xx = L(gx, cx, f), yy = L(yb - 1.5 * p, yb + .5 * p, f) + Math.sin(Math.PI * f) * .5; D.plaque(xx, yy, l, p, melange(OE.G, OE.C, f), 1, .05); D.big('½', xx, yy, v ? .62 : .74, 1, { c: '#fff', w: 800, note: false }); }
          D.big(E10(-8.16), gx, yb - 2 * p - (v ? .38 : .45), v ? .48 : .58, 1, { c: sombre(OE.G, .1), w: 720 }); D.big('+' + E10(4.08), cx, yb + p + (v ? .36 : .42), v ? .48 : .58, un(t, T.moitie + 1.4), { c: sombre(OE.C, .1), w: 720 });
        });
      });
    },

    4(t) {
      const v = D.v, al = scene(t, SC[4].t0), s0 = SC[4].t0; D.groupe(al, () => {
        const X = v ? 0 : -7.15, Y = v ? 3.35 : 0, W = v ? 11.3 : 8.7, H = v ? 4.5 : 8.0, R = v ? 1.0 : 1.62, rA = v ? 1.72 : 3.0, rB = v ? 1.24 : 2.05, k = ez(seg(t, T.basse - .5, T.basse + 1.6)), ro = L(rA, rB, k), f = rA / ro, th = t => 150 - 26 * (t - s0), a = th(t) - 40 * Math.max(0, t - T.basse + .5) * .55, q = Ph.tour(X, Y, ro, a, -1), z = v ? 1.0 : 1.35, li = un(t, T.lie);
        ciel(X, Y, W, H, 1, () => { Ph.astre('terre', 0, 0, R, { rot: 1.5 + .03 * (t - s0), jour: 60 }); Ph.chemin(0, 0, ro, .8, { c: '#eaf0ff' }); if (k > .01) Ph.chemin(0, 0, rA, .35, { c: '#eaf0ff' }); const c = Ph.tour(0, 0, ro, a, -1); if (li > .01) { D.ligne([[c.x + c.n[0] * (ro - R), c.y + c.n[1] * (ro - R)], [c.x, c.y]], '#ffd35c', .14, li); D.ligne([[c.x + c.n[0] * (ro - R), c.y + c.n[1] * (ro - R)], [c.x, c.y]], '#8a6a12', .05, li, { tirets: 1 }); } });
        OE.surOrbite(X, Y, ro, a, z); lab(_('lié', 'bound'), v ? 4.3 : -4.4, v ? 5.05 : 3.45, li, P.or, v ? .56 : .62);
        const x = v ? 0 : 4.35, yc = v ? -2.55 : 0, w = v ? 11.3 : 13.4, h = v ? 6.4 : 8.0; D.carte(x, yc, w, h, 1); const n = un(t, T.reste + .1), wb = v ? 6.3 : 7.2, xb = v ? -1.75 : 1.85, yb = v ? -1.35 : .75, p = (v ? .98 : 1.12) * f, l = v ? 1.25 : 1.45, X3 = OE.colX(xb, wb, 3, 2), g3 = un(t, T.reste - .1);
        OE.barres(xb, yb, wb, p, [[1, OE.C, Ec], [-2, OE.G, Eg], [-1, OE.M, '', g3]], 1, { l, size: v ? .60 : .70 });
        /* up by one, down by two */
        const u1 = seg(t, T.additionne - .1, T.additionne + .5), u2 = seg(t, T.additionne + .6, T.additionne + 1.5), o3 = 1 - un(t, T.reste + .9); if (o3 > .01) { vec(X3 - .30, yb, 0, p * u1, OE.C, o3 * cl(u1 * 9), .24); vec(X3 + .30, yb + p, 0, -2 * p * u2, OE.G, o3 * cl(u2 * 9), .24); } D.big(Em, X3, yb + .46, v ? .60 : .70, 1 - o3 * cl(u1 * 9), { c: sombre(OE.M, .08), w: 760, note: false });
        const nn = un(t, T.reste + 1.0) * (1 - k); D.big(nb(-4.08, 2), X3, yb - p - (v ? .36 : .42), v ? .48 : .58, nn * (1 - un(t, T.manque - .5)), { c: sombre(OE.M, .15), w: 740 }); D.big(nb(-8.16, 2), OE.colX(xb, wb, 3, 1), yb - 2 * p - (v ? .36 : .42), v ? .48 : .58, 1 - k, { c: sombre(OE.G, .1), w: 740 }); D.big('+' + nb(4.08, 2), OE.colX(xb, wb, 3, 0), yb + p + (v ? .36 : .42), v ? .48 : .58, 1 - k, { c: sombre(OE.C, .1), w: 740 }); D.big('× 10¹⁰ J', v ? xb - wb / 2 + .75 : xb - wb / 2 + .9, v ? -5.25 : -3.55, v ? .46 : .54, 1 - k, { c: GREY, w: 650 });
        /* what is missing to reach zero */
        const mq = un(t, T.manque) * (1 - un(t, T.basse - .3)); vec(X3 + l / 2 + .32, yb - p, 0, p, '#c9187a', mq, .22);
        const xf = v ? 3.55 : 8.45, nf = un(t, T.reste); if (v) { D.plaque(xf, -.55, 3.9, 1.7, '#fff3d6', nf, .2); Dc.eq([m_(Em), ' = −', { f: ['GMm', '2r'] }], xf, -.55, .56, nf); } else { D.plaque(xf, 2.45, 4.7, 2.1, '#fff3d6', nf, .2); Dc.eq([m_(Em), ' = −', { f: ['GMm', '2r'] }], xf, 2.45, .76, nf); } Dc.eq([c_(Ec), ' + ', g_(Eg), ' = ?'], xf, v ? -.55 : 2.45, v ? .58 : .78, un(t, s0 + .5) * (1 - un(t, T.reste - .25)));
        const xn = xf, yn = v ? -2.05 : .55, ne = un(t, T.neg); D.big(_('négatif : lié', 'negative: bound'), xn, yn, v ? .50 : .62, ne, { w: 740 });
        const ym = v ? -3.3 : -1.0; D.big(_('il manque', 'missing'), xn, ym + (v ? .28 : .35), v ? .46 : .56, mq, { c: '#c9187a', w: 700 }); D.big(E10(4.08), xn, ym - (v ? .32 : .42), v ? .54 : .66, mq, { c: '#c9187a', w: 780 });
        lab(_('plus bas,|plus lié', 'lower,|more bound'), xn, v ? -3.6 : -1.5, un(t, T.basse + 1.2), P.or, v ? .52 : .62);
      });
    },

    5(t) {
      const v = D.v, al = scene(t, SC[5].t0), s0 = SC[5].t0; D.groupe(al, () => {
        const X = v ? 0 : -7.15, Y = v ? 3.3 : 0, W = v ? 11.3 : 8.7, H = v ? 4.7 : 8.0, R = v ? .78 : 1.30, r1 = R * 1.094, r2 = r1 * 2, z = v ? .8 : 1.1, m = T.moteur + .1, ch = ez(seg(t, m, T.large + .5)), ro = L(r1, r2, ch), w1 = 62, w2 = w1 / 2 ** 1.5, a0 = 200;
        /* the angle already travelled: fast on the low orbit, slower as it climbs */
        const an = (() => { const f = q => w1 * (r1 / L(r1, r2, ez(seg(q, m, T.large + .5)))) ** 1.5; let A = w1 * (Math.min(t, m) - s0); const n = 24, e = Math.min(t, T.large + .5); if (t > m) for (let i = 0; i < n; i++) A += f(m + (e - m) * (i + .5) / n) * (e - m) / n; if (t > T.large + .5) A += w2 * (t - T.large - .5); return a0 - A; })(), q = Ph.tour(X, Y, ro, an, -1), li = un(t, T.une), le = un(t, T.lent5);
        ciel(X, Y, W, H, 1, () => { Ph.astre('terre', 0, 0, R, { rot: 1.2 + .03 * (t - s0), jour: 60 }); Ph.chemin(0, 0, r1, .75, { c: '#eaf0ff' }); Ph.chemin(0, 0, r2, .85 * un(t, m + .4), { c: '#ffd35c' }); });
        const feu = seg(t, m, m + .3) * (1 - seg(t, T.large + .2, T.large + .5)); if (feu > .01) { const b = [-q.t[0], -q.t[1]], l = (v ? 1.05 : 1.55) * (.85 + .15 * Math.sin(t * 25)) * feu, n = [-b[1], b[0]], p0 = [q.x + b[0] * z * .3, q.y + b[1] * z * .3]; D.ligne([[p0[0] + n[0] * .13, p0[1] + n[1] * .13], [p0[0] + b[0] * l, p0[1] + b[1] * l], [p0[0] - n[0] * .13, p0[1] - n[1] * .13]], '#ffb347', 0, .95, { ferme: 1, plein: '#ffb347' }); D.ligne([[p0[0] + n[0] * .06, p0[1] + n[1] * .06], [p0[0] + b[0] * l * .6, p0[1] + b[1] * l * .6], [p0[0] - n[0] * .06, p0[1] - n[1] * .06]], '#fff3c4', 0, 1, { ferme: 1, plein: '#fff3c4' }); }
        OE.surOrbite(X, Y, ro, an, z); const vl = (v ? 1.35 : 1.9) * Math.sqrt(r1 / ro); vec(q.x + q.t[0] * z * .4, q.y + q.t[1] * z * .4, q.t[0] * vl, q.t[1] * vl, '#5b8cff', (1 - ch) * un(t, s0 + .5) + le * ch, .18);
        lab(q_(7550, 0, 'm/s'), v ? -3.85 : -9.7, v ? 4.75 : 3.45, un(t, s0 + .6), '#ffffff', v ? .5 : .54); if (le > .01) { if (v) vec(-3.85, 4.2, 0, -1.7, '#eaf0ff', le, .15); lab(q_(5340, 0, 'm/s'), v ? -3.85 : -4.6, v ? 1.95 : 3.45, le, P.bleu, v ? .5 : .54); }
        lab(_('moteur allumé', 'engine on'), v ? 3.75 : -9.35, v ? 4.75 : -3.45, feu, P.or, v ? .46 : .5);
        /* the bars before (pale) and after */
        const x = v ? 0 : 4.35, yc = v ? -2.65 : 0, w = v ? 11.3 : 13.4, h = v ? 6.3 : 8.0; D.carte(x, yc, w, h, 1); const wb = v ? 9.7 : 11.2, yb = v ? -1.25 : 1.0, p = v ? .74 : .95, l = v ? .95 : 1.15, d2 = ez(seg(t, T.deux - .9, T.deux + .5)), d1 = ez(seg(t, T.une - .5, T.une + .7)), dm = ez(seg(t, dbt(5, 3) + .4, dbt(5, 3) + 1.6)), xb = x + .15;
        const E = [[-4, L(-4, -2, d2), OE.G, Eg, d2, _('+2 parts', '+2 parts'), P.vert], [2, L(2, 1, d1), OE.C, Ec, d1, _('−1 part', '−1 part'), P.bleu], [-2, L(-2, -1, dm), OE.M, Em, dm, _('+1 part', '+1 part'), P.or]];
        E.forEach(([avant, apres, c, nom, k, dit, pc_], i) => { const cx = OE.colX(xb, wb, 3, i), xa = cx - l * .56, xp = cx + l * .56, s = avant < 0 ? -1 : 1, ho = Math.abs(avant) * p, hp = Math.abs(apres) * p; D.plaque(xa, yb + s * ho / 2, l, ho, clair(c, .62), 1, .05); for (let j = 1; j < Math.abs(avant); j++) D.ligne([[xa - l / 2 + .05, yb + s * j * p], [xa + l / 2 - .05, yb + s * j * p]], '#ffffff', .05, 1); D.plaque(xp, yb + s * hp / 2, l, hp, c, 1, .05); for (let j = 1; j < Math.abs(apres) - .04; j++) D.ligne([[xp - l / 2 + .05, yb + s * j * p], [xp + l / 2 - .05, yb + s * j * p]], '#ffffff', .05, 1);
          if (k > .1 && k <= 1 && Math.abs(avant - apres) > .2) vec(xp, yb + avant * p, 0, (apres - avant) * p - Math.sign(apres - avant) * .06, c, cl(k * 3 - .3), .2);
          D.big(nom, cx, yb - s * (v ? .42 : .48), v ? .60 : .70, 1, { c: sombre(c, .08), w: 760, note: false }); lab(dit, cx, v ? -5.35 : -3.5, un(t, [T.deux, T.une, dbt(5, 3) + 1.2][i] + .1), pc_, v ? .54 : .64); });
        D.ligne([[xb - wb / 2, yb], [xb + wb / 2, yb]], INK, .075, 1); D.big('0', xb - wb / 2 - .3, yb, v ? .5 : .58, 1, { w: 700, note: false }); const fo = un(t, T.fournie); if (fo > .01) { const cx = OE.colX(xb, wb, 3, 2); lab(_('fournie par|le moteur', 'supplied by|the engine'), cx, yb + (v ? 1.75 : 1.85), fo, '#ffffff', v ? .46 : .54); }
        [[_('avant', 'before'), clair(OE.G, .62), 0, 1], [_('après', 'after'), OE.G, 1, d2]].forEach(([mot, c, i, a]) => { const xm = v ? -5.1 + i * 2.05 : -1.65, ym = v ? .08 : 3.35 - i * .72; D.plaque(xm, ym, .34, .34, c, a, .05); D.big(mot, xm + .32, ym, v ? .44 : .52, a, { al: 'left', c: GREY, w: 650 }); });
      });
    },
    6(t) {
      const v = D.v, al = scene(t, SC[6].t0), s0 = SC[6].t0; D.groupe(al, () => {
        const X = v ? 0 : -6.45, Y = v ? 3.05 : 0, W = v ? 11.3 : 10.1, H = v ? 5.3 : 8.0, R = v ? .92 : 1.42, r1 = R * 1.094, r2 = 2 * r1, z = v ? .85 : 1.15, tA = T.avant, tS = T.sommet, T1 = (tS - tA) / (.5 * 1.5 ** 1.5), w1 = 360 / T1, w2 = w1 / 2 ** 1.5, e = 1 / 3, a = 1.5 * r1;
        const ou = q => { if (q < tA) return [r1, -90 + w1 * (q - tA)]; if (q > tS) return [r2, 90 + w2 * (q - tS)]; const n = OE.vraie(Math.PI * (q - tA) / (tS - tA), e); return [a * (1 - e * e) / (1 + e * Math.cos(n)), -90 + n * 57.29578]; }, vit = q => q < tA ? 7553 : q > tS ? 5341 : 7553 * Math.sqrt(2 * r1 / ou(q)[0] - r1 / a), [ro, an] = ou(t), Q = Ph.tour(X, Y, ro, an), k = vit(t) / 7553;
        /* the direction of the speed: along the ellipse, not at a right angle to the radius */
        const p0 = (q => Ph.pol(0, 0, ...q))(ou(t - .02)), p1 = (q => Ph.pol(0, 0, ...q))(ou(t + .02)), d = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) || 1, u = t > tA - .02 && t < tA + .02 || t > tS - .02 && t < tS + .02 ? Q.t : [(p1[0] - p0[0]) / d, (p1[1] - p0[1]) / d];
        ciel(X, Y, W, H, 1, () => { Ph.astre('terre', 0, 0, R, { rot: 1.2 + .03 * (t - s0), jour: 60 }); Ph.chemin(0, 0, r1, .7, { c: '#eaf0ff' }); const el = un(t, T.etire); if (t > tA) { const L_ = []; for (let i = 0; i <= 60; i++) { const n = Math.PI * i / 60; L_.push(Ph.pol(0, 0, a * (1 - e * e) / (1 + e * Math.cos(n)), -90 + i * 3)); } D.ligne(L_, '#ffd35c', .06, .75 * el, { tirets: 1 }); const D_ = []; for (let i = 0; i <= 50; i++) { const q = L(tA, Math.min(t, tS), i / 50); D_.push(Ph.pol(0, 0, ...ou(q))); } D.ligne(D_, '#ffd35c', .1, 1); } const ro_ = un(t, T.ronde); if (ro_ > .01) Ph.chemin(0, 0, r2, .8 * ro_, { c: '#eaf0ff' }); });
        for (const q of [tA, tS]) { const f = seg(t, q - .1, q + .1) * (1 - seg(t, q + .7, q + 1.0)); if (f > .01) { const b = [-u[0], -u[1]], n = [-b[1], b[0]], l = (v ? 1.05 : 1.6) * (.85 + .15 * Math.sin(t * 27)) * f, c0 = [Q.x + b[0] * z * .3, Q.y + b[1] * z * .3]; for (const [g, m, c] of [[.15, 1, '#ffb347'], [.07, .6, '#fff3c4']]) D.ligne([[c0[0] + n[0] * g, c0[1] + n[1] * g], [c0[0] + b[0] * l * m, c0[1] + b[1] * l * m], [c0[0] - n[0] * g, c0[1] - n[1] * g]], c, 0, 1, { ferme: 1, plein: c }); } }
        OE.radar(Q.x, Q.y, z, { rot: Math.atan2(u[1], u[0]) + Math.PI }); vec(Q.x + u[0] * z * .42, Q.y + u[1] * z * .42, u[0] * k * (v ? 1.15 : 1.75), u[1] * k * (v ? 1.15 : 1.75), '#5b8cff', 1, .18);
        lab(_('1re poussée', '1st push'), v ? 3.6 : _(-3.5, -3.35), v ? 1.15 : -3.4, un(t, tA + .1), P.rose, v ? .5 : .56); lab(_('2e poussée', '2nd push'), v ? 3.6 : _(-3.5, -3.35), v ? 5.05 : 3.4, un(t, tS + .1), P.rose, v ? .5 : .56);
        /* the speed, second after second */
        const x = v ? 0 : 5.1, yc = v ? -2.85 : 0, w = v ? 11.3 : 12.4, h = v ? 5.9 : 8.0, fin = SC[7].t0 - s0; D.carte(x, yc, w, h, 1); const G = Dc.graphe({ x: x + (v ? .35 : .45), y: yc - (v ? .1 : .15), w: w - (v ? 2.2 : 2.9), h: h - (v ? 1.9 : 2.3), xmin: 0, xmax: fin + 1, ymin: 0, ymax: 10, ys: [0, 2, 4, 6, 8], yt: _('vitesse (km/s)', 'speed (km/s)'), xt: _('temps', 'time'), size: v ? .46 : .52 }); G.axes(1);
        const PT = []; for (let q = s0; q < Math.min(t, tA); q += .1) PT.push([q - s0, 7.553]); if (t >= tA) { PT.push([tA - s0, 7.553]); for (let i = 0; i <= 60; i++) { const q = L(tA + .001, tS - .001, i / 60); if (q > t) break; PT.push([q - s0, vit(q) / 1000]); } } if (t >= tS) { PT.push([tS - s0, 4.361], [tS - s0, 5.341], [t - s0, 5.341]); } else PT.push([t - s0, vit(t) / 1000]);
        const av = un(t, T.lent6 - .7); D.ligne([G.P(0, 7.553), G.P(fin + .6, 7.553)], OE.C, .05, av, { tirets: 1 }); G.trace(PT, OE.C, 99, 1, { bout: 1, w: .13 });
        const zt = v ? .48 : .56, dx = v ? .16 : .2; D.big(nb(7.55, 2), ...G.P(v ? 2.0 : 1.7, 7.553 - (v ? .85 : .62)), zt, un(t, s0 + .5), { c: OE.C, w: 740 }); const h1 = un(t, tA + .3), h2 = un(t, tS + .3), pl = un(t, T.deuxfois);
        if (h1 > .01) { const A = G.P(tA - s0, 7.553), B = G.P(tA - s0, 8.72); vec(A[0], A[1], 0, B[1] - A[1], OE.P, h1, .2); D.big(nb(8.72, 2), B[0] + dx, B[1] + .28, zt, h1, { al: 'left', c: OE.C, w: 740 }); } if (h2 > .01) { const A = G.P(tS - s0, 4.361), B = G.P(tS - s0, 5.341); vec(A[0], A[1], 0, B[1] - A[1], OE.P, h2, .2); D.big(nb(4.36, 2), A[0] - .1, A[1] - .36, zt, h2, { al: 'right', c: OE.C, w: 740 }); D.big(nb(5.34, 2), B[0] + (v ? 1.35 : 1.7), B[1] + (v ? .36 : .42), zt, h2, { c: OE.C, w: 740 }); }
        if (pl > .01) { const A = G.P(tA - s0, 8.1), B = G.P(tS - s0, 4.85); lab('+' + nb(1.17, 2), A[0] - (v ? .85 : 1.0), A[1] + (v ? .40 : .62), pl, P.rose, v ? .46 : .52); lab('+' + nb(.98, 2), B[0] + (v ? .95 : 1.1), B[1] - .32, pl, P.rose, v ? .46 : .52); }
        if (av > .01) { const A = G.P(fin + .15, 7.5), B = G.P(fin + .15, 5.4); vec(A[0], A[1], 0, B[1] - A[1], '#d8322a', av, .2); lab(_('plus lent', 'slower'), A[0] - (v ? .9 : 1.1), A[1] + (v ? .62 : .72), av, P.rouge, v ? .5 : .58); }
      });
    },

    7(t) {
      const v = D.v, al = scene(t, SC[7].t0), s0 = SC[7].t0; D.groupe(al, () => {
        const X = v ? 0 : -6.45, Y = v ? 3.35 : 0, W = v ? 11.3 : 10.1, H = v ? 4.7 : 8.0, R = v ? 1.0 : 1.6, r0 = v ? 1.86 : 3.05, b2 = dbt(7, 2) - .1, b3 = dbt(7, 3) - .2, B = ez(seg(t, b2 - .3, b2 + .3)), A3 = ez(seg(t, b3 - .3, b3 + .3)), e = .0975, a = r0 * .9112;
        const xr = 5.1, yr = 1.85, wr = 12.4, hr = 4.3, xs = v ? 0 : xr, ys = v ? -1.05 : yr, ws = v ? 11.3 : wr, hs = v ? 3.7 : hr, xc = v ? 0 : 5.1, yc = v ? -4.45 : -2.25, wc = v ? 11.3 : 12.4, hc = v ? 2.6 : 3.5;
        /* two orbits: the target on the circle, the capsule on a lower ellipse after it has braked at the top (tb), Tt = time of one turn of the target, av = degrees between them at that moment (positive: the capsule is ahead) */
        const vue = (tb, Tt, av, alp, cible, noms) => { if (alp < .01) return; const s = (t - tb) / Tt * 2 * Math.PI, ac = 90 - s * 57.29578 + (av > 0 ? av : -av) * (av > 0 ? -0 : -1) * 0 - (av < 0 ? -av : 0) * 1 + (av > 0 ? av : 0), cib = Ph.tour(0, 0, r0, ac, -1); let q; if (t < tb) q = { ...Ph.tour(0, 0, r0, 90 - s * 57.29578, -1) }; else { const m = Math.min(s / .8698, 99), n = OE.vraie(m + Math.PI, e) - Math.PI, rr = a * (1 - e * e) / (1 + e * Math.cos(n + Math.PI)); q = { ...Ph.tour(0, 0, rr, 90 - n * 57.29578, -1) }; }
          D.groupe(alp, () => { Ph.chemin(0, 0, r0, .7, { c: '#eaf0ff' }); if (t > tb) { const E = []; for (let i = 0; i <= 72; i++) { const n = i * 5; E.push(Ph.pol(0, 0, a * (1 - e * e) / (1 + e * Math.cos((n + 180) / 57.29578)), 90 - n)); } D.ligne(E, '#ffd35c', .06, .9 * seg(t, tb, tb + .6), { tirets: 1 }); }
            const zz = v ? .72 : 1.0, f = seg(t, tb - .1, tb + .1) * (1 - seg(t, tb + .8, tb + 1.1)), inv = av > 0; if (cible === 'etage') OE.etage(cib.x, cib.y, zz, { rot: Math.atan2(cib.t[1], cib.t[0]), t }); else OE.gemini(cib.x, cib.y, zz, { rot: Math.atan2(cib.t[1], cib.t[0]) }); OE.gemini(q.x, q.y, zz, { rot: Math.atan2(q.t[1], q.t[0]) + Math.PI, feu: f }); }); return [cib, q]; };
        const tb1 = T.arriere, T1 = 7.6, tb2 = b2 + .75, tm = b3 - .55, T2 = (tm - tb2) / .8698;
        ciel(X, Y, W, H, 1, () => { if (A3 < .99) { Ph.astre('terre', 0, 0, R, { rot: 1.2 + .03 * (t - s0), jour: 60 }); vue(tb1, T1, 25, 1 - B, 'etage'); vue(tb2, T2, -47, B * (1 - A3), 'gemini'); }
          if (A3 > .01) D.groupe(A3, () => { D.plaque(0, 0, W + 1, H + 1, '#0b1030', 1, 0); Dc.ciel('espace'); for (let i = 0; i < 6; i++) D.ball_([0, 0], R * (1.25 + .17 * i), '#5fa8ff', .10); Ph.astre('terre', 0, 0, R, { rot: 1.6, jour: 60 });
            /* a satellite that the air slows down: it comes down in a spiral, faster and faster */
            const t0 = b3 - .2, D_ = SC[8].t0 - t0 + .3, rr = u => r0 * L(1.02, .69, u ** 1.25), an = u => { let S = 0; const n = 40; for (let i = 0; i < n; i++) S += (r0 / rr(u * (i + .5) / n)) ** 1.5; return 150 - 78 * D_ * u * S / n; }, u = cl((t - t0) / D_), T_ = []; for (let i = 0; i <= 110; i++) { const q = L(Math.max(0, u - .62), u, i / 110); T_.push(Ph.pol(0, 0, rr(q), an(q))); } for (let i = 1; i < T_.length; i += 1) D.ligne([T_[i - 1], T_[i]], melange('#ffd35c', '#ff7a3a', u), .10, .85 * i / T_.length); const q = Ph.tour(0, 0, rr(u), an(u), -1), l = (v ? 1.0 : 1.55) * (r0 / rr(u)) ** .5 * L(.8, 1.35, u); OE.radar(q.x, q.y, v ? .85 : 1.2, { rot: Ph.rad(an(u) - 90) }); vec(q.x + q.t[0] * .4, q.y + q.t[1] * .4, q.t[0] * l, q.t[1] * l, '#5b8cff', 1, .18); }); });
        if (A3 < .99) D.groupe(1 - A3, () => {
          /* the same thing, seen from the target */
          ciel(xs, ys, ws, hs, 1, () => { const k = v ? .30 : .36, yh = hs / 2 - (v ? 1.25 : 1.45), zt = v ? 1.3 : 1.7; D.ligne([[-ws / 2, yh], [ws / 2, yh]], '#eaf0ff', .05, .7, { tirets: 1 }); const chem = (x0, sm, c0) => { const Q = []; for (let i = 0; i <= 80; i++) { const [p, h] = OE.relatif(sm * i / 80, -k); Q.push([x0 + p, yh + h]); } D.ligne(Q, '#ffd35c', .07, c0, { tirets: 1 }); return Q[80]; };
            if (B < .99) D.groupe(1 - B, () => { const s = cl((t - tb1) / T1 * 2 * Math.PI, 0, 6.28), xt = v ? -4.3 : -4.7, x0 = xt + (v ? 2.0 : 2.6), q = chem(x0, s, 1); OE.etage(xt, yh, zt, { t }); OE.gemini(q[0], q[1], zt, { rot: Math.PI, feu: seg(t, tb1 - .1, tb1 + .1) * (1 - seg(t, tb1 + .8, tb1 + 1.1)) }); });
            if (B > .01) D.groupe(B, () => { const dd = 6 * Math.PI * k, xt = v ? 3.9 : 4.6, s = cl((t - tb2) / T2 * 2 * Math.PI, 0, 2 * Math.PI * .8698) / .8698, x0 = xt - dd * 1.0 - zt * .8, q = chem(x0, s, 1); OE.gemini(xt, yh, zt); OE.gemini(q[0], q[1], zt, { rot: 0, feu: 0 }); const f = seg(t, tb2 - .1, tb2 + .1) * (1 - seg(t, tb2 + .8, tb2 + 1.1)); if (f > .01) { for (const s_ of [-1, 1]) D.ligne([[q[0] + zt * .5, q[1] + s_ * .08], [q[0] + zt * .5 + .9 * f, q[1] + s_ * .22], [q[0] + zt * .5 + .9 * f, q[1] + s_ * .06]], '#fff0c0', 0, .95, { ferme: 1, plein: '#ffe6a0' }); } });
          });
          lab(_('vu de la cible', 'seen from the target'), xs + ws / 2 - (v ? _(2.1, 2.55) : _(2.6, 2.95)), ys - hs / 2 + (v ? .42 : .5), 1, '#ffffff', v ? .44 : .5);
          lab(_('cible', 'target'), v ? L(-4.3, 3.9, B) : L(xs - 4.7, xs + 4.6, B), ys + hs / 2 - (v ? .42 : .48), 1, P.or, v ? .46 : .52);
          /* what follows from what */
          D.carte(xc, yc, wc, hc, 1); const M = [[_('freiner', 'brake'), tb1, tb2, P.rose], [_('plus bas', 'lower'), T.descend7, tb2 + 1.0, P.or], [_('plus vite', 'faster'), T.vitesse7, tb2 + 1.8, P.bleu]], pas = v ? 3.65 : 3.95, zl = v ? .56 : .70, y1 = yc + (v ? .5 : .65);
          M.forEach(([m, q1, q2, c], i) => { const o = un(t, q1) * (1 - B) + un(t, q2) * B, xx = xc + (i - 1) * pas; lab(m, xx, y1, o, c, zl); if (i) { const g = o, x0 = xx - pas + (v ? 1.35 : 1.5), x1 = xx - (v ? 1.35 : 1.55); vec(x0, y1, x1 - x0, 0, INK, g, .13); } });
          const fin1 = un(t, T.vitesse7 + 1.2) * (1 - B), fin2 = un(t, tm - .1) * B; D.big(_('la cible reste derrière', 'the target is left behind'), xc, yc - (v ? .62 : .8), v ? .5 : .62, fin1, { w: 720 }); D.big(_('la capsule rejoint sa cible', 'the capsule meets its target'), xc, yc - (v ? .62 : .8), v ? .5 : .62, fin2, { w: 720, c: OE.G });
        });
        if (A3 > .01) D.groupe(A3, () => {
          const xb = v ? 0 : 5.1, yb0 = v ? -2.4 : 0, wb = v ? 11.3 : 12.4, hb = v ? 6.5 : 8.0; D.carte(xb, yb0, wb, hb, 1); const u = ez(seg(t, b3 + .3, T.mince + 1.8)), y0 = v ? -1.35 : .85, p = v ? 1.25 : 1.45, w3 = v ? 9.6 : 10.4, l = v ? 1.5 : 1.7; OE.barres(xb + .1, y0, w3, p, [[-u, OE.M, Em], [-2 * u, OE.G, Eg], [u, OE.C, Ec]], 1, { l, size: v ? .60 : .72 });
          const q = un(t, T.mince + 1.9), z3 = v ? .46 : .54; [[_('pris|par l’air', 'taken|by the air'), -1, P.or], [_('la descente', 'the descent'), -2, P.vert], [_('la vitesse', 'the speed'), 1, P.bleu]].forEach(([m, n, c], i) => { const cx = OE.colX(xb + .1, w3, 3, i); lab(m, cx, n < 0 ? y0 + n * p - (i ? .62 : .85) : y0 + p + .62, q, c, z3); D.big((n < 0 ? '−' : '+') + Math.abs(n), cx, y0 + (n < 0 ? -.5 : .5) * p, v ? .62 : .72, q, { c: '#fff', w: 800, note: false }); });
          D.big(_('à chaque part perdue', 'for each part lost'), xb - (v ? 1.9 : 1.7), v ? .1 : 3.35, v ? .5 : .6, 1, { c: GREY, w: 650 });
        });
      });
    },

    8(t) {
      const v = D.v, al = scene(t, SC[8].t0), s0 = SC[8].t0; D.groupe(al, () => {
        const X = v ? 0 : -6.45, Y = v ? 2.85 : 0, W = v ? 11.3 : 10.1, H = v ? 5.7 : 8.0, R = 15, sol = v ? -2.05 : -2.75, Yc = sol - R, ho = v ? 3.35 : 5.1, ro = R + ho, x0 = v ? -3.6 : -3.3, x1 = v ? 3.4 : 3.2, lim = (x, r) => Yc + Math.sqrt(r * r - x * x), y0 = lim(x0, R), tl = T.couche - .9, u = ez(seg(t, tl, tl + 3.2)) , f = L(0, Math.PI / 2, u ** .8), A = x1 - x0, y1 = lim(x1, ro), px = x0 + A * (1 - Math.cos(f)), zf = v ? 1.35 : 1.9, py = y0 + zf * .42 + (y1 - y0 - zf * .42) * Math.sin(f), av = seg(t, tl - .5, tl);
        ciel(X, Y, W, H, 1, () => { Ph.astre('terre', 0, Yc, R, { rot: 1.2, lum: 0, incline: -.5 }); Ph.chemin(0, Yc, ro, .85, { c: '#eaf0ff', de: 65, a: 115 }); if (u > .01) { const Q = []; for (let i = 0; i <= 40; i++) { const g = f * i / 40; Q.push([x0 + A * (1 - Math.cos(g)), y0 + zf * .42 + (y1 - y0 - zf * .42) * Math.sin(g)]); } D.ligne(Q, '#ffd35c', .08, .95, { tirets: 1 }); } D.plaque(x0, y0 - .02, zf * .62, .16, '#8a93a8', 1, .04); Ph.fusee(px, py, zf, { rot: -Math.atan2(A * Math.sin(f), (y1 - y0) * Math.cos(f)), feu: cl(av * (1 - seg(t, tl + 3.0, tl + 3.4))), t, c: OE.C }); });
        lab(_('orbite : 600 km', 'orbit: 600 km'), X + (v ? -3.1 : -2.6), Y + (v ? 2.35 : 3.3), un(t, s0 + .5), '#ffffff', v ? .48 : .54); lab(_('sol', 'ground'), X + x0 + (v ? 1.35 : 1.6), Y + y0 + (v ? .1 : .15), un(t, T.sol), '#ffffff', v ? .48 : .54);
        /* two efforts: up, then sideways */
        const mo = un(t, T.monter), vi = un(t, T.vitesse8 - .8), xm = X + (v ? -.6 : -.4), ym0 = Y + lim(v ? -.6 : -.4, R), ym1 = Y + lim(v ? -.6 : -.4, ro); vec(xm, ym0 + .1, 0, ym1 - ym0 - .25, '#3ecf8e', mo * (1 - seg(t, tl, tl + .5)), .26); vec(xm, ym1, v ? 4.6 : 4.4, -.35, '#5b8cff', vi * (1 - seg(t, tl, tl + .5)), .26); lab(pc(16), xm + (v ? 1.05 : 1.2), (ym0 + ym1) / 2, mo * (1 - seg(t, tl, tl + .5)), P.vert, v ? .56 : .64); lab(pc(84), xm + (v ? 2.6 : 2.7), ym1 - (v ? .85 : .95), vi * (1 - seg(t, tl, tl + .5)), P.bleu, v ? .56 : .64); lab(_('elle se couche', 'it tips over'), X + (v ? 1.9 : 1.6), Y + (v ? -.55 : -.6), un(t, T.couche + .3), '#ffffff', v ? .5 : .58);
        /* the bill */
        const x = v ? 0 : 5.1, yc = v ? -3.0 : 0, w = v ? 11.3 : 12.4, h = v ? 5.5 : 8.0, wb = v ? 9.9 : 10.7, yb = v ? -3.05 : -.55, hb = v ? 1.15 : 1.7, xg = x - wb / 2, kg = .158, g1 = ez(seg(t, T.monter - .2, T.monter + .7)), g2 = ez(seg(t, T.restent - .1, T.restent + 1.2)), tot = un(t, dbt(8, 1) - .5) ; D.carte(x, yc, w, h, 1);
        D.big(_('du sol à l’orbite', 'from the ground to orbit'), x, v ? -.85 : 3.25, v ? .5 : .62, 1, { c: GREY, w: 650 }); D.big(tot > .5 ? E10(4.85) : '?', x, v ? -1.55 : 2.25, v ? .72 : .98, 1, { w: 800 });
        D.plaque(x, yb, wb, hb, '#eef1f7', 1, .06); D.plaque(xg + wb * kg * g1 / 2, yb, wb * kg * g1, hb, OE.G, g1 > .01 ? 1 : 0, .06); D.plaque(xg + wb * kg + wb * (1 - kg) * g2 / 2, yb, wb * (1 - kg) * g2, hb, OE.C, g2 > .01 ? 1 : 0, .06); D.big(pc(16), xg + wb * kg / 2, yb, v ? .52 : .64, g1 > .9 ? 1 : 0, { c: '#fff', w: 800, note: false }); D.big(_('la vitesse : ', 'speed: ') + pc(84), xg + wb * (kg + (1 - kg) / 2), yb, v ? .62 : .82, un(t, T.restent + 1.2), { c: '#fff', w: 800, note: false }); D.big(_('monter', 'climbing'), xg + wb * kg / 2 + (v ? .05 : 0), yb + hb / 2 + (v ? .34 : .42), v ? .48 : .58, g1, { c: OE.G, w: 740 });
        /* the total energy at the three moments */
        for (const [k, n, m, a] of [[0, -8.93, _('au sol', 'ground'), 1], [kg, -8.16, '', g1], [1, -4.08, _('en orbite', 'in orbit'), Math.max(tot, .001)]]) { const q = xg + wb * k, bas = yb - hb / 2, dec = k === kg ? 1 : 0; D.ligne([[q, bas], [q, bas - .28 - dec * (v ? .62 : .75)]], INK, .05, a); D.big(nb(n, 2), cl(q, xg + (v ? .5 : .6), xg + wb - (v ? .5 : .6)), bas - (v ? .55 : .65) - dec * (v ? .62 : .75), v ? .50 : .60, a, { w: 740, c: OE.M }); if (m) D.big(m, cl(q, xg + (v ? .6 : .75), xg + wb - (v ? .85 : 1.0)), bas - (v ? 1.62 : 1.95) * (k ? .62 : 1) , v ? .44 : .52, a, { w: 650, c: GREY }); }
        D.big(_('énergie totale, en 10¹⁰ J', 'total energy, in 10¹⁰ J'), x + (v ? .5 : .6), v ? -5.3 : -3.45, v ? .42 : .5, 1, { c: GREY, w: 600 });
      });
    },

    bilan(t) {
      const v = D.v, al = scene(t, SC.bilan.t0), s0 = SC.bilan.t0; D.groupe(al, () => {
        const X = v ? 0 : -6.75, Y = v ? 3.2 : 0, W = v ? 11.3 : 9.5, H = v ? 5.0 : 8.0, R = v ? .86 : 1.38, r1 = R * 1.094, m0 = T.haut - .3, m1 = T.vitesseB + .3, ch = q => ez(seg(q, m0, m1)), rr = q => r1 * (1 + ch(q)), w1 = 48; let A = w1 * (Math.min(t, m0) - s0); if (t > m0) { const e = Math.min(t, m1); for (let i = 0; i < 24; i++) A += w1 * (r1 / rr(m0 + (e - m0) * (i + .5) / 24)) ** 1.5 * (e - m0) / 24; } if (t > m1) A += w1 / 2 ** 1.5 * (t - m1); const ro = rr(t), an = 160 - A, q = Ph.tour(X, Y, ro, an, -1), z = v ? .9 : 1.25, f = r1 / ro;
        ciel(X, Y, W, H, 1, () => { Ph.astre('terre', 0, 0, R, { rot: 1.2 + .04 * (t - s0), jour: 60 }); Ph.chemin(0, 0, ro, .8, { c: '#eaf0ff' }); if (t > m0) Ph.chemin(0, 0, r1, .3, { c: '#eaf0ff' }); }); OE.surOrbite(X, Y, ro, an, z); const l = (v ? 1.35 : 1.95) * Math.sqrt(f); vec(q.x + q.t[0] * z * .4, q.y + q.t[1] * z * .4, q.t[0] * l, q.t[1] * l, '#5b8cff', 1, .18);
        const x = v ? 0 : 4.75, yc = v ? -2.65 : 0, w = v ? 11.3 : 12.7, h = v ? 6.2 : 8.0; D.carte(x, yc, w, h, 1); const wb = v ? 9.6 : 7.6, xb = v ? .2 : 2.65, yb = v ? -2.15 : .55, p = (v ? 1.05 : 1.45) * f, lb = v ? 1.5 : 1.5; OE.barres(xb, yb, wb, p, [[1, OE.C, Ec], [-2, OE.G, Eg], [-1, OE.M, Em]], 1, { l: lb, size: v ? .60 : .72 });
        const mo = un(t, T.moitieB), xe = OE.colX(xb, wb, 3, 2), xgg = OE.colX(xb, wb, 3, 1); D.big('½', xe, yb - p / 2, (v ? .62 : .78) * Math.min(1, .55 + .45 * f), mo, { c: '#fff', w: 800, note: false }); const ng = un(t, T.negB) * (1 - un(t, T.haut - .3)); lab(_('sous zéro', 'below zero'), xe, yb - p - (v ? .5 : .6), ng, P.or, v ? .44 : .5);
        const xf = v ? 0 : 8.95, yf = v ? -.35 : 2.3; D.plaque(xf, yf, v ? 7.4 : 3.8, v ? 1.35 : 2.6, '#fff3d6', 1, .2); if (v) Dc.eq([m_(Em), ' = ½', g_(Eg), ' = −', { f: ['GMm', '2r'] }], xf, yf, .60, 1); else { Dc.eq([m_(Em), ' = ½', g_(Eg)], xf, yf + .68, .66, 1); Dc.eq(['= −', { f: ['GMm', '2r'] }], xf, yf - .48, .66, 1); }
        const h1 = un(t, T.haut + .5), h2 = un(t, T.vitesseB); lab(_('plus d’énergie', 'more energy'), v ? -2.75 : 8.75, v ? -5.25 : -1.2, h1, P.or, v ? .50 : .52); lab(_('moins de vitesse', 'less speed'), v ? 2.75 : 8.75, v ? -5.25 : -2.35, h2, P.bleu, v ? .50 : .52);
      });
    }
  };
}

const PLANCHES = {
  courbes: d => Dc.sur(d, () => {
    D.carte(0, 0, 13.6, 8.0, 1); const X0 = -6.2, k = 1.32, y0 = .75, x = r => X0 + k * r, C_ = (f, c) => { const Q = []; for (let i = 0; i <= 90; i++) { const r = L(1.05, 8.7, (i / 90) ** 1.6); Q.push([x(r), y0 + f / r]); } D.ligne(Q, c, .13, 1); };
    D.coupe(() => D.rr(D.X(-6.7), D.Y(3.9), 13.4 * D.u, 7.8 * D.u, .3 * D.u), () => Ph.astre('terre', X0, -2.55, k * .98, { rot: 1.3, jour: 60 })); D.ligne([[x(0) - .3, y0], [6.35, y0]], INK, .08, 1, { fleche: 1, tete: .28 }); D.ligne([[x(1), -3.65], [x(1), 3.6]], '#8a93a8', .05, 1, { tirets: 1 }); C_(2.5, OE.C); C_(-2.25, OE.M); C_(-4.5, OE.G); D.big('r', 6.25, y0 + .48, .62, 1, { w: 760 }); D.big(Dc.tr('énergie', 'energy'), x(1) + .25, 3.35, .5, 1, { al: 'left', w: 700 }); D.big('0', x(1) - .3, y0 + .38, .55, 1, { w: 760 });
  })
};
