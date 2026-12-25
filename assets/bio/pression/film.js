H.charge('coeur cerveau_coupe corps rein_coupe oeil cerveau globule');
const PRS = '#d8472e', PRB = '#2c7fd8', PRV = '#157a45', PRM = '#8a4fe0';
/* a heart that beats; k = how fast */
function PRcoeur(x, y, s, al, k, t) { if (al < .02) return; H.mod('coeur', x, y, s * (1 + .1 * Math.max(0, Math.sin(t * (3.4 + 3 * k)))), al); }
/* the two numbers, on a white card */
function PRcarte(x, y, w, sys, dia, al, nom) {
  if (al < .02) return;
  H.carte(x, y, w, w * .5, al, '#ffffff', .3, 1);
  D.big(Math.round(sys) + ' / ' + Math.round(dia), x, y + w * .05, w * .2, al, { c: sys >= 130 ? '#c2410c' : sys < 95 ? '#1b3f8f' : '#2b3550', w: 800, note: false });
  D.big(nom || 'mm Hg', x, y - w * .15, w * .09, al, { c: '#8a93ab', w: 600 });
}
/* a vessel with blood in it; w = how wide */
function PRvais(P, w, al, t, v = .06) { H.tube(P, w, H.SANG, al, { mat: 1 }); H.globules(H.fil(P), t, { n: Math.round(L(4, 10, w)), v, r: L(.07, .14, w), al }); }
/* the sensor patch on a vessel, with its impulses */
function PRbaro(x, y, r, al, k, t) {
  if (al < .02) return;
  H.halo(x, y, r * 2.2, '#2c7fd8', .5 * al * (.3 + .7 * k)); H.disque(x, y, r, '#ffffff', al); H.disque(x, y, r * .78, PRB, al);
  for (let i = 0; i < 5; i++) { const q = ((t * (.35 + .75 * k) + i / 5) % 1); H.disque(x + .25 + q * 1.5, y + .35 + q * 1.1, .11, PRB, al * Math.min(1, q * 6, (1 - q) * 4)); }
}
/* the drawing of the loop, used by the film and by the exercise */
function PRboucle(t, o = {}) {
  const a = o.al ?? 1, k = o.k ?? .5;
  PRvais([[-5.6, -1.4], [-5.3, .4], [-5.0, 3.2]], .34, a, t, .05);
  PRvais([[-5.0, -2.4], [-2.0, -3.1], [1.0, -2.8], [3.2, -1.9]], .4, a, t, .05);
  PRvais([[3.8, -1.4], [4.8, -1.0], [6.6, -.6]], L(.3, .12, o.serre ?? .3), a, t, .08);
  PRcoeur(-5.6, -2.6, .55, a, k, t);
  H.mod('cerveau_coupe', -1.2, 1.4, .75, a);
  PRbaro(-5.1, 1.6, .26, a, k, t);
  D.ligne([[-4.9, 1.8], [-3.4, 1.4], [-2.0, .6]], H.NERF, .12, a * .9, { tirets: [.26, .2] });
  D.ligne([[-.9, -.1], [-2.6, -1.6], [-4.8, -2.2]], PRB, .1, a * .9, { tirets: [.26, .2] });
  D.ligne([[-.5, -.2], [2.2, -.9], [4.4, -1.2]], PRS, .1, a * .9, { tirets: [.26, .2] });
}
const PLANCHES = { boucle: H.planche(() => PRboucle(0, { al: 1, k: .6 })) };

