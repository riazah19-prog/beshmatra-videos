// Shared cinematic kit for silent TikTok videos (2026-12-24). Copied into each tt_*.js by build_tt.sh.
const W=1080,H=1920,FONT="'Noto Serif Bengali'",AR="Amiri",GD='#ffdf94';
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
function fbmTex(w,h,oct,lo,hi,seed,sx=4,sy=4,edge=1){return mk(w,h,(x)=>{const im=x.createImageData(w,h),r=R(seed),lay=[];for(let o=0;o<oct;o++){const nx=sx<<o,ny=sy<<o;lay.push([nx,ny,Float32Array.from({length:nx*ny},()=>r())])}
 const s=v=>v*v*(3-2*v);for(let j=0;j<h;j++)for(let i=0;i<w;i++){let v=0,a=.5,tot=0;for(const[nx,ny,d]of lay){const fx=i/w*nx,fy=j/h*ny,x0=fx|0,y0=fy|0,u=s(fx-x0),k=s(fy-y0),x1=(x0+1)%nx,y1=(y0+1)%ny;v+=a*L(L(d[y0*nx+x0],d[y0*nx+x1],u),L(d[y1*nx+x0],d[y1*nx+x1],u),k);tot+=a;a*=.55}
  const al=cl((v/tot-lo)/(hi-lo));const e=edge?Math.sin(j/h*P):1;const p=(j*w+i)*4;im.data[p]=im.data[p+1]=im.data[p+2]=255;im.data[p+3]=255*al*al*(3-2*al)*e}x.putImageData(im,0,0)})}
const tint=(tex,c)=>mk(tex.width,tex.height,(x,w,h)=>{x.drawImage(tex,0,0);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,w,h)});
function clouds(x,tex,off,y,w,h,a){if(a<=.01)return;x.save();x.globalAlpha=a;let o=-(off%w);if(o>0)o-=w;for(;o<W+40;o+=w)x.drawImage(tex,o,y,w,h);x.restore()}
function ridge(seed,amp,base,fr=.0021){const r=R(seed),ph=[...Array(7)].map(()=>r()*9);return x=>{let y=0;for(let i=0;i<7;i++){const f=fr*Math.pow(1.93,i);y+=(1-Math.abs(Math.sin(x*f+ph[i])))*Math.pow(.52,i)}return base-amp*(y/2-.25)}}
const rgx=(x,X,Y,r,c,a)=>{if(a<=.003)return;const k=x.createRadialGradient(X,Y,0,X,Y,r);k.addColorStop(0,c);k.addColorStop(1,c.slice(0,7)+'00');x.save();x.globalAlpha*=a;x.fillStyle=k;x.fillRect(X-r,Y-r,2*r,2*r);x.restore()};
const TC={};
function capC(s,size,col='#ffffff',sh='#071533',f=FONT,lh=1.42){const k=s+size+col+f;if(TC[k])return TC[k];return TC[k]=mk(W,560,x=>{x.font=`700 ${size}px ${f}`;x.textBaseline='middle';const ls=s.split('\n');let on=false;ls.forEach((ln,i)=>{const seg=ln.split('*'),wd=seg.reduce((a,b)=>a+x.measureText(b).width,0);let X=W/2-wd/2;const Y=280+(i-(ls.length-1)/2)*size*lh;seg.forEach((p,j)=>{if(j)on=!on;x.fillStyle=on?GD:col;x.shadowColor=sh;x.shadowBlur=26;x.fillText(p,X,Y);x.shadowBlur=9;x.shadowOffsetY=3;x.fillText(p,X,Y);x.shadowOffsetY=0;X+=x.measureText(p).width})})})}
// timed captions: [start, text]; '' hides. First caption is fully visible on frame 0 (cover).
function caps(t,CAPS,sh,big=90,nrm=78,y=1385){let i=-1;CAPS.forEach((c,j)=>{if(t>=c[0]-.08)i=j});const c=CAPS[i];if(!c||!c[1])return;const nx=CAPS[i+1]?CAPS[i+1][0]-.08:1e9;
 const e=i==0?1:E(t,c[0]-.08,.6),o=nx<1e8?cl((nx-t)/.35):1;A(e*o,()=>g.drawImage(capC(c[1],i==0?big:nrm,'#ffffff',sh),0,y-280+(1-e)*24))}
