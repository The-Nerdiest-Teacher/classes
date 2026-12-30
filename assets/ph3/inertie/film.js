/* The first law: inertia. The numbers of the scenes:
   four surfaces: a puck that starts at 5 m/s stops after 2, 5 and 25 m: it loses 6.25, 2.5 and 0.50 m/s each second, so it stops after 0.8, 2 and 10 s.
   The car at 100 km/h: 420 N from the road, 300 N from the air, 120 N from the rolling of the tires.
   The bus that turns: an arc of 9 m of radius; the ball, straight ahead at the same speed, meets the wall when the bus has turned 26° (after 4.2 m).
   The tablecloth: pulled with 60 m/s²; friction gives the plate 2.9 m/s² for 0.12 s, the time for 0.40 m of cloth to go by: 2 cm on the cloth, then 2 cm on the table.
   The canoe: 100 kg with its paddler. The ship: 30 000 t.
   Voyager 1: 173 times as far from the Sun as the Earth (25.9 billion km); Neptune is 30 times as far. */
Dc.charge('terre');

const IN = {
  R: Math.PI / 180,
  bande(y0, y1, c, al = 1) { const b = D.bords; if (y1 > y0) D.plaque((b.l + b.r) / 2, (y0 + y1) / 2, b.r - b.l + 1, y1 - y0, c, al, 0); },

  /* ---- a city bus, cut open, 10.4 m long, its front to the right. In metres, (x, y) = the road under its middle; its floor is .40 above the road.
     o.d = metres travelled, o.penche = lean of the hanging straps in degrees (positive: forward), o.frein = brake lights; o.f(P) draws the people: P(X, Y) = the place of a point X metres from the middle and Y metres above the floor */
  POTEAUX: [-3.62, -1.12, .74, 2.30], SIEGES: [-4.35, -3.02, -2.12, 1.62, 2.62],
  autobus(x, y, z, o = {}) {
    if ((o.al ?? 1) < .01) return; D.groupe(o.al ?? 1, () => {
      if (o.ombre !== 0) Dc.ombre(x, y, 11 * z);
      Dc.plume(x, y, z, {}, (g, p) => {
        let w = ''; for (let i = 0; i < 6; i++) w += `M${-4.88 + i * 1.50} 1.30 h1.32 v1.02 h-1.32 Z `; const q = this.mur || (this.mur = new Path2D('M-5.12 .40 H5.10 V1.20 L4.95 2.72 H-5.12 Z ' + w)); g.fillStyle = '#eef1f7'; g.fill(q, 'evenodd');
        p(w, 'rgba(190,222,244,.20)', '#4b5165', .045); p('M-5.12 .40 H5.10 V1.02 H-5.12 Z', ['#cdd6e6', '#bcc6d9', 1.0, .4]); p('M-5.12 1.02 H5.10', null, '#aeb9cf', .025);
        p('M-5.12 2.84 H4.80 L4.94 2.66 H-5.12 Z', '#dde3ee'); for (let i = 0; i < 6; i++) { p(`M${-4.80 + i * 1.5} 2.70 h1.14 v.055 h-1.14 Z`, '#fffbe0'); p(`M${-4.74 + i * 1.5} 2.40 h.48 v.20 h-.48 Z M${-4.16 + i * 1.5} 2.40 h.48 v.20 h-.48 Z`, ['#ffd9b8', '#cfe0ff', '#c9efd9', '#ffd0e4', '#ffe7ad', '#ddd2fb'][i], '#b4bed2', .012); }
        for (const X of this.SIEGES) { p(`M${X - .18} .40 V.80 M${X + .12} .40 V.80`, null, '#7d879c', .045); p(`M${X - .28} .78 L${X - .42} 1.46 C${X - .44} 1.55 ${X - .30} 1.57 ${X - .27} 1.49 L${X - .15} .92 Z`, ['#4a7be0', '#2a55b0', 1.5, .8], '#234a9c', .012); p(`M${X - .30} .78 H${X + .24} C${X + .30} .78 ${X + .30} .90 ${X + .23} .90 H${X - .24} Z`, ['#4a7be0', '#2a55b0', .9, .76], '#234a9c', .012); }
        p('M3.74 .40 V1.72', null, '#9aa6bd', .05); p('M4.70 .40 V1.10 C4.70 1.20 4.86 1.24 5.10 1.24 V.40 Z', ['#5b647c', '#3c4156', 1.2, .4]); p('M4.02 .40 V.80', null, '#59627c', .10); p('M3.82 .80 L3.74 1.52 C3.74 1.60 3.86 1.60 3.88 1.52 L3.96 .92 H4.28 V.80 Z', '#3c4156');
        p('M-4.7 2.10 H3.6', null, '#e0a400', .05); for (const X of [-4.7, -2.4, -.2, 1.6, 3.6]) p(`M${X} 2.10 V2.66`, null, '#e0a400', .04); for (const X of this.POTEAUX) { p(`M${X} .40 V2.66`, null, '#e0a400', .055); p(`M${X - .008} .40 V2.66`, null, '#ffd863', .016); }
        const a = (o.penche || 0) * this.R; for (const X of [-4.25, -3.05, -2.5, -1.75, -.55, .05, 1.35, 1.85, 2.85, 3.3]) { g.save(); g.translate(X, 2.10); g.rotate(a); p('M0 0 V-.17', null, '#59627c', .035); p('M-.065 -.31 L0 -.17 L.065 -.31 Z', null, '#f7f8fb', .032); p('M-.083 -.33 L0 -.15 L.083 -.33 Z', null, '#8d96a8', .008); g.restore(); }
      });
      if (o.f) o.f((X, Y) => [x + X * z, y + (.40 + Y) * z]);
      Dc.plume(x, y, z, {}, (g, p) => {
        p('M4.62 1.12 L4.78 1.42', null, '#23222e', .05);
        const q = this.coque || (this.coque = new Path2D('M-5.26 .24 V2.76 C-5.26 2.92 -5.16 3.0 -5.0 3.0 H4.76 C4.94 3.0 5.04 2.92 5.07 2.76 L5.25 1.20 V.24 Z M-5.12 .40 V2.72 C-5.12 2.80 -5.06 2.85 -4.98 2.85 H4.72 C4.84 2.85 4.92 2.80 4.94 2.72 L5.10 1.20 V.40 Z')); g.fillStyle = '#cf3f37'; g.fill(q, 'evenodd'); g.strokeStyle = '#8f2a25'; g.lineWidth = .018; g.stroke(q);
        p('M-5.12 .40 H5.10 V.335 H-5.12 Z', '#59627c'); p('M5.165 1.30 L5.015 2.64', null, '#cfe9f8', .10); p('M5.10 .62 H5.27 V.86 H5.10 Z', '#fff3c4', '#b9a55a', .012); p('M-5.28 .72 H-5.14 V1.08 H-5.28 Z', o.frein ? '#ff3b30' : '#8d2430'); if (o.frein) { g.fillStyle = 'rgba(255,60,40,.35)'; g.beginPath(); g.arc(-5.26, .90, .27, 0, 7); g.fill(); }
        for (const w of [-2.95, 3.05]) { p(`M${w - .64} .30 C${w - .64} 1.20 ${w + .64} 1.20 ${w + .64} .30 Z`, '#a63029'); g.fillStyle = '#17142a'; g.beginPath(); g.arc(w, .48, .56, 0, 7); g.fill(); Dc.roue_(g, w, .48, o.d || 0, { n: 6 }); }
      });
    });
  },
  /* someone who stands on the bus and holds a pole .42 m in front. k = how much the body leans forward (1), or backward (-.5) */
  debout(p, z, k, o = {}) { return Dc.perso(p[0], p[1], z, { ombre: 0, coude: -1, pose: { t: 2 + 25 * k, te: -9 * k, b2: [-4 + 30 * k, 8 + 42 * k] }, pieds: [[.18, 0], [-.16, 0]], hanche: [.01 + .16 * k, .895 - .03 * k * k], mains: [[.40, 1.34], null], ...o }); },
  assis(p, z, k, o = {}) { return Dc.perso(p[0], p[1], z, { ombre: 0, hanche: [-.06, .53], pose: { t: -5 + 24 * k, te: -10 * k, b1: [34 + 14 * k, 70], b2: [30 + 14 * k, 66], j1: [84, 6], j2: [82, 2] }, ...o }); },
  /* the usual passengers. k = their lean; you: an orange jacket */
  TOI: { qui: 0, haut: '#ff8a1f', manches: 1, coiffure: 'court', cheveux: '#2b1a12', bas: '#2f3b63', pied: '#ffffff' }, XT: .32,
  monde(P, z, k, o = {}) {
    this.assis(P(-2.12, 0), z, k * .8, { qui: 5 }); this.debout(P(-1.52, 0), z, k * .9, { qui: 2 }); if (o.sac !== undefined) this.sac(P(1.02 + o.sac, 0), z, 0); this.assis(P(4.10, 0), z, 0, { qui: 6, hanche: [-.02, .50], mains: [[.52, .86], [.56, .92]], pose: { t: 2 + 6 * k, te: 0, j1: [80, 24], j2: [76, 20] } });
    return this.debout(P(this.XT, 0), z, k, this.TOI);
  },
  sac(p, z, rot = 0, al = 1) { Dc.plume(p[0], p[1], z, { rot, al }, (g, q) => { q('M-.15 0 H.15 C.18 0 .19 .04 .18 .1 L.15 .33 C.14 .42 .08 .46 0 .46 C-.08 .46 -.14 .42 -.15 .33 L-.18 .1 C-.19 .04 -.18 0 -.15 0 Z', ['#8a63e0', '#5b3bb0', .46, 0], '#46298f', .012); q('M-.11 .06 H.11 V.21 C.11 .24 .09 .25 .07 .25 H-.07 C-.09 .25 -.11 .24 -.11 .21 Z', '#7a52d3', '#46298f', .01); q('M-.05 .45 C-.05 .53 .05 .53 .05 .45', null, '#46298f', .022); }); },

  /* ---- the same bus from above, without its roof: 9.4 m by 2.55 m. (x, y) = its middle, a = its heading in radians (0: up; positive: to the left) */
  dessus(x, y, z, a, al = 1) {
    Dc.plume(x, y, z, { rot: a, al }, (g, p) => {
      p('M-1.42 3.9 h-.22 v.34 h.22 Z M1.42 3.9 h.22 v.34 h-.22 Z', '#3c4156'); p('M-1.275 -4.35 V4.05 C-1.275 4.5 -1.05 4.72 -.7 4.74 H.7 C1.05 4.72 1.275 4.5 1.275 4.05 V-4.35 C1.275 -4.6 1.15 -4.72 .9 -4.72 H-.9 C-1.15 -4.72 -1.275 -4.6 -1.275 -4.35 Z', '#cf3f37', '#8f2a25', .035);
      p('M-1.14 -4.3 V3.95 C-1.14 4.28 -.96 4.46 -.66 4.48 H.66 C.96 4.46 1.14 4.28 1.14 3.95 V-4.3 C1.14 -4.5 1.04 -4.58 .84 -4.58 H-.84 C-1.04 -4.58 -1.14 -4.5 -1.14 -4.3 Z', ['#e9edf5', '#d3dae7', 4.5, -4.5]); p('M-1.02 4.30 C-.72 4.68 .72 4.68 1.02 4.30 L.94 4.12 C.62 4.42 -.62 4.42 -.94 4.12 Z', '#8fc7ea', '#4b5165', .02);
      const s = (X, Y, w = .92) => { p(`M${X - w / 2} ${Y - .24} h${w} v.46 h${-w} Z`, '#3f70d6', '#234a9c', .02); p(`M${X - w / 2} ${Y - .32} h${w} v.14 h${-w} Z`, '#2a55b0'); }; for (const Y of [-4.05, -3.15, -2.25]) { s(-.66, Y); s(.66, Y); } s(-.66, -1.35); s(-.66, 1.75); s(-.66, 2.55); s(.66, 2.55);
      s(-.60, 3.35, .56); g.strokeStyle = '#23222e'; g.lineWidth = .06; g.beginPath(); g.ellipse(-.60, 3.84, .24, .11, 0, 0, 7); g.stroke(); g.fillStyle = '#8c5a3a'; g.beginPath(); g.arc(-.60, 3.38, .15, 0, 7); g.fill(); g.fillStyle = '#2f3b63'; g.beginPath(); g.ellipse(-.60, 3.28, .26, .14, 0, 0, 7); g.fill(); g.fillStyle = '#2b1a12'; g.beginPath(); g.arc(-.60, 3.40, .135, 0, 7); g.fill();
      p('M.62 3.05 H1.14', null, '#e0a400', .07); p('M1.14 -.95 V.95', null, '#aab4c8', .05);
      for (const [X, Y] of [[-.20, 1.32], [-.20, -.95], [.22, -1.95], [.22, 2.18]]) { g.fillStyle = '#e0a400'; g.beginPath(); g.arc(X, Y, .05, 0, 7); g.fill(); }
    });
  },
  /* the turn: q = angle already turned by the bus (radians). Places in metres: the bus starts at (0, 0) and goes up; the ball goes straight until the wall takes it along. rb, fb = place of the ball in the bus: to the right, forward */
  RAYON: 9, CONTACT: .462, BALLE: .23,
  virage(q) {
    const R = this.RAYON, e = q - Math.sin(q), c = 1 - Math.cos(q); let rb = R * (c * Math.cos(q) + e * Math.sin(q)), fb = R * (e * Math.cos(q) - c * Math.sin(q)); if (q > this.CONTACT) { const h = q - this.CONTACT; rb = 1.14 - this.BALLE; fb = Math.max(-.92, -.29 - 1.85 * Math.sinh(h) * .8); } if (q <= 0) rb = fb = 0;
    const bx = q > 0 ? -R + R * Math.cos(q) : 0, by = R * (q > 0 ? Math.sin(q) : q); return { bx, by, a: Math.max(0, q), rb, fb, x: bx + rb * Math.cos(Math.max(0, q)) - fb * Math.sin(Math.max(0, q)), y: by + rb * Math.sin(Math.max(0, q)) + fb * Math.cos(Math.max(0, q)) };
  },
  /* the street from above, in metres, around the place where the turn begins */
  arc(r, y0 = -46) { const P = [[r - 9, y0], [r - 9, 0]]; for (let i = 1; i <= 40; i++) { const a = i * Math.PI / 80; P.push([-9 + r * Math.cos(a), r * Math.sin(a)]); } P.push([-60, r]); return P; },
  plan(tout = 1, sens = 1) {
    D.plaque(-10, 0, 170, 130, '#c3e2b4', 1, 0); const arc = r => sens > 0 ? this.arc(r) : sens < 0 ? this.arc(r).map(([x, y]) => [-x, y]) : [[r - 9, -60], [r - 9, 60]], ruban = (r0, r1, c) => D.ligne([...arc(r1), ...arc(r0).reverse()], c, .02, 1, { ferme: 1, plein: c }), q = sens < 0 ? [5.4, 16.2, 6.9, 14.8, 10.9] : [1.8, 12.6, 3.2, 11.1, 7.1]; ruban(q[0], q[1], '#e3e6ec'); ruban(q[2], q[3], '#868da0'); D.ligne(arc(q[4]), '#ffe08a', .16, 1, { tirets: 1 });
    const toit = (x, y, w, h, c) => { D.plaque(x + .35, y - .35, w, h, 'rgba(30,40,60,.18)', 1, .1); D.plaque(x, y, w, h, c, 1, .1); D.ligne([[x - w / 2, y], [x + w / 2, y]], 'rgba(40,30,60,.22)', .12); D.plaque(x + w * .25, y + h * .22, .9, .9, 'rgba(255,255,255,.35)', 1, .05); }, feuillu = L_ => { for (const [x, y, r] of L_) { D.ball_([x + .25, y - .25], r, 'rgba(30,50,40,.18)', 1); D.ball_([x, y], r, '#6fb35f', 1); D.ball_([x - r * .25, y + r * .25], r * .55, '#8cc97a', 1); } }; if (!tout) return;
    if (sens <= 0) {
      for (let i = -5; i < 5; i++) toit(-13.1, i * 9 + 3, 8.4, 6.6, ['#8fa3bf', '#c98a6b', '#a9b28a'][mod(i, 3)]); if (!sens) for (let i = -5; i < 5; i++) toit(10.0, i * 9 - 1.5, 8.6, 6.6, ['#c98a6b', '#8fa3bf', '#b9756a'][mod(i, 3)]); else { for (let i = 0; i < 4; i++) toit(10.2, -7.5 - i * 9, 8.6, 6.6, ['#c98a6b', '#8fa3bf', '#b9756a'][i % 3]); for (let i = 0; i < 4; i++) toit(1 + i * 11, 21, 8.4, 6.8, ['#b9756a', '#a9b28a', '#8fa3bf'][i % 3]); }
      feuillu(sens ? [[5.1, -3.0, 1.2], [8.6, 1.8, 1.4], [5.2, -12.0, 1.3], [-8.5, -1.4, 1.2], [-8.5, 7.6, 1.2], [-8.5, -10.4, 1.2], [-4.2, 16.6, 1.3], [12.6, -.6, 1.2]] : [-22, -13, -4, 5, 14, 23].flatMap(y => [[4.9, y + 1.4, 1.2], [-8.4, y + 2.6, 1.2]])); return;
    }
    for (let i = -5; i < 5; i++) toit(10.2, i * 9 - 1.5, 8.6, 6.6, ['#c98a6b', '#8fa3bf', '#b9756a'][mod(i, 3)]); for (let i = 0; i < 4; i++) toit(-15.5, -6.5 - i * 9, 8.6, 6.6, ['#8fa3bf', '#c98a6b', '#a9b28a'][i % 3]); for (let i = 0; i < 4; i++) toit(-7 - i * 11, 19.2, 8.4, 6.8, ['#b9756a', '#a9b28a', '#8fa3bf'][i % 3]);
    feuillu([[5.0, 5.4, 1.3], [4.9, -4.6, 1.2], [5.0, -13.4, 1.3], [-8.4, -2.0, 1.3], [-9.6, -11.2, 1.4], [2.6, 14.6, 1.5], [-1.6, 15.2, 1.2], [-12.4, 14.6, 1.3], [-16, -.6, 1.3]]);
  },
  /* what one sees from the street (o.suit = 0), or from the bus (o.suit = 1: the bus stands still and points up). In a window, around (0, 0); q = angle turned */
  scene(q, z, o = {}) {
    const m = o.m || this.virage(q), [cx, cy] = o.centre || [0, 0], dessin = () => { this.plan(1, o.rue ?? 1); if (o.avant) o.avant(m); this.dessus(m.bx, m.by, 1, m.a); if (o.apres) o.apres(m); Dc.balle('plage', m.x, m.y, this.BALLE + .04, m.rot ?? -m.by * .9, 1); if (o.dessus) o.dessus(m); };
    if (o.suit) D.tourne(0, 0, -m.a, () => D.monde(0, 0, 1, () => { const c = Math.cos(m.a), s = Math.sin(m.a), X = m.bx + cx * c - cy * s, Y = m.by + cx * s + cy * c; D.tourne(0, 0, 0, () => D.monde(-X * z, -Y * z, z, dessin)); })); else D.monde(-cx * z, -cy * z, z, dessin);
    return m;
  },

  /* ---- the four surfaces, from above: a lane from x0 to x1, y = its middle, h = its width; dx = how far the ground has gone back (units) */
  SURF: [{ n: ['asphalte', 'asphalt'], a: 6.25, c: '#59627c' }, { n: ['bois', 'wood'], a: 2.5, c: '#b0702e' }, { n: ['glace', 'ice'], a: .5, c: '#1f7fe0' }, { n: ['coussin d’air', 'air table'], a: .01, c: '#7a4fd6' }],
  surface(i, x0, x1, y, h, al = 1, dx = 0) {
    if (al < .01) return; const w = x1 - x0, m = (x0 + x1) / 2; D.groupe(al, () => {
      D.plaque(m, y, w, h, ['#7b8191', '#dba869', '#e4f1fb', '#f4f6fb'][i], 1, .12); D.coupe(() => D.rr(D.X(x0), D.Y(y + h / 2), w * D.u, h * D.u, .12 * D.u), () => {
        if (i === 0) for (let n = Math.floor((x0 + dx) / .16) - 1; n * .16 - dx < x1; n++) for (let j = 0; j < 3; j++) { const e = n * 3 + j, X = n * .16 - dx + hasard(e) * .16, Y = y + (hasard(e + 77) - .5) * h; D.ball_([X, Y], .018 + .022 * hasard(e + 9), hasard(e + 3) > .5 ? '#979dac' : '#5f6575', 1); }
        if (i === 1) { const k = h / 4; for (let j = 1; j < 4; j++) D.ligne([[x0, y - h / 2 + j * k], [x1, y - h / 2 + j * k]], '#b77f41', .03); for (let j = 0; j < 4; j++) for (let n = Math.floor((x0 + dx) / 3.4) - 1; n * 3.4 - dx < x1 + 1; n++) { const X = n * 3.4 - dx + [0, 1.5, .6, 2.3][j]; D.ligne([[X, y - h / 2 + j * k], [X, y - h / 2 + (j + 1) * k]], '#b77f41', .03); D.ligne([[X + .5, y - h / 2 + (j + .45) * k], [X + 2.2, y - h / 2 + (j + .55) * k]], '#cf9755', .025); } }
        if (i === 2) for (let n = Math.floor((x0 + dx) / .7) - 1; n * .7 - dx < x1; n++) { const X = n * .7 - dx + hasard(n) * .5, Y = y + (hasard(n + 40) - .5) * h * .9, a = (hasard(n + 11) - .5) * .5; D.ligne([[X, Y], [X + .8 + hasard(n + 5), Y + a]], hasard(n + 8) > .5 ? '#ffffff' : '#c3daee', .035); }
        if (i === 3) { for (let n = Math.floor((x0 + dx) / .40) - 1; n * .40 - dx < x1; n++) for (let j = -3; j <= 3; j++) if (Math.abs(j * .27) < h / 2 - .1) D.ball_([n * .40 - dx + .2, y + j * .27], .028, '#a3b0cc', 1); }
      }); if (i === 3) for (const s of [-1, 1]) D.plaque(m, y + s * (h / 2 - .04), w, .10, '#7a4fd6', 1, .05);
    });
  },
  palet(x, y, r, al = 1) { D.ball_([x + r * .12, y - r * .18], r, 'rgba(20,20,40,.28)', al); D.ball_([x, y], r, '#1d1c29', al); D.ring(x, y, r * .74, al, '#ff9d2e', r * .13); D.ball_([x - r * .28, y + r * .30], r * .16, 'rgba(255,255,255,.35)', al); },
  /* seen from the side, for the window of the ice */
  rondelle(x, y, w, al = 1) { Dc.plume(x, y, w, { al }, (g, p) => { p('M-.5 .06 V.26 C-.5 .36 .5 .36 .5 .26 V.06 C.5 -.05 -.5 -.05 -.5 .06 Z', ['#3a3947', '#15141f', .3, 0]); g.fillStyle = '#4a4958'; g.beginPath(); g.ellipse(0, .265, .5, .085, 0, 0, 7); g.fill(); g.strokeStyle = '#6c6b7c'; g.lineWidth = .012; g.stroke(); }); },
  livre(x, y, w, h, al = 1) { Dc.plume(x, y, 1, { al }, (g, p) => { const a = w / 2, b = h / 2, e = h * .13; p(`M${-a + b * .5} ${-b} H${a} V${b} H${-a + b * .5} C${-a - b * .12} ${b} ${-a - b * .12} ${-b} ${-a + b * .5} ${-b} Z`, ['#2f63d6', '#1c3f9e', b, -b]); p(`M${-a + b * .62} ${-b + e} H${a - e * .5} V${b - e} H${-a + b * .62} C${-a + b * .28} ${b - e} ${-a + b * .28} ${-b + e} ${-a + b * .62} ${-b + e} Z`, ['#fffaf0', '#e9dfc9', b - e, -b + e]); for (let i = 1; i < 6; i++) p(`M${-a + b * .5} ${-b + e + (h - 2 * e) * i / 6} H${a - e * .6}`, null, '#d3c7ad', h * .012); }); },

  /* ---- a highway through the rock and the spruces of northern Ontario. y = the edge of the road, dx = metres travelled */
  nord(y, z, dx, al = 1) {
    const b = D.bords, q = dx * z; D.groupe(al, () => {
      Dc.ciel('jour', 1, { y: y + 1.2 * z }); for (let i = 0; i < 4; i++) Dc.nuage(mod(i * 7.3 + 2 - q * .02, b.r - b.l + 6) + b.l - 3, y + (4.1 + .8 * hasard(i)) * z, 1.9 * z, .9); IN.bande(y, y + 1.25 * z, '#8fb9d8'); Dc.collines(y + 1.15 * z, .85 * z, 1, { dx: dx * .6, c: '#9dbfae', c2: '#7fa98f' }); IN.bande(y + .55 * z, y + 1.17 * z, '#a9cfe6'); for (let i = 0; i < 9; i++) { const X = mod(i * 3.7 - q * .12, b.r - b.l + 2) + b.l - 1; D.ligne([[X, y + (.66 + .1 * (i % 4)) * z], [X + .7, y + (.66 + .1 * (i % 4)) * z]], '#d8ecf7', .04); }
      for (let i = Math.floor((b.l + q * .45) / (1.15 * z)) - 1; i * 1.15 * z - q * .45 < b.r + z; i++) Dc.sapin((i * 1.15 + .5 * hasard(i)) * z - q * .45, y + .28 * z, z * .36, { h: 5.2 + 3.2 * hasard(i + 3) });
      for (let i = Math.floor((b.l + q * .62) / (6.5 * z)) - 1; i * 6.5 * z - q * .62 < b.r + 5 * z; i++) Dc.plume((i * 6.5 + 1.5 * hasard(i + 8)) * z - q * .62, y + .12 * z, z * (.85 + .3 * hasard(i)), {}, (g, p) => { p('M-2.3 0 L-2.1 .62 L-1.3 1.02 L-.4 .92 L.3 1.22 L1.3 .84 L2.0 .62 L2.4 0 Z', ['#c9a99b', '#94786f', 1.2, 0]); p('M-2.1 .62 L-1.3 1.02 L-.4 .92 L-.6 .5 L-1.5 .4 Z M.3 1.22 L1.3 .84 L.9 .42 L.1 .6 Z', 'rgba(255,240,230,.32)'); p('M-.4 .92 L-.6 .5 L-.3 0 M1.3 .84 L.9 .42 L1.2 0', null, 'rgba(80,50,50,.35)', .03); });
      IN.bande(y - .02, y + .16 * z, '#8fb77a'); Dc.sol(y, 'route', 1, { dx, z, yl: .78 * z }); D.ligne([[b.l - 1, y - .16 * z], [b.r + 1, y - .16 * z]], '#ffffff', .05 * z);
    });
  },

  /* ---- the dock. (x, y) = the water under the middle of the planks; .85 m above the water */
  quai(x, y, z, w, al = 1) { Dc.plume(x, y, z, { al }, (g, p) => { for (let X = -w / 2 + .35; X < w / 2; X += (w - .7) / 3) p(`M${X - .09} -1.6 V.86 H${X + .09} V-1.6 Z`, ['#8a6242', '#5d3f2a', .86, -1.6]); p(`M${-w / 2} .70 H${w / 2} V.88 H${-w / 2} Z`, ['#c99a63', '#94683c', .88, .7], '#6f4a2a', .015); for (let X = -w / 2 + .3; X < w / 2; X += .3) p(`M${X} .70 V.88`, null, '#7d5733', .015); }); },
  canot(x, y, z, al = 1) { Dc.plume(x, y, z, { al }, (g, p) => { p('M-2.5 .50 C-2.55 .12 -2.2 -.12 -1.6 -.15 H1.6 C2.2 -.12 2.55 .12 2.5 .50 C2.1 .34 1.4 .29 0 .28 C-1.4 .29 -2.1 .34 -2.5 .50 Z', ['#e2574c', '#a8322a', .5, -.15], '#7e211b', .02); p('M-2.5 .50 C-2.1 .34 -1.4 .29 0 .28 C1.4 .29 2.1 .34 2.5 .50', null, '#e9c48c', .05); }); },
  /* the bow of a ship of the Great Lakes, seen from the side; x = its bow at the water, it goes on to the right */
  navire(x, y, z, al = 1) { Dc.plume(x, y, z, { al }, (g, p) => {
    p('M2.6 5.2 V7.9 H9.6 V5.2 Z', ['#ffffff', '#dfe5ef', 7.9, 5.2], '#aab4c8', .03); p('M2.3 7.9 H9.9 V8.15 H2.3 Z', '#cf3f37'); for (let i = 0; i < 6; i++) p(`M${3.0 + i * 1.08} 6.65 h.78 v.72 h-.78 Z`, ['#7f97b8', '#33425f', 7.4, 6.6]); p('M4.6 8.15 V9.6 M4.0 9.1 H5.2', null, '#59627c', .09);
    p('M0 -.6 C-.10 .9 -.42 3.1 -1.05 5.2 H60 V-.6 Z', ['#9b4032', '#5f251c', 5.2, -.4]); p('M-1.05 5.2 L-.90 4.72 H60 V5.2 Z', '#f4f6fb'); p('M.02 -.6 C-.02 .1 -.06 .5 -.10 .82 H60 V-.6 Z', '#2f3040'); p('M-1.05 5.2 H60', null, '#ffffff', .05); for (let X = 0; X < 40; X += 1.1) p(`M${X} 5.2 V5.75`, null, '#dfe5ef', .035); p('M-.9 5.75 H2.6', null, '#dfe5ef', .035);
    p('M1.10 4.48 V3.63 M.88 4.34 H1.32 M1.10 3.63 C.84 3.65 .69 3.80 .66 3.98 M1.10 3.63 C1.36 3.65 1.51 3.80 1.54 3.98', null, '#20202c', .10); for (let i = 0; i < 6; i++) p(`M.55 ${1.05 + i * .42} h.26`, null, '#ffffff', .05); for (let X = 5; X < 40; X += 3.2) p(`M${X} -.6 V4.72`, null, 'rgba(40,10,8,.16)', .04); }); },

  /* ---- the inside of the space station, in a window w by h: panels, a rail, a round window on the Earth */
  station(w, h) {
    const l = -w / 2, r = w / 2, sol = -h / 2 + 1.0, n = Math.round(w / 2.9), e = w / n; D.plaque(0, 0, w + 1, h + 1, '#d9dfea', 1, 0); for (let i = 0; i < n; i++) { const X = l + (i + .5) * e; D.plaque(X, .35, e - .16, h - 1.9, '#f7f9fc', 1, .22); D.plaque(X, .35, e - .34, h - 2.08, '#eceff6', 1, .16); for (const s of [-1, 1]) for (const q of [h / 2 - .85, sol + .50]) D.ball_([X + s * (e / 2 - .34), q], .07, '#aeb7c8', 1); }
    D.plaque(0, h / 2 - .16, w + 1, .32, '#cdd5e2', 1, 0); for (let i = 0; i < n; i++) D.plaque(l + (i + .5) * e, h / 2 - .20, e * .6, .14, '#fffbe6', 1, .07); D.plaque(0, sol - .55, w + 1, 1.3, '#c6cedc', 1, 0); D.plaque(0, sol + .06, w + 1, .12, '#dfe4ed', 1, 0); D.ligne([[l + .3, sol - .52], [r - .3, sol - .52]], '#3f78d8', .13, 1); for (let X = l + .8; X < r; X += 1.7) D.ligne([[X, sol - .52], [X, sol - .76]], '#3f78d8', .10, 1);
  },
  hublot(x, y, r) { D.ball_([x, y], r + .20, '#aab3c5', 1); D.ball_([x, y], r + .10, '#e7ebf2', 1); D.coupe(() => { const c = D.g; c.beginPath(); c.arc(D.X(x), D.Y(y), r * D.u, 0, 7); }, () => { D.plaque(x, y, 2 * r + .2, 2 * r + .2, '#0b1030', 1, 0); for (let i = 0; i < 14; i++) D.ball_([x + (hasard(i + 5) * 2 - 1) * r, y + hasard(i + 31) * r], .025, '#ffffff', .8); Dc.astre('terre', x - .25 * r, y - 1.72 * r, 1.75 * r, 1, .3); }); },
  coffre(x, y, z, al = 1, rot = 0) { Dc.plume(x, y, z, { al, rot }, (g, p) => { p('M-.62 -.55 H.62 V.55 H-.62 Z', ['#eef1f7', '#c9d1e0', .55, -.55], '#8d98b0', .03); p('M-.62 -.55 h.2 v.2 h-.2 Z M.42 -.55 h.2 v.2 h-.2 Z M-.62 .35 h.2 v.2 h-.2 Z M.42 .35 h.2 v.2 h-.2 Z', '#7d88a3'); p('M-.62 .12 H.62 M-.62 -.12 H.62', null, '#e0a400', .05); }); },

  /* ---- the set table, seen a little from above. T = height of its front edge, xl and xr = its two ends (units), z = units for one metre, prof = depth of its top (units), h = how low the cloth hangs */
  nappe(xl, xr, T, z, s, o = {}) {
    const prof = o.prof ?? .20 * z, h = o.h ?? .21 * z, al = o.al ?? 1, sol = o.sol ?? T - .75 * z, g = D.g, w = xr - xl, c = .135 * z, xm = o.main ? o.main[0] : xr + .5 * z, ym = o.main ? o.main[1] : T; D.groupe(al, () => {
      Dc.plume(0, 0, 1, {}, (_g, p) => { for (const X of [xl + .12 * z, xr - .17 * z]) { p(`M${X + .02} ${T + prof * .7} V${sol + prof * .8} h${.04 * z} V${T + prof * .7} Z`, '#7e5630'); p(`M${X} ${T} V${sol} h${.055 * z} V${T} Z`, ['#b67c43', '#8c5a2e', T, sol]); } p(`M${xl} ${T} L${xl + .05 * z} ${T + prof} H${xr - .05 * z} L${xr} ${T} Z`, ['#e6b87a', '#d39b5b', T + prof, T], '#a8733b', .02); p(`M${xl} ${T} H${xr} V${T - .075 * z} H${xl} Z`, ['#c98d50', '#a96f38', T, T - .075 * z]); });
      if (s >= w + .02 && !o.vol) return; const x0 = xl + Math.max(s, 0), tissu = (poly, y0, y1, n) => { D.coupe(() => { g.beginPath(); poly.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](D.X(q[0]), D.Y(q[1]))); g.closePath(); }, () => { g.fillStyle = '#fcf6ee'; g.fillRect(D.X(xl - 2), D.Y(y1), (w + 4 * z) * D.u, (y1 - y0) * D.u); g.fillStyle = 'rgba(207,63,55,.52)'; for (let i = -1; xl + s + i * 2 * c < xm + 1; i++) g.fillRect(D.X(xl + s + i * 2 * c), D.Y(y1), c * D.u, (y1 - y0) * D.u); for (let j = 0; j < n; j += 2) g.fillRect(D.X(xl - 2), D.Y(y0 + (j + 1) * (y1 - y0) / n), (w + 4 * z) * D.u, (y1 - y0) / n * D.u); }); };
      if (x0 < xr) {
        const b = []; for (let i = 0; i <= 24; i++) b.push([L(xr, x0, i / 24), T - h + .02 * z * Math.sin(i * 1.7 + s * 2)]); tissu([[x0, T], [xr, T], ...b], T - h, T, 3); for (let i = 0; i < 9; i++) { const X = xl + s + (i + .6) * w / 9; if (X < xr - .05 && X > x0) D.ligne([[X, T - .02], [X + .03 * z, T - h + .03]], 'rgba(90,30,30,.13)', .05); }
        tissu([[x0, T], [x0 + .05 * z, T + prof], [xr - .05 * z, T + prof], [xr, T]], T, T + prof, 3); D.ligne([[x0, T], [xr, T]], 'rgba(120,40,40,.28)', .04);
      }
      /* what already hangs beyond the table goes to the hands */
      if (o.main) { const A = x0 < xr ? xr : x0, P = [[A - .04 * z, T + prof], [xm, ym + .05 * z], [xm, ym - .05 * z], [A + .02 * z, T - h * .95], [A, T]], n = Math.max(2, P.length); if (xm > A + .05) { g.save(); g.beginPath(); P.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](D.X(q[0]), D.Y(q[1]))); g.closePath(); g.fillStyle = '#e9a49d'; g.fill(); g.restore(); for (let i = 0; i < 6; i++) { const y0 = L(T - h * .9, T + prof * .95, i / 5); D.ligne([[A, y0], [xm, ym + (i / 5 - .5) * .08 * z]], i % 2 ? '#fcf6ee' : '#cf3f37', .05); } } }
    });
  },
  tablette(x, y, w, l, al = 1) { Dc.plume(x, y, 1, { al }, (g, p) => { const a = w / 2; for (const s of [-1, 1]) p(`M${s * (a - .30)} -.2 L${s * (a - .34)} ${-l} H${s * (a - .56)} L${s * (a - .62)} -.2 Z`, ['#b67c43', '#8c5a2e', 0, -l]); p(`M${-a} -.27 H${a} V0 H${-a} Z`, ['#dcaa6c', '#b98045', 0, -.27]); p(`M${-a} -.02 H${a}`, null, '#efcb98', .035); }); },
  /* one thing on the table; (x, y) = its foot */
  objet(n, x, y, z, rot = 0, al = 1, t = 0) {
    Dc.plume(x, y, z, { rot, al }, (g, p) => { const E = (a, b, r, s, c, l, w) => { g.beginPath(); g.ellipse(a, b, r, s, 0, 0, 7); if (c) { g.fillStyle = c; g.fill(); } if (l) { g.strokeStyle = l; g.lineWidth = w; g.stroke(); } };
      if (n !== 'bougie') E(.01, 0, { assiette: .145, verre: .05, pichet: .085, bol: .10 }[n], .022, 'rgba(60,20,20,.18)');
      if (n === 'assiette') { E(0, .012, .14, .036, '#d5dbe6'); E(0, .02, .14, .036, '#ffffff', '#c3cbda', .004); E(0, .02, .122, .030, null, '#2f63d6', .006); E(0, .019, .082, .019, '#eef1f7', '#d3d9e5', .003); }
      if (n === 'verre') { p('M-.040 .008 L-.048 .155 H.048 L.040 .008 C.03 0 -.03 0 -.040 .008 Z', 'rgba(205,232,247,.62)', '#8db4cc', .005); p('M-.0415 .012 L-.046 .105 H.046 L.0415 .012 C.03 .004 -.03 .004 -.0415 .012 Z', 'rgba(96,170,220,.55)'); E(0, .105, .046, .009, 'rgba(140,200,236,.9)'); E(0, .155, .048, .010, 'rgba(255,255,255,.4)', '#8db4cc', .005); p('M-.026 .03 L-.030 .135', null, 'rgba(255,255,255,.8)', .008); }
      if (n === 'pichet') { p('M-.066 .01 C-.098 .07 -.082 .14 -.050 .19 L-.056 .245 H.060 L.050 .19 C.082 .14 .098 .07 .066 .01 C.04 -.004 -.04 -.004 -.066 .01 Z', ['#3fae9f', '#1f7f74', .24, 0], '#176259', .004); p('M.052 .21 C.13 .22 .13 .07 .078 .075', null, '#1f7f74', .016); E(.002, .245, .058, .012, '#155f57'); p('M-.055 .05 C-.066 .09 -.058 .13 -.040 .165', null, 'rgba(255,255,255,.55)', .010); }
      if (n === 'bol') { for (const [a, b, c] of [[-.045, .088, '#d8322a'], [.045, .088, '#e8a800'], [0, .105, '#6fae3a']]) { g.fillStyle = c; g.beginPath(); g.arc(a, b, .046, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.arc(a - .014, b + .016, .012, 0, 7); g.fill(); } p('M-.115 .085 C-.10 .02 -.05 .004 0 .004 C.05 .004 .10 .02 .115 .085 Z', ['#ffffff', '#cfd6e4', .085, 0], '#b4bdd0', .004); p('M-.108 .062 C-.06 .072 .06 .072 .108 .062', null, '#2f63d6', .007); }
      if (n === 'bougie') { E(0, .008, .055, .016, '#d9b23a', '#a8841c', .004); p('M-.019 .012 H.019 V.17 H-.019 Z', ['#fffdf4', '#efe3c4', .17, 0], '#d9caa3', .003); if (rot) return p('M0 .17 V.185', null, '#40302a', .005); const f = 1 + .12 * Math.sin(t * 9) + .06 * Math.sin(t * 23); g.fillStyle = 'rgba(255,205,90,.28)'; g.beginPath(); g.arc(0, .215, .062 * f, 0, 7); g.fill(); p('M0 .17 V.185', null, '#40302a', .005); g.save(); g.translate(0, .185); g.scale(1, f); p('M0 0 C-.021 .015 -.014 .035 0 .062 C.014 .035 .021 .015 0 0 Z', '#ffb02e'); p('M0 .003 C-.009 .012 -.006 .022 0 .032 C.006 .022 .009 .012 0 .003 Z', '#fff3c0'); g.restore(); }
    });
  },
  /* the dishes, from left to right: [kind, place in metres from the left end of the table, depth on the table from 0 (front) to 1] */
  LARGE: 1.25, MISE: [['pichet', .15, .62], ['assiette', .40, .26], ['bougie', .60, .72], ['bol', .79, .36], ['verre', 1.00, .50]],
  /* how far a thing has moved (metres) when the cloth has been pulled for q seconds with 60 m/s²; X = its place, so also the length of cloth that must go by */
  bouge(X, q, a = 60, f = 2.94) { const t1 = Math.sqrt(2 * X / (a - f)); if (q <= t1) return .5 * f * q * q; const v1 = f * t1, r = Math.min(q - t1, v1 / f); return .5 * f * t1 * t1 + v1 * r - .5 * f * r * r; },
  /* the room: its wall, its floor (y = where it begins) and a window whose middle is at x */
  salle(x, y, z, al = 1) { const b = D.bords, s = y + .16 * z; IN.bande(b.b - 1, b.h + 1, '#f4e8d4', al); IN.bande(b.b - 1, s, '#cb9d69', al); IN.bande(s, s + .10 * z, '#fffaf0', al); for (let i = 1; i < 5; i++) D.ligne([[b.l - 1, s - .16 * i * z], [b.r + 1, s - .16 * i * z]], '#b98a56', .03, al * .6); },
  /* the cloth in the air, held at (x, y). k = 0: it flies behind the hands; k = 1: it hangs from them */
  volant(x, y, z, k, al = 1) {
    if (al < .01) return; const F = [[0, .03], [-.18, .10], [-.42, .17], [-.66, .08], [-.88, .13], [-.95, -.02], [-.90, -.17], [-.64, -.13], [-.40, -.09], [-.20, -.12], [0, -.03]], H = [[.04, .03], [.10, -.10], [.13, -.28], [.15, -.46], [.17, -.60], [.05, -.64], [-.08, -.61], [-.17, -.63], [-.15, -.44], [-.12, -.22], [-.04, .02]], Q = D.lisse(F.map((p, i) => { const q = mix(p, H[i], k); return [x + q[0] * z, y + q[1] * z]; }), 8, true), g = D.g;
    D.groupe(al, () => { D.ligne(Q, '#b5352d', .035, 1, { ferme: 1, plein: '#fcf6ee' }); D.coupe(() => { g.beginPath(); Q.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](D.X(q[0]), D.Y(q[1]))); g.closePath(); }, () => { g.save(); g.translate(D.X(x), D.Y(y)); g.rotate(L(.08, -.05, k)); g.fillStyle = 'rgba(207,63,55,.52)'; const c = .10 * z * D.u; for (let i = -8; i < 8; i++) { g.fillRect(i * 2 * c, -14 * c, c, 28 * c); g.fillRect(-16 * c, i * 2 * c, 32 * c, c); } g.restore(); }); });
  },
  /* someone who pulls, on the right, turned to the table. m = the hands, from the feet: [in front, height]; k = how much the body leans back */
  tireur(x, y, z, m, k, o = {}) { return Dc.perso(x, y, z, { qui: 4, sens: -1, coude: -1, pose: { t: L(16, -20, k), te: L(-10, 6, k) }, pieds: [[L(.24, .34, k), 0], [L(-.14, -.26, k), 0]], hanche: [L(.02, -.10, k), L(.88, .82, k)], mains: [m, [m[0] + .02, m[1] + .03]], ...o }); },

  /* ---- Voyager 1, in metres, its dish (3.7 m) turned to the left */
  sonde(x, y, z, o = {}) {
    Dc.plume(x, y, z, o, (g, p) => {
      p('M.35 -.35 L6.2 -2.9 M.35 -.62 L6.2 -3.05', null, '#aab4cc', .035); for (let i = 0; i < 13; i++) { const X = .55 + i * .44, a = -.35 - (X - .35) * .436, b = -.62 - (X - .35) * .415; p(`M${X} ${a} L${X + .22} ${b - .09} L${X + .44} ${a - .19}`, null, '#8792b0', .022); } p('M6.1 -3.15 h.35 v.30 h-.35 Z', '#e4e8f1');
      p('M.25 .5 L1.55 2.75', null, '#c3cbdc', .10); p('M1.25 2.35 L1.75 2.05 L2.25 2.85 L1.75 3.15 Z', ['#f4f6fb', '#aeb8cd', 3.1, 2.1], '#7d88a3', .03); p('M2.05 2.95 L2.75 2.75 L2.85 3.0 L2.15 3.22 Z', '#59627c'); p('M1.05 2.05 L.80 2.45', null, '#8792b0', .12); p('M.2 .7 L-.4 3.6 M.3 .7 L1.2 4.1', null, '#dfe5ef', .03);
      p('M.3 -.6 L1.5 -2.6', null, '#c3cbdc', .10); for (let i = 0; i < 3; i++) { g.save(); g.translate(.92 + i * .36, -1.64 - i * .60); g.rotate(-1.03); p('M-.25 -.21 H.25 V.21 H-.25 Z', ['#8792a8', '#4a5268', .21, -.21], '#30364a', .02); p('M-.12 -.21 V.21 M0 -.21 V.21 M.12 -.21 V.21', null, '#30364a', .015); g.restore(); }
      p('M-.12 -.86 L.56 -.80 L.62 0 L.56 .80 L-.12 .86 Z', ['#5b647c', '#2f3448', .85, -.85], '#23222e', .025); p('M.02 -.66 L.44 -.62 L.46 -.10 L.02 -.10 Z', '#d6a93f', '#9a7420', .02); g.fillStyle = '#f0c04a'; g.beginPath(); g.arc(.24, .36, .24, 0, 7); g.fill(); g.strokeStyle = '#a87c1c'; g.lineWidth = .02; g.stroke(); g.beginPath(); g.arc(.24, .36, .15, 0, 7); g.stroke(); g.beginPath(); g.arc(.24, .36, .04, 0, 7); g.stroke();
      p('M-.95 1.85 C-.42 1.35 -.12 .75 -.10 0 C-.12 -.75 -.42 -1.35 -.95 -1.85 Z', ['#dfe5ef', '#8f9ab3', 1.8, -1.8], '#7d88a3', .02); g.fillStyle = '#f7f9fd'; g.beginPath(); g.ellipse(-.95, 0, .50, 1.85, 0, 0, 7); g.fill(); g.strokeStyle = '#c3cbdc'; g.lineWidth = .04; g.stroke(); g.fillStyle = '#e3e8f2'; g.beginPath(); g.ellipse(-.86, -.02, .34, 1.40, 0, 0, 7); g.fill(); g.fillStyle = '#d3dae8'; g.beginPath(); g.ellipse(-.78, -.02, .18, .82, 0, 0, 7); g.fill();
      p('M-.98 1.45 L-2.05 .06 M-.98 -1.45 L-2.05 -.06 M-1.28 .05 L-2.05 0', null, '#7d88a3', .035); p('M-2.22 -.26 L-2.02 -.17 V.17 L-2.22 .26 Z', '#eef1f7', '#7d88a3', .025);
      if (o.jet) for (const s of [1, -1]) { g.globalAlpha = Math.min(1, o.jet); p(s > 0 ? 'M.50 .82 L.42 1.42 L.66 1.40 Z' : 'M.50 -.82 L.42 -1.42 L.66 -1.40 Z', 'rgba(190,225,255,.85)'); g.globalAlpha = 1; }
    });
  },
  etoiles(dx, al = 1) { const b = D.bords, w = b.r - b.l + 1, h = b.h - b.b + 1; for (let i = 0; i < 110; i++) { const p = .2 + .8 * hasard(i + 300), X = b.l - .5 + mod(hasard(i) * w - dx * p, w), Y = b.b - .5 + hasard(i + 100) * h; D.ball_([X, Y], .018 + .034 * hasard(i + 200) ** 3, '#ffffff', al * (.35 + .6 * hasard(i + 50))); } }
};

