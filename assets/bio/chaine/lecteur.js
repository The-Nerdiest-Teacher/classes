/* The player: clock, voice, captions, map, questions, languages. IMAGES and SONS are filled in by build.py. */
const $=s=>document.querySelector(s),el=(n,c,h)=>{const e=document.createElement(n);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const signe=s=>s.replace(/¹⁸/g,'<sup>18</sup>').replace(/⁺/g,'<sup>+</sup>').replace(/₂/g,'<sub>2</sub>');
const FILM=/^#film/.test(location.hash),ORDRE=TEXTES.fr.map(s=>s.id),riche=s=>signe((LG==='en'?colle(s):typo(s)).replace(/\[(\w):([^\]]*)\]/g,'<span class="$1">$2</span>').replace(/^(Pourquoi\?|À retenir\u00a0:|Why\?|Remember:)/,'<span class="q">$1</span>'));
/* one film for each language: same pictures, other words, other moments. at, draw, SC... always belong to the language of the page */
const FILMS={fr:creerFilm(TEXTES.fr,'fr'),en:creerFilm(TEXTES.en,'en')};let TEXTE,SC,TOTAL,at,draw;const prendreFilm=()=>{({TEXTE,SC,TOTAL,at,draw}=FILMS[LG])};prendreFilm();
if(FILM)document.documentElement.classList.add('film');

/* a long caption is cut at the end of a sentence, so that each line makes sense */
const nu=s=>s.replace(/\[\w:([^\]]*)\]/g,'$1'),lignes=s=>{const n=nu(s).length;if(n<66)return s;let b=-1,e=.24;for(let i=1;i<s.length;i++){const c=s[i-1];if(s[i]!==' '||!'.?!:,'.includes(c))continue;const q=Math.abs(nu(s.slice(0,i)).length/n-.5)+(c===','?.17:c===':'?.12:0);if(q<e){e=q;b=i}}return b<0||Math.max(nu(s.slice(0,b)).length,nu(s.slice(b+1)).length)>84?s:s.slice(0,b)+' <br>'+s.slice(b+1)};
/* ---- words of the questions ---- [question, choices, index of the right one, said when right, said for each wrong choice]. The English is in en.js, in the same order */
const QUESTIONS={
signes:['Que porte un NADH ?',['de l’oxygène','deux électrons riches en énergie','un ATP'],1,'Oui ! Quand il les donne, il redevient du NAD⁺.',['Pas tout à fait. L’oxygène attend au bout de la chaîne. Que perd le NADH quand il redevient du NAD⁺ ?','','Pas tout à fait. Il aidera à fabriquer de l’ATP, mais il n’en porte pas. Que perd-il quand il redevient du NAD⁺ ?']],
avant:['Où sont les électrons du glucose, juste avant la chaîne ?',['dans le CO₂','sur les NADH et les FADH₂','dans l’eau'],1,'Oui ! Pour un glucose, 10 NADH et 2 FADH₂ les portent jusqu’à la chaîne.',['Pas tout à fait. Le CO₂ emporte le carbone. Les électrons, eux, ont été gardés. Qui les porte ?','','Pas tout à fait. L’eau se formera plus tard, au bout de la chaîne. Qui porte les électrons jusque-là ?']],
1:['Pourquoi le NAD⁺ doit-il repartir ?',['pour sortir de la cellule','pour devenir de l’ATP','pour reprendre des électrons'],2,'Oui ! Sans NAD⁺, la glycolyse et le cycle de Krebs s’arrêteraient.',['Pas tout à fait. Il reste dans la mitochondrie. Il a donné ses électrons : que peut-il recommencer ?','Pas tout à fait. Le NAD⁺ et l’ATP sont deux molécules différentes. Il est vide : que peut-il recommencer ?','']],
2:['Que perdent les électrons à chaque marche ?',['de l’énergie','leur charge','de l’oxygène'],0,'Oui ! À l’étape 5, tu verras à quoi elle sert.',['','Pas tout à fait. Un électron garde toujours sa charge négative. Et la balle, que perd-elle en descendant ?','Pas tout à fait. Un électron ne contient pas d’oxygène. Et la balle, que perd-elle en descendant ?']],
3:['Quel est le rôle de l’oxygène ?',['il donne les électrons au début','il prend les électrons à la fin','il porte les électrons entre les complexes'],1,'Oui ! Il est l’accepteur final, et il devient de l’eau.',['Pas tout à fait. Au début, c’est le NADH qui donne les électrons. Où est l’oxygène sur l’image ?','','Pas tout à fait. Cela, c’est le travail de l’ubiquinone et du cytochrome c. Où est l’oxygène sur l’image ?']],
4:['Quel complexe les électrons du FADH₂ évitent-ils ?',['le complexe III','le complexe IV','le complexe I'],2,'Oui ! Ils entrent par le complexe II, une marche plus bas.',['Pas tout à fait. L’ubiquinone les donne au complexe III, comme ceux du NADH. Par où sont-ils entrés ?','Pas tout à fait. C’est au complexe IV qu’ils rejoignent l’oxygène. Par où sont-ils entrés ?','']],
5:['Pourquoi un FADH₂ fait-il pomper moins de H⁺ ?',['ses électrons ne passent pas par le complexe I','il porte un seul électron','il n’a pas besoin d’oxygène'],0,'Oui ! Le complexe II ne pompe rien. Il manque donc les 4 H⁺ du complexe I.',['','Pas tout à fait. Il en porte deux, comme le NADH. Regarde les nombres au-dessus des complexes.','Pas tout à fait. Ses électrons finissent aussi sur l’oxygène. Regarde les nombres au-dessus des complexes.']],
6:['Où y a-t-il le plus de H⁺ ?',['dans la matrice','dans l’espace intermembranaire','autant des deux côtés'],1,'Oui ! Cet espace est donc plus acide et plus positif.',['Pas tout à fait. Les pompes prennent les H⁺ dans la matrice. Où les poussent-elles ?','','Pas tout à fait. Les pompes poussent toujours dans le même sens. De quel côté les H⁺ s’accumulent-ils ?']],
7:['Par où les H⁺ reviennent-ils dans la matrice ?',['à travers les lipides','par le complexe IV','par l’ATP synthase'],2,'Oui ! En passant, ils font tourner l’anneau.',['Pas tout à fait. Les lipides sont gras : une charge ne passe pas. Quelle est la seule porte ?','Pas tout à fait. Le complexe IV pousse les H⁺ dans l’autre sens. Quelle est la seule porte ?','']],
8:['Qu’est-ce qui fait tourner l’ATP synthase ?',['le passage des H⁺','le passage des électrons','la chaleur'],0,'Oui ! À chaque tour, 8 H⁺ passent et 3 ATP sortent.',['','Pas tout à fait. Les électrons passent dans la chaîne, pas ici. Qui s’installe sur l’anneau ?','Pas tout à fait. La chaleur se disperse, elle ne pousse rien. Qui s’installe sur l’anneau ?']],
9:['Combien d’ATP donne un NADH, environ ?',['1,5','2,5','10'],1,'Oui ! 10 H⁺ divisés par 4 : 2,5 ATP.',['Pas tout à fait. 1,5, c’est pour un FADH₂, qui fait pomper 6 H⁺. Un NADH en fait pomper 10. Divise par 4.','','Pas tout à fait. 10, c’est le nombre de H⁺ pompés. Et il faut environ 4 H⁺ pour un ATP.']],
sans:['À quoi sert la fermentation ?',['à fabriquer beaucoup d’ATP','à vider le NADH, pour que la glycolyse continue','à remplacer l’oxygène dans la chaîne'],1,'Oui ! Elle redonne du NAD⁺, et la glycolyse peut continuer à donner 2 ATP par glucose.',['Pas tout à fait. La fermentation n’ajoute pas d’ATP. Que redonne-t-elle à la glycolyse ?','','Pas tout à fait. La chaîne reste arrêtée. Alors, comment la cellule vide-t-elle le NADH ?']]};
/* ---- predictions: the lesson stops just before the answer and asks "what do you think?". [id, question, choices, index of the right one, F => [moment of the stop, moment when the picture gives the answer]] */
const PREDIS=[
['p3','Et s’il n’y a plus d’oxygène ? Que font les électrons ?',['ils avancent comme avant','ils retournent dans le glucose','ils restent coincés'],2,F=>[F.SC[3].beats[2].t0,F.at(3,2,.62)]],
['p5','À ton avis, à quoi sert cette énergie ?',['à pousser des H⁺ à travers la membrane','à fabriquer l’ATP tout de suite','à rien, elle disparaît'],0,F=>[F.at(5,0,.629),F.at(5,0,.84)]],
['psans','Avec l’oxygène, un glucose donne environ 32 ATP. Et avec la fermentation ?',['16 ATP','2 ATP','aucun ATP'],1,F=>[F.SC.sans.beats[4].t0,F.at('sans',4,.50)]]];
const QUIZ=[
['Dans quel ordre les électrons du NADH avancent-ils ?',['complexe I, ubiquinone, complexe III, cytochrome c, complexe IV, oxygène','complexe I, complexe II, complexe III, complexe IV, ATP synthase','oxygène, complexe IV, complexe III, complexe I'],0,'Oui. Chaque transporteur attire les électrons plus fort que le précédent.','C’est la première réponse. Les électrons du NADH ne passent ni par le complexe II, ni par l’ATP synthase.',2],
['Que devient l’oxygène que tu respires, au bout de la chaîne ?',['du CO₂','de l’eau','de l’ATP'],1,'Oui. Il prend des électrons et des H⁺, et cela donne de l’eau.','Il devient de l’eau. Le CO₂ que tu expires se forme avant la chaîne, avec le carbone du glucose.',3],
['La chaîne reçoit 3 NADH et 1 FADH₂. Combien de H⁺ sont pompés ?',['24','40','36'],2,'Oui. 3 × 10 + 6 = 36.','C’est 36 : 10 H⁺ pour chaque NADH et 6 H⁺ pour le FADH₂, donc 3 × 10 + 6.',5],
['Un produit laisse passer les H⁺ partout à travers la membrane interne. Que se passe-t-il ?',['la cellule fabrique davantage d’ATP','la chaîne continue, mais l’énergie part en chaleur','les électrons s’arrêtent tout de suite'],1,'Oui. Les H⁺ reviennent sans passer par l’ATP synthase, et l’ATP manque.','La chaîne continue, mais les H⁺ reviennent sans passer par l’ATP synthase. L’énergie part en chaleur, et l’ATP manque.',7],
['Le cyanure bloque le complexe IV. Qu’est-ce qui s’arrête ?',['seulement le complexe IV','seulement l’ATP synthase','toute la chaîne, puis l’ATP synthase'],2,'Oui. Les électrons sont coincés, les pompes s’arrêtent et le gradient disparaît.','Tout s’arrête. Les électrons sont coincés, donc les pompes s’arrêtent, le gradient disparaît, et l’ATP synthase ne tourne plus.',10],
['Quelle énergie fait tourner directement l’ATP synthase ?',['celle du gradient de H⁺','celle de l’oxygène','celle de la lumière'],0,'Oui. Les H⁺ reviennent dans la matrice, comme l’eau traverse un barrage.','C’est celle du gradient de H⁺. Les électrons ont servi avant, pour former ce gradient.',7],
['Pendant un sprint, un muscle manque d’oxygène. D’où vient le NAD⁺ dont la glycolyse a besoin ?',['le pyruvate prend les électrons du NADH et devient du lactate','la chaîne de transport vide le NADH plus vite','l’ATP synthase en fabrique'],0,'Oui. C’est la fermentation lactique : elle vide le NADH sans oxygène.','Il vient de la fermentation lactique : le pyruvate prend les électrons du NADH et devient du lactate.','sans'],
['Environ un tiers de l’énergie du glucose finit dans l’ATP. Où va le reste ?',['il disparaît','il part avec le CO₂','il devient de la chaleur'],2,'Oui. L’énergie ne disparaît pas, elle change de forme : c’est la première loi de la thermodynamique.','Il devient de la chaleur. L’énergie ne disparaît jamais. Et le CO₂ est pauvre en énergie, car son carbone a perdu ses électrons.',10]];
/* the second set of eight questions */
const QUIZ2=[
['Où se forme le CO₂ que tu expires ?',['au bout de la chaîne de transport','dans la matrice, avant la chaîne','dans l’espace intermembranaire'],1,'Oui. Il se forme quand le pyruvate entre dans la mitochondrie, puis dans le cycle de Krebs.','Il se forme dans la matrice, avant la chaîne : à l’entrée du pyruvate, puis dans le cycle de Krebs. Au bout de la chaîne, c’est de l’eau qui se forme.','avant'],
['Quand les pompes marchent, que fait le pH de l’espace intermembranaire ?',['il monte','il baisse','il ne change pas'],1,'Oui. Les H⁺ s’y accumulent, donc il devient plus acide.','Il baisse. Les pompes y poussent des H⁺, et plus il y a de H⁺, plus le pH est bas.',6],
['Quel transporteur porte un seul électron à la fois ?',['l’ubiquinone','le NADH','le cytochrome c'],2,'Oui. Il faut donc deux voyages pour les deux électrons d’un NADH.','C’est le cytochrome c. Le NADH et l’ubiquinone en portent deux.',2],
['L’oligomycine bouche l’ATP synthase. Pourquoi les électrons ralentissent-ils aussi ?',['l’oligomycine bloque aussi le complexe IV','l’oxygène n’entre plus dans la mitochondrie','le gradient est si fort que les pompes n’arrivent plus à pousser'],2,'Oui. Les H⁺ ne reviennent plus, donc ils s’accumulent. Pomper devient de plus en plus difficile.','Les H⁺ ne reviennent plus, donc le gradient devient très fort. Les pompes n’arrivent presque plus à pousser, et les électrons ralentissent.',7],
['Un poison bloque seulement le complexe I. Quels électrons atteignent encore l’oxygène ?',['ceux du FADH₂','ceux du NADH','aucun'],0,'Oui. Ils entrent par le complexe II, donc ils évitent le complexe I.','Ce sont ceux du FADH₂. Ils entrent par le complexe II, donc ils évitent le complexe I.',4],
['Sans oxygène, une levure utilise 5 molécules de glucose. Combien d’ATP fabrique-t-elle ?',['10','5','160'],0,'Oui. 5 × 2 = 10. C’est l’ATP de la glycolyse.','C’est 10 : la glycolyse donne 2 ATP par glucose. Avec de l’oxygène, ce serait environ 5 × 32 = 160.','sans'],
['Laquelle de ces transformations est une oxydation ?',['O₂ → H₂O','NADH → NAD⁺','ADP → ATP'],1,'Oui. Le NADH perd deux électrons.','C’est NADH → NAD⁺, car le NADH perd deux électrons. L’oxygène, lui, en gagne : il est réduit.',1],
['Qu’est-ce qui est pareil dans la mitochondrie et dans le chloroplaste ?',['un gradient de H⁺ fait tourner une ATP synthase','l’oxygène prend les électrons à la fin','les électrons viennent du glucose'],0,'Oui. C’est la chimiosmose, dans les deux cas.','Dans les deux cas, un gradient de H⁺ fait tourner une ATP synthase. Dans le chloroplaste, les électrons viennent de l’eau et finissent dans le NADPH.',7]];
const LIGNES=[
['Complexe I','Un NADH se pose et donne ses deux électrons. Il devient du NAD⁺ : il est oxydé.','Les électrons entrent dans la chaîne, et le NAD⁺ peut resservir.','Membrane interne, côté matrice'],
['Ubiquinone, complexe III, cytochrome c, complexe IV','Les électrons passent de l’un à l’autre. Chacun les attire plus fort que le précédent.','À chaque marche, de l’énergie est libérée.','Membrane interne'],
['Oxygène','Au complexe IV, un O₂ prend quatre électrons et quatre H⁺ : il est réduit. Deux molécules d’eau se forment.','L’oxygène est l’accepteur final. Sans lui, toute la chaîne s’arrête.','Membrane interne, côté matrice'],
['Complexe II','Un FADH₂ donne ses deux électrons, et l’ubiquinone les prend.','Ces électrons entrent une marche plus bas : ils ont moins d’énergie à donner.','Membrane interne, côté matrice'],
['Complexes I, III et IV','Ils pompent des H⁺ : 10 pour un NADH, 6 pour un FADH₂.','L’énergie des électrons sert à pousser les H⁺ d’un seul côté.','De la matrice vers l’espace intermembranaire'],
['Membrane interne','Les H⁺ s’accumulent d’un côté, et la membrane ne les laisse pas revenir.','Le gradient électrochimique est une réserve d’énergie.','Espace intermembranaire'],
['ATP synthase : l’anneau','Les H⁺ reviennent par cette seule porte et font tourner l’anneau.','L’énergie du gradient devient un mouvement. C’est la chimiosmose.','Membrane interne'],
['ATP synthase : la tige et la tête','La tige déforme les trois places de la tête. L’ADP et le phosphate s’unissent.','À chaque tour, 8 H⁺ passent et 3 ATP sortent.','Matrice'],
['Toute la chaîne','Environ 4 H⁺ pour un ATP : un NADH donne 2,5 ATP, et un FADH₂ donne 1,5 ATP.','Un glucose donne environ 32 ATP avec de l’oxygène, et 2 sans oxygène.','Toute la cellule']];

