/* The player: clock, voice, captions, map, questions, languages. IMAGES and SONS are filled in by build.py. The questions are in questions.js. */
const $=s=>document.querySelector(s),el=(n,c,h)=>{const e=document.createElement(n);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const FILM=/^#film/.test(location.hash),ORDRE=TEXTES.fr.map(s=>s.id),riche=s=>(LG==='en'?s:typo(s)).replace(/\[(\w):([^\]]*)\]/g,'<span class="$1">$2</span>').replace(/^(Pourquoi\?|À retenir\u00a0:|Why\?|Remember:)/,'<span class="q">$1</span>').replace(/⁺/g,'<sup>+</sup>').replace(/₂/g,'<sub>2</sub>').replace(/([ÉéSs]t(?:ape|ep)|[Cc]arbone?s?) (?=\d)/g,'$1\u00a0').replace(/(\d) (?=ATP|et 4|and 4)/g,'$1\u00a0');
/* one film for each language: same pictures, other words, other moments. at, draw, SC... always belong to the language of the page */
const FILMS={fr:creerFilm(TEXTES.fr,'fr'),en:creerFilm(TEXTES.en,'en')};let TEXTE,SC,TOTAL,at,draw,ACC,NADH,ENZ;const prendreFilm=()=>{({TEXTE,SC,TOTAL,at,draw,ACC,NADH,ENZ}=FILMS[LG])};prendreFilm();
if(FILM)document.documentElement.classList.add('film');

/* a long caption is cut at the end of a sentence, so that each line makes sense */
const nu=s=>s.replace(/\[\w:([^\]]*)\]/g,'$1'),lignes=s=>{const n=nu(s).length;if(n<66)return s;let b=-1,e=.24;for(let i=1;i<s.length;i++){const c=s[i-1];if(s[i]!==' '||!'.?!:,'.includes(c))continue;const q=Math.abs(nu(s.slice(0,i)).length/n-.5)+(c===','?.17:c===':'?.12:0);if(q<e){e=q;b=i}}return b<0?s:s.slice(0,b)+' <br>'+s.slice(b+1)};

/* ---- the map: three blocks and ten steps, then what happens after glycolysis ---- */
const FIN='ferm',numero=id=>typeof id==='number'&&id>0&&id<11,BLOCS=[['Investir','Invest','investir',[1,2,3]],['Couper','Split','couper',[4,5]],['Récolter','Harvest','recolter',[6,7,8,9,10]],['Après','After','suite',['nad','ferm']]];
/* what a step costs or gives, and when it shows up on the map */
const TAGS={1:['−1','ATP','moins',()=>ACC[0][0]],3:['−1','ATP','moins',()=>ACC[1][0]],6:['+2','NADH','plusN',()=>NADH[1]],7:['+2','ATP','plusA',()=>ACC[3][0]],10:['+2','ATP','plusA',()=>ACC[5][0]],nad:['','NAD<sup>+</sup>','plusN',()=>at('nad',1,'NAD⁺')],ferm:['','NAD<sup>+</sup>','plusN',()=>at('ferm',1,'lactate')]},STOP={};
/* a step chosen on the map, in the table or in the quiz: the space bar must then pause the lesson, not press the same button again */
function choisir(id){aller(id,true);$('#lire').focus({preventScroll:true})}
for(const[n,n2,c,l]of BLOCS){const b=el('div','bloc '+c);b.style.flex=l.length;b.append(el('h2','',bi(n,n2)));const d=el('div','stops');for(const i of l){const g=TAGS[i],k=el('button','',`<b${numero(i)?'':' class="air"'}>${numero(i)?i:'O<sub>2</sub>'}</b><i class="${g?g[2]:''}">${g?g[0]+(g[0]?'<span class="u"> '+g[1]+'</span>':g[1]):''}</i>`);k.type='button';
  if(numero(i))nommer(k,`Étape ${i} : ${FILMS.fr.SC[i].titre}`,`Step ${i}: ${FILMS.en.SC[i].titre}`);else i==='nad'?nommer(k,'O2 : après la glycolyse, avec de l’oxygène','O2: after glycolysis, with oxygen'):nommer(k,'O2 barré : après la glycolyse, sans oxygène','O2 crossed out: after glycolysis, without oxygen');k.onclick=()=>choisir(i);STOP[i]=k;d.append(k)}b.append(d);$('#carte').append(b);b.liste=l;b.k=c}

