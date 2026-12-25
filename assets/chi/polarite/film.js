/* Polar bonds and polar molecules. The arrows come from St.dipole and St.fleche, the coloured clouds from St.carte (red = more electrons, blue = fewer) */
const PL = {
  MU: '#7a2fb8', SOMME: '#d6246e',
  M: { co2: St.modele('C', 'O', St.DIR[2], 1.25, 2), eau: St.modele('O', 'H', St.quatre(104.5, 2), 1.0), bf3: St.modele('B', 'F', St.DIR[3], 1.35), nh3: St.modele('N', 'H', St.quatre(107, 1), 1.05), ccl4: St.modele('C', 'Cl', St.DIR[4], 1.7), chcl3: St.modele('C', ['H', 'Cl', 'Cl', 'Cl'], St.DIR[4], [1.12, 1.7, 1.7, 1.7]), so2: St.modele('S', 'O', [[-.866, -.5, 0], [.866, -.5, 0]], 1.4, 2), sf6: St.modele('S', 'F', St.DIR[6], 1.5) },
  /* the sum of the arrows: a big pink arrow */
  somme(x0, y0, x1, y1, al, k = 1) { if (al < .01 || k < .05) return; St.dipole([x0, y0], [L(x0, x1, k), L(y0, y1, k)], al, this.SOMME, .20); },
  /* a small molecule without its shadow, turned by a (radians) in the plane */
  petite(M, x, y, z, a, al, o = {}) { return Ch.mol3(M, x, y, { z, rz: a, al, lettres: false, ombre: false, ...o }); },
  /* a charged plate */
  plaque(x, y, w, s, k, al) { D.plaque(x, y, w, .44, melange('#b9bfcd', s > 0 ? '#e2483a' : '#3f6cf0', k), al, .1); if (k > .05) for (let i = 0; i < Math.round(w / 1.15); i++) D.big(s > 0 ? '+' : '−', x + (i - (Math.round(w / 1.15) - 1) / 2) * 1.1, y, .5, al * k, { c: '#ffffff', note: false }); },
  /* a soap molecule: a charged head at (x, y), the tail goes along the angle a */
  savon(x, y, a, l, z, al, t = 0, i = 0) { if (al < .01) return; const n = 22, P = Array.from({ length: n + 1 }, (_, k) => { const s = k / n * l, h = .13 * z * Math.sin(k * 1.15 + i) + .10 * z * Math.sin(t * 1.4 + i * 2 + k * .3) * k / n; return [x + Math.cos(a) * s - Math.sin(a) * h, y + Math.sin(a) * s + Math.cos(a) * h]; }); D.ligne(P, '#c98a12', .20 * z, al); D.ligne(P, '#f3c65a', .11 * z, al); D.ball('#e2483a', x, y, .36 * z, al, '−', { tc: '#fff' }); },
  hasard2: (i, k) => { const a = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return a - Math.floor(a); }
};

