/* the plaque assay: a dish full of bacteria, a few phages, and one hole for each phage. One hour lasts .75 second */
const ACTIVITES = {
  plages(r) {
    const nb = v => Bio.nb(v), CYCLE = .5, R = 3.75;
    Bio.simu(r, {
      nom: ['Boîte de Petri couverte de bactéries, avec des plages de lyse qui grandissent', 'Petri dish covered with bacteria, with plaques that grow'], taille: [20, 8.8], tel: [11.2, 13.6],
      reglages: [{ id: 'n', nom: ['Phages déposés', 'Phages added'], min: 1, max: 80, pas: 1, v: 12 }, { id: 'b', nom: ['Phages libérés par bactérie', 'Phages released by each bacterium'], min: 10, max: 200, pas: 10, v: 100 }],
      choix: [{ id: 'res', nom: ['Bactéries', 'Bacteria'], options: [['sans récepteur changé', 'no changed receptor'], ['une sur cent résiste', 'one in a hundred resists']], v: 0 }],
      repart: ['n', 'b', 'res'], recommencer: true, avance: 0,
      essais: [{ nom: '80 phages, 14 h', regle: { n: 80, b: 200 }, avance: 11 }, { nom: 'resistant, 24 h', regle: { n: 40, b: 100, res: 1 }, avance: 18.2 }],
      etat: V => { const P = []; for (let i = 0; i < V.n; i++) { const a = hasard(i * 3.7 + V.n) * 2 * Math.PI, q = Math.sqrt(hasard(i * 9.1 + V.n + 3)) * (R - .28); P.push([q * Math.cos(a), q * Math.sin(a), .85 + .3 * hasard(i + 60)]); } return { h: 0, P, tapis: 0 }; },
      pas: (dt, V, E) => { E.h = Math.min(24, E.h + dt / .75); },
      dessin: (t, V, E) => dessiner(V, E),
      dit: (V, E) => {
        const h = Math.floor(E.h), v = compte(V, E), tot = V.n; if (E.h < 6) return [`<b>${h} h.</b> Les bactéries se multiplient et couvrent la boîte. On ne voit pas encore les ${tot > 1 ? nb(tot) + ' phages' : 'phages'}, mais chacun a déjà fait éclater une première bactérie.`, `<b>${h} h.</b> The bacteria multiply and cover the dish. You cannot see the ${tot > 1 ? nb(tot) + ' phages' : 'phage'} yet, but each one has already burst a first bacterium.`];
        if (v.colle) return [`<b>${h} h.</b> Les plages se touchent : on n’en distingue plus que ${nb(v.vues)}, alors que ${nb(tot)} phages ont été déposés. Au laboratoire, on dilue d’abord la solution.`, `<b>${h} h.</b> The plaques touch each other: you can only tell ${nb(v.vues)} apart, although ${nb(tot)} phages were added. In a laboratory, the solution is diluted first.`];
        if (V.res && E.h > 17) return [`<b>${h} h.</b> De petites colonies poussent dans les trous. Ces bactéries ont un récepteur changé : le phage ne peut plus s’y accrocher.`, `<b>${h} h.</b> Small colonies are growing in the holes. These bacteria have a changed receptor: the phage can no longer lock onto it.`];
        return [`<b>${h} h.</b> ${nb(v.vues)} ${v.vues > 1 ? 'plages' : 'plage'} pour ${nb(tot)} ${tot > 1 ? 'phages déposés' : 'phage déposé'}. Les bactéries éclatent de proche en proche, et le trou grandit.`, `<b>${h} h.</b> ${nb(v.vues)} ${v.vues > 1 ? 'plaques' : 'plaque'} for ${nb(tot)} ${tot > 1 ? 'phages' : 'phage'} added. The bacteria burst one after the other, and the hole grows.`];
      }
    });
    /* the radius of a hole: the more phages come out of each cell, the faster it spreads. It stops when the bacteria are too old to be infected, near 16 h */
    function rayon(V, E, p) { return Math.max(0, Math.min(16, E.h) - 4.5) * .030 * Math.sqrt(Math.log10(V.b)) * p[2]; }
    function compte(V, E) { const Q = E.P, F = Q.map((_, i) => i), tr = i => F[i] === i ? i : F[i] = tr(F[i]); let colle = 0; for (let i = 0; i < Q.length; i++) for (let j = 0; j < i; j++) if (Math.hypot(Q[i][0] - Q[j][0], Q[i][1] - Q[j][1]) < (rayon(V, E, Q[i]) + rayon(V, E, Q[j])) * .58) { if (tr(i) !== tr(j)) { F[tr(i)] = tr(j); } colle++; } const vues = Q.filter((_, i) => tr(i) === i).length; return { vues, colle: Q.length - vues >= Math.max(3, Q.length * .15) }; }
    function dessiner(V, E) {
      const v = D.v, X = v ? 0 : -4.6, Y = v ? 2.55 : 0, g = D.g, u = D.u, cx = D.X(X), cy = D.Y(Y), rond = (q, c) => { g.fillStyle = c; g.beginPath(); g.arc(cx, cy, q * u, 0, 7); g.fill(); }, tapis = ez(E.h / 6);
      D.shade(X, Y, R * .98, .9); rond(R + .36, '#cfd9e6'); rond(R + .30, '#f3f7fb'); rond(R + .12, '#dfe7f0'); rond(R + .05, melange('#f7ecc9', '#d9d2a0', tapis));
      g.save(); g.beginPath(); g.arc(cx, cy, (R + .05) * u, 0, 7); g.clip(); const d = g.createRadialGradient(cx - R * u * .4, cy - R * u * .5, 0, cx, cy, R * u * 1.15); d.addColorStop(0, `rgba(255,255,255,${.35 * tapis})`); d.addColorStop(1, 'rgba(120,110,50,.12)'); g.fillStyle = d; g.fillRect(cx - R * u * 1.1, cy - R * u * 1.1, R * u * 2.2, R * u * 2.2);
      for (let i = 0; i < 260; i++) { const a = hasard(i + 400) * 2 * Math.PI, q = Math.sqrt(hasard(i + 900)) * R; g.globalAlpha = .28 * tapis; g.fillStyle = i % 2 ? '#fffbe2' : '#b9b076'; g.beginPath(); g.arc(cx + Math.cos(a) * q * u, cy + Math.sin(a) * q * u, (.03 + .05 * hasard(i)) * u, 0, 7); g.fill(); } g.globalAlpha = 1;
      for (const p of E.P) { const q = rayon(V, E, p); if (q < .02) continue; const x = cx + p[0] * u, y = cy - p[1] * u, f = g.createRadialGradient(x, y, q * u * .55, x, y, q * u * 1.12); f.addColorStop(0, '#6b5b34'); f.addColorStop(.72, '#7d6c40'); f.addColorStop(1, 'rgba(150,135,85,0)'); g.fillStyle = f; g.beginPath(); g.arc(x, y, q * u * 1.12, 0, 7); g.fill(); }
      if (V.res && E.h > 15) { const k = seg(E.h, 15, 24); E.P.forEach((p, i) => { const q = rayon(V, E, p); for (let j = 0; j < 2; j++) { if (hasard(i * 5 + j) < .45) continue; const a = hasard(i * 7 + j) * 7, e = q * .55 * hasard(i + j * 31); g.fillStyle = '#ece4b4'; g.beginPath(); g.arc(cx + (p[0] + Math.cos(a) * e) * u, cy - (p[1] + Math.sin(a) * e) * u, (.03 + .07 * k) * u, 0, 7); g.fill(); } }); }
      g.restore(); g.save(); g.globalAlpha = .5; g.strokeStyle = '#fff'; g.lineWidth = .09 * u; g.beginPath(); g.arc(cx, cy, (R + .2) * u, Math.PI * 1.1, Math.PI * 1.45); g.stroke(); g.restore();
      /* what happens at the edge of a hole, much larger */
      const lx = v ? 2.5 : 5.2, ly = v ? -4.1 : .75, lr = v ? 2.35 : 3.0, p = E.P[0], a0 = Math.atan2(ly - Y - p[1], lx - X - p[0]), bord = [X + p[0] + Math.cos(a0) * rayon(V, E, p), Y + p[1] + Math.sin(a0) * rayon(V, E, p)], k = show(E.h, 3.2, null, 1.2);
      D.loupe(bord, lx, ly, lr, k, () => { const front = -.4 + .35 * Math.sin(E.h * 1.3), n = 34, B = Bio.places(n, lr * 2.3, lr * 2.2, 77), c = Math.floor(E.h * 2) + 1; B.forEach(([x, y], i) => { const mort = x < front + .5 * (hasard(i) - .5), q = mod(E.h * 1.4 + hasard(i + 5), 1), au = Math.abs(x - front) < .85; if (mort && !au) return; Viv.bacille(x, y, .98, .44, { c: V.res && i % 17 === 4 ? '#7f9fd0' : '#5fae86', al: mort ? .3 : 1, rot: hasard(i + 2) * 3, adn: mort ? 0 : undefined }); }); const f = Math.round(8 + V.b / 9); for (let i = 0; i < f; i++) { const x = -lr + (front + lr + .5) * hasard(i * 3 + 1), y = (hasard(i * 5 + 2) - .5) * lr * 2; Viv.petitPhage(x + .1 * Math.sin(E.h * 5 + i), y + .1 * Math.cos(E.h * 4 + i * 2), .42, .95, hasard(i) * 6); } }, { bg: '#fbf7e6' });
      D.pill(Bio._('au bord d’un trou', 'at the edge of a hole'), lx, ly - lr - (v ? .55 : .5), { al: k, size: .42 });
      D.pill(`${Math.floor(E.h)} h`, v ? -3.4 : -10.0 + 1.0, v ? -2.75 : 3.7, { size: .56, bg: '#ffecc2', fg: '#6d4800', w: 750 }); const c = compte(V, E), pr = E.h >= 6; D.pill(pr ? `${nb(c.vues)} ${Bio._(c.vues > 1 ? 'plages' : 'plage', c.vues > 1 ? 'plaques' : 'plaque')}` : Bio._('aucune plage visible', 'no plaque to see'), v ? -2.9 : 0, v ? -4.1 : -3.95, { size: .5 });
    }
  }
};
