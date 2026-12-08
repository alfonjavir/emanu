import json,re,subprocess,sys,numpy as np,sherpa_onnx
src,t0,t1,out=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]),sys.argv[4]
m='/tmp/asr/sherpa-onnx-whisper-small/'
rec=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=m+'small-encoder.int8.onnx',decoder=m+'small-decoder.int8.onnx',tokens=m+'small-tokens.txt',language='es',task='transcribe',num_threads=2)
raw=subprocess.run(['ffmpeg','-v','error','-i',src,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
x=np.frombuffer(raw,np.int16).astype(np.float32)/32768
fr=160;n=len(x)//fr;rms=np.sqrt((x[:n*fr].reshape(n,fr)**2).mean(1));db=20*np.log10(rms+1e-9)
sp=db>-42
# speech runs; merge gaps < 0.12s; drop runs < 0.06s
runs=[];i=0
while i<n:
  if sp[i]:
    j=i
    while j<n and sp[j]:j+=1
    runs.append([i,j]);i=j
  else:i+=1
mg=[]
for r in runs:
  if mg and r[0]-mg[-1][1]<12:mg[-1][1]=r[1]
  else:mg.append(r)
mg=[r for r in mg if r[1]-r[0]>=6 and r[0]*0.01>=t0 and r[1]*0.01<=t1]
res=[]
for a,b in mg:
  y=x[max(0,a-5)*fr:(b+5)*fr];y=np.concatenate([np.zeros(4000,np.float32),y,np.zeros(8000,np.float32)])
  s=rec.create_stream();s.accept_waveform(16000,y);rec.decode_stream(s)
  res.append([round(a*0.01,3),round(b*0.01,3),s.result.text.strip()])
json.dump(res,open(out,'w'),ensure_ascii=False)
print(len(res))
