H.charge('cerveau corps coeur foie_org neurone_m rec_ferme rec_ouvert recapture vesicule');
const SME = '#0fa39b', SCA_ = '#8a5200', SAL = '#2c49b8', SSE = '#a51d66', SGA = '#157a45', SGL = '#e07b1a';
const sh_ = (i, j = 0) => { const q = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return q - Math.floor(q); };
/* a messenger: a ball with a small bump, so two shapes can be told apart */
function mol(x, y, r, al, c, k = 0) { if (al < .02) return; if (k) for (let i = 0; i < 3; i++) { const b = -1.2 + i * 1.2; D.ball(c, x + r * .95 * Math.cos(b), y + r * .95 * Math.sin(b), r * .42, al, ''); } D.shade(x, y, r, al * .6); D.ball(c, x, y, r, al, ''); }
/* the cleft: terminal above, next neuron below, receptors on the lower membrane */
function fente(G, t, al, o = {}) {
  if (al < .02) return; const W = G.w / 2, trB = G.rec.map(x => [x - .95 * G.s, x + .95 * G.s]), trA = o.pompe > .02 ? [[G.rcp - .9 * G.s, G.rcp + .9 * G.s]] : [];
  H.carte(0, G.ya + 2.7, G.w, 5.4, al, '#ffe7c4'); H.carte(0, G.yb - 2.7, G.w, 5.4, al, '#e2eed2');
  D.membrane(-W + .5, W - .5, G.ya, { al, t, z: .5, trous: trA }); D.membrane(-W + .5, W - .5, G.yb, { al, t, z: .5, trous: trB, c: '#8fb35d' });
  G.rec.forEach((x, i) => { const ou = (o.ouv || [])[i] || 0; if (ou > .5) H.halo(x, G.yb + .4, 1.5 * G.s, '#ffd166', .7 * al); H.mod(ou > .5 ? 'rec_ouvert' : 'rec_ferme', x, G.yb, G.s, al); });
  if (o.pompe > .02) H.mod('recapture', G.rcp, G.ya, G.s, al * o.pompe, Math.PI);
}
/* the seat of receptor i */
const siege = (G, i) => [G.rec[i], G.yb + 1.78 * G.s];
/* a cup of coffee, a glass, a pill */
function tasse(x, y, s, al) { if (al < .02) return; const g = D.g, u = D.u * s; g.save(); g.globalAlpha = al; g.translate(D.X(x), D.Y(y)); g.fillStyle = '#5a6480'; g.beginPath(); g.ellipse(0, .92 * u, .95 * u, .16 * u, 0, 0, 7); g.fill(); g.lineWidth = .17 * u; g.strokeStyle = '#d8dce8'; g.beginPath(); g.arc(.78 * u, 0, .42 * u, -1.2, 1.2); g.stroke(); g.fillStyle = '#eef1f8'; D.rr(-.85 * u, -.82 * u, 1.7 * u, 1.75 * u, .3 * u); g.fill(); g.fillStyle = '#6b4322'; D.rr(-.72 * u, -.68 * u, 1.44 * u, .42 * u, .16 * u); g.fill(); g.restore(); for (let i = 0; i < 3; i++) { const k = (D.T * .5 + i / 3) % 1; H.disque(x + (i - 1) * .3 * s, y + (.9 + 1.5 * k) * s, .1 * s, '#c9d0e2', al * .5 * Math.min(1, k * 5, (1 - k) * 3)); } }
function verre(x, y, s, al, plein = .6) { if (al < .02) return; const g = D.g, u = D.u * s; g.save(); g.globalAlpha = al; g.translate(D.X(x), D.Y(y)); const P = (q) => { g.beginPath(); g.moveTo(-.62 * u, (-.95 + .15 * q) * u); g.lineTo(.62 * u, (-.95 + .15 * q) * u); g.lineTo(.42 * u, 1.0 * u); g.lineTo(-.42 * u, 1.0 * u); g.closePath(); }; g.fillStyle = 'rgba(190,205,235,.55)'; P(0); g.fill(); g.save(); P(0); g.clip(); g.fillStyle = '#e8b55a'; g.fillRect(-.7 * u, (1.0 - 1.9 * plein) * u, 1.4 * u, 2 * u); g.restore(); g.strokeStyle = '#9aa8c6'; g.lineWidth = .08 * u; P(0); g.stroke(); g.restore(); }
function pilule(x, y, s, al, rot = .5) { if (al < .02) return; const g = D.g, u = D.u * s; g.save(); g.globalAlpha = al; g.translate(D.X(x), D.Y(y)); g.rotate(-rot); g.fillStyle = '#e8ecf6'; D.rr(-1.0 * u, -.42 * u, 2.0 * u, .84 * u, .42 * u); g.fill(); g.save(); D.rr(-1.0 * u, -.42 * u, 2.0 * u, .84 * u, .42 * u); g.clip(); g.fillStyle = '#f0642c'; g.fillRect(-1.05 * u, -.45 * u, 1.05 * u, .9 * u); g.restore(); g.strokeStyle = '#aab4cc'; g.lineWidth = .06 * u; D.rr(-1.0 * u, -.42 * u, 2.0 * u, .84 * u, .42 * u); g.stroke(); g.restore(); }
/* a gauge with a name under it */
function jauge(x, y, h, v, al, nom, c, plat) { if (al < .02) return; H.niveau(x, y, plat ? h : h * .3, plat ? h * .09 : h, cl(v), al, { c, zone: [0, 0] }); if (nom) D.pill(nom, x, y - (plat ? .85 : h / 2 + .4), { al, size: D.v ? .34 : .4 }); }

