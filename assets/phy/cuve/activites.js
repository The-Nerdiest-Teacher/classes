const ACTIVITES = {
  /* straight waves reach an opening; the width w and the wavelength are the student's. Everything in centimetres */
  ouverture(root) {
    const fait = [0, 0];
    const S = Dc.sim(root, {
      cadre: [18, 9], tel: [10.5, 12], nom: ['Des vagues droites arrivent sur une ouverture, vues d’en haut', 'Straight waves reach an opening, seen from above'],
      curseurs: { w: { nom: ['Largeur de l’ouverture, w', 'Width of the opening, w'], min: 1, max: 8, pas: .5, val: 5, u: 'cm' }, lo: { nom: ['Longueur d’onde, λ', 'Wavelength, λ'], min: 1, max: 4, pas: .5, val: 1.5, u: 'cm' } },
      change: S => dire(S), langue: S => dire(S), toujours: 1,
      dessin: (d, S) => {
        const v = d.v, b = d.bords, k = v ? .50 : .62, w = v ? b.r - b.l - .5 : 12.4, h = v ? 7.2 : b.h - b.b - .6, X = v ? 0 : b.l + w / 2 + .3, Y = v ? b.h - h / 2 - .3 : 0, xm = -w / 2 + (v ? 2.5 : 3.3), g = S.w * k / 2, lo = S.lo * k, tr = (S.reel || 0) * .75, F = Lu.champ('ouv' + v + w.toFixed(2) + S.w + '_' + S.lo, { w, h, lo, mur: { x: xm, trous: [[-g, g]] }, k: 2.2, n: v ? 70 : 60 });
        D.plaque(X, Y, w + .3, h + .3, '#7f88a0', 1, .2); Lu.jouer(F, X, Y, tr); Lu.mur(X + xm, [[Y - g, Y + g]], Y - h / 2, Y + h / 2);
        const xw = X + xm - .5; Dc.cote(xw, Y - g, xw, Y + g, '', 1, { c: '#ffffff', w: .08 }); Dc.lab('w', xw - .62, Y, 1, '#c9f0ee', .42);
        const x = v ? 0 : (X + w / 2 + b.r) / 2 + .02, y = v ? b.b + 1.75 : 0, W = v ? w : b.r - X - w / 2 - .5, H = v ? 3.1 : 5.6, q = S.lo / S.w; D.carte(x, y, W, H);
        if (v) { D.big('λ/w', x - 2.6, y + .75, .5, 1, { w: 650, c: GREY }); D.big(Dc.nb(q, 2), x - 2.6, y - .35, .9, 1, { w: 750, c: q > .75 ? '#c25000' : INK }); D.big(Dc.tr('derrière le mur', 'behind the wall'), x + 1.8, y + .75, .42, 1, { w: 600, c: GREY }); D.big(mots(q), x + 1.8, y - .3, .48, 1, { w: 700 }); }
        else { D.big('λ/w', x, y + 1.9, .52, 1, { w: 650, c: GREY }); D.big(Dc.nb(q, 2), x, y + .75, .95, 1, { w: 750, c: q > .75 ? '#c25000' : INK }); D.big(mots(q), x, y - 1.3, .46, 1, { w: 700 }); }
      }
    });
    function mots(q) { return q < .3 ? Dc.tr('presque tout droit', 'almost straight') : q < .75 ? Dc.tr('elle s’étale un peu', 'it spreads a little') : Dc.tr('elle s’étale partout', 'it spreads everywhere'); }
    function dire(S) {
      const q = S.lo / S.w; if (q <= .25) fait[0] = 1; if (q >= 1 && S.w >= 3) fait[1] = 1; const N = fait[0] + fait[1];
      if (N === 2) S.dit('Les deux défis sont réussis. Ce qui compte, c’est le rapport λ/w : une grande ouverture étale l’onde aussi bien qu’une petite, si λ est assez grande.', 'Both challenges are done. What matters is the ratio λ/w: a wide opening spreads the wave as well as a narrow one, if λ is long enough.');
      else if (fait[0]) S.dit('Premier défi réussi. Deuxième défi : garde une ouverture d’au moins 3 cm et fais quand même étaler l’onde partout.', 'First challenge done. Second challenge: keep an opening of at least 3 cm and still make the wave spread everywhere.');
      else if (fait[1]) S.dit('Deuxième défi réussi. Il reste le premier : fais passer un faisceau presque droit, avec λ/w de 0,25 ou moins.', 'Second challenge done. The first one is left: make a beam that is almost straight, with λ/w of 0.25 or less.');
      else S.dit('Premier défi : fais passer un faisceau presque droit, avec λ/w de 0,25 ou moins.', 'First challenge: make a beam that is almost straight, with λ/w of 0.25 or less.');
    }
    dire(S);
  },

  /* two sources 6 cm apart, a wavelength to find. P moves on a grid of 0.1 cm */
  mesure(root) {
    const D_ = 6, LO = [1.6, 2.4, 2.0, 1.4, 1.8]; let i = 0, R = null;
    const r = S => [Math.hypot(S.x + D_ / 2, S.y), Math.hypot(S.x - D_ / 2, S.y)];
    const S = Dc.sim(root, {
      cadre: [18, 9.6], tel: [10.5, 13], nom: ['Deux sources et un point P, vus d’en haut', 'Two sources and a point P, seen from above'],
      curseurs: { x: { nom: ['P : de gauche à droite', 'P: left to right'], min: -7, max: 7, pas: .1, val: 0, u: 'cm' }, y: { nom: ['P : distance devant les sources', 'P: distance in front of the sources'], min: 4, max: 11, pas: .1, val: 9, u: 'cm' } },
      boutons: { autre: [['Autre longueur d’onde', 'Another wavelength'], S => { i = (i + 1) % LO.length; if (R) R.vide(); dire(S); }] },
      change: S => dire(S), langue: S => dire(S), toujours: 1,
      dessin: (d, S) => {
        const v = d.v, b = d.bords, k = v ? .60 : .66, w = v ? b.r - b.l - .5 : 11.2, h = v ? 8.2 : b.h - b.b - .5, X = v ? 0 : b.l + w / 2 + .25, Y = v ? b.h - h / 2 - .25 : 0, ys = -h / 2 + (v ? .8 : .85), lo = LO[i], tr = (S.reel || 0) * .8, F = Lu.champ('mes' + v + w.toFixed(2) + h.toFixed(2) + lo, { w, h, lo: lo * k, sources: [[-D_ / 2 * k, ys], [D_ / 2 * k, ys]], r0: 3 * k }), S1 = [X - D_ / 2 * k, Y + ys], S2 = [X + D_ / 2 * k, Y + ys], P = [X + S.x * k, Y + ys + S.y * k], [r1, r2] = r(S);
        D.plaque(X, Y, w + .3, h + .3, '#7f88a0', 1, .2); Lu.jouer(F, X, Y, tr); D.ligne([[X, Y + ys + .5], [X, Y + h / 2 - .1]], '#ffd35c', .08, .9, { tirets: 1 });
        for (const [A, c] of [[S1, Lu.C.un], [S2, Lu.C.deux]]) { D.ligne([A, P], '#ffffff', .16); D.ligne([A, P], c, .09); } Lu.pointe(...S1, .27, tr, Lu.C.un, 1, 'S₁'); Lu.pointe(...S2, .27, tr, Lu.C.deux, 1, 'S₂'); D.ball_(P, .19, '#ffffff'); D.ball_(P, .13, INK); Dc.mot('P', P[0] + (S.x > 6 ? -.42 : .42), P[1] + .3, .56);
        const x = v ? 0 : (X + w / 2 + b.r) / 2 + .02, y = v ? b.b + 1.85 : 0, W = v ? w : b.r - X - w / 2 - .5, H = v ? 3.2 : 6.6; D.carte(x, y, W, H); const Q = [['PS₁', Dc.q(r1, 1, 'cm'), Lu.C.un], ['PS₂', Dc.q(r2, 1, 'cm'), Lu.C.deux]];
        Q.forEach(([n, q, c], j) => { if (v) { const X_ = x + (j ? 1 : -1) * W * .25; D.big(n, X_, y + .65, .5, 1, { w: 650, c }); D.big(q, X_, y - .4, .72, 1, { w: 750 }); } else { const Y_ = y + 1.5 - j * 3.0; D.big(n, x, Y_ + .65, .55, 1, { w: 650, c }); D.big(q, x, Y_ - .3, .75, 1, { w: 750 }); } });
      }
    });
    function dire(S) {
      const [r1, r2] = r(S), e = Math.abs(r1 - r2) / LO[i], n = Math.round(e + .5), c = Math.abs(e - (n - .5)) < .06;
      if (c && S.y > 4.05) S.dit('P est au centre d’une bande calme. Lis les deux distances et compte le numéro de la ligne à partir du milieu.', 'P is at the centre of a calm band. Read the two distances and count the number of the line from the middle.');
      else if (Math.abs(e - Math.round(e)) < .06) S.dit('Ici, l’interférence est constructive. Déplace P vers une bande calme.', 'Here, the interference is constructive. Move P to a calm band.');
      else S.dit('Déplace P jusqu’au centre d’une bande calme. La ligne jaune marque le milieu.', 'Move P to the centre of a calm band. The yellow line marks the middle.');
    }
    dire(S);
    R = Dc.reponse(root, ['Longueur d’onde :', 'Wavelength:'], ['cm', 'cm'], () => LO[i], .06, () => { const L_ = Dc.nb(LO[i], 1); return [`λ = ${L_} cm. Sur la ligne n, la différence PS₁ − PS₂ vaut (n − ½) × ${L_} cm : ${[.5, 1.5, 2.5].map(q => Dc.nb(q * LO[i], 1)).join(', ')} cm…`, `λ = ${L_} cm. On line n, the difference PS₁ − PS₂ is (n − ½) × ${L_} cm: ${[.5, 1.5, 2.5].map(q => Dc.nb(q * LO[i], 1)).join(', ')} cm…`]; }, ['λ = différence ÷ (n − ½). Pour la deuxième ligne, divise par 1,5.', 'λ = difference ÷ (n − ½). For the second line, divide by 1.5.']);
  }
};
