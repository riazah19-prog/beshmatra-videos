// YouTube 2026-12-24: why is the sea salty? One painted panorama (mountains -> river -> sea with a seafloor cutaway); the camera travels across it.
// Facts: NOAA Ocean Service (whysalty, riversnotsalty), USGS FAQ, WHOI, Scripps.
const W=1920,H=1080,DUR=125.6,FONT="'Hind Siliguri'",SE="'Noto Serif Bengali'";
const GD='#ffd45a',CY='#6fe0ff',SALT='#ffffff',INK='#06223a';
const CAPS=[[0,'সাগরের পানি মুখে নিলেই, নোনতা লাগে।'],[3.34,'অথচ নদীর পানি, প্রায় মিষ্টি।'],[6.04,'দুটোই তো পানি।'],[7.27,'তাহলে সাগর এত নোনা কেন?'],[9.66,'চলুন, তিনটি প্রশ্নে জেনে নিই।'],[11.91,'প্রথম প্রশ্ন।'],[13.19,'সাগরের লবণ আসলে কী?'],[15.2,'গড়ে সাগরের পানির, প্রায় সাড়ে ৩ শতাংশই,'],[18.73,'গলে থাকা লবণ।'],[20.1,'মানে, ১ কেজি সাগরের পানিতে,'],[22.86,'প্রায় ৩৫ গ্রাম লবণ।'],[24.62,'আর এই লবণের বেশিরভাগই সোডিয়াম ক্লোরাইড,'],[27.29,'আমাদের খাবার লবণের মতোই।'],[29.42,'দ্বিতীয় প্রশ্ন।'],[30.66,'এই লবণ এলো কোথা থেকে?'],[32.28,'মূল উৎস, স্থলভাগের পাথর।'],[35.5,'বৃষ্টির পানি বাতাস থেকে,'],[37.39,'একটু কার্বন ডাই অক্সাইড মিশিয়ে নেয়।'],[39.83,'তাতে বৃষ্টি হয়ে যায়, সামান্য অম্লীয়।'],[42.73,'এই বৃষ্টি বছরের পর বছর, পাথর ক্ষইয়ে দেয়।'],[46.42,'আর পাথরের খনিজ, পানিতে গলে যায়।'],[49.36,'সেই গলা খনিজ,'],[50.8,'ঝরনা আর নদী বয়ে নিয়ে যায় সাগরে।'],[53.54,'এছাড়া, সাগরের তলদেশের ফাটল থেকেও খনিজ আসে।'],[57.37,'সেখানে পানি ঢুকে, ম্যাগমার তাপে গরম হয়,'],[60.57,'পাথর থেকে খনিজ গলিয়ে, আবার বেরিয়ে আসে।'],[63.74,'তৃতীয় প্রশ্ন।'],[65.45,'তাহলে নদী নোনা নয় কেন?'],[67.16,'কারণ বৃষ্টি, নদীর পানি প্রতিনিয়ত নতুন করে দেয়।'],[71.18,'আর নদী, তার লবণ ঢেলে দেয় সাগরে।'],[74.51,'সাগরে জমা হয়, সব নদীর লবণ।'],[77.79,'সাগর থেকে পানি বাষ্প হয়ে ওঠে,'],[80.12,'কিন্তু লবণ রয়ে যায়।'],[81.82,'সাগরের জীবেরা কিছু খনিজ কাজে লাগায়,'],[84.63,'কিন্তু সোডিয়াম আর ক্লোরাইড বেশিরভাগই থেকে যায়,'],[87.4,'আর অনেক অনেক বছর ধরে জমতে থাকে।'],[90.24,'তাহলে সাগর কি দিন দিন আরও নোনা হচ্ছে?'],[93.05,'বিজ্ঞানীরা বলেন, লবণ যোগ হওয়ার প্রক্রিয়া খুবই ধীর।'],[96.7,'তাই আমাদের জীবনকালে,'],[98.29,'সাগরের লবণের পরিমাণ মোটামুটি একই থাকে।'],[101.32,'আর সব জায়গায় লবণ সমান নয়।'],[103.66,'বিষুবরেখা আর মেরু অঞ্চলে কিছুটা কম,'],[106.38,'মাঝের অঞ্চলে বেশি।'],[108.13,'সংক্ষেপে,'],[109.19,'বৃষ্টি পাথর ক্ষয় করে,'],[110.97,'নদী লবণ বয়ে আনে,'],[112.5,'আর সাগরে তা জমা হয়।'],[114.54,'আপনি কি কখনো সাগরের পানি চেখে দেখেছেন?'],[117.41,'কমেন্টে জানান।'],[118.62,'এমন আরও কেন আর কীভাবের উত্তর পেতে,'],[121.64,'চ্যানেলটি সাবস্ক্রাইব করুন।']];
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
function fbmTex(w,h,oct,lo,hi,seed,sx=4,sy=4){return mk(w,h,(x)=>{const im=x.createImageData(w,h),r=R(seed),lay=[];for(let o=0;o<oct;o++){const nx=sx<<o,ny=sy<<o;lay.push([nx,ny,Float32Array.from({length:nx*ny},()=>r())])}
 const s=v=>v*v*(3-2*v);for(let j=0;j<h;j++)for(let i=0;i<w;i++){let v=0,a=.5,tot=0;for(const[nx,ny,d]of lay){const fx=i/w*nx,fy=j/h*ny,x0=fx|0,y0=fy|0,u=s(fx-x0),k=s(fy-y0),x1=(x0+1)%nx,y1=(y0+1)%ny;v+=a*L(L(d[y0*nx+x0],d[y0*nx+x1],u),L(d[y1*nx+x0],d[y1*nx+x1],u),k);tot+=a;a*=.55}
  const al=cl((v/tot-lo)/(hi-lo));const e=Math.sin(j/h*P);const p=(j*w+i)*4;im.data[p]=im.data[p+1]=im.data[p+2]=255;im.data[p+3]=255*al*al*(3-2*al)*e}x.putImageData(im,0,0)})}
