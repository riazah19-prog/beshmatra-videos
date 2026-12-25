// The borrower's thousand dinars sent in a piece of wood. Sahih al-Bukhari 2291 (story told by the Prophet ﷺ about a man of Bani Israel) and 2387 (taking money meaning to repay / to waste).
// Characters are two ordinary unnamed men from the story, and an imagined man of today. No religious figure is shown.
const INS=[[9.0,.5],[42.9,.8],[54.3,.7],[63.0,.5]];
const m=s=>s+INS.reduce((a,i)=>a+(s>i[0]?i[1]:0),0),HI=330;
const DUR=+(m(79.4)+2.1).toFixed(2);
const CAPS=[[0,'সাক্ষী নেই,\n*জামিনদারও নেই।*',380,104],[2.29,'তবু *এক হাজার স্বর্ণমুদ্রা*\nসে ভাসিয়ে দিল *সমুদ্রে!*',380,92],[5.93,'আর সেই টাকা পৌঁছে গেল,\n*ঠিক পাওনাদারের হাতে!*',HI,88],[9.15,'নবীজি ﷺ শুনিয়েছেন\n*বনি ইসরাইলের* এক ঘটনা।'],[12.39,'এক লোক, *এক হাজার দিনার*\nধার চাইল।'],[14.95,'পাওনাদার বলল,\n*“সাক্ষী আনো।”*'],[17.2,'সে বলল,\n*“আল্লাহই যথেষ্ট সাক্ষী।”*'],[19.89,'*“জামিনদার আনো।”*'],[21.17,'*“আল্লাহই যথেষ্ট\nজামিনদার।”*'],[23.05,'পাওনাদার *রাজি* হলো।'],[24.5,'লোকটি সমুদ্র পার হয়ে\n*ব্যবসা* করল।'],[26.92,'ফেরত দেওয়ার\n*দিন* এলো।'],[28.45,'কিন্তু *কোনো নৌকা নেই!*'],[29.95,'তখন সে একটা\n*কাঠ ফাঁপা* করল।',HI],[32.07,'তাতে রাখল\n*এক হাজার দিনার,*',HI],[33.89,'আর একটা *চিঠি।*',HI],[35.11,'তারপর *দোয়া* করল,',HI],[36.42,'“হে আল্লাহ,\nআমি *অনেক চেষ্টা* করেছি।',HI],[38.99,'এই টাকা *তোমার হাতে*\nসঁপে দিলাম।”',HI],[41.0,'কাঠটা সে ছুঁড়ে দিল\n*সমুদ্রে।*',HI],[42.95,''],[43.0,'ওপারে পাওনাদার\n*নৌকার অপেক্ষায়।*'],[45.25,'নৌকা এলো না।'],[46.36,'ভেসে এলো\n*একটা কাঠ।*'],[48.08,'লাকড়ির জন্য সে\nকাঠটা *বাড়ি নিল।*'],[50.43,'কাঠ চিরতেই,',HI],[51.42,'বেরিয়ে এলো\n*এক হাজার দিনার,*',HI],[53.18,'আর *সেই চিঠি!*',HI],[54.32,''],[54.37,'পরে ঋণী লোকটি এলো,'],[55.78,'আরও *এক হাজার দিনার*\nনিয়ে।'],[57.45,'পাওনাদার বলল,'],[58.58,'“আল্লাহ তোমার টাকা\n*পৌঁছে দিয়েছেন।*'],[60.75,'তোমার দিনার নিয়ে\n*ভালোভাবে* ফিরে যাও।”'],[63.02,''],[63.11,'নবীজি ﷺ আরও বলেছেন,'],[64.63,'যে *ফেরত দেওয়ার নিয়তে*\nটাকা নেয়,'],[66.62,'আল্লাহ তার পক্ষ থেকে\n*আদায় করে দেন।*'],[68.97,'আর যে *নষ্ট করার নিয়তে*\nনেয়,'],[70.83,'আল্লাহ তাকে\n*ধ্বংস করে দেন।*'],[72.67,'আর আজ?',HI,104],[73.43,'ধার নিয়ে আমরা\n*ফোনই ধরি না।*',HI],[75.41,'আপনি কি কখনো ধার দিয়ে,\n*টাকা ফেরত পাননি?*',HI,90],[78.43,'*কমেন্টে বলুন।*',HI,110]].map(c=>[m(c[0]),...c.slice(1)]);
// ---- beach (both shores)
const VS=G(SC),SEA=sea(VS,'#2b86c2','#efd59f');const PI=pier(VS,2.6,-1.2,7);const CR=[crate(VS,3.9,.4,1),crate(VS,4.5,1.1,.8,'#a8763f'),crate(VS,4.0,1.3,.9)];
const BP=[palm(VS,-4.8,-.5,1.3,61),palm(VS,-6.8,-3.5,1.5,62),palm(VS,6.5,2.5,1.4,63),palm(VS,8.5,-2.4,1.6,64)];const BR=[rock(VS,-3,1.2,1.4,2),rock(VS,-3.6,1.6,.9,4),rock(VS,5.4,-1.8,1.6,5)];
[[-30,-80,30,9,'#7aa1b8'],[34,-85,34,11,'#86aac0']].forEach(a=>hill(VS,...a));
const LOG=logW(SC),LH=[logW(SC,1),logW(SC,1)];const CN=coins(SC,26,8);const SCR=scroll(SC);const SK=sack(SC);const SK2=sack(SC,'#b98a5a');const SAW=saw(SC);
// ---- town courtyard (lender's town)
const VT=G(SC);ground(VT,{f:z=>Math.sin(z*.15)*.6,seed:71,rw:1.9,road:'#e4c48e',edge:'#c9a46a',rut:'#d6b27a',g1:'#a7b45c',g2:'#8ea04c'});
const HS=[house2(VT,-3.6,-3.2,.35,{wall:'#ecd2a2',door:'#2f6f8f'}),house2(VT,3.9,-4.4,-.3,{wall:'#e2bf8c',door:'#8f3f3a',w:3.4}),house2(VT,-1,-10,.1,{wall:'#f0dcb4',door:'#4b7f4f',h:2.8}),house2(VT,6.5,-12,-.2,{wall:'#ddb784',h:2.5})];
const TP=[palm(VT,-6.2,-6,1.5,71),palm(VT,1.8,-7.5,1.3,72),palm(VT,7.6,-7,1.6,73),tree(VT,-8,-13,1.8,74,['#7f9a3d','#97b04c','#6b8634'])];
const WL=G(VT);WL.position.set(1.6,0,-1.5);M(cyl(.55,.6,.6,20),'#cfa878',WL,0,.3,0,{ink:.015});M(cyl(.45,.45,.62,20),'#2a3a4a',WL,0,.31,0,{sh:0});for(const k of[-1,1])M(cyl(.05,.05,1.3,8),'#7a4527',WL,k*.5,.9,0,{ink:.01});M(cyl(.04,.04,1.1,8),'#7a4527',WL,0,1.5,0,{r:[0,0,P/2]});
// ---- room (lender's room, and today's room)
const VR=G(SC),RM=room(VR,{wall:'#e9c79a',floor:'#a86e45',wx:1.8});const TB=G(VR);M(new THREE.BoxGeometry(1.9,.1,1),'#8a5530',TB,0,.62,.4,{ink:.014});for(const x of[-.85,.85])for(const z of[0,.8])M(new THREE.BoxGeometry(.08,.6,.08),'#6b3f22',TB,x,.3,z,{ink:.01});
const PH=phone(VR);
// ---- people (ordinary, unnamed; the third is an imagined man of today)
const lender=person({skin:'#c99064',kurta:'#efe6cf',trim:'#b8862e',pants:'#ded2b6',beard:'#f2efe8',hair:'#e8e3d8',turban:'#f7f1e3',vest:'#6a3a5a',s:1.0,brow:'#d8d2c6'});
const borrow=person({skin:'#b9784a',kurta:'#3f78a8',trim:'#f1d27a',pants:'#e6dcc4',beard:'#3a2416',turban:'#d08a3a',s:1.02});
const today=person({skin:'#c48756',kurta:'#2f9c86',trim:'#ffffff',pants:'#2f3e5a',hair:'#1c120c',s:1.0});
const ALL=[lender,borrow,today];
// ---- 2D helpers
const ST=[...Array(240)].map((_,i)=>{const r=R(i+17);return[r()*W,r()*1250,Math.pow(r(),3)*3+1,r()*9]});
function night(t){sky(['#0b1a4a','#1f3f8a','#3f6aae'],760,300,'#cfe0ff',0,1250);for(const s of ST)A(.45+.55*Math.sin(t*1.5+s[3]),()=>circ(s[0],s[1],s[2],'#fff'));glow(760,300,380,'#d6e4ff',.55);circ(760,300,70,'#fff8df');circ(790,285,62,'#3a5a9a')}
function sunset(){sky(['#3b4a9a','#e5788a','#ffc27a'],560,1000,'#ffd08a',1,1250)}
function goldGlow(x,y,a,t){A(a,()=>{glow(x,y,420,'#ffd45a',.75);g.save();g.globalCompositeOperation='screen';for(let i=0;i<22;i++){const r=R(i+50),p=(r()+t*.35)%1;glow(x+(r()-.5)*300,y-p*300,10+r()*12,'#fff0a0',(1-p)*.9)}g.restore()})}
const CARD=mk(980,1000,x=>{x.translate(20,20);x.shadowColor='#00000088';x.shadowBlur=36;const l=x.createLinearGradient(0,0,0,940);l.addColorStop(0,'#fff9ec');l.addColorStop(1,'#ffe8b6');x.fillStyle=l;x.beginPath();x.roundRect(0,0,940,940,50);x.fill();x.shadowColor='transparent';x.strokeStyle='#c98a26';x.lineWidth=9;x.beginPath();x.roundRect(16,16,908,908,38);x.stroke();x.lineWidth=2.5;x.beginPath();x.roundRect(32,32,876,876,28);x.stroke()});
const vig=mk(W,H,x=>{const v=x.createRadialGradient(540,1000,420,540,1000,1250);v.addColorStop(0,'#0a061800');v.addColorStop(1,'#0a0618b0');x.fillStyle=v;x.fillRect(0,0,W,H)});
const C=[m(5.93),m(9.15),m(14.95),m(19.89),m(24.5),m(29.95),m(35.11),m(41.0),m(45.25),m(50.43),m(54.37),m(57.45),m(63.11),m(72.67)];
const dayL=()=>light(5,9,6,0,0,'#fff0cc',.9,'#fff6e2','#b09a6a',.62,'#cfe6f2',22,80),nightL=()=>light(-4,8,-6,0,0,'#b9ccff',.5,'#7f9ae0','#2a3460',.5,'#3f6aae',16,70),setL=()=>light(-2,5,-9,0,0,'#ffb070',.8,'#ffd6b0','#6a4a5a',.55,'#ffc28a',20,75);
const shore=(pier)=>{VS.visible=true;PI.visible=pier;CR.forEach(c=>c.visible=pier);BP[0].visible=BP[1].visible=!pier;BR.forEach(r=>r.visible=!pier)};
function floatLog(x,z,t,s=1){LOG.visible=true;LOG.position.set(x,-.12+waveH(x,z,t)+.08,z);LOG.rotation.set(Math.sin(t*1.3)*.08,.4,Math.sin(t*1.1)*.1);LOG.scale.setScalar(s)}
function burst(o,k,t,spread=1){CN.forEach((c,i)=>{const v=c.userData.v;c.visible=k>0;const a=v[0]*T2,d=(.2+v[1]*.8)*k*spread;c.position.set(o.x+Math.cos(a)*d,o.y+Math.sin(cl(k)*P)*(.3+v[2]*.6)*spread+(k>=1?-.0:0),o.z+Math.sin(a)*d*.6);c.rotation.set(t*3*v[3]+v[2]*9,v[1]*6,t*2*v[0])})}
function draw(t){for(const o of[VS,VT,VR])o.visible=false;for(const c of ALL)c.u.visible=false;for(const o of[LOG,...LH,SCR,SK,SK2,SAW,PH,...CN])o.visible=false;LOG.plug.visible=true;LOG.hole.visible=false;LOG.scale.setScalar(1);
 [...BP,...TP].forEach((q,i)=>q.crown.rotation.z=Math.sin(t*.9+i)*.03);TB.visible=true;
 let dark=0;const seg=C.findIndex(c=>t<c),s=seg<0?C.length:seg;
 if(s==0){ // hook: the log at sea at sunset, light inside
  sunset();setL();shore(false);SEA.wave(t);floatLog(-.2+t*.05,-4.6+t*.15,t,1.4);shot(.4,1.35+t*.02,1.6-t*.06,-.1,.1,-4.5+t*.15,44);gl();const p=new THREE.Vector3();LOG.getWorldPosition(p);p.project(CAM);goldGlow((p.x+1)*540,(1-p.y)*960,.6+.25*Math.sin(t*3),t)}
 else if(s==1){ // the lender on his shore holding the opened log, coins shining
  const u=t-C[0];sky(['#5fb0e6','#bfe3ef','#fff1c8'],820,260,'#fff3c0');dayL();shore(false);SEA.wave(t);pose(lender,t,{x:0,z:.2,mood:1,look:[0,-.6],hx:.25,armL:[-.65,.25,-.95,1],armR:[-.65,.25,-.95,1]});
  const hL=handPos(lender,0),hR=handPos(lender,1);LH[0].visible=LH[1].visible=true;LH[0].position.set(hL.x-.12,hL.y+.05,hL.z+.08);LH[1].position.set(hR.x+.12,hR.y+.05,hR.z+.08);LH[0].rotation.set(0,0,.25);LH[1].rotation.set(0,0,-.25);
  burst(new THREE.Vector3(0,hL.y,hL.z+.2),.22+.1*Math.sin(t*2),t,.5);shot(.4,1.5,4.4-u*.12,0,1.2,0,44);gl();goldGlow(540,980,.5,t)}
 else if(s==2){ // town: he asks for a loan
  const u=t-C[1];VT.visible=true;sky(['#4fa3dc','#a9dbe8','#ffe9bd'],300,300,'#fff0b0');dayL();const ask=IO(t,m(12.39),.6);
  pose(lender,t,{x:.85,z:-.6,ry:-.6,look:[-.7,0],armL:[-.3,.2,-.3,1]});pose(borrow,t,{x:L(-2.5,-.75,IO(t,C[1],2)),z:-.4,ry:.7,w:t*6,wa:1-IO(t,C[1]+1.8,.3),look:[.7,0],mood:2,armR:[-1.05,.1,-.5,ask],armL:[-.9,-.05,-.6,ask]});shot(-.3,1.8,5.6-u*.15,0,1.4,-.6,46);gl()}
 else if(s==3){ // "bring a witness" / "Allah is enough as witness"
  const u=t-C[2];VT.visible=true;sky(['#4fa3dc','#a9dbe8','#ffe9bd'],300,300,'#fff0b0');dayL();const up=IO(t,m(18.0),.5);
  pose(lender,t,{x:.75,z:-.6,ry:-.7,look:[-.7,0],mood:u<2.5?0:1,armR:[-1.3,.3,-.5,1-up]});pose(borrow,t,{x:-.75,z:-.4,ry:.75,look:[up?.3:.7,up*.8],armL:[-2.95,.25,-.1,up],armR:[-.3,.1,-.4,1]});shot(-1.4,1.8,4.2-u*.06,0,1.75,-.5,48);gl()}
 else if(s==4){ // "bring a surety" / "Allah is enough as surety"; he agrees and gives the money
  const u=t-C[3];VT.visible=true;sky(['#4fa3dc','#a9dbe8','#ffe9bd'],300,300,'#fff0b0');dayL();const up=IO(t,m(21.0),.5)*(1-IO(t,m(22.8),.4)),gv=IO(t,m(23.05),.9);
  pose(lender,t,{x:.75,z:-.6,ry:-.7,look:[-.7,0],mood:gv>.1?0:1,armR:[-1.25,.25,-.35,gv],armL:[-1.0,.1,-.6,1-gv]});pose(borrow,t,{x:-.75,z:-.4,ry:.75,look:[.7,up*.8],mood:0,armR:[-2.95,.25,-.1,up],armL:[-1.1,-.1,-.5,gv]});
  SK.visible=true;const h=handPos(lender,1),hb=handPos(borrow,0),k=IO(t,m(23.6),.7);SK.position.set(L(h.x,hb.x,k),L(h.y,hb.y,k)-.12,L(h.z,hb.z,k)+.05);shot(1.5,1.7,4.2-u*.07,0,1.4,-.5,46);gl()}
 else if(s==5){ // the other shore: he traded; the day comes, no boat
  const u=t-C[4];sky(['#6aa9d8','#cfe4ec','#ffe8c8'],840,320,'#fff3c8');light(4,9,4,0,0,'#fff0d8',.85,'#fff2e2','#a6927a',.6,'#d6e8f0',22,80);shore(true);SEA.wave(t);const w=IO(t,m(28.45),.6);
  pose(borrow,t,{x:2.6,z:L(1.5,-2.2,IO(t,C[4],3.2)),ry:P+L(0,.6*Math.sin(t*1.6),w),w:t*5.5,wa:1-IO(t,C[4]+3.2,.3),mood:w>.5?2:0,look:[w*Math.sin(t*1.8),0],armL:[-.2,.1,-.3,1]});
  SK2.visible=u<2.4;SK2.position.set(4.6,.22,.0);shot(-1.2,2.4,5.2-u*.1,2.2,1.0,-3,46);gl()}
 else if(s==6){ // hollow the log, coins and the letter go in, close it
  const u=t-C[5];sky(['#f0a070','#ffcf9a','#ffe8c0'],200,900,'#ffd8a0');setL();shore(true);SEA.wave(t);LOG.visible=true;LOG.position.set(.2,.25,.4);LOG.rotation.set(0,0,0);const cl1=IO(t,m(34.6),.4);LOG.plug.visible=cl1>0;LOG.plug.position.y=.22+(1-cl1)*.5;LOG.hole.visible=cl1<1;
  pose(borrow,t,{x:.1,z:-.55,crouch:.85,y:-.18,bend:.35,mood:2,look:[0,-1],hx:.4,armL:[-1.0,.1,-.6,1],armR:[-.9-.25*Math.sin(t*9)*(t<m(32.0)),.05,-.55,1]});
  CN.forEach((c,i)=>{const v=c.userData.v,a=m(32.07)+v[0]*1.5,k=cl((t-a)/.45);c.visible=t>a-.6&&k<1;const y0=1.15+v[1]*.2;c.position.set(.2+(v[2]-.5)*.3,L(y0,.28,k*k),.45+(v[3]-.5)*.1);c.rotation.set(t*4,v[1]*5,0)});
  const sk=IO(t,m(33.89),.6);SCR.visible=t>m(33.6)&&sk<1;SCR.position.set(.2,L(1.0,.3,sk),.42);SCR.rotation.set(0,.3,0);shot(1.3,1.9,3.4-u*.05,.15,.6,0,42);gl();dark=.15}
 else if(s==7){ // night: dua at the shore
  const u=t-C[6];night(t);nightL();shore(true);SEA.wave(t);LOG.visible=true;LOG.position.set(-.55,.22,.25);LOG.rotation.set(0,.3,0);
  pose(borrow,t,{x:.35,z:-.1,ry:P-.75,look:[0,.6],hx:-.25,armL:[-1.25,-.05,-1.05,1],armR:[-1.25,-.05,-1.05,1]});shot(3.4,1.5,3.0+u*.03,.1,1.25,-.6,44);gl();dark=.45}
 else if(s==8){ // the throw, the log floats away in the moonlight
  const u=t-C[7];night(t);nightL();shore(true);SEA.wave(t);const k=cl((u-.5)/1.1);
  pose(borrow,t,{x:.3,z:-.6,ry:P-.5,look:[0,.3],armL:[L(-2.6,-1.2,cl(k*2)),.15,-.3,u>.2?1:0],armR:[L(-2.6,-1.2,cl(k*2)),-.15,-.3,u>.2?1:0],bend:-.1+.25*cl(k*2)});
  if(k<1){const h=handPos(borrow,0);LOG.visible=true;const x=L(h.x+.2,.3,k),z=L(h.z,-6,k),y=L(h.y+.1,0,k)+Math.sin(k*P)*1.6;LOG.position.set(x,y,z);LOG.rotation.set(k*4,0,0)}else floatLog(.3+(u-1.6)*.1,-6-(u-1.6)*.6,t);
  if(u>1.5&&u<2.6)A(1-(u-1.5)/1.1,()=>{for(let i=0;i<20;i++){const r=R(i+9),p=(u-1.5);circ(540+(r()-.5)*260*(1+p),1040-Math.sin(r()*P)*200*p+p*p*240,6+r()*8,'#dff2ff')}});
  shot(3.6,2.1,3.2+u*.1,-.3,.8,-3.5,48);gl();dark=.35}
 else if(s==9){ // the lender waits; a log arrives; he carries it home
  const u=t-C[8];sky(['#5fb0e6','#bfe3ef','#fff1c8'],820,260,'#fff3c0');dayL();shore(false);SEA.wave(t);const arr=IO(t,m(46.36),1.6),pick=IO(t,m(48.08),.8);
  pose(lender,t,{x:.6,z:L(-.6,-1.2,pick),ry:P+.1,mood:arr>.3?1:2,look:[0,-.2-.5*arr],hx:arr*.25,crouch:pick*(1-IO(t,m(49.3),.6))*.5,armL:[-1.1,.1,-.6,pick],armR:[-1.1,-.1,-.6,pick]});
  if(pick<.05)floatLog(L(-1.2,.1,arr),L(-7,-2.4,arr),t,1);else{const hL=handPos(lender,0),hR=handPos(lender,1);LOG.visible=true;LOG.position.set((hL.x+hR.x)/2,(hL.y+hR.y)/2+.08,(hL.z+hR.z)/2-.1);LOG.rotation.set(0,0,0)}
  shot(3.6,1.7,2.0-u*.05,.1,.8,-2.8,48);gl()}
 else if(s==10){ // sawing it open at home: the dinars and the letter
  const u=t-C[9];VR.visible=true;bg('#e9c79a');light(2.5,7,6,0,0,'#ffe0b0',.85,'#fff0dc','#7a5a40',.55,'#e9d2b0',20,60);RM.pane.material.color.set('#9fd8ff');const op=IO(t,m(51.42),.35);
  LH.forEach((h,i)=>{h.visible=true;h.position.set((i?.39:-.39)+(i?1:-1)*op*.25,.9,.45);h.rotation.set(0,0,(i?-1:1)*op*.15)});SAW.visible=op<.2;SAW.position.set(0,1.14-.1*cl(u/1.0),.45+Math.sin(t*11)*.2);SAW.rotation.set(0,P/2,0);
  pose(lender,t,{x:.1,z:-.45,mood:op>.5?1:0,look:[0,-.8],hx:.35-.3*op,armR:[-1.0+.15*Math.sin(t*11)*(1-op),.05,-.4,1],armL:[-.9,.15,-.7,1-op*.5]});
  burst(new THREE.Vector3(0,.95,.5),cl((t-m(51.42))/.6)*(1),t,1.1);SCR.visible=t>m(53.0);SCR.position.set(-.05,.72+Math.max(0,1-(t-m(53.0))*2)*.4,.75);shot(.4,1.95,3.8-u*.06,0,1.15,.2,44);gl();goldGlow(540,1000,op*.7,t)}
 else if(s==11){ // the borrower arrives with another thousand
  const u=t-C[10];VT.visible=true;sky(['#7ab4e0','#cfe6ef','#ffefcf'],820,300,'#fff3c8');dayL();
  pose(borrow,t,{x:L(-3.2,-1.0,IO(t,C[10],2.4)),z:-1.2,ry:.9,w:t*6,wa:1-IO(t,C[10]+2.3,.3),look:[.6,0],armR:[-.6,.05,-.9,1]});const h=handPos(borrow,1);SK.visible=true;SK.position.set(h.x,h.y-.18,h.z+.08);
  pose(lender,t,{x:.6,z:-1.9,ry:-.7,look:[-.6,0],mood:1});shot(.6,1.6,5.2-u*.1,-.3,1.3,-1.6,44);gl()}
 else if(s==12){ // "Allah delivered it for you; go with your dinars, guided"
  const u=t-C[11];VT.visible=true;sky(['#7ab4e0','#cfe6ef','#ffefcf'],820,300,'#fff3c8');dayL();const hs=IO(t,m(58.4),.6);
  pose(borrow,t,{x:-.55,z:-1.2,ry:.7,look:[.6,.1],mood:t>m(60.0)?0:1,armR:[-.6,.05,-.9,1]});const h=handPos(borrow,1);SK.visible=true;SK.position.set(h.x,h.y-.18,h.z+.08);
  pose(lender,t,{x:.55,z:-1.5,ry:-.8,look:[-.6,.1],mood:0,armL:[-1.55,-.25,-.35,hs]});shot(-1.2+u*.08,1.7,3.3,0,1.45,-1.3,44);gl();rays(820,-120,t,.4);rr(250,1700,580,76,38,'#ffdf94');tx('সহিহ বুখারি ২২৯১',540,1740,44,{c:'#3b1a08'})}
 else if(s==13){ // hadith card, Sahih al-Bukhari 2387, over the sea at sunset
  const u=t-C[12];sunset();setL();shore(false);SEA.wave(t);floatLog(.2,-9,t,1);shot(0,2.2,5-u*.05,0,1.2,-10,46);gl();rays(560,700,t,.4,'#ffe0b0');const a=pop(t,C[12]+.1,.5),k2=IO(t,m(68.8),.5);
  g.save();g.translate(540,700);g.scale(.85+.15*a,.85+.15*a);A(cl(a),()=>{g.drawImage(CARD,-490,-500);rr(-260,-515,520,84,42,'#1d6f63');tx('নবীজি ﷺ বলেছেন',0,-472,48,{c:'#fff'});
   tx('مَنْ أَخَذَ أَمْوَالَ النَّاسِ يُرِيدُ أَدَاءَهَا أَدَّى اللَّهُ عَنْهُ ،\nوَمَنْ أَخَذَ يُرِيدُ إِتْلَافَهَا أَتْلَفَهُ اللَّهُ',0,-300,48,{f:AR,c:'#5a3410',dir:'rtl',lh:1.7});
   tx('যে ফেরত দেওয়ার নিয়তে\nমানুষের সম্পদ নেয়,\nআল্লাহ তার পক্ষ থেকে আদায় করে দেন।',0,-40,52,{c:'#163f33',lh:1.32,a:1});
   tx('আর যে নষ্ট করার নিয়তে নেয়,\nআল্লাহ তাকে ধ্বংস করে দেন।',0,200,52,{c:'#8a2414',lh:1.32,a:.25+.75*k2});tx('সহিহ বুখারি ২৩৮৭',0,365,46,{c:'#8a4b12'})});g.restore()}
 else{ // today: an imagined man ignores the lender's call
  const u=t-C[13];VR.visible=true;TB.visible=true;bg('#d9b48a');light(2.5,7,6,0,0,'#ffd08a',.8,'#ffd9b0','#5a3040',.48,'#5a3a40',20,60);RM.pane.material.color.set('#1b2f66');PH.visible=true;PH.position.set(.35,.68,.55);const ring=t<m(75.3),flip=IO(t,m(74.4),.4);PH.rotation.set(0,0,flip*P);PH.scr.material.color.set(ring&&Math.sin(t*12)>0?'#9fe8ff':'#4fa8d8');
  pose(today,t,{x:-.45,z:-.25,ry:.35,mood:flip>.5?3:2,look:[flip>.5?-.8:.6,-.7],hy:flip>.5?-.4:0,armR:[-.95,.0,-.6,flip*(1-IO(t,m(75.0),.4))]});shot(.5,1.9,4.3-u*.08,0,1.15,0,44);gl();
  const p=new THREE.Vector3();PH.getWorldPosition(p);p.project(CAM);const X=(p.x+1)*540,Y=(1-p.y)*960;if(ring){for(let i=0;i<3;i++){const ph=(t*1.6+i/3)%1;A(1-ph,()=>{g.beginPath();g.arc(X,Y,40+ph*120,0,T2);g.strokeStyle='#7fe0ff';g.lineWidth=6;g.stroke()})}A(1,()=>{rr(X-210,Y-262,420,104,52,'#1f2430');tx('পাওনাদার কলিং…',X,Y-210,46,{c:'#9fe8ff'})})}
  rr(320,1700,440,70,35,'#ffdf94');tx('কল্পনা করুন',540,1736,40,{c:'#3b1a08'});dark=.35}
 if(dark)A(dark,()=>g.drawImage(vig,0,0));
 capsT(t,CAPS);iris(t,C,'#140c1c')}
