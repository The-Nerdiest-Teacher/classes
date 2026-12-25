H.charge('corps urinaire rein_coupe cerveau_coupe neurone_n surrenale globule rcpg aqp');
const ADH_ = '#e0378f', ALDO = '#7a4fd6', PALE_ = '#fff3b8', FONCE = '#e39a12';

/* the wall of the collecting duct, large: filtrate on top, cells, salty medulla, blood.
   o.pos = 0 to 1, aquaporins put into the membrane; o.adh = hormone in the blood; o.eau = water that crosses; o.fonce = colour of the filtrate */
function tubule(x, y, w, h, t, o = {}) {
  const al = o.al ?? 1; if (al < .02) return null; const g = D.g, u = D.u, x0 = x - w / 2, y1 = y + h / 2, a = y1 - h * .29, b = y1 - h * .665, c = y1 - h * .79, d = y1 - h * .985, n = o.n || 3, cw = w / n, pos = o.pos || 0, adh = o.adh || 0, eau = o.eau ?? pos, m = (a + b) / 2, nq = n * 2, Q = [];
  g.save(); g.globalAlpha = al; g.fillStyle = 'rgba(27,22,51,.14)'; D.rr(D.X(x0), D.Y(y1) + .1 * u, w * u, h * u, .4 * u); g.fill(); D.rr(D.X(x0), D.Y(y1), w * u, h * u, .4 * u); g.clip();
  g.fillStyle = '#dcc6f0'; g.fillRect(D.X(x0), D.Y(y1), w * u, h * u); g.fillStyle = H.col(PALE_, '#f7bf3f', o.fonce || 0); g.fillRect(D.X(x0), D.Y(y1), w * u, (y1 - a + .1) * u);
  for (let i = 0; i < Math.round(w * 2.4); i++) grain('sel', x0 + .15 + hasard(i + 3) * (w - .3), b - .1 - hasard(i + 43) * (b - c - .2), al, 1.25);
  for (let i = 0; i < n; i++) { const X = x0 + i * cw; g.globalAlpha = al; g.fillStyle = '#c96f5c'; D.rr(D.X(X + .04), D.Y(a), (cw - .08) * u, (a - b) * u, .3 * u); g.fill(); g.fillStyle = '#f9c5b3'; D.rr(D.X(X + .14), D.Y(a - .1), (cw - .28) * u, (a - b - .2) * u, .24 * u); g.fill(); g.fillStyle = '#a98be6'; g.beginPath(); g.ellipse(D.X(X + cw * .5), D.Y(b + (a - b) * .27), Math.min(.62, cw * .2) * u, (a - b) * .15 * u, 0, 0, 7); g.fill(); }
  /* blood */
  const S = [[x0 - 1, (c + d) / 2], [x, (c + d) / 2 + .03], [x0 + w + 1, (c + d) / 2]], F = H.fil(S); H.tube(S, c - d, H.SANG, al, { mat: 1, bout: 'butt' }); H.globules(F, t, { n: Math.round(w / 1.5), v: .045, r: (c - d) * .2, ecart: (c - d) * .22, al });
  for (let i = 0; i < 12; i++) { const k = ((i + .4) / 12 + t * .06) % 1, q = H.sur(F, k); D.ball(ADH_, q[0], q[1] + (hasard(i) - .5) * (c - d) * .6, .15, al * cl(adh * 13 - i) * Math.min(1, k * 9, (1 - k) * 9)); }
  /* receptors, turned toward the blood, and the hormone on them */
  const li = o.lie || 0; for (let i = 0; i < n; i++) { const X = x0 + (i + .5) * cw + cw * .30, k = ez(cl(li * 1.5 - i * .2)); if ((o.rec ?? 1) > .02) D.pic('rcpg', X, b + .04, .62, al * (o.rec ?? 1), Math.PI); if (k > .01) D.ball(ADH_, X, L((c + d) / 2, b - .38, k), .17, al * Math.min(1, k * 3)); }
  /* aquaporins: in small bubbles, then in the membrane */
  for (let i = 0; i < nq; i++) { const X = x0 + (i + .5) * cw / 2 + (i % 2 ? -.08 : .08) * cw, k = ez(cl(pos * 1.7 - (i % 3) * .3)), s = Math.min(1, cw * .2), Y = L(m - .05, a + .02, k), bu = 1 - seg(k, .72, .95); if (bu > .02) { H.disque(X + (1 - k) * .1 * Math.sin(t + i), Y, .78 * s, '#e88f79', al * bu); H.disque(X + (1 - k) * .1 * Math.sin(t + i), Y, .69 * s, '#fff1ea', al * bu); } D.pic('aqp', X + (1 - k) * .1 * Math.sin(t + i), Y, L(.62, .95, k) * s, al); Q.push([X, k]); }
  /* water: some crosses, the rest goes on in the duct */
  const e = al * eau; if (e > .02) for (const [X, k] of Q) for (let j = 0; j < 3; j++) { const f = (t * .34 + j / 3 + X * .13) % 1, q = k > .9 ? 1 : 0; grain('eau', X + .05 * Math.sin(f * 9 + j), L(a + .85, (c + d) / 2, f), e * q * Math.min(1, f * 7, (1 - f) * 7), 1.6); }
  const reste = Math.round(L(15, 4, eau)); for (let i = 0; i < 15; i++) { const k = (t * .06 + i / 15) % 1; grain('eau', x0 + k * w, L(a + .42, y1 - .3, hasard(i + 9)), al * (i < reste ? 1 : 0) * Math.min(1, k * 9, (1 - k) * 9), 1.6); } for (let i = 0; i < 5; i++) { const k = (t * .06 + (i + .5) / 5) % 1; grain('uree', x0 + k * w, L(a + .42, y1 - .3, hasard(i + 29)), al * Math.min(1, k * 9, (1 - k) * 9), 1.4); }
  g.restore(); return { a, b, c, d, y1, x0, w, cw, m, Q };
}
/* a red blood cell seen from the front: e = -1 shrivelled, 0 normal, 1 swollen */
function globuleVu(x, y, r, e, al = 1) {
  if (al < .02) return; const g = D.g, u = D.u, R = r * (1 + .2 * e), p = Math.max(0, -e), P = []; for (let i = 0; i < 88; i++) { const a = i / 88 * 2 * Math.PI, q = R * (1 + p * .085 * Math.cos(a * 11) + p * .03 * Math.cos(a * 5 + 1)); P.push([x + q * Math.cos(a), y + q * Math.sin(a)]); }
  g.save(); g.globalAlpha = al; const q = g.createRadialGradient(D.X(x - R * .35), D.Y(y + R * .4), R * .1 * u, D.X(x), D.Y(y), R * 1.1 * u); q.addColorStop(0, '#ff8a7a'); q.addColorStop(.45, '#e0453a'); q.addColorStop(1, '#a8201a'); D.ligne(P, '#8f1d17', .06, al, { ferme: 1, plein: q }); const z = g.createRadialGradient(D.X(x), D.Y(y), 0, D.X(x), D.Y(y), R * .62 * u); z.addColorStop(0, 'rgba(120,14,10,.42)'); z.addColorStop(1, 'rgba(120,14,10,0)'); g.globalAlpha = al * (1 - .75 * Math.max(0, e)); g.fillStyle = z; g.beginPath(); g.arc(D.X(x), D.Y(y), R * .62 * u, 0, 7); g.fill(); g.restore();
}