const tint=(tex,c)=>mk(tex.width,tex.height,(x,w,h)=>{x.drawImage(tex,0,0);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,w,h)});
const q=R(2412);
// ---------- the panorama, world size 3000 x 1700; sea surface at SY ----------
const WW=3000,WH=1700,SY=1010,CX=1760;
const CL=tint(fbmTex(1024,384,6,.5,.86,7,4,3),'#ffffff'),RC=tint(fbmTex(1024,384,6,.42,.8,19,4,3),'#5d6f8c');
function ridge(seed,amp,base,fr){const r=R(seed),ph=[...Array(7)].map(()=>r()*9);return x=>{let y=0;for(let i=0;i<7;i++){const f=fr*Math.pow(1.93,i);y+=(1-Math.abs(Math.sin(x*f+ph[i])))*Math.pow(.52,i)}return base-amp*(y/2-.25)}}
const M1=ridge(4,620,760,.0016),M2=ridge(9,420,880,.0022);
const mtnF=(f,x)=>f(x)+Math.pow(cl((x-900)/900),1.6)*700; // mountains fall away toward the coast
const RIV=[[380,760],[520,820],[470,900],[640,960],[900,950],[1060,1010],[1300,1000],[1520,1030],[CX,1015]];
function rivPt(u){const n=RIV.length-1,k=Math.min(n-1,Math.floor(u*n)),f=u*n-k;const a=RIV[k],b=RIV[k+1];return[L(a[0],b[0],f),L(a[1],b[1],f),k,f]}
const LANDC=mk(WW,WH,(x)=>{
 // far + near mountains with snow caps
 const m=(f,c1,c2,snow)=>{x.beginPath();x.moveTo(0,WH);for(let i=0;i<=CX+200;i+=4)x.lineTo(i,mtnF(f,i));x.lineTo(CX+200,WH);x.closePath();const l=x.createLinearGradient(0,200,0,1000);l.addColorStop(0,c1);l.addColorStop(1,c2);x.fillStyle=l;x.fill();
  if(snow){x.save();x.clip();x.fillStyle='#f4f8ff';x.beginPath();x.moveTo(0,0);for(let i=0;i<=CX;i+=4){const y=mtnF(f,i);x.lineTo(i,Math.min(y+60+25*Math.sin(i/37),430))}x.lineTo(CX,0);x.fill();x.restore()}};
 m(M1,'#8a9cc8','#6f86b2',1);m(M2,'#6a7f9e','#4d6a6a',1);
 // rock strata on the near mountain
 x.save();x.globalAlpha=.18;x.strokeStyle='#2a3540';x.lineWidth=3;for(let k=0;k<14;k++){x.beginPath();for(let i=0;i<1300;i+=10){const y=mtnF(M2,i)+40+k*34+8*Math.sin(i/90+k);i?x.lineTo(i,y):x.moveTo(i,y)}x.stroke()}x.restore();
 // plains
 x.beginPath();x.moveTo(0,880);for(let i=0;i<=CX;i+=6)x.lineTo(i,900+40*Math.sin(i/260)+Math.max(0,(i-1500))*.35);x.lineTo(CX+40,SY+6);x.lineTo(CX+40,WH);x.lineTo(0,WH);x.closePath();const pl=x.createLinearGradient(0,880,0,WH);pl.addColorStop(0,'#8cc46a');pl.addColorStop(.4,'#5e9a4a');pl.addColorStop(1,'#3a6a36');x.fillStyle=pl;x.fill();
 // beach
 x.beginPath();x.moveTo(1500,1060);x.quadraticCurveTo(1650,1000,CX+40,SY);x.lineTo(CX+90,SY+4);x.lineTo(CX+40,WH);x.lineTo(1500,WH);x.closePath();x.fillStyle='#e8d29a';x.fill();
 // river body
 x.lineCap='round';x.lineJoin='round';const rp=()=>{x.beginPath();RIV.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]))};
 rp();x.strokeStyle='#3a7ab8';x.lineWidth=46;x.stroke();rp();x.strokeStyle='#5fb0e6';x.lineWidth=30;x.stroke();rp();x.strokeStyle='#a6dcff';x.lineWidth=6;x.globalAlpha=.6;x.stroke();x.globalAlpha=1;
 // trees on the plain
 const r=R(5);for(let i=0;i<90;i++){const X=r()*1500,Y=930+r()*600;if(Math.abs(Y-L(820,1015,X/CX))<70)continue;const s=14+r()*18;x.fillStyle='#3d6a30';x.beginPath();x.arc(X,Y-s,s,0,T2);x.fill();x.fillStyle='#5a3a22';x.fillRect(X-2,Y-4,4,10)}
 // seafloor cutaway (below the sea)
 x.beginPath();x.moveTo(CX+40,WH);for(let i=CX+40;i<=WW;i+=6)x.lineTo(i,1520+40*Math.sin(i/170)+30*Math.sin(i/63));x.lineTo(WW,WH);x.closePath();const sf=x.createLinearGradient(0,1480,0,WH);sf.addColorStop(0,'#6a5a4a');sf.addColorStop(1,'#3a2a22');x.fillStyle=sf;x.fill();
 // vent chimney
 x.fillStyle='#4a3a30';x.beginPath();x.moveTo(2540,1540);x.lineTo(2575,1420);x.lineTo(2605,1420);x.lineTo(2650,1540);x.fill();
 // magma below
 const mg=x.createRadialGradient(2590,1700,10,2590,1700,260);mg.addColorStop(0,'#ffb040');mg.addColorStop(.5,'#ff5a20aa');mg.addColorStop(1,'#ff5a2000');x.fillStyle=mg;x.fillRect(2300,1450,600,260);
 // crack from magma to the vent
 x.strokeStyle='#ff9a40';x.lineWidth=5;x.beginPath();x.moveTo(2590,1690);x.lineTo(2580,1640);x.lineTo(2600,1600);x.lineTo(2588,1550);x.lineTo(2592,1430);x.stroke()});
