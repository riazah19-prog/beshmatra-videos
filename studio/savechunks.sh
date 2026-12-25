# usage: savechunks.sh START id1 id2 ...
D=/root/.claude/projects/-home-claude-beshmatra-videos/1b8d09b2-ac51-59ce-8cde-03abd34c53f6/tool-results; i=$1; shift
for f in "$@"; do python3 - $D/mcp-Speko-audio_synthesize-$f.txt $i <<'P'
import json,re,sys,shutil
d=json.load(open(sys.argv[1]));i=sys.argv[2]
p=re.search(r'saved to (\S+\.wav)',d[0]['text']).group(1);shutil.copy(p,f'miraj/c{i}.wav')
t=d[1]['text'];sid=re.search(r'"synthesis_id":"([^"]+)"',t).group(1)
ids=json.load(open('miraj/ids.json'));ids[i]=sid;json.dump(ids,open('miraj/ids.json','w'))
print(i,re.search(r'"duration_seconds":[\d.]+',t).group(),re.search(r'"billed_quantity":\d+',t).group(),re.search(r'"balance_after_usd":[\d.]+',t).group())
P
i=$((i+1)); done
