Viv.charge('cellule_nez coli coli_ouverte adeno adeno_ouverte grippe grippe_ouverte grippe2 grippe3 corona vih rage phage phage_t4 gelule seringue bouche_saine bouche_feu');
Bio.charge('/bio/outils/corps/poumons /bio/proteines/neurone /bio/outils/corps/lympho_t /bio/outils/corps/lympho_b /bio/outils/corps/anticorps /bio/chaine/mito /bio/outils/biochimie/ribo');

/* a virus drawn as a key: a ball with n surface proteins whose tip has one of three shapes (0 round, 1 triangle, 2 square) */
const VIR = '#e0453a', VIT = [['#2f86d6', '#e79aa4'], ['#7a4fc4', '#c9b6ea'], ['#c97a1a', '#9fc3e8']];
function VIbout(x, y, a, r, forme, c, al = 1) {
  const g = D.g, u = D.u, R = r * u; if (al < .02) return; if (forme === 0) return D.ball(c, x, y, r, al);
  g.save(); g.globalAlpha = al; g.translate(D.X(x), D.Y(y)); g.rotate(-a); const P = forme === 1 ? [[1.15, 0], [-.75, 1.1], [-.75, -1.1]] : [[.85, .85], [-.85, .85], [-.85, -.85], [.85, -.85]]; g.beginPath(); for (const [p, q] of P) g.lineTo(p * R, q * R); g.closePath(); g.lineJoin = 'round'; g.lineWidth = R * .35; const d = g.createLinearGradient(-R, -R, R, R); d.addColorStop(0, clair(c, .35)); d.addColorStop(.55, c); d.addColorStop(1, sombre(c, .25)); g.fillStyle = g.strokeStyle = d; g.stroke(); g.fill(); g.restore(); g.globalAlpha = 1;
}
function VIvirus(x, y, r, forme, o = {}) {
  const al = o.al ?? 1, n = o.n || 12, [c, corps] = o.c || VIT[forme], rot = o.rot ?? -Math.PI / 2; if (al < .02) return; D.shade(x, y, r * 1.1, al);
  for (let i = 0; i < n; i++) { const a = rot + i * 2 * Math.PI / n, p = q => [x + Math.cos(a) * r * q, y + Math.sin(a) * r * q]; D.tube([p(.9), p(1.22)], r * .13, c, al); VIbout(...p(1.32), a, r * .15, o.formes ? o.formes(i) : forme, c, al); }
  D.ball(corps, x, y, r, al);
}
/* a receptor of the cell: a stem and a cup that fits the tip of the same shape. (x, y) = its foot on the membrane, the tip must arrive at y + 1.02 s */
function VIrecepteur(x, y, s, forme, c = '#1d8a5a', al = 1) {
  if (al < .02) return; const w = .24 * s, cy = y + 1.02 * s, r = .42 * s, P = forme === 0 ? Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (1 + .06 + i / 12 * .88); return [x + Math.cos(a) * r, cy + Math.sin(a) * r]; }) : forme === 1 ? [[x - r * 1.05, cy + r * .75], [x, cy - r * 1.25], [x + r * 1.05, cy + r * .75]] : [[x - r, cy + r * .75], [x - r, cy - r], [x + r, cy - r], [x + r, cy + r * .75]];
  D.tube([[x, y - .75 * s], [x, cy - r * (forme === 1 ? 1.2 : 1)]], w * 1.15, c, al); D.tube(P, w, c, al);
}
/* a cell seen from above its skin: membrane at the height y, inside coloured to the bottom of the picture */
function VIpeau(y, t, al = 1, o = {}) { const b = D.bords, g = D.g; g.save(); g.globalAlpha = al; const q = g.createLinearGradient(0, D.Y(y), 0, D.Y(b.b)); q.addColorStop(0, o.dedans || '#fbe0d4'); q.addColorStop(1, o.fond || '#f6cdbd'); g.fillStyle = q; if (o.y) { g.beginPath(); g.moveTo(D.X(b.l - 1), D.Y(b.b - 1)); for (let x = b.l - 1; x <= b.r + 1; x += .1) g.lineTo(D.X(x), D.Y(y + o.y(x))); g.lineTo(D.X(b.r + 1), D.Y(b.b - 1)); g.fill(); } else g.fillRect(D.X(b.l - 1), D.Y(y), (b.r - b.l + 2) * D.u, (y - b.b + 1) * D.u); g.restore(); g.globalAlpha = 1; D.membrane(b.l - 1, b.r + 1, y, { t, z: o.z || .62, al, c: o.c || '#e58a78', trous: o.trous, y: o.y }); }
/* one piece of a phage, for the assembly: 0 head, 1 tail, 2 legs. (x, y) = its own middle, h = height of the finished phage */
const VIP = [['phage_tete', 3.78], ['phage_gaine', 1.40], ['phage_pattes', .62]], VIH = 5.2;
function VIpiece(k, x, y, h, al, rot = 0) { Viv.d3(VIP[k][0], x, y, h / VIH, al, rot); }
/* the wall of a bacterium, broken in n pieces that fly away: k = 0 to 1 */
function VIeclats(x, y, l, h, k, c, al = 1, loin = 1) { if (al < .02) return; const r = h / 2, a = l / 2 - r, bord = s => { const L0 = 4 * a + 2 * Math.PI * r; let d = mod(s, 1) * L0; if (d < 2 * a) return [-a + d, r]; d -= 2 * a; if (d < Math.PI * r) { const q = Math.PI / 2 - d / r; return [a + Math.cos(q) * r, Math.sin(q) * r]; } d -= Math.PI * r; if (d < 2 * a) return [a - d, -r]; d -= 2 * a; const q = -Math.PI / 2 - d / r; return [-a + Math.cos(q) * r, Math.sin(q) * r]; }; const n = 16; for (let i = 0; i < n; i++) { const P = Array.from({ length: 9 }, (_, j) => bord((i + .04 + j / 8 * .92) / n)), m = P[4], d = Math.hypot(...m) || 1, f = ez(k) * (1.2 + 1.6 * hasard(i + 5)) * loin, rot = ez(k) * (hasard(i + 9) - .5) * 2.2, dx = m[0] / d * f, dy = m[1] / d * f; D.tube(P.map(([p, q]) => { const u = p - m[0], v = q - m[1]; return [x + m[0] + dx + u * Math.cos(rot) - v * Math.sin(rot), y + m[1] + dy + u * Math.sin(rot) + v * Math.cos(rot)]; }), h * .085, c, al); } }

