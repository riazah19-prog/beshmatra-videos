// 3D cartoon kit (2026-12-25) for tt_toon_*.js. Own character design; toon shading + ink outline. Sky, light rays and text are 2D on top.
const W=1080,H=1920,FONT="'Baloo Da 2'",AR='Amiri',YL='#ffd84d';
const RS=0.75; // 3D render scale (upscaled to 1080x1920)
const glc=document.createElement('canvas');
const rn=new THREE.WebGLRenderer({canvas:glc,alpha:true,antialias:true,preserveDrawingBuffer:true});
rn.setSize(W*RS,H*RS,false);rn.outputEncoding=THREE.sRGBEncoding;rn.shadowMap.enabled=true;rn.shadowMap.type=THREE.PCFSoftShadowMap;rn.setClearColor(0,0);
const SC=new THREE.Scene(),CAM=new THREE.PerspectiveCamera(42,W/H,.1,220);
const HEMI=new THREE.HemisphereLight('#ffffff','#8fa070',.62),SUN=new THREE.DirectionalLight('#fff2d0',.85);
SUN.castShadow=true;SUN.shadow.mapSize.set(1536,1536);Object.assign(SUN.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:60});SUN.shadow.bias=-.0015;SUN.shadow.normalBias=.03;SC.add(HEMI,SUN,SUN.target);SC.fog=new THREE.Fog('#ffe6b8',16,75);
const GM=new THREE.DataTexture(new Uint8Array([120,175,225,255]),4,1,THREE.RedFormat);GM.minFilter=GM.magFilter=THREE.LinearFilter;GM.needsUpdate=true;
const MC={};const mat=(c,o={})=>{const k=c+JSON.stringify(o);return MC[k]||(MC[k]=new THREE.MeshToonMaterial({color:new THREE.Color(c).convertSRGBToLinear(),gradientMap:GM,...o}))};
const OM={};const ink=th=>OM[th]||(OM[th]=(()=>{const m=new THREE.MeshBasicMaterial({color:'#1c0f0a',side:THREE.BackSide,fog:true});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`vec3 transformed=position+normalize(normal)*${th.toFixed(4)};`)};m.customProgramCacheKey=()=>'ink'+th;return m})());
// mesh with optional outline
function M(geo,c,p,x=0,y=0,z=0,o={}){const m=new THREE.Mesh(geo,typeof c=='string'?mat(c):c);m.position.set(x,y,z);if(o.s)m.scale.set(...o.s);if(o.r)m.rotation.set(...o.r);m.castShadow=o.sh!==0;m.receiveShadow=true;if(o.ink)m.add(new THREE.Mesh(geo,ink(o.ink)));p&&p.add(m);return m}
const sph=(r,a=24,b=18)=>new THREE.SphereGeometry(r,a,b),cyl=(a,b,h,n=16)=>new THREE.CylinderGeometry(a,b,h,n),cap3=(r,l)=>new THREE.CapsuleGeometry(r,l,6,14);
const G=p=>{const q=new THREE.Group();p&&p.add(q);return q};
const smooth=(pts,n=24)=>new THREE.SplineCurve(pts.map(p=>new THREE.Vector2(...p))).getPoints(n);
// ---- people. o: skin,kurta,trim,pants,cap('white'|colour|0),hair,beard(colour|0),s(scale),vest,kid,shoe
function person(o){const u=G(SC);u.scale.setScalar(o.s||1);const sk=o.skin||'#c98a5a',I=.013,hp=G(u),to=G(hp);hp.position.y=.62;
 const legs=[-1,1].map(k=>{const l=G(u);l.position.set(k*.135,.62,0);M(cap3(.095,.36),o.pants,l,0,-.27,0,{ink:I});M(sph(.12),o.shoe||'#6b3f22',l,0,-.55,.06,{s:[.9,.55,1.45],ink:I});return l});
 const kl=o.kid?.02:-.26;M(new THREE.LatheGeometry(smooth([[.02,kl],[.40,kl],[.385,kl+.12],[.33,.2],[.315,.45],[.25,.68],[.11,.79],[.02,.8]],30),30),mat(o.kurta,{side:THREE.DoubleSide}),to,0,0,0,{s:[1,1,.82],ink:I});
 // placket + buttons + hem
 M(new THREE.BoxGeometry(.075,.34,.02),o.trim,to,0,.5,.238,{r:[-.13,0,0],sh:0});for(let i=0;i<3;i++)M(sph(.014,8,6),'#fff6dd',to,0,.60-i*.1,.243+i*.012,{sh:0});
 if(!o.kid)M(new THREE.TorusGeometry(.392,.018,8,36),o.trim,to,0,kl+.03,0,{r:[P/2,0,0],s:[1,.82,1],sh:0});
 if(o.vest)M(new THREE.LatheGeometry(smooth([[.352,.12],[.345,.3],[.33,.48],[.268,.69]],14),30,.42,T2-.84),mat(o.vest,{side:THREE.DoubleSide}),to,0,0,0,{s:[1.02,1,.85]});
 const arms=[-1,1].map(k=>{const a=G(to);a.position.set(k*.285,.62,0);M(cap3(.088,.24),o.kurta,a,0,-.15,0,{ink:I});const f=G(a);f.position.y=-.32;M(cap3(.078,.18),o.kurta,f,0,-.1,0,{ink:I});M(cyl(.086,.086,.05),o.trim,f,0,-.2,0,{sh:0});M(sph(.088),sk,f,0,-.29,0,{s:[.9,1.1,.8],ink:I});M(cap3(.026,.05),sk,f,-k*.06,-.27,.04,{r:[.4,0,-k*.5]});return{a,f}});
 M(cyl(.1,.12,.16),sk,to,0,.8,0);
 const hd=G(to);hd.position.y=1.12;M(sph(.35,32,24),sk,hd,0,0,0,{s:[1,.98,.95],ink:I});
 for(const k of[-1,1]){M(sph(.085),sk,hd,k*.345,-.02,-.01,{s:[.5,1,.85],ink:I});M(sph(.06,14,10),'#ef9277',hd,k*.205,-.085,.262,{s:[1,.62,.35],sh:0,r:[0,k*.6,0]})}
 const eyes=[-1,1].map(k=>{const e=G(hd);e.position.set(k*.122,.055,.29);e.rotation.y=k*.22;M(sph(.098),'#ffffff',e,0,0,0,{s:[.86,1.08,.5],ink:.008,sh:0});const pu=G(e);M(sph(.053,16,12),'#2a1710',pu,0,0,.037,{s:[1,1.1,.45],sh:0});M(sph(.017,8,6),new THREE.MeshBasicMaterial({color:'#fff'}),pu,.02,.025,.062,{sh:0});return{e,pu}});
 const hc=o.hair||'#241610',brows=[-1,1].map(k=>M(cap3(.021,.1),o.brow||o.beard||hc,hd,k*.128,.2,.305,{r:[0,k*.35,P/2+k*.12],sh:0}));
 M(sph(.06,16,12),mix(sk,'#b0603c',.18),hd,0,-.045,.345,{s:[.95,.85,.85],ink:.008,sh:0});
 const arc=(r,a)=>new THREE.TorusGeometry(r,.0135,8,20,a);
 const smile=M(arc(.085,P*.72),'#6d2018',hd,0,-.082,.327,{r:[-.25,0,P*1.14],sh:0}),oh=M(sph(.036,16,12),'#6d2018',hd,0,-.158,.312,{s:[.9,1.15,.4],sh:0}),flat=M(arc(.09,P*.45),'#6d2018',hd,0,-.235,.318,{r:[-.1,0,P*.275],sh:0});oh.visible=flat.visible=false;
 if(o.beard){M(sph(1,30,22),o.beard,hd,0,-.262,.045,{s:[.335,.215,.325],ink:.013});for(const k of[-1,1]){M(sph(.1,14,12),o.beard,hd,k*.268,-.15,.1,{s:[.75,1.5,1.1],sh:0});M(cap3(.036,.16),o.beard,hd,k*.318,.02,.075,{r:[0,0,k*.12],sh:0});M(cap3(.022,.075),o.beard,hd,k*.058,-.105,.34,{r:[0,0,P/2-k*.32],sh:0})}
  for(const m of[smile,oh,flat]){m.position.z+=.034;m.position.y-=.012;m.material=mat('#d9776a')}}
 M(new THREE.SphereGeometry(.366,32,14,0,T2,0,P*.5),hc,hd,0,.02,-.035,{r:[-.42,0,0],sh:0});
 if(o.cap){M(new THREE.LatheGeometry(smooth([[.352,0],[.35,.1],[.318,.19],[.2,.245],[.01,.262]],20),32),mat(o.cap,{side:THREE.DoubleSide}),hd,0,.145,-.02,{r:[-.1,0,0],ink:.011});M(new THREE.TorusGeometry(.352,.017,8,40),o.capTrim||'#d9b45a',hd,0,.165,-.022,{r:[P/2-.1,0,0],sh:0})}
 if(o.scarf){M(new THREE.TorusGeometry(.17,.055,10,24),o.scarf,to,0,.79,0,{r:[P/2,0,0],ink:.01});M(cap3(.055,.34),o.scarf,to,.13,.52,.235,{r:[-.14,0,.06],ink:.01})}
 return{u,hp,to,hd,legs,arms,eyes,brows,smile,oh,flat,o,seed:(o.s||1)*7+(o.kid?3:0)}}
