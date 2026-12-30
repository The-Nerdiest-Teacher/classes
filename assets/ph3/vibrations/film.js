charger({ vbcoeur: '/bio/outils/corps/coeur.webp' });
/* the swing of the lesson: 1.55 m of chain, one cycle in 2.5 s, let go at 22 degrees */
const VBT = 2.5, VBL = 1.55, VBa = 22, VBor = '#c25000', VBro = '#c9187a', VBve = '#12884f';
/* a wall at the top that holds springs and strings: (x, y) = the point where they are tied, w = its width */
const VBappui = (x, y, w, al = 1) => { D.plaque(x, y + .24, w, .34, '#7c879e', al, .05); D.plaque(x, y + .37, w, .09, '#a3adc1', al, .04); D.plaque(x, y + .03, .24, .14, '#4b5470', al, .03); };
/* a brass mass (its middle at (x, y), w x h) that hangs from a spring tied at (x, y1). o.raide = 1: a stiffer spring, dark and thick */
function VBmasse(x, y1, y, w, h, o = {}) {
  const al = o.al ?? 1; if (al < .01) return; const e = h / 2 + w * .44, r = o.raide; VBappui(x, y1, o.l || 1.9, al);
  if (r) { D.groupe(al, () => { Dc.ressort([x, y1], [x, y + e], 7, .74, 1, '#3f4660'); Dc.ressort([x + .045, y1], [x + .045, y + e], 7, .74, 1, '#565f80'); }); } else Dc.ressort([x, y1], [x, y + e], o.n || 11, .58, al);
  C5.laiton(x, y, w, h, 0, { al }); if (o.txt) D.big(o.txt, x, y - .02, o.size || .42, al, { w: 750, c: '#4a3205', note: false });
}
/* a pencil lying from the mass (x1) to the paper: its point at (x0, y) */
const VBcrayon = (x0, x1, y, al = 1) => { D.ligne([[x0 + .30, y + .11], [x1, y + .11], [x1, y - .11], [x0 + .30, y - .11]], '#e9a917', 0, al, { ferme: 1, plein: '#ffc22e' }); D.ligne([[x0 + .30, y], [x1, y]], '#e59f00', .07, al); D.ligne([[x0, y], [x0 + .30, y + .11], [x0 + .30, y - .11]], '#f2d6ab', 0, al, { ferme: 1, plein: '#f2d6ab' }); D.ligne([[x0, y], [x0 + .11, y + .04], [x0 + .11, y - .04]], '#23222e', 0, al, { ferme: 1, plein: '#23222e' }); D.plaque(x1 - .02, y, .10, .24, '#8a93a8', al, .02); };
/* a playground behind the swing: sky, grass, two trees */
const VBparc = (y, z, al = 1, k = 1) => { const b = D.bords; Dc.ciel('jour', al, { y }); Dc.nuage(b.l + 2.2, b.h - 1.2, 2.4, al * .9); Dc.nuage(b.r - 1.6, b.h - 2.1, 2.0, al * .8); Dc.collines(y, 1.5, al); if (k) { Dc.arbre(b.l + 1.1, y, z * .62, { al }); Dc.arbre(b.r - .9, y, z * .52, { al }); } Dc.sol(y, 'herbe', al); };

const PLANCHES = {
  /* the paper with its curve, for "nommer" */
  courbe(d) {
    Dc.sur(d, () => {
      const y0 = -.2, A = 1.7, T = 4.4, f = x => y0 + A * Math.cos(2 * Math.PI * (x - 2.9) / T), g = '#8a93a8', lien = (a, b) => D.ligne([a, b], INK, .05, 1);
      D.plaque(0, 0, 40, 40, '#eef2f8', 1, 0); D.plaque(-1.0, y0 - .05, 14.4, 4.7, '#14102a', .10, .04); D.plaque(-1.06, y0, 14.4, 4.7, '#ffffff', 1, .04);
      for (let x = -8.0; x < 6.1; x += .5) D.ligne([[x, y0 - 2.35], [x, y0 + 2.35]], '#dbe6f5', .028); for (let j = -4; j <= 4; j++) D.ligne([[-8.26, y0 + j * .5], [6.14, y0 + j * .5]], '#dbe6f5', .028);
      D.ligne([[-8.26, y0], [8.8, y0]], g, .06, 1, { tirets: 1 }); D.ligne(Array.from({ length: 200 }, (_, i) => { const x = L(-7.0, 6.2, i / 199); return [x, f(x)]; }), On.C.A, .11);
      for (const x of [-5.9, -1.5]) D.ligne([[x, 1.55], [x, 2.35]], VBor, .05, 1, { tirets: 1 }); Dc.cote(-5.9, 2.15, -1.5, 2.15, '', 1, { c: VBor, w: .09 });
      D.ligne([[-5.9, 1.5], [-7.7, 1.5]], VBve, .05, 1, { tirets: 1 }); Dc.cote(-7.45, y0, -7.45, 1.5, '', 1, { c: VBve, w: .09 });
      const xm = 7.35, yp = f(6.2); VBmasse(xm, 3.45, yp, .95, 1.25, { l: 2.2 }); VBcrayon(6.2, xm - .47, yp); lien([2.9, 2.45], [2.9, 1.62]); D.ball_([2.9, 1.5], .11, INK, 1); lien([.7, -2.7], [.7, -2.02]); D.ball_([.7, -1.9], .11, INK, 1); lien([8.2, -1.1], [8.45, y0 - .05]);
    });
  }
};

