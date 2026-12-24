import sys,base64,subprocess,os,glob
from playwright.sync_api import sync_playwright
n,mode=sys.argv[1],sys.argv[2];root=os.path.dirname(os.path.abspath(__file__))
W,H=(1920,1080) if n.startswith('yt') else (1080,1920)
ff=''
for pk,fam in [('baloo-da-2','Baloo Da 2'),('hind-siliguri','Hind Siliguri'),('noto-serif-bengali','Noto Serif Bengali'),('amiri','Amiri')]:
  for sub in ('bengali','arabic','latin'):
    p=f'{root}/node_modules/@fontsource/{pk}/files/{pk}-{sub}-700-normal.woff2'
    if os.path.exists(p):
      ur={'bengali':'U+0951-0952,U+0964-0965,U+0980-09FE,U+200C-200D,U+20B9,U+25CC','arabic':'U+0600-06FF,U+200C-200E,U+25CC,U+FB50-FDFF,U+FE70-FEFC','latin':'U+0000-00FF,U+2013-2014'}[sub]
      ff+=f"@font-face{{font-family:'{fam}';font-weight:700;src:url(data:font/woff2;base64,{base64.b64encode(open(p,'rb').read()).decode()});unicode-range:{ur}}}"
js=(open(root+'/land.js').read() if n.startswith('yt') else '')+open(root+'/lib.js').read()+open(f'{root}/{n}.js').read()
toon=n.startswith('tt_toon')
if toon: js=open(root+'/node_modules/three/build/three.min.js').read().replace('</script','<\\/script')+'\n;'+open(root+'/lib.js').read()+open(root+'/kit_toon.js').read()+open(f'{root}/{n}.js').read()
html=f'<style>{ff}*{{margin:0}}</style><canvas id=c width={W} height={H}></canvas><script>{js}</script>'
with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] if toon else []);pg=b.new_page(viewport={'width':W,'height':H});pg.on('pageerror',lambda e:print('ERR',e));pg.set_content(html)
  pg.evaluate("async()=>{for(const f of ['Baloo Da 2','Hind Siliguri','Noto Serif Bengali'])await document.fonts.load(`700 40px '${f}'`,'ক A1');await document.fonts.load(`700 40px Amiri`,'ع')}")
  fr=lambda t:base64.b64decode(pg.evaluate("t=>{g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;draw(t);return cv.toDataURL('image/jpeg',.92).slice(23)}",t))
  if mode=='still':
    os.makedirs(root+'/st',exist_ok=True)
    for t in sys.argv[3:]: open(f'{root}/st/{n}_{float(t):06.2f}.jpg','wb').write(fr(float(t)))
  else:
    k,N=int(sys.argv[3]),int(sys.argv[4]);D=pg.evaluate('DUR');tot=round(D*30);a,bb=tot*k//N,tot*(k+1)//N
    o=f'{root}/{n}_{k}.mp4';tmp=o[:-4]+'.tmp.mp4'
    f=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','19','-threads','1','-g','60','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv',tmp],stdin=subprocess.PIPE)
    for i in range(a,bb): f.stdin.write(fr(i/30))
    f.stdin.close()
    if f.wait()==0: os.rename(tmp,o);print('ok',o)
  b.close()
