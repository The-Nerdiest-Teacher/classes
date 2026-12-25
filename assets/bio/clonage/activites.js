/* Clone a sheep: who gives the nucleus, the egg and the uterus? */
const ACTIVITES = {
  qui(r) {
    const c = $('canvas', r), re = $('.reglages', r), dit = $('.effet', r), Q = [['noyau', 'nucleus'], ['ovule', 'egg'], ['utérus', 'uterus']], v = [0, 1, 1]; let fait = 0;
    const mot = q => q[LG === 'en' ? 1 : 0], F = ['mouton', 'mouton_n'], NC = ['#2f6fd6', '#a0347a'];
    const d = toile(c, 20, 11.2, d => { v.forEach((k, i) => { const x = (i - 1) * 6.4; d.herbe(x - 2.6, x + 2.6, .9, 1); d.bete(F[k], x, .9, 1.05, 1, 1); d.big(mot(Q[i]), x, 4.7, .74, 1, { w: 750 }); d.arrow(x * .82, .1, x * .30, -1.1, 1, i === 0 ? NC[k] : i === 1 ? '#a87500' : '#8a93a8', .15); });
      d.herbe(-2.6, 2.6, -4.6, 1); if (fait) d.bete(F[v[0]], 0, -4.6, .95, 1, 1); else d.big('?', 0, -3.0, 1.9, 1, { w: 800, c: RED }); if (fait) { d.noyauC(-5.6, -3.2, .8, 1, NC[v[0]]); d.big(mot(['noyau', 'nucleus']), -5.6, -4.5, .56, 1, { w: 650 }); for (let i = 0; i < 5; i++) d.ligne([[5.0 + (i % 3) * .6 - .16, -2.9 - Math.floor(i / 3) * .6], [5.0 + (i % 3) * .6 + .16, -2.8 - Math.floor(i / 3) * .6]], NC[v[1]], .24, 1); d.big(mot(['mitochondries', 'mitochondria']), 5.6, -4.5, .56, 1, { w: 650 }); } });
    const TB = [['blanche', 'white'], ['noire', 'black']];
    const dire = () => { const [n, o, u] = v; dit.innerHTML = !fait ? bi('Quelle tête aura l’agneau?', 'What face will the lamb have?') : bi(`L’agneau a la tête ${TB[n][0]}, comme la brebis du noyau. Ses mitochondries viennent de la brebis à tête ${TB[o][0]} qui a donné l’ovule. La mère porteuse n’a rien changé à son ADN.${n === o ? ' Si le noyau et l’ovule viennent de la même brebis, l’agneau a exactement son ADN.' : ''}`, `The lamb has a ${TB[n][1]} face, like the ewe that gave the nucleus. Its mitochondria come from the ${TB[o][1]}-faced ewe that gave the egg. The surrogate mother did not change its DNA.${n === o ? ' If the nucleus and the egg come from the same ewe, the lamb has exactly her DNA.' : ''}`); d.peindre(); };
    Q.forEach((q, i) => { const b = bouton('', bi(`Changer : ${q[0]}`, `Change: ${q[1]}`), () => { v[i] = 1 - v[i]; fait = 0; dire(); }); re.append(b); }); re.append(bouton('fort', bi('Cloner', 'Clone'), () => { fait = 1; dire(); })); dire(); quandLangue(dire);
  }
};
