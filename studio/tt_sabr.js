// Cinematic style (2026-12-23): one living landscape, night storm -> clear night -> dawn. Soft serif captions.
const W=1080,H=1920,DUR=62.5,FONT="'Noto Serif Bengali'",AR="Amiri",HZ=1130,GD='#ffdf94';
const m=t=>t<25.6?t:t<42.9?t+4:t+6; // pauses added to the voice in snd_sabr.py
const CAPS=[[0,'আপনি কি খুব\n*কষ্টের মধ্যে* আছেন?'],[2.45,'তাহলে এই কথাটা\nআপনার জন্য।'],[4.7,'শায়খ আহমাদুল্লাহর\nএক আলোচনায়,'],[6.8,'একটা সুন্দর\n*শিক্ষা* আছে।'],[8.7,'বিপদ অনেক সময়,'],[10.07,'আমাদের\n*ধৈর্যের পরীক্ষা।*'],[11.9,'আমরা কি\nভেঙে পড়ি?'],[13.58,'নাকি আল্লাহর ফয়সালা\nমেনে নিয়ে,'],[15.67,'*শান্ত থাকি?*'],[17.34,''],[26,'একবার ভাবুন,'],[27.36,'যে পুরস্কারের\n*কোনো হিসাব নেই,*'],[29.5,'সেটা কত বড়!'],[30.5,'তবে ধৈর্য মানে,'],[31.9,'হাত গুটিয়ে\nবসে থাকা নয়।'],[33.7,'ধৈর্য মানে,'],[35,'*চেষ্টা* চালিয়ে যাওয়া,'],[36.47,'*নামাজে* দাঁড়ানো,'],[37.78,'আর আল্লাহর উপর\n*ভরসা* রাখা।'],[39.76,'রাত যত\nগভীরই হোক,'],[41.69,'*ভোর কিন্তু আসে।*'],[43.14,'তাই আজ মন\nখারাপ থাকলে,'],[44.94,'শুধু একবার বলুন,'],[46.22,'*হে আল্লাহ,\nআমাকে ধৈর্য দিন।*'],[48.43,'আপনি এখন কোন বিষয়ে\nধৈর্য ধরছেন?'],[50.6,'কমেন্টে লিখুন।'],[51.68,'আমরা একে অপরের জন্য\n*দোয়া করি।*']].map(c=>[m(c[0]),c[1]]);
const AY='إِنَّمَا يُوَفَّى ٱلصَّـٰبِرُونَ\nأَجۡرَهُم بِغَيۡرِ حِسَابٖ';
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const q=R(77);
// tileable value-noise fbm
function fbmTex(w,h,oct,lo,hi,seed,sx=4,sy=4){return mk(w,h,(x)=>{const im=x.createImageData(w,h),r=R(seed),lay=[];for(let o=0;o<oct;o++){const nx=sx<<o,ny=sy<<o;lay.push([nx,ny,Float32Array.from({length:nx*ny},()=>r())])}
 const s=v=>v*v*(3-2*v);for(let j=0;j<h;j++)for(let i=0;i<w;i++){let v=0,a=.5,tot=0;for(const[nx,ny,d]of lay){const fx=i/w*nx,fy=j/h*ny,x0=fx|0,y0=fy|0,u=s(fx-x0),k=s(fy-y0),x1=(x0+1)%nx,y1=(y0+1)%ny;v+=a*L(L(d[y0*nx+x0],d[y0*nx+x1],u),L(d[y1*nx+x0],d[y1*nx+x1],u),k);tot+=a;a*=.55}
  const al=cl((v/tot-lo)/(hi-lo));const e=Math.sin(j/h*P);const p=(j*w+i)*4;im.data[p]=im.data[p+1]=im.data[p+2]=255;im.data[p+3]=255*al*al*(3-2*al)*e}x.putImageData(im,0,0)})}
