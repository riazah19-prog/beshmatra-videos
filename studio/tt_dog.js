const W=1080,H=1920,DUR=77.4,FONT="'Baloo Da 2'",AR="Amiri";
const NV='#2b1540',YL='#ffd84a',BR='#7a4524',SA='#f2b45c',WT='#3fb4ea',GR='#2fae6b';
const CAPS=[[0,'একটা তৃষ্ণার্ত কুকুরকে\nপানি খাইয়ে,'],[2.65,'একজন মানুষ পেয়েছিলেন\nআল্লাহর ক্ষমা!'],[5.45,'ঘটনাটা আমাদের\nবলেছেন,'],[7.25,'রাসূলুল্লাহ (সা.)'],[9.75,'এক ব্যক্তি পথ দিয়ে\nহেঁটে যাচ্ছিলেন।'],[12.4,'পথে তাঁর ভীষণ\nতৃষ্ণা পেল।'],[14.5,'তিনি একটা\nকূপ পেলেন।'],[16.15,'কূপে নেমে,\nপানি পান করলেন।'],[18.85,'উঠে এসে দেখলেন,'],[20.1,'একটা কুকুর\nহাঁপাচ্ছে!'],[21.9,'তৃষ্ণায় সে,\nভেজা মাটি চাটছে।'],[24.95,'লোকটি ভাবলেন,'],[26.35,'আমার যেমন\nতৃষ্ণা পেয়েছিল,'],[28.4,'কুকুরটারও ঠিক\nতেমনই পেয়েছে।'],[30.25,'তিনি আবার\nকূপে নামলেন।'],[32.05,'নিজের চামড়ার মোজায়\nপানি ভরলেন।'],[34.35,'সেটা মুখে\nকামড়ে ধরে,'],[35.95,'উপরে উঠে এলেন।'],[37.25,'আর কুকুরটাকে\nপানি পান করালেন।'],[39.4,'আল্লাহ তাঁর এই কাজ\nকবুল করলেন,'],[41.55,'আর তাঁকে ক্ষমা\nকরে দিলেন।'],[43.35,'সাহাবিরা\nজিজ্ঞেস করলেন,'],[45.05,'পশুপাখির উপকার করলেও\nকি আমাদের সওয়াব আছে?'],[47.9,'নবীজি (সা.) বললেন,'],[49.2,'প্রতিটি জীবিত প্রাণীর\nউপকারেই সওয়াব আছে।'],[51.85,'হাদিসটি আছে,\nসহীহ বুখারীতে।'],[54.4,'আমাদের চারপাশেও,'],[55.95,'এমন কত প্রাণী আছে।'],[57.4,'বাসার সামনে,'],[58.65,'একটা পাত্রে\nএকটু পানি রাখুন।'],[60.75,'ছাদের পাখিদের জন্য।'],[62.55,'রাস্তার\nবিড়ালটার জন্য।'],[64.5,'কোনো প্রাণীকে,'],[65.85,'অকারণে কষ্ট\nদেবেন না।'],[67.9,'ছোট একটা দয়াকেও,'],[69.45,'তুচ্ছ ভাববেন না।'],[71.35,'আপনি আজ,'],[72.4,'কোন প্রাণীর\nউপকার করবেন?'],[74.45,'কমেন্টে লিখুন।']];
const q=R(733),st=[...Array(140)].map(()=>[q()*W,q()*H,1+q()*3,q()*9]),peb=[...Array(60)].map(()=>[q()*W,q(),4+q()*10,q()]),win2=[...Array(60)].map(()=>q());
function sc(t,a,b,f){if(t>=a&&t<b){g.save();const k=1+.035*(1-E(t,a,.5));if(a>0){g.translate(540,960);g.scale(k,k);g.translate(-540,-960)}f(t-a);g.restore();const w=a>0?1-cl((t-a)/.18):0;if(w>0)A(w*.5,()=>bg('#fff6e0'))}}
const dn=(b,a,p,w)=>x=>b-a*Math.sin(x/w+p)-a*.4*Math.sin(x/(w*.45)+p*2);
function dune(f,c,dx=0){g.beginPath();g.moveTo(-60,H+60);for(let x=-60;x<=W+60;x+=12)g.lineTo(x,f(x+dx));g.lineTo(W+60,H+60);g.fillStyle=c;g.fill()}
function desert(t,o={}){g.fillStyle=lin(o.a||'#ff8f3f',o.b||'#ffd98a',0,1200);g.fillRect(-60,-60,W+120,H+120);const sx=o.sx||800,sy=o.sy||300;glow(sx,sy,520,'#fff3b8',.9);A(.3,()=>{g.save();g.translate(sx,sy);g.rotate(t*.05);for(let i=0;i<14;i++){g.rotate(T2/14);g.beginPath();g.moveTo(0,0);g.lineTo(-50,-900);g.lineTo(50,-900);g.closePath();g.fillStyle='#fff3b833';g.fill()}g.restore()});circ(sx,sy,100+4*Math.sin(t*3),'#fffbe0');
 dune(dn(980,60,1.2,230),'#e8924a',t*5);dune(dn(1090,50,3.1,190),'#eca558',t*9);dune(dn(1210,34,.4,260),SA,t*0);for(const p of peb)A(.5,()=>circ(p[0],1290+p[1]*620,p[2],p[3]>.5?'#d9953f':'#ffd28a'))}