// pose everything each frame. q: x,z,ry, w(walk phase),wa(walk amount), bend, armL/armR [x,z,elbow], look[x,y], mood 0 smile 1 surprise 2 worried, hy,hx head turn/tilt, crouch
function pose(c,t,q={}){const wa=q.wa||0,w=q.w||0,b=q.bend||0,cr=q.crouch||0;c.u.position.set(q.x||0,(q.y||0)+Math.abs(Math.cos(w))*.05*wa,q.z||0);c.u.rotation.y=q.ry||0;
 c.hp.position.y=.62-cr*.24;c.to.rotation.set(b+.05*wa,Math.sin(w)*.09*wa,Math.sin(w)*.03*wa);c.to.scale.setScalar(1+Math.sin(t*2+c.seed)*.006);
 c.legs.forEach((l,i)=>{const k=i?1:-1;l.position.y=.62-cr*.24;l.rotation.x=Math.sin(w)*k*.72*wa-cr*(i?.75:-.55);l.scale.y=1-cr*.2});
 c.arms.forEach((a,i)=>{const k=i?1:-1,s=i?q.armR:q.armL,d=[-Math.sin(w)*k*.7*wa,k*.13,-.18-.3*wa];const v=s?s.map((x,j)=>L(d[j]*(j==1?k:1),x,s[3]??1)):[d[0],.13,d[2]];a.a.rotation.set(v[0],0,k*v[1]);a.f.rotation.x=v[2]});
 c.hd.rotation.set((q.hx||0)-b*.45+Math.sin(t*1.3+c.seed)*.015,(q.hy||0)-Math.sin(w)*.06*wa,Math.sin(w)*.03*wa+Math.sin(t*.9+c.seed)*.012);
 const bl=((t+c.seed*.37)%3.1)<.12?.12:1,lk=q.look||[0,0];c.eyes.forEach(e=>{e.e.scale.y=bl*(q.mood==1?1.14:1);e.pu.position.set(lk[0]*.034,lk[1]*.036,0)});
 const m=q.mood||0;c.brows.forEach((r,i)=>{const k=i?1:-1;r.position.y=.2+(m==1?.05:m==2?.02:0);r.rotation.z=P/2+k*(m==2?-.32:.12)});c.smile.visible=m==0;c.oh.visible=m==1;c.flat.visible=m==2;c.u.visible=true}
