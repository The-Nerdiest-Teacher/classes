/* The lesson itself: what is on the picture at every moment.
   The clock comes from the narration: at(step, sentence, f) is the moment when a fraction f of that sentence has been read.
   The whole file is one function: page.js calls it once for each language, because the English sentences do not last as long as the French ones. LG is 'fr' or 'en'.
   Write the labels in French: D.mot finds the English ones in en.js. When the order of the words changes, write both: _('en français','in English') */
function creerFilm(TEXTE,LG){
const _=(fr,en)=>LG==='en'?en:fr;
const LEAD0=1.15,LEAD=.3,SC={};let TOTAL=0;
for(const s of TEXTE){s.t0=TOTAL;s.beats.forEach((b,i)=>{b.t0=TOTAL;b.on=TOTAL+(i?LEAD:LEAD0);b.off=b.on+b.d;TOTAL=b.off+b.pad});s.t1=TOTAL;SC[s.id]=s}
/* f counts along the French sentence. In English, b.rep gives the pairs [part of the French sentence, part of the English one] where both say the same thing, and b.df the French length, for what goes on before or after the sentence */
const at=(s,b,f=0)=>{const q=SC[s].beats[b],r=q.rep;if(!r)return q.on+f*q.d;if(f<=0)return q.on+f*q.df;if(f>=1)return q.on+q.d+(f-1)*q.df;let i=1;while(r[i][0]<f)i++;const[a,c]=r[i-1],[e,g]=r[i];return q.on+q.d*(c+(g-c)*(f-a)/(e-a))};
/* visible from a to z. At the end of a step the picture stops 0.03 s before the next step, for the question: what must stay visible then fades out after that (z = start of the next step + d) */
const show=(t,a,z,d=.45)=>seg(t,a,a+d)*(z==null?1:1-seg(t,z-d,z));
const lin=(t,a,b)=>{const x=cl((t-a)/(b-a)),e=.14;return x<e?x*x/(2*e)/(1-e):x>1-e?1-(1-x)*(1-x)/(2*e)/(1-e):(x-e/2)/(1-e)}; // steady speed, soft start and stop
/* value that goes through key points: [time0, time1, value reached, steady?] */
const keys=(t,v,K)=>{for(const[a,b,w,s]of K){if(t<=a)break;v=L(v,w,(s?lin:seg)(t,a,b))}return v};


/* ---- who does what: colour of the name plate, name, what it does, then short name and verb for the list on the right (and a shorter verb for phones) ---- */
const ACT={
 arnpol:{c:'#ffd3ab',n:'ARN polymérase',r:'copie le gène en ARN',k:'ARN polymérase',v:'copie le gène',m:'copie'},
 arnm:{c:'#ffc6e2',n:'ARN messager (ARNm)',r:'porte le message',k:'ARNm',v:'porte le message',m:'message'},
 splice:{c:'#cfeab4',n:'Splicéosome',r:'enlève les introns',k:'Splicéosome',v:'enlève les introns',m:'épissage'},
 arnt:{c:'#ace9e1',n:'ARN de transfert (ARNt)',r:'apporte un acide aminé',k:'ARNt',v:'apporte les pièces',m:'apporte'},
 ribo:{c:'#d5cbfb',n:'Ribosome',r:'assemble la protéine',k:'Ribosome',v:'assemble la chaîne',m:'assemble'},
 facteur:{c:'#ffc3bb',n:'Facteur de libération',r:'libère la chaîne',k:'Facteur',v:'libère la chaîne',m:'libère'}};
const ROSE='#c9187a',ROSEP='#ffd3e8',SARC='#0b7d73',SARCP='#c4f1eb',BLEUP='#d5dcff',BRUN='#d9480f';

/* ---- the gene. One nucleotide every DX, the two strands at R above and below the middle ----
   Human beta-globin gene (HBB), shortened: the promoter with its TATA box, the start of the message (position 0), the first ten codons, then the last three, the stop codon and what follows */
const DX=.62,R=.95,HL=1.35,RAMPR=3.0,RAMPL=4.0,TW=.62;
const COMP={A:'T',T:'A',G:'C',C:'G',U:'A'},LEN={A:.92,G:.92,T:.62,C:.62,U:.62},rna=b=>b=='T'?'U':b;
const AVANT='GCCAGGGCTGGGCATAAAAGTCAGGGCAG',DEBUT='ACATTTGCACACCATGGTGCATCTGACTCCTGAGGAGAAGTCT',FINAL='AAGTATCACTAAGCTCGC',APRES='TTTCTTGCTGTCCAATTTCTATTAAAGGTTCCTTTG';
const AUG=13,N1=DEBUT.length,N2=N1+FINAL.length,TATA=[-17,-11],PROMO=[-19,-1],TERMI=[N2,N2+11];
const SEQ=(()=>{const base='ATGCCGTATTGACCGATAGCTTACGGATCAGTCATGGCATTCAGCGTACTAGGTCAACGTGATTCGCTAAGTC',q={};for(let n=-90;n<140;n++)q[n]=base[((n%73)+73)%73];[...AVANT].forEach((c,i)=>q[i-AVANT.length]=c);[...DEBUT+FINAL+APRES].forEach((c,i)=>q[i]=c);return q})();
/* letters of the messenger RNA: like the coding strand, with U in place of T, then the A of the tail */
const MSG=n=>n<0?'':n<N2?rna(SEQ[n]):'A';
const TUBE={o:['#1b2a7c','#3550c8','#7e95f4'],r:['#960d58','#e0308c','#ff94c9'],t:['#0a5d57','#17a79a','#7fe3d8'],i:['#6b6480','#a8a2bb','#d9d5e4'],v:['#33207f','#5b3fc4','#a48df0']};
/* the genetic code: only the codons that are seen in the film. AC: anticodon, read from left to right (3′ to 5′), under it the codon */
const AA=['Met','Val','His','Leu','Thr','Pro','Glu','Glu','Lys','Ser'],NOM={Met:'méthionine',Val:'valine',His:'histidine',Leu:'leucine',Thr:'thréonine',Pro:'proline',Glu:'acide glutamique'};
const codon=c=>AUG+3*c,anti=c=>[0,1,2].map(i=>rna(COMP[MSG(codon(c)+i)])).join('');

/* ---- moments of the story ---- */
const T={
 entre:[at(1,1,-.04),at(1,1,.34)],ouvre:[at(1,2,.02),at(1,2,.44)],n0:[at(1,2,.58),at(1,2,.88)],
 n1:[at(2,1,.16),at(2,1,.46)],n2:[at(2,1,1.02),at(2,2,.20)],n3:[at(2,2,.62),at(2,2,.94)],file:[at(2,3,.02),at(2,3,1.16)],
 fiche:[SC[2].beats[4].t0+.05,SC[3].t0+.5],
 loin:[SC[3].t0+.25,at(3,0,.52)],arret:at(3,0,.74),lache:[at(3,1,-.02),at(3,1,.36)],part:[at(3,1,.10),at(3,1,.42)],ferme:[at(3,1,.12),at(3,1,.46)],
 coiffe:at(4,0,.50),polya:[at(4,1,.30),at(4,1,.66)],bouclier:at(4,2,.16),visite:at(4,2,.60),
 nomme:at(5,0,.72),ep:[at(5,1,.02),at(5,1,.24),at(5,1,.44),at(5,1,.62),at(5,1,.80),at(5,1,1.02),at(5,1,1.14),at(5,1,1.26)],
 pore:[at(5,3,.24),at(5,3,1.12)],
 plie:[at(7,0,.58),at(7,0,1.0)],aa:at(7,2,.10),charge:[at(7,3,.02),at(7,3,.30),at(7,3,.50),at(7,3,.78),at(7,3,1.05)],
 petite:[at(8,1,.02),at(8,1,.30)],scan:[at(8,1,.66),at(8,1,1.10)],grande:[at(8,2,.46),at(8,2,.72)],
 faux:[at(9,0,.10),at(9,0,.40),at(9,0,.84),at(9,0,1.10)],
 fin:[SC[10].t0+.55,at(10,0,.42)],facteur:[at(10,1,-.02),at(10,1,.30)],libre:[at(10,1,.52),at(10,1,.80)],separe:[at(10,1,.74),at(10,1,1.10)],
 replie:[at(10,2,-.04),at(10,2,.26)],quatre:at(10,2,.40)};
/* translation: for each codon, when its transfer RNA comes [0,1], when the bond forms [2], when the ribosome moves [3,4], when the empty transfer RNA before it leaves [5,6] */
const TOUR=[null,[at(9,0,1.10),at(9,1,.16),at(9,1,.66),at(9,2,.06),at(9,2,.36),at(9,2,.76),at(9,2,1.12)]];
{const a=at(9,3,-.02),z=SC[9].t1-.35,p=(z-a)/4;for(let i=0;i<4;i++){const s=a+i*p;TOUR.push([0,.30,.42,.52,.80,.86,1.20].map(f=>s+f*p))}}
const HITS=[T.faux[1]];

/* ---- background: the colour says where we are. Violet: the nucleus. Peach: the cytoplasm ---- */
const PHASE=[['#ffe9df',0],['#e9f0fb',SC.arn.t0],['#ebe4ff',SC[1].t0],['#ffe9df',SC[6].t0],['#e4f6ea',SC[11].t0],['#ebe4ff',SC.mut.t0],['#ffe9df',SC.mut.beats[9].t0],['#e9f0fb',SC.ctrl.t0],['#eef6d2',SC.ctrl.beats[2].t0],['#ebe4ff',SC.ctrl.beats[8].t0],['#e9f0fb',SC.ctrl.beats[10].t0]];
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function ground(t){let c=hx(PHASE[0][0]);for(const[h,a]of PHASE.slice(1)){const k=seg(t,a-.1,a+.8);if(k>0)c=c.map((v,i)=>L(v,hx(h)[i],k))}return`rgb(${c.map(Math.round)})`}
/* the whole background, drawn first, and again over a scene that fades out (al < 1) */
function fond(t,al=1){if(al<.005)return;const g=D.g;hud();g.globalAlpha=al;g.fillStyle=ground(t);g.fillRect(0,0,D.W,D.H);const c=g.createRadialGradient(D.ox,D.oy-1.2*D.u,0,D.ox,D.oy,10.5*D.u);c.addColorStop(0,'rgba(255,255,255,.58)');c.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=c;g.fillRect(0,0,D.W,D.H);g.globalAlpha=1}

/* ---- the two ways of measuring the picture: "hud" for labels and lists, "world" for what the camera sees ---- */
let vert=false,U=90,HX=0,HY=0,V={u:90,ox:0,oy:0};
let seul=false;   // seul: the scene alone, without the list of actors and the name plate (pictures of the ten steps, under the player)
const liste=t=>seul?0:seg(t,SC[1].t0+.1,SC[1].t0+.8)*(1-seg(t,SC[11].t0,SC[11].t0+.5));
function layout(t){const w=D.W,h=D.H;vert=w/h<1.35;U=vert?Math.min(h/11.6,w/11.2):Math.min(h/8.35,w/21);HX=w/2-(vert?0:1.95*liste(t)*U);HY=h/2-(vert?.80*liste(t)*U:0);hud()}
function hud(){D.u=U;D.ox=HX;D.oy=HY}
const ZV=.80;                                                        // on phones everything seen by the camera is a little smaller
/* camera: the point (x,y) of the world is in the middle of the picture, zoom z. n is counted in nucleotides */
function camera(x,y,z){if(vert)z*=ZV;V={u:U*z,ox:HX-x*U*z,oy:HY+y*U*z};D.u=V.u;D.ox=V.ox;D.oy=V.oy}
const world=(n,y,z)=>camera(n*DX,y,z);
/* a small world with its origin at the point (x,y) of the hud, zoom z (same size on phones) */
function petit(x,y,z){D.u=U*z;D.ox=HX+x*U;D.oy=HY-y*U}
const back=()=>{D.u=V.u;D.ox=V.ox;D.oy=V.oy};
const P=(x,y)=>[(V.ox+x*V.u-HX)/U,(HY-(V.oy-y*V.u))/U];            // world -> hud
const bords=()=>({l:-HX/U,r:(D.W-HX)/U-(vert?0:4.0*Math.min(1,listeK)),h:HY/U,b:-(D.H-HY)/U+(vert?1.75*listeK:0)});let listeK=0; // free part of the picture (hud)
const tourne=(x,y,a,f)=>{const g=D.g,X=D.X(x),Y=D.Y(y);g.save();g.translate(X,Y);g.rotate(-a);g.translate(-X,-Y);f();g.restore()};

/* ---- place of every nucleotide of the DNA. F and G: right and left end of the open part ---- */
const sm=u=>{u=cl(u);return u*u*(3-2*u)};
let tw=TW,plat=1;                                                     // plat = 0: no opening at all, a regular helix
const lift=(n,F,G)=>HL*sm((F-n)/RAMPR)*sm((n-G)/RAMPL);
function geo(n,s,F,G,turn=0){const d=Math.max(n-F,G-n);
 if(d>=0){const e=d-1.0,a=L(d,e<0?0:e<2?e*e/4:e-1,plat)*tw*(n>F?1:-1)+turn;return{x:n*DX,y:s*R*Math.cos(a),nx:0,ny:-s,c:Math.cos(a),z:s*Math.sin(a)}}
 const m=.55*(lift(n+.05,F,G)-lift(n-.05,F,G))/(.1*DX),l=Math.hypot(1,m);          // .55: the bases lean less than the strand, so they do not overlap
 return{x:n*DX,y:s*(R+lift(n,F,G)),nx:m/l,ny:-s/l,c:1,z:0}}
const face=(g,o={})=>({x:g.x+g.nx*2*R,y:g.y+g.ny*2*R,nx:-g.nx,ny:-g.ny,c:1,z:0,...o});  // place across from g

/* ---- drawing strands. An item: place, direction toward the partner, letter b, kind k (o DNA, r messenger, t transfer, i intron), link to the item before (lk), al: how visible, ec: size ---- */
function strands(S,pairs,al=1,letters=1){const g=D.g,u=D.u;if(D.temoin)D.temoin(pairs);
 const run=(front)=>{for(const s of S){let r=[];const flush=()=>{if(r.length)tube(r,al);r=[]};for(let i=0;i<s.length;i++){const q=s[i],p=s[i-1],ok=(q.z>=-.02)===front&&q.al!==0;if(!ok){flush();continue}
   if(r.length&&(q.k!==r[0].k||!q.lk||(q.al??1)!==(r[0].al??1)))flush();q.pr=q.lk?p:null;q.nx_=s[i+1]&&s[i+1].lk?s[i+1]:null;q.pp=q.lk&&p.lk?s[i-2]:null;q.nn=q.nx_&&s[i+2]&&s[i+2].lk?s[i+2]:null;r.push(q)}flush()}};
 run(false);
 for(const s of S)for(const q of s){const a=(q.al??1)*al,ec=q.ec||1;if(a<.02||Math.abs(q.c)<.06||!q.b)continue;const v=q.ny*q.c,d=v<0,n=LEN[q.b]*ec,m=(.10+n/2)*q.c,X=q.x+q.nx*m,Y=q.y+q.ny*m,sg=Math.sign(q.c)||1,nx=q.nx*sg,ny=q.ny*sg,ro=(d?Math.atan2(nx,-ny):Math.atan2(-nx,ny))+(q.ro||0);q.X=X;q.Y=Y;D.pic(q.b+(d?'d':'u'),X,Y,.8*ec,a,Math.abs(ro)<.004?0:ro,Math.abs(q.c))}
 g.strokeStyle=INK;g.lineCap='round';g.lineWidth=Math.max(1,.05*u);for(const[a,b,k=1]of pairs){const c=Math.min(Math.abs(a.c),Math.abs(b.c)),A=al*k*(a.al??1)*(b.al??1)*seg(c,.25,.6);if(A<.02)continue;const e=q=>{const m=(.10+LEN[q.b])*q.c;return[q.x+q.nx*m,q.y+q.ny*m]},p=e(a),r=e(b),three=a.b=='G'||a.b=='C',tx=-a.ny,ty=a.nx;g.globalAlpha=A;g.beginPath();for(const o of three?[-.15,0,.15]:[-.09,.09]){const ax=p[0]+tx*o,ay=p[1]+ty*o,bx=r[0]+tx*o,by=r[1]+ty*o;g.moveTo(D.X(L(ax,bx,.22)),D.Y(L(ay,by,.22)));g.lineTo(D.X(L(ax,bx,.78)),D.Y(L(ay,by,.78)))}g.stroke()}
 run(true);
 if(letters){const px=.37*u;if(px>5.5){g.textAlign='center';g.textBaseline='middle';g.fillStyle=INK;for(const s of S)for(const q of s){const a=(q.al??1)*al*seg(Math.abs(q.c),.62,.86)*letters;if(a<.03||q.X===undefined)continue;const p=px*(q.ec||1);g.font=`700 ${p}px ${FONT}`;g.globalAlpha=a;g.fillText(q.b,D.X(q.X),D.Y(q.Y)+p*.05)}}}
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


/* ---- objects ---- */
const ombre=(x,y,w,al)=>D.pic('ombre',x+.2,y-.35,w,al);
/* a straight or turning piece of DNA. upper strand: coding strand, 5′ on the left. o: tw twist, turn, seq, y, al(n), or(n): golden glow behind */
function helice(n0,n1,o={}){const A=[],B=[],Q=[];for(let n=n0;n<=n1;n++){const a=(o.tw??TW)*(n-(o.mid||0))+(o.turn||0),b=(o.seq||SEQ)[n],y=o.y||0,al=o.al?.(n)??1,c=Math.cos(a),z=Math.sin(a),h=((n%3)+3)%3==0?1:0;
  A.push({x:n*DX,y:y+R*c,nx:0,ny:-1,c,z,b,k:'o',lk:n>n0,ch:h,al});B.push({x:n*DX,y:y-R*c,nx:0,ny:1,c,z:-z,b:COMP[b],k:'o',lk:n>n0,ch:-h,al});Q.push([A[A.length-1],B[B.length-1],o.hb?.(n)??1])}return[[A,B],Q]}
/* one strand, laid flat, bases up. b(n): letter */
const brin=(n0,n1,b=MSG,o={})=>{const s=[];for(let n=n0;n<=n1;n++)s.push({x:n*DX,y:(o.y||0)+(o.f?o.f(n):0),nx:0,ny:1,c:1,z:0,b:b(n),k:o.k||'r',lk:n>n0,ch:((n%3)+3)%3==(o.fl??1)?1:0,al:o.al?.(n)??1});return s};
/* amino acid: a ball with its name in three letters */
function bille(a,x,y,r=.5,al=1){if(al<.01)return;D.shade(x,y,r,al);D.pic('aa_'+a,x,y,r*2.3,al);const g=D.g,px=r*D.u*.76;if(px<5)return;g.globalAlpha=al;g.fillStyle='#fff';D.text(a,D.X(x),D.Y(y),px,700,'center');g.globalAlpha=1}
const attache=(a,b,al=1,w=.2)=>D.bond(a,b,1,al,w);
/* transfer RNA. (x,y): middle of its anticodon. ac: three letters, aa: its amino acid, b: how visible is the amino acid */
const HAUT=3.05;
function arnt(x,y,ac,aa,al=1,o={}){if(al<.01)return;const f=()=>{D.pic('ombre',x+.12,y+1.05,2.7,al*.20);const it=[...ac].map((b,i)=>({x:x+(i-1)*DX,y,nx:0,ny:-1,c:1,z:0,b,k:'t',lk:i>0,ch:0}));
  if(aa&&o.b!==0)attache([x,y+2.48],[x,y+HAUT],al*(o.b??1),.16);strands([it],[],al,o.lettres??1);D.pic('arnt',x,y+1.28,2.1,al);if(aa&&o.b!==0)bille(aa,x,y+HAUT,.5,al*(o.b??1))};o.ro?tourne(x,y+1.3,o.ro,f):f()}
/* ribosome. (x,y): the messenger RNA under the place P. pe, gr: height above its place and visibility of each part */
function ribosome(x,y,o={}){const p=o.pe||[0,1],q=o.gr||[0,1];if(o.ombre!==0)D.pic('ombre',x+.2,y+2.6,12.5,.20*Math.min(p[1],q[1]));D.pic('petite',x+(p[2]||0),y-.05+p[0],9.4,p[1]);D.pic('grande',x+(q[2]||0),y+3.9+q[0],9.6,q[1])}
/* the same, small, for the lists: w = width, (x,y) = middle */
function riboPic(x,y,w,al=1){const s=w/9.6;D.pic('petite',x,y-2.75*s,9.4*s,al);D.pic('grande',x,y+1.15*s,9.6*s,al)}

/* ---- the RNA seen from farther away: a ribbon with short teeth. pts: [x,y,kind] every PASR units, w: width ---- */
const PASR=.1,DENT=['#3dbb84','#ffc638','#4facf7','#b48df5','#4facf7','#3dbb84','#b48df5','#ffc638','#3dbb84','#b48df5'];
function ruban(pts,w=.42,al=1,o={}){if(al<.01||pts.length<2)return;const g=D.g,u=D.u,N=pts.length;g.lineCap='butt';g.lineJoin='round';
 const nor=i=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(N-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return[-dy/l,dx/l]};
 if(o.dents!==0){const e=2*PASR,s0=o.s0||0;let s=s0,j=Math.floor(s0/e),long=s0;for(let i=1;i<N;i++)long+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);g.globalAlpha=al;g.lineWidth=w*.36*u;
  for(let i=1;i<N;i++){const a=pts[i-1],b=pts[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<1e-6)continue;for(;(j+.5)*e<=s+l;j++){const q=(j+.5)*e,f=(q-s)/l;if(f<0||a[3]===0||b[3]===0||q<s0+.04||q>long-.04)continue;const m=nor(i-1),n=nor(i),x=L(a[0],b[0],f),y=L(a[1],b[1],f),h=w*(.98+.18*((j*2)%3));g.strokeStyle=a[2]=='i'?'#c4bfd3':DENT[j%10];g.beginPath();g.moveTo(D.X(x),D.Y(y));g.lineTo(D.X(x+L(m[0],n[0],f)*h),D.Y(y+L(m[1],n[1],f)*h));g.stroke()}s+=l}}
 for(const[j,ww,off]of[[0,1,0],[1,.76,.04],[2,.22,.20]])for(let i=0;i<N-1;){let k=i;while(k<N-1&&pts[k][2]===pts[i][2])k++;g.globalAlpha=al;g.strokeStyle=TUBE[pts[i][2]][j];g.lineWidth=w*ww*u;const ox=-w*off*.35*u,oy=-w*off*u;g.beginPath();g.moveTo(D.X(pts[i][0])+ox,D.Y(pts[i][1])+oy);for(let m=i+1;m<=k;m++)g.lineTo(D.X(pts[m][0])+ox,D.Y(pts[m][1])+oy);g.stroke();for(const e of[i===0?0:-1,k===N-1?N-1:-1])if(e>=0){g.fillStyle=TUBE[pts[Math.min(e,N-2)][2]][j];g.beginPath();g.arc(D.X(pts[e][0])+ox,D.Y(pts[e][1])+oy,w*ww*u/2,0,7);g.fill()}i=k}
 g.globalAlpha=1}
const ligne=(x0,x1,y,k='r',f)=>{const q=[],n=Math.max(2,Math.round(Math.abs(x1-x0)/PASR));for(let i=0;i<=n;i++){const x=L(x0,x1,i/n);q.push([x,y+(f?f(x):0),k])}return q};
/* small picture of each actor. s: size of its place */
function icone(n,x,y,s,al){if(al<.01)return;if(n=='arnpol')D.pic(n,x,y,1.14*s,al);else if(n=='splice')D.pic(n,x,y,1.04*s,al);else if(n=='arnt')D.pic(n,x,y,.68*s,al);else if(n=='facteur')D.pic(n,x,y,.49*s,al);else if(n=='ribo')riboPic(x,y,1.12*s,al);else ruban(ligne(x-.52*s,x+.52*s,y-.10*s,'r',v=>.09*s*Math.sin((v-x)*6/s)),.16*s,al)}

/* ---- labels ---- */
/* a flat tile with a letter, for diagrams */
const TEINTE={A:'#4cc592',T:'#ff8578',G:'#ffc638',C:'#63b6f8',U:'#bb99f6'};
function tuile(b,x,y,w,al=1){if(al<.01)return;const g=D.g;g.globalAlpha=al;g.fillStyle=TEINTE[b];D.rr(D.X(x-w/2),D.Y(y+w*.6),w*D.u,w*1.2*D.u,.17*w*D.u);g.fill();g.globalAlpha=1;big(b,x,y,.62*w,al,{w:750})}
const mot=(s,x,y,w,al=1,e=1.08)=>[...s].forEach((b,i)=>tuile(b,x+(i-(s.length-1)/2)*w*e,y,w,al));
/* a line of text in several colours: [text, colour, weight] */
function colore(q,x,y,size,al,o={}){if(al<.01)return;const g=D.g,px=size*D.u,W=q.map(([s,,w])=>D.width(s,px,w||600));let X=D.X(x)-(o.al=='left'?0:W.reduce((a,b)=>a+b,0)/2);g.globalAlpha=al;q.forEach(([s,c,w],i)=>{g.fillStyle=c||INK;D.text(s,X,D.Y(y),px,w||600);X+=W[i]});g.globalAlpha=1}
/* dashed curved arrow from a to b, h: how much it bends, k: part already drawn */
function fleche(a,b,h,k,al,c=INK,w=.09){if(al<.01||k<=.02)return;const g=D.g,mx=(a[0]+b[0])/2-(b[1]-a[1])*h,my=(a[1]+b[1])/2+(b[0]-a[0])*h,q=u=>[(1-u)**2*a[0]+2*u*(1-u)*mx+u*u*b[0],(1-u)**2*a[1]+2*u*(1-u)*my+u*u*b[1]],n=Math.max(2,Math.round(28*k));g.globalAlpha=al;g.strokeStyle=g.fillStyle=c;g.lineWidth=w*D.u;g.lineCap='round';g.setLineDash([.18*D.u,.18*D.u]);g.beginPath();for(let i=0;i<=n;i++){const p=q(k*i/n);g[i?'lineTo':'moveTo'](D.X(p[0]),D.Y(p[1]))}g.stroke();g.setLineDash([]);
 const e=q(k),f=q(Math.max(0,k-.06)),A=Math.atan2(e[1]-f[1],e[0]-f[0]),s=.36;g.beginPath();g.moveTo(D.X(e[0]+Math.cos(A)*.12),D.Y(e[1]+Math.sin(A)*.12));for(const d of[-1,1])g.lineTo(D.X(e[0]-Math.cos(A+d*.5)*s),D.Y(e[1]-Math.sin(A+d*.5)*s));g.fill();g.globalAlpha=1}
/* magnifying glass: what is around the point a, seen in a large circle */
function loupe(a,x,y,r,al,f){if(al<.01)return;const g=D.g,X=D.X(x),Y=D.Y(y),q=r*D.u,d=Math.hypot(x-a[0],y-a[1])||1,nx=-(y-a[1])/d*r*.94,ny=(x-a[0])/d*r*.94;g.globalAlpha=al*.42;g.fillStyle='#fff';g.beginPath();g.moveTo(D.X(a[0]),D.Y(a[1]));g.lineTo(D.X(x+nx),D.Y(y+ny));g.lineTo(D.X(x-nx),D.Y(y-ny));g.closePath();g.fill();g.globalAlpha=al;g.fillStyle='rgba(27,22,51,.14)';g.beginPath();g.arc(X,Y+.1*D.u,q+.10*D.u,0,7);g.fill();g.fillStyle='#fffaf5';g.beginPath();g.arc(X,Y,q,0,7);g.fill();g.save();g.clip();f(al);g.restore();hud();g.globalAlpha=al;g.strokeStyle='#fff';g.lineWidth=.22*U;g.beginPath();g.arc(X,Y,q,0,7);g.stroke();g.strokeStyle=INK;g.lineWidth=.07*U;g.beginPath();g.arc(X,Y,q+.09*U,0,7);g.stroke();g.globalAlpha=1}
const croix=(x,y,r,al)=>{if(al<.01)return;const g=D.g;g.globalAlpha=al;g.lineCap='round';for(const[c,w]of[['#fff',.26],[RED,.16]]){g.strokeStyle=c;g.lineWidth=w*D.u;g.beginPath();for(const s of[-1,1]){g.moveTo(D.X(x-r),D.Y(y-s*r));g.lineTo(D.X(x+r),D.Y(y+s*r))}g.stroke()}g.globalAlpha=1};
const coche=(x,y,r,al)=>{if(al<.01)return;const g=D.g;g.globalAlpha=al;g.lineCap=g.lineJoin='round';for(const[c,w]of[['#fff',.26],[GREEN,.16]]){g.strokeStyle=c;g.lineWidth=w*D.u;g.beginPath();g.moveTo(D.X(x-r),D.Y(y));g.lineTo(D.X(x-r*.25),D.Y(y-r*.75));g.lineTo(D.X(x+r*1.05),D.Y(y+r*.85));g.stroke()}g.globalAlpha=1};
/* ---- labels ---- */
function big(s,x,y,size,al,o={}){if(al<.01)return;const g=D.g;g.globalAlpha=al;g.fillStyle=o.c||INK;D.text(s,D.X(x),D.Y(y),size*D.u,o.w||700,o.al||'center');g.globalAlpha=1}
function card(x,y,w,h,al,c='#fff'){if(al<.01)return;const g=D.g,u=D.u;g.fillStyle='rgba(27,22,51,.13)';g.globalAlpha=al;D.rr(D.X(x-w/2),D.Y(y+h/2)+.09*u,w*u,h*u,.32*u);g.fill();g.fillStyle=c;D.rr(D.X(x-w/2),D.Y(y+h/2),w*u,h*u,.32*u);g.fill();g.globalAlpha=1}
/* the names of the two ends of a strand */
function bout(n,x,y,al,z=1){if(al<.02)return;const g=D.g,r=.33*z*Math.max(1,(vert?15:13)/(.36*D.u));g.globalAlpha=al;g.fillStyle=n==5?'#fff':INK;g.strokeStyle=INK;g.lineWidth=.055*D.u;g.beginPath();g.arc(D.X(x),D.Y(y),r*D.u,0,7);g.fill();g.stroke();g.fillStyle=n==5?INK:'#fff';D.text(n+'′',D.X(x)+.02*D.u,D.Y(y),r*1.12*D.u,750,'center');g.globalAlpha=1}
/* frame around a pair */
function cadre(x,y,w,h,al,c=GOLD){if(al<.02)return;const g=D.g,u=D.u;g.globalAlpha=al;for(const[k,q]of[['#fff',.17],[c,.095]]){g.strokeStyle=k;g.lineWidth=q*u;D.rr(D.X(x-w/2),D.Y(y+h/2),w*u,h*u,.24*u);g.stroke()}g.globalAlpha=1}
/* bracket under or over some nucleotides (hud units) */
function accolade(x0,x1,y,d,al,c=INK){if(al<.02)return;const g=D.g;g.globalAlpha=al;g.strokeStyle=c;g.lineWidth=.07*D.u;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(D.X(x0),D.Y(y+d));g.lineTo(D.X(x0),D.Y(y));g.lineTo(D.X(x1),D.Y(y));g.lineTo(D.X(x1),D.Y(y+d));g.stroke();g.globalAlpha=1}


/* ---- one gene, one copy, one chain: three lines, one ball for three bases. k: how visible is each line; flat: the DNA is laid flat so that the letters face each other ---- */
function trois(t,y,z,k,o={}){const N=(o.n||(vert?6:8)),c=(N*3-1)/2,W=N*3*DX*z,tour=(1-(o.flat||0)),X=vert?0:(o.dx??.9);
 if(k[0]>0){petit(X,y[0],z);const[S,Q]=helice(AUG-(tour>.5?2:0),AUG+N*3-1+(tour>.5?2:0),{mid:AUG+c,tw:TW*tour,turn:t*.5*tour});for(const s of S)for(const q of s)q.x-=(AUG+c)*DX;strands(S,Q,k[0])}
 if(k[1]>0){petit(X,y[1],z);const s=brin(AUG,AUG+N*3-1);for(const q of s)q.x-=(AUG+c)*DX;strands([s],[],k[1])}
 if(k[2]>0){petit(X,y[2],z);for(let i=0;i<N;i++){const f=cl(k[2]*(N+3)/3-i/3),x=(i*3+1-c)*DX;if(i&&f>0)attache([x-3*DX,0],[x,0],f);}for(let i=0;i<N;i++){const f=cl(k[2]*(N+3)/3-i/3);if(f>0)bille(AA[i],(i*3+1-c)*DX,0,.62*pop(f),Math.min(1,f*2))}}hud();return[X,W]}
function affiche(t){const v=vert,[X,W]=trois(t,v?[1.75,-.75,-2.25]:[1.02,-1.05,-1.95],v?.62:.86,[1,1,1],{n:v?6:8});
 big('La synthèse des protéines',0,v?4.75:3.44,v?.80:1.10,1,{w:800});big('De l’ADN à la protéine, avec l’ARNm et l’ARNt',0,v?3.85:2.48,v?.43:.54,1,{w:500});
 if(!v){const x=X-W/2-.70;big('ADN',x-1.1,1.02,.50,1,{al:'right',w:750,c:'#2a3f9d'});big('ARNm',x,-.66,.50,1,{al:'right',w:750,c:ROSE});big('protéine',x+.12,-1.95,.50,1,{al:'right',w:750,c:BRUN})}}

/* the blood: red cells, and hemoglobin seen with a magnifying glass; then its recipe, a gene */
const HB=[[-1,1],[1,1],[-1,-1],[1,-1]];
function hemo(x,y,s,al,o={}){HB.forEach(([a,b],i)=>{const k=o.k?.(i)??1;if(k<=0)return;const d=1.52+(1-k)*3.2;D.pic('ombre',x+a*d*s,y+b*d*.93*s-.2*s,4.2*s,al*k*.18)});for(const i of[0,1,2,3]){const[a,b]=HB[i],k=o.k?.(i)??1;if(k<=0)continue;const d=1.52+(1-k)*3.2;D.pic('hb'+i,x+a*d*s,y+b*d*.93*s,4.4*s,al*Math.min(1,k*2))}
 if(o.ox>0)HB.forEach(([a,b],i)=>{const e=cl(o.ox*1.6-i*.2),q=ez(e),dx=a*(1.64+3.4*(1-q)),dy=b*(1.47+2.6*(1-q));if(e<=0)return;const X=x+dx*s,Y=y+dy*s+.30*s;D.pic('O',X-.17*s,Y,.66*s,al*Math.min(1,e*3));D.pic('O',X+.17*s,Y,.66*s,al*Math.min(1,e*3))})}
function sang(t){const g=D.g,v=vert,k=seg(t,at(0,0,.54),at(0,0,.68)),w=D.W/U/2+1,h=v?2.6:3.3,y0=v?L(2.2,3.0,k):L(0,1.32,k),z=L(1,v?.86:.80,k),a=seg(t,at(0,0,.18),at(0,0,.30));
 // the vessel
 const mur=(s,x)=>y0+s*(h*z+.16*Math.sin(x*.55+s));g.fillStyle='#ffd3cb';g.beginPath();for(let x=-w;x<=w;x+=.4)g[x>-w?'lineTo':'moveTo'](D.X(x),D.Y(mur(1,x)));for(let x=w;x>=-w;x-=.4)g.lineTo(D.X(x),D.Y(mur(-1,x)));g.fill();
 for(const s of[1,-1]){for(const[c,l]of[['#d9766a',.42],['#f4a59a',.30],['#ffd9d3',.07]]){g.strokeStyle=c;g.lineWidth=l*U*z;g.beginPath();for(let x=-w;x<=w;x+=.4)g[x>-w?'lineTo':'moveTo'](D.X(x),D.Y(mur(s,x)+(l<.1?.08:0)));g.stroke()}}
 [[.05,1.7,2.0],[.24,-1.9,2.3],[.46,2.0,1.8],[.62,-.3,2.1],[.80,1.4,2.2],[.95,-2.0,1.9]].forEach(([u,y,s],i)=>{const W=2*w+3,x=((u*W+t*(.55+.08*i))%W)-W/2;D.pic('globule',x,y0+y*z*(v?.75:1),s*z,.55)});
 const cx=v?-3.0:-5.4,cy=y0+(v?.5:0)*z,cw=(v?3.9:5.6)*z;ombre(cx,cy,cw*1.1,.22);D.pic('globule',cx,cy+.08*Math.sin(t*1.3),cw,1);D.pill('globule rouge',cx,cy-(v?1.55:2.15)*z,{size:v?.38:.44,w:650,al:seg(t,at(0,0,-.02),at(0,0,.08))*(1-k)});
 const lx=v?2.2:3.2,ly=y0+(v?-.1:.0),r=(v?2.35:3.25)*z*(.7+.3*pop(a));loupe([cx+cw*.30,cy],lx,ly,r,a,al=>hemo(lx,ly,.60*z*(v?.74:1),al,{ox:seg(t,at(0,0,.28),at(0,0,.46))}));
 D.pill('hémoglobine',v?lx:lx+r+2.15,v?ly+r+.05:ly-.1,{al:seg(t,at(0,0,.44),at(0,0,.52)),size:v?.46:.54,w:750,bg:GOLD});D.pill('O_2',lx+r*(v?.98:.92),ly+r*(v?-.62:.78),{al:seg(t,at(0,0,.30),at(0,0,.38))*(1-k),size:.44,w:700,bg:'#fff',fg:RED});
 // its recipe
 if(k>0){const y=v?-3.3:-2.52,Z=v?.66:.76;camera(0,-y/(v?Z:Z)+(1-k)*-3,v?Z/ZV:Z);const N=Math.ceil(D.W/U/Z/DX/2)+2,q=seg(t,at(0,0,.84),at(0,0,.94)),[S,Q]=helice(-N,N,{turn:t*.45});if(q>0){g.globalAlpha=q*.75;g.fillStyle=GOLD;D.rr(D.X(-7.5*DX),D.Y(1.42),15*DX*D.u,2.84*D.u,.5*D.u);g.fill();g.globalAlpha=1}strands(S,Q,k);hud();
  fleche([L(0,lx,v?.30:.62),y+(v?1.22:1.12)],[lx-r*(v?.10:-.02),ly-r-.22],v?-.16:-.20,seg(t,at(0,0,.90),at(0,0,1.02)),1,INK,.10);D.pill('un gène : la recette',v?0:-.2,y-(v?1.45:1.24),{al:q,size:v?.46:.52,w:750,bg:GOLD});D.pill('ADN',-(D.W/U)/2+(v?.85:1.15),y+(v?1.35:0),{al:k,size:v?.42:.50,w:800,bg:'#3550c8',fg:'#fff'})}}

/* the cell: the gene stays in the nucleus, the protein is made outside */
function cellule(t){const v=vert,b=SC[0].beats,z3=seg(t,at(0,3,-.05),at(0,3,.18)),w=v?10.7:14.4,h=w*823/1560,Cx=v?0:L(0,2.9,z3),Cy=v?L(1.5,2.9,z3):0,p=(u,y)=>[Cx+(u-.5)*w,Cy+(.5-y)*h],s=w/14.6;
 D.pic('cellule',Cx,Cy,w,1);const no=p(.676,.445),de=p(.355,.505),pu=.05*Math.sin(t*4);
 // the gene, small, in the nucleus
 petit(no[0],no[1],.27*s);{const[S,Q]=helice(-6,6,{turn:t*.5});strands(S,Q,1)}hud();
 const a=seg(t,at(0,1,.24),at(0,1,.34)),c=seg(t,at(0,1,.84),at(0,1,.94)),q=show(t,at(0,1,.62),b[2].t0+.4,.35),n=p(.660,.466);
 D.ring(n[0],n[1],.112*w+pu,a*(1-z3),GOLD,.12);D.pill('noyau : le gène',n[0],n[1]+.112*w+(v?.42:.50),{al:a*(1-z3),size:v?.40:.48,w:750,bg:GOLD});
 const m=seg(t,at(0,2,.06),at(0,2,.62)),M=mixCourbe(no,de,.22,ez(m)),fin=seg(t,at(0,2,.60),at(0,2,.70));
 {const al=q*(1-seg(t,at(0,2,.0),at(0,2,.1)));fleche([no[0]-.9*s,no[1]-.3*s],[de[0]+.8*s,de[1]+.1*s],.18,q,al);const X=L(no[0],de[0],.53),Y=L(no[1],de[1],.5)+(v?.62:.80),R_=v?.46:.60;if(al>0){D.g.globalAlpha=al;D.g.fillStyle='#fff';D.g.beginPath();D.g.arc(D.X(X),D.Y(Y),R_*U,0,7);D.g.fill();D.g.globalAlpha=1}big('?',X,Y,v?.66:.86,al,{w:800})}
 {const al=seg(t,at(0,1,.52),at(0,1,.64))*(1-seg(t,at(0,2,.36),at(0,2,.52)));D.pic('ombre',de[0],de[1]-.1,2.4*s,al*.2);hemo(de[0],de[1],.27*s,al);D.pill(v?'cytoplasme : la protéine':'cytoplasme : la protéine',de[0],de[1]-(v?1.05:1.35),{al:c*(1-seg(t,at(0,2,.36),at(0,2,.52))),size:v?.40:.48,w:750,bg:GOLD})}
 // the copy goes out
 if(m>0){petit(M[0],M[1]-.15,L(.27,.40,ez(m))*s);strands([brin(-5.5,5.5,n=>MSG(n+AUG+5.5))],[],Math.min(1,m*5));hud();
  D.pill('ARNm : m comme messager',v?0:de[0]+.2,v?Cy-h/2-.75:de[1]-1.25,{al:fin*(1-z3),size:v?.46:.54,w:750,bg:ROSE,fg:'#fff'})}
 // the transfer RNA bring the pieces, in a magnifying glass
 if(z3>0){const r=v?2.55:3.55,x=v?0:-6.15,y=v?-2.65:.12,al=z3;loupe([de[0],de[1]],x,y,r*(.75+.25*pop(z3)),al,al=>{const z=v?.62:.84;petit(x,y-(v?1.35:1.85),z);strands([brin(-8,8,n=>MSG(n+AUG+4))],[],al);
   for(const i of[0,1,2]){const c=[1,0,2][i],e=seg(t,at(0,3,.16+.16*i),at(0,3,.42+.16*i)),X=(c-1)*3*DX;if(e>0)arnt(X+(1-e)*(c==1?.4:(c-1)*2.6),1.9+(1-e)*3.4,anti(c),AA[c],al*Math.min(1,e*3),{ro:(1-e)*(c==0?.35:-.35)})}});
  D.pill('ARNt : t comme transfert',x,y-r-(v?.42:-.02),{al:seg(t,at(0,3,.84),at(0,3,.92)),size:v?.46:.54,w:750,bg:SARC,fg:'#fff'});D.pill('acides aminés',x+(v?0:.2),y+r+(v?.08:-.12),{al:seg(t,at(0,3,.44),at(0,3,.52)),size:v?.40:.46,w:700})}}
const mixCourbe=(a,b,h,u)=>{const mx=(a[0]+b[0])/2-(b[1]-a[1])*h,my=(a[1]+b[1])/2+(b[0]-a[0])*h;return[(1-u)**2*a[0]+2*u*(1-u)*mx+u*u*b[0],(1-u)**2*a[1]+2*u*(1-u)*my+u*u*b[1]]};

/* the plan of the lesson: three cards */
function plan(t){const g=D.g,v=vert;[['Transcrire','étapes 1 à 3','copier le gène en ARN',.40,'#ffc9ad','dans le noyau'],['Préparer','étapes 4 et 5','finir l’ARN messager',.60,'#d3c4ff','dans le noyau'],['Traduire','étapes 6 à 10','assembler la protéine',.80,'#ffd970','dans le cytoplasme']].forEach(([n,e,d,f,c,o],i)=>{const k=seg(t,at(0,4,f)-.3,at(0,4,f)+.2),w=v?10.2:6.3,h=v?3.5:7.2,x=v?0:(i-1)*6.75,y=v?(1-i)*3.8:0;g.globalAlpha=.6;g.fillStyle='#fff';D.rr(D.X(x-w/2),D.Y(y+h/2),w*U,h*U,.45*U);g.fill();g.globalAlpha=1;if(k<.01)return;g.globalAlpha=k;g.fillStyle=c;D.rr(D.X(x-w/2),D.Y(y+h/2),w*U,h*U,.45*U);g.fill();g.globalAlpha=1;
  const al=v?'left':'center',tx=v?x-w/2+.45:x;big(n,tx,y+(v?1.05:2.75),v?.76:.86,k,{al,w:800});big(e,tx,y+(v?.32:2.0),v?.42:.44,k,{al,w:500});big(d,tx,y-(v?.42:2.35),v?.38:.44,k,{al,w:650});big(o,tx,y-(v?1.05:2.95),v?.36:.40,k,{al,w:450});
  const X=v?x+3.1:x,Y=y+(v?.05:-.15),z=v?.72:1;if(i==0){const Z=.40*z;petit(X,Y,Z);D.pic('arnpol',0,0,9.8,k);const S=[[],[]],Q=[],F=5.6,G=-5.6;for(let n=-11;n<=11;n++){const a={...geo(n,1,F,G),b:SEQ[n+30],k:'o',lk:n>-11},b={...geo(n,-1,F,G),b:COMP[SEQ[n+30]],k:'o',lk:n>-11},e=Math.max(n-F,G-n);S[0].push(a);S[1].push(b);if(e>-.4)Q.push([a,b])}const R_=[],p_=[];for(let n=-3;n<=2;n++){const f=face(geo(n,-1,F,G),{b:rna(SEQ[n+30]),k:'r',lk:n>-3});R_.push(f);p_.push([S[1][n+11],f])}strands([...S,R_],[...Q,...p_],k,0);hud()}
  else if(i==1){petit(X,Y,z);const q=[...ligne(-2.05,-1.05,0,'r'),...ligne(-1.05,-.15,0,'i'),...ligne(-.15,2.15,0,'r').map(p=>[...p,p[0]>.62?0:1])];ruban(q,.40,k);D.pic('coiffe',-2.28,.0,1.30,k);big('G',-2.36,.0,.42,k,{w:800});for(let j=0;j<4;j++){D.pic('Au',.82+j*.375,.40,.8*.66,k);big('A',.82+j*.375,.40,.30,k)}hud()}
  else{const Z=.385*z;petit(X,Y-2.75*Z,Z);ribosome(0,0,{gr:[0,k],pe:[0,k],ombre:0});strands([brin(-8,8,n=>MSG(n+AUG+4))],[],k,0);for(const c of[1,2])arnt((c-1)*3*DX,1.9,anti(c),null,k,{lettres:0});['His','Val','Met'].forEach((a,j,A)=>{const p=[[1.86,4.95],[.92,5.25],[-.05,5.30]];if(j)attache(p[j-1],p[j],k);if(j==2)p.forEach((e,m)=>D.pic('aa_'+A[m],...e,1.15,k))});hud()}})}

/* two languages: from bases to bases, from bases to amino acids */
function langues(t){const v=vert,g=D.g;[[-1,'Transcrire','même langue : des bases',.02,'#ffc9ad'],[1,'Traduire','autre langue : des acides aminés',.48,'#ffd970']].forEach(([s,n,d,f,c],i)=>{const k=seg(t,at(0,5,f),at(0,5,f+.10)),w=v?10.2:9.6,h=v?5.4:7.0,x=v?0:s*5.0,y=v?-s*2.9:0;card(x,y,w,h,k);if(k<.01)return;g.globalAlpha=k;g.fillStyle=c;D.rr(D.X(x-w/2+.3),D.Y(y+h/2-.3),(w-.6)*U,(v?1.05:1.25)*U,.3*U);g.fill();g.globalAlpha=1;big(n,x,y+h/2-(v?.83:.93),v?.62:.72,k,{w:800});
  const q=seg(t,at(0,5,f+.16),at(0,5,f+.30)),e=v?1.02:1.25,ya=y+(v?.62:1.10),yb=y-(v?1.25:1.55),xa=x-(v?.2:.3);
  const lab=(s,Y,c)=>big(s,x-w/2+(v?.45:.55),Y,v?.42:.48,k,{al:'left',w:750,c});
  if(i==0){const f=v?.60:.80,r=v?.88:1.08,ym=y+(v?.55:.87),yr=yb-(v?.03:.07),p=f*.63,bas=ym-2*p-.10;lab('ADN',ym,'#2a3f9d');mot('ATG',xa+1.0,ym+p,f,k);mot('TAC',xa+1.0,ym-p,f,k);D.arrow(xa+1.0,bas,xa+1.0,L(bas-.01,yr+r*.62+.08,q),q,INK,.11);lab('ARNm',yr,ROSE);mot('AUG',xa+1.0,yr,r,q)}
  else{lab('ARNm',ya,ROSE);mot('AUG',xa+1.0,ya,e,k);D.arrow(xa+1.0,ya-e*.75,xa+1.0,L(ya-e*.76,yb+.72,q),q,INK,.11);lab('protéine',yb,BRUN);bille('Met',xa+1.0,yb,(v?.58:.70)*pop(q),q)}
  big(d,x,y-h/2+(v?.45:.62),v?.38:.44,seg(t,at(0,5,f+.24),at(0,5,f+.34)),{w:650})})}

/* ---- DNA and RNA compared: number of strands, then the bases ---- */
function comparer(t){const v=vert,A=(i,f)=>at('arn',i,f),k=seg(t,A(1,-.06),A(1,.12)),z=v?.62:.86,yd=v?L(2.6,4.1,k):L(1.85,2.55,k),ya=v?L(-2.4,-1.5,k):L(-2.25,-1.45,k);
 // DNA: longer than the picture. RNA: one short strand
 camera(0,-yd/z,z/(v?ZV:1));{const N=Math.ceil(D.W/U/z/DX/2)+2,[S,Q]=helice(-N,N,{turn:t*.45,mid:0});strands(S,Q,seg(t,SC.arn.t0+.1,A(0,.10)))}
 const a=seg(t,A(0,.48),A(0,.60)),n=v?6:8;petit(0,ya-.35*z,z*(.9+.1*pop(a)));strands([brin(-n,n,i=>MSG(i+AUG+4))],[],a);hud();
 const xl=-(D.W/U)/2+(v?.35:.6),f0=1-k;D.pill('ADN',v?xl+.75:xl+.9,yd+(v?1.35:1.55),{al:seg(t,A(0,.18),A(0,.26))*f0,size:v?.50:.58,w:800,bg:'#3550c8',fg:'#fff'});D.pill('ARN',v?xl+.75:xl+.9,ya+(v?1.2:1.0),{al:a*f0,size:v?.50:.58,w:800,bg:ROSE,fg:'#fff'});
 D.pill('deux brins, très long',v?.9:0,yd-(v?1.35:1.55),{al:seg(t,A(0,.30),A(0,.38))*f0,size:v?.42:.48,w:700});D.pill('un seul brin, court',v?.9:0,ya-(v?1.1:1.25),{al:seg(t,A(0,.62),A(0,.72))*f0,size:v?.42:.48,w:700});
 // the four bases of each
 const e=v?1.12:1.18,pas=v?1.75:2.25,pu=.04*Math.sin(t*4.2);[['ACGT',yd-(v?2.05:2.05),A(1,.06),'thymine'],['ACGU',ya-(v?1.85:1.66),A(1,.06),'uracile']].forEach(([s,y,q,nom],r)=>{[...s].forEach((b,i)=>{const o=seg(t,(r&&i==3?A(1,.81):q)+i*.12,(r&&i==3?A(1,.81):q)+i*.12+.35),x=(i-1.5)*pas-(v?.6:.8);if(r&&i==3&&o<1){D.place(x,y,.5,k*(1-o)*.6,t)}tuile(b,x,y,e*(o<=0?1:pop(o)),o);
   if(i==3){D.ring(x,y,e*(v?.86:.81)+pu,seg(t,A(1,.62),A(1,.70))*(r?o:1),GOLD,.12);big(nom,x+e*.86+.35,y,v?.40:.48,r?o:seg(t,A(1,.62),A(1,.72)),{al:'left',w:700})}})});
 if(!v){big('Bases de l’ADN',-5.25,yd-2.05,.50,k,{al:'right',w:650,c:'#2a3f9d'});big('Bases de l’ARN',-5.25,ya-1.66,.50,k,{al:'right',w:650,c:ROSE})}}

/* ---- one nucleotide in close-up ----
   The sugar has the size r (centre to corner). COIN: carbons 1′ to 5′. Going round: 1′ (carries the base), 2′, 3′ (carries the OH), 4′, then the oxygen of the ring. Carbon 5′ is outside the ring, next to the phosphate */
const COIN=[[0,1],[.951,.309],[.588,-.809],[-.588,-.809],[-1.47,-.867]],OXY=[-.951,.309],PHO=[-2.44,-.93],HYD=[1.52,-.93],DEUX=[1.86,.62],PAS=4.3,HB_=.96,ZB=1.68;
/* o: n: how visible are the numbers; k5, k3: the carbon has become the sign 5′ or 3′; a: size of the carbons; su: sugar picture; deux: 'H' or 'OH' on carbon 2′, d2: how visible; oh: the OH on carbon 3′; lie: 1 when the next nucleotide is attached to it */
function nucleo(x,y,r,b,al,o){if(al<.01)return;const q=([a,b])=>[x+a*r,y+b*r],z=ZB*r,l=LEN[b]*z,yb=y+HB_*r+l/2,[c1,c2,c3,c4,c5]=COIN.map(q),p=q(PHO),lie=o.lie||0,h=q([L(HYD[0],1.2,lie),L(HYD[1],-.87,lie)]),d=q(DEUX),w=.19*r,d2=o.d2??1;
 D.bond(p,c5,1,al,w);D.bond(c5,c4,1,al,w);D.bond(c3,h,1,al*(o.oh??1),w);if(o.deux)D.bond(c2,d,1,al*d2,w);
 D.pic('ombre',x+.08*r,y-.20*r,2.75*r,al*.22);D.pic(b+'u',x,yb,.8*z,al);big(b,x,yb,.37*z,al,{w:750});D.pic(o.su||'So',x,y,2.326*r,al);
 D.shade(...p,.44*r,al);D.ball('P',...p,.44*r,al,'P',{ts:1.1});const rc=.27*r,a=o.a??1;D.ball('O',...q(OXY),.20*r*a,al*Math.min(1,a*4),'O',{ts:1.2,tc:'#fff'});
 [c1,c2,c3,c4,c5].forEach((e,i)=>{const bg=i==4?o.k5||0:i==2?o.k3||0:0,f=i==4||i==2||i==1&&o.gros?1:a;D.ball('C',...e,rc*f*(i==1&&o.gros?1+.25*o.gros:1),al*Math.min(1,f*4)*(bg>=1?0:1),(i+1)+'′',{ta:o.n??1,ts:1.08});if(bg>0)bout(i+1,...e,al*bg,.86*r)});
 const O=(e,s,al,txt)=>{D.shade(...e,s,al);D.ball('O',...e,s,al,txt,{ts:txt=='O'?1.2:.92,tc:'#fff'})};if((o.oh??1)>0)O(h,L(.42,.20,lie)*r,al*(o.oh??1),lie>.5?'O':'OH');
 if(o.deux){const s=(o.deux=='H'?.27:.42)*r*pop(d2);if(o.deux=='H'){D.shade(...d,s,al*d2);D.ball('H',...d,s,al*d2,'H',{ts:1.15})}else O(d,s,al*d2,'OH')}}
/* the two sugars side by side, and the two names */
function sucres(t){const v=vert,A=(i,f)=>at('arn',i,f),r=v?.98:1.52,pu=.03*Math.sin(t*4.2),two=seg(t,A(2,.24),A(2,.32)),y=v?[3.05,-2.55]:[.16,.16],x=v?[.20,.20]:[-4.55,5.35],gr=seg(t,A(2,.26),A(2,.36));
 [['H','So','ADN',A(2,.76),'#3550c8'],['OH','Sr','ARN',A(2,.44),ROSE]].forEach(([d,su,n,q,c],i)=>{const e=seg(t,q,q+.4);nucleo(x[i],y[i],r,'A',1,{su,deux:d,d2:e,a:1-.35*gr,gros:gr,n:1});const p=[x[i]+DEUX[0]*r,y[i]+DEUX[1]*r],c2=[x[i]+COIN[1][0]*r,y[i]+COIN[1][1]*r];
  D.ring(...c2,(.44+pu)*r,two*(1-seg(t,q,q+.3)),GOLD);D.ring(...p,(d=='H'?.42:.56)*r+pu*r,show(t,q+.1,A(4,-.1)),GOLD,.11);
  D.pill(n,x[i]-(v?4.1:3.6),y[i]+(v?1.7:2.55),{size:v?.52:.62,w:800,bg:c,fg:'#fff'});D.pill(d=='H'?'un H':'un groupe OH',p[0]+(v?.85:.35),p[1]+(v?1.05:1.15),{al:e*(1-seg(t,A(3,.0),A(3,.1))),size:v?.40:.48,w:700});
  if(d=='H')D.pill(v?'un oxygène|en moins':'un oxygène en moins',p[0]+(v?1.15:1.30),p[1]+(v?1.25:-1.02),{al:show(t,A(3,.12),A(4,-.1)),size:v?.38:.46,w:700,bg:RED,fg:'#fff'})});
 const k=seg(t,A(3,.40),A(3,.52)),m=seg(t,A(3,.62),A(3,.74)),yt=v?[1.10,-4.55]:[-2.70,-2.70],s=v?.42:.50;
 const B1='#2a3f9d';colore(_([['A',B1,800],['cide ',null,500],['désoxy',RED,800],['ribo',null,500],['N',B1,800],['ucléique',null,500]],[['D',B1,800],['eoxy',RED,800],['ribo',null,500],['N',B1,800],['ucleic ',null,500],['A',B1,800],['cid',null,500]]),x[0]-(v?.35:.5),yt[0],s,k);colore(_([['A',ROSE,800],['cide ',null,500],['R',ROSE,800],['ibo',null,500],['N',ROSE,800],['ucléique',null,500]],[['R',ROSE,800],['ibo',null,500],['N',ROSE,800],['ucleic ',null,500],['A',ROSE,800],['cid',null,500]]),x[1]-(v?.35:.5),yt[1],s,k);
 D.pill('« désoxy » = sans un oxygène',v?.0:x[0]-.5,yt[0]-(v?.70:.82),{al:m,size:v?.42:.50,w:750,bg:GOLD})}
/* the two ends of a strand */
function bouts(t){const v=vert,A=f=>at('arn',4,f),al=1,N=v?2:3,r=v?.92:1.18,xa=v?-1.58:-4.55,y=v?.35:.15,xe=xa+PAS*r*(N-1),yB=y-.93*r,pu=.03*Math.sin(t*4.2),zB=v?1.2:1.5,rb=.33*zB*Math.max(1,(v?15:13)/(.36*U)),g=v?.22:.34;
 for(let i=0;i<N;i++)nucleo(xa+PAS*r*i,y,r,'AUG'[i],1,{su:'Sr',deux:'OH',a:0,k5:1,k3:1,lie:i<N-1?1:0});
 const a=seg(t,A(.10),A(.20)),b=seg(t,A(.56),A(.66)),x5=xa+(PHO[0]-.44)*r-g-rb,x3=xe+(HYD[0]+.42)*r+g+rb;bout(5,x5,yB,a,zB*pop(a));bout(3,x3,yB,b,zB*pop(b));
 D.ring(xa+PHO[0]*r,yB,.58*r+pu,seg(t,A(.32),A(.40)),GOLD);D.ring(xe+HYD[0]*r,yB,.56*r+pu,seg(t,A(.80),A(.88)),GOLD);
 D.pill('bout 5′|un phosphate',(x5+xa+PHO[0]*r)/2+(v?.35:0),yB-(v?1.75:1.65),{al:seg(t,A(.30),A(.40)),size:.50,w:700,bg:GOLD});D.pill('bout 3′|un OH libre',v?(x3+xe+HYD[0]*r)/2-.2:xe+HYD[0]*r+.30,yB-(v?1.75:1.65),{al:seg(t,A(.76),A(.86)),size:.50,w:700,bg:GOLD});
 big('Un petit morceau d’ARN',0,v?4.6:3.45,v?.46:.52,seg(t,SC.arn.beats[4].t0+.2,A(.05)),{w:700})}

/* ---- steps 1 to 3: transcription. et: last nucleotide of the RNA at time t. The polymerase moves with it ---- */
const FINE=N2+5,XS=2.2,KH=6.6,DR=7.15,GA=-7.45;                                       // end of the copy; place of the active site, to the right of the middle of the polymerase; how many nucleotides stay paired
const et=t=>keys(t,-1.5,[[...T.n0,0,1],[...T.n1,1,1],[...T.n2,2,1],[...T.n3,3,1],[...T.file,22,1],[...T.loin,FINE,1]]);
const site=t=>Math.max(0,et(t)),ouvert=t=>seg(t,...T.ouvre)*(1-seg(t,...T.ferme));
/* smooth curve through some points, then the place at a distance s from its start: [x, y, direction x, direction y] */
function courbe(pts,n=20){const p=[[2*pts[0][0]-pts[1][0],2*pts[0][1]-pts[1][1]],...pts],l=pts.length;p.push([2*pts[l-1][0]-pts[l-2][0],2*pts[l-1][1]-pts[l-2][1]]);const q=[],s=[0];for(let i=1;i<p.length-2;i++)for(let j=0;j<n;j++){const u=j/n,f=k=>.5*(2*p[i][k]+(p[i+1][k]-p[i-1][k])*u+(2*p[i-1][k]-5*p[i][k]+4*p[i+1][k]-p[i+2][k])*u*u+(3*p[i][k]-p[i-1][k]-3*p[i+1][k]+p[i+2][k])*u**3);q.push([f(0),f(1)])}q.push(pts[l-1]);
 for(let i=1;i<q.length;i++)s.push(s[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));const f=d=>{let a=0,b=s.length-1;d=cl(d,0,s[b]-1e-6);while(b-a>1){const m=(a+b)>>1;s[m]<=d?a=m:b=m}const u=(d-s[a])/(s[b]-s[a]),h=s[b]-s[a];return[L(q[a][0],q[b][0],u),L(q[a][1],q[b][1],u),(q[b][0]-q[a][0])/h,(q[b][1]-q[a][1])/h]};f.long=s[s.length-1];return f}
/* the way out of the polymerase, for the RNA (origin: middle of the polymerase) */
const SORTIE=(()=>{const n=XS/DX-KH;return courbe([[n*DX,R-lift(n,DR,GA)],[-2.26,-.08],[-2.42,.70],[-2.44,1.65],[-2.48,2.60],[-2.68,3.42],[-3.25,3.98],[-4.1,4.10],[-5.2,3.86],[-6.6,3.46],[-8.2,3.16],[-10,3.02],...[...Array(24)].map((_,i)=>[-12-2*i,2.98])])})();
function cam1(t){const s=SC,k=(v,i)=>keys(t,v,[[at(1,0,1.02),at(1,1,.24),[-3.6,.62,.80][i]],[s[2].t0+.3,at(2,0,.34),[-2.5,-.10,1.15][i]],[...(i?[T.file[0]-.2,T.file[0]+1.5]:T.file),[17.6,.62,.80][i],i?0:1],[...T.loin,[62.2,.62,.80][i],1],[at(3,1,.10),at(3,1,.60),[62.2,.75,.80][i]]]);return[k(-9.5,0),k(.15,1)+(vert?-.6:0),k(.92,2)]}
function transcrire(t){const g=D.g,o=ouvert(t),e=et(t),s=site(t),m=s-XS/DX,F=m+DR*o,G=m+GA*o;world(...cam1(t));plat=seg(o,0,.25);
 const a0=Math.floor(-V.ox/V.u/DX)-1,a1=Math.ceil((D.W-V.ox)/V.u/DX)+1,A={},B={},LA=[],LB=[],pairs=[];
 for(let n=a0;n<=a1;n++){const h=((n%3)+3)%3==0?1:0;A[n]={...geo(n,1,F,G),b:SEQ[n],k:'o',lk:n>a0,ch:h};B[n]={...geo(n,-1,F,G),b:COMP[SEQ[n]],k:'o',lk:n>a0,ch:-h};LA.push(A[n]);LB.push(B[n]);const d=Math.max(n-F,G-n);if(d>-.4)pairs.push([A[n],B[n],seg(d,-.4,.5)])}
 // parts of the gene: a coloured band behind the helix
 const bande=(a,b,c,al)=>{if(al<.01)return;g.globalAlpha=al;g.fillStyle=c;D.rr(D.X((a-.5)*DX),D.Y(1.38),(b-a+1)*DX*D.u,2.76*D.u,.45*D.u);g.fill();g.globalAlpha=1};
 bande(...PROMO,GOLD,.72*seg(t,at(1,0,.72),at(1,0,.84))*(1-.55*seg(t,at(1,2,-.1),at(1,2,.2))));bande(...TERMI,'#ff9d92',.85*seg(t,at(3,0,.56),at(3,0,.68)));
 // the polymerase
 const en=1-seg(t,...T.entre),pa=seg(t,...T.part);if(t>T.entre[0]&&pa<1){const x=m*DX+2.6*en+3.6*pa,y=8*en+7.5*pa;D.pic('ombre',x+.3,y-.5,12,.24*(1-pa));D.pic('arnpol',x,y+.03*Math.sin(t*2.1),9.8,1-seg(pa,.6,1),0)}
 // the template strand shines
 {const al=show(t,at(2,0,.66),at(2,3,.10));if(al>0){g.globalAlpha=al*.9;g.strokeStyle=GOLD;g.lineWidth=.62*D.u;g.lineCap=g.lineJoin='round';g.beginPath();let f=1;for(let n=G+.4;n<=F-.4;n+=.4){const q=geo(n,-1,F,G);g[f?'moveTo':'lineTo'](D.X(q.x),D.Y(q.y));f=0}g.stroke();g.globalAlpha=1}}
 strands([LA,LB],pairs,1,1);
 // the RNA
 const it=[],pr=[],la=seg(t,...T.lache),M=m*DX;if(e>-1)for(let i=0;i<=Math.ceil(e);i++){const k=cl(e-(i-1));if(k<=0)break;const d=e-i,x0=i<a0-12||i>a1+2;if(x0)continue;const q=ez(k);let f;
  if(d<=KH){f=face({...geo(i,-1,F,G)});f.k='r';if(k<1){f.x+=1.5*(1-q);f.y+=1.25*(1-q);f.ec=1+.45*(1-q)}else if(la<=0)pr.push([B[i]||{...geo(i,-1,F,G),b:COMP[SEQ[i]]},f])}
  else{const[x,y,dx,dy]=SORTIE((d-KH)*DX),z=d-KH;f={x:M+x,y,nx:-dy,ny:dx,c:1-.80*seg(z,.2,1.8)*(1-seg(z,6.4,8.6)),z:0}}
  if(la>0){const u=ez(cl(la*1.3-.3*cl(d/14)));f.x=L(f.x,(i-e)*DX+M-1.6-2.0*u,u);f.y=L(f.y,3.45+.10*Math.sin(i*.55+t*1.5),u);const nx=L(f.nx,0,u),ny=L(f.ny,-1,u),l=Math.hypot(nx,ny);f.nx=nx/l;f.ny=ny/l;f.c=L(f.c,1,u)}
  Object.assign(f,{b:rna(SEQ[i]),k:'r',lk:i>0&&k>=1&&it.length>0,ch:i%3==1&&Math.abs(f.ny)>.93?1:0,al:Math.min(1,k*3)});f.i=i;it.push(f)}
 const fini=1-seg(t,at(3,1,.62),at(3,1,.78));if(it.length)strands([it],pr,fini);hud();
 plat=1;signes1(t,{A,B,F,G,m,s,e,it,geoB:n=>geo(n,-1,F,G),geoA:n=>geo(n,1,F,G),fini})}

/* labels of steps 1 to 3 (hud units) */
function signes1(t,M){const v=vert,b=bords(),z=V.u/U,on=(s,b,f0,f1,d=.35)=>show(t,at(s,b,f0),at(s,b,f1),d),cx=(x,m=1.4)=>cl(x,b.l+m,b.r-m),p=(n,y)=>P(n*DX,y),pu=.5+.5*Math.sin(t*4.2);
 // step 1: where the gene starts
 {const q=p(-10,1.38),al=show(t,at(1,0,.80),at(1,2,.02));D.pill('promoteur',cx(q[0],2.2),q[1]+.62,{al:al*(seul?1:1-seg(t,at(1,1,-.1),at(1,1,.1))),size:v?.50:.58,w:750,bg:GOLD});
  const g0=p(-.2,0),al2=show(t,at(1,0,.16),at(1,1,.10));D.arrow(g0[0],g0[1]-1.75*z-.1,Math.min(g0[0]+(v?3.2:4.6),b.r-.4),g0[1]-1.75*z-.1,al2,INK,.13);D.pill('début du gène',cx(g0[0]+(v?1.5:2.0),2.3),g0[1]-1.75*z-.72,{al:al2,size:v?.42:.48,w:700});
  const a=p(TATA[0]-.5,0),c=p(TATA[1]+.5,0),al3=show(t,at(1,0,.98),at(1,1,.14));accolade(a[0],c[0],a[1]-1.62*z,.18,al3);D.pill('boîte TATA',cx((a[0]+c[0])/2,1.7),a[1]-1.62*z-.52,{al:al3,size:v?.40:.46,w:650})}
 {const q=p(M.s,0),al=show(t,T.n0[1]-.1,SC[2].t0+.5),g=M.geoB(0),h=P(g.x,g.y+2*R);D.land(h[0],h[1]-.2,(t-T.n0[1])/.8,GOLD,1.1);D.pill('premier nucléotide,|sans amorce',h[0]-(v?2.15:2.75),h[1]+(v?.35:.22),{al,size:v?.36:.44,w:700,bg:ROSEP})}
 // step 2: the template, then the pairs
 {const al=show(t,at(2,0,.80),at(2,2,.02)),g=M.geoB(M.F-3.2),h=P(g.x,g.y);const X=v?h[0]-2.4:h[0]+1.2,Y=h[1]-(v?1.0:.95);D.pill('brin matrice',cx(X,1.9),Y,{al,size:v?.48:.54,w:750,bg:GOLD})}
 const cad=(i,al,c)=>{const g=M.geoB(i),h=P(g.x+g.nx*R,g.y+g.ny*R);cadre(h[0],h[1],.64*z,(2*R+.46)*z,al,c);return h};
 for(const[i,s,f,z1]of[[0,'A avec T',.70,.98],[1,'C avec G',.86,1.22]]){const al=show(t,at(2,1,f),at(2,1,z1),.22),h=cad(i,al);D.pill(s,h[0]-(i?2.4:1.8)*(v?.85:1),h[1]+.25,{al,size:v?.46:.54,w:750})}
 {const al=on(2,2,.16,.60,.3),h=P(-2.0,-.3),r=v?.9:1.1;tuile('T',h[0],h[1],r,al);croix(h[0],h[1],r*.55,seg(t,at(2,2,.30),at(2,2,.38))*al);const u=show(t,at(2,2,.72),at(2,3,.06),.3);cad(3,u,'#ff94c9');D.pill('U en face de A',h[0]+.1,h[1]+.1,{al:u,size:v?.46:.54,w:750,bg:ROSE,fg:'#fff'})}
 // the copy moves on
 if(M.e>3){const g=M.geoB(M.e),h=P(g.x+g.nx*2*R+1.0,g.y+g.ny*2*R+.22),al=show(t,at(2,3,.02),at(2,4,-.02));bout(3,h[0],h[1],al);D.ring(h[0],h[1],.52+.06*pu,on(2,3,.10,.50),GOLD);
  const x=P(M.m*DX,0)[0];D.arrow(x+(v?-1:-.8),P(0,-3.95)[1]-(v?.45:-.25),x+(v?1:1.4),P(0,-3.95)[1]-(v?.45:-.25),on(2,3,.06,.52),INK,.15);
  const q=P(M.m*DX-4.9,1.0);D.pill('l’ARN se détache',v?cx(q[0]+.6,2.2):q[0]-1.9,v?P(0,4.6)[1]+.5:P(0,2.1)[1],{al:on(2,3,.50,.90),size:v?.42:.48,w:700,bg:ROSEP});
  const r=P(G_(M)*DX,-1);D.pill('l’hélice se referme',cx(r[0]-(v?.3:2.3),2.4),r[1]-(v?.95:.85),{al:show(t,at(2,3,.74),at(2,4,-.02)),size:v?.42:.48,w:700,bg:BLEUP})}
 // step 3
 {const q=p((TERMI[0]+TERMI[1])/2,1.38),al=show(t,at(3,0,.80),at(3,1,.16));D.pill('terminateur',cx(q[0]+(v?0:1.9),2.2),q[1]+(v?2.75:.62),{al,size:v?.50:.58,w:750,bg:'#ffb3aa'});D.ring(...p(M.s+1,0),.6+(t-T.arret)*1.4,show(t,T.arret,T.arret+.7,.3),RED,.12)}
 {const y=P(0,0)[1];D.pill('ADN intact',v?0:.2,y-1.35*z-.62,{al:show(t,at(3,1,.42),at(3,2,-.05)),size:v?.46:.54,w:750,bg:BLEUP});const h=P(0,3.45)[1];D.pill('ARN',cx(P(M.it.length?M.it[M.it.length-1].x:0,0)[0]+.9,.8),h+.1,{al:on(3,1,.30,.62),size:.46,w:750,bg:ROSE,fg:'#fff'});
  const al=seg(t,at(3,1,.62),at(3,1,.72));if(al>0){const X=v?0:-.4,W=v?8.2:10.5;for(let i=0;i<3;i++){const k=seg(t,at(3,1,.62+i*.12),at(3,1,.72+i*.12));if(k>0)ruban(ligne(X-W/2,X+W/2,h-.02-i*.62+.5*(1-k),'r',x=>.05*Math.sin(x*1.4+i+t)),.17,k,{s0:i*.6})}D.pill('des milliers de copies',X,h+(v?.95:.86),{al:seg(t,at(3,1,.86),at(3,1,.96)),size:v?.46:.54,w:750,bg:ROSE,fg:'#fff'})}}}
const G_=M=>M.G;

/* step 2, last sentence: the three strands under each other */
function fiche(t){const al=show(t,...T.fiche,.4);if(al<.01)return;const g=D.g,v=vert,b=bords(),X=(b.l+b.r)/2,W=v?10.7:16.0,H=v?7.4:7.3,Y=v?.4:0,A=f=>at(2,4,f);g.globalAlpha=al*.75;g.fillStyle=ground(t);g.fillRect(0,0,v?D.W:D.X(b.r),v?D.Y(b.b):D.H);g.globalAlpha=1;card(X,Y,W,H,al);
 const n=v?8:9,e=v?.94:1.0,pas=v?1.02:1.07,x0=X-W/2+(v?1.7:5.75),S=[...DEBUT].slice(0,n),c1=al*seg(t,A(.44),A(.54)),pu=.04*Math.sin(t*4.2);
 [['brin codant',S,2.35,'#2a3f9d',5,3,A(.34)],['brin matrice',S.map(b=>COMP[b]),.35,'#2a3f9d',3,5,0],['ARN',S.map(rna),-1.65,ROSE,5,3,0]].forEach(([nom,s,y,c,a,z],r)=>{y=Y+(v?y*1.02:y)+(v?-.15:-.05);
  if(r!==1){g.globalAlpha=c1*(r?1:1);g.fillStyle='#fff2cc';D.rr(D.X(x0-pas*.62),D.Y(y+e*.78),(n+.24)*pas*U,e*1.56*U,.22*U);g.fill();g.globalAlpha=1}
  if(v)big(nom,X-W/2+.35,y+e*.6+.38,.40,al,{al:'left',w:750,c});else big(nom,X-W/2+.34,y,.44,al,{al:'left',w:750,c});
  bout(a,x0-pas*.62-(v?.36:.50),y,al,v?.9:1.05);bout(z,x0+(n-.38)*pas+(v?.36:.50),y,al,v?.9:1.05);s.forEach((q,i)=>{const h=q=='T'&&r==0||q=='U';tuile(q,x0+i*pas,y,e*(h?1+.07*bump(t,A(.80),A(1.0)):1),al*(r==1?.55:1));if(h)D.ring(x0+i*pas,y,e*.74+pu,al*seg(t,A(.78),A(.88)),GOLD,.09)})});
 D.pill('même séquence, avec U à la place de T',X,Y-H/2+(v?.55:.72),{al:al*seg(t,A(.86),A(.96)),size:v?.42:.52,min:13,w:750,bg:GOLD})}

/* ---- steps 3 to 5: the whole RNA, seen from farther away. Exons, introns, tail: their lengths ---- */
const EX=[2.2,2.9,2.3],IN=[1.7,2.5],AQ=2.75,LR=.42,COEUR=EX[0]+EX[1]+EX[2],DEB=[0,EX[0],EX[0]+IN[0],EX[0]+IN[0]+EX[1],EX[0]+IN[0]+EX[1]+IN[1]];  // DEB: where each piece starts, exon, intron, exon...
const tep=[0,.16,.40,.46,.60,.66,.78,.96,1.0,1.12,1.17,1.31].map(f=>at(5,1,f));   // splicing: comes, loop 1 (2 to 3), joins (4), goes to the second intron (5, 6), loop 2, joins, leaves
/* an intron of length l whose ends are at the distance c: part of a circle */
function omega(c,l){const q=c/l;if(q>=.998)return null;let a=.01,b=2*Math.PI-.02;for(let i=0;i<28;i++){const m=(a+b)/2;Math.sin(m/2)/(m/2)>q?a=m:b=m}const th=(a+b)/2,r=l/th,n=Math.round(l/PASR),p=[];for(let i=0;i<=n;i++){const f=(i/n-.5)*th;p.push([r*Math.sin(f),r*Math.cos(f)-r*Math.cos(th/2)])}return p}
/* the RNA with its loops: k = how closed each loop is, h = how joined the exons are */
function premess(t){const kk=[seg(t,tep[1],tep[2]),seg(t,tep[6],tep[7])],hh=[seg(t,tep[3],tep[4]),seg(t,tep[8],tep[9])],c=IN.map((l,i)=>L(l,.30,kk[i])*(1-hh[i])),W=COEUR+c[0]+c[1],x0=-W/2,X=[x0],E=[],B=[];let x=x0;const pts=[],cut=[kk[0]>=1&&t>tep[2],kk[1]>=1&&t>tep[7]];
 for(let i=0;i<3;i++){E.push([x,x+EX[i]]);pts.push([...ligne(x,x+EX[i],0,'r')]);x+=EX[i];if(i<2){const o=omega(Math.max(.02,L(IN[i],.30,kk[i])),IN[i]),m=x+c[i]/2;B.push({m,x0:x,x1:x+c[i],pts:o?o.map(([a,b])=>[m+a,b,'i']):ligne(x,x+c[i],0,'i'),cut:cut[i],t:i?tep[7]:tep[2]});x+=c[i]}}
 return{E,B,pts,x0,x1:x,W}}
/* camera on the ribbon: centre x, y, zoom */
function cam2(t,M){const v=vert,k=(q,i)=>{let r=q;const z0=v?.69:1;for(const[a,b,w]of[[SC[4].t0+.15,at(4,0,.16),[M.x0+(v?1.9:2.3),.10,v?1.18:1.75]],[SC[4].beats[1].t0-.1,at(4,1,.18),[M.x1+(v?.5:-.3),.10,v?1.18:1.75]],[SC[4].beats[2].t0-.1,at(4,2,.12),[.95,v?.1:-.05,v?.60:.80]],[SC[5].t0+.2,at(5,0,.1),[.95,.1,z0]],[tep[0]-.4,tep[1],[M.B[0].m,.35,v?1.05:1.42]],[tep[4]+.1,tep[6]-.1,[M.B[1].m,.35,v?1.05:1.42]],[tep[10],SC[5].beats[2].t0+.7,[.95,v?-1.6:-1.75,v?.80:1.0]]])if(t>a)r=L(r,w[i],seg(t,a,b));return r};return[k(.0,0),k(0,1),k(v?.86:1.18,2)]}
function preparer(t){const g=D.g,v=vert,M=premess(t),c=cam2(t,M),on=(s,b,f0,f1,d=.35)=>show(t,at(s,b,f0),at(s,b,f1),d),w0=()=>camera(c[0],c[1],c[2]/(v?ZV:1)),p=(x,y)=>[(x-c[0])*c[2],(y-c[1])*c[2]],b=bords(),cx=(x,m=1.4)=>cl(x,b.l+m,b.r-m),pu=.5+.5*Math.sin(t*4.2),z=c[2];
 const co=seg(t,T.coiffe-.65,T.coiffe),gris=seg(t,T.nomme-.1,T.nomme+.5),nA=7,pa=lin(t,...T.polya)*nA;w0();
 // the tail: letters A
 const xa=i=>M.x1+.30+i*.375;if(pa>0){const n=Math.min(nA,pa);const q=ligne(M.x1-.05,M.x1+.10+n*.375,0,'r').map(p=>[...p,0]);ruban(q,LR,1,{dents:0});const s=[];for(let i=0;i<Math.ceil(n);i++){const k=cl(pa-i);s.push({x:xa(i),y:.10+(1-k)*.8,nx:0,ny:1,c:1,z:0,b:'A',k:'r',lk:false,ec:.66,al:Math.min(1,k*2)})}for(const q of s){const e=q.ec,Y=q.y+.10+.92*e/2;D.pic('Au',q.x,Y,.8*e,q.al);big('A',q.x,Y,.30,q.al)}}
 // exons, then introns: attached, or cut and floating away
 if(gris<1)ruban(M.pts.flatMap((e,i)=>[...e,...(i<2?M.B[i].pts:[])]).map(([x,y])=>[x,y,'r']),LR,1);if(gris>0)M.pts.forEach((e,i)=>ruban(e,LR,gris,{s0:DEB[2*i]}));
 M.B.forEach((B,i)=>{const f=B.cut?t-B.t:0,al=1;let q=B.pts;if(B.cut){const u=1-Math.exp(-f*.55),w=seg(t,SC[5].beats[2].t0-.3,SC[5].beats[2].t0+.9),tx=(i?3.4:-3.6)+.95-B.m,dx=u*tx*.9,dy=u*L(v?1.9:1.55,v?1.75:.90,w)+.10*Math.sin(t*1.4+i);q=q.map(([x,y,k])=>[x+dx,y+dy,k])}
  ruban(q,LR,al*gris,{s0:DEB[2*i+1]})});
 // joining flash
 for(const i of[0,1]){const a=i?tep[9]:tep[4],m=M.B[i].m;D.land(m,.1,(t-a+.05)/.9,GOLD,.75)}
 // splicing machine, in front of its shadow but behind the RNA: drawn again under the ribbon
 // cap
 if(co>0){const x=M.x0-.30-1.6*(1-co),y=.02+1.9*(1-co);D.pic('coiffe',x,y,1.42,Math.min(1,co*3),(1-co)*.7);big('G',x-.10,y+.0,.50,Math.min(1,co*3),{w:800});D.land(M.x0-.2,.1,(t-T.coiffe)/.9,GOLD,1.0);
  const q=seg(t,T.coiffe-.9,T.coiffe-.55)*(1-seg(t,T.coiffe+.45,T.coiffe+1.1)),r=seg(t,T.coiffe+.1,T.coiffe+1.1);if(q>0){D.pic('aide1',x-.75-1.5*r,y+.55+1.6*r,2.1,q)}}
 if(pa>0&&t<T.polya[1]+1.3){const r=seg(t,T.polya[1]+.1,T.polya[1]+1.2);D.pic('aide2',xa(Math.min(nA,pa))+.55+1.6*r,.35+1.6*r,2.1,seg(t,T.polya[0],T.polya[0]+.3)*(1-r))}
 hud();
 // step 3, end: what "pre" means
 {const al=show(t,at(3,2,.02),SC[4].t0+.5),k=al*seg(t,at(3,2,.40),at(3,2,.50)),q=seg(t,at(3,2,.76),at(3,2,.86));const y=v?3.0:2.45,s=v?.72:.92;if(k>0){D.g.font=`800 ${s*U}px ${FONT}`;colore(_([['ARN ',null,800],['pré',RED,800],['messager',null,800]],[['pre',RED,800],['-mRNA',null,800]]),0,y,s,k);D.pill('« pré » = avant',0,y-(v?1.15:1.2),{al:k*q,size:v?.48:.54,w:750,bg:GOLD})}
  const Y=v?-2.6:-2.3,m=show(t,at(3,2,.06),SC[4].t0+.5)*seg(t,at(3,2,.06),at(3,2,.16));D.pill('pas encore prêt',v?-2.6:-3.2,Y,{al:m,size:v?.42:.48,w:700});const kk=m*q;D.arrow(v?-.6:-1.0,Y,v?1.0:1.3,Y,kk,INK,.12);D.pill('ARNm prêt',v?2.7:3.3,Y,{al:kk,size:v?.42:.48,w:700,bg:ROSEP})}
 // step 4
 {const e=p(M.x0,0),al=show(t,at(4,0,.10),at(4,1,-.05));bout(5,e[0]-(v?.3:.4)-seg(t,T.coiffe-.3,T.coiffe)*.0,e[1]-.95*z*.62-.55,al,1.3);D.pill('coiffe',cx(e[0]-.55*z,1.2),e[1]+(v?1.6:1.75),{al:show(t,T.coiffe+.1,at(4,1,-.05)),size:v?.52:.62,w:750,bg:GOLD});D.pill('un G modifié',cx(e[0]+(v?2.8:3.6),1.4),e[1]+(v?1.6:1.75),{al:on(4,0,.72,1.15),size:v?.42:.50,w:700});
  const f=p(M.x1,0),al2=show(t,at(4,1,.06),at(4,2,-.05));bout(3,p(M.x1+.10+Math.min(nA,Math.max(0,pa))*.375+.2,0)[0]+.45,f[1]-.62,al2*(t<T.polya[1]+.8?1-seg(t,T.polya[0]-.2,T.polya[0])+seg(t,T.polya[1]+.4,T.polya[1]+.7):1),1.3);
  const n=Math.round(200*cl(pa/nA));D.pill(n<200?n+' A':'environ 200 A',f[0]+(v?1.0:1.6)*1.1,f[1]-(v?1.35:1.45),{al:show(t,T.polya[0]+.2,at(4,2,-.05)),size:v?.44:.52,w:700});D.pill('queue poly-A',cx(f[0]+(v?.6:1.4),1.7),f[1]+(v?1.85:2.2),{al:show(t,at(4,1,.56),at(4,2,-.05)),size:v?.52:.62,w:750,bg:'#a5e3c6'});D.pill('« poly » = plusieurs',cx(f[0]+(v?.6:1.4),2.2),f[1]+(v?2.85:3.25),{al:on(4,1,.80,1.10),size:v?.42:.50,w:700,bg:GOLD})}
 if(t>SC[4].beats[2].t0-.2&&t<SC[5].t0+.6){const al=show(t,at(4,2,.08),SC[5].t0+.45),e=p(M.x0-.35,.1),f=p(M.x1+AQ*.55,.25),k=seg(t,T.bouclier-.3,T.bouclier+.3);
  for(const[q,r]of[[e,1.05*z],[f,1.45*z]]){g.globalAlpha=al*k*.30;g.fillStyle=GOLD;g.beginPath();g.arc(D.X(q[0]),D.Y(q[1]),r*(1+.03*pu)*U,0,7);g.fill();g.globalAlpha=1;D.ring(...q,r*(1+.03*pu),al*k,GOLD,.09)}
  const u=(t-T.bouclier+.2)/2.4,a=cl(u*1.6),d=u<.62?L(4.2,0,ez(a)):L(0,5,ez((u-.62)/.38)),n1=Math.min(1,cl((1.02-u)*6),cl(u*6));if(n1>0){D.pic('nuc',e[0]-1.05*z-1.05*z*.75-d,e[1]+.9*(1-Math.cos(d*.5))*.4,2.0*z*(v?1.15:1),n1,0);g.save();const X=D.X(f[0]+1.45*z+1.0*z*.8+d),Y=D.Y(f[1]);g.translate(X,Y);g.scale(-1,1);g.translate(-X,-Y);D.pic('nuc',f[0]+1.45*z+1.0*z*.8+d,f[1],2.0*z*(v?1.15:1),n1);g.restore();D.land(e[0]-1.05*z,e[1],(u-.60)/.35,RED,.8);D.land(f[0]+1.45*z,f[1],(u-.60)/.35,RED,.8)}
  D.pill(seul?'coiffe':'protégé',e[0]+(v?.6:.2),e[1]+(v?1.35:1.75),{al:al*seg(t,T.bouclier,T.bouclier+.4),size:v?.40:.48,w:700,bg:GOLD});D.pill(seul?'queue poly-A':'protégé',f[0],f[1]+(v?1.65:2.1),{al:al*seg(t,T.bouclier,T.bouclier+.4),size:v?.40:.48,w:700,bg:GOLD});
  const r=seg(t,T.visite-.5,T.visite+.7);if(r>0){const s=(v?.42:.50),X=L(-6,e[0]+(v?1.9:1.5),r),Y=L(-4.6,e[1]-(v?1.25:1.35),r);D.pic('ombre',X,Y-.3,9.4*s,.2*al);D.pic('petite',X,Y-.05*s,9.4*s,al,.0);D.pill('plus tard, le ribosome|commencera ici',cx(X+(v?.6:1.0),v?3.0:3),Y-(v?1.25:1.35),{al:al*seg(t,T.visite+.5,T.visite+.9),size:v?.38:.46,w:700,bg:ACT.ribo.c})}}
 // step 5: names
 {const al=show(t,at(5,0,.40),tep[0]+.1);M.E.forEach((e,i)=>{const a=p(e[0]+.12,0),q=p(e[1]-.12,0),k=al*seg(t,at(5,0,.40)+i*.12,at(5,0,.40)+i*.12+.35);accolade(a[0],q[0],a[1]-.62*z,.16,k,ROSE);D.pill('exon '+(i+1),(a[0]+q[0])/2,a[1]-.62*z-(v?.45:.52),{al:k,size:v?.40:.50,w:750,bg:ROSEP})});
  const al2=show(t,T.nomme,tep[0]+.1);M.B.forEach((B,i)=>{const a=p(B.x0,0),q=p(B.x1,0),k=al2*seg(t,T.nomme+i*.15,T.nomme+i*.15+.35);D.pill('intron '+(i+1),(a[0]+q[0])/2,a[1]+(v?1.15:1.35),{al:k,size:v?.40:.50,w:750,bg:'#dcd8e8'})});
  const al3=on(5,0,.44,.66);D.pill('parties utiles',v?0:.0,p(0,0)[1]-(v?2.1:2.35),{al:al3,size:v?.42:.48,w:650});D.pill('parties à enlever',0,p(0,0)[1]+(v?2.2:2.45),{al:show(t,at(5,0,.86),tep[0]+.1),size:v?.42:.48,w:650})}
 {const j=t<tep[5]?0:1,m=p(M.B[j].m,0);D.pill('coupé',m[0]+(v?2.4:3.0),m[1]+(v?1.9:2.3),{al:show(t,tep[2],tep[3]+.5,.25)+show(t,tep[7],tep[8]+.5,.25),size:v?.44:.50,w:750,bg:RED,fg:'#fff'});D.pill('collé',m[0]+(v?2.4:3.0),m[1]+(v?1.9:2.3),{al:show(t,tep[4]-.1,tep[5]+.4,.25)+show(t,tep[9]-.1,tep[10]+.3,.25),size:v?.44:.50,w:750,bg:GREEN,fg:'#fff'});
  D.pill('épissage',cx(v?-.2:-4.6,1.6),v?-3.4:-3.2,{al:show(t,at(5,1,.82),SC[5].beats[2].t0+.3),size:v?.54:.66,w:800,bg:GOLD});D.pill('épisser : joindre deux bouts',v?-.2:1.15,v?-4.25:-3.2,{al:show(t,at(5,1,1.02),SC[5].beats[2].t0+.3),size:v?.40:.46,w:600})}
 // step 5: how to remember
 {const al=show(t,SC[5].beats[2].t0+.3,SC[5].beats[3].t0+.4),W=v?10.2:14.4,H=v?1.55:1.45,s=v?.46:.62;[[.10,'#ffd9ea',_([['Ex',ROSE,800],['ons : ',null,650],['ex',ROSE,800],['primés dans la protéine',null,550]],[['Ex',ROSE,800],['ons: ',null,650],['ex',ROSE,800],['pressed in the protein',null,550]]),v?-1.6:-1.25],[.56,'#e2deed',_([['In',VIOLET,800],['trons : restent à l’',null,550],['in',VIOLET,800],['térieur du noyau',null,550]],[['In',VIOLET,800],['trons: stay ',null,550],['in',VIOLET,800],['side the nucleus',null,550]]),v?-3.4:-2.95]].forEach(([f,c,q,y])=>{const k=al*seg(t,at(5,2,f),at(5,2,f+.08));if(k<.01)return;g.globalAlpha=k;g.fillStyle='rgba(27,22,51,.12)';D.rr(D.X(-W/2),D.Y(y+H/2)+.08*U,W*U,H*U,.35*U);g.fill();g.fillStyle=c;D.rr(D.X(-W/2),D.Y(y+H/2),W*U,H*U,.35*U);g.fill();g.globalAlpha=1;colore(q,0,y,s,k)})}}
/* the splicing machine is drawn before the RNA */
function complexe(t){if(t<tep[0]-.1||t>tep[11]+.1)return;const v=vert,M=premess(t),c=cam2(t,M),en=1-seg(t,tep[0],tep[1]),so=seg(t,tep[10],tep[11]),k=seg(t,tep[5],tep[6]),x=L(M.B[0].m,M.B[1].m,k),y=-.02+5.5*en+1.1*bump(t,tep[5],tep[6])+5.5*so,s=.70;camera(c[0],c[1],c[2]/(v?ZV:1));D.pic('ombre',x+.2,y-.3,7.0*s*1.15,.22*(1-en)*(1-so));D.pic('splice',x,y,7.0*s,1-Math.max(seg(so,.6,1),seg(en,.8,1)));hud()}

/* step 5, end: through a pore of the nucleus */
const lieu=t=>t<SC[6].t0?seg(t,...T.pore):1;                          // 0: in the nucleus, 1: in the cytoplasm
function pore(t){const g=D.g,v=vert,z=v?.98:1.12,b=bords(),X=v?.3:.6,p=(x,y)=>[X+x*z,y*z],k=seg(t,...T.pore);
 const x0=D.X(X);const gr=g.createLinearGradient(x0-.8*U,0,x0+.8*U,0);gr.addColorStop(0,'#ffe3d6');gr.addColorStop(1,'rgba(255,227,214,0)');g.fillStyle='#ffe3d6';g.fillRect(0,0,Math.max(0,x0-.8*U),D.H);g.fillStyle=gr;g.fillRect(x0-.8*U,0,1.6*U,D.H);
 for(let i=0;i<3;i++){D.pic('mur_h',X,(3.62+i*5.2)*z,3.0*z,i?0:1);D.pic('mur_b',X,-(3.62+i*5.2)*z,3.0*z,i?0:1)}
 // the finished messenger: cap, three exons, tail. It goes out cap first
 const Lg=COEUR+AQ,s0=L(v?4.6:5.2,-(v?5.8:9.4),k),f=x=>.42*Math.sin(x*.95+t*1.1)*(1-Math.exp(-((x/1.7)**2))),q=[];for(let i=0;i<=Lg*.92/PASR;i++){const x=s0+i*PASR;q.push([x,f(x),'r',i*PASR>COEUR*.92?0:1])}
 petit(X,0,z);ruban(q,LR,1);const sl=(f(s0+.1)-f(s0-.1))/.2;D.pic('coiffe',s0-.28,f(s0)-.02,1.42,1,Math.atan(sl));big('G',s0-.38,f(s0),.48,1,{w:800});for(let i=0;i<6;i++){const x=s0+COEUR*.92+.25+i*.375;D.pic('Au',x,f(x)+.10+.30,.8*.66,1);big('A',x,f(x)+.40,.30,1)}hud();
 const n=p(0,0);D.pill('noyau',Math.min(b.r-1.3,v?3.4:6.2),v?-4.0:-3.35,{size:v?.50:.60,w:750,bg:'#d9ceff'});D.pill('cytoplasme',v?-3.2:-5.9,v?-4.0:-3.35,{size:v?.50:.60,w:750,bg:'#ffc9ad'});
 const a=seg(t,at(5,3,.50),at(5,3,.60));D.pill('pore',X+(v?1.8:2.35),v?-2.1:-1.95,{al:a,size:v?.48:.54,w:750,bg:GOLD});D.arrow(X+(v?1.25:1.75),v?-1.75:-1.6,X+.55,-.95*z,a,INK,.10);
 D.pill('ARNm',cl(X+(s0+3.6)*z,b.l+1.2,b.r-1.2),1.55,{al:seg(t,at(5,3,-.04),at(5,3,.08)),size:v?.50:.58,w:750,bg:ROSE,fg:'#fff'})}

/* ---- step 6: codons ---- */
const COD=['#ffd6e9','#fff4d6'];                                       // plates behind the codons, one colour in two
function plaques(c0,c1,al,o={}){const g=D.g;for(let c=c0;c<=c1;c++){const a=al*(o.f?o.f(c):1);if(a<.01)continue;g.globalAlpha=a;g.fillStyle=o.c||COD[((c%2)+2)%2];D.rr(D.X((codon(c)-.47)*DX),D.Y(1.20),2.94*DX*D.u,1.52*D.u,.18*D.u);g.fill()}g.globalAlpha=1}
const RP=n=>n>=-2;
function lire6(t){const g=D.g,v=vert,b=bords(),z=v?1.12:1.14,on=(s,b,f0,f1,d=.35)=>show(t,at(s,b,f0),at(s,b,f1),d),pu=.5+.5*Math.sin(t*4.2),nc=v?5:7,C0=codon(v?2:3)+1;
 const y0=v?.1:-.10;camera(C0*DX,.95+y0,z/(v?ZV:1)*(v?.80:1));const zz=V.u/U;const vis=c=>seg(t,at(6,0,.50+c*.055),at(6,0,.50+c*.055)+.35);
 const f1=seg(t,at(6,1,.50),at(6,1,.62));plaques(0,nc-1+(v?0:0),1,{f:c=>vis(c)*(c==1?1:1-.55*f1)});
 const W=Math.ceil(D.W/U/zz/DX/2)+3;strands([brin(Math.max(0,Math.round(C0-W)),Math.round(C0+W),MSG,{al:n=>1})],[],1);const p=(n,y)=>P(n*DX,y);hud();
 if(C0-W<0)0;
 for(let c=0;c<nc;c++){const k=vis(c),a=p(codon(c)-.36,-.42),q=p(codon(c)+2.36,-.42),m=(a[0]+q[0])/2;accolade(a[0],q[0],a[1],.16,k*(c==1?1:1-.5*f1));big('codon '+(c+1),m,a[1]-.42,v?.32:.40,k*(c==1?1:1-.5*f1),{w:700});
  // the amino acid of each codon
  const e=seg(t,at(6,1,.06+c*.055),at(6,1,.06+c*.055)+.35),fa=c==1?1:1-.72*f1,h=p(0,1.30)[1];if(e>0){const by=h+(v?1.75:1.62)+(c==1?.22*f1:0),r=(v?.46:.60)*(c==1?1+.25*f1:1);D.arrow(m,h+.12,m,by-r-.10,e*fa,c==1?INK:'#8a84a0',.09);bille(AA[c],m,by+(1-e)*.6,r*pop(e),Math.min(1,e*2)*fa)}}
 D.pill('un codon = trois bases',v?0:-.2,p(0,-.42)[1]-(v?1.35:1.45),{al:show(t,at(6,0,.90),at(6,1,.30)),size:v?.48:.56,w:750,bg:GOLD});
 {const m=p(codon(1)+1,0)[0],h=p(0,1.30)[1];cadre(m,h-.60*zz,3*DX*zz+.02,1.66*zz,f1,GOLD);D.pill('GUG = valine (Val)',m+(v?.6:1.0),p(0,-.42)[1]-(v?1.35:1.45),{al:f1*seg(t,at(6,1,.62),at(6,1,.70)),size:v?.50:.60,w:750,bg:GOLD})}}
/* why three: 4, 16 or 64 words for 20 amino acids */
const VINGT=['Ala','Arg','Asn','Asp','Cys','Gln','Glu','Gly','His','Ile','Leu','Lys','Met','Phe','Pro','Ser','Thr','Trp','Tyr','Val'];
function pourquoi3(t){const g=D.g,v=vert,b=bords(),X0=(b.l+b.r)/2,A=f=>at(6,2,f),BB='AUGC',ti=v?Math.min(5.0,b.h-.62):3.45,ha=v?Math.min(4.225,ti-.48):0,hc=v?Math.min(2.95,(ha-b.b-.62)/3):6.0; // phones: the three cards share the free height
 big(v?'20 acides aminés à désigner':'Il faut des mots pour 20 acides aminés',X0,ti,v?.50:.58,seg(t,A(.0),A(.10)),{w:750});
 {const z=1-seg(t,A(.27),A(.33)),n=v?5:10,p=v?2.0:1.58;if(z>0)VINGT.forEach((a,i)=>{const k=seg(t,A(.06)+i*.045,A(.06)+i*.045+.3);bille(a,X0+(i%n-(n-1)/2)*p,(v?2.6:.75)-Math.floor(i/n)*(v?1.9:1.75),(v?.74:.64)*pop(k),Math.min(1,k*2)*z)})}
 [[1,4,'1 base','4 mots',A(.30),2],[2,16,'2 bases','4 × 4 = 16 mots',A(.44),4],[3,64,'3 bases','4 × 4 × 4 = 64 mots',A(.72),8]].forEach(([n,N,tt,f,q,col],i)=>{const k=seg(t,q-.1,q+.35),w=v?10.4:5.1,h=hc,x=v?0:X0+(i-1)*5.45,y=v?ha-hc/2-i*(hc+.22):-.45,bon=n==3;card(x,y,w,h,k);if(k<.01)return;const tx=v?x-w/2+.4:x,al=v?'left':'center';big(tt,tx,y+(v?.80:2.45),v?.50:.56,k,{al,w:800});big(f,tx,y+(v?.10:-1.75),v?.40:.42,k,{al,w:600});
  const e=n==3?.148:.17,gx=n*e+(n==3?.105:.12),gy=v?.30:.44,cx=v?x+w/2-.45-col*gx/2-(n==3?0:.6):x+.06,cy=v?y+(n==3?0:0):y+.45,s=n==1?(v?1.9:2.4):n==2?(v?1.25:1.55):1,rows=N/col,m=seg(t,q,q+(n==3?1.1:.6));
  for(let j=0;j<N;j++){if(j/N>m)break;const c=j%col,r=Math.floor(j/col),px=cx+(c-(col-1)/2)*gx*s*(n==1?1.6:n==2?1.15:1),py=cy+((rows-1)/2-r)*gy*s*(n==3?1:.85);let d=j;for(let l=0;l<n;l++){const bb=BB[d%4];d=Math.floor(d/4);g.globalAlpha=k;g.fillStyle=TEINTE[bb];D.rr(D.X(px+(l-(n-1)/2)*e*s*1.08-e*s/2),D.Y(py+e*s*.8),e*s*U,e*s*1.6*U,.04*U);g.fill()}}g.globalAlpha=1;
  const o=seg(t,bon?A(.92):q+.45,bon?A(1.02):q+.8);D.pill(bon?'assez !':'trop peu',v?tx+(n==1?1.0:1.0):x,v?y-.75:y-2.5,{al:k*o,size:v?.40:.48,w:750,bg:bon?GREEN:'#f7d4d0',fg:bon?'#fff':'#a32318'})})}
/* start and stop signals */
function signaux(t){const g=D.g,v=vert,b=bords(),X=(b.l+b.r)/2,A=f=>at(6,5,f);const Y=v?.1:-2.55,W=v?9.6:14.6,x0=X-W/2,e=.95;
 petit(X,Y,1);ruban(ligne(-W/2,W/2,0,'r').map(p=>[...p,p[0]>W/2-1.9?0:1]),.42,1);D.pic('coiffe',-W/2-.28,.0,1.42,1);big('G',-W/2-.38,.0,.46,1,{w:800});for(let i=0;i<5;i++){const x=W/2-1.75+i*.375;D.pic('Au',x,.40,.8*.66,1);big('A',x,.40,.30,1)}hud();
 [[x0+(v?1.5:2.3),'#a9e5c4',GREEN,.0],[x0+W-(v?3.0:4.6),'#ffbdb5',RED,.42]].forEach(([x,c,d,f],i)=>{const k=seg(t,A(f)-.1,A(f)+.3),w=i?(v?10.4:7.9):(v?10.4:6.3),h=v?3.5:3.7,cx=v?0:i?X+3.95:X-3.75,cy=v?(i?Math.max(-3.1,b.b+1.93):Math.min(3.6,b.h-1.93)):1.12;if(k<.01)return;
  g.globalAlpha=k*.55;g.fillStyle=c;g.beginPath();const s=cy>Y?-1:1;g.moveTo(D.X(x-.95),D.Y(Y-s*.55));g.lineTo(D.X(x+.95),D.Y(Y-s*.55));g.lineTo(D.X(cx+(v?2.4:2.2)),D.Y(cy+s*h/2));g.lineTo(D.X(cx-(v?2.4:2.2)),D.Y(cy+s*h/2));g.closePath();g.fill();g.globalAlpha=1;cadre(x,Y+.26,1.9,1.35,k,d);card(cx,cy,w,h,k,c);big(i?'codons d’arrêt':'codon de départ',cx,cy+h/2-.55,v?.50:.56,k,{w:800});
  if(!i){mot('AUG',cx-(v?1.3:1.15),cy-.45,e*1.05,k);const q=seg(t,A(.18),A(.30));D.arrow(cx+.60,cy-.45,cx+1.35,cy-.45,q,INK,.10);bille('Met',cx+2.10,cy-.45,.60*pop(q),q)}
  else{['UAA','UAG','UGA'].forEach((m,j)=>{const q=seg(t,A([.42,.55,.68][j]),A([.42,.55,.68][j])+.3);mot(m,cx+(j-1)*(v?3.3:2.55),cy-.15,(v?.90:.70)*(.6+.4*pop(q)),q)});big('aucun acide aminé : la chaîne finit',cx,cy-h/2+.42,v?.38:.40,seg(t,A(.86),A(.96)),{w:600})}})}

/* ---- step 7: the transfer RNA ---- */
/* the path of its strand, from the end that carries the amino acid to the other one (same points as in blender/arnt.py) */
const TREFLE=(()=>{const G=[[-.02,2.52],[-.20,2.44],[-.31,2.22],[-.31,1.95],[-.31,1.74],[-.42,1.62],[-.64,1.66],[-.755,1.47],[-.70,1.22],[-.50,1.13],[-.34,1.08],[-.31,.92],[-.31,.66],[-.40,.50],[-.62,.36],[-.72,.17],[-.60,.03],[-.34,0],[0,0]],P=[...G];for(let i=G.length-2;i>3;i--)P.push([-G[i][0],G[i][1]]);P.push([.31,1.95],[.31,2.26]);return courbe(P,8)})();
function transfert(t){const g=D.g,v=vert,on=(s,b,f0,f1,d=.35)=>show(t,at(s,b,f0),at(s,b,f1),d),A=(i,f)=>at(7,i,f),pu=.04*Math.sin(t*4.2);
 const k=(q,i)=>keys(t,q,[[...T.plie,[0,3.15,v?1.55:1.95][i]],[A(1,-.10),A(1,.22),[0,v?2.35:2.02,v?1.36:1.24][i]],[A(2,-.22),A(2,.04),[0,2.60,v?1.26:1.20][i]],[A(2,.34),A(2,.56),[0,2.45,v?.92:1.08][i]]]);camera(k(0,0),k(3.0,1),k(v?.80:1.05,2));const zz=V.u/U,f=seg(t,...T.plie),Lt=TREFLE.long;
 const p=(x,y)=>P(x,y);
 // four transfer RNA at the end
 const q=seg(t,A(2,.40),A(2,.56)),esp=v?2.55:2.95,pose=[1,0,2,3];
 // the codon comes under the anticodon
 const c=seg(t,A(1,.34),A(1,.56));
 if(c>0){const y=-3.2*(1-c),al=c*(1-q);if(al>0)strands([brin(-7,7,n=>MSG(n+codon(1)+1),{y})],[],al)}
 if(f<1||t<T.plie[1]+.4){const n=100,e=ez(f),pts=[];for(let i=0;i<=n;i++){const s=Lt*i/n,[x,y]=TREFLE(s),x0=(i/n-.5)*Lt*1.02,y0=3.0+.16*Math.sin(x0*1.1+t*1.3)*(1-e),u=cl(e*1.25-.25*Math.abs(i/n-.5)*2);pts.push([L(x0,x,u),L(y0,y+1.9,u),'t'])}ruban(pts,.29,1-seg(t,T.plie[1],T.plie[1]+.35),{dents:e>.5?0:1});}
 const pic=seg(t,T.plie[1]-.05,T.plie[1]+.3),an=seg(t,A(1,.02),A(1,.16)),aa=seg(t,T.aa,A(2,.26));
 if(pic>0){const X=i=>(i-1.5)*esp;
  pose.forEach((cd,i)=>{const mid=i==0,x=mid?L(0,X(1),q):X([1,0,2,3][i]),al=mid?pic:q;if(al<=0)return;const y=1.9+(mid?0:(1-q)*1.5);
   if(q>0){const s=brin(-1,1,n=>MSG(codon(cd)+1+n));for(const r of s)r.x+=x;strands([s],[],q)}
   const it=[0,1,2].map(j=>({x:x+(j-1)*DX,y,nx:0,ny:-1,c:1,z:0,b:anti(cd)[j],k:'t',lk:j>0})),co=[0,1,2].map(j=>({x:x+(j-1)*DX,y:0,nx:0,ny:1,c:1,z:0,b:MSG(codon(cd)+j)}));
   D.pic('ombre',x+.12,y+1.05,2.7,al*.2);if(mid)strands([it],c>=1||q>0?co.map((a,j)=>[a,it[j],mid?c:q]):[],an);else strands([it],co.map((a,j)=>[a,it[j],q]),al);D.pic('arnt',x,y+1.28,2.1,al);
   const b=mid?aa:q;if(b>0){const h=y+HAUT+(1-b)*2.2;attache([x,y+2.48],[x,L(y+2.7,h,b)],b*al,.16);bille(AA[cd],x,h,.5,Math.min(1,b*2)*al)}})}
 hud();
 {const h=p(0,3.0);D.pill('un seul brin d’ARN',0,h[1]+1.35,{al:show(t,SC[7].t0+.55,at(7,0,.60)),size:v?.46:.54,w:700,bg:SARCP});D.pill('replié sur lui-même',0,v?-4.0:-3.55,{al:on(7,0,.86,1.12),size:v?.46:.54,w:700,bg:SARCP})}
 {const a=p(DX*1.5,1.9-.55),al=show(t,A(1,.16),A(2,.02));cadre(p(0,0)[0],a[1],3*DX*zz+.10,1.02*zz,al*(1-seg(t,A(1,.66),A(1,.76))),GOLD);D.pill('anticodon',a[0]+(v?2.2:2.4),a[1]+(v?1.15:.75)*.4,{al,size:v?.50:.60,w:750,bg:GOLD});
  const d=p(DX*1.5,.45);{const y=p(0,-.36)[1];accolade(p(-1.4*DX,0)[0],p(1.4*DX,0)[0],y,.16,al*c,ROSE);D.pill('codon',p(0,0)[0],y-.55,{al:al*c,size:v?.50:.60,w:750,bg:ROSEP})}D.pill('« anti » = en face',p(0,0)[0]-(v?3.0:4.2),a[1]+(v?1.0:.12),{al:show(t,A(1,.80),A(2,.02)),size:v?.44:.54,w:700})}
 {const h=p(0,1.9+HAUT);D.pill('acide aminé',h[0]+(v?2.6:2.9),h[1],{al:show(t,A(2,.18),A(2,.42)),size:v?.48:.56,w:750});
  const X=i=>(i-1.5)*esp;if(q>0)for(let i=0;i<4;i++){const cd=[0,1,2,3][i],m=P2(X(i),zz,k(0,0),k(3.0,1));big(NOM[AA[cd]],m[0],m[1](-.62),v?.34:.44,seg(t,A(2,.66)+i*.12,A(2,.66)+i*.12+.3),{w:700})}}}
const P2=(x,z,cx,cy)=>[(x-cx)*z,y=>(y-cy)*z];
/* an enzyme attaches the right amino acid, with the energy of ATP */
function charge(t){const g=D.g,v=vert,s=v?.92:.88,X=v?0:-.6,Y=v?.4:-.05,C=T.charge,p=(x,y)=>[X+x*s,Y+y*s],on=(b,f0,f1)=>show(t,at(7,b,f0),at(7,b,f1)),A=f=>at(7,3,f);
 const e=1-seg(t,C[0],C[1]),d=seg(t,A(1.0),A(1.17)),lie=seg(t,C[3],C[3]+.55),Xe=X-(v?0:2.7)*d,lat=v?.98*s+(HY/U<5.4?1.5:0):6.3,pa=1-(v?.82:0)*d;D.pic('ombre',Xe+.3,Y-.5,10.5*s,.24*pa);D.pic('synth',Xe,Y,8.6*s,pa);
 // transfer RNA: comes empty from above, leaves with its amino acid
 const zA=1.42*s*(1+.12*d),ax=X-.98*s-6*e+lat*d,ay=Y-2.45*s+3.2*e+(v?.25:.62)*d+.5*Math.sin(Math.PI*d);
 // amino acid and ATP
 const b0=[L(X+9,X+1.45*s,seg(t,A(.10),A(.36))),L(Y+3.4,Y+1.62*s,seg(t,A(.10),A(.36)))],b1=[ax,ay+HAUT*zA],B=[L(b0[0],b1[0],lie),L(b0[1],b1[1],lie)+.55*Math.sin(Math.PI*lie)];
 const a=seg(t,A(.56),A(.76)),br=seg(t,C[3]-.05,C[3]+.9),za=.66*s,Ax=L(X+9.5,X+.42*s,a),Ay=Y+.42*s-.3*(1-a),q=D.atpAt(Ax,Ay,0,za);
 petit(ax,ay,zA);{const it=[0,1,2].map(j=>({x:(j-1)*DX,y:0,nx:0,ny:-1,c:1,z:0,b:anti(1)[j],k:'t',lk:j>0}));strands([it],[],1);D.pic('arnt',0,1.28,2.1,1)}hud();if(lie>.9)attache([ax,ay+2.48*zA],[b1[0],b1[1]-.2],1,.2*zA);
 if(a>0){const o=br;if(o<=0)D.bond([q[0][0]-0,q[0][1]],q[1],1,1,.2*za);D.atp(Ax+o*3.6,Ay-o*2.6,0,o>0?1:2,1-seg(o,.7,1),za);for(const[i,dx]of[[0,0],[1,0]]){const r=q[i];if(i==1&&o<=0)continue;const P_=[r[0]+(o*2.2),r[1]-o*3.2];D.shade(...P_,.46*za,1-seg(o,.7,1));D.ball('P',...P_,.46*za,1-seg(o,.7,1),'P')}if(o>0&&o<1)D.pic('halo',X-.2*s,Y+1.7*s,5.2*s*(1+.06*Math.sin(t*7)),bump(o,0,1))}
 bille('Val',...B,.5*zA,1);D.land(b1[0],b1[1],(t-C[3]-.5)/.9,GOLD,1.3);
 D.pill('enzyme',Xe+(v?2.4:2.9)*1,Y-(v?3.7:3.0),{al:v?on(3,.10,1.05):seg(t,A(.10),A(.10)+.35),size:v?.46:.54,w:750,bg:'#ffe19a'});D.pill('ATP',v?3.2:Ax+4.1,Ay-(v?1.3:.75),{al:show(t,A(.70),C[3]+.1),size:v?.50:.60,w:750,bg:BLUE,fg:'#fff'});D.pill('énergie',X+(v?2.6:3.4),Y+(v?4.2:3.1),{al:show(t,C[3],A(1.06)),size:v?.50:.60,w:750,bg:GOLD});
 D.pill('ARNt chargé',ax,ay-(v?1.95:1.90),{al:seg(t,A(1.12),A(1.20)),size:v?.50:.58,w:750,bg:SARC,fg:'#fff'})}

/* ---- step 8: the ribosome and its two parts ---- */
function machine(t){const g=D.g,v=vert,A=f=>at(8,0,f),z=v?.84:.82,X=v?0:-2.6,Y=v?-2.1:-2.28,p=(x,y)=>[X+x*z,Y+y*z],ec=1-seg(t,A(.10),A(.42));
 petit(X,Y,z);ribosome(0,0,{gr:[1.5*ec+.0,1],pe:[-.9*ec,1]});
 // its own RNA, a violet thread in the two parts
 const k=seg(t,A(.52),A(.92));if(k>0){const arc=[];for(let i=0;i<=230*k;i++){const u=i/230,a=Math.PI*(1.10-1.20*u),r=1+.055*Math.sin(u*62);arc.push([3.86*r*Math.cos(a),3.45+2.95*r*Math.sin(a)*(Math.sin(a)>0?1:.9),'v'])}ruban(arc,.27,.92,{dents:0});const b=[];for(let i=0;i<=78*k;i++){const x=-3.7+i*.095;b.push([x,-1.02+.17*Math.sin(x*4.3),'v'])}if(b.length>2)ruban(b,.24,.92,{dents:0})}hud();
 const q=seg(t,A(.40),A(.50));D.pill('grande sous-unité',v?0:4.5,p(0,3.4)[1],{al:q,size:v?.44:.50,w:700,bg:ACT.ribo.c});D.pill('petite sous-unité',v?0:4.5,p(0,v?-.35:-.75)[1],{al:q,size:v?.44:.50,w:700,bg:ACT.ribo.c});
 D.pill('ARN ribosomique (ARNr)',v?0:4.6,v?p(0,-2.75)[1]:p(0,6.3)[1],{al:seg(t,A(.80),A(.90)),size:v?.44:.52,w:750,bg:VIOLET,fg:'#fff'})}

/* ---- steps 8 and 9: translation. pc: codon under the place P. ns: nucleotide under the middle of the ribosome ---- */
const pc=t=>{let v=0;for(let c=1;c<TOUR.length;c++)v+=seg(t,TOUR[c][3],TOUR[c][4]);return v},ns=t=>L(1.5,AUG+1,lin(t,...T.scan))+3*pc(t);
/* the growing chain: way of the amino acids, from the top of the transfer RNA to the outside (origin: the transfer RNA on the messenger) */
const CHAINE=courbe([[0,1.9+HAUT],[-.96,5.24],[-1.95,5.30],[-3.0,5.28],[-4.0,5.26],[-5.0,5.16],[-5.85,4.72],[-6.30,3.95],[-6.55,3.05],[-7.15,2.32],[-8.05,2.12],[-9.0,2.36],[-9.9,2.75],[-12,3.0],[-30,3.0]]),PB=.98;
/* balls: list of [name, x, y, al], the last one is the newest. liens: how strong is the link between i-1 and i */
function perles(L_,liens){for(let i=1;i<L_.length;i++){const a=L_[i-1],b=L_[i],k=liens?liens(i):1;if(k>0)attache([a[1],a[2]],[b[1],b[2]],k*Math.min(a[3],b[3]),.17)}L_.forEach(([n,x,y,al])=>bille(n,x,y,.5,al))}
const XC=c=>(codon(c)+1)*DX;                                           // x of the middle of codon c
/* letters E, P, A on the small part of the ribosome */
function places(x,al,k=[1,1,1]){if(al<.01)return;['E','P','A'].forEach((s,i)=>big(s,x+(i-1)*3*DX,-.98,.62,al*k[i],{c:'#fff',w:800}))}
function traduire(t){const g=D.g,v=vert,A=(s,b,f)=>at(s,b,f),on=(s,b,f0,f1,d=.35)=>show(t,at(s,b,f0),at(s,b,f1),d),pu=.5+.5*Math.sin(t*4.2),b=bords();
 // camera: the cap, the start codon, then it follows the ribosome
 const S9=SC[9].t0,av=lin(t,TOUR[2][0],TOUR[5][4]+.2),cx=keys(t,(v?3:3.5)*DX,[[T.scan[0]-.2,T.scan[1]+.2,(AUG+(v?1:2.0))*DX],[S9-.1,at(9,0,.12),(AUG+1+(v?1.2:1.5))*DX]])+av*(4*3)*DX,cy=keys(t,v?1.9:1.95,[[T.grande[0]-.9,T.grande[0]+.3,v?2.3:2.72]]),cz=keys(t,v?1.02:.90,[[T.grande[0]-.9,T.grande[0]+.3,v?.98:.86],[S9-.1,at(9,0,.12),v?.98:.92]]);
 camera(cx,cy,cz);const zz=V.u/U,x=ns(t)*DX,en=1-seg(t,...T.petite),gr=1-seg(t,...T.grande),dock=seg(t,T.scan[1]-.05,T.scan[1]+.35),B=c=>TOUR[c];
 ribosome(x,0,{pe:[-6.5*en,1],gr:[7.5*gr,seg(t,T.grande[0]-.1,T.grande[0]+.3)],ombre:gr<.02?1:0});if(gr>.02&&en<1)D.pic('ombre',x+.2,-.6,11,.20*(1-en));
 // the three places
 const pl=[[.60,2],[.76,1],[.90,0]].map(([f,i])=>[seg(t,A(8,3,[.22,.52,.78][2-i]),A(8,3,[.22,.52,.78][2-i])+.35),i]),pk=[0,0,0];for(const[k,i]of pl)pk[i]=k;const vifs=show(t,A(8,3,.1),S9+.45);
 for(const i of[0,1,2]){const k=pk[i]*vifs;if(k>0){g.globalAlpha=k*.55;g.fillStyle=['#ffd3c4','#fff0b8','#c9f3d9'][i];D.rr(D.X(x+(i-1)*3*DX-.86),D.Y(5.72),1.72*D.u,4.4*D.u,.3*D.u);g.fill();g.globalAlpha=1}}
 // messenger RNA, codon plates
 const a0=Math.max(0,Math.floor((cx-D.W/V.u)/DX)-2),a1=Math.min(60,Math.ceil((cx+D.W/V.u)/DX)+2);const cap=[-.62*DX,0];
 plaques(0,9,seg(t,T.scan[1]-.2,T.scan[1]+.4),{});strands([brin(a0,a1)],[],1);if(a0<=0){D.pic('coiffe',cap[0]-.05,.02,1.30,1);big('G',cap[0]-.14,.02,.46,1,{w:800})}places(x,1,t<S9-1?pk:[1,1,1]);
 // transfer RNA, from the first to the last
 let top=0;for(let c=1;c<TOUR.length;c++)if(t>B(c)[0]-.05)top=c;
 const pos=c=>{ // where the transfer RNA of codon c is: x, y, tilt, visibility
  if(c===0&&t<T.scan[1]+.6)return[x,1.9+.55*(1-dock)+7*en,.0,1];
  const e=c?1-seg(t,B(c)[0],B(c)[1]):0,l=c+1<TOUR.length?seg(t,B(c+1)[5],B(c+1)[6]):0;return[XC(c)+4.6*e-5.2*l,1.9+3.0*e*(1-.3*e)+.9*Math.sin(Math.PI*Math.min(1,l*1.2))*.5,-.40*e+.25*l,Math.min(1,(1-e)*3)*(1-seg(l,.62,1))]};
 const lien=c=>c<1?1:c>=TOUR.length?0:seg(t,B(c)[2]-.12,B(c)[2]+.30);     // bond between amino acid c-1 and c
 const pr=[];for(let c=Math.max(0,top-3);c<=top;c++){const[X,Y,ro,al]=pos(c);if(al<=0)continue;const porte=lien(c+1)<.5;arnt(X,Y,anti(c),null,al,{ro});if(porte){const f=()=>attache([X,Y+2.48],[X,Y+HAUT],al*(1-lien(c+1)*2),.16);ro?tourne(X,Y+1.3,ro,f):f()}
  if(Math.abs(ro)<.02&&Y<2.0&&al>.9){const s=brin(codon(c),codon(c)+2),q=[0,1,2].map(j=>({x:X+(j-1)*DX,y:Y,nx:0,ny:-1,c:1,z:0,b:anti(c)[j]}));strands([],s.map((r,j)=>[r,q[j],1]),1)}}
 // the chain
 {const nb=top;let bo=0;for(let c=1;c<=top;c++)if(lien(c)>0)bo=c;const k=lien(bo),list=[];for(let m=0;m<=nb;m++){let X,Y,al=1;if(m>bo||m===bo){const q=pos(m);X=q[0]-HAUT*0*Math.sin(q[2]);Y=q[1]+HAUT;al=q[3];if(q[2]){const h=HAUT-1.3;X=q[0]-h*Math.sin(q[2]);Y=q[1]+1.3+h*Math.cos(q[2])}}
   else{const f=(o,j)=>{const w=CHAINE(Math.max(0,j)*PB);return[XC(o)+w[0],w[1]]},u=f(bo-1,bo-1-m),w=f(bo,bo-m),e=bo?k:1;X=L(u[0],w[0],e);Y=L(u[1],w[1],e)+.18*Math.sin(Math.PI*e)}list.push([AA[m],X,Y,al])}perles(list,i=>i<bo?1:i===bo?k:0)}
 // an unsuitable transfer RNA tries the place A
 {const[f0,f1,f2,f3]=T.faux,i=seg(t,f0,f1),o=seg(t,f2,f3);if(i>0&&o<1){const X=XC(1)+4.6*(1-i)+4.8*o,Y=1.9+.42+2.6*(1-i)+3.0*o+.05*Math.sin(t*22)*bump(t,f1,f1+.7),ro=-.40*(1-i)-.45*o+.05*Math.sin(t*18)*bump(t,f1,f1+.7);arnt(X,Y,anti(2),'His',Math.min(1,i*3)*(1-seg(o,.6,1)),{ro})}}
 hud();const p=(x,y)=>P(x,y),clx=(x,m=1.5)=>cl(x,b.l+m,b.r-m);
 // step 8, words
 {const e=p(x,0),al=on(8,1,.34,.66);D.pill('coiffe',clx(p(cap[0],0)[0],1.0),p(0,-1.1)[1]-(v?.8:.2),{al:show(t,A(8,1,.30),T.scan[0]+.5),size:v?.42:.50,w:700,bg:GOLD});
  const s=show(t,T.scan[0]-.1,T.scan[1]+.1,.3);D.arrow(e[0]+4.4*zz,p(0,-1.0)[1],e[0]+4.4*zz+1.5,p(0,-1.0)[1],s,INK,.15);D.pill('elle cherche AUG',e[0],p(0,-2.35)[1],{al:s,size:v?.46:.52,w:700});
  const m=p(XC(0),0),k=show(t,T.scan[1]+.05,A(8,3,-.02));cadre(m[0],p(0,.44)[1],3*DX*zz+.04,1.62*zz,k,GREEN);D.pill('AUG : départ',m[0]-(v?0:.0),p(0,-2.35)[1],{al:k,size:v?.48:.56,w:750,bg:GREEN,fg:'#fff'});D.land(m[0],p(0,1.0)[1],(t-T.scan[1]-.2)/.9,GREEN,1.4);
  {const q=show(t,A(8,2,.02),A(8,2,.56),.3),x1=p(XC(0)-1.62*DX,0)[0],x0=Math.max(p(-.4*DX,0)[0],b.l+.35),y=p(0,1.04)[1];accolade(x0,x1,y,-.17,q,'#6a6486');big('pas traduit',(x0+x1)/2,y+.44,v?.40:.46,q,{w:700,c:'#4a4563'})}
  const h=p(XC(0),1.9+HAUT);D.pill('méthionine (Met)',h[0]+(v?2.95:3.45),h[1]+.1,{al:on(8,2,.12,.44),size:v?.46:.54,w:750});D.pill('ribosome complet',v?0:e[0]+(v?0:0),p(0,-2.35)[1]+(v?-.1:-.02),{al:0,size:.5});
  for(const[i,s]of[[2,'A = arrivée'],[1,'P = protéine'],[0,'E = sortie']])D.pill(s,v?(i-1)*3.6:b.r-2.3,v?p(0,-2.35)[1]:2.5-(2-i)*1.05,{al:pk[i]*vifs,size:v?.40:.54,w:750,bg:['#ffbfa9','#ffe27a','#a5e7bf'][i],min:11})}
 // step 9, words
 {const h=p(XC(1),1.0),bad=show(t,T.faux[1]-.1,T.faux[2]+.35,.25);croix(p(XC(1)+1.42,0)[0],p(0,1.42)[1],.36,bad);D.pill('GUA ne va pas avec GUG',clx(h[0]+(v?.2:4.5),v?2.95:3.45),v?p(0,-2.3)[1]:p(0,-1.95)[1],{al:bad,size:v?.44:.50,w:700,bg:RED,fg:'#fff'});
  const ok=show(t,TOUR[1][1]-.1,A(9,1,.50));coche(p(XC(1)+1.42,0)[0],p(0,1.42)[1],.36,ok);D.pill('CAC va avec GUG',clx(h[0]+(v?.2:4.2),2.6),v?p(0,-2.3)[1]:p(0,-1.95)[1],{al:ok,size:v?.44:.50,w:700,bg:GREEN,fg:'#fff'});
  const l=CHAINE(PB*.5),q=p(XC(1)+l[0],l[1]),k=show(t,TOUR[1][2]-.05,A(9,2,.06));D.land(q[0],q[1],(t-TOUR[1][2])/.9,GOLD,1.3);accolade(q[0]-.62*zz,q[0]+.62*zz,q[1]+(.72+.03*pu)*zz,-.2,k,'#c98500');D.pill('liaison peptidique',q[0]+(v?1.15:2.5),q[1]+(v?1.12:1.18),{al:k,size:v?.48:.56,w:750,bg:GOLD});
  const e=p(x,0),mv=show(t,TOUR[1][3]-.25,TOUR[1][4]+.7,.3);{const xx=v?e[0]+2.6:e[0]+4.9*zz,yy=p(0,v?-2.0:-.72)[1];D.arrow(xx,yy,xx+(v?1.5:1.7),yy,mv,INK,.16)}D.pill('un codon plus loin',clx(e[0]+(v?-.2:4.9*zz+.85),2.75),p(0,v?-2.0:-1.5)[1],{al:mv,size:v?.44:.48,w:700});
  const w=p(pos(0)[0],3.0),vi=show(t,A(9,2,.52),TOUR[1][6]-.1,.3);D.pill('ARNt vide',clx(w[0]-(v?1.3:2.9),1.5),v?p(0,5.75)[1]:w[1],{al:vi,size:v?.44:.50,w:700,bg:SARCP});
  D.pill(v?'1 codon, 1 ARNt, 1 acide aminé':'1 codon, 1 ARNt,|1 acide aminé',v?0:b.r-2.55,v?p(0,-2.35)[1]:p(0,-1.10)[1],{al:show(t,A(9,3,.45),SC[10].t0+.4),size:v?.46:.50,w:750,bg:GOLD})}}

/* ---- step 10: the end of the message ---- */
const LONGUE=['Val','Val','Ala','Gly','Val','Ala','Asn','Ala','Leu','Ala','His','Lys','Tyr','His'],AC10={10:'UUC',11:'AUA',12:'GUG'}; // last amino acids of beta-globin; codons 10 to 13: AAG UAU CAC UAA
function terminer(t){const g=D.g,v=vert,A=(b,f)=>at(10,b,f),on=(b,f0,f1,d=.35)=>show(t,A(b,f0),A(b,f1),d),pu=.5+.5*Math.sin(t*4.2),b=bords(),mv=seg(t,...T.fin),sep=seg(t,...T.separe),li=seg(t,...T.libre),ff=1-seg(t,...T.facteur);
 const cx=XC(12)+(v?.3:.6)*DX*3,cy=v?2.3:2.72,cz=v?.98:.92;camera(cx,cy,cz);const zz=V.u/U,x=L(XC(11),XC(12),mv),al=1-seg(sep,.72,1);
 ribosome(x,0,{pe:[-5.5*sep,al,-1.2*sep],gr:[5.2*sep,al,1.6*sep],ombre:sep>0?0:1});if(sep<=0)places(x,1);
 const a0=Math.floor((cx-D.W/V.u)/DX)-2,a1=Math.min(N2+14,Math.ceil((cx+D.W/V.u)/DX)+2);plaques(8,12,1);const sr=seg(t,A(0,.10),A(0,.32));plaques(13,13,1,{c:'#ffb3aa'});strands([brin(a0,a1)],[],1);
 // the last transfer RNA
 const E=seg(t,T.fin[1]+.3,T.fin[1]+1.2),der=[[10,1-seg(t,T.fin[0]-.2,T.fin[0]+.5),-4.5*seg(t,T.fin[0]-.2,T.fin[0]+.5)],[11,1-seg(E,.6,1),-5.2*E],[12,1-seg(sep,.5,1),-1.4*sep]];
 for(const[c,a,dx]of der){if(a<=0)continue;const X=XC(c)+dx,Y=1.9+(c==12?2.6*sep:0);arnt(X,Y,AC10[c],null,a,{ro:c==12?.35*sep:.05*Math.abs(dx)});if(Math.abs(dx)<.05){const s=brin(codon(c),codon(c)+2);strands([],s.map((r,j)=>[r,{x:X+(j-1)*DX,y:Y,nx:0,ny:-1,c:1,z:0,b:AC10[c][j]},a]),1)}}
 // the chain, still attached, then free: it slides out
 {const X=XC(12),q=LONGUE.map((n,i)=>{const j=LONGUE.length-1-i,s=CHAINE(j*PB+li*9.5);return[n,X+s[0]-li*.6,s[1]+li*1.0*Math.min(1,j/3+.3),1]});if(li<=0)attache([X,1.9+2.48],[X,1.9+HAUT],1,.16);perles(q);D.land(...[X,1.9+2.75],(t-T.libre[0]+.05)/.9,GOLD,1.2)}
 // release factor, in the place A
 if(ff<1){const X=XC(13)+5.5*ff+5.5*sep,Y=3.42+2.6*ff+1.6*sep,a=Math.min(1,(1-ff)*3)*(1-seg(sep,.55,1));D.pic('ombre',X+.15,Y-.2,3.4,.22*a);D.pic('facteur',X,Y,2.28,a,-.35*ff-.3*sep)}
 hud();const p=(x,y)=>P(x,y),clx=(x,m=1.5)=>cl(x,b.l+m,b.r-m),m=p(XC(13),.44);
 cadre(m[0],m[1],3*DX*zz+.04,1.62*zz,seg(t,A(0,.24),A(0,.40))*(1-sep),RED);D.pill('UAA : codon d’arrêt',clx(m[0]+(v?-.3:3.7),2.6),v?p(0,-2.3)[1]:p(0,-1.95)[1],{al:show(t,A(0,.30),A(1,.62)),size:v?.48:.54,w:750,bg:RED,fg:'#fff'});
 {const k=show(t,A(0,.62),T.facteur[0]+.5),X=p(XC(13),0)[0],h=p(0,3.3)[1];if(k>0){g.globalAlpha=k*.8;g.strokeStyle=INK;g.setLineDash([.18*U,.16*U]);g.lineWidth=.07*U;D.rr(D.X(X-.78*zz),D.Y(p(0,5.0)[1]),1.56*zz*U,3.5*zz*U,.4*U);g.stroke();g.setLineDash([]);g.globalAlpha=1;big('?',X,h,.95,k,{w:800});D.pill('aucun ARNt',clx(X+(v?.4:3.4),1.8),v?p(0,7.2)[1]+.2:h,{al:k,size:v?.46:.54,w:700})}}
 {const q=p(XC(12)-3.2,0);D.pill('la chaîne|est libre',v?p(XC(11)-.6,0)[0]:b.l+1.95,v?p(0,3.05)[1]:p(0,-1.05)[1],{al:show(t,T.libre[0]+.1,SC[10].beats[2].t0+.3),size:v?.42:.54,w:750,bg:GOLD});D.pill('les deux parties se séparent',v?0:p(XC(12)+4.2,0)[0],p(0,-1.95)[1]-(v?.35:0),{al:show(t,T.separe[0]+.35,SC[10].beats[2].t0+.3),size:v?.42:.48,w:700,bg:ACT.ribo.c})}}

/* the chain folds, then joins three others */
function replier(t){const v=vert,b=bords(),X0=(b.l+b.r)/2,N=26,k=seg(t,...T.replie),q=seg(t,T.quatre,T.quatre+1.1),s=v?.80:.88,Y=v?.4:-.10,fo=seg(t,T.replie[1]-.25,T.replie[1]+.25),liste_=[...AA,'Ala','Val',...LONGUE]; // the real first twelve and last fourteen amino acids
 const zH=L(1.42,.98,q)*s,cible=[X0+1.52*.98*s*q,Y+1.52*.93*.98*s*q];                      // the chain is the one at the upper right (beta)
 if(fo<1){const pts=[];for(let i=0;i<N;i++){const u=i/(N-1),a0=[X0+(u-.5)*(v?9.6:14.5),Y+1.0*Math.sin(u*9+t*.8)],th=2.4*Math.PI*Math.sqrt(i+.6)*.80,r=.46*Math.sqrt(i+.6)*s,a1=[X0+r*Math.cos(th)*.98,Y+r*Math.sin(th)*.95],e=ez(cl(k*1.35-.35*Math.abs(u-.5)*2));pts.push([L(a0[0],a1[0],e),L(a0[1],a1[1],e)])}const al=1-fo,r=v?.36:.46;for(let i=1;i<N;i++)attache(pts[i-1],pts[i],al,.16);pts.forEach(([x,y],i)=>bille(liste_[i%liste_.length],x,y,r,al))}
 if(fo>0){if(q>0)hemo(X0,Y,.98*s,1,{k:i=>i===1?0:q,ox:seg(t,at(10,2,.72),at(10,2,1.0))});D.pic('ombre',cible[0]+.1,cible[1]-.2,4.2*zH,fo*.2);D.pic('hb1',...cible,4.4*zH,fo);
  if(q>=1&&t>at(10,2,.72)){const e=seg(t,at(10,2,.72),at(10,2,1.0));hemo(X0,Y,.98*s,1,{k:i=>1,ox:e})}}
 big('La chaîne se replie',X0,v?Math.min(4.9,b.h-.58):3.45,v?.50:.58,show(t,SC[10].beats[2].t0+.3,T.quatre,.35),{w:700});D.pill('hémoglobine : quatre chaînes',X0,v?4.9:3.45,{al:seg(t,at(10,2,.58),at(10,2,.70)),size:v?.48:.58,w:750,bg:GOLD});D.pill('prête à transporter l’oxygène',X0,v?-4.0:-3.6,{al:seg(t,at(10,2,.90),at(10,2,1.02)),size:v?.44:.50,w:700})}

/* ---- what we end with ---- */
/* the way from DNA to protein */
function chemin(t){const v=vert,A=f=>at(11,0,f),k=[seg(t,SC[11].t0+.5,A(.10)),seg(t,A(.18),A(.34)),seg(t,A(.44),A(.72))],y=v?[3.7,.35,-2.95]:[2.72,-.12,-2.50],[X,W]=trois(t,y,v?.64:.82,[k[0],k[1],k[2]],{n:v?6:8,flat:1,dx:.9}),x=X-W/2-(v?0:.75),fl=(a,b,f,s,l,c)=>{const q=seg(t,f,f+.45);D.arrow(X+(v?2.9:-3.95),a,X+(v?2.9:-3.95),L(a-.05,b,q),q,INK,.13);D.pill(s,X+(v?-.15:.75),(a+b)/2,{al:q,size:v?.42:.50,w:750,bg:c})};
 if(v){big('ADN',X-W/2,y[0]+1.15,.44,k[0],{al:'left',w:750,c:'#2a3f9d'});big('ARNm',X-W/2,y[1]+1.0,.44,k[1],{al:'left',w:750,c:ROSE});big('protéine',X-W/2,y[2]+.9,.44,k[2],{al:'left',w:750,c:BRUN})}
 else{big('ADN',x,y[0],.50,k[0],{al:'right',w:750,c:'#2a3f9d'});big('ARNm',x,y[1]+.45,.50,k[1],{al:'right',w:750,c:ROSE});big('protéine',x+.1,y[2],.50,k[2],{al:'right',w:750,c:BRUN})}
 fl(y[0]-(v?.82:1.02),y[1]+(v?.85:.98),A(.16),v?'transcription (noyau)':'transcription, dans le noyau',0,'#ffc9ad');fl(y[1]-(v?.22:.28),y[2]+(v?.55:.62),A(.40),v?'traduction (cytoplasme)':'traduction, dans le cytoplasme',0,'#ffd970');
 {const q=seg(t,A(.80),A(.92)),z=v?.64:.82,c=(( v?6:8)*3-1)/2;for(let i=0;i<(v?6:8);i++){const xx=X+(i*3+1-c)*DX*z,w=3*DX*z*.94;cadre(xx,y[1]+.42*z,w,1.5*z,q*.9,i%2?'#ffb81c':'#e0308c')}D.pill('trois bases, un acide aminé',X,y[2]-(v?1.1:1.05),{al:q,size:v?.44:.50,w:700})}}
/* the three RNA */
function troisArn(t){const g=D.g,v=vert,A=f=>at(11,1,f);[['ARNm','messager','porte le message',.02,ROSEP,ROSE],['ARNt','de transfert','apporte les acides aminés',.30,SARCP,SARC],['ARNr','ribosomique','attache les acides aminés',.62,'#dcd3ff',VIOLET]].forEach(([n,e,d,f,c,k_],i)=>{const k=seg(t,A(f)-.1,A(f)+.35),w=v?10.4:6.4,h=v?Math.min(3.7,(D.H/U-.94)/3):7.3,x=v?0:(i-1)*6.75,y=v?(1-i)*(h+.22):0;card(x,y,w,h,k,c);if(k<.01)return;const al=v?'left':'center',tx=v?x-w/2+.45:x;big(n,tx,y+(v?1.1:2.75),v?.76:.90,k,{al,w:800,c:k_});big('ARN '+e,tx,y+(v?.35:1.95),v?.42:.46,k,{al,w:500});big(d,tx,y-(v?1.1:2.85),v?.42:.45,k,{al,w:700});
  const X=v?x+2.9:x,Y=y+(v?.35:-.35),z=v?.62:1;if(i==0){petit(X,Y-.3*z,v?.55:.80);const s=brin(-4,4,n=>MSG(n+codon(1)+1));plaquesL(k);strands([s],[],k);hud()}else if(i==1){petit(X,Y-(v?1.75*.62:1.12),v?.62:.84);arnt(0,0,anti(1),'Val',k);hud()}else riboPic(X,Y-.12,4.0*z,k);if(i==2){petit(X,Y-.12-2.75*4.0*z/9.6+.05*4.0*z/9.6,4.0*z/9.6);const arc=[];for(let j=0;j<=230;j++){const u=j/230,a=Math.PI*(1.10-1.20*u),r=1+.055*Math.sin(u*62);arc.push([3.98*r*Math.cos(a),3.35+3.05*r*Math.sin(a)*(Math.sin(a)>0?1:.9),'v'])}ruban(arc,.30,k*.92,{dents:0});hud()}})}
function plaquesL(k){const g=D.g;for(let c=-1;c<=1;c++){g.globalAlpha=k;g.fillStyle=c?'rgba(255,255,255,.6)':'#fff0c0';D.rr(D.X((3*c-1.47)*DX),D.Y(1.20),2.94*DX*D.u,1.52*D.u,.18*D.u);g.fill()}g.globalAlpha=1}
/* several ribosomes on the same messenger */
function polysome(t){const v=vert,A=f=>at(11,2,f),W=v?9.6:17.0,Y=v?-1.4:-1.55,n=v?4:5,mv=lin(t,SC[11].beats[2].t0+.2,SC[11].beats[3].t0+.4),f=x=>.10*Math.sin(x*.8);
 petit(0,Y,1);ruban(ligne(-W/2-.2,W/2,0,'r',f).map(p=>[...p,p[0]>W/2-1.9?0:1]),.34,1);D.pic('coiffe',-W/2-.45,f(-W/2),1.2,1);for(let i=0;i<5;i++){const x=W/2-1.75+i*.375;D.pic('Au',x,f(x)+.36,.8*.6,1);big('A',x,f(x)+.36,.26,1)}hud();
 const s=v?.23:.32;for(let i=n-1;i>=0;i--){const k=seg(t,A(.02+i*.09),A(.02+i*.09)+.6),u=(i+.35+.75*mv)/(n+.25),x=-W/2+.6+u*(W-2.6),y=Y+f(x);if(k<=0)continue;petit(x,y-.02+(1-k)*3,s);ribosome(0,0,{pe:[0,k],gr:[0,k],ombre:.0});const nb=Math.max(1,Math.round(2+u*11));petit(x,y,s);{const q=[];for(let j=nb-1;j>=0;j--){const w=[[0,4.95],[-.96,5.24]],p=ECHAP(j*1.02);q.push([p[0],p[1]])}for(let j=1;j<q.length;j++)attache(q[j-1],q[j],k,.22);q.forEach((p,j)=>D.pic('aa_'+[...AA,...LONGUE][j%24],p[0],p[1],1.18,k))}hud()}
 ruban([],1,0);D.pill('un seul ARNm',v?-2.6:-6.3,Y-(v?1.35:1.25),{al:seg(t,A(.22),A(.32)),size:v?.42:.50,w:700,bg:ROSEP});D.pill(v?'la chaîne s’allonge':'la chaîne s’allonge en avançant',v?2.3:3.2,Y-(v?1.35:1.25),{al:seg(t,A(.46),A(.56)),size:v?.42:.50,w:700});D.arrow(v?.2:-.9,Y-(v?1.35:1.25),v?.2:-.9,Y-(v?1.35:1.25),0);big(v?'Un polysome':'Un polysome : plusieurs ribosomes en même temps',0,v?4.6:3.45,v?.54:.60,seg(t,A(.30),A(.42)),{w:750})}
const ECHAP=courbe([[0,4.95],[-.96,5.24],[-1.95,5.35],[-3.0,5.5],[-3.9,6.0],[-4.2,6.9],[-3.6,7.7],[-2.7,8.2],[-1.8,8.7],[-1.9,9.6],[-2.8,10.0],[-3.7,10.4],[-3.6,11.3],[-2.6,11.6],[-1.6,12]]);
/* one base changes: sickle cell anemia */
function mutation(t){const v=vert,A=f=>at(11,3,f),dy=v?Math.min(0,D.H/U/2-6.1):0,e=v?1.0:1.25,ks=[seg(t,SC[11].beats[3].t0+.3,A(.05)),seg(t,A(.24),A(.36))],Y=v?[2.9+dy,-2.3+dy]:[1.45,-1.95],X=v?[-3.3,.35,3.5]:[-5.2,.35,5.7];
 [['Départ','GAG','Glu','globule'],['Une base a changé','GUG','Val','faucille']].forEach(([n,c,a,im],r)=>{const k=ks[r],y=Y[r];card(0,y,v?10.6:17.6,v?4.5:3.05,k,r?'#ffe3df':'#fff');if(k<.01)return;big(n,v?-4.9:-8.4,y+(v?1.75:1.12),v?.42:.44,k,{al:'left',w:750,c:r?'#a32318':INK});const yy=y-(v?.35:.10);
  mot(c,X[0]+.0,yy,e,k);if(r)cadre(X[0],yy,e*1.10+.05*Math.sin(t*4),e*1.32+.05*Math.sin(t*4),seg(t,A(.30),A(.40)),RED);const k2=r?seg(t,A(.52),A(.62)):seg(t,A(.06),A(.16)),k3=r?seg(t,A(.76),A(.90)):seg(t,A(.10),A(.22));D.arrow(X[0]+e*1.85,yy,X[1]-(v?.85:1.15),yy,k2,INK,.11);bille(a,X[1],yy,(v?.62:.80)*pop(k2),k2);D.arrow(X[1]+(v?.85:1.15),yy,X[2]-(v?1.45:1.9),yy,k3,INK,.11);ombre(X[2],yy,(v?2.9:3.6)*1.0,.2*k3);D.pic(im,X[2],yy+.03*Math.sin(t*1.4+r),v?2.8:3.3,k3);
  big(r?'valine':'acide glutamique',X[1],yy-(v?.98:1.08),v?.34:.36,k2,{w:600})});
 D.pill('globule normal',X[2],Y[0]+(v?1.62:1.12),{al:seg(t,A(.14),A(.24)),size:v?.38:.42,w:650});D.pill('en forme de faucille',X[2]-(v?.3:.1),Y[1]+(v?1.62:1.12),{al:seg(t,A(.84),A(.94)),size:v?.38:.42,w:700,bg:'#ffb3aa'});
 big(v?'Une seule base peut tout changer':'Une mutation : une seule base peut tout changer',0,v?5.65+dy:3.68,v?.46:.54,seg(t,SC[11].beats[3].t0+.35,A(.04)),{w:750})}

/* ---- the list on the right: where we are, then each actor when it comes in ---- */
const LISTE=[['arnpol',T.entre[0]+.5],['splice',tep[0]],['arnm',at(5,3,-.04)],['arnt',at(7,0,.44)],['ribo',at(8,0,.12)],['facteur',T.facteur[0]+.2]];
const TOURS=[['arnpol',T.entre[0]+.5,at(3,1,.50)],['splice',tep[0],SC[5].beats[2].t0+.3],['arnm',at(5,3,-.04),SC[7].t0+.4],['arnt',at(7,0,.44),SC[8].t0+.3],['ribo',at(8,0,.12),T.facteur[0]+.2],['facteur',T.facteur[0]+.2,SC[10].beats[2].t0+.3]];
const actif=t=>{for(const[k,b,z]of TOURS)if(t>=b&&t<z)return[k,b,z];return['',0,0]};
function acteurs(t,al){if(al<.01)return;const g=D.g,[now]=actif(t),li=lieu(t),nom=(U<34?'':'dans le ')+(li<.5?'noyau':'cytoplasme'),cn=li<.5?'#d9ceff':'#ffc9ad';
 if(vert){const y=-(D.H-HY)/U+.86,w=D.W/U,x0=-HX/U,c=w/7;g.globalAlpha=al;g.fillStyle='#fff';g.fillRect(0,D.Y(y+.86),D.W,1.8*U);g.globalAlpha=1;
  {const x=x0+c*.5;g.globalAlpha=al;g.fillStyle=cn;D.rr(D.X(x-c*.46),D.Y(y+.76),c*.92*U,1.52*U,.25*U);g.fill();g.globalAlpha=1;mini(x,y+.24,1.42,al,t);big(li<.5?'noyau':'cytoplasme',x,y-.52,.235,al,{w:700})}
  LISTE.forEach(([n,a],i)=>{const x=x0+c*(i+1.5),k=al*seg(t,a,a+.5),h=n===now;if(h&&k>0){g.globalAlpha=k;g.fillStyle=ACT[n].c;D.rr(D.X(x-c*.46),D.Y(y+.76),c*.92*U,1.52*U,.25*U);g.fill();g.globalAlpha=1}D.place(x,y+.24,.36,al*(1-k)*.35,0);icone(n,x,y+.24,1.0,k);big(k>.3?ACT[n].m:'',x,y-.52,.27,k,{w:650})});return}
 const X=(D.W-HX)/U-2.05,W=3.75;{const x0=D.X(X-W/2-.05);g.globalAlpha=al;g.fillStyle='rgba(27,22,51,.10)';D.rr(x0-.08*U,D.H*.018,D.W,D.H*.964,.32*U);g.fill();g.fillStyle='#fff';D.rr(x0,D.H*.018,D.W,D.H*.964,.32*U);g.fill();g.globalAlpha=1}
 big('Où ?',X,3.66,.34,al,{w:750});mini(X,2.42,3.35,al,t);D.pill(nom,X,1.24,{al,size:.30,w:700,bg:cn,shadow:0});big('Les acteurs',X,.60,.34,al,{w:750});
 LISTE.forEach(([n,a],i)=>{const y=-.10-i*.735,k=al*seg(t,a,a+.5),h=n===now,x=X-W/2+.58;if(h){g.globalAlpha=al*seg(t,a,a+.3);g.fillStyle=ACT[n].c;D.rr(D.X(X-W/2+.10),D.Y(y+.345),(W-.20)*U,.69*U,.18*U);g.fill();g.globalAlpha=1}
  D.place(x,y,.24,al*(1-k)*.35,0);icone(n,x,y,.80*(.6+.4*pop((t-a)/.5)),k);big(ACT[n].k,x+.54,y+.135,.255,k,{al:'left',w:700});big(ACT[n].v,x+.54,y-.155,.235,k,{al:'left',w:500})})}
/* small cell with a ring where we are */
function mini(x,y,w,al,t){const h=w*823/1560,li=lieu(t),p=(u,v)=>[x+(u-.5)*w,y+(.5-v)*h];D.pic('cellule',x,y,w,al);const a=p(.660,.466),b=p(.30,.50),q=ez(li);D.ring(L(a[0],b[0],q),L(a[1],b[1],q)+.12*w*Math.sin(Math.PI*q),L(.125,.17,q)*w*(1+.04*Math.sin(t*4)),al,GOLD,w<2?.06:.09)}
/* name plate, upper left */
function plaque(t){const[n,a,z]=actif(t);if(!n||seul)return;const e=ACT[n],al=seg(t,a+.15,a+.55)*(1-seg(t,z-.3,z))*(1-Math.max(show(t,...T.fiche,.3),show(t,SC[6].beats[2].t0,vert?SC[7].t0+.3:SC[6].beats[5].t0+.2,.3))),g=D.g,px=Math.max(vert?15:13,.42*U),p2=Math.max(12,px*(vert?.78:.84)),X=vert?8:D.W*.0135,Y=vert?8:D.H*.024;if(al<.01)return;
 const wa=D.width(e.n,px,700),wb=D.width(e.r,p2,500),w=vert?Math.max(wa,wb)+px*1.3:wa+wb+px*1.95,h=vert?px*1.42+p2*1.35+px*.35:px*1.62;g.globalAlpha=al;g.fillStyle='rgba(27,22,51,.16)';D.rr(X,Y+px*.15,w,h,px*.6);g.fill();g.fillStyle=e.c;D.rr(X,Y,w,h,px*.6);g.fill();g.fillStyle=INK;D.text(e.n,X+px*.65,vert?Y+px*.95:Y+h/2,px,700);vert?D.text(e.r,X+px*.65,Y+px*1.42+p2*.72,p2,500):D.text(e.r,X+px*1.3+wa,Y+h/2,p2,500);g.globalAlpha=1}

/* ---- the chapters after the big picture: suite.js ---- */
/* The two chapters after the big picture: "mut", when DNA changes, and "ctrl", turning a gene on or off. Also the two pictures about the genetic code that belong to step 6.
   build.py puts this file inside creerFilm (film.js), at the line marked SUITE: it uses the same tools, the same clock at(step, sentence, f), and the same rule for the labels (write them in French, en.js has the English). */
TUBE.n=['#8f4200','#f08a24','#ffc688'];                                // a new DNA strand: orange, as in the lesson on replication
const VIOLETUV='#7c3aed',CYANX='#0e8fc4',ZONE={p:['#8a5c00','#ffb81c','#ffe391'],r:['#8f1f14','#ea5a49','#ffb9b0'],a:['#0b5f3a','#2fb375','#a9ebca'],b:['#0c5a86','#2f9fdd','#a9dcf7'],c:['#5a2f9c','#9a6be0','#d9c4fb']};
const titre=(s,al,o={})=>big(s,o.x||0,o.y??(vert?Math.min(5.2,HY/U-.55):3.62),vert?(o.sv||.48):(o.s||.58),al,{w:750,c:o.c});
/* a switch. k: 0 off, 1 on */
function inter(x,y,k,al=1,z=1,mots=1){if(al<.01)return;const g=D.g,u=D.u,w=1.2*z,h=.64*z,e=ez(k);g.globalAlpha=al;g.fillStyle=`rgb(${[158,152,176].map((a,i)=>Math.round(L(a,[18,146,84][i],e)))})`;D.rr(D.X(x-w/2),D.Y(y+h/2),w*u,h*u,h*u/2);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(D.X(x+L(-1,1,e)*(w-h)/2),D.Y(y),h*.38*u,0,7);g.fill();g.globalAlpha=1;
 if(mots){const s=(vert?.40:.36)*Math.max(z,.9);big('éteint',x,y-h/2-s*.85,s,al*seg(1-e,.5,.9),{w:700,c:'#6a6480'});big('allumé',x,y-h/2-s*.85,s,al*seg(e,.5,.9),{w:750,c:'#0d7443'})}}
/* flat DNA, letters facing. s: letters of the upper strand, from a to b, m: the place that is at x = 0. haut, bas: i => what changes for this nucleotide (dx, dy, ro, al, b, k, lk). kh, kb: kind of each strand. sh: direction of the upper strand, 1 when 5′ is on the left. hb: i => how visible is the bond of the pair */
function plat2(s,a,b,m,o={}){const S=[[],[]],Q=[];for(let i=a;i<=b;i++){const q=[0,1].map(j=>{const e=(j?o.bas:o.haut)?.(i)||{},d=j?-1:1;return{x:(i-m)*DX+(e.dx||0),y:d*R+(e.dy||0),nx:0,ny:-d,c:1,z:0,b:e.b||(j?COMP[s[i]]:s[i]),k:e.k||(j?o.kb:o.kh)||'o',lk:i>a&&e.lk!==0,ch:((i%3)+3)%3==1?d*(o.sh||1):0,al:e.al??1,ro:e.ro||0}});S[0].push(q[0]);S[1].push(q[1]);const h=o.hb?.(i)??1;if(h>0&&COMP[q[0].b]===q[1].b)Q.push([q[0],q[1],h])}return[S,Q]}
/* DNA seen from farther away: two strands that turn around each other. zones: [from, to, colour]. f: x => height of the middle line */
function adn(x0,x1,y,o={}){const al=o.al??1;if(al<.01||x1-x0<.05)return;const g=D.g,u=D.u,a=o.a||.30,p=o.p||1.30,W=o.w||.17,f=o.f||(()=>0),st=.05,N=Math.ceil((x1-x0)/st),K=2*Math.PI/p,coul=x=>{for(const[b,c,k]of o.zones||[])if(x>=b&&x<c)return ZONE[k];return TUBE.o},Z=(i,s)=>Math.sin(K*(x0+(i+.5)*st)+s*Math.PI)>=0,Y=(x,s)=>y+f(x)+a*Math.cos(K*x+s*Math.PI);g.lineCap=g.lineJoin='round';
 const passe=av=>{for(const s of[0,1])for(let i=0;i<N;){if(Z(i,s)!==av){i++;continue}const C=coul(x0+(i+.5)*st);let j=i;while(j<N&&Z(j,s)===av&&coul(x0+(j+.5)*st)===C)j++;for(const[c,w,q]of[[C[0],1,0],[C[1],.70,.05],[C[2],.20,.22]]){g.globalAlpha=al;g.strokeStyle=c;g.lineWidth=W*w*u;g.beginPath();for(let k=i;k<=j;k++){const x=x0+k*st;g[k>i?'lineTo':'moveTo'](D.X(x)-W*q*.35*u,D.Y(Y(x,s))-W*q*u)}g.stroke()}i=j}};
 passe(false);g.lineWidth=.07*u;for(let x=Math.ceil(x0*8/p)*p/8;x<x1;x+=p/8){const h=a*Math.abs(Math.cos(K*x));if(h<a*.4)continue;g.globalAlpha=al*.85;g.strokeStyle=coul(x)[1];g.beginPath();g.moveTo(D.X(x),D.Y(y+f(x)+h*.8));g.lineTo(D.X(x),D.Y(y+f(x)-h*.8));g.stroke()}passe(true);g.globalAlpha=1}
/* the DNA between two histone balls (picture nucl, w units wide), from the right end of one to the left end of the next: same thickness and same turns as in the picture, so the two meet */
const BOUTN={g:[.0047,.141],d:[-.252,.048]};                           // left and right end of the picture: height, and place of the top of the light strand (parts of w)
function lien(xa,ya,xb,yb,w,al,libre=0){if(al<.01||xb-xa<.02)return;const g=D.g,u=D.u,p=.216*w,l=xb-xa,fa=-2*Math.PI*BOUTN.d[1]*w/p,fb=-2*Math.PI*BOUTN.g[1]*w/p,K0=2*Math.PI/p,K=libre?K0:(fb-fa+2*Math.PI*Math.round((K0*l+fa-fb)/2/Math.PI))/l,f0=libre==1?fb-K0*l:fa,N=Math.max(4,Math.ceil(l/.03)),X=i=>xa+l*i/N,Y=(i,s)=>L(ya,yb,sm(i/N))+.036*w*Math.cos(f0+K*l*i/N+s*Math.PI),av=(i,s)=>Math.sin(f0+K*l*(i+.5)/N+s*Math.PI)>=0,C=[['#2c3c9e','#6f86f0','#bcc8ff'],['#17256f','#3550c8','#8da2f8']];g.lineCap=g.lineJoin='round';
 for(const f of[false,true])for(const s of[0,1])for(let i=0;i<N;){if(av(i,s)!==f){i++;continue}let j=i;while(j<N&&av(j,s)===f)j++;for(const[c,q,o]of[[0,1,0],[1,.80,.03],[2,.16,.24]]){g.globalAlpha=al;g.strokeStyle=C[s][c];g.lineWidth=.046*w*q*u;g.beginPath();for(let k=i;k<=j;k++)g[k>i?'lineTo':'moveTo'](D.X(X(k))-.046*w*o*.4*u,D.Y(Y(k,s))-.046*w*o*u);g.stroke()}i=j}g.globalAlpha=1}
/* a wavy ray from a to b. k: part already drawn */
function onde(a,b,k,al,c,t,w=.10){const g=D.g,dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),m=l*k,n=Math.ceil(m*9);if(al<.01||n<3)return;g.globalAlpha=al;g.strokeStyle=g.fillStyle=c;g.lineWidth=w*D.u;g.lineCap=g.lineJoin='round';g.beginPath();for(let i=0;i<=n;i++){const s=m*i/n,e=Math.min(1,s*1.4,Math.max(0,(m-s-.25)*1.8)),q=.17*e*Math.sin(s*7.5-t*8);g[i?'lineTo':'moveTo'](D.X(a[0]+dx/l*s-dy/l*q),D.Y(a[1]+dy/l*s+dx/l*q))}g.stroke();
 const x=a[0]+dx/l*m,y=a[1]+dy/l*m,A=Math.atan2(dy,dx);g.beginPath();g.moveTo(D.X(x+Math.cos(A)*.16),D.Y(y+Math.sin(A)*.16));for(const s of[-1,1])g.lineTo(D.X(x-Math.cos(A+s*.5)*.34),D.Y(y-Math.sin(A+s*.5)*.34));g.fill();g.globalAlpha=1}
