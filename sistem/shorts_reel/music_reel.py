import numpy as np, wave, json
SR = 44100; TOTAL = json.load(open('reel_timeline.json'))['total']; N = int(SR * TOTAL)
rng = np.random.default_rng(30)
midi = lambda m: 440.0 * 2 ** ((m - 69) / 12)
CH = {'Am': [57, 60, 64, 69], 'F': [53, 57, 60, 65], 'C': [48, 55, 60, 64], 'G': [55, 59, 62, 67], 'Fmaj7': [53, 57, 60, 64], 'Em': [52, 55, 59, 64], 'D': [50, 57, 62, 66], 'Bm': [47, 54, 59, 62], 'A': [45, 52, 57, 61], 'G2': [43, 50, 55, 59]}
SECT = [(0, 19.6, ['Am', 'F', 'C', 'G'], 3.3, True), (19.6, 36.1, ['F', 'C', 'G', 'Am'], 3.3, True), (36.1, TOTAL, ['C', 'G', 'F', 'C'], 3.3, True)]
L = np.zeros(N, np.float32); Rr = np.zeros(N, np.float32)
def add(b, st, sig):
    i = int(st * SR); j = min(N, i + len(sig))
    if i < N: b[i:j] += sig[:j - i]
def pad(f, d, a):
    n = int((d + 1.5) * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for k, aa in [(1, 1), (2, .3), (3, .1)]:
        for det in (-.12, .12): s += aa * np.sin(2 * np.pi * f * k * (1 + det / 100) * t + rng.random() * 6.28)
    return (s * np.minimum(1, t / 0.9) * np.clip((d + 1.5 - t) / 1.5, 0, 1) * a).astype(np.float32)
def pluck(f, a):
    n = int(1.8 * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) + .45 * np.sin(4 * np.pi * f * t) * np.exp(-t * 3) + .2 * np.sin(6 * np.pi * f * t) * np.exp(-t * 5)
    return (s * np.exp(-t * 2.4) * np.minimum(1, t / .004) * a).astype(np.float32)
for a, b, prog, cl, pl in SECT:
    t0 = a; i = 0
    while t0 < b - 0.2:
        d = min(cl, b - t0); ch = CH[prog[i % 4]]
        for m in ch: sg = pad(midi(m), d, .045); add(L, t0, sg); add(Rr, t0, sg)
        bass = pad(midi(ch[0] - 12), d, .06); add(L, t0, bass); add(Rr, t0, bass)
        arp = [x + 12 for x in [ch[0], ch[1], ch[2], ch[3], ch[2], ch[1]]]; tt = t0; k = 0
        while tt < t0 + d - .05:
            sg = pluck(midi(arp[k % 6]), .055 if a > 0 else .04); pan = .3 + .4 * ((k % 3) / 2)
            add(L, tt, sg * (1 - pan)); add(Rr, tt, sg * pan); tt += 0.4125; k += 1
        t0 += d; i += 1
for b in (L, Rr):
    for dl, g in [(.113, .25), (.229, .18), (.371, .12)]:
        k = int(dl * SR); b[k:] += g * b[:-k].copy()
t = np.arange(N) / SR; env = np.minimum(1, t / 1.0) * np.clip((TOTAL - t) / 2.0, 0, 1)
L *= env; Rr *= env; pk = max(abs(L).max(), abs(Rr).max()); L /= pk / .6; Rr /= pk / .6
with wave.open('reel_music.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.stack([L, Rr], 1) * 32767).astype(np.int16).tobytes())
print('ok')
