/* a box battery with two posts (lead-acid): (x, y) = middle of the foot */
const caisse = (x, y, w, h, al, o = {}) => { if (al < .01) return; const c = o.c || '#2f3b55'; D.pic('ombre', x, y, w * 1.25, al * .5, 0, .13); D.plaque(x, y + h * .42, w, h * .84, c, al, .12); D.plaque(x, y + h * .42, w * .97, h * .80, clair(c, .14), al, .1); D.plaque(x, y + h * .88, w * 1.03, h * .12, sombre(c, .2), al, .08); for (const [s, q, t] of [[-1, '#2b3040', '−'], [1, '#d8322a', '+']]) { El.cyl(x + s * w * .36, y + h * .99, w * .09, h * .10, '#b7bec9', al, { e: .2 }); if (o.signes !== 0) { D.plaque(x + s * w * .36, y + h * .70, w * .13, w * .13, q, al, .06); D.big(t, x + s * w * .36, y + h * .70, w * .10, al, { c: '#fff', w: 800, note: false }); } else D.big(t, x + s * w * .36, y + h * 1.17, .8, al, { w: 800, note: false, c: s > 0 ? '#c2262e' : INK }); } if (o.nom) D.big(o.nom, x, y + h * .36, o.ts || h * .22, al, { c: '#fff', w: 750, note: false }); };
/* a phone: (x, y) = middle, k = charge from 0 to 1 */
const telephone = (x, y, h, k, al, o = {}) => { if (al < .01) return; const w = h * .52; D.plaque(x + .05, y - .08, w, h, 'rgba(27,22,51,.18)', al, h * .07); D.plaque(x, y, w, h, '#20273a', al, h * .07); D.plaque(x, y, w * .90, h * .90, k > .01 ? '#e9f1fd' : '#3a4256', al, h * .04); const W = w * .56, H = h * .16; D.plaque(x, y, W, H, '#aab4c8', al, H * .2); D.plaque(x, y, W * .94, H * .86, '#ffffff', al, H * .15); if (k > .02) D.plaque(x - W * .47 * (1 - k), y, W * .94 * k, H * .86, k > .2 ? '#35b36b' : '#e0564b', al, H * .15); D.plaque(x + W * .54, y, W * .06, H * .4, '#aab4c8', al, .02); if (k > .01) D.big(Math.round(k * 100) + (LG === 'en' ? '%' : ' %'), x, y + h * .24, h * .11, al, { note: false }); };
/* the inside of an alkaline battery, cut from top to bottom: k = how much has been used */
const alcaline = (x, y, h, al, k = 0, t = 0) => { if (al < .01) return; const w = h * .56; D.pic('ombre', x, y - h * .52, w * 1.5, al * .5, 0, .16); D.plaque(x, y + h * .515, w * .32, h * .06, '#cfd5df', al, .05); D.plaque(x, y, w, h, '#8f9bb0', al, .14); D.plaque(x, y, w * .94, h * .965, '#dfe5ef', al, .1); D.plaque(x, y + h * .01, w * .88, h * .90, melange('#30333c', '#5b4a3f', k), al, .08); D.plaque(x, y + h * .02, w * .54, h * .84, '#f6f1df', al, .06); D.plaque(x, y + h * .02, w * .48, h * .82, melange('#aeb8cc', '#eef0f4', k), al, .05); for (let i = 0; i < 46; i++) D.ball(melange('#8d99b4', '#f3f4f8', cl(k * 1.4 - hasard(i) * .4)), x + (hasard(i + 3) - .5) * w * .44, y + h * .02 + (hasard(i + 30) - .5) * h * .78, .03 * h * (.5 + .6 * hasard(i + 7)), al); D.plaque(x, y - h * .10, w * .07, h * .78, '#d8b04a', al, .04); D.plaque(x, y - h * .485, w * .72, h * .05, '#b7bec9', al, .04); };
/* one lead-acid cell: k = 0 charged, 1 empty; s = 1 it gives current, -1 it is being charged */
const plomb = (x, y, w, h, al, k, t, s, o = {}) => { if (al < .01) return {}; const e = .28, S = y + h * .84, xa = x - w * .27, xc = x + w * .27, W = w * .15, H = h * 1.02, pied = y + h * .14, L_ = (n, X, c) => El.plaque(c, X, pied, W, H, { al, niveau: .74, depot: Math.max(.0, k * .9), cd: '#f2f4f8', grains: 60, nom: n, nomY: .90, ts: Math.min(.46, W * .42) }); L_('Pb', xa, '#7d869c'); L_('PbO₂', xc, '#6d4632');
  const g = D.g; g.globalAlpha = al * L(.42, .22, k); g.fillStyle = melange('#e8d98a', '#cfe3f7', k); g.fillRect(D.X(x - w / 2 + e / 2), D.Y(S), (w - e) * D.u, (S - y) * D.u); g.globalAlpha = 1;
  const N = [['SO₄²⁻', '#c9a21f'], ['H⁺', '#e2574c'], ['H⁺', '#e2574c']]; for (let i = 0; i < 8; i++) { const [n, c] = N[i % 3], b = Ch.errer(i, t, .16), eau = k * 8 > i + .5, X = x + ((i % 3) - 1) * w * .105 + b[0] + (i % 2 ? .1 : -.1), Y = y + h * (.10 + .095 * i * .95) + b[1]; Ch.ion(eau ? 'H₂O' : n, X, Y, (n.length > 3 ? .34 : .27) * (o.z || 1), al, eau ? '#5fa8e8' : c); }
  D.ligne([[x - w / 2, y + h], [x - w / 2, y], [x + w / 2, y], [x + w / 2, y + h]], '#8a97b2', .12, al); return { xa, xc, haut: pied + H, S }; };

