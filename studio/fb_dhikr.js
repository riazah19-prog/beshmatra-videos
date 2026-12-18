const W=1080,H=1920,DUR=41.8,FONT="'Noto Serif Bengali'",AR="Amiri";
const GOLD='#ffe3a3',INK='#14303a';
const CAPS=[[-1,'মনটা কি আজ\nখুব অস্থির?'],[2.1,'চারপাশে এত চিন্তা,\nএত শব্দ।'],[5.4,'কোথায় পাবেন\nএকটু শান্তি?'],[7.6,'কুরআন আমাদের\nসেই পথ দেখায়।'],[9.9,'সূরা আর-রাদে\nআল্লাহ বলেন,'],[11.7,'জেনে রাখো,'],[12.8,'আল্লাহর স্মরণেই\nঅন্তর প্রশান্ত হয়।'],[15.4,'আর সূরা আল-বাকারায়\nআল্লাহ বলেন,'],[17.5,'তোমরা আমাকে\nস্মরণ করো,'],[19.2,'আমিও তোমাদের\nস্মরণ করব।'],[21.0,'আর আমার প্রতি\nকৃতজ্ঞ হও।'],[23.0,'একবার ভাবুন তো,'],[24.3,'আমরা যখন তাঁকে\nস্মরণ করি,'],[26.2,'তিনিও আমাদের\nস্মরণ করেন।'],[27.9,'তাই আজ\nকাজের ফাঁকে,'],[29.5,'একটু থামুন।'],[30.4,'মন থেকে আল্লাহকে\nস্মরণ করুন।'],[32.8,'তাঁর দেওয়া\nনিয়ামতের জন্য,'],[34.6,'শুকরিয়া জানান।'],[36.1,'যার মন আজ\nঅস্থির,'],[37.8,'তার কাছে ভিডিওটি\nপৌঁছে দিন।']];
const q=R(11),leaves=[...Array(46)].map(()=>[q()*W,q()*1500,10+q()*16,q()*9,.6+q()*.8]),reeds=[...Array(26)].map((_,i)=>[(i<13?i*13-20:W-(i-13)*13+20)+q()*10,1680+q()*240,260+q()*260,q()*9]);
const clouds=[...Array(7)].map(()=>[q()*1400,120+q()*560,140+q()*170,q()]);
const ridge=(s,b,a)=>{const r=R(s),ph=[r()*9,r()*9,r()*9];return x=>b-a*(.5*Math.sin(x/330+ph[0])+.3*Math.sin(x/150+ph[1])+.15*Math.sin(x/61+ph[2]))};
const H1=ridge(21,1060,120),H2=ridge(5,1130,80),HZ=1180;
function hill(f,c,dx){g.beginPath();g.moveTo(-5,HZ+2);for(let x=-5;x<=W+20;x+=12)g.lineTo(x,f(x+dx));g.lineTo(W+20,HZ+2);g.fillStyle=c;g.fill()}
function cloud(x,y,s,c){g.fillStyle=c;for(const p of[[0,0,1],[-.9,.25,.7],[.9,.25,.75],[-.4,-.35,.75],[.45,-.3,.7]]){g.beginPath();g.ellipse(x+p[0]*s,y+p[1]*s,s*p[2],s*p[2]*.62,0,0,T2);g.fill()}}
function lotus(x,y,s,o,c){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#3f7d62';g.beginPath();g.ellipse(0,18,120,26,0,0,T2);g.fill();
 const pet=(a,l,w,col)=>{g.save();g.rotate(a);g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-w,-l*.4,-w*.5,-l*.9,0,-l);g.bezierCurveTo(w*.5,-l*.9,w,-l*.4,0,0);g.fillStyle=col;g.fill();g.restore()};
 for(const a of[-1.25,1.25,-.85,.85])pet(a*o,70,30,mix('#f2a7b8','#fbd3dc',.3));for(const a of[-.45,.45,0])pet(a*o,86,34,mix('#f7c2cf','#fff0f3',a?0:.6));circ(0,-8,10*o,c);g.restore()}
