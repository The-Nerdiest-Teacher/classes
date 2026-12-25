H.charge('poumons rein_coupe moelle maison coeur globule');
const OXR = '#d8472e', OXB = '#2c7fd8', OXG = '#157a45', OXM = '#8a4fe0', OXN = '#2b3550', OXC = '#6c7288';
/* saturation of haemoglobin, Hill equation. p in mm Hg, p50 moves with acid, heat and CO₂ */
const OXsat = (p, p50 = 26.6, n = 2.7) => Math.pow(Math.max(0, p), n) / (Math.pow(p50, n) + Math.pow(Math.max(0, p), n));
/* one molecule of oxygen: two red balls */
function OXo2(x, y, al = 1, z = 1, rot = 0) {
  if (al < .02) return; const c = Math.cos(rot) * .28 * z, s = Math.sin(rot) * .28 * z;
  D.bond([x - c, y - s], [x + c, y + s], 2, al, .13 * z);
  D.ball('O', x - c, y - s, .25 * z, al, ''); D.ball('O', x + c, y + s, .25 * z, al, '');
}
/* one molecule of carbon dioxide: O=C=O */
function OXco2(x, y, al = 1, z = 1, rot = 0) {
  if (al < .02) return; const c = Math.cos(rot) * .62 * z, s = Math.sin(rot) * .62 * z;
  D.bond([x - c, y - s], [x + c, y + s], 2, al, .14 * z);
  D.ball('O', x - c, y - s, .27 * z, al, ''); D.ball('O', x + c, y + s, .27 * z, al, ''); D.ball('C', x, y, .3 * z, al, '');
}
/* one molecule of carbon monoxide: grey carbon, red oxygen */
function OXco(x, y, al = 1, z = 1, rot = 0) {
  if (al < .02) return; const c = Math.cos(rot) * .28 * z, s = Math.sin(rot) * .28 * z;
  D.bond([x - c, y - s], [x + c, y + s], 2, al, .13 * z);
  D.ball('C', x - c, y - s, .26 * z, al, ''); D.ball('O', x + c, y + s, .25 * z, al, '');
}
/* haemoglobin: four subunits, one iron each. o = { n: seats with oxygen, co: seats taken by CO, fer } */
function OXhemo(x, y, s, al, o = {}) {
  if (al < .02) return;
  const n = o.n ?? 4, co = o.co ?? 0, P = [[-.54, .48], [.54, .48], [-.54, -.48], [.54, -.48]];
  P.forEach(([dx, dy], i) => {
    const X = x + dx * s, Y = y + dy * s;
    D.ball(i === 1 || i === 2 ? '#b8362c' : '#e0564a', X, Y, .5 * s, al, '');
    if (o.fer !== 0) D.ball('Fe', X - dx * .2 * s, Y - dy * .2 * s, .14 * s, al, '');
    if (i < co) OXco(X + dx * .82 * s, Y + dy * .5 * s, al, .52 * s, dy * dx > 0 ? .7 : -.7);
    else if (i < co + n) OXo2(X + dx * .82 * s, Y + dy * .5 * s, al, .52 * s, dy * dx > 0 ? .7 : -.7);
  });
}
/* a muscle; k = how hard it works */
function OXmuscle(x, y, s, al, k = 0) {
  if (al < .02) return;
  const c = H.col('#e58878', '#bb3426', cl(k)), P = [];
  for (let i = 0; i <= 44; i++) { const a = i / 44 * Math.PI * 2; P.push([x + Math.cos(a) * 1.3 * s * (1 + .16 * Math.cos(a * 2)), y + Math.sin(a) * (.6 - .1 * cl(k)) * s]); }
  D.ligne(P, c, .08, al, { ferme: 1, plein: 1 });
  for (let j = -1; j <= 1; j++) D.ligne([[x - 1.15 * s, y + j * .26 * s], [x + 1.15 * s, y + j * .26 * s]], H.col(c, '#ffffff', .4), .06 * s, al * .75);
}
/* a mountain with snow on top */
function OXmont(x, y, s, al) {
  if (al < .02) return;
  D.ligne([[x - 2.5 * s, y], [x - .7 * s, y + 1.7 * s], [x + .6 * s, y]], '#aab6cc', .06, al, { ferme: 1, plein: 1 });
  D.ligne([[x - .9 * s, y], [x + .75 * s, y + 2.3 * s], [x + 2.5 * s, y]], '#8d9cb8', .06, al, { ferme: 1, plein: 1 });
  D.ligne([[x + .25 * s, y + 1.55 * s], [x + .75 * s, y + 2.3 * s], [x + 1.3 * s, y + 1.55 * s], [x + .95 * s, y + 1.72 * s], [x + .6 * s, y + 1.5 * s]], '#f2f6ff', .05, al, { ferme: 1, plein: 1 });
}
/* the picture of the delivery, used by the "name the parts" exercise */
function OXsang(t, o = {}) {
  const a = o.al ?? 1;
  H.mod('poumons', -7.2, 2.2, .95, a);
  const P = [[-6.4, .4], [-3.6, -1.8], [.6, -2.7], [5.4, -2.0]];
  H.tube(P, 1.3, ['#c0352c', '#e4645a', '#f6b0a8'], a, { mat: 1, bout: 'butt', plat: 1 });
  H.globules(H.fil(P), 0, { n: 6, v: 0, r: .26, ecart: .3, al: a });
  D.pic('globule', -2.8, -1.95, 1.5, a, .3);
  D.ligne([[-2.4, -1.5], [.3, -.2]], '#9aa3b8', .07, a * .8, { tirets: [.22, .18] });
  H.rond(1.6, 1.4, 2.0, () => { OXhemo(1.6, 1.4, 1.25, a); }, a, '#fdeceb');
  D.ligne([[3.3, 2.1], [4.2, 2.45]], '#9aa3b8', .07, a * .8, { tirets: [.22, .18] });
  H.rond(5.2, 2.6, 1.0, () => { D.ring(5.2, 2.6, .74, a, '#c2571a', .12); D.ball('Fe', 5.2, 2.6, .46, a, ''); }, a, '#fff3e8');
  OXmuscle(7.3, -1.6, 1.15, a, .5);
}
const PLANCHES = { sang: H.planche(() => OXsang(0, { al: 1 })) };

