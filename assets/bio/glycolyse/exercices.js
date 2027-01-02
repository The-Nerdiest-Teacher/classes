/* More things below the player: the goals, the real formulas and the traced carbon (in the pathway), putting the story in order, problems with numbers, word cards, the full text.
   Every text is [French, English]. */

/* ---- the goals, with a button to the part that explains each one ---- */
const BUTS=[
 [['dire où se passe la glycolyse, ce qui entre et ce qui sort.','say where glycolysis happens, what goes in and what comes out.'],0],
 [['raconter ses trois parties : investir, couper, récolter.','describe its three parts: invest, split, harvest.'],'plan'],
 [['suivre les six carbones du glucose jusqu’aux deux pyruvates.','follow the six carbons of glucose to the two pyruvates.'],4],
 [['expliquer le rôle du NAD⁺, et pourquoi il faut le refaire.','explain the role of NAD⁺, and why it must be made again.'],6],
 [['compter les ATP, et expliquer pourquoi le gain net est de 2.','count the ATP, and explain why the net gain is 2.'],11],
 [['comparer ce qui arrive avec de l’oxygène et sans oxygène.','compare what happens with oxygen and without oxygen.'],'nad']];
if($('#liste'))for(const[t,v]of BUTS){const l=el('li','',`<span>${deux(t)}</span>`),b=el('button','',bi('Revoir','Watch again'));b.type='button';b.onclick=()=>revoirPartie(v);l.append(b);$('#liste').append(l)}

/* ---- the real formulas. A chain of three carbons is a list of groups, from left to right: [text, number of the carbon, what is above, what is below, bond before it].
   P is the golden ball, a small number is written near each carbon. The two rings are drawn point by point (Haworth: the thick side is the closest to you) ---- */
const FORMULES={
 dhap:[['P'],['O'],['CH_2',1],['C',2,['O',2]],['CH_2',3],['OH']],
 g3p:[['P'],['O'],['CH_2',3],['CH',2,0,['OH',1]],['C',1,['O',2]],['H']],
 bpg:[['P'],['O'],['CH_2',3],['CH',2,0,['OH',1]],['C',1,['O',2]],['O'],['P']],
 pg3:[['P'],['O'],['CH_2',3],['CH',2,0,['OH',1]],['C',1,['O',2]],['O^−']],
 pg2:[['HO'],['CH_2',3],['CH',2,0,['O',1,'P']],['C',1,['O',2]],['O^−']],
 pep:[['CH_2',3],['C',2,0,['O',1,'P'],2],['C',1,['O',2]],['O^−']],
 pyr:[['CH_3',3],['C',2,['O',2]],['C',1,['O',2]],['O^−']]};