// dog facing right. o.h: 0 head up, 1 head to ground
function dog(x,y,s,t,o={}){const h=o.h||0,C=o.c||'#a8663a',D='#7d4726',LT='#f0cfa0';g.save();g.translate(x,y);g.scale(s*(o.flip?-1:1),s);
 A(.25,()=>{g.beginPath();g.ellipse(10,6,230,24,0,0,T2);g.fillStyle='#4a2410';g.fill()});
 const br=Math.sin(t*(o.pant?14:3))*(o.pant?5:2);
 // tail
 const w=Math.sin(t*(o.wag?14:2.2))*(o.wag?.45:.1);g.save();g.translate(-168,-190);g.rotate(-.5+w-(o.wag?.4:0)+(o.sad?-.9:0));g.beginPath();g.moveTo(10,16);g.quadraticCurveTo(-90,10,-118,-74);g.quadraticCurveTo(-60,-34,12,-22);g.fillStyle=C;g.fill();g.restore();
 for(const p of[[-120,D],[92,D]])rr(p[0],-120,38,122,18,p[1]);
 g.beginPath();g.moveTo(-178,-176);g.bezierCurveTo(-170,-262+br,60,-262-br,150,-236);g.bezierCurveTo(186,-180,160,-104,110,-98);g.quadraticCurveTo(0,-84-br,-90,-104);g.bezierCurveTo(-160,-92,-186,-130,-178,-176);g.fillStyle=C;g.fill();
 g.beginPath();g.ellipse(-30,-208,64,34,.05,0,T2);g.fillStyle=D;g.fill();
 rr(-162,-140,42,142,20,C);rr(116,-150,42,152,20,C);rr(-164,-14,54,18,9,LT);rr(114,-14,54,18,9,LT);
 // neck+head
 const hx=L(214,262,h),hy=L(-318+br,-78+Math.sin(t*7)*4*(o.lick?1:0),h),r=L(0,.55,h);
 g.beginPath();g.moveTo(84,-240);g.quadraticCurveTo(130,L(-330,-240,h),hx-40,hy-34);g.lineTo(hx-8,hy+52);g.quadraticCurveTo(L(170,200,h),-160,140,-128);g.closePath();g.fillStyle=C;g.fill();
 g.save();g.translate(hx,hy);g.rotate(r+(o.pant?Math.sin(t*7)*.03:0));
 const tg=o.pant||o.lick;if(tg){const ln=o.lick?38+16*Math.sin(t*12):46+10*Math.sin(t*14);g.beginPath();g.roundRect(58,26,26,ln+16,13);g.fillStyle='#ff6f8f';g.fill()}
 circ(0,0,74,C);g.beginPath();g.moveTo(26,-40);g.quadraticCurveTo(120,-24,132,10);g.quadraticCurveTo(128,44,30,52);g.closePath();g.fillStyle=LT;g.fill();g.beginPath();g.ellipse(126,-4,20,16,0,0,T2);g.fillStyle='#2a1622';g.fill();
 line([[112,28],[70,32],[44,24]],'#7d4726',6);
 if(o.happy){g.beginPath();g.arc(30,-14,14,P*1.1,P*1.9);g.strokeStyle='#2a1622';g.lineWidth=8;g.stroke()}else{circ(30,-16,14,'#2a1622');circ(35,-21,5,'#fff');if(o.sad)line([[12,-46],[42,-38]],'#5b3018',7)}
 g.beginPath();g.moveTo(-34,-60);g.quadraticCurveTo(-104,-46,-84,52);g.quadraticCurveTo(-40,46,-10,-34);g.closePath();g.fillStyle=D;g.fill();g.restore();g.restore()}
