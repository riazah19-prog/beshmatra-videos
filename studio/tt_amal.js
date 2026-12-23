// Cinematic, silent (sound added by Riaz in TikTok). Snowy pine valley at blue hour; lanterns along a path light one by one until the valley glows. Sahih al-Bukhari 6464.
const W=1080,H=1920,DUR=62,FONT="'Noto Serif Bengali'",AR="Amiri",HZ=1060,GD='#ffcf7a';
const CAPS=[[0,'ভালো মানুষ\n*হতে চান?*'],[3.6,'বড় কিছু দিয়ে\nশুরু করতে হবে না।'],[7.4,'রাসূলুল্লাহ (সা.)\nবলেছেন,'],[10.6,''],[25.4,'একটা ছোট বাতি,\nপ্রতিদিন *জ্বালান।*'],[30.2,'দুই রাকাত নফল,\nএকটু *জিকির,*'],[35,'একটা *হাসিমুখ,*\nএকটু সাহায্য।'],[40.6,'ফোঁটা ফোঁটা পানিতেই\n*নদী* হয়।'],[45.6,'আজ থেকেই\n*শুরু* করুন।'],[51.2,'আপনার প্রতিদিনের\nছোট আমল কোনটি?'],[55.4,'কমেন্টে *লিখুন।*']];
const HD='وَأَنَّ أَحَبَّ الأَعْمَالِ أَدْوَمُهَا\nإِلَى اللَّهِ، وَإِنْ قَلَّ';
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const q=R(6464);
function fbmTex(w,h,oct,lo,hi,seed,sx=4,sy=4){return mk(w,h,(x)=>{const im=x.createImageData(w,h),r=R(seed),lay=[];for(let o=0;o<oct;o++){const nx=sx<<o,ny=sy<<o;lay.push([nx,ny,Float32Array.from({length:nx*ny},()=>r())])}
 const s=v=>v*v*(3-2*v);for(let j=0;j<h;j++)for(let i=0;i<w;i++){let v=0,a=.5,tot=0;for(const[nx,ny,d]of lay){const fx=i/w*nx,fy=j/h*ny,x0=fx|0,y0=fy|0,u=s(fx-x0),k=s(fy-y0),x1=(x0+1)%nx,y1=(y0+1)%ny;v+=a*L(L(d[y0*nx+x0],d[y0*nx+x1],u),L(d[y1*nx+x0],d[y1*nx+x1],u),k);tot+=a;a*=.55}
  const al=cl((v/tot-lo)/(hi-lo));const e=Math.sin(j/h*P);const p=(j*w+i)*4;im.data[p]=im.data[p+1]=im.data[p+2]=255;im.data[p+3]=255*al*al*(3-2*al)*e}x.putImageData(im,0,0)})}
const C1=fbmTex(1024,384,6,.5,.86,61,4,3),AU=fbmTex(1024,256,5,.35,.85,67,6,2);
const tint=(tex,c)=>mk(tex.width,tex.height,(x,w,h)=>{x.drawImage(tex,0,0);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,w,h)});
const CLD=tint(C1,'#8fa6d8'),AUR=tint(AU,'#7fe8c8'),AUR2=tint(AU,'#a88cff');
// snowy peaks
function peak(seed,amp,base){const r=R(seed),ph=[...Array(7)].map(()=>r()*9);return x=>{let y=0;for(let i=0;i<7;i++){const f=.0024*Math.pow(1.95,i);y+=(1-Math.abs(Math.sin(x*f+ph[i])))*Math.pow(.5,i)}return base-amp*(y/2-.2)}}
const PK=[peak(4,620,HZ-60),peak(9,380,HZ-10)];
const mkP=(f,rock,snow,sl)=>mk(1300,HZ+20,(x,w,h)=>{x.beginPath();x.moveTo(0,h);for(let i=0;i<=w;i+=2)x.lineTo(i,f(i));x.lineTo(w,h);x.closePath();const l=x.createLinearGradient(0,HZ-700,0,h);l.addColorStop(0,snow);l.addColorStop(.45,rock);l.addColorStop(1,rock);x.fillStyle=l;x.fill();
 x.save();x.clip();const r=R(3);x.globalAlpha=.5;x.fillStyle=sl;for(let i=0;i<w;i+=3){const y=f(i);const k=Math.sin(i*.031)*.5+.5;x.fillRect(i,y,3,30+k*70*r())}x.restore()});
