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
// FB 2026-12-24: kind words (Quran 2:83 part, 17:53 part; Sahih al-Bukhari 6018 part). Voice + nature sound.
// Rolling meadow with one great tree on a hill: golden afternoon -> sunset -> blue dusk with fireflies. Built with kit_cine.js (build_tt.sh style: cat kit_cine.js fb_kotha.src.js > fb_kotha.js)
const DUR=44.5,HZ=1180;
const CAPS=[[0,'একটা কথা,\nকারো দিন *সুন্দর*\nকরে দিতে পারে।'],[3.22,'আবার একটা কথাই,\nকারো *মন ভেঙে*\nদিতে পারে।'],[6.24,'সূরা আল-বাকারায়\nআল্লাহ বলেন,'],[8.07,'আর মানুষের সাথে\n*সুন্দরভাবে* কথা বলো।'],[10.75,'সূরা আল-ইসরায়\nআল্লাহ বলেন,'],[12.63,'আমার বান্দাদের বলো,'],[14.25,'তারা যেন এমন\nকথা বলে,'],[16.06,'যা *সবচেয়ে উত্তম।*'],[17.66,'আর আল্লাহর রাসূল (সা.)\nএকটি হাদিসে বলেছেন,'],[20.03,'যে আল্লাহ ও শেষ দিনের\nউপর বিশ্বাস রাখে,'],[22.67,'সে যেন *ভালো কথা* বলে,'],[24.32,'নয়তো *চুপ* থাকে।'],[25.8,'সহিহ বুখারি\n৬০১৮'],[28.23,'তাই রাগের মুহূর্তে,'],[29.72,'একটু *থামি।*'],[31.11,'মা-বাবার সাথে,'],[32.38,'*নরম স্বরে* কথা বলি।'],[34.14,'আর কাউকে কষ্ট\nদেওয়ার আগে,'],[36.12,'একবার *ভাবি।*'],[37.52,'আজ কাকে একটা\n*সুন্দর কথা* বলবেন?'],[39.74,'কমেন্টে লিখুন,'],[40.95,'আর ভিডিওটি\n*শেয়ার* করুন।']];
const AYS=[[8.0,10.6,'وَقُولُواْ لِلنَّاسِ حُسۡنٗا','সূরা আল-বাকারা ২:৮৩ (অংশ)'],[12.55,17.55,'وَقُل لِّعِبَادِي يَقُولُواْ ٱلَّتِي هِيَ أَحۡسَنُۚ','সূরা আল-ইসরা ১৭:৫৩ (অংশ)'],[19.95,28.0,'وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ\nفَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ','সহিহ বুখারি ৬০১৮ (অংশ)']];
const q=R(6018);
const C1=fbmTex(1024,384,6,.5,.86,44,4,3),C2=fbmTex(1024,256,5,.55,.9,52,5,2);
const CW=tint(C1,'#fff1d8'),CS=tint(C1,'#ffb08a'),CN=tint(C2,'#8ea0d8'),CP=tint(C2,'#ff9ab0');
const mo=[...Array(40)].map(()=>[q(),q(),q(),q()]),ff=[...Array(55)].map(()=>[q(),q(),q(),q()]),fl=[...Array(170)].map(()=>[q(),q(),q(),q()]),pt=[...Array(26)].map(()=>[q(),q(),q(),q()]),bd=[...Array(7)].map(()=>[q(),q(),q()]),st=[...Array(200)].map(()=>[q()*W,q()*900,q()*2+.5,q()*9]);
// sky keyframes: top, mid, horizon, hill light, hill shade, light colour
const KF=[[0,'#5d9ad6','#a9cde8','#ffe6b0','#9cc46a','#4f7a3e','#fff0c0'],[14,'#5a86c8','#e6b08a','#ffc27a','#b8b45e','#5e6a3a','#ffd890'],[26,'#4a5aa0','#d9708a','#ff9a5a','#a8784e','#4a3a36','#ffb070'],[36,'#1f2d6a','#5a4a8e','#c87a8a','#3a4a5e','#1e2a3e','#ffc890'],[50,'#14215a','#2e3f7e','#5a6aa6','#2a3a56','#141e34','#ffd48a']];
function kf(t){let i=0;while(i<KF.length-2&&t>=KF[i+1][0])i++;const a=KF[i],b=KF[i+1],k=IO(t,a[0],b[0]-a[0]);return a.slice(1).map((v,j)=>mix(v,b[j+1],k))}
const H1=ridge(21,260,1080,.0016),H2=ridge(33,200,1240,.0019),H3=ridge(47,170,1420,.0024);
const hill=(f)=>mk(1240,H,(x,w,h)=>{x.beginPath();x.moveTo(0,h);for(let k=0;k<=w;k+=3)x.lineTo(k,f(k));x.lineTo(w,h);x.fillStyle='#fff';x.fill()});
const HL=[hill(H1),hill(H2),hill(H3)];
const TRX=690,TRY=H2(TRX+80)+6;
// great tree: trunk + canopy of soft clumps (positions fixed)
const tr=R(77),CLU=[...Array(120)].map(()=>{const a=tr()*T2,r=Math.sqrt(tr());return[Math.cos(a)*r*260,-330+Math.sin(a)*r*150-tr()*40,26+tr()*46,tr()]});
function tree(t,c,lit,sh){g.save();g.translate(TRX,TRY);const tg=g.createLinearGradient(-30,0,30,0);tg.addColorStop(0,mix('#5a3e2a',sh,.4));tg.addColorStop(1,mix('#3a281c',sh,.5));g.fillStyle=tg;g.beginPath();g.moveTo(-34,0);g.quadraticCurveTo(-18,-120,-24,-250);g.lineTo(22,-250);g.quadraticCurveTo(16,-120,40,0);g.fill();
 line([[-10,-200],[-120,-300]],mix('#4a3222',sh,.4),16);line([[10,-220],[140,-310]],mix('#4a3222',sh,.4),14);line([[0,-240],[-20,-380]],mix('#4a3222',sh,.4),12);
 for(const[cx,cy,r,k]of CLU){const sw=Math.sin(t*1.1+k*6)*4*(1+(-cy-250)/200);const col=mix(mix(c,sh,.55),mix(c,lit,.35),cl(.5-(cy+330)/300-cx/900+k*.3));circ(cx+sw,cy,r,col)}
 // blossoms on the canopy
 for(let i=0;i<60;i++){const p=CLU[i];circ(p[0]+Math.sin(t*1.1+p[3]*6)*4+p[2]*.3,p[1]-p[2]*.4,4+p[3]*3,mix('#ffd6e6',sh,.25))}g.restore()}