/* an X-ray picture of a hand, h units high */
const OS=(()=>{const q=[];[[-.150,-.10,128,[.15,.115,.085]],[-.085,.015,103,[.145,.105,.075,.055]],[-.015,.03,92,[.15,.115,.085,.06]],[.055,.015,81,[.14,.105,.08,.055]],[.12,-.02,68,[.125,.08,.06,.05]]].forEach(([x,y,a,l],i)=>{const r=a*Math.PI/180;let p=[x*.72,y-.20];l.forEach((d,j)=>{const e=[p[0]+Math.cos(r)*d,p[1]+Math.sin(r)*d];q.push([p,e,j?.030-.004*j:.034]);p=[e[0]+Math.cos(r)*.022,e[1]+Math.sin(r)*.022]})});for(const[x,y]of[[-.085,-.235],[-.03,-.225],[.03,-.225],[.082,-.235],[-.055,-.285],[.0,-.28],[.055,-.285]])q.push([[x,y],[x+.008,y],.052]);q.push([[-.05,-.345],[-.062,-.47],.055],[[.045,-.345],[.055,-.47],.045]);return q})();
function radio(x,y,h,al){if(al<.01)return;const g=D.g,u=D.u*h;g.globalAlpha=al;g.fillStyle='rgba(27,22,51,.16)';D.rr(D.X(x)-.39*u,D.Y(y)-.5*u+.03*u,.78*u,u,.06*u);g.fill();g.fillStyle='#10273f';D.rr(D.X(x)-.39*u,D.Y(y)-.5*u,.78*u,u,.06*u);g.fill();g.save();g.clip();g.lineCap='round';for(const[k,w,c]of[[1.0,.055,'rgba(120,170,205,.30)'],[1,0,'#dff1fb']]){g.strokeStyle=c;for(const[p,q,r]of OS){g.lineWidth=(r+w)*u;g.beginPath();g.moveTo(D.X(x)+p[0]*u,D.Y(y)-p[1]*u);g.lineTo(D.X(x)+q[0]*u,D.Y(y)-q[1]*u);g.stroke()}}g.restore();g.globalAlpha=1}
/* a cigarette with its smoke */
function cigarette(x,y,w,al,t){if(al<.01)return;D.pic('cig',x,y,w,al);const g=D.g,u=D.u,X=x+w*.44,Y=y+w*.05;g.lineCap='round';for(let k=0;k<3;k++){g.globalAlpha=al*.34;g.strokeStyle='#7d778f';g.lineWidth=(.10+.05*k)*w*.35*u;g.beginPath();for(let i=0;i<=24;i++){const s=i/24,q=w*(.05+.055*k);g[i?'lineTo':'moveTo'](D.X(X+q*Math.sin(s*6+k*2-t*1.6)*s),D.Y(Y+s*w*.30+k*.02*w))}g.stroke()}g.globalAlpha=1}
/* benzo[a]pyrene, a product of tobacco smoke: five rings of carbon. (x,y): the ring that holds on to the G */
function benzo(x,y,r,al,ro=0){if(al<.01)return;const g=D.g,u=D.u,s3=Math.sqrt(3),q=[[0,0],[1,0],[2,0],[1,1],[2,1]].map(([a,b])=>[r*s3*(a+b/2),r*1.5*b]);tourne(x,y,ro,()=>{for(const[c,w,f]of[['#1f1b2e',.13,'#4b4660'],['#8d87a5',.045,null]])for(const[a,b]of q){g.beginPath();for(let i=0;i<6;i++){const A=Math.PI/6+i*Math.PI/3;g[i?'lineTo':'moveTo'](D.X(x+a+r*Math.cos(A)),D.Y(y+b+r*Math.sin(A)))}g.closePath();g.globalAlpha=al;if(f){g.fillStyle=f;g.fill()}g.strokeStyle=c;g.lineJoin='round';g.lineWidth=w*u*r/.3;g.stroke()}g.globalAlpha=1})}
/* a person, h units high: a child or an adult */
function perso(x,y,h,al,c='#f2a46f',c2='#5b7fe0'){if(al<.01)return;const g=D.g,u=D.u*h,X=D.X(x),Y=D.Y(y);D.pic('ombre',x+.03*h,y-.47*h,.75*h,al*.35);g.globalAlpha=al;const deg=(a,b,r)=>{const q=g.createRadialGradient(X-.10*u,Y-r*u,0,X,Y,.62*u);q.addColorStop(0,a);q.addColorStop(1,b);return q};g.fillStyle=deg('#86a5f5',c2,.12);D.rr(X-.23*u,Y-.13*u,.46*u,.60*u,.20*u);g.fill();g.fillStyle=deg('#ffd0a6',c,.42);g.beginPath();g.arc(X,Y-.31*u,.175*u,0,7);g.fill();g.globalAlpha=1}

