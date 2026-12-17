const W=1080,H=1920,DUR=44.6,FONT="'Baloo Da 2'";
const Y='#ffd23f',CO='#ff6b57',CY='#4fd8ee',IN='#1d1147';
const CAPS=[[0,'এই ৩টি তথ্য শুনলে\nআপনি অবাক হবেন!'],[3.01,'আর শেষেরটা\nসবচেয়ে অদ্ভুত।'],[6.24,'অক্টোপাসের হৃৎপিণ্ড\nএকটা নয়,'],[8.38,'তিনটা!'],[9.63,'আর তার রক্ত\nলাল নয়,'],[11.26,'নীল!'],[12.24,'কারণ, তার রক্তে\nলোহার বদলে আছে তামা।'],[16.32,'বজ্রপাত তার চারপাশের\nবাতাসকে'],[17.9,'এত গরম\nকরতে পারে,'],[19.3,'যা সূর্যের পৃষ্ঠের চেয়েও\nপ্রায় ৫ গুণ বেশি!'],[23.9,'শুক্র গ্রহে এক দিন,\nএক বছরের চেয়েও বড়!'],[27.48,'নিজের অক্ষে একবার ঘুরতে\nলাগে ২৪৩ দিন।'],[30.46,'অথচ সূর্যকে ঘুরে আসতে\nমাত্র ২২৫ দিন।'],[34.6,'আর সেখানে সূর্য ওঠে'],[36.42,'পশ্চিম দিকে!'],[37.73,'কোনটা আপনি\nআগে জানতেন?'],[39.42,'কমেন্টে লিখুন।'],[40.44,'এমন আরও তথ্যের জন্য'],[42.6,'ফলো করুন।']];
const q0=R(5),bub=[...Array(40)].map(()=>[q0()*W,q0()*H,6+q0()*20,.4+q0()]);const st=[...Array(150)].map(()=>[q0()*W,q0()*H,.8+q0()*2.4,q0()*9]);
function octo(x,y,s,t,ray,blue){g.save();g.translate(x,y);g.scale(s,s);const c=mix(CO,'#7d4fd6',ray*.75),dk=mix('#d94b42','#5b35ad',ray*.75);
 for(let i=0;i<8;i++){const k=i-3.5,o=i%2;for(let j=0;j<=46;j++){const u=j/46,a=k*.36;const px=k*34+Math.sin(a)*u*330+Math.sin(t*2.2+i*.9+u*5)*62*u,py=90+Math.cos(a)*u*330+Math.cos(t*1.7+i+u*4)*34*u;circ(px,py,44*(1-u)+7,o?dk:c)}}
 g.beginPath();g.ellipse(0,-120,190,225+6*Math.sin(t*3),0,0,T2);g.fillStyle=c;g.fill();g.beginPath();g.ellipse(0,40,150,110,0,0,T2);g.fill();
 A(.35,()=>{g.beginPath();g.ellipse(-80,-230,46,70,.5,0,T2);g.fillStyle='#fff';g.fill()});
 for(const e of[-1,1]){circ(e*72,38,44,'#fff');const bl=(t%3.1)<.12?.1:1;g.save();g.translate(e*72+5*Math.sin(t),42);g.scale(1,bl);circ(0,0,24,IN);circ(8,-8,8,'#fff');g.restore()}
 g.beginPath();g.arc(0,82,26,.2,P-.2);g.strokeStyle=IN;g.lineWidth=9;g.lineCap='round';g.stroke();g.restore()}