// ---- props
function tree(p,x,z,s,seed,cols=['#4f9a3d','#6bb548','#3f8536']){const r=R(seed),u=G(p);u.position.set(x,0,z);u.scale.setScalar(s);M(cyl(.13,.24,1.9,10),'#7a4c2b',u,0,.95,0,{ink:.02});M(cyl(.06,.1,.8,8),'#7a4c2b',u,.28,1.75,0,{r:[0,0,-.7]});const cr=G(u);cr.position.y=2.5;for(let i=0;i<7;i++){const a=i/6*T2,d=i?0.62:0;M(new THREE.IcosahedronGeometry(.62+r()*.24,2),cols[i%3],cr,Math.cos(a)*d,(i?0:.42)+r()*.35,Math.sin(a)*d,{ink:.025})}u.crown=cr;return u}
function palm(p,x,z,s,seed){const r=R(seed),u=G(p);u.position.set(x,0,z);u.scale.setScalar(s);let X=0,Y=0,a=(r()-.5)*.3;for(let i=0;i<7;i++){M(cyl(.12-i*.006,.15-i*.006,.56,10),i%2?'#9a6b40':'#8a5d36',u,X,Y+.27,0,{r:[0,0,-a]});X+=Math.sin(a)*.52;Y+=Math.cos(a)*.52;a+=.04}
 const cr=G(u);cr.position.set(X,Y,0);for(let i=0;i<9;i++){const f=G(cr);f.rotation.y=i/9*T2+r()*.2;const sh=new THREE.Shape();sh.moveTo(0,0);sh.quadraticCurveTo(.8,.34,1.75,0);sh.quadraticCurveTo(.8,-.34,0,0);const ge=new THREE.ShapeGeometry(sh,14);ge.rotateX(-P/2);const q=ge.attributes.position;for(let k=0;k<q.count;k++){const v=q.getX(k);q.setY(k,.34*Math.sin(v*1.4)-.36*v*v*.62-Math.abs(q.getZ(k))*.5)}ge.computeVertexNormals();M(ge,mat(i%2?'#4da044':'#63b84e',{side:THREE.DoubleSide}),f)}
 for(let i=0;i<4;i++)M(sph(.13,12,10),'#7c9a35',cr,Math.cos(i*1.6)*.17,-.14,Math.sin(i*1.6)*.17,{ink:.015});u.crown=cr;return u}
