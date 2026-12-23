// FB 2026-12-23: salah. Village river with a house at the ghat; the sky passes through the five prayer times.
const W=1080,H=1920,DUR=52.3,FONT="'Hind Siliguri'",AR="Amiri",HZ=1150,INK='#0b2233';
const CAPS=[[-1,'দিনে পাঁচবার নামাজ,\nকখনো কি ভারী\nমনে হয়?'],[3.95,'তাহলে, একটা সুন্দর\nউদাহরণ শুনুন।'],[6.75,'সূরা আল-আনকাবুতে\nআল্লাহ বলেন,'],[8.85,'নিশ্চয়ই নামাজ,\nঅশ্লীল ও মন্দ কাজ\nথেকে বিরত রাখে।'],[13.3,'আর আল্লাহর রাসূল (সা.)\nএকদিন সাহাবিদের\nজিজ্ঞেস করলেন,'],[17.05,'তোমাদের কারো\nদরজার সামনে যদি\nএকটা নদী থাকে,'],[20.25,'আর সে প্রতিদিন\nপাঁচবার তাতে\nগোসল করে,'],[23.0,'তার গায়ে কি\nকোনো ময়লা থাকবে?'],[25.3,'তাঁরা বললেন,\nকোনো ময়লাই\nথাকবে না।'],[28.2,'তিনি বললেন,\nপাঁচ ওয়াক্ত নামাজের\nউদাহরণ এমনই।'],[31.6,'এর মাধ্যমে আল্লাহ\nগুনাহ মুছে দেন।'],[34.15,'সহিহ বুখারি\n৫২৮'],[36.65,'তাই প্রতিটি আজান,\nযেন একটা ডাক।'],[39.4,'ক্লান্ত মনটা,\nধুয়ে নেওয়ার ডাক।'],[42.0,'আজ পরের নামাজটা,\nসময়মতো পড়ার\nচেষ্টা করি।'],[45.7,'আপনার সবচেয়ে প্রিয়\nওয়াক্ত কোনটি?'],[47.8,'কমেন্টে লিখুন।'],[48.85,'আর ভিডিওটি\nশেয়ার করুন।']];
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const q=R(529);
function fbmTex(w,h,oct,lo,hi,seed,sx=4,sy=4){return mk(w,h,(x)=>{const im=x.createImageData(w,h),r=R(seed),lay=[];for(let o=0;o<oct;o++){const nx=sx<<o,ny=sy<<o;lay.push([nx,ny,Float32Array.from({length:nx*ny},()=>r())])}
 const s=v=>v*v*(3-2*v);for(let j=0;j<h;j++)for(let i=0;i<w;i++){let v=0,a=.5,tot=0;for(const[nx,ny,d]of lay){const fx=i/w*nx,fy=j/h*ny,x0=fx|0,y0=fy|0,u=s(fx-x0),k=s(fy-y0),x1=(x0+1)%nx,y1=(y0+1)%ny;v+=a*L(L(d[y0*nx+x0],d[y0*nx+x1],u),L(d[y1*nx+x0],d[y1*nx+x1],u),k);tot+=a;a*=.55}
  const al=cl((v/tot-lo)/(hi-lo));const e=Math.sin(j/h*P);const p=(j*w+i)*4;im.data[p]=im.data[p+1]=im.data[p+2]=255;im.data[p+3]=255*al*al*(3-2*al)*e}x.putImageData(im,0,0)})}
