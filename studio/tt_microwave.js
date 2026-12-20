const W=1080,H=1920,DUR=86.0,FONT="'Baloo Da 2'";
const CH='#6b3a1e',CH2='#8d4f2a',PK='#ff4f8b',CY='#2fd3e0',CR='#fff6e6',NV='#1c1840',YL='#ffd23f',OR='#ff8a2a',GR='#37c27a',VI='#6a4cff';
const CAPS=[[0,'একটা গলে যাওয়া\nচকলেট,'],[1.75,'বদলে দিয়েছিল\nআপনার রান্নাঘর!'],[4.15,'১৯৪০-এর দশক,\nআমেরিকা।'],[7.15,'পার্সি স্পেন্সার নামের\nএক প্রকৌশলী,'],[9.45,'রাডারের যন্ত্র\nনিয়ে কাজ করতেন।'],[11.9,'মজার ব্যাপার,'],[13.1,'তিনি স্কুলের পড়াও\nশেষ করতে পারেননি।'],[15.6,'সবকিছু শিখেছিলেন,'],[17.1,'নিজে নিজে\nবই পড়ে।'],[18.75,'একদিন একটা চালু\nযন্ত্রের পাশে দাঁড়িয়ে,'],[21.15,'তিনি টের পেলেন,'],[22.5,'পকেটের চকলেট বারটা\nগলে গেছে!'],[25.1,'যন্ত্রটার নাম,'],[26.45,'ম্যাগনেট্রন।'],[27.9,'এটা তৈরি করে,'],[28.95,'মাইক্রোওয়েভ নামের\nঅদৃশ্য তরঙ্গ।'],[30.95,'অন্য কেউ হলে\nহয়তো ভুলে যেত।'],[33.15,'কিন্তু স্পেন্সার\nহলেন কৌতূহলী।'],[35.55,'তিনি যন্ত্রের\nসামনে রাখলেন,'],[37.55,'ভুট্টার দানা।'],[38.95,'আর দানাগুলো ফুটে,'],[40.55,'পপকর্ন হয়ে গেল!'],[42.3,'এরপর রাখলেন\nএকটা ডিম।'],[44.1,'ডিমটা কাঁপতে কাঁপতে,'],[45.5,'ফেটে গেল!'],[46.55,'বোঝা গেল,'],[47.55,'এই তরঙ্গ দিয়ে খাবার\nগরম করা যায়।'],[50.0,'১৯৪৫ সালে,'],[51.7,'তাঁর কোম্পানি\nপেটেন্টের আবেদন করে।'],[54.0,'প্রথম মাইক্রোওয়েভ ওভেন\nবাজারে আসে,'],[56.2,'১৯৪৭ সালে।'],[57.95,'কিন্তু সেটা ছিল,'],[59.3,'প্রায় একজন মানুষের\nসমান লম্বা!'],[61.7,'ওজন প্রায় ৩৪০ কেজি,'],[63.6,'আর দাম\n৫ হাজার ডলার!'],[66.0,'টেবিলে রাখার মতো\nছোট ওভেন আসে,'],[68.1,'১৯৬৭ সালে।'],[70.25,'আর আজ, সেটা কোটি কোটি\nঘরের রান্নাঘরে।'],[73.55,'ভাবুন তো,'],[74.45,'একটা গলে যাওয়া\nচকলেট থেকে,'],[76.7,'এত কিছু!'],[77.9,'আপনার বাসায় কি\nমাইক্রোওয়েভ আছে?'],[80.35,'কমেন্টে লিখুন।'],[81.7,'এমন আরও গল্পের জন্য,'],[83.25,'ফলো করুন।']];
const q0=R(77),dots=[...Array(70)].map(()=>[q0()*W,q0()*H,4+q0()*10,q0()]),kern=[...Array(16)].map((_,i)=>[(i%4)*80-120+q0()*20,Math.floor(i/4)*60-90+q0()*20,q0()*6,q0()*.8]),conf=[...Array(60)].map(()=>[q0()*W,q0()*H,q0()*9,q0()]);
function sc(t,a,b,f){if(t>=a&&t<b)f(t-a)}
function stripes(c1,c2,t,s=140){bg(c1);g.save();g.translate(W/2,H/2);g.rotate(-.35);for(let i=-12;i<12;i++){g.fillStyle=c2;g.fillRect(i*s*2+((t*40)%(s*2)),-1600,s,3200)}g.restore()}
function choc(x,y,s,melt,t){g.save();g.translate(x,y);g.scale(s,s);
 // wrapper
 rr(-230,-20,460,300,26,PK);rr(-230,-20,460,70,26,'#ff7aa8');tx('CHOCO',0,140,70,{c:CR,f:"'Baloo Da 2'"});
 // bar top with squares, sagging with melt
 g.save();g.translate(0,-20);for(let i=0;i<3;i++)for(let j=0;j<2;j++){const sag=melt*(18+12*Math.sin(i*2+j));rr(-215+i*145,-250+j*120+sag,130,108,16,j?CH:CH2);A(.35,()=>rr(-205+i*145,-244+j*120+sag,110,18,8,'#b0703f'))}g.restore();
 // drips
 if(melt>0)for(let i=0;i<6;i++){const dx=-200+i*80,len=melt*(60+50*Math.sin(i*1.7+1))+8*Math.sin(t*3+i);rr(dx-14,-40,28,len+40,14,CH);circ(dx,len,18,CH)}
 g.restore()}
