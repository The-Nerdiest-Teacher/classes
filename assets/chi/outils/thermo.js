/* The drawing tools of strand D of SCH4U (energy changes and rates of reaction). Loaded with outils: 'thermo' in lecon.js, after chimie.js.
   lab, vu and scn are short names used by every film of the strand. Everything else is in Th. */

/* a label: lab('ΔH = −890 kJ', x, y, opacity, plate, size) */
const lab = (s, x, y, al = 1, bg, size = .5, o = {}) => D.pill(s, x, y, { al, size, bg, ...o });
const vu = (t, a, b, d = .4) => seg(t, a, a + d) * (b == null ? 1 : 1 - seg(t, b - .35, b));          // appears at a, has gone at b
const scn = (t, a, b) => seg(t, a - .1, a + .45) * (b == null ? 1 : 1 - seg(t, b - .35, b + .05));     // a part of a step: from a to b

const Th = {
  EXO: '#d8483c', ENDO: '#2563d9', PROD: '#12884f', REAC: '#7a4fd6', AMBRE: '#ffe08a', BRUME: '#cfe6ff', ROSE: '#ffd0ca',
  R: .008314,                                                                                         // kJ/(mol·K)
  nb: (v, d = 1) => Ch.nombre(v, d),
  mille: (v, d = 0) => { const [a, b] = Math.abs(v).toFixed(d).split('.'); return (v < 0 && +Math.abs(v).toFixed(d) ? '−' : '') + a.replace(/\B(?=(\d{3})+$)/g, LG === 'en' ? ',' : a.length > 4 || LG !== 'en' ? '\u00a0' : '') + (b ? (LG === 'en' ? '.' : ',') + b : ''); },   // −2 400 or −2,400
  /* colour of water at a temperature: k from 0 (cold, blue) to 1 (hot, orange) */
  teinte: k => { k = cl(k); return k < .5 ? melange('#4a9bea', '#a9d4ef', k * 2) : melange('#a9d4ef', '#ff8a5c', k * 2 - 1); },

  /* ================= heat =================
     a wavy arrow of heat from a to b, that runs while t goes by. o.c, o.n = number of waves, o.h = how high, o.w = thickness, o.k = part already drawn */
  onde(a, b, t, al = 1, o = {}) {
    if (al < .01) return; const c = o.c || this.EXO, l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = o.n || Math.max(1, Math.round(l / 1.0)), h = o.h || .13, dx = (b[0] - a[0]) / l, dy = (b[1] - a[1]) / l, N = n * 16, k = o.k ?? 1, P = []; if (k <= .02) return;
    for (let i = 0; i <= N; i++) { const f = i / N * k, s = Math.sin(f * n * 6.2832 - t * 7) * h * Math.min(1, f * 6, (k - f) * 7); P.push([a[0] + dx * l * f - dy * s, a[1] + dy * l * f + dx * s]); } D.ligne(P, c, o.w || .10, al, { fleche: 1, tete: o.tete || .40 });
  },
  /* heat that leaves (s = 1) or enters (s = -1) a round place of radius r: n arrows around it */
  rayons(x, y, r, l, s, t, al = 1, o = {}) { const n = o.n || 8; for (let i = 0; i < n; i++) { const a = (o.a0 || 0) + i * 6.2832 / n, p = [x + Math.cos(a) * r, y + Math.sin(a) * r * (o.e || 1)], q = [x + Math.cos(a) * (r + l), y + Math.sin(a) * (r * (o.e || 1) + l)]; this.onde(s > 0 ? p : q, s > 0 ? q : p, t + i * .3, al, { c: s > 0 ? this.EXO : this.ENDO, ...o }); } },
  /* a white glare around a point, as burning magnesium */
  eclat(x, y, r, al = 1) { if (al < .01) return; const g = D.g, X = D.X(x), Y = D.Y(y), R = r * D.u, q = g.createRadialGradient(X, Y, 0, X, Y, R); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.18, 'rgba(255,255,240,.95)'); q.addColorStop(.5, 'rgba(255,240,170,.45)'); q.addColorStop(1, 'rgba(255,235,150,0)'); g.globalAlpha = al; g.fillStyle = q; g.fillRect(X - R, Y - R, 2 * R, 2 * R); g.globalAlpha = 1; },
  /* a closed box whose corners fit its outline */
  boite(x, y, w, h, al = 1, c = 'rgba(255,255,255,.6)', r = .32) { if (al < .01) return; const g = D.g; D.plaque(x, y, w, h, c, al, r); g.globalAlpha = al; g.strokeStyle = '#7f8dab'; g.lineWidth = Math.max(1, .045 * D.u); D.rr(D.X(x - w / 2), D.Y(y + h / 2), w * D.u, h * D.u, r * D.u); g.stroke(); g.globalAlpha = 1; },
  dansBoite(x, y, w, h, f, r = .32) { D.coupe(() => D.rr(D.X(x - w / 2), D.Y(y + h / 2), w * D.u, h * D.u, r * D.u), f); },
  /* a small screen with a number, as on a probe. (x, y) = middle */
  ecran(s, x, y, al = 1, size = .5, o = {}) { if (al < .01) return; const px = size * D.u, w = o.w || D.width(s, px, 700) / D.u + size * 1.1; D.plaque(x, y - .04, w + .16, size * 1.7 + .16, '#8a94aa', al, .16); D.plaque(x, y, w + .12, size * 1.7 + .12, '#e3e8f1', al, .15); D.plaque(x, y, w, size * 1.7, '#16302a', al, .1); D.big(s, x, y, size, al, { c: o.c || '#8df0b4', w: 700, note: false }); return w; },
  deg(v, d = 1) { return this.nb(v, d) + '\u00a0°C'; },

  /* ================= the cup calorimeter, cut open =================
     (x, y) = middle of its foot, h = height of the cup. o.T = temperature, o.Tmin and o.Tmax = ends of the thermometer, o.niveau (.62), o.couvercle (1), o.remue = t moves the stirrer, o.solide = 0 to 1 of a powder at the bottom,
     o.dans(P) draws in the water: P(a, b), a from -1 to 1, b from 0 to 1. o.ecran = 0 hides the number. Gives back { eau: [x, y] middle of the water, haut, paroi } */
  tasse(x, y, h, o = {}) {
    const al = o.al ?? 1, T = o.T ?? 21, a = o.Tmin ?? 10, b = o.Tmax ?? 40, g = D.g, e = .075 * h, W = q => (.31 + .10 * q) * h, nv = o.niveau ?? .62, S = { eau: [x, y + e + nv * h * .45], haut: y + h, paroi: W(.5) + e, surface: y + e + nv * (h - e) }; if (al < .01) return S;
    D.pic('ombre', x + .04 * h, y - .02 * h, W(0) * 3.1, al * .42, 0, .22);
    const X = v => D.X(v), Y = v => D.Y(v), trap = (d, y0, y1) => { const q0 = (y0 - y) / h, q1 = (y1 - y) / h; g.beginPath(); g.moveTo(X(x - W(q0) - d), Y(y0)); g.lineTo(X(x - W(q1) - d), Y(y1)); g.lineTo(X(x + W(q1) + d), Y(y1)); g.lineTo(X(x + W(q0) + d), Y(y0)); g.closePath(); };
    g.globalAlpha = al; g.fillStyle = '#fbfcfe'; g.strokeStyle = '#aab3c6'; g.lineWidth = Math.max(1, .03 * D.u); trap(e, y, y + h); g.fill(); g.stroke();
    g.save(); trap(e, y, y + h); g.clip(); for (let i = 0; i < 130; i++) { g.globalAlpha = al * .55; g.fillStyle = i % 2 ? '#dfe4ee' : '#eef1f7'; g.beginPath(); g.arc(X(x + (hasard(i + 3) - .5) * h * 1.02), Y(y + hasard(i + 91) * h), (.012 + .014 * hasard(i)) * h * D.u, 0, 7); g.fill(); } g.restore();
    g.globalAlpha = al; g.fillStyle = '#edf2fb'; trap(-.0, y + e, y + h); g.fill();                                                  // the inside
    const c = o.couleur || this.teinte((T - a) / (b - a)); g.globalAlpha = al * .8; g.fillStyle = c; trap(0, y + e, S.surface); g.fill(); g.globalAlpha = al * .5; g.fillStyle = '#fff'; g.fillRect(X(x - W(nv)), Y(S.surface), 2 * W(nv) * D.u, Math.max(1.5, .025 * h * D.u)); g.globalAlpha = 1;
    const P = (u, v) => [x + u * W(nv * v) * .93, y + e + v * (S.surface - y - e)]; if (o.dans) { g.save(); trap(0, y + e, y + h); g.clip(); o.dans(P, W(.3)); g.restore(); g.globalAlpha = 1; }
    if (o.solide > .01) { const k = o.solide, w = W(.05) * .85; for (let i = 0; i < 26; i++) { const u = hasard(i + 5) * 2 - 1, v = hasard(i + 31) * (1 - Math.abs(u)) * .16 * h; D.plaque(x + u * w * .8, y + e + .03 * h + v, .05 * h * k, .05 * h * k, i % 3 ? '#ffffff' : '#e6eaf4', al, .01 * h); } }
    if (o.remue != null) { const v = .10 * h * Math.sin(o.remue * 3.2), xx = x - W(.4) * .45, yy = y + .26 * h + v; D.ligne([[xx, yy], [xx, y + 1.22 * h + v]], '#7f8aa3', .03 * h, al); D.ligne([[xx - .16 * h, yy], [xx + .16 * h, yy]], '#7f8aa3', .035 * h, al); D.ligne([[xx - .06 * h, y + 1.22 * h + v], [xx + .06 * h, y + 1.22 * h + v]], '#3e4660', .05 * h, al); }
    const m = o.couvercle ?? 1; if (m > .01) { const yy = y + h + .03 * h + (1 - m) * .7 * h; D.plaque(x, yy, 2 * W(1) + 2.8 * e, .085 * h, '#ffffff', al * cl(m * 2), .03 * h); D.cadreFin(x, yy, 2 * W(1) + 2.8 * e, .085 * h, al * cl(m * 2), '#aab3c6', .03); }
    Ch.thermometre(x + W(.4) * .42, y + .24 * h, 1.12 * h, (T - a) / (b - a), { al, w: .045 });
    if (o.ecran !== 0) this.ecran(this.deg(T, o.dec ?? 1), x + (o.ex ?? 0), y + h * 1.33 + (o.ey || 0) + (o.remue != null && o.ex == null ? .12 * h : 0), al, o.taille || .15 * h); return S;
  },

  /* ================= energy levels =================
     const N = Th.niveaux({ x, y, w, h, min: -500, max: 100 }): (x, y) = middle. N.axe(al, name), N.palier(energy, u0, u1, label, colour, al, o): a shelf from u0 to u1 (0 to 1 across), o.dessous = label under it, o.k = part drawn.
     N.fleche(u, e0, e1, label, k, al, o): the arrow of a change, from e0 to e1. N.X(u), N.Y(e) */
  niveaux(o) {
    const X = u => o.x + (u - .5) * o.w, Y = e => o.y - o.h / 2 + (e - o.min) / (o.max - o.min) * o.h;
    return { X, Y,
      axe(al = 1, nom = LG === 'en' ? 'Enthalpy' : 'Enthalpie') { D.arrow(X(0), Y(o.min), X(0), Y(o.max) + .1, al, INK, .08); if (nom) D.big(nom, X(0) - .1, Y(o.max) + .55, .42, al, { al: 'left', w: 650, min: D.min }); },
      palier(e, u0, u1, s, c = INK, al = 1, q = {}) { if (al < .01) return; const k = q.k ?? 1; D.ligne([[X(u0), Y(e)], [L(X(u0), X(u1), k), Y(e)]], c, q.w || .13, al); if (s) { const z = q.size || .48, n = String(s).split('|').length; const px = Math.max(D.min, z * D.u) / D.u; D.big(s, X((u0 + u1) / 2) + (q.dx || 0), Y(e) + (q.dessous ? -1 : 1) * (.24 + px * (.05 + .6 * n)), z, al * seg(k, .4, 1), { w: 650, min: D.min, c: q.tc }); } },
      pointille(e, u0, u1, al = 1, c = GREY) { D.ligne([[X(u0), Y(e)], [X(u1), Y(e)]], c, .05, al, { tirets: 1 }); },
      fleche(u, e0, e1, s, k = 1, al = 1, q = {}) { if (al < .01 || k <= 0) return; const c = q.c || (e1 < e0 ? Th.EXO : Th.ENDO), y0 = Y(e0) + (e1 < e0 ? -.12 : .12), y1 = Y(e1) + (e1 < e0 ? .20 : -.20); D.ligne([[X(u), y0], [X(u), L(y0, y1, k)]], c, q.w || .16, al, { fleche: 1, tete: q.tete || .5 }); if (s) { const z = q.size || .46, px = Math.max(D.min, z * D.u), l = Math.max(...String(s).split('|').map(w => D.width(w, px, 650))) / D.u + px * 1.44 / D.u, v = q.cote || 1; lab(s, X(u) + v * (l / 2 + .26) + (q.dx || 0), (Y(e0) + Y(e1)) / 2 + (q.dy || 0), al * seg(k, .5, 1), q.bg || '#ffffff', z); } } };
  },

  /* ================= a gas that collides =================
     const G = Th.gaz({ w, h, T: 300, v: 2.2, sortes: [{ n: 12, r: .28, m: 1, d: [['O', 0, 0, .28]] }, ...], reagit: (a, b, e) => [new kind of a, new kind of b] or null, graine: 3 })
     A real simulation, flat: balls that bounce on the walls and on each other. e = energy of the shock along the line of the two centres, in multiples of kT at 300 K. v = usual speed (units per second) of m = 1 at 300 K.
     G.pas(dt) goes on (in an activity). G.film(seconds) records everything in advance, then G.voir(t) = [{ x, y, a, s, e }] (kind s, angle a, energy e), G.compte(t, s) = how many of the kind s, G.chocs = [{ t, x, y, e, oui }] */
  gaz(o) {
    let n_ = (o.graine || 1) * 977; const al = () => hasard(n_++), gauss = () => Math.sqrt(-2 * Math.log(al() + 1e-9)) * Math.cos(6.2832 * al()), w = o.w, h = o.h, S = o.sortes, P = [], V0 = (o.v || 2.2) / 1.2533;
    const G = { P, S, T: o.T || 300, t: 0, chocs: [], nchocs: 0, reagit: o.reagit, w, h, garde: true };
    G.ajoute = (s, n = 1) => { for (let i = 0; i < n; i++) { const q = S[s], v = V0 * Math.sqrt(G.T / 300 / q.m); let x, y, k = 0; do { x = (al() - .5) * (w - 2 * q.r); y = (al() - .5) * (h - 2 * q.r); } while (k++ < 200 && P.some(p => Math.hypot(p.x - x, p.y - y) < S[p.s].r + q.r + .02)); P.push({ x, y, vx: gauss() * v, vy: gauss() * v, s, a: al() * 6.28, va: (al() - .5) * 5, id: P.length }); } };
    G.enleve = (s, n = 1) => { for (let i = P.length - 1; i >= 0 && n > 0; i--) if (P[i].s === s) { P.splice(i, 1); n--; } };
    G.nb = s => P.reduce((a, p) => a + (p.s === s), 0); G.energie = p => S[p.s].m * (p.vx ** 2 + p.vy ** 2) / 2 / V0 ** 2;       // in kT at 300 K; the mean is T/300
    S.forEach((q, s) => G.ajoute(s, q.n));
    G.un = dt => {
      G.t += dt; for (const p of P) { const r = S[p.s].r; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt; if (p.x < r - G.w / 2) { p.x = r - G.w / 2; p.vx = Math.abs(p.vx); } if (p.x > G.w / 2 - r) { p.x = G.w / 2 - r; p.vx = -Math.abs(p.vx); } if (p.y < r - G.h / 2) { p.y = r - G.h / 2; p.vy = Math.abs(p.vy); } if (p.y > G.h / 2 - r) { p.y = G.h / 2 - r; p.vy = -Math.abs(p.vy); } }
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
        const p = P[i], q = P[j], dx = q.x - p.x, dy = q.y - p.y, R = S[p.s].r + S[q.s].r; if (Math.abs(dx) > R || Math.abs(dy) > R) continue; const d = Math.hypot(dx, dy) || .001; if (d > R) continue; const nx = dx / d, ny = dy / d, vn = (p.vx - q.vx) * nx + (p.vy - q.vy) * ny, mp = S[p.s].m, mq = S[q.s].m;
        if (vn > 0) { const mu = mp * mq / (mp + mq), e = mu * vn * vn / 2 / V0 ** 2, I = 2 * mu * vn; p.vx -= I / mp * nx; p.vy -= I / mp * ny; q.vx += I / mq * nx; q.vy += I / mq * ny; G.nchocs++; const r = G.reagit && G.reagit(p.s, q.s, e, G, al); if (r) { p.s = r[0]; q.s = r[1]; } if (o.memoire !== 0) { G.chocs.push({ t: G.t, x: (p.x + q.x) / 2, y: (p.y + q.y) / 2, e, oui: !!r }); if (!G.enregistre && G.chocs.length > 60) G.chocs.shift(); } }
        const k = (R - d) / 2; p.x -= nx * k; p.y -= ny * k; q.x += nx * k; q.y += ny * k;
      }
      if (G.garde && P.length) { let E = 0; for (const p of P) E += G.energie(p); const f = Math.sqrt(L(1, G.T / 300 / (E / P.length || 1), Math.min(1, dt * (o.couple || 2)))); for (const p of P) { p.vx *= f; p.vy *= f; } }
    };
    G.pas = dt => { const n = Math.max(1, Math.ceil(dt / .012)); for (let i = 0; i < n; i++) G.un(dt / n); };
    G.film = (T, avant) => { G.enregistre = true; const F = G.F = [], dt = 1 / 24; for (let k = 0; k * dt <= T + .1; k++) { if (avant) avant(G, k * dt); F.push(P.map(p => [p.x, p.y, p.a, p.s, G.energie(p)])); G.pas(dt); } return G; };
    G.voir = t => { const F = G.F, k = cl(t * 24, 0, F.length - 1.001), i = Math.floor(k), f = k - i, A = F[i], B = F[Math.min(F.length - 1, i + 1)]; return A.map((p, j) => { const q = B[j] || p; return { x: L(p[0], q[0], f), y: L(p[1], q[1], f), a: L(p[2], q[2], f), s: p[3], e: p[4], id: j }; }); };
    G.compte = (t, s) => { const F = G.F[Math.floor(cl(t * 24, 0, G.F.length - 1))]; return F.reduce((a, p) => a + (p[3] === s), 0); };
    return G;
  },
  /* one molecule of a gas: d = [[atom or colour, x, y, r], ...] */
  grain(d, x, y, a = 0, al = 1, z = 1) { const c = Math.cos(a) * z, s = Math.sin(a) * z; for (const [n, dx, dy, r] of d) D.ball(n, x + dx * c - dy * s, y + dx * s + dy * c, r * z, al, ''); },
  /* the whole gas in its box at (x, y). o.t (recorded film) or the present state; o.trace = tails; o.eclairs = flashes of the shocks: 'oui' = only those that react, 'tous' = all; o.chaud = colour by energy from 0 to this energy; o.boite = 0 without the box */
  montre(G, x, y, al = 1, o = {}) {
    if (al < .01) return; const T = o.t ?? G.t, Q = o.t != null ? G.voir(o.t) : G.P; if (o.boite !== 0) this.boite(x, y, G.w, G.h, al);
    if (o.trace && o.t != null) for (const [d, a] of [[.12, .10], [.06, .2]]) for (const p of G.voir(Math.max(0, o.t - d))) D.ball_([x + p.x, y + p.y], G.S[p.s].r * .8, G.S[p.s].c || '#8a94aa', al * a);
    for (const p of Q) { const s = G.S[p.s], a = al * (o.voile ? o.voile(p) : 1); if (o.chaud) { const e = o.t != null ? p.e : G.energie(p); D.ball_([x + p.x, y + p.y], s.r * 1.12, this.feu(e / o.chaud), a * .55); } this.grain(s.d, x + p.x, y + p.y, p.a, a); }
    if (o.eclairs) for (const c of G.chocs) { const u = (T - c.t) / .5; if (u < 0 || u > 1 || (o.eclairs === 'oui' && !c.oui)) continue; if (c.oui) D.land(x + c.x, y + c.y, .08 + u * .9, GOLD, .75 * (o.ze || 1)); else D.ring(x + c.x, y + c.y, .16 + .25 * u, al * (1 - u) * .6, '#8a94aa', .05); }
  },
  feu: k => { k = cl(k); return k < .5 ? melange('#3f8fe8', '#ffc94d', k * 2) : melange('#ffc94d', '#e2341d', k * 2 - 1); },

  /* NO₂ + CO → NO + CO₂ seen up close, flat, one collision. tau = seconds from the contact. o.v = speed, o.sens = 1 (C towards the O) or -1 (CO turned the wrong way), o.ok = it works, o.pause = seconds spent together, o.loin = how far apart they wait,
     o.x, o.y, o.z = place and scale, o.al, o.lettres. Gives back { c: place of the shock, k: 0 to 1, how much the atom has changed partner } */
  rencontre(tau, o) {
    const al = o.al ?? 1, z = o.z || 1, p = o.pause ?? .5, x = o.x || 0, y = o.y || 0, S = { c: [x, y] }, ap = tau > 0, u = Math.max(0, Math.abs(tau) - p / 2), lo = o.loin || (D.v ? 4.2 : 7), s = lo * Math.tanh(o.v * u / lo), k = o.ok ? cl(.5 + tau / Math.max(.01, p)) : 0; S.k = k; if (al < .01) return S;
    const sens = o.sens ?? 1, tr = o.ok ? 0 : ap ? 2.6 * Math.tanh(u * (o.tour ?? 1.4) / 2.6) : 0, r = .52 * z, A = [], serre = Math.exp(-s * 2.2) * (o.v > 0 ? 1 : 0), W = q => [x + q[0] * z, y + q[1] * z], rot = (P, c, a) => P.map(([n, X, Y, i]) => { const X_ = X - c[0], Y_ = Y - c[1]; return [n, c[0] + X_ * Math.cos(a) - Y_ * Math.sin(a), c[1] + X_ * Math.sin(a) + Y_ * Math.cos(a), i]; });
    /* before the contact: Oa–C on the left, O1–N–O2 on the right */
    const g = -1.32 - s / 2, d = .02 + s / 2; let CO = sens > 0 ? [['C', g, 0, 1], ['O', g - 1.12, 0, 0]] : [['O', g, 0, 0], ['C', g - 1.12, 0, 1]], NO2 = [['O', d, 0, 2], ['N', d + 1.16, .28, 3], ['O', d + 2.2, -.24, 4]];
    if (o.ok && k > 0) { const e = -s / 2, f = s / 2; CO = [['O', -2.44 + .02 * k + e, 0, 0], ['C', -1.32 + .02 * k + e, 0, 1]]; const O1 = ['O', L(.02, -.18, k) + (ap ? e : f), 0, 2]; NO2 = [O1, ['N', 1.18 + .16 * k + f, .28, 3], ['O', 2.22 + .16 * k + f, -.24, 4]]; }
    if (tr) { const q = CO.reduce((a, b) => [a[0] + b[1] / 2, a[1] + b[2] / 2], [0, 0]), w = [NO2[1][1], 0]; CO = rot(CO, q, tr * .8); NO2 = rot(NO2, w, -tr * .6); }
    const at = {}; for (const a of [...CO, ...NO2]) at[a[3]] = W([a[1], a[2]]); const li = (i, j, n, a, tir) => { if (a < .02) return; const P = at[i], Q = at[j], l = Math.hypot(Q[0] - P[0], Q[1] - P[1]) || 1, e = [(Q[0] - P[0]) / l, (Q[1] - P[1]) / l], b = [P[0] + e[0] * r * .8, P[1] + e[1] * r * .8], c = [Q[0] - e[0] * r * .8, Q[1] - e[1] * r * .8]; if (tir) D.ligne([b, c], '#b98900', .12 * z, al * a, { tirets: 1 }); else Ch.liaison(b, c, n, al * a, .2 * z); };
    for (const i of [0, 1, 2, 3, 4]) D.shade(at[i][0], at[i][1], r, al); li(0, 1, k > .5 ? 2 : 3, 1); li(3, 4, 2, 1); const pont = o.ok ? cl(1 - Math.abs(k - .5) * 2.4) : 0; li(2, 3, 1, o.ok ? cl(1 - k * 2.4) : 1); li(1, 2, 2, o.ok ? cl(k * 2.4 - 1.4) : 0); li(2, 3, 1, pont, 1); li(1, 2, 1, pont, 1);
    for (const i of [0, 1, 2, 3, 4]) { const n = i === 1 ? 'C' : i === 3 ? 'N' : 'O'; D.ball(n, at[i][0], at[i][1], r * (n === 'O' ? .94 : 1), al, o.lettres === false ? '' : n, { ts: 1.0, tc: lisible(ATOMES[n]) }); } S.at = at; return S;
  },
  /* the same molecules, small, for Th.gaz: 0 CO, 1 NO₂, 2 CO₂, 3 NO. z = scale */
  COURANT: z => [{ r: .40 * z, m: 1, d: [['C', -.19 * z, 0, .25 * z], ['O', .19 * z, 0, .24 * z]] }, { r: .50 * z, m: 1.6, d: [['O', -.33 * z, -.10 * z, .23 * z], ['O', .33 * z, -.10 * z, .23 * z], ['N', 0, .08 * z, .25 * z]] }, { r: .52 * z, m: 1.6, d: [['O', -.38 * z, 0, .23 * z], ['O', .38 * z, 0, .23 * z], ['C', 0, 0, .25 * z]] }, { r: .40 * z, m: 1.05, d: [['N', -.19 * z, 0, .25 * z], ['O', .19 * z, 0, .24 * z]] }],

  /* ================= energies of the molecules =================
     share of the molecules around the energy E (kJ/mol) at T (kelvins), and share above Ea */
  mb(E, T) { const k = this.R * T; return E <= 0 ? 0 : 2 / Math.sqrt(Math.PI) * k ** -1.5 * Math.sqrt(E) * Math.exp(-E / k); },
  part(Ea, T) { const x = Ea / (this.R * T), s = Math.sqrt(x), u = 1 / (1 + .3275911 * s), er = u * (.254829592 + u * (-.284496736 + u * (1.421413741 + u * (-1.453152027 + u * 1.061405429)))); return er * Math.exp(-x) + 2 / Math.sqrt(Math.PI) * s * Math.exp(-x); },
  /* fills under a curve of a graph G, from the value a to the value b */
  aire(G, f, a, b, c, al = 1) { if (b <= a || al < .01) return; const P = [G.P(a, 0)]; for (let i = 0; i <= 50; i++) { const e = L(a, b, i / 50); P.push(G.P(e, f(e))); } P.push(G.P(b, 0)); D.ligne(P, c, 0, al, { ferme: 1, plein: c }); },

  /* a nucleus made of N balls, seen from the front: red protons, grey neutrons. p = share of protons. o.vers = [[x, y, share, r], ...] and o.k: it splits into these pieces (share of the balls) */
  noyau(x, y, r, N, al = 1, o = {}) {
    if (al < .01) return; const p = o.p || .4, e = o.t || 0, B = []; const place = (i, n, R) => { const q = Math.sqrt((i + .5) / n), a = i * 2.39996; return [Math.cos(a) * q * R, Math.sin(a) * q * R, Math.sqrt(1 - q * q)]; };
    const A = Array.from({ length: N }, (_, i) => [...place(i, N, r), i]), u = r * Math.min(.42, 1.35 / Math.sqrt(N)) * (o.gros || 1); let k = o.k || 0;
    if (o.vers) { const S = [...A].sort((a, b) => a[0] - b[0]); let d = 0; o.vers.forEach(([vx, vy, part, vr], j) => { const n = j === o.vers.length - 1 ? N - d : Math.round(part * N), G = S.slice(d, d + n); d += n; G.forEach((b, i) => { const q = place(i, n, vr || r * Math.sqrt(part)); B.push([L(x + b[0], vx + q[0], k), L(y + b[1], vy + q[1], k), L(b[2], q[2], k), b[3]]); }); }); } else for (const b of A) B.push([x + b[0], y + b[1], b[2], b[3]]);
    B.sort((a, b) => a[2] - b[2]); D.pic('ombre', x + .05, y - r * .3, r * 3.1, al * .3 * (1 - k)); for (const [a, b, z, i] of B) { const w = r * .035 * (o.agite ?? 1); D.ball(hasard(i + 17) < p ? '#e2473a' : '#8fa0c4', a + w * Math.sin(e * 9 + i * 2.1), b + w * Math.cos(e * 8 + i * 1.7), u * (.86 + .14 * z), al); }
  },
  /* one or several neutrons: a grey ball with an n */
  neutron(x, y, al = 1, r = .26) { D.ball('#8fa0c4', x, y, r, al, 'n', { tc: '#1b1633' }); },

  /* ================= apparatus ================= */
  /* a bomb calorimeter, cut open: (x, y) = middle of its foot, h = height of the tank. o.T, o.Tmin, o.Tmax, o.feu = 0 to 1 (the sample burns), o.t = the stirrer turns, o.oxy = 0 to 1 of the dots of oxygen, o.ecran = 0 hides the number */
  bombe(x, y, h, o = {}) {
    const al = o.al ?? 1, T = o.T ?? 24, a = o.Tmin ?? 15, b = o.Tmax ?? 45, w = 1.24 * h, bx = x - .06 * h, by = y + .40 * h, bw = .50 * h, bh = .54 * h, e = .055 * h, k = (T - a) / (b - a), S = { bombe: [bx, by], coupelle: [bx, by - .06 * h], eau: [x - .5 * h, y + .3 * h], haut: y + h }; if (al < .01) return S;
    D.pic('ombre', x + .04 * h, y - .02 * h, w * 1.35, al * .42, 0, .2); D.plaque(x, y + h * .48, w, h * .96, '#f4f6fb', al, .115 * h); D.cadreFin(x, y + h * .48, w, h * .96, al, '#aab3c6'); D.plaque(x, y + .45 * h, w * .9, h * .80, '#edf2fb', al, .04 * h); D.plaque(x, y + .42 * h, w * .9, h * .74, this.teinte(k), al * .75, .04 * h);
    D.plaque(bx, by, bw, bh, '#6f7b92', al, .07 * h); D.plaque(bx - bw * .06, by, bw * .86, bh * .97, '#8995ac', al, .06 * h); D.plaque(bx, by - e * .15, bw - 2 * e, bh - 2.2 * e, '#eef2fa', al, .04 * h); D.plaque(bx, by + bh / 2 + .02 * h, bw * 1.10, .085 * h, '#56617a', al, .02 * h);
    if (o.oxy > .01) for (let i = 0; i < 12; i++) { const q = Ch.errer(i, (o.t || 0) * 2.2, .035 * h), A = hasard(i) * 6 + (o.t || 0) * (i % 2 ? 1 : -1), X_ = bx + (i % 4 - 1.5) * .088 * h + (Math.floor(i / 4) % 2 ? .02 : -.02) * h + q[0], Y_ = by + (Math.floor(i / 4) - .35) * .085 * h + q[1]; for (const s of [-1, 1]) D.ball('O', X_ + s * Math.cos(A) * .017 * h, Y_ + s * Math.sin(A) * .017 * h, .020 * h, al * o.oxy, ''); }
    for (const s of [-1, 1]) { D.ligne([[bx + s * .10 * h, y + 1.14 * h], [bx + s * .10 * h, by - .04 * h], [bx + s * .035 * h, by - .06 * h]], s < 0 ? '#c2420e' : '#3e4660', .018 * h, al); }
    D.ligne([[bx - .11 * h, by - .10 * h], [bx - .08 * h, by - .15 * h], [bx + .08 * h, by - .15 * h], [bx + .11 * h, by - .10 * h]], '#3e4660', .025 * h, al); const f = o.feu || 0; if (f < .98) for (let i = 0; i < 9; i++) D.plaque(bx + (hasard(i + 3) - .5) * .12 * h, by - .125 * h + hasard(i + 20) * .035 * h, .032 * h, .032 * h, o.c || '#ffffff', al * (1 - f), .008 * h);
    if (o.flamme > .01) { D.pic('halo', bx, by - .02 * h, bw * 1.7, al * o.flamme); Ch.flamme(bx, by - .13 * h, .25 * h, o.t || 0, al * o.flamme); }
    const sx = x + .44 * h, v = .05 * h * Math.sin((o.t || 0) * 3); D.ligne([[sx, y + .22 * h + v], [sx, y + 1.10 * h + v]], '#7f8aa3', .028 * h, al); D.ligne([[sx - .07 * h, y + .22 * h + v], [sx + .07 * h, y + .22 * h + v]], '#7f8aa3', .035 * h, al); D.plaque(x, y + .985 * h, w * 1.04, .06 * h, '#dfe5f0', al, .02 * h); D.cadreFin(x, y + .985 * h, w * 1.04, .06 * h, al, '#aab3c6', .03);
    Ch.thermometre(x - .46 * h, y + .20 * h, 1.06 * h, k, { al, w: .04 }); if (o.ecran !== 0) this.ecran(this.deg(T, 1), x - .46 * h + (o.ex || 0), y + 1.38 * h + (o.ey || 0), al, o.taille || .12 * h); return S;
  },
  /* a gas syringe lying down: (x, y) = its mouth on the left, l = length of the barrel, k = 0 to 1 of the piston, max = its volume in mL */
  seringue(x, y, l, k, al = 1, o = {}) {
    if (al < .01) return; const w = o.w || .2 * l, p = x + .06 * l + k * l * .86; D.plaque(x - .05 * l, y, .12 * l, w * .26, '#c4ccdb', al, .03); D.plaque(x + l / 2, y, l, w, 'rgba(255,255,255,.6)', al, .08 * l); if (k > .004) D.plaque((x + .03 * l + p) / 2, y, p - x - .03 * l, w * .84, o.c || 'rgba(190,220,255,.75)', al, .05 * l);
    D.plaque(p + .025 * l, y, .05 * l, w * .86, '#4c5568', al, .015 * l); D.plaque(p + .05 * l + (l * .5), y, l, w * .28, '#dfe4ee', al, .02 * l); D.cadreFin(p + .05 * l + l * .5, y, l, w * .28, al * .7); D.plaque(p + .05 * l + l, y, .045 * l, w * 1.05, '#aeb7c9', al, .02 * l); D.cadreFin(x + l / 2, y, l, w, al);
    for (let i = 0; i <= 10; i++) { const u = x + .06 * l + i / 10 * l * .86; D.ligne([[u, y + w * .5], [u, y + w * (i % 5 ? .36 : .24)]], '#4c5568', .02, al); if (o.max && i % 5 === 0) D.big(String(Math.round(o.max * i / 10)), u, y + w * .5 + .26, .28, al, { w: 550, min: D.min * .8, note: false }); }
  },
  /* a stopwatch showing s seconds */
  chrono(x, y, r, s, al = 1, o = {}) { if (al < .01) return; D.pic('ombre', x + .05, y - r * .2, r * 3, al * .35); D.plaque(x, y + r * 1.16, r * .3, r * .3, '#8a94aa', al, .04); D.ball_([x, y], r * 1.08, '#8a94aa', al); D.ball_([x, y], r * .97, '#f7f9fd', al); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; D.ligne([[x + Math.sin(a) * r * .84, y + Math.cos(a) * r * .84], [x + Math.sin(a) * r * (i % 3 ? .76 : .7), y + Math.cos(a) * r * (i % 3 ? .76 : .7)]], '#5f6d8a', .03, al); } const m = (s % 60) / 60 * 6.2832; D.ligne([[x, y], [x + Math.sin(m) * r * .74, y + Math.cos(m) * r * .74]], '#d8322a', r * .06, al); D.ball_([x, y], r * .07, '#d8322a', al); if (o.texte !== 0) D.big(o.texte || Math.floor(s) + '\u00a0s', x, y - r * .42, r * .34, al, { w: 700, note: false }); },
  /* a pocket that warms or cools: k = 0 to 1 */
  compresse(x, y, w, chaud, k, t, al = 1) { if (al < .01) return; const c = melange('#cfd8ea', chaud ? '#ff7a45' : '#4a9bea', k), h = w * .62; D.pic('ombre', x + .05, y - h * .5, w * 1.5, al * .4, 0, .25); D.plaque(x, y, w, h, sombre(c, .12), al, w * .12); D.plaque(x, y + .02 * w, w * .95, h * .9, c, al, w * .11); D.plaque(x - w * .18, y + h * .2, w * .42, h * .14, 'rgba(255,255,255,.45)', al, w * .04); D.ligne([[x - w * .46, y + h * .40], [x + w * .46, y + h * .40]], sombre(c, .2), .03 * w, al, { tirets: 1 }); },

  /* ================= for activites.js =================
     const S = Th.labo(root): S.z = sliders (Ch.curseur(S.z, ...)), S.rang = buttons, S.c = canvas, S.dit(fr, en) = the sentence under it, S.bouton(fr, en, f), S.titre(fr, en), S.vide = everything in order */
  /* a number to find: Th.reponse(zone, ['ΔH', 'ΔH'], ['kJ/mol', 'kJ/mol'], () => 25.5, .05, () => [fr, en] = the working). Gives back { vide() } */
  reponse(zone, nom, unite, vrai, tol, explique, aide) {
    const f = el('form', 'compte'), z = el('input'), ok = bouton('', bi('Vérifier', 'Check')), p = el('p', 'dit'); let n = 0; z.type = 'text'; z.inputMode = 'decimal'; z.autocomplete = 'off'; nommer(z, nom[0], nom[1], ['aria-label']); ok.type = 'submit'; p.setAttribute('role', 'status'); f.append(el('span', '', deux(nom)), z, el('span', '', deux(unite)), ok); zone.append(f, p);
    f.onsubmit = e => { e.preventDefault(); const v = parseFloat(z.value.replace(/[\s\u00a0\u202f+]/g, '').replace(',', '.').replace('−', '-')), r = vrai(); if (!isFinite(v)) { p.className = 'dit grave'; p.innerHTML = bi('Écris un nombre.', 'Write a number.'); return; } if (Math.abs(v - r) <= Math.abs(r) * tol) { p.className = 'dit rien'; p.innerHTML = bi('Oui. ', 'Yes. ') + deux(explique()); return; }
      n++; p.className = 'dit grave'; p.innerHTML = Math.abs(v + r) <= Math.abs(r) * tol ? bi('La valeur est bonne, mais regarde le signe. ', 'The value is right, but look at the sign. ') : bi('Pas encore. ', 'Not yet. ') + (aide && n === 1 ? deux(aide()) : ''); if (n > 1) p.append(bouton('revoir clair', bi('Voir le calcul', 'See the working'), () => { p.className = 'dit'; p.innerHTML = deux(explique()); })); };
    return { vide() { n = 0; z.value = ''; p.innerHTML = ''; p.className = 'dit'; }, montre(b) { f.style.display = p.style.display = b ? '' : 'none'; } };
  },
  /* a line of a sum: s = equation, v = its value, written at o.vx (right side). o.barre = [[word, k], ...]: words crossed out, k = part of the line drawn. o.va = opacity of the value */
  ligne(s, v, x, y, z, al, o = {}) { if (al < .01) return; const lu = Ch.eq(s, x, y, z, al, { larg: o.larg || 9.6, c: o.c }); if (o.barre) for (const [m, k] of o.barre) if (lu[m] && k > 0) { const [a, b, w] = lu[m]; D.ligne([[a - w - .08, b - z * .32], [L(a - w - .08, a + w + .08, k), L(b - z * .32, b + z * .32, k)]], RED, z * .11, al); } if (v) D.big(v, o.vx, y - (o.dy || 0), z * (o.vz || 1), al * (o.va ?? 1), { c: o.vc || INK, al: 'right', w: 750 }); },
  labo(root, o = {}) {
    root.innerHTML = ''; const z = el('div', 'reglages'), rang = el('div', 'rang'), c = el('canvas'), p = el('p', 'effet'), but = el('p', 'commandes'); p.setAttribute('role', 'status'); c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Simulation'); let dernier = '';
    root.append(...(o.but ? [but] : []), ...(o.bas ? [c, z, rang, p] : [z, rang, c, p])); if (o.but) but.innerHTML = deux(o.but);
    return { z, rang, c, but, p, dit(fr, en) { const s = deux([fr, en]); if (s !== dernier) { dernier = s; p.innerHTML = s; } }, bouton(fr, en, f, k = '') { const b = bouton(k, bi(fr, en), f); rang.append(b); return b; } };
  }
};
