Ph.astres('terre', 'soleil');

/* the drawings that only this lesson needs */
const SAT = {
  /* Newton's mountain on a globe of radius r at (x, y), h = its height; the cannon stands on it and points to the right, its mouth at the height r + h */
  montagne(x, y, r, h, al = 1, feu = 0) {
    const w = h * 1.5, y0 = Math.sqrt(r * r - w * w), P = q => q.map(([a, b]) => [x + a, y + b]);
    D.ligne(P([[-w, y0 - .1], [-w * .62, r + h * .20], [-w * .40, r + h * .52], [-w * .20, r + h * .80], [w * .24, r + h * .80], [w * .42, r + h * .48], [w * .66, r + h * .22], [w, y0 - .1]]), '#8c8372', 0, al, { ferme: 1, plein: '#8c8372' });
    D.ligne(P([[w * .05, r + h * .80], [w * .24, r + h * .80], [w * .42, r + h * .48], [w * .66, r + h * .22], [w, y0 - .1], [w * .3, y0 + .02], [w * .22, r + h * .4]]), '#6f6758', 0, al, { ferme: 1, plein: '#6f6758' });
    D.ligne(P([[-w * .40, r + h * .52], [-w * .20, r + h * .80], [w * .24, r + h * .80], [w * .42, r + h * .48], [w * .22, r + h * .60], [w * .05, r + h * .45], [-w * .14, r + h * .62]]), '#f4f7fc', 0, al, { ferme: 1, plein: '#f4f7fc' });
    const z = h * .62; if (feu > 0 && feu < 1) Dc.choc(x + z * .62, y + r + h, feu, z * .9);
    Dc.plume(x, y + r + h, z, { al }, (g, p) => { p('M-.52 -.13 C-.62 -.13 -.62 .13 -.52 .13 H.46 C.52 .13 .52 -.13 .46 -.13 Z', ['#6a7186', '#2b3044', .14, -.14]); p('M.38 -.17 H.52 V.17 H.38 Z', '#3a4056'); g.fillStyle = '#7a4b2c'; g.beginPath(); g.arc(-.12, -.18, .17, 0, 7); g.fill(); g.fillStyle = '#c79a63'; g.beginPath(); g.arc(-.12, -.18, .07, 0, 7); g.fill(); });
  },
  boulon(x, y, z, rot, al = 1) { Dc.plume(x, y, z, { al, rot }, (g, p) => { p('M-.5 -.30 L-.42 -.36 H-.18 L-.1 -.30 V.30 L-.18 .36 H-.42 L-.5 .30 Z', ['#dfe4ec', '#8a93a8', .36, -.36], '#59607a', .03); p('M-.1 -.17 H.5 V.17 H-.1 Z', ['#cfd5e0', '#7f88a0', .17, -.17], '#59607a', .03); for (let i = 0; i < 6; i++) p(`M${i * .09} -.17 L${.04 + i * .09} .17`, null, '#59607a', .025); }); },
  /* a satellite dish on its foot, turned towards the angle a (radians) */
  antenne(x, y, z, a, al = 1) { D.ligne([[x, y], [x, y + .55 * z]], '#59607a', .10 * z, al); Dc.plume(x, y + .62 * z, z, { al, rot: a }, (g, p) => { p('M.12 -.62 C-.30 -.4 -.30 .4 .12 .62 C-.06 .3 -.06 -.3 .12 -.62 Z', ['#ffffff', '#b9c1d0', .6, -.6], '#7f88a0', .025); p('M-.08 0 L.46 0', null, '#8a93a8', .04); g.fillStyle = '#3a4056'; g.beginPath(); g.arc(.47, 0, .07, 0, 7); g.fill(); }); },
  /* a storm seen from space: arms of cloud around an eye, r = its radius */
  cyclone(x, y, r, a, al = 1) { D.ball_([x, y], r * .52, '#ffffff', al * .85); for (let i = 0; i < 4; i++) { const P = []; for (let k = 0; k <= 16; k++) { const m = r * (.35 + .65 * k / 16), b = a + i * Math.PI / 2 - k * .13; P.push([m, b]); } P.forEach(([m, b], k) => { if (k) D.ball_([x + m * Math.cos(b), y + m * Math.sin(b)], r * .17 * (1 - k / 19), '#ffffff', al * .8); }); } D.ball_([x, y], r * .11, '#1c4fae', al); },
  /* the inside of the Station: a long room seen from the side, w x h units */
  cabine(x, y, w, h, al = 1) {
    D.groupe(al, () => {
      D.plaque(x, y, w + .5, h + .5, '#aab2c2', 1, .7); D.plaque(x, y, w, h, '#eef2f8', 1, .5); for (const s of [-1, 1]) { D.plaque(x, y + s * h * .40, w * .98, h * .17, '#d5dce8', 1, .2); D.ligne([[x - w * .47, y + s * h * .30], [x + w * .47, y + s * h * .30]], '#1f7fe0', .07, 1); for (let i = 0; i < 7; i++) D.plaque(x - w * .42 + i * w * .14, y + s * h * .40, w * .10, h * .10, s > 0 ? '#fff6d8' : '#c3ccdb', 1, .08); }
      D.plaque(x + w * .36, y + h * .02, h * .34, h * .34, '#7f88a0', 1, 3); D.coupe(() => { D.g.beginPath(); D.g.arc(D.X(x + w * .36), D.Y(y + h * .02), h * .145 * D.u, 0, 7); }, () => { D.plaque(x + w * .36, y + h * .02, h * .4, h * .4, '#0b1030', 1, .1); Ph.astre('terre', x + w * .36, y - h * .30, h * .36, { rot: 1.2, jour: 100 }); });
    });
  }
};

