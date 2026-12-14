// ---- Sari: rambut dikuncir, ikat rambut oranye, anting bulat emas, kardigan hijau ----
const SHC = '#3B2418', CARD_G = '#5E9B6D', GOLD = '#F2C14E', GOLDD = '#C9962E';
function sari(x, y, s, o = {}) {
  const bk = P('M30 -446 C96 -452 124 -392 110 -330 C104 -298 86 -282 72 -296 C88 -340 84 -398 34 -420 Z', SHC) + Ci(44, -440, 11, ORANGE, { stroke: C.ink, sw: 3 });
  const ex = Ci(-52, -374, 9, GOLD, { stroke: C.ink, sw: 3 }) + Ci(52, -374, 9, GOLD, { stroke: C.ink, sw: 3 }) +
    P('M-22 -346 L0 -262 L22 -346 Z', '#FFF6E5') + L(-22, -346, -8, -190, '#4A8259', 6) + L(22, -346, 8, -190, '#4A8259', 6);
  return person(x, y, s, { shirt: CARD_G, pants: '#38435E', hair: SHC, stubble: false, collar: false, back: bk, extra: ex, ...o });
}
// ---- properti 23 Des ----
function goldBar(x, y, s, rot = 0) {
  return G(P('M-150 70 L150 70 L112 -50 L-112 -50 Z', GOLD) + P('M-112 -50 L112 -50 L86 -86 L-86 -86 Z', '#F7DB8A') +
    P('M-150 70 L150 70 L150 92 L-150 92 Z', GOLDD) + T(0, 32, 'EMAS', { size: 54, w: 900, fill: '#B9862A' }) +
    L(-128, 60, -104, -36, '#FFF3C4', 8) + L(-60, -78, 40, -78, '#FFF3C4', 6), `translate(${x} ${y}) rotate(${rot}) scale(${s})`);
}
function sparkle(x, y, r, p) {
  if (p <= 0 || p >= 1) return ''; const k = Math.sin(p * Math.PI);
  return G(P(`M0 ${-r} L${r * 0.22} ${-r * 0.22} L${r} 0 L${r * 0.22} ${r * 0.22} L0 ${r} L${-r * 0.22} ${r * 0.22} L${-r} 0 L${-r * 0.22} ${-r * 0.22} Z`, '#FFF3C4', { stroke: C.ink, sw: 3 }), `translate(${x} ${y}) scale(${k})`);
}
function stopwatch(x, y, s, sec, ang = 0) {
  return G(R(-26, -150, 52, 34, '#38435E', { rx: 8 }) + R(-10, -122, 20, 24, '#38435E', { ol: false }) +
    Ci(0, 0, 112, '#fff') + Ci(0, 0, 94, 'none', { stroke: '#E7E1D6', sw: 6 }) +
    L(0, 0, 70 * Math.sin(ang), -70 * Math.cos(ang), RED, 8) + Ci(0, 0, 10, C.ink, { ol: false }) +
    T(0, 58, sec, { size: 46, w: 900, fill: C.ink }), `translate(${x} ${y}) scale(${s})`);
}
function mysteryCard(x, y, s, n, lbl, col, flip, p) {
  if (p <= 0) return '';
  const sx = Math.abs(Math.cos(flip * Math.PI)) || 0.02; const front = flip > 0.5;
  const inner = front
    ? card(-130, -170, 260, 340) + R(-130, -170, 260, 90, col, { rx: 26 }) + R(-130, -100, 260, 20, col, { ol: false }) + T(0, -112, String(n), { size: 64, w: 900, fill: '#fff' }) + T(0, 70, lbl, { size: lbl.length > 6 ? 40 : 48, w: 900, fill: C.ink })
    : card(-130, -170, 260, 340, { fill: NAVY }) + T(0, 40, '?', { size: 150, w: 900, fill: GOLD });
  return G(inner, `translate(${x} ${y}) scale(${(p * sx * s).toFixed(3)} ${(p * s).toFixed(3)})`);
}
function chip(x, y, txt, col, p, no = true) {
  if (p <= 0) return ''; const w = txt.length * 28 + 120;
  return G(card(-w / 2, -55, w, 110) + T(-w / 2 + 40, 16, txt, { size: 46, w: 800, fill: C.ink, anchor: 'start' }) + (no ? crossMark(w / 2 - 46, 0, 20, col) : checkMark(w / 2 - 46, 0, 22, col)), `translate(${x} ${y}) scale(${p})`);
}
// grafik garis dalam kartu; pts 0..1; p = progres gambar
function lineChart(x, y, w, h, series, p, title = '', lw = 160) {
  let s = card(-w / 2, -h / 2, w, h) + (title ? T(-w / 2 + 40, -h / 2 + 62, title, { size: 36, w: 800, fill: '#5E584E', anchor: 'start' }) : '');
  const x0 = -w / 2 + 50, x1 = w / 2 - lw, yb = h / 2 - 50, yt = -h / 2 + (title ? 100 : 50);
  s += L(x0, yb, w / 2 - 40, yb, '#C9C0B0', 4);
  for (const se of series) {
    const n = se.pts.length, k = Math.max(1, Math.round((n - 1) * clamp(p)));
    const xy = se.pts.slice(0, k + 1).map((v, i) => [x0 + (x1 - x0) * i / (n - 1), yb - (yb - yt) * v]);
    s += P('M' + xy.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' L'), 'none', { stroke: se.col, sw: se.sw || 9 });
    const last = xy[xy.length - 1];
    if (p >= 1 && se.label) s += T(last[0] + 16, last[1] + 14 + (se.dy || 0), se.label, { size: 34, w: 900, fill: se.col, anchor: 'start' });
  }
  return G(s, `translate(${x} ${y})`);
}
function jar(x, y, s, layers = []) {
  let s2 = R(-150, -190, 300, 380, 'rgba(255,255,255,0.55)', { rx: 46 });
  let yy = 176;
  for (const ly of layers) { const h = 104 * clamp(ly.p); if (h <= 0) continue; s2 += R(-136, yy - h, 272, h, ly.col, { rx: yy === 176 ? 36 : 0, ol: false }); yy -= 104; }
  s2 += R(-150, -190, 300, 380, 'none', { rx: 46, stroke: C.ink, sw: 7 }) + R(-120, -232, 240, 50, '#D9CFBF', { rx: 16 }) + L(-108, -150, -108, 120, '#fff', 10, { op: 0.7 });
  return G(s2, `translate(${x} ${y}) scale(${s})`);
}
function miniHead(x, y, s, hair, skin = '#F1C27D') {
  return G(Ci(0, 0, 40, skin) + P('M-40 -6 C-44 -46 44 -46 40 -6 C24 -22 -24 -22 -40 -6 Z', hair) + Ci(-14, 4, 4, C.ink, { ol: false }) + Ci(14, 4, 4, C.ink, { ol: false }) +
    P('M-12 18 Q0 26 12 18', 'none', { stroke: '#6b3a2a', sw: 4 }), `translate(${x} ${y}) scale(${s})`);
}
function gauge(x, y, s, v, p = 1) {
  const arc = (a0, a1, col) => { const r = 170, f = a => [r * Math.cos(Math.PI * (1 - a)), -r * Math.sin(Math.PI * (1 - a))]; const [ax, ay] = f(a0), [bx, by] = f(a1); return P(`M${ax.toFixed(1)} ${ay.toFixed(1)} A${r} ${r} 0 0 1 ${bx.toFixed(1)} ${by.toFixed(1)}`, 'none', { stroke: col, sw: 44, cap: 'butt' }); };
  const a = Math.PI * (1 - v);
  return G(arc(0, 0.34, GREEN) + arc(0.34, 0.67, GOLD) + arc(0.67, 1, RED) + L(0, 0, 135 * Math.cos(a), -135 * Math.sin(a), C.ink, 10) + Ci(0, 0, 18, C.ink, { ol: false }) +
    T(-170, 62, 'rendah', { size: 34, w: 800, fill: GREEN }) + T(170, 62, 'tinggi', { size: 34, w: 800, fill: RED }), `translate(${x} ${y}) scale(${s * p})`);
}
function building(x, y, s, g = 1, hi = -1) {
  const h = 420 * g; let b = R(-150, -h, 300, h, '#9BB7D4', { rx: 10 }) + R(-170, -h - 30, 340, 34, '#6F8FB3', { rx: 10 });
  const rows = Math.floor((h - 60) / 80);
  for (let r = 0; r < rows; r++) for (let c = 0; c < 3; c++) { const k = r * 3 + c; b += R(-110 + c * 80, -h + 30 + r * 80, 60, 52, k === hi ? 'none' : '#E8F2FB', { rx: 8 }); if (k === hi) b += R(-110 + c * 80, -h + 30 + r * 80, 60, 52, 'none', { rx: 8, stroke: ORANGE, sw: 5, dash: '10 8' }); }
  b += R(-34, -70, 68, 70, '#5E584E', { rx: 6 });
  return G(b, `translate(${x} ${y}) scale(${s})`);
}
function arrowUp(x, y, s, col = GREEN) { return G(P('M0 -120 L80 -20 L32 -20 L32 100 L-32 100 L-32 -20 L-80 -20 Z', col), `translate(${x} ${y}) scale(${s})`); }
function target(x, y, s) { return G(Ci(0, 0, 90, RED) + Ci(0, 0, 62, '#fff') + Ci(0, 0, 34, RED) + L(0, 0, 70, -70, C.ink, 7) + P('M70 -70 L58 -96 M70 -70 L96 -58', 'none', { stroke: C.ink, sw: 7 }), `translate(${x} ${y}) scale(${s})`); }
function trophy(x, y, s) { return G(P('M-70 -90 L70 -90 L60 0 C50 40 -50 40 -60 0 Z', GOLD) + R(-14, 30, 28, 50, GOLDD) + R(-60, 76, 120, 30, '#8c6a4f', { rx: 8 }) + P('M-70 -70 C-120 -70 -110 0 -56 6', 'none', { stroke: C.ink, sw: 8 }) + P('M70 -70 C120 -70 110 0 56 6', 'none', { stroke: C.ink, sw: 8 }), `translate(${x} ${y}) scale(${s})`); }
const NUMPILL = (t, i, txt, col) => { const p = back(ap(t, CL[i].s, 0.45)); return p > 0 ? pill(540, 270, txt, col, 54, p) : ''; };