const C1=fbmTex(1024,512,6,.42,.78,5,3,3),C2=fbmTex(1024,384,6,.5,.85,9,4,3),MW=fbmTex(512,512,6,.4,.9,21,3,3);
const tint=(tex,c)=>mk(tex.width,tex.height,(x,w,h)=>{x.drawImage(tex,0,0);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,w,h)});
const CL={storm:tint(C1,'#33476f'),storm2:tint(C2,'#5a74a6'),night:tint(C2,'#7f9fd6'),dawn:tint(C1,'#ffb9a0'),dawn2:tint(C2,'#fff0d0'),mw:tint(MW,'#a9b8ff')};
function ridge(seed,amp,base){const r=R(seed),ph=[...Array(7)].map(()=>r()*9);return x=>{let y=0;for(let i=0;i<7;i++){const f=.0021*Math.pow(1.93,i);y+=(1-Math.abs(Math.sin(x*f+ph[i])))*Math.pow(.52,i)}return base-amp*(y/2-.25)}}
const RD=[ridge(3,430,1080),ridge(8,300,1110),ridge(14,170,1135)];
const mkR=(f,a,b)=>mk(1240,HZ+10,(x,w,h)=>{x.beginPath();x.moveTo(0,h);for(let i=0;i<=w;i+=2)x.lineTo(i,f(i));x.lineTo(w,h);const l=x.createLinearGradient(0,600,0,h);l.addColorStop(0,a);l.addColorStop(1,b);x.fillStyle=l;x.fill()});
const RN=[mkR(RD[0],'#2b477f','#5c7fb8'),mkR(RD[1],'#1e3769','#41639d'),mkR(RD[2],'#152a54','#2a4a80')],RW=[mkR(RD[0],'#8c6f9e','#ffc3a0'),mkR(RD[1],'#6b5590','#e79a92'),mkR(RD[2],'#46407a','#a8708c')];
// mosque (own design)
function mosque(x,a,b,win){x.save();const l=x.createLinearGradient(0,-520,0,0);l.addColorStop(0,a);l.addColorStop(1,b);x.fillStyle=l;
 const dome=(cx,by,r)=>{x.beginPath();x.moveTo(cx-r,by);x.bezierCurveTo(cx-r*1.22,by-r*.8,cx-r*.45,by-r*1.12,cx,by-r*1.55);x.bezierCurveTo(cx+r*.45,by-r*1.12,cx+r*1.22,by-r*.8,cx+r,by);x.fill();x.fillRect(cx-2,by-r*1.55-34,4,40);x.save();x.translate(cx,by-r*1.55-44);x.beginPath();x.arc(0,0,11,-P*.32,P*1.32);x.arc(0,-5,8.5,P*1.25,-P*.25,true);x.fill();x.restore();x.fillRect(cx-r*1.04,by-2,r*2.08,16)};
 const min=(cx,h)=>{x.fillRect(cx-17,-h,34,h);x.fillRect(cx-27,-h*.62,54,13);x.fillRect(cx-27,-h,54,14);x.fillRect(cx-13,-h-46,26,50);x.beginPath();x.moveTo(cx-19,-h-44);x.quadraticCurveTo(cx-15,-h-76,cx,-h-118);x.quadraticCurveTo(cx+15,-h-76,cx+19,-h-44);x.fill();x.fillRect(cx-1.5,-h-140,3,26)};
 x.fillRect(-250,-150,500,150);x.fillRect(-120,-215,240,215);dome(0,-225,104);dome(-185,-150,54);dome(185,-150,54);min(-290,370);min(290,370);for(let i=-250;i<250;i+=20)x.fillRect(i,-160,11,12);
 const ar=(cx,by,w,h)=>{x.beginPath();x.moveTo(cx-w,by);x.lineTo(cx-w,by-h*.6);x.quadraticCurveTo(cx-w,by-h*.88,cx,by-h);x.quadraticCurveTo(cx+w,by-h*.88,cx+w,by-h*.6);x.lineTo(cx+w,by);x.fill()};
 x.fillStyle=win;x.shadowColor='#ffb84a';x.shadowBlur=22;ar(0,0,38,132);for(const c of[-210,-160,160,210])ar(c,-28,12,62);for(const c of[-84,84])ar(c,-60,13,80);for(const c of[-290,290]){x.fillRect(c-6,-405,12,26);ar(c,-150,5,34)}x.restore()}
