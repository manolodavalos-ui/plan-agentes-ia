/* Lunes, semana 1: Prepara tu entorno de trabajo */
function laptop(x,y,s,k,on,inner){at(x,y,s,()=>{const w=420,h=260;
 al(on,()=>rr(-w/2,-h/2,w,h,18,C.panel2));
 path([[-w/2,h/2],[-w/2,-h/2],[w/2,-h/2],[w/2,h/2]],k,C.wh,7);
 path([[-w/2-52,h/2+6],[w/2+52,h/2+6],[w/2+30,h/2+30],[-w/2-30,h/2+30],[-w/2-52,h/2+6]],cl(k*1.4-.4),C.wh,7);
 if(on>0)al(on,inner)})}
function s0(t,o){leave(o,()=>{
 const m=P(t,3.4,.9,eio),lx=mix(640,900,m),ly=mix(290,320,m),net=t-6.15;
 const N=[[725,105],[905,75],[1085,110],[1195,250]];
 N.forEach((n,i)=>{const k=P(net,i*.13,.55);path([[lx,ly-60],n],k,C.ac,4);at(n[0],n[1],bk(cl((net-i*.13-.3)/.5)),()=>{circ(0,0,30,C.panel,C.ac2,4);circ(-9,-3,4,C.wh);circ(9,-3,4,C.wh);path([[-10,8],[-5,13],[5,13],[10,8]],1,C.wh,4)})});
 laptop(lx,ly,mix(1.35,1,m),P(t,-.4,1.3,eio),P(t,.7,.4),()=>{
  al(1-m,()=>{const s=type('¡Hola!',(t-.8)/.5);const w=tx(s,-150,-30,64,T1);if(t<2)cur(-150+w,-30,60,t);al(P(t,1.8,.4),()=>tx('Sesión 1',-150,42,40,{c:C.mu}))});
  al(m,()=>{for(let i=0;i<4;i++){const k=P(t,4.4+i*.3,.4);circ(-160,-80+i*54,14,k>0?C.ok:null,C.ok,3);if(k>0)check(-160,-80+i*54,15,k,C.panel2);rr(-128,-88+i*54,Math.max(16,[230,180,260,200][i]*k),16,8,C.line)}})});
 [['Prepara tu',4.0],['entorno de',4.6],['trabajo',5.2]].forEach(([s,a],i)=>{const k=P(t,a,.6);al(k,()=>tx(s,80,205+i*92+40*(1-k),82,T1))});
 const u=P(t,5.7,.5);if(u>0)rr(82,452,170*u,10,5,C.ac)})}
const CX=i=>81+i*286+130;
function icon(i,x,y,s){if(i==0)tx('>>>',x,y,s*.62,{...MO,w:700,a:'center',c:C.ok});
 if(i==1)tx('</>',x,y,s*.62,{...MO,w:700,a:'center',c:'#7DB7FF'});if(i==2)key(x,y,s*1.15);
 if(i==3)at(x,y,s/100,()=>{g.fillStyle=C.ac2;g.beginPath();g.moveTo(0,-38);g.lineTo(62,-10);g.lineTo(0,18);g.lineTo(-62,-10);g.fill();path([[-34,6],[-34,30],[0,42],[34,30],[34,6]],1,C.ac2,9);path([[56,-8],[56,28]],1,C.ac2,6)})}
function s1(t,o,dur){const cue=[2.35,3.2,4.7,8.3],nm=[['Python'],['Visual','Studio Code'],['Clave','de API'],['Anthropic','Academy']];
 const n=cue.filter(c=>t>c+.25).length;
 leave(o,()=>{const k=P(t,-.1,.6);al(k,()=>{tx('Hoy dejas listas 4 cosas',81,92,48,T1);tx(n+'/4',1199,92,48,{...T1,a:'right',c:n==4?C.ok:C.mu})})});
 cue.forEach((c,i)=>{const e=P(t,-.1+i*.1,.6),k=cl((t-c)/.55),x=CX(i);
  al(e*(1-o),()=>{g.setLineDash([10,12]);rr(x-130,150,260,400,24,null,C.line,3);g.setLineDash([])});
  if(k>0)al(1-o,()=>at(x,350,mix(.7,1,bk(k)),()=>{g.save();g.shadowColor='rgba(0,0,0,.3)';g.shadowBlur=26;rr(-130,-200,260,400,24,C.panel);g.restore();rr(-130,-200,260,400,24,null,C.line,2.5);
   if(!(i==2))icon(i,0,-95,100);nm[i].forEach((s,j)=>tx(s,0,(nm[i].length==1?28:i==2?0:10)+j*40,34,{...T2,a:'center'}));
   if(i==2){const b=cl((t-6.3)/.5);if(b>0)at(0,92,bk(b),()=>pill(0,0,'con límite',26,{fill:'#4A3A12',st:C.gold,c:C.gold}))}
   badge(0,i==2?156:140,26,(t-c-.35)/.6,true)}));
  if(i==2&&k>0&&t<dur+TAIL)key(x,255,115*mix(.7,1,bk(k)))})}