function sock(x,y,s,fill,r=0,t=0){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);const p=new Path2D('M-70,-170 L70,-170 L70,20 Q80,60 150,78 Q200,96 190,140 Q186,164 150,166 L-40,166 Q-76,162 -74,120 Z');g.fillStyle='#8a4b22';g.fill(p);g.save();g.clip(p);g.fillStyle='#6b3616';g.fillRect(-90,128,300,50);if(fill>0){}g.restore();
 g.fillStyle='#a9642f';g.fillRect(-70,-128,140,18);g.setLineDash([12,10]);g.strokeStyle='#f0c48a';g.lineWidth=5;g.beginPath();g.moveTo(-52,-100);g.lineTo(-54,100);g.stroke();g.setLineDash([]);
 g.beginPath();g.ellipse(0,-170,70,22,0,0,T2);g.fillStyle='#4a240e';g.fill();if(fill>0){g.beginPath();g.ellipse(0,-168,60*fill,17*fill,0,0,T2);g.fillStyle=WT;g.fill();g.beginPath();g.ellipse(-14+Math.sin(t*4)*6,-171,20*fill,5*fill,0,0,T2);g.fillStyle='#d8f4ff';g.fill()}g.restore()}
function well(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);A(.25,()=>{g.beginPath();g.ellipse(0,6,280,34,0,0,T2);g.fillStyle='#4a2410';g.fill()});
 rr(-196,-430,28,300,8,'#6b3d22');rr(168,-430,28,300,8,'#6b3d22');rr(-230,-450,460,34,12,'#8a5230');line([[0,-418],[0,-170]],'#e9d3a0',9);rr(-40,-430,80,40,12,'#5a3018');
 rr(-220,-170,440,180,26,'#b9a08c');for(let r=0;r<3;r++)for(let i=0;i<6;i++){const xx=-214+i*74+(r%2)*-30;if(xx>-222&&xx<170)rr(xx,-162+r*56,64,46,12,(i+r)%2?'#a08873':'#cdb7a3')}
 g.beginPath();g.ellipse(0,-170,224,44,0,0,T2);g.fillStyle='#d8c6b4';g.fill();g.beginPath();g.ellipse(0,-170,180,30,0,0,T2);g.fillStyle='#2a1e38';g.fill();g.restore()}