const MQ=(a,b,w)=>mk(760,640,x=>{x.translate(380,620);mosque(x,a,b,w)});const MN=MQ('#0f2147','#1b356a','#ffd27a'),MD=MQ('#38305f','#6a4a78','#ffe3a0');
const TREE=(c1)=>mk(1240,260,(x)=>{const r=R(31);x.fillStyle=c1;x.beginPath();x.moveTo(0,260);for(let i=0;i<=1240;i+=4)x.lineTo(i,214+Math.sin(i/60)*6);x.lineTo(1240,260);x.fill();for(let i=0;i<150;i++){const cx=r()*1240;if(cx>420&&cx<960)continue;const h=40+r()*90;for(let k=0;k<7;k++){const y=226-h*k/7,w=(1-k/7)*h*.26+3;x.beginPath();x.moveTo(cx-w,y);x.lineTo(cx,y-h*.24);x.lineTo(cx+w,y);x.fill()}}});
const TN=TREE('#10244a'),TD=TREE('#3b335f');
const st=[...Array(420)].map(()=>[q()*W,q()*HZ,Math.pow(q(),3)*2.6+.6,q()*9,q()]),dr=[...Array(330)].map(()=>[q()*1300,q()*H,.4+q()*.6]),mo=[...Array(46)].map(()=>[q(),q(),q(),q()]),bd=[...Array(13)].map(()=>[q(),q(),q()]);
const S=mk(W,HZ,()=>{}),sg=S.getContext('2d');
function clouds(x,tex,off,y,w,h,a){if(a<=.01)return;x.save();x.globalAlpha=a;let o=-(off%w);if(o>0)o-=w;for(;o<W;o+=w)x.drawImage(tex,o,y,w,h);x.restore()}
function mixS(a,b,k){return mix(a,b,k)}
// s: storm 0..1, d: dawn 0..1
function world(t,s,d,z,cx,cy,par){const x=sg;x.globalAlpha=1;
 const top=mix(mix('#10245a','#17264d',s),'#345aa4',d),mid=mix(mix('#264d95','#2f4976',s),'#d794a6',d),bot=mix(mix('#7ea6da','#58759f',s),'#ffd59a',d);
 const l=x.createLinearGradient(0,0,0,HZ);l.addColorStop(0,top);l.addColorStop(.6,mid);l.addColorStop(1,bot);x.fillStyle=l;x.fillRect(0,0,W,HZ);
 const sa=(1-s*.95)*(1-d);if(sa>.01){x.save();x.globalAlpha=.3*sa;x.translate(560,420);x.rotate(-.75);x.drawImage(CL.mw,-1100,-260,2200,520);x.restore();x.fillStyle='#fff';for(const p of st){x.globalAlpha=sa*(.45+.55*Math.sin(t*1.6+p[3]))*(.4+.6*p[4]);x.beginPath();x.arc(p[0],p[1]*.86,p[2],0,T2);x.fill()}x.globalAlpha=1}
 const rg=(X,Y,r,c,a)=>{const k=x.createRadialGradient(X,Y,0,X,Y,r);k.addColorStop(0,c);k.addColorStop(1,c.slice(0,7)+'00');x.globalAlpha=a;x.fillStyle=k;x.fillRect(X-r,Y-r,2*r,2*r);x.globalAlpha=1};
 // moon
 const ma=(1-d)*(1-s*.55);if(ma>.01){rg(800,330,430,'#cfe0ff',.5*ma);x.save();x.globalAlpha=ma;x.translate(800,330);x.rotate(-.5);x.beginPath();x.arc(0,0,66,P*.5,P*1.5);x.bezierCurveTo(-46,-44,-46,44,0,66);x.fillStyle='#fdf6df';x.shadowColor='#fff3cf';x.shadowBlur=30;x.fill();x.restore()}
 // sun
 if(d>.01){const sy=L(1230,985,d);rg(330,sy,900,'#fff0c0',.85*d);x.save();x.globalCompositeOperation='screen';x.translate(330,sy);for(let i=0;i<11;i++){const a=-P*.97+i*P*.094+Math.sin(t*.15+i)*.03,w=.022+.014*Math.sin(i*2.3+t*.3);x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a-w)*1500,Math.sin(a-w)*1500);x.lineTo(Math.cos(a+w)*1500,Math.sin(a+w)*1500);const k=x.createRadialGradient(0,0,60,0,0,1300);k.addColorStop(0,'#ffe6a855');k.addColorStop(1,'#ffe6a800');x.fillStyle=k;x.globalAlpha=d*.8;x.fill()}x.restore();x.globalAlpha=d;x.fillStyle='#fffbe6';x.beginPath();x.arc(330,sy,62,0,T2);x.fill();x.globalAlpha=1}
 clouds(x,CL.storm,t*26,-60,1700,900,s);clouds(x,CL.storm2,t*42+500,200,1500,620,s*.75);clouds(x,CL.night,t*12,260,1600,520,(1-s)*(1-d)*.4);clouds(x,CL.dawn,t*14,60,1800,760,d*.8);clouds(x,CL.dawn2,t*22+300,380,1500,460,d*.75);
 for(let i=0;i<3;i++){const o=-80-par*(.15+.2*i);x.globalAlpha=1;x.drawImage(RN[i],o,0);if(d>0){x.globalAlpha=d;x.drawImage(RW[i],o,0)}x.globalAlpha=1;const f=x.createLinearGradient(0,HZ-260+i*60,0,HZ);const fc=mix(mix('#8fb2e6','#6a87b4',s),'#ffd9b4',d);f.addColorStop(0,fc+'00');f.addColorStop(1,fc);x.globalAlpha=.42;x.fillStyle=f;x.fillRect(0,HZ-260+i*60,W,260);x.globalAlpha=1}
 const o=-80-par*.75;x.drawImage(TN,o,HZ-250);if(d>0){x.globalAlpha=d;x.drawImage(TD,o,HZ-250);x.globalAlpha=1}
 const mx=200-par*.8;rg(mx+380,HZ-90,420,'#ffcf7a',.42*(1-d*.6)*(.93+.07*Math.sin(t*3)));x.drawImage(MN,mx,HZ-628);if(d>0){x.globalAlpha=d;x.drawImage(MD,mx,HZ-628);x.globalAlpha=1}
 if(d>.45)for(const b of bd){const u=t*.045*(1+b[2]*.3)+b[0]*.5,X=((u%1.3)-.15)*W,Y=300+b[1]*300+Math.sin(t*.7+b[2]*9)*20,w=11+b[2]*9,f=Math.sin(t*7+b[0]*20)*w*.6;x.globalAlpha=cl((d-.45)*3);x.strokeStyle='#3b3563';x.lineWidth=3.4;x.lineCap='round';x.beginPath();x.moveTo(X-w,Y-f);x.quadraticCurveTo(X-w*.3,Y-w*.4,X,Y);x.quadraticCurveTo(X+w*.3,Y-w*.4,X+w,Y-f);x.stroke();x.globalAlpha=1}
 if(s>.3){const f=[5.9,6.05,12.9].map(a=>t>a&&t<a+.35?1-(t-a)/.35:0).reduce((a,b)=>Math.max(a,b));if(f>0)rg(260,260,900,'#dfe8ff',f*.5*s)}
 g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-cx,-cy);
 g.drawImage(S,0,0);
 // water: mirrored sky in rippling strips
 const wh=H-HZ,n=6;for(let y=0;y<wh;y+=n){const u=y/wh,sy=HZ-2-(y/wh)*1040,a=2+u*20;const dx=Math.sin(y*.16-t*2.1)*a*.55+Math.sin(y*.053+t*1.3)*a*.6;g.drawImage(S,20,Math.max(0,sy-8),W-40,8,dx-30,HZ+y,W+60,n+1)}
 const wl=g.createLinearGradient(0,HZ,0,H),wc=mix(mix('#143064','#1d3358',s),'#6a5a94',d);wl.addColorStop(0,wc+'22');wl.addColorStop(1,wc+'cc');g.fillStyle=wl;g.fillRect(-60,HZ,W+120,wh+60);
 g.save();g.globalCompositeOperation='screen';g.lineCap='round';for(let i=0;i<90;i++){const p=mo[i%46],u=Math.pow((i+.5)/90,1.4),y=HZ+6+u*wh,X=(d>.5?330:L(580,800,p[2]))+(p[0]-.5)*(120+u*560),w=(14+u*90)*(.4+p[1]),a=.5+.5*Math.sin(t*(1.4+p[2]*2)+i*2.1);g.globalAlpha=a*.34*(1-s*.6);g.strokeStyle=d>.5?'#ffe2a6':'#ffd99a';g.lineWidth=1.5+u*4;g.beginPath();g.moveTo(X-w/2,y);g.lineTo(X+w/2,y);g.stroke()}g.restore();
 g.fillStyle=mix(mix('#cfe0ff','#9fb6da',s),'#fff0d8',d);g.globalAlpha=.35;g.fillRect(-60,HZ-1,W+120,2.5);g.globalAlpha=1;g.restore();
 if(s>.02){g.save();g.strokeStyle='#d7e4ff';g.lineCap='round';for(let k=0;k<3;k++){g.globalAlpha=s*(.16+.1*k);g.lineWidth=1.2+k*.7;g.beginPath();for(let i=k;i<dr.length;i+=3){const p=dr[i],y=(p[1]+t*(1300+k*350))%(H+120)-60,X=p[0]-y*.09;g.moveTo(X,y);g.lineTo(X-4-k,y+36+k*16)}g.stroke()}g.restore()}
}
// hanging lantern (own design), softly swinging
function lantern(x,y,s,t,ph){g.save();g.translate(x,-20);g.rotate(Math.sin(t*.8+ph)*.035);line([[0,0],[0,y]],'#c79a4a',3*s);g.translate(0,y);g.scale(s,s);const fl=.9+.06*Math.sin(t*9+ph)+.04*Math.sin(t*23+ph);glow(0,96,330,'#ffb653',.55*fl);glow(0,96,120,'#ffe9b0',.8*fl);
 const gl=g.createLinearGradient(-60,0,60,0);gl.addColorStop(0,'#7a5524');gl.addColorStop(.45,'#f0cd83');gl.addColorStop(1,'#80592a');
 g.fillStyle='#ffdf9acc';g.beginPath();g.moveTo(-44,46);g.lineTo(44,46);g.lineTo(58,96);g.lineTo(40,156);g.lineTo(-40,156);g.lineTo(-58,96);g.closePath();g.fill();
 g.strokeStyle=gl;g.lineWidth=6;g.stroke();g.lineWidth=3.5;for(const a of[-1,0,1]){g.beginPath();g.moveTo(a*16,46);g.lineTo(a*22,96);g.lineTo(a*15,156);g.stroke()}g.beginPath();g.moveTo(-58,96);g.lineTo(58,96);g.stroke();
 g.fillStyle=gl;g.beginPath();g.moveTo(-52,48);g.quadraticCurveTo(-34,8,0,-8);g.quadraticCurveTo(34,8,52,48);g.fill();g.fillRect(-46,154,92,12);g.beginPath();g.moveTo(-30,166);g.lineTo(30,166);g.lineTo(0,196);g.fill();g.beginPath();g.arc(0,-16,9,0,T2);g.fill();g.restore()}
