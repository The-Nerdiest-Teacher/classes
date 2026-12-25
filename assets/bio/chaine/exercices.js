/* Two more activities under the player, after classe.js: read a graph, put the steps in order.
   deux('en français','in English') writes both languages. The graph is an SVG drawn at the real width of the page, so that its words keep their size on a phone. */

/* ---- a graph: the oxygen left in the box (%), from 0 to 10 minutes. Gives the text of an SVG, w x h pixels.
   o.pts: the line [[minute, %]...]     o.marques: [[letter, minute, class, French name, English name]...]     o.mini: a small picture, only the line and its letters ---- */
const cadreG=m=>m?[10,10,24,10]:[46,18,84,48];                       // room on the left, on the right, above, below
function graphe(w,h,o){const m=o.mini,[ga,dr,ht,ba]=cadreG(m),X=t=>+(ga+t/10*(w-ga-dr)).toFixed(1),Y=p=>+(ht+(1-p/100)*(h-ht-ba)).toFixed(1),bas=Y(0);
 const ligne=(c,d)=>`<path class="${c}" d="${d}"/>`,mot=(c,x,y,fr,en)=>en==null?`<text class="${c}" x="${x}" y="${y}">${fr}</text>`:`<text class="${c} fr" x="${x}" y="${y}">${typo(fr)}</text><text class="${c} en" x="${x}" y="${y}">${colle(en)}</text>`;
 let s='';
 if(!m){for(const p of[25,50,75,100])s+=ligne('grille',`M${X(0)} ${Y(p)}H${X(10)}`);for(const p of[0,25,50,75,100])s+=mot('ny',X(0)-10,Y(p)+5,p);for(let t=0;t<=10;t+=2)s+=ligne('axe',`M${X(t)} ${bas}v6`)+mot('nx',X(t),bas+23,t);
  s+=mot('ty',0,15,'Oxygène qui reste (%)','Oxygen left (%)')+mot('tx',X(10),bas+44,'Temps (min)','Time (min)')}
 s+=ligne('axe',`M${X(0)} ${bas}H${X(10)}`);
 (o.marques||[]).forEach(([l,t,c='',fr='',en=''],i)=>{const x=X(t);if(m){s+=ligne('repere',`M${x} 20V${bas}`)+mot('lm',x,14,l);return}
  s+=ligne('repere',`M${x} 76V${bas}`)+(fr?mot('nom'+(w<420?' serre':''),x,41,fr,en):'')+`<g class="lettre ${c}" data-l="${i}"><circle class="zone" cx="${x}" cy="62" r="24"/><circle class="rond" cx="${x}" cy="62" r="14"/><text x="${x}" y="67.5">${l}</text></g>`});
 if(o.pts)s+=`<polyline class="trait_" points="${o.pts.map(([t,p])=>X(t)+','+Y(p)).join(' ')}"/>`;
 return`<svg class="g${m?' mini':''}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${s}</svg>`}

/* ---- questions with a number to write. Q: [question, answer, how far from it is still right, [when right], [hint], traps: [[wrong answer, French, English]...]]. fini() is called when all are answered ---- */
function nombres(liste,Q,fini){let reste=Q.length;liste.innerHTML='';const lit=s=>{s=String(s).replace(/[\s\u00a0\u202f%]/g,'').replace(',','.');return/^\d+(\.\d+)?$/.test(s)?+s:null};
 return Q.map(([q,bon,marge,oui,aide,pieges],i)=>{const l=el('li','',`<p class="q">${deux(...q)}</p>`),d=el('div','saisie'),x=el('input'),v=el('button','',bi('Vérifier','Check')),a=el('button','clair',bi('Voir le calcul','See the calculation')),r=el('p','retour');
  x.type='text';x.inputMode='decimal';x.autocomplete='off';x.maxLength=8;nommer(x,`Réponse ${i+1}`,`Answer ${i+1}`,['aria-label']);v.type=a.type='button';a.hidden=true;r.setAttribute('role','status');d.append(x,v,a);l.append(d,r);liste.append(l);
  const dit=(fr,en,c)=>{r.className='retour '+c;r.innerHTML=deux(fr,en)},ferme=c=>{l.className=c;x.disabled=v.disabled=true;x.value=bon;a.hidden=true;if(!--reste)fini()};
  const essai=()=>{const n=lit(x.value);if(n==null)return dit('Écris un nombre.','Write a number.','non');if(Math.abs(n-bon)<=marge+1e-9){dit('Oui ! '+oui[0],'Yes! '+oui[1],'oui');return ferme('bon')}
   const p=pieges.find(p=>p[0]===n);dit(p?p[1]:'Pas tout à fait. '+aide[0],p?p[2]:'Not quite. '+aide[1],'non');a.hidden=false;x.select()};
  v.onclick=essai;x.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();essai()}};a.onclick=()=>{dit(oui[0],oui[1],'vu');ferme('vu')};return{l,x,v,a,r,bon,pieges}})}

