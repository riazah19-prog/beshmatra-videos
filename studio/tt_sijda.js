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
// TT 2026-12-24: sujood (Sahih Muslim 482). Silent. Desert dunes under the stars -> Fajr light. A prayer rug and a lantern on a dune crest.
const DUR=63,HZ=1150;
const CAPS=[[0,'আল্লাহর *সবচেয়ে কাছে*\nকখন থাকেন?'],[4.6,'দিনের ভিড়ে মন\nক্লান্ত হয়ে যায়।'],[8.7,'কথা বলার মানুষও\nকখনো *কমে* যায়।'],[12.6,''],[33.6,'তাই কপাল যখন\n*মাটি ছোঁয়,*'],[37.8,'মনের সব কথা\n*আল্লাহকে* বলুন।'],[42,'চোখের পানি, ভয়, আশা\n*সব* তাঁকে বলুন।'],[46.4,'আজ সিজদায় আপনি\n*কী চাইবেন?*'],[50.8,'কমেন্টে লিখুন,\nআমরা বলি *আমীন।*'],[55.4,'ভিডিওটি *শেয়ার* করুন,\nকেউ হয়তো উপকৃত হবে।']];
const q=R(4821);
const MW=tint(fbmTex(512,512,6,.42,.9,61,3,3),'#c7b8ff'),CN=tint(fbmTex(1024,320,5,.55,.9,13,4,2),'#8f86d8'),CD=tint(fbmTex(1024,320,5,.55,.9,13,4,2),'#ffc9a8'),RIP=fbmTex(512,256,5,.3,.8,7,16,4,0);
const st=[...Array(520)].map(()=>[q()*W,q()*HZ,Math.pow(q(),3)*2.6+.5,q()*9,q()]),mo=[...Array(40)].map(()=>[q(),q(),q(),q()]);
// dunes: sums of soft gaussians with sharp-ish crests
const dune=(base,bumps)=>x=>{let y=base;for(const[c,a,w]of bumps){const d=(x-c)/w;y-=a*Math.exp(-d*d)}return y+6*Math.sin(x/53)+4*Math.sin(x/21)};
const DF=[dune(1215,[[60,120,260],[420,80,220],[800,140,300],[1180,100,240]]),dune(1385,[[620,170,360],[1150,90,260],[-60,110,280]]),dune(1650,[[150,230,380],[1000,260,400]]),dune(1980,[[700,290,480],[-80,210,320]])];
const NC=[['#3a3880','#28265e','#9f98ff'],['#3d3a86','#1f1d52','#b6b0ff'],['#34317a','#191744','#a9a2ff'],['#2c2a6c','#120f36','#9a92f2']];
const DC=[['#c98a8c','#9a6a7e','#ffd2b4'],['#f0b27e','#a86550','#ffe2b2'],['#e09a66','#8a4c40','#ffd6a0'],['#c97c52','#6a3430','#ffc890']];
const mkD=(f,c,i)=>mk(1240,H,(x,w,h)=>{const pth=(dx,dy)=>{x.beginPath();x.moveTo(0,h);for(let k=0;k<=w;k+=3)x.lineTo(k,f(k-80-dx)+dy);x.lineTo(w,h);x.closePath()};const top=Math.min(...[...Array(70)].map((_,k)=>f(k*18-80)));
 pth(0,0);const l=x.createLinearGradient(0,top,0,top+420);l.addColorStop(0,c[0]);l.addColorStop(1,mix(c[0],c[1],.5));x.fillStyle=l;x.fill();
 x.save();pth(0,0);x.clip();pth(70+i*20,26+i*8);const s2=x.createLinearGradient(0,top,0,h);s2.addColorStop(0,c[1]);s2.addColorStop(1,mix(c[1],'#000000',.25));x.fillStyle=s2;x.globalAlpha=.85;x.filter='blur(10px)';x.fill();x.filter='none';
 x.restore();
 x.save();x.beginPath();for(let k=0;k<=w;k+=3)k?x.lineTo(k,f(k-80)):x.moveTo(k,f(k-80));x.strokeStyle=c[2];x.globalAlpha=.5;x.lineWidth=2.5+i;x.shadowColor=c[2];x.shadowBlur=14;x.stroke();x.restore()});
