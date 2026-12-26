/* One injury, minute by minute: what the wound sends, and what the brain lets you feel */
const ACTIVITES = {
  blessure: r => {
    const BASE = [4.5, 7.0, 8.5], ATT = [0, .18, .35];
    const NOMB = [['un pincement', 'a pinch'], ['une brûlure', 'a burn'], ['une coupure profonde', 'a deep cut']];
    const NOMF = [['tu ne touches à rien', 'you touch nothing'], ['tu frottes autour', 'you rub around it']];
    const NOMA = [['tu regardes la plaie', 'you stare at the wound'], ['tu penses à autre chose', 'you think of something else'], ['tu es en plein match', 'you are in the middle of a game']];
    const NOMM = [['aucun médicament', 'no medicine'], ['un ibuprofène', 'an ibuprofen'], ['un anesthésique local', 'a local anaesthetic']];
    const ramp = (t, a, b) => t <= a ? 0 : t >= b ? 1 : (t - a) / (b - a);
    const depart = V => ({ t: 0, sig: 0, mal: 0, h: [[0, 0, 0]], lu: `${V.b}|${V.f}|${V.a}|${V.m}` });
    return H.simu(r, {
      nom: ['Simulation : règle le volume de la douleur', 'Simulation: set the volume of the pain'], taille: [22, 8.8], tel: [11.4, 15.6], avance: 1,
      etat: { t: 0, sig: 0, mal: 0, h: [[0, 0, 0]], lu: '1|0|0|0' },
      reglages: [
        { id: 'b', nom: ['La blessure', 'The injury'], min: 0, max: 2, pas: 1, v: 1, lu: w => NOMB[w] },
        { id: 'f', nom: ['Tes mains', 'Your hands'], min: 0, max: 1, pas: 1, v: 0, lu: w => NOMF[w] },
        { id: 'a', nom: ['Ton attention', 'Your attention'], min: 0, max: 2, pas: 1, v: 0, lu: w => NOMA[w] },
        { id: 'm', nom: ['Le médicament', 'The medicine'], min: 0, max: 2, pas: 1, v: 0, lu: w => NOMM[w] } ],
      boutons: [ { id: 'z', nom: ['Recommencer', 'Start again'], fait: (E, V) => { Object.assign(E, depart(V)); } } ],
      pas(dt, V, E) {
        const lu = `${V.b}|${V.f}|${V.a}|${V.m}`;
        if (lu !== E.lu) { Object.assign(E, depart(V)); return; }
        if (E.t > 60) return;
        const d = dt * 2.4;
        E.t += d;
        const t = E.t;
        E.sig = BASE[V.b] * (1 - Math.exp(-t / 1.0)) * (.55 + .45 * Math.exp(-t / 45));
        const porte = V.f === 1 ? .70 + .15 * ramp(t, 4, 20) : 1;
        const tete = 1 - ATT[V.a] * ramp(t, .5, 2.5);
        const med = V.m === 1 ? 1 - .40 * ramp(t, 20, 35) : V.m === 2 ? 1 - .88 * ramp(t, 3, 8) : 1;
        E.mal = cl(E.sig * porte * tete * med, 0, 10);
        const h = E.h; if (t - h[h.length - 1][0] > .5) { h.push([t, E.mal, E.sig]); if (h.length > 300) h.splice(0, 1); }
      },
      dessin(t, V, E) {
        const v = D.v, en = LG === 'en';
        /* the skin, the cord with its gate, the brain */
        const px = v ? -2.8 : -8.8, py = v ? 6.2 : 2.0;
        DOpeau(px, py, v ? 3.4 : 4.4, v ? 1.6 : 1.8, 1, Math.min(1, E.sig / 6), t);
        D.big(en ? 'the wound' : 'la plaie', px, py - (v ? 1.3 : 1.5), v ? .28 : .3, .9, { c: '#6b7490', w: 600, note: false });
        const mo = DOmoelle(v ? 1.4 : -8.8, v ? 6.0 : -1.4, v ? .62 : .85, 1);
        DOporte(mo[0] + (v ? 1.2 : 1.6), mo[1] - (v ? .2 : .3), v ? .55 : .75, 1, V.f === 1 ? .8 : .25);
        D.big(en ? 'the gate' : 'la porte', v ? 1.4 : -8.8, v ? 4.6 : -2.9, v ? .28 : .3, .9, { c: '#6b7490', w: 600, note: false });
        DOtete(v ? 4.2 : -4.6, v ? 6.0 : .6, v ? .5 : .78, 1, cl(E.mal / 8), .3, t);
        D.big(en ? 'the brain' : 'le cerveau', v ? 4.2 : -4.6, v ? 4.6 : -1.6, v ? .28 : .3, .9, { c: '#6b7490', w: 600, note: false });
        /* the graph */
        const G = D.graphe({ x: v ? 0 : 3.6, y: v ? 1.2 : 1.0, w: v ? 9.6 : 10.6, h: v ? 4.2 : 4.8, xmin: 0, xmax: 60, ymin: 0, ymax: 10,
          xs: [20, 40, 60], ys: [5, 10], size: v ? .3 : .34, xt: en ? 'minutes after the injury' : 'minutes après la blessure', yt: v ? '' : _('douleur sur 10', 'pain out of 10') });
        G.axes(1);
        G.trace(E.h.map(([a, , c]) => [a, c]), '#e08a2e', 60, 1, { w: .12, tirets: 1 });
        G.trace(E.h.map(([a, b]) => [a, b]), '#d8472e', 60, 1, { w: .14 });
        D.big(en ? 'what the wound sends' : 'ce que la plaie envoie', ...G.P(38, 9.2), v ? .26 : .32, .95, { c: '#b06a1c', w: 700, note: false });
        D.big(en ? 'what you feel' : 'ce que tu ressens', ...G.P(40, 2.0), v ? .26 : .32, .95, { c: '#d8472e', w: 700, note: false });
        /* the numbers */
        const s2 = v ? .3 : .36;
        D.pill((en ? 'pain felt: ' : 'douleur ressentie : ') + E.mal.toFixed(1).replace('.', en ? '.' : ',') + ' / 10', v ? 0 : -1.0, v ? -2.5 : -3.3, { size: s2, bg: '#ffd0ca', fg: '#96170f' });
        D.pill((en ? 'the wound sends: ' : 'la plaie envoie : ') + E.sig.toFixed(1).replace('.', en ? '.' : ',') + ' / 10', v ? 0 : 5.0, v ? -3.6 : -3.3, { size: s2, bg: '#ffe7bf', fg: '#7a4500' });
        D.pill((en ? 'minute ' : 'minute ') + Math.round(E.t), v ? 0 : 9.6, v ? -4.7 : -3.3, { size: s2, bg: '#e7ebf4', fg: '#3a4664' });
        const mot = V.m === 2 ? [en ? 'the nerve is blocked: nothing leaves' : 'le nerf est bloqué : plus rien ne part', '#d6e4ff', '#1b3f8f']
          : V.m === 1 && E.t > 20 ? [en ? 'the ibuprofen is working at the wound' : 'l’ibuprofène agit à la plaie', '#d5f2e1', '#0a5a33']
          : V.f === 1 ? [en ? 'the gate is partly closed' : 'la porte est en partie fermée', '#d5f2e1', '#0a5a33']
          : V.a === 2 ? [en ? 'descending control is turning the volume down' : 'le contrôle descendant baisse le volume', '#d2f0ee', '#0a5a54']
          : [en ? 'nothing is braking the signal' : 'rien ne freine le signal', '#e7ddff', '#4b2a9e'];
        D.pill(mot[0], v ? 0 : 3.6, v ? -5.8 : -4.1, { size: v ? .28 : .36, bg: mot[1], fg: mot[2], w: 750 });
      },
      dit: (V, E) => V.m === 2 ? ['L’anesthésique bloque le nerf lui-même : le cerveau ne reçoit plus rien, même si la plaie est toujours là.', 'The anaesthetic blocks the nerve itself: the brain receives nothing, even though the wound is still there.']
        : V.m === 1 ? ['L’ibuprofène met vingt à trente minutes : il rend les capteurs de la plaie moins sensibles, il ne coupe pas le message.', 'Ibuprofen takes twenty to thirty minutes: it makes the sensors in the wound less sensitive, it does not cut the message.']
        : V.a === 2 ? ['En plein match, le contrôle descendant et les endorphines baissent le volume : la blessure est là, la douleur attend.', 'In the middle of a game, descending control and endorphins turn the volume down: the injury is there, the pain waits.']
        : V.f === 1 ? ['Frotter ferme en partie la porte de la moelle, tant que tu frottes, et l’effet s’use un peu avec le temps.', 'Rubbing partly closes the gate in the cord, as long as you keep rubbing, and the effect wears off a little.']
        : ['Sans rien pour freiner, ce que tu ressens suit de près ce que la plaie envoie.', 'With nothing to brake it, what you feel follows closely what the wound sends.']
    });
  }
};
