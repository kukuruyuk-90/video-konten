# Rapatkan jeda HANYA di bagian hening nyata (deteksi energi), jeda CTA tepat 1.2 s, percepat sedikit.
import json, subprocess, numpy as np
SR=48000; TEMPO=1.14; CAP=0.24; HOOKCAP=0.5; CTA_GAP=1.2; THR=-48; MINRUN=0.12
W=json.load(open('words/words_raw.json')); CI=max(i for i,w in enumerate(W) if w[0]=='Sekarang')
HOOK_END=W[6][2]
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','audio/vo_raw.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,dtype=np.float32)
h=480; n=len(x)//h; db=20*np.log10(np.sqrt((x[:n*h].reshape(n,h)**2).mean(1))+1e-6)
q=np.where(np.convolve(db,np.ones(3)/3,'same')<THR)[0]
runs=[(r[0]/100,(r[-1]+1)/100) for r in np.split(q,np.where(np.diff(q)>1)[0]+1) if len(r)]
first=next(i for i in range(n) if db[i]>THR)/100; last=max(i for i in range(n) if db[i]>THR)/100+0.12
segs=[]; prev=max(0,first-0.05); out_gap={}
cta_t=W[CI][1]
for a,b in runs:
    if b-a<MINRUN or a<=prev or b>=last: continue
    L=b-a
    nx=min(range(len(W)),key=lambda i:abs(W[i][1]-b)); is_cta=(a<W[CI][1]<b+0.35); is_hook=nx==6
    if is_cta: target=(CTA_GAP+0.025)*TEMPO
    elif is_hook: target=min(L,HOOKCAP)
    else: target=min(L,CAP)
    if target>=L and not is_cta: continue
    keep=target/2
    segs.append((prev,a+keep)); prev=b-keep
    if is_cta:  # exact: insert silence if needed
        segs[-1]=(segs[-1][0],a+0.05); out_gap['cta']=(a,b); prev=b-0.05; segs.append(('Z',target-0.1))
segs.append((prev,last))
parts=[];mp=[];t=0.0
for s in segs:
    if s[0]=='Z': parts.append(np.zeros(int(s[1]*SR),np.float32)); t+=s[1]; continue
    a,b=s; parts.append(x[int(a*SR):int(b*SR)]); mp.append((a,b,t)); t+=b-a
def m(tt):
    for a,b,o in mp:
        if a-1e-6<=tt<=b+1e-6: return o+tt-a
    best=min(mp,key=lambda r:min(abs(tt-r[0]),abs(tt-r[1]))); return best[2]+(0 if abs(tt-best[0])<abs(tt-best[1]) else best[1]-best[0])
full=np.concatenate(parts); S='/tmp/p20.f32'; full.tofile(S)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i',S,'-af',f'atempo={TEMPO},loudnorm=I=-16:TP=-1.5','-ar','48000','audio/VO_FULL_Fikri_NgontrakBuangUang.wav'],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-i','audio/VO_FULL_Fikri_NgontrakBuangUang.wav','-b:a','192k','audio/VO_FULL_Fikri_NgontrakBuangUang.mp3'],check=True)
nw=[[w,round(m(s)/TEMPO,3),round(m(e)/TEMPO,3)] for w,s,e in W]
json.dump(nw,open('words/words_full.json','w'),ensure_ascii=False)
# CTA gap measured on audio energy
y=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','audio/VO_FULL_Fikri_NgontrakBuangUang.wav','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,dtype=np.float32)
k=len(y)//h; d2=20*np.log10(np.sqrt((y[:k*h].reshape(k,h)**2).mean(1))+1e-6)
c=int((nw[CI][1]+0.05)*100); j=c
while d2[j]<THR: j+=1
while d2[j-1]>THR: j-=1
i=j-1
while d2[i]<THR: i-=1
print(out_gap, nw[CI], [r for r in runs if 45<r[0]<50]);print('durasi',round(len(y)/SR,2),'jeda CTA (energi)',round((j-i-1)/100,2),'cuts',len(segs))