/* ---- read a graph. The line is made up for the exercise, with the proportions of a real recording: each product stays in the box ---- */
const COURBE=(()=>{const c=$('#trace');if(!c||FILM)return;
 const PTS=[[0,100],[2,96],[4,72],[6,69],[8,37],[10,37]],TEMPS=[2,4,6,8],N=4;
 /* in the order of the letters: [name, short name, what it does, what the electrons do], French then English */
 const P=[
 [['ADP et phosphate','ADP','de quoi fabriquer l’ATP','les électrons accélèrent'],['ADP and phosphate','ADP','what ATP is made from','the electrons speed up']],
 [['oligomycine','oligomycine','elle bouche l’ATP synthase','les électrons ralentissent'],['oligomycin','oligomycin','it plugs ATP synthase','the electrons slow down']],
 [['DNP','DNP','il fait traverser les H⁺','les électrons filent, mais sans ATP'],['DNP','DNP','it carries H⁺ across','the electrons race ahead, but with no ATP']],
 [['cyanure','cyanure','il bloque le complexe IV','les électrons s’arrêtent'],['cyanide','cyanide','it blocks complex IV','the electrons stop']]];
 const OUI=[
 ['<b>Oui, c’est l’ADP avec du phosphate.</b> L’ATP synthase peut enfin travailler. Les H⁺ reviennent par elle, le gradient baisse un peu, et les pompes poussent plus facilement. Les électrons accélèrent.','<b>Yes, it is ADP with phosphate.</b> ATP synthase can work at last. The H⁺ return through it, the gradient drops a little, and the pumps push more easily. The electrons speed up.'],
 ['<b>Oui, c’est l’oligomycine.</b> Les H⁺ n’ont plus de porte. Le gradient monte au maximum, et les pompes ne poussent presque plus. Les électrons avancent encore un peu, car quelques H⁺ fuient toujours à travers la membrane.','<b>Yes, it is oligomycin.</b> The H⁺ no longer have a gate. The gradient rises to its maximum, and the pumps hardly push any more. The electrons still move a little, because a few H⁺ always leak through the membrane.'],
 ['<b>Oui, c’est le DNP.</b> L’ATP synthase est toujours bouchée, mais les H⁺ traversent avec le DNP. Les pompes poussent sans effort, et les électrons filent. Aucun ATP ne se forme : l’énergie devient de la chaleur.','<b>Yes, it is DNP.</b> ATP synthase is still plugged, but the H⁺ cross with DNP. The pumps push with no effort, and the electrons race ahead. No ATP forms: the energy becomes heat.'],
 ['<b>Oui, c’est le cyanure.</b> Le complexe IV est bloqué, donc les électrons sont coincés. Il reste 37 % de l’oxygène, mais la chaîne ne peut plus s’en servir.','<b>Yes, it is cyanide.</b> Complex IV is blocked, so the electrons are stuck. 37% of the oxygen is left, but the chain can no longer use it.']];
 /* NON[letter][product]: why it is not this one */
 const plus=['La ligne descend plus vite après A : les électrons accélèrent. ','The line falls faster after A: the electrons speed up. '],moins=['La ligne descend moins vite après B : les électrons ralentissent. ','The line falls more slowly after B: the electrons slow down. '],file=['Après C, la ligne descend plus vite que jamais. ','After C, the line falls faster than ever. '],plate=['Après D, la ligne est plate : l’oxygène n’est plus utilisé. ','After D, the line is flat: oxygen is no longer used. '],et=(d,fr,en)=>[d[0]+fr,d[1]+en];
 const NON=[
 [,et(plus,'Boucher l’ATP synthase ferait le contraire.','Plugging ATP synthase would do the opposite.'),['<b>Bonne idée, mais ce n’est pas lui.</b> Le DNP accélère aussi les électrons. Mais regarde après B : un produit les ralentit. Avec du DNP dans la boîte, boucher l’ATP synthase ne changerait rien.','<b>Good idea, but this is not the one.</b> DNP also speeds up the electrons. But look after B: a product slows them down. With DNP in the box, plugging ATP synthase would change nothing.'],et(plus,'Le cyanure les arrêterait.','Cyanide would stop them.')],
 [et(moins,'L’ADP les ferait accélérer.','ADP would speed them up.'),,et(moins,'Le DNP les ferait accélérer.','DNP would speed them up.'),et(moins,'Mais ils avancent encore. Avec le cyanure, la ligne serait plate.','But they are still moving. With cyanide, the line would be flat.')],
 [et(file,'L’ADP ne suffit pas, car l’ATP synthase est bouchée depuis B. Par où les H⁺ peuvent-ils revenir ?','ADP is not enough, because ATP synthase has been plugged since B. How can the H⁺ return?'),et(file,'L’oligomycine ralentit les électrons.','Oligomycin slows the electrons down.'),,et(file,'Le cyanure les arrêterait.','Cyanide would stop them.')],
 [et(plate,'L’ADP n’arrête pas les électrons.','ADP does not stop the electrons.'),et(plate,'L’oligomycine ralentit les électrons, mais elle ne les arrête pas tout à fait.','Oligomycin slows the electrons down, but it does not stop them completely.'),et(plate,'Le DNP fait filer les électrons.','DNP makes the electrons race ahead.')]];
 let mis,rate,actif,premier,large=0;const cases=[],prod=[];
 for(let i=0;i<N;i++){const l=el('li'),b=el('button','',`<b>${'ABCD'[i]}</b><span></span>`);b.type='button';b.onclick=()=>choix(i);l.append(b);$('#lettres').append(l);cases.push(b)}
 for(const i of[2,0,3,1]){const b=el('button','',`<b>${deux(P[i][0][0],P[i][1][0])}</b><span>${deux(P[i][0][2],P[i][1][2])}</span>`);b.type='button';b.onclick=()=>essai(i);$('#produits').append(b);prod[i]=b}
 const dis=(fr,en,k='')=>{const e=$('#avisG');e.className='effet '+k;e.innerHTML=deux(fr,en)};
 function choix(i){if(mis[i])return;actif=i;montre()}
 function montre(){cases.forEach((b,i)=>{b.className=mis[i]?'bon':i===actif?'ici':'';b.lastChild.innerHTML=mis[i]?deux(P[i][0][0],P[i][1][0])+`<small>${deux(P[i][0][3],P[i][1][3])}</small>`:'';const l='ABCD'[i];b.setAttribute('aria-label',mis[i]?`${l}: ${P[i][LG==='en'?1:0][0]}`:LG==='en'?`Letter ${l}, to find`:`Lettre ${l}, à trouver`);b.setAttribute('aria-current',i===actif)});prod.forEach((b,i)=>b.disabled=mis[i]);dessine()}
 function essai(j){if(actif<0)return;const a=actif;if(j!==a){const[fr,en]=NON[a][j],q=/^<b>/.test(fr);rate[a]=true;dis(q?fr:'<b>Non.</b> '+fr,q?en:'<b>No.</b> '+en,'grave');return}
  mis[a]=true;if(!rate[a])premier++;actif=[1,2,3].map(k=>(a+k)%N).find(k=>!mis[k])??-1;const f=premier===N;
  dis(OUI[a][0]+(actif<0?`<br><b>${f?'Bravo, sans aucune erreur !':'Le graphique est complet !'}</b> ${premier} sur ${N} du premier coup.`:''),OUI[a][1]+(actif<0?`<br><b>${f?'Well done, not a single mistake!':'The graph is complete!'}</b> ${premier} out of ${N} on the first try.`:''),'rien');montre()}
 function dessine(){const w=Math.round(c.clientWidth);if(w<60)return;large=w;c.innerHTML=graphe(w,w<560?320:400,{pts:PTS,marques:TEMPS.map((t,i)=>['ABCD'[i],t,mis[i]?'bon':i===actif?'ici':'',mis[i]?P[i][0][1]:'',mis[i]?P[i][1][1]:''])})+'<i class="viseur" hidden></i><i class="point" hidden></i><b class="bulle" hidden></b>'}
 /* the value under the finger or the mouse, every half minute */
 const valeur=t=>{let i=1;while(PTS[i][0]<t)i++;const[a,p]=PTS[i-1],[b,q]=PTS[i];return p+(q-p)*(t-a)/(b-a)};
 function vise(e){const[ga,dr,ht,ba]=cadreG(),r=c.getBoundingClientRect(),h=c.firstChild.getBoundingClientRect().height,[v,p,b]=['.viseur','.point','.bulle'].map(s=>c.querySelector(s)),y0=e.clientY-r.top,dedans=y0>ht-6&&y0<h-ba+30;for(const x of[v,p,b])x.hidden=!dedans;if(!dedans)return;
  const t=Math.round(cl((e.clientX-r.left-ga)/(r.width-ga-dr))*20)/2,x=ga+t/10*(r.width-ga-dr),o=valeur(t),y=ht+(1-o/100)*(h-ht-ba);v.style.cssText=`left:${x}px;top:${ht-8}px;height:${h-ba-ht+8}px`;p.style.cssText=`left:${x}px;top:${y}px`;b.textContent=LG==='en'?`${t} min: ${Math.round(o)}%`:`${String(t).replace('.',',')} min\u00a0: ${Math.round(o)}\u00a0%`;b.style.cssText=`left:${Math.max(58,Math.min(r.width-58,x))}px;top:${Math.max(ht+4,y-16)}px`}
 c.addEventListener('pointermove',vise);c.addEventListener('pointerdown',vise);c.addEventListener('pointerleave',()=>{for(const x of c.querySelectorAll('.viseur,.point,.bulle'))x.hidden=true});
 c.addEventListener('click',e=>{const g=e.target.closest('[data-l]');if(g)choix(+g.dataset.l)});
 if(window.ResizeObserver)new ResizeObserver(()=>{if(Math.abs(c.clientWidth-large)>1)dessine()}).observe(c);else addEventListener('resize',dessine);
 function depart(){mis=[0,0,0,0];rate=[0,0,0,0];actif=0;premier=0;dis('Commence par A. Après A, la ligne descend-elle plus vite ou moins vite ?','Start with A. After A, does the line fall faster or more slowly?');montre()}
 $('#refaireG').onclick=depart;depart();

 /* two numbers to work out on the graph */
 const VITESSES=nombres($('#vitesses'),[
 [['Entre A et B, quel pourcentage de l’oxygène est utilisé chaque minute ?','Between A and B, what percentage of the oxygen is used each minute?'],12,1,['De 96 à 72, la baisse est de 24 %. En 2 minutes, cela fait 24 ÷ 2 = 12 % par minute.','From 96 to 72, the drop is 24%. Over 2 minutes, this makes 24 ÷ 2 = 12% per minute.'],['Lis l’oxygène en A, puis en B. Divise la baisse par le nombre de minutes.','Read the oxygen at A, then at B. Divide the drop by the number of minutes.'],
  [[24,'C’est la baisse en 2 minutes. Divise-la par 2.','This is the drop over 2 minutes. Divide it by 2.'],[72,'C’est ce qui reste en B. Calcule d’abord la baisse entre A et B.','This is what is left at B. First work out the drop between A and B.'],[96,'C’est ce qui reste en A. Calcule d’abord la baisse entre A et B.','This is what is left at A. First work out the drop between A and B.'],[2,'C’est la vitesse avant A. Regarde entre A et B.','This is the rate before A. Look between A and B.']]],
 [['C’est combien de fois plus vite qu’avant A ?','How many times faster is this than before A?'],6,.5,['Avant A, la ligne passe de 100 à 96 en 2 minutes : c’est 2 % par minute. Et 12 ÷ 2 = 6.','Before A, the line goes from 100 to 96 in 2 minutes: this is 2% per minute. And 12 ÷ 2 = 6.'],['Calcule la vitesse entre 0 et 2 minutes. Ensuite, divise 12 par ce nombre.','Work out the rate between 0 and 2 minutes. Then divide 12 by this number.'],
  [[10,'C’est la différence, 12 − 2. Pour savoir « combien de fois », il faut diviser.','This is the difference, 12 − 2. To know “how many times”, you have to divide.'],[2,'C’est la vitesse avant A. Divise 12 par ce nombre.','This is the rate before A. Divide 12 by this number.'],[3,'Avant A, la baisse est de 4 % en 2 minutes, donc 2 % par minute. Divise 12 par 2.','Before A, the drop is 4% in 2 minutes, so 2% per minute. Divide 12 by 2.']]]],
 ()=>{const e=$('#pente');e.hidden=false;e.innerHTML=deux('<b>La pente de la ligne montre la vitesse des électrons.</b> Entre C et D, elle est encore plus forte : (69 − 37) ÷ 2 = 16 % par minute.','<b>The slope of the line shows the speed of the electrons.</b> Between C and D, it is even steeper: (69 − 37) ÷ 2 = 16% per minute.')});

 /* what if DNP came first? [line, name, answer], French then English */
 const SI=[
 [[[0,100],[2,96],[4,64],[10,55]],['La ligne descend vite après A, puis lentement après B','The line falls quickly after A, then slowly after B'],['Pas tout à fait. L’oligomycine ralentit les électrons quand l’ATP synthase est la seule porte des H⁺. Et avec le DNP ?','Not quite. Oligomycin slows the electrons down when ATP synthase is the only gate for H⁺. What about with DNP?']],
 [[[0,100],[2,96],[8,0],[10,0]],['La ligne descend vite après A, sans changer après B, jusqu’à 0','The line falls quickly after A, with no change after B, down to 0'],['<b>Oui !</b> Le DNP fait traverser les H⁺, donc boucher l’ATP synthase ne change rien. La ligne descend jusqu’à 0, et s’arrête là : il n’y a plus d’oxygène.','<b>Yes!</b> DNP carries H⁺ across, so plugging ATP synthase changes nothing. The line falls to 0 and stops there: there is no oxygen left.']],
 [[[0,100],[2,96],[4,64],[10,64]],['La ligne descend vite après A, puis reste plate après B','The line falls quickly after A, then stays flat after B'],['Pas tout à fait. Une ligne plate veut dire que les électrons sont arrêtés, comme avec le cyanure. L’oligomycine, elle, bouche l’ATP synthase.','Not quite. A flat line means that the electrons have stopped, as with cyanide. Oligomycin plugs ATP synthase instead.']]];
 const trio=SI.map(([pts,nom,dit],i)=>{const b=nommer(el('button','',graphe(210,122,{mini:1,pts,marques:[['A',2],['B',4]]})),...nom,['aria-label']);b.type='button';b.onclick=()=>{const e=$('#avisS'),ok=i===1;trio.forEach((x,j)=>{x.className=j===i?ok?'bon':'faux':x.className==='faux'?'faux':'';if(ok)x.disabled=true});e.hidden=false;e.className='effet '+(ok?'rien':'grave');e.innerHTML=deux(...dit)};$('#trio').append(b);return b});
 return{PTS,TEMPS,P,SI,VITESSES,trio,essai,choix,depart,dessine,etat:()=>({mis:mis.filter(Boolean).length,actif,premier})}})();