function ripple(x,y,t0,t,c){const d=t-t0;if(d<0||d>5)return;for(let k=0;k<3;k++){const r=(d-k*.45)*120;if(r<=0)continue;A(cl(1-d/5)*.8,()=>{g.beginPath();g.ellipse(x,y,r,r*.22,0,0,T2);g.strokeStyle=c;g.lineWidth=5-k;g.stroke()})}}
function bird(x,y,f,c){g.beginPath();g.moveTo(x-26,y-f);g.quadraticCurveTo(x-10,y-8,x,y);g.quadraticCurveTo(x+10,y-8,x+26,y-f);g.strokeStyle=c;g.lineWidth=5;g.lineCap='round';g.stroke()}
function draw(t){
 const d=IO(t,9.5,12),wind=1-IO(t,8.5,5),late=IO(t,24,10);
 const top=mix(mix('#5c7884','#6fa3c4',d),'#8ec3e0',late),mid=mix(mix('#8fa6a2','#f3c8a0',d),'#ffe2b8',late),low=mix(mix('#b7c2b0','#ffd59c',d),'#fff0c8',late);
 const sk=g.createLinearGradient(0,0,0,HZ);sk.addColorStop(0,top);sk.addColorStop(.7,mid);sk.addColorStop(1,low);g.fillStyle=sk;g.fillRect(0,0,W,HZ+4);
 const sy=L(1260,860,IO(t,10,22));A(d,()=>{glow(540,sy,900,'#fff1c4aa');circ(540,sy,104,'#fff8e2')});
 for(const c of clouds){const x=((c[0]+t*(14+130*wind)*(.6+c[3]))%1700)-300;cloud(x,c[1],c[2]*.6,mix(mix('#7f8f94','#fff3e6',d),'#ffffff',late*.6)+'cc')}
 hill(H1,mix(mix('#4f6f6c','#7aa58a',d),'#8bb894',late),t*3);hill(H2,mix(mix('#3d5d58','#5d8f6e',d),'#6aa078',late),t*6+300);
 // lake
 const lk=g.createLinearGradient(0,HZ,0,H);lk.addColorStop(0,mix(mix('#7d9aa0','#f0caa0',d),'#cfe6ee',late));lk.addColorStop(1,mix(mix('#3d6470','#4f86a0',d),'#3f86a8',late));g.fillStyle=lk;g.fillRect(0,HZ,W,H-HZ);
 A(d*.7,()=>{for(let i=0;i<22;i++){const y=HZ+20+i*22,w=230-i*7+40*Math.sin(t*1.3+i*1.7);rr(540-w/2+12*Math.sin(t+i),y,w,6,3,'#fff4d0')}});
 for(let i=0;i<60;i++){const u=i/60,y=HZ+14+u*(H-HZ),w=(50+((i*71)%110))*(.6+u*1.4),sp=(10+u*30)*(1+3*wind),x=((i*263+t*sp)%1400)-160;A((.18+.22*u)*(.6+.4*Math.sin(t*1.5+i*2.3)),()=>rr(x,y,w,3+u*5+wind*3,3,mix('#e2f0f3','#fff1d2',d)))}
 // ripples (remember / remembered)
 ripple(380,1500,17.5,t,'#ffffffcc');ripple(700,1560,19.25,t,'#fff2c8cc');ripple(330,1430,24.3,t,'#ffffffcc');ripple(760,1470,26.2,t,'#fff2c8cc');ripple(540,1520,29.6,t,'#ffffffaa');
 const drop=(x,yy,t0)=>{const k=(t-t0+.5)/.5;if(k>0&&k<1)circ(x,L(1250,yy,k*k),9,'#ffffffee')};drop(380,1500,17.5);drop(700,1560,19.25);drop(330,1430,24.3);drop(760,1470,26.2);
 // lotuses
 [[230,1640,1.25,12.8],[860,1720,1.05,13.4],[600,1830,.95,14.1],[120,1890,.8,30.4],[960,1560,.75,31]].forEach((l,i)=>{const o=E(t,l[3],2.2);lotus(l[0]+6*Math.sin(t*.7+i),l[1]+4*Math.sin(t+i),l[2],.2+.8*o,'#ffd86b')});
 // reeds
 for(const r of reeds){const sw=Math.sin(t*(1.3+wind*2.2)+r[3])*(10+wind*60)+wind*40;g.beginPath();g.moveTo(r[0],r[1]+400);g.quadraticCurveTo(r[0]+sw*.2,r[1]-r[2]*.5,r[0]+sw,r[1]-r[2]);g.strokeStyle=mix('#2f5446','#3f7552',d);g.lineWidth=9;g.lineCap='round';g.stroke();if(r[3]>4.5){g.save();g.translate(r[0]+sw,r[1]-r[2]);g.rotate(sw/200);g.beginPath();g.ellipse(0,-26,11,36,0,0,T2);g.fillStyle='#6b4a32';g.fill();g.restore()}}
 // blowing leaves
 A(wind,()=>{for(const l of leaves){const x=((l[0]+t*420*l[4])%1300)-110,y=(l[1]+Math.sin(t*2+l[3])*60+t*70)%1650;g.save();g.translate(x,y);g.rotate(t*3*l[4]+l[3]);g.beginPath();g.ellipse(0,0,l[2],l[2]*.45,0,0,T2);g.fillStyle=l[3]>4?'#a8743c':'#6f8f4a';g.fill();g.restore()}});
 // birds
 A(E(t,27,2),()=>{for(let i=0;i<6;i++){const x=(t-27)*70+i*80-180+(i%2)*30,y=520+(i%3)*46+Math.abs(i-2.5)*20;bird(x,y,Math.sin(t*8+i)*14,'#4d5b66')}});
 // verses
 const v1=win(t,11.6,15.4,.6);A(v1,()=>{glow(540,500,520,'#fff6d888');tx('أَلَا بِذِكْرِ ٱللَّهِ\nتَطْمَئِنُّ ٱلْقُلُوبُ',540,470,96,{f:AR,c:'#fffaf0',dir:'rtl',lh:1.7,st:INK+'88',sw:8,a:E(t,11.7,.8)});tx('সূরা আর-রাদ ১৩ : ২৮',540,690,46,{c:'#fff3cf',st:INK+'aa',sw:10})});
 const v2=win(t,15.4,23.0,.6);A(v2,()=>{glow(540,500,520,'#fff6d888');tx('فَاذْكُرُونِي أَذْكُرْكُمْ\nوَاشْكُرُوا لِي',540,470,92,{f:AR,c:'#fffaf0',dir:'rtl',lh:1.75,st:INK+'88',sw:8,a:E(t,15.6,.8)});tx('সূরা আল-বাকারা ২ : ১৫২',540,690,46,{c:'#fff3cf',st:INK+'aa',sw:10})});
 const c=cap(t,39.7);if(c){const verse=t>=11.6&&t<23;const yy=verse?960:860;const k=E(t,c[0]-.06,.45);tx(c[1],540,yy+18*(1-k),verse?72:86,{a:k,st:INK+'cc',sw:16,c:'#fff',lh:1.45})}
 A(E(t,39.8,.7),()=>tx('শেয়ার করুন',540,860,96,{c:'#fff',st:INK+'cc',sw:16}))}