/* ---- step 6: several words for one amino acid, and the same words for almost every living thing ---- */
function redondant(t){const v=vert,b=bords(),X0=(b.l+b.r)/2,A=f=>at(6,3,f),e=v?.86:.92,xs=X0+(v?-2.7:-3.3),xb=X0+(v?2.5:2.7),ym=v?.35:-.25,p=v?1.72:1.50;
 big(v?'Un code redondant':'Code redondant : plusieurs mots, même sens',X0,v?Math.min(5.0,b.h-.62):3.45,v?.48:.58,seg(t,A(.45),A(.58)),{w:750});
 ['U','C','A','G'].forEach((c,i)=>{const q=A([.70,.76,.82,.10][i]),k=i==3?1:seg(t,q-.1,q+.3),y=ym+(1.5-i)*p;if(k<=0)return;mot('GU',xs-e*.54,y,e*(.7+.3*pop(k)),k);tuile(c,xs+e*1.08,y,e*(.7+.3*pop(k)),k);D.arrow(xs+e*1.85,y,L(xs+e*1.85,xb-(v?1.35:1.6),.96),L(y,ym,.80),seg(t,q+.1,q+.55),INK,.10)});
 const k=1;bille('Val',xb,ym,v?1.05:1.15,k);big('valine',xb,ym-(v?1.6:1.75),v?.44:.50,k,{w:700});
 {const q=seg(t,A(.92),A(1.02));cadre(xs+e*1.08,ym,e*1.22,p*4-.12,q,GOLD);D.pill('la troisième base change',xs+(v?.6:0),ym-p*2-(v?.55:.42),{al:q,size:v?.44:.50,w:750,bg:GOLD})}}