function creerFilm({ at, SC, _, LG }) {
  const T = {
    un: at(0, 0, 'un'), he: at(0, 1, 'hemoglobine'), mi: at(0, 2, 'millions'),
    fe: at(1, 0, 'fer'), vi: at(1, 1, 'vite'), es: at(1, 2, 'esse'),
    qu: at(2, 0, 'quatre'), re: at(2, 1, 'repos'), de: at(2, 2, 'deux'),
    ch: at(3, 0, 'chaleur'), dr: at(3, 1, 'droite'), do: at(3, 2, 'donne'),
    so: at(4, 0, 'soixante'), ra: at(4, 1, 'reaction'), vt: at(4, 2, 'vingt'),
    ce: at(5, 0, 'cent'), f2: at(5, 1, 'fer2'), d4: at(5, 2, 'deux4'),
    q2: at(6, 0, 'quatre2'), ep: at(6, 1, 'epo'), se: at(6, 2, 'semaine'),
    bh: at('bilan', 0, 'hemo2'), bc: at('bilan', 1, 'charge'), bt: at('bilan', 2, 'travaille')
  };
  const pil = (s, x, y, al, o = {}) => D.pill(s, x, y, { al, size: .42, ...o });
  const PC = { bg: '#ffd9cf', fg: '#8c2614' }, PF = { bg: '#d6e4ff', fg: '#1b3f8f' }, PV = { bg: '#d5f2e1', fg: '#0a5a33' }, PM = { bg: '#e7ddff', fg: '#4b2a9e' }, PJ = { bg: '#ffe7bf', fg: '#7a4500' }, KO = { bg: '#ffd0ca', fg: '#96170f' }, PG = { bg: '#e7ebf4', fg: '#3a4664' };
  /* the saturation curve on a graph of the page */
  const courbe = (G, p50, c, al, o = {}) => G.trace(p => OXsat(p, p50) * 100, c, o.max ?? G.xmax, al, { w: o.w ?? .13, aire: o.aire, tirets: o.tirets });
  const grapheSat = (x, y, w, h, size) => D.graphe({ x, y, w, h, xmin: 0, xmax: 110, ymin: 0, ymax: 100, xs: [0, 20, 40, 60, 80, 100], ys: [25, 50, 75, 100], size, xt: D.v ? _('mm Hg', 'mm Hg') : _('pression d’oxygène', 'oxygen pressure'), yt: D.v ? '' : _('saturation (%)', 'saturation (%)') });

  return {
    0(t) {
      const v = D.v, a = app(t, SC[0].t0 + .1, .6), di = app(t, T.un - .4, 1.0), hm = app(t, T.he - .3, 1.0), mi = app(t, T.mi - .3, 1.0);
      const yt = v ? 4.6 : 2.6, P0 = [[v ? -5.8 : -12.2, yt], [v ? 5.8 : 12.2, yt]];
      H.tube(P0, v ? 1.6 : 2.0, ['#e0a098', '#f7cdc7', '#fdeeec'], a, { mat: 1, bout: 'butt', plat: 1 });
      const F = H.fil(P0); H.globules(F, t, { n: v ? 5 : 10, v: .045, r: v ? .26 : .32, ecart: v ? .3 : .38, al: a });
      for (let i = 0; i < 4; i++) { const k = ((t * .07 + i / 4) % 1), q = H.sur(F, k); OXo2(q[0], q[1] + (i % 2 ? .42 : -.42) * (v ? 1 : 1.1), a * di * Math.min(1, k * 8, (1 - k) * 8), v ? .42 : .5, i); }
      pil(_('à peine 1,5 % voyage dissous', 'barely 1.5 % travels dissolved'), v ? 0 : -6.4, v ? 3.0 : .8, di, { size: v ? .3 : .4, ...PF });
      pil(_('tout le reste est sur l’hémoglobine', 'all the rest is on haemoglobin'), v ? 0 : -6.4, v ? 1.8 : -.8, hm, { size: v ? .3 : .4, ...PC });
      const cx = v ? 0 : 4.6, cy = v ? -1.6 : -1.0, cr = v ? 2.0 : 2.1;
      if (mi > .02) {
        D.ligne([[v ? -1.4 : 1.2, v ? 3.6 : 1.6], [cx - cr * .7, cy + cr * .7]], '#9aa3b8', .07, a * mi * .8, { tirets: [.22, .18] });
        H.rond(cx, cy, cr, () => { for (let i = 0; i < 22; i++) { const g = i * 2.399, r = cr * .82 * Math.sqrt((i + .5) / 22); OXhemo(cx + Math.cos(g) * r, cy + Math.sin(g) * r, cr * .14, a * mi, { fer: 0 }); } }, a * mi, '#f8cfc9');
        pil(_('270 millions par globule', '270 million per red cell'), cx, cy - cr - (v ? .7 : .8), a * mi, { size: v ? .3 : .4, ...PC });
      }
    },
    1(t) {
      const v = D.v, a = app(t, SC[1].t0 + .1, .6), fe = app(t, T.fe - .4, 1.0), vi = app(t, T.vi - .3, 1.4), es = app(t, T.es - .3, 1.2);
      const hx = v ? 0 : -6.4, hy = v ? 3.2 : .6, hs = v ? 1.5 : 2.4;
      OXhemo(hx, hy, hs, a, { n: Math.round(cl(vi) * 4) });
      pil(_('quatre sous-unités', 'four subunits'), hx, hy + hs * 1.25 + (v ? .3 : .4), a * fe, { size: v ? .3 : .4, ...PC });
      pil(_('un fer au centre de chaque hème', 'an iron at the centre of each heme'), hx, hy - hs * 1.25 - (v ? .3 : .4), a * fe, { size: v ? .3 : .38, ...PJ });
      pil(_('le premier lentement, puis vite', 'the first one slowly, then fast'), hx, hy - hs * 1.25 - (v ? 1.15 : 1.3), a * app(t, T.vi - .1), { size: v ? .3 : .38, ...PV });
      const G = grapheSat(v ? .2 : 5.8, v ? -3.2 : -.2, v ? 9.0 : 9.8, v ? 2.8 : 5.6, v ? .3 : .36);
      G.axes(a * es); courbe(G, 26.6, OXR, a * es, { max: 110 * cl(es) });
      pil(_('la courbe en S', 'the S curve'), v ? 0 : 5.8, v ? -1.0 : 3.6, a * es, { size: v ? .3 : .4, ...PM });
    },
    2(t) {
      const v = D.v, a = app(t, SC[2].t0 + .1, .6), qu = app(t, T.qu - .5, 1.2), re = app(t, T.re - .3, 1.0), de = app(t, T.de - .3, 1.0);
      const G = grapheSat(v ? .2 : -2.4, v ? .6 : .2, v ? 9.2 : 12.0, v ? 5.0 : 5.4, v ? .3 : .36);
      G.axes(a); courbe(G, 26.6, OXR, a, { aire: 1 });
      const pt = (p, k, c) => { if (k < .02) return; const [X, Y] = G.P(p, OXsat(p) * 100), [, Y0] = G.P(p, 0); D.ligne([[X, Y0], [X, Y]], c, .07, k * .9, { tirets: [.2, .16] }); H.disque(X, Y, v ? .22 : .26, '#ffffff', k); H.disque(X, Y, v ? .16 : .2, c, k); };
      pt(100, a * qu, OXG); pt(40, a * re, OXB); pt(20, a * de, OXR);
      if (!v) H.mod('poumons', 7.8, 2.6, .72, a * qu);
      pil(_('poumons : 97 %', 'lungs: 97 %'), v ? 0 : 7.8, v ? -3.4 : .6, a * qu, { size: v ? .3 : .4, ...PV });
      pil(_('muscle au repos : 75 %', 'muscle at rest: 75 %'), v ? 0 : 7.8, v ? -4.4 : -.9, a * re, { size: v ? .3 : .4, ...PF });
      pil(_('muscle à l’effort : 32 %', 'working muscle: 32 %'), v ? 0 : 7.8, v ? -5.4 : -2.4, a * de, { size: v ? .3 : .4, ...PC });
    },
    3(t) {
      const v = D.v, a = app(t, SC[3].t0 + .1, .6), ch = app(t, T.ch - .4, 1.0), dr = app(t, T.dr - .3, 1.2), dn = app(t, T.do - .3, 1.0);
      const p50 = L(26.6, 36, cl(dr));
      const G = grapheSat(v ? .2 : -3.6, v ? 2.0 : .2, v ? 9.2 : 10.4, v ? 4.6 : 5.4, v ? .3 : .36);
      G.axes(a); courbe(G, 26.6, '#b7bfd0', a, { w: .1, tirets: dr > .1 ? [.26, .2] : 0 }); courbe(G, p50, OXR, a * Math.max(.15, dr));
      if (dn > .02) {
        const [X, Y1] = G.P(20, OXsat(20) * 100), [, Y2] = G.P(20, OXsat(20, p50) * 100), [, Y0] = G.P(20, 0);
        D.ligne([[X, Y0], [X, Y1]], OXN, .07, a * dn * .8, { tirets: [.2, .16] });
        H.disque(X, Y1, v ? .18 : .22, '#b7bfd0', a * dn); H.disque(X, Y2, v ? .2 : .24, '#ffffff', a * dn); H.disque(X, Y2, v ? .15 : .18, OXR, a * dn);
        D.arrow(X + (v ? .5 : .6), Y1, X + (v ? .5 : .6), Y2, a * dn, OXR, .1);
      }
      const mx = v ? -3.0 : 6.6, my = v ? -2.2 : 1.4;
      OXmuscle(mx, my, v ? .9 : 1.25, a * ch, cl(ch));
      H.chaleur(mx + (v ? 1.3 : 1.8), my + .5, 0, t, a * ch * .9, v ? .8 : 1);
      OXco2(mx - (v ? 1.5 : 2.1), my + .7 + .1 * Math.sin(t * 2), a * ch, v ? .5 : .6, .3);
      H.ion('H⁺', mx - (v ? 1.6 : 2.5), my - .8, a * ch, v ? .8 : .95);
      pil(_('acide, chaud, plein de CO₂', 'acid, warm, full of CO₂'), v ? 1.4 : 6.6, v ? -2.0 : -1.2, a * ch, { size: v ? .3 : .38, ...KO });
      pil(_('la courbe part à droite', 'the curve moves right'), v ? 0 : 6.6, v ? -3.9 : -2.5, a * dr, { size: v ? .3 : .4, ...PC });
      pil(_('plus d’oxygène livré', 'more oxygen delivered'), v ? 0 : 6.6, v ? -5.1 : -3.8, a * dn, { size: v ? .3 : .4, ...PV });
    },
    4(t) {
      const v = D.v, a = app(t, SC[4].t0 + .1, .6), so = app(t, T.so - .4, 1.0), ra = app(t, T.ra - .3, 1.0), vt = app(t, T.vt - .3, 1.0);
      const cx = v ? 0 : -6.2, cy = v ? 2.6 : .2, cs = v ? 4.8 : 5.8;
      D.pic('globule', cx, cy, cs, a, .2);
      OXco2(cx - cs * .36, cy + cs * .1, a * so, v ? .5 : .62, .2);
      D.arrow(cx - cs * .2, cy + cs * .06, cx - cs * .04, cy + cs * .02, a * ra, OXN, .09);
      pil(_('anhydrase carbonique', 'carbonic anhydrase'), cx, cy + cs * .3, a * ra, { size: v ? .28 : .34, ...PJ });
      H.ion('H⁺', cx + cs * .1, cy - cs * .12, a * ra, v ? .75 : .9);
      H.ion('HCO₃⁻', cx + cs * .3, cy + cs * .04, a * ra, v ? .75 : .9);
      if (vt > .02) { H.ion('Cl⁻', cx + cs * .52, cy - cs * .2, a * vt, v ? .7 : .85); D.arrow(cx + cs * .46, cy - cs * .16, cx + cs * .3, cy - cs * .1, a * vt, OXG, .08); }
      const bx = v ? 0 : 6.2, by = v ? -2.6 : .8, dy = v ? 1.3 : 1.7;
      [[_('70 % en bicarbonate', '70 % as bicarbonate'), PF, so], [_('20 % sur la globine', '20 % on the globin'), PC, vt], [_('7 à 10 % dissous', '7 to 10 % dissolved'), PG, vt]].forEach(([s, c, k], i) => pil(s, bx, by - i * dy, a * k, { size: v ? .3 : .4, ...c }));
    },
    5(t) {
      const v = D.v, a = app(t, SC[5].t0 + .1, .6), ce = app(t, T.ce - .4, 1.0), f2 = app(t, T.f2 - .3, 1.0), d4 = app(t, T.d4 - .3, 1.0);
      const A = v ? [0, 2.9] : [-6.0, 0], B = v ? [0, -2.9] : [6.0, 0], CW = v ? 10.6 : 10.4, CH = v ? 5.4 : 7.4;
      H.carte(A[0], A[1], CW, CH, a, '#f3f6fd', .4, 0); H.carte(B[0], B[1], CW, CH, a * app(t, T.d4 - 1.0), '#f3f6fd', .4, 0);
      pil(_('l’anémie : moins de sièges', 'anaemia: fewer seats'), A[0], A[1] + (v ? 2.0 : 2.9), a * ce, { size: v ? .3 : .4, ...PF });
      const PA = [[A[0] - CW * .42, A[1] + (v ? .7 : 1.0)], [A[0] + CW * .42, A[1] + (v ? .7 : 1.0)]];
      H.tube(PA, v ? 1.3 : 1.5, ['#e0a098', '#f7cdc7', '#fdeeec'], a * ce, { mat: 1, bout: 'butt', plat: 1 });
      H.globules(H.fil(PA), t, { n: 3, v: .05, r: v ? .24 : .3, ecart: v ? .22 : .26, al: a * ce });
      pil(_('sous 120 g/L, le sang livre moins', 'below 120 g/L, blood delivers less'), A[0], A[1] - (v ? .9 : 1.0), a * ce, { size: v ? .3 : .38, ...PG });
      pil(_('13 % des filles de 12 à 19 ans', '13 % of girls aged 12 to 19'), A[0], A[1] - (v ? 1.9 : 2.5), a * f2, { size: v ? .3 : .38, ...PJ });
      pil(_('le monoxyde : les sièges sont pris', 'carbon monoxide: the seats are taken'), B[0], B[1] + (v ? 2.0 : 2.9), a * d4, { size: v ? .3 : .38, ...KO });
      OXhemo(B[0] - (v ? 2.6 : 2.8), B[1] + (v ? .3 : .6), v ? .9 : 1.25, a * d4, { n: 1, co: 3 });
      pil(_('240 fois plus fort|que l’oxygène', '240 times stronger|than oxygen'), B[0] + (v ? 1.8 : 2.2), B[1] + (v ? .3 : .6), a * d4, { size: v ? .3 : .38, ...KO });
      if (!v) { H.mod('maison', B[0] - 2.8, B[1] - 2.4, .62, a * app(t, T.d4 + .8)); flammes(B[0] - 2.8, B[1] - 2.7, .5, t, a * app(t, T.d4 + .8)); }
      pil(_('ni odeur, ni couleur', 'no smell, no colour'), B[0] + (v ? 0 : 2.0), B[1] - (v ? 1.6 : 2.4), a * app(t, T.d4 + .8), { size: v ? .3 : .38, ...PG });
    },
    6(t) {
      const v = D.v, a = app(t, SC[6].t0 + .1, .6), q2 = app(t, T.q2 - .4, 1.0), ep = app(t, T.ep - .3, 1.0), se = app(t, T.se - .3, 1.0);
      const M = v ? [0, 3.9] : [-8.6, .4], R = v ? [0, 1.4] : [-1.6, 1.0], O = v ? [0, -2.4] : [6.4, 1.0];
      OXmont(M[0], M[1], v ? .8 : 1.15, a * q2);
      pil(_('2 500 m : saturation 92 %', '2 500 m: saturation 92 %'), M[0], M[1] - (v ? 1.1 : 1.0), a * q2, { size: v ? .3 : .4, ...PF });
      H.mod('rein_coupe', R[0], R[1], v ? .7 : 1.0, a * ep);
      pil(_('le rein libère l’EPO', 'the kidney releases EPO'), R[0], R[1] - (v ? 2.2 : 2.7), a * ep, { size: v ? .3 : .38, ...PM });
      if (ep > .05) { const F = H.fil(v ? [[1.5, .8], [2.5, -.8], [1.3, -2.1]] : [[R[0] + 1.2, R[1] + .2], [(R[0] + O[0]) / 2, R[1] + 1.6], [O[0] - 2.4, O[1] + .4]]); H.points(F, t, a * ep, OXM, { n: 5, r: .14, v: .35 }); }
      H.mod('moelle', O[0], O[1], v ? .5 : .75, a * se);
      pil(_('la moelle fabrique des globules', 'the marrow makes red cells'), O[0], O[1] - (v ? 1.5 : 1.4), a * se, { size: v ? .3 : .38, ...PC });
      pil(_('les premiers arrivent en une semaine', 'the first ones arrive within a week'), v ? 0 : 6.4, v ? -5.2 : -2.8, a * app(t, T.se + .6), { size: v ? .3 : .38, ...PV });
    },
    bilan(t) {
      const v = D.v, a = app(t, SC.bilan.t0 + .1, .6);
      const P = v ? [[0, 3.5], [0, -.3], [0, -4.0]] : [[-7.8, 0], [0, 0], [7.8, 0]];
      const CW = v ? 10.6 : 7.4, CH = v ? 3.2 : 7.4;
      P.forEach(([x, y], i) => H.carte(x, y, CW, CH, a * app(t, [SC.bilan.t0, T.bc, T.bt][i] - .6), '#f3f6fd', .4, 0));
      const [x0, y0] = P[0], k0 = app(t, SC.bilan.t0 + .2, 1.0);
      OXhemo(x0 - (v ? 3.3 : 0), y0 + (v ? .1 : 1.5), v ? .85 : 1.4, a * k0);
      pil(_('l’hémoglobine', 'haemoglobin'), x0 + (v ? 1.4 : 0), y0 + (v ? .8 : -.9), a * k0, { size: v ? .3 : .4, ...PC });
      pil(_('quatre sièges, quatre fers', 'four seats, four irons'), x0 + (v ? 1.4 : 0), y0 - (v ? .8 : 2.3), a * k0, { size: v ? .28 : .38, ...PJ });
      const [x1, y1] = P[1], k1 = a * app(t, T.bc - .4, 1.0);
      if (!v) { const G = D.graphe({ x: x1, y: y1 - .8, w: 5.6, h: 3.4, xmin: 0, xmax: 110, ymin: 0, ymax: 100, xs: [], ys: [], size: .32 }); G.axes(k1); courbe(G, 26.6, OXR, k1, { w: .14 }); }
      pil(_('charge aux poumons', 'loads at the lungs'), x1, y1 + (v ? .8 : 2.7), k1, { size: v ? .3 : .38, ...PV });
      pil(_('décharge dans les tissus', 'unloads in the tissues'), x1, y1 - (v ? .8 : 2.9), k1, { size: v ? .3 : .38, ...PF });
      const [x2, y2] = P[2], k2 = a * app(t, T.bt - .4, 1.0);
      OXmuscle(x2 - (v ? 3.3 : 0), y2 + (v ? .1 : 1.9), v ? .8 : 1.15, k2, 1);
      pil(_('acide, chaleur, CO₂', 'acid, heat, CO₂'), x2 + (v ? 1.6 : 0), y2 + (v ? .8 : -.4), k2, { size: v ? .3 : .38, ...KO });
      pil(_('la courbe part à droite', 'the curve moves right'), x2 + (v ? 1.6 : 0), y2 - (v ? .8 : 1.9), k2, { size: v ? .28 : .38, ...PC });
    }
  };
}
