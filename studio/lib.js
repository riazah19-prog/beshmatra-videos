const cv=document.getElementById('c');const g=cv.getContext('2d');const P=Math.PI,T2=P*2;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const L=(a,b,k)=>a+(b-a)*k;
const E=(t,a,d=.6)=>{const x=cl((t-a)/d);return 1-Math.pow(1-x,3)};
const IO=(t,a,d)=>{const x=cl((t-a)/d);return x*x*(3-2*x)};
const pop=(t,a,d=.5)=>{const x=cl((t-a)/d);if(x<=0)return 0;if(x>=1)return 1;const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const win=(t,a,b,f=.4)=>Math.min(cl((t-a)/f),cl((b-t)/f));
function R(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const bn=n=>String(Math.round(n)).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const mix=(a,b,k)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const x=h(a),y=h(b);return'#'+x.map((v,i)=>Math.round(L(v,y[i],cl(k))).toString(16).padStart(2,'0')).join('')};
function tx(s,x,y,size,o={}){g.save();g.globalAlpha*=o.a??1;g.translate(x,y);if(o.s!==undefined)g.scale(o.s,o.s);if(o.r)g.rotate(o.r);
 g.font=`${o.w||700} ${size}px ${o.f||FONT}`;g.textAlign=o.al||'center';g.textBaseline='middle';g.direction=o.dir||'ltr';g.lineJoin='round';
 const ls=s.split('\n'),lh=size*(o.lh||1.32);ls.forEach((l,i)=>{const yy=(i-(ls.length-1)/2)*lh;if(o.st){g.lineWidth=o.sw||size*.2;g.strokeStyle=o.st;g.strokeText(l,0,yy)}g.fillStyle=o.c||'#fff';g.fillText(l,0,yy)});g.restore()}
function circ(x,y,r,c){g.beginPath();g.arc(x,y,Math.max(0,r),0,T2);g.fillStyle=c;g.fill()}
function glow(x,y,r,c,a=1){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,c.slice(0,7)+'00');g.save();g.globalAlpha*=a;g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);g.restore()}
function lin(c1,c2,y0=0,y1=H){const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,c1);q.addColorStop(1,c2);return q}
function bg(c){g.fillStyle=c;g.fillRect(0,0,W,H)}
function rr(x,y,w,h,r,c){g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill()}
function A(a,f){if(a<=0.002)return;g.save();g.globalAlpha*=a;f();g.restore()}
function line(pts,c,w){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke()}
function heart(x,y,s,c){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(0,.9);g.bezierCurveTo(-1.5,-.1,-.9,-1.1,0,-.4);g.bezierCurveTo(.9,-1.1,1.5,-.1,0,.9);g.fillStyle=c;g.fill();g.restore()}
const cap=(t,D=1e9)=>{let r=null;for(const c of CAPS){if(t>=c[0]-.06)r=c}return r&&t<D?r:null};
