#!/usr/bin/env node
// =====================================================================
//  Jago Video Renderer
//  node render.mjs projects/<slug>/script.json [opsi]
//
//  --only long|short|thumb   render sebagian saja (default: semua)
//  --stills                  hanya buat gambar pratinjau per adegan (cepat)
//  --preview                 video setengah resolusi, 15 fps (cepat)
//  --voice none|edge|elevenlabs   paksa provider suara
//  --workers N               jumlah tab Chrome paralel (default 4)
//  --fps N                   default 30
// =====================================================================
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launchChrome } from './lib/chrome.mjs';
import { synth, pickProvider } from './lib/tts.mjs';
import { buildVoiceTrack, mixMusic, run } from './lib/audio.mjs';
import { makeResolver, chunkCaptions, toSRT, resolveElements } from './lib/timeline.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const fileUrl = (p) => pathToFileURL(p).href;

// ------------------------------------------------------------- argumen
const argv = process.argv.slice(2);
const opt = { workers: Math.min(4, Math.max(1, os.cpus().length - 1)), fps: 30 };
const pos = [];
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--only') opt.only = argv[++i];
  else if (a === '--stills') opt.stills = true;
  else if (a === '--preview') opt.preview = true;
  else if (a === '--voice') opt.voice = argv[++i];
  else if (a === '--workers') opt.workers = +argv[++i];
  else if (a === '--fps') opt.fps = +argv[++i];
  else if (a === '-h' || a === '--help') { console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 13).join('\n')); process.exit(0); }
  else pos.push(a);
}
if (!pos[0]) { console.error('Pemakaian: node <folder-skill>/render.mjs projects/<slug>/script.json [--stills|--preview|--only long|short|thumb]'); process.exit(1); }

