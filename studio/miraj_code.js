const W=1920,H=1080,FONT="'Hind Siliguri'",SE="'Noto Serif Bengali'",AR="Amiri";
const GOLD='#f3c969',CRM='#fff6e3',NAVY='#0b1d3a',TEAL='#1f8a85',VIO='#2a2160';
const rnd=R(1225),STARS=[...Array(320)].map(()=>[rnd()*W,rnd()*H*0.8,rnd()*2.2+.5,rnd()*6]);
const MOTE=[...Array(90)].map(()=>[rnd(),rnd(),rnd(),rnd()]);
function ridge(y0,amp,seed,col,t=0,sp=0){const q=R(seed);const ph=[q()*6,q()*6,q()*6];g.beginPath();g.moveTo(-10,H+10);for(let x=-10;x<=W+10;x+=20){const xx=x+t*sp;g.lineTo(x,y0+amp*(.5*Math.sin(xx/260+ph[0])+.3*Math.sin(xx/110+ph[1])+.2*Math.sin(xx/47+ph[2])))}g.lineTo(W+10,H+10);g.closePath();g.fillStyle=col;g.fill()}
function stars(t,a=1,lim=H*.8){A(a,()=>{for(const s of STARS){if(s[1]>lim)continue;const tw=.55+.45*Math.sin(t*1.7+s[3]);circ(s[0],s[1],s[2],`rgba(255,250,235,${(tw*.9).toFixed(2)})`)}})}
function moon(x,y,r,bgc){glow(x,y,r*4,'#fff3cf55');circ(x,y,r,'#fff3cf');circ(x+r*.42,y-r*.18,r*.86,bgc)}
function sky(c1,c2,c3){const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,c1);q.addColorStop(.6,c2);q.addColorStop(1,c3);g.fillStyle=q;g.fillRect(0,0,W,H)}
function rays(x,y,n,len,c,t,a=.25,dir=-P/2){A(a,()=>{for(let i=0;i<n;i++){const an=dir+(i-(n-1)/2)*.16+.03*Math.sin(t*.3+i);g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(an-.04)*len,y+Math.sin(an-.04)*len);g.lineTo(x+Math.cos(an+.04)*len,y+Math.sin(an+.04)*len);g.closePath();g.fillStyle=c;g.fill()}})}
function star8(x,y,r,c){g.beginPath();for(let i=0;i<16;i++){const r2=i%2?r*.62:r,an=i*P/8;g.lineTo(x+Math.cos(an)*r2,y+Math.sin(an)*r2)}g.closePath();g.fillStyle=c;g.fill()}
function palm(x,y,s,c){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(-6,0);g.quadraticCurveTo(10,-90,4,-180);g.lineTo(12,-180);g.quadraticCurveTo(20,-90,8,0);g.closePath();g.fillStyle=c;g.fill();for(let i=0;i<7;i++){const an=-P+i*P/6;g.beginPath();g.moveTo(8,-180);g.quadraticCurveTo(8+Math.cos(an)*60,-180+Math.sin(an)*40-30,8+Math.cos(an)*110,-170+Math.sin(an)*60+30);g.strokeStyle=c;g.lineWidth=10;g.lineCap='round';g.stroke()}g.restore()}
function motes(t,c,a=.6,sp=.04){for(const m of MOTE){const u=(t*sp*(.5+m[2])+m[0])%1;A(a*Math.sin(P*u),()=>circ((m[1]*W+60*Math.sin(t*.3+m[3]*6))%W,H-u*H,1.5+m[3]*3,c))}}
function water(y0,c1,c2,t,refl){g.fillStyle=lin(c1,c2,y0,H);g.fillRect(0,y0,W,H-y0);if(refl)for(let i=0;i<34;i++){const y=y0+8+i*((H-y0)/34);const w=(refl[2]-i*refl[2]/40)+30*Math.sin(t+i);A(.4,()=>rr(refl[0]-w,y,w*2,3,2,refl[1]))}}
function hills(t,cols,y=760,seed=11){cols.forEach((c,i)=>ridge(y+i*70,50-i*8,seed+i*2,c,t,3+i*4))}
function city(x0,y0,s,c,win){g.save();g.translate(x0,y0);g.scale(s,s);g.fillStyle=c;const B=[[0,120,90],[90,180,70],[160,100,120],[280,220,60],[340,140,100],[440,90,80],[520,170,110],[630,120,90],[720,200,70],[790,110,130]];
 for(const b of B){g.fillRect(b[0],-b[1],b[2],b[1]+10)}
 [[205,100,46],[575,170,52],[855,110,58]].forEach(d=>{g.beginPath();g.arc(d[0],-d[1],d[2],P,0);g.fill();g.fillRect(d[0]-3,-d[1]-d[2]-26,6,26)});
 g.fillRect(300,-300,16,300);g.beginPath();g.arc(308,-300,14,P,0);g.fill();
 if(win)for(let i=0;i<26;i++){const b=B[i%B.length];A(.8,()=>rr(b[0]+12+(i*17)%Math.max(20,b[2]-30),-b[1]+20+(i*23)%Math.max(30,b[1]-40),10,16,3,win))}g.restore()}
