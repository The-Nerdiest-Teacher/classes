/* The lesson itself: what is on the picture at every moment. creerFilm makes one film for each language: same pictures, other words, other moments.
   The clock comes from the narration. at(step, sentence, when): when = part of the sentence (0 to 1), or a word in both languages, 'couper|splitting' (the moment when it starts);
   'carbone#2' is the second time the word is said. The last number adds seconds.
   This file: the ten steps. scenes.js (put inside this function by build.py): the opening, ATP, the plan, the count, and NAD+ after glycolysis. */
function creerFilm(TEXTE,LG){
const LN=LG==='en'?1:0,_=(fr,en)=>LN?en:fr;
const LEAD0=1.15,LEAD=.3,SC={};let TOTAL=0;
for(const s of TEXTE){s.t0=TOTAL;s.beats.forEach((b,i)=>{b.t0=TOTAL;b.on=TOTAL+(i?LEAD:LEAD0);b.off=b.on+b.d;TOTAL=b.off+b.pad});s.t1=TOTAL;SC[s.id]=s}
const MOTS={},at=(s,b,f=0,d=0)=>{const q=SC[s].beats[b];if(typeof f==='number')return q.on+f*q.d+d;const k=s+'_'+b+f;if(MOTS[k]==null){const[w,n]=(f.split('|')[LN]??f).toLowerCase().split('#'),l=q.m.filter(m=>m[0].toLowerCase()===w);if(!l[(n||1)-1])throw Error(LG+' '+s+'_'+b+': no word "'+w+'"');MOTS[k]=q.on+l[(n||1)-1][1]}return MOTS[k]+d};

/* ---- enzymes: picture width, colour of the name plate, name, what the name means ---- */
const KIN=_('kinase : transfère un phosphate','kinase: transfers a phosphate'),ISO=_('isomérase : réarrange les mêmes atomes','isomerase: rearranges the same atoms');
const ENZ={
 hk:{w:12.4,s:1,c:'#8fb1ff',n:'Hexokinase',r:KIN},
 pgi:{w:13.4,s:2,c:'#c4a8ff',n:_('Phosphoglucose isomérase','Phosphoglucose isomerase'),r:ISO},
 pfk:{w:14.2,s:3,o:.67,c:'#8fb1ff',n:'Phosphofructokinase (PFK)',r:KIN},
 ald:{w:15.8,s:4,o:.67,c:'#c4a8ff',n:'Aldolase',r:_('coupe la chaîne de carbones','cuts the chain of carbons')},
 tpi:{w:11.7,s:5,c:'#c4a8ff',n:_('Triose phosphate isomérase','Triose phosphate isomerase'),r:ISO},
 gapdh:{w:11.8,s:6,c:'#7fe0ad',n:_('G3P déshydrogénase','G3P dehydrogenase'),r:_('déshydrogénase : enlève de l’hydrogène','dehydrogenase: removes hydrogen')},
 pgk:{w:11.6,s:7,c:'#8fb1ff',n:_('Phosphoglycérate kinase','Phosphoglycerate kinase'),r:KIN},
 pgm:{w:11.4,s:8,o:.67,c:'#c4a8ff',n:_('Phosphoglycérate mutase','Phosphoglycerate mutase'),r:_('mutase : déplace un groupe dans la molécule','mutase: moves a group within the molecule')},
 eno:{w:11.8,s:9,c:'#c4a8ff',n:_('Énolase','Enolase'),r:_('retire une molécule d’eau','removes a molecule of water')},
 pk:{w:11.9,s:10,c:'#8fb1ff',n:'Pyruvate kinase',r:KIN}};
const ZR=.88;

/* ---- moments of the story ---- */
const T={
 couper0:at(0,0,'couper|splitting',.12),
 atp1:at(1,1,'premier|first',-.9),p1:[at(1,1,'donne|gives'),at(1,1,'6',.35)],
 iso:[at(2,1,'devient|becomes'),at(2,1,'cinq|five-sided',.9)],
 atp2:at(3,0,'deuxième|second',-.7),p2:[at(3,0,'donne|gives',.1),at(3,0,'carbone|carbon',.75)],
 open:[at(4,0,'cycle|ring'),at(4,0,'aldolase',-.05)],cut:at(4,0,'coupe|cuts',.35),
 rows:[SC[5].t0-.2,SC[5].t0+1.7],conv:[at(5,1,'transforme|turns'),at(5,1,'transforme|turns',2.0)],num:at(5,2,'1',-.1),
 nad:at(6,0,'Voici|Here',-.5),take:[at(6,1,'deux|two',.1),at(6,1,'H⁺',.75)],vole:SC[6].beats[3].t0-.15,pi:[at(6,3,'fixer|attaches',.2),at(6,3,'phosphate',.75)],
 adp7:SC[7].t0+1.1,q7:[at(7,0,'donne|gives'),at(7,0,'ADP',.6)],fly7:at(7,1,'ATP',.1),
 mut:[at(8,0,'phosphate',.1),at(8,0,'carbone#2|carbon#2',.65)],
 water:[at(9,0,'retire|removes',.1),at(9,0,'eau|water',.55)],dbl:[at(9,0,'double',-.1),at(9,0,'double',.7)],
 adp10:SC[10].t0+1.1,p10:[at(10,0,'donne|gives',.1),at(10,0,'ADP',.5)],fly10:at(10,0,'Voilà|makes',.35)};
const ACC=[[T.p1[1]+1.0,-1],[T.p2[1]+1.0,-2],[T.fly7+1.0,-1],[T.fly7+1.35,0],[T.fly10+1.0,1],[T.fly10+1.35,2]],NADH=[T.vole+1.0,T.vole+1.3];
const solde=t=>ACC.reduce((s,[a,v])=>t>=a?v:s,0),nadh=t=>NADH.filter(a=>t>=a).length;

/* names of the molecule, and when each one appears. {6} = number shown on gold. From step 5 on: on several lines (wide screens), then on one line (tall screens) */
const NAMES=[[SC[1].t0+.05,'glucose'],[T.p1[1]+.4,'glucose-{6}-phosphate (G6P)'],[T.iso[1]+.1,'fructose-{6}-phosphate (F6P)'],[T.p2[1]+.4,'fructose-{1},{6}-bisphosphate (F1,6BP)'],[T.cut,'']];
const PG=_('glycérate','glycerate');
const NAMES2=[[T.num,'G3P','G3P'],[T.pi[1]+.3,`{1},{3}-bisphospho-|${PG}|(1,3-BPG)`,`{1},{3}-bisphospho${PG} (1,3-BPG)`],[T.q7[1]+.5,`{3}-phospho-|${PG}|(3PG)`,`{3}-phospho${PG} (3PG)`],[T.mut[1]+.3,`{2}-phospho-|${PG}|(2PG)`,`{2}-phospho${PG} (2PG)`],[T.water[1]+.5,_('phosphoénol-|pyruvate|(PEP)','phosphoenol-|pyruvate|(PEP)'),_('phosphoénolpyruvate (PEP)','phosphoenolpyruvate (PEP)')],[T.p10[1]+.5,'pyruvate','pyruvate']];

/* phase of the lesson, for the colours */
const PHASE=[['#ffe9df',SC[0].t0],['#ffe3d6',SC[1].t0],['#ece5ff',SC[4].t0],['#fff1c4',SC.m.t0+.6],['#fff1c4',SC[11].t0],['#e6f3ff',SC.nad.t0+.3]];
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function ground(t){let c=hx(PHASE[0][0]);for(const[h,a]of PHASE.slice(1)){const k=seg(t,a-.2,a+.9);if(k>0)c=c.map((v,i)=>L(v,hx(h)[i],k))}return`rgb(${c.map(Math.round)})`}

const g_=(o,k)=>o[k]||[0,0,0];
let vert=false,ry=2.03,rx=-.35;                                      // vert: tall picture (phones). rx, ry: place of the two molecules from step 5 on

/* where the single molecule stands in steps 1 to 4: it leaves room for the ATP */
const STAND=[[2,.5],[3,-1.35],[4,-.35]];
const ENTRE=[at(1,0,'glucose',.1),at(1,0,'entre|enters',1.0)],entree=t=>(vert?-8:-6.5)*(1-seg(t,...ENTRE));
function SX(t){let v=vert?0:1.2;for(const[s,x]of STAND)v=L(v,vert?0:x,seg(t,SC[s].t0,SC[s].t0+1.2));return v}

/* ---- where every atom is ---- */
function molecule(t){
 const A={},B=[],kP=seg(t,...T.iso),kC=seg(t,...T.open),kX=t<T.cut?0:pop((t-T.cut)/.9),kR=seg(t,...T.rows),sx=SX(t),sy=L(-.25,0,seg(t,SC[2].t0,SC[3].t0));
 const yaw=.16*Math.sin(t*.62),pit=.10*Math.sin(t*.47+1),fl=.05*Math.sin(t*.9),wob=p=>[p[0]+(p[2]||0)*yaw,p[1]+(p[2]||0)*pit+fl,p[2]||0];
 const CUT=vert?.42:.62,bounce=G6(t)+(t<SC[2].t0?entree(t):0),cx={a:rx,b:rx},cy={a:ry,b:-ry},turn=Math.PI*(1-kR);
 const pos=(h,k,loc)=>{                                          // k = atom, loc = its place in the three-carbon shape
  let s=mix(mix(g_(RING[h],k),g_(PENT[h],k),kP),g_(CHAIN[h],k),kC);
  if(kP>0&&kP<1&&k=='o2'&&h=='a')s=[s[0],s[1]+.55*Math.sin(Math.PI*kP),s[2]];
  if(kP>0&&kP<1&&k=='c3'&&h=='b')s=[s[0]+.4*Math.sin(Math.PI*kP),s[1],s[2]];
  s=[s[0]+sx+bounce+(h=='a'?-CUT:CUT)*kX,s[1]+sy,s[2]];
  if(kR<=0)return wob(s);
  const l=TRI[loc||k],z=L(1,ZR,kR);
  if(h=='a')return wob(mix(s,[cx.a+l[0]*ZR,cy.a+l[1]*ZR,l[2]],kR));
  const X=L(1.92+CUT+sx,cx.b,kR),Y=L(0,cy.b,kR);return wob([X+l[0]*z*Math.cos(turn),Y+l[1]*z,l[0]*Math.sin(turn)*.6+l[2]])};
 const put=(id,p,al,kind,r,tx)=>{A[id]={p,al,kind,r,tx}},z=L(1,ZR,kR),inn=seg(t,SC[1].t0-.5,SC[1].t0+.2);
 const N0={a:{c1:4,c2:5,c3:6},b:{c1:3,c2:2,c3:1}},N1={c1:1,c2:2,c3:3},T1={c1:T.num,c2:(T.num+T3)/2,c3:T3};
 // the numbers change one by one in step 5: each ball jumps a little
 for(const h of['a','b'])for(const c of['c1','c2','c3']){const n=t>T1[c]+.12,j=bump(t,T1[c],T1[c]+.45);put(h+c,pos(h,c),inn,'C',.41*z*(1+.30*j),n?N1[c]:N0[h][c])}
 const bd=(x,y,o,al)=>al>.01&&B.push([x,y,o,al]);
 // ring oxygen: lets go of carbon 1, takes carbon 2, then the ring opens
 const ro=inn*(1-seg(t,T.open[0]+.5,T.open[1]+.4));put('ao',pos('a','o2'),ro,'O',.31,'O');
 bd('ac1','ac2',1,inn);bd('bc1','bc2',1,inn);
 bd('ac1','bc1',1,inn*(t<T.cut?1:1-seg(t,T.cut,T.cut+.12)));
 bd('ac2','ao',1,ro);bd('ao','bc3',1,ro*(1-seg(kP,.05,.30)));bd('ao','bc2',1,ro*seg(kP,.62,.95)*(1-seg(kC,.02,.25)));
 // oxygen on carbon 2 of DHAP, on carbon 1 of G3P, and the two hydrogens that change place in step 5
 const s5=seg(t,SC[5].t0+1.4,SC[5].t0+2.2),cv=seg(t,...T.conv),gone=seg(t,SC.m.t0+.02,SC.m.t0+.7),large=seg(t,T.open[0]+.7,T.open[1]+.3),split=seg(t,T.cut,T.cut+.6);
 put('ao1',pos('a','o1'),split,'O',.31*z,'O');put('bo2',pos('b','o2',cv>.5?'o2':'o2k'),large*(1-gone),'O',.31*z,'O');
 A.bo2.p=kR>0?mix(pos('b','o2','o2k'),pos('b','o2','o2'),cv):A.bo2.p;
 put('bo1',pos('b','o1','o1k'),s5,'O',.31*z,'O');put('ao2',pos('a','o2','o2'),s5*(1-gone),'O',.31*z,'O');
 bd('ac1','ao1',2,split);bd('bc2','bo2',L(2,1,seg(cv,.45,.6)),large*(1-gone));bd('bc1','bo1',L(1,2,seg(cv,.45,.6)),s5);bd('ac2','ao2',1,s5*(1-gone));
 const hop=(p,q,k,up)=>{const m=mix(p,q,k);return[m[0]+up[0]*Math.sin(Math.PI*k),m[1]+up[1]*Math.sin(Math.PI*k),m[2]]},k1=seg(t,T.conv[0],L(...T.conv,.7)),k2=seg(t,L(...T.conv,.3),T.conv[1]);
 const H=(id,p,al,to)=>{put(id,p,al,'H',.24*z,'H');bd(id,to,1,al)};
 if(s5>0&&gone<1){const l=k=>pos('b','c1',k),m=k=>pos('a','c1',k);
  H('aho2',m('ho2'),s5*(1-gone),'ao2');H('ahc2',m('hc2'),s5*(1-gone),'ac2');
  H('bho',hop(l('ho1'),l('ho2'),k1,[1.5,-.2]),s5*(1-gone),k1<.5?'bo1':'bo2');H('bhx',hop(l('hx'),l('hc2'),k2,[.3,-.7]),s5*(1-gone),k2<.5?'bc1':'bc2')}
 // hydrogen on carbon 1: leaves with NAD in step 6
 if(t>SC[5].t0&&t<T.vole+1.5)for(const h of['a','b']){const w=nadAt(h,t),k=seg(t,...T.take),p=mix(pos(h,'c1','h1'),D.seats(w.x,w.y,w.z)[0],k);p[1]+=.5*Math.sin(Math.PI*k);put(h+'h1',p,s5*(k>=1?w.al:1),'H',L(.26,.32,k)*z*L(1,w.z/ZR,k),k>.3?'H^+':'H');A[h+'h1'].top=1;bd(h+'h1',h+'c1',1,s5*(1-seg(k,.0,.12)))}
 // phosphates
 const c2=seg(t,...T.mut),R0=at(9,1,'ressort|spring',-.3),R1=R0+.8;
 for(const h of['a','b']){
  const first=h=='a',tr=first?T.p1:T.p2,w=first?atp1At(t):atp2At(t),home=pos(h,'p','p');let p,al=w.al,r=.46*L(1,ZR,kR),top=0;
  if(t<tr[0])p=[w.x,w.y,.4];else if(t<tr[1]){const k=ez((t-tr[0])/(tr[1]-tr[0]));p=mix([w.x,w.y,.4],home,k);p[1]+=.75*Math.sin(Math.PI*k);al=1;top=1}else{p=home;al=1}
  const land=t>=tr[1]?1:0;
  if(c2>0){const q=pos(h,'c2','p2');p=mix(home,q,c2);p[0]-=.60*Math.sin(Math.PI*c2);p[1]-=.45*Math.sin(Math.PI*c2)}
  if(t>R0&&t<T.p10[0]){const j=seg(t,R0,R1);p=[p[0]+.045*j*Math.sin(t*41),p[1]+.05*j*Math.sin(t*53)+.16*j,p[2]]}
  const d=adpAt(h,t,10),k=seg(t,...T.p10);if(k>0){const s=[d.x,d.y,.4],q=p;p=mix(q,s,k);p[1]-=.35*Math.sin(Math.PI*k);if(k>=1){p=s;al=d.al;r=.46*d.z}top=1}
  put(h+'p',p,al,'P',r,'P');A[h+'p'].top=top;
  const on=land*(1-seg(c2,.0,.15)),y=seg(c2,.85,1)*(1-seg(k,0,.1)),spr=seg(t,R0,R1);if(on>0)bd(h+'p',h+'c3',1,on);if(y>0)B.push([h+'p',h+'c2',1,y,spr]);
  // second phosphate: arrives free in step 6, leaves for ADP in step 7
  const b63=SC[6].beats[3].t0;
  if(t>b63-.2&&t<T.fly7+1.6){const e=seg(t,b63-.1,T.pi[0]),k=seg(t,...T.pi),far=[cx[h]+5.6,cy[h]+(first?6:-6),.4],near=[cx[h]+4.75,cy[h]-.55,.4],home=pos(h,'c1','q');let q=k>0?mix(near,home,k):mix(far,near,e);q[1]+=.12*Math.sin(t*2)*(1-k);
   const d=adpAt(h,t,7),k7=seg(t,...T.q7);let a2=1,r2=.46*ZR,tp=k<1?1:0;if(k7>0){q=mix(home,[d.x,d.y,.4],k7);q[1]+=.7*Math.sin(Math.PI*k7);if(k7>=1){q=[d.x,d.y,.4];a2=d.al;r2=.46*d.z}tp=1}
   put(h+'q',q,a2,'P',r2,'P');A[h+'q'].top=tp;bd(h+'q',h+'c1',1,(k>=1?1:0)*(1-seg(k7,0,.1)))}
  // acid end after step 7
  const ac=seg(t,T.q7[0]+.1,T.q7[0]+.6);if(ac>0){put(h+'o1b',pos(h,'c1','o1b'),ac,'O',.31*z,'O^−');bd(h+'c1',h+'o1b',1,ac)}
  // step 9: H and OH leave as water; the double bond appears
  const w0=seg(t,SC[9].t0+1.0,SC[9].t0+1.7),kw=seg(t,...T.water),go=seg(t,T.water[1]+.9,T.water[1]+2.9);
  if(w0>0&&go<1){const o=pos(h,'c3','o3'),ho=pos(h,'c3','ho3'),h2=pos(h,'c2','h2'),C=[cx[h]-1.15-go*2.6,cy[h]+1.42+go*.15,.5];const al=w0*(1-go);
   put(h+'wo',mix(o,C,kw),al,'O',.31*z,'O');put(h+'wa',mix(ho,[C[0]-.55,C[1]+.32,.5],kw),al,'H',.26*z,'H');put(h+'wb',mix(h2,[C[0]+.55,C[1]+.32,.5],kw),al,'H',.26*z,'H');for(const q of['wo','wa','wb'])A[h+q].top=kw>0?1:0;
   bd(h+'wo',h+'wa',1,al);bd(h+'wo',h+'c3',1,al*(1-seg(kw,.0,.12)));bd(h+'wb',h+'c2',1,al*(1-seg(kw,.0,.12)));bd(h+'wo',h+'wb',1,al*seg(kw,.8,1))}
  const db=seg(t,...T.dbl)*(1-seg(t,T.p10[0]+.2,T.p10[0]+.8)),ko=seg(t,T.p10[0]+.1,T.p10[0]+.7);
  B.push([h+'c2',h+'c3',1+db,inn]);if(ko>0){put(h+'o2z',pos(h,'c2','o2k'),ko,'O',.31*z,'O');bd(h+'c2',h+'o2z',2,ko)}}
 return{A,B}}
const T3=at(5,2,'3',.1);                                             // step 5: when the number 3 is said

/* sugar bumps into the membrane at the end of step 1 */
const HITS=[at(1,3,'traverser|cross',.15),at(1,3,'traverser|cross',1.65)];
function G6(t){let m=0;HITS.forEach((h,i)=>{const w=.62,k=(t-h)/w;if(Math.abs(k)<1)m=Math.max(m,(1-k*k)**(k<0?1.4:1.1)*(i?.99:1))});return m*(vert?1.0:1.75)}

/* ---- visitors: ATP, ADP, NAD ---- */
const inn=(t,a,d=1.1)=>1-seg(t,a,a+d);
function atp1At(t){const s=seg(t,T.p1[1]+.9,T.p1[1]+2.0),i=inn(t,T.atp1),bob=.05*Math.sin(t*1.3);return vert?{x:-1.75+i*9+s*9,y:2.95+(i+s)*2+bob,a:.24,al:1,z:.86}:{x:-3.75-i*9-s*9,y:1.75+bob,a:Math.PI*.985,al:1}}
function atp2At(t){const s=seg(t,T.p2[1]+.9,T.p2[1]+2.0),i=inn(t,T.atp2),bob=.05*Math.sin(t*1.3);return vert?{x:3.35-i*11-s*11,y:2.35+(i+s)*2+bob,a:Math.PI-.36,al:1,z:.86}:{x:3.68,y:.72+(i+s)*7+bob,a:.03,al:1,z:.92}}
/* ADP that comes to collect a phosphate (step 7 on the right end, step 10 under the middle carbon), then flies to the account */
function adpAt(h,t,s){const y0=h=='a'?ry:-ry,a0=s==7?T.adp7:T.adp10,f=(s==7?T.fly7:T.fly10)+(h=='a'?0:.35),i=inn(t,a0),k=seg(t,f,f+1.0),bob=.05*Math.sin(t*1.3+(h=='a'?0:1));
 let x=rx+(s==7?(vert?4.05:4.25):1.75)+(s==7?0:i*5),y=y0+(s==7?-.05:-1.42)+bob+i*(h=='a'?6.5:-6.5),a=s==7?.03:.17,z=vert&&s==7?.80:ZR;const z0=z;const g=cell(s==7?(h=='a'?-2:-1):(h=='a'?1:2));
 if(k>0){const e=k;x=L(x,g[0]-.75,e);y=L(y,g[1],e)+1.1*Math.sin(Math.PI*e);z=L(z0,.30,e)}return{x,y,a,z,al:1-seg(t,f+.98,f+1.12)}}
function nadAt(h,t){const f=T.vole+(h=='a'?0:.3),i=inn(t,T.nad),k=seg(t,f,f+1.05),g=nadCell(h=='a'?0:1);let x=rx+5.45,y=(h=='a'?ry:-ry)-.1+.05*Math.sin(t*1.2)+i*(h=='a'?6.5:-6.5),z=ZR;if(k>0){x=L(x,g[0],k);y=L(y,g[1],k)+.8*Math.sin(Math.PI*k);z=L(ZR,.42,k)}return{x,y,z,al:1-seg(t,f+1.02,f+1.15)}}

/* ---- the account, on the right ---- */
const GX=()=>vert?0:(D.W-D.ox)/D.u-2.25,CW=2.05,CH=.62,BAS=()=>-D.H/2/D.u+.62;
function cell(n){return vert?[(n>0?n-.5:n+.5)*1.15,BAS()]:[GX(),.62+(n>0?(n-.5)*(CH+.12)+.1:(n+.5)*(CH+.12)-.1)]}
function nadCell(i){return vert?[3.36+i*1.42,BAS()]:[GX(),-2.55-i*(CH+.12)]}
function account(t,al){if(al<.01)return;const g=D.g,v=solde(t),u=D.u,last=ACC.reduce((s,[a])=>t>=a?a:s,-9),pu=1+.16*(1-cl((t-last)/.5))*(t>last?1:0),bg=v<0?RED:v>0?BLUE:INK,hot=SC.m.t0<t&&t<SC.m.t1?.5+.5*Math.sin((t-SC.m.t0)*4):0,sum=v>0?'+'+v:v<0?'−'+-v:'0';
 const box=(x,y,w,h,fill,line,a,lw=.05)=>{g.globalAlpha=al*a;D.rr(D.X(x-w/2),D.Y(y+h/2),w*u,h*u,.2*u);if(fill){g.fillStyle=fill;g.fill()}if(line){g.strokeStyle=line;g.lineWidth=lw*u;g.stroke()}g.globalAlpha=1};
 const word=(s,x,y,px,w,c,al2='center')=>{g.globalAlpha=al;g.fillStyle=c;D.text(s,D.X(x),D.Y(y),px,w,al2);g.globalAlpha=1};
 if(vert){g.globalAlpha=al*.86;g.fillStyle='#fff';g.fillRect(0,D.Y(BAS()+.62),D.W,1.3*u);g.globalAlpha=1;word(_('Compte','ATP'),-5.45,BAS()+.21,.34*u,650,INK,'left');word(_('d’ATP','count'),-5.45,BAS()-.21,.34*u,650,INK,'left');word(sum,-2.95,BAS(),.86*u*pu,800,bg)}
 else{word(_('Compte d’ATP','ATP count'),GX(),3.62,.34*u,650,INK);word(sum,GX(),2.78,1.12*u*pu,800,bg)}
 for(const n of[2,1,-1,-2]){const[x,y]=cell(n),on=n<0?v<=n:v>=n,w=vert?1.04:CW,h=vert?.66:CH;box(x,y,w,h,'rgba(255,255,255,.72)','rgba(27,22,51,.22)',1);if(on){box(x,y,w,h,n<0?RED:BLUE,0,1);word(vert?(n<0?'−1':'+1'):n<0?_('dette','debt'):'gain',x,y,.33*u,700,'#fff')}else word(n>0?'+'+n:'−'+-n,x,y,.30*u,600,'rgba(27,22,51,.5)');if(hot&&n<0)box(x,y,w+.14,h+.14,0,RED,hot,.09)}
 if(!vert){g.globalAlpha=al;g.fillStyle=INK;g.fillRect(D.X(GX()-CW/2-.16),D.Y(.62)-.035*u,(CW+.32)*u,.07*u);g.globalAlpha=1;word('NADH',GX(),-1.98,.34*u,650,INK)}
 else{g.globalAlpha=al;g.fillStyle=INK;g.fillRect(D.X(.0)-.03*u,D.Y(BAS()+.42),.06*u,.84*u);g.globalAlpha=1}
 for(const i of[0,1]){const[x,y]=nadCell(i),on=nadh(t)>i,w=vert?1.28:CW,h=vert?.66:CH;box(x,y,w,h,on?GREEN:'rgba(255,255,255,.72)',on?0:'rgba(27,22,51,.22)',1);word(on||vert?'NADH':String(i+1),x,y,(vert?.335:.30)*u,on?700:600,on?'#fff':'rgba(27,22,51,.5)')}}

/* ---- helpers ---- */
const show=(t,a,z,d=.45)=>seg(t,a,a+d)*(z==null?1:1-seg(t,z-d,z));
const compte=t=>seg(t,SC[1].t0+.1,SC[1].t0+.8)*(1-seg(t,SC[11].beats[1].t0-.1,SC[11].beats[1].t0+.35));
function layout(t){const w=D.W,h=D.H;vert=w/h<1.35;if(vert){D.u=Math.min(h/11.6,w/11.2);D.oy=h/2;ry=2.35;rx=-2.45;D.ox=w/2}else{D.u=Math.min(h/8.35,w/21);D.oy=h/2;ry=2.03;rx=-.35;D.ox=w/2-1.05*compte(t)*D.u}D.bref=!vert&&D.u<24}   // bref: a phone held sideways, smaller labels
/* a card in front of the step, on a pale veil (steps 3 and 7) */
function devant(t,al,X,Y,W,H){const g=D.g;g.globalAlpha=al*.92;g.fillStyle=ground(t);g.fillRect(0,0,vert?D.W:D.X(GX()-1.5),vert?D.Y(BAS()+.62):D.H);g.globalAlpha=1;card(X,Y,W,H,al,'#fff')}
/* a line that is drawn little by little along points, with a point (arrow) or a bar (brake) at its end */
function trace(P,k,c,w,al,bout='fleche'){if(k<=0||al<.01)return;const g=D.g,l=P.slice(1).map((p,i)=>Math.hypot(p[0]-P[i][0],p[1]-P[i][1])),tot=l.reduce((a,b)=>a+b,0);let r=k*tot,e=P[0],q=P[0];g.globalAlpha=al;g.strokeStyle=g.fillStyle=c;g.lineWidth=w*D.u;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(D.X(P[0][0]),D.Y(P[0][1]));
 for(let i=0;i<l.length&&r>0;i++){const f=Math.min(1,r/l[i]);q=P[i];e=[L(P[i][0],P[i+1][0],f),L(P[i][1],P[i+1][1],f)];g.lineTo(D.X(e[0]),D.Y(e[1]));r-=l[i]}g.stroke();
 const a=Math.atan2(e[1]-q[1],e[0]-q[0]),h=.36;if(bout=='frein'){g.lineWidth=w*1.25*D.u;g.beginPath();g.moveTo(D.X(e[0]-Math.sin(a)*.42),D.Y(e[1]+Math.cos(a)*.42));g.lineTo(D.X(e[0]+Math.sin(a)*.42),D.Y(e[1]-Math.cos(a)*.42));g.stroke()}else if(bout=='fleche'){g.beginPath();g.moveTo(D.X(e[0]+Math.cos(a)*.16),D.Y(e[1]+Math.sin(a)*.16));for(const s of[-1,1])g.lineTo(D.X(e[0]-Math.cos(a+s*.55)*h),D.Y(e[1]-Math.sin(a+s*.55)*h));g.fill()}g.globalAlpha=1}
/* a pointer: a dot on the thing, a line, a plate */
function repere(s,x,y,X,Y,al,o={}){if(al<.02)return;const g=D.g;g.globalAlpha=al;g.strokeStyle='#fff';g.lineWidth=.13*D.u;g.lineCap='round';g.beginPath();g.moveTo(D.X(x),D.Y(y));g.lineTo(D.X(X),D.Y(Y));g.stroke();g.strokeStyle=INK;g.lineWidth=.06*D.u;g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(D.X(x),D.Y(y),.15*D.u,0,7);g.fill();g.stroke();g.globalAlpha=1;D.pill(s,X,Y,{al,size:.42,min:14,...o})}

/* ---- enzymes on the picture. bas: a low tall picture ---- */
const FERME=at(1,0,'entre|enters',1.0);
function enzymes(t){const wide=D.W/D.u/2+8.2;for(const n in ENZ){const e=ENZ[n],a=SC[e.s].t0+.05,z=n=='hk'?SC[1].beats[3].t0-.1:e.s==5?SC.m.t0+.02:e.s==10?at(10,1,.45):SC[e.s+1].t0+.02;if(t<a||t>z+1.2)continue;const x=wide*(1-seg(t,a,a+1.35))-wide*seg(t,z,z+1.15),s=(e.o||1)*Math.max(n=='hk'?1-seg(t,FERME,FERME+.7):1-seg(t,a+1.3,a+1.9),seg(t,z-.6,z-.05));
  if(e.s<5){const X=x+(vert?0:n=='hk'?.95:n=='pfk'?-1.35:n=='ald'?-.35:0);D.enzyme(n,X,0,s,1,1,e.w);if(n=='pfk')D.pic('pfkg',X,0,e.w,.88*(1-s)*seg(t,...LENT))}else for(const h of e.s==5?['b']:['a','b'])D.enzyme(n,rx+.02+x,h=='a'?ry:-ry,s,1,ZR,e.w);
  const al=seg(t,a+.7,a+1.2)*(1-seg(t,z,z+.35)),g=D.g,bas=vert&&D.u<30,bref=D.bref,px=bas?13:bref?11.5:Math.max(vert?15:13,.42*D.u),p2=bref?10:Math.max(bas?11:12,px*.70),X=bas?5:vert?8:D.W*.0135,Y=bas?4:bref?3:vert?8:D.H*.024;if(al>.01){const w=Math.max(D.width(e.n,px,700),D.width(e.r,p2,500))+px*1.3,h=px*1.42+p2*1.35+px*.35;g.globalAlpha=al;g.fillStyle='rgba(27,22,51,.16)';D.rr(X,Y+px*.15,w,h,px*.6);g.fill();g.fillStyle=e.c;D.rr(X,Y,w,h,px*.6);g.fill();g.fillStyle=INK;D.text(e.n,X+px*.65,Y+px*.95,px,700);D.text(e.r,X+px*.65,Y+px*1.42+p2*.72,p2,500);g.globalAlpha=1}}}
/* step 2: the ring is filled so that its shape is easy to see */
const FORME=[at(2,1,'cycle|six-sided',-.35),at(2,1,'cinq|five-sided',.55),at(2,2,'Carbone|Carbon',.3)];
function forme(t,A){if(t<SC[2].t0||t>SC[3].t0+.5)return;const g=D.g,h6=show(t,FORME[0],T.iso[0]+.45,.35),h5=show(t,FORME[1],FORME[2],.35);for(const[al,ids,n,c]of[[h6,['ac1','ac2','ao','bc3','bc2','bc1'],6,GOLD],[h5,['ac1','ac2','ao','bc2','bc1'],5,'#ff9e5e']]){if(al<.02)continue;const P=ids.map(i=>A[i].p);g.globalAlpha=al*.55;g.fillStyle=c;g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](D.X(p[0]),D.Y(p[1])));g.closePath();g.fill();g.globalAlpha=1;const x=P.reduce((s,p)=>s+p[0],0)/P.length,y=P.reduce((s,p)=>s+p[1],0)/P.length;big(n,x,y+.20,n==6?.78:.62,al,{w:800});big(_('côtés','sides'),x,y-(n==6?.38:.30),n==6?.30:.27,al,{w:650})}}
function drawMol(t,M){const{A,B}=M,ids=Object.keys(A).filter(k=>A[k].al>.01);
 for(const k of ids)D.shade(A[k].p[0],A[k].p[1],A[k].r,A[k].al);
 for(const[x,y,o,al]of B)if(A[x]&&A[y])D.bondShade(A[x].p,A[y].p,al*Math.min(A[x].al,A[y].al));
 for(const[x,y,o,al,sp]of B)if(A[x]&&A[y]){const a=al*Math.min(A[x].al,A[y].al);if(sp>.01){D.bond(A[x].p,A[y].p,o,a*(1-sp));D.spring(A[x].p,A[y].p,a*sp)}else D.bond(A[x].p,A[y].p,o,a)}
 ids.sort((x,y)=>(A[x].top||0)-(A[y].top||0)||A[x].p[2]-A[y].p[2]);
 for(const k of ids){const q=A[k];D.ball(q.kind,q.p[0],q.p[1],q.r*(1+.05*(q.p[2]||0)),q.al,q.tx,{ts:q.kind=='P'?1.1:q.kind=='C'?1.12:q.tx&&q.tx.length>1?1.0:1.15,tc:q.kind=='O'?'#fff':undefined})}
 return A}

