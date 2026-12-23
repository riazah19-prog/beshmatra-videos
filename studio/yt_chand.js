// YouTube 2026-12-23: why the Moon changes shape (phases). Own deep-space look.
const W=1920,H=1080,DUR=135.8,FONT="'Hind Siliguri'",SE="'Noto Serif Bengali'";
const GD='#ffcf5a',CY='#5fd4ff',PK='#ff7aa8',MN='#f4edd4',NV='#071233';
const CAPS=[[0,'আকাশের চাঁদ, কখনো সরু একফালি,'],[3.55,'আবার কখনো, পুরো গোল থালার মতো।'],[6.65,'কিন্তু চাঁদ কি সত্যিই আকার বদলায়?'],[9.15,'চাঁদের কলা আসলে কী?'],[10.85,'কেন হয়?'],[11.85,'আর কীভাবে হয়?'],[13.25,'চলুন, জেনে নিই।'],[14.75,'প্রথম প্রশ্ন।'],[16.15,'চাঁদের কলা কী?'],[17.55,'চাঁদের নিজের কোনো আলো নেই।'],[19.55,'সূর্যের আলো চাঁদে পড়ে,'],[21.45,'আর প্রতিফলিত হয়ে আমাদের চোখে আসে।'],[23.85,'চাঁদের আলোকিত অংশের যতটুকু আমরা দেখতে পাই,'],[26.75,'সেই আকারকেই বলে, চাঁদের কলা।'],[29.55,'দ্বিতীয় প্রশ্ন।'],[30.85,'এটা কেন হয়?'],[31.65,'মজার ব্যাপার হলো,'],[33.05,'সূর্য সবসময় চাঁদের ঠিক অর্ধেকটা আলোকিত রাখে।'],[36.35,'কিন্তু চাঁদ পৃথিবীর চারদিকে ঘুরছে।'],[39.05,'তাই আলোকিত অর্ধেকের কতটুকু পৃথিবীর দিকে ফেরানো,'],[42.15,'তা প্রতিদিন বদলায়।'],[43.55,'তৃতীয় প্রশ্ন।'],[44.95,'কীভাবে ঘোরে এই চক্র?'],[46.75,'চাঁদ যখন পৃথিবী আর সূর্যের মাঝখানের দিকে থাকে,'],[49.75,'আলোকিত দিকটা আমাদের দিকে থাকে না।'],[52.15,'এটাই অমাবস্যা, বা নতুন চাঁদ।'],[54.85,'তারপর দেখা দেয় সরু বাঁকা চাঁদ।'],[57.05,'এরপর আধখানা চাঁদ।'],[58.45,'তারপর অর্ধেকের বেশি।'],[59.85,'আর চাঁদ যখন পৃথিবীর ওপাশে, সূর্যের উল্টো দিকে,'],[63.55,'তখন পুরো আলোকিত দিকটাই আমাদের দিকে।'],[66.25,'এটাই পূর্ণিমা।'],[67.55,'এরপর একই ধাপগুলো উল্টো ক্রমে,'],[69.85,'চাঁদ ধীরে ধীরে ক্ষয়ে যায়।'],[71.75,'মোট আটটি কলা।'],[73.15,'এক নতুন চাঁদ থেকে পরের নতুন চাঁদ,'],[75.85,'সময় লাগে প্রায় সাড়ে ২৯ দিন।'],[78.45,'অথচ তারার হিসাবে, পৃথিবীকে একবার ঘুরতে,'],[81.55,'চাঁদের লাগে ২৭ দিনের একটু বেশি।'],[83.85,'বাড়তি ২ দিন কেন?'],[85.55,'কারণ এই সময়ে পৃথিবীও সূর্যের চারদিকে কিছুটা এগিয়ে যায়।'],[88.75,'তাই একই কলায় ফিরতে, চাঁদকে একটু বেশি পথ ঘুরতে হয়।'],[92.95,'এবার একটা ভুল ধারণা।'],[94.75,'অনেকে ভাবেন, পৃথিবীর ছায়া পড়েই চাঁদ ছোট হয়।'],[98.35,'আসলে না!'],[99.35,'চাঁদের কক্ষপথ প্রায় ৫ ডিগ্রি হেলানো,'],[102.15,'তাই সাধারণত পৃথিবীর ছায়া চাঁদে পড়ে না।'],[105.05,'পৃথিবীর ছায়া যখন সত্যিই চাঁদে পড়ে,'],[107.45,'তাকে বলে চন্দ্রগ্রহণ।'],[109.15,'আরেকটা মজার তথ্য।'],[110.85,'আমরা সবসময় চাঁদের একই পিঠ দেখি।'],[113.15,'কারণ পৃথিবীকে একবার ঘুরতে চাঁদের যত সময় লাগে,'],[116.45,'নিজের অক্ষেও, ঠিক ততক্ষণে একবার ঘোরে।'],[119.75,'তবে চাঁদের ওপিঠ চিরকাল অন্ধকার নয়,'],[122.35,'সেখানেও সূর্যের আলো পড়ে।'],[124.65,'তাহলে বলুন তো,'],[126.05,'পূর্ণিমার রাতে, চাঁদের কোন পিঠটা অন্ধকার থাকে?'],[129.35,'উত্তর কমেন্টে লিখুন।'],[131.05,'ভালো লাগলে লাইক দিন, আর সাবস্ক্রাইব করুন।']];
const q=R(523),stars=[...Array(520)].map(()=>[q()*W,q()*H,Math.pow(q(),3)*2.4+.5,q()*9]);
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const crat=[...Array(26)].map(()=>{const a=q()*T2,d=Math.sqrt(q())*.82;return[Math.cos(a)*d,Math.sin(a)*d,.04+q()*.13,q()]});
// lit moon texture (unit radius 200)
const MTX=mk(420,420,(x)=>{const k=x.createRadialGradient(170,160,20,210,210,215);k.addColorStop(0,'#fffbea');k.addColorStop(.7,'#ece2c2');k.addColorStop(1,'#cbbd98');x.fillStyle=k;x.beginPath();x.arc(210,210,200,0,T2);x.fill();
 x.fillStyle='#bfae86';x.globalAlpha=.55;for(const[m,n,s]of[[-.25,-.2,.32],[.18,-.32,.22],[.05,.15,.28],[-.35,.3,.18]]){x.beginPath();x.ellipse(210+m*200,210+n*200,s*200,s*160,.4,0,T2);x.fill()}
 for(const c of crat){x.globalAlpha=.35+c[3]*.3;x.beginPath();x.arc(210+c[0]*200,210+c[1]*200,c[2]*200*.5,0,T2);x.fillStyle='#a8976f';x.fill();x.globalAlpha=.4;x.beginPath();x.arc(210+c[0]*200-3,210+c[1]*200-3,c[2]*200*.38,0,T2);x.fillStyle='#fff8e0';x.fill()}});
