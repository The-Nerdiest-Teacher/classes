/* The drawing kit: colours, labels, molecules, the membrane and its machines. Nothing here depends on the voice: film.js (the lesson) and apres.js (the pictures and activities under the player) both use it.
   Write the labels in French: D.mot finds the English ones in en.js. When the order of the words changes, write both: _('en français','in English') */
const _=(fr,en)=>LG==='en'?en:fr;
/* visible from a to z. At the end of a step the picture stops 0.03 s before the next step, for the question: what must stay visible then fades out after that (z = start of the next step + d) */
const show=(t,a,z,d=.45)=>seg(t,a,a+d)*(z==null?1:1-seg(t,z-d,z));
const lin=(t,a,b)=>{const x=cl((t-a)/(b-a)),e=.14;return x<e?x*x/(2*e)/(1-e):x>1-e?1-(1-x)*(1-x)/(2*e)/(1-e):(x-e/2)/(1-e)}; // steady speed, soft start and stop
/* value that goes through key points: [time0, time1, value reached, steady?] */
const keys=(t,v,K)=>{for(const[a,b,w,s]of K){if(t<=a)break;v=L(v,w,(s?lin:seg)(t,a,b))}return v};
const mod=(v,n)=>((v%n)+n)%n;

/* ---- who does what: colour of the name plate, name, what it does ---- */
const ACT={
 c1:{c:'#bfe3f8',n:'Complexe I',r:'prend les électrons du NADH'},
 q:{c:'#cdd4f6',n:'Ubiquinone (coenzyme Q)',r:'porte deux électrons'},
 c3:{c:'#ddd2fb',n:'Complexe III',r:'donne les électrons au cytochrome c'},
 cyt:{c:'#ffc4c9',n:'Cytochrome c',r:'porte un électron à la fois'},
 c4:{c:'#cbd4fb',n:'Complexe IV',r:'donne les électrons à l’oxygène'},
 c2:{c:'#d8dfeb',n:'Complexe II',r:'prend les électrons du FADH_2'},
 pompe:{c:'#ffcfe4',n:'Complexes I, III et IV',r:'pompent des H^+'},
 as:{c:'#ffdcb5',n:'ATP synthase',r:'tourne et fabrique l’ATP'}};
const ROSE='#c3176a',ROSEP='#ffc9e0',JAUNE='#ffd35c',BLEUP='#c6d4ff',OCRE='#8a5a00',SARC='#0a7d8c',SARCP='#bdeaf0',VERTP='#c9efd9',GRIS='#6b6480',PECHE='#ffeada';

/* ---- background: lavender for the space between the membranes, peach for the matrix. The space turns pink when H+ gather there ---- */
const PHASE=[['#eef1fb',0]];
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),melange=(a,b,k)=>`rgb(${hx(a).map((v,i)=>Math.round(L(v,hx(b)[i],k)))})`;
function fond(t,al=1){if(al<.005)return;const g=D.g;hud();g.globalAlpha=al;g.fillStyle='#eef1fb';g.fillRect(0,0,D.W,D.H);const c=g.createRadialGradient(D.ox,D.oy-1.2*D.u,0,D.ox,D.oy,10.5*D.u);c.addColorStop(0,'rgba(255,255,255,.62)');c.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=c;g.fillRect(0,0,D.W,D.H);g.globalAlpha=1}

/* ---- the two ways of measuring the picture: "hud" for labels and lists, "world" for what the camera sees ---- */
let vert=false,U=90,HX=0,HY=0,V={u:90,ox:0,oy:0};
function hud(){D.u=U;D.ox=HX;D.oy=HY}
const ZV=.80;                                                        // on phones everything seen by the camera is a little smaller
/* camera: the point (x,y) of the world is in the middle of the picture, zoom z */
function camera(x,y,z){if(vert)z*=ZV;V={u:U*z,ox:HX-x*U*z,oy:HY+y*U*z};D.u=V.u;D.ox=V.ox;D.oy=V.oy}
/* a small world with its origin at the point (x,y) of the hud, zoom z (same size on phones) */
function petit(x,y,z){D.u=U*z;D.ox=HX+x*U;D.oy=HY-y*U}
const back=()=>{D.u=V.u;D.ox=V.ox;D.oy=V.oy};
const P=(x,y)=>[(V.ox+x*V.u-HX)/U,(HY-(V.oy-y*V.u))/U];            // world -> hud
const bords=()=>({l:-HX/U,r:(D.W-HX)/U-(vert?0:4.0*Math.min(1,listeK)),h:HY/U,b:-(D.H-HY)/U+(vert?1.75*listeK:0)});let listeK=0; // free part of the picture (hud)
const tourne=(x,y,a,f)=>{const g=D.g,X=D.X(x),Y=D.Y(y);g.save();g.translate(X,Y);g.rotate(-a);g.translate(-X,-Y);f();g.restore()};