// A — judul (1 detik pertama); juga cover (gaya 1: Judul + tokoh)
add(0, (lt) => {
  let s = bg('gradTitle');
  s += Ci(92, 112, 13, BLUE, { ol: false }) + T(118, 126, 'JAGO INVEST', { size: 38, w: 800, fill: C.ink, anchor: 'start', ls: 1 });
  if (typeof COVER !== 'undefined') {
    s += T(60, 360, 'Emas, Reksadana,', { size: 96, w: 900, fill: '#161412', anchor: 'start', ls: -3 });
    s += T(60, 470, 'Saham.', { size: 96, w: 900, fill: '#161412', anchor: 'start', ls: -3 });
    s += R(44, 520, 990, 280, BLUE, { rx: 34, ol: false }) + T(80, 640, 'Mana yang', { size: 104, w: 900, fill: '#fff', anchor: 'start', ls: -2 }) +
      T(80, 760, 'Cuannya Besar?', { size: 104, w: 900, fill: '#FFD23F', anchor: 'start', ls: -2 });
    s += goldBar(200, 1150, 0.7, -6) + jar(880, 1110, 0.62, [{ p: 1, col: BLUE }, { p: 1, col: GREEN }, { p: 1, col: ORANGE }]) + building(860, 1500, 0.55);
    s += G(coin(0, 0, 70, 'Rp') + T(0, -100, '?', { size: 110, w: 900, fill: ORANGE }), 'translate(210 1420)');
    s += sari(540, 1800, 0.82, { pose: 'arms_up', mood: 'happy', t: 0 });
  } else {
    s += T(60, 380, 'Emas, Reksadana, Saham.', { size: 74, w: 900, fill: '#161412', anchor: 'start', ls: -3 });
    s += R(44, 430, 990, 280, BLUE, { rx: 34, ol: false }) + T(80, 550, 'Mana yang', { size: 100, w: 900, fill: '#fff', anchor: 'start', ls: -2 }) +
      T(80, 668, 'Cuannya Besar?', { size: 100, w: 900, fill: '#FFD23F', anchor: 'start', ls: -2 });
    s += sari(540, 1435, 0.9, { pose: 'stand', mood: 'happy', t: 0 });
  }
  return s;
}, { noHeader: true, noSub: true });