const DTX=mk(420,420,(x)=>{x.fillStyle='#1b2547';x.beginPath();x.arc(210,210,200,0,T2);x.fill();x.globalAlpha=.25;x.drawImage(MTX,0,0);});
// moon as seen from Earth. a: 0 new, PI full, 2PI new (waxing lit on right)
function moonP(x,y,r,a,glw=1){a=((a%T2)+T2)%T2;const wane=a>P,k=Math.cos(a);g.save();g.translate(x,y);if(wane)g.scale(-1,1);
 if(glw>0)glow(0,0,r*2.2,'#cfe0ff',.28*glw*(1-k)/2);g.drawImage(DTX,-r*1.05,-r*1.05,r*2.1,r*2.1);
 g.beginPath();g.arc(0,0,r,-P/2,P/2);g.ellipse(0,0,r*Math.abs(k)+.01,r,0,P/2,-P/2,k>0);g.closePath();g.save();g.clip();if(wane)g.scale(-1,1);g.drawImage(MTX,-r*1.05,-r*1.05,r*2.1,r*2.1);g.restore();g.restore()}
// top-down body lit from the left (sun side)
function body(x,y,r,c1,c2,face){g.save();g.translate(x,y);circ(0,0,r,c2);g.beginPath();g.arc(0,0,r,P/2,P*1.5);g.closePath();g.fillStyle=c1;g.fill();if(face!==undefined){g.rotate(face);circ(r*.62,0,r*.2,PK)}g.restore()}
function earth(x,y,r){g.save();glow(x,y,r*1.9,'#4aa3ff',.35);const k=g.createRadialGradient(x-r*.4,y-r*.4,r*.1,x,y,r);k.addColorStop(0,'#7fd0ff');k.addColorStop(1,'#1f5fb8');circ(x,y,r,k);g.beginPath();g.arc(x,y,r,0,T2);g.clip();g.fillStyle='#4fbf72';for(const[a,b,s]of[[-.3,-.2,.45],[.35,.25,.35],[.1,-.55,.25]]){g.beginPath();g.ellipse(x+a*r,y+b*r,s*r,s*r*.7,.6,0,T2);g.fill()}g.beginPath();g.arc(x,y,r,-P/2,P/2);g.closePath();g.fillStyle='#04102e99';g.fill();g.restore()}
function sun(x,y,r,t){glow(x,y,r*5,'#ffb347',.55);glow(x,y,r*2.2,'#ffe28a',.9);g.save();g.translate(x,y);g.rotate(t*.1);for(let i=0;i<16;i++){g.rotate(T2/16);g.beginPath();g.moveTo(r*1.05,-10);g.lineTo(r*1.55+Math.sin(t*2+i)*10,0);g.lineTo(r*1.05,10);g.fillStyle='#ffd36a88';g.fill()}g.restore();circ(x,y,r,'#fff1b8')}
function space(t,dx=0){const l=g.createLinearGradient(0,0,0,H);l.addColorStop(0,'#040a22');l.addColorStop(.6,'#0b1a45');l.addColorStop(1,'#13265c');g.fillStyle=l;g.fillRect(0,0,W,H);glow(1500-dx*.3,250,700,'#5b3fa8',.22);glow(300-dx*.2,820,600,'#1f6fa8',.22);
 g.fillStyle='#fff';for(const s of stars){g.globalAlpha=.35+.5*Math.abs(Math.sin(t*1.3+s[3]));g.beginPath();g.arc(((s[0]-dx*.1)%W+W)%W,s[1],s[2],0,T2);g.fill()}g.globalAlpha=1}