function pwin(x,y,k){if(k<=0)return;at(x,y,bk(cl(k)),()=>{rr(-85,-55,170,110,14,C.panel2,C.line,3);rr(-85,-55,170,26,[14,14,0,0],'rgba(255,255,255,.1)');rr(-62,-10,90,10,5,C.line);rr(-62,12,120,10,5,C.line);rr(-62,34,60,10,5,C.line)})}
function s2(t,o){leave(o,()=>{
 const m=P(t,-.45,.9,eio),b=P(t,5.45,.55,eio),c=P(t,9.3,.55,eio);
 /* A: la clave identifica a tus programas */
 al(1-b,()=>{const pr=[[190,140],[190,300],[190,460]];
  pr.forEach((p,i)=>{const L=[[p[0]+95,p[1]],[540,290]];path(L,P(t,3.5+i*.1,.5),C.line,4);packet(L,cl((t-4.1-i*.08)/.5));pwin(p[0],p[1],(t-3.05-i*.12)/.5)});
  const R=[[740,290],[985,290]];path(R,P(t,3.9,.5),C.line,4);packet(R,cl((t-4.6)/.45));
  const q=cl((t-3.5)/.5);if(q>0)at(1080,290,bk(q),()=>{circ(0,0,92,C.panel,t>4.95?C.ok:C.line,5);tx('Claude',0,0,42,{...T2,a:'center'})});badge(1145,225,28,(t-5.0)/.5,true);
  const pw=cl((t-1.85)/.4);if(pw>0)at(640,420,bk(pw),()=>{rr(-170,-38,340,76,38,C.panel2,C.gold,3);for(let i=0;i<8;i++){const z=bk(cl((t-2.05-i*.08)/.25));circ(-112+i*32,0,9*z,C.gold)}})});
 /* B: consola */
 const up=P(t,5.5,.6);al(up*(1-c),()=>{g.save();g.translate(0,60*(1-up)-40*c);win(250,70,780,490,'Consola de Claude',C.panel2);
  tx('Claves de API',300,172,42,T2);const pr=t>6.55&&t<6.8;at(885,172,pr?.94:1,()=>{rr(-105,-32,210,64,14,C.ac);tx('Crear clave',0,1,28,{...T2,a:'center'})});
  const rk=P(t,6.8,.4);al(rk,()=>{rr(300,250,680,110,18,C.panel,C.line,2.5);key(365,305,72);const hid=P(t,8.6,.5);al(1-hid,()=>tx('sk-ant-x7Kd92mQvL4',430,306,34,{...MO,c:C.wh}));al(hid,()=>tx('sk-ant-••••••••••••',430,306,34,{...MO,c:C.mu}))});
  const w=cl((t-7.9)/.45);if(w>0)at(640,450,bk(w),()=>pill(0,0,'Solo se muestra una vez',36,{fill:'#4A3A12',st:C.gold,c:C.gold}));
  const cx=mix(1010,905,P(t,5.9,.6,eio)),cy=mix(480,190,P(t,5.9,.6,eio));al(1-P(t,7.1,.3),()=>{g.fillStyle=C.wh;g.strokeStyle=C.bg0;g.lineWidth=2;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx,cy+34);g.lineTo(cx+9,cy+26);g.lineTo(cx+22,cy+26);g.closePath();g.fill();g.stroke()});g.restore()});
 /* C: dónde sí y dónde no */
 const X=[240,640,1040],lb=['Lugar seguro','En tu código','En GitHub'],cu=[9.7,11.6,13.0],ver=[10.55,12.45,13.75];
 if(c>0)X.forEach((x,i)=>{const e=P(t,9.35+i*.1,.5),on=t>cu[i];al(e*(on?1:.45),()=>{const st=t>ver[i]?(i?C.bad:C.ok):C.line;rr(x-165,120,330,420,26,C.panel,st,4);tx(lb[i],x,482,36,{...T2,a:'center'});
   if(i==0){rr(x-85,180,170,190,20,C.panel2,C.wh,6);circ(x,275,46,null,C.wh,6);const a=P(t,10.4,.6,eio)*3;for(let q=0;q<3;q++)path([[x,275],[x+46*Math.cos(a+q*2.09),275+46*Math.sin(a+q*2.09)]],1,C.wh,6)}
   if(i==1){rr(x-90,180,180,190,16,C.panel2,C.wh,6);[[70],[110],[50],[95]].forEach((w,q)=>rr(x-62,214+q*36,w[0],12,6,C.line))}
   if(i==2){path([[x-45,345],[x-45,205]],1,C.wh,8);path([[x-45,300],[x+45,265],[x+45,215]],1,C.wh,8);circ(x-45,200,18,C.panel2,C.wh,7);circ(x-45,352,18,C.panel2,C.wh,7);circ(x+45,208,18,C.panel2,C.wh,7)}});
   if(i&&t>cu[i]){const k=(t-cu[i])/.85,y=k<.5?mix(60,200,eo(cl(k*2))):mix(200,70,eo(cl(k*2-1)));al(k<1?1:0,()=>key(x,y,90))}
   badge(x+150,132,34,(t-ver[i])/.5,!i)});
 /* llave protagonista */
 if(t<9.5){const kk=P(t,-.45,1,eio);al(1-b,()=>key(mix(CX(2),640,kk),mix(255,290,kk),mix(115,210,kk),C.gold,0))}
 if(c>0){const k=P(t,9.75,.75,eio);al(P(t,9.4,.3)*(1-P(t,10.35,.25)),()=>key(mix(640,240,k),mix(60,275,k)-60*Math.sin(k*3.14),mix(110,70,k)))}
})}
function s3(t,o){leave(o,()=>{
 const a=P(t,2.35,.4,eio),b=P(t,6.1,.4,eio),d=P(t,14.25,.4,eio);
 al(1-a,()=>{const e=P(t,-.35,.6);al(e,()=>{tx('Gasto del mes',160,190,40,{c:C.mu});rr(160,240,960,110,55,C.panel2,C.line,3);const f=mix(.05,.7,P(t,.1,1.35,eio));g.save();g.beginPath();g.roundRect(166,246,948,98,49);g.clip();g.fillStyle=C.ac;g.fillRect(166,246,948*f,98);g.restore();
   const x=166+948*.7,sh=t>1.4&&t<1.8?Math.sin(t*70)*5*(1.8-t)/.4:0,k=bk(cl((t-.45)/.5));if(k>0){path([[x+sh,225],[x+sh,mix(225,395,cl(k))]],1,C.gold,8);at(x+sh,440,k,()=>pill(0,0,'Tu límite',38,{fill:'#4A3A12',st:C.gold,c:C.gold}))}})});
 al(a*(1-b),()=>{const w=['¿Qué','es','un','agente','de','IA','?'],s=P(t,3.5,.6,eio),co=['#7DB7FF',C.ok,C.gold,C.ac2,'#7DB7FF',C.ok,C.gold];g.font='500 58px RHT';const ws=w.map(q=>g.measureText(q).width),sp=[15,15,15,15,15,0,0],pad=mix(0,18,s),gap=mix(0,14,s);
   const tw=ws.reduce((p,q)=>p+q,0)+sp.reduce((p,q)=>p+q,0)*(1-s)+pad*2*7+gap*6;let x=640-tw/2;w.forEach((q,i)=>{al(s,()=>rr(x,228,ws[i]+pad*2,96,16,co[i]+'33',co[i],3));tx(q,x+pad,277,58,{});x+=ws[i]+pad*2+gap+sp[i]*(1-s)});
   al(1-s,()=>tx('Tu mensaje',640,170,36,{a:'center',c:C.mu}));al(P(t,4.4,.4),()=>{tx('7 tokens',640,410,64,{...T1,a:'center'});tx('ejemplo ilustrativo',640,468,30,{a:'center',c:C.mu})})});
 al(b*(1-d),()=>{const k=P(t,6.15,.5);al(k,()=>{tx('Claude Sonnet 5.6',110,110,56,T1);tx('precio por millón de tokens',110,168,34,{c:C.mu})});
   [['Entrada',9.55,160,'USD 2',2,'#7DB7FF'],['Salida',12.4,800,'USD 10',10,C.ac]].forEach(([n,c,w,l,v,co],i)=>{const y=285+i*150,z=P(t,6.3+i*.12,.5);al(z,()=>{tx(n,110,y,40,T2);rr(290,y-45,800,90,20,C.panel2,C.line,2.5)});
    const f=P(t,c,.9);if(f>0){rr(290,y-45,Math.max(w*f,40),90,20,co);const n2='USD '+Math.round(v*f);i?tx(n2,1060,y,52,{...T1,a:'right'}):tx(n2,475,y,52,T1)}})});
 al(d,()=>{const k=cl((t-14.3)/.5),co=bk(k);if(co>0)at(370,300,co,()=>{circ(0,0,150,'#6B541B');g.fillStyle=C.gold;g.beginPath();g.moveTo(0,0);g.arc(0,0,150,-1.57,-1.57+6.283*mix(1,.62,P(t,16.4,.9,eio)));g.fill();circ(0,0,112,C.bg0);tx('1¢',0,4,104,{...T1,a:'center',c:C.gold})});
   al(P(t,14.4,.4),()=>tx('Un ejercicio típico',600,220,44,{c:C.mu}));al(P(t,16.35,.5),()=>{tx('menos de',600,300,64,T1);tx('un centavo',600,376,64,{...T1,c:C.gold})})})})}