// A2 — hook: 3 kartu misteri + stopwatch 50 detik
add(1.0, (lt) => {
  const t = lt + 1.0; let s = bg('gradHope');
  const fl = clamp((t - at(0, 'kita')) / 0.3);
  [['Emas', GOLDD], ['Reksa dana', GREEN], ['Saham', ORANGE]].forEach(([lb, col], i) => {
    const t0 = 1.0 + i * 0.25; s += mysteryCard(210 + i * 330, 520, 0.95, i + 1, lb, col, clamp(fl * 1.6 - i * 0.3), back(ap(t, t0, 0.4)));
  });
  const pw = back(ap(t, at(0, 'lima'), 0.45));
  if (pw > 0) s += G(stopwatch(0, 0, 1, '50', clamp((t - at(0, 'lima')) / 2) * Math.PI * 2) + T(0, 190, 'detik', { size: 50, w: 900, fill: C.ink }), `translate(540 930) scale(${pw})`);
  s += sari(860, 1435, 0.55, { pose: t > at(0, 'mulai') ? 'arms_up' : 'stand', mood: 'happy', t: lt });
  return s;
}, { disc: true });

// B — 1 Emas: tanpa bunga / dividen
add(cut(1), (lt) => {
  const t = lt + cut(1); let s = bg('gradHopeWarm');
  s += NUMPILL(t, 1, '1 · Emas', GOLDD);
  const pg = back(ap(t, at(1, 'emas'), 0.45)); if (pg > 0) s += G(goldBar(0, 0, 1.3), `translate(540 600) scale(${pg})`);
  s += sparkle(700, 500, 50, (t - at(1, 'emas') - 0.3) / 0.8) + sparkle(380, 560, 36, (t - at(1, 'emas') - 0.6) / 0.8);
  s += chip(300, 930, 'Bunga', RED, back(ap(t, at(1, 'bunga'), 0.4)));
  s += chip(760, 930, 'Dividen', RED, back(ap(t, at(1, 'dividen'), 0.4)));
  s += sari(540, 1435, 0.5, { pose: 'stand', mood: 'smile', t: lt });
  return s;
}, { disc: true });