const drops=[...Array(260)].map(()=>[q(),q(),q()]),mins=[...Array(160)].map(()=>[q(),q(),q()]),seaS=[...Array(220)].map(()=>[q(),q(),q()]),evap=[...Array(14)].map(()=>[q(),q()]),bub=[...Array(40)].map(()=>[q(),q(),q()]);
// camera keyframes: t, centre x, centre y, zoom
const CAM=[[0,1500,860,.64],[11,1500,860,.64],[13.5,2350,1060,1.15],[29,2350,1060,1.15],[31.5,1500,860,.64],[34.5,640,620,1.05],[48.5,760,760,.9],[50.5,1200,930,.85],[53,2500,1350,.85],[56,2590,1440,1.3],[63.3,2590,1440,1.3],[65.5,1050,900,.8],[73.5,1200,950,.72],[76.5,2350,980,1.0],[89.5,2350,1020,1.0],[92,1500,860,.64],[126,1500,880,.68]];
function cam(t){let i=0;while(i<CAM.length-2&&t>=CAM[i+1][0])i++;const a=CAM[i],b=CAM[i+1],k=IO(t,a[0],b[0]-a[0]);const z=L(a[3],b[3],k);return[cl(L(a[1],b[1],k),960/z,WW-960/z),L(a[2],b[2],k),z]}
const SEC=[[11.91,29.3,'প্রশ্ন ১','লবণ কী?'],[29.42,63.6,'প্রশ্ন ২','কোথা থেকে?'],[63.74,90,'প্রশ্ন ৩','নদী নোনা নয় কেন?']];
function world(t){const[cx,cy,z]=cam(t);g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-cx,-cy);
 const sk=g.createLinearGradient(0,-400,0,SY);sk.addColorStop(0,'#2f7fd0');sk.addColorStop(.7,'#8fd0f4');sk.addColorStop(1,'#e8f6ff');g.fillStyle=sk;g.fillRect(-1600,-1400,WW+3200,SY+1400);
 glow(2500,240,520,'#fff6d0',.9);circ(2500,240,70,'#fffbe8');
 for(let i=0;i<4;i++){const o=((t*(14+i*6)+i*800)%(WW+1200))-600;g.globalAlpha=.75;g.drawImage(CL,o,60+i*90,900,300);g.drawImage(CL,o-1700,120+i*70,800,260);g.globalAlpha=1}
 // sea: surface band + water column
 const sw=g.createLinearGradient(0,SY,0,WH);sw.addColorStop(0,'#2a8ac8');sw.addColorStop(.25,'#16609e');sw.addColorStop(1,'#0a2c5c');g.fillStyle=sw;g.fillRect(CX-60,SY,WW+1600,WH-SY+600);
 g.fillStyle='#0a2c5c';g.fillRect(-1600,WH,WW+3200,800);
 // light shafts under water
 g.save();g.globalCompositeOperation='screen';for(let i=0;i<7;i++){const X=CX+150+i*170+Math.sin(t*.3+i)*30;const k=g.createLinearGradient(0,SY,0,SY+500);k.addColorStop(0,'#7fd8ff40');k.addColorStop(1,'#7fd8ff00');g.fillStyle=k;g.beginPath();g.moveTo(X,SY);g.lineTo(X+60,SY);g.lineTo(X+160,SY+500);g.lineTo(X+40,SY+500);g.fill()}g.restore();
 g.drawImage(LANDC,0,0);
 // waves on the surface
 g.strokeStyle='#d8f4ff';g.lineWidth=3;g.globalAlpha=.7;for(let r=0;r<5;r++){g.beginPath();for(let X=CX-40;X<WW+1600;X+=12){const Y=SY+r*14+Math.sin(X/40+t*2+r)*3;X==CX-40?g.moveTo(X,Y):g.lineTo(X,Y)}g.stroke()}g.globalAlpha=1;
 // rain over the mountains (Q2 + Q3)
 const ra=Math.max(win(t,34.5,49,1),win(t,66,73,1));if(ra>0){g.save();g.globalAlpha=.9*ra;for(let i=0;i<16;i++){const X=60+i*85+Math.sin(t*.3+i)*20,Y=300+Math.sin(i*1.7)*50;glow(X,Y,170,'#5d6f8c',.85)}g.strokeStyle='#cfe6ff';g.lineWidth=2.5;g.beginPath();for(const d of drops){const X=150+d[0]*1100,Y=420+((d[1]*500+t*900)%500);g.moveTo(X,Y);g.lineTo(X-6,Y+26)}g.stroke();
  // CO2 bubbles joining the rain
  const ca=win(t,36.5,42.5,.6);if(ca>0)for(let i=0;i<6;i++){const X=260+i*170+Math.sin(t+i)*20,Y=360+Math.sin(t*1.3+i*2)*18;A(ca,()=>{circ(X,Y,30,'#ffffffdd');tx('CO₂',X,Y+2,24,{c:INK})})}g.restore()}
 // dissolving minerals: dots leaving the rock and flowing down the river into the sea
 const ma=cl((t-44)/2);if(ma>0){for(const m of mins){const u=((m[0]+t*.045*(1+m[1]*.6))%1);const[X,Y]=rivPt(u);const col=['#ffd45a','#ff8ab0','#ffffff','#9affc8'][(m[2]*4)|0];circ(X+(m[1]-.5)*18,Y+(m[2]-.5)*12,5,col)}}
 // salt accumulating in the sea (grows over the video)
 const sa=cl((t-12)/3)*(t<29?1:cl((t-50)/4))+(t>12&&t<29?0:0);if(sa>0){for(let i=0;i<seaS.length;i++){const p=seaS[i];if(i/seaS.length>L(.3,1,cl((t-50)/40))&&t>40)continue;const X=CX+80+p[0]*1300+Math.sin(t*.5+p[2]*9)*14,Y=SY+30+p[1]*460+Math.sin(t*.4+p[0]*7)*10;g.globalAlpha=sa*.85;circ(X,Y,4+p[2]*3,'#ffffff');g.globalAlpha=1}}
 // vent plume
 const va=win(t,52,64,1);if(va>0){A(va,()=>{for(const b of bub){const k=(b[0]+t*.12)%1,X=2590+Math.sin(k*9+b[1]*6)*(20+k*60),Y=1420-k*380;glow(X,Y,26+k*40,'#ffe0a0',(1-k)*.55);circ(X,Y,3+b[2]*4,['#ffd45a','#ff8ab0','#ffffff'][(b[2]*3)|0])}
  // seawater going down into the crack
  for(let i=0;i<5;i++){const k=(t*.25+i/5)%1;circ(L(2470,2585,k),L(1470,1640,k),6,'#7fd8ff')}})}
 // evaporation arrows (water goes up, salt stays)
 const ea=win(t,77.5,82,.6);if(ea>0)A(ea,()=>{for(const e of evap){const k=(e[1]+t*.35)%1,X=CX+150+e[0]*1100,Y=SY-10-k*360;g.globalAlpha=ea*(1-k);line([[X,Y+30],[X+Math.sin(k*9)*8,Y]],'#ffffff',4);tx('H₂O',X,Y-18,22,{c:'#ffffff'})}g.globalAlpha=1});
 g.restore()}
