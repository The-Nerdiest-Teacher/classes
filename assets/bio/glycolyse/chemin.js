/* What is below the player, apart from the quiz (page.js): the pathway, the table of steps, small drawings, the activity "bloque une enzyme", the graphs, the written questions.
   Every text is [French, English]. */

/* ---- draws on another canvas than the one of the player, then gives the player its settings back ---- */
function ailleurs(c,f){const w=c.clientWidth,h=c.clientHeight;if(w<20||h<20)return;const K=['g','W','H','k','u','ox','oy'],garde=K.map(k=>D[k]),k=Math.min(2,devicePixelRatio||1)*Math.min(1,finesse),W=Math.round(w*k),H=Math.round(h*k);if(c.width!==W||c.height!==H){c.width=W;c.height=H}
 D.g=c.getContext('2d');D.W=w;D.H=h;D.k=k;D.ox=w/2;D.oy=h/2;D.g.setTransform(k,0,0,k,0,0);D.g.globalAlpha=1;D.g.clearRect(0,0,w,h);try{f(w,h)}finally{K.forEach((n,i)=>D[n]=garde[i])}}
const nomEnz=k=>[FILMS.fr.ENZ[k].n,FILMS.en.ENZ[k].n],ENZS=['hk','pgi','pfk','ald','tpi','gapdh','pgk','pgm','eno','pk'],TEINTE=i=>i<4?'#ffb79d':i<6?'#cbb5ff':'#ffd35c';

/* ---- the whole pathway: three coloured blocks, one row for each molecule, one arrow for each step ---- */
const MOLS={glucose:[['glucose'],'',6,0],g6p:[['glucose-6-phosphate'],'G6P',6,1],f6p:[['fructose-6-phosphate'],'F6P',6,1],fbp:[['fructose-1,6-bisphosphate'],'F1,6BP',6,2],
 g3p:[['glycéraldéhyde-3-phosphate','glyceraldehyde-3-phosphate'],'G3P',3,1],dhap:[['dihydroxyacétone phosphate','dihydroxyacetone phosphate'],'DHAP',3,1],bpg:[['1,3-bisphosphoglycérate','1,3-bisphosphoglycerate'],'1,3-BPG',3,2],
 pg3:[['3-phosphoglycérate','3-phosphoglycerate'],'3PG',3,1],pg2:[['2-phosphoglycérate','2-phosphoglycerate'],'2PG',3,1],pep:[['phosphoénolpyruvate','phosphoenolpyruvate'],'PEP',3,1],pyr:[['pyruvate'],'',3,0]};
/* what goes in or comes out at each step: words, colour */
const ECHANGE={1:[['−1 ATP'],'moins'],3:[['−1 ATP'],'moins'],6:[['+2 NADH'],'plusN',['entrent : 2 Pi','in: 2 Pi']],7:[['+2 ATP'],'plusA'],9:[['sortent : 2 H₂O','out: 2 H₂O'],'eau'],10:[['+2 ATP'],'plusA']};
/* where a long name may be cut at the end of a line (soft hyphens) */
const coupe=h=>h.replace(/(phospho)(?=gl)|(phosphofructo)(?=k)|(glyc[ée]r)(?=ald)|(dihydroxy)(?=ac)|(phospho)(?=[ée]nol)|([ée]nol)(?=pyr)/gi,'$&\u00ad');
(()=>{const T=$('#voies');if(!T)return;const nom=(h,c='')=>`<button type="button" class="nom ${c}" disabled>${h}</button>`,
 mol=(m,fois)=>{const[n,s,c,p]=MOLS[m];return`<div class="mol s${c}"><canvas data-m="${m}" aria-hidden="true"></canvas><div>${nom((fois?'2 × ':'')+coupe(deux(n))+(s?` <b>${s}</b>`:''))}<p><span class="cc">${c} C</span>${p?` <span class="pp">${p} P</span>`:''}</p></div></div>`},
 pas=n=>{const e=ECHANGE[n];return`<div class="pas"><button type="button" class="num" data-voir="${n}" style="--c:${TEINTE(n)}">${n}</button><div>${nom(coupe(deux(nomEnz(ENZS[n-1]))),'e')}${e?` <span class="tag ${e[1]}">${deux(e[0])}</span>${e[2]?` <span class="tag">${deux(e[2])}</span>`:''}`:''}</div></div>`},
 bloc=(c,t,s,h)=>`<div class="voie ${c}"><h3>${deux(t)} <span>${deux(s)}</span></h3>${h}</div>`;
 T.innerHTML=`<div>${bloc('investir',['Investir','Invest'],['étapes 1 à 3','steps 1 to 3'],mol('glucose')+pas(1)+mol('g6p')+pas(2)+mol('f6p')+pas(3)+mol('fbp'))}${bloc('couper',['Couper','Split'],['étapes 4 et 5','steps 4 and 5'],pas(4)+`<div class="paire">${mol('g3p')}${mol('dhap')}</div>`+pas(5)+mol('g3p',1))}</div><div>${bloc('recolter',['Récolter','Harvest'],['étapes 6 à 10, deux fois','steps 6 to 10, twice'],mol('g3p',1).replace('"mol ','"mol rappel ')+[[6,'bpg'],[7,'pg3'],[8,'pg2'],[9,'pep'],[10,'pyr']].map(([n,m])=>pas(n)+mol(m,1)).join(''))}</div>`;
 // hide the names, then show them one by one
 const b=$('#cacher'),N=[...T.querySelectorAll('.nom')],cache=v=>{T.classList.toggle('cache',v);b.setAttribute('aria-pressed',v);b.innerHTML=v?bi('Montrer les noms','Show the names'):bi('Cacher les noms','Hide the names');for(const n of N){n.disabled=!v;n.classList.remove('vu');v?n.setAttribute('aria-label','?'):n.removeAttribute('aria-label')}};
 window.cacherNoms=cache;b.onclick=()=>cache(!T.classList.contains('cache'));for(const n of N)n.onclick=()=>{n.classList.add('vu');n.disabled=true;n.removeAttribute('aria-label')}})();