/* rings: corner = [x, y]; side groups = [corner, up or down, text, place of the letter that holds the bond: g left, d right]; the place of each number */
const SIXCOTES={o:[142,50],s:[[62,86],[90,122],[142,122],[170,86],[142,50],[90,50]],c:{1:[170,86],2:[142,122],3:[90,122],4:[62,86],5:[90,50]},g:[[1,1,'H','g'],[1,-1,'OH','g'],[2,1,'H','g'],[2,-1,'OH','g'],[3,1,'OH','g'],[3,-1,'H','g'],[4,1,'H','g'],[4,-1,'HO','d'],[5,-1,'H','g']],n:{1:[156,87],2:[130,113],3:[103,113],4:[77,87],5:[102,60],6:[90,9]}};
const CINQCOTES={o:[116,50],s:[[69,80],[90,124],[142,124],[163,80],[116,50]],c:{2:[163,80],3:[142,124],4:[90,124],5:[69,80]},g:[[2,-1,'OH','g'],[3,1,'HO','d'],[3,-1,'H','g'],[4,1,'H','g'],[4,-1,'OH','g'],[5,-1,'H','g']],n:{2:[149,84],3:[129,115],4:[103,115],5:[83,84],1:[163,13],6:[69,13]}};
const ROSE='#d6006e',GRIS='#6d6787',PLUS=7.5;let reelles=false,suivi=0;
/* where a carbon of glucose is in each molecule. After the cut, carbons 1 and 6 are number 3, carbons 2 and 5 number 2, carbons 3 and 4 number 1 (the first half keeps 4, 5, 6; DHAP has 1, 2, 3) */
const CLES={1:'b3',2:'b2',3:'b1',4:'a1',5:'a2',6:'a3'},APRES4=n=>[0,3,2,1,1,2,3][n];
const placeDe=(c,m)=>{if(!suivi)return 0;if(['glucose','g6p','f6p','fbp'].includes(m))return suivi;if(m==='dhap')return suivi<4?suivi:0;if(m==='g3p'&&c.closest('.paire'))return suivi>3?APRES4(suivi):0;return APRES4(suivi)};
function formule(c){const m=c.dataset.m;ailleurs(c,(w,h)=>{const n=placeDe(c,m),g=D.g,F=FORMULES[m],k=Math.min(w/244,h/(F?112:160)),X=x=>w/2+(x-(m==='fbp'?125+(n===1?3:n===6?-3:0):m==='f6p'&&n===6?118:122))*k,Y=y=>h/2+(y-(F?56:80))*k,P=14*k;g.lineCap='round';g.lineJoin='round';
 const large=(s,p=P)=>D.width(s,p,650),mot=(s,x,y,co=INK,p=P)=>{g.fillStyle=co;D.text(s,x,y,p,650)},lien=(x0,y0,x1,y1,o=1,e=2)=>{const l=Math.hypot(x1-x0,y1-y0),a=-(y1-y0)/l*2.6*k,b=(x1-x0)/l*2.6*k;g.strokeStyle=INK;g.lineWidth=e*k;for(const s of o>1?[-1,1]:[0]){g.beginPath();g.moveTo(x0+a*s,y0+b*s);g.lineTo(x1+a*s,y1+b*s);g.stroke()}},
  or=(x,y)=>{g.fillStyle=GOLD;g.strokeStyle='#c98a00';g.lineWidth=1.4*k;g.beginPath();g.arc(x,y,10*k,0,7);g.fill();g.stroke();g.fillStyle=INK;D.text('P',x,y,P*.95,750,'center')},
  petit=(s,x,y,vu)=>{g.fillStyle=vu?ROSE:GRIS;D.text(String(s),x,y,P*(vu?1:.8),vu?800:600,'center')},disque=(x,y)=>{g.fillStyle=ROSE;g.beginPath();g.arc(x,y,11.5*k,0,7);g.fill()};
 /* a group whose carbon is at x: the letter C turns white on a pink disc when it is the traced one */
 const groupe=(s,x,y,vu)=>{const c0=large('C'),plus=vu&&s.length>1?PLUS*k:0;if(vu){disque(x,y);mot('C',x-c0/2,y,'#fff');mot(s.slice(1),x+c0/2+plus,y)}else mot(s,x-c0/2,y);return x-c0/2+large(s)+plus};
 if(F){const E=F.map(q=>q[0]==='P'?20*k:large(q[0])+(q[1]&&q[1]===n&&q[0].length>1?PLUS*k:0)),B=(F.length>6?10:15)*k,J=3*k;let x=(w-E.reduce((a,b)=>a+b,0)-(F.length-1)*(B+2*J))/2;const y=Y(56);
  F.forEach(([s,num,haut,bas,av],i)=>{if(i){lien(x+J,y,x+J+B,y,av||1);x+=B+2*J}if(s==='P')or(x+10*k,y);else if(!num)mot(s,x,y);else{const cx=x+large('C')/2,vu=num===n;groupe(s,cx,y,vu);haut?petit(num,cx+14*k,y-16*k,vu):petit(num,cx,y+(bas?-19:19)*k,vu);
   if(haut){lien(cx,y-11*k,cx,y-25*k,haut[1]);mot(haut[0],cx-large('O')/2,y-35*k)}if(bas){lien(cx,y+11*k,cx,y+25*k,bas[1]);mot(bas[0],cx-large('O')/2,y+35*k);if(bas[2]){lien(cx+large('O')/2+J,y+35*k,cx+large('O')/2+J+13*k,y+35*k);or(cx+large('O')/2+2*J+23*k,y+35*k)}}}x+=E[i]})}
 else{const S=m==='glucose'||m==='g6p'?SIXCOTES:CINQCOTES,six=S===SIXCOTES,p6=m!=='glucose',p1=m==='fbp',s=S.s,o=large('O');
  // the ring, cut where the letter O is
  s.forEach((a,i)=>{const b=s[(i+1)%s.length],q=(u,v)=>{const l=Math.hypot(v[0]-u[0],v[1]-u[1]),e=u===S.o||u[0]===S.o[0]&&u[1]===S.o[1]?10:0;return[u[0]+(v[0]-u[0])*e/l,u[1]+(v[1]-u[1])*e/l]},a_=q(a,b),b_=q(b,a);lien(X(a_[0]),Y(a_[1]),X(b_[0]),Y(b_[1]),1,i===1?5:i===0||i===2?3.4:2)});
  mot('O',X(S.o[0])-o/2,Y(S.o[1]));
  for(const[c_,d,t_,co]of S.g){const[x,y]=S.c[c_];lien(X(x),Y(y),X(x),Y(y-d*14));mot(t_,co==='d'?X(x)-large(t_)+o/2:X(x)-large(t_[0])/2,Y(y-d*23.5))}
  // carbon 6 above carbon 5; carbon 1 above carbon 2 in the five-sided ring
  const bras=(c_,num,phos,gauche)=>{const[x,y]=S.c[c_],yy=Y(six?25:y-49),x_=X(x);lien(x_,Y(y),x_,yy+11*k);const fin=groupe(phos?'CH_2':'CH_2OH',x_,yy,num===n);if(phos){if(gauche){const l=x_-(num===n?9*k:large('C')/2);lien(l-2.5*k,yy,l-11*k,yy);mot('O',l-13.5*k-o,yy);lien(l-16*k-o,yy,l-25*k-o,yy);or(l-35*k-o,yy)}else{lien(fin+2.5*k,yy,fin+11*k,yy);mot('O',fin+13.5*k,yy);lien(fin+16*k+o,yy,fin+25*k+o,yy);or(fin+35*k+o,yy)}}};
  bras(5,6,p6,!six);if(!six)bras(2,1,p1,false);
  for(const i in S.c)if(+i===n){const[x,y]=S.c[i];disque(X(x),Y(y));g.fillStyle='#fff';D.text(String(i),X(x),Y(y),P,750,'center')}
  for(const i in S.n)if(!(+i===n&&S.c[i]))petit(i,X(S.n[i][0]),Y(S.n[i][1]),+i===n)}})}
