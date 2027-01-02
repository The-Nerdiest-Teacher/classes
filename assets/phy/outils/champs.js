/* The drawing tools of SPH4U strand D (electric and magnetic fields), object Cp. Loaded after dessin.js (D), decor.js (Dc) and physique.js (Ph), in the lessons that ask for outils: 'champs'.
   Units of the picture, x to the right, y up; al = opacity; angles in degrees, counterclockwise from the right. Everything depends on the time only. */

const Cp = {
  /* the colours of the strand: positive red, negative blue, electron yellow; E = electric field, FE = electric force, B = magnetic field, FB = magnetic force, V = potential */
  C: { plus: '#e0433a', moins: '#2b62e3', neutre: '#8d94a8', e: '#ffe21a', E: '#b07a00', FE: '#c9187a', B: '#0f8a57', FB: '#c9187a', V: '#0a7d8c', Eclair: '#ffcf5c', Bclair: '#6fe0a8' },

  /* ================= charges =================
     the sign alone, s = half its size */
  signe_(x, y, s, q, al = 1, c = '#fff', w = s * .42) { if (al < .01) return; D.ligne([[x - s, y], [x + s, y]], c, w, al); if (q > 0) D.ligne([[x, y - s], [x, y + s]], c, w, al); },
  /* a charged ball: q > 0 red with +, q < 0 blue with −, 0 grey. o.nom = its name below (o.dx, o.dy = where, o.size), o.ombre */
  charge(x, y, r, q, al = 1, o = {}) { if (al < .01) return; D.ball(q > 0 ? Cp.C.plus : q < 0 ? Cp.C.moins : Cp.C.neutre, x, y, r, al, '', { ombre: o.ombre }); if (q) Cp.signe_(x, y, r * .44, q, al, '#fff', r * .20); if (o.nom) Dc.mot(o.nom, x + (o.dx || 0), y + (o.dy ?? -r - .42), o.size || .52, al, { c: o.c || INK }); },
  /* one unit of charge on the surface of something: a small flat disc with its sign, r = .16 */
  pastille(x, y, q, al = 1, r = .16) { if (al < .01) return; D.ball_([x, y], r, q > 0 ? Cp.C.plus : Cp.C.moins, al); Cp.signe_(x, y, r * .52, q, al, '#fff', r * .26); },
  /* n discs around a circle of radius r. o.k = 0: all around, from 0 to .95: they gather towards the direction o.a; o.z = radius of a disc, o.de = angle of the first one, o.nb = how many are shown (2.5 = the third one is appearing) */
  signes(x, y, r, q, n, al = 1, o = {}) { const nb = o.nb ?? n, k = o.k || 0; for (let i = 0; i < n; i++) { const a = Ph.rad((o.a || 0) + (o.de || 0) + ((i + .5) / n - .5) * 360 * (1 - k)); Cp.pastille(x + r * Math.cos(a), y + r * Math.sin(a), q, al * cl(nb - i), o.z || .16); } },
  /* a particle: 'electron', 'positron', 'proton', 'neutron', 'alpha', 'ion' (o.c, o.txt). r = its radius */
  particule(n, x, y, r = .2, al = 1, o = {}) {
    if (al < .01) return;
    if (n === 'electron') return D.electron(x, y, al, r / .2); if (n === 'positron') { D.ball('#ff9f43', x, y, r, al); return Cp.signe_(x, y, r * .5, 1, al, INK, r * .24); }
    if (n === 'alpha') { const e = r * .52; [[-e, e * .55, 1], [e, -e * .55, 1], [-e * .75, -e, 0], [e * .75, e, 0]].sort((a, b) => a[2] - b[2]).forEach(([a, b, q]) => { D.ball(q ? Cp.C.plus : Cp.C.neutre, x + a, y + b, r * .62, al); if (q) Cp.signe_(x + a, y + b, r * .27, 1, al, '#fff', r * .13); }); return; }
    if (n === 'ion') { D.ball(o.c || '#b06fd8', x, y, r, al, o.txt || '', { ts: o.ts, tc: o.tc }); if (!o.txt && o.q !== 0) Cp.signe_(x, y, r * .46, o.q || 1, al, '#fff', r * .2); return; }
    D.ball(n === 'proton' ? Cp.C.plus : Cp.C.neutre, x, y, r, al); if (n === 'proton') Cp.signe_(x, y, r * .46, 1, al, '#fff', r * .22);
  },
  /* an atom of a material that does not conduct: its cloud of electrons slides by k (-1 to 1, part of the radius) in the direction a */
  atome(x, y, r, k = 0, a = 0, al = 1) { if (al < .01) return; const p = Ph.pol(x, y, r * .55 * k, a); D.ball_(p, r, '#8fb0f4', al * .55); D.ring(...p, r, al * .7, '#5b84dd', r * .10); D.ball(Cp.C.plus, x, y, r * .34, al); Cp.signe_(x, y, r * .17, 1, al, '#fff', r * .08); if (Math.abs(k) > .15) Cp.signe_(...Ph.pol(...p, r * .66, k > 0 ? a : a + 180), r * .16, -1, al * cl(Math.abs(k) * 1.6), '#1c4fae', r * .10); },
  /* a piece of metal of w x h: fixed ions, and electrons that move about. o.nx, o.ny = how many, o.k = how far the electrons are pushed (-1 to 1) in the direction of x, o.t = time (they tremble), o.q = more electrons (+) or fewer (−) than ions */
  metal(x, y, w, h, al = 1, o = {}) {
    if (al < .01) return; const nx = o.nx || 6, ny = o.ny || 3, t = o.t || 0, k = o.k || 0, dx = w / nx, dy = h / ny, r = Math.min(dx, dy) * .27; if (o.fond !== 0) D.plaque(x, y, w, h, o.c || '#d3d9e4', al, o.r ?? .28);
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const X = x - w / 2 + (i + .5) * dx, Y = y - h / 2 + (j + .5) * dy; D.ball('#eaa39c', X, Y, r, al); Cp.signe_(X, Y, r * .48, 1, al, '#b3342b', r * .22); }
    const n = nx * ny + (o.q || 0); for (let m = 0; m < n; m++) { const i = m % (nx * ny), a = Math.floor(i / ny), b = i % ny, p = Math.sin(t * (1.1 + hasard(m + 3)) + 9 * hasard(m)) * dx * .22, q = Math.cos(t * (1.3 + hasard(m + 71)) + 7 * hasard(m + 9)) * dy * .24, u = (a + .5) / nx, s = k >= 0 ? u + (1 - u) * k * .62 : u + u * k * .62; D.ball('E', cl(x - w / 2 + s * w + p + dx * .22 * (m >= nx * ny ? 1 : .6), x - w / 2 + r * .7, x + w / 2 - r * .7), cl(y - h / 2 + (b + .5) * dy + q - dy * .26, y - h / 2 + r * .7, y + h / 2 - r * .7), r * .62, al, '−', { ts: 1.7 }); }
  },

  /* ================= the field of point charges =================
     Q = [[x, y, q], ...]. E gives [Ex, Ey] and V a number, with k = 1 and the units of the picture */
  E(Q, x, y) { let a = 0, b = 0; for (const [u, v, q] of Q) { const dx = x - u, dy = y - v, r = Math.max(.02, Math.hypot(dx, dy)), f = q / r ** 3; a += f * dx; b += f * dy; } return [a, b]; },
  V(Q, x, y) { let s = 0; for (const [u, v, q] of Q) s += q / Math.max(.02, Math.hypot(x - u, y - v)); return s; },
  MEMO: new Map,
  memo(cle, f) { const M = Cp.MEMO; let r = M.get(cle); if (r === undefined) { if (M.size > 260) M.clear(); M.set(cle, r = f()); } return r; },
  /* follows a field f(x, y) from p: s = 1 with it, -1 against it, until arret(x, y) */
  suivre(f, p, s, arret, o = {}) { const P = [p], pas = o.pas || .08, dir = (x, y) => { const [a, b] = f(x, y), m = Math.hypot(a, b); return m < 1e-9 ? null : [a / m * s, b / m * s]; }; let [x, y] = p; for (let i = 0; i < (o.n || 900); i++) { const h = o.h ? o.h(x, y) : pas, u = dir(x, y); if (!u) break; const w = dir(x + u[0] * h / 2, y + u[1] * h / 2); if (!w) break; if (u[0] * w[0] + u[1] * w[1] < 0) break; x += w[0] * h; y += w[1] * h; P.push([x, y]); if (arret(x, y)) break; } return P; },
  /* the real field lines of these charges: Cp.lignes(Q, { n: lines for one unit of charge, r: radius of the balls, box: [half width, half height] where the lines are followed, dec: 0 = a line exactly to the right of each charge }). Gives a list of lines, each going from + to − */
  lignes(Q, o = {}) {
    const n = o.n || 14, r = o.r ?? .4, [bw, bh] = o.box || [26, 16], cle = 'L' + Q.map(q => q.map(v => v.toFixed(3))).join(';') + [n, r, bw, bh, o.dec, o.a].join();
    return Cp.memo(cle, () => {
      const S = Q.reduce((a, q) => a + q[2], 0), s = S >= 0 ? 1 : -1, f = (x, y) => Cp.E(Q, x, y), out = [], pres = (x, y) => Math.min(...Q.map(q => Math.hypot(x - q[0], y - q[1])));
      for (const [X, Y, q] of Q) { if (q * s <= 0) continue; const m = Math.max(2, Math.round(n * Math.abs(q))); for (let i = 0; i < m; i++) { const a = (i + (o.dec ?? .5)) / m * 2 * Math.PI + Ph.rad(o.a || 0), P = Cp.suivre(f, [X + r * Math.cos(a), Y + r * Math.sin(a)], s, (x, y) => Math.abs(x) > bw || Math.abs(y) > bh || Q.some(c => c[2] * s < 0 && Math.hypot(x - c[0], y - c[1]) < r * .8), { h: (x, y) => cl(pres(x, y) * .09, .05, .30), n: 1400 }); out.push(s < 0 ? P.reverse() : P); } }
      return out;
    });
  },
  /* draws lines with arrow heads on them. o.c, o.w, o.al, o.k = part drawn (they grow from the start), o.de = where the first head is, o.pas = between two heads, o.tete = size, o.cadre = [left, right, top, bottom] where heads may stand */
  trace(LI, o = {}) {
    const al = o.al ?? 1, k = o.k ?? 1; if (al < .01 || k <= 0) return; const c = o.c || Cp.C.E, w = o.w || .07, z = o.tete || .30, b = D.bords, [l, r, h, m] = o.cadre || [b.l + .2, b.r - .2, b.h - .2, b.b + .2], max = o.max || 15;
    for (const P of LI) {
      let d = 0; const lim = k >= 1 ? Infinity : k * max, Q = [P[0]], T = []; let next = o.de ?? 1.0; for (let i = 1; i < P.length; i++) { const e = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (d + e > lim) break; d += e; Q.push(P[i]); if (d > next) { const [x, y] = P[i]; if (x > l && x < r && y < h && y > m) T.push([x, y, Math.atan2(P[i][1] - P[i - 1][1], P[i][0] - P[i - 1][0])]); next += o.pas || 3.0; } }
      D.ligne(Q, c, w, al); if (o.tete !== 0) for (const [x, y, a] of T) { const p = (e, s) => [x + Math.cos(a + e) * s, y + Math.sin(a + e) * s]; D.ligne([p(0, z * .62), p(2.5, z * .56), p(Math.PI, z * .26), p(-2.5, z * .56)], c, .02, al, { ferme: 1, plein: c }); }
    }
  },
  /* a grid of small arrows that show any field f(x, y) => [a, b]. o.x, o.y, o.w, o.h, o.pas; the arrows grow with the strength (o.m0 = the strength of a half-length arrow) or, with o.egal, have the same length and fade away; o.hors(x, y) = no arrow there */
  fleches(f, o = {}) { const { x = 0, y = 0, w = 18, h = 7, pas = 1.3, c = Cp.C.E, m0 = .1 } = o, al = o.al ?? 1; if (al < .01) return; const nx = Math.round(w / pas), ny = Math.round(h / pas); for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) { const X = x + (i - nx / 2) * pas, Y = y + (j - ny / 2) * pas; if (o.hors && o.hors(X, Y)) continue; const [a, b] = f(X, Y), m = Math.hypot(a, b); if (m < 1e-9) continue; const g = m / (m + m0), l = pas * (o.egal ? .72 : .18 + .78 * g) * (o.k ?? 1), u = a / m * l / 2, v = b / m * l / 2; D.ligne([[X - u, Y - v], [X + u, Y + v]], c, o.fin || .07, al * (o.egal ? .22 + .78 * g : .35 + .65 * g), { fleche: 1, tete: .24 }); } },
  /* the lines of equal value v of a function f(x, y): a list of lines. o.box = [left, right, bottom, top], o.pas, o.cle = a name to remember them by */
  niveau(f, v, o = {}) {
    const faire = () => {
      const [x0, x1, y0, y1] = o.box || [-12, 12, -6, 6], p = o.pas || .16, nx = Math.ceil((x1 - x0) / p), ny = Math.ceil((y1 - y0) / p), G = new Float64Array((nx + 1) * (ny + 1)), at = (i, j) => G[j * (nx + 1) + i]; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) G[j * (nx + 1) + i] = f(x0 + i * p, y0 + j * p) - v;
      const V = new Map, pt = {}, lier = (a, b) => { (V.get(a) || V.set(a, []).get(a)).push(b); (V.get(b) || V.set(b, []).get(b)).push(a); };
      const H = (i, j) => { const a = at(i, j), b = at(i + 1, j); if (a > 0 === b > 0) return null; const k = 'h' + i + ',' + j; pt[k] = [x0 + (i + a / (a - b)) * p, y0 + j * p]; return k; }, W = (i, j) => { const a = at(i, j), b = at(i, j + 1); if (a > 0 === b > 0) return null; const k = 'v' + i + ',' + j; pt[k] = [x0 + i * p, y0 + (j + a / (a - b)) * p]; return k; };
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const c = [H(i, j), W(i + 1, j), H(i, j + 1), W(i, j)].filter(Boolean); if (c.length === 2) lier(c[0], c[1]); else if (c.length === 4) { lier(c[0], c[1]); lier(c[2], c[3]); } }
      const out = [], vus = new Set, marche = d => { const P = [d]; vus.add(d); let a = d; for (;;) { const n = (V.get(a) || []).find(e => !vus.has(e)); if (!n) break; vus.add(n); P.push(n); a = n; } return P; };
      for (const [k, l] of V) if (l.length === 1 && !vus.has(k)) out.push(marche(k).map(e => pt[e])); for (const k of V.keys()) if (!vus.has(k)) { const P = marche(k).map(e => pt[e]); P.push(P[0]); out.push(P); } return out;
    };
    return o.cle ? Cp.memo('N' + o.cle + v, faire) : faire();
  },
  /* the equipotentials of point charges, for each value of V (k = 1): Cp.equi(Q, [1, .5, -.5], { al, c, w }). o.k = part drawn */
  equi(Q, VS, o = {}) { const al = o.al ?? 1; if (al < .01) return; const cle = Q.map(q => q.map(v => v.toFixed(3))).join(';'), box = o.box || [-14, 14, -8, 8]; VS.forEach((v, i) => { for (const P of Cp.niveau((x, y) => Cp.V(Q, x, y), v, { box, pas: o.pas || .16, cle: cle + box.join() })) if (P.length > 3) D.ligne(P, o.c || Cp.C.V, o.w || .06, al * (o.un ? o.un(i) : 1), { tirets: o.tirets ?? 1, k: o.k }); }); },

  /* ================= two parallel plates =================
     Cp.plaques(x, y, w, d, { ... }): plates of length w, d apart (from one inner face to the other), centred on (x, y). They lie flat and the top one is positive; o.q = -1: the top one is negative; o.vert = 1: they stand up and the left one is positive.
     o.n = signs on each one, o.nb = how many are shown, o.lignes = lines of the field between them, o.k = part of the lines drawn, o.bords = 1: the lines bend at the edges, o.e = thickness, o.al, o.al_l = opacity of the lines */
  plaques(x, y, w, d, o = {}) {
    const al = o.al ?? 1; if (al < .01) return; const e = o.e || .40, s = o.q ?? 1, P = o.vert ? (u, v) => [x - v, y + u] : (u, v) => [x + u, y + v], n = o.n ?? Math.round(w / .8), nl = o.lignes || 0;
    if (nl) { const F = Cp.memo(['P', w.toFixed(3), d.toFixed(3), nl, !!o.bords, o.trou || 0].join('_'), () => Cp.lignesPlaques(w, d, nl, o.bords)); Cp.trace(F.map(l => { const M = l.map(([u, v]) => P(u, v)); return s < 0 ? M.reverse() : M; }), { al: al * (o.al_l ?? 1), k: o.k, max: d * 1.6, de: d * .56, pas: 99, c: o.c, w: o.w, tete: o.tete }); }
    for (const c of [1, -1]) { const p = P(0, c * (d / 2 + e / 2)); D.plaque(...p, o.vert ? e : w, o.vert ? w : e, '#9aa4b8', al, .08); D.plaque(p[0] - (o.vert ? e * .12 : 0), p[1] + (o.vert ? 0 : e * .12), o.vert ? e * .55 : w - .08, o.vert ? w - .08 : e * .55, '#c6cddb', al, .06); for (let i = 0; i < n; i++) Cp.pastille(...P((i + .5) / n * w - w / 2, c * (d / 2 + e / 2)), c * s, al * cl((o.nb ?? n) - i), Math.min(e * .42, .17)); }
  },
  /* the field between two flat plates seen from the side, made of many charges: f(u, v), about 1 in the middle, pointing from the top plate (v = d/2) to the other one */
  champPlaques(w, d) { const N = 60, A = Array.from({ length: N }, (_, i) => { const u = (i + .5) / N * 2 - 1; return [u * w / 2, 1 + .9 * Math.abs(u) ** 12]; }), k = w / N / (2 * Math.PI); return (x, y) => { let a = 0, b = 0; for (const [u, z] of A) { const X = x - u, p = y - d / 2, q = y + d / 2, r = X * X + p * p + .004, t = X * X + q * q + .004; a += z * (X / r - X / t); b += z * (p / r - q / t); } return [a * k, b * k]; }; },
  lignesPlaques(w, d, n, bords) {
    if (!bords) return Array.from({ length: n }, (_, i) => { const u = (i + .5) / n * w - w / 2; return [[u, d / 2], [u, d / 2 * .33], [u, -d / 2 * .33], [u, -d / 2]]; }).map(P => { const Q = []; for (let i = 0; i <= 20; i++) Q.push([P[0][0], d / 2 - d * i / 20]); return Q; });
    const f = Cp.champPlaques(w, d), S = []; for (let i = 0; i < n; i++) S.push([(i + .5) / n * w * .97 - w * .97 / 2, d / 2 - .02]); for (const s of [-1, 1]) for (const [a, b] of [[.03, .0], [.08, .10], [.06, .30]]) S.push([s * (w / 2 + a), d / 2 + b]);
    return S.map(p => Cp.suivre(f, p, 1, (x, y) => y <= -d / 2 + .01 && Math.abs(x) < w / 2 + .06 || Math.abs(x) >= w / 2 && Math.hypot(Math.abs(x) - w / 2, y + d / 2) < .09 || y > d / 2 + 5, { pas: .06, n: 900 }));
  },

  /* ================= things that get charged =================
     a metal ball with charges on it: o.q = 1 or -1, o.n = how many discs, o.nb, o.a and o.k = where they gather, o.pied = height of the insulating foot under it, o.pol = [n, a]: n discs − gathered in the direction a and as many + on the other side */
  sphere(x, y, r, o = {}) {
    const al = o.al ?? 1; if (al < .01) return; if (o.pied) { const b = y - r - o.pied; D.plaque(x, b + .10, Math.max(1.3, r * 1.5), .2, '#6a7186', al, .1); D.plaque(x, (y - r * .9 + b) / 2, .24, o.pied + r * .1, '#e9b44c', al, .06); D.plaque(x - .04, (y - r * .9 + b) / 2, .07, o.pied, '#f8dc9a', al, .03); }
    D.ball(o.c || '#b4bccb', x, y, r, al); const z = o.z || Math.min(.18, r * .2), R = r - z * 1.25; if (o.n) Cp.signes(x, y, R, o.q || 1, o.n, al * (o.vus ?? 1), { ...o, z }); if (o.pol) { const [n, a, k = 1] = o.pol; Cp.signes(x, y, R, -1, n, al * k, { a, k: .52, z }); Cp.signes(x, y, R, 1, n, al * k, { a: a + 180, k: .52, z }); }
  },
  /* a rod of length l, its middle at (x, y), turned by rot degrees. o.c = colour (plastic grey, glass: '#a9d5de'), o.q, o.n = discs on the half at its right end (o.bout = -1: left end), o.nb */
  tige(x, y, l, o = {}) {
    const al = o.al ?? 1; if (al < .01) return; const e = o.e || .42, c = o.c || '#4a5266', a = o.rot || 0, u = Ph.pol(0, 0, 1, a), P = s => [x + u[0] * s, y + u[1] * s]; D.groupe(al, () => { D.ligne([P(-l / 2 + e / 2), P(l / 2 - e / 2)], sombre(c, .25), e, 1); D.ligne([P(-l / 2 + e / 2), P(l / 2 - e / 2)], c, e * .82, 1); const h = [-u[1] * Math.sign(u[0] || 1) * e * .2, Math.abs(u[0]) * e * .2]; D.ligne([P(-l / 2 + e * .7), P(l / 2 - e * .7)].map(p => [p[0] + h[0], p[1] + h[1]]), clair(c, .45), e * .16, 1); });
    const n = o.n || 0, b = o.bout || 1; for (let i = 0; i < n; i++) { const s = b * (l / 2 - .32 - i * Math.min(.52, (l - .64) / n)); Cp.pastille(...P(s), o.q || -1, al * cl((o.nb ?? n) - i), e * .38); }
  },
  /* a balloon, z = its height without the knot, its middle at (x, y). o.c = colour, o.rot in degrees, o.q, o.n = discs gathered towards the direction o.a, o.fil = length of the string */
  ballon(x, y, z, o = {}) {
    const al = o.al ?? 1; if (al < .01) return; const c = o.c || '#f2708a', r = Ph.rad(o.rot || 0);
    Dc.plume(x, y, z, { al, rot: r }, (g, p) => { if (o.fil) p(`M0 -.56 C.05 ${-.6 - o.fil * .3} -.06 ${-.6 - o.fil * .6} .02 ${-.58 - o.fil}`, null, '#59607a', .014); p('M-.05 -.585 L.05 -.585 L.018 -.49 L-.018 -.49 Z', sombre(c, .2)); p('M0 .5 C.27 .5 .41 .29 .41 .06 C.41 -.22 .16 -.42 0 -.505 C-.16 -.42 -.41 -.22 -.41 .06 C-.41 .29 -.27 .5 0 .5 Z', [clair(c, .28), sombre(c, .14), .5, -.5]); p('M-.27 .24 C-.23 .36 -.14 .42 -.06 .43 C-.10 .36 -.17 .28 -.20 .16 C-.24 .15 -.28 .18 -.27 .24 Z', 'rgba(255,255,255,.55)'); });
    const n = o.n || 0; for (let i = 0; i < n; i++) { const w = o.large || 110, a = Ph.rad((o.a || 0) + (n > 1 ? (i / (n - 1) - .5) * w : 0)), q = a - r, R = z * (.33 - .02 * Math.cos(q)) * (1 + .12 * Math.sin(q)); Cp.pastille(x + R * Math.cos(a), y + R * Math.sin(a), o.q || -1, al * cl((o.nb ?? n) - i), o.z || .17); }
  },
  /* a wool sweater, z = its width. o.c = colour */
  chandail(x, y, z, o = {}) { const c = o.c || '#3f8f7a'; Dc.plume(x, y, z, { al: o.al, rot: Ph.rad(o.rot || 0) }, (g, p) => { const corps = 'M-.13 .40 C-.06 .33 .06 .33 .13 .40 L.27 .34 C.38 .22 .46 .02 .50 -.22 L.36 -.27 C.33 -.14 .30 -.04 .26 .02 L.27 -.42 C.10 -.46 -.10 -.46 -.27 -.42 L-.26 .02 C-.30 -.04 -.33 -.14 -.36 -.27 L-.50 -.22 C-.46 .02 -.38 .22 -.27 .34 Z'; p(corps, [clair(c, .12), sombre(c, .10), .4, -.45], sombre(c, .3), .012); g.save(); g.clip(new Path2D(corps)); for (let i = -11; i < 12; i++) for (let j = -11; j < 11; j++) p(`M${i * .045 - .016} ${j * .042 + .02} L${i * .045} ${j * .042} L${i * .045 + .016} ${j * .042 + .02}`, null, 'rgba(255,255,255,.22)', .008); g.restore(); p('M-.27 -.36 C-.10 -.40 .10 -.40 .27 -.36 M-.13 .40 C-.07 .30 .07 .30 .13 .40', null, sombre(c, .25), .014); }); },
  /* an electroscope: (x, y) = the middle of its glass flask, z = the radius of the flask. o.a = angle between a leaf and the vertical, o.q, o.nf = discs on the leaves, o.nh, o.qh = on the ball at the top, o.base = a grounded base. Gives { tete: [x, y], r } */
  electroscope(x, y, z, o = {}) {
    const al = o.al ?? 1, a = Ph.rad(o.a || 0), T = [x, y + 2.05 * z], r = .36 * z; if (al < .01) return { tete: T, r };
    D.groupe(al, () => {
      D.plaque(x, y - 1.10 * z, 1.5 * z, .22 * z, '#8a6a45', 1, .08 * z); Dc.plume(x, y, z, {}, (g, p) => { p('M-.30 .92 C-.30 .74 -.44 .74 -.62 .60 C-1.02 .26 -1.02 -.98 -.60 -.98 H.60 C1.02 -.98 1.02 .26 .62 .60 C.44 .74 .30 .74 .30 .92 V1.12 H-.30 Z', 'rgba(214,236,246,.62)', '#7fa6b8', .045); p('M-.33 1.02 H.33 L.28 1.30 H-.28 Z', ['#b98a5a', '#8f6236', 1.3, 1.02], '#6f4a26', .02); });
      D.ligne([[x, y + 1.85 * z], [x, y + .28 * z]], '#8a5a2b', .15 * z, 1); D.ligne([[x, y + 1.85 * z], [x, y + .28 * z]], '#d99a5b', .08 * z, 1);
      for (const s of [-1, 1]) { const b = [x + s * Math.sin(a) * .92 * z, y + .28 * z - Math.cos(a) * .92 * z]; D.ligne([[x + s * .03 * z, y + .28 * z], b], '#b07a00', .13 * z, 1); D.ligne([[x + s * .03 * z, y + .28 * z], b], '#ffd35c', .075 * z, 1); }
      Dc.plume(x - .72 * z, y, z, {}, (g, p) => p('M0 -.7 C-.16 -.4 -.14 .1 .10 .38', null, 'rgba(255,255,255,.85)', .07)); D.ball('#d99a5b', ...T, r);
    });
    const n = o.nf || 0; for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const d = (.34 + .58 * (i + .5) / n) * z; Cp.pastille(x + s * (Math.sin(a) * d + .02 * z), y + .28 * z - Math.cos(a) * d, o.q || -1, al * cl((o.nb ?? n) - i), o.z || .13 * z); }
    if (o.nh) Cp.signes(...T, r - .13 * z, o.qh || o.q || -1, o.nh, al * (o.alh ?? 1), { z: o.z || .13 * z, a: o.ah ?? 90, k: o.kh || 0, de: o.deh }); return { tete: T, r };
  },
  /* a hand whose finger tip is at (x, y); z = its length, rot = the way the finger points. o.peau, o.manche = colours */
  doigt(x, y, z, o = {}) { const c = o.peau || '#e2a77c'; Dc.plume(x, y, z, { al: o.al, rot: Ph.rad(o.rot || 0), sens: 1, ...o.plume }, (g, p) => { const s = o.envers ? -1 : 1; g.save(); g.scale(1, s); p('M-1.42 .23 H-.92 V-.21 H-1.42 Z', o.manche || '#3f63c8'); p('M-.96 .19 C-.80 .19 -.72 .25 -.58 .22 C-.42 .18 -.24 .10 -.04 .075 C.015 .065 .015 -.045 -.04 -.05 C-.16 -.06 -.30 -.045 -.42 -.035 C-.33 -.06 -.32 -.13 -.38 -.15 C-.33 -.18 -.34 -.25 -.41 -.26 C-.40 -.31 -.46 -.35 -.54 -.34 C-.66 -.33 -.80 -.24 -.96 -.19 Z', [clair(c, .10), sombre(c, .08), .25, -.35], sombre(c, .28), .018); p('M-.42 -.035 C-.50 -.03 -.56 -.02 -.60 .02 M-.38 -.15 C-.46 -.16 -.52 -.15 -.57 -.12 M-.41 -.26 C-.47 -.26 -.52 -.25 -.56 -.23', null, sombre(c, .28), .016); p('M-.045 .055 C-.01 .05 -.01 -.025 -.045 -.032 C-.08 -.03 -.10 0 -.10 .02 C-.09 .04 -.07 .055 -.045 .055 Z', 'rgba(255,255,255,.5)'); g.restore(); }); },
  /* the wire that goes to the ground, with its symbol: from the points P, the symbol hangs at the last one */
  terre(P, al = 1, c = INK, z = 1) { if (al < .01) return; const [x, y] = P.at(-1); D.ligne(P, c, .07, al); [[.42, 0], [.27, .16], [.12, .32]].forEach(([l, d]) => D.ligne([[x - l * z, y - d * z], [x + l * z, y - d * z]], c, .08, al)); },
  /* a spark or a lightning bolt from a to b. n = its shape (change it several times a second to make it flicker: Math.floor(t * 14)), o.w = thickness, o.d = how crooked, o.branches */
  eclair(a, b, n = 0, al = 1, o = {}) {
    if (al < .01) return; const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l], w = o.w || .10, fait = (p, q, d, s) => { let P = [p, q]; for (let k = 0; k < 5; k++) { const R = [P[0]]; for (let i = 1; i < P.length; i++) { const m = mix(P[i - 1], P[i], .5), h = (hasard(n * 131 + s * 17 + k * 37 + i * 7) - .5) * d / 1.75 ** k; R.push([m[0] + u[0] * h, m[1] + u[1] * h], P[i]); } P = R; } return P; }, P = fait(a, b, l * (o.d || .34), 1), T = [[P, 1]];
    for (let i = 0; i < (o.branches || 0); i++) { const j = Math.floor((.2 + .6 * hasard(n * 5 + i)) * P.length), s = hasard(n * 3 + i) > .5 ? 1 : -1, d = l * (.14 + .16 * hasard(i + n)), e = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; T.push([fait(P[j], [P[j][0] + (e[0] + u[0] * s * .8) * d, P[j][1] + (e[1] + u[1] * s * .8) * d], d * .4, i + 5), .5]); }
    for (const [c, k, op] of [['#b9a4ff', 5, .22], ['#cfe0ff', 2.6, .5], ['#ffffff', 1, 1]]) for (const [Q, f] of T) D.ligne(Q, c, w * k * f, al * op);
  },

  /* ================= calculations =================
     a sheet that grows around (x, y): each line makes room for itself when it appears, so the sheet is never empty. o.haut: y is its top edge and it grows downwards.
     LI = [[pieces, opacity, size, space above, 1 = keeps its place when it fades], …] as in Ph.feuille. o.titre, o.gauche, o.size, o.e, o.m = margin, o.min = least height. Gives { y: the middle of each line, h } */
  feuille(x, y, w, LI, o = {}) {
    const al = o.al ?? 1, z = o.size || .6, e = o.e ?? .30, m = o.m ?? .42; if (al < .01) return { y: [], h: 0 };
    let h = m + (o.titre ? .62 : 0), n = 0; const Y = LI.map(([F, a, s, plus, garde]) => { const b = Ph.haute(F) * (s || z), k = cl(garde ? Math.max(garde, a ?? 1) : a ?? 1), g = (n ? e : 0) + (plus || 0), q = h + g + b / 2; h += (1 - (1 - k) ** 2) * (g + b); if (k > .01) n++; return q; });
    h = Math.max(h + m, o.min || 0); const T = o.haut ? y : y + h / 2; if (h < 2 * m + .1) return { y: [], h: 0 }; if (o.fond !== 0) D.carte(x, T - h / 2, w, h, al, o.fond || '#fff');
    if (o.titre) D.big(o.titre, x, T - m - .2, .42, al, { c: GREY, w: 650, note: false });
    LI.forEach(([F, a, s], i) => { if ((a ?? 1) > .01) Dc.eq(F, o.gauche ? x - w / 2 + (o.marge || .55) : x, T - Y[i], s || z, al * (a ?? 1), o.gauche ? { al: 'left' } : {}); });
    return { y: Y.map(q => T - q), h };
  },

  /* ================= activities =================
     the list of challenges above a simulation: const F = Cp.defis(root, [['fr', 'en'], …]); F.ok(0) crosses out the first one and answers true the first time; F.a(0) = is it done?; F.tous = are they all done? */
  defis(root, L_) { const p = el('p', 'commandes'), fait = new Set, o = { a: i => fait.has(i), get tous() { return fait.size === L_.length; }, ok(i) { if (fait.has(i)) return false; fait.add(i); o.peindre(); return true; }, peindre() { p.innerHTML = bi('À réussir : ', 'Challenges: ') + L_.map((d, i) => fait.has(i) ? `<s>${deux(d)}</s>` : `<b>${deux(d)}</b>`).join(', ') + '.'; } }; root.append(p); o.peindre(); return o; },
  /* things to drag on the picture of a simulation, with a finger, a mouse or the arrow keys (Enter: the next one). o.objets(S) = [[key, x, y], …] in units, o.bouger(S, key, x, y), o.r = reach, o.pas = one press of an arrow. S.tenu = the key of the thing in hand, S.actif = the last one. The page still scrolls when the finger starts elsewhere */
  glisser(S, o) {
    const d = S.d, c = d.toile; let k = null, dx = 0, dy = 0; const ou = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left - d.X(0)) / d.u, (d.Y(0) - (e.clientY - r.top)) / d.u]; };
    const prend = e => { const [x, y] = ou(e); let m = null, z = o.r || .9; for (const q of o.objets(S)) { const l = Math.hypot(q[1] - x, q[2] - y); if (l < z) { z = l; m = q; } } return m && [m, x, y]; };
    c.style.cursor = 'grab'; c.tabIndex = 0; c.vers = (x, y) => { const r = c.getBoundingClientRect(); return [r.left + d.X(x), r.top + d.Y(y)]; };
    c.addEventListener('touchstart', e => { if (e.touches.length === 1 && prend(e.touches[0])) e.preventDefault(); }, { passive: false });
    c.addEventListener('pointerdown', e => { const m = prend(e); if (!m) return; k = S.tenu = S.actif = m[0][0]; dx = m[0][1] - m[1]; dy = m[0][2] - m[2]; c.style.cursor = 'grabbing'; try { c.setPointerCapture(e.pointerId); } catch (_x) { /* no capture */ } });
    c.addEventListener('pointermove', e => { if (k == null) return; const [x, y] = ou(e); o.bouger(S, k, x + dx, y + dy); S.peindre(); });
    for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) c.addEventListener(n, () => { if (k == null) return; k = S.tenu = null; c.style.cursor = 'grab'; S.peindre(); });
    c.addEventListener('keydown', e => { const O = o.objets(S); if (!O.length) return; let i = Math.max(0, O.findIndex(a => a[0] === S.actif)); if (e.key === 'Enter') { S.actif = O[(i + 1) % O.length][0]; e.preventDefault(); S.peindre(); return; } const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!m) return; e.preventDefault(); S.actif = O[i][0]; o.bouger(S, O[i][0], O[i][1] + m[0] * (o.pas || .25), O[i][2] + m[1] * (o.pas || .25)); S.peindre(); });
  },
  /* a round number just above v for the top of an axis */
  rond(v, pas = [1, 2, 3, 4, 5, 6, 8, 10]) { if (!(v > 0)) return 1; const p = 10 ** Math.floor(Math.log10(v)); return (pas.find(q => q * p >= v * .9999) || 10) * p; },

  /* ================= circuits =================
     a power supply w units wide, with its screen. Gives the places of its two red and black terminals { p, m } */
  source(x, y, w, txt, o = {}) { const al = o.al ?? 1, h = w * .56, P = { p: [x + w * .30, y - h * .24], m: [x + w * .12, y - h * .24] }; if (al < .01) return P; D.groupe(al, () => { D.plaque(x, y, w, h, '#59607a', 1, w * .05); D.plaque(x, y, w * .95, h * .91, '#6f7792', 1, w * .04); D.plaque(x, y + h * .20, w * .80, h * .36, '#10241a', 1, w * .02); D.ball_([x - w * .27, y - h * .24], h * .15, '#30364a'); D.ligne([[x - w * .27, y - h * .24], [x - w * .27 + h * .08, y - h * .15]], '#fff', .05); D.ball('#e0433a', ...P.p, h * .10); D.ball('#2b3044', ...P.m, h * .10); }); D.big(txt, x, y + h * .20, Math.min(h * .27, .62), al, { c: '#8df0b4', w: 700, note: false }); return P; },
  /* a supple wire through the points */
  fil(P, c = '#d8322a', al = 1, w = .10) { if (al < .01) return; const Q = P.length > 2 ? D.lisse(P, 10) : P; D.ligne(Q, sombre(c, .25), w * 1.3, al); D.ligne(Q, c, w * .85, al); },
  /* a battery cell lying down: the + end to the right (o.sens = -1: to the left), l = its length */
  pile(x, y, l, o = {}) { Dc.plume(x, y, l, { al: o.al, sens: o.sens, rot: Ph.rad(o.rot || 0) }, (g, p) => { p('M.44 -.05 H.5 V.05 H.44 Z', '#c3cbda'); p('M-.5 -.15 H.44 V.15 H-.5 Z', ['#3a4056', '#171b2b', .15, -.15]); p('M.12 -.15 H.44 V.15 H.12 Z', ['#e9b44c', '#b57c1d', .15, -.15]); p('M-.5 .07 H.44', null, 'rgba(255,255,255,.28)', .03); }); Cp.signe_(x + (o.sens || 1) * l * .28, y, l * .045, 1, o.al ?? 1, INK, l * .03); Cp.signe_(x - (o.sens || 1) * l * .38, y, l * .045, -1, o.al ?? 1, '#fff', l * .03); },
  /* a multimeter, w = its width, with its reading. Gives the places where its two wires plug in { p, m } */
  voltmetre(x, y, w, txt, o = {}) { const al = o.al ?? 1, h = w * 1.45, P = { p: [x + w * .22, y - h * .40], m: [x - w * .22, y - h * .40] }; if (al < .01) return P; D.groupe(al, () => { D.plaque(x, y, w, h, '#e9a21a', 1, w * .12); D.plaque(x, y, w * .88, h * .92, '#30364a', 1, w * .09); D.plaque(x, y + h * .26, w * .74, h * .27, '#c9dcc4', 1, w * .04); D.ball_([x, y - h * .10], w * .19, '#59607a'); D.ligne([[x, y - h * .10], [x + w * .09, y - h * .10 + w * .13]], '#fff', .06); D.ball('#e0433a', ...P.p, w * .07); D.ball('#8a93a8', ...P.m, w * .07); }); D.big(txt, x, y + h * .26, Math.min(w * .20, .6), al, { c: '#1b2a1b', w: 750, note: false, min: 8 }); return P; },
  /* an electron gun that shoots to the right: (x, y) = the hole of the anode, z = size (about 3 z long). o.on = the filament glows (0 to 1), o.k = signs on the electrodes */
  canon(x, y, z, o = {}) { const al = o.al ?? 1, on = o.on ?? 1; if (al < .01) return; const X = x - 2.3 * z; if (on > .05) D.pic('halo', X, y, 1.7 * z, al * on * .8); D.ligne(Array.from({ length: 13 }, (_, i) => [X + (i % 2 ? .13 : -.13) * z, y + (i - 6) * .10 * z]), melange('#7f88a0', '#ff7a1a', on), .09 * z, al); D.plaque(X - .45 * z, y, .18 * z, 1.9 * z, '#8a93a8', al, .05); for (const s of [-1, 1]) { D.plaque(x, y + s * .78 * z, .22 * z, 1.16 * z, '#8a93a8', al, .05); D.plaque(x - .02 * z, y + s * .78 * z, .10 * z, 1.1 * z, '#c6cddb', al, .03); } if (o.k) { for (const s of [-1, 1]) { Cp.pastille(X - .45 * z, y + s * .62 * z, -1, al * o.k, .15 * z); Cp.pastille(x, y + s * .72 * z, 1, al * o.k, .15 * z); } } },

  /* ================= magnetic field =================
     a dot (the field comes out of the picture) or a cross (it goes in), r = radius */
  point(x, y, r = .22, al = 1, c = Cp.C.B) { if (al < .01) return; D.ring(x, y, r, al, c, r * .26); D.ball_([x, y], r * .34, c, al); },
  croix(x, y, r = .22, al = 1, c = Cp.C.B) { if (al < .01) return; D.ring(x, y, r, al, c, r * .26); const e = r * .5; D.ligne([[x - e, y - e], [x + e, y + e]], c, r * .26, al); D.ligne([[x - e, y + e], [x + e, y - e]], c, r * .26, al); },
  /* a uniform field at a right angle to the picture, over w x h: sens = 1 out of it, -1 into it. o.pas, o.r, o.c, o.fond = colour behind, o.hors(x, y) */
  B(x, y, w, h, sens = 1, o = {}) { const al = o.al ?? 1; if (al < .01) return; const pas = o.pas || 1.25, nx = Math.max(1, Math.round(w / pas)), ny = Math.max(1, Math.round(h / pas)); if (o.fond) D.plaque(x, y, w, h, o.fond, al, .12); for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const X = x + (i + .5 - nx / 2) * w / nx, Y = y + (j + .5 - ny / 2) * h / ny; if (o.hors && o.hors(X, Y)) continue; Cp[sens > 0 ? 'point' : 'croix'](X, Y, o.r || .17, al * (o.fort || .75), o.c); } },
  /* a bar magnet, l long and e thick, its north pole towards rot */
  aimant(x, y, l, e, o = {}) { const al = o.al ?? 1; if (al < .01) return; const a = Ph.rad(o.rot || 0), u = [Math.cos(a), Math.sin(a)]; D.groupe(al, () => D.tourne(x, y, a, () => { D.plaque(x, y, l, e, '#7f88a0', 1, .08); D.plaque(x + l / 4, y, l / 2, e, '#e0382c', 1, .06); D.plaque(x - l / 4, y, l / 2, e, '#2b62e3', 1, .06); D.plaque(x, y + e * .30, l * .97, e * .16, 'rgba(255,255,255,.35)', 1, .03); })); if (o.lettres !== 0) for (const [s, n] of [[1, 'N'], [-1, 'S']]) D.big(n, x + u[0] * s * l * .32, y + u[1] * s * l * .32, Math.min(e * .62, .7), al, { c: '#fff', w: 800, note: false }); },

  /* ================= particles in motion =================
     one step of time for a particle S = { x, y, vx, vy } of charge q and mass m, in E = [Ex, Ey] and in B (out of the picture when positive): right for any field, and the speed never drifts in B alone */
  pousse(S, q, m, E, B, dt) { const k = q * dt / 2 / m; let u = S.vx + k * E[0], v = S.vy + k * E[1]; const t = k * B, s = 2 * t / (1 + t * t), a = u + v * t, b = v - u * t; u += b * s; v -= a * s; S.vx = u + k * E[0]; S.vy = v + k * E[1]; S.x += S.vx * dt; S.y += S.vy * dt; return S; },
  /* its whole path: n steps of dt from S, f(x, y, t) => [Ex, Ey, B]; stop(S) ends it. Gives the places [x, y, vx, vy] */
  chemin(S, q, m, f, dt, n, stop) { const R = { ...S }, P = [[R.x, R.y, R.vx, R.vy]]; for (let i = 0; i < n; i++) { const [a, b, B] = f(R.x, R.y, i * dt); Cp.pousse(R, q, m, [a, b], B, dt); P.push([R.x, R.y, R.vx, R.vy]); if (stop && stop(R)) break; } return P; }
};
