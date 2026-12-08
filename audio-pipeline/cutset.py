import json,subprocess,sys
src,items_f,new_f=sys.argv[1:4];items=json.load(open(items_f));r=json.load(open(new_f))
for k,(it,x) in enumerate(zip(items,r)):
  if x is None:print('FALTA',it[0]);continue
  prev=r[k-1][1] if k and r[k-1] else 0;nxt=r[k+1][0] if k+1<len(r) and r[k+1] else x[1]+1
  s=max(prev+0.03,x[0]-0.06);e=min(nxt-0.03,x[1]+0.18);d=e-s
  subprocess.run(['ffmpeg','-v','error','-y','-ss',f'{s:.3f}','-t',f'{d:.3f}','-i',src,'-ac','1','-ar','44100','-af',f'afade=t=in:d=0.02,afade=t=out:st={max(0,d-0.06):.3f}:d=0.06','-b:a','64k',f'g8out/{it[0]}.mp3'],check=True)
print('ok')
