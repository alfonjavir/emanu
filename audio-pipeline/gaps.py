import subprocess,sys,json,re
f=sys.argv[1];noise=sys.argv[2] if len(sys.argv)>2 else '-40dB'
out=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af',f'silencedetect=noise={noise}:d=0.25','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',out)];en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',out)]
dur=float(re.findall(r'Duration: (\d+):(\d+):([\d.]+)',out)[0][2])+60*int(re.findall(r'Duration: (\d+):(\d+)',out)[0][1])
g=[[s,e-s] for s,e in zip(st,en)]
json.dump({'dur':dur,'g':g},open(sys.argv[3],'w'));print(dur,len(g),sorted([x[1] for x in g],reverse=True)[70:76])
