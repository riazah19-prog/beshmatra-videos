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
// TT 2026-12-24: dua in distress (Sahih al-Bukhari 6346). Silent. Misty pine forest at night with fireflies -> fog lifts, morning light beams fall on a path.
const DUR=63,GY=1560;
const CAPS=[[0,'মন যখন খুব *ভারী*,\nকী বলবেন?'],[4.6,'কখনো বুক চেপে আসে\n*কষ্টে।*'],[8.7,'কাউকে বলার\n*ভাষাও* থাকে না।'],[12.6,''],[38.6,'দোয়াটা *মুখস্থ* করে নিন।'],[42.8,'কষ্টের মুহূর্তে\n*আল্লাহকে* ডাকুন।'],[47,'কুয়াশা যত ঘনই হোক,\n*আলো* পথ খুঁজে নেয়।'],[51.4,'দোয়াটা আগে জানতেন?\nকমেন্টে *লিখুন।*'],[56,'ভিডিওটি *সেভ* করে রাখুন,\nকাজে লাগবে।']];
const q=R(6346);
const FG=fbmTex(1024,512,6,.3,.85,17,4,2),FG2=fbmTex(1024,384,6,.35,.9,29,5,2);
const mo=[...Array(40)].map(()=>[q(),q(),q(),q()]),ff=[...Array(60)].map(()=>[q(),q(),q(),q()]);
// one forest layer (white silhouette): conifers + trunks, gap in the middle for the path
function layer(seed,n,hmin,hmax,gy,gap,wt,gr){return mk(1200,H,(x)=>{const r=R(seed);x.fillStyle='#fff';if(gr)x.fillRect(0,gy-6,1200,H-gy+6);
 for(let i=0;i<n;i++){let cx=r()*1200;if(Math.abs(cx-600)<gap)cx+=(cx<600?-1:1)*gap*1.1;const h=hmin+r()*(hmax-hmin),by=gy+r()*20,tw=wt*(.7+r()*.6);x.fillRect(cx-tw/2,by-h,tw,h);
  const k0=.25+r()*.15;for(let k=0;k<14;k++){const u=k/14,y=by-h*(k0+u*(1-k0)),w=(1-u)*h*.17+6;x.beginPath();x.moveTo(cx-w,y+h*.03);x.quadraticCurveTo(cx-w*.3,y-h*.02,cx,y-h*.075);x.quadraticCurveTo(cx+w*.3,y-h*.02,cx+w,y+h*.03);x.closePath();x.fill()}}})}
