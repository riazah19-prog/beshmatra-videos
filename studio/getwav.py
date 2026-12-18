import json,re,sys,shutil
d=json.load(open(sys.argv[1]))
p=re.search(r'saved to (\S+\.wav)',d[0]['text']).group(1);shutil.copy(p,sys.argv[2])
print(re.findall(r'"synthesis_id"\s*:\s*"([^"]+)"',d[1]['text']))
