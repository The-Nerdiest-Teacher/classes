/* Drawings shared by four lessons of kinematics (acceleration, vitessetemps, equations, problemes): object B2.
   What has a real size is in metres: z = units of the picture for one metre, (x, y) = where it touches the ground, o.al = opacity, as in decor.js. */
const B2 = {
  /* an airliner of 38 m, nose to the right. (x, y) = the ground under the main wheels; o.vol = 1: in flight, without wheels, (x, y) = the middle of the body. o.d = metres rolled, o.c = colour of the tail, o.rot */
  jet(x, y, z, o = {}) {
    const t = o.c || '#0a7d8c', v = o.vol ? -3.9 : 0; if (!o.vol) Dc.ombre(x, y, 34 * z, o.al ?? 1);
    Dc.plume(x, y, z, o, (g, p) => { g.translate(0, v);
      p('M2.4 3.4 L-5.4 5.0 L-6.8 5.0 L-3.2 3.4 Z', '#8d97aa');                                                   // the far wing
      if (!o.vol) { p('M-1.9 2.1 L-1.5 .6 M-.9 2.1 L-1.3 .6 M13.3 2.2 V.4', null, '#6b7386', .24); for (const [a, r] of [[-2.1, .56], [-.9, .56], [13.3, .42]]) Dc.roue_(g, a, r, o.d || 0, { n: 6 }); }
      p('M-10.6 5.6 L-16.3 11.5 C-16.5 11.75 -16.8 11.85 -17.1 11.85 H-18.5 C-18.9 11.85 -19 11.6 -18.9 11.3 L-17.1 5.4 Z', [t, sombre(t, .22), 11.8, 5.6]);
      p('M-18.4 5.72 C-14.6 3.9 -9.6 1.95 -4 1.9 H12.6 C16.8 1.9 19.7 2.85 19.9 3.62 C19.95 4.15 18.7 5.05 17.1 5.5 C15.7 5.88 14.4 5.95 13 5.95 H-12 C-15 5.95 -17 6.02 -18.3 6.0 C-18.7 5.98 -18.7 5.85 -18.4 5.72 Z', ['#ffffff', '#c3cbd9', 6, 1.9]);
      p('M-18.4 5.72 C-14.6 3.9 -9.6 1.95 -4 1.9 H12.6 C15.6 1.9 17.9 2.4 19.1 2.95 C15 2.75 4 2.6 -2 2.75 C-8 2.95 -12.5 4.1 -16.2 5.85 Z', t);
      for (let i = 0; i < 25; i++) if (i !== 11 && i !== 12) { g.fillStyle = '#4b5f80'; g.beginPath(); g.ellipse(-10.6 + i, 4.45, .20, .29, 0, 0, 7); g.fill(); }
      for (const a of [-12.4, .95, 14.2]) p(`M${a - .42} 3.25 h.84 v1.75 h-.84 Z`, null, '#9aa5b8', .06);
      p('M15.7 5.32 L17.35 5.12 L18.45 4.5 L16.6 4.48 L15.6 4.72 Z', '#2c3a55'); p('M16.75 5.2 L16.85 4.48', null, '#e8edf5', .07);
      p('M-13.4 5.1 L-19.3 5.5 L-20.4 5.42 L-17.3 4.62 Z', '#8d97aa');
      p('M5.0 1.72 C5.0 .98 4.5 .66 3.7 .64 L.9 .92 C.4 1.0 .2 1.3 .2 1.66 C.2 2.02 .4 2.32 .9 2.4 L3.7 2.76 C4.5 2.76 5.0 2.46 5.0 1.72 Z', [clair(t, .15), sombre(t, .25), 2.7, .7]); p('M5.0 1.72 C5.0 1.1 4.75 .75 4.3 .66 C4.05 1.3 4.05 2.15 4.3 2.76 C4.75 2.66 5.0 2.3 5.0 1.72 Z', '#dfe4ec'); p('M4.78 1.72 C4.78 1.2 4.62 .95 4.5 .9 C4.36 1.4 4.36 2.05 4.5 2.55 C4.62 2.5 4.78 2.2 4.78 1.72 Z', '#2f3850');
      p('M4.6 3.2 C1.4 2.75 -3.8 1.6 -8.6 1.3 L-9.9 2.6 L-10.2 2.55 L-9.9 1.1 C-9.8 .95 -9.6 .92 -9.4 .95 L-3.2 3.35 C-1 3.5 2.4 3.45 4.6 3.2 Z', ['#b9c2d1', '#98a3b6', 3.4, .9]); p('M4.6 3.2 C1.4 2.75 -3.8 1.6 -8.6 1.3 L-9.9 2.6', null, '#eef2f8', .12);
    });
  },
  /* a traffic light on its post, 4.6 m, or higher: o.plus = metres added to the post. k = 'rouge', 'jaune' or 'vert' */
  feu(x, y, z, k, o = {}) {
    Dc.plume(x, y, z, o, (g, p) => { const H = o.plus || 0; p(`M-.09 0 H.09 V${4.6 + H} H-.09 Z`, ['#8b93a5', '#5f677a', 4.6, 0]); p('M-.26 0 H.26 V.22 H-.26 Z', '#5f677a'); g.save(); g.translate(0, H); p('M-.44 2.75 H.44 C.5 2.75 .54 2.8 .54 2.85 V4.75 C.54 4.8 .5 4.85 .44 4.85 H-.44 C-.5 4.85 -.54 4.8 -.54 4.75 V2.85 C-.54 2.8 -.5 2.75 -.44 2.75 Z', '#f2b51d'); p('M-.31 2.9 H.31 V4.7 H-.31 Z', '#2b2f3f');
      for (const [n, c, h] of [['rouge', '#ff3b30', 4.38], ['jaune', '#ffc92e', 3.8], ['vert', '#2fd673', 3.22]]) { const on = n === k; if (on) { g.fillStyle = c + '55'; g.beginPath(); g.arc(0, h, .62, 0, 7); g.fill(); } g.fillStyle = on ? c : melange(c, '#20222e', .78); g.beginPath(); g.arc(0, h, .235, 0, 7); g.fill(); if (on) { g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(-.07, h + .08, .07, 0, 7); g.fill(); } } g.restore(); });
  },
  /* a snowmobile of 3 m with its rider, going to the right. (x, y) = the snow under the middle of the track; o.c = colour, o.d = metres travelled (turns the track), o.qui = the rider, o.poudre = 0 to 1: snow thrown up behind, o.t = time */
  motoneige(x, y, z, o = {}) {
    const c = o.c || '#e23b2e', al = o.al ?? 1, d = o.d || 0; if (al < .01) return; if (al < .985) return D.groupe(al, () => this.motoneige(x, y, z, { ...o, al: 1 }));
    const CH = 'M-1.20 0 H-.08 C.08 0 .18 .05 .27 .15 L.52 .42 C.60 .52 .54 .63 .40 .62 L-.30 .55 L-1.16 .44 C-1.36 .41 -1.44 .32 -1.44 .22 C-1.44 .09 -1.34 0 -1.20 0 Z';
    if (o.poudre > 0) for (let i = 0; i < 16; i++) { const k = mod((o.t || 0) * 1.9 + hasard(i), 1), l = (.5 + 1.9 * hasard(i + 30)) * o.poudre; D.ball_([x + (-1.35 - k * l) * z, y + (.05 + (.15 + .75 * hasard(i + 60)) * o.poudre * 4 * k * (1 - k)) * z], (.05 + .13 * k) * z, '#ffffff', .8 * (1 - k)); }
    Dc.ombre(x, y, 3.3 * z);
    Dc.plume(x, y, z, {}, (g, p) => {
      p('M.70 .085 H1.42 C1.55 .09 1.63 .17 1.66 .28', null, '#565d74', .05); p('M1.12 .10 L.98 .42', null, '#565d74', .05);                                                              // the far ski
      p(CH, '#2a2d3a'); g.save(); g.setLineDash([.045, .10]); g.lineDashOffset = d % .145; p(CH, null, '#17181f', .075); g.restore();
      p('M-1.16 .10 H-.10 C.0 .10 .06 .13 .12 .19 L.36 .45 L-.28 .43 L-1.16 .32 C-1.31 .30 -1.31 .11 -1.16 .10 Z', '#4d5469'); p('M-1.15 .13 H-.12 L.10 .22', null, '#8f98ad', .035);
      for (const [a, b, r] of [[-1.17, .21, .125], [-.80, .15, .07], [-.45, .15, .07], [-.10, .15, .07], [.36, .50, .09]]) { g.fillStyle = '#14151c'; g.beginPath(); g.arc(a, b, r, 0, 7); g.fill(); g.fillStyle = '#aab2c4'; g.beginPath(); g.arc(a, b, r * .55, 0, 7); g.fill(); const w = -d / r; g.fillStyle = '#4b5165'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(a + Math.cos(w + i * 2.094) * r * .3, b + Math.sin(w + i * 2.094) * r * .3, r * .11, 0, 7); g.fill(); } }
      p('M-1.40 .50 L.22 .66 L.28 .52 L-1.40 .37 Z', ['#a7b0c2', '#6f788e', .66, .37]); p('M-1.36 .46 L-1.58 .16', null, '#23252f', .05);                                               // the tunnel and the snow flap
      p('M-1.24 .52 C-1.30 .70 -1.20 .80 -1.04 .80 L-.10 .84 C.06 .85 .18 .80 .24 .66 Z', ['#3a3e4f', '#22242f', .84, .52]); p('M-1.30 .62 H-1.22', null, '#ff4136', .07);
      p('M.98 .12 L.84 .46', null, '#4b5165', .05); p('M.92 .16 L.66 .56', null, '#e8b500', .055);
      p('M.10 .44 L.16 .70 C.24 .92 .40 1.02 .58 .99 C.86 .93 1.12 .76 1.24 .58 C1.29 .48 1.22 .40 1.08 .38 L.40 .34 C.26 .33 .10 .36 .10 .44 Z', [clair(c, .16), sombre(c, .16), 1, .34]);
      p('M.10 .44 C.10 .36 .26 .33 .40 .34 L1.08 .38 C1.2 .40 1.28 .46 1.25 .55 L.62 .56 L.34 .62 Z', '#2b2e3b'); p('M.42 .70 L.74 .66 L.66 .78 L.46 .82 Z', sombre(c, .45)); p('M.30 .88 C.50 .98 .90 .86 1.16 .62', null, clair(c, .5), .03);
      p('M1.04 .76 C1.14 .69 1.21 .62 1.24 .55 L1.06 .62 Z', '#fff6cf');
      p('M.36 .96 L.20 1.26 C.32 1.32 .54 1.18 .72 .93 C.62 1.0 .48 1.01 .36 .96 Z', 'rgba(150,190,225,.72)'); p('M.20 1.26 C.32 1.32 .54 1.18 .72 .93', null, '#ffffff', .022);
      p('M.36 .90 L.18 1.02', null, '#23252f', .055);
      p('M.52 .055 H1.40 C1.54 .06 1.64 .14 1.69 .27', null, '#17181f', .075); p('M.52 .09 H1.38 C1.50 .095 1.59 .16 1.64 .27', null, c, .035);
    });
    const casque = o.casque || '#ffffff';
    Dc.perso(x, y, z, { qui: o.qui ?? 5, haut: o.haut || '#2b3a5e', bas: '#23283b', pied: '#17181f', manches: 1, coiffure: 'chauve', ombre: 0, hanche: [-.52, .88], pose: { t: 20, te: -10 }, mains: [[.16, 1.04], [.20, 1.06]], pieds: [[.12, .46], [.14, .47]], dans(g, J) {
      const [tx, ty] = J.tete; g.fillStyle = casque; g.beginPath(); g.ellipse(tx + .005, ty + .02, .165, .17, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(tx + .02, ty - .15); g.lineTo(tx + .19, ty - .10); g.quadraticCurveTo(tx + .21, ty - .03, tx + .13, ty - .01); g.lineTo(tx - .05, ty - .02); g.closePath(); g.fill(); g.fillStyle = '#26304a'; g.beginPath(); g.moveTo(tx + .165, ty + .07); g.quadraticCurveTo(tx + .18, ty + .02, tx + .165, ty - .02); g.lineTo(tx + .05, ty - .015); g.quadraticCurveTo(tx + .02, ty + .04, tx + .05, ty + .09); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(tx + .10, ty + .06, .035, .012, -.2, 0, 7); g.fill(); g.strokeStyle = c; g.lineWidth = .035; g.beginPath(); g.arc(tx + .005, ty + .02, .148, 1.9, 3.6); g.stroke(); } });
    this.gant(x + .16 * z, y + 1.04 * z, .075 * z, '#17181f');
  },
  gant(x, y, r, c, al = 1) { D.ball_([x, y], r, c, al); D.ball_([x - r * .3, y + r * .35], r * .42, clair(c, .22), al * .8); },     // a glove over a hand
  /* someone who plays hockey, with skates, helmet and stick. (x, y) = the ice under the hips; o.c = colour of the sweater, o.p = phase of the stride (1 = two strokes), o.pose = 'depart' (waits, ready to go), o.reflet = 1: the reflection on the ice */
  hockey(x, y, z, o = {}) {
    const c = o.c || '#d8322a', al = o.al ?? 1; if (al < .01) return; if (al < .985) return D.groupe(al, () => this.hockey(x, y, z, { ...o, al: 1 }));
    const pose = o.pose === 'depart' ? { t: 34, te: -22, j1: [40, -22], j2: [26, -34] } : (q => ({ t: 36 + 3 * Math.abs(q), te: -22, j1: [28 + 26 * q, -22 + 26 * q - 22 * Math.max(0, -q)], j2: [28 - 26 * q, -22 - 26 * q - 22 * Math.max(0, q)] }))(Math.sin(2 * Math.PI * (o.p || 0))), qui = () => Dc.perso(x, y, z, { qui: o.qui ?? 0, haut: c, bas: '#262b3d', pied: '#1c1d26', manches: 1, coiffure: 'casque', cheveux: o.casque || '#ffffff', patins: 1, ombre: 0, pose, mains: [[.62, .74], [.36, .98]], dans(g, J) {
      const u = [.36 - 1.13, .98 - .07], l = Math.hypot(...u), a = [.36 + u[0] / l * .16, .98 + u[1] / l * .16]; g.lineCap = 'butt'; g.strokeStyle = '#c98f4e'; g.lineWidth = .036; g.beginPath(); g.moveTo(...a); g.lineTo(1.13, .07); g.stroke(); g.strokeStyle = '#23252f'; g.lineWidth = .042; g.beginPath(); g.moveTo(...a); g.lineTo(L(a[0], 1.13, .1), L(a[1], .07, .1)); g.stroke(); g.fillStyle = '#23252f'; g.beginPath(); g.moveTo(1.10, .105); g.lineTo(1.44, .10); g.quadraticCurveTo(1.49, .06, 1.44, .02); g.lineTo(1.15, .015); g.closePath(); g.fill(); g.lineCap = 'round';
      const t = J.ep, h = J.hanche, m = [(t[0] + h[0]) / 2, (t[1] + h[1]) / 2], b = Math.atan2(t[1] - h[1], t[0] - h[0]); g.save(); g.translate(...m); g.rotate(b); g.fillStyle = '#ffffff'; g.fillRect(-.16, -.112, .055, .226); g.fillStyle = 'rgba(20,16,42,.10)'; g.fillRect(-.16, .02, .055, .092); g.restore(); } });
    if (o.reflet) { const g = D.g; g.save(); g.globalAlpha = 1; g.transform(1, 0, 0, -1, 0, 2 * D.Y(y + .01 * z)); D.groupe(.13, qui); g.restore(); } D.pic('ombre', x + .1 * z, y, 1.5 * z, .28, 0, .14); const R = qui(); this.gant(x + .62 * z, y + .74 * z, .078 * z, sombre(c, .45)); return R;
  },
  /* a rink seen from the side: y = the foot of the boards. o.dx = metres travelled by the camera, o.z = units for one metre, o.traits = 0: no line on the ice */
  patinoire(y, al = 1, o = {}) {
    if (al < .01) return; const b = D.bords, z = o.z || 1, dx = (o.dx || 0) * z, h = o.h || 1.1 * z, H = b.h + .2; D.groupe(al, () => {
      const g = D.g, q = g.createLinearGradient(0, D.Y(H), 0, D.Y(y + h)); q.addColorStop(0, '#33406a'); q.addColorStop(1, '#5d6c9c'); g.fillStyle = q; g.fillRect(D.X(b.l - .2), D.Y(H), (b.r - b.l + .4) * D.u, (H - y) * D.u);
      for (let r = 0; r < 6; r++) { const Y = y + h + .34 + r * .56; if (Y > H) break; for (let i = Math.floor((b.l - 1 + dx) / .62); i * .62 - dx < b.r + 1; i++) { const x = i * .62 + (r % 2) * .31 - dx, k = hasard(i * 7 + r * 31); if (k > .30) { const c = ['#8f9cc8', '#a58fb4', '#b99b8f', '#7f97bd', '#9fb0a8'][Math.floor(k * 37) % 5]; D.plaque(x, Y - .10, .40, .34, melange(c, '#4c5a8a', .55), 1, .14); D.ball_([x, Y + .17], .12, melange('#caa58c', '#4c5a8a', .5), 1); } } }
      D.plaque((b.l + b.r) / 2, y + h + .75, b.r - b.l + 1, 1.5, 'rgba(214,232,250,.26)', 1, 0); for (let i = Math.floor((b.l + dx) / 2.6); i * 2.6 - dx < b.r + .1; i++) D.ligne([[i * 2.6 - dx, y + h], [i * 2.6 - dx, y + h + 1.5]], 'rgba(255,255,255,.55)', .05, 1); D.ligne([[b.l - .2, y + h + 1.5], [b.r + .2, y + h + 1.5]], 'rgba(255,255,255,.8)', .05, 1);
      const m = g.createLinearGradient(0, D.Y(y + h), 0, D.Y(y)); m.addColorStop(0, '#ffffff'); m.addColorStop(1, '#dfe7f3'); g.fillStyle = m; g.fillRect(D.X(b.l - .2), D.Y(y + h), (b.r - b.l + .4) * D.u, h * D.u); for (let i = Math.floor((b.l + dx) / 2.6); i * 2.6 - dx < b.r + .1; i++) D.ligne([[i * 2.6 - dx, y + .2 * h], [i * 2.6 - dx, y + h]], '#c9d3e4', .03, 1); D.ligne([[b.l - .2, y + h], [b.r + .2, y + h]], '#2a63d8', .11, 1); D.plaque((b.l + b.r) / 2, y + .09 * h, b.r - b.l + 1, .18 * h, '#f4c430', 1, 0);
      const i = g.createLinearGradient(0, D.Y(y), 0, D.Y(b.b)); i.addColorStop(0, '#cfe3f5'); i.addColorStop(.25, '#e6f2fc'); i.addColorStop(1, '#f7fbff'); g.fillStyle = i; g.fillRect(D.X(b.l - .2), D.Y(y), (b.r - b.l + .4) * D.u, (y - b.b + .2) * D.u);
      if (o.traits !== 0) for (const [X, c, w] of [[o.bleue ?? -6.2, '#7fa5ea', .55], [o.rouge ?? 3.1, '#ee9a94', .55], [o.bleue2 ?? 12.4, '#7fa5ea', .55]]) { const x = X - dx, s = x * .10; D.ligne([[x - w / 2, y], [x + w / 2, y], [x + s + w * .85, b.b - .2], [x + s - w * .85, b.b - .2]], c, 0, .55, { ferme: 1, plein: c }); }
      for (let i = Math.floor((b.l + dx) / 1.9); i * 1.9 - dx < b.r; i++) { const x = i * 1.9 - dx + hasard(i), Y = L(y - .3, b.b + .2, hasard(i + 8)); const l = 1 + hasard(i + 3), e = .10 * (hasard(i + 6) - .5); D.ligne([[x, Y], [x + l * .33, Y + e], [x + l * .66, Y + e], [x + l, Y - .04]], '#c9def2', .03, .9); }
    });
  },
  /* a chair of a detachable chairlift, seen from the side. (x, y) = the grip, on the cable or on the rail; o.gens = 0, 1 or 2 people, o.sens = -1: going to the left, o.rot = how far it swings (radians, + = the seat goes to the right) */
  chaise(x, y, z, o = {}) {
    const al = o.al ?? 1, s = o.sens || 1; if (al < .01) return; if (al < .985) return D.groupe(al, () => this.chaise(x, y, z, { ...o, al: 1 }));
    D.tourne(x, y, o.rot || 0, () => {
      const bras = devant => Dc.plume(x, y, z, { sens: s }, (g, p) => {
        if (!devant) { p('M-.30 .16 H.30 C.36 .16 .36 .02 .30 .02 H-.30 C-.36 .02 -.36 .16 -.30 .16 Z', '#59607a'); for (const a of [-.2, .2]) { g.fillStyle = '#2b2e3b'; g.beginPath(); g.arc(a, .16, .085, 0, 7); g.fill(); g.fillStyle = '#aab2c4'; g.beginPath(); g.arc(a, .16, .035, 0, 7); g.fill(); } p('M0 .05 C-.02 -.6 -.50 -.75 -.55 -1.35 L-.56 -1.78', null, '#6f788e', .10); p('M0 .05 C-.02 -.6 -.50 -.75 -.55 -1.35 L-.56 -1.78', null, '#aeb7c8', .035); p('M-.56 -1.70 C-.58 -2.05 -.56 -2.35 -.48 -2.52 L.12 -2.50 C.20 -2.49 .20 -2.60 .12 -2.62 L-.46 -2.66 C-.62 -2.66 -.72 -2.2 -.68 -1.72 Z', ['#3b4a78', '#232a4a', -1.7, -2.6]); p('M-.50 -2.50 L.12 -2.48', null, '#5a6cab', .05); }
        else { p('M-.60 -1.86 C-.30 -1.92 .16 -1.98 .34 -2.10 L.42 -2.92', null, '#8b93a5', .045); p('M.24 -2.95 H.62', null, '#59607a', .07); p('M.20 -2.08 H.36', null, '#2b2e3b', .075); }
      });
      bras(0); const n = o.gens ?? 2; for (let i = n - 1; i >= 0; i--) { const q = [[5, '#e23b2e', '#ffffff'], [2, '#0a7d8c', '#ffb81c'], [1, '#7a4fd6', '#2a63d8']][(i + (o.qui || 0)) % 3], X = x - s * .30 * z + i * .10 * z * s, Y = y - (2.42 - i * .04) * z;
        Dc.perso(X, Y, z, { qui: q[0], haut: q[1], bas: i ? '#3a4260' : '#2b3350', pied: '#e8ebf2', manches: 1, coiffure: 'casque', cheveux: q[2], sens: s, ombre: 0, hanche: [0, .02], pose: { t: 2, te: 0, j1: [84, 6], j2: [80, 2] }, mains: [[.46, .36], [.44, .34]], dans(g, J) { g.strokeStyle = i ? '#8e97ad' : '#23252f'; g.lineWidth = .05; const [a, b] = J.j1[1]; g.beginPath(); g.moveTo(a - .72, b - .13); g.lineTo(a + .72, b - .10); g.quadraticCurveTo(a + .90, b - .08, a + .98, b + .02); g.stroke(); g.fillStyle = '#26304a'; g.beginPath(); g.ellipse(J.tete[0] + .075, J.tete[1] + .012, .045, .033, 0, 0, 7); g.fill(); } }); }
      bras(1);
    });
  },
  /* snow and forest passing by, for a camera at X metres. y = height of the snow under the machine, z = units for one metre; o.panneaux = 1: orange trail signs every 20 m, o.pas = metres between two trees, o.h = height of the bank behind the trail (.5) */
  foret(X, z, y, al = 1, o = {}) {
    if (al < .01) return; const b = D.bords, e = o.h ?? .5, G = y + e, pas = o.pas || 5; Dc.ciel(o.ciel || 'jour', al, { y: G });
    for (let i = 0; i < 2; i++) Dc.nuage(mod(i * 9.3 + 3 - X * z * .02, b.r - b.l + 8) + b.l - 4, L(G, b.h, .80 + .1 * hasard(i + 2)), 2.4 + hasard(i), al * .75);
    Dc.collines(G, (b.h - G) * .34 + .3, al, { dx: X * z, c: '#cfe0f0', c2: '#b7cfe4' });
    const P = [[b.l - .3, G - .2]], w = .42, dec = X * z * .22; for (let i = Math.floor((b.l - .5 + dec) / w); i * w - dec < b.r + .6; i++) { const x = i * w - dec, h = (.55 + .75 * hasard(i + 3)) * Math.min(1.25, z * 1.2); P.push([x, G + .12], [x + w * .5, G + h], [x + w, G + .12]); } P.push([b.r + .6, G - .2]); D.ligne(P, '#6f97a6', 0, al, { ferme: 1, plein: '#6f97a6' });       // the edge of the forest, far away
    D.ligne([[b.l - .2, G], [b.r + .2, G], [b.r + .2, y - .1], [b.l - .2, y - .1]], '#eef5fc', 0, al, { ferme: 1, plein: '#eef5fc' });
    const f = .62, Z = o.za || z * .85; for (let i = Math.floor(((b.l - 3) / z + X * f) / pas); (i * pas - X * f) * z < b.r + 3; i++) { if (hasard(i + 71) < .2) continue; const x = (i * pas + hasard(i) * pas * .5 - X * f) * z; this.sapinBlanc(x, G - .10, Z, { h: 4.4 + 2.8 * hasard(i + 7), al }); }
    Dc.sol(y, 'neige', al, { dx: X, z }); D.ligne([[b.l - .2, y - .02], [b.r + .2, y - .02]], '#d3e2f1', .05, al);
    for (let i = Math.floor((b.l / z + X) / 1.7); (i * 1.7 - X) * z < b.r + 1; i++) { const x = (i * 1.7 + hasard(i) - X) * z, Y = y - .28 - hasard(i + 4) * Math.max(.2, y - b.b - .7); D.ligne([[x, Y], [x + .5 + .4 * hasard(i + 8), Y]], '#cfdeee', .045, al * .9); }
    if (o.panneaux) for (let i = Math.floor((b.l / z + X) / 20); (i * 20 - X) * z < b.r + 1; i++) { const x = (i * 20 + 6 - X) * z; D.plaque(x, y + e * .3 + .55 * z, .06 * z + .02, 1.1 * z, '#8a6a4a', al, .01); D.tourne(D.min && x, y + e * .3 + 1.25 * z, Math.PI / 4, () => D.plaque(x, y + e * .3 + 1.25 * z, .42 * z, .42 * z, '#f28a1c', al, .03)); }
  },
  /* a fir tree with snow on its branches */
  sapinBlanc(x, y, z, o = {}) { const h = o.h || 6; Dc.plume(x, y, z, o, (g, p) => { const k = h / 6; g.scale(k, k); p('M-.16 0 H.16 V1.2 H-.16 Z', '#6d4d31'); for (const [a, b, w] of [[.7, 3.0, 1.5], [1.9, 4.4, 1.2], [3.2, 6, .86]]) { p(`M0 ${b} L${w} ${a} C${w * .5} ${a + .22} ${-w * .5} ${a + .22} ${-w} ${a} Z`, ['#3f7d63', '#2c5f4c', b, a]); p(`M0 ${b} L${w * .62} ${L(b, a, .62)} C${w * .40} ${L(b, a, .50)} ${w * .30} ${L(b, a, .66)} ${w * .12} ${L(b, a, .48)} C${-w * .02} ${L(b, a, .62)} ${-w * .2} ${L(b, a, .46)} ${-w * .36} ${L(b, a, .60)} C${-w * .42} ${L(b, a, .5)} ${-w * .5} ${L(b, a, .56)} ${-w * .55} ${L(b, a, .55)} Z`, '#f6fafe'); } }); },
  /* a station of a detachable chairlift: the rail on which the chairs roll, the tires that push them, the roof, and the cable that goes on outside. (x, y) = the end of the rail, where the grip closes on the cable; L_ = length of the rail in metres; o.sens = 1: the station is on the left of this point, -1: on the right. The chairs hang 3.3 m: the snow is at y - 3.3 z.
     o.cable = metres run by the cable (to the right), o.pneu = s => metres rolled by the tire at the distance s before the end of the rail, o.l = metres of cable drawn */
  gare(x, y, z, L_, o = {}) {
    const al = o.al ?? 1, s = o.sens || 1; if (al < .01) return; const l = (o.l || 30) * z, X = m => x + s * m * z, sol = y - 3.3 * z;
    D.ligne([[x - s * .2 * z, y + .05 * z], [x + s * l, y + .05 * z]], '#3f4659', .085 * z + .02, al); for (let i = Math.floor(-(o.cable || 0) / 1.5) - 1, n = 0; n < 40; i++, n++) { const c = i * 1.5 + (o.cable || 0), q = s > 0 ? c : -c; if (q > .1 && q * z < l) D.ligne([[X(q), y + .05 * z], [X(q) + .22 * z, y + .05 * z]], '#f4f6fb', .05 * z + .012, al); }
    const col = X(-L_ * .5); D.plaque(col, (sol + y + .3 * z) / 2, .62 * z, y + .3 * z - sol, '#8d97ad', al, .02); D.plaque(col - .2 * z, (sol + y + .3 * z) / 2, .14 * z, y + .3 * z - sol, '#a9b3c6', al, .02); D.plaque(col, sol + .10 * z, 1.1 * z, .24 * z, '#6f788e', al, .03);
    D.ligne([[X(-L_ - .6), y - .02 * z], [X(0), y - .02 * z]], '#59607a', .13 * z, al); D.ligne([[X(-L_ - .6), y + .02 * z], [X(0), y + .02 * z]], '#aeb7c9', .045 * z, al);
    for (let m = .28; m < L_ + .5; m += .56) { const cx = X(-m), cy = y + .44 * z, a = -(o.pneu ? o.pneu(m) : 0) / .19; D.ball_([cx, cy], .205 * z, '#262833', al); D.ball_([cx, cy], .115 * z, '#aab2c4', al); D.ligne([[cx - Math.cos(a) * .1 * z, cy - Math.sin(a) * .1 * z], [cx + Math.cos(a) * .1 * z, cy + Math.sin(a) * .1 * z]], '#4b5165', .04 * z, al); }
    Dc.plume(x, y, z, { sens: s, al }, (g, p) => { const a = -L_ - 1.2; g.beginPath(); g.moveTo(a, .60); g.lineTo(.55, .60); g.quadraticCurveTo(.95, .62, .72, .92); g.quadraticCurveTo(.35, 1.48, -.6, 1.55); g.lineTo(a, 1.55); g.closePath(); const q = g.createLinearGradient(0, 1.55, 0, .6); q.addColorStop(0, '#ffffff'); q.addColorStop(1, '#d5deec'); g.fillStyle = q; g.fill(); g.fillStyle = '#c33a34'; g.beginPath(); g.moveTo(a, .60); g.lineTo(.55, .60); g.quadraticCurveTo(.86, .61, .80, .78); g.lineTo(a, .78); g.closePath(); g.fill(); g.strokeStyle = '#b9c4d6'; g.lineWidth = .025; for (let m = -1.6; m > a; m -= 2.1) { g.beginPath(); g.moveTo(m, .80); g.lineTo(m, 1.55); g.stroke(); } });
  },
  /* inside a plane, around (0, 0), for a magnifier of radius 3: window, seat in front, tray, glass of juice. X = metres travelled, a = acceleration that the juice feels */
  cabineAvion(X, a = 0, o = {}) {
    D.plaque(0, 0, 9, 9, '#f1f4f9', 1, .01); D.plaque(0, -2.4, 9, 2.6, '#e2e8f1', 1, .01); D.ligne([[-5, -1.1], [5, -1.1]], '#d3dbe7', .05, 1); for (const x of [-2.75, .55]) D.ligne([[x, 5], [x, -1.1]], '#dde4ee', .05, 1);
    const x = -1.15, y = 1.05, w = 1.65, h = 2.25; D.plaque(x, y, w + .5, h + .5, '#dbe2ed', 1, .95); D.plaque(x, y + .02, w + .2, h + .2, '#c4cede', 1, .8);
    D.coupe(() => D.rr(D.X(x - w / 2), D.Y(y + h / 2), w * D.u, h * D.u, .68 * D.u), () => { const g = D.g, q = g.createLinearGradient(0, D.Y(y + h / 2), 0, D.Y(y - h / 2)); q.addColorStop(0, '#5fa4e6'); q.addColorStop(1, '#bfe0fa'); g.fillStyle = q; g.fillRect(D.X(x - 1), D.Y(y + 1.2), 2 * D.u, 2.4 * D.u); for (let i = 0; i < 3; i++) Dc.nuage(x + mod(i * 1.9 - X * .0075, 5.7) - 2.85, y - .72 - (i % 2) * .22, 1.9, .95); D.plaque(x, y + h / 2 - .22, w, .5, '#eef2f7', 1, .01); D.plaque(x, y + h / 2 - .46, w, .07, '#cdd6e3', 1, .01); });
    Dc.plume(0, 0, 1, {}, (g, p) => { p('M1.95 -3.2 L1.72 1.30 C1.74 1.75 2.0 1.95 2.45 1.95 H4 V-3.2 Z', ['#24788a', '#16505e', 2, -3]); p('M1.78 .95 C1.95 1.05 2.6 1.08 4 1.05', null, '#123f4b', .04); p('M1.92 -.95 H4', null, '#123f4b', .035); p('M1.95 -1.62 L1.10 -1.48', null, '#8a94a8', .10); });
    D.plaque(.32, -1.42, 3.0, .20, '#b8c2d2', 1, .09); D.plaque(.32, -1.36, 3.0, .09, '#eef2f8', 1, .04); this.verre(.28, -1.32, 2.35, a, { n: .86, ...o });
  },
  /* inside a car, around (0, 0): side window, seat, dashboard, console with the glass. X = metres travelled, a = acceleration that the juice feels; o.n = how full, o.jet, o.flaque = 0 to 1: the juice already on the console */
  cabineAuto(X, a = 0, o = {}) {
    D.plaque(0, 0, 9, 9, '#59627a', 1, .01); D.plaque(0, -2.6, 9, 3.2, '#3d4459', 1, .01);
    const vitre = () => { const g = D.g; g.beginPath(); g.moveTo(D.X(-3.4), D.Y(2.55)); g.lineTo(D.X(.7), D.Y(2.55)); g.quadraticCurveTo(D.X(1.35), D.Y(2.5), D.X(1.7), D.Y(1.9)); g.lineTo(D.X(2.75), D.Y(.1)); g.lineTo(D.X(-3.4), D.Y(.1)); g.closePath(); };
    D.g.save(); vitre(); D.g.strokeStyle = '#2c3145'; D.g.lineWidth = .32 * D.u; D.g.lineJoin = 'round'; D.g.stroke(); D.g.restore();
    D.coupe(vitre, () => { D.plaque(0, 1.5, 8, 3.2, '#cfe6fb', 1, .01); D.plaque(0, .22, 8, .62, '#8ccb6a', 1, .01); for (let i = 0; i < 4; i++) { const q = mod(i * 2.6 + 1.2 - X * .55, 10.4) - 5.2; Dc.arbre(q, .42, .30, { h: 5.5 + (i % 2) }); } D.ligne([[-3.4, 2.4], [-1.9, .1]], '#ffffff', .22, .14); D.ligne([[-2.8, 2.4], [-1.3, .1]], '#ffffff', .08, .14); });
    Dc.plume(0, 0, 1, {}, (g, p) => { p('M-4 -3.2 V1.25 C-3.3 1.35 -2.75 1.1 -2.62 .55 L-2.25 -1.6 L-1.7 -3.2 Z', ['#7b6a5c', '#54473d', 1.2, -3]); p('M-3.4 1.18 C-3.0 .95 -2.95 .5 -2.85 -.2 L-2.5 -2.2', null, '#94816f', .05); p('M1.75 -3.2 C1.7 -1.5 1.9 -.55 2.35 -.22 C2.7 .02 3.2 .05 4 .05 V-3.2 Z', ['#343a4f', '#23273a', 0, -3]); p('M2.05 -.62 C2.3 -.3 2.8 -.2 4 -.2', null, '#59627a', .05); });
    D.plaque(.15, -2.35, 3.5, 1.5, '#2b3044', 1, .28); D.plaque(.15, -1.62, 3.5, .12, '#59627a', 1, .06); if (o.flaque > 0) D.ligne([[-.3 - .85 * o.flaque, -1.545], [-.2, -1.545]], '#ffb13d', .075, 1); this.verre(.28, -1.55, 2.45, a, { n: .86, ...o });
    { const g = D.g; g.strokeStyle = '#59627a'; g.lineWidth = .10 * D.u; g.beginPath(); g.ellipse(D.X(.28), D.Y(-1.42), .78 * D.u, .11 * D.u, 0, 0, Math.PI); g.stroke(); }
  },
  /* a glass of juice, h = its height in units, (x, y) = the middle of its foot. a = acceleration (m/s², + to the right): the surface leans by the exact angle, tan θ = a/g. o.n = how full (.7), o.jet = 0 to 1: drops that leave over the rim, on the side where the juice is high */
  verre(x, y, h, a = 0, o = {}) {
    const n = o.n || .7, c = o.c || '#ffa726', R = u => .27 + .09 * u, s = cl(a / 9.8, -1.2, 1.2), e = R(n);
    Dc.plume(x, y, h, o, (g, p) => {
      g.fillStyle = 'rgba(27,22,51,.16)'; g.beginPath(); g.ellipse(.02, .0, .36, .05, 0, 0, 7); g.fill();
      const bord = k => { const q = cl(n + k * -s * e, .1, .985); return [k * R(q), q]; }, G_ = bord(-1), D_ = bord(1);                            // where the surface meets the two sides
      g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(-R(1), 1); g.lineTo(-R(0), .03); g.ellipse(0, .03, R(0), .045, 0, Math.PI, 2 * Math.PI); g.lineTo(R(1), 1); g.closePath(); g.fill();
      g.save(); g.beginPath(); g.moveTo(-R(1) - .01, 1.0); g.lineTo(-R(0), .05); g.ellipse(0, .05, R(0) * .97, .04, 0, Math.PI, 2 * Math.PI); g.lineTo(R(1) + .01, 1.0); g.closePath(); g.clip();
      const l = g.createLinearGradient(0, 1, 0, 0); l.addColorStop(0, clair(c, .12)); l.addColorStop(1, sombre(c, .10)); g.fillStyle = l; g.beginPath(); g.moveTo(...G_); g.lineTo(...D_); g.lineTo(R(0) + .06, -.02); g.lineTo(-R(0) - .06, -.02); g.closePath(); g.fill();
      const m = [(G_[0] + D_[0]) / 2, (G_[1] + D_[1]) / 2], r = Math.hypot(D_[0] - G_[0], D_[1] - G_[1]) / 2, b = Math.atan2(D_[1] - G_[1], D_[0] - G_[0]); g.fillStyle = clair(c, .42); g.beginPath(); g.ellipse(m[0], m[1], r, .05, b, 0, 7); g.fill(); g.restore();
      g.strokeStyle = '#8fa0bb'; g.lineWidth = .016; g.beginPath(); g.moveTo(-R(1), 1); g.lineTo(-R(0), .04); g.ellipse(0, .04, R(0), .045, 0, Math.PI, 2 * Math.PI); g.lineTo(R(1), 1); g.stroke(); g.beginPath(); g.ellipse(0, 1, R(1), .05, 0, 0, 7); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = .03; g.beginPath(); g.moveTo(-.255, .86); g.lineTo(-.2, .2); g.stroke();
      if (o.jet > 0 && o.jet < 1) { const S = s >= 0 ? -1 : 1; for (let i = 0; i < 18; i++) { const q = (o.jet - hasard(i + 3) * .42) / .58; if (q <= 0 || q >= 1) continue; const X = S * (R(1) - .02 + (.06 + .46 * hasard(i)) * q), Y = 1.0 + (.30 + .62 * hasard(i + 20)) * q - (1.45 + .4 * hasard(i + 60)) * q * q; if (Y < .03) continue; g.fillStyle = clair(c, .1); g.beginPath(); g.ellipse(X, Y, .016 + .020 * hasard(i + 40), .020 + .026 * hasard(i + 40), 0, 0, 7); g.fill(); } }
    });
  },
  /* a road seen from the side, by a camera at X metres: sky, hills, grass, trees, white posts every 10 m. z = units for one metre, y = height of the road. The far things go by more slowly. o.ciel, o.arbres = 0: none, o.maisons = 1: houses too, o.poteaux = 0, o.herbe = height of the strip of grass (.5), o.pas = metres between two trees, o.fin = 0 no road */
  route(X, z, y, al = 1, o = {}) {
    if (al < .01) return; const b = D.bords, e = o.herbe ?? .5, G = y + e, pas = o.pas || 9, f = .62, Z = o.za || z * .8, nuit = o.ciel === 'nuit'; if (o.ciel !== 0) Dc.ciel(o.ciel || 'jour', al, { y: G });
    if (o.ciel !== 0 && !nuit) for (let i = 0; i < 3; i++) Dc.nuage(mod(i * 11.3 + 4 - X * z * .02, b.r - b.l + 8) + b.l - 4, L(G, b.h, .62 + .2 * hasard(i + 2)), 2.2 + hasard(i) * 1.4, al * .8);
    Dc.collines(G, (b.h - G) * .22 + .4, al, { dx: X * z, ...(nuit ? { c: '#24305c', c2: '#1b2548' } : {}) }); D.ligne([[b.l - .2, G], [b.r + .2, G], [b.r + .2, y - .1], [b.l - .2, y - .1]], '#7fbf62', 0, al, { ferme: 1, plein: nuit ? '#1d3a34' : '#8ccb6a' });
    if (o.arbres !== 0) for (let i = Math.floor(((b.l - 3) / z + X * f) / pas); (i * pas - X * f) * z < b.r + 3; i++) { const x = (i * pas + hasard(i) * pas * .55 - X * f) * z, h = 5 + 2.5 * hasard(i + 7), k = hasard(i + 31); if (o.maisons && mod(i, 4) === 1) Dc.maison(x, G - .12, Z * .9, { al, c: ['#f2e2c4', '#d9e4ea', '#e9d3c3'][mod(i, 3)], toit: ['#b5493a', '#4f6a8f', '#7a5a48'][mod(i, 3)], nuit }); else k > .45 ? Dc.arbre(x, G - .12, Z, { h, al, c: nuit ? '#24513f' : k > .72 ? '#5fae4e' : '#4f9c46' }) : Dc.sapin(x, G - .12, Z, { h: h * 1.05, al }); }
    if (o.poteaux !== 0) for (let i = Math.floor((b.l / z + X) / 10); (i * 10 - X) * z < b.r + 1; i++) { const x = (i * 10 - X) * z; D.plaque(x, y + e * .3 + .45 * z, .12 * z + .03, .9 * z, '#ffffff', al, .02); D.plaque(x, y + e * .3 + .72 * z, .12 * z + .03, .18 * z, '#d8322a', al, .01); }
    if (o.fin !== 0) Dc.sol(y, o.sol || 'route', al, { dx: X, z, h: o.h, ligne: o.ligne, yl: o.yl ?? Math.max(.42, .5 * z) });
  },
  /* a car of 4.4 m seen from above, going to rot (radians) */
  dessus(x, y, z, o = {}) {
    const c = o.c || '#d8322a'; Dc.plume(x + .04, y - .06, z, { ...o, al: (o.al ?? 1) * .25, brut: 1 }, (g, p) => p('M-2.2 -.7 C-2.2 -.9 -2 -.95 -1.7 -.95 H1.5 C2 -.95 2.25 -.7 2.25 0 C2.25 .7 2 .95 1.5 .95 H-1.7 C-2 .95 -2.2 .9 -2.2 .7 Z', '#1b1633'));
    Dc.plume(x, y, z, o, (g, p) => { p('M-2.15 -.68 C-2.15 -.85 -1.95 -.9 -1.7 -.9 H1.45 C1.95 -.9 2.2 -.65 2.2 0 C2.2 .65 1.95 .9 1.45 .9 H-1.7 C-1.95 .9 -2.15 .85 -2.15 .68 Z', [clair(c, .18), sombre(c, .14), .9, -.9], sombre(c, .35), .03); p('M.55 -.74 C.85 -.5 .85 .5 .55 .74 L.05 .62 C.18 .3 .18 -.3 .05 -.62 Z', ['#9db6d3', '#33425f', .7, -.7]); p('M-1.55 -.7 C-1.7 -.4 -1.7 .4 -1.55 .7 L-1.15 .6 C-1.22 .3 -1.22 -.3 -1.15 -.6 Z', '#33425f'); p('M-1.0 -.76 H-.05 L.35 -.8 H-1.35 Z M-1.0 .76 H-.05 L.35 .8 H-1.35 Z', '#33425f'); p('M-1.05 -.6 H0 C.1 -.3 .1 .3 0 .6 H-1.05 C-1.12 .3 -1.12 -.3 -1.05 -.6 Z', clair(c, .1)); for (const s of [-1, 1]) { p(`M1.85 ${s * .5} L2.1 ${s * .46} L2.0 ${s * .72} L1.75 ${s * .78} Z`, '#fff6cf'); p(`M-2.12 ${s * .45} h.12 v${s * .28} h-.12 Z`, o.frein ? '#ff3b30' : '#b3202a'); } });
  },
  /* a speed limit sign as in Ontario; (x, y) = the ground, 2.6 m high */
  limite(x, y, z, n, o = {}) {
    const al = o.al ?? 1; Dc.plume(x, y, z, o, (g, p) => { p('M-.05 0 H.05 V1.6 H-.05 Z', '#8b93a5'); p('M-.42 1.5 H.42 C.46 1.5 .48 1.52 .48 1.56 V2.7 C.48 2.74 .46 2.76 .42 2.76 H-.42 C-.46 2.76 -.48 2.74 -.48 2.7 V1.56 C-.48 1.52 -.46 1.5 -.42 1.5 Z', '#ffffff', '#23222e', .035); });
    D.big('MAXIMUM', x, y + 2.57 * z, .155 * z, al, { w: 750, note: false }); D.big(String(n), x, y + 2.13 * z, .56 * z, al, { w: 750, note: false }); D.big('km/h', x, y + 1.68 * z, .2 * z, al, { w: 700, note: false });
  },
  /* spots of paint on the road, one for each second: P = places [x, y] */
  gouttes(P, c, al = 1, r = .17) { const g = D.g; for (const [x, y] of P) { g.save(); g.globalAlpha = al; for (const [k, q] of [[1.35, '#ffffff'], [1, c]]) { g.fillStyle = q; g.beginPath(); g.ellipse(D.X(x), D.Y(y), r * k * D.u, r * .46 * k * D.u, 0, 0, 7); g.fill(); } g.restore(); } g.globalAlpha = 1; },
  /* a horizontal arrow for a value, k = units for 1. Under .15 unit there is no arrow. o as in Dc.vec */
  fl(x, y, val, k, c, o = {}) { if (Math.abs(val * k) < .15) return; Dc.vec(x, y, val * k, 0, c, { w: .17, ...o }); },
  /* what a liquid does when the acceleration jumps from 0 to 1: it goes too far, comes back, settles */
  clapot: u => u <= 0 ? 0 : 1 - Math.exp(-2.4 * u) * Math.cos(2 * Math.PI * 2.1 * u),
  /* the glass during a start: the car accelerates at a (m/s²) from u = 0 to u = T seconds, then keeps its speed. Gives { a, n, jet, flaque } for verre, cabineAuto: the juice goes too far, loses what passes the rim, and stays lower afterwards */
  jus(u, a = 3.5, T = 1.587, n0 = .86) { const p = q => a * (this.clapot(q) - this.clapot(q - T)); let n = n0; for (let i = 1; i <= 24; i++) n = Math.min(n, 1 - .345 * Math.abs(p(Math.min(u, 1.2) * i / 24)) / 9.8); return { a: p(u), n: Math.max(n, .5), jet: cl((u - .10) / 1.15), flaque: seg(u, .35, 1.3) }; }
};
