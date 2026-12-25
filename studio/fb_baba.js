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
// FB 2026-12-25: parents in old age (Quran 17:23 part, 17:24). Voice + nature sound.
// Winter dawn over Bangladeshi mustard fields: blue mist -> sunrise -> golden morning. An old bird spreads its wing over the nest (the "wing of humility").
const DUR=45.2;
const CAPS=[[0,'যে হাত ধরে আপনি\nপ্রথম *হাঁটতে* শিখেছিলেন,'],[2.86,'আজ সেই হাত\n*কাঁপে।*'],[4.52,'যে মুখ আপনাকে\nপ্রথম *কথা* শিখিয়েছিল,'],[7.21,'আজ সেই মুখ একই কথা\n*বারবার* বলে।'],[9.66,'*বিরক্ত* হবেন না।'],[11.01,'সূরা আল-ইসরায়\nআল্লাহ বলেন,'],[12.92,'তাদের একজন বা দুজনই\nযদি *বার্ধক্যে* পৌঁছে,'],[16.52,'তবে তাদের *“উহ্”*\nপর্যন্ত বলো না।'],[18.78,'তাদের *ধমক* দিও না।'],[20.31,'তাদের সাথে *সম্মানের*\nসাথে কথা বলো।'],[23.02,'মমতায় তাদের জন্য\n*বিনয়ের ডানা* নামিয়ে দাও।'],[26.24,'আর বলো,'],[26.99,'*হে আমার রব,*'],[27.95,'তাদের প্রতি\n*দয়া* করো,'],[29.43,'যেমন তারা আমাকে\n*ছোটবেলায়* লালন-পালন করেছেন।'],[32.73,'আজ একবার\n*ফোন* করুন।'],[34.17,'একবার *পাশে* বসুন।'],[35.79,'যাদের মা-বাবা\nচলে গেছেন,'],[37.78,'তাদের জন্য আজই\n*দোয়া* করুন।'],[39.83,'আপনার মা-বাবার জন্য\nএকটা দোয়া *কমেন্টে* লিখুন।']];
const AYS=[[16.3,22.9,'فَلَا تَقُل لَّهُمَآ أُفّٖ وَلَا تَنۡهَرۡهُمَا\nوَقُل لَّهُمَا قَوۡلٗا كَرِيمٗا','সূরা আল-ইসরা ১৭:২৩ (অংশ)'],[23.0,32.5,'وَٱخۡفِضۡ لَهُمَا جَنَاحَ ٱلذُّلِّ مِنَ ٱلرَّحۡمَةِ\nوَقُل رَّبِّ ٱرۡحَمۡهُمَا كَمَا رَبَّيَانِي صَغِيرٗا','সূরা আল-ইসরা ১৭:২৪']];
const q=R(1724);
const C1=fbmTex(1024,320,6,.52,.88,61,4,3),C2=fbmTex(1024,256,5,.5,.9,73,5,2);
const CB=tint(C1,'#c9d4f0'),CG=tint(C1,'#ffd9a8'),CM=tint(C2,'#ffffff');
const mo=[...Array(46)].map(()=>[q(),q(),q(),q()]),fl=[...Array(2600)].map(()=>[q(),q(),q(),q()]),bd=[...Array(6)].map(()=>[q(),q(),q()]),st=[...Array(140)].map(()=>[q()*W,q()*700,q()*1.8+.5,q()*9]),dew=[...Array(60)].map(()=>[q(),q(),q()]);
// keyframes: sky top, sky mid, horizon, field light, field shade, sun colour, mist
const KF=[[0,'#2c3f86','#7d86c2','#e9b9c4','#b9a93e','#4f6a3a','#ffd0b0','#d6dcf2'],[12,'#4a64a8','#c89cb6','#ffc79a','#e0c33c','#6a7a36','#ffc890','#f0dce0'],[24,'#6f9ad4','#f4c39c','#ffe0a0','#f4d43a','#7d8f34','#ffe2a0','#fff0d8'],[34,'#79b0e2','#bfdcef','#fff0c4','#ffe04a','#86a03a','#fff4cc','#fff8ea'],[46,'#79b0e2','#bfdcef','#fff0c4','#ffe04a','#86a03a','#fff4cc','#fff8ea']];
function kf(t){let i=0;while(i<KF.length-2&&t>=KF[i+1][0])i++;const a=KF[i],b=KF[i+1],k=IO(t,a[0],b[0]-a[0]);return a.slice(1).map((v,j)=>mix(v,b[j+1],k))}
const HZ=1010,TL=ridge(19,70,HZ,.004),TL2=ridge(27,40,HZ+10,.007);
const band=(f)=>mk(1240,H,(x,w,h)=>{x.beginPath();x.moveTo(0,h);for(let k=0;k<=w;k+=3)x.lineTo(k,f(k));x.lineTo(w,h);x.fillStyle='#fff';x.fill()});
const TB=band(TL),TB2=band(TL2);
// palm silhouettes on the tree line
const PALMS=[...Array(9)].map((_,i)=>[60+i*125+q()*60,90+q()*80,q()]);
function palmS(x,y,h,c,t,k){line([[x,y],[x+Math.sin(k*5)*14,y-h]],c,7);for(let j=0;j<7;j++){const a=-P/2+(j-3)*.42+Math.sin(t*.7+k*9)*.04,X=x+Math.sin(k*5)*14,Y=y-h;g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X+Math.cos(a)*40,Y+Math.sin(a)*40-14,X+Math.cos(a)*70,Y+Math.sin(a)*70+18);g.strokeStyle=c;g.lineWidth=6;g.stroke()}}
// old tree with the nest (right)
const tr=R(91),LV=[...Array(70)].map(()=>{const a=tr()*T2,r=Math.sqrt(tr());return[Math.cos(a)*r*230,Math.sin(a)*r*120,22+tr()*34,tr()]});
function bigTree(t,c,lit,sh){g.save();g.translate(900,640);g.fillStyle=mix('#4a3324',sh,.35);g.beginPath();g.moveTo(-30,700);g.quadraticCurveTo(-10,350,-40,120);g.lineTo(10,110);g.quadraticCurveTo(30,350,40,700);g.fill();
 line([[-30,180],[-330,40]],mix('#4a3324',sh,.35),22);line([[-200,100],[-260,-40]],mix('#4a3324',sh,.35),12);line([[0,130],[60,-60]],mix('#4a3324',sh,.35),16);
 for(const[cx,cy,r,k]of LV){const col=mix(mix(c,sh,.5),mix(c,lit,.35),cl(.5-cy/240+k*.3));circ(cx-80+Math.sin(t*.9+k*7)*3,cy-110,r,col)}g.restore()}
