import json, subprocess, glob
J='<PATH_TRANSKRIP_SESI.jsonl>'; FID='<FLOW_ID>'; GEN='<GENERATION_ID>'
url=None; words=None
def walk(o):
    global url, words
    if isinstance(o,dict):
        for v in o.values(): walk(v)
    elif isinstance(o,list):
        for v in o: walk(v)
    elif isinstance(o,str) and FID in o and o.lstrip().startswith('{'):
        try: d=json.loads(o)
        except Exception: return
        for m in d.get('media',[]):
            if m['generation_id']==GEN:
                url=m['url']; words=m.get('words') or words
for line in open(J):
    if GEN in line:
        try: walk(json.loads(line))
        except Exception: pass
subprocess.run(['curl','-s','-o','audio/vo_raw.mp3',url],check=True)
json.dump([[w['text'],w['start'],w['end']] for w in words if not w['text'].startswith('[')],open('words/words_raw.json','w'),ensure_ascii=False)
print('ok',len(words))
