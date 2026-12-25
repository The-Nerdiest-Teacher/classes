/* The lesson itself: what is on the picture at every moment.
   The clock comes from the narration. The whole file is one function: page.js calls it once for each language, because the English sentences do not last as long as the French ones. LG is 'fr' or 'en'.
   dit(step, sentence, 'French words', 'English words'): the moment when these words are said. A number after them moves it, in seconds.
   at(step, sentence, f): the moment when a fraction f of that sentence has been read. f counts along the French sentence. In English, q.rep gives the pairs [part of the French sentence, part of the English one] where both say the same thing, and q.df is the French length, for what goes on before or after the sentence.
   Write the labels in French: D.mot finds the English ones in en.js. When the order of the words changes, write both: _('en français','in English') */
function creerFilm(TEXTE,LG){
const _=(fr,en)=>LG==='en'?en:fr;
const LEAD0=1.15,LEAD=.3,SC={};let TOTAL=0;
for(const s of TEXTE){s.t0=TOTAL;s.beats.forEach((b,i)=>{b.t0=TOTAL;b.on=TOTAL+(i?LEAD:LEAD0);b.off=b.on+b.d;TOTAL=b.off+b.pad});s.t1=TOTAL;SC[s.id]=s}
const plat=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,''),DITS={};
/* q.m: the words of the sentence as they were spoken, each with its time */
function motDit(q,m){const v=plat(m);let s='';const d=[];for(const[w,t]of q.m){d.push([s.length,t]);s+=plat(w)}const i=s.indexOf(v);if(i<0)throw Error('mot absent : '+m+' | '+q.m.map(w=>w[0]).join(' '));let r=0;for(const[a,t]of d)if(a<=i)r=t;return r}
const dit=(s,b,fr,en,d=0)=>{const k=s+'_'+b+fr;if(DITS[k]===undefined){const q=SC[s].beats[b];DITS[k]=q.on+motDit(q,_(fr,en))}return DITS[k]+d};
const at=(s,b,f=0)=>{const q=SC[s].beats[b],r=q.rep;if(!r)return q.on+f*q.d;if(f<=0)return q.on+f*q.df;if(f>=1)return q.on+q.d+(f-1)*q.df;let i=1;while(r[i][0]<f)i++;const[a,c]=r[i-1],[e,g]=r[i];return q.on+q.d*(c+(g-c)*(f-a)/(e-a))};
/* visible from a to z. At the end of a step the picture stops 0.03 s before the next step, for the question: what must stay visible then fades out after that (z = start of the next step + d) */
const show=(t,a,z,d=.45)=>seg(t,a,a+d)*(z==null?1:1-seg(t,z-d,z));
const lin=(t,a,b)=>{const x=cl((t-a)/(b-a)),e=.14;return x<e?x*x/(2*e)/(1-e):x>1-e?1-(1-x)*(1-x)/(2*e)/(1-e):(x-e/2)/(1-e)}; // steady speed, soft start and stop
/* value that goes through key points: [time0, time1, value reached, steady?] */
const keys=(t,v,K)=>{for(const[a,b,w,s]of K){if(t<=a)break;v=L(v,w,(s?lin:seg)(t,a,b))}return v};

/* ---- proteins: picture, width of the picture in units, colour of the name plate, name, what it does, short name and verb for the list on the right ---- */
const ENZ={
 helicase:{w:3.8,c:'#86e0d7',n:'Hélicase',r:'sépare les deux brins',k:'Hélicase',v:'ouvre'},
 ssb:{w:2.6,c:'#cdd5e6',n:'Protéines fixatrices (SSB)',r:'gardent les brins séparés',k:'Fixatrices',v:'tiennent'},
 gyrase:{w:6.0,c:'#bfe59a',n:'Gyrase (une topoisomérase)',r:'relâche la tension de l’hélice',k:'Gyrase',v:'détend'},
 primase:{w:4.6,c:'#ffb3d9',n:'Primase',r:'pose une amorce d’ARN',k:'Primase',v:'amorce'},
 pol3:{w:6.6,c:'#c3b2ff',n:'ADN polymérase III',r:'copie : ajoute les nucléotides',q:'refait le morceau enlevé',k:'Polymérase III',v:'copie'},
 pol1:{w:5.8,c:'#a5defa',n:'ADN polymérase I',r:'remplace l’ARN par de l’ADN',q:'refait le morceau enlevé',k:'Polymérase I',v:'remplace'},
 ligase:{w:5.0,c:'#ffb0a6',n:'ADN ligase',r:'colle les fragments',q:'referme la coupure',k:'Ligase',v:'colle'},
 repare:{w:6.2,c:'#e9c4a2',n:'Enzymes de réparation',r:'trouvent et enlèvent les erreurs',k:'Réparation',v:'enlève l’erreur',m:'répare'},
 telomerase:{w:6.2,c:'#ffd766',n:'Télomérase',r:'rallonge les télomères',k:'Télomérase',v:'rallonge'}};

/* ---- the DNA. One nucleotide every DX, the two strands at R above and below the middle ---- */
const DX=.62,R=.95,HL=2.25,RAMP=8,TW=.62;
const COMP={A:'T',T:'A',G:'C',C:'G'},LEN={A:.92,G:.92,T:.62,C:.62,U:.62},rna=b=>b=='T'?'U':b;
/* letters of the upper old strand. Positions 0-2 (primer), 3-6 (first copy) and 41 (the mistake, facing a G) are chosen. */
const SEQ=(()=>{const base='ATGCCGTATTGACCGATAGCTTACGGATCAGTCATGGCATTCAGCGTACTAGGTCAACGTGATTCGCTAAGTC',q={};for(let n=-70;n<100;n++)q[n]=base[((n%73)+73)%73];Object.assign(q,{0:'C',1:'A',2:'G',3:'T',4:'G',5:'A',6:'C',39:'T',40:'A',41:'G',42:'C',43:'T',44:'A',26:'A',27:'C',28:'T'});return q})();
const TUBE={o:['#1b2a7c','#3550c8','#7e95f4'],n:['#bd5200','#ff8a1f','#ffc488'],r:['#960d58','#e0308c','#ff94c9']};

/* ---- moments of the story ---- */
const T={
 loupe:[at('bouts',1,.35),at('bouts',1,.58)],num:[.62,.70,.78,.86,.93].map(f=>at('bouts',2,f)),oh:at('bouts',3,.80),chaine:[at('bouts',4,-.08),at('bouts',4,.24)],lie:[at('bouts',4,.50),at('bouts',4,.90)],fins:[dit('bouts',5,'le bout cinq','the five'),dit('bouts',5,'le bout trois','The three')],
 bulle:[dit(1,1,'ouvre','opens',-.1),dit(1,1,'bulle','bubble',.5)],suis:[dit(1,1,'Suivons','Let’s',-.05),at(1,2,-.06)],entre:[at(1,2,-.06),at(1,2,.10)],ouvre:[at(1,2,.12),at(1,2,1.08)],
 ssb:at(2,0,.50),tord:[at(2,1,.04),at(2,1,.42)],gyr:at(2,1,.52),detend:[at(2,1,.72),at(2,1,1.12)],
 essai:[at(3,0,.05),at(3,0,.98)],prim:at(3,1,.06),amorce:[at(3,1,.48),at(3,1,1.12)],
 pol:at(4,0,-.12),ajout1:[at(4,0,.34),at(4,0,1.12)],gros:[SC[4].beats[1].t0+.1,SC[4].beats[2].t0+.35],arrime:at(4,1,.44),perd:[at(4,1,.56),at(4,1,.86)],ajout2:[at(4,2,.10),at(4,2,.62)],
 suit:[at(5,0,.18),at(5,1,.72)],
 f1p:SC[6].beats[1].t0-.35,f1:[SC[6].beats[1].t0+2.35,SC[6].beats[2].t0-.15],fork2:[at(6,2,-.02),at(6,2,.42)],f2p:at(6,2,.40),f2:[at(6,2,.86),at(6,2,1.36)],fork3:[SC[6].beats[3].t0+.05,at(6,3,.26)],f3p:at(6,3,.20),f3:[at(6,3,.52),at(6,3,.92)],
 pol1:at(7,1,-.05),rempl:[at(7,1,.26),at(7,1,1.18)],
 lig:at(8,0,.02),scelle:at(8,0,.50),
 faux:at(9,0,.60),recule:at(9,1,.04),retire:at(9,1,.30),remet:at(9,1,.62),
 deux:[at('bilan',2,.38),at('bilan',2,.80)],
 ...tempsScenes()};
const HITS=[T.essai[0]+(T.essai[1]-T.essai[0])*.5];
const FRAG=[{a:18,z:1,p:T.f1p,m:T.f1},{a:28,z:19,p:T.f2p,m:T.f2},{a:38,z:29,p:T.f3p,m:T.f3}];
for(const f of FRAG)f.e=t=>keys(t,f.a+1.5,[[f.p+.75,Math.max(f.p+1.5,f.m[0]-.35),f.a-2,1],[...f.m,f.z,1]]);
/* colours of the background */
const PHASE=[['#ffe9df',SC[0].t0],['#ffe3d6',SC[1].t0],['#ece5ff',SC[3].t0],['#fff1c4',SC[7].t0],['#e4f6ea',SC.bilan.t0],['#e2eefb',SC.preuve.t0],['#efe9fc',SC.telo.t0]];
const REPRISE=at(9,1,1.15)+.6;                                             // step 9: from here the copy goes on normally
/* the list on the right: when each tool comes in. TOURS: which one is at work */
const OUTILS=[['helicase',T.entre[0]+.3,SC[2].t0],['ssb',T.ssb,SC[2].beats[1].t0],['gyrase',T.gyr,SC[3].t0],['primase',T.prim,SC[4].t0-.3],['pol3',T.pol,SC[6].t0-.1],['pol1',T.pol1,SC[8].t0-.1],['ligase',T.lig,SC[9].t0-.1],['repare',T.rep.entre+.3,T.rep.pol]];
const TOURS=[...OUTILS.map(o=>[...o]),['pol3',T.essai[0],T.essai[1]+.2],['primase',T.f1p,T.f1[0]-.8],['pol3',T.f1[0]-.8,T.fork2[0]],['helicase',T.fork2[0],T.f2p],['primase',T.f2p,T.f2[0]-.7],['pol3',T.f2[0]-.7,SC[7].t0],['pol3',SC[9].t0+.2,SC[10].t0-.1],['pol3',T.rep.pol+.2,T.rep.lig],['ligase',T.rep.lig+.2,T.rep.nom-.35],['repare',T.exc.entre+.2,T.exc.pol],['pol1',T.exc.pol+.2,T.exc.lig],['ligase',T.exc.lig+.2,T.exc.nom-.35]];

/* fork position: the pairs before Fr are open. Fl is the other fork, far to the left */
const Fr=t=>keys(t,-14,[[...T.bulle,-9],[...T.ouvre,15,1],[...T.suit,27,1],[...T.fork2,37,1],[...T.fork3,47,1],[SC[9].t0,SC[9].t0+1.2,58]]);
const Fl=t=>keys(t,-14,[[...T.bulle,-19]]);
/* last nucleotide of the leading strand */
const lead=t=>keys(t,-1.5,[[...T.amorce,2,1],[...T.ajout1,4,1],[...T.ajout2,6,1],[...T.suit,18,1],[...T.fork2,28,1],[...T.fork3,38,1],[SC[9].t0+.7,at(9,0,.22),40],[at(9,1,1.15),at(9,1,1.4),43,1]]);

/* camera: nucleotide in the middle, height, zoom */
function camera(t){const s=SC,k=(v,i)=>keys(t,v,[
 [...T.suis,[8.5,.50,.90][i]],
 [s[2].beats[1].t0-.3,s[2].beats[1].t0+.9,[10.7,.50,.90][i]],
 [s[3].t0-.1,s[3].t0+1.3,[4.8,1.85,1.22][i]],
 [s[5].t0-.1,s[5].t0+1.3,[8.5,.50,.90][i]],
 [...T.suit,[20.3,.50,.90][i],1],
 [...T.fork2,[30.3,.50,.90][i],1],
 [...T.fork3,[39.6,.50,.90][i],1],
 [s[7].t0-.1,s[7].t0+1.4,[28.0,-2.15,1.42][i]],
 [s[9].t0-.1,s[9].t0+1.5,[41.0,2.35,1.42][i]]]);return[k(-14,0)+(vert?1.6*seg(t,...T.suis)+1.9*seg(t,s[2].beats[1].t0-.3,s[2].beats[1].t0+.9)*(1-seg(t,s[3].t0-.1,s[3].t0+1.3))-1.6*seg(t,s[3].t0-.1,s[3].t0+1.3)*(1-seg(t,s[5].t0-.1,s[5].t0+1.3))-(4.2*seg(t,s[6].t0-.1,s[6].t0+1.2)+2.7*seg(t,...T.fork3))*(1-seg(t,s[7].t0-.1,s[7].t0+1.4))-3.0*seg(t,s[7].t0-.1,s[7].t0+1.4)*(1-seg(t,s[9].t0-.1,s[9].t0+1.5))-1.6*seg(t,s[9].t0-.1,s[9].t0+1.5):0),k(0,1),k(.46,2)*(vert?1-.08*seg(t,...T.fork3)*(1-seg(t,s[7].t0-.1,s[7].t0+1.4)):1)]}

/* phase of the lesson, for the colours */
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function ground(t){let c=hx(PHASE[0][0]);for(const[h,a]of PHASE.slice(1)){const k=seg(t,a-.2,a+.9);if(k>0)c=c.map((v,i)=>L(v,hx(h)[i],k))}return`rgb(${c.map(Math.round)})`}

/* ---- the two ways of measuring the picture: "hud" for labels and lists, "world" for the DNA seen by the camera ---- */
let vert=false,U=90,HX=0,HY=0,V={u:90,ox:0,oy:0};
const liste=t=>seg(t,SC[1].t0+.2,SC[1].t0+.9)*(1-seg(t,SC.bilan.t0,SC.bilan.t0+.5));
function layout(t){const w=D.W,h=D.H;vert=w/h<1.35;U=vert?Math.min(h/11.6,w/11.2):Math.min(h/8.35,w/21);HX=w/2-(vert?0:1.95*liste(t)*U);HY=h/2-(vert?.35*liste(t)*U:0);hud()}
function hud(){D.u=U;D.ox=HX;D.oy=HY}
function world(n,y,z){if(vert)z*=.80;V={u:U*z,ox:HX-n*DX*U*z,oy:HY+y*U*z};D.u=V.u;D.ox=V.ox;D.oy=V.oy}
const back=()=>{D.u=V.u;D.ox=V.ox;D.oy=V.oy};
const P=(x,y)=>[(V.ox+x*V.u-HX)/U,(HY-(V.oy-y*V.u))/U];            // world -> hud

/* ---- place of every nucleotide ---- */
const sm=u=>{u=cl(u);return u*u*(3-2*u)};
let tw=TW,mou=1;                                                     // twist, and how far the open strands stand apart
const lift=(n,F,G)=>{const a=F-n,b=n-G,k=5,h=Math.max(k-Math.abs(a-b),0)/k;return HL*mou*sm((Math.min(a,b)-h*h*k/4)/RAMP)};
function geo(n,s,F,G,turn=0){const d=Math.max(n-F,G-n);
 if(d>=0){const e=d-1.5,a=(e<0?0:e<3?e*e/6:e-1.5)*tw*(n>F?1:-1)+turn;return{x:n*DX,y:s*R*Math.cos(a),nx:0,ny:-s,c:Math.cos(a),z:s*Math.sin(a)}}
 const m=(lift(n+.05,F,G)-lift(n-.05,F,G))/(.1*DX),l=Math.hypot(1,m);
 return{x:n*DX,y:s*(R+lift(n,F,G)),nx:m/l,ny:-s/l,c:1,z:0}}
const face=(g,o={})=>({x:g.x+g.nx*2*R,y:g.y+g.ny*2*R,nx:-g.nx,ny:-g.ny,c:1,z:0,...o});  // place across from g