function universel(t){const v=vert,b=bords(),X0=(b.l+b.r)/2,A=f=>at(6,4,f),e=v?.86:1.0,Y=v?[2.0,-2.1]:[1.35,-2.05];
 big('Un code presque universel',X0,v?Math.min(5.0,b.h-.62):3.45,v?.50:.58,seg(t,A(-.02),A(.10)),{w:750});
 [['une bactérie',.41],['toi',.80]].forEach(([n,f],i)=>{const k=seg(t,A(f)-.1,A(f)+.35),y=Y[i],w=v?10.4:14.4,x=X0-w/2;if(k<.01)return;card(X0,y,w,v?3.7:3.0,k);const xi=x+(v?1.9:2.5);if(i)perso(xi,y+(v?.45:.32),v?2.2:2.0,k);else D.pic('bact',xi,y+(v?.35:.15),v?3.2:4.0,k);big(n,xi,y-(v?1.35:1.12),v?.42:.42,k,{w:700});const q=seg(t,A(i?.90:.66),A(i?1.0:.76)),xm=x+(v?5.3:7.0),xa=x+(v?9.1:12.0);mot('GUG',xm,y,e,q);D.arrow(xm+e*1.85,y,xa-(v?.85:1.15),y,q,INK,.11);bille('Val',xa,y,(v?.68:.85)*pop(q),q);big('valine',xa,y-(v?1.35:1.12),v?.42:.42,q,{w:600})})}

