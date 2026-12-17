const W=1080,H=1920,DUR=52,FONT="'Noto Serif Bengali'",AR="Amiri";
const GOLD='#f3c969';
const CAPS=[[-1,'মন কি খুব ভারী\nহয়ে আছে?'],[2.44,'মনে হচ্ছে, এই কষ্টের\nবুঝি আর শেষ নেই?'],[6.15,'তাহলে এই কথাটি\nআপনার জন্য।'],[8.39,'মক্কার সেই\nকঠিন দিনগুলোতে,'],[10.3,'নবীজি সাল্লাল্লাহু আলাইহি\nওয়া সাল্লাম যখন'],[12.6,'একের পর এক\nকষ্টের মুখোমুখি,'],[14.5,'তখন তাঁকে\nসান্ত্বনা দিয়ে'],[15.9,'নাজিল হয়\nসূরা আল-ইনশিরাহ।'],[18.48,'আল্লাহ বলেন,'],[19.7,'কষ্টের সাথেই\nস্বস্তি আছে।'],[21.88,'নিঃসন্দেহে, কষ্টের সাথেই\nস্বস্তি আছে।'],[25.15,'লক্ষ্য করুন, একই কথা\nবলা হয়েছে পরপর দুইবার।'],[28.59,'আর বলা হয়েছে,\nকষ্টের সাথেই স্বস্তি।'],[31.49,'সূরা আল-বাকারায় আল্লাহ\nআরও জানিয়েছেন,'],[34.16,'তিনি কারও ওপর তার সাধ্যের\nবাইরে বোঝা চাপান না।'],[37.63,'তাই আজ মন খারাপ থাকলে,\nদুই রাকাত নামাজ পড়ুন।'],[41.5,'আল্লাহর কাছে\nমনের কথা খুলে বলুন।'],[43.94,'তিনি সব শোনেন।'],[45.64,'যার আজ এই কথাটি\nখুব দরকার,'],[47.9,'তার কাছে ভিডিওটি\nপৌঁছে দিন।']];
const r1=R(7),stars=[...Array(170)].map(()=>[r1()*W,r1()*1250,.8+r1()*2.2,r1()*9]);const rain=[...Array(120)].map(()=>[r1()*1300-100,r1()*H,.6+r1()*.8]);
const ridge=(s,b,a)=>{const q=R(s),ph=[q()*9,q()*9,q()*9];return x=>b-a*(.5*Math.sin(x/310+ph[0])+.3*Math.sin(x/140+ph[1])+.14*Math.sin(x/53+ph[2]))};
const R1=ridge(3,1290,150),R2=ridge(8,1400,110);
function mount(f,c,dx){g.beginPath();g.moveTo(-5,H);for(let x=-5;x<=W+20;x+=14)g.lineTo(x,f(x+dx));g.lineTo(W+20,H);g.fillStyle=c;g.fill()}
function rosette(x,y,r,rot,a,c){g.save();g.globalAlpha*=a;g.translate(x,y);g.rotate(rot);g.strokeStyle=c;g.lineWidth=2.5;for(const k of[1,.78,.56]){for(let j=0;j<4;j++){g.save();g.rotate(j*P/8+(k*3));g.strokeRect(-r*k*.7,-r*k*.7,r*k*1.4,r*k*1.4);g.restore()}g.beginPath();g.arc(0,0,r*k,0,T2);g.stroke()}g.restore()}
function mosque(cx,y,c,lit){g.fillStyle=c;g.fillRect(cx-250,y-150,500,600);
 const dome=(x,yy,r)=>{g.beginPath();g.moveTo(x-r,yy);g.bezierCurveTo(x-r*1.25,yy-r*.9,x-r*.35,yy-r*1.15,x,yy-r*1.6);g.bezierCurveTo(x+r*.35,yy-r*1.15,x+r*1.25,yy-r*.9,x+r,yy);g.fill();g.fillRect(x-3,yy-r*1.6-46,6,50)};
 dome(cx,y-150,150);dome(cx-195,y-150,52);dome(cx+195,y-150,52);
 for(const s of[-1,1]){const x=cx+s*335;g.fillRect(x-27,y-470,54,900);g.fillRect(x-42,y-330,84,20);g.fillRect(x-38,y-480,76,18);g.beginPath();g.moveTo(x-30,y-480);g.quadraticCurveTo(x-30,y-540,x,y-600);g.quadraticCurveTo(x+30,y-540,x+30,y-480);g.fill()}
 for(let i=-2;i<=2;i++){const x=cx+i*94,w=i?27:38,h=i?110:150;g.beginPath();g.moveTo(x-w,y+80);g.lineTo(x-w,y+80-h);g.quadraticCurveTo(x-w,y+80-h-w,x,y+80-h-w*1.6);g.quadraticCurveTo(x+w,y+80-h-w,x+w,y+80-h);g.lineTo(x+w,y+80);g.fillStyle=lit;g.fill()}}
