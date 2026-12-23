/* Piezas reutilizables entre videos */
const AZ='#7DB7FF';
const pop=(t,c,x,y,f,d=.5)=>{const k=cl((t-c)/d);if(k>0)at(x,y,bk(k),f)};
const fase=(t,a,b,f)=>al(P(t,a,.35,eio)*(1-P(t,b,.35,eio)),f);
function txf(s,x,y,sz,mw,o={}){do{g.font=`${o.w||500} ${sz}px ${o.f||'RHT'}`;if(g.measureText(s).width<=mw)break;sz--}while(sz>14);return tx(s,x,y,sz,o)}
function sombra(f){g.save();g.shadowColor='rgba(0,0,0,.32)';g.shadowBlur=26;g.shadowOffsetY=10;f();g.restore()}
function tarj(x,y,w,h,st=C.line,fill=C.panel,lw=3){sombra(()=>rr(x-w/2,y-h/2,w,h,24,fill));rr(x-w/2,y-h/2,w,h,24,null,st,lw)}
/* IA: carita; animo: 1 feliz, 0 neutral, -1 duda */
function ia(x,y,r,c=C.ac2,animo=1,t=0){at(x,y,r/60,()=>{circ(0,0,60,C.panel,c,7);const b=(t%3.4)>3.25?.15:1;[-20,20].forEach(e=>at(e,-8,1,()=>{g.scale(1,b);circ(0,0,8,C.wh)}));
 g.beginPath();g.strokeStyle=C.wh;g.lineWidth=7;g.lineCap='round';if(animo>0)g.arc(0,8,20,.35,2.8);else if(animo<0)g.arc(0,34,16,3.6,5.8);else{g.moveTo(-14,22);g.lineTo(14,22)}g.stroke()})}