/* ---- "mut" 0 and 1: what a mutation is, and its two kinds of causes ---- */
const AVANTM='CTCCTGAGGAGAA';                                             // HBB, around the codon of sickle cell anemia: A6 becomes T
function causes(t){const g=D.g,v=vert,A=(i,f)=>at('mut',i,f),z=v?.88:1.04,X=v?1.35:-5.25,Y=v?[3.70,1.24]:[1.28,-2.22],n0=v?1:0,n1=v?11:12,k0=seg(t,SC.mut.t0+.45,A(0,.06)),k=seg(t,A(0,.22),A(0,.36));
 titre(v?'Mutation : l’ADN change':'Une mutation : un changement dans la séquence de l’ADN',seg(t,SC.mut.t0+.4,A(0,.12)),{s:.56});
 [0,1].forEach(r=>{const al=r?k:k0;if(al<.01)return;petit(X,Y[r]+(r?(1-k)*(Y[0]-Y[1])*.9:0),z);const[S,Q]=plat2(r?AVANTM.slice(0,6)+'T'+AVANTM.slice(7):AVANTM,n0,n1,6,{});strands(S,Q,al);hud();v?big(r?'après':'avant',-5.25,Y[r],.46,al,{al:'left',w:750,c:r?'#a32318':INK}):big(r?'après':'avant',X-6.6*DX*z,Y[r]+R*z+.56,.44,al,{al:'left',w:750,c:r?'#a32318':INK})});
 cadre(X,Y[0],DX*z*1.30,2.42*z,seg(t,A(0,.14),A(0,.24)),GOLD);cadre(X,Y[1],DX*z*1.30,2.42*z,seg(t,A(0,.34),A(0,.42)),RED);
 if(!v)D.arrow(X,Y[0]-1.34*z,X,Y[1]+1.34*z,k,INK,.11);D.pill('mutation',X+(v?0:1.75),v?Y[1]+1.36*z:(Y[0]+Y[1])/2,{al:seg(t,A(0,.06),A(0,.16))*(v?k:1),size:v?.42:.50,w:750,bg:GOLD});
 const W=v?10.8:9.7,HH=v?[2.45,3.10]:[3.42,3.42],C=v?[[0,-1.20],[0,-4.12]]:[[5.45,1.42],[5.45,-2.24]];
 {const q=seg(t,A(0,.64),A(0,.76)),[x,y]=C[0],H=HH[0];card(x,y,W,H,q);if(q>0){const tx=x-W/2+.42;big('1. une erreur de copie',tx,y+H/2-(v?.44:.52),v?.46:.50,q,{al:'left',w:750});const s=v?.44:.50,cx=v?x+2.3:x-1.9,cy=v?y-.30:y-.52;D.pic('pol3',cx+s*.35,cy,6.2*s,q);petit(cx,cy,s);const e=lin(t,A(0,.70),A(0,.92))*4-4,[S,Q]=plat2('GACTGACTC',0,8,4,{sh:-1,bas:i=>i-4>e+.02?{al:0}:i==4?{b:'T',k:'n'}:{k:'n'}});strands(S,Q.filter(p=>p[1].al!==0),q);hud();cadre(cx,cy,DX*s*1.35,2.5*s,q*seg(t,A(0,.92),A(0,1.0)),RED);
   const m=q*seg(t,A(0,.94),A(0,1.04));v?big('T face à G',tx,y-.42,.44,m,{al:'left',w:700,c:'#a32318'}):D.pill('un T en face d’un G',x+2.45,y-.45,{al:m,size:.38,w:700,bg:'#ffd9d4'})}}
 {const q=seg(t,A(1,.36),A(1,.46)),[x,y]=C[1],H=HH[1];card(x,y,W,H,q);if(q>0){const tx=x-W/2+.42;big('2. un agent mutagène',tx,y+H/2-(v?.44:.52),v?.46:.50,q,{al:'left',w:750});const m=seg(t,A(1,.50),A(1,.60));v?0:big('mutagène = qui cause des mutations',tx,y+H/2-1.04,.36,m,{al:'left',w:500});
   const a=seg(t,A(1,.68),A(1,.78)),c=seg(t,A(1,.84),A(1,.93)),iy=v?y-.12:y-.28,ty=y-H/2+(v?.36:.38);D.pic('soleil',x-(v?4.1:3.45),iy,(v?1.55:1.62)*pop(a),a);radio(x-(v?2.35:1.35),iy,(v?1.42:1.46)*pop(a),a);big('rayonnement',x-(v?3.2:2.35),ty,v?.42:.42,a,{w:700});cigarette(x+(v?2.7:2.55),iy-(v?.12:.10),(v?2.7:2.9)*pop(c),c,t);big('produit chimique',x+(v?2.7:2.55),ty,v?.42:.42,c,{w:700})}}}