/* molecules: same scale everywhere, each one in the middle of its place. The real formulas and the traced carbon are in plus.js */
function dessineMol(c,num=true){ailleurs(c,(w,h)=>{const M=MODELES[c.dataset.m](num),X=[],Y=[];for(const k in M.a){const[n,x,y]=M.a[k];X.push(x-RAYON[n],x+RAYON[n]);Y.push(y-RAYON[n],y+RAYON[n])}D.u=Math.min(w/8.15,h/4.3);dessine(M,-(Math.min(...X)+Math.max(...X))/2,-(Math.min(...Y)+Math.max(...Y))/2+.05,1)})}

/* ---- the ten steps: what happens, what it is for, per glucose ---- */
const LIGNES=[
[['Un ATP donne un phosphate au carbone 6 du glucose. Produit : glucose-6-phosphate (G6P).','An ATP gives a phosphate to carbon 6 of glucose. Product: glucose-6-phosphate (G6P).'],['Le sucre ne peut plus sortir de la cellule.','The sugar can no longer leave the cell.'],['−1 ATP']],
[['Le cycle à six côtés devient un cycle à cinq côtés. Produit : fructose-6-phosphate (F6P).','The six-sided ring becomes a five-sided ring. Product: fructose-6-phosphate (F6P).'],['Le carbone 1 a la place de recevoir un phosphate.','Carbon 1 has room to receive a phosphate.'],['']],
[['Un deuxième ATP donne un phosphate au carbone 1. Produit : fructose-1,6-bisphosphate (F1,6BP).','A second ATP gives a phosphate to carbon 1. Product: fructose-1,6-bisphosphate (F1,6BP).'],['Chaque moitié aura son phosphate. C’est aussi l’étape qui règle la vitesse.','Each half will have its phosphate. This step also sets the speed.'],['−1 ATP']],
[['La chaîne est coupée entre les carbones 3 et 4. Produits : G3P et DHAP.','The chain is cut between carbons 3 and 4. Products: G3P and DHAP.'],['Une molécule à six carbones en donne deux à trois carbones.','One molecule with six carbons gives two with three carbons.'],['']],
[['Le DHAP devient un deuxième G3P.','DHAP becomes a second G3P.'],['Les deux moitiés du glucose peuvent continuer.','Both halves of glucose can continue.'],['']],
[['Le NAD⁺ prend deux électrons et un ion H⁺. Un phosphate libre se fixe au carbone 1. Produit : 1,3-bisphosphoglycérate (1,3-BPG).','NAD⁺ takes two electrons and one H⁺ ion. A free phosphate attaches to carbon 1. Product: 1,3-bisphosphoglycerate (1,3-BPG).'],['Des électrons riches en énergie sont mis de côté dans le NADH.','Energy-rich electrons are set aside in NADH.'],['+2 NADH']],
[['Le phosphate du carbone 1 passe à un ADP. Produit : 3-phosphoglycérate (3PG).','The phosphate on carbon 1 goes to an ADP. Product: 3-phosphoglycerate (3PG).'],['Les 2 ATP investis sont remboursés.','The 2 ATP invested are paid back.'],['+2 ATP']],
[['Le phosphate passe du carbone 3 au carbone 2. Produit : 2-phosphoglycérate (2PG).','The phosphate moves from carbon 3 to carbon 2. Product: 2-phosphoglycerate (2PG).'],['À cette place, il sera bientôt plus facile à donner.','From this spot, it will soon be easier to give away.'],['']],
[['Une molécule d’eau sort, et une double liaison se forme. Produit : phosphoénolpyruvate (PEP).','A molecule of water leaves, and a double bond forms. Product: phosphoenolpyruvate (PEP).'],['Le PEP est instable, donc prêt à donner son phosphate.','PEP is unstable, so it is ready to give its phosphate.'],['']],
[['Le phosphate du PEP passe à un ADP. Produit : pyruvate.','The phosphate of PEP goes to an ADP. Product: pyruvate.'],['C’est le gain net de la glycolyse.','This is the net gain of glycolysis.'],['+2 ATP']]];
if($('#lignes'))$('#lignes').innerHTML=LIGNES.map(([q,p,b],i)=>`<tr><td><button type="button" style="--c:${TEINTE(i+1)}" data-voir="${i+1}">${i+1}</button></td><td>${deux(nomEnz(ENZS[i]))}</td><td>${deux(q)}</td><td>${deux(p)}</td><td class="${b[0][0]==='−'?'moins':/NADH/.test(b[0])?'plusN':'plusA'}">${deux(b)}</td></tr>`).join('');

/* ---- small drawings of the signs ---- */
const VIGNETTES={
 atp(){D.atp(-3.9,1.02,0,3,1,.92);D.atp(-3.9,-1.05,0,2,1,.92);D.arrow(1.0,1.02,1.75,1.02,1,INK,.10);D.arrow(1.75,-1.05,1.0,-1.05,1,INK,.10);pile_(3.0,1.02,1,'#2fb673');pile_(3.0,-1.05,.22,RED)},
 nad(){D.nad(-2.55,0,0,1,1.12);D.nadh(2.55,0,1,1.12)},
 phosphate(){const z=1.15,x=-2.6,B={o1:[-1.02,.42],o2:[.38,1.05],o3:[1.02,-.36],o4:[-.36,-1.08]};D.shade(x,0,.5*z,1);for(const k in B)D.shade(x+B[k][0]*z,B[k][1]*z,.33*z,1);for(const k in B)D.bond([x,0],[x+B[k][0]*z,B[k][1]*z],k=='o2'?2:1,1,.18*z);D.ball('P',x,0,.50*z,1,'P');for(const k in B)D.ball('O',x+B[k][0]*z,B[k][1]*z,.33*z,1,k=='o2'?'O':'O^−',{tc:'#fff',ts:.92});D.arrow(-.4,0,.75,0,1,INK,.10);D.shade(2.55,0,.95,1);D.ball('P',2.55,0,.95,1,'P')},
 numeros(){const M=MODELES.g6p(true);dessine(M,.45,-.25,1.04);D.ring(.45-1.82*1.04,-.25+1.62*1.04,.41*1.04+.13,1);D.ring(.45-3.12*1.04,-.25+1.42*1.04,.46*1.04+.13,1)}};