/* ---- drawing strands. An item: place, direction toward the partner, letter b, kind k (o old, n new, r RNA), link to the item before (lk) ---- */
function strands(S,pairs,al=1,letters=1){const g=D.g,u=D.u;
 const run=(front)=>{for(const s of S){let r=[];const flush=()=>{if(r.length)tube(r,al);r=[]};for(let i=0;i<s.length;i++){const q=s[i],p=s[i-1],ok=(q.z>=-.02)===front&&q.al!==0;if(!ok){flush();continue}
   if(r.length&&(q.k!==r[0].k||!q.lk||(q.al??1)!==(r[0].al??1)))flush();q.pr=q.lk?p:null;q.nx_=s[i+1]&&s[i+1].lk?s[i+1]:null;q.pp=q.lk&&p.lk?s[i-2]:null;q.nn=q.nx_&&s[i+2]&&s[i+2].lk?s[i+2]:null;r.push(q)}flush()}};
 run(false);
 for(const s of S)for(const q of s){const a=(q.al??1)*al;if(a<.02||Math.abs(q.c)<.06)continue;const v=q.ny*q.c,d=v<0,n=LEN[q.b],m=(.10+n/2)*q.c,X=q.x+q.nx*m,Y=q.y+q.ny*m,sg=Math.sign(q.c)||1,nx=q.nx*sg,ny=q.ny*sg,ro=(d?Math.atan2(nx,-ny):Math.atan2(-nx,ny))+(q.ro||0);q.X=X;q.Y=Y;D.pic(q.b+(d?'d':'u'),X,Y,.8,a,Math.abs(ro)<.004?0:ro,Math.abs(q.c))}
 if(D.temoin)D.temoin(pairs);g.strokeStyle=INK;g.lineCap='round';g.lineWidth=Math.max(1,.05*u);for(const[a,b,k=1]of pairs){const c=Math.min(Math.abs(a.c),Math.abs(b.c)),A=al*k*(a.al??1)*(b.al??1)*seg(c,.25,.6);if(A<.02)continue;const e=q=>{const m=(.10+LEN[q.b])*q.c;return[q.x+q.nx*m,q.y+q.ny*m]},p=e(a),r=e(b),three=a.b=='G'||a.b=='C',tx=-a.ny,ty=a.nx;g.globalAlpha=A;g.beginPath();for(const o of three?[-.15,0,.15]:[-.09,.09]){const ax=p[0]+tx*o,ay=p[1]+ty*o,bx=r[0]+tx*o,by=r[1]+ty*o;g.moveTo(D.X(L(ax,bx,.22)),D.Y(L(ay,by,.22)));g.lineTo(D.X(L(ax,bx,.78)),D.Y(L(ay,by,.78)))}g.stroke()}
 run(true);
 if(letters){const px=.37*u;if(px>6){g.font=`700 ${px}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=INK;for(const s of S)for(const q of s){const a=(q.al??1)*al*seg(Math.abs(q.c),.62,.86)*letters;if(a<.03||q.X===undefined)continue;g.globalAlpha=a;g.fillText(q.b,D.X(q.X),D.Y(q.Y)+px*.05)}}}
 g.globalAlpha=1}
function tube(r,al){const g=D.g,u=D.u,q0=r[0],q1=r[r.length-1],a=al*(q0.al??1),P=[],K=TUBE[q0.k];if(a<.02)return;
 const mil=(a,b,c,d)=>{a=a||{x:2*b.x-c.x,y:2*b.y-c.y};d=d||{x:2*c.x-b.x,y:2*c.y-b.y};return[(9*(b.x+c.x)-a.x-d.x)/16,(9*(b.y+c.y)-a.y-d.y)/16]};
 const b0=r.length===1&&!q0.pr&&!q1.nx_?.31:.05,libre=(q,s)=>{const f=b0*DX;return[q.x+s*Math.abs(q.ny)*f,q.y-s*q.nx*Math.sign(q.ny)*f]};
 const dir=r.length>1?Math.sign(r[1].x-q0.x):(q0.pr?Math.sign(q0.x-q0.pr.x):q0.nx_?Math.sign(q0.nx_.x-q0.x):1);
 // points of the line, each with its place along the strand. Where the same strand goes on in another piece (behind or in front), the two pieces overlap by half a step: no crack between them
 const add=(p,d)=>P.push([p[0],p[1],P.length?P[P.length-1][2]+d:0]),suite=(a,b)=>a.k===b.k&&(a.al??1)===(b.al??1);
 if(q0.pr){if(suite(q0.pr,q0))add([q0.pr.x,q0.pr.y],0);add(mil(q0.pp,q0.pr,q0,q0.nx_),.5);add([q0.x,q0.y],.5)}else{add(libre(q0,-dir),0);add([q0.x,q0.y],b0)}
 for(const q of r.slice(1))add([q.x,q.y],1);
 if(q1.nx_){add(mil(q1.pr,q1,q1.nx_,q1.nn),.5);if(suite(q1.nx_,q1))add([q1.nx_.x,q1.nx_.y],.5)}else add(libre(q1,dir),b0);
 const N=P.length,trace=(ox,oy)=>{const X=i=>D.X(P[i][0])+ox,Y=i=>D.Y(P[i][1])+oy,G=(i,F)=>{if(i<1||i>N-2){const k=Math.max(1,i);return(F(k)-F(k-1))/(P[k][2]-P[k-1][2])}const h=P[i][2]-P[i-1][2],k=P[i+1][2]-P[i][2];return(h*h*(F(i+1)-F(i))+k*k*(F(i)-F(i-1)))/(h*k*(h+k))};
  g.beginPath();g.moveTo(X(0),Y(0));for(let i=1;i<N;i++){const h=(P[i][2]-P[i-1][2])/3;g.bezierCurveTo(X(i-1)+G(i-1,X)*h,Y(i-1)+G(i-1,Y)*h,X(i)-G(i,X)*h,Y(i)-G(i,Y)*h,X(i),Y(i))}};
 g.lineJoin='round';const W=.33*u,far=q0.z<-.02;for(const[c,w,o]of[[K[0],1,0],[K[1],.76,.04],[K[2],.22,.20]]){const ox=-W*o*.35,oy=-W*o,bord=(i,k)=>{g.moveTo(D.X(P[i][0])+ox,D.Y(P[i][1])+oy);g.lineTo(D.X(P[k][0])+ox,D.Y(P[k][1])+oy)};g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=W*w;g.lineCap='butt';trace(ox,oy);g.stroke();g.lineCap='round';g.beginPath();if(!q0.pr)bord(0,1);if(!q1.nx_)bord(N-1,N-2);g.stroke()}   // free ends are round
 // small arrow heads: the direction 5' to 3'
 if(!far){g.strokeStyle='#fff';g.lineWidth=Math.max(1,.055*u);g.lineCap='round';g.beginPath();for(const q of r)if(q.ch&&q.c>.8||q.ch&&q.c<-.8){const x=D.X(q.x),y=D.Y(q.y),h=.075*u*q.ch;g.moveTo(x-h,y-Math.abs(h)*1.1);g.lineTo(x+h*.7,y);g.lineTo(x-h,y+Math.abs(h)*1.1)}g.globalAlpha=a*.95;g.stroke()}g.globalAlpha=1}

/* a protein, with its shadow. st = 1 open, 0 closed */
function prot(n,x,y,al=1,o={}){if(al<.01)return;const w=ENZ[n].w*(o.z||1);D.pic('ombre',x+.25,y-.45,w*(n=='ssb'?1.0:1.12),al*(n=='ssb'?.18:.28));
 if(n=='helicase'){const f=((o.st||0)%1+1)%1*4,i=Math.floor(f),k=f-i;D.pic(n+i,x,y,w,al,o.ro||0);if(k>.02)D.pic(n+(i+1)%4,x,y,w,al*k,o.ro||0)}
 else if(n=='pol3'||n=='pol1'){D.pic(n+'0',x,y,w,al,o.ro||0);if(o.st>.02)D.pic(n+'1',x,y,w,al*o.st,o.ro||0)}else D.pic(n+'0',x,y,w,al,o.ro||0)}

/* ---- labels ---- */
function big(s,x,y,size,al,o={}){if(al<.01)return;const g=D.g;g.globalAlpha=al;g.fillStyle=o.c||INK;D.text(s,D.X(x),D.Y(y),size*D.u,o.w||700,o.al||'center');g.globalAlpha=1}
function card(x,y,w,h,al,c='#fff'){if(al<.01)return;const g=D.g,u=D.u;g.fillStyle='rgba(27,22,51,.13)';g.globalAlpha=al;D.rr(D.X(x-w/2),D.Y(y+h/2)+.09*u,w*u,h*u,.32*u);g.fill();g.fillStyle=c;D.rr(D.X(x-w/2),D.Y(y+h/2),w*u,h*u,.32*u);g.fill();g.globalAlpha=1}
/* the names of the two ends of a strand */
function bout(n,x,y,al,z=1){if(al<.02)return;const g=D.g,r=.33*z*Math.max(1,(vert?15:13)/(.36*D.u));g.globalAlpha=al;g.fillStyle=n==5?'#fff':INK;g.strokeStyle=INK;g.lineWidth=.055*D.u;g.beginPath();g.arc(D.X(x),D.Y(y),r*D.u,0,7);g.fill();g.stroke();g.fillStyle=n==5?INK:'#fff';D.text(n+'′',D.X(x)+.02*D.u,D.Y(y),r*1.12*D.u,750,'center');g.globalAlpha=1}
/* frame around a pair */
function cadre(x,y,w,h,al,c=GOLD){if(al<.02)return;const g=D.g,u=D.u;g.globalAlpha=al;for(const[k,q]of[['#fff',.17],[c,.095]]){g.strokeStyle=k;g.lineWidth=q*u;D.rr(D.X(x-w/2),D.Y(y+h/2),w*u,h*u,.24*u);g.stroke()}g.globalAlpha=1}
/* bracket under or over some nucleotides (hud units) */
function accolade(x0,x1,y,d,al,c=INK){if(al<.02)return;const g=D.g;g.globalAlpha=al;g.strokeStyle=c;g.lineWidth=.07*D.u;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(D.X(x0),D.Y(y+d));g.lineTo(D.X(x0),D.Y(y));g.lineTo(D.X(x1),D.Y(y));g.lineTo(D.X(x1),D.Y(y+d));g.stroke();g.globalAlpha=1}

/* a straight or turning piece of DNA for the opening and the end. kinds: kind of the upper and of the lower strand */
function helice(n0,n1,o={}){const A=[],B=[],Q=[];for(let n=n0;n<=n1;n++){const a=(o.tw??TW)*(n-(o.mid||0))+(o.turn||0),b=(o.seq||SEQ)[n],y=o.y||0,al=o.al?.(n)??1,c=Math.cos(a),z=Math.sin(a),h=Math.sign(((n%3)+3)%3==0?1:0);
  A.push({x:n*DX,y:y+R*c,nx:0,ny:-1,c,z,b,k:o.k?.[0]||'o',lk:n>n0,ch:-h,al});B.push({x:n*DX,y:y-R*c,nx:0,ny:1,c,z:-z,b:COMP[b],k:o.k?.[1]||'o',lk:n>n0,ch:h,al:o.alB?o.alB(n):al});Q.push([A[A.length-1],B[B.length-1],o.hb?.(n)??1])}return[[A,B],Q]}

/* ---- the DNA during the nine steps ---- */
const e7=t=>keys(t,29.2,[[...T.rempl,25.6,1]]);
const tilt=(n,s,t)=>{const g=geo(n,s,Fr(t),Fl(t));return Math.atan2(-s*-g.nx,Math.abs(g.ny))};
/* in a close-up the arm that is not studied fades out: the upper one in steps 7 and 8, the lower one in step 9 */
const cache=(s,t)=>s>0?seg(t,SC[7].t0,SC[7].t0+1)*(1-seg(t,SC[9].t0,SC[9].t0+1.1)):seg(t,SC[9].t0,SC[9].t0+1);
function adn(t){const F=Fr(t),G=Fl(t),a0=Math.floor(-V.ox/V.u/DX)-1,a1=Math.ceil((D.W-V.ox)/V.u/DX)+1,ha=1-cache(1,t),hb=1-cache(-1,t),A={},B={},LA=[],LB=[],pairs=[],lit=[],lag=[];
 for(let n=a0;n<=a1;n++){const h=((n%3)+3)%3==0?1:0;A[n]={...geo(n,1,F,G),al:ha,b:SEQ[n],k:'o',lk:n>a0,ch:-h};B[n]={...geo(n,-1,F,G),al:hb,b:COMP[SEQ[n]],k:'o',lk:n>a0,ch:h};LA.push(A[n]);LB.push(B[n]);const o=Math.max(n-F,G-n);if(o>-.4)pairs.push([A[n],B[n],seg(o,-.4,.5)])}
 // leading strand
 const e=lead(t);for(let i=0;i<=Math.ceil(e)+1&&i<60;i++){if(i<a0||i>a1)continue;if(i===41&&t>T.faux-1&&t<REPRISE)continue;const k=cl(e-(i-1));if(k<=0)break;const q=ez(k),f=face(A[i],{b:i<3?rna(COMP[SEQ[i]]):COMP[SEQ[i]],k:i<3?'r':'n',lk:i>0&&k>=1&&i>a0&&!(i===42&&k<1),ch:i%3==1?1:0,al:Math.min(1,k*3)});f.x+=2.1*(1-q);f.y-=1.0*(1-q);f.i=i;lit.push(f);if(k>=1)pairs.push([A[i],f])}
 // the mistake of step 9 and its correction
 if(t>T.faux-1&&t<REPRISE&&A[41]){const k=seg(t,T.faux-.8,T.faux),r=seg(t,T.retire,T.retire+.9),c=seg(t,T.remet-.35,T.remet+.35);
  if(k>0&&r<1){const f=face(A[41],{b:'T',k:'n',lk:k>=1&&r<=0,ch:0,al:Math.min(1,k*3)*(1-seg(r,.6,1))});f.x+=2.1*(1-k)+2.1*r;f.y-=1.0*(1-k)+1.5*r+(r>0?0:.10*k);f.ro=.13*k*Math.cos(t*2.2);f.i=41;lit.push(f)}
  if(c>0){const f=face(A[41],{b:'C',k:'n',lk:c>=1,ch:0,al:Math.min(1,c*3)});f.x+=2.1*(1-c);f.y-=1.0*(1-c);f.i=41;lit.push(f);if(c>=1)pairs.push([A[41],f])}}
 lit.sort((a,b)=>a.i-b.i);
 // the other strand, piece by piece, from right to left
 const E7=e7(t),part=i=>cl((i+1.1-E7)/1.2);for(let j=2;j>=0;j--){const f=FRAG[j],e=f.e(t);for(let i=f.a;i>=f.z;i--){const k=cl(i+1-e);if(k<=0)break;if(i<a0||i>a1)continue;const q=ez(k),R3=i>f.a-3;let g=face(B[i],{b:R3?rna(SEQ[i]):SEQ[i],k:R3?'r':'n',lk:i<f.a&&k>=1&&i<a1,ch:i%3==1?-1:0,al:Math.min(1,k*3)});g.x-=2.1*(1-q);g.y+=1.0*(1-q);
   if(j===1&&R3){const w=part(i);if(w>0){const out=ez(w*2),inn=ez(w*2-1);if(out<1){g.x-=.5*out;g.y+=1.9*out;g.al=1-out;g.lk=false;lag.push(g)}if(inn>0){g=face(B[i],{b:SEQ[i],k:'n',lk:inn>=1,ch:i%3==1?-1:0,al:Math.min(1,inn*3)});g.x+=.9*(1-inn);g.y+=1.9*(1-inn);lag.push(g);if(inn>=1)pairs.push([B[i],g])}continue}}
   if(j===1&&i>24&&i<28&&part(i+1)>0)g.lk=i===25&&t>=T.scelle;                // the RNA before it is leaving or gone: a cut, until the ligase closes it
   lag.push(g);if(k>=1)pairs.push([B[i],g])}}
 if(ha<1)for(const q of lit)q.al=(q.al??1)*ha;if(hb<1)for(const q of lag)q.al=(q.al??1)*hb;
 return{A,B,LA,LB,pairs,lit,lag,F,G,e}}

/* small proteins that hold the single strands */
function fixatrices(t,M){if(t<T.ssb)return;const F=M.F;for(const s of[1,-1])for(const n0 in M.A){const n=+n0;if((((n-(s>0?1:2))%3)+3)%3||n>F-4)continue;const g=(s>0?M.A:M.B)[n],o=(n-(-7))/19,a=seg(t,T.ssb+cl(o)*1.5,T.ssb+cl(o)*1.5+.7);let c=0;
  const near=(x,y)=>1-Math.max(0,x-n,n-y);                                    // covered by a new strand or by an enzyme
  if(s>0){if(t>T.prim-.2)c=Math.max(c,cl(near(-1,M.e+4)));if(t>T.essai[0]&&t<SC[3].beats[1].t0)c=Math.max(c,cl(near(-2,4))*show(t,T.essai[0],T.essai[1]+.3))}
  else for(const f of FRAG){const e=f.e(t);if(t>f.p)c=Math.max(c,seg(t,f.p,f.p+.6)*cl(near(Math.min(f.a-4,e-5),f.a+3)))}
  const al=a*(1-ez(c))*seg(F-n,4,5)*(1-cache(s,t));if(al>.01){const k=1-a;D.pic('ombre',g.x+.1,g.y-.12,1.9,al*.2);D.pic('ssb0',g.x-g.nx*(.12+k*2.6),g.y-g.ny*(.12+k*2.6),2.25,al,0)}}}

/* where the enzymes are */
const petit=t=>1-.07*seg(t,SC[5].beats[1].t0,SC[6].t0)*(1-seg(t,SC[8].t0,SC[9].t0));
const loin=(t,a,z,d=.9)=>[1-seg(t,a,a+d),z==null?0:seg(t,z,z+d)];
function enzymes(t,M){const F=M.F,put=(n,i,s,a,z,o={})=>{if(t<a||z!=null&&t>z+.95)return;const[p,q]=loin(t,a,z),g=s?geo(i,s,F,M.G):null,y=s?s*(Math.abs(g.y)-R*Math.abs(g.ny)):0,x=i*DX+(s?g.nx*R:0);prot(n,x,y+(o.d||s||1)*6.5*(p+q),o.al??1,{ro:s?tilt(i,s,t):0,...o})};
 const e=M.e,moves=(f)=>.5-.5*Math.cos(2*Math.PI*f);
 if(t>T.entre[0]&&t<SC[7].t0+1.6)prot('helicase',F*DX+.12,-6.5*(1-seg(t,...T.entre)),1,{st:F*.36});
 put('gyrase',21.2,0,T.gyr,SC[3].t0,{d:1});
 put('pol3',1,1,T.essai[0],T.essai[1]);
 put('primase',1,1,T.prim,at(3,2,1.02));
 if(t>T.pol){let i=e+.2;if(t>SC[9].t0)i-=1.7*seg(t,T.recule,T.recule+.7)*(1-seg(t,T.remet-.9,T.remet-.2));if(t>T.faux-.9&&t<at(9,1,1.15))i+=1*(seg(t,T.faux-.8,T.faux-.1));if(t>=at(9,1,1.15))i+=1*(1-seg(t,at(9,1,1.15),at(9,1,1.25)));const st=t>T.faux-1?bump(t,T.faux-.9,T.faux+.1)+bump(t,T.retire-.2,T.retire+.8)+bump(t,T.remet-.6,T.remet+.4):moves(e)*(e%1?1:0);put('pol3',i,1,T.pol,null,{st,z:petit(t),al:1-cache(1,t)})}
 for(const f of FRAG){const e=f.e(t);put('primase',f.a-1,-1,f.p-.1,Math.max(f.p+1.6,f.m[0]-.9));put('pol3',Math.min(e,f.a-1.6)-.2,-1,f.m[0]-.75,f===FRAG[1]?T.fork3[0]-.1:f.m[1]+.3,{st:moves(e)*(e%1?1:0),z:petit(t)})}
 put('pol1',Math.min(28.4,e7(t)-.1),-1,T.pol1,T.rempl[1]+.35,{st:moves(e7(t))});
 put('ligase',25.5,-1,T.lig,SC[9].t0)}

/* ---- labels of the nine steps (hud units) ---- */
const PINKL='#ffd3e6',ORL='#ffe0c2';
function signes(t,M){const W=(D.W/U)/2,xl=-HX/U,zz=V.u/U,p=(n,s,q=0)=>{const g=geo(n,s,M.F,M.G);return P(g.x+g.nx*q,g.y+g.ny*q)},on=(s,b,f0,f1,d=.35)=>show(t,at(s,b,f0),at(s,b,f1),d),pu=.5+.5*Math.sin(t*4.2),clampx=x=>cl(x,xl+.6,(D.W-HX)/U-(vert?.6:4.6));
 const mol=(i,s,q)=>P(...(()=>{const g=geo(i,s,M.F,M.G);return[g.x+g.nx*q,g.y+g.ny*q]})()),paire=(i,s,al,c=GOLD)=>{const m=mol(i,s,R);cadre(m[0],m[1],.63*zz,(2*R+.50)*zz,al,c)};
 // step 1: the origin, then the fork
 {const o=show(t,dit(1,0,'l’origine','the origin',-.3),T.suis[0]+.6,.4),k=seg(t,...T.bulle),c=dit(1,1,'La copie','Copying'),al=show(t,c,T.suis[0]+.6,.3),d=seg(t,c,c+.7),[x,y]=P(-14*DX,0);D.pill('origine de réplication',x,y+2.35,{al:o*(1-seg(t,...T.bulle)),size:.52,w:750,bg:GOLD});D.pill('bulle de réplication',x,y+2.75,{al:show(t,T.bulle[1]-.2,T.suis[0]+.6,.35),size:.52,w:750,bg:GOLD});
  D.arrow(x+2.6,y-1.75,x+3.2+1.4*d,y-1.75,al,INK,.13);D.arrow(x-2.6,y-1.75,x-3.2-1.4*d,y-1.75,al,INK,.13);D.pill('La copie avance des deux côtés',x,y-2.6,{al,size:.42})}
 {const f=P(M.F*DX,0),al=on(1,2,.44,1.10);D.pill('liaisons hydrogène brisées',clampx(f[0]+(vert?0:.4)),f[1]-2.75,{al,size:.42,w:700})}
 {const f=P((M.F-10.4)*DX,0);D.pill('fourche de réplication',f[0]+(vert?.3:.5),f[1],{al:show(t,dit(1,3,'C’est','This',-.1),SC[2].t0+.45),size:vert?.46:.56,w:750,bg:GOLD})}
 // names of the ends of the old strands, on the left edge
 {const al=seg(t,at(1,2,.95),at(1,2,1.15))*(1-seg(t,SC[10].t0-.1,SC[10].t0+.3)),n=(xl*U+HX+.62*U-V.ox)/V.u/DX;for(const s of[1,-1]){const q=p(n,s);if(Math.abs(q[1])<D.H/U/2&&(!vert||q[1]>-(D.H-HY)/U+2.1))bout(s>0?3:5,q[0],q[1],al*(1-cache(s,t)))}}
 // step 2
 {const f=P(21.2*DX,0);D.pill('trop enroulée',f[0],f[1]+(vert?1.75:2.0),{al:show(t,at(2,1,.12),T.gyr+.1,.35),size:.44,bg:RED,fg:'#fff',w:700});D.pill('tension relâchée',f[0]-(vert?.8:0),f[1]-(vert?2.5:2.75),{al:show(t,T.detend[1]-.35,SC[3].t0+.4,.35),size:.42,bg:GREEN,fg:'#fff',w:700})}
 // step 3
 {const m=mol(1,1,3.2);const eb=dit(3,0,'Elle peut','It can',-.1);D.pill('impossible de commencer !',m[0]+.4,m[1]-.35,{al:show(t,HITS[0],eb,.25),size:.46,bg:RED,fg:'#fff',w:750});D.pill('il lui faut un bout 3′',m[0]+.4,m[1]-.35,{al:show(t,eb,at(3,1,.42),.25),size:.46,bg:GOLD,w:750});D.land(...mol(0,1,1.9),(t-HITS[0])/.8,RED,1.1);D.pill('amorce (ARN)',m[0],m[1]-.25,{al:show(t,at(3,1,.80),at(3,2,.05),.35),size:.50,bg:PINK,fg:'#fff',w:750});
  const u=on(3,2,.08,.62);paire(1,1,u);D.pill('U avec A',m[0],m[1]-.25,{al:u,size:.48,w:700,bg:PINKL})}
 // step 4: which base faces which
 {for(const[i,s,f]of[[3,'A avec T',.62],[4,'C avec G',1.10]]){const m=mol(i,1,3.15);D.pill(s,m[0]+.3,m[1]-.45,{al:show(t,at(4,0,f)-.1,at(4,0,f)+(i==3?1.6:1.9),.25),size:.48,w:700});paire(i,1,show(t,at(4,0,f)-.35,at(4,0,f)+(i==3?1.5:1.7),.25))}
  const al=show(t,SC[4].t0+.3,T.gros[0]+.2);const a=mol(-4.3,1,vert?3.3:1.9);D.pill('ancien brin',Math.max(a[0],xl+1.6),a[1],{al:al,size:.42,bg:'#3550c8',fg:'#fff',w:700});
  const b=show(t,at(4,2,.18),SC[5].t0+.5),x0=mol(-.2,1,2.75),x1=mol(M.e,1,2.75);bout(5,x0[0]-.45,x0[1]+.55*zz,show(t,T.ajout1[1],SC[5].beats[1].t0));const tip=mol(M.e+.75,1,1.9);bout(3,tip[0]+.15,tip[1],show(t,at(4,2,.12),SC[5].t0+.7,.3));D.ring(tip[0]+.15,tip[1],.55+.06*pu,on(4,2,.16,.52),GOLD);
  D.arrow(x0[0],x0[1]-.35,Math.max(x0[0]+.8,x1[0]+.4),x1[1]-.35,b,ORANGE,.13);D.pill('nouveau brin : de 5′ vers 3′',(x0[0]+x1[0])/2+.5,x0[1]-1.0,{al:b,size:.46,w:750,bg:ORL})}
 // step 5: same direction
 {const al=show(t,at(5,0,.30),at(5,1,.50)),f=P(M.F*DX,0),l=P(M.e*DX,HL);D.arrow(f[0]-.8,f[1]-2.55,f[0]+1.3,f[1]-2.55,al,INK,.15);D.pill('la fourche avance',f[0]+(vert?-.6:.2),f[1]-3.15,{al,size:.40});D.arrow(l[0]-1.4,.12,l[0]+.7,.12,al,ORANGE,.15);D.pill('la copie avance',l[0]-(vert?1.4:.6),-.45,{al,size:.40,bg:ORL});
  D.pill('brin directeur',l[0]-(vert?2.6:3.6),.0,{al:show(t,at(5,1,.80),at(6,0,.0)),size:.56,w:750,bg:ORANGE,fg:'#fff'})}
 // step 6
 {const f=P(M.F*DX,0)[0],yb=P(0,-HL)[1],x1=f-(vert?1.2:4.6),x0=x1-(vert?6.4:6.8),z6=T.f1p+.9,a=show(t,dit(6,0,'L’autre','The other',.1),z6,.35),b=show(t,dit(6,0,'Mais','But',.2),z6,.35),c=show(t,dit(6,0,'de cinq','from five',-.1),z6,.35);D.arrow(x0,yb+.62,x1,yb+.62,a,'#2a3f9d',.15);D.pill('ancien brin : de 5′ vers 3′',(x0+x1)/2,yb-1.55,{al:a,size:vert?.38:.42,w:700,bg:'#3550c8',fg:'#fff'});D.arrow(x1,yb+1.35,x0,yb+1.35,b,ORANGE,.15);D.pill('sens de la copie : de 5′ vers 3′',(x0+x1)/2,yb+2.0,{al:c,size:vert?.38:.42,w:700,bg:ORL})}
 if(t>SC[6].t0-.1&&t<SC[7].t0+.6){const y=P(0,0)[1],up=P(0,HL-R)[1];D.pill('brin directeur',vert?-2.2:-5.6,vert?P(0,HL+R)[1]+.55:up-.54,{al:show(t,at(6,3,.56),SC[7].t0+.5),size:vert?.42:.44,w:750,bg:ORANGE,fg:'#fff'});
  const e=FRAG[0].e(t),q=P(e*DX,-HL),f=P(M.F*DX,0),al=show(t,T.f1[0]-.5,T.f1[1]+.1);D.arrow(f[0]-.6,f[1]+2.35,f[0]+1.4,f[1]+2.35,al,INK,.15);D.pill('la fourche',f[0]+.3,f[1]+2.95,{al,size:.40});const ax=Math.max(q[0],xl+2.4);D.arrow(ax+1.2,y-.02,ax-1.0,y-.02,al,ORANGE,.15);D.pill('la copie',ax+(vert?.6:.4),y+.55,{al,size:.40,bg:ORL});
  D.pill('nouvelle amorce',clampx(P(27*DX,0)[0]),y+.05,{al:show(t,T.f2p+.8,T.f2[0]+.5,.3),size:.44,bg:PINK,fg:'#fff',w:700});
  const nm=(j,al)=>{const F=FRAG[j],a=P((F.a+.4)*DX,0)[0],b=P(Math.max(F.z,F.e(t))*DX-.25,0)[0],yy=P(0,-HL+R)[1]+.52,x0=Math.max(b,xl+.3);if(a-x0<(vert?2.4:1))return;accolade(x0,a,yy,-.2,al);D.pill('fragment '+(j+1),(x0+a)/2,yy+.42,{al,size:.42,w:700,bg:ORL})};
  nm(0,on(6,2,1.10,1.36));nm(1,show(t,at(6,2,1.18),SC[7].t0+.5));nm(2,show(t,at(6,3,.62),SC[7].t0+.5));D.pill('brin discontinu',vert?-2.2:-4.9,P(0,-HL-R)[1]-(vert?.55:.56),{al:show(t,at(6,3,.80),SC[7].t0+.5),size:vert?.42:.44,w:750,bg:INK,fg:'#fff'})}
 // step 7
 if(t>SC[7].t0-.1&&t<SC[9].t0+.4){const y=P(0,-HL+R)[1]+.55,a=P(28.4*DX,0)[0],b=P(25.6*DX,0)[0],al=show(t,at(7,0,.45),T.rempl[0]+.4);accolade(b,a,y,-.22,al,PINK);D.pill('amorce (ARN)',(a+b)/2,y+.55,{al,size:.50,bg:PINK,fg:'#fff',w:750});D.pill('ADN à la place',a+(vert?1.2:3.1),y+(vert?1.5:.55),{al:show(t,T.rempl[0]+1.2,at(7,2,.05)),size:.48,bg:ORANGE,fg:'#fff',w:750});
  const n=P(25.5*DX,-HL+R),c=show(t,at(7,2,.18),T.scelle+.1);D.ring(n[0],n[1],.40+.05*pu,c,RED);D.pill('coupure',n[0],n[1]+1.1,{al:c,size:.50,bg:RED,fg:'#fff',w:750});
  const fr=show(t,at(7,2,.30),SC[8].t0+.5);D.pill('fragment 3',n[0]+(vert?3.2:4.4),n[1]+.62,{al:fr,size:.42,bg:ORL,w:700});D.pill('fragment 2',n[0]-(vert?3.2:4.0),n[1]+.62,{al:fr,size:.42,bg:ORL,w:700});
  // step 8
  D.land(n[0],n[1],(t-T.scelle)/1.0,GOLD,1.5);D.ring(n[0],n[1],.40+.05*pu,show(t,T.scelle+.2,at(8,1,.3)),GREEN);D.pill('liaison phosphodiester',n[0],n[1]+1.1,{al:show(t,T.scelle+.15,at(8,1,.05)),size:.46,bg:GREEN,fg:'#fff',w:700});D.pill(_('ligase = lier','ligase: from “ligare”, to tie'),n[0],n[1]+1.15,{al:show(t,dit(8,1,'la ligaze','ligare',-.1),SC[9].t0+.45),size:LG==='en'?.50:.62,bg:GOLD,w:800})}
 // step 9
 if(t>SC[9].t0){const m=P(41*DX,HL),bad=show(t,T.faux+.05,T.retire+.1,.25);paire(41,1,bad,RED);D.pill('T en face de G : erreur !',m[0]+(vert?0:.2),m[1]-(vert?2.55:3.1),{al:bad,size:.50,bg:RED,fg:'#fff',w:750});const r=P(41*DX,HL-R-1.6);D.pill('T retiré',m[0]+(vert?2.4:3.4),r[1]+(vert?.1:.35),{al:show(t,T.retire+.35,T.remet-.1,.25),size:.44,w:700});const ok=show(t,T.remet+.4,at(9,1,1.3),.25);paire(41,1,ok,GREEN);D.pill('C en face de G : corrigé',m[0]+(vert?0:.2),m[1]-(vert?2.55:3.1),{al:ok,size:.50,bg:GREEN,fg:'#fff',w:750});D.land(m[0],m[1]-.9,(t-T.remet-.35)/.8,GREEN)}}

/* ---- step 4, close-up: one nucleotide joins the strand ---- */
function gros(t){const al=show(t,...T.gros,.45);if(al<.01)return;const g=D.g,m=vert?.66:1,Cx=vert?0:-.25,W=vert?10.8:15.9,H=vert?7.4:7.75,z=1.75*m,X=i=>Cx+(vert?-.35:-1.5)+(i-1)*2.95*m,yt=2.62*m,sr=.55*m;
 g.globalAlpha=al*.7;g.fillStyle=ground(t);g.fillRect(0,0,vert?D.W:D.X((D.W-HX)/U-4.0),vert?D.Y(-(D.H-HY)/U+1.75):D.H);g.globalAlpha=1;card(Cx,0,W,H,al,'#fff');
 const sp=(n,x,y,a)=>D.pic(n,x,y+.04*m,1.62*m,a),ph=(x,y,a)=>{D.shade(x,y,.36*m,a);D.ball('P',x,y,.36*m,a,'P',{ts:1.1})},base=(b,x,y,d,a)=>{const l=LEN[b]*z,yy=y+(d?-1:1)*(l/2);D.pic(b+(d?'d':'u'),x,yy,.8*z,a);big(b,x,yy-(d?.02:-.02),.60*m,a,{w:750})},bar=(x0,y0,x1,y1,a)=>D.bond([x0,y0],[x1,y1],1,a,.19*m);
 const vieux=['T','G','A'],neuf=['A','C','T'],k=seg(t,at(4,1,.18),T.arrime),d=seg(t,...T.perd),y1=yt-sr,y2=y1-1.70*z,ys=y2-sr;
 const hb=(i,a)=>{if(a<.02)return;const e=y1-LEN[vieux[i]]*z,f=y2+LEN[neuf[i]]*z,n=vieux[i]=='G'?[-.26,0,.26]:[-.15,.15];g.globalAlpha=a;g.strokeStyle=INK;g.lineCap='round';g.lineWidth=.075*m*U;g.beginPath();for(const o of n){g.moveTo(D.X(X(i)+o*m),D.Y(L(e,f,.16)));g.lineTo(D.X(X(i)+o*m),D.Y(L(e,f,.84)))}g.stroke();g.globalAlpha=1};
 // old strand
 const v0=X(0)-2.0*m,v1=X(2)+2.4*m;bar(v0,yt,v1,yt,al);for(let i=0;i<3;i++){base(vieux[i],X(i),y1+.10*m,1,al);sp('So',X(i),yt,al);ph(X(i)+1.475*m,yt,al)}
 // new strand, then the nucleotide that arrives
 const dx=(1-k)*(vert?1.15:2.9),dy=-(1-k)*(vert?1.1:.30),nx=X(2)+dx,ny=ys+dy,lie=seg(t,T.arrime,T.arrime+.25);
 bar(X(0)-1.475*m,ys,X(1),ys,al);if(lie>0)bar(X(1),ys,X(2)-1.475*m,ys,al*lie);bar(nx-1.475*m,ny,nx,ny,al);
 // the free OH at the 3′ end: the phosphate takes its place, and the new nucleotide brings its own
 const ho=(vert?1.06:.95)*m,ro=(vert?.46:.34)*m,OH=(x,y,a)=>{bar(x,y,x+ho,y,a);D.shade(x+ho,y,ro,a);D.ball('O',x+ho,y,ro,a,'OH',{ts:.92,tc:'#fff'})};OH(X(1),ys,al*(1-seg(t,T.arrime-.40,T.arrime-.02)));OH(nx,ny,al);
 for(let i=0;i<3;i++){const x=i<2?X(i):nx,y=i<2?ys:ny;base(neuf[i],x,y+sr-.10*m,0,al);sp('Sn',x,y,al);if(i<2)ph(X(i)-1.475*m,ys,al)}hb(0,al);hb(1,al);hb(2,al*seg(t,T.arrime-.05,T.arrime+.2));
 // three phosphates: the first stays, the two others leave with the energy
 const p1=[nx-1.475*m,ny],p2=[p1[0]-.28*m-.9*d*m,p1[1]-.76*m-.42*d*m],p3=[p2[0]-.80*m,p2[1]-.18*m*(1-d)],c=[(p2[0]+p3[0])/2,p2[1]];
 if(d<.06)bar(...p1,...p2,al*(1-d/.06));if(d>0)D.pic('halo',c[0],c[1],3.6*m*(1+.07*Math.sin(t*6)),al*seg(d,0,.3));bar(...p2,...p3,al);ph(...p3,al);ph(...p2,al);ph(...p1,al);
 D.land((X(1)+X(2)-1.475*m)/2,ys,(t-T.arrime)/.9,GOLD,1.2*m);
 // words
 const s=show(t,at(4,1,.0),T.arrime-.1,.3),mn=vert?12:14,o={min:mn,shadow:0,bg:'#efecf6',size:vert?.34:.40};big('ancien brin',Cx-W/2+.4,yt+(vert?.62:.78),vert?.36:.42,al,{al:'left',c:'#2a3f9d',w:700});big('nouveau brin',Cx-W/2+.4,ys-(vert?.75:.85),vert?.36:.42,al,{al:'left',c:'#b34e00',w:700});
 D.pill('base',nx+(vert?.95:1.35),ny+sr+.62*m,{...o,al:s});D.pill('sucre',nx+(vert?1.75:2.20),ny,{...o,al:s});D.pill(vert?'OH libre':'bout 3′ : OH libre',X(1)+(vert?.45:.55),ys-(vert?.95:.92),{...o,al:al*seg(t,T.gros[0]+.2,T.gros[0]+.5)*(1-seg(t,at(4,1,.18),at(4,1,.25))),bg:'#ffd9d5'});D.pill('3 phosphates',nx-(vert?-.35:-.75),ny-(vert?.95:.98),{...o,al:s,bg:'#ffe7ad'});
 D.pill('énergie',c[0]+(vert?1.75:2.25),c[1],{al:al*seg(d,.55,.85),size:vert?.40:.50,min:mn,bg:GOLD,w:750});
 D.pill('attaché au bout 3′',X(2)+(vert?-.6:1.55),ys-(vert?1.75:0),{al:al*seg(t,T.arrime+.4,T.arrime+.8),size:vert?.36:.42,min:mn,bg:GREEN,fg:'#fff',w:700,left:!vert})}

/* ---- end of step 10: what is left, and what a mutation is ---- */
function erreurs(t){const a=show(t,SC[10].beats[5].t0+.05,SC[10].beats[6].t0+.35,.4),b=show(t,SC[10].beats[6].t0+.15,SC.bilan.t0+.45,.4),al=show(t,SC[10].beats[5].t0+.05,SC.bilan.t0+.45,.4);if(al<.01)return;const g=D.g,X=0,W=vert?10.6:14.4,H=vert?7.2:6.7;g.globalAlpha=al*.7;g.fillStyle=ground(t);g.fillRect(0,0,vert?D.W:D.X((D.W-HX)/U-4.1),vert?D.Y(-(D.H-HY)/U+1.75):D.H);g.globalAlpha=1;card(X,0,W,H,al);
 if(a>0){big('Combien d’erreurs restent ?',X,H/2-.8,.56,a,{w:750});[['La polymérase copie','1 sur 100 000','#ffe1dd',RED,.08],['+ la relecture','1 sur 10 millions','#fff0c9','#a86a00',.30],['+ la réparation','1 sur 1 milliard','#d9f3e5',GREEN,.62]].forEach(([q,r,c,d,f],i)=>{const k=a*seg(t,at(10,5,f),at(10,5,f)+.45),y=1.15-i*1.55,w=W-1.4;if(k<.01)return;g.globalAlpha=k;g.fillStyle=c;D.rr(D.X(X-w/2),D.Y(y+.6),w*D.u,1.2*D.u,.3*D.u);g.fill();g.globalAlpha=1;big(q,X-w/2+.4,y,vert?.42:.54,k,{al:'left',w:600});big(r,X+w/2-.4,y,vert?.46:.66,k,{al:'right',w:800,c:d})})}
 if(b>0){big('Une mutation : la séquence a changé',X,H/2-.8,vert?.46:.56,b,{w:750});const S1='GATCAGT',S2='GATTAGT',z=vert?1.2:1.5,k=seg(t,at(10,6,.45),at(10,6,.65));[['Départ',S1,.75],['Copie',S2,-1.75]].forEach(([n,S,y],r)=>{big(n,X-W/2+.5,y,vert?.40:.50,b,{al:'left',w:650});[...S].forEach((c,i)=>{const x=X+(i-3)*(vert?1.02:1.35)+(vert?1.0:1.2),q=r&&i==3?.6+.4*pop((t-at(10,6,.45))/.5):1,o=b*(r&&i==3?k:1);if(o<.02)return;g.globalAlpha=o;g.fillStyle={A:'#3dbb84',T:'#ff7566',G:'#ffc638',C:'#4facf7'}[c];const w=(vert?.86:1.14)*q;D.rr(D.X(x-w/2),D.Y(y+w*.62),w*D.u,w*1.24*D.u,.18*D.u);g.fill();g.globalAlpha=1;big(c,x,y,.62*(vert?.8:1),o,{w:750});if(i==3)D.ring(x,y,vert?.78:1.0,b*k,RED,.10)})})}}

/* ---- the list on the right: each tool appears when it comes in ---- */
const actif=t=>{let n='',a=0;for(const[k,b,z]of TOURS)if(t>=b&&t<z&&b>=a){n=k;a=b}return[n,a]};
function outils(t,al){if(al<.01)return;const g=D.g,[now]=actif(t);
 if(vert){const y=-(D.H-HY)/U+.86,w=D.W/U,x0=-HX/U,c=w/8;g.globalAlpha=al;g.fillStyle='#fff';g.fillRect(0,D.Y(y+.86),D.W,1.8*U);g.globalAlpha=1;OUTILS.forEach(([n,a],i)=>{const x=x0+c*(i+.5),k=al*seg(t,a,a+.5),h=n===now;if(h&&k>0){g.globalAlpha=k;g.fillStyle=ENZ[n].c;D.rr(D.X(x-c*.46),D.Y(y+.76),c*.92*U,1.52*U,.25*U);g.fill();g.globalAlpha=1}D.place(x,y+.24,.38,al*(1-k)*.35,0);D.pic(n+'0',x,y+.24,n=='helicase'?.70:1.08,k);big(k>.3?ENZ[n].m||ENZ[n].v:'',x,y-.52,vert?.27:.29,k,{w:650})});return}
 const X=(D.W-HX)/U-2.05,W=3.75,g0=3.64;{const x0=D.X(X-W/2-.05);g.globalAlpha=al;g.fillStyle='rgba(27,22,51,.10)';D.rr(x0-.08*U,D.H*.018,D.W,D.H*.964,.32*U);g.fill();g.fillStyle='#fff';D.rr(x0,D.H*.018,D.W,D.H*.964,.32*U);g.fill();g.globalAlpha=1}big('Les outils',X,g0,.36,al,{w:750});
 OUTILS.forEach(([n,a],i)=>{const y=2.90-i*.90,k=al*seg(t,a,a+.5),h=n===now,x=X-W/2+.66;if(h){g.globalAlpha=al*seg(t,a,a+.3);g.fillStyle=ENZ[n].c;D.rr(D.X(X-W/2+.12),D.Y(y+.43),(W-.24)*U,.86*U,.22*U);g.fill();g.globalAlpha=1}
  D.place(x,y,.32,al*(1-k)*.35,0);D.pic(n+'0',x,y,(n=='helicase'?.60:.95)*(.6+.4*pop((t-a)/.5)),k);big(ENZ[n].k,x+.60,y+.17,.285,k,{al:'left',w:700});big(ENZ[n].v,x+.60,y-.20,.27,k,{al:'left',w:500})})}
/* name plate, upper left */
function plaque(t){const[n,a]=actif(t);if(!n||t>SC[10].beats[5].t0+.4)return;const e=t>SC[10].t0&&ENZ[n].q?{...ENZ[n],r:ENZ[n].q}:ENZ[n],al=seg(t,a+.15,a+.55)*(1-Math.max(show(t,...T.gros,.3),seg(t,SC[10].beats[5].t0,SC[10].beats[5].t0+.3))),g=D.g,px=Math.max(vert?15:13,.42*U),p2=Math.max(12,px*(vert?.78:.84)),X=vert?8:D.W*.0135,Y=vert?8:D.H*.024;if(al<.01)return;
 const wa=D.width(e.n,px,700),wb=D.width(e.r,p2,500),w=vert?Math.max(wa,wb)+px*1.3:wa+wb+px*1.95,h=vert?px*1.42+p2*1.35+px*.35:px*1.62;g.globalAlpha=al;g.fillStyle='rgba(27,22,51,.16)';D.rr(X,Y+px*.15,w,h,px*.6);g.fill();g.fillStyle=e.c;D.rr(X,Y,w,h,px*.6);g.fill();g.fillStyle=INK;D.text(e.n,X+px*.65,vert?Y+px*.95:Y+h/2,px,700);vert?D.text(e.r,X+px*.65,Y+px*1.42+p2*.72,p2,500):D.text(e.r,X+px*1.3+wa,Y+h/2,p2,500);g.globalAlpha=1}

/* ---- opening ---- */
const DEMO={};'TACGGATCATGCA'.split('').forEach((c,i)=>DEMO[i-6]=c);
function opening(t){if(t>SC.bouts.t0+.6)return;const b=SC[0].beats;
 // title: one molecule gives two
 const a0=1-seg(t,b[1].t0-.25,b[1].t0+.35);if(a0>0){const k=seg(t,at(0,0,.45),at(0,0,.90)),z=.95,N=Math.ceil(D.W/U/2/DX/(z*(vert?.8:1)))+1,s=vert?.8:1,yc=vert?-1.35:-1.12,y1=L(yc,vert?-.2:-.42,k),y2=L(yc,vert?-2.55:-2.78,k),z1=L(1,.86,k);
  for(const[y,ks,m]of[[y1,'on',1],[y2,'no',-1]]){world(0,-y/(z1*s),z1);const[S,Q]=helice(-N-3,N+3,{k:[...ks],turn:t*.55});const nw=S[m>0?1:0];for(const q of nw)q.al=k;if(k<1)for(const q of Q)q[2]=k;strands(S,Q,a0)}hud();
  big('La réplication de l’ADN',0,vert?2.9:2.75,vert?.86:1.35,a0,{w:800});big('Une molécule en donne deux',0,vert?1.95:1.62,vert?.48:.58,a0,{w:500})}
 // where and when: the nucleus, phase S
 const a1=show(t,b[1].t0-.1,b[2].t0+.35,.55);if(a1>0&&D.IMG.cellule){const g=D.g,w=vert?9.6:12.2,h=w*D.IMG.cellule.naturalHeight/D.IMG.cellule.naturalWidth,cx=vert?0:-3.7,cy=vert?2.5:0,p=(u,v)=>[cx+(u-.5)*w,cy+(.5-v)*h];D.pic('cellule',cx,cy,w,a1);const[nx,ny]=p(.660,.466);D.ring(nx,ny,.112*w+.04*Math.sin(t*4),a1*seg(t,at(0,1,.30),at(0,1,.40)));D.pill('noyau',nx,ny+(vert?1.55:1.92),{al:a1*seg(t,at(0,1,.34),at(0,1,.44)),size:.52,w:750,bg:GOLD});
  const X=vert?0:6.6,Y=vert?-3.0:-.1,r=vert?1.62:1.85,k=seg(t,at(0,1,.38),at(0,1,.50)),P4=[['G_1',.40,'#d9d3ea'],['S',.31,ORANGE],['G_2',.19,'#d9d3ea'],['M',.10,'#b9aede']];let q=0;big('cycle cellulaire',X,Y+r+.95,.42,a1*k,{w:650});for(const[n,f,c]of P4){const s0=-Math.PI/2+q*2*Math.PI+.03,s1=s0+f*2*Math.PI-.06,on=n=='S'?seg(t,at(0,1,.48),at(0,1,.58)):0,R2=r*(1+.08*on);g.globalAlpha=a1*k;g.strokeStyle=c;g.lineCap='butt';g.lineWidth=(.62+.22*on)*U;g.beginPath();g.arc(D.X(X),D.Y(Y),R2*U,s0,s1);g.stroke();const m=(s0+s1)/2;big(n,X+Math.cos(m)*R2,Y-Math.sin(m)*R2,n=='S'?.52:.36,a1*k,{w:750,c:n=='S'?'#fff':INK});q+=f}const sy=seg(t,dit(0,1,'esse veut','S stands',-.1),dit(0,1,'esse veut','S stands',.3));big('phase S',X,Y+.18,vert?.42:.5,a1*k,{w:750});big('copie de l’ADN',X,Y-.36,vert?.28:.34,a1*k*(1-sy),{w:500});big('S = synthèse',X,Y-.36,vert?.29:.36,a1*sy,{w:650,c:'#b34e00'})}
 // pairs, guess: the same short piece of DNA
 const a2=show(t,b[2].t0+.1,b[4].t0+.4,.55);if(a2>0){const z=1.42*(vert?.92:1),ut=1-seg(t,at(0,2,.02),at(0,2,.34)),hide=seg(t,at(0,3,.02),at(0,3,.22)),back_=i=>seg(t,at(0,3,.44)+(i+6)*.13,at(0,3,.44)+(i+6)*.13+.3);world(0,-.1,z);
  const alB=n=>1-hide+hide*back_(n),[S,Q]=helice(-6,6,{seq:DEMO,tw:TW*ut,turn:0,alB});if(hide>=1)for(const q of S[1]){const n=Math.round(q.x/DX),k=back_(n);q.y-=1.5*(1-k);q.lk=q.lk&&k>=1;Q[n+6][2]=k>=1?1:0}
  strands(S,Q,a2);const p=(n,y)=>P(n*DX,y);hud();
  if(hide>.5&&t<b[4].t0)for(let n=-6;n<=6;n++){const k=back_(n);if(k<.5)big('?',...p(n,-.42),.52,a2*seg(hide,.6,1)*(1-2*k),{w:750,c:'rgba(27,22,51,.45)'})}
  const pr=(n,s,f,x,y)=>{const m=p(n,0),al=show(t,at(0,2,f),b[3].t0+.1);cadre(m[0],m[1],.63*V.u/U,2.40*V.u/U,al);D.pill(s,m[0]+x,m[1]+y,{al,size:.44,w:700})};
  // DEMO: position -1 is an A, position 4 is a G
  pr(-1,'A avec T|2 liaisons hydrogène',.56,vert?-.6:-.9,vert?2.2:2.55);pr(4,'G avec C|3 liaisons hydrogène',.78,vert?-1.2:-.6,vert?-2.2:-2.6)}
 // the plan
 const a5=show(t,b[4].t0+.15,SC.bouts.t0+.35,.5);if(a5>0){const g=D.g,C=[['Ouvrir','étapes 1 et 2','helicase','séparer les deux brins',dit(0,4,'ouvrir','open'),'#ffb79d'],['Copier','étapes 3 à 6','pol3','former les nouveaux brins',dit(0,4,'copier','open, copy'),'#cbb5ff'],['Finir','étapes 7 à 10','ligase','remplacer, coller, réparer',dit(0,4,'finir','finish'),'#ffd35c']];C.forEach(([n,e,im,d,f,c],i)=>{const k=a5*seg(t,f-.3,f+.25),k0=a5*.6,w=vert?10.2:6.3,h=vert?3.4:7.0,x=vert?0:(i-1)*6.75,y=vert?(1-i)*3.7:0;g.globalAlpha=k0;g.fillStyle='#fff';D.rr(D.X(x-w/2),D.Y(y+h/2),w*U,h*U,.45*U);g.fill();if(k<.01){g.globalAlpha=1;return}g.globalAlpha=k;g.fillStyle=c;D.rr(D.X(x-w/2),D.Y(y+h/2),w*U,h*U,.45*U);g.fill();g.globalAlpha=1;const al=vert?'left':'center',tx=vert?x-w/2+.5:x;big(n,tx,y+(vert?.95:2.6),vert?.80:.9,k,{al,w:800});big(e,tx,y+(vert?.15:1.85),.44,k,{al,w:500});D.pic(im+(im=='helicase'?0:0),vert?x+3.2:x,y+(vert?0:-.35),(im=='helicase'?2.1:3.4)*(vert?.95:1),k);big(d,tx,y-(vert?.95:2.75),vert?.36:.42,k,{al,w:650})})}}

/* ---- what 5′ and 3′ mean: one nucleotide in close-up, then a short strand ----
   The sugar has the size r (centre to corner). COIN: carbons 1′ to 5′. Going round: 1′ (carries the base), 2′, 3′ (carries the OH), 4′, then the oxygen of the ring. Carbon 5′ is outside the ring, next to the phosphate */
const COIN=[[0,1],[.951,.309],[.588,-.809],[-.588,-.809],[-1.47,-.867]],OXY=[-.951,.309],PHO=[-2.44,-.93],HYD=[1.52,-.93],PAS=4.3,HB=.96,ZB=1.68;
/* o: ph, su, ba: phosphate, sugar, base (0 to 1); c, n: carbon balls and their numbers (five values); k5, k3: the carbon has become the sign 5′ or 3′; a: size of the other carbons; gs: the sugar grows for a moment; oh: the OH group; lie: 1 when the next nucleotide is attached to it */
function nucleo(x,y,r,b,al,o){if(al<.01)return;const q=([a,b])=>[x+a*r,y+b*r],z=ZB*r,l=LEN[b]*z,yb=y+HB*r+l/2,[c1,c2,c3,c4,c5]=COIN.map(q),p=q(PHO),lie=o.lie||0,h=q([L(HYD[0],1.2,lie),L(HYD[1],-.87,lie)]),w=.19*r;
 D.bond(p,c5,1,al*o.ph,w);D.bond(c5,c4,1,al*o.su,w);D.bond(c3,h,1,al*o.oh,w);
 D.pic('ombre',x+.08*r,y-.20*r,2.75*r,al*o.su*.22);D.pic(b+'u',x,yb,.8*z,al*o.ba);big(b,x,yb,.37*z,al*o.ba,{w:750});D.pic('So',x,y,2.326*r*(o.gs||1),al*o.su);
 D.shade(...p,.44*r,al*o.ph);D.ball('P',...p,.44*r,al*o.ph,'P',{ts:1.1});
 const rc=.27*r;D.ball('O',...q(OXY),.20*r*o.a*pop(o.c[0]),al*Math.min(1,o.a*4),'O',{ts:1.2,tc:'#fff'});
 [c1,c2,c3,c4,c5].forEach((e,i)=>{const bg=i==4?o.k5:i==2?o.k3:0,f=i==4||i==2?1:o.a,a=al*Math.min(1,o.c[i]*2,f*4);D.ball('C',...e,rc*pop(o.c[i])*f,a*(bg>=1?0:1),(i+1)+'′',{ta:o.n[i],ts:1.08});if(bg>0)bout(i+1,...e,al*bg,.86*r)});
 if(o.oh>0){const e=L(.42,.20,lie)*r*pop(o.oh);D.shade(...h,e,al*Math.min(1,o.oh*2));D.ball('O',...h,e,al*Math.min(1,o.oh*2),lie>.5?'O':'OH',{ts:lie>.5?1.2:.92,tc:'#fff',ta:Math.abs(2*lie-1)})}}
function bouts(t){const s=SC.bouts,b=s.beats;if(t<s.t0-.1||t>SC[1].t0+.6)return;const A=(i,f)=>at('bouts',i,f),al=show(t,s.t0+.05,SC[1].t0+.5,.5),k=seg(t,...T.loupe),m=seg(t,...T.chaine),Z0=1.42*(vert?.92*.8:1),yT=-R+.10+LEN.A/2;
 // sizes and places: r1 one nucleotide, r2 in the strand (three nucleotides, two on a phone)
 const r1=vert?1.70:1.55,x1=.47*r1,y1=vert?-.75:-.95,r2=vert?.92:1.15,N=vert?2:3,xa=vert?-1.55:-4.55,y2=vert?-.35:-.55,tuile=(y,r)=>y+HB*r+LEN.A*ZB*r/2;
 let r=L(Z0/ZB,r1,k),x=L(0,x1,k),yc=L((yT+.1)*Z0,tuile(y1,r1),k),y=yc-HB*r-LEN.A*ZB*r/2;if(m>0){r=L(r1,r2,m);x=L(x1,xa,m);y=L(y1,y2,m)}
 // the two strands and their ends, then a zoom on one nucleotide of the lower strand
 if(k<1){const a=al*(1-seg(t,T.loupe[0],L(...T.loupe,.62))),zz=ZB*r;world(-x/(zz*DX),yT-yc/zz,vert?zz/.8:zz);const[S,Q]=helice(-6,6,{seq:DEMO,tw:0});strands(S,Q,a);const p=(n,y)=>P(n*DX,y);hud();
  const d=al*seg(t,A(0,.36),A(0,.42))*(1-seg(t,A(1,.28),A(1,.38))),g1=seg(t,A(0,.38),A(0,.55)),e=d*seg(t,A(0,.70),A(0,.78)),f=d*seg(t,A(0,.90),A(0,.98)),lx=p(vert?-7.15:-6.9,0)[0],rx=-lx,yt=p(0,R)[1],yb=p(0,-R)[1],gr=(u,v)=>(vert?1.15:1.5)*(1+.28*bump(t,A(1,u),A(1,v)));
  D.arrow(rx-.6,yt+.95,L(rx-.7,lx+.6,g1),yt+.95,d*(g1>.03?1:0),'#2a3f9d',.15);D.arrow(lx+.6,yb-.95,L(lx+.7,rx-.6,g1),yb-.95,d*(g1>.03?1:0),'#2a3f9d',.15);D.pill('brins antiparallèles',0,yb-1.85,{al:d*seg(t,A(0,.48),A(0,.56)),size:.48,w:700,bg:GOLD});
  const c5=gr(.10,.24),c3=gr(.20,.34);bout(5,rx,yt,e,c5);bout(5,lx,yb,e,c5);bout(3,lx,yt,f,c3);bout(3,rx,yb,f,c3)}
 if(k<=0)return;
 // one nucleotide: its three parts, its five carbons, then what carbons 5′ and 3′ carry
 const v=al*seg(t,L(...T.loupe,.30),T.loupe[1]),balls=[.36,.40,.44,.48,.52].map(f=>seg(t,A(2,f),A(2,f)+.35)),num=T.num.map(u=>seg(t,u-.10,u+.15)),k5=seg(t,A(3,.06),A(3,.16)),k3=seg(t,A(3,.52),A(3,.62)),oh=seg(t,T.oh-.15,T.oh+.35),petits=(1-.34*seg(t,A(3,.02),A(3,.14)))*(1-seg(t,...T.chaine)),lien=T.lie.map(u=>seg(t,u-.55,u-.05));
 const O={ph:1,su:1,ba:1,c:[1,1,1,1,1],n:[1,1,1,1,1],a:0,k5:1,k3:1,oh:1},X=i=>x+(i?PAS*r*i:0);
 for(let i=N-1;i>=1;i--){const u=seg(t,T.lie[i-1]-1.35,T.lie[i-1]),w=al*seg(t,T.lie[i-1]-1.35,T.lie[i-1]-.75);if(w>0)nucleo(xa+PAS*r2*i+(1-u)*3.2,y2-(1-u)*.35,r2,'AGT'[i],w,{...O,lie:i<N-1?lien[i]:0})}
 nucleo(x,y,r,'A',al,{...O,ph:v/Math.max(al,.01),su:v/Math.max(al,.01),c:balls,n:num,a:petits,k5,k3,oh,lie:lien[0],gs:1+.09*bump(t,A(2,.10),A(2,.34))});
 for(let i=0;i<N-1;i++)D.land(xa+PAS*r2*i+1.5*r2,y2-.9*r2,(t-T.lie[i]+.05)/.9,GOLD,1.15*r2);
 {const o=f=>v*seg(t,A(1,f),A(1,f)+.35)*(1-seg(t,...T.chaine)),yb=y+HB*r+LEN.A*ZB*r/2,pu=.5+.5*Math.sin(t*4.2),yp=y-(.93+.98)*r;
  D.pill('phosphate',x+PHO[0]*r,yp+(vert?.12:.18)*r,{al:o(.63),size:.50,w:700});big('sucre',x,y-.02*r,.34*r*(1+.16*bump(t,A(2,.10),A(2,.34))),o(.74),{c:'#fff',w:700});D.pill('base',x+1.45*r,yb,{al:o(.86)*(1-seg(t,A(2,.0),A(2,.12))),size:.50,w:700});
  D.ring(x+COIN[4][0]*r,y+COIN[4][1]*r,(.40+.03*pu)*r,al*show(t,A(3,.12),A(3,.50),.3),GOLD);D.ring(x+PHO[0]*r,y+PHO[1]*r,(.56+.03*pu)*r,al*show(t,A(3,.28),A(3,.50),.3),GOLD);
  D.ring(x+COIN[2][0]*r,y+COIN[2][1]*r,(.40+.03*pu)*r,al*show(t,A(3,.60),b[4].t0,.3),GOLD);D.pill('groupe OH',x+HYD[0]*r+.1,yp+(vert?.12:.18)*r,{al:al*seg(t,T.oh,T.oh+.35)*(1-seg(t,...T.chaine)),size:.50,w:700})}
 // the two ends of the strand
 {const zB=vert?1.15:1.5,rb=.33*zB*Math.max(1,(vert?15:13)/(.36*U)),xe=xa+PAS*r2*(N-1),yB=y2-.93*r2,g=vert?.26:.38,go=i=>seg(t,T.fins[i],T.fins[i]+.8),u=go(0),w=go(1),x5=xa+(PHO[0]-.44)*r2-g-rb,x3=xe+(HYD[0]+.42)*r2+g+rb,arc=k=>1.1*r2*Math.sin(Math.PI*k),pu=.03*Math.sin(t*4.2);
  if(u>0)bout(5,L(xa+COIN[4][0]*r2,x5,u),yB-arc(u),al,L(.86*r2,zB,u));if(w>0)bout(3,L(xe+COIN[2][0]*r2,x3,w),yB+(1-w)*.12*r2-arc(w),al,L(.86*r2,zB,w));
  const a5=dit('bouts',5,'phosphate','phosphate'),a3=dit('bouts',5,'un groupe','a free');D.ring(xa+PHO[0]*r2,yB,.58*r2+pu,al*seg(t,a5-.1,a5+.3),GOLD);D.ring(xe+HYD[0]*r2,yB,.56*r2+pu,al*seg(t,a3-.1,a3+.3),GOLD);
  D.pill('bout 5′|un phosphate',(x5+xa+PHO[0]*r2)/2,yB-(vert?1.75:1.6),{al:al*seg(t,a5-.2,a5+.3),size:.50,w:700,bg:GOLD});D.pill('bout 3′|un groupe OH libre',vert?(x3+xe+HYD[0]*r2)/2:xe+HYD[0]*r2+.30,yB-(vert?1.75:1.6),{al:al*seg(t,a3-.2,a3+.3),size:.50,w:700,bg:GOLD})}}

/* the cell that divides, state e from 0 to 15. Two pictures are blended after being brought to the same outline, so that no edge is seen twice.
   CEL: half width of the cell in each picture, in pixels. From picture 13 the two cells are apart: each half is moved on its own */
const CEL=[212,217.5,226.5,239.5,257,274,286.5,299,311.5,324,336,349,361,373.5,386,398];
function division(e,cy,W,zc,al){const g=D.g,i=Math.min(14,Math.floor(e)),f=e-i,x=L(CEL[i],CEL[i+1],f);
 for(const[j,a]of[[i,cl(2-2*f)],[i+1,cl(2*f)]]){if(a<.01)continue;if(j<13){D.pic('cel'+j,0,cy,W*x/CEL[j],al*a,0,CEL[j]/x);continue}
  for(const q of[-1,1]){const d=q*2.62*(e-j)/15*zc;g.save();g.beginPath();g.rect(D.X(q<0?d-W:d),D.Y(cy+W),W*D.u,2*W*D.u);g.clip();D.pic('cel'+j,d,cy,W,al*a);g.restore()}}}
/* ---- what we end with ---- */
function bilan(t){if(t<SC.bilan.beats[2].t0-.3)return;const b=SC.bilan.beats,g=D.g;
 const a0=show(t,b[2].t0+.05,b[4].t0+.35,.5);if(a0>0){const k=seg(t,...T.deux),f=seg(t,b[3].t0-.2,b[3].t0+1.1),N=vert?8:11,z=L(1.2,1.0,k),s=vert?.8:1,Y=vert?2.05:1.72,yc=.35;
  for(const[y,ks,m]of[[yc+Y*k,'on',1],[yc-Y*k,'no',-1]]){world(0,-y/(z*s),z);const[S,Q]=helice(-N,N,{k:[...ks],tw:TW*(1-f),turn:(t-b[2].t0)*.5*(1-f)});for(const q of S[m>0?1:0])q.al=k;if(k<1)for(const q of Q)q[2]=k;strands(S,Q,a0)}hud();
  const w=(N+.6)*DX*s;D.pill('1 molécule d’ADN',0,yc-2.2,{al:a0*(1-seg(k,0,.3))*seg(t,at('bilan',2,.1),at('bilan',2,.2)),size:.5,w:700});D.pill('2 molécules identiques',0,yc,{al:a0*seg(k,.85,1)*(1-seg(t,b[3].t0-.2,b[3].t0+.2)),size:.52,w:750,bg:GOLD});
  const o=a0*seg(t,at('bilan',3,.12),at('bilan',3,.22)),n=a0*seg(t,at('bilan',3,.38),at('bilan',3,.48)),x=vert?-3.4:-8.75;
  if(vert){D.pill('ancien brin',-3.2,yc+Y+1.35,{al:o,size:.42,bg:'#3550c8',fg:'#fff',w:700});D.pill('nouveau brin',2.6,yc,{al:n,size:.42,bg:ORANGE,fg:'#fff',w:700});D.pill('ancien brin',-3.2,yc-Y-1.35,{al:o,size:.42,bg:'#3550c8',fg:'#fff',w:700})}
  else for(const[y,q]of[[yc+Y,1],[yc-Y,-1]]){D.pill('ancien',x,y+q*.95,{al:o,size:.42,bg:'#3550c8',fg:'#fff',w:700});D.pill('nouveau',x,y-q*.95,{al:n,size:.42,bg:ORANGE,fg:'#fff',w:700})}
  D.pill(vert?'semi-conservatrice :|la moitié est conservée':'semi-conservatrice : la moitié est conservée',0,vert?-4.35:-3.55,{al:a0*seg(t,at('bilan',3,.72),at('bilan',3,.82)),size:.50,min:14,w:750,bg:GOLD})}
 // many origins at once
 const a1=show(t,b[4].t0+.2,b[5].t0+.35,.5);if(a1>0){const W=(D.W/U)/2-.7,O=[-.86,-.52,-.13,.22,.60,.90],gr=seg(t,at('bilan',4,.05),at('bilan',4,.50)),p=lin(t,at('bilan',4,.30),at('bilan',4,1.16)),off=x=>{let m=0;O.forEach((o,i)=>{const w=(p*.50+gr*.07)*(1+.12*Math.sin(i*2.3))*W,d=w-Math.abs(x-o*W);if(d>0)m=1-(1-m)*(1-ez(d/(vert?1.2:1.7)))});return m},yb=-.15,ln=(f,c,w,cond)=>{g.lineJoin=g.lineCap='round';for(const[cc,ww,dy]of[[c[0],1,0],[c[1],.74,.05],[c[2],.2,.2]]){g.globalAlpha=a1;g.strokeStyle=cc;g.lineWidth=w*ww*U;g.beginPath();let on=false;for(let x=-W-1.2;x<=W+1.2;x+=.07){const o=off(x);if(cond&&o<.55){on=false;continue}const X=D.X(x),Y=D.Y(f(x,o))-w*dy*U;on?g.lineTo(X,Y):g.moveTo(X,Y);on=true}g.stroke()}g.globalAlpha=1},wave=x=>.22*Math.sin(x*.55+.6);
  for(const s of[1,-1]){ln((x,o)=>yb+wave(x)+s*(.17+1.05*o),TUBE.o,.24);ln((x,o)=>yb+wave(x)+s*(.17+1.05*o-.36),TUBE.n,.24,1)}
  O.forEach((o,i)=>{D.arrow(o*W,yb+wave(o*W)+2.62,o*W,yb+wave(o*W)+1.80,a1*seg(t,at('bilan',4,.12)+i*.12,at('bilan',4,.12)+i*.12+.3)*(1-seg(p,.7,.9)),INK,.11)});big('Des milliers d’origines',0,3.5,vert?.50:.62,a1,{w:750});
  const X=0,Y=vert?-2.75:-2.45,bw=vert?8.6:10.4;g.globalAlpha=a1;g.fillStyle='#fff';D.rr(D.X(X-bw/2),D.Y(Y+.26),bw*U,.52*U,.26*U);g.fill();g.fillStyle=ORANGE;D.rr(D.X(X-bw/2),D.Y(Y+.26),Math.max(.52,bw*p)*U,.52*U,.26*U);g.fill();g.globalAlpha=1;if(vert){big('0 h',X-bw/2-.1,Y-.68,.40,a1,{al:'left',w:600});big('environ 8 h',X+bw/2+.1,Y-.68,.40,a1,{al:'right',w:700})}else{big('0 h',X-bw/2-.35,Y,.44,a1,{al:'right',w:600});big('environ 8 h',X+bw/2+.35,Y,.44,a1,{al:'left',w:700})}D.pill('avec une seule origine par chromosome :|plusieurs semaines',0,vert?-4.75:Y-1.05,{al:a1*seg(t,dit('bilan',4,'et non','and not',-.1),dit('bilan',4,'et non','and not',.3)),size:vert?.36:.36,w:600})}
 // the cell divides
 const a2=show(t,b[5].t0+.15,SC.preuve.t0+.5,.5);if(a2>0){const k=lin(t,at('bilan',5,.10),at('bilan',5,.64)),r=(vert?2.1:2.8),cy=vert?.35:.15;
  const zc=vert?.98:1.32,W=10.4*zc,sep=2.62*k*zc,no=3.4*zc;D.pic('ombre',0,cy-.5,W*.9,a2*.12);division(k*15,cy,W,zc,a2);
  D.pic('noyau',0,cy,no*1.05,a2*(1-seg(k,.02,.22)));for(const s of[-1,1])D.pic('noyau',s*sep,cy,no*.82,a2*seg(k,.62,.86));
  for(const[s,ks]of[[-1,'on'],[1,'no']]){const q=vert?.8:1,z=.40*zc/q,x=s*sep,y=cy-s*.56*zc*(1-ez(k*1.7));world(x/(-DX*z*q),-y/(z*q),z);const[S,Q]=helice(-3,3,{k:[...ks],turn:t*.4});strands(S,Q,a2)}hud();
  D.pill('cellule fille',-sep,cy-r-.45,{al:a2*seg(t,at('bilan',5,.62),at('bilan',5,.74)),size:.46,w:700});D.pill('cellule fille',sep,cy-r-.45,{al:a2*seg(t,at('bilan',5,.62),at('bilan',5,.74)),size:.46,w:700});big('Le même ADN dans chaque cellule',0,vert?4.3:3.55,vert?.48:.60,a2*seg(t,at('bilan',5,.78),at('bilan',5,.92)),{w:750})}}

/* ---- one frame ---- */
function draw(t){layout(t);const g=D.g;g.setTransform(D.k,0,0,D.k,0,0);g.globalAlpha=1;g.fillStyle=ground(t);g.fillRect(0,0,D.W,D.H);
 const c=g.createRadialGradient(D.ox,D.oy-1.5*D.u,0,D.ox,D.oy,10.5*D.u);c.addColorStop(0,'rgba(255,255,255,.62)');c.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=c;g.fillRect(0,0,D.W,D.H);
 opening(t);bouts(t);const vue=seg(t,SC[1].t0+.1,SC[1].t0+.7)*(1-seg(t,SC.bilan.t0,SC.bilan.t0+.5));
 if(vue>0){tw=TW*(1+.95*seg(t,...T.tord)*(1-seg(t,...T.detend)));mou=1-.42*bump(t,at(2,0,.14),at(2,0,.56));world(...camera(t));const M=adn(t);
  const y=show(t,at(1,3,.22),SC[2].t0+.45);if(y>0){g.globalAlpha=y*.55;g.strokeStyle=GOLD;g.lineWidth=1.05*D.u;g.lineCap=g.lineJoin='round';for(const s of[1,-1]){g.beginPath();for(let n=M.F-12;n<=M.F+4;n+=.5){const p=geo(Math.min(n,M.F),s,M.F,M.G);g[n>M.F-12?'lineTo':'moveTo'](D.X(n*DX),D.Y(p.y))}g.stroke()}g.globalAlpha=1}
  if(t<SC[10].t0+.7){enzymes(t,M);fixatrices(t,M);strands([M.LA,M.LB,M.lit,M.lag],M.pairs,1,seg(V.u/U,.5,.7));hud();signes(t,M);gros(t)}tw=TW;mou=1;hud();reparer(t);erreurs(t);outils(t,liste(t));plaque(t);
  if(vue<1){g.globalAlpha=1-vue;g.fillStyle=ground(t);g.fillRect(0,0,D.W,D.H);g.globalAlpha=1;if(t<SC[1].t0+1)bouts(t)}}
 tw=TW;mou=1;hud();bulle(t);hud();bilan(t);hud();preuve(t);hud();telo(t);hud()}
/* The scenes added after the nine first steps: the repair of step 10, the whole bubble at work, the proof of 1958, the ends of chromosomes.
   Same tools and same units as film.js. tempsScenes: the key moments, found with the words of the voice. */
function tempsScenes(){const b=SC[10].beats,p=SC.preuve.beats;return{
 rep:{reste:dit(10,0,'échappent','escape'),entre:dit(10,0,'D’autres','Other',-.7),arrive:b[1].t0-.7,coupe:dit(10,1,'enlèvent','remove',.15),part:dit(10,1,'porte','carries',-.2),pol:dit(10,1,'Une polymérase','A polymerase',-.75),refait:[dit(10,1,'Une polymérase','A polymerase',.45),dit(10,1,'la ligaze','lygase',.25)],lig:dit(10,1,'la ligaze','lygase',-.15),scelle:b[2].t0-.75,nom:dit(10,2,'réparation','mismatch'),mot:dit(10,2,'mauvaise','wrong',-.4)},
 exc:{part:b[3].t0,uv:dit(10,3,'Les rayons','Ultraviolet',-.2),soude:dit(10,3,'soudent','fuse',.1),entre:b[4].t0-.1,coupe:dit(10,4,'coupent','cut',.35),part2:dit(10,4,'abîmée','damaged',.1),modele:dit(10,4,'l’autre','the other',-.1),pol:dit(10,4,'abîmée','part',.15),refait:[dit(10,4,'l’autre','the other',.55),dit(10,4,'modèle','template',.35)],lig:dit(10,4,'modèle','template',.05),scelle:dit(10,4,'C’est','This',.45),nom:dit(10,4,'réparation','excision')},
 tout:[SC.bilan.t0,SC.bilan.beats[2].t0]}}

/* ---- a flat piece of double strand, seen close up. seq: letters of the upper strand; s: strand that gets repaired (1 upper, -1 lower), from nucleotide a to b.
   o.ote: 0 to 1, the piece leaves; o.e: how many nucleotides are back; o.joint: the last cut is closed; o.faux: wrong letter in the middle; o.bosse: how much the pair sticks out; o.dimere: two T joined ---- */
const lettres=(g,c)=>{const q={};[...(g+c)].forEach((x,i)=>q[i-g.length]=x);return q};
const REP1=lettres('TCAGGTACCGATTGCATACA','GCTAGTCGGATACCATGTCAG'),REP2=lettres('GACTGCAGTCAGATGCAGTC','TTGACGTCAGCATGCAGTCAG');
function duplex(t,N,seq,s,a,b,o){const A=[],B=[],M=[],Q=[],dir=s<0?1:-1,rang=n=>dir>0?n-a:b-n,trou=o.ote>0,fait=n=>cl(o.e-rang(n));
 for(let n=-N;n<=N;n++){const h=((n%3)+3)%3==0?1:0,dy=.34*(o.bosse||0)*(Math.exp(-((n/1.15)**2))),top={x:n*DX,y:R+(s>0||o.faux?dy:0),nx:0,ny:-1,c:1,z:0,b:seq[n],k:'o',lk:n>-N,ch:-h,al:1},bas={x:n*DX,y:-R-(s<0?dy:0),nx:0,ny:1,c:1,z:0,b:COMP[seq[n]],k:'n',lk:n>-N,ch:h,al:1},moi=s>0?top:bas,dans=n>=a&&n<=b;let hb=1;
  if(o.dimere&&(n===0||n===1)){moi.x+=(n?-1:1)*.10*o.dimere;moi.ro=(n?1:-1)*.10*o.dimere;hb=1-o.dimere}
  if(dans&&trou){const v={...moi,b:o.faux&&n===0?o.faux:moi.b,y:moi.y+s*2.6*ez(o.ote),al:1-seg(o.ote,.45,1),lk:n>a};if(v.al>.02)M.push(v);const k=fait(n);if(k<=0)moi.al=0;else{const q=ez(k);moi.al=Math.min(1,k*3);moi.x+=dir*.55*(1-q);moi.y+=s*2.1*(1-q);moi.ro=0}hb=k>=1?1:0;
   // links between the new nucleotides, and the cut that stays until the ligase closes it
   moi.lk=k>=1&&(dir>0?(n===a?true:fait(n-1)>=1):(n===a?o.joint:fait(n-1)>=1))}
  else if(dans&&o.faux&&n===0){moi.b=o.faux;moi.ro=.12*Math.cos(t*2.2);hb=0}
  if(!dans&&trou){if(n===b+1)moi.lk=dir>0?!!o.joint:fait(b)>=1;if(o.coupe&&n===b+1&&o.ote<=0)moi.lk=false}
  if(o.coupe&&!trou&&(n===a||n===b+1))moi.lk=false;
  A.push(top);B.push(bas);Q.push([top,bas,hb])}
 return[[A,B,M],Q]}
function soleil(x,y,r,al,t){if(al<.01)return;const g=D.g;D.pic('halo',x,y,r*5,al*.55);g.globalAlpha=al;g.strokeStyle='#f0a400';g.lineCap='round';g.lineWidth=.17*r*D.u;g.beginPath();for(let i=0;i<12;i++){const a=i*Math.PI/6+t*.15;g.moveTo(D.X(x+Math.cos(a)*r*1.28),D.Y(y+Math.sin(a)*r*1.28));g.lineTo(D.X(x+Math.cos(a)*r*1.62),D.Y(y+Math.sin(a)*r*1.62))}g.stroke();const q=g.createRadialGradient(D.X(x-.3*r),D.Y(y+.3*r),0,D.X(x),D.Y(y),r*D.u);q.addColorStop(0,'#fff3b8');q.addColorStop(.5,'#ffcf3d');q.addColorStop(1,'#f5a800');g.fillStyle=q;g.beginPath();g.arc(D.X(x),D.Y(y),r*D.u,0,7);g.fill();g.globalAlpha=1}
/* a wavy ray from one point to another; k: how far it has gone */
function rayon(x0,y0,x1,y1,k,al,t,c){if(al<.02||k<=0)return;const g=D.g,l=Math.hypot(x1-x0,y1-y0),dx=(x1-x0)/l,dy=(y1-y0)/l,m=l*k,tete=.42;g.globalAlpha=al;g.strokeStyle=g.fillStyle=c;g.lineCap=g.lineJoin='round';g.lineWidth=.12*D.u;g.beginPath();for(let s=0;s<=Math.max(0,m-tete);s+=.06){const w=.17*Math.sin(s*7-t*9)*Math.min(1,s*3,(m-tete-s)*3),X=D.X(x0+dx*s-dy*w),Y=D.Y(y0+dy*s+dx*w);s?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke();if(m>tete){const a=Math.atan2(dy,dx),X=x0+dx*m,Y=y0+dy*m;g.beginPath();g.moveTo(D.X(X),D.Y(Y));for(const s of[-1,1])g.lineTo(D.X(X-Math.cos(a+s*.5)*tete),D.Y(Y-Math.sin(a+s*.5)*tete));g.fill()}g.globalAlpha=1}
/* scissors marks where the strand is cut */
function ciseau(x,y,k,al){if(k<=0||al<.02)return;const g=D.g;g.globalAlpha=al*Math.min(1,k*4);g.strokeStyle=RED;g.lineCap='round';g.lineWidth=.11*D.u;const h=.55;g.setLineDash([.16*D.u,.17*D.u]);g.beginPath();g.moveTo(D.X(x),D.Y(y+h));g.lineTo(D.X(x),D.Y(y-h));g.stroke();g.setLineDash([]);g.globalAlpha=1}

/* ---- step 10 ---- */
function reparer(t){const s=SC[10],b=s.beats,q=T.rep,x=T.exc;if(t<s.t0-.1||t>SC.bilan.t0+.6)return;const g=D.g,al=show(t,s.t0+.02,SC.bilan.t0+.5,.5);
 g.globalAlpha=al;g.fillStyle=ground(t);g.fillRect(0,0,D.W,D.H);const c=g.createRadialGradient(HX,HY,0,HX,HY,9*U);c.addColorStop(0,'rgba(255,255,255,.7)');c.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=c;g.fillRect(0,0,D.W,D.H);g.globalAlpha=1;
 const N=vert?11:15,z=1.42,yc=vert?.45:-.10,un=al*(1-seg(t,x.part-.05,x.part+.5)),deux=al*seg(t,x.part+.15,x.part+.7),pu=.5+.5*Math.sin(t*4.2),on=(a,b,d=.3)=>show(t,a,b,d);
 if(un>.01){const a=-3,e=3,ote=seg(t,q.part,q.part+1.1),fait=lin(t,...q.refait)*7,joint=t>=q.scelle,rx=L(-(N+7)*DX,0,lin(t,q.entre,q.arrive)),rk=seg(t,q.part+.1,q.part+1.0);world(0,-yc/z,z);
  if(t>q.entre)prot('repare',rx,.03*Math.sin(t*6)*(t<q.arrive?1:0)+7*rk,un*(1-seg(rk,.6,1)));
  {const k=seg(t,q.pol,q.pol+.8),v=seg(t,q.refait[1]+.15,q.refait[1]+1.0);if(k>0&&v<1)prot('pol3',(L(a-1.6,e-1.2,cl(fait/7)))*DX,-6.5*(1-k)-6.5*v,un*(1-v),{st:fait%1?.5-.5*Math.cos(2*Math.PI*fait):0,z:.92})}
  {const k=seg(t,q.lig,q.lig+.8),v=seg(t,q.scelle+.75,q.scelle+1.55);if(k>0&&v<1)prot('ligase',(e+.5)*DX,-6.5*(1-k)-6.5*v,un*(1-v))}
  const[S,Q]=duplex(t,N,REP1,-1,a,e,{faux:'T',bosse:1-ote,ote,e:fait,joint,coupe:t>=q.coupe+.35});strands(S,Q,un);const p=(n,y)=>P(n*DX,y);hud();
  const m=p(0,0),ro=on(s.t0+.45,q.coupe+.1);cadre(m[0],m[1],.66*V.u/U,(2*R+1.05)*V.u/U,un*ro*(.75+.25*pu),RED);D.pill('T en face de G',m[0]+(vert?0:0),m[1]-(vert?2.75:3.15),{al:un*on(s.t0+.5,q.entre+.2),size:.46,w:700,bg:RED,fg:'#fff'});D.pill('la relecture ne l’a pas vue',m[0],m[1]+(vert?2.75:3.0),{al:un*on(q.reste,q.entre+.5),size:.44,w:650});
  for(const n of[a-.5,e+.5]){const k=p(n,-R);ciseau(k[0],k[1],(t-q.coupe-.1)/.4,un*(1-seg(t,q.part+.5,q.part+.9)));D.land(k[0],k[1],(t-q.coupe-.3)/.7,RED,.8)}
  const w=p(0,-R);D.pill('morceau enlevé',w[0]+(vert?0:4.9),w[1]-(vert?2.3:1.5)-.5*ote,{al:un*on(q.part+.35,q.pol+.35,.25),size:.42,w:650});
  const j=p(e+.5,-R);D.land(j[0],j[1],(t-q.scelle)/1.0,GOLD,1.4);D.ring(j[0],j[1],.36+.04*pu,un*on(q.refait[1]+.1,q.scelle),RED);
  const ok=un*on(q.scelle+.5,x.part+.3);cadre(m[0],m[1],.66*V.u/U,(2*R+.55)*V.u/U,ok,GREEN);
  const n=un*seg(t,q.nom-.1,q.nom+.3);D.pill('réparation des mésappariements',0,yc+(vert?3.9:3.05),{al:n,size:vert?.46:.56,w:750,bg:GOLD});
  const d=un*seg(t,q.mot,q.mot+.35),yd=yc-(vert?3.6:3.05),k=vert?.86:1,tu=(c,x,u)=>{g.globalAlpha=d;g.fillStyle={G:'#ffc638',T:'#ff7566',C:'#4facf7'}[c];D.rr(D.X(x-.36*k),D.Y(yd+.42*k),.72*k*U,.84*k*U,.16*U);g.fill();g.globalAlpha=1;big(c,x,yd,.46*k,d,{w:750})};
  if(d>.01){const X=vert?-4.5:-6.1,larg=_([5.15,6.35],[4.2,5.4])[vert?0:1];for(const[u,c,co]of[[0,'T',RED],[1,'C',GREEN]]){const x0=X+u*(larg+.25);card(x0-.95*k+larg/2,yd,larg,1.35,d);tu('G',x0-.30*k,0);tu(c,x0+.62*k,0);big(u?'bonne paire':'mésappariement',x0+(vert?1.18:1.32),yd,vert?.33:.40,d,{al:'left',w:700,c:co})}}}
 if(deux>.01){const a=-3,e=4,ote=seg(t,x.part2,x.part2+1.1),fait=lin(t,...x.refait)*8,joint=t>=x.scelle,dim=seg(t,x.soude,x.soude+.35),rk=seg(t,x.entre,x.entre+.8),rv=seg(t,x.part2+.15,x.part2+1.05);world(.5,-yc/z,z);
  if(t>x.entre&&rv<1)prot('repare',.5*DX,7*(1-rk)+7*rv,deux*(1-seg(rv,.6,1)));
  {const k=seg(t,x.pol,x.pol+.8),v=seg(t,x.refait[1]+.15,x.refait[1]+1.0);if(k>0&&v<1)prot('pol1',L(e+1.4,a+1.2,cl(fait/8))*DX,6.5*(1-k)+6.5*v,deux*(1-v),{st:fait%1?.5-.5*Math.cos(2*Math.PI*fait):0})}
  {const k=seg(t,x.lig,x.lig+.8),v=seg(t,x.scelle+.75,x.scelle+1.55);if(k>0&&v<1)prot('ligase',(a-.5)*DX,6.5*(1-k)+6.5*v,deux*(1-v))}
  const[S,Q]=duplex(t,N,REP2,1,a,e,{bosse:dim*(1-ote),dimere:dim*(ote>0?1-ote:1),ote,e:fait,joint,coupe:t>=x.coupe+.35});strands(S,Q,deux);const p=(n,y)=>P(n*DX,y);
  // the bond between the two T
  if(dim>0&&ote<.6){const y=R+.34*dim-.42+2.6*ez(ote),g=D.g;D.pic('halo',.5*DX,y,1.2,deux*dim*(1-ote)*.8);g.globalAlpha=deux*dim*(1-seg(ote,.3,.6));g.strokeStyle=RED;g.lineCap='round';g.lineWidth=.16*D.u;g.beginPath();g.moveTo(D.X(.12*DX),D.Y(y));g.lineTo(D.X(.88*DX),D.Y(y));g.stroke();g.globalAlpha=1}
  hud();const m=p(.5,R),sx=vert?-3.7:-6.9,sy=vert?yc+4.5:2.95,so=deux*on(x.part+.3,x.entre+.4);soleil(sx,sy,vert?.72:.85,so,t);const kr=seg(t,x.uv,x.soude);
  for(const d of[-.35,.35])rayon(sx+1.5+d*.4,sy-(vert?1.2:.75)-d*.5,m[0]-.5+d,m[1]+.95-d*.1,kr,so*(1-seg(t,x.soude+1.0,x.soude+1.5)),t,VIOLET);D.pill('rayons UV',vert?sx+3.0:sx+3.3,sy+(vert?.25:.45),{al:so*seg(t,x.uv+.1,x.uv+.4),size:.44,w:700,bg:'#e9defc'});
  D.land(m[0],m[1],(t-x.soude)/.9,RED,1.1);D.pill('deux T soudés :|l’ADN fait une bosse',m[0]+(vert?1.4:4.6),m[1]+(vert?1.9:1.55),{al:deux*on(x.soude+.25,x.entre+.35),size:.42,w:700,bg:RED,fg:'#fff'});
  for(const n of[a-.5,e+.5]){const k=p(n,R);ciseau(k[0],k[1],(t-x.coupe-.1)/.4,deux*(1-seg(t,x.part2+.5,x.part2+.9)));D.land(k[0],k[1],(t-x.coupe-.3)/.7,RED,.8)}
  {const w=(e-a+1)*DX*V.u/U,k=deux*on(x.modele,x.scelle+.3),y=p(0,-R)[1];cadre(m[0],y+.18*V.u/U,w+.1,1.55*V.u/U,k,GOLD);D.pill('modèle',m[0],y-(vert?1.55:1.7),{al:k,size:.46,w:700,bg:GOLD})}
  const j=p(a-.5,R);D.land(j[0],j[1],(t-x.scelle)/1.0,GOLD,1.4);D.ring(j[0],j[1],.36+.04*pu,deux*on(x.refait[1]+.1,x.scelle),RED);
  const fin=1-seg(t,SC[10].beats[5].t0-.1,SC[10].beats[5].t0+.35),n=deux*fin*seg(t,x.nom-.1,x.nom+.3);D.pill('réparation par excision',0,yc+(vert?3.9:3.05),{al:n,size:vert?.50:.56,w:750,bg:GOLD});D.pill('exciser = couper et enlever',0,yc-(vert?3.6:3.05),{al:deux*fin*seg(t,x.nom+.5,x.nom+.9),size:.44,w:650})}}

/* ---- the whole bubble at work (first two sentences of the summary). p: how far each fork is from the origin; everything follows from p.
   A new strand is counted along its own direction: m = ... -2 -1 | 0 1 2 ...  m < 0 is made in pieces, m >= 0 without stopping.
   d = 1: the upper strand, made from left to right. d = -1: the lower one, made from right to left (the same picture, turned by half a turn) ---- */
const LF=7,NE=6.5;                                                     // length of a piece, and how far the fork moves while it is made
function brinNeuf(d,p,a0,tpl){const S=[],Q=[],E=[],n=m=>d>0?m:-1-m,mettre=(m,k,al,lk)=>{const q=tpl[n(m)];if(!q)return;const f=face(q,{b:k==='r'?rna(COMP[q.b]):COMP[q.b],k,al,lk,ch:((m%3)+3)%3==1?d:0});S.push(f);if(al>.6)Q.push([q,f])};
 const dernier=Math.floor((p-6-a0)/LF);
 for(let j=dernier;j>=-1;j--){const tete=j<0,a=a0+LF*j,p0=tete?0:-1-a,ne=a+6,c=tete?p-8.5:Math.min(LF,(p-ne)*LF/NE),fin=a+LF+6+NE,r=cl((p-fin-.3)/2.4)*3,colle=p>=fin+4.2;   // fin: the piece before it has arrived, its primer can go
  for(let i=0;i<c;i++){let k=i<3?'r':'n',al=cl((c-i)*2);if(i<3&&r>i){const f=cl(r-i);k=f<.5?'r':'n';al=Math.abs(2*f-1)}mettre(p0+i,k,al,i===0?r>0:i<3?(i<r||i-1>=r):i===3?(r<=0||colle):true)}
  if(tete)E.push(['pol3',c+.2,1]);
  else if(j===dernier){const u=cl((p-ne)/2.6),v=ez((p-ne-1.6)/1.4);if(c<LF)E.push(['primase',p0+1,ez(u*3)*(1-ez((p-ne-2.2)/1.0))]);E.push(['pol3',L(p0-1+LF*2,p0+Math.max(c,2.4),v),1,(1-v)*v*9])}
  if(p>fin-.6&&p<fin+3.4)E.push(['pol1',p0+Math.max(.2,r)-.3,ez((p-fin+.6)/.8)*(1-ez((p-fin-2.6)/.8))]);if(p>fin+2.6&&p<fin+5.8)E.push(['ligase',p0+2.5,ez((p-fin-2.6)/.9)*(1-ez((p-fin-4.9)/.9))])}
 return{S,Q,E,n,vide:[d>0?-p:-p,-1-(a0+LF*Math.max(0,dernier))-2,p-4.5]}}
const a_=e=>e[4];
function bulle(t){const b=SC.bilan.beats,al=show(t,b[0].t0-.05,b[2].t0+.35,.5);if(al<.01)return;const z=vert?.47:.52,p=(vert?14:17.2)+(t-b[0].t0)*(vert?.50:.60),F=p,G=-1-p,A={},B={},LA=[],LB=[],pairs=[];world(-.5,vert?.3:0,z);
 const a0=Math.floor(-V.ox/V.u/DX)-1,a1=Math.ceil((D.W-V.ox)/V.u/DX)+1;for(let n=a0;n<=a1;n++){const h=((n%3)+3)%3==0?1:0;A[n]={...geo(n,1,F,G),b:SEQ[((n%60)+60)%60],k:'o',lk:n>a0,ch:-h};B[n]={...geo(n,-1,F,G),b:COMP[A[n].b],k:'o',lk:n>a0,ch:h};LA.push(A[n]);LB.push(B[n]);const o=Math.max(n-F,G-n);if(o>-.4)pairs.push([A[n],B[n],seg(o,-.4,.5)])}
 const up=brinNeuf(1,p,3,A),lo=brinNeuf(-1,p,6,B),evi=seg(t,b[1].t0-.15,b[1].t0+.55),ea=al*(1-.82*evi),k=vert?.95:.92,noms=[];
 // enzymes, behind the DNA
 for(const s of[1,-1]){const f=s>0?F:G;prot('gyrase',(f+s*7.2)*DX,0,ea,{z:k});prot('helicase',f*DX+.12*s,0,ea,{st:p*.36});if(s>0)noms.push(['helicase',f*DX,0,1,1],['gyrase',(f+s*7.2)*DX,0,-1,1])}
 for(const[s,q]of[[1,up],[-1,lo]])for(const[n,m,a,lev]of q.E){const i=q.n(m),g=geo(i,s,F,G),y=s*(Math.abs(g.y)-R);prot(n,i*DX,y+s*(lev||0),ea*a,{z:k,st:n[0]==='p'&&n[1]==='o'?.5-.5*Math.cos(2*Math.PI*m):0});if(a>.5)noms.push([n,i*DX,y,s,a])}
 // the small proteins that hold the single strands
 for(const[s,q]of[[1,up],[-1,lo]])for(let m=Math.ceil(-p)+5;m<p-4;m++){const seul=m<q.vide[1]||m>p-8.5+4;if(!seul||((m%3)+3)%3)continue;const g=geo(q.n(m),s,F,G);D.pic('ssb0',g.x-g.nx*.12,g.y-g.ny*.12,2.25,ea*.95)}
 strands([LA,LB,up.S,lo.S],[...pairs,...up.Q,...lo.Q],al,0);const H=(x,y)=>P(x,y);hud();
 const g=D.g,[ox]=H(-.5*DX,0),top=H(0,HL+2*R)[1],bas=H(0,-HL-2*R)[1];
 // names of the enzymes, once, while the voice says "all these enzymes"
 {const vu={},rang={},q=al*seg(t,dit('bilan',0,'toutes','all',-.1),dit('bilan',0,'toutes','all',.4))*(1-evi),px=Math.max(11,(vert?.34:.38)*U),nom=n=>vert&&n[1]==='o'?ENZ[n].k.replace('Polymérase','Pol.'):ENZ[n].k;
  // the enzymes that are there all the time come first
  for(const[n,x,y,s,a]of noms.sort((e,f)=>(e[0]==='primase')-(f[0]==='primase')||(e[0]==='pol3')-(f[0]==='pol3')||a_(f)-a_(e))){const c=n+(n==='pol3'?s:'');if(vu[c])continue;const[X]=H(x,0),Y=n==='helicase'?H(0,3.3)[1]:n==='gyrase'?H(0,-3.4)[1]:s>0?top+(vert?.85:.55):bas-(vert?.85:.55),w=(D.width(nom(n),px,700)+px*1.44)/U,l=rang[Y]=rang[Y]||[];let libre=1;for(const[u,v]of l)libre=Math.min(libre,seg(Math.abs(X-u)-(w+v)/2,-.05,.25));if(libre<.02)continue;vu[c]=1;l.push([X,w]);D.pill(nom(n),X,Y,{al:q*libre*seg(a,.55,.9),size:vert?.34:.38,min:11,w:700,bg:ENZ[n].c})}}
 // the origin, and the two forks that move away from it
 g.globalAlpha=al*.8;g.strokeStyle=INK;g.lineWidth=.05*U;g.setLineDash([.18*U,.16*U]);g.beginPath();g.moveTo(D.X(ox),D.Y(top+.1));g.lineTo(D.X(ox),D.Y(bas-.1));g.stroke();g.setLineDash([]);g.globalAlpha=1;D.pill('origine',ox,0,{al,size:vert?.36:.42,w:700,bg:GOLD});
 {const q=al*seg(t,dit('bilan',0,'aux deux','at both',-.1),dit('bilan',0,'aux deux','at both',.4));for(const s of[1,-1]){const x=H((s>0?F:G)*DX,0)[0],y=vert?bas-2.2:-3.55;D.arrow(x-s*.9,y,x+s*.9,y,q,INK,.14)}D.pill('deux fourches',0,vert?bas-2.2:-3.55,{al:q,size:.42,w:700})}
 // each new strand: made without stopping on one side, in pieces on the other
 {const c=dit('bilan',1,'directeur','leading'),e=dit('bilan',1,'discontinu','lagging'),X=vert?2.75:4.6,q=(s,a)=>al*seg(t,a+(s>0?0:.45),a+(s>0?0:.45)+.35),yy=s=>s>0?top+(vert?.75:.75):bas-(vert?.75:.75);
  for(const s of[1,-1]){D.pill('brin directeur',ox+s*X,yy(s),{al:q(s,c),size:vert?.38:.48,w:750,bg:ORANGE,fg:'#fff'});D.pill('brin discontinu',ox-s*X,yy(s),{al:q(s,e),size:vert?.38:.48,w:750,bg:INK,fg:'#fff'})}
  const m=al*evi;for(const s of[1,-1]){const y=H(0,s*(HL-R-.45))[1],l=vert?3.9:6.2;D.arrow(ox-s*l,y,ox-s*.9,y,m*.9,ORANGE,.10);D.arrow(ox+s*.9,y,ox+s*l,y,m*.9,ORANGE,.10)}}}

/* ---- strands seen from far: thick lines. q: the kinds of its equal parts ---- */
TUBE.g=['#8a5a00','#f2b21d','#ffe08a'];TUBE.x=['#6b6480','#a8a2bb','#d9d5e4'];
function trait(x0,x1,y,q,al,w=.24){if(al<.01)return;const g=D.g,X0=D.X(x0),X1=D.X(x1),n=q.length;g.lineCap='round';for(const[i,f,d]of[[0,1,0],[1,.72,.05],[2,.2,.22]]){let c=TUBE[q[0]][i];if(n>1){c=g.createLinearGradient(X0,0,X1,0);[...q].forEach((k,j)=>{c.addColorStop(j/n,TUBE[k][i]);c.addColorStop((j+1)/n,TUBE[k][i])})}g.globalAlpha=al;g.strokeStyle=c;g.lineWidth=w*f*D.u;g.beginPath();g.moveTo(X0,D.Y(y)-w*d*D.u);g.lineTo(X1,D.Y(y)-w*d*D.u);g.stroke()}g.globalAlpha=1}
/* a molecule: two strands, a above and b below */
function molec(x,y,w,a,b,al,z=1){if(al<.01)return;const g=D.g,e=.20*z;g.globalAlpha=al*.55;g.strokeStyle=INK;g.lineCap='butt';g.lineWidth=.05*z*D.u;g.beginPath();for(let i=1,n=Math.round(w/(.34*z));i<n;i++){const X=D.X(x-w/2+w*i/n);g.moveTo(X,D.Y(y+e));g.lineTo(X,D.Y(y-e))}g.stroke();g.globalAlpha=1;trait(x-w/2,x+w/2,y+e,a,al,.21*z);trait(x-w/2,x+w/2,y-e,b,al,.21*z)}
/* the circular DNA of a bacterium: two closed strands, a outside and b inside */
function anneau(x,y,rx,ry,a,b,al,w=.17){if(al<.01)return;const g=D.g;for(const[k,d]of[[a,0],[b,w*1.25]])for(const[i,f]of[[0,1],[1,.70],[2,.2]]){g.globalAlpha=al;g.strokeStyle=TUBE[k][i];g.lineWidth=w*f*D.u;g.beginPath();g.ellipse(D.X(x),D.Y(y)-(i==2?w*.2*D.u:0),(rx-d)*D.u,(ry-d)*D.u,0,0,7);g.stroke()}g.globalAlpha=1}
const bacterie=(x,y,w,a,b,al,ro=0)=>{if(al<.01)return;D.pic('ombre',x+.03*w,y-.07*w,w*1.04,al*.22);D.pic('bact0',x,y,w,al,ro);if(!ro)anneau(x,y,.255*w,.098*w,a,b,al,.024*w)};
/* a test tube. B: bands [height from -1 (bottom) to 1 (top), strength]; o.pts: small pieces of DNA [x, y, colour] */
function eprouvette(x,y,h,al,B,o={}){if(al<.01)return()=>0;const g=D.g,u=D.u,w=(o.w||.95),X=D.X(x-w/2),Y=D.Y(y+h/2),W=w*u,H=h*u,trace=d=>{g.beginPath();g.moveTo(X+d,Y);g.lineTo(X+d,Y+H-W/2);g.arc(X+W/2,Y+H-W/2,W/2-d,Math.PI,0,true);g.lineTo(X+W-d,Y)},niveau=.36*u,yb=q=>Y+niveau+(H-niveau)*(.5-.43*q);
 g.save();g.globalAlpha=al;trace(0);g.fillStyle='rgba(255,255,255,.75)';g.fill();trace(.04*u);g.clip();const c=g.createLinearGradient(0,Y+niveau,0,Y+H);c.addColorStop(0,'#eaf5ff');c.addColorStop(1,'#a9cbf2');g.fillStyle=c;g.fillRect(X,Y+niveau,W,H);
 for(const[q,k]of B){if(k<.01)continue;const e=.17*u*(o.bz||1),m=yb(q),v=g.createLinearGradient(0,m-e,0,m+e);for(const[s,a]of[[0,0],[.28,.75],[.5,1],[.72,.75],[1,0]])v.addColorStop(s,`rgba(27,22,51,${a*k})`);g.fillStyle=v;g.fillRect(X,m-e,W,2*e)}
 for(const[px,py,col]of o.pts||[]){g.fillStyle=col;g.beginPath();g.arc(X+W/2+px*W*.40,yb(py),.055*u,0,7);g.fill()}
 g.restore();g.globalAlpha=al;trace(0);g.strokeStyle='#7f86a3';g.lineWidth=.07*u;g.lineJoin='round';g.stroke();g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=.06*u;g.lineCap='round';g.beginPath();g.moveTo(X+.17*W,Y+.12*H);g.lineTo(X+.17*W,Y+.80*H);g.stroke();g.strokeStyle='#7f86a3';g.lineWidth=.10*u;g.beginPath();g.moveTo(X-.06*u,Y);g.lineTo(X+W+.06*u,Y);g.stroke();g.globalAlpha=1;return q=>(HY-yb(q))/U}
/* a flask, s: size, c: colour of what is inside, n: its name */
function flacon(x,y,s,c,al){if(al<.01)return;const g=D.g,q=(a,b)=>[D.X(x+a*s),D.Y(y+b*s)],trace=()=>{g.beginPath();g.moveTo(...q(-.62,2.7));g.lineTo(...q(-.62,1.25));g.quadraticCurveTo(...q(-.66,.95),...q(-.86,.60));g.lineTo(...q(-2.35,-1.75));g.quadraticCurveTo(...q(-2.72,-2.55),...q(-1.95,-2.6));g.lineTo(...q(1.95,-2.6));g.quadraticCurveTo(...q(2.72,-2.55),...q(2.35,-1.75));g.lineTo(...q(.86,.60));g.quadraticCurveTo(...q(.66,.95),...q(.62,1.25));g.lineTo(...q(.62,2.7))};
 g.save();g.globalAlpha=al;trace();g.fillStyle='rgba(255,255,255,.7)';g.fill();g.clip();const[,Y]=q(0,.10),[,Z]=q(0,-2.7),k=g.createLinearGradient(0,Y,0,Z);k.addColorStop(0,c[0]);k.addColorStop(1,c[1]);g.fillStyle=k;g.fillRect(D.X(x-3*s),Y,6*s*D.u,Z-Y);g.fillStyle='rgba(255,255,255,.55)';g.fillRect(D.X(x-3*s),Y,6*s*D.u,.09*s*D.u);g.restore();g.globalAlpha=al;trace();g.strokeStyle='#7f86a3';g.lineWidth=.10*s*D.u;g.lineJoin='round';g.stroke();g.lineCap='round';g.lineWidth=.17*s*D.u;g.beginPath();g.moveTo(...q(-.80,2.7));g.lineTo(...q(.80,2.7));g.stroke();g.globalAlpha=1}
/* a centrifuge seen from above, turned by the angle a; f: blur, from 0 (stopped) to 1 (full speed) */
function centri(x,y,r,a,f,al){if(al<.01)return;const g=D.g,X=D.X(x),Y=D.Y(y),q=r*D.u;D.pic('ombre',x+.2,y-.35,r*2.7,al*.3);g.globalAlpha=al;for(const[k,c]of[[1,'#8b93ad'],[.95,'#c6cddf'],[.86,'#e9edf6']]){g.fillStyle=c;g.beginPath();g.arc(X,Y,q*k,0,7);g.fill()}
 for(let i=0;i<6;i++)for(let j=0,n=f>.05?7:1;j<n;j++){const b=a+i*Math.PI/3-j*.075*f;g.save();g.translate(X,Y);g.rotate(b);g.globalAlpha=al*(n>1?.30*(1-j/n):1)*(j?1:1);g.fillStyle='#5b6382';g.beginPath();g.arc(q*.50,0,q*.13,Math.PI/2,-Math.PI/2);g.arc(q*.74,0,q*.13,-Math.PI/2,Math.PI/2);g.fill();g.fillStyle='#bfe0ff';g.beginPath();g.arc(q*.50,0,q*.085,Math.PI/2,-Math.PI/2);g.arc(q*.74,0,q*.085,-Math.PI/2,Math.PI/2);g.fill();g.restore()}
 g.globalAlpha=al;g.fillStyle='#8b93ad';g.beginPath();g.arc(X,Y,q*.17,0,7);g.fill();g.fillStyle='#dfe4f0';g.beginPath();g.arc(X,Y,q*.10,0,7);g.fill();g.globalAlpha=1}
/* a tick or a cross drawn by hand, k from 0 to 1 */
function marque(x,y,r,ok,k,al){if(k<=0||al<.02)return;const g=D.g,l=ok?[[[-.8,0],[-.2,-.65],[.9,.75]]]:[[[-.75,.75],[.75,-.75]],[[.75,.75],[-.75,-.75]]];for(const[c,w]of[['#fff',.52],[ok?GREEN:RED,.30]]){g.globalAlpha=al*Math.min(1,k*3);g.strokeStyle=c;g.lineCap=g.lineJoin='round';g.lineWidth=w*r*D.u;l.forEach((q,i)=>{const f=ok?k:cl(k*2-i);if(f<=0)return;const s=q.slice(1).map((p,j)=>Math.hypot(p[0]-q[j][0],p[1]-q[j][1])),T0=s.reduce((a,b)=>a+b,0);let reste=f*T0;g.beginPath();g.moveTo(D.X(x+q[0][0]*r),D.Y(y+q[0][1]*r));for(let j=0;j<s.length&&reste>0;j++){const v=Math.min(1,reste/s[j]);g.lineTo(D.X(x+L(q[j][0],q[j+1][0],v)*r),D.Y(y+L(q[j][1],q[j+1][1],v)*r));reste-=s[j]}g.stroke()})}g.globalAlpha=1}

/* ---- how do we know? The experiment of 1958 ---- */
const LEGER=['#ffe3c4','#ffb36b'],LOURD=['#cfdcff','#7f9bf0'],AZOTE={l:'^1^5N',n:'^1^4N'};
const MODELES=[{id:'c',nom:'Conservateur',dit:'l’ancienne molécule|reste entière',un:[['o','o'],['n','n']],deux:[['o','o'],['n','n'],['n','n'],['n','n']],b1:[[-.62,1],[.62,1]],b2:[[-.62,.55],[.62,1]]},
 {id:'s',nom:'Semi-conservateur',dit:'chaque molécule garde|un ancien brin',un:[['o','n'],['n','o']],deux:[['o','n'],['n','n'],['n','n'],['n','o']],b1:[[0,1]],b2:[[0,.8],[.62,.8]]},
 {id:'d',nom:'Dispersif',dit:'des morceaux anciens|et nouveaux, mélangés',un:[['onononon','nononono'],['nononono','onononon']],deux:[['onnnonnn','nnonnnon'],['nnonnnon','onnnonnn'],['nonnnonn','nnnonnno'],['nnnonnno','nonnnonn']],b1:[[0,1]],b2:[[.31,1]]}];
function preuve(t){const s=SC.preuve,b=s.beats;if(t<s.t0-.1||t>SC.telo.t0+.6)return;const g=D.g,al=show(t,s.t0+.05,SC.telo.t0+.5,.5),q=(i,j,d=.45)=>al*show(t,b[i].t0+.05,j==null?null:b[j].t0+.35,d),W2=D.W/U/2,m=(i,fr,en,d=0)=>dit('preuve',i,fr,en,d);
 // the question
 {const a=q(0,1);if(a>0){const z=vert?.62:.80,Y=vert?1.35:1.28,k=seg(t,m(0,'Meselson','Meselson',-.2),m(0,'Meselson','Meselson',.35)),N=vert?11:13,o=seg(t,m(0,'garde','keeps',-.1),m(0,'garde','keeps',.4)),up=vert?1.3:.62;for(const[u,ks]of[[1,'on'],[-1,'no']]){world(0,-(up+u*Y)/(z*(vert?.8:1)),z);const[S,Q]=helice(-N,N,{k:[...ks],turn:t*.35});for(const e of S[u>0?1:0])e.al=1-.55*o*(.5+.5*Math.sin(t*4));strands(S,Q,a)}hud();
   big('Chaque molécule garde un ancien brin ?',0,vert?4.55:3.45,vert?.44:.62,a,{w:750});
   if(k>0){const y=vert?-3.6:-2.75;card(0,y,vert?9.6:12.4,vert?2.3:1.9,a*k);big('Meselson et Stahl, 1958',0,y+.34,vert?.56:.66,a*k,{w:800});big('une expérience célèbre, avec des bactéries',0,y-.45,vert?.36:.42,a*k,{w:500})}}}
 // three models, before anyone knew
 {const a=q(1,2);if(a>0)MODELES.forEach((M,i)=>{const k=a*seg(t,m(1,['conservateur','semi-conservateur','dispersif'][i],['conservative','semi-conservative','dispersive'][i],-.25),m(1,['conservateur','semi-conservateur','dispersif'][i],['conservative','semi-conservative','dispersive'][i],.25)),w=vert?10.4:6.35,h=vert?3.55:7.3,x=vert?0:(i-1)*6.75,y=vert?(1-i)*3.8:0,mx=vert?x+2.6:x,mw=vert?3.8:4.3;card(x,y,w,h,a*(.5+.5*k));if(k<.01)return;
   if(vert){big(M.nom,x-w/2+.4,y+1.05,.46,k,{al:'left',w:800});D.mot(M.dit).split('|').forEach((l,j)=>big(l,x-w/2+.4,y+.15-j*.52,.33,k,{al:'left',w:500}))}else{big(M.nom,x,y+3.0,.56,k,{w:800});D.mot(M.dit).split('|').forEach((l,j)=>big(l,x,y-2.55-j*.52,.38,k,{w:500}))}
   const d=vert?.78:1,yy=vert?y+1.05:y+1.85,c=seg(t,m(1,['conservateur','semi-conservateur','dispersif'][i],['conservative','semi-conservative','dispersive'][i],.45),m(1,['conservateur','semi-conservateur','dispersif'][i],['conservative','semi-conservative','dispersive'][i],1.05));
   molec(mx,yy,mw,'o','o',k,vert?.8:1);D.arrow(mx,yy-.42*d,mx,yy-1.22*d,k*c,INK,.10);big('1 copie',mx+(vert?1.05:1.2),yy-.82*d,vert?.28:.34,k*c,{w:600});M.un.forEach(([e,f],j)=>molec(mx,yy-(vert?1.42:1.85)-j*(vert?.66:.98),mw,e,f,k*c,vert?.72:1))})}
 // heavy nitrogen, then light nitrogen: the flask on the left, one bacterium on the right
 for(const[i,j]of[[2,3],[4,5]]){const a=q(i,j);if(a<=0)continue;const l=i===2,fx=vert?-3.35:-6.6,fy=vert?2.9:.15,fs=vert?.78:1.22,bw=vert?6.2:8.6,bx=vert?1.35:3.55,by=vert?-1.15:.1,c=l?LOURD:LEGER,k0=l?seg(t,m(2,'Avec','With',-.3),m(2,'Avec','With',.3)):1;
  if(l&&k0<1){const u=a*(1-k0),z=vert?2.1:1.7;world(0,.05,z);const[S,Q]=helice(-4,4,{seq:DEMO,tw:0});strands(S,Q,u);hud();const n=seg(t,m(2,'azote','nitrogen',-.15),m(2,'azote','nitrogen',.35));for(let e=-4;e<=4;e++)for(const v of[1,-1]){const[X,Y]=P(e*DX+.17,v*.66);D.ball('N1',X,Y,.17*pop(cl(n*2-(e+4)*.1)),u*n,'N',{ts:1.15,tc:'#fff'})}D.pill('N : azote',0,vert?-3.0:-3.1,{al:u*n,size:.52,w:700,bg:GOLD})}
  if(k0<=0)continue;const A=a*k0;flacon(fx,fy,fs,c,A);for(let e=0;e<(vert?3:4);e++){const x=fx+[-.95,.75,-.1,1.25][e]*fs,y=fy+[-1.95,-1.55,-.95,-2.15][e]*fs+.05*Math.sin(t*1.7+e*2);D.pic('bact0',x,y,1.35*fs,A,.25*Math.sin(t*.6+e*2.1))}
  D.pill(l?'azote lourd : ^1^5N':'azote léger : ^1^4N',fx,vert?fy-2.75:fy-3.75,{al:A,size:vert?.42:.50,w:750,bg:l?'#cfdcff':'#ffd9b0'});
  {const p=[fx+1.25*fs,fy-1.9*fs],r=vert?.55:.85;D.ring(p[0]-(vert?.5:.1),p[1]+.3,r,A,INK,.05);const g=D.g;g.globalAlpha=A*.5;g.strokeStyle=INK;g.lineWidth=.045*U;g.setLineDash([.16*U,.14*U]);g.beginPath();g.moveTo(D.X(p[0]+r*.8),D.Y(p[1]+.55));g.lineTo(D.X(vert?bx-bw*.18:bx-bw*.40),D.Y(vert?by+bw*.21:by+bw*.12));g.stroke();g.setLineDash([]);g.globalAlpha=1}
  if(l){const n=seg(t,m(2,'fabriquent','make',-.1),m(2,'fabriquent','make',.9));bacterie(bx,by,bw,'x','x',A);anneau(bx,by,.255*bw,.098*bw,'o','o',A*n,.024*bw);for(let e=0;e<9;e++){const f=cl((t-m(2,'Avec','With',.2)-e*.28)/1.2);if(f<=0||f>=1)continue;const w=e*2.4,X=L(bx-bw*.56,bx+.25*bw*Math.cos(w),ez(f)),Y=L(by+Math.sin(e*1.7)*bw*.18,by+.095*bw*Math.sin(w),ez(f));D.ball('N1',X,Y,vert?.17:.24,A*Math.min(1,(1-f)*5),'N',{ts:1.1,tc:'#fff'})}
   D.pill('ADN lourd',bx,by-bw*(vert?.36:.33),{al:a*seg(t,m(2,'ADN lourd','heavy DNA',-.1),m(2,'ADN lourd','heavy DNA',.3)),size:vert?.48:.56,w:750,bg:'#3550c8',fg:'#fff'});D.pill('^1^5N a un neutron de plus que ^1^4N',vert?0:bx,vert?-4.85:3.2,{al:A*seg(t,m(2,'lourd','heavy',.2),m(2,'lourd','heavy',.7)),size:vert?.36:.42,w:550})}
  else{const n=seg(t,m(4,'nouveaux','new',-.5),m(4,'nouveaux','new',.5)),dy=(vert?1.35:1.85)*n,w=bw*(1-.18*n);for(const u of n>0?[1,-1]:[1]){bacterie(bx,by+u*dy,w,u>0||n<.05?'o':'n',u>0&&n>.05?'n':'o',A)}D.pill('ancien brin : lourd',bx-(vert?1.0:1.5),by+(vert?3.15:3.55),{al:A*seg(n,.7,1),size:vert?.36:.44,w:700,bg:'#3550c8',fg:'#fff'});D.pill('nouveau brin : léger',bx+(vert?.4:1.3),by-(vert?3.3:3.6),{al:a*seg(t,m(4,'légers','light',-.1),m(4,'légers','light',.3)),size:vert?.36:.44,w:700,bg:ORANGE,fg:'#fff'})}}
 // the centrifuge: heavy DNA goes to the bottom of the tube, light DNA stays higher
 {const a=q(3,4);if(a>0){const t0=b[3].t0+.35,t1=m(3,'Chacun','Each',.1),v=seg(t,t0,t0+1.4)*(1-seg(t,t1-.9,t1+.2)),tri=seg(t,t0+.9,t1-.2),cx=vert?-2.6:-5.1,cy=vert?2.5:.25,r=vert?2.35:3.1,tx=vert?2.7:3.0,h=vert?5.2:6.6,ty=vert?1.6:.15,dt=t-t0,an=t<t0?0:L(0,16,cl(dt/1.4)**2*.35)+Math.max(0,dt-1.0)*9,pts=[],x0=seg(t,t1-.3,t1+.5);
   centri(cx,cy,r,v>.02||t<t1?an:Math.round(an/(Math.PI/3))*Math.PI/3,v,a);D.pill('centrifugeuse',cx,cy-r-.75,{al:a,size:vert?.42:.50,w:700});
   for(let i=0;i<44;i++){const lo=i%2,rx=((i*37)%41)/20.5-1,ry=((i*53)%47)/23.5-1,cib=(lo?-.62:.62)+(((i*29)%13)/13-.5)*.10;pts.push([rx,L(ry,cib,cl(tri*1.25-((i*7)%10)*.025)),lo?'#3550c8':'#f07a0a'])}
   const Y=eprouvette(tx,ty,h,a,[[.62,x0*.95],[-.62,x0*.95]],{w:vert?1.25:1.5,pts:x0<1?pts:[]}),lx=tx+(vert?1.1:1.35);for(const[u,c,n,w,bg]of[[.62,'légers','ADN léger : ^1^4N','n','#ffd9b0'],[-.62,'lourd','ADN lourd : ^1^5N','o','#cfdcff']]){const k=a*seg(t,t1+.1+(w==='o'?0:.35),t1+.5+(w==='o'?0:.35)),y=Y(u);molec(lx+(vert?.55:1.6),y+(vert?.42:.55),vert?1.5:2.6,w,w,k,vert?.62:.95);D.pill(vert?n.split(' : ')[0]:n,lx+(vert?.45:1.75),y-(vert?.42:.45),{al:k,size:vert?.34:.46,w:700,bg})}
   D.arrow(tx-(vert?1.1:1.5),Y(.45),tx-(vert?1.1:1.5),Y(-.55),a*seg(t,m(3,'descend','settles',-.1),m(3,'descend','settles',.3)),INK,.13)}}
 // the results, next to what each model predicts
 {const a=q(5,null);if(a>0){const un=1-seg(t,b[6].t0+.1,b[6].t0+.8),deux=1-un,fin=seg(t,b[7].t0+.15,b[7].t0+.9),vu1=seg(t,m(5,'une seule','a single',-.15),m(5,'une seule','a single',.5)),vu2=seg(t,m(6,'il y a deux','two bands',-.1),m(6,'il y a deux','two bands',.5)),non1=lin(t,m(5,'éliminé','ruled',-.15),m(5,'éliminé','ruled',.5)),non2=lin(t,m(6,'éliminé','ruled',-.15),m(6,'éliminé','ruled',.5)),h=vert?3.5:3.7,
   place=i=>vert?[[-2.8,2.95],[2.8,2.95],[-2.8,-2.95],[2.8,-2.95]][i]:[-7.65+i*5.1,0],w=vert?5.35:4.85,H=vert?5.65:7.75,tub=([x,y])=>vert?[x+1.75,y-.45]:[x,y-1.65];
   // what was seen
   {const p=place(0),[x,y]=p,T=tub(p),k=vert?.36:.44;card(x,y,w,H,a,'#fff8e4');cadre(x,y,w,H,a,GOLD);big('Ce qu’on voit',x-(vert?.0:0),y+H/2-(vert?.52:.62),vert?.42:.52,a,{w:800});const n=vert?x-.85:x,y1=vert?y+.75:y+2.0;for(const[f,l1]of[[un,'après 1 copie'],[deux,'après 2 copies']])big(l1,n,y1,k,a*f,{w:650});
    const Y=eprouvette(T[0],T[1],h,a,[[0,un*vu1+deux*.8*vu2],[.62,deux*.8*vu2]],{w:vert?.85:1.05});big('léger',T[0]-(vert?.62:.85),Y(.62),vert?.27:.34,a,{al:'right',w:500});big('lourd',T[0]-(vert?.62:.85),Y(-.62),vert?.27:.34,a,{al:'right',w:500})}
   // what the three models predict
   MODELES.forEach((M,i)=>{const p=place(i+1),[x,y]=p,T=tub(p),out=i===0?non1:i===2?non2:0,k=a*(1-.62*seg(out,.6,1))*(i===1?1:1-.35*fin),z=vert?.55:.82,mw=vert?2.35:3.4,mx=vert?x-.95:x;card(x,y,w,H,a);if(i===1&&fin>0)cadre(x,y,w,H,a*fin,GREEN);big(M.nom,x,y+H/2-(vert?.52:.62),vert?.38:.42,k,{w:800});
    M.deux.forEach(([e,f],j)=>{const y4=vert?y+1.45-j*.95:y+2.50-j*.60,y2=vert?y+.95-j*1.1:y+1.85-j*.95;if(j<2)molec(mx,L(y2,y4,deux),mw,M.un[j][0],M.un[j][1],k*un,z*(vert?1:1));molec(mx,y4,mw,e,f,k*deux,z*(vert?1:.80))});
    const B=[...M.b1.map(([v,f])=>[v,f*un]),...M.b2.map(([v,f])=>[v,f*deux])];eprouvette(T[0],T[1],h,k,B,{w:vert?.85:1.05});marque(vert?x-.95:x,vert?y-2.05:y-.1,vert?.62:.95,false,out,a);if(i===1)marque(vert?x-1.0:x+1.75,vert?y-2.05:y-3.1,vert?.60:.62,true,lin(t,b[7].t0+.6,b[7].t0+1.2),a)});}}}

/* ---- the ends of chromosomes ---- */
/* the end of a chromosome, on the right: the old strand is below (its 3′ end is at n = FT), the new one above. It ends with whole TTAGGG groups */
const FT=8,TEL=n=>'TTAGGG'[(((n-FT-1)%6)+6)%6];
/* a whole chromosome seen from far. l: length, c: length of a telomere */
function chromo(x,y,l,h,c,al){if(al<.01)return;const g=D.g,X=D.X(x-l/2),Y=D.Y(y+h/2),W=l*D.u,H=h*D.u,C=c*D.u;D.pic('ombre',x+.1,y-.16*h-.12,l*1.10,al*.16,0,.34);g.save();g.globalAlpha=al;D.rr(X,Y,W,H,H/2);g.clip();const k=g.createLinearGradient(0,Y,0,Y+H);k.addColorStop(0,'#7e95f4');k.addColorStop(.35,'#3550c8');k.addColorStop(1,'#22348f');g.fillStyle=k;g.fillRect(X,Y,W,H);
 g.fillStyle='rgba(255,255,255,.20)';for(let i=0;i<9;i++){const f=[.13,.21,.30,.37,.47,.58,.66,.75,.86][i],w=[.035,.05,.025,.05,.04,.055,.03,.045,.03][i];g.fillRect(D.X(x)+(f-.5)*9.4/12*W0(D.u)-w*2*D.u,Y,w*9*D.u,H)}
 const q=g.createLinearGradient(0,Y,0,Y+H);q.addColorStop(0,'#ffe08a');q.addColorStop(.4,'#f2b21d');q.addColorStop(1,'#b97c00');g.fillStyle=q;g.fillRect(X,Y,C,H);g.fillRect(X+W-C,Y,C,H);g.restore();g.globalAlpha=1}
const W0=u=>12*u;
function telo(t){const s=SC.telo,b=s.beats;if(t<s.t0-.1)return;const g=D.g,al=seg(t,s.t0+.05,s.t0+.55),q=(i,j,d=.45)=>al*show(t,b[i].t0+.05,j==null?null:b[j].t0+.35,d),m=(i,fr,en,d=0)=>dit('telo',i,fr,en,d),pu=.5+.5*Math.sin(t*4.2),L0=vert?9.2:14.5,HC=vert?.95:1.25;
 // length of the gold ends: each division takes a little away. DIV: the moments when the cell divides
 const t2=m(2,'À chaque','With each',-.1),DIV=[0,1,2].map(i=>t2+.5+i*.85).concat([0,1,2,3].map(i=>b[4].t0+.15+i*.42)),C0=vert?1.35:1.9,pas=C0*.90/DIV.length,nd=DIV.filter(d=>t>=d).length,cour=C0-DIV.reduce((a,d)=>a+pas*seg(t,d,d+.35),0);
 // our chromosomes have two ends; the DNA of a bacterium is a circle
 {const a=q(0,1),z=seg(t,m(0,'À cet','There',-.15),m(0,'À cet','There',.45));if(a>0){const y=vert?.6:.2;chromo(0,y,L0,HC,.001,a);big('chromosome humain',0,y+(vert?1.35:1.55),vert?.46:.56,a*(1-z),{w:750});for(const u of[1,-1]){D.ring(u*(L0/2-.25*HC),y,HC*.95+.05*pu,a*(u<0?1-z:1),GOLD,.12);D.pill('extrémité',u*(L0/2-(vert?1.2:1.0)),y-(vert?1.7:1.75),{al:a*(1-z),size:.46,w:700,bg:GOLD})}
   const k=a*(1-z)*seg(t,b[0].t0+1.2,b[0].t0+1.7);anneau(vert?-3.2:-3.0,vert?-3.6:-2.85,vert?.75:.85,vert?.75:.85,'x','x',k,.13);big('Chez les bactéries, l’ADN est un cercle :',vert?-2.0:-1.7,vert?-3.35:-2.6,vert?.33:.40,k,{al:'left',w:550});big('il n’a pas d’extrémité.',vert?-2.0:-1.7,vert?-3.9:-3.12,vert?.33:.40,k,{al:'left',w:550});
   D.pill('brin discontinu',L0/2-(vert?1.9:1.6),y+(vert?1.7:1.8),{al:a*seg(t,m(0,'brin','lagging',-.1),m(0,'brin','lagging',.3)),size:.46,w:750,bg:INK,fg:'#fff'})}}
 // close-up on the right end: the last primer leaves, and nothing can take its place. Later, telomerase makes the old strand longer
 const loupe=(a,o)=>{const z=(vert?1.18:1.36),N0=-Math.ceil(HX/U/z/DX/(vert?.8:1))-14,A=[],B=[],M=[],Q=[],fin=FT+(o.plus||0),y0=vert?.35:.1;world(o.cx,-y0/z,z);
  if(o.enz)o.enz();for(let n=N0;n<=Math.ceil(fin);n++){const f=n<=FT?1:cl(fin-n+1);if(f<=0)continue;const e=ez(f),v={x:n*DX+(1-e)*1.6,y:-R-(1-e)*.9,nx:0,ny:1,c:1,z:0,b:TEL(n),k:n>FT?'n':'o',lk:n>N0&&f>=1,ch:((n%3)+3)%3==0?1:0,al:Math.min(1,f*3)};A.push(v);if(n<=FT){const r=n>FT-3,w={x:n*DX,y:R,nx:0,ny:-1,c:1,z:0,b:r?rna(COMP[v.b]):COMP[v.b],k:r?'r':'n',lk:n>N0&&!(n===FT-2&&o.part>0),ch:((n%3)+3)%3==1?-1:0,al:1};if(r&&o.part>0){w.y+=2.6*ez(o.part);w.al=1-seg(o.part,.45,1)}if(w.al>.02){B.push(w);Q.push([v,w,r?1-seg(o.part,0,.15):1])}}}
  if(o.arn)for(let i=0;i<6;i++){const n=o.arn[0]+i,w={x:n*DX,y:R,nx:0,ny:-1,c:1,z:0,b:'AAUCCC'[i],k:'r',lk:i>0,ch:0,al:o.arn[1]};M.push(w);const v=A.find(e=>Math.abs(e.x-n*DX)<.01&&e.lk);if(v&&o.arn[2])Q.push([v,w])}
  strands([A,B,M],Q,a);hud();return(n,y)=>P(n*DX,y)};
 {const a=al*show(t,b[1].t0+.05,t2+.35,.45);if(a>0){const te=m(1,'est enlevée','is removed',.1),part=seg(t,te,te+1.0),essai=m(1,'aucun','no fragment',-.35),v=seg(t,essai,essai+.7)*(1-seg(t,essai+2.3,essai+3.1)),p=loupe(a,{cx:vert?3.2:1.2,part,enz:()=>{if(v>0)prot('pol1',(FT+(vert?.6:3.4)+(1-v)*8+.12*Math.sin(t*16)*seg(t,essai+.8,essai+1.1)*(1-seg(t,essai+1.7,essai+2.0)))*DX,R+.35,a*v,{z:.92})}}),e=p(FT-1,R);
   bout(3,p(FT+1.15,-R)[0],p(0,-R)[1],a);D.pill('ancien brin',p(vert?-1.2:-7,0)[0],p(0,-R)[1]-(vert?1.0:1.05),{al:a,size:.44,w:700,bg:'#3550c8',fg:'#fff'});D.pill('nouveau brin',p(vert?-1.2:-7,0)[0],p(0,R)[1]+(vert?1.0:1.05),{al:a,size:.44,w:700,bg:ORANGE,fg:'#fff'});D.pill('dernière amorce',e[0],e[1]+1.15,{al:a*(1-part),size:.48,w:750,bg:PINK,fg:'#fff'});
   const vide=a*seg(t,te+.6,te+1.1);for(let i=0;i<3;i++){const[x,y]=p(FT-2+i,.50);big('?',x,y,.66,vide,{w:750,c:RED})}cadre(e[0],p(0,0)[1],3*DX*V.u/U+.04,(2*R+.62)*V.u/U,vide*(.7+.3*pu),RED);
   D.pill('pas de bout 3′ à allonger ici',e[0]+(vert?-1.6:.4),e[1]+(vert?2.2:2.15),{al:a*seg(t,m(1,'rien','nothing',-.15),m(1,'rien','nothing',.3)),size:vert?.42:.48,w:700,bg:RED,fg:'#fff'});
   D.pill('partie perdue',e[0],p(0,-R)[1]-(vert?1.0:1.05),{al:a*seg(t,b[2].t0+.2,b[2].t0+.6),size:.48,w:750,bg:GOLD})}}
 // the whole chromosome, shorter after each division
 {const a=al*seg(t,t2+.05,t2+.55)*(1-seg(t,b[5].t0-.05,b[5].t0+.4));if(a>0){const y=vert?1.5:1.0,l=L0-2*(C0-cour),nom=seg(t,m(3,'télomères','telomeres',-.1),m(3,'télomères','telomeres',.35)),tx=(l/2-cour/2);chromo(0,y,l,HC,Math.max(.02,cour),a);
   for(const[i,d]of DIV.entries()){const f=(t-d)/1.1;if(f<=0||f>=1)continue;for(const u of[1,-1]){const x=u*(L0/2-pas*(i+.5));g.globalAlpha=a*(1-f);g.fillStyle='#f2b21d';D.rr(D.X(x)-.5*pas*U,D.Y(y+HC*.42-f*f*2.4),pas*U*.9,HC*.84*U,.1*U);g.fill();g.globalAlpha=1}}
   const cd=a*(1-seg(t,b[3].t0-.1,b[3].t0+.35))+a*seg(t,b[4].t0,b[4].t0+.4);D.pill(nd?nd+(nd>1?' divisions':' division'):'départ',0,y+(vert?1.75:1.75),{al:cd,size:.52,w:750});
   for(const u of[1,-1])D.pill('télomère',u*(vert?Math.min(tx,3.6):tx),y+(vert?1.15:1.35),{al:a*nom*(1-seg(t,b[4].t0,b[4].t0+.4)),size:vert?.42:.48,w:750,bg:GOLD});
   {const k=a*seg(t,m(3,'une séquence','a repeated',-.1),m(3,'une séquence','a repeated',.4))*(1-seg(t,b[4].t0,b[4].t0+.4)),w=vert?9.6:10.4,yy=vert?-2.2:-2.15,c=vert?.50:.56;card(0,yy,w,vert?2.7:2.6,k);for(let i=0;i<18;i++){const ch='TTAGGG'[i%6],x=(i-8.5)*c+(Math.floor(i/6)-1)*.18;g.globalAlpha=k;g.fillStyle={A:'#3dbb84',T:'#ff7566',G:'#ffc638'}[ch];D.rr(D.X(x-c*.46),D.Y(yy+.90),c*.92*U,.82*U,.12*U);g.fill();g.globalAlpha=1;big(ch,x,yy+.48,vert?.38:.42,k,{w:750})}big('TTAGGG, répété des centaines de fois',0,yy-.45,vert?.38:.44,k,{w:650});
    g.globalAlpha=k*.6;g.strokeStyle=GOLD;g.lineWidth=.06*U;g.beginPath();g.moveTo(D.X(tx-cour*.5),D.Y(y-HC/2));g.lineTo(D.X(vert?-3.2:-3.6),D.Y(yy+(vert?1.35:1.3)));g.moveTo(D.X(tx+cour*.5),D.Y(y-HC/2));g.lineTo(D.X(w/2-.4),D.Y(yy+(vert?1.35:1.3)));g.stroke();g.globalAlpha=1;big('gènes',0,y,vert?.42:.50,a*seg(t,m(3,'aucun','no genes',-.1),m(3,'aucun','no genes',.3))*(1-seg(t,b[4].t0,b[4].t0+.4)),{w:750,c:'#fff'})}
   // the cell stops dividing
   {const k=a*seg(t,m(4,'la cellule','the cell',-.15),m(4,'la cellule','the cell',.35)),yy=vert?-2.6:-2.0,w=vert?7.2:7.6,x=vert?-1.3:-1.6;D.pic('cel0',x,yy,w,k);D.pic('noyau',x,yy,w*.27,k);const r=vert?.85:.95,X=vert?2.6:2.5,oc=()=>{g.beginPath();for(let i=0;i<8;i++){const e=Math.PI/8+i*Math.PI/4;g[i?'lineTo':'moveTo'](D.X(X+Math.cos(e)*r),D.Y(yy+Math.sin(e)*r))}g.closePath()};g.globalAlpha=k;oc();g.fillStyle='#fff';g.strokeStyle='#fff';g.lineWidth=.26*U;g.lineJoin='round';g.stroke();g.fillStyle=RED;g.fill();g.globalAlpha=1;big('STOP',X,yy,vert?.50:.56,k,{w:800,c:'#fff'})}}}
 // telomerase carries its own RNA model: it adds TTAGGG at the 3′ end, moves, and starts again
 {const a=al*seg(t,b[5].t0-.02,b[5].t0+.45)*(1-seg(t,b[6].t0-.05,b[6].t0+.4));if(a>0){const e0=b[5].t0+.15,r=m(5,'peut','can lengthen',.1),z=b[6].t0-1.2,p2=(z-r)/2,plus=6*lin(t,r,r+p2*.72)+6*lin(t,r+p2,r+p2*1.72),sa=seg(t,r+p2*.74,r+p2*.98),i0=FT+1+6*sa,arr=seg(t,e0,e0+.8),p=loupe(a,{cx:(vert?9.2:6.4)+(vert?4.4:4.0)*sa,part:1,plus,arn:[i0,arr,sa<=0||sa>=1],enz:()=>prot('telomerase',(i0+2.5)*DX,6.5*(1-arr),a)});
   bout(3,p(Math.max(FT+1.15,FT+plus+1.15),-R)[0],p(0,-R)[1],a*(1-.0));D.pill('modèle d’ARN',p(i0+2.5,0)[0],p(0,R)[1]+(vert?1.35:1.45),{al:a*seg(t,e0+.7,e0+1.1),size:.46,w:750,bg:PINK,fg:'#fff'});D.pill('+ TTAGGG',p(i0+2.5,0)[0],p(0,-R)[1]-(vert?1.25:1.35),{al:a*seg(t,r+p2*.5,r+p2*.75),size:.50,w:750,bg:ORANGE,fg:'#fff'});
   {const A=a*seg(t,e0+.4,e0+.8),x=vert?-2.6:-7.2,y=vert?4.7:3.3;D.pill('Télomérase',x,y,{al:A,size:.54,w:750,bg:ENZ.telomerase.c})}
   const k=a*seg(t,m(5,'souches','stem',-.15),m(5,'souches','stem',.3)),k2=a*seg(t,m(5,'reproductrices','eggs',-.15),m(5,'reproductrices','eggs',.3)),yy=vert?-3.6:-3.45;D.pill('cellules souches',vert?-2.6:-3.6,vert?-3.55:yy,{al:k,size:.46,w:700});D.pill('cellules reproductrices',vert?.9:2.6,vert?-4.55:yy,{al:k2,size:.46,w:700})}}
 // cancer cells: they never stop
 {const a=al*seg(t,b[6].t0+.05,b[6].t0+.5);if(a>0){const n0=m(6,'Elles','They',-.2),w=vert?2.9:3.1,e=w*.44,P6=[[0,0]];for(let c=1;c<5;c++)for(let i=0;i<6;i++)for(let j=0;j<c;j++){const a0=i*Math.PI/3,a1=(i+2)*Math.PI/3;P6.push([(Math.cos(a0)*c+Math.cos(a1)*j)*e,(Math.sin(a0)*c+Math.sin(a1)*j)*e])}
   const NB=[1,2,4,8,16,vert?30:34],T6=i=>n0+(i-1)*.62,yy=vert?-.6:-.18;let nb=1;for(let i=1;i<NB.length;i++)if(t>=T6(i))nb=NB[i];const loin=([x,y])=>vert?Math.max(Math.abs(x)/4.4,Math.abs(y)/3.5)+.01*Math.hypot(x,y):Math.abs(y)*1.7+Math.abs(x)*.8,ordre=P6.map((p,i)=>i).sort((x,y)=>loin(P6[x])-loin(P6[y]));
   for(let j=0;j<nb;j++){let i=0;while(NB[i]<=j)i++;const k=i?pop((t-T6(i))/.5):1,[x,y]=P6[ordre[j]],mere=i?P6[ordre[j-NB[i-1]]]||[0,0]:[0,0],f=i?ez((t-T6(i))/.5):1,X=L(mere[0],x,f),Y=L(mere[1],y,f)+yy;D.pic('cel0',X,Y,w*Math.max(.3,k),a);D.pic('noyau',X,Y,w*.27*Math.max(.3,k),a)}
   big('Cellules cancéreuses',0,vert?4.7:3.5,vert?.56:.64,a,{w:800});D.pill('télomérase active : divisions sans arrêt',0,vert?-4.7:-3.66,{al:a*seg(t,m(6,'sans','without',-.2),m(6,'sans','without',.3)),size:vert?.40:.46,w:700,bg:ENZ.telomerase.c})}}}
/* Drawings for the activities under the player (apres.js). They are inside creerFilm, like scenes.js, so they use the same strands and enzymes as the film. */

/* ---- a fork at work, without one of its enzymes. m: the missing one ('' : none). It runs for ever, unless the missing enzyme stops everything.
   noms: write the names (not in the inquiry, where the student has to find what is missing). aide: frame the place where something is wrong.
   fiche: the still picture of the student sheet, with every enzyme at work at the same time; gives back the places where the numbers go ---- */
const BLOQUE=['helicase','ssb','gyrase','primase','pol3'];
function fourche(t,m,noms,aide,fiche){const g=D.g,w=D.W,h=D.H,court=w<620;U=court?Math.min(h/6.4,w/12.6):Math.min(h/7.4,w/21);HX=w/2;HY=h/2;vert=false;hud();
 const z=fiche?.665:court?.53:.80,arret=BLOQUE.includes(m),p=fiche?52:arret?47:40+(t*.75)%210,F=m==='helicase'?-900:m==='ssb'?p-6.2+.8*Math.sin(t*1.3):p,G=-999,cx=p-(fiche?15:court?9.3:10.4),A={},B={},pairs=[],LA=[],LB=[],lu=[],garde=tw;world(cx,0,z);if(m==='gyrase')tw=TW*1.95;
 const a0=Math.floor(-V.ox/V.u/DX)-1,a1=Math.ceil((w-V.ox)/V.u/DX)+1,L60=n=>SEQ[((n%60)+60)%60];
 for(let n=a0-14;n<=a1;n++){const q=((n%3)+3)%3==0?1:0;A[n]={...geo(n,1,F,G),b:L60(n),k:'o',lk:true,ch:-q};B[n]={...geo(n,-1,F,G),b:COMP[L60(n)],k:'o',lk:true,ch:q};if(n>=a0){A[n].lk=B[n].lk=n>a0;LA.push(A[n]);LB.push(B[n]);if(n-F>-.4)pairs.push([A[n],B[n],seg(n-F,-.4,.5)])}}
 // the two new strands. The lower one is numbered along its own direction: m = -1 - n
 const S1=[],S2=[],Q=[],E=[],LFR=7,tip=m==='ssb'?p-15.5:p-8.5,met=(S,q,k,al,lk,d,n)=>{if(!q||n<a0||n>a1)return;const f=face(q,{b:k==='r'?rna(COMP[q.b]):COMP[q.b],k,al,lk,ch:((n%3)+3)%3==1?d:0});S.push(f);if(al>.6)Q.push([q,f])};
 /* one Okazaki fragment. a: its first nucleotide, c: how many are placed, r: how many of the primer are replaced, colle: joined to the next one */
 const frag=(a,c,r,colle)=>{for(let i=0;i<c;i++){let k=i<3?'r':'n',al=cl((c-i)*2);if(i<3&&r>i){const f=cl(r-i);k=f<.5?'r':'n';al=Math.abs(2*f-1)}met(S2,B[a-i],k,al,i===0?r>0&&a<a1:i<3?(i<r||i-1>=r):i===3?(r<=0||colle):true,-1,a-i)}};
 if(!['helicase','primase'].includes(m)){
  if(m!=='pol3')for(let n=a0;n<=tip+1;n++)met(S1,A[n],'n',cl((tip-n+1)*2),n>a0,1,n);
  if(fiche){[[3,0],[5,0],[7,0],[7,1.5],[7,3],[7,3]].forEach(([c,r],j)=>frag(p-8-LFR*j,c,r,j>4));E.push(['primase',p-9,-1,1],['pol3',p-19.4,-1,1],['pol1',p-30.3,-1,1],['ligase',p-38.5,-1,1])}
  const der=Math.floor((p-6)/LFR);for(let j=fiche?-1:der;j>=0&&LFR*j>a0-12;j--){const a=LFR*j,ne=a+6,c=m==='ssb'&&j===der?0:m==='pol3'?Math.min(3,(p-ne)*2):Math.min(LFR,(p-ne)*LFR/NE),fin=a+LFR+6+NE,r=m==='pol1'||m==='pol3'?0:cl((p-fin-.3)/2.4)*3,colle=m!=='pol1'&&m!=='ligase'&&p>=fin+4.2;
   frag(a,c,r,colle);
   if(j===der&&m!=='ssb'){const u=(p-ne)/2.6,v=ez((p-ne-1.6)/1.4);if(m!=='pol3')E.push(['pol3',a-(L(-1+LFR*-1,Math.max(c,2.4),v)),-1,1,(1-v)*v*9]);E.push(['primase',a-1,-1,ez(u*3)*(1-ez((p-ne-2.2)/1.0))])}
   if(m!=='pol1'&&m!=='pol3'&&p>fin-.6&&p<fin+3.4)E.push(['pol1',a-Math.max(.2,r)+.3,-1,ez((p-fin+.6)/.8)*(1-ez((p-fin-2.6)/.8))]);if(m!=='pol1'&&m!=='pol3'&&m!=='ligase'&&p>fin+2.6&&p<fin+5.8)E.push(['ligase',a-2.5,-1,ez((p-fin-2.6)/.9)*(1-ez((p-fin-4.9)/.9))]);
   if(m==='pol1'&&p>fin+1.5)lu.push(['r',a-1]);if(m==='ligase'&&p>fin+2.7)lu.push(['x',a-2.5])}
  if(m!=='pol3')E.unshift(['pol3',tip+.2,1,1])}
 // wrong bases that nobody repairs, in the finished part of the upper strand: one every 22 nucleotides
 const err=[];if(m==='repare')for(let n=a0;n<tip-5;n++){if(((n%22)+22)%22!==9)continue;const f=S1.find(q=>Math.abs(q.x-n*DX)<.01),bon=A[n];if(!f)continue;err.push(n);f.b={G:'T',T:'G',A:'C',C:'A'}[bon.b];f.ro=.12*Math.cos(t*2);const i=Q.findIndex(q=>q[1]===f);if(i>=0)Q.splice(i,1)}
 // enzymes behind the DNA
 const dit_=[];if(m!=='gyrase'&&m!=='helicase'){prot('gyrase',(p+7.4)*DX,0,1,{z:.9});dit_.push(['gyrase',(p+7.4)*DX,-1,2.0])}if(m!=='helicase'){prot('helicase',p*DX+.12+(m==='gyrase'?.06*Math.sin(t*22):0),0,1,{st:arret?t*.12:p*.36});dit_.push(['helicase',p*DX,1,2.5])}
 for(const[n,x,s,a,lev]of E){const q=geo(x,s,F,G),y=s*(Math.abs(q.y)-R);prot(n,x*DX,y+s*(lev||0),a,{z:.92,st:n!=='primase'&&n!=='ligase'?.5-.5*Math.cos(2*Math.PI*x):0});if(a>.7)dit_.push([n,x*DX,s,HL+2*R+.75])}
 // those that wait because they have nothing to do
 const attend=(n,x,y)=>{prot(n,(cx+x)*DX,y+.12*Math.sin(t*2+x),.92,{z:.72});dit_.push([n,(cx+x)*DX,Math.sign(y),Math.abs(y)+1.9])};if(m==='helicase'){attend('pol3',court?-8:-11,2.9);attend('primase',court?6:2,2.9);attend('gyrase',court?7:11,-3.0)}if(m==='primase')attend('pol3',court?-5:-8,0);
 if(m!=='ssb'&&m!=='helicase'){const libre=(s,n)=>n<=p-4&&(m==='primase'||(s>0?m==='pol3'||n>tip+4:n>LFR*Math.floor((p-6)/LFR)+2||(m==='pol3'&&((n%LFR)+LFR)%LFR>0&&((n%LFR)+LFR)%LFR<LFR-2)));for(const s of[1,-1])for(let n=a0;n<=p-4;n++){if(((n%3)+3)%3||!libre(s,n)||(m==='primase'&&!s))continue;const q=geo(n,s,F,G);D.pic('ssb0',q.x-q.nx*.12,q.y-q.ny*.12,2.25,.95)}}
 strands([LA,LB,S1,S2],[...pairs,...Q],1,seg(V.u/U,.5,.7));const pu=.5+.5*Math.sin(t*4.2),pt=(n,y)=>P(n*DX,y);hud();
 if(aide)for(const[k,n]of lu){const[x,y]=pt(n,-HL);if(Math.abs(x)>w/U/2+1)continue;if(k==='r')cadre(x,pt(0,-HL)[1],3*DX*V.u/U+.05,2.3*R*V.u/U,.8+.2*pu,PINK);else D.ring(pt(n,0)[0],pt(0,-HL+R)[1],.30+.05*pu,1,RED)}
 if(aide)for(const n of err){const[x,y]=pt(n,HL);cadre(x,y,.66*V.u/U,(2*R+.6)*V.u/U,1,RED);const a=A[n].b,b={G:'T',T:'G',A:'C',C:'A'}[a];D.pill(_(b+' en face de '+a,b+' across from '+a),x,y-(court?1.15:1.72),{size:.40,min:11.5,w:700,bg:RED,fg:'#fff'})}
 if(m==='gyrase'&&aide)D.pill(noms?'trop enroulée':'!',...(q=>[q[0],q[1]+(court?-1.25:1.55)])(pt(p+(court?4.5:7),0)),{size:.48,min:12,w:700,bg:RED,fg:'#fff'});
 // names: one enzyme, one name on each side; a name that would cover another one stays hidden
 if(noms){const vu={},rang={},px=Math.max(11.5,.40*U);for(const[n,x,s,y]of dit_.sort((e,f)=>(e[0]==='pol3')-(f[0]==='pol3'))){if(vu[n+s])continue;const q=P(x,s*y),e=(D.width(ENZ[n].k,px,700)+px*1.44)/U,l=rang[Math.round(q[1]*2)]=rang[Math.round(q[1]*2)]||[];let libre=1;for(const[u,v]of l)libre=Math.min(libre,seg(Math.abs(q[0]-u)-(e+v)/2,-.05,.25));if(libre<.02)continue;vu[n+s]=1;l.push([q[0],e]);D.pill(ENZ[n].k,q[0],q[1],{al:libre,size:.40,min:11.5,w:700,bg:ENZ[n].c})}}
 if(fiche){const px=(x,y)=>(q=>[D.X(q[0])/w,D.Y(q[1])/h])(P(x*DX,y)),e={};for(const[n,x,s,y]of dit_)e[n+(s>0?'':'_bas')]=px(x/DX,s*y);tw=garde;
  return{...e,ssb:px(p-6.4,HL-.2),directeur:px(p-30,HL-2*R),discontinu:px(p-25,-HL+2*R),amorce:px(p-23,-HL+2*R),fragment:[px(p-22+.5,-HL+2*R),px(p-28-.5,-HL+2*R)],y:[HL+R*.0,HL-2*R,-HL+2*R,-HL].map(y=>px(p,y)[1])}}tw=garde}

/* ---- the experiment of 1958, for n copies (0 to 4): what each model predicts, and the molecules of the good one ---- */
const BANDES={c:n=>n?[[-.62,1/2**n],[.62,1-1/2**n]]:[[-.62,1]],s:n=>n?[[0,2/2**n],[.62,1-2/2**n]]:[[-.62,1]],d:n=>[[-.62+1.24*(1-1/2**n),1]]};
function tubes(n,k){const w=D.W,h=D.H,court=w<620;U=court?Math.min(h/9.6,w/9.4):Math.min(h/6.2,w/19.5);HX=w/2;HY=h/2;vert=false;hud();const H=court?4.4:4.5,y=court?-2.15:-.35,X=court?[-3.0,0.1,3.2]:[.9,4.75,8.6],fort=q=>q>.001?.28+.72*q:0;
 MODELES.forEach((M,i)=>{const B=BANDES[M.id](n),A=BANDES[M.id](Math.max(0,n-1)),m=[...A.map(([a,b])=>[a,fort(b)*(1-k)]),...B.map(([a,b])=>[a,fort(b)*k])];if(M.id==='s')cadre(X[i],y+(court?.40:.1),court?2.75:4.25,H+(court?1.48:1.3),1,GREEN);const Y=eprouvette(X[i],y-.25,H,1,m,{w:1.1});{const q=D.mot(M.nom).split('-');if(court&&q[1]){big(q[0]+'-',X[i],y+H/2+.70,.33,1,{w:700});big(q[1],X[i],y+H/2+.30,.33,1,{w:700})}else big(M.nom,X[i],y+H/2+.32,court?.33:.38,1,{w:700})}if(!i){big('léger',X[i]-.75,Y(.62),court?.32:.34,1,{al:'right',w:500});big('lourd',X[i]-.75,Y(-.62),court?.32:.34,1,{al:'right',w:500})}});
 // the molecules: 2 to the power n
 const N=2**n,col=N<=4?1:N<=8?2:court?4:4,lig=Math.ceil(N/col),W0_=court?9.0:8.2,x0=court?0:-5.4,y0=court?3.35:-.1,lw=W0_/col-.35,pas=court?Math.min(.75,2.6/lig):Math.min(1.15,4.6/lig);big(court?'':'Les molécules',x0,court?0:2.62,.40,court?0:1,{w:700});for(let i=0;i<N;i++){const c=i%col,l=Math.floor(i/col),a=n===0?'o':i===0?'o':'n',b=n===0?'o':i===N-1?'o':'n';molec(x0+(c-(col-1)/2)*(lw+.35),y0-(l-(lig-1)/2)*pas,lw-.1,a,b,1,Math.min(.9,pas*1.15))}}

/* what the other files use: page.js, temps.js and the tests */
return{TEXTE,SC,TOTAL,at,dit,draw,T,HITS,FRAG,OUTILS,lead,e7,fourche,tubes}}