/* ---- pictures drawn here: a soft shadow and a glow ---- */
function rond(n,f){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),q=g.createRadialGradient(128,128,0,128,128,128);f(q);g.fillStyle=q;g.fillRect(0,0,256,256);c.naturalWidth=c.naturalHeight=256;D.IMG[n]=c}
rond('ombre',q=>{for(let i=0;i<=10;i++){const r=i/10;q.addColorStop(r,`rgba(27,22,51,${(1-r*r)**2.2})`)}});
rond('halo',q=>{for(let i=0;i<=10;i++){const r=i/10;q.addColorStop(r,`rgba(255,200,40,${.85*(1-r)**1.7})`)}});
/* a font that does not load must not keep the start button closed */
const police=p=>Promise.race([document.fonts.load(p).catch(()=>{}),new Promise(r=>setTimeout(r,6000))]);
const pret=Promise.all([police('700 20px Libre Franklin'),police('500 20px Libre Franklin'),...Object.entries(IMAGES).map(([n,b])=>new Promise(r=>{const i=new Image;i.onload=i.onerror=()=>{D.IMG[n]=i;r()};i.src=MEDIA+b}))]);

/* ---- size ---- */
const boite=$('#lecteur'),toile=$('#c');D.g=toile.getContext('2d');let finesse=2;const ANCIEN=!(window.CSS&&CSS.supports&&CSS.supports('aspect-ratio','16/9')); // Safari before 15
function taille(){const haut=!FILM&&innerWidth/innerHeight<1.02;boite.classList.toggle('haut',haut);boite.classList.toggle('petit',!haut&&!FILM&&boite.offsetWidth<800);if(ANCIEN)boite.style.height=haut||FILM||document.webkitFullscreenElement?'':boite.offsetWidth*9/16+'px';const q=boite.getBoundingClientRect();boite.style.setProperty('--u',(haut?Math.max(.86,Math.min(q.width/390,q.height/780)):Math.min(q.width/1920,q.height/1080))+'px');
 const s=$('#scene').getBoundingClientRect(),w=Math.max(50,Math.round(s.width)),v=Math.max(50,Math.round(s.height)),k=FILM?1:Math.min(finesse,devicePixelRatio||1,2300/w);if(D.W!==w||D.H!==v||D.k!==k){D.W=w;D.H=v;D.k=k;toile.width=Math.round(w*k);toile.height=Math.round(v*k);D.cache.clear()}peindre()}

/* ---- clock and voice ---- */
let t=0,joue=false,vitesse=1,dernier=0,ici=null,phrase=-1,ouverte=false,commence=false,cible=null,muet=0,vieux=-1,attente=0;
/* one sound for each language, made when it is needed */
const PISTES={};let son;function prendreSon(){if(!PISTES[LG]){const a=PISTES[LG]=new Audio;a.preload='auto';if(SONS[LG]&&!FILM)a.src=(SONS[LG][0]=='/'?'':MEDIA)+SONS[LG];a.addEventListener('loadedmetadata',()=>{if(a===son&&cible!=null)placer(t)})}son=PISTES[LG]}
const voix=()=>$('#oVoix').checked&&!!SONS[LG];
const placer=x=>{cible=x;if(son.readyState>=1){try{son.currentTime=x;cible=null}catch(e){}}};
prendreSon();
const suivante=id=>ORDRE[ORDRE.indexOf(id)+1],sceneDe=x=>{let s=TEXTE[0];for(const q of TEXTE)if(x>=q.t0-1e-6)s=q;return s};
/* these parts lead straight into the next one: no question, no pause */
const ENCHAINE=new Set([0,'plan','m']);
/* plancher: the clock never goes back before the moment that was asked for. Without it, a step could start a few milliseconds too early, in the step before, and show the wrong question.
   boucle: the only drawing loop; a new click replaces it instead of adding one */
