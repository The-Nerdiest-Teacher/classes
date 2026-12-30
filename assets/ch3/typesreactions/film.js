/* step 3: copper carbonate heated in a tube, and its gas led into limewater. (X, Y) = middle, z = size. o.k = how far the powder has changed, o.g = bubbles, o.tr = cloudy limewater */
const TY = {
  chauffe(X, Y, z, t, al, o) {
    const p = (a, b) => [X + a * z, Y + b * z]; S3.bunsen(...p(-3.3, -3.55), 2.0 * z, t, { al, feu: o.feu, tuyau: -1, hf: 1.25 * z });
    const T = Re.tube(...p(-3.9, -.5), 3.9 * z, { a: 1.12, al, solide: [.24, '#5fb08a', '#23252e', o.k], pince: 1, t, vers: [p(3.2, 1.75), p(3.2, -2.5)] });
    Re.verre('eprouvette', ...p(3.2, -3.5), 3.7 * z, 0, { al, larg: 1.35, niveau: .5, couleur: '#dfeefb', trouble: o.tr, bulles: o.g > .05 ? t : null, nb: 16, t }); return { T, poudre: p(-3.6, -.35), chaux: p(3.2, -2.6), flamme: p(-3.3, -1.1) };
  },
  /* the star of a firework, cut open */
  etoile(x, y, r, t, al, feu = 1) {
    if (al < .01) return; Re.lueur(x, y, r * 2.1, al * feu * (.55 + .1 * Math.sin(t * 9)), '255,190,90'); D.ball_([x, y], r, '#5c4633', al); D.ball_([x, y], r * .93, '#8d7355', al); const C = ['#f4f6fb', '#f4f6fb', '#aeb8c9', '#f4f6fb', '#e0685c', '#aeb8c9'];
    for (let i = 0; i < 120; i++) { const a = i * 2.39996, q = Math.sqrt((i + .5) / 120) * .86; D.ball_([x + Math.cos(a) * q * r, y + Math.sin(a) * q * r], r * (.055 + .018 * hasard(i)), C[i % 6], al); }
    if (feu > .05) for (let i = 0; i < 16; i++) { const a = i * .3927 + .15 * Math.sin(t * 5 + i), q = 1.05 + .16 * (.5 + .5 * Math.sin(t * 11 + i * 2.3)); D.ligne([[x + Math.cos(a) * r, y + Math.sin(a) * r], [x + Math.cos(a) * r * q, y + Math.sin(a) * r * q]], i % 3 ? '#ffb13d' : '#ff6a50', .10 * r, al * feu * .9); }
  }
};
function creerFilm({ at, SC, _, LG }) {
  const { lab, vu, sc, tot, ROUGE, BLEU, VERT, OR, GRIS } = S3, dbt = (n, i = 0) => SC[n].beats[i].t0, M = (n, L_) => Object.fromEntries(L_.map(([i, m]) => [m, at(n, i, m)]));
  const T5 = ['synthese', 'decomposition', 'simple', 'double', 'combustion'], NOM = { synthese: _('synthèse', 'synthesis'), decomposition: _('décomposition', 'decomposition'), simple: _('déplacement simple', 'single displacement'), double: _('déplacement double', 'double displacement'), combustion: _('combustion', 'combustion') }, RIEN = { A: '', B: '', C: '', D: '' };
  /* the right side of steps 2 to 5: the pattern with the real names (o.n) played by o.k, its equation at o.te, then the letters and the name of the type at o.tl */
  const modele = (type, t, al, o) => {
    if (al < .01) return; const v = D.v, x = v ? 0 : 5.3, y = v ? -1.05 : 1.2, w = v ? 8.8 : 9.2, q = tot(t, o.tl); Re.schema(type, x, y, w, o.k, { al, noms: o.n }); if (q > 0) Re.schema(type, x, y, w, o.k, { al: al * q });
    Re.equation(o.e, x, v ? -3.15 : -1.45, v ? .62 : .78, al * tot(t, o.te), { c: o.c, larg: v ? 10.2 : 9.8, lignes: 1 }); lab(NOM[type], x, v ? .95 : 3.4, al * q, BLEU, .6); D.big(Re.MOTIF[type].t, x, v ? -4.55 : -3.05, v ? .8 : .95, al * q, { w: 700 });
  };
  return {
    0(t) {                                                                                          // three fireworks over the lake, then the five patterns side by side
      const v = D.v, T0 = SC[0].t0, b1 = dbt(0, 1), b2 = dbt(0, 2), a = sc(t, T0, b1), c = sc(t, b1), m = { fusee: at(0, 0, 'fusee'), nuit: at(0, 0, 'nuit'), cinq: at(0, 1, 'cinq'), reactifs: at(0, 2, 'reactifs'), modele: at(0, 2, 'modele') };
      if (a > 0) { const yl = v ? -2.6 : -1.7, F = v ? [[-1.9, 2.2, 2.4, '#ff5a4e', m.fusee], [2.2, 3.4, 2.0, '#53e08a', m.fusee + 1.3], [.4, 1.0, 1.9, '#69a8ff', m.nuit - .2], [-2.4, 3.6, 1.8, '#ffd257', m.nuit + 1.1]] : [[-4.6, 1.7, 2.3, '#ff5a4e', m.fusee], [2.6, 2.0, 2.0, '#53e08a', m.fusee + 1.3], [7.4, 1.3, 1.8, '#69a8ff', m.nuit - .2], [-1.0, 2.1, 1.7, '#ffd257', m.nuit + 1.1]];
        Re.nuit(t, yl, a, (q = 1) => { for (const [x, y, r, k, T] of F) Re.artifice(x, y, r, lin(t, T, T + 3.4), k, a * q, { fusee: lin(t, T - 1.5, T), y0: yl }); }); }
      if (c > 0) {
        const n = Math.max(1, Math.round((m.reactifs - .3 - b1) / 3.4)), P = (m.reactifs - .3 - b1) / n, k = t < m.modele - .3 ? (t < m.reactifs - .3 ? .5 - .5 * Math.cos(2 * Math.PI * (t - b1) / P) : 0) : seg(t, m.modele - .3, m.modele + 1.6), re = vu(t, m.reactifs - .2, m.modele + .1), w = v ? 4.5 : 5.6;
        T5.forEach((type, i) => { const x = v ? (i < 4 ? (i % 2 ? 2.7 : -2.7) : 0) : (i < 3 ? (i - 1) * 7.2 : (i - 3.5) * 7.2), y = v ? 3.75 - Math.floor(i / 2) * 3.5 : (i < 3 ? 2.0 : -1.9), u = c * seg(t, m.cinq - .5 + i * .22, m.cinq + .1 + i * .22); D.carte(x, y, v ? 5.0 : 6.7, v ? 3.1 : 3.45, u); D.cadreFin(x, y, v ? 5.0 : 6.7, v ? 3.1 : 3.45, u * re, '#d97a00', .07); Re.schema(type, x, y + (v ? .35 : .4), w, k, { al: u, noms: RIEN }); D.big(NOM[type], x, y - (v ? 1.12 : 1.25), v ? .44 : .52, u, { w: 650 }); });
      }
    },

    1(t) {                                                                                          // vinegar on baking soda; three other signs; boiling water, with what is in its bubbles
      const v = D.v, T0 = SC[1].t0, b1 = dbt(1, 1), b2 = dbt(1, 2), a = sc(t, T0, b1), b = sc(t, b1, b2), c = sc(t, b2), m = { vin: at(1, 0, 'vinaigre'), gaz: at(1, 0, 'gaz'), solide: at(1, 1, 'solide'), couleur: at(1, 1, 'couleur'), chaleur: at(1, 1, 'chaleur'), bout: at(1, 2, 'bout'), eau: at(1, 2, 'eau') };
      if (a > 0) {
        const x = v ? -1.2 : -3.6, y = v ? -4.6 : -3.5, h = v ? 4.2 : 4.5, k = keys(t, .3, [[T0 + .2, m.vin - .4, .13], [m.vin - .2, m.gaz - .2, .62], [m.gaz, b1, 1]]), S = Re.melange(x, y, h, { al: a, k, t, c1: '#f3f4ef', c2: '#f2ead2', c3: '#eef1ea', gaz: 1, niv: [.07, .48] }), q = tot(t, m.gaz), R = v ? 1.75 : 2.15, X = v ? 2.6 : 5.0, Y = v ? 1.6 : .9;
        lab(_('bicarbonate de sodium', 'baking soda'), x, y - (v ? .55 : .05) + (v ? 0 : .02), a * vu(t, T0 + .3, m.gaz - .3) * (v ? 1 : 1), '#ffffff', .46); lab(_('vinaigre', 'vinegar'), v ? 2.4 : x + 4.4, v ? 2.7 : 3.2, a * vu(t, m.vin - .1, m.gaz - .4), OR, .52);
        if (q > 0) { D.loupe([x + .2, S.Y ?? y + h * .5], X, Y, R, a * q, () => { for (let i = 0; i < 3; i++) { const p = Ch.errer(i + 2, t, .10); Ch.mol3('co2', (i - 1) * .16 * R + p[0], (1 - i) * R * .54 + p[1], { z: .34 * R, rz: .22 * Math.sin(t * .7 + i * 2) + (i - 1) * .12, ombre: false }); } }, { bg: '#f3f7ff' }); lab(_('dioxyde de carbone', 'carbon dioxide'), X, Y - R - .35, a * q, BLEU, .5); }
      }
      if (b > 0) {
        const X = i => v ? 0 : (i - 1) * 6.7, Y = i => v ? 3.65 - i * 3.65 : 0, W = v ? 10.2 : 6.2, H = v ? 3.4 : 7.0, T = [m.solide, m.couleur, m.chaleur];
        for (let i = 0; i < 3; i++) { const q = b * seg(t, T[i] - .7, T[i] - .1); D.carte(X(i), Y(i), W, H, q); lab([_('un solide', 'a solid'), _('une couleur', 'a colour'), _('chaleur, lumière', 'heat, light')][i], v ? 2.6 : X(i), v ? Y(i) : -2.85, b * tot(t, T[i]), [VERT, OR, ROUGE][i], .52);
          const x = v ? -2.3 : X(i), y = v ? Y(i) - 1.45 : -1.85, h = v ? 2.0 : 3.1; if (i === 0) Re.melange(x - (v ? .2 : .5), y, h, { al: q, k: lin(t, T[0] - .6, T[0] + 4.2), t, c1: '#a9d3f5', c2: '#eef6fb', cp: 'Cu(OH)₂' });
          if (i === 1) { const k = seg(t, T[1] - .2, T[1] + 1.6), z = v ? .82 : 1.25, yy = y + 1.35 * z, c0 = melange('#f3dfb4', '#8a4f1e', k), P = [[-1.15, -1.1], [1.15, -1.1], [1.2, .35], [1.42, .75], [1.15, 1.2], [.55, 1.35], [0, 1.25], [-.55, 1.35], [-1.15, 1.2], [-1.42, .75], [-1.2, .35]].map(([p, r]) => [x + p * z, yy + r * z]); D.pic('ombre', x, y + .1, 3.2 * z, q * .5, 0, .18); D.ligne(P, sombre(melange('#c98a46', '#5a3010', k), .05), .14 * z, q, { ferme: 1, plein: c0 }); for (let j = 0; j < 34; j++) { const p = (hasard(j) * 2 - 1) * 1.0, r = -.95 + hasard(j + 40) * 1.95; D.ball_([x + p * z, yy + r * z], (.05 + .07 * hasard(j + 9)) * z, melange('#e3c58d', '#6d3a12', k), q * .55); } if (k < 1) S3.fumee(x, yy + 1.4 * z, 1.1 * z, t, '#ffffff', q * bump(k, 0, 1) * .8, { w: .8 * z, op: .5 }); }
          if (i === 2) Re.bougie(x, y, (v ? 1.0 : 1.6), t, { al: q, w: v ? .75 : 1.1, feu: 1, c: '#f1dcae' }); }
      }
      if (c > 0) {
        const x = v ? -1.6 : -3.8, y = v ? -5.0 : -3.6, z = v ? .95 : 1, k = seg(t, b2, m.bout), h = 3.0 * z, yb = y + 2.05 * z; S3.trepied(x, y, 2.9 * z, 2.0 * z, c); S3.bunsen(x, y, 1.4 * z, t, { al: c, hf: .62 * z, tuyau: -1 }); const S = Re.verre('becher', x, yb, h, 0, { al: c, niveau: .62, couleur: '#cfe6f7', bulles: t * 1.3, nb: 70, t }); S3.fumee(x, yb + h, 1.9 * z, t, '#ffffff', c * k, { w: 1.3 * z, op: .5, v: .5 });
        const q = tot(t, m.eau), R = v ? 1.9 : 2.3, X = v ? 2.7 : 4.8, Y = v ? 2.2 : .7; if (q > 0) { D.loupe([x + .35, yb + h * .42], X, Y, R, c * q, () => { for (let i = 0; i < 5; i++) { const p = Ch.errer(i + 5, t, .20), A = i * 1.2566 + .3; Ch.mol3('eau', Math.cos(A) * R * .55 + p[0], Math.sin(A) * R * .55 + p[1], { z: .32 * R, rz: t * .4 * (i % 2 ? 1 : -1) + i, ombre: false }); } }, { bg: '#f3f7ff' }); lab(_('vapeur d’eau : H₂O', 'water vapour: H₂O'), X, Y - R - .35, c * q, BLEU, .5); lab(_('pas une réaction', 'not a reaction'), X, Y + R + .4, c * tot(t, m.eau + .9), ROUGE, .52); }
      }
    },

    2(t) {                                                                                          // magnesium burns, its atoms join those of oxygen
      const v = D.v, T0 = SC[2].t0, b1 = dbt(2, 1), al = sc(t, T0), m = { mg: at(2, 0, 'magnesium'), eb: at(2, 0, 'eblouissante'), o2: at(2, 1, 'dioxygene'), ox: at(2, 1, 'oxyde'), un: at(2, 2, 'un'), syn: at(2, 2, 'synthese') }, g = seg(t, b1 - .4, b1 + .5);
      const x = v ? 0 : L(0, -5.9, g), y = v ? L(0, 3.55, g) : 0, w = v ? 10.6 : L(17, 8.4, g), h = v ? L(8.4, 3.9, g) : 7.7, z = v ? L(1.25, .62, g) : 1.05, fin = m.ox - .3, k = lin(t, m.eb - .6, fin), feu = seg(t, m.eb - .6, m.eb + .1) * (1 - seg(t, fin - .2, fin + .4));
      D.plaque(x, y, w, h, '#141b33', al, .4); D.plaque(x - .2 * z, y - 2.95 * z, 4.6 * z, .30 * z, '#5a6684', al, .1); D.plaque(x - .2 * z, y - 2.84 * z, 4.6 * z, .08 * z, '#8a96b4', al, .04);
      D.coupe(() => D.rr(D.X(x - w / 2), D.Y(y + h / 2), w * D.u, h * D.u, .4 * D.u), () => {
        const F = Re.ruban(x - .3 * z, y + 2.35 * z, 3.3 * z, k, t, { al, feu, ys: y - 2.80 * z }), q = al * seg(t, b1 - .1, m.o2) * (1 - seg(t, m.ox, m.ox + .7)); if (t < m.eb - .1) { const u = al * seg(t, T0 + .3, T0 + .8) * (1 - seg(t, m.eb - .4, m.eb)); Ch.flamme(F[0] + .02, F[1] - .75 * z, .95 * z, t, u); }
        if (q > 0) for (let i = 0; i < 9; i++) { const s = mod(t * .30 + i / 9, 1), A = i * 2.4 + .5, d = L(3.9, .45, s) * z; Ch.mol3('dioxygene', F[0] + Math.cos(A) * d * (v ? 1.15 : .92), F[1] + Math.sin(A) * d * .7, { z: .36 * z, rz: t * .8 + i, al: q * seg(s, 0, .15) * (1 - seg(s, .8, 1)), ombre: false, brume: 0, lettres: v ? false : undefined }); }
      });
      lab(_('magnésium', 'magnesium'), x - 2.7 * z, y + 1.6 * z, al * vu(t, m.mg - .1, b1 - .2), '#ffffff', .54); lab(_('dioxygène', 'oxygen'), v ? x - 3.6 : x - 2.6, y + (v ? 1.35 : 2.9), al * vu(t, m.o2 - .1, m.ox + .2), ROUGE, .5); lab(_('oxyde de magnésium', 'magnesium oxide'), v ? x + 2.4 : x, v ? y - 1.0 : y - 3.35, al * tot(t, m.ox), '#ffffff', .5);
      modele('synthese', t, al * g, { n: { A: 'Mg', B: 'O' }, k: seg(t, m.o2 + .2, m.ox + .3), e: 'Mg + O₂ → MgO', c: [2, 1, 2], te: m.un - .4, tl: m.syn });
    },

    3(t) {                                                                                          // green powder, black powder, a gas in limewater; then the three ways to bring energy
      const v = D.v, T0 = SC[3].t0, b2 = dbt(3, 2), b3 = dbt(3, 3), al = sc(t, T0), m = { verte: at(3, 0, 'verte'), noire: at(3, 0, 'noire'), gaz: at(3, 1, 'gaz'), trouble: at(3, 1, 'trouble'), deux: at(3, 2, 'deux'), dec: at(3, 2, 'decomposition'), chaleur: at(3, 3, 'chaleur'), courant: at(3, 3, 'courant'), lumiere: at(3, 3, 'lumiere') };
      const g = seg(t, b2 - .4, b2 + .5), x = v ? 0 : L(.6, -5.6, g), z = v ? L(1.08, .62, g) : L(1.12, .92, g), y = v ? L(0, 3.85, g) : 0, P = TY.chauffe(x, y, z, t, al, { feu: seg(t, T0 + .3, T0 + .9), k: seg(t, m.verte + .5, m.noire + .35), g: seg(t, m.noire - .5, m.noire), tr: seg(t, m.gaz + .2, m.trouble + .8) });
      lab(_('carbonate de cuivre(II)', 'copper(II) carbonate'), v ? P.poudre[0] + 1.0 : P.poudre[0] - .2, P.poudre[1] + 1.35 * z, al * vu(t, T0 + .4, m.noire - .1), VERT, .48); lab(_('oxyde de cuivre(II)', 'copper(II) oxide'), v ? P.poudre[0] + .8 : P.poudre[0] - .2, P.poudre[1] + 1.35 * z, al * vu(t, m.noire, b2 - .2), GRIS, .48); lab(_('eau de chaux', 'limewater'), P.chaux[0] - (v ? 2.1 : 2.4) * z, P.chaux[1] - .3 * z, al * vu(t, m.gaz - .4, b2 - .1), BLEU, .48); lab('CO₂', P.chaux[0] - (v ? 0 : .1) - 1.15 * z, P.chaux[1] + 4.95 * z, al * vu(t, m.gaz, b3), ROUGE, .5);
      const q = seg(t, b3 - .2, b3 + .4); modele('decomposition', t, al * g * (1 - q), { n: { A: 'CuO', B: 'CO₂' }, k: seg(t, b2 + .4, m.deux + .8), e: 'CuCO₃ → CuO + CO₂', c: [1, 1, 1], te: m.deux + .7, tl: m.dec });
      if (q > 0) [[m.chaleur, _('chaleur', 'heat'), 'CuCO₃ → CuO + CO₂', ROUGE], [m.courant, _('courant électrique', 'electric current'), '2 H₂O → 2 H₂ + O₂', BLEU], [m.lumiere, _('lumière', 'light'), '2 H₂O₂ → 2 H₂O + O₂', OR]].forEach(([T, mot, e, c], i) => {
        const X = v ? 0 : 5.6, Y = (v ? .05 : 2.55) - i * (v ? 2.05 : 2.55), W = v ? 10.4 : 9.4, H = v ? 1.85 : 2.3, u = al * q * seg(t, T - .6, T - .1), xi = X - W / 2 + (v ? 1.0 : 1.2); D.carte(X, Y, W, H, u); lab(mot, X + (v ? 1.0 : 1.05), Y + (v ? .38 : .5), al * q * tot(t, T), c, .48); D.big(e, X + (v ? 1.0 : 1.05), Y - (v ? .42 : .52), v ? .50 : .56, al * q * tot(t, T + .3), { w: 650 });
        if (i === 0) Ch.flamme(xi, Y - .75, 1.5, t, u); if (i === 1) { D.plaque(xi, Y - .12, .95, 1.25, '#2b3347', u, .12); D.plaque(xi, Y + .22, .95, .36, '#d58a3a', u, .05); for (const s of [-1, 1]) { D.plaque(xi + s * .24, Y + .60, .22, .22, '#b9c3d6', u, .05); D.big(s < 0 ? '+' : '−', xi + s * .24, Y - .28, .36, u, { c: '#ffffff', w: 750, note: false }); } } if (i === 2) De.soleil(xi, Y, .48, t, u); });
    },

    4(t) {                                                                                          // zinc in copper sulfate
      const v = D.v, T0 = SC[4].t0, b2 = dbt(4, 2), al = sc(t, T0), m = { zinc: at(4, 0, 'zinc'), bleue: at(4, 0, 'bleue'), cuivre: at(4, 1, 'cuivre'), palit: at(4, 1, 'palit'), place: at(4, 2, 'place'), simple: at(4, 2, 'simple') }, g = seg(t, b2 - .4, b2 + .5);
      const x = v ? 0 : L(0, -5.9, g), y = v ? L(-4.3, 1.75, g) : -3.55, h = v ? L(6.2, 2.85, g) : 5.3; Re.lamelle(x, y, h, { al, m: 'Zn', forme: 'lame', c0: 'Cu²⁺', c1: 'Zn²⁺', cd: 'Cu', k: lin(t, m.cuivre - 1.0, m.palit + 2.2), t, e: seg(t, T0 + .2, m.bleue - .1), nom: 'Zn' });
      const d = v ? 3.1 : 4.6; lab(_('zinc', 'zinc'), x - d * .95, y + h * 1.12, al * vu(t, m.zinc - .1, b2 - .3), GRIS, .54); lab(_('sulfate de|cuivre(II)', 'copper(II)|sulfate'), x + d * (v ? 1.12 : 1.0), y + h * (v ? .30 : .32), al * vu(t, m.bleue - .1, b2 - .3), BLEU, .5); lab(_('cuivre', 'copper'), x - d * (v ? 1.08 : .95), y + h * .34, al * vu(t, m.cuivre, b2 - .3), '#ffe0c7', .54);
      modele('simple', t, al * g, { n: { A: 'Zn', B: 'Cu', C: 'SO₄' }, k: seg(t, b2 + .3, m.place + .7), e: 'Zn + CuSO₄ → ZnSO₄ + Cu', c: [1, 1, 1, 1], te: m.place + .5, tl: m.simple });
    },

    5(t) {                                                                                          // two colourless solutions, a yellow solid
      const v = D.v, T0 = SC[5].t0, b1 = dbt(5, 1), al = sc(t, T0), m = { inc: at(5, 0, 'incolores'), jaune: at(5, 0, 'jaune'), change: at(5, 1, 'change'), plomb: at(5, 1, 'plomb'), pot: at(5, 1, 'potassium'), double: at(5, 2, 'double'), pre: at(5, 2, 'precipite') }, g = seg(t, b1 - .4, b1 + .5);
      const x = v ? L(-1.0, -.6, g) : L(-1.2, -6.2, g), y = v ? L(-4.0, 1.75, g) : -3.55, h = v ? L(4.6, 2.75, g) : 4.7, k = keys(t, .3, [[T0 + .1, m.inc + .2, .13], [m.jaune - .7, m.jaune + 1.6, .60], [m.jaune + 1.8, m.plomb, 1]]), S = Re.melange(x, y, h, { al, k, t, c1: '#eef5fb', c2: '#eef5fb', cp: 'PbI₂', ep: .12 });
      lab('Pb(NO₃)₂', x - (v ? 2.9 : 3.9), y + h * .22, al * vu(t, T0 + .4, m.jaune - .2), '#ffffff', .52); lab('KI', x + (v ? 4.6 : 5.9), y + h * 1.28, al * vu(t, T0 + .6, m.jaune - .5), '#ffffff', .52); lab('PbI₂', x + (v ? 3.0 : 3.7), y + h * .22, al * vu(t, m.jaune, m.pre - .3), '#ffe98a', .52); lab(_('précipité', 'precipitate'), x + (v ? 3.3 : 3.6), y + h * .14, al * tot(t, m.pre), '#ffe98a', .54); if (t > m.pre - .2) D.ligne([[x + (v ? 1.95 : 2.35), y + h * .13], [x + h * .30, y + h * .08]], INK, .05, al * tot(t, m.pre));
      modele('double', t, al * g, { n: { A: 'Pb', B: 'NO₃', C: 'K', D: 'I' }, k: seg(t, m.change - .3, m.pot + .2), e: 'Pb(NO₃)₂ + KI → PbI₂ + KNO₃', c: [1, 2, 1, 2], te: m.pot + .6, tl: m.double });
    },

    6(t) {                                                                                          // a barbecue and what burns in it; then a reaction with two names
      const v = D.v, T0 = SC[6].t0, b3 = dbt(6, 3), a = sc(t, T0, b3), c = sc(t, b3), m = { pro: at(6, 0, 'propane'), o2: at(6, 0, 'dioxygene'), com: at(6, 1, 'combustion'), co2: at(6, 1, 'co2'), eau: at(6, 1, 'eau'), cha: at(6, 2, 'chaleur'), lum: at(6, 2, 'lumiere'), brule: at(6, 3, 'brule'), et: at(6, 3, 'et') }, E = 'C₃H₈ + O₂ → CO₂ + H₂O', C = [1, 5, 3, 4];
      if (a > 0) {
        const f = 1 + .35 * seg(t, m.cha - .5, m.cha), x = v ? -1.0 : -6.5, y = v ? 1.25 : -3.55, w = v ? 4.2 : 5.3; D.pic('halo', x, y + .42 * w, w * 2.2, a * (.25 + .5 * (f - 1) / .35)); Re.barbecue(x, y, w, t, { al: a, nom: 'propane' });
        const X = v ? 0 : 5.2, Y = v ? -1.45 : .75, Q = Re.tient(E, C, v ? 9.6 : 8.8, v ? 3.5 : 4.5, 1.05), k = seg(t, m.co2 - 1.5, m.eau + .4), p = seg(t, m.pro - .5, m.pro + .1); D.pic('halo', X, Y, 9, a * .8 * bump(k, 0, 1)); Re.joue(Q.S, k, X, Y, { z: Q.z, al: a * p });
        const yh = 3.7; lab('C₃H₈', X - (v ? 4.6 : 4.4), Y + (v ? 1.3 : 1.7), a * vu(t, m.pro, m.com - .1) * (v ? 0 : 1), '#ffffff', .5); lab(NOM.combustion, v ? 4.0 : X, v ? 5.1 : yh, a * tot(t, m.com), BLEU, .56); Re.equation(E, X, v ? -4.0 : -2.35, v ? .62 : .72, a * tot(t, m.eau + .3), { c: C, larg: v ? 10.3 : 10, lignes: 1 });
        const u = [tot(t, m.cha), tot(t, m.lum)]; lab(_('chaleur', 'heat'), v ? 3.9 : x - 2.2, v ? 4.1 : 2.75, a * u[0], ROUGE, .54); lab(_('lumière', 'light'), v ? 3.9 : x + 2.0, v ? 3.2 : 2.75, a * u[1], OR, .54); D.big(_('C~x~H~y~ + O₂ → CO₂ + H₂O + énergie', 'C~x~H~y~ + O₂ → CO₂ + H₂O + energy'), X, v ? -5.05 : -3.4, v ? .50 : .58, a * u[0], { w: 650 });
      }
      if (c > 0) {
        const r = v ? 3.15 : 3.75, P = v ? [[0, 1.95], [0, -1.95]] : [[-2.45, 0], [2.45, 0]], q = seg(t, m.et - .5, m.et + .5), K = ['#e2574c', '#4a86e8']; P.forEach((p, i) => { const s = c * (i ? .25 + .75 * seg(t, m.et - .7, m.et - .1) : 1); D.ball_(p, r, K[i], s * .15); D.ring(p[0], p[1], r, s, K[i], .07); lab(i ? NOM.synthese : NOM.combustion, v ? p[0] : p[0] + (i ? 1.9 : -1.9), v ? p[1] + (i ? -r : r) + (i ? .1 : -.05) : r - .15, s, i ? BLEU : ROUGE, .52); });
        const w = v ? [[0, 3.55], [0, 0], [0, -3.45]] : [[-3.95, 0], [0, 0], [3.95, 0]]; Ch.flamme(w[0][0], w[0][1] - (v ? .55 : .1), v ? 1.2 : 1.6, t, c); D.big(_('propane', 'propane'), w[0][0], w[0][1] - (v ? .9 : .7), .46, c, { w: 650 });
        const M0 = mix(w[0], w[1], q), sx = v ? M0[0] : M0[0], sy = v ? M0[1] : M0[1], u = c * seg(t, m.brule - .8, m.brule - .1), z = v ? .78 : 1; if (u > 0) { const dx = (1 - q) * (v ? 1.6 : 0), dy = (1 - q) * (v ? -.4 : -2.1); const cx = sx + dx, cy = sy + dy + (v ? .3 : .55), e = u * seg(t, m.et + .3, m.et + .8); D.ball_([cx, cy], 1.0 * z, '#141b33', u); D.coupe(() => { D.g.beginPath(); D.g.arc(D.X(cx), D.Y(cy), .97 * z * D.u, 0, 7); }, () => { Re.lueur(cx, cy, 1.7 * z, u * (.93 + .07 * Math.sin(t * 21))); for (let i = 0; i < 12; i++) { const A = i * .5236 + .2 * Math.sin(t * 2 + i), q = z * (.62 + .22 * Math.sin(t * 9 + i * 2.1)); D.ligne([[cx, cy], [cx + Math.cos(A) * q, cy + Math.sin(A) * q]], '#ffffff', .05 * z, u * .8); } }); if (v) D.big('2 Mg + O₂ → 2 MgO', sx, sy - .82, .38, e, { w: 700 }); else { D.big('2 Mg + O₂', sx, sy - .85, .40, e, { w: 700 }); D.big('→ 2 MgO', sx, sy - 1.4, .40, e, { w: 700 }); } }
        const s = c * seg(t, m.et + .4, m.et + 1); Ch.mol3('ammoniac', w[2][0], w[2][1] + .35, { z: v ? .75 : .95, ry: .5 * Math.sin(t * .6), rx: .3, al: s, ombre: false }); D.big('N₂ + 3 H₂ → 2 NH₃', w[2][0] + (v ? 0 : .1), w[2][1] - (v ? .75 : 1.12), v ? .42 : .42, s, { w: 650 });
      }
    },

    7(t) {                                                                                          // the reactants on the left; what they are, then the type
      const v = D.v, al = sc(t, SC[7].t0), m = { reactifs: at(7, 0, 'reactifs') }, R = [['decomposition', _('un seul composé', 'a single compound'), at(7, 0, 'seul'), at(7, 0, 'dec')], ['synthese', _('deux éléments', 'two elements'), at(7, 1, 'elements'), at(7, 1, 'syn')], ['simple', _('un élément et un composé', 'an element and a compound'), at(7, 1, 'melange'), at(7, 1, 'sim')], ['double', _('deux composés ioniques', 'two ionic compounds'), at(7, 2, 'composes'), at(7, 2, 'dou')], ['combustion', _('un combustible et O₂', 'a fuel and O₂'), at(7, 3, 'combustible'), at(7, 3, 'com')]];
      R.forEach(([type, mot, T1, T2], i) => {
        const y = v ? 4.42 - i * 2.2 : 3.2 - i * 1.6, W = v ? 10.5 : 20.8, H = v ? 2.05 : 1.45, ici = seg(t, T1 - .35, T1) * (i < 4 ? 1 - .0 * t : 1), u = al * seg(t, m.reactifs - .9 + i * .12, m.reactifs - .3 + i * .12), q = u * (.42 + .58 * ici), fini = tot(t, T2), xr = v ? -3.0 : -7.5; D.carte(0, y, W, H, u); D.cadreFin(0, y, W, H, u * vu(t, T1 - .35, (R[i + 1] || [0, 0, 1e9])[2] - .35), '#d97a00', .06);
        const wS = v ? 4.3 : 5.4; Re.schema(type, xr, y, type === 'combustion' ? wS * (v ? 1.05 : 1.0) : wS, 0, { al: q, noms: RIEN }); if (v) { D.big(mot, 2.15, y + .48, .40, u * tot(t, T1), { w: 550 }); D.big(NOM[type], 2.15, y - .42, .50, u * fini, { w: 750, c: '#1646a8' }); } else { D.big(mot, -4.6, y, .53, u * tot(t, T1), { w: 550, al: 'left' }); D.arrow(2.6, y, 3.8, y, u * fini, INK, .09); D.big(NOM[type], 4.2, y, .58, u * fini, { w: 750, c: '#1646a8', al: 'left' }); }
      });
    },

    bilan(t) {
      const v = D.v, s = SC.bilan, b1 = s.beats[1].t0, b2 = s.beats[2].t0, a = sc(t, s.t0, b2), c = sc(t, b2), m = { dec: at('bilan', 0, 'decompose'), o2: at('bilan', 0, 'o2'), alu: at('bilan', 1, 'aluminium'), syn: at('bilan', 1, 'synthese'), reg: at('bilan', 2, 'regarde'), pro: at('bilan', 2, 'produits') };
      if (a > 0) {
        const x = v ? 0 : -6.9, y = v ? 3.75 : 0, r = v ? 1.35 : 2.35; D.plaque(x, y, v ? 10.4 : 7.4, v ? 3.6 : 7.7, '#141b33', a, .4); TY.etoile(x, y + (v ? .1 : .3), r, t, a); lab(_('une étoile du feu d’artifice', 'a star of the firework'), x, y - (v ? 1.5 : 3.25), a * seg(t, s.t0 + .3, s.t0 + .9), '#ffffff', .46);
        const X = v ? 0 : 3.7, B = (j, T, k, e, C, type) => { const Y = v ? (j ? -4.05 : -.35) : (j ? -2.05 : 2.0), u = a * seg(t, T - .7, T); if (u < .01) return; const H = v ? 3.45 : 3.75, W = v ? 10.5 : 12.4; D.carte(X, Y, W, H, u); const Q = Re.tient(e, C, v ? 9.4 : 7.6, v ? 1.45 : 1.95, v ? .62 : .92); Re.joue(Q.S, k, v ? X : X - 1.9, Y + (v ? .32 : .42), { z: Q.z, al: u }); Re.equation(e, v ? X : X - 1.9, Y - (v ? 1.05 : 1.2), v ? .56 : .6, u, { c: C, larg: v ? 10 : 8.2, lignes: 1 }); lab(NOM[type], v ? X : X + 3.75, v ? Y + H / 2 : Y + .35, a * tot(t, j ? m.syn : m.dec), j ? BLEU : OR, .5); };
        B(0, m.dec - .5, seg(t, m.dec, m.o2 + .5), 'KClO₄ → KCl + O₂', [1, 1, 2], 'decomposition'); B(1, m.alu, seg(t, m.alu + .5, m.syn + .4), 'Al + O₂ → Al₂O₃', [4, 3, 2], 'synthese');
      }
      if (c > 0) { const yl = v ? -2.6 : -1.7, F = v ? [[-2.0, 2.6, 2.3, '#69a8ff', m.reg - .7], [2.2, 3.2, 2.0, '#ff5a4e', m.reg + .5], [0, 1.2, 2.2, '#53e08a', m.pro - .4], [-2.6, 3.8, 1.7, '#ffd257', m.pro + .8]] : [[-5.4, 1.6, 2.2, '#69a8ff', m.reg - .7], [1.4, 2.0, 2.1, '#ff5a4e', m.reg + .5], [6.8, 1.5, 2.0, '#53e08a', m.pro - .4], [-2.0, 2.2, 1.7, '#ffd257', m.pro + .8]]; Re.nuit(t, yl, c, (q = 1) => { for (const [x, y, r, k, T] of F) Re.artifice(x, y, r, lin(t, T, T + 3.6), k, c * q, { fusee: lin(t, T - 1.4, T), y0: yl }); }); }
    }
  };
}
