/* The player: clock, voice, captions, map, questions, languages. IMAGES and SONS are filled in by build.py. */
const $=s=>document.querySelector(s),el=(n,c,h)=>{const e=document.createElement(n);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
/* goes to a part of the page: slowly when it is near, at once when it is far, so that the student does not wait */
const montrer=e=>voir(e,Math.abs(e.getBoundingClientRect().top)>2.5*innerHeight?{behavior:'instant'}:{});
const FILM=/^#film/.test(location.hash),ORDRE=TEXTES.fr.map(s=>s.id),riche=s=>(LG==='en'?s:typo(s)).replace(/\[(\w):([^\]]*)\]/g,'<span class="$1">$2</span>').replace(/^(Pourquoi\?|À retenir\u00a0:|Why\?|Remember:)/,'<span class="q">$1</span>').replace(/⁺/g,'<sup>+</sup>');
/* one film for each language: same pictures, other words, other moments. at, draw, SC... always belong to the language of the page */
const FILMS={fr:creerFilm(TEXTES.fr,'fr'),en:creerFilm(TEXTES.en,'en')};let TEXTE,SC,TOTAL,at,draw;const prendreFilm=()=>{({TEXTE,SC,TOTAL,at,draw}=FILMS[LG])};prendreFilm();
if(FILM)document.documentElement.classList.add('film');

/* a long caption is cut at the end of a sentence, so that each line makes sense */
const nu=s=>s.replace(/\[\w:([^\]]*)\]/g,'$1'),lignes=s=>{const n=nu(s).length;if(n<66)return s;let b=-1,e=.24;for(let i=1;i<s.length;i++){const c=s[i-1];if(s[i]!==' '||!'.?!:,'.includes(c))continue;const q=Math.abs(nu(s.slice(0,i)).length/n-.5)+(c===','?.17:c===':'?.12:0);if(q<e){e=q;b=i}}return b<0?s:s.slice(0,b)+' <br>'+s.slice(b+1)};
/* ---- words of the questions ---- [question, choices, index of the right one, said when right, said when wrong]. The English is in en.js, in the same order */
const QUESTIONS={
bouts:['Que veut dire « bout 3′ » ?',['il y a trois bases à ce bout','il y a trois phosphates à ce bout','le carbone 3′ du sucre est à ce bout'],2,'Oui ! Ce carbone porte un groupe OH libre. C’est là que le prochain nucléotide pourra s’attacher.','Pas tout à fait. Les chiffres sont des numéros de carbones. Regarde l’image : quel carbone est au bout, à droite ?'],
1:['Que fait l’hélicase ?',['elle copie l’ADN','elle sépare les deux brins','elle colle les fragments'],1,'Oui ! Elle brise les liaisons hydrogène entre les bases.','Pas tout à fait. Regarde l’image : que deviennent les deux brins derrière l’hélicase ?'],
2:['Pourquoi faut-il des protéines fixatrices ?',['pour couper l’ADN','pour ajouter des bases','pour empêcher les brins de se recoller'],2,'Oui ! Elles gardent chaque brin ouvert, prêt à être copié.','Pas tout à fait. Que feraient deux brins complémentaires laissés côte à côte ?'],
3:['De quoi est faite l’amorce ?',['d’ARN','d’ADN','de protéines'],0,'Oui ! La primase pose un court morceau d’ARN.','Pas tout à fait. Indice : elle contient la base U.'],
4:['Où la polymérase ajoute-t-elle un nucléotide ?',['au bout 5′ du nouveau brin','au bout 3′ du nouveau brin','au milieu du nouveau brin'],1,'Oui ! Il s’attache au groupe OH libre. Le nouveau brin s’allonge donc toujours de 5′ vers 3′.','Pas tout à fait. Le brin s’allonge de 5′ vers 3′ : à quel bout grandit-il ?'],
5:['Combien d’amorces faut-il pour le brin directeur ?',['une seule','une par fragment','aucune'],0,'Oui ! Ensuite, la polymérase suit la fourche sans s’arrêter.','Pas tout à fait. Sur ce brin, la polymérase s’arrête-t-elle ?'],
6:['Pourquoi ce brin est-il copié par morceaux ?',['il contient plus de bases','l’hélicase le coupe','la polymérase s’éloigne de la fourche'],2,'Oui ! Quand la fourche s’ouvre, il faut recommencer plus loin avec une nouvelle amorce.','Pas tout à fait. Compare la direction de la copie et celle de la fourche.'],
7:['Que fait l’ADN polymérase I ?',['elle ouvre la double hélice','elle remplace l’amorce par de l’ADN','elle pose les amorces'],1,'Oui ! L’ARN est enlevé, et l’ADN prend sa place.','Pas tout à fait. Pense au morceau rose : qu’est-il devenu ?'],
8:['Que manquait-il entre les deux fragments ?',['une liaison dans le squelette du brin','une base','une liaison hydrogène'],0,'Oui ! La ligase forme cette liaison phosphodiester.','Pas tout à fait. Toutes les bases étaient déjà là, bien appariées.'],
9:['Face à un G, quelle est la bonne base ?',['A','T','C'],2,'Oui ! C va avec G, et T va avec A.','Pas tout à fait. Rappelle-toi les paires : A avec T, et G avec…'],
10:['Quand deux bases ne vont pas ensemble, quel brin faut-il corriger ?',['le nouveau brin','l’ancien brin','les deux brins'],0,'Oui ! L’erreur vient de la copie. L’ancien brin porte la bonne information.','Pas tout à fait. Quel brin vient d’être copié ? C’est là que se trouve l’erreur.'],
bilan:['Dans chaque nouvelle molécule, quelle part de l’ADN est neuve ?',['toute la molécule','la moitié','le quart'],1,'Oui ! Un brin sur deux est nouveau. L’autre vient de la molécule de départ.','Pas tout à fait. Compte les brins : combien sont nouveaux dans chaque molécule ?'],
preuve:['Après deux copies, pourquoi le modèle dispersif est-il éliminé ?',['il prévoyait trois bandes','il prévoyait une bande lourde','il prévoyait une seule bande'],2,'Oui ! Dans ce modèle, toutes les molécules se ressemblent : elles forment une seule bande. On en a vu deux.','Pas tout à fait. Dans ce modèle, toutes les molécules se ressemblent. Combien de bandes forment-elles ?'],
telo:['Pourquoi le bout du nouveau brin n’est-il pas complété ?',['il manque des nucléotides dans la cellule','la ligase ne va pas jusque-là','il n’y a pas de bout 3′ à allonger'],2,'Oui ! La polymérase peut seulement allonger un bout 3′. Ici, il n’y en a pas.','Pas tout à fait. De quoi la polymérase a-t-elle besoin pour ajouter de l’ADN ? Pense à l’étape 3.']};
/* ---- predictions: the lesson stops just before the answer and asks "what do you think?". [id, question, choices, index of the right one]; when: the moment of the stop and the moment when the picture gives the answer */
const PREDIS=[
['p3','L’enzyme qui copie l’ADN arrive sur un brin séparé. Peut-elle commencer tout de suite ?',['oui, tout de suite','non, il lui manque quelque chose'],1,F=>[F.SC[3].t0,F.HITS[0]]],
['p6','L’autre brin va dans le sens opposé. Comment sera-t-il copié ?',['sans arrêt, comme le premier','par petits morceaux','de 3′ vers 5′'],1,F=>[F.SC[6].t0,F.dit(6,1,'morceau','piece')]],
['p8','Après une copie dans l’azote léger, où sera l’ADN dans le tube ?',['une bande en bas','une bande au milieu','deux bandes : en haut et en bas'],1,F=>[F.SC.preuve.beats[5].t0,F.dit('preuve',5,'une seule','a single',.5)]]];
/* [question, choices, index of the right one, said when right, said when wrong, scene to watch again] */
const QUIZ=[
['Pourquoi dit-on que la réplication est semi-conservatrice ?',['parce que la moitié de l’ADN est perdue','parce que chaque molécule garde un ancien brin','parce qu’un seul brin est copié'],1,'Oui. Chaque molécule a un ancien brin et un nouveau brin.','C’est parce que chaque nouvelle molécule garde un ancien brin.','bilan'],
['Un brin porte la séquence 3′-TACG-5′. Quel est le nouveau brin ?',['5′-ATGC-3′','5′-TACG-3′','5′-AUGC-3′'],0,'Oui. T va avec A, A avec T, C avec G et G avec C. Le nouveau brin va dans l’autre sens.','C’est 5′-ATGC-3′ : T va avec A, A avec T, C avec G et G avec C. La base U est seulement dans l’ARN.',4],
['Dans l’animation, la fourche avance vers la droite. Dans quel sens va la copie du brin discontinu ?',['vers la droite, comme la fourche','vers la gauche, en s’éloignant de la fourche','tantôt à gauche, tantôt à droite'],1,'Oui. Chaque fragment s’allonge de 5′ vers 3′, donc en s’éloignant de la fourche.','Elle va vers la gauche. La polymérase copie toujours de 5′ vers 3′, et sur ce brin, cela l’éloigne de la fourche.',6],
['Dans quel ordre ces enzymes travaillent-elles sur le brin discontinu ?',['ligase, primase, polymérase III, polymérase I','polymérase III, primase, ligase, polymérase I','primase, polymérase III, polymérase I, ligase'],2,'Oui : amorcer, copier, remplacer, coller.','L’ordre est : primase, polymérase III, polymérase I, ligase.',6],
['Une cellule n’a plus de ligase. Que se passe-t-il ?',['l’hélice ne s’ouvre pas','les fragments d’Okazaki restent séparés','aucune amorce n’est posée'],1,'Oui. Les coupures entre les fragments ne sont pas refermées.','Les fragments d’Okazaki restent séparés, car rien ne referme les coupures.',8],
['Certains antibiotiques, comme la ciprofloxacine, bloquent la gyrase des bactéries. Que se passe-t-il ?',['les amorces ne sont plus enlevées','les erreurs ne sont plus corrigées','la tension n’est plus relâchée et la copie s’arrête'],2,'Oui. En avant de la fourche, l’hélice est trop enroulée. La bactérie ne peut plus copier son ADN.','La gyrase relâche la tension. Sans elle, l’hélice est trop enroulée, et la fourche ne peut plus avancer.',2],
['Qu’est-ce que la relecture ?',['la polymérase retire une base mal placée et la remplace','la primase lit l’amorce deux fois','l’hélicase revient au début'],0,'Oui. Elle recule, retire l’erreur et met la bonne base.','C’est la polymérase qui retire une base mal placée et la remplace.',9],
['Chez certaines personnes, la réparation par excision ne marche pas : c’est le xeroderma pigmentosum. Quel est l’effet ?',['leur ADN n’est plus copié','les dommages causés par le soleil restent, et le risque de cancer de la peau est très élevé','leurs chromosomes n’ont pas de télomères'],1,'Oui. Les T soudés par les rayons UV ne sont pas enlevés, et les mutations s’accumulent.','Les T soudés par les rayons UV ne sont pas enlevés. Les mutations s’accumulent, et le risque de cancer de la peau est très élevé.',10],
['Des bactéries à l’ADN lourd font deux copies dans l’azote léger. Quelle part des molécules a encore un brin lourd ?',['toutes','la moitié','le quart'],1,'Oui. Il y a quatre molécules, et les deux anciens brins sont dans deux d’entre elles.','C’est la moitié : il y a quatre molécules, et les deux anciens brins sont dans deux d’entre elles.','preuve'],
['Pourquoi les bactéries n’ont-elles pas besoin de télomérase ?',['leur chromosome est un cercle','elles ne copient pas leur ADN','elles n’ont pas de brin discontinu'],0,'Oui. Un cercle n’a pas de bout, donc rien ne raccourcit.','Leur chromosome est un cercle : il n’a pas de bout, donc rien ne raccourcit.','telo'],
// the next ones come after the first ten
['Quand une cellule humaine copie-t-elle son ADN ?',['pendant la mitose','pendant la phase S, avant la mitose','juste après la mitose'],1,'Oui. La mitose vient plus tard et partage les copies.','C’est pendant la phase S. La mitose vient plus tard et partage les copies.',0],
['Quel bout d’un brin d’ADN porte un groupe OH libre ?',['le bout 3′','le bout 5′','les deux bouts'],0,'Oui. C’est là que la polymérase attache le prochain nucléotide.','C’est le bout 3′. À l’autre bout, le carbone 5′ porte un phosphate.','bouts'],
['Quelles liaisons l’hélicase brise-t-elle ?',['les liaisons phosphodiester du squelette','les liaisons entre un sucre et sa base','les liaisons hydrogène entre les bases'],2,'Oui. Ces liaisons sont faibles, et chaque brin reste entier.','Ce sont les liaisons hydrogène entre les bases. Le squelette de chaque brin reste entier.',1],
['Laquelle de ces séquences peut être une amorce posée par la primase ?',['5′-ATGC-3′','5′-AUGC-3′','5′-TTAG-3′'],1,'Oui. Elle contient la base U : c’est de l’ARN.','C’est 5′-AUGC-3′. L’amorce est faite d’ARN, qui contient la base U à la place de T.',3],
['D’où vient l’énergie qui attache un nucléotide au nouveau brin ?',['de la base d’en face','des deux phosphates qu’il perd','de l’hélicase'],1,'Oui. Il arrive avec trois phosphates. Quand il en perd deux, de l’énergie est libérée.','Il arrive avec trois phosphates. Quand il en perd deux, de l’énergie est libérée.',4],
['Un brin modèle porte la séquence 5′-GATTAC-3′. Quel est le nouveau brin, écrit de 5′ vers 3′ ?',['5′-CTAATG-3′','5′-GATTAC-3′','5′-GTAATC-3′'],2,'Oui. En face du modèle, on lit 3′-CTAATG-5′. Écrit de 5′ vers 3′, cela donne 5′-GTAATC-3′.','En face du modèle, on lit 3′-CTAATG-5′. Écrit de 5′ vers 3′, cela donne 5′-GTAATC-3′.',4],
['Sur quel brin la ligase travaille-t-elle le plus ?',['le brin discontinu','le brin directeur','l’ancien brin'],0,'Oui. Il y a une coupure à refermer après chaque fragment d’Okazaki.','C’est le brin discontinu : il y a une coupure à refermer après chaque fragment d’Okazaki.',8],
['Sans polymérase I, que reste-t-il dans les nouveaux brins ?',['des télomères','des T soudés','des morceaux d’ARN'],2,'Oui. Les amorces ne sont pas remplacées par de l’ADN.','Il reste des morceaux d’ARN : les amorces ne sont pas remplacées par de l’ADN.',7],
['Quand la réparation des mésappariements se fait-elle ?',['avant la copie','juste après la copie','seulement pendant la mitose'],1,'Oui. Elle corrige les erreurs que la relecture n’a pas vues.','C’est juste après la copie. Elle corrige les erreurs que la relecture n’a pas vues.',10],
['Que font les rayons UV à l’ADN ?',['ils soudent deux T voisins','ils remplacent T par U','ils ajoutent des bases'],0,'Oui. L’ADN fait une bosse. La réparation par excision enlève cette partie, puis la refait.','Ils soudent deux T voisins, et l’ADN fait une bosse. La réparation par excision enlève cette partie, puis la refait.',10],
['Dans une bulle, à droite de l’origine, un ancien brin est le modèle du brin directeur. Et à gauche de l’origine ?',['il est le modèle du brin directeur, là aussi','il est le modèle du brin discontinu','il n’est pas copié'],1,'Oui. Les deux fourches vont en sens opposés : sur un même brin, la copie suit une fourche et s’éloigne de l’autre.','Il est le modèle du brin discontinu. Les deux fourches vont en sens opposés : sur un même brin, la copie suit une fourche et s’éloigne de l’autre.','bilan'],
['Nos fourches avancent bien moins vite que celles des bactéries, et nous avons bien plus d’ADN. Pourquoi 8 heures suffisent-elles ?',['notre ADN a des milliers d’origines','seulement la moitié de notre ADN est copiée','nos enzymes ne se relisent pas'],0,'Oui. La copie commence à des milliers d’endroits, et les bulles se rejoignent.','Notre ADN a des milliers d’origines : la copie commence à des milliers d’endroits, et les bulles se rejoignent.','bilan'],
['Après une copie dans l’azote léger, Meselson et Stahl voient une seule bande, au milieu. Quel modèle est éliminé ?',['le modèle semi-conservateur','le modèle dispersif','le modèle conservateur'],2,'Oui. Il prévoyait deux bandes, une lourde et une légère.','C’est le modèle conservateur : il prévoyait deux bandes, une lourde et une légère.','preuve'],
['Dans quelles cellules la télomérase est-elle souvent active ?',['les cellules des muscles','les cellules cancéreuses','les bactéries'],1,'Oui. Elles gardent leurs télomères et se divisent sans arrêt.','Ce sont les cellules cancéreuses : elles gardent leurs télomères et se divisent sans arrêt.','telo'],
['Juste après la phase S, une cellule humaine a 46 chromosomes. Combien de molécules d’ADN contiennent-ils en tout ?',['23','46','92'],2,'Oui. Chaque chromosome a deux chromatides sœurs, donc deux molécules d’ADN.','Il y en a 92 : chaque chromosome a deux chromatides sœurs, donc deux molécules d’ADN.','#chromosomesS'],
['Qu’est-ce que la réplication et la transcription ont en commun ?',['elles copient tout l’ADN','elles allongent le nouveau brin de 5′ vers 3′','elles ont besoin d’une amorce'],1,'Oui. Pour le reste, elles sont différentes : la transcription lit un gène, sans amorce, et donne de l’ARN.','C’est le sens : les deux allongent le nouveau brin de 5′ vers 3′. La transcription lit un gène, et elle n’a pas besoin d’amorce.','#transcriptionS'],
['L’ADN d’une espèce contient 30 % de A. Quel pourcentage de G contient-il ?',['20 %','30 %','70 %'],0,'Oui. Il y a autant de T que de A : 60 % en tout. Il reste 40 % pour G et C, la moitié pour chacun.','C’est 20 %. Il y a autant de T que de A : 60 % en tout. Il reste 40 % pour G et C, la moitié pour chacun.','#cinqtrois'],
['La copie est finie. Des enzymes trouvent un G de l’ancien brin en face d’un T du nouveau brin. Que vont-elles remplacer ?',['le G de l’ancien brin','le T du nouveau brin','l’un ou l’autre, au hasard'],1,'Oui. L’ancien brin est l’original : il sert de modèle pour corriger la copie.','Ce sera le T du nouveau brin. L’ancien brin est l’original : il sert de modèle pour corriger la copie.',10]];
const LIGNES=[
['Hélicase','Elle brise les liaisons hydrogène entre les bases. Les deux brins se séparent à la fourche de réplication.','Chaque brin peut servir de modèle.','Les deux brins'],
['Protéines fixatrices (SSB) et gyrase','Les protéines fixatrices se posent sur les brins séparés. En avant de la fourche, la gyrase relâche la tension.','Les brins restent ouverts et l’hélice ne se bloque pas.','Les deux brins'],
['Primase','Elle pose une amorce : un court morceau d’ARN, avec un bout 3′ libre.','La polymérase a un point de départ.','Les deux brins'],
['ADN polymérase III','Elle place en face de chaque base le nucléotide complémentaire, et l’attache au bout 3′. Chaque nucléotide perd deux phosphates.','Le nouveau brin s’allonge de 5′ vers 3′.','Les deux brins'],
['ADN polymérase III','Elle suit la fourche et copie sans s’arrêter.','Une seule amorce suffit.','Brin directeur'],
['Primase et ADN polymérase III','La copie s’éloigne de la fourche. Elle se fait par morceaux : les fragments d’Okazaki.','L’autre brin est copié aussi, toujours de 5′ vers 3′.','Brin discontinu'],
['ADN polymérase I','Elle enlève l’ARN des amorces et met de l’ADN à la place.','La copie ne contient plus d’ARN.','Surtout le brin discontinu'],
['ADN ligase','Elle forme la dernière liaison phosphodiester entre deux fragments.','Les fragments deviennent un seul brin.','Surtout le brin discontinu'],
['ADN polymérase III','Elle recule, retire une base mal placée et met la bonne : c’est la relecture.','Il reste environ une erreur sur 10 millions de bases.','Les deux brins'],
['Enzymes de réparation, polymérase et ligase','Réparation des mésappariements : le morceau de nouveau brin qui porte l’erreur est enlevé, puis refait. Réparation par excision : une partie abîmée, par exemple par les UV, est coupée, puis refaite.','Il reste environ une erreur par milliard de bases.','Nouveau brin, ou brin abîmé']];

