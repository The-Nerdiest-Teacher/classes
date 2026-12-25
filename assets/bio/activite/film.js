B.images('allo0', 'allo1', 'allo2', 'allo3', 'e2', 'e4', 'e4', 'glc', 'patate', 'gelee', 'flaque', 'ananas', 'conserve', 'estomac', 'intestin');

function creerFilm({ at, SC, _, LG }) {
  const T = {
    frais: at(0, 0, 'frais'), liq: at(0, 0, 'liquide'), coupe: at(0, 1, 'coupe'), cons: at(0, 2, 'conserve'), prend: at(0, 2, 'prend'),
    cata: at(1, 0, 'cata'), gaz: at(1, 0, 'gaz'), note: at(1, 1, 'note'), pente: at(1, 2, 'pente'), plat: at(1, 3, 'plat'),
    peu: at(2, 0, 'peu'), plus: at(2, 1, 'plus'), monte: at(2, 1, 'monte'), occup: at(2, 2, 'occup'), max: at(2, 2, 'max'),
    deux: at(3, 0, 'deux'), vite: at(3, 1, 'vite'), droite: at(3, 2, 'droite'),
    froid: at(4, 0, 'froid'), chaud: at(4, 1, 'vite'), opt: at(4, 1, 'opt'), denat: at(4, 2, 'denat'), perdu: at(4, 3, 'perdu'), tombe: at(4, 3, 'tombe'),
    pep: at(5, 1, 'pep'), acide: at(5, 1, 'acide'), tr: at(5, 2, 'try'), huit: at(5, 2, 'huit'), charges: at(5, 3, 'charges'), forme: at(5, 3, 'forme'),
    cons6: at(6, 0, 'conserve'), den6: at(6, 1, 'denat'), pr6: at(6, 1, 'prend'), degel: at(6, 2, 'degel'), coupe6: at(6, 2, 'coupe')
  };
  const subs = _('quantité de substrat', 'amount of substrate'), vit = _('vitesse', 'rate');
  /* a protein that unfolds: k = 0 the enzyme with its hollow, 1 a loose chain */
  const VERT = ['#17653f', '#35b27a', '#a9e6c6'];
  const chaine = (x, y, z, k, al, t) => {
    if (al < .01) return; const p = [], n = 60;
    for (let i = 0; i <= n; i++) { const f = i / n, a = f * 21 + .6, r = 1.7 * Math.sqrt(.15 + .85 * Math.abs(Math.sin(f * 5.2))), A = [r * 1.25 * Math.cos(a), r * .85 * Math.sin(a) - .5], C = [-3.3 + 6.6 * f + .95 * Math.sin(f * 25 + t * .25), -.35 + (.75 + .4 * Math.sin(f * 7 + t * .3)) * Math.cos(f * 25 + t * .25) + .5 * Math.sin(f * 5)]; p.push([x + z * L(A[0], C[0], k), y + z * L(A[1], C[1], k)]); }
    B.cordon(B.courbe(p, 4), VERT, .42 * z, al);
  };
  const enzyme = (k, x, y, z, al, t) => { D.pic('ombre', x + .3 * z, y - 1.4 * z, 7.6 * z, al * .26); const a = 1 - seg(k, .25, .55); B.serie('allo', cl(k * 3), x, y, z, al * a); chaine(x, y, z, seg(k, .4, 1), al * seg(k, .2, .45), t); };
  /* a small enzyme at work: u from 0 to 1 is one turn. The substrate comes, is cut in two, the products leave */
  const petite = (n, x, y, z, al, u) => {
    D.pic('ombre', x + .1, y - .7 * z, 4 * z, al * .26); B.img(n, x, y, z, al); if (u < 0 || al < .5) return;
    if (u < .5) { const k = seg(u, 0, .3); B.sucre('glc', x + (1 - k) * .5, y + L(2.1, .82, k) * z, .42 * z, seg(u, 0, .1)); }
    else { const k = seg(u, .55, 1); for (const s of [-1, 1]) B.bille('#c9187a', x + s * (.25 + 1.3 * k) * z, y + (.9 + 1.3 * k) * z, .22 * z, 1 - seg(k, .6, 1)); }
  };
  const Vs = q => 1.16 * q / (.16 + q);                          // rate against substrate, 0 to 1
  const Vt = c => 2 ** ((c - 37) / 10) / (1 + Math.exp((c - 41) / 2.2)) / .87;   // rate against temperature in °C
  const bosse = (m, w) => p => Math.exp(-(((p - m) / w) ** 2));

  const thermo = (...a) => B.thermo(...a), flocon = (...a) => B.flocon(...a);
  const flamme = (x, y, r, t, al) => { const f = 1 + .08 * Math.sin(t * 9 + x); B.goutte(x, y, r * f, '#f2702a', al); B.goutte(x, y - r * .25, r * .6 * f, '#ffc531', al); };

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, a = seg(t, s, s + .7), b1 = SC[0].beats[1].t0, b2 = SC[0].beats[2].t0, c = seg(t, b2 - .1, b2 + .7), z = v ? 1 : 1.25;
      const d = seg(t, b1 - .2, b1 + .5), X = v ? 0 : L(L(0, -3.4, d), -5, c), Y = v ? L(L(-.5, -1.6, d), 3.5, c) : .3, Z = v ? L(L(1.35, 1.1, d), .95, c) : 1.3, fond = seg(t, T.frais + .7, T.liq + .5);
      B.img('gelee', X, Y, Z, a * (1 - seg(fond, .25, .8))); B.img('flaque', X, Y, Z, seg(fond, .1, .6));
      const k = seg(t, T.frais - .4, T.frais + .8); B.img('ananas', X + L(-4, -.7, k) * Z * .7, Y + L(3, .55 - 1.35 * fond, k) * Z, .52 * Z, k, .3 * (1 - k));
      // scissors: small enzymes that cut the chains of the gelatin
      const e = vu(t, b1, b2 + .1, .5); if (e > 0) {
        const U = v ? 0 : 6.2, W = v ? 3.3 : .3, r = v ? 2 : 3; B.plaque(U, W, v ? 10 : 7.8, v ? 4.1 : 6.2, e, 'rgba(255,255,255,.8)', .5);
        for (let i = 0; i < 3; i++) { const y = W + (i - 1) * r * .62, cut = seg(t, T.coupe - .2 + i * .45, T.coupe + .3 + i * .45), g = .5 * cut, p = q => B.courbe(Array.from({ length: 8 }, (_x, j) => [q * (g + .1 + j * (v ? .55 : .43)) + U, y + .18 * Math.sin(j * 1.9 + i + t)]), 5); for (const q of [-1, 1]) B.cordon(p(q), ['#8c1c3a', '#e2557a', '#ffc2d0'], .26, e); D.land(U, y, (t - T.coupe - i * .45) / .7, GOLD, .7); B.img('e4', U + .1, y + L(v ? .8 : 1.5, v ? .2 : .28, seg(t, b1 + .4 + i * .3, T.coupe + i * .45)), v ? .26 : .42, e, Math.PI); }
        D.pill('enzyme', U + (v ? 3.4 : 2.4), W + (v ? 2.1 : 3.2), { al: e, size: .42, bg: '#14877c', fg: '#fff' });
      }
      D.pill(_('ananas frais', 'fresh pineapple'), X, Y - 2.75 * Z * (v ? 1.1 : 1), { al: k, size: .46, bg: '#ffe08a' });
      const X2 = v ? 0 : 5, Y2 = v ? -2.4 : -.5, q = seg(t, T.cons - .3, T.cons + .6); if (c > 0) { const Zb = v ? .95 : 1.35; B.img('gelee', X2, Y2, Zb, c); B.img('conserve', X2 + (v ? 3.6 : 3.4), Y2 + (v ? .1 : 1.6), v ? .62 : .8, q); B.img('ananas', X2 - .1, Y2 + 1.75 * Zb, .5 * Zb, q); D.pill(_('ananas en conserve', 'canned pineapple'), X2, Y2 - 2.75 * Zb * (v ? 1.1 : 1), { al: q, size: .46, bg: '#ffe08a' }); B.coche(X2 + 2.4 * Zb, Y2 - .9 * Zb, .45, seg(t, T.prend, T.prend + .3)); B.croix(X + 2.4 * Zb, Y - .9 * Zb, .4, c, c); }
    },

    1(t) {
      const v = D.v, s = SC[1].t0, b1 = SC[1].beats[1].t0, g = D.g, G = seg(t, b1 - .2, b1 + .6), z = v ? .82 : 1, X = v ? L(0, -2.9, G) : L(0, -5.4, G), Y = v ? L(.4, 2.3, G) : -.1, Z = z * L(v ? 1.35 : 1.12, v ? .72 : 1, G);
      const avance = pas(t, 0, [[b1 + .3, T.pente + .6, .5], [T.pente + .6, T.plat + 1.4, 1]]), vol = q => 1 - Math.exp(-3.4 * q), debit = t < b1 ? 1 : Math.exp(-3.2 * avance);
      const ver = (n, w, h, y0) => { const p = [[-w / 2, y0 + h], [-w / 2, y0 + .3], [-w / 2 + .3, y0], [w / 2 - .3, y0], [w / 2, y0 + .3], [w / 2, y0 + h]]; return p; };
      B.dans(X, Y, Z, () => {
        const al = seg(t, s, s + .6), w = 4.4, h = 4.4, y0 = -3; B.ligne([[-w / 2, y0 + 2.9], ...ver(0, w, h, y0).slice(1, 5), [w / 2, y0 + 2.9]], '#cfe6fb', 0, al, { fond: 'rgba(150,200,245,.55)', ferme: 1 });
        B.img('patate', 0, y0 + 1.0, .62, al); for (let i = 0; i < 16; i++) { const u = ((t * .55 + B.hasard(i)) % 1), x = (B.hasard(i + 20) - .5) * 2.6, r = .10 + .12 * B.hasard(i + 40); if (B.hasard(i + 60) > debit * .9 + .1) continue; D.ball('#cfeaff', x + .12 * Math.sin(t * 3 + i), y0 + 1.6 + u * 1.3, r, al * seg(t, s + 1, s + 2)); }
        B.ligne(ver(0, w, h, y0), '#8b97ad', .13, al); // stopper, bent tube and the upside-down cylinder that collects the gas
        const T1 = seg(t, b1 - .3, b1 + .4); if (T1 > 0) {
          B.ligne([[-w / 2 + .05, y0 + h - .1], [w / 2 - .05, y0 + h - .1]], '#6a7086', .55, T1); B.ligne([[0, y0 + h - .3], [0, y0 + h + 1], [4.3, y0 + h + 1], [4.3, y0 + .5]], '#8b97ad', .26, T1); B.ligne([[0, y0 + h - .3], [0, y0 + h + 1], [4.3, y0 + h + 1], [4.3, y0 + .5]], '#f4f8ff', .13, T1);
          const cx = 5.2, H = 4.6, top = y0 + H, niveau = top - H * .86 * vol(avance) * .98; B.ligne([[cx - .95, y0 + .7], [cx - .95, top], [cx + .95, top], [cx + .95, y0 + .7]], 'rgba(255,255,255,.5)', 0, T1, { fond: 'rgba(255,255,255,.55)' }); B.ligne([[cx - .9, y0 + .7], [cx - .9, niveau], [cx + .9, niveau], [cx + .9, y0 + .7]], '#fff', 0, T1, { fond: 'rgba(150,200,245,.7)', ferme: 1 });
          B.ligne([[cx - .95, y0 + .7], [cx - .95, top - .2], [cx - .75, top], [cx + .75, top], [cx + .95, top - .2], [cx + .95, y0 + .7]], '#8b97ad', .12, T1); for (let i = 1; i < 6; i++) B.ligne([[cx + .5, top - i * .62], [cx + .9, top - i * .62]], '#6a7086', .05, T1);
          for (let i = 0; i < 5; i++) { const u = (t * .8 + i / 5) % 1; if (y0 + 1 + u * 3 < niveau) D.ball('#cfeaff', cx - .3 + .3 * Math.sin(i * 2 + t), y0 + 1 + u * 3, .13, T1 * (debit > i / 5 ? 1 : 0)); }
          B.ligne([[2.7, y0 + 1.6], [2.7, y0], [6.9, y0], [6.9, y0 + 1.6]], '#8b97ad', .12, T1, { fond: 'rgba(150,200,245,.35)' });
          B.mots('O₂', cx - .15, top - .45, .5, T1 * seg(avance, .15, .3), { w: 700 });
        }
        D.pill(_('pomme de terre', 'potato'), v ? -2 : -4.4, y0 + (v ? -.7 : 1.2), { al: al * (1 - G), size: .42 }); D.pill('catalase', v ? 2.2 : 4.2, y0 + (v ? -.7 : 1.1), { al: seg(t, T.cata - .1, T.cata + .4) * (1 - G), size: .5, bg: '#1d8a56', fg: '#fff' }); D.pill(_('dioxygène', 'oxygen gas'), v ? 0 : 4.2, y0 + (v ? 5 : 3.6), { al: seg(t, T.gaz - .1, T.gaz + .4) * (1 - G), size: .44, bg: '#cfeaff' });
      });
      const w = v ? 7.6 : 6.6, h = v ? 3.7 : 4.8, x = v ? -3.4 : 2.9, y = v ? -4.2 : -2.5; B.axes(x, y, w, h, _('temps (min)', 'time (min)'), _('volume de O₂', 'volume of O₂'), G);
      if (G > .9) { B.trace(x, y, w, h, vol, '#1d8a56', avance, 1, .12); for (let i = 1; i <= 8; i++) { const q = i / 8; if (avance >= q) D.ball('#1d8a56', x + q * w, y + vol(q) * h, .17, seg(t, T.note - .2, T.note + .2)); } }
      const k = seg(t, T.pente - .2, T.pente + .5), m = h * 3.4 / w; B.ligne([[x, y], [x + 1.02 * h / m * k, y + 1.02 * h * k]], '#c9187a', .13, k, { tirets: [.28, .2] }); D.pill(_('vitesse', 'rate'), x + w * .29 + (v ? 1.5 : 1.35), y + h * 1.03, { al: k, size: .44, bg: '#c9187a', fg: '#fff' });
      D.pill(_('le substrat s’épuise', 'the substrate is running out'), x + w * .64, y + h * .55, { al: seg(t, T.plat, T.plat + .4), size: .38 });
    },

    2(t) {
      const v = D.v, s = SC[2].t0, z = v ? .72 : .92, P = Array.from({ length: 6 }, (_x, i) => v ? [-3.7 + (i % 3) * 3.7, i < 3 ? 3.7 : 1.2] : [-8.4 + (i % 3) * 3.7, i < 3 ? 1.7 : -2.1]);
      const q = pas(t, .06, [[T.plus - .5, T.monte + 1, .38], [T.occup - .8, T.max + 1.2, 1]]), n = t < T.plus - .4 ? 1 : t < T.monte ? 2 + Math.floor(2 * seg(t, T.plus, T.monte)) : t < T.occup ? 4 : 6, sat = t >= T.occup;
      P.forEach((p, i) => { const al = seg(t, s + .1 + i * .12, s + .6 + i * .12), ord = [2, 4, 0, 5, 1, 3][i], on = ord < n; petite('e4', p[0], p[1], z, al, on ? ((t - s) / (sat ? 1.5 : 1.9) + ord * .27) % 1 : -1); if (!on) B.mots('?', p[0], p[1] + 1.35 * z, .5, 0); });
      // substrate waiting in the water
      const N = Math.round(2 + 20 * q); for (let i = 0; i < N; i++) { const a = v ? [-4.9 + 9.8 * B.hasard(i + 3), 5.0 - .55 * B.hasard(i + 9) - (i % 2 ? 2.55 : 0) + (i % 2 ? 0 : 0)] : [-10 + 10.6 * B.hasard(i + 3), (i % 2 ? 3.35 : -.35) + .5 * B.hasard(i + 9)]; B.sucre('glc', a[0] + .15 * Math.sin(t * 1.3 + i), a[1] + .12 * Math.cos(t * 1.7 + i), .2, seg(t, s + .5 + (i < 3 ? i * .2 : 0), s + 1) * .95, i); }
      const w = v ? 7.6 : 6.6, h = v ? 3.6 : 5, x = v ? -3.4 : 3.0, y = v ? -4.3 : -2.6; B.axes(x, y, w, h, subs, vit, seg(t, s + .3, s + .9));
      B.trace(x, y, w, h * .92, Vs, '#1d8a56', q, 1, .13); D.ball('#1d8a56', x + q * w, y + Vs(q) * h * .92, .24, seg(t, s + .6, s + 1)); B.ligne([[x, y + h * .97], [x + w, y + h * .97]], INK, .05, .6 * seg(t, T.max - .2, T.max + .3), { tirets: [.18, .16] });
      D.pill(_('enzyme saturée', 'saturated enzyme'), x + w * .6, y + h * .97 + (v ? .5 : .55), { al: seg(t, T.occup + .2, T.occup + .6), size: .42, bg: '#ffe6b8' });
    },

    3(t) {
      const v = D.v, s = SC[3].t0, z = v ? .6 : .84, k = seg(t, T.deux - .4, T.deux + .5), al = seg(t, s, s + .5), y1 = v ? 3.2 : 1.7, y2 = v ? -.4 : -2.1, x0 = v ? -2.6 : -8.2, w1 = v ? 9.6 : 10.8;
      const boite = (y, n, a, p) => { B.plaque(v ? 0 : -4.6, y + .15, w1, v ? 3.1 : 3.5, a, 'rgba(255,255,255,.75)', .4); for (let i = 0; i < n; i++) { const X = v ? -3.9 + (i % 4) * 1.95 : -8.6 + (i % 4) * 2.35; petite('e4', X, y - .25, v ? .5 : .62, a, ((t - s) / 1.7 + i * .23) % 1); } const m = Math.floor(cl((t - T.vite + .6) / 4) * (n * 3)); for (let j = 0; j < m; j++) D.ball('#c9187a', (v ? 3.45 : -.5) + (j % 4) * .3, y - .95 + Math.floor(j / 4) * .33, .14, a); };
      boite(y1, 2, al, 1); boite(y2, 4, k, 2); D.pill('× 2', v ? -4.4 : -9.4, (y1 + y2) / 2 + .15, { al: k, size: .5, bg: '#1d8a56', fg: '#fff' });
      const w = v ? 7.4 : 6, h = v ? 2.6 : 5, x = v ? -3.4 : 3.6, y = v ? -5.0 : -2.6, a = seg(t, T.vite - 1, T.vite - .4), f = q => .92 * q; B.axes(x, y, w, h, v ? '' : _('quantité d’enzyme', 'amount of enzyme'), vit, a); if (v) B.mots(_('quantité d’enzyme', 'amount of enzyme'), x + w - .1, y + .38, .34, a, { al: 'right', min: 12 });
      const q = pas(t, 0, [[T.vite - .6, T.vite, .4], [T.vite, T.vite + .9, .8], [T.droite - .3, T.droite + .5, 1]]); B.trace(x, y, w, h, f, '#1d8a56', seg(t, T.droite - .5, T.droite + .5), 1, .13);
      [[.4, .37, T.vite - .5], [.8, .74, T.vite + .3]].forEach(([X, Y, m], i) => { const o = seg(t, m, m + .4); B.ligne([[x + X * w, y], [x + X * w, y + Y * h], [x, y + Y * h]], INK, .05, .5 * o, { tirets: [.14, .14] }); D.ball('#c9187a', x + X * w, y + Y * h, .24, o); D.pill(i ? '× 2' : '1', x + X * w - (v ? .1 : .1), y + Y * h + .6, { al: o, size: .4 }); });
    },

    4(t) {
      const v = D.v, s = SC[4].t0, b1 = SC[4].beats[1].t0, c = pas(t, 5, [[b1 + .2, T.opt + .4, 37], [SC[4].beats[2].t0 + .2, T.denat + 1.1, 72]]), k = seg(c, 41, 66), g = cl(c / 37);
      const X = v ? .7 : -4.4, Y = v ? 2.5 : -.1, z = v ? .72 : 1, al = seg(t, s, s + .6);
      enzyme(k, X, Y - .1, z, al, t); thermo(v ? -4.6 : -9.5, v ? .6 : -2.7, v ? 3.4 : 4.9, c, al);
      for (let i = 0; i < 7; i++) { const w = .5 + 2.6 * g, r = v ? [3.6, 2.6] : [4.2, 3.1], a = B.hasard(i) * 6.28, u = t * w * (.6 + .5 * B.hasard(i + 5)); B.sucre('glc', X + r[0] * Math.cos(a + .35 * Math.sin(u) + i) * (.86 + .14 * Math.sin(u * 1.3 + i)), Y + .3 + r[1] * Math.sin(a + .35 * Math.cos(u * 1.1) + i) * (.86 + .14 * Math.cos(u + i)), v ? .3 : .36, al, u * .4); }
      flocon(v ? 4.4 : -.6, v ? 4.7 : 3, .55, vu(t, T.froid - .2, b1 + .6)); B.croix(X, Y + .9 * z, .6, seg(t, T.perdu, T.perdu + .3) * .001, 1);
      D.pill(_('dénaturée', 'denatured'), X, Y - 3.2 * z, { al: seg(t, T.denat, T.denat + .4), size: .46, bg: RED, fg: '#fff' });
      const w = v ? 7.6 : 7.6, h = v ? 3.2 : 4.9, x = v ? -3.4 : 1.7, y = v ? -4.3 : -2.5, f = q => Vt(q * 80) * .88, a = seg(t, s + .4, s + 1); B.axes(x, y, w, h, _('température (°C)', 'temperature (°C)'), vit, a);
      const m = Math.max(c / 80, 0), traceur = t > T.tombe - .3 ? c / 80 : Math.min(c / 80, 41 / 80 + .1 * seg(t, T.tombe - 1.4, T.tombe - .3)); B.trace(x, y, w, h, f, '#e0392b', t > T.denat + .6 ? L(.55, .95, seg(t, T.tombe - .5, T.tombe + .4)) : Math.min(m, .55), a, .13);
      const e = t > T.denat + .6 ? L(.55, .9, seg(t, T.tombe - .5, T.tombe + .4)) : Math.min(m, .55); D.ball('#e0392b', x + e * w, y + f(e) * h, .24, a); B.ligne([[x + 37 / 80 * w, y], [x + 37 / 80 * w, y + f(37 / 80) * h]], INK, .05, .7 * seg(t, T.opt, T.opt + .4), { tirets: [.14, .14] });
      D.pill('37 °C', x + 37 / 80 * w, y + h * .88 + .6, { al: seg(t, T.opt, T.opt + .4), size: .46, bg: '#ffe6b8' });
    },

    5(t) {
      const v = D.v, s = SC[5].t0, b3 = SC[5].beats[3].t0, G = 1 - seg(t, b3 - .3, b3 + .3), w = v ? 9 : 15.4, h = v ? 4.2 : 4.2, x = v ? -4.1 : -7.4, y = v ? -3.9 : -2.9, px = p => x + p / 14 * w;
      if (G > 0) {
        const n = 28; for (let i = 0; i < n; i++) { const p = i / n * 14, c = p < 7 ? B.couleur('#e0392b', '#6cbf5a', p / 7) : B.couleur('#6cbf5a', '#5a55d8', (p - 7) / 7); B.ligne([[px(p) + .01, y - .22], [px(p + .5) + .02, y - .22]], `rgb(${c.map(Math.round)})`, .3, G, { cap: 'butt' }); }
        B.axes(x, y, w, h, '', vit, G * seg(t, s, s + .5)); for (const p of [0, 2, 4, 6, 8, 10, 12, 14]) B.mots(p, px(p), y - .68, .36, G, { min: 12 }); B.mots('pH', px(14) + .1, y + .45, .44, G, { w: 750 });
        const g = seg(t, T.opt = at(5, 0, 'opt') - .3, at(5, 0, 'opt') + .6), ex = 1 - seg(t, SC[5].beats[1].t0, SC[5].beats[1].t0 + .4); B.trace(x, y, w, h, q => .9 * bosse(7, 1.9)(q * 14), '#8b97ad', g, G * ex, .13); B.ligne([[px(7), y], [px(7), y + .9 * h]], INK, .05, .7 * g * ex * G, { tirets: [.14, .14] }); D.pill(_('pH optimal', 'optimal pH'), px(7), y + h + .35, { al: g * ex * G, size: .44, bg: '#ffe6b8' });
        const org = (n, nom, enz, p, c, m, wi, lieu, X, Y, Z) => { const a = seg(t, m - .5, m + .3) * G; B.img(n, X, Y, Z, a); B.trace(x, y, w, h, q => .9 * bosse(p, wi)(q * 14), c, t > m + .05 ? seg(t, m, m + 1.2) : 0, G, .14); D.pill(enz, v ? px(p) + (p < 4 ? .55 : .3) : px(p) + 2.3, y + h * .9 * (v ? 1 : .86) + (v ? .55 : 0), { al: a, size: .44, bg: c, fg: '#fff' }); };
        org('estomac', '', _('pepsine', 'pepsin'), 2, '#c9187a', T.pep, 1.35, '', v ? -2.4 : px(2) + .2, v ? 3.6 : 2.9 - .2, v ? .72 : .5); org('intestin', '', _('trypsine', 'trypsin'), 8, '#1f55e0', T.tr, 1.6, '', v ? 2.4 : px(8) + .1, v ? 3.6 : 2.9 - .1, v ? .72 : .5);
        D.pill('pH 2', v ? -2.4 : px(2) + 2.2, v ? 1.35 : 2.9, { al: seg(t, T.acide, T.acide + .4) * G, size: .42, bg: '#ffd9e8' }); D.pill('pH 8', v ? 2.4 : px(8) + 2.2, v ? 1.35 : 2.9, { al: seg(t, T.huit - .2, T.huit + .2) * G, size: .42, bg: '#d6e2ff' });
      }
      if (G < 1) { // the charges that hold the shape
        const a = 1 - G, k = seg(t, T.charges - .1, T.charges + 1.1), d = seg(t, T.forme - .5, T.forme + .8), Z = v ? 1.15 : 1.12, Y = v ? .4 : -.1;
        B.dans(0, Y, Z, () => {
          enzyme(d, 0, 0, 1, a, t); const Q = [[-2.55, 1.35, '+'], [-1.75, .5, '−'], [2.45, 1.45, '−'], [1.7, .55, '+'], [-1.1, -1.55, '−'], [-.1, -1.85, '+'], [1.0, -1.5, '−']];
          Q.forEach(([X, y0, c], i) => { const q = a * (1 - seg(d, .1, .5)), neutre = c === '−' ? k : 0; if (neutre < .9) B.mots('', 0, 0, .1, 0); D.ball(c === '+' ? '#1f55e0' : '#e0392b', X, y0, .36, q * (1 - neutre), c, { tc: '#fff', ts: 1.3 }); D.ball('#9aa3b8', X, y0, .36, q * neutre, ''); if (c === '−') { const u = seg(t, T.charges - .5 + i * .06, T.charges + .5 + i * .06); D.ball('#f3f4fa', L(X * 2.1, X, u), L(y0 * 1.6 + (y0 > 0 ? 1.4 : -1.4), y0, u), .34, a * (1 - neutre * .999) * seg(t, b3 + .2, b3 + .7), 'H⁺', { tc: INK, ts: .85 }); } });
        });
        D.pill(_('trop d’acide', 'too much acid'), v ? 0 : -7, v ? 4.6 : 2.4, { al: seg(t, b3 + .3, b3 + .8), size: .46, bg: '#ffd0c8' }); D.pill(_('dénaturée', 'denatured'), 0, v ? -4.2 : -3.6, { al: seg(t, T.forme, T.forme + .4), size: .48, bg: RED, fg: '#fff' });
      }
    },

    6(t) {
      const v = D.v, s = SC[6].t0, b1 = SC[6].beats[1].t0, b2 = SC[6].beats[2].t0, H = seg(t, s + .6, T.cons6 + 1.2), A = seg(t, s, s + .6), z = v ? .95 : 1.3, y1 = v ? 3 : -.2;
      const F = seg(t, b2 - .2, b2 + .6), xa = v ? 0 : L(-5.4, -7.2, F), xb = v ? 0 : 3.6;
      if (F < 1) B.alpha(1, () => {
        const a = A * (1 - F), Xc = v ? -3 : -6.6, Yc = v ? 2.6 : .3; B.img('conserve', Xc, Yc, v ? 1.05 : 1.5, a); for (const i of [-1, 0, 1]) flamme(Xc + i * (v ? .9 : 1.25), Yc - (v ? 2.6 : 3.4), v ? .3 : .4, t, a * vu(t, s + .5, T.pr6)); { const q = seg(t, s + .2, T.cons6 + .3); B.img('ananas', L(v ? 2.4 : 1, Xc, q), L(Yc, Yc + (v ? .6 : .8), q) + 2.2 * Math.sin(Math.PI * q), L(1.3, .55, q) * (v ? .8 : 1.1), a * (1 - seg(q, .85, 1))); } D.pill('100 °C', Xc, Yc + (v ? 2.5 : 3.35), { al: a * seg(t, T.cons6, T.cons6 + .5), size: .46, bg: RED, fg: '#fff' });
        const q = a * seg(t, b1 - .5, b1 + .2), k = seg(t, T.den6 - .6, T.den6 + .8), Xe = v ? 2.3 : .4, Ye = v ? 2.8 : .5; enzyme(k, Xe, Ye, v ? .6 : .85, q, t); D.pill(_('dénaturée', 'denatured'), Xe, Ye - (v ? 2.1 : 2.8), { al: a * seg(t, T.den6, T.den6 + .4), size: .42, bg: RED, fg: '#fff' });
        const g = a * seg(t, T.pr6 - .8, T.pr6 - .1), Xg = v ? 0 : 7.2, Yg = v ? -2.6 : -.2; B.img('gelee', Xg, Yg, v ? 1.05 : 1.15, g); B.coche(Xg + 2.4, Yg - 1.2, .45, a * seg(t, T.pr6, T.pr6 + .3));
      });
      if (F > 0) {
        const gel = 1 - seg(t, T.degel - .3, T.degel + .6), X = v ? 0 : -6.4, Y = v ? 3.3 : .3; B.img('ananas', X, Y, v ? 1.05 : 1.5, F); if (gel > 0) { B.alpha(1, () => { const g = D.g; g.globalAlpha = .55 * gel * F; g.fillStyle = '#bfe2ff'; const r = (v ? 1.75 : 2.5) * D.u; D.rr(D.X(X) - r, D.Y(Y) - r, 2 * r, 2 * r, .5 * D.u); g.fill(); g.globalAlpha = 1; }); flocon(X + (v ? 1.9 : 2.7), Y + (v ? 1.4 : 2), .6, gel * F); }
        const o = seg(t, T.degel - .1, T.degel + .7) * F, Xe = v ? 3.1 : .4, Ye = v ? .9 : .5; petite('e4', v ? 0 : .4, v ? .2 : .2, v ? .85 : 1.25, F, t > T.degel ? ((t - T.degel) / (1.8)) % 1 : -1); D.pill(_('forme intacte', 'shape intact'), v ? 0 : .4, v ? -1.8 : -2.7, { al: o, size: .42, bg: '#1d8a56', fg: '#fff' });
        const m = seg(t, T.coupe6 - .6, T.coupe6 + .7), Xg = v ? 0 : 7.2, Yg = v ? -3.4 : -.2, Z = v ? .85 : 1.15; B.img('gelee', Xg, Yg, Z, F * (1 - seg(m, .25, .8))); B.img('flaque', Xg, Yg, Z, F * seg(m, .1, .6)); B.croix(Xg + 2.3 * Z, Yg - 1 * Z, .4, seg(t, T.coupe6 + .5, T.coupe6 + .8), 1);
      }
    },

    bilan(t) {
      const v = D.v, N = ['sub', 'enz', 'temp', 'ph'], C = ['#1f55e0', '#1d8a56', '#e0392b', '#c9187a'], M = N.map(n => at('bilan', 0, n) - .2), F = [q => .9 * Vs(q), q => .9 * q, q => .86 * Vt(q * 80), q => .9 * bosse(7, 2)(q * 14)];
      const nom = [_('substrat', 'substrate'), _('enzyme', 'enzyme'), _('température', 'temperature'), 'pH'], P = v ? [[-4.6, 1.5], [.9, 1.5], [-4.6, -3.7], [.9, -3.7]] : [[-9.4, -1.7], [-4.4, -1.7], [.6, -1.7], [5.6, -1.7]], w = v ? 3.6 : 3.7, h = v ? 2.9 : 3.8, r = seg(t, at('bilan', 1, 'forme') - .2, at('bilan', 1, 'forme') + .4);
      P.forEach(([x, y], i) => { const a = Math.max(.25, seg(t, M[i], M[i] + .4)); B.axes(x, y, w, h, '', vit, a, { size: v ? .32 : .34 }); B.trace(x, y, w, h, F[i], C[i], seg(t, M[i], M[i] + 1), 1, .13); D.pill(nom[i], x + w / 2, y - .65, { al: a, size: .42, bg: C[i], fg: '#fff' }); });
    }
  };
}