/* plain balls: the traced one turns pink */
function boules(c){dessineMol(c);const m=c.dataset.m,n=placeDe(c,m);if(!n)return;ailleurs(c,(w,h)=>{const M=MODELES[m](true);const X=[],Y=[];for(const k in M.a){const[q,x,y]=M.a[k];X.push(x-RAYON[q],x+RAYON[q]);Y.push(y-RAYON[q],y+RAYON[q])}D.u=Math.min(w/8.15,h/4.3);const x=-(Math.min(...X)+Math.max(...X))/2,y=-(Math.min(...Y)+Math.max(...Y))/2+.05,k=CLES[n]in M.a?CLES[n]:m==='dhap'?'c'+(4-n):'c'+n,a=M.a[k];
  dessine(M,x,y,1);const g=D.g,px=D.X(x+a[1]),py=D.Y(y+a[2]),r=.5*D.u,q=g.createRadialGradient(px-r*.35,py-r*.4,r*.1,px,py,r);q.addColorStop(0,'#ff7ab8');q.addColorStop(.55,ROSE);q.addColorStop(1,'#9c0051');g.fillStyle='#fff';g.beginPath();g.arc(px,py,r+1.6,0,7);g.fill();g.fillStyle=q;g.beginPath();g.arc(px,py,r,0,7);g.fill();g.fillStyle='#fff';D.text(String(a[3]),px,py,.52*D.u,750,'center')})}
