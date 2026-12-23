// Cinematic, silent (sound added by Riaz in TikTok). Dry canyon at dusk -> rain -> valley turns green at sunrise. Quran 39:53 (part).
const W=1080,H=1920,DUR=62,FONT="'Noto Serif Bengali'",AR="Amiri",HZ=1150,GD='#ffd98a';
const CAPS=[[0,'অনেক *ভুল* করে\nফেলেছেন?'],[3.6,'মনে হয়, আর\n*ফেরার পথ* নেই?'],[7.4,'শুনুন, আল্লাহ\nকী বলেন।'],[10.6,''],[25.4,'শুকনো মাটিতেও\n*বৃষ্টি* নামে।'],[30.2,'ফেরার দরজা\nএখনো *খোলা।*'],[35,'মন থেকে বলুন,\n*আস্তাগফিরুল্লাহ।*'],[40.6,'হতাশা নয়,\n*আশা* রাখুন।'],[45.6,'আজই ফিরে আসুন\nতাঁর *কাছে।*'],[51.2,'আপনিও কি\nফিরতে চান?'],[55.4,'কমেন্টে লিখুন\n*আমিন।*']];
const AY='لَا تَقۡنَطُواْ مِن رَّحۡمَةِ ٱللَّهِۚ\nإِنَّ ٱللَّهَ يَغۡفِرُ ٱلذُّنُوبَ جَمِيعًاۚ';
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const q=R(5303);
function fbmTex(w,h,oct,lo,hi,seed,sx=4,sy=4){return mk(w,h,(x)=>{const im=x.createImageData(w,h),r=R(seed),lay=[];for(let o=0;o<oct;o++){const nx=sx<<o,ny=sy<<o;lay.push([nx,ny,Float32Array.from({length:nx*ny},()=>r())])}
 const s=v=>v*v*(3-2*v);for(let j=0;j<h;j++)for(let i=0;i<w;i++){let v=0,a=.5,tot=0;for(const[nx,ny,d]of lay){const fx=i/w*nx,fy=j/h*ny,x0=fx|0,y0=fy|0,u=s(fx-x0),k=s(fy-y0),x1=(x0+1)%nx,y1=(y0+1)%ny;v+=a*L(L(d[y0*nx+x0],d[y0*nx+x1],u),L(d[y1*nx+x0],d[y1*nx+x1],u),k);tot+=a;a*=.55}
  const al=cl((v/tot-lo)/(hi-lo));const e=Math.sin(j/h*P);const p=(j*w+i)*4;im.data[p]=im.data[p+1]=im.data[p+2]=255;im.data[p+3]=255*al*al*(3-2*al)*e}x.putImageData(im,0,0)})}
const C1=fbmTex(1024,512,6,.4,.8,41,3,3),C2=fbmTex(1024,384,6,.48,.86,43,4,3);
const tint=(tex,c)=>mk(tex.width,tex.height,(x,w,h)=>{x.drawImage(tex,0,0);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,w,h)});
const CL={st:tint(C1,'#4a3a5e'),st2:tint(C2,'#7a5f7e'),rn:tint(C1,'#5f6f86'),dw:tint(C1,'#ffc2a0'),dw2:tint(C2,'#fff2d6')};
// mesas: ridged noise clipped to flat tops
function mesa(seed,n,hmin,hmax,base,slope){const r=R(seed),bs=[...Array(n)].map(()=>[r()*1300,60+r()*200,hmin+r()*(hmax-hmin),r()*9]);return x=>{let y=0;for(const b of bs){const e=cl((b[1]-Math.abs(x-b[0]))/slope);y=Math.max(y,b[2]*e*e*(3-2*e)*(1+.04*Math.sin(x*.05+b[3])))}return base-y-10*Math.sin(x*.013+seed)-6*Math.sin(x*.041)}}
const MS=[mesa(7,7,180,360,HZ-40,90),mesa(12,6,110,240,HZ-10,60),mesa(19,5,50,130,HZ+6,40)];
const mkM=(f,a,b,c)=>mk(1300,HZ+20,(x,w,h)=>{x.beginPath();x.moveTo(0,h);for(let i=0;i<=w;i+=2)x.lineTo(i,f(i));x.lineTo(w,h);const l=x.createLinearGradient(0,HZ-420,0,h);l.addColorStop(0,a);l.addColorStop(1,b);x.fillStyle=l;x.fill();
 // strata lines
 x.save();x.clip();x.strokeStyle=c;x.lineWidth=2;x.globalAlpha=.1;for(let y=HZ-400;y<h;y+=26){x.beginPath();for(let i=0;i<=w;i+=8)x.lineTo(i,y+Math.sin(i*.01+y)*4);x.stroke()}x.restore()});
