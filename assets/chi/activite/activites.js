const ACTIVITES = {
  /* four grey metals called W, X, Y and Z, their solutions and an acid: test, then give the order */
  labo(root) {
    root.innerHTML = ''; const _ = (fr, en) => LG === 'en' ? en : fr, c = el('canvas'), dit = el('p', 'effet'), z = el('div', 'reglages'), tab = el('div', 'defile'), zo = el('div', 'rang'), pied = el('p', 'note'); dit.setAttribute('role', 'status'); c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Simulation');
    const N = ['W', 'X', 'Y', 'Z'], ORDRES = [[2, 0, 3, 1], [1, 3, 0, 2], [3, 2, 1, 0], [0, 2, 1, 3]], G = ['Fe', 'Ni', 'Pb', 'Ag'], C = ['#d7e6d0', '#ffe3c4', '#e6dbf2', '#d5e7f5']; let partie = 0, O = ORDRES[0], acide = 2, vu = {}, rep = [], depart = 0, T_ = 0;
    /* place in the series: 0 = most active. The acid sits between two of them */
    const rang_ = i => O.indexOf(i) + (O.indexOf(i) >= acide ? 1 : 0), reag = (m, s) => s === 4 ? rang_(m) < acide : m !== s && rang_(m) < rang_(s);
    const neuve = () => { O = ORDRES[partie % 4]; acide = 1 + partie % 3; vu = {}; rep = []; depart = T_; };
    const M = Ch.choix(z, N.map(n => [`Métal ${n}`, `Metal ${n}`]), 0, () => { depart = T_; voir(); }), S = Ch.choix(z, [...N.map(n => [`Ions ${n}²⁺`, `${n}²⁺ ions`]), ['Acide, H⁺', 'Acid, H⁺']], 1, () => { depart = T_; voir(); });
    const d = Ch.anime(c, 18, 7, (d, t) => { T_ = t; const v = d.v, k = cl((t - depart) / 3), r = reag(M.v, S.v), ac = S.v === 4, h = v ? 5.4 : 5.0, x = v ? 0 : -3.6, y = v ? -4.4 : -3.0; El.bain(x, y, h, { m: G[M.v], nom: N[M.v], c0: ac ? El.SOL.H : C[S.v], c1: ac ? El.SOL.H : C[M.v], cd: r && !ac ? '#5b6275' : null, k: r ? (ac ? .5 : 1) * k : 0, gaz: r && ac ? .75 * seg(k, 0, .2) : 0, t, op: .6 });
      if (r && !ac) for (let i = 0; i < 4; i++) { const f = mod(t * .45 + i / 4, 1), a = i % 2 ? 1 : -1; El.saut([x + a * .2, y + h * (.2 + .35 * hasard(i))], [x + a * h * .32, y + h * (.15 + .4 * hasard(i + 4))], f, 1, a * -.4, 1); }
      d.big(ac ? 'H⁺' : N[S.v] + '²⁺', x + h * .31, y + h * .14, .6, 1, { note: false }); const X = v ? 0 : 4.0; d.big((N[M.v] + ' + ' + (ac ? '2 H⁺' : N[S.v] + '²⁺')), X, v ? 4.9 : 1.0, .9, 1, {}); if (k > .5) d.pill(r ? (ac ? _('des bulles de H₂', 'bubbles of H₂') : _('un dépôt', 'a deposit')) : _('rien', 'nothing'), X, v ? 3.6 : -.6, { al: seg(k, .5, .7), size: .62, bg: r ? El.VERT : '#e4e6ee' }); }, [11, 11]);
    const B = N.map((n, i) => bouton('', n, () => { if (rep.includes(i)) rep = rep.filter(q => q !== i); else rep.push(i); voir(); })), nv = bouton('clair', bi('Autres métaux', 'Other metals'), () => { partie++; neuve(); voir(); }); zo.append(...B, nv); root.append(c, z, tab, zo, dit);
    function voir() {
      vu[M.v + '-' + S.v] = 1; const e = Object.keys(vu).filter(q => q[0] !== q[2]).length;
      tab.innerHTML = `<table><thead><tr><th></th>${N.map(n => `<th>${n}²⁺</th>`).join('')}<th>H⁺</th></tr></thead><tbody>${N.map((n, m) => `<tr><th>${n}</th>${[0, 1, 2, 3, 4].map(s => `<td>${m === s ? '' : vu[m + '-' + s] ? (reag(m, s) ? bi('réagit', 'reacts') : bi('rien', 'nothing')) : '?'}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
      B.forEach((b, i) => { const p = rep.indexOf(i); b.setAttribute('aria-pressed', p >= 0); b.textContent = p >= 0 ? `${p + 1}. ${N[i]}` : N[i]; });
      dit.innerHTML = rep.length < 4 ? (rep.length ? bi(`Ton ordre : ${rep.map(i => N[i]).join(', ')}… Clique encore un métal pour l’enlever.`, `Your order: ${rep.map(i => N[i]).join(', ')}… Click a metal again to remove it.`) : bi(`${e} ${e > 1 ? 'essais' : 'essai'}. Quand tu connais l’ordre, clique les métaux du plus actif au moins actif.`, `${e} ${e > 1 ? 'tests' : 'test'}. When you know the order, click the metals from most to least active.`)) : rep.every((x, i) => x === O[i]) ? '<b>' + bi('Oui. ', 'Yes. ') + '</b>' + bi(`L’ordre est ${O.map(i => N[i]).join(', ')}. Tu l’as trouvé après ${e} ${e > 1 ? 'essais' : 'essai'}. L’hydrogène va entre ${N[O[acide - 1]]} et ${N[O[acide]]}.`, `The order is ${O.map(i => N[i]).join(', ')}. You found it after ${e} ${e > 1 ? 'tests' : 'test'}. Hydrogen goes between ${N[O[acide - 1]]} and ${N[O[acide]]}.`) : bi('Pas encore. Un métal qui réagit avec les ions d’un autre doit être placé avant lui. Clique un métal pour l’enlever.', 'Not yet. A metal that reacts with the ions of another must be placed before it. Click a metal to remove it.');
    }
    neuve(); voir(); quandLangue(voir);
  }
};
