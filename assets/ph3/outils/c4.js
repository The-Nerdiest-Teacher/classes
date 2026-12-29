/* The drawings shared by the lessons on work and energy (travail, cinetique, potentielle, conservation): object C4.
   Loaded after decor.js. As in decor.js, what has a real size is drawn in METRES: z = units of the picture for one metre, (x, y) = where it touches the ground.
   The work of a force has the colour of this force; the energies have the colours of Dc.C (Ec, Eg, Eth, Eel). */
const C4 = {
  /* a word is said: 0 just before, 1 just after. d = how early it starts */
  dit: (t, a, d = .3) => seg(t, a - d, a + .2),

  /* the time of a filmed motion that lasts T seconds from t0: real time, then the film slows down gently and stops on its last picture (e = how gently) */
  film(t, t0, T, e = .45) { const s = t - t0; if (s <= 0) return 0; if (s < T - e) return s; const q = Math.min(s - (T - e), 2 * e); return T - e + q - q * q / (4 * e); },
  /* energy that goes from the point a to the point b: sparks that glow, always the same sign in the four lessons. o.n = how many, o.v = speed, o.h = how much the path bends, o.large = how much they spread, o.c = colour (gold; '#ff8a3c' when it becomes thermal energy) */
  flux(a, b, t, al = 1, o = {}) {
    if (al < .01) return; const n = o.n || 7, r = o.r || .11, c = o.c || '#ffb81c';
    for (let i = 0; i < n; i++) { const u = mod(t * (o.v || .5) + i / n + hasard(i + 11) * .09, 1), e = Math.sin(Math.PI * u), s = r * (.75 + .6 * hasard(i + 5)), [x, y0] = D.surCourbe(a, b, o.h ?? .18, u), y = y0 + (hasard(i + 3) - .5) * (o.large ?? .5) * e, A = al * Math.min(1, e * 2.6); D.pic('halo', x, y, s * 7.5, A * .85); D.ball_([x, y], s, c, A); D.ball_([x - s * .18, y + s * .18], s * .42, '#fff6d8', A); }
  },

  /* ================= things ================= */
  /* a cardboard box; (x, y) = the middle of its foot, w and h in units. o.txt = what is written on it, o.rot in radians */
  carton(x, y, w, h, o = {}) {
    Dc.plume(x, y, 1, o, (g, p) => {
      p(`M${-w / 2} 0 H${w / 2} V${h} H${-w / 2} Z`, ['#d9b080', '#bf9260', h, 0]); p(`M${-w * .09} ${h} H${w * .09} V${h * .74} H${-w * .09} Z`, '#ead2ae'); p(`M${-w / 2} ${h * .985} H${w / 2}`, null, '#a97c4c', h * .035); p(`M${-w / 2} 0 H${w / 2}`, null, '#a97c4c', h * .03);
    });
    if (o.txt) { const a = o.rot || 0; D.big(o.txt, x - Math.sin(a) * h * .4, y + Math.cos(a) * h * .4, o.size || Math.min(w, h) * .34, o.al ?? 1, { c: '#6e4a26', w: 750, note: false }); }
  },
  /* the same box in the arms of someone: for o.dans of Dc.perso, so that it stands between the body and the near arm. In metres, (x, y) = the middle of its foot */
  carton_(g, x, y, w, h) {
    const q = g.createLinearGradient(0, y + h, 0, y); q.addColorStop(0, '#dcb586'); q.addColorStop(1, '#bf9260'); g.fillStyle = q; g.fillRect(x - w / 2, y, w, h); g.fillStyle = '#ead2ae'; g.fillRect(x - w * .09, y + h * .74, w * .18, h * .26);
    g.fillStyle = '#a97c4c'; g.fillRect(x - w / 2, y + h * .965, w, h * .035); g.fillRect(x - w / 2, y, w, h * .035);
  },
  /* an apple of radius r units, its middle at (x, y) */
  pomme(x, y, r, al = 1, c = '#d8322a') {
    Dc.plume(x, y, r, { al }, (g, p) => {
      p('M0 .72 C.05 1.0 .12 1.16 .24 1.3', null, '#6b4a2f', .11); p('M.10 1.02 C.34 1.36 .74 1.36 .90 1.18 C.70 .92 .34 .86 .10 1.02 Z', '#5fae4e');
      p('M0 .70 C-.30 .98 -1.02 .92 -1.02 .10 C-1.02 -.60 -.56 -1.04 -.24 -.98 C-.10 -.95 .10 -.95 .24 -.98 C.56 -1.04 1.02 -.60 1.02 .10 C1.02 .92 .30 .98 0 .70 Z', [clair(c, .12), sombre(c, .22), .9, -1]);
      g.fillStyle = 'rgba(255,255,255,.38)'; g.beginPath(); g.ellipse(-.50, .34, .20, .30, .5, 0, 7); g.fill();
    });
  },
  /* a shopping cart of 1 m, pushed from the left: its handle is at (-.55, 1.03) */
  epicerie(x, y, z, o = {}) {
    if (o.ombre !== 0) Dc.ombre(x, y, 1.15 * z, o.al ?? 1); const d = o.d || 0;
    Dc.plume(x, y, z, o, (g, p) => {
      /* the food, behind the wire */
      p('M-.30 .55 H-.10 V1.13 H-.30 Z', ['#ffb81c', '#e09a10', 1.1, .6]); p('M-.30 .80 H-.10 V.98 H-.30 Z', '#d8322a'); p('M-.06 .56 H.10 V.96 L.05 1.07 H-.01 L-.06 .96 Z', ['#ffffff', '#dbe3ee', 1.0, .6]); p('M-.06 .66 H.10 V.80 H-.06 Z', '#1f7fe0');
      p('M.02 .84 L.33 1.17 C.37 1.20 .43 1.15 .40 1.11 L.10 .78 Z', '#d79a4e', '#b77a34', .012); for (const [a, b, r, c] of [[.18, .68, .075, '#f08a24'], [.31, .67, .075, '#f08a24'], [.25, .78, .07, '#f39b3c'], [.40, .74, .07, '#5fae4e'], [.36, .84, .08, '#6fbf5a'], [.44, .82, .07, '#4f9c46']]) { g.fillStyle = c; g.beginPath(); g.arc(a, b, r, 0, 7); g.fill(); }
      /* the frame, the basket, the handle */
      p('M-.36 .52 L-.44 .16 H.40', null, '#6b7386', .035); p('M-.44 .20 H.38', null, '#aab2c2', .03); p('M.33 .56 L.40 .16', null, '#6b7386', .03);
      p('M-.40 .97 L.52 .90 L.42 .54 L-.32 .49 Z', 'rgba(214,222,236,.38)', '#7f88a0', .03); for (let i = 1; i < 11; i++) { const k = i / 11; p(`M${L(-.40, .52, k)} ${L(.97, .90, k)} L${L(-.32, .42, k)} ${L(.49, .54, k)}`, null, '#8f98ad', .011); } for (let i = 1; i < 6; i++) { const k = i / 6; p(`M${L(-.40, -.32, k)} ${L(.97, .49, k)} L${L(.52, .42, k)} ${L(.90, .54, k)}`, null, '#8f98ad', .011); }
      p('M-.40 .97 L.52 .90', null, '#59607a', .035); p('M-.39 .96 L-.52 1.02', null, '#59607a', .035); p('M-.585 1.035 L-.50 1.015', null, '#e23b2e', .06);
      for (const a of [-.40, .38]) { p(`M${a} .16 V.09`, null, '#59607a', .035); g.fillStyle = '#23222e'; g.beginPath(); g.arc(a, .062, .062, 0, 7); g.fill(); g.fillStyle = '#c6ccd8'; g.beginPath(); g.arc(a, .062, .026, 0, 7); g.fill(); const b = -d / .062; g.fillStyle = '#59607a'; g.beginPath(); g.arc(a + Math.cos(b) * .04, .062 + Math.sin(b) * .04, .010, 0, 7); g.fill(); }
    });
  },
  /* the shelves of a grocery store behind the scene, from x0 to x1 (units), standing on y; z = units for one metre. Pale, so that what is in front stays clear */
  rayons(x0, x1, y, z, al = 1) {
    if (al < .01) return; const H = 2.05 * z, T = ['#f2a7a0', '#f7cf8a', '#a9cdea', '#a8d9b0', '#d3c3f2', '#f6b8d2', '#f3dfae', '#9fd3d8']; D.groupe(al, () => {
      D.plaque((x0 + x1) / 2, y + H / 2, x1 - x0, H, '#dfe5ee', 1, .02); const niveaux = [.12, .56, 1.0, 1.44], pas = .21 * z;
      niveaux.forEach((n, j) => { const Y = y + n * z; for (let x = x0 + .06 * z, i = 0; x < x1 - .12 * z; i++) { const q = Math.floor((x - x0) / (1.25 * z)), s = hasard(q * 7 + j * 13), c = T[Math.floor(hasard(q * 5 + j * 11 + 3) * T.length)], genre = Math.floor(s * 4), w = [.17, .13, .10, .20][genre] * z, h = [.33, .20, .32, .25][genre] * z; if (x + w > x1 - .05 * z) break; if (x + w < D.bords.l || x > D.bords.r) { x += w; continue; }
          if (genre === 0) { D.plaque(x + w / 2, Y + h / 2, w * .94, h, c, 1, .02); D.plaque(x + w / 2, Y + h * .60, w * .62, h * .30, clair(c, .55), 1, .02); } else if (genre === 1) { D.plaque(x + w / 2, Y + h / 2, w * .92, h, '#c9d1de', 1, .03); D.plaque(x + w / 2, Y + h / 2, w * .92, h * .66, c, 1, .01); } else if (genre === 2) { D.plaque(x + w / 2, Y + h * .36, w * .92, h * .72, c, 1, .05); D.plaque(x + w / 2, Y + h * .82, w * .36, h * .34, clair(c, .25), 1, .02); } else { D.plaque(x + w / 2, Y + h / 2, w * .92, h, c, 1, .10); D.plaque(x + w / 2, Y + h * .45, w * .5, h * .42, clair(c, .6), 1, .06); } x += w; }
        D.plaque((x0 + x1) / 2, Y - .035 * z, x1 - x0, .07 * z, '#f7f9fc', 1, .01); for (let x = x0 + .3 * z; x < x1; x += .62 * z) D.plaque(x, Y - .035 * z, .16 * z, .05 * z, '#ffe08a', 1, .01); });
      for (let x = x0; x <= x1 + .01; x += (x1 - x0) / Math.max(1, Math.round((x1 - x0) / (2.6 * z)))) D.plaque(cl(x, x0 + .03 * z, x1 - .03 * z), y + H / 2, .06 * z, H, '#b9c2d2', 1, .01); D.plaque((x0 + x1) / 2, y + H + .02 * z, x1 - x0, .06 * z, '#b9c2d2', 1, .01); D.plaque((x0 + x1) / 2, y + .04 * z, x1 - x0, .08 * z, '#aab3c4', 1, .01);
    });
  },
  /* a glass shelter with a bench (3 m wide); (x, y) = the middle of its foot. The sign of the bus stop: C4.arret */
  abribus(x, y, z, o = {}) {
    Dc.plume(x, y, z, o, (g, p) => {
      p('M-1.45 .10 H1.45 V2.2 H-1.45 Z', 'rgba(205,228,246,.55)'); for (const a of [-1.45, -.48, .48, 1.45]) p(`M${a} 0 V2.22`, null, '#59607a', .05); p('M-1.45 .62 H1.45', null, '#8a93a8', .025); p('M-1.45 .12 H1.45', null, '#59607a', .04);
      p('M-1.30 1.95 L-.95 .75 M-.35 1.95 L0 .75 M.62 1.95 L.97 .75', null, 'rgba(255,255,255,.65)', .05); p('M-1.68 2.2 H1.68 V2.34 H-1.68 Z', '#3f4a73'); p('M-1.68 2.32 H1.68', null, '#7f8fc4', .035);
      p('M-1.25 .46 H.55 V.53 H-1.25 Z', '#c98f58'); p('M-1.05 .46 V.02 M.35 .46 V.02', null, '#59607a', .05); p('M-1.25 .70 H.55 V.76 H-1.25 Z', '#c98f58');
    });
  },
  arret(x, y, z, o = {}) { Dc.plume(x, y, z, o, (g, p) => { p('M0 0 V2.75', null, '#8a93a8', .06); p('M-.29 2.18 H.29 V2.84 H-.29 Z', '#d8322a'); p('M-.19 2.42 V2.68 C-.19 2.72 -.16 2.74 -.13 2.74 H.13 C.16 2.74 .19 2.72 .19 2.68 V2.42 Z', '#ffffff'); p('M-.15 2.54 H.15 V2.68 H-.15 Z', '#d8322a'); for (const a of [-.12, .12]) { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(a, 2.38, .045, 0, 7); g.fill(); } p('M-.23 2.28 H.23', null, '#ffffff', .03); }); },
  /* a brick wall seen from the side, w thick and h high, in units; (x, y) = the bottom of its left face */
  mur(x, y, w, h, al = 1) { D.groupe(al, () => { D.plaque(x + w / 2, y + h / 2, w, h, '#c9765a', 1, .02); D.coupe(() => { D.g.beginPath(); D.g.rect(D.X(x), D.Y(y + h), w * D.u, h * D.u); }, () => { const b = .34; for (let j = 0; j * b < h; j++) { D.ligne([[x, y + j * b], [x + w, y + j * b]], '#e6c4b4', .045, 1); for (let i = 0; i * .8 - .4 < w; i++) { const X = x + i * .8 + (j % 2 ? .4 : 0); D.ligne([[X, y + j * b], [X, y + (j + 1) * b]], '#e6c4b4', .045, 1); if (hasard(i * 5 + j * 3) > .6) D.plaque(X + .4, y + (j + .5) * b, .7, b - .07, '#b8654a', 1, .02); } } }); }); },

  /* ================= the sled =================
     a wooden sled of 1.2 m that slides to the right, with a child (o.enfant = 0: without). (x, y) = the snow under its middle. Gives { corde: where the rope is tied, bas: the middle of the runner, centre } in the picture */
  traineau(x, y, z, o = {}) {
    const al = o.al ?? 1, R = { corde: [x + .60 * z, y + .30 * z], bas: [x, y], centre: [x - .06 * z, y + .50 * z] }; if (al < .01) return R; if (o.ombre !== 0) Dc.ombre(x, y, 1.35 * z, al);
    const luge = () => Dc.plume(x, y, z, { al: 1 }, (g, p) => { p('M-.56 .035 H.40 C.58 .035 .68 .12 .66 .28 C.655 .34 .60 .36 .56 .33', null, '#b5202a', .05); p('M-.40 .05 V.20 M-.02 .05 V.20 M.34 .05 V.20', null, '#8a5a30', .045); p('M-.58 .195 H.50 V.25 H-.58 Z', ['#e0ac6c', '#c28a4a', .25, .19]); p('M-.58 .255 H.50', null, '#f0c790', .014); p('M.46 .23 L.60 .31', null, '#8a5a30', .04); });
    const petit = () => Dc.perso(x, y, z, { h: 1.16, haut: '#7a4fd6', bas: '#2d3a5e', pied: '#3a3f55', peau: '#c98e63', cheveux: '#ffb81c', coiffure: 'tuque', manches: 1, ombre: 0, hanche: [-.20, .335], pose: { t: -6, te: 4 }, pieds: [[.33, .255], [.30, .255]], mains: [[.20, .44], [.24, .43]], coude: 1, ...(o.petit || {}) });
    const go = () => { luge(); if (o.enfant !== 0) petit(); }; al < .985 ? D.groupe(al, go) : go(); return R;
  },
  /* someone who walks to the right and pulls a rope tied at the point A, at the angle a (degrees). z = units for one metre, y = the ground, d = metres walked, or o.pose = your own pose: the far arm then swings. The hand holds the rope 1 m above the ground, so the length of the rope follows from the angle. Gives the place of the hand */
  tireur(A, y, z, a, o = {}) {
    const al = o.al ?? 1, h = o.main || 1.0, l = (y + h * z - A[1]) / Math.sin(a * Math.PI / 180), H = [A[0] + l * Math.cos(a * Math.PI / 180), y + h * z], p = mod((o.d || 0) / (o.pas || 1.5), 1); if (al < .01) return H;
    Dc.corde([A, H], al, { c: '#f0c56a', w: .075 }); Dc.perso(H[0] + .46 * z, y, z, { qui: 7, manches: 1, coiffure: 'tuque', cheveux: '#1f55e0', haut: '#e23b2e', bas: '#263050', pied: '#5b3d28', al, pose: { ...(o.pose || Dc.poses(o.marche || 'marche', p)), t: o.penche ?? 13, te: -6 }, mains: [[-.46, h], o.pose ? null : [-.43, h]], coude: 1, ...(o.look || {}) }); return H;
  },

  /* a drone of 1.3 m seen from the side, that pulls a rope: (x, y) = the ring under its body. o.rot = how much it leans (radians), o.t = time: the blades turn (nothing: they stand still) */
  drone(x, y, z, o = {}) {
    Dc.plume(x, y, z, o, (g, p) => {
      const pale = (a, h, l, c) => { const q = o.t == null ? 1 : Math.abs(Math.cos(o.t * 23 + a * 5)); g.fillStyle = 'rgba(70,80,110,.16)'; g.beginPath(); g.ellipse(a, h, l, .026, 0, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.ellipse(a, h, l * (.25 + .75 * q), .012, 0, 0, 7); g.fill(); };
      for (const a of [-.40, .40]) { p(`M${a * .3} .20 L${a} .27`, null, '#8b93a8', .035); p(`M${a - .035} .25 H${a + .035} V.33 H${a - .035} Z`, '#767f96'); pale(a, .345, .24, '#8b93a8'); }
      p('M-.13 .10 L-.21 -.07 M.13 .10 L.21 -.07', null, '#4a5168', .024); p('M-.30 -.075 H-.12 M.12 -.075 H.30', null, '#4a5168', .032);
      for (const a of [-.62, .62]) { p(`M${a * .25} .19 L${a} .235`, null, '#3b4157', .05); p(`M${a - .045} .21 H${a + .045} V.32 H${a - .045} Z`, '#262b3d'); pale(a, .34, .31, '#262b3d'); }
      p('M-.25 .15 C-.25 .27 -.12 .32 .02 .32 C.18 .32 .29 .25 .30 .17 C.28 .10 .14 .07 -.06 .07 C-.19 .07 -.25 .09 -.25 .15 Z', ['#e9edf6', '#aab3c8', .32, .07]); p('M-.25 .16 C-.10 .20 .16 .20 .30 .17 C.28 .10 .14 .07 -.06 .07 C-.19 .07 -.25 .09 -.25 .16 Z', '#5a6380'); p('M-.10 .285 H.10', null, '#e23b2e', .035);
      g.fillStyle = '#1b2033'; g.beginPath(); g.arc(.235, .145, .045, 0, 7); g.fill(); g.fillStyle = '#7fb4f0'; g.beginPath(); g.arc(.245, .152, .020, 0, 7); g.fill(); p('M0 .07 V.0', null, '#4a5168', .022); g.strokeStyle = '#4a5168'; g.lineWidth = .016; g.beginPath(); g.arc(0, -.015, .026, 0, 7); g.stroke();
    });
  },
  /* where a runner slides on the snow, seen through a magnifying glass of radius r (inside D.loupe): d = way travelled in units, k = heat at the contact (0 to 1), t = time */
  patin(r, d, t, k = 1) {
    D.plaque(0, 0, 2.2 * r, 2.2 * r, '#dcebfa', 1, 0); const y = .06 * r, g = D.g; D.plaque(0, (y - 1.1 * r) / 2, 2.2 * r, y + 1.1 * r, '#9dbbdc', 1, 0);
    for (let j = 4; j >= 0; j--) for (let i = Math.floor((d - 1.3 * r) / (.27 * r)); i * .27 * r - d < 1.3 * r; i++) { const n = mod(i, 400) + j * 57, R = (.128 + .034 * hasard(n + 4)) * r; D.ball(j || k < .5 ? '#eef6ff' : '#bfe6fb', i * .27 * r - d + (j % 2) * .135 * r + (hasard(n) - .5) * .06 * r, y - (.135 + j * .225) * r + (hasard(n + 9) - .5) * .04 * r, R, 1); }
    const q = g.createLinearGradient(0, D.Y(.62 * r), 0, D.Y(y)); q.addColorStop(0, '#e9606a'); q.addColorStop(.35, '#c92a35'); q.addColorStop(.75, '#a81c27'); q.addColorStop(1, melange('#8f1520', '#ff8a3c', k * .75)); for (const a of [-.62, .55]) D.plaque(a * r, .92 * r, .34 * r, .8 * r, '#8a5a30', 1, 0); g.fillStyle = q; g.fillRect(D.X(-1.2 * r), D.Y(.60 * r), 2.4 * r * D.u, (.60 * r - y) * D.u); D.ligne([[-1.2 * r, .50 * r], [1.2 * r, .50 * r]], '#f7a0a6', .04 * r, .8);
    for (const [h, a] of [[.30, .16], [.17, .28], [.07, .6]]) D.ligne([[-1.2 * r, y], [1.2 * r, y]], '#ff7a2e', h * r, k * a);
    for (const [a, i] of [[-.6, 0], [-.1, 1], [.4, 2], [.85, 3]]) C4.flux([a * r, y + .02 * r], [(a - .22) * r, y - .8 * r], t + i * .37, k, { n: 3, r: .034 * r, h: .1, v: .42, c: '#ff8a3c', large: .15 });
  },

  /* ================= the bow =================
     o.k = part drawn (0 to 1 = .50 m), (x, y) = the grip; z = units for one metre. o.fleche = 0: without its arrow. Gives { corde: the place of the hand on the string, pointe } */
  arc(x, y, z, o = {}) {
    const k = cl(o.k || 0), rad = Math.PI / 180, but = -.20 - .50 * k, f = a => { const q = Math.sin(a) * -.71, h = .12 + .71 * Math.cos(a), s = .801; return [q - Math.sqrt(Math.max(0, s * s - h * h)), q, h]; }; let lo = 16.3 * rad, hi = 34 * rad; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; f(m)[0] > but ? lo = m : hi = m; } const [n, tx, ty] = f(lo), al = o.al ?? 1, N = [x + n * z, y], F = .76;
    Dc.plume(x, y, z, { al }, (g, p) => {
      for (const s of [-1, 1]) p(`M0 ${s * .10} C${.055 - .03 * k} ${s * .34} ${tx * .30 + .02} ${s * ty * .72} ${tx} ${s * ty}`, null, '#8a5a30', .034); for (const s of [-1, 1]) p(`M0 ${s * .10} C${.055 - .03 * k} ${s * .34} ${tx * .30 + .02} ${s * ty * .72} ${tx} ${s * ty}`, null, '#c98f58', .016);
      p('M0 -.13 C.03 -.05 .03 .05 0 .13', null, '#4b2f1c', .05); p(`M${tx} ${ty} L${n} 0 L${tx} ${-ty}`, null, '#f7f4ec', .012); p(`M${tx} ${ty} L${n} 0 L${tx} ${-ty}`, null, '#59607a', .006);
    });
    if (o.fleche !== 0) this.fleche(N[0], y, z, { al }); return { corde: N, pointe: [N[0] + F * z, y], bouts: [[x + tx * z, y + ty * z], [x + tx * z, y - ty * z]] };
  },
  /* someone who draws this bow and aims to the right: (x, y) = the ground between the feet, o.k = part drawn, o.parti = 1: the arrow has left. Gives what C4.arc gives */
  archer(x, y, z, o = {}) { const R = this.arc(x + .69 * z, y + 1.45 * z, z, { k: o.parti ? 0 : o.k, fleche: o.parti ? 0 : 1 }); Dc.perso(x, y, z, { qui: 6, pose: { t: -2, te: 2, j1: [-9, -9], j2: [11, 9] }, mains: [o.parti ? [-.12, 1.50] : [(R.corde[0] - x) / z, 1.45], [.68, 1.45]], coude: 1 }); return R; },
  /* an arrow of .76 m that points to the right; (x, y) = its nock */
  fleche(x, y, z, o = {}) { Dc.plume(x, y, z, o, (g, p) => { p('M0 0 H.72', null, '#e9d3a8', .014); p('M.70 -.018 L.78 0 L.70 .018 Z', '#59607a'); p('M.03 0 L0 .032 H.12 L.15 0 Z', '#e23b2e'); p('M.03 0 L0 -.032 H.12 L.15 0 Z', '#ffb81c'); }); },
  /* a round target on its stand, seen from the side a little; (x, y) = its foot, its middle is 1.35 m high */
  cible(x, y, z, o = {}) { Dc.plume(x, y, z, o, (g, p) => { p('M-.05 1.2 L-.34 0 M.05 1.2 L.40 0', null, '#8a5a30', .06); for (const [r, c] of [[.61, '#f7f8fb'], [.49, '#2f3448'], [.37, '#4f9be0'], [.25, '#e23b2e'], [.13, '#ffd35c']]) { g.fillStyle = c; g.beginPath(); g.ellipse(0, 1.35, r * .34, r, 0, 0, 7); g.fill(); } }); },

  /* ================= energy =================
     the work of several forces as columns that go up (energy given) or down (energy taken): E = [[value, colour, name], ...]; (x, y) = the middle of the zero line, w = width, h = height of max. o.val = v => text */
  travaux(x, y, w, h, E, max, al = 1, o = {}) {
    if (al < .01) return; const n = E.length, p = w / n; E.forEach(([v, c, s, a = 1], i) => { const X = x - w / 2 + p * (i + .5), H = cl(v / max, -1.2, 1.2) * h, A = al * a, bas = v < 0; if (Math.abs(H) > .02) D.plaque(X, y + H / 2, p * .58, Math.abs(H), c, A, .04); D.big(s, X, y + (bas ? .40 : -.40), o.size || .5, A, { w: 750, c: sombre(c, .1), note: false }); if (o.val) D.big(o.val(v, i), X, y + H + (bas ? -.36 : .36), o.vsize || .46, A * (o.valal ? o.valal(i) : 1), { w: 700, note: false }); });
    D.ligne([[x - w / 2, y], [x + w / 2, y]], INK, .06, al);
  },
  /* the formula on a plate, used by several scenes: W = F Δd cos θ. k = [opacity of F, of Δd, of cos θ] */
  travail(x, y, size, al = 1, o = {}) { const [f, d, c] = o.k || [1, 1, 1]; return Dc.eq([{ b: [{ t: 'W', w: 750 }, ' = ', { t: 'F', c: o.c || Dc.C.Fa, w: 750, al: f }, ' ', { t: 'Δd', c: Dc.C.d, w: 750, al: d }, { t: ' cos θ', w: 750, al: c }], c: o.p || Dc.P.or }], x, y, size, al, o); }
};
