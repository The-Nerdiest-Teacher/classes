/* The drawing tools of strand B of SCH3U: matter, chemical trends and bonding. Loaded with outils: ['chi/outils/structure', 'matiere'] in lecon.js, after chimie.js and commun.js.
   Everything is in Ma, works in units and depends on the time only. */
const Ma = {
  /* colours used by every lesson of the strand: protons red, neutrons grey, electrons yellow */
  P: '#e2473a', N: '#8d9abb', E: '#ffe21a',
  /* places of 240 balls of diameter 1 packed around the middle, the first ones closest to it */
  AMAS: '50,0,-35 -50,0,-35 0,50,35 0,-50,35 0,83,-59 0,-83,-59 83,0,59 -83,0,59 0,6,-122 83,89,-4 -83,89,-4 83,-89,-4 -83,-89,-4 6,0,122 79,-55,-114 -79,-55,-114 147,13,-17 68,92,95 -147,13,-17 -68,92,95 68,-92,95 -68,-92,95 6,148,17 6,-148,17 83,59,-109 -83,59,-109 -86,16,158 163,-60,50 -163,-60,50 71,-150,-82 -71,-150,-82 98,19,156 -55,167,-60 68,154,-79 0,-98,-158 160,63,69 -160,63,69 6,99,-158 0,89,168 163,-74,-63 -163,-74,-63 0,-89,168 163,100,-64 -163,100,-64 -86,176,44 -86,-176,44 -10,172,113 171,11,-114 -171,11,-114 -10,-172,113 71,6,-192 -71,6,-192 98,174,46 98,-174,46 -148,-62,148 -11,-4,220 149,-67,148 0,-216,-57 -173,-148,4 -81,148,-155 157,-170,-35 19,230,-38 -180,149,22 235,7,32 -235,7,32 -143,98,161 92,-131,-178 -92,-131,-178 145,107,158 98,135,-173 79,-57,219 190,145,21 1,201,-135 71,-159,169 -88,-134,184 -163,-150,103 -144,74,-187 0,-44,-242 -12,-243,43 18,-196,-153 197,21,152 153,-52,-190 -153,-52,-190 84,184,145 179,-147,97 -217,7,130 -4,56,-247 140,209,-37 29,246,60 63,60,240 -150,199,-59 -168,-169,-94 -96,-235,-36 231,-113,-1 -76,81,233 249,-24,-62 -249,-24,-62 -105,189,142 -99,-49,235 156,58,-201 90,-244,-25 178,-147,-130 -76,255,-17 -254,-89,13 -252,92,-18 256,74,-40 62,-240,112 242,-59,111 -36,171,212 -95,-221,134 -169,20,217 -181,157,-144 175,178,-126 -241,-88,112 -78,-225,-148 -224,129,110 -229,-88,-136 227,94,-140 177,189,110 -244,79,-117 -24,153,-236 255,94,77 -15,-93,267 151,10,240 113,-222,-137 19,-142,-245 85,249,-111 -65,263,89 -13,-195,210 -85,249,-117 92,-76,-265 -91,-79,-264 87,95,-263 -167,-236,52 242,-73,-149 60,160,239 -164,233,74 180,-230,42 -100,54,-275 167,-153,196 -225,17,-198 125,270,40 16,257,158 247,172,-57 -186,-139,200 44,-15,303 -262,-150,-66 -250,-177,62 55,213,-219 -63,13,304 -28,-308,-31 39,-286,-116 -246,176,-72 -187,-160,-192 71,-144,268 60,9,-308 -294,60,93 224,-54,213 -123,152,-246 158,-235,139 -133,164,236 311,-54,10 -4,109,296 245,14,-198 149,108,257 249,-183,-69 -237,-53,207 243,106,175 -23,-290,131 0,301,-107 -92,-303,45 -2,320,0 -194,-251,-43 61,-312,42 -62,-200,-243 161,-5,-278 178,-140,-229 -246,79,193 177,-261,-71 -323,22,-13 -316,-36,71 310,13,98 278,-147,81 183,152,-222 218,242,17 160,195,209 -48,247,-210 -276,172,36 -37,-4,-326 88,-213,-234 155,-89,276 305,35,-121 -175,-13,-279 -103,-137,282 -220,248,-7 111,280,139 -199,203,172 308,-103,-77 89,319,-40 71,-250,211 -306,3,-140 -192,-229,157 -229,114,-221 -146,236,-195 -74,263,202 -172,-258,-141 -105,-224,233 -153,299,-63 17,-89,-330 339,42,7 -97,-312,-103 -156,84,292 291,176,33 -238,-76,-235 -12,-278,-201 -331,-80,-50 181,274,-101 145,247,-191 11,119,-324 -182,-46,291 -130,319,37 289,20,195 265,-139,179 3,336,99 120,44,329 153,-320,6 208,-236,-163 83,257,232 -315,-6,166 -333,99,-76 -145,-161,-283 238,-66,-258 277,-225,17 -272,-170,160 -217,255,-126 275,190,131 222,76,-274 -11,-183,309 271,182,-153 234,57,270'.split(' ').map(s => s.split(',').map(v => v / 100)),
  /* ================= the nucleus =================
     Ma.noyau(x, y, 6, 8, { u: .4, al, t }): Z protons and N neutrons, u = diameter of one ball. Z and N can be 6.4: the seventh proton is on its way (o.de = [dx, dy]: where it comes from).
     Adding a particle never moves the others. o.t = it trembles a little, o.brume = 0: no shadow on the balls behind, o.lettres = 1: p and n on the balls in front, o.eclat(kind, i) = opacity of a ball, o.c(kind, i) = another colour (or nothing). Gives back { r: radius, P: [[x, y, 'p' or 'n', depth], ...] } */
  noyau(x, y, Z, N, o = {}) {
    const al = o.al ?? 1, u = o.u || .4, tt = o.t || 0, z = Math.ceil(Z - 1e-6), n = Math.ceil(N - 1e-6), T = [], m = Math.min(z, n); if (z + n < 1) return { r: 0, P: [] };
    if (n > 1.3 * z && z > 20) { for (let i = 0; i < z + n; i++) T.push(Math.floor((i + 1) * z / (z + n)) > Math.floor(i * z / (z + n)) ? 'p' : 'n'); } else { for (let i = 0; i < m; i++) T.push('p', 'n'); for (let i = m; i < z; i++) T.push('p'); for (let i = m; i < n; i++) T.push('n'); }
    let kp = 0, kn = 0; const B = T.map((s, i) => { const k = s === 'p' ? cl(Z - kp++) : cl(N - kn++), q = this.AMAS[i % 240], w = o.t != null ? .035 : 0; return { s, i, k, p: [q[0] + w * Math.sin(tt * 5 + i * 2.1), q[1] + w * Math.cos(tt * 4.3 + i * 1.7), q[2]] }; }), S = B.reduce((a, b) => a + b.k, 0) || 1, c = [0, 1, 2].map(j => B.reduce((a, b) => a + b.k * b.p[j], 0) / S);
    const ry = o.ry || 0, cy = Math.cos(ry), sy = Math.sin(ry), Q = B.map(b => { const [a, h, d] = b.p.map((v, j) => v - c[j]), X = a * cy + d * sy, D_ = -a * sy + d * cy; let q = [x + X * u, y + h * u]; if (b.k < 1) { const e = o.de || [0, 4]; q = [q[0] + e[0] * (1 - b.k), q[1] + e[1] * (1 - b.k)]; } return { ...b, x: q[0], y: q[1], z: D_ }; }), R = Math.max(...Q.map(q => Math.hypot(q.x - x, q.y - y) * (q.k >= 1 ? 1 : 0)), 0) + u / 2;
    if (al < .01) return { r: R, P: Q.map(q => [q.x, q.y, q.s, q.z]) }; if (o.ombre !== false) D.pic('ombre', x + .06, y - R * .35, R * 3.0, al * .34); const f = Math.max(...Q.map(q => q.z)), g = Math.min(...Q.map(q => q.z)), prof = Math.max(1.2, f - g); Q.sort((a, b) => a.z - b.z);
    for (const q of Q) { const e = o.brume === 0 ? 0 : Math.round(cl((f - q.z) / prof) * 4) / 4 * .42, col = (o.c && o.c(q.s, q.i)) || (q.s === 'p' ? this.P : this.N), a = al * Math.min(1, q.k * 5) * (o.eclat ? o.eclat(q.s, q.i) : 1); D.ball(e > .01 ? melange(col, '#2a2350', e) : col, q.x, q.y, u * .5, a, o.lettres && q.z > f - .95 && u * D.u > 13 ? (q.s === 'p' ? '+' : '') : '', { tc: '#fff', ts: 1.35 }); }
    return { r: R, P: Q.sort((a, b) => a.i - b.i).map(q => [q.x, q.y, q.s, q.z]) };
  },
  /* one particle alone: Ma.particule('p' | 'n' | 'e', x, y, r, al) */
  particule(k, x, y, r, al = 1) { D.ball(k === 'p' ? this.P : k === 'n' ? this.N : 'E', x, y, r, al, k === 'p' ? '+' : k === 'e' ? '−' : '', { ombre: 1, tc: k === 'e' ? undefined : '#fff', ts: 1.35 }); },
  /* the energy levels of an atom with n electrons: 2, 8, 8, 2 up to calcium */
  niveaux(n) { const o = []; let r = n; for (const m of [2, 8, 8, 18, 18, 32]) { if (r <= 1e-6) break; const q = Math.min(r, m); o.push(q); r -= q; } return o; },
  /* the same for every element, with the d electrons on their inner level: Ma.parNiveau(26) = [2, 8, 14, 2]. For an ion with the electrons of a noble gas, give this number of electrons */
  parNiveau(n) { const o = []; for (const [s, q] of St.config(n)) if (q) o[+s[0] - 1] = (o[+s[0] - 1] || 0) + q; return o; },
  /* the electrons on their levels, seen from the front. C = [2, 8, 1] or a number of electrons (2.4: the third one is on its way, from o.de = [dx, dy]). r0 = radius of the first level, dr = gap.
     o.t = they turn, o.v = speed, o.te = size of an electron (.17), o.valence = colour of a ring behind the last level, o.al, o.anneau(i) = opacity of a level, o.libre = levels always drawn (so that an empty one stays). Gives back the places [[x, y, level], ...] */
  couches(x, y, C, r0, dr, o = {}) {
    const al = o.al ?? 1, t = o.t || 0, L_ = Array.isArray(C) ? C : this.niveaux(C), out = [], e = o.te || .17, nv = Math.max(L_.length, o.libre || 0), rond = (r, c, w, a) => D.ligne(Array.from({ length: 73 }, (_, k) => [x + r * Math.cos(k * Math.PI / 36), y + r * Math.sin(k * Math.PI / 36)]), c, w, a);
    for (let i = 0; i < nv; i++) { const r = r0 + i * dr, a = al * (o.anneau ? o.anneau(i) : 1); if (o.valence && i === L_.length - 1) rond(r, o.valence, e * 2.6, a * (o.kv ?? .5)); rond(r, '#8f9cc0', .05, a * .9); }
    L_.forEach((n, i) => { const r = r0 + i * dr, a = al * (o.anneau ? o.anneau(i) : 1), m = Math.ceil(n - 1e-6), w = (o.v ?? .35) * t * (i % 2 ? -1 : 1) / (1 + i * .45); for (let k = 0; k < m; k++) { const f = cl(n - k), b = Math.PI / 2 + w - k * 2 * Math.PI / Math.max(m, 1), q = [x + r * Math.cos(b), y + r * Math.sin(b)], d = o.de || [3, 2], p = f < 1 ? [q[0] + d[0] * (1 - f), q[1] + d[1] * (1 - f)] : q; out.push([p[0], p[1], i]); if (o.halo) D.pic('halo', p[0], p[1], e * 6, a * f * o.halo); D.ball(o.ce || 'E', p[0], p[1], e, a * Math.min(1, f * 4), '−', { ts: 1.7 }); } }); return out;
  },
  /* the whole atom: Ma.atome(x, y, { Z: 6, N: 6, e: 6, u: .4, r0: 1.6, dr: .8, t, al }): nucleus and levels */
  atome(x, y, o) { const S = this.noyau(x, y, o.Z, o.N, { u: o.u || .36, al: o.al, t: o.t, de: o.den, ombre: o.ombre }); S.e = this.couches(x, y, o.C || o.e, o.r0 || 1.5, o.dr || .75, { ...o, u: undefined }); return S; },
  /* the full notation of an atom or an ion: Ma.notation(x, y, size, { s: 'Cl', A: 37, Z: 17, q: '−', al, k: { A, Z, q } opacities, c: { A, Z, q, s } colours }). (x, y) = middle of the symbol. Gives back the places of the four parts { s, A, Z, q } */
  notation(x, y, size, o) {
    const al = o.al ?? 1, K = o.k || {}, C = o.c || {}, l = D.width(o.s, size * D.u, 750) / D.u, p = size * .56, g = x - l / 2 - .07 * size, d = x + l / 2 + .06 * size, P = { s: [x, y], A: [g - .3 * size, y + .42 * size], Z: [g - .3 * size, y - .40 * size], q: [d + .16 * size, y + .42 * size] }; if (al < .01) return P;
    D.big(o.s, x, y, size, al * (K.s ?? 1), { c: C.s, w: 750, note: false }); if (o.A != null) D.big(String(o.A), g, y + .42 * size, p, al * (K.A ?? 1), { al: 'right', c: C.A || '#7a4a00', w: 700, note: false }); if (o.Z != null) D.big(String(o.Z), g, y - .40 * size, p, al * (K.Z ?? 1), { al: 'right', c: C.Z || '#c2262e', w: 700, note: false }); if (o.q) D.big(o.q, d, y + .42 * size, p, al * (K.q ?? 1), { al: 'left', c: C.q || '#1f55e0', w: 750, note: false });
    if (al > .5) D.boites.push({ s: 'notation ' + o.s, m: 1, x: D.X(g - .6 * size), y: D.Y(y + .75 * size), w: (l + (o.q ? 1.4 : .75) * size) * D.u, h: 1.4 * size * D.u, px: p * D.u }); return P;
  },
  /* ================= the families ================= */
  FAMILLE: { alcalin: '#f6b7a5', terreux: '#fbd9a0', transition: '#dfe3ee', autre: '#c9d3e8', metalloide: '#cbe5c4', nonmetal: '#bfe3f2', halogene: '#e3c9f4', noble: '#f8c8dc', lanthanide: '#e9dccb', actinide: '#e4d3cf' },
  famille(z) { if (z === 1) return 'nonmetal'; const [c, r] = St.lieu(z); if (z >= 57 && z <= 71) return 'lanthanide'; if (z >= 89 && z <= 103) return 'actinide'; if (c === 0) return 'alcalin'; if (c === 1) return 'terreux'; if (c === 17) return 'noble'; if (c >= 2 && c < 12) return 'transition'; if ([5, 14, 32, 33, 51, 52].includes(z)) return 'metalloide'; if (c === 16) return 'halogene'; return [6, 7, 8, 15, 16, 34].includes(z) ? 'nonmetal' : 'autre'; },
  nom(z) { const n = NOMS_EL[z - 1]; return Array.isArray(n) ? n[LG === 'en' ? 1 : 0] : n; },
  du(z) { const n = this.nom(z); return LG === 'en' ? n : (/^[aeéèioôuyh]/.test(n) ? 'de l’' : 'du ') + n; },          // du carbone, de l’azote (English: carbon, nitrogen)
  /* one square of the periodic table: number, symbol, name. (x, y) = middle, w = side. o.nom = false, o.c = colour, o.masse = text under the name */
  carreau(z, x, y, w, al = 1, o = {}) { if (al < .01) return; const s = SYMBOLES[z - 1], h = o.h || w * (o.masse ? 1.2 : 1.06); D.plaque(x + .03, y - .07, w, h, 'rgba(27,22,51,.14)', al, .07 * w); D.plaque(x, y, w, h, o.c || this.FAMILLE[this.famille(z)], al, .07 * w); D.big(String(z), x - w * .42, y + h * .5 - w * .15, w * .19, al, { al: 'left', c: o.cz || '#c2262e', w: 700, note: false }); D.big(s, x, y + h * .5 - w * .44, w * .42, al, { w: 750, note: false }); if (o.nom !== false) { const n = this.nom(z), l = D.width(n, 100, 600) / 100; D.big(n, x, y + h * .5 - w * .82, Math.min(w * .17, w * .88 / l), al, { w: 600, note: false }); } if (o.masse) D.big(o.masse, x, y - h * .5 + w * .14, w * .17, al, { w: 650, note: false, c: o.cm }); },
  /* ================= real sizes =================
     radius in pm of an atom (covalent, Cordero 2008) or of an ion (Shannon, six neighbours): Ma.rayon('Na') = 166, Ma.rayon('Na⁺') = 102 */
  IONS: { 'Li⁺': 76, 'Na⁺': 102, 'K⁺': 138, 'Rb⁺': 152, 'Cs⁺': 167, 'Be²⁺': 45, 'Mg²⁺': 72, 'Ca²⁺': 100, 'Sr²⁺': 118, 'Ba²⁺': 135, 'Al³⁺': 54, 'Fe²⁺': 78, 'Fe³⁺': 65, 'N³⁻': 146, 'O²⁻': 140, 'S²⁻': 184, 'Se²⁻': 198, 'F⁻': 133, 'Cl⁻': 181, 'Br⁻': 196, 'I⁻': 220 },
  rayon(s) { return this.IONS[s] || RAYON_COV[St.Z(s)]; },
  /* an atom or an ion with its levels, the last one at the distance r from the nucleus: r = its real size at the scale of the picture. Ma.taille(x, y, 166 * k, [2, 8, 1], { t, z: '11+' })
     C = electrons of each level (2.4: the third one is on its way, from o.de = [dx, dy]), o.z = words on the nucleus, o.rn = its size, o.te = size of an electron, o.fond = colour inside, o.valence = colour of a ring behind the last level, o.anneau(i) = opacity of a level, o.f = place of each level as a part of r, o.v = speed, o.ecran = 0 to 1: violet over the inner levels. Gives back the places [[x, y, level], ...] */
  RANGS: [[1], [.38, 1], [.27, .61, 1], [.20, .44, .70, 1], [.16, .34, .55, .77, 1], [.13, .28, .44, .61, .80, 1]],
  taille(x, y, r, C, o = {}) {
    const al = o.al ?? 1, out = []; if (al < .01) return out; const n = C.length, F = o.f || this.RANGS[n - 1], t = o.t || 0, te = o.te || .16, rn = o.rn || .3, rond = (q, c, w, a) => D.ligne(Array.from({ length: 73 }, (_, k) => [x + q * Math.cos(k * Math.PI / 36), y + q * Math.sin(k * Math.PI / 36)]), c, w, a);
    D.ball_([x, y], r, o.fond || '#dfe6fb', al * .8); if (o.ecran && n > 1) D.ball_([x, y], r * F[n - 2] + te * 1.5, '#b9a2f2', al * o.ecran * .75);
    C.forEach((m, i) => { const R = Math.max(r * F[i], i ? 0 : Math.min(r, rn + te * .9)), a = al * (o.anneau ? o.anneau(i) : 1), w = (o.v ?? .3) * t * (i % 2 ? -1 : 1) / (1 + i * .5), M = Math.ceil(m - 1e-6); if (a < .01) return; if (o.valence && i === n - 1) rond(R, o.valence, te * 2.6, a * (o.kv ?? .6)); rond(R, '#8f9cc0', .045, a * .9);
      for (let k = 0; k < M; k++) { const f = cl(m - k), b = Math.PI / 2 + w - k * 2 * Math.PI / Math.max(M, 1), q = [x + R * Math.cos(b), y + R * Math.sin(b)], d = o.de || [3, 2], p = f < 1 ? [q[0] + d[0] * (1 - f), q[1] + d[1] * (1 - f)] : q; out.push([p[0], p[1], i]); D.ball('E', p[0], p[1], te, a * Math.min(1, f * 4), '−', { ts: 1.7 }); } });
    D.ball(this.P, x, y, rn, al, o.z ?? '+', { tc: '#fff', ts: o.z ? (o.z.length > 2 ? .92 : 1.05) : 1.35 }); return out;
  },
  /* ================= polar bonds =================
     colour of an element (ATOMES has no F, I, K...), and a nucleus with its symbol: Ma.grain('Cl', [x, y], r, al) */
  COUL: { F: '#7ccf5a', H: '#eef1f7', Na: '#a98be0', K: '#a98be0', Mg: '#a98be0', Al: '#b9c2d6', Cs: '#c9a15a', I: '#8a4bb0', Br: '#b0522d' },
  coul(s) { return this.COUL[s] || ATOMES[s] || '#c3aeee'; },
  grain(s, p, r, al = 1) { const c = this.coul(s); D.ball(c, p[0], p[1], r, al, s, { tc: lisible(c), ts: s.length > 1 ? .92 : 1.08 }); },
  /* ionic character of a bond, 0 to 1, for a difference of electronegativity d (Pauling's formula) */
  ionique(d) { return 1 - Math.exp(-d * d / 4); },
  /* a shared pair seen as a cloud: each dot is one place where an electron of the pair was found. A, B = the nuclei, ra, rb = size of the cloud around each of them, p = 0 (shared equally) to 1 (all on B), o.n = number of dots (340), o.g = their size */
  LIEUX: Array.from({ length: 340 }, (q, i) => { const r = Math.sqrt(-Math.log(1 - .965 * hasard(i * 3 + 1))) * .62, a = 2 * Math.PI * hasard(i * 3 + 2); return [r * Math.cos(a), r * Math.sin(a), hasard(i * 5 + 3), hasard(i * 7 + 5)]; }),
  partage(A, B, ra, rb, p, al = 1, o = {}) {
    if (al < .01) return; const n = o.n || 340, g = o.g || .055, m = mix(A, B, .5 + .08 * p), l = 1 - .8 * p;
    D.ball_(A, ra * 1.12, melange('#ddd4fa', '#cfe0ff', cl(p * 2.2)), al * .55); D.ball_(B, rb * 1.12, melange('#ddd4fa', '#ffd2cc', cl(p * 2.2)), al * .55);
    for (let i = 0; i < n; i++) { const [a, b, h, w] = this.LIEUX[i], k = ez(cl((p - (2 * h - 1)) / .10 + .5)), q = mix([A[0] + a * ra * 1.5, A[1] + b * ra * 1.5], [B[0] + a * rb * 1.5, B[1] + b * rb * 1.5], k), e = w < .55 * l ? .55 : .06; D.ball_([q[0] + (m[0] - q[0]) * e, q[1] + (m[1] - q[1]) * e * .55], g, '#6f4bd8', al * .5); }
  },
  /* the two electrons that wander in this cloud: r = their size, w = how far they go up and down. Gives back their places */
  duo(A, B, p, t, al = 1, r = .17, w = .5) { return [0, 1].map(i => { const u = .5 + .42 * p + .20 * Math.sin(t * 1.35 + i * Math.PI) + .07 * Math.sin(t * 2.3 + i), q = [L(A[0], B[0], u), L(A[1], B[1], u) + w * Math.cos(t * 1.1 + i * Math.PI)]; D.ball('E', q[0], q[1], r, al, '−', { ts: 1.7 }); return q; }); },
  /* the scale of ΔEN from 0 to 3.3, between x0 and x1, height h, middle at y. k = 0 (three clear zones) to 1 (a gradual change), z = opacities of the three zones. Gives back e => x */
  ZONES: ['#bfe6cc', '#ffe08a', '#ffb0a3'],
  echelle(x0, x1, y, h, k = 1, z = [1, 1, 1], al = 1) {
    const X = e => L(x0, x1, e / 3.3), n = 66, Z = this.ZONES;
    for (let i = 0; i < n; i++) { const e = (i + .5) * 3.3 / n, q = e < .5 ? 0 : e < 1.7 ? 1 : 2, d = e < 1.1 ? melange(Z[0], Z[1], ez(cl(e / 1.1))) : melange(Z[1], Z[2], ez(cl((e - 1.1) / 1.2))), c = melange(melange('#e7ebf4', Z[q], z[q]), d, k), w = (x1 - x0) / n; D.plaque(x0 + (i + .5) * w, y, w * 1.12, h, c, al, 0); }
    for (const e of [0, .5, 1, 1.5, 1.7, 2, 2.5, 3]) { const f = e === .5 || e === 1.7; D.ligne([[X(e), y - h / 2], [X(e), y - h / 2 - (f ? .3 : .16)]], INK, f ? .07 : .04, al); if (f) D.ligne([[X(e), y - h / 2], [X(e), y + h / 2]], INK, .07, al * (1 - .75 * k)); if (f || (e !== 1.5 && !D.v) || (D.v && [0, 1, 3].includes(e))) D.big(Number.isInteger(e) ? String(e) : S3.nb(e, 1), X(e), y - h / 2 - (D.v ? .62 : .66), D.v ? .4 : .46, al, { w: f ? 750 : 550, c: f ? INK : '#6b7690' }); }
    return X;
  },
  /* ================= ions as blocks: the sum of the charges =================
     one ion = a block as wide as its charge, with bumps under a cation and hollows on top of an anion, so that they fit. (x, y) = its middle, u = width of one charge, o.h = height (.95 u), o.txt = other letters ('?'), o.c = another colour */
  TUILE: { p: '#3f6fe8', n: '#d9505a' },
  tuile(s, x, y, u, al = 1, o = {}) {
    if (al < .01) return; const q = Q3.ion(s), n = Math.abs(q.q), p = q.q > 0, w = n * u, h = o.h || .95 * u, r = .17 * u, e = .025 * u, X0 = x - w / 2 + e, X1 = x + w / 2 - e, H = y + h / 2, B = y - h / 2, Y = p ? B : H, P = [];
    const dents = d => { for (let i = 0; i < n; i++) { const c = x - w / 2 + ((d > 0 ? i : n - 1 - i) + .5) * u; for (let a = 0; a <= 12; a++) { const b = Math.PI * a / 12; P.push([c - d * r * Math.cos(b), Y - r * Math.sin(b)]); } } };
    if (p) { P.push([X0, H], [X1, H], [X1, B]); dents(-1); P.push([X0, B]); } else { P.push([X0, H]); dents(1); P.push([X1, H], [X1, B], [X0, B]); }
    const c = o.c || (p ? this.TUILE.p : this.TUILE.n), t = o.txt || s, l = D.width(t, 100, 700) / 100; D.ligne(P, sombre(c, .22), .04 * u, al, { ferme: 1, plein: c }); D.plaque(x, p ? H - .07 * u : B + .07 * u, w - .22 * u, .045 * u, clair(c, .45), al * .8, .02 * u); D.big(t, x, y + (p ? .02 : -.09) * u, Math.min(.46 * u, .86 * w / l), al, { c: '#ffffff', w: 700, note: false });
  },
  /* nc cations over na anions, from the left edge X, (X, Y) = where the two rows touch. The numbers can be 1.4: the last block is arriving. o.fond = 0: no dashed places for what is missing, o.txt = letters on the cations, o.ca, o.aa = opacity of each row. Gives back { w: width, p: charges +, n: charges − } */
  rangees(c, a, nc, na, X, Y, u, al = 1, o = {}) {
    const qc = Q3.ion(c).q, qa = -Q3.ion(a).q, h = .95 * u, p = nc * qc, n = na * qa, W = Math.max(Math.ceil(nc - .001) * qc, Math.ceil(na - .001) * qa) * u; if (al < .01) return { w: W, p, n };
    if (o.fond !== 0) for (const [m, s] of [[p, 1], [n, -1]]) for (let i = Math.floor(m + .001); i < Math.round(W / u); i++) D.ligne([[X + (i + .1) * u, Y + s * .08 * u], [X + (i + .9) * u, Y + s * .08 * u], [X + (i + .9) * u, Y + s * .88 * u], [X + (i + .1) * u, Y + s * .88 * u]], '#9aa5c0', .035 * u, al * .8, { ferme: 1, tirets: 1 });
    for (let i = 0; i < Math.ceil(na - .001); i++) { const k = cl(na - i), e = 1 - ez(k); this.tuile(a, X + (i + .5) * qa * u, Y - h / 2 - e * 1.1 * u, u, al * k * (o.aa ?? 1)); }
    for (let i = 0; i < Math.ceil(nc - .001); i++) { const k = cl(nc - i), e = 1 - ez(k); this.tuile(c, X + (i + .5) * qc * u, Y + h / 2 + e * 1.1 * u, u, al * k * (o.ca ?? 1), { txt: o.txt }); } return { w: W, p, n };
  },
  /* ================= names and formulas to type =================
     two questions for S3.saisie about the salt of a cation and an anion, with hints that look at what was typed: Ma.versFormule('Fe³⁺', 'O²⁻') (name → formula, needs { formule: 1 }) and Ma.versNom('Fe³⁺', 'O²⁻') (formula → name; old names accepted) */
  ANCIENS: { 'Fe²⁺': ['ferreux', 'ferrous'], 'Fe³⁺': ['ferrique', 'ferric'], 'Cu⁺': ['cuivreux', 'cuprous'], 'Cu²⁺': ['cuivrique', 'cupric'], 'Sn²⁺': ['stanneux', 'stannous'], 'Sn⁴⁺': ['stannique', 'stannic'], 'Pb²⁺': ['plombeux', 'plumbous'], 'Pb⁴⁺': ['plombique', 'plumbic'], 'Co²⁺': ['cobalteux', 'cobaltous'], 'Co³⁺': ['cobaltique', 'cobaltic'], 'Cr³⁺': ['chromique', 'chromic'], 'Hg²⁺': ['mercurique', 'mercuric'] },
  /* 3 × 2 − 2 × 3 = 0 */
  somme(c, a, i, j) { const p = i * Q3.ion(c).q, n = -j * Q3.ion(a).q, s = p - n; return `${i} × ${Q3.ion(c).q} − ${j} × ${-Q3.ion(a).q} = ${s < 0 ? '−' + -s : s}`; },
  /* every way of writing the name that is accepted, in both languages */
  nomsDe(c, a) {
    const s = Q3.sel(c, a), M = Q3.ion(c).n, N = Q3.ion(a).n, v = this.ANCIENS[c], K = [[s.n[0]], [s.n[1]]]; if (v) { K[0].push(N[0] + ' ' + v[0]); K[1].push(v[1] + ' ' + N[1]); }
    const AUTRES = [['aluminum', 'aluminium'], ['cesium', 'caesium'], ['césium', 'caesium'], ['sulf', 'sulph'], ['hydrogen carbonate', 'bicarbonate'], ['hydrogénocarbonate', 'bicarbonate'], ['hydrogénosulfate', 'bisulfate'], ['hydrogen sulfate', 'bisulfate']]; for (const L_ of K) { for (const [x, y] of AUTRES) for (const q of [...L_]) if (q.includes(x)) L_.push(q.replace(x, y)); for (const q of [...L_]) if (q.includes('(')) L_.push(q.replace(/[()]/g, ' ')); } return K;
  },
  versFormule(c, a) {
    const s = Q3.sel(c, a), C = Q3.ion(c), A = Q3.ion(a), plat = q => q.replace(/[₀-₉]/g, x => '₀₁₂₃₄₅₆₇₈₉'.indexOf(x)), cf = plat(C.f), af = plat(A.f), esc = q => q.replace(/[()]/g, '\\$&'), bloc = (f, poly) => poly ? `(?:\\(${esc(f)}\\)(\\d*)|${esc(f)})` : `${esc(f)}(\\d*)`, ions = [`Les deux ions sont ${c} et ${a}.`, `The two ions are ${c} and ${a}.`];
    return { c, a, s, q: [`Écris la formule du composé <b>${s.n[0]}</b>.`, `Write the formula of <b>${s.n[1]}</b>.`], rep: [[s.f], [s.f]], oui: [`${s.f} : ${this.somme(c, a, s.a, s.b)}.`, `${s.f}: ${this.somme(c, a, s.a, s.b)}.`], aide: T => {
      const t = plat(T.replace(/\s/g, '')), f = plat(s.f); if (t.toLowerCase() === f.toLowerCase()) return ['Regarde les majuscules : dans un symbole, seule la première lettre en est une.', 'Look at the capitals: in a symbol, only the first letter is one.'];
      if (/[+⁺−⁻-]/.test(t)) return ['Les charges ne s’écrivent pas dans la formule du composé.', 'The charges are not written in the formula of the compound.'];
      const nu = q => q.replace(/[()\d]/g, ''); if (nu(t) === nu(af + cf) && nu(t) !== nu(cf + af)) return ['Dans la formule, le cation s’écrit en premier.', 'In the formula, the cation is written first.'];
      const m = t.match(new RegExp('^' + bloc(cf, C.poly) + bloc(af, A.poly) + '$')); if (m) { const i = +(m[1] || 1), j = +(m[2] || 1), S = i * C.q + j * A.q; if (S) return [`Compte les charges de ta formule : ${this.somme(c, a, i, j)}. Il faut 0.`, `Count the charges in your formula: ${this.somme(c, a, i, j)}. It has to be 0.`]; if (i > s.a) return ['Les charges s’annulent, mais tes indices se simplifient.', 'The charges cancel out, but your subscripts can be simplified.']; return ['Les ions et leur nombre sont bons. Il reste un signe en trop : le 1 et les parenthèses inutiles ne s’écrivent pas.', 'The ions and their numbers are right. One sign is not needed: the 1 and useless parentheses are not written.']; }
      for (const [I, k] of [[C, s.a], [A, s.b]]) if (I.poly && k > 1 && nu(t) === nu(cf + af)) return [`Mets ${I.f} entre parenthèses : l’indice compte tout le groupe.`, `Put ${I.f} in parentheses: the subscript counts the whole group.`]; return ions;
    } };
  },
  versNom(c, a) {
    const s = Q3.sel(c, a), C = Q3.ion(c), A = Q3.ion(a), K = this.nomsDe(c, a), net = q => q.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['’\s\u00a0()-]/g, ''), ch = (C.n[0].match(/\((.*)\)/) || [])[1] || '', mf = C.n[0].replace(/\(.*/, ''), me = C.n[1].replace(/\(.*/, ''), de = /^[aeiouyéh]/.test(mf) ? 'd' : 'de', neg = -A.q * s.b, X = C.f, maj = q => q[0].toUpperCase() + q.slice(1), ROM = '(i{1,3}|iv|vi?)';
    return { c, a, s, q: [`Nomme le composé <b>${s.f}</b>.`, `Name the compound <b>${s.f}</b>.`], rep: K, oui: ch ? [`${maj(s.n[0])}. ${s.b > 1 ? `Les ${s.b} ions ${a} font` : `L’ion ${a} fait`} ${neg} ${neg > 1 ? 'charges négatives' : 'charge négative'}${s.a > 1 ? `, à partager entre ${s.a} ${X} : chaque ${X} porte` : ` : ${X} porte donc`} ${C.q}+.`, `${maj(s.n[1])}. ${s.b > 1 ? `The ${s.b} ${a} ions make` : `The ${a} ion makes`} ${neg} negative charge${neg > 1 ? 's' : ''}${s.a > 1 ? `, to share between ${s.a} ${X}: each ${X} carries` : `: so ${X} carries`} ${C.q}+.`] : [`${maj(s.n[0])}, sans chiffre et sans préfixe.`, `${maj(s.n[1])}, without a numeral and without a prefix.`], aide: T => {
      const t = net(T), f = net(A.n[0]) + de + net(mf), e = [net(me), net(A.n[1])], sf = new RegExp('^' + f + ROM + '$'), se = new RegExp('^' + e[0] + ROM + e[1] + '$');
      if (ch && (t === f || t === e[0] + e[1])) return [`${X} a plusieurs charges possibles : ajoute le chiffre romain.`, `${X} has several possible charges: add the Roman numeral.`];
      if (ch && (sf.test(t) || se.test(t))) return [`Les mots sont bons, pas la charge. Compte les charges négatives : ${s.b} × ${-A.q} = ${neg}.`, `The words are right, not the charge. Count the negative charges: ${s.b} × ${-A.q} = ${neg}.`];
      if (!ch && (sf.test(t) || se.test(t))) return [`${X} n’a qu’une seule charge possible : pas de chiffre romain.`, `${X} has only one possible charge: no Roman numeral.`];
      if (/(^|de|d)(mono|di|tri|tetra|penta)/.test(t) && !/^di(hydrogeno|chromate)/.test(t)) return ['Pas de préfixe dans un composé ionique : les charges suffisent pour retrouver les indices.', 'No prefix in an ionic compound: the charges are enough to find the subscripts.'];
      if (t.startsWith(net(mf)) && t.includes(net(A.n[0]))) return ['En français, l’anion vient en premier.', 'In French, the anion comes first.'];
      if (!t.startsWith(net(A.n[0])) && (!t.endsWith(e[1]) || /hydrogen$/.test(t.slice(0, -e[1].length)))) return [`Cherche d’abord le nom de l’anion, ${a}.`, `Find the name of the anion first, ${a}.`];
      return [`L’anion est bon. Le métal garde le nom de son élément, ${X}${ch ? ', suivi de sa charge en chiffres romains' : ''}.`, `The anion is right. The metal keeps the name of its element, ${X}${ch ? ', followed by its charge in Roman numerals' : ''}.`];
    } };
  },
  /* coloured words on a white plate: P = [[word, colour, k], ...], k = 0 to 1: this piece is arriving. Gives back the width. Ma.plaque(Ma.nomme('Fe³⁺', 'O²⁻'), x, y, .7, al) */
  plaque(P, x, y, z, al = 1, o = {}) {
    if (al < .01) return 0; const l = (q, p = 700) => D.width(q, z * D.u, p) / D.u, L_ = P.map(p => l(p[0], p[3]) * (p[2] >= 0 && p[2] <= 1 ? p[2] : 1)), T = L_.reduce((a, b) => a + b, 0), w = T + z * 1.2, h = z * 2; if (o.nue !== 1) { D.plaque(x, y - .05, w + .10, h + .10, '#b9c2d4', al, .18); D.plaque(x, y, w, h, o.fond || '#ffffff', al, .16); }
    let X = x - T / 2; P.forEach(([t, c, k, p], i) => { const q = k >= 0 && k <= 1 ? k : 1; D.big(t.trim(), X + l(t, p) - l(t.trimStart(), p), y, z, al * q * q, { c: c || INK, w: p || 700, al: 'left', note: false }); X += L_[i]; }); return w;
  },
  /* the formula of a salt in two colours, for D.mots: [['Al₂', blue], ['(SO₄)₃', red]] */
  ecrit(c, a) { const s = Q3.sel(c, a), e = (I, n) => (I.poly && n > 1 ? `(${I.f})` : I.f) + (n > 1 ? Q3.bas(n) : ''); return [[e(Q3.ion(c), s.a), '#1f55e0', 750], [e(Q3.ion(a), s.b), '#c2262e', 750]]; },
  /* its name in two colours, for D.mots */
  nomme(c, a, en = LG === 'en') { const i = en ? 1 : 0, N = Q3.sel(c, a).n[i], A = Q3.ion(a).n[i], j = N.indexOf(A), M = Q3.ion(c).n[i].replace(/\(.*/, ''), k = N.indexOf(M, en ? 0 : A.length), B = '#1f55e0', R = '#c2262e'; return en ? [[N.slice(0, j).trimEnd(), B, 700], [' ' + A, R, 700]] : [[A, R, 700], [N.slice(A.length, k), INK, 700], [N.slice(k), B, 700]]; },

  /* ================= activity: ions as blocks =================
     Ma.blocs(root, [[cation asked for, anion, [cations to choose from], [anions]], ...]): choose the two ions, then add blocks until the two rows have the same width */
  blocs(root, BUTS) {
    const V = { n: 0, c: '', a: '', i: 1, j: 1, vi: 0, vj: 0, u: 1.3, ok: false, k: 0 };
    const S = S3.labo(root, 18, 6.6, [10, 8.2], (d, t, dt) => {
      const v = d.v, e = Math.min(1, (dt || .02) * 6), qc = V.c ? Q3.ion(V.c).q : 0, qa = V.a ? -Q3.ion(V.a).q : 0, l = Math.max(V.i * qc, V.j * qa, 4), W = v ? 9.2 : 16.6, u = Math.min(v ? 1.7 : 1.75, W / l), pas = (dt || .02) * 3; V.u += (u - V.u) * e; V.vi += Math.sign(V.i - V.vi) * Math.min(Math.abs(V.i - V.vi), pas); V.vj += Math.sign(V.j - V.vj) * Math.min(Math.abs(V.j - V.vj), pas); V.k += ((V.ok ? 1 : 0) - V.k) * e;
      const Y = v ? 1.55 : 1.05, X = -Math.max(V.vi * qc, V.vj * qa, 1) * V.u / 2; if (V.c && V.a) this.rangees(V.c, V.a, V.vi, V.vj, X, Y, V.u, 1); else if (V.c) this.tuile(V.c, 0, Y + .475 * V.u, V.u); else if (V.a) this.tuile(V.a, 0, Y - .475 * V.u, V.u); else D.big(S3.mot('un cation, puis un anion', 'a cation, then an anion'), 0, Y, v ? .52 : .6, 1, { w: 600, c: '#6b7690', note: false });
      if (V.c && V.a) { const s = V.i * qc - V.j * qa, y = v ? -1.55 : -2.25; D.big(this.somme(V.c, V.a, V.i, V.j), v ? 0 : L(0, -3.4, V.k), y, v ? .72 : .78, 1, { w: 700, c: s ? '#8a2430' : '#157a45', note: false }); if (V.k > .02) D.mots(this.ecrit(V.c, V.a), v ? 0 : 4.4, v ? -3.15 : y, v ? 1.2 : 1.35, V.k); }
    }, { but: ['', ''], bas: 1 });
    const zone = el('div'); S.z.before(zone); zone.style.cssText = 'display:grid;gap:10px;margin:14px 0'; let suite;
    const dire = () => {
      const [c, a] = BUTS[V.n], s = Q3.sel(c, a), X = Q3.ion(c).f, qc = V.c && Q3.ion(V.c).q, qa = V.a && -Q3.ion(V.a).q; V.ok = false; suite.style.display = 'none';
      if (!V.c || !V.a) return S.dit('Choisis le cation et l’anion dont parle le nom.', 'Choose the cation and the anion that the name speaks of.');
      if (V.a !== a) return S.dit(`Pas cet anion : ${V.a} est l’ion « ${Q3.ion(V.a).n[0]} ».`, `Not this anion: ${V.a} is the “${Q3.ion(V.a).n[1]}” ion.`);
      if (V.c !== c) return Q3.ion(V.c).f === X ? S.dit('Le métal est bon, pas sa charge : lis le chiffre romain.', 'The metal is right, not its charge: read the Roman numeral.') : S.dit(`Pas ce cation : ${V.c} est l’ion « ${Q3.ion(V.c).n[0]} ».`, `Not this cation: ${V.c} is the “${Q3.ion(V.c).n[1]}” ion.`);
      const e = V.i * qc - V.j * qa, n = Math.abs(e), p = n > 1 ? 's' : ''; if (e > 0) return S.dit(`Il y a ${n} charge${p} positive${p} de trop. Ajoute un anion, ou enlève un cation.`, `There ${n > 1 ? 'are' : 'is'} ${n} positive charge${p} too many. Add an anion, or take away a cation.`); if (e < 0) return S.dit(`Il y a ${n} charge${p} négative${p} de trop. Ajoute un cation, ou enlève un anion.`, `There ${n > 1 ? 'are' : 'is'} ${n} negative charge${p} too many. Add a cation, or take away an anion.`);
      if (V.i !== s.a) return S.dit('Les charges s’annulent, mais un plus petit groupe suffirait. Enlève des blocs.', 'The charges cancel out, but a smaller group would do. Take some blocks away.');
      const g = [[c, s.a], [a, s.b]].find(([q, k]) => k > 1 && Q3.ion(q).poly), M = s.n.map(q => q[0].toUpperCase() + q.slice(1)); V.ok = true; suite.style.display = ''; S.dit(`<b>Oui!</b> ${M[0]} : ${s.f}.` + (g ? ` Les parenthèses comptent ${g[1]} groupes ${Q3.ion(g[0]).f}.` : s.a + s.b === 2 ? ' Un ion de chaque : aucun indice à ajouter.' : ''), `<b>Yes!</b> ${M[1]}: ${s.f}.` + (g ? ` The parentheses count ${g[1]} ${Q3.ion(g[0]).f} groups.` : s.a + s.b === 2 ? ' One ion of each: no subscript to add.' : ''));
    };
    const nc = Ch.curseur(S.z, ['Cations', 'Cations'], 1, 4, 1, 1, v => String(v), v => { V.i = v; if (suite) dire(); }), na = Ch.curseur(S.z, ['Anions', 'Anions'], 1, 4, 1, 1, v => String(v), v => { V.j = v; if (suite) dire(); });
    const poser = n => { const [c, a, C, A] = BUTS[n], s = Q3.sel(c, a); Object.assign(V, { n, c: '', a: '', i: 1, j: 1, vi: 0, vj: 0, ok: false, k: 0 }); nc.met(1); na.met(1); S.but.innerHTML = bi('Fabrique : ', 'Make: ') + `<b>${bi(...s.n)}</b>.`; zone.innerHTML = ''; [['Cation :', 'Cation:', C, 'c'], ['Anion :', 'Anion:', A, 'a']].forEach(([fr, en, L_, k]) => { const d = el('div', 'rang'), e = el('span', '', bi(fr, en)); d.style.alignItems = 'center'; e.style.minWidth = '5em'; d.append(e); zone.append(d); Ch.choix(d, L_.map(q => [q, q]), -1, i => { V[k] = L_[i]; V[k === 'c' ? 'vi' : 'vj'] = 0; dire(); }).zone.style.margin = 0; }); dire(); };
    suite = S.bouton('Un autre composé', 'Another compound', () => poser((V.n + 1) % BUTS.length)); poser(0);
  },
  /* ================= activity: endless names and formulas of salts =================
     Ma.nommeur(root, [[cation, anion], ...] (a number of salts that 7 does not divide)): from the name to the formula, or the other way. A string is a molecule: 'N₂O₄'; an anion alone is its acid: ['SO₄²⁻']. o.pouce = [fr, en] name of the button that helps */
  nommeur(root, P, o = {}) {
    const V = { m: 0, Q: [null, null], vu: [0, 0], k: 0 };
    const S = S3.labo(root, 18, 4.4, [10, 5.4], (d, t, dt) => {
      const v = d.v, Q = V.Q[V.m]; if (!Q) return; const e = Math.min(1, (dt || .02) * 5), s = Q.s || (Q.mol ? this.mol(Q.mol) : this.acide(Q.acide)); V.k += (V.vu[V.m] - V.k) * e; if (V.vu[V.m] === 0) V.k = 0; const k = V.k, z = Math.min(V.m ? (v ? 1.35 : 1.5) : v ? .95 : 1.25, (v ? 9.2 : 16) / (D.width(V.m ? s.f : S3.mot(...s.n), 100, 750) / 100));
      if (Q.mol) { D.mots(V.m ? this.ecritMol(Q.mol) : this.nommeMol(Q.mol), 0, L(0, v ? 1.75 : 1.35, cl(k * 2)), z, 1); if (k > .02) this.molecule(Q.mol, 0, v ? -.75 : -.75, { al: cl(k * 2), rang: 1, w: v ? 9.4 : 16, z: v ? 1.5 : 1.6 }); return; } if (Q.acide) { const h = s.h, u = v ? 1.5 : 1.4, Y = v ? -.9 : -.8, ap = cl(k * 2), n = L(0, h, cl(k * 2 - 1)); D.mots(V.m ? this.ecritAcide(Q.acide) : this.nommeAcide(Q.acide), 0, L(0, v ? 1.75 : 1.35, ap), z, 1); if (k > .02) { this.rangees('H⁺', Q.acide, n, 1, -h * u / 2 - (v ? 1.2 : 2.6), Y, u, ap, { fond: 0 }); D.mots(this.finAnion(Q.acide), v ? 2.7 : 3.4, Y, v ? .85 : 1.0, ap); } return; } const qc = Q3.ion(Q.c).q, qa = -Q3.ion(Q.a).q;
      /* k = 0: the question alone, .5: its two ions (or the anions and the places to fill, when the charge of the metal is what we look for), 1: the whole compound in blocks */
      D.mots(V.m ? this.ecrit(Q.c, Q.a) : this.nomme(Q.c, Q.a), 0, L(0, v ? 1.75 : 1.35, cl(k * 2)), z, 1);
      if (k > .02) { const plein = cl(k * 2 - 1), n1 = 1 + (s.a - 1) * plein, n2 = 1 + (s.b - 1) * plein, W = Math.max(s.a * qc, s.b * qa), u = Math.min(v ? 1.5 : 1.3, (v ? 9.4 : 16.5) / W), Y = v ? -.9 : -.8; if (plein > .02) this.rangees(Q.c, Q.a, n1, n2, -W * u / 2, Y, u, cl(k * 2), { fond: 0 }); else if (V.m && Q3.ion(Q.c).n[0].includes('(')) this.rangees(Q.c, Q.a, 0, s.b, -W * u / 2, Y, u, cl(k * 2)); else { const g = v ? 2.4 : 3.2, U = v ? 1.2 : 1.25; this.tuile(Q.c, -g, Y, U, cl(k * 2)); this.tuile(Q.a, g, Y, U, cl(k * 2)); } }
    }, { bas: 1 });
    const zones = [el('div'), el('div')], ordre = (n, m) => P[(n * 7 + (m ? 3 : 0)) % P.length], suivi = m => ({ change(Q) { V.Q[m] = Q; V.vu[m] = 0; V.k = 0; }, oui() { V.vu[m] = 1; } }); S.p.remove();
    const R = el('div', 'rang'); S.z.before(R); R.style.margin = '14px 0 4px'; S.z.style.display = 'block'; S.z.append(...zones); Ch.choix(R, [['du nom à la formule', 'from name to formula'], ['de la formule au nom', 'from formula to name']], 0, i => { V.m = i; V.k = V.vu[i]; zones.forEach((z, j) => z.style.display = i === j ? '' : 'none'); }); zones[1].style.display = 'none';
    const Q_ = (q, m) => typeof q === 'string' ? (m ? this.versNomMol(q) : this.versFormuleMol(q)) : q.length === 1 ? (m ? this.versNomAcide(q[0]) : this.versFormuleAcide(q[0])) : m ? this.versNom(...q) : this.versFormule(...q); S3.saisie(zones[0], n => Q_(ordre(n, 0), 0), { formule: 1, nom: ['La formule', 'The formula'], ...suivi(0) }); S3.saisie(zones[1], n => Q_(ordre(n, 1), 1), { nom: ['Le nom', 'The name'], ...suivi(1) });
    S.bouton('Un coup de pouce', 'A little help', () => { if (!V.vu[V.m]) V.vu[V.m] = .5; }, 'clair');
  },

  /* ================= polyatomic ions in 3D =================
     Ma.groupe('CO₃²⁻', x, y, { z: 1, ry, rx, al, q: 0 (without its charge), cro: 1 (between brackets) }): one atom is a ball, the whole group carries the charge. Gives back the places of its atoms */
  GROUPE: {
    'NH₄⁺': 'ammonium', 'OH⁻': 'hydroxyde', 'NO₃⁻': 'nitrate', 'CH₃COO⁻': 'ethanoate', 'CO₃²⁻': 'carbonate', 'SO₄²⁻': 'sulfate', 'HCO₃⁻': { a: [['O', -1.2, .66, 0], ['C', 0, -.03, 0], ['O', 0, -1.29, 0], ['O', 1.2, .66, 0], ['H', -1.98, .08, 0]], b: [[0, 1, 1], [1, 2, 2], [1, 3, 1], [0, 4, 1]] }, 'MnO₄⁻': 'permanganate',
    'PO₄³⁻': { a: [['P', 0, 0, 0], ['O', 0, 1.54, 0], ['O', 0, -.51, 1.45], ['O', -1.26, -.51, -.73], ['O', 1.26, -.51, -.73]], b: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [0, 4, 1]] },
    'HPO₄²⁻': { a: [['P', 0, 0, 0], ['O', 0, 1.54, 0], ['O', 0, -.51, 1.45], ['O', -1.26, -.51, -.73], ['O', 1.26, -.51, -.73], ['H', 1.79, .25, -1.02]], b: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [0, 4, 1], [4, 5, 1]] },
    'H₂PO₄⁻': { a: [['P', 0, 0, 0], ['O', 0, 1.54, 0], ['O', 0, -.51, 1.45], ['O', -1.26, -.51, -.73], ['O', 1.26, -.51, -.73], ['H', 1.79, .25, -1.02], ['H', -1.79, .25, -1.02]], b: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [0, 4, 1], [4, 5, 1], [3, 6, 1]] },
    'HSO₄⁻': { a: [['S', 0, 0, 0], ['O', 0, 1.49, 0], ['O', 0, -.5, 1.4], ['O', -1.22, -.5, -.7], ['O', 1.22, -.5, -.7], ['H', 1.75, .26, -1.0]], b: [[0, 1, 2], [0, 2, 2], [0, 3, 1], [0, 4, 1], [4, 5, 1]] },
    'SO₃²⁻': { a: [['S', 0, .29, 0], ['O', 0, -.29, 1.39], ['O', -1.21, -.29, -.7], ['O', 1.21, -.29, -.7]], b: [[0, 1, 2], [0, 2, 1], [0, 3, 1]] },
    'NO₂⁻': { a: [['N', 0, .37, 0], ['O', -1.05, -.3, 0], ['O', 1.05, -.3, 0]], b: [[0, 1, 2], [0, 2, 1]] },
    'ClO₄⁻': { a: [['Cl', 0, 0, 0], ['O', 0, 1.44, 0], ['O', 0, -.48, 1.36], ['O', -1.18, -.48, -.68], ['O', 1.18, -.48, -.68]], b: [[0, 1, 2], [0, 2, 2], [0, 3, 2], [0, 4, 1]] },
    'ClO₃⁻': { a: [['Cl', 0, .28, 0], ['O', 0, -.28, 1.38], ['O', -1.2, -.28, -.69], ['O', 1.2, -.28, -.69]], b: [[0, 1, 2], [0, 2, 2], [0, 3, 1]] },
    'ClO₂⁻': { a: [['Cl', 0, .49, 0], ['O', -1.29, -.4, 0], ['O', 1.29, -.4, 0]], b: [[0, 1, 2], [0, 2, 1]] },
    'ClO⁻': { a: [['Cl', -.84, 0, 0], ['O', .84, 0, 0]], b: [[0, 1, 1]] }
  },
  groupe(s, x, y, o = {}) {
    const al = typeof o.al === 'number' ? o.al : 1, z = o.z || 1, q = Q3.ion(s), p = q.q > 0, n = Math.abs(q.q), c = p ? '#1f55e0' : '#c2262e', w = (o.w || (o.cro ? 2.1 : 1.72)) * z, h = (o.h || (o.cro ? 1.95 : 1.62)) * z; if (al < .01) return [];
    const P = Ch.mol3(this.GROUPE[s], x, y, { rx: .3, ...o, z }); if (o.cro) for (const d of [-1, 1]) D.ligne([[x + d * (w - .3 * z), y + h], [x + d * w, y + h], [x + d * w, y - h], [x + d * (w - .3 * z), y - h]], '#5d6a8a', .07 * z + .02, al);
    if (o.q !== 0) D.big((n > 1 ? n : '') + (p ? '+' : '−'), x + w + (o.cro ? .22 : -.15) * z, y + h - .1 * z, o.sq || .95 * z, al, { c, w: 800, al: 'left', note: false }); return P;
  },

  /* ================= names of molecules =================
     Ma.mol('N₂O₄') = { f, E: [['N', 2], ['O', 4]], n: ['tétraoxyde de diazote', 'dinitrogen tetraoxide'] }: two non-metals, the atoms are counted with prefixes */
  PREF: [['', ''], ['mono', 'mono'], ['di', 'di'], ['tri', 'tri'], ['tétra', 'tetra'], ['penta', 'penta'], ['hexa', 'hexa'], ['hepta', 'hepta'], ['octa', 'octa'], ['nona', 'nona'], ['déca', 'deca']],
  ELEM: { H: ['hydrogène', 'hydrogen'], B: ['bore', 'boron'], C: ['carbone', 'carbon'], N: ['azote', 'nitrogen'], O: ['oxygène', 'oxygen'], F: ['fluor', 'fluorine'], Si: ['silicium', 'silicon'], P: ['phosphore', 'phosphorus'], S: ['soufre', 'sulfur'], Cl: ['chlore', 'chlorine'], Br: ['brome', 'bromine'], I: ['iode', 'iodine'], Xe: ['xénon', 'xenon'], As: ['arsenic', 'arsenic'] },
  RACINE: { O: ['oxyde', 'oxide'], F: ['fluorure', 'fluoride'], Cl: ['chlorure', 'chloride'], Br: ['bromure', 'bromide'], I: ['iodure', 'iodide'], S: ['sulfure', 'sulfide'], N: ['nitrure', 'nitride'], P: ['phosphure', 'phosphide'] },
  /* colours of the words: those of the balls, darker */
  MOT: { C: '#3a4256', O: '#c2262e', N: '#2f54d0', S: '#8f6b00', P: '#b5651d', F: '#1f7f55', Cl: '#2c8038', B: '#a0522d', Si: '#7a6240', Xe: '#0f7485', I: '#6b2fa0', Br: '#8e3b1f', H: '#5d6a8a' }, COMPTE: '#d97a00',
  mol(f) {
    const E = [...f.matchAll(/([A-Z][a-z]?)([₀-₉]*)/g)].map(m => [m[1], m[2] ? +[...m[2]].map(c => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).join('') : 1]), [[x, i], [y, j]] = E, colle = (p, w) => p === 'mono' && w[0] === 'o' ? 'mon' + w : p + w, de = i > 1 || !/^[aeiouyéh]/.test(this.ELEM[x][0]) ? ' de ' : ' d’';
    return { f, E, n: [colle(this.PREF[j][0], this.RACINE[y][0]) + de + (i > 1 ? this.PREF[i][0] : '') + this.ELEM[x][0], (i > 1 ? this.PREF[i][1] : '') + this.ELEM[x][1] + ' ' + colle(this.PREF[j][1], this.RACINE[y][1])] };
  },
  /* the same in colours, for D.mots or Ma.plaque: the subscripts and the prefixes in orange */
  ecritMol(f) { const b = n => n > 1 ? String(n).replace(/\d/g, c => '₀₁₂₃₄₅₆₇₈₉'[c]) : ''; return this.mol(f).E.flatMap(([e, n]) => [[e, this.MOT[e], 750], ...(n > 1 ? [[b(n), this.COMPTE, 800]] : [])]); },
  nommeMol(f, en = LG === 'en') {
    const { E: [[x, i], [y, j]] } = this.mol(f), k = en ? 1 : 0, p = (n, w) => n === 1 && w[0] === 'o' ? 'mon' : this.PREF[n][k], X = [...(i > 1 ? [[this.PREF[i][k], this.COMPTE, 800]] : []), [this.ELEM[x][k], this.MOT[x], 700]], Y = [[p(j, this.RACINE[y][k]), this.COMPTE, 800], [this.RACINE[y][k], this.MOT[y], 700]]; return en ? [...X, [' ' + Y[0][0], Y[0][1], 800], Y[1]] : [...Y, [i > 1 || !/^[aeiouyéh]/.test(this.ELEM[x][0]) ? ' de ' : ' d’', INK, 700], ...X];
  },
  /* every way of writing the name that is accepted */
  AUSSI: { 'N₂O': [['protoxyde d’azote', 'oxyde nitreux'], ['nitrous oxide']], NO: [['oxyde nitrique'], ['nitric oxide']], 'CCl₄': [['tétrachlorométhane'], ['tetrachloromethane']] },
  nomsMol(f) { const M = this.mol(f), K = [[M.n[0]], [M.n[1]]]; for (const L_ of K) for (const [a, b] of [['aoxyde', 'oxyde'], ['aoxide', 'oxide'], ['sulf', 'sulph']]) for (const q of [...L_]) if (q.includes(a)) L_.push(q.replaceAll(a, b)); (this.AUSSI[f] || []).forEach((L_, i) => K[i].push(...L_)); return K; },
  /* models that MOL has not, and the names of those it has */
  MOLS: {
    'CO₂': 'co2', CO: 'co', 'SO₂': 'so2', 'SO₃': 'so3', 'NO₂': 'no2', 'N₂O₄': 'n2o4', NO: 'no', 'BF₃': 'bf3', 'CF₄': 'cf4', 'SiF₄': 'sif4', 'PCl₃': 'pcl3', 'PCl₅': 'pcl5', 'SF₆': 'sf6', 'SF₄': 'sf4', 'ClF₃': 'clf3', 'XeF₄': 'xef4', 'XeF₂': 'xef2', 'BrF₅': 'brf5', 'CCl₄': 'tetrachloromethane',
    'N₂O': { a: [['N', -1.16, 0, 0], ['N', 0, 0, 0], ['O', 1.19, 0, 0]], b: [[0, 1, 3], [1, 2, 1]] },
    'NCl₃': { a: [['N', 0, .38, 0], ['Cl', 0, -.2, 1.64], ['Cl', -1.42, -.2, -.82], ['Cl', 1.42, -.2, -.82]], b: [[0, 1, 1], [0, 2, 1], [0, 3, 1]] }, 'NF₃': { a: [['N', 0, .38, 0], ['F', 0, -.2, 1.24], ['F', -1.07, -.2, -.62], ['F', 1.07, -.2, -.62]], b: [[0, 1, 1], [0, 2, 1], [0, 3, 1]] },
    'SCl₂': { a: [['S', 0, .55, 0], ['Cl', -1.56, -.7, 0], ['Cl', 1.56, -.7, 0]], b: [[0, 1, 1], [0, 2, 1]] }, 'OF₂': { a: [['O', 0, .4, 0], ['F', -1.1, -.45, 0], ['F', 1.1, -.45, 0]], b: [[0, 1, 1], [0, 2, 1]] }, 'Cl₂O': { a: [['O', 0, .5, 0], ['Cl', -1.4, -.45, 0], ['Cl', 1.4, -.45, 0]], b: [[0, 1, 1], [0, 2, 1]] },
    'N₂O₃': { a: [['N', -.93, 0, 0], ['N', .93, 0, 0], ['O', -1.55, .97, 0], ['O', 1.52, 1.07, 0], ['O', 1.52, -1.07, 0]], b: [[0, 1, 1], [0, 2, 2], [1, 3, 2], [1, 4, 1]] }, 'N₂O₅': { a: [['O', 0, .55, 0], ['N', -1.27, -.2, 0], ['N', 1.27, -.2, 0], ['O', -2.3, .4, 0], ['O', -1.25, -1.4, 0], ['O', 2.3, .4, 0], ['O', 1.25, -1.4, 0]], b: [[0, 1, 1], [0, 2, 1], [1, 3, 2], [1, 4, 1], [2, 5, 2], [2, 6, 1]] },
    'S₂Cl₂': { a: [['S', -.97, .35, 0], ['S', .97, .35, 0], ['Cl', -1.9, -1.35, .6], ['Cl', 1.9, -1.35, -.6]], b: [[0, 1, 1], [0, 2, 1], [1, 3, 1]] }, 'IF₇': { a: [['I', 0, 0, 0], ['F', 0, 1.79, 0], ['F', 0, -1.79, 0], ...[0, 1, 2, 3, 4].map(i => ['F', 1.86 * Math.cos(i * 1.2566), 0, 1.86 * Math.sin(i * 1.2566)])], b: [1, 2, 3, 4, 5, 6, 7].map(i => [0, i, 1]) }
  },
  /* a molecule, in 3D if its shape is known, or its atoms in a row. o.z = size, o.w = room in width, o.rang = 1: in a row anyway */
  molecule(f, x, y, o = {}) {
    const al = typeof o.al === 'number' ? o.al : 1, z = o.z || 1; if (al < .01) return; if (this.MOLS[f] && !o.rang) return Ch.mol3(this.MOLS[f], x, y, { rx: .3, lettres: true, ...o, z }); const A = this.mol(f).E.flatMap(([e, n]) => Array(n).fill(e)), r = Math.min(.52 * z, (o.w || 99) / (A.length * 2.25)); A.forEach((e, i) => this.grain(e, [x + (i - (A.length - 1) / 2) * r * 2.2, y], r, al));
  },
  /* questions for S3.saisie, with hints that look at what was typed */
  versFormuleMol(f) {
    const M = this.mol(f), [[x, i], [y, j]] = M.E, plat = q => q.replace(/[₀-₉]/g, c => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c)), p = (n, k) => this.PREF[n][k], bout = (e, n, k) => n > 1 ? `${p(n, k)} ${k ? 'gives' : 'donne'} ${n} ${e}` : `1 ${e}`;
    return { mol: f, q: [`Écris la formule du composé <b>${M.n[0]}</b>.`, `Write the formula of <b>${M.n[1]}</b>.`], rep: [[f], [f]], oui: [`${f} : ${bout(x, i, 0)}, ${bout(y, j, 0)}.`, `${f}: ${bout(x, i, 1)}, ${bout(y, j, 1)}.`], aide: T => {
      const t = plat(T.replace(/\s/g, '')), d = plat(f); if (t.toLowerCase() === d.toLowerCase()) return ['Regarde les majuscules : dans un symbole, seule la première lettre en est une.', 'Look at the capitals: in a symbol, only the first letter is one.'];
      const m = t.match(new RegExp(`^${x}(\\d*)${y}(\\d*)$`)), w = t.match(new RegExp(`^${y}(\\d*)${x}(\\d*)$`)); if (w) return [`Dans la formule, le symbole ${x} vient en premier.`, `In the formula, the symbol ${x} comes first.`];
      if (m) { const a = +(m[1] || 1), b = +(m[2] || 1); if (a === i && b === j) return ['Les nombres sont bons, mais le 1 ne s’écrit pas.', 'The numbers are right, but the 1 is not written.']; if (a === j && b === i) return ['Les deux indices sont inversés.', 'The two subscripts are the wrong way round.']; if (a * j === b * i) return ['On ne simplifie pas : la formule compte les vrais atomes de la molécule.', 'We don’t simplify: the formula counts the real atoms of the molecule.']; const [e, n] = a !== i ? [x, i] : [y, j]; return n > 1 ? [`Le préfixe ${p(n, 0)} donne l’indice de ${e}.`, `The prefix ${p(n, 1)} gives the subscript of ${e}.`] : [`Sans préfixe${e === y ? ', ou avec mono' : ''}, il y a un seul ${e}.`, `Without a prefix${e === y ? ', or with mono' : ''}, there is only one ${e}.`]; }
      return [`Les symboles sont ${x} et ${y}.`, `The symbols are ${x} and ${y}.`];
    } };
  },
  versNomMol(f) {
    const M = this.mol(f), [[x, i], [y, j]] = M.E, net = q => q.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['’\s\u00a0()-]/g, ''), maj = q => q[0].toUpperCase() + q.slice(1), RF = net(this.RACINE[y][0]), RE = net(this.RACINE[y][1]), XF = net(this.ELEM[x][0]), XE = net(this.ELEM[x][1]), PR = 'mono|mon|di|tri|tetra|tetr|penta|pent|hexa|hex|hepta|hept|octa|oct|nona|deca|dec', val = q => q ? ['', 'mon', 'di', 'tri', 'tetr', 'pent', 'hex', 'hept', 'oct', 'nona', 'dec'].findIndex((p, k) => k && q.startsWith(p)) : 0;
    return { mol: f, q: [`Nomme le composé <b>${f}</b>.`, `Name the compound <b>${f}</b>.`], rep: this.nomsMol(f), oui: [`${maj(M.n[0])}.`, `${maj(M.n[1])}.`], aide: T => {
      const t = net(T), a = t.match(new RegExp(`^(${PR})?${RF}(?:de|d)(${PR})?${XF}$`)), b = t.match(new RegExp(`^(${PR})?${XE}(${PR})?${RE}$`)), m = a ? [val(a[1]), val(a[2])] : b ? [val(b[2]), val(b[1])] : null;
      if (/(i{1,3}|iv|vi?)$/.test(t) && /[(\s][IV]+\)?$/.test(T.trim())) return ['Pas de chiffre romain entre deux non-métaux : on compte les atomes avec des préfixes.', 'No Roman numeral between two non-metals: we count the atoms with prefixes.'];
      if (m) { const [pj, pi] = m; if (!pj && !pi) return ['Deux non-métaux : le nom doit compter les atomes, avec des préfixes.', 'Two non-metals: the name has to count the atoms, with prefixes.']; if (pi === 1) return ['Pour le premier élément de la formule, « mono » ne s’écrit pas.', 'For the first element of the formula, “mono” is not written.']; if (pj !== j) return pj ? [`Regarde l’indice de ${y} : quel préfixe veut dire ${j}?`, `Look at the subscript of ${y}: which prefix means ${j}?`] : [`${maj(this.RACINE[y][0])} a toujours un préfixe, même pour un seul atome.`, `${maj(this.RACINE[y][1])} always has a prefix, even for a single atom.`]; return i > 1 ? [`Il y a ${i} atomes ${x} : ce nom-là prend un préfixe aussi.`, `There are ${i} ${x} atoms: that name takes a prefix too.`] : [`Un seul atome ${x} : pas de préfixe devant son nom.`, `Only one ${x} atom: no prefix before its name.`]; }
      if (new RegExp(`^(${PR})?${XF}`).test(t) && t.includes(RF)) return ['En français, on commence par le dernier élément de la formule.', 'In French, we start with the last element of the formula.'];
      if (!t.includes(RF) && !t.includes(RE)) return [`L’élément ${y} change de fin : son nom devient « ${this.RACINE[y][0]} ».`, `The element ${y} changes its ending: its name becomes “${this.RACINE[y][1]}”.`]; return [`L’élément ${x} garde son nom : ${this.ELEM[x][0]}.`, `The element ${x} keeps its name: ${this.ELEM[x][1]}.`];
    } };
  },

  /* ================= names of acids =================
     Ma.acide('SO₄²⁻') = { a, h: 2, k: 1, f: 'H₂SO₄', n: ['acide sulfurique', 'sulfuric acid'] }: an anion and as many H⁺ as it has negative charges. k = 0: -ure → -hydrique, 1: -ate → -ique, 2: -ite → -eux */
  ACIDES: { 'F⁻': ['fluor', 'fluor', 0], 'Cl⁻': ['chlor', 'chlor', 0], 'Br⁻': ['brom', 'brom', 0], 'I⁻': ['iod', 'iod', 0], 'S²⁻': ['sulf', 'sulfur', 0], 'CN⁻': ['cyan', 'cyan', 0], 'NO₃⁻': ['nitr', 'nitr', 1], 'SO₄²⁻': ['sulfur', 'sulfur', 1], 'CO₃²⁻': ['carbon', 'carbon', 1], 'PO₄³⁻': ['phosphor', 'phosphor', 1], 'CH₃COO⁻': ['acét', 'acet', 1], 'ClO₃⁻': ['chlor', 'chlor', 1], 'ClO₄⁻': ['perchlor', 'perchlor', 1], 'NO₂⁻': ['nitr', 'nitr', 2], 'SO₃²⁻': ['sulfur', 'sulfur', 2], 'ClO₂⁻': ['chlor', 'chlor', 2], 'ClO⁻': ['hypochlor', 'hypochlor', 2] },
  FINS: [['ure', 'ide', 'hydrique', 'ic'], ['ate', 'ate', 'ique', 'ic'], ['ite', 'ite', 'eux', 'ous']],
  acide(a) { const [rf, re, k] = this.ACIDES[a], A = Q3.ion(a), h = -A.q, F = this.FINS[k]; return { a, h, k, rf, re, f: a === 'CH₃COO⁻' ? 'CH₃COOH' : 'H' + (h > 1 ? '₂₃'[h - 2] : '') + A.f, n: ['acide ' + rf + F[2], (k ? '' : 'hydro') + re + F[3] + ' acid'] }; },
  /* the same in colours, for D.mots or Ma.plaque: H in blue (the cation), the anion in red, the endings in orange. Ma.finAnion('SO₄²⁻') = sulf|ate, Ma.nommeAcide = acide sulfur|ique. fin = 0 to 2: another ending (for an activity), −1: '…' */
  ecritAcide(a) { const { f, h } = this.acide(a), B = '#1f55e0', R = '#c2262e', A = Q3.ion(a).f; return a === 'CH₃COO⁻' ? [[A, R, 750], ['H', B, 750]] : [['H' + (h > 1 ? '₂₃'[h - 2] : ''), B, 750], [A, R, 750]]; },
  finAnion(a, en = LG === 'en') { const k = this.ACIDES[a][2], n = Q3.ion(a).n[en ? 1 : 0], F = this.FINS[k][en ? 1 : 0]; return [[n.slice(0, -F.length), '#c2262e', 700], [F, this.COMPTE, 800]]; },
  nommeAcide(a, en = LG === 'en', fin) { const { rf, re, k } = this.acide(a), q = fin ?? k, F = q < 0 ? ['', '', '…', '…'] : this.FINS[q], R = '#c2262e', C = this.COMPTE; return en ? [...(q === 0 ? [['hydro', C, 800]] : []), [re, R, 700], [F[3], C, 800], [' acid', INK, 700]] : [['acide ', INK, 700], [rf, R, 700], [F[2], C, 800]]; },
  nomsAcide(a) { const M = this.acide(a), K = [[M.n[0]], [M.n[1]]]; if (a === 'CH₃COO⁻') { K[0].push('acide éthanoïque'); K[1].push('ethanoic acid'); } if (a === 'S²⁻') K[0].push('acide hydrosulfurique'); if (M.n[1].includes('sulf')) K[1].push(M.n[1].replace('sulf', 'sulph')); return K; },
  /* le chlorure, l’iodure */
  leNom(a) { const n = Q3.ion(a).n[0]; return (/^[aeiouyéh]/.test(n) ? 'l’' : 'le ') + n; },
  /* questions for S3.saisie, with hints that look at what was typed */
  versFormuleAcide(a) {
    const M = this.acide(a), A = Q3.ion(a), F = this.FINS[M.k], plat = q => q.replace(/[₀-₉]/g, c => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c)), cible = plat(M.f), af = plat(A.f), aussi = a === 'CH₃COO⁻' ? ['HCH₃COO', 'HC₂H₃O₂', 'CH₃CO₂H'] : [];
    return { acide: a, q: [`Écris la formule de l’<b>${M.n[0]}</b>.`, `Write the formula of <b>${M.n[1]}</b>.`], rep: [[M.f, M.f + '(aq)', ...aussi], [M.f]], oui: [`${M.f} : ${a} a ${M.h} charge${M.h > 1 ? 's négatives' : ' négative'}, donc ${M.h} H.`, `${M.f}: ${a} has ${M.h} negative charge${M.h > 1 ? 's' : ''}, so ${M.h} H.`], aide: T => {
      const t = plat(T.replace(/\s/g, '')).replace(/\(aq\)$/i, ''); if (t.toLowerCase() === cible.toLowerCase()) return ['Regarde les majuscules : dans un symbole, seule la première lettre en est une.', 'Look at the capitals: in a symbol, only the first letter is one.'];
      if (/[+⁺−⁻-]/.test(t)) return ['Les charges ne s’écrivent pas dans la formule de l’acide.', 'The charges are not written in the formula of the acid.']; if (t === af) return ['C’est la formule de l’anion : il manque les H⁺.', 'This is the formula of the anion: the H⁺ are missing.']; if (!/H/.test(t)) return ['Un acide apporte des ions H⁺ : sa formule contient H.', 'An acid brings H⁺ ions: its formula contains H.'];
      const m = t.match(/^H(\d*)(.+)$/); if (m && m[2] === af) return +(m[1] || 1) === M.h ? ['Tout est bon, sauf un signe : le 1 ne s’écrit pas.', 'Everything is right but one sign: the 1 is not written.'] : [`L’anion est bon. ${a} a ${M.h} charge${M.h > 1 ? 's négatives' : ' négative'} : il faut autant de H⁺.`, `The anion is right. ${a} has ${M.h} negative charge${M.h > 1 ? 's' : ''}: it needs as many H⁺.`];
      return [`La fin « ${F[2]} » vient d’un anion en « ${F[0]} » : ${this.leNom(a)}, ${a}.`, `${M.k ? `The ending “${F[3]}”` : '“Hydro…ic”'} comes from an anion in “${F[1]}”: ${A.n[1]}, ${a}.`];
    } };
  },
  versNomAcide(a) {
    const M = this.acide(a), A = Q3.ion(a), F = this.FINS[M.k], net = q => q.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['’\s\u00a0-]/g, ''), maj = q => q[0].toUpperCase() + q.slice(1), de = [`${maj(A.n[0])} finit en -${F[0]}, donc l’acide finit en -${F[2]}.`, `${maj(A.n[1])} ends in -${F[1]}, so the acid ${M.k ? `ends in -${F[3]}` : 'starts with hydro- and ends in -ic'}.`];
    return { acide: a, q: [`Nomme l’acide <b>${M.f}</b>${M.k ? '' : '(aq)'}.`, `Name the acid <b>${M.f}</b>${M.k ? '' : '(aq)'}.`], rep: this.nomsAcide(a), oui: [`${maj(M.n[0])}. ${de[0]}`, `${maj(M.n[1])}. ${de[1]}`], aide: T => {
      const t = net(T), f = t.startsWith('acide'), e = t.endsWith('acid'), c = f ? t.slice(5) : e ? t.slice(0, -4) : t; if (!f && !e) return ['Le nom commence par le mot « acide ».', 'The name ends with the word “acid”.'];
      const g = e ? (/ous$/.test(c) ? 2 : /^hydro/.test(c) ? 0 : 1) : /eux$/.test(c) ? 2 : /hydrique$|^hydro/.test(c) ? 0 : 1; if (g !== M.k) return [`L’anion est ${a}, ${this.leNom(a)} : quelle fin donne -${F[0]}?`, `The anion is ${a}, ${A.n[1]}: which ending does -${F[1]} give?`];
      if (/^sulf(ique|eux|ic|ous)$/.test(c)) return ['La fin est bonne, mais la racine s’allonge : sulfur-.', 'The ending is right, but the root gets longer: sulfur-.']; if (/^phosph(ique|ic)$/.test(c)) return ['La fin est bonne, mais la racine s’allonge : phosphor-.', 'The ending is right, but the root gets longer: phosphor-.'];
      return [`La fin est bonne. Le début vient du nom de l’anion, ${this.leNom(a)}.`, `The ending is right. The beginning comes from the name of the anion, ${A.n[1]}.`];
    } };
  }
};