function hut(p,x,z,ry,c={}){const u=G(p);u.position.set(x,0,z);u.rotation.y=ry;const wl=c.wall||'#e0b27c';M(new THREE.BoxGeometry(3,.22,2.5),'#b98352',u,0,.11,0,{ink:.02});M(new THREE.BoxGeometry(2.6,1.5,2.1),wl,u,0,.95,0,{ink:.025});
 const ro=new THREE.ConeGeometry(2.35,1.35,4,1);ro.rotateY(P/4);M(ro,c.roof||'#c98f3f',u,0,2.32,0,{s:[1,1,.84],ink:.03});for(let i=0;i<3;i++){const g2=new THREE.ConeGeometry(2.4-i*.62,.1,4,1,true);g2.rotateY(P/4);M(g2,mat(mix(c.roof||'#c98f3f','#6b4015',.28),{side:THREE.DoubleSide}),u,0,1.70+i*.36,0,{s:[1,1,.84]})}
 M(new THREE.BoxGeometry(.62,1.12,.08),c.door||'#2f7f86',u,-.35,.78,1.06,{ink:.015});M(new THREE.BoxGeometry(.05,1.1,.1),'#1f5d63',u,-.35,.78,1.07);M(new THREE.BoxGeometry(.5,.46,.08),'#59412c',u,.72,1.05,1.06,{ink:.015});for(let i=0;i<3;i++)M(new THREE.BoxGeometry(.04,.46,.1),'#e9cf9e',u,.58+i*.14,1.05,1.07);return u}
