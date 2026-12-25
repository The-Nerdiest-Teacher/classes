/* Drawing tools. Everything on the canvas goes through here: balls, sticks, ATP, NAD, enzymes, labels.
   Units: about one bond length. x goes right, y goes up, (0,0) is the middle of the picture. */
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), L=(a,b,u)=>a+(b-a)*u;
const ez=x=>{x=cl(x);return x*x*x*(x*(6*x-15)+10)};                 // starts and stops gently
const seg=(t,a,b)=>ez((t-a)/(b-a));                                  // 0 before a, 1 after b
const pop=x=>{x=cl(x);return 1+2.2*(x-1)**3+1.2*(x-1)**2};           // arrives with a small bounce
const bump=(t,a,b)=>t<=a||t>=b?0:Math.sin(Math.PI*(t-a)/(b-a));      // 0, up to 1, back to 0
const mix=(p,q,k)=>[L(p[0],q[0],k),L(p[1],q[1],k),L(p[2]||0,q[2]||0,k)];
/* French spacing: thin space before ? ! ; and a fixed space before : and % */
const typo=s=>String(s).replace(/ ([?!;:%])/g,(m,c)=>(c==':'||c=='%'?'\u00a0':'')+c);
const INK='#1b1633',GOLD='#ffb81c',BLUE='#1f55e0',GREEN='#12884f',RED='#e23b2e',VIOLET='#7a4fd6';
const FONT='Libre Franklin,Arial,sans-serif';

