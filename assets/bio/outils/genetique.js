/* Drawings shared by the lessons of the strand "Génétique moléculaire": mouse, bacteria, virus, chromosome, tubes, plasmid, gel. */
const BRIN1 = '#2f50d8', BRIN2 = '#ee8420', ARN = '#8a3fd1', ACIER = '#8794ab';
const forme_ = (...n) => Object.fromEntries(n.map(q => [q, `outils/formes/${q}.webp`]));       // charger(forme_('ecori', 'taq'))
const passe = (u, k = 6) => cl(Math.min(u * k, (1 - u) * k));                                   // appears at u = 0, goes away at u = 1
/* the point at the part u of a road of points */
const surRoute = (P, u) => { const l = [0]; for (let i = 1; i < P.length; i++) l.push(l[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const f = cl(u) * l[l.length - 1]; let i = 1; while (i < P.length - 1 && l[i] < f) i++; return mix(P[i - 1], P[i], cl((f - l[i - 1]) / (l[i] - l[i - 1] || 1))); };
/* the genetic code: acide('GAG') = 'Glu', acide('TAA') = '' (stop). Works with T or U */
const AA3 = { F: 'Phe', L: 'Leu', S: 'Ser', Y: 'Tyr', C: 'Cys', W: 'Trp', P: 'Pro', H: 'His', Q: 'Gln', R: 'Arg', I: 'Ile', M: 'Met', T: 'Thr', N: 'Asn', K: 'Lys', V: 'Val', A: 'Ala', D: 'Asp', E: 'Glu', G: 'Gly' };
const acide = c => { const n = [...c].map(l => 'TCAG'.indexOf(l === 'U' ? 'T' : l)); if (n.length < 3 || n.some(i => i < 0)) return null; const q = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG'[n[0] * 16 + n[1] * 4 + n[2]]; return q === '*' ? '' : AA3[q]; };
const COULEUR_AA = { Met: '#ec6a24', Glu: '#d93a3f', Val: '#2b6fd6', Tyr: '#2f9e6b', Cys: '#e0ac1c', Ser: '#9457d8', Ile: '#1f9fae', Ala: '#7a8797', Gly: '#b9793a', Leu: '#5468c8', Pro: '#c2559a', His: '#58a53c', Thr: '#b8662e', Lys: '#3c86a8', Arg: '#6b4fc0', Asp: '#c8504c', Asn: '#c98a2c', Gln: '#a9497a', Phe: '#4d7d3a', Trp: '#5b5f9e' };
Object.assign(OUTILS, {
  /* a mouse that stands on the height y (needs forme_('souris')). s = 1 looks to the right. mort: on its back */
  souris(x, y, z = 1, s = 1, al = 1, mort = 0) {
    if (al < .01) return; this.pic('ombre', x, y + .02, 3.9 * z, al * .4, 0, .2); const Y = y + (mort ? .74 : .92) * z; this.forme('souris', x, Y, z, al, 0, mort ? -1 : 1, s); const e = [x + s * 1.13 * z, Y + (mort ? -.02 : .06) * z];
    if (mort) this.croix(...e, .10 * z, al, INK); else { this.ball_(e, .085 * z, INK, al); this.ball_([e[0] + .03 * z, e[1] + .03 * z], .03 * z, '#fff', al); }
  },
  /* a syringe: its needle ends at (x,y), it points down at the angle a. k = how much is left in it */
  seringue(x, y, z = 1, k = 1, al = 1, c = '#e98aa8', a = -.5) { if (al < .01) return; this.tourne(x, y, a, () => { const p = (u, v) => [x + u * z, y + v * z], bx = (u0, v0, u1, v1, q, w = 0, t = q) => this.ligne([p(u0, v0), p(u1, v0), p(u1, v1), p(u0, v1)], q, w * z, al, { ferme: 1, plein: t }); this.ligne([p(0, 0), p(0, 1.0)], ACIER, .07 * z, al); bx(-.16, .95, .16, 1.2, '#c9d2e0'); bx(-.36, 1.2, .36, 3.1, '#9fb0c8', .05, '#f4f8ff'); bx(-.30, 1.25, .30, 1.25 + 1.6 * k, c); const h = 1.25 + 1.6 * k; bx(-.32, h, .32, h + .2, '#39415a'); bx(-.06, h + .2, .06, h + 1.6, '#9fb0c8'); bx(-.34, h + 1.55, .34, h + 1.72, '#7d8ca6'); bx(-.55, 3.05, .55, 3.2, '#9fb0c8'); }); },
  /* two round bacteria side by side, as in pneumonia. caps = 0 to 1: their capsule. mortes: grey, with a cross */
  pneumo(x, y, z = 1, caps = 0, al = 1, mortes = 0, rot = 0) {
    if (al < .01) return; const c = mortes ? '#a9aebb' : caps > .5 ? '#d8436f' : '#3f8fd6', d = [Math.cos(rot) * .36 * z, Math.sin(rot) * .36 * z];
    if (caps > .02) this.groupe(al * caps, () => { this.ligne([[x - d[0], y - d[1]], [x + d[0], y + d[1]]], mortes ? '#c9cdd8' : '#f3a9bf', 1.52 * z, 1); this.ligne([[x - d[0], y - d[1]], [x + d[0], y + d[1]]], mortes ? '#e9ebf1' : '#fde3ea', 1.36 * z, 1); });
    for (const s of [-1, 1]) this.ball(c, x + s * d[0], y + s * d[1], .40 * z, al); if (mortes) this.croix(x, y, .26 * z, al * .9, '#5b6172');
  },
  /* a virus that attacks bacteria: its feet stand on (x,y). adn = 0 (in the head) to 1 (gone down below). o.ct, o.ca = colours of the coat and of the DNA, o.ht, o.ha = halo on them */
  phage(x, y, z = 1, al = 1, adn = 0, o = {}) {
    if (al < .01) return; const p = (u, v) => [x + u * z, y + v * z], c = o.ct || '#e08a3c', a = o.ca || BRIN1; this.shade(...p(0, 2.6), 1.0 * z, al * .7);
    if (o.ht) { this.pic('halo', ...p(0, 2.75), 4.6 * z, al * o.ht); this.pic('halo', ...p(0, 1.0), 2.6 * z, al * o.ht); }
    for (const s of [-1, 1]) for (const [k, h] of [[1.25, 1.35], [.62, 1.15]]) this.ligne([p(s * .12, .62), p(s * k * .72, h), p(s * k, .02)], sombre(c, .18), .085 * z, al);
    this.ligne([p(0, 1.95), p(0, .45)], sombre(c, .25), .42 * z, al); for (let i = 0; i < 6; i++) this.ligne([p(-.17, .62 + i * .24), p(.17, .62 + i * .24)], clair(c, .35), .07 * z, al); this.ligne([p(-.34, .45), p(.34, .45)], sombre(c, .1), .16 * z, al); this.ligne([p(-.30, 1.92), p(.30, 1.92)], sombre(c, .1), .14 * z, al);
    this.hexagone(...p(0, 2.85), 1.05 * z, c, al, '', 6, Math.PI / 6); this.hexagone(...p(0, 2.85), .76 * z, clair(c, .62), al, '', 6, Math.PI / 6);
    const enroule = (cx, cy, r, n) => Array.from({ length: n * 10 + 1 }, (_, i) => { const u = i / (n * 10); return p(cx + r * Math.sin(u * n * 2 * Math.PI) * (.55 + .45 * Math.sin(u * 7)), cy + r * (1 - 2 * u) * .92); }), k1 = 1 - cl(adn * 1.7), k2 = cl(adn * 1.7 - .7);
    if (o.ha) { this.pic('halo', ...p(0, 2.85), 2.8 * z, al * o.ha * k1); this.pic('halo', ...p(0, -1.15), 3.2 * z, al * o.ha * k2); }
    if (k1 > .02) this.ligne(enroule(0, 2.85, .54, 5).slice(Math.floor((1 - k1) * 50)), a, .12 * z, al); if (o.vide) return; if (adn > .03 && adn < .97) this.ligne([p(0, 2.3), p(0, .2)], a, .10 * z, al); if (k2 > .02) this.ligne(enroule(0, -1.15, .62, 5).slice(0, 1 + Math.floor(k2 * 50)), a, .12 * z, al);
  },
  /* a rod-shaped bacterium seen from the outside or open (o.ouvert), with its chromosome (o.adn, o.dx = moved to the side, o.ech = narrower) */
  bacille(x, y, w, al = 1, o = {}) {
    if (al < .01) return; const c = o.c || '#4fae7a', h = w * (o.h || .46), rot = o.rot || 0; this.pic('ombre', x + .1, y - h * .35, w * 1.15, al * .35, rot, h / w * 1.2);
    this.tourne(x, y, rot, () => this.groupe(al, () => { this.plaque(x, y, w, h, sombre(c, .22), 1, h / 2); this.plaque(x - w * .006, y + h * .02, w * .975, h * .93, c, 1, h / 2); if (o.ouvert === false) { this.plaque(x, y + h * .22, w * .80, h * .20, clair(c, .45), .75, h / 2); return; } this.plaque(x, y, w * .90, h * .78, o.dedans || '#eefaf2', 1, h / 2);
      if (o.adn) this.ligne(Array.from({ length: 121 }, (_, i) => { const a = i / 120 * 2 * Math.PI, r = 1 + .34 * Math.sin(a * 9) + .10 * Math.sin(a * 5 + 1); return [x + (o.dx || 0) + Math.cos(a) * w * .19 * r * (o.ech || 1), y + Math.sin(a) * h * .23 * r]; }), typeof o.adn === 'string' ? o.adn : '#7c8cc4', .06, 1, { ferme: 1 }); }));
  },
  /* an X-shaped chromosome */
  chromosome(x, y, z = 1, al = 1, c = BRIN1, rot = 0) { if (al < .01) return; this.shade(x, y, .9 * z, al * .6); this.tourne(x, y, rot, () => { for (const s of [-1, 1]) this.tube(this.lisse([[x + s * .62 * z, y + 1.25 * z], [x + s * .44 * z, y + .55 * z], [x + s * .15 * z, y + .08 * z], [x + s * .42 * z, y - .6 * z], [x + s * .66 * z, y - 1.45 * z]], 8), .50 * z, c, al); this.ball(sombre(c, .25), x, y + .06 * z, .24 * z, al); }); },
  /* a lab tube that stands on (x,y): w wide, h high. n = how full (0 to 1), c = colour of the liquid, culot = colour of what lies at the bottom */
  eprouvette(x, y, w, h, al = 1, o = {}) {
    if (al < .01) return; const r = w / 2, F = (k, i = 0) => { const P = [], R = r - i; P.push([x - R, y + r + (h - r) * k]); for (let q = 0; q <= 16; q++) { const a = Math.PI + q / 16 * Math.PI; P.push([x + R * Math.cos(a), y + r + (r - i) * (o.pointe ? 1.0 : 1) * Math.sin(a)]); } P.push([x + R, y + r + (h - r) * k]); return P; };
    this.pic('ombre', x + .08, y + .02, w * 1.7, al * .35, 0, .22); this.ligne(F(1), '#9fb0c8', .05, al * .55, { ferme: 1, plein: '#f6faff' }); if (o.n > .01) this.ligne(F(o.n, .07), o.c || '#cfe3f7', 0, al, { ferme: 1, plein: o.c || '#cfe3f7' });
    if (o.culot) this.ligne(F(-.0, .07).map(([a, b]) => [a, Math.min(b, y + r * .62)]), o.culot, 0, al * (o.alc ?? 1), { ferme: 1, plein: o.culot }); this.ligne(F(1), '#7f93ad', .07, al); this.ligne([[x - r * 1.22, y + h], [x + r * 1.22, y + h]], '#7f93ad', .13, al); this.ligne([[x - r * .62, y + h * .88], [x - r * .62, y + r * 1.1]], '#fff', w * .07, al * .8);
  },
  /* a circle of DNA. o.genes = [[from, to, colour, name], ...] in turns (0 = top, clockwise). o.ouvert = 0 to 1: it opens at o.en */
  plasmide(x, y, r, al = 1, o = {}) {
    if (al < .01) return; const a = u => Math.PI / 2 - u * 2 * Math.PI, w = o.w || r * .22, g0 = (o.ouvert || 0) * .075, e = o.en || 0, arc = (u0, u1, R = r, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const u = u0 + (u1 - u0) * i / n; return [x + R * Math.cos(a(u)), y + R * Math.sin(a(u))]; }), T = [[e + g0, e + 1 - g0]];
    for (const [p, q] of T) { this.tube(arc(p, q, r, 90), w, o.c || '#5c74e0', al); } for (const [p, q, c, nom] of o.genes || []) { this.tube(arc(p, q, r, 40), w * 1.12, c, al); if (nom) { const m = (p + q) / 2, R = r + w * .5 + (o.dn || .75), [X, Y] = arc(m, m, R, 1)[0]; this.big(nom, X, Y, o.size || .38, al, { w: 700 }); } }
    if (o.barreaux !== false) for (let i = 0; i < 40; i++) { const u = i / 40, d = mod(u - e + .5, 1) - .5; if (Math.abs(d) < g0 + .012 && g0 > 0) continue; this.ligne([arc(u, u, r - w * .27, 1)[0], arc(u, u, r + w * .27, 1)[0]], '#fff', w * .11, al * .45); }
  },
  /* a small round loop of DNA or RNA seen from far: a wavy line */
  ruban(x, y, l, al = 1, c = BRIN1, o = {}) { if (al < .01) return; const z = o.z || 1, t = o.t || 0, P = Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [x + (u - .5) * l, y + .16 * z * Math.sin(u * (o.n || 4) * 2 * Math.PI + t * 2)]; }); this.tourne(x, y, o.rot || 0, () => { this.ligne(P.map(([a, b]) => [a + .03, b - .06]), 'rgba(27,22,51,.18)', .17 * z, al); this.ligne(P, sombre(c, .2), .16 * z, al); this.ligne(P.map(([a, b]) => [a, b + .02 * z]), clair(c, .15), .09 * z, al); }); },
  /* one letter on a square. o.c = colour, o.vif = 0 to 1: a red frame around it */
  tuile(l, x, y, w, al = 1, o = {}) { if (al < .01) return; this.plaque(x, y - .05 * w, w * .92, w * .92, 'rgba(27,22,51,.16)', al, w * .14); this.plaque(x, y, w * .92, w * .92, o.c || BASES[l] || '#dfe5f1', al, w * .14); this.big(l, x, y, w * .60, al, { w: 750, note: false }); if (o.vif > .01) this.cadreDe(x, y, w * 1.02, w * 1.02, al * o.vif, RED); },
  /* where the letter i of a gene stands: w = width of a letter, e = space between two codons */
  placeGene(i, x, w, e = w * .38) { return x + (i + .5) * w + Math.floor(i / 3) * e; }, largeurGene(n, w, e = w * .38) { return n * w + (Math.ceil(n / 3) - 1) * e; },
  /* a gene (coding strand) with its protein below, centred on x. o.al(i) letters, o.vif = { i: strength }, o.prot = 0 to 1 how much of the protein is there, o.dy = distance to the protein, o.aa(j) = 0 to 1 */
  gene(seq, x, y, w, al = 1, o = {}) {
    if (al < .01) return; const e = w * .38, x0 = x - this.largeurGene(o.n || seq.length, w, e) / 2, N = Math.floor(seq.length / 3), dy = o.dy || w * 1.75, r = o.r || w * .62, X = i => this.placeGene(i, x0, w, e), V = j => X(j * 3 + 1);
    [...seq].forEach((l, i) => l !== ' ' && this.tuile(l, X(i), y, w, al * (o.al ? o.al(i) : 1), { vif: o.vif && o.vif[i] })); if (!o.prot) return; let fin = N; for (let j = 0; j < N; j++) if (acide(seq.slice(j * 3, j * 3 + 3)) === '') { fin = j; break; }
    const K = j => cl(o.prot * N * 1.15 - j) * al; for (let j = 1; j < fin; j++) this.ligne([[V(j - 1), y - dy], [V(j), y - dy]], '#6d7688', w * .16, K(j));
    for (let j = 0; j < N; j++) { if (j > fin) { if (o.perdu !== false) this.place(V(j), y - dy, r * .9, K(j) * .5); continue; } this.ligne([[V(j) - w * 1.3, y - w * .56], [V(j) - w * 1.3, y - w * .66], [V(j) + w * 1.3, y - w * .66], [V(j) + w * 1.3, y - w * .56]], '#6d7688', w * .05, K(j)); if (j === fin) { this.hexagone(V(j), y - dy, r * 1.05, RED, K(j), '', 8, Math.PI / 8); this.big(LG === 'en' ? 'STOP' : 'ARRÊT', V(j), y - dy, r * (LG === 'en' ? .62 : .52), K(j), { w: 800, c: '#fff', note: false }); } else { const a = acide(seq.slice(j * 3, j * 3 + 3)); this.ball(COULEUR_AA[a], V(j), y - dy, r, K(j)); this.big(a, V(j), y - dy, r * .74, K(j), { w: 750, c: '#fff', note: false }); } }
  },
  /* a chromosome lying flat, made of named pieces: q = [[name, colour, place along x, height, how visible, turned 0 to 1], ...]. w = width of a piece */
  morceaux(q, x, y, w, h, al = 1) { for (const [n, c, u, v = 0, k = 1, r = 0] of q) { if (k * al < .01) continue; const X = x + u, Y = y + v; this.tourne(X, Y, r * Math.PI, () => { this.plaque(X, Y - .05, w * .97, h, sombre(c, .25), al * k, h * .28); this.plaque(X, Y + .03, w * .95, h * .92, c, al * k, h * .26); this.plaque(X, Y + h * .26, w * .74, h * .16, clair(c, .5), al * k * .8, h * .08); }); this.big(n, X, Y - h * .02, h * .52, al * k, { w: 800, c: '#fff', note: false }); } },
  /* a stretch of DNA with coloured pieces: q = [[x0, x1, colour, letter, how visible, glow], ...]. o.x0, o.x1 = ends of the DNA, o.h = height of the pieces */
  bande(q, y, al = 1, o = {}) {
    if (al < .01) return; const h = o.h || .95, X0 = o.x0 ?? q[0][0] - .6, X1 = o.x1 ?? q[q.length - 1][1] + .6; this.helice(X0, X1, y, { r: h * .36, pas: h * 2.1, al, w: h * .13 });
    for (const [a, b, c, l, k = 1, v = 0] of q) { if (k * al < .01) continue; const x = (a + b) / 2, w = b - a; if (v > .01) this.pic('halo', x, y, Math.max(w * 1.5, 3), al * v); this.plaque(x, y - h * .07, w, h, sombre(c, .28), al * k, h * .22); this.plaque(x, y, w, h * .94, c, al * k, h * .2); this.plaque(x, y + h * .28, w - h * .3, h * .13, '#fff', al * k * .35, h * .06); if (v > .01) this.cadreDe(x, y, w + .2, h + .2, al * v, GOLD); if (l) this.big(l, x, y - h * .04, h * .56, al * k, { w: 800, c: '#fff', note: false }); }
  },
  /* messenger RNA that hangs from a polymerase: from its free end (x0,y0) to (x1,y1) */
  arnm(x0, y0, x1, y1, al = 1, o = {}) { if (al < .01) return; const l = Math.hypot(x1 - x0, y1 - y0), n = Math.max(8, Math.round(l * 6)), P = []; for (let i = 0; i <= n; i++) { const u = i / n, m = ez(cl((u - .55) / .45)); P.push([x0 + (x1 - x0) * u, y0 + (y1 - y0) * m + (o.a ?? .16) * Math.sin(u * l * 2.6 + (o.t || 0)) * (1 - m)]); } this.tube(P, o.w || .17, o.c || ARN, al); },
  /* the lac repressor (repr) and its other shape with a sugar in it (repr2). forme = 0 to 1. Needs repr, repr2, lac from proteines/ */
  represseur(x, y, z = 1, al = 1, forme = 0, allo = 0, rot = 0) { if (al < .01) return; this.tourne(x, y, rot, () => { this.pic('repr', x, y, 2 * z, al * (1 - forme)); this.pic('repr2', x, y + .1 * z, 3 * z, al * forme); this.pic('lac', x, y + (.70 + .22 * forme) * z, 1.15 * z, al * allo); }); },
  /* CAP with its two places for cAMP */
  cap_(x, y, z = 1, al = 1, n = 0) { if (al < .01) return; this.forme('cap', x, y, z * .75, al); for (const s of [-1, 1]) this.ball('#e9a21c', x + s * .42 * z, y + .40 * z, .24 * z, al * n); },
  /* a small lac operon, about 14 z wide. e.rep = repressor on the operator (1) or off with its sugar (0; e.allo = 0: without sugar; e.bas = close to the DNA), e.cap = CAP on the DNA, e.pol = [place 0 to 1, ...] polymerases, 0 = waiting on the promoter */
  petitLac(x, y, z = 1, al = 1, e = {}) {
    if (al < .01) return; const X = u => x + u * z, w = 2.6 * z, pol = u => { const a = X(L(-3.0, 6.0, u)); this.pic('arnpol', a, y, w, al * (1 - seg(u, .93, 1))); return a; }; (e.pol || []).forEach(pol);
    this.bande([[X(-6.6), X(-4.9), '#7f93ad', '', 1], [X(-4.6), X(-1.9), '#2f9e6b', 'P'], [X(-1.7), X(-.3), '#d99a14', 'O'], [X(-.1), X(6.6), '#3f78d8', 'Z  Y  A']], y, al, { h: 1.0 * z, x0: X(-7.2), x1: X(7.2) });
    for (const u of e.pol || []) if (u > .12) { const a = X(L(-3.0, 6.0, u)); this.arnm(X(-1.6), y - 1.75 * z, a, y - .55 * z, al * (1 - seg(u, .93, 1)), { w: .20 * z, a: .14 * z }); }
    if (e.cap > .01) this.cap_(X(-5.75), y + .78 * z, 1.05 * z, al * e.cap, 1); if (e.rep != null) { const r = 1 - e.rep, q = e.bas ? .72 : 1, m = e.allo ?? 1; this.represseur(X(-1.0) - r * .4 * z, y + (.62 + r * (e.bas ? .85 : 1.4)) * z, .95 * z * L(1, q, r), al, seg(r, .2, .7) * m, seg(r, 0, .3) * m, r * .15); }
  },
  /* insulin: two short chains held by two bridges. o.c = false: grey (pig: o.autre = the last ball of the long chain in another colour) */
  insuline(x, y, z = 1, al = 1, rot = 0, o = {}) {
    if (al < .01) return; this.tourne(x, y, rot, () => { const A = Array.from({ length: 6 }, (_, i) => [x + (i - 2.5) * .40 * z, y + (.36 + .10 * Math.sin(i * 1.5)) * z]), B = Array.from({ length: 9 }, (_, i) => [x + (i - 4) * .40 * z, y + (-.36 - .14 * Math.cos(i * .9)) * z]);
      this.shade(x, y, .8 * z, al * .6); for (const [i, j] of [[1, 2], [4, 6]]) this.ligne([A[i], B[j]], '#e0b31c', .13 * z, al); for (const Q of [A, B]) this.ligne(Q, '#6d7688', .12 * z, al); A.forEach(q => this.ball(o.ca || '#d94f86', ...q, .22 * z, al)); B.forEach((q, i) => this.ball(i === 8 && o.autre ? o.autre : o.cb || '#3f78d8', ...q, .22 * z, al)); });
  },
  /* a small glass bottle with a rubber cap that stands on (x,y). n = how full */
  flacon(x, y, w, h, al = 1, o = {}) { if (al < .01) return; const c = y + h * .74, p = (a, b) => [x + a * w, y + b * h]; this.pic('ombre', x + .06, y + .02, w * 1.7, al * .4, 0, .22); this.groupe(al, () => { this.plaque(x, y + h * .36, w, h * .72, '#eaf3fb', 1, w * .16); if (o.n > .01) this.plaque(x, y + h * .03 + h * .60 * o.n / 2, w * .90, h * .60 * o.n, o.c || '#cfe6fb', 1, w * .12); this.plaque(x, c + h * .03, w * .52, h * .10, '#dfe8f2', 1, w * .05); this.plaque(x, c + h * .14, w * .66, h * .16, o.cap || '#c8475f', 1, w * .08); this.plaque(x, c + h * .10, w * .66, h * .05, '#c9d2e0', 1, .02); this.cadreDe(x, y + h * .36, w, h * .72, .55, '#9fb0c8'); this.plaque(x - w * .36, y + h * .40, w * .07, h * .44, '#fff', .9, w * .03); if (o.nom) { this.plaque(x, y + h * .34, w * .92, h * .30, '#fff', 1, .06); this.big(o.nom, x, y + h * .34, o.size || h * .13, 1, { w: 700, note: false }); } }); },
  /* a dish of jelly seen from above, r = radius */
  petri(x, y, r, al = 1, c = '#f6e3b0') { if (al < .01) return; this.pic('ombre', x + .1, y - r * .12, r * 2.5, al * .5); this.groupe(al, () => { this.ball_([x, y], r, '#a9b8cc', 1); this.ball_([x, y], r * .965, '#e9f0f7', 1); this.ball_([x, y], r * .90, sombre(c, .12), 1); this.ball_([x, y + r * .012], r * .88, c, 1); this.ligne(Array.from({ length: 21 }, (_, i) => { const a = 2.0 + i * .045; return [x + r * .78 * Math.cos(a), y + r * .78 * Math.sin(a)]; }), '#fff', r * .035, .7); }); },
  /* a pig that stands on the height y (needs forme_('porc')) */
  porc(x, y, z = 1, s = 1, al = 1) { if (al < .01) return; this.pic('ombre', x, y + .03, 4.6 * z, al * .4, 0, .2); this.forme('porc', x, y + 1.28 * z, z, al, 0, 1, s); this.ball_([x + s * 1.62 * z, y + 1.66 * z], .085 * z, INK, al); for (const d of [-.05, .06]) this.ball_([x + s * (2.40 + d) * z, y + 1.42 * z], .035 * z, '#8c3f4b', al); },
});
