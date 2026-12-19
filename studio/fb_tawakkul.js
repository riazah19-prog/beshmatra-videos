const W=1080,H=1920,DUR=55,FONT="'Noto Serif Bengali'",AR="Amiri";
const INK='#1b1f45';
const CAPS=[[-1,'কখনো কি মনে হয়,'],[1.5,'সব দরজা\nবন্ধ হয়ে গেছে?'],[3.9,'অনেক চেষ্টা করছেন,'],[5.6,'তবুও পথ\nদেখছেন না?'],[7.5,'তাহলে, কুরআনের\nএই কথাগুলো শুনুন।'],[10.7,'সূরা আত-তালাকে\nআল্লাহ বলেন,'],[12.9,'আর যে ব্যক্তি আল্লাহর\nউপর নির্ভর করবে,'],[15.6,'তার জন্য তিনিই\nযথেষ্ট হবেন।'],[18.0,'সূরা আলে-ইমরানে,'],[19.6,'আল্লাহ তাঁর\nরাসূলকে বলেন,'],[21.6,'যখন সিদ্ধান্ত নেবেন,'],[23.3,'তখন আল্লাহর উপর\nভরসা করুন।'],[25.4,'নিশ্চয়ই আল্লাহ,\nভরসাকারীদের ভালোবাসেন।'],[28.6,'তাই ভরসা মানে,'],[29.8,'হাত গুটিয়ে\nবসে থাকা নয়।'],[31.5,'নিজের সাধ্যমতো\nচেষ্টা করুন,'],[33.6,'তারপর ফলাফল,\nআল্লাহর হাতে ছেড়ে দিন।'],[37.1,'যখন মুমিনদের\nশত্রুর ভয় দেখানো হলো,'],[40.0,'তাঁরা বলেছিলেন,'],[41.2,'আল্লাহই আমাদের\nজন্য যথেষ্ট,'],[43.3,'আর তিনি কতই না\nউত্তম কর্মবিধায়ক।'],[46.3,'আজ যে দুশ্চিন্তায়\nআছেন,'],[48.2,'এই কথাটি\nমনে রাখুন।'],[50.0,'যার এটা শোনা দরকার,'],[51.7,'তার সাথে\nশেয়ার করুন।']];
const q=R(37),stars=[...Array(140)].map(()=>[q()*W,q()*900,1+q()*2.6,q()*9]),pines=[...Array(34)].map((_,i)=>{const s=i<17?-1:1;return[s<0?q()*330:W-q()*330,1420+q()*420,120+q()*170,q()]}),fl=[...Array(40)].map(()=>[q()*W,1500+q()*400,q()*9,q()]),mists=[...Array(6)].map(()=>[q()*1400,1050+q()*350,300+q()*250,q()]);
const ridge=(s,b,a,f=1)=>{const r=R(s),ph=[r()*9,r()*9,r()*9];return x=>b-a*(.55*Math.sin(x/(300*f)+ph[0])+.3*Math.sin(x/(130*f)+ph[1])+.15*Math.sin(x/(53*f)+ph[2]))};
const M1=ridge(3,980,170,1.3),M2=ridge(8,1110,120),M3=ridge(13,1250,90,.8);
function mount(f,c,dx,base=H){g.beginPath();g.moveTo(-5,base);for(let x=-5;x<=W+20;x+=10)g.lineTo(x,f(x+dx));g.lineTo(W+20,base);g.fillStyle=c;g.fill()}
function pine(x,y,h,c){g.fillStyle=c;for(let k=0;k<4;k++){const yy=y-h*k*.22,w=h*(.36-k*.07);g.beginPath();g.moveTo(x-w,yy);g.lineTo(x,yy-h*.42);g.lineTo(x+w,yy);g.fill()}rr(x-6,y-4,12,40,3,c)}
function bird(x,y,f,c){g.beginPath();g.moveTo(x-24,y-f);g.quadraticCurveTo(x-9,y-8,x,y);g.quadraticCurveTo(x+9,y-8,x+24,y-f);g.strokeStyle=c;g.lineWidth=5;g.lineCap='round';g.stroke()}
// winding path from bottom to the gap between hills
function pathPts(){const p=[];for(let i=0;i<=40;i++){const u=i/40,y=L(H+20,1170,Math.pow(u,.8)),x=540+Math.sin(u*5.2)*L(260,30,u)+L(0,20,u);p.push([x,y,L(220,10,u)])}return p}
const PP=pathPts();
function draw(t){
 const d=IO(t,6,16),gold=IO(t,24,14),late=IO(t,40,10);
 const top=mix(mix('#20306e','#4f5ea8',d),mix('#6fa6dc','#8cc4ee',late),gold),mid=mix(mix('#3a4a92','#c48bb0',d),'#f2a98a',gold),low=mix(mix('#5a6ab0','#ffb99a',d),'#ffcf9c',gold);
 const sk=g.createLinearGradient(0,0,0,1260);sk.addColorStop(0,top);sk.addColorStop(.62,mid);sk.addColorStop(1,low);g.fillStyle=sk;g.fillRect(0,0,W,1300);
 A(1-d*1.2,()=>{for(const s of stars)circ(s[0],s[1],s[2]*(.7+.3*Math.sin(t*2.4+s[3])),'#eef2ff')});
 A(1-d,()=>{glow(820,260,160,'#f4f6ffaa');circ(820,260,52,'#f2f4ff');circ(842,248,48,mix('#20306e','#4f5ea8',d))});
 const sy=L(1300,1080,IO(t,8,30));A(d,()=>{glow(540,sy,600,'#ffd9a099');circ(540,sy,96,'#fff6dc')});
 // god rays after the verse
 A(IO(t,12.6,3)*.55,()=>{g.save();g.translate(540,sy);for(let i=0;i<14;i++){const a=-P+i*P/13+Math.sin(t*.3+i)*.02;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a-.035)*1700,Math.sin(a-.035)*1700);g.lineTo(Math.cos(a+.035)*1700,Math.sin(a+.035)*1700);g.closePath();g.fillStyle='#fff3d01c';g.fill()}g.restore()});
 mount(M1,mix(mix('#2a3a7a','#6c6fae',d),'#8fa6c8',gold),t*2);
 for(const m of mists){const x=((m[0]+t*(14+m[3]*16))%1700)-300;A(.35+.25*d,()=>{g.beginPath();g.ellipse(x,m[1],m[2],46,0,0,T2);g.fillStyle=mix('#9aa6dd','#fff1e6',d)+'88';g.fill()})}
 mount(M2,mix(mix('#24356c','#4f6f9a',d),'#5f8f86',gold),t*4+200);
 mount(M3,mix(mix('#1f4064','#3f6f6a',d),'#4f8f5e',gold),t*6+500);
 // valley floor
 const fg=g.createLinearGradient(0,1200,0,H);fg.addColorStop(0,mix(mix('#2b5470','#4c8a6a',d),'#62a668',gold));fg.addColorStop(1,mix(mix('#1f4d6a','#2f6f56',d),'#3f8a52',gold));g.fillStyle=fg;g.beginPath();g.moveTo(0,1250);for(let x=0;x<=W;x+=20)g.lineTo(x,M3(x+t*6+500)+40);g.lineTo(W,H);g.lineTo(0,H);g.fill();
 // the path: dark at start, lights up step by step after the verse
 const lit=IO(t,13,12);
 for(let i=0;i<PP.length-1;i++){const a=PP[i],b=PP[i+1],u=i/PP.length;const on=cl((lit*1.15-u)*6);line([a,b],mix(mix('#3c5a78','#d9b98a',d),'#ffe3a0',on),a[2]);if(on>.05&&i%3==0)A(on*.5,()=>glow(a[0],a[1],a[2]*1.2,'#fff1c0',.6))}
 for(let i=0;i<PP.length;i+=4){const p=PP[i];const k=i/PP.length;if(lit*1.15>k)A(cl((lit*1.15-k)*5),()=>circ(p[0]+Math.sin(i)*p[2]*.35,p[1]-6,4+p[2]*.03,'#fff8de'))}
 // pines
 for(const p of pines){const sw=Math.sin(t*1.1+p[3]*9)*3;pine(p[0]+sw,p[1],p[2],mix(mix('#1b3550','#24543f',d),'#2f6a40',gold))}
 // fireflies at night, flowers at day
 A(1-d,()=>{for(const f of fl)glow(f[0]+20*Math.sin(t*.8+f[2]),f[1]+15*Math.cos(t+f[2]),18,'#fff3a0',.6+.4*Math.sin(t*3+f[2]))});
 A(gold,()=>{for(const f of fl){const x=f[0],y=f[1]+60;g.save();g.translate(x,y);const s=E(t,26+f[3]*6,1.2);g.scale(s,s);for(let k=0;k<5;k++){g.rotate(T2/5);g.beginPath();g.ellipse(0,-9,6,10,0,0,T2);g.fillStyle=f[3]>.5?'#fff2f6':'#ffe08a';g.fill()}circ(0,0,5,'#f2a03c');g.restore()}});
 // birds
 A(E(t,30,2),()=>{for(let i=0;i<7;i++){const x=(t-30)*65+i*70-200+(i%2)*28,y=420+(i%3)*44+Math.abs(i-3)*18;bird(x,y,Math.sin(t*8+i)*13,'#3a4664')}});
 // verses (Arabic shown as text, never recited)
 const vy=430;
 A(win(t,12.7,18.0,.6),()=>{glow(540,vy,520,'#fff6dc66');tx('وَمَن يَتَوَكَّلْ عَلَى ٱللَّهِ\nفَهُوَ حَسْبُهُۥٓ',540,vy,94,{f:AR,c:'#fffaf0',dir:'rtl',lh:1.7,st:INK+'dd',sw:9,a:E(t,12.8,.8)});tx('সূরা আত-তালাক ৬৫ : ৩',540,vy+225,46,{c:'#fff3cf',st:INK+'bb',sw:10})});
 A(win(t,21.4,28.5,.6),()=>{glow(540,vy,520,'#fff6dc66');tx('فَإِذَا عَزَمۡتَ فَتَوَكَّلۡ عَلَى ٱللَّهِۚ\nإِنَّ ٱللَّهَ يُحِبُّ ٱلۡمُتَوَكِّلِينَ',540,vy,74,{f:AR,c:'#fffaf0',dir:'rtl',lh:1.8,st:INK+'dd',sw:8,a:E(t,21.5,.8)});tx('সূরা আলে-ইমরান ৩ : ১৫৯',540,vy+225,46,{c:'#fff3cf',st:INK+'bb',sw:10})});
 A(win(t,41.0,46.3,.6),()=>{glow(540,vy,520,'#fff6dc66');tx('حَسْبُنَا ٱللَّهُ\nوَنِعْمَ ٱلْوَكِيلُ',540,vy,100,{f:AR,c:'#fffaf0',dir:'rtl',lh:1.6,st:INK+'dd',sw:9,a:E(t,41.2,.8)});tx('সূরা আলে-ইমরান ৩ : ১৭৩',540,vy+225,46,{c:'#fff3cf',st:INK+'bb',sw:10})});
 const c=cap(t,53.2);if(c){const k=t<0.2?1:E(t,c[0]-.06,.45);const one=!c[1].includes('\n');tx(c[1],540,900+16*(1-k),one?84:74,{a:k,st:INK+'ee',sw:18,c:'#fff',lh:1.45})}
 A(E(t,53.2,.6),()=>tx('শেয়ার করুন',540,900,96,{c:'#fff',st:INK+'cc',sw:16}))}
