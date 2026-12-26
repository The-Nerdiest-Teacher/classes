/* Read the trace, choose the move */
const ACTIVITES = {
  rythme: r => {
    const NOME = [['normal', 'normal'], ['bloc complet', 'complete block'], ['fibrillation auriculaire', 'atrial fibrillation'], ['fibrillation ventriculaire', 'ventricular fibrillation']];
    const NOMS = [['éteint', 'off'], ['allumé', 'on']];
    const depart = V => ({ t: 0, choc: -99, ok: 0, lu: `${V.e}|${V.s}` });
    /* what the heart is really doing, once the settings and the shock are taken into account */
    const etat = (V, E) => (V.e === 3 && E.ok) ? 'normal' : V.e === 0 ? 'normal' : V.e === 1 ? (V.s === 1 ? 'pm' : 'bloc') : V.e === 2 ? 'fa' : 'fv';
    return H.simu(r, {
      nom: ['Simulation : lis le tracé, choisis le geste', 'Simulation: read the trace, choose the move'], taille: [22, 8.8], tel: [11.4, 15.6], avance: 1,
      etat: { t: 0, choc: -99, ok: 0, lu: '0|0' },
      reglages: [
        { id: 'e', nom: ['L’état du cœur', 'The state of the heart'], min: 0, max: 3, pas: 1, v: 0, lu: w => NOME[w] },
        { id: 's', nom: ['Le stimulateur', 'The pacemaker'], min: 0, max: 1, pas: 1, v: 0, lu: w => NOMS[w] } ],
      boutons: [
        { id: 'c', nom: ['Donner un choc', 'Give a shock'], fait: (E, V) => { E.choc = E.t; if (V.e === 3) E.ok = 1; } },
        { id: 'z', nom: ['Recommencer', 'Start again'], fait: (E, V) => { Object.assign(E, depart(V)); } } ],
      pas(dt, V, E) {
        const lu = `${V.e}|${V.s}`;
        if (lu !== E.lu) { Object.assign(E, depart(V)); return; }
        E.t += dt;
      },
      dessin(t, V, E) {
        const v = D.v, en = LG === 'en', m = etat(V, E), flash = Math.max(0, 1 - (E.t - E.choc) * 2.5);
        const pouls = m === 'normal' ? 70 : m === 'pm' ? 70 : m === 'bloc' ? 38 : m === 'fa' ? 105 : 0;
        const debit = m === 'normal' ? 5.0 : m === 'pm' ? 4.8 : m === 'bloc' ? 2.9 : m === 'fa' ? 4.0 : 0;
        const bat = pouls ? (E.t * pouls / 60) % 1 : 0;
        /* the heart */
        const hx = v ? -2.6 : -8.6, hy = v ? 6.3 : 1.4, hs = v ? .5 : .74;
        CRcoeur(hx, hy, hs, 1, E.t, {
          coupe: (V.e === 1) ? 1 : 0, fils: m !== 'fv', chaos: m === 'fv' ? 1 : 0,
          sa: (m === 'normal' ? Math.max(0, 1 - bat * 3) : 0),
          a: (m === 'normal' || m === 'bloc') ? Math.max(0, 1 - Math.abs(((E.t * (m === 'bloc' ? 80 : pouls) / 60) % 1) - .12) * 9) : 0,
          v: pouls ? Math.max(0, 1 - Math.abs(bat - .32) * 7) : .25 + .2 * Math.sin(E.t * 20) });
        if (flash > .02) H.halo(hx, hy, 2.6 * hs, '#ffd84a', 1.3 * flash);
        if (V.s === 1) { H.carte(hx - 2.6 * hs, hy + 2.3 * hs, 1.3 * hs, .9 * hs, 1, '#aeb6c6', .2, 0); D.ligne([[hx - 2.0 * hs, hy + 2.1 * hs], [hx - .6 * hs, hy + .9 * hs], [hx - .5 * hs, hy - 1.4 * hs]], '#6b7490', .1 * hs, 1); }
        /* the trace */
        CRecg(v ? 0 : 3.6, v ? 2.6 : 1.6, v ? 10.4 : 13.2, v ? 3.2 : 4.2, 1, E.t, m, { dur: v ? 3.4 : 4.6, c: m === 'fv' ? '#8c2614' : m === 'pm' ? '#1b3f8f' : '#1b7a3f' });
        /* the numbers */
        const s2 = v ? .3 : .36;
        D.pill((en ? 'pulse: ' : 'pouls : ') + (pouls ? Math.round(pouls) : (en ? 'none' : 'aucun')), v ? 0 : -6.0, v ? -.4 : -2.4, { size: s2, bg: '#ffd0ca', fg: '#96170f' });
        D.pill((en ? 'output: ' : 'débit : ') + debit.toFixed(1).replace('.', en ? '.' : ',') + ' L/min', v ? 0 : .4, v ? -1.6 : -2.4, { size: s2, bg: '#d6e4ff', fg: '#1b3f8f' });
        const NOMM = { normal: ['rythme sinusal', 'sinus rhythm'], pm: ['stimulateur', 'paced'], bloc: ['bloc complet', 'complete block'], fa: ['fibrillation auriculaire', 'atrial fibrillation'], fv: ['fibrillation ventriculaire', 'ventricular fibrillation'] };
        D.pill((en ? 'trace: ' : 'tracé : ') + NOMM[m][en ? 1 : 0], v ? 0 : 7.2, v ? -2.8 : -2.4, { size: s2, bg: '#e7ebf4', fg: '#3a4664' });
        const mot = m === 'fv' ? [en ? 'no pulse: compressions, then a shock' : 'aucun pouls : massage, puis un choc', '#ffd0ca', '#96170f']
          : (V.e === 3 && E.ok) ? [en ? 'the shock worked: the sinus node is back' : 'le choc a marché : le nœud sinusal est revenu', '#d5f2e1', '#0a5a33']
          : m === 'bloc' ? [en ? 'P waves with no QRS: too slow, a pacemaker would help' : 'des P sans QRS : trop lent, un stimulateur aiderait', '#ffe7bf', '#7a4500']
          : m === 'pm' ? [en ? 'the spike, then the QRS: the pacemaker fills in' : 'la pointe, puis le QRS : le stimulateur complète', '#d6e4ff', '#1b3f8f']
          : m === 'fa' ? [en ? 'no P wave, irregular beats: the atria quiver' : 'pas d’onde P, des battements irréguliers : les oreillettes tremblent', '#e7ddff', '#4b2a9e']
          : (V.e === 0 && V.s === 1) ? [en ? 'the pacemaker listens and stays quiet' : 'le stimulateur écoute et reste muet', '#e7ebf4', '#3a4664']
          : [en ? 'sinus rhythm: P, QRS, T, in order' : 'rythme sinusal : P, QRS, T, dans l’ordre', '#d5f2e1', '#0a5a33'];
        D.pill(mot[0], v ? 0 : 3.6, v ? -4.4 : -3.4, { size: v ? .26 : .36, bg: mot[1], fg: mot[2], w: 750 });
        if (V.e === 3 && !E.ok) D.pill(en ? 'press “Give a shock”' : 'appuie sur « Donner un choc »', v ? 0 : 3.6, v ? -5.8 : -4.2, { size: v ? .26 : .34, bg: '#ffe7bf', fg: '#7a4500' });
      },
      dit: (V, E) => (V.e === 3 && !E.ok) ? ['Le cœur tremble et n’éjecte plus rien. Le choc dépolarise toutes les cellules d’un coup : c’est le seul geste qui casse le tourbillon.', 'The heart quivers and ejects nothing. The shock depolarizes every cell at once: it is the only move that breaks the whirlpool.']
        : (V.e === 3 && E.ok) ? ['Toutes les cellules ont été remises à zéro en même temps, et le nœud sinusal, le plus rapide, a repris le rythme.', 'Every cell was reset at the same time, and the sinus node, the fastest of them, took the rhythm back.']
        : V.e === 1 && V.s === 0 ? ['Les oreillettes partent 80 fois par minute, mais rien ne passe : les ventricules suivent un relais de secours, vers 40 par minute.', 'The atria fire 80 times a minute, but nothing gets through: the ventricles follow a back-up relay, near 40 a minute.']
        : V.e === 1 && V.s === 1 ? ['Le stimulateur voit que le battement manque et envoie sa petite impulsion : la pointe fine juste avant chaque QRS.', 'The pacemaker sees the missing beat and sends its small impulse: the thin spike just before each QRS.']
        : V.e === 2 ? ['Les oreillettes tremblent à plus de 300 par minute. Le relais ne laisse passer qu’une partie des ondes, d’où ce pouls irrégulier.', 'The atria quiver at more than 300 a minute. The relay lets only some waves through, which is why the pulse is irregular.']
        : V.s === 1 ? ['Le cœur va bien, alors le stimulateur n’envoie rien : il écoute, et c’est tout. Sa pile dure plus longtemps ainsi.', 'The heart is fine, so the pacemaker sends nothing: it listens, and that is all. Its battery lasts longer that way.']
        : ['Une onde P, un QRS, une onde T, toujours dans le même ordre, environ 70 fois par minute.', 'A P wave, a QRS, a T wave, always in the same order, about 70 times a minute.']
    });
  }
};