/* ---- the map ---- */
const FIN=10,BLOCS=[['Transporter','transporter',[1,2,3,4]],['Pomper','pomper',[5,6]],['Produire','produire',[7,8,9]]],
 TAGS=Object.fromEntries(['','complexe I','Q et cyt. c','oxygène','FADH₂','pompes','gradient','chimiosmose','rotation','compte'].map((n,i)=>[i,n]).slice(1)),STOP={};
/* a step chosen on the map, in the table or in the quiz: the space bar must then pause the lesson, not press the same button again */
function choisir(id){aller(id,true);$('#lire').focus({preventScroll:true})}
for(const[n,c,l]of BLOCS){const b=el('div','bloc '+c);b.style.flex=l.length;b.append(el('h2','',bi(n,EN.blocs[n])));const d=el('div','stops');for(const i of l){const k=el('button','',`<b>${i}</b><i>${bi(TAGS[i],EN.tags[i-1])}</i>`);k.type='button';nommer(k,`Étape ${i} : ${FILMS.fr.SC[i].titre}`,`Step ${i}: ${FILMS.en.SC[i].titre}`);k.onclick=()=>choisir(i);STOP[i]=k;d.append(k)}b.append(d);$('#carte').append(b);b.liste=l;b.k=c}

/* ---- pictures drawn here: a soft shadow and a glow ---- */
function rond(n,f){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),q=g.createRadialGradient(128,128,0,128,128,128);f(q);g.fillStyle=q;g.fillRect(0,0,256,256);c.naturalWidth=c.naturalHeight=256;D.IMG[n]=c}
rond('ombre',q=>{for(let i=0;i<=10;i++){const r=i/10;q.addColorStop(r,`rgba(27,22,51,${(1-r*r)**2.2})`)}});
rond('halo',q=>{for(let i=0;i<=10;i++){const r=i/10;q.addColorStop(r,`rgba(255,200,40,${.85*(1-r)**1.7})`)}});
const pret=Promise.all([document.fonts.load('700 20px Libre Franklin'),document.fonts.load('500 20px Libre Franklin'),...Object.entries(IMAGES).map(([n,b])=>new Promise(r=>{const i=new Image;i.onload=i.onerror=()=>{D.IMG[n]=i;r()};i.src=MEDIA+b}))]);

