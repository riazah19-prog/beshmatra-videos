import json,re,difflib
C=json.load(open('miraj_chunks.json'))
def norm(w):
    w=re.sub(r'[^\u0980-\u09FF0-9a-zA-Z]','',w)
    for a,b in [('ী','ি'),('ূ','ু'),('ৎ','ত'),('য়','য়'),('ড়','ড়'),('ঢ়','ঢ়'),('ং','ঙ'),('ঁ','')]:w=w.replace(a,b)
    return w
def toks(s):return [norm(w) for w in re.split(r'[\s\-]+',s) if norm(w)]
tot=0
for i,(p,t) in enumerate(C):
    a=toks(t);T=[l.split(' ',2) for l in open(f'miraj/t{i}.txt').read().strip().split('\n')];b=[norm(x[2]) for x in T]
    sm=difflib.SequenceMatcher(None,a,b,autojunk=False);r=sm.ratio()
    print(f'--- chunk {i} ratio {r:.3f} script {len(a)} heard {len(b)}')
    for op,i1,i2,j1,j2 in sm.get_opcodes():
        if op!='equal':print('  ',op,' '.join(a[i1:i2]),'|',' '.join(b[j1:j2]))