function creerFilm({ at, SC, _, LG }) {
  const T = {
    h0: at(0, 0, 'h'), off: at(0, 1, 'off'), tombe0: at(0, 2, 'tombe'),
    canon: at(1, 0, 'canon'), lent: at(1, 1, 'lent'), rapide: at(1, 1, 'rapide'), tombe: at(1, 2, 'tombe'), sol: at(1, 2, 'sol'), huit: at(1, 3, 'huit'), orbite: at(1, 3, 'orbite'),
    grav: at(2, 0, 'grav'), vitesse: at(2, 1, 'vitesse'), centre: at(2, 2, 'centre'), centri: at(2, 2, 'centri'), droite: at(2, 3, 'droite'),
    g: at(3, 0, 'g'), c: at(3, 0, 'c'), egal: at(3, 1, 'egal'), m: at(3, 2, 'm'), r: at(3, 2, 'r'), v: at(3, 3, 'v'), terre: at(3, 3, 'terre'), boulon: at(3, 4, 'boulon'),
    r4: at(4, 0, 'r'), centre4: at(4, 0, 'centre'), rt: at(4, 1, 'rt'), h4: at(4, 1, 'h'), calc: at(4, 2, 'calc'), v4: at(4, 2, 'v'), to: at(4, 3, 'to'), mtl: at(4, 3, 'mtl'),
    circ: at(5, 0, 'circ'), periode: at(5, 0, 'periode'), min: at(5, 1, 'min'), lever: at(5, 1, 'lever'), long: at(5, 2, 'long'), lent5: at(5, 2, 'lent'), r3: at(5, 3, 'r3'),
    h6: at(6, 0, 'h'), jour: at(6, 0, 'jour'), eq: at(6, 1, 'eq'), point: at(6, 1, 'point'), geo: at(6, 2, 'geo'), antenne: at(6, 2, 'antenne'), tele: at(6, 3, 'tele'), meteo: at(6, 3, 'meteo'), com: at(6, 3, 'com'),
    g7: at(7, 0, 'g'), pct: at(7, 0, 'pct'), tombent: at(7, 1, 'tombent'), pousse: at(7, 2, 'pousse'), normale: at(7, 2, 'normale'), ap: at(7, 3, 'ap'), manege: at(7, 3, 'manege'),
    gb: at('bilan', 0, 'grav'), cb: at('bilan', 0, 'centri'), rb: at('bilan', 1, 'rayon'), mb: at('bilan', 1, 'masse')
  };
  const C = Dc.C, lab = Dc.lab, scene = Dc.scn, vu = Dc.vu, dbt = (n, i = 0) => SC[n].beats[i].t0, un = (t, a, d = .4) => seg(t, a - d / 2, a + d / 2), rad = Ph.rad, BLANC = '#eaf0ff';
  /* the satellite on its circle: a = angle in degrees; it turns its antenna to the Earth */
  const sat = (x, y, r, a, z, al = 1) => { const q = Ph.tour(x, y, r, a); Ph.satellite(q.x, q.y, z, { rot: rad(a - 90), al }); return q; };
  const station = (x, y, r, a, z, al = 1) => { const q = Ph.tour(x, y, r, a); Ph.station(q.x, q.y, z, { rot: rad(a - 90), al }); return q; };
  const vq = (q, l, o = {}) => Dc.vec(q.x, q.y, q.t[0] * l, q.t[1] * l, o.c || C.v, { nom: 'v', cote: -1, ou: .8, size: .56, ...o });

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, b1 = dbt(0, 1), b2 = dbt(0, 2), u = cl((t - s) / (SC[0].t1 - s)), R = v ? 6.4 : 8.6, Y = v ? -5.6 : -8.2, r = R * 1.13, a = v ? L(116, 66, u) : L(122, 66, u), q = Ph.tour(0, Y, r, a, -1); Dc.ciel('espace');
      Ph.astre('terre', 0, Y, R, { rot: 1.35 + .012 * (t - s), jour: 120 }); Ph.chemin(0, Y, r, .75, { c: BLANC, de: 180, a: 0 });
      const f = seg(t, T.tombe0 - .5, T.tombe0 + .3); if (f > 0) { Dc.vec(q.x, q.y, q.n[0] * 1.9, q.n[1] * 1.9, C.Fg, { al: f }); lab(_('elle tombe', 'it falls'), q.x + q.n[0] * 2.5, q.y + q.n[1] * 2.5, f, Dc.P.violet, .52); D.ligne([[q.x, q.y], [q.x + q.t[0] * 4.6, q.y + q.t[1] * 4.6]], BLANC, .05, f * .8, { tirets: 1 }); }
      Ph.station(q.x, q.y, v ? 2.5 : 2.9, { rot: rad(a - 90) }); const h = vu(t, T.h0 - .3, b1 + .1); if (h > 0) { const e = Ph.pol(0, Y, R, a), w = Ph.pol(0, Y, r - .28, a); Dc.cote(...e, ...w, '', h, { c: '#ffe08a', w: .08 }); lab('400 km', e[0] + (v ? 1.5 : 1.7), (e[1] + w[1]) / 2 + .02, h, Dc.P.or, .5); }
      const o = vu(t, T.off - .4, b2); if (o > 0) { const l = v ? 1.42 : 1.68; lab(_('moteurs éteints', 'engines off'), q.x, q.y + (v ? 1.75 : 1.9), o, '#ffffff', .52); D.croix(q.x - q.t[0] * l, q.y - q.t[1] * l, .26, o); }
    },

    1(t) {
      const v = D.v, b2 = dbt(1, 2), b3 = dbt(1, 3), g = seg(t, b2 - .5, b2 + .6), R = v ? L(3.7, 1.85, g) : L(4.6, 2.4, g), H = R * .24, r0 = R + H, X = v ? 0 : L(0, -6.0, g), Y = v ? L(-.9, 2.75, g) : L(-2.95, -.45, g), P = 9, sol = R / r0, e = R / (v ? 1.85 : 2.4), bout = f => { const q = Ph.tir(f, sol, 1).P.at(-1); return [X + q[0] * r0, Y + q[1] * r0]; }; Dc.ciel('espace');
      Ph.astre('terre', X, Y, R, { rot: 1.4, jour: 125 });
      /* four balls: [speed compared with the circle, moment of the shot] */
      const TIRS = [[.5, T.lent - .35], [.75, T.rapide - .35], [.925, b2 + .3], [1, b3 + .25]]; let feu = 0;
      TIRS.forEach(([f, t0], i) => { if (t < t0) return; const Q = Ph.tir(f, i === 3 ? 0 : sol, 1), u = (t - t0) / P, fini = Q.fin && u > Q.duree, c = i === 3 ? '#ffd35c' : i === 2 ? '#ffb6a8' : '#ffffff', p = Ph.trace(Q, X, Y, r0, u, c, i === 3 ? 1 : fini ? .6 : .95, { w: i === 3 ? .11 : .075 * L(1, e, .5) }); feu = Math.max(feu, bump(t, t0 - .02, t0 + .5) > 0 ? (t - t0) / .5 : 0);
        if (!fini) D.ball('#59607a', ...(i === 3 ? (q => [X + q[0] * r0, Y + q[1] * r0])(Ph.enVol(Q, u % 1)) : p), (v ? .13 : .15) * L(1, e, .7)); else { Dc.choc(...p, (t - t0 - Q.duree * P) / .6, .55 * e); D.ball('#e23b2e', ...p, .09 * e); } });
      SAT.montagne(X, Y, R, H, 1, feu); D.nom(_('canon', 'cannon'), X - (v ? 2.6 : 3.4), Y + r0 + .35, [X - .32 * e, Y + r0], { al: vu(t, T.canon - .3, b2 - .4), size: .5 });
      const p1 = bout(.5), p2 = bout(.75); lab(_('lent', 'slow'), p1[0] + 1.15, p1[1] + .62, vu(t, T.lent - .2, b2 - .4), '#ffffff', .48); lab(_('plus rapide', 'faster'), p2[0] + (v ? 1.55 : 1.9), p2[1] + .45, vu(t, T.rapide - .2, b2 - .4), '#ffffff', .48);
      if (g > 0) {                                                                                  // seen from close by: the straight line, the ground that curves, the ball that falls
        const w = v ? 10.6 : 11.6, h = v ? 5.5 : 7.0, x = v ? 0 : 4.15, y = v ? -2.75 : 0, z = v ? .82 : 1, xs = 3.75 * z, k = .74 * z, h0 = 1.35 * z, x0 = x - w / 2 + 1.0, y0 = y + h / 2 - 1.35 * z, xm = x + w / 2 - .02, c = seg(t, b3 - .1, b3 + .5);
        D.groupe(g, () => { D.carte(x, y, w, h, 1, '#e8f3ff'); D.coupe(() => D.rr(D.X(x - w / 2), D.Y(y + h / 2), w * D.u, h * D.u, .32 * D.u), () => {
          const G = []; for (let a = x - w / 2; a <= xm + .1; a += .1) G.push([a, y0 - h0 - k * (Math.max(0, a - x0) / xs) ** 2]); D.ligne([...G, [xm, y - h / 2], [x - w / 2, y - h / 2]], '#6fae57', 0, 1, { ferme: 1, plein: '#7dbb62' }); D.ligne(G, '#4f8f3d', .09, 1);
          D.ligne([[x0, y0], [xm, y0]], GREY, .05, 1, { tirets: 1 });
          const vol = (f, t0, d, al, col) => { if (t < t0 || al < .01) return; const m = f === 1 ? (xm - x0) / xs : Math.sqrt(h0 / k / (1 - f * f)), q = Math.min((t - t0) / d, 1) * m, Q = []; for (let i = 0; i <= 40; i++) { const e = q * i / 40; Q.push([x0 + xs * f * e, y0 - k * e * e]); } D.ligne(Q, col, .09, al); D.ball('#59607a', ...Q[40], .19, al); return Q[40]; };
          vol(.55, T.tombe - 1.0, 2.6, 1 - c, '#e2553f'); vol(1, b3 + .3, 4.2, c, '#d99a00');
          const e = c * seg(t, T.huit - .2, T.huit + .4), xa = x0 + xs, m = seg(t, T.huit + .5, T.huit + 1.1); if (e > 0) { Dc.cote(x0, y0 + .32 * z, xa, y0 + .32 * z, '7,9 km'.replace(',', LG === 'en' ? '.' : ','), e, { size: .46, bouts: 1 }); Dc.cote(xa, y0 - .04, xa, y0 - k, '', e * m, { c: C.Fg, w: .07 }); Dc.mot(_('4,9 m', '4.9 m'), xa + .75, y0 - k * .48, .46, e * m, { c: C.Fg }); D.ligne([[x0, y0 - h0], [xa + .5, y0 - h0]], '#2d6e45', .05, e * m, { tirets: 1 }); Dc.cote(xa, y0 - h0 - .02, xa, y0 - h0 - k, '', e * m, { c: '#1d5c33', w: .07 }); Dc.mot(_('4,9 m', '4.9 m'), xa + .75, y0 - h0 - k * .45, .46, e * m, { c: '#1d5c33' }); }
          const a = (1 - c) * seg(t, T.sol - .3, T.sol + .2); if (a > 0) { const X1 = x0 + xs * 1.75, Y1 = y0 - h0 - k * 1.75 ** 2; D.ligne([[x0, y0 - h0], [X1 + .4, y0 - h0]], '#2d6e45', .05, a, { tirets: 1 }); D.arrow(X1, y0 - h0 - .05, X1, Y1 + .12, a, '#1d5c33', .09); }
        }); });
        lab(_('le sol s’abaisse', 'the ground drops away'), v ? x + 1.6 : x + 2.6, v ? y - h / 2 + .75 : y - h / 2 + .8, g * (1 - c) * seg(t, T.sol - .2, T.sol + .2), Dc.P.vert, .46); lab(_('en 1 seconde', 'in 1 second'), v ? x - 2.7 : x - 3.6, y - h / 2 + .7, c * seg(t, T.huit + .4, T.huit + .9), '#ffffff', .46);
      }
      lab(_('en orbite', 'in orbit'), v ? -3.9 : X, v ? Y + 1.9 : -3.75, seg(t, T.orbite - .1, T.orbite + .3), '#ffd35c', .54);
    },

    2(t) {
      const v = D.v, s = SC[2].t0, X = v ? 0 : -5.3, Y = v ? 2.15 : -.4, R = v ? .95 : 1.2, r = v ? 2.2 : 3.0, w = 26, td = T.droite - 1.3, a = 96 + w * (t - td), q = Ph.tour(X, Y, r, a), l = (r - R) * .84; Dc.ciel('espace');
      Ph.astre('terre', X, Y, R, { rot: 1.4 + .04 * (t - s), jour: 150 }); Ph.chemin(X, Y, r, .8, { c: BLANC });
      const g = un(t, T.grav), k = un(t, T.vitesse), ac = un(t, T.centre) * (1 - un(t, T.centri - .2)), e = seg(t, td - .2, td + .3);
      if (e > 0) { const p = Ph.tour(X, Y, r, 96), d = r * rad(w) * (t - td); D.ligne([[p.x, p.y], [p.x + p.t[0] * 9, p.y + p.t[1] * 9]], '#ffe08a', .06, e, { tirets: 1 }); Ph.satellite(p.x + p.t[0] * d, p.y + p.t[1] * d, v ? 1.3 : 1.7, { rot: rad(6), al: e * .85 }); lab(_('sans gravité', 'without gravity'), v ? -3.4 : -8.6, p.y + (v ? .78 : .95), seg(t, T.droite - .5, T.droite), '#ffe08a', .5); }
      vq(q, v ? 1.45 : 1.9, { al: k }); Dc.droit(q.x, q.y, .34, a + 90, k * (1 - ac), '#ffffff'); Dc.vec(q.x, q.y, q.n[0] * l, q.n[1] * l, C.Fg, { al: g * (1 - .8 * ac), nom: ac > .5 ? '' : 'F~g~', cote: 1, ou: .74, size: .56 });
      if (ac > 0) { Dc.vec(q.x, q.y, q.n[0] * l, q.n[1] * l, C.a, { al: ac, nom: 'a', cote: 1, ou: .74, size: .56 }); D.ring(X, Y, .34 + .10 * Math.sin(t * 5), ac, '#ffe08a', .10); }
      Ph.satellite(q.x, q.y, v ? 1.3 : 1.7, { rot: rad(a - 90) });
      /* the free-body diagram turns with it */
      const x = v ? 0 : 4.6, y = v ? -3.15 : 0, W = v ? 9.6 : 8.6, H = v ? 4.7 : 7.2, f = seg(t, s + .2, s + .8), c = un(t, T.centri); Ph.dcl(x, y, W, H, [{ n: 'F~g~', a: a + 180, l: v ? 1.05 : 1.5, c: C.Fg, al: g }], { al: f, dx: v ? -2.4 : 0, dy: v ? -.3 : .3, titre: _('Diagramme de forces du satellite', 'Free-body diagram of the satellite'), size: .6 });
      const o = vu(t, T.grav + .3, T.centri - .3); if (v) lab(_('une seule|force', 'only one|force'), x + 2.4, y - .3, o, Dc.P.violet, .5); else lab(_('une seule force', 'only one force'), x, y - H / 2 + .85, o, Dc.P.violet, .5);
      Dc.eq([{ t: 'F~c~', c: C.F }, ' = ', { t: 'F~g~', c: C.Fg }], v ? x + 2.4 : x, v ? y + .2 : y - H / 2 + .95, .8, c); if (v) D.big(_('son rôle : tirer|vers le centre', 'its role: pulling|towards the centre'), x + 2.4, y - 1.15, .42, un(t, T.centri + .3), { w: 600, c: GREY });
    },

    3(t) {
      const v = D.v, s = SC[3].t0, b4 = dbt(3, 4), X = v ? 0 : -7.25, Y = v ? 3.1 : -.05, R = v ? .9 : 1.3, r = v ? 1.75 : 2.75, a = 58 + 17 * (t - s), q = Ph.tour(X, Y, r, a), fin = seg(t, b4 - .1, b4 + .5), z1 = v ? .52 : .56; Dc.ciel('espace');
      Ph.astre('terre', X, Y, R, { rot: 1.4 + .03 * (t - s), jour: 150 }); Ph.chemin(X, Y, r, .8, { c: BLANC }); D.ligne([[X, Y], [q.x, q.y]], '#ffe08a', .07, 1 - fin); Dc.mot('r', X - q.n[0] * (r + R) / 2 - q.t[0] * .42, Y - q.n[1] * (r + R) / 2 - q.t[1] * .42, z1, 1 - fin, { c: '#7a5a00' }); D.ball_([X, Y], .09, '#ffe08a', 1 - fin);
      D.ring(X, Y, R + .12, vu(t, T.terre - .3, b4), GOLD, .12); Dc.mot('M', X + q.t[0] * .55, Y + q.t[1] * .55, z1, 1 - fin, { c: INK });
      if (fin > 0) {                                                                                // a bolt of 20 g and the Station, 410 t: the same arrow
        const p = Ph.tour(X, Y, r, a - (v ? 100 : 60)), k = fin * un(t, T.boulon), l = v ? 1.0 : 1.35; vq(q, l, { al: fin, ou: .9, size: z1 }); vq(p, l, { al: k, ou: .9, size: z1 }); SAT.boulon(p.x, p.y, v ? .5 : .62, a * .06, k);
        for (const [m, e, d, al] of [['410 t', q, v ? .82 : 1.0, fin], ['20 g', p, v ? .62 : .72, k]]) Dc.mot(m, e.x - e.n[0] * d - Math.abs(e.n[0]) * e.n[0] * .35, e.y - e.n[1] * d, .46, al, { c: INK });
      }
      if (fin < 1) Ph.satellite(q.x, q.y, v ? 1.0 : 1.35, { rot: rad(a - 90), al: 1 - fin }); if (fin > 0) Ph.station(q.x, q.y, v ? 1.4 : 1.9, { rot: rad(a - 90), al: fin }); if (fin < 1) Dc.mot('m', q.x - q.n[0] * .6, q.y - q.n[1] * .6, z1, 1 - fin, { c: INK });
      /* the derivation: what cancels turns red, then fades */
      const m = seg(t, T.m - .2, T.m + .2), m2 = seg(t, T.m + .5, T.m + 1.1), r1 = seg(t, T.r - .2, T.r + .2), r2 = seg(t, T.r + .5, T.r + 1.1), rouge = '#d8322a', M = { t: 'm', c: m > .5 ? rouge : INK, al: 1 - .86 * m2 }, x = v ? 0 : 3.35, y = v ? -2.65 : 0, W = v ? 10.8 : 12.6, H = v ? 6.0 : 7.9, z = v ? .47 : .62;
      Ph.feuille(x, y, W, H, [
        [[{ t: 'F~g~', c: C.Fg, al: un(t, T.g) }, { t: ' = ', al: un(t, T.g) }, { f: ['GMm', 'r²'], al: un(t, T.g) }, v ? '     ' : '          ', { t: 'F~c~', c: C.F, al: un(t, T.c) }, { t: ' = ', al: un(t, T.c) }, { f: ['mv²', 'r'], al: un(t, T.c) }], 1],
        [[{ f: [['GM', M], ['r', { t: '²', c: r1 > .5 ? rouge : INK, al: 1 - .86 * r2 }]] }, '  =  ', { f: [[M, 'v²'], { t: 'r', c: r1 > .5 ? rouge : INK, al: 1 - .86 * r2 }] }], un(t, T.egal)],
        [[{ f: ['GM', 'r'] }, '  =  v²'], seg(t, T.r + .9, T.r + 1.4)],
        [[{ b: ['v = ', { r: { f: ['GM', 'r'] } }], c: Dc.P.or }], un(t, T.v)]], { size: z, e: v ? .26 : .34 });
    },

    4(t) {
      const v = D.v, s = SC[4].t0, b3 = dbt(4, 3), A = scene(t, s - 1, b3), B = scene(t, b3); if (A > 0) Dc.ciel('espace');
      if (A > 0) {                                                                                  // to scale: 400 km beside 6 380 km
        const k0 = seg(t, T.centre4 + .2, T.centre4 + 1.0), R = v ? L(3.0, 1.9, k0) : L(3.3, 2.95, k0), X = v ? 0 : L(0, -7.0, k0), Y = v ? L(.6, 3.25, k0) : L(-.1, -.25, k0), k = R / 6.38, r = 6.78 * k, a = v ? 32 : 40, u = Ph.pol(0, 0, 1, a), P = d => [X + u[0] * d, Y + u[1] * d], h = un(t, T.h4), rt = un(t, T.rt), q = un(t, T.r4), n = [-u[1], u[0]], dec = (d, e) => [P(d)[0] + n[0] * e, P(d)[1] + n[1] * e];
        D.groupe(A, () => {
          Ph.astre('terre', X, Y, R, { rot: 1.35, jour: 150 }); Ph.chemin(X, Y, r, .9, { c: BLANC });
          D.ligne([[X, Y], P(r)], '#ffffff', .15, q); D.ligne([[X, Y], P(r)], '#1b1633', .07, q); D.ball_([X, Y], .13, '#ffffff', q); D.ball_([X, Y], .08, INK, q); D.ring(X, Y, .32 + .08 * Math.sin(t * 5), vu(t, T.centre4 - .2, dbt(4, 1) + .2), GOLD, .1); Dc.mot('r', ...dec(R * .5, .42), .62, q * (1 - rt), { c: INK });
          D.ligne([[X, Y], P(R)], C.d, .12, rt); Dc.mot(_('6 380 km', '6,380 km'), ...dec(R * .44, v ? .52 : .66), v ? .42 : .46, rt, { c: C.d }); D.ligne([P(R), P(r)], '#e86400', .16, h); D.nom('400 km', X + (v ? 3.9 : 3.1), Y + (v ? 1.9 : 3.5), P((R + r) / 2), { al: h, size: .48, bg: Dc.P.orange });
          Ph.station(...P(r), v ? .9 : 1.2, { rot: rad(a - 90) }); lab(_('dessin à l’échelle', 'drawn to scale'), v ? -3.9 : X, v ? Y - 1.9 : -3.8, vu(t, dbt(4, 1), T.calc), '#ffffff', .42);
        });
        const x = v ? 0 : 3.75, y = v ? -2.55 : 0, W = v ? 10.8 : 12.2, H = v ? 5.9 : 7.4, z = v ? .46 : .65, c = un(t, T.calc), en = LG === 'en', pt = q => en ? q.replace(/,/g, '.') : q;
        Ph.feuille(x, y, W, H, [
          [['r = ', { t: _('rayon de la Terre', 'radius of the Earth'), c: C.d }, ' + ', { t: 'altitude', c: '#c25400' }], A * un(t, T.centre4 + .5), z * .92],
          [['r = ', { t: _('6 380 km', '6,380 km'), c: C.d, al: rt }, { t: ' + ', al: h }, { t: '400 km', c: '#c25400', al: h }], A * rt],
          [['r = ', { t: _('6 780 km', '6,780 km') }, { t: ' = ' + pt('6,78 × 10⁶ m'), al: seg(t, dbt(4, 2) + .1, dbt(4, 2) + .6) }], A * seg(t, T.h4 + .9, T.h4 + 1.4)],
          [['v = ', { r: { f: ['GM', 'r'] } }, ' = ', { r: { f: [pt('6,67 × 10⁻¹¹ × 5,97 × 10²⁴'), pt('6,78 × 10⁶')] } }], A * c, z * .92, .1],
          [[{ b: pt('v = 7,66 × 10³ m/s') + (en ? ' = 7.7 km/s' : ' = 7,7 km/s'), c: Dc.P.bleu }], A * un(t, T.v4), z, .1]], { al: A * seg(t, T.centre4 + .3, T.centre4 + .9), size: z, e: v ? .26 : .32 });
      }
      if (B > 0) {                                                                                  // Toronto to Montréal
        const y = v ? -3.0 : -2.55, a = v ? -3.9 : -7.6, b = v ? 3.7 : 7.4, k = lin(t, T.to - .1, T.mtl + .5), H = v ? 2.3 : 2.35, X = L(a, b, k); Dc.ciel('soir', B, { y }); D.groupe(B, () => {
          Dc.collines(y, 1.0, 1, { c: '#8fae9c', c2: '#7d9f88' }); Dc.sol(y, 'herbe'); Dc.tourCN(a, y, v ? .0062 : .0066); for (const [d, w, h] of [[-1.35, 16, 34], [-.75, 14, 46], [.85, 15, 40], [1.4, 14, 28]]) Dc.immeuble(a + d * (v ? .8 : 1), y, .034, { w, h, c: '#8fa3bf' });
          D.ligne([[b - 1.9, y], [b - 1.2, y + .62], [b - .4, y + 1.05], [b + .5, y + .98], [b + 1.25, y + .55], [b + 1.9, y]], '#4d8a55', 0, 1, { ferme: 1, plein: '#4d8a55' }); D.ligne([[b - .05, y + 1.0], [b - .05, y + 1.55]], '#eef1f6', .06, 1); D.ligne([[b - .2, y + 1.38], [b + .1, y + 1.38]], '#eef1f6', .06, 1); for (const [d, w, h] of [[-1.1, 14, 26], [-.45, 15, 34], [.25, 16, 30], [.95, 14, 38]]) Dc.immeuble(b + d * (v ? .85 : 1), y, .024, { w, h, c: '#b99a86' });
        });
        lab('Toronto', a, y - .75, B * un(t, T.to), '#ffffff', .52); lab('Montréal', b, y - .75, B * un(t, T.mtl), '#ffffff', .52); Dc.cote(a + 1.3, y - .75, b - 1.4, y - .75, _('environ 500 km', 'about 500 km'), B, { c: '#ffffff', cote: -1, size: .46, mot: { c: INK } }); D.ligne([[a, H], [X, H]], '#ffffff', .06, B * .8, { tirets: 1 }); Ph.station(X, H, v ? 1.9 : 2.3, { al: B }); Dc.chrono(v ? 0 : 0, v ? 4.35 : 0, v ? .62 : .72, 66 * k, B, { dec: 0, tour: 60 });
      }
    },

    5(t) {
      const v = D.v, s = SC[5].t0, b1 = dbt(5, 1), b2 = dbt(5, 2), A = scene(t, s - 1, b2), B = scene(t, b2), en = LG === 'en', pt = q => en ? q.replace(/,/g, '.') : q; Dc.ciel('espace');
      if (A > 0) {
        const k0 = seg(t, T.circ - .9, T.circ - .1), X = v ? 0 : L(0, -5.9, k0), Y = v ? L(.8, 2.65, k0) : L(0, .1, k0), R = v ? L(2.7, 2.0, k0) : L(2.9, 2.65, k0), r = R * 1.0627, t0 = T.circ - .9, tour = 5.2, a0 = v ? 90 : 90, a = a0 + 360 * (t - t0) / tour, k = cl((t - t0) / tour), z = v ? 1.2 : 1.5; Ph.astre('soleil', v ? -6.3 : -12.0, v ? 5.4 : 3.6, v ? 1.0 : 1.25, { al: A });
        D.groupe(A, () => { Ph.astre('terre', X, Y, R, { rot: 1.35 + .03 * (t - s), jour: 152 }); Ph.chemin(X, Y, r, .8, { c: BLANC }); if (k > 0) Ph.chemin(X, Y, r, 1, { c: '#ffd35c', plein: 1, w: .12, de: a0, a: a0 + 360 * k }); station(X, Y, r, t < t0 ? a0 : a, z); });
        const W = v ? 10.8 : 11.6, H = v ? 4.1 : 5.7, x = v ? 0 : 4.55, y = v ? -1.75 : .95, Z = v ? .46 : .64, c = seg(t, b1 - .1, b1 + .4);
        Ph.feuille(x, y, W, H, [
          [[{ t: _('un tour', 'one lap') + ' = ', w: 600 }, { t: '2πr', c: '#a87600' }], un(t, T.circ)],
          [['T = ', { f: [{ t: '2πr', c: '#a87600' }, { t: 'v', c: C.v }] }, { t: ' = ', al: c }, { f: [pt('2π × 6,78 × 10⁶ m'), pt('7,66 × 10³ m/s')], al: c }], un(t, T.periode)],
          [[{ b: ['T = ', _('5 560 s', '5,560 s'), ' = 93 min'], c: Dc.P.orange }], un(t, T.min)]], { al: A * seg(t, T.circ - .3, T.circ + .2), size: Z, e: v ? .26 : .34 });
        const e = seg(t, T.lever - .7, T.lever - .2) * A; if (e > 0) { const w = v ? .62 : .70, y1 = v ? -4.35 : -2.6; for (let i = 0; i < 15; i++) { const q = seg(t, T.lever - .6 + i * .13, T.lever - .3 + i * .13), px = x + (i - 7) * w; D.ball_([px, y1], .30 * pop(q), 'rgba(255,190,60,.35)', e * q); D.ball('#ffc23a', px, y1, Math.max(.001, .20 * pop(q)), e * q); } lab(_('15 ou 16 levers de Soleil en 24 h', '15 or 16 sunrises in 24 h'), x, y1 - (v ? .8 : .88), A * un(t, T.lever + .2), '#ffffff', v ? .44 : .48); }
      }
      if (B > 0) {                                                                                  // three orbits to scale, each at its own speed
        const X = v ? 0 : -5.95, Y = v ? 2.05 : 0, R = v ? .52 : .60, u = t - b2, S = [['Station', 6.78, 92.65 / 60, 7.66, '#ffd35c'], ['GPS', 26.6, 12, 3.87, '#6fe0a8'], [_('géostationnaire', 'geostationary'), 42.2, 23.94, 3.07, '#ff9fb8']]; Ph.astre('terre', X, Y, R, { al: B, pole: 1, rot: u * 2 * Math.PI / 17, jour: 150 });
        S.forEach(([, q0, T_, vv, c], i) => { const q = q0 / 6.38 * R, a = [20, 150, 250][i] + 360 / (17 * T_ / 23.94) * u; Ph.chemin(X, Y, q, B * .9, { c, w: .05 }); const p = Ph.tour(X, Y, q, a); vq(p, vv * (v ? .19 : .21), { al: B, nom: '', w: .12, c: '#5f8dff' }); if (i) Ph.satellite(p.x, p.y, v ? .72 : .85, { rot: rad(a - 90), al: B }); else D.ball('#ffd35c', p.x, p.y, .12, B); });
        const n = un(t, T.r3), x = v ? 0 : 4.7, y = v ? -3.75 : 0, W = v ? [3.8, 2.0, 1.9, 2.5] : [4.0, 2.2, 2.0, 2.9]; Ph.tableau(x, y, W, [['', 'r|(10⁶ m)', 'T', 'r³/T²|(10¹³ m³/s²)'], ['Station', pt('6,78'), '93 min', pt('1,01')], ['GPS', pt('26,6'), pt('12,0 h'), pt('1,01')], [S[2][0], pt('42,2'), pt('23,9 h'), pt('1,01')]], { al: B * seg(t, T.long - .6, T.long), size: v ? .42 : .48, h: v ? .74 : 1.0, tete: v ? 1.05 : 1.4, puces: S.map(q => q[4]), col: j => j === 3 ? n : j === 2 ? un(t, T.long + .3) : 1 });
      }
    },

    6(t) {
      const v = D.v, s = SC[6].t0, b2 = dbt(6, 2), b3 = dbt(6, 3), A = scene(t, s - 1, b2), B = scene(t, b2, b3), E = scene(t, b3), en = LG === 'en';
      if (A > 0 || E > 0) Dc.ciel('espace');
      if (A > 0) {                                                                                  // from above the North Pole, to scale
        const X = v ? 0 : -4.9, Y = v ? 1.05 : 0, R = v ? .68 : .60, r = R * 6.61, a = 28 + 20 * (t - s), G = Ph.pol(X, Y, R, a), q = Ph.tour(X, Y, r, a), k = un(t, T.point);
        D.groupe(A, () => {
          Ph.chemin(X, Y, r, .8, { c: BLANC }); if (k > 0) { const e = [q.t[0] * .10, q.t[1] * .10], m = .30; D.ligne([[q.x, q.y], [G[0] + q.t[0] * m, G[1] + q.t[1] * m], [G[0] - q.t[0] * m, G[1] - q.t[1] * m]], '#ffe08a', 0, k * .35, { ferme: 1, plein: '#ffe08a' }); }
          Ph.astre('terre', X, Y, R, { pole: 1, rot: rad(a + 170), jour: 150 }); D.ball('#e23b2e', ...G, .14, Math.max(k, un(t, T.jour)));
          const h = vu(t, T.h6 - .3, T.eq - .3); if (h > 0) { Dc.cote(...Ph.pol(X, Y, R + .05, a), ...Ph.pol(X, Y, r - .4, a), '', h, { c: '#ffe08a', w: .07 }); const p = Ph.pol(X, Y, (r + R) / 2, a); lab(_('35 800 km', '35,800 km'), p[0], p[1], h, Dc.P.or, .46); }
          Ph.satellite(q.x, q.y, v ? 1.2 : 1.45, { rot: rad(a - 90) }); if (k > .5) { const p = Ph.pol(X, Y, R + .1, a + 180); lab(_('toujours au-dessus|du même point', 'always above|the same point'), v ? X : X, v ? Y - 1.75 : Y - 1.75, k, '#ffffff', .44); }
        });
        /* two dials: the Earth and the satellite make one turn together */
        const f = un(t, T.jour - .4) * A, x = v ? 0 : 5.0, y = v ? -4.55 : .3; if (f > 0) { const W = v ? 9.8 : 8.6, H = v ? 2.3 : 5.0; D.carte(x, y, W, H, f); const tour = mod((t - s) * 20 + 28 - 90, 360) / 360, cad = (cx, cy, c, n) => { D.ball_([cx, cy], .78 * (v ? .78 : 1), '#e8ecf4', f); const rr = .78 * (v ? .78 : 1), P = [[cx, cy]]; for (let i = 0; i <= 30; i++) { const b = Math.PI / 2 + tour * 2 * Math.PI * i / 30; P.push([cx + rr * Math.cos(b), cy + rr * Math.sin(b)]); } D.ligne(P, c, 0, f, { ferme: 1, plein: c }); D.ring(cx, cy, rr, f, c, .06); D.big(n, cx, cy - rr - .42, .44, f, { w: 650 }); }; cad(x - (v ? 3.2 : 1.9), y + (v ? .28 : .75), '#7fb0ff', _('la Terre', 'the Earth')); cad(x + (v ? 3.2 : 1.9), y + (v ? .28 : .75), '#ffcf5c', _('le satellite', 'the satellite')); D.big(_('un tour', 'one lap') + (v ? '' : _(' : ', ': ') + '23 h 56 min'), x, v ? y - .5 : y - 1.65, v ? .40 : .60, f, v ? { c: GREY, w: 600 } : { w: 750 }); if (v) D.big('23 h 56 min', x, y + .15, .52, f, { w: 750 }); }
        lab(_('vu d’au-dessus du pôle Nord', 'seen from above the North Pole'), v ? 0 : 5.0, v ? 5.4 : -3.3, A * vu(t, s, v ? T.jour - .3 : T.point), '#ffffff', .42);
      }
      if (B > 0) {                                                                                  // from the ground: the Sun crosses the sky, the satellite does not move
        const u = cl((t - b2) / (b3 - b2 + .3)), h = mod(.30 + u * 1.15, 1), jour = cl(.5 + 1.6 * Math.sin((h - .25) * 2 * Math.PI)), y = v ? -3.6 : -2.7, S = v ? [2.5, 3.4] : [4.6, 2.75], M = v ? [-2.5, y] : [-6.2, y], z = v ? .40 : .44, sx = v ? 6.6 : 12.5, a = Math.PI * (1 - (h - .25) * 2), O = [M[0] + 4.2 * z * .55, y + 6 * z * .47];
        D.groupe(B, () => {
          Dc.ciel('nuit', 1, { y }); Dc.ciel('jour', jour, { y }); if (h > .23 && h < .77) { const p = [Math.cos(a) * sx * .95, y + Math.sin(a) * (v ? 7.2 : 6.0)]; D.pic('halo', p[0], p[1], 3.2, .8); D.ball('#ffc23a', p[0], p[1], .55); }
          Dc.collines(y, 1.0, 1, { c: melange('#33506b', '#b9d9b0', jour), c2: melange('#2b465c', '#a2cb95', jour) }); Dc.sol(y, 'herbe'); if (jour < .98) D.plaque(0, y - 4, 40, 8, '#101a44', .45 * (1 - jour), .01); Dc.maison(M[0], y, z, { nuit: jour < .5 });
          const an = un(t, T.antenne), d = Math.atan2(S[1] - O[1], S[0] - O[0]); SAT.antenne(O[0], O[1] - .12, v ? 1.15 : 1.3, d); for (let i = 0; i < 5; i++) { const k = mod((t - b2) * .35 + i / 5, 1), p = mix(S, [O[0] + Math.cos(d) * .7, O[1] + .55 + Math.sin(d) * .5], k); const w = .30 + .1 * k; D.ligne([-.5, -.25, 0, .25, .5].map(e => [p[0] - Math.cos(d + e) * w * 1.6 + Math.cos(d) * w, p[1] - Math.sin(d + e) * w * 1.6 + Math.sin(d) * w]), jour > .5 ? '#1f55e0' : '#9fc0ff', .06, an * Math.sin(Math.PI * k)); }
          Ph.satellite(S[0], S[1], v ? 1.5 : 1.8, { rot: d + Math.PI / 2 + Math.PI });
        });
        lab(_('géostationnaire', 'geostationary'), S[0] + (v ? 0 : 3.5), S[1] + (v ? 1.05 : .1), B * un(t, T.geo), '#ffe08a', .54); lab(_('antenne fixe', 'fixed antenna'), O[0] + (v ? 2.9 : 3.4), O[1] - (v ? .2 : .1), B * un(t, T.antenne), '#ffffff', .5); const su = B * un(t, b2 + .6), xs = v ? 2.9 : 6.4, ys = y - (v ? 1.2 : .8); lab(_('sud', 'south'), xs, ys, su, '#ffffff', .46); D.arrow(xs + 1.0, ys, xs + 2.3, ys, su, '#ffffff', .10);
      }
      if (E > 0) {
        const K = [T.tele, T.meteo, T.com], N = [_('télévision', 'television'), _('météo', 'weather'), _('communications', 'communications')], P = v ? [[-1.9, 1.35], [1.9, -1.75], [-1.9, -4.35]].map((p, i) => [[-2.75, .2], [2.75, .2], [0, -3.85]][i]) : [[-6.8, -1.1], [0, -1.1], [6.8, -1.1]], S = v ? [0, 4.2] : [0, 3.15]; Ph.satellite(...S, v ? 2.2 : 2.5, { al: E });
        P.forEach((p, i) => { const k = E * un(t, K[i] - .1), w = v ? 5.0 : 5.9, h = v ? 3.5 : 4.0; if (k < .01) return; const d = [p[0], p[1] + h / 2 + .15]; D.ligne([[S[0], S[1] - .6], d], '#ffe08a', .05, k * .8, { tirets: 1 }); D.carte(p[0], p[1], w, h, k); D.groupe(k, () => {
          const y = p[1] + .35; if (i === 0) { D.plaque(p[0], y, 3.5, 2.15, '#23222e', 1, .16); D.coupe(() => D.rr(D.X(p[0] - 1.62), D.Y(y + .96), 3.24 * D.u, 1.92 * D.u, .1 * D.u), () => D.monde(p[0], y, 1, () => { D.plaque(0, .4, 4, 2.2, '#bfe0ff', 1, 0); D.plaque(0, -.75, 4, 1.4, '#f2f8ff', 1, 0); D.ligne([[-1.7, -.12], [1.7, -.12]], '#d8322a', .07, 1); const q = Math.sin(t * 1.6); Dc.perso(-.45 + .5 * q, -.86, .78, { pose: 'patine', p: t * .5, patins: 1, haut: '#d8322a', coiffure: 'casque', cheveux: '#d8322a', ombre: 0 }); D.ball_([.35 + .55 * q, -.82], .06, INK, 1); })); D.ligne([[p[0] - .5, y - 1.28], [p[0] + .5, y - 1.28]], '#23222e', .13, 1); }
          if (i === 1) { D.coupe(() => D.rr(D.X(p[0] - 1.75), D.Y(y + 1.1), 3.5 * D.u, 2.2 * D.u, .16 * D.u), () => { D.plaque(p[0], y, 4, 2.6, '#0b1030', 1, 0); Ph.astre('terre', p[0], y - .5, 1.75, { rot: 1.4, jour: 110, incline: -.6 }); SAT.cyclone(p[0] - .35, y - .05, .78, t * .35); for (const [c, d, z] of [[.75, .62, .16], [.98, .66, .22], [1.25, .60, .15], [.72, -.62, .13], [.92, -.58, .19], [-1.25, .7, .16], [-1.05, .74, .20]]) D.ball_([p[0] + c, y + d], z, '#ffffff', .8); }); }
          if (i === 2) { Dc.telephone(p[0] - .95, y + .02, 2.3, (w, h) => { D.plaque(0, 0, w, h, '#dfeaff', 1, 0); D.plaque(-.12, .55, .62, .26, '#ffffff', 1, .08); D.plaque(.1, .15, .66, .26, '#1f55e0', 1, .08); D.plaque(-.1, -.25, .6, .26, '#ffffff', 1, .08); }); Dc.maison(p[0] + 1.0, y - 1.05, .20, { c: '#dbe7f5', toit: '#1f6fd6' }); SAT.antenne(p[0] + 1.55, y - .1, .62, 2.1); }
        }); D.big(N[i], p[0], p[1] - h / 2 + .42, .46, k, { w: 700 }); });
      }
    },

    7(t) {
      const v = D.v, s = SC[7].t0, b1 = dbt(7, 1), b2 = dbt(7, 2), b3 = dbt(7, 3), A = scene(t, s - 1, b1), B = scene(t, b1, b3), E = scene(t, b3); if (E < 1) Dc.ciel('espace');
      if (A > 0) {                                                                                  // the same kilogram on the ground and in the Station: 9.8 N and 8.7 N
        const y = v ? -3.4 : -2.3, a = v ? -2.9 : -4.6, b = v ? 2.9 : 4.6, k = .40 * (v ? 1 : 1.12), p = un(t, T.g7), q = un(t, T.pct), h = v ? 2.4 : 1.55, Yk = v ? 1.2 : 1.1;
        D.groupe(A, () => { Ph.astre('terre', a, v ? -9.4 : -9.0, v ? 6.4 : 6.6, { rot: 1.4, jour: 110 }); Dc.potence(a - 1.5, v ? -3.05 : -2.45, v ? 5.3 : 4.6, 1.5); Ph.station(b, Yk + (v ? 1.6 : 1.5), v ? 3.6 : 4.4, {}); D.ligne([[b, Yk + 1.2], [b, Yk + .25]], '#aab2c2', .05, 1); D.ligne([[a, Yk + 1.05], [a, Yk + .25]], '#aab2c2', .05, 1); for (const x of [a, b]) Dc.masse(x, Yk + .3, .95, { txt: '1 kg', size: .34 }); });
        const Y0 = Yk - 1.35; Dc.vec(a, Y0, 0, -9.8 * .27, C.Fg, { al: A, w: .19 }); Dc.vec(b, Y0, 0, -8.7 * .27, C.Fg, { al: A * p, w: .19, k: p }); lab(_('au sol : 9,8 N', 'on the ground: 9.8 N'), a + (v ? .3 : 2.5), v ? Y0 - 3.35 + .0 : Y0 - 1.2, A, Dc.P.violet, .5); lab(_('à 400 km : 8,7 N', 'at 400 km: 8.7 N'), b + (v ? 0 : 2.85), v ? Y0 - 3.35 : Y0 - 1.2, A * p, Dc.P.violet, .5); lab(_('89 % de la valeur au sol', '89% of the value on the ground'), v ? 0 : 5.6, v ? 5.0 : -3.35, A * q, '#ffe08a', .54);
      }
      if (B > 0) {                                                                                  // everything falls together
        const w = v ? 10.2 : 14.2, h = v ? 5.6 : 6.0, x = v ? 0 : -2.6, y = v ? .9 : .35, n = seg(t, b2 - .1, b2 + .5), fl = (i, a = .10) => a * Math.sin(t * .9 + i * 2.1), al = B;
        Ph.astre('terre', v ? 0 : -2.6, v ? -11.6 : -13.4, v ? 7.4 : 10.4, { rot: 1.4 + .02 * t, jour: 110, al }); SAT.cabine(x, y, w, h, al);
        D.groupe(al, () => { const X1 = x - w * .26, X2 = x + w * .10, z = v ? 1.75 : 2.0, yy = L(y - h * .30 + .55, y - h * .30 + .16, n); Dc.perso(X1, yy + fl(0), z, { qui: 2, pose: { t: 8, te: -4, b1: [62, 96], b2: [40, 80], j1: [30, -34], j2: [12, -40] }, ombre: 0, rot: .10 * Math.sin(t * .5) * (1 - n) }); Dc.perso(X2, y - h * .20 + fl(1), z, { qui: 3, sens: -1, pose: { t: 6, te: 0, b1: [96, 120], b2: [50, 88], j1: [46, -22], j2: [22, -30] }, ombre: 0, rot: -.35 + .06 * Math.sin(t * .6) }); D.ball('#d8322a', x - w * .075, y + h * .10 + fl(2, .08), .24); D.ligne([[x - w * .075, y + h * .10 + .24 + fl(2, .08)], [x - w * .075 + .08, y + h * .10 + .40 + fl(2, .08)]], '#5a3a22', .05, 1); });
        const g = un(t, T.tombent) * (1 - n); if (g > 0) { const l = v ? 1.2 : 1.35; Dc.vec(x - w * .26 - .8, y + .9, 0, -l, C.a, { al: al * g, nom: 'a', cote: -1 }); Dc.vec(x - w * .075 + .62, y + h * .10 + .3, 0, -l, C.a, { al: al * g, nom: 'a' }); Dc.vec(v ? x + w * .36 : x + w / 2 + 1.1, v ? y - h / 2 - .55 : y + .7, 0, -l, C.a, { al: al * g, nom: 'a' }); lab(_('même accélération', 'same acceleration'), v ? -1.2 : 8.4, v ? -4.35 : 1.8, al * g, Dc.P.orange, .5); }
        if (n > 0) { const xx = x - w * .26, y1 = y - h * .30; D.plaque(xx, y1 - .10, 1.9, .26, '#3a4056', al * n, .08); D.plaque(xx, y1 + .06, 1.7, .08, '#aab2c2', al * n, .04); Dc.ecran('0 N', xx, y1 - .72, al * un(t, T.pousse), .46); const q = un(t, T.normale); lab(_('force normale = 0', 'normal force = 0'), v ? 0 : 8.0, v ? -4.0 : .5, al * q, C.FN, .54); }
      }
      if (E > 0) {                                                                                  // a drop ride
        const y = v ? -4.2 : -3.1, X = v ? 1.2 : 2.6, H = v ? 8.6 : 6.7, t0 = T.manege - 2.2, k = t < t0 ? 0 : cl((t - t0) / 1.9), e = k < .8 ? (k / .8) ** 2 * .78 : .78 + .22 * (1 - (1 - (k - .8) / .2) ** 2) * .55, Y = y + H - 1.55 - e * (H - 3.2), z = v ? .95 : .95; Dc.ciel('jour', E, { y }); D.groupe(E, () => {
          Dc.nuage(v ? -3 : -7, v ? 3.8 : 2.6, 2.6, .9); Dc.nuage(v ? 4 : 8.2, v ? 2.2 : 1.4, 2.2, .9); Dc.collines(y, 1.1); Dc.sol(y, 'herbe'); D.plaque(X, y + H / 2, .62, H, '#c3202a', 1, .05); for (let i = 0; i < H / .62; i++) D.ligne([[X - .26, y + .1 + i * .62], [X + .26, y + .62 + i * .62]], '#ffb8b0', .05, .9); D.plaque(X, y + H, 1.7, .3, '#59607a', 1, .1); Dc.arbre(v ? -4.6 : -9.0, y, .30); Dc.arbre(v ? 4.9 : 9.2, y, .26, { c: '#4f9e58' });
          D.plaque(X, Y + .42, 4.3, .26, '#2f3448', 1, .08); for (const [d, q, se] of [[-1.35, 4, -1], [-.62 - .13, 0, -1], [.75, 5, 1], [1.45, 6, 1]]) { D.plaque(X + d - se * .10, Y + .98, .12, .95, '#3f63c8', 1, .05); Dc.perso(X + d, Y - .02, z * .92, { qui: q, sens: se, pose: { t: -2, te: 0, b1: [60, 170 - 60 * (1 - k)], b2: [50, 165 - 60 * (1 - k)], j1: [L(80, 62, k), L(-2, 14, k)], j2: [L(82, 60, k), L(0, 10, k)] }, ombre: 0, hanche: [0, .62] }); D.ligne([[X + d - .18, Y + .72], [X + d + .18, Y + .72]], '#ffb81c', .09, 1); }
        });
        lab(_('apesanteur', 'weightlessness'), v ? -2.9 : -4.6, v ? 1.4 : 1.0, E * un(t, T.ap), '#ffe08a', .62); const g = E * bump(t, t0 + .05, t0 + 1.7); if (g > .05) Dc.vec(X - 2.9 + (v ? .1 : 0), Y + 1.4, 0, -1.6, C.a, { al: Math.min(1, g * 2), nom: 'a = g', nu: 1, cote: -1 });
      }
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, b1 = dbt('bilan', 1), k0 = seg(t, T.cb - .7, T.cb + .1), X = v ? 0 : L(0, -5.4, k0), Y = v ? L(.6, 2.5, k0) : 0, R = v ? L(1.7, 1.2, k0) : 1.6, r = v ? L(3.4, 2.5, k0) : 3.2, a = 70 + 24 * (t - s), q = Ph.tour(X, Y, r, a), k = un(t, T.gb), c = un(t, T.cb), x = v ? 0 : 4.6, y = v ? -2.9 : .3, rb = un(t, T.rb), f = seg(t, T.cb - .2, T.cb + .3); Dc.ciel('espace');
      Ph.astre('terre', X, Y, R, { rot: 1.4 + .04 * (t - s), jour: 150 }); Ph.chemin(X, Y, r, .85, { c: BLANC }); vq(q, v ? 1.4 : 1.8); Dc.vec(q.x, q.y, q.n[0] * (r - R) * .84, q.n[1] * (r - R) * .84, c > .5 ? C.F : C.Fg, { al: k, nom: c > .5 ? 'F~c~' : 'F~g~', cote: 1, ou: .74 }); Ph.satellite(q.x, q.y, v ? 1.4 : 1.7, { rot: rad(a - 90) });
      D.carte(x, y, v ? 9.4 : 9.0, v ? 4.2 : 6.4, f); Dc.eq([{ t: 'F~g~', c: C.Fg }, ' = ', { t: 'F~c~', c: C.F }], x, y + (v ? 1.42 : 2.2), v ? .66 : .8, f * c);
      Dc.eq(['v = ', { r: { f: [['G', rb > .5 ? { t: 'M', c: C.d } : 'M'], rb > .5 ? { t: 'r', c: '#c25400' } : 'r'] } }], x, y + (v ? -.02 : .15), v ? .82 : 1.05, seg(t, b1 - .2, b1 + .3));
      for (const [m, d, c] of [[_('M : la planète', 'M: the planet'), -1, C.d], [_('r : du centre', 'r: from the centre'), 1, '#c25400']]) D.big(m, x + d * (v ? 2.2 : 2.1), y - (v ? 1.55 : 2.2), .44, rb, { c, w: 700 });
      lab(_('m ne compte pas', 'm does not matter'), x, v ? y - 2.5 : y - 3.75, un(t, T.mb), '#ffd0ca', .5);
    }
  };
}

/* the picture to label */
const PLANCHES = { schema: d => { const X = 0, Y = -.4, R = 1.9, r = 3.75, q = Ph.tour(X, Y, r, 50), a = Ph.pol(X, Y, R, 215), b = Ph.pol(X, Y, R, 165), c = Ph.pol(X, Y, r, 165), garde = D; D = d; try { d.plaque(0, 0, 14, 9, '#0d1233', 1, .3); Ph.astre('terre', X, Y, R, { rot: 1.4, jour: 140 }); Ph.chemin(X, Y, r, 1, { c: '#eaf0ff' }); d.ligne([[X, Y], a], '#ffffff', .12); d.ball_([X, Y], .11, '#ffffff', 1); Dc.cote(...b, ...c, '', 1, { c: '#ffe08a', w: .09 }); Dc.vec(q.x, q.y, q.t[0] * 1.9, q.t[1] * 1.9, Dc.C.v); Dc.vec(q.x, q.y, q.n[0] * 1.5, q.n[1] * 1.5, Dc.C.Fg); Ph.satellite(q.x, q.y, 1.7, { rot: Ph.rad(-40) }); } finally { D = garde; } } };
