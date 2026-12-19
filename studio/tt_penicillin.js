const W=1080,H=1920,DUR=84.7,FONT="'Baloo Da 2'";
const GR='#3fbf6a',DG='#1f6b45',CR='#fff8e8',NV='#0f2238',OR='#ff8a3d',YL='#ffd84d',PU='#7b5cff',RD='#ff5a5a',AQ='#5fd6e8';
const CAPS=[[0,'ভুলে ফেলে রাখা\nএকটা প্লেট,'],[1.9,'বদলে দিয়েছিল\nচিকিৎসার ইতিহাস!'],[4.5,'১৯২৮ সাল, লন্ডন।'],[7.1,'বিজ্ঞানী\nআলেকজান্ডার ফ্লেমিং,'],[9.1,'ব্যাকটেরিয়া নিয়ে\nগবেষণা করতেন।'],[11.2,'ছুটিতে যাওয়ার আগে,'],[12.6,'তিনি ব্যাকটেরিয়ার\nকয়েকটি প্লেট,'],[14.5,'টেবিলেই ফেলে\nরেখে যান।'],[16.2,'ছুটি থেকে ফিরে দেখলেন,'],[17.7,'একটি প্লেটে জন্মেছে\nসবুজ ছত্রাক।'],[20.8,'আর অবাক কাণ্ড!'],[22.3,'ছত্রাকের চারপাশের\nব্যাকটেরিয়াগুলো,'],[24.6,'মরে গেছে!'],[25.6,'ফ্লেমিং বুঝলেন,'],[26.9,'এই ছত্রাক এমন কিছু\nতৈরি করছে,'],[29.4,'যা ব্যাকটেরিয়া মারে।'],[30.9,'তিনি এর নাম দিলেন,'],[32.4,'পেনিসিলিন!'],[33.6,'কিন্তু গল্পের\nএখানেই শেষ নয়।'],[35.8,'প্রায় ১০ বছর,'],[37.1,'আবিষ্কারটি তেমন\nকাজে লাগেনি।'],[39.2,'পরে অক্সফোর্ডের বিজ্ঞানী,'],[40.5,'হাওয়ার্ড ফ্লোরি\nআর আর্নস্ট চেইন,'],[42.8,'একে ওষুধে\nপরিণত করেন।'],[44.8,'আর এখানে আরেকটা\nমজার মোড়!'],[47.0,'আমেরিকার এক বাজারে,'],[48.5,'পচে যাওয়া একটি খরমুজে\nপাওয়া গেল এমন ছত্রাক,'],[51.5,'যা অনেক বেশি পেনিসিলিন\nতৈরি করতে পারত।'],[54.0,'এর ফলে,'],[55.1,'বিপুল পরিমাণে ওষুধ\nবানানো সম্ভব হলো।'],[57.7,'১৯৪৫ সালে,'],[59.6,'ফ্লেমিং, ফ্লোরি আর চেইন,'],[62.1,'একসাথে পান\nনোবেল পুরস্কার।'],[64.6,'ফ্লেমিং পরে লিখেছিলেন,'],[66.3,'চিকিৎসাবিজ্ঞানে বিপ্লব\nঘটানোর কোনো পরিকল্পনা,'],[69.2,'তাঁর ছিল না।'],[70.3,'একটা ভুল,\nআর একটু কৌতূহল,'],[72.7,'বাঁচিয়েছে অগণিত\nমানুষের জীবন।'],[75.1,'আপনার জীবনে কোনো ভুল কি\nকখনো ভালো কিছু এনেছে?'],[79.1,'কমেন্টে লিখুন।'],[80.3,'এমন আরও গল্পের জন্য,'],[81.9,'ফলো করুন।']];
const q0=R(23),bac=[...Array(120)].map(()=>{const a=q0()*T2,r=40+q0()*300;return[Math.cos(a)*r,Math.sin(a)*r,q0()*9,q0()]}),dots=[...Array(80)].map(()=>[q0()*W,q0()*H,3+q0()*9,q0()]),conf=[...Array(70)].map(()=>[q0()*W,q0()*H,q0()*9,q0()]);
function sc(t,a,b,f){if(t>=a&&t<b)f(t-a)}
function grid(c1,c2,s=90){bg(c1);for(let x=0;x<W;x+=s)line([[x,0],[x,H]],c2,3);for(let y=0;y<H;y+=s)line([[0,y],[W,y]],c2,3)}
function mold(x,y,r,t,c=GR){if(r<=0)return;for(let i=0;i<9;i++){const a=i*T2/9+t*.1,rr2=r*(.55+.12*Math.sin(i*3.1));circ(x+Math.cos(a)*r*.45,y+Math.sin(a)*r*.45,rr2,i%2?c:mix(c,'#ffffff',.25))}circ(x,y,r*.6,mix(c,'#ffffff',.4));for(let i=0;i<14;i++){const a=i*T2/14;circ(x+Math.cos(a)*r*.3,y+Math.sin(a)*r*.3,r*.06,'#e9ffd9')}}
function dish(x,y,r,t,m,kill,hl){g.save();g.translate(x,y);circ(0,0,r+18,'#d9f1f7');circ(0,0,r,'#f6e7b5');g.beginPath();g.arc(0,0,r,0,T2);g.clip();
 for(const b of bac){const bx=b[0]*r/340,by=b[1]*r/340;const dist=Math.hypot(bx-r*.25,by+r*.15);const dead=kill>0&&dist<r*.25+r*.55*kill;A(dead?.25:1,()=>{g.save();g.translate(bx,by);g.rotate(b[2]);rr(-r*.04,-r*.016,r*.08,r*.032,r*.016,dead?'#b9a07a':(hl?'#d4508a':'#e0a23a'));g.restore()})}
 if(kill>0)A(.55,()=>{g.beginPath();g.arc(r*.25,-r*.15,r*.25+r*.55*kill,0,T2);g.strokeStyle='#ffffffaa';g.lineWidth=6;g.setLineDash([16,14]);g.stroke();g.setLineDash([])});
 mold(r*.25,-r*.15,r*.22*m,t);g.restore();g.beginPath();g.arc(x,y,r+18,0,T2);g.strokeStyle='#ffffff';g.lineWidth=10;g.stroke();A(.5,()=>{g.beginPath();g.ellipse(x-r*.5,y-r*.55,r*.3,r*.1,-.6,0,T2);g.fillStyle='#ffffff';g.fill()})}