function wellIn(t,water){bg('#5a4060');for(let r=0;r<17;r++)for(let i=-1;i<7;i++){const x=i*190+(r%2)*95,y=r*96,edge=Math.abs(x+95-540)/540;rr(x+5,y+5,180,86,18,mix(mix('#a9826e','#8a6a72',(r*7+i*5)%3/2),'#4a3558',cl(r/18*.55+edge*.35)))}
 const q1=g.createLinearGradient(0,0,0,1100);q1.addColorStop(0,'#ffe7a8cc');q1.addColorStop(1,'#ffe7a800');g.fillStyle=q1;g.beginPath();g.moveTo(330,0);g.lineTo(750,0);g.lineTo(960,1200);g.lineTo(120,1200);g.closePath();g.fill();
 g.fillStyle=lin('#4cc3ee','#1f6fb0',water,H);g.beginPath();g.moveTo(-60,H+60);for(let x=-60;x<=W+60;x+=20)g.lineTo(x,water+Math.sin(x*.012+t*2.4)*12);g.lineTo(W+60,H+60);g.fill();for(let i=0;i<9;i++){const y=water+50+i*62,x=(i*257+Math.sin(t+i)*60)%W;line([[x,y],[x+150,y]],'#bff0ff88',8)}}
function drop(x,y,s,c=WT){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(0,-60);g.bezierCurveTo(50,8,42,54,0,54);g.bezierCurveTo(-42,54,-50,8,0,-60);g.fillStyle=c;g.fill();A(.7,()=>{g.beginPath();g.ellipse(-14,20,7,15,.3,0,T2);g.fillStyle='#fff';g.fill()});g.restore()}
function star8(x,y,r,c,w=6){g.save();g.translate(x,y);g.strokeStyle=c;g.lineWidth=w;for(const a of[0,P/4]){g.save();g.rotate(a);g.strokeRect(-r*.7,-r*.7,r*1.4,r*1.4);g.restore()}g.restore()}
function pattern(t,c1,c2,l){bg(lin(c1,c2));A(.22,()=>{for(let y=0;y<11;y++)for(let x=0;x<7;x++)star8(x*190-30+(y%2)*95,y*190,64,l,5)})}
function bird(x,y,s,c,t,f){g.save();g.translate(x,y);g.scale(s*(f?-1:1),s);const pk=Math.max(0,Math.sin(t*3+x))*.5;line([[-8,30],[-8,56]],'#d9772a',6);line([[14,30],[14,56]],'#d9772a',6);g.rotate(pk);g.beginPath();g.ellipse(0,0,56,38,-.2,0,T2);g.fillStyle=c;g.fill();g.beginPath();g.moveTo(-40,0);g.lineTo(-104,-14);g.lineTo(-44,24);g.fill();circ(44,-36,27,c);circ(52,-42,5,'#22182e');g.beginPath();g.moveTo(68,-42);g.lineTo(96,-32);g.lineTo(66,-24);g.fillStyle='#ff9d2e';g.fill();g.beginPath();g.ellipse(-12,2,32,18,-.3,0,T2);g.fillStyle='#ffffff55';g.fill();g.restore()}
function cat(x,y,s,t,f){g.save();g.translate(x,y);g.scale(s*(f?-1:1),s);const C='#ff9b45',D='#d9702a';g.save();g.translate(-90,-30);g.rotate(Math.sin(t*2)*.12);g.beginPath();g.moveTo(10,20);g.bezierCurveTo(-110,20,-120,-110,-60,-150);g.strokeStyle=C;g.lineWidth=34;g.lineCap='round';g.stroke();g.restore();
 g.beginPath();g.moveTo(-110,0);g.bezierCurveTo(-130,-150,-30,-210,40,-190);g.bezierCurveTo(110,-150,100,-60,96,0);g.closePath();g.fillStyle=C;g.fill();for(let i=0;i<3;i++)line([[-88+i*40,-110-i*22],[-66+i*40,-62-i*22]],D,13);rr(52,-22,58,24,12,'#fff0dc');
 for(const k of[-1,1]){g.beginPath();g.moveTo(60+k*18,-282);g.lineTo(60+k*76,-330);g.lineTo(60+k*74,-240);g.fillStyle=C;g.fill()}circ(60,-234,78,C);g.beginPath();g.ellipse(60,-206,40,28,0,0,T2);g.fillStyle='#fff0dc';g.fill();const bl=(t%3)<.12?.1:1;for(const k of[-1,1]){g.beginPath();g.ellipse(60+k*32,-244,12,15*bl,0,0,T2);g.fillStyle='#22182e';g.fill();line([[60+k*40,-206],[60+k*96,-214]],'#fff',4)}circ(60,-220,8,'#ff6f8f');g.restore()}
