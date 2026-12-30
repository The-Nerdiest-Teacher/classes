/* The third law. Two people on skates push each other with 150 N for TLP seconds: 50 kg gets 3.0 m/s² and leaves at 1.5 m/s, 75 kg gets 2.0 m/s² and leaves at 1.0 m/s.
   One colour for one pair of forces: pink when two things touch, violet for gravity, teal for the table. */
Dc.charge('terre');
const TLP = .5, TLr = '#c9187a', TLo = '#c25000', TLb = '#1f55e0', TLg = '#6a35c9', TLn = '#0a7d8c', TLf = '#a0522d';
/* metres travelled q seconds after the beginning of the push, with the acceleration a */
const TLx = (q, a, P = TLP) => q <= 0 ? 0 : q < P ? .5 * a * q * q : .5 * a * P * P + a * P * (q - P);

/* two people on skates, palm against palm. (x, y) = the ice under their hands at the start, z = units for one metre, q = seconds since the beginning of the push. o.a = the two accelerations, o.h = their heights, o.qui = their looks.
   Gives for each one the place where an arrow starts (behind the back) and the head */
function TLduo(x, y, z, q, al = 1, o = {}) {
  const A = o.a || [3, 2], H = o.h || [1.60, 1.84], Q = o.P || TLP, d0 = .40, s = k => (k ? 1 : -1) * (d0 / 2 + TLx(q, A[k], Q)), fin = k => d0 / 2 + TLx(Q, A[k], Q), c = q <= Q ? (s(0) + s(1)) / 2 : 0, u = ez(cl((q - Q) / .8)), R = [];
  for (const k of [1, 0]) {
    const h = H[k], K = h / 1.72, se = k ? -1 : 1, t = k ? L(-3, 3, u) : L(7, 3, u), off = Math.sin(t * Math.PI / 180) * .45 * K, xh = s(k) - se * off, av = q <= Q ? se * (c - xh) : L((fin(0) + fin(1)) / 2 + off, .30, u), ha = L(1.20, .84 * K, u);
    const P = Dc.perso(x + xh * z, y, z, { ...(k ? { qui: 6, haut: '#12884f', bas: '#2d3a5e' } : { qui: 3, haut: '#e0932f', bas: '#3a3f66' }), ...((o.qui || [])[k] || {}), h, sens: se, al, patins: 1, manches: 1, coiffure: 'casque', pose: { t, te: k ? 2 : -5, j1: [13, -9], j2: [-5, -17] }, mains: [[av, ha], [av - .02, ha - .10]] });
    R[k] = { x: x + s(k) * z, y: y + 1.17 * K * z, dos: x + (s(k) - se * .17) * z, tete: P.tete, haut: y + (h + .16) * z, d: TLx(q, A[k], Q) };
  }
  return R;
}
/* an arrow to the left or to the right with its value above and what it is below */
function TLv(x, y, dx, c, al, k, haut, bas, s = .5, o = {}) { if (al < .01 || k <= 0) return; Dc.vec(x, y, dx, 0, c, { al, k, w: o.w || .17 }); const m = x + dx * (o.ou || .54), a = al * seg(k, .55, 1); if (haut) Dc.mot(haut, m, y + (o.dh || .82 * s + .08), s, a, { c, w: 780 }); if (bas) Dc.mot(bas, m, y - (o.db || .78 * s + .08), s * (o.kb || .86), a, { c, w: 650 }); }

/* the end of the rink seen in perspective at the left: its far corner is at (x, y), k = 0 there and 1 near us. Gives the place of a point of the boards: P(k, height in metres) */
const TLboutP = (x, y, z) => (k, h) => [x - 1.50 * k * z, y - 1.10 * k * z + h * z * (1 + .55 * k)];
function TLbout(x, y, z, al = 1) {
  const P = TLboutP(x, y, z), n = 2.6, face = (a, b, c) => D.ligne([P(-.0, a), P(n, a), P(n, b), P(0, b)], c, .001, al, { ferme: true, plein: c });
  face(1.07, 2.6, 'rgba(206,227,246,.72)'); face(0, 1.07, '#eef2fa'); face(0, .24, '#eeb72c'); face(1.0, 1.10, '#2b5fc4'); D.ligne([P(0, 0), P(0, 2.29)], '#a9b6cf', .05, al); D.ligne([P(0, 2.6), P(n, 2.6)], '#ffffff', .07, al);
  for (const k of [.62, 1.35]) { D.ligne([P(k, .24), P(k, 1.0)], '#c6cfdf', .045, al); D.ligne([P(k, 1.1), P(k, 2.6)], '#ffffff', .07, al); }
}
/* someone who faces the boards at the left and pushes them. (x, y) = the ice under the hands, d = metres moved back, u = 0 to 1: the arms come down */
function TLrecule(x, y, z, d, u, al = 1) {
  const t = L(5, 1, u), off = Math.sin(t * Math.PI / 180) * .45, xh = .26 + d + off, av = u > 0 ? L(.52 + off, .26, u) : .26 + d + off;
  return Dc.perso(x + xh * z, y, z, { qui: 4, sens: -1, al, patins: 1, manches: 1, coiffure: 'casque', haut: '#1f55e0', bas: '#3a3f66', pose: { t, te: -3, j1: [13, -9], j2: [-5, -17] }, mains: [[av, L(1.16, .84, u)], [av - .02, L(1.05, .82, u)]] });
}

/* a mosquito that faces the left; one unit = the length of its body. The wings move slowly on purpose */
function TLmoustique(x, y, z, t, al = 1, o = {}) {
  Dc.plume(x, y, z, { al, rot: o.rot || 0 }, (g, p) => {
    const c = '#40352c', a = o.pose ? .25 : .5 + .5 * Math.sin(t * 9), w = L(.30, .78, a);
    p('M-.12 -.02 L-.34 .20 L-.60 -.48 L-.72 -.52 M-.03 -.05 L-.16 .24 L-.24 -.62 L-.35 -.67 M.06 -.04 L.30 .26 L.46 -.55 L.57 -.60', null, '#6d5a49', .026);
    p('M.02 .07 C.22 .10 .52 .02 .80 -.20 C.60 -.22 .24 -.14 .02 -.09 Z', ['#a58c70', '#6a5542', .08, -.2], c, .014); p('M.24 .065 L.20 -.10 M.38 .045 L.33 -.13 M.51 .00 L.46 -.16 M.63 -.07 L.58 -.185', null, c, .024);
    p(`M-.02 .08 C.16 ${w * .8} .62 ${w} .86 ${w * .84} C.78 ${w * .5} .36 .14 .02 .06 Z`, 'rgba(188,210,236,.66)', '#7d90ab', .013); p('M-.06 .08 C.02 .40 .40 .56 .62 .50 C.52 .26 .22 .10 -.02 .05 Z', 'rgba(210,226,244,.55)', '#8fa0b8', .012);
    g.fillStyle = '#6d5a49'; g.beginPath(); g.ellipse(-.07, .02, .16, .13, 0, 0, 7); g.fill(); g.fillStyle = '#54453a'; g.beginPath(); g.arc(-.27, .02, .085, 0, 7); g.fill(); g.fillStyle = '#b5202a'; g.beginPath(); g.arc(-.295, .035, .036, 0, 7); g.fill();
    p('M-.33 -.02 L-.60 -.20 M-.32 .07 C-.42 .16 -.50 .18 -.58 .16', null, c, .020);
  });
}
/* the magnifying window on the windshield. x0 = the glass, xm = the mosquito, in units from the middle of the window */
function TLvitre(w, h, x0, t) {
  const g = D.g; Dc.ciel('jour', 1, { y: -h / 2 }); const e = .17 * h; D.ligne([[-w / 2 - 6, h / 2 + 1], [x0 - e / 2 - .16, h / 2 + 1], [x0 + e / 2 + .16, -h / 2 - 1], [-w / 2 - 6, -h / 2 - 1]], '#7e98bb', .01, 1, { ferme: true, plein: '#8fa8c8' });
  for (const [a, b] of [[1.5, .34], [2.35, .14]]) D.ligne([[x0 - e / 2 - a, h / 2 + 1], [x0 + e / 2 - a, -h / 2 - 1]], 'rgba(255,255,255,.35)', b, 1); D.ligne([[x0 - e / 2, h / 2 + 1], [x0 + e / 2, -h / 2 - 1]], '#d7ecfb', .34, 1); D.ligne([[x0 - e / 2 + .15, h / 2 + 1], [x0 + e / 2 + .15, -h / 2 - 1]], '#6f8fb3', .05, 1);
}

