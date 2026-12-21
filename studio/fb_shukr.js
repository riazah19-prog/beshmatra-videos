const W=1080,H=1920,DUR=39.4,FONT="'Noto Serif Bengali'",AR="Amiri";
const INK='#0f3a44';
const CAPS=[[-1,'আজ সকালে,\nচোখ খুলতে পেরেছেন?'],[3.0,'এটাও একটা নিয়ামত।'],[4.5,'শ্বাস নিচ্ছেন।'],[5.65,'হাঁটছেন।'],[6.85,'প্রিয়জনের\nমুখ দেখছেন।'],[8.7,'কত কিছু\nআমরা পাই,'],[10.2,'কিন্তু খেয়াল\nকরি না।'],[11.85,'সূরা আন-নাহলে\nআল্লাহ বলেন,'],[13.95,'তোমরা আল্লাহর\nনিয়ামতসমূহকে\nগণনা করলে,'],[16.75,'তার সংখ্যা নির্ণয়\nকরতে পারবে না।'],[19.05,'আর সূরা ইবরাহীমে\nতিনি বলেন,'],[20.95,'যদি তোমরা কৃতজ্ঞতা\nপ্রকাশ করো,'],[23.05,'তাহলে আমি অবশ্যই\nতোমাদের জন্য\nবৃদ্ধি করে দেব।'],[26.25,'তাই, আজ\nঘুমানোর আগে,'],[28.35,'তিনটি নিয়ামতের\nকথা মনে করুন।'],[30.4,'আর মন থেকে,'],[31.4,'আল্লাহর শুকরিয়া\nআদায় করুন।'],[33.4,'আপনি আজ,\nকোন নিয়ামতের\nজন্য কৃতজ্ঞ?'],[36.35,'কমেন্টে লিখুন।']];
const q=R(412),mot=[...Array(230)].map(()=>[q()*W,q(),q()*9,q()]),rice=[...Array(210)].map((_,i)=>[(i/210)*(W+60)-30+q()*8,q(),q()*9]),birds=[...Array(7)].map(()=>[q()*500,q()*170,q()*9]),far=[...Array(26)].map((_,i)=>[i*46-30+q()*20,34+q()*46,q()]),clouds=[...Array(7)].map(()=>[q()*1500,150+q()*650,.7+q()*.8,q()]),leaf=[...Array(70)].map(()=>{const a=q()*T2,r=Math.sqrt(q());return[Math.cos(a)*r,Math.sin(a)*r*.78,q(),q()*9]});
function cloud(x,y,s,c){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=c;g.beginPath();for(const p of[[-110,10,46],[-55,-18,62],[15,-34,76],[80,-8,58],[128,14,40]]){g.moveTo(p[0]+p[2],p[1]);g.arc(p[0],p[1],p[2],0,T2)}g.rect(-150,8,310,46);g.fill();g.restore()}
function hut(x,y,s,d){g.save();g.translate(x,y);g.scale(s,s);rr(-62,-52,124,60,4,mix('#8a5f6a','#d9a06a',d));rr(-16,-40,32,48,3,mix('#4a3550','#7a4a34',d));g.beginPath();g.moveTo(-92,-46);g.quadraticCurveTo(0,-140,92,-46);g.closePath();g.fillStyle=mix('#6a4a62','#b5763c',d);g.fill();g.restore()}
function boat(x,y,s,d,t){g.save();g.translate(x,y+Math.sin(t*1.4)*4);g.rotate(Math.sin(t*1.1)*.015);g.scale(s,s);
 g.beginPath();g.moveTo(-120,-14);g.quadraticCurveTo(0,60,130,-26);g.quadraticCurveTo(0,20,-120,-14);g.fillStyle=mix('#3d2a44','#5b3524',d);g.fill();line([[0,14],[0,-210]],'#5b3524',7);
 g.beginPath();g.moveTo(6,-205);g.quadraticCurveTo(120+Math.sin(t)*8,-120,8,-20);g.closePath();g.fillStyle=mix('#e58a7a','#ff7a45',d);g.fill();g.beginPath();g.moveTo(-6,-185);g.quadraticCurveTo(-60,-110,-6,-28);g.closePath();g.fillStyle='#ffe6b8';g.fill();g.restore()}
