/* the series, from the most active metal to the least active. H is not a metal, it marks the place of the acids */
const SERIE = ['Mg', 'Al', 'Zn', 'Fe', 'Ni', 'Sn', 'Pb', 'H', 'Cu', 'Ag', 'Au'];
Object.assign(ATOMES, { Ni: '#9aa58f', Sn: '#a9b1bd', Pb: '#5f677f', Au: '#e0af34' });

function creerFilm({ at, SC, _, LG }) {
  const T = {
    plaques: at(0, 0, 'plaques'), depot0: at(0, 1, 'depot'), rien0: at(0, 1, 'rien'), prevoir: at(0, 2, 'prevoir'),
    cu2: at(1, 0, 'cu2'), zn2: at(1, 1, 'zn2'), change: at(1, 1, 'change'), agent: at(1, 2, 'agent'),
    fil: at(2, 0, 'fil'), ag: at(2, 0, 'ag'), arbre: at(2, 1, 'arbre'), bleue: at(2, 2, 'bleue'), donne: at(2, 2, 'donne'),
    c1: at(3, 0, 'c1'), dessus: at(3, 0, 'dessus'), a1: at(3, 1, 'a1'), dessous: at(3, 1, 'dessous'), oui: at(3, 2, 'oui'), mg: at(3, 3, 'mg'), tete: at(3, 3, 'tete'),
    serie: at(4, 0, 'serie'), facile: at(4, 0, 'facile'), ions: at(4, 1, 'ions'), fer: at(4, 1, 'fer'), pas: at(4, 2, 'pas'),
    h5: at(5, 0, 'h'), h2: at(5, 0, 'h2'), vite: at(5, 1, 'vite'), lent: at(5, 1, 'lent'), rien5: at(5, 1, 'rien'), hyd: at(5, 2, 'hyd'),
    gagner: at(6, 0, 'gagner'), cl: at(6, 0, 'cl'), orange: at(6, 1, 'orange'), i: at(6, 2, 'i'), ordre: at(6, 2, 'ordre'),
    al: at(7, 0, 'al'), arr: at(7, 0, 'arrache'), chaud: at(7, 1, 'chaud'), liq: at(7, 1, 'liquide'), soude: at(7, 2, 'soude'), therm: at(7, 2, 'thermite')
  };
  const dbt = (n, i = 0) => SC[n].beats[i].t0, scene = (t, a, b) => seg(t, a - .1, a + .45) * (b == null ? 1 : 1 - seg(t, b - .35, b + .05)), lab = El.label.bind(El), a_ = (t, m) => seg(t, m - .2, m + .25), S = El.SOL;
  /* needles of silver on both sides of a wire */
  const aiguilles = (x, y0, y1, w, k, al, ec = 1) => { for (let i = 0; i < 46; i++) { const s = i % 2 ? 1 : -1, a = cl(k * 1.6 - hasard(i + 5) * .6); if (a <= 0) continue; const Y = L(y0, y1, (Math.floor(i / 2) + .5 * hasard(i)) / 23), l = (.45 + .95 * hasard(i + 9)) * a * ec, an = (.1 + .7 * (hasard(i + 31) - .3)), p = [x + s * w / 2, Y], q = [p[0] + s * Math.cos(an) * l, Y + Math.sin(an) * l]; D.ligne([p, q], '#8c95a6', .075 * ec, al * a); D.ligne([[p[0], p[1] + .02], [q[0], q[1] + .02]], '#f1f4f9', .032 * ec, al * a); for (let j = 1; j < 5; j++) { const u = j / 5, m = mix(p, q, u), b = an + (j % 2 ? .8 : -.8), z = l * .34 * (1 - u * .5); D.ligne([m, [m[0] + s * Math.cos(b) * z, m[1] + Math.sin(b) * z]], '#aeb7c6', .045 * ec, al * a); } } };
  const nomIon = (n, x, y, al) => D.pill(n, x, y, { al, size: D.v ? .40 : .46, bg: 'rgba(255,255,255,.82)', w: 700 });
  const verdict = (oui, x, y, al, size = .5) => lab(oui ? _('réaction', 'reaction') : _('rien', 'nothing'), x, y, al, oui ? El.VERT : '#e4e6ee', size);

  return {
    0(t) {
      const v = D.v, s = SC[0].t0, al = scene(t, s), k = lin(t, T.plaques, SC[0].t1 - 1), h = v ? 3.6 : 4.4, I = [['Zn', 'Cu²⁺', S.Cu, '#dbe8f5', '#9a5636'], ['Cu', 'Zn²⁺', S.Zn], ['Cu', 'Ag⁺', S.Ag, '#8fc2f2', '#c4ccd8'], ['Ag', 'Cu²⁺', S.Cu]];
      I.forEach(([m, ion, c0, c1, cd], i) => { const x = v ? (i % 2 ? 2.7 : -2.7) : -7.8 + i * 5.2, y = v ? (i < 2 ? 1.0 : -4.7) : -2.5, e = ez(seg(t, T.plaques - .6 + i * .15, T.plaques + .4 + i * .15)); El.bain(x, y, h, { m, c0, c1, cd, k: cd ? k : 0, al, e }); nomIon(ion, x + h * .30, y + h * .15, al * seg(e, .7, 1)); const vu = a_(t, cd ? T.depot0 : T.rien0); verdict(!!cd, x, y - (v ? .55 : .75), al * vu * (1), v ? .4 : .48); if (cd) D.ring(x, y + h * .42, h * .30, al * vu * .8 * (1 - seg(t, T.rien0 - .3, T.rien0)), GOLD, .1); });
      if (!v) lab(_('prévoir?', 'predict?'), 0, 3.5, al * a_(t, T.prevoir), El.E, .58);
    },

    1(t) {
      const v = D.v, s = SC[1].t0, b1 = dbt(1, 1), b2 = dbt(1, 2), al = scene(t, s), h = v ? 4.4 : 4.5, y = v ? -2.2 : -3.0, X = v ? 2.75 : 5.2, k1 = lin(t, T.cu2 - .4, T.cu2 + 7), e2 = ez(seg(t, b1 - .2, b1 + .8)), q2 = seg(t, b1 - .3, b1 + .3);
      const tr = (x, on) => { for (let i = 0; i < 5; i++) { const f = mod(t * .4 + i / 5, 1), a = i % 2 ? 1 : -1; El.saut([x + a * .2, y + h * (.2 + .4 * hasard(i))], [x + a * h * .33, y + h * (.15 + .4 * hasard(i + 4))], f, al * on, a * -.4, v ? .8 : 1); } };
      El.bain(-X, y, h, { m: 'Zn', c0: S.Cu, c1: '#dbe8f5', cd: '#9a5636', k: k1, al }); tr(-X, seg(t, T.cu2 - .2, T.cu2 + .3) * (1 - seg(t, b1 - .3, b1))); El.bain(X, y, h, { m: 'Cu', c0: S.Zn, k: 0, al: al * q2, e: e2 }); 
      nomIon('Cu²⁺', -X + h * .30, y + h * .15, al * (1 - .6 * k1)); nomIon('Zn²⁺', X + h * .30, y + h * .15, al * q2 * seg(e2, .7, 1));
      const Y = v ? 4.6 : 3.3, z = v ? .52 : .7; Ch.eq('Zn + Cu²⁺ → Zn²⁺ + Cu', -X, Y, z, al * a_(t, T.cu2), { larg: v ? 5.1 : 9.4 }); Ch.eq('Cu + Zn²⁺ → Cu²⁺ + Zn', X, Y, z, al * q2, { larg: v ? 5.1 : 9.4 }); D.croix(X, Y, v ? .55 : .7, al * a_(t, T.change), RED);
      verdict(true, -X, y - (v ? .7 : .72), al * a_(t, T.cu2 + .8), .5); verdict(false, X, y - (v ? .7 : .72), al * a_(t, T.change), .5); lab(_('meilleur agent réducteur : Zn', 'better reducing agent: Zn'), 0, v ? -4.7 : 1.3, al * a_(t, T.agent), El.OX, v ? .46 : .56);
    },

    2(t) {
      const v = D.v, s = SC[2].t0, al = scene(t, s), x = v ? 0 : -4.6, y = v ? -4.9 : -3.8, h = v ? 6.0 : 6.4, w = v ? .55 : .6, k = seg(t, T.arbre - 1.2, T.arbre + 5), kb = seg(t, T.arbre, T.bleue + .8), Y = y + .13 * h, H = h * 1.05, e = ez(seg(t, T.fil - .8, T.fil + .4)), dy = (1 - e) * h * .8, ec = v ? .85 : 1.05;
      const fil = a => { El.plaque('Cu', x, Y + dy, w, H, { al: a, niveau: .5, ronge: .22 * kb, nom: '' }); }; fil(al); Ch.verre('becher', x, y, h, { al, larg: 1.05, niveau: .70, couleur: melange('#e3e9f2', '#4a9cec', kb), opaque: .5, dans: () => { fil(al * .7); aiguilles(x, Y + .1, y + h * .66, w, k, al, ec); if (kb < .9) for (let i = 0; i < 6; i++) { const a = Ch.errer(i, t, .2), sx = i % 2 ? 1 : -1; Ch.ion('Ag⁺', x + sx * h * (.24 + .10 * hasard(i)) + a[0], y + h * (.12 + .2 * Math.floor(i / 2)) + a[1], v ? .36 : .4, al * seg(t, T.ag - .2, T.ag + .3) * (1 - .85 * k), '#b9c2cf'); } if (kb > .05) for (let i = 0; i < 4; i++) { const a = Ch.errer(i + 9, t, .2), sx = i % 2 ? 1 : -1; Ch.ion('Cu²⁺', x + sx * h * .33 + a[0], y + h * (.16 + .24 * Math.floor(i / 2)) + a[1], v ? .36 : .4, al * seg(t, T.bleue - .3 + i * .15, T.bleue + .2 + i * .15), '#2f86e0'); } } });
      if (!v) { const X = 5.2, m = k; D.nom(_('argent solide', 'solid silver'), 2.2, .6, [x + 1.0, -.6], { al: al * a_(t, T.arbre) * (1 - seg(t, T.bleue - .3, T.bleue)), size: .52 }); }
      const f = a_(t, T.donne), g = a_(t, T.bleue), X = v ? 0 : 5.4; El.carte('Cu → Cu²⁺ + 2 e⁻', X, v ? 4.7 : 2.0, v ? 8.2 : 8.6, v ? 1.2 : 1.4, v ? .66 : .8, al * g, { sorte: 'ox' }); El.carte('Ag⁺ + e⁻ → Ag', X, v ? 3.3 : .3, v ? 8.2 : 8.6, v ? 1.2 : 1.4, v ? .66 : .8, al * g, { sorte: 're' }); if (!v) { D.pill('× 2', X + 5.0, .3, { al: al * g, size: .56, bg: El.RE }); Ch.eq('Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag', X, -1.8, .86, al * f, { larg: 11 }); } else D.pill('× 2', 4.75, 3.3, { al: al * g, size: .46, bg: El.RE });
    },

    3(t) {
      const v = D.v, s = SC[3].t0, al = scene(t, s), R = v ? .72 : .74, xg = v ? -2.6 : -4.2, xd = v ? 2.6 : 4.2, q = seg(t, T.mg - .3, T.mg + .4), Yb = i => (v ? 3.6 : 2.6) - i * (v ? 2.5 : 1.85), Y0 = i => L((v ? 2.6 : 1.9) - (i - 1) * (v ? 3.2 : 2.3), Yb(i), q);
      const M = [['Mg', 'Mg²⁺', T.mg], ['Zn', 'Zn²⁺', dbt(3, 0)], ['Cu', 'Cu²⁺', T.c1 - .5], ['Ag', 'Ag⁺', T.a1 - .5]], CI = { 'Mg²⁺': '#4cbf6a', 'Zn²⁺': undefined, 'Cu²⁺': '#2f86e0', 'Ag⁺': '#b9c2cf' };
      D.arrow(v ? -4.9 : -8.4, L(Y0(3), Yb(3), 1) - .3, v ? -4.9 : -8.4, L(Y0(1), Yb(0), q) + .4, al * a_(t, T.dessus), '#c2262e', .16); if (!v) D.big(_('cède ses|électrons|facilement', 'gives up|electrons|easily').split('|')[0], -9.9, 0, .01, 0); 
      M.forEach(([m, ion, mm], i) => { const a = al * seg(t, mm - .2, mm + .4), y = Y0(i); D.ball(m, xg, y, R, a, m, { ombre: 1, ts: .75 }); Ch.ion(ion, xd, y, R * .92, a, CI[ion]); });
      const lien = (i, j, mm, c = '#12884f') => { const k = seg(t, mm - .2, mm + .6); if (k > 0) D.arrow(xg + R + .15, Y0(i) - .1, xd - R - .15, Y0(j) + .15, al, c, .11, k); }; lien(1, 2, T.c1); lien(2, 3, T.a1); lien(1, 3, T.oui); lien(0, 1, T.mg + .2); lien(0, 2, T.tete + .3); lien(0, 3, T.tete + .5);
      for (const [i, j, mm] of [[1, 2, T.c1], [2, 3, T.a1], [1, 3, T.oui], [0, 1, T.mg + .3]]) { const f = lin(t, mm + .4, mm + 1.7); if (f > 0 && f < 1) for (const d of [0, .12]) El.saut([xg + R, Y0(i)], [xd - R, Y0(j) + .1], cl(f * 1.15 - d), al, .1, 1.5); }
      D.big(_('métal', 'metal'), xg, v ? 5.1 : 3.8, .46, al, { w: 600 }); D.big(_('ion', 'ion'), xd, v ? 5.1 : 3.8, .46, al, { w: 600 });
    },

    4(t) {
      const v = D.v, s = SC[4].t0, al = scene(t, s), n = SERIE.length, b1 = dbt(4, 1), b2 = dbt(4, 2), k1 = seg(t, T.fer - .3, T.fer + .5), k2 = seg(t, T.pas - .3, T.pas + .4);
      if (!v) { const X = i => -9.2 + i * 1.84, y = .4; D.arrow(9.6, -2.0, -9.6, -2.0, al * a_(t, T.facile), '#c2262e', .2); lab(_('cède facilement ses électrons', 'gives up its electrons easily'), -5.6, -2.95, al * a_(t, T.facile), El.OX, .5); lab(_('les garde', 'keeps them'), 7.6, -2.95, al * a_(t, T.facile + .6), El.RE, .5);
        SERIE.forEach((m, i) => { const a = seg(t, T.serie - 1 + i * .1, T.serie - .6 + i * .1), oui = i > 3 && i !== 7, vu = i === 3 ? 1 : i === 7 ? 1 - .6 * k1 : i > 3 ? 1 : 1 - .5 * k2; D.ball(m === 'H' ? '#e9edf4' : m, X(i), y - (m === 'H' ? 0 : 0), m === 'H' ? .56 : .78, al * a * vu, m, { ombre: 1, ts: .75, tc: m === 'H' ? INK : undefined }); if (i === 3) D.ring(X(i), y, .92, al * k1, GOLD, .12); else if (oui) { const q = seg(k1, (i - 4) * .1, .5 + (i - 4) * .1); if (q > 0) D.courbe([X(3) + .4, y + .95], [X(i), y + .95], .20 + .012 * i, q, al, '#12884f', .08); } else if (i < 3 && k2 > 0) { D.courbe([X(3) - .4, y + .95], [X(i), y + .95], -.24, k2, al, '#c2262e', .08); D.croix(X(i), y, .5, al * k2, RED); } }); }
      else { const Y = i => 5.1 - i * 1.02, x = -1.0; D.arrow(-3.4, Y(10) - .1, -3.4, Y(0) + .1, al * a_(t, T.facile), '#c2262e', .16); lab(_('cède|facilement', 'gives up|easily'), -4.5, Y(1.1), 0, El.OX, .4);
        SERIE.forEach((m, i) => { const a = seg(t, T.serie - 1 + i * .1, T.serie - .6 + i * .1), oui = i > 3 && i !== 7, vu = i === 3 ? 1 : i === 7 ? 1 - .6 * k1 : i > 3 ? 1 : 1 - .5 * k2; D.ball(m === 'H' ? '#e9edf4' : m, x, Y(i), m === 'H' ? .36 : .47, al * a * vu, m, { ts: .85, tc: m === 'H' ? INK : undefined }); if (i === 3) D.ring(x, Y(i), .58, al * k1, GOLD, .1); else if (oui) { const q = seg(k1, (i - 4) * .1, .5 + (i - 4) * .1); if (q > 0) { D.courbe([x + .6, Y(3)], [x + .6, Y(i)], .22, q, al, '#12884f', .07); } } else if (i < 3 && k2 > 0) { D.courbe([x + .6, Y(3)], [x + .6, Y(i)], -.35, k2, al, '#c2262e', .07); D.croix(x, Y(i), .32, al * k2, RED); } });
        lab(_('cède ses électrons', 'gives electrons'), 2.9, Y(0), al * a_(t, T.facile) * (1 - k2), El.OX, .4); lab(_('les garde', 'keeps them'), 2.9, Y(10), al * a_(t, T.facile + .6), El.RE, .4); lab(_('réagit', 'reacts'), 3.5, Y(6.2), al * k1, El.VERT, .44); lab(_('ne réagit pas', 'does not react'), 3.2, Y(1.4), al * k2, '#ffe0dc', .42); }
    },

    5(t) {
      const v = D.v, s = SC[5].t0, b1 = dbt(5, 1), b2 = dbt(5, 2), al = scene(t, s), h = v ? 3.0 : 3.9, I = [['Mg', 1, T.vite], ['Zn', .5, T.lent], ['Fe', .22, T.lent + .4], ['Cu', 0, T.rien5]], g = seg(t, T.h2 - .5, T.h2 + .3), f = seg(t, b2 - .2, b2 + .4);
      I.forEach(([m, gz, mm], i) => { const x = v ? (i % 2 ? 2.7 : -2.7) : -7.8 + i * 5.2, y = v ? (i < 2 ? 2.0 : -2.9) : -2.6; El.bain(x, y, h, { m, c0: S.H, k: gz * .7 * lin(t, T.h2, SC[5].t1), ronge: .6, al, gaz: gz * g, t, op: .4 }); if (i === 0 || t < T.vite - .3) for (let j = 0; j < 3; j++) { const a = Ch.errer(j + i * 5, t, .14); Ch.ion('H⁺', x + (j % 2 ? -1 : 1) * h * .28 + a[0], y + h * (.12 + .18 * j) + a[1], v ? .24 : .3, al * a_(t, T.h5) * (1 - seg(t, T.vite - .4, T.vite)), '#f4b7b2'); }
        lab([_('très vite', 'very fast'), _('moins vite', 'slower'), _('lentement', 'slowly'), _('rien', 'nothing')][i], x, y - (v ? .55 : .75), al * a_(t, mm), i < 3 ? El.VERT : '#e4e6ee', v ? .4 : .48); });
      const Y = v ? -4.75 : 3.3; Ch.eq('Zn + 2 H⁺ → Zn²⁺ + H₂', 0, Y, v ? .62 : .84, al * a_(t, T.h2) * (1 - f)); if (f > 0) { const n = ['Zn', 'Fe', 'Pb', 'H', 'Cu', 'Ag'], d = v ? 1.65 : 2.1; n.forEach((m, i) => { const x = (i - 2.5) * d, z = m === 'H' ? a_(t, T.hyd) : 1, r = v ? .42 : .56; D.ball(m === 'H' ? '#e9edf4' : m, x, Y + (m === 'H' ? (1 - z) * .8 : 0), r, al * f * z, m, { ts: .85, tc: m === 'H' ? INK : undefined }); if (m === 'H') D.ring(x, Y, r + .12, al * f * z, GOLD, .1); }); }
    },

    6(t) {
      const v = D.v, s = SC[6].t0, b2 = dbt(6, 2), al = scene(t, s), h = v ? 4.2 : 5.0, y = v ? -2.6 : -3.4, X = v ? 2.75 : 5.6, k = seg(t, T.orange - .4, T.orange + .8), q = seg(t, b2 - .2, b2 + .3), k2 = seg(t, T.i - .1, T.i + 1), D1 = seg(t, T.cl - .3, T.cl + .4);
      const tube = (x, c0, c1, k, a, g, ion, coul) => { Ch.verre('becher', x, y, h, { al: a, larg: .92, niveau: .6, couleur: melange(c0, c1, k), opaque: L(.35, .75, k), dans: () => { for (let i = 0; i < 6; i++) { const e = Ch.errer(i + x, t, .16); Ch.ion(ion, x + (i % 2 ? 1 : -1) * h * (.10 + .16 * hasard(i + 2)) + e[0], y + h * (.12 + .15 * Math.floor(i / 2)) + e[1], v ? .32 : .38, a * (1 - k), coul); } } }); };
      tube(-X, '#e6edf5', '#f08a24', k, al, 0, 'Br⁻', '#a8431f'); tube(X, '#e6edf5', '#8a3b1c', k2, al * q, 0, 'I⁻', '#7b3fa0');
      const mol = (n, x, a, dx) => { for (let i = 0; i < 3; i++) { const f = cl(a * 1.4 - i * .2), Y0 = y + h * 1.25, Y1 = y + h * .5; if (f <= 0) continue; Ch.mol3(n, x + (i - 1) * .7, L(Y0, Y1, f * f), { z: v ? .7 : .82, rz: i * 1.2 + t * .5, al: al * dx * Math.min(1, f * 5) * (1 - seg(f, .9, 1)), lettres: false, ombre: false }); } };
      mol('dichlore', -X, lin(t, T.cl - .2, T.orange), 1); mol('dibrome', X, lin(t, b2 + .2, T.i + .5), q); lab(_('chlore, Cl₂', 'chlorine, Cl₂'), v ? -X : -X - 3.6, v ? 4.6 : 2.3, al * D1 * (1 - seg(t, T.orange - .3, T.orange)), '#d9f0d2', .48); lab(_('brome, Br₂', 'bromine, Br₂'), -X, y - .72, al * k, '#ffd9b8', .48); lab(_('iode, I₂', 'iodine, I₂'), X, y - .72, al * k2, '#ead9f2', .48);
      Ch.eq('Cl₂ + 2 Br⁻ → 2 Cl⁻ + Br₂', -X, v ? 4.6 : 3.4, v ? .5 : .66, al * k, { larg: v ? 5.2 : 10 }); Ch.eq('Br₂ + 2 I⁻ → 2 Br⁻ + I₂', X, v ? 4.6 : 3.4, v ? .5 : .66, al * k2, { larg: v ? 5.2 : 10 });
      const f = a_(t, T.ordre); if (f > 0) lab('Cl₂ > Br₂ > I₂', 0, v ? -4.8 : -.6, al * f, El.RE, v ? .56 : .6);
    },

    7(t) {
      const v = D.v, s = SC[7].t0, b1 = dbt(7, 1), al = scene(t, s), g = D.g, x = v ? 0 : 3.6, yr = v ? -4.0 : -3.4, gap = v ? 1.1 : 1.3, feu = seg(t, T.arr - .2, T.arr + .5), coule = seg(t, T.chaud, T.liq + .8), froid = seg(t, T.soude - .8, T.soude + 1.6), cx = x, cy = v ? 1.4 : 1.2, W = v ? 3.8 : 4.0;
      /* the two rails seen from the side */
      for (const e of [-1, 1]) { const w = v ? 5.2 : 7.4, X = x + e * (gap / 2 + w / 2); D.plaque(X, yr + .95, w, .42, '#8b93a4', al, .08); D.plaque(X, yr + 1.06, w, .10, '#d5dbe6', al, .04); D.plaque(X, yr + .45, w, .72, '#6d7588', al, 0); D.plaque(X, yr, w, .30, '#7d8698', al, .05); }
      /* the metal between the rails */
      const c = melange('#ffd24a', '#8b93a4', froid); if (coule > 0) { const H = 1.35 * cl(coule * 1.5 - .3); D.g.globalAlpha = 1; if (froid < .9) D.pic('halo', x, yr + .5, 5, al * (1 - froid) * coule); D.plaque(x, yr - .15 + H / 2, gap + .1, H, c, al, .06); if (froid < .5) D.plaque(x, yr - .15 + H / 2, gap * .6, H * .8, '#fff3b0', al * (1 - 2 * froid), .06); }
      const bas = cy - W * .42; if (coule > 0 && coule < 1.01 && froid < .3) { const f = 1 - seg(t, T.liq + .5, T.liq + 1.2); D.ligne([[cx, bas], [cx, L(bas, yr + .6, cl(coule * 2))]], '#ff9d1c', .34, al * f); D.ligne([[cx, bas], [cx, L(bas, yr + .6, cl(coule * 2))]], '#fff0a0', .16, al * f); }
      /* the crucible */
      g.save(); g.globalAlpha = al; const P = [[-.5, .42], [-.42, -.22], [-.10, -.42], [.10, -.42], [.42, -.22], [.5, .42]].map(([a, b]) => [D.X(cx + a * W), D.Y(cy + b * W)]); const G = g.createLinearGradient(D.X(cx - W / 2), 0, D.X(cx + W / 2), 0); G.addColorStop(0, '#6a5a50'); G.addColorStop(.4, '#b59c8c'); G.addColorStop(1, '#5c4d45'); g.fillStyle = G; g.beginPath(); P.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0], p[1])); g.closePath(); g.fill(); g.restore();
      const yv = cy + .30 * W; D.g.globalAlpha = al; D.g.fillStyle = '#3a2d28'; D.g.beginPath(); D.g.ellipse(D.X(cx), D.Y(cy + .42 * W), W * .5 * D.u, W * .10 * D.u, 0, 0, 7); D.g.fill(); for (let i = 0; i < 70; i++) { const a = hasard(i) * 6.28, r = Math.sqrt(hasard(i + 80)); D.ball_([cx + Math.cos(a) * r * W * .44, cy + .42 * W + Math.sin(a) * r * W * .075], .10 + .05 * hasard(i + 4), i % 3 ? '#a03a22' : '#cfd5df', al * (1 - feu)); }
      if (feu > 0) { const f = feu * (1 - seg(t, T.liq + .5, T.liq + 1.6)); D.pic('halo', cx, cy + .5 * W, W * 2.2, al * f); D.g.globalAlpha = al * feu; D.g.fillStyle = melange('#ffd24a', '#7a4a30', 1 - f); D.g.beginPath(); D.g.ellipse(D.X(cx), D.Y(cy + .42 * W), W * .45 * D.u, W * .085 * D.u, 0, 0, 7); D.g.fill(); D.g.globalAlpha = 1; for (let i = 0; i < 40; i++) { const q = mod(t * .9 + hasard(i), 1), an = 1.57 + (hasard(i + 7) - .5) * 2.2, d = q * (1.6 + 2 * hasard(i + 3)); D.ball_([cx + Math.cos(an) * d * 1.3, cy + .45 * W + Math.sin(an) * d - 1.4 * q * q], .055 + .05 * hasard(i + 11), i % 2 ? '#ffb52e' : '#fff0a0', al * f * (1 - q)); } }
      const X = v ? 0 : -6.0; if (!v) { lab(_('aluminium et oxyde de fer', 'aluminium and iron oxide'), X, 3.2, al * (1 - 0), '#ffffff', .52); Ch.eq('2 Al + Fe₂O₃ → 2 Fe + Al₂O₃', X, 1.7, .74, al * a_(t, T.arr), { larg: 10 }); El.etiq(0, X - 3.7, .55, 0); lab(_('environ 2500 °C', 'about 2500 °C'), X, .0, al * a_(t, T.chaud), '#ffd08a', .62); lab(_('fer liquide', 'liquid iron'), X + 1.4, -1.5, al * a_(t, T.liq) * (1 - seg(t, T.soude - .3, T.soude)), '#ffd08a', .5); lab(_('rails soudés', 'welded rails'), X + 1.4, -1.5, al * a_(t, T.soude), El.VERT, .5); }
      else { Ch.eq('2 Al + Fe₂O₃ → 2 Fe + Al₂O₃', 0, 5.1, .6, al * a_(t, T.arr), { larg: 10.8 }); lab(_('environ 2500 °C', 'about 2500 °C'), 3.2, -.9, al * a_(t, T.chaud), '#ffd08a', .46); lab(_('fer liquide', 'liquid iron'), -3.4, -.9, al * a_(t, T.liq) * (1 - seg(t, T.soude - .3, T.soude)), '#ffd08a', .46); lab(_('rails soudés', 'welded rails'), -3.4, -.9, al * a_(t, T.soude), El.VERT, .46); }
    },

    bilan(t) {
      const v = D.v, s = SC.bilan.t0, al = scene(t, s), M = ['Mg', 'Zn', 'Fe', 'Cu', 'Ag'], x = v ? -1.6 : -3.4, Y = i => (v ? 4.2 : 2.9) - i * (v ? 2.0 : 1.5), h = at('bilan', 0, 'haut'), b = at('bilan', 1, 'bas'), au = at('bilan', 1, 'autre'), R = v ? .7 : .62;
      M.forEach((m, i) => D.ball(m, x, Y(i), R, al * seg(t, s + i * .12, s + .4 + i * .12), m, { ombre: 1, ts: .75 })); D.arrow(x - 1.6, Y(4), x - 1.6, Y(0), al * a_(t, h), '#c2262e', .18); if (!v) lab(_('cède ses électrons', 'gives up electrons'), x - 5.0, Y(.6), al * a_(t, h), El.OX, .5);
      const k = seg(t, b - .3, b + .5), q = seg(t, au - .3, au + .3); D.courbe([x + R + .2, Y(1)], [x + R + .2, Y(3)], .45, k, al, '#12884f', .12); lab('Zn + Cu²⁺', x + (v ? 4.5 : 5.2), Y(2) + (v ? .8 : .7), al * k, El.VERT, .54); lab('Cu + Zn²⁺', x + (v ? 4.5 : 5.2), Y(2) - (v ? .9 : .9), al * q, '#e4e6ee', .54); D.croix(x + (v ? 4.5 : 5.2), Y(2) - (v ? .9 : .9), .7, al * q, RED);
    }
  };
}
