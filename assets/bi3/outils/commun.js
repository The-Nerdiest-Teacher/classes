/* Tools that every SBI3U lesson loads, on top of dessin.js: photos cut out of their background, 3D pictures, moving things along a road, bars, family trees,
   simulations with sliders, and three kinds of exercises (photos to sort, pairs to match, words to put in a text).
   Everything hangs on one name, Bio, so that a lesson can also load the tools of SBI4U ('bio/outils/homeostasie', 'bio/outils/populations', 'bio/outils/genetique').
   Units as in dessin.js: x to the right, y up, (0,0) in the middle. A drawing depends only on what it is given. */
const Bio = {
  /* ---- pictures ---- */
  /* Bio.charge('photos/lynx 3d/poumons /bio/outils/corps/coeur'): the address starts in outils/ of this course, or in assets/ with a slash. The name is the last part: 'lynx', 'poumons', 'coeur' */
  charge(...n) { charger(Object.fromEntries(n.join(' ').split(' ').filter(Boolean).map(x => [x.split('/').pop(), (x[0] === '/' ? x : 'outils/' + x) + '.webp']))); },
  adresse: x => new URL((x[0] === '/' ? '..' + x : 'outils/' + x) + '.webp', SOURCE).href,
  forme: n => { const i = IMG[n]; return i && i.naturalWidth ? i.naturalHeight / i.naturalWidth : 1; },      // height for a width of 1

  /* an animal or a plant that stands on the ground: (x,y) = the ground under it, w = its width.
     o: al, miroir (looks the other way), rot, saut (how high it is above the ground), hm (its greatest height), ombre (0 to 1), lo (width of the shadow), sx, sy (stretch) */
  pose(n, x, y, w, o = {}) {
    const al = o.al ?? 1, f = Bio.forme(n); if (o.hm) w = Math.min(w, o.hm / f); if (al < .02 || w < .02) return; const s = D.spr(n, w * D.u); if (!s) return;
    const g = D.g, W = w * D.u, H = W * s.height / s.width, X = D.X(x), Y = D.Y(y), j = o.saut || 0;
    if (o.ombre !== 0) { g.save(); g.globalAlpha = al * .36 * (o.ombre ?? 1) * (1 - Math.min(.75, j * .5)); g.translate(X, Y - H * .015); g.scale(1, .19); const r = W * (o.lo || .5), q = g.createRadialGradient(0, 0, r * .15, 0, 0, r); q.addColorStop(0, 'rgba(20,22,30,1)'); q.addColorStop(.6, 'rgba(20,22,30,.5)'); q.addColorStop(1, 'rgba(20,22,30,0)'); g.fillStyle = q; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.restore(); }
    g.save(); g.globalAlpha = al; g.translate(X, Y - j * D.u); if (o.rot) g.rotate(-o.rot); g.scale((o.miroir ? -1 : 1) * (o.sx || 1), o.sy || 1); g.drawImage(s, -W / 2, -H, W, H); g.restore();
  },
  /* the same picture held by its middle, without a shadow on the ground: a fish, a butterfly, a cell. o.flotte = 0 to 1: a soft shadow behind it */
  img(n, x, y, w, o = {}) { const f = Bio.forme(n); if (o.hm) w = Math.min(w, o.hm / f); if (o.flotte) D.pic('ombre', x + w * .03, y - w * f * .06, w * 1.25, (o.al ?? 1) * .4 * o.flotte, 0, f); D.pic(n, x, y, w, o.al ?? 1, o.rot || 0, o.sy || 1, (o.miroir ? -1 : 1) * (o.sx || 1)); },
  /* breathing, so that an animal is never frozen: { sy: Bio.souffle(t, 2) } */
  souffle: (t, n = 0) => 1 + .008 * Math.sin(t * 1.7 + n * 2.3),
  /* a few hops from a to b: { x, y, saut, rot } at the part k of the way */
  bonds(a, b, k, n = 3, h = .35) { const e = cl(k), f = e * n, i = Math.min(n - 1, Math.floor(f)), r = f - i, s = (i + ez(r)) / n, va = e > 0 && e < 1; return { x: L(a[0], b[0], s), y: L(a[1], b[1], s), saut: va ? h * Math.sin(Math.PI * r) : 0, rot: va ? .14 * Math.cos(Math.PI * r) * Math.sign(b[0] - a[0] || 1) : 0 }; },
  /* a whole photo in a frame, centred on (x,y). o: al, zoom, cx, cy (0 to 1: the point of the photo kept in the middle), nom = words under it, r = round corners */
  photo(n, x, y, w, h, o = {}) {
    const al = o.al ?? 1, i = IMG[n]; if (al < .02 || !i || !i.naturalWidth) return; const g = D.g, W = w * D.u, H = h * D.u, X = D.X(x) - W / 2, Y = D.Y(y) - H / 2, r = (o.r ?? .16) * D.u, e = Math.max(W / i.naturalWidth, H / i.naturalHeight) * (o.zoom || 1), iw = i.naturalWidth * e, ih = i.naturalHeight * e, ox = cl((o.cx ?? .5) * iw - W / 2, 0, iw - W), oy = cl((o.cy ?? .5) * ih - H / 2, 0, ih - H);
    g.save(); g.globalAlpha = al * .22; g.fillStyle = INK; D.rr(X, Y + .09 * D.u, W, H, r); g.fill(); g.globalAlpha = al; g.fillStyle = '#fff'; const b = .07 * D.u; D.rr(X - b, Y - b, W + 2 * b, H + 2 * b, r + b); g.fill(); D.rr(X, Y, W, H, r); g.clip(); g.imageSmoothingQuality = 'high'; g.drawImage(i, X - ox, Y - oy, iw, ih); g.restore(); g.globalAlpha = 1;
    if (o.nom) D.pill(o.nom, x, y - h / 2, { al, size: o.size || .38 });
  },
  /* a photo that fills the whole picture. o: al, zoom, cx, cy, voile = 0 to 1: how much it is washed out, so that labels can be read, teinte = colour of the wash */
  decor(n, o = {}) {
    const al = o.al ?? 1, i = IMG[n]; if (al < .01 || !i || !i.naturalWidth) return; const g = D.g, e = Math.max(D.W / i.naturalWidth, D.H / i.naturalHeight) * (o.zoom || 1), w = i.naturalWidth * e, h = i.naturalHeight * e; g.save(); g.setTransform(D.k, 0, 0, D.k, 0, 0); g.globalAlpha = al; g.imageSmoothingQuality = 'high'; g.drawImage(i, -cl((o.cx ?? .5) * w - D.W / 2, 0, w - D.W), -cl((o.cy ?? .5) * h - D.H / 2, 0, h - D.H), w, h);
    if (o.voile) { g.globalAlpha = al * o.voile; g.fillStyle = o.teinte || '#f4f7fb'; g.fillRect(0, 0, D.W, D.H); } g.restore(); g.globalAlpha = 1;
  },
  /* a scale bar: w units long, with its real length written above. (x,y) = its middle */
  echelle(x, y, w, s, al = 1, c = INK) { if (al < .02) return; D.ligne([[x - w / 2, y], [x + w / 2, y]], c, .07, al); for (const q of [-1, 1]) D.ligne([[x + q * w / 2, y - .12], [x + q * w / 2, y + .12]], c, .07, al); D.big(s, x, y + .38, .36, al, { c, w: 650, min: D.min }); },
  /* a lit ring around something, to say "look here". k = 0 to 1 */
  ici(x, y, r, k = 1, c = GOLD) { if (k > .02) { if (c === GOLD) D.pic('halo', x, y, r * 3.4, k * .38); D.ring(x, y, r, k, c, .1); } },
  /* a membrane of two layers of phospholipids that follows any line P (use D.lisse for a round one): a cell, a vesicle, a bud. The outside is on the left of the way.
     o: z = size, t = the lipids quiver, c = colour of the heads, al, ferme = closed line, trous = [[from, to], ...] openings, in parts of the length (0 to 1) */
  peau(P, o = {}) { const al = o.al ?? 1; if (al < .02) return; const z = o.z || .5, R = Bio.route(o.ferme ? [...P, P[0]] : P), c = o.c || '#ee7e62', n = 'lipide' + c, N = Math.max(1, Math.round(R.l / (.46 * z))); if (!IMG[n]) D.lipide_(n, c); for (let i = 0; i < N + (o.ferme ? 0 : 1); i++) { const u = i / N, [x, y, a] = R.en(u), m = o.t == null ? 0 : .045 * z * Math.sin(o.t * 2.1 + i * 1.7); if ((o.trous || []).some(([p, q]) => u > p && u < q)) continue; D.tourne(x, y, a, () => { D.pic(n, x, y + .53 * z + m, .52 * z, al); D.pic(n, x, y - .53 * z - m * .8, .52 * z, al, 0, -1); }); } },

  /* draws with another canvas: PLANCHES = { coeur: d => Bio.avec(d, () => { ...the usual D... }) } */
  avec(d, f) { const a = D; D = d; try { f(); } finally { D = a; } },

  /* ---- numbers and words ---- */
  nb: (v, d) => (+v).toLocaleString(LG === 'en' ? 'en-CA' : 'fr-CA', d == null ? {} : { minimumFractionDigits: d, maximumFractionDigits: d }),
  _: (fr, en) => LG === 'en' ? en : fr,                                                          // words for drawings made outside creerFilm

  /* ---- roads: things that travel along points ---- */
  route(P) { const l = [0]; for (let i = 1; i < P.length; i++) l.push(l[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const T = l[l.length - 1]; return { P, l: T, en(u) { const f = cl(u) * T; let a = 1, b = P.length - 1; while (a < b) { const m = (a + b) >> 1; l[m] < f ? a = m + 1 : b = m; } const p = P[a - 1], q = P[a], k = cl((f - l[a - 1]) / (l[a] - l[a - 1] || 1)); return [L(p[0], q[0], k), L(p[1], q[1], k), Math.atan2(q[1] - p[1], q[0] - p[0])]; } }; },
  /* n things that follow each other along the road P (points, or Bio.route(points)), v = units in one second.
     o: c = colour of the balls, r = their radius, f(x, y, angle, i, u) = your own drawing instead, ecart = how far they may stand from the middle of the road, al, de, a = only between these two parts of the road */
  flux(P, t, o = {}) {
    const al = o.al ?? 1; if (al < .02) return; const R = P.en ? P : Bio.route(P), n = o.n || 12, de = o.de || 0, a = o.a ?? 1, v = (o.v ?? 1.5) / R.l / (a - de || 1), Q = [];
    for (let i = 0; i < n; i++) { const u = mod((i + .35 * hasard(i + 3)) / n + t * v, 1), [x, y, d] = R.en(de + u * (a - de)), e = (hasard(i * 7 + 1) - .5) * 2 * (o.ecart || 0); Q.push([x - Math.sin(d) * e, y + Math.cos(d) * e, d, i, u, Math.min(1, u * (o.bord || 9), (1 - u) * (o.bord || 9))]); }
    for (const [x, y, d, i, u, k] of Q) o.f ? o.f(x, y, d, i, u, al * k) : D.ball(o.c || BLUE, x, y, o.r || .14, al * k);
  },
  /* n places well spread in a rectangle (or an oval: o.rond) of w x h around (0,0): always the same for the same g */
  places(n, w, h, g = 1, o = {}) { const cle = [n, w, h, g, o.rond].join(); Bio.P_ = Bio.P_ || {}; if (Bio.P_[cle]) return Bio.P_[cle]; const O = []; for (let i = 0; i < n; i++) { let m = null, md = -1; for (let j = 0; j < 24; j++) { let x = hasard(i * 131 + j * 17 + g * 7.3) - .5, y = hasard(i * 71 + j * 29 + g * 3.1 + 50) - .5; if (o.rond) { const a = (x + .5) * 2 * Math.PI, r = Math.sqrt(y + .5) / 2; x = r * Math.cos(a); y = r * Math.sin(a); } const p = [x * w, y * h]; let d = 99; for (const q of O) d = Math.min(d, Math.hypot(p[0] - q[0], p[1] - q[1])); if (d > md) { md = d; m = p; } } O.push(m); } return Bio.P_[cle] = O; },

  /* ---- bars and shares ---- */
  /* bars side by side. o: x, y = lower left corner, w, h, max, v = values, noms, c = colour or colours, k = 0 to 1 how far they have grown, dit = v => text on a bar, titre, al, size, lignes = values of the level lines */
  barres(o) {
    const al = o.al ?? 1; if (al < .02) return; const n = o.v.length, p = o.w / n, k = o.k ?? 1, s = o.size || .36, H = v => o.y + v / o.max * o.h;
    for (const v of o.lignes || []) { D.ligne([[o.x, H(v)], [o.x + o.w, H(v)]], '#c3c9d6', .03, al); D.big(Bio.nb(v), o.x - .16, H(v), s * .95, al, { al: 'right', w: 550, note: false, min: D.min * .86 }); }
    o.v.forEach((v, i) => { const x = o.x + (i + .5) * p, h = Math.max(.02, v / o.max * o.h * k), c = Array.isArray(o.c) ? o.c[i % o.c.length] : o.c || BLUE, l = p * (o.large || .68), g = D.g; g.globalAlpha = al; g.fillStyle = c; D.rr(D.X(x - l / 2), D.Y(o.y + h), l * D.u, h * D.u, Math.min(.09, h / 2) * D.u); g.fill(); g.fillRect(D.X(x - l / 2), D.Y(o.y + h / 2), l * D.u, h / 2 * D.u); g.globalAlpha = 1; if (o.dit !== 0 && k > .5) D.big((o.dit || (q => Bio.nb(q)))(v), x, o.y + h + s * .72, s, al, { w: 700, min: D.min * .9 }); if (o.noms) D.big(o.noms[i], x, o.y - s * (.75 + .6 * (String(o.noms[i]).split('|').length - 1)), s, al, { w: 600, min: D.min * .9 }); });
    D.ligne([[o.x, o.y], [o.x + o.w, o.y]], INK, .06, al); if (o.titre) D.big(o.titre, o.x, o.y + o.h + s * 1.5, s * 1.08, al, { al: 'left', w: 650, min: D.min });
  },
  /* a round cut in shares: parts = [[value, colour, name], ...] */
  parts(x, y, r, parts, al = 1, o = {}) { if (al < .02) return; const T = parts.reduce((a, p) => a + p[0], 0), g = D.g; D.shade(x, y, r * .9, al * .7); let a = -Math.PI / 2; for (const [v, c, n] of parts) { const b = a + v / T * 2 * Math.PI * (o.k ?? 1); g.globalAlpha = al; g.fillStyle = c; g.strokeStyle = '#fff'; g.lineWidth = .05 * D.u; g.beginPath(); g.moveTo(D.X(x), D.Y(y)); g.arc(D.X(x), D.Y(y), r * D.u, a, b); g.closePath(); g.fill(); g.stroke(); g.globalAlpha = 1; if (n && v / T > .04) { const m = (a + b) / 2, q = o.dehors ? r * 1.0 : r * .62; o.dehors ? D.nom(n, x + Math.cos(m) * (r + o.dehors), y - Math.sin(m) * (r + o.dehors * .6), [x + Math.cos(m) * r * .8, y - Math.sin(m) * r * .8], { al, size: o.size || .36 }) : D.big(n, x + Math.cos(m) * q, y - Math.sin(m) * q, o.size || .38, al, { c: lisible(c), w: 700 }); } a = b; } },

  /* ---- family trees of species ----
     const A = Bio.arbre([['lynx', 'loup'], 'truite'], { x, y, w, h, sens: 'droite' })   (x,y) = middle. sens: where the living species are: 'droite' or 'haut'
     A.trace(k, o)            draws it, k = 0 (only the root) to 1. o: c, w, al, vif = { name: colour } for the branches that lead to these species
     A.bouts.lynx = [x, y]    place of a species.   A.noeud('lynx', 'truite') = [x, y] of their last common ancestor
     A.route('lynx')          the road from the root to it.   A.sur('lynx', .5) = the point in the middle of its own last branch, for a new trait */
  arbre(T, o) {
    const F = [], N = [], haut = o.sens === 'haut', prof = q => typeof q === 'string' ? 0 : 1 + Math.max(...q.map(prof)), P0 = prof(T);
    const va = (q, p, d) => { const n = { p, f: [], d }; N.push(n); if (typeof q === 'string') { n.nom = q; n.r = F.length; F.push(n); } else { q.forEach(z => n.f.push(va(z, n, d + 1))); n.r = (n.f[0].r + n.f[n.f.length - 1].r) / 2; } n.h = typeof q === 'string' ? 1 : 1 - prof(q) / (P0 + (o.racine ?? .6)); return n; };
    const R = va(T, null, 0), m = F.length - 1 || 1, xy = (r, h) => haut ? [o.x - o.w / 2 + r / m * o.w, o.y - o.h / 2 + h * o.h] : [o.x - o.w / 2 + h * o.w, o.y + o.h / 2 - r / m * o.h]; if (o.temps) for (const n of N) if (n.f.length) { const noms = []; const v = z => z.nom ? noms.push(z.nom) : z.f.forEach(v); v(n); for (const [a, b, q] of o.temps) if (noms.includes(a) && noms.includes(b) && n.f.some(z => { const u = []; const w = y => y.nom ? u.push(y.nom) : y.f.forEach(w); w(z); return u.includes(a) !== u.includes(b); })) n.h = q; }
    for (const n of N) [n.x, n.y] = xy(n.r, n.h); const mont = n => { const L_ = []; while (n) { L_.push(n); n = n.p; } return L_; }, feuille = s => F.find(f => f.nom === s), coude = (a, b) => o.biais ? [[a.x, a.y], [b.x, b.y]] : haut ? [[a.x, a.y], [b.x, a.y], [b.x, b.y]] : [[a.x, a.y], [a.x, b.y], [b.x, b.y]], pied = haut ? [R.x, R.y - (o.pied ?? .5)] : [R.x - (o.pied ?? .5), R.y];
    return {
      bouts: Object.fromEntries(F.map(f => [f.nom, [f.x, f.y]])), racine: [R.x, R.y], noeuds: N.filter(n => n.f.length).map(n => [n.x, n.y]),
      noeud(...s) { const M = s.map(z => mont(feuille(z))); const c = M[0].find(n => M.every(q => q.includes(n))); return [c.x, c.y]; },
      route(s) { const M = mont(feuille(s)).reverse(), Q = [pied, [R.x, R.y]]; for (let i = 1; i < M.length; i++) Q.push(...coude(M[i - 1], M[i]).slice(1)); return Q; },
      sur(s, u = .5, k = 0) { const M = mont(feuille(s)), b = M[k], a = b.p || { x: pied[0], y: pied[1] }; return haut && !o.biais ? [b.x, L(a.y, b.y, u)] : !o.biais ? [L(a.x, b.x, u), b.y] : [L(a.x, b.x, u), L(a.y, b.y, u)]; },     // k = 1: the branch before its last one
      trace(k = 1, q = {}) { const al = q.al ?? 1, w = q.w || .11, c = q.c || INK, vif = q.vif || {}, h0 = Math.min(...N.map(n => n.h)); if (al < .02) return; D.ligne([pied, [R.x, R.y]], c, w, al, { k: cl(k * 8) }); const d = n => cl((k - (n.h - h0) / (1 - h0)) * 3.2); for (const n of N) for (const f of n.f) D.ligne(coude(n, f), c, w, al, { k: seg(k, (n.h - h0) / (1 - h0) * .86 + .06, (f.h - h0) / (1 - h0) * .86 + .14) }); for (const s in vif) if (vif[s]) D.ligne(this.route(s), vif[s], w * 1.5, al, { k: q.kv ?? 1 }); if (q.noeuds !== 0) for (const n of N) if (n.f.length && d(n) > .05) D.ball_([n.x, n.y], w * 1.15, c, al * d(n)); }
    };
  },

  /* ---- a simulation under the player ----
     Bio.simu(root, { nom: [fr, en] (for a screen reader), taille: [20, 8.6], tel: [11.2, 11] (size in units on a computer and on a phone),
       reglages: [{ id, nom: [fr, en], min, max, pas, v, lu: v => [fr, en] }],        sliders: V.id is the value
       choix: [{ id, nom: [fr, en], options: [[fr, en], ...], v: 0 }],                 rows of buttons: V.id is the number of the one that is pressed
       boutons: [{ id, nom, fait(E, V) }],                                             buttons that do something
       etat: V => ({ ... }), repart: ['id'],                                          the start; moving one of these controls starts again
       pas(dt, V, E), dessin(t, V, E), dit: (V, E) => [fr, en],                        one step in time, the drawing (with D), the sentence under it. Without pas, nothing runs by itself
       clic(x, y, V, E), prend(x, y, V, E) => thing, bouge(thing, x, y, V, E), lache(thing, x, y, V, E),     a click, or something to drag
       recommencer: true, avance: 2 })                                                a "Start again" button; seconds already played at the start
     root.simu lets the checking program move the sliders and the time: simu.regle('id', v), simu.avance(5) */
  simu(r, o) {
    const V = {}, haut = el('div', 'reglages'), c = el('canvas'), dit = el('p', 'effet'), calme = matchMedia('(prefers-reduced-motion:reduce)').matches, MET = {}; r.innerHTML = ''; r.classList.add('simu'); dit.setAttribute('role', 'status'); c.setAttribute('role', 'img'); nommer(c, o.nom[0], o.nom[1], ['aria-label']);
    let E, t = 0, vu = false, avant = 0, boucle = 0, mot = null, d, pris = null; const neuf = () => { E = o.etat ? o.etat(V) : {}; S.E = E; t = 0; if (o.pas && o.avance) avance(o.avance); };
    const change = id => { if (id && (o.repart || []).includes(id)) neuf(); if (calme && o.pas) avance(8); if (d) d.peindre(); parle(); if (o.pas) va(); }, parle = () => { const m = o.dit ? deux(o.dit(V, E)) : ''; if (m !== mot) dit.innerHTML = mot = m; }, avance = s => { if (!o.pas) { t += s; return; } for (let i = 0; i < Math.round(s * 30); i++) { o.pas(1 / 30, V, E); t += 1 / 30; } };
    for (const q of o.choix || []) { V[q.id] = q.v || 0; const z = el('div', 'choixs'), n = el('span', 'nom_', deux(q.nom)), B = q.options.map((x, i) => bouton('', deux(x), () => { met(i); change(q.id); })), met = i => { V[q.id] = i; B.forEach((b, j) => b.setAttribute('aria-pressed', j === i)); }; met(V[q.id]); MET[q.id] = met; z.append(n, ...B); r.append(z); }
    for (const q of o.reglages || []) { V[q.id] = q.v; const l = el('label', '', `<span>${deux(q.nom)}</span>`), i = el('input'), s = el('output'); Object.assign(i, { type: 'range', min: q.min, max: q.max, step: q.pas, value: q.v }); const lu = () => { const m = q.lu ? q.lu(V[q.id]) : [Bio.nb(V[q.id]), Bio.nb(V[q.id])]; s.innerHTML = deux(m); i.setAttribute('aria-valuetext', m[LG === 'en' ? 1 : 0]); }; i.oninput = () => { V[q.id] = +i.value; lu(); change(q.id); }; MET[q.id] = v => { i.value = v; V[q.id] = +i.value; lu(); }; lu(); quandLangue(lu); l.append(i, s); haut.append(l); }
    const S = { V, E: null, o_: o, remise: () => { for (const q of [...o.choix || [], ...o.reglages || []]) MET[q.id](q.v || 0); neuf(); d.peindre(); parle(); }, avance: s => { avance(s); d.peindre(); parle(); }, regle: (id, v) => { MET[id](v); change(id); }, bouton: i => B_[i].click(), clic: (x, y) => { if (o.clic) o.clic(x, y, V, E); d.peindre(); parle(); }, change }, B_ = []; r.simu = S; neuf();
    if ((o.reglages || []).length) r.append(haut); r.append(c, dit); const bas = el('div', 'choixs'); for (const q of o.boutons || []) B_.push(bouton(q.fort ? 'principal' : '', deux(q.nom), () => { q.fait(E, V); change(); })); if (o.recommencer) B_.push(bouton('', bi('Recommencer', 'Start again'), () => { neuf(); change(); })); if (B_.length) { bas.append(...B_); r.insertBefore(bas, dit); }
    const forme = () => { const q = innerWidth < 640 && o.tel ? o.tel : o.taille; c.style.aspectRatio = q[0] + '/' + q[1]; }; forme(); addEventListener('resize', forme); const avec = f => Bio.avec(d, f); d = toile(c, ...o.taille, q => { d = q; avec(() => o.dessin(t, V, E)); }, o.tel); S.d = d;
    const ou = e => { const b = c.getBoundingClientRect(); return [(e.clientX - b.left - d.ox) / d.u, (d.oy - (e.clientY - b.top)) / d.u]; };
    if (o.clic) { c.style.cursor = 'pointer'; c.addEventListener('click', e => { avec(() => o.clic(...ou(e), V, E)); change(); }); }
    if (o.prend) { c.style.touchAction = 'pan-y'; c.addEventListener('pointerdown', e => { const q = ou(e); pris = o.prend(...q, V, E); if (pris == null) return; e.preventDefault(); c.style.touchAction = 'none'; c.setPointerCapture(e.pointerId); change(); }); c.addEventListener('pointermove', e => { if (pris == null) { if (e.pointerType === 'mouse') c.style.cursor = o.prend(...ou(e), V, E, true) == null ? '' : 'grab'; return; } o.bouge(pris, ...ou(e), V, E); d.peindre(); parle(); }); const fin = e => { if (pris == null) return; const q = pris; pris = null; c.style.touchAction = 'pan-y'; if (o.lache) o.lache(q, ...ou(e), V, E); change(); }; c.addEventListener('pointerup', fin); c.addEventListener('pointercancel', fin); c.addEventListener('touchstart', e => { const q = e.touches[0]; if (o.prend(...ou(q), V, E, true) != null) e.preventDefault(); }, { passive: false }); }
    const tour = n => { boucle = 0; if (!vu || document.hidden) return; const x = cl((n - avant) / 1000, 0, .1); avant = n; o.pas(x, V, E); t += x; d.peindre(); parle(); boucle = requestAnimationFrame(tour); }, va = () => { if (calme || !o.pas) return; if (!boucle && vu) { avant = performance.now(); boucle = requestAnimationFrame(tour); } };
    parle(); quandLangue(() => { d.peindre(); mot = null; parle(); }); if (o.pas && calme) avance(8); new IntersectionObserver(x => { vu = x[x.length - 1].isIntersecting; if (vu) va(); }).observe(c); document.addEventListener('visibilitychange', va); return S;
  }
};

/* ---- three more kinds of exercises ---- */
{ const s = document.createElement('style'); s.textContent = `
.bio .simu canvas{touch-action:pan-y}
.bio .simu .choixs{margin:12px 0}
.bio .simu .choixs .nom_{align-self:center;font-weight:650;font-size:16px;margin-right:4px}
.bio .trierphotos .photo_{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:10px 26px;align-items:center;margin:6px 0 14px}
.bio .trierphotos .photo_ img{width:100%;height:220px;object-fit:contain;background:#eaf0fb;border-radius:4px;padding:8px;box-sizing:border-box}
.bio .trierphotos .photo_ p{margin:0 0 10px;font-weight:650}
.bio .trierphotos .boites li{display:flex;align-items:center;gap:10px}
.bio .trierphotos .boites li img{flex:none;width:52px;height:40px;object-fit:contain}
.bio .associer .paires{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr);gap:8px 22px;margin:12px 0}
.bio .associer .paires>div{display:grid;grid-template-columns:minmax(0,1fr);gap:8px;align-content:start}
.bio .associer .paires button span{min-width:0;max-width:100%;overflow-wrap:break-word;-webkit-hyphens:auto;hyphens:auto}
.bio .associer .paires button{display:flex;align-items:center;gap:10px;text-align:left;width:100%;min-height:48px;border:1px solid var(--line);background:var(--paper);color:var(--ink);border-radius:4px;font:inherit;font-size:16px;line-height:1.3;padding:.5em .8em;cursor:pointer}
.bio .associer .paires button img{flex:none;width:64px;height:48px;object-fit:contain}
.bio .associer .paires button:hover:not(:disabled){border-color:var(--ink);background:var(--tint)}
.bio .associer .paires [aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:var(--paper)}
.bio .associer .paires .trouve{border-color:var(--good);background:var(--good-p);cursor:default}
.bio .associer .paires .trouve b{flex:none;width:26px;height:26px;border-radius:50%;background:var(--good);color:#fff;display:grid;place-items:center;font-size:14px}
.bio .associer .paires .faux{border-color:var(--bad);background:var(--bad-p)}
.bio .trous p{font-size:17px;line-height:2.1;max-width:46em}
.bio .trous select{font:inherit;font-weight:650;color:var(--ink);background:var(--paper);border:1px solid var(--soft);border-radius:4px;padding:2px 6px;min-height:36px;max-width:100%}
.bio .trous select.faux{border-color:var(--bad);background:var(--bad-p)}
.bio .trous .mis{font-weight:750;background:var(--good-p);border-radius:4px;padding:1px 7px}
@media(max-width:560px){.bio .trierphotos .photo_{grid-template-columns:1fr}.bio .trierphotos .photo_ img{height:190px}.bio .associer .paires{gap:8px 10px}.bio .associer .paires button{font-size:15px;padding:.45em .55em}.bio .associer .paires button:not(.trouve){flex-direction:column;align-items:flex-start;justify-content:center;gap:4px}.bio .associer .paires button img{width:58px;height:42px;object-position:left}.bio .associer .paires .trouve img{display:none}}`; document.head.append(s); }
const EXERCICES_PLUS = {
  /* { type: 'trierphotos', titre, texte, boites: [[fr, en], ...], items: [ ['photos/lynx', [name fr, name en], 0, [why fr, why en]], ... ] }     the picture's address as in Bio.charge */
  trierphotos(X, r) {
    const z = el('div', 'photo_'), im = el('img'), cote = el('div'), demande = el('p', 'demande'), choix = el('div', 'choix'), dit = el('p', 'effet'), table = el('div', 'boites'), N = X.items.length; dit.setAttribute('role', 'status'); im.alt = ''; cote.append(demande, choix); z.append(im, cote); r.append(z, dit, table);
    (function depart() {
      const o = [...Array(N).keys()]; for (let i = N - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } let n = 0, bon = 0; table.innerHTML = ''; const L_ = X.boites.map(b => { const d = el('div', '', `<h3>${deux(b)}</h3>`), u = el('ul'); d.append(u); table.append(d); return u; }); table.style.gridTemplateColumns = `repeat(${Math.min(4, X.boites.length)},minmax(0,1fr))`;
      const poser = () => { const [a, m, k, p] = X.items[o[n]]; im.hidden = false; im.src = Bio.adresse(a); demande.innerHTML = `<span>${n + 1}/${N}</span> <b>${deux(m)}</b>`; choix.innerHTML = '';
        X.boites.forEach((b, i) => choix.append(bouton('', deux(b), () => { const ok = i === k; bon += ok; const li = el('li', ok ? 'bon' : ''), q = el('img'); q.src = im.src; q.alt = ''; li.append(q, el('span', '', deux(m))); L_[k].append(li); n++; dit.className = 'effet ' + (ok ? 'rien' : 'grave'); dit.innerHTML = `<b>${deux(m)}</b> : ` + (ok ? bi('oui.', 'yes.') : `${bi('non, c’est', 'no, it is')} <b>${deux(X.boites[k])}</b>.`) + (p ? ' ' + deux(p) : '');
          if (n < N) poser(); else { im.hidden = true; demande.innerHTML = bi(`Résultat : ${bon} sur ${N}.`, `Result: ${bon} out of ${N}.`); choix.innerHTML = ''; choix.append(bouton('revoir clair', bi('Recommencer', 'Start again'), () => { dit.innerHTML = ''; depart(); })); } }))); };
      dit.className = 'effet'; dit.innerHTML = bi('Regarde bien la photo, puis choisis.', 'Look closely at the photo, then choose.'); poser();
    })();
  },
  /* { type: 'associer', titre, texte, items: [ [[left fr, left en], [right fr, right en], 'photos/lynx' (optional: a picture on the left)], ... ] }     5 to 8 pairs, each with one possible partner */
  associer(X, r) {
    const dit = el('p', 'effet'), P = el('div', 'paires'), N = X.items.length; dit.setAttribute('role', 'status'); r.append(P, dit);
    (function depart() {
      let g = null, fait = 0, rates = 0; P.innerHTML = ''; const A = el('div'), B = el('div'); P.append(A, B); dit.className = 'effet'; dit.innerHTML = bi('Choisis un élément à gauche, puis ce qui va avec à droite.', 'Choose something on the left, then what goes with it on the right.');
      const G = X.items.map(([a, , im], i) => { const b = bouton('', `${im ? `<img src="${Bio.adresse(im)}" alt="">` : ''}<span>${deux(a)}</span>`, () => { G.forEach(q => q.setAttribute('aria-pressed', q === b)); g = i; }); b.setAttribute('aria-pressed', false); A.append(b); return b; });
      const o = [...Array(N).keys()]; for (let i = N - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } if (o.every((v, i) => v === i)) o.push(o.shift());
      for (const i of o) { const b = bouton('', `<span>${deux(X.items[i][1])}</span>`, () => { if (g == null) { dit.className = 'effet'; dit.innerHTML = bi('Choisis d’abord un élément à gauche.', 'First choose something on the left.'); return; }
        if (g !== i) { rates++; b.classList.remove('faux'); void b.offsetWidth; b.classList.add('faux'); setTimeout(() => b.classList.remove('faux'), 900); dit.className = 'effet grave'; dit.innerHTML = `<b>${deux(X.items[g][0])}</b> : ${bi('ce n’est pas ça. Essaie encore.', 'that is not it. Try again.')}`; return; }
        fait++; for (const q of [G[i], b]) { q.disabled = true; q.classList.add('trouve'); q.setAttribute('aria-pressed', false); q.prepend(el('b', '', fait)); } g = null; dit.className = 'effet rien'; dit.innerHTML = fait === N ? bi(`Toutes les paires sont trouvées, avec ${rates} erreur${rates > 1 ? 's' : ''}.`, `All the pairs are found, with ${rates} mistake${rates === 1 ? '' : 's'}.`) : bi('Oui. Une autre?', 'Yes. Another one?'); if (fait === N) dit.append(' ', bouton('revoir clair', bi('Recommencer', 'Start again'), depart)); }); B.append(b); }
    })();
  },
  /* { type: 'trous', titre, texte, items: [ [fr, en], ... ], pieges: [[fr, en], ...] }     in a text, [[mot]] is a word to choose: 'Le sang quitte le cœur par une [[artère]].' The same number of words in both languages */
  trous(X, r) {
    const RE = /\[\[([^\]]+)\]\]/g, dit = el('p', 'effet'); dit.setAttribute('role', 'status');
    for (const k of [0, 1]) {
      const z = el(k ? 'l-en' : 'l-fr'); z.style.display = ''; const mots = [...new Set(X.items.flatMap(q => [...q[k].matchAll(RE)].map(m => m[1])).concat((X.pieges || []).map(p => p[k])))].sort((a, b) => a.localeCompare(b, k ? 'en' : 'fr')); let reste = X.items.reduce((n, q) => n + [...q[k].matchAll(RE)].length, 0), rates = 0; const T = reste;
      for (const q of X.items) { const p = el('p'); let i = 0; for (const m of q[k].matchAll(RE)) { p.append(el('span', '', signe((k ? colle : typo)(q[k].slice(i, m.index))))); i = m.index + m[0].length; const s = el('select'); s.append(new Option('…', ''), ...mots.map(w => new Option(w, w))); s.setAttribute('aria-label', k ? 'Choose the word' : 'Choisis le mot'); s.onchange = () => { if (!s.value) return; if (s.value === m[1]) { s.replaceWith(el('span', 'mis', m[1])); reste--; dit.className = 'effet rien'; dit.innerHTML = reste ? bi(`Oui. Il reste ${reste} mot${reste > 1 ? 's' : ''}.`, `Yes. ${reste} word${reste > 1 ? 's' : ''} to go.`) : bi(`Le texte est complet : ${T} mots, ${rates} erreur${rates > 1 ? 's' : ''}.`, `The text is complete: ${T} words, ${rates} mistake${rates === 1 ? '' : 's'}.`); } else { rates++; s.classList.add('faux'); dit.className = 'effet grave'; dit.innerHTML = bi(`« ${s.value} » ne va pas ici. Relis la phrase.`, `“${s.value}” does not fit here. Read the sentence again.`); setTimeout(() => { s.value = ''; s.classList.remove('faux'); }, 900); } }; p.append(s); } p.append(el('span', '', signe((k ? colle : typo)(q[k].slice(i))))); z.append(p); }
      r.append(z);
    }
    r.append(dit);
  }
};
