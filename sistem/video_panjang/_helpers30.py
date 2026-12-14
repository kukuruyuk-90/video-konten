
# ---- karakter
def TAG(text, color=BLUE): return PILL(max(330, 60 + (len(text)*21+40)//2), 140, text, color, 36)
NADIA = dict(hairStyle='ponytail', hair='#2B2222', tie=ORANGE, shirt='#6FBF9C', pants='#38435E', bag='#B85A2B')
PASANGAN = dict(shirt='#7B6FB0', pants='#4A4A55', hair='#2B2222')
TEMAN1 = dict(hairStyle='long', shirt='#E0A43C', pants='#4A4A55')
TEMAN2 = dict(shirt='#5E87C9', pants='#38435E', cap='#D2554A', tshirt=True)
GIBRAN = dict(shirt='#E8894B', pants='#38435E', tshirt=True, hairStyle='curly', hair='#4A3326', lanyard='#2563EA')
SW6 = f'stroke="{INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"'
def T_(x, y, s, size, fill=INK, w=900, anchor='middle'):
    return f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="Inter, sans-serif" font-weight="{w}" font-size="{size}" fill="{fill}">{s}</text>'

# ---- ilustrasi khusus
def ROOSTER(x, y, s=1.0, **k):
    body = '#E07B3C'
    m = (f'<ellipse cx="150" cy="290" rx="100" ry="8" fill="rgba(0,0,0,.12)"/>'
         f'<path d="M92 212 C 30 200, 5 150, 14 108 C 45 140, 72 172, 108 196 Z" fill="{GREEN}" {SW6}/>'
         f'<path d="M96 204 C 40 170, 22 112, 46 58 C 70 100, 92 140, 114 184 Z" fill="{RED}" {SW6}/>'
         f'<path d="M104 196 C 66 150, 66 92, 94 44 C 110 90, 120 140, 124 182 Z" fill="#F2C14E" {SW6}/>'
         f'<rect x="96" y="262" width="122" height="24" rx="8" fill="#B85A2B" {SW6}/>'
         f'<path d="M70 215 C 70 150, 150 140, 200 160 C 240 175, 262 210, 246 246 C 230 276, 110 280, 86 260 C 72 250, 70 235, 70 215 Z" fill="{body}" {SW6}/>'
         f'<path d="M112 210 C 138 182, 190 186, 206 216 C 182 242, 138 242, 112 210 Z" fill="#F2C14E" {SW6}/>'
         f'<path d="M130 212 C 150 200, 172 202, 188 216" fill="none" stroke="{GREEN}" stroke-width="6" stroke-linecap="round"/>'
         f'<path d="M136 224 C 154 216, 172 218, 184 228" fill="none" stroke="{RED}" stroke-width="6" stroke-linecap="round"/>'
         + ''.join(f'<circle cx="{cx}" cy="{cy}" r="6" fill="#FFF6E5" stroke="{INK}" stroke-width="3"/>' for cx, cy in [(96, 238), (226, 238), (160, 258), (118, 254), (202, 256)]) +
         f'<circle cx="208" cy="64" r="14" fill="{RED}" {SW6}/><circle cx="227" cy="57" r="15" fill="{RED}" {SW6}/><circle cx="246" cy="66" r="13" fill="{RED}" {SW6}/>'
         f'<path d="M184 186 C 178 140, 192 108, 222 100 L 248 118 C 232 140, 228 168, 238 196 Z" fill="{body}" {SW6}/>'
         f'<circle cx="228" cy="96" r="34" fill="{body}" {SW6}/>'
         f'<path d="M190 182 C 196 168, 214 166, 228 176" fill="none" stroke="#F2C14E" stroke-width="6" stroke-linecap="round"/>'
         f'<path d="M258 86 L 286 97 L 258 108 Z" fill="#F2C14E" {SW6}/>'
         f'<path d="M250 112 C 262 114, 266 132, 256 140 C 245 134, 244 120, 250 112 Z" fill="{RED}" {SW6}/>'
         f'<circle cx="238" cy="88" r="9" fill="#fff" stroke="{INK}" stroke-width="4"/><circle cx="240" cy="88" r="4" fill="{INK}"/>'
         f'<rect x="128" y="160" width="46" height="11" rx="5" fill="{INK}" transform="rotate(-6 151 165)"/>')
    return dict(type='svg', x=x, y=y, w=300, h=300, markup=m, scale=s, **k)

def COINDROP(x, y, at, s=1.0):
    hx, hy = x + (151 - 150) * s, y + (165 - 150) * s
    return dict(type='coin', x=hx, y=hy - 260 * s, r=int(26 * s), at=at, z=1, outAt=f'{at}+1.1' if isinstance(at, str) else at + 1.1, out='fade',
                move=[dict(to=[hx, hy + 10 * s], at=f'{at}+0.25' if isinstance(at, str) else at + 0.25, dur=0.7, ease='inout')])

DOORC = {1: BLUE, 2: GREEN, 3: RED, 4: ORANGE}
def DOOR(x, y, n, s=1.0, open_=False, **k):
    c = DOORC[n]
    m = f'<rect x="20" y="20" width="200" height="320" rx="10" fill="#6B4A35" {SW6}/>'
    if open_:
        m += (f'<rect x="34" y="34" width="172" height="306" fill="#FFE9A8" stroke="{INK}" stroke-width="4"/>'
              f'<path d="M60 340 L120 120 L180 340 Z" fill="#FFF6D6" opacity=".8"/>'
              f'<path d="M34 34 L94 54 L94 330 L34 340 Z" fill="{c}" {SW6}/><circle cx="82" cy="200" r="7" fill="#F2C14E" stroke="{INK}" stroke-width="3"/>')
    else:
        m += (f'<rect x="34" y="34" width="172" height="306" rx="4" fill="{c}" {SW6}/>'
              f'<rect x="56" y="64" width="128" height="100" rx="8" fill="none" stroke="{INK}" stroke-width="4" opacity=".5"/>'
              f'<rect x="56" y="196" width="128" height="110" rx="8" fill="none" stroke="{INK}" stroke-width="4" opacity=".5"/>'
              f'<circle cx="180" cy="190" r="9" fill="#F2C14E" stroke="{INK}" stroke-width="3"/>')
    m += f'<circle cx="120" cy="20" r="30" fill="#FFFFFF" {SW6}/>' + T_(120, 34, str(n), 40, c)
    return dict(type='svg', x=x, y=y, w=240, h=360, markup=m, scale=s, **k)

def CALC(x, y, s=1.0, l1='', l2='', **k):
    keys = ''.join(f'<rect x="{40 + (i % 4) * 75}" y="{250 + (i // 4) * 70}" width="60" height="54" rx="10" fill="{["#FBF8F2", "#FBF8F2", "#FBF8F2", ORANGE][i % 4]}" stroke="{INK}" stroke-width="4"/>' for i in range(12))
    m = (f'<rect x="10" y="10" width="340" height="480" rx="34" fill="{NAVY}" {SW6}/>'
         f'<rect x="38" y="44" width="284" height="170" rx="16" fill="#D9EFD8" {SW6}/>'
         + T_(305, 110, l1, 34, INK, 800, 'end') + T_(305, 180, l2, 48, INK, 900, 'end') + keys)
    return dict(type='svg', x=x, y=y, w=360, h=500, markup=m, scale=s, **k)

def MAP(x, y, s=1.0, pinx=640, label='Rp300 jt', **k):
    m = (f'<rect x="10" y="10" width="780" height="460" rx="26" fill="#DDEFD6" {SW6}/>'
         f'<path d="M10 300 C 200 280, 360 330, 520 260 S 760 200, 790 220" fill="none" stroke="#F4E3B8" stroke-width="34"/>'
         f'<path d="M260 470 C 280 360, 300 200, 340 10" fill="none" stroke="#F4E3B8" stroke-width="26"/>'
         + ''.join(f'<rect x="{bx}" y="{by}" width="{bw}" height="{bh}" rx="4" fill="#9AA7BD" stroke="{INK}" stroke-width="3"/>' for bx, by, bw, bh in [(40, 60, 60, 90), (110, 40, 50, 110), (40, 170, 110, 60), (170, 80, 60, 70)]) +
         T_(120, 270, 'KOTA', 30, '#5E5A55', 800) +
         ''.join(f'<circle cx="{tx}" cy="{ty}" r="18" fill="{GREEN}" stroke="{INK}" stroke-width="3"/>' for tx, ty in [(480, 120), (560, 380), (700, 380), (430, 420)]) +
         f'<path d="M{pinx} 210 C {pinx-40} 150, {pinx-40} 110, {pinx} 100 C {pinx+40} 110, {pinx+40} 150, {pinx} 210 Z" fill="{RED}" {SW6}/><circle cx="{pinx}" cy="140" r="13" fill="#fff" stroke="{INK}" stroke-width="3"/>'
         f'<rect x="{pinx-110}" y="20" width="220" height="64" rx="32" fill="{INK}"/>' + T_(pinx, 64, label, 34, '#fff'))
    return dict(type='svg', x=x, y=y, w=800, h=480, markup=m, scale=s, **k)

def RUNNER(x, y, color, label, s=1.0, **k):
    m = (f'<circle cx="110" cy="60" r="30" fill="{color}" {SW6}/>'
         f'<path d="M104 92 L 92 170" fill="none" stroke="{color}" stroke-width="22" stroke-linecap="round"/>'
         f'<path d="M100 110 L 60 140 M100 110 L 150 96" fill="none" stroke="{color}" stroke-width="16" stroke-linecap="round"/>'
         f'<path d="M92 170 L 50 220 M92 170 L 140 214 L 150 250" fill="none" stroke="{color}" stroke-width="18" stroke-linecap="round"/>'
         f'<path d="M30 120 L 0 120 M36 150 L 6 150" stroke="{INK}" stroke-width="5" stroke-linecap="round" opacity=".5"/>')
    return dict(type='group', x=x, y=y, w=260, h=330, scale=s, children=[
        dict(type='svg', dx=0, dy=30, w=220, h=260, markup=m),
        dict(type='pill', dx=0, dy=-140, text=label, color=color, size=26)], **k)

def TRACK(y, **k):
    m = (f'<rect x="0" y="0" width="1800" height="150" fill="#D98B5F"/>'
         f'<line x1="0" y1="4" x2="1800" y2="4" stroke="#fff" stroke-width="6"/><line x1="0" y1="75" x2="1800" y2="75" stroke="#fff" stroke-width="5" stroke-dasharray="30 20"/><line x1="0" y1="146" x2="1800" y2="146" stroke="#fff" stroke-width="6"/>')
    return dict(type='svg', x=960, y=y, w=1800, h=150, markup=m, **k)

def SCALE(x, y, s=1.0, **k):
    m = (f'<rect x="380" y="430" width="140" height="26" rx="8" fill="{NAVY}" {SW6}/><rect x="438" y="120" width="24" height="320" fill="{NAVY}" {SW6}/>'
         f'<path d="M150 230 L750 90" stroke="{INK}" stroke-width="12" stroke-linecap="round"/><circle cx="450" cy="160" r="20" fill="#F2C14E" {SW6}/>'
         f'<path d="M150 230 L80 330 M150 230 L220 330 M750 90 L680 190 M750 90 L820 190" stroke="{INK}" stroke-width="4"/>'
         f'<path d="M50 330 L250 330 C 240 380, 60 380, 50 330 Z" fill="{RED}" {SW6}/><path d="M650 190 L850 190 C 840 240, 660 240, 650 190 Z" fill="{GREEN}" {SW6}/>'
         + T_(150, 300, 'Harga rumah', 30, INK, 800) + T_(150, 420, 'Rp300 jt', 44, RED) + T_(750, 160, 'Gaji', 30, INK, 800) + T_(750, 280, 'Rp4 jt', 44, GREEN))
    return dict(type='svg', x=x, y=y, w=900, h=470, markup=m, scale=s, **k)

def METER(x, y, pct, label, color=RED, w=900, s=1.0, **k):
    bw = w - 80; fx = 40 + bw * pct / 100; tx = 40 + bw / 3
    m = (f'<rect x="40" y="70" width="{bw}" height="70" rx="35" fill="#FBF8F2" {SW6}/>'
         f'<rect x="40" y="70" width="{fx - 40}" height="70" rx="35" fill="{color}" {SW6}/>'
         f'<line x1="{tx}" y1="40" x2="{tx}" y2="170" stroke="{INK}" stroke-width="5" stroke-dasharray="12 9"/>'
         + T_(tx, 205, '±⅓ gaji', 30, INK, 800) + T_(fx, 50, label, 40, color))
    return dict(type='svg', x=x, y=y, w=w, h=220, markup=m, scale=s, **k)

def RECEIPT(x, y, title, s=1.0, **k):
    m = (f'<path d="M20 10 L300 10 L300 330 L270 310 L240 330 L210 310 L180 330 L150 310 L120 330 L90 310 L60 330 L20 310 Z" fill="#FFFFFF" {SW6}/>'
         + T_(160, 70, 'KUITANSI', 34, INK) + T_(160, 120, title, 30, '#5E5A55', 800)
         + ''.join(f'<rect x="50" y="{yy}" width="{ww}" height="14" rx="7" fill="#D7DCE6"/>' for yy, ww in [(160, 220), (195, 180), (230, 200)]) +
         f'<circle cx="230" cy="270" r="26" fill="none" stroke="{RED}" stroke-width="5"/>' + T_(230, 279, 'LUNAS', 13, RED, 900))
    return dict(type='svg', x=x, y=y, w=320, h=340, markup=m, scale=s, **k)

def LEVER(x, y, label, color, s=1.0, up=True, **k):
    ex = 160 if up else 40
    m = (f'<rect x="20" y="230" width="180" height="50" rx="14" fill="{NAVY}" {SW6}/>'
         f'<path d="M110 240 L{ex + 10} 70" stroke="{INK}" stroke-width="16" stroke-linecap="round"/>'
         f'<circle cx="{ex + 10}" cy="62" r="30" fill="{color}" {SW6}/>' + T_(110, 330, label, 28, INK, 800))
    return dict(type='svg', x=x, y=y, w=220, h=350, markup=m, scale=s, **k)

def KEY(x, y, s=1.0, **k):
    m = (f'<circle cx="70" cy="70" r="50" fill="#F2C14E" {SW6}/><circle cx="70" cy="70" r="18" fill="#FFF6E5" {SW6}/>'
         f'<path d="M118 70 L270 70 L270 100 M230 70 L230 96 M200 70 L200 92" fill="none" stroke="{INK}" stroke-width="22" stroke-linecap="round"/>'
         f'<path d="M118 70 L270 70 L270 100 M230 70 L230 96 M200 70 L200 92" fill="none" stroke="#F2C14E" stroke-width="12" stroke-linecap="round"/>')
    return dict(type='svg', x=x, y=y, w=290, h=140, markup=m, scale=s, **k)

def DOC(x, y, s=1.0, **k):
    m = (f'<path d="M20 10 L240 10 L300 70 L300 390 L20 390 Z" fill="#FFFFFF" {SW6}/><path d="M240 10 L240 70 L300 70" fill="#E6E1D6" {SW6}/>'
         f'<rect x="20" y="90" width="280" height="60" fill="{TEAL}" stroke="{INK}" stroke-width="4"/>' + T_(160, 133, 'RUMAH SUBSIDI', 30, '#fff')
         + ''.join(f'<rect x="50" y="{yy}" width="{ww}" height="14" rx="7" fill="#D7DCE6"/>' for yy, ww in [(180, 220), (215, 190), (250, 210), (285, 160)]) +
         f'<circle cx="240" cy="340" r="28" fill="none" stroke="{BLUE}" stroke-width="5"/>' + T_(240, 349, 'CEK', 18, BLUE))
    return dict(type='svg', x=x, y=y, w=320, h=400, markup=m, scale=s, **k)

def WRENCH(x, y, s=1.0, **k):
    m = (f'<path d="M60 220 L170 110" stroke="{INK}" stroke-width="40" stroke-linecap="round"/><path d="M60 220 L170 110" stroke="{GREY}" stroke-width="26" stroke-linecap="round"/>'
         f'<path d="M150 60 A 50 50 0 1 0 220 130 L 190 120 L 160 90 Z" fill="{GREY}" {SW6}/>' + T_(115, 175, 'KPR', 26, '#fff', 900))
    return dict(type='svg', x=x, y=y, w=260, h=260, markup=m, scale=s, **k)

def BIGX(x, y, s=1.0, **k):
    m = f'<path d="M20 20 L180 180 M180 20 L20 180" stroke="{RED}" stroke-width="26" stroke-linecap="round"/>'
    return dict(type='svg', x=x, y=y, w=200, h=200, markup=m, scale=s, **k)

def STAMP(x, y, text, color=RED, s=1.0, **k):
    w = len(text) * 34 + 60
    m = f'<g transform="rotate(-10 {w/2} 60)"><rect x="8" y="8" width="{w-16}" height="104" rx="16" fill="rgba(255,255,255,.85)" stroke="{color}" stroke-width="10"/>' + T_(w / 2, 80, text, 56, color) + '</g>'
    return dict(type='svg', x=x, y=y, w=w, h=120, markup=m, scale=s, **k)

def SLIPG(x, y, s=1.0, val='Rp4.000.000', **k):
    m = (f'<rect x="10" y="10" width="380" height="300" rx="18" fill="#FFFFFF" {SW6}/>'
         f'<rect x="10" y="10" width="380" height="80" rx="18" fill="{BLUE}" {SW6}/>' + T_(200, 64, 'SLIP GAJI', 38, '#fff')
         + ''.join(f'<rect x="50" y="{yy}" width="{ww}" height="14" rx="7" fill="#D7DCE6"/>' for yy, ww in [(120, 250), (155, 300)]) +
         T_(200, 270, val, 52, INK))
    return dict(type='svg', x=x, y=y, w=400, h=320, markup=m, scale=s, **k)