const DN=DF.map((f,i)=>mkD(f,NC[i],i)),DD=DF.map((f,i)=>mkD(f,DC[i],i));
const RUGY=DF[1](540)+4;
function rug(x,d){x.save();x.translate(540,RUGY);const c1=mix('#7a1a36','#b02e48',d),gd=mix('#c9a45a','#f5d58a',d);x.fillStyle=c1;x.beginPath();x.moveTo(-46,-26);x.lineTo(46,-26);x.lineTo(72,14);x.lineTo(-72,14);x.closePath();x.fill();x.strokeStyle=gd;x.lineWidth=3;x.beginPath();x.moveTo(-40,-21);x.lineTo(40,-21);x.lineTo(62,9);x.lineTo(-62,9);x.closePath();x.stroke();
 x.beginPath();x.moveTo(-18,6);x.lineTo(-14,-10);x.quadraticCurveTo(0,-22,14,-10);x.lineTo(18,6);x.stroke();x.fillStyle='#00000033';x.beginPath();x.moveTo(-72,14);x.lineTo(72,14);x.lineTo(68,20);x.lineTo(-68,20);x.fill();x.restore()}
function lamp(x,X,Y,t,s){const fl=.9+.06*Math.sin(t*9)+.04*Math.sin(t*23);rgx(x,X,Y-30*s,340*s,'#ffb653',.55*fl);rgx(x,X,Y-30*s,90*s,'#fff0c0',.85*fl);x.save();x.translate(X,Y);x.scale(s,s);const gl=x.createLinearGradient(-30,0,30,0);gl.addColorStop(0,'#7a5524');gl.addColorStop(.5,'#f0cd83');gl.addColorStop(1,'#80592a');
 x.fillStyle='#ffe3a0dd';x.beginPath();x.moveTo(-22,-70);x.lineTo(22,-70);x.lineTo(30,-36);x.lineTo(20,0);x.lineTo(-20,0);x.lineTo(-30,-36);x.closePath();x.fill();x.strokeStyle=gl;x.lineWidth=4;x.stroke();x.beginPath();x.moveTo(0,-70);x.lineTo(0,0);x.moveTo(-30,-36);x.lineTo(30,-36);x.stroke();
 x.fillStyle=gl;x.beginPath();x.moveTo(-26,-68);x.quadraticCurveTo(0,-104,26,-68);x.fill();x.beginPath();x.arc(0,-108,7,0,T2);x.fill();x.fillRect(-24,-2,48,8);x.restore()}