// ---------- screen-space overlays ----------
function chip(x,y,s,c,fg='#fff',size=40){g.save();g.font=`700 ${size}px ${FONT}`;const w=g.measureText(s).width+56;g.restore();rr(x-w/2,y-size*.85,w,size*1.7,size*.85,c);tx(s,x,y+2,size,{c:fg});return w}
function label(t,a,b,s,c,x,y){const k=win(t,a,b,.5);if(k>0)A(k,()=>{g.save();g.translate(x,y);g.scale(L(.8,1,E(t,a,.5)),L(.8,1,E(t,a,.5)));chip(0,0,s,c,'#fff',44);g.restore()})}
function panel(x,y,w,h,a,f){if(a<=0)return;A(a,()=>{g.save();g.translate(x+w/2,y+h/2);g.scale(L(.94,1,a),L(.94,1,a));g.translate(-w/2,-h/2);g.shadowColor='#0008';g.shadowBlur=30;rr(0,0,w,h,30,'#06223aE6');g.shadowBlur=0;g.strokeStyle='#6fe0ff88';g.lineWidth=3;g.beginPath();g.roundRect(8,8,w-16,h-16,24);g.stroke();f();g.restore()})}
function q1(t){
 panel(1180,110,640,560,win(t,15,29,.6),()=>{tx('১ কেজি সাগরের পানি',320,70,44,{c:CY});
  // jar
  const fill=E(t,15.6,1.2);rr(170,120,300,330,30,'#ffffff22');g.save();g.beginPath();g.roundRect(170,120,300,330,30);g.clip();rr(170,450-330*fill,300,330,0,'#2a8ac8');rr(170,450-330*.035*cl((t-18.7)/1.2)-0,300,0,0,'#fff');g.restore();
  const k=cl((t-18.6)/1);g.fillStyle='#ffffff';for(let i=0;i<40*k;i++){const r=R(i+9);circ(190+r()*260,430-r()*40,4,'#fff')}
  g.strokeStyle='#ffffffaa';g.lineWidth=4;g.beginPath();g.roundRect(170,120,300,330,30);g.stroke();
  A(E(t,21,.6),()=>{tx('≈ ৩৫ গ্রাম লবণ',320,500,48,{c:GD})});A(E(t,16.5,.6),()=>tx('৩.৫%',560,300,52,{c:'#fff'}))});
 panel(1240,700,520,150,win(t,24.6,29.2,.5),()=>{g.save();g.translate(90,75);g.rotate(Math.sin(t)*.1);for(const[dx,dy]of[[-18,-10],[12,-16],[0,12]]){g.fillStyle='#f4fbff';g.fillRect(dx-16,dy-16,32,32);g.strokeStyle='#9cc8e0';g.lineWidth=3;g.strokeRect(dx-16,dy-16,32,32)}g.restore();tx('সোডিয়াম ক্লোরাইড',300,52,40,{c:'#fff'});tx('= খাবার লবণের মতো',300,104,36,{c:GD})})}