function kaaba(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);glow(0,-120,420,'#ffe9b044');g.beginPath();g.moveTo(-150,0);g.lineTo(-150,-260);g.lineTo(0,-300);g.lineTo(150,-260);g.lineTo(150,0);g.lineTo(0,30);g.closePath();g.fillStyle='#14110f';g.fill();
 g.beginPath();g.moveTo(-150,-205);g.lineTo(0,-243);g.lineTo(150,-205);g.lineTo(150,-188);g.lineTo(0,-226);g.lineTo(-150,-188);g.closePath();g.fillStyle='#d4a640';g.fill();line([[0,-300],[0,30]],'#2a2420',3);g.restore()}
function vessel(x,y,s,body,fill,glowc){g.save();g.translate(x,y);g.scale(s,s);if(glowc)glow(0,-80,260,glowc);g.beginPath();g.moveTo(-80,-160);g.quadraticCurveTo(-100,-40,-40,0);g.lineTo(40,0);g.quadraticCurveTo(100,-40,80,-160);g.closePath();g.fillStyle=body;g.fill();g.beginPath();g.ellipse(0,-160,80,18,0,0,T2);g.fillStyle=fill;g.fill();rr(-12,0,24,50,6,body);rr(-60,48,120,18,9,body);g.restore()}
function lampFrame(x,y,s,lit,t){g.save();g.translate(x,y);g.scale(s,s);const fl=.85+.15*Math.sin(t*6+x);if(lit>0)glow(0,0,180*fl,'#ffcf7a',lit);line([[0,-130],[0,-90]],'#3a2a1a',4);g.beginPath();g.moveTo(-40,-90);g.lineTo(40,-90);g.lineTo(55,-20);g.lineTo(30,60);g.lineTo(-30,60);g.lineTo(-55,-20);g.closePath();g.fillStyle='#4a3420';g.fill();g.beginPath();g.moveTo(-30,-75);g.lineTo(30,-75);g.lineTo(42,-20);g.lineTo(22,48);g.lineTo(-22,48);g.lineTo(-42,-20);g.closePath();g.fillStyle=mix('#3a3050','#ffd98a',lit);g.fill();g.restore()}
function arch(x,y,w,h,c){g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x-w/2,y-h+w/2);g.quadraticCurveTo(x-w/2,y-h,x,y-h-w*.25);g.quadraticCurveTo(x+w/2,y-h,x+w/2,y-h+w/2);g.lineTo(x+w/2,y);g.closePath();g.fillStyle=c;g.fill()}
function lotus(x,y,s,t,c1,c2){g.save();g.translate(x,y);g.scale(s,s);rr(-14,-20,28,620,10,'#5a4a3a');
 const br=[[-1,-120,.9],[1,-180,.8],[-1,-260,.7],[1,-330,.6],[-1,-400,.55],[1,-450,.45]];
 for(const b of br){g.save();g.translate(0,b[1]+300);g.rotate(b[0]*(.9+.05*Math.sin(t*.5)));line([[0,0],[0,-260*b[2]]],'#6a5a44',10);for(let k=0;k<9;k++){const yy=-60-k*22*b[2];g.save();g.translate(k%2?14:-14,yy);g.rotate((k%2?1:-1)*.8);g.beginPath();g.ellipse(0,0,42*b[2],18*b[2],0,0,T2);g.fillStyle=k%3?c1:c2;g.fill();g.restore()}g.restore()}
 g.restore()}
