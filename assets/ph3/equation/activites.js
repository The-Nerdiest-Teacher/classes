/* the five objects of the second activity: l = length in metres, up = 1: measured upwards. Told in both languages: with its article, alone, its length, one more thing to know about its sound */
const EOobjets = [
  { l: 11, n: ['un autobus scolaire', 'a school bus'], s: ['autobus', 'school bus'], m: ['11 m', '11 m'], plus: [' Ce son est si grave que le haut-parleur d’un téléphone le joue à peine : essaie avec des écouteurs.', ' This sound is so low that the speaker of a phone hardly plays it: try with earphones.'] },
  { l: 1.72, up: 1, n: ['cette personne', 'this person'], s: ['personne', 'person'], m: ['1,72 m', '1.72 m'], plus: [' C’est une note grave, dans la voix de beaucoup d’adultes.', ' It is a low note, within the voice of many adults.'] },
  { l: .30, n: ['une règle de 30 cm', 'a 30 cm ruler'], s: ['règle', 'ruler'], m: ['30 cm', '30 cm'], plus: [' C’est une note aiguë, celle d’une voix très haute.', ' It is a high note, that of a very high voice.'] },
  { l: .15, n: ['un téléphone', 'a phone'], s: ['téléphone', 'phone'], m: ['15 cm', '15 cm'], plus: [' Ce son ressemble à un sifflement.', ' This sound is like a whistle.'] },
  { l: .0265, n: ['une pièce de 1 $', 'a $1 coin'], s: ['pièce de 1 $', '$1 coin'], m: ['2,65 cm', '2.65 cm'], plus: [' Beaucoup d’adultes n’entendent presque plus les sons aussi aigus. Et toi?', ' Many adults can hardly hear sounds this high any more. Can you?'] }
];
/* a $1 coin: eleven sides */
const EOpiece = (x, y, r) => {
  const cote = q => Array.from({ length: 11 }, (_, i) => [x + q * Math.sin(2 * Math.PI * i / 11), y + q * Math.cos(2 * Math.PI * i / 11)]);
  D.ligne(cote(r), '#a87d1f', .05, 1, { ferme: 1, plein: '#d9ae4a' }); D.ligne(cote(r * .90), '#b98c2c', .06, 1, { ferme: 1, plein: '#e9c76a' }); D.big(Dc.tr('1 $', '$1'), x, y, r * .72, 1, { c: '#8a6414', w: 800, note: false });
};