let plancher=0,boucle=0;const encore=()=>{cancelAnimationFrame(boucle);boucle=requestAnimationFrame(tour)};
function lire(){if(window.avantLecture)avantLecture();commence=true;$('#debut').hidden=true;fermer();if(t>=TOTAL-.1)t=0;joue=true;plancher=t;dernier=performance.now();muet=0;attente=0;if(voix()){placer(t);son.playbackRate=vitesse;const p=son.play();if(p)p.catch(()=>{})}boutons();encore()}
function arret(){joue=false;son.pause();boutons()}
function aller(id,go){const s=SC[id];t=s.t0+(id===0?0:.001);fermer();ici=null;if(voix())placer(t);if(go)lire();else peindre()}
function tour(n){if(!joue)return;const dt=cl((n-dernier)/1000,0,.1);dernier=Math.max(dernier,n);if(dt>0)mesure(dt);
 /* the voice comes over the network: the picture waits for it, eight seconds at most */
 if(voix()&&son.readyState<3&&!son.error&&(attente+=dt)<8){encore();return}
 const id=sceneDe(t).id,fin=SC[id].t1-.03;t+=dt*vitesse;
 if(voix()&&!son.paused&&!son.seeking&&son.readyState>=3&&cible==null&&muet<1.2){muet=son.currentTime===vieux?muet+dt:0;vieux=son.currentTime;const e=vieux-t;t+=Math.abs(e)>.3?e:e*.12}
 t=Math.max(t,plancher);
 if(t>=fin&&!ENCHAINE.has(id)){t=fin;peindre();arret();finEtape(id);return}
 peindre();encore()}
/* slow computer: draw fewer pixels */
let lent=0,nb=0;function mesure(dt){lent+=dt;nb++;if(nb>=60){if(lent/nb>.042&&finesse>.7){finesse=Math.max(.7,Math.min(finesse,D.k)*.75);setTimeout(taille)}lent=nb=0}}

/* ---- French or English. The lesson stays at the same step: the sentence starts again in the other language; a lesson on pause keeps its picture, and an open question stays open ---- */
function parler(l){if(l===LG||!FILMS[l])return;const s=SC[sceneDe(t).id],jouait=joue,fini=t>=s.t1-.05;let i=0;s.beats.forEach((b,j)=>{if(t>=b.t0)i=j});const b=s.beats[i],debut=!commence&&t<=0;
 if(jouait){joue=false;son.pause()}const f=t<b.on?-1:t>b.off?2:(t-b.on)/b.d,avant=t-b.t0,apres=t-b.off;LG=l;prendreFilm();prendreSon();const n=SC[s.id],c=n.beats[i];
 t=debut?0:fini?n.t1-.03:jouait?c.t0+(i?0:.001):f<0?Math.min(c.t0+avant,c.on):f>1?Math.min(c.off+apres,n.t1-.03,i+1<n.beats.length?n.beats[i+1].t0-.01:1e9):c.on+f*c.d;
 plancher=t;ici=null;phrase=-1;D.cache.clear();traduirePage();autreLangue(l);if(jouait&&!fini)lire();else{if(voix())placer(t);peindre();boutons()}if(window.apresLangue)apresLangue()}

/* ---- what the page shows at time t ---- */
const signe=s=>s.replace(/⁺/g,'<sup>+</sup>').replace(/⁻/g,'<sup>−</sup>').replace(/₂/g,'<sub>2</sub>');
/* on a phone held sideways, a long sentence is smaller, so that it stays between the film and the buttons */
function ajuster(){const c=$('#phrase'),b=c.parentNode,e=$('#pari'),n=b.classList.contains('note');c.style.cssText='';b.style.paddingTop='';if(e)e.style.display='';if(boite.classList.contains('haut')||boite.offsetWidth>=800)return;
 const trop=()=>c.offsetHeight>b.clientHeight-(n?18:0)+1;if(!trop())return;c.style.cssText='font-size:12.5px;line-height:1.2';if(n&&trop()){e.style.display='none';b.style.paddingTop='0'}}