function pattern(t,c1,c2,col,a=.3){bg(lin(c1,c2));g.save();g.translate(W/2,H/2);g.rotate(t*.01);for(let y=-8;y<=8;y++)for(let x=-12;x<=12;x++){const px=x*150+(y%2)*75,py=y*130;const d=Math.hypot(px,py)/1100;star8(px,py,58,col.replace('A',(a-d*.18).toFixed(3)))}g.restore()}
// ---------- scenes ----------
const S={
nightMakkah(t){sky('#0d1f4a','#2a4c8c','#6b78b8');stars(t);moon(1540,200,64,'#163066');
 hills(t,['#56609e','#3f4a86','#2f386e'],720,5);city(80,960,1.15,'#1d2350','#ffd98a');kaaba(1180,965,.55,t);ridge(990,16,9,'#1a2048',t,10);g.fillStyle='#1a2048';g.fillRect(0,1000,W,80);motes(t,'#ffe9b0',.4)},
skyLayers(t,lt){sky('#060c2a','#1b2466','#46309a');stars(t,1,H);for(let i=0;i<7;i++){const r=180+i*120+10*Math.sin(t*.5+i);A(.22+.04*i,()=>{g.beginPath();g.ellipse(960,1220,r*1.9,r,0,0,T2);g.strokeStyle=i%2?'#9fb4ff':'#f3c969';g.lineWidth=6;g.stroke()})}
 rays(960,1180,15,1500,'#cfd8ff',t,.12);glow(960,1100,600,'#9fb4ff33');motes(t,'#fff3d0',.6,.06)},
lanternPath(t,lt){sky('#13234f','#3e3f86','#c8788a');stars(t,.8,500);ridge(640,40,31,'#3a3a70',t,3);ridge(720,30,33,'#2d2c5c',t,6);g.fillStyle=lin('#2d2c5c','#1a1a3c',740,H);g.fillRect(0,740,W,340);
 g.beginPath();g.moveTo(860,740);g.lineTo(1060,740);g.lineTo(1500,H);g.lineTo(420,H);g.closePath();g.fillStyle='#4a3f6a';g.fill();
 for(let i=0;i<6;i++){const k=i/5;const y=760+k*300,dx=120+k*520;[-1,1].forEach(sd=>{const lit=cl((lt-i*.8)/1.2);lampFrame(960+sd*dx,y-60*(1-k),.5+k*.9,lit,t)})}},
calligraphy(t){bg(lin('#10294a','#0a1a32'));g.save();g.globalAlpha=.25;g.translate(W/2,H/2);g.rotate(-t*.006);for(let y=-6;y<=6;y++)for(let x=-9;x<=9;x++)star8(x*180+(y%2)*90,y*160,50,'#f3c969');g.restore();
 glow(960,470,640,'#1f8a8555');A(.18,()=>tx('ٱلۡإِسۡرَاءُ',960,470,300,{f:AR,dir:'rtl',c:GOLD}));motes(t,'#f3c969',.5,.03)},
desertNight(t){sky('#132a5e','#30508e','#7b7ab8');stars(t);moon(420,220,56,'#203c78');ridge(760,50,41,'#4b5d9e',t,6);ridge(840,40,43,'#c9a77a',t,12);ridge(920,34,45,'#b08a5e',t,20);ridge(1000,26,47,'#94704a',t,28);
 for(let i=0;i<5;i++)palm(1200+i*150,890+(i%2)*25,.8+(i%3)*.12,'#2b2440')},
kaabaNight(t){sky('#0f1d40','#283f7a','#55609a');stars(t,.9,520);for(let i=0;i<5;i++){const x=200+i*380;rr(x-26,420,52,600,8,'#262a50');circ(x,410,30,'#262a50');rr(x-6,350,12,60,4,'#262a50')}
 arch(960,1080,1500,560,'#1c2046');g.fillStyle=lin('#b9b2c8','#7d7898',780,H);g.fillRect(0,780,W,300);for(let i=0;i<14;i++)line([[0,800+i*22],[W,800+i*22]],'#ffffff14',2);
 kaaba(960,860,1.05,t);glow(960,520,700,'#fff1c833');motes(t,'#ffffff',.35,.03)},
zamzamLight(t){sky('#0d2b46','#15507a','#2a8aa8');rays(960,-80,13,1300,'#e6fbff',t,.16,P/2);glow(960,640,520,'#bff3ff66');
 water(760,'#1d7aa0','#0d3550',t,[960,'#d8f8ff',200]);for(let i=0;i<40;i++){const u=(t*.25+i/40)%1;A(.7*(1-u),()=>circ(960+260*Math.sin(i*2.1+t*.4)*(1-u*.5),760-u*520,4+3*(i%3),'#e6fbff'))}
 g.save();g.translate(960,620);const k=.5+.5*Math.sin(t*.8);glow(0,0,200,'#ffd98a',.6+.3*k);g.beginPath();g.ellipse(0,0,150,40,0,0,T2);g.fillStyle='#d9a740';g.fill();g.beginPath();g.ellipse(0,-8,120,26,0,0,T2);g.fillStyle='#fff1c0';g.fill();g.restore()},
starRoad(t,lt){sky('#050a24','#141c58','#3a2a7a');stars(t,1,H);g.save();g.translate(960,H);for(let i=0;i<40;i++){const u=((t*.35+i/40)%1);const y=-u*u*700,w=10+(1-u)*90;A(.7*(1-u),()=>rr(-w/2+30*Math.sin(u*6+t*.2),y-6,w,6+12*(1-u),4,'#f3c969'))}g.restore();
 for(let i=0;i<60;i++){const u=((t*.5+i/60)%1);const an=(i*2.39)%T2;const r=u*u*1300;A(u,()=>line([[960+Math.cos(an)*r*.9,420+Math.sin(an)*r*.55],[960+Math.cos(an)*r,420+Math.sin(an)*r*.6]],'#e9eeff',2))}glow(960,420,260,'#ffffffaa')},
oldCity(t){sky('#1a2350','#6a4a8a','#e29a7a');stars(t,.5,300);moon(1500,230,50,'#40306e');glow(960,700,800,'#ffcf9a44');
 ridge(780,60,51,'#6a5a7a',t,2);g.fillStyle='#4a3a5a';
 // olive trees
 for(let i=0;i<10;i++){const x=60+i*200;g.save();g.translate(x,900);rr(-8,-60,16,70,6,'#3a2a2a');[[0,-90,60],[-40,-70,40],[40,-72,44]].forEach(b=>circ(b[0],b[1],b[2],'#5a6a4a'));g.restore()}
 city(420,930,1.2,'#3a2a48','#ffcf7a');rr(0,920,W,30,0,'#4a3650');g.fillStyle='#2e2238';g.fillRect(0,940,W,140);for(let i=0;i<40;i++)rr((i*97)%W,960+(i*31)%100,60,20,4,'#3a2c46')},
prayerRows(t){bg(lin('#1b1430','#3a2a40'));for(let i=0;i<7;i++){const x=180+i*260;arch(x,1080,220,640,'#2a2040');A(.6,()=>arch(x,1080,170,600,mix('#3a2a50','#ffcf8a',.25+.15*Math.sin(t*.7+i))))}
 g.fillStyle='#5a2a2a';g.fillRect(0,880,W,200);for(let r=0;r<3;r++)for(let i=0;i<12;i++){const x=40+i*160+(r%2)*80,y=900+r*60;g.save();g.translate(x,y);g.scale(1,.35);rr(-60,-90,120,180,20,['#8a2a2a','#2a5a4a','#6a4a1a'][(i+r)%3]);g.restore()}
 glow(960,300,600,'#fff1c833');lampFrame(960,180,.9,1,t);motes(t,'#ffe9b0',.4)},
skyGate(t,lt){sky('#081236','#1e2c78','#5a4aa8');stars(t,1,H);const op=cl((lt-1)/6);g.save();g.translate(960,980);arch(0,0,700,820,'#c9a24a');arch(0,0,620,760,'#0e1840');
 g.save();g.beginPath();g.rect(-310,-900,620,900);g.clip();glow(0,-420,500,'#fff6d6',op);rays(0,-420,13,900,'#fff6d6',t,.25*op,0);g.restore();
 [-1,1].forEach(sd=>{g.save();g.translate(sd*310,0);g.scale(1-op*.85,1);rr(sd<0?0:-310,-760,310,760,0,'#25306a');for(let k=0;k<4;k++)star8(sd<0?155:-155,-640+k*170,40,'#c9a24a88');g.restore()});g.restore();
 for(let i=0;i<6;i++)ridge(1000+i*4,10,61+i,'#0e1840',t,2)},
sevenRings(t,lt){sky('#071030','#18225e','#30307a');stars(t,1,H);const RT=['প্রথম আকাশে','দ্বিতীয় আকাশে','তৃতীয় আকাশে','চতুর্থ আকাশে','পঞ্চম আকাশে','ষষ্ঠ আকাশে','আর সপ্তম আকাশে'].map(w=>(CAPS.find(c=>c[1].startsWith(w))||[1e9])[0]);let n=1;RT.forEach((r,j)=>{if(t>=r-.1)n=Math.max(n,j+1)});for(let i=0;i<7;i++){const y=860-i*110;const a=i<n?1:.18;A(a,()=>{g.beginPath();g.ellipse(960,y,820-i*70,46,0,0,T2);g.strokeStyle=i==n-1?GOLD:'#9fb4ff';g.lineWidth=i==n-1?8:4;g.stroke();if(i<n)glow(960,y,300,i==n-1?'#f3c96955':'#9fb4ff22')});
 if(i<n)tx(['প্রথম','দ্বিতীয়','তৃতীয়','চতুর্থ','পঞ্চম','ষষ্ঠ','সপ্তম'][i]+' আকাশ',960,y-8,34,{c:i==n-1?GOLD:'#cfd8ff',a:.9})}},
auroraSky(t){sky('#061428','#0e2a48','#1a3a5a');stars(t,.8,600);for(let k=0;k<4;k++){g.beginPath();for(let x=0;x<=W;x+=20){const y=260+k*60+60*Math.sin(x/300+t*.3+k)+30*Math.sin(x/90-t*.5);x?g.lineTo(x,y):g.moveTo(x,y)}g.strokeStyle=['#4affc855','#8a7aff44','#4ad0ff44','#f3c96933'][k];g.lineWidth=70-k*10;g.stroke()}
 ridge(860,50,71,'#0c1e30',t,3);water(900,'#16324e','#0a1626',t,[960,'#8affd0',160])},
houseLight(t){sky('#050a20','#121a4a','#2a2a6a');stars(t,1,H);g.save();g.translate(960,560);g.rotate(t*.02);for(let i=0;i<12;i++){g.rotate(T2/12);A(.15,()=>rr(-6,0,12,900,6,'#fff6d6'))}g.restore();
 glow(960,560,520,'#fff3d066');g.save();g.translate(960,600);g.beginPath();g.moveTo(-200,120);g.lineTo(-200,-120);g.lineTo(0,-170);g.lineTo(200,-120);g.lineTo(200,120);g.closePath();g.fillStyle='#fff6e0';A(.9,()=>g.fill());g.restore();
 for(let i=0;i<120;i++){const u=(t*.12+i/120)%1;const an=i*2.4;const r=600*(1-u);A(Math.sin(P*u)*.7,()=>circ(960+Math.cos(an+t*.2)*r*1.4,600+Math.sin(an+t*.2)*r*.6,2.5,'#fff3d0'))}},
twoCups(t,lt){bg(lin('#1e1830','#3a2a3a'));glow(960,520,800,'#ffe9c022');g.fillStyle='#2a1e2a';g.beginPath();g.ellipse(960,820,760,120,0,0,T2);g.fill();g.beginPath();g.ellipse(960,800,720,100,0,0,T2);g.fillStyle='#4a3230';g.fill();
 const pick=cl((lt-8)/2);vessel(660,780,1.3,'#9a8a7a','#5a1a2a',null);A(1-pick*.5,()=>{});vessel(1260,780,1.3,'#d8d2c8','#fffdf5',mix('#00000000','#ffffffaa',pick));
 A(pick,()=>{for(let i=0;i<30;i++){const u=(t*.2+i/30)%1;A(1-u,()=>circ(1260+120*Math.sin(i+t),560-u*400,3,'#fff'))}})},
lightTree(t){sky('#0a1030','#22205a','#4a2f7a');stars(t,.9,H);glow(960,560,700,'#bff3d044');rays(960,520,17,1300,'#e9ffe8',t,.12);lotus(960,600,1,t,'#7fd8a8','#c7f7d0');
 for(let i=0;i<40;i++){const a=i*.9+t*.1,r=280+(i%5)*40;A(.6,()=>circ(960+Math.cos(a)*r,420+Math.sin(a)*r*.6,4,'#fff6c8'))}ridge(1010,14,81,'#0e0a26',t,2)},
fourRivers(t){sky('#0c2040','#1c4a70','#3a7aa0');glow(960,250,500,'#e9ffff66');circ(960,250,60,'#f4ffff');
 for(let k=0;k<4;k++){const sx=960,ex=[150,650,1270,1770][k];g.beginPath();for(let u=0;u<=1.001;u+=.02){const x=L(sx,ex,u)+40*Math.sin(u*6+k),y=L(260,H+20,u);u?g.lineTo(x,y):g.moveTo(x,y)}g.strokeStyle=k==1||k==2?'#7fd0ff':'#bfe9ffaa';g.lineWidth=k==1||k==2?44:26;g.stroke();
  for(let i=0;i<10;i++){const u=((t*.15+i/10+k*.2)%1);circ(L(sx,ex,u)+40*Math.sin(u*6+k),L(260,H,u),5,'#ffffffcc')}}
 ridge(860,40,91,'#1a4a3a',t,3);ridge(950,30,93,'#123a2e',t,6);for(let k=0;k<4;k++){}},
nebula(t){bg('#070818');for(let i=0;i<8;i++){const x=960+500*Math.sin(i*1.7+t*.02),y=540+300*Math.cos(i*2.3+t*.015);glow(x,y,500,['#6a3aff33','#ff6ab033','#3ad0ff33','#f3c96933'][i%4])}stars(t,1,H);glow(960,540,200,'#ffffffaa')},
goldMoths(t){sky('#0a0f2a','#1a1f50','#3a2a6a');lotus(960,640,1,t,'#6ab890','#a8e8c0');for(let i=0;i<90;i++){const m=MOTE[i];const a=t*(.4+m[2]*.6)+m[0]*20;const x=960+Math.cos(a)*(150+m[1]*520),y=420+Math.sin(a*1.3)*(120+m[3]*300);const f=Math.abs(Math.sin(t*8+i));
 g.save();g.translate(x,y);glow(0,0,26,'#ffd96a88');g.fillStyle='#ffd24a';g.beginPath();g.ellipse(-8,0,10,6*f+2,-.5,0,T2);g.ellipse(8,0,10,6*f+2,.5,0,T2);g.fill();g.restore()}},
prayerRug(t){bg(lin('#2a1420','#4a2030'));glow(960,300,700,'#ffcf8a33');g.save();g.translate(960,640);g.rotate(-.02);rr(-360,-420,720,840,20,'#7a1e28');rr(-330,-390,660,780,14,'#9a2a30');arch(0,330,440,600,'#5a141c');arch(0,320,380,560,'#b8863a');arch(0,310,330,520,'#7a1e28');for(let i=0;i<10;i++){star8(-300+i*66,-360,14,GOLD);star8(-300+i*66,360,14,GOLD)}lampFrame(0,-80,.8,1,t);g.restore();motes(t,'#ffe0a0',.4)},
countFifty(t,lt){bg(lin('#0a1a3a','#1a2a5a'));stars(t,.6,H);const T5=CAPS.find(c=>c[1].startsWith('প্রতিদিন পাঁচ ওয়াক্ত'))[0];const k=cl((t-T5)/1.2);
 glow(960,460,500,'#f3c96955');A(1-k,()=>tx(bn(50),960,470,320,{f:SE,c:GOLD,s:1-.3*k}));A(k,()=>tx(bn(5),960,470,320,{f:SE,c:GOLD,s:.7+.3*k}));tx('ওয়াক্ত নামাজ',960,700,70,{c:'#fff'});
 for(let i=0;i<10;i++){const y=980-i*40;A(.25,()=>rr(760,y,400,8,4,'#9fb4ff'))}},
fiveLamps(t,lt){sky('#0c1838','#26306a','#7a5a8a');stars(t,.6,500);hills(t,['#3a3a6a','#2a2a54'],780,101);g.fillStyle='#1e1e40';g.fillRect(0,900,W,180);
 const names=['ফজর','যোহর','আসর','মাগরিব','এশা'];for(let i=0;i<5;i++){const x=320+i*320;const lit=cl((lt-1-i*1.2)/1);lampFrame(x,560,1.2,lit,t);A(lit,()=>tx(names[i],x,760,48,{c:'#ffe7b0'}))}},
villageRiver(t){sky('#7fb8e0','#cfe6ef','#f6e3c0');glow(1500,240,300,'#fff6d0',.8);circ(1500,240,60,'#fff8e0');hills(t,['#8fbf7a','#6aa05a'],620,111);
 g.save();g.translate(380,640);rr(-120,-120,240,140,6,'#c88a4a');g.beginPath();g.moveTo(-150,-120);g.lineTo(0,-220);g.lineTo(150,-120);g.closePath();g.fillStyle='#8a5a2a';g.fill();rr(-30,-70,60,90,6,'#5a3a1a');g.restore();
 for(let i=0;i<8;i++)line([[300+i*40,670],[330+i*40,760]],'#a07040',8);
 water(700,'#5aa8d0','#2a6a9a',t,[1500,'#fff8e0',140]);for(let i=0;i<30;i++){const x=((i*140+t*40)%2100)-100;A(.5,()=>rr(x,720+(i%8)*45,80,3,2,'#ffffff'))}
 for(let i=0;i<16;i++)line([[40+i*120,1080],[50+i*120+10*Math.sin(t+i),980]],'#3a7a3a',6)},
openBook(t){bg(lin('#1a2a3a','#2a3a4a'));glow(960,480,700,'#fff3d055');g.save();g.translate(960,660);[-1,1].forEach(sd=>{g.beginPath();g.moveTo(0,40);g.quadraticCurveTo(sd*300,-10,sd*600,30);g.lineTo(sd*600,-330);g.quadraticCurveTo(sd*300,-380,0,-320);g.closePath();g.fillStyle='#f6ecd2';g.fill();for(let i=0;i<9;i++)rr(sd<0?-540:80,-280+i*32,460,8,4,'#c8b898')});rr(-640,30,1280,40,10,'#5a3a2a');g.restore();
 rays(960,300,13,900,'#fff6d6',t,.15);motes(t,'#fff3d0',.6,.05)},
dawnMakkah(t,lt){const k=cl(lt/30);sky(mix('#1a2a5a','#5a8ac8',k),mix('#4a4a8a','#f0a07a',k),mix('#8a6a9a','#ffd8a0',k));stars(t,1-k);const sy=900-200*k;glow(960,sy,600,'#ffe0a0',.5+.4*k);circ(960,sy,90,'#fff0c0');
 hills(t,[mix('#3a3a6a','#a07a7a',k),mix('#2a2a56','#7a5a6a',k)],720,121);city(80,960,1.15,mix('#1a1a40','#4a3a50',k),k<.6?'#ffd98a':null);kaaba(1180,965,.55,t);g.fillStyle=mix('#1a1a40','#4a3a50',k);g.fillRect(0,990,W,90)},
cityVision(t,lt){sky('#0c1838','#22306a','#4a4a8a');stars(t,.7,600);const k=IO(lt,0,4);A(.9,()=>{g.save();g.translate(0,-80*k);glow(960,560,600,'#fff3d066',k);city(420,760,1.2,mix('#1a1a40','#d8c8a0',k),'#fff3b0');g.restore()});
 kaaba(1650,1000,.4,t);g.fillStyle='#141436';g.fillRect(0,1000,W,80);ridge(1010,14,131,'#141436',t,2)},
lessons(t,lt,i){const P2=[['#0f3b4a','#123050','rgba(243,201,105,A)'],['#3a1f3a','#4a2a50','rgba(255,200,160,A)'],['#14304a','#0e2238','rgba(160,220,255,A)'],['#2a3a1a','#1e2a14','rgba(220,240,160,A)']][i%4];pattern(t,P2[0],P2[1],P2[2],.28);glow(960,430,600,'#1f8a8555')},
sunrise(t,lt){sky('#3a5f9a','#f2a07a','#ffe1a0');const sy=640-Math.min(160,lt*3);glow(960,sy,800,'#ffe6b0',.9);circ(960,sy,110,'#fff3c8');rays(960,sy,15,1400,'#fff7dc',t,.15);
 hills(t,['#8aa26a','#6f8c56','#557544','#43613a'],700,171);for(let i=0;i<8;i++){const x=((i*260+t*20)%2300)-150;A(.6,()=>{g.beginPath();g.moveTo(x,300+i*12);g.lineTo(x+14,290+i*12);g.lineTo(x+28,300+i*12);g.strokeStyle='#4a3a3a';g.lineWidth=3;g.stroke()})}}
};
// ---------- overlays ----------
function wrap(s,maxW,font){g.font=font;const ws=s.split(' ');const out=[];let cur='';for(const w of ws){const n=cur?cur+' '+w:w;if(g.measureText(n).width>maxW&&cur){out.push(cur);cur=w}else cur=n}if(cur)out.push(cur);return out}
function wrapAr(s,maxW,size){g.save();g.direction='rtl';const r=wrap(s,maxW,`700 ${size}px ${AR}`);g.restore();return r}
function verseCard(t,v){const d=VD[v[2]];const e=Math.max(v[1],v[0]+9);const a=win(t,v[0],e,.6);if(a<=0)return;A(a,()=>{
 const sz=d.ar.length>110?58:d.ar.length>60?66:74;const al=wrapAr(d.ar,1500,sz);const bl=wrap(d.bn,1500,`700 44px ${FONT}`);
 const h=70+al.length*sz*1.75+30+bl.length*62+90;const y0=Math.max(60,(880-h)/2);
 A(.55,()=>bg('#050c1c'));rr(160,y0,1600,h,36,'#0b1d3aee');g.strokeStyle='#f3c96999';g.lineWidth=3;g.beginPath();g.roundRect(176,y0+16,1568,h-32,28);g.stroke();
 star8(960,y0,30,GOLD);star8(960,y0,16,'#0b1d3a');
 let y=y0+70+sz*.6;const k=E(t,v[0],1);al.forEach(l=>{tx(l,960,y+(1-k)*20,sz,{f:AR,dir:'rtl',c:'#fff3d0',lh:1.6});y+=sz*1.75});
 line([[760,y-10],[1160,y-10]],'#f3c96966',3);y+=36;bl.forEach(l=>{tx(l,960,y,44,{c:'#e8f1ff'});y+=62});
 const rw=(()=>{g.font=`700 34px ${FONT}`;return g.measureText(d.ref).width+60})();rr(960-rw/2,y-4,rw,58,29,TEAL);tx(d.ref,960,y+26,34,{c:'#fff'})})}