const C1=fbmTex(1024,384,6,.5,.86,41,4,3),C2=fbmTex(1024,256,5,.55,.9,77,5,2);
// sky keyframes: t, top, mid, bottom(horizon), land tint, cloud tint, star alpha, light colour
const KF=[[0,'#1d2f63','#5a5f9a','#e9a7a0','#2a3550','#f3b9b0',.5,'#ffcf9a'],[7,'#3f6fb5','#9ab3dc','#ffd6a8','#3a4a52','#ffe4cc',0,'#ffe2b0'],[13,'#2f86d6','#7fc0ee','#d9f1ff','#3f6a3e','#ffffff',0,'#fffbe8'],[21,'#3a7fc9','#93c4e6','#f4e6bc','#4a6a38','#fff6e0',0,'#fff0c0'],[27,'#4f6fb4','#e8a87f','#ffcf7a','#4d4a32','#ffd9a8',0,'#ffcf80'],[33,'#3b3f86','#d9707a','#ffa65a','#3a2f3a','#ff9f8a',0,'#ffb46a'],[38,'#1c2560','#5a4a8a','#c77a8a','#252a45','#8a7ab0',.3,'#ffc890'],[43,'#0f2058','#24427f','#4a6fa6','#17253f','#5a6fa0',1,'#ffd48a'],[60,'#0f2058','#24427f','#4a6fa6','#17253f','#5a6fa0',1,'#ffd48a']];
function sky(t){let i=0;while(i<KF.length-2&&t>=KF[i+1][0])i++;const a=KF[i],b=KF[i+1],k=IO(t,a[0],b[0]-a[0]);const o=[];for(let j=1;j<8;j++)o.push(typeof a[j]=='number'?L(a[j],b[j],k):mix(a[j],b[j],k));return o}
const PR=[['ফজর',0,8.5],['যোহর',13.5,20.8],['আসর',21,30],['মাগরিব',30.2,39],['এশা',39.2,60]];
const st=[...Array(300)].map(()=>[q()*W,q()*HZ*.85,Math.pow(q(),3)*2.4+.6,q()*9]),ff=[...Array(40)].map(()=>[q(),q(),q()]),bd=[...Array(9)].map(()=>[q(),q(),q()]),rp=[...Array(26)].map(()=>[q()*W,HZ+80+q()*680,q()*3,q()]);
// far bank silhouettes (palms, bamboo, distant minaret), drawn once in white and tinted per frame
const bankF=x=>HZ-18-10*Math.sin(x/90)-6*Math.sin(x/37);
const BANK=mk(W,HZ,(x,w,h)=>{const r=R(9);x.fillStyle='#fff';x.beginPath();x.moveTo(0,h);for(let i=0;i<=w;i+=4)x.lineTo(i,bankF(i));x.lineTo(w,h);x.fill();
 // bamboo clumps and round trees
 for(let i=0;i<46;i++){const cx=r()*w,by=bankF(cx)+4,s=30+r()*60;x.beginPath();x.arc(cx,by-s*.6,s,0,T2);x.arc(cx+s*.7,by-s*.4,s*.75,0,T2);x.arc(cx-s*.7,by-s*.35,s*.7,0,T2);x.fill()}
 const palm=(px,ph,lean)=>{const by=bankF(px)+6;x.lineWidth=9;x.strokeStyle='#fff';x.lineCap='round';x.beginPath();x.moveTo(px,by);x.quadraticCurveTo(px+lean*.5,by-ph*.6,px+lean,by-ph);x.stroke();const tx_=px+lean,ty=by-ph;for(let k=0;k<9;k++){const a=-P/2+(k-4)*.42+.05,l=95+r()*30;x.lineWidth=7;x.beginPath();x.moveTo(tx_,ty);x.quadraticCurveTo(tx_+Math.cos(a)*l*.6,ty+Math.sin(a)*l*.6-25,tx_+Math.cos(a)*l,ty+Math.sin(a)*l+38);x.stroke()}};
 palm(470,330,40);palm(560,270,-30);palm(1010,360,-50);palm(60,300,30);
 // distant minaret + dome
 x.fillRect(812,HZ-260,22,240);x.fillRect(804,HZ-200,38,10);x.beginPath();x.moveTo(806,HZ-260);x.quadraticCurveTo(823,HZ-310,840,HZ-260);x.fill();x.beginPath();x.arc(890,HZ-120,52,P,0);x.fill();x.fillRect(838,HZ-122,104,100)});
