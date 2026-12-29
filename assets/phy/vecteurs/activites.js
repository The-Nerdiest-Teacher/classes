const ACTIVITES = {
  /* the second tug: a force and an angle, so that the ship goes straight east with 800 kN */
  remorqueurs(root) {
    const F1 = 500, A1 = 30, somme = S => { const x = F1 * Math.cos(Ph.rad(A1)) + S.f * Math.cos(Ph.rad(S.a)), y = F1 * Math.sin(Ph.rad(A1)) - S.f * Math.sin(Ph.rad(S.a)); return { x, y, R: Math.hypot(x, y), a: Math.atan2(y, x) * 180 / Math.PI }; }, n = (q, d = 0) => Dc.nb(q, d);
    const S = Dc.sim(root, {
      cadre: [19, 8.8], tel: [10.6, 12.4], nom: ['Deux remorqueurs tirent un navire vers la sortie du port, vus d’en haut', 'Two tugs pull a ship towards the harbour exit, seen from above'],
      curseurs: { f: { nom: ['Force du deuxième remorqueur', 'Force of the second tug'], min: 0, max: 700, pas: 10, val: 300, u: 'kN' }, a: { nom: ['Son angle, au sud de l’est', 'Its angle, south of east'], min: 0, max: 70, pas: 1, val: 20, u: '°' } },
      boutons: { tirer: [['Tirer', 'Pull'], S => { S.dit('…', '…'); S.fini = 0; S.zero(true); }], retour: [['Revenir au quai', 'Back to the dock'], S => { S.fini = 0; S.zero(); dire(S); }] }, etat: { fini: 0 },
      change: S => { S.fini = 0; S.zero(); dire(S); }, langue: S => S.fini ? bilan(S) : dire(S), tic: S => { if (S.t >= 5) { S.t = 5; S.marche = false; S.fini = 1; bilan(S); } },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, w = v ? 10.3 : 11.4, h = v ? 6.4 : 8.4, X = v ? 0 : b.l + .25 + w / 2, Y = v ? b.h - .2 - h / 2 : 0, r = somme(S), z = v ? 4.2 : 4.8, bow = [X - (v ? 1.0 : 1.2), Y], L0 = v ? 5.0 : 5.6, dist = L0 * (S.t / 5) ** 2, q = [bow[0] + dist * Math.cos(Ph.rad(r.a)), bow[1] + dist * Math.sin(Ph.rad(r.a))], k = v ? .42 : .46, px = bow[0] + (v ? 4.6 : 5.0);
        D.coupe(() => D.rr(D.X(X - w / 2), D.Y(Y + h / 2), w * D.u, h * D.u, .3 * D.u), () => {
          Dy.eau(1, { r: [X, Y, w, h] }); D.ligne([[X - w / 2, bow[1]], [X + w / 2, bow[1]]], '#ffffff', .05, .8, { tirets: 1 });
          for (const s of [-1, 1]) { D.plaque(px + .3, Y + s * (h / 4 + .50), 1.0, h / 2 - 1.0 + .02, '#c9b98f', 1, .1); D.plaque(px + .3, Y + s * (h / 4 + .50), .72, h / 2 - 1.2, '#ddd0ab', 1, .08); D.ball(s > 0 ? '#12884f' : '#d8322a', px + .3, Y + s * 1.05, .26); }
          if (S.t > 0) D.ligne([bow, q], '#d8322a', .07, .8, { tirets: 1 }); D.tourne(...q, Ph.rad(r.a) * cl(S.t / 2), () => VEC.convoi(...q, z, v ? 2.5 : 2.9, A1 - r.a * cl(S.t / 2), -S.a - r.a * cl(S.t / 2)));
          const al = 1 - cl((S.t - 1.2) / .8), g = cl(S.t / .4); if (al > 0) { Dc.vec(...q, F1 / 100 * k * Math.cos(Ph.rad(A1)), F1 / 100 * k * Math.sin(Ph.rad(A1)), VEC.F1, { w: .15, al }); if (S.f > 0) Dc.vec(...q, S.f / 100 * k * Math.cos(Ph.rad(S.a)), -S.f / 100 * k * Math.sin(Ph.rad(S.a)), VEC.F2, { w: .15, al }); if (g > 0) Dc.vec(...q, r.x / 100 * k, r.y / 100 * k, Dc.C.F, { w: .19, al, k: g }); }
        });
        /* the components */
        const x = v ? 0 : b.r - .25 - 3.4, y = v ? b.b + 2.75 : 0, col = v ? [3.0, 3.2, 3.2] : [2.1, 2.2, 2.2], g = q => (q >= 0 ? '+' : '') + n(Math.round(q)); Ph.tableau(x, y + (v ? .3 : 1.0), col, [['', 'x (kN)', 'y (kN)'], ['F⃗~1~', g(433), g(250)], ['F⃗~2~', '?', '?'], [Dc.tr('F⃗~rés~', 'F⃗~net~'), S.fini ? g(r.x) : '?', S.fini ? g(r.y) : '?']].map((l, i) => i === 2 && S.fini ? [l[0], g(S.f * Math.cos(Ph.rad(S.a))), g(-S.f * Math.sin(Ph.rad(S.a)))] : l), { h: v ? .92 : 1.05, size: v ? .50 : .52, centre: 1 });
        if (S.fini) D.big(`${n(Math.round(r.R))} kN, ${n(Math.abs(r.a), 1)}° ${Math.abs(r.a) < .05 ? '' : r.a > 0 ? Dc.tr('au nord de l’est', 'north of east') : Dc.tr('au sud de l’est', 'south of east')}`, x, v ? y - 2.15 : y - 2.6, .50, 1, { c: Dc.C.F, w: 750 });
      }
    });
    function dire(S) { S.dit('Quelle composante vers le sud doit avoir la deuxième force? Et quelle composante vers l’est?', 'Which component to the south must the second force have? And which component to the east?'); }
    function bilan(S) { const r = somme(S), droit = Math.abs(r.a) <= .6, fort = Math.abs(r.R - 800) <= 12;
      if (droit && fort) S.dit('Réussi! Les composantes vers le nord et vers le sud s’annulent, et celles vers l’est font 800 kN.', 'Done! The components to the north and to the south cancel, and those to the east add up to 800 kN.');
      else if (droit) S.dit(`Le navire sort tout droit, mais la résultante vaut ${n(Math.round(r.R))} kN. Change la composante vers l’est sans toucher à celle vers le sud.`, `The ship goes straight out, but the resultant is ${n(Math.round(r.R))} kN. Change the component to the east without touching the one to the south.`);
      else if (r.a > 0) S.dit(`Le navire dévie vers le nord. Il reste ${n(Math.round(r.y))} kN dans cette direction.`, `The ship drifts to the north. There are ${n(Math.round(r.y))} kN left in that direction.`); else S.dit(`Le navire dévie vers le sud. Il y a ${n(Math.round(-r.y))} kN de trop dans cette direction.`, `The ship drifts to the south. There are ${n(Math.round(-r.y))} kN too many in that direction.`); }
    dire(S);
  },

  /* the force table: find the third mass and its angle */
  table(root) {
    const JEUX = [[[200, 0], [150, 120]], [[180, 40], [220, 165]], [[250, 90], [120, 200]], [[160, 310], [260, 70]]], somme = S => { let x = 0, y = 0; for (const [m, a] of [...JEUX[S.n], [S.m, S.a]]) { x += m * Math.cos(Ph.rad(a)); y += m * Math.sin(Ph.rad(a)); } return { x, y, R: Math.hypot(x, y) }; }, juste = S => { let x = 0, y = 0; for (const [m, a] of JEUX[S.n]) { x -= m * Math.cos(Ph.rad(a)); y -= m * Math.sin(Ph.rad(a)); } return { m: Math.hypot(x, y), a: mod(Math.atan2(y, x) * 180 / Math.PI, 360) }; };
    const K = [Dc.C.v, '#c25400', Dc.C.d], S = Dc.sim(root, {
      cadre: [19, 9.4], tel: [10.6, 13.6], nom: ['Une table de forces vue d’en haut, avec trois masses et un anneau', 'A force table seen from above, with three masses and a ring'],
      curseurs: { m: { nom: ['Troisième masse', 'Third mass'], min: 0, max: 400, pas: 2, val: 100, u: 'g' }, a: { nom: ['Son angle', 'Its angle'], min: 0, max: 359, pas: 1, val: 270, u: '°' } },
      choix: { aide: { options: [['Cacher les vecteurs', 'Hide the vectors'], ['Montrer les vecteurs', 'Show the vectors']], val: 0 } },
      boutons: { retirer: [['Retirer la goupille', 'Remove the pin'], S => { S.dit('…', '…'); S.fini = 0; S.zero(true); }], autres: [['Autres masses', 'Other masses'], S => { S.n = (S.n + 1) % JEUX.length; S.fini = 0; S.zero(); dire(S); }] }, etat: { n: 0, fini: 0 },
      change: (S, q) => { if (q !== 'aide') { S.fini = 0; S.zero(); dire(S); } }, langue: S => S.fini ? bilan(S) : dire(S), tic: S => { if (S.t >= 1.8) { S.t = 1.8; S.marche = false; S.fini = 1; bilan(S); } },
      dessin: (d, S) => {
        const v = d.v, b = d.bords, r = v ? 2.8 : 3.05, X = v ? 0 : b.l + 5.0, Y = v ? b.h - 4.15 : 0, s = somme(S), u = s.R < 6 ? 0 : cl(S.t / .5) ** 2, e = Math.min(.95, s.R / 60) * u, tremble = S.marche ? .03 * Math.sin(S.t * 40) * (1 - S.t / 1.8) : 0, ax = s.R ? s.x / s.R * e + tremble : 0, ay = s.R ? s.y / s.R * e : 0;
        Dy.table(X, Y, r, [...JEUX[S.n].map(([m, a], i) => [a, m + ' g', K[i]]), [S.a, S.m + ' g', K[2], S.m ? 1 : 0]], 1, { ax, ay, size: .36 }); if (S.t === 0) { D.ball_([X, Y], .13, '#d8322a', 1); }
        const x = v ? 0 : b.r - 4.45, y = v ? b.b + 2.7 : 0, w = v ? 10.2 : 8.4, h = v ? 5.0 : 8.6; D.carte(x, y, w, h, 1); if (!S.aide) { D.big(Dc.tr('Calcule la troisième masse|avec les composantes.', 'Calculate the third mass|with components.'), x, y + .5, .50, 1, { w: 650 }); D.big(Dc.tr('Les forces sont proportionnelles|aux masses : garde les grammes.', 'Forces are proportional|to the masses: keep the grams.'), x, y - 1.0, .42, 1, { w: 600, c: GREY }); return; }
        const P = [[0, 0]], T = [...JEUX[S.n], [S.m, S.a]]; for (const [m, a] of T) { const q = P[P.length - 1]; P.push([q[0] + m * Math.cos(Ph.rad(a)), q[1] + m * Math.sin(Ph.rad(a))]); } const xs = P.map(p => p[0]), ys = P.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), z = Math.min((w - 2.2) / Math.max(260, x1 - x0), (h - 2.4) / Math.max(200, y1 - y0)), p = ([a, c]) => [x + (a - (x0 + x1) / 2) * z, y - .15 + (c - (y0 + y1) / 2) * z];
        T.forEach(([m], i) => { const q = p(P[i]), k = p(P[i + 1]); if (m > 3) Dc.vec(...q, k[0] - q[0], k[1] - q[1], K[i], { w: .17, nom: 'F~' + (i + 1) + '~', cote: -1, size: .48 }); }); if (s.R > 6) { const q = p(P[0]), k = p(P[3]); D.ligne([q, k], Dc.C.F, .10, 1, { tirets: 1 }); } D.big(s.R > 6 ? Dc.tr('Il manque le trait rouge pour fermer.', 'The red line is missing to close it.') : Dc.tr('Les trois vecteurs se ferment.', 'The three vectors close up.'), x, y + h / 2 - .45, .42, 1, { w: 650, c: GREY });
      }
    });
    function dire(S) { S.dit('La goupille rouge retient l’anneau. Règle la troisième masse et son angle, puis retire-la.', 'The red pin holds the ring. Set the third mass and its angle, then remove the pin.'); }
    function bilan(S) { const s = somme(S), j = juste(S); if (s.R < 6) S.dit(`L’anneau reste au centre : les trois forces s’annulent. Le calcul donne ${Dc.nb(j.m)} g à ${Dc.nb(j.a)}°. Essaie d’autres masses.`, `The ring stays in the centre: the three forces cancel. The calculation gives ${Dc.nb(j.m)} g at ${Dc.nb(j.a)}°. Try other masses.`); else { const e = Math.abs(((S.a - j.a + 540) % 360) - 180), dm = S.m - j.m; if (e <= 3) S.dit(`L’anneau glisse. L’angle est bon, mais la masse est trop ${dm > 0 ? 'grande' : 'petite'}.`, `The ring slides. The angle is right, but the mass is too ${dm > 0 ? 'large' : 'small'}.`); else if (Math.abs(dm) < 8) S.dit('L’anneau glisse. La masse est bonne, mais pas l’angle.', 'The ring slides. The mass is right, but not the angle.'); else S.dit(`L’anneau glisse : il reste une force qui correspond à ${Dc.nb(s.R)} g. Additionne les x, puis les y.`, `The ring slides: a force that corresponds to ${Dc.nb(s.R)} g is left. Add the x components, then the y components.`); } }
    dire(S);
  }
};