/* ---- labels and signs of each step ---- */
function token(x,y,a,z,al,gain,t,tr,dy=1.12,dx=0){const q=D.atpAt(x,y,a,z),cx=(q[0][0]+q[3][0])/2,cy=(q[0][1]+q[3][1])/2,k=(t<tr)!=!!gain;D.pill(k?'ATP':'ADP',cx+dx*z,cy+dy*z,{al,bg:k?BLUE:'#dfe7ff',fg:k?'#fff':INK,size:.40,w:750,z:1+.18*(t>tr&&t<tr+.4?Math.sin(Math.PI*(t-tr)/.4):0)})}
function visitors(t){
 if(t>T.atp1&&t<T.p1[1]+2.1){const w=atp1At(t),q=D.atpAt(w.x,w.y,w.a,w.z||1);if(t<T.p1[0])D.bond([w.x,w.y],q[1],1);D.atp(w.x,w.y,w.a,2,1,w.z||1)}
 if(t>T.atp2&&t<T.p2[1]+2.1){const w=atp2At(t),q=D.atpAt(w.x,w.y,w.a,w.z||1);if(t<T.p2[0])D.bond([w.x,w.y],q[1],1);D.atp(w.x,w.y,w.a,2,1,w.z||1)}
 if(t>T.nad&&t<T.vole+1.6)for(const h of['a','b']){const w=nadAt(h,t);D.nad(w.x,w.y,seg(t,T.take[1]-.2,T.take[1]+.2),w.al,w.z)}
 for(const[s,a,f,tr]of[[7,T.adp7,T.fly7,T.q7],[10,T.adp10,T.fly10,T.p10]])if(t>a&&t<f+1.5)for(const h of['a','b']){const w=adpAt(h,t,s),q=D.atpAt(w.x,w.y,w.a,w.z);if(t>=tr[1])D.bond([w.x,w.y],q[1],1,w.al*seg(t,tr[1],tr[1]+.1),.2*w.z);D.atp(w.x,w.y,w.a,2,w.al,w.z)}
}
const MEMB=at(1,3,'sucre|sugar',-.9);
function membrane(t){const x=(vert?4.7:5.95)+12*(1-seg(t,MEMB,MEMB+1.0))+12*seg(t,SC[2].t0-.1,SC[2].t0+.9);if(t<MEMB-.1||t>SC[2].t0+1)return 0;const im=D.IMG.membrane,w=2.5,h=w*im.naturalHeight/im.naturalWidth,n=Math.ceil(D.H/D.u/h/2)+1;for(let i=-n;i<=n;i++)D.pic('membrane',x,i*h,w);return x}
/* when PFK slows down */
const LENT=[at(3,2,'ralentit|slows',.1),at(3,2,'ralentit|slows',.9)],BEAU=at(3,2,'beaucoup|plenty',-.2);
function extras(t,A){const pl=(f=4.2)=>.5+.5*Math.sin(t*f),R=(id,al,r=.62,c=GOLD)=>A[id]&&D.ring(A[id].p[0],A[id].p[1],r+.05*pl(),al,c);
 const u=D.u,g=D.g,mt=(()=>{let n='',a=-9;for(const[x,s]of NAMES)if(t>=x){n=s;a=x}return[n,a]})();
 // name under the molecule (steps 1 to 4)
 if(t<T.cut+.3&&mt[0]){const sh=SX(t);D.pill(mt[0],vert?0:(t<SC[2].t0?.9*entree(t):0)+sh-.3*(1-seg(t,SC[2].t0,SC[2].t0+1))-1.2*show(t,SC[1].beats[3].t0+.2,SC[2].t0+.6),vert?-4.05:-3.62,{size:.44,min:14,w:700,al:seg(t,mt[1],mt[1]+.3)*(1-seg(t,T.cut-.25,T.cut)),z:.6+.4*pop((t-mt[1])/.45)})}
 // steps 1 and 3: ATP gives a phosphate
 for(const[s,tr,w,id,neg]of[[1,T.p1,atp1At(t),'ac3',-1],[3,T.p2,atp2At(t),'bc3',-2]]){const a=s==1?T.atp1:T.atp2;if(t>a&&t<tr[1]+2.1){token(w.x,w.y,w.a,w.z||1,seg(t,a+.5,a+.9)*(1-seg(t,tr[1]+1.2,tr[1]+1.7)),0,t,L(tr[0],tr[1],.4),vert?1.15:s==1?-1.12:1.12,vert?(s==1?1.8:.7):0)}
  R(id,show(t,tr[0]-.9,tr[1]+.5,.3));const p=A[id[0]+'p'];if(p)D.land(p.p[0],p.p[1],(t-tr[1])/.8);
  const k=seg(t,tr[1]+.15,tr[1]+1.05);if(k>0&&k<1){const c=cell(neg);D.pill('−1 ATP',L(w.x+Math.cos(w.a)*1.8,c[0],k),L(w.y-(s==1&&!vert?2.05:1.05),c[1],k)+1.2*Math.sin(Math.PI*k),{bg:RED,fg:'#fff',w:750,size:.42})}}
 if(A.ap)R('ap',show(t,at(1,2,'phosphate',-.1),at(1,2,'6',1.0),.35),.66);R('ac3',show(t,at(1,2,'carbone|carbon',-.1),at(1,2,'6',1.0),.35));
 // step 1, why: the phosphate is charged, and the sugar bumps into the membrane
 {const c=show(t,at(1,3,'charges',-.35),SC[2].t0-.1,.35);if(c>0&&A.ap){const p=A.ap.p;for(const[i,a]of[[0,2.5],[1,3.75]]){const x=p[0]+Math.cos(a)*.98,y=p[1]+Math.sin(a)*.98,r=.27*(.7+.3*pop((t-at(1,3,'charges',-.35)-i*.2)/.4));g.globalAlpha=c;g.fillStyle=RED;g.beginPath();g.arc(D.X(x),D.Y(y),r*u,0,7);g.fill();g.fillStyle='#fff';g.fillRect(D.X(x-.13),D.Y(y+.035),.26*u,.07*u);g.globalAlpha=1}D.pill(_('charges négatives','negative charges'),p[0]+(vert?1.1:.3),p[1]+1.75,{al:c*(1-seg(t,HITS[0]-.7,HITS[0]-.3)),size:.38,min:13,bg:RED,fg:'#fff',w:700})}}
 const mx=membrane(t);if(mx&&t<SC[2].t0+.3){const al=seg(t,MEMB+.9,MEMB+1.3)*(1-seg(t,SC[2].t0-.4,SC[2].t0));D.pill('membrane',mx-(vert?.7:0),vert?4.6:3.55,{al,size:.40});for(const h of HITS)D.land(mx-1.35,A.bc3?A.bc3.p[1]:0,(t-h)/.7,RED,1.2);D.pill(_('bloqué !','blocked!'),mx-(vert?2.4:3.0),2.35,{al:show(t,HITS[0],SC[2].t0-.2,.2),bg:RED,fg:'#fff',size:.46,w:750})}
 // step 2: same atoms; six sides, five sides; carbon 1 is now outside, like carbon 6
 D.pill(_('isomères : même formule,|autre forme','isomers: same formula,|new shape'),vert?0:SX(t)-6.9,vert?3.6:-2.2,{al:show(t,at(2,0,'mêmes|same',-.2),FORME[0]+.1,.35),size:.40,w:650});
 R('ao',show(t,FORME[0]+.3,T.iso[0]+.9,.3),.5);
 R('bc3',show(t,at(2,2,'Carbone|Carbon'),SC[3].t0+.1,.3));R('ac3',show(t,at(2,2,'carbone#2|carbon#2',-.1),at(2,2,'phosphate',.2),.3));
 if(A.bc3){const h=[A.bc3.p[0]+1.3,A.bc3.p[1]-.24],al=show(t,at(2,2,'phosphate',-.1),SC[3].t0+.3,.35);D.place(h[0],h[1],.50+.04*pl(),al,t);D.pill(_('place libre','free spot'),h[0]+.1,h[1]+1.15,{al,size:.40})}
 // step 3: one phosphate at each end, then the speed of PFK
 {const al=show(t,at(3,1,'deux|two',-.1),SC[3].beats[2].t0+.2,.35);R('ap',al,.66);R('bp',al,.66)}
 const b33=SC[3].beats[3].t0,sp=show(t,at(3,2,'PFK',-.2),b33+.25,.35);if(sp>0){const k=seg(t,...LENT),cx=vert?3.35:6.05,cy=vert?-1.95:-2.25,r=vert?1.2:1.35;if(vert)card(cx,cy+.13,4.0,3.0,sp,'rgba(255,255,255,.93)');g.globalAlpha=sp;g.lineWidth=.34*u;g.lineCap='butt';[['#e23b2e',Math.PI,Math.PI*1.34],['#ffb81c',Math.PI*1.34,Math.PI*1.67],['#2fb673',Math.PI*1.67,Math.PI*2]].forEach(([c,a,b])=>{g.strokeStyle=c;g.beginPath();g.arc(D.X(cx),D.Y(cy),r*u,a,b);g.stroke()});
  const a=L(.16,.84,k)*Math.PI+.02*Math.sin(t*9)*(1-k);g.strokeStyle=INK;g.lineCap='round';g.lineWidth=.13*u;g.beginPath();g.moveTo(D.X(cx),D.Y(cy));g.lineTo(D.X(cx+Math.cos(a)*r*.83),D.Y(cy+Math.sin(a)*r*.83));g.stroke();g.fillStyle=INK;g.beginPath();g.arc(D.X(cx),D.Y(cy),.17*u,0,7);g.fill();g.globalAlpha=1;D.pill(k<.5?_('PFK : rapide','PFK: fast'):_('PFK : au ralenti','PFK: slow'),cx,cy-(vert?.78:.75),{al:sp,size:.40,w:700,shadow:vert?0:1,bg:k<.5?(vert?'#eeebf5':'#fff'):RED,fg:k<.5?INK:'#fff'});
  (vert?[[-4.5,3.35,-.05],[-1.65,3.6,.06],[1.2,3.4,-.04],[3.35,4.35,.07]]:[[4.75,3.45,.05],[5.45,2.47,.02],[4.8,1.49,.07],[5.45,.51,.03]]).forEach(([x,y,a],i)=>{const q=seg(t,BEAU+i*.16,BEAU+i*.16+.8);if(q>0)D.atp(x,L(6.5,y,q)+.06*Math.sin(t*1.7+i*1.9),a,3,sp*q,vert?.42:.47)})}
 frein(t,b33);
 // step 4: the ring opens, the chain is cut
 const ct=show(t,T.open[1]-.1,T.cut+.05,.25);if(ct>0){g.globalAlpha=ct;g.strokeStyle=RED;g.lineWidth=.10*u;g.setLineDash([.26*u,.18*u]);g.beginPath();g.moveTo(D.X(SX(t)),D.Y(1.9));g.lineTo(D.X(SX(t)),D.Y(-1.9));g.stroke();g.setLineDash([]);g.globalAlpha=1;D.pill(_('coupure','cut'),SX(t),2.35,{al:ct,bg:RED,fg:'#fff',size:.40,w:700})}D.land(SX(t),0,(t-T.cut)/.9,RED,1.5);R('ac1',show(t,T.open[1]-.1,T.cut+.9,.25));R('bc1',show(t,T.open[1]-.1,T.cut+.9,.25));
 {const al=show(t,at(4,1,'trois|three',-.1),SC[5].t0-.1,.35),a2=al*seg(t,at(4,1,'G3P',-.1),at(4,1,'G3P',.25)),a3=al*seg(t,at(4,1,'DHAP',-.1),at(4,1,'DHAP',.25)),y=vert?-3.1:-3.62,o={size:.44,min:vert?12:14,w:700};
  if(al>0){const c=_('3 carbones','3 carbons'),x1=vert?-2.8:-3.2+SX(t),x2=vert?2.75:3.3+SX(t);D.pill(a2>.5?`G3P${_(' ','')}: ${c}`:c,x1,y,{...o,al});D.pill(a3>.5?`DHAP${_(' ','')}: ${c}`:c,x2,y,{...o,al})}}
 {const al=show(t,at(4,1,'garde|keeps',-.1),SC[5].t0-.1,.35);R('ap',al,.66);R('bp',al,.66)}
 // step 5: C=O in the middle or at the end
 const lx=vert?-5.3:-9.25,s5=SC[5].t0,b52=SC[5].beats[2].t0;if(t>s5+1&&t<T.num+.6){const al=show(t,s5+1.4,T.num+.1,.35),k=seg(t,T.conv[1],T.conv[1]+.3);const nm=(s,y,a,o={})=>D.pill(s,(vert?-4.9:lx),y,{left:1,al:a,size:.56,min:D.bref||D.u<30?14:16,w:750,...o});nm('G3P',vert?ry+(D.u<30?1.12:1.42):D.bref?ry-.35:ry-.1,al);nm(k<.5?'DHAP':'G3P',vert?-ry+1.55:-ry-.1,al,{bg:k<.5?'#fff':GOLD,z:1})}
 if(A.ao1&&A.bo2&&t>s5){D.pill(_('peut continuer','can continue'),rx+(vert?4.3:5.2),ry-.1,{al:show(t,at(5,0,'continuer|continue',-.15),b52,.35),bg:'#2fb673',fg:'#fff',size:.42,w:700});D.pill(_('doit changer','must change'),rx+(vert?4.3:5.2),-ry-.1,{al:show(t,at(5,0,'changer|change',-.15),T.conv[0]-.1,.3),bg:RED,fg:'#fff',size:.42,w:700});
  const c1=show(t,at(5,0,'changer|change',.2),T.conv[0]+.2,.3),c2=show(t,T.conv[1]+.1,b52+.2,.3),M=(p,q)=>[(A[p].p[0]+A[q].p[0])/2,(A[p].p[1]+A[q].p[1])/2];const m1=M('bc2','bo2');D.ring(...m1,.86,c1,RED);D.pill(_('C=O au milieu','C=O in the middle'),m1[0]-(vert?-3.15:LN?2.75:2.55),m1[1]-(vert?.5:.35),{al:c1,size:.38});if(A.bo1){const m2=M('bc1','bo1'),m3=M('ac1','ao1'),s=_('C=O au bout','C=O at the end');D.ring(...m2,.86,c2);D.ring(...m3,.86,c2);D.pill(s,m2[0]+(vert?2.0:2.5),m2[1]+.2,{al:c2,size:.38});D.pill(s,m3[0]+(vert?2.0:2.5),m3[1]+.2,{al:c2,size:.38})}
  D.pill(_('2 hydrogènes|changent de place','2 hydrogens|change place'),rx+(vert?4.6:5.3),-ry-(vert?1.2:.1),{al:show(t,T.conv[0]-.1,T.conv[1]+.2,.25),size:.40,w:700})}
 // step 5: the numbers start again from 1, and the name follows
 {const P=show(t,at(5,2,'phosphate',-.1),SC[5].beats[3].t0+.3,.3),C=show(t,at(5,2,'carbone|carbon',-.1),SC[5].beats[3].t0+.3,.3),N=show(t,at(5,2,'G3P',-1.0),vert?at(5,3,'deux#2|twice',-.25):SC[5].t1-.1,.35);for(const h of['a','b']){R(h+'p',P,.62);R(h+'c3',C,.58)}
  D.pill(_('nouveaux numéros :|1, 2, 3','new numbers:|1, 2, 3'),rx+(vert?4.5:5.0),0,{al:show(t,T.num-.3,at(5,2,'phosphate',.1),.3),size:.40,w:700,bg:GOLD});D.pill(_('glycéraldéhyde-|{3}-phosphate','glyceraldehyde-|{3}-phosphate'),rx+(vert?4.4:5.0),0,{al:N,size:vert?.40:.44,min:13,w:700})}
 // steps 5 to 10: the same thing happens twice, so the name is written once
 const nn=(()=>{let n=['',''],a=1e9;for(const[x,s,q]of NAMES2)if(t>=x){n=[s,q];a=x}return[n,a]})();if(nn[0][0]&&t<SC[11].t0+.2){const al=1-seg(t,SC[11].t0-.3,SC[11].t0+.1),k=.6+.4*pop((t-nn[1])/.45),d=at(5,3,'deux#2|twice',-.1),e=seg(t,d,d+.3);
  if(!vert){big('2 ×',lx+.05,.95,.98*(1+.25*bump(t,d,d+.6)),al*e,{al:'left',w:800});plate(nn[0][0].split('|'),lx,-.35,al,k)}else D.pill((e>.5?'2 × ':'')+nn[0][1],e>.5||t>SC[5].t1?1.2*seg(t,SC[9].t0,SC[9].t0+.8)*(1-seg(t,T.water[1]+.8,T.water[1]+1.6)):-3.6,0,{al,size:.5,min:14,w:700,z:k})}
 // halfway: two spent, nothing earned yet
 {const n=at('m',0,'Maintenant|Now'),a=show(t,at('m',0,'investi|invested',-.1),n+.1,.35),b=show(t,n-.1,SC[6].t0+.2,.35);if(a>0){D.pill(_('investi : 2 ATP','invested: 2 ATP'),vert?0:4.65,vert?-3.95:.02,{al:a,bg:RED,fg:'#fff',size:.46,w:750});if(!vert)D.arrow(6.75,-.12,8.05,-.62,a,RED,.12)}if(b>0)D.pill(_('Place à la récolte !','Harvest time!'),vert?0:4.85,0,{al:b,bg:GOLD,size:vert?.62:.58,min:18,w:800,z:.7+.3*pop((t-n)/.5)})}
 // step 6: the carrier
 if(t>T.nad+.5&&t<T.vole+1.2){const full=t>T.take[1];for(const h of['a','b']){const w=nadAt(h,t),se=D.seats(w.x,w.y,w.z),k=1-seg(t,T.vole-.1,T.vole+.05),v=at(6,0,'vide|empty',-.15);if(!full)se.forEach((q,i)=>D.place(q[0],q[1],(i?.25:.36)*w.z,show(t,v,T.take[0]+.3,.3),t));
   for(let i=1;i<3;i++){const e=seg(t,T.take[0]+.15*i,T.take[1]-.25+.12*i),c=A[h+'c1'];if(!c)continue;const p=mix([c.p[0]+.62,c.p[1]+(i>1?-.55:.05)],se[i],e);p[1]+=(i>1?-.45:.75)*Math.sin(Math.PI*e);const al=seg(t,T.take[0]-.7,T.take[0]-.3)*(e>=1?w.al:1);D.electron(p[0],p[1],al,e>=1?w.z:1)}
   const cb=SC[6].beats[2].t0;D.pill(full?_('chargé','loaded'):_('vide','empty'),w.x+.5,w.y+1.25*w.z,{al:k*seg(t,v,v+.3)*(1-seg(t,cb+.1,cb+.5)),bg:full?GREEN:'#fff',fg:full?'#fff':INK,size:.40,w:700})}
  D.pill(_('2 électrons + 1 H^+','2 electrons + 1 H^+'),vert?3.1:rx+3.1,(vert?ry-1.55:ry-1.5),{al:show(t,T.take[0]-.4,T.take[1]+.3,.3),size:.36})}
 // step 6: who is oxidized, who is reduced
 if(t>SC[6].beats[2].t0-.1&&t<SC[6].beats[3].t0+.5){const z=SC[6].beats[3].t0+.1,o=show(t,at(6,2,'oxydé|oxidized',-.15),z,.3),r=show(t,at(6,2,'réduit|reduced',-.15),z,.3),fo=bump(t,at(6,2,'G3P'),at(6,2,'oxydé#2|oxidized#2',.5)),fr=bump(t,at(6,2,'NAD⁺'),at(6,2,'réduit#2|reduced#2',.5));
  for(const h of['a','b']){const Y=h=='a'?ry:-ry;if(A[h+'c1'])D.ring(A[h+'c1'].p[0],A[h+'c1'].p[1],.60,o,'#e8641b');
   D.pill(_('oxydé|perd 2 électrons','oxidized|loses 2 electrons'),rx+(vert?.2:-.1),Y-(vert?1.40:1.52),{al:o,size:vert?.36:.38,min:vert?11.5:13,w:700,bg:'#e8641b',fg:'#fff',z:1+.12*fo});D.pill(_('réduit|gagne 2 électrons','reduced|gains 2 electrons'),rx+(vert?5.25:5.55),Y-(vert?1.40:1.52),{al:r,size:vert?.36:.38,min:vert?11.5:13,w:700,bg:GREEN,fg:'#fff',z:1+.12*fr})}}
 if(t>SC[6].beats[3].t0&&t<SC[7].t0){const e0=at(6,3,'énergie|energy',-.2);for(const h of['a','b']){const q=A[h+'q'],k=show(t,at(6,3,'fixer|attaches',-.5),T.pi[1]+.9,.3);if(q){D.pill(_('phosphate libre (Pi)','free phosphate (Pi)'),Math.min(q.p[0]+.3,vert?9:6.6),q.p[1]-.95,{al:k,size:.36});D.land(q.p[0],q.p[1],(t-T.pi[1])/.8)}const c=A[h+'c1'];if(c){const a=show(t,e0,T.pi[1]+.1,.4);D.pic('halo',c.p[0],c.p[1],2.6+.2*pl(),.75*a);D.pill(_('énergie','energy'),c.p[0]-(vert?.2:.3),c.p[1]-1.25,{al:a*(1-seg(t,T.pi[0]+.5,T.pi[0]+.8)),size:.36,bg:GOLD,w:700})}}
  for(const h of['a','b']){const al=show(t,T.pi[1]+.35,SC[7].t0-.1,.35);R(h+'c1',al);R(h+'c3',al)}}
 // steps 7 and 10: ADP becomes ATP
 for(const[a,f,tr,s]of[[T.adp7,T.fly7,T.q7,7],[T.adp10,T.fly10,T.p10,10]])if(t>a+.4&&t<f+.4)for(const h of['a','b']){const w=adpAt(h,t,s);token(w.x,w.y,w.a,w.z,seg(t,a+.5,a+.9)*(1-seg(t,f,f+.3)),1,t,tr[1],s==10?1.02:1.1,s==10?.6:0);D.land(w.x,w.y,(t-tr[1])/.8,BLUE)}
 phosphorylation(t);
 // step 8: from 3 to 2
 for(const h of['a','b']){R(h+'c3',show(t,at(8,0,'carbone|carbon',-.7),T.mut[0]+.5,.3));R(h+'c2',show(t,at(8,0,'carbone#2|carbon#2',-.1),T.mut[1]+1.0,.3));const p=A[h+'p'];if(p&&t>T.mut[1])D.land(p.p[0],p.p[1],(t-T.mut[1])/.8);const d=at(8,1,'facile|easier',-.2),z=SC[9].t0-.1;if(p&&t<SC[9].t0){D.ring(p.p[0],p.p[1],.62+.05*pl(),show(t,at(8,1,'place|spot',-.1),z));D.pill(_('à donner|à l’étape 10','to give away|in step 10'),p.p[0]+(vert?2.4:2.55),p.p[1]+.12,{al:show(t,d,z,.35),size:.36,bg:GOLD,w:650})}}
 {const al=show(t,at(10,1,'trois|three',-.1),SC[11].t0+.1,.35);if(al>0)for(const h of['a','b'])D.pill(_('3 carbones','3 carbons'),rx+(vert?4.6:4.7),h=='a'?ry:-ry,{al,size:.44,w:700})}
 // step 9: water leaves, then the spring
 if(t>SC[9].t0+1&&t<SC[10].t0+.1)for(const h of['a','b']){const o=A[h+'wo'];if(o&&o.al>.01){const e=o.al*show(t,SC[9].t0+1.4,T.water[0]+.3,.3);D.ring(o.p[0]-(vert?.28:.2),o.p[1]+.1,vert?.62:.72,e,'#2a8fd8');const H=A[h+'wb'];if(H)D.ring(H.p[0],H.p[1],.40,e,'#2a8fd8');D.pill('H_2O',o.p[0]+1.5,o.p[1]+.2,{al:o.al*seg(t,L(...T.water,.75),T.water[1]),bg:'#2a8fd8',fg:'#fff',size:.44,w:750})}
  const c=A[h+'c2'],z=SC[10].t0-.1;if(c){D.pill(D.u<40?_('double|liaison','double|bond'):_('double liaison','double bond'),rx-(D.u<40?vert?2.35:2.75:vert?1.75:2.05),c.p[1]-(D.u<40?.85:1.0),{al:show(t,T.dbl[0]+.2,at(9,1,'ressort|spring',-.2),.3),size:.36});D.pill('instable|unstable'.split('|')[LN],c.p[0]+(vert?2.0:2.25),c.p[1]-(vert?1.28:1.45),{al:show(t,at(9,1,'instable|unstable',-.1),at(9,1,'prêt|ready',-.05),.25),bg:RED,fg:'#fff',size:.40,w:700});D.pill(_('prêt à partir','ready to go'),c.p[0]+(vert?2.0:2.25),c.p[1]-(vert?1.28:1.45),{al:show(t,at(9,1,'prêt|ready',.1),z,.3),bg:GOLD,size:.40,w:700})}}}
