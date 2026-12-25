/* the zinc-copper cell in its usual place. o goes to El.cellule; use = 0 to 1, how much the cell has been used */
const daniell = (t, o = {}) => { const v = D.v, u = o.use || 0; return El.cellule({ x: 0, y: v ? -5.3 : -3.9, dx: v ? 2.75 : 3.5, h: v ? 3.9 : 4.0, ym: v ? 1.75 : 3.0, wm: v ? 2.3 : 2.6, t, valeur: Ch.nombre(El.tension(1.10, 2, u), 2) + ' V', ...o, g: { m: 'Zn', c: El.SOL.Zn, ion: 'Zn²⁺', ronge: .9 * u, ...(o.g || {}) }, d: { m: 'Cu', c: melange(El.SOL.Cu, '#dbe8f5', .9 * u), ion: 'Cu²⁺', ci: '#2f86e0', depot: u, ...(o.d || {}) } }); };

function creerFilm({ at, SC, _, LG }) {
  const T = {
    direct: at(0, 0, 'direct'), chaleur: at(0, 0, 'chaleur'), fil0: at(0, 1, 'fil'), pile0: at(0, 2, 'pile'),
    zn: at(1, 0, 'zn'), cu: at(1, 0, 'cu'), fil: at(1, 1, 'fil'), et: at(1, 1, 'eteinte'), plus: at(1, 2, 'plus'), moins: at(1, 2, 'moins'), arret: at(1, 2, 'arret'),
    pont: at(2, 0, 'pont'), bougent: at(2, 1, 'bougent'), allume: at(2, 1, 'allume'), volt: at(2, 2, 'volt'), valeur: at(2, 2, 'valeur'),
    ox: at(3, 0, 'ox'), anode: at(3, 1, 'anode'), neg: at(3, 2, 'neg'), use: at(3, 2, 'use'),
    re: at(4, 0, 're'), cathode: at(4, 1, 'cathode'), pos: at(4, 1, 'pos'), gros: at(4, 2, 'grossit'), palit: at(4, 2, 'palit'),
    e5: at(5, 0, 'e'), jamais: at(5, 1, 'jamais'), ions5: at(5, 1, 'ions'), an: at(5, 2, 'an'), cat: at(5, 2, 'cat'),
    a6: at(6, 0, 'a'), barre: at(6, 0, 'barre'), double: at(6, 1, 'double'), c6: at(6, 2, 'c'),
    cu2: at(7, 0, 'cu2'), zinc7: at(7, 0, 'zinc'), baisse: at(7, 1, 'baisse'), zero: at(7, 1, 'zero'), eq: at(7, 2, 'eq'), dech: at(7, 2, 'dech')
  };
  const dbt = (n, i = 0) => SC[n].beats[i].t0, scene = (t, a, b) => seg(t, a - .1, a + .45) * (b == null ? 1 : 1 - seg(t, b - .35, b + .05)), lab = El.label.bind(El), a_ = (t, m) => seg(t, m - .2, m + .25);
  /* charges that pile up in a solution */
  const amas = (P, plus, al, t) => { for (let i = 0; i < 6; i++) { const a = Ch.errer(i + (plus ? 0 : 9), t, .07), x = P.x - P.s * ((i % 3) * .62 - .05) * (D.v ? .85 : 1) + a[0], y = P.surf - .75 - Math.floor(i / 3) * .85 + a[1]; D.ball(plus ? '#e2574c' : '#4c78ee', x, y, D.v ? .27 : .3, al * seg(al, 0, 1), plus ? '+' : '−', { ts: 1.35, tc: '#fff' }); } };

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, b1 = dbt(0, 1), al = scene(t, s), k = lin(t, T.direct, SC[0].t1), h = v ? 4.6 : 4.7, x = v ? 0 : -5.6, y = v ? -5.2 : -3.7, f = seg(t, b1, b1 + .5), a = al * (v ? 1 - f : 1), c = seg(t, T.chaleur - .3, T.chaleur + .3);
      for (let i = 0; i < 5; i++) { const q = mod(t * .35 + i / 5, 1), X = x + (i - 2) * h * .16; D.ligne(Array.from({ length: 12 }, (_, j) => [X + .13 * Math.sin(j * .9 + t * 3 + i), y + h * 1.29 + q * (v ? .9 : .5) + j * (v ? .09 : .075)]), '#ef7d3a', .08, a * c * bump(q, 0, 1) * .8); }
      El.bain(x, y, h, { m: 'Zn', c0: El.SOL.Cu, c1: '#dbe8f5', cd: '#9a5636', k: .75 * k, al: a }); for (let i = 0; i < 6; i++) { const g = mod(t * .4 + i / 6, 1), e = i % 2 ? 1 : -1; El.saut([x + e * .2, y + h * (.2 + .4 * hasard(i))], [x + e * h * .33, y + h * (.15 + .4 * hasard(i + 4))], g, a * a_(t, T.direct), e * -.4, 1.1); }
      lab(_('chaleur perdue', 'wasted heat'), x + (v ? 3.6 : 3.9), y + h * 1.34, a * c, '#ffd9b8', .48);
      if (f > 0) { const X = v ? 0 : 4.8, Y = v ? -2.4 : -3.2, g = al * f, dx = v ? 3.2 : 3.4, H = v ? 4.2 : 3.4; El.plaque('Zn', X - dx, Y, 1.2, H, { al: g, niveau: 0, nom: 'Zn' }); El.plaque('Cu', X + dx, Y, 1.2, H, { al: g, niveau: 0, nom: 'Cu' }); const yt = Y + H + (v ? 1.6 : 1.1), W = El.coude([[X - dx, Y + H - .1], [X - dx, yt], [X - .2, yt], [X - .2, yt + .3]], .6), W2 = El.coude([[X + .2, yt + .3], [X + .2, yt], [X + dx, yt], [X + dx, Y + H - .1]], .6), q = seg(t, T.fil0 - .4, T.fil0 + .4); El.fil(W, { al: g * q }); El.fil(W2, { al: g * q }); const p = a_(t, T.pile0); El.ampoule(X, yt + 1.35 - (v ? 0 : 0), v ? .85 : .72, p, g * q); for (const w of [W, W2]) El.courant(w, t, { al: g * q, v: 1.25, pas: 1.0 }); }
    },

    1(t) {
      const v = D.v, s = SC[1].t0, b1 = dbt(1, 1), al = scene(t, s), f = seg(t, T.fil - .4, T.fil + .5), p = a_(t, T.plus), m = a_(t, T.moins), depart = bump(t, dbt(1, 2) - .3, T.plus + .6) || 0; const R = daniell(t, { al, appareil: f > .02 ? 'ampoule' : false, fil: f, pont: 0, marche: 0, evt: false, ions: 1 - Math.max(p, m) * .9 });
      if (depart > 0) for (const w of [R.G, R.R]) El.courant(w, (t - T.plus) * .6, { al: al * depart * .9, v: 1, pas: 1.6 });
      amas(R.g, true, al * p, t); amas(R.d, false, al * m, t); const a = a_(t, T.arret); if (a > 0) D.croix((R.g.xe - .2) / 2 - .1, R.yf, .42, al * a, RED), D.croix((R.d.xe + .2) / 2 + .1, R.yf, .42, al * a, RED);
      lab(_('zinc dans Zn²⁺', 'zinc in Zn²⁺'), R.g.x - (v ? -.1 : 3.8), v ? .55 : -1.2, al * a_(t, T.zn) * (v ? 1 - f : 1), '#ffffff', .5); lab(_('cuivre dans Cu²⁺', 'copper in Cu²⁺'), R.d.x + (v ? -.1 : 3.9), v ? .55 : -1.2, al * a_(t, T.cu) * (v ? 1 - f : 1), '#ffffff', .5);
      lab(_('trop de +', 'too many +'), R.g.x - (v ? -.1 : 3.8), v ? 3.9 : -2.6, al * p, El.OX, .5); lab(_('trop de −', 'too many −'), R.d.x + (v ? -.1 : 3.9), v ? 3.9 : -2.6, al * m, El.RE, .5); lab(_('rien ne passe', 'nothing flows'), v ? 0 : 5.2, v ? 4.95 : 3.2, al * a_(t, T.et), '#e4e6ee', .56);
    },

    2(t) {
      const v = D.v, s = SC[2].t0, b2 = dbt(2, 2), al = scene(t, s), q = seg(t, T.pont - .5, T.pont + .4), g = seg(t, T.bougent - .2, T.allume), m = seg(t, T.allume - .3, T.allume + .3), vo = t > T.volt - .1, coupe = seg(t, T.volt - .35, T.volt - .1) * (1 - seg(t, T.volt - .1, T.volt + .2)), W = seg(t, T.valeur - .5, T.valeur);
      const R = daniell(t, { al, appareil: vo ? 'volt' : 'ampoule', pont: q, migre: vo ? 0 : Math.max(g, .01) * q, marche: vo ? 0 : m, evt: !vo, ions: L(.15, 1, g), valeur: Ch.nombre(1.10 * W, 2) + ' V' }); amas(R.g, true, al * (1 - g), t); amas(R.d, false, al * (1 - g), t); if (vo) D.land(0, R.appareil[1], seg(t, T.volt - .1, T.volt + .9), GOLD, 3);
      if (!v) { D.nom(_('pont salin', 'salt bridge'), 6.9, 2.6, [1.6, R.pont[1] + .15], { al: al * q * (1 - seg(t, T.bougent + 1, T.bougent + 1.5)), size: .56 }); lab('KNO₃', 6.9, 1.6, al * q * (1 - seg(t, T.bougent + 1, T.bougent + 1.5)), '#ffffff', .48); D.big('1,10 V'.replace(',', LG === 'en' ? '.' : ','), 7.6, 2.6, 1.0, al * a_(t, T.valeur)); lab(_('entre les deux métaux', 'between the two metals'), 7.6, 1.5, al * a_(t, T.valeur), '#ffffff', .44); }
      else { lab(_('pont salin, avec KNO₃', 'salt bridge, with KNO₃'), 0, 4.2, al * q * (1 - seg(t, T.volt - .4, T.volt)), '#ffffff', .5); D.big('1,10 V'.replace(',', LG === 'en' ? '.' : ','), 0, 4.2, 1.0, al * a_(t, T.valeur)); }
    },

    3(t) { cote(t, 3, -1); },
    4(t) { cote(t, 4, 1); },

    5(t) {
      const v = D.v, s = SC[5].t0, al = scene(t, s), b1 = dbt(5, 1), b2 = dbt(5, 2), k = seg(t, b1 - .2, b1 + .4), R = daniell(t, { al, appareil: 'ampoule', migre: 1, e: 1, use: .15 }), Y = v ? 3.75 : 3.15, e = a_(t, T.e5) * al, j = a_(t, T.jamais), io = a_(t, T.ions5), an = a_(t, T.an), ca = a_(t, T.cat);
      const yl = v ? 3.9 : R.yf + 1.15, x0 = v ? 3.6 : 5.0; D.arrow(-x0, yl, -(v ? 1.5 : 1.75), yl, e, '#d6a400', .2); D.arrow(v ? 1.5 : 1.75, yl, x0, yl, e, '#d6a400', .2); lab(_('électrons', 'electrons'), v ? 0 : -8.0, v ? 3.9 : yl, e, El.E, .52);
      const yp = R.pont[1]; D.croix(0, yp, .01, 0); if (!v) { lab(_('dans le pont : des ions', 'in the bridge: ions'), 8.4, .6, al * io, '#ffffff', .5); }
      else lab(_('dans le pont : des ions', 'in the bridge: ions'), 0, 5.1, al * io, '#ffffff', .46);
      const ya = R.pont[1] - (v ? .95 : 1.0), xa = v ? .25 : .35, l = v ? 1.05 : 1.5; D.arrow(-xa, ya, -xa - l, ya, al * an, '#1f55e0', .17); D.arrow(xa, ya, xa + l, ya, al * ca, '#c2262e', .17); lab(_('anions', 'anions'), v ? -.98 : -1.4, ya - .75, al * an, El.RE, v ? .4 : .48); lab(_('cations', 'cations'), v ? .98 : 1.4, ya - (v ? 1.5 : .75), al * ca, El.OX, v ? .4 : .48);
      if (!v) { lab(_('davantage de Zn²⁺', 'more Zn²⁺'), -8.0, -1.6, al * an, '#ffffff', .5); lab(_('moins de Cu²⁺', 'less Cu²⁺'), 8.0, -1.6, al * ca, '#ffffff', .5); lab(_('anode', 'anode'), -8.0, -3.0, al, El.OX, .52); lab(_('cathode', 'cathode'), 8.0, -3.0, al, El.RE, .52); }
    },

    6(t) {
      const v = D.v, s = SC[6].t0, al = scene(t, s), M = [['Zn', T.a6], ['|', T.barre], ['Zn²⁺', T.a6 + .9], ['||', T.double], ['Cu²⁺', T.c6 + .3], ['|', T.c6 + .8], ['Cu', T.c6 + 1.1]], z = v ? .92 : 1.5, W = [1.9, .6, 4.0, 1.6, 4.0, .6, 1.9].map(w => w * (v ? .70 : 1.22)), tot = W.reduce((a, b) => a + b, 0), y = v ? -.6 : -1.5, H = v ? 4.6 : 4.2, yn = v ? 3.4 : 2.0, bord = (i, e) => P[i] + e * W[i] / 2; let X = -tot / 2; const P = W.map(w => { const c = X + w / 2; X += w; return c; });
      /* the cell drawn as a strip, piece under its symbol */
      const a = i => .22 + .78 * a_(t, M[i][1]);
      D.plaque((bord(1, -1) + bord(2, 1)) / 2, y, W[1] + W[2], H * .86, El.SOL.Zn, al * a(2), .1); D.plaque((bord(4, -1) + bord(5, 1)) / 2, y, W[4] + W[5], H * .86, '#7fbcf2', al * a(4), .1);
      for (let i = 0; i < 5; i++) { const b = Ch.errer(i, t, .14), px = (mod(i * .618 + .2, 1) - .5) * W[2] * .72, py = (i - 2) * H * .16; Ch.ion('Zn²⁺', P[2] + px + b[0], y + py + b[1], v ? .32 : .46, al * a(2)); Ch.ion('Cu²⁺', P[4] - px + b[1], y + py + b[0], v ? .32 : .46, al * a(4), '#2f86e0'); }
      El.plaque('Zn', P[0], y - H / 2, W[0] * .94, H, { al: al * a(0), niveau: 0, nom: '' }); El.plaque('Cu', P[6], y - H / 2, W[6] * .94, H, { al: al * a(6), niveau: 0, nom: '' }); D.plaque(P[3], y, W[3] * .92, H * .86, '#f3f1e4', al * a(3), .06); for (const e of [-1, 1]) D.ligne([[P[3] + e * W[3] * .46, y - H * .45], [P[3] + e * W[3] * .46, y + H * .45]], '#7f8dab', .1, al * a(3)); for (let i = 0; i < 4; i++) { const f = mod(t * .2 + i / 4, 1), c = i % 2; Ch.ion(c ? 'K⁺' : 'NO₃⁻', P[3] + (c ? 1 : -1) * (f - .5) * W[3] * .6, y + (i - 1.5) * H * .2, v ? .24 : .38, al * a(3) * bump(f, -.05, 1.05), c ? '#8a56c0' : '#3f6fd0'); }
      M.forEach(([n, mm], i) => { const k = al * a_(t, mm); if (n[0] === '|') { for (const e of n === '||' ? [-1, 1] : [0]) D.ligne([[P[i] + e * .16 * z, yn - .62 * z], [P[i] + e * .16 * z, yn + .62 * z]], INK, .1 * z, k); D.land(P[i], yn, seg(t, mm - .1, mm + .9), GOLD, 1); } else D.big(n, P[i], yn, z, k, { note: false }); });
      const ya = v ? 4.9 : 3.75; lab(_('anode', 'anode'), (P[0] + P[2]) / 2, ya, al * a_(t, T.a6), El.OX, .5); lab(_('pont salin', 'salt bridge'), P[3], v ? ya - 9.0 : ya, al * a_(t, T.double), '#ffffff', .46); lab(_('cathode', 'cathode'), (P[4] + P[6]) / 2, ya, al * a_(t, T.c6), El.RE, .5);
    },

    7(t) {
      const v = D.v, s = SC[7].t0, al = scene(t, s), u = lin(t, s + .6, T.zero + .1), k = u * 1.0, E = El.tension(1.10, 2, k), vit = cl(E / 1.1), x = v ? 0 : -4.6;
      const R = daniell(t, { al, x, use: k * .97, appareil: 'ampoule', marche: seg(vit, .02, .5), migre: vit > .05 ? 1 : .01, evt: vit > .3, ions: 1, d: { sans: k > .8 ? [0, 2] : k > .4 ? [0] : [] } });
      const G = D.graphe({ x: v ? .5 : 6.9, y: v ? 4.4 : .4, w: v ? 8.2 : 7.0, h: v ? 1.9 : 4.6, xmax: 1, ymax: 1.2, ys: [0, 1.1], fy: q => Ch.nombre(q, 1), xt: v ? '' : _('Temps', 'Time'), yt: v ? '' : _('Tension (V)', 'Voltage (V)'), size: .38 }); G.axes(al); if (v) D.big(_('tension (V)', 'voltage (V)'), .5, 4.35, .42, al, { w: 600 }); G.trace(q => El.tension(1.10, 2, q), '#1f55e0', Math.max(.002, k), al); G.point(k, E, '#1f55e0', al);
      lab(_('équilibre : 0 V', 'equilibrium: 0 V'), v ? 0 : 6.6, v ? 5.05 - 2.1 : -3.35, al * a_(t, T.eq), El.OR, .5);
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, al = scene(t, s), m = (i, x) => at('bilan', i, x), R = daniell(t, { al, appareil: 'ampoule', migre: a_(t, m(1, 'pont')) + .01, use: .3, marche: 1 }), X = v ? 2.75 : 8.1, Y = v ? 4.7 : 1.6;
      for (const [e, mm, n, r, bg] of [[-1, m(0, 'a'), _('anode', 'anode'), _('oxydation', 'oxidation'), El.OX], [1, m(0, 'c'), _('cathode', 'cathode'), _('réduction', 'reduction'), El.RE]]) { const k = al * a_(t, mm); lab(n, e * X, Y, k, bg, .6); lab(r, e * X, Y - 1.1, k, '#ffffff', .5); }
      if (!v) { lab(_('fil : électrons', 'wire: electrons'), -8.1, -2.2, al * a_(t, m(1, 'fil')), El.E, .5); lab(_('pont : ions', 'bridge: ions'), 8.1, -2.2, al * a_(t, m(1, 'pont')), '#ffffff', .5); } else { lab(_('fil : électrons', 'wire: electrons'), -2.75, 2.45, al * a_(t, m(1, 'fil')), El.E, .4); lab(_('pont : ions', 'bridge: ions'), 2.75, 2.45, al * a_(t, m(1, 'pont')), '#ffffff', .4); }
    }
  };

  /* steps 3 and 4: one side of the cell. e = -1 anode, 1 cathode */
  function cote(t, n, e) {
    const v = D.v, s = SC[n].t0, fin = SC[n].t1, al = scene(t, s), g = e < 0, q0 = g ? T.ox : T.re, q1 = g ? T.anode : T.cathode, q2 = g ? T.neg : T.pos, q3 = g ? T.use : T.gros, u = g ? .05 + .5 * seg(t, q3 - 1.2, q3 + .8) : .05 + .75 * seg(t, q3 - 1.2, fin);
    const R = daniell(t, { al, use: u, appareil: 'ampoule', migre: 1, e: 1 }), P = g ? R.g : R.d, X = v ? 0 : e * 8.1; D.ring(P.xe, (P.pied + P.haut) / 2, v ? 2.6 : 2.7, 0, GOLD); const z = al * (1 - 0);
    D.cadreDe(P.xe, (P.pied + P.haut) / 2, P.w + .5, P.haut - P.pied + .5, al * a_(t, q1) * (1 - seg(t, q2 - .3, q2)));
    lab(g ? _('oxydation', 'oxidation') : _('réduction', 'reduction'), X, v ? 5.1 : 2.9, al * a_(t, q0), g ? El.OX : El.RE, .56); El.carte(g ? 'Zn → Zn²⁺ + 2 e⁻' : 'Cu²⁺ + 2 e⁻ → Cu', X, v ? 3.8 : 1.5, v ? 7.6 : 5.0, v ? 1.25 : 1.2, v ? .72 : .54, al * a_(t, q0 + .3), { sorte: g ? 'ox' : 're', lignes: [g ? 'Zn → Zn²⁺ + 2 e⁻' : 'Cu²⁺ + 2 e⁻ → Cu'] });
    lab(g ? _('anode', 'anode') : _('cathode', 'cathode'), v ? P.x + e * .1 : X, v ? .75 : -.1, al * a_(t, q1), '#ffffff', v ? .5 : .66); const b = a_(t, q2); D.ball(g ? '#2b3040' : '#d8322a', v ? P.xe + e * .95 : X, v ? P.haut - .9 : -1.45, v ? .36 : .56, al * b, g ? '−' : '+', { ts: 1.35, tc: '#fff' });
    lab(g ? _('la plaque s’amincit', 'the plate gets thinner') : _('la plaque s’épaissit', 'the plate gets thicker'), v ? e * 2.95 : X, v ? 2.25 : -2.9, al * a_(t, q3), g ? El.OX : El.RE, .44);
  }
}
/* the picture of the exercise "name the parts" */
const PLANCHES = { pile: d => Ch.sur(d, () => { const v = D.v; D.v = 0; El.cellule({ x: 0, y: -3.95, dx: 3.3, h: 3.75, ym: 3.05, wm: 2.4, t: 2.2, migre: 1, valeur: Ch.nombre(1.10, 2) + ' V', evt: false, g: { m: 'Zn', c: El.SOL.Zn, ion: 'Zn²⁺', ronge: .3 }, d: { m: 'Cu', c: '#7fbcf2', ion: 'Cu²⁺', ci: '#2f86e0', depot: .5 } }); D.v = v; }) };