/* apres.js calls this one at the start and when the size of the page changes */
function voies(){for(const c of document.querySelectorAll('#voies canvas'))reelles?formule(c):boules(c)}
(()=>{const T=$('#voies'),B=[...document.querySelectorAll('.choixvue button')],R=$('#traceurs'),M=$('#trace');if(!T||!R)return;
 for(const b of B)b.onclick=()=>{reelles=b.value==='formules';for(const q of B)q.setAttribute('aria-pressed',q===b);T.classList.toggle('reelles',reelles);$('#legende').hidden=!reelles;voies()};
 const N=[1,2,3,4,5,6].map(n=>{const b=el('button','',String(n));b.type='button';nommer(b,`Suivre le carbone ${n}`,`Follow carbon ${n}`);b.setAttribute('aria-pressed',false);b.onclick=()=>{suivi=suivi===n?0:n;N.forEach((q,i)=>q.setAttribute('aria-pressed',suivi===i+1));dire();voies()};R.append(b);return b});
 const dire=()=>{M.hidden=!suivi;if(!suivi)return;const p=APRES4(suivi);M.innerHTML=deux([`<b>Le carbone ${suivi} du glucose devient le carbone ${p} d’un des deux pyruvates.</b> `,`<b>Carbon ${suivi} of glucose becomes carbon ${p} of one of the two pyruvates.</b> `])+deux(p===1?['Avec de l’oxygène, c’est le premier à sortir en CO₂, juste avant le cycle de Krebs. Dans la levure, il sort aussi en CO₂ : c’est lui qui fait lever le pain. Dans un muscle sans oxygène, il reste dans le lactate.','With oxygen, it is the first to leave as CO₂, just before the Krebs cycle. In yeast, it also leaves as CO₂: this is what makes bread rise. In a muscle without oxygen, it stays in lactate.']:['Avec de l’oxygène, il entre dans le cycle de Krebs, puis il finit par sortir en CO₂. Dans la levure, il reste dans l’éthanol. Dans un muscle sans oxygène, il reste dans le lactate.','With oxygen, it goes into the Krebs cycle, and in the end it leaves as CO₂. In yeast, it stays in ethanol. In a muscle without oxygen, it stays in lactate.'])}})();

/* ---- put the ten events in order ---- */
const RECIT=[
 [['Un premier ATP donne un phosphate au glucose.','A first ATP gives a phosphate to glucose.'],['Au tout début, que faut-il investir ?','At the very start, what must be invested?']],
 [['Le cycle à six côtés devient un cycle à cinq côtés.','The six-sided ring becomes a five-sided ring.'],['Le sucre a un phosphate. Avant d’en recevoir un deuxième, il change de forme.','The sugar has one phosphate. Before it receives a second one, it changes shape.']],
 [['Un deuxième ATP donne un phosphate.','A second ATP gives a phosphate.'],['Chaque moitié aura besoin de son phosphate. Il en manque un.','Each half will need its own phosphate. One is missing.']],
 [['La chaîne est coupée en deux.','The chain is cut in two.'],['Le sucre a maintenant deux phosphates : il est prêt.','The sugar now has two phosphates: it is ready.']],
 [['Le DHAP devient un deuxième G3P.','DHAP becomes a second G3P.'],['Une des deux moitiés n’a pas la bonne forme.','One of the two halves does not have the right shape.']],
 [['Le NAD⁺ prend des électrons, et un phosphate libre se fixe.','NAD⁺ takes electrons, and a free phosphate attaches.'],['La récolte commence par des électrons.','The harvest starts with electrons.']],
 [['Deux ATP sont produits : la dette est remboursée.','Two ATP are made: the debt is paid back.'],['Chaque molécule a deux phosphates. Que peut-elle en faire ?','Each molecule has two phosphates. What can it do with one?']],
 [['Le phosphate passe du carbone 3 au carbone 2.','The phosphate moves from carbon 3 to carbon 2.'],['Il reste un phosphate, mais il est mal placé.','One phosphate is left, but it is in the wrong place.']],
 [['Une molécule d’eau sort.','A molecule of water leaves.'],['Il faut encore rendre la molécule instable.','The molecule still has to be made unstable.']],
 [['Deux ATP de plus sont produits, et il reste deux pyruvates.','Two more ATP are made, and two pyruvates are left.'],['C’est la fin : quel est le gain ?','This is the end: what is the gain?']]];