/* a battery seen from the side: n = how full it is */
function pile_(x,y,n,c){const g=D.g,u=D.u,r=(a,b,w,h,q)=>{D.rr(D.X(a),D.Y(b),w*u,h*u,q*u);g.fill()};g.fillStyle=INK;r(x-1.0,y+.52,2.0,1.04,.22);r(x+.96,y+.2,.2,.4,.08);g.fillStyle='#fff';r(x-.90,y+.42,1.8,.84,.14);g.fillStyle=c;r(x-.80,y+.32,1.6*n,.64,.08)}
function vignettes(){for(const c of document.querySelectorAll('canvas[data-dessin]'))ailleurs(c,(w,h)=>{D.u=Math.min(w/10.4,h/4.3);VIGNETTES[c.dataset.dessin]()});voies()}
for(const i of document.querySelectorAll('img[data-image]'))i.src=MEDIA+IMAGES[i.dataset.image];

/* ---- the activity: ten enzymes in a row, glucose goes through, the student blocks one enzyme, removes oxygen or fermentation.
   s = place of a molecule on the path: 1 to 10 are the enzymes. After step 4 there are two halves: h = 0 (G3P, goes past step 5) and h = 1 (DHAP). ---- */
const JEU=(()=>{const c=$('#atelier');if(!c||FILM)return;
 const X={bloc:0,o2:true,ferm:true},N=[0,1,2,3].map(()=>({k:0,but:0,att:0})),faits=new Set;let J=[],E=[],heure=0,entree=9,pyr=0,calme=0,vide=0,aVide=false,visible=false,image=0,avant=0,G=null;
 const libres=()=>N.filter(n=>n.but===0).length;
 /* one glucose, when things have settled: ATP spent, ATP made, NADH, pyruvates, the molecule that piles up */
 const BILANS=[[2,4,2,2,''],[0,0,0,0,'glucose'],[1,0,0,0,'g6p'],[1,0,0,0,'f6p'],[2,0,0,0,'fbp'],[2,2,1,1,'dhap'],[2,0,0,0,'g3p'],[2,0,2,0,'bpg'],[2,2,2,0,'pg3'],[2,2,2,0,'pg2'],[2,2,2,0,'pep']];
 const arretNAD=()=>vide>1.2,bilanDe=()=>BILANS[arretNAD()&&(X.bloc===0||X.bloc>4)?6:X.bloc];
 /* step 6 lets a molecule in only if an empty NAD+ is waiting for it */
 const ferme=(k,j)=>{if(k===X.bloc)return true;if(k!==6||j.passe)return false;if(libres()>J.filter(q=>q.passe&&q.s<6).length){j.passe=true;return false}return true};
 function evenement(k,j){const ev=(txt,bg,d=0)=>E.push({k,h:j.h,txt,bg,t:-d});
  if(k===1||k===3)ev('−1 ATP',RED);if(k===4){j.h=0;J.push({s:4,h:1,att:.42,q:0,vus:4,y:0})}if(k===6){const n=N.find(n=>n.but===0);if(n){n.but=1;n.att=1.5}ev('NADH',GREEN)}if(k===7||k===10)ev('+1 ATP',BLUE)}
 /* rows in the two piles (blocked enzyme, step 6 without NAD+) once every molecule on its way has arrived, with one more glucose */
 function rangees(){const b=X.bloc;let n=0,six=0;const compte=(h,s,passe)=>{if(b&&b<7){if(s<b&&!(b===5&&h===0))n+=h==null&&b===6?2:1;if(b===5&&h!==1&&s<6&&!passe)six++}else if(s<6&&!passe)six+=h==null?2:1;else if(s<b)n++};
  for(const j of J)compte(j.h,j.s,j.passe);compte(null,0);const place_=X.o2||X.ferm&&b<7?99:libres()-J.filter(q=>q.passe&&q.s<6).length+(X.ferm?pyr:0),p=Math.min(six,place_);return Math.max(b>6?n+p:n,six-p)}
 function pas(dt){heure+=dt;calme+=dt;entree+=dt;const V=1.15;
  // queues: molecules that wait before a closed enzyme, one above the other
  const file={};for(const j of J){j.rang=null;const k=Math.floor(j.s+1e-6)+1;if(k<=10&&!(k===5&&j.h===0)&&ferme(k,j)&&j.s>=k-.46&&j.s<k-.05&&j.att<=0){const f=file[k]=(file[k]||0);j.rang=f;file[k]++}}
  for(const j of J){if(j.att>0){j.att-=dt;continue}if(j.rang!=null)continue;const k=Math.floor(j.s+1e-6)+1,g=k-.45,ici=k<=10&&!(k===5&&j.h===0);
   // when an enzyme opens again, the molecules leave one after the other
   if(j.att2>0){j.att2-=dt;continue}let n=j.s+dt*V;if(ici&&ferme(k,j)&&j.s<=g&&n>=g)n=g+1e-3;if(n>=k&&k<=10){j.s=k;if(ici&&j.vus<k){j.vus=k;j.att=k===4?.42:.34;evenement(k,j)}}else j.s=n}
  for(const j of J)j.y+=((j.rang==null?0:j.rang+1)-j.y)*Math.min(1,dt*7);
  J=J.filter(j=>{if(j.s<11.1)return true;pyr=Math.min(2,pyr+1);return false});
  // NADH gives its electrons to the mitochondrion (oxygen) or to a pyruvate (fermentation), and comes back empty
  for(const n of N){n.k+=(n.but-n.k)*Math.min(1,dt*3.2);if(n.but===1){if(n.att>0)n.att-=dt;else if(X.o2)n.but=0;else if(X.ferm&&pyr>0){pyr--;n.but=0}}}
  // step 6 stops for good only when nothing can empty the NADH: no oxygen, and no pyruvate left or on its way
  const attend=J.some(j=>j.rang!=null&&Math.floor(j.s)===5&&X.bloc!==6),espoir=X.o2||X.ferm&&(pyr>0||J.some(j=>(j.s>=6||j.passe)&&!(X.bloc>6&&j.s<X.bloc)));vide=!libres()&&attend&&!espoir?vide+dt:0;if(arretNAD())aVide=true;
  if(entree>3.2&&rangees()<=(G&&G.petit?6:8)&&J.filter(j=>j.rang!=null&&j.s>5&&j.s<6).length<(X.ferm&&!X.o2&&!X.bloc?3:99)&&!J.some(j=>j.s<1.1&&j.h==null&&j.rang==null)){J.push({s:.25,h:null,att:0,q:0,vus:0,y:0});entree=0}
  for(const e of E)e.t+=dt;E=E.filter(e=>e.t<1.5)}
 /* where the enzymes are: one line on wide screens, two lines on phones */
 function plan(w,h){const petit=w<640,m=petit?w*.115:w*.075,n=petit?5:10,dx=(w-2*m)/(n-1),y=petit?[h*.195,h*.565]:[h*.415];return{petit,m,n,dx,y,w,h,P:s=>{const i=petit&&s>=5.5?1:0;return[m+(s-1-(i?5:0))*dx,y[i]]}}}
 const px=(x,y)=>[(x-D.ox)/D.u,(D.oy-y)/D.u],pied=q=>Math.min(96,q.dx*.96)*.47+(q.petit?15:20);
 const NOMS=['glucose','G6P','F6P','F1,6BP','G3P+DHAP','G3P','1,3-BPG','3PG','2PG','PEP','pyruvate'];
 /* just under the numbers */
 function noms_(w){const g=D.g,t=G.petit?12:G.dx<90?13:15;g.fillStyle='#4a4563';NOMS.forEach((n,i)=>{const deux_=G.petit&&i===5?[[G.m+4.5*G.dx,G.y[0]],[G.m-.5*G.dx,G.y[1]]]:[[G.m+(i-.5-(G.petit&&i>5?5:0))*G.dx,G.y[G.petit&&i>5?1:0]]];for(const[x,y]of deux_){const l=n.split('+'),yy=y+pied(G)+(G.petit?28:32);g.font=`650 ${t}px Libre Franklin,Arial,sans-serif`;const m=Math.max(...l.map(s=>g.measureText(s).width))/2+4,x_=cl(x,m,w-m);l.forEach((s,k)=>D.text(s,x_,yy+k*(t+2),t,650,'center'))}})}
 /* a molecule seen from far away: a string of black balls (carbons) and golden balls (phosphates) */
 function perles(x,y,s,h,al){const e=Math.floor(s+1e-6),six=h==null,L_=[];if(six){if(e>=1)L_.push('P');for(let i=0;i<6;i++)L_.push('C');if(e>=3)L_.push('P')}else{const g=h===0||e>=5;if(h===0||e>=4){if(e<8)L_.push('P')}for(let i=0;i<3;i++)L_.push('C');if(e>=6&&e<7)L_.push('P')}
  const p=.80,x0=x-(L_.length-1)*p/2;for(let i=0;i<L_.length;i++)D.shade(x0+i*p,y,.36,al);if(!six&&e>=8&&e<10){D.bond([x,y],[x,y+.78],1,al,.16);D.ball('P',x,y+.80,.42,al)}for(let i=1;i<L_.length;i++)D.bond([x0+(i-1)*p,y],[x0+i*p,y],1,al,.16);L_.forEach((n,i)=>D.ball(n,x0+i*p,y,n==='P'?.42:.37,al))}
 function dessine_(w,h){G=plan(w,h);const large=Math.min(96,G.dx*.96);D.u=large/7.6;const u=D.u,g=D.g;
  // the path
  g.strokeStyle='rgba(27,22,51,.16)';g.lineWidth=.55*u;g.lineCap='round';for(let i=0;i<G.y.length;i++){g.beginPath();g.moveTo(G.petit?0:0,G.y[i]);g.lineTo(w,G.y[i]);g.stroke()}
  // enzymes: open when they wait, closed on a molecule
  ENZS.forEach((n,i)=>{const k=i+1,[x,y]=px(...G.P(k)),pris=J.some(j=>Math.abs(j.s-k)<.02&&j.att>0&&!(k===5&&j.h===0)),mort=k===X.bloc,seche=k===6&&arretNAD();D.enzyme(n,x,y,pris?0:.8,mort||seche?.38:1,1,7.6);if(mort||seche){g.strokeStyle=RED;g.lineCap='round';g.lineWidth=.62*u;const r=1.25*u,X_=D.X(x),Y_=D.Y(y);g.beginPath();g.moveTo(X_-r,Y_-r);g.lineTo(X_+r,Y_+r);g.moveTo(X_+r,Y_-r);g.lineTo(X_-r,Y_+r);g.stroke()}});
  noms_(w);
  // molecules
  const tri=[...J].sort((a,b)=>(a.y||0)-(b.y||0)),top={};for(const j of tri){const[a,b]=G.P(j.s),[x,y0]=px(a,b),haut=j.y>.02?2.75+(j.y-1)*1.12:0,y=y0+(j.y<1?haut*j.y:haut)+(j.h==null?0:j.y>.5?0:j.h===0?.78+(j.s>4.05&&j.s<5.95?1.9*Math.sin(Math.PI*cl((j.s-4.05)/1.9)):0):-.62),al=cl((j.s-.2)/.35)*cl((11.05-j.s)/.5);
   const x_=j.rang==null?x:Math.max(x,-w/2/u+(j.h==null?2.7:1.9));perles(x_,y,j.s,j.h,al);if(j.rang!=null){const k=Math.floor(j.s)+1;top[k]=Math.max(top[k]??-99,y);top['x'+k]=x_}}
  // what piles up
  for(let k=1;k<=10;k++)if(top[k]>-99){const m=k===X.bloc?MOLS[BILANS[k][4]]:k===6&&arretNAD()?MOLS.g3p:0;if(m){const s=(m[1]||m[0][0]);D.pill(s,cl(top['x'+k],-w/2/u+2.4,w/2/u-2.4),top[k]+1.35,{size:1.1,min:12.5,w:750,bg:GOLD})}}
  for(const e of E)if(e.t>0){const[a,b]=G.P(e.k),[x,y]=px(a,b),f=e.t/1.5;D.pill(e.txt,x+(e.h===1?1.2:e.h===0?-1.2:0),y+(e.h===1?-1.6:1.9)+(e.h===1?-1:1)*1.7*f,{al:1-f*f*f,bg:e.bg,fg:'#fff',size:.98,min:11.5,w:750,shadow:0})}
  // the stock of NAD+: empty on the left, loaded on the right
  const Y=G.petit?h*.878:h*.856,bw=G.petit?w*.40:Math.min(330,w*.31),bh=G.petit?h*.17:h*.19,xg=G.petit?w*.225:w*.29,xd=G.petit?w*.775:w*.71,cadre=(x,t,co)=>{g.globalAlpha=1;g.fillStyle='rgba(255,255,255,.72)';D.rr(x-bw/2,Y-bh/2,bw,bh,14);g.fill();g.fillStyle=co;D.text(t,x,Y-bh/2-(G.petit?11:13),G.petit?12.5:15,700,'center')};
  cadre(xg,_2('NAD^+ vides','Empty NAD^+'),libres()?INK:RED);cadre(xd,_2('NADH chargés','Loaded NADH'),INK);
  const cw=G.petit?bw/2:bw/4,z=Math.min(cw*.88,bh*(G.petit?.86:1.5))/3.75/u,pl=(i,cx)=>G.petit?[cx-bw/4+(i%2)*bw/2,Y-bh/4+(i>>1)*bh/2]:[cx-bw/2+cw*(i+.5),Y];
  N.forEach((n,i)=>{const a=pl(i,xg),b=pl(i,xd),f=ez(n.k),[x,y]=px(L(a[0],b[0],f),L(a[1],b[1],f)-Math.sin(Math.PI*f)*bh*.35);n.k>.5?D.nadh(x,y,1,z,0):D.nad(x,y,0,1,z,0)});
  // the two arrows between them
  const x0=xg+bw/2+8,x1=xd-bw/2-8,fl=(a,b,y,co,al)=>{const d=Math.sign(b-a);g.globalAlpha=al;g.strokeStyle=g.fillStyle=co;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(a+2*d,y);g.lineTo(b-8*d,y);g.stroke();g.beginPath();g.moveTo(b,y);g.lineTo(b-12*d,y-7.5);g.lineTo(b-12*d,y+7.5);g.fill();g.globalAlpha=1},dy=G.petit?bh*.24:bh*.22;fl(x0,x1,Y-dy,GREEN,arretNAD()||X.bloc&&X.bloc<7?.25:1);const vide_=X.o2||X.ferm&&(pyr>0||!X.bloc||X.bloc===5);fl(x1,x0,Y+dy,X.o2?'#2a8fd8':'#e8641b',vide_?1:.18);
  if(!G.petit){g.fillStyle=INK;D.text(_2('étape 6','step 6'),(x0+x1)/2,Y-dy-15,14,650,'center');g.fillStyle=vide_?INK:RED;D.text(X.o2?_2('oxygène','oxygen'):vide_?'fermentation':_2('rien ne les vide','nothing'),(x0+x1)/2,Y+dy+17,14,650,'center');if(!vide_&&LG==='en')D.text('empties them',(x0+x1)/2,Y+dy+33,14,650,'center')}}
 const _2=(a,b)=>LG==='en'?b:a;
 /* the ten buttons, on the picture */
 const P=ENZS.map((n,i)=>{const b=el('button','',String(i+1));b.type='button';b.style.setProperty('--c',TEINTE(i+1));nommer(b,`Étape ${i+1} : ${nomEnz(n)[0]}`,`Step ${i+1}: ${nomEnz(n)[1]}`);b.onclick=()=>{X.bloc=X.bloc===i+1?0:i+1;change()};$('#postes').append(b);return b});
 function place(){const w=c.clientWidth,h=c.clientHeight;if(!w)return;const q=plan(w,h);P.forEach((b,i)=>{const[x,y]=q.P(i+1);b.style.left=x+'px';b.style.top=y+pied(q)+'px'})}
 /* counts for one glucose */
 const CO=[['ATP dépensés','ATP spent','var(--bad)',b=>b[0]?'−'+b[0]:'0'],['ATP produits','ATP made','var(--blue)',b=>b[1]?'+'+b[1]:'0'],['Gain net d’ATP','Net gain of ATP','var(--ink)',b=>{const n=b[1]-b[0];return n>0?'+'+n:n<0?'−'+-n:'0'}],['NADH','NADH','var(--good)',b=>String(b[2])],['Pyruvates','Pyruvates','var(--ink)',b=>String(b[3])]];
 const lits=CO.map(([a,b,co])=>{const d=el('div','jauge',`<span>${bi(a,b)}</span><b style="color:${co}"></b>`);$('#comptes').append(d);return d.lastChild});
 const DEFIS=[[['Fais tomber le gain net à −1 ATP.','Bring the net gain down to −1 ATP.'],['Aux étapes 2 et 3, un seul ATP est déjà dépensé, et rien n’est récolté.','At steps 2 and 3, only one ATP has been spent, and nothing has been harvested.'],()=>X.bloc===2||X.bloc===3],
  [['Arrête une seule moitié du glucose.','Stop only one half of the glucose.'],['Sans l’enzyme de l’étape 5, le DHAP reste coincé. Le G3P, lui, continue.','Without the enzyme of step 5, DHAP is stuck. G3P goes on.'],()=>X.bloc===5],
  [['Obtiens 2 NADH, mais aucun gain d’ATP.','Get 2 NADH, but no gain of ATP.'],['Les 2 ATP investis sont remboursés à l’étape 7, mais les 2 derniers ne sont pas récoltés.','The 2 ATP invested are paid back in step 7, but the last 2 are not harvested.'],()=>X.bloc>7&&!arretNAD()],
  [['Arrête la glycolyse sans bloquer d’enzyme.','Stop glycolysis without blocking any enzyme.'],['Sans oxygène ni fermentation, rien ne vide les NADH. Il n’y a plus de NAD⁺ pour l’étape 6.','Without oxygen or fermentation, nothing empties the NADH. There is no NAD⁺ left for step 6.'],()=>!X.bloc&&arretNAD()],
  [['Fais repartir la glycolyse, toujours sans oxygène.','Get glycolysis going again, still without oxygen.'],['La fermentation vide les NADH. Le NAD⁺ revient, et l’étape 6 repart.','Fermentation empties the NADH. NAD⁺ comes back, and step 6 starts again.'],()=>aVide&&!X.bloc&&!X.o2&&X.ferm&&!arretNAD()&&faits.has(3)&&calme>2]];
 const items=DEFIS.map(([q])=>{const l=el('li','',`<b>${deux(q)}</b><span></span>`);$('#defis').append(l);return l});
 function mesures(){const b=bilanDe();CO.forEach(([,,,f],i)=>{const s=f(b);if(lits[i].textContent!==s)lits[i].textContent=s});if(mesures.a!==arretNAD()){mesures.a=arretNAD();explique()}
  if(calme>1.2)DEFIS.forEach(([,r,ok],i)=>{if(!faits.has(i)&&ok()){faits.add(i);items[i].className='fait';items[i].lastChild.innerHTML=bi('Réussi !','Done!')+' '+deux(r);if(faits.size===DEFIS.length)$('#bravo').innerHTML=deux(['Bravo ! Tu sais ce qui fait avancer la glycolyse, et ce qui l’arrête.','Well done! You know what keeps glycolysis going, and what stops it.'])}})}
 const DIT={1:[['Le glucose n’est pas retenu.','Glucose is not kept in.'],['Sans son phosphate, il peut ressortir de la cellule. Rien n’est dépensé, et rien n’est gagné.','Without its phosphate, it can leave the cell again. Nothing is spent, and nothing is gained.']],
  2:[['Le glucose-6-phosphate (G6P) s’accumule.','Glucose-6-phosphate (G6P) piles up.'],['Un ATP est déjà dépensé, et aucun n’est récolté. Dans une vraie cellule, trop de G6P freine l’hexokinase : on ne gaspille pas l’ATP.','One ATP has already been spent, and none is harvested. In a real cell, too much G6P slows down hexokinase, so ATP is not wasted.']],
  3:[['Le fructose-6-phosphate (F6P) s’accumule.','Fructose-6-phosphate (F6P) piles up.'],['C’est à cette étape que l’ATP freine la glycolyse quand la cellule en a assez. Le sucre peut alors être mis en réserve, sous forme de glycogène.','This is the step where ATP slows glycolysis down when the cell has enough of it. The sugar can then be stored as glycogen.']],
  4:[['Le fructose-1,6-bisphosphate s’accumule.','Fructose-1,6-bisphosphate piles up.'],['Les 2 ATP sont dépensés, et la récolte ne commence jamais. La cellule perd 2 ATP pour chaque glucose.','The 2 ATP are spent, and the harvest never starts. The cell loses 2 ATP for each glucose.']],
  5:[['Le DHAP s’accumule, et une seule moitié continue.','DHAP piles up, and only one half goes on.'],['Le G3P donne 2 ATP. Ils remboursent les 2 ATP investis, et il ne reste aucun gain.','G3P gives 2 ATP. They pay back the 2 ATP invested, and there is no gain left.']],
  6:[['Le G3P s’accumule.','G3P piles up.'],['Il n’y a ni NADH, ni récolte. La cellule perd 2 ATP pour chaque glucose.','There is no NADH and no harvest. The cell loses 2 ATP for each glucose.']],
  7:[['Le 1,3-bisphosphoglycérate (1,3-BPG) s’accumule.','1,3-bisphosphoglycerate (1,3-BPG) piles up.'],['Les NADH sont chargés, mais aucun phosphate ne passe à l’ADP. La dette de 2 ATP n’est pas remboursée.','The NADH are loaded, but no phosphate goes to ADP. The debt of 2 ATP is not paid back.']],
  8:[['Le 3-phosphoglycérate (3PG) s’accumule.','3-phosphoglycerate (3PG) piles up.'],['Les 2 ATP investis sont remboursés, mais la cellule ne gagne rien.','The 2 ATP invested are paid back, but the cell gains nothing.']],
  9:[['Le 2-phosphoglycérate (2PG) s’accumule.','2-phosphoglycerate (2PG) piles up.'],['C’est ce que fait le fluorure dans certains tubes de prise de sang : il bloque l’énolase.','This is what fluoride does in some blood tubes: it blocks enolase.']],
  10:[['Le PEP s’accumule.','PEP piles up.'],['Sans la dernière étape, il n’y a ni gain net, ni pyruvate. Quand la pyruvate kinase fonctionne mal, les globules rouges manquent d’ATP.','Without the last step, there is no net gain and no pyruvate. When pyruvate kinase does not work well, red blood cells run short of ATP.']]};
 function explique(){const b=X.bloc,sec=arretNAD();let t,m,k='grave';
  if(sec){t=['Il n’y a plus de NAD⁺ : l’étape 6 s’arrête.','There is no NAD⁺ left: step 6 stops.'];m=X.ferm?['Tous les transporteurs sont chargés. Sans oxygène, il faudrait du pyruvate pour les vider, et l’enzyme bloquée empêche d’en produire.','All the carriers are loaded. Without oxygen, pyruvate would be needed to empty them, and the blocked enzyme keeps the cell from making any.']:['Tous les transporteurs sont chargés, et rien ne les vide. Le G3P s’accumule, et chaque glucose coûte 2 ATP sans rien rapporter.','All the carriers are loaded, and nothing empties them. G3P piles up, and each glucose costs 2 ATP without giving anything back.']}
  else if(b){[t,m]=DIT[b]}
  else if(X.o2){t=['Tout fonctionne.','Everything works.'];m=['Chaque glucose donne un gain net de 2 ATP. L’oxygène permet à la mitochondrie de vider les NADH.','Each glucose gives a net gain of 2 ATP. Oxygen lets the mitochondrion empty the NADH.'];k='rien'}
  else if(X.ferm){t=['Sans oxygène, la glycolyse continue.','Without oxygen, glycolysis keeps going.'];m=['La fermentation vide les NADH et refait du NAD⁺. Le gain reste de 2 ATP par glucose.','Fermentation empties the NADH and makes NAD⁺ again. The gain is still 2 ATP per glucose.'];k='rien'}
  else{t=['Il n’y a ni oxygène, ni fermentation.','There is no oxygen and no fermentation.'];m=['La glycolyse tourne encore. Mais surveille la réserve de NAD⁺…','Glycolysis is still running. But watch the stock of NAD⁺…']}
  const e=$('#effet');e.className='effet '+k;e.innerHTML=`<b>${deux(t)}</b> ${deux(m)}`}
 const B=[...document.querySelectorAll('[data-cond]')];
 function change(){P.forEach((b,i)=>b.setAttribute('aria-pressed',X.bloc===i+1));for(const b of B)b.setAttribute('aria-pressed',X[b.dataset.cond]);calme=0;for(const j of J)if(j.rang!=null)j.att2=.35*j.rang;explique();mesures();if(!image)vue()}
 for(const b of B)b.onclick=()=>{X[b.dataset.cond]=!X[b.dataset.cond];if(b.dataset.cond==='ferm'&&X.ferm&&(!X.bloc||X.bloc===5))pyr=4;change()};$('#normal').onclick=()=>{X.bloc=0;X.o2=X.ferm=true;change()};
 function vue(){ailleurs(c,dessine_);mesures()}
 function tourne(n){image=0;if(!visible||document.hidden)return;const dt=cl((n-avant)/1000,0,.1);avant=n;pas(dt);vue();image=requestAnimationFrame(tourne)}
 const va=()=>{if(!image&&visible&&!document.hidden){avant=performance.now();image=requestAnimationFrame(tourne)}};
 for(let i=0;i<150;i++)pas(1/30);
 pret.then(()=>{place();change();if(window.IntersectionObserver)new IntersectionObserver(e=>{visible=e[e.length-1].isIntersecting;va()},{rootMargin:'60px'}).observe(c);else{visible=true;va()}});document.addEventListener('visibilitychange',va);
 return{X,change,place,vue,avance(s){for(let i=0;i<s*30;i++)pas(1/30);vue()},etat:()=>({J:J.length,libres:libres(),pyr,N:N.map(n=>[n.but,+n.att.toFixed(2)]),nad:arretNAD(),bilan:bilanDe().slice(0,4),faits:[...faits]})}})();