// verse frame: pointed arch with a 12-fold star lattice, cached
function archP(x,w,top,bot){x.beginPath();x.moveTo(540-w,bot);x.lineTo(540-w,top+330);x.bezierCurveTo(540-w,top+150,540-w*.42,top+80,540,top);x.bezierCurveTo(540+w*.42,top+80,540+w,top+150,540+w,top+330);x.lineTo(540+w,bot);x.closePath()}
const ARCH=mk(W,H,x=>{x.fillStyle='#142c60';x.fillRect(0,0,W,H);const l=x.createLinearGradient(0,0,W,H);l.addColorStop(0,'#1c3d80');l.addColorStop(1,'#122a5c');x.fillStyle=l;x.fillRect(0,0,W,H);
 x.strokeStyle='#d9b36a';x.lineWidth=2;x.globalAlpha=.42;const c=135;for(let i=-1;i<10;i++)for(let j=-1;j<16;j++){const X=i*c+(j%2)*c/2,Y=j*c*.866;for(let k=0;k<3;k++){x.save();x.translate(X,Y);x.rotate(k*P/6);x.strokeRect(-c*.34,-c*.34,c*.68,c*.68);x.restore()}x.beginPath();x.arc(X,Y,c*.17,0,T2);x.stroke()}
 x.globalAlpha=1;x.shadowColor='#00000099';x.shadowBlur=50;archP(x,452,150,2100);x.fillStyle='#142c60';x.fill();x.shadowBlur=0;x.globalCompositeOperation='destination-out';archP(x,410,200,2100);x.fill();x.globalCompositeOperation='source-over';const gd=x.createLinearGradient(0,150,W,1900);gd.addColorStop(0,'#fbe3a6');gd.addColorStop(.5,'#c4934a');gd.addColorStop(1,'#f3d48c');x.strokeStyle=gd;x.lineWidth=9;archP(x,452,150,2100);x.stroke();x.lineWidth=4;archP(x,424,185,2100);x.stroke();archP(x,410,200,2100);x.stroke()});
