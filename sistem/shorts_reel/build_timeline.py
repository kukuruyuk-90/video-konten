import json, re
LEAD, TAIL = 0.3, 1.6
W = json.load(open('../words/words_full.json'))
W = [[w, s + LEAD, e + LEAD] for w, s, e in W]
CUTS = [0, 6, 18, 29, 45, 54, 63, 75, 88, 100, 111, len(W)]
clips = []
for a, b in zip(CUTS, CUTS[1:]):
    ws = W[a:b]; clips.append({'s': round(ws[0][1], 3), 'e': round(ws[-1][2], 3), 'w': ws})
total = round(W[-1][2] + TAIL, 2)
groups = []
for c in clips:
    g = []
    for w in c['w']:
        if g and sum(len(x[0]) + 1 for x in g) + len(w[0]) > 14: groups.append(g); g = []
        g.append(w)
        if re.search(r'[.?!:…,"”]$', w[0]) or len(g) >= 3: groups.append(g); g = []
    if g: groups.append(g)
subs = []
for g in groups:
    X = [[re.sub(r'[.,:;"”]+$', '', x[0]), x[1], x[2]] for x in g]
    subs.append({'s': X[0][1], 'e': X[-1][2], 'w': X})
for i, g in enumerate(subs):
    nxt = subs[i + 1]['s'] if i + 1 < len(subs) else g['e'] + 0.6
    g['e'] = round(min(nxt, g['e'] + 0.3), 3)
json.dump({'total': total, 'clips': clips}, open('reel_timeline.json', 'w'), ensure_ascii=False)
json.dump(subs, open('reel_subs.json', 'w'), ensure_ascii=False)
print('total', total)
for i, c in enumerate(clips): print(i, c['s'], c['e'], ' '.join(x[0] for x in c['w'])[:70])