// C — nilainya mengikuti harga emas, menjaga nilai jangka panjang
add(cut(2), (lt) => {
  const t = lt + cut(2); let s = bg('gradPaper');
  const pc = back(ap(t, CL[2].s, 0.45));
  if (pc > 0) s += G(lineChart(0, 0, 900, 440, [{ pts: [0.2, 0.28, 0.24, 0.36, 0.33, 0.45, 0.42, 0.55, 0.5, 0.62, 0.6, 0.72], col: GOLDD, label: 'Emas' }], clamp((t - at(2, 'mengikuti')) / 1.6), 'Harga emas (ilustrasi)'), `translate(540 470) scale(${pc})`);
  const ph = back(ap(t, at(2, 'menjaga'), 0.45)); if (ph > 0) s += G(hourglass(0, 0, 0.9, clamp((t - at(2, 'menjaga')) / 2.5)), `translate(230 940) scale(${ph})`);
  const pp = back(ap(t, at(2, 'nilai', 1), 0.4)); if (pp > 0) s += G(card(-290, -100, 580, 200) + T(0, -20, 'Menjaga nilai', { size: 50, w: 900, fill: C.ink }) + T(0, 50, 'jangka panjang', { size: 44, w: 800, fill: GOLDD }), `translate(690 940) scale(${pp})`);
  return s;
}, { disc: true });