function creerFilm({ at, SC, _, LG }) {
  const T = {
    cellule: at(0, 0, 'cellule'), bact: at(0, 0, 'bact'), virus: at(0, 1, 'virus'), zoom2: at(0, 2, 0), multi: at(0, 2, 'multi'),
    centre: at(1, 0, 'centre'), capside: at(1, 1, 'capside'), grippe: at(1, 2, 'grippe'), env: at(1, 2, 'env'), ribo: at(1, 3, 'ribo'), mito: at(1, 3, 'mito'),
    derive: at(2, 0, 'derive'), touche: at(2, 1, 0), accroche: at(2, 1, 'accroche'), si: at(2, 2, 0), repart: at(2, 2, 'repart'), cibles: at(2, 3, 0), voies: at(2, 3, 'voies'), neurones: at(2, 3, 'neurones'), blancs: at(2, 3, 'blancs'),
    pose: at(3, 0, 'pose'), entre: at(3, 0, 'entre'), lit: at(3, 1, 0), fabrique: at(3, 1, 'fabrique'), assemble: at(3, 2, 'assemble'), eclate: at(3, 3, 'eclate'), cent: at(3, 4, 'cent'), autre: at(3, 4, 'autre'),
    insere: at(4, 0, 'insere'), divise: at(4, 1, 'divise'), dix: at(4, 2, 0), mille: at(4, 2, 'mille'), uv0: at(4, 3, 0), uv: at(4, 3, 'uv'), sort: at(4, 3, 'sort'), herpes: at(4, 4, 0), dort: at(4, 4, 'dort'), feu: at(4, 4, 'feu'),
    bourgeon: at(5, 0, 'bourgeon'), copie: at(5, 1, 0), fautes: at(5, 1, 'fautes'), change: at(5, 2, 0), forme: at(5, 2, 'forme'), def: at(5, 3, 0), plus: at(5, 3, 'plus'), annee: at(5, 3, 'annee'),
    anti: at(6, 0, 0), paroi: at(6, 0, 'paroi'), ni: at(6, 1, 0), rien: at(6, 1, 'rien'), vac: at(6, 2, 0), piece: at(6, 2, 'piece'), ils: at(6, 3, 0), couvrent: at(6, 3, 'couvrent'), serrure: at(6, 3, 'serrure'),
    b0: at('bilan', 0, 0), usine: at('bilan', 0, 'usine'), lytique: at('bilan', 1, 'lytique'), lyso: at('bilan', 1, 'lyso'), b2: at('bilan', 2, 0), vivants: at('bilan', 2, 'vivants')
  };
  const pil = (s, x, y, al, o = {}) => D.pill(s, x, y, { al, size: .42, ...o }), nom = (s, x, y, v, al, o = {}) => D.nom(s, x, y, v, { al, size: .42, ...o });
  const ROUGE = { bg: '#fbe0dc', fg: '#9c241b' }, BLEU = { bg: '#e0e7fb', fg: '#2a3f9e' }, VERT = { bg: '#d7f0e2', fg: '#12603b' }, ROSE = { bg: '#fbdfe8', fg: '#93265a' }, OR = { bg: '#ffecc2', fg: '#6d4800' };
  const flot = (t, n, k = .12) => [k * Math.sin(t * .9 + n * 2.1), k * Math.sin(t * 1.2 + n * 1.3)];
  const taille = 13, seq0 = 'AUGGCUUACGGAUCA';

  return {
    /* ---- the sizes: the camera falls from the cell to the bacterium, then to the virus. One unit of this world is 4 µm ---- */
    0(t) {
      const v = D.v, B = [v ? 1.75 : 2.15, v ? -.6 : -.45], V = [B[0] + .235, B[1] + .085], z0 = v ? 1.75 : 1.5, z1 = v ? 13 : 15, z2 = v ? 118 : 128, q1 = seg(t, T.virus - 1.3, T.virus + .7), q2 = seg(t, T.zoom2 - .1, T.zoom2 + 2.4), z = Math.exp(L(L(Math.log(z0), Math.log(z1), q1), Math.log(z2), q2)), vers = (p, k) => mix(p, k, 1);
      /* the centre slides so that the thing aimed at stays in sight all the way */
      const c1 = [B[0] + .02, B[1] + .015], f1 = (1 / z - 1 / z0) / (1 / z1 - 1 / z0), f2 = (1 / z - 1 / z1) / (1 / z2 - 1 / z1), C = q2 > 0 ? mix(c1, V, cl(f2)) : mix([v ? .35 : -.35, 0], c1, cl(f1)), P = (x, y) => [(x - C[0]) * z, (y - C[1]) * z], a = show(t, .1);
      for (const [k, x] of [[-3, -7.05], [-2, -4.7], [-1, -2.35], [0, 0]]) { const w = 2.76 * z; if (w > 60) continue; const [X, Y] = P(x - (v ? .55 : .9), .15 + .05 * Math.sin(k * 5)); if (X + w / 2 < D.bords.l || Math.abs(Y) > 40) continue; D.pic('cellule_nez', X, Y, w, a * (k ? .5 : 1) * (1 - cl((w - 26) / 30))); }
      const [bx, by] = P(...B), wb = .5 * z; if (wb < 40) D.pic('coli_ouverte', bx, by, wb, show(t, T.bact - .3) * (1 - cl((wb - 14) / 22)) * cl((wb - 3) / 2)); if (wb < 12) D.pic('coli', bx + .12 * wb, by, wb * 1.32, show(t, T.bact - .3) * (1 - cl((wb - 3) / 2)));
      /* close to the virus, the bacterium is only a green wall under it */
      const m = cl((wb - 18) / 18); if (m > 0) { const g = D.g, R = 40, [wx, wy] = P(V[0], B[1] + .068); g.save(); g.globalAlpha = m; const q = g.createRadialGradient(D.X(wx), D.Y(wy - R), (R - 3.4) * D.u, D.X(wx), D.Y(wy - R), R * D.u); q.addColorStop(0, '#3f7f62'); q.addColorStop(.8, '#5fae86'); q.addColorStop(1, '#93d0b0'); g.fillStyle = q; g.beginPath(); g.arc(D.X(wx), D.Y(wy - R), R * D.u, 0, 7); g.fill(); g.restore(); }
      const nez = 1 - q1; nom(_('cellule du nez', 'nose cell'), v ? -1.0 : -5.0, v ? 5.05 : 3.55, [P(v ? -.55 : -1.7, 1.1)[0], P(0, 1.1)[1]], show(t, T.cellule - .2) * cl(nez * 3 - 2));
      nom(_('bactérie', 'bacterium'), v ? 3.0 : 8.0, v ? 1.4 : 1.6, [bx, by + .18], show(t, T.bact) * cl(nez * 3 - 2)); Bio.ici(bx, by, .75, bump(t, T.bact, T.bact + 2.2));
      /* the virus: a dot first, then the real picture */
      const [vx, vy] = P(...V), wv = .0305 * z, av = show(t, T.virus - .1); D.pic('grippe', vx, vy + wv * .02, wv, av);
      const b1 = av * (1 - seg(t, T.zoom2 - .2, T.zoom2 + .5)); nom(_('virus de la grippe', 'flu virus'), v ? 1.6 : 7.6, v ? 4.0 : 3.35, [vx + .05, vy + wv * .4], b1); Bio.ici(vx, vy, .5, bump(t, T.virus + .3, T.virus + 2.4) * (1 - q2)); pil(_('bactérie', 'bacterium'), 0, v ? -2.6 : -2.55, b1);
      /* copies of it, everywhere */
      const N = v ? [[-3.4, 3.4], [3.3, 3.9], [0, 4.3], [-3.6, .5], [3.7, .6], [-1.9, 1.9], [2.0, 2.2]] : [[-7.6, 1.6], [7.6, 1.4], [-4.0, 2.4], [4.1, 2.4], [-10.2, -.4], [10.2, -.4], [0, 3.4], [-6.3, -.9], [6.4, -1.0]];
      N.forEach(([x, y], i) => { const k = seg(t, T.multi - .6 + i * .16, T.multi + .3 + i * .16); if (k > 0) { const [p, q] = flot(t, i); D.pic('grippe', L(vx, x, k) + p * k, L(vy, y, k) + q * k, wv * L(.9, .52 + .16 * hasard(i), k), Math.min(1, k * 2.2)); } }); if (q2 > .5) D.pic('grippe', vx, vy + wv * .02, wv, 1);
      /* the scale: the same bar, a new length */
      const X0 = v ? -3.2 : -8.4, Y0 = v ? -5.2 : -3.55; for (const [w, s, k] of [[2.5, _('10 µm (0,01 mm)', '10 µm (0.01 mm)'), 1 - cl(q1 * 2.4)], [.25, '1 µm', cl(q1 * 2.4 - 1.4) * (1 - cl(q2 * 2.4))], [.025, _('0,1 µm', '0.1 µm'), cl(q2 * 2.4 - 1.4)]]) if (k > .02) { D.plaque(X0, Y0 + .2, w * z + 1, 1.25, 'rgba(255,255,255,.78)', k, .2); Bio.echelle(X0, Y0, w * z, s, k); }
    },

    /* ---- the three pieces ---- */
    1(t) {
      const v = D.v, d = seg(t, T.grippe - 1.0, T.grippe + .1), f = seg(t, T.ribo - 1.5, T.ribo - .4), z = L(v ? 1.9 : 1.78, v ? 1.12 : 1.42, d), x = L(v ? 0 : -1.2, v ? -2.75 : -6.6, d), y = L(v ? .9 : .05, v ? 2.75 : .15, d) + (v ? f * .3 : 0), o = seg(t, T.centre - .7, T.centre + .3), rot = .05 * Math.sin(t * .8), p = (a, b) => [x + a * z, y + b * z];
      D.shade(x, y - .4 * z, 1.7 * z, show(t, .1)); Viv.d3('adeno', x, y, z, show(t, .1) * (1 - o), rot); Viv.d3('adeno_ouverte', x, y, z, o, rot * (1 - o));
      const a1 = show(t, T.centre), a2 = show(t, T.capside); nom(_('ADN', 'DNA'), ...(v ? d > .5 ? p(-.6, -2.65) : p(-1.55, -2.2) : p(-3.1, 1.75)), p(-.35, .25), a1 * (1 - bump(t, T.grippe - 1.0, T.grippe + .1)), ROUGE); nom('capside|capsid'.split('|')[LG === 'en' ? 1 : 0], ...(v ? d > .5 ? p(.95, -2.1) : p(1.55, -2.55) : p(-2.9, -1.75)), p(v ? .92 : -.92, -.72), a2 * (1 - bump(t, T.grippe - 1.0, T.grippe + .1)), BLEU);
      if (a2 > 0) { const k = bump(t, T.capside - .1, T.capside + 1.7), P = Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 2 + i * Math.PI / 3; return p(Math.cos(a) * 1.50, Math.sin(a) * 1.50); }); D.ligne(P, GOLD, .14, k, { ferme: 1 }); }
      pil(_('virus du rhume', 'cold virus'), x, y + (v ? 2.45 : 2.35) * z, show(t, .4) * (d > .3 ? (v ? 1 : 1) : 1), { size: .46 });
      const a = show(t, T.grippe - .35), X = L(v ? 6 : 6.5, v ? 2.75 : 1.6, seg(t, T.grippe - .9, T.grippe + .1)), Z = v ? 1.12 : 1.55, Y = (v ? 2.75 : .1) + (v ? f * .3 : 0), q = (m, n) => [X + m * Z, Y + n * Z]; if (a > 0) {
        D.shade(X, Y - .4 * Z, 1.6 * Z, a); Viv.d3('grippe_ouverte', X, Y, Z, a, rot * .5); pil(_('virus de la grippe', 'flu virus'), X, Y + 2.42 * Z, a, { size: .46 }); nom(_('ARN', 'RNA'), ...(v ? q(-.55, -2.65) : q(-2.35, -2.0)), q(-.38, -.25), show(t, T.grippe + .7), ROUGE);
        const e = show(t, T.env - .1); D.ring(X, Y, 1.40 * Z, bump(t, T.env - .1, T.env + 2.2), GOLD, .13); nom(_('enveloppe', 'envelope'), ...(v ? q(.95, -2.1) : q(2.05, -2.05)), q(1.05, -.93), e, ROSE);
      }
      /* what it does not have */
      const n = show(t, T.ribo - .9); if (n > 0) { const [rx, ry, mx, my] = v ? [-2.6, -2.75, 2.5, -2.75] : [8.7, 2.05, 8.7, -1.55], s = v ? 1 : 1; D.pic('ribo', rx, ry, 1.35 * s, n); D.croix(rx, ry, .72, show(t, T.ribo + .2, null, .3)); pil(_('pas de ribosomes', 'no ribosomes'), rx, ry - 1.4, show(t, T.ribo), { size: .4 }); const m = show(t, T.mito - .9); D.pic('mito', mx, my, 2.5 * s, m); D.croix(mx, my, .72, show(t, T.mito + .2, null, .3)); pil(_('pas de mitochondries', 'no mitochondria'), mx, my - 1.25, show(t, T.mito), { size: .4 }); }
    },

    /* ---- key and lock ---- */
    2(t) {
      const v = D.v, y0 = v ? -2.9 : -2.35, r = v ? 1.35 : 1.35, s = r * .42, k = 1 - seg(t, T.cibles - .5, T.cibles + .3), b = D.bords;
      if (k > .01) D.groupe(k, () => {
        VIpeau(y0, t); const X = v ? [-3.6, 0, 3.6] : [-8.6, -4.4, 0, 4.4, 8.6]; for (const x of X) VIrecepteur(x, y0 + .55, s / .36, 0); const top = y0 + .55 + 1.02 * s / .36 + r * 1.32;
        /* the flu virus wanders, then its key finds the lock in the middle */
        const w = 1 - seg(t, T.accroche - 1.1, T.accroche - .1), M = keys(t, [v ? -3.4 : -7.2, v ? 3.4 : 2.1], [[.3, T.derive + 1.2, [v ? 1.8 : -1.6, v ? 3.2 : 2.3]], [T.derive + .9, T.touche + .4, [v ? 2.6 : 3.6, v ? 1.4 : 1.4]], [T.touche + .1, T.accroche - .05, [0, top + .0]]]), x = M[0] + w * .32 * Math.sin(t * 1.9), y = M[1] + w * .22 * Math.sin(t * 2.7 + 1), rot = -Math.PI / 2 + w * (.8 * Math.sin(t * .6) + 1.1), part = seg(t, T.si + .0, T.si + 1.1);
        /* others, far away */
        Viv.tampon('VIloin', 3.2, 3.2, 60, () => VIvirus(0, 0, 1, 0, { n: 10 })); for (let i = 0; i < 5; i++) { const q = Bio.places(5, v ? 9 : 20, v ? 5 : 4, 9)[i]; D.pic('VIloin', q[0] + .9 * Math.sin(t * .35 + i * 2), q[1] + (v ? 2.6 : 1.9) + .5 * Math.sin(t * .5 + i), 1.35 + .3 * i / 5, .3, t * .3 + i); }
        VIvirus(x, y, r, 0, { rot, al: show(t, .2) }); D.land(0, top - r * 1.32, (t - T.accroche + .05) / .9);
        nom(_('protéine de surface', 'surface protein'), v ? -3.2 : -5.2, v ? 3.4 : 1.5, [-r * 1.32 * Math.cos(Math.PI / 3), top - r * 1.32 * Math.sin(Math.PI / 3)], show(t, T.accroche - .4) * (1 - part), { ...BLEU }); nom(_('récepteur', 'receptor'), v ? 2.9 : 3.9, v ? -.7 : -.35, [.32, y0 + .55 + .9 * s / .36], show(t, T.accroche + .6) * (1 - part), VERT); pil(_('ta cellule', 'your cell'), v ? -3.6 : -8.6, y0 - 1.45, show(t, .5) * k);
        /* a virus with another key comes, does not fit, leaves */
        const x2 = v ? 3.6 : 4.4, K = keys(t, [v ? 6.8 : 12.5, v ? 4 : 3.4], [[T.si - .3, T.repart - 1.0, [x2, top + .62]], [T.repart - .7, T.repart - .45, [x2 - .12, top + .95]], [T.repart - .45, T.repart - .2, [x2 + .05, top + .6]], [T.repart - .1, T.repart + 2.0, [v ? 5.2 : 9.6, v ? 5.3 : 3.6]]]), bouge = seg(t, T.repart - .1, T.repart + 1); if (t > T.si - .3) VIvirus(K[0], K[1], r * .92, 1, { rot: -Math.PI / 2 + Math.PI / 12 * 0 + .5 * bouge }); D.croix(x2, y0 + .55 + 1.25 * s / .36, .32, bump(t, T.repart - 1.0, T.repart + .7));
      });
      /* three viruses, three targets */
      const C = [['poumons', 'grippe', T.voies, _('grippe', 'flu'), _('voies respiratoires', 'airways'), v ? 2.3 : 4.6], ['neurone', 'rage', T.neurones, _('rage', 'rabies'), _('neurones', 'neurons'), v ? 3.8 : 6.3], ['lympho_t', 'vih', T.blancs, _('VIH', 'HIV'), _('globules blancs', 'white blood cells'), v ? 2.3 : 4.0]];
      C.forEach(([cible, vi, T0, a, c, w], i) => { const q = seg(t, T0 - .7, T0 + .2); if (q <= 0) return; if (v) { const y = 3.75 - i * 3.75; D.pic(cible, 2.3, y + .1, w, q); D.shade(-3.3, y - .1, .8, q); Viv.d3(vi, L(-6, -3.3, q), y + .1, i === 1 ? .62 : .58, q, i === 1 ? .1 * Math.sin(t) : .1 * Math.sin(t + i)); D.arrow(-1.75, y + .1, i === 1 ? -.35 : .35, y + .1, show(t, T0 + .1), INK, .1, seg(t, T0, T0 + .6)); pil(a, -3.3, y - 1.45, q, { size: .4 }); pil(c, 2.3, y - 1.45, show(t, T0), { size: .4 }); } else { const x = -7.6 + i * 7.6; D.pic(cible, x, -.75, w, q); D.shade(x, 2.55, 1, q); Viv.d3(vi, x - (i === 1 ? 0 : 0), L(5.5, 2.75, q), .62, q, .1 * Math.sin(t + i)); D.arrow(x, 1.5, x, i === 1 ? .55 : i ? 1.32 : 1.45 - .12, show(t, T0 + .1) * (i === 1 ? 1 : 0), INK, .1); pil(a, x + 2.35, 2.75, q, { size: .46 }); pil(c, x, -3.6, show(t, T0), { size: .46 }); } });
    },

    /* ---- the lytic cycle ---- */
    3(t) {
      const v = D.v, l = v ? 10.4 : 17, h = v ? 5.2 : 6.1, by = v ? -.4 : -.35, k = seg(t, T.lit - .7, T.lit + 1.3), mort = seg(t, T.eclate - .06, T.eclate + .3);
      /* close to the skin of the bacterium: the landing */
      if (k < .99) D.groupe(1 - seg(k, .25, .85), () => D.camera(0, L(0, 1.2, k), L(1, .22, k), () => {
        const y0 = v ? -2.0 : -1.7, z = v ? 1.25 : 1.06, b = { l: -30, r: 30 }, g = D.g; g.fillStyle = '#e9f6ee'; g.fillRect(D.X(-60), D.Y(y0), 120 * D.u, 60 * D.u); D.membrane(-24, 24, y0 - .95, { t, z: .36, c: '#e2b04a' }); D.tube([[-60, y0 - .16], [60, y0 - .16]], .5, '#5fae86');
        const pose = seg(t, .4, T.pose), con = seg(t, T.pose + .5, T.pose + 1.3), ent = seg(t, T.entre - .7, T.entre + 1.9), x = L(v ? -2.5 : -6, 0, pose), y = L(v ? 3.8 : 3.2, y0 + .08, pose), S = Array.from({ length: 61 }, (_, i) => { const u = i / 60; return [u * (v ? 4.3 : 8.2) * (1 - .12 * Math.sin(u * 9)) + .12 * Math.sin(u * 26), y0 - 1.2 - .95 * u - .42 * Math.sin(u * 17 + .6)]; });
        D.tube([[0, y0 - .8], ...S.slice(1)], .17, VIR, 1, { k: ent }); Viv.phage(x, y, z, show(t, .1), { pattes: seg(t, T.pose - 1.4, T.pose - .2), contracte: con, ouvert: seg(t, T.pose + 1.1, T.pose + 1.7), adn: 1 - ent, rot: .5 * (1 - pose) }); D.land(0, y0, (t - T.pose) / .9);
        nom(_('bactériophage|(un « phage »)', 'bacteriophage|(a “phage”)'), v ? -3.3 : -6.2, v ? 4.35 : 2.6, [-.62 * z, y0 + (3.3 - 1.1 * con) * z], show(t, T.pose - .2)); nom(_('ADN du phage', 'phage DNA'), v ? 3.2 : 5.4, v ? .1 : .6, ent > .3 ? S[Math.round(ent * 34)] : [.4, y0 + 2.5 * z], show(t, T.entre - .4), ROUGE); pil(_('paroi de la bactérie', 'bacterium’s wall'), v ? -3.2 : -7.6, y0 - .2, show(t, T.pose + .2), { size: .38, ...VERT });
      }));
      /* the whole bacterium */
      if (k > .2) D.groupe(seg(k, .3, .9), () => {
        const z = L(2.1, 1, k), gonfle = 1 + .035 * seg(t, T.eclate - 1.6, T.eclate), Q = Bio.places(v ? 16 : 26, l * .84, h * .66, 5), N = v ? 12 : 18, G = Bio.places(N, l * .80, h * .52, 11, {}), M = Bio.places(v ? 34 : 60, l * .86, h * .72, 21), F = Bio.places(v ? 62 : 118, v ? 10.8 : 23, v ? 10 : 8.2, 31), hp = v ? 1.15 : 1.35;
        D.camera(0, 0, z, () => {
          if (mort < 1) { D.groupe(1 - mort, () => { Viv.bacille(0, by, l * gonfle, h * gonfle, { adn: melange('#3f63e8', '#dfeee6', seg(t, T.fabrique, T.assemble)) }); }); }
          VIeclats(0, by, l, h, (t - T.eclate) / 1.8, '#5fae86', t > T.eclate - .06 ? 1 - seg(t, T.eclate + 1.6, T.eclate + 3.0) * .72 : 0);
          const hors = seg(t, T.eclate, T.eclate + 1.2); if (t < T.eclate + .8) { const top = by + h / 2 * gonfle; Viv.phage(-l * .18, top - .06, .28, 1 - hors, { contracte: 1, ouvert: 1, adn: 0 }); }
          /* the DNA of the virus in the cell */
          const boucle = Array.from({ length: 41 }, (_, i) => { const a = i / 40 * 2 * Math.PI; return [-l * .18 + (v ? 1.0 : 1.35) * Math.cos(a) * (1 + .14 * Math.sin(a * 5)), by + h * .17 + .62 * Math.sin(a) * (1 + .14 * Math.sin(a * 4))]; }); D.tube(boucle, .15, VIR, 1 - seg(t, T.eclate - .3, T.eclate + .2)); nom(_('ADN du phage', 'phage DNA'), v ? -2.6 : -7.4, v ? 3.6 : 3.55, boucle[12], show(t, T.lit + .7, T.fabrique + 1.4), ROUGE);
          /* ribosomes and the parts they make */
          const na = 1 - hors; Q.forEach(([x, y], i) => D.pic('ribo', x + .05 * Math.sin(t * 2 + i), y + by + .05 * Math.sin(t * 2.3 + i * 2), .46, na)); const rb = Q.reduce((a, b) => b[1] - Math.abs(b[0] - l * .28) * .5 > a[1] - Math.abs(a[0] - l * .28) * .5 ? b : a); nom(_('ribosomes', 'ribosomes'), v ? 2.7 : 7.2, v ? 3.6 : 3.55, [rb[0], rb[1] + by], show(t, T.fabrique - .9, T.assemble - .2));
          for (let i = 0; i < N; i++) for (let j = 0; j < 3; j++) { const n = i * 3 + j, t0 = T.fabrique - .3 + n * (T.assemble - T.fabrique + .1) / (N * 3), a = seg(t, t0, t0 + .5), as = seg(t, T.assemble - .3 + i * .10, T.assemble + .9 + i * .10); if (a <= 0 || as >= 1) continue; const o = Q[n % Q.length], d = [(hasard(n) - .5) * 1.7, (hasard(n + 40) - .5) * 1.3], p0 = [cl(o[0] + d[0] * a, -l * .43, l * .43), cl(o[1] + d[1] * a, -h * .37, h * .37) + by], p1 = [G[i][0], G[i][1] + by + (VIP[j][1] - 2.6) * hp / VIH], p = mix(p0, p1, as); VIpiece(j, p[0], p[1], hp, a, (1 - as) * (hasard(n + 7) - .5) * 5); }
          if (t > T.assemble) for (let i = 0; i < F.length; i++) { const dans = i < N ? G[i] : M[i % M.length], t0 = i < N ? T.assemble + .75 + i * .10 : L(T.assemble + 1.6, T.eclate - .4, (i - N) / (F.length - N)), a = seg(t, t0, t0 + .35); if (a <= 0) continue; const e = ez((t - T.eclate - .25 * hasard(i + 3)) / 1.9), [p, q] = flot(t, i, .07), rot = L(i < N ? 0 : (hasard(i + 2) - .5) * 1.2, (hasard(i + 77) - .5) * 5, e); if (i === 0 && t > T.autre - 1.4) continue; Viv.d3('phage_t4', L(dans[0], F[i][0], e) + p, L(dans[1] + by, F[i][1], e) + q, hp / VIH, a, rot); }
        });
        /* the clock, then the count */
        const m = Math.round(30 * lin(t, T.fabrique - 1, T.eclate)); pil(_(`${m} minutes`, `${m} minutes`), v ? 0 : -9.0, v ? -4.6 : -3.45, show(t, T.fabrique - 1.1, T.cent - .3), { size: .5, ...OR });
        const c = show(t, T.cent - .15); if (c > 0) { const e = 1 + .12 * bump(t, T.cent - .1, T.cent + .5); D.pill(_('plus de 100 phages', 'more than 100 phages'), 0, v ? .4 : .3, { al: c, size: .72 * e, bg: '#fff', w: 750 }); }
        /* one of them lands on another bacterium */
        const u = seg(t, T.autre - 1.4, T.autre - .4); if (u > 0) { const X = v ? 2.6 : 8.4, Y = v ? -4.4 : -3.1; D.groupe(u, () => Viv.bacille(X, Y, v ? 5.4 : 7.2, 2.1, { c: '#7f9fd0' })); const q = seg(t, T.autre - .9, T.autre + .3), p = mix([0, by + 1], [X - .6, Y + 1.0 + 0], q); Viv.phage(p[0], p[1], .34, 1, { rot: .8 * (1 - q), contracte: seg(t, T.autre + .4, T.autre + .9), ouvert: 0 }); Bio.ici(X - .6, Y + 1.75, 1.15, show(t, T.autre + .2) * .9); }
      });
    },

    /* ---- the lysogenic cycle ---- */
    4(t) {
      const v = D.v, l = v ? 10.2 : 16, h = v ? 4.7 : 5.9, by = v ? .2 : -.35, a1 = 1 - seg(t, T.divise - 1.0, T.divise - .2);
      if (a1 > .01) D.groupe(a1, () => {
        const q = seg(t, T.insere - 2.0, T.insere + .5), P = Viv.boucle(l, h, 64, 80), px = -l * .26, haut = by + h / 2; Viv.bacille(0, by, l, h, { vif: show(t, T.insere + .3, null, .3) }); Viv.phage(px, haut - .05, v ? .42 : .37, show(t, .2), { contracte: seg(t, .6, 1.1), ouvert: 1, adn: 1 - seg(t, 1.0, T.insere - 1.7) });
        const e = seg(t, 1.0, T.insere - 1.7), S = P.map(([x, y], i) => { const u = i / (P.length - 1), w = [px + u * (v ? 2.6 : 3.6), haut - (v ? .72 : .85) + .17 * Math.sin(u * 15)]; return mix(w, [x, y + by], q); }); if (e > 0) D.tube(S, .19, VIR, 1 - show(t, T.insere + .5, null, .3), { k: e });
        nom(_('ADN du phage', 'phage DNA'), v ? 2.8 : 5.0, v ? 4.0 : 3.55, S[8], show(t, 1.5, T.insere + .1), ROUGE); nom('chromosome', v ? -2.9 : -6.6, v ? -3.4 : -3.6, [Viv.boucle(l, h, 36, 36)[0][0], Viv.boucle(l, h, 36, 36)[0][1] + by], show(t, T.insere + .4), BLEU); nom(_('virus caché', 'hidden virus'), v ? 2.8 : 5.4, v ? 4.0 : 3.55, S[9], show(t, T.insere + .9), ROUGE);
      });
      /* it divides again and again: 1, 2, 4 ... 1 024 */
      const a2 = show(t, T.divise - .9, T.uv0 + .2, .7); if (a2 > .01) D.groupe(a2, () => {
        const w = v ? 1.35 : 2.05, W = v ? 10.6 : 21.5, H = v ? 9.0 : 7.3, G = t < T.dix ? lin(t, T.divise - .5, T.divise + 2.4) : 1 + 9 * lin(t, T.dix - .1, T.mille - .1), g = Math.min(9, Math.floor(G)), f = cl(G - g), tel = v ? 1 : 0, cols = n => 2 ** Math.floor((n + 1 - tel) / 2), rows = n => 2 ** Math.floor((n + tel) / 2), sc = n => Math.min(W / (cols(n) * w * 1.12), H / (rows(n) * 1.16), v ? 5 : 5.2), s = Math.exp(L(Math.log(sc(g)), Math.log(sc(g + 1)), ez(f))), n = 2 ** g, k = ez(f), cg = cols(g), rg = rows(g), cn = cols(g + 1), large = cn > cg;
        Viv.tampon('VIbac', 2.2, 1.12, 120, () => Viv.bacille(0, 0, 2.05, 1, { vif: 1 })); Viv.tampon('VIpetit', 2.2, 1.12, 60, () => { Viv.bacille(0, 0, 2.05, 1, { adn: 0 }); D.ligne([[-.45, 0], [.45, 0]], '#e0382c', .34); }); const place = (c, r, C, R) => [(c - (C - 1) / 2) * w * 1.12, ((R - 1) / 2 - r) * 1.16];
        if (g === 0) { const l1 = 2.05 * sc(1) * (w / 2.05), h1 = 1.0 * sc(1) * (w / 2.05), l0 = 2.05 * sc(0) * (w / 2.05), h0 = 1.0 * sc(0) * (w / 2.05), e1 = seg(f, .05, .45), e2 = seg(f, .48, .74), e3 = seg(f, .72, 1), yy = v ? .5 : .25, [dx, dy] = place(large ? 1 : 0, large ? 0 : 0, cn, rows(1)); if (e3 <= 0) { const dessin = () => Viv.bacille(0, yy, L(l0, 2 * l1 * .99, e1), L(h0, h1, e1), { vif: 1, double: e1, pince: e2 }); v ? D.tourne(0, yy, 0, () => dessin()) : dessin(); } else for (const q of [-1, 1]) Viv.bacille(v ? L(q * l1 / 2, 0, e3) : L(q * l1 / 2, q * Math.abs(dx) * sc(1), e3), v ? yy + e3 * q * Math.abs(dy) * sc(1) : yy, l1, h1, { vif: 1 }); }
        else for (let i = 0; i < n; i++) { const c = i % cg, r = Math.floor(i / cg), p0 = place(c, r, cg, rg); for (const e of [0, 1]) { const p1 = large ? place(2 * c + e, r, cn, rg) : place(c, 2 * r + e, cg, rows(g + 1)), p = mix(p0, p1, k); if (f < .02 && e) continue; D.pic(s < .62 ? 'VIpetit' : 'VIbac', p[0] * s, p[1] * s + (v ? .5 : .25), 2.2 * s * (w / 2.05), 1); } }
        const nb = Math.round(2 ** (g + (f > .5 ? 1 : 0))); D.pill(`${Bio.nb(nb)} ${nb > 1 ? _('bactéries', 'bacteria') : _('bactérie', 'bacterium')}`, 0, v ? -5.1 : -3.75, { al: 1, size: .55, w: 750 }); if (!v || 1) { const m = show(t, T.mille); if (m > 0) D.pill(_('Chacune porte le virus caché : un prophage.', 'Each one carries the hidden virus: a prophage.'), 0, v ? 5.3 : 3.8, { al: m, size: .44, ...ROUGE }); }
      });
      /* ultraviolet light wakes it */
      const a3 = show(t, T.uv0 - .2, T.herpes + .3, .6); if (a3 > .01) D.groupe(a3, () => {
        const q = seg(t, T.sort - .5, T.sort + 1.1), P = Viv.boucle(l, h, 64, 80), c = [v ? 3.85 : 6.05, by + .1]; Viv.bacille(0, by, l, h, { vif: 1 - show(t, T.sort - .5, null, .3) });
        for (let i = 0; i < (v ? 4 : 7); i++) { const x = (i - (v ? 1.5 : 3)) * (v ? 2.3 : 2.6), k = mod(t * .7 + hasard(i) * .8, 1), al = show(t, T.uv - .8) * (1 - seg(t, T.sort + .4, T.sort + 1.4)) * Math.min(1, k * 5, (1 - k) * 4); D.photon(x + .5 - k * .6, L(v ? 5.2 : 4.1, by + h * .30, k), -Math.PI / 2 - .2, al, 1.1, '#8a3fe0'); } pil(_('rayons ultraviolets', 'ultraviolet rays'), v ? -2.4 : -8.0, v ? 4.6 : 3.6, show(t, T.uv - .2, T.sort + 1.6), { bg: '#eadcfb', fg: '#54209c' });
        if (t > T.sort - .5) { const S = P.map(([x, y], i) => { const a = i / (P.length - 1) * 2 * Math.PI, w = [c[0] + (v ? .55 : .85) * Math.cos(a) * (1 + .12 * Math.sin(a * 4)), c[1] + (v ? .85 : 1.0) * Math.sin(a)]; return mix([x, y + by], w, q); }); D.tube(S, .19, VIR, 1); }
        const N = Bio.places(v ? 9 : 14, l * .74, h * .5, 41); N.forEach(([x, y], i) => { const k = seg(t, T.sort + 1.2 + i * .1, T.sort + 1.6 + i * .1); if (k > 0) Viv.d3('phage_t4', x, y + by, .26 * pop(k), k, (hasard(i) - .5)); }); pil(_('Le cycle lytique commence.', 'The lytic cycle begins.'), 0, v ? -4.0 : -3.85, show(t, T.sort + 1.3), OR);
      });
      /* herpes: asleep in a neuron, then on the lip */
      const a4 = show(t, T.herpes, null, .6); if (a4 > .01) D.groupe(a4, () => {
        const w = v ? 9.4 : 11.0, x0 = v ? -.7 : -4.6, y0 = v ? 2.35 : -.35, n = (a, b) => [x0 + a * w, y0 + b * w], S = n(-.19, .035), f = seg(t, T.feu - 1.5, T.feu + .1), R = v ? 2.65 : 3.2, C = v ? [1.5, -2.9] : [7.3, -.45];
        D.pic('neurone', x0, y0, w, 1); const A = [n(-.13, .02), n(.02, -.03), n(.2, -.01), n(.34, -.02), n(.45, .06)]; const anneau = (x, y, r, al) => D.tube(Array.from({ length: 25 }, (_, i) => { const a = i / 24 * 2 * Math.PI; return [x + r * Math.cos(a) * (1 + .13 * Math.sin(a * 4)), y + r * .72 * Math.sin(a)]; }), .11, VIR, al); anneau(S[0], S[1], .34, show(t, T.dort - .8)); Bio.ici(S[0], S[1], .75, bump(t, T.dort - .3, T.dort + 1.8));
        nom(_('virus de l’herpès,|endormi', 'herpes virus,|asleep'), v ? -2.9 : -6.4, v ? 5.2 : 3.6, [S[0], S[1] + .2], show(t, T.dort - .2), ROUGE); pil(_('neurone', 'neuron'), ...n(.12, -.13), show(t, T.dort - .6));
        D.loupe(null, C[0], C[1], R, show(t, T.feu - 1.6), () => { const z = R * .60; Viv.d3('bouche_saine', 0, 0, z, 1); Viv.d3('bouche_feu', 0, 0, z, seg(t, T.feu - .1, T.feu + .9)); }); const Rt = Bio.route(D.lisse([...A, [C[0] - R * .4, C[1] + R * .55], [C[0] + R * .56, C[1] + R * .28]])); for (let i = 0; i < 5; i++) { const k = seg(t, T.feu - 1.5 + i * .16, T.feu + .1 + i * .16); if (k > 0 && k < 1) { const p = Rt.en(k); D.ball(VIR, p[0], p[1], .14); } } nom(_('feu sauvage', 'cold sore'), v ? 3.6 : 9.2, v ? .35 : 3.45, [C[0] + R * .60, C[1] + R * .30], show(t, T.feu + .3));
      });
    },

    /* ---- mistakes in the copies ---- */
    5(t) {
      const v = D.v, y0 = v ? -2.3 : -1.9, a1 = 1 - seg(t, T.copie - .4, T.copie + .3);
      if (a1 > .01) D.groupe(a1, () => {
        const X = v ? [-2.9, 2.9] : [-7.4, 0, 7.4], R = v ? 1.45 : 1.5, z = R / 1.45 * .92, H = X.map((x, i) => { const k = seg(t, T.bourgeon - 3.9 + i * .9, T.bourgeon + .8 + i * .9); return [x, L(y0 - R - .75, y0 + R + (v ? 2.4 : 1.35) + .15 * Math.sin(t + i), k), k]; }), B = D.bords, q = R * .93 + .5, P = [[B.l - 1, y0]], g = D.g;
        for (const [c, y] of H) { const d = y0 - y; if (Math.abs(d) >= q) continue; const e = Math.asin(d / q); for (let i = 0; i <= 30; i++) { const a = L(Math.PI - e, e, i / 30); P.push([c + q * Math.cos(a), y + q * Math.sin(a)]); } } P.push([B.r + 1, y0]);
        const f = g.createLinearGradient(0, D.Y(y0 + 2), 0, D.Y(B.b)); f.addColorStop(0, '#fbe0d4'); f.addColorStop(1, '#f6cdbd'); g.fillStyle = f; g.beginPath(); for (const [x, y] of P) g.lineTo(D.X(x), D.Y(y)); g.lineTo(D.X(B.r + 1), D.Y(B.b - 1)); g.lineTo(D.X(B.l - 1), D.Y(B.b - 1)); g.fill();
        for (const [x, y, k] of H) { const d = cl((y - y0 - q) / .35), e = Math.asin(cl((y0 - y) / q, -1, 1)); if (d < 1) { D.ball('#b98ad6', x, y, R * .86, Math.min(1, k * 8) * (1 - d)); for (let j = 0; j < 4; j++) D.onde(x - .72 + j * .48, y - .62, x - .72 + j * .48, y + .62, .13, 3, (1 - d) * Math.min(1, k * 8), VIR, .09); for (let j = 0; j < 20; j++) { const a = j / 20 * 2 * Math.PI, haut = Math.cos(a - Math.PI / 2) > Math.cos(Math.PI / 2 - e - .12); if (haut && Math.abs(y - y0) < q) { const p = r => [x + Math.cos(a) * r, y + Math.sin(a) * r]; D.tube([p(q + .18), p(q + .5)], .13, '#2f86d6', 1 - d); D.ball('#3f8fd6', ...p(q + .58), .15, 1 - d); } } } Viv.d3('grippe', x, y, z * 1.08, d, .1 * Math.sin(t * .8 + x)); }
        Bio.peau(P, { t, z: .5, c: '#e58a98' });
        pil(_('ta cellule', 'your cell'), v ? -3.6 : -9.2, y0 - (v ? 3.0 : 1.6), show(t, .4, T.bourgeon + 1.6)); pil(_('ta cellule, toujours entière', 'your cell, still whole'), v ? 0 : -7.6, y0 - (v ? 3.0 : 1.6), show(t, T.bourgeon + 1.5)); nom(_('membrane de la cellule', 'cell membrane'), v ? 0 : 3.7, v ? -.2 : 1.0, [v ? 0 : 3.7, y0 + .5], show(t, T.bourgeon + 1.4), ROSE);
      });
      /* the same message copied four times: one wrong letter here and there */
      const a2 = show(t, T.copie - .1, T.change + .2, .6), n = v ? 11 : 15, seq = seq0.slice(0, n), pas = v ? .92 : 1.12, x0 = -(n - 1) / 2 * pas, fautes = v ? [null, [3, 'A'], null, [8, 'U']] : [null, [4, 'A'], null, [11, 'G']]; if (a2 > .01) D.groupe(a2, () => {
        const Y = v ? [3.8, 1.5, -.8, -3.1] : [2.55, .8, -.95, -2.7], z = v ? 1.1 : 1.3; pil(_('original', 'original'), v ? -4.0 : x0 - 1.9, Y[0] + (v ? 1.15 : .35), 1, { size: .4 });
        Y.forEach((y, i) => { const k = i ? lin(t, T.copie + (i - 1) * .55, T.copie + 1.9 + (i - 1) * .55) : 1, f = fautes[i], s = [...seq].map((c, j) => f && f[0] === j ? f[1] : c).join(''); D.brin(s, x0, y, 1, { pas: pas / z, z, c: i ? '#b98ad6' : VIR, al: j => cl(k * n - j), lettre: 1 }); if (i) pil(_('copie ', 'copy ') + i, v ? -4.0 : x0 - 1.9, y + (v ? 1.15 : .35), cl(k * 4), { size: .4 }); if (f) { const m = seg(t, T.fautes - .3 + i * .15, T.fautes + .3 + i * .15); Bio.ici(x0 + f[0] * pas, y + .5, .92, m, RED); } }); pil(_('des fautes que rien ne corrige', 'mistakes that nothing corrects'), 0, v ? -4.7 : -3.85, show(t, T.fautes + .3), { ...ROUGE });
      });
      /* its surface changes */
      const a3 = show(t, T.change, T.def + .2, .6); if (a3 > .01) D.groupe(a3, () => {
        const k = seg(t, T.forme - .5, T.forme + .8), z = v ? 1.35 : 1.62, x = v ? 0 : -5.2, y = v ? 2.55 : 0; D.shade(x, y - .5, 2.2, 1); Viv.d3('grippe', x, y, z, 1 - k, t * .12); Viv.d3('grippe2', x, y, z, k, t * .12);
        const X = v ? 0 : 5.0, Y = v ? -3.0 : -.1, R = v ? 2.35 : 3.3, c = melange('#2f86d6', '#7a4fc4', k), p = [x + 1.42 * z, y - (v ? .9 : -.55) * z]; D.loupe(v ? [x + .5, y - 1.72 * z] : p, X, Y, R, show(t, T.change + .4), () => { const s = R / 3.3, B = -2.5 * s, tete = 1.2 * s; D.ball('#e79aa4', 0, B - 5.0 * s, 5.4 * s); D.tube([[0, B + .1], [0, tete - .4 * s]], .62 * s, c); for (const [q, w] of [[-1, 1], [1, 1], [0, 1.1]]) VIbout(q * .62 * s * (1 + .0 * k), tete + (q ? 0 : .72 * s), Math.PI / 2, .72 * s * w * (1 - k), 0, c, 1); if (k > .02) for (const [q, y1] of [[-1, 0], [1, 0], [0, .95]]) VIbout(q * .95 * s, tete + y1 * s, Math.PI / 2 - q * .9, .72 * s * k, 1, c, 1); });
        nom(_('protéine de surface', 'surface protein'), v ? -2.7 : 8.6, v ? -5.3 : 3.6, [X + (v ? -.3 : .5) * R / 3.3, Y + (v ? -.6 : 1.1) * R / 3.3], show(t, T.change + .9), { bg: '#fff' });
      });
      /* antibodies that no longer fit, and a new vaccine each year */
      const a4 = show(t, T.def, null, .6), f = seg(t, T.annee - 1.6, T.annee - .6); if (a4 > .01) D.groupe(a4, () => {
        const an = (x, y, a, s, al = 1) => D.pic('anticorps', x, y, s, al, a);
        if (f < .99) D.groupe(1 - f, () => { [[v ? 0 : -5.6, v ? 3.15 : .45, 'grippe', 1], [v ? 0 : 5.6, v ? -2.25 : .45, 'grippe2', 0]].forEach(([x, y, im, ok], j) => { const z = v ? .80 : 1.10; D.shade(x, y - .4, 1.7 * z, 1); Viv.d3(im, x, y, z); for (let i = 0; i < 9; i++) { const a = i * 2 * Math.PI / 9 + .2, k = seg(t, T.def + .1 + i * .06, T.def + 1.2 + i * .06), q = ok ? L(4.6, 2.55, k) : 3.15 - .25 * Math.abs(Math.sin(t * 1.7 + i)) + 1.6 * (1 - k), p = [x + Math.cos(a) * q * z * (v && ok < 2 ? 1.0 : 1), y + Math.sin(a) * q * z * (v ? .92 : .86)]; if (Math.abs(p[1]) < 5.6) an(p[0], p[1], a + Math.PI / 2, .95 * z, k); } pil(ok ? _('virus de l’an dernier', 'last year’s virus') : _('nouveau virus', 'new virus'), x, y - (v ? 2.65 : 4.15), show(t, T.def + .5), { size: .44 }); }); });
        if (f > .01) D.groupe(f, () => [['grippe', _('cet hiver', 'this winter'), '#f6b74a'], ['grippe2', _('l’hiver prochain', 'next winter'), '#a98be0'], ['grippe3', _('l’hiver suivant', 'the winter after'), '#6fc79a']].forEach(([im, m, c], i) => { const k = seg(t, T.annee - 1.2 + i * .45, T.annee - .4 + i * .45), x = v ? -2.2 : -7.4 + i * 7.4, y = v ? 3.6 - i * 3.7 : 1.35; if (k <= 0) return; D.shade(x, y - .3, 1.1, k); Viv.d3(im, x, y, (v ? .72 : 1.0) * L(.8, 1, k), k, t * .1); D.tourne(v ? 2.6 : x, v ? y + .1 : -1.75, 0, () => Viv.d3('seringue', v ? 2.6 : x + .1, v ? y + .1 : -1.75, v ? .62 : .82, k)); D.plaque((v ? 2.6 + .95 * .62 : x + .1 + .62 * .82), v ? y + .1 : -1.75, .1, .1, c, 0); pil(m, v ? 2.6 : x, v ? y - 1.0 : -3.35, k, { size: .46 }); }));
      });
    },

    /* ---- antibiotic or vaccine ---- */
    6(t) {
      const v = D.v, a1 = 1 - seg(t, T.vac - .4, T.vac + .3), rx = v ? 0 : -5.3, ry = v ? 2.6 : .2;
      if (a1 > .01) D.groupe(a1, () => {
        const l = v ? 6.6 : 8.2, h = v ? 2.8 : 3.5, casse = (t - T.paroi - .3) / 1.7, g = 1 + .06 * seg(t, T.paroi - .8, T.paroi + .3), bas = v ? -2.9 : .2, vx = v ? 0 : 5.6, ox = L(0, rx, seg(t, T.ni - .8, T.ni)), Y = L(v ? .3 : -.2, ry, seg(t, T.ni - .8, T.ni)), k2 = show(t, T.ni - .3);
        /* the medicine: small grains out of a capsule */
        const grains = (cx, cy, t0, stop, r) => { for (let i = 0; i < 16; i++) { const a = -.35 + i / 16 * 2 * Math.PI, u = mod((t - t0) * .55 + hasard(i + 1), 1), k = show(t, t0 + hasard(i + 1) * .8); if (k <= 0) continue; const d = stop ? L(r * 1.55, r * .92, Math.sin(Math.PI * Math.min(1, u * 1.0))) : L(r * 1.7, r * .95, Math.min(1, u * 1.6)); D.ball('#f0a01e', cx + Math.cos(a) * d * (l / h * .8 * (stop ? .62 : 1)), cy + Math.sin(a) * d, .13, k * (stop ? 1 : 1 - cl(u * 1.6 - 1.2))); } };
        if (casse < 0) Viv.bacille(ox, Y, l * g, h * g, {}); else { D.groupe(1 - .86 * cl(casse * 1.6), () => Viv.bacille(ox, Y, l * g, h * g, {})); VIeclats(ox, Y, l * g, h * g, casse, '#5fae86', 1 - .75 * cl(casse - .9)); }
        D.groupe(1 - cl(casse * .8), () => grains(ox, Y, T.anti + .4, false, h / 2)); Viv.d3('gelule', ox, Y + h / 2 + (v ? 1.3 : 1.35), .8, show(t, T.anti + .1), .25); pil(_('bactérie', 'bacterium'), ox, Y - h / 2 - .95, show(t, .3) * (1 - .0), { size: .46 });
        if (k2 > 0) { const z = v ? 1.02 : 1.12; D.shade(vx, bas - .5, 1.7 * z, k2); Viv.d3('adeno', vx, bas, z, k2, .05 * Math.sin(t)); grains(vx, bas, T.ni + .3, true, 1.75 * z); Viv.d3('gelule', vx + (v ? 3.2 : 0), bas + (v ? 1.6 : 1.75 + 1.35), .8, k2, .25); pil(_('virus du rhume', 'cold virus'), vx, bas - 2.7 * (v ? .92 : 1), k2, { size: .46 }); pil(_('aucun effet', 'no effect'), vx + (v ? -3.4 : 3.6), bas + (v ? 1.7 : 2.3), show(t, T.rien - .2), { size: .5, ...ROUGE }); pil(_('paroi détruite', 'wall destroyed'), ox + (v ? 2.9 : 3.5), Y + (v ? 1.95 : 2.6), show(t, T.paroi + 1.4), { size: .5, ...VERT }); }
        else pil(_('paroi détruite', 'wall destroyed'), ox + (v ? 2.9 : 5.2), Y + 2.4, show(t, T.paroi + 1.0), { size: .5, ...VERT });
      });
      /* a vaccine shows a piece of the virus to a white blood cell */
      const a2 = show(t, T.vac - .1, T.couvrent - 1.5, .7); if (a2 > .01) D.groupe(a2, () => {
        const C = v ? [0, -1.7] : [3.6, -.3], s = v ? 5.2 : 6.4, inj = seg(t, T.vac + .5, T.vac + 1.6), A = v ? [-1.3, 3.9] : [-7.2, 1.9]; D.tourne(A[0], A[1], v ? -.35 : -.28, () => Viv.d3('seringue', A[0], A[1], v ? 1.05 : 1.25, 1)); D.pic('lympho_b', C[0], C[1], s, 1, .06 * Math.sin(t * .7));
        for (let i = 0; i < 5; i++) { const a = v ? Math.PI * (.22 + .14 * i) : Math.PI * (.62 + .19 * i), k = seg(t, T.piece - 1.3 + i * .15, T.piece + .1 + i * .15), D0 = [A[0] + (v ? 3.6 : 4.4), A[1] - (v ? 1.3 : 1.25)], p = mix(D0, [C[0] + Math.cos(a) * s * .56, C[1] + Math.sin(a) * s * .56], k); if (k > 0) { D.tube([[p[0] + Math.cos(a) * .62, p[1] + Math.sin(a) * .62], [p[0] + Math.cos(a) * .1, p[1] + Math.sin(a) * .1]], .15, '#c23b46', Math.min(1, k * 4)); for (const q of [-.5, 0, .5]) D.ball('#e2505c', p[0] + Math.cos(a + q * 2.4) * .22, p[1] + Math.sin(a + q * 2.4) * .22, .19, Math.min(1, k * 4)); } }
        nom(_('pièce du virus', 'piece of the virus'), v ? 3.3 : -1.7, v ? 2.7 : -2.7, v ? [C[0] + Math.cos(Math.PI * .36) * s * .6, C[1] + Math.sin(Math.PI * .36) * s * .6] : [C[0] + Math.cos(Math.PI * 1.19) * s * .6, C[1] + Math.sin(Math.PI * 1.19) * s * .6], show(t, T.piece), ROUGE); pil(_('vaccin', 'vaccine'), v ? -3.6 : -7.6, v ? 5.1 : 3.65, show(t, T.vac + .3), { size: .48 }); pil(_('globule blanc', 'white blood cell'), C[0] + (v ? 0 : 4.9), C[1] - (v ? 3.2 : 2.9), show(t, T.vac + .9), { size: .46 });
        const n = 10; for (let i = 0; i < n; i++) { const k = seg(t, T.ils + .1 + i * .10, T.ils + 1.5 + i * .10); if (k > 0) { const a = i * 2.4, d = L(s * .3, s * .3 + 3.4, k); D.pic('anticorps', C[0] + Math.cos(a) * d * (v ? .8 : 1.5), C[1] + Math.sin(a) * d * .78, .95, Math.min(1, k * 3), a); } } pil(_('anticorps', 'antibodies'), v ? 3.4 : 8.8, v ? -4.9 : 2.9, show(t, T.ils + .8), { size: .46, ...OR });
      });
      /* the virus comes: it is covered, its key is hidden */
      const a3 = show(t, T.couvrent - 1.5, null, .7); if (a3 > .01) D.groupe(a3, () => {
        const y0 = v ? -3.3 : -2.6, z = v ? 1.22 : 1.12, X = v ? [-3.6, 0, 3.6] : [-8, -4, 0, 4, 8]; VIpeau(y0, t); for (const x of X) VIrecepteur(x, y0 + .5, 1.15, 0);
        const c = keys(t, [v ? -2 : -7, 5], [[T.couvrent - 1.3, T.couvrent + .4, [0, v ? 2.0 : 1.35]]]), d = .12 * Math.sin(t * 1.4) - .18 * bump(t, T.serrure - .6, T.serrure + .6); D.shade(c[0], c[1] - .3, 1.8 * z, 1); Viv.d3('corona', c[0] + .1 * Math.sin(t), c[1] + d, z, 1, .06 * Math.sin(t)); for (let i = 0; i < 13; i++) { const a = i * 2 * Math.PI / 13 + .24, k = seg(t, T.couvrent - .4 + i * .07, T.couvrent + .7 + i * .07), q = L(5, 2.42, k); if (k > 0) D.pic('anticorps', c[0] + .1 * Math.sin(t) + Math.cos(a) * q * z, c[1] + d + Math.sin(a) * q * z, 1.02, Math.min(1, k * 2), a + Math.PI / 2); }
        nom(_('anticorps', 'antibodies'), v ? -3.5 : -6.4, v ? 5.0 : 2.8, [c[0] - 2.35 * z * .82, c[1] + 2.35 * z * .55], show(t, T.couvrent + .7), OR); nom(_('récepteur libre', 'free receptor'), v ? 2.7 : 6.6, v ? -1.0 : -.2, [v ? 3.6 : 4.0, y0 + 1.8], show(t, T.serrure), VERT);
      });
    },

    bilan(t) {
      const v = D.v, a1 = show(t, .1), a2 = show(t, T.lytique - .6), a3 = show(t, T.lyso - .5), dim = 1 - .72 * seg(t, T.b2 - .3, T.b2 + .5), P = v ? [[0, 3.9], [-2.75, .1], [2.75, .1]] : [[-7.9, .5], [0, .5], [7.9, .5]];
      D.groupe(dim, () => {
        const [x, y] = P[0], z = v ? .78 : 1.25; D.shade(x - (v ? 1.6 : 0), y - .4, 1.6 * z, a1); Viv.d3('adeno_ouverte', x - (v ? 1.9 : 0), y, z, a1); const r = v ? [x + 1.9, y] : [x + 2.1, y - 2.0]; D.pic('ribo', r[0], r[1], 1.35, show(t, T.usine - .9)); D.croix(r[0], r[1], .62, show(t, T.usine - .1)); pil(_('sans usine', 'no factory'), r[0] + (v ? 0 : -2.1), v ? y - 1.35 : -3.3, show(t, T.usine), { size: .44 });
        const h = v ? 1.9 : 2.7, l = v ? 4.6 : 6.3, F = Bio.places(v ? 9 : 15, v ? 4.6 : 6.4, v ? 2.0 : 3.6, 61); if (a2 > 0) { const k = (t - T.lytique + .2) / 1.4; if (k < 0) Viv.bacille(P[1][0], P[1][1], l, h, { adn: 0, al: a2 }); VIeclats(P[1][0], P[1][1], l, h, k, '#5fae86', k >= 0 ? a2 : 0, .32); F.forEach(([p, q], i) => { const e = ez(k); Viv.d3('phage_t4', P[1][0] + L(p * .62, p, e), P[1][1] + L(q * .32, q, e), v ? .17 : .21, a2, (hasard(i) - .5) * 4 * e); }); pil(_('cycle lytique', 'lytic cycle'), P[1][0], v ? -2.35 : -3.3, a2, { size: .46, ...OR }); }
        if (a3 > 0) { Viv.bacille(P[2][0], P[2][1], l, h, { vif: 1, al: a3 }); Bio.ici(P[2][0] + l * .10, P[2][1] + h * .20, .62, bump(t, T.lyso, T.lyso + 2.4)); pil(_('cycle lysogénique', 'lysogenic cycle'), P[2][0], v ? -2.35 : -3.3, a3, { size: .46, ...ROUGE }); }
      });
      const b = show(t, T.b2 + .1); if (b > 0) D.groupe(b, () => { const X = v ? 0 : 0, Y = v ? -4.3 : .25, w = v ? 10.6 : 15.5, h = v ? 2.2 : 5.6; if (!v) D.carte(X, Y, w, h, 1); else D.carte(X, Y, w, h + .6, 1); const A = Bio.arbre(['b', ['a', 'e']], { x: X, y: v ? -4.75 : -.35, w: v ? 7.2 : 9.4, h: v ? 1.1 : 2.6, sens: 'haut', pied: v ? .3 : .6, racine: .1 }), k = lin(t, T.b2, T.b2 + 1.5); A.trace(k, { w: .11 }); for (const [n, s] of [['b', _('bactéries', 'bacteria')], ['a', _('archées', 'archaea')], ['e', _('eucaryotes', 'eukaryotes')]]) pil(s, A.bouts[n][0], A.bouts[n][1] + (v ? .3 : .4), cl(k * 5 - 4), { size: .46, ...BLEU }); if (!v) D.big(_('L’arbre du vivant', 'The tree of life'), X, Y + h / 2 - .55, .46, 1); });
      const e = show(t, T.vivants - .4); if (e > 0) { const p = v ? [0, 1.9] : [9.8, 2.2]; if (!v) { Viv.d3('grippe', p[0], p[1], .56, e, t * .1); Viv.d3('phage_t4', p[0], p[1] - 2.7, .42, e); pil(_('les virus,|à part', 'viruses,|apart'), p[0], p[1] - 4.7, e, { size: .46, ...ROUGE }); } else pil(_('Les virus n’y sont pas.', 'Viruses are not on it.'), 0, -2.35, e, { size: .46, ...ROUGE }); }
    }
  };
}
const PLANCHES = { phage: d => Bio.avec(d, () => { D.shade(0, -3.6, 2.6, .8); Viv.phage(0, -4.1, 1.72, 1, { ouvert: 1, adn: 1 }); }) };
