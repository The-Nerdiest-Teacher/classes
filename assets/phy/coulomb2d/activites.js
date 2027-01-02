const ACTIVITES = {
  /* q in the middle, A and B to drag on a grid of 10 cm: each force and their sum. One unit of the picture = 10 cm / G */
  glisse(root) {
    const F = Cp.defis(root, [['annuler la force totale sur q', 'cancel the total force on q'], ['obtenir une force totale droit vers le haut', 'get a total force pointing straight up'], ['obtenir 0,50 N avec les deux charges à angle droit', 'get 0.50 N with the two charges at a right angle']]);
    const mu = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + ' µC', KM = 8.99e9 * 1e-12;
    const S = Dc.sim(root, {
      cadre: [18, 11], tel: [11, 12.6], nom: ['Une charge q et deux charges A et B à faire glisser sur une grille', 'A charge q and two charges A and B to drag on a grid'],
      curseurs: { qa: { nom: ['Charge A', 'Charge A'], min: -4, max: 4, pas: 1, val: 2, texte: mu }, qb: { nom: ['Charge B', 'Charge B'], min: -4, max: 4, pas: 1, val: 3, texte: mu } },
      etat: { A: [-2, 1], B: [1, -2] }, change: S => dire(S), langue: S => dire(S),
      dessin: (d, S) => {
        const v = d.v, b = d.bords, g = pas(S), s = v ? 4.6 : 6.4, R = v ? .4 : .46; for (let i = -Math.floor(b.r / g); i <= b.r / g; i++) d.ligne([[i * g, b.b], [i * g, b.h]], '#cdd6e8', i ? .03 : .06, 1); for (let j = -Math.floor(b.h / g); j <= b.h / g; j++) d.ligne([[b.l, j * g], [b.r, j * g]], '#cdd6e8', j ? .03 : .06, 1);
        const [fa, fb] = forces(S), T = [fa[0] + fb[0], fa[1] + fb[1]], vec = (f, c, w) => { const n = Math.hypot(...f) * s, m = Math.min(1, (v ? 4.6 : 5.0) / n); if (n > .05) Dc.vec(0, 0, f[0] * s * m, f[1] * s * m, c, { w }); return n && m < 1; };
        [['A', S.A, S.qa], ['B', S.B, S.qb]].forEach(([n, p, q]) => d.ligne([[0, 0], [p[0] * g, p[1] * g]], '#a5b0c8', .05, 1, { tirets: 1 }));
        vec(fa, Cp.C.FE, .15); vec(fb, Cp.C.FE, .15); if (Math.hypot(...T) > .015) vec(T, Dc.C.F, .24); Cp.charge(0, 0, R, 1, 1); Dc.mot('q', -R - .25, R + .15, .5, 1, { c: '#c9302a' });
        [['A', S.A, S.qa], ['B', S.B, S.qb]].forEach(([n, p, q]) => { const x = p[0] * g, y = p[1] * g; if (S.actif === n) d.ring(x, y, R * 1.35, .9, GOLD, .08); Cp.charge(x, y, R, Math.sign(q), 1); Dc.mot(n, x, y - R - .4, .5, 1, { c: q > 0 ? '#c9302a' : q < 0 ? Cp.C.moins : GREY }); });
        d.ligne([[b.l + .4, b.b + .5], [b.l + .4 + g, b.b + .5]], INK, .08, 1); Dc.mot('10 cm', b.l + .4 + g / 2, b.b + .9, .42, 1);
      }
    });
    function pas(S) { return S.d.v ? 1.05 : 1.15; }
    function forces(S) { return [[S.A, S.qa], [S.B, S.qb]].map(([p, q]) => { const r = Math.hypot(...p), f = KM * q * 1 / (r * .1) ** 2; return [-p[0] / r * f, -p[1] / r * f]; }); }
    function dire(S) {
      const [fa, fb] = forces(S), T = [fa[0] + fb[0], fa[1] + fb[1]], n = Math.hypot(...T), a = Math.round(Math.atan2(T[1], T[0]) * 180 / Math.PI), pr = Math.abs(S.A[0] * S.B[0] + S.A[1] * S.B[1]) < 1e-6; if (n < .012 && S.qa && S.qb) F.ok(0); if (n > .05 && a === 90) F.ok(1); if (pr && S.qa && S.qb && Math.abs(n / .5 - 1) < .06) F.ok(2);
      const f = (x, e) => { const s = x.toFixed(x < .1 ? 3 : 2); return e ? s : s.replace('.', ','); }, L_ = F.tous ? [' Les trois défis sont réussis.', ' All three challenges are done.'] : ['', ''];
      if (n < .012) return S.dit('Les deux forces s’annulent : q est en équilibre.' + L_[0], 'The two forces cancel out: q is in balance.' + L_[1]);
      const o = a => a === 0 ? ['vers la droite', 'to the right'] : Math.abs(a) === 180 ? ['vers la gauche', 'to the left'] : a === 90 ? ['droit vers le haut', 'straight up'] : a === -90 ? ['droit vers le bas', 'straight down'] : [`vers la ${Math.abs(a) > 90 ? 'gauche' : 'droite'}, ${Math.abs(a) > 90 ? 180 - Math.abs(a) : Math.abs(a)}° ${a > 0 ? 'au-dessus' : 'au-dessous'} de l’horizontale`, `to the ${Math.abs(a) > 90 ? 'left' : 'right'}, ${Math.abs(a) > 90 ? 180 - Math.abs(a) : Math.abs(a)}° ${a > 0 ? 'above' : 'below'} the horizontal`], D_ = o(a);
      S.dit(`Force de A : ${f(Math.hypot(...fa))} N. Force de B : ${f(Math.hypot(...fb))} N. Total : ${f(n)} N, ${D_[0]}.${L_[0]}`, `Force from A: ${f(Math.hypot(...fa), 1)} N. Force from B: ${f(Math.hypot(...fb), 1)} N. Total: ${f(n, 1)} N, ${D_[1]}.${L_[1]}`);
    }
    Cp.glisser(S, { r: 1.1, pas: 1.05, objets: S => { const g = pas(S); return [['A', S.A[0] * g, S.A[1] * g], ['B', S.B[0] * g, S.B[1] * g]]; }, bouger: (S, k, x, y) => { const g = pas(S), v = S.d.v, m = [v ? 4 : 7, v ? 5 : 4], p = [Math.max(-m[0], Math.min(m[0], Math.round(x / g))), Math.max(-m[1], Math.min(m[1], Math.round(y / g)))], o = k === 'A' ? S.B : S.A; if (Math.hypot(...p) < 1.9 || (p[0] === o[0] && p[1] === o[1])) return; S[k] = p; dire(S); } });
    dire(S); S.peindre();
  },

  /* two balloons with a hidden charge: read the angle, find q */
  ballons(root) {
    const C = [.30, .52, .40, .64, .22, .46, .58, .35]; let k = 0, bons = 0;
    const angle = (S, q) => { const m = S.m * 1e-3 * 9.8, l = S.l / 100; let i = 0, j = 1.5; for (let n = 0; n < 40; n++) { const h = (i + j) / 2; Math.tan(h) * m * (2 * l * Math.sin(h)) ** 2 < 8.99e9 * (q * 1e-6) ** 2 ? i = h : j = h; } return i * 180 / Math.PI; };
    const vraie = S => { const a = Math.round(angle(S, C[k])) * Math.PI / 180, f = S.m * 1e-3 * 9.8 * Math.tan(a), r = 2 * S.l / 100 * Math.sin(a); return { a, f, r, q: r * Math.sqrt(f / 8.99e9) * 1e6 }; };
    const S = Dc.sim(root, {
      cadre: [18, 9.6], tel: [11, 11.6], nom: ['Deux ballons chargés pendus au même clou, devant un rapporteur', 'Two charged balloons hanging from the same nail, in front of a protractor'],
      curseurs: { m: { nom: ['Masse d’un ballon', 'Mass of one balloon'], min: 1.5, max: 5, pas: .5, val: 2.5, u: 'g' }, l: { nom: ['Du clou au centre du ballon', 'From the nail to the centre of the balloon'], min: 40, max: 80, pas: 5, val: 50, u: 'cm' } },
      boutons: { neuf: [['Autre paire de ballons', 'Another pair of balloons'], S => { k = (k + 1) % C.length; R.vide(); dire(S); }] }, etat: { th: 5, w: 0 }, toujours: 1, change: S => { R.vide(); dire(S); }, langue: S => dire(S),
      dessin: (d, S) => {
        const v = d.v, but = Math.round(angle(S, C[k])), N = [0, v ? 5.1 : 4.3], l = S.l / 100 * (v ? 8.6 : 8.6), z = v ? 2.1 : 2.2, a = S.th; S.w += (but - S.th) * .035 - S.w * .06; S.th += S.w; const P = v ? 3.1 : 3.4;
        d.plaque(0, N[1] + .22, v ? 9 : 12, .3, '#8a6a4a', 1, .06); d.g.save(); d.ligne(Array.from({ length: 61 }, (_, i) => Ph.pol(N[0], N[1], P, 180 + i * 3)).concat([[N[0] + P, N[1]]]), '#c9b27a', .06, 1, { ferme: 1, plein: 'rgba(255,240,200,.75)' }); d.g.restore();
        for (let i = -80; i <= 80; i += 5) { const g = i % 10 === 0; d.ligne([Ph.pol(...N, P, 270 + i), Ph.pol(...N, P - (g ? .34 : .2), 270 + i)], '#7a6430', g ? .05 : .035, 1); if (g && Math.abs(i) <= 80 && i % 20 === 0) { const p = Ph.pol(...N, P - .68, 270 + i); Dc.mot(String(Math.abs(i)), p[0], p[1], v ? .36 : .36, 1, { c: '#7a6430' }); } }
        d.ligne([N, [N[0], N[1] - P - .5]], GREY, .045, 1, { tirets: 1 }); const h = Math.max(a, Math.asin(Math.min(1, z * .44 / l)) * 180 / Math.PI), A = Ph.rad(h); [-1, 1].forEach(s => { const x = s * l * Math.sin(A), y = N[1] - l * Math.cos(A), q = (l - z * .56) / l; d.ligne([N, [x * q, N[1] - l * q * Math.cos(A)]], '#3d3a52', .06, 1); Cp.ballon(x, y, z, { rot: 180 + s * h, q: -1, n: 7, large: 300, a: 90, z: .18, fil: 0, c: ['#e2557a', '#3f8fe0', '#e9a21a', '#53b07a', '#8a63d8', '#e06a3a', '#2fa6a0', '#d05fb0'][k] }); }); d.ball_(N, .13, '#4a4660', 1);
        const X = Ph.pol(...N, P, 270 + a), Z = v ? 5.2 : 6, lx = v ? 0 : 6.2, ly = v ? -3.6 : -1.6, R0 = v ? 2.05 : 2.35, vers = p => [(p[0] - X[0]) * Z, (p[1] - X[1]) * Z];
        d.loupe(X, lx, ly, R0, 1, () => { d.ligne(Array.from({ length: 41 }, (_, i) => vers(Ph.pol(...N, P, 270 + a - 24 + i * 1.2))).concat(Array.from({ length: 41 }, (_, i) => vers(Ph.pol(...N, P - 1.2, 270 + a + 24 - i * 1.2)))), '#c9b27a', .06, 1, { ferme: 1, plein: '#fff0c8' }); const c = Math.round(a); for (let i = c - 11; i <= c + 11; i++) { const g = i % 10 === 0 ? .21 : i % 5 === 0 ? .15 : .09; d.ligne([vers(Ph.pol(...N, P, 270 + i)), vers(Ph.pol(...N, P - g, 270 + i))], '#5c4c22', g > .1 ? .08 : .05, 1); if (i % 5 === 0) { const p = vers(Ph.pol(...N, P - .255, 270 + i)); Dc.mot(i + '°', p[0] + (Math.abs(i - a) < 1.6 ? (i > a - .3 ? .62 : -.62) : 0), p[1], v ? .5 : .52, 1, { c: '#5c4c22' }); } } d.ligne([vers(Ph.pol(...N, P - 1.2, 270 + a)), vers(Ph.pol(...N, P + 1, 270 + a))], '#3d3a52', .1, 1); }, { bg: '#eef3fd' });
      }
    });
    function dire(S) { const b = bons ? [` Charges trouvées : ${bons}.`, ` Charges found: ${bons}.`] : ['', '']; S.dit('Lis dans la loupe l’angle entre le fil et la verticale, au degré près.' + b[0], 'Read in the magnifying glass the angle between the string and the vertical, to the nearest degree.' + b[1]); }
    let compte = -1;
    const R = Dc.reponse(root, ['Charge d’un ballon : q =', 'Charge of one balloon: q ='], ['µC', 'µC'], () => vraie(S).q, .045, () => {
      if (compte !== k) { compte = k; bons++; } const w = vraie(S), a = Math.round(w.a * 180 / Math.PI), t = (x, n, e) => { const s = x.toFixed(n); return e ? s : s.replace('.', ','); }, L_ = e => `θ = ${a}°. F = mg tan θ = ${t(w.f * 1000, 1, e)} mN. r = 2L sin θ = ${t(w.r, 3, e)} m. q = r√(F ÷ k) = ${t(w.q, 2, e)} µC.`; return [L_(0), L_(1)]; },
      ['F = mg tan θ, puis r = 2L sin θ, puis q = r√(F ÷ k). Attention aux grammes et aux centimètres.', 'F = mg tan θ, then r = 2L sin θ, then q = r√(F ÷ k). Watch the grams and centimetres.']);
    dire(S);
  }
};
