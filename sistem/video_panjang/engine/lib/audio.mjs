import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

export function run(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, { encoding: 'utf8', maxBuffer: 1 << 26, ...opts });
  if (r.error) throw new Error(`${cmd} tidak ditemukan / gagal: ${r.error.message}`);
  if (r.status !== 0) throw new Error(`${cmd} gagal:\n${(r.stderr || '').split('\n').slice(-15).join('\n')}`);
  return r.stdout;
}

export function probeDuration(file) {
  const out = run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', file]);
  return parseFloat(out.trim());
}

// scenes: [{start, dur, audio, lead}] -> satu file WAV
export function buildVoiceTrack(scenes, outWav, tmpDir) {
  fs.mkdirSync(tmpDir, { recursive: true });
  const parts = scenes.map((s, i) => {
    const seg = path.join(tmpDir, `seg_${String(i).padStart(3, '0')}.wav`);
    const d = s.dur.toFixed(4);
    if (s.audio) {
      const ms = Math.round((s.lead || 0) * 1000);
      run('ffmpeg', ['-y', '-v', 'error', '-i', s.audio, '-af', `aresample=48000,aformat=sample_fmts=s16:channel_layouts=stereo,adelay=${ms}|${ms},apad`, '-t', d, '-ar', '48000', '-ac', '2', seg]);
    } else {
      run('ffmpeg', ['-y', '-v', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-t', d, '-c:a', 'pcm_s16le', seg]);
    }
    return seg;
  });
  const list = path.join(tmpDir, 'list.txt');
  fs.writeFileSync(list, parts.map((p) => `file '${p.replace(/\\/g, '/').replace(/'/g, "'\\''")}'`).join('\n'));
  run('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', outWav]);
  return outWav;
}

export function mixMusic(voiceWav, music, total, outWav, vol = 0.12) {
  if (!music || !fs.existsSync(music)) return voiceWav;
  const fo = Math.max(0, total - 2.5).toFixed(2);
  run('ffmpeg', ['-y', '-v', 'error', '-i', voiceWav, '-stream_loop', '-1', '-i', music, '-filter_complex',
    `[1:a]aresample=48000,volume=${vol},afade=t=in:d=1.5,afade=t=out:st=${fo}:d=2.5[m];[0:a][m]amix=inputs=2:duration=first:dropout_transition=0:normalize=0[a]`,
    '-map', '[a]', '-t', total.toFixed(3), outWav]);
  return outWav;
}