function sc(t,a,b,f,fi=.35){if(t>=a-.01&&t<b+.35)A(cl((t-a)/fi),f)}
function pill(x,y,s,c,tc='#fff',z=50){g.font=`700 ${z}px ${FONT}`;const w=g.measureText(s).width+z*1.1;rr(x-w/2,y-z*.95,w,z*1.9,z*.95,c);tx(s,x,y+3,z,{c:tc})}
function card(t,a,b,word,n,c){A(win(t,a,b,.3),()=>{space(t);const k=E(t,a,.7);glow(1240,470,620,c,.35);moonP(1500,470,170,P*.5+k*P*.6,1);
 tx('প্রশ্ন',420,330,70,{c:'#ffffffcc'});tx(n,420,520,240,{c:c,s:L(1.2,1,k)});tx(word,930,500,word.length>4?170:230,{f:SE,c:'#fff',s:L(1.15,1,k)});line([[930-220*k,690],[930+220*k,690]],c,10)})}
// village night horizon (silhouette)
const HOR=mk(W,330,(x,w,h)=>{const r=R(9);const l=x.createLinearGradient(0,0,0,h);l.addColorStop(0,'#0d1d4a');l.addColorStop(1,'#08122f');x.fillStyle=l;x.beginPath();x.moveTo(0,h);for(let i=0;i<=w;i+=8)x.lineTo(i,120+Math.sin(i/170)*18+Math.sin(i/57)*6);x.lineTo(w,h);x.fill();
 for(let i=0;i<34;i++){const cx=r()*w,hh=60+r()*110;x.fillRect(cx-3,120-hh*.2,6,hh*.6);x.beginPath();for(let k=0;k<7;k++){const a=-P/2+(k-3)*.42;x.moveTo(cx,120-hh*.35);x.quadraticCurveTo(cx+Math.cos(a)*hh*.45,120-hh*.35+Math.sin(a)*hh*.5-30,cx+Math.cos(a)*hh*.7,120-hh*.35+Math.sin(a)*hh*.3)}x.lineWidth=9;x.strokeStyle=x.fillStyle;x.stroke()}
 x.fillStyle='#08122f';for(const[cx,s]of[[1460,1],[1610,.8]]){x.beginPath();x.moveTo(cx-90*s,130);x.lineTo(cx,60-20*s);x.lineTo(cx+90*s,130);x.fill();x.fillRect(cx-70*s,125,140*s,70)}x.fillStyle='#ffcf7a';x.fillRect(1450,150,16,20);x.fillRect(1602,152,14,18)});
