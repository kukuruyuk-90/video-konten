// ---- Sari: rambut dikuncir, ikat rambut oranye, anting bulat emas, kardigan hijau ----
const SHC = '#3B2418', CARD_G = '#5E9B6D', GOLD = '#F2C14E';
function sari(x, y, s, o = {}) {
  const bk = P('M30 -446 C96 -452 124 -392 110 -330 C104 -298 86 -282 72 -296 C88 -340 84 -398 34 -420 Z', SHC) + Ci(44, -440, 11, ORANGE, { stroke: C.ink, sw: 3 });
  const ex = Ci(-52, -374, 9, GOLD, { stroke: C.ink, sw: 3 }) + Ci(52, -374, 9, GOLD, { stroke: C.ink, sw: 3 }) +
    P('M-22 -346 L0 -262 L22 -346 Z', '#FFF6E5') + L(-22, -346, -8, -190, '#4A8259', 6) + L(22, -346, 8, -190, '#4A8259', 6);
  return person(x, y, s, { shirt: CARD_G, pants: '#38435E', hair: SHC, stubble: false, collar: false, back: bk, extra: ex, ...o });
}
// ---- properti 27 Des ----
function plant(x, y, s, g = 1) {
  const h = 60 + 260 * clamp(g); let p = '';
  p += P(`M0 0 C-6 ${-h * 0.4} 6 ${-h * 0.7} 0 ${-h}`, 'none', { stroke: '#3E7D4F', sw: 12 });
  const nL = Math.floor(1 + 5 * clamp(g));
  for (let i = 0; i < nL; i++) { const yy = -40 - i * (h - 40) / Math.max(1, nL); const sd = i % 2 ? 1 : -1; const sz = 0.7 + 0.5 * clamp(g);
    p += G(P('M0 0 C20 -40 80 -40 100 0 C80 30 20 30 0 0 Z', i % 3 === 2 ? '#7BC47F' : '#5E9B6D'), `translate(0 ${yy}) scale(${sd * sz} ${sz}) rotate(-18)`); }
  p += G(P('M-12 0 C-30 -40 -60 -50 -40 -70 M12 0', 'none', { stroke: 'none' }), '');
  p += P('M-110 0 L110 0 L86 150 L-86 150 Z', '#C9672F') + R(-124, -24, 248, 40, '#E07B3C', { rx: 10 });
  return G(p, `translate(${x} ${y}) scale(${s})`);
}
function meter(x, y, w, v, col, lbl) {
  return G(R(-w / 2, -30, w, 60, '#E7E1D6', { rx: 30 }) + (v > 0.01 ? R(-w / 2, -30, Math.max(60, w * clamp(v)), 60, col, { rx: 30 }) : '') + (lbl ? T(-w / 2, -50, lbl, { size: 38, w: 800, fill: C.ink, anchor: 'start' }) : ''), `translate(${x} ${y})`);
}
function lineChart(x, y, w, h, pts, col, p, title = '') {
  let s = card(-w / 2, -h / 2, w, h) + (title ? T(-w / 2 + 40, -h / 2 + 62, title, { size: 34, w: 800, fill: '#5E584E', anchor: 'start' }) : '');
  const x0 = -w / 2 + 50, x1 = w / 2 - 50, yb = h / 2 - 50, yt = -h / 2 + (title ? 100 : 50);
  s += L(x0, yb, x1, yb, '#C9C0B0', 4);
  const n = pts.length, k = Math.max(1, Math.round((n - 1) * clamp(p)));
  const xy = pts.slice(0, k + 1).map((v, i) => [x0 + (x1 - x0) * i / (n - 1), yb - (yb - yt) * v]);
  s += P('M' + xy.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' L'), 'none', { stroke: col, sw: 9 });
  return G(s, `translate(${x} ${y})`);
}
const ROAD = 'M120 1400 C 330 1260, 760 1210, 700 1000 C 640 800, 330 760, 470 600 C 570 520, 760 540, 830 520';
function flag(x, y, s, txt, col = BLUE) {
  return G(L(0, 0, 0, -260, '#6B4A35', 10) + P('M0 -260 L190 -220 L0 -170 Z', col) + T(70, -205, txt, { size: 34, w: 900, fill: '#fff' }) + E(0, 4, 40, 10, 'rgba(0,0,0,.15)', { ol: false }), `translate(${x} ${y}) scale(${s})`);
}
function road(op = 1) {
  return G(P(ROAD, 'none', { stroke: C.ink, sw: 150 }) + P(ROAD, 'none', { stroke: '#D8C7A8', sw: 138, ol: false }) +
    P(ROAD, 'none', { stroke: '#fff', sw: 8, ol: false, dash: '34 30' }), '', op);
}
// retakan melintang (pusat x,y, rotasi rot), p 0..1
function crack(x, y, p, rot = 0, w = 200) {
  if (p <= 0) return ''; const g = 6 + 34 * clamp(p);
  const zz = [[-w / 2, 0], [-w / 3, -12], [-w / 6, 10], [0, -10], [w / 6, 12], [w / 3, -8], [w / 2, 0]];
  const top = zz.map(([a, b]) => `${a} ${b - g / 2}`).join(' L'), bot = zz.slice().reverse().map(([a, b]) => `${a} ${b + g / 2}`).join(' L');
  return G(P(`M${top} L${bot} Z`, '#2E2620', { stroke: C.ink, sw: 4 }) +
    P(`M${-w / 3} -12 L${-w / 3 - 20} -50 M${w / 6} 12 L${w / 6 + 24} 52`, 'none', { stroke: C.ink, sw: 5, op: clamp(p * 2) }), `translate(${x} ${y}) rotate(${rot})`);
}
function payslip(x, y, s) {
  return G(card(-260, -150, 520, 300) + R(-260, -150, 520, 80, NAVY, { rx: 26, ol: false }) + R(-260, -100, 520, 30, NAVY, { ol: false }) +
    T(0, -97, 'SLIP GAJI', { size: 38, w: 900, fill: '#fff', ls: 2 }) + T(0, 30, 'Gaji', { size: 36, w: 700, fill: '#7a7066' }) + T(0, 105, 'Rp3 jt', { size: 84, w: 900, fill: C.ink }), `translate(${x} ${y}) scale(${s})`);
}
function arrowR(x1, y1, x2, y2, col = C.ink, p = 1) {
  if (p <= 0) return ''; const xx = lerp(x1, x2, p), yy = lerp(y1, y2, p); const a = Math.atan2(y2 - y1, x2 - x1);
  const h = (d) => `${xx - 28 * Math.cos(a + d)} ${yy - 28 * Math.sin(a + d)}`;
  return L(x1, y1, xx, yy, col, 10) + P(`M${h(0.5)} L${xx} ${yy} L${h(-0.5)}`, 'none', { stroke: col, sw: 10 });
}
function snowball(x, y, r, rot = 0) {
  return G(Ci(0, 0, r, '#F4F8FF', { stroke: C.ink, sw: 6 }) + P(`M${-r * 0.5} ${-r * 0.2} C${-r * 0.2} ${-r * 0.5} ${r * 0.3} ${-r * 0.4} ${r * 0.5} ${-r * 0.1}`, 'none', { stroke: '#BFD3EA', sw: 6 }) +
    Ci(-r * 0.3, r * 0.35, r * 0.12, '#DCE8F5', { ol: false }) + Ci(r * 0.35, r * 0.3, r * 0.09, '#DCE8F5', { ol: false }), `translate(${x} ${y}) rotate(${rot})`);
}
function bar(x, yb, w, h, col, top, sub, p = 1) {
  if (p <= 0) return ''; const hh = h * ease(clamp(p));
  return R(x - w / 2, yb - hh, w, hh, col, { rx: 16 }) + (p > 0.6 ? T(x, yb - hh - 30, top, { size: 50, w: 900, fill: C.ink }) : '') + T(x, yb + 56, sub, { size: 36, w: 800, fill: '#5E584E' });
}
function phoneRed(x, y, s, p, sold = 0) {
  const pts = [0.75, 0.7, 0.72, 0.6, 0.5, 0.42, 0.3, 0.22]; const n = pts.length, k = Math.max(1, Math.round((n - 1) * clamp(p)));
  const xy = pts.slice(0, k + 1).map((v, i) => [-180 + 360 * i / (n - 1), 130 - 300 * v]);
  let sc = T(0, -360, 'Saldo investasi', { size: 36, w: 800, fill: '#5E584E' }) + R(-170, -320, 340, 90, '#FCE3E0', { rx: 20 }) + T(0, -258, '▼ MERAH', { size: 50, w: 900, fill: RED });
  sc += L(-180, 150, 180, 150, '#C9C0B0', 4) + P('M' + xy.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' L'), 'none', { stroke: RED, sw: 10 });
  const pr = sold > 0 ? 0.92 : 1;
  sc += G(R(-150, -55, 300, 110, RED, { rx: 30 }) + T(0, 20, 'JUAL', { size: 58, w: 900, fill: '#fff' }), `translate(0 320) scale(${pr})`);
  return phoneBody(x, y, s, sc);
}
const NUMPILL = (t, i, txt, col) => { const p = back(ap(t, CL[i].s, 0.45)); return p > 0 ? pill(540, 270, txt, col, 44, p) : ''; };

