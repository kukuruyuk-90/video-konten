import json, subprocess
TL = json.load(open('reel_timeline.json')); CL = TL['clips']; TOT = TL['total']
def wt(i, word, occ=0):
    k = 0
    for w, s, e in CL[i]['w']:
        if w.lower().strip('.,:?').startswith(word):
            if k == occ: return s
            k += 1
    raise KeyError(word)
SFX = [('../sfx/sfx1_whoosh.mp3', 0.9, -6),
       ('../sfx/sfx2_kuitansi_buang.mp3', 1.0, -6),
       ('../sfx/sfx3_stempel.mp3', wt(0, 'belum'), -5),
       ('../sfx/sfx5_koin.mp3', wt(1, 'bayar'), -12),
       ('../sfx/sfx1_whoosh.mp3', wt(2, 'kpr'), -13),
       ('../sfx/sfx5_koin.mp3', wt(2, 'biaya'), -12),
       ('../sfx/sfx8_centang.mp3', wt(3, 'dua'), -11),
       ('../sfx/sfx8_centang.mp3', wt(3, 'selama'), -11),
       ('../sfx/sfx8_centang.mp3', wt(3, 'ilustrasi'), -11),
       ('../sfx/sfx4_notif_turun.mp3', wt(4, 'sekitar'), -8),
       ('../sfx/sfx3_stempel.mp3', wt(5, 'biaya'), -7),
       ('../sfx/sfx1_whoosh.mp3', wt(6, 'dua'), -13),
       ('../sfx/sfx1_whoosh.mp3', wt(7, 'satu'), -13),
       ('../sfx/sfx5_koin.mp3', wt(7, 'selisih'), -9),
       ('../sfx/sfx6_celengan.mp3', wt(8, 'disisihkan'), -8),
       ('../sfx/sfx8_centang.mp3', wt(8, 'rumah'), -9),
       ('../sfx/sfx7_kasir.mp3', wt(9, 'gaya'), -9),
       ('../sfx/sfx4_notif_turun.mp3', wt(9, 'barulah'), -11)]
inp = ['-i', '../audio/VO_FULL_Fikri_NgontrakBuangUang.wav', '-i', 'reel_music.wav']
fl = ['[0]adelay=300|300,apad=whole_dur=%.2f[v]' % TOT, '[1]volume=-17dB[m]']
labels = ['[v]', '[m]']
for k, (f, t, g) in enumerate(SFX):
    inp += ['-i', f]; d = int(max(0, t) * 1000)
    fl.append(f'[{k+2}]volume={g}dB,adelay={d}|{d}[s{k}]'); labels.append(f'[s{k}]')
fl.append(''.join(labels) + f'amix=inputs={len(labels)}:normalize=0:duration=first,alimiter=limit=0.9,loudnorm=I=-14:TP=-1.5[o]')
subprocess.run(['ffmpeg', '-v', 'error', '-y'] + inp + ['-filter_complex', ';'.join(fl), '-map', '[o]', '-ar', '48000', '-ac', '2', 'reel_mix.wav'], check=True)
print('mix ok', [round(t, 2) for _, t, _ in SFX])
