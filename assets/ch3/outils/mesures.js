/* The drawing tools of measurements for SCH3U: numbers whose digits are coloured, the scale of an instrument seen from close, glassware with its marks, a calculator, a ring, an axis with a band of possible values.
   Loaded with outils: ['mesures'] in lecon.js, after commun.js (S3). Everything is in Me, works in units and depends on the time only. */
const Me = {
  /* certain digits, estimated digit, zeros that do not count */
  C: { sur: '#1f55e0', est: '#c96a00', zero: '#8e99ae' },

  /* a number written the French way, in the language of the picture: Me.ecris('1 300,5 g') = 1,300.5 g in English */
  ecris(s) { return LG !== 'en' ? s : s.replace(/\d+(?:[\s\u00a0\u202f]\d{3})*(?:,\d+)?/g, m => { const [a, b] = m.split(','), A = a.replace(/[\s\u00a0\u202f]/g, ','); return b == null ? A : A + '.' + b; }); },
  /* a measurement digit by digit: Me.num('0,00621 kg', x, y, size, al): certain digits in blue, the estimated one in orange, zeros that do not count in grey. (x, y) = middle, or left edge with o.al = 'left'.
     o.n = how many digits count (without it, all those from the first one that is not a zero), o.est = 0: no estimated digit, o.sous = 0 to 1: a line under each digit that counts, o.nu = 0 to 1: everything in ink, o.k = i => opacity of the character i, o.w = weight, o.c = ink.
     Gives back the place of each character [[x, y, width, kind], ...]: kind = 'sur', 'est', 'zero', 'plus' (a digit too many) or 'mot' */
  num(s, x, y, size, al = 1, o = {}) {
    const m = s.match(/^[\d\s\u00a0\u202f,.]+/), n1 = m ? m[0].replace(/[\s\u00a0\u202f,.]+$/, '').length : 0, w = o.w || 750, W = [...s].map(c => D.width(c, size * D.u, w) / D.u), T = W.reduce((a, b) => a + b, 0), K = []; let vu = 0, der = -1, X = o.al === 'left' ? x : x - T / 2;
    [...s].forEach((c, i) => { if (i >= n1 || !/\d/.test(c)) return K.push('mot'); if (!vu && c === '0') return K.push('zero'); vu++; if (o.n && vu > o.n) return K.push('plus'); der = i; K.push('sur'); }); if (der >= 0 && o.est !== 0) K[der] = 'est';
    const R = [...s].map((c, i) => { const q = [X + W[i] / 2, y, W[i], K[i]]; X += W[i]; return q; }); if (al < .01) return R;
    [...s].forEach((c, i) => { const k = al * (o.k ? cl(o.k(i)) : 1), f = K[i] === 'plus' ? this.C.zero : this.C[K[i]] || o.c || INK; if (k < .01 || !c.trim()) return; D.big(c, R[i][0], y, size, k, { w, note: false, c: o.nu ? melange(f, o.c || INK, o.nu) : f }); if (o.sous && (K[i] === 'sur' || K[i] === 'est')) D.ligne([[R[i][0] - W[i] * .38, y - size * .60], [R[i][0] + W[i] * .38, y - size * .60]], f, size * .085, k * o.sous); });
    return R;
  },

  /* a line of calculation, its parts spaced by themselves: Me.calcul(['6,21 g', '÷', '0,40 mL', '=', '16 g/mL'], x, y, size, al, { k: i => opacity of the part i, sous: 1, larg: width allowed, est: 1 }). The numbers are written the French way and coloured by Me.num. Gives back [[x, width], ...] */
  calcul(P, x, y, size, al = 1, o = {}) {
    P = P.map(p => this.ecris(p)); const W = s => P.map(p => D.width(p, s * D.u, 750) / D.u), G = .42; let s = size, w = W(s), T = w.reduce((a, b) => a + b, 0) + G * s * (P.length - 1); if (o.larg && T > o.larg) { s *= o.larg / T; w = W(s); T = o.larg; } let X = o.al === 'left' ? x : x - T / 2; const R = P.map((_, i) => { const q = [X + w[i] / 2, w[i]]; X += w[i] + G * s; return q; }); if (al < .01) return R;
    P.forEach((p, i) => { const a = al * (o.k ? cl(o.k(i)) : 1); if (a < .01) return; /^\d/.test(p) ? this.num(p, R[i][0], y, s, a, { sous: o.sous ?? 0, nu: o.nu || 0 }) : D.big(p, R[i][0], y, s, a, { w: 750, note: false }); }); return R;
  },
  /* a value with k significant digits, written the French way: Me.arrondi(15.525, 2) = '16', (15.525, 1) = '2 × 10¹', (2.6992, 3) = '2,70'. Me.nsd('0,40') = 2: how many significant digits a written number has */
  arrondi(v, k) { const u = v * (1 + 1e-12), [m, e] = u.toExponential(k - 1).split('e'); if (+e >= k || +e < -3) return m.replace('.', ',') + ' × 10' + S3.exp(+e); return u.toFixed(Math.max(0, k - 1 - e)).replace('.', ',').replace(/^\d+/, q => q.replace(/\B(?=(\d{3})+$)/g, ' ')); },
  nsd(s) { return (s.match(/^[\d\s\u00a0\u202f,.]+/) || [''])[0].replace(/\D/g, '').replace(/^0+/, '').length; },

  /* ================= instruments =================
     The scale of an instrument from close: Me.lecture('cylindre', x, y, w, h, al, { v: 50.4, u: 1.5 }). (x, y) = middle of the piece shown, w = width of the tube, h = height of the piece, o.v = the value to read, o.c = the value at the height y (v), o.u = distance between two marks, o.dix = 0 to 1: ten parts between two marks.
     Kinds, in Me.INST: becher (a mark every 10 mL), cylindre (1 mL), cylindre10 (0,1 mL), burette (0,1 mL, 0 at the top), thermo (1 °C), regle (1 mm: a ribbon on a ruler; there w = length of the piece shown, h = its height). Gives back Y(value) = its height (its x for the ruler) */
  INST: {
    becher: { pas: 10, num: 10, d: 0, u: 'mL', nom: ['bécher', 'beaker'] }, cylindre: { pas: 1, num: 5, d: 1, u: 'mL', nom: ['cylindre gradué', 'graduated cylinder'] }, cylindre10: { pas: .1, num: .5, d: 2, u: 'mL', nom: ['petit cylindre', 'small cylinder'] },
    burette: { pas: .1, num: .5, d: 2, u: 'mL', bas: 1, nom: ['burette', 'burette'] }, thermo: { pas: 1, num: 5, d: 1, u: '°C', nom: ['thermomètre', 'thermometer'] }, regle: { pas: .1, num: .5, d: 2, u: 'cm', nom: ['règle', 'ruler'] }
  },
  lecture(k, x, y, w, h, al, o) {
    const I = this.INST[k], c = o.c ?? o.v, u = o.u || 1.2, s = I.bas ? -1 : 1, H = k === 'regle' ? w : h, Q = q => (k === 'regle' ? x : y) + s * (q - c) / I.pas * u, N = [], p = I.pas, r = Math.round(I.num / p), f = v => S3.nb(v, I.num < 1 ? 1 : 0); if (al < .01) return Q;
    for (let i = Math.ceil((c - H / 2 / u * p) / p - 1e-6); i <= (c + H / 2 / u * p) / p + 1e-6; i++) if (i >= 0) N.push([i * p, i % r === 0]);
    if (k === 'regle') {
      const b = y - h / 2, e = h * .56; D.plaque(x, b + e / 2, w, e, '#f3dca6', al, 0); D.ligne([[x - w / 2, b + e], [x + w / 2, b + e]], '#a8854a', .04, al); for (const [q, g] of N) { const X = Q(q); D.ligne([[X, b + e], [X, b + e - h * (g ? .26 : .15)]], '#3d3524', g ? .055 : .04, al); if (g) D.big(f(q), X, b + e - h * .37, h * .15, al, { w: 700, note: false, c: '#3d3524' }); }
      const X = Q(o.v), a = x - w / 2; D.plaque((a + X) / 2, b + e + h * .15, X - a, h * .24, '#8d96a8', al, 0); D.plaque((a + X) / 2, b + e + h * .19, X - a, h * .07, '#d7dce6', al, 0); D.ligne([[X, b + e + h * .30], [X, b + e - .02 * h]], this.C.est, .045, al * (o.fil ?? 0), { tirets: 1 }); if (o.dix) this.dix_(o.v, Q, I, al * o.dix, 1, b + e + h * .32, h * .12); return Q;
    }
    const b = y - h / 2, t = y + h / 2, yv = cl(Q(o.v), b, t);
    if (k === 'thermo') {
      D.plaque(x, y, w, h, '#ffffff', al * .92, 0); for (const e of [-1, 1]) D.ligne([[x + e * w / 2, b], [x + e * w / 2, t]], '#7f8dab', .05, al); D.plaque(x, y, w * .16, h, '#e3e8f1', al, 0); D.plaque(x, (b + yv) / 2, w * .13, yv - b, '#d23b3b', al, 0); D.plaque(x - w * .03, (b + yv) / 2, w * .03, yv - b, '#f29a94', al, 0);
      for (const [q, g] of N) { const Y = Q(q); D.ligne([[x + w * .12, Y], [x + w * (g ? .30 : .22), Y]], '#3d465c', g ? .055 : .04, al); if (g) D.big(f(q), x + w * .335, Y, Math.min(.15 * w, u * .8), al, { al: 'left', w: 700, note: false }); }
    } else {
      const m = [], g0 = (o.creux ?? .10) * Math.min(w, 3.4); for (let i = 0; i <= 28; i++) { const q = -1 + i / 14; m.push([x + q * w / 2, yv + g0 * Math.abs(q) ** 3]); } D.plaque(x, y, w, h, '#ffffff', al * .62, 0); D.ligne([[x - w / 2, b], ...m, [x + w / 2, b]], '#a9d6f7', 0, al * .82, { ferme: 1, plein: '#a9d6f7' }); D.ligne(m, '#2f77b5', .055, al); D.ligne(m.map(([a, e]) => [a, e - .07]), '#ffffff', .05, al * .6);
      for (const e of [-1, 1]) { D.plaque(x + e * (w / 2 + .035 * w), y, .07 * w, h, '#cfdaec', al * .92, 0); D.ligne([[x + e * (w / 2 + .07 * w), b], [x + e * (w / 2 + .07 * w), t]], '#7f8dab', .05, al); D.ligne([[x + e * w / 2, b], [x + e * w / 2, t]], '#a7b4cd', .03, al); }
      for (const [q, g] of N) { const Y = Q(q); D.ligne([[x - w * .5, Y], [x - w * (g ? .16 : .28), Y]], '#2c3550', g ? .06 : .045, al); if (g) D.big(f(q), x - w * .12, Y, Math.min(.17 * w, u * .8, .62), al, { al: 'left', w: 700, note: false }); }
    }
    if (o.fil) D.ligne([[x - w * .5, yv], [x + w * .62, yv]], this.C.est, .05, al * o.fil, { tirets: 1 }); if (o.dix) this.dix_(o.v, Q, I, al * o.dix, 0, x + w * (k === 'thermo' ? -.42 : .17), w * .27); return Q;
  },
  /* ten parts between the two marks around the value v */
  dix_(v, Q, I, al, lat, a, l) { const n = Math.floor(v / I.pas + 1e-6) * I.pas; for (let i = 0; i <= 10; i++) { const q = Q(n + i * I.pas / 10), e = i % 5 === 0 ? 1 : .62; D.ligne(lat ? [[q, a], [q, a + l * e]] : [[a, q], [a + l * e, q]], this.C.est, .04, al); } if (lat) D.ligne([[Q(n), a], [Q(n + I.pas), a]], this.C.est, .04, al); else D.ligne([[a, Q(n)], [a, Q(n + I.pas)]], this.C.est, .04, al); },
  /* a piece of an instrument in a frame w x h (the width of the tube is found by itself): Me.fenetre('burette', x, y, w, h, al, { v, c, u, dix }) */
  fenetre(k, x, y, w, h, al, o) { if (al < .01) return; let Q; D.plaque(x + .05, y - .09, w, h, 'rgba(27,22,51,.12)', al, .12); D.groupe(al, () => D.coupe(() => { const g = D.g; g.beginPath(); g.rect(D.X(x - w / 2), D.Y(y + h / 2), w * D.u, h * D.u); }, () => { D.plaque(x, y, w, h, '#f4f8ff', 1, 0); Q = k === 'regle' ? this.lecture(k, x, y, w, Math.min(h, 3.4), 1, o) : this.lecture(k, x, y, w * (k === 'thermo' ? .62 : .66), h, 1, o); })); D.ligne([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], '#8fa3c7', .05, al, { ferme: 1 }); return Q; },

  /* a whole graduated cylinder: (x, y) = middle of its foot, w = width of the tube, h = height. o.v = volume, o.max (100), o.pas = a mark every... (2), o.num = a number every... (20), o.dans(b) draws at the bottom (b = its height). Gives back { Y: v => height, r } */
  cylindre(x, y, w, h, al = 1, o = {}) {
    const max = o.max || 100, pas = o.pas || 2, num = o.num || 20, b = y + .05 * h, H = .80 * h, Y = q => b + .01 * h + q / max * H, r = w / 2, R = { Y, r, b }; if (al < .01) return R; const yv = Y(o.v ?? 50), t = y + h, m = []; for (let i = 0; i <= 14; i++) { const q = -1 + i / 7; m.push([x + q * r, yv + .10 * w * Math.abs(q) ** 3]); }
    D.pic('ombre', x, y, w * 3.0, al * .45, 0, .16); D.ligne([[x - w * 1.02, y], [x + w * 1.02, y], [x + w * .86, y + .032 * h], [x - w * .86, y + .032 * h]], '#7f8dab', .04, al, { ferme: 1, plein: '#d6e0f0' }); D.plaque(x, (b + t) / 2, w, t - b, '#ffffff', al * .55, 0); if (o.dans) o.dans(b);
    D.ligne([[x - r, b], ...m, [x + r, b]], '#8ecbf5', 0, al * .58, { ferme: 1, plein: '#8ecbf5' }); D.ligne(m, '#2f77b5', .04, al); for (let i = 1; i * pas <= max + 1e-6; i++) { const q = i * pas, g = Math.abs(q / num - Math.round(q / num)) < 1e-6; D.ligne([[x - r, Y(q)], [x - r + w * (g ? .42 : .22), Y(q)]], '#3d465c', g ? .04 : .028, al * .9); if (g && o.chiffres !== 0) D.big(S3.nb(q), x + r * .92, Y(q), Math.min(.30 * w, .075 * h), al, { al: 'right', w: 700, note: false }); }
    D.ligne([[x - r - .10 * w, t + .012 * h], [x - r, t - .02 * h], [x - r, b], [x + r, b], [x + r, t - .02 * h], [x + r + .04 * w, t + .005 * h]], '#7f8dab', .055, al); D.plaque(x + r * .72, (b + t) / 2, w * .06, (t - b) * .9, '#ffffff', al * .5, .02); return R;
  },
  /* a whole burette without its stand: (x, y) = its tip, h = height. o.v = the reading (0 at the top), o.max (50). Gives back { Y } */
  burette(x, y, h, al = 1, o = {}) {
    const max = o.max || 50, w = o.w || .055 * h, b = y + .16 * h, H = .74 * h, Y = q => b + .03 * h + (1 - q / max) * H, t = y + h, r = w / 2; if (al < .01) return { Y }; const yv = Y(o.v ?? 0); D.plaque(x, (b + t) / 2, w, t - b, '#ffffff', al * .7, 0); D.plaque(x, (b + yv) / 2, w, yv - b, '#8ecbf5', al * .7, 0); D.ligne([[x - r, yv], [x + r, yv]], '#2f77b5', .04, al);
    for (let i = 0; i <= max; i += 1) { const g = i % 10 === 0; D.ligne([[x - r, Y(i)], [x - r + w * (g ? .7 : .35), Y(i)]], '#3d465c', g ? .035 : .02, al * .85); if (g) D.big(String(i), x + r + .10 * w + .02, Y(i), .042 * h, al, { al: 'left', w: 700, note: false }); }
    D.ligne([[x - r, t], [x - r, b], [x - r * .5, b - .02 * h], [x - r * .5, y + .02 * h], [x, y], [x + r * .5, y + .02 * h], [x + r * .5, b - .02 * h], [x + r, b], [x + r, t]], '#7f8dab', .045, al); D.plaque(x, y + .095 * h, .10 * h, .026 * h, '#c2453c', al, .02); D.plaque(x + .055 * h, y + .095 * h, .018 * h, .065 * h, '#8f2f28', al, .02); return { Y };
  },
  /* an eye seen from the side, s = 1 looks right, −1 left */
  oeil(x, y, r, s = 1, al = 1) { if (al < .01) return; const A = u => [x + u * r, y + r * .52 * Math.sqrt(Math.max(0, 1 - u * u))], B = u => [x + u * r, y - r * .46 * Math.sqrt(Math.max(0, 1 - u * u))], H = Array.from({ length: 17 }, (_, i) => -1 + i / 8); D.ligne([...H.map(A), ...H.reverse().map(B)], INK, .05, al, { ferme: 1, plein: '#ffffff' }); D.ball_([x + s * r * .42, y], r * .40, '#3f7fd0', al); D.ball_([x + s * r * .52, y], r * .21, INK, al); D.ball_([x + s * r * .42, y + r * .12], r * .09, '#ffffff', al); },

  /* a calculator: (x, y) = middle, w = width (its height is 1,32 w). s = what its screen shows, o.n = number of digits to keep and o.k = 0 to 1: the others turn grey and are crossed out */
  calculette(x, y, w, s, al = 1, o = {}) {
    const h = 1.32 * w, yE = y + .36 * h, S = Math.min(.17 * w, .74 * w / Math.max(.01, D.width(s, 100, 700) / 100)); if (al < .01) return; D.pic('ombre', x, y - .50 * h, w * 1.3, al * .5, 0, .12); D.plaque(x, y, w, h, '#26304a', al, .09 * w); D.plaque(x, y + .01 * w, w * .97, h * .975, '#3b4766', al, .08 * w); D.plaque(x, yE, .86 * w, .24 * w, '#1b2336', al, .03 * w); D.plaque(x, yE, .83 * w, .21 * w, '#dcebdf', al, .02 * w);
    const T = D.width(s, S * D.u, 700) / D.u; let X = x + .37 * w - T, vu = 0; [...s].forEach(c => { const l = D.width(c, S * D.u, 700) / D.u, d = /\d/.test(c); if (d && (vu || c !== '0')) vu++; const p = d && o.n && vu > o.n ? o.k ?? 1 : 0; D.big(c, X + l / 2, yE, S, al * (1 - .45 * p), { w: 700, note: false, c: melange('#16301f', '#7d8f85', p) }); if (p > .01 && d) D.ligne([[X + l * .06, yE - S * .30], [X + l * (.06 + .88 * p), yE + S * (-.30 + .60 * p)]], '#c2262e', S * .055, al * p); X += l; });
    const K = [['7', '8', '9', '÷'], ['4', '5', '6', '×'], ['1', '2', '3', '−'], ['0', LG === 'en' ? '.' : ',', '=', '+']]; K.forEach((l, j) => l.forEach((c, i) => { const X = x + (i - 1.5) * .205 * w, Y = y + .115 * h - j * .165 * h, op = i === 3 || c === '='; D.plaque(X, Y - .012 * w, .17 * w, .135 * w, '#1b2336', al, .03 * w); D.plaque(X, Y, .17 * w, .13 * w, op ? '#f0a73a' : '#eef1f7', al, .03 * w); D.big(c, X, Y, .085 * w, al, { w: 700, note: false }); }));
  },

  /* ================= a ring =================
     Me.bague(x, y, r, al): lying on a table, seen a little from above; (x, y) = its middle, r = radius. o.c = colour ('#e2ad35' gold, '#c3cad6' silver), o.e = height of the band (.42 r), o.p = how flat the ellipse is (.36) */
  bague(x, y, r, al = 1, o = {}) {
    if (al < .01) return; const c = o.c || '#e2ad35', e = (o.e ?? .42) * r, p = o.p ?? .36, q = r * .87, g = (S, a = r) => { const G = D.g.createLinearGradient(D.X(x - a), 0, D.X(x + a), 0); S.forEach(([i, k]) => G.addColorStop(i, k)); return G; }, arc = (R, dy, a, b) => Array.from({ length: 25 }, (_, i) => { const t = L(a, b, i / 24); return [x + R * Math.cos(t), y + dy + R * p * Math.sin(t)]; }), P = Math.PI, h = e / 2;
    if (o.ombre !== 0) D.pic('ombre', x, y - h - r * p * .5, r * 2.9, al * .5, 0, .34); D.ligne([...arc(q, h, 0, P), ...arc(q, -h, P, 0)], sombre(c, .5), 0, al, { ferme: 1, plein: g([[0, sombre(c, .15)], [.25, sombre(c, .45)], [.6, sombre(c, .25)], [.8, clair(c, .35)], [1, sombre(c, .35)]], q) });
    D.ligne([...arc(r, h, P, 2 * P), ...arc(r, -h, 2 * P, P)], sombre(c, .45), .025 * r, al, { ferme: 1, plein: g([[0, sombre(c, .40)], [.14, c], [.28, clair(c, .75)], [.42, c], [.70, sombre(c, .12)], [.86, clair(c, .30)], [1, sombre(c, .45)]]) }); D.ligne([...arc(r, h, 0, 2 * P), ...arc(q, h, 2 * P, 0)], sombre(c, .35), 0, al, { ferme: 1, plein: g([[0, clair(c, .15)], [.3, clair(c, .65)], [.6, clair(c, .10)], [1, clair(c, .45)]]) });
  },
  /* the same ring hanging from a thread whose top is [X, Y]; (x, y) = middle of the ring */
  pendue(x, y, r, haut, al = 1, o = {}) {
    if (al < .01) return; const c = o.c || '#e2ad35', arc = (R, k, dx = 0) => Array.from({ length: 41 }, (_, i) => { const t = i * Math.PI / 20; return [x + dx + R * k * Math.cos(t), y + R * Math.sin(t)]; }); D.ligne([haut, [x, y + r]], '#5d6b85', .035, al); const G = D.g.createLinearGradient(D.X(x - r), D.Y(y + r), D.X(x + r), D.Y(y - r)); [[0, clair(c, .55)], [.3, c], [.55, sombre(c, .25)], [.75, c], [1, sombre(c, .45)]].forEach(([a, b]) => G.addColorStop(a, b));
    D.ligne([...arc(r, .80, .14 * r), ...arc(r * .80, .76, .14 * r).reverse()], c, 0, al, { ferme: 1, plein: sombre(c, .30) }); D.ligne(arc(r, .80, .14 * r), sombre(c, .45), .02 * r, al, { ferme: 1 }); D.ligne([...arc(r, .80), ...arc(r * .78, .76).reverse()], c, 0, al, { ferme: 1, plein: G }); for (const [R, k] of [[r, .80], [r * .78, .76]]) D.ligne(arc(R, k), sombre(c, .45), .022 * r, al, { ferme: 1 });
  },

  /* ================= what the result can be =================
     an axis with the values of known substances, and a band: Me.axe(x, y, w, al, { min: 6, max: 22, pas: 2, M: [[15.5, 'or 18 carats', colour], ...], bande: [12, 21], kb: 0 to 1, mot: 'g/mL', size, rangs: 2 }). (x, y) = middle of the line. The names stand above it on o.rangs rows. o.vu = opacity of the names, o.b = colour of the band, o.H = height of the band. A name inside the band is dark, the others pale. Gives back X(value) */
  axe(x, y, w, al, o) {
    const X = q => x - w / 2 + (q - o.min) / (o.max - o.min) * w, z = o.size || .5, n = o.rangs || 2, e = z * 1.25, H = o.H || .7 + n * e, kb = o.kb ?? 1; if (al < .01) return X; if (o.bande && kb > .01) { const [a, b] = o.bande, A = X(cl(a, o.min, o.max)), B = X(cl(b, o.min, o.max)), m = X((a + b) / 2); D.plaque(L(m, (A + B) / 2, kb), y + H / 2, (B - A) * kb, H, o.b || '#ffd9a3', al * .85, .05); D.ligne([[A, y], [A, y + H]], Me.C.est, .05, al * kb); D.ligne([[B, y], [B, y + H]], Me.C.est, .05, al * kb); }
    D.ligne([[x - w / 2, y], [x + w / 2 + .3, y]], INK, .06, al, { fleche: .3 }); for (let q = Math.ceil(o.min / o.pas) * o.pas; q <= o.max + 1e-6; q += o.pas) { D.ligne([[X(q), y], [X(q), y - .16]], INK, .05, al); D.big(S3.nb(q), X(q), y - .16 - z * .62, z * .88, al, { w: 600, note: false }); } if (o.mot) D.big(o.mot, x + w / 2 + .1, y - .16 - z * 1.75, z * .9, al, { w: 650, note: false, al: 'right' });
    (o.M || []).forEach(([v, nom, c], i) => { const j = i % n, dd = !o.bande || kb < .5 || (v >= o.bande[0] && v <= o.bande[1]), a = al * (o.vu ?? 1) * (dd ? 1 : .42), Y = y + .42 + j * e; D.ligne([[X(v), y], [X(v), Y]], c || INK, .06, a); D.ball_([X(v), y], .13, c || INK, a); { const l = D.width(nom, z * D.u, 700) / D.u; if (o.bande && kb > .01) D.plaque(X(v), Y + z * .54, l + .16, z * 1.02, '#ffffff', a * .72, .08); D.big(nom, X(v), Y + z * .52, z, a, { w: 700, note: false, c: sombre(c || INK, .25) }); } }); return X;
  }
};