function flask(x,y,s,c,lv){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(-30,-160);g.lineTo(-30,-60);g.lineTo(-110,90);g.quadraticCurveTo(-120,120,-90,120);g.lineTo(90,120);g.quadraticCurveTo(120,120,110,90);g.lineTo(30,-60);g.lineTo(30,-160);g.closePath();g.fillStyle='#e8f7ff';g.fill();
 g.save();g.clip();rr(-130,120-170*lv,260,200,0,c);g.restore();rr(-42,-180,84,26,10,'#c7dbe6');g.restore()}
function melon(x,y,s,t,moldy){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.ellipse(0,0,230,190,0,0,T2);g.fillStyle='#e8b25a';g.fill();
 g.strokeStyle='#cf9440';g.lineWidth=7;for(let i=-4;i<=4;i++){g.beginPath();g.ellipse(i*42,0,18,180-Math.abs(i)*22,0,0,T2);g.stroke()}
 for(let i=0;i<26;i++){const a=i*2.4,r=40+(i*37)%150;line([[Math.cos(a)*r,Math.sin(a)*r*.8],[Math.cos(a)*r+14,Math.sin(a)*r*.8+8]],'#f6d79a',5)}
 if(moldy){const p=moldy;mold(70,-60,70*p,t,'#66c96f');mold(-90,40,46*p,t+2,'#8ad68a');mold(10,90,34*p,t+4,'#66c96f')}
 rr(-12,-205,24,40,8,'#7a5a2a');g.restore()}