/* ---- energy: the staircase, for one glucose. DG = free energy change of each reaction in a cell, in kJ per mole (source: LibreTexts, see the page).
   Steps 6 to 10 happen twice for each glucose. ---- */
const DG=[-34,-2.9,-19,-.23,2.4,-1.29,.09,.83,1.1,-23],DGG=DG.map((d,i)=>i<5?d:2*d),UNIQUE=[1,3,10];
function escalier(){const T=$('#escalier');if(!T)return;const w=T.clientWidth;if(w<50)return;const petit=w<640,h=petit?300:380,g0=petit?6:12,haut=petit?30:34,bas=petit?22:18,tw=(w-2*g0)/11,Y=v=>haut+(-v)/98.3*(h-haut-bas),N=[0];for(const d of DGG)N.push(N[N.length-1]+d);
 const X=i=>g0+i*tw,pts=N.map((v,i)=>`${X(i)},${Y(v)} ${X(i+1)},${Y(v)}`).join(' '),noms=['glucose','G6P','F6P','F1,6BP','G3P + DHAP','2 × G3P','2 × 1,3-BPG','2 × 3PG','2 × 2PG','2 × PEP','2 pyruvates'];
 let s=`<polygon points="${X(0)},${h-4} ${pts} ${X(11)},${h-4}" fill="#1f55e0" opacity=".08"/><polyline points="${pts}" fill="none" stroke="#3d4260" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
 DGG.forEach((d,i)=>{const x=X(i+1),a=Y(N[i]),b=Y(N[i+1]),g=UNIQUE.includes(i+1),r=petit?(g?12:9):(g?17:13),cy=g?(a+b)/2:Math.max(a,b)+r+(petit?7:9);if(g)s+=`<line x1="${x}" y1="${a}" x2="${x}" y2="${b-9}" stroke="#e23b2e" stroke-width="5"/><path d="M${x-9} ${b-12}h18l-9 12z" fill="#e23b2e"/>`;
  s+=`<g><title>${LG==='en'?`Step ${i+1}: ${sg(d)} kJ for each mole of glucose`:`Étape ${i+1} : ${sg(d)} kJ par mole de glucose`}</title><circle cx="${x}" cy="${cy}" r="${r+7}" fill="transparent"/><circle cx="${x}" cy="${cy}" r="${r}" fill="${g?'#e23b2e':'#fff'}" stroke="${g?'#fff':'#8f8aa3'}" stroke-width="2"/><text x="${x}" y="${cy}" text-anchor="middle" dominant-baseline="central" font-size="${petit?(g?14:11):(g?19:14)}" font-weight="750" fill="${g?'#fff':'#1b1633'}">${i+1}</text></g>`});
 if(!petit)noms.forEach((n,i)=>{s+=`<text x="${X(i)+tw/2+(i===10?7:0)}" y="${Y(N[i])-11}" text-anchor="middle" font-size="${tw<80?11.5:13.5}" font-weight="600" fill="#1b1633">${n}</text>`});else s+=`<text x="${X(0)}" y="${haut-11}" font-size="13" font-weight="650" fill="#1b1633">glucose</text><text x="${X(11)}" y="${h-6}" text-anchor="end" font-size="13" font-weight="650" fill="#1b1633">2 pyruvates</text>`;
 T.innerHTML=`<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${LG==='en'?'Staircase of free energy: big drops at steps 1, 3 and 10':'Escalier de l’énergie libre : grandes descentes aux étapes 1, 3 et 10'}">${s}</svg>`}
const sg=d=>(d>0?'+':d<0?'−':'')+(LG==='en'?String(Math.abs(d)):String(Math.abs(d)).replace('.',','));
function valeurs(){const T=$('#valeurs'),r=(t,v)=>`<tr><th scope="row">${t}</th>${v.map((d,i)=>`<td${UNIQUE.includes(i+1)?' class="moins"':''}>${d}</td>`).join('')}</tr>`;if(T)T.innerHTML=r(bi('Étape','Step'),DG.map((_,i)=>i+1))+r(bi('Pour une réaction','For one reaction'),DG.map(sg))+r(bi('Pour un glucose','For one glucose'),DGG.map(d=>sg(+d.toFixed(2))))}
/* where the energy is at the end: one bar, four parts */
if($('#parts')){const A=[[79,'#3d4260',['2 pyruvates']],[16,'#12884f',['2 NADH']],[2,'#1f55e0',['2 ATP']],[3,'#d9572b',['chaleur','heat']]];$('#parts').innerHTML=`<div class="barreau" aria-hidden="true">${A.map(([v,c])=>`<i style="flex:${v} 0 0;background:${c}">${v>10?deux([v+' %',v+'%']):''}</i>`).join('')}</div><ul>${A.map(([v,c,n])=>`<li><b style="background:${c}"></b><span>${deux(n[1]?[n[0]+' : '+v+' %',n[1]+': '+v+'%']:[n[0]+' : '+v+' %',n[0]+': '+v+'%'])}</span></li>`).join('')}</ul>`}

/* ---- four questions to answer in writing, each with a sample answer ---- */
const ECRIRE=[
[['Où sont les six carbones du glucose à la fin de la glycolyse ? Explique.','Where are the six carbons of glucose at the end of glycolysis? Explain.'],['Ils sont tous dans les deux pyruvates : trois dans chacun. À l’étape 4, la chaîne est coupée en deux, mais aucun carbone ne quitte les molécules. Aucun CO₂ ne sort pendant la glycolyse.','They are all in the two pyruvates: three in each. In step 4 the chain is cut in two, but no carbon leaves the molecules. No CO₂ comes out during glycolysis.']],
[['À l’étape 6, le G3P est oxydé. Pourtant, aucune molécule d’oxygène ne participe. Comment est-ce possible ?','In step 6, G3P is oxidized. Yet no oxygen molecule takes part. How is that possible?'],['Être oxydé, c’est perdre des électrons. Ici, c’est le NAD⁺ qui les prend. L’oxygène n’est pas la seule molécule qui peut prendre des électrons.','To be oxidized is to lose electrons. Here, NAD⁺ is the one that takes them. Oxygen is not the only molecule that can take electrons.']],
[['Un globule rouge n’a pas de mitochondries. D’où vient son ATP, et comment refait-il son NAD⁺ ?','A red blood cell has no mitochondria. Where does its ATP come from, and how does it make NAD⁺ again?'],['Tout son ATP vient de la glycolyse : 2 ATP par glucose. Le pyruvate prend les électrons du NADH et devient du lactate. Cette fermentation lactique refait du NAD⁺.','All of its ATP comes from glycolysis: 2 ATP per glucose. Pyruvate takes the electrons of NADH and becomes lactate. This lactic acid fermentation makes NAD⁺ again.']],
[['Une cellule qui fermente consomme beaucoup plus de glucose qu’une cellule qui respire. Pourquoi ?','A cell that ferments uses much more glucose than a cell that respires. Why?'],['Avec la fermentation, chaque glucose donne seulement 2 ATP, contre environ 32 avec de l’oxygène. Pour avoir autant d’ATP, il faut donc environ 16 fois plus de glucose.','With fermentation, each glucose gives only 2 ATP, compared with about 32 with oxygen. So about 16 times more glucose is needed to get the same amount of ATP.']]];
if($('#ecrire'))$('#ecrire').innerHTML=ECRIRE.map(([q,r],i)=>`<div><p><b>${i+1}. ${deux(q)}</b></p><details class="plus"><summary>${bi('Voir un exemple de réponse','See a sample answer')}</summary><p>${deux(r)}</p></details><div class="reglure"><s></s><s></s><s></s></div></div>`).join('');

/* ---- start, change of size, change of language ---- */
brancher();for(const b of document.querySelectorAll('[data-partie]'))b.onclick=()=>revoirPartie(b.dataset.partie);
function apresLangue(){escalier();valeurs();if(JEU&&!FILM)JEU.vue()}
function tout(){vignettes();escalier();if(JEU)JEU.place();peindre()}
if(!FILM){valeurs();pret.then(()=>setTimeout(tout,30));let attente=0;addEventListener('resize',()=>{clearTimeout(attente);attente=setTimeout(tout,250)})}
