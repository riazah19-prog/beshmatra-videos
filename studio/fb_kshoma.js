const W=1080,H=1920,DUR=46,FONT="'Hind Siliguri'",AR="Amiri";
const INK='#173a2a';
const CAPS=[[-1,'কেউ কি আপনাকে\nকষ্ট দিয়েছে?'],[2.15,'কথা দিয়ে,\nবা কাজ দিয়ে?'],[4.62,'মনটা কি এখনো\nভারী হয়ে আছে?'],[7.06,'সূরা আন-নূরে\nআল্লাহ বলেন,'],[9.4,'তারা যেন ক্ষমা করে,\nআর দোষ উপেক্ষা করে।'],[12.85,'তোমরা কি চাও না,\nআল্লাহ তোমাদের\nক্ষমা করুন?'],[16.33,'আর সূরা আলে ইমরানে\nআল্লাহ বলেন,'],[18.99,'যারা রাগ সংবরণ করে,\nআর মানুষকে\nক্ষমা করে,'],[22.74,'আল্লাহ সৎকর্মশীলদের\nভালোবাসেন।'],[25.24,'আমরা সবাই,\nআল্লাহর ক্ষমা চাই।'],[27.79,'তাহলে আমরাও,\nঅন্যকে একটু\nক্ষমা করতে শিখি।'],[31.13,'ক্ষমা করা মানে,\nদুর্বলতা নয়।'],[33.51,'আজ কাউকে,\nমন থেকে\nক্ষমা করে দিন।'],[36.49,'আর নিজের জন্যও,\nআল্লাহর কাছে\nক্ষমা চান।'],[39.76,'ক্ষমা করা কি\nআপনার কাছে\nকঠিন মনে হয়?'],[42.97,'কমেন্টে লিখুন।']];
const q=R(2212),rain=[...Array(420)].map(()=>[q()*W,q()*H,q(),q()]),rows=[...Array(9)].map((_,i)=>i),trees=[...Array(9)].map((_,i)=>[60+i*125+q()*40,q(),q()]),clouds=[...Array(9)].map(()=>[q()*1600,80+q()*520,.8+q()*.9,q()]),rip=[...Array(30)].map(()=>[q()*W,1560+q()*330,q()*3,q()]),birds=[...Array(6)].map(()=>[q()*700,q()*220,q()*9]),lil=[...Array(9)].map(()=>[60+q()*960,1620+q()*250,q()]);
function cloud(x,y,s,c){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=c;g.beginPath();for(const p of[[-120,10,50],[-60,-22,66],[16,-38,80],[86,-10,60],[136,14,42]]){g.moveTo(p[0]+p[2],p[1]);g.arc(p[0],p[1],p[2],0,T2)}g.rect(-160,8,330,50);g.fill();g.restore()}
// a hill covered with rows of tea bushes
function hill(y0,amp,ph,c1,c2,rowc,n,t){const f=x=>y0-amp*Math.sin(x/340+ph)-amp*.35*Math.sin(x/150+ph*2);g.beginPath();g.moveTo(-10,H+10);for(let x=-10;x<=W+10;x+=10)g.lineTo(x,f(x));g.lineTo(W+10,H+10);g.closePath();g.fillStyle=lin(c1,c2,y0-amp*1.4,y0+380);g.fill();
 g.save();g.clip();for(let r=0;r<n;r++){const dy=24+r*(30+r*5);g.beginPath();for(let x=-10;x<=W+10;x+=10){const y=f(x)+dy+Math.sin(x/60+r)*3;x<0?g.moveTo(x,y):g.lineTo(x,y)}g.strokeStyle=rowc;g.lineWidth=8+r*2.2;g.stroke()}g.restore();return f}
