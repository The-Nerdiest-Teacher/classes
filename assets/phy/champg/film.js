Ph.astres('terre', 'lune', 'jupiter');

/* g on the ground 9.78; Mount Logan 9.76 (0.19 % less); GPS, 26 580 km from the centre, 0.564; Moon 1.62; Jupiter 24.8, 2.53 times the Earth; the fields of the Earth and the Moon are equal (0.00333 N/kg) 345 650 km from the Earth; a deposit 200 m wide and 250 m deep adds 0.67 mGal; 2 cm higher takes away 0.006 mGal */
const CG = {
  nuit: '#10142e', OR: '#ffdcbc', VI: '#e6dcfa', VE: '#c9efd5', BL: '#ffffff', JA: '#f3dc9c', RO: '#ffdcd9',
  /* the space inside a card: dark, with stars that stay in place */
  espace(w, h) { D.plaque(0, 0, w + .1, h + .1, CG.nuit, 1, 0); for (let i = 0; i < 46; i++) D.ball_([(hasard(i + 3) - .5) * w, (hasard(i + 90) - .5) * h], .02 + .035 * hasard(i + 40) ** 2, hasard(i) > .8 ? '#ffe2b0' : '#ffffff', .35 + .5 * hasard(i + 7)); },
  /* the field around a planet of radius R: a ring of n arrows at each distance of K (in radii), all towards the centre, as long as 1/r² */
  champ(x, y, R, K, n, al, o = {}) { K.forEach((k, j) => { const l = (o.l ?? .75) * R / (k * k); for (let i = 0; i < n; i++) { const q = (i + (j % 2) / 2) / n * 2 * Math.PI + (o.q ?? .1), p = Dy.pt(x, y, k * R, q); if (!o.garde || o.garde(p)) Dy.fl(p, q + Math.PI, l, l < .5 ? '#ff9646' : Dc.C.a, al, Math.max(.055, Math.min(.2, l * .26)), l < .5 ? { bord: 0 } : {}); } }); },
  /* the two fields between the Earth and the Moon, in mN/kg; d in thousands of km from the centre of the Earth */
  gT: d => 398200 / (d * d), gL: d => 4902 / ((384 - d) * (384 - d))
};

