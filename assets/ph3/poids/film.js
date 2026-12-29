Ph.astres('terre');

/* The drawings of this lesson, shared with its simulations. Everything that has a real size is in metres: z = units for one metre */
const PN = {
  EP: .06,                                                                 // thickness of the scale under the feet (m)
  G: 9.8, M: 60,
  /* a ride from a list of [seconds, acceleration (m/s²)]: the acceleration comes and goes in r seconds. Gives a, v, h at the time t, worked out once for every hundredth of a second */
  course(P, r = .4) {
    const dt = .01, A = [0], V = [0], H = [0]; let v = 0, h = 0;
    for (const [d, a] of P) for (let i = 1, n = Math.round(d / dt); i <= n; i++) { const q = i * dt, b = a * (r ? cl(Math.min(q, d - q) / r) : 1); h += v * dt + b * dt * dt / 2; v += b * dt; A.push(b); V.push(v); H.push(h); }
    const lis = T => t => { const i = cl(t / dt, 0, T.length - 1), j = Math.floor(i); return j + 1 < T.length ? L(T[j], T[j + 1], i - j) : T[j]; }; return { a: lis(A), v: lis(V), h: lis(H), fin: (A.length - 1) * dt };
  },
  rect(x0, y0, x1, y1, c, al = 1) { const g = D.g; g.globalAlpha = al; g.fillStyle = c; g.fillRect(D.X(x0), D.Y(y1), (x1 - x0) * D.u, (y1 - y0) * D.u); g.globalAlpha = 1; },
  /* a bathroom scale seen from the front, (x, y) = the floor */
  balance(x, y, z, al = 1) { Dc.plume(x, y, z, { al }, (g, p) => { p('M-.16 0 h.05 v.018 h-.05 Z M.11 0 h.05 v.018 h-.05 Z', '#23263a'); p('M-.185 .014 H.185 V.044 H-.185 Z', ['#6b7590', '#3c4156', .044, .014]); p('M-.2 .044 H.2 V.060 H-.2 Z', ['#ffffff', '#b4c9e2', .06, .044]); p('M-.055 .020 H.055 V.039 H-.055 Z', '#8df0b4'); }); },

  /* what one sees from a glass elevator, at the height H (m): a town and a tower by a lake. yh = the horizon. A thing drawn with k units for one metre has its foot (H + 1.6) k below the horizon: what is near goes down fast, what is far hardly moves. o.tour = x of the tower, o.libre = [x0, x1] without large buildings */
  ville(H, yh, o = {}) {
    const b = D.bords, g = D.g, e = H + 1.6, X = o.tour ?? 6.4, q = g.createLinearGradient(0, D.Y(Math.min(b.h, yh + 6)), 0, D.Y(yh)); q.addColorStop(0, '#8fc5f3'); q.addColorStop(1, '#eef7ff'); g.fillStyle = q; g.fillRect(D.X(b.l) - 2, D.Y(b.h) - 2, (b.r - b.l) * D.u + 4, (b.h - yh) * D.u + 4);
    const bande = (k, c) => { const y = yh - e * k; if (y > b.b) PN.rect(b.l - .1, b.b - .1, b.r + .1, y, c); };
    for (const [x, y, w, k] of [[-8.2, 3.1, 2.6, .010], [-2.6, 2.3, 1.7, .006], [3.2, 3.3, 2.2, .010], [8.6, 2.5, 2.0, .007]]) Dc.nuage(x, yh + y - H * k, w, .9);
    bande(0, '#a8cdea'); bande(.0042, '#c9dcc2');
    for (let i = 0; i < 30; i++) { const x = -12.6 + i * .86 + hasard(i) * .5, w = .30 + .34 * hasard(i + 40), h = (60 + 200 * hasard(i + 81) ** 1.6) * .0058; PN.rect(x - w / 2, yh - e * .0058, x + w / 2, yh - e * .0058 + h, i % 3 ? '#b4c6dc' : '#c3d1e3'); }
    Dc.tourCN(X, yh - e * .0058, .0058); bande(.0085, '#bcd4b0'); bande(.016, '#b0cca2');
    const T = []; for (let i = 0; i < 16; i++) { const k = .024 + .030 * hasard(i + 3), x = -12 + i * 1.6 + hasard(i + 21) * .8, w = 17 + 13 * hasard(i + 50); let h = 13 + 46 * hasard(i + 70); if (Math.abs(x - X) < 1.0) h = 8; if (o.libre && x > o.libre[0] && x < o.libre[1]) h = Math.min(h, 20); T.push([k, x, () => Dc.immeuble(x, yh - e * k, k, { w, h, c: ['#c79a7b', '#9db1c9', '#d2bd97', '#aea2c6', '#8fab9f', '#bfb1a5'][i % 6], brut: 1 })]); }
    for (let i = 0; i < 22; i++) { const k = .055 + .06 * hasard(i + 130), x = -12.4 + i * 1.17 + hasard(i + 160) * .7; T.push([k, x, () => Dc.arbre(x, yh - e * k, k, { h: 7 + 3 * hasard(i), c: i % 3 ? '#6bb257' : '#58a24a', brut: 1 })]); }
    for (let i = 0; i < 11; i++) { const k = .046 + .022 * hasard(i + 210), x = -11.6 + i * 2.35 + hasard(i + 230) * 1.1; T.push([k, x, () => Dc.maison(x, yh - e * k, k * .8, { c: ['#f2e2c4', '#e6eef5', '#f3d9c9'][i % 3], toit: ['#b5493a', '#5f6f8f', '#8a5a44'][i % 3], brut: 1 })]); }
    T.push([.040, 0, () => bande(.040, '#a5c594')], [.075, 0, () => bande(.075, '#c5cad3')], [.092, 0, () => bande(.092, '#9cc089')], [.30, 0, () => bande(.30, '#cdd2da')]);
    for (const [k, , f] of T.sort((a, c) => a[0] - c[0])) if (yh - e * k > b.b - .2) f(); else if (k > .06) break;
    for (const [x, k] of [[-9.4, .26], [4.9, .24], [9.9, .28], [-4.6, .25]]) { const y = yh - e * k; if (y + 9 * k > b.b) Dc.arbre(x, y, k, { h: 8, c: '#4f9c46', brut: 1 }); }
  },

  /* the building at the left of the shaft, cut open, one floor every 3.4 m. x1 = its right side, y = the floor of the car, H = its height above the ground */
  etages(x1, y, z, H) {
    const b = D.bords, E = 3.4, C = ['#f3e2c6', '#d9e7ee', '#eedfe9', '#dde9d6', '#f2dccb'], n0 = Math.max(0, Math.floor((H + (b.b - y) / z) / E)), n1 = Math.floor((H + (b.h - y) / z) / E);
    for (let n = n0; n <= n1; n++) {
      const Y = y + (n * E - H) * z, c = C[n % 5], pic = (dx, f) => { if (x1 - dx * z > b.l - 2 * z) Dc.plume(x1 - dx * z, Y, z, { brut: 1 }, f); }; PN.rect(b.l - .1, Y, x1, Y + E * z, c); PN.rect(b.l - .1, Y, x1, Y + .12 * z, sombre(c, .12));
      pic(.62, (g, p) => { p('M-.30 1.45 H.30 V2.15 H-.30 Z', '#ffffff'); p('M-.30 1.45 H.30 V2.15 H-.30 Z', null, '#8a93a8', .03); }); D.big(String(n + 1), x1 - .62 * z, Y + 1.80 * z, (n > 8 ? .40 : .50) * z, 1, { c: '#3c4560', w: 800, note: false });
      pic(1.62, (g, p) => { p('M-.15 0 H.15 L.19 .36 H-.19 Z', n % 2 ? '#c8643c' : '#5b7fb5'); for (const [a, l] of [[-34, .62], [-14, .84], [8, .92], [28, .70], [46, .5]]) { const r = a * Math.PI / 180; g.strokeStyle = a % 4 ? '#3f8f4b' : '#57a85c'; g.lineWidth = .085; g.beginPath(); g.moveTo(0, .34); g.quadraticCurveTo(Math.sin(r) * l * .4, .34 + l * .7, Math.sin(r) * l, .34 + Math.cos(r) * l); g.stroke(); } });
      pic(3.0, (g, p) => { p('M-.52 0 H.52 V2.15 H-.52 Z', n % 3 ? '#8a6243' : '#6f86a8'); p('M-.42 .12 H.42 V2.03 H-.42 Z', null, 'rgba(255,255,255,.35)', .03); p('M.30 1.0 h.08', null, '#ffe08a', .06); });
      pic(4.75, (g, p) => { p('M-.62 1.25 H.62 V2.15 H-.62 Z', '#ffffff'); p('M-.55 1.32 H.55 V2.08 H-.55 Z', ['#9fd0ee', '#e6f3c9', 2.1, 1.3]); p('M-.55 1.32 L-.12 1.78 L.15 1.52 L.3 1.66 L.55 1.42 V1.32 Z', '#7fb06b'); p('M-.75 0 V.42 M.75 0 V.42', null, '#59607a', .05); p('M-.85 .40 H.85 V.52 H-.85 Z', '#b98a4e'); });
      pic(3.9, (g, p) => { p('M0 3.1 V2.72', null, '#59607a', .02); p('M-.18 2.55 H.18 L.09 2.74 H-.09 Z', '#ffcf5a'); });
      PN.rect(b.l - .1, Y - .30 * z, x1, Y, '#8d97ab'); PN.rect(b.l - .1, Y - .05 * z, x1, Y, '#c3cad7');
    }
    PN.rect(x1 - .10 * z, y + (0 - H) * z, x1 + .02 * z, b.h + .1, '#77819a');
  },

  /* the whole elevator: (x, y) = the middle of the floor of the car on the picture. o.H = height above the ground, o.dit = the number on the screen, o.coupe = seconds since the cable broke, o.haut = how far the person floats above the scale (m), o.bras, o.qui, o.sans = 1: nobody. Gives { corps, sol, z } */
  ascenseur(x, y, z, o = {}) {
    const b = D.bords, H = o.H || 0, l = 1.08, h = 2.66, E = 3.4, X = m => x + m * z, Y = m => y + m * z, W = l + .20; PN.ville(H, y + 1.6 * z, { tour: o.tour, libre: o.libre }); PN.etages(X(-W - .10), y, z, H);
    if (H * z < y - b.b) { PN.rect(b.l - .1, b.b - .1, b.r + .1, Y(-H), '#aab2c2'); PN.rect(b.l - .1, Y(-H) - .05 * z, b.r + .1, Y(-H), '#d3d8e2'); }
    for (let n = Math.max(0, Math.ceil((H + (b.b - y) / z) / (E / 2))); n * E / 2 - H < (b.h - y) / z; n++) { const q = Y(n * E / 2 - H); PN.rect(X(-W), q - .035 * z, X(W), q + .035 * z, n % 2 ? '#b9c1d0' : '#98a2b6'); }
    for (const s of [-1, 1]) PN.rect(X(s * W) - .045 * z, Math.max(b.b - .1, Y(-H)), X(s * W) + .045 * z, b.h + .1, '#7f89a0');
    const tc = o.coupe; if (tc == null) for (const d of [-.06, 0, .06]) D.ligne([[X(d), Y(h + .34)], [X(d), b.h + .2]], '#3b4058', .028 * z, 1); else { const mou = i => [X(.05 * Math.sin(i * 2.1 + 1)), Y(h + .34 + i * .075)]; D.ligne(Array.from({ length: 7 }, (_, i) => mou(i)), '#3b4058', .05 * z, 1); const f = Y(h + .85) + Math.max(0, tc) * 9 * z; if (f < b.h) D.ligne(Array.from({ length: 12 }, (_, i) => [X(.12 * Math.sin(i * 1.3 + tc * 22) * (1 - i / 12)), f + i * .16 * z]), '#3b4058', .05 * z, 1); }
    Dc.plume(x, y, z, {}, (g, p) => { p(`M-${l} 0 H${l} V${h} H-${l} Z`, 'rgba(238,247,255,.42)'); p(`M-${l} .98 H${l}`, null, '#8a94aa', .035); p(`M-${l - .25} .98 V.90 M${l - .25} .98 V.90`, null, '#8a94aa', .03); });
    /* the scale is wired to a large screen */
    if (o.dit != null) { D.ligne([[X(.19), Y(.03)], [X(.93), Y(.03)], [X(.93), Y(2.26)], [X(.5), Y(2.26)]], '#3b4058', .022 * z, 1); }
    PN.balance(x, y, z); if (!o.sans) Dc.face(x, Y(PN.EP + (o.haut || 0)), z, { qui: o.qui || 0, bras: o.bras || 0, ombre: 0 });
    Dc.plume(x, y, z, {}, (g, p) => { p(`M-${l + .05} ${h} H${l + .05} V${h + .16} H-${l + .05} Z`, ['#8a94aa', '#59627c', h + .16, h]); p(`M-.34 ${h + .16} H.34 L.12 ${h + .36} H-.12 Z`, '#59627c'); p(`M-${l - .14} ${h - .03} H${l - .14}`, null, '#fff0b8', .05); p(`M-${l + .05} -.17 H${l + .05} V0 H-${l + .05} Z`, ['#8a94aa', '#4b5470', 0, -.17]); for (const s of [-1, 1]) p(`M${s * l} 0 V${h}`, null, '#6b7590', .06); p(`M-${l - .14} ${h - .1} L-${l - .42} ${h - .1} L-${l - .1} 1.2 V1.75 Z`, 'rgba(255,255,255,.30)'); });
    if (o.dit != null) Dc.ecran(o.dit, x, Y(2.30), 1, .262 * z, { w: 1.22 * z, c: o.cdit });
    return { corps: [x, Y(1.0 + PN.EP + (o.haut || 0))], sol: [x, y], z, l, h };
  },

  fleche(u, d) { const s = .5 - Math.abs(u); return .497 - d * (s > 0 ? 3 * s - 4 * s ** 3 : 3 * s); },      // height of the top of the board at u metres from its middle
  /* a thin board between two piles of concrete blocks, .50 m above the ground; (x, y) = the ground under its middle, d = how far its middle has gone down (m): the curve of a real beam loaded in the middle */
  planche(x, y, z, d) {
    Dc.plume(x, y, z, {}, (g, p) => {
      for (const [X, n] of [[-1.36, 2], [.50, 2]]) for (let j = 0; j < 2; j++) for (let i = 0; i < n; i++) { const a = X + i * .43, b = j * .23; p(`M${a} ${b} h.42 v.225 h-.42 Z`, ['#c5cad4', '#9aa1b1', b + .225, b]); for (const q of [.06, .23]) p(`M${a + q} ${b + .055} h.13 v.115 h-.13 Z`, '#6f7789'); }
      const f = u => PN.fleche(u, d), P = Array.from({ length: 41 }, (_, i) => -.64 + i * .032); g.beginPath(); P.forEach((u, i) => g[i ? 'lineTo' : 'moveTo'](u, f(u))); [...P].reverse().forEach(u => g.lineTo(u, f(u) - .036)); g.closePath(); g.fillStyle = '#d9a566'; g.fill(); g.strokeStyle = '#a8733b'; g.lineWidth = .010; g.beginPath(); P.forEach((u, i) => g[i ? 'lineTo' : 'moveTo'](u, f(u) - .034)); g.stroke(); g.strokeStyle = '#f0cf9c'; g.beginPath(); P.forEach((u, i) => g[i ? 'lineTo' : 'moveTo'](u, f(u) - .004)); g.stroke();
    });
  },

  /* inside a magnifying glass: the sole of a shoe on a solid. Its atoms are held together by bonds that work like springs; k = 0 to 1, how much they are pressed */
  atomes(k, o = {}) {
    const n = 4, m = 7, ex = 1.04, e = L(1.24, .93, k), bas = -2.75, Y = j => bas + j * e, haut = Y(n - 1) + .30; PN.rect(-4, -4, 4, 4, '#eef2f8');
    for (let j = 0; j < n; j++) for (let i = 0; i < m; i++) { const x = (i - (m - 1) / 2) * ex; if (j < n - 1) Dc.ressort([x, Y(j)], [x, Y(j + 1)], 5, .38, 1, '#7d879c'); if (i < m - 1) D.ligne([[x, Y(j)], [x + ex, Y(j)]], '#c3cad7', .07); } for (let i = 0; i < m; i++) Dc.ressort([(i - (m - 1) / 2) * ex, bas - 1.2], [(i - (m - 1) / 2) * ex, bas], 5, .38, 1, '#7d879c');
    for (let j = 0; j < n; j++) for (let i = 0; i < m; i++) D.ball((i + j) % 2 ? '#8f9bb3' : '#c79a6b', (i - (m - 1) / 2) * ex, Y(j), .27);
    PN.rect(-4, haut, 4, haut + .75, '#f2f4f8'); PN.rect(-4, haut, 4, haut + .14, '#c9cfdb'); for (let i = -9; i < 10; i++) PN.rect(i * .42 - .06, haut, i * .42 + .06, haut + .12, '#8a93a8'); PN.rect(-4, haut + .75, 4, 4, '#34384c'); return haut;
  },

  /* a bathroom seen from the side: the person is at x = 0, the edge of the sink .32 m to the right and .875 m high. y = the floor */
  salle(y, z) {
    const b = D.bords; PN.rect(b.l - .1, y, b.r + .1, b.h + .1, '#e4f1f4'); const e = .30 * z; for (let q = y + e; q < b.h; q += e) D.ligne([[b.l, q], [b.r, q]], '#cfe3e8', .035); for (let q = Math.floor(b.l / e) * e; q < b.r; q += e) D.ligne([[q, y], [q, b.h]], '#cfe3e8', .035);
    PN.rect(b.l - .1, y + 1.18 * z, b.r + .1, y + 1.24 * z, '#7fb7c4'); PN.rect(b.l - .1, b.b - .1, b.r + .1, y, '#a9b4c6'); PN.rect(b.l - .1, y - .05 * z, b.r + .1, y, '#c9d1de');
    Dc.plume(0, y, z, {}, (g, p) => {
      p('M.52 1.28 H1.24 V2.12 H.52 Z', '#b98a4e'); p('M.57 1.33 H1.19 V2.07 H.57 Z', ['#d8ecf8', '#a9cde4', 2.07, 1.33]); p('M.64 2.0 L.91 1.72 M.76 2.0 L.96 1.79', null, 'rgba(255,255,255,.75)', .035);
      p('M.48 0 H1.30 V.66 H.48 Z', ['#f4ead9', '#d9c8ac', .66, 0]); p('M.905 .06 V.60 M.54 .06 H.86 V.60 H.54 Z M.95 .06 H1.25 V.60 H.95 Z', null, '#c0ab88', .012); p('M.84 .36 v.10 M.97 .36 v.10', null, '#8a93a8', .022);
      p('M.34 .86 C.36 .72 .44 .66 .54 .64 H1.24 C1.31 .66 1.35 .74 1.35 .86 Z', ['#ffffff', '#cfd8e6', .86, .64]); p('M.32 .835 H1.37 V.875 H.32 Z', '#ffffff'); p('M1.10 .87 V1.05 C1.10 1.10 1.02 1.11 .94 1.09 L.92 1.05', null, '#8f9bb0', .04); p('M1.16 .87 v.07', null, '#8f9bb0', .05); p('M1.24 .875 h.08 v.10 h-.08 Z', '#9fd0ee'); p('M1.262 .92 L1.255 1.09 M1.295 .92 L1.31 1.08', null, '#e23b2e', .014);
      p('M-1.62 1.50 h.62', null, '#8f9bb0', .03); p('M-1.52 1.50 h.40 v-.62 h-.40 Z', ['#ff9f7a', '#e87850', 1.5, .88]); p('M-1.52 .98 h.40', null, '#ffd9c7', .03);
    });
  },
  /* a small step for the person behind */
  marche(x, y, z) { Dc.plume(x, y, z, {}, (g, p) => { p('M-.22 .205 H.22 V.25 H-.22 Z', '#d9a566'); p('M-.19 0 L-.16 .205 H-.10 L-.13 0 Z M.19 0 L.16 .205 H.10 L.13 0 Z', '#b98a4e'); p('M-.15 .09 H.15', null, '#b98a4e', .03); }); },

  /* a truck whose bed tilts. (x, y) = the ground under the hinge, at the back; a = angle of the bed in degrees. Gives P(s, h): the place at s metres from the hinge along the bed and h metres above it */
  plateau(x, y, z, a, o = {}) {
    const r = a * Math.PI / 180, c = Math.cos(r), s = Math.sin(r), c0 = o.c || '#1f6fd6'; Dc.ombre(x + 3.4 * z, y, 8 * z);
    Dc.plume(x, y, z, {}, (g, p) => {
      p('M-.15 .80 H7.3 V1.0 H-.15 Z', '#3c4156'); p('M-.10 .98 a.13 .13 0 1 0 .01 0 Z', '#23263a');
      const A = [3.45, .92], B = [4.35 * c + .06 * s, 1.12 + 4.35 * s - .06 * c], m = mix(A, B, .56); g.strokeStyle = '#59627c'; g.lineWidth = .19; g.beginPath(); g.moveTo(...A); g.lineTo(...m); g.stroke(); g.strokeStyle = '#dfe4ee'; g.lineWidth = .10; g.beginPath(); g.moveTo(...m); g.lineTo(...B); g.stroke();
      p('M5.25 .72 V2.75 C5.25 2.92 5.34 3.0 5.5 3.0 H6.75 C6.95 3.0 7.05 2.93 7.12 2.72 L7.42 1.86 L7.92 1.68 C8.05 1.63 8.1 1.55 8.1 1.42 V.55 H5.25 Z', [clair(c0, .2), sombre(c0, .2), 3, .6]); p('M6.15 1.82 V2.68 H6.80 L7.10 1.82 Z', ['#cfe4f5', '#6f8fb5', 2.7, 1.8]); p('M6.0 .8 V2.75 M7.22 1.8 V.85', null, sombre(c0, .35), .03); p('M7.86 1.32 H8.08 V1.08 H7.86 Z', '#fff6cf'); p('M5.3 .50 H8.14 V.74 H5.3 Z', '#d7dce6'); p('M6.22 1.52 h.22', null, sombre(c0, .4), .05);
      for (const w of [.95, 2.05, 6.75]) Dc.roue_(g, w, .5, 0, { n: 6 });
      g.save(); g.translate(0, 1.12); g.rotate(r); p('M-.10 -.12 H5.05 V0 H-.10 Z', ['#b9c1d0', '#7f89a0', 0, -.12]); p('M4.95 0 V.62 M4.95 .58 H4.80', null, '#59627c', .09); p('M4.62 .02 h.30 v.26 h-.30 Z', '#59627c'); g.fillStyle = '#d9a93a'; g.beginPath(); g.arc(4.77, .15, .10, 0, 7); g.fill(); g.restore();
    });
    return { a, r, P: (S, h = 0) => [x + (S * c - h * s) * z, y + (1.12 + S * s + h * c) * z] };
  },

  /* the International Space Station from outside, z = units for one metre (109 m wide): the beam, eight pairs of solar panels, radiators, the modules and the Canadian arm */
  station(x, y, z, o = {}) {
    Dc.plume(x, y, z, o, (g, p) => {
      for (const s of [-1, 1]) for (const a of [34, 49]) for (const t of [-1, 1]) { for (const d of [-3.3, 3.3]) { const X = s * a + d; p(`M${X - 2.5} ${t * 3} H${X + 2.5} V${t * 36} H${X - 2.5} Z`, ['#e0a445', '#a8641c', 36, -36]); let q = ''; for (let i = 1; i < 11; i++) q += `M${X - 2.5} ${t * (3 + i * 3)} h5 `; p(q, null, 'rgba(90,50,10,.45)', .35); } p(`M${s * a} ${t * 1} V${t * 36}`, null, '#dfe4ee', .8); }
      for (const s of [-1, 1]) for (const d of [0, 3.6, 7.2]) p(`M${s * (12 + d) - 1.5} -22 h3 V-3 h-3 Z`, ['#ffffff', '#d3dae6', -3, -22], '#aab3c5', .3);
      p('M-54 -1.9 H54 V1.9 H-54 Z', ['#e6eaf2', '#9aa3b8', 1.9, -1.9]); let q = ''; for (let i = -26; i < 26; i++) q += `M${i * 2.08} ${i % 2 ? -1.7 : 1.7} L${(i + 1) * 2.08} ${i % 2 ? 1.7 : -1.7} `; p(q, null, 'rgba(70,80,110,.55)', .35);
      const M = [[-2.1, -27, 4.2, 12], [-2.0, -14.5, 4, 11], [-2.3, -3, 4.6, 6], [-2.2, 3.4, 4.4, 8.6], [-2.2, 12.4, 4.4, 7.4], [-14.6, 13.4, 11.8, 4.6], [2.8, 13.6, 7.4, 4.4], [-9, -2.4, 6.4, 4.4], [2.8, -2, 5.6, 4]]; for (const [a, b, w, h] of M) p(`M${a + 1} ${b} H${a + w - 1} Q${a + w} ${b} ${a + w} ${b + 1} V${b + h - 1} Q${a + w} ${b + h} ${a + w - 1} ${b + h} H${a + 1} Q${a} ${b + h} ${a} ${b + h - 1} V${b + 1} Q${a} ${b} ${a + 1} ${b} Z`, w > h ? ['#ffffff', '#b3bccd', b + h, b] : '#e6eaf2', '#8a93a8', .35);
      for (const s of [-1, 1]) p(`M${s * 2.2} -24 H${s * 13} V-20.5 H${s * 2.2} Z`, ['#5c74b8', '#33468a', -20.5, -24], '#26356b', .3); p('M-1.4 -31.5 L1.4 -31.5 L1.9 -27 H-1.9 Z', '#8a93a8');
      g.strokeStyle = '#ffffff'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(8, 2); g.lineTo(15, 10); g.lineTo(24, 7.5); g.stroke(); g.fillStyle = '#e23b2e'; for (const [a, b] of [[8, 2], [15, 10], [24, 7.5]]) { g.beginPath(); g.arc(a, b, 1.1, 0, 7); g.fill(); }
    });
  },

  /* inside a module of the station: panels, handrails, a round window with the Earth passing. w x h = the size of the picture, t moves the Earth */
  module(w, h, t = 0, o = {}) {
    const b = D.bords, X = -w / 2 - .1, Y = h / 2 + .1; PN.rect(X, -Y, -X, Y, '#dfe5ee'); const e = h * .15; for (const s of [-1, 1]) { PN.rect(X, s > 0 ? Y - e : -Y, -X, s > 0 ? Y : -Y + e, '#c3ccda'); D.ligne([[X, s * (Y - e)], [-X, s * (Y - e)]], '#9aa5b8', .06); for (let i = -4; i <= 4; i++) { const q = i * 1.62; D.ligne([[q, s * (Y - e)], [q, s * Y]], '#9aa5b8', .05); D.plaque(q + .81, s * (Y - e * .55), 1.2, e * .42, i % 2 ? '#eef2f7' : '#d3dbe6', 1, .06); D.plaque(q + .81, s * (Y - e * 1.0), .9, .10, i % 2 ? '#4f7fd1' : '#e0a445', 1, .05); } }
    for (let i = -4; i <= 4; i++) { const q = i * 1.62; D.ligne([[q, -Y + e], [q, Y - e]], '#c9d1dd', .05); } const [hx, hy, hr] = o.hublot || [w * .26, h * .12, h * .17]; D.ball_([hx, hy], hr * 1.24, '#aab4c6', 1); D.ball_([hx, hy], hr * 1.10, '#7f89a0', 1); for (let i = 0; i < 12; i++) D.ball_([hx + hr * 1.17 * Math.cos(i * Math.PI / 6), hy + hr * 1.17 * Math.sin(i * Math.PI / 6)], hr * .035, '#59627c', 1);
    const [lx, ly, lz] = o.ordi || [-w * .36, h * .10, h * .16]; Dc.plume(lx, ly, lz, {}, (g, p) => { p('M-.2 -.55 C-.5 -1.2 -.1 -1.6 -.3 -2.2', null, '#59627c', .09); p('M-.75 -.5 H.75 V.55 H-.75 Z', '#3c4156'); p('M-.66 -.41 H.66 V.46 H-.66 Z', ['#8fd0ff', '#3f7fd6', .5, -.4]); p('M-.5 .25 H.1 M-.5 .05 H.35 M-.5 -.15 H-.05', null, 'rgba(255,255,255,.85)', .07); p('M-.9 -.62 H.9 V-.5 H-.9 Z', '#6b7590'); });
    D.coupe(() => { const g = D.g; g.beginPath(); g.arc(D.X(hx), D.Y(hy), hr * D.u, 0, 7); }, () => { PN.rect(hx - hr, hy - hr, hx + hr, hy + hr, '#070a1f'); Ph.astre('terre', hx, hy - hr * 2.55, hr * 2.6, { rot: 2.2 + t * .05, jour: 120, lum: 0 }); }); D.ligne([[hx - hr * .55, hy + hr * .35], [hx - hr * .2, hy + hr * .7]], 'rgba(255,255,255,.5)', .07);
  },

  /* a room of a base on the Moon: a wide window, the grey ground and the Earth in a black sky. y = the floor */
  base(y, al = 1, o = {}) {
    const b = D.bords, x = o.x ?? 0, w = o.w || 11, h = o.h || 4.4, yy = o.y ?? 1.2; D.groupe(al, () => {
      PN.rect(b.l - .1, y, b.r + .1, b.h + .1, '#c9d1de'); for (let q = Math.floor(b.l / 2.4) * 2.4; q < b.r; q += 2.4) D.ligne([[q, y], [q, b.h]], '#b3bccd', .06); PN.rect(b.l - .1, b.b - .1, b.r + .1, y, '#8a94aa'); PN.rect(b.l - .1, y - .14, b.r + .1, y, '#aeb7c8'); PN.rect(b.l - .1, y, b.r + .1, y + .26, '#9aa5b8');
      D.plaque(x, yy, w + .5, h + .5, '#e6ebf3', 1, .7); D.plaque(x, yy, w + .24, h + .24, '#7f89a0', 1, .6);
      D.coupe(() => D.rr(D.X(x - w / 2), D.Y(yy + h / 2), w * D.u, h * D.u, .5 * D.u), () => { PN.rect(x - w / 2, yy - h / 2, x + w / 2, yy + h / 2, '#080b20'); const g = D.g; g.fillStyle = '#fff'; for (let i = 0; i < 50; i++) { g.globalAlpha = .3 + .6 * hasard(i + 40); g.beginPath(); g.arc(D.X(x + (hasard(i) - .5) * w), D.Y(yy + (hasard(i + 200) - .3) * h), .7 + hasard(i + 77), 0, 7); g.fill(); } g.globalAlpha = 1; const s = yy - h * .22, col = (a, c, f) => { const P = [[x - w / 2, yy - h]]; for (let q = 0; q <= 40; q++) { const X = x - w / 2 + w * q / 40; P.push([X, s + a * (.5 + .35 * Math.sin(X * f + a * 3) + .2 * Math.sin(X * f * 2.3))]); } P.push([x + w / 2, yy - h]); D.ligne(P, c, 0, 1, { ferme: 1, plein: c }); }; col(.9, '#8d8f9c', .55); col(.45, '#a7a9b5', .9); PN.rect(x - w / 2, yy - h / 2 - .1, x + w / 2, s, '#bcbec8'); for (let i = 0; i < 9; i++) { const X = x - w / 2 + (i + .5) * w / 9 + hasard(i) * .6, Y = s - .2 - hasard(i + 3) * h * .2, r = .2 + .3 * hasard(i + 6); g.fillStyle = '#9da0ad'; g.beginPath(); g.ellipse(D.X(X), D.Y(Y), r * D.u, r * .25 * D.u, 0, 0, 7); g.fill(); } Ph.astre('terre', x + (o.tx ?? w * .3), yy + h * .22, o.tr || h * .15, { rot: 1.1, jour: 150 }); });
      for (const q of [-1 / 6, 1 / 6]) PN.rect(x + q * w - .07, yy - h / 2, x + q * w + .07, yy + h / 2, '#dfe5ee');
    });
  },

  /* the forces on one person, piled up from the same line: on the left those that pull down, on the right those that push up. (x, y) = the middle of the foot, u = newtons for one unit, B and U = [[newtons, colour, name, opacity], ...] from the bottom to the top.
     o.net = opacity of the difference (the net force), o.dessus = 1: the names stand above the piles, without the values, o.vide = opacity of an empty place where the force on the right would be, o.zB and o.zU = how large the names are written */
  pile(x, y, u, B, U, o = {}) {
    const al = o.al ?? 1, e = o.e || .78, w = o.w || .30, z = o.size || .56, C = Dc.C; if (al < .01) return; const aB = B.length ? B[0][3] ?? 1 : 0, aU = U.length ? U[0][3] ?? 1 : 0; D.ligne([[x - e - .45, y], [x + e + .45, y]], INK, .07, al * Math.max(aB, aU));
    const tas = (X, L_, s) => { let b = y; for (const [n, c, nom, a = 1] of L_) { const l = n / u; if (l > .02) { if (s > 0) Dc.vec(X, b, 0, l, c, { al: al * a, w }); else Dc.vec(X, b + l, 0, -l, c, { al: al * a, w }); if (nom && l > .3 && !o.dessus) Dc.mot(nom + '|' + Dc.q(n, 0, 'N'), X + s * (w / 2 + .30), Math.max(b + l / 2, y + z * 1.3), z * ((s > 0 ? o.zU : o.zB) || 1), al * a, { c, w: 750, al: s > 0 ? 'left' : 'right', fleche: nom[0] === 'F' }); } b += l; } return b; };
    const hb = tas(x - e, B, -1), hu = tas(x + e, U, 1);
    if (o.dessus) { if (B.length) Dc.mot(B[0][2], x - e, hb + .40, z, al * aB, { c: B[0][1], w: 750, fleche: 1 }); if (U.length && U[0][0] > 20) Dc.mot(U[0][2], x + e, hu + .40, z, al * aU, { c: U[0][1], w: 750, fleche: 1 }); }
    D.ligne([[x - e - .40, hb], [x + e + .40, hb]], C.Fg, .045, al * aB * .75, { tirets: 1 }); if (o.vide) { D.ligne([[x + e - .22, y + .05], [x + e - .22, y + 588 / u], [x + e + .22, y + 588 / u], [x + e + .22, y + .05]], C.FN, .045, al * o.vide, { tirets: 1 }); }
    if (o.net && Math.abs(hu - hb) > .05) { Dc.vec(x, hb, 0, hu - hb, C.F, { al: al * o.net, w: .13 }); if (o.netnom) Dc.mot(o.netnom, x, Math.max(hu, hb) + (o.netdy ?? .42), z, al * o.net, { c: C.F, w: 750 }); }
    return { hb, hu };
  },

  /* the body of Dc.face as 60 points, one for each kilogram, in metres */
  CORPS: [...[[-.045, 1.64], [.045, 1.64], [-.045, 1.55], [.045, 1.55]], ...Array.from({ length: 30 }, (_, i) => [(i % 5 - 2) * .072, 1.375 - Math.floor(i / 5) * .098]), ...[-1, 1].flatMap(s => [[s * .225, 1.28], [s * .262, 1.13], [s * .268, .93]]), ...[-1, 1].flatMap(s => Array.from({ length: 10 }, (_, i) => { const r = Math.floor(i / 2), x = .088 + r * .004, d = .036 - r * .003; return [s * x + (i % 2 ? d : -d), .74 - r * .145]; }))],
  couleur: n => n > 592 ? '#ffd27a' : n < 584 ? '#a5dcff' : '#8df0b4',      // the number on the screen: more, less or as much as the weight of 588 N
  pomme(x, y, r, al = 1, rot = 0) { Dc.plume(x, y, r, { al, rot }, (g, p) => { p('M0 .72 C-.5 1.05 -1.1 .75 -1.02 -.05 C-.96 -.72 -.45 -1.08 0 -.86 C.45 -1.08 .96 -.72 1.02 -.05 C1.1 .75 .5 1.05 0 .72 Z', ['#f0584a', '#b81f1a', .9, -1]); p('M0 .70 C.02 .95 .06 1.10 .16 1.24', null, '#6b4a32', .13); p('M.10 .98 C.35 1.32 .72 1.25 .82 1.08 C.55 .92 .3 .88 .10 .98 Z', '#5fae4e'); p('M-.62 .42 C-.72 .22 -.72 .02 -.66 -.12', null, 'rgba(255,255,255,.65)', .16); }); },
  /* a small elevator with somebody inside, for a summary: h = its height in units */
  mini(x, y, h, o = {}) { const z = h / 2.75; Dc.plume(x, y, z, {}, (g, p) => { p('M-.92 0 H.92 V2.35 H-.92 Z', 'rgba(222,236,250,.95)'); if (!o.coupe) p('M0 2.5 V2.95', null, '#3b4058', .09); else p('M0 2.5 L.10 2.66 L-.06 2.80', null, '#3b4058', .09); }); PN.balance(x, y, z); Dc.face(x, y + (.06 + (o.haut || 0)) * z, z, { qui: 0, ombre: 0, bras: o.haut ? 1 : 0 }); Dc.plume(x, y, z, {}, (g, p) => { p('M-1.0 2.33 H1.0 V2.52 H-1.0 Z', '#6b7590'); p('M-1.0 -.17 H1.0 V0 H-1.0 Z', '#4b5470'); p('M-.94 0 V2.35 M.94 0 V2.35', null, '#7f89a0', .08); }); }
};

