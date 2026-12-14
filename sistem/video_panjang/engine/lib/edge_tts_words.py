"""Helper edge-tts: baca teks dari stdin, tulis MP3, cetak waktu per kata (JSON).
Pemakaian: python edge_tts_words.py <voice> <rate> <out.mp3>
"""
import asyncio
import json
import sys

import edge_tts


async def main():
    voice, rate, out = sys.argv[1], sys.argv[2], sys.argv[3]
    text = sys.stdin.read().strip()
    try:
        com = edge_tts.Communicate(text, voice, rate=rate, boundary="WordBoundary")
    except TypeError:  # versi lama: WordBoundary adalah default
        com = edge_tts.Communicate(text, voice, rate=rate)
    words = []
    with open(out, "wb") as f:
        async for chunk in com.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                s = chunk["offset"] / 1e7
                d = chunk["duration"] / 1e7
                words.append({"text": chunk["text"], "start": s, "end": s + d})
    print(json.dumps(words))


asyncio.run(main())
