const ACTIVITES = {
  /* a box of methane and chlorine, a lamp: one ray, many products */
  lampe(root) {
    const N = 10; let M, tours, rayons, lampe = false, ray = null, attente = 0, dernier = '';
    const mol = (k, x, y, plus = {}) => ({ k, x, y, a: Math.random() * 6, w: (Math.random() - .5) * 1.6, vx: (Math.random() - .5) * .12, vy: (Math.random() - .5) * .12, n: 0, ...plus });
    const neuf = () => { M = []; for (let i = 0; i < N; i++) for (const k of ['methane', 'dichlore']) M.push(mol(k, (i % 5 + (k === 'methane' ? .28 : .76)) / 5, ((i / 5 | 0) + (i % 2 ? .3 : .65)) / 2)); rayons = 0; ray = null; lampe = false; attente = 0; };
    const nb = k => M.filter(q => q.k === k).length, libres = () => M.filter(q => q.k === 'Cl' || q.k === 'CH3');
    const dire = (c, fr, en) => { if (c !== dernier) { dernier = c; A.dit(fr, en); } };
    neuf();
    const A = Org.labo(root, 18, 8, [10, 12], (d, t, dt) => {
      const v = d.v, W = v ? 9.4 : 12.4, H = v ? 7.6 : 7.2, cx = v ? 0 : -2.5, cy = v ? 1.9 : 0, X = x => cx + (x - .5) * (W - 1.8), Y = y => cy + (y - .5) * (H - 1.9), z = v ? .5 : .56; dt = Math.min(dt || 0, .05);
      const dist = (p, q) => Math.hypot((p.x - q.x) * W, (p.y - q.y) * H), proche = (p, f) => M.filter(q => q !== p && f(q)).sort((a, b) => dist(p, a) - dist(p, b))[0];
      if (lampe && !ray && (attente -= dt) <= 0 && libres().length < 2 && nb('methane')) { const c = M.filter(q => q.k === 'dichlore'); if (c.length) { ray = { c: c[Math.random() * c.length | 0], k: 0 }; rayons++; } }
      if (ray) { ray.k += dt / .7; if (ray.k >= 1) { const c = ray.c; M.splice(M.indexOf(c), 1); for (const e of [-1, 1]) M.push(mol('Cl', cl(c.x + e * .05), c.y)); ray = null; attente = 1.5; } }
      for (const p of [...M]) {
        if (!M.includes(p)) continue; p.a += p.w * dt; const actif = p.k === 'Cl' || p.k === 'CH3', cible = actif && (p.n >= 6 && proche(p, q => q.k === 'Cl' || q.k === 'CH3') || proche(p, q => q.k === (p.k === 'Cl' ? 'methane' : 'dichlore')) || proche(p, q => q.k === 'Cl' || q.k === 'CH3'));
        if (cible) { const l = dist(p, cible) || 1, s = 3.6 * dt; if (l > .75) { p.x += (cible.x - p.x) / l * Math.min(s, l); p.y += (cible.y - p.y) / l * Math.min(s, l); } else {
          M.splice(M.indexOf(cible), 1); M.splice(M.indexOf(p), 1); const o = { x: cible.x, y: cible.y }, loin = [cl(o.x + .07), cl(o.y - .06)];
          if (cible.k === 'methane') M.push(mol('hcl', ...loin), mol('CH3', o.x, o.y, { n: p.n })); else if (cible.k === 'dichlore') M.push(mol('chloromethane', ...loin), mol('Cl', o.x, o.y, { n: p.n + 1 })); else M.push(p.k === 'Cl' && cible.k === 'Cl' ? mol('dichlore', o.x, o.y) : p.k === cible.k ? mol('ethane', o.x, o.y) : mol('chloromethane', o.x, o.y)); } continue; }
        p.x += p.vx * dt; p.y += p.vy * dt; if (p.x < 0 || p.x > 1) { p.vx = Math.abs(p.vx) * (p.x < 0 ? 1 : -1); p.x = cl(p.x); } if (p.y < 0 || p.y > 1) { p.vy = Math.abs(p.vy) * (p.y < 0 ? 1 : -1); p.y = cl(p.y); }
      }
      d.plaque(cx, cy, W, H, lampe ? '#ece6ff' : '#1c2340', 1, .3);
      for (const p of M) { const x = X(p.x), y = Y(p.y); if (p.k === 'Cl' || p.k === 'CH3') { d.pic('halo', x, y, 2.0, .9); p.k === 'Cl' ? d.ball('Cl', x, y, .42, 1, 'Cl', { ts: .9 }) : Ch.mol3({ a: [['C', 0, 0, 0], ['H', 1.08, 0, 0], ['H', -.54, .94, 0], ['H', -.54, -.94, 0]], b: [[0, 1, 1], [0, 2, 1], [0, 3, 1]] }, x, y, { z, ombre: false, rz: p.a }); d.electron(x + .55 * Math.cos(t * 3), y + .55 * Math.sin(t * 3), 1, .8); } else Ch.mol3(p.k, x, y, { z, ombre: false, ry: p.a * .6, rz: p.a }); }
      if (ray) { const p = [cx - W / 2 + .3, cy + H / 2 - .2], q = [X(ray.c.x), Y(ray.c.y)], l = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], P = []; for (let s = Math.max(0, ray.k - .5) * l; s < ray.k * l; s += .07) { const w = .2 * Math.sin(s * 7); P.push([p[0] + u[0] * s - u[1] * w, p[1] + u[1] * s + u[0] * w]); } if (P.length > 2) d.ligne(P, '#7a3ff0', .12, 1); }
      const C = [[(LG === 'en' ? 'ray' : 'rayon') + (rayons > 1 ? 's' : ''), rayons, '#7a3ff0'], ['CH₃Cl', nb('chloromethane'), '#1f55e0'], ['HCl', nb('hcl'), '#0f7a45']]; C.forEach(([n, k, c], i) => { const x = v ? (i - 1) * 3.1 : 6.3, y = v ? -3.6 : 2.2 - i * 2.3; d.big(String(k), x, y, v ? 1.0 : 1.1, 1, { c, w: 750 }); d.big(n, x, y - (v ? .95 : .9), v ? .46 : .44, 1, { w: 600 }); });
      const r = rayons, s = nb('chloromethane'); if (!nb('methane') && !libres().length) dire('fin' + r + s, `Plus de méthane : ${s} CH₃Cl avec seulement ${r} rayon${r > 1 ? 's' : ''}. Chaque atome de chlore a servi plusieurs fois.`, `No more methane: ${s} CH₃Cl with only ${r} ray${r > 1 ? 's' : ''}. Each chlorine atom was used several times.`);
      else if (!lampe && libres().length) dire('suite', 'La lampe est éteinte, mais la chaîne continue tant qu’il reste des électrons seuls.', 'The lamp is off, but the chain goes on as long as there are lone electrons left.');
      else if (!lampe) dire('noir' + !!r, r ? 'Les électrons seuls se sont tous mis en paire : la chaîne s’est arrêtée.' : 'Dans le noir, les molécules se croisent, et rien ne réagit. Allume la lampe.', r ? 'The lone electrons have all paired up: the chain has stopped.' : 'In the dark, the molecules pass each other, and nothing reacts. Turn on the lamp.');
      else dire('jour', 'Un rayon casse une molécule Cl₂. Suis les atomes de chlore : que fait chacun?', 'A ray breaks a Cl₂ molecule. Follow the chlorine atoms: what does each one do?');
    });
    A.bouton('allumer', 'light on', () => { lampe = true; }); A.bouton('éteindre', 'light off', () => { lampe = false; }); A.bouton('recommencer', 'start again', () => { neuf(); dernier = ''; });
  },

  /* a haloalkane, two sets of conditions, a carbon to tap */
  course(root) {
    const MO = [[{ n: 2, ram: [[1, 'Br']] }, 1, { 2: 3 }], [{ n: 3, ram: [[2, 'Br']] }, 2, { 1: 3, 3: 3 }], [{ n: 4, ram: [[2, 'Br']] }, 2, { 1: 3, 3: 2 }], [{ n: 4, ram: [[2, 'Br'], [3, 'méthyl']] }, 2, { 1: 3, 3: 1 }], [{ n: 6, anneau: 1, ram: [[1, 'Br']] }, 1, { 2: 2, 6: 2 }]], CO = [['eau, NaOH dilué', 'water, dilute NaOH'], ['éthanol chaud, KOH', 'hot ethanol, KOH']];
    let C, R, clic = 0, t0 = -9, T = 0, P = [];
    const reste = S => S.ram.filter(q => q[1] !== 'Br'), alcool = (S, p) => ({ ...S, ram: reste(S), G: 'ol', p }), alcene = (S, p, c) => ({ ...S, ram: reste(S), double: S.anneau && Math.abs(p - c) > 1 ? S.n : Math.min(p, c) });
    const nom = Q => { if (Q.anneau) return Org.nomme({ ...Q, double: Q.double ? 1 : 0 }); if (!Q.double) return Org.nomme(Q); const F = { ...Q, double: Q.n - Q.double, ram: Q.ram.map(([p, q]) => [Q.n + 1 - p, q]) }, s = S => S.double * 10 + (S.ram[0] ? S.ram[0][0] : 0); return Org.nomme(s(F) < s(Q) ? F : Q); };
    const A = Org.labo(root, 18, 7.8, [10, 11.8], (d, t) => {
      T = t; if (!C || !R) return; const v = d.v, [S, p, V] = MO[C.v], x = v ? 0 : -5.2, y = v ? 3.1 : .4, z = (v ? 1.35 : 1.45) * (S.anneau ? .84 : 1), M = Org.plat(S), br = M.f.findIndex(q => q[0] === 'Br');
      P = Ch.topo(M, x, y, { z, carbones: 1, w: .1, fond: clic ? [] : [[[br], '#f0cfc4']] }).slice(0, S.n); d.big(nom(S)[LG === 'en' ? 1 : 0], x, y - (v ? 2.4 : 2.7), .52, 1, { w: 700 }); if (!clic) return;
      const k = seg(t, t0, t0 + .5), k2 = seg(t, t0 + .4, t0 + 1), Q = R.v ? alcene(S, p, clic) : alcool(S, p), X = Org.plat(Q), px = v ? 0 : 5.2, py = v ? -2.8 : .4; if (v) d.arrow(0, .2, 0, -.65, k, INK, .1); else d.arrow(-1.1, y, 1.2, y, k, INK, .1);
      if (k2 < .02) return; const D2 = R.v ? Org._lst(Q.double).flatMap(q => [q - 1, q % S.n]) : X.f.flatMap((q, i) => q[0] === 'O' ? [i] : []); Ch.topo(X, px, py, { z, al: k2, carbones: 1, w: .1, fond: [[D2, R.v ? '#c4ecd3' : '#ffc9c2']] }); d.big(nom(Q)[LG === 'en' ? 1 : 0], px, py - (v ? 2.3 : 2.7), .52, k2, { w: 700 }); d.big(R.v ? '+ H₂O + Br⁻' : '+ Br⁻', v ? 3.3 : .05, v ? -.2 : y - 1.0, .46, k2, { w: 650, c: '#a4402b' });
    });
    const dire = () => { clic = 0; R.v ? A.dit('La base arrache un H. Touche le carbone qui va le perdre.', 'The base tears off an H. Tap the carbon that will lose it.') : A.dit('Le OH⁻ vise un carbone. Touche-le.', 'The OH⁻ aims at a carbon. Tap it.'); };
    const z = el('div', 'choisir'); A.z.append(z); C = Ch.choix(z, MO.map(q => nom(q[0])), 0, dire); const z2 = el('div', 'choisir'); A.z.append(z2); R = Ch.choix(z2, CO, 0, dire);
    Org.clic(A.d, (x, y) => {
      const [S, p, V] = MO[C.v]; let j = 0, m = 1.1; P.forEach((q, i) => { const l = Math.hypot(q[0] - x, q[1] - y); if (l < m) { m = l; j = i + 1; } }); if (!j) return;
      if (!R.v) { if (j !== p) { clic = 0; return A.dit('Pas celui-là. Le carbone un peu positif est celui qui porte le Br.', 'Not that one. The slightly positive carbon is the one that carries the Br.'); } clic = j; t0 = T; const N = nom(alcool(S, p)); return A.dit(`Oui, une substitution : le OH prend la place du Br. Produit principal : <b>${N[0]}</b>.`, `Yes, a substitution: the OH takes the place of the Br. Main product: <b>${N[1]}</b>.`); }
      if (!V[j]) { clic = 0; return j === p ? A.dit('Ce carbone perd déjà son Br. Le H vient d’un carbone voisin.', 'This carbon already loses its Br. The H comes from a neighbouring carbon.') : A.dit('Trop loin. La liaison double se forme entre le carbone du Br et son voisin.', 'Too far. The double bond forms between the carbon of the Br and its neighbour.'); }
      clic = j; t0 = T; const N = nom(alcene(S, p, j)), H = Object.values(V), h = V[j], min = Math.min(...H), pareil = H.every(q => q === h); A.dit(pareil ? `Oui, une élimination : <b>${N[0]}</b>, le seul alcène possible.` : h === min ? `Oui, <b>${N[0]}</b> : c’est l’alcène principal, car ce carbone a le moins de H (${h}).` : `<b>${N[0]}</b> se forme, mais en petite quantité. L’autre voisin a moins de H : essaie-le.`, pareil ? `Yes, an elimination: <b>${N[1]}</b>, the only possible alkene.` : h === min ? `Yes, <b>${N[1]}</b>: it is the main alkene, because this carbon has the fewest H (${h}).` : `<b>${N[1]}</b> forms, but in small amounts. The other neighbour has fewer H: try it.`);
    });
    dire();
  },

  /* before and after: addition, substitution or elimination? */
  quoi(root) {
    const TY = [['addition', 'addition'], ['substitution', 'substitution'], ['élimination', 'elimination']], T_ = Math.PI / 6, cy = { n: 6, anneau: 1, tourne: T_ };
    const I = (S, r1, Q, r2, bon, oui, non) => ({ q: ['Addition, substitution ou élimination?', 'Addition, substitution or elimination?'], choix: TY, bon, oui, non: TY.map((_, i) => i === bon ? 0 : non), dessin(d) { const v = d.v, z = v ? 1.2 : 1.45; if (v) { Ch.topo(Org.plat(S), -1.6, 2.1, { z, w: .1 }); d.big(r1, 2.9, 2.1, .56, 1, { w: 700 }); d.arrow(0, .55, 0, -.45, 1, INK, .1); Ch.topo(Org.plat(Q), -1.6, -2.1, { z, w: .1 }); d.big(r2, 2.9, -2.1, .56, 1, { w: 700 }); } else { Ch.topo(Org.plat(S), -6.2, 0, { z, w: .1 }); d.big(r1, -2.5, 0, .6, 1, { w: 700 }); d.arrow(-.9, 0, .9, 0, 1, INK, .1); Ch.topo(Org.plat(Q), 3.6, 0, { z, w: .1 }); d.big(r2, 7.2, 0, r2.length > 7 ? .46 : .6, 1, { w: 700 }); } } });
    const li = ['Regarde les liaisons doubles : y en a-t-il une de plus, une de moins, ou autant?', 'Look at the double bonds: is there one more, one fewer, or the same number?'];
    Org.serie(root, [
      I({ n: 3, G: 'ol', p: 2 }, '', { n: 3, double: 1 }, '+ H₂O', 2, ['Oui. De l’eau sort et une liaison double apparaît.', 'Yes. Water comes out and a double bond appears.'], li),
      I({ n: 3, double: 1 }, '+ HBr', { n: 3, ram: [[2, 'Br']] }, '', 0, ['Oui. La liaison double s’ouvre et rien ne sort.', 'Yes. The double bond opens and nothing comes out.'], li),
      I({ ...cy, double: [1, 3, 5] }, '+ Br₂', { ...cy, double: [1, 3, 5], ram: [[1, 'Br']] }, '+ HBr', 1, ['Oui. Un Br remplace un H, et le benzène garde son anneau.', 'Yes. A Br replaces an H, and the benzene keeps its ring.'], li),
      I({ ...cy, double: 1 }, '+ H₂', cy, '', 0, ['Oui. C’est une hydrogénation.', 'Yes. This is a hydrogenation.'], li),
      I({ n: 4, ram: [[1, 'Cl']] }, '+ OH⁻', { n: 4, G: 'ol' }, '+ Cl⁻', 1, ['Oui. Le OH prend la place du Cl.', 'Yes. The OH takes the place of the Cl.'], li),
      I({ ...cy, ram: [[1, 'Cl']] }, '+ OH⁻', { ...cy, double: 1 }, '+ H₂O + Cl⁻', 2, ['Oui. OH⁻ a servi de base : il a pris un H pour faire de l’eau.', 'Yes. OH⁻ acted as a base: it took an H to make water.'], li)
    ], { tel: [10, 8.8] });
  }
};
