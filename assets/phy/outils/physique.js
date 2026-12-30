/* The drawing tools of SPH4U, object Ph: force diagrams, sums of vectors, components, planets, orbits, things that fly in space.
   Loaded in every SPH4U lesson after ph3/outils/decor.js (object Dc: colours, numbers, formulas, vectors, graphs, people, vehicles, lab, simulations), and in any SPH3U lesson that asks for "phy/outils/physique".
   Everything works in units of the picture and depends on the time only. al = opacity. The strands have their own files: champs.js (D), lumiere.js (E), moderne.js (F). */

const Ph = {
  g: 9.8, G: 6.67e-11, c: 3.00e8, h: 6.63e-34, e: 1.60e-19, me: 9.11e-31, mp: 1.67e-27, k: 8.99e9,          // the values of the data sheet
  /* mass (kg), radius (m), distance to the body it turns around (m), its period (s): Ph.ASTRES.terre.M */
  ASTRES: { terre: { M: 5.97e24, R: 6.38e6, d: 1.496e11, T: 3.156e7 }, lune: { M: 7.35e22, R: 1.74e6, d: 3.84e8, T: 2.36e6 }, soleil: { M: 1.99e30, R: 6.96e8 }, mars: { M: 6.42e23, R: 3.39e6, d: 2.279e11, T: 5.936e7 }, jupiter: { M: 1.90e27, R: 6.99e7, d: 7.785e11, T: 3.743e8 }, mercure: { M: 3.30e23, R: 2.44e6, d: 5.79e10, T: 7.60e6 }, venus: { M: 4.87e24, R: 6.05e6, d: 1.082e11, T: 1.941e7 }, saturne: { M: 5.68e26, R: 5.82e7, d: 1.432e12, T: 9.29e8 } },
  rad: a => a * Math.PI / 180,
  /* the point at the distance r of (x, y), in the direction a (degrees, counterclockwise from the right) */
  pol: (x, y, r, a) => [x + r * Math.cos(a * Math.PI / 180), y + r * Math.sin(a * Math.PI / 180)],

  /* ================= forces =================
     Ph.forces(x, y, F, o): the forces on one object, as arrows from (x, y). F = [{ n: 'F~g~', a: -90, l: 2.4, c: Dc.C.Fg, v: '686 N', al: 1, k: 1 }, ...]: name, direction in degrees, length in units, colour, value (optional), opacity, part drawn.
     The name stands past the head of the arrow, or beside it with cote: 1 or -1. d: [dx, dy] moves the start of one arrow (friction starts under a block), t: 1 dashed. o.al, o.w = thickness, o.size, o.point = radius of the dot at the start */
  forces(x, y, F, o = {}) {
    const al = o.al ?? 1; if (al < .01) return; const z = o.size || .52;
    for (const f of F) {
      const a = Ph.rad(f.a), A = al * (f.al ?? 1), k = f.k ?? 1; if (A < .01 || f.l < .03 || k < .01) continue; const [u, w] = [Math.cos(a), Math.sin(a)], X = x + (f.d ? f.d[0] : 0), Y = y + (f.d ? f.d[1] : 0), m = (f.n || '') + (f.v ? (f.n ? ' = ' : '') + f.v : '');
      Dc.vec(X, Y, u * f.l, w * f.l, f.c, { al: A, k, w: f.w || o.w || .15, tirets: f.t }); if (!m || k < .5) continue; const px = Math.max(D.min * .92, z * D.u), W = Math.max(...m.split('|').map(q => D.width(q, px, 750))) / D.u / 2, H = px / D.u * .62 * m.split('|').length;
      const e = f.cote ? null : f.l * k + .16 + Math.abs(u) * W + Math.abs(w) * H, r = f.cote ? .18 + Math.abs(w) * W + Math.abs(u) * H : 0, [cx, cy] = f.cote ? [X + u * f.l * (f.ou ?? .62) - w * f.cote * r, Y + w * f.l * (f.ou ?? .62) + u * f.cote * r] : [X + u * e, Y + w * e];
      Dc.mot(m, cx + (f.dx || 0), cy + (f.dy || 0), z, A * seg(k, .5, 1), { c: f.c, fleche: f.n && !f.nu, w: 750 });
    }
    if (o.point !== 0) D.ball_([x, y], o.point || .13, INK, al);
  },
  /* a free-body diagram on its own white card of w x h units: a dot, the forces around it, a title at the top. o.dx, o.dy = where the dot is, from the middle; o.axes = [angle of x, name x, name y] */
  dcl(x, y, w, h, F, o = {}) {
    const al = o.al ?? 1; if (al < .01) return; D.carte(x, y, w, h, al); const X = x + (o.dx || 0), Y = y + (o.dy || 0);
    if (o.axes) Ph.axes(x + (o.ax ?? -w / 2 + .75), y + (o.ay ?? -h / 2 + .6), .9, ...o.axes, al);
    Ph.forces(X, Y, F, { ...o, al }); if (o.titre) D.big(o.titre, x, y + h / 2 - .42, .42, al, { w: 700, c: GREY, note: false });
  },
  /* two small axes: x in the direction a (degrees), y at a right angle to it */
  axes(x, y, l, a = 0, nx = 'x', ny = 'y', al = 1, c = '#59607a') { if (al < .01) return; for (const [q, n] of [[a, nx], [a + 90, ny]]) { const p = Ph.pol(x, y, l, q), t = Ph.pol(x, y, l + .36, q); D.arrow(x, y, ...p, al, c, .06); D.big(n, ...t, .40, al, { c, w: 650, note: false }); } },
  /* the vector (dx, dy) from (x, y) and its two components, dashed. o.nx, o.ny = their names, o.nom, o.kx, o.ky = parts drawn, o.coin = 1: both start at (x, y), with thin lines to the tip (0: end to end), o.angle = 'θ' with o.r = radius, o.ax = direction of the x axis (degrees, for a ramp), o.cx, o.cy = colours */
  composantes(x, y, dx, dy, c, o = {}) {
    const al = o.al ?? 1; if (al < .01) return; const a = Ph.rad(o.ax || 0), u = [Math.cos(a), Math.sin(a)], w = [-Math.sin(a), Math.cos(a)], px = dx * u[0] + dy * u[1], py = dx * w[0] + dy * w[1], X = [px * u[0], px * u[1]], Y = [py * w[0], py * w[1]], kx = o.kx ?? 1, ky = o.ky ?? 1, s = Math.sign(px * py) || 1, e = (o.w || .15) * .8;
    if (o.coin) { D.ligne([[x + X[0], y + X[1]], [x + dx, y + dy]], GREY, .045, al * Math.min(kx, ky), { tirets: 1 }); D.ligne([[x + Y[0], y + Y[1]], [x + dx, y + dy]], GREY, .045, al * Math.min(kx, ky), { tirets: 1 }); }
    if (kx > 0) Dc.vec(x, y, ...X, o.cx || c, { al, k: kx, tirets: 1, nom: o.nx, nu: 1, cote: -s, w: e, size: o.size }); if (ky > 0) Dc.vec(...(o.coin ? [x, y] : [x + X[0], y + X[1]]), ...Y, o.cy || c, { al, k: ky, tirets: 1, nom: o.ny, nu: 1, cote: o.coin ? s : -s, w: e, size: o.size });
    if (o.coin && o.cote == null) Ph.forces(x, y, [{ n: o.nom, v: o.val, a: Math.atan2(dy, dx) * 180 / Math.PI, l: Math.hypot(dx, dy), c }], { al: al * (o.alv ?? 1), w: o.w, size: o.size, point: 0 }); else Dc.vec(x, y, dx, dy, c, { al: al * (o.alv ?? 1), nom: o.nom, val: o.val, cote: o.cote ?? s, w: o.w, size: o.size });
    if (o.angle) { const a1 = Math.atan2(dy, dx) * 180 / Math.PI, a0 = (o.ax || 0) + (px < 0 ? 180 : 0); let d = a1 - a0; d -= 360 * Math.round(d / 360); Dc.angle(x, y, o.r || .9, a0, a0 + d, o.angle, al, { size: o.size ? o.size * .95 : .5 }); }
  },
  /* vectors placed one after the other, then their sum. V = [{ d: [dx, dy], c, n }, ...], o.k = how many are drawn (2.5 = two and a half), o.ks = part of the sum drawn, o.c = its colour, o.nom = its name. Gives back the end */
  somme(x, y, V, o = {}) {
    const al = o.al ?? 1, k = o.k ?? V.length; let p = [x, y]; V.forEach((v, i) => { const q = cl(k - i); if (q > 0) Dc.vec(...p, ...v.d, v.c, { al, k: q, nom: v.n, cote: v.cote, val: v.v, w: o.w, size: o.size, ou: v.ou, nu: v.nu }); p = [p[0] + v.d[0], p[1] + v.d[1]]; });
    const ks = o.ks ?? (k >= V.length ? 1 : 0); if (ks > 0) Dc.vec(x, y, p[0] - x, p[1] - y, o.c || Dc.C.F, { al, k: ks, nom: o.nom, val: o.val, cote: o.cote ?? -1, w: (o.w || .15) * 1.25, size: o.size, ou: o.ou, nu: o.nu }); return p;
  },
  /* a wall or a ground with hatching: from a to b, the solid side is on the right of the way from a to b (o.cote = -1: on the left) */
  hachures(a, b, al = 1, o = {}) { if (al < .01) return; const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], s = o.cote || 1, n = [u[1] * s, -u[0] * s], e = o.e || .32, c = o.c || '#59607a'; for (let d = .2; d < l; d += .30) D.ligne([[a[0] + u[0] * d, a[1] + u[1] * d], [a[0] + u[0] * (d - .2) + n[0] * e, a[1] + u[1] * (d - .2) + n[1] * e]], c, .035, al * .7); D.ligne([a, b], c, .08, al); },

  /* ================= circles and orbits =================
     the path: a thin dashed circle (o.ry: an ellipse, o.rot: turned, o.c, o.w, o.plein = 1 no dashes, o.de and o.a = only from one angle to another, o.fleche) */
  chemin(x, y, r, al = 1, o = {}) { if (al < .01) return; const P = [], c = Math.cos(o.rot || 0), s = Math.sin(o.rot || 0), ry = o.ry || r, a0 = Ph.rad(o.de ?? 0), a1 = Ph.rad(o.a ?? 360); for (let i = 0; i <= 120; i++) { const a = L(a0, a1, i / 120), p = r * Math.cos(a), q = ry * Math.sin(a); P.push([x + p * c - q * s, y + p * s + q * c]); } D.ligne(P, o.c || GREY, o.w || .055, al, { tirets: !o.plein, fleche: o.fleche }); },
  /* a turn: the place at the angle a (degrees) on the circle, t = direction of the speed (tangent), n = towards the centre. sens = -1: clockwise */
  tour(x, y, r, a, sens = 1) { const q = Ph.rad(a); return { x: x + r * Math.cos(q), y: y + r * Math.sin(q), t: [-Math.sin(q) * sens, Math.cos(q) * sens], n: [-Math.cos(q), -Math.sin(q)], a }; },

  /* a flight without air, launched sideways from (0, 1) with f times the speed of a circular orbit there: f = 1 a circle, under 1.414 an ellipse, above it leaves for good. sol = radius of the ground (the launch height is 1), tours = how long, in periods of the circle.
     Gives { P: places at equal times (clockwise), dt: the time between two, fin: 1 if it hits the ground, duree }. The same question is only worked out once */
  TIRS: new Map,
  tir(f, sol = 0, tours = 1) {
    const cle = [f.toFixed(4), sol.toFixed(4), tours].join('_'), vu = Ph.TIRS.get(cle); if (vu) return vu;
    const n = 2880, GM = 4 * Math.PI ** 2, h = 1 / n, P = [[0, 1]]; let x = 0, y = 1, u = 2 * Math.PI * f, w = 0, fin = 0, r3 = 1, duree = tours;
    for (let i = 1; i <= n * tours; i++) { u -= GM * x / r3 * h / 2; w -= GM * y / r3 * h / 2; x += u * h; y += w * h; r3 = (x * x + y * y) ** 1.5; u -= GM * x / r3 * h / 2; w -= GM * y / r3 * h / 2; const r = Math.hypot(x, y); if (sol && r < sol) { P.push([x / r * sol, y / r * sol]); fin = 1; duree = i * h; break; } if (i % 8 === 0) P.push([x, y]); }
    const Q = { P, dt: 8 * h, fin, duree }; if (Ph.TIRS.size > 400) Ph.TIRS.clear(); Ph.TIRS.set(cle, Q); return Q;
  },
  enVol(Q, t) { const i = cl(t / Q.dt, 0, Q.P.length - 1), a = Math.floor(i), b = Math.min(Q.P.length - 1, a + 1); return mix(Q.P[a], Q.P[b], i - a); },          // the place at the time t (in periods of the circle)
  /* draws that flight around (x, y), r = units for the launch height, until the time t: the path, and gives back the place [X, Y] */
  trace(Q, x, y, r, t, c, al = 1, o = {}) { const k = Math.floor(cl(t / Q.dt, 0, Q.P.length - 1)), e = Ph.enVol(Q, t), R = Q.P.slice(0, k + 1).concat([e]).map(([a, b]) => [x + a * r, y + b * r]); if (R.length > 1) D.ligne(R, c, o.w || .08, al, { tirets: o.tirets }); return R[R.length - 1]; },

  /* ================= writing =================
     a white sheet of w x h units where a calculation is written line by line: LI = [[formula (the pieces of Dc.eq), opacity, size, space added above], ...]. o.size = usual size, o.gauche = 1: lines start at the left, o.titre, o.e = space between two lines. The lines keep their place before they appear. Gives back the height of the middle of each line */
  haute(F) { return Array.isArray(F) ? Math.max(...F.map(q => Ph.haute(q))) : F && typeof F === 'object' ? F.f ? Ph.haute(F.f[0]) + Ph.haute(F.f[1]) : F.r ? Ph.haute(F.r) + .15 : F.b ? Ph.haute(F.b) + .3 : F.p ? Ph.haute(F.p) : 1.12 : 1.12; },
  feuille(x, y, w, h, LI, o = {}) {
    const al = o.al ?? 1, z = o.size || .6, e = o.e ?? .30; if (al < .01) return []; if (o.fond !== 0) D.carte(x, y, w, h, al, o.fond); const H = LI.map(([F, , s]) => Ph.haute(F) * (s || z)), T = H.reduce((a, b) => a + b, 0) + LI.reduce((a, q, i) => a + (i ? e : 0) + (q[3] || 0), 0); let Y = y + T / 2 - (o.titre ? .32 : 0);
    if (o.titre) D.big(o.titre, x, y + h / 2 - .45, .42, al, { c: GREY, w: 650, note: false });
    return LI.map(([F, a, s, plus], i) => { Y -= (i ? e : 0) + (plus || 0) + H[i] / 2; const m = Y; Y -= H[i] / 2; Dc.eq(F, o.gauche ? x - w / 2 + (o.marge || .55) : x, m, s || z, al * (a ?? 1), o.gauche ? { al: 'left' } : {}); return m; });
  },
  /* a small table: C = the widths of the columns, T = the rows of words (the first one is the heading; '|' = a second line), (x, y) = the middle. o.h = height of a row, o.tete = of the heading, o.size, o.vu(i) = opacity of the row i, o.col(j) = of the column j, o.fort = [row, colour]: a row on a pale plate, o.puces = [colour, ...]: a dot before each name */
  tableau(x, y, C, T, o = {}) {
    const al = o.al ?? 1, h = o.h || .82, h0 = o.tete || h, z = o.size || .44, W = C.reduce((a, b) => a + b, 0), H = h0 + (T.length - 1) * h, haut = i => y + H / 2 - (i ? h0 + (i - 1) * h : 0), d = o.puces ? .42 : 0; if (al < .01) return; D.carte(x, y, W + .5, H + .4, al); if (o.fort) D.plaque(x, haut(o.fort[0]) - h / 2, W + .1, h * .92, o.fort[1] || PALE.gold, al, .12);
    T.forEach((l, i) => { const a = al * (o.vu ? o.vu(i) : 1), Y = haut(i) - (i ? h : h0) / 2; let X = x - W / 2; l.forEach((q, j) => { const g = !j && !o.centre; D.big(q, g ? X + .1 + (i ? d : 0) : X + C[j] / 2, Y, i ? z : z * .88, a * (o.col ? o.col(j) : 1), { al: g ? 'left' : 'center', w: i ? (j ? 600 : 700) : 650, c: i ? INK : GREY }); X += C[j]; }); if (i && o.puces) D.ball(o.puces[i - 1], x - W / 2 + .2, Y, .13, a); if (i) D.ligne([[x - W / 2, haut(i)], [x + W / 2, haut(i)]], '#c9cedb', i === 1 ? .05 : .025, al); });
  },

  /* ================= planets =================
     At the top of film.js (and of activites.js): Ph.astres('terre', 'lune') loads the maps that the lesson needs: terre, lune, mars, jupiter, soleil. Then Ph.astre('terre', x, y, r, { rot: t * .1, jour: 150 }):
     r = radius in units, rot = how much it has turned (radians), jour = the side the light comes from (degrees), o.incline = tilt (radians), o.lum = 0 no night side, o.pole = 1 seen from above the North Pole. Without its map a planet is a plain ball */
  PLAIN: { terre: '#3b7fd4', lune: '#b9bcc6', mars: '#c96b3c', jupiter: '#d9b48a', soleil: '#ffc23a', saturne: '#e3c98f', venus: '#e8cf9a', mercure: '#9b948c', uranus: '#9fd9e0', neptune: '#3f63d8' },
  astres(...N) { for (const n of N) if (!IMG['carte_' + n]) charger({ ['carte_' + n]: `/phy/outils/astres/${n}.webp` }); },
  GLOBES: new Map,
  astre(n, x, y, r, o = {}) {
    const al = o.al ?? 1; if (al < .01) return; const im = IMG['carte_' + n], R = r * D.u, g = D.g, X = D.X(x), Y = D.Y(y), halo = (k, c) => { const q = g.createRadialGradient(X, Y, R * .95, X, Y, R * k); q.addColorStop(0, `rgba(${c},.6)`); q.addColorStop(1, `rgba(${c},0)`); g.globalAlpha = al; g.fillStyle = q; g.beginPath(); g.arc(X, Y, R * k, 0, 7); g.fill(); g.globalAlpha = 1; };
    if (o.ombre) D.shade(x, y, r, al * .8); if (n === 'soleil') halo(o.halo || 1.7, '255,190,60'); if (n === 'terre' && o.air !== 0) halo(1.10, '120,185,255');
    const c = im && im.naturalWidth && R > 5 ? Ph.globe(n, im, Math.min(330, Math.ceil(R * D.k)), o) : null; if (!c) { D.ball(Ph.PLAIN[n] || n, x, y, r, al); return; }
    g.save(); g.globalAlpha = al; g.translate(X, Y); if (o.incline) g.rotate(-o.incline); g.drawImage(c, -R - 1, -R - 1, 2 * R + 2, 2 * R + 2); g.restore(); g.globalAlpha = 1;
  },
  /* the map wrapped around a ball of N pixels of radius: one table of places for each size, read again for each rotation */
  /* the places on a globe drawn by Ph.astre(n, x, y, r, { rot, vue }) (vue = the latitude above which we stand, 0 to 90): surGlobe(x, y, r, { rot, vue })(lat, lon) gives { p: [x, y], z: > 0 when this place is in front, e, n, h: what one radius towards the east, the north and the sky looks like there } */
  surGlobe(x, y, r, o = {}) {
    const b = Ph.rad(o.pole ? 90 : o.vue || 0), cb = Math.cos(b), sb = Math.sin(b), E = (X, Y, Z) => [r * X, r * (Y * cb - Z * sb), Y * sb + Z * cb];
    return (lat, lon) => { const f = Ph.rad(lat), l = Ph.rad(lon) + (o.rot || 0), cf = Math.cos(f), sf = Math.sin(f), cL = Math.cos(l), sL = Math.sin(l), h = E(cf * sL, sf, cf * cL), n = E(-sf * sL, cf, -sf * cL), e = E(cL, 0, -sL); return { p: [x + h[0], y + h[1]], z: h[2], e: [e[0], e[1]], n: [n[0], n[1]], h: [h[0], h[1]] }; };
  },
  globe(n, im, N, o) {
    N = Math.max(8, Math.round(N / 6) * 6); const nuit = o.lum !== 0 && n !== 'soleil', j0 = Math.round((o.jour ?? 135) - (o.incline || 0) * 57.3), vu = o.pole ? 90 : Math.round(o.vue || 0), cle = n[0] + N + (vu ? 'v' + vu : '') + (nuit ? '_' + j0 : ''), M = Ph.GLOBES; let T = M.get(n);
    if (!T) { try { const w = im.naturalWidth, h = im.naturalHeight, c = document.createElement('canvas'); c.width = w; c.height = h; const q = c.getContext('2d', { willReadFrequently: true }); q.drawImage(im, 0, 0); T = { w, h, d: q.getImageData(0, 0, w, h).data, c: {} }; } catch (e) { T = { non: 1 }; } M.set(n, T); } if (T.non) return null;
    const S = 2 * N + 2; let P = M.get('_' + cle);
    if (!P) {
      const U = new Float32Array(S * S), V = new Float32Array(S * S), B = new Float32Array(S * S), A = new Uint8Array(S * S), j = Ph.rad(j0), lx = Math.cos(j) * .82, ly = Math.sin(j) * .82, lz = .57, cb = Math.cos(Ph.rad(vu)), sb = Math.sin(Ph.rad(vu));
      for (let b = 0; b < S; b++) for (let a = 0; a < S; a++) { const X = (a + .5 - S / 2) / N, Y = -(b + .5 - S / 2) / N, q = X * X + Y * Y, i = b * S + a; if (q > 1.03) continue; const Z = Math.sqrt(Math.max(0, 1 - q)); A[i] = 255 * cl((1.004 - Math.sqrt(q)) * N); const lon = Math.atan2(X, Z * cb - Y * sb), lat = Math.asin(cl(Y * cb + Z * sb, -1, 1)); U[i] = lon / (2 * Math.PI) + .5; V[i] = .5 - lat / Math.PI; B[i] = n === 'soleil' ? .74 + .34 * Z : nuit ? .16 + 1.04 * cl((X * lx + Y * ly + Z * lz + .12) / 1.12) ** .85 : .80 + .26 * Z; }
      P = { U, V, B, A }; let nb = 0; for (const k of M.keys()) if (k[0] === '_') nb++; if (nb > 24) for (const k of [...M.keys()]) if (k[0] === '_') M.delete(k); M.set('_' + cle, P);
    }
    let C = T.c[S]; if (!C) { if (Object.keys(T.c).length > 12) T.c = {}; C = T.c[S] = document.createElement('canvas'); C.width = C.height = S; } const tour = mod((o.rot || 0) / (2 * Math.PI), 1), voulu = cle + tour.toFixed(4); if (C.fait === voulu) return C; C.fait = voulu;
    const q = C.getContext('2d'), I = q.createImageData(S, S), d = I.data, { w, h, d: e } = T;
    for (let i = 0; i < S * S; i++) { if (!P.A[i]) continue; let u = (P.U[i] - tour + 1) % 1 * w - .5; const v = P.V[i] * h - .5; if (u < 0) u += w; const v0 = Math.max(0, Math.min(h - 1, v | 0)), v1 = Math.min(h - 1, v0 + 1), u0 = Math.min(w - 1, u | 0), u1 = (u0 + 1) % w, fu = u - u0, fv = cl(v - v0), a = (v0 * w + u0) * 4, b = (v0 * w + u1) * 4, c = (v1 * w + u0) * 4, f = (v1 * w + u1) * 4, s = P.B[i]; for (let k = 0; k < 3; k++) d[i * 4 + k] = Math.min(255, ((e[a + k] * (1 - fu) + e[b + k] * fu) * (1 - fv) + (e[c + k] * (1 - fu) + e[f + k] * fu) * fv) * s); d[i * 4 + 3] = P.A[i]; }
    q.putImageData(I, 0, 0); return C;
  },
  /* a sky full of stars that does not move */
  etoiles(n = 90, al = 1) { const g = D.g; for (let i = 0; i < n; i++) { g.globalAlpha = al * (.3 + .6 * hasard(i + 40)); g.fillStyle = hasard(i + 9) > .8 ? '#ffe2b0' : '#fff'; g.beginPath(); g.arc(hasard(i) * D.W, hasard(i + 200) * D.H, .5 + 1.2 * hasard(i + 77) ** 3, 0, 7); g.fill(); } g.globalAlpha = 1; },

  /* ================= things that fly in space =================
     a satellite with its two solar panels: z = its width */
  satellite(x, y, z, o = {}) { Dc.plume(x, y, z, o, (g, p) => { for (const s of [-1, 1]) { p(`M${s * .14} -.02 H${s * .2} V.02 H${s * .14} Z`, '#8a93a8'); p(`M${s * .19} -.10 H${s * .5} V.10 H${s * .19} Z`, ['#3f63c8', '#1f3686', .1, -.1], '#c9d3ea', .012); for (let i = 1; i < 4; i++) p(`M${s * (.19 + .0775 * i)} -.10 V.10`, null, '#7f98dc', .006); p(`M${s * .19} 0 H${s * .5}`, null, '#7f98dc', .006); } p('M-.14 -.12 H.14 V.12 H-.14 Z', ['#f3d27a', '#c1912f', .12, -.12], '#8a6a1c', .01); p('M-.09 -.12 C-.07 -.21 .07 -.21 .09 -.12 Z', ['#ffffff', '#c3cbda', -.12, -.2], '#7f88a0', .01); p('M0 -.19 V-.25', null, '#59607a', .014); p('M-.05 .12 V.2 M.06 .12 V.18', null, '#8a93a8', .014); }); },
  /* the International Space Station, very simply: z = its width */
  station(x, y, z, o = {}) { Dc.plume(x, y, z, o, (g, p) => { p('M-.5 -.012 H.5 V.012 H-.5 Z', '#aab2c2'); for (const s of [-1, 1]) for (const a of [.24, .43]) for (const t of [-1, 1]) { p(`M${s * a - .055} ${t * .03} H${s * a + .055} V${t * .27} H${s * a - .055} Z`, ['#d99a3a', '#9a5f1a', .27, -.27], '#6e4312', .006); p(`M${s * a} ${t * .03} V${t * .27}`, null, '#6e4312', .006); } p('M-.05 -.17 H.05 V.17 H-.05 Z', ['#ffffff', '#c3cbda', .17, -.17], '#8a93a8', .008); p('M-.14 -.045 H.14 V.045 H-.14 Z', ['#eef1f6', '#b9c1d0', .045, -.045], '#8a93a8', .008); p('M-.17 .05 H-.08 V.15 H-.17 Z M.08 .05 H.17 V.15 H.08 Z', '#dfe4ec', '#8a93a8', .006); }); },
  /* a rocket that points up, z = its height. o.rot in radians, o.feu = 0 to 1: flame, o.t moves it, o.c = colour of the nose and the fins */
  fusee(x, y, z, o = {}) { const c = o.c || '#e23b2e', f = o.feu || 0, t = o.t || 0; Dc.plume(x, y, z, o, (g, p) => { if (f > .01) { const l = f * (.42 + .05 * Math.sin(t * 31) + .04 * Math.sin(t * 47)); g.fillStyle = '#ff9a2e'; g.beginPath(); g.moveTo(-.075, -.38); g.quadraticCurveTo(-.12, -.42 - l * .5, 0, -.40 - l); g.quadraticCurveTo(.12, -.42 - l * .5, .075, -.38); g.fill(); g.fillStyle = '#fff0b8'; g.beginPath(); g.moveTo(-.042, -.38); g.quadraticCurveTo(-.06, -.40 - l * .3, 0, -.40 - l * .6); g.quadraticCurveTo(.06, -.40 - l * .3, .042, -.38); g.fill(); } p('M-.09 -.12 L-.20 -.36 V-.42 L-.08 -.34 Z M.09 -.12 L.20 -.36 V-.42 L.08 -.34 Z', c, sombre(c, .3), .008); p('M-.07 -.34 H.07 L.085 -.40 H-.085 Z', '#59607a'); p('M-.10 -.34 V.20 C-.10 .36 -.05 .46 0 .50 C.05 .46 .10 .36 .10 .20 V-.34 Z', '#f4f6fa', '#aab2c2', .006); p('M.03 -.34 V.44 C.07 .38 .10 .30 .10 .20 V-.34 Z', 'rgba(40,50,90,.16)'); p('M-.082 .30 C-.065 .40 -.03 .47 0 .50 C.03 .47 .065 .40 .082 .30 Z', c); g.fillStyle = '#2f3a55'; g.beginPath(); g.arc(0, .16, .045, 0, 7); g.fill(); g.fillStyle = '#9fd0ff'; g.beginPath(); g.arc(0, .16, .032, 0, 7); g.fill(); p('M-.10 -.10 H.10 V-.06 H-.10 Z', c); }); }
};
