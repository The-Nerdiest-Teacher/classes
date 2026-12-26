H.charge('corps');
const CRR = '#c4473a', CRB = '#2c7fd8', CRN = '#8a4fe0', CRV = '#157a45', CRG = '#6b7490', CRJ = '#c98f2a';
const CRROSE = '#f0b9b0', CRBORD = '#b8564a', CRCLAIR = '#fbe0db';
/* a gaussian bump, for the shape of a wave */
function CRg(x, c, w) { const u = (x - c) / w; return Math.exp(-u * u); }
/* one beat of an ECG, phase from 0 to 1. p = with a P wave, q = with a QRS and a T */
function CRbat(ph, p = 1, q = 1) {
  return (p ? .14 * CRg(ph, .14, .035) : 0) + (q ? (-.07 * CRg(ph, .255, .012) + 1 * CRg(ph, .29, .013) - .20 * CRg(ph, .325, .014) + .26 * CRg(ph, .55, .05)) : 0);
}
/* the trace at time t, for one state of the heart */
function CRmv(t, mode, o = {}) {
  if (mode === 'fv') { return .3 * Math.sin(t * 38) + .22 * Math.sin(t * 25.7 + 1.1) + .14 * Math.sin(t * 57.3 + .4); }
  if (mode === 'plat') return 0;
  if (mode === 'bloc') {
    const pp = 60 / (o.pa || 80), pv = 60 / (o.pv || 38);
    return .14 * CRg((t % pp) / pp, .14, .035) + CRbat((t % pv) / pv, 0, 1);
  }
  if (mode === 'fa') {
    let s = .04 * Math.sin(t * 44) + .03 * Math.sin(t * 71 + .7);
    const r = 60 / (o.pv || 105); let k = Math.floor(t / r), d = 0;
    for (let i = -1; i <= 1; i++) { const n = k + i, j = ((Math.sin(n * 12.9898) * 43758.5453) % 1 + 1) % 1, deb = (n + .35 * (j - .5)) * r; if (t >= deb && t < deb + r) d = CRbat((t - deb) / r, 0, 1); }
    return s + d;
  }
  const per = 60 / (o.pv || 70), ph = (t % per) / per;
  let v = CRbat(ph, mode === 'pm' ? 0 : 1, 1);
  if (mode === 'pm' && ph > .20 && ph < .225) v += .55;           /* the pacemaker's spike */
  return v;
}
/* the trace, drawn in a window that slides with the clock */
function CRecg(x, y, w, h, al, t, mode, o = {}) {
  if (al < .02) return;
  H.carte(x, y, w, h, al, '#ffffff', .2, 0);
  D.ligne([[x - w / 2 + .2, y], [x + w / 2 - .2, y]], '#e2e7f2', .05, al);
  const dur = o.dur || 5, n = 170, P = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n, tt = t - dur + u * dur;
    P.push([x - w / 2 + .2 + u * (w - .4), y + CRmv(tt, mode, o) * h * .34]);
  }
  D.ligne(P, o.c || '#1b7a3f', .08, al);
  return [x, y];
}
/* a schematic heart: the two atria, the ventricular mass, and the wires that carry the signal */
const CRVENT0 = [[-2.0, .55], [-2.15, -.5], [-1.75, -1.6], [-1.0, -2.4], [-.2, -2.65], [.75, -2.2], [1.6, -1.1], [2.0, .2], [1.5, .8], [.2, 1.0], [-1.1, .9]];
/* a closed outline, rounded off (Catmull-Rom), so the heart has no corners */
const CRVENT = (() => { const P = CRVENT0, m = P.length, R = [], n = 7;
  for (let i = 0; i < m; i++) { const a = P[(i - 1 + m) % m], b = P[i], c = P[(i + 1) % m], d = P[(i + 2) % m];
    for (let j = 0; j < n; j++) { const u = j / n, u2 = u * u, u3 = u2 * u;
      R.push([.5 * (2 * b[0] + (-a[0] + c[0]) * u + (2 * a[0] - 5 * b[0] + 4 * c[0] - d[0]) * u2 + (-a[0] + 3 * b[0] - 3 * c[0] + d[0]) * u3),
              .5 * (2 * b[1] + (-a[1] + c[1]) * u + (2 * a[1] - 5 * b[1] + 4 * c[1] - d[1]) * u2 + (-a[1] + 3 * b[1] - 3 * c[1] + d[1]) * u3)]); } }
  return R; })();
