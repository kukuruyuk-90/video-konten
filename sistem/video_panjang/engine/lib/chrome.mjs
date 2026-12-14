// Menjalankan Chrome/Edge headless dan klien DevTools Protocol minimal
// (tanpa dependensi npm; memakai WebSocket bawaan Node >= 22).
import { spawn, execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export function findChrome() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  const cands = [];
  if (process.platform === 'win32') {
    const pf = [process.env['PROGRAMFILES'], process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA].filter(Boolean);
    for (const b of pf) {
      cands.push(path.join(b, 'Google/Chrome/Application/chrome.exe'));
      cands.push(path.join(b, 'Microsoft/Edge/Application/msedge.exe'));
      cands.push(path.join(b, 'Chromium/Application/chrome.exe'));
    }
  } else if (process.platform === 'darwin') {
    cands.push('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
      '/Applications/Chromium.app/Contents/MacOS/Chromium');
  } else {
    for (const n of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge']) {
      try { const p = execSync(`which ${n}`, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); if (p) cands.push(p); } catch { }
    }
  }
  const f = cands.find((c) => fs.existsSync(c));
  if (!f) throw new Error('Chrome/Edge tidak ditemukan. Pasang Google Chrome atau set env CHROME_PATH.');
  return f;
}

export async function launchChrome() {
  const exe = findChrome();
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'jv-chrome-'));
  const args = ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run', '--no-default-browser-check',
    '--hide-scrollbars', '--mute-audio', '--allow-file-access-from-files', '--disable-background-timer-throttling',
    '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', '--font-render-hinting=none', '--force-color-profile=srgb', 'about:blank'];
  if (process.platform === 'linux') args.unshift('--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage');
  const proc = spawn(exe, args, { stdio: 'ignore' });
  const portFile = path.join(dir, 'DevToolsActivePort');
  let port;
  for (let i = 0; i < 200; i++) {
    if (fs.existsSync(portFile)) { const s = fs.readFileSync(portFile, 'utf8').split('\n')[0]; if (s) { port = +s; break; } }
    await new Promise((r) => setTimeout(r, 100));
  }
  if (!port) { proc.kill(); throw new Error('Chrome gagal dijalankan.'); }
  const ver = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();
  const browser = await CDP.connect(ver.webSocketDebuggerUrl);
  return {
    port, browser,
    async newPage(w, h) {
      const { targetId } = await browser.send('Target.createTarget', { url: 'about:blank' });
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const t = list.find((x) => x.id === targetId);
      const page = await CDP.connect(t.webSocketDebuggerUrl);
      await page.send('Page.enable');
      await page.send('Runtime.enable');
      await page.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
      await page.send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 1 } });
      return page;
    },
    async close() {
      try { browser.ws.close(); } catch { }
      proc.kill();
      await new Promise((r) => setTimeout(r, 300));
      try { fs.rmSync(dir, { recursive: true, force: true }); } catch { }
    },
  };
}

export class CDP {
  static connect(url) {
    return new Promise((res, rej) => {
      const ws = new WebSocket(url);
      const c = new CDP(ws);
      ws.onopen = () => res(c);
      ws.onerror = (e) => rej(new Error('CDP: gagal terhubung'));
    });
  }
  constructor(ws) {
    this.ws = ws; this.id = 0; this.pend = new Map(); this.logs = [];
    ws.onmessage = (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id && this.pend.has(m.id)) {
        const { res, rej } = this.pend.get(m.id); this.pend.delete(m.id);
        m.error ? rej(new Error(m.error.message)) : res(m.result);
      } else if (m.method === 'Runtime.exceptionThrown') {
        this.logs.push(m.params.exceptionDetails?.exception?.description || m.params.exceptionDetails?.text);
      } else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
        this.logs.push(m.params.args.map((a) => a.value ?? a.description).join(' '));
      }
    };
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((res, rej) => { this.pend.set(id, { res, rej }); this.ws.send(JSON.stringify({ id, method, params })); });
  }
  async eval(expr) {
    const r = await this.send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  }
  async goto(url) {
    await this.send('Page.navigate', { url });
    for (let i = 0; i < 300; i++) {
      await new Promise((r) => setTimeout(r, 100));
      try { if (await this.eval('window.__ready === true')) return; } catch { }
      if (this.logs.length) throw new Error('Error di halaman render: ' + this.logs.join('\n'));
    }
    throw new Error('Halaman render tidak siap (timeout). ' + this.logs.join('\n'));
  }
  async shot(fmt = 'jpeg', quality = 92) {
    const r = await this.send('Page.captureScreenshot', { format: fmt, quality: fmt === 'jpeg' ? quality : undefined, optimizeForSpeed: true });
    return Buffer.from(r.data, 'base64');
  }
}