const D={
 IMG:{},cache:new Map,W:0,H:0,u:1,ox:0,oy:0,k:1,
 X(x){return this.ox+x*this.u},Y(y){return this.oy-y*this.u},
 /* pictures are scaled once per size, then reused */
 spr(n,w){w=Math.max(2,Math.round(w*this.k));const key=n+w;let c=this.cache.get(key);if(c)return c;const im=this.IMG[n];if(!im||!im.naturalWidth)return null;
  c=document.createElement('canvas');c.width=w;c.height=Math.max(2,Math.round(w*im.naturalHeight/im.naturalWidth));const g=c.getContext('2d');g.imageSmoothingQuality='high';
  let s=im,sw=im.naturalWidth,sh=im.naturalHeight;while(sw>2*w){const h=document.createElement('canvas');h.width=sw>>1;h.height=sh>>1;const q=h.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(s,0,0,h.width,h.height);s=h;sw>>=1;sh>>=1}
  g.drawImage(s,0,0,c.width,c.height);if(this.cache.size>420)this.cache.clear();this.cache.set(key,c);return c},
 pic(n,x,y,w,al=1,rot=0){if(al<.004)return;const s=this.spr(n,w*this.u);if(!s)return;const g=this.g,pw=s.width/this.k,ph=s.height/this.k;g.globalAlpha=al;
  if(rot){g.save();g.translate(this.X(x),this.Y(y));g.rotate(-rot);g.drawImage(s,-pw/2,-ph/2,pw,ph);g.restore()}else g.drawImage(s,this.X(x)-pw/2,this.Y(y)-ph/2,pw,ph);g.globalAlpha=1},
 /* soft round shadow, light comes from the upper left */
 shade(x,y,r,al){if(al<.01)return;this.pic('ombre',x+.10+r*.10,y-.16-r*.22,r*3.3,al*.42)},
 ball(n,x,y,r,al=1,txt='',o={}){if(al<.01||r<.01)return;this.pic(n,x,y,r*2.3,al);
  if(txt!==''){const g=this.g,px=r*this.u*(o.ts||1.02);if(px<4)return;g.globalAlpha=al*(o.ta??1);g.fillStyle=o.tc||(n=='C'?'#fff':INK);this.text(txt,this.X(x),this.Y(y)+px*.02,px,700,'center');g.globalAlpha=1}},
 /* plain text with small raised or lowered parts, and letters on gold: NAD^+  H_2O  glucose-{6}-phosphate  {tri}phosphate. In French, spaces are added before ? ! : */
 parts(s){return(LG==='en'?String(s):typo(s)).split(/([\^_].|\{[^}]+\})/).filter(Boolean).map(q=>q[0]=='{'?[q.slice(1,-1),2]:/^[\^_]./.test(q)&&q.length==2?[q[1],q[0]=='^'?-1:1]:[q,0])},
 width(s,px,w){const g=this.g;let t=0;for(const[q,k]of this.parts(s)){g.font=`${w} ${k==1||k==-1?px*.68:px}px ${FONT}`;t+=g.measureText(q).width+(k==2?px*.5:k?px*.02:0)}return t},
 text(s,x,y,px,w=600,al='left'){const g=this.g;g.textBaseline='middle';g.textAlign='left';const W=al=='left'?0:this.width(s,px,w);x-=al=='center'?W/2:al=='right'?W:0;
  for(const[q,k]of this.parts(s)){g.font=`${w} ${k==1||k==-1?px*.68:px}px ${FONT}`;const m=g.measureText(q).width;if(k==2){const c=g.fillStyle;g.fillStyle=GOLD;this.rr(x+px*.05,y-px*.62,m+px*.40,px*1.24,px*.34);g.fill();g.fillStyle=c;g.fillText(q,x+px*.25,y+px*.04);x+=m+px*.5}else{g.fillText(q,x,y+(k<0?-px*.34:k>0?px*.26:0)+px*.04);x+=m+(k?px*.02:0)}}return x},
 /* a stick, or two for a double bond */
 bond(p,q,ord,al=1,w=.2){if(al<.02)return;const g=this.g,x0=this.X(p[0]),y0=this.Y(p[1]),x1=this.X(q[0]),y1=this.Y(q[1]),l=Math.hypot(x1-x0,y1-y0);if(l<2)return;
  let nx=-(y1-y0)/l,ny=(x1-x0)/l;if(nx*-.6+ny*-.8<0){nx=-nx;ny=-ny}const W=w*this.u,sp=cl(ord-1)*W*.82,th=L(W,W*.74,cl(ord-1));
  for(const s of ord>1?[-1,1]:[0]){const a=s*sp,X0=x0+nx*a,Y0=y0+ny*a,X1=x1+nx*a,Y1=y1+ny*a;g.lineCap='butt';
   for(const[c,t,o,k]of[['#6c7288',1,0,1],['#a7adc0',.80,.07,1],['#d9dde8',.5,.15,1],['#ffffff',.16,.2,.9]]){g.globalAlpha=al*k;g.strokeStyle=c;g.lineWidth=th*t;g.beginPath();g.moveTo(X0+nx*th*o,Y0+ny*th*o);g.lineTo(X1+nx*th*o,Y1+ny*th*o);g.stroke()}}g.globalAlpha=1},
 bondShade(p,q,al){if(al<.02)return;const g=this.g;g.globalAlpha=al*.10;g.strokeStyle='#1b1633';g.lineCap='round';for(const w of[.5,.34,.2]){g.lineWidth=w*this.u;g.beginPath();g.moveTo(this.X(p[0]+.12),this.Y(p[1]-.24));g.lineTo(this.X(q[0]+.12),this.Y(q[1]-.24));g.stroke()}g.globalAlpha=1},
 /* a squeezed spring in place of a stick */
 spring(p,q,al,n=5){const g=this.g,x0=this.X(p[0]),y0=this.Y(p[1]),x1=this.X(q[0]),y1=this.Y(q[1]),l=Math.hypot(x1-x0,y1-y0),dx=(x1-x0)/l,dy=(y1-y0)/l,w=.27*this.u;g.lineCap=g.lineJoin='round';
  for(const[c,t]of[['#5a607a',.13],['#e9ecf5',.065]]){g.globalAlpha=al;g.strokeStyle=c;g.lineWidth=t*this.u;g.beginPath();for(let i=0;i<=n*16;i++){const f=i/(n*16),s=Math.sin(f*n*2*Math.PI)*w*Math.min(1,f*8,(1-f)*8),X=x0+(x1-x0)*f-dy*s,Y=y0+(y1-y0)*f+dx*s;i?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke()}g.globalAlpha=1},
 ring(x,y,r,al,c=GOLD,w=.09){if(al<.02)return;const g=this.g;g.globalAlpha=al;g.lineWidth=(w+.07)*this.u;g.strokeStyle='#fff';g.beginPath();g.arc(this.X(x),this.Y(y),r*this.u,0,7);g.stroke();g.lineWidth=w*this.u;g.strokeStyle=c;g.stroke();g.globalAlpha=1},
 /* empty place where something will land */
 place(x,y,r,al,t){if(al<.02)return;const g=this.g;g.globalAlpha=al;g.lineWidth=.07*this.u;g.strokeStyle=INK;g.setLineDash([.19*this.u,.15*this.u]);g.lineDashOffset=-t*.5*this.u;g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.arc(this.X(x),this.Y(y),r*this.u,0,7);g.fill();g.stroke();g.setLineDash([]);g.globalAlpha=1},
 /* sparkle when something lands: k from 0 to 1 */
 land(x,y,k,c=GOLD,s=1){if(k<=0||k>=1)return;const g=this.g,e=1-(1-k)**3;g.globalAlpha=(1-k)*.9;g.strokeStyle=c;g.lineWidth=.14*(1-k)*this.u*s;g.beginPath();g.arc(this.X(x),this.Y(y),(.5+1.0*e)*this.u*s,0,7);g.stroke();g.lineCap='round';g.lineWidth=.09*(1-k)*this.u*s;for(let i=0;i<8;i++){const a=i*Math.PI/4+.3,r0=(.62+.75*e)*s,r1=r0+.3*(1-k)*s;g.beginPath();g.moveTo(this.X(x+Math.cos(a)*r0),this.Y(y+Math.sin(a)*r0));g.lineTo(this.X(x+Math.cos(a)*r1),this.Y(y+Math.sin(a)*r1));g.stroke()}g.globalAlpha=1},
 /* label on a rounded plate */
 pill(s,x,y,o={}){const al=o.al??1;if(al<.02)return;const g=this.g,ls=String(s).split('|'),px=Math.max((o.min||13)*(this.bref?.82:1),(o.size||.36)*this.u)*(o.z||1),w=Math.max(...ls.map(q=>this.width(q,px,o.w||650))),h=px*(ls.length*1.22+.48),pad=px*.72,W=w+2*pad,R=Math.min(h/2,px*.85);let X=this.X(x)-(o.left?0:W/2),Y=this.Y(y)-h/2;X=cl(X,6,Math.max(6,this.W-W-6));Y=cl(Y,4,this.H-h-4);g.globalAlpha=al;
  if(o.shadow!==0){g.fillStyle='rgba(27,22,51,.16)';this.rr(X,Y+px*.15,W,h,R);g.fill()}g.fillStyle=o.bg||'#fff';this.rr(X,Y,W,h,R);g.fill();g.fillStyle=o.fg||INK;ls.forEach((q,i)=>this.text(q,X+W/2,Y+h/2+(i-(ls.length-1)/2)*px*1.22,px,o.w||650,'center'));g.globalAlpha=1;return[X,Y,W,h]},
 rr(x,y,w,h,r){const g=this.g;r=Math.min(r,w/2,h/2);g.beginPath();if(g.roundRect){g.roundRect(x,y,w,h,r);return}g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()},
 arrow(x0,y0,x1,y1,al,c=INK,w=.1){if(al<.02)return;const g=this.g,a=Math.atan2(y1-y0,x1-x0),h=.34;g.globalAlpha=al;g.strokeStyle=g.fillStyle=c;g.lineCap='round';g.lineWidth=w*this.u;g.beginPath();g.moveTo(this.X(x0),this.Y(y0));g.lineTo(this.X(x1-Math.cos(a)*h*.7),this.Y(y1-Math.sin(a)*h*.7));g.stroke();g.beginPath();g.moveTo(this.X(x1),this.Y(y1));for(const s of[-1,1])g.lineTo(this.X(x1-Math.cos(a+s*.5)*h),this.Y(y1-Math.sin(a+s*.5)*h));g.fill();g.globalAlpha=1},
 /* enzyme: s = 1 open, 0 closed on the molecule, w = width of the picture */
 enzyme(n,x,y,s,al,z,w){w*=z;if(al<.01)return;this.pic('ombre',x+.25,y-.55,w*1.22,al*.30);s=cl(s)*3;const i=Math.min(2,Math.floor(s)),f=s-i;this.pic(n+i,x,y,w,al);if(f>.01)this.pic(n+(i+1),x,y,w,al*f)},
 /* ATP or ADP: (x,y) is the place of the third phosphate, a the direction toward the adenosine. n = phosphates drawn here (2 or 3) */
 atpAt(x,y,a,z=1){const c=Math.cos(a)*z,s=Math.sin(a)*z;return[[x,y],[x+1.1*c,y+1.1*s],[x+2.2*c,y+2.2*s],[x+3.62*c,y+3.62*s]]},
 atp(x,y,a,n,al=1,z=1,sh=1){if(al<.01)return;const q=this.atpAt(x,y,a,z);if(sh){for(let i=3-n;i<3;i++)this.shade(q[i][0],q[i][1],.46*z,al);this.shade(q[3][0],q[3][1],.7*z,al)}
  for(let i=3-n;i<3;i++)this.bond(q[i],q[i+1],1,al,.2*z);this.pic('A',q[3][0],q[3][1],.80*2.3*z,al);const g=this.g;g.globalAlpha=al;g.fillStyle='#fff';this.text('A',this.X(q[3][0]),this.Y(q[3][1]),.78*z*this.u,750,'center');g.globalAlpha=1;for(let i=3-n;i<3;i++)this.ball('P',q[i][0],q[i][1],.46*z,al,'P')},
 /* NAD: seats for one hydrogen and two electrons on its left side */
 seats(x,y,z=1){return[[x-1.12*z,y],[x-.38*z,y+.40*z],[x-.38*z,y-.40*z]]},
 nad(x,y,full,al=1,z=1,sh=1){if(al<.01)return;if(sh)this.pic('ombre',x+.2,y-.35,5.0*z,al*.32);this.pic('N0',x,y,3.75*z,al);if(full>.01)this.pic('N1',x,y,3.75*z,al*full);const g=this.g;g.globalAlpha=al;g.fillStyle='#fff';
  const s=full<.5?'NAD^+':'NADH';this.text(s,this.X(x+.80*z),this.Y(y),.45*z*this.u,750,'center');g.globalAlpha=1},
 /* NADH: the same carrier with its three seats taken, one H+ and two electrons */
 nadh(x,y,al=1,z=1,sh=1){if(al<.01)return;this.nad(x,y,1,al,z,sh);const q=this.seats(x,y,z);this.ball('H',q[0][0],q[0][1],.32*z,al,'H^+');for(const i of[1,2])this.electron(q[i][0],q[i][1],al,z)},
 electron(x,y,al=1,z=1){this.pic('halo',x,y,1.5*z,al*.8);this.ball('E',x,y,.20*z,al,'−',{ts:1.7})}
};
/* Shapes of the molecules, and ready-made drawings of them. Used by the film (film.js, scenes.js) and by the pictures under the player (apres.js).
   Units: about one bond length. [x, y, depth] */
