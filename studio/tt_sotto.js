const W=1080,H=1920,DUR=67.4,FONT="'Baloo Da 2'",AR="Amiri";
const NV='#14213d',YL='#ffd84a',GR='#1fa463',RD='#e8434f',SK='#4fc3f7';
const CAPS=[[0,'একটা ছোট্ট মিথ্যা,'],[1.8,'আপনাকে কোথায়\nনিয়ে যায়?'],[3.5,'আর একটা\nসত্য কথা?'],[5.64,'নবীজি (সা.)\nবলেছেন,'],[7.4,'সত্য মানুষকে,'],[8.83,'ভালো কাজের\nপথ দেখায়।'],[10.7,'আর ভালো কাজ,'],[11.86,'জান্নাতের\nপথ দেখায়।'],[13.67,'মানুষ সত্য\nবলতে থাকে,'],[15.36,'একসময় আল্লাহর কাছে,\nতাকে সত্যবাদী\nলেখা হয়।'],[18.77,'আর মিথ্যা,'],[19.86,'মানুষকে পাপের\nপথ দেখায়।'],[22.05,'আর পাপ,'],[23.03,'জাহান্নামের\nপথ দেখায়।'],[24.84,'মানুষ মিথ্যা\nবলতে থাকে,'],[26.61,'একসময় আল্লাহর কাছে,\nতাকে মিথ্যাবাদী\nলেখা হয়।'],[29.86,'হাদিসটি আছে,'],[31.05,'সহীহ বুখারী আর\nসহীহ মুসলিমে।'],[33.44,'খেয়াল করুন,\nএই পথ একদিনে\nতৈরি হয় না।'],[36.53,'প্রতিদিনের ছোট ছোট\nকথায় তৈরি হয়।'],[39.04,'দোকানে ভুল করে\nবেশি টাকা ফেরত পেলে,'],[41.53,'ফিরিয়ে দিন।'],[42.58,'কাজে দেরি হলে,'],[43.86,'মিথ্যা অজুহাত\nদেবেন না।'],[45.7,'ভুল করলে,'],[46.78,'সোজা বলুন,'],[47.83,'আমার ভুল\nহয়েছে।'],[49.3,'আর বাবা-মাকে,'],[50.5,'সবসময়\nসত্য বলুন।'],[52.47,'সত্য বলাটা,\nপ্রথমে কঠিন লাগে।'],[55.18,'কিন্তু চেষ্টা করলে,'],[56.51,'এটা অভ্যাস\nহয়ে যায়।'],[58.0,'তাই আজ থেকেই\nচেষ্টা করুন,'],[59.63,'একটা মিথ্যাও না।'],[60.89,'সত্য বলা আপনার কাছে\nকখন সবচেয়ে\nকঠিন লাগে?'],[64.23,'কমেন্টে লিখুন।']];
const q=R(1222),st=[...Array(160)].map(()=>[q()*W,q()*H,1+q()*3,q()*9]),fl=[...Array(60)].map(()=>[q(),q(),q()]),dr=[...Array(260)].map(()=>[q()*W,q()*H,q()]);
function sc(t,a,b,f){if(t>=a&&t<b){g.save();const k=1+.035*(1-E(t,a,.5));if(a>0){g.translate(540,960);g.scale(k,k);g.translate(-540,-960)}f(t-a,t);g.restore();const w=a>0?1-cl((t-a)/.18):0;if(w>0)A(w*.5,()=>bg('#ffffff'))}}
function tag(s,x,y,w,h,bgc,c,z,k=1){if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);rr(-w/2,-h/2,w,h,h/2,bgc);tx(s,0,4,z,{c});g.restore()}
function star8(x,y,r,c,rot=0){g.save();g.translate(x,y);g.rotate(rot);for(let i=0;i<2;i++){g.rotate(P/4);g.fillStyle=c;g.fillRect(-r*.7,-r*.7,r*1.4,r*1.4)}g.restore()}
// winding path from bottom to a vanishing point; k = how much of it is lit
function path(vx,vy,c1,c2,k,t,glowc){g.beginPath();g.moveTo(170,H+20);g.bezierCurveTo(300,1600,vx-140,1250,vx-10,vy);g.lineTo(vx+10,vy);g.bezierCurveTo(vx+20,1250,860,1600,910,H+20);g.closePath();g.fillStyle=lin(c1,c2,vy,H);g.fill();
 if(glowc)for(let i=0;i<9;i++){const u=i/9;if(u>k)break;const y=L(H-60,vy+40,Math.pow(u,.8)),w=L(1,.15,u);const x=L(540,vx,u)+Math.sin(u*5)*60*(1-u);g.save();g.translate(x,y);g.scale(w,w*.55);circ(0,0,60,glowc);g.restore()}}