/* ---- size ---- */
const boite=$('#lecteur'),toile=$('#c');D.g=toile.getContext('2d');let finesse=2;const ANCIEN=!(window.CSS&&CSS.supports&&CSS.supports('aspect-ratio','16/9')); // Safari before 15
function taille(){const haut=!FILM&&innerWidth/innerHeight<1.02;boite.classList.toggle('haut',haut);if(ANCIEN)boite.style.height=haut||FILM||document.webkitFullscreenElement?'':boite.offsetWidth*9/16+'px';const q=boite.getBoundingClientRect();boite.classList.toggle('court',!haut&&!FILM&&q.width<930);boite.classList.toggle('mini',!haut&&!FILM&&q.width<760);boite.classList.toggle('icones',!haut&&!FILM&&q.width<620);boite.style.setProperty('--u',(haut?Math.max(.86,Math.min(q.width/390,q.height/780)):Math.min(q.width/1920,q.height/1080))+'px');
 const s=$('#scene').getBoundingClientRect(),w=Math.max(50,Math.round(s.width)),v=Math.max(50,Math.round(s.height)),k=FILM?1:Math.min(finesse,devicePixelRatio||1,2300/w);if(D.W!==w||D.H!==v||D.k!==k){D.W=w;D.H=v;D.k=k;toile.width=Math.round(w*k);toile.height=Math.round(v*k);D.cache.clear()}peindre()}

