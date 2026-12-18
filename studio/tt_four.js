const W=1080,H=1920,DUR=84.4,FONT="'Baloo Da 2'";
const MI='#3ee6b4',PK='#ff4f9a',NV='#101a3a',CR='#fff6e0',TE='#0e4d64',YL='#ffd84d';
const CAPS=[[0,'এই ৪টি তথ্য শুনলে,\nবিশ্বাস করতে কষ্ট হবে!'],[3.85,'আর শেষেরটা,\nমহাকাশের।'],[6.1,'এক নম্বর।'],[7.0,'হাঙর, গাছের\nচেয়েও পুরোনো!'],[9.4,'হাঙরের দেখা মেলে,'],[10.9,'৪০ কোটি বছরেরও\nবেশি আগে।'],[13.4,'আর পৃথিবীর প্রথম গাছ\nএসেছে তারও পরে,'],[16.6,'প্রায় সাড়ে ৩৮ কোটি\nবছর আগে।'],[19.2,'মানে, পৃথিবীতে বন\nজন্মানোর আগেই,'],[22.1,'সমুদ্রে সাঁতার\nকাটত হাঙর!'],[24.4,'দুই নম্বর।'],[25.5,'কলা আসলে\nএকধরনের বেরি!'],[27.4,'কিন্তু স্ট্রবেরি,\nবেরি নয়!'],[29.6,'উদ্ভিদবিজ্ঞানে\nবেরি হয়,'],[31.1,'একটি ফুলের\nএকটি গর্ভাশয় থেকে।'],[33.3,'কলা এই\nনিয়ম মানে।'],[35.1,'আর স্ট্রবেরির গায়ের\nছোট ছোট দানাগুলো,'],[37.8,'আসলে একেকটা\nআলাদা ফল!'],[39.6,'তিন নম্বর।'],[40.8,'অস্ট্রেলিয়ার ওমব্যাট\nনামের প্রাণী,'],[42.9,'চৌকো মল\nত্যাগ করে!'],[44.7,'হ্যাঁ, একদম\nকিউবের মতো!'],[47.0,'বিজ্ঞানীরা দেখেছেন,'],[48.5,'এর অন্ত্রের দেয়াল সব\nজায়গায় সমান নমনীয় নয়।'],[51.8,'তাই চাপ পড়ে\nঅসমানভাবে,'],[54.3,'আর তৈরি হয়\nচারটি কোণা।'],[56.3,'চার নম্বর।'],[57.7,'এমন এক\nপ্রাণী আছে,'],[59.2,'যে খোলা মহাকাশ থেকেও\nবেঁচে ফিরেছে!'],[61.8,'নাম, টার্ডিগ্রেড।'],[63.1,'খালি চোখে প্রায়\nদেখাই যায় না।'],[65.0,'২০০৭ সালে,'],[66.6,'বিজ্ঞানীরা এদের\nমহাকাশযানের বাইরে,'],[69.2,'খোলা মহাকাশে\nরেখেছিলেন।'],[71.2,'সেখানে বাতাস নেই,\nচাপ নেই।'],[73.7,'তবুও বেশিরভাগই\nবেঁচে ছিল!'],[76.2,'কোনটা আপনাকে\nসবচেয়ে অবাক করল?'],[78.4,'কমেন্টে লিখুন।'],[79.8,'এমন আরও\nতথ্যের জন্য,'],[81.4,'ফলো করুন।']];
const q0=R(9),st=[...Array(170)].map(()=>[q0()*W,q0()*H,.8+q0()*2.4,q0()*9]),bub=[...Array(36)].map(()=>[q0()*W,q0()*H,6+q0()*18,.4+q0()]),dots=[...Array(60)].map(()=>[q0()*W,q0()*H,4+q0()*10]);
function sc(t,a,b,f){if(t>=a&&t<b)f(t-a)}
function shark(x,y,s,t,dir=1){g.save();g.translate(x,y);g.scale(s*dir,s);const w=Math.sin(t*5)*.12;
 g.fillStyle='#6f8fa6';g.beginPath();g.moveTo(-260,0);g.quadraticCurveTo(-60,-120,180,-30);g.quadraticCurveTo(250,0,180,30);g.quadraticCurveTo(-60,90,-260,0);g.fill();
 g.beginPath();g.moveTo(-250,0);g.lineTo(-360,-90+w*200);g.lineTo(-320,0);g.lineTo(-360,80+w*200);g.closePath();g.fill();
 g.beginPath();g.moveTo(-40,-70);g.lineTo(10,-170);g.lineTo(60,-60);g.fill();g.beginPath();g.moveTo(0,40);g.lineTo(-40,120);g.lineTo(60,45);g.fill();
 g.fillStyle='#e9f1f5';g.beginPath();g.moveTo(-200,18);g.quadraticCurveTo(0,80,200,10);g.quadraticCurveTo(0,40,-200,18);g.fill();
 circ(130,-20,13,NV);circ(134,-24,4,'#fff');for(let i=0;i<3;i++)line([[60-i*22,-10],[52-i*22,24]],'#56718a',5);g.restore()}