const PN=[mkP(PK[0],'#3a5490','#e6eeff','#c8d8ff'),mkP(PK[1],'#2c4278','#d0ddff','#b0c4f4')];
// pine layers
function pines(seed,y0,hmin,hmax,col,snow,dens){return mk(1300,H-y0+200,(x,w,h)=>{const r=R(seed);x.fillStyle=col;x.fillRect(0,hmax*.55+18,w,h);for(let i=0;i<dens;i++){const cx=r()*w,hh=hmin+r()*(hmax-hmin),by=hmax*.55+r()*30;for(let k=0;k<6;k++){const y=by-hh*k/6,ww=(1-k/6)*hh*.3+3;x.fillStyle=col;x.beginPath();x.moveTo(cx-ww,y);x.lineTo(cx,y-hh*.26);x.lineTo(cx+ww,y);x.fill();x.fillStyle=snow;x.beginPath();x.moveTo(cx-ww*.6,y-hh*.08);x.lineTo(cx,y-hh*.26);x.lineTo(cx+ww*.3,y-hh*.12);x.fill()}}})}
const PI1=pines(21,HZ-120,80,170,'#1f3466','#8aa0d8',60),PI2=pines(27,HZ-60,120,240,'#162852','#7a90c8',34);
// snow ground with a winding path
const pathX=u=>540+Math.sin(u*4.4+1.2)*L(30,330,u);
const pY=u=>HZ+40+Math.pow(u,1.7)*(H-HZ+80);
const GROUND=mk(1300,H-HZ+200,(x,w,h)=>{const l=x.createLinearGradient(0,0,0,h);l.addColorStop(0,'#9fb4e6');l.addColorStop(1,'#5e74b4');x.fillStyle=l;x.fillRect(0,0,w,h);
 const r=R(17);for(let i=0;i<500;i++){const y=Math.pow(r(),1.4)*h,s=.3+y/h*2;x.globalAlpha=.18;x.fillStyle=r()<.5?'#ffffff':'#4a5e9e';x.beginPath();x.ellipse(r()*w,y,30*s,4*s,0,0,T2);x.fill()}x.globalAlpha=1;
 x.beginPath();const N=80;for(let i=0;i<=N;i++){const u=i/N;x.lineTo(pathX(u)+80-L(5,150,u),pY(u)-HZ+40)}for(let i=N;i>=0;i--){const u=i/N;x.lineTo(pathX(u)+80+L(5,150,u),pY(u)-HZ+40)}x.closePath();const pl=x.createLinearGradient(0,0,0,h);pl.addColorStop(0,'#c6d2f2');pl.addColorStop(1,'#8e9ed0');x.fillStyle=pl;x.fill();
 x.globalAlpha=.35;x.strokeStyle='#6a7cb8';x.lineWidth=3;for(const sd of[-.45,.45]){x.beginPath();for(let i=0;i<=N;i++){const u=i/N;x.lineTo(pathX(u)+80+sd*L(5,150,u),pY(u)-HZ+40)}x.stroke()}x.globalAlpha=1});