// birds on the nest: old bird + chick. w = wing cover 0..1
function nest(t,w,sh){g.save();g.translate(640,690);
 // nest bowl
 for(let i=0;i<14;i++){const a=i/13*P;line([[Math.cos(a)*-90,8+Math.sin(a)*24],[Math.cos(a+.6)*-90,12+Math.sin(a+.6)*26]],mix('#8a6238',sh,.3),7)}
 g.beginPath();g.ellipse(0,14,92,30,0,0,P);g.fillStyle=mix('#7a5530',sh,.35);g.fill();
 // chick
 const cb=Math.sin(t*2.2)*3;g.fillStyle=mix('#f3d27a',sh,.2);g.beginPath();g.ellipse(34,-14+cb,30,26,0,0,T2);g.fill();g.beginPath();g.ellipse(46,-42+cb,20,18,0,0,T2);g.fill();circ(52,-46+cb,3.6,'#2a1a10');g.fillStyle='#e88a2a';g.beginPath();g.moveTo(64,-42+cb);g.lineTo(78,-38+cb);g.lineTo(63,-34+cb);g.fill();
 // old bird body
 const body=mix('#8c9aa8',sh,.25),dark=mix('#5a6a7a',sh,.3);g.fillStyle=body;g.beginPath();g.ellipse(-30,-26,58,40,-.15,0,T2);g.fill();g.beginPath();g.ellipse(-76,-64,26,24,0,0,T2);g.fill();
 g.fillStyle=mix('#ffffff',sh,.2);g.beginPath();g.ellipse(-40,-8,34,18,-.1,0,P);g.fill();circ(-84,-70,4.2,'#1e140c');circ(-83,-71,1.3,'#fff');
 g.fillStyle='#d9a03a';g.beginPath();g.moveTo(-100,-62);g.lineTo(-120,-56);g.lineTo(-99,-52);g.fill();
 g.fillStyle=dark;g.beginPath();g.moveTo(26,-40);g.lineTo(80,-60);g.lineTo(70,-30);g.fill();
 // wing: from folded on the back to spread low over the chick
 g.save();g.translate(-36,-46);g.rotate(L(-.2,.62,w));g.fillStyle=dark;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(L(40,70,w),L(-30,-36,w),L(70,128,w),L(-6,8,w));g.quadraticCurveTo(L(40,70,w),L(18,30,w),0,22);g.fill();
 for(let i=0;i<5;i++){const k=i/4;line([[L(20,40,w)+k*L(40,70,w),8+k*4],[L(36,60,w)+k*L(44,80,w),L(4,20,w)+k*L(8,10,w)]],mix('#3e4c5a',sh,.3),3)}g.restore();g.restore()}