// D — selisih harga beli & harga jual
add(cut(3), (lt) => {
  const t = lt + cut(3); let s = bg('gradHopeWarm');
  const pb = back(ap(t, at(3, 'beli'), 0.45)), pj = back(ap(t, at(3, 'jual'), 0.45));
  s += goldBar(540, 330, 0.6);
  if (pb > 0) s += G(R(-110, -440 * pb, 220, 440 * pb, BLUE, { rx: 14 }) + T(0, 60, 'Harga beli', { size: 44, w: 900, fill: C.ink }), 'translate(330 1040)');
  if (pj > 0) s += G(R(-110, -360 * pj, 220, 360 * pj, ORANGE, { rx: 14 }) + T(0, 60, 'Harga jual', { size: 44, w: 900, fill: C.ink }), 'translate(750 1040)');
  const ps = back(ap(t, at(3, 'selisih'), 0.45));
  if (ps > 0 && pj >= 1) s += G(L(450, 600, 870, 600, RED, 6, { dash: '14 10' }) + L(870, 600, 870, 680, RED, 6) + P('M870 680 L852 652 M870 680 L888 652', 'none', { stroke: RED, sw: 6 }), '', ps) + pill(870, 520, 'selisih', RED, 44, ps, 0);
  s += sari(540, 1435, 0.5, { pose: 'stand', mood: t > at(3, 'jual') ? 'worried' : 'smile', t: lt });
  return s;
}, { disc: true });

// E — 2 Reksa dana: uang banyak orang digabung, dikelola manajer investasi
add(cut(4), (lt) => {
  const t = lt + cut(4); let s = bg('gradHope');
  s += NUMPILL(t, 4, '2 · Reksa dana', GREEN);
  const HS = [[150, 470, SHC], [310, 400, '#1E1A18'], [540, 380, '#7a4a2a'], [770, 400, '#2B1D14'], [930, 470, '#D9D9D9']];
  const t0 = at(4, 'digabung'); const fill = clamp((t - t0) / 2.2);
  HS.forEach(([x, y, h], i) => { const p = back(ap(t, at(4, 'banyak') - 0.6 + i * 0.12, 0.35)); if (p > 0) s += G(miniHead(0, 0, 1, h), `translate(${x} ${y}) scale(${p})`); });
  s += jar(540, 900, 0.95, [{ p: fill, col: '#F2C14E' }, { p: clamp(fill * 2 - 1), col: '#F2C14E' }]);
  HS.forEach(([x, y], i) => { for (let k = 0; k < 2; k++) { const q = clamp((t - t0 - i * 0.15 - k * 0.6) / 0.6); if (q > 0 && q < 1) s += coin(lerp(x, 540, ease(q)), lerp(y + 50, 820, ease(q)), 26); } });
  const pm = back(ap(t, at(4, 'dikelola'), 0.45));
  if (pm > 0) s += G(dimas(0, 0, 0.5, { pose: 'stand', mood: 'smile', t: lt }) + pill(-40, 50, 'Manajer investasi', NAVY, 32, 1), `translate(820 1250) scale(${pm})`);
  s += sari(190, 1435, 0.5, { pose: 'stand', mood: 'smile', t: lt });
  return s;
}, { disc: true });