// lanterns along the path: [u, side, light time]
const LT=[...Array(16)].map((_,i)=>{const k=7-(i>>1),u=.06+k*.08;return[u,i%2?1:-1,25.6+i*1.55]});
const HOUSES=[[180,HZ-30,.8],[330,HZ-12,.6],[790,HZ-22,.7],[930,HZ-6,.55]];
const st=[...Array(380)].map(()=>[q()*W,q()*900,Math.pow(q(),3)*2.4+.5,q()*9,q()]),sn=[...Array(260)].map(()=>[q()*W,q()*H,q(),q()]),mo=[...Array(40)].map(()=>[q(),q(),q(),q()]);
const S=mk(W,HZ+40,()=>{}),sg=S.getContext('2d');
const rgx=(x,X,Y,r,c,a)=>{const k=x.createRadialGradient(X,Y,0,X,Y,r);k.addColorStop(0,c);k.addColorStop(1,c.slice(0,7)+'00');x.globalAlpha=a;x.fillStyle=k;x.fillRect(X-r,Y-r,2*r,2*r);x.globalAlpha=1};
function house(x,cx,by,s,lit){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle='#22305e';x.fillRect(-70,-90,140,90);x.fillStyle='#e8eeff';x.beginPath();x.moveTo(-92,-86);x.lineTo(0,-160);x.lineTo(92,-86);x.closePath();x.fill();x.fillStyle='#2a3a6c';x.beginPath();x.moveTo(-80,-86);x.lineTo(0,-148);x.lineTo(80,-86);x.fill();
 x.fillStyle=mix('#3a4a7a','#ffcf7a',lit);x.shadowColor='#ffb84a';x.shadowBlur=30*lit;x.fillRect(-46,-62,30,34);x.fillRect(16,-62,30,34);x.restore();if(lit>.02)rgx(x,cx,by-45*s,160*s,'#ffbf6a',.35*lit)}
// lit: 0..1 overall glow, z/cx/cy camera
function world(t,lit,z,cx,cy,par){const x=sg;
 const l=x.createLinearGradient(0,0,0,HZ);l.addColorStop(0,'#0f1d4a');l.addColorStop(.55,'#2a3f86');l.addColorStop(1,mix('#6a7cc0','#b48ab8',.5+.3*lit));x.globalAlpha=1;x.fillStyle=l;x.fillRect(0,0,W,HZ+40);
 x.fillStyle='#fff';for(const p of st){x.globalAlpha=(.4+.6*Math.sin(t*1.5+p[3]))*(.4+.6*p[4]);x.beginPath();x.arc(p[0],p[1],p[2],0,T2);x.fill()}x.globalAlpha=1;
 // aurora ribbons, growing with lit
 const aa=.18+.4*lit;x.save();x.globalCompositeOperation='screen';for(let k=0;k<2;k++){const tex=k?AUR2:AUR;x.globalAlpha=aa*(k?.6:1);x.save();x.translate(540,300+k*90);x.rotate(-.18+k*.1);const o=-((t*(14+k*8))%1400);for(let X=o-1400;X<1400;X+=1400)x.drawImage(tex,X,-160,1400,320+k*60);x.restore()}x.restore();x.globalAlpha=1;
 // crescent
 rgx(x,820,250,300,'#d8e4ff',.45);x.save();x.translate(820,250);x.rotate(-.4);x.beginPath();x.arc(0,0,52,P*.5,P*1.5);x.bezierCurveTo(-36,-34,-36,34,0,52);x.fillStyle='#fdf8e6';x.shadowColor='#fff4d0';x.shadowBlur=26;x.fill();x.restore();
 x.globalAlpha=.35;const o=-((t*10)%1500);for(let X=o;X<W;X+=1500)x.drawImage(CLD,X,560,1500,420);x.globalAlpha=1;
 for(let i=0;i<2;i++){x.drawImage(PN[i],-110-par*(.1+.15*i),0);const f=x.createLinearGradient(0,HZ-300,0,HZ+40);f.addColorStop(0,'#9aaee000');f.addColorStop(1,'#9aaee0');x.globalAlpha=.4;x.fillStyle=f;x.fillRect(0,HZ-300,W,340);x.globalAlpha=1}
 x.drawImage(PI1,-110-par*.4,HZ-160);
 g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-cx,-cy);g.drawImage(S,0,0);
 const go=-80-par*.7;g.drawImage(PI2,go-30,HZ-100);{for(const h of HOUSES)house(g,h[0]-par*.5,h[1]+8,h[2],IO(t,47+h[2]*4,2.5))}g.drawImage(GROUND,go,HZ);
 // warm light pooling on snow
 g.save();g.globalCompositeOperation='screen';for(const p of LT){const k=IO(t,p[2],1.2);if(k<=0)continue;const X=pathX(p[0])+go+80+p[1]*L(40,220,p[0]),Y=pY(p[0]);glow(X,Y+10,L(60,320,p[0]),'#ff9a3a',.35*k)}g.restore();
 // lanterns (far to near)
 for(const p of LT){const k=IO(t,p[2],1.2),X=pathX(p[0])+go+80+p[1]*L(40,220,p[0]),Y=pY(p[0]),s=L(.25,1.25,Math.pow(p[0],1.1));post(X,Y,s,k,t,p[2])}
 g.restore();
 // falling snow
 g.save();g.fillStyle='#fff';for(const p of sn){const y=(p[1]+t*(40+p[2]*70))%(H+40)-20,X=(p[0]+Math.sin(t*.6+p[3]*9)*30+W)%W,r=1+p[2]*3.2;g.globalAlpha=.35+.45*p[2];g.beginPath();g.arc(X,y,r,0,T2);g.fill()}g.restore();g.globalAlpha=1}