function CRcoeur(x, y, s, al, t, K = {}) {
  if (al < .02) return [x, y];
  const pt = P => P.map(([a, b]) => [x + a * s, y + b * s]);
  const E = (cx, cy, rx, ry, rot, c, b) => {
    const P = []; for (let i = 0; i <= 30; i++) { const a = i / 30 * 6.2832, u = Math.cos(a) * rx, w = Math.sin(a) * ry; P.push([x + (cx + u * Math.cos(rot) - w * Math.sin(rot)) * s, y + (cy + u * Math.sin(rot) + w * Math.cos(rot)) * s]); }
    D.ligne(P, b, .09 * s, al, { ferme: 1, plein: c });
  };
  const ka = K.a || 0, kv = K.v || 0;
  D.ligne(pt(CRVENT), CRBORD, .1 * s, al, { ferme: 1, plein: kv > .02 ? '#e8796a' : CRROSE });
  E(-1.35, 1.3, .9, .62, -.14, ka > .02 ? '#f6a79b' : CRCLAIR, CRBORD);
  E(1.3, 1.25, .82, .58, .14, ka > .02 ? '#f6a79b' : CRCLAIR, CRBORD);
  D.ligne(pt([[-.1, .95], [-.3, -.6], [-.55, -1.8], [-.6, -2.4]]), CRBORD, .08 * s, al * .8);
  if (K.fils !== false) {
    const mort = K.coupe ? '#c9ccd6' : CRJ;
    D.ligne(pt([[-1.9, 1.75], [-1.0, 1.1], [-.15, .8]]), CRJ, .1 * s, al * .9);
    D.ligne(pt([[-1.9, 1.75], [-1.6, .95]]), CRJ, .09 * s, al * .85);
    D.ligne(pt([[-1.9, 1.75], [.3, 1.8], [1.3, 1.3]]), CRJ, .09 * s, al * .85);
    D.ligne(pt([[-.15, .8], [-.35, -.6], [-.5, -1.55]]), mort, .11 * s, al * .9);
    D.ligne(pt([[-.5, -1.55], [-1.3, -1.95]]), mort, .09 * s, al * .9);
    D.ligne(pt([[-.5, -1.55], [.75, -1.7]]), mort, .09 * s, al * .9);
    [[-1.3, -1.95, -1], [.75, -1.7, 1]].forEach(([bx, by, d]) => {
      for (let i = 0; i < 3; i++) D.ligne(pt([[bx, by], [bx + d * (.15 + .32 * i), by + .5 + .3 * i]]), mort, .07 * s, al * .8);
    });
    if (K.sa > .02) H.halo(x - 1.9 * s, y + 1.75 * s, .55 * s, '#e8b94a', .75 * K.sa * al);
    if (K.av > .02) H.halo(x - .15 * s, y + .8 * s, .45 * s, '#e8b94a', .75 * K.av * al);
    D.ball(CRJ, x - 1.9 * s, y + 1.75 * s, .2 * s, al, '');
    D.ball(CRJ, x - .15 * s, y + .8 * s, .17 * s, al, '');
    if (K.coupe) {
      const cx = x - .22 * s, cy = y + .1 * s, r = .32 * s;
      D.ligne([[cx - r, cy - r], [cx + r, cy + r]], '#c4473a', .13 * s, al);
      D.ligne([[cx - r, cy + r], [cx + r, cy - r]], '#c4473a', .13 * s, al);
    }
  }
  if (K.chaos > .02) {
    for (let i = 0; i < 8; i++) {
      const a = i * 2.1 + t * 1.6, rr = (.4 + .5 * Math.sin(i * 3.1 + t)) * 1.0, bx = (i % 2 ? .7 : -1.1), by = -.9;
      D.ligne([[x + (bx + Math.cos(a) * rr) * s, y + (by + Math.sin(a) * rr * .9) * s], [x + (bx + Math.cos(a + 1.5) * rr) * s, y + (by + Math.sin(a + 1.5) * rr * .9) * s]], '#8c2614', .09 * s, al * K.chaos);
    }
  }
  return [x, y];
}
const PLANCHES = { conduction: H.planche(() => {
  CRcoeur(-5.0, .35, 1.35, 1, 0, { sa: 0, av: 0 });
  H.carte(4.8, .4, 9.2, 4.6, 1, '#ffffff', .2, 0);
  D.ligne([[.8, 0], [9.0, 0]], '#e2e7f2', .05, 1);
  const P = []; for (let i = 0; i <= 220; i++) { const ph = i / 220; P.push([.6 + ph * 8.4, CRbat(ph) * 1.5]); }
  D.ligne(P, '#1b7a3f', .09, 1);
}) };

