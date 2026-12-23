/* Motor de animación: canvas 1280x720, todo depende solo del tiempo T (segundos). */
const W=1280,H=720,cv=document.getElementById('c'),g=cv.getContext('2d');
const C={bg0:'#0B1F4B',bg1:'#12316D',panel:'#173873',panel2:'#0A1A40',line:'#3B5C9E',mu:'#A9BBE4',wh:'#FFFFFF',ac:'#E0115F',ac2:'#FF4D8D',ok:'#5FE0B7',bad:'#FF7A66',gold:'#FFC857'};
const cl=x=>Math.max(0,Math.min(1,x)),mix=(a,b,k)=>a+(b-a)*k;
const eo=x=>1-Math.pow(1-x,4),eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,bk=x=>x<=0?0:x>=1?1:1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2);
const P=(t,a,d,e=eo)=>e(cl((t-a)/d));
function al(a,f){if(a<=0.002)return;g.save();g.globalAlpha*=cl(a);f();g.restore()}
function at(x,y,s,f,r=0){g.save();g.translate(x,y);g.scale(Math.max(s,.0001),Math.max(s,.0001));g.rotate(r);f();g.restore()}
function rr(x,y,w,h,r,fill,st,lw=3){g.beginPath();g.roundRect(x,y,w,h,r);if(fill){g.fillStyle=fill;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw;g.stroke()}}
function tx(s,x,y,sz,o={}){g.font=`${o.w||500} ${sz}px ${o.f||'RHT'}`;g.fillStyle=o.c||C.wh;g.textAlign=o.a||'left';g.textBaseline=o.b||'middle';g.fillText(s,x,y);return g.measureText(s).width}
const T1={f:'RHD',w:900},T2={f:'RHD',w:700},MO={f:'MONO',w:400};
function circ(x,y,r,fill,st,lw=3){g.beginPath();g.arc(x,y,Math.max(r,0),0,7);if(fill){g.fillStyle=fill;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw;g.stroke()}}
/* trazo que se dibuja progresivamente por una lista de puntos */
function path(pts,k,c,lw=4){if(k<=0)return pts[0];let L=[],tot=0;for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);L.push(d);tot+=d}
let r=tot*k,p=pts[0];g.beginPath();g.moveTo(...pts[0]);for(let i=1;i<pts.length;i++){const q=Math.min(1,r/L[i-1]);p=[mix(pts[i-1][0],pts[i][0],q),mix(pts[i-1][1],pts[i][1],q)];g.lineTo(...p);r-=L[i-1];if(r<=0)break}
if(c){g.strokeStyle=c;g.lineWidth=lw;g.lineCap='round';g.lineJoin='round';g.stroke()}return p}
function check(x,y,s,k,c=C.ok){path([[x-s*.5,y],[x-s*.12,y+s*.38],[x+s*.55,y-s*.42]],k,c,s*.22)}
function cross(x,y,s,k,c=C.bad){path([[x-s*.42,y-s*.42],[x+s*.42,y+s*.42]],cl(k*2),c,s*.22);if(k>.5)path([[x+s*.42,y-s*.42],[x-s*.42,y+s*.42]],cl(k*2-1),c,s*.22)}
function badge(x,y,r,k,ok){if(k<=0)return;at(x,y,bk(cl(k*1.6)),()=>{circ(0,0,r,C.panel2,ok?C.ok:C.bad,4);(ok?check:cross)(0,0,r*.95,cl(k*1.6-.4))})}
function key(x,y,s,c=C.gold,r=0){at(x,y,s/100,()=>{g.strokeStyle=c;g.lineWidth=11;g.lineCap='round';g.lineJoin='round';g.beginPath();g.arc(-28,0,20,0,7);g.moveTo(-8,0);g.lineTo(48,0);g.lineTo(48,18);g.moveTo(28,0);g.lineTo(28,14);g.stroke()},r)}
function win(x,y,w,h,title,fill=C.panel2){g.save();g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=30;g.shadowOffsetY=12;rr(x,y,w,h,18,fill);g.restore();rr(x,y,w,h,18,null,C.line,2.5);
g.save();g.beginPath();g.roundRect(x,y,w,50,[18,18,0,0]);g.fillStyle='rgba(255,255,255,.07)';g.fill();g.restore();for(let i=0;i<3;i++)circ(x+26+i*22,y+25,6,[C.ac,C.gold,C.ok][i]);if(title)tx(title,x+w/2+20,y+26,22,{a:'center',c:C.mu})}
function type(s,k){return s.slice(0,Math.round(s.length*cl(k)))}
function cur(x,y,h,t){if(Math.floor(t*2.2)%2==0){g.fillStyle=C.ac2;g.fillRect(x+3,y-h/2,4,h)}}
function code(x,y,s,sz,k,t,blink){ /* s: [[texto,color],...] */let n=Math.round(s.reduce((a,b)=>a+b[0].length,0)*cl(k)),X=x;for(const [a,c] of s){const v=a.slice(0,n);n-=v.length;X+=tx(v,X,y,sz,{...MO,c:c||C.wh});if(n<=0)break}if(blink)cur(X,y,sz*1.1,t);return X}
function pill(x,y,s,sz,o={}){g.font=`500 ${sz}px ${o.f||'RHT'}`;const w=g.measureText(s).width+sz*1.3;rr(x-w/2,y-sz*.85,w,sz*1.7,sz*.85,o.fill||C.panel,o.st||C.line,2.5);tx(s,x,y+1,sz,{a:'center',c:o.c,f:o.f});return w}
/* paquete luminoso que recorre un trazo */
function packet(pts,k,c=C.ac2,r=11){if(k<=0||k>=1)return;for(let i=6;i>=0;i--){const p=path(pts,cl(k-i*.025),null);al(1-i/7,()=>circ(p[0],p[1],r*(1-i*.09),c))}}
function background(T){const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,C.bg0);gr.addColorStop(1,C.bg1);g.fillStyle=gr;g.fillRect(0,0,W,H);
g.fillStyle='rgba(255,255,255,.05)';const o=(T*6)%48;for(let x=-48;x<W+48;x+=48)for(let y=-48;y<H+48;y+=48){g.beginPath();g.arc(x+o,y+o*.5,2,0,7);g.fill()}}
/* ---- subtítulos y línea de tiempo ---- */
let SC=[],TOT=0,SUBS=[];const LEAD=.45,TAIL=.55;
function setup(words,scenes,fix){let T=0;words.forEach((w,i)=>{const d=w.dur+LEAD+TAIL;SC.push({t0:T,d,dur:w.dur,f:scenes[i]});
const W2=fix?fix(w.words,i):w.words;
/* corta por oración y reparte cada una en renglones parejos, prefiriendo las comas */
let st=0;W2.forEach((q,j)=>{if(!/[.!?]$/.test(q[0])&&j<W2.length-1)return;const S=W2.slice(st,j+1);const n=S.length,best=Array(n+1).fill(1e9),pr=[];best[0]=0;
const L=(a,b)=>S.slice(a,b).reduce((p,z)=>p+z[0].length+1,-1);for(let e=1;e<=n;e++)for(let a=0;a<e;a++){const l=L(a,e);if(l>44&&e-a>1)continue;const wd=S[e-1][0];
let c=best[a]+30+Math.pow((44-l)/7,2)+(e<n?(/[,:]$/.test(wd)?-22:/^(de|la|el|en|y|a|tu|un|una|que|por|del|ni|se|los|las|solo|usa|es|como|ante)$/i.test(wd)?45:0):0);if(c<best[e]){best[e]=c;pr[e]=a}}
let e=n,parts=[];while(e>0){parts.unshift([pr[e],e]);e=pr[e]}
parts.forEach(([x,y])=>{const ch=S.slice(x,y),nx=W2[st+y];SUBS.push({a:T+LEAD+ch[0][1]-.08,b:T+LEAD+(nx?nx[1]-.08:ch.at(-1)[2]+.5),w:ch.map(z=>[z[0],T+LEAD+z[1]])})});st=j+1});T+=d});TOT=T;return T}
function subs(T){const s=SUBS.find(s=>T>=s.a&&T<s.b);if(!s)return;const sz=36;g.font=`500 ${sz}px RHT`;const sp=g.measureText(' ').width,ws=s.w.map(q=>g.measureText(q[0]).width),tw=ws.reduce((a,b)=>a+b,0)+sp*(ws.length-1);
rr(W/2-tw/2-26,618,tw+52,62,16,'rgba(5,13,34,.82)');let x=W/2-tw/2;s.w.forEach((q,i)=>{tx(q[0],x,650,sz,{c:T>=q[1]-.04?C.wh:'#8FA3D3'});x+=ws[i]+sp})}
function render(T){background(T);const i=Math.max(0,SC.findLastIndex(s=>T>=s.t0)),A=.12,B=.38;
const draw=(j,o)=>{const s=SC[j];g.save();s.f(T-s.t0-LEAD,o,s.dur);g.restore()};
/* la escena que sale se encima con la que entra: nunca queda la pantalla vacía */
if(i>0&&T<SC[i].t0+B)draw(i-1,eio(cl((T-SC[i].t0+A)/(A+B))));
draw(i,i<SC.length-1?eio(cl((T-SC[i].t0-SC[i].d+A)/(A+B))):0);
subs(T);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(0,H-7,W,7);g.fillStyle=C.ac;g.fillRect(0,H-7,W*T/TOT,7)}
function leave(o,f){if(o>=1)return;g.save();g.globalAlpha*=1-o;g.translate(-70*o,0);f();g.restore()}