/* ---- "mut" 2: ultraviolet light joins two T ---- */
const UVS=[...'CTGACTCCTGAGGAGAAGTCTGCCGTTACTGCCCTG'].map(c=>COMP[c]).join(''),TT=15.5;   // HBB: the strand that is read is on top (3′ on the left), so the new strand below grows to the right
const plie=(k)=>i=>{const d=i-TT;return-.055*k*(Math.sqrt(d*d+4)-2)*(1+.0*d)};                // the helix bends on both sides of the damage
const abime=(k,p)=>i=>{const d=i-TT,q={dy:p(i)+.34*k*Math.exp(-d*d/2.2)};if(Math.abs(d)<.6){q.dx=-Math.sign(d)*.10*k;q.ro=-Math.sign(d)*.24*k}return q};
const soude=(k,dy)=>{if(k<.02)return;const g=D.g;g.globalAlpha=k;g.lineCap='round';for(const[c,w]of[['#fff',.20],[ORANGE,.12]])for(const s of[-1,1]){g.strokeStyle=c;g.lineWidth=w*D.u;g.beginPath();g.moveTo(D.X(-.20*k),D.Y(R-.40+dy+s*.15));g.lineTo(D.X(.20*k),D.Y(R-.40+dy+s*.15));g.stroke()}g.globalAlpha=1};
function uv(t){const g=D.g,v=vert,A=f=>at('mut',2,f),z=v?1.06:1.24,X=v?0:.6,Y=v?-.9:-.95,ra=seg(t,A(.02),A(.24)),li=seg(t,A(.26),A(.38)),pl=seg(t,A(.50),A(.66)),co=seg(t,A(.70),A(.78)),p=plie(pl),bord=Math.ceil(D.W/U/2/z/DX)+2;
 titre('Les ultraviolets (UV)',seg(t,SC.mut.beats[2].t0+.3,A(.08)));
 const S0=[X-(v?3.3:7.4),v?3.1:2.05];D.pic('halo',...S0,(v?4.6:5.2),.7);D.pic('soleil',...S0,(v?2.7:3.1)*(1+.012*Math.sin(t*3)),1);
 const cible=[X,Y+(R+.55)*z];for(const s of[-1,0,1]){const a=[S0[0]+(v?1.35:1.75),S0[1]-.35-s*.32],q=[cible[0]+s*.30-(v?.25:.45),cible[1]+.06];onde(a,q,ra,seg(t,A(.0),A(.06))*(1-seg(t,A(.40),A(.52))),VIOLETUV,t+s*.3,.085)}
 const e=L(-3,14,lin(t,A(.70),A(.84))),er=seg(t,A(.90),A(.98));petit(X,Y,z);
 if(co>0)D.pic('pol3',(e+.6-TT)*DX,p(e)-.02,6.4,co);
 const[S,Q]=plat2(UVS,Math.max(0,Math.floor(TT-bord)),Math.min(35,Math.ceil(TT+bord)),TT,{sh:-1,haut:abime(Math.max(li*.5,pl),p),bas:i=>({dy:p(i)-2.8*co,al:1-co}),hb:i=>(Math.abs(i-TT)<.6?1-li:1)*(1-co)});strands(S,Q,1);
 if(co>0){const n=[];for(let i=Math.max(0,Math.floor(TT-bord));i<=14;i++)if(i<=e)n.push({x:(i-TT)*DX,y:-R+p(i),nx:0,ny:1,c:1,z:0,b:COMP[UVS[i]],k:'n',lk:n.length>0,ch:i%3==1?1:0,al:1});if(er>0)n.push({x:(15-TT)*DX,y:-R+p(15)-.10-(1-er)*.8,nx:0,ny:1,c:1,z:0,b:'G',k:'n',lk:true,ch:0,al:er});const h=n.filter(q=>q.b!=='G'||true).map((q,i)=>[S[0].find(r=>Math.abs(r.x-q.x)<.02),q,1]).filter(([a,b])=>a&&COMP[a.b]===b.b);strands([n],h,co)}
 soude(li,.17*li+.17*pl);hud();
 {const q=show(t,A(.30),A(.72),.35);D.pill('deux T soudés',X+(v?1.9:2.6),cible[1]+(v?1.45:1.25),{al:q,size:v?.48:.56,w:750,bg:'#ffd3b3'});big('un dimère de thymines',X+(v?1.9:2.6),cible[1]+(v?.72:.45),v?.40:.40,show(t,A(.40),A(.72),.35),{w:600})}
 D.pill('l’hélice se déforme',X+(v?0:3.6),Y-(v?2.4:2.1)*z*.92,{al:show(t,A(.56),A(.72),.3),size:v?.46:.52,w:700});
 {const q=seg(t,A(.80),A(.88)),x=X+(e+.6-TT)*DX*z;D.pill('ADN polymérase',v?-1.6:x-1.4,Y-(v?2.55:2.35)*z*.95,{al:seg(t,A(.74),A(.82)),size:v?.42:.46,w:700,bg:'#d5cbfb'});D.pill('la copie bloque…',X+(v?1.5:2.3),cible[1]+(v?1.45:1.25),{al:q,size:v?.48:.56,w:750,bg:RED,fg:'#fff'});cadre(X+(15-TT)*DX*z,Y+.05,DX*z*1.25,2.7*z,er,RED);D.pill('… ou se trompe',X+(v?2.6:4.9),Y-(v?.55:.55)*z,{al:er,size:v?.46:.52,w:750,bg:'#ffd9d4'})}}

/* ---- "mut" 3: X-rays, and a chemical in tobacco smoke ---- */
function rayonsFumee(t){const g=D.g,v=vert,A=f=>at('mut',3,f),W=v?10.8:9.9,H=v?5.35:7.3,C=v?[[0,2.85],[0,-2.85]]:[[-5.2,0],[5.2,0]],z=v?.98:1.02;
 {const[x,y]=C[0],k=seg(t,SC.mut.beats[3].t0+.3,A(.04)),c=seg(t,A(.18),A(.27)),yd=y-(v?.58:1.05);card(x,y,W,H,k);if(k>0){radio(x-W/2+(v?1.15:1.45),y+H/2-(v?1.18:1.65),v?1.85:2.6,k);big('rayons X',x+(v?-.6:-.1),y+H/2-(v?.75:.85),v?.56:.62,k,{w:750});
   const s=.36*c,a=[x-W/2+(v?1.95:2.6),y+H/2-(v?1.3:1.9)],b=[x,yd+R*z+.05],q=seg(t,A(.05),A(.18)),al=seg(t,A(.05),A(.09))*(1-seg(t,A(.34),A(.42)));if(al>0){for(const[c2,w]of[['rgba(14,143,196,.28)',.34],[CYANX,.12]]){g.globalAlpha=al;g.strokeStyle=c2;g.lineWidth=w*U;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(D.X(a[0]),D.Y(a[1]));g.lineTo(D.X(L(a[0],b[0],q)),D.Y(L(a[1],b[1]-2.0*z*c,q)));g.stroke()}g.globalAlpha=1}
   for(const s2 of[-1,1]){petit(x+s2*s,yd-.10*c,z);const f=()=>{const[S,Q]=plat2(AVANTM,s2<0?(v?1:0):6,s2<0?5:(v?11:12),5.5,{});strands(S,Q,k)};tourne(0,0,-s2*.13*c,f);hud()}
   D.land(x,yd,(t-A(.20))/.9,CYANX,1.3);D.pill('les deux brins sont cassés',x,yd-(v?1.62:2.0),{al:seg(t,A(.27),A(.35)),size:v?.44:.50,w:700,bg:'#ffd9d4'})}}
 {const[x,y]=C[1],k=seg(t,A(.36),A(.44)),yd=y-(v?.58:1.05),mo=seg(t,A(.56),A(.74)),co=lin(t,A(.80),A(.98)),e=co*9-1;card(x,y,W,H,k);if(k>0){cigarette(x-W/2+(v?1.95:2.2),y+H/2-(v?1.35:1.85),v?2.7:3.3,k,t);big('fumée du tabac',x+(v?2.45:2.25),y+H/2-(v?.50:.85),v?.48:.56,k,{w:750});
   petit(x,yd,z);const s='TCAGACGTC',m=v?4:4,a=v?0:-0,[S,Q]=plat2(s,0,8,3,{sh:-1,bas:i=>i>e?{al:0}:i==3?{b:'A',k:'n'}:{k:'n'}});strands(S,Q.filter(q=>q[1].al!==0),k);
   // the molecule comes from the smoke and holds on to the G
   const M=[0+.05,R+.72],D0=[(-W/2+(v?3.3:3.8))/z,(H/2-(v?1.05:1.4)+(v?.58:.95))/z],bx=L(D0[0],M[0],mo),by=L(D0[1],M[1],mo)+.5*Math.sin(Math.PI*mo),am=k*seg(t,A(.42),A(.52));attache([0,R-.36],[M[0],M[1]-.1],k*seg(t,A(.72),A(.78)),.15);benzo(bx,by,.27,am,L(1.2,.15,mo));D.land(0,R-.1,(t-A(.74))/.9,ORANGE,1);hud();
   D.pill('collé à un G',x+(v?3.4:3.15),yd+(v?1.62:2.05),{al:show(t,A(.74),A(1.6),.3),size:v?.44:.44,w:700});const er=seg(t,A(.93),A(1.0));cadre(x,yd-.02,DX*z*1.30,2.45*z,er,RED);D.pill('mal lu : A au lieu de C',x,yd-(v?1.62:2.0),{al:er,size:v?.44:.50,w:700,bg:'#ffd9d4'})}}}