function creerFilm({ at, SC, _, LG }) {
  const T = {
    ry: at(0, 0, 'rythme'), en: at(0, 1, 'encore'), so: at(0, 2, 'soixante'),
    co: at(1, 0, 'contracter'), rp: at(1, 1, 'remplissent'), cp: at(1, 2, 'coup'),
    tt: at(2, 0, 'T'), rm: at(2, 1, 'remettent'), pa: at(2, 2, 'pause'),
    ri: at(3, 0, 'rien'), mo: at(3, 1, 'moins'), cn: at(3, 2, 'connaissance'),
    ve: at(4, 0, 'ventricule'), tr: at(4, 1, 'trop'), cu: at(4, 2, 'courte'),
    cd: at(5, 0, 'coordonne'), se: at(5, 1, 'secondes'), su: at(5, 2, 'survit'),
    to: at(6, 0, 'tourbillon'), r2: at(6, 1, 'rythme'), ut: at(6, 2, 'utile'),
    b1: at('bilan', 0, 'electricite'), b2: at('bilan', 1, 'remet'), b3: at('bilan', 2, 'chaine')
  };
  const pil = (s, x, y, al, o = {}) => D.pill(s, x, y, { al, size: .42, ...o });
  const PC = { bg: '#ffd9cf', fg: '#8c2614' }, PF = { bg: '#d6e4ff', fg: '#1b3f8f' }, PV = { bg: '#d5f2e1', fg: '#0a5a33' }, PM = { bg: '#e7ddff', fg: '#4b2a9e' }, PJ = { bg: '#ffe7bf', fg: '#7a4500' }, PG = { bg: '#e7ebf4', fg: '#3a4664' };

  return {
    /* it beats on its own */
    0(t) {
      const v = D.v, a = app(t, SC[0].t0 + .1, .6), ry = app(t, T.ry - .3, 1.2), en = app(t, T.en - .3, 1.0), so = app(t, T.so - .3, 1.0);
      const bat = (t * 70 / 60) % 1;
      CRcoeur(v ? -1.4 : -6.6, v ? 3.2 : .6, v ? .9 : 1.25, a, t, { sa: ry * (1 - bat * 3 > 0 ? 1 - bat * 3 : 0), a: Math.max(0, 1 - Math.abs(bat - .12) * 9), v: Math.max(0, 1 - Math.abs(bat - .32) * 7) });
      D.nom(_('le nœud sinusal', 'the sinus node'), v ? 2.2 : -1.0, v ? 5.0 : 3.2, [v ? -3.1 : -8.9, v ? 4.8 : 2.8], { al: a * ry, size: v ? .26 : .38, ...PJ });
      pil(_('personne ne lui donne l’ordre de battre', 'nobody orders it to beat'), v ? 0 : 5.0, v ? -1.0 : 2.0, a * ry, { size: v ? .28 : .42, ...PG, w: 750 });
      pil(_('ses cellules se dépolarisent toutes seules', 'its cells depolarize all by themselves'), v ? 0 : 5.0, v ? -2.4 : .4, a * en, { size: v ? .26 : .4, ...PM, w: 750 });
      pil(_('80 à 100 par minute, freiné à 70 par le nerf vague', '80 to 100 a minute, held to 70 by the vagus nerve'), v ? 0 : 4.4, v ? -3.8 : -1.2, a * so, { size: v ? .26 : .4, ...PF, w: 750 });
    },
    /* the path of the wave */
    1(t) {
      const v = D.v, a = app(t, SC[1].t0 + .1, .6), co = app(t, T.co - .3, 1.2), rp = app(t, T.rp - .3, 1.2), cp = app(t, T.cp - .3, 1.0);
      const bat = (t * .55) % 1;
      const hx = v ? -1.2 : -6.4, hy = v ? 3.2 : .6, hs = v ? .92 : 1.3;
      CRcoeur(hx, hy, hs, a, t, { sa: Math.max(0, 1 - bat * 8), av: Math.max(0, 1 - Math.abs(bat - .42) * 7) * rp, a: Math.max(0, 1 - Math.abs(bat - .18) * 5) * co, v: Math.max(0, 1 - Math.abs(bat - .72) * 5) * cp });
      D.nom(_('le nœud sinusal', 'the sinus node'), v ? 2.0 : -11.0, v ? 5.4 : -1.8, [hx - 1.9 * hs, hy + 1.75 * hs], { al: a, size: v ? .24 : .34, ...PJ });
      D.nom(_('le relais, et sa pause', 'the relay, and its pause'), v ? 2.4 : -.6, v ? 2.6 : 2.6, [hx, hy + .5 * hs], { al: a * rp, size: v ? .24 : .34, ...PM });
      D.nom(_('les fibres de Purkinje', 'the Purkinje fibres'), v ? 1.6 : -.6, v ? .4 : -2.6, [hx + 1.4 * hs, hy - 2.2 * hs], { al: a * cp, size: v ? .24 : .34, ...PV });
      pil(_('les oreillettes d’abord', 'the atria first'), v ? 0 : 6.6, v ? -2.2 : 2.6, a * co, { size: v ? .28 : .42, ...PC, w: 750 });
      pil(_('une pause, le temps du remplissage', 'a pause, the time it takes to fill'), v ? 0 : 6.6, v ? -3.4 : 1.2, a * rp, { size: v ? .26 : .4, ...PM, w: 750 });
      pil(_('puis les ventricules, d’un seul coup', 'then the ventricles, all at once'), v ? 0 : 6.6, v ? -4.6 : -.2, a * cp, { size: v ? .26 : .4, ...PV, w: 750 });
    },
    /* the ECG, three letters */
    2(t) {
      const v = D.v, a = app(t, SC[2].t0 + .1, .6), tt = app(t, T.tt - .3, 1.2), rm = app(t, T.rm - .3, 1.2), pa = app(t, T.pa - .3, 1.0);
      CRcoeur(v ? -3.4 : -9.6, v ? 4.4 : 1.4, v ? .52 : .78, a, t, { sa: 0, fils: false, a: Math.max(0, 1 - Math.abs((t * 70 / 60) % 1 - .12) * 9), v: Math.max(0, 1 - Math.abs((t * 70 / 60) % 1 - .32) * 7) });
      const ex = v ? .4 : .6, ey = v ? 3.8 : 1.4, ew = v ? 9.4 : 14.0, eh = v ? 3.4 : 4.0;
      CRecg(ex, ey, ew, eh, a * tt, t, 'normal', { dur: v ? 3.2 : 4.2 });
      const per = 60 / 70, w1 = ew - .4;
      /* the three letters, over the last complete beat drawn */
      const dur = v ? 3.2 : 4.2, der = Math.floor(t / per) * per, posx = ph => ex - ew / 2 + .2 + ((der + ph * per) - (t - dur)) / dur * w1;
      if (posx(.14) > ex - ew / 2 + .4 && posx(.6) < ex + ew / 2 - .3) {
        D.big('P', posx(.14), ey + eh * .34 * .18 + (v ? .5 : .6), v ? .32 : .4, a * tt, { c: '#8c2614', w: 700, note: false });
        D.big('QRS', posx(.29), ey + eh * .34 + (v ? .4 : .5), v ? .32 : .4, a * tt, { c: '#8c2614', w: 700, note: false });
        D.big('T', posx(.55), ey + eh * .34 * .3 + (v ? .6 : .7), v ? .32 : .4, a * rm, { c: '#8c2614', w: 700, note: false });
        if (pa > .05) {
          const y0 = ey - eh * .34 * .7;
          D.ligne([[posx(.1), y0], [posx(.26), y0]], CRN, .07, a * pa, { fleche: 1 });
          D.big(_('0,12 à 0,20 s', '0.12 to 0.20 s'), (posx(.1) + posx(.26)) / 2, y0 - (v ? .45 : .5), v ? .26 : .34, a * pa, { c: '#4b2a9e', w: 700, note: false });
        }
      }
      pil(_('P : les oreillettes. QRS : les ventricules.', 'P: the atria. QRS: the ventricles.'), v ? 0 : -3.0, v ? -1.4 : -2.4, a * tt, { size: v ? .26 : .42, ...PC, w: 750 });
      pil(_('T : les ventricules se remettent à zéro', 'T: the ventricles reset'), v ? 0 : 6.2, v ? -2.6 : -2.4, a * rm, { size: v ? .26 : .4, ...PG, w: 750 });
      pil(_('entre P et QRS : la pause du relais', 'between P and QRS: the relay’s pause'), v ? 0 : 1.6, v ? -3.8 : -3.6, a * pa, { size: v ? .26 : .4, ...PM, w: 750 });
    },
    /* when the relay fails */
    3(t) {
      const v = D.v, a = app(t, SC[3].t0 + .1, .6), ri = app(t, T.ri - .3, 1.2), mo = app(t, T.mo - .3, 1.2), cn = app(t, T.cn - .3, 1.0);
      const hx = v ? -2.8 : -9.2, hy = v ? 4.2 : 1.4, hs = v ? .62 : .86;
      CRcoeur(hx, hy, hs, a, t, { coupe: ri > .3, a: Math.max(0, 1 - Math.abs((t * 80 / 60) % 1 - .15) * 9), v: Math.max(0, 1 - Math.abs((t * 38 / 60) % 1 - .3) * 5) * mo });
      D.nom(_('le relais est coupé', 'the relay is cut'), v ? 1.6 : -4.0, v ? 5.4 : 3.2, [hx - .2 * hs, hy + .2 * hs], { al: a * ri, size: v ? .26 : .38, ...PC });
      CRecg(v ? .6 : 2.8, v ? 2.4 : .8, v ? 9.4 : 11.6, v ? 2.8 : 3.6, a * mo, t, 'bloc', { dur: v ? 3.4 : 4.6, pa: 80, pv: 38 });
      pil(_('des P sans QRS derrière', 'P waves with no QRS behind'), v ? 0 : 4.0, v ? -.6 : -2.0, a * mo, { size: v ? .28 : .42, ...PM, w: 750 });
      pil(_('le secours bat à 40 par minute', 'the back-up beats at 40 a minute'), v ? 0 : -4.6, v ? -2.0 : -2.0, a * mo, { size: v ? .26 : .4, ...PJ, w: 750 });
      pil(_('fatigue, étourdissements, perte de connaissance', 'tiredness, dizziness, blackouts'), v ? 0 : 1.0, v ? -3.4 : -3.4, a * cn, { size: v ? .26 : .4, ...PC, w: 750 });
    },
    /* the pacemaker */
    4(t) {
      const v = D.v, a = app(t, SC[4].t0 + .1, .6), ve = app(t, T.ve - .3, 1.2), tr = app(t, T.tr - .3, 1.2), cu = app(t, T.cu - .3, 1.0);
      const hx = v ? -1.6 : -7.2, hy = v ? 4.0 : 1.2, hs = v ? .68 : .95;
      CRcoeur(hx, hy, hs, a, t, { coupe: 1, v: Math.max(0, 1 - Math.abs((t * 70 / 60) % 1 - .32) * 7) * ve, a: Math.max(0, 1 - Math.abs((t * 70 / 60) % 1 - .12) * 9) });
      const bx = hx - 2.6 * hs, by = hy + 2.2 * hs;
      H.carte(bx, by, 1.5 * hs, 1.0 * hs, a * ve, '#aeb6c6', .2, 0);
      D.ligne([[bx + .7 * hs, by - .2 * hs], [hx - .6 * hs, hy + .9 * hs], [hx - .1 * hs, hy - 1.4 * hs]], '#6b7490', .11 * hs, a * ve);
      D.nom(_('le boîtier, sous la peau', 'the box, under the skin'), v ? 1.4 : -9.0, v ? 6.6 : 3.6, [bx, by], { al: a * ve, size: v ? .24 : .36, ...PG });
      D.nom(_('le fil, jusque dans le ventricule', 'the lead, into the ventricle'), v ? 1.8 : -1.4, v ? 2.2 : 2.6, [hx - .1 * hs, hy - 1.2 * hs], { al: a * ve, size: v ? .24 : .36, ...PF });
      CRecg(v ? .4 : 5.6, v ? 1.0 : -.4, v ? 9.4 : 10.4, v ? 2.6 : 3.4, a * tr, t, 'pm', { dur: v ? 3.4 : 4.4, c: '#1b3f8f' });
      D.big(_('la petite pointe : le stimulateur', 'the small spike: the pacemaker'), v ? .4 : 5.6, v ? 2.6 : 1.6, v ? .26 : .34, a * tr, { c: CRG, w: 600, note: false });
      pil(_('il écoute, et ne décharge que s’il le faut', 'it listens, and fires only if it must'), v ? 0 : -3.6, v ? -2.4 : -2.2, a * tr, { size: v ? .28 : .42, ...PF, w: 750 });
      pil(_('une pile de 10 à 15 ans', 'a battery of 10 to 15 years'), v ? 0 : 6.2, v ? -3.6 : -3.4, a * cu, { size: v ? .26 : .4, ...PG, w: 750 });
    },
    /* fibrillation */
    5(t) {
      const v = D.v, a = app(t, SC[5].t0 + .1, .6), cd = app(t, T.cd - .3, 1.2), se = app(t, T.se - .3, 1.2), su = app(t, T.su - .3, 1.0);
      const hx = v ? -2.6 : -9.0, hy = v ? 4.2 : 1.4, hs = v ? .62 : .86;
      CRcoeur(hx, hy, hs, a, t, { fils: false, chaos: cd, v: .25 + .2 * Math.sin(t * 20) });
      D.nom(_('des tourbillons, plus de chef', 'whirlpools, and no leader'), v ? 1.6 : -4.2, v ? 5.6 : 3.4, [hx + .2 * hs, hy - .8 * hs], { al: a * cd, size: v ? .26 : .38, ...PC });
      CRecg(v ? .6 : 2.8, v ? 2.4 : .8, v ? 9.4 : 11.6, v ? 2.8 : 3.6, a * se, t, 'fv', { dur: v ? 3.4 : 4.6, c: '#8c2614' });
      pil(_('le cœur tremble et n’éjecte rien', 'the heart quivers and ejects nothing'), v ? 0 : 2.0, v ? -.8 : -1.6, a * se, { size: v ? .28 : .42, ...PC, w: 750 });
      pil(_('au Canada : 60 000 arrêts par année hors de l’hôpital', 'in Canada: 60,000 arrests a year outside hospital'), v ? 0 : 1.0, v ? -2.2 : -2.8, a * su, { size: v ? .24 : .4, ...PG, w: 750 });
      pil(_('un sur dix survit', 'one in ten survives'), v ? 0 : 1.0, v ? -3.4 : -3.9, a * su, { size: v ? .26 : .4, ...PJ, w: 750 });
    },
    /* the shock, and the hands */
    6(t) {
      const v = D.v, a = app(t, SC[6].t0 + .1, .6), to = app(t, T.to - .3, .8), r2 = app(t, T.r2 - .3, 1.0), ut = app(t, T.ut - .3, 1.0);
      const hx = v ? -2.6 : -9.0, hy = v ? 4.2 : 1.4, hs = v ? .62 : .86;
      CRcoeur(hx, hy, hs, a, t, { fils: r2 > .3, chaos: Math.max(0, 1 - to * 1.6), sa: r2 * Math.max(0, 1 - ((t * 70 / 60) % 1) * 3), a: r2 * Math.max(0, 1 - Math.abs((t * 70 / 60) % 1 - .12) * 9), v: r2 * Math.max(0, 1 - Math.abs((t * 70 / 60) % 1 - .32) * 7) });
      if (to > .02 && to < .98) H.halo(hx, hy, 2.4 * hs, '#ffd84a', 1.4 * (1 - Math.abs(to - .4) * 2.4) * a);
      [[-1.9, 1.3], [1.9, -1.0]].forEach(([dx, dy]) => H.carte(hx + dx * hs, hy + dy * hs, 1.1 * hs, .8 * hs, a * to, '#f0c457', .18, 0));
      D.nom(_('deux palettes, un seul choc', 'two pads, a single shock'), v ? 1.8 : -3.8, v ? 6.2 : 3.4, [hx + 1.9 * hs, hy - 1.0 * hs], { al: a * to, size: v ? .26 : .38, ...PJ });
      CRecg(v ? .6 : 2.8, v ? 2.2 : .6, v ? 9.4 : 11.6, v ? 2.6 : 3.4, a * r2, t, 'normal', { dur: v ? 3.4 : 4.6 });
      D.big(_('le nœud sinusal reprend la main', 'the sinus node takes over again'), v ? .6 : 2.8, v ? 3.8 : 2.6, v ? .26 : .34, a * r2, { c: CRV, w: 600, note: false });
      pil(_('toutes les cellules dépolarisées d’un coup', 'every cell depolarized at once'), v ? 0 : 2.4, v ? -.8 : -1.8, a * to, { size: v ? .28 : .42, ...PM, w: 750 });
      pil(_('le massage garde le choc utile', 'compressions keep the shock useful'), v ? 0 : 2.4, v ? -2.2 : -3.2, a * ut, { size: v ? .26 : .4, ...PV, w: 750 });
    },
    bilan(t) {
      const v = D.v, a = app(t, SC.bilan.t0 + .1, .6), K = [app(t, SC.bilan.t0 + .2, 1.0), app(t, T.b2 - .4, 1.0), app(t, T.b3 - .4, 1.0)];
      const P = v ? [[0, 3.5], [0, -.3], [0, -4.0]] : [[-7.8, 0], [0, 0], [7.8, 0]];
      const CW = v ? 10.6 : 7.4, CH = v ? 3.2 : 7.4;
      P.forEach(([x, y], i) => H.carte(x, y, CW, CH, a * K[i], '#f3f6fd', .4, 0));
      const [x0, y0] = P[0];
      CRcoeur(x0 - (v ? 3.1 : 0), y0 + (v ? .1 : 2.0), v ? .34 : .5, a * K[0], t, { sa: Math.max(0, 1 - ((t * 70 / 60) % 1) * 3) });
      D.pill(_('un signal, un chemin, une pause', 'one signal, one path, one pause'), x0 + (v ? 1.5 : 0), y0 + (v ? .4 : -1.8), { al: a * K[0], size: v ? .22 : .34, ...PJ });
      D.pill(_('le cœur est une affaire d’électricité', 'the heart is a matter of electricity'), x0 + (v ? 1.5 : 0), y0 - (v ? .8 : 3.0), { al: a * K[0], size: v ? .22 : .32, ...PG });
      const [x1, y1] = P[1];
      CRecg(x1 - (v ? 2.8 : 0), y1 + (v ? .1 : 2.2), v ? 4.0 : 5.6, v ? 1.4 : 2.2, a * K[1], t, 'normal', { dur: 3 });
      D.pill(_('relais coupé : on le remplace', 'relay cut: it gets replaced'), x1 + (v ? 1.8 : 0), y1 + (v ? .4 : -1.4), { al: a * K[1], size: v ? .22 : .34, ...PF });
      D.pill(_('onde cassée : on la remet à zéro', 'wave broken: it gets reset'), x1 + (v ? 1.8 : 0), y1 - (v ? .8 : 2.6), { al: a * K[1], size: v ? .22 : .34, ...PM });
      const [x2, y2] = P[2];
      H.carte(x2 - (v ? 3.0 : 0), y2 + (v ? .1 : 2.2), v ? 1.5 : 2.2, v ? 1.1 : 1.6, a * K[2], '#f0c457', .25, 0);
      D.pill(_('repérer les boîtes jaunes', 'spot the yellow boxes'), x2 + (v ? 1.6 : 0), y2 + (v ? .4 : -1.4), { al: a * K[2], size: v ? .22 : .34, ...PJ });
      D.pill(_('apprendre le massage', 'learn the compressions'), x2 + (v ? 1.6 : 0), y2 - (v ? .8 : 2.6), { al: a * K[2], size: v ? .24 : .34, ...PV });
    }
  };
}
