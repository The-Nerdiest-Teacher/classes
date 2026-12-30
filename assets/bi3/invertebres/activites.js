/* two simulations: reading a stream from the animals on its bottom, and why an insect cannot be giant. IVinsecte and IVver are in film.js */
const ACTIVITES = {
  /* a net swept along the bottom: who is still there, at this pollution and this temperature */
  riviere(r) {
    /* name, photo, EPT?, pollution it still takes, temperature it still takes, how much it likes stones */
    const T = [
      { n: ['l’éphémère', 'the mayfly'], ph: 'ephemere', ept: 1, p: 3.2, tm: 20, pierre: 1, nb: 14 },
      { n: ['le trichoptère', 'the caddisfly'], ph: 'phrygane', ept: 1, p: 4.4, tm: 22, pierre: 1, nb: 12 },
      { n: ['la libellule', 'the dragonfly'], ph: 'libellule', ept: 0, p: 6.6, tm: 26, pierre: .4, nb: 7 },
      { n: ['le dytique', 'the diving beetle'], ph: 'dytique', ept: 0, p: 7.0, tm: 27, pierre: .2, nb: 6 },
      { n: ['la sangsue', 'the leech'], ph: 'sangsue', ept: 0, p: 9.6, tm: 30, pierre: -.6, nb: 10, f: .62, rot: 1.3 },
      { n: ['le ver', 'the worm'], ph: 'lombric', ept: 0, p: 10.5, tm: 30, pierre: -.8, nb: 16, f: .9 }
    ];
    /* how many of each the net brings up: 0 when the water is past what the group takes */
    const combien = (i, P, Tp, vase) => {
      const o = T[i];
      const fp = cl((o.p - P) / 2.2), ft = cl((o.tm - Tp) / 4), fs = cl(.5 + (vase ? -o.pierre : o.pierre) * .5);
      return Math.round(o.nb * fp * ft * (.35 + .65 * fs));
    };
    const total = (P, Tp, vase) => T.reduce((s, _o, i) => s + combien(i, P, Tp, vase), 0);
    const ept = (P, Tp, vase) => T.reduce((s, o, i) => s + (o.ept ? combien(i, P, Tp, vase) : 0), 0);
    const pourEPT = (P, Tp, vase) => { const n = total(P, Tp, vase); return n ? 100 * ept(P, Tp, vase) / n : 0; };
    Bio.simu(r, {
      nom: ['Un coup de filet au fond d’un ruisseau : tu choisis la pollution, la température et le fond, et tu regardes qui reste', 'One sweep of the net along a stream bottom: you choose the pollution, the temperature and the bottom, and you see who is left'],
      taille: [20, 8.8], tel: [11.2, 13.2],
      reglages: [
        { id: 'P', nom: ['Pollution de l’eau', 'Water pollution'], min: 0, max: 10, pas: 1, v: 2, lu: q => [q + ' sur 10', q + ' out of 10'] },
        { id: 'T', nom: ['Température de l’eau', 'Water temperature'], min: 4, max: 28, pas: 1, v: 14, lu: q => [q + ' °C', q + ' °C'] }
      ],
      choix: [{ id: 'f', nom: ['Le fond', 'The bottom'], options: [['des pierres', 'stones'], ['de la vase', 'mud']], v: 0 }],
      recommencer: true, avance: 0,
      essais: [
        { nom: 'clean and cool', regle: { P: 0, T: 10, f: 0 }, avance: 6 },
        { nom: 'dirty, mud', regle: { P: 8, T: 22, f: 1 }, avance: 6 },
        { nom: 'warm but clean', regle: { P: 1, T: 26, f: 0 }, avance: 6 },
        { nom: 'middling', regle: { P: 5, T: 18, f: 0 }, avance: 6 }
      ],
      etat: V => ({ t: 0 }),
      pas: (dt, V, E) => { E.t += Math.min(.5, dt); },
      dessin: (t, V, E) => {
        const v = D.v, _ = Bio._, vase = V.f === 1, P = V.P, Tp = V.T;
        const sx = v ? 0 : -4.6, sy = v ? 3.4 : .2, sw = v ? 10.4 : 9.6, sh = v ? 5.4 : 6.2;
        D.plaque(sx, sy, sw, sh, vase ? '#cbbfa6' : '#cfe0e6', 1, .2);
        for (let i = 0; i < 26; i++) {
          const x = sx - sw / 2 + .4 + hasard(i * 3) * (sw - .8), y = sy - sh / 2 + .3 + hasard(i * 5) * (sh - .6);
          if (vase) D.ball_([x, y], .10 + .12 * hasard(i), '#a99a7e', .5);
          else D.ball_([x, y], .16 + .22 * hasard(i), melange('#9aa8ac', '#c6d2d6', hasard(i * 7)), .55);
        }
        for (let i = 0; i < 6; i++) { const u = mod(t * .18 + i * .17, 1); D.ligne([[sx - sw / 2 + u * sw, sy + sh / 2 - .25], [sx - sw / 2 + u * sw + .8, sy + sh / 2 - .25]], '#ffffff', .07, .45); }
        const C = T.map((_o, i) => combien(i, P, Tp, vase));
        T.forEach((o, i) => {
          if (!C[i]) return;
          const x = sx - sw / 2 + sw * ((i % 3) + .5) / 3, y = sy + sh / 2 - sh * (Math.floor(i / 3) + .55) / 2;
          Bio.img(o.ph, x, y, (v ? 2.6 : 2.4) * (o.f || 1), { al: .95, flotte: i < 2 ? 1 : 0, rot: o.rot || 0 });
          D.pill(_(o.n[0] + ' × ' + C[i], o.n[1] + ' × ' + C[i]), x, y - (v ? 1.2 : 1.1), { al: 1, size: v ? .30 : .32, bg: o.ept ? '#d9efdf' : '#efe2cf', fg: o.ept ? '#1d5c33' : '#6b4421', w: v ? 3.2 : 2.9 });
        });
        if (!C.some(n => n)) D.pill(_('le filet revient vide', 'the net comes up empty'), sx, sy, { al: 1, size: v ? .42 : .48, bg: '#f8ddd8', fg: '#8f1f1b' });
        const q = pourEPT(P, Tp, vase), n = T.filter((_o, i) => C[i]).length;
        const nx = v ? 0 : 5.6, ny = v ? -.1 : 3.5, pw = v ? 9.8 : 7.8, pas = v ? 1.1 : 1.4;
        [[_('groupes trouvés', 'groups found'), String(n) + ' / 6', '#1f3f9e'],
        [_('bestioles au filet', 'animals in the net'), String(total(P, Tp, vase)), '#6d4800'],
        [_('part des EPT', 'share of EPT'), Math.round(q) + ' %', q >= 40 ? '#1d5c33' : q >= 15 ? '#6d4800' : '#8f1f1b']].forEach(([s2, val, cc], i) => {
          const y = ny - i * pas;
          D.plaque(nx, y, pw, v ? 1.05 : 1.2, '#ffffff', .92, .22);
          D.big(s2, nx - pw / 2 + .35, y - (v ? .12 : .14), v ? .36 : .42, 1, { c: '#3b4650', w: 600, al: 'left' });
          D.big(val, nx + pw / 2 - .35, y - (v ? .14 : .16), v ? .48 : .56, 1, { c: cc, w: 700, al: 'right' });
        });
        const g = D.graphe(v ? { x: 0, y: -4.5, w: 9.6, h: 2.2, xmin: 0, xmax: 10, ymin: 0, ymax: 60, xs: [0, 5, 10], ys: [0, 30, 60], size: .34, xt: _('pollution', 'pollution'), yt: _('EPT (%)', 'EPT (%)') }
          : { x: 5.6, y: -2.1, w: 7.8, h: 2.3, xmin: 0, xmax: 10, ymin: 0, ymax: 60, xs: [0, 2, 4, 6, 8, 10], ys: [0, 30, 60], size: .38, xt: _('pollution de l’eau', 'water pollution'), yt: _('EPT (%)', 'EPT (%)') });
        g.axes(1);
        g.trace(Array.from({ length: 41 }, (_x, i) => [i / 4, pourEPT(i / 4, Tp, vase)]), '#2a6fb0', 1e9, 1);
        D.ball(q >= 40 ? '#1d5c33' : '#b23a2e', ...g.P(P, Math.min(60, q)), .17, 1);
      },
      dit: (V, E) => {
        const vase = V.f === 1, q = Math.round(pourEPT(V.P, V.T, vase)), n = T.filter((_o, i) => combien(i, V.P, V.T, vase)).length;
        if (!n) return ['Rien ne vit plus sur ce fond : ni sensibles, ni tolérants.', 'Nothing lives on this bottom any more: neither sensitive nor tolerant groups.'];
        if (q >= 40) return ['Les EPT font ' + q + ' % de la récolte, et tu trouves ' + n + ' groupes : une eau de bonne qualité.', 'EPT are ' + q + '% of the catch, and you find ' + n + ' groups: water of good quality.'];
        if (q >= 15) return ['Les EPT ne font que ' + q + ' % de la récolte : l’eau est moyenne, les sensibles commencent à partir.', 'EPT are only ' + q + '% of the catch: the water is middling, the sensitive groups are starting to leave.'];
        return ['Presque plus d’EPT (' + q + ' %) : il reste surtout des tolérants, signe d’une eau de mauvaise qualité.', 'Almost no EPT left (' + q + '%): mostly tolerant groups remain, a sign of poor water quality.'];
      }
    });
  },

  /* the same insect, made bigger: mass follows the cube, leg strength the square */
  taille(r) {
    const MASSE = L => .2 * L * L * L;              /* grams, 0.2 g at 1 cm */
    const FORCE = L => 2.0 * L * L;                 /* grams it can carry, 2 g at 1 cm */
    const POIDS = (L, eau) => MASSE(L) * (eau ? .12 : 1);   /* in water, most of the weight is carried by the water */
    const RAPPORT = (L, eau) => FORCE(L) / POIDS(L, eau);
    Bio.simu(r, {
      nom: ['Le même insecte, agrandi sans changer de forme : la masse suit le cube de la taille, la force des pattes suit le carré', 'The same insect, made bigger without changing shape: mass follows the cube of its size, leg strength follows the square'],
      taille: [20, 8.8], tel: [11.2, 13.2],
      reglages: [
        { id: 'L', nom: ['Longueur du corps', 'Body length'], min: 1, max: 30, pas: 1, v: 3, lu: q => [q + ' cm', q + ' cm'] }
      ],
      choix: [{ id: 'm', nom: ['Il vit', 'It lives'], options: [['sur terre', 'on land'], ['dans l’eau', 'in water']], v: 0 }],
      recommencer: true, avance: 0,
      essais: [
        { nom: 'small, on land', regle: { L: 2, m: 0 }, avance: 6 },
        { nom: 'ten centimetres, on land', regle: { L: 10, m: 0 }, avance: 6 },
        { nom: 'thirty centimetres, on land', regle: { L: 30, m: 0 }, avance: 6 },
        { nom: 'thirty centimetres, in water', regle: { L: 30, m: 1 }, avance: 6 }
      ],
      etat: V => ({ t: 0 }),
      pas: (dt, V, E) => { E.t += Math.min(.5, dt); },
      dessin: (t, V, E) => {
        const v = D.v, _ = Bio._, eau = V.m === 1, L = V.L, rap = RAPPORT(L, eau), tient = rap >= 1;
        const sx = v ? 0 : -5.0, sy = v ? 3.4 : .2, sw = v ? 10.4 : 9.0, sh = v ? 5.6 : 6.4;
        D.plaque(sx, sy, sw, sh, eau ? '#dceef4' : '#eef2e6', 1, .2);
        if (eau) for (let i = 0; i < 7; i++) { const u = mod(t * .2 + i * .14, 1); D.ball_([sx - sw / 2 + .6 + hasard(i * 3) * (sw - 1.2), sy - sh / 2 + u * sh], .09, '#9fcfe4', .6 * (1 - u)); }
        const ech = (v ? 3.6 : 4.2) / 30;                 /* drawing units per centimetre */
        const s = Math.max(.28, L * ech / 1.35);          /* IVinsecte draws a body about 1.35 s long */
        D.ligne([[sx - sw / 2 + .5, sy - sh / 2 + .5], [sx - sw / 2 + .5 + 30 * ech, sy - sh / 2 + .5]], '#8a949a', .06, .8);
        for (let i = 0; i <= 3; i++) D.ligne([[sx - sw / 2 + .5 + i * 10 * ech, sy - sh / 2 + .5], [sx - sw / 2 + .5 + i * 10 * ech, sy - sh / 2 + .3]], '#8a949a', .05, .8);
        D.big('30 cm', sx - sw / 2 + .5 + 30 * ech + (v ? .7 : .8), sy - sh / 2 + .45, v ? .32 : .34, .9, { c: '#5a666c', w: 600, al: 'left' });
        D.groupe(1, () => {
          D.tourne(sx, sy + (tient ? .3 : -.1), tient ? 0 : .12, () => {
            IVinsecte(sx, sy + (tient ? .3 : -.1) - s * .3, s, 1, t, tient ? '#4f7a3a' : '#7a6a3a');
          });
        });
        if (!tient) D.pill(eau ? _('trop lourd, même dans l’eau', 'too heavy, even in water') : _('les pattes ne le portent plus', 'its legs cannot carry it any more'), sx, sy + sh / 2 - .5, { al: 1, size: v ? .36 : .42, bg: '#f8ddd8', fg: '#8f1f1b' });
        const nx = v ? 0 : 5.6, ny = v ? -.1 : 3.5, pw = v ? 9.8 : 7.8, pas = v ? 1.1 : 1.4;
        const nb = x => (x < 100 ? x.toFixed(1) : String(Math.round(x))).replace('.', _(',', '.'));
        [[_('masse du corps', 'body mass'), nb(MASSE(L)) + ' g', '#6d4800'],
        [_('ce que les pattes portent', 'what the legs can carry'), nb(FORCE(L)) + ' g', '#1f3f9e'],
        [_('fois son propre poids', 'times its own weight'), (rap >= 10 ? String(Math.round(rap)) : rap.toFixed(1).replace('.', _(',', '.'))) + ' ×', tient ? '#1d5c33' : '#8f1f1b']].forEach(([s2, val, cc], i) => {
          const y = ny - i * pas;
          D.plaque(nx, y, pw, v ? 1.05 : 1.2, '#ffffff', .92, .22);
          D.big(s2, nx - pw / 2 + .35, y - (v ? .12 : .14), v ? .36 : .42, 1, { c: '#3b4650', w: 600, al: 'left' });
          D.big(val, nx + pw / 2 - .35, y - (v ? .14 : .16), v ? .48 : .56, 1, { c: cc, w: 700, al: 'right' });
        });
        const g = D.graphe(v ? { x: 0, y: -4.5, w: 9.6, h: 2.2, xmin: 1, xmax: 30, ymin: 0, ymax: 12, xs: [1, 10, 20, 30], ys: [0, 1, 6, 12], size: .34, xt: _('longueur (cm)', 'length (cm)'), yt: _('× son poids', '× its weight') }
          : { x: 5.6, y: -2.1, w: 7.8, h: 2.2, xmin: 1, xmax: 30, ymin: 0, ymax: 12, xs: [1, 5, 10, 20, 30], ys: [0, 1, 6, 12], size: .38, xt: _('longueur du corps (cm)', 'body length (cm)'), yt: _('× son poids', '× its weight') });
        g.axes(1);
        g.trace([[1, 1], [30, 1]], '#b23a2e', 1e9, .5);
        g.trace(Array.from({ length: 60 }, (_x, i) => { const l = 1 + i * 29 / 59; return [l, Math.min(12, RAPPORT(l, eau))]; }), '#2a6fb0', 1e9, 1);
        D.ball(tient ? '#1d5c33' : '#b23a2e', ...g.P(L, Math.min(12, rap)), .17, 1);
      },
      dit: (V, E) => {
        const eau = V.m === 1, L = V.L, rap = RAPPORT(L, eau), m = MASSE(L);
        const mf = m < 100 ? m.toFixed(1) : String(Math.round(m)), rf = rap >= 10 ? String(Math.round(rap)) : rap.toFixed(1);
        const mfr = mf.replace('.', ','), rfr = rf.replace('.', ',');
        if (rap >= 1) return ['À ' + L + ' cm, il pèse ' + mfr + ' g et ses pattes portent ' + rfr + ' fois son poids' + (eau ? ', aidées par l’eau.' : '.'), 'At ' + L + ' cm it weighs ' + mf + ' g and its legs carry ' + rf + ' times its weight' + (eau ? ', helped by the water.' : '.')];
        return ['À ' + L + ' cm, il pèse ' + mfr + ' g : ses pattes ne portent plus que ' + rfr + ' fois son poids' + (eau ? ', même dans l’eau.' : '. Dans l’eau, il tiendrait encore.'), 'At ' + L + ' cm it weighs ' + mf + ' g: its legs now carry only ' + rf + ' times its weight' + (eau ? ', even in water.' : '. In water it would still manage.')];
      }
    });
  }
};
