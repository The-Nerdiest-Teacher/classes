B.images('suc0', 'suc1', 'suc2', 'suc3', 'suc4', 'suc5', 'suc6', 'allo0', 'glc', 'gal', 'fru', 'cube');

/* the hill of energy: q goes from 0 to 1, h = height of the barrier */
const colline = (q, h) => L(.40, .14, seg(q, .42, .72)) + h * Math.exp(-(((q - .47) / .125) ** 2));

function creerFilm({ at, SC, _, LG }) {
  const T = {
    ans: at(0, 0, 'ans'), coupe0: at(0, 1, 'coupe'), min: at(0, 1, 'min'), enz: at(0, 2, 0), prot: at(0, 2, 'prot'), vite: at(0, 2, 'vite'),
    monte: at(1, 0, 'monte'), rate: at(1, 1, 'rate'), baisse: at(1, 2, 'baisse'), passe: at(1, 2, 'passe'), debut: at(1, 3, 'debut'), fin: at(1, 3, 'fin'),
    creux: at(2, 0, 'creux'), sac: at(2, 1, 'sac'), va: at(2, 1, 'va'), lac: at(2, 2, 'lac'), non: at(2, 2, 'non'),
    entre: at(3, 1, 'entre'), serre: at(3, 1, 'serre'), complexe: at(3, 2, 0), faible: at(3, 2, 'faible'),
    tord: at(4, 0, 'tord'), fragile: at(4, 0, 'fragile'), eau: at(4, 1, 'eau'), coupe: at(4, 1, 'coupe'), glc: at(4, 2, 'glc'), fru: at(4, 2, 'fru'),
    ouvre: at(5, 0, 'ouvre'), part: at(5, 0, 'part'), autre: at(5, 1, 'autre'), mille: at(5, 2, 'mille'), sec: at(5, 2, 'sec'),
    seule: at(6, 0, 'seule'), metal: at(6, 1, 'metal'), nad: at(6, 2, 'nad'), vit: at(6, 3, 'vit'), manger: at(6, 3, 'manger')
  };
  const enzyme = (k, x = 0, y = 0, z = 1, al = 1) => { D.pic('ombre', x + .3 * z, y - 1.5 * z, 10 * z, al * .28); B.serie('suc', k, x, y, z, al); };
  /* the working picture: enzyme in the middle, a little low; the whole is smaller on a phone */
  const scene = f => D.v ? B.dans(0, -.6, .85, f) : B.dans(0, -.35, 1.02, f);
  const S = { sac: _('saccharose', 'sucrose'), glc: 'glucose', fru: 'fructose', gal: 'galactose' };

  return {
    0(t) {
      const v = D.v, a0 = seg(t, SC[0].beats[1].t0 - .3, SC[0].beats[1].t0 + .7), a = v ? [0, 3.1] : [L(0, -5.6, a0), .5], b = v ? [0, -1.9] : [5.2, .5], k2 = seg(t, T.enz, T.enz + 1.1), out = 1 - k2;
      // the cube, and the years that go by
      const an = seg(t, T.ans - .3, T.ans + .4), tours = (t - SC[0].t0) * 1.6;
      B.alpha(out, () => {
        B.plaque(a[0], a[1] - 1.55, v ? 7.4 : 7, .28, out, '#c99b66', .1); D.shade(a[0] - 1.1, a[1] - .8, .9, out); B.img('cube', a[0] - 1.1, a[1] - .3, .95, out);
        const X = a[0] + 1.7, Y = a[1] + .1; B.plaque(X, Y, 2.5, 2.5, out, '#fff', 1.25); for (let i = 0; i < 12; i++) { const q = i * Math.PI / 6; B.ligne([[X + Math.cos(q) * .95, Y + Math.sin(q) * .95], [X + Math.cos(q) * 1.08, Y + Math.sin(q) * 1.08]], '#8a94a8', .05, out); }
        B.ligne([[X, Y], [X + Math.sin(tours) * .85, Y + Math.cos(tours) * .85]], INK, .08, out); B.ligne([[X, Y], [X + Math.sin(tours / 12) * .55, Y + Math.cos(tours / 12) * .55]], INK, .12, out);
        D.pill(_('des années', 'years'), a[0], a[1] - 2.35, { al: an * out, size: .5, bg: '#ffe6b8' });
      });
      // the same sugar in the intestine
      const i1 = seg(t, SC[0].beats[1].t0, SC[0].beats[1].t0 + .8), c = seg(t, T.coupe0, T.coupe0 + .7), al = i1 * out;
      B.plaque(b[0], b[1] + .1, v ? 9.4 : 7.6, 3.1, al, '#ffd9cf', 1.2);
      B.duo('glc', 'fru', b[0], b[1] + .15, .95, al, { e: 1.0 * c, coupe: c > .15 }); D.land(b[0], b[1] + .15, (t - T.coupe0) / .8, GOLD, 1.1);
      D.pill(_('quelques minutes', 'a few minutes'), b[0], b[1] - 2.35, { al: seg(t, T.min - .4, T.min + .2) * out, size: .5, bg: '#c9f0d9' });
      // the enzyme
      if (k2 > 0) scene(() => {
        const p = (t * 1.5) % 3, q = seg(t, T.vite, T.vite + .4);
        enzyme(.5 + .5 * Math.sin(t * 2.4), 0, 0, L(.7, 1, k2), k2);
        for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1, w = ((t * .9 + i / 6) % 1), X = s * (1.6 + w * 7.4), Y = .9 + (i % 3) * .75 + w * .6, z = q * bump(w, 0, 1); if (s < 0) B.sucre('glc', X, Y, .42, z, w * 3); else B.sucre('fru', X, Y, .42, z, -w * 3); }
        D.pill(_('enzyme', 'enzyme'), 0, D.v ? 4.4 : 3.45, { al: k2, size: .62, bg: BLUE, fg: '#fff' });
        D.pill(_('une protéine', 'a protein'), 0, D.v ? -4.1 : -3.35, { al: seg(t, T.prot, T.prot + .4), size: .46 });
      });
    },

    1(t) {
      const v = D.v, w = v ? 8.6 : 15, h = v ? 6.4 : 6.2, x = v ? -4 : -7.2, y = v ? -3.4 : -3.1, s = SC[1].t0;
      const k = seg(t, s + .2, s + 1.8), kb = seg(t, T.baisse - .2, T.baisse + 1.2), H0 = .52, H1 = L(H0, .15, kb), P = (q, hh) => [x + q * w, y + colline(q, hh) * h];
      B.axes(x, y, w, h, _('avancement de la réaction', 'progress of the reaction'), _('énergie', 'energy'), seg(t, s, s + .5));
      // the hill, filled softly
      const pts = []; for (let i = 0; i <= 70; i++) { const q = i / 70 * k; pts.push(P(q, H0)); } B.ligne([[x, y], ...pts, [x + k * w, y]], 'rgba(0,0,0,0)', 0, .6, { fond: kb > 0 ? '#e7e9f3' : '#ffd9c9' });
      B.trace(x, y, w, h, q => colline(q, H0), kb > .02 ? '#a5abc0' : '#d1552d', k, 1, .13);
      if (kb > 0) { const p2 = []; for (let i = 0; i <= 70; i++) p2.push(P(i / 70, H1)); B.ligne([[x, y], ...p2, [x + w, y]], 'rgba(0,0,0,0)', 0, .75 * kb, { fond: '#cfe0ff' }); B.trace(x, y, w, h, q => colline(q, H1), BLUE, 1, kb, .15); }
      // height of the barrier
      const e = seg(t, T.monte + .3, T.monte + 1), hh = kb > .5 ? H1 : H0, top = P(.47, hh), base = y + .40 * h, qx = x + .47 * w;
      B.ligne([[x, base], [qx + .5, base]], INK, .05, e * .7, { tirets: [.16, .16] }); D.arrow(qx, base + .05, qx, top[1] - .12, e, INK, .09);
      D.pill(_('énergie d’activation', 'activation energy'), qx + (v ? 0 : 0), P(.47, H0)[1] + .55, { al: e, size: v ? .5 : .44, bg: '#ffffff' });
      // molecules that try: before the enzyme they fall back
      const r = v ? .28 : .3, off = q => { const a = P(q - .01, hb), b = P(q + .01, hb), l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l * r, (b[0] - a[0]) / l * r]; }; let hb = H0;
      const seul = t < T.baisse + .3; const go = T.monte - .4;
      if (seul) for (let i = 0; i < 9; i++) { const d = 2.6, p = (t - go) / d - i * .55; if (p < 0) continue; const u = p % 3, m = .27 + .10 * B.hasard(i + Math.floor(p / 3) * 9), q = .02 + (u < 1 ? (m) * Math.sin(Math.PI * cl(u)) : 0); if (u >= 1 && i > 3) continue; const [X, Y] = P(q, H0), o = off(q); B.bille('#c9187a', X + o[0], Y + o[1], r, 1 - seg(t, T.baisse - .1, T.baisse + .3)); }
      else { hb = H1; for (let i = 0; i < 8; i++) { const p = ((t - T.baisse) / 3.2 + i / 8) % 1, q = .02 + p * .95, [X, Y] = P(q, H1), o = off(q), al = Math.min(1, p * 12, (1 - p) * 12) * seg(t, T.baisse + .4, T.passe); B.bille(p < .5 ? '#c9187a' : '#12884f', X + o[0], Y + o[1], r, al); } }
      D.pill(_('sans enzyme', 'without enzyme'), ...(v ? [x + 6.9, y + 4.9] : [x + 10.4, y + 4.9]), { al: seg(t, T.rate - .6, T.rate), fg: kb > .5 ? '#6a7086' : '#a83c18' });
      D.pill(_('avec l’enzyme', 'with the enzyme'), ...(v ? [x + 6.9, y + 3.55] : [x + 9.9, y + 3.4]), { al: kb, bg: BLUE, fg: '#fff' });
      // start and finish stay the same
      const d1 = seg(t, T.debut, T.debut + .4), d2 = seg(t, T.fin, T.fin + .4);
      D.ring(...P(.03, H1), .5, d1, GOLD, .1); D.pill(_('départ', 'start'), x + (v ? 1.2 : 1.1), y + .40 * h - .95, { al: d1, bg: '#ffe6b8' }); D.ring(...P(.95, H1), .5, d2, GOLD, .1); D.pill(_('arrivée', 'finish'), x + .93 * w - .2, y + .14 * h + 1.0, { al: d2, bg: '#ffe6b8' });
    },

    2(t) {
      const s = SC[2].t0, i = seg(t, s, s + 1), b2 = T.lac - .3, o0 = seg(t, b2 - .3, b2);
      scene(() => {
        enzyme(0, 0, L(-4, 0, i), 1, i);
        D.pill('sucrase', -5.6, -2.6, { al: i, size: .5, bg: BLUE, fg: '#fff' });
        // the hollow
        const c = seg(t, T.creux, T.creux + .5); if (c > 0 && t < b2 + 1) { const p = [[-2.05, 2.1], [-2.6, .3], [-2.1, -1], [-.9, -1.05], [-.45, -.45], [.45, -.45], [.9, -1.05], [2.1, -1], [2.6, .3], [2.05, 2.1]]; B.ligne(p, GOLD, .13, c * (1 - seg(t, T.sac, T.sac + .5)) * (.65 + .35 * Math.sin(t * 5))); }
        B.nom(_('site actif', 'active site'), 5.7, 2.6, 1.9, .5, seg(t, T.creux + .2, T.creux + .7) * (1 - o0), { size: .46, bg: '#ffffff' });
        // sucrose fits
        const a = seg(t, T.sac - .4, T.sac + .7), e = seg(t, T.va - .3, T.va + .8), o = seg(t, b2, b2 + .9), y = L(L(5.4, 3.2, a), .15, e) + 5.2 * o;
        if (t > T.sac - .4) { B.duo('glc', 'fru', L(0, D.v ? 0 : 7.6, o), Math.min(y, D.v ? 9 : 3.4), 1, a * (D.v ? 1 - o : 1 - o * .0)); D.land(0, .15, (t - T.va - .7) / .9, GREEN, 1.6); }
        const g = seg(t, T.sac, T.sac + .5) * (1 - o); D.pill(S.sac, D.v ? 0 : -4.6, D.v ? 5.4 : 3.3, { al: g, size: .46 }); D.pill(_('substrat', 'substrate'), D.v ? 0 : 0, D.v ? -4.2 : -3.35, { al: seg(t, T.va + .7, T.va + 1.1) * (1 - o), size: .5, bg: '#b3540a', fg: '#fff' });
        // lactose does not
        const l = seg(t, T.lac, T.lac + .9), n = seg(t, T.non - .5, T.non), r = seg(t, T.non + .25, T.non + 1), yl = L(L(5.6, 3.4, l), 1.75, n) + 1.5 * r;
        if (t > T.lac) { B.duo('gal', 'glc', 0, yl + .06 * Math.sin(t * 30) * bump(t, T.non, T.non + .5), 1.12, l); D.pill('lactose', D.v ? 0 : -4.6, D.v ? 5.4 : 3.3, { al: l, size: .46 }); B.croix(3.6, yl, .55, seg(t, T.non, T.non + .15), seg(t, T.non, T.non + .4)); }
        D.pill(_('spécificité', 'specificity'), 0, D.v ? -4.2 : -3.35, { al: seg(t, at(2, 2, 1, -.8), at(2, 2, 1, -.3)), size: .5, bg: '#ffe6b8' });
      });
    },

    3(t) {
      const s = SC[3].t0, e = seg(t, T.entre - .7, T.entre + .6), k = seg(t, T.serre - .1, T.serre + .9), c = seg(t, T.complexe, T.complexe + .5), f = seg(t, T.faible - .2, T.faible + .3);
      scene(() => {
        const souple = .16 * (1 + Math.sin(t * 2.6)) * (1 - seg(t, T.entre - .5, T.entre + .2));
        enzyme(Math.max(k, souple), 0, 0, 1, 1);
        const av = 1 - seg(t, T.entre - .8, T.entre - .3); for (const q of [-1, 1]) D.arrow(q * 4.9, 2.6, q * (4.0 + .3 * Math.sin(t * 2.6)), 2.6, av, VIOLET, .13); D.pill(_('souple', 'flexible'), 0, D.v ? 3.8 : 3.1, { al: av * seg(t, T.entre - 3, T.entre - 2.5) * seg(t, s + .8, s + 1.2), size: .5, bg: '#e6dcff' });
        B.duo('glc', 'fru', 0, L(5.6, .02, e), 1, seg(e, .02, .2)); D.land(0, 0, (t - T.serre - .8) / .8, GOLD, 1.8);
        for (const q of [-1, 1]) D.arrow(q * 5.6, 1.4, q * 4.3, 1.4, bump(t, T.serre - .2, T.serre + 1.4), VIOLET, .16);
        const w = [[[-1.6, -.86], [-1.7, -1.55]], [[-.8, -.86], [-.75, -1.55]], [[-2.2, .1], [-2.95, .15]], [[2.15, .2], [2.95, .3]], [[.8, -.82], [.75, -1.5]], [[1.65, -.8], [1.75, -1.5]]];
        for (const [p, q] of w) B.faible(p, q, f, '#ffffff', .15);
        if (f > 0) B.nom(_('liaisons faibles', 'weak bonds'), D.v ? -4.3 : -6.7, -3.3, -1.7, -1.3, f, { size: .44 });
        D.pill(_('complexe enzyme-substrat', 'enzyme-substrate complex'), 0, D.v ? 3.9 : 3.15, { al: c, size: .52, bg: '#ffe6b8' });
        D.pill(_('ajustement induit', 'induced fit'), 0, D.v ? -4.2 : -3.4, { al: seg(t, T.serre + .6, T.serre + 1) * (1 - f * .999) * (1 - c), size: .5, bg: '#e6dcff' });
      });
    },

    4(t) {
      const z = seg(t, SC[4].t0, SC[4].t0 + 1.2), k = seg(t, T.tord - .1, T.tord + .9), c = seg(t, T.coupe, T.coupe + .5), w = seg(t, T.eau - .5, T.coupe - .05);
      B.dans(0, D.v ? L(-.6, -.9, z) : L(-.35, -.95, z), D.v ? L(.85, 1, z) : L(1.02, 1.36, z), () => {
        enzyme(1, 0, 0, 1, 1); const e = .20 * k * (1 - c) + .32 * c, tr = k * (1 - c) * .035 * Math.sin(t * 34);
        B.duo('glc', 'fru', tr, 0, 1, 1, { e, tord: k * (1 - c), coupe: c > .02 });
        const m = [0, -.28 * k * (1 - c)]; D.pic('halo', m[0], m[1], 2.1, seg(t, T.fragile - .2, T.fragile + .2) * (1 - c) * (.7 + .3 * Math.sin(t * 8)));
        if (c < .02) B.pont(-.62, m[1], .62, m[1], .23, 1);
        // water: OH goes to the glucose, H to the oxygen of the fructose
        const X = L(3.4, 0, w), Y = L(D.v ? 4.4 : 3.5, .75, w);
        if (w > 0 && c < .5) B.eau(X, Y, .62, -Math.PI / 2 + .9 * (1 - w), Math.min(1, w * 5) * (1 - seg(c, 0, .5)));
        if (c > 0) { B.bille('O', -.14 - .12 * c, -.02, .21, c); B.bille('H', -.02 - .12 * c, .30, .15, c); B.bille('O', .26 + .12 * c, -.22, .21, c); B.bille('H', .14 + .12 * c, -.50, .15, c); }
        D.land(0, 0, (t - T.coupe) / .9, GOLD, 1.5);
        D.pill('H₂O', X + 1.1, Y + .35, { al: bump(t, T.eau - .4, T.coupe + .2), size: .36, bg: '#d8ecff' });
      });
      const v = D.v; D.pill(_('liaison tordue', 'bent bond'), v ? 0 : -6.8, v ? 4.6 : 3.3, { al: vu(t, T.fragile - .3, T.coupe - .2), size: .5, bg: '#ffe6b8' });
      D.pill(_('hydrolyse', 'hydrolysis'), v ? 0 : -6.8, v ? 4.6 : 3.3, { al: vu(t, T.coupe + .4, T.glc - .1), size: .5, bg: '#d8ecff' });
      D.pill('glucose', v ? -2.4 : -5.2, v ? 3.4 : 2.9, { al: seg(t, T.glc, T.glc + .4), size: .5, bg: '#3f8df0', fg: '#fff' }); D.pill('fructose', v ? 2.4 : 5.2, v ? 3.4 : 2.9, { al: seg(t, T.fru, T.fru + .4), size: .5, bg: '#22804e', fg: '#fff' });
    },

    5(t) {
      const z = seg(t, SC[5].t0, SC[5].t0 + 1), o = seg(t, T.ouvre - .2, T.ouvre + .7), p = seg(t, T.part - .1, T.part + 1.3), v = D.v, t2 = T.autre - .6, t3 = T.mille - .5;
      B.dans(0, v ? L(-.9, -.6, z) : L(-.95, -.35, z), v ? L(1, .85, z) : L(1.36, 1.02, z), () => {
        // from the second sentence on, the cycle turns by itself, faster and faster
        let k = 1 - o, u = -1; const vite = t < t3 ? 0 : 1, d = 2.6;
        if (t >= t2 && !vite) u = ((t - t2) / d) % 1; if (vite) { const q = t - t3, n = (t3 - t2) / d + q * (.4 + Math.min(q, 4) * .28); u = n % 1; }
        if (u >= 0) k = seg(u, .28, .42) * (1 - seg(u, .62, .74));
        enzyme(k, 0, 0, 1, 1);
        if (t < t2) { B.sucre('glc', -1.54 - 4.2 * p, 3.2 * p * (1 + .3 * p), 1, 1 - seg(p, .75, 1), p); B.sucre('fru', 1.54 + 4.2 * p, 3.2 * p * (1 + .3 * p), 1, 1 - seg(p, .75, 1), -p); }
        else { const a = seg(u, 0, .28), b = seg(u, .70, 1), c = u > .55; const y = L(5.2, .02, a) + b * 3.6; if (!c) B.duo('glc', 'fru', 0, y, 1, seg(u, 0, .1), { tord: seg(u, .42, .52), e: .1 * seg(u, .42, .52) }); else { B.sucre('glc', -1.5 - 4 * b, y, 1, 1 - seg(u, .88, 1), b); B.sucre('fru', 1.5 + 4 * b, y, 1, 1 - seg(u, .88, 1), -b); D.land(0, 0, (u - .55) / .2, GOLD, 1.3); } }
        D.pill(_('produits', 'products'), 0, v ? 5 : 3.35, { al: vu(t, T.part + .2, t2), size: .5, bg: GREEN, fg: '#fff' });
        const q = seg(t, T.mille - .1, T.mille + .4); if (q > 0) { const n = Math.floor(5000 * cl((t - T.mille) / 2.4) ** 2), txt = String(Math.max(1, n)).replace(/(\d)(?=\d{3}$)/, LG === 'en' ? '$1,' : '$1\u202f'); D.pill(txt + _(' réactions', ' reactions') + (t > T.sec - .1 ? _(' par seconde', ' per second') : ''), 0, v ? -4.3 : -3.4, { al: q, size: .56, bg: '#ffe6b8' }); }
      });
    },

    6(t) {
      const v = D.v, s = SC[6].t0, b = SC[6].beats, m = seg(t, T.metal - .3, T.metal + .7), c = seg(t, b[2].t0, b[2].t0 + .8), n = seg(t, T.nad - .6, T.nad + .4), f = seg(t, b[3].t0, b[3].t0 + .7);
      const P = v ? [0, -1.4] : [0, -.7], z = v ? 1.15 : 1.25, al = 1 - f;
      B.alpha(al, () => {
        D.pic('ombre', P[0] + .3, P[1] - 1.4, 8.6, al * .28); B.img('allo0', P[0], P[1], z, al);
        const H = [P[0], P[1] + .55 * z]; D.place(H[0], H[1], .55 * z, al * (1 - m) * seg(t, s + 1, s + 1.6), t);
        D.pill(_('il manque une pièce', 'a piece is missing'), P[0], v ? 3.6 : 3.4, { al: vu(t, T.seule, b[1].t0) , size: .5 });
        const e = m * (1 - c); B.bille('#7d8aa5', L(P[0] - 5, H[0], m) - 5 * c, H[1] + 2.6 * (1 - m) + 2.6 * c, .56 * z, e, 'Zn²⁺', { tc: '#fff', ts: .8 });
        D.pill(_('zinc, fer, magnésium', 'zinc, iron, magnesium'), P[0], v ? 3.6 : 3.4, { al: vu(t, T.metal, b[2].t0), size: .5, bg: '#dfe5f0' });
        if (n > 0) { const X = L(P[0] + 6, H[0], n), Y = H[1] + 2.6 * (1 - n); const g = D.g; g.globalAlpha = al * Math.min(1, n * 3); g.fillStyle = '#12884f'; D.rr(D.X(X - .98 * z), D.Y(Y + .5 * z), 1.96 * z * D.u, 1.0 * z * D.u, .25 * D.u); g.fill(); g.globalAlpha = 1; B.mots('NAD⁺', X, Y, .52 * z, al * Math.min(1, n * 3), { c: '#fff', w: 750 }); D.land(H[0], H[1], (t - T.nad - .4) / .8, GOLD, 1.4); }
        D.pill(_('coenzyme : petite molécule organique', 'coenzyme: small organic molecule'), P[0], v ? 3.6 : 3.4, { al: vu(t, T.nad + .1, b[3].t0), size: v ? .5 : .48, bg: '#c9f0d9' });
      });
      // vitamins
      const R = [['B₁', 'TPP', '#e8763c'], ['B₂', 'FAD', '#f2b632'], ['B₃', 'NAD⁺', '#12884f'], ['B₅', _('coenzyme A', 'coenzyme A'), '#7a4fd6']];
      R.forEach(([a, d, k], i) => { const q = seg(t, T.vit - .4 + i * .3, T.vit + .1 + i * .3) * f, Y = (v ? 3.6 : 2.7) - i * (v ? 2.3 : 1.8), X = v ? -2.9 : -3.6; if (q < .01) return; B.plaque(X, Y, 2.6, 1.35, q); D.ball(k, X - .75, Y, .4, q); B.mots(a, X + .4, Y, .6, q, { w: 750 }); D.arrow(X + 1.7, Y, X + (v ? 3.2 : 4), Y, q, INK, .09); D.pill(d, X + (v ? 5.0 : 6.2), Y, { al: q, size: .52, bg: k, fg: i === 1 ? INK : '#fff' }); });
      D.pill(_('vitamines', 'vitamins'), v ? -2.9 : -7.4, v ? 5.1 : 2.7, { al: f, size: .5, bg: '#ffe6b8' });
    },

    bilan(t) {
      const v = D.v, R = v ? [3.3, 3.5] : [6.3, 2.35], b = [at('bilan', 0, 'un'), at('bilan', 0, 'deux'), at('bilan', 0, 'trois'), at('bilan', 0, 'quatre'), at('bilan', 1, 'suite')], z = v ? .44 : .44;
      const pos = [[-R[0], R[1]], [R[0], R[1]], [R[0], -R[1]], [-R[0], -R[1]]], n = [_('1. entrer', '1. go in'), _('2. se refermer', '2. close'), _('3. couper', '3. cut'), _('4. sortir', '4. leave')];
      const tour = t > b[4] ? Math.floor((t - b[4]) / .9) % 4 : -1;
      pos.forEach(([x, y], i) => {
        const q = Math.max(.3 * seg(t, SC.bilan.t0 + i * .15, SC.bilan.t0 + .5 + i * .15), seg(t, b[i] - .3, b[i] + .4)), ici = (t >= b[i] - .3 && t < b[i + 1] - .3 && t < b[4]) || tour === i; if (q < .01) return;
        const Y = y + (v ? .1 : .3); if (ici) D.pic('halo', x, Y, 7.5 * (v ? .8 : 1), .55);
        B.dans(x, Y, z, () => {
          enzyme([0, 1, 1, 0][i], 0, 0, 1, q); const w = Math.sin(t * 2) * .15;
          if (i === 0) B.duo('glc', 'fru', 0, 2.3 + w, 1, q); if (i === 1) B.duo('glc', 'fru', 0, 0, 1, q);
          if (i === 2) { B.duo('glc', 'fru', 0, 0, 1, q, { e: .3, coupe: 1 }); D.pic('halo', 0, 0, 2, q); } if (i === 3) { B.sucre('glc', -2.6, 2.7 + w, 1, q); B.sucre('fru', 2.6, 2.7 - w, 1, q); }
        });
        D.pill(n[i], x, Y - (v ? 2.0 : 1.95), { al: q, size: v ? .46 : .42, bg: ici ? GOLD : '#fff' });
      });
      const f = [[[-1, 0], [1, 0], 0], [[0, 1], [0, -1], 1], [[1, 0], [-1, 0], 2], [[0, -1], [0, 1], 3]];
      const A = v ? [[-.7, 3.6, .7, 3.6], [3.3, .55, 3.3, -.25], [.7, -3.4, -.7, -3.4], [-3.3, -.25, -3.3, .55]] : [[-3, 2.65, 3, 2.65], [6.3, .55, 6.3, -.35], [3, -2.05, -3, -2.05], [-6.3, -.35, -6.3, .55]];
      A.forEach((a, i) => D.arrow(...a, seg(t, i < 3 ? b[i + 1] - .5 : b[4] - .4, i < 3 ? b[i + 1] : b[4]), VIOLET, .14));
    }
  };
}

/* the drawing of the exercise "Name the parts": an open enzyme, a substrate arriving, the two together */
const PLANCHES = {
  plan: d => B.sur(d, () => {
    const z = .62; B.serie('suc', 0, -6.2, -.7, z); B.duo('glc', 'fru', 0, 1.2, .62 * 1.3); D.arrow(-2.2, 1.0, -3.4, .4, 1, VIOLET, .12);
    B.serie('suc', 1, 6.2, -.7, z); B.duo('glc', 'fru', 6.2, -.7 + .62 * .95, .62); D.arrow(2.2, 1.0, 3.4, .4, 1, VIOLET, .12);
  })
};