/* the snow, with a few firs behind. y = the horizon, d = metres travelled */
function TLneige(y, z, d, al = 1, n = 6) { C2.banquise(y, z, al, { dx: d }); const b = D.bords, pas = 3.7, l = Math.ceil((b.r - b.l) / pas) + 2; for (let i = 0; i < l; i++) { const j = Math.floor(d * z * .3 / pas) + i, X = b.l - pas + j * pas - d * z * .3 + hasard(j + 3) * 1.6; Dc.sapin(X, y + .02, z * .46, { al, h: 4.4 + hasard(j + 9) * 2.4, neige: 1 }); } }
/* someone (toi) pulls a sled with a child: xs, xp = the sled and the person, d = metres travelled. Gives the two ends of the rope */
function TLtire(xs, xp, y, z, d, al = 1, o = {}) {
  let S, P; if (xs != null) S = C4.traineau(xs, y, z, { al }); if (xp != null) P = Dc.perso(xp, y, z, { qui: 5, al, coiffure: 'tuque', cheveux: '#d8322a', haut: '#1f7a8c', bas: '#2d3a5e', manches: 1, pose: { ...Dc.poses('marche', d / 1.5 + .1), t: 13, te: -8 }, mains: [[-.42, .84], null], coude: 1 });
  const m = P && [xp - .42 * z, y + .84 * z]; if (S && P) Dc.corde([S.corde, m], al, { w: .035 * z, c: '#8a6a3f' }); else if (S) Dc.corde([S.corde, [S.corde[0] + 1.0 * z, S.corde[1] + .26 * z]], al * .9, { w: .035 * z, c: '#8a6a3f' }); else Dc.corde([[m[0] - 1.0 * z, m[1] - .26 * z], m], al * .9, { w: .035 * z, c: '#8a6a3f' });
  return { S, P, a: S && S.corde, m };
}

/* a running shoe seen from close: its toe is on the ground at (x, y), rot = how much the heel is up (radians). One unit = its length; the leg goes up to the right */
function TLsoulier(x, y, z, rot, al = 1) {
  if (al < .01) return; const c = Math.cos(rot), s = Math.sin(rot), P = (a, b) => [x + (a * c + b * s) * z, y + (-a * s + b * c) * z], ch = P(-.80, .74), g = [ch[0] + 1.15 * z, ch[1] + 2.1 * z];
  D.ligne([ch, g], '#23305a', .50 * z, al); D.ligne([[ch[0] - .10 * z, ch[1] + .10 * z], [g[0] - .10 * z, g[1] + .06 * z]], '#35457a', .18 * z, al);
  Dc.plume(x, y, z, { al, rot: -rot }, (g, p) => {
    p('M-1.04 .06 C-1.06 .30 -1.06 .60 -1.02 .80 C-.94 .92 -.66 .92 -.58 .82 C-.50 .62 -.36 .50 -.16 .43 C.02 .37 .15 .30 .15 .12 Z', ['#ef5a3c', '#c43a22', .9, .1], '#8f2817', .014); p('M-1.05 .60 C-.96 .54 -.90 .54 -.86 .62 L-.80 .90 H-1.0 C-1.05 .80 -1.06 .70 -1.05 .60 Z', '#a82e1a');
    p('M-.60 .74 L-.44 .80 M-.50 .62 L-.35 .69 M-.38 .53 L-.25 .60', null, '#ffffff', .045); p('M-.92 .18 C-.70 .40 -.52 .34 -.30 .20', null, '#ffffff', .06);
    p('M-1.08 .0 C-1.10 .10 -1.08 .18 -1.04 .20 L.10 .17 C.20 .16 .22 .08 .16 0 Z', '#f7f8fb', '#9aa3b8', .014); p('M-1.06 .05 L.17 .045', null, '#c9d0de', .02);
  });
}
/* the ground under the shoe: a path or the ice */
function TLsol(w, h, y, k) { D.plaque(0, y - (h / 2 + y) / 2, w + 1, h / 2 + y, k ? '#cfe6f7' : '#c9b79c', 1, 0); D.ligne([[-w / 2 - 1, y], [w / 2 + 1, y]], k ? '#ffffff' : '#a89272', .09, 1); for (let i = 0; i < 46; i++) { const X = (hasard(i) - .5) * w, Y = y - .2 - hasard(i + 60) * (h / 2 + y); if (k) { if (i % 4 === 0) D.ligne([[X, Y], [X + .9 + hasard(i + 9), Y + .12]], '#ffffff', .045, .9); } else D.ball_([X, Y], .03 + .05 * hasard(i + 31), ['#a08867', '#e2d4bb', '#8c7554'][i % 3], .8); } }