function creerFilm({ at, SC, _, LG }) {
  const T = {
    urine: at(0, 0, 'urine'), sueur: at(0, 0, 'sueur'), souffle: at(0, 0, 'souffle'), boire: at(0, 1, 'boire'), regle: at(0, 2, 'regle'),
    iso: at(1, 0, 'iso'), hyper: at(1, 1, 'hyper'), sort: at(1, 1, 'sort'), hypo: at(1, 2, 'hypo'), entre: at(1, 2, 'entre'), osmo: at(1, 3, 'osmo'),
    conc: at(2, 0, 'conc'), hyp: at(2, 1, 'hypo'), osm: at(2, 1, 'osmo'), retre: at(2, 1, 'retre'), soif: at(2, 2, 'soif'), pit: at(2, 3, 'pit'), adh: at(2, 3, 'adh'),
    coll: at(3, 0, 'coll'), peu: at(3, 0, 'peu'), sang: at(3, 1, 0), recep: at(3, 1, 'recep'), aqp: at(3, 2, 'aqp'), fus: at(3, 2, 'fus'), passe: at(3, 3, 'sort'), retour: at(3, 3, 'retour'),
    fonce: at(4, 0, 'fonce'), dilue: at(4, 1, 'dilue'), taille: at(4, 2, 'taille'), moins: at(4, 2, 'moins'), neg: at(4, 3, 'neg'),
    trop: at(5, 0, 'dilue'), plus: at(5, 1, 'plus'), rentrent: at(5, 1, 'rentrent'), reste: at(5, 2, 'reste'), abond: at(5, 2, 'abond'),
    press: at(6, 0, 'pression'), renine: at(6, 1, 'renine'), angio: at(6, 1, 'angio'), serre: at(6, 2, 'serre'), aldo: at(6, 2, 'aldo'), sodium: at(6, 3, 'sodium'), suit: at(6, 3, 'suit'), rem: at(6, 3, 'remonte'),
    b1: at('bilan', 0, 0), bq: at('bilan', 0, 'aqp'), bf: at('bilan', 0, 'fonce'), b2: at('bilan', 1, 0), bq2: at('bilan', 1, 'aqp2'), bp: at('bilan', 1, 'pale'), cible: at('bilan', 2, 'cible')
  };
  const pil = (s, x, y, al, o = {}) => D.pill(s, x, y, { al, size: .42, ...o });
  const CE = { bg: '#dcecfd', fg: '#0e4f8a' }, CA = { bg: ADH_, fg: '#fff' }, CS = { bg: '#e9e0fd', fg: '#5a2fc0' };
  /* the body, filled with water up to k */
  function silhouette(x, y, s, k, al, t) { D.groupe(Math.min(al, .985), () => { const g = D.g, u = D.u; H.mod('corps', x, y, s); g.globalCompositeOperation = 'source-atop'; const Y = y - 6.5 * s + 12.9 * s * k; g.globalAlpha = .62; g.fillStyle = '#2f86e0'; g.beginPath(); g.moveTo(D.X(x - 4 * s), D.Y(y - 7 * s)); for (let i = 0; i <= 24; i++) { const X = x - 4 * s + i * s / 3; g.lineTo(D.X(X), D.Y(Y + .05 * Math.sin(X * 5 + t * 2))); } g.lineTo(D.X(x + 4 * s), D.Y(y - 7 * s)); g.fill(); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; }); }
  const verre = (x, y, s, k, al) => H.becher(x, y, 1.5 * s, 2.1 * s, k, '#8cc8f5', al);
  /* a panel of step 1: a red cell in a liquid */
  function bain(x, y, w, h, n, e, flux, al, t, o = {}) {
    if (al < .02) return; H.carte(x, y, w, h, al, '#e3f1fd'); H.dans(x, y, w, h, .35, () => { for (let i = 0; i < 60; i++) { const X = x + ((i * .754878 + .3) % 1 - .5) * (w - .5) + .06 * Math.sin(t + i), Y = y + ((i * .569840 + .1) % 1 - .5) * (h - .5) + .06 * Math.cos(t * .8 + i); if (Math.hypot(X - x, Y - y - .1) < o.r * 1.32) continue; grain('sel', X, Y, al * cl(n * 60 - i), 1.35); } });
    globuleVu(x, y + .1, o.r, e, al); for (let i = 0; i < 7; i++) { const a = i * 2.4, d = o.r * .7 * Math.sqrt((i + .3) / 7); grain('sel', x + Math.cos(a) * d, y + .1 + Math.sin(a) * d, al * .9, 1.35); }
    const f = Math.abs(flux); if (f > .02) for (let i = 0; i < 10; i++) { const a = i * .628 + .2, k = (t * .5 + i * .31) % 1, d = flux > 0 ? L(o.r * .55, o.r * 1.75, k) : L(o.r * 1.75, o.r * .55, k); grain('eau', x + Math.cos(a) * d, y + .1 + Math.sin(a) * d * Math.min(1, h / w * .95), al * f * Math.min(1, k * 6, (1 - k) * 6), 1.7); }
  }
  /* kidney with the place of the collecting duct */
  function repere(x, y, s, vers, al) { if (al < .02) return; H.mod('rein_coupe', x, y, s, al); const p = [x - .42 * s, y - .28 * s]; D.ligne([[p[0], p[1]], ...vers], '#fff', 0, al * .4, { ferme: 1, plein: '#fff' }); D.ring(p[0], p[1], .3 * s, al, GOLD, .1); }
  const place3 = v => v ? [0, -1.05, 10.9, 8.6] : [2.35, 0, 15.2, 8.0];

  return {
    0(t) {
      const v = D.v, s = v ? .62 : .6, x = 0, y = v ? .35 : -.1, a = app(t, .1, .6), u1 = app(t, T.urine - .3), s1 = app(t, T.sueur - .3), f1 = app(t, T.souffle - .3), bo = app(t, T.boire - .4), re = app(t, T.regle - .3), k = L(L(.95, .74, seg(t, T.urine, T.souffle + 1.6)), .95, seg(t, T.boire + .3, T.boire + 2.2)), g = D.g;
      silhouette(x, y, s, k, a, t);
      const jets = 1 - .6 * bo, ux = v ? 2.0 : 2.2; H.goutte(ux, y - 2.75 * s, .24 * (1 + .1 * Math.sin(t * 3)), u1, '#f2b01e');
      for (let i = 0; i < 8; i++) { const q = (t * .45 + i * .37) % 1, m = i % 2 ? 1 : -1; H.goutte(x + m * (1.55 + .5 * hasard(i)) * s, y + (3.6 - hasard(i + 4) * 2.4 - q * 1.6) * s, .1, s1 * jets * Math.sin(Math.PI * q)); }
      if (f1 > .02) for (let i = 0; i < 5; i++) { const q = (t * .5 + i / 5) % 1; H.disque(x + (.75 + q * 2.4) * s, y + (5.0 + .5 * q + .25 * Math.sin(i * 2)) * s, (.16 + .34 * q) * s, '#a9cdee', f1 * jets * .75 * Math.sin(Math.PI * q)); }
      pil(_('souffle', 'breath'), v ? 3.4 : 4.1, y + 5.3 * s, f1, CE); pil(_('sueur', 'sweat'), v ? -3.6 : -4.2, y + 2.6 * s, s1, CE); pil('urine', v ? 3.1 : 3.4, y - 2.6 * s, u1, { bg: '#ffe6a6', fg: '#7a5200' });
      const bx = v ? 3.6 : 6.6, by = v ? -.9 : -.4; verre(bx, by, v ? 1 : 1.3, L(.95, .15, seg(t, T.boire + .3, T.boire + 2.2)), bo); if (bo > .02) H.points(H.fil([[bx - .6, by + (v ? 2.3 : 3)], [bx - 1.6, y + 5.1 * s], [x + .5 * s, y + 4.9 * s]]), t, bo * (1 - app(t, T.boire + 2.4)), '#3d95e6', { n: 7, v: .6, r: .11 });
      if (re > .02) { H.mod('urinaire', x, y + 1.3 * s, .36 * s * 1.35, re); D.ring(x, y + 1.35 * s, 1.75 * s, re, ADH_, .1); } pil(_('reins et hormone', 'kidneys and hormone'), v ? -3.3 : -5.0, y - (v ? 1.3 : 0) * s, re, CA);
    },
    1(t) {
      const v = D.v, w = v ? 3.55 : 5.9, h = v ? 6.4 : 5.6, y = v ? .7 : .55, X = v ? [-3.72, 0, 3.72] : [-6.6, 0, 6.6], r = v ? 1.05 : 1.35, a = app(t, SC[1].t0 + .2), b = app(t, T.hyper - 1.2), c = app(t, T.hypo - 1.2), so = seg(t, T.sort - .2, T.sort + 2.2), en = seg(t, T.entre - .2, T.entre + 2.2), os = app(t, T.osmo - .4);
      bain(X[0], y, w, h, .5, 0, 0, a, t, { r }); bain(X[1], y, w, h, 1, -so, app(t, T.sort - .3) * (1 - .75 * app(t, T.sort + 2.6)), b, t, { r }); bain(X[2], y, w, h, .12, en, -app(t, T.entre - .3) * (1 - .75 * app(t, T.entre + 2.6)), c, t, { r });
      const Y = y - h / 2 - .55, o = { size: v ? .38 : .5 }; pil(_('isotonique', 'isotonic'), X[0], Y, app(t, T.iso - .3), { ...o, bg: GREEN, fg: '#fff' }); pil(_('hypertonique', 'hypertonic'), X[1], Y, app(t, T.hyper - .3), { ...o, ...CS }); pil(_('hypotonique', 'hypotonic'), X[2], Y, app(t, T.hypo - .3), { ...o, ...CE });
      pil(_('l’eau sort', 'water leaves'), X[1], y + h / 2 - .5, app(t, T.sort - .2), { size: .38 }); pil(_('l’eau entre', 'water enters'), X[2], y + h / 2 - .5, app(t, T.entre - .2), { size: .38 });
      if (os > .02) D.cadreDe(X[0], y, w, h, os, GREEN); pil(_('osmorégulation : garder la bonne concentration', 'osmoregulation: keeping the right concentration'), 0, v ? -4.6 : -3.85, os, { size: v ? .38 : .44, bg: '#d5f2e1', fg: '#0a5a33' });
    },
    2(t) {
      const v = D.v, co = seg(t, SC[2].t0 + .8, T.conc + 1.2), hy = app(t, T.hyp - .4), os = app(t, T.osm - .5), re = seg(t, T.retre - .2, T.retre + 1.2), so = app(t, T.soif - .3), pi = app(t, T.pit - .3), ad = app(t, T.adh - .3), B = v ? [-3.0, 2.75, 1.25] : [-6.9, .75, 1.62], Lp = v ? [2.75, 2.75, 2.35] : [.7, .95, 2.65], ys = v ? -1.6 : -3.05, x1 = v ? 6 : 12.5;
      H.carte(B[0], B[1] - .25 * B[2], 4.55 * B[2], 4.7 * B[2], app(t, SC[2].t0 + .1), '#fff', .45); H.mod('cerveau_coupe', B[0], B[1], B[2], app(t, SC[2].t0 + .2)); const p = [B[0] - .28 * B[2], B[1] - .36 * B[2]], q = [B[0] - .62 * B[2], B[1] - .93 * B[2]];
      /* the vessel under everything: the salt gets closer together */
      const S = [[-x1, ys], [-x1 * .3, ys + .08], [x1 * .3, ys - .08], [x1, ys]], F = H.fil(S), W = v ? 1.5 : 1.45; H.tube(S, W, H.SANG, 1, { mat: 1, bout: 'butt' }); H.globules(F, t, { n: v ? 6 : 10, v: .03, r: W * .19, ecart: W * .16 }); for (let i = 0; i < 90; i++) { const k = (hasard(i + 1) + t * .03) % 1, z = H.sur(F, k); grain('sel', z[0], z[1] + (hasard(i + 201) - .5) * W * .72, (i < L(24, 90, co) ? 1 : 0) * Math.min(1, k * 20, (1 - k) * 20), 1.15); }
      if (hy > .02) { D.ring(p[0], p[1], .3 * B[2], hy * (1 - ad), GOLD, .1); }
      D.loupe(p, ...Lp, os, d => { const z = L(1, .74, re), R = Lp[2]; for (let i = 0; i < 40; i++) { const X = (hasard(i + 11) - .5) * 2 * R, Y = (hasard(i + 71) - .5) * 2 * R; if (Math.abs(Y - .15) < .75 && X > -R * .3) continue; grain('sel', X, Y, i < L(12, 40, co) ? 1 : 0, 1.3); }
        H.mod('neurone_n', L(.0, .3, re) + 1.45, .15, .62 * z * R / 2.4, 1); const c = [1.45 + .3 * re - 5.45 * .62 * z * R / 2.4, .15]; D.place(c[0], c[1], .95 * R / 2.4, re * .8, t); for (let i = 0; i < 6; i++) { const a = i * 1.047 + .3, k = (t * .5 + i * .3) % 1; grain('eau', c[0] + Math.cos(a) * L(.35, 1.25, k), c[1] + Math.sin(a) * L(.35, 1.25, k), bump(t, T.osm, T.retre + 2.4) * Math.min(1, k * 6, (1 - k) * 6), 1.6); } H.points(H.fil([[c[0] + .6, .15], [R, .15]]), t, re, '#b4371e', { n: 5, v: .9, r: .1 }); });
      pil(_('osmorécepteur', 'osmoreceptor'), Lp[0], Lp[1] - Lp[2] - .05, os, { bg: '#ffd9c2', fg: '#8a2c10' }); pil('hypothalamus', B[0] + (v ? .1 : .2), B[1] + 2.0 * B[2], hy * (1 - pi), { bg: '#fff1c4' });
      /* two answers */
      const A1 = v ? [3.9, -3.85] : [5.35, 1.85]; if (so > .02) { verre(A1[0] - (v ? 0 : -1.2), A1[1] - (v ? .9 : .9), v ? .85 : 1.05, .85, so); pil(_('soif', 'thirst'), v ? A1[0] - 1.75 : A1[0] + 1.2, v ? A1[1] : A1[1] - 1.45, so, CE); }
      if (pi > .02) { D.ring(q[0], q[1], .34 * B[2], pi, ADH_, .1); const ch = H.fil([[q[0], q[1] - .1], [q[0] - .1, (q[1] + ys) / 2], [q[0] + .5, ys + .1]]), ch2 = H.fil([[q[0] + .5, ys + .1], [x1 * .3, ys], [x1, ys]]); H.points(ch, t, ad, ADH_, { n: 5, v: .5, r: .14 }); H.points(ch2, t, ad, ADH_, { n: 11, v: .16, r: .16 }); }
      pil(_('hypophyse', 'pituitary gland'), v ? B[0] + .2 : B[0] + 1.0, v ? B[1] - 2.55 * B[2] : B[1] - 1.72 * B[2], pi, { bg: '#ffd0e4', fg: '#8a1050' }); pil('ADH', v ? -2.6 : 6.55, v ? ys - 1.35 : ys + 1.35, ad, { ...CA, size: .56 }); pil(_('sang concentré', 'concentrated blood'), v ? 0 : 0, ys - (v ? 1.2 : .0), app(t, T.conc - .2) * (1 - app(t, v ? T.soif - .8 : T.adh - .6)), CS);
    },
    3(t) {
      const v = D.v, [x, y, w, h] = place3(v), a = app(t, SC[3].t0 + .5, .7), ad = app(t, T.sang + .1, 1.2), li = seg(t, T.recep - .8, T.recep + .8), po = seg(t, T.aqp - .2, T.fus + .9), eau = app(t, T.passe - .2, .8);
      repere(v ? -3.7 : -8.35, v ? 4.6 : 1.2, v ? .62 : 1.15, v ? [[x - w / 2 + .4, y + h / 2], [x + w / 2 - .4, y + h / 2]] : [[x - w / 2, y + h / 2 - .4], [x - w / 2, y - h / 2 + .4]], app(t, SC[3].t0 + .1)); const P = tubule(x, y, w, h, t, { al: a, n: v ? 2 : 3, adh: ad, lie: li, pos: po, eau, fonce: .75 * seg(t, T.passe, T.retour + 1.5) }); if (!P) return;
      pil(_('tubule collecteur', 'collecting duct'), v ? -.2 : -8.35, v ? 4.6 : -2.2, app(t, T.coll - .3), { bg: '#ffd97a' }); pil(_('filtrat', 'filtrate'), P.x0 + .3, P.y1 - .45, a, { left: 1, bg: '#fff7dc', size: .38 }); pil(_('sang', 'blood'), P.x0 + .3, P.d + .32, a, { left: 1, bg: '#ffe2dc', size: .38 });
      pil(_('presque pas de passage', 'almost no way through'), x + (v ? 1.6 : 0), P.a + .62, fen(t, T.peu - .3, T.recep - .4), CE); pil('ADH', P.x0 + w - (v ? 1.2 : 1.6), P.d + .32, ad, CA); pil(_('récepteurs', 'receptors'), P.x0 + P.cw * (v ? .8 : .8) - .1, P.b + .92, fen(t, T.recep - .1, T.aqp + 1), { bg: '#d6ebf8', fg: '#0c4a6e', size: .38 });
      pil(_('aquaporines', 'aquaporins'), x + (v ? .5 : 0), (v ? P.a + .95 : P.a + 1.1), fen(t, T.aqp - .1, T.passe + .3), { bg: '#cdeef6', fg: '#07566b', size: .46 }); pil(_('médulla salée', 'salty medulla'), x, (P.b + P.c) / 2, app(t, T.passe - 1.4), { ...CS, size: .38 }); pil(_('l’eau retourne dans le sang', 'water returns to the blood'), x + (v ? .6 : .4), (P.c + P.d) / 2, app(t, T.retour - .2), CE);
    },
    4(t) {
      const v = D.v, fo = app(t, T.fonce - .6), di = seg(t, T.dilue - .3, T.dilue + 1.6), ta = seg(t, T.taille - .3, T.taille + 1), mo = app(t, T.moins - .3), ne = app(t, T.neg - .4), a = app(t, SC[4].t0 + .2, .6), P = v ? [[0, 2.65], [3.3, -.2], [0, -3.1], [-3.3, -.2]] : [[3.2, 2.35], [8.0, -.1], [3.2, -2.55], [-1.6, -.1]], r = v ? 1.3 : 1.32, C = ['#5a2fc0', '#b4371e', ADH_, '#1c6fb0'];
      const N = [_('sang|trop concentré', 'blood too|concentrated'), _('osmorécepteurs', 'osmoreceptors'), _('hypophyse : ADH', 'pituitary: ADH'), _('reins : eau gardée', 'kidneys: water kept')], Dx = v ? [[0, 1.95], [0, -1.75], [0, -1.72], [0, -1.75]] : [[0, 0], [0, -1.75], [0, -1.68], [0, -1.75]];
      for (let i = 0; i < 4; i++) { const F = H.lien(P[i], P[(i + 1) % 4], r + .14, i === 3 ? app(t, T.dilue - .5, .9) : a, i === 3 ? BLUE : H.col(C[(i + 1) % 4], '#b9c0cf', .8 * mo), .16, .14); H.points(F, t, (i === 3 ? app(t, T.dilue) : a) * (i === 3 ? 1 - .7 * ne : 1 - mo), i === 3 ? BLUE : C[(i + 1) % 4], { n: 4, v: .5, r: .14 }); }
      P.forEach(([x, y], i) => { H.noeud(x, y, r, C[i], a, i === 3 ? fo * (1 - di) : 0); const s = r * .86; D.coupe(() => { const g = D.g; g.beginPath(); g.arc(D.X(x), D.Y(y), s * D.u, 0, 7); }, () => { if (i === 0) { H.tube([[x - 2, y], [x, y + .03], [x + 2, y]], 1.35, H.SANG, a, { mat: 1, bout: 'butt' }); D.pic('globule', x - .1, y + .1, .8, a, .3); for (let j = 0; j < 26; j++) grain('sel', x + (hasard(j + 7) - .5) * 2.1, y + (hasard(j + 47) - .5) * 1.0, a * (j < L(26, 8, di) ? 1 : 0), 1.2); } if (i === 1) { const z = L(.72, 1, ta); H.mod('neurone_n', x + 2.3 * z, y, .42 * z, a); D.place(x - .01, y, .62, a * (1 - ta) * .8, t); } if (i === 2) H.mod('cerveau_coupe', x + .1, y + .12, r * .4, a); if (i === 3) H.mod('rein_coupe', x - .2, y + .18, r * .42, a); });
        pil(N[i], x + (i === 0 && !v ? 3.1 : Dx[i][0]), y + (i === 0 && !v ? .55 : Dx[i][1]), i === 0 && v ? a : a, { bg: C[i], fg: '#fff', size: .4 }); });
      if (mo > .02) { const [x, y] = P[2]; D.arrow(x + r * .62, y + r * .5, x + r * .62, y - r * .35, mo, ADH_, .16); }
      const cx = v ? 0 : 3.2, cy = v ? -.2 : -.1; H.disque(cx, cy, .78, '#fff', ne); H.disque(cx, cy, .68, BLUE, ne); H.mot('−', cx, cy, 1.15, { al: ne, c: '#fff', w: 800, note: false }); pil(_('rétroaction négative', 'negative feedback'), cx, cy - 1.18, ne, { bg: '#d9e4ff', fg: '#1a3fae', size: .42 });
      const bx = v ? -4.2 : -7.9, by = v ? 2.9 : -1.6; H.becher(bx, by, v ? 1.7 : 2.5, v ? 2.3 : 3.6, .22 * app(t, SC[4].t0 + .4, 1.4), FONCE, a); pil(_('peu d’urine,|foncée', 'little urine,|dark'), bx, by - (v ? .75 : .95), fo, { bg: '#ffe0a0', fg: '#6d4300', size: .4 });
    },
    5(t) {
      const v = D.v, [x, y, w, h] = place3(v), tr = seg(t, SC[5].t0 + .8, T.trop + 1), pl = seg(t, T.plus - .4, T.plus + 1.2), re = seg(t, T.rentrent - .3, T.rentrent + 1.8), ab = seg(t, T.reste - .2, T.abond + 1.6), bx = v ? -3.9 : -8.3, by = v ? 3.75 : -1.9;
      H.becher(bx, by, v ? 1.6 : 2.7, v ? 1.95 : 4.3, L(.12, .92, ab), H.col(FONCE, '#fdf0a6', seg(t, T.reste - .2, T.reste + 1.4)), 1); const P = tubule(x, y, w, h, t, { n: v ? 2 : 3, adh: 1 - .93 * pl, lie: 1 - pl, pos: 1 - re, eau: 1 - re, fonce: .75 * (1 - re) }); pil('urine', bx + (v ? 0 : 0), v ? by + .7 : by - .55, app(t, SC[5].t0 + .3) * (v ? 0 : 1), { bg: '#ffe6a6', fg: '#7a5200' });
      pil(_('filtrat', 'filtrate'), P.x0 + .3, P.y1 - .45, 1, { left: 1, bg: '#fff7dc', size: .38 }); pil(_('sang plus dilué', 'more dilute blood'), P.x0 + .3, P.d + .32, app(t, T.trop - .3), { left: 1, ...CE, size: .38 }); if (!v || t > T.trop) pil(_('presque pas d’ADH', 'almost no ADH'), P.x0 + w - (v ? 2.4 : 2.6), P.d + .32, app(t, T.plus - .1), { bg: '#ffd0e4', fg: '#8a1050' });
      pil(_('les aquaporines rentrent', 'the aquaporins go back in'), x + (v ? .9 : 0), P.a + (v ? .95 : 1.1), fen(t, T.rentrent - .1, T.reste - .2), { bg: '#cdeef6', fg: '#07566b' }); pil(_('l’eau reste dans le tubule', 'water stays in the duct'), x + (v ? .9 : 0), P.a + (v ? .95 : 1.1), app(t, T.reste + .1), CE); pil(_('urine abondante et pâle', 'a lot of pale urine'), v ? .6 : bx, v ? by + .9 : by + 5.0, app(t, T.abond - .2), { bg: '#fff3b8', fg: '#6d5200', size: v ? .42 : .38 });
      /* the glass of water that was drunk */
      if (tr < 1 && v) verre(2.9, 3.75, .9, L(.95, .05, tr), 1 - app(t, T.trop + .8));
    },
    6(t) {
      const v = D.v, a = app(t, SC[6].t0 + .2, .6), ba = seg(t, SC[6].t0 + 1.0, T.press + 1), rm = seg(t, T.rem - .4, T.rem + 1.6), r = v ? 1.55 : 1.8, P = v ? [[-2.8, 1.35], [2.8, 1.35], [2.8, -2.9], [-2.8, -2.9]] : [[-8.4, .85], [-2.8, .85], [2.8, .85], [8.4, .85]], C = ['#b4371e', '#d9650a', ALDO, '#1c6fb0'], on = [app(t, T.renine - .6), app(t, T.angio - .5), app(t, T.aldo - .9), app(t, T.sodium - .8)];
      for (let i = 0; i < 3; i++) { H.lien(P[i], P[i + 1], r + .14, on[i + 1], C[i], v && i === 1 ? 0 : v ? 0 : .12, .15); }
      P.forEach(([x, y], i) => { const al = on[i]; D.place(x, y, r, .3 * a * (1 - al), t); if (al < .02) return; H.noeud(x, y, r, C[i], al, i === 0 ? fen(t, T.renine - .5, T.angio) : i === 1 ? fen(t, T.angio, T.aldo - .5) : i === 2 ? fen(t, T.aldo - .3, T.sodium - .6) : app(t, T.sodium)); D.coupe(() => { const g = D.g; g.beginPath(); g.arc(D.X(x), D.Y(y), r * .88 * D.u, 0, 7); }, () => {
        if (i === 0) { H.mod('rein_coupe', x - .25, y + .15, r * .5, al); for (let j = 0; j < 6; j++) { const k = (t * .4 + j / 6) % 1; D.ball('#ff8a5c', x + (.2 + k * 1.4) * r * .6, y + (.1 + .3 * Math.sin(j * 2)) * r, .12, al * Math.sin(Math.PI * k)); } }
        if (i === 1) { const W = L(1.5, .72, seg(t, T.serre - .2, T.serre + 1)) * r / 1.8, S = [[x - 3, y], [x, y + .03], [x + 3, y]]; H.tube(S, W + .35, ['#a8502f', '#f0a07a', '#f8c4a8'], al, { mat: 1, bout: 'butt' }); H.tube(S, W, H.SANG, al, { mat: 1, bout: 'butt' }); H.globules(H.fil(S), t, { n: 6, v: .09, r: .19, al }); }
        if (i === 2) { H.mod('surrenale', x, y + .15, r * .5, al); for (let j = 0; j < 6; j++) { const k = (t * .4 + j / 6) % 1; D.ball(ALDO, x + .5 * r * Math.sin(j * 2.2), y + (.35 + k * .55) * r, .12, al * app(t, T.aldo - .1) * Math.sin(Math.PI * k)); } }
        if (i === 3) { const g = D.g, u = D.u; g.globalAlpha = al; g.fillStyle = '#ffe9a8'; g.fillRect(D.X(x - r), D.Y(y + r), 2 * r * u, .75 * r * u); g.fillStyle = '#f7b9a4'; g.fillRect(D.X(x - r), D.Y(y + .25 * r), 2 * r * u, .55 * r * u); g.fillStyle = '#d8453a'; g.fillRect(D.X(x - r), D.Y(y - .45 * r), 2 * r * u, .7 * r * u); g.fillStyle = '#fdeee6'; g.fillRect(D.X(x - r), D.Y(y - .3 * r), 2 * r * u, .18 * r * u); g.globalAlpha = 1; traverse('sel', t, [x - .55 * r, x + .1 * r], y + .7 * r, y - .7 * r, { al: al * app(t, T.sodium - .2), z: 1.7 }); traverse('eau', t, [x - .2 * r, x + .5 * r], y + .7 * r, y - .7 * r, { al: al * app(t, T.suit - .2), z: 1.8, d: .4 }); }
      }); pil([_('reins : rénine', 'kidneys: renin'), _('angiotensine II', 'angiotensin II'), _('surrénales : aldostérone', 'adrenals: aldosterone'), _('sodium, puis eau', 'sodium, then water')][i], x, y - r - .5, al, { bg: C[i], fg: '#fff', size: .4 }); });
      const nx = 0, ny = v ? 4.55 : -3.15, nw = v ? 8 : 10; H.niveau(nx, ny, nw, .42, L(L(.5, .14, ba), .5, rm), a, { bas: RED }); H.mot(_('pression du sang', 'blood pressure'), nx, ny + .68, .42, { al: a, w: 700 }); H.mot(_('basse', 'low'), nx - nw / 2, ny - .58, .36, { al: a, a: 'left', c: '#5a6169' }); H.mot(_('normale', 'normal'), nx, ny - .58, .36, { al: a, c: '#0a5a33' }); H.mot(_('haute', 'high'), nx + nw / 2, ny - .58, .36, { al: a, a: 'right', c: '#5a6169' });
    },
    bilan(t) {
      const v = D.v, A = v ? [[0, 2.7], [0, -1.7]] : [[-5.35, .5], [5.35, .5]], w = v ? 7.6 : 7.4, h = v ? 3.6 : 5.5, ci = seg(t, T.cible - 1.2, T.cible + .8);
      [[T.b1, T.bq, T.bf, 1], [T.b2, T.bq2, T.bp, 0]].forEach(([m, q, f, e], i) => { const al = app(t, m - .3, .6); if (al < .02) return; const [X, Y] = A[i], x = X + (v ? 1.45 : 1.35), bx = X - (v ? 3.95 : 3.75), by = Y - h / 2 + .15; const P = tubule(x, Y, w, h, t, { al, n: 2, adh: e ? 1 : .08, lie: e, pos: e * seg(t, q - 1.2, q + .6), eau: e * app(t, q + .5), fonce: .75 * e * app(t, q + .5) }); H.becher(bx, by, v ? 1.7 : 2.1, v ? 2.3 : 3.4, (e ? .2 : .92) * seg(t, f - 1, f + .5), e ? FONCE : '#fdf0a6', al);
        pil(e ? _('pas assez d’eau', 'not enough water') : _('trop d’eau', 'too much water'), v ? bx + .75 : bx + .5, Y + h / 2 + (v ? .38 : .4), al, { size: v ? .36 : .42, bg: e ? '#5a2fc0' : '#1c6fb0', fg: '#fff' }); pil(e ? _('beaucoup d’ADH', 'a lot of ADH') : _('presque pas d’ADH', 'almost no ADH'), x, (P.c + P.d) / 2, app(t, m + .4), { ...CA, size: .36 }); pil(e ? _('beaucoup d’aquaporines', 'many aquaporins') : _('peu d’aquaporines', 'few aquaporins'), x, P.y1 - .42, app(t, q - .1), { bg: '#cdeef6', fg: '#07566b', size: .36 }); });
      const ny = v ? -4.6 : -3.1, nw = v ? 8.5 : 12, a = app(t, T.b1); H.niveau(0, ny, nw, .36, .5, a * 1); if (t < T.cible + 1.4) { const X = k => -nw / 2 + k * nw; for (const [k0, al, c] of [[.92, app(t, T.b1 + .3), '#5a2fc0'], [.08, app(t, T.b2 + .3), '#1c6fb0']]) { const k = L(k0, .5, ci); H.disque(X(k), ny, .36, '#fff', al); H.disque(X(k), ny, .29, c, al); } }
      H.mot(_('sang dilué', 'dilute blood'), -nw / 2, ny - .58, .36, { al: a, a: 'left', c: '#0e4f8a' }); H.mot(_('cible', 'target'), 0, ny - .58, .38, { al: a, c: '#0a5a33', w: 750 }); H.mot(_('sang concentré', 'concentrated blood'), nw / 2, ny - .58, .36, { al: a, a: 'right', c: '#5a2fc0' });
    }
  };
}