const MD=[mkM(MS[0],'#8a6080','#c08a90','#6a4060'),mkM(MS[1],'#7a4058','#a85a60','#552a40'),mkM(MS[2],'#5a2c40','#7a3c48','#3a1a2a')];
const MG=[mkM(MS[0],'#d8a0a0','#ffd2b0','#b07a7a'),mkM(MS[1],'#c07a70','#f0a884','#8a5050'),mkM(MS[2],'#6f8a5a','#9fbf78','#4f6a40')];
// ground textures: dry cracked earth / green meadow
const GH=H-HZ+200;
const DRY=mk(1300,GH,(x,w,h)=>{const l=x.createLinearGradient(0,0,0,h);l.addColorStop(0,'#9a6a5a');l.addColorStop(1,'#5a3a36');x.fillStyle=l;x.fillRect(0,0,w,h);const r=R(9);x.strokeStyle='#3a2226';x.lineCap='round';
 for(let i=0;i<260;i++){let X=r()*w,Y=Math.pow(r(),1.6)*h;const s=.3+Y/h*1.6;x.lineWidth=1+s*2.2;x.globalAlpha=.55;x.beginPath();x.moveTo(X,Y);for(let k=0;k<5;k++){X+=(r()-.5)*90*s;Y+=(r()-.5)*24*s;x.lineTo(X,Y)}x.stroke()}x.globalAlpha=1});
const GRN=mk(1300,GH,(x,w,h)=>{const l=x.createLinearGradient(0,0,0,h);l.addColorStop(0,'#7fae6a');l.addColorStop(.4,'#4f8f4a');l.addColorStop(1,'#2a5a34');x.fillStyle=l;x.fillRect(0,0,w,h);const r=R(13);
 for(let i=0;i<5200;i++){const Y=Math.pow(r(),1.3)*h,X=r()*w,s=.25+Y/h*1.8;x.strokeStyle=r()<.5?'#9fd27a':'#2f6a36';x.globalAlpha=.5;x.lineWidth=1+s;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+(r()-.5)*8*s,Y-10*s,X+(r()-.5)*14*s,Y-20*s);x.stroke()}x.globalAlpha=1});