// A — judul (1 detik pertama); juga cover (gaya 2: Angka raksasa)
add(0, (lt) => {
  let s = bg('gradTitle');
  s += Ci(92, 112, 13, BLUE, { ol: false }) + T(118, 126, 'JAGO INVEST', { size: 38, w: 800, fill: C.ink, anchor: 'start', ls: 1 });
  if (typeof COVER !== 'undefined') {
    s += T(540, 360, '3 hal yang bikin', { size: 96, w: 900, fill: '#161412', ls: -3 });
    s += T(540, 470, 'target ini gagal', { size: 96, w: 900, fill: '#161412', ls: -3 });
    s += G(T(0, 0, 'Rp1 M', { size: 330, w: 900, fill: BLUE, ls: -12 }), 'translate(540 860)');
    s += G(crack(0, 0, 0.45, 78, 300), 'translate(668 735)');
    s += R(90, 990, 900, 170, RED, { rx: 34, ol: false }) + T(540, 1105, 'di tengah jalan', { size: 100, w: 900, fill: '#fff', ls: -2 });
    s += sari(540, 1720, 1.0, { pose: 'stand', mood: 'worried', look: 0, t: 0.5 });
  } else {
    s += T(60, 330, '3 hal yang bikin', { size: 86, w: 900, fill: '#161412', anchor: 'start', ls: -3 });
    s += T(60, 430, 'target 1 miliar', { size: 86, w: 900, fill: '#161412', anchor: 'start', ls: -3 });
    s += R(44, 480, 990, 170, BLUE, { rx: 34, ol: false }) + T(80, 600, 'gagal di tengah jalan', { size: 84, w: 900, fill: '#fff', anchor: 'start', ls: -2 });
    s += sari(540, 1435, 0.9, { pose: 'stand', mood: 'smile', t: 0 });
  }
  return s;
}, { noHeader: true, noSub: true });