function creerFilm({ at, SC, _, LG }) {
  const T = {
    derriere: at(0, 0, 'derriere'), terre: at(0, 1, 'terre'), lune: at(0, 1, 'lune'), endroit: at(0, 2, 'endroit'),
    un: at(1, 0, 'un'), f1: at(1, 0, 'f1'), deux: at(1, 1, 'deux'), f2: at(1, 1, 'f2'), meme: at(1, 1, 'meme'), champ: at(1, 2, 'champ'), eq: at(1, 2, 'eq'), valeur: at(1, 3, 'valeur'), rien: at(1, 3, 'rien'),
    poids: at(2, 0, 'poids'), newton: at(2, 0, 'newton'), annule: at(2, 1, 'annule'), eq2: at(2, 2, 'eq2'), planete: at(2, 2, 'planete'), dist: at(2, 2, 'dist'), calcul: at(2, 3, 'calcul'),
    logan: at(3, 0, 'logan'), perte: at(3, 0, 'perte'), centre: at(3, 1, 'centre'), rien3: at(3, 1, 'rien3'), garde: at(3, 2, 'garde'), egales: at(3, 2, 'egales'), gps: at(3, 3, 'gps'), v56: at(3, 3, 'v56'),
    lune4: at(4, 0, 'lune4'), pres: at(4, 0, 'pres'), gl: at(4, 0, 'gl'), jupiter: at(4, 1, 'jupiter'), onze: at(4, 1, 'onze'), gj: at(4, 1, 'gj'), comprime: at(4, 2, 'comprime'), quatre: at(4, 2, 'quatre'),
    puits: at(5, 0, 'puits'), descends: at(5, 0, 'descends'), couche: at(5, 1, 'couche'), sous: at(5, 1, 'sous'), milieu: at(5, 2, 'milieu'), zero: at(5, 2, 'zero'), droite: at(5, 3, 'droite'), carre: at(5, 3, 'carre'),
    champs: at(6, 0, 'champs'), faiblit: at(6, 1, 'faiblit'), grandit: at(6, 1, 'grandit'), egaux: at(6, 1, 'egaux'), neuf: at(6, 2, 'neuf'), carre81: at(6, 2, 'carre81'), point: at(6, 3, 'point'), dixiemes: at(6, 3, 'dixiemes'), gagne: at(6, 3, 'gagne'),
    gravimetre: at(7, 0, 'gravimetre'), deuxcm: at(7, 0, 'deuxcm'), deplace: at(7, 1, 'deplace'), dense: at(7, 1, 'dense'), monte: at(7, 1, 'monte'), caverne: at(7, 2, 'caverne'), baisse: at(7, 2, 'baisse'),
    champ8: at('bilan', 0, 'champ8'), eq8: at('bilan', 0, 'eq8'), vers: at('bilan', 0, 'vers'), vecteurs8: at('bilan', 1, 'vecteurs8'), nulle: at('bilan', 1, 'nulle')
  };
  const C = Dc.C, lab = Dc.lab, dbt = (n, i = 0) => SC[n].beats[i].t0, un = (t, a, d = .4) => seg(t, a - d / 2, a + d / 2), PI = Math.PI, K = (q, c, o = {}) => ({ t: q, c, w: 800, ...o }), big = (s, x, y, z, al, c = C.d, w = 800, o = {}) => D.big(s, x, y, z, al, { c, w, note: false, ...o });
  const N = s => LG === 'en' ? s.replace(',', '.') : s, NKG = s => N(s) + ' N/kg', R0 = _('6 380 km', '6,380 km'), VC = '#9be3b8';

  return {
    0(t) {
      const v = D.v, E = v ? [-3.2, -3.0] : [-9.0, .45], M = v ? [2.7, 3.1] : [6.9, .45], rE = v ? 1.2 : 1.35, rM = v ? .58 : .7, d = Math.hypot(M[0] - E[0], M[1] - E[1]), a = [(M[0] - E[0]) / d, (M[1] - E[1]) / d], Q = (s, h) => [E[0] + a[0] * s - a[1] * h, E[1] + a[1] * s + a[0] * h], e = v ? 1.35 : 1.8, h = v ? .55 : .72, b1 = dbt(0, 1), t0 = SC[0].t0;
      const P = [[.3, 1.1 * h], [.36 * d, 4.2 * h], [d + e, 3.6 * h], [d + e, 0]], B = (u, s) => { const w = 1 - u, c = [w ** 3, 3 * w * w * u, 3 * w * u * u, u ** 3]; return Q(c.reduce((A, q, i) => A + q * P[i][0], 0), s * c.reduce((A, q, i) => A + q * P[i][1], 0)); }, pos = w => w <= 1 ? B(w, 1) : B(2 - w, -1), dir = w => { const A = pos(w - .012), Z = pos(w + .012); return Math.atan2(Z[1] - A[1], Z[0] - A[0]); };
      Dc.ciel('espace'); for (const [i, j] of [[0, 1], [1, 2]]) D.ligne(Array.from({ length: 41 }, (q, k) => pos(L(i, j, k / 40))), '#c8d2ff', .06, i ? .32 : .75, { tirets: 1 });
      Ph.astre('terre', ...E, rE, { rot: 1.25, jour: 60 }); Ph.astre('lune', ...M, rM, { jour: 60 }); const z = v ? .09 : .125, av = 1 - seg(t, b1 - .35, b1), ap = seg(t, b1, b1 + .4), td = T.derriere + .7;
      if (av > 0) {
        const w = Math.min(1.25, .55 + .45 * (t - t0) / (td - t0)), p = pos(w); Dy.orion(...p, z, { rot: dir(w), al: av }); const m = av * un(t, td + .5), y = v ? -1.75 : -3.35; if (m > 0) { const A = Q(0, y), Z = Q(d + e, y); D.ligne([Q(0, -rE), A], '#c8d2ff', .04, m, { tirets: 1 }); D.ligne([Q(d + e, -.7), Z], '#c8d2ff', .04, m, { tirets: 1 }); Dc.cote(...A, ...Z, '', m, { c: VC, w: .09 }); lab(_('406 773 km', '406,773 km'), ...(v ? Q((d + e) / 2, y) : Q((d + e) / 2, y + .02)), m, CG.VE, v ? .54 : .66); }
        lab(_('à bord d’Orion : Jeremy Hansen', 'aboard Orion: Jeremy Hansen'), v ? -.9 : -1.1, v ? 5.1 : .45, av * un(t, t0 + .9), CG.BL, v ? .46 : .54);
      }
      if (ap > 0) {
        const s = seg(t, b1, SC[0].t1), w = .34 + .28 * s, p = pos(w), qT = Math.atan2(E[1] - p[1], E[0] - p[0]), qL = Math.atan2(M[1] - p[1], M[0] - p[0]), f = ap * un(t, T.terre), g = ap * un(t, T.lune), lT = (v ? 2.1 : 3.0) * (1 - .45 * s), lL = (v ? .85 : 1.1) * (1 + .5 * s); Dy.orion(...p, z, { rot: dir(w), al: ap });
        Dy.fl(p, qT, lT * f, C.Fg, f, .2); Dy.fl(p, qL, lL * g, C.Fg, g, .2); const o = 1 - seg(t, T.endroit - .5, T.endroit - .1), A = Dy.pt(...p, lT + (v ? .3 : .3), qT), Z = Dy.pt(...p, lL + .3, qL); lab(_('la Terre', 'the Earth'), A[0] - (v ? .3 : .9), A[1] - (v ? .75 : .45), f * o, CG.VI, v ? .46 : .54); lab(_('la Lune', 'the Moon'), Z[0] + (v ? -.2 : .95), Z[1] + (v ? .65 : .2), g * o, CG.VI, v ? .46 : .54);
        const ax = un(t, T.endroit - .1); if (ax > 0) D.ligne([Q(rE, 0), Q(d - rM, 0)], '#ffe08a', .05, .8 * ax, { tirets: 1 }); [.42, .64, .84].forEach((q, i) => { const m = un(t, T.endroit + .1 + i * .28, .3); if (m > 0) { const c = Q(q * d, 0); D.ball_(c, v ? .42 : .5, '#ffe08a', m); D.big('?', c[0], c[1], v ? .6 : .72, m, { w: 800, c: '#3a2c05', note: false }); } });
      }
    },

    1(t) {
      const v = D.v, b1 = dbt(1, 1), b3 = dbt(1, 3), av = 1 - seg(t, b3 - .35, b3 + .05), ap = seg(t, b3 + .05, b3 + .45);
      if (av > 0) D.groupe(av, () => {
        D.plaque(0, 0, 40, 30, '#eee7da', 1, 0); const yt = v ? -5.1 : -3.45; Dc.sol(yt, 'bois'); const e1 = seg(t, b1 - .3, b1 + .5), e2 = seg(t, T.meme - 1.0, T.meme - .2), H = v ? L(3.6, 5.1, e2) : 3.65, l = v ? 2.9 : 4.0, X1 = v ? L(0, -2.6, e1) : L(L(0, -2.6, e1), -9.6, e2), X2 = v ? 1.9 : L(2.4, -5.4, e2), k = v ? .6 : 1.0;
        D.ligne([[-16, H + .17], [16, H + .17]], '#8a6242', .34, 1); D.ligne([[-16, H + .06], [16, H + .06]], '#6e4c31', .08, 1);
        [[X1, 1, un(t, T.f1 - .1, .6), v ? .95 : 1.12, 1, un(t, T.un - .1, .5)], [X2, 2, un(t, T.f2 - .1, .6), v ? 1.2 : 1.42, e1, un(t, T.deux - .1, .5)]].forEach(([X, m, f, w, al, on]) => { if (al < .01) return; Dc.dynamometre([X, H], [X, H - l], 9.8 * m * f, 25, { al, w: v ? .66 : .8 }); Dc.masse(X, H - l - (1 - on) * .5, w, { txt: m + ' kg', al: al * on }); const y = H - l - w * 1.0; Dc.vec(X + w * .5 + .25, y + .35, 0, -k * m, C.Fg, { al: al * f, k: f, w: .2 }); });
        if (e2 > 0) { const [x, y, w, h] = v ? [0, -2.75, 10.8, 5.5] : [4.4, .1, 14.4, 6.9], A = un(t, T.meme - .25), Z = un(t, T.meme + .25), q = un(t, T.eq), u = LG === 'en' ? '.' : ','; const gr = seg(t, T.eq - .8, T.eq - .1), hh = L(v ? 3.7 : 4.8, h, gr), yy = v ? y + h / 2 - hh / 2 : y; Ph.feuille(x, yy, w, hh, [[[{ f: [K(`9${u}8 N`, C.Fg), '1 kg'] }, ' = ', K(`9${u}8 N/kg`, C.a)], A, v ? .54 : .74], [[{ f: [K(`19${u}6 N`, C.Fg), '2 kg'] }, ' = ', K(`9${u}8 N/kg`, C.a)], Z, v ? .54 : .74], [[K(_('champ gravitationnel  ', 'gravitational field  '), '#3a4056', { w: 700 }), K('g', C.a), ' = ', { f: [K('F~g~', C.Fg), K('m')] }], q, v ? .56 : .82]].slice(0, t < T.eq - .5 ? 2 : 3), { al: e2, e: v ? .22 : .30 }); }
      });
      if (ap > 0) D.groupe(ap, () => {
        Dc.ciel('espace'); const [x, y] = v ? [0, -.9] : [-5.0, 0], R = v ? 1.45 : 1.75, b = D.bords, PL = v ? [[1, 62], [2.05, 118], [3.35, 48]] : [[1, 52], [2.3, 8], [4.2, -14]], V = v ? ['9,8', '2,3', '0,87'] : ['9,8', '1,9', '0,56']; CG.champ(x, y, R, [1.45, 2.0, 2.7, 3.5, 4.5, 5.6], 14, 1, { garde: p => p[0] > b.l + .1 && p[0] < b.r - .1 && p[1] > b.b + .1 && p[1] < b.h - .1 && !PL.some(q => Math.hypot(p[0] - Dy.pt(x, y, q[0] * R, q[1] * PI / 180)[0] - (v ? 0 : 1.2), p[1] - Dy.pt(x, y, q[0] * R, q[1] * PI / 180)[1]) < (v ? 1.2 : 1.7)) }); Ph.astre('terre', x, y, R, { rot: 1.2, jour: 60 });
        PL.forEach(([k, a], i) => { const q = a * PI / 180, p = Dy.pt(x, y, k * R, q), m = un(t, T.valeur + (i - 1) * .35, .35); if (m <= 0) return; Dy.fl(p, q + PI, .75 * R / (k * k) * m, C.a, m, .15); D.ring(...p, .2, m, '#ffffff', .06); lab(NKG(V[i]), p[0] + (v ? [1.35, -1.55, .3][i] : [1.75, 2.0, 1.85][i]), p[1] + (v ? [.55, .15, .75][i] : [.65, .15, .05][i]), m, CG.OR, v ? .48 : .6); });
        const p = Dy.pt(x, y, PL[1][0] * R, PL[1][1] * PI / 180), g = 1 - seg(t, T.rien - .3, T.rien + .2); if (g > 0) Dc.masse(p[0], p[1] + (v ? .34 : .4), v ? .52 : .6, { al: g }); lab(_('rien ici, et pourtant g existe', 'nothing here, and yet g exists'), v ? 0 : 6.2, v ? -5.2 : -2.9, un(t, T.rien + .35), CG.BL, v ? .46 : .52);
      });
    },

    2(t) {
      const v = D.v, E = v ? [0, 2.35] : [-7.5, -1.35], R = v ? 1.7 : 2.55, S = [E[0], E[1] + R], pl = un(t, T.planete), di = un(t, T.dist), b3 = dbt(2, 3), cy = T.dist + .9, i = t > cy ? Math.min(3, Math.floor((t - cy) / .62) + 1) % 4 : 0; Dc.ciel('espace'); Ph.astre('terre', ...E, R, { rot: 1.25, jour: 60 }); if (pl > 0) { D.ball_(E, R * 1.01, '#10142e', .38 * pl); }
      if (i === 0) Dc.masse(S[0], S[1] + 1.02, .72); if (i === 1) Dy.pomme(S[0], S[1] + .3, .32); if (i === 2) Dc.auto(S[0], S[1] - .03, .4, { c: '#1f55e0' }); if (i === 3) Dc.maison(S[0] - .1, S[1] - .05, v ? .17 : .2);
      const p = un(t, T.poids); Dc.vec(S[0] + (di > 0 ? .42 : 0), S[1] + (di > 0 ? 0 : .1), 0, -(v ? 1.05 : 1.35), C.Fg, { al: p, k: p, w: .2 }); lab('F⃗~g~', S[0] + (v ? 1.0 : 1.15), S[1] - (v ? .55 : .75), p, CG.VI, v ? .5 : .58); if (di > 0) { Dc.cote(E[0] - .3, E[1], S[0] - .3, S[1], '', di, { c: VC, w: .1 }); big('r', S[0] - .75, E[1] + R * .5, v ? .62 : .8, di, VC); } if (pl > 0) big('M', E[0] + (v ? .3 : .45), E[1] - R * .45, v ? .74 : .95, pl, '#ffffff');
      const [x, y, w, h] = v ? [0, -2.75, 10.8, 5.7] : [4.3, 0, 14.9, 7.75], k = seg(t, T.annule - .25, T.annule + .4), n = un(t, T.newton), q = un(t, T.eq2), c = un(t, b3 + .5), r = un(t, T.calcul), u = LG === 'en' ? '.' : ',';
      const g = seg(t, T.eq2 - 1.1, T.eq2 - .4), Y = v ? [1.95, .12, -1.85] : [2.5, .1, -2.55]; D.plaque(x, L(y + (v ? .9 : 0), y, g), w, L(v ? 2.4 : 3.4, h, g), CG.BL, 1, .25);
      Dc.eq([{ x: K('m', '#3a4056', { al: p }), k, c: C.F }, K('g', C.a, { al: p }), { t: ' = ', al: n }, { f: [['G M ', { x: K('m', '#3a4056'), k, c: C.F }], 'r²'], al: n }], x, L(y + (v ? .9 : 0), y + Y[0], g), v ? L(.82, .66, g) : L(1.15, .9, g), 1);
      Dc.eq([K('g', C.a), ' = ', { f: [['G ', pl > .3 ? { b: K('M'), c: '#dbe4ff' } : K('M')], di > .3 ? { b: K('r²', C.d), c: CG.VE } : K('r²', C.d)] }], x, y + Y[1], v ? .74 : 1.05, q);
      Dc.eq([{ f: [`6${u}67 × 10⁻¹¹ × 5${u}97 × 10²⁴`, `(6${u}38 × 10⁶)²`] }, ' = ', { ...K(`9${u}8 N/kg`, C.a), al: r }], x, y + Y[2], v ? .42 : .64, c);
    },

    3(t) {
      const v = D.v, b1 = Math.max(dbt(3, 1), T.centre - .8), b2 = dbt(3, 2), b3 = dbt(3, 3), A = 1 - seg(t, b1 - .35, b1 + .05), B = seg(t, b1 + .05, b1 + .45) * (1 - seg(t, b2 - .35, b2 + .05)), G = seg(t, b2 + .05, b2 + .45) * (1 - seg(t, b3 - .35, b3 + .05)), H = seg(t, b3 + .05, b3 + .45); if (A < 1) Dc.ciel('espace');
      if (A > 0) D.groupe(A, () => {
        const y = v ? -2.9 : -3.05, z = v ? .94 : 1.4, X = v ? -.35 : -.8; Dc.ciel('jour', 1, { y }); Dc.sol(y, 'eau'); const S = Dy.logan(X, y, z); Dc.perso(S[0], S[1] - .04, v ? .36 : .44, { qui: 5, coiffure: 'tuque', pose: { b1: [150, 20], b2: [-10, 10], j1: [4, 0], j2: [-6, 0] } });
        const m = un(t, T.logan), xc = v ? 4.7 : 8.4; D.ligne([[S[0] + .5, S[1]], [xc + .3, S[1]]], '#3a4056', .04, m, { tirets: 1 }); Dc.cote(xc, y, xc, S[1], '', m, { c: C.d, w: .1 }); lab(_('5 959 m', '5,959 m'), xc, (y + S[1]) / 2 + (v ? .9 : 0), m, CG.VE, v ? .48 : .6);
        lab(NKG('9,78'), v ? -3.4 : -9.6, y - (v ? .9 : .6), m, CG.OR, v ? .5 : .62); const g = un(t, T.perte - .1); lab(NKG('9,76'), S[0] - (v ? 2.4 : 3.0), S[1] + (v ? .55 : .35), g, CG.OR, v ? .5 : .62); big(_('−0,2 %', '−0.2%'), S[0] - (v ? 2.4 : 6.6), S[1] + (v ? 1.6 : -.7), v ? .95 : 1.25, g, '#c75600'); if (!v) big(_('niveau de la mer', 'sea level'), -9.6, y + .55, .44, m, '#24506e', 650);
      });
      if (B > 0) D.groupe(B, () => {
        const O = v ? [0, -5.15] : [-10.9, .1], Rr = v ? 7.9 : 17.6, q0 = (v ? 19 : 11) * PI / 180, a = v ? PI / 2 : 0, pt = (r, q) => Dy.pt(...O, r, a + q), arc = r => Array.from({ length: 31 }, (_, i) => pt(r, q0 * (1 - i / 15))); Dc.ciel('espace'); D.ligne([O, ...arc(Rr)], '#c9702e', 0, 1, { ferme: 1, plein: '#c9702e' }); D.ligne([O, ...arc(Rr * .94)], '#dd8d4a', 0, 1, { ferme: 1, plein: '#dd8d4a' }); D.ligne([O, ...arc(Rr * .55)], '#eaa968', 0, 1, { ferme: 1, plein: '#eaa968' }); D.ligne(arc(Rr), '#4f9e57', .13, 1);
        const c = un(t, T.centre), S = pt(Rr, 0); D.ball_(O, v ? .2 : .24, '#ffffff', 1); if (c > 0) { const k = pt(Rr * seg(t, T.centre - .3, T.centre + .7), 0); Dc.cote(...O, ...k, '', c, { c: '#0b6b3a', w: .11 }); lab(R0, ...(v ? [0, -.6] : [-1.6, .1]), c, CG.VE, v ? .54 : .7); lab(_('centre de la Terre', 'centre of the Earth'), ...(v ? [2.75, -5.1] : [-8.4, -2.4]), c, CG.BL, v ? .42 : .5); if (!v) D.ligne([[-9.6, -2.05], [-10.75, -.2]], '#ffffff', .05, c); }
        const g = un(t, T.rien3 - .7); if (g > 0) { const Z = v ? [0, 3.35] : [8.35, .1], r = v ? 1.65 : 1.95; Dy.loupe(...Z, r, () => D.tourne(0, 0, a - PI / 2, () => { D.plaque(0, 0, 9, 9, '#bfe0ff', 1, 0); D.plaque(0, -2.1, 9, 3.1, '#4f9e57', 1, 0); Dy.logan(0, -.56, .22); Dc.cote(1.25, -.56, 1.25, .36, '', 1, { c: C.F, w: .06 }); }), { al: g, rot: v ? -.45 : -.75 }); lab('+ 6 km', ...(v ? [3.1, 4.7] : [8.35, 3.0]), g, CG.RO, v ? .56 : .66); }
      });
      if (G > 0) D.groupe(G, () => {
        const y = v ? -3.1 : -2.9, XS = v ? [-4.5, -2.25, 0, 2.25, 4.5] : [-10.5, -7.5, -4.5, -1.5, 1.5, 4.5, 7.5, 10.5], YS = v ? [4.0, 1.7, -.6] : [2.55, .35], l = v ? 1.35 : 1.45, p = bump(t, T.egales - .2, T.egales + .9); Dc.ciel('jour', 1, { y }); Dc.collines(y, 1.3); Dc.sol(y, 'herbe'); Dc.maison(v ? -3.2 : -7.2, y, v ? .28 : .3); Dc.arbre(v ? 3.6 : 6.6, y, v ? .3 : .34); Dc.arbre(v ? 4.9 : 8.9, y, v ? .24 : .28); Dc.perso(v ? .6 : 1.2, y, v ? .78 : .82, { qui: 2, pose: 'debout' });
        YS.forEach((Y, j) => XS.forEach((X, i) => { const g = un(t, b2 + .5 + .06 * (i + j * 2), .3); Dc.vec(X, Y, 0, -l, C.a, { al: g, k: g, w: .17 + .07 * p }); })); lab(_('partout 9,8 N/kg', '9.8 N/kg everywhere'), 0, v ? 5.05 : 3.45, un(t, T.garde), CG.BL, v ? .58 : .7, { c: '#b34d00' });
      });
      if (H > 0) D.groupe(H, () => {
        Dc.ciel('espace'); const E = v ? [0, 2.95] : [-7.3, 0], R = v ? .60 : .91, ro = 4.166 * R, q = (v ? 34 : 30) * PI / 180 + (t - b3) * .035, S = Dy.pt(...E, ro, q), g = un(t, T.gps), f = un(t, T.v56), k = v ? .12 : .155, p = Dy.pt(...E, R, PI); Ph.chemin(...E, ro, .75, { c: '#c8d2ff' }); Ph.astre('terre', ...E, R, { rot: 1.2, jour: 40 }); Dy.fl(p, 0, 9.8 * k, C.a, 1, .17); lab(NKG('9,8'), p[0] - (v ? 1.0 : 1.15), p[1] + (v ? .0 : .0), 1, CG.OR, v ? .44 : .5); Dy.fl(S, q + PI, .564 * k + .02, C.a, f, .07);
        Ph.satellite(S[0], S[1], v ? .75 : 1.0, { rot: q + PI / 2, al: 1 }); lab('GPS', S[0] + (v ? .95 : 1.1), S[1] + (v ? .25 : .3), g, CG.BL, v ? .44 : .52); lab(NKG('0,56'), S[0] + (v ? .7 : 1.15), S[1] - (v ? .6 : .55), f, CG.OR, v ? .44 : .52);
        const [x, y, w, h] = v ? [0, -2.95, 10.8, 5.4] : [5.35, 0, 13.0, 7.7]; D.plaque(x, y, w, h, CG.BL, 1, .25); const Gr = Dc.graphe({ x: x + (v ? .25 : .35), y: y - (v ? .05 : .1), w: w - (v ? 2.3 : 2.8), h: h - (v ? 2.4 : 2.9), xmin: 0, xmax: 30, ymin: 0, ymax: 10.5, xs: [0, 10, 20], ys: [0, 5, 10], fx: String, fy: String, xt: '', yt: 'g (N/kg)', size: v ? .40 : .48 }), c = z => 9.78 * (6.38 / z) ** 2; Gr.axes(1); big('r (10³ km)', Gr.X(26.5), Gr.Y(0) - (v ? .42 : .5), v ? .40 : .48, 1, '#1b2036', 700); Gr.trace(c, C.a, L(6.4, 30, seg(t, b3 + .6, T.v56)), 1, { w: .12, de: 6.38 });
        const P1 = Gr.P(6.39, 9.76), P2 = Gr.P(26.58, .564); D.ball_(P1, .19, C.a, 1); big(_('sol et mont Logan', 'ground and Mount Logan'), P1[0] + .4, P1[1] + .02, v ? .40 : .48, 1, '#3a4056', 700, { al: 'left' }); D.ball_(P2, .19, C.a, f); big('GPS', P2[0], P2[1] + (v ? .45 : .52), v ? .42 : .5, f, '#3a4056', 700);
      });
    },

    4(t) {
      const v = D.v, b1 = dbt(4, 1) + .5, b2 = dbt(4, 2) + .5, A = 1 - seg(t, b1 - .35, b1 + .05), B = seg(t, b1 + .05, b1 + .45) * (1 - seg(t, b2 - .35, b2 + .05)), G = seg(t, b2 + .05, b2 + .45), kg = (x, y, w) => Dc.masse(x, y + 1.42 * w, w); Dc.ciel('espace');
      if (A > 0) D.groupe(A, () => {
        const u = v ? 2.25 : 2.75, E = v ? [-2.75, -.5] : [-5.4, -.75], M = v ? [3.3, -.5] : [5.2, -.75], rl = u * 1740 / 6380, m = un(t, T.lune4), p = un(t, T.pres), g = un(t, T.gl), k = v ? .15 : .17, Y = E[1] - u - (v ? .75 : 0); Ph.astre('terre', ...E, u, { rot: 1.2, jour: 60 }); Ph.astre('lune', ...M, rl, { jour: 60 }); kg(E[0], E[1] + u, .5); kg(M[0], M[1] + rl, .4); Dc.vec(E[0] + .02, E[1] + u, 0, -9.8 * k, C.a, { w: .22 }); lab(NKG('9,8'), E[0] + (v ? 1.55 : 1.75), E[1] + u - .55 * 9.8 * k, 1, CG.OR, v ? .48 : .6);
        lab('M', E[0] - (v ? .8 : 1.1), E[1] - u * .35, m, CG.BL, v ? .58 : .74); lab('M ÷ 81', M[0], M[1] - rl - (v ? .65 : .75), m, CG.BL, v ? .54 : .68); if (p > 0) { Dc.cote(E[0] - .35, E[1], E[0] - .35, E[1] + u, '', p, { c: VC, w: .09 }); lab(R0, E[0] - (v ? 1.35 : 1.75), E[1] + u * .45, p, CG.VE, v ? .42 : .52); Dc.cote(M[0] - rl - .3, M[1], M[0] - rl - .3, M[1] + rl, '', p, { c: VC, w: .09 }); lab(_('1 740 km', '1,740 km'), M[0] - rl - (v ? 1.15 : 1.7), M[1] + rl * .5 + (v ? 1.0 : 0), p, CG.VE, v ? .42 : .52); }
        Dc.vec(M[0], M[1] + rl, 0, -1.62 * k, C.a, { al: g, w: .13 }); lab(NKG('1,6'), M[0] + (v ? .85 : 2.0), M[1] + rl + (v ? 1.45 : .1), g, CG.OR, v ? .48 : .6);
      });
      if (B > 0) D.groupe(B, () => {
        const u = v ? .30 : .335, J = v ? [1.5, -1.6] : [4.2, -.35], E = v ? [-4.2, 3.3] : [-7.6, .6], rj = u * 11.2, k = .068, a = un(t, T.jupiter + .5), r = un(t, T.onze), g = un(t, T.gj); Ph.astre('jupiter', ...J, rj, { rot: .2 + t * .03 }); Ph.astre('terre', ...E, u, { rot: 1.2 }); const sJ = [J[0], J[1] + rj]; Dc.vec(...E, 0, -9.8 * k, C.a, { w: .16 }); lab(NKG('9,8'), E[0] + (v ? 1.35 : 1.6), E[1] - .15, 1, CG.OR, v ? .46 : .56); big(_('la Terre', 'the Earth'), E[0], E[1] + (v ? .7 : .8), v ? .44 : .52, 1, '#ffffff', 700);
        lab(_('318 fois la masse', '318 times the mass'), v ? J[0] - .2 : J[0] - .4, J[1] - rj * .42, a, CG.BL, v ? .5 : .62); if (r > 0) { Dc.cote(J[0], J[1], J[0] + rj * .7071, J[1] + rj * .7071, '', r, { c: '#0b6b3a', w: .12 }); lab(_('11 fois le rayon', '11 times the radius'), J[0] + (v ? .5 : .9), J[1] + .42 * rj, r, CG.VE, v ? .48 : .58); } if (g > 0) { kg(sJ[0] - rj * .3, sJ[1] - rj * .046, .5); Dc.vec(sJ[0] - rj * .3, sJ[1] - rj * .046, 24.8 * k * .3, -24.8 * k * .954, C.a, { al: g, k: g, w: .22 }); lab(NKG('24,8'), sJ[0] - rj * .3 - (v ? 1.35 : 1.75), sJ[1] - (v ? .75 : .8), g, CG.OR, v ? .48 : .6); }
        const [x, y, w, h] = v ? [2.0, 4.35, 6.6, 1.9] : [-7.4, -2.7, 7.6, 2.0]; if (g > 0) { D.plaque(x, y, w, h, CG.BL, g, .22); Dc.eq([{ f: ['318', _('11,2²', '11.2²')] }, ' = ', K(_('2,5', '2.5'), C.a)], x, y, v ? .62 : .72, g); }
      });
      if (G > 0) D.groupe(G, () => {
        const E = v ? [0, 1.75] : [-5.6, -.45], u = v ? 2.6 : 2.95, s = seg(t, Math.max(T.comprime, b2) + .3, Math.max(T.comprime, b2) + 1.5), q = ez ? ez(s) : s, r = u * (1 - .5 * q), k = v ? .07 : .078, g = 9.8 / (1 - .5 * q) ** 2; if (q > 0) Ph.chemin(...E, u, .8 * cl(q * 3), { c: '#c8d2ff' }); Ph.astre('terre', ...E, r, { rot: 1.2, jour: 60 }); kg(E[0], E[1] + r, .58); Dc.vec(E[0], E[1] + r, 0, -g * k, C.a, { w: .24 }); lab(NKG(Math.round(g) >= 39 ? '39' : g.toFixed(1).replace('.', ',')), E[0] + (v ? 2.1 : 2.4), E[1] + r - .3, 1, CG.OR, v ? .52 : .66); lab(_('même masse', 'same mass'), E[0], E[1] - u - (v ? .5 : .42), cl(q * 2), CG.BL, v ? .46 : .54);
        const f = un(t, T.quatre - .5), [x, y, w, h] = v ? [0, -3.75, 10.6, 3.5] : [5.4, 0, 12.4, 5.6]; if (f > 0) { D.plaque(x, y, w, h, CG.BL, f, .25); Dc.eq([{ f: [['G M'], [{ p: [{ f: ['r', '2'] }] }, '²']] }, ' = ', K('4', C.a, { al: un(t, T.quatre) }), { t: ' × ', al: un(t, T.quatre) }, { f: ['G M', 'r²'], al: un(t, T.quatre) }], x, y, v ? .74 : 1.05, f); }
      });
    },

    5(t) {
      const v = D.v, b1 = dbt(5, 1), b2 = dbt(5, 2), b3 = dbt(5, 3) + .6, e = seg(t, b3 - .3, b3 + .5), O = v ? [0, L(-.2, 2.05, e)] : [L(0, -7.0, e), L(-.05, -1.5, e)], R = v ? L(4.3, 1.75, e) : L(3.75, 2.2, e), PI2 = PI * 2; Dc.ciel('espace');
      let k = 1 - .4 * seg(t, T.descends - .2, b1 - .3); if (t > b2 - .2) k = .6 * (1 - seg(t, b2 - .1, T.milieu + .1)); const td = T.droite, tc = T.carre, up = seg(t, Math.max(b3 + .5, td - .9), Math.max(b3 + 2, td + .9)), sp = cl((t - (td + 1.0)) / Math.max(.8, SC[5].t1 - td - 1.4)); if (t > b3) k = up < 1 ? up : 1 + 1.55 * sp;
      const P = Dy.coupeTerre(...O, R, { puits: 1, q: Math.min(1, k) }), p = P(k), z = R * .15, sum = [[60, 1], [120, 1], [210, .602], [250, .602], [290, .602], [330, .602]];
      const c = un(t, T.couche) * (1 - seg(t, b2 - .5, b2 - .1)), s = un(t, T.sous) * (1 - seg(t, b2 - .5, b2 - .1)); if (c > 0) for (const [a, l] of sum) Dy.fl([p[0], p[1] + .45 * z * 1.7], a * PI / 180, l * R * .30 * c, C.Fg, c * (1 - .65 * s), .13);
      if (k < 1.001) Dc.perso(p[0], p[1], z, { qui: 3, pose: 'debout' }); else Ph.fusee(p[0], p[1] + (v ? .42 : .5) * .9, v ? .8 : .95, { feu: 1, t, c: '#d8322a' }); if (s > 0) { Dc.vec(p[0], p[1], 0, -k * R * .42 * s, C.a, { al: s, w: .24 }); }
      const W = (q, x, y, bg, a, A, Z) => { if (a > .01) { D.ligne([A, Z], '#ffffff', .05, a); lab(q, x, y, a, bg, v ? .46 : .56); } }; if (v) { W(_('cette couche : somme nulle', 'this layer: the sum is zero'), 1.4, 5.15, '#e4dad0', c, [2.6, 4.8], Dy.pt(...O, R * .86, .9)); W(_('cette boule te tire', 'this ball pulls you'), 1.8, -5.3, CG.OR, s, [1.6, -4.95], Dy.pt(...O, R * .42, -1.2)); } else { W(_('cette couche :|somme nulle', 'this layer:|the sum is zero'), 7.4, 2.5, '#e4dad0', c, [5.4, 2.5], Dy.pt(...O, R * .84, .62)); W(_('cette boule|te tire', 'this ball|pulls you'), 7.2, -1.7, CG.OR, s, [5.4, -1.7], Dy.pt(...O, R * .42, -.35)); }
      const m = un(t, T.milieu + .35, .5) * (1 - seg(t, b3 - .5, b3 - .1)); if (m > 0) for (let i = 0; i < 8; i++) Dy.fl([O[0], O[1] + z * .8], i / 8 * PI2 + PI / 8, R * .40 * m, C.Fg, m, .16); lab('g = 0', ...(v ? [2.9, -.9] : [2.4, -1.6]), un(t, T.zero) * (1 - seg(t, b3 - .5, b3 - .1)), CG.OR, v ? .74 : .95);
      if (e > .5) { const a = seg(e, .5, 1), [x, y, w, h] = v ? [0, -3.0, 10.9, 5.4] : [4.9, 0, 13.6, 7.7], G = Dc.graphe({ x: x + (v ? .25 : .3), y: y + (v ? .08 : .08), w: w - 2.4, h: h - (v ? 2.75 : 3.3), xmin: 0, xmax: 3.05, ymin: 0, ymax: 10.8, xs: [0, 1, 2, 3], ys: [0, 5, 10], fx: q => q ? q > 1 ? q + 'R' : 'R' : '0', fy: String, xt: '', yt: 'g (N/kg)', size: v ? .42 : .52 }), f = q => q < 1 ? 9.8 * q : 9.8 / (q * q), X = k <= 1 ? k : 1 + (k - 1) / 1.55 * 2; D.plaque(x, y, w, h, CG.BL, a, .25); const [A0, A1] = G.P(0, 0), [B0, B1] = G.P(1, 10.8); G.axes(a); D.plaque((A0 + B0) / 2, (A1 + B1) / 2, B0 - A0, B1 - A1, '#f3d2b2', .5 * a, 0); if (X > .01) G.trace(f, C.a, X, a, { w: .13 }); D.ball_(G.P(X, f(X)), .2, C.a, a); big(_('sous le sol', 'below ground'), (A0 + B0) / 2, B1 - (v ? .35 : .4), v ? .38 : .46, a, '#8a4a1c', 700); big(_('dans l’espace', 'in space'), G.X(2.05), B1 - (v ? .35 : .4), v ? .38 : .46, a, '#3a4056', 700); big(_('distance au centre', 'distance from the centre'), G.X(2.0), A1 - (v ? .98 : 1.12), v ? .38 : .46, a, '#59607a', 650); big('1/r²', G.X(2.0), G.Y(5.2), v ? .56 : .7, a * un(t, tc), C.a); }
    },

    6(t) {
      const v = D.v, b1 = dbt(6, 1), b2 = dbt(6, 2), b3 = dbt(6, 3), e = seg(t, b1 - .4, b1 + .4), Y = v ? L(.2, 3.75, e) : L(0, 2.3, e), x0 = v ? -4.35 : -9.3, k = v ? 8.5 / 384 : 18 / 384, X = q => x0 + q * k, rT = v ? .62 : .85, rL = v ? .27 : .36, q = v ? .60 : .8; Dc.ciel('espace');
      let d = 222 + 14 * seg(t, SC[6].t0, b1); if (t > b1) d = L(236, 345.65, seg(t, b1 + .2, T.egaux - .1)); if (t > T.gagne - .9) d = L(345.65, 357, seg(t, T.gagne - .8, T.gagne + .6)); const gT = CG.gT(d) / 3.333 * q, gL = CG.gL(d) / 3.333 * q, x = X(d), ship = 1 - .0 * e;
      D.ligne([[X(0), Y], [X(384), Y]], '#8f9bd0', .05, 1, { tirets: 1 }); Ph.astre('terre', X(0), Y, rT, { rot: 1.2, jour: 60 }); Ph.astre('lune', X(384), Y, rL, { jour: 60 });
      const hs = v ? .95 : .88, c = un(t, T.champs); D.ligne([[x, Y + .1], [x, Y + hs - .3]], '#ffffff', .04, .7, { tirets: 1 }); Dy.orion(x, Y + hs, v ? .075 : .085, { rot: 0, al: ship }); const net = un(t, T.gagne + .1); Dc.vec(x, Y, -gT, 0, C.a, { al: c, w: .19 }); Dc.vec(x, Y, Math.max(.05, gL), 0, '#c79200', { al: c, w: Math.min(.19, .06 + gL * .3) }); D.ball_([x, Y], .13, '#ffffff', 1);
      const o = c * (1 - e); lab(_('champ de la Terre', 'Earth’s field'), x - (v ? 2.2 : 3.0), Y - (v ? .8 : .85), o, CG.OR, v ? .48 : .6); lab(_('champ de la Lune', 'Moon’s field'), x + (v ? 1.75 : 3.0), Y - (v ? 1.6 : .85), o, CG.JA, v ? .48 : .6);
      if (e > 0) {
        const [cx, cy, w, h] = v ? [0, -2.0, 11.0, 7.2] : [-.35, -1.62, 21.6, 5.05]; D.plaque(cx, cy, w, h, CG.BL, e, .25); const G = Dc.graphe({ x: X(192), y: v ? -2.05 : -1.6, w: 384 * k, h: v ? 4.9 : 3.1, xmin: 0, xmax: 384, ymin: 0, ymax: 12, xs: [0, 100, 200, 300], ys: [0, 5, 10], fx: String, fy: String, xt: '', yt: _('g (mN/kg)', 'g (mN/kg)'), ytx: v ? .15 : .22, size: v ? .38 : .46 }); G.axes(e); big(_('distance de la Terre (10³ km)', 'distance from the Earth (10³ km)'), X(v ? 215 : 76), G.Y(0) + (v ? -.88 : .42), v ? .38 : .44, e, '#59607a', 650);
        const fin = Math.min(d, 372); G.trace(CG.gT, C.a, t > T.egaux ? 384 : fin, e, { w: .12, de: 150 }); G.trace(CG.gL, '#c79200', t > T.egaux ? 379 : fin, e, { w: .12, de: 150 }); big(_('Terre', 'Earth'), X(v ? 252 : 232), G.Y(9.4), v ? .46 : .54, e, C.a); big(_('Lune', 'Moon'), X(v ? 325 : 343), G.Y(9.4), v ? .46 : .54, e * un(t, T.grandit + .2), '#a87b00'); const p = G.P(345.65, 3.333), z = un(t, T.egaux); D.ligne([[x, Y - .15], [x, G.Y(0)]], '#7d86a3', .04, e * .8, { tirets: 1 }); D.ring(...p, .30, z, C.F, .08);
        const pa = un(t, T.neuf - .3) * (1 - seg(t, b3 - .4, b3)), yp = Y - (v ? .72 : .62), xp = X(345.65); if (pa > 0) { for (let i = 0; i <= 10; i++) D.ligne([[X(384 * i / 10), Y - .16], [X(384 * i / 10), Y + .16]], '#ffffff', .05, pa); Dc.cote(X(0), yp, xp, yp, '', pa, { c: VC, w: .08 }); Dc.cote(xp, yp, X(384), yp, '', pa, { c: '#ffe08a', w: .08 }); lab(_('9 parts', '9 parts'), X(172), yp, pa, CG.VE, v ? .46 : .54); lab(_('1 part', '1 part'), v ? X(362) : X(365), yp - (v ? .0 : 0), v ? 0 : pa, CG.JA, .44); }
        lab('√81 = 9', X(v ? 70 : 90), G.Y(v ? 8 : 7), un(t, T.carre81) * (1 - seg(t, b3 - .4, b3)), CG.VE, v ? .5 : .64); const mk = un(t, T.point); if (mk > 0) { Dc.cote(X(0), yp, xp, yp, '', mk, { c: VC, w: .09 }); lab(_('346 000 km', '346,000 km'), X(172), yp, mk, CG.VE, v ? .5 : .6); } lab(_('la Lune gagne', 'the Moon wins'), v ? X(255) : X(300), v ? 5.35 : Y + 1.25, net, CG.JA, v ? .46 : .54);
      }
    },

    7(t) {
      const v = D.v, b1 = dbt(7, 1) + .5, b2 = dbt(7, 2), av = 1 - seg(t, b1 - .35, b1 + .05), ap = seg(t, b1 + .05, b1 + .45);
      if (av > 0) D.groupe(av, () => {
        const y = v ? -3.4 : -2.75, w = v ? 5.4 : 5.7, u = w * .88 / 21, s = seg(t, T.deuxcm - .7, T.deuxcm + .1), h = 2 * u * s; D.plaque(0, 0, 40, 30, '#e8eef6', 1, 0); Dc.sol(y - .03 * w, 'bois'); if (s > 0) { D.plaque(L(v ? 9 : 16, 0, cl(s * 2)), y - .03 * w + u, w * 1.35, 2 * u, '#b98a55', 1, .05); D.plaque(L(v ? 9 : 16, 0, cl(s * 2)), y - .03 * w + 1.8 * u, w * 1.35, .35 * u, '#d3a873', 1, .03); }
        const hh = 2 * u * cl(s * 2 - .15); Dy.gravimetre(0, y + hh, w, { s: (s > .9 ? _('4 312,480', '4,312.480') : _('4 312,486', '4,312.486')) + '|mGal' }); const m = un(t, T.deuxcm + .3), X = v ? 4.45 : 5.4; if (m > 0) { Dc.cote(X, y - .03 * w, X, y - .03 * w + 2 * u, '', m, { c: C.d, w: .09 }); lab('2 cm', X + (v ? .1 : 1.45), y - .03 * w + u + (v ? .85 : 0), m, CG.VE, v ? .54 : .66); lab(_('−0,006 mGal', '−0.006 mGal'), v ? 0 : 7.0, v ? 3.7 : 1.6, m, CG.OR, v ? .6 : .74); }
        big(_('fabriqué à Concord, en Ontario', 'made in Concord, Ontario'), v ? 0 : -7.6, v ? 4.8 : 1.6, v ? .46 : .46, un(t, T.gravimetre + 1.2), '#3a4056', 650);
      });
      if (ap > 0) D.groupe(ap, () => {
        const b = D.bords, y = v ? -.9 : -.75, h = y - b.b + .1, M = v ? [-2.75, 2.35, 1.15, .85] : [-5.6, 1.95, 1.45, .92], V = v ? [2.75, 1.55, 1.2, .55] : [5.6, 1.35, 1.45, .58], Yb = v ? 2.6 : 2.0, a = v ? 1.9 : 1.55, c = v ? 1.25 : 1.0, s1 = v ? 1.15 : 2.0, s2 = v ? .95 : 1.5, f = q => Yb + a * (1 + ((q - M[0]) / s1) ** 2) ** -1.5 - c * (1 + ((q - V[0]) / s2) ** 2) ** -1.5; Dc.ciel('jour', 1, { y }); Dy.sousSol(0, y, b.r - b.l + .4, h, { minerai: M, caverne: V });
        const x1 = b.l + (v ? .9 : 1.6), xm = v ? -.35 : -1.2, x2 = b.r - .7, X = t < b2 ? L(x1, xm, cl((t - b1 - .2) / (b2 - b1 - .6))) : L(xm, x2, cl((t - b2 - .1) / (SC[7].t1 - b2 - .8))), z = v ? .82 : .95, mv = t < b2 ? t < b2 - .4 : t < SC[7].t1 - .7; Dc.perso(X - .62 * z, y + .05, z, { qui: 4, pose: mv ? 'marche' : 'debout', p: (t * .8) % 1, haut: '#e8881c' }); Dy.gravimetre(X + .1, y + .1, v ? .62 : .72);
        const xl = b.l + (v ? .5 : .8); D.ligne([[xl, Yb], [b.r - .3, Yb]], '#59607a', .045, .8, { tirets: 1 }); D.ligne([[xl, Yb - (v ? 1.4 : 1.15)], [xl, Yb + (v ? 2.5 : 1.95)]], INK, .065, 1, { fleche: 1, tete: .26 }); big('g', xl + .4, Yb + (v ? 2.4 : 1.85), v ? .62 : .7, 1, C.a); D.ligne([[X, y + .75], [X, f(X) - .1]], '#7d86a3', .035, .7, { tirets: 1 }); const st = v ? .5 : .8, L0 = []; for (let q = xl + .3; q < X; q += .12) L0.push([q, f(q)]); L0.push([X, f(X)]); D.ligne(L0, C.a, .10, 1); for (let q = xl + .3; q < X; q += st) D.ball_([q, f(q)], v ? .09 : .11, C.a, 1); D.ball_([X, f(X)], v ? .16 : .19, C.a, 1);
        lab(_('minerai dense', 'dense ore'), M[0], y - M[1] - M[3] - (v ? .55 : .1), un(t, T.dense), CG.JA, v ? .46 : .54); lab(_('caverne', 'cavern'), V[0], y - V[1] - V[3] - (v ? .6 : .5), un(t, T.caverne), CG.BL, v ? .46 : .54); lab(_('g augmente', 'g goes up'), M[0] + (v ? .2 : 3.3), Yb + a + (v ? .6 : -.35), un(t, T.monte + .2), CG.OR, v ? .5 : .56); lab(_('g diminue', 'g goes down'), V[0] + (v ? .2 : 0), Yb + (v ? .75 : .7), un(t, T.baisse + .2), CG.OR, v ? .5 : .56);
      });
    },

    bilan(t) {
      const v = D.v, b1 = dbt('bilan', 1), g = seg(t, b1 - .3, b1 + .5), w = v ? 10.9 : 11.6, h = v ? 5.5 : 7.7; Dc.ciel('espace');
      Dc.vue(...(v ? [0, L(0, 2.9, g)] : [L(0, -5.95, g), 0]), w, h, 1, () => {
        CG.espace(w, h); const [x, y] = v ? [-2.55, 0] : [-2.7, 0], R = v ? 1.0 : 1.25, p = bump(t, T.vers - .1, T.vers + 1.0); CG.champ(x, y, R, [1.45, 2.0, 2.7, 3.5], 12, un(t, T.champ8 + .2), { garde: q => q[0] > -w / 2 + .2 && q[0] < (v ? .65 : 1.0) && Math.abs(q[1]) < h / 2 - .2, l: .75 + .25 * p }); Ph.astre('terre', x, y, R, { rot: 1.2, jour: 60 }); if (p > 0) D.ball_([x, y], .16, '#ffe08a', p);
        const a = un(t, T.eq8), X = v ? 3.0 : 3.35, Y = v ? .1 : .2; if (a > 0) { D.plaque(X, Y, v ? 4.3 : 4.5, v ? 2.3 : 2.7, CG.BL, a, .2); Dc.eq([K('g', C.a), ' = ', { f: ['G M', K('r²', C.d)] }], X, Y, v ? .82 : .95, a); }
      });
      if (g > 0) Dc.vue(...(v ? [0, -2.9] : [5.95, 0]), w, h, g, () => {
        CG.espace(w, h); const x0 = v ? -4.3 : -4.5, x1 = v ? 4.4 : 4.6, y = v ? .5 : .8, x = L(x0, x1, .9), a = un(t, T.vecteurs8), z = un(t, T.nulle); D.ligne([[x0, y], [x1, y]], '#8f9bd0', .05, 1, { tirets: 1 }); Ph.astre('terre', x0, y, v ? .72 : .8, { rot: 1.2, jour: 60 }); Ph.astre('lune', x1, y, v ? .28 : .32, { jour: 60 }); D.ball_([x, y], .13, '#ffffff', 1); Dc.vec(x, y, -1.25, 0, C.a, { al: a, k: a, w: .2 }); Dc.vec(x, y, 1.25, 0, '#c79200', { al: a, k: a, w: .2 }); D.ligne([[x, y - .3], [x, y - 1.15]], '#ffffff', .05, z); lab(_('somme nulle', 'the sum is zero'), x - (v ? .35 : .5), y - (v ? 1.45 : 1.6), z, CG.OR, v ? .5 : .6);
      });
    }
  };
}

const PLANCHES = {};