function tank(x,y,s,c,t){g.save();g.translate(x,y);g.scale(s,s);rr(-90,-220,180,380,50,'#c9d6e0');rr(-70,-190,140,320,40,'#a9bccb');rr(-70,-190+320*(1-.6),140,320*.6,40,c);for(let i=0;i<5;i++){const u=((t*.6+i/5)%1);circ(-30+i*15,130-u*180,8,'#ffffffaa')}rr(-110,150,220,30,10,'#7d8f9c');g.restore()}
function vial(x,y,s,c){g.save();g.translate(x,y);g.scale(s,s);rr(-22,-70,44,110,14,'#eaf8ff');rr(-22,-10,44,50,12,c);rr(-26,-84,52,24,8,'#3d5a80');g.restore()}
function medal(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(-90,-330);g.lineTo(-20,-110);g.lineTo(20,-110);g.lineTo(90,-330);g.lineTo(40,-330);g.lineTo(0,-200);g.lineTo(-40,-330);g.closePath();g.fillStyle='#2f5fd0';g.fill();
 circ(0,0,190,'#d9a521');circ(0,0,160,'#f2c845');g.save();g.rotate(t*.3);for(let i=0;i<12;i++){g.rotate(T2/12);rr(-6,-150,12,26,4,'#e0b030')}g.restore();
 g.beginPath();g.moveTo(0,-90);for(let i=1;i<=10;i++){const a=-P/2+i*P/5,r=i%2?40:90;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fillStyle='#fff4c2';g.fill();
 A(.6,()=>{g.beginPath();g.ellipse(-70,-80,40,14,-.7,0,T2);g.fillStyle='#ffffff';g.fill()});g.restore()}
function bubble(x,y,w,h,c){rr(x,y,w,h,50,c);g.beginPath();g.moveTo(x+90,y+h-2);g.lineTo(x+70,y+h+70);g.lineTo(x+170,y+h-2);g.fillStyle=c;g.fill()}
function draw(t){
 // 1. hook: big dish with growing mold
 sc(t,-1,7.1,()=>{bg(lin('#1c3d5a','#0f2238'));for(const d of dots)circ(d[0],(d[1]+t*30*d[3])%H,d[2],'#2b5878');
  const m=Math.max(.55,E(t,0,2.2));dish(540,800,380,t,m,cl((t-1)/4),0);
  A(t<4.4?1:1-E(t,4.4,.4),()=>{rr(150,190,780,150,75,YL);tx('ভুলের প্লেট!',540,270,96,{c:NV,s:Math.max(.92,pop(t,0,.5))})});
  A(E(t,4.5,.5),()=>{rr(170,170,740,190,40,CR);tx('১৯২৮',400,268,120,{c:RD,s:pop(t,4.5,.5)});line([[560,200],[560,330]],'#d8c9a8',6);tx('লন্ডন',740,268,96,{c:NV})})});
 // 2. lab bench, plates left behind
 sc(t,7.1,16.2,s=>{bg(lin('#cfeef5','#a7dbe6'));g.fillStyle='#7a5536';g.fillRect(0,1180,W,H-1180);g.fillStyle='#8f6644';g.fillRect(0,1150,W,60);for(let i=0;i<9;i++)line([[i*140,1210],[i*140-40,H]],'#6d4a2e',5);
  // shelf with flasks
  rr(60,330,960,24,8,'#8f6644');flask(220,320,.9,'#8ad6ff',.5);flask(420,320,.7,'#ffb3cf',.6);flask(860,320,.8,'#b6f09a',.45);
  // microscope
  g.save();g.translate(930,1150);rr(-110,-20,220,30,10,'#41546b');rr(-30,-300,50,290,16,'#5a6f8a');g.save();g.rotate(-.35);rr(-40,-420,60,200,20,'#2d3f55');g.restore();circ(0,-140,40,'#41546b');g.restore();
  // plates on bench
  for(let i=0;i<4;i++){const p=pop(t,12.7+i*.25,.45);if(!p)continue;g.save();g.translate(110+i*118,1130);g.scale(p,p);g.beginPath();g.ellipse(0,0,66,24,0,0,T2);g.fillStyle='#d9f1f7';g.fill();g.beginPath();g.ellipse(0,-4,56,18,0,0,T2);g.fillStyle='#f6e7b5';g.fill();g.restore()}
  // window clock-like calendar
  A(E(t,7.2),()=>{rr(150,460,360,300,30,'#ffffff');rr(150,460,360,80,30,RD);tx('ব্যাকটেরিয়া',330,640,58,{c:NV});tx('গবেষণা',330,710,50,{c:'#556'})});
  // suitcase leaves
  A(E(t,11.2,.5),()=>{const x=L(640,1300,IO(t,14.6,1.8));g.save();g.translate(x,1040);rr(-120,-90,240,170,24,OR);rr(-50,-125,100,40,14,'#a2501d');rr(-120,-20,240,16,0,'#a2501d');g.restore();A(1-E(t,14.6,.6),()=>tx('ছুটি!',640,880,84,{c:RD,s:pop(t,11.2,.5)}))})});
 // 3. dish close-up: mold and dead bacteria
 sc(t,16.2,33.6,s=>{bg(lin('#163a2a','#0d2219'));for(const d of dots)circ(d[0],d[1],d[2],'#1f4c37');
  const m=E(t,17.7,2.4),k=IO(t,22.3,3);dish(540,760,400,t,m,k,t>22.3&&t<25);
  A(E(t,17.9,.5)*(1-E(t,20.6,.3)),()=>{rr(260,150,560,120,60,GR);tx('সবুজ ছত্রাক',540,214,74,{c:'#fff'})});
  A(win(t,20.8,25.6,.3),()=>{rr(240,140,600,140,70,YL);tx('অবাক কাণ্ড!',540,212,84,{c:NV,s:pop(t,20.8,.5)})});
  A(E(t,24.6,.4)*(1-E(t,25.5,.3)),()=>{rr(820,1110,220,110,55,RD);tx('মৃত',930,1168,70,{c:'#fff'})});
  A(win(t,25.6,32.3,.3),()=>{rr(150,140,780,140,70,'#ffffff22');tx('ছত্রাক → ব্যাকটেরিয়া ✕',540,212,70,{c:CR})});
  if(t>32.3){const p=pop(t,32.3,.55);g.save();g.translate(540,215);g.scale(p,p);rr(-330,-90,660,180,90,YL);tx('পেনিসিলিন',0,8,104,{c:NV});g.restore()}});
 // 4. ten years wait -> Oxford lab
 sc(t,33.6,44.8,s=>{bg(lin('#2a2160','#3d2f8f'));for(const d of dots)circ(d[0],d[1],d[2]*.6,'#4a3ca8');
  if(t<39.2){const k=IO(t,35.8,3.2);const x0=170,x1=910;line([[x0,820],[x1,820]],'#ffffff55',14);line([[x0,820],[L(x0,x1,k),820]],YL,14);circ(x0,820,30,YL);circ(L(x0,x1,k),820,26,'#fff');
   tx('১৯২৮',x0,920,64,{c:CR});A(E(t,38),()=>tx('১৯৪০',x1,920,64,{c:CR}));
   A(E(t,35.8,.4),()=>{tx('প্রায় ১০ বছর',540,640,100,{c:'#fff',s:pop(t,35.8,.5)})});
   A(E(t,37.1,.4),()=>{for(let i=0;i<5;i++){const a=t*2+i;circ(540+Math.cos(a)*60,460+Math.sin(a)*60,12,'#ffffff88')}tx('⏳',540,460,100)});
   A(1-E(t,35.7,.3),()=>tx('গল্প বাকি...',540,600,110,{c:YL,s:Math.max(.8,pop(t,33.6,.5))}))}
  else{rr(80,1150,920,40,10,'#6a58c8');flask(260,1140,1.1,YL,.3+.4*IO(t,42.8,1.5));flask(540,1140,1.25,'#ffcf5a',.3+.5*IO(t,43,1.5));flask(820,1140,1.1,YL,.3+.4*IO(t,43.2,1.5));
   A(E(t,39.2,.5),()=>{rr(200,200,680,140,70,'#ffffff');tx('অক্সফোর্ড',540,272,88,{c:PU})});
   A(E(t,40.5,.5),()=>{rr(110,400,410,110,55,YL);tx('ফ্লোরি',315,458,70,{c:NV});rr(560,400,410,110,55,YL);tx('চেইন',765,458,70,{c:NV})});
   A(E(t,42.8,.5),()=>{for(let i=0;i<3;i++){const p=pop(t,42.9+i*.2,.45);vial(330+i*210,700,1.6*p,'#ffcf5a')}})}});
 // 5. cantaloupe twist -> mass production
 sc(t,44.8,57.7,s=>{bg(lin('#ffe7c2','#ffc98a'));
  if(t<54){g.fillStyle='#a8683c';g.fillRect(0,1000,W,H-1000);for(let i=0;i<8;i++)rr(i*150-20,960,130,60,14,['#e85a4f','#3fbf6a','#ffd84d','#ff8a3d'][i%4]);
   // market awning
   for(let i=0;i<9;i++){g.beginPath();g.moveTo(i*130-20,120);g.lineTo(i*130+110,120);g.lineTo(i*130+110,260);g.quadraticCurveTo(i*130+45,320,i*130-20,260);g.closePath();g.fillStyle=i%2?'#ffffff':RD;g.fill()}
   A(E(t,44.9,.5)*(1-E(t,46.9,.3)),()=>{rr(170,400,740,150,75,PU);tx('মজার মোড়!',540,478,96,{c:'#fff',s:pop(t,44.9,.5)})});
   A(E(t,47,.5),()=>{rr(260,380,560,120,60,NV);tx('বাজার',540,442,80,{c:YL})});
   melon(540,780,1.2*Math.max(.3,pop(t,47.2,.6)),t,E(t,48.6,1.6));
   A(E(t,51.5,.5),()=>{rr(620,1080,400,130,65,GR);tx('বেশি পেনিসিলিন',820,1146,56,{c:'#fff'});tx('↑',560,1140,140,{c:GR,s:pop(t,51.6,.5)})})}
  else{bg(lin('#d9ecf5','#a9cfe0'));g.fillStyle='#6f8796';g.fillRect(0,1150,W,H-1150);for(let i=0;i<3;i++)tank(220+i*320,840,1.25*Math.max(.3,pop(t,54+i*.25,.5)),'#ffcf5a',t);
   const vk=E(t,55.1,1.6);for(let i=0;i<14;i++){const x=((i*90+t*180)%1260)-90;A(vk,()=>vial(x,1260+(i%2)*40,1,i%2?'#ffcf5a':'#ffb347'))}
   A(E(t,55.2,.5),()=>{rr(170,190,740,140,70,NV);tx('বিপুল পরিমাণে ওষুধ',540,262,74,{c:YL})})}});
 // 6. Nobel 1945
 sc(t,57.7,64.6,s=>{bg(lin('#13204a','#1f3a7a'));for(const c of conf){const y=(c[1]+t*160*(.5+c[3]))%H;g.save();g.translate(c[0],y);g.rotate(t*3+c[2]);rr(-8,-4,16,8,2,[YL,AQ,'#ff7ab8','#fff'][Math.floor(c[3]*4)]);g.restore()}
  medal(540,820,1.25*Math.max(.3,pop(t,57.8,.7)),t);A(E(t,57.7,.4),()=>tx('১৯৪৫',540,300,150,{c:YL,s:pop(t,57.8,.5)}));
  A(E(t,59.6,.4),()=>{['ফ্লেমিং','ফ্লোরি','চেইন'].forEach((n,i)=>{const p=pop(t,59.7+i*.45,.45);if(!p)return;rr(55+i*335-0,1110,300,110,55,'#ffffff');tx(n,205+i*335,1168,62,{c:NV,s:p})})});
  A(E(t,62.1,.4),()=>{rr(240,1265,600,110,55,YL);tx('নোবেল পুরস্কার',540,1321,66,{c:NV})})});
 // 7. quote and lesson
 sc(t,64.6,75.1,s=>{bg(lin('#fff1dc','#ffd8b0'));for(let i=0;i<12;i++)circ(((i*211+t*20)%1300)-110,(i*331)%H,80+(i%3)*30,'#ffffff55');
  if(t<70.3){const k=E(t,64.7,.6);g.save();g.translate(540,720);g.rotate(L(.1,-.02,k));g.scale(L(.7,1,k),L(.7,1,k));rr(-420,-330,840,620,30,'#fffdf6');rr(-420,-330,840,90,30,'#3d5a80');tx('ফ্লেমিং লিখেছিলেন',0,-285,54,{c:'#fff'});tx('“',-330,-150,200,{c:'#c9b893'});
    A(E(t,66.3,.5),()=>tx('বিপ্লব ঘটানোর\nপরিকল্পনা\nছিল না',0,40,80,{c:NV,lh:1.3}));g.restore()}
  else{const a=pop(t,70.4,.5),b=pop(t,71.5,.5);g.save();g.translate(290,640);g.scale(a,a);circ(0,0,170,RD);tx('ভুল',0,8,96,{c:'#fff'});g.restore();if(b){tx('+',540,650,140,{c:NV});g.save();g.translate(790,640);g.scale(b,b);circ(0,0,170,PU);tx('কৌতূহল',0,8,74,{c:'#fff'});g.restore()}
   if(t>72.7){const p=pop(t,72.8,.5);tx('=',540,900,140,{c:NV});for(let i=0;i<9;i++){const x=200+(i%5)*170,y=1060+Math.floor(i/5)*150;heart(x+(i>4?85:0),y+8*Math.sin(t*4+i),60*pop(t,72.9+i*.08,.4),RD)}}}});
 // 8. CTA
 sc(t,75.1,99,s=>{bg(GR);for(let k=0;k<6;k++){const r=((t*190+k*330)%1980);g.beginPath();g.arc(540,700,r,0,T2);g.strokeStyle='#52cf7c';g.lineWidth=90;g.stroke()}
  const p=pop(t,75.2,.55);g.save();g.translate(540,640);g.scale(p,p);bubble(-400,-260,800,440,'#ffffff');tx('আপনার কোনো ভুল\nকি ভালো কিছু\nএনেছে?',0,-40,76,{c:NV,lh:1.3});g.restore();
  if(t>79.1){const q=pop(t,79.1,.5);rr(540-300*q,1040-70*q,600*q,140*q,70*q,NV);tx('💬 কমেন্ট করুন',540,1046,70,{c:'#fff',s:q})}
  if(t>81.9){const q=pop(t,81.9,.5)*(1+.04*Math.sin(t*8));rr(540-280*q,1220-80*q,560*q,160*q,80*q,YL);tx('+ ফলো করুন',540,1228,88,{c:NV,s:q})}});
 const c=cap(t);if(c&&!(t>81.8)&&!(t>32.3&&t<33.6)){const k=Math.max(.8,pop(t,c[0]-.06,.28));const one=c[1].length<16&&!c[1].includes('\n');tx(c[1],540,1500,one?104:76,{st:NV,sw:22,s:k,c:one?YL:'#fff',lh:1.22})}}
