/* The drawing tools of the electrochemistry lessons (strand F): metal plates that wear away or grow, wires with electrons, meters, whole cells, scales of potentials.
   Loaded after chimie.js with  outils: 'electrochimie'.  Like D and Ch, everything works in units and depends on the time only. El draws on D: for another canvas, Ch.sur(d, () => { ... }).
   Colours used by every lesson of the strand: oxidation and anode = red (El.OX), reduction and cathode = blue (El.RE), electrons = yellow. */

Object.assign(ATOMES, { Zn: '#8c98b6', Cu: '#cc7440', 'Cu²⁺': '#2f86e0', Fe: '#7b8396', 'Fe²⁺': '#7fae5a', 'Fe³⁺': '#c98a2b', K: '#a35fd0', Mn: '#a46bd0', Cr: '#d98a1f', Pt: '#a9b1bd', Li: '#c266e0', Co: '#4866c8' });

const El = {
  OX: '#ffd0ca', RE: '#cddbff', OXF: '#c2262e', REF: '#1f55e0', E: '#ffe08a', VERT: '#c9efd9', EAU: '#cfe6ff', OR: '#ffe6b8',
  METAUX: { Zn: '#9aa6c0', Cu: '#cf7a45', Ag: '#c9d0dc', Fe: '#868e9f', Mg: '#bfc5cf', Al: '#c6ccd8', Pb: '#646c84', Pt: '#b7bec9', C: '#444957', Ni: '#a8ad9c', Au: '#e3b53c', Sn: '#b0b8c2', Cd: '#a5b0bd', Cr: '#b9c4d6', Inox: '#b4bccb' },
  /* colours of the solutions */
  SOL: { Zn: '#d5e4f4', Cu: '#3f97ec', Ag: '#e3e9f2', Fe: '#a9cf8e', Fe3: '#e2ab4a', Ni: '#6cc79a', Mg: '#dde8f3', Al: '#dfe7f1', H: '#dce8f6', Sel: '#cfe3f7', Mn: '#a02fb0', Cr: '#f08a24' },
  label(s, x, y, al = 1, bg, size = .48, o = {}) { D.pill(s, x, y, { al, size, bg, ...o }); },
  /* an oxidation number on its plate: red above zero, blue below, grey for zero. n = number or text. El.no(-2) = '−2' */
  no(n) { return typeof n === 'string' ? n : n > 0 ? '+' + n : n < 0 ? '−' + -n : '0'; },
  etiq(n, x, y, al = 1, size = .5, o = {}) { if (al < .02) return; D.pill(this.no(n), x, y, { al, size, bg: n === '?' ? '#ffe08a' : n > 0 ? '#ffb3aa' : n < 0 ? '#a9c2ff' : '#d5d9e4', w: 750, ...o }); },
  /* the picture of an activity that does not move: const d = El.toile(canvas, 18, 7, d => {...}, [11, 11]); d.peindre() draws it again. The last pair is the size on a phone */
  toile(c, w, h, f, tel) { const [a, b] = tel && matchMedia('(max-width:640px)').matches ? tel : [w, h]; c.style.aspectRatio = a + ' / ' + b; return toile(c, w, h, d => Ch.sur(d, () => f(d)), tel); },
  /* a card with a half-reaction on it: sorte = 'ox', 're' or '' */
  carte(eq, x, y, w, h, size, al = 1, o = {}) { if (al < .01) return {}; const c = o.sorte === 'ox' ? '#ffe9e6' : o.sorte === 're' ? '#e7eeff' : 'rgba(255,255,255,.94)'; D.plaque(x + .05, y - .08, w, h, 'rgba(27,22,51,.10)', al, .3); D.plaque(x, y, w, h, c, al, .3); return Ch.eq(eq, x, y, size, al, { larg: w - .7, ...o, c: { 'e⁻': '#a06800', ...(o.c || {}) } }); },

  /* ================= metal =================
     El.plaque('Zn', x, y, w, h, { ... }): (x, y) = middle of the foot, h upwards. o.niveau = part of the height under the liquid (0 to 1). o.ronge = 0 to 1: the part under the liquid wears away. o.depot = 0 to 1: grains of o.cd ('Cu' or a colour) grow on that part. o.nom = letters near the top */
  bruit(q, s = 0) { return .5 + .32 * Math.sin(q * 17 + s * 3.1) + .16 * Math.sin(q * 39 + s * 5.3) + .02 * Math.sin(q * 90 + s); },
  plaque(m, x, y, w, h, o = {}) {
    const al = o.al ?? 1, c = this.METAUX[m] || m, g = D.g, n = o.niveau ?? .7, r = o.ronge || 0, N = 56; if (al < .01) return;
    const trou = (q, s) => r <= 0 || q > n ? 0 : r * w * (.10 + .32 * this.bruit(q * 1.4, s)) * Math.min(1, (n - q) / (n * .10)), bas = u => r <= 0 ? 0 : r * h * n * (.05 + .22 * this.bruit(u * .8, 7)), ep = .11 * Math.min(1, w);
    const trace = (dx, dy) => { g.beginPath(); for (let i = 0; i <= N; i++) { const q = i / N, b = i ? 0 : bas(0); g[i ? 'lineTo' : 'moveTo'](D.X(x - w / 2 + trou(q, 1) + dx), D.Y(y + Math.max(q * h, bas(0)) + dy)); } for (let i = N; i >= 0; i--) { const q = i / N; g.lineTo(D.X(x + w / 2 - trou(q, 2) + dx), D.Y(y + Math.max(q * h, bas(1)) + dy)); } for (let i = 14; i >= 0; i--) { const u = i / 14, a = -w / 2 + trou(0, 1), b = w / 2 - trou(0, 2); g.lineTo(D.X(x + L(a, b, u) + dx), D.Y(y + bas(u) + dy)); } g.closePath(); };
    g.globalAlpha = al; g.fillStyle = sombre(c, .42); trace(ep, ep * .45); g.fill();
    const q = g.createLinearGradient(D.X(x - w / 2), D.Y(y + h), D.X(x + w / 2), D.Y(y)); q.addColorStop(0, clair(c, .42)); q.addColorStop(.26, clair(c, .12)); q.addColorStop(.42, clair(c, .55)); q.addColorStop(.52, clair(c, .16)); q.addColorStop(1, sombre(c, .20)); g.fillStyle = q; trace(0, 0); g.fill();
    g.save(); trace(0, 0); g.clip(); g.strokeStyle = sombre(c, .25); g.lineWidth = Math.max(.5, .014 * D.u); for (let i = 1; i < 9; i++) { g.globalAlpha = al * .10 * (.4 + hasard(i + 3)); const X = D.X(x - w / 2 + w * (i / 9 + .03 * hasard(i))); g.beginPath(); g.moveTo(X, D.Y(y)); g.lineTo(X, D.Y(y + h)); g.stroke(); }
    if (r > .02) { g.fillStyle = sombre(c, .35); for (let i = 0; i < 22; i++) { g.globalAlpha = al * .32 * r; g.beginPath(); g.ellipse(D.X(x + (hasard(i + 60) - .5) * w * .8), D.Y(y + hasard(i + 90) * n * h * .95), (.03 + .07 * hasard(i)) * w * D.u, (.03 + .06 * hasard(i + 8)) * w * D.u, 0, 0, 7); g.fill(); } } g.restore();
    g.globalAlpha = al * .7; g.strokeStyle = sombre(c, .45); g.lineWidth = Math.max(.7, .022 * D.u); trace(0, 0); g.stroke(); g.globalAlpha = 1;
    const d = o.depot || 0; if (d > .01) { const k = this.METAUX[o.cd] || o.cd || c, M = o.grains || 70; D.plaque(x, y + n * h * .48, w * 1.02, n * h * .99, k, al * Math.min(.85, d * 1.3), .06); for (let i = 0; i < M; i++) { const a = cl(d * 1.7 - hasard(i + 17) * .7); if (a <= 0) continue; const bord = i % 3, X = bord ? x + (bord === 1 ? -1 : 1) * w * (.49 + .06 * hasard(i)) : x + (hasard(i + 5) - .5) * w, Y = i % 9 === 0 ? y - .02 : y + (.01 + .95 * hasard(i + 31)) * n * h; D.ball(i % 2 ? k : clair(k, .14), X, Y, (.05 + .10 * hasard(i + 71)) * Math.min(1.25, w * 1.1) * a * (.6 + .6 * d), al); } }
    if (o.nom) D.big(o.nom, x, y + h * (o.nomY ?? .90), o.ts || Math.min(.5, w * .5), al, { c: lisible(c) === '#fff' ? '#fff' : INK, w: 750, note: false });
  },
  /* an upright cylinder: (x, y) = middle. Used for batteries, cans, tubes, pipes (turn it with D.tourne) */
  cyl(x, y, w, h, c, al = 1, o = {}) {
    if (al < .01 || h <= 0) return; const g = D.g, e = (o.e ?? .16) * w, X = D.X(x), a = w / 2 * D.u, q = g.createLinearGradient(X - a, 0, X + a, 0); q.addColorStop(0, sombre(c, .38)); q.addColorStop(.18, c); q.addColorStop(.34, clair(c, .55)); q.addColorStop(.48, clair(c, .10)); q.addColorStop(.8, sombre(c, .12)); q.addColorStop(1, sombre(c, .46));
    g.globalAlpha = al; g.fillStyle = q; g.beginPath(); g.ellipse(X, D.Y(y - h / 2), a, e * D.u, 0, 0, Math.PI); g.lineTo(X - a, D.Y(y + h / 2)); g.ellipse(X, D.Y(y + h / 2), a, e * D.u, 0, Math.PI, 2 * Math.PI); g.lineTo(X + a, D.Y(y - h / 2)); g.fill();
    if (o.haut !== false) { g.fillStyle = o.ch || clair(c, .30); g.beginPath(); g.ellipse(X, D.Y(y + h / 2), a, e * D.u, 0, 0, 7); g.fill(); g.globalAlpha = al * .5; g.strokeStyle = sombre(c, .4); g.lineWidth = Math.max(.6, .02 * D.u); g.stroke(); } g.globalAlpha = 1;
  },

  /* a plate dipped in a beaker: El.bain(x, y, h, { m: 'Zn', c0: colour before, c1: colour after, k: 0 to 1 how far the reaction has gone, cd: colour of the deposit, e: 0 to 1 the plate goes down, w }). (x, y) = foot of the beaker. o.nom = letters on the plate, o.gaz = 0 to 1 bubbles, with t */
  bain(x, y, h, o = {}) {
    const al = o.al ?? 1, k = o.k || 0, e = o.e ?? 1, w = o.w || h * .24, Y = y + .12 * h + (1 - e) * h * .75, H = h * 1.12, Q = { al, niveau: e < 1 ? 0 : .60, ronge: (o.ronge ?? .5) * k, depot: o.cd ? k : 0, cd: o.cd, grains: o.grains || 90, nom: o.nom ?? o.m, nomY: .84 }; if (al < .01) return; this.plaque(o.m, x, Y, w, H, Q);
    return Ch.verre('becher', x, y, h, { al, niveau: .70, couleur: melange(o.c0, o.c1 || o.c0, k), opaque: o.op ?? .55, larg: 1.05, dans: (P, r) => { this.plaque(o.m, x, Y, w, H, { ...Q, al: al * .62, nom: '' }); if (o.gaz) for (let i = 0; i < 34; i++) { const f = mod((o.t || 0) * (.25 + .5 * o.gaz) + hasard(i + 3), 1), a = i % 2 ? 1 : -1; if (hasard(i + 50) > .25 + .9 * o.gaz) continue; Ch.bulle(x + a * (w / 2 + .06 + .22 * hasard(i) * (h / 4) + .05 * Math.sin(f * 9 + i)), L(Y + .1 + .5 * H * hasard(i + 9), y + h * .70, f), (.05 + .055 * hasard(i + 2)) * h / 4.6, al * bump(f, -.02, 1.02)); } o.dans && o.dans(P, r); } });
  },

  /* a metal tank cut open, seen from the side: (x, y) = middle of the foot. o.m = metal of the walls, o.e = their thickness, o.c = colour of the liquid, o.niveau, o.ronge = 0 to 1: the walls wear away from the inside, o.depot + o.cd: grains on the walls, o.fuite = 0 to 1: a leak, with o.t. o.dans() draws in the liquid */
  cuve(x, y, w, h, o = {}) {
    const al = o.al ?? 1; if (al < .01) return; const g = D.g, e = o.e || .45, c = this.METAUX[o.m] || o.m || '#8a94aa', r = o.ronge || 0, n = o.niveau ?? .8, S = y + e + (h - e) * n, X0 = x - w / 2, X1 = x + w / 2, u = (q, s, Y) => Y > S ? 0 : r * e * (.12 + .74 * this.bruit(q, s)) * Math.min(1, (S - Y) / .3), I = [];
    for (let i = 0; i <= 30; i++) { const Y = L(y + h, y + e, i / 30); I.push([X0 + e - u(i / 30, 1, Y), Y]); } for (let i = 0; i <= 40; i++) { const q = i / 40; I.push([L(X0 + e, X1 - e, q), y + e - (q > .03 && q < .97 ? u(q * 1.6, 4, y) : 0)]); } for (let i = 30; i >= 0; i--) { const Y = L(y + h, y + e, i / 30); I.push([X1 - e + u(i / 30, 2, Y), Y]); }
    D.pic('ombre', x, y - .05, w * 1.25, al * .45, 0, .12); g.globalAlpha = al * (o.op ?? .7); const q = g.createLinearGradient(0, D.Y(S), 0, D.Y(y)); q.addColorStop(0, clair(o.c || '#d5e4f4', .22)); q.addColorStop(1, o.c || '#d5e4f4'); g.fillStyle = q; g.fillRect(D.X(X0 + e * .2), D.Y(S), (w - e * .4) * D.u, (S - y - e * .2) * D.u); g.globalAlpha = al; g.fillStyle = clair(o.c || '#d5e4f4', .5); g.fillRect(D.X(X0 + e), D.Y(S), (w - 2 * e) * D.u, Math.max(1.5, .06 * D.u)); g.globalAlpha = 1; if (o.dans) o.dans(S);
    const f = g.createLinearGradient(D.X(X0), 0, D.X(X1), 0); f.addColorStop(0, sombre(c, .22)); f.addColorStop(.03, clair(c, .4)); f.addColorStop(.5, c); f.addColorStop(.97, clair(c, .28)); f.addColorStop(1, sombre(c, .25)); g.globalAlpha = al; g.fillStyle = f; g.beginPath(); [[X0, y + h], ...I.map(p => p), [X1, y + h], [X1, y], [X0, y]].forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](D.X(a), D.Y(b))); g.closePath(); g.fill(); g.strokeStyle = sombre(c, .45); g.lineWidth = Math.max(.8, .03 * D.u); g.stroke(); g.globalAlpha = 1;
    const d = o.depot || 0; if (d > .01) { const k = this.METAUX[o.cd] || o.cd, P = I.filter(p => p[1] < S); for (let i = 0; i < 70; i++) { const a = cl(d * 1.6 - hasard(i + 3) * .6), p = P[Math.floor(hasard(i + 11) * P.length)]; if (a > 0) D.ball(i % 2 ? k : clair(k, .15), p[0] + (hasard(i + 40) - .5) * .10, p[1] + (hasard(i + 60) - .5) * .10, (.06 + .11 * hasard(i + 71)) * a, al); } }
    if (o.fuite > .01) for (let i = 0; i < 3; i++) { const k = mod((o.t || 0) * .9 + i / 3, 1); Ch.goutte(x + w * .18, y - .1 - k * k * 1.5, .16, o.c, al * o.fuite * bump(k, -.05, 1.05)); }
    return S;
  },

  /* ================= wires and electrons ================= */
  /* a broken line with round corners */
  coude(P, r = .5) { const o = [P[0]]; for (let i = 1; i < P.length - 1; i++) { const [a, b, c] = [P[i - 1], P[i], P[i + 1]], d1 = Math.hypot(b[0] - a[0], b[1] - a[1]), d2 = Math.hypot(c[0] - b[0], c[1] - b[1]), k = Math.min(r, d1 / 2, d2 / 2), p = mix(b, a, k / (d1 || 1)), q = mix(b, c, k / (d2 || 1)); for (let j = 0; j <= 6; j++) { const u = j / 6; o.push([0, 1].map(n => (1 - u) ** 2 * p[n] + 2 * u * (1 - u) * b[n] + u * u * q[n])); } } o.push(P[P.length - 1]); return o; },
  /* the way along the points: { l: length, at(s): the point at the distance s } */
  chemin(P) { const S = [0]; for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const l = S[S.length - 1]; return { l, at(s) { s = cl(s, 0, l); let i = 1; while (i < S.length - 1 && S[i] < s) i++; return mix(P[i - 1], P[i], (s - S[i - 1]) / (S[i] - S[i - 1] || 1)); } }; },
  /* a wire. o.e = opacity of the electrons, o.t = time, o.v = speed (minus: the other way), o.pas = distance between two electrons, o.z = their size, o.c = colour of the wire */
  fil(P, o = {}) {
    const al = o.al ?? 1; if (al < .01) return; const w = o.w || .13, c = o.c || '#39415a'; D.ligne(P, sombre(c, .3), w, al, { k: o.k }); D.ligne(P.map(([x, y]) => [x - w * .12, y + w * .16]), clair(c, .45), w * .30, al * .8, { k: o.k });
    if (o.e > .01) this.courant(P, o.t || 0, { ...o, al: al * o.e });
  },
  courant(P, t, o = {}) { const C = this.chemin(P), pas = o.pas || 1.15, n = Math.max(1, Math.floor(C.l / pas)), v = o.v ?? 1.1; for (let i = 0; i < n; i++) { const s = mod(t * v + i * C.l / n, C.l), p = C.at(s); this.e(p[0], p[1], (o.al ?? 1) * cl(Math.min(s, C.l - s) / .3), o.z || 1); } },
  /* one electron */
  e(x, y, al = 1, z = 1) { if (al < .02) return; D.pic('halo', x, y, 1.05 * z, al * .55); D.ball('E', x, y, .17 * z, al, '−', { ts: 1.7 }); },
  /* an electron that jumps from p to q along a bent way: k from 0 to 1 */
  saut(p, q, k, al = 1, h = .35, z = 1) { if (k <= 0 || k >= 1) return; const [x, y] = D.surCourbe(p, q, h, k); this.e(x, y, al * Math.min(1, k * 8, (1 - k) * 8), z); },

  /* ================= instruments ================= */
  /* a voltmeter: (x, y) = middle, w = width. bornes(x, y, w) = the places of its two terminals [left, right] */
  bornes(x, y, w) { return [[x - w * .34, y - w * .33], [x + w * .34, y - w * .33]]; },
  voltmetre(x, y, w, s, al = 1, o = {}) {
    if (al < .01) return; const h = w * .62; D.plaque(x + .05, y - .10, w, h, 'rgba(27,22,51,.16)', al, w * .08); D.plaque(x, y, w, h, '#26324d', al, w * .08); D.plaque(x, y + h * .015, w * .955, h * .925, '#3a4a6e', al, w * .07); D.plaque(x, y + h * .12, w * .82, h * .52, '#1a2236', al, w * .04); D.plaque(x, y + h * .12, w * .78, h * .46, '#cfe5c4', al, w * .03);
    D.big(s, x, y + h * .115, w * .20, al, { c: '#17301d', w: 700, note: false }); for (const [k, c] of [[-1, o.g || '#15181f'], [1, o.d || '#d8322a']]) { D.ball('#dfe4ee', x + k * w * .34, y - h * .335, w * .062, al); D.ball(c, x + k * w * .34, y - h * .335, w * .046, al); } D.big(o.nom || 'V', x, y - h * .335, w * .10, al, { c: '#dfe6f5', w: 750, note: false });
  },
  /* a source of direct current. o.plus = -1: the + terminal is on the left */
  generateur(x, y, w, s, al = 1, o = {}) {
    if (al < .01) return; const h = w * .62, p = o.plus || 1; D.plaque(x + .05, y - .10, w, h, 'rgba(27,22,51,.16)', al, w * .06); D.plaque(x, y, w, h, '#8a94aa', al, w * .06); D.plaque(x, y + h * .02, w * .955, h * .92, '#e6eaf2', al, w * .05); D.plaque(x, y + h * .15, w * .62, h * .40, '#14231f', al, w * .03); D.big(s, x, y + h * .145, w * .155, al, { c: '#ffcf4a', w: 700, note: false });
    for (const k of [-1, 1]) { const plus = k === p; D.ball(plus ? '#d8322a' : '#2b3040', x + k * w * .34, y - h * .33, w * .062, al); D.big(plus ? '+' : '−', x + k * w * .41, y + h * .15, w * .17, al, { c: plus ? '#c2262e' : '#1b2030', w: 800, note: false }); } D.ball('#59647e', x, y - h * .31, w * .075, al); D.ligne([[x, y - h * .31], [x + w * .045, y - h * .31 + w * .045]], '#fff', w * .015, al);
  },
  /* a light bulb: (x, y) = middle of the glass, k = how bright */
  ampoule(x, y, r, k = 1, al = 1) {
    if (al < .01) return; const g = D.g; if (k > .02) { D.pic('halo', x, y, r * 6.4 * (.7 + .3 * k), al * k * .9); } this.cyl(x, y - r * 1.32, r * .86, r * .78, '#aab2c2', al, { e: .14, haut: false }); for (let i = 0; i < 3; i++) D.ligne([[x - r * .42, y - r * (1.10 + i * .2)], [x + r * .42, y - r * (1.16 + i * .2)]], '#6b748a', r * .05, al); D.ball_([x, y - r * 1.76], r * .16, '#39415a', al);
    g.globalAlpha = al; const q = g.createRadialGradient(D.X(x - r * .3), D.Y(y + r * .35), 0, D.X(x), D.Y(y), r * 1.05 * D.u); q.addColorStop(0, k > .02 ? '#fffdf0' : '#ffffff'); q.addColorStop(.6, k > .02 ? melange('#eef3fb', '#ffe98a', cl(k)) : '#eef3fb'); q.addColorStop(1, k > .02 ? melange('#c4cfe2', '#ffc93a', cl(k)) : '#c4cfe2'); g.fillStyle = q; g.beginPath(); g.arc(D.X(x), D.Y(y), r * D.u, Math.PI * .70, Math.PI * 2.30); g.lineTo(D.X(x + r * .42), D.Y(y - r * 1.02)); g.lineTo(D.X(x - r * .42), D.Y(y - r * 1.02)); g.closePath(); g.fill(); g.strokeStyle = '#8494b2'; g.lineWidth = Math.max(1, .035 * D.u); g.stroke(); g.globalAlpha = 1;
    D.ligne([[x - r * .22, y - r * .98], [x - r * .30, y - .05 * r], [x - r * .12, y + r * .16], [x, y - r * .04], [x + r * .12, y + r * .16], [x + r * .30, y - .05 * r], [x + r * .22, y - r * .98]], k > .02 ? melange('#7d879c', '#ff9d1c', cl(k)) : '#7d879c', r * .07, al);
  },
  /* a dry battery seen from the side, + at the top: (x, y) = middle */
  pile(x, y, h, al = 1, o = {}) { if (al < .01) return; const w = h * (o.w || .31), c = o.c || '#c2262e'; D.pic('ombre', x + .06, y - h * .52, w * 2.3, al * .45, 0, .22); this.cyl(x, y + h * .5, w * .34, h * .07, '#cfd5df', al, { e: .18 }); this.cylD(x, y, w, h, al, c); if (o.nom) D.big(o.nom, x, y - h * .06, o.ts || w * .32, al, { c: '#fff', w: 750, note: false }); D.big('+', x, y + h * .345, w * .42, al, { c: '#1b1633', w: 800, note: false }); },
  cylD(x, y, w, h, al, c) { this.cyl(x, y, w, h * .94, '#30384c', al, { ch: '#d5dae4' }); this.cyl(x, y + h * .345, w * 1.005, h * .24, '#d9a23a', al, { ch: '#e8dcc0' }); this.cyl(x, y + h * .47, w * .92, h * .02, '#d3d9e3', al, {}); D.g.globalAlpha = 1; if (c !== '#30384c') this.cyl(x, y - h * .16, w * 1.004, h * .58, c, al, { haut: false }); },

  /* ================= a whole cell with two beakers =================
     const P = El.cellule({ x, y, dx, h, ym, t, g: {...}, d: {...} })
       x = middle, y = foot of the beakers, dx = from the middle to each beaker, h = height of a beaker, ym = height of the instrument
       g, d = left and right half-cells: { m: metal of the plate, c: colour of the solution, ion: 'Zn²⁺', ci: colour of the ion, an: 'SO₄²⁻', ronge, depot, cd, w: width of the plate, nom, gaz: 1 (bubbles on the plate) }
       marche = 0 to 1: the current flows. sens = 1: electrons go from left to right. pont = 0 to 1: opacity of the salt bridge, fil = 0 to 1, ions = 0 to 1, appareil = 'volt', 'gen', 'ampoule', false, valeur = text of the screen, wm = width of the instrument
       evt = false: no close-up events at the plates. e: opacity of the electrons
     Gives back the places: { g: { x, haut, surf, pied, r }, d: {...}, pont: [x, y], appareil: [x, y], fil: points of the wire, C: chemin } */
  cellule(o) {
    const al = o.al ?? 1, x = o.x || 0, y = o.y ?? -3.6, dx = o.dx || 3.6, h = o.h || 3.9, nv = o.niveau ?? .68, t = o.t || 0, ma = o.marche ?? 1, sens = o.sens || 1, ym = o.ym ?? 3.1, wm = o.wm || 2.6, he = h * 1.16, S = {}, lg = o.larg || 1.12, rb = h * .40 * lg;
    for (const [k, s] of [['g', -1], ['d', 1]]) S[k] = { x: x + s * dx, haut: y + .1 * h + he, surf: y + nv * h, pied: y + .1 * h, r: rb, w: (o[k] || {}).w || h * .235, s, xe: x + s * (dx + rb * .40) };
    S.appareil = [x, ym]; S.pont = [x, y + h * 1.12]; if (al < .01) return S;
    const [b0, b1] = o.appareil === 'ampoule' ? [[x - .2, ym - wm * .56], [x + .2, ym - wm * .56]] : o.appareil === false ? [[x, ym], [x, ym]] : this.bornes(x, ym, wm), bas = o.appareil === 'ampoule' || o.appareil === false ? 0 : wm * .30, yf = b0[1] - bas, G = this.coude([[S.g.xe, S.g.haut - .12], [S.g.xe, yf], [b0[0], yf], b0], .45), R = this.coude([b1, [b1[0], yf], [S.d.xe, yf], [S.d.xe, S.d.haut - .12]], .45);
    S.fil = [...G, ...R]; S.C = this.chemin(S.fil); S.G = G; S.R = R; S.yf = yf;
    const ka = al * (o.fil ?? 1); this.fil(G, { al: ka, k: o.kfil }); this.fil(R, { al: ka, k: o.kfil });
    for (const k of ['g', 'd']) { const q = o[k] || {}, p = S[k]; this.plaque(q.m || 'Zn', p.xe, p.pied, p.w, he, { al: al * (q.al ?? 1), niveau: (nv - .1) * h / he, ronge: q.ronge, depot: q.depot, cd: q.cd, nom: q.nom ?? q.m, nomY: .87 }); if ((o.fil ?? 1) > .02) { D.plaque(p.xe, p.haut - .06, .34, .34, '#2b3040', ka, .06); D.ball('#c9d0de', p.xe, p.haut - .06, .09, ka); } }
    const kp = al * (o.pont ?? 1), pw = h * .165, px = dx - rb * .55, B = this.coude([[x - px, y + nv * h * .42], [x - px, y + h * 1.13], [x + px, y + h * 1.13], [x + px, y + nv * h * .42]], h * .22); S.B = B; S.px = px;
    if (kp > .01) { D.ligne(B, '#7f8dab', pw * 1.12, kp * .85); D.ligne(B, '#f3f1e4', pw * .90, kp); D.ligne(B.map(([a, b]) => [a - pw * .2, b + pw * .2]), '#ffffff', pw * .16, kp * .9); for (const s of [-1, 1]) D.plaque(x + s * px, y + nv * h * .42, pw * .98, pw * .7, '#e6dcc4', kp, .08); }
    for (const k of ['g', 'd']) { const q = o[k] || {}, p = S[k], anode = (k === 'g') === (sens > 0), io = o.ions ?? 1;
      Ch.verre('becher', p.x, y, h, { al, larg: lg, niveau: nv, couleur: q.c || '#d5e4f4', opaque: q.op ?? .5, dans: () => { this.plaque(q.m || 'Zn', p.xe, p.pied, p.w, he, { al: al * (q.al ?? 1) * .62, niveau: (nv - .1) * h / he, ronge: q.ronge, depot: q.depot, cd: q.cd });
        if (q.gaz) for (let i = 0; i < 16; i++) { const f = mod(t * .45 + hasard(i + 4), 1), a = i % 2 ? 1 : -1; Ch.bulle(p.xe + a * (p.w / 2 + .10 + .16 * hasard(i) + .05 * Math.sin(f * 11 + i)), L(p.pied + .1 + .4 * hasard(i + 9), p.surf, f), .05 + .06 * hasard(i + 2), al * q.gaz * bump(f, -.02, 1.02)); }
        if (io > .01) [[.64, .15, 0], [.14, .13, 1], [.20, .47, 0], [.18, .80, 1], [.72, .38, 1], [-.80, .30, 0]].slice(0, o.nb || 4).forEach(([u, v, an], i) => { if ((q.sans || []).includes(i)) return; const a = Ch.errer(i + (k === 'd' ? 20 : 0), t, .13); Ch.ion(an ? q.an || 'SO₄²⁻' : q.ion || 'Zn²⁺', p.x - p.s * u * rb + a[0], y + h * nv * v + a[1], (o.ri || .30) * (an ? 1.08 : 1), al * io, an ? q.ca || '#c9a21f' : q.ci); });
        if (o.evt !== false && ma > .02 && io > .01) for (let i = 0; i < 2; i++) this.echange(q, p, t + i * 1.7, anode, al * ma * io, o.ri || .30);
      } }); }
    if (ma > .01 && (o.e ?? 1) > .01) for (const q of [G, R]) this.courant(q, t * sens, { al: al * ma * (o.e ?? 1) * (o.fil ?? 1), v: 1.25, pas: 1.05 });
    if (o.migre > .01 && kp > .01) { const C = this.chemin(B), ri = pw * .36, d = pw * .16; for (let i = 0; i < 6; i++) { const cat = i % 2, f = mod(t * .14 + i / 6, 1), va = cat ? sens > 0 : sens < 0, s = (va ? f : 1 - f) * C.l, p = C.at(s), q = C.at(s + .05), l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, e = cat ? d : -d; Ch.ion(cat ? o.cations || 'K⁺' : o.anions || 'NO₃⁻', p[0] - (q[1] - p[1]) / l * e, p[1] + (q[0] - p[0]) / l * e, ri * (cat ? 1 : 1.08), kp * o.migre * Math.min(1, f * 9, (1 - f) * 9), cat ? '#a35fd0' : '#3f62e8'); } }
    if (o.appareil === 'gen') this.generateur(x, ym, wm, o.valeur || '', al, { plus: o.plus || 1 }); else if (o.appareil === 'ampoule') this.ampoule(x, ym, wm * .32, ma, al); else if (o.appareil !== false) this.voltmetre(x, ym, wm, o.valeur || '0,00 V', al, { g: o.bg, d: o.bd });
    return S;
  },
  /* an atom that leaves the plate as an ion (anode) or an ion that lands on it (cathode), again and again */
  echange(q, p, t, anode, al, r) {
    const T = 3.4, n = Math.floor(t / T), f = t / T - n, side = -p.s, ye = L(p.pied + .3, p.surf - .5, hasard(n * 3 + 1)), xs = p.xe + side * p.w * .46, loin = [xs + side * p.r * .85, ye + .35 * (hasard(n) - .5)]; if (q.gaz || q.inerte) return;
    if (anode) { const k = seg(f, .25, .9), P = mix([xs, ye], loin, k); Ch.ion(k > .03 ? q.ion || 'Zn²⁺' : q.m || 'Zn', P[0], P[1], r, al * seg(f, 0, .12) * (1 - seg(f, .86, 1)), k > .03 ? q.ci : undefined); for (const s of [0, 1]) this.saut([xs, ye], [p.xe + (s - .5) * .3, p.surf + 1.1], cl((f - .22 - s * .06) / .5), al, .1 * side, .85); }
    else { const k = seg(f, 0, .55), P = mix(loin, [xs + side * r * .5, ye], k), fini = f > .66; for (const s of [0, 1]) this.saut([p.xe + (s - .5) * .3, p.surf + 1.1], [xs, ye], cl((f - .30 - s * .05) / .34), al, -.1 * side, .85); Ch.ion(fini ? q.m0 || q.m || 'Cu' : q.ion || 'Cu²⁺', P[0], P[1], r, al * seg(f, 0, .12) * (1 - seg(f, .9, 1)), fini ? undefined : q.ci); }
  },

  /* ================= electrolysis: one tank, two plates, a source of current =================
     const P = El.bac({ x, y, w, h, t, al, marche, ym, wm, valeur, c: colour of the liquid, op, g: {...}, d: {...} })
       (x, y) = middle of the foot, w, h = size of the tank, ym, wm = height and width of the source. The anode is on the left, at the + terminal: electrons go from left to right, through the source
       g, d = { m, w, nom, ronge, depot, cd, grains, gaz: 0 to 1, forme(p, al): draws something else than a plate, al }
       ions = [{ n: 'Na⁺', c, s: 1 or -1 (sign of the charge), nb, r }]: they drift to the plate that attracts them when marche > 0
       source = false: no source, no wires. dans(P): more drawings in the liquid. verre: colour of the walls */
  bac(o) {
    const al = o.al ?? 1, x = o.x || 0, y = o.y ?? -3.6, w = o.w || 9, h = o.h || 4.2, nv = o.niveau ?? .82, t = o.t || 0, ma = o.marche ?? 1, ym = o.ym ?? 3.0, wm = o.wm || 2.6, dx = o.dx || w * .32, S = { surf: y + h * nv, y, h, w };
    for (const [k, s] of [['g', -1], ['d', 1]]) { const q = o[k] || {}; S[k] = { x: x + s * dx, s, w: q.w || h * .22, pied: y + h * (q.bas ?? .14), haut: y + h * (q.haut ?? 1.16), surf: S.surf }; } if (al < .01) return S;
    const [b0, b1] = this.bornes(x, ym, wm), yf = b0[1] - wm * .30, G = this.coude([[S.g.x, S.g.haut - .12], [S.g.x, yf], [b0[0], yf], b0], .45), R = this.coude([b1, [b1[0], yf], [S.d.x, yf], [S.d.x, S.d.haut - .12]], .45), ka = al * (o.source === false ? 0 : o.fil ?? 1); S.G = G; S.R = R; S.yf = yf; S.fil = [...G, ...R];
    this.fil(G, { al: ka, k: o.kfil }); this.fil(R, { al: ka, k: o.kfil });
    const pose = f => { for (const k of ['g', 'd']) { const q = o[k] || {}, p = S[k], a = al * f * (q.al ?? 1); if (q.forme) q.forme(p, a); else this.plaque(q.m || 'C', p.x, p.pied, p.w, p.haut - p.pied, { al: a, niveau: (S.surf - p.pied) / (p.haut - p.pied) - .06, ronge: q.ronge, depot: q.depot, cd: q.cd, grains: q.grains, nom: f < 1 ? '' : q.nom ?? q.m, nomY: .90, ts: q.ts }); if (f === 1 && ka > .02 && !q.sans) { D.plaque(p.x, p.haut - .06, .34, .34, '#2b3040', ka, .06); D.ball('#c9d0de', p.x, p.haut - .06, .09, ka); } } };
    const g = D.g, c = o.c || '#d5e4f4', X0 = D.X(x - w / 2), X1 = D.X(x + w / 2); D.pic('ombre', x, y - .05, w * 1.15, al * .4, 0, .10); pose(1); g.globalAlpha = al * (o.op ?? .55); const f = g.createLinearGradient(0, D.Y(S.surf), 0, D.Y(y)); f.addColorStop(0, clair(c, .25)); f.addColorStop(1, c); g.fillStyle = f; g.beginPath(); g.roundRect(X0, D.Y(S.surf), X1 - X0, (S.surf - y) * D.u, [0, 0, .28 * D.u, .28 * D.u]); g.fill(); g.globalAlpha = al * .8; g.fillStyle = clair(c, .6); g.fillRect(X0, D.Y(S.surf), X1 - X0, Math.max(1.5, .055 * D.u)); g.globalAlpha = 1; g.save(); g.beginPath(); g.rect(X0, D.Y(S.surf), X1 - X0, h * D.u); g.clip(); pose(.55); g.restore();
    for (const k of ['g', 'd']) { const q = o[k] || {}, p = S[k]; if (q.gaz > .01) for (let i = 0; i < (q.nb || 24); i++) { const u = mod(t * (.30 + .25 * hasard(i)) + hasard(i + 4), 1), a = i % 2 ? 1 : -1; Ch.bulle(p.x + a * (p.w / 2 + .10 + .22 * hasard(i) + .05 * Math.sin(u * 11 + i)), L(p.pied + .1 + .5 * (S.surf - p.pied) * hasard(i + 9), S.surf, u), .06 + .07 * hasard(i + 2), al * Math.min(1, q.gaz) * bump(u, -.02, 1.02)); } }
    (o.ions || []).forEach((I, m) => { const nb = I.nb || 4, r = I.r || .32, lo = S.g.x + S.g.w / 2 + r + .15, hi = S.d.x - S.d.w / 2 - r - .15; for (let i = 0; i < nb; i++) { const u0 = hasard(i * 7 + m * 13 + 2), Y = L(y + .5, S.surf - .4, (i + (m + .5) / o.ions.length) / nb), a = Ch.errer(i + m * 17, t, .12), v = (I.v || .10) * ma, u = mod(u0 * .8 + .1 + I.s * t * v, 1); Ch.ion(I.n, L(lo, hi, u) + a[0] * .6, Y + a[1], r, al * (I.al ?? 1) * (ma > .02 ? Math.min(1, u * 9, (1 - u) * 9) : 1), I.c); } });
    if (o.dans) o.dans(S); g.globalAlpha = al; g.strokeStyle = o.verre || '#8fa1c0'; g.lineWidth = Math.max(1.5, .10 * D.u); g.beginPath(); g.moveTo(X0, D.Y(y + h)); g.lineTo(X0, D.Y(y + .28)); g.quadraticCurveTo(X0, D.Y(y), D.X(x - w / 2 + .28), D.Y(y)); g.lineTo(D.X(x + w / 2 - .28), D.Y(y)); g.quadraticCurveTo(X1, D.Y(y), X1, D.Y(y + .28)); g.lineTo(X1, D.Y(y + h)); g.stroke(); g.globalAlpha = 1;
    if (ma > .01 && ka > .01 && (o.e ?? 1) > .01) for (const q of [G, R]) this.courant(q, t, { al: ka * ma * (o.e ?? 1), v: o.ve || 1.25, pas: 1.05 }); if (o.source !== false) this.generateur(x, ym, wm, o.valeur || '', ka, { plus: -1 });
    return S;
  },

  /* the Hofmann apparatus: (x, y) = middle of the foot, h = height of the tubes. vg, vd = 0 to 1: gas in the left tube (anode, O₂) and in the right tube (cathode, H₂). cg, cd = colours of the water in the tubes, m = 0 to 1 how strong the bubbles are, wm = width of the source under it, valeur */
  hofmann(o) {
    const al = o.al ?? 1, x = o.x || 0, y = o.y ?? -1.9, h = o.h || 5.6, t = o.t || 0, dx = o.dx || h * .34, wt = o.wt || h * .15, yc = y + h * .15, T0 = y + h * .92, T1 = y + h * .30, c = o.c || '#cfe3fb', S = { xg: x - dx, xd: x + dx, wt, yc, T0, T1, ye: y + h * .20, ng: L(T0, T1, cl(o.vg || 0)), nd: L(T0, T1, cl(o.vd || 0)), yr: y + h * .95 }; if (al < .01) return S; const m = o.m || 0, wm = o.wm || 2.4;
    const yg = o.yg ?? y - wm * .62; if (o.source !== false) { const [b0, b1] = this.bornes(x, yg, wm); for (const [X, b, s] of [[S.xg, b0, 1], [S.xd, b1, -1]]) { const P = this.coude([[X, y + .1], [X, b[1]], b], .4); this.fil(s > 0 ? P : P.slice().reverse(), { al, e: m, t, v: 1.2, pas: .95 }); } }
    const tubes = (k, col, a) => { D.plaque(x, yc, 2 * dx, wt * .78 * k, col, a, 0); for (const X of [S.xg, S.xd]) D.plaque(X, (y + T0 + .1) / 2, wt * k + (k > 1 ? .02 : 0), T0 + .1 - y + (k > 1 ? .10 : -.06), col, a, wt * .35); D.plaque(x, (yc + S.yr) / 2, wt * .62 * k, S.yr - yc, col, a, 0); D.plaque(x, S.yr + h * .07, wt * 2.1 * k, h * .24 * (k > 1 ? 1.04 : .96), col, a, h * .06); };
    tubes(1.10, '#8fa3c4', al); tubes(.92, '#f7faff', al); const hr = S.yr + h * (-.02 + .07 * (cl(o.vg || 0) + cl(o.vd || 0)) / 1.5), eau = (X, w, a, b, k) => D.plaque(X, (a + b) / 2, w, b - a, k, al, 0); eau(x, 2 * dx, yc - wt * .33, yc + wt * .33, c); eau(x, wt * .54, yc, S.yr, c); D.plaque(x, (S.yr - h * .045 + hr) / 2, wt * 1.86, hr - S.yr + h * .045, c, al, .04);
    for (const [X, n, k] of [[S.xg, S.ng, o.cg || c], [S.xd, S.nd, o.cd || c]]) { eau(X, wt * .84, y + .10, n, k); D.plaque(X, n, wt * .84, .06, clair(k, .5), al, 0); }
    for (const [X, n, q] of [[S.xg, S.ng, .5], [S.xd, S.nd, 1]]) { for (let i = 1; i < 6; i++) D.ligne([[X + wt * .22, L(T0, T1, i / 5)], [X + wt * .44, L(T0, T1, i / 5)]], '#7c8fb2', .035, al); D.plaque(X, y + h * .13, wt * .34, h * .20, '#5a6172', al, .05); D.plaque(X - wt * .08, y + h * .13, wt * .08, h * .18, '#98a1b4', al, .02); D.plaque(X, y + .02, wt * 1.0, .26, '#39415a', al, .06); if (m > .01) for (let i = 0; i < 34 * q; i++) { const u = mod(t * (.35 + .3 * hasard(i)) + hasard(i + 4), 1); if (hasard(i + 60) > .25 + m) continue; Ch.bulle(X + (hasard(i + 8) - .5) * wt * .62, L(y + h * .14 + h * .1 * hasard(i + 9), n, u), .045 + .055 * hasard(i + 2), al * bump(u, -.02, 1.02)); }
      D.plaque(X, T0 + .30, wt * .34, .46, '#e7eefb', al, .04); D.plaque(X, T0 + .34, wt * .95, .16, o.ouvert ? '#2f9e6e' : '#c2262e', al, .06); D.plaque(X, T0 + .66, wt * .22, .34, '#c9d5ea', al, .03); D.plaque(X - wt * .30, (T0 + T1) / 2, wt * .07, T0 - T1, '#ffffff', al * .75, .03); }
    if (o.source !== false) this.generateur(x, yg, wm, o.valeur || '', al, { plus: -1 }); return S;
  },

  /* the glass sleeve of a hydrogen electrode, around the plate of a half-cell p given back by cellule: hydrogen comes in by the side */
  cloche(p, al = 1, t = 0, o = {}) {
    if (al < .01) return; const g = D.g, w = p.w + .62, y0 = p.pied + .42, y1 = p.haut + .30, x = p.xe, s = o.s || p.s, l = o.l || 1.3, yi = p.haut - .42, h = .17, P = [[x - s * w / 2, y0], [x - s * w / 2, y1], [x + s * w / 2, y1], [x + s * w / 2, yi + h], [x + s * (w / 2 + l), yi + h]], Q = [[x + s * (w / 2 + l), yi - h], [x + s * w / 2, yi - h], [x + s * w / 2, y0]];
    g.globalAlpha = al * .30; g.fillStyle = '#dceaff'; g.beginPath(); [...P, ...Q].forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](D.X(a), D.Y(b))); g.closePath(); g.fill(); g.globalAlpha = 1; for (const L_ of [P, Q]) D.ligne(L_, '#6d7fa3', .055, al * .9); D.ligne([[x - s * (w / 2 - .12), y0 + .3], [x - s * (w / 2 - .12), y1 - .3]], '#ffffff', .07, al * .8);
    for (let i = 0; i < 4; i++) { const f = mod(t * .22 + i / 4, 1), X = x + s * L(w / 2 + l, w * .36, Math.min(1, f * 1.5)), Y = f < .667 ? yi : L(yi, p.surf + .2, (f - .667) * 3), k = al * bump(f, -.06, 1.06); D.ball('H', X - .10, Y, .13, k, ''); D.ball('H', X + .10, Y, .13, k, ''); }
    if (o.nom !== false) this.label(o.nom || 'H₂', x + s * (w / 2 + l + .55), yi, al, '#ffffff', o.size || .42);
  },
  /* ================= atoms of a metal, close up =================
     El.reseau('Zn', x, y, nx, ny, r, { al, op(i, j), nom }): rows of atoms, (x, y) = lower left atom. El.place(...) = place of the atom (i, j). o.mer = t: free electrons between the atoms */
  place(x, y, r, i, j) { return [x + (i + (j % 2 ? .5 : 0)) * r * 2.04, y + j * r * 1.78]; },
  reseau(m, x, y, nx, ny, r, o = {}) { const al = o.al ?? 1; if (al < .01) return; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = o.op ? o.op(i, j) : 1; if (a < .01) continue; const [X, Y] = this.place(x, y, r, i, j); D.ball(m, X, Y, r, al * a, o.nom === false ? '' : o.nom || m, { ts: .8 }); } if (o.mer != null) for (let i = 0; i < (o.ne || nx * ny); i++) { const [a, b] = Ch.vol(i, o.mer, nx * r * 2, ny * r * 1.7, .5); D.ball('E', x + (nx - .5) * r + a, y + (ny - 1) * r * .89 + b, r * .19, al, '−', { ts: 1.6 }); } },

  /* ================= potentials =================
     const S = El.echelle({ x, y, h, min: -3, max: 2, ys: [..] }): an upright scale in volts. S.Y(E) = height. S.axe(al), S.marque(E, 'Cu²⁺ | Cu', al, { cote: 1, bg }) a line with its label, S.ecart(E1, E2, 'text', al) */
  volts(v, d = 2, signe_ = true) { const s = Ch.nombre(Math.abs(v), d); return (v < -.0001 ? '−' : signe_ && v > .0001 ? '+' : '') + s; },
  echelle(o) {
    const Y = E => o.y + ((E - o.min) / (o.max - o.min) - .5) * o.h, s = o.size || .38, self = this;
    return { Y, axe(al = 1) { if (al < .01) return; const g = D.g; D.plaque(o.x, o.y, .34, o.h + .3, '#ffffff', al, .17); g.globalAlpha = al; const q = g.createLinearGradient(0, D.Y(Y(o.max)), 0, D.Y(Y(o.min))); q.addColorStop(0, '#2f62e0'); q.addColorStop(.5, '#cfd6e4'); q.addColorStop(1, '#d8483c'); g.fillStyle = q; D.rr(D.X(o.x - .11), D.Y(Y(o.max)), .22 * D.u, o.h * D.u, .11 * D.u); g.fill(); g.globalAlpha = 1; for (const E of o.ys || []) { D.ligne([[o.x - .28, Y(E)], [o.x + .28, Y(E)]], INK, .04, al); if (o.chiffres !== 0) D.big(E > 0 ? '+' + Ch.nombre(E, 0) : E < 0 ? '−' + Ch.nombre(-E, 0) : '0', o.x + (o.cotec || -1) * .62, Y(E), s * .92, al, { w: 600, note: false, min: D.min * .84 }); } if (o.titre !== 0) D.big(o.titre || 'E° (V)', o.x, Y(o.max) + .55, s, al, { w: 700, note: false, min: D.min }); },
      marque(E, txt, al = 1, m = {}) { if (al < .01) return; const c = m.cote || 1, x = o.x + c * (m.d || 1.0); D.ligne([[o.x, Y(E)], [x, Y(E) + (m.dy || 0)]], m.c || INK, .06, al); D.ball(m.c || INK, o.x, Y(E), .13, al); const px = Math.max(D.min, (m.size || s) * D.u), l = Math.max(...txt.split('|').map(q => D.width(q, px, 650))) / D.u + px * 1.44 / D.u; D.pill(txt, x + c * l / 2, Y(E) + (m.dy || 0), { al, size: m.size || s, bg: m.bg }); return x + c * l; },
      ecart(a, b, txt, al = 1, m = {}) { Ch.cote(m.x ?? o.x, Y(a), Y(b), txt, al, { double: 1, c: m.c || '#12884f', bg: m.bg || self.VERT, cote: m.cote, size: m.size || s, w: .1 }); } };
  },
  /* voltage of a cell that runs down. E0 in volts, n electrons, x = part of the ions already used (0 to 1). Nernst (1 mol/L at the start) then the final fall */
  tension(E0, n, x) { const q = Math.min(x, .975), e = E0 - .0296 * 2 / n * Math.log10((1 + q) / (1 - q)); return x <= .975 ? e : e * Math.max(0, 1 - ((x - .975) / .025) ** 1.6); },
  /* the word oxidation or reduction with its half-reaction under it */
  demi(sorte, eq, x, y, size, al = 1, o = {}) { if (al < .01) return; const ox = sorte === 'ox'; D.pill(ox ? (LG === 'en' ? 'oxidation' : 'oxydation') : (LG === 'en' ? 'reduction' : 'réduction'), x, y + size * 1.55, { al, size: size * .8, bg: ox ? this.OX : this.RE }); return Ch.eq(eq, x, y, size, al, o); },
  /* standard reduction potentials used in every lesson: [oxidized form, reduced form, electrons, E° in volts, half-reaction]. Values of OpenStax Chemistry 2e, appendix L, rounded to 0.01 V */
  TABLE: [
    ['F₂', 'F⁻', 2, 2.87, 'F₂ + 2 e⁻ → 2 F⁻'], ['MnO₄⁻', 'Mn²⁺', 5, 1.51, 'MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O'], ['Au³⁺', 'Au', 3, 1.50, 'Au³⁺ + 3 e⁻ → Au'], ['Cl₂', 'Cl⁻', 2, 1.36, 'Cl₂ + 2 e⁻ → 2 Cl⁻'], ['O₂', 'H₂O', 4, 1.23, 'O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O'], ['Br₂', 'Br⁻', 2, 1.09, 'Br₂ + 2 e⁻ → 2 Br⁻'],
    ['Ag⁺', 'Ag', 1, .80, 'Ag⁺ + e⁻ → Ag'], ['Fe³⁺', 'Fe²⁺', 1, .77, 'Fe³⁺ + e⁻ → Fe²⁺'], ['I₂', 'I⁻', 2, .54, 'I₂ + 2 e⁻ → 2 I⁻'], ['Cu²⁺', 'Cu', 2, .34, 'Cu²⁺ + 2 e⁻ → Cu'], ['H⁺', 'H₂', 2, 0, '2 H⁺ + 2 e⁻ → H₂'], ['Pb²⁺', 'Pb', 2, -.13, 'Pb²⁺ + 2 e⁻ → Pb'], ['Sn²⁺', 'Sn', 2, -.14, 'Sn²⁺ + 2 e⁻ → Sn'],
    ['Ni²⁺', 'Ni', 2, -.26, 'Ni²⁺ + 2 e⁻ → Ni'], ['Cd²⁺', 'Cd', 2, -.40, 'Cd²⁺ + 2 e⁻ → Cd'], ['Fe²⁺', 'Fe', 2, -.45, 'Fe²⁺ + 2 e⁻ → Fe'], ['Cr³⁺', 'Cr', 3, -.74, 'Cr³⁺ + 3 e⁻ → Cr'], ['Zn²⁺', 'Zn', 2, -.76, 'Zn²⁺ + 2 e⁻ → Zn'], ['H₂O', 'H₂', 2, -.83, '2 H₂O + 2 e⁻ → H₂ + 2 OH⁻'], ['Al³⁺', 'Al', 3, -1.66, 'Al³⁺ + 3 e⁻ → Al'],
    ['Mg²⁺', 'Mg', 2, -2.37, 'Mg²⁺ + 2 e⁻ → Mg'], ['Na⁺', 'Na', 1, -2.71, 'Na⁺ + e⁻ → Na'], ['Ca²⁺', 'Ca', 2, -2.87, 'Ca²⁺ + 2 e⁻ → Ca'], ['K⁺', 'K', 1, -2.93, 'K⁺ + e⁻ → K'], ['Li⁺', 'Li', 1, -3.04, 'Li⁺ + e⁻ → Li']
  ],
  pot(ox) { return this.TABLE.find(q => q[0] === ox)[3]; }
};