const LY=[layer(3,26,700,1000,1200,120,8,1),layer(5,16,900,1300,1300,170,14,1),layer(9,11,1200,1700,1420,230,22),layer(13,6,1700,2200,1600,330,40)];
const NT=['#2c5a63','#1f4750','#14343d','#0b2229'],DT=['#d6c8a0','#a3a37c','#687851','#38492f'];
const LN=LY.map((l,i)=>tint(l,NT[i])),LD=LY.map((l,i)=>tint(l,DT[i]));
const PATH=mk(W,H,x=>{x.beginPath();x.moveTo(470,1230);x.quadraticCurveTo(540,1225,600,1230);x.quadraticCurveTo(760,1600,900,H);x.lineTo(160,H);x.quadraticCurveTo(380,1600,470,1230);x.fillStyle='#fff';x.fill()});
const PN_=tint(PATH,'#3d6a6e'),PD=tint(PATH,'#e6cf9a');
const FN=tint(FG,'#9fc8d0'),FD=tint(FG,'#fff1d6'),FN2=tint(FG2,'#bfe0e6'),FD2=tint(FG2,'#fff6e6');
function draw(t){const d=IO(t,30,20),fog=1-.65*IO(t,32,20),u=t/DUR,z=L(1.02,1.2,u),cy=L(960,1010,u);
 g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-540,-cy);
 const l=g.createLinearGradient(0,0,0,1300);l.addColorStop(0,mix('#0c2a36','#7fb0d0',d));l.addColorStop(.7,mix('#1d4d58','#ffe0a8',d));l.addColorStop(1,mix('#3a7680','#fff2cc',d));g.fillStyle=l;g.fillRect(-100,-100,W+200,H+200);
 // moon glow at night, sun glow at dawn, behind trees at the end of the path
 rgx(g,560,1080,520,'#cfefff',.45*(1-d));rgx(g,560,1150,900,'#fff0c0',.9*d);
 for(let i=0;i<4;i++){const px=-60+(i-1.5)*u*28*(i+1)*.3;g.globalAlpha=1;g.drawImage(LN[i],px,0);if(d>0){g.globalAlpha=d;g.drawImage(LD[i],px,0)}g.globalAlpha=1;
  if(i==1){g.drawImage(PN_,0,0);if(d>0){g.globalAlpha=d;g.drawImage(PD,0,0);g.globalAlpha=1}}
  clouds(g,i%2?FN2:FN,t*(10+i*7)+i*300,980+i*90,1500,420,(.55-.08*i)*fog*(1-d));clouds(g,i%2?FD2:FD,t*(10+i*7)+i*300,980+i*90,1500,420,(.45-.08*i)*fog*d)}
 // light beams through the trees
 if(d>.02){g.save();g.globalCompositeOperation='screen';for(let i=0;i<9;i++){const a=.95+i*.075+Math.sin(t*.2+i)*.012,w=.012+.008*Math.sin(i*2.1+t*.3);const k=g.createLinearGradient(820,-100,820-Math.cos(a)*1800,-100+Math.sin(a)*1800);k.addColorStop(0,'#fff2c855');k.addColorStop(1,'#fff2c800');g.fillStyle=k;g.globalAlpha=d*(.6+.4*Math.sin(t*.7+i*1.3));g.beginPath();g.moveTo(820,-100);g.lineTo(820-Math.cos(a-w)*2200,-100+Math.sin(a-w)*2200);g.lineTo(820-Math.cos(a+w)*2200,-100+Math.sin(a+w)*2200);g.fill()}g.restore()}
 // fireflies at night
 g.save();g.globalCompositeOperation='screen';for(const p of ff){const X=p[0]*W+Math.sin(t*.6+p[3]*9)*60,Y=1050+p[1]*700+Math.sin(t*.45+p[2]*7)*40,b=Math.max(0,Math.sin(t*1.7+p[3]*30));glow(X,Y,14+p[2]*12,'#d8ff9a',b*.8*(1-d));A(b*(1-d),()=>circ(X,Y,2.2,'#f4ffd0'))}g.restore();
 g.restore();
 // low fog over the ground in front
 clouds(g,FN,t*22,1380,1700,560,.5*fog*(1-d));clouds(g,FD,t*22,1380,1700,560,.35*fog*d);
 motes(t,mo,'#fff0c0',d);g.drawImage(VIG,0,0);card(t);caps(t,CAPS,'#06171c')}
const VIG=vign('#04141a');
const PN=panel(920,1230,'#0f2e34dd','#1c3a2edd','#c4934a');
const DU=['لاَ إِلَهَ إِلاَّ اللَّهُ الْعَظِيمُ الْحَلِيمُ،','لاَ إِلَهَ إِلاَّ اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ،','لاَ إِلَهَ إِلاَّ اللَّهُ رَبُّ السَّمَوَاتِ،','وَرَبُّ الأَرْضِ، وَرَبُّ الْعَرْشِ الْكَرِيمِ'];
function card(t){const a=E(t,13.2,1.2),o=1-E(t,37.6,.8);A(Math.min(a,o),()=>{g.fillStyle='#03101466';g.fillRect(0,0,W,H);const z=L(.96,1,a);g.save();g.translate(540,950);g.scale(z,z);g.translate(-540,-950);g.drawImage(PN,40,300);
 A(E(t,14,.8),()=>tx('রাসূলুল্লাহ (সা.) বিপদের সময় বলতেন',540,430,42,{c:GD}));
 DU.forEach((s,i)=>{const b=E(t,15+i*.9,1.2);tx(s,540,L(522,512,b)+i*86,50,{f:AR,c:'#fff0c4',dir:'rtl',a:b})});
 divider(830,250*E(t,18.6,1.2),E(t,18.6,.8));
 A(E(t,19.6,1),()=>g.drawImage(capC('আল্লাহ ছাড়া কোনো ইলাহ নেই,\nতিনি *মহান, সহনশীল।*',42,'#ffffff','#03101a'),0,925-280));
 A(E(t,22.6,1),()=>g.drawImage(capC('আল্লাহ ছাড়া কোনো ইলাহ নেই,\nতিনি *মহান আরশের রব।*',42,'#ffffff','#03101a'),0,1072-280));
 A(E(t,25.6,1),()=>g.drawImage(capC('আল্লাহ ছাড়া কোনো ইলাহ নেই,\nতিনি আসমানসমূহের রব, যমিনের রব,\n*সম্মানিত আরশের রব।*',42,'#ffffff','#03101a'),0,1255-280));
 refTag('সহিহ বুখারি ৬৩৪৬',1430,E(t,28.6,.8),'#ffdf94','#0f2e34',520);g.restore()})}