function secTitle(t){for(let i=1;i<SECS.length;i++){const s=SECS[i];const a=win(t,s[0]-.2,s[0]+4.2,.5);if(a<=0)continue;A(a,()=>{const k=E(t,s[0]-.2,.8);g.font=`700 92px ${SE}`;const w=Math.max(700,g.measureText(s[1]).width+180);
 A(.35,()=>bg('#000814'));rr(960-w/2*k,360,w*k,300,40,'#0b1d3af2');g.strokeStyle=GOLD;g.lineWidth=4;g.beginPath();g.roundRect(960-w/2*k+16,376,w*k-32,268,30);g.stroke();
 tx('অধ্যায় '+bn(i),960,430,40,{c:GOLD});tx(s[1],960,535,92,{f:SE,c:'#fff',s:L(.9,1,k)});tx('ইসরা ও মেরাজ',960,610,34,{c:'#bcd3ee'})})}}
function chip(t){let cur=null;for(const s of SECS)if(t>=s[0])cur=s;if(!cur||t<11)return;g.font=`700 30px ${FONT}`;const txt='ইসরা ও মেরাজ • '+(cur[1]=='শুরু'?'ভূমিকা':cur[1]);const w=g.measureText(txt).width+50;A(.92,()=>{rr(30,28,w,56,28,'#0b1d3acc');tx(txt,30+w/2,57,30,{c:'#fff3d0'})})}
function hchip(t){let cur=null,nx=1e9;for(let i=0;i<HS.length;i++){if(t>=HS[i][0]){cur=HS[i];nx=i+1<HS.length?HS[i+1][0]:1e9}}if(!cur)return;let se=1e9;for(const s of SECS)if(s[0]>cur[0]){se=s[0];break}
 const e=Math.min(nx-.3,se-.3,cur[0]+40);const a=win(t,cur[0],e,.4);if(a<=0)return;A(a,()=>{g.font=`700 34px ${FONT}`;const txt=cur[1];const w=g.measureText(txt).width+120;const x=W-30-w;
 rr(x,24,w,66,33,'#3a2408e8');g.strokeStyle=GOLD;g.lineWidth=3;g.beginPath();g.roundRect(x+5,29,w-10,56,28);g.stroke();
 g.save();g.translate(x+44,57);g.fillStyle=GOLD;g.fillRect(-16,-14,14,28);g.fillRect(2,-14,14,28);g.restore();tx(txt,x+68+(w-88)/2,57,34,{c:'#ffe7b0'})})}
