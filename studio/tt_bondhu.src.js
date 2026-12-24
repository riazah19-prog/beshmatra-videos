// TT 2026-12-24: loving for Allah's sake (Sahih al-Bukhari 16). Silent. Sea cliffs at dusk: grey overcast parts into a golden sunset; two seabirds fly side by side.
const DUR=63,HZ=1090;
const CAPS=[[0,'ঈমানের *মিষ্টতা*\nকখনো টের পেয়েছেন?'],[4.6,'কিছু ভালোবাসা থাকে\n*স্বার্থের* জন্য।'],[8.7,'কিছু ভালোবাসা\nশুধু *দুনিয়ার* জন্য।'],[12.6,''],[34.6,'আর কিছু ভালোবাসা\n*শুধু আল্লাহর জন্য।*'],[38.8,'যে বন্ধু নামাজের কথা\n*মনে করিয়ে দেয়,*'],[43,'যে ভুল দেখলে\n*নরম করে* বলে,'],[47.2,'তাকে *আঁকড়ে* ধরুন।'],[51,'এমন একজন বন্ধুকে\nকমেন্টে *ট্যাগ* করুন।'],[55.6,'আল্লাহ আমাদের বন্ধুত্ব\n*কবুল* করুন।']];
const q=R(1616);
const C1=fbmTex(1024,512,6,.38,.8,23,3,3),C2=fbmTex(1024,384,6,.48,.86,31,4,3);
const CL={g1:tint(C1,'#5d6f86'),g2:tint(C2,'#8ea0b4'),w1:tint(C1,'#ff9a6a'),w2:tint(C2,'#ffd9a0'),p1:tint(C2,'#c77a9a')};
const mo=[...Array(40)].map(()=>[q(),q(),q(),q()]),sp=[...Array(70)].map(()=>[q(),q(),q()]);
const RL=ridge(5,520,560,.0042),RR=ridge(12,300,800,.0045);
const cliff=(f,side,c1,c2,rim)=>mk(W,HZ+10,(x,w,h)=>{x.beginPath();if(side<0){x.moveTo(0,h);for(let y=h;y>=0;y-=3){const X=Math.max(0,f(y)) ;x.lineTo(X,y)}x.lineTo(0,0)}else{x.moveTo(w,h);for(let y=h;y>=0;y-=3)x.lineTo(Math.min(w,f(y)),y);x.lineTo(w,0)}x.closePath();const l=x.createLinearGradient(0,300,0,h);l.addColorStop(0,c1);l.addColorStop(1,c2);x.fillStyle=l;x.fill();x.save();x.clip();x.strokeStyle=rim;x.lineWidth=10;x.globalAlpha=.55;x.filter='blur(6px)';x.beginPath();if(side<0){x.moveTo(0,h);for(let y=h;y>=0;y-=3)x.lineTo(Math.max(0,f(y)),y)}else{x.moveTo(w,h);for(let y=h;y>=0;y-=3)x.lineTo(Math.min(w,f(y)),y)}x.stroke();x.restore()});
// cliff profiles: x as a function of y (craggy)
const fL=y=>y<300?-40:390*(1-Math.exp(-(y-300)/230))+22*Math.sin(y/61)+9*Math.sin(y/17)+4*Math.sin(y/7);
const fR=y=>y<560?W+40:W-(280*(1-Math.exp(-(y-560)/190))+18*Math.sin(y/53)+7*Math.sin(y/19)+3*Math.sin(y/6));
const CLG=[cliff(fL,-1,'#2c3a4c','#1a2533','#9fb2c8'),cliff(fR,1,'#2f3d50','#1c2736','#9fb2c8')],CLW=[cliff(fL,-1,'#4a2c3e','#2a1a2a','#ffb070'),cliff(fR,1,'#54303f','#2e1c2c','#ffb070')];
const S=mk(W,HZ,()=>{}),sg=S.getContext('2d');
function bird(X,Y,w,t,ph,c){const f=Math.sin(t*5.2+ph)*w*.5;g.save();g.strokeStyle=c;g.lineWidth=w*.16;g.lineCap='round';g.beginPath();g.moveTo(X-w,Y-f);g.quadraticCurveTo(X-w*.4,Y-w*.35,X,Y);g.quadraticCurveTo(X+w*.4,Y-w*.35,X+w,Y-f);g.stroke();g.restore()}
function world(t,s,z,cx,cy,par){const x=sg;x.globalAlpha=1;const d=1-s;
 const top=mix('#3f5068','#2b3f7a',d),mid=mix('#7a8a9c','#e07a6a',d),bot=mix('#b4bfc8','#ffc77a',d);const l=x.createLinearGradient(0,0,0,HZ);l.addColorStop(0,top);l.addColorStop(.62,mid);l.addColorStop(1,bot);x.fillStyle=l;x.fillRect(0,0,W,HZ);
 const sy=L(880,1010,cl(t/DUR));rgx(x,560,sy,1000,'#ffd39a',.25+.65*d);if(d>.02){x.save();x.globalCompositeOperation='screen';x.translate(560,sy);for(let i=0;i<13;i++){const a=-P+i*P/12+Math.sin(t*.12+i)*.03,w=.02+.012*Math.sin(i*1.7+t*.3);x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a-w)*1600,Math.sin(a-w)*1600);x.lineTo(Math.cos(a+w)*1600,Math.sin(a+w)*1600);const k=x.createRadialGradient(0,0,60,0,0,1300);k.addColorStop(0,'#ffe0a066');k.addColorStop(1,'#ffe0a000');x.fillStyle=k;x.globalAlpha=d*.75;x.fill()}x.restore();x.globalAlpha=d;x.fillStyle='#fff6dc';x.shadowColor='#ffd9a0';x.shadowBlur=60;x.beginPath();x.arc(560,sy,70,0,T2);x.fill();x.shadowBlur=0;x.globalAlpha=1}
 clouds(x,CL.g1,t*16,-40,1800,820,s);clouds(x,CL.g2,t*28+400,240,1500,560,s*.85);
 clouds(x,CL.p1,t*10+200,40,1700,600,d*.55);clouds(x,CL.w1,t*13,180,1800,620,d*.7);clouds(x,CL.w2,t*20+600,520,1500,420,d*.8);
 const o=-par;x.globalAlpha=1;x.drawImage(CLG[0],o*.6,0);x.drawImage(CLG[1],-o*.6,0);if(d>0){x.globalAlpha=d;x.drawImage(CLW[0],o*.6,0);x.drawImage(CLW[1],-o*.6,0);x.globalAlpha=1}
 g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-cx,-cy);g.drawImage(S,0,0);
 const wh=H-HZ,n=6;for(let y=0;y<wh+40;y+=n){const u=y/wh,syy=HZ-2-(y/wh)*1000,a=3+u*24;const dx=Math.sin(y*.15-t*2.3)*a*.55+Math.sin(y*.05+t*1.2)*a*.6;g.drawImage(S,20,Math.max(0,syy-8),W-40,8,dx-30,HZ+y,W+60,n+1)}
 const wl=g.createLinearGradient(0,HZ,0,H);const wc=mix('#2a3a4e','#4a2f55',d);wl.addColorStop(0,wc+'22');wl.addColorStop(1,wc+'d0');g.fillStyle=wl;g.fillRect(-60,HZ,W+120,wh+80);
 // sun glitter path
 g.save();g.globalCompositeOperation='screen';g.lineCap='round';for(let i=0;i<110;i++){const p=sp[i%70],u=Math.pow((i+.5)/110,1.3),y=HZ+6+u*wh,X=560+(p[0]-.5)*(80+u*520),w=(12+u*80)*(.4+p[1]),a=.5+.5*Math.sin(t*(1.6+p[2]*2)+i*2.3);g.globalAlpha=a*(.12+.42*d);g.strokeStyle='#ffe2a6';g.lineWidth=1.5+u*4;g.beginPath();g.moveTo(X-w/2,y);g.lineTo(X+w/2,y);g.stroke()}g.restore();
 g.fillStyle=mix('#d8e2ea','#fff0d0',d);g.globalAlpha=.35;g.fillRect(-60,HZ-1,W+120,2.5);g.globalAlpha=1;g.restore();
 // two birds together, slow glide across
 const u=((t*.022)%1.25)-.12,bx=L(-80,1160,u),by=520+Math.sin(t*.4)*30;const bc=mix('#2a3444','#3a2433',d);bird(bx,by,30,t,0,bc);bird(bx-70,by+38,28,t,.5,bc)}