const FL=[...Array(150)].map(()=>{const y=Math.pow(q(),1.25);return[q()*1300,y,q(),q()<.5?'#ffd2e4':q()<.5?'#fff3b0':'#ffffff']});
const st=[...Array(260)].map(()=>[q()*W,q()*700,q()*2+.5,q()*9]),dr=[...Array(380)].map(()=>[q()*1400,q()*H,q()]),mo=[...Array(46)].map(()=>[q(),q(),q(),q()]),bd=[...Array(11)].map(()=>[q(),q(),q()]),spl=[...Array(70)].map(()=>[q()*W,q(),q()]);
const S=mk(W,HZ,()=>{}),sg=S.getContext('2d');const GM=mk(1300,GH,()=>{}),gm=GM.getContext('2d');
function clouds(x,tex,off,y,w,h,a){if(a<=.01)return;x.save();x.globalAlpha=a;let o=-(off%w);if(o>0)o-=w;for(;o<W;o+=w)x.drawImage(tex,o,y,w,h);x.restore()}
const rgx=(x,X,Y,r,c,a)=>{const k=x.createRadialGradient(X,Y,0,X,Y,r);k.addColorStop(0,c);k.addColorStop(1,c.slice(0,7)+'00');x.globalAlpha=a;x.fillStyle=k;x.fillRect(X-r,Y-r,2*r,2*r);x.globalAlpha=1};
// river course in ground space (0..1 depth)
const rivX=u=>540+Math.sin(u*5.2+.6)*L(40,300,u)+L(60,-40,u);
// s storm, rn rain, gr green 0..1, d dawn
function world(t,s,rn,gr,d,z,cx,cy,par){const x=sg;
 const top=mix(mix('#3a2e58','#2c3550',rn),'#4a78b8',d),mid=mix(mix('#8a5a78','#5f6f88',rn),'#f0a6a0',d),bot=mix(mix('#e8a080','#9aa8b8',rn),'#ffe0a8',d);
 const l=x.createLinearGradient(0,0,0,HZ);l.addColorStop(0,top);l.addColorStop(.62,mid);l.addColorStop(1,bot);x.globalAlpha=1;x.fillStyle=l;x.fillRect(0,0,W,HZ);
 const sa=(1-s)*(1-rn)*(1-d);if(sa>.01){x.fillStyle='#fff';for(const p of st){x.globalAlpha=sa*(.5+.5*Math.sin(t*1.7+p[3]));x.beginPath();x.arc(p[0],p[1],p[2],0,T2);x.fill()}x.globalAlpha=1}
 // low dusk sun (start) and rising sun (end)
 const dk=(1-rn)*(1-d)*s;if(dk>.01){rgx(x,760,HZ-150,600,'#ff9a6a',.55*dk);x.globalAlpha=dk*.9;x.fillStyle='#ffd0a0';x.beginPath();x.arc(760,HZ-150,52,0,T2);x.fill();x.globalAlpha=1}
 if(d>.01){const sy=L(HZ+40,HZ-330,d);rgx(x,300,sy,950,'#fff1c4',.9*d);x.save();x.globalCompositeOperation='screen';x.translate(300,sy);for(let i=0;i<12;i++){const a=-P*.98+i*P*.088+Math.sin(t*.13+i)*.03,w=.02+.012*Math.sin(i*2.1+t*.3);x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a-w)*1600,Math.sin(a-w)*1600);x.lineTo(Math.cos(a+w)*1600,Math.sin(a+w)*1600);const k=x.createRadialGradient(0,0,60,0,0,1300);k.addColorStop(0,'#ffe8b055');k.addColorStop(1,'#ffe8b000');x.fillStyle=k;x.globalAlpha=d*.75;x.fill()}x.restore();x.globalAlpha=d;x.fillStyle='#fffbe8';x.beginPath();x.arc(300,sy,60,0,T2);x.fill();x.globalAlpha=1}
 clouds(x,CL.st,t*20,-80,1800,900,s*(1-rn));clouds(x,CL.st2,t*34+400,240,1500,600,s*.7*(1-rn));clouds(x,CL.rn,t*30,-60,1800,1000,rn*(1-d));clouds(x,CL.rn,t*46+700,200,1500,700,rn*.8*(1-d));clouds(x,CL.dw,t*12,40,1900,760,d*.75);clouds(x,CL.dw2,t*20+300,360,1500,440,d*.7);
 // rain curtains in distance
 if(rn>.05){x.save();x.globalAlpha=rn*.07*(1-d);x.strokeStyle='#d8e0ee';x.lineWidth=14;x.filter='blur(6px)';x.beginPath();for(let i=0;i<26;i++){const X=(i*61+t*30)%1400-100;x.moveTo(X,250+(i%5)*40);x.lineTo(X-160,HZ)}x.stroke();x.filter='none';x.restore()}
 for(let i=0;i<3;i++){const o=-110-par*(.12+.18*i);x.globalAlpha=1;x.drawImage(MD[i],o,0);const k=i==2?gr:d;if(k>0){x.globalAlpha=k;x.drawImage(MG[i],o,0)}x.globalAlpha=1;
  const f=x.createLinearGradient(0,HZ-300+i*70,0,HZ);const fc=mix(mix('#d49a8a','#9aa6b6',rn),'#ffe0c0',d);f.addColorStop(0,fc+'00');f.addColorStop(1,fc);x.globalAlpha=.4;x.fillStyle=f;x.fillRect(0,HZ-300+i*70,W,300);x.globalAlpha=1}
 // lightning
 if(rn>.2&&d<.2){const f=[13.9,14.05,28.2,32.6].map(a=>t>a&&t<a+.32?1-(t-a)/.32:0).reduce((a,b)=>Math.max(a,b));if(f>0){rgx(x,820,240,900,'#e8eeff',f*.55);x.globalAlpha=f;x.strokeStyle='#f4f6ff';x.lineWidth=4;x.beginPath();let X=820,Y=120;x.moveTo(X,Y);const r=R(Math.floor(t*3));while(Y<HZ-260){X+=(r()-.5)*70;Y+=40+r()*40;x.lineTo(X,Y)}x.stroke();x.globalAlpha=1}}
 g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-cx,-cy);g.drawImage(S,0,0);
 // ground
 const go=-110-par*.7;g.drawImage(DRY,go,HZ-6);
 if(gr>0){gm.globalCompositeOperation='source-over';gm.clearRect(0,0,1300,GH);gm.drawImage(GRN,0,0);
  for(const f of FL){const y=f[1]*(H-HZ+150),x=f[0],k=cl((gr-.3-Math.hypot((x-650)/1.2,(y-520)/.75)/1500)*4);if(k<=0)continue;const s=(.5+f[1]*2.4)*k;gm.fillStyle=f[3];for(let j=0;j<5;j++){gm.beginPath();gm.ellipse(x+Math.cos(j*1.257+f[2])*4*s,y+Math.sin(j*1.257+f[2])*2.4*s,3.6*s,2.2*s,j*1.257,0,T2);gm.fill()}gm.fillStyle='#ffc840';gm.beginPath();gm.arc(x,y,1.8*s,0,T2);gm.fill()}
  gm.globalCompositeOperation='destination-in';gm.save();gm.translate(650,520);gm.scale(1.2,.75);const R0=gr*1700+1,k=gm.createRadialGradient(0,0,R0*.55,0,0,R0);k.addColorStop(0,'#000');k.addColorStop(1,'#0000');gm.fillStyle=k;gm.fillRect(-2000,-2000,4000,4000);gm.restore();g.drawImage(GM,go,HZ-6)}
 // dark wet sheen while raining
 if(rn>.02){g.fillStyle='#2a2c44';g.globalAlpha=rn*.28*(1-gr);g.fillRect(-100,HZ,W+200,H);g.globalAlpha=1}
 // stream that forms with the rain (mirrors sky)
 const wv=cl(rn*1.4+gr);if(wv>.01){g.save();g.beginPath();const N=60;for(let i=0;i<=N;i++){const u=i/N,y=HZ+Math.pow(u,1.5)*(H-HZ+120),w=L(6,230,Math.pow(u,1.3))*wv;g.lineTo(rivX(u)+go+110-w,y)}for(let i=N;i>=0;i--){const u=i/N,y=HZ+Math.pow(u,1.5)*(H-HZ+120),w=L(6,230,Math.pow(u,1.3))*wv;g.lineTo(rivX(u)+go+110+w,y)}g.closePath();g.clip();
  const n=6;for(let y=0;y<H-HZ+120;y+=n){const u=y/(H-HZ),sy=HZ-4-u*900,dx=Math.sin(y*.15-t*2)*(2+u*16);g.drawImage(S,20,Math.max(0,sy-8),W-40,8,dx-40,HZ+y,W+80,n+1)}
  g.fillStyle=mix('#2a5a78','#3a8aa8',d);g.globalAlpha=.42;g.fillRect(-100,HZ,W+200,H);g.globalAlpha=1;
  g.globalCompositeOperation='screen';g.strokeStyle=d>.4?'#ffe6b0':'#d8e4f4';g.lineCap='round';for(let i=0;i<70;i++){const p=mo[i%46],u=(i+.5)/70,y=HZ+Math.pow(u,1.5)*(H-HZ),X=rivX(u)+go+110+(p[0]-.5)*L(10,300,u),w=(8+u*70)*(.4+p[1]);g.globalAlpha=(.5+.5*Math.sin(t*(1.5+p[2]*2)+i*2))*.3;g.lineWidth=1+u*3;g.beginPath();g.moveTo(X-w/2,y);g.lineTo(X+w/2,y);g.stroke()}g.restore()}
 // haze at horizon
 const hz=g.createLinearGradient(0,HZ-30,0,HZ+180);const hc=mix(mix('#e0a08a','#a8b2c0',rn),'#ffe6c4',d);hz.addColorStop(0,hc+'aa');hz.addColorStop(1,hc+'00');g.fillStyle=hz;g.fillRect(-100,HZ-30,W+200,210);
 // splashes
 if(rn>.05){g.strokeStyle='#dfe8f6';g.lineWidth=2;for(const p of spl){const u=((t*1.6+p[2])%1),y=HZ+60+p[1]*(H-HZ),r=u*(6+p[1]*18);g.globalAlpha=(1-u)*rn*.55;g.beginPath();g.ellipse(p[0],y,r,r*.3,0,0,T2);g.stroke()}g.globalAlpha=1}
 g.restore();
 // rain streaks (screen space)
 if(rn>.02){g.save();g.strokeStyle='#e4ecfa';g.lineCap='round';for(let k=0;k<3;k++){g.globalAlpha=rn*(.14+.09*k)*(1-d);g.lineWidth=1.2+k*.8;g.beginPath();for(let i=k;i<dr.length;i+=3){const p=dr[i],y=(p[1]+t*(1400+k*400))%(H+120)-60,X=p[0]-y*.12;g.moveTo(X,y);g.lineTo(X-5-k,y+38+k*18)}g.stroke()}g.restore()}
 // birds at dawn
 if(d>.4)for(const b of bd){const u=t*.05*(1+b[2]*.3)+b[0]*.5,X=((u%1.3)-.15)*W,Y=330+b[1]*320+Math.sin(t*.7+b[2]*9)*18,w=10+b[2]*9,f=Math.sin(t*7+b[0]*20)*w*.6;g.globalAlpha=cl((d-.4)*3);g.strokeStyle='#5a3a5a';g.lineWidth=3.4;g.lineCap='round';g.beginPath();g.moveTo(X-w,Y-f);g.quadraticCurveTo(X-w*.3,Y-w*.4,X,Y);g.quadraticCurveTo(X+w*.3,Y-w*.4,X+w,Y-f);g.stroke();g.globalAlpha=1}
}
// verse scene: octagonal medallion on an 8-fold star lattice, deep teal and copper
function oct(x,cx,cy,r){x.beginPath();for(let i=0;i<8;i++){const a=P/8+i*P/4;x.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}x.closePath()}
const MED=mk(W,H,x=>{const l=x.createLinearGradient(0,0,0,H);l.addColorStop(0,'#0e3a44');l.addColorStop(1,'#0a2a36');x.fillStyle=l;x.fillRect(0,0,W,H);
 x.strokeStyle='#d6a46a';x.lineWidth=2;x.globalAlpha=.36;const c=150;for(let i=-1;i<9;i++)for(let j=-1;j<15;j++){const X=i*c+(j%2)*c/2,Y=j*c*.75;for(let k=0;k<2;k++){x.save();x.translate(X,Y);x.rotate(k*P/4);x.strokeRect(-c*.3,-c*.3,c*.6,c*.6);x.restore()}}
 x.globalAlpha=1;x.shadowColor='#00000099';x.shadowBlur=60;oct(x,540,930,520);x.fillStyle='#0c3340';x.fill();x.shadowBlur=0;
 const gd=x.createLinearGradient(0,400,W,1500);gd.addColorStop(0,'#ffe2b0');gd.addColorStop(.5,'#c0844a');gd.addColorStop(1,'#f2cf98');x.strokeStyle=gd;x.lineWidth=9;oct(x,540,930,520);x.stroke();x.lineWidth=3;oct(x,540,930,490);x.stroke();
 x.globalAlpha=.16;x.fillStyle='#ffd9a0';for(let i=0;i<16;i++){x.save();x.translate(540,930);x.rotate(i*P/8);x.beginPath();x.moveTo(0,-470);x.lineTo(14,-440);x.lineTo(0,-410);x.lineTo(-14,-440);x.fill();x.restore()}});
