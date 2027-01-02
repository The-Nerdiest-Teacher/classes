/* Drawings shared by the lessons of the strand D, "Continuité génétique": chromosomes that bend, thicken and exchange pieces, cells that divide, spindle, sperm and eggs,
   alleles, Punnett squares, pedigrees. Everything hangs on one name, Her. The 3D pictures come from bi3/images/heredite.py (outils/3d-d), the photos are in outils/photos-d.
   Units as in dessin.js. The chromosomes that come from the mother are pink, those from the father blue, in every lesson. */
const Her = {
  MERE: '#d6438f', PERE: '#2f6fe0', FUSEAU: '#3f9f6e', CELLULE: '#fdf4ea', BORD: '#e5a08a', NOYAU: '#8f78d4',
  ROSE: { bg: '#fbdfec', fg: '#93265f' }, BLEU: { bg: '#dfe9fd', fg: '#1f4aa8' }, VERT: { bg: '#d9f1e3', fg: '#17603c' }, VIOLET: { bg: '#e6defa', fg: '#4a2f9c' }, OR: { bg: '#ffecc2', fg: '#6d4800' }, ROUGE: { bg: '#fbe0dc', fg: '#9c241b' }, NUIT: { bg: '#241d47', fg: '#ffffff' },
  charge(noms) { Bio.charge(...noms.split(' ').map(n => '3d-d/' + n)); },
  /* a 3D picture at the scale it was modelled at, z times larger. PPU = pixels in one unit of the model, written in heredite.py */
  PPU: { saumon: 130, quinnat: 130, truite: 130, foie: 110, capside: 190, capside_o: 190, machine: 110, salive: 150, b_pied: 120, b_fleau: 110, b_plateau: 130, pain: 130, poche_g: 130, barquette: 130, souris_j: 110, souris_a: 110, senteur_v: 120, senteur_r: 120, pollen_l: 190, pollen_r: 190, village_0: 80, village_1: 80, village_2: 80, pied: 130, hematie_s: 200, moustique_a: 170, neurone_t: 140, clap: 150, camera_c: 120, maison_0: 110, maison_1: 110, maison_2: 110, maison_3: 110, rocher: 70, defib: 170, couronne: 150, coeur: 130, buste: 150, noyau3: 130, chromo_x: 150, chromo_xb: 150, chromatide: 150, chromatide_b: 150, collier: 130, sperme: 230, ovule: 120, ovule_nu: 150, adn3: 120, cire_h: 170, cire_s: 170, epi: 150, grain_0: 190, grain_1: 190, grain_2: 190, grain_3: 190, grain_4: 190, grain_5: 190, parent_a: 80, parent_b: 80, enfant_a: 80, enfant_b: 80, tubule: 112, testicule: 105, ovaire: 105, ovaire_v: 105, ovaire_o: 105, follicule: 330, ovule_0: 240, coque_o: 150, globule: 260, tubule_j: 112, tubule_p: 190, germe_0: 200, germe_1: 200, germe_2: 200, petit_0: 210, petit_1: 210, petit_2: 210, petit_3: 210, gousse: 130, fleur_p: 140, fleur_b: 140, fleur_bs: 140, fleur_ps: 140, ourson_n: 120, ourson_b: 120, plante_p: 95, plante_b: 95, pinceau: 120, moine: 80, lapin_a: 100, lapin_c: 100, lapin_h: 100, lapin_b: 100, vache_r: 115, vache_b: 115, vache_o: 115, veau_o: 115, muflier_r: 100, muflier_i: 100, adulte_0: 80, adulte_1: 80, adulte_2: 80, adulte_3: 80, adulte_4: 80, adulte_5: 80, hematie: 200, hematie_f: 200, hematie_p: 200, sucre_a: 230, sucre_b: 230, sucre_d: 230, perle: 230, anti_a: 170, anti_b: 170, anti_d: 170, poche: 130, flacon_a: 150, flacon_b: 150, flacon_d: 150, enzyme_a: 170, enzyme_b: 170, enzyme_0: 170, oeil: 130, cone_l: 130, cone_m: 130, cone_s: 130, baton: 130 }, d3(n, x, y, z = 1, al = 1, rot = 0, hs = 1, ws = 1) { const i = IMG[n]; if (i && i.naturalWidth) D.pic(n, x, y, i.naturalWidth / (Her.PPU[n] || 100) * z, al, rot, hs, ws); },

  /* a drawing kept as a picture as long as nothing in it changes: it is drawn as usual the first time, kept the second time. cle = its name, (x, y) = where its (0,0) lands, [left, bottom, right, top] = its edges in units, f draws around (0,0) */
  C_: new Map(), V_: new Set(), P_: 0,
  garde(cle, x, y, [l, b, r, h], f, al = 1) {
    if (al < .01) return; const g = D.g, m = g.getTransform(), s = Math.hypot(m.a, m.b) * D.u, e = 1.2 ** Math.ceil(Math.log(s * 1.06) / Math.log(1.2)), k = cle + e.toFixed(1), w = Math.ceil((r - l) * e), v = Math.ceil((h - b) * e); let q = Her.C_.get(k);
    if (!q) {
      if (!Her.V_.has(k) || w * v > 3e6 || w * v < 1) { if (Her.V_.size > 1500) Her.V_.clear(); Her.V_.add(k); const d = () => D.monde(x, y, 1, f); return al < .985 ? D.groupe(al, d) : d(); }
      q = document.createElement('canvas'); q.width = w; q.height = v; const A = { g, u: D.u, ox: D.ox, oy: D.oy, k: D.k, W: D.W, H: D.H, couches: D.couches, niveau: D.niveau }; Object.assign(D, { g: q.getContext('2d'), u: e, ox: -l * e, oy: h * e, k: 1, W: w, H: v, couches: [], niveau: 0 }); D.g.imageSmoothingQuality = 'high'; try { f(D); } finally { Object.assign(D, A); }
      Her.C_.set(k, q); Her.P_ += w * v; for (const [n, c] of Her.C_) { if (Her.P_ < 8e6 || c === q) break; Her.P_ -= c.width * c.height; Her.C_.delete(n); }
    } else { Her.C_.delete(k); Her.C_.set(k, q); }
    g.globalAlpha = al; g.imageSmoothingQuality = 'high'; g.drawImage(q, D.X(x + l), D.Y(y + h), w / e * D.u, v / e * D.u); g.globalAlpha = 1;
  },

  /* a crowd: the drawing f, made once around (0,0) and kept as the picture `nom`. w x h units, px = pixels in one unit */
  tampon(nom, w, h, px, f) { if (IMG[nom]) return; const c = document.createElement('canvas'); c.width = Math.round(w * px); c.height = Math.round(h * px); const d = dessinateur(c), a = D; d.regle(c.width, c.height, 1); d.cadre(w, h); D = d; try { f(); } finally { D = a; } c.naturalWidth = c.width; c.naturalHeight = c.height; IMG[nom] = c; },
  /* the double helix (3d-d/adn3) from x0 to x1, at the height y, z times larger, moved by dx units. One turn = 3.4 z, one rung = .34 z */
  adn(x0, x1, y, z = 1, al = 1, dx = 0) { if (al < .02 || !IMG.adn3 || x1 <= x0) return; const g = D.g, l = 10.2 * z, h = 2.16 * z, s = D.spr('adn3', l * D.u); if (!s) return; g.save(); g.globalAlpha = al; g.beginPath(); g.rect(D.X(x0), D.Y(y + h), (x1 - x0) * D.u, 2 * h * D.u); g.clip(); for (let x = x0 - mod(-dx, l); x < x1; x += l) g.drawImage(s, D.X(x), D.Y(y + h / 2), l * D.u + .6, h * D.u); g.restore(); g.globalAlpha = 1; },

  /* ---- a rope of chromatin: a tube with small bumps, lit from the upper left whatever its direction. The light is worked out once for 24 directions, then each colour is made when it is needed ---- */
  G_: {}, A_: {},
  grain(R) {
    if (Her.G_[R]) return Her.G_[R]; const H = 2 * R + 4, LB = 8 * R, W = LB + 2 * R + 4, N = 24, nc = 18, cs = LB / nc, n = W * H, B = new Float32Array(n * 6);      // B: normal without bumps, slope of the bump along and across, hollow
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const s = i + .5 - (R + 2), q0 = (R + 2 - j - .5) / R, e = s < 0 ? s / R : s > LB ? (s - LB) / R : 0, rr = Math.hypot(e, q0), o = 6 * (j * W + i), q = cl(q0, -1, 1); if (rr > 1.12) { B[o + 5] = -1; continue; }
      const m = rr > 1 ? 1 / rr : 1, z = Math.sqrt(Math.max(0, 1 - Math.min(1, rr * rr))), a = Math.asin(q) * R, ci = Math.floor(s / cs), cj = Math.floor(a / cs); let d1 = 9e9, d2 = 9e9, ds = 0, da = 0;
      for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) { const p = mod(ci + u, nc), k = cj + v, x = (ci + u + .12 + .76 * hasard(p * 7.31 + k * 3.7 + 11)) * cs - s, y = (k + .12 + .76 * hasard(p * 2.9 + k * 9.1 + 31)) * cs - a, d = x * x + y * y; if (d < d1) { d2 = d1; d1 = d; ds = -x; da = -y; } else if (d < d2) d2 = d; }
      B[o] = e * m; B[o + 1] = q0 * m; B[o + 2] = z; const f = .62 / cs; B[o + 3] = ds * f; B[o + 4] = da * f; B[o + 5] = cl((Math.sqrt(d2) - Math.sqrt(d1)) / cs / .34);
    }
    const lum = new Float32Array(n * N), spec = new Float32Array(n * N), alpha = new Uint8Array(n), Lx = -.46, Ly = .66, Lz = .595, nh = Math.hypot(Lx, Ly, Lz + 1);
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const s = i + .5 - (R + 2), q0 = (R + 2 - j - .5), e = s < 0 ? s : s > LB ? s - LB : 0; alpha[j * W + i] = 255 * cl(R - Math.hypot(e, q0) + .5); }
    for (let k = 0; k < N; k++) {
      const t = k / N * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t), la = Lx * c + Ly * s, lb = -Lx * s + Ly * c, off = k * n;
      for (let i = 0; i < n; i++) { const o = 6 * i; if (B[o + 5] < 0 || !alpha[i]) continue; const q = B[o + 1], z = B[o + 2], bs = B[o + 3], ba = B[o + 4]; let x = B[o] + bs, y = q + ba * z, w = z - ba * q * .8; const m = Math.hypot(x, y, w) || 1; x /= m; y /= m; w /= m;
        const nl = x * la + y * lb + w * Lz, haut = x * s + y * c, ao = .52 + .48 * B[o + 5], dif = Math.pow(Math.max(0, (nl + .28) / 1.28), 1.25), nl0 = Math.max(0, (B[o] * la + q * lb + z * Lz + .35) / 1.35); let h = Math.max(0, (x * la + y * lb + w * (Lz + 1)) / nh); h *= h; h *= h; h *= h; h *= h; const h2 = h * h * h * h;      // h = ^16, h2 = ^64
        lum[off + i] = (.40 + .22 * (.5 + .5 * haut)) * ao + .92 * dif * (.55 + .45 * nl0) * (.72 + .28 * ao); spec[off + i] = (.24 * h2 + .10 * h) * ao + .06 * (1 - w) ** 3; }
    }
    return Her.G_[R] = { R, H, LB, W, N, lum, spec, alpha };
  },
  GAMMA: Array.from({ length: 1301 }, (_, i) => { const v = i / 1000; return 255 * Math.min(1, (v > .8 ? .8 + (1 - Math.exp(-(v - .8) / .25)) * .22 : v)) ** (1 / 2.2); }),
  atlas(c, R) {
    const cle = c + R; if (Her.A_[cle]) return Her.A_[cle]; const { H, W, N, lum, spec, alpha } = Her.grain(R), n = W * H, cv = document.createElement('canvas'); cv.width = W; cv.height = H * N; const g = cv.getContext('2d'), im = g.createImageData(W, H * N), d = im.data, C = rgb(c).map(v => (v / 255) ** 2.2), G = Her.GAMMA;
    for (let k = 0; k < N; k++) for (let i = 0; i < n; i++) { if (!alpha[i]) continue; const o = k * n + i, q = 4 * o, l = lum[o], s = spec[o]; for (let e = 0; e < 3; e++) d[q + e] = G[Math.min(1300, (C[e] * l + s) * 1000) | 0]; d[q + 3] = alpha[i]; }
    g.putImageData(im, 0, 0); return Her.A_[cle] = cv;
  },
  /* the rope along the points P. w = thickness (units), c = colour, or pieces [[from, to, colour], ...] in parts of its length (0 to 1).
     o: al, larg(u) = how much thicker or thinner at the part u, bouts: 0 = cut ends, ombre: 0 = no shadow */
  corde(P, w, c, o = {}) {
    const al = o.al ?? 1; if (al < .02 || P.length < 2 || w <= 0) return; if (al < .985) return D.groupe(al, () => Her.corde(P, w, c, { ...o, al: 1 }));
    const g = D.g, d = w * D.u, M = Array.isArray(c) ? c : [[0, 1, c]], X = P.map(p => [D.X(p[0]), D.Y(p[1])]), l = [0]; for (let i = 1; i < X.length; i++) l.push(l[i - 1] + Math.hypot(X[i][0] - X[i - 1][0], X[i][1] - X[i - 1][1])); const T = l[l.length - 1]; if (T < .3) return;
    if (o.ombre !== 0) Her.ombre(P, w); if (d * D.k < (o.simple || 4.2)) { const R = Bio.route(P); for (const [a, b, q] of M) { const n = Math.max(2, Math.ceil((b - a) * P.length * 1.5)), Q = Array.from({ length: n + 1 }, (_, i) => R.en(a + (b - a) * i / n).slice(0, 2)); D.ligne(Q, sombre(q, .12), w, 1); D.ligne(Q.map(([x, y]) => [x - w * .1, y + w * .14]), clair(q, .22), w * .45, 1); } return; }
    const R = d * D.k < 26 ? 10 : d * D.k < 56 ? 20 : 40, G = Her.grain(R), at = v => M.find(m => v >= m[0] - 1e-6 && v <= m[1] + 1e-6) || M[M.length - 1], fin = d * D.k < 16, pas = Math.max(1.2, d * (fin ? .22 : .10)), seuil = fin ? .20 : .11, n = Math.max(2, Math.ceil(T / pas)), Q = []; let a = 1;
    for (let i = 0; i <= n; i++) { const f = T * i / n; while (a < l.length - 1 && l[a] < f) a++; const k = cl((f - l[a - 1]) / (l[a] - l[a - 1] || 1)); Q.push([L(X[a - 1][0], X[a][0], k), L(X[a - 1][1], X[a][1], k), i / n]); }
    const larg = o.larg || (() => 1), ang = i => { const p = Q[Math.max(0, i)], q = Q[Math.min(n, i + 1)]; return Math.atan2(q[1] - p[1], q[0] - p[0]); }, ecart = (p, q) => Math.abs(Math.atan2(Math.sin(p - q), Math.cos(p - q))), ligneDe = t => mod(Math.round(-t / (2 * Math.PI) * G.N), G.N) * G.H;
    const pose = (cv, x, y, t, sx, sw, dx, dw, h) => { g.save(); g.translate(x, y); g.rotate(t); g.drawImage(cv, sx, ligneDe(t), sw, G.H, dx, -h / 2, dw, h); g.restore(); };
    g.globalAlpha = 1; const S = [];                                                              // S = the straight pieces of the way: from, to, colour, thickness, direction
    const bout = (i, t, debut) => { const e = d * larg(Q[i][2]) / (2 * R), cv = Her.atlas(at(Q[i][2])[2], R); debut ? pose(cv, Q[i][0], Q[i][1], t, 0, R + 3, -(R + 2) * e, (R + 3) * e, G.H * e) : pose(cv, Q[i][0], Q[i][1], t, R + 1 + G.LB, R + 3, -e, (R + 3) * e, G.H * e); };
    for (let i = 0, s0 = 0; i < n;) {
      const m = at(Q[i][2] + .3 / n), w0 = larg(Q[i][2] + .5 / n), e = d * w0 / (2 * R), t0 = ang(i), reste = G.LB - s0; let j = i + 1;
      while (j < n && ecart(ang(j), t0) < seuil && at(Q[j][2] + .3 / n) === m && Math.abs(larg(Q[j][2] + .5 / n) - w0) < .035 && Math.hypot(Q[j + 1][0] - Q[i][0], Q[j + 1][1] - Q[i][1]) / e < reste) j++;
      const x = Q[j][0] - Q[i][0], y = Q[j][1] - Q[i][1], L_ = Math.hypot(x, y); S.push({ i, j, m, e, t: Math.atan2(y, x), L_, s0 }); s0 += L_ / e; if (s0 >= G.LB - 2) s0 = 0; i = j;
    }
    if (o.bouts !== 0) bout(0, S[0].t, true);
    S.forEach((q, k) => { const pli = z => z ? R * Math.tan(Math.min(1.3, ecart(q.t, z.t)) / 2) : 0, v0 = Math.min(R, .6 / D.k / q.e + pli(S[k - 1])), v1 = Math.min(R, .6 / D.k / q.e + pli(S[k + 1])); pose(Her.atlas(q.m[2], R), Q[q.i][0], Q[q.i][1], q.t, R + 2 + q.s0 - v0, q.L_ / q.e + v0 + v1, -v0 * q.e, q.L_ + (v0 + v1) * q.e, G.H * q.e); });
    if (o.bouts !== 0) bout(n, S[S.length - 1].t, false);
  },
  ombre(P, w, al = 1) { const Q = P.map(([x, y]) => [x + .08 * w + .02, y - .20 * w - .03]); D.ligne(Q, 'rgba(27,22,51,.055)', w * 1.42, al); D.ligne(Q, 'rgba(27,22,51,.085)', w * 1.12, al); },

  /* ---- one chromosome ----
     Her.chromo({ x, y,             its centromere
       c, c2                        colour of the left and of the right sister chromatid (c2 = c when it is not given): '#d6438f', or pieces [[0, .3, Her.MERE], [.3, 1, Her.PERE]] from the tip of the short arm to the tip of the long arm
       p, q, w                      length of the short arm, of the long arm, thickness (units)
       deux: 0 or 1                 two sister chromatids held at the centromere.   ecart: 0 = side by side, 1 = open like an X
       rot                          0 = it stands, short arm up
       tire: -1 to 1                its arms trail behind because the centromere is pulled to the left (-1) or to the right (1) of the standing chromosome
       fil: { k, x, y, r, g }       k = 1: a loose thread in the circle (x, y, r), k = 0: a short thick chromosome. g = another number, another way through the circle
       genes: [{ u, c, l, s, dx }]  a ring of colour at the part u, with a letter beside it (s = -1 left chromatid only, 1 right only, 0 both; dx = distance of the letter, 0 = no letter)
       al, kin: 0 to 1              kinetochores, the plates where the fibres hold })
     It gives back { lieu(u, s) } = the place of the part u of the chromatid s, for a label or a fibre */
  brin(o, s) {
    const p = o.p ?? 1, q = o.q ?? 1.5, w = o.w ?? .42, e = o.ecart ?? .55, rot = o.rot || 0, deux = o.deux ? 1 : 0, n = 20, bras = (haut, long) => {
      const O = [], T = o.traine != null ? Math.sign(o.traine) * Math.asin(Math.min(.95, Math.abs(o.traine) / (long * .9))) : (o.tire || 0) * 1.12; let x = 0, y = 0; for (let i = 0; i <= n; i++) { const u = i / n, v = (i + .5) / n; O.push([x + s * deux * w * (.33 + .19 * ez(u * long / w / .7)), y]); const a = s * deux * e * .62 * ez(v * 3.4) * (1 - .55 * v) - T * (.12 + .88 * ez(v * long / w / 2.1)), k = long / n; x += Math.sin(a) * k; y += (haut ? 1 : -1) * Math.cos(a) * k; } return O; };
    const H = bras(true, p).reverse(), B = bras(false, q), c = Math.cos(rot), z = Math.sin(rot); let P = [...H, ...B.slice(1)].map(([x, y]) => [x * c - y * z, x * z + y * c]);
    const f = o.fil; if (f && f.k > .001) { const R = Bio.route(P), k = ez(f.k), N = Math.round(60 + 130 * k), g = f.g || 1, h = i => hasard(g * 13.7 + i * 5.1), a2 = cl(k * 1.5 - .15), a3 = cl(k * 2 - .8), S = h(1) < .5 ? 1 : -1, C = [[.50, S * (.7 + .5 * h(2)), h(3)], [.24 * a2, -S * (2 + .8 * h(4)), h(5)], [.20 * a3, S * (8 + 2 * h(6)), h(7)]];
      P = Array.from({ length: N + 1 }, (_, i) => { const u = i / N, a = R.en(u); let x = 0, y = 0; C.forEach(([m, n, d], j) => { const t = 2 * Math.PI * (n * u + d), z = j > 1 ? m * (1 + .45 * Math.sin(2 * Math.PI * (2.3 * u + h(9)))) : m; x += z * Math.cos(t); y += z * Math.sin(t); }); return [L(a[0], f.x - o.x + f.r * x + s * .045 * deux, k), L(a[1], f.y - o.y + f.r * y - s * .025 * deux, k)]; }); }
    return P;
  },
  chromo(o) {
    const al = o.al ?? 1, w = o.w ?? .42, deux = o.deux ? 1 : 0, S = deux ? [-1, 1] : [0], B = S.map(s => Her.brin(o, s)), k = o.fil ? ez(o.fil.k) : 0, W = L(w, Math.min(w, .045 + w * .09), Math.pow(k, .5)), Lt = (o.p ?? 1) + (o.q ?? 1.5), uc = (o.p ?? 1) / Lt, r = .34 * w / Lt * 2.0, R = B.map(P => Bio.route(P)), lieu = (u, s = 0) => { const [x, y, a] = R[deux ? (s > 0 ? 1 : 0) : 0].en(u); return [o.x + x, o.y + y, a]; }; if (al < .02) return { lieu };
    const larg = u => 1 - .30 * (1 - k) * Math.exp(-(((u - uc) / r) ** 2));
    const f = () => { if (k < .6) for (const P of B) Her.ombre(P, W); if (deux && k < .5) { const a = R[0].en(uc), b = R[1].en(uc), t = o.c2 || o.c || Her.MERE; Her.corde([a, b], W * .62, Array.isArray(t) ? (t.find(m => uc <= m[1]) || t[0])[2] : t, { ombre: 0 }); } S.forEach((s, i) => Her.corde(B[i], W, i && o.c2 ? o.c2 : o.c || Her.MERE, { larg, ombre: 0, simple: k > .02 ? 9 : 0 }));
      for (const G of o.genes || []) S.forEach((s, i) => { if (G.s && s && G.s !== s) return; const [x, y, a] = R[i].en(G.u), nx = -Math.sin(a), ny = Math.cos(a), h = W * .545, l = W * (G.h || .30), g = D.g; g.save(); g.translate(D.X(x), D.Y(y)); g.rotate(-a); const X = l * D.u, Y = h * D.u, q = g.createLinearGradient(0, -Y, 0, Y), up = nx * -.46 + ny * .66 > 0; q.addColorStop(up ? 0 : 1, clair(G.c, .30)); q.addColorStop(up ? .4 : .6, G.c); q.addColorStop(up ? 1 : 0, sombre(G.c, .38)); g.fillStyle = q; g.beginPath(); if (g.roundRect) g.roundRect(-X / 2, -Y, X, 2 * Y, Math.min(X, Y) * .42); else g.rect(-X / 2, -Y, X, 2 * Y); g.fill(); g.restore(); });
      if (o.kin > .02) S.forEach((s, i) => { const [x, y] = R[i].en(uc), d = deux ? s * w * .26 : 0, c = Math.cos(o.rot || 0), z = Math.sin(o.rot || 0); D.ball('#f2c14a', x + d * c, y + d * z, w * .26, o.kin); }); };
    if (o.fil && o.fil.k > .001 && o.fil.k < .999) al < .985 ? D.groupe(al, () => D.monde(o.x, o.y, 1, f)) : D.monde(o.x, o.y, 1, f);
    else { let l = 9, b = 9, d = -9, h = -9; for (const P of B) for (const [x, y] of P) { l = Math.min(l, x); d = Math.max(d, x); b = Math.min(b, y); h = Math.max(h, y); } const m = W * .72 + .06; Her.garde('c' + JSON.stringify([o.p, o.q, w, o.ecart, o.tire, o.traine, o.rot, deux, o.c, o.c2, o.kin, (o.genes || []).map(G => [G.u, G.c, G.s, G.h]), o.fil && o.fil.k > .5 && [o.fil.x - o.x, o.fil.y - o.y, o.fil.r, o.fil.g]], (_, v) => typeof v === 'number' ? Math.round(v * 500) / 500 : v), o.x, o.y, [l - m, b - m - W * .2, d + m, h + m], f, al); }
    for (const G of o.genes || []) if (G.l && G.dx !== 0) { const s = G.s || (deux ? 1 : 0), [x, y] = lieu(G.u, s), d = G.dx ?? (.62 + w * .5), rot = o.rot || 0; Her.jeton(G.l, x + Math.cos(rot) * d, y + Math.sin(rot) * d, G.r || .34, { al, dom: G.dom, c: G.jc || G.c, fg: G.fg }); }
    return { lieu };
  },
  /* the 23 human chromosomes: length in millions of base pairs, place of the centromere (part of the length from the tip of the short arm), and dark bands seen under the microscope (simplified) */
  HUMAIN: {
    1: [248, .50, [.06, .17, .26, .37, .55, .65, .75, .86, .95]], 2: [242, .39, [.05, .13, .22, .30, .46, .55, .64, .72, .80, .88]], 3: [198, .46, [.08, .18, .37, .54, .61, .72, .84, .94]], 4: [190, .26, [.05, .15, .34, .43, .52, .60, .69, .78, .86, .95]], 5: [181, .27, [.06, .14, .35, .44, .52, .61, .72, .84, .92]], 6: [171, .36, [.04, .10, .30, .45, .55, .64, .72, .82, .90]], 7: [159, .38, [.05, .14, .29, .50, .60, .75, .91]], X: [156, .39, [.09, .20, .34, .50, .65, .75, .88]],
    8: [145, .31, [.07, .17, .40, .50, .61, .71, .84]], 9: [138, .31, [.06, .17, .24, .47, .58, .72, .85]], 11: [135, .40, [.08, .22, .31, .55, .67, .78, .90]], 10: [134, .30, [.08, .20, .36, .49, .62, .74, .88]], 12: [133, .27, [.07, .17, .37, .50, .60, .70, .82]], 13: [114, .16, [.30, .42, .53, .66, .78, .90]], 14: [107, .16, [.26, .37, .50, .64, .80, .92]], 15: [102, .19, [.29, .40, .55, .68, .84]], 16: [90, .41, [.14, .28, .50, .64, .82]], 17: [83, .30, [.13, .42, .60, .86]], 18: [80, .23, [.10, .38, .56, .78]], 20: [64, .43, [.18, .33, .60, .84]], 19: [59, .44, [.40, .50]], Y: [57, .18, [.32, .62, .82]], 22: [51, .29, [.48, .72]], 21: [47, .28, [.46, .72]]
  },
  /* a human chromosome as a karyotype shows it, standing on its centromere at (x, y). n = its name, h = height in units of chromosome 1. o: c, w, al, rot, deux, bandes = colour of the bands (0: none) */
  humain(n, x, y, h, o = {}) {
    const [mb, ce, B] = Her.HUMAIN[n], l = h * (.16 + .84 * mb / 248), c = o.c || '#8d86b8', f = o.bandes === 0 ? 0 : o.bandes || sombre(c, .46), M = []; let a = 0; const e = .036 * 248 / mb * .62; if (f) for (const b of B) { const p = Math.max(a, b - e / 1), q = Math.min(1, b + e / 1); if (p > a) M.push([a, p, c]); M.push([p, q, f]); a = q; } M.push([a, 1, c]);
    return Her.chromo({ x, y, p: l * ce, q: l * (1 - ce), w: o.w || h * .13, c: M, deux: o.deux ?? 0, ecart: o.ecart ?? .10, rot: o.rot, al: o.al, tire: o.tire });
  },

  /* ---- cells ---- */
  /* the outline of a cell of radius r, or of two cells whose middles are d apart, joined by a neck of half width n (n = r: no waist yet, 0: cut). In pixels, on the path of the canvas */
  contour(x, y, r, d = 0, n = r, rot = 0, r2 = r) {
    const g = D.g, u = D.u, X = D.X(x), Y = D.Y(y), h = d / 2; g.beginPath(); const T = (a, b) => { const c = Math.cos(-rot), s = Math.sin(-rot); return [X + (a * c + b * s * 1) * u, Y + (a * s - b * c) * u]; };
    if (d < .01) { g.arc(X, Y, Math.max(.1, r * u), 0, 7); return; }
    if (n < .02 && h >= r - .01) { for (const s of [-1, 1]) { const [a, b] = T(s * h, 0); g.moveTo(a + r * u, b); g.arc(a, b, r * u, 0, 7); } return; }
    n = Math.min(n, r * .995); const f = (h * h + n * n - r * r) / (2 * (r - n)), P = []; if (f <= .02 || !isFinite(f)) { const m = Math.sqrt(Math.max(0, r * r - h * h)), a = Math.asin(cl(m / r)); for (let i = 0; i <= 40; i++) { const t = a + (2 * Math.PI - 2 * a) * i / 40; if (h < r) P.push([h + r * Math.cos(Math.PI - t) * 1, r * Math.sin(Math.PI - t)]); } }
    else { const H = n + f, a = Math.atan2(H, -h), N = 26; for (let i = 0; i <= N; i++) { const t = a - i / N * 2 * a; P.push([h + r * Math.cos(t), r * Math.sin(t)]); } const b0 = Math.atan2(H, -h) - Math.PI; for (let i = 1; i < 14; i++) { const t = (Math.PI + b0 * 0) , k = i / 14, A = Math.atan2(-(-H + 0) + 0, h); } const e = Math.atan2(H, h); for (let i = 1; i < 16; i++) { const t = e + (Math.PI - 2 * e) * i / 16; P.push([0 + f * Math.cos(t), -H + f * Math.sin(t)]); } }
    const Q = [...P, ...P.map(([a, b]) => [-a, -b])]; Q.forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](...T(a, b))); g.closePath();
  },
  /* the cell. o: al, d, n, rot (see contour), c = inside, bord = colour of its skin, e = thickness of the skin, ombre. dedans() draws what is in it */
  cellule(x, y, r, o = {}, dedans) {
    const al = o.al ?? 1; if (al < .02 || r < .02) return; if (al < .985) return D.groupe(al, () => Her.cellule(x, y, r, { ...o, al: 1 }, dedans));
    const g = D.g, u = D.u, d = o.d || 0, n = o.n ?? r, rot = o.rot || 0, c = o.c || Her.CELLULE, b = o.bord || Her.BORD, e = o.e || Math.max(.07, r * .055), T = q => Her.contour(x, y, Math.max(.02, r - q), d, Math.max(0, n - q), rot), M = d > .05 ? [-1, 1].map(s => [x + s * d / 2 * Math.cos(rot), y + s * d / 2 * Math.sin(rot)]) : [[x, y]];
    if (o.ombre !== 0) for (const [a, q] of M) D.pic('ombre', a + .1, q - r * .20, r * 3.0, .40 * (o.ombre ?? 1) / (M.length > 1 && d < r ? 1.6 : 1));
    g.save(); g.lineJoin = 'round'; T(0); g.fillStyle = b; g.fill(); T(e * .55); const [mx, my] = [D.X(x), D.Y(y)], q = g.createRadialGradient(mx - r * u * .22, my - r * u * .30, r * u * .12, mx, my, (r + d / 2) * u); q.addColorStop(0, clair(c, .65)); q.addColorStop(.62, c); q.addColorStop(1, melange(c, b, .40)); g.fillStyle = q; g.fill();
    for (const [z, l, k, a] of [[.18, .36, sombre(b, .30), .9], [.52, .44, b, 1], [.42, .16, clair(b, .55), .9]]) { T(e * z); g.globalAlpha = a; g.strokeStyle = k; g.lineWidth = e * l * u; g.stroke(); }
    g.globalAlpha = 1; if (dedans) { g.save(); T(e * .7); g.clip(); dedans(); g.restore(); } g.globalAlpha = .55; g.strokeStyle = '#fff'; g.lineCap = 'round'; g.lineWidth = e * .55 * u; for (const [a, q_] of M) { g.beginPath(); g.arc(D.X(a), D.Y(q_), (r - e * 2.1) * u, Math.PI * 1.10, Math.PI * 1.36); if (d < .05 || d > r * 1.3) g.stroke(); } g.restore(); g.globalAlpha = 1;
  },
  /* the nucleus. o.brise = 0 to 1: its envelope breaks into pieces. o.c = colour */
  noyau(x, y, r, al = 1, o = {}) {
    if (al < .02) return; const g = D.g, u = D.u, b = o.brise || 0, c = o.c || Her.NOYAU, X = D.X(x), Y = D.Y(y), N = 18; g.save(); const q = g.createRadialGradient(X - r * u * .3, Y - r * u * .35, r * u * .1, X, Y, r * u); q.addColorStop(0, clair(c, .92)); q.addColorStop(.75, clair(c, .74)); q.addColorStop(1, clair(c, .52)); g.globalAlpha = al * (1 - b) * .92; g.fillStyle = q; g.beginPath(); g.arc(X, Y, r * u, 0, 7); g.fill(); g.lineCap = 'round';
    for (let i = 0; i < N; i++) { const a = i / N * 2 * Math.PI, l = 2 * Math.PI / N * (.92 - .62 * b), R = r * (1 + .10 * b * (.5 + hasard(i))); for (const [k, w] of [[sombre(c, .25), .085], [c, .055], [clair(c, .5), .018]]) { g.globalAlpha = al * (1 - ez(cl(b * 1.5 - .5))); g.strokeStyle = k; g.lineWidth = w * u * (o.e || 1); g.beginPath(); g.arc(X, Y, R * u, a, a + l); g.stroke(); } } g.restore(); g.globalAlpha = 1;
  },
  /* a pole of the spindle: two small barrels at a right angle, and short rays */
  pole(x, y, al = 1, z = 1, rot = 0) { if (al < .02) return; for (let i = 0; i < 11; i++) { const a = i / 11 * 2 * Math.PI + rot; D.ligne([[x + Math.cos(a) * .2 * z, y + Math.sin(a) * .2 * z], [x + Math.cos(a) * .62 * z, y + Math.sin(a) * .62 * z]], Her.FUSEAU, .035 * z, al * .45); } D.tube([[x - .17 * z, y - .05 * z], [x + .13 * z, y + .05 * z]], .17 * z, '#e0a02c', al); D.tube([[x + .09 * z, y - .20 * z], [x + .17 * z, y + .02 * z]], .15 * z, '#eab54c', al); },
  /* the fibres that run from pole to pole. A, B = the poles, n = how many, h = half height of the spindle, k = 0 to 1 how long they have grown */
  fuseau(A, B, o = {}) { const al = o.al ?? 1, k = o.k ?? 1, n = o.n || 7, h = o.h || 1.8; if (al < .02 || k <= 0) return; const dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l; for (let i = 0; i < n; i++) { const f = (i / (n - 1) - .5) * 2 * h, m = [(A[0] + B[0]) / 2 + nx * f * 1.32, (A[1] + B[1]) / 2 + ny * f * 1.32], arc = (p, q) => Array.from({ length: 25 }, (_, j) => { const u = L(p, q, j / 24); return [0, 1].map(z => (1 - u) ** 2 * A[z] + 2 * u * (1 - u) * m[z] + u * u * B[z]); }); for (const P of k >= 1 ? [arc(0, 1)] : [arc(0, k * .5), arc(1, 1 - k * .5)]) { D.ligne(P, Her.FUSEAU, .055, al * .55); D.ligne(P, clair(Her.FUSEAU, .45), .02, al * .7); } } },
  /* a fibre from a pole to a kinetochore. k = 0 to 1: how much of the way it has grown */
  fibre(A, P, al = 1, k = 1) { if (al < .02 || k <= 0) return; const Q = mix(A, P, k); D.ligne([A, Q], sombre(Her.FUSEAU, .12), .085, al); D.ligne([A, Q], clair(Her.FUSEAU, .5), .03, al); },

  /* ---- a whole cell that divides: one number says where it is ----
     mitosis: 0 = between two divisions, 1 = its DNA is copied, 2 = prophase, 3 = metaphase, 4 = anaphase, 5 = telophase, 6 = two cells.
     (x, y) = middle, z = 1: the cell has a radius of 3.3. It takes 11 units of width at the end.
     o: al, C(j) = colours of the chromosome j (0 long mother, 1 long father, 2 short father, 3 short mother), genes(j), cell = 0: only what is inside, spin = 0: no spindle, k = thickness of the chromosomes. It gives back lieu(j, s) = place of the centromere of the chromatid s (-1, 1) */
  /* the name under which a whole dividing cell is kept. Functions in o (C, genes) need a name of their own: o.cle */
  cle_(m, f, z, o) { if ((o.C || o.genes) && o.cle == null) return null; return m + JSON.stringify([Math.round(f * 500) / 500, Math.round(z * 200) / 200, o], (k, v) => k === 'al' ? undefined : typeof v === 'number' ? Math.round(v * 500) / 500 : v); },
  LONG: { p: .56, q: .86 }, COURT: { p: .36, q: .50 },
  mitose(f, x, y, z = 1, o = {}) {
    const al = o.al ?? 1, kk = (a, b) => ez((f - a) / (b - a)), J = [['LONG', 0, 2.24, -.95, .75, .35], ['LONG', 1, .41, .85, .80, -.35], ['COURT', 1, -1.14, .80, -1.0, .6], ['COURT', 0, -2.32, -.80, -1.0, -.5]], an = kk(3, 4), te = kk(4, 5.2), d = 1.5 * kk(3.15, 4) + 4.2 * kk(4, 5.7), r = L(3.3, 2.62, kk(3.2, 5.7)), n = r * (1 - kk(4, 5.6)), P = {}, lieu = (j, s = 0) => { const [px, py] = P[j + '' + s] || P[j + '0'] || P[j + '1']; return [x + px * z, y + py * z]; };
    const pole = s => [s * keys(f, .9, [[1.1, 2.1, 1.9], [2.1, 3, 2.62], [3.1, 4, 3.15], [4, 5.5, 3.6]]), keys(f, 2.35, [[1.1, 2.1, 1.3], [2.1, 2.9, 0]])], po = kk(.7, 1.1) * (1 - kk(4.9, 5.4)), brise = kk(1.75, 2.5), S = f > 3.02 ? [-1, 1] : [0];
    for (let j = 0; j < 4; j++) { const [t, , ym, xp, yp] = J[j], X = xp * (1 - kk(2.1, 3)), Y = L(yp, ym, kk(2.1, 3)); for (const s of S) P[j + '' + s] = s ? [s * (.10 + 1.62 * an + 1.16 * te), Y * (1 - .34 * an) * (1 - .12 * te)] : [X, Y]; }
    const dans = () => {
      if (f < 2.55) Her.noyau(0, 0, 2.0, 1, { brise }); if (f > 4.55) for (const s of [-1, 1]) Her.noyau(s * (.10 + 1.62 + 1.16), 0, 1.62, kk(4.6, 5.3), { brise: 1 - kk(4.6, 5.4) });
      if (o.spin !== 0) { const k = kk(1.6, 2.7), af = k * (1 - kk(4.3, 5)); Her.fuseau(pole(-1), pole(1), { al: af, k, h: 2.0 * (1 - .4 * an) }); const fk = kk(2.2, 2.9) * (1 - kk(4.1, 4.7)); if (fk > .02) for (let j = 0; j < 4; j++) for (const s of [-1, 1]) { const q = P[j + '' + s] || P[j + '0']; Her.fibre(pole(s), [q[0] + (S.length > 1 ? 0 : s * .09), q[1]], fk, kk(2.1, 2.8)); } for (const s of [-1, 1]) Her.pole(...pole(s), po, .8, s); }
      for (let j = 0; j < 4; j++) { const [t, pa, , , , ro] = J[j], T = Her[t], C = o.C ? o.C(j) : pa ? Her.PERE : Her.MERE, w = .27 * (o.k || 1), G = { ...T, w, genes: o.genes && o.genes(j) }; for (const s of S) { const [px, py] = P[j + '' + s], fil = f < 2 ? { k: 1 - kk(1.05, 1.95), x: px * .92, y: py * .92, r: 1.12, g: j + 1 } : f > 4.7 ? { k: kk(4.9, 6), x: px + (j % 2 ? .5 : -.5) * 1, y: py * .62, r: .82, g: j + 1 } : null;
        Her.chromo({ ...G, x: px, y: py, c: Array.isArray(C[0]) && C.length === 2 && !Array.isArray(C[0][0]) ? C[0] : C, rot: ro * (1 - kk(2.1, 2.9)), deux: s ? 0 : f > .5 ? 1 : 0, ecart: .5 * (1 - .75 * kk(2.3, 3)), traine: s ? s * 1.75 * an : undefined, kin: kk(2, 2.5) * (1 - kk(4.4, 5)), fil }); } }
    };
    const tout = () => o.cell === 0 ? dans() : Her.cellule(0, 0, r, { d, n: f >= 5.6 ? 0 : n, c: o.c, bord: o.bord }, dans), cle = Her.cle_('mi', f, z, o); if (cle) Her.garde(cle, x, y, [-7.2 * z, -5.6 * z, 7.2 * z, 4.6 * z], () => D.monde(0, 0, z, tout), al); else D.groupe(al, () => D.monde(x, y, z, tout)); return { lieu, r: r * z, d: d * z };
  },
  /* meiosis: 0 = before, 1 = DNA copied, 2 = the pairs have found each other, 3 = metaphase I, 4 = anaphase I, 5 = two cells, 6 = metaphase II, 7 = anaphase II, 8 = four cells (9 = their nuclei).
     o.sens = [1, 1] or -1: for each pair (0 long, 1 short), 1 = the chromosome of the mother goes to the left.  o.ech = [a, b]: 0 to 1, how far the exchange of tips has gone in each pair, o.lieux = [part where the long pair is cut, the short one]
     o.erreur = { i: pair, div: 1 or 2, vers: side } = this pair does not separate at the first division, or the chromatids of its chromosome (h = 0 mother, 1 father) at the second.
     o.plante = a plant cell: no stars at the poles; give it its colours with o.c and o.bord.
     It takes 11 x 8.9 units at the end. It gives back lieu(i, h, s) and cellules = the middles of the cells */
  meiose(f, x, y, z = 1, o = {}) {
    const al = o.al ?? 1, kk = (a, b) => ez((f - a) / (b - a)), sens = o.sens || [1, 1], ech = o.ech || [0, 0], U = o.lieux || [.80, .22], E = o.erreur || {}, T = [{ p: .74, q: 1.12 }, { p: .46, q: .66 }], TT = (i, h) => o.tailles && o.tailles[i] ? o.tailles[i][h] : T[i], w = .34 * (o.k || 1), DX = 2.85, DY = 2.16;
    const cote = (i, h) => E.i === i && E.div === 1 ? (E.vers || -1) : (h ? 1 : -1) * sens[i], haut = (i, h, s) => E.i === i && E.div === 2 && E.h === h ? (E.vers || 1) : s, d1 = 1.6 * kk(3.2, 4) + 4.1 * kk(4, 4.95), r1 = L(3.3, 2.62, kk(3.3, 4.95)), n1 = r1 * (1 - kk(3.95, 4.85)), d2 = 1.3 * kk(6.15, 7) + (2 * DY - 1.3) * kk(7, 7.95), r2 = L(2.62, 2.08, kk(6.3, 7.95)), n2 = r2 * (1 - kk(6.95, 7.85));
    const H = []; for (const i of [0, 1]) for (const h of [0, 1]) H.push({ i, h, a: cote(i, h), g: (h ? 1 : -1) * sens[i] });                      // g = the side where it stands beside its partner
    const rang = {}, places = L_ => { const W = L_.map(c => (TT(c.i, c.h).p + TT(c.i, c.h).q) + w * 1.6), t = W.reduce((a, b) => a + b, 0), k = Math.min(1, 4.5 / t); let q = -t / 2; L_.forEach((c, n) => { rang[c.i + '' + c.h] = [(q + W[n] * TT(c.i, c.h).p / (TT(c.i, c.h).p + TT(c.i, c.h).q)) * k, k]; q += W[n]; }); }; for (const a of [-1, 1]) places(H.filter(c => c.a === a));
    const loin = f >= 4.9, P = {}, rot2 = kk(4.95, 5.8), an2 = kk(6.05, 7), fin = kk(7, 8), quatre = {}; for (const a of [-1, 1]) for (const b of [-1, 1]) { const L_ = []; for (const c of H) if (c.a === a) for (const s of [-1, 1]) if (haut(c.i, c.h, s) === b) L_.push([c, s]); L_.forEach(([c, s], n) => { quatre[c.i + '' + c.h + s] = [(n - (L_.length - 1) / 2) * Math.min(1.15, 2.6 / L_.length), L_.length]; }); }
    for (const c of H) {
      const { i, h, a, g } = c, k = i + '' + h, tete = i ? [.86, -.74, -.18] : [-.74, .36, .12], inter = [[-.85, .8], [.85, .7], [-.7, -.9], [.8, -.95]][2 * i + h], pa = kk(1.42, 2), al1 = kk(2.4, 3), an1 = kk(3.05, 4), te1 = kk(4, 4.95), y3 = i ? -1.45 : 1.05, cr = Math.cos(tete[2]), sr = Math.sin(tete[2]);
      let X = L(inter[0], tete[0] + g * .40 * cr, pa), Y = L(inter[1], tete[1] + g * .40 * sr, pa), ro = L([.4, -.5, -.6, .5][2 * i + h], tete[2], pa); X = L(X, g * .42, al1); Y = L(Y, y3, al1); ro = L(ro, 0, al1); X = L(X, a * 1.72 + (a !== g ? -a * .0 : 0), an1); Y = L(Y, y3 * .72 + (E.i === i && E.div === 1 ? (h ? -.50 : .50) * (i ? 1 : -1) : 0), an1);
      const [ox, sc] = rang[k], mx = a * DX; const e1 = E.div === 1 && a === (E.vers || -1), es = E.i ? 1 : -1; X = L(X, mx + (e1 ? (i === E.i ? es * (h ? 1.30 : .34) : -es * .98) : i ? .62 : -.62), te1); Y = L(Y, y3 * .62, te1); X = L(X, mx + ox, rot2); Y = L(Y, 0, rot2); ro = L(ro, Math.PI / 2, rot2);
      for (const s of [-1, 1]) { const b = haut(i, h, s), [qx] = quatre[k + s]; let sx = X + (E.i === i && E.div === 2 && E.h === h ? s * .46 * an2 : 0), sy = Y + (f > 6 ? b * (.10 + 1.38 * an2) : 0), sr2 = ro; sx = L(sx, mx + qx, fin); sy = L(sy, b * DY + (i ? -.05 : .1), fin); sr2 = L(sr2, b > 0 ? 0 : Math.PI, fin * 1); P[k + s] = { x: sx, y: sy, rot: sr2, b, sc: L(1, sc, rot2) }; } P[k] = { x: X, y: Y, rot: ro, sc: L(1, sc, rot2), a, g, an1, te1 };
    }
    const coul = (i, h, s) => { if (o.gris === i) return '#aaa6cd'; const own = h ? Her.PERE : Her.MERE, aut = h ? Her.MERE : Her.PERE, g = (h ? 1 : -1) * sens[i], int = s === -g, u = U[i], e = ech[i]; if (!int || e < .5) return own; return u > .5 ? [[0, u, own], [u, 1, aut]] : [[0, u, aut], [u, 1, own]]; };
    const chrom = (i, h) => { const k = i + '' + h, q = P[k], base = { p: TT(i, h).p * q.sc, q: TT(i, h).q * q.sc, w }, kin = kk(2.2, 2.7) * (1 - kk(4.2, 4.8)) + kk(5.3, 5.8) * (1 - kk(7.2, 7.7)), fil = f < 1.6 ? { k: 1 - kk(1.05, 1.55), x: q.x * .95, y: q.y * .95, r: 1.1, g: 2 * i + h + 1 } : null, G = o.genes ? o.genes(i, h) : null;
      if (f <= 6.02) return Her.chromo({ ...base, x: q.x, y: q.y, rot: q.rot, deux: f > .5 ? 1 : 0, ecart: L(.42, .12, kk(1.6, 2.1)) + .42 * kk(4.6, 5.4) - .3 * kk(5.4, 6), c: coul(i, h, -1), c2: coul(i, h, 1), traine: f > 3 && f < 5 ? q.a * 1.35 * q.an1 * (1 - q.te1) : undefined, kin, fil, genes: G });
      for (const s of [-1, 1]) { const p = P[k + s]; Her.chromo({ ...base, x: p.x, y: p.y, rot: p.rot, c: coul(i, h, s), traine: f < 8 ? p.b * (Math.abs(p.rot) > Math.PI / 2 + .01 ? 1 : 1) * 1.3 * an2 * (1 - kk(7, 7.6)) : undefined, kin: kin * .9, genes: G && G.filter(e => !e.s || e.s === s).map(e => ({ ...e, s: 0 })) }); } };
    const poles1 = s => [s * keys(f, .9, [[1.1, 2.2, 1.9], [2.2, 3, 2.62], [3.1, 4, 3.15]]), keys(f, 2.35, [[1.1, 2.2, 1.4], [2.2, 2.95, 0]])], dans1 = () => {
      if (f < 2.75) Her.noyau(0, 0, 2.05, 1, { brise: kk(2.0, 2.7) }); const po = kk(.7, 1.1) * (1 - kk(4.3, 4.8)), k = kk(1.9, 2.9), fk = kk(2.4, 2.95) * (1 - kk(4, 4.5)); Her.fuseau(poles1(-1), poles1(1), { al: k * (1 - kk(4.1, 4.7)), k, h: 2.0 });
      if (fk > .02) for (const c of H) { const q = P[c.i + '' + c.h]; for (const e of [-1, 1]) Her.fibre(poles1(c.a), [q.x + e * .1, q.y], fk * .9, kk(2.3, 2.9)); } if (!o.plante) for (const s of [-1, 1]) Her.pole(...poles1(s), po, .8, s); };
    const dans2 = a => () => { const po = kk(5, 5.5) * (1 - kk(7.3, 7.8)), pol = s => [a * DX, s * keys(f, 1.9, [[5.2, 6, 2.05], [6.1, 7, 2.5]])], k = kk(5.2, 5.9), fk = kk(5.5, 6) * (1 - kk(7, 7.5)); Her.fuseau(pol(-1), pol(1), { al: k * (1 - kk(7.1, 7.7)), k, h: 1.7 }); if (fk > .02) for (const c of H) if (c.a === a) for (const s of [-1, 1]) { const p = P[c.i + '' + c.h + s]; Her.fibre(pol(p.b), [p.x, p.y + (f <= 6.02 ? s * .11 : 0)], fk * .9, kk(5.4, 5.95)); } if (!o.plante) for (const s of [-1, 1]) Her.pole(...pol(s), po, .7, s + 1); };
    const fini = (a, b) => () => { if (f > 7.9) Her.noyau(a * DX, b * DY, 1.55, kk(8, 8.8), { brise: 1 - kk(8, 8.9) }); };
    const tout = () => { const cel = { c: o.c, bord: o.bord }; if (o.cell !== 0) { if (f < 4.9) Her.cellule(0, 0, r1, { ...cel, d: d1, n: f >= 4.85 ? 0 : n1 }, dans1); else for (const a of [-1, 1]) Her.cellule(a * DX, 0, r2, { ...cel, d: d2, n: f >= 7.85 ? 0 : n2, rot: Math.PI / 2 }, () => { dans2(a)(); fini(a, 1)(); fini(a, -1)(); }); } for (const c of [...H].sort((p, q) => (p.i - q.i))) chrom(c.i, c.h); }, cle = Her.cle_('me', f, z, o); if (cle) Her.garde(cle, x, y, [-7.4 * z, -7 * z, 7.4 * z, 5.6 * z], () => D.monde(0, 0, z, tout), al); else D.groupe(al, () => D.monde(x, y, z, tout));
    return { lieu: (i, h, s) => { const q = P[i + '' + h + (s && f > 6 ? s : '')]; return [x + q.x * z, y + q.y * z]; }, cellules: f < 4.9 ? [[x, y]] : f < 7.85 ? [[x - DX * z, y], [x + DX * z, y]] : [[-1, 1], [-1, -1], [1, 1], [1, -1]].map(([a, b]) => [x + a * DX * z, y + b * DY * z]), r: (f < 4.9 ? r1 : r2) * z };
  },

  /* ---- sperm ---- */
  /* the head is a 3D picture (3d-d/sperme), the tail beats. (x, y) = middle of the head, z = 1: head 1 unit long, a = direction. o: t, al, c = colour of the tail, n = number of its rhythm, l = length of the tail (1 = 4.3 heads; 9 is the true proportion of a human one), tete = opacity of the head */
  sperme(x, y, z = 1, a = 0, o = {}) {
    const al = o.al ?? 1; if (al < .02) return; const t = o.t || 0, n = o.n || 0, m = o.l ?? 1, f = 8.6 * (m > 1 ? .55 + .45 * m : m) * (m > 4 ? .62 : 1), c = Math.cos(a), s = Math.sin(a), l = 4.3 * z * m, N = m > 2 ? 60 : 33, P = Array.from({ length: N + 1 }, (_, i) => { const u = i / N, h = .40 * z * Math.min(1, m) * Math.min(1, u * 2.2 * Math.max(1, m)) * Math.sin(u * f - t * 9 + n * 2), X = -.34 * z - u * l; return [x + X * c - h * s, y + X * s + h * c]; });
    if (m > .02) for (let i = 0; i < 3; i++) { const Q = P.slice(i * N / 3, i * N / 3 + N / 3 + 1); D.tube(Q, [.15, .105, .062][i] * z, o.c || '#8fa6d8', al); } if (o.tete === 0) return; if (IMG.sperme) D.pic('sperme', x, y, 1.12 * z, al * (o.tete ?? 1), a); else D.ball('#9fb4e4', x, y, .4 * z, al);
  },

  /* ---- alleles, squares and families ---- */
  /* an allele: a round token with its letter. dom = 1: dark (dominant), 0: light (recessive). o: al, c = colour, fg = letter, lueur = 0 to 1 */
  jeton(l, x, y, r = .4, o = {}) {
    const al = o.al ?? 1; if (al < .02) return; const g = D.g, dom = o.dom ?? (l === l.toUpperCase()), c = o.c || (dom ? '#4b2f96' : '#e6defa'), X = D.X(x), Y = D.Y(y), R = r * D.u; if (o.lueur > .02) D.pic('halo', x, y, r * 4.2, al * o.lueur);
    g.globalAlpha = al * .20; g.fillStyle = INK; g.beginPath(); g.arc(X, Y + R * .14, R * 1.02, 0, 7); g.fill(); g.globalAlpha = al; const q = g.createRadialGradient(X - R * .35, Y - R * .42, R * .08, X, Y, R); q.addColorStop(0, clair(c, .38)); q.addColorStop(.6, c); q.addColorStop(1, sombre(c, .16)); g.fillStyle = q; g.beginPath(); g.arc(X, Y, R, 0, 7); g.fill(); g.lineWidth = R * .10; g.strokeStyle = sombre(c, dom ? .35 : .28); g.stroke(); g.globalAlpha = 1;
    D.big(l, x, y - r * .02, r * (String(l).replace(/\^/g, '').length > 1 ? .92 : 1.22), al, { c: o.fg || lisible(c), w: 750, note: false });
  },
  /* a Punnett square. (x, y) = middle of the boxes, c = size of a box, h = alleles on top, g = alleles down the left side.
     o: al, k(i, j) = 0 to 1: the two letters slide from the edges into the box of the column i and the row j; dans(i, j, x, y, c) draws under the letters; ch, cg = colours of the plates of the edges, r = size of the letters, bord(q) = 0 to 1: the letter q of the edges is there, noms = [name of the parent on top, on the left] */
  echiquier(x, y, c, h, g, o = {}) {
    const al = o.al ?? 1; if (al < .02) return null; const n = h.length, m = g.length, X = i => x + (i - (n - 1) / 2) * c, Y = j => y - (j - (m - 1) / 2) * c, r = o.r || c * .16, e = o.marge ?? c * .74, vu = o.bord || (() => 1), lettres = s => Array.isArray(s) ? s : [s], jet = (s, a, b, al_, q) => { const S = lettres(s), p = r * 2.04; S.forEach((l, i) => Her.jeton(l, a + (i - (S.length - 1) / 2) * p, b, r, { al: al_, ...(o.jeton ? o.jeton(l) : {}), ...q })); };
    D.carte(x, y, n * c + .16, m * c + .16, al); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const f = o.fond && o.fond(i, j); D.plaque(X(i), Y(j), c * .955, c * .955, f || '#f3f1fb', al, c * .08); }
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const k = o.k ? o.k(i, j) : 1; if (o.dans) o.dans(i, j, X(i), Y(j), c, k); if (k <= 0) continue; const ly = Y(j) + (o.ly ?? (o.dans ? .26 : 0)) * c, S = lettres(h[i]).length, d = r * (S > 1 ? 2.04 : 1.06), poids = l => l[0] === 'Y' ? 3 : (l[0] !== l[0].toUpperCase() ? 1 : 0) + (l.length > 1 && l.slice(-1) !== l.slice(-1).toUpperCase() ? .5 : 0), tour = (p, q) => poids(p) > poids(q) ? 1 : 0; if (S > 1) { const A = lettres(h[i]), B = lettres(g[j]); A.forEach((l, q) => { const p0 = [X(i) + (q - (S - 1) / 2) * r * 2.04, Y(0) + e], T_ = tour(l, B[q]), p1 = [X(i) + (q * 2 + T_ - (S - .5)) * r * 1.02 * .98 - r * .02, ly], a = mix(p0, p1, ez(k)); Her.jeton(l, a[0], a[1], r * L(1, .92, k), { al: al * cl(k * 6), ...(o.jeton ? o.jeton(l) : {}) }); const b0 = [X(0) - e + (q - (S - 1) / 2) * r * 2.04, Y(j)], b1 = [X(i) + (q * 2 + 1 - T_ - (S - .5)) * r * 1.02 * .98 - r * .02, ly], b = mix(b0, b1, ez(k)); Her.jeton(B[q], b[0], b[1], r * L(1, .92, k), { al: al * cl(k * 6), ...(o.jeton ? o.jeton(B[q]) : {}) }); }); }
      else { const T_ = tour(h[i], g[j]) ? -1 : 1, a = mix([X(i), Y(0) + e], [X(i) - T_ * d, ly], ez(k)), b = mix([X(0) - e, Y(j)], [X(i) + T_ * d, ly], ez(k)); jet(h[i], ...a, al * cl(k * 6)); jet(g[j], ...b, al * cl(k * 6)); } }
    for (let i = 0; i < n; i++) jet(h[i], X(i), Y(0) + e, al * vu(0, i)); for (let j = 0; j < m; j++) jet(g[j], X(0) - e, Y(j), al * vu(1, j)); return { X, Y, e };
  },
  /* a family tree. G = { id: [x, generation (1, 2, 3...), 'f' or 'm' or '?', state, name], ... }, C = [[parent, parent (or null), [children]], ...]
     o: x, y = place of x = 0 in the first generation, dx = one step to the right, dy = between two generations, r = size, w = width of the lines
        al(id) = opacity of a person, etat(id) = 0 to 1 (how much the colour has filled the shape), pt(id) = 0 to 1 (the dot of a carrier), c(id) or c = colour, nom(id) = label under the person (two lines with |), ncol, size, dn, nf = colour behind the label
        k(i) = 0 to 1: the lines of the couple i draw themselves, vif(id) = 0 to 1: a gold ring (vifc = another colour), couple(i) and enfants(i) = 0 to 1: these lines turn gold, sans = 1: lines only
     returns { P(id) = [x, y], voie(i, child, parent) = the points of the way from the parent down to the child } */
  famille(G, C, o = {}) {
    const r = o.r || .42, w = o.w || .07, ink = o.trait || '#3a3357', un = () => 1, zero = () => 0, P = id => [o.x + G[id][0] * o.dx, o.y - (G[id][1] - 1) * o.dy], al = o.al || un, k = o.k || un, f = v => typeof v === 'function' ? v : () => v;
    const noeud = i => { const [a, b] = C[i], p = P(a), q = b ? P(b) : p; return [(p[0] + q[0]) / 2, p[1], p[1] - o.dy * (o.barre || .5)]; };
    C.forEach(([a, b, E], i) => {
      const K = k(i), A = b ? Math.min(al(a), al(b)) : al(a), [m, y, h] = noeud(i), g1 = o.couple ? o.couple(i) : 0, g2 = o.enfants ? o.enfants(i) : 0, V = E.filter(e => al(e) > .02), T = (L_, c, z, q, u) => u > .02 && D.ligne(L_, c, z, q, { k: u });
      if (K <= .01) return; if (b) for (const [c, z, q] of [[ink, w, A], ['#f0a500', w * 2.1, A * g1]]) if (q > .02) T([P(a), P(b)], c, z, q, cl(K / .3));
      if (V.length) for (const [c, z, q] of [[ink, w, 1], ['#f0a500', w * 2.1, g2]]) if (q > .02) { const Q = q * Math.max(...V.map(al)); T([[m, y], [m, h]], c, z, Q, cl((K - .3) / .2)); const u = cl((K - .5) / .25); if (u > .02) for (const e of V) { const x = P(e)[0]; if (Math.abs(x - m) > .01) D.ligne([[m, h], [L(m, x, u), h]], c, z, q * al(e)); T([[x, h], P(e)], c, z, q * al(e), cl((K - .75) / .25)); } }
    });
    if (!o.sans) for (const id in G) Her.personne(G[id][2], ...P(id), r, { al: al(id), etat: o.etat ? o.etat(id) : G[id][3], pt: o.pt ? o.pt(id) : 0, c: f(o.c)(id), or: o.vif ? o.vif(id) : 0, orc: o.vifc, nom: o.nom ? o.nom(id) : G[id][4], ncol: o.ncol, nf: o.nf, size: o.size, dn: o.dn, mort: o.mort ? o.mort(id) : 0 });
    return { P, noeud, voie: (i, e, par) => { const [m, y, h] = noeud(i), p = P(par || C[i][0]), q = P(e); return [p, [m, y], [m, h], [q[0], h], q]; } };
  },
  /* a person in a pedigree: 'f' = circle, 'm' = square, '?' = diamond. etat: 0 to 1 = how full, pt: 0 to 1 = the dot of a carrier, or = gold ring */
  personne(s, x, y, r, o = {}) {
    const al = o.al ?? 1; if (al < .02) return; const g = D.g, X = D.X(x), Y = D.Y(y), R = r * D.u, c = o.c || '#4b2f96', e = o.etat === true ? 1 : +o.etat || 0;
    const trace = k => { g.beginPath(); if (s === 'f') g.arc(X, Y, R * k, 0, 7); else if (s === 'm') { const q = R * k * .90; D.rr(X - q, Y - q, 2 * q, 2 * q, R * .10); } else { const q = R * k * 1.12; g.moveTo(X, Y - q); g.lineTo(X + q, Y); g.lineTo(X, Y + q); g.lineTo(X - q, Y); g.closePath(); } }, plein = (a, b) => { const q = g.createRadialGradient(X - R * .4, Y - R * .5, R * .1, X, Y, R * 1.35); q.addColorStop(0, a); q.addColorStop(1, b); g.fillStyle = q; };
    if (o.or > .02) { g.globalAlpha = al * o.or; trace(1.42); g.fillStyle = o.orc || '#ffc233'; g.fill(); trace(1.20); g.fillStyle = '#fff'; g.fill(); }
    g.globalAlpha = al * .16; g.save(); g.translate(R * .05, R * .15); trace(1.03); g.fillStyle = INK; g.fill(); g.restore(); g.globalAlpha = al; trace(1); plein('#ffffff', '#e9ebf6'); g.fill();
    if (e > .01) { g.save(); trace(1); g.clip(); g.beginPath(); g.arc(X, Y, R * 1.45 * Math.sqrt(e), 0, 7); plein(clair(c, .26), c); g.fill(); g.restore(); } if (o.pt > .02) { g.beginPath(); g.arc(X, Y, R * .30 * o.pt, 0, 7); g.fillStyle = c; g.fill(); }
    g.lineWidth = Math.max(1.4, R * .12); g.strokeStyle = e > .5 ? sombre(c, .28) : '#3a3357'; trace(1); g.stroke(); if (o.mort > .02) { g.beginPath(); g.moveTo(X - R * 1.3, Y + R * 1.3); g.lineTo(X - R * 1.3 + 2.6 * R * o.mort, Y + R * 1.3 - 2.6 * R * o.mort); g.strokeStyle = '#3a3357'; g.stroke(); } g.globalAlpha = 1;
    if (o.nom) { const z = o.size || .36, L_ = String(o.nom).split('|'), yn = y - r - (o.dn || .36) - (L_.length - 1) * z * .60; if (o.nf) D.plaque(x, yn, Math.max(...L_.map(q => q.length)) * z * .56 + .14, L_.length * z * 1.2 + .06, o.nf, al, .12); D.big(o.nom, x, yn, z, al, { w: 680, note: false, c: o.ncol || INK }); }
  }
};
