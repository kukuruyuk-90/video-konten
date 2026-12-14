
# ================= 1 JAN — "Sisihkan 500 Ribu Sebulan, 20 Tahun Lagi Jadi Segini"
KAMU = dict(hairStyle='hijab', hijab='#4E9A7F', shirt='#F2C14E', pants=NAVY, bag='#B85A2B')
KAMU20 = dict(hairStyle='hijab', hijab='#4E9A7F', shirt='#C98B5E', pants=NAVY, glasses=True, wrinkles=True, fringe='#D9D9D9')
C0, C4, C7, C10 = GREY, TEAL, GREEN, ORANGE
WH = '#FFFFFF'

def SIGN(x, y, n, label, color=BLUE, s=1.0, **k):
    m = (f'<rect x="138" y="150" width="24" height="250" fill="#8C6A4F" {SW6}/>'
         f'<rect x="10" y="10" width="280" height="160" rx="22" fill="{color}" {SW6}/>'
         + T_(150, 62, f'PEMBERHENTIAN {n}', 24, WH, 800) + T_(150, 135, label, 62, WH, 900))
    return dict(type='svg', x=x, y=y, w=300, h=410, markup=m, scale=s, **k)

def MACHINE(x, y, s=1.0, year='0', **k):
    m = (f'<path d="M80 380 L60 430 M320 380 L340 430" stroke="{INK}" stroke-width="12" stroke-linecap="round"/>'
         f'<line x1="200" y1="40" x2="200" y2="0" stroke="{INK}" stroke-width="8"/><circle cx="200" cy="0" r="14" fill="{GOLD}" {SW6}/>'
         f'<rect x="20" y="40" width="360" height="350" rx="60" fill="{NAVY}" {SW6}/>'
         f'<circle cx="135" cy="190" r="78" fill="#BFE3F5" {SW6}/><path d="M95 160 Q120 130 150 140" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>'
         f'<rect x="232" y="120" width="124" height="96" rx="14" fill="#1E2433" {SW6}/>'
         + T_(294, 152, 'TAHUN', 20, '#9FE3B8', 800) + T_(294, 200, year, 44, '#9FE3B8', 900) +
         f'<circle cx="262" cy="280" r="18" fill="{RED}" {SW6}/><circle cx="322" cy="280" r="18" fill="{GOLD}" {SW6}/>'
         f'<rect x="60" y="320" width="280" height="22" rx="11" fill="{TEAL}" {SW6}/>')
    return dict(type='svg', x=x, y=y, w=400, h=440, markup=m, scale=s, **k)

def SNOWBALL(x, y, s=1.0, **k):
    m = (f'<circle cx="100" cy="100" r="88" fill="#FFFFFF" {SW6}/><path d="M40 150 A 88 88 0 0 0 170 150" fill="none" stroke="#C9D8EA" stroke-width="16"/>'
         + ''.join(f'<circle cx="{a}" cy="{b}" r="7" fill="#C9D8EA"/>' for a, b in [(70, 70), (120, 60), (140, 110), (80, 120), (105, 95)]))
    return dict(type='svg', x=x, y=y, w=200, h=200, markup=m, scale=s, **k)

def LANES(x, y, s=1.0, **k):
    m = ''
    for i, (c, lb) in enumerate([(C0, '0%'), (C4, '4%'), (C7, '7%')]):
        yy = 20 + i * 150
        m += f'<rect x="10" y="{yy}" width="1380" height="120" rx="24" fill="#EFE6D4" {SW6}/>'
        m += f'<line x1="200" y1="{yy+60}" x2="1360" y2="{yy+60}" stroke="#fff" stroke-width="8" stroke-dasharray="40 26"/>'
        m += f'<rect x="20" y="{yy+12}" width="160" height="96" rx="20" fill="{c}" {SW6}/>' + T_(100, yy + 78, lb, 52, WH)
    return dict(type='svg', x=x, y=y, w=1400, h=470, markup=m, scale=s, **k)

def ROAD5(x, y, s=1.0, **k):
    m = f'<line x1="40" y1="120" x2="1560" y2="120" stroke="{INK}" stroke-width="14" stroke-linecap="round"/>'
    for i, lb in enumerate(['Th 1', 'Th 5', 'Th 10', 'Th 15', 'Th 20']):
        cx = 120 + i * 340; c = [BLUE, GREEN, TEAL, ORANGE, RED][i]
        m += f'<circle cx="{cx}" cy="120" r="34" fill="{c}" {SW6}/>' + T_(cx, 132, str(i + 1), 34, WH) + T_(cx, 220, lb, 46, INK)
    return dict(type='svg', x=x, y=y, w=1600, h=250, markup=m, scale=s, **k)