function tree(x,y,s,k){g.save();g.translate(x,y);g.scale(s*k,s*k);rr(-22,-200,44,200,12,'#7a4b2a');for(const p of[[0,-270,120],[-80,-210,90],[80,-210,90],[0,-170,95]])circ(p[0],p[1],p[2],'#2f9e5b');circ(-30,-300,40,'#46c375');g.restore()}
function banana(x,y,s,r){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);g.beginPath();g.moveTo(-200,-40);g.quadraticCurveTo(0,190,210,-60);g.quadraticCurveTo(0,90,-200,-40);g.fillStyle='#ffd23a';g.fill();g.beginPath();g.moveTo(-200,-40);g.quadraticCurveTo(0,130,210,-60);g.strokeStyle='#e0a91c';g.lineWidth=8;g.stroke();rr(-222,-58,30,26,8,'#6b4a20');circ(212,-60,10,'#4a3416');g.restore()}
function strawberry(x,y,s,hl,t){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(0,230);g.bezierCurveTo(-210,90,-200,-120,0,-110);g.bezierCurveTo(200,-120,210,90,0,230);g.fillStyle='#ee3b4c';g.fill();
 for(let i=0;i<6;i++){g.save();g.rotate(-1.1+i*.44);g.beginPath();g.ellipse(0,-150,26,60,0,0,T2);g.fillStyle='#2f9e5b';g.fill();g.restore()}
 for(let j=0;j<7;j++)for(let i=-3;i<=3;i++){const px=i*46+(j%2)*23,py=-60+j*40;if(Math.abs(px)>150-j*14+ (j<2?20:0)||py>200)continue;const b=hl?1+.35*Math.max(0,Math.sin(t*6-i-j)):1;g.save();g.translate(px,py);g.scale(b,b);g.beginPath();g.ellipse(0,0,7,11,0,0,T2);g.fillStyle=hl?YL:'#ffe08a';g.fill();g.restore()}g.restore()}
function wombat(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);const b=Math.sin(t*3)*4;g.fillStyle='#8a6a4f';g.beginPath();g.ellipse(0,b,250,170,0,0,T2);g.fill();for(const lx of[-150,-60,70,160])rr(lx-30,120,60,70,22,'#6e523c');
 g.beginPath();g.ellipse(200,-40+b,130,115,0,0,T2);g.fill();circ(160,-140+b,34,'#6e523c');circ(250,-140+b,34,'#6e523c');g.beginPath();g.ellipse(290,-10+b,56,44,0,0,T2);g.fillStyle='#4a362a';g.fill();
 circ(215,-60+b,15,NV);circ(219,-64+b,5,'#fff');circ(160,-60+b,15,NV);circ(164,-64+b,5,'#fff');g.restore()}
function cube(x,y,s,a){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);rr(-40,-40,80,80,10,'#7a5638');g.beginPath();g.moveTo(-40,-40);g.lineTo(-22,-58);g.lineTo(58,-58);g.lineTo(40,-40);g.fillStyle='#9a7350';g.fill();g.restore()}
function tardi(x,y,s,t,happy){g.save();g.translate(x,y);g.scale(s,s);g.rotate(Math.sin(t*.8)*.12);const c='#f1b9a8',d='#d98f7c';
 for(let i=0;i<4;i++){const lx=-150+i*100;for(const side of[1]){g.save();g.translate(lx,60);g.rotate(Math.sin(t*4+i)*.35);rr(-26,0,52,90,24,d);for(let k=-1;k<=1;k++)line([[k*12,88],[k*16,112]],NV,5);g.restore()}}
 g.beginPath();g.ellipse(0,0,230,110,0,0,T2);g.fillStyle=c;g.fill();for(let i=-3;i<=3;i++){g.beginPath();g.ellipse(i*60,0,8,100-Math.abs(i)*10,0,0,T2);g.fillStyle=d+'88';g.fill()}
 g.beginPath();g.ellipse(225,-10,70,62,0,0,T2);g.fillStyle=c;g.fill();circ(250,-28,11,NV);circ(208,-28,11,NV);g.beginPath();g.ellipse(262,14,18,14,0,0,T2);g.fillStyle=d;g.fill();
 if(happy){g.beginPath();g.arc(228,4,22,.2,P-.2);g.strokeStyle=NV;g.lineWidth=6;g.stroke()}g.restore()}