function creerFilm({ at, SC, _, LG }) {
  const T = {
    ca: at(0, 0, 'cafe'), do: at(0, 0, 'dormir'), al: at(0, 1, 'alcool'), me: at(0, 1, 'medicament'), sy: at(0, 2, 'synapse'), ne: at(0, 2, 'neurones'),
    co: at(1, 0, 'colle'), ou: at(1, 0, 'ouvre'), fo: at(1, 1, 'forme'), im: at(1, 1, 'imite'), bl: at(1, 2, 'bloque'), ag: at(1, 2, 'agir'),
    ad: at(2, 0, 'adeno'), so: at(2, 0, 'somnolent'), f2: at(2, 1, 'forme'), o2: at(2, 1, 'ouvrir'), pa: at(2, 2, 'part'), rv: at(2, 2, 'revient'),
    ga: at(3, 0, 'gaba'), gl: at(3, 0, 'glutamate'), le: at(3, 1, 'lentement'), ju: at(3, 1, 'jugement'), dp: at(3, 2, 'depresseur'), ce: at(3, 2, 'cerveau'),
    po: at(4, 0, 'pompe'), dt: at(4, 0, 'depart'), b4: at(4, 1, 'bloque'), fe: at(4, 1, 'fente'), se: at(4, 2, 'semaines'), aj: at(4, 2, 'ajuste'),
    ft: at(5, 0, 'fort'), re: at(5, 0, 'retire'), b5: at(5, 1, 'bloque'), aj5: at(5, 1, 'ajoute'), eq: at(5, 1, 'equilibre'), ef: at(5, 2, 'effet'), sv: at(5, 2, 'sevrage'),
    ds: at(6, 0, 'dose'), ma: at(6, 0, 'masse'), mg: at(6, 1, 'mg'), gd: at(6, 1, 'garde'), ad6: at(6, 2, 'additionnent'), it: at(6, 2, 'interactions'),
    b1: at('bilan', 0, 'imiter'), b2: at('bilan', 0, 'bloquer'), b3: at('bilan', 0, 'pompe'), b6: at('bilan', 1, 'recepteurs'), b7: at('bilan', 1, 'tolerance'), b8: at('bilan', 2, 'molecule'), b9: at('bilan', 2, 'histoire')
  };
  const pil = (s, x, y, al, o = {}) => D.pill(s, x, y, { al, size: .42, ...o });
  const PM = { bg: '#cdeee6', fg: '#07554c' }, PJ = { bg: '#ffe7bf', fg: '#7a4500' }, PA_ = { bg: '#dbe3ff', fg: '#22409e' }, PS = { bg: '#fbd6e3', fg: '#8a1a46' }, PG = { bg: '#cdf0df', fg: '#0d5a35' }, OK = { bg: '#d5f2e1', fg: '#0a5a33' }, KO = { bg: '#ffd0ca', fg: '#96170f' }, NO = { bg: INK, fg: '#fff' };
  const GEO = () => D.v ? { w: 10.4, ya: 3.3, yb: -1.1, s: .52, rec: [-3.0, 0, 3.0], rcp: 3.6 } : { w: 21.0, ya: 2.3, yb: -1.7, s: .64, rec: [-6.6, -2.2, 2.2, 6.6], rcp: 9.4 };
  /* a molecule that flies from p to q as k goes from 0 to 1 */
  const vol = (p, q, k) => [L(p[0], q[0], ez(k)), L(p[1], q[1], ez(k)) + 1.2 * Math.sin(Math.PI * cl(k)) * (q[1] < p[1] ? 0 : -1)];

  return {
    0(t) {
      const v = D.v, zk0 = app(t, T.sy - .6, 1.2), a = app(t, .15, .6) * (v ? 1 - zk0 : 1), bx = v ? 0 : -8.0, by = v ? 3.9 : .4, bs = v ? 1.5 : 1.9, z = v ? .9 : 1.1;
      H.halo(bx, by, 3.4 * bs, '#ffd2c0', .45 * a); H.mod('cerveau', bx, by, bs, a);
      const P = v ? [[-3.4, -.3], [0, -.3], [3.4, -.3]] : [[-2.2, 1.6], [.8, 1.6], [3.8, 1.6]], K = [T.ca, T.al, T.me], N = [_('café', 'coffee'), _('alcool', 'alcohol'), _('médicament', 'medicine')];
      tasse(P[0][0], P[0][1], z, a * app(t, T.ca - .5)); verre(P[1][0], P[1][1], z, a * app(t, T.al - .5), .6); pilule(P[2][0], P[2][1], z, a * app(t, T.me - .5));
      P.forEach(([x, y], i) => pil(N[i], x, y - (v ? 1.5 : 1.8), a * app(t, K[i] - .2), { ...[PJ, PA_, PS][i], size: v ? .38 : .44 }));
      pil(_('réveillé', 'awake'), P[0][0], P[0][1] + (v ? 1.6 : 1.9), a * fen(t, T.ca + .4, T.do - .3), { ...OK, size: v ? .36 : .42 }); pil(_('pas de sommeil', 'no sleep'), P[0][0], P[0][1] + (v ? 1.6 : 1.9), a * app(t, T.do - .2) * (1 - app(t, T.al - .6)), { ...KO, size: v ? .36 : .42 });
      pil(_('gestes ralentis', 'slower movements'), P[1][0], P[1][1] + (v ? 1.6 : 1.9), a * fen(t, T.al + .5, T.me - .4), { ...KO, size: v ? .36 : .42 }); pil(_('des semaines', 'weeks'), P[2][0], P[2][1] + (v ? 1.6 : 1.9), a * app(t, T.me + .4) * (1 - app(t, T.sy - .5)), { ...PS, size: v ? .36 : .42 });
      const zk = zk0, zx = v ? 0 : 8.7, zy = v ? .4 : 0, zr = v ? 3.6 : 3.2;
      if (zk > .02) { H.rond(zx, zy, zr, () => { const yA = zy + zr * .42, yB = zy - zr * .40; H.carte(zx, yA + zr * .62, zr * 2.2, zr * 1.1, zk, '#ffe7c4', .2, 0); H.carte(zx, yB - zr * .62, zr * 2.2, zr * 1.1, zk, '#e2eed2', .2, 0); D.membrane(zx - zr * .95, zx + zr * .95, yA, { al: zk, t, z: .36 }); D.membrane(zx - zr * .95, zx + zr * .95, yB, { al: zk, t, z: .36, c: '#8fb35d' }); for (let i = 0; i < 7; i++) { const k = (t * .4 + i / 7) % 1; mol(zx + (sh_(i) - .9) * zr * 1.2 + .5 * Math.sin(t + i), L(yA - .45, yB + .5, k), .17, zk * Math.min(1, k * 6, (1 - k) * 4), SME); } }, zk, '#f6f9ff'); D.ring(zx, zy, zr, zk, '#c3cbe0', .09); pil(_('la synapse', 'the synapse'), zx, zy - zr - (v ? .55 : .4), app(t, T.sy - .1), { ...PM, size: v ? .4 : .46 }); }
    },
    1(t) {
      const v = D.v, a = app(t, SC[1].t0 + .1, .6), G = GEO(), s = G.s, k0 = ez(cl((t - T.co + .9) / 1.2)), k1 = ez(cl((t - T.im + .9) / 1.2)), k2 = ez(cl((t - T.bl + .9) / 1.2)), ouv = [app(t, T.ou - .2), app(t, T.im - .1), 0], reb = cl((t - T.ag + .8) / 1.6);
      fente(G, t, a, { ouv });
      const haut = x => [x, G.ya - 1.1];
      mol(...vol(haut(G.rec[0] - 1.4), siege(G, 0), k0), v ? .3 : .34, a, SME, 0);
      if (G.rec.length > 3) mol(...vol(haut(G.rec[3] - .4), siege(G, 3), ez(cl((t - T.co + .6) / 1.4))), v ? .3 : .34, a * (G.rec.length > 3 ? 1 : 0), SME, 0);
      mol(...vol(haut(G.rec[1] + 1.4), siege(G, 1), k1), v ? .3 : .34, a * app(t, T.fo - 1.0), SGA, 1);
      mol(...vol(haut(G.rec[2] + 1.2), siege(G, 2), k2), v ? .3 : .34, a * app(t, T.bl - 1.0), SCA_, 1);
      { const d = siege(G, 2), q = ez(cl(reb * 2)), b = [d[0] - (v ? 1.5 : 1.9), d[1] + (v ? 1.9 : 2.2)]; mol(L(b[0], d[0] - .75 * s, Math.min(q, .6) / .6 * (reb < .5 ? 1 : 1)) + (reb > .5 ? (reb - .5) * (v ? 2.6 : 3.4) : 0), L(b[1], d[1] + .1, Math.min(1, reb * 2.2)) + (reb > .5 ? (reb - .5) * 2.4 : 0), v ? .3 : .34, a * app(t, T.ag - .9) * (1 - cl((reb - .85) * 5)), SME, 0); }
      for (let i of [0, 1]) { const on = ouv[i], p = siege(G, i); for (let j = 0; j < 5; j++) { const q = (t * .9 + j / 5) % 1; H.ion('Na⁺', p[0] + (sh_(j) - .5) * 1.1 * s, L(p[1] + .2, G.yb - 2.3, q), a * on * Math.min(1, q * 6, (1 - q) * 4), v ? .7 : .85); } }
      const n0 = siege(G, 0), n1 = siege(G, 1), n2 = siege(G, 2);
      D.nom(_('neurotransmetteur', 'neurotransmitter'), v ? -2.4 : -8.2, v ? 5.2 : 3.6, [n0[0], n0[1] + .5], { al: app(t, T.co - .3) * (1 - app(t, T.fo - .4)), size: v ? .38 : .44, ...PM });
      pil(_('ouvert', 'open'), n0[0], G.yb - (v ? 2.6 : 2.9), app(t, T.ou - .1) * (1 - app(t, T.bl - .3)), { ...OK, size: v ? .36 : .42 });
      pil(_('imite le messager', 'imitates the messenger'), v ? -.4 : n1[0], v ? 5.2 : 3.6, app(t, T.im - .1) * (1 - app(t, T.bl - .5)), { ...PG, size: v ? .36 : .42 });
      pil(_('bloque la place', 'blocks the seat'), v ? 2.6 : n2[0] + (v ? 0 : 1.2), v ? 5.2 : 3.6, app(t, T.bl - .1), { ...KO, size: v ? .36 : .42 });
      pil(_('fermé', 'closed'), n2[0], G.yb - (v ? 2.6 : 2.9), app(t, T.bl + .3), { ...KO, size: v ? .36 : .42 });
    },
    2(t) {
      const v = D.v, a = app(t, SC[2].t0 + .1, .6), G = GEO(), s = G.s, ad = cl((t - T.ad + .8) / 3.2), caf = app(t, T.o2 - 1.2, 1.4), part = app(t, T.pa - .2, 1.8), fin = app(t, T.rv - .4, 1.2);
      const pris = i => (caf > .35 && part < .55) ? 1 : (ad > .25 + i * .12 ? 1 : 0), ouvre = i => (caf > .35 && part < .55) ? 0 : (ad > .25 + i * .12 || fin > .3 ? app(t, T.ad + .4 + i * .3) : 0);
      fente(G, t, a, { ouv: G.rec.map((_x, i) => ouvre(i)) });
      G.rec.forEach((x, i) => { const p = siege(G, i), c = (caf > .35 && part < .55), k = ez(cl((t - (c ? T.o2 : T.ad) + 1.0 - i * .22) / 1.1)); mol(p[0], p[1], v ? .3 : .34, a * (c ? caf * (1 - part) : Math.max(ouvre(i), fin)), c ? SCA_ : SME, c ? 1 : 0); });
      /* adenosine keeps piling up over the day */
      const nA = Math.round(2 + 10 * ad); for (let i = 0; i < nA; i++) { const x = (sh_(i) - .5) * (G.w - 2.6), y = L(G.ya - 1.0, G.yb + 1.9, sh_(i, 1)) + .18 * Math.sin(t * .8 + i * 2.1); mol(x + .2 * Math.sin(t * .6 + i), y, v ? .26 : .3, a * cl(ad * 14 - i) * (1 - .55 * fin), SME, 0); }
      for (let i = 0; i < 6; i++) { const q = (t * .35 + i / 6) % 1; mol((sh_(i, 3) - .5) * (G.w - 3), L(G.ya - .9, G.yb + 2.0, q), v ? .24 : .28, a * caf * (1 - part) * Math.min(1, q * 6, (1 - q) * 4) * .8, SCA_, 1); }
      const jx = v ? 0 : -9.9, jy = v ? -4.6 : -1.0, jh = v ? 7.2 : 4.2, som = ad * (1 - .85 * caf * (1 - part)) * (1 + .25 * fin);
      jauge(jx, jy, jh, som, a * app(t, T.ad - .6), _('envie de dormir', 'how sleepy'), '#8a4fe0', v);
      pil(_('adénosine', 'adenosine'), v ? 0 : -5.2, v ? 5.2 : 3.5, app(t, T.ad - .3) * (1 - app(t, T.f2 - .4)), { ...PM, size: v ? .38 : .44 });
      pil(_('caféine', 'caffeine'), v ? 0 : 5.2, v ? 5.2 : 3.5, app(t, T.f2 - .2) * (1 - part), { ...PJ, size: v ? .4 : .46 });
      pil(_('même forme, canal fermé', 'same shape, channel closed'), v ? 0 : 5.2, v ? -3.4 : 2.3, fen(t, T.o2 - .1, T.pa - .4), { ...KO, size: v ? .34 : .42 });
      pil(_('la caféine s’en va', 'the caffeine leaves'), v ? 0 : 5.2, v ? -3.4 : 2.3, fen(t, T.pa + .2, T.rv - .1), { ...PJ, size: v ? .34 : .42 });
      pil(_('la fatigue revient', 'the tiredness is back'), v ? 0 : 5.2, v ? -3.4 : 2.3, app(t, T.rv + .4), { ...KO, size: v ? .36 : .44 });
    },
    3(t) {
      const v = D.v, a = app(t, SC[3].t0 + .1, .6), R = v ? [[-2.6, 3.5], [2.6, 3.5]] : [[-8.4, 1.9], [-3.2, 1.9]], r = v ? 1.05 : 1.25, g_ = app(t, T.ga - .5, 1.2), gl = app(t, T.gl - .4, 1.2), ral = app(t, T.le - .6, 1.8), bas = app(t, T.dp - .6, 1.4);
      /* the GABA receptor, helped by alcohol */
      R.forEach(([x, y], i) => { const on = i ? gl : g_, c = i ? SGL : SGA, boost = i ? 1 - .75 * ral : 1 + .6 * ral; H.halo(x, y, r * 2.1, i ? '#ffd0a6' : '#bdf0d4', .8 * on * a * (i ? 1 - .5 * ral : ral)); H.disque(x, y, r, '#ffffff', a * on); D.ring(x, y, r, a * on, i ? '#c9742a' : '#1f7a58', .1); H.mod(i ? 'rec_ouvert' : 'rec_ouvert', x, y - r * .55, r * .5, a * on); for (let j = 0; j < 6; j++) { const q = (t * (i ? .5 * boost : .55 * boost) + j / 6) % 1; (i ? H.ion('Na⁺', x + (sh_(j) - .5) * r, L(y + r * .9, y - r * 1.5, q), a * on * Math.min(1, q * 5, (1 - q) * 4) * (1 - .8 * ral), v ? .62 : .72) : H.ion('Cl⁻', x + (sh_(j) - .5) * r, L(y + r * .9, y - r * 1.5, q), a * on * Math.min(1, q * 5, (1 - q) * 4), v ? .62 : .72)); } });
      for (let i = 0; i < 9; i++) { const q = (t * .4 + i / 9) % 1, [x, y] = R[i % 2]; mol(x + (sh_(i) - .5) * r * 2.4, y + r * 1.4 + 1.3 * (1 - q), v ? .2 : .24, a * app(t, T.ga - .2) * Math.min(1, q * 6, (1 - q) * 3) * .9, SAL, 0); }
      pil(_('GABA : le frein', 'GABA: the brake'), R[0][0], R[0][1] - r - (v ? .75 : .8), g_ * a, { ...PG, size: v ? .36 : .42 }); pil(_('glutamate : l’accélérateur', 'glutamate: the accelerator'), R[1][0] + (v ? 0 : .6), R[1][1] - r - (v ? .75 : .8), gl * a, { ...PJ, size: v ? .32 : .4 });
      pil(_('alcool', 'alcohol'), v ? 0 : -5.8, v ? 5.4 : 3.5, app(t, T.ga - .3) * a, { ...PA_, size: v ? .42 : .48 });
      /* the message slows down along a nerve */
      const nx = v ? [-4.6, 4.6] : [1.6, 11.2], ny = v ? .5 : 1.4, F = H.fil([[nx[0], ny], [(nx[0] + nx[1]) / 2, ny + .5], [nx[1], ny]]); H.tube([[nx[0], ny], [(nx[0] + nx[1]) / 2, ny + .5], [nx[1], ny]], v ? .5 : .62, H.NERF, a * app(t, T.le - 1.0), { mat: 1 });
      H.points(F, t, a * app(t, T.le - .9), '#e2453c', { n: 5, v: .45 * (1 - .75 * ral), r: v ? .15 : .18 });
      pil(ral > .5 ? _('message ralenti', 'message slowed') : _('message normal', 'normal message'), (nx[0] + nx[1]) / 2, ny - (v ? 1.0 : 1.1), a * app(t, T.le - .8), { ...(ral > .5 ? KO : OK), size: v ? .36 : .42 });
      [_('équilibre', 'balance'), _('parole', 'speech'), _('jugement', 'judgment')].forEach((n, i) => pil(n, v ? -3.0 + i * 3.0 : 2.6 + i * 3.4, v ? -1.4 : 3.6, app(t, T.ju - 1.1 + i * .45) * a, { ...KO, size: v ? .36 : .44 }));
      /* the body: a depressant, and the organs */
      const bx = v ? -3.2 : 4.6, by = v ? -3.9 : -2.3, bs = v ? .38 : .30, ob = app(t, T.ce - 1.0, 1.4);
      if (bas > .02) { perso_: { H.mod('corps', bx, by, bs, a * bas); } H.mod('cerveau', bx, by + 5.2 * bs, bs * .62, a * ob); H.mod('coeur', bx + 1.0 * bs, by + 1.9 * bs, bs * .55, a * ob); H.mod('foie_org', bx - .2 * bs, by + .3 * bs, bs * .7, a * ob); H.halo(bx, by + 2.4 * bs, 3.4 * bs, '#ff8f7a', .6 * ob * a); }
      pil(_('dépresseur du système nerveux', 'depressant of the nervous system'), v ? .9 : -5.6, v ? -4.2 : -2.6, bas * a * (1 - app(t, T.ce - 1.0)), { ...PA_, size: v ? .34 : .42 });
      pil(_('foie, cœur, cerveau', 'liver, heart, brain'), v ? .9 : -5.6, v ? -5.4 : -3.6, ob * a, { ...KO, size: v ? .34 : .42 });
    },
    4(t) {
      const v = D.v, a = app(t, SC[4].t0 + .1, .6), G = GEO(), s = G.s, lib = app(t, SC[4].t0 + .4, 1.0), asp = app(t, T.po - .4, 1.2) * (1 - app(t, T.b4 - .2, .8)), blo = app(t, T.b4 - .3, 1.0), res = app(t, T.fe - .4, 1.6);
      fente(G, t, a, { pompe: app(t, T.po - .8, 1.0), ouv: G.rec.map((_x, i) => app(t, T.po - 1.4 + i * .1) * (1 - .0)) });
      const P = [G.rcp, G.ya - 1.2];
      for (let i = 0; i < 12; i++) { const k = ((t * .3 + i * .618) % 1), x0 = (sh_(i) - .5) * (G.w - 3.4), y0 = L(G.yb + 1.3, G.ya - 1.0, sh_(i, 1)); const pris = (i % 3 === 0) && asp > .4 && blo < .3, p = pris ? vol([x0, y0], P, k) : [x0 + .3 * Math.sin(t * .7 + i * 2), y0 + .22 * Math.cos(t * .9 + i)]; mol(p[0], p[1], v ? .26 : .3, a * lib * (pris ? 1 - cl((k - .8) * 5) : 1) * (1 + .0), SSE, 0); }
      const nR = Math.round(8 * res); for (let i = 0; i < nR; i++) mol((sh_(i, 7) - .5) * (G.w - 3.0), L(G.yb + 1.2, G.ya - 1.1, sh_(i, 8)) + .2 * Math.sin(t + i), v ? .26 : .3, a * res * cl(res * 9 - i), SSE, 0);
      if (blo > .02) { mol(G.rcp, G.ya - .35, v ? .32 : .38, a * blo, '#5a6480', 1); pil(_('pompe bloquée', 'pump blocked'), v ? G.rcp - 1.0 : G.rcp, v ? G.ya + 1.5 : G.ya + 1.6, blo * a, { ...KO, size: v ? .34 : .42 }); }
      pil(_('sérotonine', 'serotonin'), v ? -3.1 : -8.6, v ? 5.4 : 3.6, lib * a * (1 - app(t, T.se - .5)), { ...PS, size: v ? .4 : .46 });
      pil(_('pompe de recapture', 'reuptake pump'), v ? 1.2 : G.rcp - (v ? 0 : 3.6), v ? 5.4 : 3.6, app(t, T.po - .3) * a * (1 - blo), { ...PM, size: v ? .34 : .42 });
      /* hours against weeks */
      const gy = v ? -3.9 : -3.5, gw = v ? 9.6 : 15.4, k2 = app(t, T.se - .6, 2.4);
      if (app(t, T.se - 1.2) > .02) { const al = app(t, T.se - 1.2), hh = v ? 2.5 : 1.4, x0 = -gw / 2 + (v ? .7 : .8), y1 = gy + hh / 4, y2 = gy - hh / 4, c1 = v ? 1.1 : 1.3, c2 = v ? 4.4 : 5.6; H.carte(0, gy, gw, hh, al, '#f6f9ff'); D.arrow(x0, y1, x0 + c1, y1, al * app(t, T.se - .8), SSE, .11); D.big(v ? _('bloquée en quelques heures', 'blocked within hours') : _('la pompe est bloquée en quelques heures', 'the pump is blocked within hours'), x0 + c1 + .35, y1, v ? .3 : .36, al * app(t, T.se - .8), { al: 'left', c: '#8a1a46', w: 650 }); D.arrow(x0, y2, x0 + .3 + c2 * k2, y2, al * app(t, T.se - .2), '#1f9d63', .11); D.big(v ? _('l’humeur change en semaines', 'mood changes in weeks') : _('l’humeur change après des semaines', 'mood changes after weeks'), x0 + c2 + .65, y2, v ? .3 : .36, al * app(t, T.se - .1), { al: 'left', c: '#0a5a33', w: 650 }); }
      pil(_('le cerveau s’ajuste', 'the brain adjusts'), v ? -3.1 : -8.6, v ? 5.4 : 3.6, app(t, T.aj - .2) * a, { ...PG, size: v ? .36 : .42 });
    },
    5(t) {
      const v = D.v, a = app(t, SC[5].t0 + .1, .6), W = v ? 10.9 : 7.4, h = v ? 3.5 : 8.0, P = v ? [[0, 3.8], [0, .1], [0, -3.7]] : [[-7.9, 0], [0, 0], [7.9, 0]], M = [T.ft, T.b5, T.ef], al = i => a * L(.3, 1, app(t, M[i] - .7));
      P.forEach(([x, y], i) => H.carte(x, y, W, h, al(i), ['#fff1ee', '#eef3ff', '#f6f3ff'][i]));
      /* too much signal: the neuron removes receptors */
      { const [x, y] = P[0], A = al(0), k = app(t, T.re - .4, 1.8), yb = v ? y - 1.0 : y - 2.2, n = 6, X = i => x - (v ? 3.6 : 2.4) + i * (v ? 1.45 : .96); D.membrane(x - (v ? 4.4 : 2.9), x + (v ? 4.4 : 2.9), yb, { al: A, t, z: .42, c: '#8fb35d', trous: Array.from({ length: n }, (_q, i) => [X(i) - .42, X(i) + .42]) }); for (let i = 0; i < n; i++) { const go = i >= 3 ? k : 0; H.mod('rec_ouvert', X(i), yb, v ? .42 : .38, A * (1 - go)); if (i < 3 || k < .9) mol(X(i), yb + (v ? .75 : .68), v ? .22 : .2, A * (1 - go), SME, 0); } for (let i = 0; i < 9; i++) { const q = (t * .5 + i / 9) % 1; mol(x + (sh_(i) - .5) * (v ? 8.2 : 5.4), L(yb + (v ? 2.4 : 2.6), yb + .8, q), v ? .22 : .2, A * Math.min(1, q * 6, (1 - q) * 4), SME, 0); } pil(_('signal trop fort', 'signal too strong'), x, v ? y + 1.45 : y + 3.5, A, { ...KO, size: v ? .36 : .44 }); pil(_('moins de récepteurs', 'fewer receptors'), x, v ? y - 1.45 : y - 3.5, app(t, T.re - .1) * A, { ...PA_, size: v ? .36 : .44 }); }
      /* blocked signal: the neuron adds receptors */
      { const [x, y] = P[1], A = al(1), k = app(t, T.aj5 - .4, 1.8), yb = v ? y - 1.0 : y - 2.2, n = 6, X = i => x - (v ? 3.6 : 2.4) + i * (v ? 1.45 : .96); D.membrane(x - (v ? 4.4 : 2.9), x + (v ? 4.4 : 2.9), yb, { al: A, t, z: .42, c: '#8fb35d', trous: Array.from({ length: n }, (_q, i) => [X(i) - .42, X(i) + .42]) }); for (let i = 0; i < n; i++) { const neuf = i >= 3 ? k : 1; H.mod('rec_ferme', X(i), yb, (v ? .42 : .38) * (i >= 3 ? L(.4, 1, k) : 1), A * neuf); mol(X(i), yb + (v ? .78 : .7), v ? .22 : .2, A * neuf * app(t, T.b5 - .4), SCA_, 1); } pil(_('signal bloqué', 'signal blocked'), x, v ? y + 1.45 : y + 3.5, A, { ...PJ, size: v ? .36 : .44 }); pil(_('plus de récepteurs', 'more receptors'), x, v ? y - 1.45 : y - 3.5, app(t, T.aj5 - .1) * A, { ...PG, size: v ? .36 : .44 }); }
      /* same dose, less effect, then withdrawal */
      { const [x, y] = P[2], A = al(2), e1 = app(t, T.ef - 1.1, 1.0), e2 = app(t, T.ef - .2, 1.4), sv = app(t, T.sv - .3, 1.4), bw = v ? 3.2 : 2.2, by = v ? y - .9 : y - 2.4; const bar = (X, hh, c, aa) => { H.carte(X, by + hh / 2, bw, Math.max(.06, hh), aa, c, .12, 0); }; H.carte(x, by - .04, (v ? 8.6 : 5.6), .07, A, '#8a93ab', .03, 0); bar(x - (v ? 2.1 : 1.4), (v ? 1.9 : 3.6) * e1, '#1f9d63', A * e1); bar(x + (v ? 2.1 : 1.4), (v ? .75 : 1.4) * e2, '#f2b233', A * e2); D.big(_('au début', 'at the start'), x - (v ? 2.1 : 1.4), by - (v ? .45 : .5), v ? .32 : .36, A * e1, { c: '#4b5570', w: 600 }); D.big(_('un mois plus tard', 'a month later'), x + (v ? 2.1 : 1.4), by - (v ? .45 : .5), v ? .32 : .36, A * e2, { c: '#4b5570', w: 600 }); pil(_('même dose, moins d’effet', 'same dose, less effect'), x, v ? y + 1.45 : y + 3.5, A * e2 * (v ? 1 - sv : 1), { ...PA_, size: v ? .36 : .44 }); pil(_('sevrage', 'withdrawal'), x, v ? y + 1.45 : y - 3.5, sv * A, { ...KO, size: v ? .38 : .46 }); if (sv > .02) for (let i = 0; i < 7; i++) { const q = (t * .7 + i / 7) % 1; mol(x + (sh_(i, 5) - .5) * (v ? 7.6 : 5.0), L(by + .4, by + (v ? 2.2 : 3.4), q), v ? .22 : .2, A * sv * Math.min(1, q * 5, (1 - q) * 4), SME, 0); } }
    },
    6(t) {
      const v = D.v, a = app(t, SC[6].t0 + .1, .6), W = v ? 10.9 : 7.4, h = v ? 3.5 : 8.0, P = v ? [[0, 3.8], [0, .1], [0, -3.7]] : [[-7.9, 0], [0, 0], [7.9, 0]], M = [T.ds, T.mg, T.ad6], al = i => a * L(.3, 1, app(t, M[i] - .7));
      P.forEach(([x, y], i) => H.carte(x, y, W, h, al(i), ['#eef3ff', '#fff6e4', '#f6f3ff'][i]));
      { const [x, y] = P[0], A = al(0), k = app(t, T.ma - .3, 1.2), q = app(t, T.ds + .8, 1.4); H.mod('corps', v ? x - 4.0 : x - 1.7, v ? y - .1 : y + 1.2, v ? .24 : .28, A); D.big('60 kg', v ? x - 1.0 : x + 1.4, v ? y + .85 : y + 1.2, v ? .4 : .48, A * k, { c: INK, w: 700 }); D.big('2,5 mg/kg', v ? x + 2.4 : x, v ? y + .85 : y - 1.0, v ? .4 : .52, A * q, { c: '#22409e', w: 750 }); D.big('150 mg', v ? x + .7 : x, v ? y - .4 : y - 2.6, v ? .52 : .62, A * app(t, T.ma + .5), { c: INK, w: 800 }); pil(_('avant 18 ans', 'before age 18'), v ? x + .7 : x, v ? y - 1.45 : y + 3.6, A * app(t, T.ds - .1), { ...PA_, size: v ? .36 : .44 }); }
      { const [x, y] = P[1], A = al(1), cx = v ? x - 3.0 : x - 1.6, cy = v ? y + .2 : y + 1.9, k = app(t, T.mg - .2, 1.0), g2 = app(t, T.gd - .4, 1.2); tasse(cx, cy, v ? .85 : .95, A); D.big('180 mg', cx, cy - (v ? 1.6 : 1.8), v ? .42 : .48, A * k, { c: '#7a4500', w: 750 }); const bx = v ? x + 2.6 : x + 1.6, by = v ? y + .2 : y + 1.9, bw = v ? 1.5 : 1.7, bh = v ? 2.6 : 3.0; H.carte(bx, by, bw, bh, A * g2, '#4a5570', .2); H.carte(bx, by + bh * .18, bw * .78, bh * .3, A * g2, '#ffd166', .1, 0); D.big('!', bx, by + bh * .18, v ? .5 : .56, A * g2, { c: '#7a4500', w: 800, note: false }); D.big(_('mise en garde', 'warning'), bx, by - bh / 2 - (v ? .45 : .5), v ? .3 : .36, A * g2, { c: '#4b5570', w: 600 }); pil(_('une tasse de café filtre', 'one cup of filter coffee'), v ? x : x - 1.6, v ? y + 1.45 : y - 1.4, A * k, { ...PJ, size: v ? .32 : .38 }); }
      { const [x, y] = P[2], A = al(2), k = app(t, T.ad6 - .3, 1.4), q = app(t, T.it - .4, 1.2), cx = v ? x - 1.2 : x, cy = v ? y + .55 : y + 2.2; verre(cx - (v ? .9 : 1.2), cy, v ? .7 : .85, A, .6); pilule(cx + (v ? .9 : 1.2), cy, v ? .7 : .85, A * app(t, T.ad6 - .6)); D.big('+', cx, cy, v ? .5 : .58, A * k, { c: INK, w: 800, note: false }); const jy = v ? y - .55 : y - .8, jw = v ? 3.0 : 2.4, F = H.fil([[x - jw, jy], [x, jy + .35], [x + jw, jy]]); H.tube([[x - jw, jy], [x, jy + .35], [x + jw, jy]], v ? .42 : .5, H.NERF, A * app(t, T.ad6 - .2), { mat: 1 }); H.points(F, t, A * app(t, T.ad6 - .2), '#e2453c', { n: 4, v: .45 * (1 - .8 * k), r: v ? .14 : .16 }); D.pill(_('message ralenti', 'message slowed'), x, v ? y - 1.45 : jy - .9, { al: A * app(t, T.ad6 - .2), size: v ? .32 : .38, ...KO }); pil(_('les freins s’additionnent', 'the brakes add up'), x, v ? y + 1.45 : y + 3.6, A * k * (v ? 1 - q : 1), { ...KO, size: v ? .34 : .42 }); pil(_('demande au pharmacien', 'ask the pharmacist'), x, v ? y + 1.45 : y - 3.6, A * q, { ...OK, size: v ? .34 : .42 }); }
    },
    bilan(t) {
      const v = D.v, a = app(t, SC.bilan.t0 + .05, .5), W = v ? 10.9 : 7.4, h = v ? 3.5 : 8.0, P = v ? [[0, 3.8], [0, .1], [0, -3.7]] : [[-7.9, 0], [0, 0], [7.9, 0]], M = [T.b1 - .6, T.b6, T.b8], al = i => a * L(.3, 1, app(t, M[i] - .5));
      P.forEach(([x, y], i) => H.carte(x, y, W, h, al(i), ['#eef9f6', '#fff4ec', '#f3f6ff'][i]));
      { const [x, y] = P[0], A = al(0), K = [T.b1, T.b2, T.b3], C = [SGA, SCA_, '#5a6480'], N = [_('imiter', 'imitate'), _('bloquer la place', 'block the seat'), _('bloquer la pompe', 'block the pump')]; const X = i => v ? x - 3.4 + i * 3.4 : x, Y = i => v ? y + .35 : y + 2.1 - i * 2.1, s = v ? .42 : .46; for (let i = 0; i < 3; i++) { const A2 = A * app(t, K[i] - .3, .8); H.mod(i === 1 ? 'rec_ferme' : i === 2 ? 'recapture' : 'rec_ouvert', X(i), Y(i), s, A2, i === 2 ? Math.PI : 0); mol(X(i), Y(i) + (i === 2 ? .95 : 1.45) * s, s * .55, A2, C[i], i ? 1 : 0); pil(N[i], X(i), Y(i) - (v ? 1.15 : .95), A2, { ...[PG, KO, PM][i], size: v ? .3 : .4 }); } }
      { const [x, y] = P[1], A = al(1), k = app(t, T.b7 - .3, 1.6), n = 5, X = i => x - (v ? 3.1 : 2.0) + i * (v ? 1.55 : 1.0), yb = v ? y - .6 : y - 1.4; D.membrane(x - (v ? 4.2 : 2.7), x + (v ? 4.2 : 2.7), yb, { al: A, t, z: .4, c: '#8fb35d', trous: Array.from({ length: n }, (_q, i) => [X(i) - .4, X(i) + .4]) }); for (let i = 0; i < n; i++) H.mod('rec_ferme', X(i), yb, v ? .4 : .36, A * (i < 3 ? 1 : k)); D.arrow(x - (v ? 1.4 : 1.0), yb + (v ? 1.25 : 1.6), x + (v ? 1.4 : 1.0), yb + (v ? 1.25 : 1.6), A * k, '#8a4fe0', .12); pil(_('tolérance', 'tolerance'), x, v ? y + 1.45 : y + 3.5, A * app(t, T.b7 - .1), { ...PA_, size: v ? .4 : .46 }); pil(_('le neurone change|son nombre de récepteurs', 'the neuron changes|how many receptors it has'), x, v ? y - 1.45 : y - 3.5, A * k, { size: v ? .3 : .36 }); }
      { const [x, y] = P[2], A = al(2), k = app(t, T.b9 - .4, 1.2), cx = v ? x - 2.8 : x, cy = v ? y + .3 : y + 2.0; H.halo(cx, cy, 3.4, '#ffd2c0', .45 * A); H.mod('cerveau', cx, cy, v ? 1.0 : 1.3, A); const N = [_('la molécule', 'the molecule'), _('la dose', 'the dose'), _('ton histoire', 'your history')]; N.forEach((n, i) => pil(n, v ? x + 2.6 : x, v ? y + 1.25 - i * .95 : y - 1.2 - i * 1.0, A * app(t, T.b8 - .4 + i * .4), { ...[PM, PA_, PS][i], size: v ? .32 : .4 })); pil(_('un choix éclairé', 'an informed choice'), x, v ? y - 1.45 : y + 3.5, A * k, { ...OK, size: v ? .36 : .44 }); }
    }
  };
}