function creerFilm({ at, SC, _, LG }) {
  const T = {
    ce: at(0, 0, 'cent'), qu: at(0, 0, 'quatre'), co: at(0, 1, 'contracte'), ba: at(0, 2, 'basse'), ha: at(0, 2, 'haute'),
    de: at(1, 0, 'debit'), va: at(1, 0, 'vaisseaux'), vo: at(1, 0, 'volume'), se: at(1, 1, 'seize'), dc: at(1, 2, 'decide'),
    br: at(2, 0, 'baro'), me: at(2, 1, 'messages'), tr: at(2, 2, 'tronc'),
    mo: at(3, 0, 'monte'), ds: at(3, 1, 'descend'), sr: at(3, 1, 'serre'), ng: at(3, 2, 'negative'),
    li: at(4, 0, 'litre'), sc: at(4, 1, 'secondes'), le: at(4, 2, 'lente'),
    dh: at(5, 0, 'deshydratation'), vi: at(5, 1, 'vite'), ad: at(5, 2, 'adh'),
    su: at(6, 0, 'seuil'), ml: at(6, 1, 'mal'), sa: at(6, 2, 'sale'),
    bt: at('bilan', 0, 'tronc'), bs: at('bilan', 1, 'seconde'), bh: at('bilan', 2, 'haute')
  };
  const pil = (s, x, y, al, o = {}) => D.pill(s, x, y, { al, size: .42, ...o });
  const PC = { bg: '#ffd9cf', fg: '#8c2614' }, PF = { bg: '#d6e4ff', fg: '#1b3f8f' }, PV = { bg: '#d5f2e1', fg: '#0a5a33' }, PM = { bg: '#e7ddff', fg: '#4b2a9e' }, PJ = { bg: '#ffe7bf', fg: '#7a4500' }, KO = { bg: '#ffd0ca', fg: '#96170f' };
  /* the track of the mean pressure, with its good range */
  const piste = (x, y, w, h, Pm, al, c) => H.niveau(x, y, w, h, cl((Pm - 50) / 80), al, { c: c || (Pm > 105 ? PRS : Pm < 72 ? PRB : PRV), zone: [.25, .75] });

  return {
    0(t) {
      const v = D.v, a = app(t, .15, .6), k = app(t, T.co - .4, 1.0);
      const hx = v ? -2.6 : -8.0, hy = v ? 3.6 : .4;
      PRcoeur(hx, hy, v ? .55 : .85, a, .4, t);
      PRcarte(v ? 2.2 : -3.0, v ? 3.6 : .4, v ? 4.2 : 5.4, 120, 80, a * app(t, T.ce - .5));
      const G = D.graphe({ x: v ? .2 : 5.6, y: v ? .4 : .2, w: v ? 9.2 : 9.4, h: v ? 3.2 : 5.0, xmin: 0, xmax: 6, ymin: 60, ymax: 140, xs: [], ys: [80, 120], size: v ? .32 : .36, yt: v ? '' : _('la pression du sang', 'the pressure of the blood') });
      G.axes(a * k);
      G.trace(x => 100 + 20 * Math.sin(x * 4.6 - t * 4.6) * (1 - .25 * Math.cos(x * 9.2 - t * 9.2)), '#8a4fe0', 6, a * k, { w: .12 });
      pil(_('quand le cœur pousse', 'when the heart pushes'), v ? 0 : 5.6, v ? 2.5 : 3.7, a * k, { size: v ? .3 : .38, ...PC });
      pil(_('entre deux battements', 'between two beats'), v ? 0 : 5.6, v ? -1.8 : -2.9, a * k, { size: v ? .3 : .38, ...PF });
      pil(_('trop basse : le cerveau manque de sang', 'too low: the brain runs short of blood'), v ? 0 : -5.4, v ? -3.4 : -2.4, a * app(t, T.ba - .3), { size: v ? .3 : .38, ...PF });
      pil(_('trop haute : les vaisseaux s’usent', 'too high: the vessels wear out'), v ? 0 : -5.4, v ? -4.4 : -3.5, a * app(t, T.ha - .3), { size: v ? .3 : .38, ...KO });
    },
    1(t) {
      const v = D.v, a = app(t, SC[1].t0 + .1, .6), d = app(t, T.de - .4), w2 = app(t, T.va - .3), vo = app(t, T.vo - .3), se = app(t, T.se - .3, 1.2);
      const y1 = v ? 4.2 : 1.9;
      PRcoeur(v ? -3.4 : -8.2, y1, v ? .38 : .55, a * d, .8, t);
      pil(_('le débit du cœur', 'the output of the heart'), v ? 1.0 : -8.2, v ? y1 : y1 - 1.8, a * d, { size: v ? .3 : .36, ...PC });
      PRvais([[(v ? -3.4 : -2.6) - 1.3, v ? y1 - 1.8 : y1], [(v ? -3.4 : -2.6) + 1.3, (v ? y1 - 1.8 : y1) + .12]], L(.34, .16, app(t, T.va + .4, 1.4)), a * w2, t, .07);
      pil(_('la largeur des vaisseaux', 'the width of the vessels'), v ? 1.4 : -2.6, v ? y1 - 1.8 : y1 - 1.8, a * w2, { size: v ? .3 : .36, ...PV });
      for (let i = 0; i < 6; i++) H.disque((v ? -3.4 : 2.6) + (i % 3) * .55 - .55, (v ? y1 - 3.4 : y1 + .5) - Math.floor(i / 3) * (v ? .55 : .55), .22, '#c62828', a * vo);
      pil(_('le volume de sang', 'the volume of blood'), v ? 1.2 : 2.6, v ? y1 - 3.6 : y1 - 1.8, a * vo, { size: v ? .3 : .36, ...PF });
      const cy = v ? -2.8 : -2.0, cx = v ? 0 : 6.6;
      if (se > .02) {
        H.carte(cx, cy, v ? 10.0 : 8.4, v ? 3.6 : 4.0, a * se, '#eef2fb', .3, 0);
        D.ring(cx - (v ? 2.6 : 2.4), cy + .3, 1.0, a * se, PRS, .14); D.ring(cx + (v ? .2 : .2), cy + .3, .5, a * se, PRS, .14);
        D.big('r', cx - (v ? 2.6 : 2.4), cy + .3, v ? .4 : .5, a * se, { c: '#8c2614', w: 700 });
        D.big('r / 2', cx + (v ? .2 : .2), cy + .3, v ? .3 : .38, a * se, { c: '#8c2614', w: 700 });
        pil(_('résistance × 16', 'resistance × 16'), cx + (v ? 3.0 : 2.8), cy + .3, a * se, { size: v ? .32 : .4, ...KO });
        D.big(_('les artérioles sont le robinet du corps', 'the arterioles are the tap of the body'), cx, cy - (v ? 1.2 : 1.4), v ? .3 : .38, a * app(t, T.dc - .3), { c: '#4b5570', w: 600 });
      }
    },
    2(t) {
      const v = D.v, a = app(t, SC[2].t0 + .1, .6), b = app(t, T.br - .4, 1.0), m = app(t, T.me - .3, 1.0), tr = app(t, T.tr - .3, 1.0);
      const et = .5 + .5 * Math.sin(t * 2.2), bx = v ? -2.6 : -6.4, by = v ? -1.2 : -1.0;
      PRvais([[bx, by - 2.6], [bx + .2, by], [bx + .4, by + 2.8]], L(.3, .44, et), a, t, .05);
      PRbaro(bx + .3, by + 1.0, .3, a * b, et * m, t);
      pil(_('barorécepteur', 'baroreceptor'), bx - (v ? 1.8 : 2.4), by + 1.0, a * b, { size: v ? .3 : .38, ...PF });
      pil(et > .6 ? _('paroi étirée : plus de messages', 'wall stretched: more messages') : _('paroi relâchée : moins de messages', 'wall relaxed: fewer messages'), v ? 0 : bx + 1.0, v ? -5.0 : -3.6, a * m, { size: v ? .3 : .38, ...(et > .6 ? PC : PF) });
      const cx = v ? 1.4 : 2.2, cy = v ? 3.0 : 1.0;
      H.mod('cerveau_coupe', cx, cy, v ? .8 : 1.1, a * tr);
      H.halo(cx + (v ? .48 : .66), cy - (v ? 1.36 : 1.87), v ? .8 : 1.1, PRS, .55 * a * tr);
      D.ligne([[bx + .6, by + 1.3], [L(bx, cx, .6), cy - (v ? 1.6 : 2.2)], [cx + (v ? .3 : .4), cy - (v ? 1.5 : 2.0)]], H.NERF, .12, a * tr * .9, { tirets: [.26, .2] });
      pil(_('le tronc cérébral compare', 'the brainstem compares'), cx, cy - (v ? 2.4 : 3.2), a * tr, { size: v ? .3 : .38, ...PC });
    },
    3(t) {
      const v = D.v, a = app(t, SC[3].t0 + .1, .6), mo = app(t, T.mo - .4, 1.0), ds = app(t, T.ds - .3, 1.0), ng = app(t, T.ng - .3, 1.0);
      const Pm = 93 + 18 * Math.sin(t * .9) * (1 - .8 * ng);
      const hx = v ? 0 : -8.4, hy = v ? 4.2 : 1.6;
      PRcoeur(hx, hy, v ? .45 : .7, a, Pm > 93 ? .1 : .9, t);
      piste(v ? 0 : -8.4, v ? 1.6 : -2.2, v ? 7.4 : 1.1, v ? 1.1 : 4.4, Pm, a);
      pil(Math.round(Pm) + ' mm Hg', v ? 0 : -8.4, v ? .6 : -4.9 + 4.4 / 2 + .1, a, { size: v ? .3 : .36, bg: '#ffffff', fg: '#4b5570' });
      const yv = v ? -1.1 : 2.2, yr = v ? -3.5 : -2.0, px = v ? 0 : 2.4;
      H.carte(px, yv, v ? 10.2 : 11.0, v ? 2.0 : 2.8, a * mo, '#d6e4ff', .3, 0);
      D.big(_('la pression monte', 'the pressure goes up'), px - (v ? 4.6 : 5.0), yv + (v ? .55 : .85), v ? .32 : .4, a * mo, { al: 'left', c: '#1b3f8f', w: 700 });
      D.big(v ? _('le vague ralentit le cœur', 'the vagus slows the heart') : _('le nerf vague ralentit le cœur, les vaisseaux se relâchent', 'the vagus nerve slows the heart, the vessels relax'), px - (v ? 4.6 : 5.0), yv - (v ? .45 : .5), v ? .32 : .38, a * mo, { al: 'left', c: '#3a4664', w: 550 });
      H.carte(px, yr, v ? 10.2 : 11.0, v ? 2.0 : 2.8, a * ds, '#ffd9cf', .3, 0);
      D.big(_('la pression descend', 'the pressure goes down'), px - (v ? 4.6 : 5.0), yr + (v ? .55 : .85), v ? .32 : .4, a * ds, { al: 'left', c: '#8c2614', w: 700 });
      D.big(v ? _('le sympathique serre tout', 'the sympathetic tightens all') : _('le sympathique accélère le cœur et serre les artérioles', 'the sympathetic speeds the heart and tightens the arterioles'), px - (v ? 4.6 : 5.0), yr - (v ? .45 : .5), v ? .32 : .38, a * ds, { al: 'left', c: '#3a4664', w: 550 });
      pil(v ? _('rétroaction négative :|la réponse s’oppose', 'negative feedback:|the response pushes back') : _('rétroaction négative : la réponse s’oppose', 'negative feedback: the response pushes back'), v ? 0 : 2.4, v ? -5.1 : -3.8, a * ng, { size: v ? .3 : .38, ...PV });
    },
    4(t) {
      const v = D.v, a = app(t, SC[4].t0 + .1, .6), le = app(t, T.li - .4, 1.0), sc = app(t, T.sc - .3, 1.4), ln = app(t, T.le - .3, 1.0);
      const deb = cl((t - T.li + .4) / 1.2), rep = cl((t - T.sc + .2) / 1.6);
      const Pm = 93 - 30 * deb * (1 - rep) - 4 * ln * (1 - rep);
      const bx = v ? -2.8 : -7.4, by = v ? 1.4 : -.2, bs = v ? .34 : .5;
      H.mod('corps', bx, by, bs, a, L(-1.5, 0, deb));
      for (let i = 0; i < 7; i++) { const q = ((t * .5 + i / 7) % 1); H.disque(bx + (i % 3 - 1) * .5 * bs * 2, by - (2 + q * 3) * bs, .16, '#c62828', a * deb * .8 * Math.min(1, q * 5, (1 - q) * 4)); }
      pil(_('un demi-litre descend dans les jambes', 'half a litre drops into the legs'), v ? 0 : bx + 1.2, v ? -2.6 : -3.4, a * le, { size: v ? .3 : .38, ...PC });
      PRcarte(v ? 1.8 : 2.6, v ? 3.4 : 1.8, v ? 4.6 : 5.6, Pm + 27, Pm - 13, a);
      piste(v ? 1.8 : 2.6, v ? .8 : -1.4, v ? 5.4 : 6.2, v ? .9 : 1.0, Pm, a);
      pil(rep > .5 ? _('corrigé en quelques secondes', 'corrected within seconds') : _('la pression tombe', 'the pressure falls'), v ? 1.8 : 2.6, v ? -.4 : -2.6, a * sc, { size: v ? .3 : .38, ...(rep > .5 ? PV : KO) });
      if (ln > .05) {
        H.halo(bx, by + .4, 3.4 * bs * 2, '#2b2f45', .5 * a * ln * (1 - rep * .7));
        pil(_('des points noirs : hypotension orthostatique', 'black spots: orthostatic hypotension'), v ? 0 : 2.6, v ? -4.6 : -3.6, a * ln, { size: v ? .3 : .38, ...KO });
      }
    },
    5(t) {
      const v = D.v, a = app(t, SC[5].t0 + .1, .6), dh = app(t, T.dh - .4, 1.0), vi = app(t, T.vi - .3, 1.0), ad = app(t, T.ad - .3, 1.0);
      const perte = cl((t - T.dh + .4) / 2.2), Pm = 93 - 22 * perte + 14 * perte * vi;
      const tx = v ? 0 : -7.0, ty = v ? 4.2 : 2.2;
      PRvais([[tx - (v ? 2.6 : 3.4), ty], [tx, ty - .2], [tx + (v ? 2.6 : 3.4), ty]], L(.4, .22, perte), a, t, .06);
      for (let i = 0; i < 4; i++) { const q = ((t * .6 + i / 4) % 1); H.goutte(tx - 1.0 + i * .7, ty - .6 - q * 1.4, .2, a * perte * Math.min(1, q * 5, (1 - q) * 4)); }
      pil(_('moins de volume dans le circuit', 'less volume in the circuit'), tx, ty - (v ? 1.6 : 1.9), a * dh, { size: v ? .3 : .38, ...KO });
      PRcoeur(v ? -2.8 : 1.6, v ? 1.2 : 1.6, v ? .4 : .58, a * vi, .95, t);
      piste(v ? 1.6 : 6.6, v ? 1.2 : 1.6, v ? 4.6 : 4.4, v ? .9 : 1.0, Pm, a);
      pil(_('cœur plus vite, vaisseaux serrés, peau pâle', 'faster heart, tight vessels, pale skin'), v ? 0 : 4.0, v ? -.2 : -.6, a * vi, { size: v ? .3 : .38, ...PC });
      const rx = v ? -2.4 : -5.0, ry = v ? -3.0 : -2.4;
      H.mod('rein_coupe', rx, ry, v ? .6 : .85, a * ad);
      pil(_('ADH et aldostérone : garder l’eau et le sel', 'ADH and aldosterone: keep water and salt'), v ? 0 : 3.0, v ? -4.8 : -2.6, a * ad, { size: v ? .3 : .38, ...PM });
    },
    6(t) {
      const v = D.v, a = app(t, SC[6].t0 + .1, .6), su = app(t, T.su - .4, 1.0), ml = app(t, T.ml - .3, 1.0), sa = app(t, T.sa - .3, 1.0);
      PRcarte(v ? 0 : -7.6, v ? 4.0 : 1.8, v ? 5.0 : 6.0, 134, 86, a * su, _('au-dessus de 130 sur 80', 'above 130 over 80'));
      pil(_('hypertension', 'high blood pressure'), v ? 0 : -7.6, v ? 2.2 : -1.0, a * su, { size: v ? .32 : .42, ...KO });
      pil(_('elle ne fait pas mal', 'it does not hurt'), v ? 0 : -7.6, v ? 1.4 : -2.0, a * ml, { size: v ? .3 : .38, ...PJ });
      const ox = v ? -3.6 : 1.2, oy = v ? .2 : 1.9, dx = v ? 2.4 : 3.1;
      [['coeur', _('le cœur', 'the heart')], ['rein_coupe', _('les reins', 'the kidneys')], ['cerveau', _('le cerveau', 'the brain')], ['oeil', _('les yeux', 'the eyes')]].forEach(([im, nom], i) => {
        const k = a * app(t, T.ml - .2 + i * .3, .8), x = ox + i * dx;
        const sm = v ? .34 : .5;
        H.mod(im, x, oy, sm, k);
        if (im === 'oeil') { const r = sm * 1.6; H.disque(x, oy, r * .46, '#4f7fb8', k); H.disque(x, oy, r * .22, '#2a2f44', k); H.disque(x - r * .16, oy + r * .18, r * .1, '#ffffff', k * .9); }
        pil(nom, x, oy - (v ? 1.3 : 1.8), k, { size: v ? .26 : .34, ...KO });
      });
      pil(_('bouger, moins de sel, dormir assez', 'move, less salt, sleep enough'), v ? 0 : 5.4, v ? -3.2 : -2.9, a * sa, { size: v ? .32 : .4, ...PV });
      pil(_('ces deux nombres redescendent', 'those two numbers come back down'), v ? 0 : 5.4, v ? -4.2 : -3.8, a * app(t, T.sa + .9), { size: v ? .3 : .38, ...PF });
    },
    bilan(t) {
      const v = D.v, a = app(t, SC.bilan.t0 + .1, .6);
      const P = v ? [[0, 3.5], [0, -.3], [0, -4.0]] : [[-7.6, 0], [0, 0], [7.6, 0]];
      const CW = v ? 10.6 : 7.2, CH = v ? 3.2 : 7.4;
      P.forEach(([x, y], i) => H.carte(x, y, CW, CH, a * app(t, [SC.bilan.t0, T.bs, T.bh][i] - .6), '#f3f6fd', .4, 0));
      const [x0, y0] = P[0], k0 = app(t, SC.bilan.t0 + .2, 1.0);
      PRbaro(x0 - (v ? 3.6 : 2.2), y0 + (v ? .7 : 2.2), .26, a * k0, .7, t);
      pil(_('barorécepteur', 'baroreceptor'), x0 + (v ? -.4 : .6), y0 + (v ? .7 : 2.2), a * k0, { size: v ? .28 : .34, ...PF });
      H.mod('cerveau_coupe', x0 - (v ? 3.4 : 2.0), y0 - (v ? .9 : .2), v ? .42 : .62, a * k0);
      pil(_('tronc cérébral', 'brainstem'), x0 + (v ? -.2 : .8), y0 - (v ? .9 : .4), a * app(t, T.bt - .3), { size: v ? .28 : .34, ...PC });
      PRcoeur(x0 + (v ? 2.8 : -2.0), y0 - (v ? .9 : -3.0) + (v ? 0 : .2), v ? .3 : .42, a * k0, .5, t);
      pil(_('cœur et vaisseaux', 'heart and vessels'), x0 + (v ? 2.8 : .9), y0 + (v ? .0 : 3.0) - (v ? 1.9 : 0), a * k0, { size: v ? .28 : .34, ...PV });
      const [x1, y1] = P[1], k1 = a * app(t, T.bs - .4, 1.0);
      pil(_('en une seconde : le cœur et les vaisseaux', 'in one second: the heart and the vessels'), x1, y1 + (v ? 1.0 : 2.4), k1, { size: v ? .3 : .38, ...PC });
      pil(_('en quelques heures : les reins, l’eau et le sel', 'in a few hours: the kidneys, water and salt'), x1, y1 + (v ? .1 : .8), k1, { size: v ? .3 : .38, ...PM });
      H.mod('rein_coupe', x1, y1 - (v ? 1.1 : 1.6), v ? .42 : .68, k1);
      const [x2, y2] = P[2], k2 = a * app(t, T.bh - .4, 1.0);
      PRvais([[x2 - (v ? 3.6 : 2.4), y2 + (v ? .8 : 2.2)], [x2, y2 + (v ? .5 : 1.8)], [x2 + (v ? 3.6 : 2.4), y2 + (v ? .8 : 2.2)]], .42, k2, t, .04);
      pil(_('une pression haute, des années', 'high pressure, for years'), x2, y2 - (v ? .4 : .2), k2, { size: v ? .3 : .38, ...KO });
      pil(_('ce sont les vaisseaux qui paient', 'the vessels are the ones that pay'), x2, y2 - (v ? 1.15 : 1.6), a * app(t, T.bh + .8), { size: v ? .3 : .38, ...PJ });
    }
  };
}