/* the picture of the list: the cloth has just left the table */
IN.image = () => {
  const z = 5.4, sol = -5.4, T = sol + .74 * z, xl = -9.8, xr = xl + IN.LARGE * z; IN.salle(0, sol, z, 1); IN.nappe(xl, xr, T, z, 99, { sol }); for (const [n, X, p] of IN.MISE) IN.objet(n, xl + (X + .02) * z, T + p * .20 * z, z, 0, 1, .4); const h = [xr + 1.0 * z, T + .22 * z]; IN.volant(h[0], h[1], z, 0); IN.tireur(h[0] + .45 * z, sol, z, [.45, (h[1] - sol) / z], .62);
};

/* five looks at a hanging strap and a glass of water, for the exercise "nommer" */
const PLANCHES = { poignees(d) { Dc.sur(d, () => {
  const V = [[-6.9, 20, 0], [-3.45, 0, 0], [0, -20, 0], [3.45, 20, 1], [6.9, -20, 1]]; for (const [x, a, dos] of V) Dc.vue(x, -.55, 3.25, 6.7, 1, (w, h) => {
    const T = h / 2; D.plaque(0, 0, w + 1, h + 1, '#eef1f7', 1, 0); D.plaque(0, .55, dos ? 2.5 : w + 1, 2.3, '#4b5165', 1, .1); D.plaque(0, .55, dos ? 2.34 : w + 1, 2.14, '#bfe0f4', 1, .08); if (!dos) for (const s of [-1, 1]) D.plaque(s * 1.62, .55, .22, 2.4, '#eef1f7', 1, 0);
    D.plaque(0, T - .22, w + 1, .5, '#dde3ee', 1, 0); D.plaque(0, T - .62, w + 1, .13, '#e0a400', 1, 0); D.tourne(0, T - .62, a * IN.R, () => { D.ligne([[0, T - .62], [0, T - 1.95]], '#59627c', .16); D.ligne([[-.42, T - 2.75], [0, T - 1.95], [.42, T - 2.75]], '#59627c', .24, 1, { ferme: 1 }); D.ligne([[-.42, T - 2.75], [0, T - 1.95], [.42, T - 2.75]], '#ffffff', .15, 1, { ferme: 1 }); });
    const yt = -1.95; D.plaque(0, yt - .72, w + 1, 1.45, '#cdd6e6', 1, 0); D.plaque(0, yt, w + 1, .16, '#8d98b0', 1, 0); const H = 1.22, r0 = .40, r1 = .48, n = .74, e = Math.tan(a * IN.R) * .45; D.ligne([[-r0, yt + .10], [r0, yt + .10], [r1 - .02, yt + .10 + n + e], [-r1 + .02, yt + .10 + n - e]], '#5fb0e0', .02, 1, { ferme: 1, plein: '#7cc0ea' }); D.ligne([[-r1, yt + .08 + H], [-r0, yt + .08], [r0, yt + .08], [r1, yt + .08 + H]], '#7f9fb8', .07);
    const s = Dc.tr; if (dos) { Dc.mot(s('gauche', 'left'), -w / 2 + .14, -T + .90, .37, 1, { al: 'left', w: 650 }); Dc.mot(s('droite', 'right'), w / 2 - .14, -T + .90, .37, 1, { al: 'right', w: 650 }); Dc.mot(s('de l’arrière', 'rear view'), 0, -T + .38, .34, 1, { w: 600, c: GREY }); }
    else { Dc.mot(s('avant', 'front'), .30, -T + .90, .37, 1, { al: 'right', w: 650 }); D.arrow(.44, -T + .90, 1.36, -T + .90, 1, INK, .09); Dc.mot(s('de côté', 'side view'), 0, -T + .38, .34, 1, { w: 600, c: GREY }); }
  });
}); } };

