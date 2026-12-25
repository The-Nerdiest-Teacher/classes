H.charge('cerveau_coupe corps coeur poumons globule coureur');
/* where each region sits inside the picture of the cut brain, in picture units */
const CVD = { cortex: [-1.05, 1.3], calleux: [-.4, .6], thalamus: [-.45, -.02], hypo: [-.29, -.37], hyp2: [-.63, -.95], tronc: [.6, -1.7], cervelet: [1.3, -.86] };
const CVP = { cortex: [[-1.25, 1.2, .95], [.1, 1.45, .95], [1.3, .9, .85], [-1.6, .15, .8]], calleux: [[-.45, .58, .5], [.35, .62, .45]], thalamus: [[-.45, -.02, .5]], hypo: [[-.29, -.37, .34]], hyp2: [[-.63, -.95, .3]], tronc: [[.45, -1.15, .42], [.62, -1.95, .46]], cervelet: [[1.3, -.86, .78]] };
const CVC = { cortex: '#0a7d73', calleux: '#6b7a99', thalamus: '#2c7fd8', hypo: '#8a4fe0', hyp2: '#c2338f', tronc: '#d8472e', cervelet: '#157a45' };
const CVN = { cortex: ['cortex', 'cortex'], calleux: ['corps calleux', 'corpus callosum'], thalamus: ['thalamus', 'thalamus'], hypo: ['hypothalamus', 'hypothalamus'], hyp2: ['hypophyse', 'pituitary'], tronc: ['tronc cérébral', 'brainstem'], cervelet: ['cervelet', 'cerebellum'] };
/* the brain, cut in two. k = how lit each region is, by name */
function cerv(x, y, s, al, k = {}, t = 0) {
  if (al < .02) return;
  const b = 1 + .06 * Math.sin(t * 2.2);
  for (const n in CVP) { const q = cl(k[n] || 0); if (q > .03) for (const [bx, by, r] of CVP[n]) H.halo(x + s * bx, y + s * by, r * s * 1.5 * b, CVC[n], .5 * q * al); }
  H.mod('cerveau_coupe', x, y, s, al);
  for (const n in CVP) { const q = cl(k[n] || 0); if (q > .03) for (const [bx, by, r] of CVP[n]) H.halo(x + s * bx, y + s * by, r * s * 1.1, CVC[n], .4 * q * al); }
}
const CVpt = (x, y, s, n) => [x + s * CVD[n][0], y + s * CVD[n][1]];
/* a dashed line from a region to a label */
function CVet(x, y, s, n, px, py, txt, al, size) {
  if (al < .02) return; const p = CVpt(x, y, s, n), dx = px > p[0] ? -.1 : .1;
  D.ligne([p, [px + dx * 8, py]], CVC[n], .055, al * .7, { tirets: [.22, .18] });
  H.disque(p[0], p[1], .17, '#ffffff', al); H.disque(p[0], p[1], .12, CVC[n], al);
  D.pill(txt, px, py, { al, size, bg: '#ffffff', fg: CVC[n] });
}
/* a heart that beats, lungs that breathe */
const CVcoeur = (x, y, s, al, k, t) => H.mod('coeur', x, y, s * (1 + .09 * k * Math.max(0, Math.sin(t * 5.2))), al);
const CVpoum = (x, y, s, al, k, t) => H.mod('poumons', x, y, s * (1 + .07 * k * Math.sin(t * 1.9)), al);
const PLANCHES = { coupe: H.planche(() => { cerv(-.4, -.2, 1.6, 1, { cortex: .5, thalamus: .5, hypo: .55, hyp2: .55, tronc: .5, cervelet: .5 }, 0); }) };