function draw(t){const[top,mid,hor,hl,hs,lc]=kf(t),dusk=IO(t,30,8),u=t/DUR,z=L(1.02,1.12,u);
 g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-W/2,-L(940,1000,u));
 const l=g.createLinearGradient(0,0,0,HZ);l.addColorStop(0,top);l.addColorStop(.6,mid);l.addColorStop(1,hor);g.fillStyle=l;g.fillRect(-80,-80,W+160,H+160);
 if(dusk>.01){g.fillStyle='#fff';for(const p of st){g.globalAlpha=dusk*(.5+.5*Math.sin(t*1.6+p[3]));circ(p[0],p[1],p[2],'#ffffff')}g.globalAlpha=1}
 const sy=L(760,1180,IO(t,0,34));rgx(g,300,sy,800,lc,.7*(1-dusk*.8));A(1-IO(t,30,5),()=>{circ(300,sy,60,mix('#fffbe8',lc,.3));glow(300,sy,160,'#fff6d0',.8)});
 clouds(g,CW,t*12,120,1700,560,.7*(1-IO(t,12,12)));clouds(g,CS,t*12,120,1700,560,.7*IO(t,12,12)*(1-dusk*.6));clouds(g,CP,t*20+400,420,1500,380,.6*IO(t,16,12)*(1-dusk*.5));clouds(g,CN,t*9,200,1600,420,.35*dusk);
 for(const b of bd){const uu=(t*.04*(1+b[2]*.4)+b[0])%1.3-.15,X=L(-60,W+60,uu),Y=360+b[1]*300+Math.sin(t*.6+b[2]*9)*16,w=10+b[2]*8,f=Math.sin(t*7+b[0]*20)*w*.6;A(1-dusk,()=>line([[X-w,Y-f],[X,Y],[X+w,Y-f]],'#3a3348',3))}
 const fogc=mix(hor,'#ffffff',.25);
 for(let i=0;i<3;i++){const o=-80-u*(14+i*22);const hc=mix(mix(hl,hs,.35*(2-i)),mix(hor,top,.3),(2-i)*.22);g.save();g.drawImage(tint(HL[i],hc),o,0);g.restore();
  if(i==1){tree(t,mix('#5f9a44','#2c4a2e',dusk),lc,hs)}
  const y0=[H1,H2,H3][i](540)-30,f=g.createLinearGradient(0,y0,0,y0+220);f.addColorStop(0,fogc+'00');f.addColorStop(.5,fogc+'38');f.addColorStop(1,fogc+'00');g.fillStyle=f;g.fillRect(-80,y0,W+160,220)}
 // wildflowers on the front meadow
 for(const p of fl){const X=p[0]*W*1.1-40,Y=H3(X+80)+40+p[1]*(H-H3(X+80)),s=3+p[1]*7;const sw=Math.sin(t*1.4+p[3]*9)*p[1]*6;const c=['#ffe27a','#ffffff','#ff9ec0','#c7a6ff'][(p[2]*4)|0];circ(X+sw,Y,s,mix(c,hs,.25+dusk*.5))}
 // drifting petals
 for(const p of pt){const X=((p[0]*W+t*(30+p[2]*30))%(W+100))-50,Y=500+((p[1]*1200+t*(18+p[3]*14))%1300)+Math.sin(t+p[3]*9)*30;g.save();g.translate(X,Y);g.rotate(t*1.5+p[2]*9);g.globalAlpha=.85*(1-dusk*.5);g.fillStyle='#ffd0e0';g.beginPath();g.ellipse(0,0,8,4,0,0,T2);g.fill();g.restore()}
 g.save();g.globalCompositeOperation='screen';for(const p of ff){const X=p[0]*W+Math.sin(t*.6+p[3]*9)*50,Y=1100+p[1]*800+Math.sin(t*.45+p[2]*7)*40,b=Math.max(0,Math.sin(t*1.7+p[3]*30));glow(X,Y,14+p[2]*12,'#e8ff9a',b*.9*dusk)}g.restore();
 g.restore();motes(t,mo,'#fff0c0',.5*(1-dusk));g.drawImage(VIG,0,0);
 for(const[a,b,s,r]of AYS){const k=win(t,a,b,.5);if(k>0)A(k,()=>{const n=s.includes('\n'),y0=n?830:880,hh=n?380:230;rr(90,y0,900,hh,40,'#0d1a2ecc');g.strokeStyle='#e8c47a';g.lineWidth=3;g.beginPath();g.roundRect(104,y0+14,872,hh-28,30);g.stroke();
  tx(s,540,n?975:965,n?50:62,{f:AR,c:'#fff0c4',dir:'rtl',lh:1.75});refTag(r,n?1135:1055,1,'#ffdf94','#13233a',n?440:520)})}
 caps(t,CAPS,'#101a2c',84,78)}
const VIG=vign('#0e1426');