function creerFilm({ at, SC, _, LG }) {
  const A = (n, L_) => Object.fromEntries(L_.map(([i, m]) => [m, at(n, i, m)])), dbt = (n, i = 0) => SC[n].beats[i].t0;
  const T0 = A(0, [[0, 'huile'], [0, 'separent'], [1, 'eau'], [1, 'pas'], [2, 'en'], [2, 'forme']]), T1 = A(1, [[0, 'hh'], [0, 'milieu'], [1, 'hcl'], [1, 'moins'], [1, 'plus'], [2, 'polaire'], [2, 'delta'], [3, 'nacl'], [3, 'ionique']]), T2 = A(2, [[0, 'fleche'], [0, 'croix'], [1, 'dipole'], [2, 'hi'], [2, 'grand']]), T3 = A(3, [[0, 'polaire'], [1, 'opposees'], [1, 'annulent'], [2, 'non']]),
    T4 = A(4, [[0, 'coudee'], [0, 'montent'], [1, 'additionnent'], [1, 'oxygene'], [1, 'hydrogenes'], [2, 'plaques'], [2, 'tournent'], [2, 'co']]), T5 = A(5, [[0, 'ccl'], [0, 'symetrique'], [1, 'hydrogene'], [1, 'polaire'], [2, 'libre'], [2, 'bf'], [2, 'nh']]), T6 = A(6, [[0, 'polaires'], [0, 'forme'], [0, 'annulent'], [1, 'so'], [1, 'oui'], [2, 'sf'], [2, 'contraire'], [2, 'non']]), T7 = A(7, [[0, 'attirent'], [0, 'ethanol'], [1, 'huile'], [1, 'cote'], [2, 'savon'], [2, 'queue'], [2, 'deux']]), TB = A('bilan', [[0, 'polaires'], [0, 'annulent'], [1, 'dissout'], [1, 'voisines']]);
  const nb = s => LG === 'en' ? s.replace(/,/g, '.') : s, POL = () => _('polaire', 'polar'), NON = () => _('non polaire', 'nonpolar');

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, b1 = dbt(0, 1), al = fen(t, s), vb = v ? fen(t, s, b1) : al, vm = v ? fen(t, b1) : al;
      if (vb > 0) {
        const x = v ? 0 : -7.4, h = v ? 7.4 : 6.6, y = v ? -3.9 : -3.5, k0 = seg(t, T0.huile - .4, T0.huile + .4), mel = bump(t, T0.huile + .7, T0.separent + .9), k = seg(t, T0.separent - .7, T0.separent + 1.0), agit = seg(t, T0.huile + .7, T0.huile + 1.2) * (1 - seg(t, T0.separent - 1.2, T0.separent - .8)), ep = .34 * k0 * (t < T0.huile + 1 ? 1 - seg(t, T0.huile + .7, T0.huile + 1.1) : k);
        Ch.verre('becher', x + .12 * Math.sin(t * 22) * agit, y, h, { niveau: .50 + .16 * k0, couleur: '#7cc0f2', surface: ep > .01 ? '#f7d873' : undefined, al: vb, dans: (P, w) => {
          if (ep > .01) { const p = P(-1, 1), q = P(1, 1 - ep), c = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; D.plaque(c[0], c[1], Math.abs(q[0] - p[0]) + .1, Math.abs(p[1] - q[1]), '#f3c23c', vb * .92, .12); }
          for (let i = 0; i < 34; i++) { const a0 = PL.hasard2(i, 1) * 1.8 - .9, b0 = PL.hasard2(i, 2) * .86 + .07, q = seg(k, .15 * PL.hasard2(i, 3), .6 + .4 * PL.hasard2(i, 3)), p = P(a0 + .05 * Math.sin(t * 3 + i) * (1 - q), L(b0 + .05 * Math.sin(t * 5 + i * 2) * agit, .84, q)), al_ = vb * (t > T0.huile + .6 ? seg(t, T0.huile + .7, T0.huile + 1.1) : 0) * (1 - seg(q, .8, 1)); D.ball('#f3c23c', p[0], p[1], (.13 + .16 * PL.hasard2(i, 4)) * (v ? 1 : .95), al_, ''); }
        } });
        const m = app(t, T0.separent + .6); lab(_('huile', 'oil'), x + (v ? 0 : 0), y + h * .575, vb * m, P_.or, .46); lab(_('eau', 'water'), x, y + h * .2, vb * m, P_.eau, .46);
      }
      if (vm > 0) {
        const xe = v ? -.1 : .2, ye = v ? 3.5 : .9, xh = v ? 0 : 7.3, yh = v ? -3.1 : .6, ze = v ? 1.75 : 1.95, zh = v ? .95 : .92, a = vm * app(t, T0.eau - .5), b = vm * app(t, T0.pas - 1.2), k = app(t, T0.eau), P = PL.petite(PL.M.eau, xe, ye, ze, 0, 0), H = Ch.mol3('hexane', xh, yh, { z: zh, ry: .35 * Math.sin(t * .5), rx: .25, al: 0 });
        St.carte(P, [-1, .85, .85], i => ze * (i ? .72 : 1.05), a * k * .95); Ch.mol3(PL.M.eau, xe, ye, { z: ze, al: a }); St.carte(H, H.map(() => 0), zh * .85, b * .8); Ch.mol3('hexane', xh, yh, { z: zh, ry: .35 * Math.sin(t * .5), rx: .25, al: b, lettres: false });
        Ch.delta(-1, xe + ze * .85, ye + ze * .45, a * k, .7); for (const q of [-1, 1]) Ch.delta(1, xe + q * ze * 1.35, ye - ze * .85, a * k, .7);
        D.big(_('eau', 'water'), xe, ye + ze * 1.15, .56, a, { w: 650, note: false }); D.big(_('huile (hexane)', 'oil (hexane)'), xh, yh + zh * 2.2, .56, b, { w: 650, note: false });
        const e = app(t, T0.en - .3), f = app(t, T0.forme - .3); D.big(nb('O 3,44   H 2,20'), xe, ye - ze * 1.55, .54, vm * e, { c: '#7a4fd6', note: false }); D.big(nb('C 2,55   H 2,20'), xh, yh - zh * 2.35, .54, vm * e, { c: '#7a4fd6', note: false }); lab(_('coudée', 'bent'), xe, ye - ze * 1.55 - (v ? .9 : 1.0), vm * f, P_.vert, .48);
      }
    },

    1(t) {
      const v = D.v, s = SC[1].t0, al = fen(t, s), b1 = dbt(1, 1), b3 = dbt(1, 3), a = [fen(t, s, b1), fen(t, b1, b3), fen(t, b3)], y = v ? 1.6 : 1.0, d = v ? 2.0 : 2.5, z = v ? 1.05 : 1.2;
      const paire = (x, y, q, al) => { for (const w of [-1, 1]) D.ball('E', x, y + w * .26 * z, .19 * z, al, ''); };
      if (a[0] > 0) { const x = [-d * .72, d * .72]; St.carte(x.map(q => ({ x: q, y })), [0, 0], 2.4 * z, a[0]); x.forEach(q => D.ball('H', q, y, .85 * z, a[0], 'H')); const k = app(t, T1.milieu); paire(0, y + .0, 0, a[0]); D.arrow(-.45, y - .95 * z, -1.5 * z, y - .95 * z, a[0] * k, INK, .08); D.arrow(.45, y - .95 * z, 1.5 * z, y - .95 * z, a[0] * k, INK, .08); D.big('2,20'.replace(',', LG === 'en' ? '.' : ','), x[0], y + 1.45 * z, .6, a[0], { c: '#7a4fd6', note: false }); D.big(nb('2,20'), x[1], y + 1.45 * z, .6, a[0], { c: '#7a4fd6', note: false }); }
      if (a[1] > 0) { const k = seg(t, T1.hcl - .1, T1.hcl + 1.1), x = [-d * .95, d * .72], m = [app(t, T1.moins - .2), app(t, T1.plus - .2)]; St.carte(x.map(q => ({ x: q, y })), [.75 * k, -.85 * k], i => z * (i ? L(2.6, 3.1, k) : L(2.4, 1.9, k)), a[1]); D.ball('H', x[0], y, .82 * z, a[1], 'H'); D.ball('Cl', x[1], y, 1.32 * z, a[1], 'Cl'); paire(L((x[0] + x[1]) / 2 - .3, x[1] - 1.62 * z, k), y, 0, a[1]); Ch.delta(1, x[0], y + 1.75 * z, a[1] * m[1], .95); Ch.delta(-1, x[1], y + 2.05 * z, a[1] * m[0], .95); D.big(nb('2,20'), x[0], y - 1.75 * z, .6, a[1], { c: '#7a4fd6', note: false }); D.big(nb('3,16'), x[1], y - 2.0 * z, .6, a[1], { c: '#7a4fd6', note: false }); lab(_('liaison polaire', 'polar bond'), v ? 0 : 7.2, v ? y - 3.35 : y, a[1] * app(t, T1.polaire), P_.violet, .52); }
      if (a[2] > 0) { const k = seg(t, T1.nacl, T1.nacl + 1.3), x = [-d * 1.1, d * .8], i = app(t, T1.nacl + 1.1); St.carte(x.map(q => ({ x: q, y })), [k, -k], q => z * (q ? 3.0 : 1.7), a[2]); D.ball('Na', x[0], y, L(1.35, 1.0, k) * z, a[2], 'Na'); D.ball('Cl', x[1], y, L(1.25, 1.5, k) * z, a[2], 'Cl'); const p = [L(x[0] + 1.5 * z, x[1] - 1.75 * z, k), y + .9 * Math.sin(Math.PI * k)]; D.ball('E', p[0], p[1], .19 * z, a[2], ''); D.ball('E', x[1] - 1.75 * z, y - .5 * z, .19 * z, a[2], ''); Ch.charge(1, x[0] + .95 * z, y + 1.05 * z, a[2] * i, .32); Ch.charge(-1, x[1] + 1.3 * z, y + 1.3 * z, a[2] * i, .32); D.big(nb('0,93'), x[0], y - 1.95 * z, .6, a[2], { c: '#7a4fd6', note: false }); D.big(nb('3,16'), x[1], y - 2.0 * z, .6, a[2], { c: '#7a4fd6', note: false }); lab(_('liaison ionique', 'ionic bond'), v ? 0 : 7.4, v ? y - 3.35 : y, a[2] * app(t, T1.ionique), P_.or, .52); }
      /* the scale of the differences */
      const w = v ? 9.2 : 17, x0 = -w / 2, X = e => x0 + e / 3.2 * w, yy = v ? -3.7 : -3.0, g = D.g, q = g.createLinearGradient(D.X(x0), 0, D.X(-x0), 0); [[0, '#cfd5e2'], [.16, '#cfd5e2'], [.35, '#b99af0'], [.52, '#a37ae8'], [.75, '#f0b04a'], [1, '#f0a02a']].forEach(([a, c]) => q.addColorStop(a, c)); g.globalAlpha = al; g.fillStyle = q; D.rr(D.X(x0), D.Y(yy + .16), w * D.u, .32 * D.u, .16 * D.u); g.fill(); g.globalAlpha = 1;
      const e = L(L(0, .96, seg(t, b1, b1 + .9)), 2.23, seg(t, b3 + .2, b3 + 1.2)), T = v ? .42 : .48; D.ball('#ffffff', X(e), yy, .36, al, ''); D.ball_([X(e), yy], .2, '#7a4fd6', al); D.big(nb((t < b1 + .5 ? '0' : t < b3 + .7 ? '0,96' : '2,23')), X(e), yy + .78, .6, al, { c: '#7a4fd6', note: false });
      D.big(NON(), X(.22) + (v ? .55 : 0), yy - .72, T, al, { w: 600, note: false }); D.big(POL(), X(1.2), yy - .72, T, al * app(t, b1), { w: 600, note: false }); D.big(_('ionique', 'ionic'), X(2.7), yy - .72, T, al * app(t, b3), { w: 600, note: false });
    },

    2(t) {
      const v = D.v, s = SC[2].t0, b2 = dbt(2, 2), a = fen(t, s, b2), b = fen(t, b2);
      if (a > 0) { const y = v ? -.6 : -.8, d = v ? 2.3 : 2.9, z = v ? 1.05 : 1.2, x = [-d, d * .8], k = seg(t, T2.fleche - .5, T2.fleche + .5), cr = app(t, T2.croix - .2) * (1 - app(t, T2.dipole - .4)); St.carte(x.map(q => ({ x: q, y })), [.75, -.85], i => z * (i ? 3.1 : 1.9), a * .9); Ch.liaison([x[0], y], [x[1], y], 1, a, .34 * z); D.ball('H', x[0], y, .85 * z, a, 'H'); D.ball('Cl', x[1], y, 1.35 * z, a, 'Cl'); const Y = y + (v ? 2.8 : 3.0), q = L(x[0] - .3, x[1] + .9, k); if (cr > 0) D.ball_([x[0] - .1, Y], .62, GOLD, a * cr * .55); if (k > .1) St.dipole([x[0] - .3, Y], [q, Y], a, PL.MU, .20); Ch.delta(1, x[0] - (v ? 0 : 0), y - 1.7 * z, a, .85); Ch.delta(-1, x[1], y - 2.1 * z, a, .85); lab(_('dipôle', 'dipole'), (x[0] + x[1]) / 2 + .3, Y + (v ? 1.15 : 1.05) - (v ? 0 : .05), a * app(t, T2.dipole), P_.violet, .56); }
      if (b > 0) [['I', 'HI', .45, .66, 2.66], ['Br', 'HBr', .83, .61, 2.96], ['Cl', 'HCl', 1.09, .56, 3.16], ['F', 'HF', 1.83, .42, 3.98]].forEach(([e, f, m, r, en], i) => { const dt = (T2.grand - T2.hi) / 3.4, q = b * app(t, T2.hi - .6 + i * dt), y = v ? 4.2 - i * 2.55 : 2.6 - i * 1.95, x = v ? -3.6 : -5.6, z = v ? 1.05 : 1.15, k = seg(t, T2.hi - .1 + i * dt, T2.hi + .8 + i * dt), xa = v ? -.7 : -1.2, lg = m * (v ? 1.75 : 3.2); if (q < .01) return; Ch.liaison([x - .75 * z, y], [x + .75 * z, y], 1, q, .2 * z); D.ball('H', x - .85 * z, y, .38 * z, q, 'H'); D.ball(e, x + .72 * z, y, r * z * 1.12, q, e); St.dipole([xa, y], [xa + Math.max(.4, lg * k), y], q, PL.MU, .15); D.big(nb(String(m.toFixed(2)).replace('.', ',')) + ' D', xa + lg + (v ? 1.15 : 1.5), y, v ? .56 : .64, q * seg(k, .7, 1), { note: false }); if (!v) D.big(nb(String((en - 2.20).toFixed(2)).replace('.', ',')), -9.0, y, .56, q, { c: '#7a4fd6', note: false }); });
      if (b > 0 && !v) D.big(_('différence', 'difference'), -9.0, 3.65, .46, b * app(t, T2.hi - .4), { c: '#7a4fd6', note: false });
    },

    3(t) {
      const v = D.v, s = SC[3].t0, al = fen(t, s), z = v ? 2.55 : 3.6, y = v ? 1.2 : 1.0, M = PL.M.co2, P = Ch.mol3(M, 0, y, { z, al: 0 }), k = seg(t, T3.polaire - .6, T3.polaire + .5), o = seg(t, T3.opposees - .4, T3.opposees + .4), an = seg(t, T3.annulent - .5, T3.annulent + .6), l = 1.25 * z;
      St.carte(P, [.9 * k, -.8 * k, -.8 * k], i => z * (i ? .92 : .8), al * .9); Ch.mol3(M, 0, y, { z, al }); Ch.delta(1, 0, y + z * .72, al * k, .8); for (const q of [-1, 1]) Ch.delta(-1, q * l, y + z * .72, al * k, .8);
      /* the arrows leave the bonds, then come together and vanish */
      const Y = L(y - z * .02, y - z * .98, o), rl = l * L(.62, .98, o), f = al * (1 - seg(an, .75, 1)); for (const q of [-1, 1]) { const a = L(q * l * .24, q * l * .06, o), e = L(q * rl * 1.2, q * l * 1.0, o), c = 1 - an; if (k > .05) St.dipole([a * 1, Y], [a + (e - a) * k * Math.max(.12, c), Y], f, PL.MU, .16); }
      D.big('0', 0, Y - .05, 1.1, al * seg(an, .8, 1), { c: PL.SOMME, note: false }); lab(_('molécule non polaire', 'nonpolar molecule'), 0, Y - (v ? 1.9 : 1.55), al * app(t, T3.non), P_.vert, .56);
    },

    4(t) {
      const v = D.v, s = SC[4].t0, b2 = dbt(4, 2), a = fen(t, s, b2), b = fen(t, b2);
      if (a > 0) {
        const z = v ? 3.1 : 3.4, y = v ? .9 : 1.0, M = PL.M.eau, P = Ch.mol3(M, 0, y, { z, al: 0 }), k = seg(t, T4.montent - .6, T4.montent + .5), q = seg(t, T4.additionnent - .4, T4.additionnent + .6), o = app(t, T4.oxygene - .2), h = app(t, T4.hydrogenes - .2);
        St.carte(P, [-o, h * .9, h * .9], i => z * (i ? .72 : 1.0), a * Math.max(o, h) * .95); Ch.mol3(M, 0, y, { z, al: a }); St.fleche(P, 1, 0, a * (1 - .55 * q), k, PL.MU, .13); St.fleche(P, 2, 0, a * (1 - .55 * q), k, PL.MU, .13); PL.somme(0, y - z * .98, 0, y - z * .22, a, q);
        Ch.delta(-1, z * .62, y + z * .42, a * o, .95); for (const w of [-1, 1]) Ch.delta(1, w * z * 1.18, y - z * .72, a * h, .95); lab(_('coudée', 'bent'), v ? -2.4 : -6.4, v ? -4.0 : 1.2, a * app(t, T4.coudee), P_.gris, .52); lab(POL(), v ? 2.4 : 6.6, v ? -4.0 : 1.2, a * app(t, T4.hydrogenes + .3), P_.rose, .56);
      }
      if (b > 0) {
        const on = seg(t, T4.plaques - .4, T4.plaques + .3), k = seg(t, T4.tournent - .5, T4.tournent + 1.0), W = v ? 10.2 : 9.4, G = v ? [[0, 2.85], [0, -2.85]] : [[-5.4, .3], [5.4, .3]], h = v ? 4.1 : 5.4, z = v ? .82 : .9, NX = 4, NY = v ? 2 : 3;
        G.forEach(([X, Y], g) => { PL.plaque(X, Y + h / 2 + .2, W, 1, on, b); PL.plaque(X, Y - h / 2 - .2, W, -1, on, b); for (let i = 0; i < NX * NY; i++) { const c = i % NX, r = Math.floor(i / NX), x = X + (c - (NX - 1) / 2) * W / NX * .98 + .2 * Math.sin(t * .7 + i * 2), y = Y + (r - (NY - 1) / 2) * h / NY * .92 + .15 * Math.cos(t * .8 + i), a0 = (PL.hasard2(i + g * 20, 5) * 2 - 1) * 3.0 + .35 * Math.sin(t * .9 + i * 1.7), al_ = .16 * Math.sin(t * 2.6 + i * 2.1); if (g === 0) { const P = PL.petite(PL.M.eau, x, y, z, 0, 0, { rz: L(a0, al_, k) }); St.carte(P, [-.9, .8, .8], j => z * (j ? .55 : .75), b * .7); PL.petite(PL.M.eau, x, y, z, L(a0, al_, k), b); } else PL.petite(PL.M.co2, x, y, z * .72, a0, b); }
          const n = g ? 'CO₂' : 'H₂O'; if (v) lab(n, X, Y + h / 2 + .2, b, '#ffffff', .42); else D.big(n, X, -3.55, .6, b, { note: false }); });
      }
    },

    5(t) {
      const v = D.v, s = SC[5].t0, b2 = dbt(5, 2), a = fen(t, s, b2), b = fen(t, b2), ry = .45 + .35 * Math.sin(t * .5), rx = .20;
      if (a > 0) {
        const z = v ? 1.75 : 1.75, y = v ? .3 : .1, sw = seg(t, T5.hydrogene - .5, T5.hydrogene + .5), M = St.modele('C', ['H', 'Cl', 'Cl', 'Cl'], St.DIR[4], [L(1.7, 1.12, sw), 1.7, 1.7, 1.7]), M0 = PL.M.ccl4, o = { z, ry, rx }, P = Ch.mol3(sw < .5 ? M0 : M, 0, y, { ...o, al: a }), k = seg(t, T5.ccl + .2, T5.ccl + 1.2), sy = app(t, T5.symetrique) * (1 - app(t, T5.hydrogene - .6)), sm = seg(t, T5.polaire - .7, T5.polaire + .2);
        for (const i of [1, 2, 3, 4]) if (i > 1 || sw < .3) St.fleche(P, 0, i, a * (1 - .6 * sm), k, PL.MU, .12); if (sw > .7) St.fleche(P, 1, 0, a * (1 - .6 * sm), seg(sw, .7, 1), PL.MU, .12); PL.somme(v ? -4.3 : -5.6, y + 1.9, v ? -4.3 : -5.6, y - 1.9, a, sm);
        D.big(sw < .5 ? 'CCl₄' : 'CHCl₃', v ? -3.6 : -9, v ? 4.8 : 3.2, .8, a * Math.abs(sw * 2 - 1), { note: false }); lab(NON(), v ? 0 : 7.4, v ? -4.6 : .1, a * sy, P_.vert, .56); lab(POL(), v ? 0 : 7.4, v ? -4.6 : .1, a * app(t, T5.polaire), P_.rose, .56); D.big(nb('1,04 D'), v ? 3.6 : -7.4, v ? 4.8 : .1, .6, a * sm, { c: PL.SOMME, note: false });
      }
      if (b > 0) {
        const z = v ? 1.6 : 1.9, G = v ? [[0, 2.7], [0, -2.9]] : [[-5.8, .4], [5.6, .4]], kb = app(t, T5.bf - .6), kn = app(t, T5.nh - .8), l = app(t, T5.libre - .2);
        { const [X, Y] = G[0], o = { z, ry: 0, rx: -.35 + .12 * Math.sin(t * .6) }, q = b, P = Ch.mol3(PL.M.bf3, X, Y - (v ? .3 : .2), { ...o, al: q }); for (const i of [1, 2, 3]) St.fleche(P, 0, i, q, kb, PL.MU, .12); D.big('BF₃', X - (v ? 4.3 : 3.6), Y + 2.2, .72, q, { note: false }); lab(NON(), X + (v ? 3.7 : 0), v ? Y + 1.6 : -3.4, b * app(t, T5.bf + .3), P_.vert, v ? .46 : .54); }
        { const [X, Y] = G[1], o = { z, ry: .35 + .15 * Math.sin(t * .6), rx: .16 }, q = b, yy = Y - (v ? .2 : .1), P = Ch.mol3(PL.M.nh3, X, yy, { ...o, al: 0 }); St.espace(PL.M.nh3, X, yy, { ...o, al: q, libres: [[0, 1]], lob: .45 + .55 * l * (1 - .5 * kn), l: 1.25 }); for (const i of [1, 2, 3]) St.fleche(P, i, 0, q * (1 - .4 * kn), app(t, T5.libre), PL.MU, .11); PL.somme(X + (v ? 2.8 : 3.1), yy - 1.2, X + (v ? 2.8 : 3.1), yy + 1.5, q, kn); D.big('NH₃', X - (v ? 4.3 : 3.6), Y + 2.2, .72, q, { note: false }); lab(POL(), v ? X - 3.9 : X, v ? Y - .4 : -3.4, b * app(t, T5.nh + .1), P_.rose, v ? .46 : .54); }
      }
    },

    6(t) {
      const v = D.v, s = SC[6].t0, al = fen(t, s), Y = v ? [-.3, -1.9, -3.5, -5.0] : [.3, -.95, -2.2, -3.45], xq = v ? -5.2 : -10.2, X = v ? [1.2, 4.05] : [3.2, 8.2], ym = v ? 3.0 : 2.6, z = v ? .92 : .95, sz = v ? .46 : .6;
      const Q = [[_('Liaisons polaires?', 'Polar bonds?'), T6.polaires], [_('Forme?', 'Shape?'), T6.forme], [_('Annulation?', 'Do they cancel?'), T6.annulent]]; Q.forEach(([q, m], i) => { const a = al * app(t, m - .4); D.big((i + 1) + '.', xq, Y[i], sz, a, { al: 'left', c: '#7a4fd6', note: false }); D.big(q, xq + (v ? .62 : .95), Y[i], sz * (v ? .92 : 1), a, { al: 'left', w: 650, note: false }); }); if (!v) Q.forEach((_q, i) => D.ligne([[xq, Y[i] - .62], [10.2, Y[i] - .62]], '#cfd5e2', .04, al * app(t, T6.annulent))); else Q.forEach((_q, i) => D.ligne([[xq, Y[i] - .8], [5.3, Y[i] - .8]], '#cfd5e2', .04, al * app(t, T6.annulent)));
      const R = [['so2', 'SO₂', dbt(6, 1), T6.oui, [_('oui', 'yes'), _('coudée', 'bent'), _('non', 'no')], POL(), P_.rose], ['sf6', 'SF₆', dbt(6, 2), T6.non, [_('oui', 'yes'), _('octa-|édrique', 'octa-|hedral'), _('oui', 'yes')], NON(), P_.vert]];
      R.forEach(([m, f, d, fin_, rep, mot, c], g) => { const a = al * app(t, d); if (a < .01) return; const o = { z: g ? (v ? .56 : .76) : (v ? .72 : 1.06), ry: g ? .45 : .2 * Math.sin(t * .6), rx: g ? .22 : 0 }, P = Ch.mol3(PL.M[m], X[g], ym + (g ? 0 : .3), { ...o, al: a, lettres: v ? false : undefined }), k = seg(t, d + .3, d + 1.1); const n = fin_ - d; if (g) for (let i = 1; i < 7; i++) St.fleche(P, 0, i, a, k, PL.MU, .08); else for (const i of [1, 2]) St.fleche(P, 0, i, a, k, PL.MU, .10); if (!g) PL.somme(X[g], ym - .1 * z, X[g], ym - 1.45 * z, a, seg(t, fin_ - .8, fin_)); D.big(f, X[g] - (v ? .1 : 2.0), v ? ym + 2.1 : ym + 1.1, v ? .54 : .62, a, { note: false }); rep.forEach((r, i) => D.big(v || i !== 1 ? r : r.replace('-|', ''), X[g], Y[i], sz * .95, a * app(t, d + n * (i + .5) / 3.4), { w: 650, note: false })); lab(mot, X[g], Y[3], a * app(t, fin_ - .1), c, v ? .44 : .52); });
    },

    7(t) {
      const v = D.v, s = SC[7].t0, b1 = dbt(7, 1), b2 = dbt(7, 2), a = fen(t, s, b1), b = fen(t, b1, b2), c = fen(t, b2), W = v ? 10.4 : 21, H = v ? 10.4 : 7.6, zz = v ? .60 : .66;
      const eau = (x, y, i, al, aa) => { const P = PL.petite(PL.M.eau, x, y, zz, 0, 0, { rz: aa }); PL.petite(PL.M.eau, x, y, zz, aa, al); return P; };
      /* places on a loose grid: n molecules in a box */
      const pl = (i, n, nx, ny, w, h, x0, y0, g) => { const k = Math.floor(i * nx * ny / n), cx = k % nx, cy = Math.floor(k / nx); return [x0 + (cx - (nx - 1) / 2 + (cy % 2 ? .22 : -.22)) * w / nx + .22 * Math.sin(t * .8 + i * 2.3 + g), y0 + (cy - (ny - 1) / 2) * h / ny + .2 * Math.cos(t * .7 + i * 1.7 + g)]; };
      if (a > 0) {
        Ch.boite(0, 0, W, H, a); const m = seg(t, T7.ethanol - .9, T7.ethanol + 1.2), nE = 12, nA = 8, G = [0, 2, 3, 5, 6, 8, 10, 11, 13, 14, 16, 18], G2 = [1, 4, 7, 9, 12, 15, 17, 19], nx = v ? 4 : 5, ny = v ? 5 : 4; const pt = T7.attirent; let Q = [];
        for (let i = 0; i < nE; i++) { const p = v ? pl(i, nE, 4, 3, W - .9, H * .52, 0, H * .22, 1) : pl(i, nE, 3, 4, W * .52, H - .8, -W * .23, 0, 1), q = pl(G[i], 20, nx, ny, W - .9, H - .8, 0, 0, 3), x = L(p[0], q[0], m), y = L(p[1], q[1], m); Q.push(eau(x, y, i, a, .5 * Math.sin(t * .6 + i * 2) + i * 1.3)); }
        for (let i = 0; i < nA; i++) { const p = v ? pl(i, nA, 4, 2, W - .9, H * .36, 0, -H * .30, 2) : pl(i, nA, 2, 4, W * .40, H - .8, W * .28, 0, 2), q = pl(G2[i], 20, nx, ny, W - .9, H - .8, 0, 0, 3), x = L(p[0], q[0], m), y = L(p[1], q[1], m); PL.petite('ethanol', x, y, zz * .92, .4 * Math.sin(t * .5 + i * 3) + i * .9, a, { rx: .3 }); }
        const k = app(t, pt - .2) * (1 - seg(m, 0, .3)); if (k > 0) Q.forEach((P, i) => { for (const h of [1, 2]) { let m_ = [2.9]; Q.forEach((R, j) => { const d = j === i ? 9 : Math.hypot(P[h].x - R[0].x, P[h].y - R[0].y); if (d < m_[0] && d < Math.hypot(P[0].x - R[0].x, P[0].y - R[0].y) - .42) m_ = [d, R[0]]; }); if (m_[1]) St.attrait([P[h].x, P[h].y], [m_[1].x, m_[1].y], a * k); } });
        lab(_('eau', 'water'), v ? 0 : -W * .23, v ? H / 2 - .1 : H / 2 + .02, a * (1 - m), P_.eau, .48); lab(_('éthanol', 'ethanol'), v ? 0 : W * .28, v ? -H / 2 + .1 : H / 2 + .02, a * (1 - m), P_.rose, .48);
      }
      if (b > 0) {
        Ch.boite(0, 0, W, H, b); const k = seg(t, T7.cote - 1.6, T7.cote + .5), nE = v ? 16 : 18, nH = v ? 5 : 6, hE = v ? H * .60 : H * .56, sep = v ? .9 : .9; D.plaque(0, H / 2 - H * .20, W - .3, H * .36, '#f8e2a0', b * .6 * k, .2);
        const hm = v ? [[-2.3, 4.0], [2.4, 3.2], [-2.0, 2.3], [2.6, 4.6], [0, 1.6]] : [[-7.4, 2.8], [-2.4, 2.9], [2.6, 2.7], [7.3, 2.9], [-5, 1.5], [5, 1.5]], h0 = v ? [[-2.2, 3.4], [2.3, .8], [-2.2, -1.6], [2.2, -3.6], [2.0, 3.6]] : [[-7.3, 1.8], [-3.5, -1.9], [.6, 1.7], [4.4, -1.8], [7.6, 1.5], [-7.8, -2.2]];
        for (let i = 0; i < nE; i++) { const q = v ? pl(i, nE, 4, 4, W - .8, hE, 0, -H * .5 + hE / 2 + .3, 5) : pl(i, nE, 6, 3, W - .9, hE, 0, -H * .5 + hE / 2 + .2, 5), p = pl(i, nE, v ? 4 : 6, v ? 4 : 3, W - .9, H - .8, 0, 0, 6); eau(L(p[0], q[0], k), L(p[1], q[1], k), i, b, .5 * Math.sin(t * .6 + i * 2) + i * 1.3); }
        hm.forEach((q, i) => { const p = h0[i]; PL.petite('hexane', L(p[0], q[0], k) + .15 * Math.sin(t * .6 + i), L(p[1], q[1], k), zz * .72, .25 * Math.sin(t * .4 + i * 2) + (1 - k) * (i - 2), b, { rx: .35 }); }); lab(_('huile', 'oil'), v ? -3.9 : -W / 2 + 1.4, H / 2 - .1, b * app(t, T7.cote), P_.or, .48); lab(_('eau', 'water'), v ? -3.9 : -W / 2 + 1.4, -H / 2 + .1, b * app(t, T7.cote), P_.eau, .48);
      }
      if (c > 0) {
        const k = seg(t, T7.deux - .8, T7.deux + 1.1), u = c * (1 - seg(k, 0, .35)), m = c * seg(k, .25, .7);
        if (u > 0) { const l = v ? 5.6 : 9, x = v ? -2.8 : -4.6, z = v ? 1.7 : 2.0; PL.savon(x, .3, 0, l, z, u, t, 1); lab(_('tête chargée', 'charged head'), x + (v ? .3 : -.2), v ? 2.2 : 2.3, u * app(t, T7.savon + .4), P_.eau, .5); lab(_('queue non polaire', 'nonpolar tail'), x + l * (v ? .62 : .58), v ? -1.3 : -1.4, u * app(t, T7.queue - .7), P_.or, .5); }
        if (m > 0) { const R = v ? 2.2 : 2.05, n = 18; D.ball('#f3c23c', 0, 0, R, m, ''); for (let i = 0; i < n; i++) { const w = i / n * 2 * Math.PI + .05 * Math.sin(t + i), d = L(1.5, 1, seg(k, .4, 1)), r = (R + 1.05) * d; PL.savon(r * Math.cos(w), r * Math.sin(w), w + Math.PI, 1.75, v ? .78 : .82, m, t, i); } D.big(_('gras', 'grease'), 0, 0, .56, m, { c: '#6b4a00', note: false });
          const E = v ? [[-4.3, 4.3], [0, 4.7], [4.3, 4.2], [-4.6, 0], [4.6, .3], [-4.2, -4.3], [.2, -4.7], [4.2, -4.4]] : [[-9.5, 2.6], [-6, 1.2], [-9, -.6], [-5.6, -2.4], [-9.4, -3], [5.6, 2.7], [9.2, 1.9], [6.2, -.2], [9.6, -1.7], [5.8, -3]]; E.forEach(([x, y], i) => eau(x + .2 * Math.sin(t * .7 + i), y + .15 * Math.cos(t * .8 + i), i, m, Math.atan2(y, x) + Math.PI + Math.PI / 2 + .2 * Math.sin(t + i))); }
      }
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, b1 = dbt('bilan', 1), a = fen(t, s, b1), b = fen(t, b1);
      if (a > 0) { const G = v ? [[0, 3.0], [0, -2.3]] : [[-5.9, .5], [5.9, .7]], z = v ? 1.75 : 2.1, k = seg(t, TB.polaires - .5, TB.polaires + .4), m = seg(t, TB.annulent - .5, TB.annulent + .4);
        { const [x, y] = G[0], P = Ch.mol3(PL.M.co2, x, y, { z, al: a }); for (const i of [1, 2]) St.fleche(P, 0, i, a, k, PL.MU, .12); D.big('0', x, y - 1.55, .9, a * m, { c: PL.SOMME, note: false }); lab(NON(), x + (v ? 3.2 : 0), v ? y - 1.6 : -3.0, a * app(t, TB.annulent + .1), P_.vert, v ? .46 : .54); }
        { const [x, y] = G[1], P = Ch.mol3(PL.M.eau, x, y, { z: z * 1.15, al: a }); for (const i of [1, 2]) St.fleche(P, i, 0, a * (1 - .5 * m), k, PL.MU, .12); PL.somme(x, y - z * 1.12, x, y - z * .22, a, m); lab(POL(), x + (v ? 3.4 : 0), v ? y - 1.6 : -3.0, a * app(t, TB.annulent + .1), P_.rose, v ? .46 : .54); } }
      if (b > 0) {
        /* one water molecule held by its neighbours */
        const z = v ? 1.25 : 1.35, k = app(t, TB.voisines - .5), C = [0, v ? .3 : .2], N = [[-1, 1, -2.35], [1, 1, 2.35], [-1, -1, -.55], [1, -1, .55]], P0 = Ch.mol3(PL.M.eau, ...C, { z, al: 0 }), dx = v ? 2.9 : 4.3, dy = v ? 3.2 : 2.35; const R = N.map(([sx, sy, w], i) => { const x = C[0] + sx * dx, y = C[1] + sy * dy; return PL.petite(PL.M.eau, x, y, z, 0, 0, { rz: i < 2 ? sx * -.95 : sx * .35 }); });
        N.forEach(([sx, sy], i) => { const j = i < 2 ? (sx < 0 ? 2 : 1) : null, q = R[i]; const [p, r] = i < 2 ? [P0[0], q[j]] : [P0[sx < 0 ? 1 : 2], q[0]]; St.attrait([p.x, p.y], [r.x, r.y], b * k, '#c9187a', .11); }); N.forEach(([sx, sy], i) => { const x = C[0] + sx * dx, y = C[1] + sy * dy; St.carte(R[i], [-.9, .8, .8], j => z * (j ? .55 : .8), b * .7); Ch.mol3(PL.M.eau, x, y, { z, al: b, rz: i < 2 ? sx * -.95 : sx * .35, ombre: false }); }); St.carte(P0, [-.9, .8, .8], j => z * (j ? .55 : .8), b * .7); Ch.mol3(PL.M.eau, ...C, { z, al: b, ombre: false });
      }
    }
  };
}
const PLANCHES = {};