/* ---- put the steps in order. [sentence, what to say when it comes too early], French then English ---- */
const ORDONNE=(()=>{const banque=$('#melange');if(!banque||FILM)return;
 const C=[
 [['Le NAD⁺ prend des électrons du glucose et devient du NADH.',''],['NAD⁺ takes electrons from glucose and becomes NADH.','']],
 [['Le NADH donne ses électrons au complexe I.','Le NADH doit d’abord être plein. Qui lui donne des électrons ?'],['NADH gives its electrons to complex I.','NADH must be full first. What gives it electrons?']],
 [['Les électrons descendent vers l’oxygène et perdent de l’énergie.','Par où les électrons du NADH entrent-ils dans la chaîne ?'],['The electrons go down toward oxygen and lose energy.','Where do the electrons of NADH enter the chain?']],
 [['Les complexes I, III et IV se servent de cette énergie pour pomper des H⁺.','« Cette énergie » : laquelle ? D’où vient-elle ?'],['Complexes I, III and IV use this energy to pump H⁺.','“This energy”: which one? Where does it come from?']],
 [['Les H⁺ s’accumulent d’un côté : un gradient se forme.','Pour s’accumuler d’un côté, les H⁺ doivent être poussés. Par quoi ?'],['The H⁺ build up on one side: a gradient forms.','To build up on one side, the H⁺ must be pushed. By what?']],
 [['Les H⁺ reviennent par l’ATP synthase et font tourner l’anneau.','Pourquoi les H⁺ reviendraient-ils ? Il faut d’abord qu’il y en ait beaucoup d’un côté.'],['The H⁺ return through ATP synthase and turn the ring.','Why would the H⁺ return? First, there must be many of them on one side.']],
 [['La tige tourne avec l’anneau : dans la tête, l’ADP s’unit au phosphate.','Qu’est-ce qui fait tourner l’anneau et la tige ?'],['The shaft turns with the ring: in the head, ADP joins phosphate.','What makes the ring and the shaft turn?']],
 [['L’ATP sort dans la matrice.','Pour sortir, l’ATP doit d’abord être fabriqué.'],['ATP comes out into the matrix.','To come out, ATP must be made first.']]],N=C.length;
 let place,premier,rate,cartes=[];
 const dis=(fr,en,k='')=>{const e=$('#avisO');e.className='effet '+k;e.innerHTML=deux(fr,en)};
 function essai(i){if(i<place)return;if(i!==place){rate=true;cartes.forEach((b,j)=>b.classList.toggle('faux',j===i));dis('<b>Pas encore.</b> '+C[i][0][1],'<b>Not yet.</b> '+C[i][1][1],'grave');return}
  const b=cartes[i],ici_=document.activeElement===b;b.remove();cartes.forEach(x=>x.classList.remove('faux'));$('#rangee').append(el('li','',`<b>${i+1}</b><span>${i?`<em>${bi('donc','so')}</em> `:''}${deux(C[i][0][0],C[i][1][0])}</span>`));if(!rate)premier++;rate=false;place++;
  if(place===N){const f=premier===N;dis(`<b>${f?'Bravo, sans aucune erreur !':'Bravo, tout est dans l’ordre !'}</b> ${premier} sur ${N} du premier coup. Relis la liste à voix haute avec les « donc » : chaque étape cause la suivante.`,`<b>${f?'Well done, not a single mistake!':'Well done, everything is in order!'}</b> ${premier} out of ${N} on the first try. Read the list out loud with each “so”: every step causes the next one.`,'rien')}
  else{dis('<b>Oui.</b> Et ensuite, que se passe-t-il ?','<b>Yes.</b> And then, what happens?','rien');if(ici_){const n=banque.querySelector('button');if(n)n.focus({preventScroll:true})}}}
 /* a new mix: never the first card at the top, never two cards already in order */
 function depart(){place=premier=0;rate=false;$('#rangee').innerHTML=banque.innerHTML='';cartes=C.map((c,i)=>{const b=el('button','',deux(c[0][0],c[1][0]));b.type='button';b.onclick=()=>essai(i);return b});
  let o;do{o=C.map((_,i)=>i);for(let i=N-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}}while(o[0]===0||o.some((k,i)=>i&&k===o[i-1]+1));for(const i of o)banque.append(cartes[i]);dis('Quelle phrase vient en premier ?','Which sentence comes first?')}
 $('#refaireO').onclick=depart;depart();
 return{C,essai,depart,etat:()=>({place,premier,restent:banque.children.length})}})();