function persona(x,y,s,c=AZ){at(x,y,s/100,()=>{circ(0,-34,27,C.panel,c,8);g.beginPath();g.moveTo(-52,56);g.bezierCurveTo(-52,-6,52,-6,52,56);g.closePath();g.fillStyle=C.panel;g.fill();g.strokeStyle=c;g.lineWidth=8;g.lineJoin='round';g.stroke()})}
function hoja(x,y,w,h,k,o={}){tarj(x,y,w,h,o.st||C.line,o.fill||C.panel2);const n=o.n||4,p=w*.13,lh=(h-p*2)/n;for(let i=0;i<n;i++){const q=cl(k*n-i);if(q>0)rr(x-w/2+p,y-h/2+p+i*lh+lh*.25,Math.max(6,(w-2*p)*[.95,.7,.88,.55,.8,.65][i%6]*q),Math.min(14,lh*.45),6,(o.c&&o.c[i%o.c.length])||C.line)}}
function lupa(x,y,s,c=C.gold){at(x,y,s/100,()=>{circ(0,0,42,'rgba(255,255,255,.08)',c,10);path([[31,31],[66,66]],1,c,15)})}
function estrella(x,y,r,c=C.gold){g.beginPath();for(let i=0;i<10;i++){const a=-1.5708+i*.6283,q=i%2?r*.45:r;g.lineTo(x+q*Math.cos(a),y+q*Math.sin(a))}g.closePath();g.fillStyle=c;g.fill()}
function flecha(a,b,k,c=C.mu,lw=5){const p=path([a,b],k,c,lw);if(k>.6){const an=Math.atan2(b[1]-a[1],b[0]-a[0]);at(p[0],p[1],1,()=>{g.beginPath();g.moveTo(8,0);g.lineTo(-13,-11);g.lineTo(-13,11);g.closePath();g.fillStyle=c;g.fill()},an)}}
/* arco con punta, de ángulo a0 a a1 */
function arco(x,y,r,a0,a1,k,c,lw=6){if(k<=0)return;const e=mix(a0,a1,k);g.beginPath();g.arc(x,y,r,a0,e);g.strokeStyle=c;g.lineWidth=lw;g.lineCap='round';g.stroke();if(k>.5)at(x+r*Math.cos(e),y+r*Math.sin(e),1,()=>{g.beginPath();g.moveTo(12,0);g.lineTo(-11,-12);g.lineTo(-11,12);g.closePath();g.fillStyle=c;g.fill()},e+1.5708)}
function globo(x,y,w,h,lado,st=C.line,fill=C.panel){rr(x-w/2,y-h/2,w,h,26,fill,st,3);g.beginPath();const s=lado;g.moveTo(x+s*(w/2-70),y+h/2-2);g.lineTo(x+s*(w/2-46),y+h/2+30);g.lineTo(x+s*(w/2-28),y+h/2-2);g.fillStyle=fill;g.fill();g.strokeStyle=st;g.lineWidth=3;g.stroke()}
function letraD(x,y,s,on=1){at(x,y,s/100,()=>{sombra(()=>rr(-50,-50,100,100,22,on?C.ac:C.panel2));if(!on)rr(-50,-50,100,100,22,null,C.line,3);tx('D',0,5,78,{...T1,a:'center',c:on?C.wh:C.line})})}
function cab(t,c,s,d){const k=P(t,c,.5);al(k,()=>{let x=80;if(d){letraD(112,92,66);x=166}tx(s,x-24*(1-k),93,54,T1)})}
function diploma(x,y,s,k){at(x,y,s,()=>{sombra(()=>rr(-240,-160,480,320,20,'#F4F7FF'));rr(-222,-142,444,284,12,null,C.ac,4);tx('Certificado',0,-88,46,{...T1,a:'center',c:C.bg0});tx('AI Fluency',0,-28,34,{...T2,a:'center',c:C.ac});rr(-120,14,240*cl(k),10,5,'#B9C6E8');rr(-80,40,160*cl(k),10,5,'#B9C6E8');const z=bk(cl(k*2-1));at(160,95,z,()=>{path([[-16,20],[-22,66],[0,52],[22,66],[16,20]],1,C.ac,12);circ(0,0,36,C.gold);check(0,0,34,1,C.bg0)})})}
/* portada: título por renglones a la izquierda, ilustración a la derecha */
function titulo(t,L,y0=210,sz=82){L.forEach(([s,a,c],i)=>{const k=P(t,a,.6);al(k,()=>tx(s,80,y0+i*sz*1.12+36*(1-k),sz,{...T1,c:c||C.wh}))});const u=P(t,L.at(-1)[1]+.5,.5);if(u>0)rr(82,y0+(L.length-1)*sz*1.12+62,170*u,10,5,C.ac)}
/* cierre con teléfono: items [[texto,cue]], q y e = momentos de quiz y ejercicio */
function cierre(ses,items,prox,q,e){return(t,o)=>{const en=P(t,-.4,.7),px=310;
 al(en,()=>{g.save();g.translate(0,50*(1-en));sombra(()=>rr(px-140,45,280,545,38,C.panel2));rr(px-140,45,280,545,38,null,C.wh,6);rr(px-40,62,80,14,7,C.line);
  tx('Sesión '+ses,px-112,118,30,T2);rr(px-112,145,224,12,6,C.line);const pr=mix(.35,1,(P(t,q+.3,.5)+P(t,e+.6,.5))/2);rr(px-112,145,224*pr,12,6,pr>=.99?C.ok:C.ac);
  tx('Quiz',px-112,200,28,{c:C.mu});const cor=ses%3;for(let i=0;i<3;i++){const s=i==cor&&t>q+.3;rr(px-112,224+i*58,224,46,12,s?'#1C5A56':C.panel,s?C.ok:C.line,2.5);rr(px-94,242+i*58,[110,130,90][i],10,5,s?C.ok:C.line);if(s)check(px+88,247+i*58,20,P(t,q+.3,.4))}
  tx('Ejercicio',px-112,425,28,{c:C.mu});const x2=t>e+.5;rr(px-112,448,224,100,12,C.panel,x2?C.ok:C.line,2.5);const z=P(t,e,.6);[150,110,130].forEach((w,i)=>rr(px-94,466+i*24,Math.max(10,w*cl(z*3-i)),10,5,C.mu));if(x2)check(px+86,515,24,P(t,e+.5,.4));g.restore()});
 const k=P(t,0,.6);al(k,()=>tx('Ahora',530,120+36*(1-k),84,T1));const k2=P(t,.7,.6);al(k2,()=>tx('te toca a ti',530,208+36*(1-k2),84,{...T1,c:C.ac2}));
 items.forEach(([s,c],i)=>pop(t,c,554,312+i*68,()=>{circ(0,0,22,null,C.ok,4);check(0,0,22,P(t,c+.3,.4));txf(s,44,1,42,620)}));
 if(prox){const z=P(t,Math.max(q,e)+.75,.5);al(z,()=>{g.font='500 34px RHT';const w=g.measureText(prox).width+60;rr(530,312+items.length*68-10,w*z,70,35,C.panel,C.ac2,3.5);al(cl(z*2-1),()=>tx(prox,560,312+items.length*68+26,34,{}))})}}}
const S=f=>(t,o,d)=>leave(o,()=>f(t,d));