const TC={};
function capC(s,size,cy){const k=s+size;if(TC[k])return TC[k];return TC[k]=mk(W,560,x=>{x.font=`700 ${size}px ${FONT}`;x.textBaseline='middle';const ls=s.split('\n');let on=false;ls.forEach((ln,i)=>{const seg=ln.split('*'),wd=seg.reduce((a,b)=>a+x.measureText(b).width,0);let X=W/2-wd/2;const Y=280+(i-(ls.length-1)/2)*size*1.42;seg.forEach((p,j)=>{if(j)on=!on;x.fillStyle=on?GD:'#ffffff';x.shadowColor='#071533';x.shadowBlur=26;x.fillText(p,X,Y);x.shadowBlur=9;x.shadowOffsetY=3;x.fillText(p,X,Y);x.shadowOffsetY=0;X+=x.measureText(p).width})})})}
const VIG=mk(W,H,x=>{const v=x.createRadialGradient(540,900,700,540,960,1250);v.addColorStop(0,'#0a163300');v.addColorStop(1,'#0a163366');x.fillStyle=v;x.fillRect(0,0,W,H)});
function verse(t){const u=t-17.0;world(t,0,0,1.18+.004*u,560,800,20+u);g.fillStyle='#10245a66';g.fillRect(0,0,W,H);const z=1.06-.06*IO(t,17,9);g.save();g.translate(540,960);g.scale(z,z);g.translate(-540,-960);g.drawImage(ARCH,0,0);
 const a=E(t,18.7,1.6);glow(540,690,460,'#ffd98a',.28*a);tx(AY,540,L(700,680,a),86,{f:AR,c:'#fff0c4',dir:'rtl',lh:1.95,a});
 A(E(t,20.4,1),()=>{const w=250*E(t,20.4,1.4);line([[540-w,905],[540-34,905]],'#e8c47a',3);line([[540+34,905],[540+w,905]],'#e8c47a',3);g.save();g.translate(540,905);g.fillStyle='#e8c47a';for(let i=0;i<2;i++){g.rotate(P/4);g.fillRect(-11,-11,22,22)}g.restore()});
 A(E(t,18.95,.9),()=>g.drawImage(capC('আমি ধৈর্যশীলদেরকে\nতাদের পুরস্কার',62),0,1060-280));A(E(t,21.2,.9),()=>g.drawImage(capC('*অপরিমিতভাবে*\nদিয়ে থাকি।',62),0,1236-280));
 A(E(t,23.3,.8),()=>{rr(290,1370,500,78,39,'#ffdf94');tx('সূরা আয-যুমার ৩৯:১০',540,1409,42,{c:'#142c60'})});g.restore();lantern(170,250,.8,t,0);lantern(910,180,.62,t,2)}