function steady(t){const a=win(t,90.3,101.1,.6);if(a>0)A(a,()=>{g.fillStyle='#04182cb0';g.fillRect(0,0,W,H);
  // a slow clock + level line
  g.save();g.translate(620,470);circ(0,0,190,'#0d3558');g.strokeStyle=CY;g.lineWidth=8;g.beginPath();g.arc(0,0,190,0,T2);g.stroke();line([[0,0],[Math.cos(t*.25-P/2)*150,Math.sin(t*.25-P/2)*150]],'#fff',10);line([[0,0],[Math.cos(t*.02-P/2)*100,Math.sin(t*.02-P/2)*100]],GD,12);circ(0,0,14,'#fff');g.restore();
  tx('যোগ হওয়া খুবই ধীর',620,730,50,{c:'#fff'});
  const b=E(t,96.6,.8);A(b,()=>{rr(1080,280,620,400,30,'#0d3558');tx('সাগরের লবণ',1390,340,46,{c:CY});const pts=[];for(let i=0;i<=40;i++)pts.push([1130+i*13,520+Math.sin(i*.9+t)*5]);line(pts,GD,8);tx('প্রায় একই থাকে',1390,620,46,{c:'#fff'})})})}
function globe(t){const a=win(t,101.2,108,.6);if(a>0)A(a,()=>{g.fillStyle='#04182cc8';g.fillRect(0,0,W,H);g.save();g.translate(760,470);const R0=330;g.save();g.beginPath();g.arc(0,0,R0,0,T2);g.clip();
  const bands=[[-1,-.7,'#7fd8ff'],[-.7,-.15,'#ff9a5a'],[-.15,.15,'#7fd8ff'],[.15,.7,'#ff9a5a'],[.7,1,'#7fd8ff']];for(const[y0,y1,c]of bands){g.fillStyle=c;g.fillRect(-R0,y0*R0,2*R0,(y1-y0)*R0)}
  g.globalAlpha=.25;g.strokeStyle='#04182c';g.lineWidth=3;for(let i=-3;i<=3;i++){g.beginPath();g.ellipse(0,0,Math.abs(i)*R0/3.2+1,R0,0,0,T2);g.stroke()}g.globalAlpha=1;g.restore();g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.arc(0,0,R0,0,T2);g.stroke();line([[-R0-30,0],[R0+30,0]],'#ffffff',3);g.restore();
  const k1=E(t,103.6,.6),k2=E(t,106.3,.6);A(k1,()=>{chip(1450,250,'মেরু: কিছুটা কম','#2a8ac8');chip(1450,470,'বিষুবরেখা: কিছুটা কম','#2a8ac8');chip(1450,690,'মেরু: কিছুটা কম','#2a8ac8')});A(k2,()=>{chip(1450,360,'মাঝের অঞ্চল: বেশি','#e0703a');chip(1450,580,'মাঝের অঞ্চল: বেশি','#e0703a')})})}