function radar(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);rr(-20,0,40,220,10,'#7f8aa8');rr(-120,210,240,40,12,'#5c6684');g.rotate(Math.sin(t*1.2)*.6);g.beginPath();g.ellipse(0,-20,170,70,0,P,T2);g.fillStyle='#dfe7f5';g.fill();line([[0,-20],[0,-140]],'#7f8aa8',12);circ(0,-150,20,PK);
 g.restore();for(let k=0;k<3;k++){const r=((t*160+k*120)%360);A(1-r/360,()=>{g.beginPath();g.arc(x,y-150*s,r+40,-2.4,-.7);g.strokeStyle=CY;g.lineWidth=10;g.stroke()})}}
function magnetron(x,y,s,t,on=1){g.save();g.translate(x,y);g.scale(s,s);rr(-200,-170,400,340,40,'#9aa4bd');rr(-170,-140,340,280,30,'#5e6680');
 for(let i=0;i<8;i++){const a=i*T2/8;rr(Math.cos(a)*95-18,Math.sin(a)*95-18,36,36,8,'#c9824a')}circ(0,0,62,'#3a3f57');circ(0,0,34,mix('#3a3f57','#ff9a5a',on*(.6+.4*Math.sin(t*9))));
 for(let i=0;i<6;i++)rr(-210,-150+i*56,30,30,6,'#7a8399');rr(-30,170,60,60,10,'#7a8399');g.restore()}
function waves(x,y,t,n=4,c=CY,dir=1){for(let k=0;k<n;k++){const r=((t*200+k*90)%(n*90));A(1-r/(n*90),()=>{g.beginPath();for(let i=0;i<=40;i++){const yy=y-120+i*6,xx=x+dir*(r+20*Math.sin(i*.8+t*8));i?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.strokeStyle=c;g.lineWidth=9;g.lineCap='round';g.stroke()})}}
function kernel(x,y,s,pop,t,r){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);if(pop<=0){g.beginPath();g.ellipse(0,0,22,28,0,0,T2);g.fillStyle=YL;g.fill();A(.5,()=>circ(-6,-8,7,'#fff3a0'))}else{const k=Math.min(1,pop);for(let i=0;i<6;i++){const a=i*T2/6;circ(Math.cos(a)*26*k,Math.sin(a)*22*k,26*k,'#fffaf0')}circ(0,0,24*k,'#fff3d6');circ(8,6,10*k,'#ffd98a')}g.restore()}
function egg(x,y,s,t,shake,crack){g.save();g.translate(x,y);g.rotate(shake*.12*Math.sin(t*40));g.scale(s,s);
 if(crack<1){g.beginPath();g.ellipse(10,215,150,30,0,0,T2);g.fillStyle='#c98a5a66';g.fill();g.beginPath();g.ellipse(0,0,150,190,0,0,T2);g.fillStyle='#fff4e0';g.fill();g.strokeStyle='#b8743f';g.lineWidth=10;g.stroke();A(.5,()=>{g.beginPath();g.ellipse(-50,-70,40,60,-.4,0,T2);g.fillStyle='#ffffff';g.fill()});if(crack>0)line([[-140,-10],[-80,20],[-40,-20],[0,30],[50,-15],[90,25],[140,-10]].map(p=>[p[0]*crack,p[1]]),'#7a5a3a',8)}
 else{const k=E(t,0,.01);for(let i=0;i<10;i++){const a=i*T2/10;g.save();g.translate(Math.cos(a)*230,Math.sin(a)*200);g.rotate(a);g.beginPath();g.moveTo(-40,-30);g.lineTo(40,-20);g.lineTo(10,40);g.closePath();g.fillStyle='#fff4e0';g.fill();g.restore()}
  g.beginPath();g.ellipse(0,20,200,130,0,0,T2);g.fillStyle='#ffffffdd';g.fill();circ(0,10,80,YL);for(let i=0;i<8;i++){const a=i*T2/8;circ(Math.cos(a)*250,Math.sin(a)*190,24,YL)}}
 g.restore()}