/* ---- labels and small drawings ---- */
function big(s,x,y,size,al,o={}){if(al<.01)return;const g=D.g;g.globalAlpha=al;g.fillStyle=o.c||INK;D.text(s,D.X(x),D.Y(y),size*D.u,o.w||700,o.al||'center');g.globalAlpha=1}
function card(x,y,w,h,al,c='#fff'){if(al<.01)return;const g=D.g,u=D.u;g.fillStyle='rgba(27,22,51,.13)';g.globalAlpha=al;D.rr(D.X(x-w/2),D.Y(y+h/2)+.09*u,w*u,h*u,.32*u);g.fill();g.fillStyle=c;D.rr(D.X(x-w/2),D.Y(y+h/2),w*u,h*u,.32*u);g.fill();g.globalAlpha=1}
/* a line of text in several colours: [text, colour, weight] */
function colore(q,x,y,size,al,o={}){if(al<.01)return;const g=D.g,px=size*D.u,W=q.map(([s,,w])=>D.width(s,px,w||600));let X=D.X(x)-(o.al=='left'?0:W.reduce((a,b)=>a+b,0)/2);g.globalAlpha=al;q.forEach(([s,c,w],i)=>{g.fillStyle=c||INK;D.text(s,X,D.Y(y),px,w||600);X+=W[i]});g.globalAlpha=1}
/* dashed curved arrow from a to b, h: how much it bends, k: part already drawn */
function fleche(a,b,h,k,al,c=INK,w=.09){if(al<.01||k<=.02)return;const g=D.g,mx=(a[0]+b[0])/2-(b[1]-a[1])*h,my=(a[1]+b[1])/2+(b[0]-a[0])*h,q=u=>[(1-u)**2*a[0]+2*u*(1-u)*mx+u*u*b[0],(1-u)**2*a[1]+2*u*(1-u)*my+u*u*b[1]],n=Math.max(2,Math.round(28*k));g.globalAlpha=al;g.strokeStyle=g.fillStyle=c;g.lineWidth=w*D.u;g.lineCap='round';g.setLineDash([.18*D.u,.18*D.u]);g.beginPath();for(let i=0;i<=n;i++){const p=q(k*i/n);g[i?'lineTo':'moveTo'](D.X(p[0]),D.Y(p[1]))}g.stroke();g.setLineDash([]);
 const e=q(k),f=q(Math.max(0,k-.06)),A=Math.atan2(e[1]-f[1],e[0]-f[0]),s=.36;g.beginPath();g.moveTo(D.X(e[0]+Math.cos(A)*.12),D.Y(e[1]+Math.sin(A)*.12));for(const d of[-1,1])g.lineTo(D.X(e[0]-Math.cos(A+d*.5)*s),D.Y(e[1]-Math.sin(A+d*.5)*s));g.fill();g.globalAlpha=1}
