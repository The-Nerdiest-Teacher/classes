B.images('canal', 'recept', 'integ', 'enzm', 'periph', 'glob', 'port0', 'port1', 'glc', 'gal', 'fru', 'man', 'gr_iso');
charger({ cellule: 'chaine/cellule.webp' });

function creerFilm({ at, SC, _, LG }) {
  const T = {
    feuille: at(0, 0, 'feuille'), dix: at(0, 0, 'dix'), cel: at(0, 1, 'cellules'), memb: at(0, 2, 'memb'), entre: at(0, 2, 'entre'),
    phos: at(1, 0, 'phos'), tete: at(1, 0, 'tete'), queues: at(1, 0, 'queues'), range: at(1, 1, 'range'), abri: at(1, 1, 'abri'), couches: at(1, 2, 'couches'),
    glisse: at(2, 0, 'glisse'), million: at(2, 0, 'million'), chol: at(2, 1, 'chol'), chaud: at(2, 2, 'chaud'), froid: at(2, 3, 'froid'), fige: at(2, 3, 'fige'),
    int: at(3, 0, 'int'), milieu: at(3, 1, 'milieu'), tient: at(3, 1, 'tient'), per: at(3, 2, 'per'), derive: at(3, 3, 'derive'), mos: at(3, 3, 'mos'),
    trans: at(4, 0, 'trans'), rec: at(4, 1, 'recept'), signal: at(4, 1, 'signal'), att: at(4, 2, 'attache'), enz: at(4, 3, 'enzyme'),
    suc: at(5, 0, 'sucres'), gly: at(5, 0, 'gly'), gr: at(5, 1, 'groupe'), diff: at(5, 1, 'diff'), attaque: at(5, 2, 'attaque'),
    o2: at(6, 0, 'o2'), passent: at(6, 0, 'passent'), glc: at(6, 1, 'glc'), arrete: at(6, 1, 'arrete'), ions: at(6, 2, 'ions'), seuls: at(6, 2, 'seuls'), porte: at(6, 3, 'porte'), perm: at(6, 3, 'perm')
  };
  const large = () => D.v ? 6.4 : 13.6;                                   // half the width of a membrane that crosses the whole picture
  const cotes = (y1, y0, al) => { const x = D.v ? -5.2 : -10.2; B.mots(_('extérieur', 'outside'), x, y1, .4, al, { al: 'left', c: '#2a5fb0' }); B.mots(_('intérieur', 'inside'), x, y0, .4, al, { al: 'left', c: '#a05a14' }); };
  const VIOL = '#8a5cf0', ORG = '#f0842b';

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, b1 = SC[0].beats[1].t0, b2 = SC[0].beats[2].t0, a = seg(t, s, s + .7) * (1 - seg(t, b1 - .2, b1 + .5)), c = seg(t, b1, b1 + .8);
      if (a > 0) {
        const X = v ? -1.6 : -5.6, Y = v ? 2.6 : 0, w = v ? 2.2 : 2.6, h = v ? 2.7 : 3.2, g = D.g; g.globalAlpha = a;
        D.tourne(X, Y, .16, () => { B.plaque(X + .12, Y - .16, 2 * w * .95, 2 * h * .95, a * .5, 'rgba(27,22,51,.18)', .1); B.plaque(X, Y, 2 * w * .95, 2 * h * .95, a, '#ffffff', .1); for (let i = 0; i < 8; i++) B.ligne([[X - w * .7, Y + h * (.68 - i * .19)], [X + w * (i % 3 === 2 ? .3 : .7), Y + h * (.68 - i * .19)]], '#c9d3e6', .09, a); });
        const k = seg(t, T.feuille + .4, T.feuille + 1.2), x = v ? 1.5 : 3.6, y = v ? -2.6 : 0, r = v ? 2.7 : 3.6, n = Math.round(3 + 19 * seg(t, T.dix - .8, T.dix + 1.2));
        D.loupe([X + w * .98, Y - h * .55], x, y, r, k * a, () => { for (let i = 0; i < n; i++) { const Y0 = -r * .95 + (i + .5) * 2 * r * .95 / 22; for (const q of [-1, 1]) B.ligne([[-r, Y0 + q * r * .022], [r, Y0 + q * r * .022]], '#f2745c', r * .02, 1); B.ligne([[-r, Y0], [r, Y0]], '#ffd9a0', r * .03, 1); } });
        D.pill('× 10 000', x, y - r + .1, { al: a * seg(t, T.dix - .1, T.dix + .4), size: .56, bg: '#ffe6b8' });
      }
      if (c > 0) {
        const z = seg(t, b2 - .3, b2 + .8), X = v ? 0 : L(0, -4.8, z), Y = v ? L(0, 2.8, z) : 0, w = L(v ? 10.4 : 14, v ? 8.2 : 10, z); D.pic('ombre', X + .3, Y - .5, w * 1.15, c * .35, 0, .5); D.pic('cellule', X, Y, w, c);
        const r = v ? 2.5 : 3.5, x = v ? 0 : 5.6, y = v ? -2.9 : 0; D.loupe([X + w * .485, Y - w * .02], x, y, r, z, () => { const g = D.g; g.fillStyle = 'rgba(120,180,255,.25)'; g.fillRect(D.X(-r), D.Y(r), 2 * r * D.u, r * D.u); g.fillStyle = 'rgba(255,190,120,.25)'; g.fillRect(D.X(-r), D.Y(0), 2 * r * D.u, r * D.u); B.bicouche(-r - .3, r + .3, 0, t, { s: .62 }); });
        const e = seg(t, T.entre - .2, T.entre + .3); D.arrow(x - .7, y + r * .78, x - .7, y - r * .62, e, GREEN, .16); D.arrow(x + .7, y - r * .7, x + .7, y + r * .7, seg(t, T.entre + .7, T.entre + 1.2), VIOLET, .16);
        D.pill(_('membrane cellulaire', 'cell membrane'), x, y + r + (v ? .1 : .15), { al: seg(t, T.memb - .1, T.memb + .4), size: .46, bg: '#ffe6b8' });
      }
    },

    1(t) {
      const v = D.v, s = SC[1].t0, b1 = SC[1].beats[1].t0, b2 = SC[1].beats[2].t0, a = seg(t, s, s + .6), g = seg(t, b1 - .3, b1 + .6), S = v ? .95 : 1.05, W = v ? 5.4 : 9.6;
      // one phospholipid, big
      if (g < 1) { const z = v ? 3.1 : 2.7, x = v ? -1 : -1.6, y = v ? 2.6 : 2.3; B.alpha(1, () => B.lipide(x, y, z, 1, a * (1 - g), t)); D.ring(x, y, .25 * z + .12, vu(t, T.tete - .1, T.queues), GOLD, .11);
        B.nom(_('tête : aime l’eau', 'head: likes water'), x + (v ? 3 : 5), y + .1, x + .22 * z, y, seg(t, T.tete - .1, T.tete + .4) * (1 - g), { size: .48, bg: '#ffd9ce' }); B.nom(_('queues : fuient l’eau', 'tails: avoid water'), x + (v ? 3.2 : 5.2), y - 2.6, x + .17 * z, y - .75 * z, seg(t, T.queues - .1, T.queues + .4) * (1 - g), { size: .48, bg: '#ffeecb' }); D.pill(_('phospholipide', 'phospholipid'), x - (v ? 2.4 : 4.4), y - 1.3, { al: seg(t, T.phos, T.phos + .4) * (1 - g), size: .48 }); }
      if (g > 0) {
        // water, then the lipids find their place
        const k = (i, d = 0) => seg(t, T.range - .6 + i * .035 + d, T.range + 1 + i * .035 + d), n = Math.floor(2 * W / (.52 * S)), Y = v ? 0 : -.1, c = seg(t, T.couches - .5, T.couches + .9);
        for (let i = 0; i < (v ? 44 : 62); i++) { const bas = i % 2, x = -W - (v ? .2 : 2.6) + (B.hasard(i) * 2) * (W + (v ? .2 : 2.6)), y = Y + (bas ? -1 : 1) * (2.0 * S + .35 + B.hasard(i + 70) * (v ? 2.8 : 1.6)), q = bas ? c : g; B.eau(x + .15 * Math.sin(t + i), y + .12 * Math.cos(t * 1.2 + i), v ? .42 : .46, B.hasard(i + 30) * 6 + .3 * Math.sin(t * .8 + i), q * .9, { nu: 1 }); }
        for (let i = 0; i <= n; i++) for (const h of [1, -1]) { const q = h === 1 ? k(i) : seg(t, T.couches - .8 + i * .03, T.couches + .8 + i * .03), al = h === 1 ? g : seg(t, b2 - .3, b2 + .3), X = (i - n / 2) * .52 * S, x0 = X + (B.hasard(i + 11 * (h + 2)) - .5) * 2.4, y0 = Y + (h === 1 ? .8 : -1.6) + (B.hasard(i + 40 * (h + 2)) - .5) * 2, a0 = (B.hasard(i + 90 * (h + 2)) - .5) * 5; const x = L(x0, X, q), y = L(y0, Y + h * 1.36 * S, q), r = a0 * (1 - q); if (Math.abs(r) > .02) D.tourne(x, y, r, () => B.lipide(x, y, S, h, al, t, { ph: i })); else B.lipide(x, y + .04 * Math.sin(t * 1.1 + i), S, h, al, t, { ph: i }); }
        const b = v ? 3.6 : 3.3; D.pill(_('eau', 'water'), v ? -4.4 : -9.4, Y + b, { al: g, size: .42, bg: '#cfeaff' }); D.pill(_('eau', 'water'), v ? -4.4 : -9.4, Y - b, { al: c, size: .42, bg: '#cfeaff' }); D.pill(_('bicouche lipidique', 'lipid bilayer'), 0, Y + (v ? 4.6 : 3.3), { al: seg(t, T.couches + .8, T.couches + 1.2), size: .5, bg: '#ffe6b8' });
        B.nom(_('à l’abri de l’eau', 'sheltered from water'), v ? 2.2 : 6, Y - (v ? 3.6 : 3.1), v ? 1.2 : 4, Y + .4, seg(t, T.abri - .1, T.abri + .4) * (1 - seg(t, b2 - .2, b2 + .2)), { size: .42 });
      }
    },

    2(t) {
      const v = D.v, s = SC[2].t0, S = v ? 1.05 : 1.12, pas_ = .52 * S, N = Math.ceil(large() / pas_), a = seg(t, s, s + .5), Y = v ? .4 : -.1, c = seg(t, T.chol - .6, T.chol + .6);
      const chaud = vu(t, SC[2].beats[2].t0, SC[2].beats[3].t0 + .1, .6), froid = seg(t, SC[2].beats[3].t0, SC[2].beats[3].t0 + .8), vit = 1 - .8 * froid, deg = pas(t, 37, [[SC[2].beats[2].t0, T.chaud + .3, 55], [SC[2].beats[3].t0, T.froid + .4, 5]]);
      const tt = t, ech = 1 + 1.6 * chaud; B.milieux(Y + 1.5 * S, Y - 1.5 * S, a); cotes(Y + (v ? 4.2 : 3.3), Y - (v ? 4.2 : 3.3), a);
      // coloured lipids that trade places with their neighbours
      const M = [[-6, 1, 1, '#1f55e0'], [5, 1, -1, '#12884f'], [2, -1, 1, '#c9187a'], [-9, -1, 1, '#7a4fd6']].map(([i, h, d, col]) => { const u = Math.max(0, (t - T.glisse + .4) / .62) * (t > T.chol - .5 ? 1 : 1), q = Math.min(u, (T.chol - T.glisse + .4) / .62 + Math.max(0, (t - T.chol) / 1.9)), k = Math.floor(q); return { i: i + d * k, d, h, f: ez(Math.min(1, (q - k) * 1.5)), col }; });
      const trouC = i => ((i % 6) + 6) % 6 === 2;                      // where the cholesterol goes
      for (const h of [1, -1]) for (let i = -N; i <= N; i++) {
        const y = Y + h * 1.36 * S + .05 * S * Math.sin(tt * 1.1 * vit + i * 1.7 + h), m = M.find(m => m.h === h && (m.i === i || m.i + m.d === i)); let x = i * pas_ + .05 * S * Math.sin(tt * .9 * ech + i * 2.1);
        if (m) { if (m.i === i) x = (i + m.d * m.f) * pas_; else x = (i - m.d * m.f) * pas_; } const mien = m && m.i === i; B.lipide(x, y + (mien ? .22 * h * Math.sin(Math.PI * m.f) * S : 0), S, h, a, tt * (ech * vit), { ph: i, c: mien ? m.col : undefined });
      }
      for (let i = -N; i <= N; i++) if (trouC(i)) for (const h of [1, -1]) if ((i + (h > 0 ? 0 : 60)) % 4 !== 1) { const x = (i + .5) * pas_, y = Y + h * L(3.6, 1.16, seg(t, T.chol - .6 + .05 * Math.abs(i), T.chol + .5 + .05 * Math.abs(i))) * S; B.cholesterol(x, y, S * 1.05, h, c); }
      const mm = M[0]; D.arrow((mm.i + mm.f) * pas_ + .5, Y + 2.2 * S, (mm.i + mm.f) * pas_ + 1.7, Y + 2.2 * S, vu(t, T.glisse - .1, T.chol - .4), BLUE, .1);
      const q = seg(t, T.chol - .1, T.chol + .4), xc = (2 + .5) * pas_; B.nom(_('cholestérol', 'cholesterol'), v ? 2.6 : 4.2, Y + (v ? 3.3 : 3.2), xc, Y + .75 * S, q, { size: .46, bg: '#ffe99a' });
      B.thermo(v ? 4.7 : 9.4, Y + (v ? -4.6 : 2.0), v ? 1.9 : 1.35, deg, seg(t, SC[2].beats[2].t0 - .3, SC[2].beats[2].t0 + .3), v ? .8 : .7); B.flocon(v ? -3.6 : -5.6, Y + (v ? 3 : 3.1), .5, froid);
      D.pill(_('trop fluide', 'too fluid'), v ? -1.6 : -1.5, Y - (v ? 3.4 : 3.1), { al: chaud * seg(t, T.chaud, T.chaud + .4), size: .44, bg: '#ffd0c8' }); D.pill(_('figée', 'solid'), v ? -1.6 : -1.5, Y - (v ? 3.4 : 3.1), { al: seg(t, T.fige - .5, T.fige), size: .44, bg: '#cfeaff' }); B.croix(v ? .8 : .7, Y - (v ? 3.4 : 3.1), .32, Math.max(chaud * seg(t, T.chaud + .7, T.chaud + 1), seg(t, T.fige, T.fige + .3)), 1);
    },

    3(t) {
      const v = D.v, s = SC[3].t0, z = L(v ? 1 : 1.12, v ? .62 : .72, seg(t, SC[3].beats[3].t0 - .3, T.derive + .5)), S = z, Y = v ? .3 : 0, W = large(), a = seg(t, s, s + .5), D1 = Math.max(0, t - T.derive), dx = (f, p) => .55 * Math.sin(D1 * f + p) - .55 * Math.sin(p) ;
      const i1 = seg(t, T.int - .5, T.int + .5), i2 = seg(t, T.int, T.int + 1), pe = seg(t, T.per - .5, T.per + .5), o = seg(t, SC[3].beats[3].t0, SC[3].beats[3].t0 + .9);
      const X1 = (v ? -2.4 : -3.4) * L(1, .72, o) + dx(.7, 0), X2 = (v ? 2.3 : 3) * L(1, .72, o) + dx(.55, 2), X3 = (v ? 4.6 : 8.2) + dx(.6, 1), X4 = -(v ? 4.9 : 7.6) + dx(.8, 4);
      B.milieux(Y + 1.5 * S, Y - 1.5 * S, a); cotes(Y + (v ? 4.6 : 3.55), Y - (v ? 4.6 : 3.55), a);
      const trous = [[X1 - 1.3 * S * i1, X1 + 1.3 * S * i1], [X2 - 1.45 * S * i2, X2 + 1.45 * S * i2]]; if (o > .05) trous.push([X3 - 1.4 * S * o, X3 + 1.4 * S * o], [X4 - 1.1 * S * o, X4 + 1.1 * S * o]);
      B.bicouche(-W, W, Y, t, { s: S, al: a, trous: trous.filter(q => q[1] - q[0] > .1) });
      B.img('integ', X1, Y + 4 * (1 - i1), S, i1); B.img('recept', X2, Y + 4 * (1 - i2), S * .95, i2); B.img('canal', X3, Y, S, o); B.img('enzm', X4, Y, S * .92, o);
      B.img('periph', X1 + 1.6 * S, Y - 2.35 * S - 2 * (1 - pe), S * .75, pe); B.img('glob', X2 + 1.85 * S, Y - 2.3 * S - 2 * (1 - pe), S * .42, pe);
      // the middle of the protein avoids water, like the tails
      const m = vu(t, T.milieu - .2, SC[3].beats[2].t0 + .1), g = D.g; if (m > 0) { for (const X of [X1, X2]) { D.cadreDe(X, Y, 3 * S, 1.9 * S, m, GOLD); } D.pill(_('fuit l’eau', 'avoids water'), (X1 + X2) / 2, Y, { al: m, size: .42, bg: '#ffeecb' }); }
      D.pill(_('protéines intégrées', 'integral proteins'), (X1 + X2) / 2 + (v ? .2 : 0), Y + (v ? 4 : 3.6), { al: i2 * (1 - o), size: .46, bg: '#c9efd9' }); D.pill(_('protéines périphériques', 'peripheral proteins'), v ? 0 : (X1 + X2) / 2, Y - (v ? 3.9 : 3.65), { al: pe * (1 - o), size: .46, bg: '#c9efd9' });
      D.pill(_('mosaïque fluide', 'fluid mosaic'), 0, Y + (v ? 3 : 3.3), { al: seg(t, T.mos - .1, T.mos + .4), size: .54, bg: '#ffe6b8' });
    },

    4(t) {
      const v = D.v, s = SC[4].t0, S = v ? .78 : 1, P = v ? [[-2.7, 2.75], [2.7, 2.75], [-2.7, -2.75], [2.7, -2.75]] : [[-7.6, .15], [-2.5, .15], [2.5, .15], [7.6, .15]], M = [T.trans, T.rec, T.att, T.enz], W = large(), a = seg(t, s, s + .5);
      const N = [_('transport', 'transport'), _('récepteur', 'receptor'), _('attache', 'attachment'), 'enzyme'], F = [1.45, 1.3, 1.15, 1.35], img = ['canal', 'recept', 'integ', 'enzm'], A = i => Math.max(.34 * a, seg(t, M[i] - .5, M[i] + .1));
      for (const y of v ? [2.75, -2.75] : [.15]) { B.bicouche(-W, W, y, t, { s: S, al: a, trous: P.map(([x, q], i) => q === y ? [x - F[i] * S, x + F[i] * S] : null).filter(Boolean) }); }
      P.forEach(([x, y], i) => { B.img(img[i], x, y, S, A(i)); D.pill(N[i], x, y - (v ? 2.3 : 3.6), { al: A(i), size: v ? .4 : .48, bg: '#c9efd9' }); });
      const [x0, y0] = P[0], q0 = seg(t, T.trans - .2, T.trans + .3); for (let i = 0; i < 3; i++) { const u = ((t - T.trans) / 2.6 + i / 3) % 1; if (t > T.trans) D.ball(VIOL, x0 + .06 * Math.sin(u * 9), y0 + L(2.9, -2.9, u) * S * (v ? .85 : 1), .24 * S, q0 * bump(u, -.02, 1.02) ** .4); }
      const [x1, y1] = P[1], k = seg(t, T.rec, T.signal), sg = t - T.signal; D.ball(ORG, L(x1 + 2.6 * S, x1, k), y1 + L(3.4, 2.62, k) * S, .36 * S, seg(t, T.rec - .3, T.rec + .1)); D.land(x1, y1 + 2.6 * S, sg / .8, GOLD, S); for (let i = 0; i < 3; i++) { const u = ((sg - .4) / 1.6 + i / 3) % 1; if (sg > .4) { const r = (.5 + 1.5 * u) * S, p = []; for (let j = 0; j <= 14; j++) { const q = -Math.PI * (.22 + .56 * j / 14); p.push([x1 + r * Math.cos(q), y1 - 1.5 * S + r * Math.sin(q)]); } B.ligne(p, ORG, .12 * S, 1 - u); } }
      const [x2, y2] = P[2], f = seg(t, T.att - .1, T.att + 1), fib = (dy, n) => { for (let j = 0; j < 3; j++) { const p = [], b = (j - 1) * .8; for (let i = 0; i <= 10; i++) { const q = i / 10 * f; p.push([x2 + S * (b * q * 1.5 + .12 * Math.sin(q * 7 + j)), y2 + dy * S * (2.3 + q * (dy < 0 ? .75 : v ? .9 : 1.35)) - (dy < 0 && !v ? .5 * S : 0)]); } if (f > .05) B.cordon(p, n, .17 * S, f); } }; fib(1, ['#7c5a1c', '#d9a441', '#ffe3a8']); fib(v ? -1 : -.82, ['#7a2230', '#e0607a', '#ffc4d0']);
      const [x3, y3] = P[3], u = ((t - T.enz) / 2.4) % 1, e = seg(t, T.enz - .2, T.enz + .2), ys = y3 + 1.75 * S; if (t > T.enz - .2) { if (u < .5) { const k = seg(u, 0, .32); B.sucre('glc', L(x3 + 1.9 * S, x3 - .05, k), L(ys + 1.4 * S, ys, k), .42 * S, e); B.sucre('fru', L(x3 + 1.9 * S, x3 - .05, k) + .72 * S, L(ys + 1.4 * S, ys, k), .4 * S, e); } else { const k = seg(u, .52, .95), z = 1 - seg(k, .7, 1); B.sucre('glc', x3 - .05 - 1.5 * k * S, ys + 1.2 * k * S, .42 * S, z); B.sucre('fru', x3 + .67 * S + 1.2 * k * S, ys + 1.2 * k * S, .4 * S, z); } D.land(x3 + .3 * S, ys, (u - .48) / .22, GOLD, .7 * S); }
    },

    5(t) {
      const v = D.v, s = SC[5].t0, b1 = SC[5].beats[1].t0, b2 = SC[5].beats[2].t0, a = seg(t, s, s + .5) * (1 - seg(t, b1 - .3, b1 + .3)), W = large();
      if (a > 0) {
        const S = v ? .9 : 1, Y = v ? -1.3 : -1.5, X = v ? [-2.2, 2.6] : [-3.4, 3.4], k = seg(t, T.suc - .5, T.suc + .8); B.bicouche(-W, W, Y, t, { s: S, al: a, trous: X.map(x => [x - 1.15 * S, x + 1.15 * S]) }); cotes(v ? 4.8 : 3.4, v ? -4.6 : -3.6, a);
        X.forEach((x, i) => { B.img('integ', x, Y, S, a); const L_ = i ? ['glc', 'glc', 'gal', 'fru'] : ['glc', 'glc', 'man', 'gal']; B.chaineSucres(L_.slice(0, Math.ceil(4 * k)), x - .3, Y + 2.5 * S, .3 * S, a * Math.min(1, k * 4), Math.PI / 2 + .35, t); B.chaineSucres(L_.slice(0, Math.ceil(3 * k)), x + .4, Y + 2.4 * S, .3 * S, a * Math.min(1, k * 4), Math.PI / 2 - .5, t + 2); });
        B.chaineSucres(['glc', 'gal', 'man'].slice(0, Math.ceil(3 * k)), v ? .2 : 0, Y + 1.6 * S, .27 * S, a * Math.min(1, k * 4), Math.PI / 2, t + 4); D.pill(_('glycoprotéine', 'glycoprotein'), X[1] + (v ? -.6 : 3.4), Y + (v ? 5.4 : 3.6), { al: a * seg(t, T.gly - .1, T.gly + .4), size: .48, bg: '#cfe0ff' });
      }
      const c0 = seg(t, b1 - .1, b1 + .6); let c = c0; if (c > 0) {
        const R = v ? 1.8 : 2.75, P = v ? [[0, 2.95], [0, -2.75]] : [[-4.9, -.1], [4.9, -.1]], C = [VIOL, ORG], n = 9;
        P.forEach(([x, y], j) => {
          if (!j && v) c = c0 * (1 - .65 * seg(t, T.attaque - 1, T.attaque)); else c = c0;
          const at_ = t > T.attaque - 1.2 && j, d = at_ ? .06 * Math.sin(t * 14) * vu(t, T.attaque, T.attaque + 1.2) : 0; B.img('gr_iso', x + d, y, R / 1.55, c);
          for (let i = 0; i < n; i++) { const q = i / n * 6.283 + .35, cx = Math.cos(q), sy = Math.sin(q), L_ = ['#3f8df0', '#f2b632']; const p = B.chaineSucres(L_, x + d + cx * R * .97, y + sy * R * .97, .17, c, q, 0); const e = p[1], z = seg(t, T.diff - .8 + i * .05, T.diff + .1 + i * .05); D.ball(C[j], e[0] + cx * .36, e[1] + sy * .36, .26 * z, c * z); if (z > .9 && i % 3 === 1) D.land(e[0] + cx * .36, e[1] + sy * .36, (t - T.diff - .1 - i * .05) / .7, C[j], .4); }
          D.pill(_('groupe ', 'type ') + 'AB'[j], x, y, { al: c * seg(t, T.gr - .2, T.gr + .2), size: .56, bg: C[j], fg: '#fff' });
        });
        const k = seg(t, T.attaque - 1, T.attaque + .3); if (k > 0) { const [x, y] = P[1]; for (const i of [0, 3, 4, 5, 8]) { const q = i / 9 * 6.283 + .35, r = L(R + 3.6, R + 1.75, k); B.anticorps(x + r * Math.cos(q), y + r * Math.sin(q), .62, q + Math.PI, k); } D.pill(_('chez une personne|du groupe A', 'in a person|with type A'), v ? 0 : 0, v ? .05 : 3.2, { al: k, size: .42 }); D.pill(_('anticorps', 'antibodies'), v ? -4 : -.1, v ? -4.4 : -1.5, { al: seg(t, T.attaque, T.attaque + .4), size: .42, bg: '#ddd2fb' }); }
      }
    },

    6(t) {
      const v = D.v, s = SC[6].t0, S = v ? .85 : 1, W = large(), Y = v ? 0 : -.1, a = seg(t, s, s + .5), po = seg(t, T.porte - 1.2, T.porte - .2), X = v ? [-4.1, -1.35, 1.5, 4.2] : [-7.9, -2.7, 2.7, 7.6], h = v ? 3.6 : 3.1;
      const xg = X[1], xn = X[3], trous = po > .05 ? [[xg - 1.4 * S * po, xg + 1.4 * S * po], [xn - 1.35 * S * po, xn + 1.35 * S * po]] : []; B.milieux(Y + 1.5 * S, Y - 1.5 * S, a); cotes(Y + (v ? 5.2 : 3.75), Y - (v ? 5.2 : 3.75), a); B.bicouche(-W, W, Y, t, { s: S, al: a, trous });
      const cyc = ((t - T.porte) / 3) % 1, op = t > T.porte ? seg(cyc, .2, .45) * (1 - seg(cyc, .8, 1)) : 0; B.img('port0', xg, Y, S, po); if (op > 0) B.img('port1', xg, Y, S, po * op); B.img('canal', xn, Y, S, po);
      // oxygen and carbon dioxide go through
      const duo = (c, x, y, al, co) => { if (co) { D.bond([x - .5 * S, y], [x + .5 * S, y], 1, al, .14); for (const q of [-1, 1]) B.bille('O', x + q * .5 * S, y, .26 * S, al); B.bille('C', x, y, .28 * S, al); } else { for (const q of [-1, 1]) B.bille('O', x + q * .24 * S, y, .3 * S, al); } };
      for (let i = 0; i < 4; i++) { const co = i % 2, u = ((t - T.o2) / 3.2 + i / 4) % 1, m = t > T.o2 - .1 ? bump(u, 0, 1) ** .35 : 0, d = co ? -1 : 1; duo(0, X[0] + (i - 1.5) * (v ? .42 : .75), Y + d * L(h, -h, u), m, co); }
      D.pill('O₂', X[0] + (v ? -.3 : 2.2), Y + h + .55, { al: seg(t, T.o2 - .1, T.o2 + .3), size: .46 }); D.pill('CO₂', X[0] + (v ? -.3 : 2.2), Y - h - .55, { al: seg(t, T.o2 + .6, T.o2 + 1), size: .46 });
      B.coche(X[0] + (v ? 1.1 : 1.9), Y + h - .4, .4, seg(t, T.passent, T.passent + .4));
      // glucose and sodium bounce, until a protein lets them in
      const reb = (m, f, x, fin) => { if (t < m - .6) return; if (t < T.porte - .4) { const u = ((t - m + .6) / 1.7) % 1, q = Math.abs(Math.sin(Math.PI * u)); f(x + (v ? .4 : .9) * Math.sin(t * .9 + x), Y + L(h, 1.95 * S, q), seg(t, m - .6, m - .2)); } else fin(); };
      reb(T.glc, (x, y, al) => { B.sucre('glc', x, y, .5 * S, al, t * .5); }, xg, () => { const y = cyc < .2 ? L(h, .95 * S, seg(cyc, 0, .18)) : cyc < .55 ? .95 * S * (1 - seg(cyc, .42, .55)) - .1 * S * seg(cyc, .42, .55) : L(-.1 * S, -h, seg(cyc, .55, .78)); B.sucre('glc', xg, Y + y, .5 * S, 1 - seg(cyc, .8, .95)); });
      reb(T.ions, (x, y, al) => { D.ball(VIOL, x, y, .42 * S, al, 'Na⁺', { tc: '#fff' }); }, xn, () => { for (let i = 0; i < 3; i++) { const u = ((t - T.porte) / 2.2 + i / 3) % 1; D.ball(VIOL, xn, Y + L(h, -h, u), .36 * S, bump(u, 0, 1) ** .4, 'Na⁺', { tc: '#fff' }); } });
      const non = 1 - po; D.pill('glucose', xg, Y - (v ? 2.4 : 2.5), { al: seg(t, T.glc - .1, T.glc + .3) * non, size: .44, bg: '#cfe0ff' }); B.croix(xg + (v ? 1 : 1.9), Y + 2.1 * S, .34, seg(t, T.arrete, T.arrete + .3) * non, 1); D.pill(_('ion', 'ion'), xn, Y - (v ? 2.4 : 2.5), { al: seg(t, T.ions - .1, T.ions + .3) * non, size: .44, bg: '#ddd2fb' }); B.croix(xn + (v ? -1 : 1.7), Y + 2.1 * S, .34, seg(t, T.seuls, T.seuls + .3) * non, 1);
      D.pill(_('perméabilité sélective', 'selective permeability'), v ? 1.6 : 2.6, Y + (v ? 4.6 : 3.2), { al: seg(t, T.perm - .1, T.perm + .4), size: .5, bg: '#ffe6b8' });
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, S = v ? .8 : .92, Y = v ? .2 : -.6, W = large(), a = seg(t, s, s + .5), M = n => at('bilan', 0, n) - .2, O = seg(t, at('bilan', 1, 'ouvre') - .3, at('bilan', 1, 'ouvre') + .3), F = vu(t, at('bilan', 1, 'ferme') - .2, at('bilan', 1, 'ouvre') + .4), X = v ? [-3.2, 1.2, 4.6] : [-6.2, 1.6, 7.4];
      B.milieux(Y + 1.5 * S, Y - 1.5 * S, a); const tr = [[X[0] - 1.45 * S, X[0] + 1.45 * S], [X[1] - 1.15 * S, X[1] + 1.15 * S]]; if (!v) tr.push([X[2] - 1.3, X[2] + 1.3]); B.bicouche(-W, W, Y, t, { s: S, al: a, trous: tr });
      for (const x of v ? [-1.05, 2.9] : [-3, -10, 4.6]) { B.cholesterol(x, Y + 1.16 * S, S * 1.05, 1, a); B.cholesterol(x + .55, Y - 1.16 * S, S * 1.05, -1, a); }
      B.img('canal', X[0], Y, S, a); B.img('integ', X[1], Y, S, a); if (!v) B.img('recept', X[2], Y, S * .95, a); B.chaineSucres(['glc', 'glc', 'gal', 'fru'], X[1] - .2, Y + 2.5 * S, .28 * S, a, Math.PI / 2 + .3, t); B.chaineSucres(['glc', 'man', 'gal'], X[1] + .4, Y + 2.4 * S, .28 * S, a, Math.PI / 2 - .5, t + 1);
      const u = [0, 1, 2]; if (O > 0) for (const i of u) { const q = (t / 2.2 + i / 3) % 1; D.ball(VIOL, X[0], Y + L(3, -3, q) * S, .26 * S, O * bump(q, 0, 1) ** .4); } if (F > 0) { D.ball(VIOL, v ? -.9 : -2.6, Y + (2.1 + .5 * Math.abs(Math.sin(t * 2.5))) * S, .26 * S, F); B.croix(v ? -.2 : -1.7, Y + 2.2 * S, .28, F, 1); }
      const n = (k, txt, x, y, X_, Y_, bg) => B.nom(txt, x, y, X_, Y_, seg(t, M(k), M(k) + .4), { size: v ? .4 : .46, bg });
      n('bi', _('bicouche', 'bilayer'), v ? -3.6 : -9.4, Y - (v ? 3.4 : 2.9), v ? -4.9 : -8.9, Y - 1.36 * S, '#ffd9ce'); n('chol', _('cholestérol', 'cholesterol'), v ? -.4 : -2.6, Y - (v ? 4.5 : 2.9), v ? -.5 : -2.45, Y - 1.8 * .5 * S, '#ffe99a'); n('prot', _('protéine', 'protein'), v ? 2.6 : 2.6, Y - (v ? 3.4 : 2.9), X[1] + .1, Y - 2 * S, '#c9efd9'); n('suc', _('sucres', 'sugars'), v ? 4 : 5, Y + (v ? 4.4 : 3.4), X[1] + (v ? .9 : 1.1), Y + 3.2 * S, '#cfe0ff');
    }
  };
}

/* the drawing of the exercise "Name the parts" */
const PLANCHES = {
  plan: d => B.sur(d, () => {
    const S = .92, Y = -.6; B.milieux(Y + 1.5 * S, Y - 1.5 * S); B.bicouche(-9.6, 9.6, Y, 0, { s: S, trous: [[-4.9, -2.3], [1.55, 3.65]] }); B.img('canal', -3.6, Y, S); B.img('integ', 2.6, Y, S);
    B.cholesterol(-.7, Y + 1.16 * S, S * 1.1, 1); B.cholesterol(5.4, Y - 1.16 * S, S * 1.1, -1); B.chaineSucres(['glc', 'glc', 'gal', 'fru'], 2.5, Y + 2.5 * S, .27, 1, Math.PI / 2 + .55); B.img('periph', 6.6, Y - 2.4 * S, S * .75);
  })
};