const VIG=vign('#120c20');
const PN=panel(920,1130,'#1e2a40d8','#3a2238d8','#c4934a');
function card(t){const a=E(t,13.2,1.2),o=1-E(t,33.6,.8);A(Math.min(a,o),()=>{g.fillStyle='#0c0a1c66';g.fillRect(0,0,W,H);const z=L(.96,1,a);g.save();g.translate(540,950);g.scale(z,z);g.translate(-540,-950);g.drawImage(PN,40,355);
 A(E(t,14,.8),()=>tx('রাসূলুল্লাহ (সা.) বলেছেন',540,490,44,{c:GD}));
 const b=E(t,15,1.4);glow(540,585,380,'#ffd98a',.2*b);tx('ثَلاَثٌ مَنْ كُنَّ فِيهِ وَجَدَ حَلاَوَةَ الإِيمَانِ',540,L(600,588,b),58,{f:AR,c:'#fff0c4',dir:'rtl',a:b});
 divider(675,240*E(t,16.4,1.2),E(t,16.4,.8));
 A(E(t,17.2,1),()=>g.drawImage(capC('তিনটি গুণ যার মধ্যে থাকে,\nসে *ঈমানের মিষ্টতা* পায়:',48,'#ffffff','#0c0a1c'),0,770-280));
 A(E(t,19.8,1),()=>g.drawImage(capC('১. আল্লাহ ও তাঁর রাসূল তার কাছে\nসবকিছুর চেয়ে প্রিয় হওয়া,',43,'#f3ecff','#0c0a1c'),0,925-280));
 A(E(t,23.2,1),()=>g.drawImage(capC('২. কাউকে শুধু *আল্লাহর জন্যই*\nভালোবাসা,',43,'#f3ecff','#0c0a1c'),0,1075-280));
 A(E(t,26.6,1),()=>g.drawImage(capC('৩. কুফরিতে ফিরে যাওয়াকে, আগুনে\nনিক্ষিপ্ত হওয়ার মতো অপছন্দ করা।',43,'#f3ecff','#0c0a1c'),0,1225-280));
 refTag('সহিহ বুখারি ১৬',1385,E(t,29.6,.8),'#ffdf94','#1e2a40',480);g.restore()})}
function draw(t){const s=1-IO(t,9,26),u=t/DUR;
 world(t,s,L(1.03,1.13,u),L(540,555,u),L(940,1000,u),u*30);
 motes(t,mo,'#ffd9a0',.35+.65*(1-s));g.drawImage(VIG,0,0);card(t);caps(t,CAPS,'#120c20')}