/* magnifying glass: what is around the point a, seen in a large circle */
function loupe(a,x,y,r,al,f,o={}){if(al<.01)return;const g=D.g,X=D.X(x),Y=D.Y(y),q=r*D.u,d=Math.hypot(x-a[0],y-a[1])||1,nx=-(y-a[1])/d*r*.94,ny=(x-a[0])/d*r*.94;if(o.cone!==0){g.globalAlpha=al*.42;g.fillStyle='#fff';g.beginPath();g.moveTo(D.X(a[0]),D.Y(a[1]));g.lineTo(D.X(x+nx),D.Y(y+ny));g.lineTo(D.X(x-nx),D.Y(y-ny));g.closePath();g.fill()}g.globalAlpha=al;g.fillStyle='rgba(27,22,51,.14)';g.beginPath();g.arc(X,Y+.1*D.u,q+.10*D.u,0,7);g.fill();g.fillStyle=o.bg||'#fffaf5';g.beginPath();g.arc(X,Y,q,0,7);g.fill();g.save();g.clip();f(al);g.restore();hud();g.globalAlpha=al;g.strokeStyle='#fff';g.lineWidth=.22*U;g.beginPath();g.arc(X,Y,q,0,7);g.stroke();g.strokeStyle=INK;g.lineWidth=.07*U;g.beginPath();g.arc(X,Y,q+.09*U,0,7);g.stroke();g.globalAlpha=1}
const croix=(x,y,r,al)=>{if(al<.01)return;const g=D.g;g.globalAlpha=al;g.lineCap='round';for(const[c,w]of[['#fff',.26],[RED,.16]]){g.strokeStyle=c;g.lineWidth=w*D.u;g.beginPath();for(const s of[-1,1]){g.moveTo(D.X(x-r),D.Y(y-s*r));g.lineTo(D.X(x+r),D.Y(y+s*r))}g.stroke()}g.globalAlpha=1};
/* frame around something */
function cadre(x,y,w,h,al,c=GOLD){if(al<.02)return;const g=D.g,u=D.u;g.globalAlpha=al;for(const[k,q]of[['#fff',.17],[c,.095]]){g.strokeStyle=k;g.lineWidth=q*u;D.rr(D.X(x-w/2),D.Y(y+h/2),w*u,h*u,.24*u);g.stroke()}g.globalAlpha=1}
/* bracket: a line with two short ends, lying (y0==null) or standing */
function accolade(x0,x1,y,d,al,c=INK){if(al<.02)return;const g=D.g;g.globalAlpha=al;g.strokeStyle=c;g.lineWidth=.07*D.u;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(D.X(x0),D.Y(y+d));g.lineTo(D.X(x0),D.Y(y));g.lineTo(D.X(x1),D.Y(y));g.lineTo(D.X(x1),D.Y(y+d));g.stroke();g.globalAlpha=1}
/* thin line from a label to the thing it names, with a dot at the end */
const trait=(a,b,al,c=INK)=>{if(al<.02)return;const g=D.g;g.globalAlpha=al;g.lineCap='round';for(const[k,w]of[['#fff',.13],[c,.055]]){g.strokeStyle=g.fillStyle=k;g.lineWidth=w*D.u;g.beginPath();g.moveTo(D.X(a[0]),D.Y(a[1]));g.lineTo(D.X(b[0]),D.Y(b[1]));g.stroke();g.beginPath();g.arc(D.X(b[0]),D.Y(b[1]),(w*.5+.07)*D.u,0,7);g.fill()}g.globalAlpha=1};
/* label at the point q of the hud, with a line to the point p of the world */
const nomme=(s,p,q,al,o={})=>{if(al<.02)return;hud();trait(q,o.hud?p:P(...p),al);D.pill(s,q[0],q[1],{size:vert?.40:.42,w:700,...o,al})};
/* a spark: a bit of energy */
function eclair(x,y,s,al=1){if(al<.01)return;const g=D.g,u=D.u*s,X=D.X(x),Y=D.Y(y);g.globalAlpha=al;g.beginPath();[[.10,-.52],[-.30,.08],[-.04,.08],[-.12,.52],[.30,-.12],[.04,-.12]].forEach(([a,b],i)=>g[i?'lineTo':'moveTo'](X+a*u,Y+b*u));g.closePath();g.lineJoin='round';g.lineWidth=.16*u;g.strokeStyle='#fff';g.stroke();g.lineWidth=.07*u;g.strokeStyle='#a86a00';g.stroke();g.fillStyle='#ffc21a';g.fill();g.globalAlpha=1}
/* how strongly a carrier holds electrons: one to four bars */
function barres(x,y,n,s,al,k=1){if(al<.01)return;const g=D.g,u=D.u*s;for(let i=0;i<4;i++){g.globalAlpha=al;g.fillStyle=i<n*k?INK:'rgba(27,22,51,.16)';const h=(.30+.23*i)*u;D.rr(D.X(x)+(i-2)*.30*u,D.Y(y)-h,.21*u,h,.06*u);g.fill()}g.globalAlpha=1}