function shade(x,y,s,c,t){g.save();g.translate(x,y);g.scale(s,s);line([[0,0],[2,-210]],c,10);const sw=Math.sin(t*.8+x)*5;g.beginPath();g.ellipse(sw,-225,110,26,0,0,T2);g.fillStyle=c;g.fill();g.beginPath();g.ellipse(sw*.7,-196,80,18,0,0,T2);g.fill();g.restore()}
function lily(x,y,s,c,k){g.save();g.translate(x,y);g.scale(s,s*.45);g.beginPath();g.arc(0,0,48,.25,T2-.25);g.lineTo(0,0);g.closePath();g.fillStyle=c;g.fill();g.restore();if(k>0){g.save();g.translate(x+6,y-10);g.scale(k*s,k*s);for(let j=0;j<7;j++){g.save();g.rotate(-1.2+j*.4);g.beginPath();g.ellipse(0,-22,9,24,0,0,T2);g.fillStyle=j%2?'#ffffff':'#ffd6e6';g.fill();g.restore()}circ(0,-6,8,'#ffcf3a');g.restore()}}
function draw(t){
 const cr=IO(t,9,14),gd=IO(t,30,14);// clearing, then golden evening
 const rn=1-IO(t,8,12);
 g.fillStyle=lin(mix(mix('#5b6f8e','#4fa3dd',cr),'#5a8fd0',gd),mix(mix('#9fb0bd','#c9ecf4',cr),'#ffd9a0',gd),0,1150);g.fillRect(0,0,W,1200);
 // sun breaking through
 const sx=760,sy=L(430,560,gd);A(cr,()=>{glow(sx,sy,620,gd>.3?'#ffe2a0':'#fff6d0',.9);circ(sx,sy,86,mix('#fffdf0','#fff1c8',gd))});
 // rainbow after "Allah loves"
 const rb=IO(t,22.8,3.5)*(1-.35*gd);A(rb*.8,()=>{['#ff5a5a','#ff9f3a','#ffe14a','#5fd36a','#3fa3ff','#6a5cff','#b45cff'].forEach((c,i)=>{g.beginPath();g.arc(560,1320,880-i*30,P*1.02,P*1.98);g.strokeStyle=c;g.lineWidth=30;g.stroke()})});
 for(const c of clouds){const dark=mix('#6f7f93','#ffffff',cr);A(1,()=>cloud(((c[0]+t*(10+c[3]*14))%1700)-250,c[1]-cr*60,c[2]*L(1.25,1,cr),mix(dark,'#ffe7d6',gd*.7)))}
 for(const b of birds){if(t<19)break;const k=E(t,19,2);const x=((b[0]+t*55)%1500)-180,y=520+b[1]+Math.sin(t+b[2])*12,f=Math.sin(t*6+b[2])*13;A(k,()=>line([[x-24,y-f],[x,y],[x+24,y-f]],'#ffffff',6))}
 // far hills -> near hills with tea rows
 hill(1080,70,.6,mix('#5f7d86','#6fa7b0',cr),mix('#6f8f8a','#8cc0a8',cr),mix('#6a8a86','#86bba4',cr)+'88',4,t);
 for(const tr of trees.slice(0,5))shade(tr[0]*.95,1100+tr[1]*30,.55,mix('#4f6a6a','#5c8f80',cr),t);
 hill(1250,80,2.3,mix('#3f6b4f','#3f9a52',cr),mix('#2f5a3c','#2e7c3e',cr),mix('#4f8060','#5fbf5a',cr),6,t);
 for(const tr of trees.slice(4))shade(tr[0],1265+tr[1]*40,.8,mix('#2f4f3a','#2d6a3a',cr),t);
 const fy=hill(1440,50,4.1,mix('#2e5a3a','#3a8f3c',cr),mix('#23452e','#2a6f30',cr),mix('#3f7350','#6fcf54',cr),5,t);
 // pond
 g.fillStyle=lin(mix('#6f8798','#8fd3ea',cr),mix('#4f6a7c','#3d9cc4',cr),1560,H);g.beginPath();g.moveTo(-10,1610);g.quadraticCurveTo(540,1540,1090,1610);g.lineTo(1090,H+10);g.lineTo(-10,H+10);g.fill();
 A(.35+.3*gd,()=>{for(let i=0;i<16;i++){const y=1630+i*18,x=sx+Math.sin(i*1.7+t)*30;line([[x-40-i*6,y],[x+40+i*6,y]],gd>.3?'#ffe6a8':'#ffffff',4)}});
 for(const r of rip){const u=((t*(.7+r[3])+r[2])%1.2)/1.2,a=(1-u)*L(.7,.15,cr);if(a>.03){g.save();g.globalAlpha=a;g.beginPath();g.ellipse(r[0],r[1],u*60,u*16,0,0,T2);g.strokeStyle='#ffffff';g.lineWidth=3;g.stroke();g.restore()}}
 lil.forEach((l,i)=>lily(l[0]+Math.sin(t*.6+i)*4,l[1],.9+l[2]*.5,mix('#3f6f4a','#3aa64a',cr),i%2?pop(t,24+i*.5,.8):0));
 // rain
 if(rn>0.01)A(rn,()=>{g.strokeStyle='#e6eef8aa';g.lineWidth=3;g.beginPath();for(const d of rain){const y=(d[1]+t*(1500+d[2]*700))%(H+200)-100,x=(d[0]+y*.18)%W;g.moveTo(x,y);g.lineTo(x+9,y+42+d[3]*20)}g.stroke()});
 // verse cards
 const vy=400,ar=(a,b,s,ref,z)=>A(win(t,a,b,.5),()=>{glow(540,vy,560,'#0f2a20',.42);tx(s,540,vy,z,{f:AR,c:'#fffdf2',dir:'rtl',lh:1.7,st:INK+'ee',sw:10});tx(ref,540,vy+(s.split('\n').length>2?255:225),46,{c:'#fff0b0',st:INK+'ee',sw:11})});
 ar(9.3,16.2,'وَلۡيَعۡفُواْ وَلۡيَصۡفَحُوٓاْۗ\nأَلَا تُحِبُّونَ أَن يَغۡفِرَ ٱللَّهُ لَكُمۡۚ','সূরা আন-নূর ২৪ : ২২ (অংশ)',84);
 ar(18.9,25.1,'وَٱلۡكَٰظِمِينَ ٱلۡغَيۡظَ\nوَٱلۡعَافِينَ عَنِ ٱلنَّاسِۗ\nوَٱللَّهُ يُحِبُّ ٱلۡمُحۡسِنِينَ','সূরা আলে ইমরান ৩ : ১৩৪ (অংশ)',74);
 const c=cap(t);if(c){const k=t<.2?1:E(t,c[0]-.06,.4),n=c[1].split('\n').length,z=n>2?74:82;tx(c[1],540,890+14*(1-k),z,{a:k,st:INK+'f2',sw:20,lh:1.42})}
 if(t>43.1){const p=pop(t,43.2,.5);g.save();g.translate(540,1110);g.scale(p,p);rr(-250,-60,500,120,60,'#ffffff');tx('শেয়ার করুন',0,4,58,{c:'#1f6a3a'});g.restore()}
}