function summary(t){const a=win(t,108,114.4,.5);if(a>0)A(a,()=>{const s=[['বৃষ্টি পাথর ক্ষয় করে','#2a8ac8',109.19],['নদী লবণ বয়ে আনে','#3aa070',110.97],['সাগরে জমা হয়','#e0703a',112.5]];s.forEach(([w,c,t0],i)=>{const k=E(t,t0-.1,.5);A(k,()=>{g.save();g.translate(380+i*580,170);g.scale(L(.7,1,k),L(.7,1,k));chip(0,0,`${bn(i+1)}. ${w}`,c,'#fff',44);g.restore()});if(i<2)A(E(t,t0+.6,.4),()=>tx('➜',670+i*580,172,60,{c:'#fff',f:'sans-serif'}))})})}
function outro(t){const a=E(t,114.3,.8);if(a>0)A(a,()=>{panel(560,150,800,330,1,()=>{tx('আপনি কি কখনো',400,95,56,{c:'#fff'});tx('সাগরের পানি চেখেছেন?',400,175,62,{c:GD});tx('কমেন্টে জানান',400,260,44,{c:CY,f:FONT})});
  A(E(t,118.6,.6),()=>{g.save();g.translate(960,610);const s=1+.05*Math.sin(t*5);g.scale(s,s);rr(-210,-48,420,96,48,'#e8333a');tx('সাবস্ক্রাইব',0,3,48,{c:'#fff'});g.restore()})})}