(()=>{const T=$('#recit'),O=$('#ordre'),M=$('#indice');if(!T)return;let n=0,fautes=0;
 const poser=()=>{n=fautes=0;T.innerHTML=O.innerHTML='';M.className='dit';M.innerHTML='';const s=RECIT.map((_,i)=>i);do for(let i=9;i;i--){const j=Math.floor(Math.random()*(i+1));[s[i],s[j]]=[s[j],s[i]]}while(s.some((v,i)=>v===i&&i<2));
  for(const i of s){const b=el('button','',deux(RECIT[i][0]));b.type='button';b.onclick=()=>{if(i===n){const l=el('li','',`<b style="--c:${TEINTE(i+1)}">${i+1}</b><span>${deux(RECIT[i][0])}</span>`);O.append(l);const suivant=b.nextElementSibling||b.previousElementSibling;b.remove();n++;M.className='dit';M.innerHTML='';if(suivant)suivant.focus({preventScroll:true});if(n===10){M.className='dit ok';M.innerHTML=deux(fautes?[`Bravo ! Toute l’histoire est dans l’ordre, avec ${fautes} essai${fautes>1?'s':''} de trop.`,`Well done! The whole story is in order, with ${fautes} extra ${fautes>1?'tries':'try'}.`]:['Bravo ! Toute l’histoire est dans l’ordre, sans une seule erreur.','Well done! The whole story is in order, without a single mistake.']);const r=el('button','',bi('Recommencer','Start again'));r.type='button';r.onclick=poser;M.append(' ',r);r.focus({preventScroll:true})}}
    else{fautes++;M.className='dit non';M.innerHTML=deux(['Pas encore. ','Not yet. '])+deux(RECIT[n][1])}};T.append(b)}};poser()})();

