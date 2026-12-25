/* Under the player, after apres.js: practice with numbers, vocabulary with hidden columns, the full text, the sheets to print.
   deux('en français','in English') writes both languages; a sheet is made in the language of the page at the moment it is printed. */

/* a picture made with the drawing tools, off the page: the address of an image, w x h with k pixels for one */
function cliche(w,h,k,f,type='image/png'){const c=document.createElement('canvas'),garde=[D.g,D.W,D.H,D.k,vert];c.width=Math.round(w*k);c.height=Math.round(h*k);D.g=c.getContext('2d');D.W=w;D.H=h;D.k=k;vert=false;D.g.setTransform(k,0,0,k,0,0);
 if(type!=='image/png'){D.g.fillStyle='#fff';D.g.fillRect(0,0,w,h)}f(w,h);[D.g,D.W,D.H,D.k,vert]=garde;peindre();return c.toDataURL(type,.92)}

/* ---- do the count. n NADH and m FADH2 arrive at the chain: electrons, H+, ATP, O2. The first series is one glucose, then the numbers are drawn at random.
   n + m is always even, so that every answer is a whole number ---- */
const CALCUL=(()=>{const liste=$('#calculs');if(!liste||FILM)return;
 let n=10,m=2,series=0,vues=[],justes=[],images=null;
 /* [question, answer, calculation, hint, traps: [wrong answer, what to say]] */
 const Q=[
 [['Combien d’électrons donnent-ils à la chaîne ?','How many electrons do they give to the chain?'],()=>2*(n+m),()=>`(${n} + ${m}) × 2 = ${2*(n+m)}`,['Chaque transporteur plein porte deux électrons.','Each full carrier holds two electrons.'],
  ()=>[[n+m,'C’est le nombre de transporteurs. Chacun porte deux électrons.','This is the number of carriers. Each one holds two electrons.']]],
 [['Combien de H⁺ sont pompés ?','How many H⁺ are pumped?'],()=>10*n+6*m,()=>`${n} × 10 + ${m} × 6 = ${10*n+6*m}`,['Un NADH fait pomper 10 H⁺, et un FADH₂ en fait pomper 6.','One NADH causes 10 H⁺ to be pumped, and one FADH₂ causes 6.'],
  ()=>[[10*(n+m),'Attention aux FADH₂ : leurs électrons évitent le complexe I. Compte 6 H⁺ pour chacun.','Watch out for FADH₂: its electrons skip complex I. Count 6 H⁺ for each one.'],[6*(n+m),'C’est 6 H⁺ pour un FADH₂, mais 10 H⁺ pour un NADH.','It is 6 H⁺ for one FADH₂, but 10 H⁺ for one NADH.'],[6*n+10*m,'Tu as inversé les deux. C’est 10 H⁺ pour un NADH, et 6 H⁺ pour un FADH₂.','You swapped the two. It is 10 H⁺ for one NADH, and 6 H⁺ for one FADH₂.']]],
 [['Avec 4 H⁺ pour un ATP, combien d’ATP l’ATP synthase fabrique-t-elle ?','With 4 H⁺ for one ATP, how many ATP does ATP synthase make?'],()=>(10*n+6*m)/4,()=>`${10*n+6*m} ÷ 4 = ${(10*n+6*m)/4}`,['Divise le nombre de H⁺ par 4.','Divide the number of H⁺ by 4.'],
  ()=>[[3*n+2*m,'C’est le compte des anciens manuels : 3 ATP par NADH et 2 par FADH₂. Ici, divise le nombre de H⁺ par 4.','This is the count of older textbooks: 3 ATP per NADH and 2 per FADH₂. Here, divide the number of H⁺ by 4.'],[2.5*(n+m),'Tu as compté 2,5 ATP pour chaque FADH₂, mais il en donne seulement 1,5. Divise le nombre de H⁺ par 4.','You counted 2.5 ATP for each FADH₂, but it gives only 1.5. Divide the number of H⁺ by 4.'],[(10*n+6*m)/4+4,'Tu as ajouté les 4 ATP de la glycolyse et du cycle de Krebs. Ici, compte seulement ceux de l’ATP synthase.','You added the 4 ATP from glycolysis and the Krebs cycle. Here, count only those from ATP synthase.']]],
 [['Au bout de la chaîne, combien d’O₂ prennent ces électrons ?','At the end of the chain, how many O₂ take these electrons?'],()=>(n+m)/2,()=>`${2*(n+m)} ÷ 4 = ${(n+m)/2}`,['Un O₂ prend quatre électrons. Divise le nombre d’électrons par 4.','One O₂ takes four electrons. Divide the number of electrons by 4.'],
  ()=>[[n+m,'Un O₂ prend quatre électrons, pas deux.','One O₂ takes four electrons, not two.'],[2*(n+m),'C’est le nombre d’électrons. Un O₂ en prend quatre.','This is the number of electrons. One O₂ takes four of them.']]]];
 const lire_=s=>{s=String(s).replace(/[\s\u00a0\u202f]/g,'').replace(',','.');return/^\d+(\.\d+)?$/.test(s)?+s:null};
 const L=Q.map(([q],i)=>{const l=el('li','',`<p class="q">${deux(...q)}</p>`),d=el('div','saisie'),x=el('input'),v=el('button','',bi('Vérifier','Check')),a=el('button','clair',bi('Voir le calcul','See the calculation')),r=el('p','retour');
  x.type='text';x.inputMode='decimal';x.autocomplete='off';x.maxLength=8;nommer(x,`Réponse ${i+1}`,`Answer ${i+1}`,['aria-label']);v.type=a.type='button';r.setAttribute('role','status');
  d.append(x,v,a);l.append(d,r);liste.append(l);const o={l,x,v,a,r};v.onclick=()=>essai(i);a.onclick=()=>montre(i);x.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();essai(i)}};return o});
 const dit=(i,fr,en,c)=>{L[i].r.className='retour '+c;L[i].r.innerHTML=deux(fr,en)};
 const ferme=(i,c)=>{L[i].l.className=c;L[i].x.disabled=L[i].v.disabled=true;L[i].x.value=Q[i][1]();L[i].a.hidden=true;const k=[0,1,2,3].find(k=>!justes[k]&&!vues[k]);if(k==null)fin();else if(document.activeElement===document.body||document.activeElement===L[i].x||document.activeElement===L[i].v)L[k].x.focus({preventScroll:true})};
 function essai(i){const x=lire_(L[i].x.value),bon=Q[i][1]();if(x==null){dit(i,'Écris un nombre.','Write a number.','non');return}
  if(x===bon){justes[i]=true;dit(i,`Oui ! ${Q[i][2]()}`,`Yes! ${Q[i][2]()}`,'oui');ferme(i,'bon');return}
  L[i].faux=(L[i].faux||0)+1;const p=Q[i][4]().find(p=>p[0]===x);dit(i,p?p[1]:`Pas tout à fait. ${Q[i][3][0]}`,p?p[2]:`Not quite. ${Q[i][3][1]}`,'non');L[i].a.hidden=false;L[i].x.select()}
 function montre(i){vues[i]=true;dit(i,`${Q[i][3][0]} ${Q[i][2]()}`,`${Q[i][3][1]} ${Q[i][2]()}`,'vu');ferme(i,'vu')}
 function fin(){const tout=!vues.some(Boolean),v=$('#verdict'),g=n===10&&m===2;if(tout)series++;v.hidden=false;v.className='effet '+(tout?'rien':'');
  const f=(tout?`<b>Bravo, quatre bonnes réponses !</b> ${series>1?`Séries réussies : ${series}. `:''}`:'<b>Série terminée.</b> ')+(g?'Ce sont les nombres d’un glucose : 28 ATP grâce à la chaîne, et 6 O₂, comme dans l’équation de la respiration. ':'')+(tout?'Essaie avec de nouveaux nombres.':'Essaie maintenant sans regarder le calcul, avec de nouveaux nombres.'),
   e=(tout?`<b>Well done, four right answers!</b> ${series>1?`Series completed: ${series}. `:''}`:'<b>Series finished.</b> ')+(g?'These are the numbers for one glucose: 28 ATP thanks to the chain, and 6 O₂, as in the equation of respiration. ':'')+(tout?'Try with new numbers.':'Now try without looking at the calculation, with new numbers.');v.innerHTML=deux(f,e)}
 function pose(a,b){n=a;m=b;vues=[];justes=[];$('#verdict').hidden=true;for(const o of L){o.l.className='';o.x.value='';o.x.disabled=o.v.disabled=false;o.a.hidden=true;o.r.className='retour';o.r.innerHTML='';o.faux=0}
  $('#enonce').innerHTML=n===10&&m===2?deux('Un glucose remplit <b>10 NADH</b> et <b>2 FADH₂</b>.','One glucose fills <b>10 NADH</b> and <b>2 FADH₂</b>.'):deux(`<b>${n} NADH</b> et <b>${m} FADH₂</b> arrivent à la chaîne.`,`<b>${n} NADH</b> and <b>${m} FADH₂</b> arrive at the chain.`);jetons()}
 function jetons(){if(images)$('#jetons').innerHTML=`<img src="${images[0]}" alt="">`.repeat(n)+`<img src="${images[1]}" alt="">`.repeat(m)}
 function hasard(){let a,b;do{a=2+Math.floor(Math.random()*10);b=1+Math.floor(Math.random()*5)}while((a+b)%2||a===b||(a===10&&b===2)||(a===n&&b===m));pose(a,b)}
 $('#nouveau').onclick=()=>{hasard();voir($('#calcul'),{block:'nearest'});L[0].x.focus({preventScroll:true})};
 pose(10,2);pret.then(()=>{const c=f=>cliche(96,46,2,(w,h)=>{U=w/4.7;HX=w/2;HY=h/2;hud();f(0,.02,1,1)});images=[c(nadh),c(fadh)];jetons()});
 return{pose,essai,montre,hasard,L,Q,etat:()=>({n,m,series,justes:justes.filter(Boolean).length,vues:vues.filter(Boolean).length})}})();

