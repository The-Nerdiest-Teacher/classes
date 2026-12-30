/* two simulations: the contractile vacuole of a paramecium in water of chosen salinity, and a bloom in a bay that closes the shellfish harvest. PRpara, PRcercle and PRfouet are in film.js */
const ACTIVITES = {
  /* osmosis and the pump. The inside of the cell is worth about 1,5 g/L of salt; below that, water comes in and the vacuole has to push it back out. */
  vacuole(r) {
    const CIN = 1.5, CAP = .022, VITE = 10;            /* CAP = how much of the cell the vacuole holds; VITE = simulated seconds per real second */
    const entre = S => Math.max(0, (CIN - S)) * .00073;  /* fraction of the cell volume entering each simulated second */
    const sort = S => Math.max(0, (S - CIN)) * .00042;
    Bio.simu(r, {
      nom: ['Paramécie dans une eau dont on choisit le sel : l’eau qui entre, la vacuole pulsatile qui la rejette, et le volume de la cellule', 'Paramecium in water whose salt you choose: the water coming in, the contractile vacuole pushing it out, and the volume of the cell'],
      taille: [20, 8.8], tel: [11.2, 13.2],
      reglages: [{ id: 'S', nom: ['Sel de l’eau', 'Salt of the water'], min: 0, max: 3, pas: .1, v: 0, lu: q => [q.toFixed(1).replace('.', ',') + ' g/L', q.toFixed(1) + ' g/L'] }],
      choix: [{ id: 'p', nom: ['La vacuole pulsatile', 'The contractile vacuole'], options: [['fonctionne', 'works'], ['est bloquée', 'is blocked']], v: 0 }],
      recommencer: true, avance: 0,
      essais: [{ nom: 'fresh water', regle: { S: 0, p: 0 }, avance: 10 }, { nom: 'half as salty as the cell', regle: { S: .8, p: 0 }, avance: 10 }, { nom: 'as salty as the cell', regle: { S: 1.5, p: 0 }, avance: 10 }, { nom: 'saltier than the cell', regle: { S: 2.6, p: 0 }, avance: 10 }, { nom: 'pump blocked in fresh water', regle: { S: 0, p: 1 }, avance: 14 }],
      etat: V => ({ s: 0, V: 1, vac: 0, n: 0, dern: 0, vide: -9, eclate: 0 }),
      pas: (dt, V, E) => {
        if (E.eclate) return; const h = Math.min(.5, dt) * VITE; E.s += h;
        const q = entre(V.S) * h, w = sort(V.S) * h;
        if (V.p === 1) { E.V += q - w; if (E.V > 1.3) { E.eclate = 1; E.V = 1.3; } return; }
        E.vac += q; E.V = Math.max(.72, E.V - w);
        if (E.vac >= CAP) { E.vac = 0; E.n++; E.dern = E.s - E.vide; E.vide = E.s; }
      },
      dessin: (t, V, E) => {
        const v = D.v, _ = Bio._, B = D.bords, S = V.S;
        Nat.bande(B.h + .5, B.b - .5, S > CIN ? ['#e7eef2', '#cfdde6'] : ['#e9f5f1', '#d2e9e2'], 1);
        const cx = v ? 0 : -5.0, cy = v ? 3.4 : .2, s = (v ? 2.5 : 3.4) * (E.eclate ? 1.06 : Math.pow(E.V, .5));
        /* the water that comes in */
        const q = entre(S), w = sort(S);
        for (let i = 0; i < 10; i++) {
          const u = mod(t * .45 + i * .1, 1), a = i / 10 * 6.283 + .3, d = w > 0 ? L(.75, 1.55, u) : L(1.55, .75, u);
          const al = (q > 0 || w > 0) ? .75 * Math.sin(u * Math.PI) : 0;
          D.ball('#6fb8da', cx + s * d * Math.cos(a), cy + s * d * .62 * Math.sin(a), s * .07, al);
        }
        PRpara(cx, cy, s, t, { vac: 0, nourri: 2, al: E.eclate ? .35 : 1 });
        /* the vacuole, drawn from the state so that it follows the model */
        if (V.p === 0 && !E.eclate) {
          const k = E.vac / CAP, rr = s * .19 * (.3 + .7 * Math.pow(k, .4)), vx = cx - .52 * s, vy = cy - .17 * s;
          for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; D.ligne([[vx, vy], [vx + s * .30 * Math.cos(a), vy + s * .30 * Math.sin(a) * .7]], '#9fd8ef', s * .035, .5 * (1 - k)); }
          D.ligne(PRcercle(vx, vy, rr, rr * .9), '#6fb8da', s * .05, 1, { ferme: 1, plein: '#d6eef8' });
          if (E.s - E.vide < .35) for (let i = 0; i < 7; i++) { const u = (E.s - E.vide) / .35, a = 2.2 + i * .22; D.ball('#9fd8ef', vx + s * (.4 + u * .9) * Math.cos(a), vy + s * (.4 + u * .9) * Math.sin(a), s * .05, 1 - u); }
          D.nom(_('vacuole pulsatile', 'contractile vacuole'), cx - (v ? 1.4 : 3.6), cy - (v ? 2.4 : 2.4), [vx, vy], { al: .95, size: v ? .40 : .46, bg: '#d6eef8', fg: '#1b5566' });
        }
        if (V.p === 1 && !E.eclate) D.pill(_('pompe bloquée', 'pump blocked'), cx, cy - (v ? 2.6 : 2.6), { al: .95, size: v ? .42 : .48, bg: '#f8ddd8', fg: '#8f1f1b' });
        if (E.eclate) { for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; D.ligne([[cx + s * .9 * Math.cos(a), cy + s * .55 * Math.sin(a)], [cx + s * 1.25 * Math.cos(a), cy + s * .8 * Math.sin(a)]], '#8fc8dd', s * .05, .8); } D.pill(_('la cellule a éclaté', 'the cell has burst'), cx, cy - (v ? 2.6 : 2.6), { al: 1, size: v ? .46 : .54, bg: '#f8ddd8', fg: '#8f1f1b' }); }
        /* the three numbers */
        const par = entre(S) > 0 ? 60 / (CAP / entre(S)) : 0, nx = v ? 0 : 5.6, ny = v ? -2.2 : 1.6, pw = v ? 9.8 : 8.0;
        const M = [[_('coups de pompe par minute', 'pump strokes a minute'), V.p === 1 ? '—' : (par ? par.toFixed(1).replace('.', _(',', '.')) : '—'), '#1b5566'],
          [_('volume de la cellule', 'volume of the cell'), Math.round(E.V * 100) + ' %', E.V > 1.02 ? '#8f1f1b' : E.V < .98 ? '#8a5a00' : '#1d5c33'],
          [_('rejets depuis le départ', 'emptyings since the start'), V.p === 1 ? '0' : String(E.n), '#4a2a94']];
        M.forEach(([s2, val, col], i) => {
          const y = ny - i * (v ? 1.5 : 1.7);
          D.plaque(nx, y, pw, v ? 1.25 : 1.4, '#ffffff', .92, .22);
          D.big(s2, nx - pw / 2 + .35, y - (v ? .12 : .14), v ? .38 : .44, 1, { c: '#3b4650', w: 600, al: 'left' });
          D.big(val, nx + pw / 2 - .35, y - (v ? .14 : .16), v ? .52 : .60, 1, { c: col, w: 700, al: 'right' });
        });
        D.pill(S > CIN + .01 ? _('l’eau sort de la cellule', 'water leaves the cell') : S > CIN - .05 ? _('équilibre : presque rien ne bouge', 'balance: almost nothing moves') : _('l’eau entre dans la cellule', 'water enters the cell'),
          v ? 0 : -5.0, v ? 6.2 : 3.6, { al: 1, size: v ? .44 : .52, bg: '#dbe6fb', fg: '#1f3f9e' });
      },
      dit: (V, E) => {
        const par = entre(V.S) > 0 ? 60 / (CAP / entre(V.S)) : 0;
        if (E.eclate) return ['La pompe est bloquée en eau douce : l’eau est entrée sans rien pour la rejeter, et la cellule a éclaté.', 'With the pump blocked in fresh water, water came in with nothing to push it out, and the cell burst.'];
        if (V.S > CIN + .05) return ['L’eau de dehors est plus salée que la cellule : l’eau sort, la cellule se ratatine, et la vacuole n’a plus rien à rejeter.', 'The water outside is saltier than the cell: water leaves, the cell shrivels, and the vacuole has nothing left to push out.'];
        if (V.S > CIN - .05) return ['Autant de sel dedans que dehors : il n’entre presque plus d’eau, et la pompe s’arrête.', 'As much salt inside as outside: almost no water comes in, and the pump stops.'];
        return ['À ' + V.S.toFixed(1).replace('.', ',') + ' g/L, l’eau entre sans arrêt et la vacuole la rejette ' + par.toFixed(1).replace('.', ',') + ' fois par minute.', 'At ' + V.S.toFixed(1) + ' g/L, water keeps coming in and the vacuole pushes it out ' + par.toFixed(1) + ' times a minute.'];
      }
    });
  },

  /* a bloom in a bay: growth with temperature and fertilizer, poison building up in the shellfish, and the harvest closed above the limit */
  fleur(r) {
    const LIM = 80, K0 = 2e7, JOUR = 6;               /* LIM = µg of poison per 100 g, K0 = ceiling of cells per litre, JOUR = days per real second */
    const gN = N => N / (N + 25), rT = (T, vent) => .55 * Math.pow(1.09, T - 18) * (vent ? .55 : 1);
    Bio.simu(r, {
      nom: ['Une baie où l’on récolte des mollusques : température, engrais qui arrivent, nombre de cellules, poison dans la chair et jours de fermeture', 'A bay where shellfish are harvested: temperature, incoming fertilizer, number of cells, poison in the flesh and days of closure'],
      taille: [20, 8.8], tel: [11.2, 13.2],
      reglages: [
        { id: 'T', nom: ['Température de l’eau', 'Temperature of the water'], min: 10, max: 26, pas: 1, v: 18, lu: q => [q + ' °C', q + ' °C'] },
        { id: 'N', nom: ['Engrais qui arrivent dans la baie', 'Fertilizer running into the bay'], min: 0, max: 100, pas: 5, v: 30, lu: q => [q + ' %', q + ' %'] }],
      choix: [{ id: 'w', nom: ['Le vent', 'The wind'], options: [['calme', 'calm'], ['fort', 'strong']], v: 0 }],
      recommencer: true, avance: 0,
      essais: [{ nom: 'cold and clean', regle: { T: 12, N: 10, w: 0 }, avance: 12 }, { nom: 'warm and fertilized', regle: { T: 24, N: 80, w: 0 }, avance: 12 }, { nom: 'warm, fertilized, windy', regle: { T: 24, N: 80, w: 1 }, avance: 12 }, { nom: 'the usual summer', regle: { T: 20, N: 45, w: 0 }, avance: 12 }],
      etat: V => ({ j: 0, C: 1e3, X: 0, ferme: 0, P: [[0, 0]], Q: [[0, 3]] }),
      pas: (dt, V, E) => {
        if (E.j >= 60) return; const h = Math.min(.4, dt) * JOUR;
        const K = K0 * gN(V.N) + 1e3, g = rT(V.T, V.w) * (1 - E.C / K) - (V.w ? .26 : .18);
        E.C = Math.max(500, E.C * Math.exp(g * h));
        E.X = Math.max(0, E.X + (1.1 * (E.C / 1e6) - .15 * E.X) * h);
        E.j = Math.min(60, E.j + h);
        if (E.X >= LIM) E.ferme += h;
        if (E.j - E.P[E.P.length - 1][0] > .25 || E.j === 60) { E.P.push([E.j, Math.min(160, E.X)]); E.Q.push([E.j, Math.log10(E.C)]); }
      },
      dessin: (t, V, E) => {
        const v = D.v, _ = Bio._, B = D.bords, dense = cl((Math.log10(E.C) - 4.6) / 3.0), ouvert = E.X < LIM;
        const C0 = ['#bfe0ef', '#7fb7d3', '#4b8fb4'], C1 = ['#cfd98a', '#a8a93f', '#6f7a2a'], C2 = ['#e2a48c', '#c05f4a', '#8e2f2a'];
        const mel = (A, Bb, k) => A.map((q, i) => { const hx = s2 => [1, 3, 5].map(j => parseInt(s2.slice(j, j + 2), 16)), p = hx(q), r2 = hx(Bb[i]); return '#' + p.map((u, j) => Math.round(L(u, r2[j], k)).toString(16).padStart(2, '0')).join(''); });
        const COL = dense < .5 ? mel(C0, C1, dense * 2) : mel(C1, C2, (dense - .5) * 2);
        Nat.bande(B.h + .5, v ? 2.2 : 1.6, ['#cfe6f3', '#eaf4f8']);
        const bas = v ? -1.6 : -2.8, surf = v ? 2.2 : 1.6, gx = v ? 0 : -5.2;
        Nat.eau(surf, bas, t, { c: COL, l: v ? B.l - .5 : -10.5, r: v ? B.r + .5 : .2 });
        const n = Math.round(dense * (v ? 55 : 90));
        for (let i = 0; i < n; i++) { const x = (v ? -5.3 : -10.2) + hasard(i * 3 + 1) * (v ? 10.6 : 10.2), y = bas + .2 + hasard(i * 3 + 2) * (surf - bas - .4), s = .07 + .05 * hasard(i + 5); D.ball(dense > .62 ? '#9e3426' : '#7f8b2a', x + .2 * Math.sin(t * .5 + i), y, s, .85); }
        /* the dock and its sign */
        const dx = v ? 3.1 : -2.4;
        D.plaque(dx, surf + .12, v ? 3.4 : 4.2, .26, '#a98c62', 1, .08);
        [0, 1, 2].forEach(i => D.ligne([[dx - (v ? 1.3 : 1.6) + i * (v ? 1.3 : 1.6), surf], [dx - (v ? 1.3 : 1.6) + i * (v ? 1.3 : 1.6), bas + .4]], '#8a6a46', .14, .9));
        D.plaque(dx, surf + (v ? 1.5 : 1.7), v ? 4.0 : 4.6, v ? 1.1 : 1.3, '#ffffff', 1, .18);
        D.plaque(dx, surf + (v ? 1.5 : 1.7), v ? 3.7 : 4.3, v ? .85 : 1.05, ouvert ? '#dff0da' : '#f6e3df', 1, .14);
        D.big(ouvert ? _('récolte ouverte', 'harvest open') : _('récolte fermée', 'harvest closed'), dx, surf + (v ? 1.4 : 1.6), v ? .42 : .50, 1, { c: ouvert ? '#1d5c33' : '#8f1f1b', w: 700 });
        Bio.img('petoncle', v ? -3.4 : -8.6, bas + (v ? .9 : 1.0), v ? 2.2 : 2.8, { al: .95 });
        /* the poison, day after day */
        const px = v ? 0 : 5.2, py = v ? -4.2 : .2, pw = v ? 9.6 : 8.8, ph = v ? 2.6 : 5.4;
        const G = D.graphe({ x: px, y: py, w: pw, h: ph, xmin: 0, xmax: 60, ymin: 0, ymax: 160, xs: [0, 20, 40, 60], ys: [0, 80, 160], size: v ? .38 : .42, xt: _('jours', 'days'), yt: v ? '' : _('poison (µg/100 g)', 'poison (µg/100 g)') });
        G.axes(1);
        D.ligne([G.P(0, LIM), G.P(60, LIM)], '#b23a2e', .06, .9, { tirets: 1 });
        D.pill(_('limite : récolte fermée', 'limit: harvest closed'), G.P(14, LIM)[0], G.P(14, LIM)[1] + (v ? .45 : .5), { al: .95, size: v ? .34 : .40, bg: '#f8ddd8', fg: '#8f1f1b' });
        if (E.P.length > 1) G.trace(E.P, '#6a3fb8', 1e9, 1);
        /* cells and days closed */
        const ny = v ? -2.5 : -3.8, nw = v ? 10.2 : 9.0, gx2 = v ? 0 : -5.2;
        D.plaque(gx2, ny, nw, v ? 1.2 : 1.1, '#ffffff', .92, .22);
        D.big(_('cellules par litre', 'cells per litre'), gx2 - nw / 2 + .35, ny - (v ? .12 : .14), v ? .38 : .44, 1, { c: '#3b4650', w: 600, al: 'left' });
        D.big(E.C >= 1e6 ? (E.C / 1e6).toFixed(1).replace('.', _(',', '.')) + _(' millions', ' million') : Math.round(E.C / 1e3) + _(' milliers', ' thousand'), gx2 + nw / 2 - .35, ny - (v ? .16 : .18), v ? .48 : .56, 1, { c: dense > .62 ? '#8f1f1b' : '#1b5566', w: 700, al: 'right' });
        D.pill(_('jour ' + Math.round(E.j) + ' sur 60', 'day ' + Math.round(E.j) + ' of 60'), v ? -2.9 : -8.4, v ? 5.9 : 3.5, { al: 1, size: v ? .40 : .46, bg: '#dbe6fb', fg: '#1f3f9e' });
        if (E.ferme > .2) D.pill(_(Math.round(E.ferme) + ' jours de fermeture', Math.round(E.ferme) + ' days closed'), v ? 2.6 : -8.4, v ? 5.9 : 2.4, { al: 1, size: v ? .40 : .46, bg: '#f8ddd8', fg: '#8f1f1b' });
      },
      dit: (V, E) => {
        const m = (E.C / 1e6).toFixed(1), f = Math.round(E.ferme);
        if (E.X >= LIM) return ['Le poison dépasse la limite : la récolte est fermée depuis ' + f + ' jours. Il y a ' + m.replace('.', ',') + ' millions de cellules par litre.', 'The poison is over the limit: the harvest has been closed for ' + f + ' days. There are ' + m + ' million cells per litre.'];
        if (E.C > 1e6) return ['La fleur d’eau a commencé, mais le poison dans la chair reste sous la limite pour l’instant.', 'The bloom has started, but the poison in the flesh is still under the limit for now.'];
        return ['Peu de cellules : l’eau reste claire et la récolte reste ouverte.', 'Few cells: the water stays clear and the harvest stays open.'];
      }
    });
  }
};