const S=mk(W,H,()=>{}),sg=S.getContext('2d');
function world(t,d,z,cx,cy,par){const x=sg;x.globalAlpha=1;
 const top=mix('#0e0c34','#2a3a7e',d),mid=mix('#26236a','#8c6aa8',d),bot=mix('#56489a','#ffb486',d);const l=x.createLinearGradient(0,0,0,HZ+60);l.addColorStop(0,top);l.addColorStop(.62,mid);l.addColorStop(1,bot);x.fillStyle=l;x.fillRect(0,0,W,H);
 const sa=1-d*.92;if(sa>.01){x.save();x.globalAlpha=.42*sa;x.translate(520,430);x.rotate(.62);x.drawImage(MW,-1150,-230,2300,460);x.restore();x.fillStyle='#fff';for(const p of st){x.globalAlpha=sa*(.45+.55*Math.sin(t*1.5+p[3]))*(.4+.6*p[4]);x.beginPath();x.arc(p[0],p[1],p[2],0,T2);x.fill()}x.globalAlpha=1}
 // shooting stars
 for(const s0 of[6.2,44.5]){const u=(t-s0)/.9;if(u>0&&u<1){const X=L(880,380,u),Y=L(160,420,u);x.save();x.globalAlpha=Math.sin(u*P)*sa;const k=x.createLinearGradient(X,Y,X+170,Y-82);k.addColorStop(0,'#ffffff');k.addColorStop(1,'#ffffff00');x.strokeStyle=k;x.lineWidth=3;x.beginPath();x.moveTo(X,Y);x.lineTo(X+170,Y-82);x.stroke();x.restore()}}
 // thin crescent low in the west, setting
 const my=L(560,700,cl(t/63)),ma=1-d*.7;rgx(x,250,my,300,'#d8d0ff',.35*ma);x.save();x.globalAlpha=ma;x.translate(250,my);x.rotate(-.35);x.beginPath();x.arc(0,0,44,P*.5,P*1.5);x.bezierCurveTo(-30,-30,-30,30,0,44);x.fillStyle='#fff6dc';x.shadowColor='#fff3cf';x.shadowBlur=24;x.fill();x.restore();
 // dawn glow in the east
 rgx(x,830,HZ+40,900,'#ffcf9a',.75*d);rgx(x,830,HZ+40,380,'#fff2cc',.6*d);
 clouds(x,CN,t*8,640,1500,300,.22*(1-d));clouds(x,CD,t*10+300,620,1600,340,.7*d);
 for(let i=0;i<4;i++){const o=-par*(.12+.22*i);x.globalAlpha=1;x.drawImage(DN[i],o,0);if(d>0){x.globalAlpha=d;x.drawImage(DD[i],o,0)}x.globalAlpha=1;if(i==1){x.save();x.translate(o+80,0);rug(x,d);lamp(x,640,RUGY+2,t,.75);x.restore()}
  if(i<3){const y0=DF[i](540)-60,f=x.createLinearGradient(0,y0,0,y0+260);const fc=mix('#7a72c8','#ffd8b8',d);f.addColorStop(0,fc+'00');f.addColorStop(.5,fc+'40');f.addColorStop(1,fc+'00');x.fillStyle=f;x.fillRect(0,y0,W,260)}}
 g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-cx,-cy);g.drawImage(S,0,0);g.restore()}
const VIG=vign('#0a0a30');
const PN=panel(900,960,'#1d1b5ccc','#2d1f5ecc','#c4934a');
const AY='أَقْرَبُ مَا يَكُونُ الْعَبْدُ مِنْ رَبِّهِ\nوَهُوَ سَاجِدٌ فَأَكْثِرُوا الدُّعَاءَ';
function card(t){const a=E(t,13.2,1.2),o=1-E(t,32.6,.8);A(Math.min(a,o),()=>{g.fillStyle='#0b0a2a77';g.fillRect(0,0,W,H);const z=L(.96,1,a);g.save();g.translate(540,950);g.scale(z,z);g.translate(-540,-950);g.drawImage(PN,50,430);
 A(E(t,14,.8),()=>tx('রাসূলুল্লাহ (সা.) বলেছেন',540,575,44,{c:GD}));
 const b=E(t,15.2,1.4);glow(540,745,420,'#ffd98a',.22*b);tx(AY,540,L(760,745,b),60,{f:AR,c:'#fff0c4',dir:'rtl',lh:1.85,a:b});
 divider(900,240*E(t,17,1.2),E(t,17,.8));
 A(E(t,18.4,1),()=>g.drawImage(capC('বান্দা তার রবের *সবচেয়ে*\n*কাছে* থাকে, যখন সে\nসিজদায় থাকে। তাই\nবেশি বেশি দোয়া করো।',54,'#ffffff','#0b0a2a'),0,1085-280));
 refTag('সহিহ মুসলিম ৪৮২',1300,E(t,21.5,.8));g.restore()})}
function draw(t){const d=IO(t,26,24),u=t/DUR;
 world(t,d,L(1.03,1.16,u),L(540,560,u),L(980,1060,u),u*40);
 motes(t,mo,'#ffe2a0',.6+d*.4);g.drawImage(VIG,0,0);card(t);caps(t,CAPS,'#0b0a2a')}