const tint=(tex,c)=>mk(tex.width,tex.height,(x,w,h)=>{x.drawImage(tex,0,0);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,w,h)});
// the house at the ghat (own design), its own colours
function house(x,lt,dk,lamp){x.save();x.translate(250,HZ-12);
 const wall=x.createLinearGradient(0,-230,0,0);wall.addColorStop(0,mix('#c9935e',dk,.55*(1-lt)));wall.addColorStop(1,mix('#9a6a40',dk,.6*(1-lt)));x.fillStyle=wall;x.fillRect(-170,-210,340,210);
 // tin roof
 x.fillStyle=mix(mix('#8fa3ad','#d9e4e8',lt),dk,.4*(1-lt));x.beginPath();x.moveTo(-205,-200);x.lineTo(0,-330);x.lineTo(205,-200);x.closePath();x.fill();x.strokeStyle='#00000022';x.lineWidth=3;for(let i=-190;i<200;i+=22){x.beginPath();x.moveTo(i,-202);x.lineTo(i*.08,-326);x.stroke()}
 // door + windows, lit at night
 const dl=mix(mix('#5a3a22','#6b4528',lt),'#ffcf7a',lamp);x.fillStyle=dl;x.fillRect(-34,-150,68,150);x.fillStyle=mix(mix('#3a2a1e','#4a3a2a',lt),'#ffd98a',lamp);x.fillRect(-130,-140,56,56);x.fillRect(74,-140,56,56);
 x.strokeStyle=mix('#7a5232','#3a2a1e',1-lt);x.lineWidth=5;for(const c of[-102,102]){x.beginPath();x.moveTo(c,-140);x.lineTo(c,-84);x.stroke()}
 // ghat steps down to the water
 for(let i=0;i<4;i++){x.fillStyle=mix(mix('#b9a48a','#e0d2bc',lt),dk,.5*(1-lt)-i*.05);x.fillRect(-70-i*14,i*9,140+i*28,10)}
 x.restore();if(lamp>0){const k=x.createRadialGradient(250,HZ-90,0,250,HZ-90,300);k.addColorStop(0,'#ffcf7a88');k.addColorStop(1,'#ffcf7a00');x.globalAlpha=lamp;x.fillStyle=k;x.fillRect(-50,HZ-390,600,400);x.globalAlpha=1}}
const S=mk(W,HZ,()=>{}),sg=S.getContext('2d');
function clouds(x,tex,off,y,w,h,a){if(a<=.01)return;x.save();x.globalAlpha=a;let o=-(off%w);if(o>0)o-=w;for(;o<W;o+=w)x.drawImage(tex,o,y,w,h);x.restore()}
const TC={};const TT=(tex,c)=>{const k=c;if(!TC[tex.width+k])TC[tex.width+k]=tint(tex,c);return TC[tex.width+k]};
function boat(x,y,s,c){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=c;g.beginPath();g.moveTo(-150,-10);g.quadraticCurveTo(0,40,150,-10);g.quadraticCurveTo(170,-40,180,-50);g.lineTo(150,-22);g.quadraticCurveTo(0,0,-150,-22);g.lineTo(-180,-50);g.quadraticCurveTo(-170,-40,-150,-10);g.fill();
 g.beginPath();g.moveTo(-60,-22);g.quadraticCurveTo(0,-90,60,-22);g.closePath();g.fill();line([[120,-30],[230,60]],c,5);g.restore()}