/* ---- clock and voice ---- */
let t=0,joue=false,vitesse=1,dernier=0,ici=null,phrase=-1,ouverte=false,commence=false,cible=null,muet=0,vieux=-1,attente=0;
/* one sound for each language, made when it is needed */
const PISTES={};let son;function prendreSon(){if(!PISTES[LG]){const a=PISTES[LG]=new Audio;a.preload='auto';if(SONS[LG]&&!FILM)a.src=(SONS[LG][0]=='/'?'':MEDIA)+SONS[LG];a.addEventListener('loadedmetadata',()=>{if(a===son&&cible!=null)placer(t)})}son=PISTES[LG]}
const voix=()=>$('#oVoix').checked&&!!SONS[LG];
const placer=x=>{cible=x;if(son.readyState>=1){try{son.currentTime=x;cible=null}catch(e){}}};
prendreSon();
const suivante=id=>ORDRE[ORDRE.indexOf(id)+1],sceneDe=x=>{let s=TEXTE[0];for(const q of TEXTE)if(x>=q.t0-1e-6)s=q;return s};
/* plancher: the clock never goes back before the moment that was asked for. Without it, a step could start a few milliseconds too early, in the step before, and show the wrong question.
   boucle: the only drawing loop; a new click replaces it instead of adding one */