function creerFilm({ at, SC, _, LG }) {
  const T = {
    de: at(0, 0, 'deux'), vi: at(0, 0, 'vingt'), ja: at(0, 1, 'jamais'), cs: at(0, 2, 'consigne'),
    co: at(1, 0, 'cortex'), ca: at(1, 0, 'calleux'), th: at(1, 1, 'thalamus'), hy: at(1, 1, 'hypothalamus'), tr: at(1, 2, 'tronc'), ce: at(1, 2, 'cervelet'),
    th2: at(2, 0, 'thalamus'), cc: at(2, 1, 'consciente'), de2: at(2, 2, 'decides'),
    t37: at(3, 0, 'trentesept'), so: at(3, 0, 'sommeil'), ne: at(3, 1, 'nerfs'), hp: at(3, 2, 'hypophyse'),
    ry: at(4, 0, 'rythme'), re: at(4, 0, 'respiration'), c2: at(4, 1, 'co2'), ic: at(4, 2, 'ici'),
    vr: at(5, 0, 'vraiment'), eq: at(5, 1, 'equilibre'), al: at(5, 2, 'alcool'),
    rs: at(6, 0, 'reserve'), mi: at(6, 0, 'minutes'), av: at(6, 1, 'avc'), vt: at(6, 2, 'vite'),
    bh: at('bilan', 0, 'hypothalamus'), be: at('bilan', 0, 'equilibre'), bc: at('bilan', 1, 'consignes'), br: at('bilan', 1, 'respiration'), bs: at('bilan', 2, 'sang')
  };
  const pil = (s, x, y, al, o = {}) => D.pill(s, x, y, { al, size: .42, ...o });
  const PC = { bg: '#ffd9cf', fg: '#8c2614' }, PF = { bg: '#d6e4ff', fg: '#1b3f8f' }, PV = { bg: '#d5f2e1', fg: '#0a5a33' }, PM = { bg: '#e7ddff', fg: '#4b2a9e' }, PJ = { bg: '#ffe7bf', fg: '#7a4500' }, KO = { bg: '#ffd0ca', fg: '#96170f' };
  /* a track with a part of it filled: what share the brain takes */
  const part = (x, y, w, k, c, al, nom, val) => {
    H.carte(x, y, w, .5, al * .9, '#e4e9f3', .22, 0);
    H.carte(x - w / 2 + w * k / 2, y, Math.max(.22, w * k), .5, al, c, .22, 0);
    D.big(nom, x - w / 2, y + .72, D.v ? .32 : .38, al, { al: 'left', c: '#4b5570', w: 600 });
    D.big(val, x + w / 2 - .3, y, D.v ? .3 : .36, al, { al: 'right', c, w: 750, note: false });
  };

  return {
    0(t) {
      const v = D.v, a = app(t, .15, .6);
      const bx = v ? 0 : -7.6, by = v ? 3.0 : .2, bs = v ? .95 : 1.4;
      cerv(bx, by, bs, a, { cortex: .35 + .2 * Math.sin(t * 1.5), thalamus: .35, hypo: .5, tronc: .45 + .2 * Math.sin(t * 1.5 + 2), cervelet: .35 }, t);
      D.ring(bx, by, (1.8 + (t % 2.4) * 1.3) * bs, a * .22 * (1 - (t % 2.4) / 2.4), '#8a4fe0', .07);
      const px = v ? 0 : 3.4, pw = v ? 8.6 : 7.4;
      part(px, v ? .6 : 2.6, pw, .02, '#8a4fe0', a * app(t, T.de - .5), _('toute ta masse', 'all of your mass'), '2 %');
      part(px, v ? -1.3 : 1.0, pw, .20, '#d8472e', a * app(t, T.vi - .5), _('toute l’énergie tirée du glucose', 'all the energy drawn from glucose'), '20 %');
      const k = app(t, T.ja - .4, 1.0), cy = v ? -3.6 : -1.8;
      if (k > .02) {
        H.carte(px, cy, v ? 10.4 : 7.4, v ? 3.4 : 4.2, k * a, '#eef2fb', .3, 0);
        D.big(_('pendant que tu dors, il règle', 'while you sleep, it sets'), px, cy + (v ? 1.3 : 1.3), v ? .34 : .4, k * a, { c: '#4b5570', w: 600 });
        [[_('37 °C', '37 °C'), PM], [_('l’eau du sang', 'the water in your blood'), PF], [_('le rythme du cœur', 'your heart rate'), PC]].forEach(([s, o], i) =>
          pil(s, px, cy + (v ? .5 : .4) - i * (v ? .78 : .85), k * a, { size: v ? .3 : .38, ...o }));
      }
      pil(_('une consigne par région', 'one set point per region'), bx, v ? 5.3 : 3.3, a * app(t, T.cs - .3), { size: v ? .34 : .42, ...PV });
    },
    1(t) {
      const v = D.v, a = app(t, SC[1].t0 + .1, .6);
      const bx = v ? -.2 : -5.6, by = v ? .9 : -.2, bs = v ? 1.2 : 1.7;
      const K = { cortex: app(t, T.co - .3), calleux: app(t, T.ca - .3), thalamus: app(t, T.th - .3), hypo: app(t, T.hy - .3), hyp2: app(t, T.hy - .1), tronc: app(t, T.tr - .3), cervelet: app(t, T.ce - .3) };
      cerv(bx, by, bs, a, K, t);
      const sz = v ? .32 : .4;
      const L_ = v
        ? { cortex: [-2.7, 5.0], calleux: [2.8, 4.0], thalamus: [3.2, 2.4], hypo: [-3.0, 1.2], hyp2: [-3.1, -.4], cervelet: [3.1, -1.5], tronc: [-1.0, -4.4] }
        : { cortex: [3.4, 3.3], calleux: [3.4, 2.0], thalamus: [3.4, .7], hypo: [3.4, -.6], cervelet: [3.4, -1.9], hyp2: [3.4, -3.2], tronc: [-1.6, -3.9] };
      for (const n in L_) CVet(bx, by, bs, n, L_[n][0], L_[n][1], _(CVN[n][0], CVN[n][1]), a * K[n], sz);
    },
    2(t) {
      const v = D.v, a = app(t, SC[2].t0 + .1, .6), m = app(t, T.th2 - .4, 1.2), c = app(t, T.cc - .3, 1.0), d = app(t, T.de2 - .3, 1.0);
      const bx = v ? 0 : -6.4, by = v ? 2.6 : .2, bs = v ? 1.0 : 1.4;
      cerv(bx, by, bs, a, { thalamus: m, cortex: c }, t);
      const p0 = [bx - 1.5 * bs, by - (v ? 2.6 : 2.2) * bs], th = CVpt(bx, by, bs, 'thalamus'), co = CVpt(bx, by, bs, 'cortex');
      const N1 = [p0, [th[0] - .7 * bs, th[1] - 1.1 * bs], th];
      H.tube(N1, .17, H.NERF, a * .9, { mat: 1 }); H.points(H.fil(N1), t, a * m, '#2c7fd8', { n: 5, v: .35, r: .1 });
      pil(_('la peau a mesuré le froid', 'the skin measured the cold'), p0[0] + (v ? .1 : 1.2), p0[1] - (v ? .9 : .7), a, { size: v ? .3 : .38, ...PF });
      const N2 = [th, [th[0] - .3 * bs, th[1] + 1.2 * bs], co];
      H.tube(N2, .17, H.NERF, a * m * .9, { mat: 1 }); H.points(H.fil(N2), t, a * c, '#0a7d73', { n: 4, v: .4, r: .1 });
      pil(_('le thalamus trie', 'the thalamus sorts'), v ? 3.0 : bx + 2.9, v ? 1.7 : -.9, a * m, { size: v ? .3 : .38, ...PF });
      pil(_('tu sens le froid, et tu sais où', 'you feel the cold, and you know where'), v ? 0 : bx + 1.4, v ? 5.2 : 3.4, a * c, { size: v ? .32 : .4, bg: '#d9f2ee', fg: '#0a5a4f' });
      const hx = v ? -2.6 : 4.4, hy = v ? -3.6 : -.4, hs = v ? .3 : .42;
      H.mod('corps', hx, hy, hs, a * d);
      H.carte(hx, hy + 2.3 * hs, 3.0 * hs, 3.6 * hs, a * d * .85, '#5d7fc0', .3 * hs, 0);
      pil(_('tu décides : le manteau', 'you decide: the coat'), hx + (v ? 4.2 : 2.8), hy + (v ? .8 : 1.6), a * d, { size: v ? .3 : .38, ...PJ });
      pil(_('un comportement, un effecteur', 'a behaviour, an effector'), hx + (v ? 4.0 : 2.8), hy - (v ? .9 : 1.8), a * app(t, T.de2 + .6), { size: v ? .3 : .38, ...PV });
    },
    3(t) {
      const v = D.v, a = app(t, SC[3].t0 + .1, .6), s1 = app(t, T.t37 - .4, 1.0), n = app(t, T.ne - .3, 1.0), h = app(t, T.hp - .3, 1.0);
      const bx = v ? -1.6 : -7.2, by = v ? 3.2 : .6, bs = v ? .85 : 1.25;
      cerv(bx, by, bs, a, { hypo: .4 + .6 * s1, hyp2: h }, t);
      const cx = v ? 0 : 1.2, cw = v ? 2.5 : 3.0;
      [[_('37 °C', '37 °C'), PM], [_('l’eau du sang', 'the water in the blood'), PF], [_('la faim', 'hunger'), PJ], [_('le sommeil', 'sleep'), PV]].forEach(([s, o], i) => {
        const k = a * app(t, T.t37 - .5 + i * .35, .8);
        pil(s, v ? -2.9 + (i % 2) * 5.8 : cx - cw * 1.5 + i * cw, v ? .9 - Math.floor(i / 2) * .95 : 3.3, k, { size: v ? .3 : .38, ...o });
      });
      pil(_('les consignes du corps', 'the body’s set points'), v ? 0 : bx, v ? 1.9 : 3.7, a * s1, { size: v ? .32 : .4, ...PM });
      const yn = v ? -1.6 : .6, yh = v ? -4.0 : -2.4, px = v ? 0 : cx;
      const F1 = [[px - (v ? 4.6 : 6.0), yn], [px - (v ? 1.0 : 1.4), yn + .25], [px + (v ? 4.4 : 5.6), yn]];
      H.tube(F1, .18, H.NERF, a * n, { mat: 1 }); H.points(H.fil(F1), t, a * n, '#2c7fd8', { n: 6, v: .55, r: .11 });
      pil(_('les nerfs : moins d’une seconde', 'the nerves: less than a second'), px, yn + (v ? .95 : 1.0), a * n, { size: v ? .3 : .38, ...PF });
      const F2 = [[px - (v ? 4.6 : 6.0), yh], [px - (v ? 1.0 : 1.4), yh - .25], [px + (v ? 4.4 : 5.6), yh]];
      H.tube(F2, .34, H.SANG, a * h, { mat: 1 }); H.points(H.fil(F2), t, a * h, '#8a4fe0', { n: 5, v: .18, r: .14 });
      pil(_('l’hypophyse : des hormones, pour des heures', 'the pituitary: hormones, for hours'), px, yh - (v ? .95 : 1.0), a * h, { size: v ? .3 : .38, ...PM });
    },
    4(t) {
      const v = D.v, a = app(t, SC[4].t0 + .1, .6), r = app(t, T.ry - .4, 1.0), re = app(t, T.re - .3, 1.0), c2 = app(t, T.c2 - .3, 1.2), ic = app(t, T.ic - .3, 1.0);
      const bx = v ? -1.4 : -7.6, by = v ? 3.0 : .2, bs = v ? .85 : 1.25;
      cerv(bx, by, bs, a, { tronc: .5 + .5 * Math.max(r, re) }, t);
      const tp = CVpt(bx, by, bs, 'tronc');
      const hx = v ? -2.4 : 1.6, hy = v ? -.4 : 1.4, px2 = v ? 2.2 : 6.6;
      CVcoeur(hx, hy, v ? .5 : .62, a * r, r, t);
      const A1 = [tp, [L(tp[0], hx, .5), L(tp[1], hy, .5) + .8], [hx, hy + (v ? 1.0 : 1.3)]];
      H.tube(A1, .14, H.NERF, a * r * .8, { mat: 1 }); H.points(H.fil(A1), t, a * r, '#d8472e', { n: 4, v: .5, r: .09 });
      pil(_('le rythme du cœur', 'the heart rate'), hx, hy - (v ? 1.3 : 1.6), a * r, { size: v ? .3 : .38, ...PC });
      CVpoum(px2, hy, v ? .5 : .62, a * re, re, t);
      pil(_('la respiration', 'breathing'), px2, hy - (v ? 1.3 : 1.6), a * re, { size: v ? .3 : .38, ...PF });
      const cy = v ? -3.3 : -2.2;
      for (let i = 0; i < 5; i++) { const q = ((t * .3 + i / 5) % 1); H.ion('CO₂', (v ? -3.2 : 1.4) + i * (v ? 1.6 : 1.9), cy + q * (v ? .9 : 1.2), a * c2 * Math.min(1, q * 6, (1 - q) * 4), v ? .95 : 1.15); }
      pil(_('trop de CO₂ : tu respires plus vite', 'too much CO₂: you breathe faster'), v ? 0 : 4.6, cy - (v ? 1.0 : 1.4), a * c2, { size: v ? .3 : .4, ...PJ });
      pil(v ? _('avaler, tousser : d’ici aussi', 'swallowing, coughing: from here') : _('avaler, tousser, cligner : d’ici aussi', 'swallowing, coughing, blinking: from here too'), v ? 0 : -6.0, v ? -5.2 : -3.4, a * ic, { size: v ? .3 : .38, ...PV });
    },
    5(t) {
      const v = D.v, a = app(t, SC[5].t0 + .1, .6), vr = app(t, T.vr - .4, 1.0), eq = app(t, T.eq - .3, 1.2), al2 = app(t, T.al - .3, 1.0);
      const bx = v ? -1.4 : -7.4, by = v ? 3.2 : .4, bs = v ? .82 : 1.2;
      cerv(bx, by, bs, a, { cervelet: .5 + .5 * eq, cortex: .35 * vr }, t);
      const cx = v ? 0 : 2.6, cy = v ? 1.4 : 1.9;
      pil(_('l’ordre du cortex : « marche »', 'the cortex orders: "walk"'), cx, cy + (v ? .9 : .9), a * vr, { size: v ? .3 : .38, bg: '#d9f2ee', fg: '#0a5a4f' });
      pil(_('le geste réel, mesuré', 'the real movement, measured'), cx, cy - (v ? .9 : .9), a * vr, { size: v ? .3 : .38, ...PF });
      D.arrow(cx - (v ? 3.0 : 4.0), cy + .5, cx - (v ? 3.0 : 4.0), cy - .5, a * vr * app(t, T.vr + .4), '#157a45', .1);
      pil(_('le cervelet compare, puis corrige', 'the cerebellum compares, then corrects'), cx, cy - (v ? 2.1 : 2.2), a * eq, { size: v ? .3 : .4, ...PV });
      const wx = v ? 0 : 7.6, wy = v ? -2.8 : -.4, ws = v ? .2 : .4, wob = L(.06, .5, al2) * Math.sin(t * 3.4), sol = wy - 6.45 * ws;
      D.ligne([[wx - (v ? 1.7 : 2.4), sol], [wx + (v ? 1.7 : 2.4), sol]], '#8a93ab', .12, a * eq);
      H.mod('corps', wx + wob * .6, wy, ws, a * eq, wob * .12);
      pil(al2 > .4 ? _('avec de l’alcool, ça vacille', 'with alcohol, it wobbles') : _('tu marches droit', 'you walk straight'), wx, sol - (v ? .8 : .9), a * eq, { size: v ? .3 : .38, ...(al2 > .4 ? KO : PV) });
    },
    6(t) {
      const v = D.v, a = app(t, SC[6].t0 + .1, .6), rs = app(t, T.rs - .4, 1.0), av = app(t, T.av - .3, 1.0), vt = app(t, T.vt - .3, 1.0);
      const bx = v ? -1.2 : -6.8, by = v ? 3.0 : .4, bs = v ? .9 : 1.3;
      const mort = cl(av * 1.2);
      cerv(bx, by, bs, a, { cortex: .4 * (1 - mort) }, t);
      const V = [[bx - 2.6 * bs, by - 1.4 * bs], [bx - 1.0 * bs, by + .2 * bs], [bx - .2 * bs, by + 1.4 * bs]];
      H.tube(V, .3, H.SANG, a, { mat: 1 });
      const F = H.fil(V); H.globules(F, t, { n: 5, v: .07 * (1 - mort), r: .13, al: a, max: mort > .3 ? .5 : 1 });
      if (mort > .05) { const q = H.sur(F, .55); H.disque(q[0], q[1], .34, '#4b2235', a * mort); }
      if (mort > .05) { H.halo(bx - .9 * bs, by + 1.5 * bs, 1.7 * bs, '#5c6880', .75 * a * mort); H.halo(bx + .3 * bs, by + 1.6 * bs, 1.5 * bs, '#5c6880', .6 * a * mort); }
      pil(_('un vaisseau bouché', 'a blocked vessel'), bx - (v ? 1.6 : 2.2), by - (v ? 2.4 : 2.6), a * av, { size: v ? .3 : .38, ...KO });
      pil(_('aucune réserve : quelques minutes', 'no reserve: a few minutes'), v ? 0 : bx + .4, v ? 5.3 : 3.4, a * rs, { size: v ? .32 : .4, ...PJ });
      const cx = v ? 0 : 5.4, cy = v ? -1.6 : .4, cw = v ? 9.6 : 10.2, ch = v ? .95 : 1.05;
      [[_('V — visage affaissé', 'F — face drooping'), 0], [_('I — incapacité à lever les bras', 'A — arm weakness'), 1], [_('T — trouble de la parole', 'S — speech trouble'), 2], [_('E — extrême urgence : 9-1-1', 'T — time to call 9-1-1'), 3]].forEach(([s, i]) => {
        const k = a * app(t, T.vt - .4 + i * .45, .8);
        H.carte(cx, cy - i * ch, cw, ch * .88, k, i === 3 ? '#ffd0ca' : '#ffffff', .24, 0);
        D.big(s, cx - cw / 2 + .4, cy - i * ch, v ? .32 : .4, k, { al: 'left', c: i === 3 ? '#96170f' : '#3a4664', w: 650 });
      });
      pil(v ? _('4 h 30 pour agir', '4.5 hours to act') : _('quatre heures et demie pour agir', 'four and a half hours to act'), cx, cy - 3 * ch - (v ? .95 : 1.0), a * app(t, T.vt + 1.2), { size: v ? .3 : .38, ...PF });
    },
    bilan(t) {
      const v = D.v, a = app(t, SC.bilan.t0 + .1, .6);
      const P = v ? [[0, 3.4], [0, -.6], [0, -4.2]] : [[-7.6, 0], [0, 0], [7.6, 0]];
      const CW = v ? 10.6 : 7.2, CH = v ? 3.4 : 7.4;
      P.forEach(([x, y], i) => H.carte(x, y, CW, CH, a * app(t, [SC.bilan.t0, T.bc, T.bs][i] - .6), '#f3f6fd', .4, 0));
      const [x0, y0] = P[0], k0 = app(t, SC.bilan.t0 + .2, 1.0);
      cerv(v ? x0 - 3.1 : x0, v ? y0 - .1 : y0 + 1.5, v ? .62 : 1.0, a * k0, { cortex: .5, thalamus: .5, hypo: .55, hyp2: .5, tronc: .5, cervelet: .5 }, t);
      if (v) { ['cortex', 'thalamus', 'hypo', 'tronc', 'cervelet'].forEach((n, i) => pil(_(CVN[n][0], CVN[n][1]), x0 + 2.5, y0 + .9 - i * .58, a * k0, { size: .28, bg: '#ffffff', fg: CVC[n] })); }
      else { ['cortex', 'thalamus', 'hypo', 'tronc', 'cervelet'].forEach((n, i) => pil(_(CVN[n][0], CVN[n][1]), x0 - 2.3 + (i % 2) * 4.6, y0 - 1.6 - Math.floor(i / 2) * .85, a * k0, { size: .32, bg: '#ffffff', fg: CVC[n] })); }
      pil(_('chaque région tient un morceau', 'each region holds a piece'), x0, v ? y0 + 1.5 : y0 + 3.2, a * app(t, T.be - .4), { size: v ? .3 : .38, ...PV });
      const [x1, y1] = P[1], k1 = a * app(t, T.bc - .4, 1.0);
      pil(_('l’hypothalamus garde les consignes', 'the hypothalamus keeps the set points'), x1, y1 + (v ? 1.15 : 2.9), k1, { size: v ? .3 : .38, ...PM });
      [[_('37 °C', '37 °C'), PM], [_('l’eau', 'water'), PF], [_('la faim', 'hunger'), PJ]].forEach(([s, o], i) => pil(s, x1 + (i - 1) * (v ? 2.9 : 2.2), y1 + (v ? .35 : 1.6), k1, { size: v ? .28 : .34, ...o }));
      const k2 = a * app(t, T.br - .3, 1.0);
      CVcoeur(x1 - (v ? 2.4 : 1.9), y1 - (v ? 1.75 : -.1), v ? .3 : .52, k2, 1, t); CVpoum(x1 + (v ? 2.4 : 1.9), y1 - (v ? 1.75 : -.1), v ? .3 : .52, k2, 1, t);
      pil(v ? _('le tronc : cœur et respiration', 'the brainstem: heart and breathing') : _('le tronc tient le cœur et la respiration', 'the brainstem holds heart and breathing'), x1, y1 - (v ? .55 : 2.6), k2, { size: v ? .3 : .38, ...PC });
      const [x2, y2] = P[2], k3 = a * app(t, T.bs - .4, 1.0);
      const V2 = [[x2 - (v ? 3.4 : 2.2), y2 + (v ? .9 : 2.4)], [x2 - (v ? 1.4 : .6), y2 + (v ? .2 : 1.2)], [x2 + (v ? .6 : .9), y2 + (v ? .9 : 2.2)]];
      H.tube(V2, .28, H.SANG, k3, { mat: 1 }); H.globules(H.fil(V2), t, { n: 4, v: .06, r: .12, al: k3 });
      pil(_('tout dépend du sang', 'everything depends on the blood'), x2 + (v ? 2.4 : .2), y2 + (v ? .9 : .4), k3, { size: v ? .3 : .38, ...KO });
      pil(_('VITE, et 9-1-1', 'FAST, and 9-1-1'), x2, y2 - (v ? 1.2 : 1.8), a * app(t, T.bs + .7), { size: v ? .34 : .44, ...KO });
    }
  };
}