function doc(x,y,s,stamp){g.save();g.translate(x,y);g.scale(s,s);rr(-230,-300,460,600,24,'#fffdf5');rr(-230,-300,460,90,24,VI);tx('PATENT',0,-255,60,{c:'#fff',f:"'Baloo Da 2'"});for(let i=0;i<7;i++)rr(-180,-160+i*55,i%3==2?220:360,20,10,'#d9d3e8');
 if(stamp>0){g.save();g.translate(110,190);g.rotate(-.3);g.scale(L(2,1,stamp),L(2,1,stamp));A(stamp,()=>{g.beginPath();g.arc(0,0,100,0,T2);g.strokeStyle=PK;g.lineWidth=14;g.stroke();tx('১৯৪৫',0,6,64,{c:PK})});g.restore()}g.restore()}
function oven(x,y,w,h,t,on){rr(x,y,w,h,w*.06,'#e8ecf4');rr(x+w*.06,y+h*.1,w*.62,h*.8,w*.04,'#2a3150');A(on,()=>{rr(x+w*.06,y+h*.1,w*.62,h*.8,w*.04,'#ffcf6a55');glow(x+w*.37,y+h*.5,w*.3,'#ffd98a',.8)});
 rr(x+w*.74,y+h*.12,w*.2,h*.76,w*.03,'#c7cedc');for(let i=0;i<3;i++)circ(x+w*.84,y+h*(.28+i*.2),w*.045,i==0?PK:'#8a93ab')}