/* ---- the vocabulary: hide a column, touch a box to see it again ---- */
{const T=$('.lexique'),B=[...document.querySelectorAll('#caches button')],COL={mot:0,autre:1,sens:2};
 const voile=v=>{T.dataset.cache=v;for(const b of B)b.setAttribute('aria-pressed',b.value===v);for(const r of T.tBodies[0].rows)[...r.cells].forEach((c,i)=>{c.classList.remove('vu');const k=v!==''&&COL[v]===i;c.classList.toggle('voile',k);if(k){c.tabIndex=0;c.setAttribute('role','button')}else{c.removeAttribute('tabindex');c.removeAttribute('role')}})};
 const leve=e=>{const c=e.target.closest('.voile');if(c)c.classList.toggle('vu')};for(const b of B)b.onclick=()=>voile(b.value);T.tBodies[0].addEventListener('click',leve);T.tBodies[0].addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest('.voile')){e.preventDefault();e.stopPropagation();leve(e)}})}

/* ---- the full text, both languages side by side ---- */
const texteDe=(s,l)=>signe((l==='en'?colle(s):typo(s)).replace(/\[\w:([^\]]*)\]/g,'<b>$1</b>'));
if(!FILM)TEXTES.fr.forEach((s,i)=>{const e=TEXTES.en[i],n=typeof s.id==='number'&&s.id>0&&s.id<FIN,t_=(x,l)=>(n?(l==='en'?'Step ':'Étape ')+s.id+'. ':'')+x.titre;
 $('#recit').append(el('h3','',deux(t_(s,'fr'),t_(e,'en'))));s.beats.forEach((b,j)=>$('#recit').append(el('div','paire',`<p class="tf" lang="fr">${texteDe(b.txt,'fr')}</p><p class="te" lang="en">${texteDe(e.beats[j].txt,'en')}</p>`)))});