// A2 — hook: jalan menuju Rp1 M, retak di tengah
add(1.0, (lt) => {
  const t = lt + 1.0; let s = bg('gradHope');
  s += road();
  const pf = back(ap(t, at(0, 'miliar'), 0.45)); if (pf > 0) s += G(flag(0, 0, 1.3, 'Rp1 M'), `translate(830 520) scale(${pf})`);
  const pc = clamp((t - at(0, 'gagalnya')) / 0.5);
  s += crack(600, 860, pc, -32, 230);
  const walking = t < at(0, 'gagalnya');
  const wx = walking ? lerp(250, 400, clamp((t - 1) / 1.2)) : 400;
  s += sari(wx, 1330, 0.6, { pose: walking ? walkPose(t) : 'stand', mood: walking ? 'smile' : 'worried', look: 1, t: lt });
  s += popT(t, at(0, 'tengah'), 270, 980, 'di tengah *jalan*', { size: 62, w: 900, fill: C.ink, hl: RED });
  return s;
}, { disc: true });

// B — contoh: gaji 3 jt, sisihkan 10% = 300 rb/bulan
add(cut(1), (lt) => {
  const t = lt + cut(1); let s = bg('gradPaper');
  s += popT(t, CL[1].s, 540, 300, 'Contohnya *begini*', { size: 62, w: 900, fill: C.ink, hl: BLUE });
  const pg = back(ap(t, at(1, 'gaji'), 0.45)); if (pg > 0) s += G(payslip(0, 0, 1), `translate(540 560) scale(${pg})`);
  const ps = back(ap(t, at(1, 'sepuluh'), 0.4)); if (ps > 0) s += G(Ci(0, 0, 70, ORANGE) + T(0, 22, '10%', { size: 54, w: 900, fill: '#fff' }), `translate(860 430) scale(${ps})`);
  const pr = back(ap(t, at(1, 'tiga', 1), 0.45));
  if (pr > 0) { s += arrowR(540, 730, 540, 860, C.ink, clamp((t - at(1, 'tiga', 1)) / 0.4)) + G(rooster(0, 0, 0.75), `translate(330 1050) scale(${pr})`); }
  for (let i = 0; i < 3; i++) s += coinDrop(t, at(1, 'tiga', 1) + 0.3 + i * 0.35, 330, 1050, 0.75);
  const pb = back(ap(t, at(1, 'sebulan'), 0.4)); if (pb > 0) s += G(T(0, 0, 'Rp300 rb', { size: 84, w: 900, fill: BLUE }) + T(0, 60, 'per bulan', { size: 44, w: 800, fill: '#5E584E' }), `translate(760 1030) scale(${pb})`);
  return s;
}, { disc: true });