/* the sugar with six carbons. a = carbons 4, 5, 6 (future first G3P); b = carbons 1, 2, 3 (future DHAP) */
const RING={a:{c1:[-1.28,0,.5],c2:[-.64,1.109,-.5],c3:[-1.82,1.62,.2],p:[-3.12,1.42,0],o2:[.64,1.109,.5],o1:[-2.62,-.5,.2]},b:{c1:[-.64,-1.109,-.5],c2:[.64,-1.109,.5],c3:[1.28,0,-.5],p:[2.6,-.3,0],o1:[-1.3,-2.3,0],o2:[1.3,-2.3,0]}};
const PENT={a:{c1:[-.64,-.881,.5],c2:[-1.036,.337,-.5],c3:[-2.25,.74,.2],p:[-3.55,.5,0],o2:[0,1.089,.3],o1:[-1.3,-2.1,0]},b:{c1:[.64,-.881,-.5],c2:[1.036,.337,.5],c3:[2.25,.74,-.2],p:[3.55,.5,0],o1:[1.3,-2.1,0],o2:[1.9,-.75,0]}};
const CHAIN={a:{c1:[-.64,-.2,.3],c2:[-1.92,.2,-.3],c3:[-3.2,-.2,.3],p:[-4.5,.12,0],o2:[-1.92,1.62,0],o1:[-.85,-1.62,0]},b:{c1:[.64,.2,-.3],c2:[1.92,-.2,.3],c3:[3.2,.2,-.3],p:[4.5,-.12,0],o1:[.37,1.5,0],o2:[1.92,-1.62,0]}};
/* three carbons, phosphate on the left, reactive end on the right */
const TRI={c1:[1.28,.2,.3],c2:[0,-.2,-.3],c3:[-1.28,.2,.3],p:[-2.58,-.12,0],q:[2.58,-.12,0],o1:[1.62,1.5,0],o1k:[1.55,1.5,0],h1:[2.35,-.35,.2],o2:[-.3,-1.58,0],o2k:[0,-1.62,0],o1b:[2.52,-.32,0],o3:[-1.6,1.5,0],ho3:[-2.3,1.82,.1],h2:[0,.9,.3],p2:[0,-1.66,0],ho1:[2.28,1.82,.1],hx:[1.98,-.78,.2],ho2:[-1.05,-1.92,.1],hc2:[.62,-1.28,.2]};
/* text, frame */
function big(s,x,y,size,al,o={}){if(al<.01)return;const g=D.g;g.globalAlpha=al;g.fillStyle=o.c||INK;D.text(s,D.X(x),D.Y(y),size*D.u,o.w||700,o.al||'center');g.globalAlpha=1}
function card(x,y,w,h,al,fill='rgba(255,255,255,.80)'){if(al<.01)return;const g=D.g;g.globalAlpha=al;g.fillStyle='rgba(27,22,51,.10)';D.rr(D.X(x-w/2),D.Y(y+h/2)+.09*D.u,w*D.u,h*D.u,.42*D.u);g.fill();g.fillStyle=fill;D.rr(D.X(x-w/2),D.Y(y+h/2),w*D.u,h*D.u,.42*D.u);g.fill();g.globalAlpha=1}
/* any molecule: atoms {name:[kind, x, y, text]}, bonds [[name, name, 1 or 2]] */
const RAYON={C:.41,O:.31,H:.24,P:.46};
function dessine(M,x,y,z,al=1){if(al<.01)return;const q={};for(const k in M.a){const[n,X,Y,s]=M.a[k];q[k]=[x+X*z,y+Y*z,n,s]}
 for(const k in q)D.shade(q[k][0],q[k][1],RAYON[q[k][2]]*z,al);for(const[a,b,o]of M.b)D.bond(q[a],q[b],o||1,al,.2*z);
 for(const k in q){const[X,Y,n,s]=q[k];D.ball(n,X,Y,RAYON[n]*z,al,s,{ts:n=='P'?1.1:n=='C'?1.12:String(s).length>1?1:1.15,tc:n=='O'?'#fff':undefined})}return q}
