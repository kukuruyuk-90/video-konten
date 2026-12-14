# ---------------- build: cut clips with real word timings
def norm(s): return re.sub(r'[^\w-]', '', s.lower())
os.makedirs('clips', exist_ok=True)
import numpy as _np
def _env(p):
    x = _np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', '48000', '-f', 'f32le', '-'], capture_output=True).stdout, dtype=_np.float32)
    h = 480; n = len(x) // h
    return 20 * _np.log10(_np.sqrt((x[:n * h].reshape(n, h) ** 2).mean(1)) + 1e-6)
ENV = {i: _env(f'audio/vo{i}.mp3') for i in W}
CUTLOG = []
def quiet_cut(seg, t_end, t_next):
    """Cut in the real silence between two words (word timings are imprecise)."""
    e = ENV[seg]; lo = max(0, int((min(t_end, t_next) - 0.25) * 100)); hi = min(len(e) - 3, int((max(t_end, t_next) + 0.25) * 100))
    sm = _np.convolve(e, _np.ones(3) / 3, 'same')
    q = _np.where(sm[lo:hi] < -50)[0]
    if len(q):  # longest quiet run -> its middle
        runs = _np.split(q, _np.where(_np.diff(q) > 1)[0] + 1); r = max(runs, key=len)
        c = (lo + r[len(r) // 2]) / 100 + 0.005
        rs = (lo + r[0]) / 100; re_ = (lo + r[-1] + 1) / 100
        en_prev = min(c, rs + HALF); st_next = max(c, re_ - HALF)  # trim long silence, never speech
    else:
        c = (lo + int(_np.argmin(sm[lo:hi]))) / 100 + 0.005; en_prev = st_next = c
    CUTLOG.append((seg, round(c, 2), round(float(sm[int(c * 100)]), 1)))
    return en_prev, st_next
HALF = 0.27
def onset(seg, t_word):
    e = ENV[seg]; i = 0
    while i < len(e) and e[i] < -45: i += 1
    return max(0, min(t_word - 0.07, i / 100 - 0.06))
cursor = {i: 0 for i in W}; scenes = []; t = 0.0; timeline = []
LEAD, TAIL = 0.12, 0.18
for k, s in enumerate(S):
    seg = s['seg']; ws = W[seg]; a = cursor[seg]; j = a; n = 0
    while n < s['nsent']:
        assert j < len(ws), (k, 'kehabisan kata', seg)
        if ws[j]['text'].rstrip('"').endswith(('.', '?', '!')): n += 1
        j += 1
    b = j - 1; cursor[seg] = j
    s['narration'] = ' '.join(ws[q]['text'] for q in range(a, b + 1))
    prev_end = ws[a - 1]['end'] if a > 0 else 0
    nxt = ws[b + 1]['start'] if b + 1 < len(ws) else None
    st = quiet_cut(seg, ws[a - 1]['end'], ws[a]['start'])[1] if a > 0 else onset(seg, ws[a]['start'])
    en = quiet_cut(seg, ws[b]['end'], nxt)[0] if nxt is not None else ws[b]['end'] + s.get('clip_end_pad', 0.25)
    if nxt is None:  # extend to real end of speech
        e8 = ENV[seg]; i0 = int(ws[b]['start'] * 100)
        loud = [i for i in range(i0, len(e8)) if e8[i] > -45]
        if loud: en = max(en, loud[-1] / 100 + 0.12)
    clip = f'clips/s{k+1:02d}.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{st:.3f}', '-to', f'{en:.3f}', '-i', f'audio/vo{seg}.mp3', '-af', 'afade=t=in:d=0.01,areverse,afade=t=in:d=0.02,areverse', '-ar', '48000', '-ac', '1', clip], check=True)
    words = [dict(text=ws[q]['text'], start=round(ws[q]['start'] - st, 3), end=round(ws[q]['end'] - st, 3)) for q in range(a, b + 1)]
    # validate @cues exist in this scene
    for e in s['elements']:
        cues = [e.get('at')] + list(e.get('steps') or [])
        for c in cues:
            if isinstance(c, str) and c.startswith('@'):
                wd = re.split(r'[/+#]', c[1:])[0]
                assert any(norm(w['text']).startswith(wd) for w in words), (k + 1, c, s['narration'][:60])
    dur_clip = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', clip]))
    first_in_seg = a == 0; last_in_seg = nxt is None
    lead = s.get('lead', LEAD if first_in_seg else 0.0); tail = s.get('tail', TAIL if last_in_seg else 0.0)
    scene = {kk: vv for kk, vv in s.items() if kk not in ('seg', 'nsent', 'clip_start_pad', 'clip_end_pad')}
    scene['elements'] = [e for e in scene['elements'] if not (e['type'] == 'text' and e['text'] == '')]
    for e in scene['elements']:
        if e.get('steps') is None: e.pop('steps', None)
        if e['type'] == 'card' and 'scale' not in e: e['scale'] = 1.3
        elif e['type'] in ('card', 'rows') and e.get('scale', 1.0) <= 1.15:
            f = 1.5; e['scale'] = round(e.get('scale', 1.0) * f, 3); e['w'] = round(e['w'] / f)
    scene.update(audio=clip, words=words, lead=lead, tail=tail)
    scenes.append(scene)
    dur = math.ceil((lead + dur_clip + tail) * FPS) / FPS
    timeline.append(dict(i=k + 1, seg=seg, start=round(t, 3), dur=round(dur, 3), voice_start=round(t + lead, 3)))
    t += dur
for seg in W: assert cursor[seg] == len(W[seg]), (seg, cursor[seg], len(W[seg]))
TITLE = 'Sisihkan 500 Ribu Sebulan Mulai Sekarang, 20 Tahun Lagi Jadi Segini'
script = {
    "title": TITLE, "slug": "sisihkan-500-ribu-20-tahun",
    "disclaimer_text": "Konten ini hanya edukasi, bukan ajakan atau rekomendasi investasi. Lakukan riset mandiri sebelum mengambil keputusan keuangan.",
    "youtube": {"title": TITLE, "description": "", "tags": []},
    "thumbnail": {"long": THUMB},
    "long": {"lead": LEAD, "tail": TAIL, "scenes": scenes}}
json.dump(script, open('script.json', 'w'), ensure_ascii=False, indent=1)
json.dump(dict(total=round(t, 3), scenes=timeline), open('timeline.json', 'w'), indent=1)
print('scenes', len(scenes), 'total %.1f s (%.2f min)' % (t, t / 60))