function s4(t,o){leave(o,()=>{
 const m=P(t,5.75,.75,eio),dx=mix(330,0,m),e=P(t,-.4,.6);
 g.save();g.translate(dx,30*(1-e));al(e,()=>{win(60,60,560,230,'PowerShell');const x=code(90,150,[['> ',C.mu],['setx ',C.ok],['ANTHROPIC_API_KEY',C.gold]],30,(t-.6)/1.7,t,t<2.3);if(t>=2.3)code(126,210,[['"tu-clave"',C.wh]],30,(t-2.3)/.6,t,t<6)});
 const bx=cl((t-3.2)/.5);al(e*(1-cl(bx*2)),()=>{g.setLineDash([10,12]);rr(60,360,560,190,24,null,C.line,3);g.setLineDash([])});if(bx>0)at(340,455,bk(bx),()=>{rr(-280,-95,560,190,24,C.panel,t>4?C.gold:C.line,4);tx('Variable de entorno',0,-50,38,{...T2,a:'center'});tx('ANTHROPIC_API_KEY',40,30,32,{...MO,a:'center',c:C.gold})});
 const kf=P(t,3.4,.7,eio);if(t>3.4)key(mix(230,130,kf),mix(215,485,kf),72);g.restore();
 al(P(t,6.0,.6),()=>{g.save();g.translate(80*(1-P(t,6.0,.6)),0);win(680,60,540,490,'prueba.py');code(712,155,[['import ','#7DB7FF'],['anthropic']],26,(t-6.5)/.5,t,t<7);
  const hl=P(t,8.95,.4);al(hl,()=>rr(700,228,500,56,10,'rgba(255,200,87,.16)',C.gold,2.5));code(712,257,[['client = anthropic.'],['Anthropic',C.ok],['()']],26,(t-7)/.8,t,t<9.8);
  const ok=cl((t-9.0)/.5);if(ok>0)at(950,335,bk(ok),()=>pill(0,0,'La lee sola',34,{fill:'#123F45',st:C.ok,c:C.ok}));
  const n=P(t,10.3,.4);al(n,()=>{code(712,440,[['api_key="sk-ant-…"',C.mu]],26,1,t);path([[704,440],[1030,440]],P(t,10.9,.4,eio),C.bad,6);badge(1130,440,30,(t-11.2)/.5,false)});g.restore()});
 const L=[[620,455],[650,455],[650,257],[700,257]];if(t>8.1){path(L,P(t,8.15,.6,eio),C.gold,5);packet(L,cl((t-8.2)/.75),C.gold,12)}
})}
function node(x,y,w,h,on,k,f){al(k,()=>{rr(x-w/2,y-h/2,w,h,22,on?C.panel:C.panel2,on?C.ac2:C.line,on?5:3);al(on?1:.5,f)})}
function s5(t,o){leave(o,()=>{const e=i=>P(t,-.35+i*.1,.5),on=[2.2,4.6,7.0,9.7,11.4].map(c=>t>c);
 const A=[[270,200],[395,200]],B=[[500,275],[500,375]],B2=[[500,375],[500,275]],D=[[605,200],[905,200]],E=[[1040,335],[1040,395]];
 [A,B,D,E].forEach((l,i)=>path(l,e(i),C.line,5));
 packet(A,cl((t-3.9)/.7));packet(B,cl((t-6.1)/.6));packet(B2,cl((t-7.4)/.6),C.gold,13);packet(D,cl((t-8.6)/1),C.gold,13);packet(E,cl((t-10.6)/.6),C.ok,13);
 [[A,4.5],[B,6.6],[D,9.5]].forEach(([l,c])=>path(l,P(t,c-.6,.6),C.ac2,5));path(E,P(t,10.7,.6),C.ok,5);
 node(160,200,220,170,on[0],e(0),()=>{tx('</>',160,175,54,{...MO,a:'center',c:'#7DB7FF'});tx('Tu script',160,245,32,{...T2,a:'center'})});
 node(500,200,210,150,on[1],e(1),()=>{tx('SDK',500,180,48,{...T1,a:'center'});tx('de Python',500,232,30,{a:'center',c:C.mu})});
 node(500,460,330,150,on[2],e(2),()=>{key(500,425,90);tx('Variable de entorno',500,497,30,{...T2,a:'center'})});
 al(e(3),()=>{const pu=on[3]&&t<10.8?1+.035*Math.sin((t-9.7)*9):1;at(1040,200,pu,()=>{circ(0,0,132,on[3]?C.panel:C.panel2,on[3]?C.ac2:C.line,on[3]?6:3);al(on[3]?1:.5,()=>{tx('API',0,-24,36,{a:'center',c:C.mu});tx('Claude',0,24,50,{...T1,a:'center'})})})});
 al(e(4)*(on[4]?1:.5),()=>{win(800,400,420,170,'Tu terminal');if(t>11.4){const s=type('¡Hola! Bienvenido',(t-11.45)/.9);const w=tx('> ',826,512,32,{...MO,c:C.mu});const w2=tx(s,826+w,512,32,{...MO,c:C.ok});cur(826+w+w2,512,32,t)}})})}