function intro(t){const a=1-E(t,10.2,.8);if(a<=0)return;A(a,()=>{A(.4,()=>bg('#020a1a'));
 tx('الإسراء والمعراج',960,270,130,{f:AR,dir:'rtl',c:GOLD});tx('ইসরা ও মেরাজ',960,500,150,{f:SE,c:'#fff'});rr(510,610,900,96,48,TEAL);tx('নবীজির (সা.) রাতের সফরের ঘটনা',960,660,50,{c:'#fff'});
 tx('কুরআনের আয়াত ও সহীহ হাদিসের আলোকে',960,790,44,{c:'#ffe7b0'})})}
function lessonCard(t){for(let i=0;i<LS.length;i++){const s=LS[i],e=i+1<LS.length?LS[i+1][0]-.3:SECS[SECS.length-1][0]-.3;const a=win(t,s[0]-.1,e,.4);if(a<=0)continue;const rest=s[1].split('। ').slice(1).join('। ');const p=pop(t,s[0]-.1,.5);
 let vin=0;for(const v of VS)vin=Math.max(vin,win(t,v[0],Math.max(v[1],v[0]+9),.6));
 A(a*(1-vin),()=>{circ(960,300,120*p,GOLD);tx(bn(i+1),960,310,130,{c:NAVY,s:p});const ls=wrap(rest,1500,`700 70px ${SE}`);ls.forEach((l,j)=>tx(l,960,510+j*96,70,{f:SE,c:'#fff'}))});
 A(a,()=>{for(let j=0;j<LS.length;j++)circ(960-(LS.length-1)*43+j*86,740,14,j<=i?GOLD:'#ffffff33')})}}