function creerFilm({ at, SC, _, LG }) {
  const T = {
    tel: at(0, 0, 'tel'), auto: at(0, 0, 'auto'), manette: at(0, 0, 'manette'), dedans: at(0, 1, 'dedans'),
    jet: at(1, 0, 'jet'), rech: at(1, 1, 'rech'), sens: at(1, 2, 'sens'),
    zn: at(2, 0, 'zn'), mn: at(2, 0, 'mn'), pate: at(2, 1, 'pate'), volt: at(2, 2, 'volt'), sec: at(2, 2, 'finie'),
    six: at(3, 0, 'six'), pb: at(3, 1, 'pb'), pbo: at(3, 1, 'pbo'), blanc: at(3, 2, 'blanc'), eau3: at(3, 2, 'eau'),
    moteur: at(4, 0, 'moteur'), inv: at(4, 0, 'inv'), neuf: at(4, 1, 'neuf'), lourd: at(4, 2, 'lourd'),
    li: at(5, 0, 'li'), couches: at(5, 0, 'couches'), dech: at(5, 1, 'dech'), charge: at(5, 2, 'charge'),
    leger: at(6, 0, 'leger'), v37: at(6, 0, 'v'), cd: at(6, 1, 'cd'), tox: at(6, 1, 'tox'),
    poub: at(7, 0, 'poubelle'), feu: at(7, 0, 'feu'), recy: at(7, 1, 'recy'), kg: at(7, 2, 'kg')
  };
  const dbt = (n, i = 0) => SC[n].beats[i].t0, scene = (t, a, b) => seg(t, a - .1, a + .45) * (b == null ? 1 : 1 - seg(t, b - .35, b + .05)), lab = El.label.bind(El), a_ = (t, m) => seg(t, m - .2, m + .25), V = (x, d = 1) => Ch.nombre(x, d) + ' V';
  const NON = '#f3c9c4';
  const poste = (x, y, k, al) => { D.big(k, x, y, .5, al); };

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, al = scene(t, s), d = a_(t, T.dedans), X = v ? 3.6 : 6.6, y = v ? -3.0 : -2.6; telephone(-X, y + 2.3, v ? 4.0 : 4.6, .8, al * a_(t, T.tel), {}); caisse(0, y, v ? 3.3 : 5.0, v ? 2.7 : 3.8, al * a_(t, T.auto), {}); El.pile(X, y + (v ? 1.7 : 2.0), v ? 3.3 : 4.0, al * a_(t, T.manette), { c: '#c2262e' });
      [[-X, '3,7 V', T.tel], [0, '12 V', T.auto], [X, '1,5 V', T.manette]].forEach(([x, n]) => D.big(LG === 'en' ? n.replace(',', '.') : n, x, v ? 2.6 : 2.9, v ? .66 : .9, al * d)); if (v) D.big('?', 0, 4.4, 1.3, al * d, { c: '#c98a00' });
    },

    1(t) {
      const v = D.v, s = SC[1].t0, al = scene(t, s), X = v ? 2.8 : 5.2, y = v ? -.6 : .15, h = v ? 4.6 : 4.4, k1 = lin(t, T.jet - .4, dbt(1, 1) + 1), r = a_(t, dbt(1, 1) + .2), c0 = mod((t - T.rech) / 5, 2), q = c0 < 1 ? 1 - ez(c0) : ez(c0 - 1), k2 = t < T.rech ? 1 : q; const jauge = (x, k, a, c) => { D.plaque(x, y - h / 2 - .7, 3.2, .5, '#dfe4ee', a, .2); if (k > .02) D.plaque(x - 1.6 * (1 - k), y - h / 2 - .7, 3.2 * k, .5, c, a, .2); };
      El.pile(-X, y, h, al, { c: '#c2262e' }); jauge(-X, 1 - k1, al, '#e0665c'); El.pile(X, y, h, al * r, { c: '#1f7a55' }); jauge(X, k2, al * r, '#35b36b'); lab(_('pile jetable', 'single-use'), -X, y + h / 2 + .9, al * a_(t, T.jet), El.OX, .52); lab(_('rechargeable', 'rechargeable'), X, y + h / 2 + .9, al * a_(t, T.rech), El.VERT, .52);
      const w = v ? 1.35 : 1.9, f = (x, d, a, c) => D.arrow(x - d * w, 0, x + d * w, 0, a, c, .18); const se = a_(t, T.sens); if (!v) { lab(_('réaction dans un seul sens', 'reaction in one direction only'), -X, -3.65, al * se, '#ffffff', .46); lab(_('réaction réversible', 'reversible reaction'), X, -3.65, al * se, '#ffffff', .46); } else { lab(_('un seul sens', 'one way only'), -X, -4.7, al * se, '#ffffff', .44); lab(_('réversible', 'reversible'), X, -4.7, al * se, '#ffffff', .44); }
      if (t > T.rech) { const up = c0 >= 1; lab(up ? _('recharge', 'charging') : _('décharge', 'discharging'), v ? 0 : 0, v ? 4.8 : .2, al * a_(t, T.rech), up ? El.VERT : El.OR, .5); }
    },

    2(t) {
      const v = D.v, s = SC[2].t0, al = scene(t, s), x = v ? -1.2 : -3.0, y = v ? -1.2 : -.35, h = v ? 6.6 : 6.6, k = .15 + .85 * lin(t, T.sec - 1.6, SC[2].t1 - .4), w = h * .56, xf = x + (v ? 3.9 : 5.0), on = 1 - seg(t, T.sec, T.sec + .8), P1 = El.coude([[x, y - h * .51], [x, y - h * .51 - .35], [xf, y - h * .51 - .35], [xf, y - .9]], .4), P2 = El.coude([[xf, y + .9], [xf, y + h * .55 + .30], [x, y + h * .55 + .30], [x, y + h * .54]], .4);
      El.fil(P1, { al }); El.fil(P2, { al }); alcaline(x, y, h, al, k, t); const p = a_(t, T.pate); El.ampoule(xf, y + .35, .75, on * p, al); if (p * on > .02) for (const q of [P1, P2]) El.courant(q, t, { al: al * p * on, v: 1.2, pas: 1.05 });
      const L1 = (n, X, Y, to, a, bg) => { if (v) lab(n, X, Y, al * a, bg, .42); else D.nom(n, X, Y, to, { al: al * a, size: .48, bg }); }; if (!v) { L1(_('zinc (anode)', 'zinc (anode)'), -7.9, .9, [x - w * .12, .4], a_(t, T.zn), El.OX); L1(_('dioxyde de manganèse (cathode)', 'manganese dioxide (cathode)').replace(' (', '|('), -8.0, 2.8, [x - w * .36, 2.2], a_(t, T.mn), El.RE); L1(_('pâte de KOH', 'KOH paste'), -8.0, -1.6, [x - w * .26, -1.4], p, '#ffffff'); }
      else { lab(_('zinc : anode', 'zinc: anode'), -2.6, 5.2, al * a_(t, T.zn), El.OX, .44); lab(_('MnO₂ : cathode', 'MnO₂: cathode'), 2.4, 5.2, al * a_(t, T.mn), El.RE, .44); lab(_('pâte de KOH', 'KOH paste'), 0, 4.2, al * p, '#ffffff', .44); }
      const X = v ? 3.6 : 6.7; D.big(V(1.5), v ? 4.35 : X, v ? 1.6 : 2.4, v ? .62 : 1.2, al * a_(t, T.volt) * on); if (!v) { Ch.eq('Zn + 2 MnO₂ → ZnO + Mn₂O₃', X - .3, -2.6, .56, al * a_(t, T.volt), { larg: 6.9 }); }
      lab(_('à plat', 'dead'), v ? 3.6 : X, v ? -3.0 : 2.4, al * (1 - on), '#e4e6ee', .5);
    },

    3(t) {
      const v = D.v, s = SC[3].t0, b1 = dbt(3, 1), al = scene(t, s), g = seg(t, b1 - .5, b1 + .2), A = al * (1 - g), B = al * g;
      if (A > .01) { const w = v ? 9.4 : 13.0, y = v ? -2.6 : -3.0, h = v ? 4.0 : 4.6, n = a_(t, T.six); caisse(0, y, w, h, A, { signes: 0 }); for (let i = 0; i < 6; i++) { const X = (i - 2.5) * w * .155, q = seg(t, T.six - .5 + i * .16, T.six - .1 + i * .16); D.plaque(X, y + h * .33, w * .135, h * .5, '#f3e9b8', A * q, .06); D.plaque(X - w * .03, y + h * .32, w * .03, h * .42, '#7d869c', A * q, .02); D.plaque(X + w * .03, y + h * .32, w * .03, h * .42, '#6d4632', A * q, .02); } D.big(_('6 × 2 V = 12 V', '6 × 2 V = 12 V'), 0, y + h + 1.5, v ? .9 : 1.1, A * n); }
      if (B > .01) pbCell(t, 1, .08 + .85 * lin(t, T.pbo, SC[3].t1 - .4), B, 3);
    },

    4(t) {
      const v = D.v, s = SC[4].t0, al = scene(t, s), k = .93 - .9 * lin(t, T.inv, T.neuf + .6); pbCell(t, -1, k, al, 4);
    },

    5(t) { ionLi(t, 5); },

    6(t) {
      const v = D.v, s = SC[6].t0, b1 = dbt(6, 1), al = scene(t, s), g = a_(t, b1 + .2);
      const X = v ? 0 : 4.9; telephone(v ? -2.6 : -7.6, v ? 2.3 : .3, v ? 4.8 : 6.0, .85, al * a_(t, T.leger)); D.big(V(3.7), v ? 2.2 : -3.4, v ? 3.2 : 1.6, v ? .95 : 1.2, al * a_(t, T.v37)); lab(_('léger, rechargeable', 'light, rechargeable'), v ? 2.2 : -3.4, v ? 1.9 : .2, al * a_(t, T.leger + .4), El.VERT, v ? .38 : .46);
      if (g > .01) { /* the rolled layers of a nickel-cadmium battery */ const x = v ? -2.4 : 3.6, y = v ? -3.1 : -.6, R = v ? 1.9 : 2.35, q = a_(t, T.cd); const sp = (d, c, w, a) => { const P = []; for (let i = 0; i <= 150; i++) { const f = i / 150, r = R * (.12 + .84 * f) + d, an = f * 6.2832 * 3.6 + t * .15; P.push([x + r * Math.cos(an), y + r * Math.sin(an)]); } D.ligne(P, c, w, a); }; D.ball_([x, y], R * 1.10, '#8792a8', al * g); D.ball_([x, y], R * 1.03, '#eef1f7', al * g); const e = R * .84 / 3.6; sp(-e * .28, '#5f9f7c', e * .30, al * g); sp(e * .06, '#f4eed8', e * .14, al * g); sp(e * .34, '#a5b0bd', e * .30, al * g); D.ball_([x, y], R * .10, '#d8b04a', al * g);
        const XL = v ? 2.6 : 8.2; lab(_('nickel', 'nickel'), XL, y + 1.4, al * q, '#cfe8d9', .48); lab(_('cadmium', 'cadmium'), XL, y + .2, al * q, '#dfe5ec', .48); lab(_('toxique', 'toxic'), XL, y - 1.0, al * a_(t, T.tox), NON, .52); lab('Ni-Cd  ' + V(1.2), v ? x : x, y - R - .75, al * g, '#ffffff', .48); }
    },

    7(t) {
      const v = D.v, s = SC[7].t0, b1 = dbt(7, 1), al = scene(t, s), g = seg(t, b1 - .4, b1 + .2), A = al * (1 - g), B = al * g;
      if (A > .01) { const x = v ? 0 : -4.6, y = v ? -4.6 : -3.4, W = v ? 6.4 : 6.6, H = v ? 5.0 : 4.8, f = a_(t, T.feu); D.ligne([[x - W * .42, y + H], [x - W * .34, y], [x + W * .34, y], [x + W * .42, y + H], [x - W * .42, y + H]], '#6b748a', .14, A, { ferme: 1, plein: '#cfd5e0' }); for (let i = 0; i < 9; i++) { const X = x + (mod(i * .618, 1) - .5) * W * .56, Y = y + .7 + mod(i * .38, 1) * H * .40; D.tourne(X, Y, hasard(i + 5) * 6, () => { if (i % 3) D.plaque(X, Y, 1.3, .8, ['#e7d9b8', '#d5dfee', '#e6c9c4'][i % 3], A, .1); else El.pile(X, Y, 1.7, A, { c: i % 2 ? '#1f55e0' : '#c2262e' }); }); }
        for (let i = 0; i < 3; i++) Ch.flamme(x + (i - 1) * 1.1, y + H * .62, (1.8 + .5 * hasard(i)) * f, t + i, A * f); lab(_('métaux toxiques dans le sol', 'toxic metals in the soil'), v ? 0 : 5.2, v ? 4.6 : 1.2, A * a_(t, T.poub), NON, .5); lab(_('risque d’incendie', 'fire hazard'), v ? 0 : 5.2, v ? 3.4 : -.4, A * f, NON, .5); }
      if (B > .01) { const k = a_(t, T.recy), n = a_(t, T.kg), x0 = v ? 0 : -7.2, y0 = v ? 3.2 : 1.0, M = [[_('acier', 'steel'), '#9aa3b5'], ['zinc', '#8c98b6'], [_('nickel, cobalt', 'nickel, cobalt'), '#4f9f86'], [_('plomb', 'lead'), '#646c84']]; for (const i of [0, 1, 2]) El.pile(x0 + (i - 1) * 1.15, y0, 2.6, B, { c: ['#c2262e', '#1f55e0', '#1f7a55'][i] }); if (v) D.arrow(0, 1.5, 0, .5, B * k, '#12884f', .2); else D.arrow(-4.9, 1.0, -3.2, 1.0, B * k, '#12884f', .2);
        M.forEach(([m, c], i) => { const q = B * seg(t, T.recy + i * .3, T.recy + .5 + i * .3), X = v ? (i % 2 ? 2.7 : -2.7) : -1.0 + i * 3.1, Y = v ? -.9 - Math.floor(i / 2) * 1.9 : 1.2; D.plaque(X, Y, v ? 3.4 : 2.0, v ? .7 : 1.4, c, q, .1); D.plaque(X, Y + (v ? .2 : .45), v ? 3.2 : 1.8, .14, clair(c, .4), q, .05); lab(m, X, Y - (v ? .75 : 1.25), q, '#ffffff', v ? .4 : .42); });
        D.big(_('6,8 millions de kg', '6.8 million kg'), 0, v ? -4.5 : -2.1, v ? .84 : 1.1, B * n, { c: '#0f7a46' }); lab(_('recyclés au Canada en 2024', 'recycled in Canada in 2024'), 0, v ? -5.4 : -3.3, B * n, '#ffffff', v ? .42 : .48); }
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, al = scene(t, s), m = (i, x) => at('bilan', i, x), X = v ? 2.8 : 5.4; El.pile(-X, v ? .6 : .2, 4.4, al * a_(t, m(0, 'jet')), { c: '#c2262e' }); lab(_('jetable', 'single-use'), -X, v ? 3.8 : 3.3, al * a_(t, m(0, 'jet')), El.OX, .54); const r = al * a_(t, m(0, 'rech')); caisse(X, v ? -.2 : -.4, v ? 3.6 : 4.4, v ? 2.4 : 2.9, r); telephone(X, v ? -2.4 : -2.5, v ? 2.6 : 2.6, .7, r); lab(_('rechargeable', 'rechargeable'), X, v ? 3.8 : 3.3, r, El.VERT, .54); lab(_('on les rapporte toutes', 'bring them all back'), 0, v ? -5.0 : -3.7, al * a_(t, m(1, 'rap')), El.OR, .54);
    }
  };

  /* steps 3 and 4: a lead-acid cell that gives current (s = 1) or takes it (s = -1) */
  function pbCell(t, s, k, al, n) {
    const v = D.v, x = v ? 0 : -4.2, y = v ? -5.0 : -3.95, w = v ? 7.2 : 7.6, h = v ? 4.8 : 4.1, P = plomb(x, y, w, h, al, k, t, s, { z: v ? .95 : 1.05 }), yf = P.haut + (v ? .85 : .7), yi = yf + (v ? .4 : .4), on = s > 0 ? 1 - seg(t, SC[3].t1 - .8, SC[3].t1) : seg(t, T.inv - .3, T.inv + .2), bx = s > 0 ? .3 : 1.0;
    const G = El.coude([[P.xa, P.haut - .1], [P.xa, yf], [x - bx, yf], [x - bx, yi]], .35), R = El.coude([[x + bx, yi], [x + bx, yf], [P.xc, yf], [P.xc, P.haut - .1]], .35); El.fil(G, { al }); El.fil(R, { al }); if (s > 0) El.ampoule(x, yi + .95, v ? .72 : .66, on, al); else El.generateur(x, yi + .72, 2.9, V(2.4), al); if (on > .02) for (const q of [G, R]) El.courant(q, t * s, { al: al * on, v: 1.2, pas: 1.0 });
    const X = v ? 0 : 5.4, z = v ? .5 : .6;
    if (n === 3) { if (v) { lab(_('Pb : anode', 'Pb: anode'), -3.2, 4.6, al * a_(t, T.pb), El.OX, .42); lab(_('PbO₂ : cathode', 'PbO₂: cathode'), 2.9, 4.6, al * a_(t, T.pbo), El.RE, .42); } else { lab(_('anode : plomb', 'anode: lead'), X, 3.0, al * a_(t, T.pb), El.OX, .52); lab(_('cathode : dioxyde de plomb', 'cathode: lead dioxide'), X, 1.8, al * a_(t, T.pbo), El.RE, .52); }
      lab(_('PbSO₄ blanc sur les deux plaques', 'white PbSO₄ on both plates'), X, v ? 5.4 : .2, al * a_(t, T.blanc), '#ffffff', v ? .4 : .46); lab(_('l’acide devient de l’eau', 'the acid turns into water'), X, -1.0, al * a_(t, T.eau3) * (v ? 0 : 1), El.EAU, .46); if (!v) Ch.eq('Pb + PbO₂ + 2 H₂SO₄ → 2 PbSO₄ + 2 H₂O', X, -2.8, .56, al * a_(t, T.eau3), { larg: 9.0, lignes: ['Pb + PbO₂ + 2 H₂SO₄', '→ 2 PbSO₄ + 2 H₂O'] }); }
    else { lab(_('le courant est inversé', 'the current is reversed'), X, v ? 5.2 : 2.6, al * a_(t, T.inv) * (v ? 1 - a_(t, T.neuf - .3) : 1), El.OR, .5); lab(_('les plaques redeviennent neuves', 'the plates become new again'), X, v ? 5.2 : 1.2, al * a_(t, T.neuf), El.VERT, v ? .44 : .5); const l = a_(t, T.lourd); if (!v) { caisse(X, -3.7, 4.4, 3.0, al * l, { nom: '12 V', ts: .8 }); lab(_('lourde', 'heavy'), X, .1, al * l, '#ffffff', .46); } }
  }

  /* step 5: lithium ions travel between the layers of two solids */
  function ionLi(t, n) {
    const v = D.v, s = SC[n].t0, al = scene(t, s), q = t < T.dech ? 0 : t < T.charge ? lin(t, T.dech - .2, T.charge - .5) : 1 - lin(t, T.charge, SC[n].t1 - .2), sens = t < T.dech - .2 ? 0 : t < T.charge - .3 ? 1 : -1, x = v ? 0 : -2.6, y = v ? -2.2 : -.95, W = v ? 3.6 : 4.6, dx = v ? 3.3 : 4.6, H = v ? 4.4 : 3.8, N = 5, xg = x - dx, xd = x + dx, c = a_(t, T.couches), Y = i => y - H / 2 + (i + .5) * H / N;
    D.plaque(x, y, dx * 2 + W + .7, H + .7, '#eef4fb', al, .2); D.cadreFin ? D.cadreFin(x, y, dx * 2 + W + .7, H + .7, al) : 0; D.ligne([[x, y - H / 2 - .1], [x, y + H / 2 + .1]], '#9aa6bd', .09, al, { tirets: [.22, .16] });
    for (let i = 0; i <= N; i++) { const yy = y - H / 2 + i * H / N; D.plaque(xg, yy, W, .15, '#3b4152', al, .06); for (let j = 0; j < 7; j++) D.ball('#4b5163', xg - W / 2 + (j + .5) * W / 7, yy, .13, al); D.plaque(xd, yy, W, .17, '#4866c8', al, .06); for (let j = 0; j < 7; j++) D.ball(j % 2 ? '#e2574c' : '#4866c8', xd - W / 2 + (j + .5) * W / 7, yy, .14, al); }
    const M = v ? 8 : 10; for (let i = 0; i < M; i++) { const r = i % N, k2 = Math.floor(i / N), k = ez(cl(q * 1.7 - (i / M) * .7)), a = [xg + (k2 ? -1 : .6) * W * .22, Y(r)], b = [xd + (k2 ? -.6 : 1) * W * .22, Y((r + 2) % N)], m1 = [xg + W / 2 + .3, a[1]], m2 = [xd - W / 2 - .3, b[1]], P = k < .25 ? mix(a, m1, k * 4) : k < .75 ? mix(m1, m2, (k - .25) * 2) : mix(m2, b, (k - .75) * 4), e = Ch.errer(i, t, .05); Ch.ion('Li⁺', P[0] + e[0], P[1] + e[1], v ? .30 : .33, al * a_(t, T.li), '#c266e0'); }
    const yh = y + H / 2 + .1, yf = yh + (v ? 1.0 : .9), xt = v ? 0 : 8.0; const F1 = El.coude([[xg, yh], [xg, yf], [x - .7, yf], [x - .7, yf + .35]], .35), F2 = El.coude([[x + .7, yf + .35], [x + .7, yf], [xd, yf], [xd, yh]], .35); El.fil(F1, { al }); El.fil(F2, { al }); if (sens) for (const f of [F1, F2]) El.courant(f, t * sens, { al, v: 1.3, pas: 1.05 }); D.plaque(x, yf + .9, 2.3, 1.15, sens < 0 ? '#c9efd9' : '#ffffff', al, .15); D.big(sens < 0 ? _('chargeur', 'charger') : _('téléphone', 'phone'), x, yf + .9, .38, al, { note: false, w: 700 });
    telephone(v ? 3.9 : 8.1, v ? 4.0 : -.4, v ? 3.0 : 5.2, 1 - .92 * q, al); lab(_('graphite', 'graphite'), xg, y - H / 2 - (v ? .85 : .85), al * c, '#dfe2ea', v ? .42 : .48); lab(_('oxyde de cobalt', 'cobalt oxide'), xd, y - H / 2 - (v ? .85 : .85), al * c, '#d6deff', v ? .42 : .48); if (sens) lab(sens > 0 ? _('décharge', 'discharging') : _('charge', 'charging'), v ? -3.4 : 8.1, v ? 4.6 : 3.2, al, sens > 0 ? El.OR : El.VERT, .5);
  }
}
/* the picture of the exercise "name the parts" */
const PLANCHES = { alcaline: d => Ch.sur(d, () => { alcaline(0, -.15, 7.0, 1, 0, 0); }) };
