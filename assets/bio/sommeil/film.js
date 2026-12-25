H.charge('cerveau_coupe oeil corps maison tuque');
const SOM = '#8a4fe0', SOB = '#2c7fd8', SOJ = '#f0a81e', SON = '#2b3550', SOV = '#157a45';
const SOang = h => Math.PI / 2 - h / 24 * Math.PI * 2;
const SOpt = (x, y, r, h) => [x + Math.cos(SOang(h)) * r, y + Math.sin(SOang(h)) * r];
function SOarc(x, y, r, h0, h1, w, c, al) {
  if (al < .02) return; const P = [], n = Math.max(6, Math.round(Math.abs(h1 - h0) * 3));
  for (let i = 0; i <= n; i++) P.push(SOpt(x, y, r, L(h0, h1, i / n)));
  D.ligne(P, c, w, al);
}
/* a 24-hour dial. o = { h: the hand, nuit: [a, b], mel: [a, b], noms } */
function SOcadran(x, y, r, al, o = {}) {
  if (al < .02) return;
  H.disque(x, y, r * 1.05, '#ffffff', al); H.disque(x, y, r, '#eef2fb', al);
  if (o.mel) SOarc(x, y, r * .86, o.mel[0], o.mel[1], r * .22, SOM, al * .5);
  if (o.nuit) SOarc(x, y, r * .86, o.nuit[0], o.nuit[1], r * .22, SON, al * .8);
  for (let i = 0; i < 24; i++) { const [ax, ay] = SOpt(x, y, r * .99, i), [bx, by] = SOpt(x, y, r * (i % 6 ? .94 : .88), i); D.ligne([[ax, ay], [bx, by]], '#9aa3b8', i % 6 ? .035 : .06, al); }
  if (o.noms !== 0) ['0 h', '6 h', '12 h', '18 h'].forEach((s, i) => { const [tx, ty] = SOpt(x, y, r * .6, i * 6); D.big(s, tx, ty, r * .2, al, { c: '#6b7490', w: 600, note: false }); });
  if (o.h != null) { const [hx, hy] = SOpt(x, y, r * .7, o.h); D.ligne([[x, y], [hx, hy]], '#c2410c', r * .07, al); H.disque(x, y, r * .1, '#c2410c', al); }
}
/* the eye, with its iris */
function SOoeil(x, y, s, al, k = 0) {
  if (al < .02) return;
  H.halo(x, y, s * 2.4, SOJ, .5 * al * k);
  H.mod('oeil', x, y, s, al);
  const r = s * 1.7; H.disque(x, y, r * .46, '#4f7fb8', al); H.disque(x, y, r * .22 * (1 - .35 * k), '#2a2f44', al); H.disque(x - r * .16, y + r * .18, r * .1, '#ffffff', al * .9);
}
/* the brain, with one spot lit */
function SOcerveau(x, y, s, al, o = {}) {
  if (al < .02) return;
  if (o.hyp) H.halo(x - .29 * s, y - .37 * s, .55 * s, SOB, .75 * al * o.hyp);
  if (o.pin) H.halo(x + .12 * s, y - .02 * s, .5 * s, SOM, .8 * al * o.pin);
  H.mod('cerveau_coupe', x, y, s, al);
  if (o.hyp) { H.disque(x - .29 * s, y - .37 * s, .13 * s, '#ffffff', al * o.hyp); H.disque(x - .29 * s, y - .37 * s, .1 * s, SOB, al * o.hyp); }
  if (o.pin) { H.disque(x + .12 * s, y - .02 * s, .13 * s, '#ffffff', al * o.pin); H.disque(x + .12 * s, y - .02 * s, .1 * s, SOM, al * o.pin); }
}
/* a phone that glows */
function SOecran(x, y, s, al, k = 1) {
  if (al < .02) return;
  H.halo(x, y, s * 1.9, '#9ad0ff', .6 * al * k);
  H.carte(x, y, s * 1.1, s * 1.9, al, '#39405c', .12, 1);
  H.carte(x, y + s * .06, s * .92, s * 1.6, al, L('#223', '#bfe4ff', k), .08, 0);
}
/* the sun or the moon */
function SOastre(x, y, r, al, t, lune) {
  if (al < .02) return;
  H.halo(x, y, r * 2.3, lune ? '#b9c6e8' : SOJ, .45 * al);
  if (!lune) for (let i = 0; i < 10; i++) { const A = i * Math.PI / 5 + t * .1; D.ligne([[x + Math.cos(A) * r * 1.3, y + Math.sin(A) * r * 1.3], [x + Math.cos(A) * r * 1.8, y + Math.sin(A) * r * 1.8]], SOJ, .11, al); }
  H.disque(x, y, r, lune ? '#e8edf8' : '#ffd14d', al);
  if (lune) H.disque(x + r * .42, y + r * .26, r * .82, '#eef2fb', al);
  else H.disque(x - r * .18, y + r * .2, r * .3, '#ffe79a', al * .7);
}
/* a bed with someone asleep */
function SOlit(x, y, s, al, t) {
  if (al < .02) return;
  H.carte(x, y - .5 * s, 3.4 * s, .5 * s, al, '#c8d2e6', .12, 1);
  H.carte(x + .2 * s, y - .1 * s, 2.6 * s, .55 * s, al, '#9fc0f0', .14, 0);
  H.disque(x - 1.1 * s, y + .15 * s, .42 * s, '#f3d7c2', al);
  H.carte(x - 1.5 * s, y + .05 * s, .7 * s, .7 * s, al, '#ffffff', .1, 0);
  for (let i = 0; i < 3; i++) { const q = ((t * .35 + i / 3) % 1); D.big('z', x - .6 * s + q * 1.1 * s, y + (.5 + q * 1.2) * s, (.3 + .25 * q) * s, al * Math.min(1, q * 5, (1 - q) * 4), { c: '#6b7490', w: 700, note: false }); }
}
/* the drawing of the loop, used by the film and by the exercise */
function SOboucle(t, o = {}) {
  const a = o.al ?? 1;
  SOastre(-6.4, 3.0, .55, a, t);
  SOoeil(-6.4, 1.0, .5, a, .8);
  D.ligne([[-5.6, 1.0], [-4.3, 1.1]], SOJ, .1, a * .9, { tirets: [.24, .2] });
  SOcerveau(-2.0, 1.4, 1.8, a, { hyp: 1, pin: .9 });
  D.arrow(-1.3, 1.6, 1.3, 2.1, a, SOM, .12);
  H.disque(1.7, 2.3, .3, '#ffffff', a); H.disque(1.7, 2.3, .24, SOM, a);
  for (let i = 0; i < 5; i++) { const q = ((t * .3 + i / 5) % 1); H.disque(2.1 + q * 3.3, 2.1 - q * 2.5, .17, SOM, a * Math.min(1, q * 6, (1 - q) * 4)); }
  H.disque(5.6, -.6, .32, '#ffffff', a); H.disque(5.6, -.6, .26, SOM, a);
  SOlit(5.4, -2.6, .8, a, t);
  SOcadran(-4.8, -2.8, 1.4, a, { nuit: [23, 31], mel: [21, 23], h: 22.5, noms: 0 });
}
/* a length in hours: SOduree(7.5) = "7 h 30" */
function SOduree(h) {
  const q = Math.max(0, h), e = Math.floor(q + .001), m = Math.round((q - e) * 60);
  return LG === 'en' ? `${e} h ${m ? String(m).padStart(2, '0') : '00'}` : `${e} h ${m ? String(m).padStart(2, '0') : ''}`.trim();
}
/* a short hour for an axis: SOcourt(18) = "18 h" / "6 pm" */
function SOcourt(h) {
  const q = ((h % 24) + 24) % 24;
  return LG === 'en' ? `${Math.floor(q) % 12 || 12} ${q < 12 ? 'am' : 'pm'}` : `${Math.floor(q)} h`;
}
/* an hour written the way each language writes it: SOheure(22.5) */
function SOheure(h) {
  const q = ((h % 24) + 24) % 24, m = Math.round((q % 1) * 60);
  return LG === 'en' ? `${Math.floor(q) % 12 || 12}:${String(m).padStart(2, '0')} ${q < 12 ? 'a.m.' : 'p.m.'}` : `${Math.floor(q)} h ${m ? String(m).padStart(2, '0') : ''}`.trim();
}
const PLANCHES = { horloge: H.planche(() => SOboucle(0, { al: 1 })) };

