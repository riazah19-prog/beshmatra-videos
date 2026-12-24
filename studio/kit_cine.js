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