// C — naikkan setiap kali gaji naik (tangga)
add(cut(2), (lt) => {
  const t = lt + cut(2); let s = bg('gradHopeWarm');
  s += popT(t, CL[2].s, 540, 300, 'Gaji naik → *setoran naik*', { size: 60, w: 900, fill: C.ink, hl: GREEN });
  for (let i = 0; i < 4; i++) {
    const p = back(ap(t, CL[2].s + 0.15 + i * 0.32, 0.4)); if (p <= 0) continue;
    const x = 210 + i * 220, h = 160 + i * 110;
    s += G(R(-90, -h, 180, h, i === 3 ? BLUE : '#9DB7E8', { rx: 14 }) + coin(0, -h - 60, 26 + i * 7), `translate(${x} 1150) scale(1 ${p})`);
  }
  s += T(210, 1220, 'gaji', { size: 40, w: 800, fill: '#5E584E' }) + T(870, 1220, 'gaji naik', { size: 40, w: 800, fill: '#5E584E' });
  s += sari(540, 1435, 0.4, { pose: t > at(2, 'naik') ? 'arms_up' : 'stand', mood: 'happy', t: lt });
  return s;
}, { disc: true });

// D — asumsi 7%/tahun, 35 tahun → ±Rp1 M
add(cut(3), (lt) => {
  const t = lt + cut(3); let s = bg('gradPaper');
  const pa = back(ap(t, at(3, 'asumsi'), 0.4)); if (pa > 0) s += pill(540, 290, 'Asumsi 7%/tahun · ilustrasi', NAVY, 40, pa);
  const pc = back(ap(t, at(3, 'selama'), 0.45));
  const pts = []; for (let i = 0; i <= 35; i++) pts.push(Math.pow(1.07, i * 1.15) / Math.pow(1.07, 35 * 1.15));
  if (pc > 0) s += G(lineChart(0, 0, 900, 560, pts, GREEN, clamp((t - at(3, 'selama')) / 2.2), 'Nilai investasi'), `translate(540 720) scale(${pc})`);
  const py = back(ap(t, at(3, 'puluh'), 0.4)); if (py > 0) s += pill(540, 1080, '35 tahun', ORANGE, 44, py);
  const pm = back(ap(t, at(3, 'miliar'), 0.45)); if (pm > 0) s += G(T(0, 0, '±Rp1 M', { size: 96, w: 900, fill: GREEN }), `translate(700 600) scale(${pm})`);
  return s;
}, { disc: true });