/* the ride of the exercise "nommer": up, a stop, then down. The scale under a person of 60 kg */
const PNtrajet = PN.course([[1.3, 0], [3, 1.2], [4.4, 0], [3, -1.2], [2.4, 0], [3, -1.2], [4.4, 0], [3, 1.2], [1.3, 0]]);
const PLANCHES = { trajet(d) { Dc.sur(d, () => { const G = Dc.graphe({ x: .55, y: -.25, w: 15.0, h: 6.3, xmin: 0, xmax: 25.8, ymin: 480, ymax: 696, xs: [], ys: [516, 588, 660], xt: Dc.tr('temps', 'time'), yt: Dc.tr('affichage (N)', 'reading (N)'), size: .5 }); G.axes(); D.ligne([G.P(0, 588), G.P(25.8, 588)], Dc.C.Fg, .06, 1, { tirets: 1 }); G.trace(t => 60 * (9.8 + PNtrajet.a(t)), Dc.C.FN, 25.8, 1, { w: .16, n: 520 }); }); } };

function creerFilm({ at, SC, _, LG }) {
  const { vu, scn, lab, C, P } = Dc, N = n => Dc.q(n, 0, 'N'), k_ = (t, a, d = .3, e = .2) => seg(t, a - d, a + e);
  /* the ride of steps 5, 6 and 7, in seconds of the ride. It starts slowly enough to be explained, then rises at 4.8 m/s for as long as the first sentence of step 6, and brakes */
  const D5 = at(5, 0, 'haut') - .5, F5 = SC[5].t1, D6 = SC[6].t0, B6 = at(6, 1, 'ralentit') - .3, r6 = Math.min(1, 3.75 / (at(6, 1, 'n516') + .9 - B6)), Q6 = 4.4 + B6 - D6, R = PN.course([[4.4, 1.2], [B6 - D6, 0], [4.4, -1.2], [1.6, 0]]), H7 = R.h(R.fin);
  const T5 = t => t < D5 ? 0 : t < D5 + 1 ? t - D5 : 1 + (t - D5 - 1) * 2.95 / (F5 - D5 - 1), T6 = t => t < B6 ? 4.4 + t - D6 : Math.min(Q6 + (t - B6) * r6, R.fin);
  /* a window on the elevator. o.fl(X, Y, z) draws over it */
  const cage = (v, al, o, x = v ? 0 : -5.5, y = v ? 2.6 : 0, w = v ? 11 : 9.8, h = v ? 6.0 : 7.9) => Dc.vue(x, y, w, h, al, () => { const z = o.z || (v ? 1.64 : 2.0), X = o.x ?? (v ? -.5 : -.1), Y = o.y ?? (v ? -2.55 : -3.0); PN.ascenseur(X, Y, z, { tour: X + 1.28 * z + (v ? 2.6 : 1.75), ...o }); if (o.fl) o.fl(X, Y, z, X + 1.28 * z); });
  const fl = (x, y, l, c, nom, al, o = {}) => { Dc.vec(x, y - l / 2, 0, l, c, { al, w: .19 }); Dc.mot(nom, x + .32, y, o.size || .5, al, { al: 'left', c, w: 750 }); };
  const ici = o => ({ base: o ? -4.75 : -3.15, u: o ? 190 : 165, px: o ? -3.95 : 1.55, e: o ? .62 : .78 });

  return {
    0(t) {
      const v = D.v, al = scn(t, SC[0].t0), T = (i, m) => at(0, i, m), ts = SC[0].beats[1].t0 + .1, ta = T(1, 'n2') + 1.0 - ts, tc = Math.max(.3, T(1, 'n3') - 1.0 - ts - ta), q = PN.course([[ta, 1.2], [tc, 0], [ta, -1.2], [9, 0]]), tau = Math.max(0, t - ts), n = 60 * (9.8 + q.a(tau)), x = v ? .35 : 0, y = v ? -4.0 : -2.75, z = v ? 2.55 : 2.2;
      D.groupe(al, () => { PN.ascenseur(x, y, z, { H: q.h(tau), dit: t < T(0, 'n1') - .2 ? '' : N(n), cdit: PN.couleur(n), tour: v ? 4.75 : 6.6 }); });
      Dc.nom(_('pèse-personne', 'bathroom scale'), v ? 3.2 : 5.6, v ? -5.1 : -3.35, [x + .12 * z, y + .03 * z], .1, { al: al * k_(t, T(0, 'pese')) * (1 - k_(t, ts)), size: v ? .5 : .56, bg: P.sarcelle });
      const X = v ? 0 : 5.5, Y = v ? -5.05 : -1.6; lab(_('au départ : ', 'starting up: ') + N(660), v ? -2.75 : X, v ? Y : Y, al * k_(t, T(1, 'n2')), P.orange, v ? .44 : .56); lab(_('à l’arrivée : ', 'arriving: ') + N(516), v ? 2.85 : X, v ? Y : Y - 1.15, al * k_(t, T(1, 'n3')), P.bleu, v ? .44 : .56);
    },

    1(t) {
      const v = D.v, al = scn(t, SC[1].t0), T = (i, m) => at(1, i, m), k = (i, m, d, e) => k_(t, T(i, m), d, e), sol = v ? -1.75 : -3.35, z = v ? 3.05 : 3.2, x = v ? -3.7 : -7.2, b3 = SC[1].beats[3].t0, ln = seg(t, b3 - .1, b3 + .6), y0 = sol - .10;
      Dc.ciel('jour', al); Dc.nuage(v ? 1.5 : 3.0, v ? 5.0 : 3.3, 2.4, al * .8); Dc.collines(sol, 1.5, al); Dc.arbre(v ? 5.0 : -10.6, sol, v ? .55 : .62, { h: 7, al }); Dc.sol(sol, 'herbe', al); if (ln > 0) PN.base(sol, al * ln, v ? { x: .3, y: 2.9, w: 10.2, h: 4.4, tx: 4.45, tr: .46 } : { x: -4.2, y: 1.35, w: 11.6, h: 4.5, tx: -4.9, tr: .70 });
      Dc.face(x, y0, z, { qui: 0, al }); const kg = k(0, 'kilo', .4, .5), L0 = 4.6, X = v ? 3.55 : -.9, haut = v ? 4.75 : 2.55, u = 588 / L0, pt = i => [x + PN.CORPS[i][0] * z, y0 + PN.CORPS[i][1] * z], a0 = T(1, 'soixante') - .1, a1 = T(1, 'total') + .1, vol = i => (t - (a0 + (a1 - a0) * i / 59)) / .75; let n = 0;
      /* sixty small forces leave the body and pile up */
      for (let i = 0; i < 60; i++) { const [a, b] = pt(i), f = vol(i); D.ball_([a, b], .062, '#ffffff', al * kg * .95); D.ball_([a, b], .045, C.Fg, al * kg); if (f <= 0) Dc.vec(a, b, 0, -.25, C.Fg, { al: al * kg, w: .055, bord: 0 }); else if (f < 1) { const s = ez(f), p = [L(a, X, s), L(b, haut - i * L0 / 60, s) + .9 * Math.sin(Math.PI * s) * (1 - i / 90)]; Dc.vec(p[0], p[1], 0, -.25, C.Fg, { al, w: .07, bord: 0 }); } else n++; }
      const g6 = k(3, 'six', .5, .5), l96 = 96 / u, mo = seg(t, T(3, 'quatre') - .4, T(3, 'quatre') + .3), fin = seg(t, a1 + .4, a1 + .9), tx = v ? -.45 : .5, ta = v ? 'right' : 'left', ts = v ? .60 : .66;
      /* on the Moon, the arrow of the Earth stays behind as a pale shape */
      D.plaque(X, haut - L0 / 2, .60, L0, '#9b7ff0', al * ln * .38, .08); D.ligne([[X - .30, haut], [X - .30, haut - L0], [X + .30, haut - L0], [X + .30, haut], [X - .30, haut]], '#8a68e0', .05, al * ln, { tirets: 1 }); if (n) Dc.vec(X, haut, 0, -L0 * n / 60, C.Fg, { al: al * (1 - ln), w: .42 }); if (mo > 0) Dc.vec(X, haut, 0, -l96 * mo, C.Fg, { al, w: .32 });
      Dc.mot(N(588), X + tx, haut - L0 * .60, ts, al * fin * (1 - .35 * ln), { al: ta, c: C.Fg, w: 750 }); Dc.mot(_('sur Terre', 'on Earth'), X + tx, haut - L0 * .60 - ts * 1.05, ts * .72, al * ln * .8, { al: ta, c: C.Fg, w: 700 }); Dc.mot(N(96), X + tx, haut - l96 * .55, ts, al * mo, { al: ta, c: C.Fg, w: 750 }); lab(_('poids', 'weight'), X, haut + .55, al * k(1, 'poids'), P.violet, v ? .52 : .58);
      /* one kilogram, seen from close */
      const lx = v ? .10 : -3.75, ly = v ? 3.5 : 1.75, lr = v ? 1.40 : 1.65, A = pt(16), lo = al * k(0, 'neuf', .9, 0) * (1 - seg(t, a0 + .4, a0 + 1.0) + seg(t, T(3, 'six') - .9, T(3, 'six') - .4)); D.loupe(A, lx, ly, lr, lo, () => { D.ball('#8d7cc9', 0, .55, .46); D.big('1 kg', 0, .56, .36, 1, { c: '#fff', w: 750, note: false }); const f = L(1.55, 1.55 * 1.6 / 9.8, g6); Dc.vec(0, .10, 0, -f, C.Fg, { w: L(.17, .11, g6) }); }, { bg: ln > .5 ? '#dfe5ee' : '#f3f0ff' }); Dc.mot(Dc.q(g6 > .5 ? 1.6 : 9.8, 1, 'N'), lx, ly - lr - .42, v ? .52 : .58, lo, { c: C.Fg, w: 750 });
      lab('60 kg', x + (v ? 0 : 1.55), v ? sol - .45 : sol + .42, al * k(1, 'soixante'), P.or, (v ? .52 : .58) * (1 + .16 * Math.sin(Math.PI * seg(t, T(3, 'meme') - .1, T(3, 'meme') + 1))));
      /* the formula: the card grows with its lines */
      const a = al * k(2, 'fg'), m1 = k(2, 'g', -.5, .9), cx = v ? 0 : 6.6, W = v ? 10.8 : 7.0, H = v ? 1.5 + 1.4 * m1 : 1.9 + 2.7 * m1, top = v ? -2.72 : 2.45, s = v ? .62 : .72, Y = v ? [-3.45, -4.78] : [1.5, .2, -1.15]; D.carte(cx, top - H / 2, W, H, a); Dc.eq([{ t: 'F~g~', c: C.Fg, w: 750 }, ' = ', { t: 'm', al: .25 + .75 * k(2, 'masse') }, { t: ' g', c: '#c25000', al: k(2, 'g') }], cx, Y[0], s * 1.15, a);
      const moon = g6 > .5, li = ['60 kg × ', { t: Dc.nb(moon ? 1.6 : 9.8, 1) + ' N/kg', c: '#c25000' }], re = { b: [{ t: moon && mo < .5 ? '= ?' : '= ' + N(moon ? 96 : 588), w: 750 }], c: P.violet }; if (v) Dc.eq([...li, ' ', re], cx, Y[1], s, al * m1); else { Dc.eq(li, cx, Y[1], s, al * m1); Dc.eq([re], cx, Y[2], s * 1.08, al * m1); }
      lab(_('Lune', 'Moon'), v ? -4.35 : -9.2, v ? 5.2 : 3.75, al * ln, P.blanc, v ? .5 : .56);
    },

    2(t) {
      const v = D.v, al = scn(t, SC[2].t0), T = (i, m) => at(2, i, m), k = (i, m, d, e) => k_(t, T(i, m), d, e), b2 = SC[2].beats[2].t0, bt = seg(t, b2 - .1, b2 + .5), z = v ? 2.35 : 3.0, u = v ? 230 : 180, W = v ? 11 : 9.8, H = v ? 6.6 : 7.9, wx = v ? 0 : -5.5, wy = v ? 2.3 : 0, sol = v ? -2.75 : -3.35, X = v ? .4 : .3;
      const p1 = seg(t, T(0, 'planche') - .7, T(0, 'planche') + .3), p2 = lin(t, T(0, 'plie') - .3, T(1, 'egale')), p3 = seg(t, T(1, 'egale') + .25, T(1, 'egale') + 1.05), d = .125 * p2, FN = 588 * p2, pas = (a, b, h, q, xa, xb) => [L(xa, xb, q), L(a, b, q) + h * Math.sin(Math.PI * q)], av = pas(.46, PN.fleche(.05, d), .13, p1, -.60, .05), ar = pas(.46, PN.fleche(-.13, d), .12, p3, -.70, -.13), hx = L(L(L(-.65, -.36, p1), -.06, p2), -.03, p3), hy = L(L(L(1.365, 1.25, p1), 1.12, p2), 1.40 - d, p3);
      let O, S; Dc.vue(wx, wy, W, H, al, () => {
        Dc.ciel('jour'); Dc.collines(sol, 1.6); Dc.arbre(v ? -4.6 : -4.0, sol, .6, { h: 6 }); Dc.sol(sol, 'herbe'); const r = seg(t, T(0, 'repousse') - .5, T(0, 'repousse') + .2) * (1 - bt); if (r > 0) Dc.ressort([X, sol], [X, sol + (PN.fleche(0, d) - .036) * z], 5, .30 * z, r * .8, '#7d9ab8'); PN.planche(X, sol, z, d); Dc.perso(X, sol, z, { qui: 1, ombre: 0, pieds: [av, ar], hanche: [hx, hy], pose: { t: 3 + 5 * Math.sin(Math.PI * p2) } });
        if (bt > 0) D.groupe(bt, () => { PN.rect(-W, sol + .55 * z, W, H, '#e9edf4'); PN.rect(-W, sol + .55 * z, W, sol + .70 * z, '#c3cbd8'); for (let i = -3; i < 4; i++) { const q = i * 2.6 + .4; Dc.plume(q, sol + .55 * z, z, {}, (g, p) => { p('M-.36 .55 H.36 V2.0 H-.36 Z', i % 2 ? '#7fa3c9' : '#c98f6b'); p('M-.36 1.75 H.36 M-.27 1.86 H.27 M.22 1.2 V1.05', null, 'rgba(255,255,255,.55)', .025); }); } Dc.sol(sol + .55 * z, 'beton'); const q = seg(t, T(2, 'beton') - .4, T(2, 'beton') + .3), f = [.12, .15 * (1 - q)]; Dc.perso(X, sol + .55 * z, z, { qui: 1, pieds: [f, [-.12, 0]], hanche: [L(-.09, -.02, q), .90], pose: { t: 2 } }); });
        /* the two forces on the person, in the same scale as the piles */
        const g0 = k(0, 'plie', .6, 0), yb = bt > .5 ? .55 : 0, hh = bt > .5 ? [-.02, .90] : [hx, hy]; O = [wx + X + hh[0] * z, wy + sol + (hh[1] + yb + .10) * z]; S = [wx + X + (bt > .5 ? .12 : .05) * z, wy + sol + (bt > .5 ? .55 : PN.fleche(.05, d)) * z];
        Dc.vec(X + hh[0] * z, sol + (hh[1] + yb + .10) * z, 0, -588 / u, C.Fg, { al: g0, w: .22 }); Dc.vec(X + .40 * z, S[1] - wy, 0, FN / u, C.FN, { al: g0, w: .22 });
      });
      const px = v ? 0 : 5.0, py = v ? -5.25 : -2.35, g1 = k(0, 'plie', .6, 0), nm = k(1, 'normale', .3, .2), a2 = al * (1 - bt); PN.pile(px, py, u, [[588, C.Fg, 'F~g~', g1]], [[FN, C.FN, 'F~N~', g1]], { al: a2, size: v ? .54 : .62, e: v ? .85 : .95, w: v ? .30 : .36 });
      lab(_('poids', 'weight'), px - (v ? 3.6 : 3.2), py + 588 / u + (v ? -.1 : .62), a2 * g1, P.violet, v ? .46 : .54); lab(nm > .5 ? _('force normale', 'normal force') : _('poussée|de la planche', 'push|of the plank'), px + (v ? 3.55 : 3.3), py + 588 / u + (v ? -.1 : .62), a2 * g1, P.sarcelle, v ? .46 : .54); Dc.mot('=', px, py + 588 / u / 2, .9, a2 * k(1, 'egale', .1, .4), { w: 750 });
      if (bt > 0) { const q = seg(t, T(2, 'beton') - .15, T(2, 'beton') + .7), r = v ? 2.15 : 3.05, lx = v ? -1.75 : 5.2, ly = v ? -3.35 : .75; D.loupe([S[0] + .02, S[1]], lx, ly, r, al * bt, () => { const h = PN.atomes(q); for (const i of [-2, -1, 0, 1, 2]) Dc.vec(i * 1.04, h - .02, 0, .85 * q, C.FN, { al: k(2, 'beton', -.6, 1.0), w: .16 }); }, { z: v ? .66 : .97 }); if (!v) lab(_('des atomes liés comme par des ressorts', 'atoms linked as if by springs'), lx, -3.35, al * k(2, 'peu', .9, -.3), P.blanc, .52); else lab(_('des atomes|liés comme par|des ressorts', 'atoms linked|as if by|springs'), 3.1, -3.35, al * k(2, 'peu', .9, -.3), P.blanc, .44); }
    },

    3(t) {
      const v = D.v, al = scn(t, SC[3].t0), T = (i, m) => at(3, i, m), k = (i, m, d, e) => k_(t, T(i, m), d, e), z = v ? 2.32 : 2.9, u = v ? 235 : 180, W = v ? 11 : 11.6, H = v ? 6.6 : 7.9, wx = v ? 0 : -4.6, wy = v ? 2.3 : 0, sol = v ? -2.8 : -3.3, X = v ? -1.0 : -.9, b1 = SC[3].beats[1].t0, b2 = SC[3].beats[2].t0;
      const e1 = seg(t, b1 - .1, b1 + .4) * (1 - seg(t, b2 - .3, b2 + .1)), pr = seg(t, T(1, 'appuie') - .1, T(1, 'plus') - .3) * (1 - seg(t, b2 - .7, b2 - .2)), la = seg(t, T(2, 'lavabo') - 1.1, T(2, 'lavabo') - .2), le = seg(t, T(2, 'lavabo') - .1, T(2, 'moins') - .3), A = 100 * pr, B = 100 * le, FN = 588 + A - B, vuN = t > T(0, 'n588') - .25, an = k(0, 'normale');
      Dc.vue(wx, wy, W, H, al, () => { D.monde(X, 0, 1, () => {
        PN.salle(sol, z); const y = sol + PN.EP * z; if (e1 > 0) { PN.marche(-.52 * z, sol, z); } D.ligne([[-.18 * z, sol + .03 * z], [-1.15 * z, sol + .03 * z], [-1.15 * z, sol + (v ? 2.28 : 2.14) * z]], '#3b4058', .05, 1); PN.balance(0, sol, z);
        Dc.perso(0, y, z, { qui: 0, ombre: 0, pose: { t: 18 * la, te: -6 * la }, mains: la > 0 ? [[L(.09, .43, la), L(.80, .84, la)], [L(.05, .38, la), L(.80, .84, la)]] : null, hanche: la > 0 ? [-.05 * la, .905] : null, pieds: la > 0 ? [[.03, 0], [-.04, 0]] : null, coude: -1 });
        if (e1 > 0) D.groupe(e1, () => Dc.perso(-.52 * z, sol + .25 * z, z, { qui: 4, ombre: 0, pose: { t: 9 + 3 * pr, te: 8 }, mains: [[.50, 1.225], [.45, 1.225]], coude: 1 }));
        Dc.vec(-.05 * la * z, y + 1.02 * z, 0, -588 / u, C.Fg, { al: k(0, 'normale', .9, -.4), w: .21 }); Dc.vec(.30 * z, y, 0, FN / u, C.FN, { al: an, w: .21 }); if (A > 4) Dc.vec(-.17 * z, y + 1.43 * z + A / u, 0, -A / u, C.Fa, { w: .17 }); if (B > 4) Dc.vec(.43 * z, y + .87 * z, 0, B / u, C.Fa, { w: .17 });
        Dc.ecran(vuN ? N(FN) : '', -1.15 * z, sol + (v ? 2.34 : 2.20) * z, 1, v ? .56 : .72, { w: v ? 2.5 : 3.1, c: PN.couleur(FN) });
      }); });
      const px = v ? 0 : 6.1, py = v ? -5.2 : -2.0; PN.pile(px, py, u, [[588, C.Fg, 'F~g~', k(0, 'normale', .9, -.4)], [A, C.Fa, A > 60 ? N(100) : '', 1]].map(q => q[2][0] === 'F' ? q : [q[0], q[1], '', q[3]]), [[FN, C.FN, 'F~N~', an], [B, C.Fa, '', 1]], { al, size: v ? .54 : .62, e: v ? .85 : .95, w: v ? .30 : .36 });
      Dc.mot(N(100), px - (v ? 1.3 : 1.45), py + 638 / u, v ? .5 : .58, al * seg(A, 70, 100), { c: C.Fa, w: 750, al: 'right' }); Dc.mot(N(100), px + (v ? 1.3 : 1.45), py + 538 / u, v ? .5 : .58, al * seg(B, 70, 100), { c: C.Fa, w: 750, al: 'left' });
      lab(_('vers le bas', 'down'), px - (v ? 2.3 : 1.85), v ? -1.62 : py - .68, al * an, P.gris, v ? .42 : .5); lab(_('vers le haut', 'up'), px + (v ? 2.3 : 1.85), v ? -1.62 : py - .68, al * an, P.gris, v ? .42 : .5);
    },

    4(t) {
      const v = D.v, al = scn(t, SC[4].t0), T = (i, m) => at(4, i, m), k = (i, m, d, e) => k_(t, T(i, m), d, e), z = v ? 1.05 : 1.3, sol = v ? .35 : -3.35, x0 = v ? -4.3 : -10.2, u = v ? 270 : 230, g0 = al * seg(t, SC[4].t0 + .3, SC[4].t0 + .9);
      const a = L(L(0, 20, seg(t, T(0, 'pente') - .5, T(0, 'penche') + .7)), 40, lin(t, T(2, 'raide') - .3, T(2, 'diminue') + 1.0)), r = a * Math.PI / 180, FN = 588 * Math.cos(r), FT = 588 * Math.sin(r), n = [-Math.sin(r), Math.cos(r)], s = [Math.cos(r), Math.sin(r)], m = v ? .47 : .54;
      Dc.ciel('jour', al); Dc.nuage(v ? 3.4 : -8.6, v ? 5.0 : 3.3, 2.2, al * .8); Dc.collines(sol, v ? 1.3 : 1.6, al); Dc.sol(sol, 'route', al, { ligne: 0 });
      /* the three forces, to the same scale on the truck and in the diagram: weight, normal force, pull of the cable that holds the crate */
      const forces = (x, y) => { Dc.vec(x, y, s[0] * FT / u, s[1] * FT / u, C.T, { al: g0 * seg(a, 2, 8), w: .15 }); Dc.vec(x, y, 0, -588 / u, C.Fg, { al: g0, w: .2 }); Dc.vec(x, y, n[0] * FN / u, n[1] * FN / u, C.FN, { al: g0, w: .2 }); D.ball_([x, y], .11, INK, g0); };
      let c; D.groupe(al, () => { const Q = PN.plateau(x0, sol, z, a), f = Q.P(3.2), h = Q.P(4.77, .15), q = Q.P(3.65, .15); D.ligne([h, q], '#7a5a10', .10); D.ligne([h, q], '#d9a93a', .05); Dc.caisse(f[0], f[1], .9 * z, .9 * z, { rot: r }); c = Q.P(3.2, .45); if (a > 1) { D.ligne([Q.P(0), [x0 + 3.0 * z, sol + 1.12 * z]], INK, .045, .7, { tirets: 1 }); Dc.angle(x0, sol + 1.12 * z, .85 * z, 0, a, '', 1, { w: .06 }); Dc.mot((v ? '' : 'θ = ') + Dc.nb(a) + '°', x0 + (v ? 1.45 : 2.2), sol + 1.12 * z + (v ? .27 : .31), v ? .44 : .48, seg(a, 14, 19), { w: 750 }); } });
      forces(...c);
      /* the diagram, larger; its card opens when the formula comes */
      const gr = seg(t, T(2, 'raide') - .7, T(2, 'raide') - .1), o = seg(t, T(1, 'cos') - 1.1, T(1, 'cos') - .4), cx = v ? L(0, -2.75, o) : L(5.75, 3.05, o), cy = v ? -3.15 : .1, W = v ? L(6.4, 10.9, o) : L(6.4, 9.3, o), e = v ? 1.15 : 1.45, b = [cx - n[0] * e / 2, cy - n[1] * e / 2], l = v ? 1.5 : 1.85, pd = k(0, 'perp', .2, .3), pa = al * k(1, 'partie', .4, .3); D.carte(v ? 0 : 5.75, v ? -3.2 : 0, W, v ? 4.9 : 7.5, g0);
      D.ligne([[b[0] - s[0] * l - n[0] * .08, b[1] - s[1] * l - n[1] * .08], [b[0] + s[0] * l - n[0] * .08, b[1] + s[1] * l - n[1] * .08]], '#7f89a0', .16, g0); Dc.caisse(b[0], b[1], e, e, { rot: r, al: g0 * .42 }); D.ligne([b, [cx, cy]], INK, .05, g0 * pd); Dc.droit(b[0], b[1], v ? .32 : .38, a, g0 * pd, INK);
      if (pa > 0) { const pe = [-n[0] * FN / u, -n[1] * FN / u], pl = [-s[0] * FT / u, -s[1] * FT / u], w = [cx, cy - 588 / u]; D.ligne([[cx + pe[0], cy + pe[1]], w, [cx + pl[0], cy + pl[1]]], '#59607a', .05, pa, { tirets: 1 }); Dc.vec(cx, cy, ...pl, '#a58be3', { al: pa, w: .13, tirets: 1 }); Dc.vec(cx, cy, ...pe, C.Fg, { al: pa, w: .17, tirets: 1 }); const q = v ? 1.05 : 1.2, j = v ? 1.52 : 1.75; Dc.angle(cx, cy, q, -90, -90 + a, '', pa, { w: .055 }); Dc.mot('θ', cx + j * Math.sin(r / 2) + .03, cy - j * Math.cos(r / 2), m * .92, pa, { w: 700 }); Dc.mot('mg cos θ', cx + pe[0] + .24, cy + pe[1] - .02, m, al * k(1, 'cos') * (v ? 1 : 1 - gr), { c: C.Fg, w: 750, al: 'left' }); }
      forces(cx, cy); const p = [cx + n[0] * FN / u, cy + n[1] * FN / u]; Dc.mot('F~N~|' + N(FN), p[0] + .32, p[1] + (v ? -.30 : -.16), m, g0, { c: C.FN, w: 750, al: 'left' }); if (v) Dc.mot('F~g~|' + N(588), cx - .5 - .3 * seg(a, 15, 40), cy - 1.72, m, g0, { c: C.Fg, w: 750, al: 'right' }); else Dc.mot('F~g~ = ' + N(588), cx, cy - 588 / u - .42, m, g0, { c: C.Fg, w: 750 }); Dc.mot('F~T~', cx + s[0] * FT / u + .2, cy + s[1] * FT / u + .05, m, g0 * seg(a, 12, 20), { c: C.T, w: 750, al: 'left' });
      /* the formula, the example, then the graph */
      const X = v ? 2.85 : 7.95, f1 = al * k(1, 'cos'), f2 = al * k(2, 'res', 1.4, -.6), f3 = al * k(2, 'res', .3, .2); Dc.eq([{ t: 'F~N~', c: C.FN, w: 750 }, ' = ', { t: 'mg', c: C.Fg, w: 750 }, ' cos θ'], X, v ? -1.5 : 2.75, v ? .58 : .64, f1);
      const re = { b: [{ t: '= ' + N(553), w: 750 }], c: P.sarcelle }; if (v) { Dc.eq(['588 × cos 20°'], X, -2.75, .54, f2 * (1 - gr)); Dc.eq([re], X, -3.8, .60, f3 * (1 - gr)); } else { Dc.eq(['588 × cos 20°'], X, 1.65, .58, f2); Dc.eq([re], X, .62, .64, f3); }
      const ga = al * gr, G = Dc.graphe({ x: v ? 3.3 : 8.3, y: v ? -3.5 : -1.75, w: v ? 3.2 : 3.1, h: v ? 1.6 : 1.9, xmax: 90, ymax: 700, xs: [0, 30, 60, 90], ys: [0, 588], xt: 'θ (°)', yt: 'F~N~ (N)', size: .40 }); G.axes(ga); G.trace(q => 588 * Math.cos(q * Math.PI / 180), C.FN, 90, ga, { w: .10 }); if (ga > 0) { G.viser(a, FN, ga, '#8a93a8'); G.point(a, FN, C.FN, ga, .16); }
    },

    5(t) {
      const v = D.v, al = scn(t, SC[5].t0), T = (i, m) => at(5, i, m), k = (i, m, d, e) => k_(t, T(i, m), d, e), q = T5(t), n = 60 * (9.8 + R.a(q)), ra = seg(t, D5 + 1.0, D5 + 1.5), b2 = SC[5].beats[2].t0, gl = seg(t, b2 - .5, b2 + .3), bat = (i, m) => 1 + .20 * Math.sin(Math.PI * seg(t, T(i, m) - .1, T(i, m) + .9));
      cage(v, al, { H: R.h(q), dit: N(n), cdit: PN.couleur(n), fl(X, Y, z, bx) { const x = bx + (v ? .75 : .55); fl(x, v ? 1.25 : 1.2, 1.4, C.a, 'a', k(0, 'haut')); Dc.mot(Dc.q(1.2, 1, 'm/s²'), x + (v ? .75 : .85), v ? .15 : .05, v ? .44 : .48, k(0, 'acc'), { c: C.a, w: 750 }); lab(_('au ralenti', 'slow motion'), v ? 4.2 : 3.55, v ? -2.52 : -3.4, ra, P.blanc, v ? .40 : .44); } });
      /* the two forces from the start: the floor's push grows when the car starts */
      const u = v ? 200 : 158, px = v ? L(0, -2.78, gl) : L(4.9, 2.2, gl), py = v ? -4.9 : -2.3, g0 = seg(t, SC[5].t0 + .3, SC[5].t0 + .8), kn = seg(t, b2 + .1, b2 + .7), hb = py + 588 / u;
      PN.pile(px, py, u, [[588, C.Fg, 'F~g~', g0]], [[n, C.FN, 'F~N~', g0]], { al, e: v ? .62 : .74, size: v ? .52 : .58, w: v ? .28 : .34, net: kn, zB: bat(1, 'tire'), zU: bat(1, 'pousse') * bat(2, 'res') }); Dc.mot(N(72), px, py + n / u + .42, v ? .48 : .54, al * k(2, 'net', .2, .2), { c: C.F, w: 750 });
      const X = v ? 2.78 : 7.9, z = v ? .56 : .66, W = v ? 5.3 : 5.0, top = v ? -.85 : 3.2, Y = v ? [-1.45, -2.3, -3.5, -4.55] : [2.45, 1.35, -.35, -1.75], e1 = seg(t, b2 + .1, b2 + .7), e2 = k(2, 'net', .9, -.3), e2b = k(2, 'net', .3, .2), e3 = k(2, 'res', 1.5, -.7), e4 = k(2, 'res', .25, .2), H = v ? 1.25 + .85 * e2 + 2.25 * e3 : 1.6 + 1.15 * e2 + 3.1 * e3; D.carte(X, top - H / 2, W, H, al * e1);
      Dc.eq([{ t: _('F~rés~', 'F~net~'), c: C.F, w: 750 }, ' = ma'], X, Y[0], z * 1.05, al * e1); Dc.eq(['60 × ' + Dc.nb(1.2, 1) + ' = ', { t: N(72), c: C.F, w: 750, al: e2b }], X, Y[1], z, al * e2); Dc.eq([{ t: 'F~N~', c: C.FN, w: 750 }, ' = ', { t: '588', c: C.Fg, w: 750 }, ' + ', { t: '72', c: C.F, w: 750 }], X, Y[2], z, al * e3); Dc.eq([{ b: [{ t: 'F~N~ = ' + N(660), w: 750 }], c: P.sarcelle }], X, Y[3], z * 1.1, al * e4);
    },

    6(t) {
      const v = D.v, al = scn(t, SC[6].t0), T = (i, m) => at(6, i, m), k = (i, m, d, e) => k_(t, T(i, m), d, e), b2 = SC[6].beats[2].t0, ch = seg(t, b2 - .2, b2 + .4), a1 = al * (1 - ch), a2 = al * ch, q = T6(t), a = R.a(q), n = 60 * (9.8 + a), vi = R.v(q), I = ici(v), su = t > T(0, 'n588') - .25, F = q => 60 * (9.8 + R.a(q));
      if (a1 > 0) {
        cage(v, a1, { H: R.h(q), dit: su ? N(n) : _('? N', '? N'), cdit: su ? PN.couleur(n) : '#ffe08a', fl(X, Y, z, bx) { const s = cl(vi / 4.8); if (s > .04) fl(bx + (v ? .7 : .42), v ? 1.35 : 1.3, 1.7 * s, C.v, 'v', 1); const ka = cl(-a / 1.2); if (ka > .1) { Dc.vec(bx + (v ? 1.75 : 1.32), (v ? 1.35 : 1.3) + .68, 0, -1.35 * ka, C.a, { w: .19 }); Dc.mot('a', bx + (v ? 2.05 : 1.62), v ? 1.35 : 1.3, .5, ka, { al: 'left', c: C.a, w: 750 }); } } });
        const eq_ = k(0, 'equilibre', .5, .2), fx = q => q, tm = Math.ceil(R.fin), pa = su ? 1 : 0; PN.pile(I.px, I.base, I.u, [[588, C.Fg, 'F~g~', eq_]], [[n, C.FN, 'F~N~', eq_]], { al: a1, e: I.e, size: v ? .52 : .58, dessus: 1, net: cl(-a / 1.2), w: v ? .28 : .34 });
        const gx = v ? 1.75 : 7.15, gw = v ? 6.6 : 5.7, h = 700 / I.u, G = Dc.graphe({ x: gx, y: I.base + h / 2, w: gw, h, xmax: tm, ymax: 700, xs: [0, 5, 10, 15, 20].filter(q => q <= tm), ys: [0, 588], xt: 't (s)', yt: 'F~N~ (N)', size: v ? .40 : .44 }), g1 = a1 * k(0, 'equilibre', .3, .4); G.axes(g1); D.ligne([G.P(0, 588), G.P(tm, 588)], C.Fg, .05, g1, { tirets: 1 }); G.trace(F, C.FN, q, g1 * pa, { w: .13, n: 400, bout: 1 });
        if (!v) { const V = Dc.graphe({ x: gx, y: 2.72, w: gw, h: 1.65, xmax: tm, ymax: 6, xs: [], ys: [0, 4.8], yt: 'v (m/s)', size: .44 }); V.axes(a1); V.trace(q => R.v(q), C.v, q, a1, { w: .13, n: 300, bout: 1 }); }
      }
      if (a2 > 0) {                                                                       // going up and braking, going down and starting: the same acceleration
        const s0 = b2 + .3, ru = 4.0 / (SC[6].t1 - s0), tq = cl((t - s0) * ru + .2, 0, 4.2), S = PN.course([[4.4, -1.2]]), ga = k(2, 'acc', .6, .1), gt = k(2, 'trajet', .6, .1), w = v ? 11 : 10, h = v ? 5.35 : 7.9;
        [[4.8, H7 - 14, _('monte et freine', 'going up, braking')], [0, H7 - 5, _('descend et démarre', 'going down, starting')]].forEach(([v0, h0, nom], i) => { const n = 60 * (9.8 + S.a(tq)), V = v0 + S.v(tq); cage(v, a2, { x: v ? -.6 : -.3, y: v ? -2.05 : -3.0, z: v ? 1.34 : 2.0, H: h0 + v0 * tq + S.h(tq), dit: N(n), cdit: PN.couleur(n), qui: i ? 6 : 0, fl(X, Y, z, bx) { const s = V / 4.8, m = v ? .3 : 1.1, l = v ? 1.5 : 1.9; if (Math.abs(s) > .05) { Dc.vec(bx + .55, m - l * s / 2, 0, l * s, C.v, { w: .19 }); Dc.mot('v', bx + .55, m + (Math.abs(s) * l / 2 + .34) * (s > 0 ? 1 : 1), .5, 1, { c: C.v, w: 750 }); } Dc.vec(bx + 1.45, m + .7, 0, -1.4, C.a, { w: .19 + .06 * ga }); Dc.mot('a', bx + 1.78, m, .5 + .1 * ga, 1, { al: 'left', c: C.a, w: 750 }); lab(nom, v ? 2.7 : 2.0, v ? -2.2 : -3.42, 1, i ? P.vert : P.bleu, v ? .44 : .52); } }, v ? 0 : i ? 5.3 : -5.3, v ? (i ? -2.9 : 2.9) : 0, w, h); });
      }
    },

    7(t) {
      const v = D.v, al = scn(t, SC[7].t0), T = (i, m) => at(7, i, m), k = (i, m, d, e) => k_(t, T(i, m), d, e), tc = T(0, 'coupe') + .15, fin = SC[7].t1, q = t < tc ? 0 : t < tc + .6 ? t - tc : .6 + (t - tc - .6) * 2.05 / (fin - tc - .6), I = ici(v), h = Math.min(.23, .13 * q), n = t < tc ? 588 : 588 * cl(1 - (t - tc) / .22), br = seg(t, tc + .1, tc + 1.2);
      cage(v, al, { y: v ? -2.55 : -3.35, H: H7 - 4.9 * q * q, dit: N(n), cdit: PN.couleur(n), coupe: t < tc ? null : t - tc, haut: h, bras: 1.15 * br, z: v ? 1.58 : 1.9, fl(X, Y, z, bx) { PN.pomme(X + L(.29, .60, br) * z, Y + (L(.80, 1.12, br) + PN.EP + h * .9) * z, .065 * z, 1, q * .8); Dc.choc(X, Y + 3.15 * z, (t - tc) / .5, 1.1); if (t > tc + .6) { const s = seg(t, tc + .7, tc + 1.2), x = bx + (v ? .75 : .55); Dc.vec(x, 1.95, 0, -1.7, C.a, { al: s, w: .19 }); Dc.mot('a', x + .32, 1.1, .5, s, { al: 'left', c: C.a, w: 750 }); Dc.mot(Dc.q(9.8, 1, 'm/s²'), x + (v ? .75 : .85), -.12, v ? .44 : .48, s, { c: C.a, w: 750 }); lab(_('au ralenti', 'slow motion'), v ? 4.2 : 3.55, v ? -2.52 : -3.4, s, P.blanc, v ? .40 : .44); } } });
      const g0 = seg(t, SC[7].t0 + .3, SC[7].t0 + .8), ze = k(1, 'nulle'); PN.pile(I.px, I.base, I.u, [[588, C.Fg, 'F~g~', g0]], [[n, C.FN, 'F~N~', g0]], { al, e: I.e, size: v ? .52 : .58, dessus: 1, w: v ? .28 : .34, vide: ze }); Dc.mot(N(588), I.px - I.e, I.base - .40, (v ? .42 : .48) * (1 + .25 * Math.sin(Math.PI * seg(t, T(2, 'n588') - .1, T(2, 'n588') + 1))), al * g0, { c: C.Fg, w: 750 }); Dc.mot('F~N~|= 0', I.px + I.e + .34, I.base + 294 / I.u, v ? .46 : .52, al * ze, { c: C.FN, w: 750, al: 'left' });
      /* you and the car fall with the same acceleration */
      const X = v ? 2.05 : 7.0, e1 = k(1, 'nulle', 1.5, -.9), e0 = k(1, 'nulle', .4, .2), e2 = k(1, 'zero', .3, .2), tb = al * k(0, 'tombez', .5, .2), yy = v ? L(-2.7, -1.32, e1) : L(.1, 2.75, e1), l = v ? 1.15 : 1.4; for (const [s, nom] of [[-1, _('toi', 'you')], [1, _('la cabine', 'the car')]]) { const xx = X + s * (v ? 1.9 : 2.0); Dc.vec(xx, yy + l / 2, 0, -l, C.a, { al: tb, w: .19 }); lab(nom, xx, yy - l / 2 - .46, tb, P.orange, v ? .42 : .5); } Dc.mot(Dc.q(9.8, 1, 'm/s²'), X, yy, v ? .46 : .54, tb, { c: C.a, w: 750 });
      const z = v ? .54 : .70, top = v ? -2.85 : 1.05, H = v ? .95 + .85 * e0 : 1.35 + 1.0 * e0 + 1.25 * e2, Y = v ? [-3.33, -4.15] : [.37, -.65, -1.85], nul = { b: [{ t: v ? '= ' + N(0) : 'F~N~ = ' + N(0), w: 750 }], c: P.sarcelle, al: v ? e2 : 1 }; D.carte(X, top - H / 2, v ? 6.7 : 6.4, H, al * e1); Dc.eq([{ t: 'F~N~', c: C.FN, w: 750 }, ' = mg − ma'], X, Y[0], z * 1.05, al * e1); if (v) Dc.eq(['588 − 60 × ' + Dc.nb(9.8, 1) + ' ', nul], X, Y[1], z, al * e0); else { Dc.eq(['588 − 60 × ' + Dc.nb(9.8, 1)], X, Y[1], z, al * e0); Dc.eq([nul], X, Y[2], z * 1.1, al * e2); }
      lab(_('impesanteur', 'weightlessness'), X, v ? -5.2 : -3.35, al * k(2, 'imp'), P.or, v ? .54 : .64);
    },

    8(t) {
      const v = D.v, al = scn(t, SC[8].t0), T = (i, m) => at(8, i, m), k = (i, m, d, e) => k_(t, T(i, m), d, e), b1 = SC[8].beats[1].t0, b3 = SC[8].beats[3].t0, s1 = seg(t, b1 - 1.1, b1 - .3), s3 = seg(t, b3 - .3, b3 + .3), flotte = (x, y, z, o = {}) => Dc.perso(x, y + .05 * Math.sin(t * .9) * z, z, { qui: 2, ombre: 0, rot: .10 + .07 * Math.sin(t * .5), pose: { t: 6, te: 6, j1: [38, -28], j2: [24, -44], b1: [52 + 4 * Math.sin(t * .8), 82], b2: [40, 74] }, ...o });
      if (s1 < 1) D.groupe(al * (1 - s1), () => {                                           // A: the station from close, above the Earth
        Dc.ciel('espace'); Ph.astre('terre', v ? 1 : 2, v ? -15.6 : -15.4, 13.2, { rot: 2.0 + (t - SC[8].t0) * .012, jour: 110, lum: 0 }); const x = v ? 0 : -4.0, y = v ? .9 : 1.15 + .05 * Math.sin(t * .6); PN.station(x, y, v ? .088 : .073, { rot: .05 }); lab(_('altitude : 400 km', 'altitude: 400 km'), v ? 0 : -4.0, v ? -3.1 : -3.2, k(0, 'quatre'), P.bleu, v ? .54 : .58);
        const a = [x, y + .3], r = v ? 1.50 : 2.9; D.loupe(a, v ? 3.85 : 5.6, v ? 4.05 : .35, r, k(0, 'flottent', .5, .3), () => { D.monde(0, 0, v ? .56 : 1.07, () => { PN.module(8, 6.2, t, { hublot: [1.55, .9, .72], ordi: [-1.9, .5, .7] }); flotte(-.35, -2.0, 2.15); }); });
      });
      if (s1 > 0 && s3 < 1) D.groupe(al * s1 * (1 - s3), () => {                            // B: the Earth and the orbit in their true proportions
        Dc.ciel('espace'); const x = v ? 0 : -5.3, y = v ? 1.2 : -.25, r = v ? 3.0 : 3.1, o = r * 6771 / 6371, dep = T(2, 'vite') - .5, A = t < dep ? 0 : (t - dep) * Math.PI * 2 / 15, pos = a => [x + o * Math.sin(a), y + o * Math.cos(a)]; Ph.astre('terre', x, y, r, { rot: 1.6 + t * .02, jour: 130 }); Ph.chemin(x, y, o, .9, { c: '#ffe08a', w: .05 });
        const p = pos(A), ga = k(1, 'g', .4, .3) * (1 - seg(t, dep - .5, dep)), qf = k(2, 'tombe', .5, .2), fi = .84, sf = Math.sin(fi), cf = Math.cos(fi), m = v ? .44 : .50; Dc.nom(_('station : 400 km', 'station: 400 km'), v ? 3.0 : -1.5, v ? 5.25 : 3.72, p, .55, { al: 1 - seg(t, dep - .4, dep), size: m, bg: '#ffffff' });
        /* g up there and on the ground, to the same scale */
        Dc.vec(x, y + o - .16, 0, -8.7 * .17, C.a, { al: ga, w: .19 }); Dc.mot(Dc.nb(8.7, 1), x - .28, y + o - 1.0, m, ga, { c: '#c25000', w: 750, al: 'right' }); Dc.vec(x + r * sf, y + r * cf, -sf * 9.8 * .17, -cf * 9.8 * .17, C.a, { al: ga, w: .19 }); D.ball_([x + r * sf, y + r * cf], .10, '#ffffff', ga); Dc.mot(Dc.nb(9.8, 1), x + r * sf - .62, y + r * cf - 1.45, m, ga, { c: '#c25000', w: 750 });
        const bx = v ? 0 : 5.0, by = v ? -3.5 : .45, bar = (i, n, val) => { const Y = by + (i ? -1 : 1) * (v ? .56 : .85), W = val / 9.8 * (v ? 4.6 : 5.6), X0 = bx - (v ? 1.5 : 1.7); D.big(n, X0 - .3, Y, v ? .5 : .62, ga, { al: 'right', c: '#fff', w: 650 }); D.plaque(X0 + W / 2, Y, W, v ? .62 : .84, C.a, ga, .08); D.big(Dc.q(val, 1, 'm/s²'), X0 + W - .22, Y, v ? .46 : .58, ga, { al: 'right', c: '#fff', w: 750, note: false }); }; bar(0, _('au sol', 'on the ground'), 9.8); bar(1, _('à 400 km', 'at 400 km'), 8.7); lab(_('presque 90 %', 'almost 90%'), bx + (v ? 0 : 1.1), by - (v ? 1.55 : 2.15), ga * k(1, 'presque'), P.orange, v ? .54 : .62);
        if (t > dep - .1) { const q = cl(A, 0, 1.25); D.ligne([[x, y + o], [x + o * q, y + o]], '#ffffff', .06, .9, { tirets: 1 }); for (const f of [.42, .80, 1.18]) if (A > f) { const c = [x + o * f, y + o], d = pos(f); Dc.vec(...c, d[0] - c[0], d[1] - c[1], C.Fg, { al: qf, w: .15 }); D.ball_(c, .07, '#fff', 1); } Dc.vec(p[0], p[1], Math.cos(A) * 1.5, -Math.sin(A) * 1.5, C.v, { w: .17 });
          lab(_('sans gravité, elle irait|tout droit', 'without gravity, it would|go straight'), v ? 2.4 : 3.1, v ? 5.2 : 3.35, seg(t, T(2, 'tombe') - .2, T(2, 'tombe') + .3), P.blanc, v ? .40 : .5); Dc.mot(_('28 000 km/h', '28,000 km/h'), v ? 0 : 5.2, v ? -2.95 : .5, v ? .72 : .95, k(2, 'vite'), { c: '#9cc0ff', w: 750, bord: '#0b1030' }); lab(_('elle tombe', 'it falls'), v ? -2.9 : 5.2, v ? -4.3 : -.95, qf, P.violet, v ? .5 : .58); lab(_('la Terre se courbe', 'the Earth curves away'), v ? 2.4 : 5.2, v ? -4.3 : -2.2, k(2, 'courbe'), P.bleu, v ? .5 : .58); }
        PN.station(p[0], p[1], .0085, { rot: -A });
      });
      if (s3 > 0) D.groupe(al * s3, () => {                                                 // C: two falls side by side
        const w = v ? 11 : 10, h = v ? 5.35 : 7.9, q = .8 + (t - b3) * .2, ka = k(3, 'avec', .4, .2), zz = k(3, 'pousse', .4, .2); Dc.vue(v ? 0 : -5.3, v ? 2.9 : 0, w, h, 1, (W, H) => { const z = v ? 1.72 : 2.35, Y = v ? -2.15 : -3.0; PN.module(W, H, t); PN.balance(-.55 * z, Y, z); D.ligne([[-.36 * z, Y + .03 * z], [.42 * z, Y + .03 * z], [.42 * z, Y + (v ? .50 : .55) * z]], '#3b4058', .05); flotte(-.62 * z, Y + .34 * z, z); Dc.ecran(zz > .3 ? N(0) : '', v ? 1.35 : 1.35, Y + (v ? .74 : .78) * z, 1, v ? .50 : .58, { w: v ? 1.9 : 2.2, c: PN.couleur(0) }); lab(_('elle tombe autour de la Terre', 'it falls around the Earth'), v ? -1.2 : -.6, v ? 2.2 : 3.4, ka, P.bleu, v ? .44 : .52); });
        cage(v, 1, { x: v ? -.6 : -.3, y: v ? -2.2 : -3.35, z: v ? 1.28 : 1.9, H: 46 - 4.9 * q * q, dit: N(0), cdit: PN.couleur(0), coupe: 3, haut: .20 + .03 * Math.sin(t), bras: 1.15, qui: 0, fl(X, Y, z) { lab(_('il tombe vers le sol', 'it falls to the ground'), v ? 2.6 : 2.4, v ? 2.2 : 3.4, ka, P.vert, v ? .44 : .52); } }, v ? 0 : 5.3, v ? -2.9 : 0, w, h);
      });
    },

    bilan(t) {
      const v = D.v, al = scn(t, SC.bilan.t0), T = (i, m) => at('bilan', i, m), k = (i, m, d, e) => k_(t, T(i, m), d, e), p = v ? 2.2 : 4.1, base = v ? -4.2 : -2.95, u = v ? 140 : 205, w = v ? 1.5 : 2.0, Y = v ? 1.0 : .72, hi = v ? 2.5 : 2.3, L588 = base + 588 / u, pas = (m, a, b) => seg(t, T(1, m) + a, T(1, m) + b);
      /* the same person and a crate of the same mass, five situations: at first everything is at rest */
      const h = pas('grandit', -.1, 1.0), b = pas('baisse', .1, 1.2), pe = pas('baisse', 1.3, 2.4), ch = pas('disparait', -.2, .7), E = [[588, 1, _('au repos', 'at rest')], [588 + 72 * h, h, v ? _('a vers|le haut', 'a points|up') : _('a vers le haut', 'a points up')], [588 - 72 * b, b, v ? _('a vers|le bas', 'a points|down') : _('a vers le bas', 'a points down')], [588 * Math.cos(20 * pe * Math.PI / 180), pe, v ? _('pente|de 20°', '20°|slope') : _('pente de 20°', '20° slope')], [588 * (1 - ch), ch, v ? _('chute|libre', 'free|fall') : _('chute libre', 'free fall')]];
      E.forEach(([n, a, nom], i) => {
        const x = (i - 2) * p, H = n / u; if (H > .02) D.plaque(x, base + H / 2, w, H, C.FN, al * .92, .06); D.big(N(n), x, base + (H > .8 ? .42 : H + .42), v ? .44 : .58, al, { c: H > .8 ? '#fff' : C.FN, w: 750, note: false }); D.big(nom, x, base - (v ? .68 : .52), v ? .40 : .46, al * a, { w: 650 });
        D.groupe(al, () => {
          if (i === 3) { const l = v ? 1.9 : 2.9, Q = Dc.rampe(x - l * .47, Y + .08, l, 20 * pe, { c: '#aeb7c8' }), c = Q.P(l * .5); Dc.caisse(c[0], c[1], v ? .74 : .98, v ? .74 : .98, { rot: Q.a }); }
          else if (!i) { const z = hi / 2.35; PN.balance(x, Y, z); D.ligne([[x - .5 * z, Y], [x + .5 * z, Y]], '#8a93a8', .07); Dc.face(x, Y + .06 * z, z, { qui: 0, ombre: 0 }); }
          else PN.mini(x - (v ? .22 : .30) * (i < 3 ? 1 : 0), Y + .16 + (i === 1 ? .18 * h : i === 2 ? -.10 * b : 0), hi, i === 4 && ch > 0 ? { coupe: 1, haut: .2 * ch } : {});
          if (i === 1 || i === 2) Dc.vec(x + (v ? .84 : 1.08), Y + .16 + hi * (i === 1 ? .22 : .72), 0, (i === 1 ? 1 : -1) * hi * .5, C.a, { al: a, w: v ? .15 : .19 });
        });
      });
      const pg = k(0, 'poids', .2, .9), mv = Math.sin(Math.PI * seg(t, T(0, 'mouvement') - .2, T(0, 'mouvement') + 1)), nv = Math.sin(Math.PI * seg(t, T(0, 'normale') + .1, T(0, 'normale') + 1.3)), x0 = -p * 2.5, x1 = p * 2.5; D.ligne([[x0, base], [x1, base]], INK, .07, al); D.ligne([[x0, L588], [L(x0, x1, pg), L588]], '#ffffff', .15, al * .9 * (pg > 0)); D.ligne([[x0, L588], [L(x0, x1, pg), L588]], C.Fg, .085 + .06 * mv, al * (pg > 0), { tirets: 1 });
      lab(_('poids : ', 'weight: ') + N(588), v ? -2.5 : -2.9, v ? 5.1 : 3.78, al * k(0, 'poids'), P.violet, (v ? .50 : .56) * (1 + .12 * mv)); lab(_('force normale', 'normal force'), v ? 2.5 : 2.9, v ? 5.1 : 3.78, al * k(0, 'normale'), P.sarcelle, (v ? .50 : .56) * (1 + .12 * nv));
    }
  };
}
