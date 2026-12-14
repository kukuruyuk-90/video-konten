// Suara narasi (TTS) + waktu per kata untuk subtitle karaoke.
// Provider: elevenlabs (waktu per kata presisi) | edge (gratis, butuh `pip install edge-tts`) | none (tanpa suara)
// Hasil di-cache per teks, jadi render ulang tidak memakai kredit lagi.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { probeDuration } from './audio.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

export function pickProvider(cfg) {
  const want = (cfg.provider || 'auto').toLowerCase();
  if (want !== 'auto') return want;
  if (process.env.ELEVENLABS_API_KEY && (cfg.elevenlabs_voice_id || process.env.ELEVENLABS_VOICE_ID)) return 'elevenlabs';
  if (findPython() && edgeAvailable()) return 'edge';
  return 'none';
}

let _py;
export function findPython() {
  if (_py !== undefined) return _py;
  for (const c of [process.env.PYTHON, 'python3', 'python', 'py'].filter(Boolean)) {
    const r = spawnSync(c, ['--version'], { encoding: 'utf8' });
    if (r.status === 0) { _py = c; return c; }
  }
  _py = null; return null;
}
function edgeAvailable() {
  const r = spawnSync(findPython(), ['-c', 'import edge_tts'], { encoding: 'utf8' });
  return r.status === 0;
}

// Pecah teks jadi kata + bobot (untuk perkiraan waktu bila tidak ada data presisi)
export function splitWords(text) {
  return String(text).replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
}
export function proportionalTimings(text, dur) {
  const words = splitWords(text);
  const wts = words.map((w) => w.length + 2 + (/[,;:]$/.test(w) ? 4 : 0) + (/[.!?…]$/.test(w) ? 7 : 0));
  const tot = wts.reduce((a, b) => a + b, 0) || 1;
  let t = 0;
  return words.map((w, i) => {
    const d = dur * wts[i] / tot;
    const r = { text: w, start: t, end: t + d * (/[.,!?;:…]$/.test(w) ? 0.75 : 0.95) };
    t += d; return r;
  });
}

function wordsFromChars(text, chars, starts, ends) {
  const words = [];
  let cur = null;
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (/\s/.test(ch)) { if (cur) { words.push(cur); cur = null; } continue; }
    if (!cur) cur = { text: '', start: starts[i], end: ends[i] };
    cur.text += ch; cur.end = ends[i];
  }
  if (cur) words.push(cur);
  return words;
}

async function elevenlabs(text, cfg, outMp3, ctx) {
  const key = process.env.ELEVENLABS_API_KEY;
  const voice = cfg.elevenlabs_voice_id || process.env.ELEVENLABS_VOICE_ID;
  if (!key || !voice) throw new Error('ElevenLabs butuh ELEVENLABS_API_KEY dan voice id (brand.json voice.elevenlabs_voice_id atau env ELEVENLABS_VOICE_ID).');
  const body = {
    text, model_id: cfg.elevenlabs_model || 'eleven_multilingual_v2',
    voice_settings: cfg.voice_settings || { stability: 0.45, similarity_boost: 0.8, style: 0.15, use_speaker_boost: true, speed: cfg.speed || 1.0 },
  };
  if (ctx.prev) body.previous_text = ctx.prev;
  if (ctx.next) body.next_text = ctx.next;
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}/with-timestamps?output_format=mp3_44100_128`, {
    method: 'POST', headers: { 'xi-api-key': key, 'content-type': 'application/json' }, body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`ElevenLabs error ${res.status}: ${(await res.text()).slice(0, 300)}`);
  const j = await res.json();
  fs.writeFileSync(outMp3, Buffer.from(j.audio_base64, 'base64'));
  const a = j.alignment || j.normalized_alignment;
  return wordsFromChars(text, a.characters, a.character_start_times_seconds, a.character_end_times_seconds);
}

function edge(text, cfg, outMp3) {
  const py = findPython();
  const helper = path.join(ROOT, 'lib', 'edge_tts_words.py');
  const r = spawnSync(py, [helper, cfg.edge_voice || 'id-ID-ArdiNeural', cfg.edge_rate || '+0%', outMp3], { input: text, encoding: 'utf8', maxBuffer: 1 << 26 });
  if (r.status !== 0) throw new Error('edge-tts gagal: ' + (r.stderr || r.stdout));
  const out = JSON.parse(r.stdout || '[]');
  return out.length ? out : null;
}

// Kembalikan { audio: path|null, dur, words:[{text,start,end}] }
export async function synth(text, cfg, cacheDir, ctx = {}) {
  const provider = ctx.provider;
  text = String(text || '').trim();
  if (!text) return { audio: null, dur: 0, words: [] };
  if (provider === 'none') {
    const wc = splitWords(text).length;
    const dur = Math.max(1.2, wc / (cfg.wps || 2.6));
    return { audio: null, dur, words: proportionalTimings(text, dur) };
  }
  fs.mkdirSync(cacheDir, { recursive: true });
  const vid = provider === 'elevenlabs' ? (cfg.elevenlabs_voice_id || process.env.ELEVENLABS_VOICE_ID) + (cfg.elevenlabs_model || '') + JSON.stringify(cfg.voice_settings || '') + (cfg.speed || '') : (cfg.edge_voice || '') + (cfg.edge_rate || '');
  const h = crypto.createHash('sha1').update(provider + '|' + vid + '|' + text).digest('hex').slice(0, 16);
  const mp3 = path.join(cacheDir, h + '.mp3');
  const js = path.join(cacheDir, h + '.json');
  if (fs.existsSync(mp3) && fs.existsSync(js)) {
    const words = JSON.parse(fs.readFileSync(js, 'utf8'));
    return { audio: mp3, dur: probeDuration(mp3), words };
  }
  let words = provider === 'elevenlabs' ? await elevenlabs(text, cfg, mp3, ctx) : edge(text, cfg, mp3);
  const dur = probeDuration(mp3);
  if (!words || !words.length) words = proportionalTimings(text, dur);
  fs.writeFileSync(js, JSON.stringify(words));
  return { audio: mp3, dur, words };
}
