import re,json
def tts(s):
    s=re.sub(r"\(সা\.\)-এর",'সাল্লাল্লাহু আলাইহি ওয়াসাল্লামের',s)
    s=re.sub(r"\(আ\.\)-এর",'আলাইহিস সালামের',s);s=re.sub(r"\(আ\.\)-ও",'আলাইহিস সালামও',s);s=re.sub(r"\(রা\.\)-এর",'রাদিয়াল্লাহু আনহুর',s)
    s=s.replace('(সা.)','সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম').replace('(আ.)','আলাইহিস সালাম').replace('(রা.)','রাদিয়াল্লাহু আনহু').replace("'",'')
    return s
items=[];sec=None
for l in open('miraj_script.txt'):
    l=l.strip()
    if not l:continue
    if l.startswith('# '):items.append(('sec',l[2:]))
    elif l.startswith('@'):
        k,_,v=l[1:].partition(' ');items.append((k,v))
    else:items.append(('line',l))
parts=[];cur=[];w=0
for it in items:
    if it[0]=='sec' and w>=250:parts.append(cur);cur=[];w=0
    cur.append(it)
    if it[0]=='line':
        w+=len(tts(it[1]).split())
        if w>=420:parts.append(cur);cur=[];w=0
if cur:parts.append(cur)
json.dump(parts,open('miraj_parts.json','w'),ensure_ascii=False)
for i,p in enumerate(parts):
    t=' '.join(tts(x[1]) for x in p if x[0]=='line');open(f'miraj_p{i}.txt','w').write(t)
    print(i,len(t.split()),len(t),[x[1] for x in p if x[0]=='sec'])