function subs(t){let i=-1;CAPS.forEach((c,j)=>{if(t>=c[0]-.05)i=j});if(i<0)return;const c=CAPS[i];const e=i==0?1:E(t,c[0]-.05,.3);g.save();g.font=`700 50px ${FONT}`;const w=g.measureText(c[1]).width;g.restore();A(e,()=>{rr(960-w/2-34,950,w+68,84,22,'#04182cc0');tx(c[1],960,994,50,{c:'#fff'})})}
function sec(t){for(const[a,b,n,s]of SEC){const k=win(t,a,b,.5);if(k>0)A(k,()=>{rr(40,36,170,72,36,GD);tx(n,125,74,40,{c:INK});tx(s,236,74,46,{c:'#fff',al:'left',st:'#04182c',sw:8})})}}
function hook(t){const a=t<11.6?cl((11.6-t)/.4):0;if(a>0)A(a,()=>{A(1,()=>{panel(510,80,900,200,1,()=>{tx('সাগর কেন',450,72,74,{c:'#fff'});tx('নোনা?',450,150,82,{c:GD})})});
  label(t,-1,11.5,'সাগর: নোনা পানি','#e0703a',1560,560);label(t,3.3,11.5,'নদী: প্রায় মিষ্টি','#2a8ac8',560,700)})}
function draw(t){world(t);q1(t);
 label(t,32.3,35.4,'মূল উৎস: পাথর','#7a5a3a',960,170);label(t,39.8,42.6,'বৃষ্টি: সামান্য অম্লীয়','#2a8ac8',960,170);label(t,46.4,49.2,'খনিজ গলে যায়','#3aa070',960,170);label(t,50.8,53.4,'নদী ➜ সাগর','#3aa070',960,170);
 label(t,56,63.5,'তলদেশের ফাটল (ভেন্ট)','#e0703a',960,200);label(t,58.9,63.5,'ম্যাগমার তাপ','#c03a2a',1350,800);
 label(t,67.2,73.4,'বৃষ্টি নদীকে নতুন করে','#2a8ac8',960,220);label(t,74.5,77.6,'সব নদীর লবণ ➜ সাগরে','#3aa070',960,220);label(t,77.8,81.8,'পানি ওঠে, লবণ থাকে','#2a8ac8',960,200);label(t,81.9,89.9,'সোডিয়াম + ক্লোরাইড জমে','#e0703a',960,200);
 steady(t);globe(t);summary(t);outro(t);hook(t);sec(t);subs(t)}