/* the ten molecules of the path, as plain drawings. num: numbers on the carbons (true) or letters C */
const MODELES=(()=>{const six=(S,p6,p1,pent)=>num=>{const N={b3:1,b2:2,b1:3,a1:4,a2:5,a3:6},s={a1:S.a.c1,a2:S.a.c2,a3:S.a.c3,b1:S.b.c1,b2:S.b.c2,b3:S.b.c3},a={};for(const k in s)a[k]=['C',s[k][0],s[k][1],num?N[k]:'C'];if(S!==CHAIN)a.o=['O',S.a.o2[0],S.a.o2[1],'O'];if(p6)a.p6=['P',S.a.p[0],S.a.p[1],'P'];if(p1)a.p1=['P',S.b.p[0],S.b.p[1],'P'];
  return{a,b:[['a1','a2'],['a2','a3'],['a1','b1'],['b1','b2'],['b2','b3'],['a2','o'],pent?['o','b2']:['o','b3'],...p6?[['p6','a3']]:[],...p1?[['p1','b3']]:[]]}};
 const T=k=>[TRI[k][0],TRI[k][1]],tri=(l,b,n=[1,2,3])=>num=>{const a={c1:['C',...T('c1'),num?n[0]:'C'],c2:['C',...T('c2'),num?n[1]:'C'],c3:['C',...T('c3'),num?n[2]:'C']};for(const[k,w,p,s]of l)a[k]=[w,...T(p),s];return{a,b}};
 const oac=[['o1','O','o1','O'],['ob','O','o1b','O^−']],bac=[['c1','o1',2],['c1','ob']],p3=['p','P','p','P'],c23=['c2','c3'],c12=['c1','c2'];
 return{glucose:six(RING),g6p:six(RING,1),f6p:six(PENT,1,0,1),fbp:six(PENT,1,1,1),
  dhap:tri([p3,['o2','O','o2k','O'],['o1','O','o1k','O'],['h','H','ho1','H']],[c12,c23,['p','c3'],['c2','o2',2],['c1','o1'],['o1','h']],[3,2,1]),
  g3p:tri([p3,['o1','O','o1','O'],['h1','H','h1','H'],['o2','O','o2','O'],['h2','H','ho2','H']],[c12,c23,['p','c3'],['c1','o1',2],['c1','h1'],['c2','o2'],['o2','h2']]),
  bpg:tri([p3,['q','P','q','P'],['o1','O','o1','O'],['o2','O','o2','O'],['h2','H','ho2','H']],[c12,c23,['p','c3'],['q','c1'],['c1','o1',2],['c2','o2'],['o2','h2']]),
  pg3:tri([p3,...oac,['o2','O','o2','O'],['h2','H','ho2','H']],[c12,c23,['p','c3'],...bac,['c2','o2'],['o2','h2']]),
  pg2:tri([['p','P','p2','P'],...oac,['o3','O','o3','O'],['h3','H','ho3','H']],[c12,c23,['p','c2'],...bac,['c3','o3'],['o3','h3']]),
  pep:tri([['p','P','p2','P'],...oac],[c12,['c2','c3',2],['p','c2'],...bac]),
  pyr:tri([['o2','O','o2k','O'],...oac],[c12,c23,['c2','o2',2],...bac]),
  lac:tri([['o2','O','o2','O'],['h2','H','ho2','H'],['hc','H','h2','H'],...oac],[c12,c23,['c2','o2'],['o2','h2'],['c2','hc'],...bac])}})();