let plancher=0,boucle=0;const encore=()=>{cancelAnimationFrame(boucle);boucle=requestAnimationFrame(tour)};
function lire(){commence=true;$('#debut').hidden=true;fermer();if(t>=TOTAL-.1)t=0;joue=true;plancher=t;dernier=performance.now();muet=0;attente=0;if(predire(t))return;if(voix()){placer(t);son.playbackRate=vitesse;const p=son.play();if(p)p.catch(()=>{})}boutons();encore()}
function arret(){joue=false;son.pause();boutons()}
function aller(id,go){const s=SC[id];t=s.t0+(id===0?0:.001);fermer();ici=null;if(voix())placer(t);if(go)lire();else peindre()}
function tour(n){if(!joue)return;const dt=cl((n-dernier)/1000,0,.1);dernier=Math.max(dernier,n);if(dt>0)mesure(dt);
 /* the voice comes over the network: the picture waits for it, eight seconds at most */
 if(voix()&&son.readyState<3&&!son.error&&(attente+=dt)<8){encore();return}
 const id=sceneDe(t).id,fin=SC[id].t1-.03,t0_=t;t+=dt*vitesse;
 if(voix()&&!son.paused&&!son.seeking&&son.readyState>=3&&cible==null&&muet<1.2){muet=son.currentTime===vieux?muet+dt:0;vieux=son.currentTime;const e=vieux-t;t+=Math.abs(e)>.3?e:e*.12}
 t=Math.max(t,plancher);
 if(t>=fin&&id!==0){t=fin;peindre();arret();finEtape(id);return}
 if(predire(t0_))return;
 peindre();encore()}
/* slow computer: draw fewer pixels */
let lent=0,nb=0;function mesure(dt){lent+=dt;nb++;if(nb>=60){if(lent/nb>.042&&finesse>.7){finesse=Math.max(.7,Math.min(finesse,D.k)*.75);setTimeout(taille)}lent=nb=0}}

/* ---- French or English. The lesson stays at the same step: the sentence starts again in the other language; a lesson on pause keeps its picture, and an open question stays open ---- */
function parler(l){if(l===LG||!FILMS[l])return;const s=SC[sceneDe(t).id],jouait=joue,fini=t>=s.t1-.05;let i=0;s.beats.forEach((b,j)=>{if(t>=b.t0)i=j});const b=s.beats[i],debut=!commence&&t<=0;
 if(jouait){joue=false;son.pause()}const f=t<b.on?-1:t>b.off?2:(t-b.on)/b.d,avant=t-b.t0,apres=t-b.off;LG=l;prendreFilm();prendreSon();const n=SC[s.id],c=n.beats[i];
 t=debut?0:fini?n.t1-.03:jouait?c.t0+(i?0:.001):f<0?Math.min(c.t0+avant,c.on):f>1?Math.min(c.off+apres,n.t1-.03,i+1<n.beats.length?n.beats[i+1].t0-.01:1e9):c.on+f*c.d;
 plancher=t;ici=null;phrase=-1;D.cache.clear();traduirePage();autreLangue(l);if(jouait&&!fini)lire();else{if(voix())placer(t);peindre();boutons()}if(window.apresLangue)apresLangue()}