function fence(p,x,z0,z1){for(let z=z0;z<=z1;z+=.62)M(cyl(.045,.055,.8,7),'#b9874e',p,x+Math.sin(z*3)*.03,.38,z,{r:[0,0,Math.sin(z*7)*.06],ink:.012});for(const y of[.3,.58])M(cyl(.03,.03,z1-z0,6),'#a6743f',p,x,y,(z0+z1)/2,{r:[P/2,0,0]})}
function rock(p,x,z,s,seed){return M(new THREE.DodecahedronGeometry(.3,1),'#a59b8c',p,x,.1*s,z,{s:[s*1.2,s*.75,s],r:[seed,seed*2,0],ink:.018})}
function hill(p,x,z,r,h,c){return M(sph(1,40,20),c,p,x,-h*.12,z,{s:[r,h,r*.6],sh:0})}
function cloud3(p,x,y,z,s,seed){const r=R(seed),u=G(p),m=new THREE.MeshBasicMaterial({color:'#fffaf0',transparent:true,opacity:.92,fog:false});for(let i=0;i<6;i++)M(sph(1,18,12),m,u,(i-2.5)*.95,r()*.5,r()*.4,{s:[1.1,.6+.5*Math.sin((i+.5)/6*P),.7],sh:0});u.position.set(x,y,z);u.scale.setScalar(s);return u}
// ground with a road along z; road centre given by f(z)
function ground(p,o={}){const f=o.f||(z=>0),rw=o.rw||1.55,S=90,ge=new THREE.PlaneGeometry(S,S,150,150);ge.rotateX(-P/2);const q=ge.attributes.position,col=[],r=R(o.seed||4),c1=new THREE.Color(o.g1||'#86b84a').convertSRGBToLinear(),c2=new THREE.Color(o.g2||'#6aa53f').convertSRGBToLinear();
 for(let i=0;i<q.count;i++){const x=q.getX(i),z=q.getZ(i)-20;q.setZ(i,z);const d=Math.max(0,Math.abs(x-f(z))-3.4);q.setY(i,Math.min(1.1,d*.09)*(.5+.5*Math.sin(x*.5+z*.31))-.02);const k=cl(.5+.5*Math.sin(x*.8+Math.sin(z*.7)*2)+(r()-.5)*.4),c=c1.clone().lerp(c2,k);col.push(c.r,c.g,c.b)}ge.setAttribute('color',new THREE.Float32BufferAttribute(col,3));ge.computeVertexNormals();const m=M(ge,new THREE.MeshToonMaterial({vertexColors:true,gradientMap:GM}),p,0,0,0,{sh:0});
 const strip=(w,c,y,j)=>{const v=[],ix=[],N=220;for(let i=0;i<=N;i++){const z=-62+i*.36,e=j*(Math.sin(z*2.1)*.09+Math.sin(z*5.3)*.05);v.push(f(z)-w-e,y,z,f(z)+w+e*.8,y,z);if(i<N){const a=i*2;ix.push(a,a+2,a+1,a+1,a+2,a+3)}}const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(v,3));b.setIndex(ix);b.computeVertexNormals();return M(b,mat(c,{side:THREE.DoubleSide}),p,0,0,0,{sh:0})};
 strip(rw+.28,o.edge||'#c79a58',.012,1.3);strip(rw,o.road||'#e2bd7e',.024,1);for(const k of[-1,1]){const g0=f;const b=strip(.14,o.rut||'#d3a765',.034,.5);b.position.x=k*.62}
 for(let i=0;i<70;i++){const z=-30+r()*42,k=r()<.5?-1:1;M(sph(.05,8,6),r()<.5?'#c49a62':'#f0d7a4',p,f(z)+k*r()*rw,.03,z,{s:[1+r(),.5,1+r()],sh:0})}
 // grass + flowers
 const tuft=new THREE.ConeGeometry(.045,.34,4);tuft.translate(0,.15,0);const n=1700,im=new THREE.InstancedMesh(tuft,new THREE.MeshToonMaterial({color:'#ffffff',gradientMap:GM}),n),d=new THREE.Object3D(),gc=[o.g1||'#86b84a','#9ccc57','#5c9638'].map(c=>new THREE.Color(c).convertSRGBToLinear());for(let i=0;i<n;i++){const cx=i%4?0:r()*.2,z=-32+r()*46,k=r()<.5?-1:1,x=f(z)+k*(rw+.32+Math.pow(r(),1.7)*9);d.position.set(x+cx,.0,z);d.rotation.set((r()-.5)*.6,r()*3,(r()-.5)*.7);const s=.6+r()*.9;d.scale.set(s,s,s);d.updateMatrix();im.setMatrixAt(i,d.matrix);im.setColorAt(i,gc[i%3])}im.receiveShadow=true;p.add(im);
 for(let i=0;i<80;i++){const z=-20+r()*30,k=r()<.5?-1:1,x=f(z)+k*(rw+.5+r()*4.5),h=.2+r()*.16;M(sph(.055,8,6),['#ffffff','#ffd23f','#f46d75','#f7a1c4'][i%4],p,x,h,z,{s:[1.2,.7,1.2],sh:0});M(cyl(.01,.01,h,4),'#4b8a35',p,x,h/2,z,{sh:0})}return m}