function outro(t){const c=CAPS.find(c=>c[1].startsWith('ভিডিওটি'));if(!c)return;const s0=c[0];if(t<s0)return;[['লাইক',s0,'#e8452c'],['কমেন্ট',s0+3.2,TEAL],['সাবস্ক্রাইব',s0+8.5,'#c0392b']].forEach((b,i)=>{const s=pop(t,b[1],.5);if(!s)return;const x=[520,960,1420][i],w=[300,320,440][i];rr(x-w/2*s,400-60*s,w*s,120*s,60*s,b[2]);tx(b[0],x,405,60,{s,c:'#fff'})})}
function capBar(t){const c=cap(t,DUR-2.6);if(!c)return;const k=E(t,c[0]-.06,.2);const ls=wrap(c[1],1640,`700 50px ${FONT}`);const h=ls.length*66+30;A(k,()=>{let w=0;g.font=`700 50px ${FONT}`;ls.forEach(l=>w=Math.max(w,g.measureText(l).width));rr(960-w/2-40,1050-h,w+80,h,22,'#06142ae0');ls.forEach((l,j)=>tx(l,960,1050-h+15+33+j*66,50,{c:'#fff'}))})}
function lessonIdx(t){let i=0;for(let j=0;j<LS.length;j++)if(t>=LS[j][0]-.4)i=j;return i}
function sceneAt(t){let i=0;for(let j=0;j<SC.length;j++)if(t>=SC[j][0])i=j;return i}
function drawScene(i,t){const s=SC[i];const lt=t-s[0];const z=1+.05*cl(lt/40);g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-W/2,-H/2);S[s[1]](t,lt,lessonIdx(t));g.restore()}
function draw(t){const i=sceneAt(t);const lt=t-SC[i][0];if(i>0&&lt<1.2){drawScene(i-1,t);A(E(lt,0,1.2),()=>drawScene(i,t))}else drawScene(i,t);
 if(SC[i][1]=='lessons')lessonCard(t);intro(t);chip(t);hchip(t);for(const v of VS)if(t>v[0]-1&&t<Math.max(v[1],v[0]+9)+1)verseCard(t,v);secTitle(t);outro(t);capBar(t);A(IO(t,DUR-1.2,1),()=>bg('#030a18'))}