function bowl(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(-150,-50);g.lineTo(150,-50);g.quadraticCurveTo(130,40,80,44);g.lineTo(-80,44);g.quadraticCurveTo(-130,40,-150,-50);g.fillStyle='#c8553a';g.fill();g.beginPath();g.ellipse(0,-50,150,34,0,0,T2);g.fillStyle='#e07a55';g.fill();g.beginPath();g.ellipse(0,-48,128,25,0,0,T2);g.fillStyle=WT;g.fill();const r=(t*40)%60;A(1-r/60,()=>{g.beginPath();g.ellipse(0,-48,20+r,5+r*.25,0,0,T2);g.strokeStyle='#e0f8ff';g.lineWidth=5;g.stroke()});g.restore()}
function roof(t){g.fillStyle=lin('#7ec8f2','#ffe9c0',0,1300);g.fillRect(-60,-60,W+120,H+120);glow(230,280,420,'#fff6c8',.9);circ(230,280,84,'#fffbe0');for(let i=0;i<9;i++){const h=260+win2[i]*330,x=i*135-60;rr(x,1180-h,128,h+80,8,['#9db7d6','#c7a9c4','#e8b8a0','#a8c9b8'][i%4]);for(let a=0;a<Math.floor(h/80);a++)for(let b=0;b<2;b++)rr(x+22+b*50,1210-h+a*76,30,40,5,win2[(i*7+a*3+b)%60]>.4?'#fff1b8':'#6f86a8')}
 g.fillStyle='#d98f66';g.fillRect(-60,1150,W+120,900);g.fillStyle='#e9a67c';g.fillRect(-60,1128,W+120,60);for(let i=0;i<8;i++)line([[i*180-200,H+20],[320+i*62,1190]],'#c47c55',6);for(let i=0;i<4;i++)line([[-20,1270+i*i*46+i*50],[W+20,1270+i*i*46+i*50]],'#c47c55',6)}