// .env sederhana
for (const f of [path.join(process.cwd(), '.env'), path.join(ROOT, '.env')]) {
  if (!fs.existsSync(f)) continue;
  for (const line of fs.readFileSync(f, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

const scriptPath = path.resolve(pos[0]);
const projDir = path.dirname(scriptPath);
const script = JSON.parse(fs.readFileSync(scriptPath, 'utf8'));
const brandRaw = JSON.parse(fs.readFileSync(path.join(ROOT, 'brand.json'), 'utf8'));
const outDir = path.join(projDir, 'output');
const buildDir = path.join(projDir, '.build');
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(buildDir, { recursive: true });

const voiceCfg = { ...brandRaw.voice, ...(script.voice || {}) };
const provider = opt.voice || pickProvider(voiceCfg);
const FORMATS = { long: [1920, 1080], short: [1080, 1920] };

// ---------------------------------------------------- validasi ringan
function validate() {
  const errs = [];
  for (const f of ['long', 'short']) {
    const sec = script[f];
    if (!sec) continue;
    if (!Array.isArray(sec.scenes) || !sec.scenes.length) errs.push(`${f}.scenes kosong`);
    (sec.scenes || []).forEach((s, i) => {
      if (!Array.isArray(s.elements)) errs.push(`${f}.scenes[${i}].elements harus array`);
      (s.elements || []).forEach((e, k) => { if (!e.type) errs.push(`${f}.scenes[${i}].elements[${k}] tanpa "type"`); });
    });
  }
  if (errs.length) { console.error('Script tidak valid:\n - ' + errs.join('\n - ')); process.exit(1); }
}
validate();

// -------------------------------------------- data video per format
function fixAssets(els) {
  return els.map((e) => {
    const o = { ...e };
    if (o.type === 'image' && o.src && !/^(https?|file|data):/.test(o.src)) {
      const p1 = path.resolve(projDir, o.src), p2 = path.resolve(ROOT, o.src);
      o.src = fileUrl(fs.existsSync(p1) ? p1 : p2);
    }
    if (o.children) o.children = fixAssets(o.children);
    return o;
  });
}

function brandFor(fmt) {
  const b = brandRaw;
  return {
    name: b.name, colors: b.colors, backgrounds: b.backgrounds, caption: { ...b.caption, ...(b[fmt]?.caption || {}) },
    label: b[fmt]?.brand_label ?? (fmt === 'short'), disclaimer: script.disclaimer_text || b[fmt]?.disclaimer || null,
  };
}

async function buildTimeline(fmt) {
  const sec = script[fmt];
  const scenes = [];
  let t = 0;
  const allWords = [];
  const lead = sec.lead ?? (fmt === 'short' ? 0.15 : 0.25);
  const tail = sec.tail ?? (fmt === 'short' ? 0.2 : 0.35);
  console.log(`\n[${fmt}] menyiapkan suara (${provider}) untuk ${sec.scenes.length} adegan...`);
  for (let i = 0; i < sec.scenes.length; i++) {
    const s = sec.scenes[i];
    const narr = s.narration || '';
    const ctx = { provider, prev: sec.scenes[i - 1]?.narration, next: sec.scenes[i + 1]?.narration };
    let v;
    if (s.audio) {
      const { probeDuration } = await import('./lib/audio.mjs');
      const { proportionalTimings } = await import('./lib/tts.mjs');
      const ap = path.resolve(projDir, s.audio);
      const d = probeDuration(ap);
      v = { audio: ap, dur: d, words: s.words || proportionalTimings(narr, d) };
    } else v = await synth(narr, voiceCfg, path.join(projDir, 'cache', 'tts'), ctx);
    const l = narr ? (s.lead ?? lead) : 0;
    let dur = s.duration ?? (narr ? l + v.dur + (s.tail ?? tail) : 2.5);
    if (s.minDuration) dur = Math.max(dur, s.minDuration);
    if (v.dur && dur < l + v.dur) dur = l + v.dur + 0.05;
    dur = Math.ceil(dur * opt.fps) / opt.fps;
    const resolve = makeResolver(v.words, dur, l);
    const elements = fixAssets(resolveElements(s.elements, resolve));
    scenes.push({ ...s, start: t, dur, elements, audio: v.audio, lead: l });
    for (const w of v.words) allWords.push({ text: w.text, start: t + l + w.start, end: t + l + w.end });
    process.stdout.write(`  adegan ${i + 1}/${sec.scenes.length}: ${dur.toFixed(2)}s\r`);
    t += dur;
  }
  console.log(`  total durasi: ${t.toFixed(1)} detik                `);
  const captionsOn = sec.captions ?? true;
  return { scenes, duration: t, words: allWords, captions: captionsOn ? chunkCaptions(allWords, fmt) : [] };
}

function writePlayer(name, data) {
  const dir = path.join(buildDir, name);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'data.js'), 'window.VIDEO = ' + JSON.stringify(data) + ';');
  const font = (fam, file, w) => `@font-face{font-family:'${fam}';src:url('${fileUrl(path.join(ROOT, 'assets/fonts', file))}');font-weight:${w};font-display:block}`;
  const fonts = [font('Inter', 'Inter-Regular.otf', 400), font('Inter', 'Inter-Medium.otf', 500), font('Inter', 'Inter-SemiBold.otf', 600),
    font('Inter', 'Inter-Bold.otf', 700), font('Inter', 'Inter-ExtraBold.otf', 800), font('Inter', 'InterDisplay-Black.otf', 900),
    font('Inter Display', 'InterDisplay-Bold.otf', 700), font('Inter Display', 'InterDisplay-ExtraBold.otf', 800), font('Inter Display', 'InterDisplay-Black.otf', 900)].join('\n');
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>${fonts}</style>
<link rel="stylesheet" href="${fileUrl(path.join(ROOT, 'web/style.css'))}"></head>
<body><div id="stage"></div>
<script src="data.js"></script>
<script src="${fileUrl(path.join(ROOT, 'web/components.js'))}"></script>
<script src="${fileUrl(path.join(ROOT, 'web/engine.js'))}"></script></body></html>`;
  const p = path.join(dir, 'index.html');
  fs.writeFileSync(p, html);
  return fileUrl(p);
}

// ------------------------------------------------------- render video
async function renderVideo(chrome, fmt, tl) {
  const [DW, DH] = FORMATS[fmt];
  const scale = opt.preview ? 0.5 : 1;
  const fps = opt.preview ? 15 : opt.fps;
  const W = Math.round(DW * scale), H = Math.round(DH * scale);
  const data = { format: fmt, width: DW, height: DH, viewScale: scale, fps, duration: tl.duration, brand: brandFor(fmt), scenes: tl.scenes, captions: tl.captions, boil: script.boil ?? brandRaw.boil };
  const url = writePlayer(fmt, data);
  const tag = opt.preview ? '_preview' : '';

  if (opt.stills) {
    const page = await chrome.newPage(W, H);
    await page.goto(url);
    const sd = path.join(outDir, `stills_${fmt}`);
    fs.rmSync(sd, { recursive: true, force: true });
    fs.mkdirSync(sd, { recursive: true });
    for (let i = 0; i < tl.scenes.length; i++) {
      const s = tl.scenes[i];
      const t = s.start + Math.min(s.dur - 0.05, Math.max(s.dur * 0.85, s.dur - 0.6));
      await page.eval(`seek(${t})`);
      fs.writeFileSync(path.join(sd, `${String(i + 1).padStart(2, '0')}.jpg`), await page.shot('jpeg', 85));
    }
    console.log(`  pratinjau adegan -> ${path.relative(process.cwd(), sd)}`);
    return;
  }

  // audio
  const tmp = path.join(buildDir, fmt + '_audio');
  const voice = buildVoiceTrack(tl.scenes, path.join(buildDir, fmt + '_voice.wav'), tmp);
  const music = script.music ? path.resolve(projDir, script.music) : null;
  const musicAlt = script.music ? path.resolve(ROOT, script.music) : null;
  const audio = mixMusic(voice, music && fs.existsSync(music) ? music : musicAlt, tl.duration, path.join(buildDir, fmt + '_mix.wav'), script.musicVolume ?? 0.12);

  // frame paralel
  const NT = Math.round(tl.duration * fps);
  const RA = +(process.env.RANGE_A || 0), RB = +(process.env.RANGE_B || NT);
  const N = RB - RA;
  const K = Math.max(1, Math.min(opt.workers, Math.ceil(N / 60)));
  const per = Math.ceil(N / K);
  let done = 0; const t0 = Date.now();
  const bar = () => {
    const p = done / N; const el = (Date.now() - t0) / 1000; const eta = p > 0.02 ? el / p - el : 0;
    process.stdout.write(`  [${fmt}] frame ${done}/${N} (${(p * 100).toFixed(0)}%)  sisa ~${Math.round(eta)}s   \r`);
  };
  const segs = [];
  await Promise.all(Array.from({ length: K }, async (_, k) => {
    const a = RA + k * per, b = Math.min(RB, a + per);
    if (a >= b) return;
    const seg = path.join(buildDir, process.env.RANGE_A ? `${process.env.RDIR||"redo"}/r${String(a).padStart(6,'0')}.mp4` : `${fmt}_seg${k}.mp4`);
    segs[k] = seg;
    const page = await chrome.newPage(W, H);
    await page.goto(url);
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(fps), '-i', '-',
      '-c:v', 'libx264', '-preset', opt.preview ? 'veryfast' : 'medium', '-crf', opt.preview ? '26' : '18', '-pix_fmt', 'yuv420p', '-r', String(fps), seg], { stdio: ['pipe', 'ignore', 'inherit'] });
    const closed = new Promise((r, j) => ff.on('close', (c) => (c === 0 ? r() : j(new Error('ffmpeg segmen gagal')))));
    for (let f = a; f < b; f++) {
      await page.eval(`seek(${(f / fps).toFixed(5)})`);
      const img = await page.shot('jpeg', 93);
      if (!ff.stdin.write(img)) await new Promise((r) => ff.stdin.once('drain', r));
      done++; if (done % 10 === 0) bar();
    }
    ff.stdin.end();
    await closed;
  }));
  bar(); console.log('');
  if (process.env.RANGE_A) { console.log('RANGE DONE'); return; }
  const list = path.join(buildDir, fmt + '_segs.txt');
  fs.writeFileSync(list, segs.filter(Boolean).map((s) => `file '${s.replace(/\\/g, '/')}'`).join('\n'));
  const outFile = path.join(outDir, `${fmt}${tag}.mp4`);
  run('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-i', audio, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', '-movflags', '+faststart', outFile]);
  fs.writeFileSync(path.join(outDir, `${fmt}.srt`), toSRT(tl.words));
  console.log(`  selesai -> ${path.relative(process.cwd(), outFile)}  (${tl.duration.toFixed(1)} detik)`);
}

// ---------------------------------------------------------- thumbnail
function defaultThumb(fmt) {
  const y = script.youtube || {};
  const heading = y.thumb_heading || script.title?.split(',')[0] || script.title;
  const box = y.thumb_box || script.title?.split(',').slice(1).join(',').trim() || '';
  if (fmt === 'long') return {
    bg: 'cream', elements: [
      { type: 'title_box', x: 50, y: 230, w: 1000, heading, box: box || heading, headingSize: 150, boxSize: 116, fit: true, inset: 30 },
      { type: 'spotlight', x: 1480, y: 640, r: 360 },
      { type: 'person', x: 1480, y: 1000, scale: 1.7, mood: 'happy', pose: 'wave' },
    ],
  };
  return {
    bg: 'cream', elements: [
      { type: 'title_box', x: 40, y: 450, w: 1000, heading, box: box || heading, headingSize: 84, boxSize: 104, inset: 22 },
      { type: 'spotlight', x: 540, y: 1300, r: 330 },
      { type: 'person', x: 540, y: 1700, scale: 1.6, mood: 'worried', pose: 'hold_phone' },
    ],
  };
}
async function renderThumb(chrome, fmt) {
  const [DW, DH] = FORMATS[fmt];
  const th = (script.thumbnail && script.thumbnail[fmt]) || defaultThumb(fmt);
  const sc = { ...th, start: 0, dur: 100, transition: 'cut', elements: fixAssets((th.elements || []).map((e) => ({ ...e, at: 0, in: 'none' }))) };
  const outW = fmt === 'long' ? 1280 : 1080;
  const s = outW / DW;
  const data = { mode: 'thumb', format: fmt, width: DW, height: DH, viewScale: s, brand: { ...brandFor(fmt), label: true, disclaimer: null, labelSize: fmt === 'long' ? 40 : 46 }, scenes: [sc], captions: [], boil: 0 };
  const url = writePlayer('thumb_' + fmt, data);
  const page = await chrome.newPage(Math.round(DW * s), Math.round(DH * s));
  await page.goto(url);
  const name = fmt === 'long' ? 'thumbnail.jpg' : 'short_cover.jpg';
  fs.writeFileSync(path.join(outDir, name), await page.shot('jpeg', 92));
  console.log(`  thumbnail -> ${path.relative(process.cwd(), path.join(outDir, name))}`);
}

function writeMeta() {
  const y = script.youtube;
  if (!y) return;
  const t = [];
  if (y.title) t.push('=== JUDUL VIDEO PANJANG ===', y.title, '');
  if (y.description) t.push('=== DESKRIPSI ===', y.description, '');
  if (y.tags) t.push('=== TAG ===', y.tags.join(', '), '');
  if (y.short_title) t.push('=== JUDUL SHORTS ===', y.short_title, '');
  if (y.short_description) t.push('=== DESKRIPSI SHORTS ===', y.short_description, '');
  fs.writeFileSync(path.join(outDir, 'youtube.txt'), t.join('\n'));
}

// ------------------------------------------------------------------ main
(async () => {
  console.log(`Proyek: ${script.title}\nSuara: ${provider}${provider === 'none' ? ' (tanpa suara; durasi diperkirakan dari panjang teks)' : ''}`);
  const chrome = await launchChrome();
  try {
    const fmts = ['long', 'short'].filter((f) => script[f] && (!opt.only || opt.only === f));
    for (const f of fmts) {
      const tl = await buildTimeline(f);
      await renderVideo(chrome, f, tl);
    }
    if (!opt.preview && (!opt.only || opt.only === 'thumb' || opt.only === 'long') && script.long) await renderThumb(chrome, 'long');
    if (!opt.preview && (!opt.only || opt.only === 'thumb' || opt.only === 'short') && script.short) await renderThumb(chrome, 'short');
    writeMeta();
  } catch (e) {
    console.error('\nGAGAL:', e.message);
    process.exitCode = 1;
  } finally {
    await chrome.close();
  }
})();
