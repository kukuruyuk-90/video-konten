import json, subprocess, numpy as np
SR=48000
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,dtype=np.float32)
GAP=1.5; CTA_GAP=1.22; PRE=0.08; POST=0.25
parts=[]; t=0.0; seg_info=[]
for i in range(1,9):
    ws=json.load(open(f'words/w{i}.json')); x=load(f'audio/vo{i}.mp3')
    h=480; n=len(x)//h; db=20*np.log10(np.sqrt((x[:n*h].reshape(n,h)**2).mean(1))+1e-6); loud=np.where(db>-45)[0]
    a=max(0,min(ws[0][1]-PRE, loud[0]/100-0.06)); b=min(len(x)/SR, max(ws[-1][2]+POST, loud[-1]/100+0.15))
    clip=x[int(a*SR):int(b*SR)].copy(); f=int(0.01*SR); clip[:f]*=np.linspace(0,1,f); clip[-f:]*=np.linspace(1,0,f)
    if i>1:
        g = GAP if i<8 else CTA_GAP - prev_tail - (loud[0]/100-a)
        parts.append(np.zeros(int(g*SR),np.float32)); t+=g
    seg_info.append({'seg':i,'start':round(t,3),'clip_a':round(a,3),'dur':round(len(clip)/SR,3)})
    parts.append(clip); t+=len(clip)/SR; prev_tail=max(0,b-(loud[-1]/100+0.01))
full=np.concatenate(parts)
full.tofile('/tmp/vo01jan.f32')
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','/tmp/vo01jan.f32','-af','loudnorm=I=-16:TP=-1.5','-b:a','192k','audio/VO_FULL_Fikri_500Ribu20Tahun.mp3'],check=True)
json.dump(seg_info,open('audio/vo_segments.json','w'))
print('total',round(t,2),'detik =',int(t//60),'menit',round(t%60,1),'detik'); print(seg_info)
