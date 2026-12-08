import json,glob,re,base64,sys
sys.path.insert(0,'/home/claude/fish');from opus2ogg import *
P,out=sys.argv[1],sys.argv[2];parts={}
for f in glob.glob('/tmp/claude-tool-results/17d5c75a-0cc5-5267-bcf1-5a0add6e2a13/mcp-remote-devices-Claude_Browser__javascript_tool-*.txt'):
  t=json.load(open(f))[0]['text'];m=re.match(r'"'+P+r'(\d):([A-Za-z0-9+/=]+)',t)
  if m:parts[int(m.group(1))]=m.group(2)
s=''.join(parts[k] for k in sorted(parts));print(sorted(parts),len(s))
write_ogg(packets_from_framed(base64.b64decode(s)),out)