function tag(s,x,y,w,h,c,tc,fs,k=1){g.save();g.translate(x,y);g.scale(k,k);rr(-w/2,-h/2,w,h,h/2,c);tx(s,0,4,fs,{c:tc});g.restore()}
function draw(t){
 sc(t,-1,5.45,()=>{desert(t);dog(470,1230,1.45,t,{pant:1,sad:1});
  const k=E(t,2.6,.6);for(let i=0;i<5;i++){const u=(t*.5+i/5)%1;A(.9*Math.sin(P*u),()=>drop(250+i*150,L(420,760,u),.55))}
  if(t<2.6)tag('এক ফোঁটা পানি',540,250,760,170,NV,YL,96,t<.3?1:1);else tag('পেলেন ক্ষমা!',540,250,740,170,GR,'#fff',100,Math.max(.6,pop(t,2.62,.5)))});
 sc(t,5.45,9.75,()=>{pattern(t,'#0f6e6a','#1a9a86','#d9ffe9');glow(540,760,620,'#fff2b0',.55);
  g.save();g.translate(540,820);const o=E(t,5.45,.7);g.scale(1,1);rr(-400,120,800,46,20,'#7a4524');for(const k of[-1,1]){g.beginPath();g.moveTo(0,130);g.bezierCurveTo(k*110,40,k*290*o,50,k*380*o,90);g.lineTo(k*380*o,-240);g.bezierCurveTo(k*290*o,-290,k*110,-300,0,-210);g.closePath();g.fillStyle=k<0?'#fff6e0':'#fffaf0';g.fill();for(let i=0;i<5;i++)line([[k*60*o,-160+i*50],[k*330*o,-190+i*50]],'#e2cfa4',9)}line([[0,-210],[0,130]],'#d9bf88',8);g.restore();
  A(E(t,7.25,.5),()=>{glow(540,330,360,'#ffffff',.3);tx('ﷺ',540,330,250,{f:AR,c:'#fff7d6',s:pop(t,7.25,.6)})});tag('সহীহ হাদিস',540,1110,460,110,YL,NV,64)});
 sc(t,9.75,14.5,()=>{desert(t,{a:'#ff7f38',b:'#ffd07a',sx:540,sy:340});
  g.beginPath();g.moveTo(520,1205);g.quadraticCurveTo(300,1400,720,1560);g.quadraticCurveTo(980,1720,700,1990);g.lineTo(1100,1990);g.quadraticCurveTo(1200,1700,860,1540);g.quadraticCurveTo(480,1400,580,1205);g.fillStyle='#ffd796';g.fill();
  const N=Math.floor((t-9.8)*5);for(let i=0;i<Math.min(N,14);i++){const u=i/14,y=L(1235,1330,u)-(0),x=L(120,940,u);const p=pop(t,9.8+i*.2,.25);g.save();g.translate(x,L(1290,1130,u)+85+(i%2)*34*L(1,.6,u));g.rotate(1.35);g.scale(p*L(1,.6,u),p*L(1,.6,u));g.beginPath();g.ellipse(0,-14,20,30,0,0,T2);g.ellipse(0,32,14,16,0,0,T2);g.fillStyle='#b8702f';g.fill();g.restore()}
  if(t>12.4){const p=pop(t,12.45,.5);for(let i=0;i<3;i++)A(.9,()=>drop(330+i*210,760+Math.sin(t*3+i)*14,1.25*p,i<1?WT:'#ffffff55'));tag('ভীষণ তৃষ্ণা!',540,960,520,120,NV,YL,74,p)}});
 sc(t,14.5,16.15,()=>{desert(t,{sx:250,sy:320});well(540,1290,1.6,t)});
 sc(t,16.15,18.85,()=>{wellIn(t,1010);const p=E(t,16.2,1);line([[540,-20],[540,L(300,900,p)]],'#e9d3a0',16);tag('ঠান্ডা পানি',540,620,500,130,'#ffffff','#1f6fb0',80,pop(t,17.2,.5))});
 sc(t,18.85,24.95,()=>{desert(t,{sx:850,sy:290});g.save();const z=L(1,1.14,IO(t,21.8,1));g.translate(620,1200);g.scale(z,z);g.translate(-620,-1200);well(180,1230,.85,t);
  g.beginPath();g.ellipse(800,1258,220,40,0,0,T2);g.fillStyle='#8a5a34';g.fill();g.beginPath();g.ellipse(810,1252,120,18,0,0,T2);g.fillStyle='#6f4526';g.fill();const h=IO(t,21.7,.7);dog(480,1245,1.12,t,{pant:t<21.9,lick:t>=22.1,sad:1,h});g.restore();
  if(t>20.1&&t<21.9)tag('হাঁপাচ্ছে...',600,640,430,120,NV,'#fff',74,pop(t,20.15,.4))});
 sc(t,24.95,30.25,()=>{desert(t,{a:'#6a4bb8',b:'#ffb08a',sx:220,sy:260});dog(400,1240,.95,t,{pant:1,sad:1});
  const p=pop(t,25,.5);circ(1010,905,24*p,'#fff');circ(940,790,40*p,'#fff');g.save();g.translate(560,480);g.scale(p,p);g.beginPath();g.ellipse(0,0,440,270,0,0,T2);g.fillStyle='#fff';g.fill();
  A(E(t,26.4,.4),()=>{g.save();g.translate(-190,-10);drop(0,-30,1.3);tx('আমার তৃষ্ণা',0,110,58,{c:NV});g.restore()});A(E(t,28.4,.4),()=>{tx('=',0,-20,150,{c:'#ff5c5c'});g.save();g.translate(200,-10);drop(0,-30,1.3*pop(t,28.45,.5));tx('ওর তৃষ্ণা',0,110,58,{c:NV});g.restore()});if(t<26.4)heart(0,-10,110*(1+.06*Math.sin(t*8)),'#ff5c7c');g.restore()});
 sc(t,30.25,37.25,()=>{const up=IO(t,35.9,1.3),dip=IO(t,30.4,1.6),w=1020+up*760;wellIn(t,w);const y=L(L(260,980,dip),420,IO(t,34.2,2.4));const f=IO(t,32.2,1.4);
  if(t>=32){sock(540,y,1.35,f,Math.sin(t*2)*.05,t)}else{line([[540,-20],[540,L(200,900,dip)]],'#e9d3a0',16);}
  if(t>32&&t<34.3){for(let i=0;i<8;i++){const u=((t-32)*1.4+i/8)%1;circ(540+Math.sin(i*2.3)*L(60,260,u),1010-Math.sin(P*u)*190,14*(1-u)+5,'#bff0ff')}tag('চামড়ার মোজা',540,470,560,120,YL,NV,74,pop(t,32.3,.5))}
  if(t>34.4)for(let i=0;i<5;i++){const u=(t*1.1+i/5)%1;A(1-u,()=>drop(500+i*24,y+260+u*300,.3))}
  if(t>35.9){A(up,()=>glow(540,120,700,'#fff3b8',.9))}});
 sc(t,37.25,39.4,()=>{desert(t,{a:'#ff9d5c',b:'#ffe6a8',sx:820,sy:300});dog(420,1245,1.2,t,{lick:1,happy:1,wag:1,h:.86});sock(850,1130,.72,1,0,t);for(let i=0;i<4;i++){const u=(t*.6+i/4)%1;A(Math.sin(P*u),()=>heart(260+i*160,L(860,520,u),34+i*5,'#ff5c7c'))}});
 sc(t,39.4,43.35,()=>{bg(lin('#3b46b0','#f08a78'));for(const s of st)if(s[1]<900)circ(s[0],s[1],s[2]*(.7+.3*Math.sin(t*3+s[3])),'#fff8dc');const k=E(t,39.4,1.4);A(.8*k,()=>{g.save();g.translate(540,-120);for(let i=0;i<11;i++){const a=(i-5)*.17+Math.sin(t*.4+i)*.015;g.beginPath();g.moveTo(0,0);g.lineTo(Math.sin(a-.045)*1900,Math.cos(a-.045)*1900);g.lineTo(Math.sin(a+.045)*1900,Math.cos(a+.045)*1900);g.closePath();g.fillStyle='#fff3c030';g.fill()}g.restore();glow(540,0,900,'#fff6d0',.9)});
  dune(dn(1200,46,2.2,240),'#c9794a',0);dune(dn(1300,30,.4,260),'#dd9155',0);well(820,1330,.7,t);dog(330,1350,.7,t,{happy:1,wag:1});
  tag(t<41.55?'কবুল হলো':'ক্ষমা!',540,620,t<41.55?560:480,170,'#ffffff',t<41.55?'#1d4fa0':GR,t<41.55?100:120,Math.max(.7,pop(t,t<41.55?39.8:41.6,.5)))});
 sc(t,43.35,54.4,()=>{pattern(t,'#4a2a8a','#8a3f8f','#ffe6b8');glow(540,660,700,'#ffd98a',.35);
  if(t<47.9){bird(300,600,1.5,'#ff7f6b',t,0);cat(780,1150,1.2,t,1);dog(290,1160,.8,t,{wag:1});tx('?',840,520,330,{c:YL,s:pop(t,45.1,.5),r:Math.sin(t*3)*.08})}
  else{const p=E(t,47.95,.5);A(p,()=>{rr(70,300,940,840,60,'#fff8e6');g.strokeStyle='#d9a441';g.lineWidth=8;g.beginPath();g.roundRect(94,324,892,792,44);g.stroke();for(const c of[[540,300]])  {circ(c[0],c[1],70,'#d9a441');star8(c[0],c[1],40,'#fff8e6',6)}
   tx('فِي كُلِّ ذَاتِ\nكَبِدٍ رَطْبَةٍ أَجْرٌ',540,585,108,{f:AR,c:'#3b1f6e',dir:'rtl',lh:1.95});tx('প্রতিটি জীবিত প্রাণীর\nউপকারেই সওয়াব আছে',540,890,58,{c:NV,a:E(t,49.2,.5),lh:1.35});
   A(E(t,51.85,.4),()=>tag('সহীহ বুখারী ৬০০৯, ২৩৬৩',540,1035,720,110,GR,'#fff',58,pop(t,51.9,.5)))})}});
 sc(t,54.4,64.5,()=>{roof(t);const p=t>58.6?pop(t,58.65,.5):0;
  if(p){g.save();g.translate(540,1300);g.scale(p,p);bowl(0,0,1.15,t);g.restore()}
  if(t<58.6){bird(300,1080,1.2,'#5d7fd6',t,0);bird(760,1075,1.1,'#ff7f6b',t,1);cat(540,1330,1.0,t,0)}
  if(t>=58.6&&t<62.5||t>=62.5){for(let i=0;i<4;i++){const k=E(t,60.6+i*.2,.8);if(k>0){const x=[270,410,690,820][i],y=[1290,1200,1200,1300][i];bird(L(x+(i<2?-600:600),x,k),L(300,y,k),1.05,['#5d7fd6','#ff7f6b','#3fae8a','#e0a02e'][i],t,i>1)}}}
  if(t>62.4){const k=E(t,62.5,.8);cat(L(-300,250,k),1420-40,.95,t,0)}
  if(t>58.6)drop(540,1090+Math.sin(t*4)*10,.7*p)});
 sc(t,64.5,71.35,()=>{bg(lin('#ff8a6b','#ffd08a'));A(.35,()=>{for(let k=0;k<7;k++){const r=((t*110+k*230)%1610);g.beginPath();g.arc(540,740,r,0,T2);g.strokeStyle='#fff1d0';g.lineWidth=34*(1-r/1610)+4;g.stroke()}});
  const b=1+.05*Math.sin(t*6);heart(540,740,(t<67.9?300:L(120,330,IO(t,68,2.2)))*b,'#e8385e');
  if(t<67.9){dog(505,850,.62,t,{wag:1,happy:1})}else{tag('ছোট দয়াও দামি',540,300,680,130,'#ffffff','#e8385e',78,pop(t,69.4,.5));for(let i=0;i<8;i++){const a=i*T2/8+t*.5;heart(540+Math.cos(a)*400,760+Math.sin(a)*400,26,'#fff')}}});
 sc(t,71.35,99,()=>{roof(t+3);bowl(560,1340,1.1,t);cat(210,1400,.9,t,0);dog(880,1385,.68,t,{flip:1,wag:1,happy:1});bird(455,1205,.9,'#5d7fd6',t,0);
  const p=pop(t,71.4,.5);g.save();g.translate(540,560);g.scale(p,p);rr(-420,-190,840,360,70,'#ffffff');g.beginPath();g.moveTo(-60,160);g.lineTo(0,260);g.lineTo(80,160);g.fillStyle='#fff';g.fill();tx('আপনি আজ কোন প্রাণীর\nউপকার করবেন?',0,-10,78,{c:NV,lh:1.4});g.restore();
  if(t>74.45)tag('কমেন্ট করুন',540,960,540,140,'#e8385e','#fff',82,pop(t,74.5,.5)*(1+.03*Math.sin(t*8)))});
 const c=cap(t);if(c&&!(t>=71.35)){const k=t<.2?1:Math.max(.85,pop(t,c[0]-.06,.28));const one=c[1].length<17&&!c[1].includes('\n');tx(c[1],540,1530,one?100:80,{st:NV,sw:24,s:k,c:one?YL:'#fff',lh:1.25})}
}