addEventListener('resize',()=>setTimeout(ajuster,60));
function peindre(){draw(t);const s=sceneDe(t);if(s.id!==ici){ici=s.id;const n=numero(ici);$('#num').hidden=!n;$('#num').textContent=n?ici:'';$('#nom').innerHTML=signe(s.titre);toile.setAttribute('aria-label',(n?LG==='en'?`Step ${ici}: `:`Étape ${ici} : `:'')+s.titre);phrase=-1;prechauffe()}
 let i=0;s.beats.forEach((b,j)=>{if(t>=b.t0+(j?.02:.25))i=j});const p=ici+'_'+i;if(p!==phrase){phrase=p;const c=$('#phrase');c.innerHTML=riche(lignes(s.beats[i].txt));c.classList.remove('entre');void c.offsetWidth;c.classList.add('entre');ajuster()}
 const pos=ORDRE.indexOf(ici);for(const k in STOP){const b=STOP[k],id=isNaN(k)?k:+k,q=(ORDRE.indexOf(id)<pos?'fait ':'')+(id===ici?'ici ':'')+(id>4&&id<11?'double':'');if(b.className!==q.trim())b.className=q.trim();if(id===ici)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');if(TAGS[k])b.lastChild.classList.toggle('vu',t>=TAGS[k][3]())}
 const mot={investir:'investir|invest',couper:'couper|split',recolter:'récolter|harvest'};for(const b of document.querySelectorAll('.bloc'))b.classList.toggle('ici',b.liste.includes(ici)||(ici==='m'&&b.k==='recolter')||(ici==='plan'&&!!mot[b.k]&&t>at('plan',0,mot[b.k],-.25)))}
/* prepares the pictures of the enzymes of this step and of the next one */
function prechauffe(){const n=suivante(ici),e=Object.entries(ENZ).filter(([,q])=>q.s===ici||q.s===n);const f=()=>e.forEach(([k,q])=>{for(let i=0;i<4;i++)D.spr(k+i,q.w*(q.s<5?1:.88)*D.u)});if(!FILM)(window.requestIdleCallback||setTimeout)(f)}
function boutons(){$('#lireT').innerHTML=joue?'Pause':t>=TOTAL-.1?bi('Revoir','Replay'):commence?bi('Continuer','Continue'):bi('Lecture','Play');$('#ico').setAttribute('d',joue?'M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z':'M7 4.5v15l12.5-7.5z');$('#lire').classList.toggle('appel',ouverte===1)}

/* ---- end of a step: a question, a harder one for those who want it, or a simple pause ---- */
const lie=s=>s.replace(/((?:[ÉéSs]t(?:ape|ep)|[Cc]arbone?)s?) (?=\d)/g,'$1\u00a0').replace(/(\d) (?=ATP|ADP|NAD|pyruv|kJ|C\b|CO₂|O₂|Pi\b)/g,'$1\u00a0')
 .replace(/[^\s<>]+-(?:t-)?(?:il|elle|ils|elles|on|ce)(?![\wà-ÿ])|(?:[\wà-ÿ]+-)?\d(?:,\d)?-[\wà-ÿ]+/g,'<span class="uni">$&</span>');   // no line break inside "faut-il", "1,3-bisphosphoglycérate", "étape 6", "2 ATP"
const deux=([fr,en])=>bi(signe(lie(typo(fr))),en==null?signe(lie(fr)):signe(lie(en)));
function fermer(){ouverte=false;$('#question').hidden=true;$('#question').innerHTML=''}
function terminer(){t=TOTAL-.03;peindre();const n=QUIZ.length;panneau(deux([`La leçon est terminée. Il reste ${n===8?'huit':n} questions pour vérifier ce que tu as compris.`,`The lesson is over. ${n===8?'Eight':n} more questions will check what you have understood.`]),'',[[bi('Répondre aux questions','Answer the questions'),()=>{if(document.fullscreenElement)document.exitFullscreen();setTimeout(()=>voir($('#fin')),60)},'suite'],[bi('Explorer la page','Explore the page'),()=>{if(document.fullscreenElement)document.exitFullscreen();setTimeout(()=>voir($('#chemin')),60)}],[bi('Revoir la leçon','Watch the lesson again'),()=>aller(0,true)]]);boutons()}
function finEtape(id){
 if($('#oQuestions').checked&&QUESTIONS[id]){demander(id);return}
 if(id===FIN){terminer();return}
 if($('#oPause').checked){ouverte=1;boutons();return}
 aller(suivante(id),true)}
function panneau(texte,cl,choix){ouverte=2;const q=$('#question');q.innerHTML='';q.append(el('p',cl,texte));const d=el('div','choix');for(const[n,f,c]of choix){const b=el('button',c||'',n);b.type='button';if(f)b.onclick=()=>f(b);else b.disabled=true;d.append(b)}q.append(d);q.hidden=false;return q}
function demander(id){const n=suivante(id),va=n==null?bi('Terminer la leçon','Finish the lesson'):n==='nad'?bi('Continuer avec de l’oxygène','Continue with oxygen'):n===FIN?bi('Et sans oxygène ?','What about without oxygen?'):n===11?bi('Voir le bilan','See the big picture'):n==='m'?bi('Passer à l’étape 6','Go to step 6'):n==='plan'?bi('Voir le plan','See the plan'):bi(`Passer à l’étape ${n}`,`Go to step ${n}`),suite=[va,()=>n==null?terminer():aller(n,true),'suite'],revoir=[numero(id)?bi('Revoir l’étape','Watch the step again'):bi('Revoir l’explication','Watch the explanation again'),()=>aller(id,true)];
 const poser=(Q,defi)=>{const faux=new Set,titre=defi?`<span class="q">${bi('Défi','Challenge')}</span> `:'',montrer=(m,cl)=>panneau(m,cl,Q.c.map((c,i)=>[deux(c),faux.has(i)?null:()=>{if(i===Q.b){const plus=!defi&&Q.defi?[[bi('Question défi','Challenge question'),()=>poser(Q.defi,true),'defi']]:[],q=panneau(deux(Q.oui),'ok',[suite,...plus,revoir]);q.querySelector('button').focus({preventScroll:true})}else{faux.add(i);montrer(deux(Q.non),'non')}},faux.has(i)?'faux':'']));montrer(titre+deux(Q.q),'')};poser(QUESTIONS[id]);boutons()}

/* ---- controls ---- */
$('#debut').onclick=()=>{if(!entier(boite))voir(boite);lire()};
$('#lire').onclick=()=>{if(joue)return arret();if(ouverte&&ici!==FIN&&t>=SC[ici].t1-.05)return aller(suivante(ici),true);if(ici===FIN&&t>=TOTAL-.1)return aller(0,true);lire()};
$('#avant').onclick=()=>{const s=SC[ici],i=ORDRE.indexOf(ici);aller(t-s.t0>2.2||!i?ici:ORDRE[i-1],joue||commence)};
$('#apres').onclick=()=>{const n=suivante(ici);if(n!=null)aller(n,true)};
$('#scene').onclick=e=>{if(e.target===toile&&commence)$('#lire').click()};
$('#oVoix').onchange=()=>{if(!voix())son.pause();else if(joue){placer(t);son.playbackRate=vitesse;son.play().catch(()=>{})}};
$('#oQuestions').onchange=()=>{if(!$('#oQuestions').checked&&ouverte===2&&ici!==FIN){fermer();ouverte=1;boutons()}};
$('#vitesse').onchange=e=>{vitesse=+e.target.value;son.playbackRate=vitesse};
const plein=()=>{const d=document;if(d.fullscreenElement||d.webkitFullscreenElement)(d.exitFullscreen||d.webkitExitFullscreen).call(d);else{const p=(boite.requestFullscreen||boite.webkitRequestFullscreen).call(boite);if(p&&p.catch)p.catch(()=>{})}};
if(!(boite.requestFullscreen||boite.webkitRequestFullscreen))$('#plein').hidden=true;else $('#plein').onclick=plein;
addEventListener('keydown',e=>{if(!visible(boite)||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|SELECT|TEXTAREA|SUMMARY)$/.test(e.target.tagName))return;const b=e.target.tagName==='BUTTON';if(e.key===' '&&!b){e.preventDefault();$('#lire').click()}else if(e.key==='ArrowRight')$('#apres').click();else if(e.key==='ArrowLeft')$('#avant').click();else if((e.key==='f'||e.key==='F')&&!$('#plein').hidden)plein();else if(e.key==='l'||e.key==='L')parler(LG==='fr'?'en':'fr')});
for(const b of document.querySelectorAll('.langue button'))b.onclick=()=>parler(b.value);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&joue)arret()});