const ACTIVITES = {
  /* a long rope shaken by a machine, slowed down four times. Tensions of 8, 18 and 32 N: 4, 6 and 8 m/s */
  corde(root) {
    const f = C5.fr, g = C5.en, E = [], tab = el('div', 'defile'), V = [4, 6, 8], N = ['8 N', '18 N', '32 N'], CO = ['#1f7fe0', '#e86400', '#12884f'], CT = ['#1a63b5', '#c25000', '#12884f'], LENT = 4, FIN = 48; let R;
    const table = () => { tab.style.display = E.length ? '' : 'none'; const n = (x, d) => bi(f(x, d), g(x, d)), c = ' style="padding:.5em .9em .5em 0"'; tab.innerHTML = `<table><thead><tr>${[['Tension', 'Tension'], ['f', 'f'], ['λ', 'λ'], ['v', 'v']].map(q => `<th${c}>${deux(q)}</th>`).join('')}</tr></thead><tbody>${E.map(q => `<tr>${[N[q.k], n(q.f, 1) + ' Hz', n(V[q.k] / q.f, 2) + ' m', n(V[q.k], 1) + ' m/s'].map(x => `<td${c}>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`; };
    const dire = S => {
      S.bouton_photo.innerHTML = deux(S.marche || !S.t ? ['Prendre une photo', 'Take a photo'] : ['Remettre en mouvement', 'Set it moving again']); S.bouton_photo.disabled = !S.marche && !S.t;
      if (S.juste) {
        const m = E.filter(o => o.k === S.k), K = new Set(E.map(o => o.k)).size;
        if (m.length === 1 && K > 1) return S.dit('Corde plus tendue ou moins tendue : le milieu a changé, et la vitesse aussi.', 'A tighter or looser rope: the medium has changed, and so has the speed.');
        if (m.length === 1) return S.dit('Change maintenant la fréquence de l’appareil, sans toucher à la tension. La vitesse sera-t-elle la même?', 'Now change the frequency of the machine, without touching the tension. Will the speed be the same?');
        if (m.length === 2) return S.dit('Autre fréquence, même vitesse : c’est la longueur d’onde qui a changé. Essaie une troisième fréquence, ou une autre tension.', 'Different frequency, same speed: the wavelength is what changed. Try a third frequency, or another tension.');
        return S.dit('Tes points sont sur une droite qui passe par l’origine. Sa pente est λ ÷ T, donc la vitesse de l’onde.', 'Your points lie on a straight line through the origin. Its slope is λ ÷ T, which is the speed of the wave.');
      }
      if (S.marche) return S.dit('L’image est ralentie quatre fois. Prends une photo quand tu vois plusieurs crêtes.', 'The picture is slowed down four times. Take a photo when you see several crests.');
      if (!S.t) return S.dit('Règle la fréquence et la tension, puis démarre l’appareil.', 'Set the frequency and the tension, then start the machine.');
      S.dit('Amène les repères A et B sur deux crêtes voisines. La distance entre eux est la longueur d’onde.', 'Move the markers A and B onto two neighbouring crests. The distance between them is the wavelength.');
    };
    const neuf = S => { S.juste = false; R.vide(); };
    const S_ = Dc.sim(root, {
      cadre: [18, 11.6], tel: [10.8, 13.6], nom: ['Une corde secouée par un appareil, une règle de huit mètres, deux repères et le graphique de la longueur d’onde selon la période', 'A rope shaken by a machine, an eight-metre ruler, two markers and the graph of wavelength against period'], etat: { juste: false },
      curseurs: { f: { nom: ['Fréquence de l’appareil', 'Frequency of the machine'], min: 1.5, max: 5, pas: .5, val: 2, d: 1, u: 'Hz' }, ra: { nom: ['Repère A', 'Marker A'], min: 0, max: 8, pas: .05, val: 0, d: 2, u: 'm' }, rb: { nom: ['Repère B', 'Marker B'], min: 0, max: 8, pas: .05, val: 8, d: 2, u: 'm' } },
      choix: { k: { nom: ['Tension de la corde', 'Tension in the rope'], options: N.map(n => [n, n]) } },
      boutons: { depart: [['Démarrer l’appareil', 'Start the machine'], S => { neuf(S); S.zero(true); dire(S); }], photo: [['Prendre une photo', 'Take a photo'], S => { S.marche = !S.marche; if (S.marche) neuf(S); dire(S); }], effacer: [['Effacer les mesures', 'Clear the measurements'], S => { E.length = 0; table(); neuf(S); S.zero(); dire(S); }] },
      change: (S, n) => { if (n === 'ra' || n === 'rb') return; neuf(S); S.zero(); dire(S); }, langue: dire, tic: S => { if (S.t >= FIN) { S.marche = false; dire(S); } },
      dessin(d, S) {
        const v = d.v, B = D.bords, k = v ? 1.09 : 1.87, xs = v ? -4.5 : -7.8, x0 = v ? -3.55 : -6.55, y0 = v ? 4.55 : 3.55, A = v ? .50 : .62, hv = v ? 1.55 : 1.9, Yr = v ? 3.0 : 1.95, u = X => S.t > 0 ? On.onde(X - xs, S.t / LENT, { v: V[S.k] * k, f: S.f, a: A }) : 0;
        D.plaque(0, 0, 40, 40, '#f4f7fc', 1, 0); D.ligne([[xs, y0], [B.r + .5, y0]], '#9aa3b8', .04, .8, { tirets: 1 }); On.corde(u, xs, B.r + .5, y0, { w: v ? .13 : .16 }); On.vibreur(xs, y0, hv, S.t > 0 ? u(xs) : 0, { txt: Dc.nb(S.f, 1) + ' Hz', size: v ? .30 : .32 });
        Dc.regle([x0, Yr], [x0 + 8 * k, Yr], { de: 0, a: 8, pas: 1, sub: 10, unit: 'm', h: v ? .75 : .85, size: v ? .42 : .46 });
        for (const [r, n, c] of [[S.ra, 'A', '#4b2a9a'], [S.rb, 'B', '#4b2a9a']]) { const X = x0 + r * k, Y = y0 + A + (v ? .62 : .62); D.ligne([[X, Yr], [X, Y - .3]], c, .06, .95); D.ball(c, X, Y, v ? .30 : .32, 1); D.big(n, X, Y, v ? .40 : .42, 1, { c: '#ffffff', w: 800, note: false }); }
        const G = Dc.graphe({ x: v ? .45 : -2.6, y: v ? -3.2 : -2.55, w: v ? 8.2 : 9.2, h: v ? 5.0 : 4.5, xmin: 0, xmax: .78, ymin: 0, ymax: 5.9, xs: [0, .2, .4, .6], ys: [0, 1, 2, 3, 4, 5], xt: 'T (s)', yt: 'λ (m)', size: v ? .44 : .46 }); G.axes();
        for (const i of [0, 1, 2]) { const m = E.filter(o => o.k === i); if (m.length > 1) { G.trace(T => V[i] * T, CO[i], Math.min(.70, 5.6 / V[i]), 1, { w: .07, de: 0 }); const T1 = Math.min(.62, 5.0 / V[i]); Dc.mot(N[i], G.X(T1) + .15, G.Y(V[i] * T1) - .42, v ? .42 : .44, 1, { c: CT[i], al: 'left' }); } for (const o of m) G.point(1 / o.f, V[i] / o.f, CO[i], 1, v ? .15 : .17); }
        if (!E.length) Dc.mot(Dc.tr('Tes mesures|iront ici.', 'Your measurements|will go here.'), G.X(.36), G.Y(3), v ? .46 : .50, 1, { c: '#6b7488' });
        if (S.juste) { const x = v ? 0 : 5.6, y = v ? 1.15 : -1.1, z = v ? .56 : .56, p = c => s => ({ t: s, c, w: 760 }), pl = p(On.C.l), pf = p(On.C.f), pv = p(On.C.v), q = (a, b, c) => Dc.q(a, b, c); if (v) Dc.eq([pv('v'), ' = ', pf('f'), ' ', pl('λ'), ' = ', pf(q(S.f, 1, 'Hz')), ' × ', pl(q(V[S.k] / S.f, 2, 'm')), ' = ', pv(q(V[S.k], 1, 'm/s'))], x, y, z * .92, 1); else { Dc.eq([pv('v'), ' = ', pf('f'), ' ', pl('λ')], x, y, z * 1.2, 1); Dc.eq(['= ', pf(q(S.f, 1, 'Hz')), ' × ', pl(q(V[S.k] / S.f, 2, 'm'))], x, y - 1.15, z, 1); Dc.eq(['= ', pv(q(V[S.k], 1, 'm/s'))], x, y - 2.2, z * 1.1, 1); } }
      }
    });
    R = C5.repond(root, ['Vitesse de l’onde :', 'Speed of the wave:'], ['m/s', 'm/s'], () => V[S_.k], .07, () => [`λ = ${f(V[S_.k] / S_.f, 2)} m, donc v = ${f(S_.f, 1)} × ${f(V[S_.k] / S_.f, 2)} = ${f(V[S_.k], 1)} m/s.`, `λ = ${g(V[S_.k] / S_.f, 2)} m, so v = ${g(S_.f, 1)} × ${g(V[S_.k] / S_.f, 2)} = ${g(V[S_.k], 1)} m/s.`], ['Mesure λ sur la photo : c’est la position de B moins la position de A. Multiplie-la ensuite par la fréquence.', 'Measure λ on the photo: it is the position of B minus the position of A. Then multiply it by the frequency.'], () => { S_.juste = true; if (!E.some(o => o.k === S_.k && o.f === S_.f)) { if (E.length > 11) E.shift(); E.push({ k: S_.k, f: S_.f }); } table(); dire(S_); S_.peindre(); });
    root.append(tab); table(); dire(S_);
  },

  /* a sound whose wavelength is as long as an object: the wave is drawn at the scale of the object. The slider moves by 2 %; close enough, it settles on the exact frequency */
  taille(root) {
    const f = C5.fr, g = C5.en, vs = 343, F = p => 20 * 10 ** (p / 115), J = new Set(), tab = el('div', 'defile'); let exact = null;
    const que = n => (/^[aeiou]/.test(n) ? 'qu’' : 'que ') + n, rond = x => { const p = 10 ** (Math.floor(Math.log10(x)) - 2); return Math.round(x / p) * p; }, hz = (x, n) => (x < 99.95 ? n(rond(x), 1) : String(rond(x)).replace(/\B(?=(\d{3})+$)/g, n === f ? '\u202f' : ',')) + ' Hz', freq = S => exact ?? F(S.p), O_ = S => EOobjets[S.o], lon = (o, n) => n(o.l, o.l < .1 ? 4 : o.l > 5 ? 0 : 2);
    const table = () => { tab.style.display = J.size ? '' : 'none'; const c = ' style="padding:.5em .9em .5em 0"'; tab.innerHTML = `<table><thead><tr>${[['Objet', 'Object'], ['λ', 'λ'], ['f', 'f']].map(q => `<th${c}>${deux(q)}</th>`).join('')}</tr></thead><tbody>${EOobjets.filter((o, i) => J.has(i)).map(o => `<tr><td${c}>${deux(o.s)}</td><td${c}>${deux(o.m)}</td><td${c}>${bi(hz(vs / o.l, f), hz(vs / o.l, g))}</td></tr>`).join('')}</tbody></table>`; };
    const dire = S => {
      const o = O_(S), r = vs / freq(S) / o.l;
      if (exact) { const m = [`Une longueur d’onde est aussi longue ${que(o.n[0])} : f = v ÷ λ = 343 ÷ ${lon(o, f)} = ${hz(vs / o.l, f)}.`, `One wavelength is as long as ${o.n[1]}: f = v ÷ λ = 343 ÷ ${lon(o, g)} = ${hz(vs / o.l, g)}.`]; if (J.size === EOobjets.length) return S.dit(m[0] + ' Les cinq objets sont faits : plus λ est courte, plus le son est aigu.', m[1] + ' All five objects are done: the shorter λ is, the higher the sound.'); return S.dit(m[0] + o.plus[0], m[1] + o.plus[1]); }
      if (r > 30) return S.dit(`L’onde est beaucoup trop longue : on n’en voit même pas une petite partie se courber. Que faut-il faire à la fréquence?`, `The wave is far too long: we cannot even see a small part of it bend. What should happen to the frequency?`);
      if (r > 1) return S.dit(`La longueur d’onde est plus grande ${que(o.n[0])}. Pour la raccourcir, faut-il un son plus grave ou plus aigu?`, `The wavelength is longer than ${o.n[1]}. To make it shorter, do you need a lower or a higher sound?`);
      if (r < .03) return S.dit('L’onde est si serrée qu’on ne voit plus qu’une bande violette. Que faut-il faire à la fréquence?', 'The wave is so tight that we only see a purple band. What should happen to the frequency?');
      S.dit(`La longueur d’onde est plus petite ${que(o.n[0])}. Pour l’allonger, faut-il un son plus grave ou plus aigu?`, `The wavelength is shorter than ${o.n[1]}. To make it longer, do you need a lower or a higher sound?`);
    };
    const pose = S => { exact = null; if (Math.abs(vs / F(S.p) / O_(S).l - 1) < .021) { exact = vs / O_(S).l; J.add(S.o); table(); } S.regler_p(S.p); if (R) R.vide(); dire(S); }, pas = n => S => { S.regler_p(cl(S.p + n, 0, 345)); pose(S); }; let R;
    const S_ = Dc.sim(root, {
      cadre: [18, 8.6], tel: [10.8, 9.6], nom: ['Un objet et une onde sonore dessinée à la même échelle', 'An object and a sound wave drawn to the same scale'],
      curseurs: { p: { nom: ['Fréquence du son', 'Frequency of the sound'], min: 0, max: 345, pas: 1, val: 160, texte: p => [hz(exact ?? F(p), f), hz(exact ?? F(p), g)] } }, choix: { o: { nom: ['Objet', 'Object'], options: EOobjets.map(o => [`${o.s[0]}, ${o.m[0]}`, `${o.s[1]}, ${o.m[1]}`]) } },
      boutons: { son: [['Écouter ce son', 'Listen to this sound'], S => { On.son(freq(S), 1.6, { vol: .35 }); }], moins: [['Un peu plus grave', 'A little lower'], pas(-1)], plus: [['Un peu plus aigu', 'A little higher'], pas(1)] }, change: S => pose(S), langue: dire,
      dessin(d, S) {
        const v = d.v, o = O_(S), B = D.bords, lam = vs / freq(S), GR = '#5b6478', A = v ? .62 : .70, w = .15; Dc.ciel('jour');
        const onde = (P, s1, lu) => { if (lu < .13) { const a = P(0, A), b = P(s1, -A), c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; return D.plaque(c[0], c[1], Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]), On.C.l, .55, 0); } const t = (a, b, al) => { const n = Math.round(cl((b - a) / lu * 40, 40, 1600)); D.ligne(Array.from({ length: n + 1 }, (_, i) => { const s = L(a, b, i / n); return P(s, A * Math.cos(2 * Math.PI * s / lu)); }), On.C.l, w, al); }; if (lu < s1) t(lu, s1, .34); t(0, Math.min(lu, s1), 1); };
        if (o.up) {
          const z = v ? 4.3 : 3.75, y = v ? -4.0 : -3.75, X = v ? -3.5 : -3.0, xw = v ? .3 : 1.4, lu = lam * z, H = o.l * z; Dc.collines(y, 1.6); Dc.sol(y, 'herbe'); Dc.perso(X, y, z, { qui: 5, sens: 1, pose: 'debout' }); D.ligne([[X - .3, y + H], [xw + A + 1.3, y + H]], GR, .05, 1, { tirets: 1 });
          onde((s, q) => [xw + q, y + s], B.h - y + .4, lu); const xl = xw + A + .9; if (lu > .45 && lu < B.h - y - .1) Dc.cote(xl, y, xl, y + lu, '', 1, { c: On.C.l, w: .09 }); if (lu > .45) Dc.mot(lu < B.h - y - .1 ? 'λ' : Dc.tr('λ dépasse|l’image', 'λ goes past|the picture'), xl + .45, y + Math.min(lu, B.h - y) / 2, lu < B.h - y - .1 ? .72 : v ? .52 : .66, 1, { c: On.C.l, al: 'left' }); return;
        }
        const LO = [v ? 8.4 : 10.6, 0, v ? 8.4 : 10.6, v ? 7.4 : 8.6, v ? 4.6 : 4.8][S.o], x0 = v || S.o === 4 ? -LO / 2 - (S.o === 4 ? (v ? 1.6 : 3.2) : 0) : -LO / 2 - 1.2, y = v ? [-2.9, 0, -1.0, -2.0, -1.7][S.o] : [-2.9, 0, -.9, -1.75, -1.75][S.o], Yw = v ? 2.2 : 2.05, xc = x0 + LO / 2, lu = lam / o.l * LO;
        if (S.o === 0) { Dc.collines(y, 1.5); Dc.sol(y, 'route'); Dc.autobus(xc, y, LO / 11); } else D.plaque(0, 0, 40, 40, '#f4f7fc', 1, 0); if (S.o === 2) Dc.regle([x0, y], [x0 + LO, y], { de: 0, a: 30, pas: 5, sub: 5, unit: 'cm', h: 1.25, size: .52 }); if (S.o === 3) D.tourne(xc, y, Math.PI / 2, () => Dc.telephone(xc, y, LO, (w, h) => { D.plaque(0, 0, w, h, '#2b4a86', 1, 0); D.plaque(0, -h * .25, w, h * .5, '#1d3462', 1, 0); D.ball_([w * .12, h * .16], w * .16, '#f2c14a', 1); })); if (S.o === 4) EOpiece(xc, y, LO / 2);
        const bas = [y + 3.1 * LO / 11, 0, y + .1, y + LO / 4 + .1, y + .1][S.o]; for (const x of [x0, x0 + LO]) D.ligne([[x, bas], [x, Yw + A + .75]], GR, .05, .9, { tirets: 1 }); onde((s, q) => [x0 + s, Yw + q], B.r + .4 - x0, lu); const Yl = Yw + A + .5; if (lu > .45 && x0 + lu < B.r - .1) Dc.cote(x0, Yl, x0 + lu, Yl, '', 1, { c: On.C.l, w: .09 }); if (lu > .45) Dc.mot(x0 + lu < B.r - .1 ? 'λ' : Dc.tr('λ dépasse l’image', 'λ goes past the picture'), x0 + Math.min(lu, B.r - x0) / 2, Yl + .46, v ? .54 : .62, 1, { c: On.C.l });
      }
    });
    R = C5.repond(root, ['Fréquence calculée :', 'Calculated frequency:'], ['Hz', 'Hz'], () => vs / O_(S_).l, .02, () => [`f = 343 ÷ ${lon(O_(S_), f)} = ${hz(vs / O_(S_).l, f)}.`, `f = 343 ÷ ${lon(O_(S_), g)} = ${hz(vs / O_(S_).l, g)}.`], ['Isole f dans v = fλ : f = v ÷ λ. Le son va à 343 m/s et λ est la longueur de l’objet, en mètres.', 'Isolate f in v = fλ: f = v ÷ λ. Sound travels at 343 m/s and λ is the length of the object, in metres.'], () => { exact = vs / O_(S_).l; J.add(S_.o); table(); S_.regler_p(Math.round(115 * Math.log10(exact / 20))); dire(S_); S_.peindre(); });
    root.append(tab); table(); dire(S_);
  }
};