function s6(t,o){const e=P(t,-.4,.7),px=330;
 al(e,()=>{g.save();g.translate(0,50*(1-e));g.save();g.shadowColor='rgba(0,0,0,.4)';g.shadowBlur=36;rr(px-140,45,280,545,38,C.panel2);g.restore();rr(px-140,45,280,545,38,null,C.wh,6);rr(px-40,62,80,14,7,C.line);
  tx('Sesión 1',px-112,118,30,T2);rr(px-112,145,224,12,6,C.line);const pr=mix(.35,1,(P(t,2.8,.5)+P(t,4.0,.5))/2);rr(px-112,145,224*pr,12,6,pr>=.99?C.ok:C.ac);
  tx('Quiz',px-112,200,28,{c:C.mu});for(let i=0;i<3;i++){const s=i==1&&t>2.75;rr(px-112,224+i*58,224,46,12,s?'#1C5A56':C.panel,s?C.ok:C.line,2.5);rr(px-94,242+i*58,[110,130,90][i],10,5,s?C.ok:C.line);if(s)check(px+88,247+i*58,20,P(t,2.75,.4))}
  tx('Ejercicio',px-112,425,28,{c:C.mu});const x2=t>3.9;rr(px-112,448,224,100,12,C.panel,x2?C.ok:C.line,2.5);const q=P(t,3.3,.6);[150,110,130].forEach((w,i)=>rr(px-94,466+i*24,Math.max(10,w*cl(q*3-i)),10,5,C.mu));if(x2)check(px+86,515,24,P(t,3.9,.4));g.restore()});
 const z=P(t,5.25,.4,eio);
 al(1-z,()=>{const k=P(t,0,.6);al(k,()=>{tx('Ahora',560,190+40*(1-k),92,T1)});const k2=P(t,.55,.6);al(k2,()=>tx('te toca a ti',560,286+40*(1-k2),92,{...T1,c:C.ac2}));
  [['Haz el quiz',2.3],['Haz el ejercicio práctico',3.15]].forEach(([s,c],i)=>{const k=P(t,c,.5);al(k,()=>{circ(584,400+i*76,22,null,C.ok,4);check(584,400+i*76,22,P(t,c+.3,.4));tx(s,626,401+i*76,42,{})})})});
 al(z,()=>{tx('¡Nos vemos!',560,230,92,T1);const k=P(t,6.1,.5);al(k,()=>{tx('Siguiente sesión',560,330,38,{c:C.mu});rr(560,372,500*k,100,20,C.panel,C.ac2,4);al(P(t,6.3,.4),()=>tx('Martes: AI Fluency',590,423,46,T2))})})}
const fix=(w,i)=>i!=3?w:w.flatMap((q,j)=>q[0]=='cinco'?[['5.6',q[1],w[j+2][2]]]:(q[0]=='punto'||q[0]=='seis')?[]:[q]);
setup(WORDS,[s0,s1,s2,s3,s4,s5,s6],fix);