const ORB=[960,450],OR=300;
function draw(t){
 // 1 hook
 sc(t,-1,14.75,()=>{space(t,t*20);const a=L(.55,P,IO(t,2.5,4))+(t>7?Math.sin((t-7)*.7)*.0:0);const z=L(1,1.06,t/14);g.save();g.translate(960,540);g.scale(z,z);g.translate(-960,-540);
  moonP(1250,330,150,t<3.5?.75:a,1.3);g.drawImage(HOR,0,H-330);
  // river reflection
  g.fillStyle='#0a1a44';g.fillRect(0,H-150,W,150);for(let i=0;i<14;i++){const y=H-140+i*10,w=40+i*14+Math.sin(t*2+i)*10;line([[1250-w,y],[1250+w,y]],'#f4edd455',3)}g.restore();
  A(1-E(t,8.9,.4),()=>{tx('চাঁদ কেন',480,330,140,{f:SE,c:'#fff'});tx('আকার বদলায়?',480,500,120,{f:SE,c:GD})});
  [['কী?',9.2,CY],['কেন?',10.9,PK],['কীভাবে?',11.9,GD]].forEach((w,i)=>{const p=pop(t,w[1],.5);if(!p)return;const x=260+i*370,y=560-(t>13.3?24*E(t,13.3,.6):0);glow(x,y,240*p,w[2],.5);circ(x,y,150*p,w[2]+'dd');tx(w[0],x,y+8,i==2?78:92,{f:SE,c:NV,s:p})})});
 card(t,14.75,16.15,'কী?','১',CY);
 // 2 reflected light
 sc(t,16.15,29.55,()=>{space(t);sun(170,430,120,t);const mx=960,my=430;moonP(mx,my,150,P*.5,0);
  // dark side first, then lit
  A(1-E(t,19.5,1),()=>{circ(mx,my,152,'#1b2547');A(E(t,17.6,.6),()=>pill(mx,my+250,'নিজের আলো নেই',PK,'#fff',46))});
  if(t>19.5){for(let i=0;i<7;i++){const u=((t-19.5)*.55+i/7)%1,yy=300+i*42;const x0=300,x1=mx-150*Math.sqrt(1-Math.pow((yy-my)/150,2)||0);const px=L(x0,x1,u);A(Math.min(1,(t-19.5)*2),()=>{line([[x0,yy],[x1,yy]],'#ffd36a44',5);circ(px,yy,9,'#ffe28a')})}}
  if(t>21.4){const e=[1700,520];g.save();g.translate(e[0],e[1]);g.beginPath();g.ellipse(0,0,110,58,0,0,T2);g.fillStyle='#fff';g.fill();circ(0,0,44,'#2a6fd4');circ(0,0,20,NV);circ(-12,-12,8,'#fff');g.restore();
   for(let i=0;i<4;i++){const u=((t-21.4)*.6+i/4)%1;const p=[L(mx+60,e[0]-120,u),L(my+60,e[1],u)];A(cl((t-21.4)*2)*(1-u*.3),()=>{line([[mx+60,my+60],[e[0]-120,e[1]]],'#ffffff22',5);circ(p[0],p[1],8,'#fff6d0')})}
   A(E(t,21.6,.5),()=>pill(1500,330,'প্রতিফলন',CY,NV,46))}
  A(E(t,23.9,.6),()=>{rr(560,700,800,210,30,'#0b1a45ee');const ph=[.9,P*.5,P*.75,P];ph.forEach((a,i)=>moonP(680+i*190,790,62,a,0));A(E(t,26.8,.5),()=>tx('= চাঁদের কলা',1150,650,62,{f:SE,c:GD}))})});
 card(t,29.55,30.85,'কেন?','২',PK);
 // 3 half always lit, top-down
 sc(t,30.85,43.55,()=>{space(t);sun(-60,450,220,t);const th=t<36.3?P*.5:P*.5+(t-36.3)*.45;
  for(let i=0;i<9;i++)line([[180,180+i*70],[1400,180+i*70]],'#ffd36a14',30);
  g.setLineDash([14,16]);g.beginPath();g.arc(ORB[0],ORB[1],OR,0,T2);g.strokeStyle='#9fc3ff66';g.lineWidth=4;g.stroke();g.setLineDash([]);earth(ORB[0],ORB[1],78);
  const p=[ORB[0]-OR*Math.cos(th),ORB[1]+OR*Math.sin(th)];body(p[0],p[1],56,MN,'#1d2850');
  A(E(t,33,.6),()=>{g.save();g.translate(p[0],p[1]);g.beginPath();g.arc(0,0,70,P/2,P*1.5);g.strokeStyle=GD;g.lineWidth=6;g.stroke();g.restore();pill(p[0]-10,p[1]-110,'অর্ধেক আলোকিত',GD,NV,38)});
  A(E(t,36.4,.5),()=>{for(let k=0;k<3;k++){const a=th+.3+k*.25;circ(ORB[0]-OR*Math.cos(a),ORB[1]+OR*Math.sin(a),6,'#9fc3ff'+['aa','77','44'][k])}});
  A(E(t,39,.6),()=>{rr(1440,180,400,470,36,'#0b1a45ee');tx('পৃথিবী থেকে দেখা',1640,240,40,{c:'#cfe0ff'});moonP(1640,430,130,th,1)})});
 card(t,43.55,44.95,'কীভাবে?','৩',GD);
 // 4 the cycle, 8 positions
 sc(t,44.95,73.15,()=>{space(t);sun(-60,450,220,t);for(let i=0;i<9;i++)line([[180,180+i*70],[1400,180+i*70]],'#ffd36a10',30);
  const key=[[44.9,0,1],[54.8,P*.25,1.4],[57,P*.5,1.2],[58.4,P*.75,1.2],[59.8,P,2.5],[67.5,T2*.98,4.2]];let th=0;for(let i=1;i<key.length;i++){if(t>=key[i][0])th=L(key[i-1][1],key[i][1],IO(t,key[i][0],key[i][2]))}
  g.setLineDash([14,16]);g.beginPath();g.arc(ORB[0],ORB[1],OR,0,T2);g.strokeStyle='#9fc3ff55';g.lineWidth=4;g.stroke();g.setLineDash([]);
  for(let i=0;i<8;i++){const a=i*P/4;body(ORB[0]-OR*Math.cos(a),ORB[1]+OR*Math.sin(a),24,'#f4edd466','#1d285066')}
  earth(ORB[0],ORB[1],78);const p=[ORB[0]-OR*Math.cos(th),ORB[1]+OR*Math.sin(th)];body(p[0],p[1],50,MN,'#1d2850');glow(p[0],p[1],120,'#fff6d0',.25);
  rr(1440,150,400,560,36,'#0b1a45ee');tx('পৃথিবী থেকে দেখা',1640,210,40,{c:'#cfe0ff'});moonP(1640,420,140,th,1);
  const nm=th<.3?'নতুন চাঁদ (অমাবস্যা)':th<P*.4?'বাঁকা চাঁদ':th<P*.6?'আধখানা চাঁদ':th<P*.88?'অর্ধেকের বেশি':th<P*1.1?'পূর্ণিমা':'ক্ষয়ে যাচ্ছে';pill(1640,640,nm,th>P*.88&&th<P*1.1?GD:CY,NV,th<.3?32:38);
  A(E(t,46.8,.5)*(1-E(t,54.8,.4)),()=>pill(ORB[0]-OR-10,ORB[1]-110,'মাঝখানে',PK,'#fff',38));
  A(E(t,59.9,.5)*(1-E(t,67.5,.4)),()=>pill(ORB[0]+OR,ORB[1]-110,'ওপাশে',GD,NV,38));
  A(E(t,71.7,.5),()=>{space(t);const nms=['নতুন','বাঁকা','আধখানা','বেশি','পূর্ণিমা','বেশি','আধখানা','বাঁকা'];for(let i=0;i<8;i++){const x=180+i*223,s=pop(t,71.8+i*.12,.45);moonP(x,400,85*s,i*P/4+(i==0?.0:0),1);circ(x,400,i==0?86*s:0,'#1b2547');if(i==0&&s>0){g.beginPath();g.arc(x,400,86*s,0,T2);g.strokeStyle='#9fc3ff88';g.lineWidth=3;g.stroke()}tx(nms[i],x,560,40,{c:i==4?GD:'#cfe0ff',a:s})}
   tx('মোট ৮টি কলা',960,180,90,{f:SE,c:'#fff'});line([[320,670],[1600,670]],'#9fc3ff55',4);tx('বাড়ে →',600,720,40,{c:CY});tx('ক্ষয়ে যায় →',1400,720,40,{c:PK})})});
 // 5 29.5 vs 27.3
 sc(t,73.15,92.95,()=>{space(t);
  if(t<83.85){A(1,()=>{const n1=Math.min(29.5,29.5*IO(t,75.9,2));rr(220,170,660,520,40,'#0b1a45ee');moonP(400,330,90,IO(t,73.2,4.5)*T2*.999,1);tx('নতুন → নতুন',650,300,46,{c:'#cfe0ff'});tx(t<75.9?'':'≈ '+bn(Math.floor(n1))+(n1>29.4?'.৫':''),550,530,150,{c:GD});tx('দিন',550,640,48,{c:'#fff'});
   A(E(t,78.5,.5),()=>{rr(1040,170,660,520,40,'#0b1a45ee');for(let i=0;i<30;i++){const a=i*.21;circ(1370+Math.cos(a+t*.05)*290,430+Math.sin(a+t*.05)*230,2.5,'#fff')}glow(1180,290,80,'#ffffff',.6);g.save();g.translate(1180,290);g.fillStyle='#fff';for(let k=0;k<5;k++){g.rotate(T2/5);g.beginPath();g.moveTo(0,-34);g.lineTo(9,-9);g.lineTo(-9,-9);g.fill()}g.restore();tx('তারার হিসাবে',1430,300,46,{c:'#cfe0ff'});
    if(t>81.5){tx('২৭',1370,530,150,{c:CY,s:pop(t,81.6,.5)});tx('দিনের একটু বেশি',1370,640,48,{c:'#fff'})}})})}
  else{const u=IO(t,85.6,3.5),S=[220,560],RR=1000,a0=-.22,a1=-.22+.34*u;sun(S[0],S[1],110,t);g.beginPath();g.arc(S[0],S[1],RR,-.45,.35);g.strokeStyle='#9fc3ff44';g.lineWidth=4;g.setLineDash([12,14]);g.stroke();g.setLineDash([]);
   const E0=[S[0]+RR*Math.cos(a0),S[1]+RR*Math.sin(a0)],E1=[S[0]+RR*Math.cos(a1),S[1]+RR*Math.sin(a1)];
   A(.45,()=>{earth(E0[0],E0[1],48);const d=[S[0]-E0[0],S[1]-E0[1]],l=Math.hypot(...d);body(E0[0]-d[0]/l*150,E0[1]-d[1]/l*150,26,MN,'#1d2850')});
   earth(E1[0],E1[1],56);const d1=[S[0]-E1[0],S[1]-E1[1]],l1=Math.hypot(...d1),sa=Math.atan2(-d1[1],-d1[0]),ba=Math.atan2(E0[1]-S[1]-0,E0[0]-S[0]);
   // moon: after 1 star-orbit it points the old way; extra angle needed to face the sun again
   const ex=IO(t,88.8,3);const ma=L(Math.atan2(-(S[1]-E0[1]),-(S[0]-E0[0])),sa,ex);const mp=[E1[0]+Math.cos(ma)*160,E1[1]+Math.sin(ma)*160];body(mp[0],mp[1],30,MN,'#1d2850');
   g.setLineDash([10,10]);g.beginPath();g.arc(E1[0],E1[1],160,0,T2);g.strokeStyle='#ffffff33';g.lineWidth=3;g.stroke();g.setLineDash([]);
   A(E(t,88.8,.5),()=>{g.beginPath();g.arc(E1[0],E1[1],200,Math.atan2(-(S[1]-E0[1]),-(S[0]-E0[0])),ma,true);g.strokeStyle=PK;g.lineWidth=10;g.stroke();pill(E1[0]+260,E1[1]-230,'বাড়তি পথ',PK,'#fff',44)});
   A(E(t,85.6,.5),()=>pill(1500,140,'পৃথিবীও এগিয়ে যায়',CY,NV,46));tx('+২ দিন?',1680,790,110,{f:SE,c:GD,a:E(t,83.9,.5)})}});
 // 6 misconception: shadow
 sc(t,92.95,109.15,()=>{space(t);const ey=470;sun(60,ey,150,t);earth(760,ey,90);
  g.beginPath();g.moveTo(760,ey-90);g.lineTo(1880,ey-30);g.lineTo(1880,ey+30);g.lineTo(760,ey+90);g.closePath();g.fillStyle='#00000088';g.fill();tx('পৃথিবীর ছায়া',1500,ey,40,{c:'#9fb0d8'});
  if(t<99.3){A(E(t,94.8,.5),()=>{moonP(1350,ey,80,P*.5,0);circ(1350,ey,82,'#00000066');const p=pop(t,96,.5);tx('?',1350,ey-160,120,{c:PK,s:p})})}
  else{const tilt=-.087*1.9;g.save();g.translate(760,ey);g.rotate(tilt);g.beginPath();g.ellipse(0,0,520,90,0,0,T2);g.strokeStyle='#9fc3ff88';g.lineWidth=4;g.setLineDash([14,14]);g.stroke();g.setLineDash([]);g.restore();
   line([[200,ey],[1880,ey]],'#ffffff33',3);A(E(t,99.4,.5),()=>{g.beginPath();g.arc(760,ey,380,-.0,tilt,true);g.strokeStyle=GD;g.lineWidth=6;g.stroke();pill(560,250,'৫° হেলানো',GD,NV,52)});
   const eclipse=t>105;const mx=760+520*Math.cos(.15),my=ey+Math.sin(tilt)*520-60+(eclipse?60*IO(t,105.1,1.2):0);
   if(!eclipse||t<105.1){moonP(1280,330,70,P,1);pill(1280,215,'ছায়ার বাইরে',CY,NV,36)}
   else{const r=IO(t,106,1.5);moonP(1280,ey,70,P,0);circ(1280,ey,72,mix('#000000','#a8321e',r)+'cc');A(E(t,107.5,.5),()=>pill(1280,ey-140,'চন্দ্রগ্রহণ',PK,'#fff',50))}}
  A(pop(t,98.4,.4)*(1-E(t,99.3,.3)),()=>tx('না!',960,200,180,{c:PK,st:'#ffffff',sw:14}))});
 // 7 same face
 sc(t,109.15,124.65,()=>{space(t);sun(-80,450,200,t);const th=(t-109.15)*.42;g.setLineDash([14,16]);g.beginPath();g.arc(ORB[0],ORB[1],OR,0,T2);g.strokeStyle='#9fc3ff55';g.lineWidth=4;g.stroke();g.setLineDash([]);earth(ORB[0],ORB[1],78);
  const p=[ORB[0]-OR*Math.cos(th),ORB[1]+OR*Math.sin(th)];const face=Math.atan2(ORB[1]-p[1],ORB[0]-p[0]);body(p[0],p[1],62,MN,'#1d2850',face);
  for(let k=1;k<6;k++){const a=th-k*.5;if(a<0)break;const pp=[ORB[0]-OR*Math.cos(a),ORB[1]+OR*Math.sin(a)];A(.5-k*.08,()=>body(pp[0],pp[1],40,MN,'#1d2850',Math.atan2(ORB[1]-pp[1],ORB[0]-pp[0])))}
  A(E(t,110.9,.5),()=>pill(1580,200,'একই পিঠ পৃথিবীর দিকে',PK,'#fff',40));
  A(E(t,116.4,.5),()=>{rr(1380,320,400,250,30,'#0b1a45ee');tx('১ বার ঘোরা',1580,390,46,{c:CY});tx('= ১ বার পাক',1580,480,46,{c:GD})});
  A(E(t,119.7,.5),()=>{rr(1380,620,400,220,30,'#0b1a45ee');tx('ওপিঠেও',1580,690,48,{c:'#fff'});tx('আলো পড়ে ☀',1580,770,46,{c:GD})})});
 // 8 outro
 sc(t,124.65,140,()=>{space(t,t*10);moonP(1400,330,170,P,1.4);g.drawImage(HOR,0,H-330);g.fillStyle='#0a1a44';g.fillRect(0,H-150,W,150);for(let i=0;i<14;i++){const y=H-140+i*10,w=60+i*16+Math.sin(t*2+i)*10;line([[1400-w,y],[1400+w,y]],'#f4edd466',3)}
  A(E(t,124.7,.6),()=>{tx('পূর্ণিমার রাতে',520,250,96,{f:SE,c:'#fff'});tx('কোন পিঠ অন্ধকার?',520,400,96,{f:SE,c:GD})});
  [['কমেন্ট',129.4,CY],['লাইক',131.3,GD],['সাবস্ক্রাইব',132.6,PK]].forEach((b,i)=>{const s=pop(t,b[1],.45);if(!s)return;const x=[260,600,1010][i],w=[300,260,420][i];rr(x-w/2*s,640-62*s,w*s,124*s,62*s,b[2]);tx(b[0],x,646,62,{s,c:NV})})},.5);
 const c=cap(t,134.2);if(c){const k=E(t,c[0]-.06,.22);g.font=`700 52px ${FONT}`;const w=g.measureText(c[1]).width;A(k,()=>{rr(960-w/2-36,950,w+72,90,22,'#040a22d9');tx(c[1],960,997,52)})}
 A(IO(t,134.6,1),()=>bg('#040a22'))}