/* ---- problems with random numbers. q = question, r = answer, i = clue, e = the working ---- */
const HASARD=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const PROBLEMES=[
 n=>({q:[`${n} glucoses passent par la glycolyse. Quel est le gain net d’ATP ?`,`${n} glucose molecules go through glycolysis. What is the net gain of ATP?`],r:2*n,i:['Pour un glucose : 4 ATP produits, 2 ATP dépensés.','For one glucose: 4 ATP made, 2 ATP spent.'],e:[`${n} × 2 ATP = ${2*n} ATP`]}),
 n=>({q:[`${n} glucoses passent par la glycolyse. Combien d’ATP sont produits, sans enlever les dépenses ?`,`${n} glucose molecules go through glycolysis. How many ATP are made, before the costs are taken away?`],r:4*n,i:['Pour un glucose : 2 ATP à l’étape 7 et 2 à l’étape 10.','For one glucose: 2 ATP in step 7 and 2 in step 10.'],e:[`${n} × 4 ATP = ${4*n} ATP`]}),
 n=>({q:[`${n} glucoses passent par la glycolyse. Combien de NAD⁺ faut-il ?`,`${n} glucose molecules go through glycolysis. How many NAD⁺ are needed?`],r:2*n,i:['L’étape 6 se fait deux fois pour chaque glucose.','Step 6 happens twice for each glucose.'],e:[`${n} × 2 NAD⁺ = ${2*n} NAD⁺`]}),
 n=>({q:[`${2*n} pyruvates sortent de la glycolyse. Combien de glucoses sont entrés ?`,`${2*n} pyruvates come out of glycolysis. How many glucose molecules went in?`],r:n,i:['Un glucose donne deux pyruvates.','One glucose gives two pyruvates.'],e:[`${2*n} ÷ 2 = ${n} glucoses`,`${2*n} ÷ 2 = ${n} glucose molecules`]}),
 n=>({q:[`Combien de carbones y a-t-il en tout dans ${n} pyruvates ?`,`How many carbons are there in all in ${n} pyruvates?`],r:3*n,i:['Le glucose a 6 carbones. Il donne deux pyruvates.','Glucose has 6 carbons. It gives two pyruvates.'],e:[`${n} × 3 C = ${3*n} C`]}),
 n=>({q:[`Sans oxygène, un muscle a besoin de ${2*n} ATP. Combien de glucoses doit-il utiliser ?`,`Without oxygen, a muscle needs ${2*n} ATP. How many glucose molecules must it use?`],r:n,i:['Sans oxygène, le gain net est de 2 ATP par glucose.','Without oxygen, the net gain is 2 ATP per glucose.'],e:[`${2*n} ÷ 2 = ${n} glucoses`,`${2*n} ÷ 2 = ${n} glucose molecules`]}),
 n=>({q:[`Une levure fermente ${n} glucoses. Combien de CO₂ sortent ?`,`Yeast ferments ${n} glucose molecules. How many CO₂ come out?`],r:2*n,i:['La levure retire un CO₂ à chaque pyruvate.','Yeast removes one CO₂ from each pyruvate.'],e:[`${n} × 2 CO₂ = ${2*n} CO₂`]}),
 n=>({q:[`Avec de l’oxygène, combien de CO₂ sortent quand ${n} glucoses sont utilisés jusqu’au bout ?`,`With oxygen, how many CO₂ come out when ${n} glucose molecules are fully used?`],r:6*n,i:['Chaque carbone du glucose sort dans un CO₂.','Each carbon of glucose leaves in one CO₂.'],e:[`${n} × 6 CO₂ = ${6*n} CO₂`]}),
 n=>({q:[`Avec de l’oxygène, un glucose donne environ 32 ATP. Et ${n} glucoses ?`,`With oxygen, one glucose gives about 32 ATP. What about ${n} glucose molecules?`],r:32*n,i:['Multiplie.','Multiply.'],e:[`${n} × 32 ATP = ${32*n} ATP`]}),
 n=>({q:[`${n} G3P arrivent à l’étape 6. Combien d’ATP seront produits jusqu’au pyruvate ?`,`${n} G3P reach step 6. How many ATP will be made on the way to pyruvate?`],r:2*n,i:['Pour un seul G3P : 1 ATP à l’étape 7 et 1 à l’étape 10.','For a single G3P: 1 ATP in step 7 and 1 in step 10.'],e:[`${n} × 2 ATP = ${2*n} ATP`]}),
 n=>({q:[`L’étape 10 est bloquée. ${n} glucoses entrent. Quel est le gain net d’ATP ?`,`Step 10 is blocked. ${n} glucose molecules go in. What is the net gain of ATP?`],r:0,i:['Compte pour un glucose : ce qui est dépensé, puis ce que donne l’étape 7.','Count for one glucose: what is spent, then what step 7 gives.'],e:[`${n} × (2 − 2) = 0 ATP`]})];
(()=>{const f=$('#calcul'),E=$('#enonce'),R=$('#reponse'),C=$('#corrige'),S=$('#serie');if(!f)return;let ici_=null,suite=0,essais=0,fini=false,sac=[];
 const serie=()=>{S.innerHTML=suite>1?deux([`${suite} de suite !`,`${suite} in a row!`]):''},nouveau=go=>{if(!sac.length){sac=PROBLEMES.map((_,i)=>i).sort(()=>Math.random()-.5)}const k=sac.pop();ici_=PROBLEMES[k](k===8?HASARD(2,5):HASARD(3,12));essais=0;fini=false;E.innerHTML='<b>'+deux(ici_.q)+'</b>';R.value='';C.innerHTML='';C.className='dit';$('#autre').classList.remove('fort');if(go)R.focus({preventScroll:true})};
 f.onsubmit=e=>{e.preventDefault();if(fini){nouveau(true);return}const v=R.value.trim().replace(/\s/g,'').replace('−','-');if(!v)return;
  if(+v===ici_.r){fini=true;if(!essais)suite++;else suite=0;serie();C.className='dit ok';C.innerHTML=deux(['Exact ! ','Correct! '])+deux(ici_.e);$('#autre').classList.add('fort')}
  else{essais++;suite=0;serie();C.className='dit non';if(essais<3)C.innerHTML=deux(['Pas encore. ','Not yet. '])+deux(ici_.i);else{fini=true;C.innerHTML=deux(['Voici le calcul : ','Here is the working: '])+deux(ici_.e);$('#autre').classList.add('fort')}R.select()}};
 $('#autre').onclick=()=>nouveau(true);nouveau(false)})();

