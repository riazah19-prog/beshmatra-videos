import json,re,difflib,subprocess,numpy as np,wave
exec(open('miraj_parse.py').read().split('items=[]')[0])
exec(open('miraj_cmp.py').read().split('tot=0')[0])
K=1/0.94;SR=48000;START=1.2;GAP=0.75
C=json.load(open('miraj_chunks.json'))
# audio
segs=[np.zeros(int(START*SR),np.float32)];offs=[];cur=START
for i in range(len(C)):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'miraj/l{i}.wav','-f','f32le','-ac','1','-ar','48000','-'],capture_output=True).stdout,np.float32)
    offs.append(cur);segs.append(x);cur+=len(x)/SR
    segs.append(np.zeros(int(GAP*SR),np.float32));cur+=GAP
v=np.concatenate(segs);VLEN=len(v)/SR
w=wave.open('miraj_voice.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(v,-1,1)*32767).astype('<i2').tobytes());w.close()
# global word times
gt=[];ga=[]
for i,(p,t) in enumerate(C):
    a=toks(t);T=[l.split(' ',2) for l in open(f'miraj/t{i}.txt').read().strip().split('\n')];b=[norm(x[2]) for x in T]
    st=[offs[i]+int(x[0])/1000*K for x in T]
    sm=difflib.SequenceMatcher(None,a,b,autojunk=False);m={}
    for op,i1,i2,j1,j2 in sm.get_opcodes():
        for k in range(i1,i2):m[k]=st[min(j2-1,j1+int((k-i1)*(j2-j1)/max(1,i2-i1)))] if j2>j1 else None
    for k in range(len(a)):ga.append(a[k]);gt.append(m.get(k))
# fill None
for k in range(len(gt)):
    if gt[k] is None:gt[k]=gt[k-1]+.3 if k else START
# walk script
items=[];sec=None
for l in open('miraj_script.txt'):
    l=l.strip()
    if not l:continue
    if l.startswith('# '):items.append(('sec',l[2:]))
    elif l.startswith('@'):k,_,vv=l[1:].partition(' ');items.append((k,vv))
    else:items.append(('line',l))
def pieces(line):
    ps=re.findall(r'[^,।?]+[,।?]?',line);ps=[x.strip() for x in ps if x.strip()];out=[]
    for x in ps:
        if out and (len(out[-1])+len(x)<64 or len(x)<14) and not out[-1].endswith(('।','?')):out[-1]+=' '+x
        else:out.append(x)
    # merge very short final sentence into previous only if tiny
    return out
gi=0;CAPS=[];SECS=[];SC=[];VS=[];HS=[];LS=[];pend=[]
lines_t=[]
for it in items:
    if it[0]=='line':
        ln=it[1];t0=gt[gi]
        for pc in pieces(ln):
            n=len(toks(tts(pc)));CAPS.append([round(gt[gi]-.05,2),pc]);gi+=n
        t1=gt[gi-1]+.5
        for k,vv in pend:
            if k=='S':SC.append([round(t0-.4,2),vv])
            elif k=='V':VS.append([round(t0-.2,2),round(t1+.6,2),vv])
            elif k=='H':HS.append([round(t0,2),vv])
            elif k=='L':LS.append([round(t0-.1,2),ln])
            elif k=='sec':SECS.append([round(t0-.3,2),vv])
        pend=[]
    else:pend.append(it)
assert gi==len(ga),(gi,len(ga))
SC[0][0]=0;SECS[0][0]=0
DUR=round(VLEN+2.0,2)
json.dump(dict(CAPS=CAPS,SECS=SECS,SC=SC,VS=VS,HS=HS,LS=LS,DUR=DUR),open('miraj_timing.json','w'),ensure_ascii=False)
print('voice',VLEN,'DUR',DUR,'caps',len(CAPS),'max cap len',max(len(c[1]) for c in CAPS))
print(SECS);print(VS);print(LS);print(len(SC),'scenes')