/* a six-carbon ring whose numbers come one by one (n of them), used in the opening */
function glucose(x,y,z,al,n=6,o={}){if(al<.01)return;const M=MODELES.glucose(true),num={b3:1,b2:2,b1:3,a1:4,a2:5,a3:6};
 for(const k in num){const f=cl(n-num[k]+1);if(f<.5)M.a[k][3]='C'}const q={};for(const k in M.a)q[k]=[x+M.a[k][1]*z,y+M.a[k][2]*z];
 for(const k in q)D.shade(q[k][0],q[k][1],.41*z,al);for(const[a,b]of M.b)D.bond(q[a],q[b],1,al,.2*z);D.ball('O',...q.o,.31*z,al,'O',{tc:'#fff'});
 for(const k in num){const f=cl(n-num[k]+1),e=1+.24*Math.sin(Math.PI*f)*(f<1?1:0);D.ball('C',...q[k],.41*z*e,al,M.a[k][3],{ts:1.12})}return q}
/* three carbons in a row, with or without a phosphate; pyr: pyruvate */
function trio(x,y,z,al,nums=true,o={}){if(al<.01)return;if(o.pyr)return dessine(MODELES.pyr(nums),x,y,z,al);const M=MODELES.pyr(nums);for(const k of['o1','ob','o2'])delete M.a[k];M.b=[['c1','c2'],['c2','c3']];if(o.p){M.a.p=['P',TRI.p[0],TRI.p[1],'P'];M.b.push(['p','c3'])}if(nums==='')for(const k of['c1','c2','c3'])M.a[k][3]='';return dessine(M,x,y,z,al)}