/* name of the molecule in the left column, on two or three lines */
function plate(ls,x,y,al,k=1){const g=D.g,px=Math.max(13,.46*D.u)*k,lh=px*1.28,w=Math.max(...ls.map(s=>D.width(s,px,700)))+px*1.3,h=lh*ls.length+px*.8;if(al<.02)return;const X=D.X(x),Y=D.Y(y)-px*.7;g.globalAlpha=al;g.fillStyle='rgba(27,22,51,.14)';D.rr(X,Y+px*.12,w,h,px*.6);g.fill();g.fillStyle='#fff';D.rr(X,Y,w,h,px*.6);g.fill();g.fillStyle=INK;ls.forEach((s,i)=>D.text(s,X+px*.65,Y+px*.4+lh*(i+.5),px,i==ls.length-1&&/^\(/.test(s)?500:700));g.globalAlpha=1}
/* step 3: the product slows the start of its own path */
function frein(t,b){const al=show(t,b+.1,SC[4].t0+.05,.4);if(al<=0)return;const X=vert?0:.15,Y=vert?.1:0,W=vert?10.7:14.4,H=vert?7.4:7.3;devant(t,al,X,Y,W,H);big(_('Rétro-inhibition','Feedback inhibition'),X,Y+H/2-.85,vert?.62:.66,al,{w:750});
 const y=Y-(vert?.55:.4),xs=vert?[-4.0,-.9,1.5,4.0]:[-5.4,-1.7,1.4,4.75],e0=at(3,3,'produit|product',-.2),f0=at(3,3,'freine|slows',-.15),br=seg(t,f0,f0+.9),pu=1+.10*bump(t,e0,e0+.8),lent=seg(t,f0+.8,f0+1.2);
 for(let i=0;i<3;i++){const a=X+xs[i]+[vert?1.15:1.35,vert?.95:1.15,vert?.35:.45][i],c=X+xs[i+1]-[vert?.95:1.15,vert?.35:.45,vert?1.15:1.45][i];D.arrow(a,y,c,y,al*(i?1-.55*lent:1),INK,.10)}
 D.pill('glucose',X+xs[0],y,{al,size:vert?.42:.46,min:12,w:700,shadow:0,bg:'#efecf6'});D.pill(_('étape 3|PFK','step 3|PFK'),X+xs[1],y,{al,size:vert?.42:.46,min:12,w:750,shadow:0,bg:lent>.5?RED:'#8fb1ff',fg:lent>.5?'#fff':INK});big('…',X+xs[2],y+.12,.7,al*(1-.45*lent));
 {const x=X+xs[3];for(let i=0;i<3;i++)D.atp(x-(vert?.62:.78)+(i%2)*.18,y+(i-1)*(vert?.62:.74),.03,3,al,(vert?.36:.44)*pu)}D.pill(_('ATP : produit final','ATP: end product'),X+xs[3]-(vert?1.0:0),y-(vert?1.55:1.62),{al:al*seg(t,e0,e0+.3),size:vert?.38:.42,min:11.5,w:700,shadow:0,bg:BLUE,fg:'#fff'});
 const yh=y+(vert?1.95:2.0);trace([[X+xs[3],y+(vert?1.15:1.35)],[X+xs[3],yh],[X+xs[1],yh],[X+xs[1],y+(vert?.92:.95)]],br,RED,.13,al,'frein');D.pill(_('freine','slows'),X+(xs[1]+xs[3])/2,yh,{al:al*seg(t,f0+.35,f0+.7),size:vert?.40:.44,min:12,w:700,shadow:0,bg:RED,fg:'#fff'});
 const s0=at(3,3,'gaspille|waste',-.3);big(_(vert?'Assez d’ATP : on garde le sucre.':'Assez d’ATP ? La cellule garde son sucre pour plus tard.',vert?'Enough ATP: the sugar is saved.':'Enough ATP? The cell saves its sugar for later.'),X,Y-H/2+(vert?.75:.70),vert?.46:.46,al*seg(t,s0,s0+.4),{w:500})}
/* step 7: what substrate-level phosphorylation means */
function phosphorylation(t){const b=SC[7].beats[2],ph=show(t,b.t0+.35,SC[8].t0-.05,.4);if(ph<=0)return;const X=vert?0:.15,Y=vert?.1:0,W=vert?10.6:13.4,H=vert?6.6:6.1,z=vert?.62:.86;devant(t,ph,X,Y,W,H);
 if(vert){big(_('Phosphorylation','Substrate-level'),X,Y+2.55,.56,ph,{w:750});big(_('au niveau du substrat','phosphorylation'),X,Y+1.85,.56,ph,{w:750})}else big(_('Phosphorylation au niveau du substrat','Substrate-level phosphorylation'),X,Y+2.25,.58,ph,{w:750});
 const lp=2.6,s0=at(7,2,.10),q=Math.max(0,t-s0),k=ez((q%lp-.5)/1.0),fa=q<lp*2?seg(q%lp,0,.3)*(1-seg(q%lp,lp-.3,lp)):seg(q%lp,0,.3),x1=X-(vert?2.75:3.7),x2=X+(vert?1.05:1.75),yy=Y+(vert?-.25:.15),p0=[x1+2.58*z,yy-.12*z],p1=[x2,yy],on=k<.9||(q<lp*2&&q%lp>lp-.15);trio(x1,yy,z,ph,'');
 const p=[L(p0[0],p1[0],k),L(p0[1],p1[1],k)+.9*z*Math.sin(Math.PI*k)];D.bond(p0,[x1+1.28*z,yy+.2*z],1,ph*fa*(1-seg(k,0,.12)),.2*z);const Q=D.atpAt(x2,yy,0,z);D.bond(p1,Q[1],1,ph*fa*seg(k,.97,1),.2*z);D.atp(x2,yy,0,2,ph,z);D.shade(...p,.46*z,ph*fa);D.ball('P',...p,.46*z,ph*fa,'P');D.land(p1[0],p1[1],(q%lp-1.5)/.7,BLUE,z);
 D.pill(_('molécule (le substrat)','molecule (the substrate)'),x1+.5*z,yy-1.55*z,{al:ph,size:.38,min:12,w:600,shadow:0,bg:'#efecf6'});D.pill(on?'ADP':'ATP',x2+2.0*z,yy-1.55*z,{al:ph,size:.42,min:13,w:750,shadow:0,bg:on?'#dfe7ff':BLUE,fg:on?INK:'#fff'});
 big(_(vert?'Direct : pas besoin d’oxygène':'Le phosphate passe directement : pas besoin d’oxygène.',vert?'Direct: no oxygen needed':'The phosphate goes straight across: no oxygen needed.'),X,Y-(vert?2.45:2.35),vert?.46:.44,ph,{w:500})}

/* The parts of the lesson that are not steps: the opening, ATP, the plan, the count, and what happens to NADH after glycolysis.
   This text goes inside creerFilm (film.js), in place of its SCENES mark: at, SC, _, show, vert... come from there. */

/* ---- the opening: the question, the word, the place, the sugar ---- */
function debut(t){const b=SC[0].beats,fl=.05*Math.sin(t*1.1),g=D.g,u=D.u;
 // the word glycolysis, then its two halves and what they mean. Below, a chain of six carbons that comes apart
 const a0=1-seg(t,b[2].t0-.25,b[2].t0+.35);if(a0>0){
  const G=at(0,1,'glyco',-.1),Y=at(0,1,'lyse|lysis',-.1),Z=at(0,1,'couper|splitting',.1),C=T.couper0,colle=seg(t,G-.8,G-.2),k=t<C?0:t<Z?pop((t-C)/.8)*(1-colle):pop((t-Z)/.8),lien=t<C?1:t<Z?seg(t,G-.3,G-.15):0;
  const c=vert?1:1.55,y0=vert?-1.9:-1.75,P=[-3.2,-1.92,-.64,.64,1.92,3.2].map((x,i)=>[(x+(i<3?-.75:.75)*k)*c,y0+(i%2?.2:-.2)*c+fl*(i<3?1:-1)]);
  for(const p of P)D.shade(p[0],p[1],.41*c,a0);for(let i=0;i<5;i++)D.bond(P[i],P[i+1],1,a0*(i==2?lien:1),.2*c);for(const p of P)D.ball('C',p[0],p[1],.41*c,a0,'C',{ts:1.05});
  const s=show(t,at(0,1,'sucre|sugar',-.15),Z,.3);for(const p of P)D.ring(p[0],p[1],.41*c+.14,a0*s);for(const m of[C,Z])D.land(0,y0,(t-m)/.9,RED,1.5);
  const px=(vert?1.25:1.75)*u,W=_(['La ','glyco','lyse'],['','Glyco','lysis']),w=W.map(s=>s?D.width(s,px,800):0),x0=D.X(0)-(w[0]+w[1]+w[2])/2,e=(vert?.9:1.6)*u,k2=seg(t,G-.75,G-.1),x1=L(x0+w[0],D.X(0)-e/2-w[1],k2),x2=L(x0+w[0]+w[1],D.X(0)+e/2,k2),yt=D.Y(vert?3.0:2.35);
  const mot=(s,x,c,al)=>{g.globalAlpha=al;g.fillStyle=c;D.text(s,x,yt,px,800);g.globalAlpha=1};mot(W[0],x0,INK,a0*(1-k2));mot(W[1],x1,t>G?'#a86a00':INK,a0);mot(W[2],x2,t>Y?RED:INK,a0);
  const sens=(s,x,w,m,o)=>D.pill(s,(x+w/2-D.ox)/u,vert?1.65:.80,{al:a0*seg(t,m,m+.3),size:vert?.56:.62,min:16,w:750,z:.7+.3*pop((t-m)/.4),...o});sens(_('sucre','sugar'),x1,w[1],at(0,1,'sucre|sugar',-.1),{bg:GOLD});sens(_('couper','splitting'),x2,w[2],Z-.15,{bg:RED,fg:'#fff'});
  const Q=at(0,1,'début|first',-.2),k3=seg(t,Q-.35,Q-.05),k4=seg(t,Q,Q+.3),y1=vert?1.75:.92,p1=vert?.44:.58;big(_('Couper le sucre pour en tirer de l’énergie','Splitting sugar to get energy from it'),0,y1,p1,a0*(1-k3),{w:500});big(_('Le début de la respiration cellulaire','The first stage of cellular respiration'),0,y1,p1,a0*k4*(1-k2),{w:500})}
 // where: the cell
 const a1=show(t,b[2].t0-.2,b[3].t0+.35,.6);if(a1>0&&D.IMG.cellule){const im=D.IMG.cellule,q=Math.min(D.W/im.naturalWidth,D.H/im.naturalHeight)*(.94+.03*seg(t,b[2].t0,b[2].off)),w=im.naturalWidth*q,h=im.naturalHeight*q,x0=(D.W-w)/2,y0=(D.H-h)/2,pt=(u,v)=>[(x0+u*w-D.ox)/D.u,(D.oy-(y0+v*h))/D.u];g.globalAlpha=a1;g.drawImage(im,x0,y0,w,h);g.globalAlpha=1;
  const s=vert?.6:1,tag=(n,p,dx,dy,m,o)=>{const[x,y]=pt(...p);repere(n,x,y,x+dx,y+dy,a1*seg(t,m,m+.35),o)},M=at(0,2,'mitochondries|mitochondria',-.1);
  tag(_('mitochondrie','mitochondrion'),CELL.mito,-2.6*s,1.75*s,M);tag(_('noyau','nucleus'),CELL.noyau,1.0*s,1.75*s,M+.6);tag(_('cytoplasme','cytoplasm'),CELL.cyto,vert?.2:2.35,vert?-1.5:-1.0,at(0,2,'cytoplasme|cytoplasm',-.1),{bg:GOLD,size:.52,w:750});
  const O=at(0,2,'oxygène|Oxygen',-.1),ao=a1*seg(t,O,O+.35),ox=vert?0:-7.6,oy=vert?-4.3:-2.0;oxygene(ox,oy+.1,vert?1:1.15,ao);D.pill(_('pas nécessaire ici','not needed here'),ox,oy-1.05,{al:a1*seg(t,at(0,2,'nécessaire|needed',-.3),at(0,2,'nécessaire|needed',.05)),bg:'#2a8fd8',fg:'#fff',size:.46,min:14,w:700})}
 // glucose: what the balls are, then six numbers
 const a2=show(t,b[3].t0+.05,SC.atp.t0+.35,.55);if(a2>0){const z=L(.5,1.75,seg(t,b[3].t0+.05,b[3].t0+1.0)),n=(t-at(0,3,'numéro|number',-.45))/1.6*6,Q=glucose(vert?.2:.45,-.05+fl,z,a2,n),m=at(0,3,'sucre|sugar',-.1),l=a2*seg(t,m,m+.35),six=seg(t,at(0,3,'six',-.1),at(0,3,'six',.2));
  if(Q){repere(_('C : carbone','C: carbon'),Q.a1[0]-.66,Q.a1[1]-.1,Q.a1[0]-(vert?1.5:3.3),Q.a1[1]-(vert?1.75:.55),l);repere(_('O : oxygène','O: oxygen'),Q.o[0]+.47,Q.o[1]+.18,Q.o[0]+(vert?1.7:3.4),Q.o[1]+(vert?1.35:.65),l)}
  D.pill(six>.5?_('glucose : 6 carbones','glucose: 6 carbons'):'glucose',0,-3.45,{al:a2*seg(t,at(0,3,'glucose',-.1),at(0,3,'glucose',.2)),size:.5,min:16,w:700})}}
/* a molecule of CO2 */
function gaz(x,y,z,al){if(al<.01)return;for(const d of[-1.18,0,1.18])D.shade(x+d*z,y,(d?.40:.46)*z,al);for(const d of[-1.18,1.18])D.bond([x,y],[x+d*z,y],2,al,.2*z);for(const d of[-1.18,1.18])D.ball('O',x+d*z,y,.40*z,al,'O',{tc:'#fff'});D.ball('C',x,y,.46*z,al,'C',{ts:1.12})}
/* flat shadow on the ground */
function sol(x,y,w,h,al){const im=D.IMG.ombre,g=D.g,u=D.u;if(!im||al<.01)return;g.globalAlpha=al;g.drawImage(im,D.X(x-w/2),D.Y(y+h/2),w*u,h*u);g.globalAlpha=1}
/* a molecule of oxygen gas */
function oxygene(x,y,z,al){if(al<.01)return;for(const d of[-.42,.42])D.shade(x+d*z,y,.36*z,al);D.bond([x-.42*z,y],[x+.42*z,y],2,al,.2*z);for(const d of[-.42,.42])D.ball('O',x+d*z,y,.36*z,al,'O',{tc:'#fff'})}

/* ---- ATP: three phosphates, one leaves, one comes back ---- */
function pile(x,y,h,n,al){if(al<.01)return;const g=D.g,u=D.u,w=h*.56,X=D.X(x-w/2),Y=D.Y(y+h/2);g.globalAlpha=al;g.fillStyle='rgba(27,22,51,.14)';D.rr(X+.06*u,Y+.12*u,w*u,h*u,.32*u);g.fill();g.fillStyle=INK;D.rr(D.X(x-w*.2),Y-.20*u,w*.4*u,.4*u,.1*u);g.fill();D.rr(X,Y,w*u,h*u,.32*u);g.fill();const p=.15;g.fillStyle='#fff';D.rr(X+p*u,Y+p*u,(w-2*p)*u,(h-2*p)*u,.2*u);g.fill();
 const q=.27,H=(h-2*q)*cl(n);g.fillStyle=n<.4?RED:'#2fb673';D.rr(X+q*u,D.Y(y-h/2+q+H),(w-2*q)*u,H*u,.12*u);g.fill();g.fillStyle='#fff';g.strokeStyle='rgba(27,22,51,.35)';g.lineWidth=.035*u;g.beginPath();[[.10,.72],[-.42,-.10],[-.04,-.10],[-.12,-.74],[.42,.12],[.04,.12]].forEach(([a,b],i)=>g[i?'lineTo':'moveTo'](D.X(x+a*w*.55),D.Y(y+b*h*.30)));g.closePath();g.fill();g.stroke();g.globalAlpha=1}
function monnaie(t){const a=show(t,SC.atp.t0+.05,SC.plan.t0+.35,.5);if(a<=0)return;const b=SC.atp.beats,z=vert?1.15:1.7,x=vert?-1.75:-2.5,y=(vert?1.55:.75)+.05*Math.sin(t*1.1),G=at('atp',1,'donnant|gives',.05),N=at('atp',2,'ATP',-.15),M=Math.max(at('atp',2,'remet|put',.1),N-2),k=seg(t,G,G+.95),r=seg(t,M,N),e=k*(1-r),q=D.atpAt(x,y,0,z);
 const p=[x-(vert?2.35:3.4)*e,y+.95*(r>0?Math.sin(Math.PI*r):Math.sin(Math.PI*k))],h=.5+.5*Math.sin(t*5);D.shade(...p,.46*z,a);D.bond(q[0],q[1],1,a*(e>0?0:1),.2*z);D.atp(x,y,0,2,a,z);if(e>0)D.pic('halo',p[0],p[1],(3.0+.35*h)*z*e,a*.95);D.ball('P',...p,.46*z,a,'P');D.land(x,y,(t-G)/1,GOLD,z);D.land(x,y,(t-N)/.9,BLUE,z);
 // names
 const nd=at('atp',1,'ADP',-.15),nt=N,np=G+.45,adp=t>nd&&t<nt,rien=t>np&&t<=nd,j=1+.15*(bump(t,nd,nd+.45)+bump(t,nt,nt+.45));D.pill(rien?'?':adp?'ADP':'ATP',x+1.55*z,y+(vert?2.25:2.3),{al:a*seg(t,at('atp',0,'ATP'),at('atp',0,'ATP',.3)),size:.66,min:18,w:800,bg:rien?'#fff':adp?'#dfe7ff':BLUE,fg:rien||adp?INK:'#fff',z:j});
 repere(_('adénosine','adenosine'),q[3][0]+.42*z,y+.56*z,q[3][0]+(vert?.2:1.3),y+(vert?1.55:1.45)*z,a*seg(t,b[0].t0+.9,b[0].t0+1.3)*(1-seg(t,at('atp',2,'pile|battery',-.5),at('atp',2,'pile|battery',-.2))),{size:.40});
 const c0=at('atp',0,'trois|three',-.15);for(let i=0;i<3;i++){const s=show(t,c0+i*.32,G-.35,.3);if(s>0){D.ring(q[i][0],q[i][1],.46*z+.13,a*s);big(i+1,q[i][0],y-.95*z,.56*(.7+.3*pop((t-c0-i*.32)/.4)),a*s,{w:800})}}
 const w1=at('atp',0,'tri',-.15),w2=at('atp',1,'di',-.15),mot=(s,al)=>big(s,vert?0:.7,vert?-1.35:-2.55,vert?.60:.74,a*al,{w:700});mot(_('adénosine {tri}phosphate','adenosine {tri}phosphate'),show(t,w1,np,.25)+seg(t,nt,nt+.25));mot(_('adénosine {di}phosphate','adenosine {di}phosphate'),show(t,w2,nt,.25));
 D.pill(_('phosphate|+ énergie','phosphate|+ energy'),x-(vert?2.35:3.4),y-1.5*z,{al:a*show(t,at('atp',1,'énergie|energy',-.15),M+.2,.3),size:vert?.44:.5,min:14,w:700,bg:GOLD});
 // the battery
 const pb=at('atp',2,'pile|battery',-.3),ab=a*seg(t,pb,pb+.35);if(ab>0){const n=L(.20,1,seg(t,N-.3,N+.5)),X=vert?-1.9:7.3,Y=vert?-3.75:.55,H=(vert?2.4:3.3)*(.8+.2*pop((t-pb)/.45));pile(X,Y,H,n,ab);D.pill(n<.6?_('à recharger','needs charging'):_('chargée','charged'),vert?1.6:X,vert?Y:Y-2.45,{al:ab,size:.46,min:14,w:700,bg:n<.6?RED:'#2fb673',fg:'#fff'})}}

/* ---- the plan: ten stops, then the same three blocks as on the map ---- */
const PLAN=['investir|invest','couper|split','récolter|harvest'].map(m=>at('plan',0,m)),DIX=[SC.plan.t0+.35,at('plan',0,'dix|ten',.1)];
const HUE=['#ffb79d','#cbb5ff','#ffd35c'];
function stop(i,x,y,r,al,o={}){if(al<.01||r<.01)return;const g=D.g;g.globalAlpha=al;g.fillStyle=o.bg||'#fff';g.strokeStyle=o.line||INK;g.lineWidth=.09*D.u;g.beginPath();g.arc(D.X(x),D.Y(y),r*D.u,0,7);g.fill();g.stroke();g.fillStyle=o.fg||INK;D.text(i,D.X(x),D.Y(y),r*1.05*D.u,750,'center');g.globalAlpha=1}
function plan(t){const a=show(t,SC.plan.t0+.1,SC[1].t0+.1,.5);if(a<=0)return;const g=D.g,C=[[_('Investir','Invest'),_('étapes 1 à 3','steps 1 to 3'),3],[_('Couper','Split'),_('étapes 4 et 5','steps 4 and 5'),2],[_('Récolter','Harvest'),_('étapes 6 à 10','steps 6 to 10'),5]],on=PLAN.map(m=>seg(t,m-.3,m+.3)),p=1.86,gap=.3,born=i=>{const m=L(DIX[0],DIX[1],(i-1)/9);return t>m?pop((t-m)/.45):0};
 if(vert)for(let i=1;i<=10;i++)stop(i,-4+2*((i-1)%5),i<6?1:-1,.66*born(i),a*(1-on[0]));
 C.forEach(([n,e,k],i)=>{const al=a*on[i],x0=-9.6+[0,3*p+gap,5*p+2*gap][i],w=vert?9.8:k*p,h=vert?3.4:7.2,x=vert?0:x0+w/2,y=vert?(1-i)*3.7:0;
  if(!vert)for(let j=0;j<k;j++){const N=[0,3,5][i]+j+1;if(j<k-1||i<2){g.globalAlpha=a*.30*(born(N+1)>0?1:0)*(1-on[Math.min(2,j<k-1?i:i+1)]);g.fillStyle=INK;g.fillRect(D.X(x0+(j+.5)*p),D.Y(.05),p*D.u,.10*D.u);g.globalAlpha=1}}
  if(al>.01){g.globalAlpha=al;g.fillStyle=HUE[i];D.rr(D.X(x-w/2),D.Y(y+h/2),w*D.u,h*D.u,.45*D.u);g.fill();g.globalAlpha=1}
  if(!vert)for(let j=0;j<k;j++)stop([0,3,5][i]+j+1,x0+(j+.5)*p,-2.72*on[i],.56*born([0,3,5][i]+j+1),a);if(al<.01)return;
  const tx=vert?x-w/2+.5:x,al2=vert?'left':'center';big(n,tx,y+(vert?.95:2.72),vert?.78:.80,al,{al:al2,w:800});if(vert)big(e,tx,y+.15,.46,al,{al:al2,w:500});const cx=vert?x+2.1:x,cy=vert?y:.55,ty=vert?y-.95:-1.42;
  if(i==0){const z=vert?.52:.60,q=vert?1:1.15;D.atp(cx-q,cy+.64,0,3,al,z);D.atp(cx-q,cy-.66,0,3,al,z);big('−2 ATP',tx,ty,.6,al,{c:RED,w:800,al:al2})}
  if(i==1){if(vert){trio(cx-1.15,cy,.54,al,'');trio(cx+1.45,cy,.54,al,'')}else{trio(cx,cy+.62,.60,al,'');trio(cx,cy-.60,.60,al,'')}big('6 C → 2 × 3 C',tx,ty,vert?.6:.45,al,{w:800,al:al2})}
  if(i==2){const z=vert?.40:.60;for(let j=0;j<4;j++)D.atp(cx+(vert?-1.55+(j%2)*2.35:-3.6+(j%2)*4.2),cy+(vert?.55:.64)-(j>>1)*(vert?1.1:1.30),0,3,al,z);big('+4 ATP',tx,ty,.6,al,{c:'#1a3fb0',w:800,al:al2})}})}

/* ---- the count ---- */
function bilan(t){const b=SC[11].beats,g=D.g;if(t<SC[11].t0-.1)return;
 // two spent, four made, two left
 const a0=show(t,SC[11].t0+.3,b[1].t0+.4,.45);if(a0>0){const z=vert?.56:.74,y1=vert?2.75:1.45,y2=vert?.45:-.95,A=at(11,0,'deux|two',-.1),Q=at(11,0,'quatre|four',-.1),N=at(11,0,'gain|net',-.1),F=at(11,0,'deux#2|two#2',-.1),k=seg(t,N,N+.6),m=seg(t,N+.35,F+.5),mq=seg(t,N+.3,N+.75);
  const lab=(s,y,c,al)=>vert?big(s,-5.0,y+.95,.50,al,{al:'left',w:750,c}):big(s,-9.2,y,.62,al,{al:'left',w:750,c});
  lab(_('2 ATP dépensés','2 ATP spent'),y1,RED,a0*seg(t,A,A+.3)*(1-mq));lab(_('4 ATP produits','4 ATP made'),y2,BLUE,a0*seg(t,Q,Q+.3)*(1-mq));big(_('Faisons le compte','Let’s add it up'),vert?0:-.55,vert?4.75:3.35,vert?.62:.66,a0*(1-mq),{w:750});
  const X=i=>vert?-3.9+(i%2)*4.6:-2.85+i*2.72,Y=(r,i)=>r==1?y1:vert?y2-(i>>1)*1.25:y2;
  for(let i=0;i<2;i++){const s=A+.1+i*.22,al=a0*seg(t,s,s+.35)*(1-mq);D.atp(X(i),Y(1,i),0,3,al,z*(vert?.95:.64));if(al>.01&&k>.02){g.globalAlpha=al*k;g.strokeStyle=RED;g.lineCap='round';g.lineWidth=.13*D.u;for(const r of[1,2]){g.beginPath();const w=3.75*z*(vert?.95:.64),x=D.X(X(i)-.35),y=D.Y(Y(r,i));g.moveTo(x,y+.32*D.u);g.lineTo(x+w*k*D.u,y-.32*D.u);g.stroke()}g.globalAlpha=1}}
  for(let i=0;i<4;i++){const q=Q+.1+i*.18,al=a0*seg(t,q,q+.35)*(i<2?1-mq:1),s=z*(vert?.95:.64),zz=i<2?s:L(s,vert?.80:1.22,m),x=i<2?X(i):L(X(i),vert?-4.15+(i-2)*4.55:-7.25+(i-2)*6.6,m),y=i<2?Y(2,i):L(Y(2,i),vert?.4:.75,m);D.atp(x,y,0,3,al,zz)}
  big(_('Gain net : +2 ATP','Net gain: +2 ATP'),vert?0:-1.55,vert?-1.9:-1.75,(vert?.92:1.05)*(.8+.2*pop((t-F)/.5)),a0*seg(t,F,F+.3),{c:BLUE,w:800})}
 // what comes out
 const a1=show(t,b[1].t0+.25,b[2].t0+.35,.45);if(a1>0){const n=at(11,1,'NADH',-.3),p=at(11,1,'pyruvates',-.3),s=[seg(t,n,n+.45),seg(t,p,p+.45)];
  if(vert){glucose(-2.1,3.75,.66,a1);D.pill('1 glucose',2.0,3.75,{al:a1,size:.46,w:700});D.arrow(0,2.15,0,1.15,a1,INK,.12);const Y=[.05,-1.85,-4.0];card(0,Y[0],10.6,1.62,a1);card(0,Y[1],10.6,1.62,a1*s[0]);card(0,Y[2],10.6,2.25,a1*s[1]);
   big('2 ATP',-4.9,Y[0],.52,a1,{w:800,c:BLUE,al:'left'});D.atp(-1.05,Y[0],0,3,a1,.50);D.atp(2.15,Y[0],0,3,a1,.50);big('2 NADH',-4.9,Y[1],.52,a1*s[0],{w:800,c:GREEN,al:'left'});D.nadh(.55,Y[1],a1*s[0],.66);D.nadh(3.55,Y[1],a1*s[0],.66);big('2 pyruvates',-4.9,Y[2],.48,a1*s[1],{w:800,al:'left'});trio(.55,Y[2],.54,a1*s[1],true,{pyr:1});trio(3.35,Y[2],.54,a1*s[1],true,{pyr:1})}
  else{glucose(-6.6,.25,1.12,a1);D.pill('1 glucose',-6.6,-2.45,{al:a1,size:.50,w:700});D.arrow(-3.7,.2,-2.0,.2,a1,INK,.15);
   const X=3.9,Y=[2.45,.05,-2.45];card(X,Y[0],10.2,2.15,a1);card(X,Y[1],10.2,2.15,a1*s[0]);card(X,Y[2],10.2,2.55,a1*s[1]);
   big('2 ATP',-.75,Y[0],.62,a1,{w:800,c:BLUE,al:'left'});D.atp(2.35,Y[0],0,3,a1,.64);D.atp(5.80,Y[0],0,3,a1,.64);big('2 NADH',-.75,Y[1],.62,a1*s[0],{w:800,c:GREEN,al:'left'});D.nadh(3.75,Y[1],a1*s[0],.78);D.nadh(7.05,Y[1],a1*s[0],.78);big('2 pyruvates',-.75,Y[2],.60,a1*s[1],{w:800,al:'left'});trio(4.10,Y[2],.56,a1*s[1],true,{pyr:1});trio(6.95,Y[2],.56,a1*s[1],true,{pyr:1})}}
 // where the energy of glucose is now
 const a2=show(t,b[2].t0+.15,SC.nad.t0+.35,.45);if(a2>0){const X0=vert?-5.15:-9.0,W=vert?10.3:18,Y=vert?-.15:-.25,H=vert?1.45:1.65,A=at(11,2,'95|95%',-.35),C=at(11,2,'molécules|molecules',-.2),E=at(11,2,'ATP',-.2),k=seg(t,A,A+.7),u=D.u,parts=[[.79,'#3d4260',_('pyruvates','pyruvates'),'79'],[.16,GREEN,'NADH','16'],[.02,BLUE],[.03,'#f0733f']],pc=_(' %','%');
  big(_('Où est l’énergie du glucose ?','Where is the energy of glucose?'),0,vert?4.7:3.4,vert?.56:.66,a2,{w:750});
  g.globalAlpha=a2;g.save();D.rr(D.X(X0),D.Y(Y+H/2),W*u,H*u,.3*u);g.clip();g.fillStyle=GOLD;g.fillRect(D.X(X0),D.Y(Y+H/2),W*u,H*u);let x=X0;for(const[f,c]of parts){g.globalAlpha=a2*k;g.fillStyle=c;g.fillRect(D.X(x),D.Y(Y+H/2),f*W*u+1,H*u);x+=f*W}g.fillStyle='#fff';x=X0;for(const[f]of parts.slice(0,3)){x+=f*W;g.fillRect(D.X(x)-.03*u,D.Y(Y+H/2),.06*u,H*u)}g.restore();g.globalAlpha=1;
  big(_('glucose : 100 %','glucose: 100%'),0,Y,.62,a2*(1-k),{w:750});const m1=X0+W*.395,m2=X0+W*.87;big('79'+pc,m1,Y,vert?.62:.72,a2*k,{w:800,c:'#fff'});big('16'+pc,m2,Y,vert?.42:.66,a2*k,{w:800,c:'#fff'});
  const z=vert?.50:.56,yh=Y+H/2;trio(m1-(vert?1.75:2.2),yh+(vert?1.15:1.18),z,a2*k,true,{pyr:1});trio(m1+(vert?1.45:1.9),yh+(vert?1.15:1.18),z,a2*k,true,{pyr:1});for(const j of[0,1])D.nadh(m2,yh+(vert?.62:.66)+j*(vert?1.0:1.06),a2*k,vert?.40:.50);
  // what is still there, what the cell has gained, what became heat
  const c=a2*seg(t,C,C+.4),yb=Y-H/2-.28,xe=X0+W*.95;if(c>0){g.globalAlpha=c;g.strokeStyle=INK;g.lineWidth=.08*u;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(D.X(X0+.06),D.Y(yb+.14));g.lineTo(D.X(X0+.06),D.Y(yb-.12));g.lineTo(D.X(xe-.06),D.Y(yb-.12));g.lineTo(D.X(xe-.06),D.Y(yb+.14));g.stroke();g.globalAlpha=1;
   if(vert){big(_('95 % : toujours là, dans les','95%: still there, in the'),-1.0,yb-.75,.44,c,{w:700});big(_('pyruvates et les NADH','pyruvates and the NADH'),-1.0,yb-1.38,.44,c,{w:700})}else big(_('95 % : toujours là, dans les pyruvates et les NADH','95%: still there, in the pyruvates and the NADH'),-2.2,yb-.85,.54,c,{w:700})}
  const fil=(xa,X,Y2,al)=>{g.globalAlpha=al;g.strokeStyle=INK;g.lineWidth=.06*u;g.beginPath();g.moveTo(D.X(xa),D.Y(Y-H/2+.12));g.lineTo(D.X(xa),D.Y(yb-.35));g.lineTo(D.X(X),D.Y(Y2));g.stroke();g.globalAlpha=1},e=a2*seg(t,E,E+.35),h=a2*seg(t,E+1.9,E+2.3),xa=X0+W*.96,xh=X0+W*.985,pu=1+.14*bump(t,at(11,2,'2|2%',-.1),at(11,2,'2|2%',.6));
  fil(xh,vert?4.6:8.75,yb-(vert?3.35:1.9),h);D.pill(_('chaleur : 3 %','heat: 3%'),vert?3.5:8.75,yb-(vert?3.5:2.15),{al:h,size:.44,min:13,w:700,bg:'#f0733f',fg:'#fff'});fil(xa,vert?2.4:5.6,yb-(vert?2.2:1.9),e);D.pill(_('2 ATP : 2 %','2 ATP: 2%'),vert?1.8:4.95,yb-(vert?2.35:2.15),{al:e,size:.50,min:14,w:750,bg:BLUE,fg:'#fff',z:pu})}}

/* ---- NAD+ has to come back: with oxygen, in a muscle, in yeast ---- */
/* pyruvate that takes the electrons of NADH. co2: loses its first carbon before (yeast). k: electrons from 0 to 1 */
function receveur(x,y,z,al,t,o){const q=k=>[x+TRI[k][0]*z,y+TRI[k][1]*z],lost=o.co2||0,k=o.k,A={},B=[],put=(id,n,p,s,a=1,r=RAYON[n])=>{A[id]={n,p:p.slice(0,2),s,a,r}},bd=(a,b,w,h=1)=>h>.01&&B.push([a,b,w,h]),d=seg(k,.72,.95);
 put('c3','C',q('c3'),3);put('c2','C',q('c2'),2);const om=mix(q('o2k'),q('o2'),d);put('o2','O',om,'O');bd('c3','c2',1);bd('c2','o2',2-d);
 // carbon 1 and its two oxygens stay, or leave as CO2
 {const c=q('c1'),a=q('o1'),b=q('o1b'),e=[x+o.co[0]*z,y+o.co[1]*z],f=1,w=seg(lost,0,.5);const m=[L(c[0],e[0],lost),L(c[1],e[1],lost)],s=1.18*z;put('c1','C',m,lost>.05?'C':1,f);put('o1','O',mix(a,[m[0]-s,m[1]],w),'O',f);put('ob','O',mix(b,[m[0]+s,m[1]],w),lost>.1?'O':'O^−',f);bd('c1','o1',2);bd('c1','ob',1+w);bd('c2','c1',1,1-seg(lost,0,.12))}
 // two hydrogens: one comes with the electrons, the other from the water around
 if(o.hs>0){put('h2','H',mix([q('ho2')[0]-1.2*z,q('ho2')[1]-1.6*z],q('ho2'),d),'H^+'.slice(0,d>.5?1:3),o.hs);bd('o2','h2',1,seg(d,.9,1));if(k>=1){put('hc','H',q('h2'),'H');bd('c2','hc',1)}}
 for(const i in A)D.shade(...A[i].p,A[i].r*z,al*A[i].a);for(const[a,b,w,h]of B)D.bond(A[a].p,A[b].p,w,al*h*Math.min(A[a].a,A[b].a),.2*z);for(const i in A){const c=A[i];D.ball(c.n,...c.p,c.r*z,al*c.a,c.s,{ts:c.n=='C'?1.12:String(c.s).length>1?1:1.15,tc:c.n=='O'?'#fff':undefined})}return q('h2')}
/* H+ and two electrons that jump from NADH to a place */
function saut(x,y,z,to,k,al,t){const s=D.seats(x,y,z);D.nad(x,y,1-seg(k,0,.25),al,z);if(k>=1)return;s.forEach((p,i)=>{const e=seg(k,i*.07,.80+i*.07),q=mix(p,[to[0]+[0,.30,-.30][i]*z,to[1]+[0,.35,.45][i]*z],e);q[1]+=(1.5-.35*i)*z*Math.sin(Math.PI*e);const a=al*(i?1-seg(k,.92,1):1);i?D.electron(q[0],q[1],a,z):D.ball('H',q[0],q[1],L(.32,.24,e)*z,a,'H^+')})}
function suite(t){const b=SC.nad.beats,f=SC.ferm.beats,g=D.g,u=D.u,fl=.06*Math.sin(t*1.2);
 // 1. the empty carriers run out, step 6 stops, then the whole path
 const a0=show(t,b[0].t0+.1,b[1].t0+.35,.5);if(a0>0){const S=at('nad',0,'arrête|stops',-.05),N0=at('nad',0,'peu|little',-.1),R=at('nad',0,'toute|all',-.05),pas=(S-.35-1.0-N0)/3,x=i=>vert?-4.86+1.08*(i-1):-8.37+1.86*(i-1),y=vert?3.5:2.3,z=vert?.58:.74,mort=seg(t,S,S+.3);
  for(let i=1;i<10;i++){g.globalAlpha=a0*.35;g.fillStyle=INK;g.fillRect(D.X(x(i)),D.Y(y+.05),(x(2)-x(1))*u,.10*u);g.globalAlpha=1}
  for(let i=1;i<=10;i++){const six=i==6,off=six?mort:seg(t,R+Math.abs(i-6)*.10,R+Math.abs(i-6)*.10+.3);stop(i,x(i),y,(six?(vert?.70:.98)*(1+.10*bump(t,S,S+.5)):vert?.42:.56),a0,six?{bg:mort>.5?RED:'#ffd35c',fg:mort>.5?'#fff':INK}:off>.5?{bg:'#dcd8e6',fg:'#8f8aa3',line:'#8f8aa3'}:{bg:HUE[i<4?0:i<6?1:2]})}
  D.pill(_('arrêt','stop'),x(6),y+(vert?1.15:1.45),{al:a0*mort,bg:RED,fg:'#fff',size:.46,min:14,w:750});D.land(x(6),y,(t-S)/.9,RED,1.3);
  const gA=vert?[[-4.15,-1.3],[-1.65,-1.3],[-4.15,-2.75],[-1.65,-2.75]]:[[-7.5,-1.35],[-4.4,-1.35],[-7.5,-2.95],[-4.4,-2.95]],Gt=[x(6),y-(vert?1.55:2.0)];
  gA.forEach((p,i)=>{const s=N0+i*pas,k=(t-s)/1.0,q=[vert?-p[0]:p[0]+11.9,p[1]],h=k<=0?0:k<.5?seg(k,0,.5):1,r=k<=.5?0:seg(k,.5,1),w=k<.5?mix(p,Gt,h):mix(Gt,q,r);if(h>.4){g.globalAlpha=a0*.8;g.strokeStyle='rgba(27,22,51,.35)';g.lineWidth=.05*u;g.setLineDash([.18*u,.14*u]);D.rr(D.X(p[0]-1.62*z),D.Y(p[1]+.78*z),3.24*z*u,1.56*z*u,.3*u);g.stroke();g.setLineDash([]);g.globalAlpha=1}
   if(k>=.5)D.nadh(w[0],w[1]+fl*(i%2?1:-1),a0,z);else{D.nad(w[0],w[1]+fl*(i%2?1:-1),0,a0,z)}});
  const xl=vert?-2.9:-5.95,yl=vert?-.15:-.05;D.pill(_('NAD^+ : vides','NAD^+: empty'),xl,yl,{al:a0,size:.42,min:13,w:700});D.pill(_('NADH : chargés','NADH: loaded'),vert?2.9:xl+11.9,yl,{al:a0*seg(t,N0+.8,N0+1.2),size:.42,min:13,w:700,bg:GREEN,fg:'#fff'});
  D.pill(_('il n’y en a plus','none left'),xl,vert?-2.0:-2.15,{al:a0*seg(t,S-.35,S-.05),size:.46,min:14,w:750,bg:RED,fg:'#fff'})}
 // 2. with oxygen: NADH gives its electrons to the mitochondrion; oxygen takes them and becomes water; then the two pyruvates go in, ATP and CO2 come out
 const a1=show(t,b[1].t0+.1,SC.ferm.t0+.35,.5);if(a1>0){const mx=vert?.5:3.7,my=vert?-1.0:-.15,mw=8.8,z=vert?.78:.86,V=at('nad',1,'NADH',-.2),E=at('nad',1,'électrons|electrons',-.35),J=[E,E+1.1],N=at('nad',1,'NAD⁺',-.2);
  const O=at('nad',2,'trajet|line',-.55),K=at('nad',2,'prend|takes',-.1),H=at('nad',2,'eau|water',-.15),R=at('nad',2,'pour|why',-.1),P=at('nad',3,'pyruvates',-.35),I=at('nad',3,'entrent|go',-.05),W=at('nad',3,'environ|about',-.45),C=at('nad',4,'carbones|carbons',-.1),X=at('nad',4,'CO₂',-.15),Y=at('nad',4,'expires|breathe',-.2);
  D.pill(_('Avec de l’oxygène','With oxygen'),vert?0:-6.7,vert?5.0:3.2,{al:a1,size:.56,min:16,w:750,bg:'#2a8fd8',fg:'#fff'});D.pic('ombre',mx+.2,my-.5,mw*1.15,a1*.25);D.pic('mito',mx,my,mw,a1);
  big(_('mitochondrie','mitochondrion'),mx-(vert?1.3:2.1),my+(vert?2.55:2.75),vert?.40:.46,a1*(1-seg(t,W-.4,W)),{w:600});
  // two NADH (one is drawn): each comes, gives, goes back
  const n0=vert?[-7,3.0]:[-12,1.15],n1=vert?[-2.9,3.0]:[-5.2,1.15],kv=seg(t,V-.4,E-.15),w=mix(n0,n1,kv),dest=[mx-3.0,my+.55],kj=(t-J[0])/(J[1]-J[0]);if(kv>0){big('2 ×',w[0]-(vert?2.1:2.5),w[1],vert?.56:.8,a1,{w:800});const s=D.seats(w[0],w[1],z);D.nad(w[0],w[1]+fl,1-seg(kj,.05,.35),a1,z);s.forEach((p,i)=>{const e=seg(kj,i*.08,.84+i*.08),q=mix([p[0],p[1]+fl],dest,e);q[1]+=1.3*Math.sin(Math.PI*e);const a=a1*(1-seg(e,.86,1));i?D.electron(q[0],q[1],a,z):D.ball('H',q[0],q[1],.32*z,a,'H^+')})}
  D.pic('halo',dest[0],dest[1],2.6,a1*bump(t,J[1]-.4,J[1]+.7));const bk=seg(t,N,N+.7);
  if(vert){trace([[-1.25,3.0],[.85,3.0]],bk,GREEN,.13,a1);D.pill(_('retour à|l’étape 6','back to|step 6'),2.75,3.0,{al:a1*seg(t,N+.4,N+.75),size:.42,min:13,w:700,bg:GOLD})}else{trace([[-5.2,.30],[-5.2,-.55],[-8.0,-.55]],bk,GREEN,.13,a1);D.pill(_('retour à l’étape 6','back to step 6'),-7.6,-1.25,{al:a1*seg(t,N+.4,N+.75),size:.42,min:13,w:700,bg:GOLD})}
  // the end of the line, seen through a magnifying glass: oxygen takes four electrons (two NADH) and becomes two molecules of water
  const ao=a1*show(t,O,P-.1,.35);if(ao>0){const B=[mx+2.0,my+.05],r=1.62*(.7+.3*pop((t-O)/.45)),L0=[dest,[dest[0]+.95,dest[1]-.95],[dest[0]+1.9,dest[1]+.05],[B[0]-1.5,B[1]]],kp=seg(t,O+.1,K-.1);
   trace(L0,kp,'#ffe14a',.13,ao*(1-seg(t,H+.2,H+.7)),'');D.pill(_('chaîne de transport d’électrons','electron transport chain'),vert?mx:mx-.6,my-(vert?2.75:2.95),{al:ao*seg(t,O+.3,O+.7)*(1-seg(t,R-.3,R)*(vert?1:0)),size:.42,min:13,w:700});
   g.globalAlpha=ao;g.fillStyle='#fff';g.strokeStyle=INK;g.lineWidth=.10*u;g.beginPath();g.arc(D.X(B[0]),D.Y(B[1]),r*u,0,7);g.fill();g.stroke();g.globalAlpha=1;
   const k=(t-K)/(H+.15-K),d=seg(k,.55,1),yb=B[1]+.12,o=[-1,1].map(s=>[B[0]+s*L(.60,.80,d),yb-.22*d]);for(const p of o)D.shade(p[0],p[1],.50,ao);if(d<1)D.bond(o[0],o[1],2,ao*(1-d),.24);
   o.forEach((p,i)=>{for(const s of[-1,1]){const q=[p[0]+s*.44,p[1]+.46],e=i?1:-1,from=[B[0]+e*(s*e>0?.95:.32),B[1]+(s*e>0?.98:1.22)],m=mix(from,q,d);if(k>.05){D.bond(p,m,1,ao*seg(d,.9,1),.16);D.ball('H',m[0],m[1],.25,ao*seg(k,.05,.25),d>.6?'H':'H^+')}}});for(const p of o)D.ball('O',p[0],p[1],.50,ao,'O',{tc:'#fff'});
   // four electrons run along the line
   const lg=L0.slice(1).map((p,i)=>Math.hypot(p[0]-L0[i][0],p[1]-L0[i][1])),tot=lg.reduce((a,b)=>a+b,0),sur=f=>{let s=f*tot,i=0;while(i<lg.length-1&&s>lg[i])s-=lg[i++];return mix(L0[i],L0[i+1],s/lg[i])};for(let i=0;i<4;i++){const f=cl((t-(O+.45)-i*.16)/(K+.55-O-.45)),h=seg(t,K+.55+i*.16,H),p=f<1?sur(ez(f)):mix(sur(1),o[i%2],h);if(f>0)D.electron(p[0],p[1],ao*(1-seg(h,.8,1)),.8)}
   D.pic('halo',B[0],B[1],4.2,ao*bump(t,H-.1,H+.9)*.8);const eau=t>H;D.pill(eau?_('2 H_2O : de l’eau','2 H_2O: water'):_('O_2 : l’oxygène','O_2: oxygen'),B[0],B[1]-1.05-(vert?.62:.62),{al:ao*seg(t,O+.2,O+.5),size:.44,min:14,w:750,bg:eau?'#2a8fd8':'#fff',fg:eau?'#fff':INK,z:1+.16*bump(t,H,H+.5)});
   // the air that we breathe in
   const ar=ao*seg(t,R,R+.4);if(ar>0){if(vert){oxygene(-3.3,-4.75+fl,.8,ar);D.pill(_('O_2 : tu l’inspires','O_2: you breathe it in'),.7,-4.75,{al:ar,size:.46,min:14,w:750,bg:'#2a8fd8',fg:'#fff'});D.arrow(-3.3,-4.2,-2.6,-2.75,ar,INK,.13)}else{oxygene(4.35,3.2+fl,.85,ar);D.pill(_('O_2 : tu l’inspires','O_2: you breathe it in'),5.6,3.2,{left:true,al:ar,size:.44,min:14,w:750,bg:'#2a8fd8',fg:'#fff'});D.arrow(4.35,2.72,4.35,1.75,ar,INK,.13)}}}
  // the two pyruvates go in, ATP comes out
  for(const i of[0,1]){const q=vert?[-3.6+i*3.4,-4.55]:[-6.5+i*3.3,-2.95],k=seg(t,I+(1-i)*.35,I+(1-i)*.35+1.2),p=mix(q,vert?[-1.2+i*.8,-1.7]:[.9,-.6],k),al=a1*seg(t,P,P+.35)*(1-seg(k,.78,1));trio(p[0],p[1]+.6*Math.sin(Math.PI*k),(vert?.52:.60)*L(1,.8,k),al,'',{pyr:1})}
  if(vert)big('2 pyruvates',-1.8,-5.35,.40,a1*show(t,P,I+.9,.3),{w:600});
  const nb=12;for(let i=0;i<nb;i++){const s=W+i*.08,k=seg(t,s,s+1.0),ang=(vert?-.35:-.42)+i*(vert?.335:.235),r=k*(vert?3.1:4.7),lim=vert?[1.25,.88]:[.92,.78];if(k>0)D.atp(mx+(vert?-.4:.3)+Math.cos(ang)*r*lim[0]*(1-.18*(i%2))-.4,my+Math.sin(ang)*r*lim[1]*(1-.14*(i%2))+.04*Math.sin(t*2+i),0,3,a1*Math.min(1,k*2),vert?.27:.33)}
  // six CO2 leave: the six carbons of glucose
  for(let i=0;i<6;i++){const s=C+i*.17,k=seg(t,s,s+1.1),q=vert?[-4.6+i*1.84,-4.68]:[-8.8+(i%3)*1.92,-2.4-(i>2?.9:0)],p=mix([mx-3.2,my-.9],q,k);if(k>0)gaz(p[0],p[1]+.7*Math.sin(Math.PI*k)+.05*Math.sin(t*1.7+i),vert?.42:.46,a1*Math.min(1,k*3))}
  D.pill(_('environ 30 ATP de plus','about 30 more ATP'),vert?.4:mx+.5,vert?-3.75:-3.3,{al:a1*seg(t,W+.5,W+.85),size:vert?.54:.58,min:vert?16:14,w:800,bg:BLUE,fg:'#fff',z:.8+.2*pop((t-W-.5)/.45)});
  D.pill(t>Y?_('6 CO_2 :|tu les expires','6 CO_2:|breathed out').replace('|',vert?' ':'|'):'6 CO_2',vert?0:-4.1,vert?-5.5:-2.85,{left:!vert,al:a1*seg(t,X,X+.35),size:.46,min:14,w:750,bg:INK,fg:'#fff',z:1+.12*bump(t,Y,Y+.45)})}
 // 3. a muscle that works too fast: pyruvate takes the electrons and becomes lactate
 const a2=show(t,f[0].t0+.1,f[2].t0+.35,.5);if(a2>0){const x=vert?-2.45:-.6,y=vert?-1.15:.65,z=vert?.74:.95,nx=vert?3.15:6.6,k0=at('ferm',1,'prend|takes',.05),k=cl((t-k0)/1.5),A=at('ferm',1,'Pyruvate',-.5),c=a2*seg(t,A,A+.5),Y=at('ferm',1,'lactate',-.15),F=at('ferm',1,'fermentation',-.2);
  const go=seg(t,f[1].t0-.45,f[1].t0+.35),cx=vert?L(-.1,-2.5,go):L(-3.6,-7.2,go),cy=vert?L(.95,2.7,go):L(-.35,-.1,go),cw=vert?L(6.6,4.0,go):L(6.5,5.2,go),sp=.10*Math.abs(Math.sin(t*5.2));sol(cx+.1,cy-cw*.53,cw*.95,cw*.15,a2*.55);D.pic('coureur',cx,cy+sp,cw,a2);
  D.pill(_('Pendant un sprint','During a sprint'),vert?0:L(0,-6.8,go),vert?5.15:3.5,{al:a2,size:.52,min:15,w:750,bg:'#f0563f',fg:'#fff'});
  const o0=at('ferm',0,'oxygène|oxygen',-.2),oa=a2*seg(t,o0,o0+.4);{const ox=vert?L(0,2.3,go):3.4,oy=vert?L(-4.3,3.35,go):.15,al=oa*(vert?1:1-go),zo=vert?L(1.1,.72,go):1.25;for(const i of[0,1,2]){const q=[ox+(i-1)*zo*1.86,oy+zo*.68];if(i<1)oxygene(q[0],q[1]+fl,zo,al);else{g.globalAlpha=al;g.strokeStyle='rgba(27,22,51,.45)';g.lineWidth=.05*u;g.setLineDash([.16*u,.13*u]);for(const d of[-.42,.42]){g.beginPath();g.arc(D.X(q[0]+d*zo),D.Y(q[1]),.36*zo*u,0,7);g.stroke()}g.setLineDash([]);g.globalAlpha=1}}
   D.pill(_('pas assez d’O_2','not enough O_2'),ox,oy-zo*.62,{al,size:vert?L(.60,.46,go):.60,min:14,w:700})}
  if(c>0){const to=[x,y+.75*z];D.nad(nx,y,0,0,z);const h=receveur(x,y,z,c,t,{k,co:[3,3],hs:seg(t,k0-.3,k0)});saut(nx,y,z,h,k,c,t);D.pic('halo',x,y,3.0*z,c*bump(t,k0+1.1,k0+2.0));const lac=t>Y;big('2 ×',x-(vert?3.1:3.5)*z-(vert?0:.3),y+(vert?.1:0),vert?.62:.8,c,{w:800});
   D.pill(lac?'lactate':'pyruvate',x,y-(vert?2.45:2.75),{al:c,size:.52,min:15,w:750,bg:lac?'#ff9e5e':'#fff',z:1+.14*bump(t,Y,Y+.45)});if(vert)D.pill(k>.3?'NAD^+':'NADH',nx,y-1.2,{al:c,size:.46,min:14,w:700,bg:k>.3?'#fff':GREEN,fg:k>.3?INK:'#fff'});
   const r=seg(t,Y+.1,Y+.8);if(vert){trace([[nx,y-1.7],[nx,y-2.5]],r,GREEN,.13,c)}else trace([[nx,y-1.15],[nx,y-2.55]],r,GREEN,.13,c);D.pill(_('retour à l’étape 6','back to step 6'),vert?nx-.5:nx,y-(vert?3.05:3.1),{al:c*seg(r,.6,1),size:.42,min:13,w:700,bg:GOLD});
   D.pill(_('fermentation lactique','lactic acid fermentation'),vert?0:.6,vert?-5.25:-3.55,{al:c*seg(t,F,F+.35),size:.54,min:15,w:750,bg:GREEN,fg:'#fff',z:.8+.2*pop((t-F)/.45)})}}
 // 4. yeast: pyruvate loses CO2, then takes the electrons
 const a3=show(t,f[2].t0+.1,f[3].t0+.35,.5);if(a3>0){const x=vert?-2.45:-.6,y=vert?-1.15:.65,z=vert?.74:.95,nx=vert?3.15:6.6,p0=at('ferm',2,'perd|loses',-.1),lost=ez((t-p0)/1.7),k0=at('ferm',2,'prend|takes',.05),k=cl((t-k0)/1.4),Y=at('ferm',2,'éthanol|ethanol',-.15),F=at('ferm',2,'fermentation',-.2),cx=vert?-2.5:-7.4,cy=vert?2.8:.15,cw=vert?4.4:5.0,CO=vert?[3.9,4.1]:[3.6,2.75];
  D.pic('ombre',cx+.2,cy-.5,cw*1.25,a3*.28);D.pic('levure',cx,cy+fl,cw,a3);D.pill(_('Chez la levure','In yeast'),vert?0:cx,vert?5.15:3.5,{al:a3,size:.52,min:15,w:750,bg:'#ffd98a'});
  for(let i=0;i<7;i++){const s=t*.42+i*.37,f=s-Math.floor(s),al=a3*seg(t,p0+1.2,p0+2.0)*Math.sin(Math.PI*f),X=cx+cw*(.18+.11*((i*5)%6)-.18),Yb=cy+cw*.10+f*(vert?1.4:2.6);g.globalAlpha=al*.9;g.fillStyle='rgba(255,255,255,.75)';g.strokeStyle='#7d9bc4';g.lineWidth=.045*u;g.beginPath();g.arc(D.X(X+.12*Math.sin(t*3+i)),D.Y(Yb),(.16+.05*(i%3))*u,0,7);g.fill();g.stroke();g.globalAlpha=1}
  const h=receveur(x,y,z,a3,t,{k,co2:lost,co:CO,hs:seg(t,k0-.3,k0)});saut(nx,y,z,h,k,a3,t);D.pic('halo',x,y,3.0*z,a3*bump(t,k0+1.0,k0+1.9));big('2 ×',x-(vert?3.1:3.5)*z-(vert?0:.3),y+(vert?.1:0),vert?.62:.8,a3,{w:800});
  {const m=[x+L(TRI.c1[0],CO[0],lost)*z,y+L(TRI.c1[1],CO[1],lost)*z];D.pill('CO_2',m[0]+(vert?0:2.5),m[1]+(vert?.95:0),{al:a3*seg(lost,.35,.6),size:.46,min:14,w:750})}
  const eth=t>Y,ald=lost>.6;D.pill(eth?_('éthanol','ethanol'):ald?_('acétaldéhyde','acetaldehyde'):'pyruvate',x,y-(vert?2.45:2.75),{al:a3,size:.52,min:15,w:750,bg:eth?'#ff9e5e':'#fff',z:1+.14*(bump(t,Y,Y+.45)+bump(lost,.6,.95))});if(vert)D.pill(k>.3?'NAD^+':'NADH',nx,y-1.2,{al:a3,size:.46,min:14,w:700,bg:k>.3?'#fff':GREEN,fg:k>.3?INK:'#fff'});
  const r=seg(t,Y+.1,Y+.8);trace(vert?[[nx,y-1.7],[nx,y-2.5]]:[[nx,y-1.15],[nx,y-2.55]],r,GREEN,.13,a3);D.pill(_('retour à l’étape 6','back to step 6'),vert?nx-.5:nx,y-(vert?3.05:3.1),{al:a3*seg(r,.6,1),size:.42,min:13,w:700,bg:GOLD});
  D.pill(_('fermentation alcoolique','alcohol fermentation'),vert?0:.6,vert?-5.25:-3.55,{al:a3*seg(t,F,F+.35),size:.54,min:15,w:750,bg:GREEN,fg:'#fff',z:.8+.2*pop((t-F)/.45)})}
 // 5. the loop
 const a4=seg(t,f[3].t0+.1,f[3].t0+.6);if(a4>0){const A=vert?[0,3.35,10.4,3.5]:[-6.0,.1,7.4,4.6],B=vert?[0,-3.35,10.4,3.5]:[6.0,.1,7.4,4.6],R=at('ferm',3,'aucun|no',-.15),N=at('ferm',3,'NAD⁺',-.4),C=at('ferm',3,'continuer|keep',-.2),p1=1+.14*bump(t,R,R+.6),p2=1+.14*(bump(t,C,C+.6)+bump(t,C+.7,C+1.3));
  card(...A,a4,'#ffe08a');card(...B,a4,'#cdeedd');const lo=vert?.5:0;
  big(_('Glycolyse','Glycolysis'),A[0],A[1]+(vert?1.05:1.5),vert?.62:.70,a4,{w:800});big('glucose → 2 pyruvates',A[0],A[1]+(vert?.15:.35),vert?.44:.48,a4,{w:500});big('+2 ATP',A[0],A[1]-(vert?.90:1.10),(vert?.80:.96)*p2,a4,{w:800,c:BLUE});
  big('Fermentation',B[0],B[1]+(vert?1.05:1.5),vert?.62:.70,a4,{w:800});if(vert)big(_('pyruvate → lactate, ou éthanol + CO_2','pyruvate → lactate, or ethanol + CO_2'),B[0],B[1]+.15,.40,a4,{w:500});else{big('pyruvate → lactate',B[0],B[1]+.55,.44,a4,{w:500});big(_('ou éthanol + CO_2','or ethanol + CO_2'),B[0],B[1]-.05,.44,a4,{w:500})}
  big('0 ATP',B[0],B[1]-(vert?.90:1.10),(vert?.80:.96)*p1,a4,{w:800,c:t>R?RED:INK});
  // NADH goes one way, NAD+ comes back the other way
  const tour=(t*.30)%1,q=vert?[[2.7,1.35],[2.7,-1.35]]:[[-2.1,3.1],[2.1,3.1]],r=vert?[[-2.7,-1.35],[-2.7,1.35]]:[[2.1,-2.9],[-2.1,-2.9]],z=vert?.50:.62,k1=seg(t,f[3].t0+.4,f[3].t0+1.2),k2=seg(t,N,N+.8);
  if(vert){trace([[4.55,1.5],[4.55,-1.4]],k1,GREEN,.13,a4);trace([[-4.55,-1.5],[-4.55,1.4]],k2,GREEN,.13,a4)}else{trace([[-5.6,2.75],[-5.6,3.45],[5.6,3.45],[5.6,2.65]],k1,GREEN,.13,a4);trace([[5.6,-2.5],[5.6,-3.35],[-5.6,-3.35],[-5.6,-2.45]],k2,GREEN,.13,a4)}
  const va=(p,e)=>{const f=ez(tour*1.15);return[mix(...p,f),e*(1-seg(tour,.90,1))*seg(tour,0,.10)]};const[m1,e1]=va(vert?[[2.35,.95],[2.35,-.95]]:[[-4.2,3.45],[4.2,3.45]],a4*seg(k1,.9,1)),[m2,e2]=va(vert?[[-2.35,-.95],[-2.35,.95]]:[[4.2,-3.35],[-4.2,-3.35]],a4*seg(k2,.9,1));D.nadh(m1[0],m1[1],e1,z);D.nad(m2[0],m2[1],0,e2,z)}}


/* ---- one frame ---- */
function draw(t){layout(t);const g=D.g;g.setTransform(D.k,0,0,D.k,0,0);g.globalAlpha=1;g.fillStyle=ground(t);g.fillRect(0,0,D.W,D.H);
 const c=g.createRadialGradient(D.ox,D.oy-1.5*D.u,0,D.ox,D.oy,10.5*D.u);c.addColorStop(0,'rgba(255,255,255,.62)');c.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=c;g.fillRect(0,0,D.W,D.H);
 if(t<SC.plan.t0+1)debut(t);if(t>SC.atp.t0-.1&&t<SC.plan.t0+1)monnaie(t);if(t>SC.plan.t0-.1&&t<SC[1].t0+1)plan(t);
 if(t>SC[1].t0-.6&&t<SC[11].t0+.6){const out=1-seg(t,SC[11].t0-.2,SC[11].t0+.35);
  enzymes(t);visitors(t);const M=molecule(t);forme(t,M.A);const A=drawMol(t,M);extras(t,A);if(out<1){g.globalAlpha=1-out;g.fillStyle=ground(t);g.fillRect(0,0,D.W,D.H);g.globalAlpha=1}}
 if(t>SC[11].t0-.2&&t<SC.nad.t0+1)bilan(t);if(t>SC.nad.t0-.1)suite(t);account(t,compte(t))}
return{TEXTE,SC,TOTAL,at,draw,T,ACC,NADH,HITS,ENZ}}
