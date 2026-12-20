const W=1080,H=1920,DUR=38.2,FONT="'Noto Serif Bengali'",AR="Amiri";
const INK='#1a1d4a';
const CAPS=[[-1,'মন খারাপ?'],[1.1,'কাউকে বলতে\nপারছেন না?'],[2.75,'মনে হচ্ছে,\nকেউ শুনছে না?'],[5.05,'তাহলে, কুরআনের\nএই কথাগুলো শুনুন।'],[7.75,'সূরা আল-বাকারায়\nআল্লাহ বলেন,'],[9.75,'আর আমার\nবান্দারা যখন,'],[12.0,'আমার সম্পর্কে\nতোমাকে জিজ্ঞেস করে,'],[14.3,'আমি তো\nকাছেই আছি।'],[15.9,'আহ্বানকারী যখন\nআমাকে ডাকে,'],[17.85,'আমি তার ডাকে\nসাড়া দিই।'],[19.3,'সূরা গাফিরে\nআল্লাহ বলেন,'],[21.1,'তোমাদের রব বলেন,'],[22.55,'তোমরা আমাকে ডাকো,'],[23.95,'আমি তোমাদের ডাকে\nসাড়া দেব।'],[25.9,'তাই, মনের কথাগুলো\nআল্লাহকে বলুন।'],[28.55,'কষ্টের কথা,'],[29.7,'ভয়ের কথা,'],[30.85,'আশার কথা।'],[31.55,'তিনি তো\nকাছেই আছেন।'],[33.15,'যার এটা শোনা দরকার,'],[34.7,'তার সাথে\nশেয়ার করুন।']];
const q=R(91),stars=[...Array(170)].map(()=>[q()*W,q()*1000,1+q()*2.8,q()*9]),motes=[...Array(46)].map(()=>[q()*W,q(),q()*9,q()]),grass=[...Array(30)].map(()=>[q()*W,q()]);
const dune=(s,b,a,f=1)=>{const r=R(s),ph=[r()*9,r()*9];return x=>b-a*(.6*Math.sin(x/(360*f)+ph[0])+.4*Math.sin(x/(170*f)+ph[1]))};
const D1=dune(4,1180,90,1.4),D2=dune(9,1330,70),D3=dune(15,1520,60,.8),D4=dune(21,1700,50,.7);
function fillTo(f,c,dx){g.beginPath();g.moveTo(-5,H+5);for(let x=-5;x<=W+20;x+=10)g.lineTo(x,f(x+dx));g.lineTo(W+20,H+5);g.fillStyle=c;g.fill()}
function palm(x,y,h,c,t,lean){g.save();g.translate(x,y);g.strokeStyle=c;g.lineCap='round';g.lineWidth=h*.07;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(lean*h*.3,-h*.5,lean*h*.25,-h);g.stroke();
 g.translate(lean*h*.25,-h);for(let i=0;i<7;i++){const a=-P/2+(i-3)*.45+Math.sin(t*.9+i)*.04;g.save();g.rotate(a);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(h*.28,-h*.1,h*.5,h*.12);g.quadraticCurveTo(h*.28,-h*.02,0,0);g.fillStyle=c;g.fill();g.restore()}g.restore()}
function lantern(x,y,s,on,t){g.save();g.translate(x,y);g.scale(s,s);glow(0,-40,260,'#ffd98a',.35+.5*on);
 g.strokeStyle='#5a3d2a';g.lineWidth=6;g.beginPath();g.arc(0,-150,22,P,0);g.stroke();
 g.beginPath();g.moveTo(-46,-125);g.lineTo(46,-125);g.lineTo(34,-100);g.lineTo(-34,-100);g.closePath();g.fillStyle='#8a5a32';g.fill();
 g.beginPath();g.moveTo(-34,-100);g.lineTo(34,-100);g.lineTo(42,20);g.lineTo(-42,20);g.closePath();g.fillStyle=mix('#d9a35a','#fff2c8',on);g.fill();
 for(const k of[-1,0,1])line([[k*18,-98],[k*21,18]],'#8a5a32',5);
 circ(0,-30,18+6*Math.sin(t*6)*on,'#fff7da');rr(-50,20,100,22,6,'#8a5a32');g.restore()}