/* a canoe seen from the side, with someone who paddles to the right. (x, y) = the water line, q = time in strokes (1 = one stroke), d = metres travelled. Gives the blade and p: the blade is in the water */
function TLcanot(x, y, z, q, al = 1, o = {}) {
  const f = mod(q, 1), dans = f < .52, k = dans ? ez(f / .52) : ez((f - .52) / .48), bx = dans ? L(.66, -.12, k) : L(-.12, .66, k), by = dans ? -.30 + .0 * k : -.30 + .72 * Math.sin(k * Math.PI), tx = L(.30, .46, dans ? k : 1 - k), ty = L(1.10, .98, dans ? k : 1 - k) + (dans ? 0 : .14 * Math.sin(k * Math.PI)), M = [L(bx, tx, .60), L(by, ty, .60)], R = { pale: [x + bx * z, y + by * z], dans, k };
  if (al < .01) return R; D.groupe(al, () => {
    const pag = () => { D.ligne([[x + bx * z, y + by * z], [x + tx * z, y + ty * z]], '#9a6231', .045 * z, 1); const u = Math.atan2(ty - by, tx - bx); Dc.plume(x + bx * z, y + by * z, z, { rot: u }, (g, p) => p('M-.24 0 C-.24 .10 -.06 .12 .10 .10 C.20 .08 .26 .03 .30 0 C.26 -.03 .20 -.08 .10 -.10 C-.06 -.12 -.24 -.10 -.24 0 Z', '#c98a4a', '#7a4b22', .018)); D.ligne([[x + (tx - .07) * z, y + (ty + .015) * z], [x + (tx + .07) * z, y + (ty - .015) * z]], '#7a4b22', .06 * z, 1); };
    Dc.perso(x - .10 * z, y - .08 * z, z, { qui: 2, al: 1, ombre: 0, coiffure: 'court', haut: '#ff8a1f', manches: 0, hanche: [.0, .30], pose: { t: L(10, 2, dans ? k : 1 - k), te: -3 }, pieds: [[.62, .04], [.56, .04]], mains: [[M[0] + .10, M[1] + .08], [tx + .10, ty + .08]], coude: -1 });
    Dc.plume(x, y, z, {}, (g, p) => { p('M-2.45 .52 C-2.38 .18 -2.05 -.12 -1.3 -.17 H1.3 C2.05 -.12 2.38 .18 2.45 .52 C2.05 .36 1.4 .28 .9 .27 H-.9 C-1.4 .28 -2.05 .36 -2.45 .52 Z', ['#d2473a', '#8f2119', .5, -.17], '#6e1f18', .03); p('M-2.43 .50 C-2.05 .35 -1.4 .27 -.9 .26 H.9 C1.4 .27 2.05 .35 2.43 .50', null, '#e8b878', .055); }); pag();
  });
  return R;
}
/* the lake: the far shore, then the water, whose waves move back. front = 1: only the water that covers the things that are in it */
function TLlac(y, z, d, al, front) {
  const b = D.bords, m = (b.l + b.r) / 2, l = b.r - b.l + 1; if (front) { D.plaque(m, (y + b.b) / 2 - .5, l, y - b.b + 1, 'rgba(47,125,184,.50)', al, 0); D.ligne([[b.l - 1, y], [b.r + 1, y]], 'rgba(255,255,255,.75)', .06, al); return; }
  Dc.ciel('jour', al, { y: y + 1.0 * z }); D.groupe(al, () => { Dc.nuage(b.l + 3.2 - d * .1, y + 4.2 * z, 2.6, .9); Dc.nuage(b.r - 2.6 - d * .1, y + 3.7 * z, 2.0, .8); }); for (let i = -1; i < 26; i++) { const X = b.l + i * .95 - mod(d * z * .12, .95), j = i + Math.floor(d * z * .12 / .95); Dc.sapin(X, y + .30 * z, z * .30, { al, h: 3.6 + 2.6 * hasard(j + 40), ombre: 0 }); }
  D.plaque(m, (y + .34 * z + b.b) / 2 - .5, l, y + .34 * z - b.b + 1, '#4b9bcf', al, 0); D.ligne([[b.l - 1, y + .34 * z], [b.r + 1, y + .34 * z]], '#7a9a5a', .10, al);
  for (let i = 0; i < 60; i++) { const Y = y + .28 * z - hasard(i + 200) * (y + .28 * z - b.b), e = 1 + (y - Y) * .18, X = b.l - 2 + mod(hasard(i + 77) * (l + 4) - d * z * e, l + 4), w = .5 + .6 * hasard(i + 5); D.ligne([[X, Y], [X + w * .5, Y + .05], [X + w, Y]], 'rgba(255,255,255,.42)', .045, al); }
}

/* a rocket whose nose points to the angle a (radians). z = size (its length is about 5 z). feu = 0 to 1, vide = 0 to 1: the gases spread out where there is no air. Gives P(u, w): u along the rocket, w across it */
function TLfusee(x, y, z, a, t, al = 1, o = {}) {
  const P = (u, w = 0) => [x + (u * Math.cos(a) - w * Math.sin(a)) * z, y + (u * Math.sin(a) + w * Math.cos(a)) * z], feu = o.feu ?? 1, vide = o.vide || 0; if (al < .01) return P;
  D.groupe(al, () => {
    if (feu > 0 && vide > 0) { const g = D.g, [nx, ny] = P(-2.26), G = g.createRadialGradient(D.X(nx), D.Y(ny), 0, D.X(nx), D.Y(ny), 6.6 * z * D.u); for (const [k, c] of [[0, 'rgba(255,255,255,1)'], [.07, 'rgba(255,244,206,.92)'], [.22, 'rgba(255,205,130,.55)'], [.50, 'rgba(236,150,108,.24)'], [1, 'rgba(199,130,134,0)']]) G.addColorStop(k, c); for (const w of [1, .80, .60, .40]) { const B = []; for (let i = 0; i <= 12; i++) B.push(P(-2.24 - i / 12 * 6.7, w * (.24 + 2.9 * (i / 12) ** .72))); for (let i = 12; i >= 0; i--) B.push(P(-2.24 - i / 12 * 6.7, -w * (.24 + 2.9 * (i / 12) ** .72))); g.save(); g.globalAlpha = feu * vide * (.42 + .02 * Math.sin(t * 2 + w * 5)); g.fillStyle = G; g.beginPath(); B.forEach(([a, b], i) => i ? g.lineTo(D.X(a), D.Y(b)) : g.moveTo(D.X(a), D.Y(b))); g.closePath(); g.fill(); g.restore(); } }
    if (feu > 0 && vide < 1) { const Lg = 3.1, ou = .26; for (let i = 0; i < 90; i++) { const u = mod(t * .85 + hasard(i), 1), w = (hasard(i + 100) - .5) * 2, Q = P(-2.28 - u * Lg, w * (.26 + ou * u ** 1.5)), c = u < .16 ? '#fff6d8' : u < .34 ? '#ffe08a' : u < .58 ? '#ffb347' : u < .80 ? '#f58b45' : '#b9b3b5'; D.ball_(Q, (.17 + .24 * u) * z, c, feu * (1 - u) * .85 * (1 - vide)); } for (const [w, c] of [[.42, 'rgba(255,214,120,.55)'], [.26, 'rgba(255,248,220,.9)']]) D.ligne([P(-2.28), P(-2.28 - 1.1 * w / .3)], c, w * z, feu * (1 - vide)); }
    Dc.plume(x, y, z, { rot: a }, (g, p) => {
      p('M-1.86 .26 L-2.30 .40 V-.40 L-1.86 -.26 Z', ['#8a93a8', '#3f475c', .4, -.4], '#2b3350', .02); for (const s of [1, -1]) p(`M-1.86 ${s * .40} L-2.20 ${s * .98} L-1.72 ${s * .98} L-.98 ${s * .40} Z`, s > 0 ? '#e0584a' : '#a82a1e', '#7c1d14', .025);
      p('M-1.90 -.42 H1.15 C1.85 -.42 2.35 -.20 2.65 0 C2.35 .20 1.85 .42 1.15 .42 H-1.90 Z', ['#ffffff', '#b3bdd0', .42, -.42], '#7b849a', .025); p('M1.15 -.42 C1.85 -.42 2.35 -.20 2.65 0 C2.35 .20 1.85 .42 1.15 .42 Z', ['#e96a55', '#a82a1e', .42, -.42], '#7c1d14', .02);
      p('M-1.05 -.42 H-.80 V.42 H-1.05 Z', '#2b3350'); p('M.20 -.42 H.30 V.42 H.20 Z', '#2b3350'); p('M-1.55 .10 H.95', null, 'rgba(120,132,158,.35)', .03); g.fillStyle = '#d8322a'; g.font = '700 .52px sans-serif';
    });
  });
  return P;
}