// E — tiga hal yang bikin gagal
add(cut(4), (lt) => {
  const t = lt + cut(4); let s = bg('gradHope');
  let rd = road(0.9) + flag(830, 520, 1.3, 'Rp1 M') + crack(600, 860, 1, -32, 230);
  [[300, 1180], [640, 980], [430, 680]].forEach(([x, y], i) => {
    const p = back(ap(t, at(4, 'hal') + i * 0.35, 0.4)); if (p > 0) rd += G(Ci(0, 0, 60, RED) + T(0, 24, String(i + 1), { size: 70, w: 900, fill: '#fff' }), `translate(${x} ${y}) scale(${p})`);
  });
  s += G(rd, 'translate(60 180) scale(0.88)');
  s += popT(t, at(4, 'tiga'), 540, 280, '*3 hal* yang bikin gagal', { size: 62, w: 900, fill: C.ink, hl: RED });
  return s;
}, { disc: true });

// F — 1: berhenti di 10 tahun pertama (±Rp64 jt, lambat, menyerah)
add(cut(5), (lt) => {
  const t = lt + cut(5); let s = bg('gradHopeWarm');
  s += NUMPILL(t, 5, '1 · Berhenti di 10 tahun pertama', RED);
  const pb = back(ap(t, at(5, 'hasilnya'), 0.45));
  if (pb > 0) {
    s += G(card(-460, -200, 920, 400) + L(-400, 120, 400, 120, '#C9C0B0', 5) +
      R(-380, 120 - 60 * ease(clamp((t - at(5, 'enam')) / 0.6)), 150, 60 * ease(clamp((t - at(5, 'enam')) / 0.6)), GREEN, { rx: 10 }) +
      T(-305, 175, 'Tahun ke-10', { size: 32, w: 800, fill: '#5E584E' }) + T(-305, 20, '±Rp64 jt', { size: 44, w: 900, fill: GREEN, op: clamp((t - at(5, 'enam')) / 0.4) }) +
      P('M230 -150 L380 -150 L380 120 L230 120 Z', 'none', { stroke: '#B8AFA0', sw: 5, dash: '16 12' }) + T(305, -170, 'Rp1 M', { size: 34, w: 900, fill: '#B8AFA0' }) +
      T(305, 175, 'Tahun ke-35', { size: 32, w: 800, fill: '#B8AFA0' }), `translate(540 640) scale(${pb})`);
  }
  const pl = back(ap(t, at(5, 'lambat'), 0.4)); if (pl > 0) s += G(clock(0, 0, 70, 10, 10 + 40 * t), `translate(840 1010) scale(${pl})`) + popT(t, at(5, 'lambat'), 470, 1030, 'Terasa lambat', { size: 50, w: 900, fill: '#7a7066' });
  const down = t > at(5, 'menyerah');
  s += sari(220, 1435, 0.5, { pose: down ? 'slump' : 'stand', mood: down ? 'sad' : 'worried', t: lt });
  s += stamp(560, 1210, 'MENYERAH', RED, back(ap(t, at(5, 'menyerah'), 0.4)), -8, 54);
  return s;
}, { disc: true });

// G — padahal bola salju baru mulai membesar
add(cut(6), (lt) => {
  const t = lt + cut(6); let s = bg('gradHope');
  s += P('M0 640 L1080 1260 L1080 1340 L0 1340 Z', '#FFFFFF', { stroke: C.ink, sw: 6 });
  const p = clamp((t - CL[6].s) / 2.4);
  const x = lerp(160, 820, ease(p)), r = lerp(50, 175, p);
  const yy = 640 + (x / 1080) * 620 - r - 6;
  s += snowball(x, yy, r, p * 540);
  s += popT(t, at(6, 'mulai'), 540, 380, 'Baru *mulai* membesar', { size: 64, w: 900, fill: C.ink, hl: BLUE });
  return s;
}, { disc: true });