/* ---- the map ---- */
/* the ten steps, then three scenes to go further, with a letter instead of a number */
const FIN='telo',PLUS=['bilan','preuve','telo'],signeDe=i=>PLUS.includes(i)?'ABC'[PLUS.indexOf(i)]:i,BLOCS=[['Ouvrir','ouvrir',[1,2]],['Copier','copier',[3,4,5,6]],['Finir','finir',[7,8,9,10]],['Aller plus loin','plus',PLUS]],
 TAGS=['hélicase','gyrase','primase','pol. III','directeur','discontinu','pol. I','ligase','relecture','réparation','bilan','preuve','télomères'],STOP={},RANG=[...BLOCS.flatMap(b=>b[2])];
/* a step chosen on the map, in the table or in the quiz: the space bar must then pause the lesson, not press the same button again */
function choisir(id){aller(id,true);$('#lire').focus({preventScroll:true})}
for(const[n,c,l]of BLOCS){const b=el('div','bloc '+c);b.style.setProperty('--n',l.length);b.append(el('h2','',bi(n,EN.blocs[n])));const d=el('div','stops');for(const i of l){const r=RANG.indexOf(i),k=el('button','',`<b>${signeDe(i)}</b> <i>${bi(TAGS[r],EN.tags[r])}</i>`);k.type='button';nommer(k,(r<10?`Étape ${i} : `:'')+FILMS.fr.SC[i].titre,(r<10?`Step ${i}: `:'')+FILMS.en.SC[i].titre,['title']);nommer(k,`${signeDe(i)} ${TAGS[r]} : ${FILMS.fr.SC[i].titre}`,`${signeDe(i)} ${EN.tags[r]}: ${FILMS.en.SC[i].titre}`,['aria-label']);k.onclick=()=>choisir(i);STOP[i]=k;d.append(k)}b.append(d);$('#carte').append(b);b.liste=l;b.k=c}

