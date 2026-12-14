# Builds script.json for "POV: Gaji 3 Juta, Tapi Punya 1M" (27 Des).
# Scenes are defined by sentence counts per VO segment; narration text comes straight from word timings.
import json, os, re, subprocess, math
os.chdir(os.path.dirname(os.path.abspath(__file__)))
FPS = 30
W = {i: [dict(text=a, start=b, end=c) for a, b, c in json.load(open(f'words/w{i}.json'))] for i in range(1, 9)}
INK, BLUE, GREEN, RED, NAVY, GOLD, TEAL, ORANGE, PURPLE, GREY = '#2B2A33', '#2563EA', '#5E9B6D', '#D2554A', '#38435E', '#E0A43C', '#4E9A7F', '#E8894B', '#7B6FB0', '#7A8AA3'
DISC = True

def P(x, y, sc=1.0, **k): return dict(type='person', x=x, y=y, scale=sc, **k)
def TXT(x, y, text, size=60, **k): return dict(type='text', x=x, y=y, text=text, size=size, weight=k.pop('weight', 900), display=k.pop('display', True), **k)
def PILL(x, y, text, color=BLUE, size=34, **k): return dict(type='pill', x=x, y=y, text=text, color=color, size=size, **k)
def ICON(name, x, y, size=200, color=INK, **k): return dict(type='icon', name=name, x=x, y=y, size=size, color=color, **k)
def CARD(x, y, w, title, **k): return dict(type='card', x=x, y=y, w=w, title=title, **k)
def NOIN(e): e['in'] = 'none'; return e