/* ---- below the player ---- */
/* any button with data-voir="6" goes back to the player and plays that step */
const revoirPartie=v=>{voir(boite);choisir(isNaN(v)?v:+v)};
function brancher(){for(const b of document.querySelectorAll('[data-voir]')){const n=+b.dataset.voir;if(numero(n))nommer(b,`Voir l’étape ${n}`,`Watch step ${n}`);b.onclick=()=>revoirPartie(b.dataset.voir)}}
let points,faits;function poserQuiz(){points=faits=0;$('#quiz').innerHTML='';$('#score').textContent='';QUIZ.forEach((Q,n)=>{const f=el('fieldset','',`<legend>${n+1}. ${deux(Q.q)}</legend>`),d=el('div','choix'),dit=el('p','dit');dit.setAttribute('role','status');
 Q.c.forEach((c,i)=>{const b=el('button','',deux(c));b.type='button';if(i===Q.b)b.dataset.bon='';b.onclick=()=>{const ok=i===Q.b;[...d.children].forEach((x,j)=>{x.disabled=true;if(j===Q.b)x.className='bon';else if(j===i)x.className='faux'});dit.innerHTML=deux(ok?Q.oui:Q.non);dit.style.color=ok?'var(--good)':'var(--bad)';
  if(!ok){const v=Q.v,r=el('button','',numero(v)?bi(`Revoir l’étape ${v}`,`Watch step ${v} again`):v===11?bi('Revoir le bilan','Watch the big picture again'):v==='nad'?bi('Revoir la partie avec oxygène','Watch the part with oxygen again'):v==='ferm'?bi('Revoir la partie sans oxygène','Watch the part without oxygen again'):bi('Revoir le début','Watch the beginning again'));r.type='button';r.style.marginLeft='12px';r.onclick=()=>revoirPartie(v);dit.append(' ',r)}points+=ok;faits++;const N=QUIZ.length;
  if(faits===N){$('#score').innerHTML=deux([`Résultat : ${points} sur ${N}. ${points===N?'Bravo, tu maîtrises la glycolyse !':points>N/2?'Bon travail ! Revois les étapes où tu as hésité.':'Regarde la leçon encore une fois, puis réessaie.'}`,`Result: ${points} out of ${N}. ${points===N?'Well done, you have mastered glycolysis!':points>N/2?'Good work! Go back to the steps where you hesitated.':'Watch the lesson once more, then try again.'}`]);const e=el('button','',bi('Recommencer les questions','Start the questions again'));e.type='button';e.onclick=()=>{poserQuiz();voir($('#fin'))};$('#score').append(' ',e)}};d.append(b)});f.append(d,dit);$('#quiz').append(f)})}
poserQuiz();

/* ---- start ---- */
window.seek=x=>{t=x;peindre()};window.DUREE=TOTAL;traduirePage();
addEventListener('resize',taille);document.addEventListener('fullscreenchange',()=>setTimeout(taille,50));if(window.ResizeObserver)new ResizeObserver(()=>taille()).observe($('#scene'));
taille();pret.then(()=>{D.cache.clear();taille();boutons();const d=$('#debut');d.disabled=false;d.lastChild.innerHTML=bi('Commencer','Start');window.PRET=true});