function tree(x,y,k,bl,t,d){g.save();g.translate(x,y);g.scale(k,k);const c=mix('#4a3040','#7a4c30',d);
 g.beginPath();g.moveTo(-34,0);g.quadraticCurveTo(-14,-160,-20,-330);g.lineTo(22,-330);g.quadraticCurveTo(16,-160,42,0);g.closePath();g.fillStyle=c;g.fill();line([[0,-240],[-95,-370]],c,20);line([[4,-260],[105,-390]],c,20);
 const sw=Math.sin(t*.9)*6;for(const l of leaf)circ(l[0]*225+sw*(1-l[1]),-455+l[1]*200,58+l[2]*26,mix(mix('#2d5a5e','#2f8f55',d),mix('#4a7a70','#6cc06a',d),l[2]));
 if(bl>0)for(let i=0;i<leaf.length;i++){const l=leaf[i],p=cl(bl*3-l[2]*2);if(p<=0)continue;const px=l[3]*7%1;const xx=l[0]*245+sw,yy=-455+l[1]*225;if(i%3){for(let j=0;j<5;j++){const a=j*T2/5+l[3];circ(xx+Math.cos(a)*11*p,yy+Math.sin(a)*11*p,9*p,i%2?'#ffd3e2':'#fff')}circ(xx,yy,7*p,'#ffc93c')}else{circ(xx,yy+10,19*p,'#ffa62b');A(.6,()=>circ(xx-6,yy+4,6*p,'#ffe2a0'))}}
 g.restore()}
function orb(x,y,k,i,t){if(k<=0)return;g.save();g.translate(x,y+Math.sin(t*1.6+i*1.4)*10);g.scale(k,k);glow(0,0,210,'#fff2b8',.9);circ(0,0,112,'#ffffff');circ(0,0,100,['#ffe3a8','#ffd0d8','#c9efff'][i]);
 if(i==0){g.beginPath();g.moveTo(-64,0);g.quadraticCurveTo(0,-66,64,0);g.quadraticCurveTo(0,66,-64,0);g.fillStyle='#fff';g.fill();circ(0,0,27,'#1f6f7a');circ(0,0,12,'#0b2b33');circ(9,-9,6,'#fff')}
 if(i==1)heart(0,4,54,'#ef4a6b');
 if(i==2){g.beginPath();g.moveTo(0,-66);g.bezierCurveTo(56,8,46,60,0,60);g.bezierCurveTo(-46,60,-56,8,0,-66);g.fillStyle='#2f9fe0';g.fill();A(.7,()=>{g.beginPath();g.ellipse(-15,24,8,17,.3,0,T2);g.fillStyle='#fff';g.fill()})}g.restore()}