// H — 2: gaji naik, setoran tetap
add(cut(7), (lt) => {
  const t = lt + cut(7); let s = bg('gradPaper');
  s += NUMPILL(t, 7, '2 · Gaji naik, setoran tetap', ORANGE);
  for (let i = 0; i < 4; i++) {
    const p = back(ap(t, at(7, 'gaji') + i * 0.18, 0.4)); if (p <= 0) continue;
    const x = 240 + i * 200, h = 180 + i * 100;
    s += G(R(-75, -h, 150, h, '#9DB7E8', { rx: 14 }), `translate(${x} 900) scale(1 ${p})`);
    const q = back(ap(t, at(7, 'setoran') + i * 0.15, 0.4)); if (q > 0) s += G(coin(0, 0, 34) + T(0, 80, 'Rp300 rb', { size: 30, w: 900, fill: ORANGE }), `translate(${x} 1000) scale(${q})`);
  }
  s += T(120, 560, 'Gaji ↑', { size: 46, w: 900, fill: BLUE, anchor: 'start' });
  const pd = clamp((t - at(7, 'tetap')) / 0.4); if (pd > 0) s += L(170, 1000, 900, 1000, ORANGE, 6, { dash: '18 14', op: pd });
  const px = clamp((t - at(7, 'dinaikkan')) / 0.3); if (px > 0) s += crossMark(960, 1000, 40 * px, RED);
  s += popT(t, at(7, 'tidak'), 540, 1180, 'Tidak pernah dinaikkan', { size: 52, w: 900, fill: RED });
  return s;
}, { disc: true });

// I — hasil: ±Rp540 jt vs ±Rp1 M, hampir separuh hilang
add(cut(8), (lt) => {
  const t = lt + cut(8); let s = bg('gradHopeWarm');
  s += L(140, 1150, 940, 1150, '#B8AFA0', 5);
  s += bar(330, 1150, 230, 700, GREEN, '±Rp1 M', 'setoran naik', 1);
  const pf = clamp((t - at(8, 'lima')) / 0.8);
  s += bar(750, 1150, 230, 378, ORANGE, '±Rp540 jt', 'setoran tetap', pf);
  const ph = clamp((t - at(8, 'separuhnya')) / 0.9);
  if (ph > 0) {
    s += G(P('M-115 -322 L115 -322 L115 0 L-115 0 Z', 'none', { stroke: RED, sw: 6, dash: '18 12' }), `translate(750 ${772 - 80 * ease(ph)})`, 1 - 0.6 * ph);
    s += popT(t, at(8, 'hampir'), 600, 330, 'Hampir *separuh* hilang', { size: 50, w: 900, fill: C.ink, hl: RED });
  }
  return s;
}, { disc: true });

// J — 3: panik saat pasar turun, saldo merah, dijual rugi
add(cut(9), (lt) => {
  const t = lt + cut(9); let s = bg('gradPaper');
  s += NUMPILL(t, 9, '3 · Panik saat pasar turun', RED);
  const pp = back(ap(t, at(9, 'pasar'), 0.45));
  if (pp > 0) s += G(phoneRed(0, 0, 0.88, clamp((t - at(9, 'turun')) / 1.0), t > at(9, 'dijual') ? 1 : 0), `translate(380 800) scale(${pp})`);
  const sold = t > at(9, 'dijual');
  if (sold) { const q = clamp((t - at(9, 'dijual')) / 0.3); s += Ci(380, 1082, 30 + 60 * q, 'none', { stroke: RED, sw: 6, op: 1 - q }); }
  s += stamp(380, 900, 'RUGI', RED, back(ap(t, at(9, 'rugi'), 0.4)), -10, 80);
  s += sari(840, 1435, 0.55, { pose: 'phone', mood: t > at(9, 'panik') ? 'worried' : 'open', t: lt });
  return s;
}, { disc: true });

