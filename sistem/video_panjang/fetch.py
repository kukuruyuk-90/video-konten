import json, subprocess, os, glob
J='<PATH_TRANSKRIP_SESI.jsonl>'
G={'hGatWDy1khjHN0VPXGAN':'audio/vo1','fL5ZFspRqfM1KNq67Dqm':'audio/vo2','ulDzGgxAseSaWGxyN9NK':'audio/vo3','oaqHjpblABYNRdkIfdSw':'audio/vo4','DfbwdUwJxR9wghyJJGrJ':'audio/vo5','QMmHDfHfrOEjxm9LB2wE':'audio/vo6','ZgKoe9iYz7N1JnG8teT5':'audio/vo7','TxPUQRIGrx21ZQ9ylKfd':'audio/vo8'}
url={}; words={}
def walk(o):
    if isinstance(o,dict):
        for v in o.values(): walk(v)
    elif isinstance(o,list):
        for v in o: walk(v)
    elif isinstance(o,str) and 'tw6ZBQPCoZd97T2gubps' in o and o.lstrip().startswith('{'):
        try: d=json.loads(o)
        except Exception: return
        for m in d.get('media',[]):
            url[m['generation_id']]=m['url']
            if m.get('words'): words[m['generation_id']]=m['words']
        for t in d.get('transcripts',[]):
            src=t['source']['url'].split('/content_generation/')[1].split('/')[1]
            if t.get('words'): words.setdefault(src,t['words'])
for line in open(J):
    if 'tw6ZBQPCoZd97T2gubps' in line:
        try: walk(json.loads(line))
        except Exception: pass
for f in glob.glob('/root/.claude/projects/-home-user/73aab2d5-1fa9-56c6-a673-d01bedfa149c/tool-results/*.txt'):
    s=open(f).read()
    if 'tw6ZBQPCoZd97T2gubps' in s: walk(s)
for g,p in G.items():
    if g in url and not os.path.exists(p+'.mp3'): subprocess.run(['curl','-s','-o',p+'.mp3',url[g]],check=True)
    if g in words:
        i=p[-1]; json.dump([[w['text'],w['start'],w['end']] for w in words[g] if not w['text'].startswith('[')],open(f'words/w{i}.json','w'),ensure_ascii=False)
    print(p, g in url, g in words)