function draw(t){
 const d=IO(t,0,13),n=IO(t,13,14);
 const sk=g.createLinearGradient(0,0,0,1250);sk.addColorStop(0,mix(mix('#4b5fb0','#4aa3d8',d),'#2f9fd6',n));sk.addColorStop(.55,mix(mix('#c98ac0','#a6dbe6',d),'#a5e2ee',n));sk.addColorStop(1,mix(mix('#ffb08a','#ffe2ac',d),'#fff1c4',n));g.fillStyle=sk;g.fillRect(0,0,W,1300);
 const sy=L(1130,690,IO(t,0,30));glow(790,sy,560,'#fff0b8',.85);A(.4,()=>{g.save();g.translate(790,sy);g.rotate(t*.02);for(let i=0;i<16;i++){g.rotate(T2/16);g.beginPath();g.moveTo(0,0);g.lineTo(-60,-1300);g.lineTo(60,-1300);g.closePath();g.fillStyle='#fff6d024';g.fill()}g.restore()});circ(790,sy,92,'#fffbe6');
 for(const c of clouds)A(.75,()=>cloud(((c[0]+t*(8+c[3]*9))%1500)-200,c[1],c[2],mix('#ffd3d6','#ffffff',d)));
 for(const b of birds){const x=((b[0]+t*46)%1500)-150,y=300+b[1]+Math.sin(t+b[2])*12,f=Math.sin(t*6+b[2])*14;line([[x-24,y-f],[x,y],[x+24,y-f]],mix('#4a4270','#2f6480',d),6)}
 // far bank
 for(const f of far)circ(f[0],1205-f[1]*.4,f[1],mix(mix('#5d5a92','#4c9a78',d),mix('#7a6aa0','#7dbb7a',d),f[2]));
 g.fillStyle=mix('#5d5a92','#4c9a78',d);g.fillRect(0,1195,W,40);hut(610,1222,.95,d);hut(735,1226,.75,d);
 // river
 g.fillStyle=lin(mix('#e8a0a8','#9fdcea',d),mix('#7a74b8','#3f9fcb',d),1225,1500);g.fillRect(0,1225,W,320);A(.7,()=>{for(let i=0;i<26;i++){const y=1240+i*11,w=30+i*4;const x=790+Math.sin(i*2.1+t*1.3)*(20+i*3);line([[x-w,y],[x+w,y]],'#fff6d8',4)}});
 for(let i=0;i<14;i++){const x=(i*173+t*22)%1200-60,y=1262+(i*61)%200;line([[x,y],[x+80,y]],'#ffffff66',4)}
 boat(L(900,560,t/DUR),1345,.95,d,t);
 // near field
 g.beginPath();g.moveTo(-5,1470);g.quadraticCurveTo(400,1420,1085,1500);g.lineTo(1085,H+5);g.lineTo(-5,H+5);g.fillStyle=lin(mix('#5f7a72','#8cc152',d),mix('#4c5f5a','#c79a2c',d),1450,H);g.fill();
 tree(215,1600,L(.62,.92,IO(t,20,6)),IO(t,22.6,3),t,d);
 for(let r=0;r<4;r++)for(let i=r;i<rice.length;i+=4){const s=rice[i],y=1660+r*86,h=150+s[1]*50,w=Math.sin(t*1.5+s[0]*.012+s[2]*.3)*20;const c=mix(mix('#5a7a5c','#8a8a5a',s[1]),mix('#a8c23a','#eebf3c',s[1]),d);g.beginPath();g.moveTo(s[0],y+70);g.quadraticCurveTo(s[0],y-h*.4,s[0]+w+14,y-h*.72);g.strokeStyle=c;g.lineWidth=6;g.stroke();for(let k=0;k<5;k++)circ(s[0]+w+14+k*6,y-h*.72+k*k*2.6-4,7,mix('#c9a07a','#ffd45a',d))}
 g.fillStyle=mix('#6a7a5c','#d9a631',d);g.fillRect(0,1905,W,15);
 // countless blessings: lights rising
 const m=win(t,13.9,20,1.2);A(m,()=>{for(const s of mot){const u=(s[1]+t*.05*(1+s[3]))%1,y=L(1850,60,u);circ(s[0]+Math.sin(u*8+s[2])*36,y,4+s[3]*8,'#fff6c4');}});
 // petals after increase
 A(IO(t,24,2),()=>{for(let i=0;i<34;i++){const s=mot[i],u=(s[1]+t*.07)%1;g.save();g.translate((s[0]+t*30)%W,L(1000,1880,u));g.rotate(t+s[2]);g.beginPath();g.ellipse(0,0,13,7,0,0,T2);g.fillStyle='#ffd9e6';g.fill();g.restore()}});
 const vy=400,ar=(a,b,s,ref,z)=>A(win(t,a,b,.5),()=>{glow(540,vy,540,'#0f3a44',.38);tx(s,540,vy,z,{f:AR,c:'#fffdf2',dir:'rtl',lh:1.7,st:INK+'ee',sw:10});tx(ref,540,vy+215,46,{c:'#fff0b0',st:INK+'ee',sw:11})});
 ar(13.8,19.0,'وَإِن تَعُدُّواْ نِعۡمَةَ ٱللَّهِ\nلَا تُحۡصُوهَآ','সূরা আন-নাহল ১৬ : ১৮ (অংশ)',98);
 ar(20.8,26.4,'لَئِن شَكَرۡتُمۡ\nلَأَزِيدَنَّكُمۡ','সূরা ইবরাহীম ১৪ : ৭ (অংশ)',108);
 if(t<33.3)[0,1,2].forEach(i=>A(1-E(t,33,.3),()=>orb(230+i*310,540,pop(t,28.6+i*.45,.6),i,t)));
 const c=cap(t);if(c){const k=t<.2?1:E(t,c[0]-.06,.4),z=c[1].includes('\n')?76:84;tx(c[1],540,880+14*(1-k),z,{a:k,st:INK+'f2',sw:20,lh:1.42})}
 if(t>36.4){const p=pop(t,36.6,.5);g.save();g.translate(540,1060);g.scale(p,p);rr(-250,-60,500,120,60,'#ffffff');tx('শেয়ার করুন',0,2,58,{c:'#0f5a66'});g.restore()}
}
