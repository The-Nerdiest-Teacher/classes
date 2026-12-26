/* How long the liver takes: alcohol hour by hour, for an adult of 70 kg */
const ACTIVITES = {
  elimine: r => {
    const NOMN = [['aucune', 'none'], ['1 consommation', '1 drink'], ['2 consommations', '2 drinks'], ['3 consommations', '3 drinks'], ['4 consommations', '4 drinks']];
    const NOMM = [['l’estomac vide', 'on an empty stomach'], ['après un repas', 'after a meal']];
    const NOME = [['rien de spécial', 'nothing special'], ['un café fort', 'a strong coffee'], ['une douche froide', 'a cold shower'], ['du sport', 'some exercise']];
    const DOSE = 13.45, VITESSE = 7.0, VOL = 420.3;              /* g per drink, g per hour, g per unit of blood alcohol in % */
    const depart = V => ({ t: 0, gi: V.n * DOSE, sang: 0, h: [[0, 0]], lu: `${V.n}|${V.m}|${V.e}` });
    return H.simu(r, {
      nom: ['Simulation : combien de temps pour éliminer?', 'Simulation: how long to clear it?'], taille: [22, 8.8], tel: [11.4, 15.6], avance: 1,
      etat: { t: 0, gi: 2 * DOSE, sang: 0, h: [[0, 0]], lu: '2|1|0' },
      reglages: [
        { id: 'n', nom: ['Ce qui a été bu', 'What was drunk'], min: 0, max: 4, pas: 1, v: 2, lu: w => NOMN[w] },
        { id: 'm', nom: ['Dans quel état', 'In what state'], min: 0, max: 1, pas: 1, v: 1, lu: w => NOMM[w] },
        { id: 'e', nom: ['Ce qu’on essaie', 'What gets tried'], min: 0, max: 3, pas: 1, v: 0, lu: w => NOME[w] } ],
      boutons: [ { id: 'z', nom: ['Recommencer', 'Start again'], fait: (E, V) => { Object.assign(E, depart(V)); } } ],
      pas(dt, V, E) {
        const lu = `${V.n}|${V.m}|${V.e}`;
        if (lu !== E.lu) { Object.assign(E, depart(V)); return; }
        if (E.t > 10) return;
        const d = dt * .8;                                       /* about one hour for a second on the screen */
        E.t += d;
        const k = V.m === 1 ? 1.3 : 2.8;                         /* food slows the passage from the stomach, nothing else */
        const passe = E.gi * (1 - Math.exp(-k * d));
        E.gi = Math.max(0, E.gi - passe);
        E.sang = Math.max(0, E.sang + passe - VITESSE * d);       /* the liver works at its own fixed speed */
        const h = E.h; if (E.t - h[h.length - 1][0] > .06) { h.push([E.t, E.sang / VOL]); if (h.length > 400) h.splice(0, 1); }
      },
      dessin(t, V, E) {
        const v = D.v, en = LG === 'en', bac = E.sang / VOL, reste = (E.sang + E.gi) / VITESSE;
        /* the liver, with its two enzymes */
        const fx = v ? -3.4 : -9.8, fy = v ? 6.4 : 1.8;
        FOfoie(fx, fy, v ? .58 : .84, 1, E.sang > .2 ? 1 : .15, t);
        D.big(en ? 'the liver' : 'le foie', fx, fy - (v ? 1.5 : 2.1), v ? .26 : .32, .9, { c: '#6b7490', w: 600, note: false });
        for (let i = 0; i < 6; i++) {
          const u = ((t * .5 + i / 6) % 1), vivant = E.sang > .2 ? 1 : 0;
          D.ball('#9aa6c2', fx + (v ? 1.3 : 1.9) - u * (v ? .1 : .2), fy - (v ? .3 : .4) + Math.sin(u * 6.2) * (v ? .5 : .7), v ? .1 : .14, vivant * (1 - u), '');
        }
        FObarre(v ? .6 : -4.4, v ? 6.9 : 2.6, v ? 3.4 : 4.6, v ? .5 : .66, 1, cl(E.gi / (4 * DOSE)), '#9aa6c2', en ? 'stomach' : 'estomac');
        FObarre(v ? .6 : -4.4, v ? 5.9 : 1.2, v ? 3.4 : 4.6, v ? .5 : .66, 1, cl(E.sang / (4 * DOSE)), '#b14a2e', en ? 'blood' : 'sang');
        /* the graph, hour by hour */
        const G = D.graphe({ x: v ? .7 : 4.6, y: v ? 1.4 : .8, w: v ? 8.6 : 10.0, h: v ? 4.2 : 5.0, xmin: 0, xmax: 10, ymin: 0, ymax: .14,
          xs: [2, 5, 8], ys: [.05, .08, .14], size: v ? .3 : .34, xt: en ? 'hours' : 'heures', yt: v ? '' : _('alcoolémie, en %', 'blood alcohol, in %') });
        G.axes(1);
        G.trace([[0, .08], [10, .08]], '#c4473a', 10, .55, { w: .07, tirets: 1 });
        G.trace([[0, .05], [10, .05]], '#c98f2a', 10, .55, { w: .07, tirets: 1 });
        G.trace(E.h, '#b14a2e', 10, 1, { w: .14 });
        D.big(en ? 'criminal limit' : 'limite criminelle', ...G.P(6.3, .086), v ? .26 : .3, .9, { c: '#8c2614', w: 700, note: false });
        D.big(en ? 'warn range' : 'zone d’avertissement', ...G.P(6.3, .056), v ? .26 : .3, .9, { c: '#7a4500', w: 700, note: false });
        /* the numbers */
        const s2 = v ? .3 : .36;
        D.pill((en ? 'blood alcohol: ' : 'alcoolémie : ') + bac.toFixed(3).replace('.', en ? '.' : ','), v ? 0 : -6.8, v ? -2.6 : -3.3, { size: s2, bg: '#ffd0ca', fg: '#96170f' });
        D.pill((en ? 'hour ' : 'heure ') + E.t.toFixed(1).replace('.', en ? '.' : ','), v ? 0 : -1.4, v ? -3.6 : -3.3, { size: s2, bg: '#e7ebf4', fg: '#3a4664' });
        D.pill((en ? 'left to clear: ' : 'encore : ') + reste.toFixed(1).replace('.', en ? '.' : ',') + (en ? ' h' : ' h'), v ? 0 : 3.4, v ? -4.6 : -3.3, { size: s2, bg: '#d6e4ff', fg: '#1b3f8f' });
        D.pill((en ? 'in the blood: ' : 'dans le sang : ') + E.sang.toFixed(1).replace('.', en ? '.' : ',') + ' g', v ? 0 : 8.8, v ? -5.6 : -3.3, { size: s2, bg: '#ffe7bf', fg: '#7a4500' });
        const mot = V.n === 0 ? [en ? 'nothing drunk: nothing to clear' : 'rien de bu : rien à éliminer', '#e7ebf4', '#3a4664']
          : V.e > 0 ? [en ? NOME[V.e][1] + ': the curve does not move' : NOME[V.e][0] + ' : la courbe ne change pas', '#e7ddff', '#4b2a9e']
          : bac > .08 ? [en ? 'over the criminal limit for any driver' : 'au-dessus de la limite criminelle, pour tout conducteur', '#ffd0ca', '#96170f']
          : bac > .001 ? [en ? 'zero is the limit at 21 or under, and on G1 or G2' : 'la limite est zéro à 21 ans ou moins, et sur un permis G1 ou G2', '#ffe7bf', '#7a4500']
          : [en ? 'back to zero: only time did it' : 'de retour à zéro : seul le temps a travaillé', '#d5f2e1', '#0a5a33'];
        D.pill(mot[0], v ? 0 : 3.4, v ? -7.0 : -4.1, { size: v ? .26 : .36, bg: mot[1], fg: mot[2], w: 750 });
      },
      dit: (V, E) => V.n === 0 ? ['Sans alcool, la courbe reste à plat. Déplace le premier réglage pour voir le foie travailler.', 'With no alcohol, the curve stays flat. Move the first slider to watch the liver work.']
        : V.e > 0 ? ['Le café, le froid et le sport ne changent rien à la courbe : les enzymes du foie gardent leur vitesse, environ 7 grammes par heure.', 'Coffee, cold and exercise change nothing on the curve: the liver enzymes keep their speed, about 7 grams an hour.']
        : V.m === 1 ? ['Après un repas, l’alcool passe plus lentement de l’estomac au sang : le sommet est plus bas, mais le temps total reste presque le même.', 'After a meal, alcohol passes more slowly from stomach to blood: the peak is lower, but the total time stays almost the same.']
        : ['L’estomac vide, tout arrive d’un coup dans le sang, et le foie met ensuite environ deux heures par consommation.', 'On an empty stomach it all arrives at once in the blood, and the liver then takes about two hours a drink.']
    });
  }
};