function num(n,t,a,b){const k=win(t,a,b,.25);A(k,()=>{const s=pop(t,a,.45);rr(540-95*s,205-95*s,190*s,190*s,56*s,Y);tx(n,540,216,150,{c:IN,s})})}
function venus(x,y,r,rot){g.save();g.beginPath();g.arc(x,y,r,0,T2);g.clip();g.fillStyle='#e8b25c';g.fillRect(x-r,y-r,r*2,r*2);for(let i=-4;i<=4;i++){g.beginPath();for(let xx=-r;xx<=r;xx+=10)g.lineTo(x+xx,y+i*r*.26+Math.sin(xx/r*4+i*2+rot)*r*.07);g.strokeStyle=i%2?'#f6d693':'#c98539';g.lineWidth=r*.1;g.stroke()}const q=g.createRadialGradient(x-r*.4,y-r*.4,r*.2,x,y,r*1.1);q.addColorStop(0,'#fff3');q.addColorStop(1,'#4a1b1b99');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);g.restore()}
function sun(x,y,r,t){glow(x,y,r*2.6,'#ffb32e88');g.save();g.translate(x,y);g.rotate(t*.2);g.beginPath();for(let i=0;i<32;i++){const a=i*T2/32,k=i%2?r*1.1:r*1.3;g.lineTo(Math.cos(a)*k,Math.sin(a)*k)}g.closePath();g.fillStyle='#ff9f1c';g.fill();g.restore();circ(x,y,r,Y)}
function bolt(seed,x,y0,y1,a){const q=R(seed);let pts=[[x,y0]],br=[];let px=x;for(let y=y0;y<y1;y+=58){px+=(q()-.5)*120;pts.push([px,y]);if(q()>.72){let b=[[px,y]],bx=px,by=y,d=q()>.5?1:-1;for(let i=0;i<5;i++){bx+=d*(20+q()*50);by+=44;b.push([bx,by])}br.push(b)}}A(a,()=>{line(pts,'#8fc7ff55',52);for(const b of br)line(b,'#d5ecff',6);line(pts,'#ffffff',17)});return pts}
function sc(t,a,b,f){if(t>=a&&t<b)f(t-a)}
function draw(t){
 sc(t,0,5.3,s=>{bg(Y);g.save();g.translate(540,900);g.rotate(t*.12);for(let i=0;i<14;i++){g.beginPath();g.moveTo(0,0);g.arc(0,0,1500,i*T2/14,(i+.5)*T2/14);g.fillStyle='#ffbf1f';g.fill()}g.restore();
  const z=1+.05*Math.sin(t*5);circ(540,700,330*Math.max(.82,pop(t,0,.5))*z,IN);tx('৩',540,735,470,{c:Y,s:z});tx('অবাক করা তথ্য',540,1110,104,{c:IN,s:Math.max(.85,pop(t,.1,.5))});
  octo(170,420,.3,t,0);A(1,()=>venus(915,430,95,t));const bb=[[965,790],[885,910],[945,910],[900,1030],[1030,870],[965,870],[1005,790]];g.beginPath();bb.forEach(p=>g.lineTo(p[0],p[1]));g.closePath();g.fillStyle=CO;g.fill()});
 sc(t,5.3,15.4,()=>{const bl=IO(t,11.2,.5);bg(lin(mix('#0b5c8a','#0a2f7a',bl),'#07133d'));for(const b of bub){const y=(b[1]-t*90*b[3]%H+H)%H;g.beginPath();g.arc(b[0]+14*Math.sin(t+b[2]),y,b[2],0,T2);g.strokeStyle='#8fe6ff55';g.lineWidth=3;g.stroke()}
  num('১',t,5.3,15.4);const ray=E(t,8.2,.5);const ox=540+14*Math.sin(t);octo(ox,850,1.18*Math.max(.3,pop(t,5.4,.6)),t,ray);
  const hc=mix('#ff3355','#2fb4ff',bl);const hb=1+.16*Math.pow(Math.max(0,Math.sin(t*7.5)),3);
  [[0,-150,74],[-98,-50,48],[98,-50,48]].forEach((h,i)=>{const p=pop(t,8.38+i*.17,.4);if(p>0){glow(ox+h[0]*1.18,850+h[1]*1.18,150,(hc+'88'));heart(ox+h[0]*1.18,850+h[1]*1.18,h[2]*p*hb*1.1,hc)}});
  A(bl,()=>{for(let i=0;i<8;i++){const k=i-3.5;for(let m=0;m<4;m++){const u=((t*.5+m/4+i*.13)%1),a=k*.36;circ(ox+1.18*(k*34+Math.sin(a)*u*330+Math.sin(t*2.2+i*.9+u*5)*62*u),850+1.18*(90+Math.cos(a)*u*330+Math.cos(t*1.7+i+u*4)*34*u),13*(1-u)+5,'#62ccff')}}});
  A(E(t,12.9,.4),()=>{const y=372;const k=pop(t,12.9,.5);rr(130,y-60,300,120,40,'#ffffff22');tx('লোহা',280,y+6,78,{c:'#ffb4a8'});line([[165,y],[165+230*E(t,13.5,.4),y]],'#ff5a5a',12);if(t>13.8){rr(650,y-60,300,120,40,'#e58a4b');tx('তামা',800,y+6,86,{c:'#fff',s:pop(t,13.8,.5)})}line([[470,y],[610,y]],'#fff',10);line([[580,y-28],[610,y],[580,y+28]],'#fff',10)})});
 sc(t,15.4,23,()=>{const bt=[16.4,17.35,18.2];let fl=0;bt.forEach(b=>{const d=t-b;if(d>0&&d<.5)fl=Math.max(fl,1-d/.5)});const cmp=IO(t,19.1,.5);bg(lin(mix('#23195a','#8a8fe0',fl*.8),mix('#0b0a26','#3d3a86',fl*.7)));
  A(1-cmp,()=>{bt.forEach((b,i)=>{const d=t-b;if(d>0&&d<.85){const pts=bolt(21+i+(d>.12&&d<.2?9:0),[560,330,760][i],420,1560,d<.5?1:1-(d-.5)/.35);glow(pts[12][0],pts[12][1],560,'#ff8a3c88',1-d/.85)}});
   for(let k=0;k<2;k++)for(let i=0;i<9;i++)circ(i*150-60+40*Math.sin(t*.5+i+k),390+(i%3)*28-k*90,135,k?'#3b3178':mix('#4d4293','#b9b4f0',fl));});
  A(cmp,()=>{const base=1150,u=IO(t,19.5,1.5);for(let i=0;i<5;i++)line([[110,base-i*140],[970,base-i*140]],'#ffffff18',3);
   const h1=124*E(t,19.3,.6),h2=620*u;rr(190,base-h1,250,h1,28,Y);rr(640,base-h2,250,h2,28,CY);sun(315,base-h1-100,62,t);tx('সূর্যের পৃষ্ঠ',315,base+60,58);tx('বজ্রপাতের বাতাস',765,base+60,58);
   g.save();g.translate(765,base-h2/2);g.scale(1.5,1.5);const bb=[[25,-90],[-45,15],[0,15],[-30,95],[55,-20],[8,-20],[50,-90]];if(h2>330){g.beginPath();bb.forEach(p=>g.lineTo(p[0],p[1]));g.closePath();g.fillStyle='#fff';g.fill()}g.restore();
   if(t>21)tx('৫ গুণ',765,base-h2-72,130,{c:Y,s:pop(t,21,.5)})});
  num('২',t,15.4,23)});
 sc(t,23,37.6,()=>{bg(lin('#1a0f45','#0b0724'));for(const s of st)circ(s[0],s[1],s[2]*(.7+.3*Math.sin(t*2+s[3])),'#cfc6ff');num('৩',t,23,27.4);
  const dia=win(t,27.3,34.4,.4);
  A(win(t,23,27.5,.4),()=>{const s=pop(t,23.2,.6);glow(540,800,560,'#ffb85566');venus(540,800,310*Math.max(.01,s),t*.5);tx('শুক্র',540,1190,96,{c:Y,a:E(t,23.9)})});
  A(dia,()=>{const cx=540,cy=790,ro=330;const day=243*cl((t-27.6)/5.4);const a=-P/2-day/225*T2;g.beginPath();g.arc(cx,cy,ro,0,T2);g.strokeStyle='#ffffff30';g.lineWidth=6;g.stroke();
   g.beginPath();g.arc(cx,cy,ro,-P/2,-P/2-Math.min(1,day/225)*T2,true);g.strokeStyle=CO;g.lineWidth=14;g.stroke();sun(cx,cy,88,t);
   const vx=cx+Math.cos(a)*ro,vy=cy+Math.sin(a)*ro;venus(vx,vy,82,0);const ra=-P/2+day/243*T2;g.beginPath();g.arc(vx,vy,104,-P/2,ra);g.strokeStyle=CY;g.lineWidth=13;g.stroke();line([[vx,vy],[vx+Math.cos(ra)*104,vy+Math.sin(ra)*104]],CY,10);
   tx('এক বছর',275,205,60,{c:CO});tx(bn(Math.min(225,day))+' দিন',275,345,104,{c:'#fff'});tx('নিজে এক পাক',805,205,60,{c:CY});tx(bn(day)+' দিন',805,345,104,{c:'#fff'});
   });
  A(E(t,34.4,.4),()=>{const k=IO(t,34.7,2.2);bg(lin('#5d2b63','#f39a4a',0,1250));const x=L(170,330,k),y=L(1330,820,k);sun(x,y,120,t);g.beginPath();g.moveTo(0,H);for(let i=0;i<=W;i+=20)g.lineTo(i,1130+34*Math.sin(i/120)+18*Math.sin(i/47));g.lineTo(W,H);g.fillStyle='#6b2f2a';g.fill();g.beginPath();g.moveTo(0,H);for(let i=0;i<=W;i+=20)g.lineTo(i,1220+30*Math.sin(i/170+2));g.lineTo(W,H);g.fillStyle='#4a1d24';g.fill();
   A(E(t,35.2),()=>{rr(60,370,340,130,40,Y);tx('পশ্চিম',230,441,88,{c:IN});rr(680,370,340,130,40,'#ffffff22');tx('পূর্ব',850,441,88,{c:'#ffffffaa'});line([[230,690],[230,560]],Y,16);line([[190,600],[230,555],[270,600]],Y,16)})})});
 sc(t,37.6,99,()=>{bg(CO);g.save();g.translate(540,820);g.rotate(-t*.1);for(let i=0;i<14;i++){g.beginPath();g.moveTo(0,0);g.arc(0,0,1500,i*T2/14,(i+.5)*T2/14);g.fillStyle='#f85c49';g.fill()}g.restore();
  [['১','৩টি হৃৎপিণ্ড, নীল রক্ত'],['২','সূর্যের পৃষ্ঠের ৫ গুণ গরম'],['৩','দিন বছরের চেয়ে বড়']].forEach((r,i)=>{const k=E(t,37.6+i*.18,.5);A(k,()=>{const y=430+i*215;rr(90+(1-k)*200,y-82,900,164,48,IN);circ(185+(1-k)*200,y,60,Y);tx(r[0],185+(1-k)*200,y+8,88,{c:IN});tx(r[1],275+(1-k)*200,y+6,66,{al:'left'})})});
  const p=pop(t,40.5,.5)*(1+.04*Math.sin(t*8));if(t>40.5){rr(540-290*p,1095-80*p,580*p,160*p,80*p,Y);tx('+ ফলো করুন',540,1103,92,{c:IN,s:p})}});
 const c=cap(t);if(c&&!(t>5.2&&t<6.18)&&!(t>15.35&&t<16.2)&&!(t>23&&t<23.84)){const k=Math.max(.8,pop(t,c[0]-.06,.28));const one=c[1].length<14;tx(c[1],540,1410,one?118:82,{st:IN,sw:26,s:k,c:one?Y:'#fff',lh:1.22})}}
