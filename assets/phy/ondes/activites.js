const ACTIVITES = {
  /* two waves of the same wavelength; the second path is longer by d. Find the values that give a flat line */
  annuler(root) {
    const LO = [2, 3], trouve = [new Set, new Set], amp = S => Math.abs(2 * Math.cos(Math.PI * S.m / LO[S.lo]));
    const S = Dc.sim(root, {
      cadre: [18, 8.6], tel: [10.5, 12], nom: ['Deux ondes et leur somme', 'Two waves and their sum'],
      curseurs: { m: { nom: ['Différence de marche', 'Path difference'], min: 0, max: 8, pas: .1, val: 0, u: 'cm' } },
      choix: { lo: { nom: ['Longueur d’onde', 'Wavelength'], options: [['2,0 cm', '2.0 cm'], ['3,0 cm', '3.0 cm']], val: 0 } },
      change: S => dire(S), langue: S => dire(S), toujours: 1,
      dessin: (d, S) => {
        const v = d.v, b = d.bords, lo = LO[S.lo], k = v ? .95 : 1.3, x0 = v ? b.l + .4 : b.l + 3.1, x1 = v ? b.r - .4 : b.r - 3.3, tr = (S.reel || 0) * .45, A = v ? .62 : .66, Y = v ? [4.35, 2.3, -1.1] : [2.95, 1.05, -2.0], K = Lu.C, f1 = x => A * Math.cos(2 * Math.PI * ((x - x0) / (lo * k) - tr)), f2 = x => A * Math.cos(2 * Math.PI * ((x - x0 + S.m * k) / (lo * k) - tr)), trait = (f, y, c, w) => { const P = []; for (let x = x0; x <= x1; x += .06) P.push([x, y + f(x)]); D.ligne(P, c, w); };
        D.plaque((x0 + x1) / 2, Y[2], x1 - x0 + .4, A * 4 + .6, amp(S) < .12 ? '#dff3e4' : '#ffe9e5', 1, .2); for (const y of Y) D.ligne([[x0, y], [x1, y]], '#8a93a8', .035, .8, { tirets: 1 }); trait(f1, Y[0], K.un, .11); trait(f2, Y[1], K.deux, .11); trait(x => f1(x) + f2(x), Y[2], K.somme, .16);
        [[Dc.tr('onde 1', 'wave 1'), Dc.P.bleu], [Dc.tr('onde 2', 'wave 2'), Dc.P.vert], [Dc.tr('somme', 'sum'), Dc.P.rouge]].forEach(([n, c], i) => Dc.lab(n, v ? b.l + 1.2 : b.l + 1.5, v ? Y[i] + (i === 2 ? 1.85 : 1.02) : Y[i], 1, c, .44));
        const xc = v ? [-1.7, 1.7] : [b.r - 1.65, b.r - 1.65], yc = v ? [-4.55, -4.55] : [Y[0], Y[1]], r = v ? .85 : .78; Lu.aiguille(xc[0], yc[0], r, tr, K.un); Lu.aiguille(xc[1], yc[1], r, tr - S.m / lo, K.deux);
        if (!v) { D.big(Dc.tr('différence', 'difference'), b.r - 1.65, Y[2] + .62, .38, 1, { w: 600, c: GREY }); D.big(Dc.nb(S.m / lo, 2) + ' λ', b.r - 1.65, Y[2] - .15, .62, 1, { w: 750, c: '#c25000' }); } else D.big(Dc.nb(S.m / lo, 2) + ' λ', 3.9, -4.55, .6, 1, { w: 750, c: '#c25000' });
      }
    });
    function dire(S) {
      const lo = LO[S.lo], T = trouve[S.lo], n = Math.round(S.m / lo + .5), plat = Math.abs(S.m - (n - .5) * lo) < .06, liste = () => [...T].sort((a, b) => a - b).map(q => Dc.nb((q - .5) * lo, 1) + ' cm').join(', '); if (plat) T.add(n); const tous = T.has(1) && T.has(2) && T.has(3);
      if (plat && tous) S.dit(`Ligne plate. Les trois plus petites valeurs sont ${Dc.nb(lo * .5, 1)} cm, ${Dc.nb(lo * 1.5, 1)} cm et ${Dc.nb(lo * 2.5, 1)} cm. Divise-les par λ : que remarques-tu?`, `A flat line. The three smallest values are ${Dc.nb(lo * .5, 1)} cm, ${Dc.nb(lo * 1.5, 1)} cm and ${Dc.nb(lo * 2.5, 1)} cm. Divide them by λ: what do you notice?`);
      else if (plat) S.dit(`Ligne plate! Une crête tombe sur un creux. Trouvé : ${liste()}.`, `A flat line! A crest meets a trough. Found: ${liste()}.`);
      else if (Math.abs(S.m / lo - Math.round(S.m / lo)) < .02) S.dit('Les deux ondes sont en phase : la somme est deux fois plus haute.', 'The two waves are in phase: the sum is twice as high.');
      else S.dit(`La somme a une amplitude de ${Dc.nb(amp(S), 1)} fois celle d’une onde.`, `The sum has an amplitude ${Dc.nb(amp(S), 1)} times that of one wave.`);
    }
    dire(S); root.append(el('p', '', bi('Le curseur s’arrête à 8 cm. Calcule la suite : avec λ = 3,0 cm, quelle est la quatrième différence de marche qui annule les ondes?', 'The slider stops at 8 cm. Work out the next one: with λ = 3.0 cm, what is the fourth path difference that cancels the waves?')));
    Dc.reponse(root, ['Différence de marche :', 'Path difference:'], ['cm', 'cm'], () => 10.5, .005, () => ['Les valeurs sont (n − ½)λ. Pour n = 4 : 3,5 × 3,0 cm = 10,5 cm.', 'The values are (n − ½)λ. For n = 4: 3.5 × 3.0 cm = 10.5 cm.'], ['Les trois premières valent 0,5λ, 1,5λ et 2,5λ.', 'The first three are 0.5λ, 1.5λ and 2.5λ.']);
  },

  /* a cork on the water in front of two sources, seen from above; everything in centimetres */
  bouchon(root) {
    const LO = 2, DS = 6, H = 10, calme = new Set, r = x => [Math.hypot(x + DS / 2, H), Math.hypot(x - DS / 2, H)];
    const S = Dc.sim(root, {
      cadre: [18, 9], tel: [10.5, 12.5], nom: ['Un bouchon flotte devant deux sources, vues d’en haut', 'A cork floats in front of two sources, seen from above'],
      curseurs: { x: { nom: ['Position du bouchon', 'Position of the cork'], min: -7, max: 7, pas: .1, val: 4, u: 'cm' } },
      change: S => dire(S), langue: S => dire(S), toujours: 1,
      dessin: (d, S) => {
        const v = d.v, b = d.bords, k = v ? .56 : .62, w = v ? b.r - b.l - .5 : 10.6, h = v ? 7.3 : b.h - b.b - .5, X = v ? 0 : b.l + w / 2 + .25, Y = v ? b.h - h / 2 - .25 : 0, ys = -h / 2 + (v ? .75 : .85), tr = (S.reel || 0) * .8, F = Lu.champ('bch' + v + w.toFixed(2) + h.toFixed(2), { w, h, lo: LO * k, sources: [[-DS / 2 * k, ys], [DS / 2 * k, ys]], r0: LO * k * 2 }), yb = Y + ys + H * k, xb = X + S.x * k, [r1, r2] = r(S.x), a1 = 1 / Math.sqrt(r1), a2 = 1 / Math.sqrt(r2), ph = q => 2 * Math.PI * (q / LO - tr), haut = (a1 * Math.cos(ph(r1)) + a2 * Math.cos(ph(r2))) / (a1 + a2);
        Lu.jouer(F, X, Y, tr, { r: .25 }); Lu.regle(X - 7 * k, yb - .34, 14 * k, 14, 1, { h: .5, div: 2, saut: v ? 2 : 1, f: i => String(Math.abs(i - 7)), size: .25 });
        const S1 = [X - DS / 2 * k, Y + ys], S2 = [X + DS / 2 * k, Y + ys]; D.ligne([S1, [xb, yb]], '#ffffff', .15); D.ligne([S2, [xb, yb]], '#ffffff', .15); D.ligne([S1, [xb, yb]], Lu.C.un, .08); D.ligne([S2, [xb, yb]], Lu.C.deux, .08); Lu.pointe(...S1, .28, tr, Lu.C.un, 1, 'S₁'); Lu.pointe(...S2, .28, tr, Lu.C.deux, 1, 'S₂');
        D.shade(xb + .1 + .10 * haut, yb - .1 - .12 * haut, .38, .6); D.ball('#c98a4b', xb, yb, .30 * (1 + .30 * haut)); D.ball_([xb, yb], .09, '#8a5626', 1);
        const x = v ? 0 : (X + w / 2 + b.r) / 2 + .05, W = v ? w : b.r - X - w / 2 - .5, y = v ? b.b + 2.15 : 0, Hc = v ? 3.9 : 7.6, e = Math.abs(r1 - r2), L4 = [['r₁', Dc.q(r1, 1, 'cm'), Lu.C.un], ['r₂', Dc.q(r2, 1, 'cm'), Lu.C.deux], [Dc.tr('différence', 'difference'), Dc.q(e, 1, 'cm'), '#c25000'], [Dc.tr('différence ÷ λ', 'difference ÷ λ'), Dc.nb(e / LO, 2), '#c9187a']]; D.carte(x, y, W, Hc);
        L4.forEach(([n, q, c], i) => { if (v) { const X_ = x + (i % 2 ? 1 : -1) * W * .25, Y_ = y + (i < 2 ? .95 : -.75); D.big(n, X_, Y_ + .38, .40, 1, { w: 600, c: GREY }); D.big(q, X_, Y_ - .28, .54, 1, { w: 750, c }); } else { const Y_ = y + 2.85 - i * 1.8; D.big(n, x, Y_ + .38, .42, 1, { w: 600, c: GREY }); D.big(q, x, Y_ - .32, .62, 1, { w: 750, c }); } });
      }
    });
    function dire(S) {
      const [r1, r2] = r(S.x), e = Math.abs(r1 - r2) / LO, n = Math.round(e + .5), c = Math.abs(e - (n - .5)) < .055; if (c) calme.add(Math.sign(S.x) * n); const N = calme.size;
      if (c) S.dit(`Presque calme : une crête arrive avec un creux. ${N} endroit${N > 1 ? 's' : ''} trouvé${N > 1 ? 's' : ''}. ${N > 1 ? 'La différence de marche n’est jamais un nombre entier de longueurs d’onde.' : 'Cherche un autre endroit calme.'}`, `Almost calm: a crest arrives with a trough. ${N} place${N > 1 ? 's' : ''} found. ${N > 1 ? 'The path difference is never a whole number of wavelengths.' : 'Look for another calm place.'}`);
      else if (Math.abs(e - Math.round(e)) < .055) S.dit(`Le bouchon bouge beaucoup : les ondes arrivent en phase.${S.x === 0 ? ' Ici, les deux trajets sont égaux.' : ''}`, `The cork moves a lot: the waves arrive in phase.${S.x === 0 ? ' Here, the two paths are equal.' : ''}`);
      else S.dit('Le bouchon bouge un peu. La longueur d’onde est de 2,0 cm. Vers quel côté bouge-t-il moins?', 'The cork moves a little. The wavelength is 2.0 cm. On which side does it move less?');
    }
    dire(S);
  }
};
