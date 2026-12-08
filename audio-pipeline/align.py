import json,math,sys
def align(dur,gaps,chars,lead=0.3):
    # gaps: list of [start,len] in time order; choose len(chars)-1 of them as cut points
    G=[g for g in gaps if g[0]>0.5]; n=len(chars); m=len(G)
    tot=sum(chars)
    # estimate speech rate
    speech=dur-sum(g[1] for g in G)
    rate=speech/ tot
    pos=[0.0]+[g[0]+g[1]/2 for g in G]+[dur]
    glen=[0]+[g[1] for g in G]+[0]
    # speech time between positions i<j approx (pos[j]-pos[i]) - inner gaps - half border gaps
    pre=[0]
    for g in G: pre.append(pre[-1]+g[1])
    def seg(i,j): # i,j indexes in pos (0..m+1)
        inner = pre[j-1]-pre[i] if j-1>=i else 0
        t=(pos[j]-pos[i]) - inner - glen[i]/2 - glen[j]/2
        return max(t,0.05)
    INF=1e18
    # dp[k][j]: best cost having placed k-th item ending at pos j
    dp=[[INF]*(m+2) for _ in range(n+1)]; bk=[[-1]*(m+2) for _ in range(n+1)]
    dp[0][0]=0
    for k in range(1,n+1):
        last = k==n
        for j in range(1,m+2):
            if last and j!=m+1: continue
            if not last and j==m+1: continue
            best=INF;bi=-1
            for i in range(0,j):
                if dp[k-1][i]>=INF: continue
                e=rate*chars[k-1]+0.35
                c=dp[k-1][i]+ 4*(math.log(seg(i,j)/e))**2 - (2.5*math.log(glen[j]+0.05) if j<=m else 0)
                if c<best: best=c;bi=i
            dp[k][j]=best;bk[k][j]=bi
    # backtrack
    cuts=[];j=m+1
    for k in range(n,0,-1):
        i=bk[k][j];cuts.append((i,j));j=i
    cuts=cuts[::-1]
    segs=[]
    for k,(i,j) in enumerate(cuts):
        s=pos[i]+(glen[i]/2 if i>0 else 0)-0.12; e=pos[j]-(glen[j]/2 if j<=m else 0)+0.15
        segs.append([max(0,s),min(dur,e),seg(i,j)/(rate*chars[k]+0.35),glen[j]])
    return segs
if __name__=='__main__':
    d=json.load(open(sys.argv[1]));chars=json.load(open(sys.argv[2]))
    segs=align(d['dur'],d['g'],chars)
    bad=[(k,round(s[2],2)) for k,s in enumerate(segs) if s[2]<0.6 or s[2]>1.6]
    print('items',len(segs),'ratio range',round(min(s[2] for s in segs),2),round(max(s[2] for s in segs),2),'suspicious',bad[:20])
    print('cut gap lengths min',min(s[3] for s in segs[:-1]))
    json.dump(segs,open(sys.argv[3],'w'))