const TC={};
function capC(s,size){const k=s+size;if(TC[k])return TC[k];return TC[k]=mk(W,560,x=>{x.font=`700 ${size}px ${FONT}`;x.textBaseline='middle';const ls=s.split('\n');let on=false;ls.forEach((ln,i)=>{const seg=ln.split('*'),wd=seg.reduce((a,b)=>a+x.measureText(b).width,0);let X=W/2-wd/2;const Y=280+(i-(ls.length-1)/2)*size*1.42;seg.forEach((p,j)=>{if(j)on=!on;x.fillStyle=on?GD:'#ffffff';x.shadowColor='#1a0f22';x.shadowBlur=26;x.fillText(p,X,Y);x.shadowBlur=9;x.shadowOffsetY=3;x.fillText(p,X,Y);x.shadowOffsetY=0;X+=x.measureText(p).width})})})}
const VIG=mk(W,H,x=>{const v=x.createRadialGradient(540,900,700,540,960,1250);v.addColorStop(0,'#1a0f2200');v.addColorStop(1,'#1a0f2266');x.fillStyle=v;x.fillRect(0,0,W,H)});
const V0=10.4,V1=25.2;
function verse(t){const u=t-V0;g.drawImage(MED,0,0);const z=1.05-.05*IO(t,V0,8);g.save();g.translate(540,930);g.scale(z,z);g.translate(-540,-930);
 const a=E(t,11.4,1.6);glow(540,760,440,'#ffcf8a',.25*a);tx(AY,540,L(770,750,a),74,{f:AR,c:'#fff0c8',dir:'rtl',lh:1.9,a});
 A(E(t,13.2,1),()=>{const w=230*E(t,13.2,1.4);line([[540-w,925],[540-30,925]],'#e2b47a',3);line([[540+30,925],[540+w,925]],'#e2b47a',3);g.save();g.translate(540,925);g.fillStyle='#e2b47a';for(let i=0;i<2;i++){g.rotate(P/4);g.fillRect(-10,-10,20,20)}g.restore()});
 A(E(t,13.8,.9),()=>g.drawImage(capC('আল্লাহর *রহমত* থেকে\nনিরাশ হয়ো না।',58),0,1050-280));A(E(t,16.6,.9),()=>g.drawImage(capC('নিশ্চয়ই আল্লাহ\nসব *গুনাহ* ক্ষমা করেন।',58),0,1215-280));
 A(E(t,19.4,.8),()=>{rr(255,1335,570,76,38,'#ffd98a');tx('সূরা আয-যুমার ৩৯:৫৩ (অংশ)',540,1373,38,{c:'#0c3340'})});g.restore()}