/* ---- what moves: H+, electrons, carriers ---- */
const ion=(x,y,r=.33,al=1)=>{if(al<.01)return;D.ball('HP',x,y,r,al,'H^+',{tc:'#fff',ts:1.0})};
const elec=(x,y,al=1,z=1)=>D.electron(x,y,al,z*(vert?1.25:1));
/* a path with stops: u goes from 0 to the number of the last stop */
const saut=(Q,u,h=.22)=>{u=cl(u,0,Q.length-1);const i=Math.min(Q.length-2,Math.floor(u)),f=ez(u-i),a=Q[i],b=Q[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,s=h*Math.sin(Math.PI*f)*Math.min(1,l);return[L(a[0],b[0],f)-(b[1]-a[1])/l*s,L(a[1],b[1],f)+(b[0]-a[0])/l*s]};
const suit=(Q,u)=>{u=cl(u,0,Q.length-1);const i=Math.min(Q.length-2,Math.floor(u)),f=u-i;return[L(Q[i][0],Q[i+1][0],f),L(Q[i][1],Q[i+1][1],f)]};
function quinone(x,y,al=1,z=.80){if(al<.01)return;D.pic('ombre',x+.1,y-.2,3.2*z,al*.25);D.pic('Q0',x,y,3.0*z,al);big('Q',x+.66*z,y,.62*z,al,{c:'#fff',w:750})}
const QS=(x,y,j,z=.80)=>[x+(j?-.14:-.80)*z,y];
function cytoc(x,y,al=1,z=.70){if(al<.01)return;D.pic('ombre',x+.1,y-.2,2.7*z,al*.25);D.pic('CY',x,y,2.6*z,al);big('c',x+.40*z,y-.34*z,.80*z,al,{c:'#fff',w:750})}
const CS=(x,y,z=.70)=>[x-.26*z,y+.26*z];
/* FADH2: two seats for hydrogen, two for electrons, on its left side */
let OMB=1;                                                          // 0: no shadow under the carriers (on cards)
const FS=(x,y,z=1)=>[[x-1.42*z,y+.42*z],[x-1.42*z,y-.42*z],[x-.70*z,y+.42*z],[x-.70*z,y-.42*z]];
function fad(x,y,full,al=1,z=1){if(al<.01)return;if(z>.5&&OMB)D.pic('ombre',x+.2,y-.35,5.6*z,al*.32);D.pic('F0',x,y,4.4*z,al);if(full>.01)D.pic('F1',x,y,4.4*z,al*full);big(full<.5?'FAD':'FADH_2',x+.74*z,y,.50*z,al,{c:'#fff',w:750})}
/* a carrier with its load. n: electrons left (0 to 2), h: H+ on it */
function nadh(x,y,z,al,n=2,h=1){if(al<.01)return;D.nad(x,y,n>0?1:0,al,z,z>.5&&OMB);const s=D.seats(x,y,z);if(h>0)ion(s[0][0],s[0][1],.36*z,al*h);for(let i=0;i<n;i++)elec(...s[1+i],al,z*1.05)}
function fadh(x,y,z,al,n=2,h=1){if(al<.01)return;fad(x,y,n>0?1:0,al,z);const s=FS(x,y,z);if(h>0)for(let i=0;i<2;i++)ion(...s[i],.30*z,al*h);for(let i=0;i<n;i++)elec(...s[2+i],al,z*1.05)}
const atomeO=(x,y,r,al)=>D.ball('O',x,y,r,al,'O',{tc:'#fff',ts:1.0});
function o2(x,y,al=1,r=.42){if(al<.01)return;D.shade(x,y,r*1.6,al);D.bond([x-.36*r/.42,y],[x+.36*r/.42,y],2,al,.18*r/.42);atomeO(x-.40*r/.42,y,r,al);atomeO(x+.40*r/.42,y,r,al)}
/* water: one O, two H */
const HE=[[-.46,-.34],[.46,-.34]];
function eau(x,y,al=1,z=1){if(al<.01)return;D.shade(x,y,.5*z,al);for(const[a,b]of HE)D.ball('H',x+a*z,y+b*z,.27*z,al,'H');atomeO(x,y,.42*z,al)}
const pi_=(x,y,r,al)=>D.ball('P',x,y,r,al,'P');
/* a chain of n carbon atoms around (x,y): their places, then the drawing */
const chaine=(n,x,y,z)=>Array.from({length:n},(q,i)=>[x+(i-(n-1)/2)*.90*z,y+(i%2?-.20:.20)*z]);
function carbones(Q,z,al=1){if(al<.01)return;for(const p of Q)D.shade(p[0],p[1],.42*z,al);for(let i=1;i<Q.length;i++)D.bond(Q[i-1],Q[i],1,al,.18*z);for(const p of Q)D.ball('C',p[0],p[1],.42*z,al,'C')}
function co2(x,y,al=1,z=1){if(al<.01)return;D.shade(x,y,.7*z,al);D.bond([x-.62*z,y],[x,y],2,al,.17*z);D.bond([x,y],[x+.62*z,y],2,al,.17*z);atomeO(x-.70*z,y,.35*z,al);atomeO(x+.70*z,y,.35*z,al);D.ball('C',x,y,.38*z,al,'C')}
/* a thick line that follows the points Q; k: part already drawn */
function chemin(Q,k,al,c=GOLD,w=.20){if(al<.01||k<=0)return;const g=D.g,N=Q.length-1,u=k*N;g.lineCap=g.lineJoin='round';for(const[q,e,o]of[['#fff',w+.12,.75],[c,w,.9]]){g.globalAlpha=al*o;g.strokeStyle=q;g.lineWidth=e*D.u;g.beginPath();g.moveTo(D.X(Q[0][0]),D.Y(Q[0][1]));for(let i=1;i<=Math.ceil(u);i++){const p=i<=u?Q[i]:suit(Q,u);g.lineTo(D.X(p[0]),D.Y(p[1]))}g.stroke()}g.globalAlpha=1}
/* a mitochondrion drawn as a plan: outer membrane, space, inner membrane, matrix */
function mitoPlan(x0,x1,y0,y1,al){if(al<.01)return;const g=D.g,R=Math.min(1.7,(y1-y0)*.42);g.globalAlpha=al*.35;g.fillStyle='rgba(27,22,51,.35)';D.rr(D.X(x0+.05),D.Y(y1-.14),(x1-x0-.1)*D.u,(y1-y0)*D.u,R*D.u);g.fill();for(const[c,d]of[['#ee8a66',0],['#d9cdff',.15],['#e2573d',.40],['#fff1e3',.55]]){g.globalAlpha=al;g.fillStyle=c;D.rr(D.X(x0+d),D.Y(y1-d),(x1-x0-2*d)*D.u,(y1-y0-2*d)*D.u,Math.max(.3,R-d)*D.u);g.fill()}g.globalAlpha=1}

/* ---- the world: the inner membrane seen from the side. Up: the space between the membranes. Down: the matrix ---- */
const X1=-8.6,X2=-3.2,X3=1.9,X4=7.1,X5=12.9,XC={c1:X1,c2:X2,c3:X3,c4:X4},NUM={c1:'I',c2:'II',c3:'III',c4:'IV'};
const PIC={c1:[8.4,-.45,-1.45],c2:[4.8,0,-1.35],c3:[5.4,0,.05],c4:[5.2,0,0]};
/* the stops of the electrons in each complex, from its centre */
const REL={c1:[[1.35,-3.30],[1.35,-2.50],[1.35,-1.70],[1.35,-.90]],c2:[[.10,-2.50],[.10,-1.70],[.10,-.90]],c3:[[-.60,.30],[-.60,1.08]],c4:[[-.65,1.24],[-.65,.48]]};
const rel=(n,i)=>[XC[n]+REL[n][i][0],REL[n][i][1]],CAN={c1:-1.75,c3:1.22,c4:1.25};
const NZ=.62,FZ=.58,DN=[X1+2.95,-3.42],DF=[X2+1.95,-2.62],Q1=X1+2.45,Q2=X2+1.20,Q3=X3-1.50,C3=[X3-.60,2.42],C4=[X4-.65,2.38],OX=[X4-.60,-.62];
/* al: strength of the colours, k: how many H+ above (0 to 1) */
function bandes(al=1,k=0){const g=D.g,y=D.Y(0);g.globalAlpha=al;const a=g.createLinearGradient(0,0,0,Math.max(1,y));a.addColorStop(0,melange('#f1edff','#ffd6e9',k));a.addColorStop(1,melange('#ddd5ff','#ffb9d8',k));g.fillStyle=a;g.fillRect(0,0,D.W,Math.max(0,y));const b=g.createLinearGradient(0,y,0,D.H);b.addColorStop(0,'#ffdfc6');b.addColorStop(1,'#fff3e8');g.fillStyle=b;g.fillRect(0,y,D.W,Math.max(0,D.H-y));g.globalAlpha=1}
function bicouche(al=1){const W=8.9,a=Math.floor(-V.ox/V.u/W),b=Math.ceil((D.W-V.ox)/V.u/W);for(let i=a;i<b;i++)D.pic('membrane',(i+.5)*W,0,W*1.003,al)}
function machine(n,al=1,x=XC[n],y=0,z=1){if(al<.01)return;const[w,cx,cy]=PIC[n];D.pic('ombre',x+cx*z+.25*z,y+cy*z-.55*z,w*1.18*z,al*.26);D.pic(n,x+cx*z,y+cy*z,w*z,al)}
function relais(n,al=1){if(al<.01)return;const g=D.g;for(let i=0;i<REL[n].length;i++){const[a,b]=rel(n,i);g.globalAlpha=al;g.fillStyle='#fff';g.strokeStyle='#8e8ab0';g.lineWidth=.05*D.u;g.beginPath();g.arc(D.X(a),D.Y(b),.25*D.u,0,7);g.fill();g.stroke()}g.globalAlpha=1}
/* roman number on a machine */
const NP={c1:[-.32,.18],c2:[-1.02,-2.55],c3:[-.42,-1.42],c4:[1.95,-.10]};
/* the names of the two sides, always at the same place: near the panel, above and below */
function zones(al=1,am=1,g=0){if(al<.01)return;hud();const b=bords(),v=vert,z=v?.34:.37,m=v?.16:.22,E=v?'espace|intermembranaire':'espace intermembranaire',o=(k,fg)=>({al:al*k,size:z,min:10,w:650,bg:'rgba(255,255,255,.62)',fg,shadow:0}),larg=s=>Math.max(...D.mot(s).split('|').map(q=>D.width(q,Math.max(10,z*U),650)))/U+1.44*Math.max(10/U,z),we=larg(E)/2,wm=larg('matrice')/2,ye=b.h-(v?.60:.54),ym=b.b+(v?.48:.52);
 D.pill(E,b.r-m-we,ye,o(1-g,'#55428f'));D.pill(E,b.l+m+we,ye,o(g,'#55428f'));D.pill('matrice',b.r-m-wm,ym,o(am*(1-g),'#96512a'));D.pill('matrice',b.l+m+wm,ym,o(am*g,'#96512a'));back()}
/* H+ that wander in a box. n can have a fraction: the last one fades in */
function nuee(t,n,x0,x1,y0,y1,al=1,r=.33,d=0){for(let i=0;i<Math.ceil(n);i++){const j=i+d,x=x0+(x1-x0)*mod(.5+j*.7548776662,1)+.20*Math.sin(t*(.55+.1*(j%5))+j*2.1),y=y0+(y1-y0)*mod(.5+j*.5698402910,1)+.16*Math.sin(t*(.70+.09*(j%4))+j*1.3);ion(x,y,r,al*Math.min(1,n-i))}}
/* N H+ go up through the channel of a complex between the times a and b */
function pompe(n,t,a,b,N,o={}){if(t<a||t>b+2)return;const xc=XC[n]+CAN[n],d=(b-a)/N,T_=Math.max(d*1.7,o.v||.9),r=o.r||.34;for(let j=0;j<N;j++){const u=(t-a-j*d)/T_;if(u<=0||u>=1.35)continue;const s=(j%2?1:-1)*(.35+.25*(j%3)),q=suit([[xc+s*.9,-3.6],[xc,-2.1],[xc,-.6],[xc,.9],[xc,2.1],[xc+s*1.3,3.4]],ez(Math.min(1,u))*5);ion(q[0],q[1]+(u>1?(u-1)*1.2:0),r,Math.min(1,u*7)*(o.reste?1:1-seg(u,1.0,1.35)))}}

/* a pair of electrons through the whole chain. K: moments when it [0] leaves NADH, [1] is on Q, [2] reaches complex III on Q, [3] is on cytochrome c, [4] reaches complex IV, [5] is on oxygen.
   o.f: it comes from FADH2, through complex II; o.h: number of H+ pumped on the way (1: 4, 4, 2); o.porteur: 0 without the carrier that brings it; o.eau: 1 if a water molecule leaves at the end */
function passage(t,K,o={}){const f=o.f,al=o.al??1,qx=f?Q2:Q1,z=f?FZ:NZ,D0=f?DF:DN,seat=j=>f?FS(...D0,z)[2+j]:D.seats(...D0,z)[1+j],a=K[1]-K[0],c=K[3]-K[2],d=K[4]-K[3],e=K[5]-K[4],R=(f?REL.c2:REL.c1).map((q,i)=>rel(f?'c2':'c1',i));
 if(t<K[0]-1.2||t>K[5]+2.2)return;
 if(o.porteur!==0){const k=seg(t,K[0]-1.1,K[0]-.12),q=seg(t,K[0]+a*.98,K[0]+a*.98+1.1),x=D0[0]+(1-k)*5.2+q*5.4,y=D0[1]-(1-k)*2.6-q*2.4,A=al*Math.min(1,k*3)*(1-seg(q,.55,1));(f?fadh:nadh)(x,y,z,A,t<K[0]?2:t<K[0]+.2*a?1:0,t<K[0]+.6*a?1:1-seg(t,K[0]+.6*a,K[0]+.8*a))}
 const qk=seg(t,K[1],K[2]),qr=seg(t,K[3]-.1,K[3]-.1+(K[2]-K[1])*1.1),qa=al*show(t,K[0]-.1,K[3]+(K[2]-K[1])*1.1+.2,.3),x=L(L(qx,Q3,qk),qx,qr),y=.10*Math.sin(Math.PI*qk)-.34*Math.sin(Math.PI*qr);quinone(x,y,qa*(qr>.02?.62:1));
 for(let j=0;j<2;j++){const A0=K[0]+.2*a*j,B0=K[2]+.4*c*j,C0=B0+.6*c,D1=C0+d,E1=D1+e*.62,dock=CS(...C3),dk=CS(...C4);
  {const m=seg(t,C0,D1),r=seg(t,D1+.2*e,D1+.2*e+d),cx=L(L(C3[0],C4[0],m),C3[0],r),cy=L(C3[1],C4[1],m)+.42*Math.sin(Math.PI*m)+1.0*Math.sin(Math.PI*r);cytoc(cx,cy,al*show(t,K[2]-.2,D1+d*1.4,.3)*(r>.02?.55:1)*(j&&t<C0-.05?0:1));
   let p=null;if(t>=A0){if(t<A0+.8*a)p=saut([seat(j),...R,QS(qx,0,j)],lin(t,A0,A0+.8*a)*(R.length+1));else if(t<B0)p=QS(x,y,j);else if(t<C0)p=saut([QS(Q3,0,j),rel('c3',0),rel('c3',1),dock],lin(t,B0,C0)*3);else if(t<D1)p=CS(cx,cy);else if(t<E1)p=saut([dk,rel('c4',0),rel('c4',1),[OX[0]+(j?.4:-.4),OX[1]]],lin(t,D1,E1)*3)}
   if(p)elec(p[0],p[1],al*(1-seg(t,E1-.15,E1)))}}
 if(o.h){if(!f)pompe('c1',t,K[0]+.1*a,K[1],4);pompe('c3',t,K[2]+.05*c,K[3]+.2*c,4);pompe('c4',t,K[4],K[5]+.1,2)}
 if(o.eau!==0){const w=seg(t,K[5]-.2,K[5]+1.7);if(w>0)eau(OX[0]-.2*w,OX[1]-4.4*w,al*Math.min(1,w*6)*(1-seg(w,.7,1)),.9)}}
/* the chain at work, again and again from t0 on, one pair of electrons every "per" seconds */
const RYTHME=[0,1.25,2.2,3.0,3.7,4.5];
function flux(t,t0,per,o={}){for(let n=Math.max(0,Math.floor((t-t0-6.8)/per));n<=Math.floor((t-t0+1.2)/per);n++){const a=t0+n*per;if(o.fin&&a>o.fin)break;passage(t,RYTHME.map(x=>a+x*(o.lent||1)),{h:1,...o,f:o.f?.(n)})}}

/* ---- the ATP synthase. s: degrees turned since the start. The front of the ring goes from right to left.
   S0+45k: rotation when the H+ number k sits on the ring. o.h: H+ on it or not, o.n: how many, o.tete: ATP made in the head ---- */
const S0=15,ENTRE=[[1.40,.05],[1.60,.55],[1.62,1.30],[1.66,2.25],[1.95,3.15],[2.35,3.9]],SORT=[[1.42,-.05],[2.16,-.35],[2.20,-1.20],[2.20,-2.15],[2.45,-3.05],[2.9,-3.9]];
function synthase(t,x,y,s,o={}){const al=o.al??1,z=o.z||1,W=(a,b)=>[x+a*z,y+b*z];if(al<.01)return;D.pic('ombre',x+.5*z,y-4.6*z,8.6*z,al*.22);D.pic('stator',x+.3*z,y-2.6*z,7.6*z,al);
 const dev=[],der=[];if(o.h!==0)for(let k=Math.max(0,Math.floor((s-S0-330)/45)-4);k<=Math.floor((s-S0)/45)+3;k++){if(o.n&&k>=o.n)break;const d=s-S0-45*k;if(d<0){const p=-d/45,q=suit(ENTRE,p*1.15);dev.push([...q,.32,1-seg(p,2.6,3.4)])}else if(d<330){const a=(75-d)*Math.PI/180;(Math.cos(a)>-.02?dev:der).push([1.46*Math.sin(a),.05,.32*(.90+.10*Math.cos(a)),1])}else{const p=(d-330)/45,q=suit(SORT,p*1.25);dev.push([...q,.32,1-seg(p,2.8,3.6)])}}
 for(const[a,b,r,k]of der)ion(...W(a,b),r*z,al*k);
 D.pic('ti'+Math.floor(mod(s,360)/4)%90,...W(0,-3.1),1.8*z,al);D.pic('an'+Math.floor(mod(s,45)/1.5)%30,...W(0,0),3.4*z,al);
 {const a=-s*Math.PI/180,c=Math.cos(a);if(c>.06){const g=D.g,[mx,my]=W(1.47*Math.sin(a),.92);g.globalAlpha=al*Math.min(1,c*5);g.fillStyle='#fff3d6';g.beginPath();if(g.ellipse)g.ellipse(D.X(mx),D.Y(my),.13*c*z*D.u,.26*z*D.u,0,0,7);g.fill();g.globalAlpha=1}}
 dev.sort((a,b)=>b[0]-a[0]);for(const[a,b,r,k]of dev)ion(...W(a,b),r*z,al*k);
 if(o.tete)for(const[sd,f0]of[[1,120],[-1,240]])place3(t,...W(sd*.86,-4.55),sd,s-f0-(o.p0||0),z*.36,al*o.tete,(s-(o.p0||0))-f0<0)}
/* what happens in one place of the head, seen from the side. f: degrees since the place opened */
function place3(t,x,y,sd,f,z,al,vide){const e=mod(f,360)/360,a=sd>0?0:Math.PI,p=(k,b=0)=>[x+sd*k,y+b];if(e<.24&&!vide&&f>=0){const k=e/.24;D.atp(...p(3.2*ez(k),-.5*ez(k)),a,3,al*(1-seg(k,.55,1)),z)}
 if(e>.14&&f>=0){const k=seg(e,.14,.36),j=e>.64;if(j)D.atp(...p(0),a,3,al,z);else{D.atp(...p(.10+2.6*(1-k),.9*(1-k)),a,2,al*Math.min(1,k*3),z);pi_(...p(-.10+2.2*(1-k),-.9*(1-k)),.46*z,al*Math.min(1,k*3))}
  if(e>.64&&e<.74)D.land(...p(.5),(e-.64)/.10,GOLD,.55)}}
/* the electrons in line when the chain stops, from complex IV back to complex I (step 3, the ending, the activity) */
const FILE=[[...rel('c4',1)],[...rel('c4',0)],CS(...C4),rel('c3',1),rel('c3',0),QS(Q3,0,1),QS(Q3,0,0),rel('c1',3),rel('c1',2),rel('c1',1),rel('c1',0)];