function creerFilm({ at, SC, _, LG }) {
  const T = {
    ho: at(0, 0, 'horloge'), vi: at(0, 1, 'vingt'), si: at(0, 2, 'signal'),
    re: at(1, 0, 'retine'), ma: at(1, 1, 'matin'), rt: at(1, 2, 'retarde'),
    me: at(2, 0, 'melatonine'), et: at(2, 1, 'eteint'), en: at(2, 2, 'endormes'),
    pr: at(3, 0, 'pression'), ac: at(3, 2, 'accord'),
    un: at(4, 0, 'une'), td: at(4, 1, 'tard'),
    hu: at(5, 0, 'huit'), h3: at(5, 1, 'huit3'), pe: at(5, 2, 'perdu'),
    m2: at(6, 0, 'matin2'), so: at(6, 1, 'sombre'), st: at(6, 2, 'stables'),
    bm: at('bilan', 0, 'melatonine2'), bh: at('bilan', 1, 'horloge2'), bl: at('bilan', 2, 'lumiere')
  };
  const pil = (s, x, y, al, o = {}) => D.pill(s, x, y, { al, size: .42, ...o });
  const PC = { bg: '#ffd9cf', fg: '#8c2614' }, PF = { bg: '#d6e4ff', fg: '#1b3f8f' }, PV = { bg: '#d5f2e1', fg: '#0a5a33' }, PM = { bg: '#e7ddff', fg: '#4b2a9e' }, PJ = { bg: '#ffe7bf', fg: '#7a4500' }, KO = { bg: '#ffd0ca', fg: '#96170f' };
  const heure = SOheure;
  return {
    0(t) {
      const v = D.v, a = app(t, .15, .6), vi = app(t, T.vi - .4, 1.0), si = app(t, T.si - .3, 1.0);
      SOcerveau(v ? -2.6 : -7.6, v ? 4.2 : .8, v ? 1.0 : 1.6, a, { hyp: app(t, T.ho - .3) });
      pil(_('ton horloge interne', 'your internal clock'), v ? 1.6 : -7.6, v ? 4.2 : -2.4, a * app(t, T.ho - .3), { size: v ? .3 : .4, ...PF });
      SOcadran(v ? -2.4 : 1.4, v ? .6 : .2, v ? 2.2 : 2.9, a * vi, { h: (t * 2.4) % 24 });
      pil('24 h 11 min', v ? 1.8 : 6.6, v ? 1.4 : 1.8, a * vi, { size: v ? .32 : .44, ...PM });
      pil(_('un peu plus qu’un jour', 'a little more than a day'), v ? 1.8 : 6.6, v ? .4 : .6, a * vi, { size: v ? .28 : .36, ...PM });
      pil(_('la lumière la remet à l’heure', 'light resets it'), v ? 0 : 6.6, v ? -3.4 : -1.4, a * si, { size: v ? .3 : .4, ...PJ });
    },
    1(t) {
      const v = D.v, a = app(t, SC[1].t0 + .1, .6), re = app(t, T.re - .4, 1.0), ma = app(t, T.ma - .3, 1.0), rt = app(t, T.rt - .3, 1.0);
      SOoeil(v ? -3.0 : -9.0, v ? 4.6 : 1.8, v ? .5 : .66, a * re, re);
      pil(v ? _('des cellules|qui ne voient pas', 'cells that|do not see') : _('des cellules qui ne voient pas', 'cells that do not see'), v ? 1.6 : -9.0, v ? 4.6 : -.4, a * re, { size: v ? .28 : .36, ...PF });
      D.ligne([[v ? -2.2 : -7.8, v ? 4.6 : 1.8], [v ? -1.0 : -5.6, v ? 4.6 : 1.8]], SOJ, .1, a * re, { tirets: [.24, .2] });
      const cy = v ? 1.6 : 1.0;
      SOastre(v ? -3.2 : -3.6, v ? 2.6 : 3.0, v ? .4 : .52, a * ma, t);
      SOcadran(v ? -2.8 : -3.6, cy - (v ? .4 : .6), v ? 1.5 : 2.0, a * ma, { nuit: [23, 31], mel: [21, 23], noms: 0 });
      D.arrow(v ? -1.3 : -1.6, cy - (v ? .4 : .6), v ? -2.3 : -2.6, cy - (v ? .4 : .6), a * ma, SOV, .12);
      pil(_('matin : l’horloge avance', 'morning: the clock moves earlier'), v ? 1.0 : -3.6, v ? -1.4 : -2.6, a * ma, { size: v ? .28 : .36, ...PV });
      SOecran(v ? 2.6 : 5.0, cy + (v ? 1.2 : 1.6), v ? .7 : .9, a * rt, 1);
      SOcadran(v ? 2.6 : 5.0, cy - (v ? .4 : .6), v ? 1.5 : 2.0, a * rt, { nuit: [24, 32], mel: [22, 24], noms: 0 });
      D.arrow(v ? 1.1 : 3.0, cy - (v ? .4 : .6), v ? 2.1 : 4.0, cy - (v ? .4 : .6), a * rt, '#c2410c', .12);
      pil(_('soir : elle recule', 'evening: it moves later'), v ? 1.0 : 5.0, v ? -3.6 : -2.6, a * rt, { size: v ? .28 : .36, ...KO });
    },
    2(t) {
      const v = D.v, a = app(t, SC[2].t0 + .1, .6), me = app(t, T.me - .4, 1.0), et = app(t, T.et - .3, 1.0), en = app(t, T.en - .3, 1.0);
      SOcerveau(v ? -3.0 : -8.6, v ? 4.4 : 1.2, v ? .9 : 1.4, a, { pin: me });
      pil(_('la glande pinéale', 'the pineal gland'), v ? 1.2 : -8.6, v ? 4.4 : -1.6, a * me, { size: v ? .3 : .38, ...PM });
      const G = D.graphe({ x: v ? .2 : 2.4, y: v ? .6 : .4, w: v ? 9.0 : 10.0, h: v ? 3.6 : 4.6, xmin: 18, xmax: 30, ymin: 0, ymax: 1.15, xs: [18, 21, 24, 27, 30], ys: [], size: v ? .3 : .36, fx: q => heure(q), xt: '', yt: v ? '' : _('la mélatonine', 'melatonin') });
      G.axes(a * me);
      const f = h => Math.max(0, Math.min(1, (h - 20.8) / 1.6)) * Math.max(0, Math.min(1, (27.4 - h) / 1.8));
      G.trace(f, SOM, 30, a * me, { aire: 1, w: .12 });
      if (et > .3) { G.trace(h => f(h) * (h > 22.4 ? .15 : 1), '#c2410c', 30, a * et, { tirets: [.24, .2], w: .1 }); const [lx, ly] = G.P(23.4, .35); SOecran(lx, ly + (v ? .9 : 1.1), v ? .55 : .7, a * et, 1); pil(_('la lumière l’éteint', 'light switches it off'), lx + (v ? .2 : 1.0), ly - (v ? .9 : 1.0), a * et, { size: v ? .28 : .36, ...KO }); }
      if (en > .3) { const [sx, sy] = G.P(22.8, .98); D.pill(_('tu t’endors ici', 'you fall asleep here'), sx - (v ? 1.4 : 2.0), sy + (v ? .5 : .6), { al: a * en, size: v ? .28 : .36, ...PF }); }
      pil(_('elle monte deux heures avant le sommeil', 'it rises two hours before sleep'), v ? 0 : 2.4, v ? -4.6 : -3.4, a * en, { size: v ? .3 : .4, ...PM });
    },
    3(t) {
      const v = D.v, a = app(t, SC[3].t0 + .1, .6), pr = app(t, T.pr - .4, 1.0), ac = app(t, T.ac - .3, 1.0);
      const G = D.graphe({ x: v ? .2 : -2.0, y: v ? 1.6 : .6, w: v ? 9.2 : 12.0, h: v ? 5.0 : 5.4, xmin: 7, xmax: 31, ymin: 0, ymax: 1.2, xs: [7, 13, 19, 25, 31], ys: [], size: v ? .3 : .36, fx: q => heure(q), yt: v ? '' : _('la pression de sommeil', 'the sleep pressure') });
      G.axes(a * pr);
      G.trace(h => h < 23 ? .12 + (h - 7) / 16 * .88 : Math.max(.1, 1 - (h - 23) / 8 * .9), SOB, 31, a * pr, { aire: 1, w: .12 });
      if (ac > .2) { const [ax, ay] = G.P(23, 1.0), [bx, by] = G.P(23, 0); D.ligne([[ax, ay + (v ? .3 : .4)], [bx, by]], SON, .09, a * ac, { tirets: [.22, .18] }); D.pill(_('la porte de la nuit', 'the door of the night'), ax - (v ? 1.2 : 1.6), ay + (v ? .8 : 1.0), { al: a * ac, size: v ? .28 : .36, ...PM }); }
      pil(_('elle monte tant que tu es éveillé', 'it builds as long as you are awake'), v ? 0 : -2.0, v ? -2.6 : -3.2, a * pr, { size: v ? .3 : .38, ...PF });
      pil(_('tu t’endors quand les deux sont d’accord', 'you fall asleep when the two agree'), v ? 0 : 6.4, v ? -3.8 : 1.4, a * ac, { size: v ? .3 : .4, ...PV });
    },
    4(t) {
      const v = D.v, a = app(t, SC[4].t0 + .1, .6), un = app(t, T.un - .4, 1.0), td = app(t, T.td - .3, 1.0);
      const y1 = v ? 1.9 : .2, x1 = v ? -2.8 : -7.8, x2 = v ? 2.8 : -1.4;
      SOcadran(x1, y1, v ? 2.0 : 2.3, a * un, { nuit: [20.5, 31], mel: [19.5, 20.5], noms: 0 });
      pil(_('à 8 ans', 'at 8'), x1, y1 - (v ? 2.5 : 2.9), a * un, { size: v ? .3 : .4, ...PV });
      SOcadran(x2, y1, v ? 2.0 : 2.3, a * td, { nuit: [23.5, 31], mel: [22, 23.5], noms: 0 });
      pil(_('à 16 ans', 'at 16'), x2, y1 - (v ? 2.5 : 2.9), a * td, { size: v ? .3 : .4, ...PM });
      D.arrow(x1 + (v ? .8 : 1.0), y1 + (v ? 2.7 : 3.1), x2 + (v ? .8 : 1.0), y1 + (v ? 2.7 : 3.1), a * td, SOM, .12);
      pil(_('1 à 3 heures plus tard', '1 to 3 hours later'), v ? 0 : 4.0, v ? 5.3 : 3.3, a * td, { size: v ? .3 : .4, ...PM });
      pil(_('le besoin de sommeil ne baisse pas', 'the need for sleep does not drop'), v ? 0 : 5.6, v ? -2.4 : .2, a * app(t, T.td + 1.0), { size: v ? .3 : .38, ...PJ });
    },
    5(t) {
      const v = D.v, a = app(t, SC[5].t0 + .1, .6), hu = app(t, T.hu - .4, 1.0), h3 = app(t, T.h3 - .3, 1.0), pe = app(t, T.pe - .3, 1.0);
      const JOURS = _(['lun', 'mar', 'mer', 'jeu', 'ven'], ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);
      const G = D.graphe({ x: v ? .2 : -2.4, y: v ? 2.0 : .6, w: v ? 8.8 : 11.0, h: v ? 4.2 : 5.0, xmin: 0, xmax: 5, ymin: 0, ymax: 11, xs: [], ys: [8, 10], size: v ? .3 : .36, yt: v ? '' : _('heures de sommeil', 'hours of sleep') });
      G.axes(a * hu);
      G.trace([[0, 8], [5, 8]], SOV, 5, a * hu * .7, { tirets: [.2, .16] });
      G.trace([[0, 10], [5, 10]], SOV, 5, a * hu * .7, { tirets: [.2, .16] });
      const H5 = [7.5, 7.0, 6.6, 6.4, 6.0];
      H5.forEach((h, i) => { const k = a * app(t, T.hu + .2 + i * .22, 1.0), [bx, by] = G.P(i + .5, 0), [, ty] = G.P(i + .5, h * app(t, T.hu + .2 + i * .22, 1.0)); H.carte(bx, (by + ty) / 2, (v ? .9 : 1.3), Math.max(.05, ty - by), k, h < 8 ? '#f6b6ab' : '#b9e3c9', .14, 0); D.big(JOURS[i], bx, by - (v ? .42 : .5), v ? .26 : .32, k, { c: '#6b7490', w: 600, note: false }); });
      pil(_('il en faut 8 à 10', '8 to 10 are needed'), v ? 0 : 6.2, v ? -1.0 : 2.6, a * hu, { size: v ? .3 : .4, ...PV });
      pil(_('au Canada : 8,3 h en moyenne', 'in Canada: 8.3 h on average'), v ? 0 : 6.2, v ? -2.2 : 1.2, a * h3, { size: v ? .3 : .38, ...PF });
      pil(_('deux jeunes sur trois y arrivent', 'two young people in three manage it'), v ? 0 : 6.2, v ? -3.4 : -.2, a * h3, { size: v ? .3 : .38, ...PF });
      pil(_('la dette s’additionne', 'the debt adds up'), v ? 0 : 6.2, v ? -4.6 : -1.8, a * pe, { size: v ? .3 : .4, ...KO });
    },
    6(t) {
      const v = D.v, a = app(t, SC[6].t0 + .1, .6), m2 = app(t, T.m2 - .4, 1.0), so = app(t, T.so - .3, 1.0), st = app(t, T.st - .3, 1.0);
      const X = v ? [0, 0, 0] : [-7.6, 0, 7.6], Y = v ? [4.0, .4, -3.4] : [.8, .8, .8];
      SOastre(X[0] - (v ? 2.4 : 1.4), Y[0] + (v ? .5 : 1.6), v ? .42 : .55, a * m2, t);
      H.mod('corps', X[0] + (v ? 1.0 : 1.2), Y[0] - (v ? .2 : .2), v ? .26 : .34, a * m2);
      pil(_('dehors le matin', 'outside in the morning'), X[0], Y[0] - (v ? 1.6 : 2.6), a * m2, { size: v ? .3 : .4, ...PJ });
      SOecran(X[1] - (v ? 1.6 : 1.2), Y[1] + (v ? .3 : .8), v ? .6 : .8, a * so, .25);
      D.ligne([[X[1] - (v ? 2.3 : 2.0), Y[1] + (v ? 1.0 : 1.6)], [X[1] - (v ? .9 : .4), Y[1] - (v ? .4 : 0)]], '#c2410c', .12, a * so);
      SOlit(X[1] + (v ? 1.6 : 2.0), Y[1] + (v ? .2 : .6), v ? .6 : .8, a * so, t);
      pil(_('écrans baissés, chambre sombre', 'screens down, dark room'), X[1], Y[1] - (v ? 1.6 : 2.6), a * so, { size: v ? .3 : .4, ...PM });
      SOcadran(X[2], Y[2] + (v ? .4 : .6), v ? 1.4 : 1.9, a * st, { nuit: [23, 31], mel: [21, 23], h: 23, noms: 0 });
      pil(_('mêmes heures, même la fin de semaine', 'same hours, weekend included'), X[2], Y[2] - (v ? 1.6 : 2.6), a * st, { size: v ? .3 : .4, ...PV });
    },
    bilan(t) {
      const v = D.v, a = app(t, SC.bilan.t0 + .1, .6);
      const P = v ? [[0, 3.5], [0, -.3], [0, -4.0]] : [[-7.8, 0], [0, 0], [7.8, 0]];
      const CW = v ? 10.6 : 7.4, CH = v ? 3.2 : 7.4;
      P.forEach(([x, y], i) => H.carte(x, y, CW, CH, a * app(t, [SC.bilan.t0, T.bh, T.bl][i] - .6), '#f3f6fd', .4, 0));
      const [x0, y0] = P[0], k0 = app(t, SC.bilan.t0 + .2, 1.0);
      SOoeil(x0 - (v ? 3.4 : 2.2), y0 + (v ? 1.0 : 2.2), v ? .3 : .4, a * k0, .6);
      pil(_('capteur : l’œil', 'sensor: the eye'), x0 + (v ? .2 : .6), y0 + (v ? 1.0 : 2.2), a * k0, { size: v ? .28 : .34, ...PF });
      SOcerveau(x0 - (v ? 3.2 : 2.2), y0 - (v ? .1 : .2), v ? .5 : .72, a * k0, { hyp: 1 });
      pil(_('horloge : l’hypothalamus', 'clock: the hypothalamus'), x0 + (v ? .6 : .8), y0 - (v ? .1 : .4), a * k0, { size: v ? .28 : .34, ...PF });
      pil(_('message : la mélatonine', 'message: melatonin'), x0 + (v ? .2 : 0), y0 - (v ? 1.1 : 2.8), a * app(t, T.bm - .2), { size: v ? .28 : .34, ...PM });
      const [x1, y1] = P[1], k1 = a * app(t, T.bh - .4, 1.0);
      pil(_('la pression de sommeil', 'the sleep pressure'), x1 + (v ? .6 : 0), y1 + (v ? .9 : 2.6), k1, { size: v ? .3 : .38, ...PF });
      pil('+', x1 + (v ? .6 : 0), y1 + (v ? .2 : 1.4), k1, { size: v ? .34 : .44, bg: '#ffffff', fg: '#4b5570' });
      pil(_('l’horloge interne', 'the internal clock'), x1 + (v ? .6 : 0), y1 - (v ? .5 : .2), k1, { size: v ? .3 : .38, ...PM });
      pil(_('le même horaire', 'the same schedule'), x1 + (v ? .6 : 0), y1 - (v ? 1.3 : 1.4), k1, { size: v ? .3 : .38, ...PV });
      SOlit(x1 - (v ? 3.9 : 0), y1 - (v ? .2 : 3.0), v ? .45 : .7, k1, t);
      const [x2, y2] = P[2], k2 = a * app(t, T.bl - .4, 1.0);
      SOastre(x2 - (v ? 3.2 : 1.9), y2 + (v ? .7 : 2.0), v ? .42 : .55, k2, t);
      pil(_('ton horloge a reculé', 'your clock has moved back'), x2 + (v ? .8 : 1.0), y2 + (v ? .7 : 2.0), k2, { size: v ? .3 : .38, ...PM });
      pil(_('la lumière du matin la ramène', 'morning light brings it back'), x2, y2 - (v ? .7 : .4), k2, { size: v ? .3 : .38, ...PJ });
      if (!v) SOcadran(x2, y2 - 2.4, 1.2, k2, { nuit: [22.5, 30.5], mel: [20.5, 22.5], noms: 0 });
    }
  };
}