/* ---- pictures drawn here: a soft shadow and a glow ---- */
function rond(n,f){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),q=g.createRadialGradient(128,128,0,128,128,128);f(q);g.fillStyle=q;g.fillRect(0,0,256,256);c.naturalWidth=c.naturalHeight=256;D.IMG[n]=c}
rond('ombre',q=>{for(let i=0;i<=10;i++){const r=i/10;q.addColorStop(r,`rgba(27,22,51,${(1-r*r)**2.2})`)}});
rond('halo',q=>{for(let i=0;i<=10;i++){const r=i/10;q.addColorStop(r,`rgba(255,200,40,${.85*(1-r)**1.7})`)}});
const pret=Promise.all([document.fonts.load('700 20px Libre Franklin'),document.fonts.load('500 20px Libre Franklin'),...Object.entries(IMAGES).map(([n,b])=>new Promise(r=>{const i=new Image;i.onload=i.onerror=()=>{D.IMG[n]=i;r()};i.src=MEDIA+b}))]);

/* ---- size ---- */
const boite=$('#lecteur'),toile=$('#c');D.g=toile.getContext('2d');let finesse=2;const ANCIEN=!(window.CSS&&CSS.supports&&CSS.supports('aspect-ratio','16/9')); // Safari before 15
function taille(){const haut=!FILM&&innerWidth/innerHeight<1.02;boite.classList.toggle('haut',haut);if(ANCIEN)boite.style.height=haut||FILM||document.webkitFullscreenElement?'':boite.offsetWidth*9/16+'px';const q=boite.getBoundingClientRect();boite.classList.toggle('serre',!haut&&!FILM&&q.width<940);boite.classList.toggle('mini',!haut&&!FILM&&q.width<760);boite.style.setProperty('--u',(haut?Math.max(.86,Math.min(q.width/390,q.height/780)):Math.min(q.width/1920,q.height/1080))+'px');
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
function lire(){commence=true;$('#depart').hidden=true;fermer();if(t>=TOTAL-.1)t=0;joue=true;plancher=t;dernier=performance.now();muet=0;attente=0;if(predire(t))return;if(voix()){placer(t);son.playbackRate=vitesse;const p=son.play();if(p)p.catch(()=>{})}boutons();encore()}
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
function peindre(){draw(t);const s=sceneDe(t);if(s.id!==ici){ici=s.id;if(commence)garder(ici);const n=typeof ici==='number'&&ici>0,m=n||PLUS.includes(ici);$('#num').hidden=!m;$('#num').textContent=m?signeDe(ici):'';$('#nom').textContent=s.titre;toile.setAttribute('aria-label',(n?LG==='en'?`Step ${ici}: `:`Étape ${ici} : `:'')+s.titre);phrase=-1}
 let i=0;s.beats.forEach((b,j)=>{if(t>=b.t0+(j?.02:.25))i=j});const p=ici+'_'+i;if(p!==phrase){phrase=p;const c=$('#phrase');c.innerHTML=riche(lignes(s.beats[i].txt));c.classList.remove('entre');void c.offsetWidth;c.classList.add('entre');ajuster()}
 const pos=RANG.indexOf(ici);RANG.forEach((id,r)=>{const b=STOP[id],q=(r<pos?'fait ':'')+(r===pos?'ici ':'');if(b.className!==q.trim())b.className=q.trim();if(r===pos)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');b.lastChild.classList.toggle('vu',r<=pos)});pari()
 const plan=ici===0&&t>SC[0].beats[4].t0;for(const b of document.querySelectorAll('.bloc'))b.classList.toggle('ici',b.liste.includes(ici)||(plan&&b.k!=='plus'&&t>FILMS[LG].dit(0,4,...{ouvrir:['ouvrir','open'],copier:['copier','open, copy'],finir:['finir','finish']}[b.k],-.25)))}
function boutons(){$('#lireT').innerHTML=joue?'Pause':t>=TOTAL-.1?bi('Revoir','Replay'):commence?bi('Continuer','Continue'):bi('Lecture','Play');$('#ico').setAttribute('d',joue?'M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z':'M7 4.5v15l12.5-7.5z');$('#lire').classList.toggle('appel',ouverte===1)}

/* ---- the place where the student stopped is kept in this browser, and offered the next time ---- */
const PLACE='replication-place';function garder(id){try{id?localStorage.setItem(PLACE,id):localStorage.removeItem(PLACE)}catch(e){}}
function proposer(){let id=null;try{id=localStorage.getItem(PLACE)}catch(e){}if(id&&!isNaN(id))id=+id;if(!id||!SC[id])return;const b=$('#reprise');b.innerHTML=typeof id==='number'?bi(`Reprendre à l’étape ${id}`,`Continue from step ${id}`):{bouts:bi('Reprendre à 5′ et 3′','Continue from 5′ and 3′'),bilan:bi('Reprendre au bilan','Continue from the big picture'),preuve:bi('Reprendre à la preuve','Continue from the evidence'),telo:bi('Reprendre aux télomères','Continue from the telomeres')}[id];b.onclick=()=>choisir(id);b.hidden=false}

/* ---- predictions ---- The answer of the student stays in a corner of the picture until the picture gives the right one. Nothing is said right or wrong before that */
const PARIS={};for(const p of PREDIS)p.quand={fr:p[4](FILMS.fr),en:p[4](FILMS.en)};
function pari(){const e=$('#pari');let q=null;for(const p of PREDIS){const[a,b]=p.quand[LG];if(PARIS[p[0]]!=null&&t>=a&&t<b+6&&SC[sceneDe(a+.01).id]===SC[sceneDe(t).id])q=p}
 const c=q?q[0]+PARIS[q[0]]+(t>=q.quand[LG][1]):'';if(e.dataset.c===c)return;e.dataset.c=c;e.hidden=!q;if(!q)return;const i=PARIS[q[0]],vu=t>=q.quand[LG][1],ok=i===q[3];e.className='pari'+(vu?ok?' ok':' non':'');e.innerHTML=(vu?ok?bi('Bien vu :','Well spotted:'):bi('Surprise ! Réponse :','Surprise! Answer:'):bi('Ta prédiction :','Your prediction:'))+' '+(j=>deux(q[2][j],EN.predis[q[0]][1][j]))(vu?q[3]:i)}
/* called by the clock: true when the lesson has to stop here to ask for a prediction */
function predire(avant){if(!$('#oQuestions').checked)return false;for(const p of PREDIS){const a=p.quand[LG][0];if(avant<a+.02&&t>=a&&PARIS[p[0]]==null&&!SAUTES.has(p[0])){t=a+.001;peindre();arret();ouverte=2;const e=EN.predis[p[0]],q=panneau(`<b class="pre">${bi('Prédis','Predict')}</b> `+deux(p[1],e[0]),'',p[2].map((c,i)=>[deux(c,e[1][i]),()=>{PARIS[p[0]]=i;fermer();lire()}]));q.classList.add('predis');boutons();return true}}return false}
/* ---- end of a step: a question, or a simple pause ---- */
const lie=s=>s.replace(/(\d) (?=\d{3}(?!\d))/g,'$1\u202f').replace(/(\d′) (vers|to|et|and) (?=\d′)/g,'$1\u00a0$2\u00a0').replace(/[^\s<>]+-(?:t-)?(?:il|elle|ils|elles|on)(?![\wà-ÿ])|\d′-[A-Z]+-\d′/g,'<span style="white-space:nowrap">$&</span>');   // no line break inside "faut-il", "3′-TACG-5′", "5′ vers 3′" or "100 000"
const signe=s=>s.replace(/⁺/g,'<sup>+</sup>').replace(/⁻/g,'<sup>−</sup>').replace(/₂/g,'<sub>2</sub>'),deux=(fr,en)=>bi(lie(typo(fr)),lie(en));   // the same words in both languages
function fermer(){ouverte=false;$('#question').hidden=true;$('#question').innerHTML='';$('#question').classList.remove('predis')}
const descendre=q=>()=>{if(document.fullscreenElement)document.exitFullscreen();setTimeout(()=>montrer($(q)),60)};
function terminer(){t=TOTAL-.03;garder(null);panneau(bi(typo(`La leçon est terminée. À toi de jouer : six activités et ${QUIZ.length} questions t’attendent plus bas.`),`The lesson is over. Your turn: six activities and ${QUIZ.length} questions are waiting further down.`),'',[[bi('Faire les activités','Do the activities'),descendre('#legendeS'),'suite'],[bi('Répondre aux questions','Answer the questions'),descendre('#fin')],[bi('Revoir la leçon','Watch the lesson again'),()=>aller(0,true)]]);boutons()}
const versSuite=n=>n==null?bi('Terminer la leçon','Finish the lesson'):n==='bilan'?bi('Voir le bilan','See the big picture'):n==='preuve'?bi('Voir la preuve','See the evidence'):n==='telo'?bi('Voir le bout des chromosomes','See the ends of chromosomes'):bi(`Passer à l’étape ${n}`,`Go to step ${n}`);
function finEtape(id){
 if($('#oQuestions').checked&&QUESTIONS[id]){demander(id);return}
 if(id===FIN){terminer();return}
 if($('#oPause').checked){ouverte=1;boutons();return}
 aller(suivante(id),true)}
function panneau(texte,cl,choix){ouverte=2;const q=$('#question');q.innerHTML='';q.append(el('p',cl,signe(texte)));const d=el('div','choix');for(const[n,f,c]of choix){const b=el('button',c||'',signe(n));b.type='button';if(f)b.onclick=()=>f(b);else b.disabled=true;d.append(b)}q.append(d);q.hidden=false;return q}
function demander(id){const[qu,ch,bon,oui,non]=QUESTIONS[id],[qu2,ch2,oui2,non2]=EN.questions[id],faux=new Set;const n=suivante(id),suite=[versSuite(n),()=>n==null?terminer():aller(n,true),'suite'],revoir=[typeof id==='number'?bi('Revoir l’étape','Watch the step again'):bi('Revoir l’explication','Watch the explanation again'),()=>aller(id,true)];
 const poser=(m,cl)=>panneau(m,cl,ch.map((c,i)=>[deux(c,ch2[i]),faux.has(i)?null:()=>{if(i===bon){const q=panneau(deux(oui,oui2),'ok',[suite,revoir]);q.querySelector('button').focus({preventScroll:true})}else{faux.add(i);poser(deux(non,non2),'non')}},faux.has(i)?'faux':'']));poser(deux(qu,qu2),'');boutons()}

/* ---- controls ---- */
/* the student does not want to guess: the prediction that is open is not asked again */
const sauter=()=>{for(const p of PREDIS)if(Math.abs(p.quand[LG][0]-t)<.1&&PARIS[p[0]]==null)SAUTES.add(p[0])},SAUTES=new Set;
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
$('#revoirBouts').onclick=()=>{montrer(boite);choisir('bouts')};
LIGNES.forEach((l,i)=>{const n=i+1,c=n<3?'#ffb79d':n<7?'#cbb5ff':'#ffd35c',r=el('tr','',`<td><button type="button" style="--c:${c}">${n}</button></td>`+l.map((q,j)=>`<td>${signe(deux(q,EN.lignes[i][j]))}</td>`).join('')),k=r.querySelector('button');nommer(k,`Voir l’étape ${n}`,`Watch step ${n}`);k.onclick=()=>{montrer(boite);choisir(n)};$('#lignes').append(r)});
/* the questions, ten at a time: the first ten of QUIZ, then the missed ones come back (with their choices in another order), followed by new ones, until every answer is right */
let points,faits,serie,numero=0;const VUES=new Set,REUSSIES=new Set,pl=n=>n>1?'s':'';
function poserQuiz(){const reste=[...QUIZ.keys()].filter(n=>!REUSSIES.has(n)),revues=reste.filter(n=>VUES.has(n));serie=[...revues,...reste.filter(n=>!VUES.has(n))].slice(0,10);points=faits=0;numero++;const r=Math.min(10,revues.length),v=serie.length-r,N=QUIZ.length;$('#quiz').innerHTML='';$('#score').textContent='';
 $('#serie').innerHTML=numero===1?deux(`${N} questions en tout, dix à la fois. Celles que tu manques reviennent plus tard.`,`${N} questions in all, ten at a time. The ones you miss come back later.`):deux(`<b>Série ${numero} :</b> ${r?`${r} question${pl(r)} à revoir`+(v?`, puis ${v} nouvelle${pl(v)}`:''):`${v} nouvelle${pl(v)} question${pl(v)}`}. Réussies jusqu’ici : ${REUSSIES.size} sur ${N}.`,`<b>Set ${numero}:</b> ${r?`${r} question${pl(r)} to review`+(v?`, then ${v} new one${pl(v)}`:''):`${v} new question${pl(v)}`}. Right so far: ${REUSSIES.size} out of ${N}.`);
 serie.forEach((n,rang)=>{const[q,ch,bon,oui,non,voir]=QUIZ[n],[q2,ch2,oui2,non2]=EN.quiz[n],f=el('fieldset','',`<legend>${rang+1}. ${signe(deux(q,q2))}</legend>`),d=el('div','choix'),dit=el('p','dit'),o=[...ch.keys()];f.dataset.n=n;dit.setAttribute('role','status');if(VUES.has(n))for(let i=o.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}
  for(const i of o){const b=el('button','',signe(deux(ch[i],ch2[i])));b.type='button';b.dataset.i=i;b.onclick=()=>{const ok=i===bon;for(const x of d.children){x.disabled=true;if(+x.dataset.i===bon)x.className='bon';else if(x===b)x.className='faux'}VUES.add(n);if(ok)REUSSIES.add(n);dit.innerHTML=signe(ok?deux(oui,oui2):deux(non,non2));dit.style.color=ok?'var(--good)':'var(--bad)';
    if(!ok){const lire_=/^#/.test(voir),r=el('button','',lire_?bi('Relire cette partie','Read that part again'):voir>0?bi(`Revoir l’étape ${voir}`,`Watch step ${voir} again`):{0:bi('Revoir le début','Watch the beginning again'),bouts:bi('Revoir l’explication','Watch the explanation again'),bilan:bi('Revoir le bilan','Watch the big picture again'),preuve:bi('Revoir la preuve','Watch the evidence again'),telo:bi('Revoir le bout des chromosomes','Watch the ends of chromosomes again')}[voir]);r.type='button';r.style.marginLeft='12px';r.onclick=()=>{if(lire_)return montrer($(voir));montrer(boite);choisir(voir)};dit.append(' ',r)}
    points+=ok;faits++;if(faits===serie.length)resultat()};d.append(b)}f.append(d,dit);$('#quiz').append(f)})}
function resultat(){const n=serie.length,tout=REUSSIES.size===QUIZ.length,moitie=points>n*.6;$('#score').innerHTML=deux(`Résultat : ${points} sur ${n}. ${tout?`Bravo ! Tu as réussi les ${QUIZ.length} questions : tu maîtrises la réplication de l’ADN.`:points===n?'Parfait !':moitie?'Bon travail ! Revois les étapes où tu as hésité.':'Regarde la leçon encore une fois, puis réessaie.'}`,`Result: ${points} out of ${n}. ${tout?`Well done! You have answered all ${QUIZ.length} questions correctly: you have mastered DNA replication.`:points===n?'Perfect!':moitie?'Good work! Go back to the steps where you hesitated.':'Watch the lesson once more, then try again.'}`);
 const e=el('button','',tout?bi('Recommencer les questions','Start the questions again'):bi('Série suivante','Next set'));e.type='button';e.onclick=()=>{if(tout){VUES.clear();REUSSIES.clear();numero=0}poserQuiz();montrer($('#fin'));$('#quiz button').focus({preventScroll:true})};$('#score').append(' ',e)}
poserQuiz();

/* ---- start ---- */
window.seek=x=>{t=x;peindre()};window.DUREE=TOTAL;if(!FILM)proposer();traduirePage();
addEventListener('resize',taille);document.addEventListener('fullscreenchange',()=>setTimeout(taille,50));if(window.ResizeObserver)new ResizeObserver(()=>taille()).observe($('#scene'));
taille();pret.then(()=>{D.cache.clear();taille();boutons();window.PRET=true});