/* ---- the words: [word, definition] ---- */
const MOTS=[
 [['glycolyse','glycolysis'],['Les dix étapes qui transforment un glucose en deux pyruvates, dans le cytoplasme.','The ten steps that turn one glucose into two pyruvates, in the cytoplasm.']],
 [['cytoplasme','cytoplasm'],['Tout ce qui se trouve entre la membrane de la cellule et son noyau. La glycolyse s’y déroule.','Everything between the membrane of the cell and its nucleus. Glycolysis happens there.']],
 [['mitochondrie','mitochondrion'],['La partie de la cellule où l’oxygène sert à produire beaucoup d’ATP.','The part of the cell where oxygen is used to make a lot of ATP.']],
 [['enzyme','enzyme'],['Une protéine qui accélère une réaction, sans être usée par elle.','A protein that speeds up a reaction without being used up by it.']],
 [['substrat','substrate'],['La molécule sur laquelle une enzyme travaille.','The molecule that an enzyme works on.']],
 [['ATP','ATP'],['La molécule qui fournit de l’énergie aux travaux de la cellule. Elle porte trois phosphates.','The molecule that provides energy for the work of the cell. It carries three phosphates.']],
 [['ADP','ADP'],['Ce que devient l’ATP quand il donne un phosphate. Il lui en reste deux.','What ATP becomes when it gives away a phosphate. It has two left.']],
 [['phosphorylation','phosphorylation'],['L’ajout d’un phosphate à une molécule.','Adding a phosphate to a molecule.']],
 [['phosphorylation au niveau du substrat','substrate-level phosphorylation'],['Un substrat donne directement son phosphate à un ADP, qui devient de l’ATP.','A substrate gives its phosphate directly to an ADP, which becomes ATP.']],
 [['kinase','kinase'],['Une enzyme qui fait passer un phosphate entre l’ATP et une autre molécule.','An enzyme that passes a phosphate between ATP and another molecule.']],
 [['isomères','isomers'],['Des molécules qui ont les mêmes atomes, mais attachés autrement.','Molecules that have the same atoms, attached in a different way.']],
 [['transporteur d’électrons','electron carrier'],['Une molécule qui prend des électrons à un endroit et les donne ailleurs. Exemple : le NAD⁺.','A molecule that takes electrons in one place and gives them away in another. Example: NAD⁺.']],
 [['NADH','NADH'],['Le NAD⁺ une fois chargé de deux électrons et d’un ion H⁺.','NAD⁺ once it is loaded with two electrons and one H⁺ ion.']],
 [['oxydation','oxidation'],['La perte d’électrons.','The loss of electrons.']],
 [['réduction','reduction'],['Le gain d’électrons.','The gain of electrons.']],
 [['gain net','net gain'],['Ce qui reste quand on enlève les dépenses : 4 − 2 = 2 ATP par glucose.','What is left once the costs are taken away: 4 − 2 = 2 ATP per glucose.']],
 [['rétro-inhibition','feedback inhibition'],['Le produit final d’un chemin freine une enzyme du début.','The end product of a pathway slows down an enzyme near its start.']],
 [['pyruvate','pyruvate'],['La molécule à trois carbones que donne la glycolyse.','The three-carbon molecule that glycolysis gives.']],
 [['respiration cellulaire aérobie','aerobic cellular respiration'],['Tout le chemin qui transforme le glucose et l’oxygène en CO₂, en eau et en ATP.','The whole pathway that turns glucose and oxygen into CO₂, water and ATP.']],
 [['fermentation','fermentation'],['Ce qui suit la glycolyse quand l’oxygène ne sert pas. Elle refait du NAD⁺.','What follows glycolysis when oxygen is not used. It makes NAD⁺ again.']],
 [['lactate','lactate'],['La molécule à trois carbones que donne la fermentation lactique.','The three-carbon molecule that lactic acid fermentation gives.']],
 [['éthanol','ethanol'],['L’alcool à deux carbones que produit la levure.','The two-carbon alcohol that yeast makes.']]];
