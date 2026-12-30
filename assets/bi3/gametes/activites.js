const ACTIVITES = {
  /* ---- the supply of the two ovaries and the work of a testis, from birth to 80 years ---- */
  vie(r) {
    /* the slider follows the age while the years go by */
    const lu = q => q ? [`${q} an${q > 1 ? 's' : ''}`, `${q} year${q > 1 ? 's' : ''}`] : ['naissance', 'birth'], suit = a => { const i = r.querySelector('input[type=range]'), s = r.querySelector('output'); if (i) { i.value = a; s.textContent = deux(lu(a)); i.setAttribute('aria-valuetext', deux(lu(a))); } };
    const rond = q => { const e = 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, q))) - 1); return Math.round(q / e) * e; }, V80 = [...Array(81).keys()];
    Bio.simu(r, {
      nom: ['Faire passer les années dans l’ovaire et dans le testicule', 'Let the years go by in the ovary and in the testis'], taille: [20, 10.4], tel: [11.2, 16.8],
      reglages: [{ id: 'a', nom: ['Âge', 'Age'], min: 0, max: 80, pas: 1, v: 0, lu }],
      etat: () => ({ va: 0, h: 0, n: 0 }), recommencer: true,
      boutons: [{ id: 'va', nom: ['Laisser passer les années', 'Let the years go by'], fort: 1, fait(E, V) { if (V.a >= 80) { V.a = 0; suit(0); } E.va = 1; E.h = E.d = V.a; } }],
      essais: [{ nom: 'five', regle: { a: 5 }, avance: 1 }, { nom: 'fifteen', regle: { a: 15 }, avance: 1 }, { nom: 'thirty', regle: { a: 30 }, avance: 1 }, { nom: 'forty-five', regle: { a: 45 }, avance: 1 }, { nom: 'seventy', regle: { a: 70 }, avance: 1 }, { nom: 'years go by', bouton: 0, avance: 16 }],
      pas(dt, V, E) { if (!E.va) return; if (E.d !== V.a) { E.va = 0; return; } E.h += dt * 6; const a = Math.min(80, Math.round(E.h)); if (a !== V.a) { V.a = E.d = a; suit(a); } if (a >= 80) E.va = 0; },
      dit(V) { const a = V.a, n = rond(GAwk(a)), N = Bio.nb(n), age = a ? `${a} an${a > 1 ? 's' : ''}` : 0;
        const o = !a ? [`<b>À la naissance, la réserve est complète :</b> environ ${N} cellules dans les deux ovaires.`, `<b>At birth, the supply is complete:</b> about ${N} cells in the two ovaries.`] : a < 51 ? [`<b>À ${age}, il reste environ ${N} cellules</b> dans la réserve des deux ovaires.`, `<b>At ${a}, about ${N} cells are left</b> in the supply of the two ovaries.`] : [`<b>À ${age}, la réserve est presque vide</b> : les ovulations sont terminées.`, `<b>At ${a}, the supply is almost empty</b>: ovulation has ended.`];
        const s = a < 12 ? ['Le testicule a ses cellules souches, mais aucun spermatozoïde.', 'The testis has its stem cells, but no sperm.'] : a < 16 ? ['Le testicule commence à fabriquer des spermatozoïdes.', 'The testis is starting to make sperm.'] : a < 50 ? ['Le testicule fabrique des millions de spermatozoïdes par jour.', 'The testis makes millions of sperm a day.'] : ['Le testicule en fabrique encore des millions par jour, un peu moins qu’avant.', 'The testis still makes millions of sperm a day, a little less than before.']; return [o[0] + ' ' + s[0], o[1] + ' ' + s[1]]; },
      dessin(t, V, E) {
        const v = D.v, _ = Bio._, a = V.a, n = GAwk(a), xo = v ? -2.75 : -6.0, yo = v ? 4.95 : 2.5, zo = v ? .55 : .66, xt = v ? 2.75 : 2.3, yt = v ? 4.95 : 1.85, zt = v ? .50 : .55, p = GAprod(a);
        D.big(_('les deux ovaires', 'the two ovaries'), xo, v ? 7.55 : 4.75, .46, 1, { w: 700, note: false }); D.big(_('un tube du testicule', 'a tube of the testis'), v ? xt : xt, v ? 7.55 : 4.75, .46, 1, { w: 700, note: false });
        GAovaire(xo, yo, zo, n / 2000, 1, v ? 1.45 : 1.3); D.big(n < 1000 ? _('moins de 1 000', 'under 1,000') : Bio.nb(rond(n)), xo, yo - (v ? 2.9 : 3.25), v ? .74 : .80, 1, { c: '#a82a6b', w: 780, note: false }); D.big(_('cellules en réserve', 'cells in the supply'), xo, yo - (v ? 3.65 : 3.95), .40, 1, { w: 600, note: false });
        /* the tube, then the sperm that leave it */
        const j = 1 - ez(seg(a, 11, 16)); if (j < 1) Her.d3('tubule', xt, yt, zt); if (j > 0) Her.d3('tubule_j', xt, yt, zt, j);
        for (let i = 0; i < 26; i++) { const k = cl(p * 26 - i); if (k < .02) continue; if (v) { const u = mod(hasard(i * 3) + t * .10, 1), x = -.1 + u * 5.6, y = yo - 3.0 + (hasard(i * 7 + 2) - .5) * 1.0; Her.sperme(x, y, .20, .06 * Math.sin(t + i), { t, n: i, al: k * cl(u * 6) * cl((1 - u) * 6) }); } else { const u = mod(hasard(i * 3) + t * .09, 1), x = 5.2 + u * 4.7, y = yt + (hasard(i * 7 + 2) - .5) * 3.6 + .08 * Math.sin(t * 2 + i); Her.sperme(x, y, .24, .06 * Math.sin(t + i), { t, n: i, al: k * cl(u * 5) * cl((1 - u) * 6) }); } }
        D.big(p < .02 ? _('aucun spermatozoïde', 'no sperm') : a < 16 ? v ? _('les premiers', 'the first ones') : _('les premiers spermatozoïdes', 'the first sperm') : _('des millions par jour', 'millions a day'), xt, v ? yo - 3.8 : yt - 3.1, v ? .42 : .52, 1, { c: '#1f4aa8', w: 750, note: false });
        /* the two curves, from birth to 80 years */
        const G = D.graphe({ x: v ? .35 : 0, y: v ? -3.45 : -3.45, w: v ? 9.2 : 17.4, h: v ? 4.6 : 2.0, xmax: 80, ymax: 1.08, xs: v ? [0, 20, 40, 60, 80] : [0, 10, 20, 30, 40, 50, 60, 70, 80], ys: [0], fx: q => String(q), fy: () => '', xt: _('âge (années)', 'age (years)'), size: v ? .38 : .40 }); G.axes(1);
        const lim = [80, 80]; G.trace(V80.map(q => [q, GAwk(q) / 590000]), '#d6438f', lim[0], 1, { w: .11 }); G.trace(V80.map(q => [q, GAprod(q) * .92]), '#2f6fe0', lim[1], 1, { w: .11 });
        const x = G.P(a, 0)[0]; D.ligne([[x, G.P(0, 0)[1]], [x, G.P(0, 1.08)[1]]], '#1b1633', .05, .55, { tirets: 1 }); D.ball_(G.P(a, n / 590000), .17, '#d6438f', 1); D.ball_(G.P(a, p * .92), .17, '#2f6fe0', 1);
        D.big(_('réserve de l’ovaire', 'supply of the ovary'), G.P(v ? 26 : 23, 0)[0], G.P(0, v ? .40 : .50)[1], v ? .36 : .40, 1, { al: 'left', c: '#a82a6b', w: 700, note: false }); D.big(_('fabrication de spermatozoïdes', 'making of sperm'), v ? G.P(79, 0)[0] : G.P(79, 0)[0], G.P(0, v ? .99 : 1.04)[1], v ? .36 : .40, 1, { al: 'right', c: '#1f4aa8', w: 700, note: false });
      }
    });
  },
  /* ---- the new letters of DNA of one child: from the sperm 6 + 1.51 a year, from the egg 3.6 + 0.37 a year (Iceland, 2017) ---- */
  lettres(r) {
    const mP = a => 6.05 + 1.51 * a, mM = a => 3.61 + .37 * a, gauss = () => { let s = 0; for (let i = 0; i < 12; i++) s += Math.random(); return cl((s - 6), -2.4, 2.4); }, nb = (m, z) => Math.max(0, Math.round(m + z * Math.sqrt(m))), LET = i => 'ACGT'[Math.floor(hasard(i * 7 + 3) * 4) % 4], compte = (V, E) => [nb(mP(V.p), E.z[0]), nb(mM(V.m), E.z[1])];
    Bio.simu(r, {
      nom: ['Compter les nouvelles lettres d’un enfant', 'Count the new letters of a child'], taille: [20, 9.6], tel: [11.2, 16.8],
      reglages: [{ id: 'p', nom: ['Âge du père', 'Father’s age'], min: 15, max: 60, pas: 1, v: 30, lu: q => [`${q} ans`, `${q}`] }, { id: 'm', nom: ['Âge de la mère', 'Mother’s age'], min: 15, max: 45, pas: 1, v: 30, lu: q => [`${q} ans`, `${q}`] }],
      etat: () => ({ z: [.1, -.1], P: [], k: 1, s: 0, file: 0, h: 0 }), recommencer: true,
      boutons: [{ id: 'un', nom: ['Un autre enfant', 'Another child'], fort: 1, fait(E, V) { const [a, b] = compte(V, E); if (!E.P.length) E.P.push([V.p, a, V.m, b]); E.z = [gauss(), gauss()]; E.s++; const c = compte(V, E); E.P.push([V.p, c[0], V.m, c[1]]); E.k = 0; } }, { id: 'cent', nom: ['100 enfants, parents de tous âges', '100 children, parents of all ages'], fait(E) { E.file += 100; } }],
      essais: [{ nom: 'another', bouton: 0, avance: 1 }, { nom: 'old father', regle: { p: 60 }, avance: 1 }, { nom: 'old mother', regle: { p: 20, m: 45 }, avance: 1 }, { nom: 'hundred', bouton: 1, avance: 4 }, { nom: 'three hundred', bouton: [1, 1, 1], avance: 9 }],
      pas(dt, V, E) { E.k = Math.min(1, E.k + dt * 2.2); if (E.file) { E.h += dt; while (E.h > .025 && E.file) { E.h -= .025; E.file--; const p = 15 + Math.floor(Math.random() * 46), m = 15 + Math.floor(Math.random() * 31); E.P.push([p, nb(mP(p), gauss()), m, nb(mM(m), gauss())]); } } },
      dit(V, E) { const [a, b] = compte(V, E), n = E.P.length; return n > 60 ? [`<b>${Bio.nb(n)} enfants.</b> Chaque année de plus chez le père ajoute environ 1,5 lettre. Chez la mère, environ 0,4.`, `<b>${Bio.nb(n)} children.</b> Each additional year adds about 1.5 letters for the father, and about 0.4 for the mother.`] : [`<b>Cet enfant porte ${a + b} nouvelles lettres : ${a} venues de son père et ${b} de sa mère.</b> C’est peu, sur 6 milliards, et la plupart ne changent rien.`, `<b>This child carries ${a + b} new letters: ${a} from the father and ${b} from the mother.</b> That is few, out of 6 billion, and most change nothing.`]; },
      dessin(t, V, E) {
        const v = D.v, _ = Bio._, [a, b] = compte(V, E), col = v ? 16 : 14, q = v ? .64 : .575, x0 = v ? 0 : -5.35, W = col * q, y1 = v ? 6.55 : 3.2, y2 = v ? -.05 : -3.3;
        const tuile = (n, y, f, c, s) => { for (let i = 0; i < n; i++) { const e = ez(cl(E.k * 1.6 - .6 * i / n)), x = x0 - W / 2 + (i % col + .5) * q, yy = y - Math.floor(i / col) * q; D.plaque(x, yy, q * .88 * e, q * .88 * e, f, 1, .09); if (e > .6) D.big(LET(i * 3 + s + E.s * 17), x, yy, v ? .36 : .34, 1, { c, w: 750, note: false }); } };
        tuile(a, y1, '#cfdefb', '#1c469f', 1); tuile(b, y2, '#f8cfe1', '#93265f', 500);
        const T = (y, s, n, f) => { const x = x0 - W / 2; if (f) Her.sperme(x + .35, y, .46, Math.PI, { t, l: v ? 1.1 : .75 }); else Her.d3('ovule_0', x + .75, y, .30); D.big(s, x + (f ? v ? 3.0 : 2.15 : 1.8), y, v ? .44 : .42, 1, { al: 'left', w: 650, note: false }); D.big(String(n), x0 + W / 2, y, .72, 1, { al: 'right', w: 800, note: false, c: f ? '#1c469f' : '#93265f' }); };
        T(y1 + (v ? .95 : .92), _('par le spermatozoïde', 'through the sperm'), a, 1); T(y2 + (v ? 1.12 : 1.02), _('par l’ovule', 'through the egg'), b, 0);
        /* all the children: the number of new letters for the age of each parent */
        const G = D.graphe({ x: v ? .5 : 5.25, y: v ? -5.0 : .25, w: v ? 8.8 : 7.6, h: v ? 4.4 : 6.6, xmax: 60, ymax: 130, xs: [0, 20, 40, 60], ys: [0, 50, 100], fx: q => String(q), fy: q => String(q), xt: _('âge du parent (années)', 'age of the parent (years)'), yt: _('nouvelles lettres', 'new letters'), size: .38 }); G.axes(1);
        for (const [p, k, m, l] of E.P) { D.ball_(G.P(p, k), .075, '#2f6fe0', .55); D.ball_(G.P(m, l), .075, '#d6438f', .55); }
        if (E.P.length > 60) { const e = cl((E.P.length - 60) / 30); D.groupe(e, () => { D.ligne([G.P(15, mP(15)), G.P(60, mP(60))], '#1c469f', .10, 1); D.ligne([G.P(15, mM(15)), G.P(45, mM(45))], '#93265f', .10, 1); }); }
        for (const [x, y, c, s] of [[V.p, a, '#2f6fe0', _('père', 'father')], [V.m, b, '#d6438f', _('mère', 'mother')]]) { const [X, Y] = G.P(x, y); D.ball_([X, Y], .20, '#ffffff', 1); D.ball_([X, Y], .16, c, 1); D.pill(s, X, Y + .62, { al: 1, size: .38, w: 700, ...(c === '#2f6fe0' ? Her.BLEU : Her.ROSE) }); }
      }
    });
  }
};
