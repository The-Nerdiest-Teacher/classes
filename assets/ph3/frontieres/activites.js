/* the five ends of the first activity: k = speed on the second rope ÷ speed on the first (.5: four times heavier), r and p = part of the height that comes back, that goes through */
const FTbouts = [
  { fin: 'mur', n: ['un mur', 'a wall'], r: -1, p: 0 }, { k: .5, n: ['une corde 4 fois plus lourde', 'a rope 4 times heavier'], r: -1 / 3, p: 2 / 3 }, { k: 1, n: ['la même corde', 'the same rope'], r: 0, p: 1 }, { k: 2, n: ['une corde 4 fois plus légère', 'a rope 4 times lighter'], r: 1 / 3, p: 4 / 3 }, { fin: 'anneau', n: ['un anneau libre', 'a free ring'], r: 1, p: 0 }
];
/* the hidden ends of the second activity, in this order: number in FTbouts, and k (how much heavier or lighter changes from one to the next) */
const FTcaches = [[4], [1, 1 / 3], [3, 2], [0], [2, 1], [3, 3]];
const FTreponses = [['un mur', 'a wall'], ['un anneau libre', 'a free ring'], ['une corde plus lourde', 'a heavier rope'], ['une corde plus légère', 'a lighter rope'], ['la même corde', 'the same rope']], FTbon = [0, 2, 4, 3, 1];
/* a curtain in front of what is hidden: from xa to the right edge; k = 0 closed, 1 open */
function FTrideau(xa, y, h, k) {
  const xb = D.bords.r + .4, w = (xb - xa) * L(1, .16, k), n = 11; D.plaque((xa + xb) / 2 - .1, y + h / 2 + .10, xb - xa + .5, .18, '#7a5636', 1, .06); Dc.plume(xb - w, y, 1, {}, (g, p) => { for (let i = 0; i < n; i++) { const X = w * i / n, W = w / n; p(`M${X} ${h / 2} C${X - W * .16} ${h * .1} ${X + W * .14} ${-h * .2} ${X} ${-h / 2} H${X + W} C${X + W * 1.14} ${-h * .2} ${X + W * .84} ${h * .1} ${X + W} ${h / 2} Z`, i % 2 ? '#38508f' : '#4a66ad'); p(`M${X + W * .3} ${h / 2} C${X + W * .2} ${h * .1} ${X + W * .42} ${-h * .2} ${X + W * .3} ${-h / 2}`, null, i % 2 ? '#2b3f74' : '#6783c9', W * .14); } });
}

