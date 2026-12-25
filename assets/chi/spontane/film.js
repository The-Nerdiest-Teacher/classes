/* the potentials this lesson needs, from the shared table: potSp('Cu²⁺') = 0.34 */
const potSp = x => El.pot(x), voltSp = (x, s = true) => El.volts(x, 2, s) + ' V';
/* a table of half-reactions: rows [oxidized form, reduced form], the highest potential at the top. on = [row of the oxidizing agent, row of the reducing agent] */
const tableSp = (rows, x, y, w, h, al, o = {}) => { const n = rows.length, hl = h / n, z = o.size || .56, xo = x - w * .30, xr = x + w * .06, xe = x + w * .37, Y = i => y + h / 2 - (i + .5) * hl; if (al < .01) return { Y, xo, xr }; D.plaque(x + .05, y - .08, w, h, 'rgba(27,22,51,.10)', al, .2); D.plaque(x, y, w, h, '#ffffff', al, .2); rows.forEach(([a, b], i) => { if (i) D.ligne([[x - w / 2 + .2, y + h / 2 - i * hl], [x + w / 2 - .2, y + h / 2 - i * hl]], '#dfe4ee', .035, al); const q = o.on || [], k = o.kon || 0; if (q[0] === i) D.plaque(xo, Y(i), w * .27, hl * .78, El.RE, al * k, .14); if (q[1] === i) D.plaque(xr, Y(i), w * .27, hl * .78, El.OX, al * k, .14); D.big(a, xo, Y(i), z, al, { note: false }); D.big('→', (xo + xr) / 2, Y(i), z * .8, al, { note: false, c: '#8a93a8' }); D.big(b, xr, Y(i), z, al, { note: false }); D.big(El.volts(potSp(a)), xe, Y(i), z * .82, al, { note: false, w: 600 }); }); return { Y, xo, xr, hl }; };

