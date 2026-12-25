import json
q={(d['surah'],d['ayah']):d['text'] for d in json.load(open('/tmp/qp/node_modules/quran-lib/data/quran-flat.json'))}
AD='٠١٢٣٤٥٦٧٨٩';ad=lambda n:''.join(AD[int(c)] for c in str(n))
def seq(s,a,b):return ' '.join(f'{q[(s,k)]} ﴿{ad(k)}﴾' for k in range(a,b+1))
def part(s,a,i,j):return ' '.join(q[(s,a)].split(' ')[i:j+1]).rstrip('ۚۖۗۛ')
BN={}
cur=None
for l in open('miraj_script.txt'):
    l=l.strip()
    if l.startswith('@V '):cur=l[3:];continue
    if cur and l and l[0] not in '#@':BN[cur]=l;cur=None
VD={
'17:1':dict(ar=q[(17,1)],ref='সূরা আল-ইসরা ১৭:১'),
'53:13-15':dict(ar=seq(53,13,15),ref='সূরা আন-নাজম ৫৩:১৩-১৫'),
'53:16-18':dict(ar=seq(53,16,18),ref='সূরা আন-নাজম ৫৩:১৬-১৮'),
'2:285':dict(ar=part(2,285,0,7),ref='সূরা আল-বাকারা ২:২৮৫ (অংশ)'),
'17:60':dict(ar=part(17,60,7,14),ref='সূরা আল-ইসরা ১৭:৬০ (অংশ)'),
'94:5-6':dict(ar=seq(94,5,6),ref='সূরা আশ-শারহ ৯৪:৫-৬'),
'29:45':dict(ar=part(29,45,8,13),ref='সূরা আল-আনকাবূত ২৯:৪৫ (অংশ)'),
'2:286':dict(ar=part(2,286,0,5),ref='সূরা আল-বাকারা ২:২৮৬ (অংশ)'),
}
for k in VD:VD[k]['bn']=BN[k];print(k,VD[k]['ar'],'|',VD[k]['bn'])
for k in ['17:1','53:13-15','53:16-18','94:5-6']:
    base=VD[k]['ar']
    for ss,aa in [(17,1),(53,13),(53,14),(53,15),(53,16),(53,17),(53,18),(94,5),(94,6)]:pass
T=json.load(open('miraj_timing.json'))
js=''.join(f'const {k}={json.dumps(T[k],ensure_ascii=False)};\n' for k in ['DUR','CAPS','SECS','SC','VS','HS','LS'])+'const VD='+json.dumps(VD,ensure_ascii=False)+';\n'+open('miraj_code.js').read()
open('yt_miraj.js','w').write(js)