function post(x,y,s,k,t,ph){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#2a2440';g.fillRect(-5,-150,10,150);g.fillRect(-26,-150,52,8);
 const fl=.92+.05*Math.sin(t*9+ph*3)+.03*Math.sin(t*23+ph);if(k>0){glow(0,-115,260,'#ffb050',.55*k*fl);glow(0,-115,80,'#fff0c0',.9*k*fl)}
 g.fillStyle=mix('#4a5480','#ffe0a0',k);g.beginPath();g.moveTo(-20,-140);g.lineTo(20,-140);g.lineTo(24,-92);g.lineTo(-24,-92);g.closePath();g.fill();g.strokeStyle='#2a2440';g.lineWidth=4;g.stroke();
 g.fillStyle='#2a2440';g.beginPath();g.moveTo(-28,-140);g.lineTo(0,-168);g.lineTo(28,-140);g.fill();g.fillStyle='#eef2ff';g.beginPath();g.moveTo(-22,-146);g.lineTo(0,-166);g.lineTo(22,-146);g.fill();g.restore()}
// hadith scene: manuscript page (cream paper, ink, vine border) on a deep indigo field
const PAGE=mk(W,H,x=>{const l=x.createLinearGradient(0,0,0,H);l.addColorStop(0,'#1a2456');l.addColorStop(1,'#101a40');x.fillStyle=l;x.fillRect(0,0,W,H);
 x.globalAlpha=.2;x.strokeStyle='#c8b480';x.lineWidth=2;for(let i=0;i<14;i++)for(let j=0;j<22;j++){const X=i*90+(j%2)*45,Y=j*90;x.beginPath();x.arc(X,Y,22,0,T2);x.stroke()}x.globalAlpha=1;
 x.shadowColor='#000000aa';x.shadowBlur=60;x.shadowOffsetY=20;x.beginPath();x.roundRect(110,380,860,1100,30);const p=x.createLinearGradient(0,380,0,1480);p.addColorStop(0,'#fbf2dc');p.addColorStop(1,'#efe0bc');x.fillStyle=p;x.fill();x.shadowBlur=0;x.shadowOffsetY=0;
 x.strokeStyle='#a27a3a';x.lineWidth=5;x.beginPath();x.roundRect(140,410,800,1040,20);x.stroke();x.lineWidth=2;x.beginPath();x.roundRect(156,426,768,1008,14);x.stroke();
 x.fillStyle='#7a9a5a';x.strokeStyle='#7a9a5a';x.lineWidth=3;for(let i=0;i<4;i++){const cx=i%2?900:180,cy=i<2?450:1410,sx=i%2?-1:1,sy=i<2?1:-1;x.beginPath();x.moveTo(cx,cy);x.bezierCurveTo(cx+sx*60,cy+sy*10,cx+sx*90,cy+sy*60,cx+sx*150,cy+sy*40);x.stroke();for(let k=0;k<4;k++){x.save();x.translate(cx+sx*(30+k*32),cy+sy*(8+k*10));x.rotate(sx*sy*.6+k*.4);x.beginPath();x.ellipse(0,0,13,6,0,0,T2);x.fill();x.restore()}}
 const r=R(4);x.globalAlpha=.06;x.fillStyle='#7a5a2a';for(let i=0;i<900;i++){x.beginPath();x.arc(120+r()*840,390+r()*1080,r()*6,0,T2);x.fill()}x.globalAlpha=1});
