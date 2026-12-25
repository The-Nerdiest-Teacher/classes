/* The lesson itself: what is on the picture at every moment.
   The clock comes from the narration: at(step, sentence, f) is the moment when a fraction f of that sentence has been read.
   The whole file is one function: page.js calls it once for each language, because the English sentences do not last as long as the French ones. LG is 'fr' or 'en'. */
function creerFilm(TEXTE,LG){
const _=(fr,en)=>LG==='en'?en:fr;
const LEAD0=1.15,LEAD=.3,SC={};let TOTAL=0;
for(const s of TEXTE){s.t0=TOTAL;s.beats.forEach((b,i)=>{b.t0=TOTAL;b.on=TOTAL+(i?LEAD:LEAD0);b.off=b.on+b.d;TOTAL=b.off+b.pad});s.t1=TOTAL;SC[s.id]=s}
/* f counts along the French sentence. In English, b.rep gives the pairs [part of the French sentence, part of the English one] where both say the same thing, and b.df the French length, for what goes on before or after the sentence */
const at=(s,b,f=0)=>{const q=SC[s].beats[b],r=q.rep;if(!r)return q.on+f*q.d;if(f<=0)return q.on+f*q.df;if(f>=1)return q.on+q.d+(f-1)*q.df;let i=1;while(r[i][0]<f)i++;const[a,c]=r[i-1],[e,g]=r[i];return q.on+q.d*(c+(g-c)*(f-a)/(e-a))};
/* the size of the picture, and the free part of it: the list on the right (or at the bottom on phones) is there during the nine steps */
const liste=t=>seg(t,SC[1].t0+.1,SC[1].t0+.8)*(1-seg(t,SC.sans.t0,SC.sans.t0+.42));
function layout(t){const w=D.W,h=D.H;vert=w/h<1.35;U=vert?Math.min(h/11.6,w/11.2):Math.min(h/8.35,w/21);D.min=vert?Math.min(13,w*13/360):U<27?10.8:13;HX=w/2-(vert?0:1.95*liste(t)*U);HY=h/2-(vert?.80*liste(t)*U:0);hud()}

/* ---- moments of the story ---- */
const T={
 nadh:[at(1,0,.06),at(1,0,.46)],hop:[at(1,1,.12),at(1,1,1.36)],vide:[at(1,3,.0),at(1,3,.46)],
 qvient:[at(2,0,.10),at(2,0,.32)],qprend:[at(2,0,.34),at(2,0,.56)],qva:[at(2,0,.60),at(2,1,.05)],
 e0:[at(2,1,.08),at(2,1,.32)],c0:[at(2,1,.44),at(2,1,.62)],f0:[at(2,1,.64),at(2,1,.80)],cr:[at(2,1,.68),at(2,1,.84)],e1:[at(2,1,.80),at(2,1,.98)],c1:[at(2,1,1.00),at(2,1,1.16)],f1:[at(2,1,1.17),at(2,1,1.27)],
 o2:[at(3,0,.16),at(3,0,.44)],
 fadh:[at(4,0,.06),at(4,0,.40)],
 n5:[.03,.30,.34,.50,.58,.76].map(f=>at(5,2,f)),f5:[.36,.48,.51,.62,.67,.80].map(f=>at(5,3,f)),
 ring:at(7,0,.40)};
/* passage of the electrons of FADH2 in step 4, on the words of the sentence */
const K4=[at(4,0,.72),at(4,1,.10),at(4,1,.34),at(4,1,.60),at(4,1,.72),at(4,1,.92)];
/* rotation of the ATP synthase, in degrees */
const ROT=t=>keys(t,0,[[T.ring,at(7,1,-.05),70,1],[at(7,1,-.05),SC[7].beats[2].t0,460,1],[SC[7].beats[2].t0,SC[8].t0+.4,860,1],[SC[8].t0+.4,SC[8].beats[1].t0+.4,1290,1]]);

/* ---- opening ---- */
/* everything on one picture, at work */
function toutes(t,o={}){bandes(1,o.k||0);bicouche();if(o.nuee!==0){nuee(t,o.haut??9,-13,16,2.7,4.4,1,.36,3);nuee(t,o.bas??3,-5,14,-6.6,-4.4,1,.36,40)}for(const n of['c1','c2','c3','c4'])machine(n,o.m?.(n)??1);if(o.as!==0)synthase(t,X5,0,o.s??t*52,{h:o.hs??1,tete:o.tete??1,al:o.as??1});if(o.o2!==0)o2(...OX,o.ox??1);if(o.flux)flux(t,o.t0??-12,o.per||3.9,{...o})}
function affiche(t){const v=vert;camera(1.72,v?-3.6:-1.72,v?.445:.672);toutes(t,{flux:1,t0:-10.2,s:228+t*52})}

const MITOS=[[.370,.331,.60],[.186,.408,.46],[.278,.660,.52],[.482,.753,.48],[.809,.282,.40],[.671,.763,.36]];
function respire(t){const v=vert,A=(i,f)=>at(0,i,f),k=seg(t,A(1,-.06),A(1,.12)),w=v?L(11.4,9.6,k):L(14.4,11.2,k),h=w*823/1560,cx=v?0:L(1.4,-3.6,k),cy=v?L(.8,2.75,k):0,p=(a,b)=>[cx+(a-.5)*w,cy+(.5-b)*h],b=bords();
 D.pic('ombre',cx+.2,cy-h*.35,w*1.1,.22);D.pic('cellule',cx,cy,w,1);
 // oxygen comes in and goes to the mitochondria
 for(let i=0;i<9;i++){const per=5.4,s=.25+i*.60,n=Math.floor((t-s)/per);if(t<s)continue;const u=(t-s-n*per)/per,[a,c]=MITOS[(i*5+n)%6],q=p(a,c),y0=v?cy+h*.5+1.6:cy+3.1-(i%4)*2.0,x0=v?b.l+1+(i%5)*2.4:b.l-.8,e=ez(u*1.15),x=L(x0,q[0],e),y=L(y0,q[1],e)+.35*Math.sin(u*7+i)*(1-e);o2(x,y,Math.min(1,u*6)*(1-seg(u,.80,.92))*(1-k*.75),v?.24:.30)}
 const pu=.05*Math.sin(t*4),r=seg(t,A(0,.80),A(0,.90))*(1-k);MITOS.forEach(([a,c,s])=>{const q=p(a,c);D.ring(q[0],q[1],w*.31*s*.62+pu,r,GOLD,.10)});
 D.pill('O_2 : l’oxygène de l’air',v?0:b.l+3.0,v?cy+h/2+(v?.55:0):3.55,{al:show(t,A(0,.06),A(1,.0)),size:v?.42:.48,w:700});
 D.pill('mitochondries',v?0:cx,v?cy-h/2-.55:cy-h/2-.05,{al:r,size:v?.50:.58,w:750,bg:GOLD});
 if(k>0){const R=v?3.15:3.55,x=v?0:5.35,y=v?-2.3:-.05,q=p(MITOS[0][0],MITOS[0][1]);D.ring(q[0],q[1],w*.31*.60*.62,k,GOLD,.10);loupe(q,x,y,R*(.8+.2*pop(k)),k,al=>{const W=R*1.62;D.pic('mito',x,y,W,al);
   for(let i=0;i<4;i++){const u=mod((t-A(1,.02))/2.6+i/4,1);if(t<A(1,.02)+i*.6)continue;o2(x-R*1.05+u*R*.72,y+.62*Math.sin(i*2.4)+.1*Math.sin(t*2+i),al*Math.min(1,u*5)*(1-seg(u,.8,1)),.24)}
   for(let i=0;i<4;i++){const u=mod((t-A(1,.42))/2.6+i/4,1);if(t<A(1,.42)+i*.6)continue;D.atp(x+R*.22+u*R*.62,y+.80*Math.sin(i*2.1+.8),0,3,al*Math.min(1,u*5)*(1-seg(u,.85,1)),.22)}});
  D.pill('O_2',x-R*.80,y+R*.72+(v?.15:.25),{al:k*seg(t,A(1,.06),A(1,.12)),size:v?.42:.50,w:750,bg:'#ffd9d4'});D.pill('ATP',x+R*.80,y+R*.72+(v?.15:.25),{al:k*seg(t,A(1,.46),A(1,.52)),size:v?.42:.50,w:750,bg:BLUE,fg:'#fff'});
  D.pill('environ 90 % de l’ATP|vient d’ici',x,y-R+(v?.10:.25),{al:k*seg(t,A(1,.70),A(1,.78)),size:v?.38:.44,w:700,bg:GOLD})}}

/* the mitochondrion and its four places */
function mitochondrie(t){const v=vert,A=(i,f)=>at(0,i,f),W=v?11.6:13.0,s=W/9.6,x0=v?0:0,y0=v?.55:.0,q=(a,b)=>[x0+a*s,y0+b*s],k=seg(t,A(3,.12),A(3,.30)),o=1-seg(t,A(3,-.02),A(3,.10));
 D.pic('ombre',x0+.2,y0-1.2,W*1.25,.30);D.pic('mito',x0,y0,W,1);if(k>0)D.pic('mito_1',x0,y0,W,k);
 const S={hud:1,size:v?.42:.50},n=(txt,a,b,al,c)=>{if(al<.02)return;trait(b,q(...a),al);D.pill(txt,...b,{al,...S,w:700,bg:c||'#fff'})},Y=y0+(v?5.0:3.72);
 n('membrane externe',[1.9,2.17],v?[2.9,y0+4.1]:[5.0,3.62],seg(t,A(2,.06),A(2,.12))*o,'#ffd2bd');n('membrane interne',[-.9,1.68],v?[-2.9,y0+4.1]:[-5.0,3.62],seg(t,A(2,.18),A(2,.24)),k>.5?GOLD:'#ffc2b6');
 n('matrice',[-.50,-.35],v?[-3.4,y0-4.1]:[-4.6,-3.62],seg(t,A(2,.40),A(2,.46))*o,'#ffe3c2');n('espace intermembranaire',[3.83,-.35],v?[2.1,y0-4.1]:[4.6,-3.62],seg(t,A(2,.74),A(2,.80))*o,'#ddd0ff');
 const c=seg(t,A(3,.52),A(3,.60));if(c>0){const L_=v?[-1.6,y0-4.1]:[-3.2,-3.62];for(const a of[[-1.98,-.55],[.02,-.55]])trait(L_,q(...a),c);D.pill('crêtes : les replis',...L_,{al:c,...S,w:750,bg:GOLD})}
 const m=seg(t,A(3,.80),A(3,.98));if(m>0){const R=v?2.0:2.2,x=v?3.7:6.6,y=v?y0-4.6:-2.0;loupe(q(1.55,1.66),x,y,R*(.8+.2*pop(m)),m,al=>{const g=D.g;petit(x,y,.80);V={u:D.u,ox:D.ox,oy:D.oy};bandes(1,0);D.pic('membrane',0,0,8.9,1);hud()},{bg:'#fff'})}}

/* the inner membrane and its machines, one after the other */
function ensemble(t){const v=vert,A=f=>at(0,4,f);camera(1.72,v?-1.2:-1.12,v?.445:.672);bandes();bicouche();const I=[['c1',.10],['c2',.20],['c3',.30],['c4',.40]],s=Math.max(0,(t-A(.62))*70);
 I.forEach(([n,f])=>{const k=seg(t,A(f),A(f)+.4);if(k>0)machine(n,k,XC[n],(1-k)*1.4)});const ks=seg(t,A(.56),A(.68));if(ks>0)synthase(t,X5,(1-ks)*1.4,s,{al:ks,h:0});
 hud();const b=bords();I.forEach(([n,f],i)=>{const q=P(XC[n]+(i?0:-.6),0),k=seg(t,A(f)+.25,A(f)+.55);D.pill(v?NUM[n]:'complexe '+NUM[n],q[0],v?q[1]+1.55:q[1]+1.92,{al:k,size:v?.46:.42,w:750})});
 {const q=P(X5+.5,0);D.pill('ATP synthase',v?q[0]-.55:q[0]-.1,v?P(0,-7.7)[1]:q[1]+1.92,{al:seg(t,A(.84),A(.90)),size:v?.42:.44,w:750,bg:'#ffc078'})}
 zones(seg(t,SC[0].beats[4].t0+.4,SC[0].beats[4].t0+.8),1,1)}

/* the plan of the lesson: three cards */
function plan(t){const g=D.g,v=vert;[['Transporter','étapes 1 à 4','des électrons,|vers l’oxygène',.50,JAUNE],['Pomper','étapes 5 et 6','des H^+, à travers|la membrane',.68,'#ffb6d5'],['Produire','étapes 7 à 9','de l’ATP, quand|les H^+ reviennent',.86,'#b3c5ff']].forEach(([n,e,d,f,c],i)=>{const k=seg(t,at(0,5,f)-.35,at(0,5,f)+.15),w=v?10.2:6.3,h=v?3.5:7.2,x=v?0:(i-1)*6.75,y=v?(1-i)*3.8:0;g.globalAlpha=.6;g.fillStyle='#fff';D.rr(D.X(x-w/2),D.Y(y+h/2),w*U,h*U,.45*U);g.fill();g.globalAlpha=1;if(k<.01)return;g.globalAlpha=k;g.fillStyle=c;D.rr(D.X(x-w/2),D.Y(y+h/2),w*U,h*U,.45*U);g.fill();g.globalAlpha=1;
  const al=v?'left':'center',tx=v?x-w/2+.45:x,[d1,d2]=d.split('|');big(n,tx,y+(v?1.05:2.75),v?.72:.86,k,{al,w:800});big(e,tx,y+(v?.32:2.0),v?.42:.44,k,{al,w:500});big(d1,tx,y-(v?.42:2.35),v?.38:.44,k,{al,w:650});big(d2,tx,y-(v?.98:2.90),v?.38:.44,k,{al,w:650});
  const X=v?x+2.9:x,Y=y+(v?0:-.10),z=v?.70:1;
  // the picture of the card, cut to a round window
  const R=1.62*z,cut=(k,f)=>{g.save();g.globalAlpha=k;g.fillStyle='#fff';g.beginPath();g.arc(D.X(X),D.Y(Y),(R+.10*z)*U,0,7);g.fill();g.beginPath();g.arc(D.X(X),D.Y(Y),R*U,0,7);g.clip();f();g.restore();hud()};
  const u=mod(t*.42,1);
  if(i==0)cut(k,()=>{const M=.40*z;petit(X-2.0*M,Y+.3*M,M);V={u:D.u,ox:D.ox,oy:D.oy};D.ox-=X4*D.u*.5;D.ox=D.X(-2.0);V.ox=D.ox;g.globalAlpha=k;bandes(k);bicouche(k);machine('c3',k);machine('c4',k);o2(...OX,k);cytoc(L(C3[0],C4[0],ez(u*1.3)),C3[1]+.4*Math.sin(Math.PI*ez(u*1.3)),k*(1-seg(u,.9,1)),.85);elec(...CS(L(C3[0],C4[0],ez(u*1.3)),C3[1]+.4*Math.sin(Math.PI*ez(u*1.3)),.85),k*(1-seg(u,.76,.84)),1.7)});
  else if(i==1)cut(k,()=>{petit(X,Y,.50*z);D.ox-=(X4+.3)*D.u;V={u:D.u,ox:D.ox,oy:D.oy};bandes(k,.4);bicouche(k);machine('c4',k);o2(...OX,k);nuee(t,5,X4-2.6,X4+3,2.4,3.6,k,.40,5);for(let j=0;j<3;j++){const q=mod(u+j/3,1);ion(X4+1.25,L(-3.6,3.0,q),.42,k*Math.min(1,q*8)*(1-seg(q,.85,1)))}});
  else cut(k,()=>{petit(X,Y+.62*z,.32*z);D.ox-=(X5+.2)*D.u;V={u:D.u,ox:D.ox,oy:D.oy};bandes(k,.7);bicouche(k);synthase(t,X5,0,t*75+400,{al:k,tete:1});nuee(t,5,X5-4,X5+4.2,2.5,3.4,k,.42,9)})})}

/* ---- the signs: H+, NADH, FADH2 ---- */
function signes(t){const v=vert,g=D.g,b=bords(),A=(i,f)=>at('signes',i,f),who=t<A(2,-.06)?0:t<A(3,-.08)?1:2;
 // three tabs
 ['H^+','NADH','FADH_2'].forEach((s,i)=>{const k=seg(t,SC.signes.t0+.6+i*.28,SC.signes.t0+.95+i*.28),on=who===i,x=(i-1)*(v?3.62:5.4),y=b.h-(v?.85:.80),w=v?3.3:4.7,h=v?1.0:.95;g.globalAlpha=k;g.fillStyle=on?[ROSEP,VERTP,SARCP][i]:'rgba(255,255,255,.65)';D.rr(D.X(x-w/2),D.Y(y+h/2),w*U,h*U,.30*U);g.fill();g.globalAlpha=1;big(s,x,y,v?.52:.56,k*(on?1:.45),{w:750,c:[ROSE,GREEN,SARC][i]})});
 const y0=v?.4:-.55;
 {const al=show(t,SC.signes.t0+.5,A(2,-.02),.4),k=seg(t,A(1,.02),A(1,.26)),x=v?0:-3.3,y=v?y0+.9:y0,R=v?2.35:2.55,ds=Math.max(0,A(0,.80)-t),a=2.36-1.5*ds*ds/(ds+.7),r=.74;if(al>0){g.globalAlpha=al*(1-k);g.strokeStyle='#b9b3cf';g.lineWidth=.06*U;g.setLineDash([.16*U,.14*U]);g.beginPath();g.arc(D.X(x),D.Y(y),R*U,0,7);g.stroke();g.setLineDash([]);g.globalAlpha=1;
   D.shade(x,y,r*1.2,al);D.ball('HP',x,y,r,al,k>.5?'H^+':'+',{tc:'#fff',ts:k>.5?1.05:1.5});const q=[x+R*Math.cos(a)+k*6.5,y+R*Math.sin(a)+k*3.2];elec(...q,al*(1-seg(k,.55,1)),2.0);
   const lp=show(t,A(0,.68),A(1,.12),.3),le=show(t,A(0,.82),A(1,.12),.3);D.pill('proton',x,y-1.22,{al:al*lp,size:v?.44:.48,w:700,bg:ROSEP});{const E=[x-R*.71-(v?.9:1.55),y+R*.71+(v?.85:.62)];D.pill('électron',E[0],E[1],{al:al*le,size:v?.44:.48,w:700,bg:JAUNE});if(le>0){g.globalAlpha=al*le*.0}}
   const tx=v?0:4.1,ty=v?y-3.75:y+.55;for(const[s,d,c,q]of[['H','atome d’hydrogène',INK,show(t,A(0,.52),A(1,.10),.3)],['H^+','un proton, de charge positive',ROSE,seg(t,A(1,.36),A(1,.46))]]){big(s,tx,ty,v?1.25:1.7,al*q,{w:800,c});big(d,tx,ty-(v?1.0:1.35),v?.46:.52,al*q,{w:600})}}}
 // NADH, then FADH2: full, then empty
 for(const[i,nom,vide,H,mot,c,cp]of[[2,'NADH','NAD^+',1,'NAD : nicotinamide adénine dinucléotide',GREEN,VERTP],[3,'FADH_2','FAD',2,'FAD : flavine adénine dinucléotide',SARC,SARCP]]){const al=show(t,A(i,-.06),i==2?A(3,-.04):null,.4);if(al<.01)continue;const f=i==2,z=v?(f?1.85:1.75):(f?1.72:1.60),x=v?.2:-.1,y=v?y0+1.22:-.12,s=f?D.seats(x,y,z):FS(x,y,z),nh=f?1:2,kk=f?[A(2,.52),A(2,.66)]:[A(3,.50),A(3,.62)],k=seg(t,...kk);
  if(f)D.nad(x,y,1-k,al,z);else fad(x,y,1-k,al,z);
  for(let j=0;j<2;j++){const q=s[nh+j],e=seg(t,kk[0]+j*.18,kk[1]+j*.18+.5);elec(q[0]+e*(v?4.5:6),q[1]+e*(v?3.4:3.0)+.8*Math.sin(Math.PI*e),al*(1-seg(e,.6,1)),z*1.02)}for(let j=0;j<nh;j++){const q=s[j],e=seg(t,kk[0]+.25+j*.18,kk[1]+j*.18+.8);ion(q[0]-e*3.5,q[1]-e*2.2,(f?.37:.30)*z,al*(1-seg(e,.6,1)))}
  const l1=show(t,f?A(2,.14):A(3,.08),kk[0]+.1,.3),lx=f?s[1][0]:s[2][0];{const q=[lx+(v?1.7:2.6),y+(v?2.15:2.18)];trait(q,[lx+.13*z,s[nh][1]+.15*z],al*l1);D.pill('2 électrons',...q,{al:al*l1,size:v?.46:.52,w:750,bg:JAUNE})}{const q=[s[0][0]-(v?.6:1.6),y+(v?2.15:2.18)];trait(q,[s[0][0]-.08*z,s[0][1]+(f?.33:.26)*z],al*l1);D.pill(f?'1 H^+':'2 H^+',...q,{al:al*l1,size:v?.46:.52,w:750,bg:ROSEP})}
  const cy=v?y0-2.6:-2.62,ck=al*seg(t,f?A(2,.22):A(3,.16),f?A(2,.32):A(3,.28));card(0,cy-(v?.30:.28),v?11.4:13.4,v?2.7:2.05,ck);const vv=[[nom,c,800],[' = ',INK,600],[vide,c,800],[' + ',INK,600],['2 électrons',OCRE,750],[' + ',INK,600],[f?'H^+':'2 H^+',ROSE,750]];
  if(v){colore(vv.slice(0,3),0,cy+.45,.56,ck);colore(vv.slice(3),0,cy-.32,.50,ck);big(mot,0,cy-1.15,.36,ck,{w:500,c:GRIS})}else{colore(vv,0,cy+.12,.68,ck);big(mot,0,cy-.75,.40,ck,{w:500,c:GRIS})}}}

/* ---- where the electrons come from: the whole of cellular respiration on one picture ---- */
/* the chain at work, seen through a small window */
function fenetre(t,x,y,w,h,al,o={}){if(al<.01)return;const g=D.g;card(x,y,w+.24,h+.24,al);g.save();g.globalAlpha=al;D.rr(D.X(x-w/2),D.Y(y+h/2),w*U,h*U,.25*U);g.clip();const z=w/31.5;petit(x,y,z);D.ox-=1.5*D.u;D.oy-=1.0*D.u;V={u:D.u,ox:D.ox,oy:D.oy};toutes(t,{flux:1,t0:-12,per:2.4,k:.5,haut:14,s:t*60,tete:1,...o});g.restore();hud()}
function avant(t){const v=vert,g=D.g,A=(i,f)=>at('avant',i,f),k0=seg(t,A(0,.19),A(0,.30)),
 M=v?{mito:[-5.5,5.5,-2.15,2.4],gly:[-2.75,4.2],zc:.74,tg:[-2.75,5.3],lg:[-2.75,3.2],co:[1.65,4.5,1.5,.75],zo:.66,lco:[3.15,5.3],ent:[[-3.95,.36],[-3.95,-.54]],te:[-3.85,1.40],kr:[-.75,-.02,1.30],win:[3.32,-.02,3.5,2.75],tw:[3.32,1.42],ne:[-3.95,-.0],nk:[-.75,-1.36],ak:[-.75,1.46],ag:[-2.75,3.25],ng:[-2.75,4.2],cy:[4.2,2.85],ma:[-3.95,-1.30]}
   :{mito:[-3.95,10.25,-1.62,4.05],gly:[-7.35,1.75],zc:.90,tg:[-7.35,3.45],lg:[-7.35,.72],co:[-9.1,2.15,1.75,.92],zo:.80,lco:[-7.35,.30],ent:[[-1.55,1.62],[-1.55,.20]],te:[-1.55,2.85],kr:[2.75,1.16,1.52],win:[7.35,.82,4.5,3.45],tw:[7.35,3.05],ne:[-1.55,.9],nk:[2.75,-.76],ak:[2.75,3.02],ag:[-7.35,2.35],ng:[-7.35,1.35],cy:[-8.7,-.85],ma:[-1.9,-.74]};
 // the question: two full carriers
 if(k0<1){const a=1-k0,q=v?[[0,2.3],[0,-2.6]]:[[-5.0,.2],[5.0,.2]],z=v?1.35:1.42,pu=.5+.5*Math.sin(t*4.2);nadh(...q[0],z,a,2);fadh(...q[1],z*.92,a,2);const s=[D.seats(...q[0],z),FS(...q[1],z*.92)];D.ring((s[0][1][0]),q[0][1],(.64+.05*pu)*z,a*seg(t,A(0,.06),A(0,.14)),GOLD,.10);D.ring(s[1][2][0],q[1][1],(.66+.05*pu)*z*.92,a*seg(t,A(0,.06),A(0,.14)),GOLD,.10);big('?',0,v?-.1:.2,v?1.9:2.6,a*seg(t,A(0,.0),A(0,.08)),{w:800,c:'#d08a00'})}
 if(k0<=0)return;
 g.globalAlpha=k0*.75;g.fillStyle='#dfeefb';g.fillRect(0,0,D.W,D.H);g.globalAlpha=1;mitoPlan(...M.mito,k0);
 const S={size:v?.36:.42,w:750},on=(p,f0,f1)=>{const c=t>=f0&&(f1==null||t<f1);return c?GOLD:'#fff'},ti=(s,p,a,c)=>D.pill(s,p[0],p[1],{al:a*k0,...S,bg:c});
 D.pill('cytoplasme',...M.cy,{al:k0,size:v?.34:.40,w:650,bg:t>A(0,.83)&&t<A(1,-.05)?GOLD:'rgba(255,255,255,.75)',fg:'#2c5a86',shadow:0});D.pill('matrice',...M.ma,{al:k0*(U<30?1-seg(t,A(2,.98),A(2,1.05)):1),size:v?.34:.40,w:650,bg:t>A(1,.18)&&t<A(1,.32)?GOLD:'rgba(255,255,255,.75)',fg:'#96512a',shadow:0});
 // the Krebs cycle: two curved arrows
 {const[x,y,R]=M.kr,a=k0*seg(t,A(1,.28),A(1,.42)),w=t*.7;if(a>0){g.globalAlpha=a;g.strokeStyle=g.fillStyle='#8c62d6';g.lineWidth=.13*U;g.lineCap='round';for(const d of[0,Math.PI]){const a0=-w+d,a1=a0-2.55;g.beginPath();g.arc(D.X(x),D.Y(y),R*U,-a0,-a1);g.stroke();const e=[x+R*Math.cos(a1),y+R*Math.sin(a1)],T_=[Math.sin(a1),-Math.cos(a1)],N_=[Math.cos(a1),Math.sin(a1)];g.beginPath();g.moveTo(D.X(e[0]+T_[0]*.42),D.Y(e[1]+T_[1]*.42));for(const s of[-1,1])g.lineTo(D.X(e[0]+N_[0]*s*.27),D.Y(e[1]+N_[1]*s*.27));g.fill()}g.globalAlpha=1}
  D.pill('cycle|de Krebs',x,y,{al:a,...S,size:v?.33:.38,bg:on(0,A(1,.40),A(1,.95)),shadow:0})}
 ti('glycolyse',M.tg,seg(t,A(0,.44),A(0,.50)),on(0,A(0,.44),A(1,-.05)));ti(v?'entrée du|pyruvate':'entrée|du pyruvate',M.te,seg(t,A(1,.10),A(1,.18)),on(0,A(1,.10),A(1,.40)));
 // glucose, cut in two
 const cut=seg(t,A(0,.61),A(0,.72)),zc=M.zc,go=[A(1,.02),A(1,.05)].map((a,i)=>seg(t,a,a+A(1,.22)-A(1,.02))),gl=chaine(6,...M.gly,zc),ag=k0*seg(t,A(0,.24),A(0,.32));
 D.pill('glucose : 6 carbones',...M.lg,{al:ag*(1-seg(t,A(0,.62),A(0,.68))),...S});D.pill(v?'2 pyruvates : 3 carbones chacun':'2 pyruvates :|3 carbones chacun',M.lg[0],M.lg[1]-(v?0:.22),{al:seg(t,A(0,.69),A(0,.76))*(1-seg(t,A(1,.02),A(1,.10))),...S,size:v?.33:.40});
 if(cut<=0)carbones(gl,zc,ag);if(t>A(0,.60)&&t<A(0,.72))D.land(M.gly[0],M.gly[1],(t-A(0,.60))/(A(0,.72)-A(0,.60)),GOLD,1.1);
 // the carbon atoms, one by one, until they are CO2
 const lib=[[A(1,.44),A(1,.60),A(1,.69)],[A(1,.47),A(1,.645),A(1,.735)]],[kx,ky,kR]=M.kr,places=i=>[M.co[0]+(i%3)*M.co[2],M.co[1]-Math.floor(i/3)*M.co[3]],ko=1-seg(t,A(2,-.08),A(2,.02));
 if(cut>0)[1,0].forEach((h,n)=>{const w=go[n],d0=(h?1:-1)*(1.35+.28*cut)*zc,p0=[M.gly[0]+d0,M.gly[1]],p1=M.ent[n],x=L(p0[0],p1[0],w),y=L(p0[1],p1[1],w)+(v?0:.35*Math.sin(Math.PI*w)),z=L(zc,v?.62:.80,w),Q=chaine(3,x,y,z),[a,b2,c2]=lib[n],r0=a+.25,r1=A(1,.58)+n*.35,m=seg(t,r0,r1),ang=i=>Math.PI-(t<r1?0:(t-r1)*1.15)+i*.62*(1.38/kR),sur=i=>[kx+kR*Math.cos(ang(i)),ky+kR*Math.sin(ang(i))];
  const E=[Q[0],...[1,2].map(i=>{const s=sur(i-1);return[L(Q[i][0],s[0],m),L(Q[i][1],s[1],m)]})],T0=[a,c2+(n?.0:0),b2],vif=i=>t<T0[i];
  const reste=[0,1,2].filter(vif);if(reste.length>1&&reste[0]===0)carbones(E,z,1);else carbones(reste.map(i=>E[i]),z,1);
  // each lost carbon leaves as CO2
  [0,1,2].forEach(i=>{const s=T0[i];if(t<s||ko<=0)return;const o=i===0?Q[0]:[kx+kR*Math.cos(Math.PI-(s-r1)*1.15+(i-1)*.62*(1.38/kR)),ky+kR*Math.sin(Math.PI-(s-r1)*1.15+(i-1)*.62*(1.38/kR))],q=places([[0,4,2],[1,5,3]][n][i]),e=seg(t,s,s+1.25);co2(L(o[0],q[0],e),L(o[1],q[1],e)+(v?.5:.55)*Math.sin(Math.PI*e),Math.min(1,(t-s)*5)*ko,M.zo)})});
 D.pill('6 CO_2 : tu les expires',...M.lco,{al:seg(t,A(1,.86),A(1,.93))*ko,...S});
 // electrons that were kept, and the carriers that they fill
 const kr=i=>{const a=-i*Math.PI/4+.4-t*.25;return[kx+kR*Math.cos(a),ky+kR*Math.sin(a)]},ORI=[[M.gly[0]-.75,M.gly[1]+(v?0:-.3)],[M.gly[0]+.75,M.gly[1]+(v?0:-.3)],M.ent[0],M.ent[1],...[0,1,2,3,4,5,6,7].map(kr)],
  R=j=>v?[-4.6+(j%6)*1.84,j<6?-2.72:-3.68]:j<10?[-9.45+j*1.55,-2.22]:[6.95+(j-10)*1.95,-2.22],zr=v?.42:.385,ap=seg(t,A(2,-.03),A(2,.08)),nais=seg(t,A(2,.02),A(2,.10)),dep=j=>j<10?A(2,.50)+j*(A(2,.68)-A(2,.50))/10:A(2,.77)+(j-10)*.35,VOL=.85,part=seg(t,A(4,.24),A(4,.44));
 if(ap>0){OMB=0;for(let j=0;j<12;j++){const p=R(j),d=dep(j),u=seg(t,d,d+VOL),f=seg(t,d+VOL-.12,d+VOL+.12),z=zr;if(j<10)D.nad(...p,f,ap,z,0);else fad(...p,f,ap,z*.92);const s=j<10?D.seats(...p,z):FS(...p,z*.92),H=j<10?[s[0]]:[s[0],s[1]],E=j<10?[s[1],s[2]]:[s[2],s[3]];for(const h of H)ion(...h,(j<10?.36:.30)*z,f*ap);E.forEach((e,i)=>{const o=[ORI[j][0]+(i-.5)*.42,ORI[j][1]+.08*Math.sin(t*3+j+i)],h=.9*Math.sin(Math.PI*u);elec(L(o[0],e[0],u),L(o[1],e[1],u)+h*.4,nais,L(v?.95:1.15,z*1.05,u))})}OMB=1}
 // how many, and from where
 const n1=seg(t,A(2,.60),A(2,.68)),n2=seg(t,A(2,.80),A(2,.88)),re=seg(t,A(2,.98),A(2,1.05)),yl=v?-4.45:-3.08;
 if(!v){accolade(-10.1,5.15,yl+.13,.16,n1);accolade(6.05,9.75,yl+.13,.16,n2)}D.pill('10 NADH',v?-2.6:-2.45,yl,{al:n1,size:v?.42:.46,w:800,bg:VERTP});D.pill('2 FADH_2',v?3.0:7.9,yl,{al:n2,size:v?.42:.46,w:800,bg:SARCP});
 const pt={size:v?.32:.38,w:750};D.pill('2 NADH',...M.ng,{al:re,...pt,bg:VERTP});D.pill('2 NADH',...M.ne,{al:re,...pt,bg:VERTP});D.pill('6 NADH et 2 FADH_2',M.nk[0]-(U<30?.6:0),M.nk[1],{al:re,...pt,bg:VERTP});
 // only 4 ATP: where is the energy?
 const at4=seg(t,A(3,.34),A(3,.44));for(const p of[M.ag,M.ak])D.pill('2 ATP',...p,{al:at4,size:v?.36:.42,w:800,bg:BLUE,fg:'#fff'});
 {const a=seg(t,A(3,.28),A(3,.36))*(1-seg(t,A(4,.40),A(4,.50))),W=v?10.8:19.4,h=v?.66:.62,x0=-W/2,y=v?-5.3:-3.78,P3=[[.043,BLUE,A(3,.38),A(3,.46)],[.875,'#ffcf4d',A(3,.55),A(3,.80)],[.082,'#ff9d86',A(3,.84),A(3,.94)]];if(a>0){g.globalAlpha=a;g.fillStyle='rgba(255,255,255,.85)';D.rr(D.X(x0),D.Y(y+h/2),W*U,h*U,.2*U);g.fill();g.save();D.rr(D.X(x0),D.Y(y+h/2),W*U,h*U,.2*U);g.clip();let x=x0;for(const[f,c,a0,a1]of P3){g.globalAlpha=a;g.fillStyle=c;g.fillRect(D.X(x),D.Y(y+h/2),f*W*seg(t,a0,a1)*U,h*U);x+=f*W}g.restore();g.globalAlpha=1;
   big(v?'dans les électrons : presque 90 %':'énergie du glucose encore dans les électrons : presque 90 %',x0+(.043+.875/2)*W,y,v?.36:.42,a*seg(t,A(3,.72),A(3,.80)),{w:700});if(!v){big('ATP',x0+.0215*W,y,.30,a*seg(t,A(3,.42),A(3,.48)),{w:800,c:'#fff'});big('chaleur',x0+(1-.041)*W,y,.30,a*seg(t,A(3,.92),A(3,.98)),{w:700})}}
  const c=seg(t,A(3,.62),A(3,.74))*(1-seg(t,A(4,.40),A(4,.50)));cadre(0,v?-3.2:-2.22,v?11.0:20.5,v?2.0:1.0,c*(.75+.25*Math.sin(t*4)))}
 // the chain will use them
 const kw=seg(t,A(4,.0),A(4,.16));fenetre(t,...M.win,kw);cadre(M.win[0],M.win[1],M.win[2]+.3,M.win[3]+.3,kw*seg(t,A(4,.14),A(4,.24))*(.75+.25*Math.sin(t*4)));ti(v?'chaîne de transport':'chaîne de transport',M.tw,seg(t,A(4,.04),A(4,.14)),GOLD);
 {const a=seg(t,A(4,.22),A(4,.36)),x=M.win[0]-(v?0:.6),y0=v?-2.25:-1.70,y1=y0+(v?.62:.72);D.arrow(x,y0,x,y1,a,'#fff',.34);D.arrow(x,y0,x,y1,a,'#d08a00',.20)}
 // the four parts of cellular respiration, in order
 {const a=seg(t,A(4,.44),A(4,.54)),W=v?10.9:20.2,y=v?-5.3:-3.72,h=v?.72:.70,N=v?['glycolyse','pyruvate','Krebs','chaîne']:['glycolyse','entrée du pyruvate','cycle de Krebs','chaîne de transport'];N.forEach((s,i)=>{const w=W/4-.12,x=-W/2+(i+.5)*W/4,fin=i===3;g.globalAlpha=a;g.fillStyle=fin?GOLD:'#fff';D.rr(D.X(x-w/2),D.Y(y+h/2),w*U,h*U,.24*U);g.fill();g.globalAlpha=1;big(s,x,y,v?.36:.42,a,{w:fin?800:650});if(i)big('›',x-W/8,y+.02,.55,a,{w:800})})}}

/* ---- step 1: NADH gives two electrons to complex I ---- */
const LC=(t,v,K)=>[0,1,2].map(i=>keys(t,v[i],K.map(([a,b,w,s])=>[a,b,w[i],s])));     // camera that goes through key points
/* place of the two electrons in complex I at the end of step 1 */
const ATT=[rel('c1',3),rel('c1',2)];
function etape1(t){const v=vert,A=(i,f)=>at(1,i,f),pu=.5+.5*Math.sin(t*4.2),c=v?LC(t,[X1+1.9,-2.0,1.12],[[A(1,-.05),A(1,.2),[X1+2.2,-2.25,1.24]],[A(2,-.05),A(2,.15),[X1+1.8,-2.3,1.10]]]):LC(t,[X1+3.0,-1.12,.93],[[A(1,-.05),A(1,.2),[X1+2.6,-1.30,1.0]],[A(2,-.05),A(2,.15),[X1+3.0,-1.12,.93]]]);camera(...c);bandes();bicouche();machine('c2');machine('c1');relais('c1');
 const k=seg(t,...T.nadh),q=seg(t,...T.vide),x=DN[0]+(1-k)*6.2+q*(v?4.1:7.0),y=DN[1]-(1-k)*3.4-1.5*Math.sin(Math.PI*q)-q*(v?1.1:-.1),n=t<T.hop[0]?2:t<T.hop[0]+.35?1:0,ih=seg(t,A(1,.95),A(1,1.5)),s=D.seats(...DN,NZ);
 nadh(x,y,NZ,1,n,0);if(ih<1){const h=t<T.nadh[1]?D.seats(x,y,NZ)[0]:s[0];ion(h[0]-ih*2.6,h[1]-ih*2.4,.36*NZ+.10*ih,1-seg(ih,.6,1))}
 const e=[0,1].map(j=>t<T.hop[0]+j*.35?null:saut([s[1+j],...[0,1,2,3].slice(0,4-j).map(i=>rel('c1',i))],lin(t,T.hop[0]+j*.35,T.hop[1]-(1-j)*.55)*(4-j)));e.forEach(p=>p&&elec(...p));
 zones(1,1-seg(t,A(3,.16),A(3,.28)));hud();const b=bords();
 big('I',...P(X1+NP.c1[0],NP.c1[1]),v?.95:1.05,seg(t,A(0,.86),A(0,.92))*.95,{c:'#fff',w:800});
 {const p=P(DN[0]+.35,DN[1]);D.pill('NADH : plein',v?Math.min(p[0]+.2,b.r-1.6):p[0]+.6,p[1]-(v?1.15:1.15),{al:show(t,T.nadh[1],T.hop[0]+.2,.3),size:v?.40:.42,w:700,bg:VERTP})}
 nomme('complexe : plusieurs|protéines ensemble',[X1-2.9,-.9],v?[b.l+2.6,b.b+2.2]:[b.l+2.9,b.b+1.75],show(t,A(0,.80),A(1,.30),.35),{bg:'#d9effb'});
 nomme('relais (fer et soufre)',[X1+1.12,-2.5],v?[b.l+2.7,b.b+1.55]:[b.l+3.1,b.b+1.75],show(t,A(1,.46),A(2,-.02),.35));
 {const al=show(t,A(2,.0),A(3,.02),.35),p=v?[b.l+3.05,b.b+1.95]:[b.l+3.05,b.b+1.75],w=v?5.6:5.5,h=v?2.6:2.7;card(p[0],p[1],w,h,al);colore([['NADH',GREEN,800],[' − ',INK,700],['2 électrons',OCRE,750]],p[0],p[1]+h/2-.55,v?.42:.46,al);D.arrow(p[0],p[1]+.32,p[0],p[1]-.18,al*seg(t,A(2,.40),A(2,.5)),INK,.09);colore([['NAD^+',GREEN,800],['  oxydé',INK,750]],p[0],p[1]-.62,v?.50:.56,al*seg(t,A(2,.42),A(2,.52)))}
 if(q>0){const al=show(t,A(3,.30),SC[2].t0+.45,.4),p=[b.r-2.75,v?Math.max(b.b+.78,P(0,DN[1]-1.1)[1]-1.55):b.b+.78];D.pill('vers le cycle|de Krebs',...p,{al,size:v?.40:.44,w:700,bg:VERTP})}}

/* ---- step 2: ubiquinone, complex III, cytochrome c, complex IV ---- */
function etape2(t){const v=vert,A=(i,f)=>at(2,i,f),z0=v?1.12:1.02,c=v?LC(t,[X1+2.2,-1.5,1.12],[[T.qva[0]-.2,T.qva[1],[-1.5,-.5,.95]],[A(1,.24),A(1,.46),[4.4,.75,1.0]]]):LC(t,[X1+2.6,-1.3,1.02],[[T.qva[0]-.2,T.qva[1],[-1.9,-.55,.86]],[A(1,.24),A(1,.46),[4.2,.52,.96]]]);camera(...c);bandes();bicouche();for(const n of['c1','c2','c3','c4'])machine(n);for(const n of['c1','c3','c4'])relais(n);
 const qi=seg(t,...T.qvient),qk=seg(t,...T.qva),qr=seg(t,A(1,.62),A(1,1.05)),qx=L(L(X1+5.6,Q1,qi),Q3,qk)-qr*4.2,qy=.12*Math.sin(Math.PI*qk)-.12*qr;
 quinone(qx,qy,seg(qi,0,.25)*(1-seg(qr,.7,1)));
 const m=seg(t,...T.c0),r=seg(t,...T.cr),m2=seg(t,...T.c1),pos=L(L(m,0,r),1,m2),cx=L(C3[0],C4[0],pos),cy=C3[1]+.45*Math.sin(Math.PI*pos)*(m2>0||r==0?1:1.3);cytoc(cx,cy,seg(t,T.qva[1]-.5,T.qva[1]));
 const dock=CS(...C3),dk=CS(...C4);for(let j=0;j<2;j++){let p;const a0=T.qprend[0]+j*.3,a1=T.qprend[1]-.3+j*.3,E=j?T.e1:T.e0,M=j?T.c1:T.c0,F=j?T.f1:T.f0;
  if(t<a0)p=ATT[j];else if(t<a1)p=saut(j?[ATT[1],rel('c1',3),QS(Q1,0,1)]:[ATT[0],QS(Q1,0,0)],seg(t,a0,a1)*(j?2:1));else if(t<E[0])p=QS(qx,qy,j);else if(t<E[1])p=saut([QS(Q3,0,j),rel('c3',0),rel('c3',1),dock],lin(t,...E)*3);else if(t<M[1])p=CS(cx,cy);else p=saut(j?[dk,rel('c4',0)]:[dk,rel('c4',0),rel('c4',1)],lin(t,...F)*(j?1:2));elec(...p)}
 zones();hud();const b=bords(),q=P(qx,qy);
 D.pill(v?'ubiquinone, ou Q':'ubiquinone, ou coenzyme Q',cl(q[0],b.l+2.4,b.r-2.6),q[1]+(v?1.40:1.30),{al:show(t,A(0,.74),A(1,.12),.3),size:v?.42:.46,w:750,bg:'#cdd4f6'});
 const N=(n,al)=>{const p=P(XC[n]+NP[n][0],NP[n][1]);big(NUM[n],p[0],p[1],v?.60:.66,al,{c:'#fff',w:800})};N('c3',seg(t,A(1,.14),A(1,.2)));
 {const p=P(X4+.1,-2.75);D.pill('complexe IV',p[0],p[1],{al:seg(t,A(1,.82),A(1,.90))*(1-seg(t,SC[2].beats[2].t0,SC[2].beats[2].t0+.3)),size:v?.42:.46,w:750})}{const p=P(X3+.1,-2.95);D.pill('complexe III',p[0],p[1],{al:show(t,A(1,.14),SC[2].beats[2].t0+.3,.3),size:v?.42:.46,w:750})}
 {const p=P(cx,cy);D.pill('cytochrome c',p[0]+(v?2.35:2.45),p[1]+.15,{al:show(t,A(1,.36),A(1,.58),.25),size:v?.42:.46,w:750,bg:'#ffc4c9'})}}

/* ---- the stairs: each carrier attracts the electrons more than the one before, and they lose energy at every step ---- */
/* height of each stair, to scale: energy of two electrons above oxygen (218, 148, 112 and 0 kJ/mol) */
const NIV=[1,.68,.51,0],ESC=[['NADH',GREEN],['ubiquinone','#2f3f8f'],['cytochrome c','#b01730'],['oxygène','#c22b1c']];
function geoEsc(){const b=bords(),v=vert,l=b.l+(v?.30:.55),r=b.r-(v?.30:.45),w=(r-l)/4,y0=b.h-(v?3.55:3.0),dy=v?3.9:3.45;return{l,r,w,x:k=>l+w*(k+.5),y:k=>y0-dy*(1-NIV[k]),dy,bas:b.b+(v?.30:.24)}}
function marches(G,al,o={}){const g=D.g,v=vert;for(let k=0;k<4;k++){const x=G.l+G.w*k,y=G.y(k);g.globalAlpha=al;g.fillStyle='rgba(27,22,51,.10)';D.rr(D.X(x),D.Y(y)+.09*U,(G.w-.06)*U,(y-G.bas)*U,.22*U);g.fill();const c=g.createLinearGradient(0,D.Y(y),0,D.Y(G.bas));c.addColorStop(0,melange('#ffd154','#e6e1f4',1-NIV[k]));c.addColorStop(1,'#ffffff');g.fillStyle=c;D.rr(D.X(x),D.Y(y),(G.w-.06)*U,(y-G.bas)*U,.22*U);g.fill();g.globalAlpha=1;
  big(ESC[k][0],G.x(k)-.03,y-(v?.46:.52),v?(k==2?.36:.40):.48,al,{w:750,c:ESC[k][1]});if(o.b)barres(G.x(k),y-(v?1.42:1.62),k+1,v?.62:.74,al*seg(t_,o.b+k*.32,o.b+k*.32+.3))}}
let t_=0;
/* who stands on each step */
function perches(G,al,o={}){const v=vert,y=k=>G.y(k)+.04,z=v?.50:.62;if(o.nadh!==0)D.nad(G.x(0),y(0)+.60*(z/.62)*.95,o.plein??0,al,z);quinone(G.x(1)+(o.dq||0),y(1)+.52,al,v?.72:.92);cytoc(G.x(2),y(2)+.70*(v?.86:1),al,v?.62:.74);o2(G.x(3),y(3)+.46,al,v?.36:.44)}
/* the ball of electrons falls down the steps. T_: [start, end] of each jump, k0: first step */
function chute(t,G,k0,J,al,pose){let p=pose(k0,0),p2=pose(k0,1);J.forEach(([a,b],i)=>{if(t<a)return;const u=seg(t,a,b),q=pose(k0+i+1,0),q2=pose(k0+i+1,1),h=.75;p=[L(p[0],q[0],u),L(p[1],q[1],u)+h*4*u*(1-u)*.8];p2=[L(p2[0],q2[0],u),L(p2[1],q2[1],u)+h*4*u*(1-u)*.8]});
 J.forEach(([a,b],i)=>{const k=k0+i+1,x=G.l+G.w*k,y=G.y(k-1)-.55,N=[0,4,2,6][k];for(let j=0;j<N;j++){const s=(a+b)/2+j*.09,u=(t-s)/1.7,m=j-(N-1)/2;if(u>0&&u<1)eclair(x+m*.46+u*.35*m,y+.55+1.5*ez(u),v1(.62),al*Math.min(1,u*6)*(1-seg(u,.55,1)))}});
 elec(...p,al,vert?1.15:1.5);elec(...p2,al,vert?1.15:1.5)}
const v1=x=>vert?x*.9:x;
const siege=G=>(k,j)=>{const v=vert,z=v?.50:.62;if(k==0){const s=D.seats(G.x(0),G.y(0)+.04+.60*(z/.62)*.95,z);return s[1+j]}if(k==1)return QS(G.x(1),G.y(1)+.56,j,v?.72:.92);if(k==2){const c=CS(G.x(2),G.y(2)+.04+.70*(v?.86:1),v?.62:.74);return[c[0]+(j?.26:-.06),c[1]+(j?.10:-.02)]}const r=v?.36:.44;return[G.x(3)+(j?.95:-.95)*r,G.y(3)+.50]};
function escalier2(t){t_=t;const v=vert,A=(i,f)=>at(2,i,f),G=geoEsc(),b=bords(),al=1,J=[[A(3,.04),A(3,.22)],[A(3,.42),A(3,.60)],[A(3,.80),A(3,.98)]];marches(G,al,{b:A(2,.36)});perches(G,al,{plein:1-seg(t,...J[0])});
 {const a=seg(t,A(2,.30),A(2,.40));D.pill('force d’attraction pour|les électrons (électronégativité)',v?G.r-3.2:G.r-3.9,v?G.y(0)+1.45:G.y(0)+.85,{al:a*(1-seg(t,A(3,.0),A(3,.12))),size:v?.40:.46,w:700});if(a>0&&t<A(3,.1)){D.g.globalAlpha=1}}
 ['I','III','IV'].forEach((n,i)=>D.pill((v?'':'complexe ')+n,G.l+G.w*(i+1)-.03,G.bas+(v?.42:.48),{al:seg(t,J[i][0]-.1,J[i][0]+.3),size:v?.40:.36,w:750,bg:['#cfe9fa','#e2d8fd','#d3dbfd'][i]}));
 chute(t,G,0,J,al,siege(G));
 {const a=seg(t,A(3,.12),A(3,.24)),x=v?G.r-2.2:G.r-3.0,y=v?G.y(0)+1.45:G.y(0)+.95;D.pill('à chaque marche :|de l’énergie est libérée',x,y,{al:a,size:v?.40:.46,w:700,bg:JAUNE});eclair(x-(v?3.45:3.05),y,v?.80:1.1,a)}}
/* step 4: FADH2 stands one step lower */
function escalier4(t){t_=t;const v=vert,A=f=>at(4,2,f),G=geoEsc(),b=bords(),J=[[A(.62),A(.80)],[A(.90),A(1.06)]],z=v?.40:.54,f=[G.x(1)-(v?.05:.15),G.y(1)+(v?1.72:1.85)],k=seg(t,A(-.02),A(.16));marches(G,1);perches(G,1,{plein:1});const S0_=D.seats(G.x(0),G.y(0)+.04+.60*((v?.50:.62)/.62)*.95,v?.50:.62);for(const j of[1,2])elec(...S0_[j],1,v?.55:.66);
 {const y=f[1]+(1-k)*3,s=FS(f[0],y,z),n=t<A(.44)?2:0;fad(f[0],y,n?1:0,k,z);if(n)for(const j of[0,1])elec(...s[2+j],k,z*1.05)}
 if(t>=A(.44)){const q=seg(t,A(.44),A(.58)),s=FS(f[0],f[1],z),w=siege(G);if(q<1)for(const j of[0,1]){const e=w(1,j);elec(L(s[2+j][0],e[0],q),L(s[2+j][1],e[1],q),1,L(z,v?1.15:1.5,q))}else chute(t,G,1,J,1,w)}
 const x=G.l+G.w-.22,a=seg(t,A(.20),A(.32));D.arrow(x-.30,G.y(0)-.02,x-.30,G.y(1)-.06,a,RED,.14);D.pill('une marche|plus bas',G.x(0)-.08,G.y(0)-(v?2.0+Math.max(0,13/U-.36)*4.0:1.85),{al:a,size:v?.33:.42,w:750,bg:'#ffd9d4'});
 const X=v?G.r-2.0:G.r-2.9,Y=v?G.y(0)+1.55:G.y(0)+1.35;D.pill('NADH : 3 marches',X,Y,{al:seg(t,A(.76),A(.84)),size:v?.38:.44,w:750,bg:VERTP});D.pill('FADH_2 : 2 marches',X,Y-(v?.80:.92),{al:seg(t,A(.86),A(.94)),size:v?.38:.44,w:750,bg:SARCP})}

/* ---- step 3: oxygen takes the electrons, and water forms ---- */
function etape3(t){const v=vert,A=(i,f)=>at(3,i,f),c=v?[X4-2.05,-.60,1.26]:[X4-2.2,-.42,1.10],c3=1-seg(t,A(1,-.06),A(1,.04)),pu=.5+.5*Math.sin(t*4.2);camera(...c);bandes();bicouche();machine('c3',c3);machine('c4');relais('c3',c3);relais('c4');
 const k=seg(t,...T.o2),O=[L(OX[0]+2.4,OX[0],k),L(-6.2,OX[1],k)],sp=seg(t,A(1,.62),A(1,.80)),r=.44,g=D.g;
 // the four electrons: two were waiting, two more come with cytochrome c
 const st=[rel('c4',1),rel('c4',0)],tg=[[-.44,.50],[.44,.50],[-.78,.12],[.78,.12]],go=[A(1,.0),A(1,.05),A(1,.10),A(1,.25)],H4=[0,1,2,3].map(i=>[A(1,.38)+i*.15,A(1,.52)+i*.15]);
 // two cytochromes c, one after the other: each brings one electron
 const cy=[[A(1,-.10),A(1,.07),A(1,.13),A(1,.27)],[A(1,.08),A(1,.23),1e9,2e9]].map(([a,b,c,d])=>{const q=seg(t,a,b),z=seg(t,c,d);return[C4[0]-(1-q)*3.4+z*3.2,C4[1]+.45*Math.sin(Math.PI*q)+z*1.1,Math.min(1,q*4)*(1-seg(z,.45,1))]});
 const mol=[0,1].map(i=>{const s=i?1:-1,w=seg(t,A(1,.84)+i*.15,A(1,1.22)+i*.15);return{x:O[0]+s*(.44+.36*sp)+s*.35*w,y:O[1]-.10*sp-(v?1.85:2.55)*w,w:0}});
 if(t<A(1,.62)){o2(...O,1,r)}
 else for(const m of mol){const a=1-seg(m.w,.75,1);D.shade(m.x,m.y,.6,a)}
 // H+ come from the matrix, then they are H of the water
 for(let i=0;i<4;i++){const m=mol[i>>1],e=HE[i%2],h=seg(t,...H4[i]),s0=[OX[0]+(i-1.5)*.95,-5.6-(i%2)*.4],dst=t<A(1,.62)?[O[0]+(i>>1?.44:-.44)+e[0]*1.05,O[1]+e[1]*1.05]:[m.x+L(e[0]*1.05,e[0],sp),m.y+L(e[1]*1.05,e[1],sp)],a=1-seg(m.w,.75,1),x=L(s0[0],dst[0],h),y=L(s0[1],dst[1],h),w=seg(t,H4[i][1],H4[i][1]+.3);if(t>H4[i][0]-.5){ion(x,y,.30,seg(t,H4[i][0]-.5,H4[i][0]-.2)*(1-w)*a);D.ball('H',x,y,.29,w*a,'H')}}
 if(t>=A(1,.62))for(const m of mol)atomeO(m.x,m.y,r,1-seg(m.w,.75,1));
 for(const k of cy)cytoc(...k);
 for(let j=0;j<4;j++){const e=[O[0]+tg[j][0],O[1]+tg[j][1]],a=go[j];let p;if(j<2)p=t<a?st[j]:saut(j?[st[1],st[0],e]:[st[0],e],seg(t,a,a+.55)*(j?2:1));else{const k=cy[j-2];if(k[2]<.02)continue;p=t<a?CS(k[0],k[1]):saut([CS(...C4),...st.slice().reverse(),e],lin(t,a,a+.8)*3)}const fin=seg(t,H4[j][1],H4[j][1]+.3);elec(...p,(1-fin),1.0)}
 
 zones(1,v?1-seg(t,A(1,-.06),A(1,.02)):1);hud();const b=bords();{const p=P(O[0],mol[1].y),a=seg(t,A(1,1.0),A(1,1.12));D.pill('eau, H_2O',p[0]+(v?2.95:3.45),p[1]-.05,{al:a,size:v?.42:.46,w:750,bg:'#cfe3ff'})}big('IV',...P(X4+NP.c4[0],NP.c4[1]),v?.55:.60,.95,{c:'#fff',w:800});
 {const p=P(O[0]+.9,O[1]);const al=show(t,T.o2[1]-.2,A(1,.30),.3);nomme('oxygène, O_2',[O[0]+.75,O[1]-.1],v?[b.r-2.0,p[1]-1.9]:[p[0]+4.05,p[1]-1.5],al,{bg:'#ffd9d4',w:750})}
 {const al=show(t,A(0,.66),A(1,.02),.3);hud();for(let j=0;j<2;j++){const p=P(...st[1-j]);D.ring(p[0],p[1],(.34+.05*pu)*V.u/U,al*.9,GOLD,.07)}const p=P(...OX);D.ring(p[0],p[1],(1.05+.10*pu)*V.u/U,al,RED,.09)}
 // the equation, term after term
 {const x=v?0:b.l+3.15,y=v?b.b+1.35:.55,q=(i,f)=>seg(t,A(1,f),A(1,f+.08)),W=[['O_2','#c22b1c',0,.0],['4 électrons',OCRE,1,.14],['4 H^+',ROSE,2,.44],['2 H_2O','#1f55e0',3,.72]];const a=seg(t,A(1,-.04),A(1,.04));
  if(v){card(0,y,11.0,1.55,a);colore([['O_2','#c22b1c',800],[' + ',INK,600],['4 e^−',OCRE,800],[' + ',INK,600],['4 H^+',ROSE,800],[' → ',INK,700],['2 H_2O',BLUE,800]].filter((_,i)=>i<1||(i<3?t>A(1,.14):i<5?t>A(1,.44):t>A(1,.72))),0,y+.22,.60,a);big('soit 2 NADH pour 1 O_2',0,y-.42,.34,q(1,.76),{w:550,c:GRIS})}
  else{card(x,y,4.9,5.3,a);W.forEach(([s,c,i,f])=>{const Y=y+1.95-i*1.12-(i==3?.22:0);big(s,x,Y,.60,a*q(1,f),{w:800,c});if(i&&i<3)big('+',x-2.02,Y,.52,a*q(1,f),{w:700})});const l=a*q(1,.68);if(l>0){g.globalAlpha=l;g.fillStyle=INK;g.fillRect(D.X(x-2.0),D.Y(y-.80),4.0*U,.06*U);g.globalAlpha=1}big('(les électrons de 2 NADH)',x,y-2.28,.32,q(1,.78),{w:550,c:GRIS})}}}

/* overview of the four complexes */
const VUE=v=>v?[-1.68,-1.05,.62]:[-1.55,-.62,.72];
/* without oxygen, everything waits */
function panne(t){const v=vert,A=(i,f)=>at(3,i,f),ko=seg(t,A(2,.30),A(2,.40)),re=seg(t,A(3,.02),A(3,.16)),k=ko*(1-re);camera(...VUE(v));bandes();bicouche();for(const n of['c1','c2','c3','c4'])machine(n);
 const dep=SC[3].beats[2].t0-4.4,fin=A(2,.30)-3.4;flux(t,dep,2.9,{fin,h:0,al:1-seg(t,A(2,.28),A(2,.38))});o2(...OX,1-k);
 if(k>0){D.place(...OX,.80,k,t);
  FILE.forEach((p,i)=>{const s=A(2,.42)+i*.13,q=seg(t,s,s+.3)*k;if(i==2)cytoc(...C4,k,.70);if(i==5)quinone(Q3,0,k);if(q>0)elec(...p,q,1.25)});nadh(...DN,NZ,k*seg(t,A(2,.60),A(2,.70)),2)}
 if(t>A(3,.10))flux(t,A(3,.06),2.9,{h:0});
 zones();hud();const b=bords();const q=P(...OX);croix(q[0],q[1],v?.42:.50,k);
 D.pill('sans O_2',q[0]+(v?.2:.3),P(0,-3.0)[1],{al:k,size:v?.42:.50,w:750,bg:'#ffd9d4'});
 D.pill('les électrons sont coincés',v?0:P(-3.2,0)[0],v?b.b+.75:b.b+.75,{al:seg(t,A(2,.58),A(2,.66))*(1-re),size:v?.44:.54,w:750,bg:'#ffd9d4'});
 const f=seg(t,A(3,.30),A(3,.42)),r=seg(t,A(3,.56),A(3,.64));if(r>0){const x=v?b.l+3.15:b.l+2.95,y=v?b.b+1.45:b.b+1.65,h=v?2.45:2.7;card(x,y,v?5.8:5.3,h,r);colore([['O_2','#c22b1c',800],[' + ',INK,700],['électrons',OCRE,750],[' + ',INK,700],['H^+',ROSE,800]],x,y+h/2-.55,v?.42:.42,r);D.arrow(x,y+.32,x,y-.18,r*seg(t,A(3,.74),A(3,.82)),INK,.09);colore([['H_2O',BLUE,800],['  réduit',INK,750]],x,y-.62,v?.50:.56,r*seg(t,A(3,.84),A(3,.90)))}
 if(f>0){D.ring(q[0],q[1],(1.15+.05*Math.sin(t*4))*V.u/U,f,GOLD,.12);D.pill('accepteur final :|celui qui reçoit à la fin',v?b.r-3.0:Math.min(q[0]-.2,b.r-3.4),P(0,-3.75)[1]-(v?.5:.2),{al:f,size:v?.42:.50,w:750,bg:GOLD})}}

/* ---- step 4: FADH2 and complex II ---- */
function etape4(t){const v=vert,A=(i,f)=>at(4,i,f),W=VUE(v),c=v?LC(t,[X2+1.5,-2.0,1.20],[[A(1,.12),A(1,.34),W]]):LC(t,[X2+1.4,-1.08,1.0],[[A(1,.12),A(1,.34),W]]);camera(...c);bandes();bicouche();for(const n of['c1','c2','c3','c4'])machine(n);const rk=1-seg(t,A(1,.2),A(1,.34));relais('c2',1);if(rk<1){relais('c3',1-rk);relais('c4',1-rk)}o2(...OX);
 const k=seg(t,...T.fadh),x=DF[0]+(1-k)*6.6,y=DF[1]-(1-k)*3.2;if(t<K4[0])fadh(x,y,FZ,1);else fadh(...DF,FZ,0);
 passage(t,K4,{f:1,h:0,porteur:0});if(t>=K4[0]){const a=K4[1]-K4[0],q=seg(t,K4[1]+.3,K4[1]+1.6);fadh(DF[0]+q*6,DF[1]-q*2.6,FZ,1-seg(q,.6,1),t<K4[0]+.2*a?1:0,1-seg(t,K4[0]+.6*a,K4[0]+.9*a))}
 zones(1,1,seg(t,A(1,.20),A(1,.36)));hud();const b=bords();big('II',...P(X2+NP.c2[0],NP.c2[1]),(v?.60:.72)*(V.u/U)/1.05,.95,{c:'#fff',w:800});
 {const p=P(DF[0]+.6,DF[1]);const vide=K4[0]+.2*(K4[1]-K4[0]);for(const[s,a,z]of[['FADH_2',T.fadh[1]-.1,vide+.15],['FAD',vide-.05,A(1,.05)]])D.pill(s,p[0]+.2,p[1]-(v?1.25:1.15),{al:show(t,a,z,.25),size:v?.46:.50,w:750,bg:SARCP})}
 [['III',X3+.1,-2.75,.48,'#e2d8fd'],['c',(C3[0]+C4[0])/2+.1,4.05,.62,'#ffc4c9'],['IV',X4+.1,-2.75,.76,'#d3dbfd'],['O_2',X4-3.0,-1.55,.92,'#ffd9d4']].forEach(([s,px,py,f,bg],i)=>{const p=P(px,py),a=seg(t,A(1,f),A(1,f+.05))*seg(t,A(1,.3),A(1,.4))*(i==1?1-seg(t,A(1,.88),A(1,.93)):1);if(i==3)return;D.pill(v?s:i==1?'cytochrome c':'complexe '+s,p[0],Math.min(p[1],b.h-(v?1.9:.95)),{al:a,size:v?.42:.46,w:750,bg})});
 {const p=P(OX[0],-3.85),a=seg(t,A(1,.90),A(1,.96));D.pill('oxygène',P(X4+.1,0)[0],P(0,-2.75)[1]-(v?.85:.85),{al:a,size:v?.42:.46,w:750,bg:'#ffd9d4'})}}

/* ---- step 5: the pumps ---- */
function etape5a(t){const v=vert,A=f=>at(5,0,f),c=v?[X1+.5,-1.3,1.02]:[X1+1.0,-1.35,.98],pk=seg(t,A(.56),A(.66));camera(...c);bandes();bicouche();machine('c1');machine('c2');relais('c1');
 nuee(t,4,X1-5,X1-.2,-5.4,-3.2,1,.36,2);nuee(t,3,X1-6,X1+3.5,2.3,3.2,1,.36,11);
 // electrons go down the stops, sparks fly to the channel
 const t0=SC[5].t0+.45,per=2.6;for(let n=0;n<=Math.floor((t-t0)/per);n++){const a=t0+n*per;for(let j=0;j<2;j++){const s=a+j*.28,u=lin(t,s,s+1.9);if(t<s||u>=1)continue;const p=saut([D.seats(...DN,NZ)[1+j],...[0,1,2,3].map(i=>rel('c1',i)),QS(Q1,0,j)],u*5);elec(...p)}
  for(let i=0;i<4;i++){const s=a+.55+i*.36,u=(t-s)/1.0;if(u>0&&u<1){const r=rel('c1',i),e=ez(u);eclair(L(r[0]-.2,X1-1.30,e*pk+e*(1-pk)*.25),L(r[1]+.2,-.2+i*.1,e*pk)+(1-pk)*e*.9,.80,Math.min(1,u*5)*(1-seg(u,.75,1)))}}}
 nadh(...DN,NZ,1,mod(t-t0,per)<.28&&t>t0?1:t<t0?2:0,0);quinone(Q1,0,1);
 if(t>A(.60))for(let n=0;n<9;n++){const a=A(.62)+n*.62,u=(t-a)/1.25;if(u<=0||u>=1.3)continue;const q=suit([[X1-1.75+(n%2?.7:-.7),-3.4],[X1-1.75,-1.9],[X1-1.75,-.5],[X1-1.75,1.0],[X1-1.75,2.0],[X1-1.75+(n%2?1:-1),3.0]],ez(Math.min(1,u))*5);ion(q[0],q[1]+Math.max(0,u-1),.36,Math.min(1,u*6)*(1-seg(u,1,1.3)))}
 zones();hud();const b=bords();
 {const a=show(t,A(.10),A(.60),.3),p=v?[b.l+2.6,b.b+1.2]:[b.l+3.3,b.b+1.15];D.pill('énergie libérée',...p,{al:a,size:v?.42:.48,w:750,bg:JAUNE});eclair(p[0]-(v?2.35:2.65),p[1],1.0,a)}
 nomme('pompe à protons',[X1-1.75,.1],v?[b.l+2.5,b.h-2.05]:[P(X1-3.9,0)[0]+.4,b.h-1.75],seg(t,A(.80),A(.88)),{bg:'#ffb6d5',w:750});
 D.pill('transport actif :|il faut de l’énergie',v?b.l+2.9:b.l+3.2,b.b+1.2,{al:seg(t,A(.92),A(1.0)),size:v?.40:.46,w:700,bg:ROSEP})}
/* how many H+ each complex pumps */
function compteur(n,s,k,al,o={}){if(al<.01)return;const v=vert,p=P(XC[n]+(CAN[n]??.1),vert?3.35:2.95);D.pill(s,cl(p[0]+(o.dx||0),bords().l+.8,bords().r-.9),Math.min(p[1],bords().h-(v?1.95:1.45)),{al,size:(v?.52:.66),z:1+.25*bump(k,0,1),w:800,bg:o.bg||'#fff',fg:o.fg||ROSE})}
function etape5b(t){const v=vert,A=(i,f)=>at(5,i,f),b1=SC[5].beats,W=VUE(v);camera(...W);bandes(1,seg(t,A(1,0),A(3,1))*.35);bicouche();for(const n of['c1','c2','c3','c4'])machine(n);o2(...OX);const fin2=A(3,.02);
 nuee(t,5,-12,7.2,-6.2,-4.2,1,.36,31);nuee(t,3+seg(t,A(1,.2),A(1,1))*5+seg(t,A(2,.1),A(2,.8))*4,-12.5,9,2.7,3.9,.9,.36,3);
 // sentence 1: the three pumps work
 if(t<b1[2].t0+1.5){for(const[n,f]of[['c1',.12],['c3',.26],['c4',.38]])for(let i=0;i<8;i++){const a=A(1,f)+i*.72;if(a<b1[2].t0-.6)pompe(n,t,a,a+.7,1)}
  hud();for(const[n,f]of[['c1',.12],['c3',.24],['c4',.36]]){const p=P(XC[n]+CAN[n],-3.0),al=show(t,A(1,f),b1[2].t0+.1,.3);D.arrow(p[0]+(v?.62:.72),P(0,-1.7)[1],p[0]+(v?.62:.72),P(0,2.3)[1],al,ROSE,.13);D.pill((v?'':'pompe ')+NUM[n],Math.min(p[0],bords().r-1.5),P(0,n=='c1'?-2.35:-2.9)[1],{al,size:v?.42:.48,w:750,bg:'#ffb6d5'})}back()}
 // sentences 2 and 3: the count for NADH, then for FADH2
 if(t>b1[2].t0-.2&&t<fin2+.4)passage(t,T.n5,{h:1,al:1-seg(t,fin2,fin2+.3)});if(t>fin2-.2)passage(t,T.f5,{f:1,h:1});
 zones();hud();const b=bords(),un=1-seg(t,fin2-.1,fin2+.2);
 for(const[n,s,x]of[['c1','4',T.n5[1]],['c3','4',T.n5[3]],['c4','2',T.n5[5]]])compteur(n,'+'+s,(t-x)/.5,un*seg(t,x-.15,x+.05));
 compteur('c2','0',0,seg(t,A(3,.12),A(3,.18)),{fg:GRIS});for(const[n,s,x]of[['c3','4',T.f5[3]],['c4','2',T.f5[5]]])compteur(n,'+'+s,(t-x)/.5,seg(t,x-.15,x+.05));
 {const a=seg(t,A(2,.84),A(2,.90)),a2=seg(t,A(3,.88),A(3,.94)),y=v?Math.max(b.b+1.65,P(0,-6.4)[1]):b.b+.78,k=seg(t,A(3,.0),A(3,.14)),x1=L(v?0:P(-1.7,0)[0],v?b.l+3.1:P(-1.7,0)[0]-3.4,k);D.pill('NADH : 10 H^+',x1,y,{al:a,size:L(v?.56:.72,v?.44:.56,k),w:800,bg:VERTP});D.pill('FADH_2 : 6 H^+',v?b.r-3.0:P(-1.7,0)[0]+3.4,y,{al:a2,size:v?.44:.56,w:800,bg:SARCP})}}

/* ---- step 6: the gradient ---- */
function etape6(t){const v=vert,A=(i,f)=>at(6,i,f),pas3=t>SC[6].beats[2].t0+1,g=D.g,k=pas3?1:seg(t,A(0,.05),A(1,.0));camera(...(pas3?(v?[X5+3.4,.35,1.12]:[X5+3.2,.15,1.05]):v?[X4+2.2,-.35,.98]:[X4+1.2,-.45,.90]));const z=V.u/U,b=bords(),wl=(b.l+HX/U*0)/z,cx=pas3?X5+3.3:X4+(v?2.2:1.2),l=cx+b.l/z,r=cx+b.r/z;bandes(1,.15+k*.75);bicouche();if(!pas3){for(const n of['c3','c4'])machine(n);machine('c2')}
 // above: more and more H+. below: few
 const N=L(6,v?20:34,k);nuee(t,N,l+.4,r-.4,1.75,v?5.2:4.1,1,.36,3);if(!pas3)nuee(t,L(7,2,k),l+1,r-1,-4.6,-2.6,1,.36,50);else(v?[[r-.95,-2.18],[X5+2.1,-4.75]]:[[l+4.9,-2.95],[r-1.5,-2.35]]).forEach(([x,y],i)=>ion(x+.14*Math.sin(t*.8+i*2),y+.10*Math.sin(t*1.1+i*3),.36));
 if(!pas3)for(let i=0;i<40;i++){const a=SC[6].t0+.5+i*.62;if(a>A(1,.1))break;pompe(i%3?'c3':'c4',t,a,a+.55,1)}
 // charges along the two faces
 const q=pas3?1:seg(t,A(1,.76),A(1,.83)),q2=pas3?1:seg(t,A(1,.88),A(1,.95));const step=v?1.35:1.1;for(let x=Math.ceil(l/step)*step;x<r;x+=step){const dansM=!pas3&&(Math.abs(x-X3)<2.5||Math.abs(x-X4)<2.4);if(!dansM){big('+',x,1.42,.58,q,{c:ROSE,w:800});big('−',x,-1.46,.58,q2,{c:'#2b46b5',w:800})}}
 if(pas3){ // three H+ try to cross, and bounce back
  for(const[x,s]of[[X5+1.2,.34],[X5+4.6,.62],[X5+2.8,.90]]){for(let n=0;n<2;n++){const a=A(3,s)+n*2.2,u=(t-a)/1.6;if(u<=0||u>=1)continue;const y=3.2-(3.2-1.55)*Math.sin(Math.PI*Math.min(1,u*1.0));ion(x+(u-.5)*1.1,y,.42,Math.min(1,u*8)*(1-seg(u,.88,1)));if(u>.45&&u<.75)D.land(x,1.35,(u-.45)/.3,RED,.7)}}
  D.g.globalAlpha=1}
 zones();hud();
 if(!pas3){const xm=v?2.75:4.75,on=(i,f0,f1)=>show(t,A(i,f0),f1,.35);D.pill('beaucoup de H^+',xm,P(0,v?3.6:2.42)[1],{al:on(0,.30,A(1,.06)),size:v?.46:.56,w:750,bg:ROSEP});D.pill('peu de H^+',xm,P(0,-3.3)[1],{al:on(0,.78,A(1,.06)),size:v?.46:.56,w:750});
  const X=v?.55:1.75,y1=P(0,2.7)[1],y2=P(0,-2.9)[1],a=seg(t,A(1,.02),A(1,.12)),q1=seg(t,A(1,.24),A(1,.32)),xc=v?3.2:5.15,yc=P(0,-.02)[1];D.arrow(X,y1,X,L(y1,y2,seg(t,A(1,.02),A(1,.26))),a,INK,.17);D.pill('gradient : une différence|entre deux côtés',xc-(v?.15:.1),yc,{al:seg(t,A(1,.13),A(1,.19))*(1-q1),size:v?.36:.46,w:750,bg:GOLD});
  card(xc,yc,v?4.5:6.3,v?1.75:2.1,q1,'#fff0c4');big('gradient électrochimique',xc,yc+(v?.50:.60),v?.32:.43,q1,{w:800});colore([[_('électro- :','electro-:'),'#2b46b5',750],[_(' les charges + et −',' + and − charges'),INK,550]],xc,yc-(v?.05:.03),v?.305:.39,q1);colore([[_('-chimique :','-chemical:'),ROSE,750],[_(v?' les H^+':' la quantité de H^+',v?' the H^+':' the amount of H^+'),INK,550]],xc,yc-(v?.52:.62),v?.305:.39,q1);
  {const p=seg(t,A(1,.77),A(1,.83)),o={size:v?.38:.46,w:750,bg:ROSEP},y=P(0,v?3.4:2.45)[1];D.pill(v?'plus acide|(pH plus bas)':'plus acide (pH plus bas)',v?3.0:5.05,y,{...o,al:seg(t,A(1,.64),A(1,.70))*(1-p)});D.pill(v?'plus acide|(pH plus bas),|plus positif':'plus acide (pH plus bas),|plus positif',v?3.0:5.05,y,{...o,al:p})}D.pill('moins acide,|plus négatif',v?3.0:5.05,P(0,-3.15)[1],{al:seg(t,A(1,.89),A(1,.96)),size:v?.38:.46,w:750,bg:'#d3dcff'})}
 else{const a=show(t,A(3,.02),SC[7].t0+.45,.35),p=P(X5+.1,0),y1=P(0,3.6)[1],y2=P(0,-3.4)[1],X=b.l+1.0;D.arrow(X,y1,X,y2,a,ROSE,.18);D.pill('attirés vers|la matrice',X+1.75,P(0,v?-2.45:-2.95)[1],{al:a,size:v?.40:.46,w:750,bg:ROSEP});nomme('queues grasses : une charge|ne passe pas',[X5+3.3,-.05],v?[2.05,P(0,-3.2)[1]]:[P(X5+5.0,0)[0],P(0,-3.0)[1]],seg(t,A(3,.54),A(3,.62)),{bg:'#ffe9b8',w:750})}}

/* water behind a dam: the same idea. o.r: the wheel turns */
function barrage(t,x,y,w,al,o={}){const s=w/9;D.pic('barrage',x,y,w,al);const g=D.g;if(o.eau){for(let i=0;i<9;i++){const u=mod(t*.42+i/9,1),q=suit([[-1.6,-1.2],[-.7,-1.25],[0,-1.52],[.7,-1.3],[1.9,-1.2]],u*4);g.globalAlpha=al*Math.min(1,u*6)*(1-seg(u,.85,1))*.9;g.fillStyle='#ffffff';g.beginPath();g.arc(D.X(x+q[0]*s),D.Y(y+(q[1]+.10*Math.sin(i*2.4))*s),.075*s*D.u,0,7);g.fill()}g.globalAlpha=1}if(o.roue!==0)D.pic('roue',x+.02*s,y-1.18*s,2.35*s,al,-(o.a||0))}
function reserve(t){const v=vert,A=f=>at(6,2,f),b=bords(),X=(b.l+b.r)/2,w=v?10.6:7.3,h=v?3.85:6.4,g=D.g,k2=seg(t,A(.42),A(.60));
 const C1=v?[X,b.h-2.60]:[X-4.40,-.05],C2=v?[X,b.h-6.85]:[X+4.40,-.05],k1=seg(t,SC[6].beats[2].t0+.35,SC[6].beats[2].t0+.8);
 const fen=(c,al,f)=>{card(c[0],c[1],w+.3,h+.3,al);g.save();g.globalAlpha=al;D.rr(D.X(c[0]-w/2),D.Y(c[1]+h/2),w*U,h*U,.25*U);g.clip();f();g.restore();hud()};
 fen(C1,k1,()=>{const z=v?.62:.78;petit(C1[0],C1[1]-.25,z);V={u:D.u,ox:D.ox,oy:D.oy};bandes(k1,.9);bicouche(k1);nuee(t,v?15:17,-(w/2)/z+.6,(w/2)/z-.6,1.75,(h/2+.25)/z-.5,k1,.38,4);nuee(t,1,1,4,-2.4,-2.0,k1,.38,60)});
 fen(C2,k2,()=>{g.globalAlpha=k2;g.fillStyle='#dff1fd';g.fillRect(D.X(C2[0]-w/2),D.Y(C2[1]+h/2),w*U,h*U);barrage(t,C2[0],C2[1]-(v?.12:.35),v?6.4:7.2,k2,{roue:0})});
 const s=v?.42:.52;D.pill('H^+',C1[0]+(v?-3.2:0),C1[1]+h/2-(v?.62:.55),{al:k1,size:s,w:750,bg:ROSEP});D.pill('membrane',C1[0]+(v?3.4:0),C1[1]-h/2+(v?.55:.75),{al:k1,size:s,w:750});
 D.pill('eau',C2[0]-(v?3.2:2.0),C2[1]+h/2-(v?.62:.55),{al:k2,size:s,w:750,bg:'#bfe3fb'});D.pill('barrage',C2[0]+(v?3.4:2.2),C2[1]+(v?.75:1.35),{al:k2,size:s,w:750});
 if(!v)big('=',X,-.05,.9,k2,{w:800});D.pill('énergie en réserve',X,v?C1[1]-2.1:C1[1]-h/2-.42,{al:seg(t,A(.10),A(.24)),size:v?.46:.58,w:800,bg:GOLD})}

/* ---- steps 7 and 8: the ATP synthase ---- */
function porte(t){const v=vert,A=(i,f)=>at(7,i,f),W=v?[X5+.35,-1.55,.98]:[X5+.6,-1.75,.86],Z=v?[X5+.35,.10,1.45]:[X5-1.1,.05,1.42],c=LC(t,W,[[A(1,-.06),A(1,.16),Z],[SC[7].beats[2].t0-.1,A(2,.12),v?[X5+.35,-3.3,.86]:[X5-1.3,-1.75,.86]]]);camera(...c);const s=ROT(t),b=bords(),z=V.u/U,l=c[0]+b.l/z,r=c[0]+b.r/z;bandes(1,.85);bicouche();
 nuee(t,v?11:18,l+.3,X5-1.2,2.0,v?4.9:3.7,1,.36,7);nuee(t,v?6:9,X5+3.0,r-.2,2.0,v?4.9:3.7,1,.36,21);nuee(t,2,l+1,X5-3,-4.6,-2.4,1,.36,50);
 synthase(t,X5,0,s,{tete:seg(t,A(2,.10),A(2,.3)),p0:-60});
 zones(1,v?1-seg(t,A(1,.55),A(1,.62)):1);hud();
 {const a=show(t,A(0,.20),A(1,.0),.3);nomme('une seule porte',[X5+1.65,1.5],v?[b.r-2.3,b.h-1.85]:[5.5,2.72],a,{bg:GOLD,w:750,size:v?.42:.48})}
 {const a=show(t,A(0,.62),A(1,.0),.3),p0=P(X5+3.45,1.9),p1=P(X5+3.45,-3.0);D.arrow(...p0,...p1,a,ROSE,.18)}
 {const a=show(t,A(1,.22),SC[7].beats[2].t0+.3,.35),y=P(0,-2.0)[1],p=P(X5,0);if(a>0){const R=1.95*z,g=D.g,X=p[0],Y=P(0,v?1.75:1.52)[1];g.globalAlpha=a;g.strokeStyle=INK;g.lineWidth=.10*U;g.lineCap='round';g.beginPath();for(let i=0;i<=24;i++){const w=Math.PI*(.12+.76*i/24),q=[X+R*Math.cos(w),Y-.30*z*Math.sin(w)+.3];g[i?'lineTo':'moveTo'](D.X(q[0]),D.Y(q[1]))}g.stroke();g.globalAlpha=1;const e=[X-R*.93,Y+.20];g.globalAlpha=a;g.fillStyle=INK;g.beginPath();g.moveTo(D.X(e[0]-.14),D.Y(e[1]+.22));g.lineTo(D.X(e[0]-.06),D.Y(e[1]-.28));g.lineTo(D.X(e[0]+.42),D.Y(e[1]-.06));g.fill();g.globalAlpha=1}
  nomme('anneau : il tourne',[X5-.9,-1.0],v?[-2.4,P(0,-2.75)[1]]:[p[0]-.3,P(0,-2.3)[1]],a,{bg:'#ffcf9c',w:750})}
 {const a=show(t,A(1,.60),SC[7].beats[2].t0+.3,.35),R=v?2.05:2.45,x=v?b.r-2.5:b.l+3.0,y=v?b.b+2.6:-.75;if(a>0){loupe([x,y],x,y,R,a,al=>{const g=D.g;g.globalAlpha=al;g.fillStyle='#dff1fd';g.fillRect(D.X(x-R),D.Y(y+R),2*R*U,2*R*U);barrage(t,x,y+R*.45,R*3.7,al,{eau:1,a:t*2.2})},{cone:0});D.pill('turbine d’un barrage',x,y-R+(v?.05:.0),{al:a,size:v?.38:.46,w:750,bg:'#bfe3fb'})}}
 {const a=seg(t,A(2,.62),A(2,.74)),x=v?0:b.l+3.75,y=v?b.b+1.45:-1.9,w=v?10.6:6.7,h=v?2.4:3.5;if(a>0){card(x,y,w,h,a);if(v){big('chimiosmose',x,y+.72,.56,a,{w:800});colore([['chimi-',OCRE,750],[' : une réaction chimique',INK,550]],x,y+.02,.40,a);colore([['-osmose',ROSE,750],[' : pousser (mot grec)',INK,550]],x,y-.62,.40,a)}else{big('chimiosmose',x,y+1.12,.68,a,{w:800});colore([['chimi-',OCRE,750],[' : une réaction',INK,550]],x,y+.22,.43,a);colore([['-osmose',ROSE,750],[' : pousser',INK,550]],x,y-.45,.43,a);big('(mot grec)',x,y-1.08,.38,a,{w:500,c:GRIS})}}}}

/* the head seen from the membrane. f: degrees turned by the shaft; the shaft points to the top at the start.
   Each place goes through: open, half closed, closed. q(i): what is in the place i */
const LIEU=[90,-30,-150].map(a=>[2.30*Math.cos(a*Math.PI/180),2.30*Math.sin(a*Math.PI/180),a*Math.PI/180]);
function dessus(t,x,y,z,f,al,q){const n=Math.floor(f/120),u=f/120-n,m=mod(n,3),e=seg(u,.25,.75),W=(a,b)=>[x+a*z,y+b*z];D.pic('ombre',x+.2,y-.5,10.5*z,al*.26);D.pic('de'+m,x,y,9*z,al);if(e>0)D.pic('de'+(m+1)%3,x,y,9*z,al*e);D.pic('ca'+Math.floor(mod(f-90,360)/6)%60,x,y,2.7*z,al);
 LIEU.forEach(([a,b,th],i)=>{const o=q(i);if(!o)return;const r=[Math.cos(th),Math.sin(th)],tg=[-r[1],r[0]],zz=.44,L_=3.62*zz,d=o.d||0,p=[a-tg[0]*(L_/2-.10)+r[0]*(o.out||0),b-tg[1]*(L_/2-.10)+r[1]*(o.out||0)],A=Math.atan2(tg[1],tg[0]),h=al*(o.al??1);
  if(o.n==3)D.atp(...W(...p),A,3,h,zz*z);else{D.atp(...W(p[0]+tg[0]*.0,p[1]),A,2,h,zz*z);pi_(...W(p[0]-tg[0]*d+r[0]*d*.5+(o.po||0)*r[0],p[1]-tg[1]*d+r[1]*d*.5+(o.po||0)*r[1]),.46*zz*z,h)}})}
/* the two halves of the picture: from the side, and from the membrane */
function tete(t){const v=vert,A=(i,f)=>at(8,i,f),b=bords(),g=D.g,k=seg(t,A(1,-.04),A(1,.16)),f=keys(t,0,[[A(2,.02),A(2,.60),240,1],[A(3,-.02),A(3,.22),360,1],[A(3,.62),A(3,1.05),480,1]]),s0=ROT(t),s=k>0?ROT(A(1,-.04))+f+ (t<A(2,0)?0:0):s0;
 // from the side
 const W=v?[X5+.3,-2.65,1.02]:[X5-.2,-2.62,.95],Z=[X5+(v?0:5.9),v?-4.6:-2.3,.86];camera(...LC(t,W,[[A(1,-.06),A(1,.16),Z]]));const cote=v?1-k:1;
 if(cote>0||!v){bandes(1,.85);bicouche();synthase(t,X5,0,s,{h:1,tete:0});if(k<1)nuee(t,8,X5-8,X5-1.6,2.0,3.4,1-k,.36,7)}
 zones(1-k);hud();
 nomme('anneau',[X5-1.0,.0],v?[b.l+1.6,P(0,-.1)[1]]:[P(X5-4.3,0)[0],P(0,-.0)[1]-.1],show(t,A(0,.16),A(1,.0),.3),{bg:'#ffcf9c',w:750});nomme('tige : elle tourne',[X5-.15,-2.3],v?[b.l+2.4,P(0,-2.35)[1]]:[P(X5-5.0,0)[0],P(0,-2.35)[1]],show(t,A(0,.32),A(1,.0),.3),{bg:'#ffe0b3',w:750});nomme('tête : immobile',[X5-1.6,-5.6],v?[b.l+2.3,P(0,-6.9)[1]]:[P(X5-5.0,0)[0],P(0,-5.0)[1]],show(t,A(0,.70),A(1,.0),.3),{bg:'#cfdcff',w:750});
 if(k<=0)return;
 // from the membrane: a large round window
 const R=v?4.05:3.72,x=v?0:b.r-R-.55,y=v?b.b+R+.95:-.15,z=v?.88:.80,pi_a=seg(t,A(1,.52),A(1,.62))*(1-seg(t,A(2,.5),A(2,.62)));
 if(v&&k>0){g.globalAlpha=k;g.fillStyle='#fff3e8';g.fillRect(0,0,D.W,D.H);g.globalAlpha=1}
 loupe(v?[0,b.h-1]:P(X5,-4.4),x,y,R*(.85+.15*pop(k)),k,al=>{const entre=seg(t,A(1,.42),A(1,.95)),j=t>A(2,.66),out=seg(t,A(3,.16),A(3,.52));
  dessus(t,x,y-.05,z,f,al,i=>{if(i==0){if(out>=1){const e=seg(t,A(3,.80),A(3,1.05));return e>0?{n:2,d:.16,out:(1-e)*2.6,al:Math.min(1,e*3)}:null}if(entre<=0)return null;return j?{n:3,out:out*3.0,al:1-seg(out,.6,1)}:{n:2,d:.18*(1-seg(t,A(2,.40),A(2,.66)))+.02,out:(1-entre)*2.7,al:Math.min(1,entre*3)}}
   const e0=seg(t,A(1,.30+.12*i),A(1,.40+.12*i));if(i==1){const o=seg(t,A(2,.24),A(2,.50)),n=seg(t,A(2,.54),A(2,.74));return o<1?{n:3,al:e0*(1-seg(o,.5,1)),out:o*2.8}:n>0?{n:2,d:.16,out:(1-n)*2.6,al:Math.min(1,n*3)}:null}
   {const c=t>A(2,.30),o=seg(t,A(2,.62),A(2,.92)),n=seg(t,A(3,.0),A(3,.2));return o<1?{n:c?3:2,d:.16,al:e0*(1-seg(o,.5,1)),out:o*2.8}:n>0?{n:t>A(3,1.0)?3:2,d:.14,out:(1-n)*2.6,al:Math.min(1,n*3)}:null}});
  if(j){const u=(t-A(2,.66))/.9;D.land(x+LIEU[0][0]*z,y+LIEU[0][1]*z,u,GOLD,1.2)}});
 D.pill('la tête, vue de la membrane',x,y-R+(v?.0:.12),{al:v?k*(1-pi_a):k,size:v?.40:.44,w:700});
 {const p=[x+LIEU[0][0]*z,y+LIEU[0][1]*z],a=seg(t,A(1,.36),A(1,.46));cadre(p[0],p[1]+.05*z,2.95*z,2.30*z,a*(.75+.25*Math.sin(t*4)));}
 const st=[[A(1,.44),A(2,.08),'ouverte : ADP et Pi entrent'],[A(2,.10),A(2,.64),'elle se ferme…'],[A(2,.68),A(3,.06),'fermée : ATP !'],[A(3,.10),A(3,.66),'ouverte : l’ATP sort'],[A(3,.74),null,'et ça recommence']];
 for(const[a,z_,s]of st){const al=z_==null?seg(t,a,a+.3):show(t,a,z_,.25);D.pill(s,x,y+R-(v?-.10:.05),{al,size:v?.46:.50,w:750,bg:s=='fermée : ATP !'?BLUE:GOLD,fg:s=='fermée : ATP !'?'#fff':INK})}
 D.pill('Pi : phosphate libre|(i : inorganique)',v?0:b.l+2.9,v?y-R+.05:b.b+1.0,{al:pi_a,size:v?.38:.44,w:650,bg:'#ffe2ae'})}

/* one whole turn: 8 H+ and 3 ATP. Then full speed */
function tour(t){const v=vert,A=f=>at(8,4,f),b=bords(),c=v?[X5+.35,-3.1,.86]:[X5+3.2,-1.95,.86],a0=SC[8].beats[4].t0+.3,a1=A(.60),vit=seg(t,A(.68),A(.80)),s=15+keys(t,0,[[a0,a1,375,1]])+(t>A(.68)?(t-A(.68))*L(0,900,vit)*.8:0),n=t<a0?0:Math.min(8,Math.max(0,Math.floor((s-15-0)/45))),m=t<A(.68)?Math.min(3,Math.floor((s-15+1)/120)):3;camera(...c);bandes(1,.85);bicouche();const z=V.u/U,l=c[0]+b.l/z;
 nuee(t,v?8:14,l+.3,X5-1.4,2.0,v?4.9:3.7,1,.36,7);nuee(t,v?4:4,X5+3.0,X5+(v?5:5),2.0,v?4.9:3.7,1,.36,21);
 synthase(t,X5,0,s,{tete:0,h:1});
 // ATP leaves the head, one for each third of a turn
 for(let i=0;i<3;i++){const s1=a0+(a1-a0)*((i+1)*120)/375,u=(t-s1+.25)/1.5,sd=[1,-1,1][i];if(u>0&&u<1)D.atp(X5+sd*(1.0+3.0*ez(u)),-4.55-.7*ez(u),sd>0?0:Math.PI,3,Math.min(1,u*5)*(1-seg(u,.75,1)),.42)}
 if(vit>0)for(let i=0;i<8;i++){const u=mod(t*2.1+i/8,1),sd=i%2?1:-1;D.atp(X5+sd*(1.1+3.4*u),-4.55-1.6*u*Math.sin(i*2.1),sd>0?0:Math.PI,3,vit*Math.min(1,u*5)*(1-seg(u,.7,1)),.34)}
 zones(1,v?1-seg(t,a0-.1,a0+.3):1);hud();const x=v?0:b.r-3.05,y=v?b.b+1.15:.2,w=v?11.2:5.0,h=v?1.9:4.9,k=seg(t,a0-.1,a0+.3);
 if(v){card(x,y,w,h,k);big('1 tour',x-4.1,y,.50,k,{w:800});for(let i=0;i<8;i++)ion(x-2.2+(i%4)*.62,y+.36-(i>>2)*.68,.27,k*(i<n?1:.16));for(let i=0;i<3;i++)D.atp(x+1.6+0*i,y+.55-i*.55,0,3,k*(i<m?1:.16),.27);big('8 H^+',x-1.25,y-1.25,.0,0);}
 else{card(x,y,w,h,k);big('1 tour',x,y+1.95,.60,k,{w:800});for(let i=0;i<8;i++)ion(x-1.65+(i%4)*.70,y+1.05-(i>>2)*.74,.32,k*(i<n?1:.16));big(n+' H^+',x+1.72,y+.68,.54,k,{w:800,c:ROSE});for(let i=0;i<3;i++)D.atp(x-1.75,y-.62-i*.66,0,3,k*(i<m?1:.16),.36);big(m+' ATP',x+1.45,y-1.28,.54,k,{w:800,c:BLUE})}
 D.pill('100 tours par seconde',v?b.l+3.15:b.r-4.05,v?b.h-.62:-2.74,{al:seg(t,A(.76),A(.84)),size:v?.42:.52,w:800,bg:GOLD})}

/* ---- step 9: the count ---- */
const jetons=(x,y,n,co,dx,dy,z,al,f=()=>1)=>{for(let i=0;i<n;i++){const a=al*f(i);if(a>.01)D.pill('ATP',x+(i%co)*dx,y-Math.floor(i/co)*dy,{al:a,size:z,min:6,w:750,bg:BLUE,fg:'#fff',shadow:0})}};
function compte1(t){const v=vert,b=bords(),X=(b.l+b.r)/2,A=f=>at(9,0,f),w=v?10.8:15.4,h=v?5.6:5.6,y=v?(b.h+b.b)/2:-.30;card(X,y,w,h,1);const dx=v?1.55:2.15,x0=X-(v?4.2:5.9),yb=y+(v?1.25:1.2),r=v?.52:.68;
 for(let i=0;i<4;i++){const k=seg(t,A(.24+i*.04),A(.30+i*.04));ion(x0+i*dx,yb,r*(.6+.4*pop(k)),k)}const q=seg(t,A(.30),A(.40)),xe=x0+3.6*dx+(v?.55:.6);D.arrow(xe-.3,yb,xe+(v?.75:1.25),yb,q,INK,.13);{const z=v?.42:.62;D.atp(xe+(v?1.35:2.1),yb,0,3,q,z)}big('environ 4 H^+',x0+1.5*dx,yb+(v?1.1:1.2),v?.44:.50,seg(t,A(.24),A(.32)),{w:750,c:ROSE});big('1 ATP',xe+(v?2.1:3.2),yb+(v?1.1:1.2),v?.44:.50,q,{w:750,c:BLUE});
 const a1=seg(t,A(.44),A(.52)),a2=seg(t,A(.74),A(.82)),yc=yb-(v?1.0:1.15);accolade(x0-.55,x0+2*dx+.55,yc,.22,a1);accolade(x0+3*dx-.6,x0+3*dx+.6,yc,.22,a2);
 const y1=yc-(v?1.55:1.6),xa=x0+(v?-.35:-.2),xb=x0+3*dx-(v?.45:.35),G=(q,x,y,z,a,o)=>big(q,x,y,z,a,{...o,al:'left'});
 D.pic('an'+Math.floor(mod(t*60,45)/1.5)%30,xa+(v?.35:.45),y1,v?1.6:2.1,a1);G('presque 3',xa+(v?1.35:1.75),y1+.33,v?.44:.54,a1,{w:800});G('pour tourner',xa+(v?1.35:1.75),y1-.36,v?.36:.44,a1,{w:550});
 pi_(xb+.45,y1,v?.40:.54,a2);G('1',xb+(v?1.05:1.35),y1+(v?.62:.66),v?.44:.54,a2,{w:800});G('pour faire entrer',xb+(v?1.05:1.35),y1+(v?.02:-.02),v?.36:.44,a2,{w:550});G('le phosphate',xb+(v?1.05:1.35),y1-(v?.50:.62),v?.36:.44,a2,{w:550})}
function compte2(t){const v=vert,b=bords(),X=(b.l+b.r)/2,A=f=>at(9,1,f),w=v?11.0:16.0,h=v?4.0:3.45;[[0,10,'10 ÷ 4 = 2,5',2.5,.04,.30,VERTP],[1,6,'6 ÷ 4 = 1,5',1.5,.52,.80,SARCP]].forEach(([i,n,s,m,f0,f1,bg])=>{OMB=0;const y=v?(b.h+b.b)/2+1.75-i*4.3:1.72-i*3.85-.15,k=seg(t,A(f0),A(f0)+.4),q=seg(t,A(f1)-.1,A(f1)+.35),x0=X-w/2;card(X,y,w,h,k,bg);
  if(v){i?fadh(x0+1.8,y+.95,.60,k,2):nadh(x0+1.7,y+.95,.66,k,2);for(let j=0;j<n;j++){const g_=j>>2;ion(x0+4.35+(j%4)*.60+g_*0+(g_)*0,y+1.35-g_*.62,.27,k*seg(t,A(f0)+.3+j*.05,A(f0)+.5+j*.05))}big(n+' H^+',x0+8.6,y+.95,.60,k,{w:800,c:ROSE});big(s,x0+3.1,y-1.05,.56,q,{w:750});ATPs(x0+6.0,y-1.05,m,.34,q,1.62)}
  else{i?fadh(x0+1.95,y,.74,k,2):nadh(x0+1.95,y,.82,k,2);big('→',x0+4.05,y+.02,.55,k,{w:700});for(let j=0;j<n;j++){const g_=j>>2;ion(x0+4.95+(j%4)*.70,y+(n>8?.74:.37)-g_*.74,.32,k*seg(t,A(f0)+.3+j*.05,A(f0)+.5+j*.05))}big('→',x0+8.35,y+.02,.55,q,{w:700});big(s,x0+10.9,y+.78,.56,q,{w:750,c:INK});ATPs(x0+9.2,y-.42,m,.40,q,2.12);}OMB=1})}
/* 2 and a half ATP: the last one is half drawn */
function ATPs(x,y,n,z,al,dx){for(let i=0;i<Math.ceil(n);i++){const e=n-i>=1;if(e)D.atp(x+i*dx,y,0,3,al,z);else{D.atp(x+i*dx,y,0,3,al*.22,z);const g=D.g,W=(3.62*z+1.3*z)/2;g.save();g.beginPath();g.rect(D.X(x+i*dx-.5*z),D.Y(y+z),W*U,2*z*U);g.clip();D.atp(x+i*dx,y,0,3,al,z);g.restore()}}}
function compte3(t){const v=vert,b=bords(),X=(b.l+b.r)/2,A=(i,f)=>at(9,i,f),g=D.g,w=v?11.2:16.2;
 const a1=seg(t,SC[9].beats[2].t0+.35,SC[9].beats[2].t0+.8),a28=seg(t,A(2,.26),A(2,.34)),a32=seg(t,A(2,.82),A(2,.90)),y1=v?b.h-3.6:1.55,h1=v?5.7:4.75;card(X,y1,w,h1,a1);
 colore([['1 glucose, avec oxygène',INK,750]],v?X:X-w/2+.55,y1+h1/2-.62,v?.46:.54,a1,{al:v?'center':'left'});
 const C=8,dx=v?1.28:1.20,dy=v?.62:.74,x0=v?X-(C-1)*dx/2:X-w/2+1.05,z=v?.30:.33,yt=y1+(v?1.25:.74);
 for(let i=0;i<32;i++){const col=i<25?BLUE:i<28?'#0f9fb0':i<30?'#7a4fd6':'#d97b00',s=i<28?A(2,.08)+i*.045:i<30?A(2,.52)+(i-28)*.12:A(2,.66)+(i-30)*.12,k=seg(t,s,s+.25);if(k>0)D.pill('ATP',x0+(i%C)*dx,yt-Math.floor(i/C)*dy,{al:k,size:z,min:5,w:750,bg:col,fg:'#fff',shadow:0,z:.6+.4*pop(k)})}
 const yl=yt-4*dy-.10,L_=[['10 NADH × 2,5 = 25',BLUE,A(2,.16)],['2 FADH_2 × 1,5 = 3','#0b7f8d',A(2,.30)],['glycolyse : 2','#7a4fd6',A(2,.52)],['cycle de Krebs : 2','#b86200',A(2,.66)]];
 L_.forEach(([s,c,a],i)=>big(s,v?X+(i%2?2.75:-2.75):X+2.55,v?yl-Math.floor(i/2)*.58:yt-i*dy,v?.36:.44,seg(t,a,a+.35),{w:750,c,al:v?'center':'left'}));
 {const s=a32>.5?'environ 32 ATP':'ATP synthase : environ 28 ATP';D.pill(s,v?X:X+w/2-(a32>.5?2.7:3.8),v?y1-h1/2+.05:y1+h1/2-.62,{al:Math.max(a28*(1-seg(a32,0,.5)),seg(a32,.5,1)),size:v?.50:a32>.5?.54:.44,w:800,bg:a32>.5?GOLD:'#fff4d0'})}}

/* ---- without oxygen ---- */
/* the chain stops: NADH stays full, and the last NAD+ get used up */
function arretO2(t){const v=vert,g=D.g,A=f=>at('sans',0,f),k=seg(t,A(.06),A(.15)),stop=seg(t,A(.22),A(.34)),h=seg(t,A(.30),A(.70)),t1=A(.24),s=t<t1?t*62:t1*62+62*.9*(1-Math.exp(-(t-t1)/.9*.35))/.35;camera(1.72,v?-.6:-.55,v?.445:.672);
 toutes(t,{flux:0,bas:0,ox:1-k,k:.7*(1-h),haut:L(16,2.01,h),s,tete:1-seg(t,A(.40),A(.55)),hs:1});flux(t,SC.sans.t0-9,3.0,{fin:A(.16)-3.0,al:1-seg(t,A(.22),A(.32))});
 if(k>0)D.place(...OX,.80,k,t);
 if(stop>0){FILE.forEach((p,i)=>{const q=seg(t,A(.24)+i*.10,A(.24)+i*.10+.3);if(i==2)cytoc(...C4,stop);if(i==5)quinone(Q3,0,stop);elec(...p,q,1.3)});nadh(...DN,NZ,stop,2)}
 hud();const b=bords(),q=P(...OX);croix(q[0],q[1],v?.34:.44,k);D.pill('sans O_2',q[0]+(v?.1:.2),P(0,-3.0)[1],{al:k,size:v?.38:.46,w:750,bg:'#ffd9d4'});
 // four carriers wait below: they are filled one after the other, and none is emptied
 const y=b.b+(v?1.05:.72),X=v?[-3.95,-1.35,1.25,3.85]:[-3.3,-1.0,1.3,3.6],z=v?.52:.50,fi=[0,0,A(.46),A(.78)],a=seg(t,A(.18),A(.28)),n=2-(t>fi[2]+.9)-(t>fi[3]+.9);
 X.forEach((x,i)=>{const u=i<2?1:seg(t,fi[i],fi[i]+.9),f=i<2?1:seg(t,fi[i]+.8,fi[i]+1.0),s=D.seats(x,y,z);D.nad(x,y,f,a,z,0);ion(...s[0],.36*z,a*f);for(const j of[1,2])elec(L(x+.4*j,s[j][0],u),L(b.b-.8,s[j][1],u),a*(i<2?1:Math.min(1,u*8)),z*1.1)});
 D.pill(_('NAD^+ : ','NAD^+: ')+n,v?2.75:-6.35,v?b.b+2.25:y,{al:a,size:v?.46:.52,w:800,bg:n?VERTP:RED,fg:n?INK:'#fff',z:1+.2*bump(t,fi[3]+.9,fi[3]+1.4)});
 D.pill('NADH : pleins',v?-2.95:-2.15,v?b.b+2.25:b.b+1.64,{al:seg(t,A(.50),A(.58)),size:v?.38:.40,w:750,bg:VERTP})}
/* fermentation: NADH gives its electrons to pyruvate, and NAD+ goes back to glycolysis */
function fermente(t){const v=vert,g=D.g,A=(i,f)=>at('sans',i,f),s3=t>=SC.sans.beats[3].t0+.05,s2=t>=SC.sans.beats[2].t0+.05,
 G=v?[0,4.12,10.9,3.05]:[-6.6,-.02,7.3,7.75],F=v?[0,-3.72,10.9,3.95]:[6.6,-.02,7.3,7.75],
 // corners of the loop: empty (back at glycolysis), filled, emptied, on the way back
 C=v?[[-3.35,1.55],[3.35,1.55],[3.35,-.72],[-3.35,-.72]]:[[-1.62,-2.15],[-1.62,2.10],[1.62,2.10],[1.62,-2.15]],z=v?.62:.62,
 k1=seg(t,SC.sans.beats[1].t0+.25,A(1,.08)),kf=seg(t,A(1,.78),A(1,.88));
 g.globalAlpha=.6;g.fillStyle='#fff3e8';g.fillRect(0,0,D.W,D.H);g.globalAlpha=1;
 // glycolysis
 card(...G,k1,'#fff');{const zc=v?.56:.70,q=v?[G[0]-3.0,G[1]-.30]:[G[0],G[1]+1.62],p=v?[[G[0]+2.0,G[1]-.30],[G[0]+4.1,G[1]-.30]]:[[G[0]-1.65,G[1]-.75],[G[0]+1.65,G[1]-.75]];
  D.pill('glycolyse',v?G[0]-3.9:G[0],G[1]+G[3]/2-(v?.55:.62),{al:k1,size:v?.46:.54,w:800,bg:'#e4d8ff',shadow:0});carbones(chaine(6,...q,zc),zc,k1);big('glucose',q[0],q[1]-(v?.78:.85),v?.36:.40,k1,{w:650});
  if(v)D.arrow(G[0]-.75,G[1]-.28,G[0]+.45,G[1]-.28,k1,INK,.11);else D.arrow(G[0],G[1]+.42,G[0],G[1]-.10,k1,INK,.11);for(const c of p)carbones(chaine(3,...c,zc),zc,k1);big('2 pyruvates',v?G[0]+3.05:G[0],v?q[1]-.78:G[1]-1.52,v?.36:.40,k1,{w:650});
  D.pill('+ 2 ATP',v?G[0]+4.25:G[0],v?G[1]+G[3]/2-.55:G[1]-2.55,{al:k1,size:v?.42:.52,w:800,bg:BLUE,fg:'#fff',shadow:0})}
 // the loop of NAD
 {const a=k1*.9,m=v?1.05:.95;if(v){fleche([C[1][0]+.0,C[1][1]-.55],[C[2][0],C[2][1]+.62],0,1,a,GREEN,.10);fleche([C[3][0],C[3][1]+.55],[C[0][0],C[0][1]-.62],0,1,a*(kf||.35),GREEN,.10)}else{D.arrow(-1.0,C[1][1]+m,1.0,C[1][1]+m,a,GREEN,.11);D.arrow(1.0,C[3][1]-m,-1.0,C[3][1]-m,a*Math.max(kf,.25),GREEN,.11)}}
 /* where the carrier is: u goes from 0 (empty, at glycolysis) to 1 (back at the same place) */
 const seat=(p,i)=>D.seats(p[0],p[1],z)[i],trajet=u=>u<.16?C[0]:u<.30?mix(C[0],C[1],ez((u-.16)/.14)):u<.36?C[1]:u<.52?mix(C[1],C[2],ez((u-.36)/.16)):u<.66?C[2]:u<.78?mix(C[2],C[3],ez((u-.66)/.12)):mix(C[3],C[0],ez((u-.78)/.22));
 const T1=keys(t,.34,[[A(1,.50),A(1,.72),.52],[A(1,.72),A(1,.86),.62],[A(1,.94),A(1,.99)+.7,1]]),T2=keys(t,0,[[A(2,-.12),A(2,.30),.34,1],[A(2,.36),A(2,.54),.52],[A(2,.56),A(2,.82),.62],[A(2,.92),A(2,1.0)+.75,.999]]),T3=keys(t,0,[[A(3,-.12),A(3,.03),.34,1],[A(3,.03),A(3,.17),.52],[A(3,.17),A(3,.36),.62],[A(3,.44),A(3,.72),.999]]),
  u=s3?T3:s2?T2:T1,p=trajet(u),
  // the pyruvate that will take the electrons, inside the card of fermentation
  PY=v?[F[0]-3.05,F[1]+.35]:[F[0],F[1]+1.62],zp=v?.74:.86,EL=[[PY[0]-.45*zp,PY[1]-.62*zp],[PY[0]+.45*zp,PY[1]-.62*zp]];
 // seats: empty from .60 to 1, filled around .30
 const plein=u<.16?0:u<.30?seg(u,.17,.24):u<.56?1:1-seg(u,.56,.58);
 // the place where glycolysis waits for NAD+
 {const a=k1*seg(t,A(1,.16),A(1,.26))*(s2?0:1-seg(t,A(1,.99)+.5,A(1,.99)+.75));if(a>0){D.place(C[0][0],C[0][1],1.0,a,t);big('NAD^+',C[0][0],C[0][1]+.02,.40,a*(.55+.45*Math.sin(t*4)),{w:800,c:GREEN});D.pill(v?'la glycolyse a besoin de NAD^+':'la glycolyse a|besoin de NAD^+',v?0:C[0][0]+.32,v?C[0][1]-1.32:C[0][1]+1.75,{al:a*(1-seg(t,A(1,.46),A(1,.56))),size:v?.34:.38,w:750,bg:GOLD})}}
 {const a=seg(t,A(1,v?.60:.08),A(1,v?.68:.16)),c=seg(t,A(1,.95),A(1,1.0));const ec=v?Math.max(0,13/U-.40)*2.6:0;D.pill('NADH : plein',v?1.42+ec:0,v?.42:C[1][1]+1.62,{al:a,size:v?.32:.40,w:750,bg:VERTP});D.pill(v?'NAD^+ : vide':'NAD^+ : vide,|il peut resservir',v?-1.50-ec:0,v?.42:C[3][1]-1.78,{al:c,size:v?.32:.38,w:750,bg:VERTP})}
 D.nad(p[0],p[1],plein,k1,z);{const h=plein*k1,q=seat(p,0);ion(q[0],q[1],.36*z,h)}
 // fermentation
 const kF=Math.max(seg(t,A(1,.74),A(1,.86)));g.globalAlpha=k1*(1-kF);g.strokeStyle='#b9b3cf';g.lineWidth=.06*U;g.setLineDash([.2*U,.16*U]);D.rr(D.X(F[0]-F[2]/2),D.Y(F[1]+F[3]/2),F[2]*U,F[3]*U,.32*U);g.stroke();g.setLineDash([]);g.globalAlpha=1;card(...F,kF,'#fff');if(kF<1)big('?',F[0],F[1]+.1,1.6,k1*(1-kF),{w:800,c:'#b9b3cf'});
 D.pill('fermentation',v?F[0]-3.42:F[0],F[1]+F[3]/2-(v?.55:.62),{al:kf,size:v?.46:.54,w:800,bg:GOLD,shadow:0});
 const M2=[SC.sans.beats[2].t0+.1,SC.sans.beats[3].t0+.05];
 // in a muscle: pyruvate becomes lactate
 if(t>A(1,.90)&&!s3){const a=seg(t,M2[0],M2[0]+.4)*(1-seg(t,M2[1]-.35,M2[1])),q=seg(t,A(2,.80),A(2,.90)),w=1+.035*Math.sin(t*5.2),im=v?[F[0]+2.65,F[1]+.18]:[F[0],F[1]-2.08],a0=seg(t,A(2,.02),A(2,.10))*(1-seg(t,M2[1]-.35,M2[1]));if(!s2){const a1=kF*seg(t,A(1,.95),A(1,1.0));carbones(chaine(3,...PY,zp),zp,a1);big('pyruvate',PY[0],PY[1]-(v?1.15:1.35),v?.42:.48,a1,{w:750})}else{const a1=1-seg(t,M2[1]-.35,M2[1]);carbones(chaine(3,...PY,zp),zp,a1);big('pyruvate',PY[0],PY[1]-(v?1.35:1.55),v?.42:.48,a1*(1-q),{w:750});big('lactate',PY[0],PY[1]-(v?1.45:1.75),v?.50:.58,a1*q,{w:800,c:'#b3312a'});big('(acide lactique)',PY[0],PY[1]-(v?1.98:2.35),v?.32:.38,a1*q,{w:550,c:GRIS})}
  if(a0>0){D.pic('ombre',im[0]+.1,im[1]-.35,(v?4.5:4.9)*1.05,a0*.20);D.pic('muscle',im[0],im[1],(v?4.3:4.8)*w,a0,0,1/w**2);D.pill('muscle en plein effort',im[0],im[1]-(v?1.36:1.22),{al:a0,size:v?.36:.40,w:750,shadow:0,bg:'#ffd9d4'})}}
 // yeast: pyruvate becomes ethanol and CO2
 if(s3){const a=seg(t,M2[1]-.0,M2[1]+.35),q=seg(t,A(3,.26),A(3,.36)),Q=chaine(3,...PY,zp),cx=seg(t,A(3,.30),A(3,.52)),cy=seg(t,A(3,.66),A(3,.80)),lv=v?[F[0]+.35,F[1]+.22]:[F[0]-1.75,F[1]-1.98],pa=v?[F[0]+3.78,F[1]-.30]:[F[0]+1.85,F[1]-1.98],gz=v?[F[0]+3.78,F[1]+1.28]:[F[0]+2.0,F[1]+1.55],pk=seg(t,A(3,.62),A(3,.74)),go=1+.10*seg(t,A(3,.80),A(3,.98));
  D.pic('ombre',lv[0]+.1,lv[1]-.3,v?2.7:3.1,a*.20);D.pic('levure',lv[0],lv[1],v?2.6:2.9,a);D.pill('levure',lv[0],lv[1]-(v?1.36:1.36),{al:a,size:v?.36:.40,w:750,shadow:0,bg:'#ffe9b8'});
  D.pic('ombre',pa[0]+.1,pa[1]-.3,(v?2.3:3.0)*go,pk*.25);D.pic('pain',pa[0],pa[1]+(go-1)*1.2,(v?2.15:2.75)*go,pk);D.pill('le pain gonfle',pa[0],pa[1]-(v?1.30:1.36),{al:seg(t,A(3,.80),A(3,.88)),size:v?.34:.38,w:750,shadow:0,bg:'#ffe9b8'});
  const d=q*(v?.0:-1.45),P2=[[Q[0][0]+d,Q[0][1]],[Q[1][0]+d,Q[1][1]]];carbones(q>0?P2:Q,zp,a);if(q<=0);else{const e=[L(Q[2][0],gz[0],cx),L(Q[2][1],gz[1],cx)+.4*Math.sin(Math.PI*cx)];co2(L(e[0],pa[0],cy),L(e[1],pa[1]+.3,cy),1-seg(cy,.8,1),v?.72:.80);D.pill('CO_2',gz[0]-(v?1.45:0),gz[1]-(v?0:.85),{al:seg(t,A(3,.48),A(3,.54))*(1-seg(t,A(3,.66),A(3,.72))),size:v?.36:.46,w:800,shadow:0,bg:'#ffd9d4'})}
  big('pyruvate',PY[0],PY[1]-(v?1.35:1.55),v?.42:.48,a*(1-q),{w:750});big('éthanol',PY[0]+d-.2,PY[1]-(v?1.45:1.60),v?.50:.58,q,{w:800,c:'#8a5a00'});big('(alcool)',PY[0]+d-.2,PY[1]-(v?1.98:2.20),v?.32:.38,q,{w:550,c:GRIS})}
 // the two electrons, over everything else
 for(const j of[0,1]){const s=seat(p,1+j);let e=null,al=k1;if(u<.16)e=null;else if(u<.30){const w=ez((u-.16)/.10),o=v?[C[0][0]+1.5+j*.5,C[0][1]+1.6]:[C[0][0]-2.6,C[0][1]+1.2+j*.5];e=[L(o[0],s[0],w),L(o[1],s[1],w)];al*=Math.min(1,w*5)}else if(u<.545)e=s;else{const w=ez((u-.545)/.065),d=s3?[PY[0]+((j?0:-.90)+.05)*zp+seg(t,A(3,.26),A(3,.36))*(v?0:-1.45),PY[1]-.80*zp]:s2?EL[j]:[F[0]-(v?0:2.2)+j*.5,F[1]+(v?1.2:1.8)];e=[L(seat(C[2],1+j)[0],d[0],w),L(seat(C[2],1+j)[1],d[1],w)+.5*Math.sin(Math.PI*w)];if(!s2)al*=1-seg(w,.7,1);}
   if(e)elec(e[0],e[1],al,z*1.35)}}
/* the count: 32 ATP with oxygen, 2 without */
function compteSans(t){const v=vert,b=bords(),X=(b.l+b.r)/2,A=f=>at('sans',4,f),w=v?11.2:16.2,y=v?b.b+1.45:-2.45,h=v?2.45:2.35,k=seg(t,A(-.02),A(.08)),dx=v?1.28:1.20,z=v?.30:.33;compte3(t);card(X,y,w,h,k,'#ffe3df');big('1 glucose, sans oxygène',v?X:X-w/2+.55,y+(v?.72:.55),v?.46:.54,k,{w:750,al:v?'center':'left'});
 const kf=seg(t,A(.08),A(.18)),kg=seg(t,A(.36),A(.44));for(let i=0;i<2;i++)D.pill('ATP',(v?X-4.2:X-w/2+1.05)+i*dx,y-(v?.10:.42),{al:kg,size:z,min:5,w:750,bg:'#7a4fd6',fg:'#fff',shadow:0});
 big('glycolyse : 2',v?X-3.55:X-w/2+3.35,y-(v?.72:.42),v?.36:.44,kg,{w:750,c:'#7a4fd6',al:v?'center':'left'});big('fermentation : 0',v?X-3.55:X-w/2+6.75,y-(v?.72:.42),v?.36:.44,v?kf*(1-kg):kf,{w:750,c:GRIS,al:v?'center':'left'});
 D.pill('16 fois moins',v?X+2.6:X+w/2-2.5,y-(v?.28:.0),{al:seg(t,A(.70),A(.78)),size:v?.46:.58,w:800,bg:RED,fg:'#fff'})}

/* ---- what we end with ---- */
function bilan1(t){const v=vert,A=f=>at(10,0,f),b=bords();camera(1.72,v?-1.2:-1.12,v?.445:.672);toutes(t,{flux:1,t0:SC[10].t0-9,per:3.0,k:.7,haut:16,s:t*62});hud();
 [['électrons',X3-.6,2.05,.18,JAUNE,INK],['H^+',X4+1.25,3.7,.40,'#ffb6d5',INK],['anneau',X5-.2,2.1,.60,'#ffc078',INK],['ATP',X5-4.4,-4.6,.86,BLUE,'#fff']].forEach(([s,x,y,f,bg,fg],i)=>{const p=P(x,y);D.pill(s,p[0],p[1]+(v?[1.3,1.1,.9,-1.0][i]:.35),{al:seg(t,A(f),A(f+.06)),size:v?.44:.50,w:750,bg,fg})});
 zones(1,1,1);hud()}
function energie(t){const v=vert,A=f=>at(10,1,f),B=f=>at(10,2,f),g=D.g;big('l’énergie change de forme',0,v?5.25:3.55,v?.52:.62,seg(t,A(.26),A(.36)),{w:800});[['électrons',.46,JAUNE],['gradient',.58,ROSEP],['anneau',.71,'#ffd2a3'],['ATP',.87,BLEUP]].forEach(([n,f,c],i)=>{const k=seg(t,A(f)-.2,A(f)+.2),w=v?5.15:4.15,h=v?3.55:4.4,x=v?(i%2?1:-1)*2.85:(i-1.5)*5.05,y=v?2.75-(i>>1)*4.15:.62;card(x,y,w,h,k,c);big(n,x,y+h/2-.58,v?.48:.54,k,{w:800});const Y=y-.35;
   if(i==0){for(let j=0;j<2;j++)elec(x-.35+j*.7+.08*Math.sin(t*5+j*2),Y+.15*Math.cos(t*4+j),k,2.2);for(let j=0;j<3;j++)eclair(x+(j-1)*1.15,Y-.95,.55,k)}
   if(i==1){const z=.50;g.save();g.globalAlpha=k;D.rr(D.X(x-w/2+.3),D.Y(Y+(v?1.25:1.55)),(w-.6)*U,(v?2.4:2.95)*U,.2*U);g.clip();petit(x,Y-.15,z);V={u:D.u,ox:D.ox,oy:D.oy};bandes(k,.9);bicouche(k);nuee(t,7,-w/2/z+1,w/2/z-1,1.7,v?2.5:3.0,k,.42,4);g.restore();hud()}
   if(i==2)D.pic('an'+Math.floor(mod(t*70,45)/1.5)%30,x,Y-.05,v?2.2:2.7,k);
   if(i==3)D.atp(x-1.05*(v?.9:1),Y,0,3,k,v?.50:.56);
   if(i<3){const f1=[.58,.71,.87][i],q=seg(t,A(f1)-.35,A(f1)-.05);if(!v)D.arrow(x+w/2+.08,y,x+w/2+.82,y,q,INK,.14);else if(i!=1)D.arrow(-.32,i?-1.4:2.75,.32,i?-1.4:2.75,q,INK,.14);else fleche([2.0,.92],[-2.0,.68],0,q,q,INK,.10)}});
 // the energy of glucose: 34 % in ATP, 66 % heat
 const a=seg(t,B(.0),B(.10)),W=v?10.9:19.0,h=v?1.15:1.10,x0=-W/2,y=v?-4.45:-2.95,k1=seg(t,B(.30),B(.46)),k2=seg(t,B(.56),B(.74));if(a<=0)return;D.g.globalAlpha=a;g.fillStyle='rgba(27,22,51,.13)';D.rr(D.X(x0),D.Y(y+h/2)+.09*U,W*U,h*U,.3*U);g.fill();g.fillStyle='#ffe7a8';D.rr(D.X(x0),D.Y(y+h/2),W*U,h*U,.3*U);g.fill();g.save();g.clip();g.fillStyle=BLUE;g.fillRect(D.X(x0),D.Y(y+h/2),W*.34*k1*U,h*U);g.fillStyle='#ff8d75';g.fillRect(D.X(x0+W*.34),D.Y(y+h/2),W*.66*k2*U,h*U);g.restore();g.globalAlpha=1;
 big('énergie du glucose',v?0:0,y,v?.42:.52,a*(1-seg(t,B(.26),B(.32))),{w:750});big(v?'ATP : un tiers':'ATP : environ un tiers',x0+W*.17,y,v?.38:.46,seg(t,B(.40),B(.48)),{w:800,c:'#fff'});big(v?'chaleur : deux tiers':'chaleur : environ deux tiers',x0+W*.67,y,v?.42:.50,seg(t,B(.70),B(.78)),{w:800});
 if(k2>.5)for(let j=0;j<3;j++){const q=seg(t,B(.72)+j*.12,B(.80)+j*.12);onde(x0+W*.34+(v?.40:.65)+j*(v?.28:.34),y,q,t+j);onde(x0+W-(v?.95:1.35)+j*(v?.28:.34),y,q,t+j)}
 D.pill('ton corps reste à 37 °C',v?0:x0+W*.67,y-(v?.98:.88),{al:seg(t,B(.80),B(.90)),size:v?.40:.46,w:750,bg:'#ffd9cf'})}
/* a small wave: heat */
function onde(x,y,al,t){const g=D.g;g.globalAlpha=al;g.strokeStyle=RED;g.lineWidth=.07*U;g.lineCap='round';g.beginPath();for(let i=0;i<=16;i++){const u=i/16;g[i?'lineTo':'moveTo'](D.X(x+.09*Math.sin(u*9+t*3)),D.Y(y-.38+.76*u))}g.stroke();g.globalAlpha=1}
function phospho(t){const v=vert,A=f=>at(10,3,f),b=bords(),k=seg(t,SC[10].beats[3].t0+.3,SC[10].beats[3].t0+.7),q=seg(t,A(.10),A(.24)),z=v?.80:1.15,y=v?3.2:1.75,x=v?-1.2:-1.7,g=D.g;
 // ADP + phosphate = ATP
 card(0,y,v?10.8:15.6,v?3.6:3.6,k);{const pz=[x-(1-q)*(v?1.9:2.6),y+(v?.15:.2)+.5*Math.sin(Math.PI*q)],Q=D.atpAt(x,y+(v?.15:.2),0,z);if(q>.96)D.bond([x,y+(v?.15:.2)],Q[1],1,k,.2*z);D.atp(x,y+(v?.15:.2),0,2,k,z);D.shade(...pz,.46*z,k);pi_(...pz,.46*z,k);const u=(t-A(.24))/.8;D.land(...pz,u,GOLD,1.0);D.pill(q>.96?'ATP':'ADP + phosphate',v?0:0,y-(v?1.25:1.25),{al:k,size:v?.42:.50,w:750,bg:q>.96?BLUE:'#fff4d0',fg:q>.96?'#fff':INK})}
 /* the two words in the order of the language: phosphorylation oxydative, oxidative phosphorylation */
 const M=[['phosphorylation','ajouter un phosphate','#ffe2ae','#a85f00'],['oxydative','grâce à des molécules oxydées :|NADH et FADH_2 ont perdu leurs électrons',VERTP,GREEN]];if(LG==='en')M.reverse();M.forEach(([m,d,bg,c],i)=>{const f=[.74,.86][i],a=seg(t,A(f),A(f+.08)),w=v?10.8:9.4,h=v?(d.includes('|')?2.45:1.95):2.7,X=v?0:(i?4.9:-4.9),Y=v?(i?-4.575+h/2:.225-h/2):-2.05;card(X,Y,w,h,a,bg);big(m,X,Y+h/2-(v?.62:.75),v?.56:.70,a,{w:800,c});const L_=d.split('|');L_.forEach((s,j)=>big(s,X,Y+(L_.length>1?(v?-.15:-.20)-j*(v?.55:.60):-.40),v?.38:.41,a,{w:550}))});}
function poison(t){const v=vert,A=f=>at(10,4,f),b=bords(),k=seg(t,A(.20),A(.36)),stop=seg(t,A(.40),A(.52)),h=seg(t,A(.66),A(.84)),t1=A(.40),s=t<t1?t*62:t1*62+62*.9*(1-Math.exp(-(t-t1)/ .9*.35))/.35*1;camera(1.72,v?-1.2:-1.12,v?.445:.672);
 toutes(t,{flux:0,ox:1-seg(k,.3,.8),k:.7*(1-h),haut:L(16,2.01,h),s:s,tete:1-seg(t,A(.80),A(.92)),hs:1});flux(t,SC[10].t0-9,3.0,{fin:A(.34)-3.0,al:1-seg(t,A(.40),A(.5))});
 if(stop>0){FILE.forEach((p,i)=>{const q=seg(t,A(.44)+i*.10,A(.44)+i*.10+.3);if(i==2)cytoc(...C4,stop);if(i==5)quinone(Q3,0,stop);elec(...p,q,1.3)})}
 {const p=[L(OX[0]+3.5,OX[0],k),L(-6.4,OX[1],k)];if(k>0){D.shade(...p,1.0,k);D.ball('C',p[0],p[1],.80,Math.min(1,k*3),'CN^−',{tc:'#fff',ts:.80})}}
 hud();const q=P(...OX);D.pill('cyanure',q[0]+(v?-.2:.4),P(0,-3.4)[1]-(v?.6:0),{al:k,size:v?.46:.54,w:800,bg:INK,fg:'#fff'});
 for(const[n,f]of[['c1',.52],['c3',.56],['c4',.60]]){const p=P(XC[n]+CAN[n],1.9);croix(p[0],p[1]+(v?.35:.25),v?.26:.34,seg(t,A(f),A(f+.05)))}
 D.pill('pas de gradient',v?0:P(X3-1.0,0)[0],P(0,4.15)[1]+(v?.95:0),{al:seg(t,A(.76),A(.84)),size:v?.44:.50,w:750,bg:'#ffd9d4'});D.pill('pas d’ATP',P(X5+.3,0)[0]-(v?1.0:0),v?P(0,-7.6)[1]:Math.max(b.b+.55,P(0,-6.9)[1]),{al:seg(t,A(.92),A(1.0)),size:v?.44:.50,w:750,bg:'#ffd9d4'})}

/* the last picture: the whole chain with all its names. It stays on the screen, ready to be copied in a notebook */
const ROUTE=[D.seats(...DN,NZ)[1],...[0,1,2,3].map(i=>rel('c1',i)),[Q1,.15],[Q3,.15],rel('c3',0),rel('c3',1),CS(...C3),[(C3[0]+C4[0])/2,3.05],CS(...C4),rel('c4',0),rel('c4',1),OX];
function finale(t){const v=vert,A=f=>at(10,5,f),t0=SC[10].beats[5].t0;camera(1.72,v?-.6:-.95,v?.445:.672);toutes(t,{flux:0,k:.7,haut:v?9:13,s:t*62});chemin(ROUTE,seg(t,A(.56),A(.78)),1,GOLD,v?.24:.17);flux(t,t0-9,3.2,{h:1,f:n=>n%3==2});hud();const b=bords();
 for(const n of['c1','c2','c3','c4']){const p=P(XC[n]+NP[n][0]+({c1:.22,c2:.15,c4:-.70}[n]||0),NP[n][1]-(n=='c4'?1.35:0));big(NUM[n],p[0],p[1],v?.42:.56,seg(t,t0+.3,t0+.7),{c:'#fff',w:800})}
 for(const n of['c1','c3','c4']){const p=P(XC[n]+CAN[n]+(v?.95:.85),0),a=seg(t,A(.10),A(.18));D.arrow(p[0],P(0,-1.7)[1],p[0],P(0,2.3)[1],a,ROSE,v?.10:.12)}{const p=P(X5+3.55,0),a=seg(t,A(.10),A(.18));D.arrow(p[0],P(0,2.2)[1],p[0],P(0,-2.9)[1],a,ROSE,v?.10:.12)}
 // name, place on the picture, place of the label (landscape), place of the label (portrait), when, colour
 const o2on=t>A(.44)&&t<A(.62),atp=t>A(.90),z=v?.34:.40,
 L_=[['NADH → NAD^+',[DN[0]+.2,DN[1]-.7],[DN[0]-1.6,-5.55],[-3.55,-3.35],.02,VERTP],['FADH_2 → FAD',[X2+.1,-4.3],[X2+1.6,-5.55],[-1.65,-4.35],.05,SARCP],['ubiquinone (Q)',[-.75,.35],[-2.3,2.35],[-1.75,2.35],.08,'#cdd4f6'],['cytochrome c',[(C3[0]+C4[0])/2,3.05],[(C3[0]+C4[0])/2,4.45],[1.15,3.35],.11,'#ffc4c9'],
  ['O_2 → H_2O',[OX[0],-2.75],[X4+.1,-4.35],[1.55,-3.35],.14,o2on?GOLD:'#ffd9d4'],['ATP synthase',[X5+.2,1.75],[X5+.6,3.35],[3.55,2.35],.17,'#ffc078'],['ADP + Pi → ATP',[X5-2.5,-5.2],[X5-5.2,-6.35],[2.75,-4.35],.20,atp?BLUE:'#cfdcff',atp?'#fff':INK]];
 for(const[s,p,q,w,f,bg,fg]of L_){const a=seg(t,A(f),A(f+.05)),r=v?[w[0],w[1]]:P(...q),pu=(s[0]=='O'&&o2on)||(s[0]=='A'&&s[1]=='D'&&atp)?1+.06*Math.sin(t*5):1;trait(r,P(...p),a);D.pill(s,r[0],r[1],{al:a,size:z,w:750,bg,fg,z:pu})}
 {const q=P(...OX),a=show(t,A(.44),A(.66),.3);D.ring(q[0],q[1],(1.10+.06*Math.sin(t*5))*V.u/U,a,GOLD,.10)}
 zones(1,1,1);hud()}

/* ---- the list on the right: the three jobs, with their count ---- */
const JOBS=[['Transporter',JAUNE],['Pomper','#ffb6d5'],['Produire','#b3c5ff']];
/* where the electrons are on the stairs (0: NADH, 1: Q, 2: cytochrome c, 3: oxygen) */
const niveau=t=>t<SC[4].t0+.4?keys(t,0,[[T.hop[0],T.hop[1],.5],[...T.qprend,1],[...T.e0,2],[A31(0),A31(.12),3]]):t<SC[5].t0+.4?keys(t,1,[[K4[2],K4[3],2],[K4[4],K4[5],3]]):t<at(5,2,.9)?keys(t,0,[[T.n5[0],T.n5[1],1],[T.n5[2],T.n5[3],2],[T.n5[4],T.n5[5],3]]):keys(t,1,[[T.f5[2],T.f5[3],2],[T.f5[4],T.f5[5],3]]);
const A31=f=>at(3,1,f);
const nH=t=>t<T.n5[1]?0:t<T.n5[3]?4:t<T.n5[5]?8:t<at(5,3,.10)?10:t<T.f5[3]?0:t<T.f5[5]?4:t<SC[6].t0+.4?6:t<at(6,0,.5)?6:null;
const nA=t=>t<at(8,2,.66)?0:t<SC[8].beats[4].t0?1:t<at(8,4,.60)?Math.min(3,Math.max(0,Math.floor(3.02*(t-SC[8].beats[4].t0-.3)/(at(8,4,.60)-SC[8].beats[4].t0-.3)))):t<at(9,0,.34)?3:t<at(9,1,.30)?1:t<at(9,1,.80)?2.5:t<at(9,2,.28)?1.5:t<at(9,2,.84)?28:32;
function mini(x,y,w,h,t,al){const g=D.g,n=niveau(t),dw=w/4,x0=x-w/2,yb=y-h/2,top=i=>yb+h*(.17+.62*NIV[i]);
 for(let i=0;i<4;i++){g.globalAlpha=al;g.fillStyle=['#dc8600','#e59715','#eda62c','#f2b242'][i];D.rr(D.X(x0+i*dw),D.Y(top(i)),(dw-.04)*U,(top(i)-yb)*U,.07*U);g.fill()}g.globalAlpha=1;
 if(U>44)['NADH','Q','c','O_2'].forEach((q,i)=>big(q,x0+(i+.5)*dw-.02,yb+.15,.21,al,{w:750}));
 const i=Math.floor(Math.min(2.999,n)),f=ez(n-i),X=x0+(i+f+.5)*dw-.02,Y=L(top(i),top(i+1),f)+.16+.20*Math.sin(Math.PI*f);elec(X-.12,Y,al,.80);elec(X+.12,Y,al,.80)}
function acteurs(t,al){if(al<.01)return;const g=D.g,s=sceneI(t),j=s<5?0:s<7?1:2,fr=x=>LG==='en'?String(x):String(x).replace('.',','),h=nH(t),a=nA(t);
 const cont=(i,x,y,w,k)=>{const on=i==j,A=al*(i<=j?1:.35);
  if(i==0)mini(x,vert?y-.09:y,w,vert?.86:1.35,t,A);
  if(i==1){if(vert){ion(x-.75,y,.30,A);big(s<5?'?':h==null?'beaucoup':h+'',x+.35,y,h==null?.30:.56,A,{w:800,c:ROSE})}else{const n=s<5?0:h==null?10:h;for(let q=0;q<10;q++)ion(x-1.32+(q%5)*.66,y+.40-(q/5|0)*.64,.27,A*(q<n?1:.15));big(s<5?'':h==null?'un gradient':h+' H^+',x,y-.88,.36,A,{w:800,c:ROSE})}}
  if(i==2){const n=s<7?0:a;if(vert){D.atp(x-1.45,y,0,3,A,.26);big(s<8?'?':fr(n),x+.75,y,.56,A,{w:800,c:BLUE})}else{D.atp(x-.82,y+.35,0,3,A*(n>0?1:.35),.45);big(s<8?'':(n>5?_('environ ','about '):'')+fr(n)+' ATP',x,y-.62,.40,A,{w:800,c:BLUE})}}};
 if(vert){const y=-(D.H-HY)/U+.86,w=D.W/U,x0=-HX/U,c=w/3;g.globalAlpha=al;g.fillStyle='#fff';g.fillRect(0,D.Y(y+.86),D.W,1.8*U);g.globalAlpha=1;JOBS.forEach(([n,co],i)=>{const x=x0+c*(i+.5);if(i==j){g.globalAlpha=al;g.fillStyle=co;D.rr(D.X(x-c*.47),D.Y(y+.78),c*.94*U,1.56*U,.22*U);g.fill();g.globalAlpha=1}big(n,x,y+.54,.33,al*(i<=j?1:.45),{w:750});cont(i,x,y-.20,c*.80,1)});return}
 const X=(D.W-HX)/U-2.05,W=3.75;{const x0=D.X(X-W/2-.05);g.globalAlpha=al;g.fillStyle='rgba(27,22,51,.10)';D.rr(x0-.08*U,D.H*.018,D.W,D.H*.964,.32*U);g.fill();g.fillStyle='#fff';D.rr(x0,D.H*.018,D.W,D.H*.964,.32*U);g.fill();g.globalAlpha=1}
 JOBS.forEach(([n,co],i)=>{const y=2.62-i*2.62;if(i==j){g.globalAlpha=al;g.fillStyle=co;D.rr(D.X(X-W/2+.08),D.Y(y+1.24),(W-.16)*U,2.48*U,.26*U);g.fill();g.globalAlpha=1}big((i+1)+'. '+D.mot(n),X,y+.88,.40,al*(i<=j?1:.45),{w:800});cont(i,X,y-(i==0?.28:.0),W-.62,1)})}
const sceneI=t=>{let r=1;for(const s of TEXTE)if(typeof s.id=='number'&&s.id>0&&s.id<10&&t>=s.t0)r=s.id;return r};
/* name plate, upper left */
const TOURS=[['c1',at(1,0,.80),at(2,0,.22)],['q',at(2,0,.74),at(2,1,.10)],['c3',at(2,1,.12),at(2,1,.34)],['cyt',at(2,1,.36),SC[2].beats[2].t0+.3],['c4',SC[3].t0+.6,SC[3].beats[2].t0+.3],['c2',at(4,0,.80),at(4,1,.12)],['pompe',SC[5].t0+.7,SC[6].t0+.4],['as',at(7,0,.22),SC[9].t0+.4]];
const actif=t=>{for(const[k,b,z]of TOURS)if(t>=b&&t<z)return[k,b,z];return['',0,0]};
function plaque(t){const[n,a,z]=actif(t);if(!n)return;const e=ACT[n],al=seg(t,a+.05,a+.4)*(1-seg(t,z-.3,z))*(vert?1-seg(t,at(8,1,-.06),at(8,1,.02)):1),g=D.g,px=Math.max(vert?15:13,.42*U),p2=Math.max(12,px*(vert?.78:.84)),X=vert?8:D.W*.0135,Y=vert?8:D.H*.024;if(al<.01)return;
 const wa=D.width(e.n,px,700),wb=D.width(e.r,p2,500),w=vert?Math.max(wa,wb)+px*1.3:wa+wb+px*1.95,h=vert?px*1.42+p2*1.35+px*.35:px*1.62;g.globalAlpha=al;g.fillStyle='rgba(27,22,51,.16)';D.rr(X,Y+px*.15,w,h,px*.6);g.fill();g.fillStyle=e.c;D.rr(X,Y,w,h,px*.6);g.fill();g.fillStyle=INK;D.text(e.n,X+px*.65,vert?Y+px*.95:Y+h/2,px,700);vert?D.text(e.r,X+px*.65,Y+px*1.42+p2*.72,p2,500):D.text(e.r,X+px*1.3+wa,Y+h/2,p2,500);g.globalAlpha=1}

/* ---- one frame. Each scene has its time; between two scenes the picture goes through the plain background ---- */
const SCENES=(()=>{const b=(s,i)=>SC[s].beats[i].t0+.25,d=s=>SC[s].t0+.42;return[[0,affiche],[.95,respire],[b(0,2),mitochondrie],[b(0,4),ensemble],[b(0,5),plan],[d('signes'),signes],[d('avant'),avant],[d(1),etape1],[d(2),etape2],[b(2,2),escalier2],[d(3),etape3],[b(3,2),panne],[d(4),etape4],[b(4,2),escalier4],[d(5),etape5a],[b(5,1),etape5b],[d(6),etape6],[b(6,2),reserve],[b(6,3),etape6],[d(7),porte],[d(8),tete],[b(8,4),tour],[d(9),compte1],[b(9,1),compte2],[b(9,2),compte3],[d('sans'),arretO2],[b('sans',1),fermente],[b('sans',4),compteSans],[d(10),bilan1],[b(10,1),energie],[b(10,3),phospho],[b(10,4),poison],[b(10,5),finale],[TOTAL+9,null]]})();
function draw(t){layout(t);listeK=liste(t);const g=D.g;g.setTransform(D.k,0,0,D.k,0,0);g.globalAlpha=1;fond(t);let i=0;while(SCENES[i+1][0]<=t)i++;const[a,f]=SCENES[i],z=SCENES[i+1][0],q=.38;hud();f(t);hud();
 const voile=Math.max(i?1-seg(t,a,a+q):0,seg(t,z-q,z));if(voile>0)fond(t,voile);hud();acteurs(t,listeK);plaque(t)}

/* what the other files use: page.js and the tests (SC, TOTAL, at, draw), temps.js (the rest) */
return{TEXTE,SC,TOTAL,at,draw,T,K4,ROT}}