function draw(t){const V0=17.1,V1=m(25.75);
 const shot=(t)=>{if(t<V0){const u=t/V0;world(t,1-.35*IO(t,12,5),0,1.04+.1*u,540,L(960,930,u),u*26);lantern(190,L(330,350,u),1.05,t,0)}
  else if(t<V1)verse(t);
  else if(t<m(39.6)){const u=(t-V1)/(m(39.6)-V1);world(t,0,0,L(1.5,1.3,u),L(600,570,u),L(935,955,u),10+u*20);}
  else{const a=m(39.6),u=(t-a)/(DUR-a);world(t,0,IO(t,a+.3,6.5),L(1.02,1.13,u),L(540,520,u),L(960,940,u),u*34);lantern(180,L(270,250,u),.8,t,1)}};
 shot(t);
 // floating light motes
 g.save();g.globalCompositeOperation='screen';for(const p of mo){const y=H-((p[1]*H+t*(14+p[2]*26))%H),x=p[0]*W+Math.sin(t*.5+p[3]*9)*40;glow(x,y,5+p[2]*9,'#ffe2a0',(.12+.24*Math.sin(t*1.3+p[3]*20))*(t<12?.25:1))}g.restore();
 g.drawImage(VIG,0,0);
 // soft dissolves between shots
 for(const c of[V0,V1,m(39.6)]){const k=1-Math.abs(t-c)/.45;if(k>0)A(k*k*(3-2*k),()=>bg('#2a4a8c'))}
 let i=-1;CAPS.forEach((c,j)=>{if(t>=c[0]-.08)i=j});const c=CAPS[i],nx=CAPS[i+1]?CAPS[i+1][0]-.08:1e9;
 if(c&&c[1]){let e=i==0?1:E(t,c[0]-.08,.45);const o=nx<1e8?cl((nx-t)/.12):1;const hold=(i<CAPS.length-1&&nx-c[0]>4&&t>c[0]+3.6)?1-E(t,c[0]+3.6,.6):1;A(e*o*hold,()=>g.drawImage(capC(c[1],i==0?92:80),0,1385-280+(1-e)*26))}
 if(t>4.7&&t<8.7)A(win(t,4.7,8.6,.4),()=>{rr(215,1535,650,70,35,'#10245acc');tx('আলোচনা অবলম্বনে, আমাদের ভাষায়',540,1570,36,{c:'#ffe7b0'})});
}