function thorn(p){const u=G(p),c='#7b4a26',r=R(12);const tube=(pts,rad)=>{const cv=new THREE.CatmullRomCurve3(pts.map(q=>new THREE.Vector3(...q)));M(new THREE.TubeGeometry(cv,20,rad,8),c,u,0,0,0,{ink:.013});const n=Math.round(cv.getLength()*9);for(let i=1;i<n;i++){const o=cv.getPoint(i/n),a=r()*T2,e=cv.getTangent(i/n),v=new THREE.Vector3(Math.cos(a),.35+Math.abs(Math.sin(a)),Math.sin(a)).normalize();const m=M(new THREE.ConeGeometry(.024,.17,6),'#3f2412',u,o.x+v.x*.1,o.y+v.y*.1,o.z+v.z*.1);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v)}};
 tube([[-.95,.08,.05],[-.4,.16,-.04],[.15,.1,.05],[.6,.2,0],[1,.12,-.1]],.05);tube([[-.3,.14,-.02],[-.05,.32,.2],[.2,.34,.42]],.034);tube([[.35,.14,.02],[.55,.38,-.2],[.85,.46,-.34]],.032);tube([[-.6,.12,0],[-.72,.3,-.2],[-.95,.36,-.35]],.028);
 for(const[x,y,z,a]of[[.22,.38,.45,0],[.9,.5,-.36,1],[-.98,.4,-.37,2],[.02,.36,.24,2.6],[.62,.42,-.24,.6]])M(sph(.09,10,8),'#a9963d',u,x,y,z,{s:[1.3,.22,.7],r:[.4,a,.4],ink:.008});return u}