function gate(x,y,s,t,k){g.save();g.translate(x,y);g.scale(s,s);glow(0,-150,520,'#fff3c0',.95*k);g.globalAlpha*=k;g.beginPath();g.moveTo(-150,0);g.lineTo(-150,-210);g.quadraticCurveTo(-150,-330,0,-380);g.quadraticCurveTo(150,-330,150,-210);g.lineTo(150,0);g.closePath();g.fillStyle='#fff8dc';g.fill();g.lineWidth=18;g.strokeStyle='#e5b53a';g.stroke();
 g.beginPath();g.moveTo(-100,0);g.lineTo(-100,-200);g.quadraticCurveTo(-100,-290,0,-325);g.quadraticCurveTo(100,-290,100,-200);g.lineTo(100,0);g.closePath();g.fillStyle=lin('#fffbe8','#ffe08a',-320,0);g.fill();star8(0,-250,34,'#e5b53a',t*.3);
 for(let i=0;i<10;i++){const a=i*T2/10+t*.4;circ(Math.cos(a)*230,-170+Math.sin(a)*230,10,'#fff')}g.restore()}
function bush(x,y,s,c,fc){g.save();g.translate(x,y);g.scale(s,s);for(const p of[[-60,0,60],[0,-30,72],[60,0,60]])circ(p[0],p[1],p[2],c);if(fc)for(let i=0;i<6;i++)circ(-70+i*28,-30+Math.sin(i*2)*30,12,fc);g.restore()}
function thorn(x,y,s,c){g.save();g.translate(x,y);g.scale(s,s);line([[0,0],[10,-120],[-20,-220],[6,-300]],c,12);for(let i=0;i<6;i++){const yy=-40-i*45,d=i%2?1:-1;g.beginPath();g.moveTo(4,yy);g.lineTo(4+d*46,yy-14);g.lineTo(4,yy-22);g.fillStyle=c;g.fill()}g.restore()}
function bubble(x,y,w,h,c,tail=1){rr(x-w/2,y-h/2,w,h,50,c);g.beginPath();g.moveTo(x-40*tail,y+h/2-4);g.lineTo(x-90*tail,y+h/2+70);g.lineTo(x+30*tail,y+h/2-4);g.fillStyle=c;g.fill()}
function note(x,y,r,c){g.save();g.translate(x,y);g.rotate(r);rr(-120,-60,240,120,12,c);g.strokeStyle='#ffffffaa';g.lineWidth=5;g.strokeRect(-104,-46,208,92);circ(0,0,30,'#ffffff55');tx('৳',0,4,56,{c:'#ffffff'});g.restore()}
function clock(x,y,r,t){circ(x,y,r+18,'#ffffff');circ(x,y,r,'#fff7e6');for(let i=0;i<12;i++){const a=i*T2/12;circ(x+Math.cos(a)*r*.82,y+Math.sin(a)*r*.82,8,NV)}line([[x,y],[x+Math.cos(t*2-P/2)*r*.7,y+Math.sin(t*2-P/2)*r*.7]],RD,12);line([[x,y],[x+Math.cos(t*.2-P/2)*r*.5,y+Math.sin(t*.2-P/2)*r*.5]],NV,16);circ(x,y,14,NV)}
function house(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);rr(-220,-260,440,260,10,'#f4d6a8');g.beginPath();g.moveTo(-270,-250);g.lineTo(0,-450);g.lineTo(270,-250);g.closePath();g.fillStyle='#c2553a';g.fill();rr(-50,-150,100,150,8,'#7a3f26');for(const wx of[-150,150]){rr(wx-50,-210,100,90,8,'#ffd860');glow(wx,-165,140,'#ffe9a0',.6+.2*Math.sin(t*2));line([[wx,-210],[wx,-120]],'#c2553a',6);line([[wx-50,-165],[wx+50,-165]],'#c2553a',6)}g.restore()}
function tick(x,y,s,c){g.save();g.translate(x,y);g.scale(s,s);circ(0,0,70,c);line([[-32,2],[-8,28],[36,-26]],'#fff',18);g.restore()}
function cross(x,y,s){g.save();g.translate(x,y);g.scale(s,s);circ(0,0,70,RD);line([[-28,-28],[28,28]],'#fff',18);line([[28,-28],[-28,28]],'#fff',18);g.restore()}
function sprout(x,y,k,t){g.save();g.translate(x,y);const h=L(60,520,k);line([[0,0],[Math.sin(t)*6,-h]],'#3c8f3c',L(10,34,k));const lv=Math.floor(L(1,7,k));for(let i=0;i<lv;i++){const yy=-h*(.25+i*.11),d=i%2?1:-1;g.save();g.translate(0,yy);g.rotate(d*.7+Math.sin(t+i)*.06);g.beginPath();g.ellipse(d*L(30,70,k),0,L(30,80,k),L(14,32,k),0,0,T2);g.fillStyle=i%2?'#4cbf56':'#2fa047';g.fill();g.restore()}if(k>.8)A((k-.8)*5,()=>{for(let i=0;i<5;i++)circ(Math.cos(i*1.3)*90,-h-10+Math.sin(i*2.1)*60,22,'#ff7aa8')});g.restore()}
function sky(c1,c2){g.fillStyle=lin(c1,c2,0,H);g.fillRect(-60,-60,W+120,H+120)}
function hills(y,c,a=60,ph=0){g.beginPath();g.moveTo(-60,H+60);for(let x=-60;x<=W+60;x+=12)g.lineTo(x,y-a*Math.sin(x/220+ph)-a*.4*Math.sin(x/90+ph*2));g.lineTo(W+60,H+60);g.fillStyle=c;g.fill()}
function draw(t){
 // 1. fork: bright path vs stormy path
 sc(t,0,5.64,(u,t)=>{g.save();g.beginPath();g.rect(-60,-60,W/2+60,H+120);g.clip();sky('#3a3a6a','#6a4a7a');hills(1150,'#3e3260',50,1);A(.5,()=>{g.strokeStyle='#c9c9ff66';g.lineWidth=3;g.beginPath();for(const d of dr){const y=(d[1]+t*1500)%H;g.moveTo(d[0]*.5,y);g.lineTo(d[0]*.5-8,y+40)}g.stroke()});thorn(150,1250,1,'#231a33');g.restore();
  g.save();g.beginPath();g.rect(W/2,-60,W/2+60,H+120);g.clip();sky('#4fc3f7','#fff2b0');glow(860,420,420,'#fff6c0',.9);circ(860,420,90,'#fffbe0');hills(1150,'#5bc25a',50,2);bush(900,1240,.9,'#3aa64a','#ff8fb8');g.restore();
  // diverging paths
  g.beginPath();g.moveTo(380,H+20);g.quadraticCurveTo(540,1500,540,1250);g.quadraticCurveTo(540,1500,700,H+20);g.fillStyle='#e9d6b0';g.fill();
  g.beginPath();g.moveTo(540,1260);g.quadraticCurveTo(420,1150,240,1080);g.lineTo(270,1070);g.quadraticCurveTo(450,1140,540,1240);g.fillStyle='#4a3a5a';g.fill();
  g.beginPath();g.moveTo(540,1260);g.quadraticCurveTo(660,1150,840,1080);g.lineTo(810,1070);g.quadraticCurveTo(630,1140,540,1240);g.fillStyle='#ffe7a8';g.fill();
  rr(530,980,20,300,8,'#7a4a2a');g.save();g.translate(540,1010);rr(-250,-50,220,90,14,'#5a3a6a');rr(30,-50,220,90,14,GR);tx('মিথ্যা',-140,0,54,{c:'#fff'});tx('সত্য',140,0,54,{c:'#fff'});g.restore();
  tx('কোন পথে যাবেন?',540,330,96,{st:NV,sw:26,c:'#fff'});A(u>3.4?pop(t,3.5,.5):0,()=>tx('?',540,620,260,{c:YL,st:NV,sw:30,r:Math.sin(t*3)*.08}))});
 // 2. truth path up to a glowing gate, hadith card
 sc(t,5.64,18.77,(u,t)=>{sky('#3fb2f0','#fff1c8');glow(540,520,800,'#fff4c8',.7);hills(1000,'#9bd77a',40,.5);hills(1120,'#5cbf5a',50,2.2);
  path(540,960,'#fff1c8','#f2c97a',cl((u-1.6)/10),t,'#ffffff88');for(const f of fl){if(f[1]<.5)continue;bush(f[0]<.5?L(60,330,f[0]*2):L(760,1020,f[0]*2-1),L(1150,1850,f[2]),.6+f[2]*.5,'#3aa64a',f[1]>.75?'#ff8fb8':'#ffe066')}
  gate(540,960,.85,t,E(t,11.9,1));
  const p=E(t,7.3,.5);A(p,()=>{rr(70,150,940,500,50,'#fffdf2ee');g.strokeStyle='#e5b53a';g.lineWidth=7;g.beginPath();g.roundRect(92,172,896,456,36);g.stroke();
   tx('إِنَّ الصِّدْقَ يَهْدِي إِلَى الْبِرِّ،\nوَإِنَّ الْبِرَّ يَهْدِي إِلَى الْجَنَّةِ',540,340,72,{f:AR,c:'#16325c',dir:'rtl',lh:1.9});
   tag('সহীহ বুখারী ৬০৯৪ · সহীহ মুসলিম ২৬০৭',540,560,800,84,GR,'#fff',44)});
  if(t>15.36){const k=pop(t,15.5,.6);g.save();g.translate(540,880);g.scale(k,k);rr(-200,-70,400,140,30,'#ffffff');tx('সত্যবাদী',0,6,74,{c:GR});tick(230,-40,.6,GR);g.restore()}});
 // 3. lie path down into a storm
 sc(t,18.77,29.86,(u,t)=>{sky('#2c2752','#5a3d6e');for(let i=0;i<5;i++){const x=((i*260+t*30)%1400)-200;A(.9,()=>{for(const p of[[-90,0,70],[0,-30,90],[90,0,70]])circ(x+p[0],230+i%2*130+p[1],p[2],'#463c6e')})}
  const fl2=(Math.sin(t*9)>.97)?1:0;if(fl2)A(.25,()=>bg('#d8d0ff'));
  hills(1100,'#3a2f55',60,1.3);hills(1250,'#2c2440',50,3);
  path(540,1060,'#5a4a6a','#3a2c48',cl((u-1)/9),t,'#ff5a6a44');for(let i=0;i<6;i++)thorn(i<3?90+i*120:690+(i-3)*130,1350+(i%3)*170,.7+(i%2)*.3,'#1c1428');
  A(.55,()=>{g.strokeStyle='#b9b0ff66';g.lineWidth=3;g.beginPath();for(const d of dr){const y=(d[1]+t*1700)%H;g.moveTo(d[0],y);g.lineTo(d[0]-10,y+46)}g.stroke()});
  if(t>26.61){const k=pop(t,26.8,.6);g.save();g.translate(540,820);g.scale(k,k);rr(-220,-70,440,140,30,'#ffffff');tx('মিথ্যাবাদী',0,6,72,{c:RD});cross(250,-40,.6);g.restore()}
  else{const k=pop(t,19,.5);g.save();g.translate(540,560);g.scale(k,k);bubble(0,0,560,220,'#ffffff');tx('একটা ছোট্ট\nমিথ্যা...',0,0,70,{c:'#5a3d6e',lh:1.2});g.restore()}});
 // 4. reference
 sc(t,29.86,33.44,(u,t)=>{sky('#0f5a48','#1fa463');A(.15,()=>{for(let i=0;i<9;i++)for(let j=0;j<16;j++)star8(i*135,j*135,40,'#ffffff',P/8)});
  for(let i=0;i<2;i++){const k=pop(t,30+i*1.1,.6);g.save();g.translate(i?760:320,780);g.scale(k,k);g.rotate(i?.08:-.08);rr(-170,-240,340,480,24,i?'#b0302f':'#1d4f8a');rr(-150,-220,300,440,18,'#fff8e6');rr(-170,-240,40,480,12,i?'#8a1f20':'#123a6a');tx(i?'সহীহ\nমুসলিম':'সহীহ\nবুখারী',10,-40,62,{c:NV,lh:1.2});tx(i?'২৬০৭':'৬০৯৪',10,120,70,{c:i?'#b0302f':'#1d4f8a'});g.restore()}
  tag('সহীহ হাদিস',540,420,460,130,'#ffffff',GR,74,pop(t,30,.5))});
 // 5. a path built brick by brick
 sc(t,33.44,39.04,(u,t)=>{sky('#ffb36b','#ffe3a6');glow(540,520,600,'#fff2c8',.8);hills(1150,'#e88f4a',50,.7);
  for(let i=0;i<14;i++){const k=pop(t,34+i*.32,.4);if(k<=0)continue;const r=Math.floor(i/2),c=i%2;const y=1330-r*90,w=L(380,170,r/7),x=540+(c?w/2+6:-w/2-6)+Math.sin(r*.9)*40;g.save();g.translate(x,y);g.scale(k,k);rr(-w/2,-40,w,80,14,c?'#c9572f':'#e0703a');A(.4,()=>rr(-w/2+10,-34,w-20,16,8,'#ffffff'));g.restore()}
  if(t>36.53)tag('প্রতিদিন একটু একটু',540,380,700,140,'#ffffff','#c9572f',70,pop(t,36.6,.5))});
 // 6. shop counter, money back
 sc(t,39.04,42.58,(u,t)=>{sky('#4a9fe0','#bde6ff');rr(-60,980,1200,1000,0,'#8a5a3a');rr(-60,940,1200,80,0,'#a8744a');for(let i=0;i<5;i++)rr(60+i*200,420,150,420,16,['#ff8a65','#ffd54f','#81c784','#64b5f6','#ba68c8'][i]);rr(-60,860,1200,30,0,'#6a4a3a');
  const back=E(t,41.5,.8);for(let i=0;i<3;i++)note(L(540+i*40,300+i*30,back)+i*20,L(1300+i*60,1250,back),-.2+i*.15,i==2?'#2f8f4a':'#3a7ac0');
  if(t>41.5)tick(820,1150,pop(t,41.7,.5),GR);tag('বেশি পেলে ফেরত দিন',540,300,700,130,'#ffffff','#2f6aa0',66,pop(t,39.2,.5))});
 // 7. late for work, no fake excuse
 sc(t,42.58,45.7,(u,t)=>{sky('#ffcf6b','#fff1c2');A(.25,()=>{for(let k=0;k<6;k++){const r=(t*140+k*260)%1500;g.beginPath();g.arc(540,700,r,0,T2);g.strokeStyle='#ffffff';g.lineWidth=30*(1-r/1500)+3;g.stroke()}});clock(540,700,260,t*3);
  if(t>43.86){const k=pop(t,43.9,.5);g.save();g.translate(540,1150);g.scale(k,k);bubble(0,0,640,170,'#ffffff');tx('মিথ্যা অজুহাত',0,4,66,{c:'#555'});line([[-290,0],[290,0]],RD,14);g.restore();cross(840,1060,pop(t,44.2,.5))}});
 // 8. say: my mistake
 sc(t,45.7,49.3,(u,t)=>{sky('#6a5acd','#a99cf0');for(const s of st)A(.5+.5*Math.sin(t*2+s[3]),()=>circ(s[0],s[1]*.6,s[2],'#fff'));hills(1250,'#4a3aa0',60,1);
  const k=pop(t,46.8,.6);g.save();g.translate(540,700);g.scale(k,k);bubble(0,0,700,300,'#ffffff');tx(t>47.8?'আমার ভুল\nহয়েছে।':'...',0,0,86,{c:'#4a3aa0',lh:1.2});g.restore();if(t>48)tick(850,560,pop(t,48.2,.5),GR)});
 // 9. parents' home
 sc(t,49.3,52.47,(u,t)=>{sky('#1e3c72','#5a7ec8');for(const s of st)A(.4+.6*Math.sin(t*2+s[3]),()=>circ(s[0],s[1]*.55,s[2],'#fff'));circ(820,300,80,'#fff6d8');circ(850,280,74,'#2a4a86');hills(1300,'#2f5a8a',50,2);
  house(540,1250,1.25,t);heart(540,620,L(0,90,pop(t,50.6,.6))*(1+.05*Math.sin(t*6)),'#ff5a7a')});
 // 10. hard at first, becomes a habit
 sc(t,52.47,58,(u,t)=>{sky('#8fd8ff','#e6fff0');glow(540,500,600,'#ffffff',.6);hills(1350,'#7ccf6a',40,1);hills(1480,'#5ab64f',40,2.5);
  sprout(540,1480,IO(t,53.5,4),t);if(t>56.51)tag('অভ্যাস',540,420,420,140,'#ffffff',GR,82,pop(t,56.6,.5))});
 // 11. close
 sc(t,58,99,(u,t)=>{sky('#3fb2f0','#fff1c8');glow(540,620,800,'#fff4c8',.7);hills(1150,'#5cbf5a',50,2.2);path(540,1100,'#fff1c8','#f2c97a',1,t,'#ffffff88');
  if(t<60.89){tag('আজ থেকেই শুরু',540,600,640,150,'#ffffff',GR,80,pop(t,59.7,.5))}
  else{const p=pop(t,60.95,.5);g.save();g.translate(540,560);g.scale(p,p);rr(-440,-200,880,380,70,'#ffffff');g.beginPath();g.moveTo(-60,170);g.lineTo(0,270);g.lineTo(80,170);g.fillStyle='#fff';g.fill();tx('সত্য বলা কখন\nসবচেয়ে কঠিন লাগে?',0,-10,80,{c:NV,lh:1.35});g.restore();
   if(t>64.23)tag('কমেন্ট করুন',540,980,540,140,GR,'#fff',82,pop(t,64.3,.5)*(1+.03*Math.sin(t*8)))}});
 const c=cap(t);if(c&&!(t>=60.89)){const k=t<.2?1:Math.max(.85,pop(t,c[0]-.06,.28));const one=c[1].length<17&&!c[1].includes('\n');tx(c[1],540,1530,one?100:80,{st:NV,sw:24,s:k,c:one?YL:'#fff',lh:1.25})}
}
