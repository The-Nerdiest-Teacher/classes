/* The drawings shared by the lessons pendule, rendement, puissance, sport and roulement: object C5. Loaded after decor.js (outils: 'c5').
   Motions are calculated here once (tables), then read by the film and by the simulations: everything depends on the time only. */

const C5 = {
  /* a word is said at the time a: 0 before a − d, 1 after a + .2 */
  k: (t, a, d = .3) => seg(t, a - d, a + .2),
  /* a number for a sentence, in French and in English: S.dit needs both at once */
  fr: (x, d = 0) => x.toFixed(d).replace('.', ',').replace('-', '−'), en: (x, d = 0) => x.toFixed(d).replace('-', '−'),

  /* ================= the lab =================
     labo(y, al, o): the wall and a bench whose top is at y. o.x = where the window is (o.w, o.h = its size, o.y = its middle; none: no window), o.etagere = [x, y, w] a shelf, o.banc = 0: no bench */
  labo(y, al = 1, o = {}) {
    if (al < .01) return; const b = D.bords, g = D.g; g.save(); g.globalAlpha = al; const q = g.createLinearGradient(0, D.Y(b.h), 0, D.Y(Math.max(y, b.b))); q.addColorStop(0, '#dde8f3'); q.addColorStop(1, '#f3f6fa'); g.fillStyle = q; g.fillRect(D.X(b.l) - 2, D.Y(b.h) - 2, (b.r - b.l) * D.u + 4, (b.h - b.b) * D.u + 4); g.restore(); g.globalAlpha = 1;
    if (o.x != null) { const h = o.h || 3; this.vitre(o.x, o.y ?? y + 1.2 + h / 2, o.w || 3.4, h, al); } if (o.etagere) this.etagere(...o.etagere, al); if (o.banc !== 0) this.banc(y, al);
  },
  /* a window with the trees outside; (x, y) = its middle */
  vitre(x, y, w, h, al = 1) {
    if (al < .01) return; const g = D.g; D.plaque(x, y, w + .40, h + .40, '#ffffff', al, .08); D.plaque(x, y, w, h, '#bcdcf5', al, .03);
    D.coupe(() => { g.beginPath(); g.rect(D.X(x - w / 2), D.Y(y + h / 2), w * D.u, h * D.u); }, () => { Dc.nuage(x + w * .10, y + h * .24, w * .5, al * .95); D.ball_([x - w * .32, y - h * .72], w * .48, '#a9d09c', al); D.ball_([x + w * .30, y - h * .80], w * .52, '#93c286', al); for (const [a, b_, z] of [[-.36, -.36, .16], [-.20, -.42, .20], [.33, -.38, .17]]) Dc.sapin(x + a * w, y + b_ * h, z * h / 3, { h: 7, al }); });
    D.ligne([[x, y - h / 2], [x, y + h / 2]], '#ffffff', .11, al); D.ligne([[x - w / 2, y], [x + w / 2, y]], '#ffffff', .11, al); D.plaque(x, y - h / 2 - .25, w + .75, .16, '#d5deea', al, .04);
  },
  /* a lab bench: a dark top whose upper face is at y, light doors below, down to the bottom of the picture */
  banc(y, al = 1) {
    if (al < .01) return; const b = D.bords, l = b.l - .3, r = b.r + .3, bas = b.b - .4, W = 3.3; if (y < bas) return;
    D.groupe(al, () => {
      D.ligne([[l, y], [r, y], [r, bas], [l, bas]], '#e2d0b0', 0, 1, { ferme: 1, plein: '#e2d0b0' }); for (let i = Math.floor(l / W) - 1; i * W < r; i++) { const x = (i + .5) * W, h = y - .66 - (bas - .5); if (h > .1) { D.plaque(x, y - .66 - h / 2, W - .16, h, '#eee0c6', 1, .06); D.plaque(x + (mod(i, 2) ? -1 : 1) * (W / 2 - .42), y - 1.12, .09, .46, '#a3acbd', 1, .04); } }
      D.ligne([[l, y - .33], [r, y - .33]], 'rgba(60,44,20,.22)', .16, 1); D.ligne([[l, y], [r, y], [r, y - .26], [l, y - .26]], '#465069', 0, 1, { ferme: 1, plein: '#465069' }); D.ligne([[l, y - .03], [r, y - .03]], '#8792ad', .06, 1);
    });
  },
  /* a wall shelf w units wide, its board at y: brass weights in their block, books, a globe */
  etagere(x, y, w = 5, al = 1) {
    Dc.plume(x, y, 1, { al }, (g, p) => {
      const l = -w / 2; for (const s of [-1, 1]) p(`M${s * w * .36 - .06} -.10 h.12 v-.40 h-.12 Z`, '#b7c0cf'); p(`M${l} 0 h${w} v-.14 h${-w} Z`, ['#d9bd92', '#bf9f70', 0, -.14]);
      p(`M${l + .30} 0 h1.50 v.20 h-1.50 Z`, '#b98f62'); [[.50, .20, .34], [.86, .26, .46], [1.32, .33, .60]].forEach(([a, r, h]) => { const X = l + .30 + a - .08; p(`M${X - r / 2} .20 h${r} v${h} h${-r} Z`, '#e3bf6c'); p(`M${X - r / 2} .20 h${r * .24} v${h} h${-r * .24} Z`, '#f0d798'); p(`M${X} ${.20 + h} v.10`, null, '#98a1b3', .035); });
      let a = l + 2.15; for (const [e, h, c] of [[.22, .98, '#8fa9cd'], [.30, 1.12, '#cf9d8d'], [.18, .90, '#a3c3ab'], [.26, 1.05, '#d8c58c'], [.20, .94, '#a99cc9']]) { p(`M${a} 0 h${e} v${h} h${-e} Z`, c); p(`M${a} ${h * .76} h${e} v.06 h${-e} Z M${a} ${h * .16} h${e} v.06 h${-e} Z`, 'rgba(255,255,255,.55)'); a += e + .02; }
      const X = w / 2 - .72; p(`M${X - .30} 0 h.60 v.07 h-.60 Z M${X - .04} .05 h.08 v.16 h-.08 Z`, '#98866a'); g.fillStyle = '#a5cdea'; g.beginPath(); g.arc(X, .62, .40, 0, 7); g.fill(); g.save(); g.beginPath(); g.arc(X, .62, .40, 0, 7); g.clip(); p(`M${X - .34} .80 q.14 .16 .30 .06 q.10 -.12 -.02 -.22 q-.10 -.04 -.12 -.18 q-.18 .06 -.16 .34 Z M${X + .08} .72 q.16 .20 .34 .02 v-.30 q-.16 -.12 -.22 .02 q-.10 .10 -.12 .26 Z`, '#a9cf9c'); g.restore(); g.strokeStyle = '#98866a'; g.lineWidth = .045; g.beginPath(); g.arc(X, .62, .46, -1.9, 1.15); g.stroke();
    });
  },
  /* a metal frame that stands on the bench and holds the string. (X, Y) = the point where the string is tied, l = half of its width, bas = the top of the bench; o.points = several places on the beam (x) */
  portique(X, Y, l, bas, al = 1, o = {}) {
    if (al < .01) return; const e = .24, yb = Y + .46, c = '#a3adc0', h = '#dde3ec', s = '#6a7489';
    D.groupe(al, () => {
      for (const q of [-1, 1]) { const x = X + q * l; D.plaque(x, (yb + bas) / 2, e, yb - bas, c, 1, .02); D.plaque(x - e * .24, (yb + bas) / 2, e * .22, yb - bas, h, 1, .01); D.plaque(x, bas + .09, 1.05, .18, s, 1, .05); }
      D.plaque(X, yb, 2 * l + .5, e, c, 1, .03); D.plaque(X, yb + e * .24, 2 * l + .44, e * .20, h, 1, .01); for (const q of [-1, 1]) { D.plaque(X + q * l, yb, .42, .42, s, 1, .07); D.ball_([X + q * l, yb], .08, '#c9d0dc', 1); }
      for (const x of o.points || [X]) { D.plaque(x, yb + .02, .50, .42, '#3c4156', 1, .07); D.plaque(x, Y + .12, .17, .26, '#59607a', 1, .04); D.ball_([x, Y], .08, '#23222e', 1); }
    });
  },
  /* a vertical ruler on a foot. Its zero is at (x, y), z = units for one metre, it goes up to max (cm), bas = the top of the bench */
  toise(x, y, z, max, bas, al = 1, o = {}) {
    if (al < .01) return; const w = o.w || .95, cm = z / 100, h = max * cm, m = .26; D.groupe(al, () => {
      D.plaque(x + w / 2, (y - m + bas) / 2, .16, y - m - bas, '#98a1b3', 1, .02); D.plaque(x + w / 2, bas + .10, 1.3, .20, '#59607a', 1, .05); D.plaque(x + w / 2, y + h / 2, w, h + 2 * m, '#e9b63f', 1, .05); D.plaque(x + w / 2 - .02, y + h / 2 + .02, w - .06, h + 2 * m - .06, '#ffdf8f', 1, .04);
      const pas = cm > .07 ? 1 : cm > .035 ? 2 : 5; for (let i = 0; i <= max; i += pas) D.ligne([[x + .02, y + i * cm], [x + (i % 10 ? i % 5 ? w * .17 : w * .23 : w * .30), y + i * cm]], '#4a3a10', i % 10 ? .025 : .045, 1); const n = o.pas || 10; for (let i = 0; i <= max; i += n) D.big(Dc.nb(i), x + w - .09, y + i * cm, o.size || .40, 1, { al: 'right', w: 700, note: false, min: D.min * .86 });
    }); if (o.cm !== 0) D.big('cm', x + w / 2, y + h + m + .30, o.size || .40, al, { w: 650, note: false });
  },
  /* an electronic balance w units wide; (x, y) = the middle of its foot, s = what it shows. Gives the height of its plate */
  balance(x, y, w, s, al = 1) {
    Dc.plume(x, y, w, { al }, (g, p) => { p('M-.5 .03 Q-.5 0 -.47 0 H.47 Q.5 0 .5 .03 L.45 .23 Q.44 .27 .40 .27 H-.40 Q-.44 .27 -.45 .23 Z', ['#ffffff', '#ccd5e3', .27, 0], '#a9b4c7', .008); p('M-.08 .27 h.16 v.035 h-.16 Z', '#7d879c'); p('M-.40 .305 H.40 Q.42 .32 .40 .335 H-.40 Q-.42 .32 -.40 .305 Z', ['#e6ebf2', '#98a2b6', .335, .305]); p('M-.33 .055 H.33 V.215 H-.33 Z', '#16302a'); });
    D.big(s, x, y + w * .135, w * .125, al, { c: '#8df0b4', w: 700, note: false }); return y + w * .335;
  },

  /* ================= the pendulum =================
     pend(l, h, g): a mass at the end of a string of l metres, let go at the height h (metres) above its lowest point, without friction.
     Gives { a0 = angle at the start (radians), T = period (s), q = a quarter of it, v = speed at the bottom, a(t) = angle at the time t: −a0 (left) at t = 0 } */
  _p: new Map, garder(c, R) { if (this._p.size > 60) this._p.clear(); this._p.set(c, R); return R; },
  pend(l, h, g = 9.8) {
    const c = l + '|' + h + '|' + g; if (this._p.has(c)) return this._p.get(c); const a0 = Math.acos(cl(1 - h / l, -1, 1)), dt = .002, P = [a0], f = a => -g / l * Math.sin(a); let a = a0, w = 0, n = 0;
    while (a > 0 && n++ < 9999) { const k1 = [w, f(a)], k2 = [w + dt / 2 * k1[1], f(a + dt / 2 * k1[0])], k3 = [w + dt / 2 * k2[1], f(a + dt / 2 * k2[0])], k4 = [w + dt * k3[1], f(a + dt * k3[0])]; a += dt / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); w += dt / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]); P.push(a); }
    const N = P.length, q = (N - 2 + P[N - 2] / (P[N - 2] - P[N - 1])) * dt, lire = t => { const i = Math.min(N - 2, Math.floor(t / dt)); return L(P[i], P[i + 1], t / dt - i); };
    const R = { a0, T: 4 * q, q, v: Math.sqrt(2 * g * h), a: t => { const u = mod(t, 4 * q); return u < q ? -lire(u) : u < 2 * q ? lire(2 * q - u) : u < 3 * q ? lire(u - 2 * q) : -lire(4 * q - u); } };
    return this.garder(c, R);
  },
  /* the arc of a string of l units tied at (X, Y), from the angle a to b */
  arc: (X, Y, l, a, b) => Array.from({ length: 41 }, (_, i) => { const c = L(a, b, i / 40); return [X + l * Math.sin(c), Y - l * Math.cos(c)]; }),
  /* Galileo's peg, step by step. The string of l metres meets, when it is vertical, a peg r metres above the lowest point; h = height at the start, on the left. The string may go slack: the mass then falls freely until the string is tight again, with a jerk.
     o.k = drag of the air (1/m, 0 = none; .0034 takes a 200 g mass on 1 m of string from 20 cm to 12 cm in 50 swings), o.tours = turns around the peg before the end (2).
     Gives { fin = duration, haut = highest point on the right (m), genre = 'meme' (it climbs and comes back), 'mou' (the string went slack) or 'tour' (all around the peg), bas = time of the first passage at the bottom, sommet = time of the highest point,
     lit(t) = { x, y, vx, vy (metres from the lowest point, m/s), coude (the string is bent at the peg), mou, th (energy lost by each kilogram, J) } } */
  trajet(l, r, h, o = {}) {
    const c = 'c' + [l, r, h, o.k, o.tours]; if (this._p.has(c)) return this._p.get(c); const g = 9.8, k = o.k ?? 0, dt = .0005, Q = [], E0 = g * h; let f = 'A', a = -Math.acos(cl(1 - h / l, -1, 1)), w = 0, x = 0, y = 0, vx = 0, vy = 0, n = 0, genre = 'meme', haut = 0, bas = 0, sommet = 0, fin = 0;
    const pos = R => { x = R * Math.sin(a); y = R - R * Math.cos(a); vx = R * w * Math.cos(a); vy = R * w * Math.sin(a); };
    for (; n < 24000 && !fin; n++) {
      const t = n * dt, R = f === 'A' ? l : r;
      if (f !== 'M') pos(R); if (n % 8 === 0) Q.push([x, y, vx, vy, f !== 'A', f === 'M', Math.max(0, E0 - g * y - (vx * vx + vy * vy) / 2)]); if (f !== 'A' && y > haut + 1e-5) { haut = y; sommet = t; }
      if (f === 'M') { const v = Math.hypot(vx, vy); vx -= k * v * vx * dt; vy -= (g + k * v * vy) * dt; x += vx * dt; y += vy * dt; const b = Math.atan2(x, r - y); a += mod(b - a + Math.PI, 2 * Math.PI) - Math.PI; if (Math.hypot(x, r - y) >= r && n > this._m + 40) { f = 'B'; w = (vx * Math.cos(a) + vy * Math.sin(a)) / r; } continue; }
      const F = b => -g / R * Math.sin(b) - k * R * w * Math.abs(w), w0 = w; w += F(a) * dt / 2; a += w * dt; w += F(a) * dt / 2;
      if (f === 'A' && a >= 0 && w > 0) { f = 'B'; w *= l / r; bas = t; } else if (f === 'B') { if (r * w * w + g * Math.cos(a) < -.01 * g) { f = 'M'; genre = 'mou'; this._m = n; pos(r); } else if (a <= 0 && w < 0) { f = 'A'; w *= r / l; } else if (genre !== 'mou' && a >= 2 * Math.PI) genre = 'tour'; if (a >= 2 * Math.PI * (o.tours || 2)) fin = t; if (genre === 'mou' && w0 * w < 0) fin = t; } else if (f === 'A' && w0 < 0 && w >= 0) fin = t;
    }
    const N = Q.length, e = dt * 8, V = { fin: fin || (N - 1) * e, haut, genre, bas, sommet, lit(t) { const u = cl(t / e, 0, N - 1.001), i = Math.floor(u), q = u - i, A = Q[i], B = Q[Math.min(N - 1, i + 1)], m = j => L(A[j], B[j], q); return { x: m(0), y: m(1), vx: m(2), vy: m(3), coude: q < .5 ? A[4] : B[4], mou: A[5], th: m(6) }; } };
    return this.garder(c, V);
  },

  /* a brass weight with its hook: (x, y) = its middle, w x h = its size, rot = the angle of its string. o.txt on it, o.c = colour, o.point = 1: a dot at its centre */
  laiton(x, y, w, h, rot = 0, o = {}) {
    const c = o.c || '#dcae45'; Dc.plume(x, y, 1, { al: o.al ?? 1, rot }, (g, p) => {
      g.strokeStyle = '#6b7386'; g.lineWidth = w * .13; g.beginPath(); g.moveTo(0, h / 2 + w * .02); g.lineTo(0, h / 2 + w * .20); g.stroke(); g.beginPath(); g.arc(0, h / 2 + w * .34, w * .14, 0, 7); g.stroke();
      p(`M${-w * .2} ${h / 2} h${w * .4} v${w * .13} h${-w * .4} Z`, sombre(c, .18)); const r = w * .10; p(`M${-w / 2 + r} ${-h / 2} H${w / 2 - r} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + r} V${h / 2 - r} Q${w / 2} ${h / 2} ${w / 2 - r} ${h / 2} H${-w / 2 + r} Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - r} V${-h / 2 + r} Q${-w / 2} ${-h / 2} ${-w / 2 + r} ${-h / 2} Z`, c);
      g.save(); g.clip(new Path2D(`M${-w / 2} ${-h / 2} H${w / 2} V${h / 2} H${-w / 2} Z`)); p(`M${-w / 2} ${-h / 2} h${w * .20} v${h} h${-w * .20} Z`, clair(c, .42)); p(`M${w * .24} ${-h / 2} h${w * .3} v${h} h${-w * .3} Z`, sombre(c, .16)); p(`M${-w / 2} ${h / 2 - w * .2} H${w / 2} M${-w / 2} ${-h / 2 + w * .2} H${w / 2}`, null, sombre(c, .30), w * .045); g.restore();
    });
    if (o.point) D.ball_([x, y], o.point === 1 ? .07 : o.point, INK, o.al ?? 1);
  },
  /* the same weight seen from above: a disc of radius r. o.vide = 1: only its edge, in dashes */
  rond(x, y, r, al = 1, o = {}) {
    if (al < .01) return; if (o.vide) { D.ligne(Array.from({ length: 49 }, (_, i) => [x + r * Math.cos(i * Math.PI / 24), y + r * Math.sin(i * Math.PI / 24)]), '#8c6a1a', .055, al, { tirets: 1 }); D.ball_([x, y], .07, '#8c6a1a', al); return; }
    D.groupe(al, () => { D.ball_([x, y], r, '#b98f2e', 1); D.ball_([x, y], r * .94, '#dcae45', 1); D.ball_([x - r * .10, y + r * .10], r * .72, '#e7c26a', 1); D.ball_([x, y], r * .26, '#c39a37', 1); D.ball_([x, y], r * .13, '#6b7386', 1); });
  },
  /* the whole pendulum: (X, Y) = where the string is tied, z = units for one metre, a = angle (radians, negative = left). o.l = length in metres, o.w and o.h = size of the weight in units, o.par = [x, y] a point where the string bends (the peg), o.en = [x, y] the place of the weight, if it is known, o.lache = length of the slack string (units). Gives back the middle of the weight */
  pendule(X, Y, z, a, o = {}) {
    const l = (o.l ?? 1) * z, al = o.al ?? 1, w = o.w || .42, h = o.h || .74, P = o.en || [X + Math.sin(a) * l, Y - Math.cos(a) * l], c = o.par || [X, Y], d = Math.hypot(P[0] - c[0], P[1] - c[1]) || 1, u = [(c[0] - P[0]) / d, (c[1] - P[1]) / d], A = o.lache ? 0 : Math.atan2(-u[0], u[1]), e = h / 2 + w * .46, t = o.lache ? [P[0], P[1] + e] : [P[0] + u[0] * e, P[1] + u[1] * e], fil = o.fil || '#4b5165', ep = o.ep || .045;
    if (o.lache) { const q = Math.hypot(t[0] - c[0], t[1] - c[1]) || .01, s = Math.sqrt(Math.max(0, 3 * q * (Math.max(o.lache - e, q) - q) / 8)), m = [(t[0] + c[0]) / 2, (t[1] + c[1]) / 2 - 2 * s]; D.ligne([[X, Y], c], fil, ep, al); D.ligne(Array.from({ length: 21 }, (_, i) => { const v = i / 20; return [0, 1].map(j => (1 - v) ** 2 * c[j] + 2 * v * (1 - v) * m[j] + v * v * t[j]); }), fil, ep, al); }
    else D.ligne([[X, Y], ...(o.par ? [o.par] : []), t], fil, ep, al); this.laiton(...P, w, h, A, o); return P;
  },
  /* a hand that holds something between the thumb and the fingers: (x, y) = the point between the fingertips, z = units for one metre, o.rot = the direction the arm comes from (0 = from the left), o.sens = -1: from the right, o.l = length of the arm (metres), o.ouvre = 0 to 1 (opens), o.haut = colour of the sleeve, o.peau */
  main(x, y, z, o = {}) {
    const c = o.peau || '#d9a074', s = o.haut || '#7a4fd6', k = o.ouvre || 0, l = Math.max(.62, o.l || 0); Dc.plume(x, y, z, { al: o.al ?? 1, rot: o.rot || 0, sens: o.sens }, (g, p) => {
      const doigt = (P, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(...P[0]); for (const q of P.slice(1)) g.lineTo(...q); g.stroke(); };
      doigt([[-.085, -.030], [-.035, -.036 - .012 * k], [-.004, -.020 - .034 * k]], .020, sombre(c, .16));                             // the thumb, behind
      p(`M${-l} ${-.052 - (l - .62) * .012} L-.62 -.052 C-.48 -.050 -.30 -.044 -.215 -.036 L-.215 .036 C-.30 .046 -.48 .056 -.62 .060 L${-l} ${.060 + (l - .62) * .012} Z`, s); p('M-.232 -.041 h.030 v.082 h-.030 Z', sombre(s, .2));
      p('M-.205 -.031 C-.17 -.036 -.13 -.046 -.095 -.042 C-.066 -.036 -.058 -.010 -.060 .010 C-.062 .034 -.085 .046 -.115 .045 C-.15 .044 -.18 .036 -.205 .031 Z', c);
      for (const [j, b] of [[2, -.012], [1, 0], [0, .012]]) doigt([[-.082, .026 - j * .013], [-.040, .038 - j * .014 + .010 * k], [-.003, .022 - j * .012 + .034 * k]], .0205, j ? sombre(c, .05 * j) : c);
    });
  },

  /* the photogate seen from the side and a little from above: a fork whose two arms stand in front of and behind the path. (x, y) = the place of the beam, z = units for one metre (real size 1), partie = 'fond' (what is behind the weight) or 'avant' (what is in front), o.coupe = 1: the beam is cut, o.pied = length of the rod down to the bench */
  fourche(x, y, z, partie, o = {}) {
    const al = o.al ?? 1, dx = .034 * z, dy = .022 * z, w = .020 * z, h = .075 * z, pied = o.pied ?? .05 * z, c1 = '#3f4a73', c2 = '#2b3254', bras = (s, c) => { const X = x + s * dx, Y = y + s * dy; D.plaque(X, Y + (.022 * z - h) / 2, w, .022 * z + h, c, al, .06); D.ball_([X, Y], w * .30, s > 0 ? '#ff5a4d' : '#23222e', al); };
    if (partie === 'fond') { D.ligne([[x, y - h], [x, y - h - pied + .06]], '#8a93a8', w * .42, al); D.plaque(x, y - h - pied + .08, w * 3.6, .16, '#59607a', al, .05); bras(1, c2); D.ligne([[x - dx - w / 2, y - dy - h], [x + dx - w / 2, y + dy - h], [x + dx + w / 2, y + dy - h], [x - dx + w / 2, y - dy - h]], c2, .09, al, { ferme: 1, plein: c2 }); D.ligne([[x + dx, y + dy], o.coupe ? [x + dx * .2, y + dy * .2] : [x - dx, y - dy]], '#ff4136', Math.max(.05, .006 * z), al * .9); }
    else { bras(-1, c1); D.ball_([x - dx + w * .30, y - dy + .013 * z], w * .18, o.coupe ? '#ff4136' : '#59e08a', al); }
  },
  /* a page of Galileo's book of 1638: the nail A, the thread, the level CD that the ball reaches again, two other nails E and F. (x, y) = its middle, h = its height */
  page(x, y, h, al = 1) {
    const e = '#4a3522'; Dc.plume(x, y, h, { al, rot: -.05 }, (g, p) => {
      p('M-.385 -.49 h.80 v1 h-.80 Z', 'rgba(60,40,20,.20)'); p('M-.40 -.50 h.80 q.006 .5 0 1 h-.80 q-.006 -.5 0 -1 Z', ['#f8ecd0', '#ecd9b0', .5, -.5]); for (let i = 0; i < 4; i++) p(`M-.31 ${.42 - i * .035} h${i === 3 ? .40 : .62}`, null, 'rgba(90,65,35,.42)', .009); for (let i = 0; i < 5; i++) p(`M-.31 ${-.27 - i * .038} h${i === 4 ? .28 : .62}`, null, 'rgba(90,65,35,.42)', .009);
      const R = .40, Y = .245, b = Y - R, q = b + .13, X = r => Math.sqrt(r * r - (r - .13) ** 2), arc = (r, s) => { g.strokeStyle = e; g.lineWidth = .0075; g.beginPath(); const c = b + r, a = Math.acos((r - .13) / r); g.arc(0, c, r, -Math.PI / 2 - (s ? a : 0), -Math.PI / 2 + a); g.stroke(); };
      p(`M0 ${Y} V${b}`, null, e, .0075); p(`M${-X(R) - .05} ${q} H${X(R) + .05}`, null, e, .0055); arc(R, 1); arc(.27, 0); arc(.17, 0); p(`M0 ${Y} L${-X(R)} ${q}`, null, e, .0055); for (const [a, c] of [[0, Y], [0, b + .27], [0, b + .17]]) { g.fillStyle = e; g.beginPath(); g.arc(a, c, .011, 0, 7); g.fill(); } g.fillStyle = '#6b5230'; g.beginPath(); g.arc(0, b, .024, 0, 7); g.fill();
    });
    if (al > .01) { const R = .40, Y = .245, b = Y - R, q = b + .13, X = r => Math.sqrt(r * r - (r - .13) ** 2), c = Math.cos(.05), s = Math.sin(.05), m = (l, u, v) => D.big(l, x + (u * c - v * s) * h, y + (u * s + v * c) * h, .062 * h, al, { c: e, w: 650, note: false }); m('A', .035, Y + .01); m('E', .035, b + .275); m('F', .035, b + .175); m('C', -X(R) - .075, q); m('D', X(R) + .078, q); m('B', 0, b - .05); }
  },

  /* ================= windows, energies, answers ================= */
  /* a window that opens: k = 0 fills the whole picture, k = 1 is the rectangle [x, y, w, h]. f(w, h, k) draws around its middle */
  fenetre(k, [x, y, w, h], al, f, o = {}) { const b = D.bords, W = b.r - b.l + .3, H = b.h - b.b + .3; Dc.vue(L(0, x, k), L(0, y, k), L(W, w, k), L(H, h, k), al, (a, c) => f(a, c, k), { r: L(0, .3, k), ...o }); },
  /* an energy bar lying down, w long and h high, (x, y) = its left end: E = [[value, colour, name], ...] out of max */
  jauge(x, y, w, h, E, max, al = 1, o = {}) { if (al < .01) return; D.plaque(x + w / 2, y, w + .1, h + .1, 'rgba(255,255,255,.8)', al, .06); let a = x; for (const [v, c, n] of E) { const l = Math.max(0, v / max * w); if (l > .01) { D.plaque(a + l / 2, y, l, h, c, al, .02); if (n && l > (o.min_ || .9)) D.big(n, a + l / 2, y, o.size || .44, al, { c: '#fff', w: 750, note: false }); } a += l; } D.ligne([[x - .05, y - h / 2 - .05], [x + w + .05, y - h / 2 - .05], [x + w + .05, y + h / 2 + .05], [x - .05, y + h / 2 + .05]], INK, .05, al, { ferme: 1 }); },
  /* Dc.reponse, and f() is called the first time that the answer is right */
  repond(zone, nom, unite, vrai, tol, explique, aide, f) { const R = Dc.reponse(zone, nom, unite, vrai, tol, explique, aide), b = zone.lastElementChild, z = $('form', b), p = $('p', b); let fait = false; z.addEventListener('submit', () => { if (!fait && p.className === 'dit rien') { fait = true; f(); } }); return { ...R, form: z, bloc: b, vide() { fait = false; R.vide(); } }; }
};
