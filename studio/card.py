import sys,base64,os
from playwright.sync_api import sync_playwright
root=os.path.dirname(os.path.abspath(__file__))
def font(pk,fam,sub,ur):
    p=f'{root}/node_modules/@fontsource/{pk}/files/{pk}-{sub}-700-normal.woff2'
    return f"@font-face{{font-family:'{fam}';font-weight:700;src:url(data:font/woff2;base64,{base64.b64encode(open(p,'rb').read()).decode()});unicode-range:{ur}}}"
BN='U+0951-0952,U+0964-0965,U+0980-09FE,U+200C-200D,U+20B9,U+25CC';LA='U+0000-00FF,U+2013-2014'
ff=''.join(font(pk,fam,s,u) for pk,fam in [('hind-siliguri','Hind Siliguri'),('baloo-da-2','Baloo Da 2')] for s,u in [('bengali',BN),('latin',LA)])
html=open(sys.argv[1]).read().replace('/*FONTS*/',ff)
with sync_playwright() as p:
    b=p.chromium.launch();W,H=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (1080,1350);pg=b.new_page(viewport={'width':W,'height':H});pg.set_content(html)
    pg.evaluate("async()=>{await document.fonts.load(`700 40px 'Hind Siliguri'`,'ক');await document.fonts.load(`700 40px 'Baloo Da 2'`,'ক A')}")
    pg.screenshot(path=sys.argv[2],type='jpeg',quality=92);b.close()