function person(x,y,h,c){circ(x,y-h*.88,h*.11,c);rr(x-h*.15,y-h*.75,h*.3,h*.42,h*.1,c);rr(x-h*.13,y-h*.36,h*.11,h*.36,h*.05,c);rr(x+h*.02,y-h*.36,h*.11,h*.36,h*.05,c)}
function house(x,y,s,c,t,i){g.save();g.translate(x,y);g.scale(s,s);rr(-80,-60,160,120,10,c);g.beginPath();g.moveTo(-100,-55);g.lineTo(0,-140);g.lineTo(100,-55);g.closePath();g.fillStyle=PK;g.fill();rr(-55,-30,80,50,8,'#2a3150');A(.6+.4*Math.sin(t*4+i),()=>rr(-55,-30,80,50,8,'#ffd98a88'));g.restore()}
function bubble(x,y,w,h,c){rr(x,y,w,h,50,c);g.beginPath();g.moveTo(x+90,y+h-2);g.lineTo(x+70,y+h+70);g.lineTo(x+170,y+h-2);g.fillStyle=c;g.fill()}
function draw(t){
 // 1 hook: melting chocolate
 sc(t,-1,7.15,()=>{stripes('#ffb03a','#ffbf5c',t);for(const d of dots)circ(d[0],(d[1]+t*40*d[3])%H,d[2],'#ffd27a');
  choc(540,820,1.35,Math.max(.25,IO(t,0,3.5)),t);
  A(t<4.1?1:1-E(t,4.1,.3),()=>{rr(150,180,780,160,80,NV);tx('গলে গেল চকলেট!',540,265,84,{c:YL,s:Math.max(.9,pop(t,0,.5))})});
  A(E(t,4.15,.4),()=>{rr(190,140,700,250,40,CR);tx('১৯৪০-এর দশক',540,215,86,{c:PK,s:pop(t,4.15,.5)});tx('আমেরিকা',540,320,66,{c:NV})})});
 // 2 engineer + radar, self-taught
 sc(t,7.15,18.75,()=>{bg(lin('#1f2a6b','#3b3ea0'));for(const d of dots)circ(d[0],d[1],d[2]*.5,'#4b52b8');
  if(t<11.9){radar(540,860,1.6,t);A(E(t,7.2,.5),()=>{rr(150,170,780,150,75,CR);tx('পার্সি স্পেন্সার',540,250,84,{c:NV})});A(E(t,9.5,.5),()=>{rr(300,1180,480,110,55,CY);tx('রাডার',540,1238,70,{c:NV,s:pop(t,9.5,.5)})})}
  else{// school bag crossed, then books
   const p=pop(t,13.1,.5);g.save();g.translate(360,760);g.scale(p,p);rr(-150,-170,300,340,50,OR);rr(-100,-230,200,90,40,'#c9661e');rr(-110,-40,220,120,30,'#ffb066');tx('স্কুল',0,20,64,{c:NV});g.restore();
   if(t>14.2){const k=E(t,14.2,.4);line([[210,600],[L(210,510,k),L(600,920,k)]],PK,26);if(k>=1)line([[510,600],[L(510,210,E(t,14.6,.3)),L(600,920,E(t,14.6,.3))]],PK,26)}
   for(let i=0;i<5;i++){const b=pop(t,15.7+i*.25,.4);if(!b)continue;g.save();g.translate(780,1020-i*72);g.scale(b,b);rr(-150,-32,300,64,12,[GR,PK,YL,CY,VI][i]);rr(-150,-32,30,64,8,'#ffffff55');g.restore()}
   A(E(t,17.1,.4),()=>{circ(780,560,90,YL);tx('💡',780,560,100)});
   A(E(t,11.95,.4),()=>{rr(190,170,700,140,70,YL);tx('মজার ব্যাপার!',540,245,80,{c:NV,s:pop(t,11.95,.5)})})}});
 // 3 magnetron + melted pocket chocolate
 sc(t,18.75,30.95,()=>{bg(lin('#0f5560','#14818f'));for(const d of dots)circ(d[0],d[1],d[2]*.6,'#1d97a6');
  if(t<25.1){magnetron(330,820,1.05,t);waves(560,820,t,4,'#9ff4ff');
   // jacket pocket
   rr(640,560,380,640,40,'#3d4a8a');rr(680,820,300,300,30,'#2e3a75');const m=IO(t,22.5,2);g.save();g.beginPath();g.rect(640,560,380,700);g.clip();rr(740,700+m*40,160,180-m*60,14,CH);if(m>0){for(let i=0;i<3;i++){rr(760+i*50,840,24,60+m*(80+i*30),12,CH);circ(772+i*50,900+m*(80+i*30),16,CH)}}g.restore();rr(680,820,300,40,12,'#4b59a0');
   A(E(t,22.6,.4),()=>{rr(560,330,480,140,70,PK);tx('গলে গেছে!',800,405,76,{c:'#fff',s:pop(t,22.6,.5)})})}
  else{magnetron(540,760,1.5,t);waves(860,760,t,4,'#9ff4ff');waves(220,760,t,4,'#9ff4ff',-1);
   A(E(t,26.45,.4),()=>{rr(170,190,740,150,75,YL);tx('ম্যাগনেট্রন',540,270,92,{c:NV,s:pop(t,26.45,.5)})});
   A(E(t,28.95,.4),()=>{rr(150,1100,780,130,65,CR);tx('মাইক্রোওয়েভ তরঙ্গ',540,1168,70,{c:'#0f5560'})})}});
 // 4 curiosity: popcorn + egg
 sc(t,30.95,46.55,()=>{bg(lin('#ffe9d6','#ffc9a8'));for(let i=0;i<12;i++)circ(((i*211+t*20)%1300)-110,(i*331)%H,80+(i%3)*30,'#ffffff66');
  if(t<35.55){const p=pop(t,33.15,.5);A(1-E(t,33.0,.3),()=>{tx('🤷',540,780,260)});if(p){g.save();g.translate(540,780);g.scale(p,p);circ(0,0,250,VI);tx('?',0,10,330,{c:'#fff'});g.restore()}
   A(E(t,33.2,.4),()=>{rr(240,190,600,140,70,NV);tx('কৌতূহল!',540,265,90,{c:YL})})}
  else if(t<42.3){magnetron(240,800,.75,t);waves(420,800,t,3,VI);rr(520,960,460,40,12,'#c97a4a');
   for(const k of kern){const pp=t>40.4?E(t,40.4+k[3],.25):0;kernel(750+k[0]+(pp?k[2]*6:0),900+k[1]-pp*80,1.2,pp,t,k[2])}
   A(E(t,37.6,.4)*(1-E(t,40.4,.3)),()=>{rr(560,330,400,120,60,YL);tx('ভুট্টা',760,395,74,{c:NV})});
   A(E(t,40.6,.4),()=>{rr(470,300,560,150,75,PK);tx('পপকর্ন!',750,378,96,{c:'#fff',s:pop(t,40.6,.5)})})}
  else{magnetron(220,820,.7,t);waves(390,820,t,3,VI);const cr=t>45.5?1:IO(t,44.2,1.2)*.9;egg(720,840,1,t,t>44.1&&t<45.5?1:0,cr);
   A(E(t,42.4,.4),()=>{rr(560,300,360,120,60,NV);tx('ডিম',740,364,80,{c:YL})});
   A(E(t,45.5,.3),()=>{tx('ফাটাস!',540,1250,140,{c:PK,st:'#fff',sw:16,s:pop(t,45.5,.5)})})}});
 // 5 idea + patent + market
 sc(t,46.55,57.95,()=>{bg(lin('#2a1f6e','#4b36b0'));for(const d of dots)circ(d[0],d[1],d[2]*.5,'#5a46c4');
  if(t<50){const p=pop(t,46.6,.5);g.save();g.translate(540,760);g.scale(p,p);glow(0,0,380,'#fff1a8',.8);circ(0,-40,190,YL);rr(-80,140,160,90,20,'#c9ced9');tx('💡',0,-40,180);g.restore();A(E(t,47.6,.4),()=>{rr(170,1120,740,130,65,CR);tx('খাবার গরম! 🔥',540,1186,76,{c:NV})})}
  else if(t<54){doc(540,800,1.2,E(t,50.1,.4));}
  else{rr(140,560,800,560,40,'#f2f4fa');rr(140,560,800,120,40,PK);tx('নতুন!',540,620,74,{c:'#fff'});oven(260,730,560,330,t,1);A(E(t,56.2,.4),()=>{rr(300,280,480,170,85,YL);tx('১৯৪৭',540,366,120,{c:NV,s:pop(t,56.2,.5)})})}});
 // 6 huge first oven
 sc(t,57.95,66.0,()=>{bg(lin('#d6f3f6','#a6e1e8'));g.fillStyle='#6ab0bb';g.fillRect(0,1240,W,H-1240);
  const k=E(t,58,.8);g.save();g.translate(0,1240);g.scale(1,k);g.translate(0,-1240);rr(560,300,400,940,40,'#e8ecf4');rr(600,360,320,300,24,'#2a3150');A(.4+.3*Math.sin(t*5),()=>rr(600,360,320,300,24,'#ffcf6a66'));rr(600,700,320,30,10,'#c7cedc');for(let i=0;i<4;i++)rr(620+i*76,780,56,56,12,'#8a93ab');for(let i=0;i<5;i++)rr(600,880+i*60,320,30,10,'#d5dbe7');g.restore();
  A(E(t,59.3,.5),()=>{person(300,1240,900,'#3d4a8a');line([[470,300],[470,1240]],PK,8);line([[440,300],[500,300]],PK,8);line([[440,1240],[500,1240]],PK,8);tx('≈ মানুষের সমান',300,230,62,{c:NV})});
  A(E(t,61.7,.4),()=>{rr(40,1300,480,150,40,NV);tx('৩৪০ কেজি',280,1376,84,{c:YL,s:pop(t,61.7,.5)})});
  A(E(t,63.6,.4),()=>{g.save();g.translate(800,1376);g.rotate(-.08);rr(-240,-80,480,160,30,PK);circ(-200,0,20,'#fff');tx('$৫,০০০',20,6,96,{c:'#fff',s:pop(t,63.6,.5)});g.restore()})});
 // 7 countertop 1967 + homes
 sc(t,66.0,73.55,()=>{bg(lin('#fff3c4','#ffd36b'));
  if(t<70.25){g.fillStyle='#b5713f';g.fillRect(0,1060,W,H-1060);g.fillStyle='#c98250';g.fillRect(0,1040,W,40);const p=pop(t,66.1,.6);g.save();g.translate(540,860);g.scale(p,p);oven(-300,-180,600,360,t,.6);g.restore();
   A(E(t,68.1,.4),()=>{rr(300,300,480,170,85,NV);tx('১৯৬৭',540,386,120,{c:YL,s:pop(t,68.1,.5)})})}
  else{for(let i=0;i<12;i++){const x=150+(i%4)*260,y=520+Math.floor(i/4)*300;house(x,y,1.1*pop(t,70.3+i*.1,.4),['#7fc8f8','#9be3a5','#ffd6e0','#c8b6ff'][i%4],t,i)}}});
 // 8 chocolate -> microwave
 sc(t,73.55,77.9,()=>{stripes('#ff9ec0','#ffb3cf',t);const a=pop(t,73.6,.5),b=pop(t,75.6,.5);
  g.save();g.translate(300,780);g.scale(a*.6,a*.6);choc(0,0,1,.8,t);g.restore();tx('➜',540,760,150,{c:NV,a:E(t,74.6,.4)});if(b){g.save();g.translate(800,780);g.scale(b,b);oven(-190,-120,380,240,t,1);g.restore()}
  if(t>76.7){for(const c of conf){const y=(c[1]+t*160*(.5+c[3]))%H;g.save();g.translate(c[0],y);g.rotate(t*3+c[2]);rr(-8,-4,16,8,2,[YL,CY,'#fff',VI][Math.floor(c[3]*4)]);g.restore()}}});
 // 9 CTA
 sc(t,77.9,99,()=>{bg(VI);for(let k=0;k<6;k++){const r=((t*190+k*330)%1980);g.beginPath();g.arc(540,700,r,0,T2);g.strokeStyle='#7a5fff';g.lineWidth=90;g.stroke()}
  const p=pop(t,78,.55);g.save();g.translate(540,640);g.scale(p,p);bubble(-400,-260,800,440,'#ffffff');tx('আপনার বাসায়\nমাইক্রোওয়েভ\nআছে?',0,-40,80,{c:NV,lh:1.3});g.restore();
  if(t>80.35){const q=pop(t,80.35,.5);rr(540-300*q,1040-70*q,600*q,140*q,70*q,NV);tx('💬 কমেন্ট করুন',540,1046,70,{c:'#fff',s:q})}
  if(t>83.25){const q=pop(t,83.25,.5)*(1+.04*Math.sin(t*8));rr(540-280*q,1220-80*q,560*q,160*q,80*q,YL);tx('+ ফলো করুন',540,1228,88,{c:NV,s:q})}});
 const c=cap(t);if(c&&!(t>83.2)){const k=Math.max(.8,pop(t,c[0]-.06,.28));const one=c[1].length<16&&!c[1].includes('\n');tx(c[1],540,1500,one?104:76,{st:NV,sw:22,s:k,c:one?YL:'#fff',lh:1.22})}}
