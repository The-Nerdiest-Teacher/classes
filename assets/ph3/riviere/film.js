/* ================= what this lesson draws: a river seen from above, the hall of an airport, an airliner and its runway =================
   The three velocities keep their colours from the first step to the last: b = through the water or the air, c = the water, the air or the walkway itself, t = their sum, seen from the ground */
const RIV = {
  b: '#1f55e0', c: '#007d94', t: '#16206b', coques: ['#ffffff', '#ffcf4a', '#ff9d7a'],
  /* a soft shadow, down and to the right */
  ombre(x, y, w, al = .5, hs = 1) { D.pic('ombre', x + w * .08, y - w * .10 * hs, w * 1.06, al, 0, hs); },
  roche(x, y, r, al = 1) { RIV.ombre(x, y, r * 2.6); const Q = [[-1, -.1], [-.6, .62], [.1, .78], [.82, .4], [1, -.2], [.4, -.7], [-.5, -.66]].map(([a, b]) => [x + a * r, y + b * r * .8]); D.ligne(Q, '#8f95a6', 0, al, { ferme: 1, plein: '#8f95a6' }); D.ligne([Q[0], Q[1], Q[2], Q[3], [x + .2 * r, y + .1 * r], [x - .5 * r, y + .1 * r]], '#bcc1cd', 0, al, { ferme: 1, plein: '#bcc1cd' }); },
  /* a cabin from above, w x h units, and the path that leads to it */
  chalet(x, y, w, h, c) { D.plaque(x + .10, y - .13, w, h, 'rgba(27,22,51,.24)', 1, .03); D.plaque(x, y + h / 4, w, h / 2, clair(c, .12), 1, .02); D.plaque(x, y - h / 4, w, h / 2, sombre(c, .16), 1, .02); for (let i = 1; i < 8; i++) D.ligne([[x - w / 2 + w * i / 8, y - h / 2 + .02], [x - w / 2 + w * i / 8, y + h / 2 - .02]], 'rgba(27,22,51,.13)', .025, 1); D.ligne([[x - w / 2, y], [x + w / 2, y]], clair(c, .4), .05, 1); D.plaque(x + w * .28 + .03, y + h * .22 - .04, w * .13, w * .13, 'rgba(27,22,51,.3)', 1, .01); D.plaque(x + w * .28, y + h * .22, w * .13, w * .13, '#6d6f7c', 1, .01); },
  sentier(Q) { D.ligne(D.lisse(Q, 6), '#e3d2a0', .17, 1); },
  /* a dock along the shore, from x0 to x1: its edge on the water is at the height y; c = 1 on the north shore, -1 on the south shore */
  quai(x0, x1, y, c, h = .42) { const W = x1 - x0, n = Math.round(W / .17), p = W / n, m = y + c * h / 2; D.plaque((x0 + x1) / 2 + .06, m - .10, W, h, 'rgba(16,40,80,.30)', 1, .03); for (let i = 0; i < n; i++) D.plaque(x0 + p * (i + .5), m, p * .90, h, i % 3 ? '#c99a62' : '#d8b07d', 1, .015); D.ligne([[x0, y + c * .05], [x1, y + c * .05]], '#8a5f38', .07, 1); for (const x of [x0 + .07, (x0 + x1) / 2, x1 - .07]) D.ball_([x, y + c * .03], .07, '#5f4129', 1); },
  /* a log that floats: l = its length */
  tronc(x, y, l, rot = 0, al = 1) { RIV.ombre(x, y - l * .02, l * 1.02, .42 * al, .34); Dc.plume(x, y, l, { rot, al }, (g, p) => { p('M-.12 .08 L-.03 .19 M.2 -.08 L.27 -.17', null, '#7a5232', .035); p('M-.5 -.085 H.46 C.50 -.085 .50 .085 .46 .085 H-.5 C-.54 .06 -.54 -.06 -.5 -.085 Z', ['#b38358', '#6f4a2c', .085, -.085]); p('M-.38 .03 H-.1 M.02 .045 H.32 M-.25 -.03 H.12 M.2 -.04 H.38', null, '#5f3f26', .012); g.fillStyle = '#e3bd86'; g.beginPath(); g.ellipse(.465, 0, .032, .082, 0, 0, 7); g.fill(); g.strokeStyle = '#a9784c'; g.lineWidth = .009; g.beginPath(); g.ellipse(.465, 0, .017, .045, 0, 0, 7); g.stroke(); g.fillStyle = '#5fae4e'; g.beginPath(); g.ellipse(.0, .215, .062, .032, .5, 0, 7); g.fill(); }); },
  /* a maple leaf on the water: l = its width */
  feuille(x, y, l, rot = 0, al = 1) { RIV.ombre(x - l * .04, y + l * .04, l * 1.05, .36 * al); Dc.plume(x, y, l, { rot, al }, (g, p) => { p('M0 -.62 L.025 -.2 L.28 -.27 L.22 -.12 L.5 .08 L.42 .13 L.46 .3 L.3 .27 L.26 .34 L.12 .2 L.17 .47 L.08 .42 L0 .6 L-.08 .42 L-.17 .47 L-.12 .2 L-.26 .34 L-.3 .27 L-.46 .3 L-.42 .13 L-.5 .08 L-.22 -.12 L-.28 -.27 L-.025 -.2 Z', ['#f0703a', '#d2401f', .5, -.5]); p('M0 -.2 V.42 M0 -.18 L.34 .16 M0 -.18 L-.34 .16', null, '#ffc09a', .022); }); },
  /* the foam behind the boat, l units long. It stays in the water: it is always in line with the boat, never with its path over the ground */
  sillage(m, rot, z, l, al = 1) {
    if (l < .08) return; const g = D.g, u = D.u, x = D.X(m[0] - Math.cos(rot) * 2.4 * z), y = D.Y(m[1] - Math.sin(rot) * 2.4 * z), a = .34 * z * u, b = (.5 * z + .10 * Math.min(l, 2.5)) * u, q = g.createLinearGradient(0, 0, l * u, 0); q.addColorStop(0, 'rgba(255,255,255,.95)'); q.addColorStop(.25, 'rgba(255,255,255,.5)'); q.addColorStop(1, 'rgba(255,255,255,0)');
    g.save(); g.translate(x, y); g.rotate(Math.PI - rot); g.globalAlpha = al * .75; g.fillStyle = q; g.beginPath(); g.moveTo(0, -a); g.quadraticCurveTo(l * u * .3, -b * .8, l * u, -b); g.lineTo(l * u, b); g.quadraticCurveTo(l * u * .3, b * .8, 0, a); g.closePath(); g.fill(); g.globalAlpha = al; g.strokeStyle = q; g.lineWidth = .06 * u; g.lineCap = 'round'; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(0, s * a * 1.4); g.quadraticCurveTo(l * u * .3, s * b, l * u, s * b * 1.25); g.stroke(); } g.restore(); g.globalAlpha = 1;
  },
  /* the motorboat of 5 m. p = the place that is calculated, k = part of the crossing done: at k = 0 the stern leaves the dock, at k = 1 the bow touches the other shore. o.centre = 1: p is simply its middle. o.sillage = length of the foam, o.fantome = 1: only a pale hull, for a place where it was. Gives back its middle; milieu gives it before the boat is drawn, so that the arrows can be put under the boat */
  milieu(p, k, rot, z, o = {}) { const d = o.centre ? 0 : L(2.75, -2.6 - (o.avant || 0) / z, k) * z; return [p[0] + Math.cos(rot) * d, p[1] + Math.sin(rot) * d]; },
  bateau(p, k, rot, z, o = {}) {
    const al = o.al ?? 1, m = RIV.milieu(p, k, rot, z, o); if (al < .01) return m; if (o.fantome) { Dc.bateau(m[0], m[1], z, { rot, al, c: o.c }); return m; } if (o.sillage) RIV.sillage(m, rot, z, o.sillage, al); D.pic('ombre', m[0] + .3 * z, m[1] - .55 * z, 6.4 * z, al * .5, rot, .5); Dc.bateau(m[0], m[1], z, { rot, al, c: o.c });
    Dc.plume(m[0], m[1], z, { rot, al }, (g, p_) => { p_('M-.42 -.52 C-.05 -.56 -.05 .56 -.42 .52 C-.66 .42 -.66 -.42 -.42 -.52 Z', '#ff7a1a'); p_('M-.22 -.40 L.34 -.30 M-.22 .40 L.34 .30', null, '#e8b48c', .15); g.fillStyle = '#4a2f22'; g.beginPath(); g.arc(-.34, 0, .24, 0, 7); g.fill(); g.fillStyle = '#6b4732'; g.beginPath(); g.arc(-.38, .05, .13, 0, 7); g.fill(); }); return m;
  },
  /* where the boat went, seen from the shore: a line with a dot at equal times; n = number of dots for the whole way, k = part of the way done */
  trace(a, b, k, n = 6, al = 1, c = '#ffffff') { if (k <= 0) return; D.ligne([a, mix(a, b, k)], c, .07, al * .9); for (let i = 0; i <= n; i++) if (i / n <= k + 1e-6) D.ball_(mix(a, b, i / n), .10, c, al); },
  /* the river from above, between the heights s and n of its two shores. z = units for one metre, e = metres travelled by the water.
     o.libre = 1: the waves follow the shores even out of the picture. o.gros = size of the trees and of the waves, o.dx = shift of the land (units), o.l and o.r = where to stop (else the edges of the picture), o.vide(x, y) = true where no tree may stand, o.fixe() = docks and cabins, drawn under the trees */
  carte(s, n, z, e, al = 1, o = {}) {
    if (al < .01) return; const b = D.bords, l = (o.l ?? b.l) - .3, r = (o.r ?? b.r) + .3, W = r - l, k = o.gros || 1, dx = o.dx || 0, pas = Math.min(.12, W / 90), H = b.h - b.b;
    const vague = (x, p) => k * (.09 * Math.sin((x - dx) * 1.1 / k + p) + .05 * Math.sin((x - dx) * 2.7 / k + p * 2)), rive = (y, p, d) => { const Q = []; for (let x = l; x <= r + pas; x += pas) Q.push([x, y + d + vague(x, p)]); return Q; };
    D.groupe(al, () => {
      const g = D.g, plein = (c, y0, y1) => D.ligne([[l, y0], [r, y0], [r, y1], [l, y1]], c, 0, 1, { ferme: 1, plein: c }); plein('#92ca71', b.b - .2, b.h + .2);
      for (let i = Math.floor((l - dx) / 1.5) - 1; i * 1.5 + dx < r + 1; i++) for (let j = 0; j < 5; j++) { const q = i * 5 + j, x = (i + hasard(q)) * 1.5 + dx, y = (j % 2 ? n : s) + (j % 2 ? 1 : -1) * (.3 + hasard(q + 70) * 3.2); if (y > b.h + 1 || y < b.b - 1) continue; g.globalAlpha = .5; g.fillStyle = q % 3 ? '#84bf62' : '#a4d786'; g.beginPath(); g.ellipse(D.X(x), D.Y(y), (.35 + hasard(q + 9) * .8) * k * D.u, (.14 + hasard(q + 8) * .22) * k * D.u, 0, 0, 7); g.fill(); } g.globalAlpha = 1;
      for (const [d, c] of [[.24, '#ecdcab'], [.05, '#c2e8f6'], [-.20, '#97d1ef'], [-.72, '#79bce6']]) { const A = rive(s, 1, -d * k), Q = rive(n, 4, d * k).reverse(); D.ligne([...A, ...Q], c, 0, 1, { ferme: 1, plein: c }); }
      const N = o.vagues ?? 50; for (let i = 0; i < N; i++) { const y = L((o.libre ? s : Math.max(s, b.b - 1)) + .3 * k, (o.libre ? n : Math.min(n, b.h + 1)) - .3 * k, (i + .5 * hasard(i)) / N), a = (.35 + .75 * hasard(i + 20)) * k, x = l + mod(hasard(i + 60) * W * 3 + e * z + dx, W + 2.4 * k) - 1.2 * k, Q = []; for (let j = 0; j <= 8; j++) Q.push([x + (j / 8 - .5) * a, y + .035 * k * Math.sin(j * .9 + i)]); D.ligne(Q, '#ffffff', (.035 + .02 * hasard(i + 9)) * k, .35 + .35 * hasard(i + 33)); }
      if (o.fixe) o.fixe();
      const p = 1.28 * k; for (const c of [1, -1]) for (let j = 3; j >= 0; j--) for (let i = Math.floor((l - dx) / p) - 1; (i - 1) * p + dx < r; i++) {
        const q = i * 7 + j * 131 + (c > 0 ? 0 : 57), x = (i + .55 * hasard(q)) * p, y = (c > 0 ? n : s) + c * (.80 + j * 1.08 + .30 * hasard(q + 1)) * k, R = (.40 + .20 * hasard(q + 2)) * k, h = hasard(q + 4); if (y - R > b.h || y + R < b.b || hasard(q + 3) < .10 || o.vide && o.vide(x, y, R)) continue; RIV.ombre(x + dx, y, R * 2.5, .55); D.pic(h < .34 ? 'rivSapin' : h < .62 ? 'rivArbre' : h < .84 ? 'rivArbre2' : 'rivArbre3', x + dx, y, R * 2.3);
      }
      for (let i = Math.floor((l - dx) / 3.1) - 1; i * 3.1 + dx < r + 1; i++) for (const c of [1, -1]) { const q = i * 3 + c, x = (i + .8 * hasard(q + 900)) * 3.1 * k; if (hasard(q + 901) < .45 || o.vide && o.vide(x, c > 0 ? n + .2 : s - .2, .2)) continue; RIV.roche(x + dx, (c > 0 ? n - .06 : s + .06) + vague(x + dx, c > 0 ? 4 : 1), (.10 + .07 * hasard(q + 902)) * k); }
    });
  }
};
/* trees from above, painted once: a round tree of many tufts, a fir with its branches. The light comes from above left */
{
  const touffes = (n, c) => peint(n, 240, 240, g => { const f = (x, y, r, q) => { g.fillStyle = q; g.beginPath(); g.arc(120 + x * 104, 120 - y * 104, r * 104, 0, 7); g.fill(); }, S = n.length * 13; for (let i = 0; i < 11; i++) { const a = i * .5712, R = .66 + .08 * hasard(i + S); f(Math.cos(a) * R, Math.sin(a) * R, .25 + .07 * hasard(i + S + 20), sombre(c, .26)); } f(0, 0, .7, sombre(c, .26)); for (let i = 0; i < 16; i++) { const a = i * 2.4, R = .62 * Math.sqrt((i + .5) / 16); f(Math.cos(a) * R - .06, Math.sin(a) * R + .07, .20 + .06 * hasard(i + S + 40), i % 2 ? sombre(c, .10) : c); } for (let i = 0; i < 9; i++) { const a = 2.36 + (hasard(i + S + 60) - .5) * 2.2, R = .16 + .48 * hasard(i + S + 80); f(Math.cos(a) * R, Math.sin(a) * R, .11 + .05 * hasard(i + S + 90), clair(c, .14 + .16 * hasard(i + S + 95))); } });
  touffes('rivArbre', '#5aa84b'); touffes('rivArbre2', '#6fb455'); touffes('rivArbre3', '#a2b843');
  peint('rivSapin', 240, 240, g => { [[1, 13, 0], [.74, 11, .25], [.5, 9, .1], [.27, 7, .3]].forEach(([r, n, d], e) => { for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n + d, R = 104 * r * (.92 + .1 * hasard(i + e * 20)), w = .30 * R, u = [Math.cos(a), Math.sin(a)], k = Math.cos(a - 2.36), c = k > 0 ? clair('#3b8a57', .10 * e + .16 * k) : sombre('#3b8a57', .22 - .05 * e - .10 * k); g.fillStyle = c; g.beginPath(); g.moveTo(120 - u[1] * w, 120 - u[0] * w); g.quadraticCurveTo(120 + u[0] * R * .62 - u[1] * w * .9, 120 - u[1] * R * .62 - u[0] * w * .9, 120 + u[0] * R, 120 - u[1] * R); g.quadraticCurveTo(120 + u[0] * R * .62 + u[1] * w * .9, 120 - u[1] * R * .62 + u[0] * w * .9, 120 + u[1] * w, 120 + u[0] * w); g.closePath(); g.fill(); } }); g.fillStyle = '#a8d3a4'; g.beginPath(); g.arc(119, 119, 6, 0, 7); g.fill(); });
}
Object.assign(RIV, {
  /* the hall of an airport: sol = height of the floor, z = units for one metre, e = metres travelled by the moving walkway. f(y) draws those who are on it, between its two balustrades; o.devant() those who stand on the floor in front; o.xq = middle of the airliner behind the windows */
  hall(sol, z, e, al, f, o = {}) {
    if (al < .01) return; const b = D.bords, g = D.g, l = b.l - .3, r = b.r + .3, h0 = sol + 1.15 * z, h1 = b.h - (D.v ? .8 : .5), boite = (y0, y1, c) => D.ligne([[l, y0], [r, y0], [r, y1], [l, y1]], c, 0, 1, { ferme: 1, plein: c });
    D.groupe(al, () => {
      boite(b.b, b.h, '#e6ebf4');
      D.coupe(() => { D.g.beginPath(); D.g.rect(0, D.Y(h1), D.W, (h1 - h0) * D.u); }, () => { const g = D.g, q = g.createLinearGradient(0, D.Y(h1), 0, D.Y(h0)); q.addColorStop(0, '#a9d3f7'); q.addColorStop(1, '#eaf5ff'); g.fillStyle = q; g.fillRect(0, 0, D.W, D.H); Dc.nuage(D.v ? -4.5 : 3.4, h1 - (D.v ? 4.3 : .85), D.v ? 1.9 : 2.4, .9); Dc.nuage(D.v ? 3.9 : 9.4, h1 - (D.v ? 1.2 : 1.35), 2.0, .8); Dc.collines(h0 + .5, D.v ? 1.0 : .8); boite(h0 - 1, h0 + .55, '#c3c9d5'); D.ligne([[l, h0 + .30], [r, h0 + .30]], '#f2c94c', .05, 1); RIV.ligneAerienne(o.xq ?? 6.4, h0 + .40, .25 * z); });
      for (let i = Math.floor(l / 3.4); i * 3.4 < r + 3; i++) { const x = i * 3.4 + 1.5; D.ligne([[x, h0], [x, h1]], '#f7f9fc', .15, 1); D.ligne([[x + .08, h0], [x + .08, h1]], '#c7cedb', .03, 1); } boite(h0 - .06, h0 + .10, '#f7f9fc'); boite(h0 - .12, h0 - .06, '#c7cedb'); boite(h1 - .02, h1 + .14, '#f7f9fc');
      { const g = D.g, q = g.createLinearGradient(0, D.Y(sol + .4), 0, D.Y(b.b)); q.addColorStop(0, '#d8dee8'); q.addColorStop(1, '#bfc7d6'); g.fillStyle = q; g.fillRect(0, D.Y(sol + .3 * z), D.W, D.H); for (let i = -9; i < 10; i++) D.ligne([[i * 2.3, sol + .3 * z], [i * 3.9, b.b - .2]], '#b2bacb', .025, .8); }
      const verre = (y, k) => { D.ligne([[l, y], [r, y], [r, y + .86 * z], [l, y + .86 * z]], '#fff', 0, 1, { ferme: 1, plein: k ? 'rgba(178,216,240,.30)' : 'rgba(178,216,240,.55)' }); for (let i = Math.floor(l / 2.6); i * 2.6 < r + 1; i++) { const x = i * 2.6 + (k ? .5 : 0); D.ligne([[x, y + .05], [x, y + .84 * z]], 'rgba(255,255,255,.75)', .05, 1); } D.ligne([[l, y + .90 * z], [r, y + .90 * z]], '#23262f', .11 * z, 1); D.ligne([[l, y + .925 * z], [r, y + .925 * z]], '#59607a', .025 * z, 1); for (let i = Math.floor((l / z - e) / 1.9); (i * 1.9 + e) * z < r; i++) D.ligne([[(i * 1.9 + e) * z, y + .90 * z], [(i * 1.9 + e + .14) * z, y + .90 * z]], '#aab2c6', .035 * z, 1); };
      verre(sol + .20 * z, 0); boite(sol - .02, sol + .20 * z, '#474d63'); for (let i = Math.floor((l / z - e) / .4); (i * .4 + e) * z < r; i++) D.ligne([[(i * .4 + e) * z, sol], [(i * .4 + e + .05) * z, sol + .19 * z]], i % 5 ? '#6b7288' : '#ffd35c', .03 * z, 1);
      f && f(sol + .09 * z); verre(sol - .04, 1); boite(sol - .17 * z, sol - .02, '#9aa3b5'); D.ligne([[l, sol - .04], [r, sol - .04]], '#dfe4ec', .05, 1); if (o.devant) o.devant();
    });
  },
  /* an airliner of 37 m from the side, nose to the left, its wheels at the height y */
  ligneAerienne(x, y, z) {
    Dc.plume(x, y, z, {}, (g, p) => {
      p('M-13.8 .9 V2.6 M3.2 .9 V2.4', null, '#59607a', .5); for (const [a, R] of [[-13.8, .48], [2.7, .62], [3.8, .62]]) { g.fillStyle = '#2b2b36'; g.beginPath(); g.arc(a, R, R, 0, 7); g.fill(); g.fillStyle = '#aeb7c8'; g.beginPath(); g.arc(a, R, R * .42, 0, 7); g.fill(); }
      p('M9.8 6.0 L16.2 12.4 H19.2 L17.4 5.6 Z', ['#e0453b', '#c22a22', 13, 6]); p('M-18.4 3.7 C-18.0 5.0 -16.2 6.1 -13.2 6.2 L9.2 6.2 C12.8 6.15 16.2 5.95 18.7 5.55 L18.8 5.2 C15.6 4.2 12.6 2.45 8.4 2.2 L-13.4 2.2 C-16.4 2.25 -18.4 2.9 -18.4 3.7 Z', ['#ffffff', '#c6cedb', 6.2, 2.2]); p('M13.2 4.7 L19.6 5.45 L20.8 5.4 L17.0 4.3 Z', '#aeb7c8');
      p('M-17.3 4.75 L-16.2 5.45 L-14.7 5.55 L-14.7 4.75 Z', '#2f3a55'); for (let i = 0; i < 13; i++) p(`M${-12.6 + i * 1.75} 4.5 h.8 v.75 h-.8 Z`, '#4a5d80'); p('M-13.9 3.1 h1.0 v2.5 h-1.0 Z M10.3 3.2 h.9 v2.3 h-.9 Z', null, '#aeb7c8', .12); p('M-18.35 3.45 H13.4', null, '#d8322a', .28);
      p('M-5.6 3.0 L7.6 1.5 L9.0 1.75 L2.6 3.2 Z', '#aeb7c8'); p('M-5.0 2.6 H-.6 C.2 2.5 .2 .75 -.6 .65 H-5.0 C-5.6 .9 -5.6 2.35 -5.0 2.6 Z', ['#f1f4f9', '#8f98ab', 2.6, .6]); p('M-5.0 2.6 C-5.6 2.35 -5.6 .9 -5.0 .65 C-4.6 .9 -4.6 2.35 -5.0 2.6 Z', '#4a5168');
    });
  },
  valise(x, y, z, c = '#c9187a') { Dc.plume(x, y, z, {}, (g, p) => { p('M-.10 .62 V.98 M.10 .62 V.98 M-.10 .98 H.10', null, '#59607a', .022); p('M-.20 .06 H.20 C.22 .06 .23 .08 .23 .10 V.60 C.23 .63 .22 .64 .20 .64 H-.20 C-.22 .64 -.23 .63 -.23 .60 V.10 C-.23 .08 -.22 .06 -.20 .06 Z', [clair(c, .2), sombre(c, .15), .64, .06]); p('M-.10 .12 V.58 M0 .12 V.58 M.10 .12 V.58', null, sombre(c, .25), .014); for (const s of [-.16, .16]) { g.fillStyle = '#23222e'; g.beginPath(); g.arc(s, .04, .04, 0, 7); g.fill(); } }); },
  /* an airliner of 38 m from above, nose to rot. o.ombre = a colour: only its shadow on the ground */
  jet(x, y, z, rot = 0, al = 1, o = {}) {
    const F = 'M19 0 C18.7 .8 17.2 1.65 14.6 1.9 L-9 1.9 C-13 1.8 -16.5 .95 -18.8 .25 L-18.8 -.25 C-16.5 -.95 -13 -1.8 -9 -1.9 L14.6 -1.9 C17.2 -1.65 18.7 -.8 19 0 Z', A = s => `M6.0 ${s * 1.5} L-3.4 ${s * 16.6} L-5.4 ${s * 17.0} L-3.0 ${s * 6.2} L-3.6 ${s * 1.5} Z`, E = s => `M-12.6 ${s * 1.0} L-17.3 ${s * 6.3} L-19.0 ${s * 6.5} L-17.4 ${s * .6} Z`, M = s => `M6.9 ${s * 4.5} C7.3 ${s * 4.9} 7.3 ${s * 6.3} 6.9 ${s * 6.7} H2.6 L1.6 ${s * 5.6} L2.6 ${s * 4.5} Z`;
    Dc.plume(x, y, z, { rot, al }, (g, p) => {
      if (o.ombre) { for (const s of [1, -1]) { p(A(s), o.ombre); p(E(s), o.ombre); p(M(s), o.ombre); } p(F, o.ombre); return; }
      const c = '#d8322a'; for (const s of [1, -1]) { p(M(s), ['#e3e7ef', '#9aa3b5', s * 4.4 + 1.2, s * 4.4 - 1.2]); p(`M6.9 ${s * 4.5} C7.3 ${s * 4.9} 7.3 ${s * 6.3} 6.9 ${s * 6.7} L6.5 ${s * 6.7} V${s * 4.5} Z`, '#59607a'); p(A(s), s > 0 ? '#eef1f7' : '#d5dbe6'); p(`M-3.4 ${s * 16.6} L-5.4 ${s * 17.0} L-5.0 ${s * 15.4} L-2.7 ${s * 15.4} Z`, c); p(`M-2.4 ${s * 2.2} L-1.9 ${s * 6.0} L-3.9 ${s * 14.8}`, null, '#aeb7c8', .16); p(E(s), s > 0 ? '#e3e8f0' : '#cfd6e2'); }
      p(F, ['#ffffff', '#c9d0dd', 1.9, -1.9]); p('M-10.5 0 L-19.4 .34 V-.34 Z', c); p('M17.55 .88 C16.9 1.15 16.2 1.3 15.6 1.36 L15.2 .72 C15.5 .3 15.5 -.3 15.2 -.72 L15.6 -1.36 C16.2 -1.3 16.9 -1.15 17.55 -.88 C16.95 -.3 16.95 .3 17.55 .88 Z', '#2f3a55'); p('M13.6 1.86 V-1.86', null, '#b6bfd0', .1);
    });
  },
  /* the ground under an approach, along x: the runway (45 m wide) has its axis at y = 0, its threshold at the place seuil (m); e = metres travelled by the camera; the drawing goes from -A to A and from -B to B */
  piste(A, B, z, e, seuil, o = {}) {
    const X = m => (m - e) * z, H = 45 * z, x0 = Math.max(-A, X(seuil)), dedans = (a, d) => X(a) < A + 1 && X(a + d) > -A - 1, rect = (a, y, d, h, c) => D.plaque(X(a + d / 2), y, d * z, h, c, 1, .01), g = D.g;
    for (let i = Math.floor((-A / z + e) / 24) - 1; i * 24 - e < A / z + 30; i++) for (let j = 0; j < 4; j++) { const q = i * 4 + j, xx = X((i + hasard(q)) * 24), yy = L(-B, B, hasard(q + 500)); g.globalAlpha = .55; g.fillStyle = q % 3 ? '#85bc63' : '#abd88c'; g.beginPath(); g.ellipse(D.X(xx), D.Y(yy), (.9 + hasard(q + 9) * 1.5) * D.u, (.12 + hasard(q + 5) * .2) * D.u, 0, 0, 7); g.fill(); } g.globalAlpha = 1;
    for (let i = Math.floor((-A / z + e) / 15) - 1; i * 15 - e < A / z + 20; i++) for (const c of [1, -1]) { const q = i * 2 + (c > 0 ? 1 : 0), R = .26 + .2 * hasard(q + 40), y = c * (B - .15 - 1.1 * hasard(q + 41) * (o.arbres ?? 1)); if (hasard(q + 42) < .25) continue; RIV.ombre(X(i * 15 + 9 * hasard(q)), y, R * 2.5, .5); D.pic(['rivArbre', 'rivSapin', 'rivArbre2'][Math.floor(hasard(q + 43) * 3)], X(i * 15 + 9 * hasard(q)), y, R * 2.3); }
    if (x0 < A) { D.ligne([[x0, -H / 2], [A, -H / 2], [A, H / 2], [x0, H / 2]], '#6a7183', 0, 1, { ferme: 1, plein: '#6a7183' }); for (const s of [-1, 1]) D.ligne([[x0, s * (H / 2 - 1.4 * z)], [A, s * (H / 2 - 1.4 * z)]], '#f4f6fb', .9 * z, 1); if (dedans(seuil + 6, 30)) for (let i = 0; i < 12; i++) rect(seuil + 6, (i - 5.5) * 3.2 * z + (i < 6 ? -1 : 1) * .5 * z, 30, 1.7 * z, '#f4f6fb'); for (let m = seuil + 90; m < e + A / z + 40; m += 50) if (dedans(m, 30)) rect(m, 0, 30, .9 * z, '#f4f6fb'); for (const s of [-1, 1]) if (dedans(seuil + 300, 45)) rect(seuil + 300, s * 11 * z, 45, 6 * z, '#f4f6fb'); }
    D.ligne([[-A, 0], [Math.max(-A, x0 - .1), 0]], '#ffffff', .05, .8, { tirets: 1 });
  },
  /* streaks of wind that run toward -y, between x0 and x1, y0 and y1: each one fades toward its tail */
  vent(x0, x1, y0, y1, t, al = 1, n = 16) { const H = y1 - y0 + 3, g = D.g; for (let i = 0; i < n; i++) { const x = L(x0, x1, (i + .8 * hasard(i + 3)) / n), l = 1.2 + .9 * hasard(i + 11), y = y1 + 1.5 - mod(hasard(i + 40) * H + t * (3.2 + hasard(i + 77)), H), X = D.X(x), q = g.createLinearGradient(0, D.Y(y), 0, D.Y(y + l)); q.addColorStop(0, 'rgba(255,255,255,.95)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.globalAlpha = al * (.55 + .4 * hasard(i + 21)); g.strokeStyle = q; g.lineCap = 'round'; g.lineWidth = .075 * D.u; g.beginPath(); g.moveTo(X, D.Y(y)); g.quadraticCurveTo(X + .10 * D.u, D.Y(y + l * .5), X, D.Y(y + l)); g.stroke(); } g.globalAlpha = 1; }
});

/* the map to read in the exercise "nommer": 18 x 8 units */
const PLANCHES = {
  carte(d) {
    Dc.sur(d, () => {
      const s = -2.75, n = 2.55, z = (n - s) / 120, x = -3.6, xa = x + 90 * z, m = [x, s + .52], F = .92, bout = x + (n - m[1]) * .75;
      RIV.carte(s, n, z, 9, 1, { gros: .9, vagues: 34, vide: (X, y) => y > 0 && X > x - 1.4 && X < xa + 1.2 || Math.abs(X - x) < 1.5 || Math.abs(X - 5.4) < .9, fixe: () => { RIV.quai(x - .85, x + .85, n, 1); RIV.quai(x - .85, x + .85, s, -1); } });
      D.ligne([m, [bout, n]], '#ffffff', .07, .95, { tirets: 1 }); RIV.bateau([x, s], 0, Math.PI / 2, .16);
      Dc.vec(m[0], m[1], 0, 4 * F, RIV.b, { w: .2 }); Dc.vec(m[0], m[1] + 4 * F, 3 * F, 0, RIV.c, { w: .2 }); Dc.vec(m[0], m[1], 3 * F, 4 * F, RIV.t, { w: .24 });
      Dc.cote(x, n + .72, bout, n + .72, '', 1, { c: '#0b6b3a', w: .1, bouts: 1 }); Dc.cote(5.4, s, 5.4, n, '', 1, { c: INK, w: .1, bouts: 1 });
    });
  }
};

function creerFilm({ at, SC, _, LG }) {
  const { vu, scn, lab, C, P } = Dc, { b: VB, c: VC, t: VT, coques } = RIV, NORD = Math.PI / 2, DEG = Math.PI / 180, ms = (x, d = 1) => Dc.q(x, d, 'm/s');
  /* the river of the example, 120 m wide: s and n = its shores, x = the two docks, z = units for one metre, zb = size of the boat, larger than the scale so that it can be seen */
  const riviere = (v, x) => { const s = v ? -4.5 : -3.1, n = v ? 2.7 : 2.8; return { s, n, x, z: (n - s) / 120, zb: .2 }; };
  const lieu = (R, tau, vx, vy = 4) => [R.x + vx * tau * R.z, R.s + vy * tau * R.z];
  /* land, water, the two docks that face each other, a cabin on each side. e = metres travelled by the water, o.libre = [x0, x1] on the north shore without trees, for a measure */
  const terrain = (R, e, al, o = {}) => RIV.carte(R.s, R.n, R.z, e, al, { ...o, vide: (x, y, r) => {
    const N = y > 0; if (Math.abs(x - R.x) < 1.35 + r && (N ? y < R.n + 1.3 : y > R.s - 1.3)) return true; if (o.chalets !== 0 && Math.abs(x - R.x - (N ? -2.7 : 2.6)) < 1.0 + r && (N ? y < R.n + 1.6 : y > R.s - 1.6)) return true; return N && o.libre && x > o.libre[0] - r && x < o.libre[1] + r && y < (o.libre[2] ?? 99);
  }, fixe: () => {
    if (o.chalets !== 0) { RIV.sentier([[R.x - 2.6, R.n + .62], [R.x - 1.5, R.n + .66], [R.x - .5, R.n + .4]]); RIV.sentier([[R.x + 2.5, R.s - .58], [R.x + 1.4, R.s - .62], [R.x + .4, R.s - .4]]); RIV.chalet(R.x - 2.7, R.n + .80, 1.25, .84, '#4a6aa5'); RIV.chalet(R.x + 2.6, R.s - .72, 1.2, .80, '#b5493a'); }
    const g = o.large || .95; RIV.quai(R.x - g, R.x + .95, R.n, 1); RIV.quai(R.x - g, R.x + .95, R.s, -1);
  } });
  /* a white sheet where a calculation is written */
  const feuille = (x, y, w, h, al) => { if (al > .01) { D.plaque(x + .05, y - .12, w, h, 'rgba(27,22,51,.20)', al, .16); D.plaque(x, y, w, h, '#ffffff', al, .14); } };
  const horloge = (x, y, r, s, al, dec = 0) => Dc.chrono(x, y, r, s, al, { dec });
  /* a measure on the shore or on the water, with its white plate */
  const mesure = (a, b, s, k, c, x, y, o = {}) => { if (k < .01) return; D.ligne([a, b], '#ffffff', .20, k * .8, { k }); Dc.cote(a[0], a[1], b[0], b[1], '', k, { c, w: .09, k, bouts: 1 }); lab(s, x, y, seg(k, .5, 1), P.vert, o.size || .56, { fg: c, w: 750 }); };

  return {
    /* the boat leaves, points straight across, and lands somewhere else */
    0(t) {
      const v = D.v, R = riviere(v, v ? -2.5 : -5.2), t0 = SC[0].t0, al = scn(t, t0), T = (i, m) => at(0, i, m), k = (i, m, d = .3) => seg(t, T(i, m) - d, T(i, m) + .2), a = t0 + .8, fin = T(1, 'loin') - .1, K = 30 / (fin - a), tau = cl((t - a) * K, 0, 30), q = seg(t, t0 + .5, T(0, 'face') + .2), xa = R.x + 90 * R.z;
      D.camera(L(R.x + (v ? 1.3 : 3.4), 0, q), L(v ? -2.0 : -1.25, 0, q), L(v ? 1.35 : 1.42, 1, q), () => {
        terrain(R, 3 * K * (t - a), al, { libre: [R.x - 1, xa + 1.6] });
        const p = lieu(R, tau, 3), f = k(0, 'face', .5), d = k(1, 'loin'); D.ligne([[R.x, R.s + .5], [R.x, R.n - .05]], '#ffffff', .08, al * f, { tirets: 1, k: f }); RIV.trace([R.x, R.s], [xa, R.n], tau / 30, 6, al * .95);
        RIV.bateau(p, tau / 30, NORD, R.zb, { al, sillage: Math.min(2.1, 4 * tau * R.z) * (1 - .7 * seg(t, fin, fin + .8)) });
        lab(_('quai d’en face', 'dock on the other side'), R.x + (v ? .2 : 0), R.n + (v ? 1.05 : .92), al * f * (1 - seg(t, fin - .5, fin - .1)), P.blanc, .5);
        if (t > fin) D.land(xa, R.n, (t - fin) / .9, '#ffffff', .7); mesure([R.x, R.n + .22], [xa, R.n + .22], '90 m', al * d, '#0b6b3a', (R.x + xa) / 2, R.n + (v ? 1.05 : .88));
      });
    },

    /* the airport. F = units for 1 m/s in the diagram above the walkway */
    1(t) {
      const v = D.v, t0 = SC[1].t0, al = scn(t, t0), T = (i, m) => at(1, i, m), k = (i, m, d = .3) => seg(t, T(i, m) - d, T(i, m) + .2), B = SC[1].beats.map(q => q.t0), z = v ? .95 : 1.3, sol = v ? -4.0 : -2.95, tete = sol + 2.05 * z, va = (x, w, a) => x + w * z * (t - a);
      const p1 = 1 - seg(t, B[2] - .35, B[2]), p2 = seg(t, B[2], B[2] + .35) * (1 - seg(t, B[3] - .35, B[3])), p3 = seg(t, B[3], B[3] + .35), tr = B[3] + (v ? 1.1 : .8), x3 = v ? -4.4 : -7.4, qui = (x, y, n, a, o = {}) => a > .01 && Dc.perso(x, y, z, { qui: n, al: a, ...o }), pas = { pose: 'marche', p: mod(t, 1) };
      const xA = va(v ? -4.3 : -8.2, .6, t0), xB = va(v ? -6.3 : -11.4, 2, B[1] - .1), xC = va(v ? 4.2 : 5.0, -.8, B[2]), xA3 = va(x3, .6, tr), xB3 = va(x3, 2, tr);
      RIV.hall(sol, z, .6 * (t - t0), al, y => { if (p1 > .01) { D.groupe(p1, () => RIV.valise(xA - .62 * z, y, z)); qui(xA, y, 6, p1); qui(xB, y, 5, p1, pas); } qui(xC, y, 4, p2, { ...pas, sens: -1 }); qui(xA3, y, 6, p3); qui(xB3, y, 5, p3, pas); }, { xq: v ? 5.2 : 7.0, devant: () => qui(x3, sol - .55 * z, 3, p3 + (1 - p3) * 0) });
      /* the two arrows and their sum */
      const F = v ? 2.45 : 2.9, x = L(v ? -2.45 : -7.4, v ? .75 : -5.1, seg(t, B[2] - .3, B[2] + .2)), y1 = v ? 3.1 : 2.1, y2 = v ? .95 : .75, dg = al * (1 - seg(t, B[3] - .3, B[3] + .1)), a1 = k(0, 'v1'), s = .54, mot = (m, X, Y, a, c, e = s) => Dc.mot(m, X, Y, e, a, { c, w: 750 });
      Dc.vec(x, y1, .6 * F, 0, VC, { al: dg * a1, k: a1, w: .2 }); mot(_('tapis|0,6 m/s', 'walkway|0.6 m/s'), x + .3 * F, y1 + .82, dg * a1, VC);
      const a2 = k(1, 'v2') * p1, a3 = k(1, 'somme') * p1; Dc.vec(x + .6 * F, y1, 1.4 * F, 0, VB, { al: dg * a2, k: a2, w: .2 }); mot(_('marche|1,4 m/s', 'walk|1.4 m/s'), x + 1.3 * F, y1 + .82, dg * a2, VB);
      for (const X of [x, x + 2 * F]) D.ligne([[X, y1 - .2], [X, y2 + .2]], VT, .04, dg * a3, { tirets: 1 }); Dc.vec(x, y2, 2 * F, 0, VT, { al: dg * a3, k: a3, w: .24 }); mot(_('vu du plancher : 2,0 m/s', 'seen from the floor: 2.0 m/s'), x + F, y2 - .62, dg * a3, VT, .56);
      const c2 = k(2, 'contre') * p2, c3 = k(2, 'reste') * p2, y3 = y1 - .62; Dc.vec(x + .6 * F, y3, -1.4 * F, 0, VB, { al: dg * c2, k: c2, w: .2 }); mot(_('marche|1,4 m/s', 'walk|1.4 m/s'), x - .82 * F, y3 + .82, dg * c2, VB);
      D.ligne([[x, y1 - .2], [x, y2 + .2]], VT, .04, dg * c3, { tirets: 1 }); D.ligne([[x - .8 * F, y3 - .2], [x - .8 * F, y2 + .2]], VT, .04, dg * c3, { tirets: 1 }); Dc.vec(x, y2, -.8 * F, 0, VT, { al: dg * c3, k: c3, w: .24 }); mot(_('il reste 0,8 m/s', '0.8 m/s is left'), x - .4 * F, y2 - .62, dg * c3, VT, .56);
      if (p1 > .01 && t < B[1] + .3) Dc.vec(xA, tete + .1, .6 * F * .8, 0, VC, { al: al * k(0, 'debout') * (1 - seg(t, B[1] - .2, B[1] + .3)), k: k(0, 'debout'), w: .15 });
      /* relative to what? the same person, seen from the walkway and from the floor */
      if (p3 > .01 && t > tr) {
        const h1 = tete + (v ? .5 : .35), h2 = h1 + (v ? 2.3 : 1.9), a = al * p3 * seg(t, tr + .3, tr + .8), xb = Math.min(xB3, v ? 5.3 : 10.6), ta = k(3, 'tapis2'), so = k(3, 'sol2'); D.ligne([[x3, tete - .1], [x3, h2 + .2]], VT, .04, a, { tirets: 1 }); D.ligne([[xA3, tete - .1], [xA3, h1 + .2]], VB, .04, a, { tirets: 1 }); D.ligne([[xb, tete - .1], [xb, h2 + .2]], INK, .04, a, { tirets: 1 });
        Dc.cote(xA3, h1, xb, h1, '', a, { c: VB, w: .09 }); Dc.cote(x3, h2, xb, h2, '', a, { c: VT, w: .09 }); const e = v ? .5 : .54; lab(_('par rapport au tapis|1,4 m/s', 'relative to the walkway|1.4 m/s'), (xA3 + xb) / 2, h1 + (v ? .95 : .80), al * ta, P.bleu, e, { fg: VB, w: 750 }); lab(_('par rapport au plancher|2,0 m/s', 'relative to the floor|2.0 m/s'), (x3 + xb) / 2 - (v ? .3 : 0), h2 + (v ? .95 : .80), al * so, '#dcdff5', e, { fg: VT, w: 750 });
      }
    },

    /* near the boat, in real time: 1 s on the screen is 1 s, and everything is at the same scale */
    2(t) {
      const v = D.v, t0 = SC[2].t0, al = scn(t, t0), T = (i, m) => at(2, i, m), k = (i, m, d = .3) => seg(t, T(i, m) - d, T(i, m) + .2), B = SC[2].beats.map(q => q.t0), z = v ? .30 : .25, s = v ? -4.9 : -3.4, ta = B[2] + .9, tf = B[3] + .1, q = cl(t - ta, 0, tf - ta), e = 3 * cl(t - B[1], 0, tf - B[1]), pr = [1 - seg(t, B[1] - .3, B[1] + .05), seg(t, B[1] - .05, B[1] + .3) * (1 - seg(t, B[2] - .3, B[2] + .05)), seg(t, B[2] - .05, B[2] + .3)];
      const x0 = v ? -3.0 : -4.6, f0 = v ? .55 : .45, F = v ? 1.05 : .95, w = seg(t, B[3], B[3] + 1), c = i => [x0 + 3 * z * i, s + 4 * z * i + 2.75 * z], fin = c(tf - ta), but = v ? [-1.9, -3.4] : [-1.7, -2.1], gr = L(1, v ? 1.6 : 1.85, w), pl = mix(fin, but, w), fl = L(f0, F, w), pres = f => D.monde(pl[0] - gr * fin[0], pl[1] - gr * fin[1], gr, f);
      pres(() => {
        RIV.carte(s, 99, z, e, al, { gros: v ? 1.9 : 1.7, vagues: 40, vide: (x, y, r) => Math.abs(x - x0) < 2.2 + r && y > s - 2.2 });
        /* no current: the water does not move */
        if (pr[0] > .01) { const d = Math.max(0, t - Math.max(T(0, 'vb') - .7, B[1] - .3 - (v ? 6 : 4.9) / (4 * z))) * 4 * z, m = [x0, c(0)[1] + d], a = k(0, 'vb'); Dc.vec(m[0], m[1], 0, 4 * f0, VB, { al: al * pr[0] * a, k: a, w: .2, val: ms(4), size: .62, cote: 1, ou: .66 }); RIV.bateau(m, .5, NORD, z, { al: al * pr[0], centre: 1, sillage: Math.min(2.6, d) }); lab(_('par rapport à l’eau', 'relative to the water'), m[0] + (v ? 3.1 : 3.4), m[1] + 2.4 * f0, al * pr[0] * k(0, 'eau'), P.bleu, .54); }
        /* no engine: the boat and a leaf go with the water */
        if (pr[1] > .01) { const d = 3 * z * (t - B[1]), y = v ? -.8 : -.5, m = [x0 - .4 + d, y], a = k(1, 'vc'), co = k(1, 'courant'); RIV.feuille(x0 + 1.9 + d, y - 1.7, .62, .4, al * pr[1]); Dc.vec(m[0], m[1], 3 * f0, 0, VC, { al: al * pr[1] * a, k: a, w: .2, val: ms(3), size: .62, ou: .98 }); RIV.bateau(m, .5, NORD, z, { al: al * pr[1], centre: 1 }); lab(_('courant', 'current'), v ? 2.9 : 5.4, v ? 2.9 : 1.6, al * pr[1] * co, P.sarcelle, .54); Dc.vec(v ? 1.6 : 4.2, v ? 2.1 : .8, 3 * .8, 0, VC, { al: al * pr[1] * co, w: .14 }); }
        /* both: 4 m north and 3 m east every second */
        if (pr[2] > .01) {
          const o = al * pr[2] * (1 - w), n = Math.floor(q + 1e-6), g4 = o * k(2, 'quatre'), g3 = o * k(2, 'trois'); for (let i = 0; i < n; i++) RIV.bateau(c(i), .5, NORD, z, { al: o * .34, centre: 1, fantome: 1 });
          for (let i = 0; i < n; i++) { const g = o * seg(q, i + 1, i + 1.25), h = [c(i)[0], c(i + 1)[1]]; D.ligne([c(i), h], VB, .11, g, { fleche: 1, tete: .24 }); D.ligne([h, c(i + 1)], VC, .11, g, { fleche: 1, tete: .24 }); }
          if (n > 1) { Dc.mot('4 m', c(1)[0] - .66, c(1)[1] + 2.4 * z, .58, g4, { c: VB, w: 750 }); Dc.mot('3 m', c(1)[0] + .9 * z, c(2)[1] + .44, .58, g3, { c: VC, w: 750 }); }
        }
      });
      Dc.rose(v ? 4.5 : 9.4, v ? -3.7 : -1.6, v ? .66 : .8, al * seg(t, T(0, 'vb'), T(0, 'vb') + .5));
      /* tip to tail */
      if (t > B[3]) {
        const a = seg(t, B[3] + .3, B[3] + .9), u = seg(t, T(3, 'bout') - .35, T(3, 'bout') + .65), g = seg(t, T(3, 'total') - .6, T(3, 'total')), m = but, h = seg(t, T(3, 'total') + 1.1, T(3, 'total') + 1.6);
        Dc.vec(m[0], m[1], 0, 4 * fl, VB, { al: al * a, w: .22, val: ms(4), size: .66 }); Dc.vec(m[0], m[1] + 4 * F * u, 3 * fl, 0, VC, { al: al * a, w: .22, val: ms(3), size: .66, ou: L(.95, .5, u) }); Dc.vec(m[0], m[1], 3 * F, 4 * F, VT, { al: al * g, k: g, w: .28, val: ms(5), size: .74, cote: -1, ou: .6 }); Dc.angle(m[0], m[1], v ? 1.75 : 1.65, 90, 53.13, '37°', al * h, { c: INK, size: .5, dist: .42 });
        Dc.eq([{ b: [{ t: ms(5), c: VT, w: 750 }, ' = ', { r: [{ t: Dc.nb(4, 1), c: VB }, '² + ', { t: Dc.nb(3, 1), c: VC }, '²'] }], c: '#ffffff' }], v ? 0 : 6.6, v ? 4.3 : 1.7, v ? .66 : .74, al * h);
      }
      if (pr[2] > .01) pres(() => RIV.bateau(c(q), .5, NORD, z, { al: al * pr[2], centre: 1, sillage: Math.min(2.2, 4 * z * q) * (1 - .7 * w) }));
    },

    /* the same crossing with three currents, then the three films on top of each other */
    3(t) {
      const v = D.v, t0 = SC[3].t0, al = scn(t, t0), T = (i, m) => at(3, i, m), k = (i, m, d = .3) => seg(t, T(i, m) - d, T(i, m) + .2), B = SC[3].beats.map(q => q.t0), cour = [0, 1.5, 3], u = seg(t, B[1] + .05, B[1] + 1), a1 = al * (1 - seg(t, B[1] + .45, B[1] + 1)), a2 = al * seg(t, B[1] + .4, B[1] + 1);
      if (a1 > .01) cour.forEach((c, i) => {
        const b = D.bords, W = v ? 10.9 : (b.r - b.l - 1.1) / 3, H = v ? 3.5 : b.h - b.b - .55, x = v ? 0 : (i - 1) * (W + .28) * (1 - u), y = v ? (1 - i) * 3.75 * (1 - u) : 0, a = a1 * (i ? 1 - .5 * u : 1) * seg(t, t0 + .1 + i * .25, t0 + .6 + i * .25), f = i ? k(0, i > 1 ? 'fort' : 'moyen') : seg(t, T(0, 'trois') + .7, T(0, 'trois') + 1.1), nom = [_('sans courant', 'no current'), ms(1.5), ms(3)][i];
        Dc.vue(x, y, W, H, a, (w, h) => {
          const e = v ? 2.2 : 5.0, s = -e / 2 - (v ? 0 : .1), n = s + e, X = v ? -3.6 : -1.9, F = v ? .85 : .9; RIV.carte(s, n, e / 120, c * 5 * (t - t0), 1, { l: -w / 2, r: w / 2, gros: v ? .62 : .8, vagues: v ? 22 : 30, vide: (x, y, r) => Math.abs(x - X) < 1 + r, fixe: () => { RIV.quai(X - .75, X + .75, n, 1, .34); RIV.quai(X - .75, X + .75, s, -1, .34); } });
          RIV.bateau([X, s], 0, NORD, v ? .15 : .19, { c: coques[i] }); if (c) Dc.vec(v ? -.9 : -.6, 0, c * F, 0, VC, { al: f, k: f, w: .19 });
        });
        lab(_('jour ' + (i + 1), 'day ' + (i + 1)), x + (v ? -W / 2 + .95 : -W / 2 + 1.0), y + H / 2 - (v ? .42 : .44), a * (1 - u), P.blanc, .5, { w: 700 }); lab(nom, v ? 3.3 : x + (i ? .6 : .7), v ? y : y - (i ? .95 : .1), a * f * (1 - u), i ? P.sarcelle : P.blanc, .56, { fg: i ? VC : INK, w: 750 });
      });
      if (a2 > .01) {
        const R = riviere(v, v ? -2.9 : -6.6), ts = T(1, 'films') + .45, te = T(1, 'meme') + .15, d3 = T(3, 'quatre') + .25, tau = t < B[2] ? 30 * cl((t - ts) / (te - ts)) : t < d3 ? L(30, 15, seg(t, B[2], B[2] + .8)) : 15 + 15 * cl((t - d3) / (T(3, 'trente') - d3 + .1)), g = tau / 30, xa = R.x + 90 * R.z, Y = lieu(R, tau, 0)[1], m2 = seg(t, B[2], B[2] + .4);
        terrain(R, 0, a2, { libre: [R.x - 1, xa + 1.2, v ? R.n + 1.2 : 99], chalets: 0, vagues: 36 }); if (v) feuille(0, 4.7, 10.7, 1.9, a2 * k(3, 'largeur'));
        cour.forEach((c, i) => RIV.trace([R.x, R.s], [R.x + c * 30 * R.z, R.n], g, 6, a2 * .85, i ? coques[i] : '#ffffff'));
        D.ligne([[R.x - .9, Y], [xa + .9, Y]], INK, .06, a2 * seg(t, ts - .4, ts), { tirets: 1 });
        const C_ = cour.map(c => RIV.milieu(lieu(R, tau, c), g, NORD, R.zb));
        const s2 = a2 * seg(t, T(2, 'cote') - .3, T(2, 'cote') + .2) * (1 - seg(t, B[3] + .1, B[3] + .5)), s3 = a2 * k(2, 'eloigne', .5) * (1 - seg(t, B[3] + .1, B[3] + .5)), f = .45, b4 = a2 * k(3, 'quatre');
        C_.forEach((m, i) => { if (cour[i]) Dc.vec(m[0], m[1], cour[i] * .52, 0, VC, { al: s2, w: .16 }); Dc.cote(m[0] - .42, Y, m[0] - .42, R.n, '', s3, { c: INK, w: .06 }); Dc.vec(m[0], m[1], 0, 4 * f, VB, { al: b4 * (1 - seg(tau, 19, 23)), w: .18 }); });
        C_.forEach((m, i) => RIV.bateau(m, g, NORD, R.zb, { al: a2, centre: 1, c: coques[i], sillage: Math.min(1.4, 4 * tau * R.z) })); lab('60 m', C_[1][0] - .42, (Y + R.n) / 2, s3, P.blanc, .5, { w: 750 });
        lab(_('le courant longe la rive', 'the current follows the shore'), v ? 0 : 3.6, v ? 4.6 : -1.6, s2, P.sarcelle, .54, { fg: VC }); if (tau >= 30 && t < B[2]) cour.forEach(c => D.land(R.x + c * 30 * R.z, R.n, (t - te) / .9, '#ffffff', .7));
        const la = k(3, 'largeur'); if (la > .01) { const X = R.x - (v ? 1.55 : 1.7); D.ligne([[X, R.s], [X, R.n]], '#fff', .2, a2 * la * .7); Dc.cote(X, R.s, X, R.n, '', a2 * la, { c: INK, w: .08, k: la, bouts: 1 }); lab('120 m', X - (v ? 0 : .1), v ? -.9 : -.2, a2 * la, P.blanc, .54, { w: 750 }); }
        horloge(v ? 4.35 : 3.5, v ? -2.9 : 1.55, v ? .72 : .95, tau, a2); if (!v) feuille(6.5, -1.55, 7.8, 2.1, a2 * la);
        Dc.eq([{ t: 'Δt', w: 750 }, ' = ', { f: ['120 m', { t: ms(4), c: VB }] }, ' = ', { b: [{ t: '30 s', w: 750 }], c: P.or, al: k(3, 'trente') }], v ? 0 : 6.5, v ? 4.7 : -1.55, .7, a2 * la);
      }
    },

    /* a log floats in front of the dock: the current carries the log, the boat and its foam in the same way */
    4(t) {
      const v = D.v, R = riviere(v, v ? -2.5 : -6.2), t0 = SC[4].t0, al = scn(t, t0), T = (i, m) => at(4, i, m), k = (i, m, d = .3) => seg(t, T(i, m) - d, T(i, m) + .2), B = SC[4].beats.map(q => q.t0), ts = T(0, 'dessus') - .1, te = T(2, 'trente') + .1, K = 30 / (te - ts), e = 3 * K * (Math.min(t, te) - ts), tau = cl((t - ts) * K, 0, 30), g = tau / 30, xa = R.x + 90 * R.z, xl = R.x + e * R.z, yl = R.n - .20, p = lieu(R, tau, 3), l = v ? 1.4 : 1.5;
      terrain(R, e, al, { libre: [R.x - 1, xa + 1.4, v ? R.n + 1.2 : 99], chalets: v ? 0 : 1 }); if (v) feuille(0, 4.83, 10.4, 1.76, al * k(3, 'largeur'));
      const dr = k(2, 'derive'), vise = seg(t, ts - .15, ts + .2) * (1 - seg(t, te - .1, te + .3)); RIV.trace([R.x, R.s], [xa, R.n], g, 6, al * dr * .95);
      if (tau > 0) D.ligne([[p[0], R.s + .1], [p[0], p[1]]], '#ffffff', .09, al * .75 * (1 - .8 * dr));
      const m = RIV.bateau(p, g, NORD, R.zb, { al, avant: .2 + .085 * l, sillage: Math.min(1.8, 4 * tau * R.z) * (1 - .7 * seg(t, te, te + .6)) }); D.ligne([[m[0], m[1] + 2.75 * R.zb], [xl, yl - .16]], '#ffd23a', .10, al * vise, { tirets: 1 }); RIV.tronc(xl, yl, l, 0, al);
      const po = al * vu(t, T(1, 'pointe') - .3, te - .2); lab(_('toujours droit|devant', 'always straight|ahead'), m[0] - (v ? 1.95 : 2.1), (m[1] + yl) / 2 + .1, po, P.or, .5); if (t > te) D.land(xl, yl, (t - te) / .9, '#ffffff', .8);
      mesure([R.x, R.n + .24], [xa, R.n + .24], t > T(2, 'mot') - .3 ? _('dérive : 90 m', 'drift: 90 m') : '90 m', al * dr, '#0b6b3a', (R.x + xa) / 2, R.n + (v ? .80 : .88), { size: v ? .52 : .56 });
      horloge(v ? 4.3 : .9, v ? -2.9 : .7, v ? .75 : .95, tau, al * seg(t, ts - .1, ts + .3));
      const la = k(3, 'largeur'), tm = k(3, 'temps'), d2 = k(3, 'derive2'), X = R.x - (v ? 1.6 : 1.7); if (la > .01) { D.ligne([[X, R.s], [X, R.n]], '#fff', .2, al * la * .7); Dc.cote(X, R.s, X, R.n, '', al * la, { c: INK, w: .08, k: la, bouts: 1 }); lab('120 m', X - (v ? 0 : .1), v ? -.9 : -.2, al * la, P.blanc, .54, { w: 750 }); }
      if (!v) feuille(6.4, -.15, 7.9, 4.0, al * la); const s = v ? .56 : .66, or = (q, a) => ({ b: [{ t: q, w: 750 }], c: a > .5 ? P.or : '#ffffff' });
      Dc.eq(v ? ['120 m ÷ ', { t: ms(4), c: VB }, ' = ', or('30 s', tm)] : [{ f: ['120 m', { t: ms(4), c: VB }] }, ' = ', or('30 s', tm)], v ? 0 : 6.4, v ? 5.24 : .9, s, al * la); Dc.eq([{ t: ms(3), c: VC }, ' × ', or('30 s', tm), ' = ', { t: '90 m', c: '#0b6b3a', w: 750, al: d2 }], v ? 0 : 6.4, v ? 4.38 : -1.2, s, al * tm);
    },

    /* the bow turns upstream until the sum of the two arrows points at the dock */
    5(t) {
      const v = D.v, R = riviere(v, v ? -.7 : -3.7), t0 = SC[5].t0, al = scn(t, t0), T = (i, m) => at(5, i, m), k = (i, m, d = .3) => seg(t, T(i, m) - d, T(i, m) + .2), TH = Math.asin(.75), th = L(0, .58 * TH, seg(t, T(0, 'tourne') - .2, T(0, 'amont') + .6)) + .42 * TH * seg(t, T(1, 'somme') - .1, T(1, 'nord') + .1), F0 = v ? .84 : .82;
      const td = T(2, 'angle') + .55, ta = T(3, 'duree') + .5, g = cl((t - td) / (ta - td)), K = 45.36 / (ta - td), e = t < td ? 4 * (t - td) : 3 * K * (Math.min(t, ta) - td), F = L(F0, F0 * .64, seg(t, td, td + .5)), y0 = R.s + 2.75 * R.zb + .05, y1 = R.n - 2.6 * R.zb * Math.cos(th), m = [R.x, L(y0, y1, g)], bx = -4 * Math.sin(th), by = 4 * Math.cos(th), xl = R.x + (R.n - y0) * (3 + bx) / by, ok = seg(t, T(1, 'nord') - .1, T(1, 'nord') + .3);
      terrain(R, e, al, { libre: [R.x - 1, R.x + 5.2, v ? R.n + 1.1 : 99], chalets: v ? 0 : 1 }); D.ligne([[R.x, y0], [xl, R.n]], '#ffffff', .08, al, { tirets: 1 }); if (ok < 1) { D.ring(xl, R.n, .22, al * (1 - ok), '#ffffff', .09); D.ball_([xl, R.n], .08, '#ffffff', al * (1 - ok)); } if (t > T(1, 'nord')) D.land(R.x, R.n, (t - T(1, 'nord')) / 1.0, '#ffffff', .9);
      const f3 = 1 - seg(g, .68, .78), pt = 1 + .5 * vu(t, T(2, 'hyp') - .3, T(2, 'hyp') + .8), lb = al * (1 - seg(t, td - .1, td + .3)), re = k(3, 'reste', .5), ri = lb * k(2, 'rect'), a = [m[0] + bx * F, m[1] + by * F], b = [a[0] + 3 * F, a[1]], c = .66;
      if (ri > .01) { D.ligne([m, a, b], '#fff', 0, ri * .38, { ferme: 1, plein: '#ffffff' }); D.ligne([[b[0] - c, b[1]], [b[0] - c, b[1] - c], [b[0], b[1] - c]], INK, .075, ri); }
      if (th > .05 && t > SC[5].beats[1].t0) Dc.angle(m[0], m[1], .95, 90, 90 + th / DEG, t > T(2, 'angle') - .3 ? '49°' : t > T(2, 'sinus') - .4 ? 'θ' : '', lb, { c: INK, size: .54, dist: .40 }); Dc.vec(m[0], m[1], bx * F, by * F, VB, { al: al * f3, w: .2 * pt, val: lb > .02 ? ms(4) : '', size: .62 }); Dc.vec(a[0], a[1], 3 * F, 0, VC, { al: al * f3, w: .2, val: lb > .02 ? ms(3) : '', size: .62 }); Dc.vec(m[0], m[1], (3 + bx) * F, by * F, VT, { al: al * f3, w: .26 });
      RIV.bateau(m, 0, NORD + th, R.zb, { al, centre: 1, sillage: g > 0 ? 1.6 * Math.min(1, g * 6) * (1 - seg(t, ta, ta + .3)) : 0 }); lab(ms(2.65, 2), m[0] + 1.95, m[1] + by * F * .55, al * re * f3, P.blanc, .56, { fg: VT, w: 750 });
      horloge(v ? 4.2 : -8.3, v ? -2.8 : .55, v ? .75 : .95, 45.36 * g, al * seg(t, td - .1, td + .3));
      /* the calculations: the sheet grows with them */
      const si = k(2, 'sinus', .5), an = k(2, 'angle'), du = k(3, 'duree', .5), X = v ? 0 : 6.1, z = v ? .58 : .68, s2 = v ? si * (1 - seg(t, SC[5].beats[3].t0 - .1, SC[5].beats[3].t0 + .3)) : si, bas = L(L(L(1.65, .5, an), -1.0, re), -3.05, du); if (v) feuille(0, 4.62, 10.9, 2.15, al * si); else feuille(X, (3.7 + bas) / 2, 8.6, 3.7 - bas, al * si);
      Dc.eq(['sin θ = ', { f: [{ t: ms(3), c: VC }, { t: ms(4), c: VB }] }, ' = ' + Dc.nb(.75, 2)], v ? -1.55 : X, v ? 4.62 : 2.65, z, al * s2); Dc.eq([{ b: [{ t: 'θ = 49°', w: 750 }], c: P.or }], v ? 3.75 : X, v ? 4.62 : 1.12, z, al * s2 * an);
      Dc.eq([{ t: 'v~t~', c: VT }, ' = ', { r: [{ t: Dc.nb(4, 1), c: VB }, '² − ', { t: Dc.nb(3, 1), c: VC }, '²'] }, ' = ', { t: ms(2.65, 2), c: VT, w: 750 }], X, v ? 5.12 : -.28, v ? .54 : .62, al * re); Dc.eq(['Δt = ', { f: ['120 m', { t: ms(2.65, 2), c: VT }] }, ' = ', { b: [{ t: '45 s', w: 750 }], c: P.or }], X, v ? 4.12 : -1.95, v ? .52 : z, al * du);
    },

    /* two boats at the same time, then a current faster than the boat */
    6(t) {
      const v = D.v, R = riviere(v, v ? -1.7 : -4.6), t0 = SC[6].t0, al = scn(t, t0), T = (i, m) => at(6, i, m), k = (i, m, d = .3) => seg(t, T(i, m) - d, T(i, m) + .2), B = SC[6].beats.map(q => q.t0), a1 = al * (1 - seg(t, B[2] - .1, B[2] + .4)), a2 = al * seg(t, B[2], B[2] + .5), ta = T(0, 'droit') + .1, K = 30 / (T(1, 'vite') + .45 - ta), s1 = cl((t - ta) * K, 0, 30), s2 = cl((t - ta) * K, 0, 45.36), TH = Math.asin(.75), x2 = R.x - (v ? 1.9 : 2.0), xa = R.x + 90 * R.z, g = v ? 2.75 : 2.9;
      if (a1 > .01) {
        terrain(R, 3 * K * (Math.min(t, ta + 45.36 / K) - ta), a1, { libre: [x2 - 2.6, xa + 2.6], chalets: 0, large: g }); const R2 = { ...R, x: x2 }, p1 = lieu(R, s1, 3), p2 = lieu(R2, s2, 0, 2.6458), co = k(1, 'court'), re = v ? 1.05 : 1.1;
        RIV.trace([R.x, R.s], [xa, R.n], s1 / 30, 6, a1 * .95); RIV.trace([x2, R.s], [x2, R.n], s2 / 45.36, 9, a1 * .95, coques[1]);
        const m1 = RIV.bateau(p1, s1 / 30, NORD, R.zb, { al: a1, sillage: Math.min(1.5, 4 * s1 * R.z) * (s1 < 30 ? 1 : .3) }), m2 = RIV.bateau(p2, s2 / 45.36, NORD + TH, R.zb, { al: a1, c: coques[1], sillage: Math.min(1.5, 4 * s2 * R.z) * (s2 < 45.3 ? 1 : .3) });
        const e1 = a1 * seg(t, ta - .2, ta + .2), fin1 = s1 >= 30, fin2 = s2 >= 45.3; Dc.ecran(Dc.nb(s1) + ' s', m1[0] + (v ? 1.2 : 1.35), m1[1] - .1, e1, .5, { w: v ? 1.4 : 1.55, c: fin1 ? '#ffe08a' : '#8df0b4' }); Dc.ecran(Dc.nb(s2) + ' s', m2[0] - (v ? 1.2 : 1.45), m2[1] - .1, e1, .5, { w: v ? 1.4 : 1.55, c: fin2 ? '#ffe08a' : '#8df0b4' });
        Dc.mot('150 m', L(R.x, xa, .5) + re, L(R.s, R.n, .5) - .2, .56, a1 * co, { w: 750 }); Dc.mot('120 m', x2 - re, L(R.s, R.n, .42), .56, a1 * co, { w: 750 });
        lab(_('la plus rapide', 'the fastest'), xa + (v ? -.4 : .6), R.n + .75, a1 * k(1, 'vite'), P.blanc, .54, { w: 700 }); lab(_('la plus courte', 'the shortest'), x2 - (v ? 0 : .3), R.n + .75, a1 * co, P.or, .54, { w: 700 });
      }
      if (a2 > .01) {
        const F = v ? .92 : .84, m = v ? [-3.9, -3.3] : [-4.6, -2.35], c0 = [m[0] + 5 * F, m[1]], ph = 90 + 64 * Math.sin((t - B[2]) * 1.25 + .4), q = [c0[0] + 4 * F * Math.cos(ph * DEG), c0[1] + 4 * F * Math.sin(ph * DEG)], arc = Array.from({ length: 49 }, (_, i) => [c0[0] + 4 * F * Math.cos(i * Math.PI / 48), c0[1] + 4 * F * Math.sin(i * Math.PI / 48)]), di = k(2, 'direction'), RR = { ...R, x: m[0] };
        terrain(RR, 5 * 3 * (t - B[2]), a2, { chalets: 0, libre: [m[0] - 1, m[0] + 3.4, v ? R.n + 1.4 : 99] }); D.ligne(arc, '#ffffff', .07, a2, { tirets: 1, ferme: 1, plein: 'rgba(255,255,255,.22)' }); D.ligne([[m[0], m[1] + .6], [m[0], R.n]], '#ffffff', .09, a2, { tirets: 1 });
        Dc.vec(m[0], m[1], 5 * F, 0, VC, { al: a2, w: .2, val: _('courant : 5,0 m/s', 'current: 5.0 m/s'), size: .58, cote: -1 }); Dc.vec(c0[0], c0[1], q[0] - c0[0], q[1] - c0[1], VB, { al: a2, w: .2 }); Dc.vec(m[0], m[1], q[0] - m[0], q[1] - m[1], VT, { al: a2, w: .26 }); RIV.bateau(m, 0, ph * DEG, R.zb * 1.15, { al: a2, centre: 1, c: coques[1] }); lab(_('bateau : 4,0 m/s', 'boat: 4.0 m/s'), c0[0] + (v ? -.6 : 2.4 * F + 2.6), c0[1] + (v ? 4 * F + .75 : 3.4 * F), a2, P.bleu, .54, { fg: VB, w: 750 });
        lab(_('juste en face', 'straight across'), m[0] + (v ? .4 : 0), R.n + (v ? 1.0 : .85), a2 * k(2, 'plusvite'), P.blanc, .52); D.croix(m[0], R.n - .1, .36, a2 * di, C.F);
      }
    },

    /* a plane in a side wind. The runway lies along x; on a phone the whole ground turns by a quarter */
    7(t) {
      const v = D.v, t0 = SC[7].t0, al = scn(t, t0), T = (i, m) => at(7, i, m), k = (i, m, d = .3) => seg(t, T(i, m) - d, T(i, m) + .2), B = SC[7].beats.map(q => q.t0), a1 = al * (1 - seg(t, B[2] - .1, B[2] + .4)), a2 = al * seg(t, B[2], B[2] + .5), b = D.bords, TH = Math.asin(15 / 65), pre = (x, y, a, f) => { D.tourne(x, y, a, f); };
      if (a1 > .01) D.groupe(a1, () => {
        const z = .1, A = v ? b.h + .6 : b.r + .6, W = v ? b.r + .4 : b.h + .4, xp = v ? -3.0 : -5.6, S = (x, y) => v ? [-y, x] : [x, y], e = 63.25 * (t - t0), tc = T(1, 'crabe') + .5, seuil = 63.25 * (tc - t0) + xp / z, tp = T(0, 'pousse') - .15, y = -15 * z * cl(t - tp, 0, 1.35) * (1 - seg(t, T(1, 'tourne') - .1, T(1, 'treize') + .6)), rot = keys(t, 0, [[T(1, 'tourne') - .4, T(1, 'tourne') + .3, 22 * DEG], [T(1, 'treize') - .1, T(1, 'treize') + .7, TH]]), g = D.g; g.fillStyle = '#95c973'; g.fillRect(0, 0, D.W, D.H);
        const sol = () => { RIV.piste(A, W, z, e, seuil); RIV.jet(xp + .55, y - .62, z, rot, 1, { ombre: 'rgba(27,22,51,.30)' }); RIV.vent(-A, A, -W, W, t, k(0, 'vent', .4), v ? 16 : 24); RIV.jet(xp, y, z, rot); }; v ? D.tourne(0, 0, NORD, sol) : sol();
        const F = v ? .078 : .088, o = [xp + .2, y], n = [65 * F * Math.cos(rot), 65 * F * Math.sin(rot)], va = k(0, 'va'), vv = k(0, 'vv'), ve = k(0, 'pousse'), fl = (p, d, c, o_) => { const P0 = S(...p), Q = S(...d); Dc.vec(P0[0], P0[1], Q[0], Q[1], c, o_); }, e1 = 1 - seg(t, T(1, 'crabe') - .1, T(1, 'crabe') + .3);
        fl(o, n, VB, { al: va, k: va, w: .2, val: ms(65, 0), size: .6, ou: v ? .80 : .84 }); fl([o[0] + n[0], o[1] + n[1]], [0, -15 * F], VC, { al: vv, k: vv, w: .2, val: ms(15, 0), size: .6, cote: v ? 1 : 1, dist: v ? .5 : 1.05 }); fl(o, [n[0], n[1] - 15 * F], VT, { al: ve, k: ve, w: .22, val: t > T(1, 'crabe') - .3 ? ms(63, 0) : '', size: .6, cote: -1, ou: .66 });
        const tz = k(1, 'treize'), base = v ? 90 : 0, c0 = S(...o), l0 = S(o[0] + (v ? 2.45 : 2.75), o[1] + (v ? 1.55 : 1.25)); Dc.angle(c0[0], c0[1], v ? 2.45 : 2.75, base, base + rot / DEG, '', tz, { c: INK, w: .07 }); lab('13°', l0[0], l0[1], tz * seg(t, T(1, 'treize') + .1, T(1, 'treize') + .5), P.or, .56, { w: 750 }); lab(_('vent', 'wind'), v ? -3.9 : 7.6, v ? 1.6 : 3.0, k(0, 'vent'), P.sarcelle, .56, { fg: VC, w: 750 });
      });
      if (a2 > .01) {
        const W = v ? 10.9 : 10.3, H = v ? 5.45 : 8.0, cx = v ? 0 : 5.3, cy = v ? 2.9 : 0, me = k(2, 'meme'), ai = k(2, 'air'), th = Math.asin(.75), E = (m, F, a, b_, th_, s1, s2, n1, n2) => { const bx = -a * Math.sin(th_) * F, by = a * Math.cos(th_) * F, fond = seg(t, T(2, 'meme') - .3, T(2, 'meme') + .4); D.ligne([m, [m[0] + bx, m[1] + by], [m[0], m[1] + by]], '#fff', 0, fond * .45, { ferme: 1, plein: '#ffffff' }); Dc.vec(m[0], m[1], bx, by, VB, { w: .2, val: s1, size: .58 }); Dc.vec(m[0] + bx, m[1] + by, b_ * F, 0, VC, { w: .2, val: s2, size: .58, cote: 1 }); Dc.vec(m[0], m[1], 0, by, VT, { w: .26 }); lab(n2, m[0] + (v ? 2.4 : 2.0), m[1] + by, ai, P.sarcelle, .56, { fg: VC, w: 750 }); };
        Dc.vue(-cx, cy, W, H, a2, (w, h) => { const m = [v ? .8 : 1.7, -h / 2 + (v ? 1.05 : 1.5)], F = v ? 1.08 : 1.42; RIV.carte(-30, 30, .05, 6 * (t - t0), 1, { vagues: 40, gros: 1.1, l: -w / 2, r: w / 2, vide: () => true }); E(m, F, 4, 3, th, ms(4), ms(3), '', _('l’eau', 'the water')); RIV.bateau(m, 0, NORD + th, v ? .24 : .32, { centre: 1, sillage: 1.3 }); });
        Dc.vue(cx, -cy, W, H, a2, (w, h) => { const z = v ? .062 : .085, m = [v ? .8 : 1.0, -h / 2 + (v ? 1.35 : 2.0)], F = v ? .048 : .066, g = D.g; g.fillStyle = '#95c973'; g.fillRect(0, 0, D.W, D.H); D.monde(m[0], 0, 1, () => D.tourne(0, 0, NORD, () => { RIV.piste(h / 2 + .3, w / 2 + 1.4, z, 63 * (t - t0), 63 * (B[2] - t0) - 160); RIV.vent(-h / 2, h / 2, -w / 2 - 1, w / 2 + 1, t, 1, 12); })); RIV.jet(m[0] + .35, m[1] - .42, z, NORD + TH, 1, { ombre: 'rgba(27,22,51,.30)' }); RIV.jet(m[0], m[1], z, NORD + TH); E(m, F, 65, 15, TH, ms(65, 0), ms(15, 0), '', _('l’air', 'the air')); });
      }
    },

    /* the two motions side by side: one toward the north, one toward the east, the same clock */
    bilan(t) {
      const v = D.v, R = riviere(v, v ? -2.3 : -5.9), t0 = SC.bilan.t0, al = scn(t, t0), T = (i, m) => at('bilan', i, m), k = (i, m, d = .3) => seg(t, T(i, m) - d, T(i, m) + .2), ta = t0 + .5, te = T(1, 'temps') + 1.2, tau = 22 * cl((t - ta) / (te - ta)), g = tau / 30, xg = R.x - (v ? 1.75 : 2.1), f = v ? .36 : .34, xa = R.x + 90 * R.z, ko = k(0, 'total'), kb = k(0, 'bateau'), kc = k(0, 'courant'), kg = k(1, 'gene');
      terrain(R, 3 * tau, al, { chalets: 0, libre: [-99, 99, v ? 99 : R.n + .3] }); RIV.trace([R.x, R.s], [xa, R.n], g, 6, al * .95);
      const m = RIV.milieu(lieu(R, tau, 3), g, NORD, R.zb), mg = [xg, m[1]], mf = [m[0], R.s + .42]; for (const a of [mg, mf]) D.ligne([a, m], INK, .055, al * kg, { tirets: 1 });
      Dc.vec(mg[0], mg[1], 0, 4 * f, VB, { al: al * kb, w: .18 }); RIV.bateau(mg, .5, NORD, R.zb, { al: al * kb * .6, centre: 1, fantome: 1 }); Dc.vec(mf[0], mf[1], 3 * f, 0, VC, { al: al * kc, w: .18 }); RIV.feuille(mf[0], mf[1], .5, .5, al * kc); Dc.vec(m[0], m[1], 3 * f, 4 * f, VT, { al: al * ko, w: .24 }); RIV.bateau(m, 0, NORD, R.zb, { al, centre: 1, sillage: Math.min(1.6, 4 * tau * R.z) });
      /* the sum, letter by letter, each one with its name below */
      const X = v ? 0 : 5.6, Y = v ? 4.9 : 1.35, z = v ? 1 : 1.2, pas = v ? 3.3 : 2.85; feuille(X, Y - (v ? .38 : .5), v ? 10.4 : 9.0, v ? 2.5 : 3.0, al * ko);
      [['v~t~', VT, _('rive', 'shore'), ko], ['v~b~', VB, _('bateau', 'boat'), kb], ['v~c~', VC, _('courant', 'current'), kc]].forEach(([l, c, n, a], i) => { const x = X + (i - 1) * pas; Dc.eq([{ v: l, c }], x, Y, z, al * ko); if (i) Dc.eq([i > 1 ? '+' : '='], x - pas / 2, Y, z, al * ko); D.big(n, x, Y - (v ? .98 : 1.25), v ? .54 : .58, al * a, { c, w: 700 }); });
      horloge(v ? 4.2 : X, v ? -2.7 : -2.1, v ? .78 : .95, tau, al * seg(t, ta - .3, ta + .2));
    }
  };
}
