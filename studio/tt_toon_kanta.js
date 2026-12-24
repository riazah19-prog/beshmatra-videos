// The man who moved the thorny branch (Sahih al-Bukhari 2472, Sahih Muslim 1914). First video in the 3D cartoon style.
const DUR=62.4,INS=[[6.96,.8],[9.43,1],[13.35,1.3],[15.35,1.5],[17.45,2],[23.3,3.5],[30.5,.7],[36.55,.6],[42.3,.8]];
const CAPS=[[0,'রাস্তা থেকে একটা\n*কাঁটার ডাল* সরালেন,',430,104],[2.62,'আর আল্লাহ তাঁকে\n*ক্ষমা* করে দিলেন!',430,104],[4.67,'ঘটনাটা *সহিহ বুখারির*\nহাদিসে আছে।'],[7.2,'একজন মানুষ পথ দিয়ে\nহেঁটে যাচ্ছিলেন।'],[9.55,'হঠাৎ দেখলেন,'],[10.87,'পথের উপর পড়ে আছে\n*কাঁটাওয়ালা একটি ডাল!*',250],[13.64,'তিনি পাশ কাটিয়ে\n*চলে গেলেন না।*'],[15.58,'ডালটা পথ থেকে\n*সরিয়ে দিলেন।*'],[17.7,'কাজটা দেখতে\nখুবই *ছোট।*'],[19.3,''],[23.5,'এবার নিজেদের\nকথা ভাবুন।'],[25.2,'রাস্তায় একটা *ইট*\nপড়ে আছে।',330],[26.85,'একটা *কলার খোসা*\nপড়ে আছে।',300],[28.9,'আমরা কি দেখেও\n*চলে যাই?*',300],[30.8,'হয়তো একটু পরেই,',380],[32.24,'একটা *শিশু* সেখানে\nহোঁচট খাবে।',380],[34.46,'একজন *বৃদ্ধ* মানুষ\nব্যথা পাবেন।',300],[36.74,'আপনি সরিয়ে দিলে,'],[38.17,'তারা জানবেও না,'],[39.54,'কে তাদের\n*বাঁচিয়েছে।*'],[41.08,'কিন্তু *আল্লাহ জানেন।*'],[42.64,'তাই কোনো ভালো কাজকে\n*ছোট ভাববেন না।*'],[45.19,'আজ আপনি কোন ছোট\n*ভালো কাজটা* করবেন?'],[47.64,'*কমেন্টে লিখুন।*']].map(c=>[c[0]+INS.reduce((a,i)=>a+(c[0]>i[0]?i[1]:0),0),...c.slice(1)]);
const V1=G(SC),V2=G(SC);
// --- village lane
const f1=z=>z<-6?Math.pow((-z-6)*.12,2)*.9:0;ground(V1,{f:f1,seed:4});
const TR=[tree(V1,-3.4,-3.5,1.25,2),tree(V1,3.9,-7,1.5,5),tree(V1,-5.2,-11,1.7,8),tree(V1,5.6,1.2,1.35,9),tree(V1,-4.6,3.6,1.1,3),tree(V1,9,-16,2,11),tree(V1,-9,-19,2.1,13),palm(V1,3.1,-2.6,1.15,3),palm(V1,-3.3,-8.2,1.35,6),palm(V1,7.4,-12,1.5,4),palm(V1,-6.8,-2,1.3,8)];
hut(V1,-6.2,-6.6,.75);hut(V1,6.9,-5.6,-.8,{wall:'#d9a06b',roof:'#b57b35',door:'#a4472f'});hut(V1,-7.5,-15.5,.5,{wall:'#ecc592'});fence(V1,2.5,-1.5,2.8);fence(V1,-2.55,-7,-3.6);
[[2.3,-3.4,1.2],[-2.3,-.6,1],[-2.7,1.4,1.5],[2.2,3.6,.8]].forEach((a,i)=>rock(V1,...a,i+1));
[[-22,-46,24,10,'#7fae62'],[18,-50,28,13,'#8ab86c'],[0,-60,40,17,'#9cc58a'],[-42,-58,26,15,'#93bd80']].forEach(a=>hill(V1,...a));
const CLD=[cloud3(SC,-12,17,-50,2.6,3),cloud3(SC,13,21,-55,3,5),cloud3(SC,2,26,-60,2.4,8)];
// --- today's bazaar road
ground(V2,{f:z=>0,rw:1.9,road:'#a8a39b',edge:'#cbb58e',rut:'#b4afa7',g1:'#9cc25a',g2:'#7fb04b',seed:9});
for(let z=-40;z<8;z+=2.4)M(new THREE.BoxGeometry(.12,.012,1.1),'#f5efe0',V2,0,.045,z,{sh:0});
function shop(x,z,ry,wall,aw,n){const u=G(V2);u.position.set(x,0,z);u.rotation.y=ry;M(new THREE.BoxGeometry(3.2,2.5,2.4),wall,u,0,1.25,0,{ink:.025});M(new THREE.BoxGeometry(3.5,.2,2.7),mix(wall,'#5a3a28',.35),u,0,2.58,0,{ink:.02});M(new THREE.BoxGeometry(2.4,1.35,.1),'#4a3324',u,0,.98,1.19);
 for(let i=0;i<8;i++)M(new THREE.BoxGeometry(.4,.05,.95),i%2?'#fff4dd':aw,u,-1.4+i*.4,1.92,1.6,{r:[.42,0,0]});M(new THREE.BoxGeometry(2.7,.5,.7),'#a86f3d',u,0,.3,1.55,{ink:.02});const r=R(n);for(let i=0;i<16;i++)M(sph(.12,12,9),['#ff8a2a','#e8392f','#8cc63e','#ffd02e'][(i/4)|0],u,-1.15+(i%8)*.33,.63+(i>7?.13:0),1.42+(i>7?.05:.25),{ink:.01});return u}