/* a book on a table that stands on the Earth, drawn small. (x, y) = the top of the table. Gives the places for the arrows */
function TLtable(x, y, z, al = 1, o = {}) {
  const R = 2.9 * z, sol = y - 2.0 * z, T = [x, sol - R + .06 * z]; if (al > .01) D.groupe(al, () => {
    if (o.terre !== 0) { D.ball_(T, R * 1.05, 'rgba(120,180,240,.30)', 1); Dc.astre('terre', T[0], T[1], R, 1, .4); }
    for (const s of [-1, 1]) D.ligne([[x + s * 1.75 * z, y - .1 * z], [x + s * 1.95 * z, sol - .62 * z]], '#8a5a30', .20 * z, 1); D.plaque(x, y - .14 * z, 4.6 * z, .28 * z, '#b5793f', 1, .05); D.plaque(x, y - .05 * z, 4.6 * z, .10 * z, '#d9a467', 1, .03);
    Dc.plume(x, y, z, {}, (g, p) => { p('M-1.15 .02 H1.10 C1.22 .02 1.22 .56 1.10 .56 H-1.15 Z', '#1a49bd', '#10337f', .03); p('M-1.12 .10 H1.10 V.48 H-1.12 Z', ['#ffffff', '#dfe3ec', .48, .1]); p('M-1.12 .19 H1.08 M-1.12 .28 H1.08 M-1.12 .37 H1.08', null, '#c3cad8', .015); p('M-1.17 0 V.58 H-1.02 V0 Z', '#1a49bd'); p('M-1.15 .52 H1.10', null, '#3f6fe0', .05); });
  });
  return { livre: [x, y + .30 * z], table: [x, y - .12 * z], terre: [x, sol - .85 * z], haut: y + .58 * z };
}
/* names that change places: [first name, verb, second name], the line above and the line below. k = 0 to 1: the two names cross */
function TLechange(x, y, w, M, k, s, al, c, P0, P1, dy = 1.5) {
  if (al < .01) return; const X = [x - w * .34, x, x + w * .34]; Dc.lab(M[0], X[0], y, al, P0, s); Dc.mot(M[1], X[1], y, s, al, { c, w: 700 }); Dc.lab(M[2], X[2], y, al, P1, s); if (k <= 0) return;
  for (const [a, b, m, p, e] of [[X[0], X[2], M[0], P0, ez(cl(k / .5))], [X[2], X[0], M[2], P1, ez(cl((k - .5) / .5))]]) { if (e <= 0) continue; D.ligne([[a, y - .42], [b, y - dy + .42]].map((q, i) => i ? mix([a, y - .42], q, e) : q), c, .05, al * .55, { tirets: [.16, .12] }); Dc.lab(m, L(a, b, e), y - dy * (.5 * ez(cl(e / .16)) + .5 * ez(cl((e - .84) / .16))), al * Math.min(1, e * 5), p, s); } Dc.mot(M[1], X[1], y - dy, s, al * seg(k, .86, 1), { c, w: 700 });
}
/* the picture of the list */
function TLimage() { C2.bande(-1.9, 3.1, 1); const R = TLduo(0, -5.1, 4.35, .22, 1); TLv(R[0].dos, R[0].y, -4.6, TLr, 1, 1, '', '', .5, { w: .42 }); TLv(R[1].dos, R[0].y, 4.6, TLr, 1, 1, '', '', .5, { w: .42 }); }

