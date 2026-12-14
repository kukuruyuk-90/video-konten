import json, os, subprocess, re, numpy as np, wave
os.chdir(os.path.dirname(os.path.abspath(__file__)))
sc = json.load(open('script.json'))['long']['scenes']; tl = json.load(open('timeline.json'))
TOTAL = tl['total']; SR = 44100
def wt(i, word, occ=0):  # absolute time of word in scene i (1-based)
    s = sc[i - 1]; T = tl['scenes'][i - 1]; k = 0
    for w in s['words']:
        if re.sub(r'[^\w-]', '', w['text'].lower()).startswith(word):
            if k == occ: return T['voice_start'] + w['start']
            k += 1
    raise KeyError((i, word))
st = lambda i: tl['scenes'][i - 1]['start']
en = lambda i: tl['scenes'][i - 1]['start'] + tl['scenes'][i - 1]['dur']

# ---------- music (original, synthesized)
rng = np.random.default_rng(30); N = int(SR * TOTAL)
midi = lambda m: 440.0 * 2 ** ((m - 69) / 12)
CH = {'Am': [57, 60, 64, 69], 'F': [53, 57, 60, 65], 'C': [48, 55, 60, 64], 'G': [55, 59, 62, 67], 'Fmaj7': [53, 57, 60, 64], 'Em': [52, 55, 59, 64], 'Dm': [50, 57, 62, 65], 'D': [50, 57, 62, 66], 'Bm': [47, 54, 59, 62], 'A': [45, 52, 57, 61], 'Gmaj7': [43, 50, 54, 59], 'Em7': [52, 55, 59, 62]}
SECT = [(0, st(16), ['Bm', 'G', 'D', 'A'], 3.6), (st(16), st(30), ['D', 'A', 'Bm', 'Gmaj7'], 3.6), (st(30), st(45), ['Em7', 'Bm', 'G', 'A'], 3.6), (st(45), st(61), ['G', 'D', 'A', 'Bm'], 3.6), (st(61), TOTAL, ['D', 'Gmaj7', 'Bm', 'A'], 3.6)]
L = np.zeros(N, np.float32); Rr = np.zeros(N, np.float32)
def add(b, s0, sig):
    i = int(s0 * SR); j = min(N, i + len(sig))
    if i < N: b[i:j] += sig[:j - i]