const ACTIVITES = {
  /* a pulse 30 cm high on a grid of 10 cm: read what comes back and what goes through. It stops by itself when the pulses are apart */
  cordes(root) {
    const E = [], tab = el('div', 'defile'), H0 = 30, sg = x => (x < 0 ? '−' + Math.abs(x) : String(x)), O_ = S => FTbouts[S.bo], dist = v => (v ? 2.2 : 3.6); let Ra, Rb;
    const hr = S => Math.round(H0 * O_(S).r), hp = S => Math.round(H0 * O_(S).p), deuxieme = S => !O_(S).fin, geo = v => (v ? { x0: -4.7, xj: -.3, V: 2.0, y: -1.15, u: .073 } : { x0: -7.6, xj: -.2, V: 3.6, y: -1.0, u: .0667 }), TAU = 1.05, arret = v => { const g = geo(v); return TAU / 2 + (g.xj - g.x0) / g.V + (v ? 1.35 : 2.35) / g.V; };
    const table = () => { tab.style.display = E.length ? '' : 'none'; const c = ' style="padding:.5em .9em .5em 0"'; tab.innerHTML = `<table><thead><tr>${[['Au bout', 'At the end'], ['Réfléchie', 'Reflected'], ['Transmise', 'Transmitted']].map(q => `<th${c}>${deux(q)}</th>`).join('')}</tr></thead><tbody>${E.map(i => `<tr>${[deux(FTbouts[i].n), sg(Math.round(H0 * FTbouts[i].r)) + ' cm', FTbouts[i].fin ? '–' : sg(Math.round(H0 * FTbouts[i].p)) + ' cm'].map(x => `<td${c}>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`; };
    const dire = S => {
      if (Ra) { Ra.bloc.style.display = S.fini ? '' : 'none'; Rb.bloc.style.display = S.fini && deuxieme(S) ? '' : 'none'; }
      if (S.marche) return S.dit('L’impulsion est en route. Regarde bien ce qui se passe au bout de la corde.', 'The pulse is on its way. Watch closely what happens at the end of the rope.');
      if (!S.fini) return S.dit('Choisis le bout de la corde, puis envoie l’impulsion.', 'Choose the end of the rope, then send the pulse.');
      if (S.ja && (S.jb || !deuxieme(S))) {
        const n = E.length, c = E.filter(i => !FTbouts[i].fin).length;
        if (O_(S).fin === 'mur') return S.dit('Tout revient, à l’envers. Au crochet, 30 cm − 30 cm = 0 cm : il n’a pas bougé.', 'Everything comes back, upside down. At the hook, 30 cm − 30 cm = 0 cm: it has not moved.');
        if (O_(S).fin) return S.dit('Tout revient, à l’endroit. À l’anneau, 30 cm + 30 cm = 60 cm : il est monté deux fois plus haut.', 'Everything comes back, upright. At the ring, 30 cm + 30 cm = 60 cm: it went up twice as high.');
        const a = `À la jonction, les deux cordes montent ensemble : 30 cm ${hr(S) < 0 ? '−' : '+'} ${Math.abs(hr(S))} cm = ${hp(S)} cm. `, b = `At the junction, the two ropes rise together: 30 cm ${hr(S) < 0 ? '−' : '+'} ${Math.abs(hr(S))} cm = ${hp(S)} cm. `;
        return n > 4 ? S.dit(a + 'Tu as essayé les cinq bouts. La règle est toujours la même : hauteur incidente + hauteur réfléchie = hauteur transmise.', b + 'You have tried all five ends. The rule is always the same: incident height + reflected height = transmitted height.') : c > 1 ? S.dit(a + 'Compare avec l’autre corde de ton tableau.', b + 'Compare with the other rope in your table.') : S.dit(a + 'Essaie un autre bout.', b + 'Try another end.');
      }
      S.dit(deuxieme(S) ? 'L’image est arrêtée. Chaque carreau mesure 10 cm. Lis les deux hauteurs.' : 'L’image est arrêtée. Chaque carreau mesure 10 cm. Lis la hauteur de l’impulsion qui revient.', deuxieme(S) ? 'The picture is stopped. Each square is 10 cm. Read both heights.' : 'The picture is stopped. Each square is 10 cm. Read the height of the pulse that comes back.');
    };
    const neuf = S => { S.fini = S.ja = S.jb = false; Ra.vide(); Rb.vide(); }, noter = () => { if (S_.ja && (S_.jb || !deuxieme(S_)) && !E.includes(S_.bo)) { E.push(S_.bo); E.sort((a, b) => a - b); } table(); dire(S_); S_.peindre(); };
    let tel = false;
    const S_ = Dc.sim(root, {
      cadre: [18, 8.3], tel: [10.8, 9.3], nom: ['Une corde sur un quadrillage de 10 cm, avec un bout à choisir', 'A rope on a 10 cm grid, with an end to choose'], etat: { fini: false, ja: false, jb: false },
      choix: { bo: { nom: ['Au bout de la corde', 'At the end of the rope'], options: FTbouts.map(o => o.n), val: 1 } }, boutons: { depart: [['Envoyer l’impulsion', 'Send the pulse'], S => { neuf(S); S.zero(true); dire(S); }], effacer: [['Effacer le tableau', 'Clear the table'], S => { E.length = 0; table(); neuf(S); S.zero(); dire(S); }] },
      change: S => { neuf(S); S.zero(); dire(S); }, langue: dire, tic: S => { if (S.t >= arret(tel)) { S.t = arret(tel); S.marche = false; S.fini = true; dire(S); } },
      dessin(d, S) {
        const v = tel = d.v, G = geo(v), B = D.bords, o = O_(S), c = 10 * G.u, xa = B.l - 1, xb = B.r + 1, n = [-4, 7]; D.plaque(0, 0, 60, 60, '#ffffff', 1, 0);
        for (let i = -40; i < 40; i++) { const x = G.xj + i * c; if (x > xa && x < xb) D.ligne([[x, G.y + n[0] * c], [x, G.y + n[1] * c]], '#d9e1ee', .03, 1); } for (let i = n[0]; i <= n[1]; i++) { const y = G.y + i * c; D.ligne([[xa, y], [xb, y]], i % 3 ? '#d9e1ee' : '#aab7cc', i % 3 ? .03 : .045, 1); }
        FTcorde(G.x0, G.xj, Math.min(S.t, arret(v)), { A: H0 * G.u, v: G.V, tau: TAU, y: G.y, fin: o.fin, k: o.k, x1: B.r - (v ? .95 : 1.05), h: o.fin === 'anneau' ? (v ? 9.4 : 8.6) : v ? 6.2 : 6.0, main: v ? .85 : .95, w1: v ? .13 : .14, w2: o.k === .5 ? .27 : o.k === 2 ? .08 : v ? .13 : .14, c2: o.k === .5 ? FTld : o.k === 2 ? '#e8c998' : FTlg });
        for (const i of [-3, 0, 3, 6]) Dc.mot(sg(i * 10), B.r - .2, G.y + i * c, v ? .40 : .42, 1, { al: 'right', c: '#59607a' }); Dc.mot('cm', B.r - .2, G.y + 7 * c - .08, v ? .40 : .42, 1, { al: 'right', c: '#59607a' });
      }
    });
    Ra = C5.repond(root, ['Hauteur de l’onde réfléchie :', 'Height of the reflected wave:'], ['cm', 'cm'], () => hr(S_), () => 2.6, () => hr(S_) ? [`Elle est ${hr(S_) < 0 ? 'à l’envers' : 'à l’endroit'} : ${sg(hr(S_))} cm.`, `It is ${hr(S_) < 0 ? 'upside down' : 'upright'}: ${sg(hr(S_))} cm.`] : ['Rien ne revient : 0 cm.', 'Nothing comes back: 0 cm.'], ['Compte les carreaux de 10 cm entre la corde au repos et le sommet de l’impulsion. À l’envers, la hauteur est négative.', 'Count the 10 cm squares between the rope at rest and the top of the pulse. Upside down, the height is negative.'], () => { S_.ja = true; noter(); });
    Rb = C5.repond(root, ['Hauteur de l’onde transmise :', 'Height of the transmitted wave:'], ['cm', 'cm'], () => hp(S_), () => 2.6, () => [`Elle est à l’endroit : ${hp(S_)} cm.`, `It is upright: ${hp(S_)} cm.`], ['Regarde l’impulsion dans la deuxième corde et compte les carreaux de 10 cm.', 'Look at the pulse in the second rope and count the 10 cm squares.'], () => { S_.jb = true; noter(); });
    root.append(tab); table(); dire(S_);
  },

  /* six hidden ends: only what comes back is seen. After the right answer, the curtain opens and the pulse goes again */
  mystere(root) {
    const N = FTcaches.length, TAU = 1.0, geo = v => (v ? { x0: -4.7, xj: 1.6, V: 3.4, y: -.3, A: 1.6 } : { x0: -7.6, xj: 2.4, V: 5.2, y: -.3, A: 1.75 }); let tel = false;
    const c_ = S => FTcaches[S.i], bon = S => FTbon[c_(S)[0]], fin = () => { const g = geo(tel); return TAU / 2 + (g.xj - g.x0 + (tel ? 3.3 : 5.4)) / g.V; };
    const PQ = [['Tout est revenu à l’envers : le bout ne peut pas bouger.', 'Everything came back upside down: the end cannot move.'], ['Une petite partie est revenue à l’envers : la suite résiste, mais elle bouge.', 'A small part came back upside down: what follows resists, but it moves.'], ['Rien n’est revenu : le milieu n’a pas changé.', 'Nothing came back: the medium has not changed.'], ['Une petite partie est revenue à l’endroit : la suite résiste moins.', 'A small part came back upright: what follows resists less.'], ['Tout est revenu à l’endroit : rien ne retient le bout.', 'Everything came back upright: nothing holds the end.']];
    const dire = S => {
      S.bouton_suite.disabled = !S.gagne; S.bouton_haut.disabled = S.bouton_bas.disabled = S.marche; const p = [`Bout ${S.i + 1} de ${N}. `, `End ${S.i + 1} of ${N}. `];
      if (S.gagne) { const q = PQ[c_(S)[0]], f = S.i === N - 1 ? [` C’était le dernier : ${S.bien} sur ${N} du premier coup.`, ` That was the last one: ${S.bien} out of ${N} on the first try.`] : ['', '']; return S.dit(`Oui. ${q[0]}${f[0]}`, `Yes. ${q[1]}${f[1]}`); }
      if (S.marche) return S.dit(p[0] + 'Regarde ce qui revient.', p[1] + 'Watch what comes back.');
      if (!S.vu) return S.dit(p[0] + 'Envoie une impulsion vers le haut ou vers le bas.', p[1] + 'Send a pulse that points up or down.');
      if (S.rep >= 0) return S.dit('Pas encore. Compare ce qui revient avec le pointillé, l’impulsion que tu as envoyée : même côté ou côté opposé, même hauteur ou plus petite?', 'Not yet. Compare what comes back with the dotted line, the pulse you sent: same side or opposite side, same height or smaller?');
      S.dit(p[0] + 'Le pointillé montre l’impulsion que tu as envoyée. Qu’y a-t-il derrière le rideau?', p[1] + 'The dotted line shows the pulse you sent. What is behind the curtain?');
    };
    const envoyer = (S, s) => { S.sens = s; if (!S.gagne) S.regler_rep(-1); S.zero(true); dire(S); };
    const S_ = Dc.sim(root, {
      cadre: [18, 8.4], tel: [10.8, 9.2], nom: ['Une corde dont le bout est caché par un rideau', 'A rope whose end is hidden by a curtain'], etat: { i: 0, bien: 0, essai: false, vu: false, gagne: false, sens: 1 },
      choix: { rep: { nom: ['Derrière le rideau, il y a…', 'Behind the curtain, there is…'], options: FTreponses, val: -1 } },
      boutons: { haut: [['Impulsion vers le haut', 'Pulse up'], S => envoyer(S, 1)], bas: [['Impulsion vers le bas', 'Pulse down'], S => envoyer(S, -1)], suite: [['Bout suivant', 'Next end'], S => { S.i = (S.i + 1) % N; if (!S.i) S.bien = 0; S.essai = S.vu = S.gagne = false; S.regler_rep(-1); S.zero(); dire(S); }] },
      change: S => { if (S.gagne) return S.regler_rep(bon(S)); if (!S.vu) { S.regler_rep(-1); return dire(S); } S.gagne = S.rep === bon(S); if (S.gagne && !S.essai) S.bien++; S.essai = true; if (S.gagne) S.zero(true); dire(S); },
      langue: dire, tic: S => { if (S.t >= fin()) { S.t = fin(); S.marche = false; S.vu = true; dire(S); } },
      dessin(d, S) {
        const v = tel = d.v, G = geo(v), [i, k] = c_(S), o = FTbouts[i], ok = S.gagne, w = v ? .13 : .15; D.plaque(0, 0, 60, 60, '#f1f5fb', 1, 0); D.ligne([[G.x0, G.y], [D.bords.r + 1, G.y]], '#b9c3d6', .04, 1, { tirets: 1 });
        const R = FTcorde(G.x0, G.xj, S.t, { A: G.A * S.sens, v: G.V, tau: TAU, y: G.y, fin: o.fin, k, x1: D.bords.r + 1, h: 6.2, main: v ? .85 : 1, halo: ok ? 1 : 0, w1: w, w2: k < 1 ? .32 : k > 1 ? .075 : w, c2: k < 1 ? FTld : k > 1 ? '#e8c998' : FTlg });
        if (S.vu && !S.marche) D.ligne(Array.from({ length: 51 }, (_, i) => { const x = R.xr + R.l1 * (i / 50 - .5); return [x, G.y + G.A * S.sens * On.impulsion(x - R.xr, R.l1)]; }), FTit, .08, .9, { tirets: 1 }); FTrideau(G.xj - (v ? .7 : .9), G.y + .1, v ? 7.4 : 7.0, ok ? ez(S.t / .7) : 0);
      }
    });
    dire(S_);
  }
};
