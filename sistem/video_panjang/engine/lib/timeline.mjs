// Menyusun timeline: durasi adegan dari narasi, subtitle per kata,
// dan menerjemahkan isyarat waktu seperti "@rumah" menjadi detik.
const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');

export function makeResolver(words, sceneDur, lead) {
  // words: waktu relatif awal audio; hasil: detik relatif awal adegan
  return function resolve(v, fallback = 0) {
    if (v == null) return fallback;
    if (typeof v === 'number') return v;
    const s = String(v).trim();
    let m = s.match(/^end\s*([+-]\s*[\d.]+)?$/i);
    if (m) return sceneDur + (m[1] ? parseFloat(m[1].replace(/\s/g, '')) : 0);
    m = s.match(/^@([^#+\-]+?)(?:#(\d+))?(?:\s*([+-])\s*([\d.]+))?(\/end)?$/);
    if (m) {
      const q = norm(m[1]);
      const nth = m[2] ? +m[2] : 1;
      const off = m[3] ? (m[3] === '-' ? -1 : 1) * parseFloat(m[4]) : 0;
      let cnt = 0, hit = null;
      // cocokkan frasa multi-kata juga ("@rumah baru")
      const parts = m[1].trim().split(/\s+/).map(norm);
      for (let i = 0; i < words.length; i++) {
        const ok = parts.every((p, k) => words[i + k] && (norm(words[i + k].text) === p || (p.length >= 3 && norm(words[i + k].text).startsWith(p))));
        if (ok && ++cnt === nth) { hit = m[5] ? words[i + parts.length - 1] : words[i]; break; }
      }
      if (!hit) { console.warn(`  ! isyarat "${s}" tidak ditemukan di narasi; dipakai ${fallback}s`); return fallback; }
      return lead + (m[5] ? hit.end : hit.start) + off;
    }
    const n = parseFloat(s);
    return isNaN(n) ? fallback : n;
  };
}

export function chunkCaptions(words, fmt) {
  const maxW = fmt === 'short' ? 3 : 4, maxC = fmt === 'short' ? 18 : 28;
  const chunks = [];
  let cur = [];
  const flush = () => { if (cur.length) chunks.push(cur); cur = []; };
  for (const w of words) {
    const len = cur.reduce((a, x) => a + x.text.length + 1, 0) + w.text.length;
    if (cur.length && (cur.length >= maxW || len > maxC || w.start - cur[cur.length - 1].end > 0.45)) flush();
    cur.push(w);
    if (/[.!?…:;]$/.test(w.text) || (/,$/.test(w.text) && cur.length >= 2)) flush();
  }
  flush();
  return chunks.map((c, i) => {
    const next = chunks[i + 1];
    const last = c[c.length - 1];
    let end = last.end + 0.25;
    if (next && next[0].start - last.end < 0.6) end = next[0].start;
    return { start: c[0].start - 0.03, end, words: c.map((w) => ({ text: escHtml(w.text), start: w.start, end: w.end })) };
  });
}
const escHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function toSRT(words) {
  // baris subtitle per kalimat / ~42 karakter (untuk diunggah ke YouTube)
  const lines = [];
  let cur = [];
  for (const w of words) {
    cur.push(w);
    const len = cur.map((x) => x.text).join(' ').length;
    if (/[.!?…]$/.test(w.text) || len > 42) { lines.push(cur); cur = []; }
  }
  if (cur.length) lines.push(cur);
  const ts = (t) => {
    const ms = Math.max(0, Math.round(t * 1000));
    const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60, r = ms % 1000;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(r).padStart(3, '0')}`;
  };
  return lines.map((l, i) => `${i + 1}\n${ts(l[0].start)} --> ${ts(l[l.length - 1].end + 0.1)}\n${l.map((x) => x.text).join(' ')}\n`).join('\n');
}

// Isi semua isyarat waktu di elemen dengan detik relatif adegan
export function resolveElements(elements, resolve) {
  return (elements || []).map((e, i) => {
    const o = { ...e };
    o.at = resolve(e.at, e.at == null ? 0.1 + i * 0.12 : 0);
    for (const k of ['outAt', 'pulseAt', 'shakeAt']) if (e[k] != null) o[k] = resolve(e[k]);
    if (e.steps) o.steps = e.steps.map((s) => resolve(s));
    if (e.move) o.move = e.move.map((m) => ({ ...m, at: resolve(m.at) }));
    if (e.children) o.children = e.children;
    return o;
  });
}