def pad(f, d, a):
    n = int((d + 2) * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for k, aa in [(1, 1), (2, .3), (3, .1)]:
        for det in (-.12, .12): s += aa * np.sin(2 * np.pi * f * k * (1 + det / 100) * t + rng.random() * 6.28)
    return (s * np.minimum(1, t / 1.5) * np.clip((d + 2 - t) / 2, 0, 1) * a).astype(np.float32)
def pluck(f, a):
    n = int(1.8 * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) + .4 * np.sin(4 * np.pi * f * t) * np.exp(-t * 3)
    return (s * np.exp(-t * 2.6) * np.minimum(1, t / .004) * a).astype(np.float32)
for a, b, prog, cl in SECT:
    t0 = a; i = 0
    while t0 < b - 0.2:
        d = min(cl, b - t0); ch = CH[prog[i % 4]]
        for m in ch: sg = pad(midi(m), d, .04); add(L, t0, sg); add(Rr, t0, sg)
        bs = pad(midi(ch[0] - 12), d, .05); add(L, t0, bs); add(Rr, t0, bs)
        arp = [x + 12 for x in [ch[0], ch[2], ch[1], ch[3]]]; tt = t0; k = 0
        while tt < t0 + d - .05:
            sg = pluck(midi(arp[k % 4]), .035); pan = .35 + .3 * (k % 2); add(L, tt, sg * (1 - pan)); add(Rr, tt, sg * pan); tt += 0.45; k += 1
        t0 += d; i += 1
for b in (L, Rr):
    for dl, g in [(.113, .25), (.229, .18), (.371, .12)]:
        k = int(dl * SR); b[k:] += g * b[:-k].copy()
t = np.arange(N) / SR; env = np.minimum(1, t / 2.0) * np.clip((TOTAL - t) / 3.0, 0, 1)
L *= env; Rr *= env; pk = max(abs(L).max(), abs(Rr).max()); L /= pk / .6; Rr /= pk / .6
with wave.open('music.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.stack([L, Rr], 1) * 32767).astype(np.int16).tobytes())

# ---------- SFX cues (file, time, gain dB, max dur, fade out)
X = 'sfx/'
FX = [(X + 'sfx1_whoosh.mp3', 0.0, -6, 2.0, 0.5),
      (X + 'sfx6_celengan.mp3', wt(1, 'sebulan'), -8, 1.6, 0.4),
      (X + 'sfx9_mesin_waktu.mp3', wt(5, 'mesin'), -6, 2.5, 0.6),
      (X + 'sfx2_kalkulator.mp3', wt(10, 'total'), -8, 1.6, 0.4),
      (X + 'sfx3_detak_jam.mp3', wt(20, 'godaan'), -8, 2.0, 0.5),
      (X + 'sfx4_notif_turun.mp3', wt(26, 'turun'), -6, 2.0, 0.4),
      (X + 'sfx5_notif_naik.mp3', wt(34, 'mulai'), -7, 1.6, 0.4),
      (X + 'sfx10_bola_salju.mp3', wt(38, 'bola'), -6, 2.5, 0.6),
      (X + 'sfx5_notif_naik.mp3', wt(47, 'naik'), -7, 1.6, 0.4),
      (X + 'sfx4_notif_turun.mp3', wt(50, 'turun'), -7, 2.0, 0.4),
      (X + 'sfx3_detak_jam.mp3', wt(51, 'telat'), -8, 2.0, 0.5),
      (X + 'sfx4_notif_turun.mp3', wt(58, 'tidak'), -8, 1.6, 0.4),
      (X + 'sfx8_kunci.mp3', wt(65, 'otomatis'), -7, 1.4, 0.3),
      (X + 'sfx6_celengan.mp3', wt(65, 'terpotong'), -8, 1.6, 0.4),
      (X + 'sfx9_mesin_waktu.mp3', wt(66, 'mesin'), -7, 2.5, 0.6)]
for i in (16, 22, 30, 35, 39):
    FX.append((X + 'sfx9_mesin_waktu.mp3', st(i) + 0.05, -10, 1.4, 0.4))
for i in (17, 24, 31, 36, 40):
    FX.append((X + 'sfx2_kalkulator.mp3', st(i) + 0.15, -10, 1.2, 0.3))
for w in ['terlalu', 'pindah', 'menarik']:
    FX.append((X + 'sfx7_centang.mp3', wt(57, 'tiga') + 0.4 + 0.5 * ['terlalu', 'pindah', 'menarik'].index(w), -10, 0.6, 0.1))
for i, w in [(62, 'pertama'), (63, 'kedua'), (64, 'ketiga'), (65, 'keempat')]:
    FX.append((X + 'sfx7_centang.mp3', wt(i, w), -10, 0.6, 0.1))

args = ['ffmpeg', '-y', '-v', 'error', '-i', '.build/long_voice.wav', '-i', 'music.wav']
filt = ['[0:a]aresample=48000,aformat=channel_layouts=stereo[v]', '[1:a]aresample=48000,volume=-17dB[m]']; labels = ['[v]', '[m]']
for n, (f, t0, g, d, fo) in enumerate(FX):
    args += ['-i', f]; idx = n + 2
    filt.append(f'[{idx}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{d:.3f},asetpts=N/SR/TB,volume={g}dB,afade=t=out:st={max(0, d - fo):.3f}:d={fo},adelay={int(max(0, t0) * 1000)}|{int(max(0, t0) * 1000)}[f{idx}]')
    labels.append(f'[f{idx}]')
filt.append(''.join(labels) + f'amix=inputs={len(labels)}:normalize=0:duration=first,atrim=0:{TOTAL:.3f},alimiter=limit=0.9,loudnorm=I=-14:TP=-1.5:LRA=11[o]')
args += ['-filter_complex', ';'.join(filt), '-map', '[o]', '-ar', '48000', 'final_mix.wav']
subprocess.run(args, check=True)
print('mix ok', len(FX), 'sfx cues')