/* ---- what the page shows at time t ---- */
/* on a phone held sideways, a long sentence is smaller, so that it stays between the film and the buttons */
function ajuster(){const c=$('#phrase'),b=c.parentNode,e=$('#pari'),n=b.classList.contains('note');c.style.cssText='';b.style.paddingTop='';if(e)e.style.display='';if(boite.classList.contains('haut')||boite.offsetWidth>=800)return;
 const trop=()=>c.offsetHeight>b.clientHeight-(n?18:0)+1;if(!trop())return;c.style.cssText='font-size:12.5px;line-height:1.2';if(n&&trop()){e.style.display='none';b.style.paddingTop='0'}}
addEventListener('resize',()=>setTimeout(ajuster,60));
function peindre(){draw(t);const s=sceneDe(t);if(s.id!==ici){ici=s.id;const n=typeof ici==='number'&&ici>0&&ici<FIN;$('#num').hidden=!n;$('#num').textContent=n?ici:'';$('#nom').innerHTML=signe(s.titre);toile.setAttribute('aria-label',(n?LG==='en'?`Step ${ici}: `:`Étape ${ici} : `:'')+s.titre);phrase=-1}
 let i=0;s.beats.forEach((b,j)=>{if(t>=b.t0+(j?.02:.25))i=j});const p=ici+'_'+i;if(p!==phrase){phrase=p;const c=$('#phrase');c.innerHTML=riche(lignes(s.beats[i].txt));c.classList.remove('entre');void c.offsetWidth;c.classList.add('entre');ajuster()}
 const pos=typeof ici==='number'?ici:ici==='sans'?FIN:0;for(const k in STOP){const b=STOP[k],q=(+k<pos?'fait ':'')+(+k===ici?'ici ':'');if(b.className!==q.trim())b.className=q.trim();if(+k===ici)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');b.lastChild.classList.toggle('vu',+k<=pos)}pari()
 const plan=ici===0&&t>at(0,5,.4);for(const b of document.querySelectorAll('.bloc'))b.classList.toggle('ici',b.liste.includes(ici)||(plan&&t>at(0,5,{transporter:.50,pomper:.68,produire:.86}[b.k])-.3))}
function boutons(){$('#lireT').innerHTML=joue?'Pause':t>=TOTAL-.1?bi('Revoir','Replay'):commence?bi('Continuer','Continue'):bi('Lecture','Play');$('#ico').setAttribute('d',joue?'M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z':'M7 4.5v15l12.5-7.5z');$('#lire').classList.toggle('appel',ouverte===1)}

/* ---- predictions ---- The answer of the student stays above the caption until the picture gives the right one, and one sentence longer. Nothing is said right or wrong before that */
const PARIS={},SAUTES=new Set;for(const p of PREDIS){p.quand={fr:p[4](FILMS.fr),en:p[4](FILMS.en)};for(const l in p.quand){const q=p.quand[l],s=Object.values(FILMS[l].SC).flatMap(s=>s.beats).map(b=>b.t0).sort((a,b)=>a-b);q[2]=s.find(x=>x>q[1]+2.5)||q[1]+6}}
function pari(){const e=$('#pari');let q=null;for(const p of PREDIS){const[a,,z]=p.quand[LG];if(PARIS[p[0]]!=null&&t>=a&&t<z&&SC[sceneDe(a+.01).id]===SC[sceneDe(t).id])q=p}
 const c=q?q[0]+PARIS[q[0]]+(t>=q.quand[LG][1]):'';if((e.dataset.c||'')===c)return;e.dataset.c=c;e.hidden=!q;$('#bande').classList.toggle('note',!!q);ajuster();if(!q)return;const i=PARIS[q[0]],vu=t>=q.quand[LG][1],ok=i===q[3];e.className='pari'+(vu?ok?' ok':' non':'');e.innerHTML=(vu?ok?bi('Bien vu\u00a0:','Well spotted:'):bi('Surprise! Réponse\u00a0:','Surprise! Answer:'):bi('Ta prédiction\u00a0:','Your prediction:'))+' '+(j=>deux(q[2][j],EN.predis[q[0]][1][j]))(vu?q[3]:i)}
/* called by the clock: true when the lesson has to stop here to ask for a prediction */
function predire(avant){if(!$('#oQuestions').checked)return false;for(const p of PREDIS){const a=p.quand[LG][0];if(avant<a+.02&&t>=a&&PARIS[p[0]]==null&&!SAUTES.has(p[0])){t=a+.001;peindre();arret();ouverte=2;const e=EN.predis[p[0]],q=panneau(`<b class="pre">${bi('Prédis','Predict')}</b> `+deux(p[1],e[0]),'',p[2].map((c,i)=>[deux(c,e[1][i]),()=>{PARIS[p[0]]=i;fermer();lire()}]));q.classList.add('predis');boutons();return true}}return false}
/* the student does not want to guess: the prediction that is open is not asked again */
const sauter=()=>{for(const p of PREDIS)if(Math.abs(p.quand[LG][0]-t)<.1&&PARIS[p[0]]==null)SAUTES.add(p[0])};

/* ---- end of a step: a question, or a simple pause ---- */
const lie=s=>s.replace(/[^\s<>]+-(?:t-)?(?:il|elle|ils|elles|on)(?![\wà-ÿ])|\d′-[A-Z]+(?: [A-Z]+)*-\d′/g,'<span style="white-space:nowrap">$&</span>');   // no line break inside "faut-il" or "3′-TACG-5′"
const deux=(fr,en)=>bi(signe(lie(typo(fr))),signe(lie(colle(en))));   // the same words in both languages
function fermer(){ouverte=false;$('#question').hidden=true;$('#question').innerHTML='';$('#question').classList.remove('predis')}
function finEtape(id){if(id===FIN){t=TOTAL-.03;panneau(deux(`La leçon est terminée. Il reste ${QUIZ.length===8?'huit':QUIZ.length} questions pour vérifier ce que tu as compris.`,`The lesson is over. ${QUIZ.length===8?'Eight':QUIZ.length} more questions will check what you have understood.`),'',[[bi('Répondre aux questions','Answer the questions'),()=>{if(document.fullscreenElement)document.exitFullscreen();setTimeout(()=>voir($('#fin')),60)},'suite'],[bi('Revoir la leçon','Watch the lesson again'),()=>aller(0,true)]]);boutons();return}
 if($('#oQuestions').checked&&QUESTIONS[id]){demander(id);return}
 if($('#oPause').checked){ouverte=1;boutons();return}
 aller(suivante(id),true)}
function panneau(texte,cl,choix){ouverte=2;const q=$('#question');q.innerHTML='';q.append(el('p',cl,texte));const d=el('div','choix');for(const[n,f,c]of choix){const b=el('button',c||'',n);b.type='button';if(f)b.onclick=()=>f(b);else b.disabled=true;d.append(b)}q.append(d);q.hidden=false;return q}
/* the button that goes on to the next part */
const vers=n=>n===FIN?bi('Voir le bilan','See the big picture'):typeof n==='number'?bi(`Passer à l’étape ${n}`,`Go to step ${n}`):bi('Continuer','Continue');
function demander(id){const[qu,ch,bon,oui,non]=QUESTIONS[id],[qu2,ch2,oui2,non2]=EN.questions[id],faux=new Set;const n=suivante(id),suite=[vers(n),()=>aller(n,true),'suite'],revoir=[typeof id==='number'?bi('Revoir l’étape','Watch the step again'):bi('Revoir l’explication','Watch the explanation again'),()=>aller(id,true)];
 const poser=(m,cl)=>panneau(m,cl,ch.map((c,i)=>[deux(c,ch2[i]),faux.has(i)?null:()=>{if(i===bon){const q=panneau(deux(oui,oui2),'ok',[suite,revoir]);q.querySelector('button').focus({preventScroll:true})}else{faux.add(i);poser(deux(non[i],non2[i]),'non')}},faux.has(i)?'faux':'']));poser(deux(qu,qu2),'');boutons()}

/* ---- controls ---- */
$('#debut').onclick=()=>{if(!entier(boite))voir(boite);lire()};
$('#lire').onclick=()=>{if(joue)return arret();if(ouverte&&ici!==FIN&&t>=SC[ici].t1-.05)return aller(suivante(ici),true);if(ici===FIN&&t>=TOTAL-.1)return aller(0,true);if($('#question').classList.contains('predis'))sauter();lire()};
$('#avant').onclick=()=>{const s=SC[ici],i=ORDRE.indexOf(ici);aller(t-s.t0>2.2||!i?ici:ORDRE[i-1],joue||commence)};
$('#apres').onclick=()=>{const n=suivante(ici);if(n!=null)aller(n,true)};
$('#scene').onclick=e=>{if(e.target===toile&&commence)$('#lire').click()};
$('#oVoix').onchange=()=>{if(!voix())son.pause();else if(joue){placer(t);son.playbackRate=vitesse;son.play().catch(()=>{})}};
$('#oQuestions').onchange=()=>{if($('#oQuestions').checked||ouverte!==2)return;if($('#question').classList.contains('predis')){fermer();boutons()}else if(ici!==FIN){fermer();ouverte=1;boutons()}};
$('#vitesse').onchange=e=>{vitesse=+e.target.value;son.playbackRate=vitesse};
const plein=()=>{const d=document;if(d.fullscreenElement||d.webkitFullscreenElement)(d.exitFullscreen||d.webkitExitFullscreen).call(d);else{const p=(boite.requestFullscreen||boite.webkitRequestFullscreen).call(boite);if(p&&p.catch)p.catch(()=>{})}};
if(!(boite.requestFullscreen||boite.webkitRequestFullscreen))$('#plein').hidden=true;else $('#plein').onclick=plein;
addEventListener('keydown',e=>{if(!visible(boite)||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|SELECT|TEXTAREA|SUMMARY)$/.test(e.target.tagName))return;const b=e.target.tagName==='BUTTON';if(e.key===' '&&!b){e.preventDefault();$('#lire').click()}else if(e.key==='ArrowRight')$('#apres').click();else if(e.key==='ArrowLeft')$('#avant').click();else if((e.key==='f'||e.key==='F')&&!$('#plein').hidden)plein();else if(e.key==='l'||e.key==='L')parler(LG==='fr'?'en':'fr')});
for(const b of document.querySelectorAll('.langue button'))b.onclick=()=>parler(b.value);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&joue)arret()});