/* ---- "mut" 4: most damage is repaired. What is missed, then copied, stays for good ---- */
function reparer(t){const g=D.g,v=vert,A=f=>at('mut',4,f),fin=seg(t,A(.40),A(.46));
 if(fin<1){const z=v?1.06:1.20,Y=v?.3:-.85,X=v?0:.6,p0=1-seg(t,A(.14),A(.24)),p=plie(p0),cu=seg(t,A(.05),A(.15)),nu=lin(t,A(.17),A(.33)),e=18.5-nu*7,bord=Math.ceil(D.W/U/2/z/DX)+2,al=1-fin;
  petit(X,Y,z);const cx=(e-TT)*DX,pk=al*seg(t,A(.14),A(.20))*(1-seg(t,A(.33),A(.40)));D.pic('pol1',cx,.0,5.4,pk);
  const h=abime(p0,p),[S,Q]=plat2(UVS,Math.max(0,Math.floor(TT-bord)),Math.min(35,Math.ceil(TT+bord)),TT,{sh:-1,haut:i=>{const q=h(i),d=i>=13&&i<=18;if(d)return i>=e?{k:'n',dy:p(i),lk:1}:{al:0};if(i==19&&e>18.4||i==12)return{...q,lk:i==12?1:0};return q},bas:i=>({dy:p(i)}),hb:i=>i>=13&&i<=18?(i>=e?1:0):1});strands(S,Q,al);
  if(cu<1){const[S2]=plat2(UVS,13,18,TT,{sh:-1,haut:i=>{const q=h(i);return{...q,dy:q.dy+2.6*cu}}});strands([S2[0]],[],al*(1-seg(cu,.55,1)));petit(X,Y+2.6*cu*z,z);soude(al*(1-seg(cu,.4,.8)),.34);petit(X,Y,z)}
  {const q=seg(t,SC.mut.beats[4].t0+.2,A(.04)),o=1-seg(t,A(.13),A(.20));D.pic('nuc',2.2+(1-q)*3+2.4*(1-o),R+1.30+(1-q)*1.5+1.6*(1-o),2.5,al*q*o)}hud();
  titre('Des enzymes réparent l’ADN',al*seg(t,SC.mut.beats[4].t0+.25,A(.02)));D.pill('la partie abîmée est coupée',X,Y-(v?2.6:2.35)*z*.95,{al:al*show(t,A(.02),A(.17),.25),size:v?.46:.52,w:700});D.pill('puis refaite, d’après l’autre brin',X,Y-(v?2.6:2.35)*z*.95,{al:al*show(t,A(.18),A(.40),.25),size:v?.44:.52,w:700,bg:'#c6ecff'});coche(X+(v?0:.2),Y+(R+1.0)*z,.62,al*seg(t,A(.32),A(.36)))}
 if(fin>0){titre('Un dégât oublié, puis copié',fin);const w=v?10.8:6.3,h=v?2.75:5.75,P_=v?[[0,3.10],[0,-.15],[0,-3.40]]:[[-6.95,.02],[0,.02],[6.95,.02]],z=v?.74:1.0;
  [['dégât oublié',A(.44),'','G','C'],['une copie',A(.63),'A face au G abîmé','G','A'],['une autre copie',A(.78),'T face à ce A','T','A']].forEach(([n,q,s,a,c],i)=>{const k=fin*seg(t,q-.1,q+.35),[x,y]=P_[i];if(k<.01)return;card(x,y,w,h,k,i==2?'#fff1c9':'#fff');v?big(n,x-w/2+.4,y+.75,.46,k,{al:'left',w:750}):big(n,x,y+h/2-.52,.50,k,{w:750});if(s)v?big(s,x-w/2+.4,y-.05,.40,k,{al:'left',w:500}):big(s,x,y-h/2+.52,.42,k,{w:600});
   const cx=v?x+2.55:x,cy=v?y-.34:y-.42;petit(cx,cy,z);const s5='AC'+a+'TC',[S,Q]=plat2(s5,0,4,2,{sh:-1,kh:i==2?'n':'o',kb:i==1?'n':'o',haut:j=>({}),bas:j=>j==2?{b:c}:{}});strands(S,Q,k);if(i<2){attache([0,R-.36],[.05,R+.52],k,.13);benzo(.05,R+.62,.20,k,.15)}hud();if(i)cadre(cx,cy,DX*z*1.30,2.42*z,k*seg(t,q+.35,q+.7),i==2?GOLD:RED);
   if(i<2){const q2=seg(t,[A(.63),A(.78)][i]-.25,[A(.63),A(.78)][i]+.15)*fin;v?D.arrow(x-3.9,y-h/2+.05,x-3.9,y-h/2-.50,q2,INK,.12):D.arrow(x+w/2+.02,y,x+w/2+.62,y,q2,INK,.12)}});
  D.pill(v?'mutation permanente : G est devenu T':'mutation permanente : G–C est devenu T–A',0,v?-5.35:-3.52,{al:seg(t,A(.86),A(.95)),size:v?.42:.52,w:750,bg:GOLD})}}

/* ---- "mut" 5 to 7: the same gene, with one base changed. The chain that comes out ---- */
const NORMALE=['Met','Val','His','Leu','Thr','Pro','Glu','Glu','Lys'];
function comparerM(t){const g=D.g,v=vert,A=(i,f)=>at('mut',i,f),W=v?10.8:20.2,H=v?2.42:1.60,Y=v?[3.65,1.08,-1.49,-4.06]:[2.22,.48,-1.26,-3.0],e=v?.56:.72;
 titre('Quel effet sur la protéine ?',seg(t,SC.mut.beats[5].t0+.3,A(5,.10)),{sv:.50});
 [['normal','début de l’hémoglobine','GAG',null,SC.mut.beats[5].t0+.4,''],['silencieuse','même acide aminé','GAA',2,A(6,.05),'Glu'],['faux-sens','un autre acide aminé','GUG',1,A(6,.56),'Val'],['non-sens','la chaîne s’arrête trop tôt','UAG',0,A(7,.06),null]].forEach(([n,s,c,j,q0,aa],r)=>{const k=seg(t,q0,q0+.45),y=Y[r],x0=-W/2;if(k<.01)return;card(0,y,W,H,k,r==0?'#fff':r==1?'#e2f6ea':r==2?'#fff0d6':'#ffe3df');
  const kn=r?seg(t,[0,A(6,.40),A(6,.90),A(7,.80)][r],[0,A(6,.48),A(6,.98),A(7,.90)][r]):1,ks=r?seg(t,[0,A(6,.20),A(6,.74),A(7,.44)][r],[0,A(6,.30),A(6,.84),A(7,.56)][r]):1;
  v?(big(n,x0+.35,y+.80,.46,kn,{al:'left',w:800}),big(s,x0+W-.35,y+.80,.36,ks,{al:'right',w:500})):(big(n,x0+.42,y+(s?.26:0),.52,kn,{al:'left',w:800}),big(s,x0+.42,y-.34,.36,ks,{al:'left',w:500}));
  const xt=v?x0+1.25:-3.35,yt=v?y-.36:y;mot(c,xt,yt,e,k);if(j!=null)cadre(xt+(j-1)*e*1.08,yt,e*1.12,e*1.36,k*seg(t,q0+.3,q0+.7),RED);else{const p=show(t,A(5,.44),A(5,1.25),.3),m=Math.floor((t-A(5,.44))/.55)%3;cadre(xt+(m-1)*e*1.08,yt,e*1.12,e*1.36,p,GOLD)}
  const xb=v?x0+3.05:-.95,pb=v?.875:1.26,rb=v?.375:.50;D.arrow(xt+e*1.75,yt,xb-rb-(v?.10:.18),yt,k,INK,v?.08:.10);const kb=r?seg(t,[0,A(6,.18),A(6,.70),A(7,.42)][r],[0,A(6,.30),A(6,.84),A(7,.56)][r]):seg(t,A(5,.10),A(5,.30)),N=9;
  for(let i=1;i<N;i++){const f=r==3&&i>=6?0:1;if(f)attache([xb+(i-1)*pb,yt],[xb+i*pb,yt],kb,.13)}
  for(let i=0;i<N;i++){const x=xb+i*pb;if(r==3&&i==6){const q=kb;if(q>0){g.globalAlpha=q;g.fillStyle=RED;g.beginPath();for(let m=0;m<8;m++){const a=Math.PI/8+m*Math.PI/4;g[m?'lineTo':'moveTo'](D.X(x+rb*1.12*Math.cos(a)),D.Y(yt+rb*1.12*Math.sin(a)))}g.closePath();g.fill();g.globalAlpha=1;big('arrêt',x,yt,rb*.62,q,{w:750,c:'#fff'})}}else if(r==3&&i>6)D.place(x,yt,rb*.82,kb*.55,0);else bille(r==2&&i==6?'Val':NORMALE[i],x,yt,rb*(r&&i==6?pop(kb):1),kb)}
  if(r==1||r==2)D.ring(xb+6*pb,yt,rb*1.28,seg(t,[0,A(6,.24),A(6,.78)][r],[0,A(6,.32),A(6,.86)][r]),r==1?GREEN:ORANGE,.08)});
 D.pill('mutation ponctuelle : un seul point change',0,v?1.6:-.2,{al:show(t,A(5,.76),SC.mut.beats[6].t0+.3,.35),size:v?.44:.56,w:750,bg:GOLD})}

/* ---- "mut" 8: one base is lost, and all the groups of three move ---- */
function decaler(t){const g=D.g,v=vert,A=f=>at('mut',8,f),z=v?.98:1.14,SEQM='GUGCAUCUGACUCCUGAGGAGAAGUCUGCCGUUACUGCC',c0=v?4:3,nc=v?5:7,perdu=16,X=0,Y=v?-.5:-1.15,p=seg(t,A(.10),A(.24)),d=seg(t,A(.36),A(.60)),m0=c0*3+(nc*3-1)/2,xc=i=>(i-m0)*DX*z;
 titre('Une base en moins',seg(t,SC.mut.beats[8].t0+.3,A(.06)));
 petit(X,Y,z);for(let c=c0;c<c0+nc;c++){g.globalAlpha=1;g.fillStyle=COD[c%2];D.rr(D.X((3*c-m0-.47)*DX),D.Y(1.20),2.94*DX*D.u,1.52*D.u,.18*D.u);g.fill()}
 const bord=Math.ceil(D.W/U/2/z/DX)+2,s=[],q=[];for(let i=0;i<SEQM.length;i++){if(i==perdu)continue;const dx=i>perdu?-d:0,x=(i+dx-m0)*DX;s.push({x,y:0,nx:0,ny:1,c:1,z:0,b:SEQM[i],k:'r',lk:s.length>0&&!(i==perdu+1&&p>0&&d<.98),ch:0,al:1})}strands([s],[],1);if(p<1||d<1){strands([[{x:(perdu-m0)*DX,y:-2.2*p,nx:0,ny:1,c:1,z:0,b:SEQM[perdu],k:'r',lk:false,ch:0,al:1-seg(p,.55,1)}]],[],1)}hud();
 cadre(X+xc(perdu),Y+.42*z,DX*z*1.2,1.55*z,show(t,A(.05),A(.24),.25),RED);D.pill('une base perdue',X+xc(perdu)+(v?1.4:2.6),Y-1.5*z,{al:show(t,A(.12),A(.42),.25),size:v?.46:.52,w:700,bg:'#ffd9d4'});
 // the chain, before and after
 const av=['Thr','Pro','Glu','Glu','Lys','Ser','Ala'],ap=['Thr','Pro','Gly','Arg','Ser','Leu','Pro'],h=Y+1.2*z;for(let c=c0;c<c0+nc;c++){const x=X+xc(3*c+1),y=h+(v?1.35:1.45),j=c-5,n=j>=0,k=n?seg(t,A(.52)+j*.13,A(.52)+j*.13+.4):0,o=n?1-seg(t,A(.40)+j*.05,A(.40)+j*.05+.3):1;D.arrow(x,h+.10,x,y-(v?.62:.70),1,'#8a84a0',.08);if(o>0)bille(av[c-3],x,y+(1-o)*.5,v?.52:.60,o);if(k>0){bille(ap[c-3],x,y+(1-k)*.6,(v?.52:.60)*pop(k),Math.min(1,k*2));D.ring(x,y,(v?.52:.60)*1.22,k,RED,.07)}}
 {const a=X+xc(15)-.25*z,b2=X+xc(3*(c0+nc)-1)+.25*z,q2=seg(t,A(.56),A(.66));accolade(a,b2,Y-.62*z,.2,q2,RED);big(v?'tous les codons suivants changent':'tous les codons suivants changent',(a+b2)/2,Y-.62*z-.48,v?.40:.48,q2,{w:700,c:'#a32318'})}
 D.pill('décalage du cadre de lecture',0,v?Y-3.1:-3.35,{al:seg(t,A(.74),A(.84)),size:v?.50:.58,w:750,bg:GOLD});big('cadre de lecture = les groupes de trois bases',0,v?Y-4.0:2.98,v?.40:.42,seg(t,A(.90),A(1.0)),{w:500})}

/* ---- "mut" 9: a body cell, or an egg or sperm cell ---- */
function transmettre(t){const g=D.g,v=vert,A=f=>at('mut',9,f),W=v?10.8:9.9,H=v?5.35:7.3,C=v?[[0,2.85],[0,-2.85]]:[[-5.2,0],[5.2,0]];
 const eclat=(x,y,s,al)=>{if(al<.01)return;g.globalAlpha=al;g.fillStyle=GOLD;g.strokeStyle='#fff';g.lineWidth=.05*U;g.beginPath();for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,r=s*(i%2?.45:1);g[i?'lineTo':'moveTo'](D.X(x+r*Math.cos(a)),D.Y(y+r*Math.sin(a)))}g.closePath();g.fill();g.stroke();g.globalAlpha=1};
 {const[x,y]=C[0],k=seg(t,SC.mut.beats[9].t0+.3,A(.06)),m=seg(t,A(.24),A(.32)),c=seg(t,A(.33),A(.46));card(x,y,W,H,k);if(k>0){big('cellule du corps',x,y+H/2-(v?.62:.72),v?.52:.56,k,{w:750});const yy=y+(v?.22:.12),xa=x-W/2+(v?1.9:2.0),xb=x+W/2-(v?2.6:2.9);D.pic('celk',xa,yy,v?2.4:2.7,k);eclat(xa+.05,yy+.02,.34*pop(m),m);D.arrow(xa+(v?1.45:1.6),yy,xb-(v?1.9:2.1),yy,c,INK,.12);[[0,.95],[-.95,.25],[.95,.30],[-.55,-.80],[.50,-.75],[0,.10]].forEach(([a,b],i)=>{const q=seg(c,.15+i*.12,.45+i*.12);D.pic('celc',xb+a*(v?.84:1.1),yy+b*(v?.84:1.2),(v?1.48:2.0)*pop(q),q)});D.pill('peut mener à un cancer',x,y-H/2+(v?.98:1.25),{al:seg(t,A(.40),A(.47)),size:v?.44:.48,w:700,bg:'#ffd9d4'});big('pas transmise aux enfants',x,y-H/2+(v?.36:.48),v?.40:.40,seg(t,A(.92),A(1.0)),{w:600})}}
 {const[x,y]=C[1],k=seg(t,A(.48),A(.55)),s=seg(t,A(.64),A(.72)),c=seg(t,A(.84),A(.95));card(x,y,W,H,k);if(k>0){big('ovule ou spermatozoïde',x,y+H/2-(v?.62:.72),v?.50:.54,k,{w:750});const yy=y+(v?.12:.12),xa=x-W/2+(v?2.1:2.3),xb=x+W/2-(v?2.1:2.3);D.pic('ovule',xa,yy+(v?.35:.75),v?2.0:2.3,k);eclat(xa+.18,yy+(v?.50:.92),.26,k*seg(t,A(.60),A(.66)));D.pic('sperm',xa,yy-(v?1.15:1.35),v?2.4:2.9,s);eclat(xa+(v?.82:1.0),yy-(v?1.13:1.33),.22,s);D.arrow(xa+(v?1.6:1.9),yy,xb-(v?1.0:1.2),yy,c,INK,.12);perso(xb,yy+.1,v?2.7:3.3,c);eclat(xb,yy-(v?.35:.42),.30,c);D.pill('peut passer à l’enfant',x,y-H/2+(v?.98:1.25),{al:seg(t,A(.86),A(.95)),size:v?.44:.48,w:700,bg:GOLD});big('alors, toutes ses cellules l’ont',x,y-H/2+(v?.36:.48),v?.40:.40,seg(t,A(.96),A(1.05)),{w:600})}}}

/* ---- "mut" 10: some mutations are useful ---- */
function utile(t){const v=vert,A=f=>at('mut',10,f),k=seg(t,SC.mut.beats[10].t0+.3,A(.10)),X=v?0:-3.4,Y=v?1.2:-.35,m=seg(t,A(.80),A(.92));titre('Une mutation peut être nuisible, sans effet ou utile',k,{s:.56,sv:.40});
 D.pic('halo',X,Y,v?7.5:8.2,.8*seg(t,A(.42),A(.55)));D.pic('lait',X,Y,v?4.0:4.5,k);const x=v?0:4.4,y=v?[-2.6,-3.75,-4.75]:[1.35,-.35,-1.75];D.pill('une mutation utile',x,y[0],{al:seg(t,A(.42),A(.52)),size:v?.54:.64,w:750,bg:'#bdeccf'});big(v?'digérer le lait à l’âge adulte':'digérer le lait à l’âge adulte',x,y[1],v?.46:.50,seg(t,A(.66),A(.76)),{w:700});big('le gène de la lactase reste allumé',x,y[2],v?.42:.44,m,{w:500})}

/* ---- "ctrl" 0, 1 and 11: the same DNA in two cells, but not the same genes turned on ---- */
const GENES=[['synapsine','b'],['albumine','a'],['ribosome','c'],['insuline','p']],ALLUME=[[1,0,1,0],[0,1,1,0]];   // synapsin: neurons. albumin: liver. ribosome: every cell. insulin: only some cells of the pancreas
function cellules(t){const g=D.g,v=vert,fin=t>=SC.ctrl.beats[11].t0,A=(i,f)=>at('ctrl',i,f),W=v?10.8:10.0,H=v?5.15:6.45,C=v?[[0,2.10],[0,-3.15]]:[[-5.15,-.27],[5.15,-.27]],k=fin?1:seg(t,SC.ctrl.t0+.45,A(0,.10)),n=fin?1:seg(t,A(0,.44),A(0,.56)),ad=fin?1:seg(t,A(0,.24),A(0,.36)),on=fin?1:seg(t,A(0,.76),A(0,.92)),e=fin?0:show(t,A(1,.16),A(1,.40),.4),u=fin?0:seg(t,A(1,.46),A(1,.60));
 if(fin)titre(v?'Même ADN, autres gènes allumés':'Même ADN, mais pas les mêmes gènes allumés',seg(t,A(11,.0),A(11,.12)));else{titre('Même ADN',ad*(1-seg(t,A(0,.80),A(0,.90))));titre(v?'… mais pas les mêmes gènes':'Même ADN, mais pas les mêmes gènes',seg(t,A(0,.86),A(0,.98))*(1-seg(t,A(1,.60),A(1,.70))));D.pill('régulation des gènes',0,v?Math.min(5.2,HY/U-.55):3.60,{al:seg(t,A(1,.76),A(1,.86)),size:v?.52:.60,w:750,bg:GOLD})}
 ['neurone','foie'].forEach((im,c)=>{const[x,y]=C[c],xi=v?x-(c?3.75:1.15):x-(c?3.1:.4),yi=v?y+H/2-1.15:y+H/2-1.50,q=fin?1:Math.max(k*.999,0);card(x,y,W,H,k);if(k<.01)return;D.pic(im,xi,yi,(c?(v?2.05:2.6):(v?3.3:4.5))*(1+.03*Math.sin(Math.PI*n)*(1-n)),k);v?big(c?'cellule du foie':'neurone',x+W/2-.4,y+H/2-.62,.50,k,{al:'right',w:750}):big(c?'cellule du foie':'neurone',c?x+W/2-.45:x+W/2-.45,y+H/2-.60,.50,k,{al:'right',w:750});
  const yd=v?y-.08:y-.42,L0=x-W/2+.35,pas=(W-.7)/4,z=GENES.map(([,q],i)=>[L0+pas*(i+.14),L0+pas*(i+.86),q]);z.forEach(([a,b,q],i)=>{g.globalAlpha=k*ad*.85;g.fillStyle={a:'#d3f3e2',b:'#d2ebfa',c:'#e8dcfb',p:'#ffefc4'}[q];D.rr(D.X(a-.06),D.Y(yd+.52),(b-a+.12)*U,1.04*U,.2*U);g.fill()});g.globalAlpha=1;adn(L0-.05,x+W/2-.30,yd,{al:k*ad,zones:z,a:.27,p:1.18});
  GENES.forEach(([nm],i)=>{const gx=L0+pas*(i+.5),a=ALLUME[c][i];big(nm,gx,yd-(v?.86:.92),v?.38:.38,k*ad,{w:650});inter(gx,yd-(v?1.45:1.75),a*on,k*Math.min(1,on*2.5),v?.95:1.12,1);if(!fin&&a){const r=v?.24:.27;if(e>.01){D.ball('P',gx-.0,yd+.98,r*.01,0);D.pill('ATP',gx,yd+(v?.86:.96),{al:k*e,size:v?.36:.38,w:750,bg:'#cfe4ff',min:11})}if(u>.01)D.pill('protéine',gx,yd+(v?.86:.96),{al:k*u,size:v?.36:.36,w:700,bg:'#ffd9b8',min:11})}})});
 if(!fin&&!v)big('allumé = exprimé : la cellule fabrique la protéine',0,-3.86,.36,u,{w:600})}

/* ---- "ctrl" 2 to 6: the lac operon ---- */
const ZL=()=>vert?{prom:[-5.35,-3.30],op:[-3.15,-1.80],Z:[-1.50,1.15],Y:[1.40,3.30],A:[3.55,5.15]}:{prom:[-8.0,-5.3],op:[-5.05,-3.05],Z:[-2.6,1.9],Y:[2.25,5.15],A:[5.5,8.0]};
function operon(t){const g=D.g,v=vert,b=bords(),A=(i,f)=>at('ctrl',i,f),Q=ZL(),mid=k=>(Q[k][0]+Q[k][1])/2,yd=v?-1.35:-1.35,z3=seg(t,A(3,.02),A(3,.18)),s=v?.62:.80,Tb=SC.ctrl.beats;
 // the bacterium, and its DNA seen larger
 {const k=seg(t,Tb[2].t0+.3,A(2,.08)),p=seg(t,A(3,.30),A(3,.44)),x=v?-3.05:-6.6,y=v?3.35:1.75,w=v?4.4:6.2,q=1-seg(t,Tb[4].t0,Tb[4].t0+.5);g.globalAlpha=.34*k*q;g.fillStyle='#fff';g.beginPath();g.moveTo(D.X(x+w*.02),D.Y(y));g.lineTo(D.X(x+w*.38),D.Y(y));g.lineTo(D.X(Q.A[1]+.3),D.Y(yd+.55));g.lineTo(D.X(Q.prom[0]-.3),D.Y(yd+.55));g.closePath();g.fill();g.globalAlpha=1;
  D.pic('bact',L(x,v?-3.95:-8.45,1-q),L(y,v?4.55:3.35,1-q),L(w,v?2.5:3.0,1-q),k);if(q>0){g.globalAlpha=k*q*.9;g.strokeStyle='#23409f';g.lineWidth=.05*U;g.beginPath();for(let i=0;i<=80;i++){const a=i/80*2*Math.PI,r=1+.22*Math.sin(a*5)+.12*Math.cos(a*8);g[i?'lineTo':'moveTo'](D.X(x+w*(.20+.105*r*Math.cos(a))),D.Y(y+w*.062*r*Math.sin(a)))}g.stroke();g.globalAlpha=1}
  big('bactérie',x+w*(v?-.10:.20),y+(v?1.15:1.35),v?.44:.46,k*(1-seg(t,Tb[3].t0+.1,Tb[3].t0+.5)),{w:700});big('bactérie E. coli',x+w*(v?.0:.20),y+(v?1.15:1.35),v?.44:.46,p*q,{w:700})}
 // the piece of DNA: promoter, operator, three genes
 const kg=seg(t,A(2,.14),A(2,.30)),kp=seg(t,A(2,.60),A(2,.72)),ko=seg(t,A(4,.40),A(4,.48)),zones=[[...Q.Z,'b'],[...Q.Y,'a'],[...Q.A,'c']];if(kp>.5)zones.push([...Q.prom,'p']);if(ko>.5)zones.push([...Q.op,'r']);
 for(const[q,c,k]of[[Q.Z,'#cfeafb',kg],[Q.Y,'#cdf1de',kg],[Q.A,'#e6d9fb',kg],[Q.prom,'#ffe9ae',kp],[Q.op,'#ffcfc8',ko]]){g.globalAlpha=k;g.fillStyle=c;D.rr(D.X(q[0]-.05),D.Y(yd+.60),(q[1]-q[0]+.10)*U,1.20*U,.22*U);g.fill()}g.globalAlpha=1;
 adn(b.l-.2,b.r+.2,yd,{al:seg(t,A(2,.02),A(2,.16)),zones,a:.31,p:1.32,w:.18});
 const ny=yd-(v?1.02:1.12),st=v?.42:.46;big('promoteur',mid('prom'),ny,v?.38:st,kp,{w:700,c:'#8a5c00'});big('opérateur',mid('op')+(v?.05:0),ny-(v?.52:0),v?.38:st,ko,{w:700,c:'#a32318'});
 ['gène 1','gène 2','gène 3'].forEach((n,i)=>big(n,mid('ZYA'[i]),ny,st,kg*(1-z3),{w:650}));['lacZ','lacY','lacA'].forEach((n,i)=>big(n,mid('ZYA'[i]),ny,st,z3,{w:700}));
 {const k=seg(t,A(6,.26),A(6,.40))*(v?1:1);big(v?'coupe':'coupe le lactose',mid('Z'),ny-.55,v?.38:.36,k,{w:500});big(v?'fait entrer':'fait entrer le lactose',mid('Y'),ny-.55,v?.38:.36,k,{w:500})}
 {const q=show(t,A(2,.84),Tb[4].t0+.3,.35),y=yd-(v?1.62:1.70);accolade(Q.prom[0],Q.A[1],y,.22,q);D.pill(t<Tb[3].t0+.2?'un opéron':'l’opéron lac',0,y-(v?.62:.58),{al:q,size:v?.52:.56,w:750,bg:GOLD})}
 D.pill('un seul promoteur',mid('prom')+(v?1.4:1.0),yd+(v?1.25:1.35),{al:show(t,A(2,.64),A(2,1.2),.3),size:v?.42:.48,w:700});
 // lactose, the sugar in milk
 {const k=show(t,A(3,.66),Tb[4].t0+.35,.35),x=v?3.35:5.6,y=v?3.3:1.95;D.pic('lac',x,y,(v?3.6:4.3)*pop(k),k);big('lactose',x,y+(v?1.25:1.35),v?.50:.54,k,{w:750});big('galactose',x-(v?.95:1.15),y-(v?1.0:1.15),v?.36:.38,k,{w:500});big('glucose',x+(v?1.0:1.15),y-(v?1.0:1.15),v?.36:.38,k,{w:500});const m=seg(t,A(3,.82),A(3,.94))*k;D.pic('lait',v?.30:2.1,y,(v?1.15:1.6)*pop(m),m)}
 if(t<Tb[4].t0)return;
 // the state of the operon: sugar or not, on or off
 const TI=[A(4,.04),A(5,.02),A(6,.66),A(9,0)],et_=t<TI[1]?0:t<TI[2]?1:2,al0=seg(t,TI[0],TI[0]+.4),sucre=['sans lactose','avec lactose','plus de lactose : tout est digéré'][et_],xs=v?.55:-.4,ys=v?4.6:3.35,ka=t<A(5,0)?0:t<A(6,.6)?seg(t,A(5,.84),A(5,.94)):1-seg(t,A(6,.94),A(6,1.02));
 D.pill(et_==2?_('le lactose est épuisé','the lactose is used up'):sucre,xs,ys,{al:al0*(1-.7*bump(t,TI[1]-.25,TI[1]+.25))*(1-.7*bump(t,TI[2]-.25,TI[2]+.25)),size:v?.50:.56,w:750,bg:et_==1?'#ffe08a':'#fff'});
 {const x=v?4.55:8.6,q=seg(t,A(4,.80),A(4,.88));big('gènes',x,ys+(v?.72:.0)+(v?0:.10),v?.40:.44,q*(v?1:0),{w:700});inter(x,ys-(v?.10:-.02),ka,q,v?1.15:1.35,1);if(!v)big('gènes :',x-1.1,ys,.46,q,{w:700,al:'right'})}
 // the repressor
 const S=v?.50:.60,hx=mid('op'),hy=yd+1.62*S,ar=seg(t,A(4,.18),A(4,.44)),li=seg(t,A(5,.10),A(5,.30)),fo=seg(t,A(5,.32),A(5,.44)),pa=seg(t,A(5,.46),A(5,.66)),re=seg(t,A(6,.78),A(6,.99)),loin=v?[-3.55,2.25]:[-5.2,1.75];
 const arn=lin(t,A(5,.60),A(5,1.18)),x0=mid('prom'),x1=Q.A[1]+.1,px=L(x0,x1+(v?.6:1.2),arn),pol=seg(t,A(4,.56),A(4,.70)),bl=t>A(4,.70)&&t<A(4,.95)?.10*Math.sin((t-A(4,.70))*16)*(1-seg(t,A(4,.72),A(4,.95))):0,fp=1-seg(t,A(5,1.12),A(5,1.26));
 // polymerase and its RNA
 const pw=v?2.5:3.1,py=yd+.30;D.pic('arnpol',(t<A(5,.55)?L(x0-(v?3:4),x0-(v?.10:.15),pol):px)+bl,py,pw,pol*fp);
 {const q=1-seg(t,A(6,.70),A(6,.84)),k=t>A(5,.62)?q:0,xa=Q.Z[0]-.3,xe=Math.min(px-.2,Q.A[1]);if(k>0&&xe>xa+.2){const up=L(.62,v?1.45:1.45,seg(t,A(5,1.0),A(6,.10)));ruban(ligne(xa,xe,yd+up+.35,'r',x=>.10*Math.sin(x*1.5+.6)-(px<Q.A[1]+.3?.75*Math.exp(-(xe-x)*1.6):0)),v?.26:.30,k);D.pill('un seul ARNm',(v?1.7:5.6),yd+up+(v?.95:1.05),{al:k*seg(t,A(5,1.02),A(5,1.14))*(1-seg(t,A(6,.20),A(6,.28))),size:v?.42:.46,w:700,bg:ROSEP})}}
 // free sugar molecules, then the one that enters the repressor
 {const q=seg(t,A(5,.02),A(5,.12))*(1-seg(t,A(6,.52),A(6,.66)));(v?[[.1,3.45],[2.3,3.15],[4.5,2.25]]:[[2.5,2.45],[4.4,2.02],[6.2,2.45]]).forEach(([x,y],i)=>{const m=seg(t,A(6,.50+i*.05),A(6,.60+i*.05));D.pic('lac',x+.12*Math.sin(t*1.1+i*2),y+.10*Math.sin(t*1.4+i),(v?1.35:1.75)*(1-.4*m),q*(1-m))})}
 {const x=t<A(6,.6)?L(hx,loin[0],pa):L(loin[0],hx,re),y=t<A(6,.6)?L(hy,loin[1],pa)+(v?.5:.4)*Math.sin(Math.PI*pa):L(loin[1],hy,re),X=L(hx+(v?2.5:3.2),x,ar),Y=L(hy+(v?3.8:4.4),y,ar),lib=seg(t,A(6,.62),A(6,.74)),f=t<A(6,.6)?fo:1-lib,al=ar>0?Math.min(1,ar*3):0;
  if(f<1)D.pic('repr',X,Y,4.6*S,al*(f<=0?1:1-f*f));if(f>0)D.pic('repr2',X,Y,6.9*S,al*(f>=1?1:1-(1-f)*(1-f)));if(t>A(5,.05)&&lib<1){const lx=L(X+(v?2.2:3.0),X,li),ly=L(Y+(v?2.4:2.2),Y+(f>.5?1.30:1.36)*S,li);D.pic('lac',lx,ly+lib*1.2,2.75*S*1.02,Math.min(1,li*4)*(1-lib))}
  D.pill('répresseur',X+(v?1.0:2.6),Y+(v?1.75:.55),{al:show(t,A(4,.27),A(4,.60),.3),size:v?.46:.50,w:700,bg:'#ffc9d4'});D.pill('il change de forme',X+(v?1.1:4.4),Y+(v?1.65:.45),{al:show(t,A(5,.34),A(5,.60),.3),size:v?.44:.48,w:700,bg:'#ffc9d4'})}
 D.pill('ARN polymérase',v?-3.6:x0-1.0,yd+(v?1.75:1.65),{al:show(t,A(4,.62),A(4,.78),.25),size:v?.42:.46,w:700,bg:ACT.arnpol.c});D.pill('bloquée',v?-3.9:x0-.6,yd+(v?1.85:1.85),{al:show(t,A(4,.77),Tb[5].t0+.5,.25),size:v?.50:.54,w:750,bg:RED,fg:'#fff'});
 // the enzyme that cuts lactose
 {const k=seg(t,A(6,.20),A(6,.32))*(1-seg(t,A(6,.62),A(6,.74))),E=v?.52:.60,x=v?.45:-.2,y=v?1.75:1.55;if(k>0){const en=seg(t,A(6,.34),A(6,.44)),cu=seg(t,A(6,.47),A(6,.58));D.pic('bgal',x,y,4.8*E*pop(k),k);const ly=y+1.26*E;if(cu<=0)D.pic('lac',L(x+(v?2.4:3.0),x,en),L(ly+1.4,ly,en),2.75*E,k*Math.min(1,en*3));else{D.pic('gal',x-.78*E-cu*(v?1.0:1.3),ly+cu*.28,1.42*E,k);D.pic('glc',x+.78*E+cu*(v?1.0:1.3),ly+cu*.28,1.42*E,k)}D.land(x,ly,(t-A(6,.47))/.8,GOLD,.9);D.pill(v?'enzyme':'enzyme : coupe le lactose',x+(v?2.35:4.3),y-(v?.35:.62),{al:k,size:v?.40:.46,w:700,bg:'#cfe4ff'})}}}