shop(-4.9,-4.6,.95,'#f0c48a','#e0533d',2);shop(5,-6.4,-.95,'#9fd0c8','#f0a02e',4);shop(-5.4,-10.6,.9,'#e9a7a0','#3e8fb0',7);shop(5.6,-13,-.9,'#f2d98f','#5aa05a',9);
const TR2=[tree(V2,-4,.9,1.2,21),tree(V2,4.6,.2,1.3,23),tree(V2,-8,-16,2,25),tree(V2,8.6,-18,2.1,27),palm(V2,-7.6,-7.5,1.5,14),palm(V2,7.8,-9.5,1.55,16)];
for(const[x,z]of[[-2.6,-7.6],[2.6,-3.2],[-2.6,-16],[2.6,-12]]){M(cyl(.05,.07,3.4,8),'#4f5a63',V2,x,1.7,z,{ink:.012});M(sph(.2,14,10),'#fff0b0',V2,x,3.45,z,{ink:.012})}
[[-24,-48,26,11,'#a9c489'],[20,-52,30,13,'#b4cc96'],[0,-62,44,17,'#c4d6ac']].forEach(a=>hill(V2,...a));
// --- people (invented, ordinary villagers)
const man=person({skin:'#c78755',kurta:'#2f8f9d',trim:'#f3d27a',pants:'#f4ead6',beard:'#3a2115',cap:'#fff8ea'});
const guy=person({skin:'#b87a4c',kurta:'#e2703a',trim:'#fff0cf',pants:'#4b5d7a',hair:'#1e120c',s:.98,scarf:0});
const kid=person({skin:'#cf9363',kurta:'#f5c531',trim:'#d94f3d',pants:'#3f77b5',hair:'#1e120c',s:.64,kid:1});
const old=person({skin:'#c58e63',kurta:'#a9c7a0',trim:'#ffffff',pants:'#efe6d2',beard:'#f6f3ec',hair:'#e9e5dc',cap:'#7a4f8f',s:.95,vest:'#8a6a4a'});
const stick=G(old.arms[1].f);M(cyl(.024,.024,1.25,8),'#7b4a26',stick,0,-.62,.05,{ink:.009});M(new THREE.TorusGeometry(.07,.024,8,14,P),'#7b4a26',stick,.0,.0,-.02,{r:[0,P/2,0]});stick.position.y=-.27;
const wheel=G(kid.arms[1].f);wheel.position.set(0,-.3,.03);M(cyl(.016,.016,.9,6),'#c98f4a',wheel,0,.0,.4,{r:[P/2,0,0]});const vane=G(wheel);vane.position.z=.86;for(let i=0;i<4;i++){const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(.34,.05);s.lineTo(.2,.26);s.closePath();const m=M(new THREE.ShapeGeometry(s),mat(['#e8392f','#2f8fd0','#57b04a','#ff8a2a'][i],{side:THREE.DoubleSide}),vane);m.rotation.z=i*P/2}
const br=thorn(SC),bk=brick(SC),pl=peel(SC);
const MO=[...Array(34)].map((_,i)=>{const r=R(i+50);return[r(),r(),r(),r()]});
function sparkle(t,a,c='#fff1a8'){if(a<=0)return;g.save();g.globalCompositeOperation='screen';for(const p of MO){const y=1750-((p[1]*1700+t*(40+p[2]*70))%1700),x=p[0]*W+Math.sin(t*.8+p[3]*9)*46,s=5+p[2]*8;glow(x,y,s*4,c,a*(.5+.4*Math.sin(t*2+p[3]*20)));circ(x,y,s*.45,'#fffbe0')}g.restore()}
const CRD=mk(960,760,x=>{x.translate(30,30);x.shadowColor='#00000077';x.shadowBlur=30;x.shadowOffsetY=10;const l=x.createLinearGradient(0,0,0,700);l.addColorStop(0,'#fffaf0');l.addColorStop(1,'#ffe9bd');x.fillStyle=l;x.beginPath();x.roundRect(0,0,900,690,54);x.fill();x.shadowColor='transparent';x.strokeStyle='#d79a2b';x.lineWidth=9;x.beginPath();x.roundRect(16,16,868,658,42);x.stroke();x.lineWidth=2.5;x.beginPath();x.roundRect(32,32,836,626,32);x.stroke()});
function hadith(t){const a=E(t,26.1,.5)*cl((33.35-t)/.3);if(a<=0)return;A(a,()=>{const y=130+(1-pop(t,26.1,.6))*-60;g.drawImage(CRD,60,y);const X=540;rr(X-250,y+4,500,84,42,'#1d6f63');tx('নবীজি ﷺ বলেছেন',X,y+48,46,{c:'#fff'});
 tx('“এক ব্যক্তি পথ চলার সময়\nপথে একটি কাঁটাযুক্ত ডাল\nদেখে তা সরিয়ে দিল।',X,y+232,62,{c:'#40210c',lh:1.3});A(E(t,27.2,.4),()=>tx('আল্লাহ তার কাজের কদর\nকরলেন এবং তাকে\nক্ষমা করে দিলেন।”',X,y+478,62,{c:'#0f6a58',lh:1.3}));tx('সহিহ বুখারি ২৪৭২ • সহিহ মুসলিম ১৯১৪',X,y+650,38,{c:'#8a4b12'})})}
