const ACTIVITES = {
  /* one alcohol, two buttons: how far up can it go, and does it come back down? */
  escalier(root) {
    const MO = [{ n: 2, G: 'ol' }, { n: 3, G: 'ol' }, { n: 3, G: 'ol', p: 2 }, { n: 4, G: 'ol', p: 2 }, { n: 3, ram: [[2, 'OH'], [2, 'méthyl']] }, { n: 6, anneau: 1, G: 'ol', p: 1 }];
    const sorte = S => S.anneau || S.p > 1 ? 2 : S.G ? 1 : 3, etape = (S, k) => !k ? S : sorte(S) === 1 ? { n: S.n, G: k === 1 ? 'al' : 'oïque' } : { ...S, G: 'one' };
    const FA = { 1: [['alcool primaire', 'primary alcohol'], ['aldéhyde', 'aldehyde'], ['acide', 'acid']], 2: [['alcool secondaire', 'secondary alcohol'], ['cétone', 'ketone']], 3: [['alcool tertiaire', 'tertiary alcohol']] }, H = { 1: [2, 1, 0], 2: [1, 0], 3: [0] };
    let C, k = 0, de = 0, t0 = -9, T = 0; const N = Q => Org.nomme(Q.ram && Q.ram[0][1] === 'OH' ? { n: 3, G: 'ol', p: 2, ram: [[2, 'méthyl']] } : Q);
    const A = Org.labo(root, 18, 7.8, [10, 11.8], (d, t) => {
      T = t; if (!C) return; const v = d.v, en = LG === 'en' ? 1 : 0, S = MO[C.v], s = sorte(S), f = seg(t, t0, t0 + .9), p = de + (k - de) * f, i0 = Math.round(p), w = v ? 3.05 : 2.75, h = v ? 1.25 : 1.3, x0 = v ? -4.6 : .2, y0 = v ? -5.6 : -3.4;
      [0, 1, 2].forEach(i => { const n = FA[s][i], X = x0 + (i + .5) * w, Hh = h * (i + 1); if (n) { d.plaque(X, y0 + Hh / 2, w - .06, Hh, i === i0 ? '#ffc9c2' : '#d3daea', 1, .06); const m = n[en].split(' '); m.forEach((q, j) => d.big(q, X, y0 + Hh - .4 - j * .5, .42, 1, { w: i === i0 ? 750 : 550, note: false })); } });
      const r = FA[s].length; if (r < 3) d.plaque(x0 + r * w + .12, y0 + h * r / 2 + .9, .24, h * r + 1.8, '#8d97aa', 1, .05);
      const g = mod(p, 1), b = Math.floor(p), haut = Math.max(b, Math.ceil(p)); d.ball('#e0463c', x0 + (p + .5) * w, y0 + h * (b + 1) + (g ? (haut - b) * h * (k > de ? Math.min(1, g * 1.8) : Math.min(1, g * 1.8)) : 0) + .32 + .7 * Math.sin(Math.PI * g), .32, 1, '');
      const Q = etape(S, i0), al = Math.abs(2 * mod(p + .5, 1) - 1) , a = f < 1 && k !== de ? Math.abs(Math.cos(Math.PI * (p - de))) : 1, M = Org.plat(Q), x = v ? 0 : -5.0, y = v ? 3.0 : .6, z = (v ? 1.5 : 1.6) * (S.anneau ? .84 : 1); Ch.topo(M, x, y, { z, al: a, carbones: 1, w: .1, fond: [[M.f.flatMap((q, i) => q[0] === 'O' ? [i] : []), ['#ffc9c2', '#ffe6b8', '#ffb9ae'][i0]]] });
      d.big(N(Q)[en], x, y - (v ? 2.5 : 2.75), .54, a, { w: 750 }); d.big((en ? 'H on the carbon with the O: ' : 'H sur le carbone du O : ') + H[s][i0], x, y - (v ? 3.3 : 3.6), .44, a, { w: 550 });
    });
    const depart = () => { k = de = 0; t0 = -9; A.dit('Oxyde ta molécule. Regarde combien de H restent sur le carbone qui porte le O.', 'Oxidize your molecule. Watch how many H atoms are left on the carbon that carries the O.'); };
    const z = el('div', 'choisir'); A.z.append(z); C = Ch.choix(z, MO.map(N), 0, depart); const va = q => { de = k; k = q; t0 = T; };
    A.bouton('oxyder', 'oxidize', () => {
      const S = MO[C.v], s = sorte(S), max = FA[s].length - 1; if (T < t0 + .9) return;
      if (k < max) { va(k + 1); const n = N(etape(S, k)); return s === 2 ? A.dit(`Le carbone du O a perdu son seul H : c’est la <b>${n[0]}</b>, une cétone.`, `The carbon with the O has lost its only H: this is <b>${n[1]}</b>, a ketone.`) : k === 1 ? A.dit(`Deux H sont partis : <b>${n[0]}</b>, un aldéhyde. Il lui reste un H à perdre.`, `Two H atoms have left: <b>${n[1]}</b>, an aldehyde. It still has one H to lose.`) : A.dit(`Un O est entré : <b>${n[0]}</b>. C’est le haut de l’escalier.`, `An O has come in: <b>${n[1]}</b>. This is the top of the staircase.`); }
      s === 3 ? A.dit('Rien ne se passe. Le carbone qui porte le OH n’a aucun H à perdre.', 'Nothing happens. The carbon that carries the OH has no H to lose.') : s === 2 ? A.dit('Rien de plus. Le carbone du C=O n’a plus de H : il faudrait briser une liaison C–C.', 'Nothing more. The carbon of the C=O has no H left: a C–C bond would have to break.') : A.dit('Rien de plus. Pour aller jusqu’au CO₂, il faut une flamme.', 'Nothing more. To go all the way to CO₂, you need a flame.');
    });
    A.bouton('réduire', 'reduce', () => {
      const S = MO[C.v], s = sorte(S); if (T < t0 + .9) return; if (!k) return A.dit('Un alcool est déjà en bas de cet escalier.', 'An alcohol is already at the bottom of this staircase.');
      const acide = k === 2; va(0); const n = N(S); acide ? A.dit(`Un réducteur très puissant ramène l’acide jusqu’à l’alcool : <b>${n[0]}</b>. Il ne s’arrête pas à l’aldéhyde.`, `A very strong reducing agent takes the acid all the way down to the alcohol: <b>${n[1]}</b>. It does not stop at the aldehyde.`) : A.dit(`Le C=O a pris deux H : <b>${n[0]}</b> est de retour, un alcool ${s === 1 ? 'primaire' : 'secondaire'}.`, `The C=O has taken two H atoms: <b>${n[1]}</b> is back, a ${s === 1 ? 'primary' : 'secondary'} alcohol.`);
    });
    depart();
  },

  /* five bottles, two tests, three possible answers */
  enquete(root) {
    const LI = [[['propan-1-ol', 'propan-1-ol'], 1, 0, 1], [['propan-2-ol', 'propan-2-ol'], 1, 0, 1], [['2-méthylpropan-2-ol', '2-methylpropan-2-ol'], 0, 0, 2], [['propanone', 'propanone'], 0, 0, 2], [['propanal', 'propanal'], 1, 1, 0]], L5 = 'ABCDE', OR = '#ee7a1c', VE = '#2f8f62';
    const RE = [['aldéhyde', 'aldehyde'], ['alcool primaire ou secondaire', 'primary or secondary alcohol'], ['alcool tertiaire ou cétone', 'tertiary alcohol or ketone']]; let F, s = 0, T = 0, XY = [];
    const neuf = () => { const o = [0, 1, 2, 3, 4]; for (let i = 4; i; i--) { const j = Math.random() * (i + 1) | 0;[o[i], o[j]] = [o[j], o[i]]; } F = o.map(i => ({ l: LI[i], cr: 0, ag: 0, ok: 0 })); s = 0; };
    neuf();
    const A = Org.labo(root, 18, 8.4, [10, 10.4], (d, t) => {
      T = t; const v = d.v, X = i => v ? -3.8 + i * 1.9 : -4.3 + i * 3.05, B = v ? [2.75, -.9, -4.5] : [2.0, -.85, -3.75], h = v ? [2.0, 2.5, 2.5] : [1.95, 2.35, 2.35], w = v ? 1.82 : 2.7, nom = LG === 'en' ? ['bottle', 'dichromate', 'Tollens'] : ['flacon', 'dichromate', 'Tollens']; XY = F.map((_, i) => [X(i), w / 2]);
      d.plaque(X(s), (B[0] + h[0] + B[2]) / 2 - (v ? .05 : 0), w, B[0] + h[0] - B[2] + (v ? .7 : .35), '#dfe7fb', 1, .15);
      nom.forEach((n, j) => { if (v) { if (j) d.big(n, 0, B[j] + h[j] + .42, .42, 1, { w: 650, note: false }); } else d.big(n, -7.4, B[j] + h[j] / 2, .46, 1, { w: 650, note: false }); });
      F.forEach((q, i) => { const x = X(i), k = q.cr ? seg(t, q.cr + .5, q.cr + 1.6) * q.l[1] : 0, g = q.ag ? seg(t, q.ag + .5, q.ag + 1.8) * q.l[2] : 0; Ch.verre('flacon', x, B[0], h[0], { niveau: .55, couleur: '#dfeaf4', surface: '#f2f7fb' }); d.big(L5[i], x, B[0] + .3 * h[0], .56, 1, { w: 750, note: false });
        Ch.verre('eprouvette', x, B[1], h[1], { larg: 1.7, niveau: .5, couleur: q.cr ? melange(OR, VE, k) : '#eef3f8', surface: q.cr ? melange('#f6a35a', '#5fb389', k) : '#f7fafc', al: q.cr ? 1 : .35 }); Ch.verre('eprouvette', x, B[2], h[2], { larg: 1.7, niveau: .5, couleur: '#e9f1f8', surface: '#f6fafd', al: q.ag ? 1 : .35 }); OXY.argente(d, x, B[2], h[2], 1.7, g, 1);
        for (const [m, j] of [[q.cr, 1], [q.ag, 2]]) { const u = m ? (t - m) / .5 : 2; if (u < 1) Ch.goutte(x, B[j] + h[j] * (1.15 - .6 * u * u), .13, '#9fc7e8', 1); }
        if (q.ok) { const px = x + (v ? .55 : .85), py = B[0] + h[0] - .25; d.ball_([px, py], .3, '#0f7a45', 1); d.ligne([[px - .14, py], [px - .03, py - .12], [px + .15, py + .13]], '#ffffff', .07, 1); } });
    });
    const fini = () => F.every(q => q.ok), choisi = i => { s = i; const q = F[i]; q.ok ? A.dit(`Flacon ${L5[i]} : ${RE[q.l[3]][0]}. C’était : <b>${q.l[0][0]}</b>.`, `Bottle ${L5[i]}: ${RE[q.l[3]][1]}. It was <b>${q.l[0][1]}</b>.`) : A.dit(`Flacon ${L5[i]}. Fais un test.`, `Bottle ${L5[i]}. Run a test.`); };
    Org.clic(A.d, x => { let j = -1; XY.forEach(([a, l], i) => { if (Math.abs(x - a) < l) j = i; }); if (j >= 0) choisi(j); });
    A.bouton('test au dichromate', 'dichromate test', () => { const q = F[s]; if (!q.cr) q.cr = T; q.l[1] ? A.dit(`Flacon ${L5[s]} : l’orange devient vert. Le liquide a été oxydé.`, `Bottle ${L5[s]}: orange turns green. The liquid was oxidized.`) : A.dit(`Flacon ${L5[s]} : la solution reste orange. Le liquide ne s’oxyde pas.`, `Bottle ${L5[s]}: the solution stays orange. The liquid does not oxidize.`); });
    A.bouton('test de Tollens', 'Tollens test', () => { const q = F[s]; if (!q.ag) q.ag = T; q.l[2] ? A.dit(`Flacon ${L5[s]} : un miroir d’argent couvre le verre.`, `Bottle ${L5[s]}: a silver mirror covers the glass.`) : A.dit(`Flacon ${L5[s]} : aucun miroir.`, `Bottle ${L5[s]}: no mirror.`); });
    A.bouton('nouveaux flacons', 'new bottles', () => { neuf(); choisi(0); }); const z = el('div', 'rang'); z.style.marginBottom = '.8rem'; A.c.before(z);
    RE.forEach((r, k) => { z.append(bouton('clair', bi(...r), () => { const q = F[s], n = L5[s]; if (q.ok) return choisi(s);
      if (!q.cr || (!q.ag && q.l[1])) return A.dit(`Flacon ${n} : il te manque un test pour en être sûr.`, `Bottle ${n}: you need one more test to be sure.`);
      if (k !== q.l[3]) return A.dit(`Pas le flacon ${n}. ${q.l[1] ? 'Vert veut dire qu’il s’oxyde. Le test de Tollens dit si c’est un aldéhyde.' : 'La solution est restée orange : il n’a pas de H à perdre.'}`, `Not bottle ${n}. ${q.l[1] ? 'Green means that it oxidizes. The Tollens test tells you if it is an aldehyde.' : 'The solution stayed orange: it has no H to lose.'}`);
      q.ok = 1; A.dit(`Oui. Le flacon ${n} contient : <b>${q.l[0][0]}</b>.${fini() ? ' Tu as trouvé les cinq flacons.' : ''}`, `Yes. Bottle ${n} contains <b>${q.l[0][1]}</b>.${fini() ? ' You have found all five bottles.' : ''}`); })); });
    choisi(0);
  }
};
