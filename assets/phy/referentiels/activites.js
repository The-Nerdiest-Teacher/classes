const ACTIVITES = {
  /* curtains closed: read the tilt of the lamp, find the acceleration; then the curtains open */
  mystere(root) {
    const n = (q, d = 1) => Dc.nb(q, d), g = 9.8, LA = [2, -3, 3.5, -1.5, 2.5, -4, 1.5, -2, 4, -2.5, 3, -3.5], th = a => Math.atan(a / g) * 180 / Math.PI, FIN = 7; let no = 0;
    const osc = s => 1 - Math.exp(-.6 * s) * Math.cos(2.8 * s);
    const S = Dc.sim(root, {
      cadre: [19, 9], tel: [10.6, 11.2], nom: ['L’intérieur d’un train aux rideaux fermés, une lampe suspendue devant un rapporteur et un ballon d’hélium', 'The inside of a train with its curtains closed, a lamp hanging in front of a protractor and a helium balloon'],
      boutons: { nouveau: [['Nouveau trajet', 'New trip'], S => { const q = angle(S); no++; S.a = LA[no % LA.length]; S.q0 = q; S.ouvert = 0; S.fin = 0; R.vide(); S.zero(true); dire(S); }] },
      etat: { a: LA[0], q0: 0, ouvert: 0, fin: 0, to: 0, dx: 0, v: 0 }, langue: S => S.ouvert ? bilan(S) : dire(S),
      tic: (S, dt) => { if (!S.ouvert) return; const u = S.t - S.to; S.v = (S.a > 0 ? 3 : 32) + S.a * Math.min(u, FIN); S.dx += S.v * dt; if (u >= FIN && !S.fin) { S.fin = 1; S.q0 = angle(S); S.tf = S.t; } },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, z = v ? 3.6 : 3.0, y0 = b.b + (v ? 1.45 : 1.0), yp = y0 + 2.3 * z, l = 1.30 * z, q = angle(S), r = Ph.rad(q), W = 2 * b.r + 1, F = v ? [-1.55, 1.55] : [-2.15, 2.15]; D.plaque(0, 0, W, b.h - b.b + 1, '#d5deec', 1, 0);
        const op = S.ouvert ? seg(S.t, S.to, S.to + 1.2) : 0; Dy.voiture(0, y0, z, { l: v ? 8 : 10, roues: 0, rideau: op < .5 ? 1 : 0, dx: S.dx * .5, fen: F });
        /* the protractor on the wall */
        const R0 = l + .30 * z, P = (a, k) => [-k * Math.sin(Ph.rad(a)), yp - k * Math.cos(Ph.rad(a))], A = 27, arc = (k, s = 1) => Array.from({ length: 41 }, (_, i) => P(s * (-A + i * 2 * A / 40), k)); D.ligne([...arc(R0 - .62), ...arc(R0 + .80, -1)], '#ffffff', 0, .96, { ferme: 1, plein: '#ffffff' }); D.ligne(arc(R0), '#3d4560', .05, 1); for (let a = -25; a <= 25; a++) { const k = a % 5 === 0 ? .30 : .16; D.ligne([P(a, R0), P(a, R0 - k)], '#3d4560', a % 5 === 0 ? .06 : .035, 1); if (a % 10 === 0) D.big(Math.abs(a) + '°', ...P(a, R0 + .40), .44, 1, { w: 700, c: '#3d4560', note: false }); }
        D.ligne([[0, yp], P(0, R0 - .35)], '#8d96a8', .045, 1, { tirets: 1 }); D.ligne([[0, yp], P(q, R0 - .02)], '#d8322a', .05, 1); Dy.lampe(0, yp, z * .8, l / (z * .8), q); const xb = v ? 3.5 : 6.6; Dy.ballon(xb, y0 + .07 * z, z, v ? .62 : .82, q); if (!v) { const xt = -6.6, Y = y0 + .72 * z; D.plaque(xt, Y - .1, 1.05 * z, .2, '#8a5f2e', 1, .03); D.ligne([[xt, Y - .1], [xt, y0 + .07 * z]], '#6d4a22', .26, 1); Dy.tasse(xt, Y, 1.75, q); }
        const ya = y0 - .19 * z; D.big(Dc.tr('arrière', 'back'), b.l + .4, ya, .42, 1, { al: 'left', w: 700, c: '#ffffff', note: false }); D.big(Dc.tr('avant (+)', 'front (+)'), b.r - .4, ya, .42, 1, { al: 'right', w: 700, c: '#ffffff', note: false });
        if (S.ouvert && !S.fin) { const e = Math.min(1, (S.t - S.to) / .8), m = .55 * Math.abs(S.a) * e, s = Math.sign(S.a), y = yp + (v ? .72 : .36) * 0 + (v ? 0 : 0) - .55, x = v ? 3.2 : 5.2; D.arrow(x - s * m / 2, y, x + s * m / 2, y, 1, '#e86400', .2); Dc.lab('a', x + s * (m / 2 + .55), y, 1, '#ffe0cc', .46); }
      }
    });
    function angle(S) { const T = S.fin ? 0 : th(S.a), s = S.t - (S.fin ? S.tf : 0); return S.q0 + (T - S.q0) * osc(Math.max(0, s)); }
    const R = Dc.reponse(root, ['Accélération du train :', 'Acceleration of the train:'], ['m/s²', 'm/s²'], () => S.a, .07, () => { if (!S.ouvert) { S.ouvert = 1; S.to = S.t; S.dx = 0; bilan(S); } const t = n(Math.abs(th(S.a)), 0); return [`${n(g)} × tan ${t}° = ${n(Math.abs(S.a))} m/s², vers l’${S.a > 0 ? 'avant' : 'arrière'}.`, `${n(g)} × tan ${t}° = ${n(Math.abs(S.a))} m/s², ${S.a > 0 ? 'forward' : 'backwards'}.`]; }, ['La lampe penche à l’opposé de l’accélération, et a = g tan θ.', 'The lamp tilts opposite to the acceleration, and a = g tan θ.']);
    function dire(S) { S.dit('Laisse la lampe se calmer, lis l’angle, puis calcule. Une accélération vers l’avant est positive.', 'Let the lamp settle, read the angle, then calculate. A forward acceleration is positive.'); }
    function bilan(S) { S.dit(`Les rideaux s’ouvrent : le train ${S.a > 0 ? 'gagnait de la vitesse' : 'freinait'}. Quand sa vitesse redevient constante, la lampe se redresse, même s’il roule encore.`, `The curtains open: the train was ${S.a > 0 ? 'gaining speed' : 'braking'}. When its velocity becomes constant again, the lamp hangs straight, even though it is still moving.`); }
    dire(S); S.zero(true);
  },

  /* two cars and the road, watched from the ground, from A or from B */
  autos(root) {
    const n = q => Dc.nb(q, 0), s_ = q => q < 0 ? `(${n(q)})` : n(q), rel = S => { const f = [0, S.va, S.vb][S.vu]; return { a: S.va - f, b: S.vb - f, sol: -f, f }; };
    const S = Dc.sim(root, {
      cadre: [19, 7.6], tel: [10.6, 9.6], nom: ['Deux autos sur une route, vues du sol, de l’auto A ou de l’auto B', 'Two cars on a road, seen from the ground, from car A or from car B'],
      curseurs: { va: { nom: ['Vitesse de A par rapport au sol', 'Velocity of A relative to the ground'], min: -30, max: 30, pas: 5, val: 15, u: 'm/s', d: 0 }, vb: { nom: ['Vitesse de B par rapport au sol', 'Velocity of B relative to the ground'], min: -30, max: 30, pas: 5, val: 25, u: 'm/s', d: 0 } },
      choix: { vu: { nom: ['Je regarde', 'I am watching'], options: [['du sol', 'from the ground'], ['de l’auto A', 'from car A'], ['de l’auto B', 'from car B']], val: 0 } },
      etat: { xa: -3, xb: 3, cam: 0, un: 0, de: 0 }, change: S => dire(S), langue: S => dire(S),
      tic: (S, dt) => { const k = .34, f = rel(S).f, L_ = S.d.v ? 19 : 26; S.xa += S.va * k * dt; S.xb += S.vb * k * dt; S.cam += f * k * dt; if (S.vu) { const x = S.vu === 1 ? S.xa : S.xb, u = mod(x - S.cam + L_ / 2, L_) - L_ / 2; S.cam += u * Math.min(1, 3 * dt); } },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, z = v ? .78 : .95, L_ = v ? 19 : 26, W = 2 * b.r + 1, r = rel(S), yr = b.b + (v ? 1.9 : 1.35), u = x => (mod(x - S.cam + L_ / 2, L_) - L_ / 2) * z; D.plaque(0, 0, W, b.h - b.b + 1, '#dcebfa', 1, 0);
        for (const [k, c, h, s] of [[.10, '#c3d6ea', 2.2, .22], [.3, '#a9cba0', 1.25, .35]]) { const P = []; for (let i = 0; i <= 60; i++) { const x = -W / 2 + i * W / 60, q = (x + S.cam * z * k) * s; P.push([x, yr + 1.5 + h * (1 + .35 * Math.sin(q) + .2 * Math.sin(q * 2.4 + 1)) * .8]); } D.ligne([...P, [W / 2, b.b - 1], [-W / 2, b.b - 1]], c, 0, 1, { ferme: 1, plein: c }); }
        for (let i = 0; i < 6; i++) { const x = u(i * L_ / 6 + 1.5); if (Math.abs(x) < W / 2 + 2) Dc.sapin(x, yr + 1.45, z * .62, { h: 4.5 + (i % 3) }); }
        D.plaque(0, yr + .45, W, 2.3 * (v ? .85 : 1), '#59607a', 1, 0); const h = 2.3 * (v ? .85 : 1), yy = yr + .45; for (const s of [-1, 1]) D.ligne([[-W / 2, yy + s * h / 2], [W / 2, yy + s * h / 2]], '#eef1f6', .08, 1); for (let i = 0, m = Math.round(L_ / 2); i < m; i++) { const x = u(i * L_ / m); if (Math.abs(x) < W / 2 + 1) D.plaque(x, yy, .8 * z, .09, '#ffd23f', 1, .01); }
        /* B on the far lane, A on the near one; a small arrow says how fast each one moves in this frame */
        const KV = v ? .085 : .125, E = [['B', S.xb, yy + .22, S.vb, r.b, '#d8322a', 2], ['A', S.xa, yy - h / 2 + .12, S.va, r.a, '#1f55e0', 1]]; for (const [s, x, y, vr, w, c, i] of E) { const X = u(x), me = S.vu === i; if (Math.abs(X) < W / 2 + 3) { Dc.auto(X, y, z * (i === 2 ? .92 : 1), { c, d: x, chauffeur: 1, sens: vr < 0 ? -1 : 1 }); D.ball_([X, y + .80 * z], .30, '#ffffff', 1); D.big(s, X, y + .80 * z, .44, 1, { w: 800, c, note: false }); } }
        /* the three velocities in this frame */
        const T = [['A', r.a, '#1f55e0'], ['B', r.b, '#d8322a'], [Dc.tr('sol', 'ground'), r.sol, '#7a4b22']], y1 = b.h - (v ? .7 : .62), dy = v ? .82 : .74, xc = v ? .4 : 0; D.plaque(0, y1 - dy, v ? 10.0 : 14.6, 3 * dy + .35, '#ffffff', .94, .2); T.forEach(([s, w, c], i) => { const y = y1 - i * dy, me = S.vu === i + 1 || !S.vu && i === 2; D.big(s, v ? -4.7 : -6.9, y, .46, 1, { al: 'left', w: 800, c }); if (Math.abs(w) > .1) D.arrow(xc, y, xc + w * KV * (v ? .72 : .9), y, 1, c, .16); D.ball_([xc, y], .08, c, 1); D.big(me ? Dc.tr('immobile', 'at rest') : n(w) + ' m/s', v ? 4.7 : 6.9, y, .44, 1, { al: 'right', w: 700, c: '#23222e' }); });
      }
    });
    function dire(S) {
      const r = rel(S), un = S.vu === 1 && r.b === -10, de = S.vu === 2 && S.va > 0 && S.vb > S.va; if (un) S.un = 1; if (de) S.de = 1;
      if (un && !S.dejaUn) { S.dejaUn = 1; return S.dit(`Premier défi réussi! v~BA~ = v~BS~ − v~AS~ = ${n(S.vb)} − ${s_(S.va)} = −10 m/s. Trouve d’autres paires, ou passe au second défi.`, `First challenge done! v~BA~ = v~BG~ − v~AG~ = ${n(S.vb)} − ${s_(S.va)} = −10 m/s. Find other pairs, or try the second challenge.`); }
      if (de) return S.dit(`Second défi réussi! B est la plus rapide. Vue de B, l’auto A recule à ${n(S.vb - S.va)} m/s, même si elle avance sur la route.`, `Second challenge done! B is the faster one. Seen from B, car A moves backwards at ${n(S.vb - S.va)} m/s, even though it moves forward on the road.`);
      if (!S.vu) return S.dit(`Vues du sol, A va à ${n(S.va)} m/s et B à ${n(S.vb)} m/s. Vers la droite, c’est positif. Que verras-tu depuis A?`, `Seen from the ground, A moves at ${n(S.va)} m/s and B at ${n(S.vb)} m/s. To the right is positive. What will you see from A?`);
      if (S.vu === 1) return S.dit(`Vu de A : v~BA~ = v~BS~ − v~AS~ = ${n(S.vb)} − ${s_(S.va)} = ${n(r.b)} m/s.${un ? ' Défi réussi!' : ''}`, `Seen from A: v~BA~ = v~BG~ − v~AG~ = ${n(S.vb)} − ${s_(S.va)} = ${n(r.b)} m/s.${un ? ' Challenge done!' : ''}`);
      S.dit(`Vu de B : v~AB~ = v~AS~ − v~BS~ = ${n(S.va)} − ${s_(S.vb)} = ${n(r.a)} m/s.`, `Seen from B: v~AB~ = v~AG~ − v~BG~ = ${n(S.va)} − ${s_(S.vb)} = ${n(r.a)} m/s.`);
    }
    dire(S); S.zero(true);
  }
};