function draw(t){
 const d=IO(t,25,10),w=IO(t,14.2,2.5);
 const top=mix('#2c4da8','#5f8fd8',d),mid=mix('#4a63c0','#c99ac8',d),low=mix('#7a7fd6','#ffc3a0',d);
 const sk=g.createLinearGradient(0,0,0,1300);sk.addColorStop(0,top);sk.addColorStop(.6,mid);sk.addColorStop(1,low);g.fillStyle=sk;g.fillRect(0,0,W,1350);
 A(1-d*.9,()=>{for(const s of stars)circ(s[0],s[1],s[2]*(.7+.3*Math.sin(t*2.2+s[3])),'#f2f5ff')});
 // crescent moon
 A(1-d*.6,()=>{glow(900,150,150,'#f6f3ffaa');circ(900,150,58,'#fbf8ec');circ(926,137,51,mix(top,mid,.08))});
 // shooting star when "I respond"
 if(t>17.9&&t<19.4){const k=E(t,17.9,1.3);const x=L(980,420,k),y=L(160,520,k);A(1-cl((t-18.9)/.5),()=>{line([[x,y],[x+170,y-110]],'#ffffffaa',5);circ(x,y,7,'#fff')})}
 // dawn glow on horizon
 A(d,()=>glow(540,1200,700,'#ffd7a6',.8));
 fillTo(D1,mix('#5d64b8','#d49a9a',d),t*3);
 fillTo(D2,mix('#4b5bb0','#c98a7c',d),t*5+300);
 // oasis pool with moon reflection
 const py=1430;g.save();g.beginPath();g.ellipse(760,py,250,46,0,0,T2);g.fillStyle=mix('#3f7fd0','#7fb6e6',d);g.fill();g.clip();
 for(let i=0;i<5;i++)line([[560+i*30,py-20+i*9],[680+i*40+Math.sin(t*2+i)*20,py-20+i*9]],'#ffffff55',4);A(1-d*.6,()=>circ(800,py,14,'#fbf8ecaa'));g.restore();
 palm(600,1440,300,mix('#2d3d7a','#5c4a5a',d),t,-.5);palm(930,1450,360,mix('#2d3d7a','#5c4a5a',d),t,.4);palm(1030,1460,250,mix('#34468a','#6a5560',d),t,-.3);
 fillTo(D3,mix('#5a6fc4','#e0a98a',d),t*7+700);
 // lantern lights up at "I am near"
 const on=Math.max(.15,w);lantern(300,1640,1.2,on,t);
 A(w,()=>{for(const m of motes){const u=(m[1]+t*.06*(1+m[3]))%1;const y=L(1560,500,u),x=300+Math.sin(u*9+m[2])*L(40,260,u)+(m[0]-540)*u*.4;circ(x,y,3+m[3]*4,'#fff3c0'+(u<.8?'cc':'55'))}});
 fillTo(D4,mix('#6a7fd0','#efb995',d),t*9+1100);
 for(const s of grass){const x=s[0],y=D4(x+t*9+1100)+8;for(let k=-2;k<=2;k++)line([[x,y],[x+k*10+Math.sin(t*1.3+s[1]*9)*5,y-40-Math.abs(k)*-6]],mix('#3e5aa8','#a87a5a',d),4)}
 // verses (Arabic shown as text, never recited)
 const vy=430;
 A(win(t,9.7,19.3,.6),()=>{glow(540,vy,520,'#fff6dc55');tx('فَإِنِّي قَرِيبٌ أُجِيبُ\nدَعۡوَةَ ٱلدَّاعِ إِذَا دَعَانِ',540,vy,84,{f:AR,c:'#fffaf0',dir:'rtl',lh:1.75,st:INK+'dd',sw:9,a:E(t,9.8,.8)});tx('সূরা আল-বাকারা ২ : ১৮৬',540,vy+225,46,{c:'#fff3cf',st:INK+'bb',sw:10})});
 A(win(t,21.0,27.6,.6),()=>{glow(540,vy,520,'#fff6dc55');tx('وَقَالَ رَبُّكُمُ\nٱدۡعُونِيٓ أَسۡتَجِبۡ لَكُمۡ',540,vy,88,{f:AR,c:'#fffaf0',dir:'rtl',lh:1.75,st:INK+'dd',sw:9,a:E(t,21.1,.8)});tx('সূরা গাফির ৪০ : ৬০',540,vy+225,46,{c:'#fff3cf',st:INK+'bb',sw:10})});
 const c=cap(t,36.0);if(c){const k=t<0.2?1:E(t,c[0]-.06,.45);const one=!c[1].includes('\n');tx(c[1],540,900+16*(1-k),one?84:74,{a:k,st:INK+'ee',sw:18,c:'#fff',lh:1.45})}
 A(E(t,36.0,.6),()=>tx('শেয়ার করুন',540,900,96,{c:'#fff',st:INK+'cc',sw:16}))}
