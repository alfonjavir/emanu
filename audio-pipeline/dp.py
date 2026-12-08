import json,re,unicodedata,difflib,sys
NUM={'0':'cero','1':'uno','2':'dos','3':'tres','4':'cuatro','5':'cinco','6':'seis','7':'siete','8':'ocho','9':'nueve'}
def ph(s):
  s=''.join(NUM.get(ch,ch) for ch in s.lower())
  s=s.replace('ñ','N');s=unicodedata.normalize('NFD',s);s=''.join(ch for ch in s if unicodedata.category(ch)!='Mn')
  s=re.sub(r'[^a-zN]','',s)
  for a,b in [('ch','C'),('ll','y'),('qu','k'),('gue','ge'),('gui','gi'),('ge','je'),('gi','ji'),('ce','se'),('ci','si'),('c','k'),('z','s'),('v','b'),('w','gu'),('h',''),('x','ks'),('rr','r')]:s=s.replace(a,b)
  s=re.sub(r'y(?![aeiou])','i',s)
  return s
def sim(a,b):
  a,b=ph(a),ph(b)
  if not a or not b:return 0
  return difflib.SequenceMatcher(None,a,b).ratio()
def align(items,chunks,K=4):
  I,J=len(items),len(chunks);NEG=-1e9
  D=[[NEG]*(J+1) for _ in range(I+1)];B=[[None]*(J+1) for _ in range(I+1)];D[0][0]=0
  for i in range(I+1):
    for j in range(J+1):
      v=D[i][j]
      if v==NEG:continue
      if j<J and v-0.35>D[i][j+1]:D[i][j+1]=v-0.35;B[i][j+1]=(i,j,'skipc')
      if i<I and v-0.6>D[i+1][j]:D[i+1][j]=v-0.6;B[i+1][j]=(i,j,'miss')
      for k in range(1,K+1):
        if i<I and j+k<=J:
          t=' '.join(c[2] for c in chunks[j:j+k]);sc=sim(items[i][1],t)-0.12*(k-1)
          if v+sc>D[i+1][j+k]:D[i+1][j+k]=v+sc;B[i+1][j+k]=(i,j,k)
  i,j=I,J;out=[None]*I
  while (i,j)!=(0,0):
    pi,pj,k=B[i][j]
    if isinstance(k,int):out[pi]=(chunks[pj][0],chunks[pj+k-1][1],' '.join(c[2] for c in chunks[pj:pj+k]),round(sim(items[pi][1],' '.join(c[2] for c in chunks[pj:pj+k])),2))
    i,j=pi,pj
  return out
if __name__=='__main__':
  items=json.load(open(sys.argv[1]));chunks=json.load(open(sys.argv[2]))
  r=align(items,chunks);json.dump(r,open(sys.argv[3],'w'),ensure_ascii=False)
  for it,x in zip(items,r):
    if x is None or x[3]<0.5:print(it,x)