function num(n,t,a,b,c=PK){const k=win(t,a,b,.25);A(k,()=>{const s=pop(t,a,.45);circ(150,190,92*s,c);tx(n,150,200,130,{c:'#fff',s})})}
function rays(cx,cy,c1,c2,t,n=16){bg(c1);g.save();g.translate(cx,cy);g.rotate(t*.15);for(let i=0;i<n;i++){g.beginPath();g.moveTo(0,0);g.arc(0,0,1700,i*T2/n,(i+.5)*T2/n);g.fillStyle=c2;g.fill()}g.restore()}
function sea(t,top='#1b8fa8',bot=TE){bg(lin(top,bot));for(let i=0;i<7;i++){const y=i*300+((t*40)%300);A(.12,()=>{g.beginPath();for(let x=0;x<=W;x+=20)g.lineTo(x,y+20*Math.sin(x/90+t+i));g.strokeStyle='#bff6ff';g.lineWidth=40;g.stroke()})}for(const b of bub){const y=(b[1]-t*80*b[3]%H+H)%H;g.beginPath();g.arc(b[0]+12*Math.sin(t+b[2]),y,b[2],0,T2);g.strokeStyle='#c9f7ff66';g.lineWidth=3;g.stroke()}}
function draw(t){
 sc(t,0,6.1,s=>{bg(MI);for(let k=0;k<7;k++){const r=((t*260+k*260)%1820);g.beginPath();g.arc(540,760,r,0,T2);g.strokeStyle='#2fd0a0';g.lineWidth=70;g.stroke()}
  const z=1+.05*Math.sin(t*6);circ(540,760,300*Math.max(.85,pop(t,0,.5))*z,PK);tx('৪',540,800,420,{c:'#fff',s:z});tx('অবিশ্বাস্য তথ্য',540,180,110,{c:NV,s:Math.max(.85,pop(t,.1,.5))});
  const o=t*.7;[[0,'s'],[1,'b'],[2,'c'],[3,'t']].forEach(([i,k])=>{const a=o+i*P/2,x=540+Math.cos(a)*390,y=790+Math.sin(a)*390*.72;if(k=='s')shark(x,y,.32,t);if(k=='b')banana(x,y,.42,a);if(k=='c')cube(x,y,1.1,a);if(k=='t')tardi(x,y,.32,t,1)});
  A(E(t,3.85,.4),()=>{circ(900,370,70,'#5b4bd6');g.beginPath();g.ellipse(900,370,120,26,-.3,0,T2);g.strokeStyle=YL;g.lineWidth=10;g.stroke()})});
 sc(t,6.1,24.4,()=>{sea(t);num('১',t,6.1,24.4);
  A(1-win(t,9.3,19.3,.4),()=>{const k=IO(t,19.2,.6);if(t<9.5)shark(540+80*Math.sin(t*.8),760,1.3*Math.max(.3,pop(t,6.15,.6)),t);
   if(t>19){bg(lin('#d9b77a','#b98d55',0,700));for(let i=0;i<40;i++){const x=(i*97)%W,y=520+(i*53)%170;g.beginPath();g.ellipse(x,y,22,10,0,0,T2);g.fillStyle='#6f9a46';g.fill()}tx('বন নেই',540,330,110,{c:NV,a:E(t,19.6)});g.fillStyle=lin('#1b8fa8',TE,700,H);g.fillRect(0,700,W,H-700);for(let x=0;x<=W;x+=30)circ(x,700+10*Math.sin(x/60+t*2),24,'#1b8fa8');shark(((t-19)*160)%1500-200,1060,.9,t)}});
  A(win(t,9.3,19.3,.4),()=>{rr(70,330,940,860,60,'#ffffffee');tx('কত বছর আগে?',540,395,68,{c:TE});const x0=140,x1=940;line([[x0,880],[x1,880]],NV,10);for(let i=0;i<=5;i++){const x=L(x0,x1,i/5);line([[x,862],[x,898]],NV,6);tx(bn(50-i*10),x,945,46,{c:NV})}tx('কোটি বছর আগে',540,1020,46,{c:'#556'});tx('আজ',x1,820,44,{c:PK});
   const xs=L(x0,x1,(50-42)/50),xt=L(x0,x1,(50-38.5)/50);if(t>10.9){const s=pop(t,10.9,.5);line([[xs,880],[xs,720]],PK,8);g.save();g.translate(xs,640);g.scale(s,s);shark(0,0,.36,t);g.restore();tx('৪০+',xs-40,505,60,{c:PK,s})}
   if(t>13.6){const s=pop(t,13.6,.5);line([[xt,880],[xt,780]],'#2f9e5b',8);tree(xt+60,770,.55,s);tx('৩৮.৫',xt+120,505,60,{c:'#2f9e5b',s})}
   A(E(t,17,.5),()=>{const a=xs,b=xt;rr(a-10,1050,b-a+20,30,15,PK);tx('আগে হাঙর, পরে গাছ',540,1120,52,{c:PK})})})});
 sc(t,24.4,39.6,()=>{rays(540,800,'#ffe9a8',YL,t);num('২',t,24.4,39.6);
  if(t<29.6){const k=pop(t,24.6,.5),m=E(t,27.3,.6);banana(L(540,330,m),720,L(1.5,1,m)*k,-.2+.05*Math.sin(t*2));A(E(t,25.8),()=>{rr(L(360,150,m),960,360,120,60,MI);tx('বেরি ✓',L(540,330,m),1025,74,{c:NV})});
   if(t>27.3){const s=pop(t,27.3,.5);strawberry(780,700,.95*s,0,t);rr(600,960,360,120,60,PK);tx('বেরি নয়',780,1025,70,{c:'#fff',s})}}
  else if(t<35.1){A(E(t,29.6,.4),()=>{bg('#fff3d6');const cx=540;g.save();g.translate(cx,560);for(let i=0;i<5;i++){g.save();g.rotate(i*T2/5+t*.2);g.beginPath();g.ellipse(0,-110,70,110,0,0,T2);g.fillStyle='#ffb3cf';g.fill();g.restore()}circ(0,0,70,YL);g.restore();
    const k=E(t,31.1,.6);line([[cx,640],[cx,820]],'#2f9e5b',14);A(k,()=>{g.beginPath();g.ellipse(cx,870,70,90,0,0,T2);g.fillStyle=MI;g.fill();tx('১টি গর্ভাশয়',cx+290,870,56,{c:NV});line([[cx+90,870],[cx+150,870]],NV,6)});
    A(E(t,33.2,.5),()=>{line([[cx,970],[cx,1030]],NV,8);banana(cx,1120,.6,0);rr(cx+150,1060,170,100,50,MI);tx('✓',cx+235,1112,70,{c:NV})})})}
  else{bg('#ffd1dc');strawberry(540,780,2.1,t>37.6,t);A(E(t,37.8,.4),()=>{rr(170,170,740,150,70,NV);tx('প্রতিটি দানা = ১টি ফল',540,247,66,{c:YL})})}});
 sc(t,39.6,56.3,()=>{bg(lin('#ffcf8a','#e98f5a'));g.fillStyle='#b36b3c';g.fillRect(0,1150,W,H-1150);for(let i=0;i<30;i++)circ((i*137)%W,1180+(i*61)%700,10+(i%4)*5,'#9c5b33');num('৩',t,39.6,56.3,NV);
  if(t<47){A(E(t,40.6),()=>tx('ওমব্যাট',540,330,120,{c:NV}));wombat(470,900,1.15*Math.max(.3,pop(t,39.8,.6)),t);
   for(let i=0;i<6;i++){const ti=43+i*.45;if(t>ti){const p=pop(t,ti,.45);const pos=[[180,1170],[270,1170],[360,1170],[225,1090],[315,1090],[270,1010]][i];cube(pos[0],pos[1],1.05*p,0)}}
   A(E(t,44.7,.4),()=>{rr(560,1120,430,130,65,PK);tx('চৌকো!',775,1188,80,{c:'#fff',s:pop(t,44.7,.5)})})}
  else{bg('#3a2a4f');for(const d of dots)circ(d[0],d[1],d[2],'#4a3863');const cx=540,cy=760,sq=IO(t,51.8,2.6);
   tx('অন্ত্রের ভেতর',cx,260,74,{c:CR});
   const R0=300;const pts=[];for(let i=0;i<=120;i++){const a=i/120*T2;const r=R0*L(1,1/Math.max(Math.abs(Math.cos(a-P/4)),Math.abs(Math.sin(a-P/4)))*.78,sq);pts.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}
   g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.fillStyle='#7a5638';g.fill();
   for(let s2=0;s2<4;s2++){const seg=pts.slice(s2*30,s2*30+31);line(seg,s2%2?'#ff9fc0':'#c2185b',46)}
   A(E(t,48.6,.5),()=>{rr(80,1100,420,110,55,'#c2185b');tx('শক্ত অংশ',290,1160,58,{c:'#fff'});rr(580,1100,420,110,55,'#ff9fc0');tx('নরম অংশ',790,1160,58,{c:NV})});
   A(E(t,54.3,.4),()=>{for(let i=0;i<4;i++){const a=P/4+i*P/2,r=R0*.78*1.414;const p=pop(t,54.4+i*.15,.4);circ(cx+Math.cos(a)*r*.98,cy+Math.sin(a)*r*.98,34*p,YL)}})}});
 sc(t,56.3,76.2,()=>{bg(lin('#1a1f5c','#3a2f8f'));for(const s of st)circ(s[0],s[1],s[2]*(.7+.3*Math.sin(t*2+s[3])),'#e8e6ff');glow(540,2300,1100,'#4fb8ff88');circ(540,2500,900,'#2f7fd0');g.save();g.beginPath();g.arc(540,2500,900,0,T2);g.clip();for(let i=0;i<6;i++){g.beginPath();g.ellipse(200+i*170,1700+(i%2)*60,120,40,.2,0,T2);g.fillStyle='#3fae6a';g.fill()}g.restore();num('৪',t,56.3,76.2,PK);
  if(t<65){const s=Math.max(.2,pop(t,57.8,.6));tardi(540,820+20*Math.sin(t),1.25*s,t,t>59.2);A(E(t,61.8,.4),()=>{rr(240,1080,600,120,60,MI);tx('টার্ডিগ্রেড',540,1145,74,{c:NV})});A(E(t,63.1,.4),()=>{rr(300,330,480,110,55,'#ffffff22');tx('অতি ক্ষুদ্র',540,390,62,{c:CR})})}
  else{const k=E(t,65,.8);A(k,()=>{tx('২০০৭',540,300,150,{c:YL,s:pop(t,65,.5)})});g.save();g.translate(540,820);g.rotate(Math.sin(t*.4)*.06);g.beginPath();g.ellipse(0,0,170,230,0,0,T2);g.fillStyle='#d9dee8';g.fill();g.beginPath();g.ellipse(0,-30,80,80,0,0,T2);g.fillStyle='#5b7bb0';g.fill();for(const sx of[-1,1])rr(sx>0?190:-450,-40,260,80,10,'#3f6fd0');
   A(E(t,66.6,.5),()=>{rr(150,150,170,120,16,'#b9c2d4');for(let i=0;i<3;i++)tardi(195+i*40,210,.12,t+i,1)});g.restore();
   A(E(t,71.2,.4),()=>{rr(90,1060,420,110,55,'#ffffff22');tx('বাতাস: ০',300,1120,62,{c:CR});rr(570,1060,420,110,55,'#ffffff22');tx('চাপ: ০',780,1120,62,{c:CR})});
   A(E(t,73.7,.4),()=>{rr(300,1210,480,110,55,MI);tx('বেঁচে আছে ✓',540,1270,64,{c:NV,s:pop(t,73.7,.5)})})}});
 sc(t,76.2,99,()=>{bg(PK);for(let k=0;k<6;k++){const r=((t*200+k*320)%1920);g.beginPath();g.arc(540,700,r,0,T2);g.strokeStyle='#ff6aab';g.lineWidth=90;g.stroke()}
  [['১','হাঙর গাছের চেয়ে পুরোনো'],['২','কলা বেরি, স্ট্রবেরি নয়'],['৩','ওমব্যাটের চৌকো মল'],['৪','মহাকাশে টার্ডিগ্রেড']].forEach((r,i)=>{const k=E(t,76.3+i*.18,.5);A(k,()=>{const y=300+i*190;rr(70+(1-k)*200,y-74,940,148,48,NV);circ(160+(1-k)*200,y,54,YL);tx(r[0],160+(1-k)*200,y+8,80,{c:NV});tx(r[1],240+(1-k)*200,y+6,58,{al:'left'})})});
  const p=pop(t,81.4,.5)*(1+.04*Math.sin(t*8));if(t>81.4){rr(540-290*p,1130-80*p,580*p,160*p,80*p,YL);tx('+ ফলো করুন',540,1138,92,{c:NV,s:p})}});
 const hide=[[6.05,7.0],[24.35,25.45],[39.55,40.75],[56.25,57.6]].some(r=>t>r[0]&&t<r[1]);const c=cap(t);if(c&&!hide&&!(t>81.3)){const k=Math.max(.8,pop(t,c[0]-.06,.28));const one=c[1].length<15;tx(c[1],540,1440,one?112:80,{st:NV,sw:24,s:k,c:one?YL:'#fff',lh:1.22})}}