/* ---- "ctrl" 7: two operons that do the opposite ---- */
function lacTrp(t){const v=vert,A=f=>at('ctrl',7,f),W=v?10.8:9.9,H=v?5.35:7.3,C=v?[[0,2.85],[0,-2.85]]:[[-5.2,0],[5.2,0]];
 [['opéron lac','digère le lactose',['sans lactose',0,-.1],['avec lactose',1,-.05],-.2],['opéron trp','fabrique le tryptophane',['peu de tryptophane',1,.56],['assez de tryptophane',0,.74],.02]].forEach(([n,r,a,b_,f],c)=>{const[x,y]=C[c],T0=SC.ctrl.beats[7].t0,k=c?seg(t,A(f)-.1,A(f)+.35):seg(t,T0+.3,T0+.75),q=c?seg(t,A(.38),A(.50)):k;card(x,y,W,H,k);if(k<.01)return;big(n,x-W/2+.45,y+H/2-(v?.65:.75),v?.56:.62,k,{al:'left',w:800});big(r,x-W/2+.45,y+H/2-(v?1.35:1.55),v?.44:.46,q,{al:'left',w:500});c?bille('Trp',x+W/2-1.35,y+H/2-(v?.98:1.10),(v?.60:.68)*pop(q),q):D.pic('lac',x+W/2-(v?1.6:1.75),y+H/2-(v?.95:1.05),v?2.3:2.7,k);
  [a,b_].forEach(([s,o,f2],i)=>{const m=k*(c?seg(t,A(f2),A(f2)+.4):1),yy=y-(v?.35:.10)-i*(v?1.55:2.05),h=v?1.38:1.80;if(m<.01)return;const g=D.g;g.globalAlpha=m;g.fillStyle=o?'#e0f5ea':'#eeecf4';D.rr(D.X(x-W/2+.35),D.Y(yy+h/2),(W-.7)*U,h*U,.28*U);g.fill();g.globalAlpha=1;big(s,x-W/2+.75,yy,v?.46:.48,m,{al:'left',w:700});inter(x+W/2-1.65,yy+.20,o,m,v?1.05:1.25,1)})})}

/* ---- "ctrl" 8: histones ---- */
function histones(t){const g=D.g,v=vert,b=bords(),A=f=>at('ctrl',8,f),z2=seg(t,A(.54),A(.66)),k=seg(t,SC.ctrl.beats[8].t0+.35,A(.16)),[hg]=BOUTN.g,[hd]=BOUTN.d;
 titre(v?'L’ADN enroulé':'Chez l’humain, l’ADN est enroulé',seg(t,A(.02),A(.20))*(1-seg(t,A(.56),A(.62))));
 // first a single one, large
 if(z2<1){const al=k*(1-z2),w=v?7.0:7.6,h=w*411/532,x=0,y=v?.2:-.45;lien(b.l-.4,y+hg*w,x-w/2+.02,y+hg*w,w,al,1);lien(x+w/2-.02,y+hd*w,b.r+.4,y+hd*w,w,al,2);D.pic('nucl',x,y,w,al);
  D.pill('ADN',v?-4.2:-6.9,y+hg*w+(v?1.0:1.0),{al:al*seg(t,A(.20),A(.28)),size:v?.48:.56,w:750,bg:BLEUP});D.pill('histones',0,y+h/2+(v?.45:.10),{al:al*seg(t,A(.50),A(.58)),size:v?.52:.60,w:750,bg:'#ffd98f'})}
 // then many: open, or too tight
 if(z2>0){const al=z2,n=v?4:7,w=v?2.5:2.75,yy=v?[2.3,-2.3]:[1.45,-1.85],q=seg(t,A(.66),A(.92));
  [['ouvert : le gène peut être lu',1,'#d6f3e2'],['trop serré : il ne peut pas être lu',0,'#ffe0db']].forEach(([s,o,c],r)=>{const y=yy[r],pas=o?(v?2.95:3.05):L(v?2.95:3.05,v?1.30:1.45,q),X=i=>(i-(n-1)/2)*pas-(o?0:(v?.7:1.2)*q),a=al*(r?seg(t,A(.60),A(.70)):1);
   for(let i=-1;i<n;i++)lien(i<0?b.l-.4:X(i)+w/2-.02,y+(i<0?hg:hd)*w,i>=n-1?b.r+.4:X(i+1)-w/2+.02,y+(i>=n-1?hd:hg)*w,w,a,i<0?1:i>=n-1?2:0);for(let i=0;i<n;i++)D.pic('nucl',X(i),y,w,a);
   const f=r?seg(t,A(.80),A(.90)):seg(t,A(.60),A(.70));D.pill(s,v?-.5:-.8,y+(v?1.65:1.48),{al:a*f,size:v?.42:.52,w:750,bg:c});inter(v?4.75:6.6,y+(v?1.78:1.55),o,a*f,v?.95:1.1,0);
   if(!o){const p=seg(t,A(.78),A(.90)),x=L(v?6.2:11,v?4.35:6.9,p)+.12*Math.sin((t-A(.90))*14)*bump(t,A(.89),A(1.05));D.pic('arnpol',x,y+hd*w+.15,v?1.9:2.1,a*Math.min(1,p*4));croix(x-(v?1.0:1.5),y+hd*w-(v?1.1:.2),.26,a*seg(t,A(.90),A(.98)))}else{const p=lin(t,A(.64),A(1.18));D.pic('arnpol',L(v?-3.4:-6.1,v?1.4:3.05,p),y+.20,v?1.9:2.1,a*Math.min(1,p*8))}})}}

/* ---- "ctrl" 9: transcription factors ---- */
function facteursT(t){const g=D.g,v=vert,b=bords(),A=f=>at('ctrl',9,f),yd=v?-1.1:-1.45,P_=v?[-2.6,.1]:[-3.2,.0],G_=v?[.5,5.2]:[.5,9.0],k=seg(t,SC.ctrl.beats[9].t0+.35,A(.06));titre('Pour allumer un gène',seg(t,SC.ctrl.beats[9].t0+.3,A(.10)));
 for(const[q,c]of[[P_,'#ffe9ae'],[G_,'#cdf1de']]){g.globalAlpha=k;g.fillStyle=c;D.rr(D.X(q[0]-.05),D.Y(yd+.62),(q[1]-q[0]+.10)*U,1.24*U,.22*U);g.fill()}g.globalAlpha=1;adn(b.l-.2,b.r+.2,yd,{al:k,zones:[[...P_,'p'],[...G_,'a']],a:.33,p:1.38,w:.19});big('promoteur',(P_[0]+P_[1])/2,yd-1.02,v?.42:.48,k,{w:700,c:'#8a5c00'});big('gène',(G_[0]+G_[1])/2,yd-1.02,v?.42:.48,k,{w:700,c:'#0b5f3a'});
 const s=v?.62:.80,F=v?[['ft2',2.4,-4.6,.95],['ft1',2.8,-3.1,.95],['ft3',3.2,-1.6,1.05]]:[['ft2',2.4,-6.7,1.02],['ft1',2.8,-4.75,1.02],['ft3',3.2,-2.55,1.15]],po=seg(t,A(.72),A(.92)),tr=lin(t,A(.96),A(1.36));
 F.forEach(([n,w,x,h],i)=>{const a=seg(t,A(.14+i*.05),A(.24+i*.05)),d=seg(t,A(.44+i*.05),A(.56+i*.05));D.pic('ombre',x,yd+h*s-.3,w*s*1.3,a*.18);D.pic(n,x+(1-d)*(i-1)*.6,L(v?2.1:.85,yd+h*s,d),w*s,a);D.land(x,yd+.3,(t-A(.54+i*.05))/.8,GOLD,.8)});
 D.pill('facteurs de transcription',v?-1.4:-4.7,v?3.75:2.55,{al:seg(t,A(.20),A(.32)),size:v?.48:.54,w:750,bg:'#d9f3e6'});
 {const w=v?2.9:3.5,x=L(L(v?6.5:9.5,v?.35:.35,po),v?3.6:4.6,tr),y=L(v?2.6:2.2,yd+.34,po);D.pic('arnpol',x,y,w,Math.min(1,po*3));D.pill('ARN polymérase',v?2.7:x+.6,y+(v?1.75:1.75),{al:seg(t,A(.80),A(.90)),size:v?.44:.50,w:700,bg:ACT.arnpol.c});if(tr>.05){const xe=x-.3;ruban(ligne(.3,xe,yd+1.05,'r',q=>.12*Math.sin(q*1.6)-.55*Math.exp(-(xe-q)*1.8)),v?.26:.30,1)}
  const o=seg(t,A(.98),A(1.08));inter(v?0:8.4,v?-3.6:2.75,o,seg(t,A(.06),A(.14)),v?1.2:1.35,1)}}

/* ---- "ctrl" 10: other ways to act, later ---- */
function plusTard(t){const g=D.g,v=vert,A=f=>at('ctrl',10,f),W=v?10.8:6.45,H=v?3.2:6.6,bloc=(n,x,y,w,al)=>{if(al<.01)return;g.globalAlpha=al;g.fillStyle={1:'#e0308c',2:'#f08a24',3:'#7a4fd6'}[n];D.rr(D.X(x-w/2),D.Y(y+w*.36),w*U,w*.72*U,.14*w*U);g.fill();g.globalAlpha=1;big(String(n),x,y,w*.52,al,{w:750,c:'#fff'})},trait=(a,b,y,al)=>{g.globalAlpha=al;g.strokeStyle='#a8a2bb';g.lineWidth=.13*U;g.lineCap='butt';g.beginPath();g.moveTo(D.X(a),D.Y(y));g.lineTo(D.X(b),D.Y(y));g.stroke();g.globalAlpha=1};
 titre(v?'Agir après la transcription':'La cellule peut aussi agir après la transcription',seg(t,A(.0),A(.14)),{sv:.48});
 [['épisser autrement',.34],['détruire l’ARNm',.50],['modifier la protéine',.82]].forEach(([n,f],i)=>{const k=seg(t,A(f)-.15,A(f)+.35),x=v?0:(i-1)*6.75,y=v?3.0-i*3.38:-.42;if(k<.01)return;card(x,y,W,H,k);big((i+1)+'.',x-W/2+.42,y+H/2-(v?.55:.65),v?.48:.50,k,{al:'left',w:800,c:VIOLET});big(n,x-W/2+(v?1.05:1.10),y+H/2-(v?.55:.65),v?.48:.46,k,{al:'left',w:750});
  if(i==0){const yy=v?y+.10:y+1.05,e=v?.78:.98,p=v?1.45:1.80,xx=v?x-2.7:x,q=seg(t,A(.42),A(.50));trait(xx-p-e,xx+p+e,yy,k);[1,2,3].forEach(m=>bloc(m,xx+(m-2)*p,yy,e,k));if(v){D.arrow(x-.15,yy,x+.65,yy+.35,q,INK,.09);D.arrow(x-.15,yy-.1,x+.65,yy-.75,q,INK,.09);[1,2,3].forEach((m,j)=>bloc(m,x+1.45+j*.80,yy+.42,e,q));[1,3].forEach((m,j)=>bloc(m,x+1.45+j*.80,yy-.85,e,q))}else{D.arrow(xx-.5,yy-.65,xx-1.35,yy-1.45,q,INK,.10);D.arrow(xx+.5,yy-.65,xx+1.35,yy-1.45,q,INK,.10);[1,2,3].forEach((m,j)=>bloc(m,x-2.45+j*.92,yy-2.05,.90,q));[1,3].forEach((m,j)=>bloc(m,x+1.25+j*.92,yy-2.05,.90,q))}big('un gène, plusieurs protéines',x-(v?2.55:0),y-H/2+(v?.45:.55),v?.38:.38,seg(t,A(.46),A(.54)),{w:600})}
  if(i==1){const yy=v?y-.15:y+.10,c=seg(t,A(.58),A(1.1)),L0=x-(v?3.6:2.5),L1=x+(v?3.6:2.05),e=L(L1,L0+(v?2.6:1.9),c);D.pic('coiffe',L0-.28,yy+.05,v?.9:1.0,k);ruban(ligne(L0,e,yy,'r',q=>.10*Math.sin((q-x)*1.7)),v?.30:.34,k);D.pic('nuc',e+(v?.75:.82),yy+.18,v?1.9:2.2,k*seg(t,A(.52),A(.60)));big('moins d’ARNm, moins de protéine',x,y-H/2+(v?.42:.55),v?.38:.36,seg(t,A(.72),A(.82)),{w:600})}
  if(i==2){const yy=v?y+.12:y+.10,q=seg(t,A(.88),A(1.02)),X=v?x+2.7:x-.4,s=v?.56:1;D.pic('ombre',X+.1,yy-.3*s,4.0*s,k*.2);D.pic('ft1',X,yy,3.5*s,k);D.ball('P',L(X+4.2*s,X+1.95*s,q),yy+L(1.8,.95,q)*s,.48*s+.06,q,'P');D.land(X+1.95*s,yy+.95*s,(t-A(1.0))/.8,GOLD,.8);big('un phosphate peut l’activer',x,y-H/2+(v?.42:.55),v?.38:.38,seg(t,A(.96),A(1.06)),{w:600})}})}

/* ---- three small pictures under the player: a vaccine, insulin made by bacteria, an antibiotic ---- */
/* a string of amino acids */
const collier=(l,p,r)=>{for(let i=1;i<l.length;i++)attache(p(i-1),p(i),1,.13);l.forEach((n,i)=>bille(n,...p(i),r,1))};
function vVaccin(){const g=D.g,X=-3.45,R0=1.42;
 // a tiny drop of fat, with the mRNA rolled up inside
 for(let r=0;r<2;r++)for(let i=0;i<26;i++){const a=i/26*2*Math.PI+r*.12,q=R0-r*.30;g.fillStyle=r?'#ffe3a6':'#f3b93f';g.beginPath();g.arc(D.X(X+q*Math.cos(a)),D.Y(q*Math.sin(a)),(r?.13:.17)*U,0,7);g.fill()}
 const q=[];for(let i=0;i<=120;i++){const u=i/120,a=u*2*Math.PI*1.7+.5,r=.86-.52*u;q.push([X+r*Math.cos(a),r*Math.sin(a),'r'])}ruban(q,.20,1,{dents:0});
 D.arrow(X+1.85,0,X+2.75,0,1,INK,.11);
 // the ribosome reads it
 ruban(ligne(-.45,4.85,-1.18,'r',x=>.07*Math.sin(x*1.7)),.26,1);D.pic('coiffe',-.55,-1.10,.80,1);riboPic(2.0,.0,3.1,1);
 collier(['Met','Phe','Val','Leu','Asn'],i=>[[2.05,1.30],[2.75,1.55],[3.40,1.22],[4.02,1.55],[4.60,1.20]][i],.40)}
function vInsuline(){const g=D.g,X=-2.1;D.pic('bact',X,0,6.0,1);
 // a small ring of DNA, with the human gene in orange
 const x=X+.95,y=.0,r=.62;g.lineCap='butt';for(const[c,w,a,b]of[['#fff',.36,0,7],['#2f49c0',.24,0,7],['#ff9a2e',.34,.35,2.0]]){g.strokeStyle=c;g.lineWidth=w*U;g.beginPath();g.ellipse(D.X(x),D.Y(y),r*1.25*U,r*.72*U,0,a,b);g.stroke()}
 D.arrow(1.15,0,2.0,0,1,INK,.11);
 // insulin: two short chains held together
 for(const u of[2.95,4.05])for(const[c,w]of[['#fff',.26],['#f2c230',.16]]){g.strokeStyle=c;g.lineWidth=w*U;g.beginPath();g.moveTo(D.X(u),D.Y(.62));g.lineTo(D.X(u),D.Y(-.62));g.stroke()}
 collier(['Gly','Ile','Val','Glu'],i=>[2.55+i*.62,.72+.10*Math.cos(i*2)],.35);collier(['Phe','Val','Asn','Gln','His'],i=>[2.25+i*.62,-.72+.10*Math.cos(i*2)],.35)}
/* after translation: the chain folds (four levels), insulin loses its middle, a protein leaves the cell */
const numero=(n,x,y,r=.40)=>{const g=D.g;g.fillStyle='#fff';g.beginPath();g.arc(D.X(x),D.Y(y),(r+.07)*U,0,7);g.fill();g.fillStyle=GOLD;g.beginPath();g.arc(D.X(x),D.Y(y),r*U,0,7);g.fill();big(String(n),x,y-.01,r*1.25,1,{w:800})};
const chapelet=(l,p,r)=>{for(let i=1;i<l.length;i++)attache(p(i-1),p(i),1,.12);l.forEach((n,i)=>D.pic('aa_'+n,...p(i),r*2.3,1))};
function vReplier(){const g=D.g,Y=.42;chapelet(['Met','Val','His','Leu','Thr','Pro'],i=>[-4.62+i*.36,Y+(i%2?.40:-.40)],.27);
 // a helix, turning to the right: the back first, then the front
 const n=160,q=i=>{const u=i/n,a=u*4.25*2*Math.PI;return[-1.95+1.75*u,Y+.62*Math.cos(a),Math.sin(a)]};for(const f of[-1,1])for(const[c,w]of f<0?[['#7d1212',.30],['#b32020',.20]]:[['#8f1616',.36],['#ea3b34',.26]]){g.strokeStyle=c;g.lineWidth=w*U;g.lineCap='round';for(let i=0;i<n;i++){const a=q(i),b=q(i+1);if((a[2]+b[2])*f<-.02)continue;g.beginPath();g.moveTo(D.X(a[0]),D.Y(a[1]));g.lineTo(D.X(b[0]),D.Y(b[1]));g.stroke()}}
 D.pic('hb1',1.45,Y,1.95,1);hemo(3.80,Y,.345,1);for(const x of[-2.38,.12,2.52])D.arrow(x-.13,Y,x+.27,Y,1,INK,.09);[-3.72,-1.08,1.45,3.80].forEach((x,i)=>numero(i+1,x,-1.70,.36))}
function vCouper(){const g=D.g,H=['Asn','Cys','Val','Ile','Gly'],B=['Phe','Val','Asn','Lys','Thr'],X=-4.45,h=i=>[X+i*.5,.95],b=i=>[X+i*.5,-.65],c=[[X+2.47,1.02],[X+2.93,.72],[X+3.11,.15],[X+2.93,-.42],[X+2.47,-.72]];
 const pont=x=>{for(const[k,w]of[['#fff',.24],['#f2c230',.15]]){g.strokeStyle=k;g.lineCap='butt';g.lineWidth=w*U;for(const u of[x+.5,x+1.5]){g.beginPath();g.moveTo(D.X(u),D.Y(.95));g.lineTo(D.X(u),D.Y(-.65));g.stroke()}}},gris=l=>{for(let i=1;i<l.length;i++)attache(l[i-1],l[i],1,.12);for(const p of l){g.fillStyle='#8f88a6';g.beginPath();g.arc(D.X(p[0]),D.Y(p[1]),.27*U,0,7);g.fill();g.fillStyle='#b9b3cb';g.beginPath();g.arc(D.X(p[0]-.05),D.Y(p[1]+.06),.18*U,0,7);g.fill()}};
 pont(X);attache(h(4),c[0],1,.12);attache(b(4),c[4],1,.12);gris(c);chapelet(H,h,.27);chapelet(B,b,.27);
 D.arrow(-.88,.15,.02,.15,1,INK,.11);const d=5.05;pont(X+d);chapelet(H,i=>[h(i)[0]+d,.95],.27);chapelet(B,i=>[b(i)[0]+d,-.65],.27);gris(c.map(([x,y])=>[x+5.75,y]));
 // where the enzymes cut
 for(const y of[.98,-.68]){g.strokeStyle=RED;g.lineCap='round';g.lineWidth=.10*U;g.setLineDash([.16*U,.16*U]);g.beginPath();g.moveTo(D.X(X+2.235),D.Y(y+.50));g.lineTo(D.X(X+2.235),D.Y(y-.50));g.stroke();g.setLineDash([])}}
function vAdresse(){const w=13.1,X=-1.59,Y=.26,h=w*823/1560,p=(u,v)=>[X+(u-.5)*w,Y+(.5-v)*h];D.pic('cellule',X,Y,w,1);const re=p(.525,.60),go=p(.79,.715),mb=p(.875,.735),de=[4.35,-1.62];
 for(const[c,e]of[['#fff',.26],[INK,.12]]){fleche([re[0]+.25,re[1]-.25],[go[0]-.35,go[1]-.12],-.16,1,1,c,e);fleche([mb[0]+.10,mb[1]-.10],[de[0]-.45,de[1]+.18],.10,1,1,c,e)}
 D.pic('ft3',de[0]-.02,de[1]+.05,1.05,1);numero(1,...p(.505,.44),.40);numero(2,...p(.82,.62),.40);numero(3,de[0]-.1,de[1]+.85,.40)}
function vAntibio(){const g=D.g;ruban(ligne(-4.9,4.9,-1.42,'r',x=>.07*Math.sin(x*1.5)),.28,1);riboPic(-1.2,.05,4.3,1);
 // four rings in a row: tetracycline, on the site where the next tRNA should come
 const r=.36,h=Math.sqrt(3)*r;for(let i=0;i<4;i++){const x=-1.05+i*h,y=-.62;g.beginPath();for(let k=0;k<6;k++){const a=Math.PI/6+k*Math.PI/3;g[k?'lineTo':'moveTo'](D.X(x+r*Math.cos(a)),D.Y(y+r*Math.sin(a)))}g.closePath();g.fillStyle='#ff9a2e';g.fill();g.strokeStyle='#8a4300';g.lineWidth=.07*U;g.stroke()}
 petit(3.35,.55,.42);arnt(0,0,'CAC','Val',1);hud();croix(1.95,.35,.36,1)}


/* ---- one frame. Each scene has its time; between two scenes the picture goes through the plain background ---- */
const SCENES=(()=>{const b=(s,i)=>SC[s].beats[i].t0+.25,d=s=>SC[s].t0+.42;return[[0,affiche],[.95,sang],[b(0,1),cellule],[b(0,4),plan],[b(0,5),langues],[d('arn'),comparer],[b('arn',2),sucres],[b('arn',4),bouts],[d(1),transcrire],[b(3,2),t=>{complexe(t);preparer(t)}],[b(5,3),pore],[d(6),lire6],[b(6,2),pourquoi3],[b(6,3),redondant],[b(6,4),universel],[b(6,5),signaux],[d(7),transfert],[b(7,3),charge],[d(8),machine],[b(8,1),traduire],[d(10),terminer],[b(10,2),replier],[d(11),chemin],[b(11,1),troisArn],[b(11,2),polysome],[b(11,3),mutation],
 [d('mut'),causes],[b('mut',2),uv],[b('mut',3),rayonsFumee],[b('mut',4),reparer],[b('mut',5),comparerM],[b('mut',8),decaler],[b('mut',9),transmettre],[b('mut',10),utile],
 [d('ctrl'),cellules],[b('ctrl',2),operon],[b('ctrl',7),lacTrp],[b('ctrl',8),histones],[b('ctrl',9),facteursT],[b('ctrl',10),plusTard],[b('ctrl',11),cellules],[TOTAL+9,null]]})();
function draw(t){layout(t);listeK=liste(t);const g=D.g;g.setTransform(D.k,0,0,D.k,0,0);g.globalAlpha=1;fond(t);let i=0;while(SCENES[i+1][0]<=t)i++;const[a,f]=SCENES[i],z=SCENES[i+1][0],q=.38;hud();f(t);hud();
 const voile=Math.max(i?1-seg(t,a,a+q):0,seg(t,z-q,z));if(voile>0)fond(t,voile);hud();if(f===transcrire)fiche(t);hud();acteurs(t,listeK);plaque(t)}

/* the pictures of the three RNA, under the player */
const VIGNETTES={replier:vReplier,couper:vCouper,adresse:vAdresse,vaccin:vVaccin,insuline:vInsuline,antibio:vAntibio,arnm:()=>{petit(-.1,-.55,.92);ruban(ligne(-3.9,3.9,0,'r',x=>.16*Math.sin(x*1.1)).map(p=>[...p,p[0]>2.0?0:1]),.42,1);D.pic('coiffe',-4.15,.16*Math.sin(-4.3),1.42,1);big('G',-4.25,.16*Math.sin(-4.3),.46,1,{w:800});for(let i=0;i<5;i++){const x=2.2+i*.375,y=.16*Math.sin(x*1.1);D.pic('Au',x,y+.40,.8*.66,1);big('A',x,y+.40,.30,1)}},
 arnt:()=>{petit(0,-1.55,.74);arnt(0,0,'CAC','Val',1)},
 arnr:()=>{petit(0,-.95,.40);ribosome(0,0,{ombre:0});const q=[];for(let j=0;j<=230;j++){const u=j/230,a=Math.PI*(1.10-1.20*u),r=1+.055*Math.sin(u*62);q.push([3.86*r*Math.cos(a),3.45+2.95*r*Math.sin(a)*(Math.sin(a)>0?1:.9),'v'])}ruban(q,.32,1,{dents:0});const b=[];for(let i=0;i<=78;i++){const x=-3.7+i*.095;b.push([x,-1.02+.17*Math.sin(x*4.3),'v'])}ruban(b,.28,1,{dents:0})}};
/* the scene alone at the time t, in the size that D has: see images() in apres.js */
function image(t){seul=true;draw(t);seul=false}
function vignette(nom){U=Math.min(D.W/10,D.H/4.6);HX=D.W/2;HY=D.H/2;hud();VIGNETTES[nom]();hud()}

/* what the other files use: page.js and the tests (SC, TOTAL, at, draw), apres.js (vignette), temps.js (the rest) */
return{TEXTE,SC,TOTAL,at,draw,image,vignette,T,TOUR,tep,et,LISTE}}