function draw(t){const[top,mid,hor,fl1,fsh,sc,mi]=kf(t),u=t/DUR,z=L(1.0,1.09,u),day=IO(t,10,22);
 g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-W/2,-L(960,930,u));
 const l=g.createLinearGradient(0,0,0,HZ);l.addColorStop(0,top);l.addColorStop(.62,mid);l.addColorStop(1,hor);g.fillStyle=l;g.fillRect(-90,-90,W+180,H+180);
 A(1-IO(t,4,10),()=>{for(const p of st)circ(p[0],p[1],p[2]*(.6+.4*Math.sin(t*1.6+p[3])),'#ffffff')});
 const sy=L(1080,700,IO(t,6,30));rgx(g,330,sy,900,sc,.55+.3*day);circ(330,sy,64,mix('#fff2e0','#fffbe8',day));glow(330,sy,180,'#fff6d8',.9);
 clouds(g,CB,t*10,90,1700,500,.6*(1-day));clouds(g,CG,t*10,90,1700,500,.65*day);clouds(g,CM,t*16+300,380,1500,320,.25+.2*day);
 for(const b of bd){const uu=(t*.035*(1+b[2]*.5)+b[0])%1.3-.15,X=L(-60,W+60,uu),Y=300+b[1]*280+Math.sin(t*.6+b[2]*9)*14,w=9+b[2]*7,f=Math.sin(t*7+b[0]*20)*w*.6;A(.5+.5*day,()=>line([[X-w,Y-f],[X,Y],[X+w,Y-f]],'#3a3550',3))}
 // tree lines
 const tc=mix(mix(fsh,top,.45),hor,.25),tc2=mix(fsh,'#2c3a30',.3);g.drawImage(tint(TB,tc),-80-u*10,0);for(const p of PALMS)palmS(p[0]-u*10,TL(p[0]+80)+4,p[1],tc,t,p[2]);g.drawImage(tint(TB2,tc2),-80-u*18,0);
 // mist over the tree line
 const mf=g.createLinearGradient(0,HZ-120,0,HZ+120);mf.addColorStop(0,mi+'00');mf.addColorStop(.5,mi+'cc');mf.addColorStop(1,mi+'00');A(1-.45*day,()=>{g.fillStyle=mf;g.fillRect(-90,HZ-120,W+180,240)});
 // mustard field: perspective rows of yellow
 const fy0=HZ+20;const fg=g.createLinearGradient(0,fy0,0,H+90);fg.addColorStop(0,mix(fl1,mi,.4));fg.addColorStop(.3,fl1);fg.addColorStop(1,mix(fl1,fsh,.35));g.fillStyle=fg;g.fillRect(-90,fy0,W+180,H-fy0+90);
 for(let r=0;r<22;r++){const k=Math.pow(r/21,1.8),y=fy0+12+k*(H+40-fy0);A(.35,()=>line([[-90,y],[W+90,y]],mix(fsh,fl1,.55),1+k*4))}
 // a raised earth path through the field (aal)
 g.beginPath();g.moveTo(560,fy0+6);g.lineTo(600,fy0+6);g.lineTo(1000,H+90);g.lineTo(700,H+90);g.closePath();g.fillStyle=mix('#a7804e',fsh,.25);g.fill();
 for(const p of fl){const yy=fy0+Math.pow(p[1],1.7)*(H+60-fy0),X=p[0]*(W+180)-90,s=1.6+Math.pow(p[1],1.7)*12,sw=Math.sin(t*1.3+p[3]*9)*p[1]*5;if(X>600+(yy-fy0)*.42&&X<640+(yy-fy0)*.66)continue;circ(X+sw,yy,s,mix(['#ffe23a','#ffd21f','#fff07a','#e9b81a'][(p[2]*4)|0],fsh,.12+(1-day)*.25))}
 // low ground mist drifting
 A(.5*(1-.6*day),()=>clouds(g,CM,t*22,fy0-30,1400,260,.7));
 bigTree(t,mix('#3f6e3a','#5d8f42',day),sc,mix('#2d3d4a',fsh,day));
 nest(t,IO(t,23.4,2.4)*(1-IO(t,44,1)),mix('#3a4660',fsh,day));
 // dew sparkles in the sun
 g.save();g.globalCompositeOperation='screen';for(const p of dew){const b=Math.max(0,Math.sin(t*2+p[2]*30));glow(p[0]*W,fy0+120+p[1]*700,10+p[2]*8,'#fffbe0',b*.8*day)}g.restore();
 g.restore();motes(t,mo,'#fff4d0',.35+.4*day);g.drawImage(VIG,0,0);
 for(const[a,b,s,r]of AYS){const k=win(t,a,b,.5);if(k>0)A(k,()=>{const y0=800,hh=380;rr(70,y0,940,hh,40,'#132036cc');g.strokeStyle='#e8c47a';g.lineWidth=3;g.beginPath();g.roundRect(84,y0+14,912,hh-28,30);g.stroke();
  tx(s,540,960,s.length>70?46:54,{f:AR,c:'#fff0c4',dir:'rtl',lh:1.8});refTag(r,1125,1,'#ffdf94','#13233a',r.length>20?520:420)})}
 caps(t,CAPS,'#1a1430',84,78,1420)}
const VIG=vign('#1a1426');