function creerFilm({ at, SC, _, LG }) {
  const T = {
    a0: at(0, 0, 'a'), b0: at(0, 0, 'b'), prev: at(0, 1, 'prevoir'),
    plus: at(1, 0, 'plus'), moins: at(1, 1, 'moins'), eau: at(1, 2, 'energie'),
    ox2: at(2, 0, 'ox'), red2: at(2, 0, 'red'), diag: at(2, 1, 'diag'), inv: at(2, 2, 'inv'),
    ox3: at(3, 0, 'ox'), re3: at(3, 0, 're'), deux: at(3, 1, 'deux'), net: at(3, 1, 'net'), e3: at(3, 2, 'e'), bleu: at(3, 2, 'bleu'),
    zn4: at(4, 0, 'zn'), bul: at(4, 0, 'bulles'), cu4: at(4, 1, 'cu'), sous: at(4, 2, 'sous'),
    fer: at(5, 0, 'fer'), perce: at(5, 1, 'perce'), cu5: at(5, 2, 'cu'), tient: at(5, 2, 'tient'),
    mel: at(6, 0, 'mel'), ag6: at(6, 1, 'ag'), cu6: at(6, 1, 'cu'), zn6: at(6, 2, 'zn'),
    al7: at(7, 0, 'al'), rien: at(7, 0, 'rien'), couche: at(7, 1, 'couche'), vit: at(7, 2, 'vitesse')
  };
  const dbt = (n, i = 0) => SC[n].beats[i].t0, scene = (t, a, b) => seg(t, a - .1, a + .45) * (b == null ? 1 : 1 - seg(t, b - .35, b + .05)), lab = El.label.bind(El), a_ = (t, m) => seg(t, m - .2, m + .25);
  const NON = '#f3c9c4', eqn = (e, ox, x, y, w, h, z, al, l) => El.carte(e, x, y, w, h, z, al, { sorte: ox ? 'ox' : ox === 0 ? 're' : '', lignes: l ? undefined : [e] });

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, al = scene(t, s), k = lin(t, T.a0, SC[0].t1 - .3), g = seg(t, T.b0 - 1.2, T.b0 - .7), p = a_(t, T.prev), h = v ? 3.9 : 4.6, y = v ? -4.4 : -3.9, X = v ? 2.75 : 4.6;
      El.bain(-X, y, h, { al, m: 'Zn', c0: El.SOL.Cu, c1: '#dbe8f5', cd: '#9a5636', k: .8 * k }); El.bain(X, y, h, { al: al * g, m: 'Cu', c0: El.SOL.Zn, k: 0 });
      lab(_('zinc dans Cu²⁺', 'zinc in Cu²⁺'), -X, v ? 1.4 : 2.55, al, '#ffffff', v ? .42 : .52); lab(_('cuivre dans Zn²⁺', 'copper in Zn²⁺'), X, v ? 1.4 : 2.55, al * g, '#ffffff', v ? .42 : .52); lab(_('réagit', 'reacts'), -X, v ? 2.7 : 3.6, al * a_(t, T.a0 + .6), El.VERT, .5); lab(_('rien', 'nothing'), X, v ? 2.7 : 3.6, al * a_(t, T.b0 + .5), '#e4e6ee', .5); D.big('?', 0, v ? 4.5 : -.4, v ? 1.4 : 2.0, al * p, { c: '#c98a00' });
    },

    1(t) {
      const v = D.v, s = SC[1].t0, al = scene(t, s), g = a_(t, dbt(1, 1) + .2), en = a_(t, T.eau);
      [[1, 'Zn + Cu²⁺', T.plus, 1], [-1, 'Cu + Zn²⁺', T.moins, g]].forEach(([k, n, tm, a], i) => { const x = v ? (i ? 2.75 : -2.75) : (i ? 4.3 : -5.4), S = El.echelle({ x: x - (v ? 1.3 : 2.4), y: v ? -.2 : -.2, h: v ? 5.2 : 4.4, min: -1, max: .6, size: v ? .38 : .44 }), q = a_(t, tm), A = al * a; S.axe(A); S.marque(.34, 'Cu²⁺ | Cu'.replace(' | ', '/'), A, { d: .5, size: v ? .42 : .5 }); S.marque(-.76, 'Zn²⁺/Zn', A, { d: .5, size: v ? .42 : .5 }); lab(n, x, v ? 4.6 : 3.5, A, '#ffffff', v ? .5 : .62);
        const xf = x + (v ? .25 : 1.05), y0 = S.Y(k > 0 ? -.76 : .34) + k * .55, y1 = S.Y(k > 0 ? .34 : -.76) - k * .55; D.arrow(xf, y0, xf, y1, A, k > 0 ? '#12884f' : '#b9bfcc', .2); if (k > 0) for (let j = 0; j < 3; j++) { const f = mod(t * .45 + j / 3, 1); El.e(xf + (v ? .75 : .9), L(y0, y1, f), A * bump(f, -.05, 1.05), 1.1); } else for (let j = 0; j < 3; j++) { const f = mod(t * .45 + j / 3, 1) * en; El.e(xf + (v ? .75 : .9), en > .01 ? L(y0, y1, f) : y0 - .02 - j * .0, A * (en > .01 ? bump(f, -.05, 1.05) : j ? 0 : 1), 1.1); }
        const ye = v ? -3.7 : -3.35; D.big('E° = ' + voltSp(k * 1.10), x, ye, v ? .54 : .74, A * q, { c: k > 0 ? '#0f7a46' : '#c2262e' }); lab(k > 0 ? _('spontanée', 'spontaneous') : _('non spontanée', 'not spontaneous'), v ? x : x + 4.2, v ? ye - 1.05 : -.3, A * q, k > 0 ? El.VERT : NON, v ? .46 : .5); });
      if (en > .01) { if (v) lab(_('il faut fournir de l’énergie', 'energy must be supplied'), 0, 5.45, al * en, El.OR, .42); else lab(_('avec de l’énergie', 'with energy'), 8.5, .9, al * en, El.OR, .44); }
    },

    2(t) {
      const v = D.v, s = SC[2].t0, al = scene(t, s), R = [['Ag⁺', 'Ag'], ['Cu²⁺', 'Cu'], ['Fe²⁺', 'Fe'], ['Zn²⁺', 'Zn']], i = seg(t, T.inv - .3, T.inv + .2), on = i > .5 ? [3, 1] : [1, 3], x = v ? 0 : -3.6, w = v ? 9.8 : 11.0, y = v ? .3 : -.5, h = v ? 5.4 : 5.2, d = a_(t, T.diag), B = tableSp(R, x, y, w, h, al, { on, kon: Math.min(1, a_(t, T.ox2)) * Math.abs(1 - 2 * i), size: v ? .62 : .72 });
      const yt = y + h / 2 + .55; lab(_('oxydants', 'oxidizing agents'), B.xo, yt, al * a_(t, T.ox2), El.RE, v ? .4 : .46); lab(_('réducteurs', 'reducing agents'), v ? B.xr + .9 : B.xr + .9, yt, al * a_(t, T.red2), El.OX, v ? .4 : .46);
      const p = [B.xo + w * .10, B.Y(on[0]) + (i > .5 ? .3 : -.3)], q = [B.xr - w * .10, B.Y(on[1]) + (i > .5 ? -.3 : .3)]; if (i <= .5) D.arrow(p[0], p[1], q[0], q[1], al * d * (1 - 2 * i), '#12884f', .17); else D.arrow(p[0], p[1], q[0], q[1], al * (2 * i - 1), '#b9434a', .17);
      const X = v ? 0 : 6.1, Y = v ? -3.4 : .6, a1 = d * (1 - i), a2 = i; for (const [a, tx, bg, E] of [[a1, _('spontanée', 'spontaneous'), El.VERT, 1.10], [a2, _('non spontanée', 'not spontaneous'), NON, -1.10]]) { lab(tx, X, Y, al * a, bg, .58); D.big('E° = ' + voltSp(E), X, Y - 1.25, .8, al * a, { c: E > 0 ? '#0f7a46' : '#c2262e' }); }
      if (!v) lab(i > .5 ? _('oxydant plus bas', 'oxidizing agent lower') : _('oxydant plus haut', 'oxidizing agent higher'), X, 1.85, al * d, '#ffffff', .46);
    },

    3(t) {
      const v = D.v, s = SC[3].t0, al = scene(t, s), k = lin(t, T.bleu - 1.4, SC[3].t1), x = v ? 0 : -6.8, y = v ? -5.5 : -3.9, h = v ? 3.6 : 4.8, X = v ? 0 : 3.4, W = v ? 9.4 : 9.8, z = v ? .62 : .74, d = a_(t, T.deux), n = a_(t, T.net), Y = v ? [4.9, 3.35, 1.45, -.05] : [3.2, 1.55, -.55, -2.4];
      El.bain(x, y, h, { al, m: 'Cu', c0: El.SOL.Ag, c1: '#86bdf2', cd: 'Ag', k: .9 * k, ronge: .3 }); if (!v) lab(_('cuivre dans Ag⁺', 'copper in Ag⁺'), x, 2.7, al, '#ffffff', .5);
      eqn('Cu → Cu²⁺ + 2 e⁻', 1, X, Y[0], W, v ? 1.25 : 1.4, z, al * a_(t, T.ox3)); eqn(d > .5 ? '2 Ag⁺ + 2 e⁻ → 2 Ag' : 'Ag⁺ + e⁻ → Ag', 0, X, Y[1], W, v ? 1.25 : 1.4, z, al * a_(t, T.re3)); D.land(X, Y[1], seg(t, T.deux - .1, T.deux + .9), GOLD, 2.4); Ch.eq('Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag', X, Y[2], v ? .68 : .82, al * n, { larg: 10.4, lignes: ['Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag'] }); D.big('E° = ' + Ch.nombre(.8, 2) + ' − ' + Ch.nombre(.34, 2) + ' = ' + voltSp(.46), X, Y[3], v ? .62 : .84, al * a_(t, T.e3), { c: '#0f7a46' }); D.ligne([[X - W / 2, (Y[1] + Y[2]) / 2 - .1], [X + W / 2, (Y[1] + Y[2]) / 2 - .1]], '#b9c2d3', .05, al * n);
    },

    4(t) {
      const v = D.v, s = SC[4].t0, al = scene(t, s), h = v ? 3.7 : 4.5, y = v ? -5.2 : -3.9, X = v ? 2.75 : 6.6, g = a_(t, dbt(4, 1) + .3), so = a_(t, T.sous);
      El.bain(-X, y, h, { al, m: 'Zn', c0: '#dbe6f3', k: .7 * lin(t, T.bul, SC[4].t1), gaz: a_(t, T.bul), t }); El.bain(X, y, h, { al: al * g, m: 'Cu', c0: '#dbe6f3', k: 0 }); lab(_('zinc dans un acide', 'zinc in an acid'), -X, v ? .55 : 2.5, al, '#ffffff', v ? .38 : .48); lab(_('cuivre dans un acide', 'copper in an acid'), X, v ? .55 : 2.5, al * g, '#ffffff', v ? .38 : .48);
      const w = v ? 1.7 : 3.55; D.big(voltSp(.76), -X, w, v ? .62 : .74, al * a_(t, T.bul), { c: '#0f7a46' }); D.big(voltSp(-.34), X, w, v ? .62 : .74, al * a_(t, T.cu4), { c: '#c2262e' });
      tableSp([['Cu²⁺', 'Cu'], ['H⁺', 'H₂'], ['Zn²⁺', 'Zn']], 0, v ? 4.05 : .1, v ? 8.4 : 7.6, v ? 3.0 : 3.7, al * a_(t, T.zn4), { size: v ? .5 : .6, on: [1, so > .5 || t < T.cu4 - .3 ? 2 : 0], kon: Math.max(so, a_(t, T.zn4 + .3) * (1 - 0)) });
    },

    5(t) {
      const v = D.v, s = SC[5].t0, b2 = dbt(5, 2), al = scene(t, s), k = seg(t, T.perce - 2.6, T.perce + .4) * .999, g = seg(t, b2 - .3, b2 + .3), W = v ? 7.4 : 7.2, H = v ? 3.7 : 4.1, X = v ? 0 : 5.0;
      const un = (m, x, y, a, r, tx, bg, E, tm) => { if (a < .01) return; El.cuve(x, y, W, H, { al: a, m, e: .55, c: melange('#3f97ec', '#9cc6d0', r * .7), niveau: .82, ronge: r, depot: r, cd: 'Cu', fuite: seg(r, .85, 1), t, dans: S => { for (let i = 0; i < 6; i++) { const b = Ch.errer(i + 3, t, .25), fe = r > .25 + i * .18; Ch.ion(fe ? 'Fe²⁺' : 'Cu²⁺', x + (i - 2.5) * W * .13 + b[0], y + H * (.30 + .28 * hasard(i + 2)) + b[1], .40, a, fe ? '#5d9440' : '#2f86e0'); } } }); lab(tx, x, y + H + .5, a, '#ffffff', .5); D.big('E° = ' + voltSp(E), x, y + H + 1.5, .68, a * a_(t, tm), { c: bg }); };
      un('Fe', -X, v ? -3.9 : -3.3, al * (v ? 1 - g : 1), k, _('réservoir en fer', 'iron tank'), '#0f7a46', .79, T.perce - 2.2); un('Cu', X, v ? -3.9 : -3.3, al * g, 0, _('réservoir en cuivre', 'copper tank'), '#c2262e', 0, 1e9);
      lab(_('Fe + Cu²⁺ : la paroi est attaquée', 'Fe + Cu²⁺: the wall is attacked'), v ? 0 : -X, v ? 3.6 : 3.4, al * (v ? 1 - g : 1) * a_(t, T.perce - 1.8), NON, v ? .42 : .46); lab(_('cuivre et ses ions : rien', 'copper and its ions: nothing'), v ? 0 : X, v ? 3.6 : 3.4, al * a_(t, T.tient), El.VERT, v ? .42 : .46);
    },

    6(t) {
      const v = D.v, s = SC[6].t0, al = scene(t, s), kA = seg(t, T.ag6 - .3, T.cu6 - .2), kC = seg(t, T.cu6 - .1, T.zn6 - .4), x = v ? 0 : -6.8, y = v ? -5.4 : -3.9, h = v ? 4.0 : 5.0;
      El.bain(x, y, h, { al, m: 'Fe', c0: '#a9d0f5', c1: '#bcdcb4', cd: kC > 0 ? melange('#c9d0dc', '#cf7a45', kC) : 'Ag', k: .5 * kA + .5 * kC, ronge: .3, dans: () => { const I = [['Ag⁺', '#8a93a8', kA], ['Cu²⁺', '#2f86e0', kC], ['Zn²⁺', '#7486a8', 0]]; I.forEach(([n, c, k], j) => { for (let i = 0; i < 2; i++) { const b = Ch.errer(i * 3 + j, t, .16), f = i ? 1 : -1; Ch.ion(k > .3 + i * .4 ? 'Fe²⁺' : n, x + f * h * .30 + b[0], y + h * (.15 + j * .19 + i * .06) + b[1], .33, al, k > .3 + i * .4 ? '#5d9440' : c); } }); } });
      const X = v ? 0 : 3.6, H = v ? 2.9 : 4.2, Y = v ? 1.6 : -2.4, w = v ? 1.5 : 1.9, p = v ? 3.0 : 3.7; [['Ag⁺', .80, '#9aa4ba', 1 - kA], ['Cu²⁺', .34, '#2f86e0', 1 - kC], ['Zn²⁺', -.76, '#7486a8', 1]].forEach(([n, E, c, q], i) => { const xx = X + (i - 1) * p, r = a_(t, T.mel + i * .3); D.plaque(xx, Y + H / 2, w, H, '#e4e9f2', al * r, .1); if (q > .02) D.plaque(xx, Y + H * q / 2, w, H * q, c, al * r, .1); D.big(n, xx, Y - .5, v ? .5 : .62, al * r, { note: false }); D.big(voltSp(E), xx, Y + H + .5, v ? .42 : .52, al * r, { note: false, w: 600 }); });
      lab(_('1er', '1st'), X - p, Y + H + 1.35, al * a_(t, T.ag6) * (v ? 0 : 1), El.RE, .48); lab(_('2e', '2nd'), X, Y + H + 1.35, al * a_(t, T.cu6) * (v ? 0 : 1), El.RE, .48); lab(_('ne réagit pas', 'does not react'), X + p, Y + H + 1.35, al * a_(t, T.zn6) * (v ? 0 : 1), '#e4e6ee', v ? .4 : .46);
    },

    7(t) {
      const v = D.v, s = SC[7].t0, b2 = dbt(7, 2), al = scene(t, s), x = v ? 0 : -5.6, y = v ? -5.4 : -3.9, h = v ? 4.6 : 5.0, c = a_(t, T.couche), X = v ? 0 : 4.6;
      El.bain(x, y, h, { al, m: 'Al', c0: El.SOL.Cu, k: 0 }); D.big('E° = ' + voltSp(2.00), x, v ? 1.7 : 3.1, .8, al * a_(t, T.al7) * (v ? 1 - c : 1), { c: '#0f7a46' }); lab(_('rien de visible', 'nothing to see'), v ? x : x + 4.4, v ? .75 : 1.2, al * a_(t, T.rien) * (1 - c), '#e4e6ee', .5);
      if (c > .01) { const R = v ? 2.45 : 2.9, Y = v ? 2.9 : .2; if (!v) D.ligne([[x + h * .12, y + h * .4], [X - R * .8, Y - R * .55]], '#8a93a8', .05, al * c, { tirets: [.18, .14] }); D.coupe ? 0 : 0; const g = D.g; g.save(); g.beginPath(); g.arc(D.X(X), D.Y(Y), R * D.u, 0, 7); g.clip(); D.plaque(X, Y, R * 2, R * 2, '#a9cff6', al * c, 0); const r = v ? .36 : .42; El.reseau('Al', X - R - .1, Y - R + .1, 4, 9, r, { al: al * c }); const xo = X - R - .1 + r * 8.2; for (let i = 0; i < 9; i++) { D.ball('O', xo + .28, Y - R + .1 + i * r * 1.78, r * .72, al * c, ''); D.ball('O', xo + .28 + r * 1.2, Y - R + .1 + (i + .5) * r * 1.78, r * .72, al * c, ''); } for (let i = 0; i < 4; i++) { const f = Math.abs(Math.sin(t * .9 + i * 1.7)); Ch.ion('Cu²⁺', xo + r * 3.1 + f * .55, Y - R * .72 + i * R * .48, v ? .32 : .38, al * c, '#2f86e0'); } g.restore(); D.ring(X, Y, R, al * c, '#7d88a2', .09); lab(_('couche d’oxyde', 'oxide layer'), X, Y - R - (v ? -.1 : .55), al * c, El.OR, .5); lab(_('aluminium', 'aluminium'), X - (v ? 3.6 : 4.0), Y + R * .78, al * c * (v ? 0 : 1), '#ffffff', .46); }
      if (!v) lab(_('E° ne dit rien de la vitesse', 'E° says nothing about speed'), X, 3.75, al * a_(t, T.vit), El.OR, .5);
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, al = scene(t, s), m = (i, x) => at('bilan', i, x), Y = v ? 2.2 : .8, X = v ? 0 : 5.0; [[1, m(0, 'plus'), 'E° > 0', _('spontanée', 'spontaneous'), El.VERT, '#0f7a46'], [-1, m(0, 'moins'), 'E° < 0', _('non spontanée', 'not spontaneous'), NON, '#c2262e']].forEach(([k, tm, a, b, bg, c], i) => { const x = v ? 0 : (i ? X : -X), y = v ? (i ? -.4 : 3.2) : Y, q = al * a_(t, tm); D.big(a, x, y + .5, v ? 1.2 : 1.5, q, { c }); lab(b, x, y - .85, q, bg, .6); }); lab(_('l’oxydant est plus haut|que le réducteur dans la table', 'the oxidizing agent is higher|than the reducing agent in the table'), 0, v ? -3.6 : -2.4, al * a_(t, m(1, 'table')), '#ffffff', v ? .46 : .56);
    }
  };
}