// F — isi reksa dana: pasar uang, obligasi, saham; risiko tergantung jenis
add(cut(5), (lt) => {
  const t = lt + cut(5); let s = bg('gradPaper');
  const L3 = [['pasar', 'Pasar uang', BLUE], ['obligasi', 'Obligasi', GREEN], ['saham', 'Saham', ORANGE]];
  s += jar(330, 600, 1.0, L3.map(([w, , c]) => ({ p: clamp((t - at(5, w)) / 0.5), col: c })));
  L3.forEach(([w, lb, c], i) => { const p = back(ap(t, at(5, w), 0.4)); if (p > 0) s += pill(780, 720 - i * 110, lb, c, 44, p, 0); });
  const pg = back(ap(t, at(5, 'risikonya'), 0.45));
  if (pg > 0) { const ph = t - at(5, 'tergantung'); const v = ph > 0 ? 0.5 + 0.38 * Math.sin(ph * 3.2) : 0.5; s += gauge(540, 1160, 1.05, v, pg); }
  s += T(540, 900, t > at(5, 'risikonya') ? 'Risiko' : '', { size: 50, w: 900, fill: C.ink });
  return s;
}, { disc: true });

// G — 3 Saham: memiliki sebagian kecil perusahaan
add(cut(6), (lt) => {
  const t = lt + cut(6); let s = bg('gradHopeWarm');
  s += NUMPILL(t, 6, '3 · Saham', ORANGE);
  const pb = back(ap(t, at(6, 'saham'), 0.45)); if (pb > 0) s += G(building(0, 0, 1.4), `translate(400 1150) scale(${pb})`);
  const q = clamp((t - at(6, 'sebagian')) / 0.9);
  if (q > 0) {
    s += G(building(0, 0, 1.4, 1, 4), 'translate(400 1150)');
    const bx = lerp(400 - 110 * 1.4 + 80 * 1.4 + 30 * 1.4, 830, ease(q)), by = lerp(1150 - 420 * 1.4 + 30 * 1.4 + 80 * 1.4 + 26 * 1.4, 760, ease(q));
    s += G(R(-42, -36, 84, 72, '#E8F2FB', { rx: 8, stroke: ORANGE, sw: 6 }), `translate(${bx} ${by}) scale(${1 + q * 0.6})`);
  }
  s += popT(t, at(6, 'kecil'), 830, 660, 'sebagian kecil', { size: 46, w: 900, fill: ORANGE });
  s += sari(830, 1435, 0.55, { pose: q > 0.8 ? 'carry' : 'stand', mood: 'happy', t: lt });
  return s;
}, { disc: true });

// H — perusahaan tumbuh, nilai bisa ikut naik, kadang ada dividen
add(cut(7), (lt) => {
  const t = lt + cut(7); let s = bg('gradHope');
  const g = 0.75 + 0.45 * ease(clamp((t - at(7, 'tumbuh')) / 1.0));
  s += building(330, 1180, 1.25, g);
  const pa = back(ap(t, at(7, 'naik'), 0.4)); if (pa > 0) s += G(arrowUp(0, 0, 1.2) + T(0, 190, 'nilai bisa ikut naik', { size: 42, w: 900, fill: GREEN }), `translate(780 560) scale(${pa})`);
  const pd = back(ap(t, at(7, 'dividen'), 0.4));
  if (pd > 0) s += G(coin(0, 0, 60, 'Rp') + T(0, 120, 'Dividen', { size: 46, w: 900, fill: C.ink }) + T(0, 170, '(kadang)', { size: 36, w: 700, fill: '#5E584E' }), `translate(780 950) scale(${pd})`);
  for (let i = 0; i < 3; i++) { const q = clamp((t - at(7, 'dividen') - 0.2 - i * 0.3) / 0.6); if (q > 0 && q < 1) s += coin(lerp(400, 780, q), 640 - Math.sin(q * Math.PI) * 160 + q * 260, 22); }
  return s;
}, { disc: true });

