import json, os, copy, subprocess, shutil
os.chdir(os.path.dirname(os.path.abspath(__file__)) + '/..')
g = {'__file__': os.path.abspath('_head.py')}; exec(open('_head.py').read() + open('_scenes.py').read(), g); globals().update({k: v for k, v in g.items() if not k.startswith('__')})
base = json.load(open('script.json'))
WH = '#FFFFFF'
V = {}
V['2_angka_raksasa'] = dict(bg='night', elements=[
    TXT(640, 250, 'Rumah Rp300 jt', 90, color=WH),
    TXT(640, 380, 'dibayar jadi...', 70, color='#C9CFDB', weight=800),
    TXT(640, 600, '*Rp625 jt*', 250, color=WH, accent=GOLD),
    PILL(640, 820, '±Rp355 jt cuma bunga', RED, 56),
    dict(RECEIPT(1360, 400, 'Cicilan KPR', 1.25, rot=-8), boil=False),
    P(1680, 1060, 1.5, mood='shock', pose='stand', **NADIA)])
V['3_versus'] = dict(bg='cream', elements=[
    dict(type='rect', x=480, y=540, w=960, h=1080, color='#F6D9C4', z=-1, boil=False),
    dict(type='rect', x=1440, y=540, w=960, h=1080, color='#D3EAD9', z=-1, boil=False),
    TXT(480, 190, 'KPR', 210, color=RED), TXT(1440, 190, 'TUNAI', 210, color=GREEN),
    TXT(480, 340, '20 tahun nyicil', 70, weight=800), TXT(1440, 340, '21 tahun nabung', 70, weight=800),
    dict(CALC(330, 640, 0.75, 'Cicilan', '65% gaji'), boil=False),
    dict(ROOSTER(1640, 660, 0.95), boil=False),
    dict(type='circle', x=960, y=300, r=110, color=NAVY, boil=False), TXT(960, 300, 'VS', 110, color=WH),
    P(960, 1080, 1.55, mood='worried', pose='shrug', **NADIA)])
V['4_closeup_ekspresi'] = dict(bg='sky', elements=[
    P(560, 1900, 3.6, mood='shock', pose='stand', **NADIA),
    TXT(1400, 330, '21 TAHUN', 190, color=INK),
    TXT(1400, 520, 'NABUNG *DULU?!*', 120, accent=RED),
    PILL(1400, 720, 'baru bisa beli rumah tunai', BLUE, 54)])
V['5_pilihan_pintu'] = dict(bg='navy', elements=[
    TXT(960, 170, 'Kamu pilih *pintu* yang mana?', 110, color=WH, accent=GOLD),
    dict(type='spotlight', x=1530, y=640, r=330),
    dict(DOOR(390, 640, 1, 0.95), boil=False), dict(DOOR(770, 640, 2, 0.95), boil=False),
    dict(DOOR(1150, 640, 3, 0.95), boil=False), dict(DOOR(1530, 640, 4, 0.95, True), boil=False),
    PILL(960, 960, 'Rumah tanpa KPR · 4 jalan', ORANGE, 54)])
V['6_minimalis_objek'] = dict(bg='sand', elements=[
    TXT(560, 360, 'Rumah', 200, color=INK), TXT(560, 570, 'Tanpa *Utang?*', 150, accent=RED),
    dict(type='rect', x=560, y=700, w=640, h=18, color=RED, boil=False),
    dict(type='house', x=1420, y=900, w=700, boil=False),
    dict(KEY(1420, 330, 1.6, rot=-20), boil=False)])
os.makedirs('thumbs/out', exist_ok=True)
for name, th in V.items():
    s = copy.deepcopy(base); s['thumbnail'] = {'long': th}
    json.dump(s, open('thumbs/script.json', 'w'), ensure_ascii=False)
    r = subprocess.run(['node', 'engine/render.mjs', 'thumbs/script.json', '--only', 'thumb'], capture_output=True, text=True, timeout=300)
    shutil.copy('thumbs/output/thumbnail.jpg', f'thumbs/out/{name}.jpg'); print(name, r.returncode, r.stderr[-200:])
shutil.copy('output/thumbnail_RumahTanpaKPR.jpg', 'thumbs/out/1_judul_tokoh.jpg')