/* the picture of the list: the mass writes its own curve */
function VBimage() {
  const y0 = -.3, A = 2.3, v = 2.0, T = 1.6, t = 4.45 * T, f = s => -A * Math.cos(2 * Math.PI * s / T), P = On.papier(2.6, y0, 14.5, 7.2, f, t, { v, w: .17, reste: 1.0, plume: 0 }); D.ligne([[-12, y0], [2.4, y0]], '#8a93a8', .05, .7, { tirets: 1 }); VBmasse(6.6, 6.2, P[1], 2.4, 3.0, { l: 5, n: 9 }); VBcrayon(P[0], 5.42, P[1]);
}

function creerFilm({ at, SC, _, LG }) {
  const { vu, scn, lab, C, P } = Dc, nb = (v, d) => Dc.nb(v, d), q = (v, d, u) => Dc.q(v, d, u), pc = c => (s, al) => ({ t: s, c, w: 780, al: al == null ? undefined : Math.max(.001, al) }), pT = pc(VBor), pf = pc(VBro), pA = pc(VBve), P2 = 2 * Math.PI;
  const ici = (i, t) => { const s = SC[i].t0; return { v: D.v, s, al: scn(t, s), T: (j, m, p = 0) => at(i, j, m) + p, k: (j, m, d = .3, e = .2) => seg(t, at(i, j, m) - d, at(i, j, m) + e), b: j => SC[i].beats[j].t0 }; };
  const fin = i => SC[i + 1] ? SC[i + 1].t0 : SC.bilan.t0;
  /* the swing at a point of its cycle: n = cycles done since it was on the left. Gives [angle, legs] */
  const bal = n => [-VBa * Math.cos(P2 * n), .35 + .55 * Math.sin(P2 * n)];
  const balance = (x, y, z, n, o = {}) => { const [a, e] = bal(n); return On.balancoire(x, y, z, a, { L: VBL, qui: 1, elan: e, ...o }); };
  /* the ring that counts a cycle: k from 0 to 1. The first half, there, is blue; the second, back, is orange */
  const compteur = (x, y, r, k, al, s) => { if (al < .01) return; D.ring(x, y, r, al, '#dbe2ee', r * .26); const arc = (a, b, c) => { if (b > a + .002) D.ligne(Array.from({ length: 41 }, (_, i) => { const w = Math.PI / 2 - P2 * L(a, b, i / 40); return [x + r * Math.cos(w), y + r * Math.sin(w)]; }), c, r * .26, al); }; arc(0, Math.min(k, .5), C.v); arc(.5, k, On.C.deux); if (s) D.big(s, x, y, r * .42, al, { w: 780, note: false }); };
  const coeur = (x, y, w, t) => { const p = mod(t * 1.2, 1), b = 1 + .085 * Math.exp(-(((p - .12) / .06) ** 2)) - .05 * Math.exp(-(((p - .32) / .09) ** 2)); D.pic('vbcoeur', x, y, w * b); };

  return {
    0(t) {
      const { v, al, T, k, b } = ici(0, t), kb = seg(t, b(1) - .5, b(1) + .5), W = v ? [0, 3.2, 10.8, 5.0] : [-5.25, .75, 10.1, 6.5], V = v ? [0, -2.0, 10.8, 5.0] : [5.25, .75, 10.1, 6.5], f = k(0, 'flou', .5, .5), y = .16 * Math.sin(t * 1.7);
      if (kb > .01) Dc.vue(...V, al * kb, (w, h) => { const s = -h / 2 + .55, z = v ? 2.15 : 2.7; VBparc(s, z, 1, 1); balance(-.1, s, z, (t - T(1, 'revenir') - .2) / VBT + 4); });
      C5.fenetre(kb, W, al, (w, h) => {
        Dc.ciel('jour'); Dc.nuage(-w * .30, h * .30, w * .22, .9); Dc.nuage(w * .27, h * .37, w * .17, .8); Dc.collines(-h / 2 + .4, 1.6); const l = v ? L(4.6, 3.5, kb) : L(5.0, 3.9, kb), x = v ? -1.5 : -2.0;
        On.colibri(x, y + (v ? .3 : .25), l, { q: t * 1.7, flou: f > .5 ? 1 : 0, fleur: 1 }); Dc.mot(f > .5 ? _('60 battements par seconde', '60 beats per second') : _('au ralenti', 'in slow motion'), 0, L(v ? -3.7 : -3.3, -h / 2 + .55, kb), v ? .50 : .56, Math.abs(f - .5) * 2, { w: 750 });
      });
      [['période', 'period'], ['fréquence', 'frequency'], ['amplitude', 'amplitude']].forEach((n, i) => { const u = seg(t, T(2, 'trois') - .2 + i * .45, T(2, 'trois') + .3 + i * .45); if (u > .01) lab(_(...n), v ? [-3.55, .05, 3.65][i] : [-5.6, 0, 5.6][i], v ? -5.15 : -3.35, al * u, [P.orange, P.rose, P.vert][i], v ? .50 : .66); });
    },
    1(t) {
      const { v, al, T, k, b, s } = ici(1, t), z = v ? 2.75 : 3.15, x = v ? 0 : -3.7, y = v ? -1.95 : -3.7, t2 = b(2) + .15, tr = Math.max(t2 + VBT / 2 + .1, T(3, 'cycle') - .15), n = t < t2 ? (t - t2) / VBT : t < t2 + VBT / 2 ? (t - t2) / VBT : t < tr ? .5 : .5 + (t - tr) / VBT, eq = vu(t, T(0, 'equilibre') - .3, b(2) - .1), H = y + (VBL + .48) * z;
      D.groupe(al, () => {
        VBparc(y, z, 1, 0); if (!v) { Dc.arbre(-9.3, y, 1.9); Dc.arbre(9.6, y, 1.6); } balance(x, y, z, mod(n, 1) + (n < 0 ? 0 : 0), { arc: t > b(1) - .3 ? VBa : 0 });
        if (eq > .01) { D.ligne([[x, H], [x, y + .05]], '#23222e', .06, eq, { tirets: 1 }); lab(_('position d’équilibre', 'equilibrium position'), x, y - (v ? .55 : .02), eq, P.blanc, v ? .50 : .56); }
        const Q = (a, r = 1.13) => [x + Math.sin(a * Math.PI / 180) * VBL * z * r, H - Math.cos(a * Math.PI / 180) * VBL * z * r], fl = (a0, a1, r, c, u) => { if (u > .02) D.ligne(Array.from({ length: 31 }, (_, i) => Q(L(a0, L(a0, a1, u), i / 30), r)), c, .13, 1, { fleche: 1, tete: .42 }); };
        fl(-VBa, VBa, 1.15, C.v, cl(n * 2)); fl(VBa, -VBa, 1.24, On.C.deux, cl(n * 2 - 1));
        const mot = vu(t, T(1, 'repete') - .3, b(2) - .1), cx = v ? 0 : 5.0, cy = v ? -4.1 : .55;
        if (mot > .01) { D.plaque(cx, v ? -4.1 : 1.0, v ? 8.4 : 6.6, v ? 1.9 : 2.3, 'rgba(255,255,255,.90)', mot, .2); D.big(_('vibration', 'vibration'), cx, v ? -3.7 : 1.5, v ? .72 : .84, mot, { w: 780, note: false }); D.big(_('ou oscillation', 'or oscillation'), cx, v ? -4.5 : .55, v ? .50 : .56, mot, { w: 560, note: false }); }
        const c = seg(t, b(2) - .1, b(2) + .3), nn = cl(n), r = v ? 1.05 : 1.85; if (c > .01) { D.plaque(cx, cy, v ? 7.4 : 6.4, v ? 3.1 : 5.6, 'rgba(255,255,255,.90)', c, .25); compteur(v ? -2.0 : cx, v ? -4.1 : cy + .55, r, nn, c, ''); const tx = nn > .995 ? _('1 cycle', '1 cycle') : nn > .48 && t < tr + .2 ? _('½ cycle', '½ cycle') : ''; if (tx) D.big(tx, v ? 1.5 : cx, v ? -4.1 : cy - 2.1, v ? .80 : .74, c, { w: 780, note: false }); }
      });
    },
    2(t) {
      const { v, al, T, k, b } = ici(2, t), t1 = T(0, 'dix') - .15, t2 = Math.max(T(1, 'vingt') + .35, t1 + 3.6), n = 10 * cl((t - t1) / (t2 - t1)), kb = seg(t, b(1) - .7, b(1) + .2), z = L(v ? 3.1 : 3.15, v ? 2.35 : 2.75, kb);
      C5.fenetre(kb, v ? [0, 2.75, 10.8, 5.9] : [-5.7, 0, 9.4, 8.2], al, () => {
        const s = v ? L(-3.2, -2.45, kb) : -3.5, xb = v ? L(-1.7, -2.0, kb) : L(-3.6, -1.9, kb), xc = v ? 3.3 : L(4.2, 2.75, kb), yc = v ? L(2.6, 1.25, kb) : 2.0; VBparc(s, z, 1, 0); balance(xb, s, z, t < t1 ? (t - t1) / VBT : t > t2 ? (t - t2) / VBT : n);
        Dc.chrono(xc, yc, v ? .92 : 1.15, 2.5 * n, 1); Dc.ecran(q(2.5 * n, 1, 's'), xc, yc - (v ? 1.55 : 1.85), 1, v ? .48 : .56, { w: v ? 2.2 : 2.6 }); for (let i = 0; i < 10; i++) { const X = xc + (i % 5 - 2) * .44, Y = yc - (v ? 2.45 : 3.0) - Math.floor(i / 5) * .44; D.ball_([X, Y], .165, '#ffffff', 1); D.ball_([X, Y], .13, i < Math.floor(n + .02) ? C.v : '#cfd8e6', 1); }
        Dc.mot(_('en accéléré', 'sped up'), xc, yc - (v ? 3.45 : 4.1), .48, vu(t, t1, t2), { w: 700 });
      });
      const X = v ? 0 : 4.85, ta = v ? .62 : .80, y = v ? [-1.35, -3.15, -4.95] : [2.35, -.25, -2.9], uT = k(1, 'deux', .5, .1), uf = k(3, 'quatre', .5, .1), ui = k(4, 'inverse', .3, .2), ul = k(4, 'longue', .3, .3);
      Dc.eq([pT('T'), ' = ', { f: [q(25, 0, 's'), '10'] }, { t: ' = ', al: Math.max(.001, uT) }, { b: [pT(q(2.5, 1, 's'), uT)], c: uT > .3 ? P.orange : 'rgba(0,0,0,0)' }], X, y[0], ta, al * seg(t, b(1) - .1, b(1) + .4));
      const hz = vu(t, T(2, 'hertz') - .3, b(3) - .15); Dc.eq([{ t: '1 Hz', c: VBro, w: 780 }, _(' = 1 cycle par seconde', ' = 1 cycle per second')], X, y[1], v ? .52 : .62, al * hz);
      Dc.eq([pf('f'), ' = ', { f: ['10', q(25, 0, 's')] }, { t: ' = ', al: Math.max(.001, uf) }, { b: [pf(q(.4, 2, 'Hz'), uf)], c: uf > .3 ? P.rose : 'rgba(0,0,0,0)' }], X, y[1], ta, al * seg(t, b(3) - .1, b(3) + .35));
      Dc.eq([pf('f'), ' = ', { f: ['1', pT('T')] }], X - (v ? 3.0 : 3.1), y[2], ta, al * ui); if (ul > .01) Dc.eq([pT('T'), ' × 2 :  ', pf('f'), ' ÷ 2'], X + (v ? 1.6 : 1.7), y[2], v ? .58 : .70, al * ul);
    },
    3(t) {
      const { v, al, T, k, b } = ici(3, t), pl = k(3, 'grande', .5, .2), co = k(3, 'courte', .3, .2), kg = k(1, 'corde', .9, -.1), lr = (A, B, k) => A.map((q, i) => L(q, B[i], k)), g0 = v ? [0, -.35, 5.3, 2.75] : [5.2, 1.75, 5.0, 4.1];
      const F = v ? [lr([0, 3.6, 10.8, 4.0], [-2.75, 4.0, 5.3, 2.75], kg), lr([0, -2.0, 10.8, 4.0], [2.75, 4.0, 5.3, 2.75], kg), [-2.75, -.35, 5.3, 2.75], lr(g0, [2.75, -.35, 5.3, 2.75], pl)] : [lr(lr([-5.2, .95, 9.8, 6.0], [-5.2, 1.75, 5.0, 4.1], kg), [-7.8, 1.75, 5.0, 4.1], pl), lr(lr([5.2, .95, 9.8, 6.0], [0, 1.75, 5.0, 4.1], kg), [-2.6, 1.75, 5.0, 4.1], pl), [2.6, 1.75, 5.0, 4.1], lr(g0, [7.8, 1.75, 5.0, 4.1], pl)];
      const ks = [1, k(0, 'coeur', .5, .1), seg(pl, .45, 1), k(1, 'corde', .3, .3)], kf = [1, k(0, 'hz'), seg(pl, .45, 1), k(1, 'cent')], kt = [1, pl, seg(pl, .45, 1), k(2, 'neuf')], V = [[.4, 2, 2.5, 1], [1.2, 1, .83, 2], [60, 0, .017, 3], [110, 0, .0091, 4]];
      F.forEach(([x, y, w, h], i) => {
        const a = al * (i ? ks[i] : 1); if (a < .01) return;
        Dc.vue(x, y, w, h, a, () => {
          const s = -h / 2 + h * .085; if (i === 0) { VBparc(s, h * .415, 1, 0); balance(0, s, h * .415, t / VBT); }
          if (i === 1) { D.plaque(0, 0, 14, 9, '#fdeceb', 1, 0); coeur(0, 0, h * .69, t); }
          if (i === 2) { Dc.ciel('jour'); Dc.collines(-h / 2, 1.0); On.colibri(-.75, .1, v ? 2.1 : 2.5, { flou: 1, fleur: 1, q: t }); }
          if (i === 3) { D.plaque(0, 0, 9, 9, '#7a4a2a', 1, 0); const zg = v ? 12 : 13; On.guitare(-.3 - .10 * zg, v ? -.05 : 0, zg, { corde: 5, flou: .0095, d: .0095 * Math.sin(P2 * 1.35 * t), mode: 1 }); }
        });
        Dc.eq([pf(q(V[i][0], V[i][1], 'Hz'))], x, y - h / 2 - (v ? .42 : .60), v ? .52 : .66, al * kf[i]); Dc.eq([pT(q(V[i][2], V[i][3], 's'))], x, y - h / 2 - (v ? 1.02 : 1.42), v ? .52 : .66, al * kt[i]);
      });
      const coin = (y, c, s, gr, a) => { if (a < .01) return; const x0 = v ? -5.0 : -9.6, x1 = v ? 5.0 : 9.6, u = x0 + (x1 - x0) * a, e0 = gr ? .05 : .42, e1 = gr ? .42 : .05, h1 = L(e0, e1, a); D.ligne([[x0, y + e0 / 2], [u, y + h1 / 2], [u, y - h1 / 2], [x0, y - e0 / 2]], c, .02, al * .9, { ferme: 1, plein: c }); Dc.mot(s, 0, y, v ? .50 : .58, al * a, { c, w: 780 }); };
      coin(v ? -4.05 : -2.68, VBro, _('fréquence', 'frequency'), 1, pl); coin(v ? -5.0 : -3.62, VBor, _('période', 'period'), 0, co);
    },
    4(t) {
      const { v, al, T, k, b } = ici(4, t), Tm = 1.5, u = .33, A = 5 * u, y0 = v ? 1.55 : -.35, y1 = v ? 5.15 : 3.55, tl = T(0, 'lache') + .1, t3 = b(3) + .1, xm = v ? -.6 : L(-1.6, -5.4, seg(t, t3 - .4, t3 + .5)), n = (t - tl) / Tm, n3 = Math.ceil((t3 - tl) / Tm), td = tl + n3 * Tm, am = t < td ? 1 : Math.exp(-(t - td) / 7.5), tire = seg(t, T(0, 'ressort') + .25, tl - .35), y = y0 - (t < tl ? A * tire : A * am * Math.cos(P2 * n)), w = 1.05, h = 1.35, Y = m => y0 + m * u;
      D.groupe(al, () => {
        C5.labo(v ? -9 : -9, 1, { banc: 0 }); const xr = xm - (v ? 2.6 : 2.7); D.plaque(xr + .06, y0 - .05, .80, 14.8 * u, '#14102a', .12, .05); { const n0 = 14, g = '#6b4a08'; D.plaque(xr, y0, .80, n0 * u + .3, '#f6cf6a', 1, .05); for (let i = 0; i <= n0 * 2; i++) D.ligne([[xr + .40, Y(i / 2 - 7)], [xr + .40 - (i % 2 ? .13 : .24), Y(i / 2 - 7)]], g, i % 2 ? .025 : .045); for (let i = 0; i <= n0; i += 2) D.big(String(i), xr - .10, Y(i - 7), .36, 1, { c: g, w: 650, note: false }); D.big('cm', xr, Y(7) + .42, .40, 1, { w: 650, c: '#4b5165', note: false }); }
        D.ligne([[xr + .5, y0], [xm + 1.6, y0]], '#23222e', .05, .85, { tirets: 1 });
        VBmasse(xm, y1, y, w, h, { l: 2.4 }); D.ball_([xm, y], .085, '#23222e', 1);
        if (t < tl + .7) { const o = seg(t, tl - .12, tl + .1), p = seg(t, tl, tl + .7), e = seg(t, T(0, 'ressort') - .1, T(0, 'ressort') + .35); C5.main(xm + w / 2 + .02 + 5 * (1 - e) + 4.5 * p, (t < tl ? y : y0 - A) - .1, 6.4, { sens: -1, ouvre: o, l: v ? 1 : 3, al: 1 }); }
        const uA = k(1, 'amplitude', .3, .3), uL = k(1, 'loin', .3, .2), gA = 1 - seg(t, t3 - .7, t3 - .3), u2 = k(2, 'autre', .3, .3) * gA, x1 = xm + (v ? 1.45 : 1.55), X = xm + (v ? 4.2 : 5.0);
        if (uA * gA > .01) { D.ligne([[xm + .6, y0 + A], [x1 + .3, y0 + A]], VBve, .045, uA * gA, { tirets: 1 }); Dc.cote(x1, y0, x1, y0 + A, _('A = 5 cm', 'A = 5 cm'), uA * gA, { c: VBve, w: .09, size: v ? .50 : .58, cote: -1, k: uA, dist: v ? 1.15 : 1.35 }); }
        if (u2 > .01) { D.ligne([[xm + .6, y0 - A], [X + .3, y0 - A]], VBve, .045, u2, { tirets: 1 }); D.ligne([[x1 + .3, y0 + A], [X + .3, y0 + A]], VBve, .045, u2, { tirets: 1 }); Dc.cote(X, y0 - A, X, y0 + A, '', u2, { c: VBve, w: .09 }); Dc.mot('2A', X + .32, y0 + (v ? .36 : .42), v ? .60 : .70, u2, { c: VBve, al: 'left' }); Dc.mot(q(10, 0, 'cm'), X + .32, y0 - (v ? .36 : .42), v ? .48 : .56, u2, { c: VBve, al: 'left' }); }
        /* the amplitude of each cycle, side by side */
        const u3 = seg(t, t3 - .1, t3 + .4); if (u3 > .01) { const X0 = v ? -4.2 : -.2, Yb = v ? -4.15 : -1.25, dx = v ? 2.1 : 2.3, N = 5, s = v ? .95 : 1.55; D.plaque(v ? 0 : 4.4, v ? -3.4 : -.35, v ? 10.8 : 11.6, v ? 4.3 : 6.6, '#ffffff', u3 * .94, .2); D.big(_('amplitude à chaque cycle', 'amplitude at each cycle'), v ? 0 : 4.4, v ? -1.75 : 2.25, v ? .48 : .52, u3, { w: 650, note: false }); D.ligne([[X0 - .5, Yb], [X0 + 4 * dx + .5, Yb]], '#8a93a8', .05, u3); for (let i = 0; i < N; i++) { const tc = td + i * Tm + Tm / 2, uu = seg(t, tc - .25, tc + .1), a = 5 * Math.exp(-Math.max(0, tc - td) / 7.5) * u * s; if (uu > .01) { D.ligne([[X0 + i * dx, Yb], [X0 + i * dx, Yb + a * uu]], VBve, .17, 1, { fleche: 1, tete: .40 }); if (i) { Dc.cote(X0 + (i - 1) * dx + .06, Yb - .38, X0 + i * dx - .06, Yb - .38, '', uu, { c: VBor, w: .055 }); D.big(q(1.5, 1, 's'), X0 + (i - .5) * dx, Yb - .85, v ? .40 : .44, uu, { c: VBor, w: 700, note: false }); } } } }
      });
    },
    5(t) {
      if (!D.v && D.toile.width === 1200 && D.toile.height === 675) return VBimage();
      const { v, al, T, k, b } = ici(5, t), Tm = 1.6, vp = v ? 1.65 : 2.0, A = 1.45, y0 = v ? .5 : -.35, xp = v ? 1.9 : 4.6, w = v ? 7.2 : 14.0, hp = v ? 4.6 : 4.9, ta = T(0, 'avance') - .1, tf = T(2, 'crete') - .55, tr = b(3) - .1, tau = t < tf ? t : t < tr ? tf : tf + t - tr, s0 = ta - .25 * Tm, f = s => A * Math.sin(P2 * (s + ta - s0 - .25 * Tm) / Tm), xm = xp + (v ? 1.85 : 2.25), y1 = v ? 5.1 : 3.55, y = y0 + f(tau - ta);
      D.groupe(al, () => {
        C5.labo(-9, 1, { banc: 0 }); const pa = seg(t, T(0, 'crayon') + .2, T(0, 'avance') - .5); D.groupe(Math.max(.001, pa), () => { On.papier(xp, y0, w, hp, f, Math.max(0, tau - ta), { v: vp, reste: v ? .8 : 1.1, w: .12, plume: 0 }); });
        const x0 = xp - vp * Math.max(0, tau - ta); if (pa > .5 && x0 > xp - w + .1) { const d = cl((t - T(0, 'crayon') - .7) / .8), a = t < ta ? A * d : A; D.ligne([[x0, y0 - a], [x0, y0 + a]], On.C.A, .10, seg(pa, .5, 1)); }
        const fr = vu(t, tf + .1, tr - .1), X = s => xp - vp * (tau - ta - s), c0 = Math.floor((tf - ta) / Tm), S = [3, 2, 1].map(i => (c0 - i) * Tm + .25 * Tm).filter(s => s > .1 && X(s) > xp - w + .5), kT = k(2, 'periode', .3, .3) * fr, kA = k(2, 'amplitude', .3, .3) * fr, a = S[0], c = S[1] ?? S[0] + Tm;
        const cr = k(2, 'crete', .3, .2) * fr; for (const s of [a, c]) if (cr > .01) { D.ball_([X(s), y0 + A], .17, VBor, cr); D.ligne([[X(s), y0 + A + .2], [X(s), y0 + hp / 2 + .75]], VBor, .05, kT, { tirets: 1 }); } if (kT > .01) { Dc.cote(X(a), y0 + hp / 2 + .5, X(c), y0 + hp / 2 + .5, '', kT, { c: VBor, w: .09 }); Dc.mot('T', (X(a) + X(c)) / 2, y0 + hp / 2 + 1.0, v ? .70 : .80, kT, { c: VBor }); }
        if (kA > .01) { const e = c + Tm < tf - ta - .3 && X(c + Tm) < xp - .6 ? c + Tm : c; D.ligne([[X(e) - .8, y0], [X(e) + .8, y0]], VBve, .05, kA, { tirets: 1 }); D.ball_([X(e), y0 + A], .17, VBve, kA); Dc.cote(X(e), y0, X(e), y0 + A, '', kA, { c: VBve, w: .09 }); Dc.mot('A', X(e) + .48, y0 + A * .28, v ? .62 : .70, kA, { c: VBve }); }
        VBmasse(xm, y1, y, v ? 1.35 : 1.6, v ? 1.7 : 1.9, { l: v ? 2.6 : 3.4, n: 9 }); const kc = seg(t, T(0, 'crayon') - .5, T(0, 'crayon') + .2); if (kc > .01) VBcrayon(L(xm - 1.4, xp, kc), xm - (v ? .66 : .78), y, kc);
        D.big(_('temps', 'time'), xp - w / 2, y0 - hp / 2 - .55, v ? .46 : .54, seg(t, T(1, 'courbe') - .1, T(1, 'courbe') + .4), { w: 650, c: '#4b5165', note: false }); D.ligne([[xp - w / 2 + 1.1, y0 - hp / 2 - .55], [xp - w / 2 + 2.3, y0 - hp / 2 - .55]], '#4b5165', .06, seg(t, T(1, 'courbe') - .1, T(1, 'courbe') + .4), { fleche: 1, tete: .24 });
        const m = k(3, 'mhs', .3, .3); if (m > .01) lab(_('mouvement harmonique simple', 'simple harmonic motion'), v ? 0 : -2.6, v ? -4.2 : 3.05, m, P.vert, v ? .54 : .62);
      });
    },
    6(t) {
      const { v, al, T, k, b } = ici(6, t), z = v ? 5.0 : 5.3, Y = v ? 4.9 : 3.45, X = v ? 2.75 : 3.6, t1 = b(1) + .1, c1 = seg(t, b(2) - .35, b(2) + .15), t2 = b(2) + .35, c2 = seg(t, b(3) - .35, b(3) + .15), t3 = b(3) + .35, c3 = seg(t, b(4) - .4, b(4) + .3), t4 = b(4) + .5, br = .30, H = On.pendule(1, 12), W = (a0, l, t0) => t < t0 ? -a0 : -On.pendule(l, a0).a(t - t0);
      const f1 = al * (1 - c1), f2 = al * c1 * (1 - c2), f3 = al * c2 * (1 - c3);
      if (c3 < .99) C5.labo(-9, al * (1 - c3), { banc: 0 });
      if (f1 > .01) { const a = W(12, 1, t1); for (const [x, r, s, o] of [[L(0, -X, k(0, 'quatre', .8, 0)), br, q(100, 0, 'g'), 1], [X, br * 1.587, q(400, 0, 'g'), k(0, 'quatre', .3, .1)]]) { const m = On.balancier(x, Y, z, a, { al: f1 * o, r, arc: t > t1 ? 12 : 0 }); Dc.mot(s, x, Y - z - (v ? 1.15 : 1.15) , v ? .60 : .66, f1 * o, {}); } Dc.mot('=', 0, Y - z * .5, 1.1, f1 * k(1, 'change', .2, .2), { w: 800, c: VBve }); }
      if (f2 > .01) for (const [x, a0] of [[-X, 5], [X, 18]]) { On.balancier(x, Y, z, W(a0, 1, t2), { al: f2, arc: a0 }); Dc.mot(a0 + '°', x, Y - z - 1.15, v ? .60 : .66, f2, { c: VBve }); }
      if (f2 > .01) Dc.mot(_('presque|la même période', 'almost|the same period'), 0, Y - z * .30, v ? .42 : .54, f2 * k(2, 'meme', .3, .2), { w: 720 });
      if (f3 > .01) { const kd = k(3, 'double', .3, .3); for (const [x, l, T0] of [[-X, .25, 1], [X, 1, 2]]) { On.balancier(x, Y, z * l, W(14, l, t3), { al: f3, arc: 14, r: .30 }); const xc = x - (v ? 1.55 : 1.9); Dc.cote(xc, Y, xc, Y - z * l, '', f3, { c: C.d, w: .07 }); Dc.mot(q(l * 100, 0, 'cm'), xc - (v ? .15 : 1.05), v ? Y - z * l - .55 : Y - z * l / 2, v ? .46 : .54, f3, { c: C.d }); Dc.eq([pT('T = ' + q(T0, 1, 's'))], x + (v ? .1 : 0), Y - z - (v ? 1.35 : 1.15), v ? .56 : .66, f3 * kd); } }
      if (c3 > .01) { const kd = k(4, 'demi', .3, .3), F = v ? [[-2.75, 0, 5.3, 11.0], [2.75, 0, 5.3, 11.0]] : [[-5.25, 0, 10.1, 8.0], [5.25, 0, 10.1, 8.0]]; F.forEach(([x, y, w, h], i) => Dc.vue(x, y, w, h, al * c3, () => { const s = -h / 2 + 1.1; if (i) { Dc.ciel('espace'); Dc.sol(s, 'lune'); } else { Dc.ciel('jour', 1, { y: s }); Dc.collines(s, 1.3); Dc.sol(s, 'herbe'); } const l = v ? 5.0 : 4.7, yy = h / 2 - (v ? 1.7 : .75), a0 = 14, T0 = i ? 4.967 : 2.007, a = t < t4 ? -a0 : -a0 * Math.cos(P2 * (t - t4) / T0); if (i) { const Q = b_ => [Math.sin(b_ * Math.PI / 180) * l, yy - Math.cos(b_ * Math.PI / 180) * l]; D.ligne(Array.from({ length: 31 }, (_, j) => Q((j / 15 - 1) * a0)), '#c8cfde', .045, .8, { tirets: 1 }); VBappui(0, yy, 2.2); D.ligne([[0, yy], Q(a)], '#dfe4ee', .05); D.ball('#d9a13a', ...Q(a), .32); } else On.balancier(0, yy, l, a, { arc: a0, r: .32 }); lab(i ? _('Lune', 'Moon') : _('Terre', 'Earth'), v ? 0 : -w / 2 + .3, h / 2 - .55, 1, P.blanc, .52, v ? {} : { left: 1 }); lab('T = ' + q(i ? 5 : 2, 1, 's'), v ? 0 : 3.2, v ? s + .1 : s + .75, kd, P.orange, v ? .52 : .56); })); }
    },
    7(t) {
      const { v, al, T, k, b } = ici(7, t), X = v ? 2.75 : 3.8, Y = v ? 5.0 : 3.5, c1 = seg(t, b(1) - .35, b(1) + .2), c2 = seg(t, b(2) - .4, b(2) + .3), t0 = b(0) + .3, t1 = b(1) + .4, t2 = b(2) + .5, z = v ? 5.4 : 5.0, An = .13, mas = (x, m, kk, tt, o) => { const z = o.z || (v ? 5.4 : 5.0), e = m * 9.8 / kk, T0 = P2 * Math.sqrt(m / kk), w = .82 * (m / .2) ** (1 / 3) * (o.g || 1), y = Y - (.30 + e) * z - An * z * (t < tt ? 0 : Math.sin(P2 * (t - tt) / T0) * cl((t - tt) / .1)), h = w * 1.25; if (o.al > .01) { D.ligne([[x - 1.3, Y - (.30 + e) * z], [x + 1.3, Y - (.30 + e) * z]], '#8a93a8', .045, o.al, { tirets: 1 }); VBmasse(x, Y, y, w, h, { ...o, l: 2.2 }); } return { e, T0, y0: Y - (.30 + e) * z }; };
      const f0 = al * (1 - c1), f1 = al * c1 * (1 - c2), k0 = .2 / (.9 / P2) ** 2; if (c2 < .99) C5.labo(-9, al * (1 - c2), { banc: 0 });
      const T0 = (x, y, s, a) => Dc.eq([pT('T = ' + s)], x, y, v ? .56 : .66, a), bas = v ? -3.1 : -3.35;
      if (f0 > .01) { mas(-X, .2, k0, t0, { al: f0 }); const o = k(0, 'masse', .4, .1); mas(X, .8, k0, t0, { al: f0 }); Dc.mot(q(200, 0, 'g'), -X - (v ? 1.35 : 1.7), Y - .5 * z, v ? .50 : .58, f0, {}); Dc.mot(q(800, 0, 'g'), X - (v ? 1.65 : 2.1), Y - 1.0 * z, v ? .50 : .58, f0, {}); const d = f0 * k(0, 'double', .4, .2); T0(-X, v ? -4.35 : bas, q(.9, 1, 's'), d); T0(X, v ? -4.35 : bas, q(1.8, 1, 's'), d); }
      if (f1 > .01) { mas(-X, .2, k0, t1, { al: f1, z: v ? 8.6 : 7.0, g: 1.35 }); mas(X, .2, k0 * 4, t1, { al: f1, raide: 1, z: v ? 8.6 : 7.0, g: 1.35 }); const d = f1 * k(1, 'courte', .4, .2); Dc.mot(_('ressort souple', 'soft spring'), -X, v ? -2.7 : -2.75, v ? .50 : .58, f1, {}); Dc.mot(_('ressort raide', 'stiff spring'), X, v ? -2.7 : -2.75, v ? .50 : .58, f1, {}); T0(-X, v ? -3.65 : -3.7, q(.9, 1, 's'), d); T0(X, v ? -3.65 : -3.7, q(.45, 2, 's'), d); }
      if (c2 > .01) { const kd = k(2, 'garde', .3, .3), F = v ? [[-2.75, 0, 5.3, 11.0], [2.75, 0, 5.3, 11.0]] : [[-5.25, 0, 10.1, 8.0], [5.25, 0, 10.1, 8.0]]; F.forEach(([x, y, w, h], i) => Dc.vue(x, y, w, h, al * c2, () => { const s = -h / 2 + 1.1; if (i) { Dc.ciel('espace'); Dc.sol(s, 'lune'); } else { Dc.ciel('jour', 1, { y: s }); Dc.collines(s, 1.3); Dc.sol(s, 'herbe'); } const yy = h / 2 - (v ? 1.9 : 1.0), g = i ? 1.6 : 9.8, e = .2 * g / k0, zz = v ? 9.5 : 8.2, y_ = yy - (.24 + e) * zz, a = t < t2 ? 0 : Math.sin(P2 * (t - t2) / .9) * cl((t - t2) / .1) * .075 * zz; D.ligne([[-1.6, y_], [1.6, y_]], i ? '#c8cfde' : '#4b5165', .05, 1, { tirets: 1 }); VBmasse(0, yy, y_ - a, 1.0, 1.25, { l: 2.4 }); lab(i ? _('Lune', 'Moon') : _('Terre', 'Earth'), v ? 0 : -w / 2 + .3, h / 2 - .55, 1, P.blanc, .52, v ? {} : { left: 1 }); lab('T = ' + q(.9, 1, 's'), v ? 0 : 3.2, v ? s + .1 : s + .75, kd, P.orange, v ? .52 : .56); })); }
    },
    bilan(t) {
      const v = D.v, al = scn(t, SC.bilan.t0), T = (i, m) => at('bilan', i, m), K = (i, m, d = .3, e = .3) => seg(t, T(i, m) - d, T(i, m) + e), Tm = 4.2, A = 1.25, y0 = v ? 2.6 : 1.35, x0 = v ? -5.0 : -9.4, x1 = v ? 5.0 : 4.4, f = x => y0 + A * Math.cos(P2 * (x - (v ? -2.6 : -6.6)) / Tm), c0 = v ? -2.6 : -6.6, dr = lin(t, SC.bilan.t0 + .1, SC.bilan.t0 + 3), g = '#8a93a8';
      D.groupe(al, () => {
        D.carte(v ? 0 : -2.5, y0 + .1, v ? 10.8 : 14.6, v ? 5.4 : 5.2); D.ligne([[x0, y0], [x1, y0]], g, .05, 1, { tirets: 1 }); D.ligne(Array.from({ length: 160 }, (_, i) => { const x = L(x0, L(x0, x1, dr), i / 159); return [x, f(x)]; }), C.v, .12);
        const kp = K(0, 'periode'), ka = K(1, 'ampl'); if (kp > .01) { for (const x of [c0, c0 + Tm]) D.ligne([[x, y0 + A + .1], [x, y0 + A + .75]], VBor, .05, kp, { tirets: 1 }); Dc.cote(c0, y0 + A + .5, c0 + Tm, y0 + A + .5, '', kp, { c: VBor, w: .09 }); lab(_('période T', 'period T'), c0 + Tm / 2, y0 + A - .15, kp, P.orange, v ? .44 : .54); }
        const e = v ? c0 + Tm : c0 + 2 * Tm; if (ka > .01) { Dc.cote(e, y0, e, y0 + A, '', ka, { c: VBve, w: .09 }); lab(_('amplitude A', 'amplitude A'), e + (v ? .55 : -.1), y0 - .52, ka, P.vert, v ? .44 : .54); }
        Dc.eq([pf('f'), ' = ', { f: ['1', pT('T')] }], v ? 3.7 : 7.6, v ? -2.7 : 1.45, v ? .84 : 1.1, K(0, 'freq'));
        const ko = K(1, 'objet'); if (ko > .01) { const ya = v ? -1.3 : -1.95, xa = v ? -3.9 : -7.4, xb = v ? -.5 : 1.0, ta = v ? .42 : .54, g = v ? {} : { al: 'left' }; On.balancier(xa, ya, v ? 2.2 : 1.35, -16 * Math.cos(P2 * t / 2.0), { al: ko, r: .24, arc: 16 }); Dc.mot(_('longueur,|gravité', 'length,|gravity'), xa + (v ? 0 : 1.35), v ? -4.7 : -2.75, ta, ko, { w: 680, ...g }); VBmasse(xb, ya, ya - (v ? 2.1 : 1.15) - .22 * Math.sin(P2 * t / 1.2), v ? .62 : .5, v ? .74 : .6, { al: ko, l: 1.5, n: 7 }); Dc.mot(_('masse,|raideur', 'mass,|stiffness'), xb + (v ? 0 : 1.35), v ? -4.7 : -2.75, ta, ko, { w: 680, ...g }); }
      });
    }
  };
}