const hide=()=>{for(const o of[man.u,guy.u,kid.u,old.u,br,bk,pl])o.visible=false};
const CUTS=[7.95,12.45,24.15,33.45,41.45,48,54.6];
function draw(t){hide();const v1=t<33.45;V1.visible=v1;V2.visible=!v1;CLD.forEach((c,i)=>c.position.x=[-12,13,2][i]+t*.09);
 [...TR,...TR2].forEach((q,i)=>{q.crown.rotation.z=Math.sin(t*.9+i)*.025;q.crown.rotation.x=Math.cos(t*.7+i)*.02});
 let ray=0,sp=0,sx=800,sy=330;
 if(v1){br.visible=true;br.position.set(0,.02,.2);br.rotation.set(0,.25,0);
  const D=IO(t,24,3);light(L(6,3,D),9,L(-6,-1,D),0,0,L(0,1,D)>.5?'#fff0c0':'#fff0cc',L(.85,1,D),'#fff6e2','#a08a55',.62,'#ffdfae');
  if(t<7.95){ // opening: walks toward us, branch in front
   const z=-9.2+t*.72,w=t*6;pose(man,t,{x:f1(z),z,ry:0,w,wa:1,look:[0,.1]});br.position.z=.9;shot(.9-t*.05,1.25+t*.02,5.5-t*.1,0,1.75,-2.5,46);sx=770;sy=640}
  else if(t<12.45){ // side tracking walk, then stops, surprised
   const u=t-7.95,z=-5.6+Math.min(u,3.5)*1.15,st=cl((u-3.3)/.3);pose(man,t,{x:0,z,w:u*6.6,wa:1-st,look:[0,-.9*st+.1],mood:st>.6?1:0,hx:.22*st,armR:[-1.2,.35,-1.5,st*.0]});shot(2.9-u*.12,1.45,z+3.5,-.05,1.18,z+.15,40);sx=250;sy=420}
  else if(t<16.6){ // branch close up with him behind
   const u=t-12.45;pose(man,t,{x:0,z:-1.35,look:[0,-1],mood:t<15?1:2,hx:.32,bend:.12*IO(t,13,.8)});br.position.set(0,.02,.35);shot(-1.15+u*.22,.62+u*.05,3.5-u*.1,.02,.98,-.5,44);sx=820;sy=360}
  else if(t<24.15){ // bends, lifts, carries to the side
   const dn=IO(t,17.3,.9)*(1-IO(t,18.6,.8)),ca=IO(t,18.5,.6),go=IO(t,19.6,2),pt=IO(t,21.5,.8)*(1-IO(t,22.7,.7)),rel=t>22.25,tr=IO(t,19.3,.5)*(1-IO(t,22.8,.7));
   const x=go*2.25,z=-.72+go*.1,b=Math.max(dn,pt),hold=t>18.15&&!rel;
   pose(man,t,{x,z,ry:tr*1.25,w:(t-19.6)*7,wa:go>0&&go<1?.75:0,bend:b*.95,crouch:b*.8,armL:[L(-.95,-1.15,1-b),.02,-.5,Math.max(cl((t-17.3)/.5)*(1-cl((t-22.5)/.5)),0)],armR:[L(-.95,-1.15,1-b),.02,-.5,Math.max(cl((t-17.3)/.5)*(1-cl((t-22.5)/.5)),0)],look:[0,t>23?.2:-.7],mood:0,hx:.1});
   const fy=tr*1.25,ho=.78,hx=x+Math.sin(fy)*ho,hz=z+Math.cos(fy)*ho,hy=.03+.93*(ca)*(1-pt);
   if(rel)br.position.set(2.25+Math.sin(1.25)*.78,.03,-.62+Math.cos(1.25)*.78);else if(hold)br.position.set(hx,hy,hz);else br.position.set(0,.02,.06);br.rotation.y=.25*(1-ca)+(rel?1.25:fy);
   shot(L(-1.3,.2,go),1.55,L(4.7,5.5,go),L(0,1.75,go),.98,-.2,L(42,45,go));sx=300;sy=330}
  else{ // light falls on him
   const u=t-24.15,k=IO(t,25.6,1);br.position.set(2.9,.03,-.7);br.rotation.y=1.5;pose(man,t,{x:0,z:-.8,look:[0,.9*k],hx:-.24*k,armL:[-.62,-.1,-1.5,IO(t,27.6,.9)],armR:[-.62,-.1,-1.5,IO(t,27.6,.9)]});shot(.25-u*.03,1.5,4.9-u*.05,0,L(1.6,2.35,k),-.8,44);ray=IO(t,25.6,1.4);sp=ray;sx=540;sy=60}
 }else{const D=IO(t,53,3);light(-5,L(9,6,D),4,0,0,mix('#fffbe8','#ffd59a',D),.88,'#eef8ff','#9aa070',.66,mix('#dcefee','#ffd3a0',D));sx=260;sy=360;bk.position.set(.15,.03,.5);bk.rotation.y=.4;pl.position.set(-.75,.03,1.35);
  const vs=()=>{bk.visible=pl.visible=true};
  if(t<41.45){vs();if(t<36.9){const u=t-33.45;pose(guy,t,{x:-.75,z:-6.4+u*1.05,w:u*6.2,wa:1,armR:[-1.15,.1,-1.35,1],look:[.4,-.9],hx:.25});shot(1.05-u*.1,L(1.5,.85,IO(t,34.9,.9)),L(5.6,4.1,IO(t,34.9,.9)),.1,L(1.5,.95,IO(t,34.9,.9)),-1.2,44)}
   else if(t<38.95){const u=t-36.9;pose(guy,t,{x:-.95,z:-2.8+u*.75,w:u*6.2,wa:1,armR:[-1.15,.1,-1.35,1],look:[.4,-.9],hx:.25});shot(-.35,.72,4.35-u*.12,-.62,.88,0,40)}
   else{const u=t-38.95;pose(guy,t,{x:-1.25,z:-1.2+u*1.1,w:u*6.2,wa:1,ry:.1,armR:[-1.15,.1,-1.35,1],look:[.4,-.9],hx:.25});shot(1.7,1.4,4.9,-.35,1.05,.1,44)}}
  else if(t<48){vs();if(t<45.2){const u=t-41.45;vane.rotation.z=t*9;pose(kid,t,{x:.15,z:-6.6+u*1.25,w:u*9,wa:1,armR:[-1.5,.15,-.2,1],look:[.7,.4],hy:.12});shot(1.0,.75,3.6,.1,.92,-1.4,42)}
   else{const u=t-45.2;pose(old,t,{x:-.55,z:-1.9+u*.42,w:u*4,wa:.55,bend:.16,armR:[-.55,.12,-.42,1],look:[0,.1],mood:0});shot(1.1-u*.08,1.05,4.3,-.35,1.1,-.6,42)}}
  else if(t<54.6){const ph=t<50.6?0:1; if(!ph){const b=IO(t,48.1,.5)*(1-IO(t,49.1,.6)),ca=t>48.75,go=IO(t,49.2,1.3);pose(guy,t,{x:.15+go*1.9,z:-.35,ry:IO(t,49,.4)*1.3,w:t*7,wa:go>0&&go<1?.8:0,bend:b*.95,crouch:b*.8,armL:[-1.1,.0,-.6,1],armR:[-1.1,.0,-.6,1],look:[0,-.5]});const y=IO(t,49,.4)*1.3;bk.visible=true;if(ca)bk.position.set(guy.u.position.x+Math.sin(y)*.72,.04+.78*(1-b),-.35+Math.cos(y)*.72);else bk.position.set(.15,.03,.36);shot(-1.2,1.4,4.8,.7,1.05,-.2,43)}
   else{const u=t-50.6;bk.visible=true;bk.position.set(2.75,.05,-.2);vane.rotation.z=t*9;pose(guy,t,{x:1.95,z:-1.1,ry:-.5,look:[-.6,.1],hy:-.1});pose(kid,t,{x:.35-u*.05,z:-4.6+u*1.3,w:u*9,wa:1,armR:[-1.5,.15,-.2,1]});pose(old,t,{x:-1,z:-3+u*.4,w:u*4,wa:.55,bend:.14,armR:[-.55,.12,-.42,1]});shot(.35,1.45,7.0-u*.1,.45,1.25,-1,46)}
   ray=IO(t,52.2,1)*.7;sp=ray}
  else{const u=t-54.6;vane.rotation.z=t*5;pose(guy,t,{x:.0,z:-.7,armR:[-2.5-.25*Math.sin(t*6),.45,-.5,IO(t,57.6,.5)],look:[0,.1]});pose(kid,t,{x:.98,z:-.25,ry:-.18,armR:[-1.5,.15,-.5,1],y:Math.abs(Math.sin(t*4))*.07});pose(old,t,{x:-1.05,z:-.75,ry:.2,bend:.08,armR:[-.55,.12,-.42,1]});shot(0,1.5,7.3-u*.07,0,1.5,-.8,44);ray=.5;sp=.6}}
 const D2=IO(t,53,3),D1=IO(t,24,3);
 if(v1)sky([mix('#5aa9dc','#4f8fd0',D1),mix('#a9d9e6','#ffd48a',D1),'#ffe2ad','#ffd9a0'],sx,sy,'#fff0b0',1);else sky([mix('#58b2e8','#5b7fc4',D2),mix('#a8dcf2','#ffae7a',D2),mix('#dff2ee','#ffd9a0',D2)],sx,sy,'#fff3c0',.85);
 gl();rays(540,-140,t,ray);sparkle(t,sp);
 hadith(t);capsT(t,CAPS);
 iris(t,CUTS.map(c=>c))}