// K — atau terpaksa dicairkan karena tidak punya dana darurat
add(cut(10), (lt) => {
  const t = lt + cut(10); let s = bg('gradHopeWarm');
  const pi = back(ap(t, at(10, 'terpaksa'), 0.45));
  if (pi > 0) s += G(plant(0, 60, 0.75, 0.6) + T(0, 230, 'Investasi', { size: 44, w: 900, fill: GREEN }), `translate(760 640) scale(${pi})`);
  for (let i = 0; i < 6; i++) { const q = clamp((t - at(10, 'dicairkan') - i * 0.15) / 0.6); if (q > 0 && q < 1) s += coin(lerp(760, 960, q), lerp(560, 300, q) - Math.sin(q * Math.PI) * 60, 22); }
  s += popT(t, at(10, 'dicairkan'), 760, 960, 'Terpaksa dicairkan', { size: 48, w: 900, fill: RED });
  const pd = back(ap(t, at(10, 'tidak'), 0.45));
  if (pd > 0) s += G(rooster(0, 0, 0.75) + crossMark(110, -110, 36, RED), `translate(280 620) scale(${pd})`) + G(meter(0, 0, 340, 0, BLUE, 'Dana darurat') + T(0, 80, 'kosong', { size: 40, w: 900, fill: RED }), `translate(280 900) scale(${pd})`);
  s += sari(540, 1435, 0.45, { pose: 'stand', mood: 'sad', t: lt });
  return s;
}, { disc: true });

// L — kuncinya: tetap setor, naikkan setoran, jangan panik
add(cut(11), (lt) => {
  const t = lt + cut(11); let s = bg('gradHope');
  s += popT(t, CL[11].s, 540, 330, 'Bukan gaji besar', { size: 62, w: 900, fill: '#7a7066' });
  s += strike(300, 310, 780, clamp((t - at(11, 'besar') - 0.1) / 0.4));
  s += checkCard(t, at(11, 'tetap'), 560, 'Tetap setor', GREEN);
  s += checkCard(t, at(11, 'naikkan'), 750, 'Naikkan setoran', GREEN);
  s += checkCard(t, at(11, 'jangan'), 940, 'Jangan panik', GREEN);
  const fin = t > at(11, 'panik');
  s += sari(540, 1435, 0.5, { pose: fin ? 'arms_up' : 'stand', mood: 'happy', t: lt });
  if (fin) s += flag(860, 1400, 0.9, 'Rp1 M');
  return s;
}, { disc: true });

// M — CTA
add(CL[12].s - 0.6, (lt) => {
  const t = lt + CL[12].s - 0.6; let s = bg('gradTitle');
  const p = back(ap(t, CL[12].s - 0.3, 0.5));
  if (p > 0) s += G(card(-470, -250, 940, 500) + T(0, -170, 'Kolom komentar', { size: 34, w: 600, fill: '#7a7066' }) +
    T(0, -85, 'Dari 3 hal tadi,', { size: 54, w: 900, fill: BLUE }) + T(0, -20, 'mana yang paling', { size: 54, w: 900, fill: BLUE }) +
    T(0, 90, 'sering menggoda', { size: 50, w: 800, fill: C.ink }) + T(0, 150, 'kamu?', { size: 50, w: 800, fill: C.ink }), `translate(540 590) scale(${p})`);
  s += popT(t, at(12, 'ceritakan'), 540, 960, 'Ceritakan Pengalaman mu', { size: 72, w: 900, fill: C.ink });
  s += sari(540, 1420, 0.8, { pose: 'wave', mood: 'happy', t: lt });
  return s;
}, { disc: true });

S.sort((a, b) => a.start - b.start);
S.forEach((sc, i) => sc.end = i < S.length - 1 ? S[i + 1].start : TOTAL);
const FADE = 0.28;