def GRID20(x, y, s=1.0, **k):
    m = ''
    for i in range(20):
        cx = 20 + (i % 10) * 110; cy = 20 + (i // 10) * 130; miss = i in (8, 9)
        m += f'<rect x="{cx}" y="{cy}" width="96" height="96" rx="14" fill="{"#D7DCE6" if miss else GREEN}" {SW6}/>'
        m += T_(cx + 48, cy + 62, str(i + 1), 36, INK if miss else WH)
        if miss: m += f'<path d="M{cx+14} {cy+14} L{cx+82} {cy+82} M{cx+82} {cy+14} L{cx+14} {cy+82}" stroke="{RED}" stroke-width="9" stroke-linecap="round"/>'
    return dict(type='svg', x=x, y=y, w=1140, h=280, markup=m, scale=s, **k)

def STAIRS(x, y, s=1.0, **k):
    m = ''.join(f'<rect x="{20 + i * 100}" y="{360 - (i + 1) * 60}" width="90" height="{(i + 1) * 60}" rx="10" fill="{GREEN}" {SW6}/>' for i in range(6))
    return dict(type='svg', x=x, y=y, w=640, h=380, markup=m, scale=s, **k)

def BARS(items, steps, x=1180, y=850, w=1100, h=560, size=38):
    return dict(type='bars', x=x, y=y, w=w, h=h, size=size, items=items, steps=steps)
def B(label, v, c, vl): return dict(label=label, value=v, color=c, valueLabel=vl)
def STOP_TAG(n, yr, c): return TAG(f"PEMBERHENTIAN {n} · TAHUN {yr}", c)
P0 = [0, 6, 12, 18, 24, 30, 36, 42, 48, 54, 60, 66, 72, 78, 84, 90, 96, 102, 108, 114, 120]
P7 = [0, 6.2, 12.9, 20.1, 27.7, 35.8, 44.6, 53.9, 63.9, 74.6, 86.5, 99.0, 112.4, 126.8, 142.1, 158.5, 176.1, 195.0, 215.2, 236.9, 260.5]
WIG = [10, 14, 11, 17, 13, 20, 16, 23, 19, 27, 24, 31]
WIGX = [10, 20, 8, 26, 12, 34, 14, 40, 18, 46, 24, 54]

# ================= SEGMEN 1 — HOOK + ATURAN (20)
sc(1, 1, 'night', [
    TXT(960, 230, "*Rp500 ribu* / bulan", 120, color=WH, accent=GOLD, at=0.0),
    ROOSTER(960, 610, 1.3, at=0.1, z=5), COINDROP(960, 610, '@sebulan', 1.3)], disclaimer=DISC)
sc(1, 1, 'navy', [
    MACHINE(560, 560, 1.15, '20', at=0.05),
    TXT(1350, 380, "20 tahun lagi", 96, color=WH, at='@dua'),
    TXT(1350, 560, "jadi *segini?*", 110, color=WH, accent=GOLD, at='@segini')], disclaimer=DISC)
sc(1, 3, 'cream', [
    CARD(380, 470, 420, 'Bisa', value='Rp120 jt', color=C0, at='@seratus'),
    CARD(960, 470, 420, 'Bisa', value='±Rp260 jt', color=C7, at='@dua#2'),
    CARD(1540, 470, 420, 'Bahkan bisa', value='±Rp385 jt', color=C10, at='@bahkan')], disclaimer=DISC)
sc(1, 2, 'mint', [
    ROOSTER(420, 450, 0.8, at=0.05), ROOSTER(960, 450, 0.8, at=0.15), ROOSTER(1500, 450, 0.8, at=0.25),
    PILL(420, 260, "Rp500 rb", BLUE, 40, at='@angka'), PILL(960, 260, "Rp500 rb", BLUE, 40, at='@angka+0.15'), PILL(1500, 260, "Rp500 rb", BLUE, 40, at='@angka+0.3'),
    TXT(960, 760, "Bedanya: *keputusan kecil*", 84, accent=ORANGE, at='@membedakan')], disclaimer=DISC)
sc(1, 1, 'navy', [
    MACHINE(1150, 540, 1.3, '0', at=0.05, loop='bob'),
    P(560, 1060, 1.1, mood='grin', pose='point', **KAMU, at=0.1),
    TXT(560, 200, "Naik *mesin waktu*", 84, color=WH, accent=GOLD, at='@mesin')], disclaimer=DISC)
sc(1, 1, 'sky', [
    TXT(960, 220, "Berhenti di *5 titik*", 90, accent=BLUE, at='@lima'),
    ROAD5(960, 560, 1.0, at='@pertama', **{'in': 'draw'})], disclaimer=DISC)
sc(1, 1, 'peach', [
    P(480, 1060, 1.1, mood='happy', pose='think', **KAMU, at=0.05),
    CARD(1020, 470, 360, 'Di setiap titik', value='Angkanya', icon=dict(type='icon', name='chart_up', color=GREEN), color=GREEN, at='@angkanya'),
    CARD(1560, 470, 360, 'dan juga', value='Rasanya', icon=dict(type='icon', name='heart', color=RED), color=RED, at='@rasakan')], disclaimer=DISC, tail=0.6)
sc(1, 2, 'mint', [
    TAG("ATURAN MAIN", GREEN),
    CARD(620, 470, 520, 'Setiap bulan', value='Rp500 rb', color=BLUE, at='@setiap'),
    ROOSTER(1350, 500, 1.2, at='@menyisihkan', z=5), COINDROP(1350, 500, '@lima', 1.2)], disclaimer=DISC)
sc(1, 1, 'cream', [
    PILL(560, 380, "~~Lebih~~", GREY, 60, at='@lebih'), PILL(560, 560, "~~Kurang~~", GREY, 60, at='@kurang'),
    TXT(1300, 470, "Tetap *Rp500 rb*", 96, accent=BLUE, at='@tidak#2')], disclaimer=DISC)
sc(1, 1, 'white', [
    CALC(520, 520, 1.0, 'Rp500 rb × 240', '= Rp120 jt', at=0.05),
    TXT(1300, 380, "20 tahun = 240 bulan", 64, at='@selama'),
    TXT(1300, 560, "Total setor: *Rp120 jt*", 84, accent=BLUE, at='@total')], disclaimer=DISC)
sc(1, 1, 'navy', [
    TXT(960, 150, "Kita bandingkan *3 jalur*", 84, color=WH, accent=GOLD, at='@bandingkan'),
    LANES(960, 560, 1.0, at='@tiga', **{'in': 'left'})], disclaimer=DISC)
sc(1, 1, 'cream', [
    TAG("JALUR 1 · 0%", C0),
    ROOSTER(560, 500, 1.4, at=0.05),
    TXT(1300, 400, "0%", 220, color=C0, at='@nol'),
    PILL(1300, 600, "Disimpan tanpa hasil", C0, 46, at='@tanpa')], disclaimer=DISC)
sc(1, 1, 'mint', [
    TAG("JALUR 2 · 4%", C4),
    ICON('shield', 560, 480, 300, C4, at=0.05),
    TXT(1300, 380, "4%", 220, color=C4, at='@empat'),
    PILL(1300, 570, "Lebih tenang", C4, 46, at='@tenang'),
    PILL(1300, 690, "ilustrasi rata-rata per tahun", GREY, 36, at='@ilustrasi')], disclaimer=DISC)
sc(1, 1, 'sky', [
    TAG("JALUR 3 · 7%", C7),
    dict(type='line_chart', x=560, y=520, w=760, h=460, title='Naik turun lebih terasa', drawDelay=0.1, drawDur=3.0, at=0.05,
         series=[dict(points=WIG, color=C7, width=7)]),
    TXT(1400, 400, "7%", 220, color=C7, at='@tujuh'),
    PILL(1400, 600, "ilustrasi per tahun", GREY, 40, at='@ilustrasi')], disclaimer=DISC)
sc(1, 2, 'lavender', [
    STAMP(560, 330, 'ILUSTRASI', RED, 1.1, at='@ilustrasi'),
    dict(type='line_chart', x=560, y=650, w=760, h=380, title='', drawDelay=0.1, drawDur=2.5, at='@lurus',
         series=[dict(points=WIG, color=C7, width=7)]),
    PILL(1380, 420, "Tidak pernah lurus", NAVY, 50, at='@lurus'),
    PILL(1380, 580, "Tidak ada yang dijamin", RED, 50, at='@dijamin')], disclaimer=DISC, tail=0.6)

# ================= SEGMEN 2 — TAHUN 1 & TAHUN 5 (22)
sc(2, 1, 'navy', [
    STOP_TAG(1, 1, BLUE),
    MACHINE(620, 560, 1.15, '1', at=0.05, shakeAt=0.3),
    SIGN(1300, 560, 1, 'TAHUN 1', BLUE, 1.2, at='@pertama')], disclaimer=DISC)
sc(2, 2, 'white', [
    STOP_TAG(1, 1, BLUE),
    BARS([B('Jalur 0%', 6, C0, 'Rp6 jt'), B('Jalur 7%', 6.2, C7, '±Rp6,2 jt')], ['@nol', '@tujuh'], x=960, w=900)], disclaimer=DISC)
sc(2, 1, 'cream', [
    TXT(960, 300, "Selisihnya cuma", 80, at=0.05),
    CARD(960, 560, 600, 'Selisih', value='±Rp200 ribu', color=ORANGE, at='@dua')], disclaimer=DISC)
sc(2, 2, 'peach', [
    P(620, 1060, 1.1, mood='neutral', pose='shrug', **KAMU, at=0.05),
    PILL(620, 300, "Rasanya biasa sekali", GREY, 44, at='@biasa'),
    dict(type='bubble', kind='thought', x=1350, y=420, w=640, h=230, text='"Segini doang?"', size=64, at='@segini')], disclaimer=DISC)
sc(2, 2, 'pink', [
    P(560, 1060, 1.1, mood='worried', pose='hold_phone', **KAMU, at=0.05),
    TXT(1300, 200, "Godaan *paling besar*", 76, accent=RED, at='@godaan'),
    CARD(1060, 520, 220, 'Diskon', icon=dict(type='icon', name='cart', color=RED), color=RED, at='@diskon'),
    CARD(1400, 520, 220, 'Liburan', icon=dict(type='icon', name='car', color=ORANGE), color=ORANGE, at='@liburan'),
    CARD(1740, 520, 220, 'Ponsel baru', icon=dict(type='icon', name='phone', color=BLUE), color=BLUE, at='@ponsel')], disclaimer=DISC)
sc(2, 2, 'mint', [
    TXT(960, 200, "Bukan soal *angka*", 90, accent=GREEN, at='@bukan'),
    TXT(960, 380, "Bukti: kamu bisa menyisihkan *12 kali* berturut-turut", 56, accent=BLUE, at='@membuktikan')]
   + [ICON('check', 300 + i * 120, 600, 90, GREEN, at=f'@membuktikan+{0.2 + i * 0.18:.2f}') for i in range(12)], disclaimer=DISC, tail=0.6)
sc(2, 1, 'navy', [
    STOP_TAG(2, 5, GREEN),
    MACHINE(620, 560, 1.15, '5', at=0.05, shakeAt=0.3),
    SIGN(1300, 560, 2, 'TAHUN 5', GREEN, 1.2, at='@kedua')], disclaimer=DISC)
sc(2, 1, 'cream', [
    STOP_TAG(2, 5, GREEN),
    CARD(700, 480, 560, 'Total setoranmu', value='Rp30 jt', color=BLUE, at='@total'),
    ROOSTER(1400, 500, 1.2, at=0.1)], disclaimer=DISC)
sc(2, 3, 'white', [
    STOP_TAG(2, 5, GREEN),
    BARS([B('Jalur 0%', 30, C0, 'Rp30 jt'), B('Jalur 4%', 33.1, C4, '±Rp33 jt'), B('Jalur 7%', 35.8, C7, '±Rp36 jt')], ['@nol', '@empat', '@tujuh'], x=960)], disclaimer=DISC)
sc(2, 1, 'cream', [
    TXT(960, 360, "Bedanya *mulai terlihat*", 90, accent=GREEN, at='@mulai'),
    PILL(960, 560, "…tapi masih tipis", GREY, 56, at='@tipis')], disclaimer=DISC)
sc(2, 2, 'lavender', [
    P(500, 1060, 1.1, mood='shock', pose='hold_phone', **KAMU, at=0.05),
    TXT(1300, 180, "Ujian: nilainya *turun*", 76, accent=RED, at='@ujian'),
    dict(type='line_chart', x=1300, y=560, w=820, h=420, title='Nilai investasi (ilustrasi)', drawDelay=0.1, drawDur=2.5, at='@nilai',
         series=[dict(points=[20, 24, 27, 30, 26, 19, 15, 17], color=RED, width=8)]),
    ICON('arrow_down', 1640, 360, 110, RED, at='@panik')], disclaimer=DISC)
sc(2, 1, 'navy', [
    P(960, 1060, 1.15, mood='sad', pose='stand', **KAMU, at=0.05),
    STAMP(960, 260, 'MENYERAH', RED, 1.2, at='@menyerah')], disclaimer=DISC)
sc(2, 1, 'sky', [
    dict(type='line_chart', x=760, y=520, w=1000, h=560, title='Jalur 7% (ilustrasi): turun itu bagian dari jalan', drawDelay=0.1, drawDur=3.5, at=0.05,
         series=[dict(points=WIG, color=C7, width=8)]),
    PILL(1600, 400, "Turun = bagian", C7, 44, at='@bagian'),
    PILL(1600, 520, "dari jalur 7%", C7, 44, at='@tujuh')], disclaimer=DISC)
sc(2, 2, 'mint', [
    CARD(620, 470, 520, 'Belum siap lihat merah?', value='Jalur 4%', icon=dict(type='icon', name='shield', color=C4), color=C4, at='@tenang'),
    P(1300, 1060, 1.1, mood='happy', pose='stand', **KAMU, at=0.1),
    PILL(1300, 260, "Bukan kekalahan ✓", GREEN, 52, at='@kekalahan')], disclaimer=DISC, tail=0.6)

# ================= SEGMEN 3 — TAHUN 10 & TAHUN 15 (22)
sc(3, 2, 'navy', [
    STOP_TAG(3, 10, TEAL),
    MACHINE(560, 560, 1.15, '10', at=0.05, shakeAt=0.3),
    SIGN(1200, 560, 3, 'TAHUN 10', TEAL, 1.2, at='@kesepuluh'),
    PILL(1600, 300, "Setengah jalan", GOLD, 44, textColor=INK, at='@setengah')], disclaimer=DISC)
sc(3, 4, 'white', [
    STOP_TAG(3, 10, TEAL),
    PILL(330, 300, "Total setor: Rp60 jt", BLUE, 40, at='@total'),
    BARS([B('Jalur 0%', 60, C0, 'Rp60 jt'), B('Jalur 4%', 73.6, C4, '±Rp74 jt'), B('Jalur 7%', 86.5, C7, '±Rp86 jt')], ['@nol', '@empat', '@tujuh#2'], x=1100, w=1100)], disclaimer=DISC)
sc(3, 2, 'cream', [
    dict(type='bar_split', x=960, y=400, w=1400, h=150, title='Jalur 7% di tahun 10: ±Rp86 jt', size=36, segments=[
        dict(label='Setoranmu Rp60 jt', value=60, color=BLUE), dict(label='Hasil ±Rp26 jt', value=26.5, color=GREEN)], steps=[0.1, '@dua']),
    TXT(960, 680, "Uangmu *bekerja*", 96, accent=GREEN, at='@bekerja')], disclaimer=DISC)
sc(3, 1, 'navy', [
    ICON('bulb', 960, 420, 280, GOLD, at=0.05, loop='bob'),
    TXT(960, 720, "Satu hal *menarik*", 90, color=WH, accent=GOLD, at='@menarik')], disclaimer=DISC)
sc(3, 2, 'sky', [
    PILL(330, 140, "MULAI TAHUN KE-11", BLUE, 40, at='@kesebelas'),
    BARS([B('Setoran setahun', 6, BLUE, 'Rp6 jt'), B('Hasil setahun', 6.5, GREEN, '±Rp6,5 jt')], ['@setoranmu', '@lebih'], x=700, w=800, h=560),
    TXT(1480, 400, "Uangmu kerja", 70, at='@artinya'),
    TXT(1480, 520, "*lebih keras*", 90, accent=GREEN, at='@keras'),
    TXT(1480, 640, "daripada kamu", 70, at='@kamu')], disclaimer=DISC, tail=0.6)
sc(3, 1, 'navy', [
    STOP_TAG(4, 15, ORANGE),
    MACHINE(620, 560, 1.15, '15', at=0.05, shakeAt=0.3),
    SIGN(1300, 560, 4, 'TAHUN 15', ORANGE, 1.2, at='@kelima')], disclaimer=DISC)
sc(3, 4, 'white', [
    STOP_TAG(4, 15, ORANGE),
    PILL(330, 300, "Total setor: Rp90 jt", BLUE, 40, at='@total'),
    BARS([B('Jalur 0%', 90, C0, 'Rp90 jt'), B('Jalur 4%', 123, C4, '±Rp123 jt'), B('Jalur 7%', 158.5, C7, '±Rp158 jt')], ['@nol', '@empat', '@tujuh'], x=1100, w=1100)], disclaimer=DISC)
sc(3, 3, 'cream', [
    TXT(960, 180, "Tahun 10 → tahun 15", 80, at='@dari'),
    CARD(620, 500, 560, 'Setoran bertambah', value='+Rp30 jt', color=BLUE, at='@bertambah'),
    CARD(1300, 500, 560, 'Nilai jalur 7% bertambah', value='+ >Rp70 jt', color=GREEN, at='@bertambah#2')], disclaimer=DISC)
sc(3, 3, 'sky', [
    TXT(960, 170, "Efek *bola salju*", 96, accent=BLUE, at='@bola'),
    dict(type='svg', x=960, y=760, w=1800, h=240, markup=f'<path d="M0 40 C 500 60, 1200 180, 1800 220 L1800 240 L0 240 Z" fill="#FFFFFF" {SW6}/>', at=0.05),
    SNOWBALL(300, 560, 0.5, at='@bola', move=[dict(to=[1450, 620], at='@hasil', dur=4.0, ease='inout')]),
    SNOWBALL(1500, 560, 1.6, at='@akhir', **{'in': 'zoom'}),
    PILL(1500, 300, "Paling terasa di akhir", ORANGE, 44, at='@akhir')], disclaimer=DISC, tail=0.6)

# ================= SEGMEN 4 — TAHUN 20 (13)
sc(4, 1, 'navy', [
    STOP_TAG(5, 20, RED),
    MACHINE(560, 560, 1.15, '20', at=0.05, shakeAt=0.3),
    SIGN(1100, 560, 5, 'TAHUN 20', RED, 1.2, at='@terakhir'),
    P(1600, 1060, 1.05, mood='happy', pose='wave', **KAMU20, at='@kedua')], disclaimer=DISC)
sc(4, 4, 'white', [
    STOP_TAG(5, 20, RED),
    PILL(330, 300, "Total setor: Rp120 jt", BLUE, 40, at='@total'),
    BARS([B('Jalur 0%', 120, C0, 'Rp120 jt'), B('Jalur 4%', 183.4, C4, '±Rp183 jt'), B('Jalur 7%', 260.5, C7, '±Rp260 jt')], ['@nol', '@empat', '@tujuh'], x=1100, w=1100)], disclaimer=DISC)
sc(4, 2, 'cream', [
    dict(type='line_chart', x=760, y=520, w=1080, h=600, title='Jalur 7% (ilustrasi), tahun 0–20', drawDelay=0.1, drawDur=3.5, at=0.05,
         xLabels=['Mulai'] + [''] * 9 + ['Th 10'] + [''] * 9 + ['Th 20'], series=[dict(points=P7, color=C7, width=8, area=True), dict(points=P0, color=C0, width=6)]),
    PILL(1620, 380, "Th 10: ±Rp86 jt", C7, 44, at='@kesepuluh')], disclaimer=DISC)
sc(4, 2, 'cream', [
    dict(type='bar_split', x=960, y=360, w=1500, h=160, title='Jalur 7% di tahun 20: ±Rp260 jt', size=36, segments=[
        dict(label='10 th pertama ±Rp86 jt', value=86.5, color=TEAL), dict(label='10 th berikutnya +±Rp170 jt', value=174, color=GREEN)], steps=[0.1, '@menambah']),
    TXT(960, 640, "*2× lipat* lebih", 110, accent=GREEN, at='@dua'),
    PILL(960, 800, "dengan setoran yang sama persis", BLUE, 44, at='@sama')], disclaimer=DISC)
sc(4, 2, 'lavender', [
    TXT(560, 330, "Kalau *10%*?", 110, accent=C10, at='@sepuluh'),
    CARD(1300, 470, 600, 'Ilustrasi 10%/tahun', value='±Rp380 jt', color=C10, at='@ilustrasinya'),
    PILL(560, 560, "ilustrasi, bukan jaminan", GREY, 40, at='@ilustrasinya')], disclaimer=DISC)
sc(4, 2, 'pink', [
    dict(type='line_chart', x=620, y=520, w=900, h=520, title='Jalur 10% (ilustrasi): lebih ekstrem', drawDelay=0.1, drawDur=3.0, at=0.05,
         series=[dict(points=WIGX, color=C10, width=8)]),
    P(1300, 1060, 1.0, mood='worried', pose='think', **KAMU, at=0.1),
    PILL(1550, 300, "Jangan pilih karena", RED, 42, at='@jangan'),
    PILL(1550, 410, "angkanya paling besar", RED, 42, at='@angkanya')], disclaimer=DISC, tail=0.6)

# ================= SEGMEN 5 — 3 HAL YANG MENGUBAH HASIL (15)
sc(5, 2, 'navy', [
    TXT(960, 200, "*3 hal* yang mengubah hasil", 90, color=WH, accent=GOLD, at='@tiga'),
    PILL(500, 500, "1 · Naikkan setoran", GREEN, 44, at='@mengubah'), PILL(960, 620, "2 · Berhenti", ORANGE, 44, at='@mengubah+0.3'), PILL(1420, 500, "3 · Telat mulai", RED, 44, at='@mengubah+0.6'),
    PILL(960, 800, "Patokan: jalur 7%", C7, 40, at='@patokan')], disclaimer=DISC)
sc(5, 1, 'mint', [
    TAG("HAL 1 · NAIKKAN SETORAN", GREEN),
    STAIRS(620, 560, 1.2, at=0.05, **{'in': 'grow'}),
    ICON('arrow_up', 1300, 480, 220, GREEN, at='@menaikkan', loop='bob')], disclaimer=DISC)
sc(5, 3, 'white', [
    TAG("HAL 1 · NAIKKAN SETORAN", GREEN),
    PILL(960, 240, "Setoran naik 5% per tahun", GREEN, 46, at='@lima'),
    CARD(620, 520, 560, 'Hasil akhir', value='±Rp385 jt', color=GREEN, at='@hasil'),
    CARD(1300, 520, 560, 'Total setor', value='±Rp198 jt', color=BLUE, at='@total'),
    PILL(960, 780, "Kecil tiap tahun → besar di akhir", ORANGE, 44, at='@dampaknya')], disclaimer=DISC)
sc(5, 1, 'peach', [
    TAG("HAL 2 · BERHENTI DI TENGAH", ORANGE),
    P(620, 1060, 1.1, mood='sad', pose='stand', **KAMU, at=0.05),
    STAMP(1300, 460, 'BERHENTI', ORANGE, 1.3, at='@berhenti')], disclaimer=DISC)
sc(5, 2, 'cream', [
    TAG("HAL 2 · BERHENTI DI TENGAH", ORANGE),
    GRID20(960, 420, 1.2, at=0.05),
    PILL(960, 680, "Tahun 9 & 10: tidak menyetor", RED, 44, at='@kesembilan'),
    CARD(960, 800, 500, 'Tidak disetor', value='Rp12 jt', color=RED, scale=0.9, at='@hanya')], disclaimer=DISC)
sc(5, 2, 'white', [
    BARS([B('Tanpa berhenti', 260.5, C7, '±Rp260 jt'), B('Berhenti 2 tahun', 234.7, ORANGE, '±Rp235 jt')], [0.1, '@turun'], x=700, w=800),
    CARD(1450, 380, 520, 'Kehilangan', value='±Rp26 jt', color=RED, at='@kehilangan'),
    PILL(1450, 640, "> 2× setoran yang terlewat", RED, 40, at='@lipat')], disclaimer=DISC)
sc(5, 1, 'lavender', [
    TAG("HAL 3 · TELAT MULAI", RED),
    NOIN(dict(type='clock', x=620, y=480, scale=1.8)),
    P(1300, 1060, 1.1, mood='worried', pose='think', **KAMU, at=0.05)], disclaimer=DISC)
sc(5, 3, 'white', [
    TAG("HAL 3 · TELAT MULAI", RED),
    BARS([B('Mulai sekarang · 20 th', 260.5, C7, '±Rp260 jt'), B('Telat 5 th · 15 th', 158.5, RED, '±Rp158 jt')], [0.1, '@hasilnya'], x=700, w=800),
    CARD(1450, 420, 520, 'Selisih', value='> Rp100 jt', color=RED, at='@selisihnya'),
    PILL(1450, 680, "hanya karena menunda", NAVY, 40, at='@menunda')], disclaimer=DISC, tail=0.6)

# ================= SEGMEN 6 — 3 KEBIASAAN + INFLASI (17)
sc(6, 1, 'navy', [
    TXT(960, 200, "*3 kebiasaan* yang diam-diam merusak", 80, color=WH, accent=GOLD, at='@kebiasaan'),
    ICON('warning', 560, 560, 220, ORANGE, at='@sering'), ICON('warning', 960, 560, 220, ORANGE, at='@sering+0.25'), ICON('warning', 1360, 560, 220, ORANGE, at='@sering+0.5')], disclaimer=DISC)
sc(6, 3, 'lavender', [
    TAG("KEBIASAAN 1 · SERING CEK SALDO", ORANGE),
    P(500, 1060, 1.1, mood='worried', pose='hold_phone', **KAMU, at=0.05),
    dict(type='phone', x=1050, y=500, scale=1.2, title='Saldo investasi', subtitle='dicek tiap hari', color=RED, messages=[
        dict(name='Hari ini', text='Turun 0,8%'), dict(name='Rasanya', text='Bencana!')], steps=['@penurunan', '@bencana']),
    PILL(1550, 420, "Tujuan 20 tahun:", GREEN, 40, at='@tujuan'),
    PILL(1550, 540, "cek sebulan sekali", GREEN, 46, at='@sebulan')], disclaimer=DISC)
sc(6, 3, 'pink', [
    TAG("KEBIASAAN 2 · PINDAH IKUT-IKUTAN", ORANGE),
    PILL(520, 380, "Hari ini: produk A ramai!", BLUE, 42, at='@hari'),
    PILL(520, 540, "Besok: produk B ramai!", PURPLE, 42, at='@besok'),
    ICON('arrow_right', 960, 460, 120, INK, at='@pindah'),
    CARD(1400, 380, 520, 'Setiap pindah', value='Kena biaya', color=RED, at='@biaya'),
    PILL(1400, 640, "Masuk saat harga sudah tinggi", RED, 40, at='@tinggi')], disclaimer=DISC)
sc(6, 3, 'peach', [
    TAG("KEBIASAAN 3 · DITARIK UNTUK KONSUMTIF", ORANGE),
    ICON('car', 400, 460, 180, ORANGE, at='@liburan'), ICON('phone', 680, 460, 180, BLUE, at='@gawai'), ICON('cart', 960, 460, 180, RED, at='@gaya'),
    SNOWBALL(1450, 480, 1.4, at=0.1, outAt='@mengecil', out='fade'), SNOWBALL(1450, 540, 0.6, at='@mengecil'),
    PILL(1450, 760, "Bola salju mengecil", RED, 42, at='@mengecil'),
    PILL(680, 700, "Sulit mulai lagi", NAVY, 40, at='@sulit')], disclaimer=DISC)
sc(6, 1, 'mint', [
    dict(type='checklist', x=1200, y=480, w=860, title='HINDARI', size=40,
         items=['Terlalu sering cek saldo', 'Pindah karena ikut-ikutan', 'Ditarik untuk konsumtif'], steps=['@menghindari', '@menghindari+0.3', '@menghindari+0.6']),
    P(440, 1060, 1.1, mood='grin', pose='arms_up', **KAMU, at='@selangkah')], disclaimer=DISC, tail=0.6)
sc(6, 2, 'navy', [
    TAG("JUJUR SOAL INFLASI", RED),
    TXT(960, 360, "Rp260 jt (20 tahun lagi)", 80, color=WH, at='@dua'),
    TXT(960, 520, "*≠*", 140, color=WH, accent=GOLD, at='@sama'),
    TXT(960, 690, "Rp260 jt (hari ini)", 80, color=WH, at='@hari')], disclaimer=DISC)
sc(6, 1, 'cream', [
    PILL(960, 180, "Inflasi 3% per tahun (ilustrasi)", RED, 44, at='@inflasi'),
    CARD(560, 500, 560, 'Nilai di tahun 20', value='±Rp260 jt', color=C7, at='@daya'),
    ICON('arrow_right', 960, 500, 120, INK, at='@setara'),
    CARD(1360, 500, 560, 'Daya beli hari ini', value='±Rp144 jt', color=ORANGE, at='@seratus')], disclaimer=DISC)
sc(6, 3, 'white', [
    CARD(560, 400, 560, 'Jalur 7%', value='Tetap lebih baik', color=C7, at='@tetap'),
    CARD(1360, 400, 560, 'Jalur 0% · Rp120 jt', value='Daya beli menyusut', color=C0, at='@seratus'),
    ICON('arrow_down', 1640, 400, 90, RED, at='@menyusut'),
    TXT(960, 720, "Daya beli: *tumbuh* atau menyusut?", 76, accent=GREEN, at='@pertanyaannya')], disclaimer=DISC, tail=0.6)

# ================= SEGMEN 7 — MULAI DARI MANA + PENUTUP (15)
sc(7, 1, 'sky', [
    P(620, 1060, 1.1, mood='neutral', pose='think', **KAMU, at=0.05),
    ICON('question', 1300, 440, 260, BLUE, at='@mulai', loop='bob'),
    TXT(1300, 760, "Mulai dari *mana?*", 84, accent=BLUE, at='@mana')], disclaimer=DISC)
sc(7, 2, 'mint', [
    TAG("LANGKAH 1 · FONDASI AMAN", GREEN),
    CARD(560, 470, 560, 'Dana darurat', value='Sudah aman', icon=dict(type='icon', name='shield', color=GREEN), color=GREEN, at='@dana'),
    CARD(1360, 470, 560, 'Utang konsumtif', value='Tidak ada', icon=dict(type='icon', name='x', color=RED), color=RED, at='@utang'),
    PILL(960, 800, "Bukan untuk uang yang dibutuhkan bulan depan", NAVY, 40, at='@bulan')], disclaimer=DISC)
sc(7, 3, 'cream', [
    TAG("LANGKAH 2 · TENTUKAN TUJUAN", BLUE),
    CARD(560, 480, 600, 'Tujuan 20 tahun', value='Boleh lebih naik turun', color=C7, at='@dua'),
    CARD(1360, 480, 600, 'Tujuan 3 tahun', value='Jalur lebih tenang', color=C4, at='@tiga')], disclaimer=DISC)
sc(7, 1, 'white', [
    TAG("LANGKAH 3 · KENALI RISIKO", TEAL),
    CARD(560, 470, 560, 'Kenali', value='Profil risikomu', color=TEAL, at='@profil'),
    ICON('shield', 1300, 420, 240, BLUE, at='@platform'),
    PILL(1300, 680, "Platform resmi diawasi OJK", BLUE, 44, at='@diawasi')], disclaimer=DISC)
sc(7, 2, 'mint', [
    TAG("LANGKAH 4 · BUAT OTOMATIS", ORANGE),
    dict(type='phone', x=640, y=545, scale=1.08, title='Rekening', subtitle='setiap gajian', color=GREEN, messages=[
        dict(name='Gajian', text='Gaji masuk ✓'), dict(name='Otomatis', text='Rp500 rb terpotong ✓')], steps=['@gajian', '@terpotong']),
    ROOSTER(1350, 500, 1.2, at='@otomatis', z=5), COINDROP(1350, 500, '@terpotong', 1.2),
    PILL(1350, 800, "sebelum sempat terpakai", NAVY, 40, at='@sebelum')], disclaimer=DISC, tail=0.6)
sc(7, 3, 'sky', [
    MACHINE(960, 470, 0.9, '20', at=0.05),
    P(420, 1060, 1.05, mood='happy', pose='stand', **KAMU, at=0.1),
    P(1500, 1060, 1.05, mood='grin', pose='wave', **KAMU20, at='@dua'),
    PILL(420, 440, "Kamu hari ini", BLUE, 38, at=0.2), PILL(1500, 440, "Kamu 20 tahun lagi", ORANGE, 38, at='@dua'),
    dict(type='bubble', kind='speech', x=1180, y=160, w=620, h=170, text="Terima kasih sudah mulai!", size=44, at='@berterima'),
    PILL(960, 820, "Mulai, dan tidak berhenti", GREEN, 48, at='@mulai')], disclaimer=DISC)
sc(7, 3, 'peach', [
    dict(type='title_box', x=260, y=300, w=1400, heading="Rp500 rb sebulan terasa kecil.", box="Waktu yang\nmembuatnya besar", headingSize=72, boxSize=80, fit=True, inset=24, steps=['@lima', '@waktu']),
    PILL(960, 820, "Waktu terbaik untuk mulai: sekarang", ORANGE, 50, at='@sekarang')],
   disclaimer=DISC, tail=0.61, clip_end_pad=0.05)

# ================= CTA
sc(8, 3, 'cream', [
    CARD(1180, 520, 900, 'Kolom komentar', value='Berapa yang sanggup kamu sisihkan?', caption='Di tahun keberapa kamu paling khawatir berhenti?', color=BLUE, at='@kalau'),
    TXT(1250, 140, "Ceritakan Pengalaman mu", 82, color=ORANGE, at='@ceritakan'),
    P(400, 1060, 1.05, mood='grin', pose='wave', **KAMU)], disclaimer=DISC, lead=0.19, clip_start_pad=0.05, tail=1.2)

# ---- thumbnail utama: gaya 3 (Versus)
THUMB = dict(bg='cream', elements=[
    dict(type='rect', x=480, y=540, w=960, h=1080, color='#F6E3C2', z=-1, boil=False),
    dict(type='rect', x=1440, y=540, w=960, h=1080, color='#D3EAD9', z=-1, boil=False),
    TXT(480, 175, 'HARI INI', 140, color=BLUE),
    TXT(1440, 175, '20 TAHUN LAGI', 118, color=GREEN),
    TXT(480, 335, 'Rp500 rb/bulan', 96, weight=900),
    TXT(1440, 335, 'Jadi *segini?*', 104, accent=RED),
    dict(ROOSTER(230, 700, 0.75), boil=False),
    dict(type='circle', x=960, y=560, r=105, color=NAVY, boil=False), TXT(960, 562, 'VS', 100, color=WH),
    P(560, 1090, 1.55, mood='happy', pose='stand', **KAMU),
    P(1360, 1090, 1.55, mood='grin', pose='wave', **KAMU20),
    dict(MACHINE(1740, 700, 0.6, '20'), boil=False)])