function motes(t,M,col,amt){g.save();g.globalCompositeOperation='screen';for(const p of M){const y=H-((p[1]*H+t*(12+p[2]*22))%H),x=p[0]*W+Math.sin(t*.5+p[3]*9)*40;glow(x,y,5+p[2]*9,col,(.12+.24*Math.sin(t*1.3+p[3]*20))*amt)}g.restore()}
function vign(c){return mk(W,H,x=>{const v=x.createRadialGradient(540,900,650,540,960,1250);v.addColorStop(0,c+'00');v.addColorStop(1,c+'77');x.fillStyle=v;x.fillRect(0,0,W,H)})}
// ornamental panel for verse / hadith cards
function panel(w,h,c1,c2,gold){return mk(w+80,h+80,(x)=>{x.translate(40,40);x.shadowColor='#00000088';x.shadowBlur=40;x.beginPath();x.roundRect(0,0,w,h,46);const l=x.createLinearGradient(0,0,0,h);l.addColorStop(0,c1);l.addColorStop(1,c2);x.fillStyle=l;x.fill();x.shadowBlur=0;
 const gd=x.createLinearGradient(0,0,w,h);gd.addColorStop(0,'#fbe3a6');gd.addColorStop(.5,gold);gd.addColorStop(1,'#f3d48c');x.strokeStyle=gd;x.lineWidth=6;x.beginPath();x.roundRect(10,10,w-20,h-20,38);x.stroke();x.lineWidth=2.5;x.beginPath();x.roundRect(26,26,w-52,h-52,28);x.stroke();
 // faint 8-point star lattice inside
 x.save();x.beginPath();x.roundRect(28,28,w-56,h-56,26);x.clip();x.globalAlpha=.10;x.strokeStyle='#ffe3a6';x.lineWidth=2;const c=120;for(let i=0;i<w/c+1;i++)for(let j=0;j<h/c+1;j++){x.save();x.translate(i*c+(j%2)*c/2,j*c);for(let k=0;k<2;k++){x.rotate(P/4);x.strokeRect(-c*.28,-c*.28,c*.56,c*.56)}x.restore()}x.restore();
 // corner rosettes
 for(const[X,Y]of[[26,26],[w-26,26],[26,h-26],[w-26,h-26]]){x.save();x.translate(X,Y);x.fillStyle=gd;for(let k=0;k<2;k++){x.rotate(P/4);x.fillRect(-13,-13,26,26)}x.fillStyle=c2;x.beginPath();x.arc(0,0,6,0,T2);x.fill();x.restore()}
 // top medallion
 x.save();x.translate(w/2,10);x.fillStyle=gd;for(let k=0;k<2;k++){x.rotate(P/4);x.fillRect(-24,-24,48,48)}x.fillStyle=c1;x.beginPath();x.arc(0,0,13,0,T2);x.fill();x.restore()})}
function divider(y,w,a,col='#e8c47a'){A(a,()=>{line([[540-w,y],[540-30,y]],col,3);line([[540+30,y],[540+w,y]],col,3);g.save();g.translate(540,y);g.fillStyle=col;for(let i=0;i<2;i++){g.rotate(P/4);g.fillRect(-10,-10,20,20)}g.restore()})}
function refTag(s,y,a,bgc='#ffdf94',fg='#1a2440',w=560){A(a,()=>{rr(540-w/2,y-40,w,80,40,bgc);tx(s,540,y+1,42,{c:fg})})}
function dissolve(t,cuts,col){for(const c of cuts){const k=1-Math.abs(t-c)/.5;if(k>0)A(k*k*(3-2*k),()=>bg(col))}}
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
