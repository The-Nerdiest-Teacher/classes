/* Change the person, read the panel */
const ACTIVITES = {
  bilan: r => {
    const NOME = [['déshydraté', 'dehydrated'], ['normal', 'normal'], ['trop d’eau bue', 'too much water drunk']];
    const NOMI = [['aucune insuline', 'no insulin'], ['peu d’insuline', 'little insulin'], ['insuline normale', 'normal insulin']];
    const NOMF = [['réserve de fer vide', 'iron store empty'], ['réserve de fer normale', 'iron store normal']];
    /* the six values, from the state of the person */
    const calc = V => {
      const w = V.e - 1, f = 100 / Math.max(10, V.r), sec = w < 0 ? 1 : 0, plein = w > 0 ? 1 : 0;
      return {
        na: 140 - w * 7,
        k: 4.2 + 2.2 * Math.max(0, (50 - V.r) / 50),
        uree: Math.min(45, 5.0 * Math.pow(f, .95) * (sec ? 1.5 : plein ? .85 : 1)),
        creat: 80 * Math.pow(f, 1.15) * (sec ? 1.12 : 1),
        gluc: V.i === 2 ? 5.2 : V.i === 1 ? 9.6 : 21.5,
        hb: (146 - 42 * Math.max(0, (45 - V.r) / 45) - (V.f ? 0 : 38)) * (sec ? 1.08 : plein ? .94 : 1)
      };
    };
    const nb = (x, d) => (LG === 'en' ? x.toFixed(d) : x.toFixed(d).replace('.', ','));
    const hors = q => [q.na < 135 || q.na > 145, q.k < 3.5 || q.k > 5.1, q.uree < 2.9 || q.uree > 8.2, q.creat < 50 || q.creat > 110, q.gluc < 3.9 || q.gluc > 6.1, q.hb < 120 || q.hb > 180].filter(Boolean).length;
    return H.simu(r, {
      nom: ['Simulation : change la personne, lis le bilan', 'Simulation: change the person, read the panel'], taille: [22, 8.8], tel: [11.4, 15.6], avance: 0,
      etat: {},
      reglages: [
        { id: 'e', nom: ['L’eau du corps', 'The water in the body'], min: 0, max: 2, pas: 1, v: 1, lu: w => NOME[w] },
        { id: 'r', nom: ['Ce qu’il reste de filtration, en %', 'Filtration left, in %'], min: 10, max: 100, pas: 10, v: 100, lu: w => [w + ' %', w + ' %'] },
        { id: 'i', nom: ['L’insuline', 'The insulin'], min: 0, max: 2, pas: 1, v: 2, lu: w => NOMI[w] },
        { id: 'f', nom: ['Le fer', 'The iron'], min: 0, max: 1, pas: 1, v: 1, lu: w => NOMF[w] } ],
      pas() {},
      dessin(t, V) {
        const v = D.v, en = LG === 'en', q = calc(V), s = v ? .26 : .34;
        const L1 = [
          [en ? 'Sodium ' : 'Sodium ', nb(q.na, 0), '135 - 145', q.na, 120, 160, 135, 145],
          [en ? 'Potassium ' : 'Potassium ', nb(q.k, 1), '3,5 - 5,1', q.k, 2.5, 7.5, 3.5, 5.1],
          [en ? 'Urea ' : 'Urée ', nb(q.uree, 1), '2,9 - 8,2', q.uree, 0, 48, 2.9, 8.2],
          [en ? 'Creatinine ' : 'Créatinine ', nb(q.creat, 0), '50 - 110', q.creat, 0, 900, 50, 110],
          [en ? 'Glucose ' : 'Glycémie ', nb(q.gluc, 1), '3,9 - 6,1', q.gluc, 2, 24, 3.9, 6.1],
          [en ? 'Haemoglobin ' : 'Hémoglobine ', nb(q.hb, 0), '120 - 180', q.hb, 70, 200, 120, 180]
        ];
        L1.forEach((b, i) => {
          const x = v ? 0 : (i < 3 ? -5.4 : 5.4), y = v ? 6.6 - i * 2.0 : 2.8 - (i % 3) * 2.2, w = v ? 9.6 : 9.2;
          PSbarre(x, y, w, 1, b[0] + b[1], PSn(b[2]), b[3], b[4], b[5], b[6], b[7], { size: s });
        });
        const n = hors(q);
        D.pill(n === 0 ? (en ? 'all six inside their range' : 'les six sont dans leur intervalle') : (en ? n + (n > 1 ? ' values outside their range' : ' value outside its range') : n + (n > 1 ? ' valeurs hors de leur intervalle' : ' valeur hors de son intervalle')),
          0, v ? -5.0 : -3.0, { size: v ? .28 : .38, bg: n ? '#ffd0ca' : '#d5f2e1', fg: n ? '#96170f' : '#0a5a33', w: 750 });
        const m = q.creat > 110 ? [en ? 'the kidney filters less:|urea, creatinine and potassium follow it' : 'le rein filtre moins :|urée, créatinine et potassium le suivent', '#ffe7bf', '#7a4500']
          : q.gluc >= 7 ? [en ? 'glucose over 7:|an A1C would say whether it lasts' : 'glycémie au-dessus de 7 :|une A1C dirait si ça dure', '#e7ddff', '#4b2a9e']
          : q.na > 145 ? [en ? 'high sodium and high urea:|water is missing, not the kidney' : 'sodium haut et urée haute :|c’est l’eau qui manque, pas le rein', '#d6e4ff', '#1b3f8f']
          : q.na < 135 ? [en ? 'low sodium:|more water than the kidney can clear' : 'sodium bas :|plus d’eau que le rein ne peut éliminer', '#d6e4ff', '#1b3f8f']
          : q.hb < 120 ? [en ? 'low haemoglobin with an empty store:|a lack of iron' : 'hémoglobine basse et réserve vide :|un manque de fer', '#ffd0ca', '#96170f']
          : [en ? 'a panel like this one|asks for no further test' : 'un bilan comme celui-ci|ne demande aucun autre test', '#d5f2e1', '#0a5a33'];
        D.pill(v ? m[0] : m[0].replace('|', ' '), 0, v ? -6.4 : -3.9, { size: v ? .26 : .36, bg: m[1], fg: m[2], w: 750 });
      },
      dit: V => {
        const q = calc(V);
        return q.creat > 110 ? ['Une seule cause déplace trois lignes : le filtre du rein. L’urée, la créatinine et le potassium montent ensemble, et l’hémoglobine finit par baisser.', 'A single cause moves three lines: the kidney filter. Urea, creatinine and potassium rise together, and haemoglobin ends up falling.']
          : q.gluc >= 7 ? ['La glycémie à jeun dépasse 7. Il faudrait une deuxième mesure, ou une A1C, avant de parler de diabète.', 'The fasting glucose is over 7. A second measure, or an A1C, would be needed before calling it diabetes.']
          : q.na > 145 ? ['Le sang est concentré : le sodium monte, l’urée monte plus que la créatinine, et l’hémoglobine paraît plus haute. Il manque de l’eau.', 'The blood is concentrated: sodium rises, urea rises more than creatinine, and haemoglobin looks higher. Water is missing.']
          : q.na < 135 ? ['Trop d’eau pour ce que le rein peut éliminer : tout se dilue, le sodium baisse et l’hémoglobine paraît plus basse.', 'More water than the kidney can clear: everything is diluted, sodium falls and haemoglobin looks lower.']
          : q.hb < 120 ? ['L’hémoglobine est basse alors que le rein va bien : la réserve de fer est vide, et la ferritine serait basse elle aussi.', 'Haemoglobin is low while the kidney is fine: the iron store is empty, and ferritin would be low as well.']
          : ['Les six valeurs tiennent dans leur intervalle. C’est ce que ressemble un corps qui règle tout en même temps.', 'All six values hold inside their range. That is what a body adjusting everything at once looks like.'];
      }
    });
  }
};