function creerFilm({ at, SC, _, LG }) {
  const { vu, scn, lab, C, P } = Dc, nb = (x, d) => Dc.nb(x, d);
  const ici = (i, t) => { const s = SC[i].t0; return { v: D.v, s, al: scn(t, s), T: (j, m, p = 0) => at(i, j, m) + p, k: (j, m, d = .3, e = .2) => seg(t, at(i, j, m) - d, at(i, j, m) + e), b: j => SC[i].beats[j].t0 }; };
  /* the ice and the two people: steps 1 and 2 */
  const glace = v => v ? { x: 0, y: -3.2, z: 2.15, yb: -1.25, zb: 1.75 } : { x: 0, y: -2.86, z: 2.62, yb: -1.15, zb: 2.10 };
  const xl = (g, R, i, m) => g.x + (i ? 1 : -1) * Math.max(m, Math.abs(R[i].tete[0] - g.x) + .2);
  const boite = (F, x, y, s, al, w, h = 1.5) => { if (al < .01) return; D.plaque(x + .05, y - .07, w, h, 'rgba(30,45,90,.20)', al, .16); D.plaque(x, y, w, h, '#ffffff', al, .16); Dc.eq(F, x, y, s, al); };
  return {
    0(t) {
      const { v, al, T, k, b } = ici(0, t), z = v ? 1.75 : 2.05, x = v ? -1.7 : -3.6, y = v ? -.9 : -.55, kp = .55, W = TLboutP(x, y, z), [xm, yg] = W(kp, 0), zp = z * (1 + .55 * kp), hy = W(kp, 1.05)[1];
      C2.bande(y, z, al); TLbout(x, y, z, al); const p0 = T(0, 'pousses', -.1), re = seg(t, b(1) - .35, b(1) + .15), q = Math.max(0, t - p0), d = q < .55 ? .26 * (q / .55) ** 2 : .26 + .95 * (q - .55) * (v ? .82 : 1), u = ez(cl((q - .55) / .8));
      if (re < 1) { TLrecule(xm, yg, zp, d, u, al * (1 - re)); const V = d > .4 ? seg(t, T(0, 'recules', -.2), T(0, 'recules', .4)) : 0; Dc.vent(xm + (d - .15) * zp, yg + .8 * zp, 1.2, 1.4, t, al * V * (1 - re) * .8, 1, '#ffffff'); }
      if (re > 0) { const d2 = .05 + .10 * seg(t, b(1), b(1) + 4), A = al * re, kp1 = k(1, 'poussee', .2, .5), kb = k(1, 'bande', .1, .5), kf = k(1, 'force', .3, .4), l = v ? 2.1 : 2.7, P = TLrecule(xm, yg, zp, d2, 0, A), f = v ? .42 : .52;
        const pls = 1 + .08 * Math.sin(Math.PI * kf) ; Dc.vec(xm + (.62 + d2) * zp, hy + .10 * zp, l, 0, TLr, { al: A, k: kb, w: .22 * pls }); lab(v ? _('la bande|te pousse', 'the boards|push you') : _('la bande te pousse', 'the boards push you'), xm + (.62 + d2) * zp + l * .5 + (v ? .1 : 1.0), hy + .10 * zp + (v ? 1.0 : .75), A * kb, P_.rose, f);
        Dc.vec(xm - .02 * zp, hy + .10 * zp, -l, 0, TLr, { al: A, k: kp1, w: .22 * pls }); lab(v ? _('tu pousses|la bande', 'you push|the boards') : _('tu pousses la bande', 'you push the boards'), xm - l * .5 - (v ? .15 : 1.7), hy + .10 * zp + (v ? 1.0 : .75), A * kp1, P_.rose, f); }
    },
    1(t) {
      if (!D.v && D.toile.width === 1200 && D.toile.height === 675) return TLimage();
      const { v, al, T, k, b } = ici(1, t), g = glace(v), f = v ? .46 : .54; C2.bande(g.yb, g.zb, al);
      const p1 = T(1, 'legere', .25), len = v ? .30 : .46, q1 = t < p1 ? 0 : (t - p1) * len, re = seg(t, b(2) - .35, b(2) + .15), q2 = L(.02, .20, seg(t, b(2), b(3))) + .16 * seg(t, b(3), b(3) + 6), kA = k(3, 'troisieme', .1, .4), kf = k(2, 'forces', .1, .5), ke = k(2, 'egales', .1, .4), l = v ? 2.7 : 3.4;
      const noms = (R, a) => { const m = [k(0, 'm1'), k(0, 'm2')]; for (const i of [0, 1]) { const X = xl(g, R, i, v ? 1.42 : 1.72), Y = R[i].haut + (v ? .55 : .5), s = ['50 kg', '75 kg'][i]; lab(s, X, Y, a * m[i] * (1 - kA), P_.gris, f); lab(['A', 'B'][i] + _(' : ', ': ') + s, X, Y, a * kA, P_.or, f); } };
      if (re < 1) { const R = TLduo(g.x, g.y, g.z, q1, al * (1 - re)); noms(R, al * (1 - re)); if (q1 > .3) for (const i of [0, 1]) D.arrow(R[i].dos + (i ? .3 : -.3), g.y - .45, R[i].dos + (i ? 1.5 : -1.9), g.y - .45, al * (1 - re) * seg(t, T(1, 'contraires', -.4), T(1, 'contraires', .1)), TLb, .12); }
      if (re > 0) { const A = al * re, R = TLduo(g.x, g.y, g.z, q2, A), Y = g.y + 1.12 * g.z, fr = _(['de B sur A', 'de A sur B'], ['B on A', 'A on B']); for (const i of [0, 1]) TLv(R[i].dos, Y, i ? l : -l, TLr, A, kf, '', kA > .3 ? fr[i] : '', v ? .56 : .62, { w: .22 }); for (const i of [0, 1]) Dc.mot('150 N', R[i].dos + (i ? 1 : -1) * l * .54, Y + .62, v ? .60 : .68, A * ke, { c: TLr, w: 800 }); noms(R, A);
        const kq = k(3, 'contraire', .3, .4); boite([_('F⃗~A sur B~', 'F⃗~A on B~'), ' = −', _('F⃗~B sur A~', 'F⃗~B on A~')], 0, v ? -4.75 : -3.64, v ? .62 : .58, A * kq, v ? 6.6 : 6.2, v ? 1.05 : .82); }
    },
    2(t) {
      const { v, al, T, k, b } = ici(2, t), g = glace(v), l = v ? 2.7 : 3.4, f = v ? .46 : .54; C2.bande(g.yb, g.zb, al);
      const p = T(2, 'vite', -.5), q = t < p ? .06 + .10 * seg(t, b(0), p) : .16 + (t - p) * (v ? .20 : .32), R = TLduo(g.x, g.y, g.z, q, al), part = q > TLP ? 1 : 0, Y = g.y + 1.12 * g.z, off = 1 - seg(q, TLP - .02, TLP + .10), kv = seg(q, TLP + .02, TLP + .25), kF = k(0, 'force', .2, .5), ka = [k(1, 'a1', .3, .4), k(1, 'a2', .3, .4)], u = ['m/s²', 'm/s²'];
      for (const i of [0, 1]) { const s = i ? 1 : -1; TLv(R[i].dos, Y, s * l, TLr, al * off, kF, '150 N', '', v ? .56 : .62, { w: .22 }); if (kv > 0) TLv(R[i].dos, Y, s * (i ? 1.75 : 2.62) * (v ? .85 : 1.05), TLb, al, kv, i ? _('1,0 m/s', '1.0 m/s') : _('1,5 m/s', '1.5 m/s'), '', v ? .52 : .60, { w: .20, ou: i ? .78 : .5 }); lab(i ? '75 kg' : '50 kg', xl(g, R, i, v ? 1.42 : 1.6), R[i].haut + (v ? .55 : .5), al * k(0, 'masse', .3, .3) * (1 - seg(t, p - .3, p + .2)), P_.gris, f); }
      if (v) { boite([{ t: 'a = ', c: TLo }, { f: ['F', 'm'] }], 0, 4.75, .56, al * k(0, 'masse', .2, .4) * (1 - ka[0]), 2.9, 1.7); }
      else for (const i of [0, 1]) boite([{ t: 'a = ', c: TLo }, { f: ['F', 'm'] }], i ? 6.4 : -6.4, 3.2, .58, al * k(0, 'masse', .2, .4) * (1 - ka[i]), 2.9, 1.5);
      for (const i of [0, 1]) { const s = i ? 1 : -1, c = [{ t: 'a = ', c: TLo }, { f: ['150 N', i ? '75 kg' : '50 kg'] }, ' = ', { t: i ? _('2,0 m/s²', '2.0 m/s²') : _('3,0 m/s²', '3.0 m/s²'), c: TLo, w: 800 }]; if (v) boite(c, 0, i ? 2.65 : 4.5, .54, al * ka[i], 7.6, 1.55); else boite(c, s * 6.4, 3.2, .58, al * ka[i], 7.3, 1.5); }
    },
    3(t) {
      const { v, al, T, k, b } = ici(3, t), y = v ? .55 : -2.75, z = v ? .70 : .92, xb = v ? -1.5 : -5.05, vit = 14 * (v ? .22 : .25), hit = T(0, 'moustique', .55), d = (t - b(0)) * vit, yb = y - .2 * z, pare = [xb + 3.74 * z, yb + 2.35 * z];
      C2.rue(y, z, al, { dx: d }); Dc.autobus(xb, yb, z, { al, d }); const xm = Math.max(pare[0] + .10, pare[0] + (hit - t) * vit * z), vis = al * (xm < D.bords.r + 1 ? 1 : 0); D.ball_([xm, pare[1]], .09, '#3c3128', vis);
      lab(_('autobus : 12 t', 'bus: 12 t'), xb - 1.0 * z, yb + 4.0 * z, al * k(0, 'tonnes', .4, .2), P_.or, v ? .46 : .54);
      const X = v ? 0 : 5.35, Yv = v ? -3.15 : .15, w = v ? 10.7 : 9.4, h = v ? 5.1 : 7.4, kl = al * k(0, 'moustique', .7, .1), m = v ? .8 : .9, kq = al * k(0, 'force', .3, .3) * (1 - k(1, 'egales', .4, 0)), kf = k(1, 'egales', .15, .45), ka = k(2, 'instant', .4, .2), kb = k(2, 'pas', .5, .2);
      if (kl > .01) { D.ligne([[pare[0] + .32, pare[1] + (v ? -.25 : .1)], v ? [1.6, Yv + h / 2] : [X - w / 2, 1.4]], '#1b2440', .06, kl * .8); D.ring(pare[0] + .08, pare[1], .36, kl, '#1b2440', .06);
        Dc.vue(X, Yv, w, h, kl, () => { const xg = Math.min(-m, -m - (hit - t) * 9), mo = [.35 + (t > hit ? 0 : .10 * Math.sin(t * 3)), .35 + (t > hit ? 0 : .12 * Math.sin(t * 2.3))]; TLvitre(w, h, xg, t); if (t > hit) for (let i = 0; i < 9; i++) { const u = mod(t * .7 + hasard(i), 1), Yy = (hasard(i + 40) - .5) * h; D.ligne([[w / 2 + 1 - u * (w * .5), Yy], [w / 2 + 2.2 - u * (w * .5), Yy]], 'rgba(255,255,255,.8)', .05, .8 * Math.sin(u * Math.PI)); }
          TLmoustique(mo[0] + .28, mo[1], v ? 1.9 : 2.3, t, 1, { rot: t > hit ? .25 : 0, pose: t > hit });
          lab(_('moustique : 2,5 mg', 'mosquito: 2.5 mg'), v ? 2.55 : 1.9, h / 2 - (v ? .62 : .7), k(0, 'moustique', .3, .3), P_.or, v ? .44 : .50);
          const yf = v ? -1.05 : -1.35, lf = v ? 2.2 : 2.5; if (kq > 0) for (const s of [-1, 1]) D.big('?', s < 0 ? -m - 1.5 : 2.5, yf, 1.0, kq, { c: TLr, w: 800, note: false });
          Dc.vec(.45, yf, lf, 0, TLr, { k: kf, w: .24 }); Dc.vec(-m - .12, yf, -lf, 0, TLr, { k: kf, w: .24 }); const kt = seg(kf, .5, 1); const zN = _('0,1 N', '0.1 N'); if (v) { Dc.mot(zN, .45 + lf + .92, yf, .54, kt, { c: TLr, w: 800 }); Dc.mot(zN, -m - .12 - lf - .92, yf, .54, kt, { c: TLr, w: 800 }); } else { Dc.mot(zN, .45 + lf * .5, yf - .62, .62, kt, { c: TLr, w: 800 }); Dc.mot(zN, -m - lf * .55, yf - .62, .62, kt, { c: TLr, w: 800 }); }
        }, { r: .35 }); }
      if (v) { lab(_('a ≈ 0,000 008 m/s²', 'a ≈ 0.000\u202f008 m/s²'), 2.2, yb + 4.0 * z, al * kb, P_.orange, .46); lab(_('a ≈ 40 000 m/s²', 'a ≈ 40,000 m/s²'), 2.55, Yv - h / 2 + .55, al * ka, P_.orange, .46); }
      else { lab(_('a ≈ 0,000 008 m/s²', 'a ≈ 0.000\u202f008 m/s²'), xb - 1.0 * z, yb + 5.15 * z, al * kb, P_.orange, .54); lab(_('a ≈ 40 000 m/s²', 'a ≈ 40,000 m/s²'), X + 1.9, Yv - h / 2 + .68, al * ka, P_.orange, .54); }
    },
    4(t) {
      const { v, al, T, k, b } = ici(4, t), ou = ez(seg(t, b(1) - .3, b(1) + .5)), z0 = T(0, 'avance', -.3), d = q => .25 * (Math.max(0, q) * .42) ** 2, dd = d(t - z0), f = v ? .46 : .54;
      if (ou < 1) { const A = al * (1 - ou), z = v ? 1.62 : 2.35, yh = v ? .1 : -.35, y = v ? -2.4 : -2.75, xs = v ? -3.0 : -4.1, xp = v ? 2.75 : 3.3; TLneige(yh, z, dd, A); const Q = TLtire(xs, xp, y, z, dd, A), l = v ? 1.35 : 2.3, u = Math.atan2(Q.m[1] - Q.a[1], Q.m[0] - Q.a[0]), c = Math.cos(u) * l, s = Math.sin(u) * l, k1 = k(0, 'f1', .3, .4), k2 = k(0, 'f2', .3, .4);
        Dc.vec(Q.a[0], Q.a[1], c, s, TLr, { al: A, k: k1, w: .20 }); Dc.vec(Q.m[0], Q.m[1], -c, -s, TLr, { al: A, k: k2, w: .20 }); lab(_('sur le traîneau :|50 N [avant]', 'on the sled:|50 N [forward]'), xs - .1, y + 1.95 * z, A * k1, P_.rose, f); lab(_('sur toi :|50 N [arrière]', 'on you:|50 N [backward]'), xp + .1, y + 2.38 * z, A * k2, P_.rose, f); }
      if (ou > 0) { const w = v ? 10.9 : 9.95, h = v ? 5.55 : 8.0, z = v ? 1.42 : 1.95, y = v ? -.92 : -1.05, e = v ? .042 : .050, fs = v ? .46 : .54, FR = _('F⃗~rés~', 'F⃗~net~');
        for (const i of [0, 1]) Dc.vue(v ? 0 : i ? 5.15 : -5.15, v ? (i ? -2.9 : 2.9) : 0, w, h, al * ou, () => {
          TLneige(y + .62 * z, z * .8, dd, 1); const x = i ? (v ? -.6 : -.45) : (v ? .15 : .35); TLtire(i ? null : x, i ? x : null, y, z, dd, 1); const yt = h / 2 - (v ? .52 : .65), Y = i ? y + 1.02 * z : y + .52 * z, gl = 1;
          lab(i ? _('toi : 60 kg', 'you: 60 kg') : _('le traîneau : 40 kg', 'the sled: 40 kg'), v ? (i ? -3.1 : -2.7) : 0, yt, 1, P_.or, fs);
          const F = i ? [[.24 * z, 80 * e, k(3, 'avant', .3, .4), TLr, _('neige : 80 N', 'snow: 80 N')], [-.30 * z, -50 * e, 1, TLr, _('corde : 50 N', 'rope: 50 N')]] : [[.62 * z, 50 * e, 1, TLr, _('corde : 50 N', 'rope: 50 N')], [-.66 * z, -30 * e, k(2, 'frott', .3, .4), TLf, _('frottement : 30 N', 'friction: 30 N')]];
          for (const [x0, l, kk, c, s] of F) { Dc.vec(x + x0, Y, l, 0, c, { k: kk, w: .20 }); const X = l > 0 ? Math.min(x + x0 + l * .62, w / 2 - .25 - Dc.eq([s], 0, 0, fs, 0) / 2) : Math.max(x + x0 + l * (i ? .62 : 1.25), -w / 2 + .25 + Dc.eq([s], 0, 0, fs, 0) / 2); Dc.mot(s, X, Y + (i || l < 0 ? .60 : .60), fs, seg(kk, .5, 1), { c, w: 750 }); }
          const k1 = i ? k(3, 'toi', .55, .0) : k(2, 'frott', -.35, .85), k2 = i ? k(3, 'toi', -.2, .7) : k(2, 'accelere', .3, .3), y1 = v ? -1.62 : -2.05, y2 = v ? -2.32 : -3.05, s1 = v ? .46 : .56;
          Dc.eq(i ? [{ t: FR, c: '#d8322a' }, ' = 80 − 50 = ', { t: '30 N', c: '#d8322a', w: 800 }] : [{ t: FR, c: '#d8322a' }, ' = 50 − 30 = ', { t: '20 N', c: '#d8322a', w: 800 }], 0, y1, s1, k1); Dc.eq(i ? [{ t: 'a', c: TLo }, ' = 30 ÷ 60 = ', { t: _('0,50 m/s²', '0.50 m/s²'), c: TLo, w: 800 }] : [{ t: 'a', c: TLo }, ' = 20 ÷ 40 = ', { t: _('0,50 m/s²', '0.50 m/s²'), c: TLo, w: 800 }], 0, y2, s1, k2);
        }, { r: .3 }); }
    },
    5(t) {
      const { v, al, T, k, b } = ici(5, t), A3 = seg(t, b(3) - .35, b(3) + .15), a = al * (1 - A3), f = v ? .46 : .54;
      if (a > .01) {
        const g = seg(t, b(2) - .3, b(2) + .2), t1 = b(0) + .9, t2 = T(1, 'avancer', -.3), z = v ? 2.35 : 3.1, x = v ? 0 : -5.5, y = v ? .75 : -3.05, W = 1.25, ph = q => q < t1 ? (q - t1) * W * .8 : q < t2 ? 0 : (q - t2) * W * .8, m = ph(t), pas = mod(.75 + m / 1.46, 1), R0 = q => Dc.poses('marche', q);
        for (const i of [0, 1]) { const A = a * (i ? g : 1 - g); if (A < .01) continue; D.groupe(A, () => {
          if (i) { C2.bande(y + .42 * z, z * .62, 1); const u = t - b(2), q = u * .55, gl = .10 * Math.sin(q * 2 * Math.PI); Dc.perso(x + gl * z, y, z, { qui: 1, manches: 1, pose: { t: 4 - 6 * Math.sin(q * 2 * Math.PI), te: 0, j1: [-22 - 9 * Math.sin(q * 2 * Math.PI), -34 - 9 * Math.sin(q * 2 * Math.PI)], j2: [20, 4], b1: [68 + 20 * Math.sin(q * 6.3), 86], b2: [-74, -92 - 15 * Math.sin(q * 6.3)] } }); }
          else { Dc.ciel('jour', 1, { y: y + .5 }); Dc.collines(y + .10 * z, 1.7, 1, { dx: m * 2 }); for (let j = -1; j < 6; j++) { const J = j + Math.floor(m * z * .5 / 6.4), X = D.bords.l + J * 6.4 - m * z * .5 + 1.6; Dc.arbre(X, y + .12 * z, z * .36, { h: 4.6 + hasard(J + 5) }); } Dc.sol(y + .10 * z, 'terre', 1, { dx: m, z }); Dc.perso(x, y, z, { qui: 1, manches: 1, pose: Dc.poses('marche', pas) }); }
        }); }
        const X = v ? 0 : 4.55, Y = v ? -2.95 : 0, w = v ? 10.8 : 11.1, h = v ? 5.5 : 7.9, lo = a * seg(t, b(0) + .1, b(0) + .7), lr = a * seg(t, t1 - .2, t1 + .2) * (1 - seg(t, t2 - .2, t2 + .2)), pied = v ? [x - .52 * z, y + .10 * z] : [x - .50 * z, y + .12 * z]; if (lr > .01) { D.ring(pied[0], pied[1], .30 * z, lr, '#1b2440', .07); D.ligne(v ? [[pied[0] + .1, pied[1] - .30 * z], [-1.0, Y + h / 2]] : [[pied[0] + .24 * z, pied[1] - .18 * z], [X - w / 2, -3.62]], '#1b2440', .06, lr * .8); }
        Dc.vue(X, Y, w, h, lo, () => {
          const yg = v ? -.55 : -.75, zs = v ? 1.75 : 2.5, xt = v ? -.45 : -.55, l = v ? 2.7 : 3.4, k0 = k(0, 'arriere', .1, .5) * (1 - g), k1 = k(1, 'avant', .3, .3) * (1 - g), u = mod((t - b(2)) * .8, 1), gx = g ? -1.35 * ez(cl(u / .55)) * (1 - ez(cl((u - .6) / .4))) : 0, ra = g ? .34 + .10 * Math.sin(u * 6.28) : L(.10, .62, seg(t, t1, T(1, 'avancer', .4)));
          Dc.ciel('jour', 1, { y: yg }); TLsol(w, h, yg, 0); D.groupe(g, () => TLsol(w, h, yg, 1)); TLsoulier(xt + gx, yg, zs, ra, 1);
          const yb = yg - (v ? .55 : .72), yh = yg + (v ? .34 : .42), txt = (s, X_, Y_, A_) => lab(s, X_, Y_, A_, P_.rose, v ? .45 : .54); Dc.vec(xt - .05, yb, -l, 0, TLr, { k: k0, al: k0 ? 1 : 0, w: .24 }); txt(_('ton pied|pousse le sol', 'your foot|pushes the ground'), xt - l * .5 - .2, yb - (v ? .92 : 1.18), k0);
          Dc.vec(xt + .30 * zs * .5, yh, l, 0, TLr, { k: k1, al: k1 ? 1 : 0, w: .24 }); txt(_('le sol pousse|ton pied', 'the ground pushes|your foot'), v ? 2.5 : 2.6, yh + (v ? .95 : 1.15), k1);
          if (g) { const kp = k(2, 'peu', .2, .3), kq = k(2, 'aussi', .2, .3), s = v ? .7 : .9; Dc.vec(xt + gx - .05, yb, -s, 0, TLr, { k: kp, al: kp ? 1 : 0, w: .20 }); Dc.vec(xt + gx + .30 * zs * .5, yh, s, 0, TLr, { k: kq, al: kq ? 1 : 0, w: .20 }); }
        }, { r: .35 });
      }
      if (A3 > .01) { const A = al * A3, z = v ? 2.05 : 2.75, x = v ? -.1 : -.6, y = v ? -.7 : -1.35, u = t - b(3), te = T(3, 'eau', .1), q = (t < te ? .20 + (t - te) * .42 : t < te + 60 ? .20 : 0), lent = Math.max(0, t - te), Q = mod(q + (lent > 4.2 ? (lent - 4.2) * .42 : 0), 1), d = u * .55; TLlac(y, z, d, A, 0); const R = TLcanot(x, y, z, Q, A); TLlac(y, z, d, A, 1); const l = v ? 2.6 : 3.6, k0 = k(3, 'eau', .1, .5) * A, k1 = k(3, 'devant', .4, .3) * A, yb = R.pale[1] - .16, p = [R.pale[0], yb];
        for (let i = 0; i < 7; i++) { const e = mod(t * .5 + i / 7, 1); if (k0 > .1) D.ring(p[0] - .3 - e * 2.2, p[1] - .1 + .25 * (hasard(i) - .5), .08 + .16 * e, k0 * (1 - e) * .8, '#ffffff', .035); }
        Dc.vec(p[0] - .25, yb - .34, -l, 0, TLr, { al: A, k: k(3, 'eau', .1, .5), w: .24 }); lab(_('la pagaie pousse l’eau', 'the paddle pushes the water'), v ? -2.4 : p[0] - l * .5 - 2.1, yb - (v ? 1.2 : 1.3), k0, P_.rose, f);
        Dc.vec(p[0] + .25, yb + .02, l, 0, TLr, { al: A, k: k(3, 'devant', .4, .3), w: .24 }); lab(_('l’eau pousse la pagaie', 'the water pushes the paddle'), v ? 2.4 : p[0] + l * .5 + 2.2, yb - (v ? 2.15 : 1.3), k1, P_.rose, f); }
    },
    6(t) {
      const { v, al, T, k, b } = ici(6, t), e = seg(t, b(2) - .1, T(2, 'vide', .1)), a = (v ? 58 : 13) * Math.PI / 180, z = v ? 1.05 : 1.45, x = v ? .3 : .7, y = v ? .3 : .15, u = t - b(0), co = Math.cos(a), si = Math.sin(a);
      if (e < 1) { Dc.ciel('jour', al, { y: -7 }); D.groupe(al, () => { for (let i = 0; i < 9; i++) { const n = 26, q = mod(hasard(i) * n + u * 2.6, n) - n / 2, w = (i / 8 - .5) * 15; Dc.nuage(-q * co - w * si, -q * si + w * co, 1.6 + 1.6 * hasard(i + 20), .92); } }); }
      if (e > 0) { D.groupe(al * e, () => { Dc.ciel('espace'); const r = v ? 9 : 15; Dc.astre('terre', v ? -3.5 : -4.5, v ? -12.6 : -17.2, r, 1, .2 + u * .004); }); }
      const kp = k(2, 'plus', .4, .5), l = (v ? 1.9 : 2.75) * (1 + .16 * kp), F = TLfusee(x, y, z, a, t, al, { vide: e }), k0 = k(0, 'gaz', -.1, .6), k1 = k(1, 'avant', .4, .3), f = v ? .45 : .54, n = F(2.78), g = F(-2.5, v ? -1.15 : -1.20);
      Dc.vec(n[0], n[1], co * l, si * l, TLr, { al, k: k1, w: .24 }); Dc.vec(g[0], g[1], -co * l, -si * l, TLr, { al, k: k0, w: .24 });
      if (v) { lab(_('les gaz poussent|la fusée', 'the gases push|the rocket'), -1.6, 4.65, al * k1, P_.rose, f); lab(_('la fusée pousse|les gaz', 'the rocket pushes|the gases'), 2.7, -3.3, al * k0, P_.rose, f); }
      else { lab(_('les gaz poussent la fusée', 'the gases push the rocket'), 6.3, 3.35, al * k1, P_.rose, f); lab(_('la fusée pousse les gaz', 'the rocket pushes the gases'), .3, -3.1, al * k0, P_.rose, f); }
      const kv = k(2, 'air', .2, .4); lab(_('pas d’air', 'no air'), v ? -3.6 : 7.4, v ? 1.6 : -2.2, al * kv, P_.gris, f);
    },
    7(t) {
      const { v, al, T, k, b } = ici(7, t), z = v ? .82 : 1.0, x = v ? 0 : L(0, -6.0, ez(seg(t, b(1) - .6, b(1) + .5))), y = v ? 3.05 : .35, l = v ? 1.75 : 2.15, w = .22, f = v ? .46 : .54;
      D.groupe(al, () => { Dc.ciel('jour', 1, { y: -6 }); if (v) D.plaque(0, -2.95, 13, 5.9, '#f4f8fe', 1, 0); }); let Q; if (v) D.coupe(() => { D.g.beginPath(); D.g.rect(0, 0, D.W, D.Y(.05)); }, () => { Q = TLtable(x, y, z, al); }); else Q = TLtable(x, y, z, al); const kg = k(0, 'attire', .2, .4), kn = k(0, 'soutient', .2, .4), kt = k(2, 'livreterre', .2, .5), kb = k(3, 'bas', .2, .5), dx = .42 * z;
      Dc.vec(Q.livre[0] - dx, Q.livre[1], 0, -l, TLg, { al, k: kg, w }); Dc.vec(Q.livre[0] + dx, Q.livre[1], 0, l, TLn, { al, k: kn, w }); Dc.vec(Q.terre[0] + dx, Q.terre[1], 0, l, TLg, { al, k: kt, w }); Dc.vec(Q.table[0] + 1.52 * z, Q.table[1], 0, -l, TLn, { al, k: kb, w });
      const m1 = al * (1 - seg(t, b(2) - .3, b(2) + .1)); lab(_('la Terre|attire le livre', 'the Earth|attracts the book'), x - (v ? 3.2 : 2.55), v ? y + 1.55 : y + 1.7, m1 * kg, P_.violet, f); lab(_('la table|pousse le livre', 'the table|pushes the book'), x + (v ? 3.2 : 3.05), v ? y + 1.55 : y + 1.7, m1 * kn, P_.sarcelle, f);
      const kc = k(1, 'deux', .2, .4) * m1; if (kc > 0) { D.ligne([[x - 1.45 * z, y - .1 * z], [x + 1.45 * z, y - .1 * z], [x + 1.45 * z, y + .75 * z], [x - 1.45 * z, y + .75 * z]], '#d8322a', .08, kc, { ferme: true, tirets: [.22, .14] }); }
      const kd = k(1, 'paire', .3, .4) * m1; if (v) lab(_('pas une paire : le même objet', 'not a pair: the same object'), 0, -1.6, kd, P_.gris, .50); else lab(_('pas une paire :|les deux forces agissent sur le livre', 'not a pair:|both forces act on the book'), 4.3, -.7, kd, P_.gris, .60);
      const e1 = seg(t, T(2, 'terre', -.2), T(2, 'livreterre', .3)), e2 = seg(t, T(3, 'haut', -.1), T(3, 'bas', .4)), XR = v ? 0 : 4.5, WR = v ? 10.2 : 10.6, s = v ? .54 : .62, a1 = al * k(2, 'echange', .2, .3), a2 = al * seg(t, b(3) - .1, b(3) + .3);
      TLechange(XR, v ? -.65 : 2.85, WR, _(['la Terre', 'attire', 'le livre'], ['the Earth', 'attracts', 'the book']), e1, s, a1, TLg, P_.bleu, P_.orange, v ? 1.45 : 1.6);
      TLechange(XR, v ? -3.55 : -1.15, WR, _(['la table', 'pousse', 'le livre'], ['the table', 'pushes', 'the book']), e2, s, a2, TLn, P_.vert, P_.orange, v ? 1.45 : 1.6);
    },
    bilan(t) {
      const s = SC.bilan.t0, al = scn(t, s), v = D.v, T = (j, m, p = 0) => at('bilan', j, m) + p, k = (j, m, d = .3, e = .2) => seg(t, T(j, m, -d), T(j, m, e)), f = v ? .50 : .56, w = v ? 10.8 : 6.55, h = v ? 2.75 : 4.5, ku = k(0, 'deux', .1, .5), ko = k(0, 'objets', .3, .3), N = _([['les gaz', 'la fusée'], ['A', 'B'], ['toi', 'le traîneau']], [['the gases', 'the rocket'], ['A', 'B'], ['you', 'the sled']]);
      Dc.ciel('jour', al, { y: -6 }); const pos = i => v ? [0, 4.2 - i * 2.98] : [(i - 1) * 6.85, 1.75];
      for (const i of [0, 1, 2]) { const [X, Y] = pos(i); Dc.vue(X, Y, w, h, al * seg(t, s + .15 * i, s + .5 + .15 * i), () => {
        const l = 1.35, wa = .19;
        if (i === 0) { const z = v ? 1.30 : 1.42; C2.bande(v ? -.55 : -.75, z * .8, 1); const R = TLduo(0, v ? -1.22 : -1.55, z, .14 + .05 * Math.sin(t), 1); for (const j of [0, 1]) Dc.vec(R[j].dos, (v ? -1.22 : -1.55) + 1.12 * z, j ? l : -l, 0, TLr, { k: ku, w: wa }); }
        if (i === 1) { const z = v ? .98 : .92, d = Math.max(0, t - s) * .5, y = v ? -1.12 : -1.35; TLneige(y + .35, z, d, 1); const Q = TLtire(v ? -2.2 : -1.75, v ? 1.75 : 1.65, y, z, d, 1), u = Math.atan2(Q.m[1] - Q.a[1], Q.m[0] - Q.a[0]), r = v ? 1.05 : .75; Dc.vec(Q.a[0], Q.a[1], Math.cos(u) * r, Math.sin(u) * r, TLr, { k: ku, w: wa }); Dc.vec(Q.m[0], Q.m[1], -Math.cos(u) * r, -Math.sin(u) * r, TLr, { k: ku, w: wa }); }
        if (i === 2) { Dc.ciel('espace'); const z = v ? .74 : .50, F = TLfusee(v ? .8 : .35, .25, z, .12, t, 1, { vide: 1 }), n = F(2.8), g = F(-2.6, -1.25), c = Math.cos(.12), q = Math.sin(.12); Dc.vec(n[0], n[1], c * l * .85, q * l * .85, TLr, { k: ku, w: wa }); Dc.vec(g[0], g[1], -c * l * .85, -q * l * .85, TLr, { k: ku, w: wa }); }
      }, { r: .3 }); }
      const e = seg(t, T(1, 'echange', 0), T(1, 'a', .2)), a1 = al * k(1, 'echange', .5, .1), Y = v ? -3.75 : -1.55; TLechange(0, Y, v ? 9.2 : 9.4, ['A', _('agit sur', 'acts on'), 'B'], e, v ? .58 : .66, a1, TLr, P_.bleu, P_.orange, v ? 1.5 : 1.65);
    }
  };
}
const P_ = Dc.P;