function creerFilm({ at, SC, _, LG }) {
  const { vu, scn, lab, C, P } = Dc, RES = _('F~rés~', 'F~net~'), N = (x, d = 0) => Dc.q(x, d, 'N');
  /* the moments of a step: T(sentence, mark), k = a passage from 0 to 1 around that word (from d seconds before to e after), b = the start of a sentence */
  const ici = (i, t) => { const s = SC[i].t0; return { v: D.v, s, al: scn(t, s), T: (j, m, p = 0) => at(i, j, m) + p, k: (j, m, d = .3, e = .2) => seg(t, at(i, j, m) - d, at(i, j, m) + e), b: j => SC[i].beats[j].t0 }; };
  const passe = (t, a, d = .45) => seg(t, a - d * .4, a + d * .6);                                   // 0 before the moment a, 1 after
  /* the distance for a speed f(time) between a and t */
  const chemin = (f, a, t, n = 80) => { let q = 0; const h = (t - a) / n; for (let i = 0; i < n; i++) q += f(a + (i + .5) * h) * h; return q; };
  /* a push that does not exist: a grey dashed arrow to the point (x, y), then a cross on it */
  const rien = (x, y, l, k, kx, al = 1) => { Dc.vec(x - l, y, l, 0, '#6b7690', { al: al * k, k, w: .20, tirets: 1 }); if (kx > 0) D.croix(x - l * .55, y, .42, al * kx); };
  const nomme = (s, x, y, size, al, c, o) => Dc.mot(s, x, y, size, al, { c, w: 750, ...o });

  return {
    0(t) {
      const { v, al, T, k } = ici(0, t), z = v ? 3.1 : 2.72, y = v ? -4.75 : -4.12, X = v ? -1.35 : -.75, tf = T(0, 'freine') - .1, u = t < tf ? 0 : Math.min(t - tf, 1.35) + .05 * Math.max(0, t - tf - 1.35), v0 = 6.5, d = t < tf ? v0 * (t - tf) : v0 * u - 1.7 * u * u, q = seg(u, .08, 1.0), tp = T(1, 'pousse');
      C2.rue(y + .2 * z, z, al, { dx: d }); let M; IN.autobus(X, y, z, { al, d, penche: 21 * seg(u, .02, .55) + 3 * Math.sin(u * 7) * (u > 0 ? Math.exp(-u * 2) : 0), frein: t > tf, f: p => { M = IN.monde(p, z, q, { sac: .30 * seg(u, .3, 1.3) }); } });
      lab(_('toi', 'you'), M.tete[0] + .02, M.tete[1] + (v ? .82 : .74), al * k(0, 'autobus', .2, .3) * (1 - seg(t, tf - .2, tf + .3)), P.orange, v ? .60 : .62);
      rien(M.epaule[0] - .42, M.epaule[1] - .55, v ? 1.35 : 1.75, k(1, 'pousse', .55, .05), seg(t, tp + .25, tp + .6), al); { const e = al * k(1, 'envoie'), q = [M.tete[0] - (v ? 1.15 : 1.05), M.tete[1] + (v ? .75 : .62)]; D.ball_([M.tete[0] - .48, M.tete[1] + .22], .10, '#ffffff', e); D.ball_([M.tete[0] - .66, M.tete[1] + .33], .15, '#ffffff', e); D.ball_(q, v ? .62 : .56, '#ffffff', e); D.big('?', q[0], q[1], v ? .95 : .88, e, { w: 800, note: false }); }
    },

    1(t) {
      const { v, s, al, T, k, b } = ici(1, t), w = v ? 10.9 : 10.2, h = v ? 4.35 : 5.5, A = v ? [0, 3.5] : [-5.3, 1.25], B = v ? [0, -1.1] : [5.3, 1.25], kb = passe(t, b(1)), S = v ? .56 : .62, l = v ? 1.22 : 1.5;
      const deux = (x, y, e) => { Dc.vec(x, y, 0, l, C.FN, { al: e, k: e, w: .21, nom: 'F~N~', size: S, ou: .72, cote: 1 }); Dc.vec(x, y, 0, -l, C.Fg, { al: e, k: e, w: .21, nom: 'F~g~', size: S, ou: .72, cote: 1 }); };
      Dc.vue(A[0], A[1], w, h, al, () => {
        IN.bande(-4, 4, '#f4e8d4'); D.plaque(-w * .30, h * .16, 2.5, 1.75, '#ffffff', 1, .08); for (const q of [-1, 1]) D.plaque(-w * .30 + q * .59, h * .16, 1.06, 1.52, '#bfe0f4', 1, .04); const y = -h * .21; IN.tablette(0, y, v ? 6.2 : 6.6, 2.4); const e = [w * .27, y + .02]; Dc.plume(e[0], e[1], 1, {}, (g, p) => { p('M-.26 0 L-.33 .52 H.33 L.26 0 Z', ['#d98a5f', '#b4643b', .5, 0]); p('M0 .5 C-.1 .9 -.5 1.0 -.62 1.28 C-.3 1.3 -.05 1.1 0 .75 C.05 1.2 .3 1.5 .55 1.55 C.55 1.2 .2 1.0 0 .5 Z', ['#6fb35f', '#4a8f45', 1.5, .5]); });
        IN.livre(0, y + .30, 2.3, .60); deux(0, y + .30, k(0, 'annulent', .4, .3)); Dc.eq([{ v: 'v', c: C.v, w: 750 }, { t: ' = 0', c: C.v, w: 750 }], -2.35, y + .42, S * 1.1, k(0, 'repos'));
      });
      Dc.vue(B[0], B[1], w, h, al * kb, () => {
        const y = v ? .02 : .18, d = 4.2 * (t - b(1)), x = v ? -1.6 : -1.5, kc = k(2, 'continue'); IN.bande(y + 1.0, 4, '#d5e1f0'); IN.bande(y + .62, y + 1.02, '#f2b632'); IN.bande(-4, y + .64, '#f0f7fd'); for (let i = Math.floor((d - w) / .9) - 1; i * .9 - d < w / 2 + 1; i++) { const X = i * .9 - d + hasard(i) * .5; D.ligne([[X, y + .3 - hasard(i + 7) * 1.0], [X + .55, y + .3 - hasard(i + 7) * 1.0]], '#c4d8ea', .045); if (i % 4 === 0) D.plaque(X, y + 2.0, .10, 2, '#b9c8dc', 1, 0); }
        D.ball_([x, y - .02], .001, '#fff', 0); Dc.ombre(x, y - .02, 2.0); IN.rondelle(x, y - .02, 1.7); deux(x, y + .28, k(1, 'aussi', .4, .3)); Dc.vec(x + .92, y + .30, v ? 2.2 : 2.5, 0, C.v, { al: kc, k: kc, w: .24 }); nomme(Dc.q(8, 0, 'm/s'), x + (v ? 3.3 : 3.6), y + .30, S * 1.06, k(2, 'huit'), C.v, { al: 'left' });
        /* its place after each second, on a small track */
        const q = cl(t - T(2, 'huit') + .4, 0, 3), e = v ? 2.75 : 2.55, x0 = -1.5 * e, Y = -h / 2 + (v ? .52 : .66), ks = k(2, 'huit', .7, -.2); D.ligne([[x0 - .3, Y], [x0 + 3 * e + .3, Y]], '#9fb6cf', .06, ks); for (let i = 0; i <= 3; i++) if (q >= i - .001) { D.ball_([x0 + i * e, Y], .11, C.v, ks); if (i) Dc.cote(x0 + (i - 1) * e + .12, Y + .34, x0 + i * e - .12, Y + .34, Dc.q(8, 0, 'm'), ks * seg(q, i - .02, i), { size: S * .86 }); } IN.palet(x0 + q * e, Y, .19, ks);
      });
      const Y = v ? -4.6 : -3.02, k1 = k(3, 'loi', .3, .3), z = v ? .66 : .86, k2 = k(3, 'nulle'), k3 = k(3, 'vitesse'); D.plaque(0, Y, v ? 10.6 : 14.6, v ? 1.7 : 1.6, P.or, al * k1, .35); D.big(_('première loi de Newton', 'Newton’s first law'), 0, Y, z * .92, al * k1 * (1 - k(3, 'nulle', .7, -.2)), { w: 700, note: false }); const x1 = v ? -3.55 : -4.35; Dc.eq([{ v: RES, c: C.F, w: 750 }, { t: ' = 0', w: 700 }], x1, Y, z, al * k2); D.arrow(x1 + (v ? 1.45 : 1.9), Y, x1 + (v ? 2.15 : 2.95), Y, al * k3, INK, .10); Dc.eq([{ v: 'v', c: C.v, w: 750 }, { t: _(' ne change pas', ' does not change'), w: 700 }], x1 + (v ? 2.5 : 3.45), Y, z, al * k3, { al: 'left' });
    },

    2(t) {
      const { v, s, al, T, k } = ici(2, t), x0 = v ? -5.45 : -10.1, x1 = v ? 5.45 : 10.2, xs = v ? -4.75 : -5.4, m = v ? .385 : .60, H = v ? 2.05 : 1.62, E = v ? 2.55 : 1.86, Y = i => (v ? 3.75 : 2.80) - i * E, r = v ? .27 : .25, S = v ? .56 : .62, tl = T(0, 'cinq') - .1, f = 10 / Math.max(6, T(2, 'metres') - tl), t3 = T(3, 'coussin') + .35, u = .27;
      IN.SURF.forEach((e, i) => {
        const y = Y(i), yp = y - (v ? .34 : 0), a = al * seg(t, s + .1 + i * .3, s + .6 + i * .3), fin = 5 / e.a, q = i < 3 ? cl((t - tl) * f, 0, fin) : cl(t - t3, 0, 60), pos = q => 5 * q - .5 * e.a * q * q, x = xs + pos(q) * m, V = 5 - e.a * q; IN.surface(i, x0, x1, y, H, a);
        lab(_(...e.n), v ? x0 + .16 : x0 + .18, v ? y + .62 : y, a, P.blanc, v ? .50 : .56, { left: 1 }); D.ligne([[xs, yp - (v ? .62 : .70)], [xs, yp + (v ? .55 : .70)]], '#ffffff', .11, a); D.ligne([[xs, yp - (v ? .62 : .70)], [xs, yp + (v ? .55 : .70)]], '#d8322a', .05, a);
        for (let j = 0; j * .5 <= q + .001 && j < 40; j++) { const X = xs + pos(j * .5) * m; if (X < x1 - .1) D.ball_([X, yp], .085, '#ffffff', a), D.ball_([X, yp], .058, C.v, a); }
        const av = i < 3 ? k(0, 'cinq', .7, -.1) : seg(t, t3 - .5, t3 - .1); if (x < x1 + 1) D.coupe(() => D.rr(D.X(x0), D.Y(y + H / 2), (x1 - x0) * D.u, H * D.u, .1 * D.u), () => { if (V > .3) Dc.vec(x + r, yp, V * u, 0, C.v, { al: a * av, k: av, w: .19 }); IN.palet(x, yp, r, a); });
        if (q === 0 || q < .4) nomme(Dc.q(5, 0, 'm/s'), x + r + 5 * u + .15, yp, S, a * av * (1 - seg(q, 0, .4)), C.v, { al: 'left' });
        const dit = [k(1, 'deux'), seg(t, T(1, 'bois') + .7, T(1, 'bois') + 1.2), k(2, 'metres')][i]; if (i < 3 && q >= fin - .01) nomme(Dc.q([2, 5, 25][i], 0, 'm'), i === 2 ? x - .45 : x + .45, yp + (i === 2 ? .02 : 0), S * 1.2, a * dit, INK, { al: i === 2 ? 'right' : 'left' });
        if (i === 3) nomme(_('toujours presque 5 m/s', 'still almost 5 m/s'), v ? x1 - .3 : 2.6, y + (v ? .62 : .43), S * (v ? .92 : .86), a * k(3, 'ralentit'), C.v, { al: v ? 'right' : 'center' });
      });
    },

    3(t) {
      const { v, s, al, T, k } = ici(3, t), z = v ? 1.25 : 1.86, y = v ? -2.0 : -2.05, x = v ? .05 : -1.1, d = 7 * (t - s), u = v ? .0062 : .0086, S = v ? .52 : .62, yc = y - .16 * z, kr = k(1, 'avant', .5, .1), ka = k(2, 'air'), kp = k(2, 'roulement'), kt = k(3, 'annule'), kv = k(0, 'cent');
      IN.nord(y, z, d, al); Dc.auto(x, yc, z, { d, c: '#f0b429', chauffeur: 1, al }); const av = x + 2.18 * z, ar = x - 2.18 * z;
      Dc.vec(av, yc + .42 * z, 420 * u, 0, C.Fa, { al: al * kr, k: kr, w: .25 }); nomme(_('route : ', 'road: ') + N(420), v ? 5.42 : av + .1, v ? yc - .10 : yc + .42 * z + .52, S, al * kr, C.Fa, { al: v ? 'right' : 'left' });
      Dc.vec(ar, yc + .92 * z, -300 * u, 0, C.Ff, { al: al * ka, k: ka, w: .25 }); nomme(_('air', 'air') + _(' : ', ': ') + N(300), ar - .1, yc + .92 * z + .52, S, al * ka, C.Ff, { al: 'right' }); Dc.vec(ar, yc + .22 * z, -120 * u, 0, C.Ff, { al: al * kp, k: kp, w: .25 }); nomme(_('roulement : ', 'rolling: ') + N(120), v ? -5.42 : ar - .1, yc + (v ? -.42 : .22 * z - .48), S, al * kp, C.Ff, { al: v ? 'left' : 'right' });
      const X = v ? -3.75 : -8.35, Y = v ? 4.05 : 2.55, R = v ? 1.25 : 1.22; Dc.cadran(X, Y, R, 100 * seg(t, s, s + .5), 160, { n: 4, unit: 'km/h', al }); D.ring(X, Y, R + .16, al * kv * (1 - k(1, 'route')), GOLD, .09);
      Dc.vec(x - .2 * z, yc + 1.95 * z, v ? 2.0 : 2.5, 0, C.v, { al: al * kv, k: kv, w: .24, nom: 'v', size: S * 1.05, ou: .5 });
      /* the arrows end to end: they cancel out */
      const cx = v ? 1.95 : 5.6, cy = v ? 4.05 : 2.65, W = v ? 6.6 : 8.7, Hc = v ? 2.75 : 2.55, e = v ? .0098 : .0100, X0 = cx - (v ? 2.15 : 4.0); if (kt > 0) { D.carte(cx, cy, W, Hc, al * k(3, 'annule', .6, 0)); const k1 = seg(t, T(3, 'annule') - .3, T(3, 'annule') + .3), k2 = seg(t, T(3, 'annule') + .2, T(3, 'annule') + .7), k3 = seg(t, T(3, 'annule') + .6, T(3, 'annule') + 1.0), y1 = cy + (v ? .78 : .55), y2 = y1 - .62; Dc.vec(X0, y1, 420 * e, 0, C.Fa, { al: al * k1, k: k1, w: .24 }); Dc.vec(X0 + 420 * e, y2, -300 * e, 0, C.Ff, { al: al * k2, k: k2, w: .24 }); Dc.vec(X0 + 120 * e, y2, -120 * e, 0, C.Ff, { al: al * k3, k: k3, w: .24 }); Dc.eq([{ v: RES, c: C.F, w: 750 }, { t: ' = 0', w: 750 }], v ? cx : cx + 2.65, v ? cy - .82 : cy + .05, v ? .66 : .76, al * seg(t, T(3, 'annule') + .9, T(3, 'annule') + 1.3)); if (!v) nomme('420 − 300 − 120 = 0', X0, cy - .82, S * .94, al * k3, INK, { al: 'left', w: 650 }); }
    },

    4(t) {
      const { v, s, al, T, k } = ici(4, t), z = v ? 1.95 : 1.62, y = v ? -4.35 : -3.5, X = v ? -.62 : 0, tf = T(1, 'freine') - .1, tb = T(1, 'bras') - .1, td = T(2, 'demarre') - .1, ta = T(2, 'arriere'), v0 = 8;
      const VB = t => t < tf ? v0 : t < td ? v0 * (1 - cl((t - tf) / (tb + .5 - tf))) : v0 * cl((t - td) / (ta + .9 - td)), VT = t => t < tb ? v0 : t < ta ? v0 * (1 - seg(t, tb, tb + 1.0)) : v0 * seg(t, ta + .2, ta + 1.5), lent = t => t < tf ? .75 : L(.75, .30, seg(t, tf, tf + .5)) + .45 * seg(t, ta + 1.2, ta + 2.2);
      const d = chemin(t => VB(t) * lent(t), s, t), q = t < td ? seg(t, tf + .2, tb + .1) * (1 - seg(t, tb + .55, tb + 1.35)) - .10 * Math.sin(Math.PI * cl((t - tb - 1.2) / .7)) : -.50 * seg(t, td + .2, ta + .15) * (1 - seg(t, ta + .5, ta + 1.6)), pen = t < td ? 20 * seg(t, tf, tf + .5) * (1 - seg(t, tb + .4, tb + .9)) : -14 * seg(t, td, td + .5) * (1 - seg(t, ta + .7, ta + 1.3));
      C2.rue(y + .2 * z, z, al, { dx: d + 2 }); let M; IN.autobus(X, y, z, { al, d, penche: pen, frein: t > tf && t < tb + .9, f: p => { M = IN.monde(p, z, q); } });
      const cx = v ? 0 : .3, cy = v ? 3.75 : 2.85, W = v ? 10.4 : 10.6, H = v ? 2.55 : 2.05, S = v ? .60 : .62, u = v ? .56 : .60, xa = cx - W / 2 + (v ? 3.0 : 3.1), Y = [cy + H * .24, cy - H * .24], km = k(0, 'roule', .1, .4); D.plaque(cx, cy, W, H, 'rgba(255,255,255,.90)', al * km, .3);
      [[_('autobus', 'bus'), VB(t), INK], [_('toi', 'you'), VT(t), '#c25000']].forEach(([n, V, c], i) => { nomme(n, xa - .3, Y[i], S, al * km, c, { al: 'right' }); D.ligne([[xa, Y[i] - .36], [xa, Y[i] + .36]], '#9aa6bd', .05, al * km); if (V > .25) Dc.vec(xa, Y[i], V * u, 0, C.v, { al: al * km, w: .25 }); if (V < .4) nomme('v = 0', xa + .3, Y[i], S * .92, al * km * (1 - cl(V / .4)), C.v, { al: 'left' }); });
      const kg = Math.max(k(1, 'garde') * (1 - seg(t, tb, tb + .4)), k(2, 'repos') * (1 - seg(t, ta + .2, ta + .6))); D.cadreDe(cx, Y[1], W - .4, H * .45, al * kg, GOLD); lab(_('au ralenti', 'slow motion'), v ? 3.9 : 8.85, v ? 1.85 : 3.6, al * (seg(t, tf, tf + .4) * (1 - seg(t, tb + 1.0, tb + 1.4)) + seg(t, td, td + .4) * (1 - seg(t, ta + 1.4, ta + 1.8))), P.gris, v ? .46 : .50);
      rien(M.epaule[0] - .30, M.epaule[1] - .36, v ? 1.05 : .95, k(3, 'lance', .5, .1), seg(t, T(3, 'lance') + .2, T(3, 'lance') + .55), al * (1 - k(3, 'inertie', .2, .3))); lab(_('inertie', 'inertia'), M.tete[0], M.tete[1] + (v ? 1.05 : .98), al * k(3, 'inertie', .1, .35), P.orange, v ? .60 : .62);
    },

    5(t) {
      const { v, s, al, T, k, b } = ici(5, t), F = IN.CONTACT, b1 = b(1), b2 = b(2), b3 = b(3), t1 = T(1, 'droite') + .35, t2 = T(2, 'change') + .5, t3 = T(3, 'pousse') - .25, t4 = T(3, 'suit') + 1.3;
      const q = t < b1 ? L(-.62, 0, cl((t - s) / (b1 - s))) : t < b2 ? F * cl((t - b1 - .15) / (t1 - b1 - .15)) : t < b2 + .55 ? F * (1 - ez(cl((t - b2) / .5))) : t < t3 ? F * cl((t - b2 - .7) / (t2 - b2 - .7)) : L(F, 1.12, ez(cl((t - t3) / (t4 - t3))) * .5 + .5 * cl((t - t3) / (t4 - t3)));
      const A = v ? [0, -3.0, 10.9, 5.6] : [-6.5, 0, 7.7, 8.1], B = v ? [0, 2.85, 10.9, 5.7] : [4.0, 0, 12.9, 8.1], zb = v ? .455 : .585, za = v ? 1.10 : 1.15, m = IN.virage(q), mc = IN.virage(Math.max(F, q)), m0 = IN.virage(F), centre = [-2.7 + (mc.bx - m0.bx) * .85, 1.6 + (mc.by - m0.by) * .85], kl = k(0, 'tourne', .2, .3) * (1 - seg(t, b1 + .1, b1 + .5)), kr = passe(t, b2), kd = k(2, 'droit', .6, .1), kp = seg(t, t3 - .1, t3 + .4), S = v ? .54 : .58;
      const force = (m, l, w) => { const c = Math.cos(m.a), s = Math.sin(m.a); Dc.vec(m.x, m.y, -c * l, -s * l, C.F, { al: kp, k: kp, w }); };
      Dc.vue(B[0], B[1], B[2], B[3], al, () => {
        IN.scene(q, zb, { centre, avant: () => { if (kd > 0) D.ligne([[0, 0], [0, L(0, 13, kd)]], C.v, .16, kd * .9, { tirets: 1 }); }, dessus: m => {
          if (t > b2 + .6 || q > F) { const O = []; for (let i = 0; i <= 40; i++) { const e = IN.virage(Math.max(0, q) * i / 40); O.push([e.x, e.y]); } D.ligne(O, C.v, .20, 1); Dc.balle('plage', m.x, m.y, IN.BALLE + .06, -m.by * .9, 1); } force(m, 3.0, .42);
        } });
        if (kl > 0) { const o = (x, y) => [(x - centre[0]) * zb, (y - centre[1]) * zb], O = []; for (let i = 0; i <= 30; i++) { const a = i / 30 * 1.35; O.push(o(-9 + 9 * Math.cos(a), 5.2 + 5.2 * Math.sin(a) * 1)); } D.ligne(O, '#ffffff', .42, kl * .9, { k: kl }); D.ligne(O, C.v, .24, kl, { k: kl, fleche: 1 }); }
        lab(_('vu de la rue', 'seen from the street'), -B[2] / 2 + .25, B[3] / 2 - .48, 1, P.blanc, S, { left: 1 }); if (v) D.plaque(0, 0, B[2], B[3], '#ffffff', 0, 0);
      });
      Dc.vue(A[0], A[1], A[2], A[3], al, () => {
        const c = v ? [0, .25] : [0, 1.05], e = m => [(m.rb - c[0]) * za, (m.fb - c[1]) * za]; IN.scene(q, za, { suit: 1, centre: c, apres: () => {} }); if (q > .02) { const O = []; for (let i = 0; i <= 30; i++) O.push(e(IN.virage(Math.min(q, F) * i / 30))); D.ligne(O, '#59627c', .07, .9, { tirets: 1 }); const [X, Y] = e(m); Dc.balle('plage', X, Y, (IN.BALLE + .04) * za, -m.by * .9, 1); if (kp > 0) Dc.vec(X, Y, -(v ? 1.7 : 1.75), 0, C.F, { al: kp, k: kp, w: .24 }); }
        const kq = k(1, 'droite', .9, -.3) * (1 - passe(t, b2)); if (kq > 0) { const [X, Y] = e(m); nomme('?', X - .62, Y + .05, .95, kq, INK, { w: 800 }); }
        lab(_('vu de l’autobus', 'seen from the bus'), -A[2] / 2 + .25, A[3] / 2 - .48, 1, P.blanc, S, { left: 1 }); const g1 = v ? 3.2 : 2.55; Dc.mot(_('gauche', 'left'), -g1, v ? -1.9 : -3.55, S * .9, 1, { w: 650 }); Dc.mot(_('droite', 'right'), g1, v ? -1.9 : -3.55, S * .9, 1, { w: 650 });
      });
      const voile = (R, a) => { if (a > .01) D.plaque(R[0], R[1], R[2] + .04, R[3] + .04, '#eef2fa', al * a * .62, .3); }; voile(B, passe(t, b1) * (1 - passe(t, b2))); voile(A, passe(t, b2) * (1 - passe(t, b3)));
      nomme(_('force de la paroi', 'force of the wall'), v ? 0 : A[0], v ? A[1] - 2.42 : A[1] + 1.05, S, al * kp * (v ? 1 : 1), C.F);
    },

    6(t) {
      const { v, s, al, T, k, b } = ici(6, t), b3 = b(3), a1 = al * (1 - passe(t, b3)), a2 = al * passe(t, b3), S = v ? .54 : .60;
      if (a1 > .01) {
        const z = v ? .66 : .92, yw = v ? -2.6 : -2.25, xq = v ? -.25 : -2.0, wq = 4.3, yq = yw + .88 * z, tp = T(1, 'perche'), tc = T(1, 'arretes') - .25, tn = T(1, 'avance') - .35, vc = v ? .34 : .50, vn = v ? .20 : .26, bord = xq - wq / 2 * z;
        const xc = bord - .55 * z - 2.5 * z - (t < tc ? vc * (tc - t) + vc * .5 : vc * .5 * (1 - cl(t - tc)) ** 2), xn0 = xq + (wq / 2 + 1.75) * z, xn = xn0 - vn * (t - tn), hull = xn - .30 * z, recule = Math.max(0, vn * (t - tn - .1));
        Dc.ciel('jour', a1, { y: yw + .9 }); D.groupe(a1, () => { Dc.nuage(v ? -3.6 : -7.4, v ? 3.9 : 3.0, 2.6, .9); Dc.nuage(v ? -.4 : -2.6, v ? 2.4 : 2.2, 2.0, .8); Dc.collines(yw + .95, v ? .9 : 1.0, 1, { c: '#b7d8bd', c2: '#97c39b' }); IN.bande(yw - .1, yw + .97, '#a7d3ef'); for (let i = 0; i < 12; i++) D.ligne([[D.bords.l + i * 1.9 + hasard(i), yw + .25 + .55 * hasard(i + 4)], [D.bords.l + i * 1.9 + hasard(i) + .8, yw + .25 + .55 * hasard(i + 4)]], '#d9eefa', .04); });
        D.groupe(a1, () => { IN.navire(xn, yw, z); IN.quai(xq, yw, z, wq); Dc.perso(xc - .75 * z, yw - .28 * z, z, { qui: 2, ombre: 0, hanche: [0, .50], pose: { t: 4, te: 0, j1: [82, 40], j2: [78, 36], b1: [30, 60], b2: [24, 56] } }); IN.canot(xc, yw, z);
          /* the person on the dock, with a pole: first toward the canoe, then toward the ship */
          const x1 = bord + .75 * z, x2 = xq + (wq / 2 - .85) * z, tm = T(1, 'arretes') + .95, te = tn - .15, mk = cl((t - tm) / Math.max(.6, te - tm)), g = t < tm ? -1 : 1, xp = (t < tm ? x1 : L(x1, x2, ez(mk))) - recule, marche = t > tm && t < te, touche = g < 0 ? seg(t, tp - .2, tc) : seg(t, te - .1, tn), h1 = 1.12, bout = g < 0 ? [xc + 2.42 * z, yw + .42 * z] : [hull + .02 * z, yq + 1.10 * z], main = [xp + g * .34 * z, yq + h1 * z], lib = [xp + g * 1.45 * z, yq + 1.9 * z], e = mix(lib, bout, touche), dir = Math.atan2(e[1] - main[1], e[0] - main[0]), cul = [main[0] - Math.cos(dir) * .75 * z, main[1] - Math.sin(dir) * .75 * z];
          D.ligne([cul, e], '#7a4b22', .085 * z / .9); D.ligne([cul, e], '#c9935a', .045 * z / .9); const p2 = [main[0] + Math.cos(dir) * .30 * z, main[1] + Math.sin(dir) * .30 * z], rel = p => [(p[0] - xp) / z * g, (p[1] - yq) / z]; Dc.perso(xp, yq, z, { ...IN.TOI, sens: g, pose: marche ? { ...Dc.poses('marche', mk * 1.5) } : { t: 6 + 16 * touche, te: -6 * touche, j1: [18 * touche + 6, 4], j2: [-22 * touche - 6, -26 * touche - 6] }, mains: [rel(main), rel(p2)] });
          Dc.sol(yw - .02, 'eau', .86, { t: t * .8 });
        });
        const kc = k(0, 'canot') * (1 - k(2, 'masse', .5, 0)), kn = k(0, 'navire') * (1 - k(2, 'masse', .5, 0)), km = k(2, 'masse'), Xc = xc - .1 * z, Xn = v ? 3.75 : 6.6, yl = v ? yw - 1.0 : yw - .95, ln = v ? 1.25 : 1.75; lab(_('canot', 'canoe'), Xc, yl, a1 * kc, P.blanc, S); lab(_('navire', 'ship'), Xn, yl, a1 * kn, P.blanc, S); lab(Dc.q(100, 0, 'kg'), Xc, yl, a1 * km, P.violet, S * 1.12); lab(Dc.nb(30000) + ' t', Xn, yl, a1 * km, P.violet, S * 1.12);
        const kpc = seg(t, tc - .2, tc + .2) * (1 - seg(t, tc + 1.0, tc + 1.5)), kpn = seg(t, tn, tn + .4); Dc.vec(xc + 2.2 * z, yw + 1.05 * z, -(v ? 1.1 : 1.4), 0, C.Fa, { al: a1 * Math.max(kpc, km), k: Math.max(kpc, km), w: .21 }); Dc.vec(hull + .5 * z, yq + 1.75 * z, v ? 1.1 : 1.4, 0, C.Fa, { al: a1 * kpn, k: kpn, w: .21 });
        const kv = k(2, 'changer'); nomme('v = 0', xc - .1 * z, yw + (v ? 2.0 : 2.15) * z, S, a1 * Math.max(seg(t, tc + 1.0, tc + 1.4), 0), C.v); Dc.vec(v ? Math.min(xn + 4.4 * z, 5.35) : xn + 5.6 * z, yw + 3.0 * z, -ln, 0, C.v, { al: a1 * Math.max(k(0, 'navire'), kv), w: .23, nom: 'v', size: S, ou: .5, cote: -1 });
      }
      if (a2 > .01) {
        const w = v ? 10.9 : 20.8, h = v ? 10.9 : 8.1, z = v ? 1.95 : 2.45, tl = T(3, 'lancer') - .35, tf = T(3, 'arreter') - .15, V = .42, acc = (q, d) => q <= 0 ? 0 : q < d ? V * q * q / (2 * d) : V * (q - d / 2), Xd = -.62, dl = .9, dx = t < tf ? acc(t - tl, dl) : acc(tf - tl, dl) + V * (cl(t - tf) - cl(t - tf) ** 2 / 2), xc = (Xd + dx) * z, yc = v ? -.1 : -.25 + .06 * Math.sin(t * .8);
        Dc.vue(0, 0, w, h, a2, () => {
          IN.station(w, h); IN.hublot(v ? 3.4 : 7.3, v ? 3.5 : 1.85, v ? 1.15 : 1.15); const contact = 1 - seg(t, tl + 1.0, tl + 1.4), xg = (Xd - 1.17) * z, xf = Xd + acc(tf - tl, dl), xd = (xf + 1.17) * z, saisi = seg(t, tf - .7, tf - .1), yp = yc - 1.14 * z;
          D.tourne(v ? 3.2 : -7.2, v ? -2.9 : .9, .5 + t * .25, () => { const [X, Y] = v ? [3.2, -2.9] : [-7.2, .9]; D.ligne([[X - .42, Y], [X + .05, Y]], '#d8322a', .17); D.ligne([[X + .05, Y], [X + .5, Y]], '#aeb7c8', .07); });
          const flotte = { ombre: 0, coude: -1 }; Dc.perso(xg, yp, z, { qui: 1, ...flotte, haut: '#2f63d6', pose: { t: 10, te: -8, j1: [10, -48], j2: [-6, -62], air: 1 }, mains: [[(xc - .62 * z - xg) / z * contact + .42 * (1 - contact), 1.18], [(xc - .62 * z - xg) / z * contact + .36 * (1 - contact), 1.04]] });
          Dc.perso(xd, yp, z, { qui: 4, sens: -1, ...flotte, haut: '#7a4fd6', pose: { t: 10, te: -8, j1: [10, -48], j2: [-6, -62], air: 1 }, mains: [[.47 * saisi + .28 * (1 - saisi), 1.18], [.47 * saisi + .22 * (1 - saisi), 1.04]] }); IN.coffre(xc, yc, z); Dc.mot(Dc.q(300, 0, 'kg'), xc, yc + .34 * z, v ? .52 : .60, 1, { w: 750 });
          const k1 = seg(t, tl - .1, tl + .15) * (1 - seg(t, tl + 1.0, tl + 1.3)), k2 = seg(t, tf - .15, tf + .1); Dc.vec(xc - .2 * z, yc - .12 * z, v ? 1.6 : 2.1, 0, C.Fa, { al: k1, k: k1, w: .25 }); Dc.vec(xc + .2 * z, yc - .12 * z, -(v ? 1.6 : 2.1), 0, C.Fa, { al: k2, k: k2, w: .25 });
          lab(_('en orbite, tout flotte', 'in orbit, everything floats'), v ? 0 : -6.6, v ? 4.35 : 2.95, k(3, 'orbite', .2, .3), P.blanc, S);
        });
      }
    },

    7(t) {
      if (!D.v && D.toile.width === 1200 && D.toile.height === 675) return IN.image();
      const { v, s, al, T, k, b } = ici(7, t), z = v ? 3.05 : 4.35, sol = v ? -4.3 : -4.0, H = sol + .74 * z, xl = v ? -5.2 : -9.8, xr = xl + IN.LARGE * z, b1 = b(1), b2 = b(2), b3 = b(3), S = v ? .56 : .62, t0 = T(0, 'nappe') + .25, tr = b1 + .1, tz = T(1, 'dixieme') + .5, total = .30;
      /* q = seconds of the pull: at full speed in the first sentence, then 25 times slower, then the slow pull */
      const lent = t >= b3 - .1, q = t < b1 ? Math.max(0, t - t0) : t < b3 - .1 ? .1184 * cl((t - tr - .5) / (tz - tr - .5)) + (t > tz ? .20 * cl((t - tz) / (b2 + .9 - tz)) : 0) : 0, ts = T(3, 'lentement') + .1, tt = Math.max(ts + 3.4, T(3, 'entrainer') + 1.4), sl = .62 * (cl((t - ts) / (tt - ts)) ** 1.35);
      const st = lent ? sl : .5 * 60 * q * q, kt = cl(st / (lent ? 1.1 : 1.0)), fini = !lent && st >= IN.LARGE, vol = !lent && st > 1.0 ? cl((q - .1826) / (t < b1 ? .55 : .5)) : 0, dm = lent ? .28 + sl : .28 + Math.min(st, 1.0) + .16 * ez(vol), corps = lent ? sl : .60 * ez(cl(st / 1.0)) + .10 * vol, xm = xr + dm * z, ym = lent ? H + .06 * z : H + L(.06, .24, kt) * z - .10 * vol * z, xp = xr + (.80 + corps) * z, flou = t < b1 && q > .02 && !fini;
      IN.salle(0, sol, z, al); const g1 = v ? 0 : 1; D.groupe(al, () => {
        const main = [xm, ym]; IN.nappe(xl, xr, H, z, st * z, { sol, main: fini ? null : main }); const pas = lent ? sl * 1.1 : 0;
        for (const [n, X, p] of IN.MISE) { const d = lent ? sl : IN.bouge(X, q), x = X + d, e = lent ? x - IN.LARGE : -1; if (e > 0) { const te = ts + (tt - ts) * ((IN.LARGE - X) / .62) ** (1 / 1.35), c = t - te, yc = H + p * .20 * z - 4.9 * c * c * z; if (yc > sol + .10 * z) IN.objet(n, xl + (IN.LARGE + .02 + .35 * c) * z, yc, z, -c * 5.5, 1, t); else { const f = c - .40; Dc.choc(xl + (IN.LARGE + .16) * z, sol + .10 * z, cl(f / .55), v ? .8 : 1.1); if (f > .1) for (let i = 0; i < 7; i++) { const a = hasard(i + X * 50) * 3.1, r = (.05 + .16 * hasard(i + 20)) * Math.min(1, f * 4); D.ligne([[xl + (IN.LARGE + .16 + Math.cos(a) * r) * z, sol + (.03 + .04 * hasard(i + 3)) * z], [xl + (IN.LARGE + .185 + Math.cos(a) * r) * z, sol + (.045 + .04 * hasard(i + 3)) * z], [xl + (IN.LARGE + .175 + Math.cos(a) * r) * z, sol + (.02 + .04 * hasard(i + 3)) * z]], '#7fb2cf', .02, 1, { ferme: 1, plein: n === 'verre' ? '#cfe8f5' : '#eef1f7' }); } } } else IN.objet(n, xl + x * z, H + p * .20 * z, z, 0, 1, t); }
        if (fini) IN.volant(xm, ym, z, ez(cl((vol - .25) / .75)));
        IN.tireur(xp, sol, z, [(xp - xm) / z, (ym - sol) / z], lent ? .15 + .15 * cl(sl * 4) : L(.12, .85, kt), lent && sl > 0 && sl < .62 ? { pieds: [[.26 + .13 * Math.sin(sl * 26), .05 * Math.max(0, Math.cos(sl * 26))], [-.12 - .13 * Math.sin(sl * 26), .05 * Math.max(0, -Math.cos(sl * 26))]] } : {});
      });
      lab(_('au ralenti', 'slow motion'), v ? 3.9 : 8.7, v ? 5.1 : 3.65, al * passe(t, b1 + .2) * (1 - passe(t, b3)), P.gris, v ? .48 : .50);
      /* close to the plate: friction, time, distance */
      const a2 = al * passe(t, b1 + .2) * (1 - passe(t, b3)); if (a2 > .01) {
        const w = v ? 10.9 : 6.5, h = v ? 3.8 : 5.0, X = v ? 0 : 7.1, Y = v ? 2.85 : .45, Z = v ? 11.5 : 12.5, d = IN.bouge(.40, q), dn = Math.min(st, 3), kf = k(1, 'frotte'), kq = k(2, 'quatre'), sous = st < .40;
        D.plaque(X, Y, w + .16, h + .16, '#59627c', a2, .34); Dc.vue(X, Y, w, h, a2, () => {
          const x0 = v ? -1.3 : -1.0, y0 = -h * .17, e = .034 * Z, f = X => x0 + (X - .40) * Z; IN.bande(-4, 4, '#f4e8d4'); IN.bande(-4, y0, '#dcae72'); IN.bande(y0 - .10, y0, '#c08d52'); const g = D.g, bout = f(st), c = .135 * Z; if (bout < w) { D.plaque((Math.max(bout, -w) + w) / 2, y0 + e / 2, w - Math.max(bout, -w), e, '#fcf6ee', 1, .05); for (let i = -1; f(st + i * .27) < w; i++) { const a = Math.max(f(st + i * .27), Math.max(bout, -w)), z1 = Math.min(f(st + i * .27) + c, w); if (i >= 0 && z1 > a) D.plaque((a + z1) / 2, y0 + e / 2, z1 - a, e, '#dd7a72', 1, 0); } }
          const yb = y0 + (sous ? e : 0), xa = x0 + d * Z, W = .28 * Z; Dc.plume(xa, yb, W, {}, (_g, p) => { p('M-.28 0 H.28 C.40 .02 .48 .10 .52 .16 H-.52 C-.48 .10 -.40 .02 -.28 0 Z', ['#ffffff', '#cbd3e1', .16, 0], '#9aa6bd', .008); p('M-.45 .115 C-.2 .13 .2 .13 .45 .115', null, '#2f63d6', .014); });
          if (sous) Dc.vec(xa - .3, yb + .20, v ? 2.0 : 2.3, 0, C.Ff, { al: kf, k: kf, w: .24 }); nomme(_('frottement', 'friction'), v ? xa + 1.9 : w / 2 - .25, yb + .20 + (v ? .62 : .72), S, kf * (sous ? 1 : 0), C.Ff, { al: v ? 'left' : 'right' });
          if (kq > 0) { D.ligne([[x0, y0 - .15], [x0, y0 + 1.5]], C.d, .06, kq, { tirets: 1 }); D.ligne([[xa, y0 - .15], [xa, y0 + 1.5]], C.d, .06, kq, { tirets: 1 }); Dc.vec(x0, y0 - .55, d * Z, 0, C.d, { al: kq, k: 1, w: .16 }); nomme(Dc.q(4, 0, 'cm'), xa + .3, y0 - .58, S * 1.15, kq, C.d, { al: 'left' }); }
          Dc.ecran(Dc.nb(Math.min(q, .1184), 2) + ' s', w / 2 - 1.35, h / 2 - .62, k(1, 'dixieme', 1.2, -.6), .58, { w: 2.2 });
        });
      }
    },

    8(t) {
      const { v, s, al, T, k, b } = ici(8, t), b1 = b(1), a1 = al * (1 - passe(t, b1)), a2 = al * passe(t, b1), S = v ? .56 : .62; D.plaque(0, 0, 60, 40, '#0b1030', al, 0); IN.etoiles(t < b1 ? 0 : (t - b1) * .35, al);
      const nom = (s, x, y, size, a, c = '#ffffff', o = {}) => D.big(s, x, y, size, a, { c, w: 650, note: false, ...o });
      if (a1 > .01) {                                                                                 // the solar system, at its scale: Neptune at 30, the probe at 173 times the distance from the Sun to the Earth
        const u = v ? .048 : .092, X = v ? -3.75 : -7.0, Y = v ? .4 : -.2, kv = seg(t, T(0, 'annee') - .1, T(0, 'loin') + .5), R = [5.2, 9.55, 19.2, 30.1]; R.forEach((r, i) => { const O = Array.from({ length: 61 }, (_, j) => [X + Math.cos(j * Math.PI / 30) * r * u, Y + Math.sin(j * Math.PI / 30) * r * u * .42]); D.ligne(O, '#6f7fb5', .035, a1 * .9); const a = [2.2, .4, 4.2, 5.4][i]; D.ball_([X + Math.cos(a) * r * u, Y + Math.sin(a) * r * u * .42], [.09, .08, .07, .08][i], ['#e2b48a', '#ecd9a0', '#a9e0e6', '#6f8cff'][i], a1); });
        D.ball_([X, Y], v ? .15 : .19, '#ffd35a', a1); D.ball_([X, Y], v ? .27 : .34, 'rgba(255,211,90,.30)', a1); nom(_('le Soleil et la Terre', 'the Sun and the Earth'), X + (v ? 1.0 : 0), Y - (v ? 1.45 : 1.95), S, a1 * k(0, 'voyager', .1, .4), '#ffe9a8'); nom('Neptune', X + (v ? 2.05 : 3.0), Y - (v ? .62 : 1.05), S * .92, a1, '#a9b8ff');
        const fin = [X + 173 * u, Y + (v ? 1.9 : 1.75)], O = Array.from({ length: 41 }, (_, j) => { const e = j / 40; return [L(X, fin[0], e), Y + (fin[1] - Y) * e ** 1.15 + .10 * Math.sin(e * Math.PI)]; }), n = kv * 40, i = Math.min(39, Math.floor(n)), p = mix(O[i], O[i + 1], n - i); D.ligne([...O.slice(0, i + 1), p], '#8fc4ff', .06, a1, { tirets: 1 }); IN.sonde(p[0], p[1], v ? .22 : .27, { rot: .14, al: a1 * seg(kv, .04, .12) });
        nom('1977', X + (v ? 1.0 : 1.5), Y + (v ? 2.0 : 2.6), S * 1.1, a1 * k(0, 'annee') * (1 - seg(kv, .35, .55)), '#8fc4ff', { w: 750 }); nom('Voyager 1', fin[0] - (v ? .3 : .2), fin[1] + (v ? 1.15 : 1.35), S * 1.05, a1 * seg(kv, .9, 1), '#ffffff', { w: 750 }); nom(_('25,9 milliards de km', '25.9 billion km'), fin[0] - (v ? 1.75 : .9), fin[1] - (v ? 1.2 : 1.35), S, a1 * k(0, 'loin', 0, .6), '#8fc4ff');
      }
      if (a2 > .01) {
        const z = v ? .95 : 1.22, X = v ? -.9 : -2.2, Y = v ? .4 : .05, ta = T(1, 'antenne'), rot = -.16 + .16 * seg(t, ta - 1.3, ta + .7), jet = vu(t, ta - 1.35, ta - .7, .15) + vu(t, ta - .3, ta + .2, .15), kt = k(1, 'antenne', .2, .5) * (1 - k(2, 'dixsept', .8, -.2)), kv = k(2, 'dixsept', .5, .1); D.groupe(a2, () => {
          if (kt > 0) { const c = [X - 2.2 * z, Y]; for (let i = 0; i < 4; i++) { const e = mod(t * .8 + i / 4, 1), r = (.5 + e * 3.4) * z, O = Array.from({ length: 13 }, (_, j) => [c[0] - Math.cos((j / 12 - .5) * .7) * r, c[1] + Math.sin((j / 12 - .5) * .7) * r]); D.ligne(O, '#ffd35a', .06, kt * Math.sin(Math.PI * e)); } nom(_('vers la Terre', 'toward the Earth'), v ? -3.4 : -8.1, Y + (v ? 2.7 : 1.75), S, kt, '#ffe9a8'); }
          IN.sonde(X, Y, z, { rot, jet }); const mo = k(1, 'moteur', .2, .4) * (1 - seg(t, ta - 1.6, ta - 1.2)); nom(_('aucune poussée depuis 1980', 'no push since 1980'), v ? 0 : 6.0, v ? -4.4 : -2.5, S, mo, '#c9d4f2');
          Dc.vec(X + (v ? 1.6 : 2.2), Y + .15, v ? 3.4 : 5.6, 0, '#6fb0ff', { al: kv, k: kv, w: .30, bord: 0 }); nom(Dc.q(17, 0, 'km/s'), X + (v ? 3.7 : 5.6), Y + (v ? .95 : .95), S * 1.25, kv, '#8fc4ff', { w: 750 }); const kf = k(2, 'freine'); Dc.eq([{ v: RES, c: '#ff9d94', w: 750 }, { t: ' ≈ 0', c: '#ffffff', w: 750 }], X + (v ? 3.7 : 5.6), Y - .75, S * 1.1, kf);
        });
      }
    },

    bilan(t) {
      const { v, s, al, T, k } = ici('bilan', t), S = v ? .54 : .60, w = v ? 10.9 : 10.2, h = v ? 3.6 : 4.75, A = v ? [0, 3.85] : [-5.3, 1.6], B = v ? [0, .02] : [5.3, 1.6], e = v ? .92 : 1.0, kn = k(0, 'nulle', .3, .3), kr = k(0, 'repos'), kc = k(0, 'continue'), kb = seg(t, T(0, 'continue') + .7, T(0, 'continue') + 1.3), kf = k(1, 'force'), km = k(1, 'masse');
      const titre = (c, a, f) => { D.carte(c[0], c[1], w, h, al * a); Dc.eq(f, c[0], c[1] + h / 2 - .55, v ? .60 : .70, al * a); }, y1 = h / 2 - (v ? 1.5 : 1.75), y2 = -h / 2 + (v ? .72 : .95);
      titre(A, kn, [{ v: RES, c: C.F, w: 750 }, { t: ' = 0', w: 750 }]); titre(B, kb, [{ v: RES, c: C.F, w: 750 }, { t: ' ≠ 0', w: 750 }]);
      IN.livre(A[0] - w * .30, A[1] + y1 + .05, 1.5, .42, al * kr); D.ligne([[A[0] - w * .30 - 1.1, A[1] + y1 - .18], [A[0] - w * .30 + 1.1, A[1] + y1 - .18]], '#b98045', .10, al * kr); nomme('v = 0', A[0] + .1, A[1] + y1, S, al * kr, C.v, { al: 'left' });
      for (let i = 0; i < 3; i++) { const a = al * seg(t, T(0, 'continue') - .3 + i * .25, T(0, 'continue') + i * .25), X = A[0] - w / 2 + 1.0 + i * (w - 1.4) / 3; IN.palet(X, A[1] + y2, .22, a); Dc.vec(X + .24, A[1] + y2, 1.55 * e, 0, C.v, { al: a, w: .20 }); }
      const L3 = [[_('démarrer', 'start'), i => [.45 + i * .62, 0]], [_('freiner', 'brake'), i => [1.70 - i * .62, 0]], [_('tourner', 'turn'), i => [1.05 * Math.cos(i * .62), 1.05 * Math.sin(i * .62)]]]; L3.forEach(([n, f], j) => { const X = B[0] - w / 2 + (j + .5) * w / 3, a = al * kb; Dc.mot(n, X, B[1] - h / 2 + (v ? .38 : .48), S * .92, a, { w: 650 }); for (let i = 0; i < 3; i++) { const [dx, dy] = f(i), q = al * seg(t, T(0, 'continue') + 1.0 + i * .3, T(0, 'continue') + 1.3 + i * .3); if (j < 2) Dc.vec(X - .95 * e, B[1] + y1 - (v ? -.10 : .10) - i * (v ? .54 : .78), dx * e, 0, C.v, { al: q, w: .19 }); else Dc.vec(X - .35 * e, B[1] + y1 - (v ? .98 : 1.55), dx * 1.35 * e, dy * 1.35 * e, C.v, { al: q, w: .19 }); } });
      /* the same push on two masses */
      const Y = v ? -3.95 : -2.75, W = v ? 10.9 : 20.8, Hb = v ? 3.6 : 2.55, X1 = v ? -4.0 : -8.6; D.carte(0, Y, W, Hb, al * kf); [[_('58 g', '58 g'), 'tennis', .24, 3.9, P.vert], [_('7 kg', '7 kg'), 'quilles', .52, .30, P.violet]].forEach(([n, b, r, V], i) => {
        const x = v ? X1 : (i ? 1.4 : X1), y = v ? Y + .85 - i * 1.65 : Y, m = al * kf; Dc.vec(x - 1.25 + (v ? .45 : 0), y, 1.0, 0, C.Fa, { al: m, w: .22 }); const q = cl(t - T(1, 'changement') + .2, 0, 1), X = x + r + .05; Dc.balle(b, X, y, r, -q * V * .3, m); nomme(n, X + r + .25, y + (v ? .42 : .55), S, al * km, INK, { al: 'left' }); const kv = k(1, 'changement'); Dc.vec(X + r + .12, y - (v ? .22 : .25), V * (v ? .95 : 1.0), 0, C.v, { al: m * kv, k: kv, w: .20 });
      });
    }
  };
}