function brick(p){const u=G(p);M(new THREE.BoxGeometry(.62,.24,.32),'#c9502f',u,0,.13,0,{ink:.015});M(new THREE.BoxGeometry(.4,.02,.16),'#a83d22',u,0,.252,0,{sh:0});return u}
function peel(p){const u=G(p);for(let i=0;i<4;i++){const f=G(u);f.rotation.y=i*P/2+.3;const cv=new THREE.CatmullRomCurve3([[0,.2,0],[.16,.19,0],[.3,.07,0],[.46,.03,0]].map(q=>new THREE.Vector3(...q)));M(new THREE.TubeGeometry(cv,12,.055,8),'#ffd02e',f,0,0,0,{s:[1,1,1.25],ink:.012});M(sph(.045,8,6),'#7b5a1c',f,.47,.035,0)}M(cyl(.035,.06,.16,8),'#c9a11e',u,0,.27,0,{ink:.01});return u}
// ---- 2D
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
function sky(c,sx,sy,sc,a=1,hz=1100){const q=g.createLinearGradient(0,0,0,hz);c.forEach((x,i)=>q.addColorStop(i/(c.length-1),x));bg(q);glow(sx,sy,760,sc,.75*a);glow(sx,sy,240,'#fffbe6',.9*a);circ(sx,sy,74,'#fffdf0')}
function gl(){rn.render(SC,CAM);g.drawImage(glc,0,0,W,H)}
function rays(x,y,t,a,c='#fff0b8'){if(a<=.01)return;g.save();g.globalCompositeOperation='screen';g.translate(x,y);for(let i=0;i<9;i++){const b=P*(.18+i*.08)+Math.sin(t*.25+i)*.03,w=.022+.016*Math.sin(i*2.3+t*.4),q=g.createRadialGradient(0,0,40,0,0,1900);q.addColorStop(0,c+'aa');q.addColorStop(1,c+'00');g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(b-w)*2100,Math.sin(b-w)*2100);g.lineTo(Math.cos(b+w)*2100,Math.sin(b+w)*2100);g.fillStyle=q;g.globalAlpha=a*.6;g.fill()}g.restore()}
const TC={};
function capT(s,size=84){const k=s+size;return TC[k]||(TC[k]=mk(W,620,x=>{x.font=`700 ${size}px ${FONT}`;x.textBaseline='middle';x.lineJoin='round';let on=false;const ls=s.split('\n');const run=(st)=>{on=false;ls.forEach((ln,i)=>{const sg=ln.split('*'),wd=sg.reduce((a,b)=>a+x.measureText(b).width,0);let X=W/2-wd/2;const Y=310+(i-(ls.length-1)/2)*size*1.3;sg.forEach((p,j)=>{if(j)on=!on;if(st){x.lineWidth=size*.26;x.strokeStyle='#2a1408';x.strokeText(p,X,Y)}else{x.fillStyle=on?YL:'#fff';x.fillText(p,X,Y)}X+=x.measureText(p).width})})};x.shadowColor='#00000066';x.shadowBlur=18;x.shadowOffsetY=6;run(1);x.shadowColor='transparent';run(0)}))}
function capsT(t,C,y=1395){let i=-1;C.forEach((c,j)=>{if(t>=c[0]-.06)i=j});const c=C[i];if(!c||!c[1])return;const nx=C[i+1]?C[i+1][0]-.06:1e9,s=i==0?1:.86+.14*pop(t,c[0]-.06,.35),a=i==0?1:cl((t-c[0]+.06)/.12);A(a*cl((nx-t)/.12),()=>{g.translate(540,c[2]?c[2]:y);g.scale(s,s);g.drawImage(capT(c[1],c[3]||84),-540,-310)})}
function iris(t,cuts,col='#2a1408'){for(const c of cuts){const k=1-Math.abs(t-c)/.28;if(k>0)A(k*k*(3-2*k),()=>bg(col))}}
const shot=(px,py,pz,lx,ly,lz,fov=42)=>{CAM.position.set(px,py,pz);CAM.lookAt(lx,ly,lz);if(CAM.fov!=fov){CAM.fov=fov;CAM.updateProjectionMatrix()}};
const light=(x,y,z,tx_,tz,c,i,hs,hg,hi,fog,n=18,f=105)=>{SUN.position.set(tx_+x,y,tz+z);SUN.target.position.set(tx_,0,tz);SUN.color.set(c);SUN.intensity=i;HEMI.color.set(hs);HEMI.groundColor.set(hg);HEMI.intensity=hi;SC.fog.color.set(fog).convertSRGBToLinear();SC.fog.near=n;SC.fog.far=f};
