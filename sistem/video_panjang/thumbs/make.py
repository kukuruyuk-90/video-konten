import json, os, copy, subprocess, shutil
os.chdir(os.path.dirname(os.path.abspath(__file__)) + '/..')
src = open('build_script.py').read(); src = src[:src.index(open('_tail.py').read()[:200])]
g = {'__file__': os.path.abspath('build_script.py')}; exec(src, g); globals().update({k: v for k, v in g.items() if not k.startswith('__')})
base = json.load(open('script.json'))
WH = '#FFFFFF'
V = {}
KAMU_W = dict(KAMU)
V['utama_versus'] = dict(bg='cream', elements=[
    dict(type='rect', x=480, y=540, w=960, h=1080, color='#D3EAD9', z=-1, boil=False),
    dict(type='rect', x=1440, y=540, w=960, h=1080, color='#F6D9C4', z=-1, boil=False),
    TXT(480, 170, 'MULAI SEKARANG', 92, color=GREEN),
    TXT(1440, 170, 'TELAT 5 TAHUN', 92, color=RED),
    TXT(480, 330, '±Rp260 jt', 150, weight=900),
    TXT(1440, 330, '±Rp158 jt', 150, weight=900),
    dict(type='circle', x=960, y=560, r=100, color=NAVY, boil=False), TXT(960, 562, 'VS', 96, color=WH),
    P(480, 1120, 1.45, mood='happy', pose='arms_up', **KAMU),
    P(1440, 1120, 1.45, mood='shock', pose='stand', **KAMU),
    PILL(960, 990, 'Setoran SAMA: Rp500 rb/bulan', NAVY, 52)])
V['alt1_pov'] = dict(bg='sky', elements=[
    dict(type='title_box', x=50, y=230, w=1080, heading='POV: 20 tahun lagi', box='Rp500 rb-mu\nsudah jadi ±Rp260 jt', headingSize=120, boxSize=104, fit=True, inset=26),
    dict(MACHINE(1290, 330, 0.55, '20'), boil=False),
    P(1600, 1090, 1.6, mood='grin', pose='arms_up', **KAMU20)])
V['alt2_vs'] = dict(bg='cream', elements=[
    dict(type='rect', x=480, y=540, w=960, h=1080, color='#E4E1DA', z=-1, boil=False),
    dict(type='rect', x=1440, y=540, w=960, h=1080, color='#D3EAD9', z=-1, boil=False),
    TXT(480, 170, 'CUMA DISIMPAN', 92, color='#6B7280'),
    TXT(1440, 170, 'DIINVESTASIKAN', 92, color=GREEN),
    TXT(480, 330, 'Rp120 jt', 150, weight=900),
    TXT(1440, 330, '±Rp260 jt', 150, weight=900),
    dict(type='circle', x=960, y=560, r=100, color=NAVY, boil=False), TXT(960, 562, 'VS', 96, color=WH),
    dict(ROOSTER(230, 780, 0.8), boil=False),
    P(600, 1120, 1.45, mood='worried', pose='shrug', **KAMU),
    P(1440, 1120, 1.45, mood='grin', pose='arms_up', **KAMU),
    PILL(960, 990, 'Uang SAMA, hasil 2× lipat lebih', NAVY, 52)])
os.makedirs('thumbs/out', exist_ok=True)
for name, th in V.items():
    s = copy.deepcopy(base); s['thumbnail'] = {'long': th}
    json.dump(s, open('thumbs/script.json', 'w'), ensure_ascii=False)
    r = subprocess.run(['node', 'engine/render.mjs', 'thumbs/script.json', '--only', 'thumb', '--voice', 'none'], capture_output=True, text=True, timeout=300)
    shutil.copy('thumbs/output/thumbnail.jpg', f'thumbs/out/{name}.jpg'); print(name, r.returncode, r.stderr[-300:])