// I — naik turun paling tajam (ilustrasi)
add(cut(8), (lt) => {
  const t = lt + cut(8); let s = bg('gradPaper');
  const p = clamp((t - CL[8].s) / 1.6);
  s += lineChart(540, 600, 960, 640, [
    { pts: [0.45, 0.5, 0.47, 0.53, 0.51, 0.57, 0.55, 0.6, 0.58, 0.63], col: GOLDD, label: 'Emas', sw: 8, dy: -14 },
    { pts: [0.35, 0.4, 0.36, 0.44, 0.4, 0.48, 0.44, 0.52, 0.49, 0.55], col: GREEN, label: 'Reksa dana', sw: 8, dy: 16 },
    { pts: [0.25, 0.6, 0.15, 0.75, 0.3, 0.9, 0.2, 0.8, 0.45, 0.95], col: ORANGE, label: 'Saham', sw: 11 }], p, 'Naik turun (ilustrasi)', 240);
  const pt = back(ap(t, at(8, 'tajam'), 0.4)); if (pt > 0) s += pill(540, 1040, 'Saham: paling tajam', RED, 52, pt, -2);
  s += sari(880, 1435, 0.5, { pose: 'stand', mood: t > at(8, 'tajam') ? 'open' : 'smile', t: lt });
  return s;
}, { disc: true });

// J — bukan soal paling bagus, tapi cocok dengan tujuan & jangka waktu
add(cut(9), (lt) => {
  const t = lt + cut(9); let s = bg('gradHopeWarm');
  const p3 = back(ap(t, CL[9].s, 0.45));
  if (p3 > 0) s += G(goldBar(-330, 0, 0.55) + jar(0, -10, 0.42, [{ p: 1, col: BLUE }, { p: 1, col: GREEN }, { p: 1, col: ORANGE }]) + building(330, 90, 0.42), `translate(540 420) scale(${p3})`);
  const pb = back(ap(t, at(9, 'bagus'), 0.4));
  if (pb > 0) s += G(trophy(0, 0, 0.8) + crossMark(0, 0, 70, RED), `translate(190 760) scale(${pb})`) + G(T(0, 18, 'Paling bagus?', { size: 52, w: 900, fill: '#7a7066' }) + strike(-180, 0, 180, clamp((t - at(9, 'bagus') - 0.3) / 0.4)), 'translate(620 760)');
  const pt = back(ap(t, at(9, 'tujuan'), 0.45)); if (pt > 0) s += G(card(-210, -150, 420, 300) + target(0, -30, 0.8) + T(0, 110, 'Tujuan', { size: 48, w: 900, fill: C.ink }), `translate(300 1110) scale(${pt})`);
  const pw = back(ap(t, at(9, 'jangka'), 0.45)); if (pw > 0) s += G(card(-210, -150, 420, 300) + hourglass(0, -30, 0.5, clamp((t - at(9, 'jangka')) / 2)) + T(0, 110, 'Jangka waktu', { size: 48, w: 900, fill: C.ink }), `translate(780 1110) scale(${pw})`);
  s += popT(t, at(9, 'cocok'), 540, 920, 'Yang *cocok* untukmu', { size: 56, w: 900, fill: C.ink, hl: GREEN });
  return s;
}, { disc: true });

// K — CTA
add(CL[10].s - 0.6, (lt) => {
  const t = lt + CL[10].s - 0.6; let s = bg('gradTitle');
  const p = back(ap(t, CL[10].s - 0.3, 0.5));
  if (p > 0) s += G(card(-470, -250, 940, 500) + T(0, -170, 'Kolom komentar', { size: 34, w: 600, fill: '#7a7066' }) +
    T(0, -85, 'Mana yang sudah', { size: 54, w: 900, fill: BLUE }) + T(0, -20, 'pernah kamu coba?', { size: 54, w: 900, fill: BLUE }) +
    T(0, 90, 'Mana yang masih', { size: 44, w: 800, fill: C.ink }) + T(0, 145, 'bikin bingung?', { size: 44, w: 800, fill: C.ink }), `translate(540 590) scale(${p})`);
  s += popT(t, at(10, 'ceritakan'), 540, 960, 'Ceritakan Pengalaman mu', { size: 72, w: 900, fill: ORANGE });
  s += sari(540, 1420, 0.8, { pose: 'wave', mood: 'happy', t: lt });
  return s;
}, { disc: true });

S.sort((a, b) => a.start - b.start);
S.forEach((sc, i) => sc.end = i < S.length - 1 ? S[i + 1].start : TOTAL);
const FADE = 0.28;