function draw(t){
 if(t<V0){const u=t/V0;world(t,1,IO(t,6,4)*.5,0,0,1.03+.08*u,540,L(960,940,u),u*24)}
 else if(t<V1)verse(t);
 else if(t<40){const u=(t-V1)/(40-V1);world(t,0,1-.3*IO(t,34,6),IO(t,29.5,10)*.55,0,L(1.22,1.1,u),L(560,540,u),L(980,960,u),20+u*30)}
 else{const u=(t-40)/(DUR-40);world(t,0,.7*(1-IO(t,40,4)),.55+.45*IO(t,40,9),IO(t,40.5,8),L(1.04,1.12,u),L(540,520,u),L(960,930,u),u*30)}
 g.save();g.globalCompositeOperation='screen';for(const p of mo){const y=H-((p[1]*H+t*(12+p[2]*24))%H),x=p[0]*W+Math.sin(t*.5+p[3]*9)*40;glow(x,y,5+p[2]*9,'#ffe4b0',(.1+.22*Math.sin(t*1.3+p[3]*20))*(t>V1?1:.3))}g.restore();
 g.drawImage(VIG,0,0);
 for(const c of[V0,V1]){const k=1-Math.abs(t-c)/.5;if(k>0)A(k*k*(3-2*k),()=>bg('#3a2a4a'))}
 let i=-1;CAPS.forEach((c,j)=>{if(t>=c[0]-.08)i=j});const c=CAPS[i],nx=CAPS[i+1]?CAPS[i+1][0]-.08:1e9;
 if(c&&c[1]){const e=i==0?1:E(t,c[0]-.08,.5);const o=nx<1e8?cl((nx-t)/.15):cl((DUR-.3-t)/.6);A(e*o,()=>g.drawImage(capC(c[1],i==0?92:82),0,1390-280+(1-e)*26))}
}