/* ---- where does everything go? A flow chart of the whole respiration, drawn like a road map. The student chooses where the carbon, the hydrogen, the oxygen, the electrons and the energy end up; then each one travels along its lane ---- */
const MATIERE=(()=>{const c=$('#flux');if(!c||FILM)return;
 /* two plans of the same chart, wide or tall (phones). G: glucose, S: the five places, then the ends of the roads (where the molecules stop) and the labels (where the roads lead) */
 const PLANS=[
  {w:26,h:12.9,G:[-11.05,.75],S:[[-6.95,.75],[-2.85,.75],[1.15,.75],[6.1,.75],[10.65,.75]],mito:[-5.0,12.75,-3.7,3.1],
   haut:[[[-2.85,5.2]],[[1.15,5.2]]],co2:[-.85,5.2],o2:[6.1,5.2],arrive:[],part:[],eau:[6.1,-4.7],atp:[10.65,-4.7],nomE:[6.1,-5.8],nomA:[10.65,-5.8],chaleur:[10.65,5.2],
   tapis:k=>[[[-6.95,-2.1],[-2.85,-2.1],[1.15,-2.1]][k],[3.9,-2.1],[5.1,.1]],
   nomG:[-11.05,-.85],nomC:[-11.3,5.6],nomM:[3.65,2.05],nomT:[-.85,-2.1],nomH:[8.42,.75],deux:[[-8.75,2.0],[3.6,.75]],vagues:[0,1.05]},
  {w:12.4,h:19.8,G:[-1.35,8.5],S:[[-1.35,6.35],[-1.35,3.75],[-1.35,1.0],[-1.35,-2.15],[-1.35,-5.15]],mito:[-5.95,2.55,-6.75,5.1],
   haut:[[[4.45,3.75]],[[4.45,1.0]]],co2:[4.45,2.4],o2:[4.6,-2.15],arrive:[],part:[[.6,-3.95]],eau:[2.65,-3.95],atp:[-1.35,-8.1],nomE:[4.95,-3.95],nomA:[-1.35,-9.15],chaleur:[4.55,-6.1],
   tapis:k=>[[[-4.75,6.35],[-4.75,3.75],[-4.75,1.0]][k],[-4.75,-2.15]],
   nomG:[1.85,8.5],nomC:[4.35,6.6],nomM:[-3.8,-3.75],nomT:[-4.5,2.4],nomH:[-1.35,-3.65],deux:[[1.35,6.35],[-1.35,-.55]],vagues:[2.1,-.35]}];
 const plan=()=>D.W/D.H>1.2?PLANS[0]:PLANS[1];
 /* the roads of the thing number i: [points, number of the point where it changes into something else, and again...] */
 const routes=(i,p)=>{const[a,b,x,ch,sy]=p.S,G=p.G,o=[p.o2,...p.arrive,ch],s=[...p.part,p.eau],av=k=>[G,a,...[[],[b],[b,x]][k]];
  if(i===0)return[[[G,a,b,...p.haut[0]],2],[[G,a,b,x,...p.haut[1]],3]];
  if(i===2)return[[[...o,...s],o.length-1]];
  return[0,1,2].map(k=>{const q=[...av(k),...p.tapis(k),ch],n=av(k).length-1;return i===4?[[...q,sy,p.atp],n,q.length-1,q.length]:[[...q,...s],n,q.length-1]})};
 /* [the thing, French], [the thing, English], its colour, where it goes, [when right], [hint for each wrong answer] */
 const ATOME=['Un atome ne se change pas en énergie : il passe dans une autre molécule. ','An atom does not turn into energy: it moves to another molecule. '];
 const T=[
 [['le carbone du glucose','the carbon of glucose'],'#6c7079',0,['<b>Oui, dans le CO₂.</b> Deux des six carbones partent à l’entrée du pyruvate, et les quatre autres dans le cycle de Krebs. Tu les expires.','<b>Yes, in CO₂.</b> Two of the six carbons leave when pyruvate enters, and the other four in the Krebs cycle. You breathe them out.'],[,['L’eau, c’est H₂O : elle ne contient pas de carbone.','Water is H₂O: it contains no carbon.'],[ATOME[0]+'Laquelle contient du carbone, le CO₂ ou l’eau ?',ATOME[1]+'Which one contains carbon, CO₂ or water?']]],
 [['l’hydrogène du glucose','the hydrogen of glucose'],'#e0308c',1,['<b>Oui, dans l’eau.</b> Le NADH et le FADH₂ portent l’hydrogène jusqu’à la chaîne. Au bout, avec l’oxygène, il forme H₂O.','<b>Yes, in water.</b> NADH and FADH₂ carry the hydrogen to the chain. At the end, with oxygen, it forms H₂O.'],[['Le CO₂ ne contient pas d’hydrogène.','CO₂ contains no hydrogen.'],,[ATOME[0]+'Laquelle contient de l’hydrogène, le CO₂ ou l’eau ?',ATOME[1]+'Which one contains hydrogen, CO₂ or water?']]],
 [['l’oxygène que tu respires','the oxygen you breathe'],'#dd2a22',1,['<b>Oui, dans l’eau.</b> Au complexe IV, chaque O₂ prend quatre électrons et quatre H⁺. Il devient deux H₂O.','<b>Yes, in water.</b> At complex IV, each O₂ takes four electrons and four H⁺. It becomes two H₂O.'],[['C’est l’erreur la plus fréquente. Le CO₂ se forme avant la chaîne, et l’O₂ n’arrive qu’au bout. Que devient-il au complexe IV ?','This is the most common mistake. CO₂ forms before the chain, and O₂ arrives only at the end. What does it become at complex IV?'],,[ATOME[0]+'Que devient l’oxygène au complexe IV ?',ATOME[1]+'What does oxygen become at complex IV?']]],
 [['les électrons du glucose','the electrons of glucose'],'#eda900',1,['<b>Oui, dans l’eau.</b> Ils descendent la chaîne et perdent de l’énergie, mais ils ne disparaissent pas. L’oxygène les prend, et de l’eau se forme.','<b>Yes, in water.</b> They go down the chain and lose energy, but they do not disappear. Oxygen takes them, and water forms.'],[['Le CO₂ emporte le carbone. Les électrons riches en énergie sont gardés sur le NADH et le FADH₂. Qui les prend au bout de la chaîne ?','CO₂ carries the carbon away. The high-energy electrons are kept on NADH and FADH₂. What takes them at the end of the chain?'],,['Ils donnent leur énergie, mais ils ne vont pas dans l’ATP. Qui les prend au bout de la chaîne ?','They give their energy, but they do not go into ATP. What takes them at the end of the chain?']]],
 [['l’énergie du glucose','the energy of glucose'],'#f07c1f',2,['<b>Oui, dans l’ATP et la chaleur.</b> Environ un tiers se retrouve dans l’ATP. Le reste se disperse en chaleur, un peu à chaque étape.','<b>Yes, in ATP and heat.</b> About one third ends up in ATP. The rest spreads out as heat, a little at each step.'],[['Le CO₂ est pauvre en énergie : ses électrons sont partis sur le NADH et le FADH₂. À quoi leur énergie sert-elle ?','CO₂ is poor in energy: its electrons left on NADH and FADH₂. What is their energy used for?'],['L’eau est pauvre en énergie : quand les électrons y arrivent, ils ont déjà perdu presque toute leur énergie. Où est-elle passée ?','Water is poor in energy: when the electrons get there, they have already lost almost all their energy. Where did it go?']]]];
 const N=T.length,SORTIES=[['dans le CO₂','in CO₂'],['dans l’eau','in water'],['dans l’ATP et la chaleur','in ATP and heat']];
 let mis,rate,actif,premier,vu,heure=0,avant=0,visible=false,image=0;   // vu: what is moving (-1: nothing, N: everything)
 const choses=T.map(([n],i)=>{const b=el('button','',`<i></i>${deux(...n)}`);b.type='button';b.onclick=()=>choix(i);$('#choses').append(b);return b}),sorties=SORTIES.map((s,j)=>{const b=el('button','',deux(...s));b.type='button';b.onclick=()=>essai(j);$('#sorties').append(b);return b});
 const dis=(fr,en,k='')=>{const e=$('#avisM');e.className='effet '+k;e.innerHTML=deux(fr,en)},maj=s=>s[0].toUpperCase()+s.slice(1),bouton=(fr,en,f)=>{const b=el('button','suivre',deux(fr,en));b.type='button';b.onclick=f;$('#avisM').append(' ',b)};
 function montre(){choses.forEach((b,i)=>{b.className=(mis[i]?'bon':'')+(i===actif?' ici':'');b.setAttribute('aria-pressed',i===actif)});const n=T[actif]&&T[actif][0],fini=!n||mis[actif];
  $('#demande').innerHTML=!n?`<b>${deux('Toute la respiration','All of respiration')}</b>`:fini?`<b>${deux(maj(n[0]),maj(n[1]))}</b>`:deux(`Où ${actif===3?'finissent':'finit'} <b>${n[0]}</b> ?`,`Where ${actif===3?'do':'does'} <b>${n[1]}</b> end up?`);sorties.forEach((b,j)=>{b.disabled=fini;b.className=fini&&(!n||j===T[actif][2])?'bon':''});vue()}
 function choix(i){actif=i;vu=mis[i]?i:-1;heure=0;if(mis[i])dis(...T[i][3],'rien');else dis('Suis les routes du schéma, puis choisis ta réponse.','Follow the roads on the chart, then choose your answer.');montre()}
 function tout(){actif=vu=N;heure=0;dis('Le carbone sort dans le CO₂. L’hydrogène, les électrons et l’oxygène forment de l’eau. L’énergie passe dans l’ATP et dans la chaleur.','The carbon leaves in CO₂. The hydrogen, the electrons and the oxygen form water. The energy goes into ATP and into heat.','rien');montre()}
 function essai(j){const i=actif;if(mis[i]||!T[i])return;if(j!==T[i][2]){rate[i]=1;const[f,e]=T[i][4][j];dis('<b>Non.</b> '+f,'<b>No.</b> '+e,'grave');return}
  mis[i]=1;if(!rate[i])premier++;vu=i;heure=0;const n=mis.filter(Boolean).length,s=[1,2,3,4].map(k=>(i+k)%N).find(k=>!mis[k]);
  dis(T[i][3][0]+(n===N?`<br><b>${premier===N?'Bravo, sans aucune erreur !':'Bravo, tout est trouvé !'}</b> ${premier} sur ${N} du premier coup. Aucun atome n’a disparu, et aucun n’est devenu de l’énergie.`:''),T[i][3][1]+(n===N?`<br><b>${premier===N?'Well done, not a single mistake!':'Well done, you found everything!'}</b> ${premier} out of ${N} on the first try. No atom disappeared, and none turned into energy.`:''),'rien');montre();
  if(s!=null)bouton('Suivre '+T[s][0][0],'Follow '+T[s][0][1],()=>choix(s));else bouton('Voir tout le schéma','See the whole chart',tout)}
 /* ---- the drawing ---- */
 const dist=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]),long=Q=>{const L=[0];for(let i=1;i<Q.length;i++)L.push(L[i-1]+dist(Q[i-1],Q[i]));return L},sur=(Q,L,d)=>{let i=1;while(i<Q.length-1&&d>L[i])i++;const u=cl((d-L[i-1])/(L[i]-L[i-1]||1));return[Q[i-1][0]+(Q[i][0]-Q[i-1][0])*u,Q[i-1][1]+(Q[i][1]-Q[i-1][1])*u]};
 const VIT=3.4,PAUSE=1.1;   // units per second; seconds spent at the end of the road
 function mobiles(i,p){const R=routes(i,p),suite=i===0?[0,0,1,1,1,1]:i===2?[0,0,0]:[0,1,2,1,2],pas=i===0?.66:i===2?1.8:1.2,LR=R.map(r=>long(r[0])),duree=Math.max(...LR.map(l=>l[l.length-1]))/VIT+pas*(suite.length-1)+PAUSE+.4,t=mod(heure,duree);
  suite.forEach((r,n)=>{const[Q,a,b=99,z=99]=R[r],L=LR[r],d=(t-n*pas)*VIT,fin=L[L.length-1];if(d<0)return;const[x,y]=sur(Q,L,d),e=Math.max(0,d-fin)/VIT/PAUSE,al=Math.min(1,d*1.6)*(1-seg(e,.55,1));if(al<.01)return;const k=d<L[a]?0:d<(L[b]??1e9)?1:d<(L[z]??1e9)?2:3;
   if(i===0){if(k)co2(x,y,al,.66);else{D.shade(x,y,.42,al);D.ball('C',x,y,.42,al,'C')}}
   else if(i===2){if(!k)o2(x,y,al,.42);else{eau(x-.60,y+.08,al,.72);eau(x+.60,y-.08,al,.72)}}
   else if(i===4){if(k===3)D.atp(x-1.05,y,0,3,al,.62);else if(k===2)ion(x,y,.42,al);else if(k===1)(n===2?fadh:nadh)(x,y,.56,al,2,1);if(k<3)eclair(x+(k===1?.95:k?.36:.1),y+(k===1?.62:k?.36:0),k?.95:1.25,al)}
   else if(k===2){eau(x,y,al,.86);if(i===3)for(const s of[-1,1])elec(x+.30*s,y+.34,al,1.25)}
   else if(k===1)(n===2?fadh:nadh)(x,y,.60,al,2,1);
   else if(i===1)for(const s of[-1,1])D.ball('H',x+.36*s,y,.34,al,'H');else for(const s of[-1,1])elec(x+.28*s,y,al,1.5)});
  if(i===4)p.S.forEach((q,k)=>{for(let j=0;j<3;j++){const u=mod(heure*.36+j/3+k*.21,1);vague(q[0]+p.vagues[0]+(j-1)*.66,q[1]+p.vagues[1]+u*1.0,Math.sin(Math.PI*u),heure*1.3+j,.52)}})}
 function dessine(w,h){const p=plan(),g=D.g,tous=vu===N,trouve=i=>vu===i||tous;U=Math.min(w/p.w,h/p.h);HX=w/2;HY=h/2;hud();g.fillStyle='#e3eefb';g.fillRect(0,0,w,h);mitoPlan(...p.mito,1);
  /* the white roads, all in one stroke, then one coloured lane for each thing already found */
  const Q_=[...routes(0,p).map(r=>[...r[0],p.co2]),...routes(4,p).map(r=>[...r[0],p.nomA]),[...routes(2,p)[0][0],p.nomE]];g.lineCap=g.lineJoin='round';for(const[co,l]of[['#c9bfe3',1.10],['#fff',.98]]){g.strokeStyle=co;g.lineWidth=l*U;g.beginPath();for(const q of Q_)q.forEach((a,i)=>g[i?'lineTo':'moveTo'](D.X(a[0]),D.Y(a[1])));g.stroke()}
  T.forEach(([,co],i)=>{if(!mis[i])return;const o=(i-2)*.175,fort=vu<0||trouve(i);g.globalAlpha=fort?1:.32;g.strokeStyle=co;g.lineWidth=(fort?.15:.10)*U;g.beginPath();for(const[q]of routes(i,p))q.forEach((a,k)=>g[k?'lineTo':'moveTo'](D.X(a[0]+o),D.Y(a[1]-o)));g.stroke();g.globalAlpha=1});
  const et=(s,q,o={})=>D.pill(s,q[0],q[1],{size:.44,min:11.5,w:700,...o}),coin={size:.36,min:11,w:650,shadow:0};
  et(p===PLANS[0]?_('NADH et FADH_2','NADH and FADH_2'):'NADH,|FADH_2',p.nomT,{...coin,size:.34,bg:'rgba(255,255,255,.92)',fg:'#0c6b3d',w:750});et('H^+',p.nomH,{...coin,bg:'rgba(255,255,255,.92)',fg:'#b3126b',w:800});
  carbones(chaine(6,...p.G,.52),.52,1);if(tous)for(const i of[0,2,4])mobiles(i,p);else if(vu>=0)mobiles(vu,p);
  et('glucose',p.nomG,{bg:'rgba(255,255,255,.8)',shadow:0});et('cytoplasme',p.nomC,{...coin,bg:'rgba(255,255,255,.6)',fg:'#2f5f8a'});et(_('mitochondrie','mitochondrion'),p.nomM,{...coin,bg:'rgba(255,255,255,.6)',fg:'#96512a'});
  ['glycolyse',_('entrée du|pyruvate','entry of|pyruvate'),_('cycle|de Krebs','Krebs|cycle'),_('chaîne de|transport','transport|chain'),'ATP|synthase'].forEach((s,i)=>et(s,p.S[i],{size:.50,min:12,w:750,bg:['#e4d8ff','#ffe3c9','#ffd9b8','#ffd35c','#c6d4ff'][i]}));
  /* where the roads lead: gold when it is the answer. The ATP is counted once the energy is found */
  const but=vu>=0&&!tous?T[vu][2]:-1,bout=(s,a,k)=>et(s,a,{size:.58,min:13,w:800,bg:tous||k===but?GOLD:'#fff'});
  bout('CO_2',p.co2,0);bout(_('eau','water'),p.nomE,1);bout(mis[4]?'28 ATP':'ATP',p.nomA,2);bout(_('chaleur','heat'),p.chaleur,2);et('O_2',p.o2,{size:.58,min:13,w:800,bg:'#ffd9d4'});if(mis[4])for(const q of p.deux)et('2 ATP',q,{size:.42,min:11,w:800,bg:trouve(4)?GOLD:'#fff'});
  /* what the question is about */
  if(T[actif]&&!mis[actif]){const[x,y]=actif===2?p.o2:p.G,a=actif===2?2.5:3.7,b=actif===2?1.62:1.55;for(const[co,l]of[['#fff',.26],[GOLD,.14]]){g.strokeStyle=co;g.lineWidth=l*U;D.rr(D.X(x-a/2),D.Y(y+b/2),a*U,b*U,.5*U);g.stroke()}}}
 function vue(){ailleurs(c,dessine)}
 function tourne_(n){image=0;if(!visible||document.hidden)return;heure+=cl((n-avant)/1000,0,.1);avant=n;vue();va()}
 const va=()=>{if(!image&&visible&&!document.hidden&&vu>=0){image=requestAnimationFrame(tourne_)}};
 function depart(){mis=T.map(()=>0);rate=T.map(()=>0);premier=0;choix(0)}
 for(const b of[...choses,...sorties])b.addEventListener('click',()=>{avant=performance.now();va()});$('#avisM').addEventListener('click',()=>{avant=performance.now();va()});
 $('#refaireM').onclick=depart;depart();
 pret.then(()=>{const f=()=>{avant=performance.now();va()};if(window.IntersectionObserver)new IntersectionObserver(e=>{visible=e[e.length-1].isIntersecting;f()},{rootMargin:'60px'}).observe(c);else{visible=true;f()}document.addEventListener('visibilitychange',f);vue()});
 return{T,SORTIES,choix,essai,tout,depart,vue,avance(s){heure+=s;vue()},etat:()=>({mis:mis.filter(Boolean).length,actif,premier,vu,heure})}})();
