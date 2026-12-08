import json,subprocess,sys,os
src,segs,codes,outdir=sys.argv[1:5]
S=json.load(open(segs));C=json.load(open(codes));os.makedirs(outdir,exist_ok=True)
assert len(S)==len(C)
for (s,e,*_),c in zip(S,C):
    d=e-s
    subprocess.run(['ffmpeg','-v','error','-y','-ss',f'{s:.3f}','-t',f'{d:.3f}','-i',src,'-ac','1','-ar','44100','-af',f'afade=t=in:d=0.02,afade=t=out:st={max(0,d-0.04):.3f}:d=0.04','-b:a','64k',f'{outdir}/{c}.mp3'],check=True)
print('cut',len(C))