/* ---- below the player ---- */
const voirEtape=id=>{voir(boite);choisir(id)};for(const b of document.querySelectorAll('[data-voir]'))b.onclick=()=>voirEtape(isNaN(b.dataset.voir)?b.dataset.voir:+b.dataset.voir);
LIGNES.forEach((l,i)=>{const n=i+1,c=n<5?'#ffd35c':n<7?'#ffb6d5':'#b3c5ff',r=el('tr','',`<td><button type="button" style="--c:${c}">${n}</button></td>`+l.map((q,j)=>`<td>${deux(q,EN.lignes[i][j])}</td>`).join('')),k=r.querySelector('button');nommer(k,`Voir l’étape ${n}`,`Watch step ${n}`);k.onclick=()=>voirEtape(n);$('#lignes').append(r)});
/* the final questions: two sets, k = 0 or 1 */
const SERIES=[[QUIZ,'quiz'],[QUIZ2,'quiz2']],SB=[...document.querySelectorAll('#series button')];let serie,points,faits;
function poserQuiz(k){serie=k;const Q=SERIES[k][0],N=Q.length;for(const b of SB)b.setAttribute('aria-pressed',+b.value===k);points=faits=0;$('#quiz').innerHTML='';$('#score').textContent='';Q.forEach(([q,ch,bon,oui,non,voir],n)=>{const[q2,ch2,oui2,non2]=EN[SERIES[k][1]][n],f=el('fieldset','',`<legend>${n+1}. ${deux(q,q2)}</legend>`),d=el('div','choix'),dit=el('p','dit');dit.setAttribute('role','status');
 ch.forEach((c,i)=>{const b=el('button','',deux(c,ch2[i]));b.type='button';b.onclick=()=>{const ok=i===bon;[...d.children].forEach((x,j)=>{x.disabled=true;if(j===bon)x.className='bon';else if(j===i)x.className='faux'});dit.innerHTML=ok?deux(oui,oui2):deux(non,non2);dit.style.color=ok?'var(--good)':'var(--bad)';if(!ok){const r=el('button','',voir==='sans'?bi('Revoir « Et sans oxygène ? »','Watch “And without oxygen?” again'):voir==='avant'?bi('Revoir « D’où viennent ces électrons ? »','Watch “Where do these electrons come from?” again'):voir<FIN?bi(`Revoir l’étape ${voir}`,`Watch step ${voir} again`):bi('Revoir le bilan','Watch the big picture again'));r.type='button';r.style.marginLeft='12px';r.onclick=()=>voirEtape(voir);dit.append(' ',r)}points+=ok;faits++;$('#score').innerHTML=faits===N?deux(`Résultat : ${points} sur ${N}. ${points===N?'Bravo, tu maîtrises la chaîne de transport d’électrons !':points>N*.6?'Bon travail ! Revois les étapes où tu as hésité.':'Regarde la leçon encore une fois, puis réessaie.'}`,`Result: ${points} out of ${N}. ${points===N?'Well done, you have mastered the electron transport chain!':points>N*.6?'Good work! Go back to the steps where you hesitated.':'Watch the lesson once more, then try again.'}`):'';if(faits===N)for(const[j,c,fr,en]of[[1-k,'',k?'Revenir à la série 1':'Passer à la série 2',k?'Back to set 1':'Go to set 2'],[k,'clair','Recommencer la série','Start this set again']]){const e=el('button',c,bi(fr,en));e.type='button';e.onclick=()=>{poserQuiz(j);voir($('#fin'))};$('#score').append(' ',e)}};d.append(b)});f.append(d,dit);$('#quiz').append(f)})}
poserQuiz(0);for(const b of SB)b.onclick=()=>poserQuiz(+b.value);

/* ---- start ---- */
window.seek=x=>{t=x;peindre()};window.DUREE=TOTAL;traduirePage();
addEventListener('resize',taille);document.addEventListener('fullscreenchange',()=>setTimeout(taille,50));if(window.ResizeObserver)new ResizeObserver(()=>taille()).observe($('#scene'));
taille();pret.then(()=>{D.cache.clear();taille();boutons();window.PRET=true});