if($('#lexique'))$('#lexique').innerHTML=MOTS.map(([m,d])=>`<tr><th scope="row"><b lang="fr">${signe(m[0])}</b>${m[0]===m[1]?'':`<b lang="en">${signe(m[1])}</b>`}</th><td>${deux(d)}</td></tr>`).join('');
(()=>{const C=$('#fiche'),A=$('#su'),R=$('#revoir1'),P=$('#pile');if(!C)return;let pile=[],dos=false,aRevoir=0;
 const depart=()=>{pile=MOTS.map((_,i)=>i);for(let i=pile.length-1;i;i--){const j=Math.floor(Math.random()*(i+1));[pile[i],pile[j]]=[pile[j],pile[i]]}aRevoir=0;dos=false;montrer()},
 montrer=()=>{A.disabled=R.disabled=!dos;C.classList.toggle('dos',dos);if(!pile.length){C.innerHTML=`<b>${bi('Bravo, tu as vu tous les mots !','Well done, you have seen all the words!')}</b><small>${bi('Touche la carte pour recommencer.','Tap the card to start again.')}</small>`;P.innerHTML='';return}
  const[m,d]=MOTS[pile[0]];C.innerHTML=dos?`<b class="mini">${deux(m)}${m[0]===m[1]?'':`<i>${bi('en anglais : ','in French: ')}${bi(signe(m[1]),signe(m[0]))}</i>`}</b><span>${deux(d)}</span>`:`<b>${deux(m)}</b><small>${bi('Touche la carte pour la retourner.','Tap the card to turn it over.')}</small>`;const n=pile.length;P.innerHTML=deux([`${n} carte${n>1?'s':''}`,`${n} card${n>1?'s':''}`])};
 C.onclick=()=>{if(!pile.length)return depart();dos=!dos;montrer()};A.onclick=()=>{pile.shift();dos=false;montrer();C.focus({preventScroll:true})};R.onclick=()=>{pile.push(pile.shift());dos=false;montrer();C.focus({preventScroll:true})};depart()})();

/* ---- the full text, in two columns. A sentence can be heard in its own language, without going back to the player ---- */
(()=>{const T=$('#script');if(!T||FILM)return;const LECT={};let actuel=null,fin=0,bouton=null;
 const stop=()=>{if(actuel)actuel.pause();if(bouton)bouton.classList.remove('parle');bouton=null},net=(s,l)=>signe((l==='en'?s:typo(s)).replace(/\[(\w):([^\]]*)\]/g,'$2'));
 const dire=(l,b,e)=>{if(bouton===e){stop();return}stop();if(joue)arret();if(!SONS[l])return;if(!LECT[l]){const a=LECT[l]=new Audio((SONS[l][0]=='/'?'':MEDIA)+SONS[l]);a.addEventListener('timeupdate',()=>{if(a===actuel&&a.currentTime>=fin)stop()})}
  const a=actuel=LECT[l];fin=b.off+.12;bouton=e;e.classList.add('parle');const va=()=>{a.currentTime=Math.max(0,b.on-.06);a.play().catch(stop)};if(a.readyState>=1)va();else a.addEventListener('loadedmetadata',va,{once:true})};
 // the sentences are written only when the student opens the text
 const D_=T.closest('details'),ecrire=()=>{if(T.firstChild)return;for(const id of ORDRE){const F=FILMS.fr.SC[id],E=FILMS.en.SC[id],h=el('h3','',`<span lang="fr">${numero(id)?`<b style="--c:${TEINTE(id)}">${id}</b>`:''}${signe(F.titre)}</span><span lang="en">${signe(E.titre)}</span>`);T.append(h);
   F.beats.forEach((b,i)=>{const r=el('div','ligne');for(const[l,q]of[['fr',b],['en',E.beats[i]]]){const k=el('button','',net(q.txt,l));k.type='button';k.lang=l;k.onclick=()=>dire(l,q,k);r.append(k)}T.append(r)})}};
 D_.addEventListener('toggle',()=>{if(D_.open)ecrire();else stop()});window.toutLeTexte=ecrire;window.avantLecture=stop})();