function reeds(side,c,t){g.save();g.strokeStyle=c;g.lineCap='round';const r=R(side?4:5);for(let i=0;i<34;i++){const bx=side?W-r()*260:r()*260,h=180+r()*260,sw=Math.sin(t*.9+i)*10;g.lineWidth=4+r()*3;g.beginPath();g.moveTo(bx,H+10);g.quadraticCurveTo(bx+sw*.4,H-h*.5,bx+sw+(side?-1:1)*r()*40,H-h);g.stroke()}g.restore()}
function draw(t){
 const [top,mid,bot,land,ccol,sa,lc]=sky(t);const x=sg;
 const l=x.createLinearGradient(0,0,0,HZ);l.addColorStop(0,top);l.addColorStop(.62,mid);l.addColorStop(1,bot);x.fillStyle=l;x.fillRect(0,0,W,HZ);
 const rg=(X,Y,r,c,a)=>{const k=x.createRadialGradient(X,Y,0,X,Y,r);k.addColorStop(0,c);k.addColorStop(1,c.slice(0,7)+'00');x.globalAlpha=a;x.fillStyle=k;x.fillRect(X-r,Y-r,2*r,2*r);x.globalAlpha=1};
 if(sa>.01){x.fillStyle='#fff';for(const p of st){x.globalAlpha=sa*(.5+.5*Math.sin(t*1.5+p[3]));x.beginPath();x.arc(p[0],p[1],p[2],0,T2);x.fill()}x.globalAlpha=1}
 // sun from east (right) to west (left)
 const u=cl((t-1)/35),sx=L(980,110,u),sy=HZ+40-1000*Math.sin(P*u);
 if(t<37.5){const sc=mix('#fff3d0','#ffb070',Math.abs(u-.5)*2);rg(sx,sy,700,lc,.75);rg(sx,sy,200,'#ffffff',.6);x.fillStyle=sc;x.beginPath();x.arc(sx,sy,58,0,T2);x.fill()}
 // moon at night
 const ma=IO(t,37,4);if(ma>0){rg(790,330,380,'#cfe0ff',.45*ma);x.save();x.globalAlpha=ma;x.translate(790,330);x.rotate(-.45);x.beginPath();x.arc(0,0,60,P*.5,P*1.5);x.bezierCurveTo(-42,-40,-42,40,0,60);x.fillStyle='#fdf6df';x.shadowColor='#fff3cf';x.shadowBlur=30;x.fill();x.restore()}
 clouds(x,TT(C1,ccol),t*16,90,1800,620,.75);clouds(x,TT(C2,ccol),t*28+400,520,1500,360,.6);
 // birds in the day
 const ba=win(t,4,34,2);if(ba>0)for(const b of bd){const X=((b[0]*1.4+t*.035*(1+b[2]*.3))%1.4-.2)*W,Y=640+b[1]*240+Math.sin(t*.7+b[2]*9)*18,w=12+b[2]*8,f=Math.sin(t*7+b[0]*20)*w*.6;x.globalAlpha=ba*.85;x.strokeStyle=mix(land,'#000000',.3);x.lineWidth=3.6;x.lineCap='round';x.beginPath();x.moveTo(X-w,Y-f);x.quadraticCurveTo(X-w*.3,Y-w*.4,X,Y);x.quadraticCurveTo(X+w*.3,Y-w*.4,X+w,Y-f);x.stroke();x.globalAlpha=1}
 x.drawImage(TT(BANK,land),0,0);
 // minaret light at night and at dawn
 const ml=Math.max(IO(t,37,3),1-IO(t,4,4));if(ml>0){rg(823,HZ-275,90,'#ffe0a0',ml*.9);x.fillStyle='#ffe6a8';x.globalAlpha=ml;x.fillRect(817,HZ-210,12,22);x.fillRect(880,HZ-90,20,40);x.globalAlpha=1}
 const lt=cl(1-Math.abs(t-19)/17);house(x,lt,land,Math.max(IO(t,36,4),1-IO(t,3,5)));
 // gentle camera: slow push in
 const z=1.03+.05*(t/DUR),cx=540,cy=L(980,1000,t/DUR);
 g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-cx,-cy);g.drawImage(S,0,0);
 const wh=H-HZ+80,n=6;for(let y=0;y<wh;y+=n){const k=y/wh,sy2=HZ-2-k*1000,a=2+k*22;const dx=Math.sin(y*.15-t*2)*a*.5+Math.sin(y*.05+t*1.2)*a*.6;g.drawImage(S,20,Math.max(0,sy2-8),W-40,8,dx-40,HZ+y,W+80,n+1)}
 const wl=g.createLinearGradient(0,HZ,0,H+80);wl.addColorStop(0,mix(mid,top,.3)+'22');wl.addColorStop(1,mix(top,'#06202a',.35)+'bb');g.fillStyle=wl;g.fillRect(-60,HZ,W+120,wh+40);
 // sun / moon glitter path
 const gx=t<37.5?sx:790,ga=t<37.5?.45:.35*ma;g.save();g.globalCompositeOperation='screen';g.lineCap='round';for(let i=0;i<80;i++){const p=ff[i%40],k=Math.pow((i+.5)/80,1.3),y=HZ+8+k*760,X=gx+(p[0]-.5)*(80+k*520),w=(14+k*80)*(.4+p[1]),a=.5+.5*Math.sin(t*(1.4+p[2]*2)+i*2.1);g.globalAlpha=a*ga;g.strokeStyle=lc;g.lineWidth=1.5+k*4;g.beginPath();g.moveTo(X-w/2,y);g.lineTo(X+w/2,y);g.stroke()}g.restore();
 for(const r of rp){const uu=((t*(.5+r[3]*.6)+r[2])%1.6)/1.6,a=(1-uu)*.35;g.save();g.globalAlpha=a;g.beginPath();g.ellipse(r[0],r[1],uu*70,uu*16,0,0,T2);g.strokeStyle=mix(bot,'#ffffff',.5);g.lineWidth=2.5;g.stroke();g.restore()}
 g.fillStyle=mix(bot,'#ffffff',.4);g.globalAlpha=.4;g.fillRect(-60,HZ-1,W+120,2.5);g.globalAlpha=1;
 // boat drifting, with reflection
 const bxp=L(860,640,t/DUR),byp=HZ+150+Math.sin(t*1.1)*4,bc=mix(mix('#4a2e1c','#2a1a12',sa),land,.3);boat(bxp,byp,.8,bc);g.save();g.globalAlpha=.25;g.translate(0,2*byp+6);g.scale(1,-1);boat(bxp,byp,.8,bc);g.restore();
 g.restore();
 reeds(0,mix(land,'#000000',.45),t);reeds(1,mix(land,'#000000',.45),t);
 // fireflies at night
 if(sa>.3)A((sa-.3)/.7,()=>{for(const p of ff){const X=p[0]*W,Y=1450+p[1]*420+Math.sin(t+p[2]*9)*30;glow(X,Y,14,'#fff3a0',.4+.4*Math.sin(t*3+p[2]*20))}});
 // prayer time label
 for(const p of PR){const a=win(t,p[1],p[2],.6);if(a>0)A(a,()=>{rr(390,118,300,84,42,'#0b2233aa');tx(p[0],540,162,52,{c:'#ffe7b0'})})}
 // verse card
 A(win(t,8.75,13.3,.45),()=>{glow(540,330,520,'#0b2233',.5);tx('إِنَّ ٱلصَّلَوٰةَ تَنۡهَىٰ\nعَنِ ٱلۡفَحۡشَآءِ وَٱلۡمُنكَرِۗ',540,300,82,{f:AR,c:'#fffdf2',dir:'rtl',lh:1.7,st:INK+'ee',sw:10});tx('সূরা আল-আনকাবুত ২৯:৪৫ (অংশ)',540,468,44,{c:'#fff0b0',st:INK+'ee',sw:11})});
 const c=cap(t);if(c){const k=t<.2?1:E(t,c[0]-.06,.4),nl=c[1].split('\n').length,zz=c[0]==34.15?96:nl>2?76:84;tx(c[1],540,700+14*(1-k),zz,{a:k,st:INK+'f2',sw:20,lh:1.42})}
 if(t>48.9){const p=pop(t,49,.5);g.save();g.translate(540,930);g.scale(p,p);rr(-250,-60,500,120,60,'#ffffff');tx('শেয়ার করুন',0,4,58,{c:'#1f5a7a'});g.restore()}
}
