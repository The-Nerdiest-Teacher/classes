/* a small white panel with a number: n = the number, s = what it counts */
function GNchiffre(x, y, w, h, n, s, c = INK, z = 1) { GNombre(x, y, w, h, .16); D.plaque(x, y, w, h, '#ffffff', 1, .16); D.big(n, x, y + h * .17, .82 * z, 1, { w: 860, c, note: false }); D.big(s, x, y - h * .27, .40 * z, 1, { c: GNG, note: false }); }

const ACTIVITES = {
  /* ---- a hidden piece of chromosome, pieces of nine letters read at random, and a vote for each letter ---- */
  assembler(r) {
    const N = 24, M = 9, MAX = 80, alea = n => Math.floor(Math.random() * n), autre = l => 'ATGC'.replace(l, '')[alea(3)];
    /* what the computer writes: '' = never read, '?' = a draw */
    const vote = (E, tous) => Array.from({ length: N }, (_, i) => { const c = {}; for (const q of E.L) if ((tous || E.t > q.d + .45) && i >= q.a && i < q.a + M) c[q.s[i - q.a]] = (c[q.s[i - q.a]] || 0) + 1; const o = Object.entries(c).sort((a, b) => b[1] - a[1]); return !o.length ? '' : o[1] && o[1][1] === o[0][1] ? '?' : o[0][0]; });
    const compte = (E, tous) => { const W = vote(E, tous), v = W.filter(l => !l).length, d = W.filter(l => l === '?').length; return { W, trous: v, doutes: d, faux: W.filter((l, i) => l && l !== '?' && l !== E.G[i]).length, moy: E.L.reduce((a, q) => a + (tous || E.t > q.d + .45 ? Math.min(N, q.a + M) - Math.max(0, q.a) : 0), 0) / N }; };
    const lire = (E, n) => { for (let i = 0; i < n && E.L.length < MAX; i++) { const a = alea(N + M - 5) - M + 3, s = Array.from({ length: M }, (_, j) => { const l = E.G[a + j] || 'ATGC'[alea(4)]; return Math.random() < .05 ? autre(l) : l; }); let e = 0; while (E.L.some(q => q.e === e && Math.abs(q.a - a) <= M)) e++; E.L.push({ a, s, e, d: E.t + (n > 1 ? i * .09 : 0) }); } };
    const ch = x => [x.toFixed(1).replace('.', ','), x.toFixed(1)];
    Bio.simu(r, {
      nom: ['Une suite de lettres cachée, des morceaux de neuf lettres lus au hasard et la suite que l’ordinateur en tire', 'A hidden row of letters, pieces of nine letters read at random and the row that the computer gets from them'], taille: [20, 10.4], tel: [11.4, 13.6],
      boutons: [{ id: 'un', nom: ['Lire un morceau', 'Read one piece'], fait: E => lire(E, 1) }, { id: 'dix', nom: ['Lire dix morceaux', 'Read ten pieces'], fort: true, fait: E => lire(E, 10) }], recommencer: true,
      etat: () => ({ t: 0, L: [], G: Array.from({ length: N }, () => 'ATGC'[alea(4)]), h: .6 }), pas(dt, V, E) { E.t += dt; const n = Math.max(1, ...E.L.map(q => q.e + 1)); E.h += ((D && D.v ? 6.5 : 6.9) / Math.max(n, 11) - E.h) * Math.min(1, dt * 6); },
      essais: [{ nom: 'start', avance: .5 }, { nom: 'one', bouton: 0, avance: 1.5 }, { nom: 'ten', bouton: 1, avance: 2.5 }, { nom: 'eighty', bouton: [1, 1, 1, 1, 1, 1, 1, 1], avance: 4 }],
      dit(V, E) {
        const q = compte(E, 1), [f, a] = ch(q.moy), pl = (n, s, p) => `${n} ${n > 1 ? p : s}`; if (!E.L.length) return ['La suite de lettres est cachée. Fais lire un premier morceau.', 'The row of letters is hidden. Have a first piece read.'];
        const F = [], A = []; if (q.trous) { F.push(pl(q.trous, 'trou', 'trous')); A.push(pl(q.trous, 'gap', 'gaps')); } if (q.doutes) { F.push(pl(q.doutes, 'lettre incertaine', 'lettres incertaines')); A.push(pl(q.doutes, 'uncertain letter', 'uncertain letters')); } if (q.faux) { F.push(pl(q.faux, 'erreur', 'erreurs')); A.push(pl(q.faux, 'mistake', 'mistakes')); }
        const lie = (L, m) => L.length > 1 ? L.slice(0, -1).join(', ') + ' ' + m + ' ' + L[L.length - 1] : L[0], fin = E.L.length >= MAX;
        if (!F.length) return [`Chaque lettre a été lue <b>${f} fois</b> en moyenne : ni trou, ni erreur. Recommence avec une autre suite. En faut-il toujours autant?`, `Each letter was read <b>${a} times</b> on average: no gap, no mistake. Start again with another row. Does it always take as many?`];
        return [`Chaque lettre a été lue <b>${f} fois</b> en moyenne. Il reste ${lie(F, 'et')}.` + (fin ? ' La pile est pleine : recommence.' : ''), `Each letter was read <b>${a} times</b> on average. There ${q.trous + q.doutes + q.faux > 1 ? 'are' : 'is'} still ${lie(A, 'and')}.` + (fin ? ' The pile is full: start again.' : '')];
      },
      dessin(t, V, E) {
        const _ = Bio._, v = D.v, w = v ? .452 : .625, x0 = v ? -N * w / 2 : -9.75, yv = v ? 5.0 : 3.75, yh = yv - w * .5 - (v ? .62 : .55), q = compte(E), h = E.h; D.plaque(0, 0, v ? 11.3 : 19.9, v ? 13.5 : 10.3, '#f4f5fd', 1, .3);
        D.big(_('ce que l’ordinateur écrit', 'what the computer writes'), x0 + .03, yv + w * .5 + .38, v ? .40 : .44, 1, { al: 'left', w: 750, c: INK, note: false }); GNcarte(x0 + N * w / 2, yv, N * w + .2, w + .2, 1, '#ffffff', .1);
        q.W.forEach((l, i) => { const x = x0 + (i + .5) * w; if (!l) { D.plaque(x, yv, w * .9, w * .9, '#e3e5f2', 1, .1); D.big('?', x, yv, w * .55, 1, { c: '#9a9dbb', w: 800, note: false }); } else if (l === '?' || l !== E.G[i]) { D.plaque(x, yv, w * 1.16, w * 1.5, GNO, 1, .12); if (l === '?') D.big('?', x, yv, w * .7, 1, { c: '#ffffff', w: 850, note: false }); else GNl(l, x, yv, w * .84); } else GNl(l, x, yv, w); });
        for (const p of E.L) { const k = ez(seg(E.t, p.d, p.d + .45)); if (k <= 0) continue; const y = L(yh - 7.4, yh - (p.e + .5) * h, k); for (let j = 0; j < M; j++) { const i = p.a + j; if (i < 0 || i >= N) continue; const x = x0 + (i + .5) * w, faux = p.s[j] !== E.G[i]; if (faux) D.plaque(x, y, w * 1.02, h * .98, GNO, k, .05); if (h > .36) GNl(p.s[j], x, y, Math.min(w, h * .9) * (faux ? .80 : .98), k); else D.plaque(x, y, w * (faux ? .7 : .97), h * (faux ? .55 : .80), GNC[p.s[j]], k, .03); } }
        if (!E.L.length) D.big(_('aucun morceau lu', 'no piece read yet'), x0 + N * w / 2, yh - 2.6, v ? .5 : .56, 1, { c: '#9a9dbb', w: 700, note: false });
        const B = [[String(E.L.length), _('morceaux lus', 'pieces read'), INK], [_(...ch(q.moy)), _('lectures par lettre', 'readings per letter'), INK], [String(q.trous + q.doutes), _('trous ou doutes', 'gaps or doubts'), GNG], [String(q.faux), _('erreurs', 'mistakes'), GNOT]]; B.forEach(([n, s, c], i) => v ? GNchiffre(-4.12 + i * 2.75, -5.55, 2.6, 1.75, n, s.replace(' ', '|'), c, .82) : GNchiffre(7.65, 3.55 - i * 2.35, 3.95, 2.05, n, s, c));
      }
    });
  },
  /* ---- twice as much, but twice what: two groups of a thousand people ---- */
  risque(r) {
    const R = [1, 2, 3, 5, 10, 20, 30, 50, 100, 130, 200], calc = V => { const a = R[V.r], b = a * V.m; return { a, b, d: b - a }; };
    const pers = n => [n > 1 ? `${n} personnes` : 'une seule personne', n > 1 ? `${n} people` : 'only one person'];
    Bio.simu(r, {
      nom: ['Mille personnes sans l’allèle et mille personnes qui le portent ; les malades sont en rouge', 'A thousand people without the allele and a thousand who carry it; those who are ill are in red'], taille: [20, 9.4], tel: [11.4, 13.8],
      reglages: [{ id: 'r', nom: ['Malades sans l’allèle', 'People ill without the allele'], min: 0, max: R.length - 1, pas: 1, v: 4, lu: k => [`${R[k]} sur 1000`, `${R[k]} in 1,000`] }, { id: 'm', nom: ['L’allèle multiplie ce risque par', 'The allele multiplies this risk by'], min: 2, max: 5, pas: 1, v: 3, lu: k => [String(k), String(k)] }],
      etat: V => ({ a: calc(V).a, b: calc(V).b, t: 0 }), pas(dt, V, E) { const q = calc(V), f = Math.min(1, dt * 7); E.t += dt; E.a += (q.a - E.a) * f; E.b += (q.b - E.b) * f; if (Math.abs(q.a - E.a) < .3) E.a = q.a; if (Math.abs(q.b - E.b) < .3) E.b = q.b; },
      essais: [{ nom: 'start', avance: 2 }, { nom: 'rare x2', regle: { r: 0, m: 2 }, avance: 2 }, { nom: 'hundred x2', regle: { r: 8, m: 2 }, avance: 2 }, { nom: 'breast', regle: { r: 9, m: 5 }, avance: 2 }, { nom: 'max', regle: { r: 10, m: 5 }, avance: 2 }],
      dit(V, E) {
        const { a, b, d } = calc(V), [pf, pa] = pers(d), fois = ['', '', 'Deux', 'Trois', 'Quatre', 'Cinq'][V.m], tim = ['', '', 'Twice', 'Three times', 'Four times', 'Five times'][V.m], s = n => n > 1 ? 's' : ''; let f = `« ${fois} fois plus » veut dire ici <b>${pf} de plus</b> sur 1000 : ${b} malades au lieu de ${a}. `, e = `“${tim} as much” means here <b>${d > 1 ? d + ' more people' : 'only one more person'}</b> in 1,000: ${b} ill instead of ${a}. `;
        if (b < 1000) { f += `Les ${1000 - b} autres personnes qui portent l’allèle restent sans la maladie.`; e += `The other ${1000 - b} people who carry the allele stay free of the disease.`; } else { f += 'Toutes les personnes qui portent l’allèle tombent malades.'; e += 'All the people who carry the allele become ill.'; }
        if (V.r === 9 && V.m === 5) { f += ' C’est à peu près le cas de certains changements du gène BRCA1, pour le cancer du sein chez les femmes.'; e += ' This is roughly the case of some changes in the BRCA1 gene, for breast cancer in women.'; } return [f, e];
      },
      dessin(t, V, E) {
        const _ = Bio._, v = D.v, nc = v ? 50 : 40, p = v ? .212 : .228, nl = 1000 / nc, rr = p * .37, g = D.g, q = calc(V); D.plaque(0, 0, v ? 11.3 : 19.9, v ? 13.7 : 9.3, '#f4f5fd', 1, .3);
        [[_('sans l’allèle', 'without the allele'), E.a, 0], [_('avec l’allèle', 'with the allele'), E.b, 1]].forEach(([s, n, i]) => { const x = v ? 0 : (i ? 4.95 : -4.95), y = v ? (i ? -3.0 : 3.6) : -.1, w = nc * p, h = nl * p, Y = y + h / 2, N_ = Math.round(n), A = Math.round(E.a); D.big(s, x - w / 2, Y + (v ? .62 : .68), v ? .48 : .54, 1, { al: 'left', w: 820, c: i ? GNA : INK, note: false }); D.big(_(`${N_} malade${N_ > 1 ? 's' : ''}`, `${N_} ill`), x + w / 2, Y + (v ? .62 : .68), v ? .56 : .66, 1, { al: 'right', w: 860, c: GNM, note: false });
          for (const [c, a, b] of [['#c3c7de', N_, 1000], [i ? '#e889a9' : GNM, 0, i ? Math.min(A, N_) : N_], [GNM, i ? A : 0, i ? N_ : 0]]) { if (b <= a) continue; g.fillStyle = c; g.beginPath(); for (let j = a; j < b; j++) { const X = D.X(x - w / 2 + (j % nc + .5) * p), W = D.Y(Y - (Math.floor(j / nc) + .5) * p), rd = rr * (c === '#c3c7de' ? 1 : 1.22) * D.u; g.moveTo(X + rd, W); g.arc(X, W, rd, 0, 7); } g.fill(); }
          if (i && N_ > A) { const y1 = Y - h - (v ? .45 : .52); D.ball_([x - w / 2 + .15, y1], .13, '#e889a9', 1); D.big(_('comme sans l’allèle', 'same as without it'), x - w / 2 + .42, y1, v ? .38 : .42, 1, { al: 'left', c: INK, note: false }); D.ball_([x + (v ? .55 : .75), y1], .13, GNM, 1); D.big(_(`${N_ - A} de plus`, `${N_ - A} more`), x + (v ? .82 : 1.02), y1, v ? .44 : .48, 1, { al: 'left', w: 850, c: GNMT, note: false }); } });
      }
    });
  },
  /* ---- a balance: the student gives a weight to each argument ---- */
  balance(r) {
    const CO = ['#0b7285', '#2b4fb8', '#7d43bd', '#c9730a', '#c2255c', '#5f7a12'], LE = 'ABCDEF', Q = [
      { o: ['La thérapie génique', 'Gene therapy'], q: ['Une province devrait-elle payer 4,7 millions de dollars pour traiter une personne atteinte d’hémophilie B?', 'Should a province pay 4.7 million dollars to treat a person who has hemophilia B?'], a: [
        ['Une seule dose remplace des piqûres pendant des années, et ces piqûres coûtent cher aussi.', 'A single dose replaces injections for years, and these injections are expensive too.'], ['Personne ne choisit sa maladie. Les soins ne devraient pas dépendre de ce qu’une personne gagne.', 'Nobody chooses their disease. Care should not depend on how much a person earns.'], ['Plus on traite de personnes, mieux on apprend à le faire, et plus le prix peut baisser.', 'The more people are treated, the better we learn to do it, and the more the price can go down.'],
        ['Le même argent pourrait soigner beaucoup d’autres personnes.', 'The same money could treat many other people.'], ['On ne sait pas encore combien de temps l’effet dure.', 'We do not know yet how long the effect lasts.'], ['Si la province accepte ce prix, d’autres entreprises en demanderont d’aussi élevés.', 'If the province accepts this price, other companies will ask for prices just as high.']] },
      { o: ['Le saumon modifié', 'The modified salmon'], q: ['Le Canada devrait-il permettre d’élever un saumon modifié pour le vendre?', 'Should Canada allow a modified salmon to be farmed and sold?'], a: [
        ['Il grandit deux fois plus vite : le même bassin nourrit plus de personnes.', 'It grows twice as fast: the same tank feeds more people.'], ['Santé Canada le juge aussi sûr que les autres saumons.', 'Health Canada finds it as safe as other salmon.'], ['Élevé sur la terre ferme, il ne touche ni la mer ni les saumons sauvages.', 'Raised on dry land, it touches neither the sea nor wild salmon.'],
        ['Si un poisson capable de se reproduire s’échappait, le gène pourrait passer à des truites sauvages.', 'If a fish able to reproduce escaped, the gene could pass to wild trout.'], ['Aucune étiquette ne l’annonce : la personne qui l’achète ne peut pas choisir.', 'No label says so: the person who buys it cannot choose.'], ['Un animal n’est pas une machine. On ne devrait pas changer son ADN pour gagner du temps.', 'An animal is not a machine. We should not change its DNA to save time.']] },
      { o: ['Le test à la maison', 'The home test'], q: ['Une personne de ton âge devrait-elle pouvoir acheter seule un test d’ADN?', 'Should a person your age be able to buy a DNA test on their own?'], a: [
        ['Son corps lui appartient : elle a le droit de connaître ses propres lettres.', 'Their body belongs to them: they have the right to know their own letters.'], ['Un risque connu tôt permet parfois de mieux se protéger.', 'Knowing about a risk early sometimes makes it possible to protect oneself better.'], ['C’est une façon concrète d’apprendre la génétique et l’histoire de sa famille.', 'It is a concrete way to learn genetics and the history of one’s family.'],
        ['Le test parle aussi de ses parents, de ses frères et de ses sœurs, qui n’ont rien demandé.', 'The test also speaks about their parents, brothers and sisters, who did not ask for anything.'], ['On change un mot de passe volé, pas un génome volé.', 'A stolen password can be changed. A stolen genome cannot.'], ['Un risque mal compris peut faire peur pour rien, si personne n’est là pour l’expliquer.', 'A risk that is not well understood can cause fear for nothing, if nobody is there to explain it.']] },
      { o: ['Les cellules souches', 'Stem cells'], q: ['La recherche devrait-elle pouvoir utiliser des cellules souches qui viennent d’embryons?', 'Should research be able to use stem cells that come from embryos?'], a: [
        ['Ces cellules peuvent devenir presque toutes les cellules du corps et aider à comprendre des maladies graves.', 'These cells can become almost every cell of the body and help to understand serious diseases.'], ['Ces embryons ne serviront plus à avoir un enfant, et les personnes concernées ont donné leur accord.', 'These embryos will no longer be used to have a child, and the people concerned have agreed.'], ['La loi fixe des limites : rien après le 14e jour, et aucun embryon créé pour la recherche.', 'The law sets limits: nothing after the 14th day, and no embryo created for research.'],
        ['Pour certaines personnes, un embryon a la même valeur qu’un enfant.', 'For some people, an embryo has the same value as a child.'], ['On sait ramener des cellules de peau à un état semblable, sans embryon.', 'Skin cells can be brought back to a similar state, without an embryo.'], ['Annoncer trop tôt des guérisons donne de faux espoirs aux malades.', 'Announcing cures too early gives patients false hope.']] },
      { o: ['L’étiquette', 'The label'], q: ['La loi devrait-elle obliger les entreprises à étiqueter les aliments modifiés?', 'Should the law force companies to label modified foods?'], a: [
        ['Chaque personne peut choisir selon ses valeurs, même sans danger pour la santé.', 'Each person can choose according to their values, even with no danger to health.'], ['On peut suivre un produit et retrouver d’où il vient.', 'A product can be followed back to where it came from.'], ['On fait plus facilement confiance à une entreprise qui ne cache rien.', 'It is easier to trust a company that hides nothing.'],
        ['Une étiquette obligatoire signale d’habitude un danger, et Santé Canada n’en a trouvé aucun.', 'A mandatory label usually signals a danger, and Health Canada has found none.'], ['Séparer et vérifier les récoltes coûte de l’argent : le prix des aliments peut monter.', 'Separating and checking harvests costs money: food prices can go up.'], ['Les entreprises qui le veulent peuvent déjà écrire « sans OGM ».', 'Companies that want to can already write “GMO-free”.']] } ];
    const P = Q.map(() => [0, 0, 0, 0, 0, 0]), NIV = [['rien', 'nothing'], ['un peu', 'a little'], ['assez', 'quite a lot'], ['beaucoup', 'a lot']], hautS = el('div'), liste = el('div', 'gn_args'); let cur = -1, B = [], S = null;
    if (!document.getElementById('gn_css')) { const s = document.createElement('style'); s.id = 'gn_css'; s.textContent = `
.bio .gn_args{margin:18px 0 6px}
.bio .gn_args h4{font-size:19px;line-height:1.35;margin:0 0 12px;max-width:44em}
.bio .gn_cols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 34px}
.bio .gn_cols h5{font-size:17px;margin:0 0 2px}
.bio .gn_arg{border-top:1px solid var(--line);padding:12px 0 14px}
.bio .gn_arg p{margin:0 0 9px;display:grid;grid-template-columns:30px minmax(0,1fr);gap:10px;line-height:1.4;font-size:16.5px}
.bio .gn_arg p b{width:28px;height:28px;border-radius:50%;color:#fff;display:grid;place-items:center;font-size:15px}
.bio .gn_niv{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin-left:40px;border:1px solid var(--line);border-radius:5px;overflow:hidden;max-width:400px}
.bio .gn_niv button{border:0;border-left:1px solid var(--line);background:var(--paper);color:var(--ink);font:inherit;font-size:15px;line-height:1.15;min-height:44px;padding:4px 3px;cursor:pointer}
.bio .gn_niv button:first-child{border-left:0}
.bio .gn_niv button:hover{background:var(--tint)}
.bio .gn_niv button:focus-visible{outline:3px solid #2b4fb8;outline-offset:-3px}
.bio .gn_niv button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
@media(max-width:700px){.bio .gn_cols{grid-template-columns:minmax(0,1fr)}.bio .gn_cols>div+div{margin-top:14px}.bio .gn_niv{margin-left:0;max-width:none}}`; document.head.append(s); }
    const marque = () => B.forEach((g, i) => g.forEach((b, k) => b.setAttribute('aria-pressed', P[cur][i] === k)));
    function construit(q) {
      cur = q; B = []; liste.innerHTML = ''; liste.append(el('h4', '', deux(Q[q].q))); const cols = el('div', 'gn_cols'); liste.append(cols);
      for (const c of [0, 1]) { const z = el('div'); z.append(el('h5', '', deux(c ? ['Contre', 'Against'] : ['Pour', 'For']))); cols.append(z); for (let j = 0; j < 3; j++) { const i = c * 3 + j, a = el('div', 'gn_arg'), n = el('div', 'gn_niv'); n.setAttribute('role', 'group'); nommer(n, `Poids de l’argument ${LE[i]}`, `Weight of argument ${LE[i]}`, ['aria-label']); a.append(el('p', '', `<b style="background:${CO[i]}">${LE[i]}</b><span>${deux(Q[q].a[i])}</span>`)); B.push(NIV.map((s, k) => { const b = bouton('', deux(s), () => { P[cur][i] = k; marque(); if (S) S.change(); }); n.append(b); return b; })); a.append(n); z.append(a); } }
      marque();
    }
    const som = (q, c) => P[q].slice(c * 3, c * 3 + 3).reduce((a, b) => a + b, 0);
    /* where the stone i is: k = 0 on the table, 1 in its pan */
    const geo = () => D && D.v ? { z: .80, y: 2.95, t: -2.3, e: 1.48, d: 3.3, h: -.92, b: -3.75 } : { z: 1.18, y: 3.55, t: -3.35, e: 1.75, d: 6.1, h: -2.22, b: -4.65 }, ray = (E, i) => D && D.v ? .34 + .085 * E.p[i] : .44 + .13 * E.p[i];
    /* the place of each stone in its pan, from the middle of the pan: one alone, two side by side, the third one on top */
    const range = (E, q) => { const O = [0, 1, 2, 3, 4, 5].map(i => [0, ray(E, i)]); for (const c of [0, 3]) { const I = [0, 1, 2].map(j => c + j).filter(i => P[q][i]); if (I.length > 1) { const [a, b, e] = I, ra = ray(E, a), rb = ray(E, b), d = (ra + rb) * .49; O[a][0] = -d; O[b][0] = d; if (e != null) { const re = ray(E, e), m = (ra + rb) / 2; O[e] = [(ra - rb) * .5, m + Math.sqrt(Math.max(.05, (m + re) ** 2 - d * d)) * .97]; } } } return O; };
    r.innerHTML = ''; r.append(hautS, liste); construit(0);
    S = Bio.simu(hautS, {
      nom: ['Une balance avec les arguments pour dans le plateau de gauche et les arguments contre dans celui de droite', 'A balance with the arguments for in the left pan and the arguments against in the right pan'], taille: [20, 9.4], tel: [11.4, 7.6],
      choix: [{ id: 'q', nom: ['Question', 'Question'], options: Q.map(q => q.o), v: 0 }], repart: ['q'],
      etat: V => { const E = { a: 0, w: 0, t: 0, k: P[V.q].map(x => x ? 1 : 0), p: P[V.q].slice() }; E.o = range(E, V.q); return E; },
      pas(dt, V, E) { const c = cl((som(V.q, 0) - som(V.q, 1)) * .045, -.25, .25), f = Math.min(1, dt * 6); E.t += dt; for (let i = 0; i < 6; i++) { E.k[i] += ((P[V.q][i] ? 1 : 0) - E.k[i]) * f; E.p[i] += (P[V.q][i] - E.p[i]) * f; } range(E, V.q).forEach((q, i) => { const g = E.k[i] < .05 ? 1 : f; E.o[i][0] += (q[0] - E.o[i][0]) * g; E.o[i][1] += (q[1] - E.o[i][1]) * g; }); E.w += ((c - E.a) * 22 - E.w * 3.4) * dt; E.a += E.w * dt; },
      clic(x, y, V, E) { for (let i = 0; i < 6; i++) if (E.P && Math.hypot(x - E.P[i][0], y - E.P[i][1]) < E.P[i][2] + .25) { P[V.q][i] = (P[V.q][i] + 1) % 4; marque(); return; } },
      essais: [{ nom: 'start', avance: 1 }, { nom: 'some', clic: [[-7.85, -3.35], [-7.85, -3.35], [-6.1, -3.35], [6.1, -3.35]], avance: 4 }, { nom: 'all', clic: [[-7.85, -3.35], [-7.85, -3.35], [-7.85, -3.35], [-6.1, -3.35], [-6.1, -3.35], [-4.35, -3.35], [4.35, -3.35], [6.1, -3.35], [7.85, -3.35], [7.85, -3.35], [7.85, -3.35]], avance: 5 }, { nom: 'salmon', regle: { q: 1 }, avance: 1 }],
      dit(V, E) {
        if (cur !== V.q) construit(V.q); const a = som(V.q, 0), b = som(V.q, 1), d = a - b, p = P[V.q]; if (!a && !b) return ['Aucun argument ne pèse encore. Donne un poids à chacun, sous la balance ou en touchant une pierre.', 'No argument weighs anything yet. Give each one a weight, below the balance or by touching a stone.'];
        let f = `Pour : <b>${a}</b>. Contre : <b>${b}</b>. `, e = `For: <b>${a}</b>. Against: <b>${b}</b>. `; if (!d) return [f + 'La balance est en équilibre. Quel argument te semble, au fond, le plus important?', e + 'The balance is level. Deep down, which argument seems most important to you?'];
        f += d > 0 ? 'Elle penche vers « pour ». ' : 'Elle penche vers « contre ». '; e += d > 0 ? 'It tips towards “for”. ' : 'It tips towards “against”. '; const G = d > 0 ? p.slice(0, 3) : p.slice(3), H = d > 0 ? p.slice(3) : p.slice(0, 3), m = Math.max(Math.max(...G), 3 - Math.min(...H)), x = Math.abs(d);
        return m > x ? [f + 'Changer un seul poids pourrait suffire à la faire pencher de l’autre côté.', e + 'Changing a single weight could be enough to tip it the other way.'] : [f + 'Changer un seul poids ne suffirait pas à la faire pencher de l’autre côté.', e + 'Changing a single weight would not be enough to tip it the other way.'];
      },
      dessin(t, V, E) {
        const _ = Bio._, v = D.v, { z, y, t: yt, e, d, h, b } = geo(), a = E.a; D.plaque(0, 0, v ? 11.3 : 19.9, -2 * b, '#f4f5fd', 1, .3); D.plaque(0, (h + b) / 2, v ? 11.3 : 19.9, h - b, '#e4d3bb', 1, .25); D.plaque(0, h - .05, v ? 11.3 : 19.9, .14, '#c9b08c', 1, 0);
        GNbalance(0, y, z, a, 1); E.P = []; for (let i = 0; i < 6; i++) { const s = i < 3 ? -1 : 1, j = i % 3, k = ez(E.k[i]), rd = ray(E, i), px = s * 4 * z * Math.cos(a), py = y + s * 4 * z * Math.sin(a) - 2.50 * z, x = L(s * d + (j - 1) * e, px + E.o[i][0], k), Y = L(yt, py + E.o[i][1], k) + 1.6 * Math.sin(k * Math.PI) * (k > .02 && k < .98 ? 1 : 0); E.P[i] = [x, Y, rd]; }
        for (const i of [0, 1, 2, 3, 4, 5]) { const [x, Y, q] = E.P[i]; if (E.k[i] < .5) D.pic('ombre', x, Y - q * .95, q * 2.6, .30, 0, .3); D.ball(CO[i], x, Y, q, 1); D.big(LE[i], x, Y, q * 1.0, 1, { c: '#ffffff', w: 850, note: false }); }
        for (const c of [0, 1]) { const s = c ? 1 : -1, n = som(V.q, c); D.big(c ? _('contre', 'against') : _('pour', 'for'), s * (v ? 4.95 : 9.3), y + (v ? .35 : .62), v ? .50 : .58, 1, { al: c ? 'right' : 'left', w: 820, c: INK, note: false }); D.big(String(n), s * (v ? 4.95 : 9.3), y - (v ? .42 : .45), v ? .85 : 1.1, 1, { al: c ? 'right' : 'left', w: 870, c: INK, note: false }); }
      }
    });
  }
};