const TC={};
function capC(s,size,ink){const k=s+size+(ink||'');if(TC[k])return TC[k];return TC[k]=mk(W,560,x=>{x.font=`700 ${size}px ${FONT}`;x.textBaseline='middle';const ls=s.split('\n');let on=false;ls.forEach((ln,i)=>{const seg=ln.split('*'),wd=seg.reduce((a,b)=>a+x.measureText(b).width,0);let X=W/2-wd/2;const Y=280+(i-(ls.length-1)/2)*size*1.42;seg.forEach((p,j)=>{if(j)on=!on;if(ink){x.fillStyle=on?'#9a5a1a':ink;x.fillText(p,X,Y)}else{x.fillStyle=on?GD:'#ffffff';x.shadowColor='#0a1236';x.shadowBlur=26;x.fillText(p,X,Y);x.shadowBlur=9;x.shadowOffsetY=3;x.fillText(p,X,Y);x.shadowOffsetY=0}X+=x.measureText(p).width})})})}
const VIG=mk(W,H,x=>{const v=x.createRadialGradient(540,900,700,540,960,1250);v.addColorStop(0,'#0a123600');v.addColorStop(1,'#0a123666');x.fillStyle=v;x.fillRect(0,0,W,H)});
const V0=10.4,V1=25.2;
function hadith(t){g.drawImage(PAGE,0,0);const z=1.04-.04*IO(t,V0,8);g.save();g.translate(540,930);g.scale(z,z);g.translate(-540,-930);
 const a=E(t,11.4,1.6);tx(HD,540,L(640,620,a),70,{f:AR,c:'#3a2410',dir:'rtl',lh:1.85,a});
 A(E(t,13,1),()=>{const w=220*E(t,13,1.4);line([[540-w,790],[540-28,790]],'#a27a3a',3);line([[540+28,790],[540+w,790]],'#a27a3a',3);g.save();g.translate(540,790);g.fillStyle='#a27a3a';g.rotate(P/4);g.fillRect(-9,-9,18,18);g.restore()});
 A(E(t,13.6,.9),()=>g.drawImage(capC('আল্লাহর কাছে\nসবচেয়ে *প্রিয় আমল,*',60,'#2a1c10'),0,940-280));A(E(t,16.4,.9),()=>g.drawImage(capC('যা *নিয়মিত* করা হয়,\nযদিও তা অল্প হয়।',60,'#2a1c10'),0,1140-280));
 A(E(t,19.2,.8),()=>{rr(330,1290,420,74,37,'#1a2456');tx('সহিহ বুখারি ৬৪৬৪',540,1327,40,{c:'#ffe2a6'})});g.restore()}
function draw(t){
 if(t<V0){const u=t/V0;world(t,0,1.02+.07*u,540,L(980,950,u),u*20)}
 else if(t<V1)hadith(t);
 else{const u=(t-V1)/(DUR-V1);world(t,IO(t,26,26),L(1.28,1.04,IO(t,V1,DUR-V1)),L(560,540,u),L(1180,960,IO(t,V1,DUR-V1)),20+u*36)}
 g.save();g.globalCompositeOperation='screen';for(const p of mo){const y=H-((p[1]*H+t*(10+p[2]*20))%H),x=p[0]*W+Math.sin(t*.5+p[3]*9)*40;glow(x,y,5+p[2]*8,'#ffd9a0',(.08+.2*Math.sin(t*1.3+p[3]*20))*(t>V1?cl((t-26)/20):.2))}g.restore();
 g.drawImage(VIG,0,0);
 for(const c of[V0,V1]){const k=1-Math.abs(t-c)/.5;if(k>0)A(k*k*(3-2*k),()=>bg('#1a2456'))}
 let i=-1;CAPS.forEach((c,j)=>{if(t>=c[0]-.08)i=j});const c=CAPS[i],nx=CAPS[i+1]?CAPS[i+1][0]-.08:1e9;
 if(c&&c[1]){const e=i==0?1:E(t,c[0]-.08,.5);const o=nx<1e8?cl((nx-t)/.15):cl((DUR-.3-t)/.6);A(e*o,()=>g.drawImage(capC(c[1],i==0?92:80),0,1390-280+(1-e)*26))}
}
