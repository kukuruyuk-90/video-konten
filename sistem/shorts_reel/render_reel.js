// usage: node render.js preview t1,t2,... outdir | node render.js chunk start end out.mp4 fps | node render.js thumb out.png
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const path = require('path');
(async () => {
  const [mode, a, b, c, e] = process.argv.slice(2);
  const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const errs = []; pg.on('pageerror', x => errs.push(String(x))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto('file://' + path.join(__dirname, 'page.html'));
  await pg.evaluate(() => document.fonts.ready);
  if (mode === 'preview') { for (const t of a.split(',')) { await pg.evaluate(x => renderAt(x), +t); await pg.screenshot({ path: `${b}/f_${(+t).toFixed(1).padStart(6, '0')}.png` }); } }
  else if (mode === 'thumb') { await pg.evaluate(() => renderThumb()); await pg.screenshot({ path: a }); }
  else if (mode === 'chunk') {
    const st = +a, en = +b, out = c, fps = +(e || 24);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(fps), out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise((r, j) => ff.on('close', k => k === 0 ? r() : j(new Error('ff ' + k))));
    const f0 = Math.round(st * fps), f1 = Math.round(en * fps);
    for (let f = f0; f < f1; f++) {
      await pg.evaluate(x => renderAt(x), f / fps);
      const buf = await pg.screenshot({ type: 'jpeg', quality: 90 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if ((f - f0) % (fps * 20) === 0) process.stderr.write(`[${st}] ${((f - f0) / (f1 - f0) * 100).toFixed(0)}%\n`);
    }
    ff.stdin.end(); await done;
  }
  if (errs.length) console.error('PAGE ERRORS:', errs.slice(0, 5).join('\n'));
  await br.close();
})().catch(x => { console.error(x); process.exit(1); });