function lantern(x,y,t){const f=.85+.1*Math.sin(t*7)+.05*Math.sin(t*17);line([[x,-10],[x,y-120]],'#0a1020',6);glow(x,y,520*f,'#ffb04a66');g.fillStyle='#0a1020';g.beginPath();g.moveTo(x-62,y-78);g.lineTo(x,y-140);g.lineTo(x+62,y-78);g.fill();g.beginPath();g.moveTo(x-54,y-76);g.lineTo(x+54,y-76);g.lineTo(x+70,y+66);g.lineTo(x-70,y+66);g.fillStyle='#ffc56e';g.fill();glow(x,y+10,80,'#fffbe0ff',f);for(const k of[-1,-.36,.36,1])line([[x+k*54,y-76],[x+k*70,y+66]],'#0a1020',8);rr(x-82,y+62,164,26,8,'#0a1020')}
function draw(t){const d=IO(t,17,31);
 const top=mix(mix('#142a5c','#1d4170',d*1.6),'#4b7fae',(d-.55)*2.2),mid=mix(mix('#28508c','#5d6f9c',d*1.5),'#f2b483',(d-.45)*1.9),low=mix(mix('#4a78b0','#c67a6b',d*1.4),'#ffe0a0',(d-.5)*2);
 const q=g.createLinearGradient(0,0,0,1450);q.addColorStop(0,top);q.addColorStop(.62,mid);q.addColorStop(1,low);bg(q);
 A(1-d*1.35,()=>{for(const s of stars)circ(s[0],(s[1]+t*2)%1300,s[2]*(0.7+.3*Math.sin(t*2+s[3])),'#dfe9ff')});
 A(cl(1.1-d*1.3)*E(t,6,3),()=>{const mx=820,my=330;glow(mx,my,300,'#cfe0ff44');g.beginPath();const a0=Math.atan2(-22,34);g.arc(mx,my,76,a0+1.22,a0-1.22+T2);const d0=Math.hypot(34,22),px=76*Math.cos(1.22),py=76*Math.sin(1.22),q2=Math.atan2(py,px-d0),r2=Math.hypot(py,px-d0);g.arc(mx+34,my-22,r2,a0-q2+T2,a0+q2,true);g.fillStyle='#f4efda';g.fill()});
 const sy=L(1560,1120,IO(t,33,16));A(cl(d*2-.8),()=>{glow(540,sy,950,'#ffe7a8aa');circ(540,sy,118,'#fff6d6')});
 mount(R1,mix('#2b5288','#8d5f6d',d),t*5);mount(R2,mix('#1f4072','#553f58',d),t*10+400);
 const mq=E(t,36.3,2.4);const my=L(2300,1520,mq);
 A(cl(t<31?1:1),()=>{mosque(540,my,mix('#081024','#2b2540',d),mix('#f7b955','#ffe2a0',d))});
 {const sh=x=>1586+10*Math.sin(x/170+1)+5*Math.sin(x/61);g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=12)g.lineTo(x,sh(x));g.lineTo(W,H);g.fillStyle=lin(mix('#3f70a8','#8a5a72',d),mix('#234a80','#4a3560',d),1580,H);g.fill();
 for(let i=0;i<46;i++){const u=i/46,y=1612+u*306,w=(40+((i*67)%90))*(.6+u*1.3),x=((i*263+t*(9+u*26))%1350)-130;A((.16+.2*u)*(.6+.4*Math.sin(t*1.7+i*2.1)),()=>rr(x,y,w,3+u*3.5,3,mix('#cfe3ff','#ffd9a8',d)))}
 A(E(t,6,3)*cl(1.1-d*1.6)*.75,()=>{for(let i=0;i<15;i++){const y=1608+i*20,w=60+i*9+22*Math.sin(t*1.5+i*1.9);rr(800-w/2+10*Math.sin(t+i),y,w,5,3,'#f4efda')}});
 A((1-IO(t,16.8,1.2))*.6,()=>{for(let i=0;i<14;i++){const y=1606+i*21,w=70+i*7+20*Math.sin(t*1.8+i*1.3);rr(500-w/2+10*Math.sin(t*1.2+i),y,w,5,3,'#ffb04a')}})}
 A(cl(d*2-.8)*.5,()=>{for(let i=0;i<16;i++){const y=1605+i*19,w=200-i*6+30*Math.sin(t*1.6+i*1.7);rr(540-w/2+14*Math.sin(t+i),y,w,5,3,'#ffe7a8')}});
 A(E(t,38,3),()=>{for(let i=0;i<7;i++){const x=((t-38)*62+i*74+(i%3)*30)-120,y=760+(i%3)*52+Math.abs(i-3)*18,f=Math.sin(t*9+i)*13;g.beginPath();g.moveTo(x-24,y-f);g.quadraticCurveTo(x-9,y-7,x,y);g.quadraticCurveTo(x+9,y-7,x+24,y-f);g.strokeStyle='#33284a';g.lineWidth=5;g.lineCap='round';g.stroke()}});
 A(1-E(t,6,2.2),()=>{g.beginPath();for(const r of rain){const y=(r[1]+t*1500*r[2])%(H+100)-50;g.moveTo(r[0]-y*.06+60,y);g.lineTo(r[0]-y*.06+56,y+52*r[2])}g.strokeStyle='#a9c4ea55';g.lineWidth=2.5;g.stroke()});
 A(1-IO(t,16.8,1.2),()=>lantern(540+14*Math.sin(t*.9),390,t));
 // verse
 const v=win(t,18.3,31.3,.7);A(v,()=>{rosette(540,620,440,t*.05,.3,GOLD);rosette(540,620,300,-t*.07,.22,GOLD);
  const z=E(t,19.5,.9);tx('فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا',540,545,104,{f:AR,c:'#ffeec2',a:z,dir:'rtl'});
  const y=E(t,21.9,.9);tx('إِنَّ مَعَ ٱلْعُسْرِ يُسْرًا',540,735,104,{f:AR,c:'#ffeec2',a:y,dir:'rtl'});
  tx('সূরা আল-ইনশিরাহ ৯৪ : ৫-৬',540,900,44,{c:GOLD,a:y});
  const u=win(t,26.9,31,.3);A(u,()=>{const k=E(t,26.9,.9),k2=E(t,27.4,.9);line([[540-300*k,645],[540+300*k,645]],GOLD,5);line([[540-300*k2,838],[540+300*k2,838]],GOLD,5)})});
 const b=win(t,31.6,37.5,.6);A(b,()=>{rosette(540,620,400,t*.05,.28,'#fff3cf');tx('لَا يُكَلِّفُ ٱللَّهُ نَفْسًا\nإِلَّا وُسْعَهَا',540,600,100,{f:AR,c:'#fff8e2',lh:1.6,dir:'rtl'});tx('সূরা আল-বাকারা ২ : ২৮৬',540,825,44,{c:'#ffe9b0'})});
 const c=cap(t,50.2);if(c){const early=t<18.3,late=t>37.5;const yy=early?860:late?480:1100;const k=E(t,c[0]-.06,.45);tx(c[1],540,yy+18*(1-k),early||late?84:74,{a:k,st:'#0a1020cc',sw:14,c:'#fff',lh:1.45})}
 A(E(t,50.2,.8),()=>{tx('শেয়ার করুন',540,480,92,{c:'#fff',st:'#0a1020cc',sw:14})});
 A(IO(t,51.4,.6),()=>bg('#33284a'))}
