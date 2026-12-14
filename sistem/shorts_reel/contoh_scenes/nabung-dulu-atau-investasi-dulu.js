// ---- properti 25 Des ----
const GOLD = '#F2C14E', TEALD = '#2a9d8f';
function sparkle(x, y, r, p) {
  if (p <= 0 || p >= 1) return ''; const k = Math.sin(p * Math.PI);
  return G(P(`M0 ${-r} L${r * 0.22} ${-r * 0.22} L${r} 0 L${r * 0.22} ${r * 0.22} L0 ${r} L${-r * 0.22} ${r * 0.22} L${-r} 0 L${-r * 0.22} ${-r * 0.22} Z`, '#FFF3C4', { stroke: C.ink, sw: 3 }), `translate(${x} ${y}) scale(${k})`);
}
// tanaman dalam pot; g 0..1 = tinggi tumbuh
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
function umbrella(x, y, s) {
  return G(P('M-130 0 C-130 -110 130 -110 130 0 C110 -18 86 -18 65 0 C44 -18 20 -18 0 0 C-20 -18 -44 -18 -65 0 C-86 -18 -110 -18 -130 0 Z', BLUE) +
    L(0, 0, 0, 120, C.ink, 7) + P('M0 120 C0 146 -30 146 -30 124', 'none', { stroke: C.ink, sw: 7 }), `translate(${x} ${y}) scale(${s})`);
}
function toga(x, y, s) {
  return G(P('M-90 0 L0 -40 L90 0 L0 40 Z', C.ink) + P('M-50 20 L-50 60 C-20 80 20 80 50 60 L50 20 L0 40 Z', '#2e2a26') + L(70, 8, 80, 70, GOLD, 6) + Ci(80, 74, 9, GOLD), `translate(${x} ${y}) scale(${s})`);
}
function chairSun(x, y, s) {
  return G(sun(70, -150, 40) + P('M-80 60 L-60 -60 L20 -60 L0 0 L70 0 L60 60', 'none', { stroke: '#8c6a4f', sw: 14 }) + L(-70, 0, 70, 0, '#8c6a4f', 14), `translate(${x} ${y}) scale(${s})`);
}
function bankCard(x, y, s) {
  return G(R(-150, -95, 300, 190, TEALD, { rx: 22 }) + R(-110, -40, 60, 44, GOLD, { rx: 8 }) + T(-110, 60, 'TABUNGAN', { size: 30, w: 900, fill: '#fff', anchor: 'start' }) +
    T(120, -50, 'DD', { size: 30, w: 900, fill: '#fff', anchor: 'end' }), `translate(${x} ${y}) scale(${s})`);
}
function meter(x, y, w, v, col, lbl) {
  return G(R(-w / 2, -30, w, 60, '#E7E1D6', { rx: 30 }) + (v > 0.01 ? R(-w / 2, -30, Math.max(60, w * clamp(v)), 60, col, { rx: 30 }) : '') + (lbl ? T(-w / 2, -50, lbl, { size: 38, w: 800, fill: C.ink, anchor: 'start' }) : ''), `translate(${x} ${y})`);
}
function chip(x, y, txt, col, p, ok = true) {
  if (p <= 0) return ''; const w = txt.length * 27 + 130;
  return G(card(-w / 2, -55, w, 110) + T(-w / 2 + 40, 16, txt, { size: 44, w: 800, fill: C.ink, anchor: 'start' }) + (ok ? checkMark(w / 2 - 46, 0, 22, col) : crossMark(w / 2 - 46, 0, 20, col)), `translate(${x} ${y}) scale(${p})`);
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
function choiceCard(x, y, s, title, col, inner, p) {
  if (p <= 0) return '';
  return G(card(-200, -230, 400, 460) + R(-200, -230, 400, 96, col, { rx: 26 }) + R(-200, -160, 400, 26, col, { ol: false }) + T(0, -165, title, { size: title.length > 7 ? 40 : 46, w: 900, fill: '#fff' }) + inner, `translate(${x} ${y}) scale(${s * p})`);
}
const NUMPILL = (t, i, txt, col) => { const p = back(ap(t, CL[i].s, 0.45)); return p > 0 ? pill(540, 270, txt, col, 50, p) : ''; };

// A — judul (1 detik pertama); juga cover (gaya 4: Close-up ekspresi)
add(0, (lt) => {
  let s = bg('gradTitle');
  s += Ci(92, 112, 13, BLUE, { ol: false }) + T(118, 126, 'JAGO INVEST', { size: 38, w: 800, fill: C.ink, anchor: 'start', ls: 1 });
  if (typeof COVER !== 'undefined') {
    s += T(540, 330, 'Nabung atau', { size: 110, w: 900, fill: '#161412', ls: -4 });
    s += T(540, 450, 'investasi', { size: 110, w: 900, fill: '#161412', ls: -4 });
    s += T(540, 640, 'DULU?', { size: 210, w: 900, fill: BLUE, ls: -6 });
    s += dimas(560, 2620, 3.2, { pose: 'stand', mood: 'worried', look: 0, t: 0.5 });
    s += G(rooster(0, 0, 0.75), 'translate(150 1150) rotate(-8)') + plant(940, 1260, 0.6, 0.8);
    s += T(260, 1000, '?', { size: 160, w: 900, fill: ORANGE }) + T(850, 900, '?', { size: 130, w: 900, fill: ORANGE });
  } else {
    s += T(60, 330, 'Nabung dulu atau', { size: 86, w: 900, fill: '#161412', anchor: 'start', ls: -3 });
    s += T(60, 430, 'investasi dulu?', { size: 86, w: 900, fill: '#161412', anchor: 'start', ls: -3 });
    s += R(44, 480, 990, 170, BLUE, { rx: 34, ol: false }) + T(80, 600, 'Urutannya begini', { size: 100, w: 900, fill: '#fff', anchor: 'start', ls: -2 });
    s += dimas(540, 1435, 0.9, { pose: 'stand', mood: 'smile', t: 0 });
  }
  return s;
}, { noHeader: true, noSub: true });

// A2 — hook: nabung vs investasi → dua-duanya, asal urut
add(1.0, (lt) => {
  const t = lt + 1.0; let s = bg('gradHope');
  const pa = back(ap(t, at(0, 'nabung'), 0.45)), pb = back(ap(t, at(0, 'investasi'), 0.45));
  s += choiceCard(280, 600, 0.95, 'NABUNG', BLUE, rooster(0, 40, 0.8), pa);
  s += choiceCard(800, 600, 0.95, 'INVESTASI', GREEN, plant(0, 110, 0.7, 0.7), pb);
  const pd = t - at(0, 'dua-duanya');
  if (pd > 0) { s += checkMark(280, 900, 44 * clamp(pd / 0.3), GREEN) + checkMark(800, 900, 44 * clamp((pd - 0.15) / 0.3), GREEN); }
  const pu = back(ap(t, at(0, 'urut'), 0.4));
  if (pu > 0) { s += G(Ci(0, 0, 54, NAVY) + T(0, 22, '1', { size: 64, w: 900, fill: '#fff' }), `translate(130 360) scale(${pu})`) + G(Ci(0, 0, 54, NAVY) + T(0, 22, '2', { size: 64, w: 900, fill: '#fff' }), `translate(650 360) scale(${pu})`);
    s += G(P('M480 600 L600 600', 'none', { stroke: C.ink, sw: 10 }) + P('M578 576 L606 600 L578 624', 'none', { stroke: C.ink, sw: 10 }), '', pu); }
  const confused = t < at(0, 'jawabannya');
  s += dimas(540, 1435, 0.6, { pose: confused ? 'stand' : 'arms_up', mood: confused ? 'worried' : 'happy', t: lt });
  if (confused) s += T(660, 1080, '?', { size: 110, w: 900, fill: ORANGE });
  return s;
}, { disc: true });

// B — langkah 1: nabung untuk dana darurat
add(cut(1), (lt) => {
  const t = lt + cut(1); let s = bg('gradHopeWarm');
  s += NUMPILL(t, 1, 'Langkah 1 · Nabung', BLUE);
  const pr = back(ap(t, at(1, 'nabung'), 0.45)); if (pr > 0) s += G(rooster(0, 0, 1.5), `translate(540 720) scale(${pr})`);
  for (let i = 0; i < 3; i++) s += coinDrop(t, at(1, 'nabung') + 0.3 + i * 0.35, 540, 720, 1.5);
  const pu = back(ap(t, at(1, 'dana'), 0.45)); if (pu > 0) s += G(umbrella(0, 0, 1.0), `translate(540 420) scale(${pu})`);
  s += popT(t, at(1, 'darurat'), 540, 1060, 'Dana darurat', { size: 70, w: 900, fill: BLUE });
  return s;
}, { disc: true });

// C — simpan aman & gampang diambil, rekening terpisah; target 3–6× pengeluaran
add(cut(2), (lt) => {
  const t = lt + cut(2); let s = bg('gradPaper');
  s += chip(300, 330, 'Aman', GREEN, back(ap(t, at(2, 'aman'), 0.4)));
  s += chip(720, 330, 'Gampang diambil', GREEN, back(ap(t, at(2, 'gampang'), 0.4)));
  const pk = back(ap(t, at(2, 'rekening'), 0.45));
  if (pk > 0) s += G(bankCard(-200, 0, 0.9) + T(0, 10, 'Rekening', { size: 46, w: 900, fill: C.ink, anchor: 'start' }) + T(0, 66, 'tabungan terpisah', { size: 40, w: 700, fill: '#5E584E', anchor: 'start' }), `translate(420 590) scale(${pk})`);
  const pt = back(ap(t, at(2, 'targetnya'), 0.45));
  if (pt > 0) {
    const v = clamp((t - at(2, 'tiga')) / 1.6);
    s += G(card(-440, -190, 880, 380) + T(-390, -110, 'Target dana darurat', { size: 44, w: 900, fill: C.ink, anchor: 'start' }) +
      R(-390, -40, 780, 64, '#E7E1D6', { rx: 32 }) + R(-390, -40, Math.max(64, 780 * v), 64, BLUE, { rx: 32 }) +
      L(-390 + 780 * 0.5, -56, -390 + 780 * 0.5, 40, NAVY, 5) + T(-390 + 780 * 0.5, 80, '3×', { size: 44, w: 900, fill: NAVY }) + T(370, 80, '6×', { size: 44, w: 900, fill: NAVY, anchor: 'end' }) +
      T(0, 150, 'pengeluaran bulanan', { size: 40, w: 800, fill: '#5E584E' }), `translate(540 1010) scale(${pt})`);
  }
  return s;
}, { disc: true });

// D — kenapa duluan: butuh uang mendadak, tidak terpaksa jual saat turun
add(cut(3), (lt) => {
  const t = lt + cut(3); let s = bg('gradHopeWarm');
  s += popT(t, CL[3].s, 540, 300, 'Kenapa harus *duluan?*', { size: 66, w: 900, fill: C.ink, hl: BLUE });
  const pa = back(ap(t, at(3, 'tiba-tiba'), 0.4));
  if (pa > 0) s += G(card(-440, -120, 880, 240) + Ci(-330, 0, 70, RED) + T(-330, 30, '!', { size: 100, w: 900, fill: '#fff' }) +
    T(-220, -14, 'Butuh uang', { size: 52, w: 900, fill: C.ink, anchor: 'start' }) + T(-220, 52, 'mendadak!', { size: 52, w: 900, fill: RED, anchor: 'start' }), `translate(540 520) scale(${pa})`);
  const pc = back(ap(t, at(3, 'menjual'), 0.45));
  if (pc > 0) {
    s += G(lineChart(0, 0, 640, 360, [0.7, 0.75, 0.68, 0.6, 0.5, 0.38, 0.25], RED, clamp((t - at(3, 'menjual')) / 1.2), 'Investasi sedang turun'), `translate(400 900) scale(${pc})`);
    s += stamp(400, 920, 'JUAL RUGI?', RED, back(ap(t, at(3, 'turun'), 0.4)), -10, 60);
  }
  const pr = back(ap(t, at(3, 'tidak'), 0.45));
  if (pr > 0) s += G(rooster(0, 0, 0.6) + umbrella(0, -150, 0.6), `translate(880 920) scale(${pr})`);
  s += dimas(880, 1435, 0.45, { pose: 'stand', mood: t > at(3, 'tidak') ? 'smile' : 'worried', t: lt });
  return s;
}, { disc: true });

// E — langkah 2: investasi untuk tujuan jangka panjang (pensiun, pendidikan anak)
add(cut(4), (lt) => {
  const t = lt + cut(4); let s = bg('gradHope');
  s += NUMPILL(t, 4, 'Langkah 2 · Investasi', GREEN);
  s += plant(540, 860, 1.3, 0.25 + 0.75 * ease(clamp((t - at(4, 'investasi')) / 2.4)));
  s += sparkle(700, 520, 46, (t - at(4, 'jangka')) / 0.8);
  const pp = back(ap(t, at(4, 'pensiun'), 0.4)); if (pp > 0) s += G(chairSun(0, 0, 0.9) + T(0, 130, 'Pensiun', { size: 40, w: 900, fill: C.ink }), `translate(200 760) scale(${pp})`);
  const pe = back(ap(t, at(4, 'pendidikan'), 0.4)); if (pe > 0) s += G(toga(0, 0, 1.1) + T(0, 140, 'Pendidikan anak', { size: 36, w: 900, fill: C.ink }), `translate(860 760) scale(${pe})`);
  s += popT(t, at(4, 'jangka'), 540, 1100, 'Tujuan jangka panjang', { size: 58, w: 900, fill: GREEN });
  return s;
}, { disc: true });

// F — boleh naik turun, belum dipakai dalam waktu dekat
add(cut(5), (lt) => {
  const t = lt + cut(5); let s = bg('gradPaper');
  const pc = back(ap(t, CL[5].s, 0.45));
  if (pc > 0) s += G(lineChart(0, 0, 900, 480, [0.15, 0.3, 0.22, 0.4, 0.3, 0.52, 0.42, 0.62, 0.5, 0.74, 0.66, 0.85], GREEN, clamp((t - at(5, 'naik')) / 1.6), 'Jangka panjang (ilustrasi)'), `translate(540 520) scale(${pc})`);
  const ph = back(ap(t, at(5, 'belum'), 0.45));
  if (ph > 0) s += G(hourglass(0, 0, 0.75, clamp((t - at(5, 'belum')) / 2.5)), `translate(220 1010) scale(${ph})`) +
    G(card(-300, -100, 600, 200) + T(0, -18, 'Belum dipakai', { size: 50, w: 900, fill: C.ink }) + T(0, 50, 'dalam waktu dekat', { size: 40, w: 800, fill: GREEN }), `translate(680 1010) scale(${ph})`);
  return s;
}, { disc: true });

// G — tidak harus menunggu dana darurat penuh
add(cut(6), (lt) => {
  const t = lt + cut(6); let s = bg('gradHopeWarm');
  s += G(rooster(0, 0, 1.2), 'translate(540 600)');
  s += meter(540, 900, 640, 0.35, BLUE, 'Dana darurat');
  s += popT(t, at(6, 'penuh'), 540, 1060, 'Harus penuh dulu?', { size: 60, w: 900, fill: '#7a7066' });
  s += strike(300, 1040, 780, clamp((t - at(6, 'dulu') - 0.1) / 0.4));
  s += stamp(800, 420, 'TIDAK HARUS', GREEN, back(ap(t, at(6, 'tidak'), 0.4)), 8, 56);
  return s;
}, { disc: true });

// H — contoh: Rp1 jt/bulan → Rp700 rb dana darurat + Rp300 rb investasi
add(cut(7), (lt) => {
  const t = lt + cut(7); let s = bg('gradPaper');
  const pj = back(ap(t, at(7, 'satu'), 0.45));
  if (pj > 0) s += G(coin(0, 0, 90, 'Rp') + T(0, 160, 'Rp1 jt / bulan', { size: 60, w: 900, fill: C.ink }), `translate(540 400) scale(${pj})`);
  const p7 = back(ap(t, at(7, 'tujuh'), 0.45)), p3 = back(ap(t, at(7, 'tiga'), 0.45));
  if (p7 > 0) s += G(rooster(0, 0, 0.85) + T(0, 190, 'Rp700 rb', { size: 66, w: 900, fill: BLUE }) + T(0, 245, 'dana darurat', { size: 38, w: 800, fill: '#5E584E' }), `translate(280 960) scale(${p7})`);
  if (p3 > 0) s += G(plant(0, 60, 0.6, 0.4) + T(0, 190, 'Rp300 rb', { size: 66, w: 900, fill: GREEN }) + T(0, 245, 'mulai investasi', { size: 38, w: 800, fill: '#5E584E' }), `translate(800 960) scale(${p3})`);
  for (let i = 0; i < 7; i++) { const q = clamp((t - at(7, 'tujuh') - i * 0.18) / 0.5); if (q > 0 && q < 1) s += coin(lerp(540, 280, q), lerp(500, 900, q) - Math.sin(q * Math.PI) * 80, 20); }
  for (let i = 0; i < 3; i++) { const q = clamp((t - at(7, 'tiga') - i * 0.18) / 0.5); if (q > 0 && q < 1) s += coin(lerp(540, 800, q), lerp(500, 920, q) - Math.sin(q * Math.PI) * 80, 20); }
  return s;
}, { disc: true });

// I — setelah dana darurat penuh, porsi investasi diperbesar
add(cut(8), (lt) => {
  const t = lt + cut(8); let s = bg('gradHope');
  s += G(rooster(0, 0, 0.85), 'translate(280 700)') + meter(280, 960, 360, clamp(0.35 + (t - CL[8].s) / 0.8), BLUE, '');
  s += stamp(280, 700, 'PENUH ✓', GREEN, back(ap(t, at(8, 'penuh'), 0.4)), -10, 54);
  const g = 0.4 + 0.6 * ease(clamp((t - at(8, 'diperbesar')) / 1.4));
  s += plant(800, 860, 0.9, g);
  for (let i = 0; i < 8; i++) { const q = clamp((t - at(8, 'porsi') - i * 0.14) / 0.5); if (q > 0 && q < 1) s += coin(lerp(540, 800, q), lerp(380, 820, q) - Math.sin(q * Math.PI) * 60, 20); }
  const pp = back(ap(t, at(8, 'porsi'), 0.4)); if (pp > 0) s += coin(540, 380, 60, 'Rp');
  s += popT(t, at(8, 'diperbesar'), 690, 1120, 'Investasi diperbesar', { size: 46, w: 900, fill: GREEN });
  return s;
}, { disc: true });

// J — bukan pilih salah satu: nabung jaga-jaga, investasi tumbuh
add(cut(9), (lt) => {
  const t = lt + cut(9); let s = bg('gradHopeWarm');
  s += popT(t, CL[9].s, 540, 300, 'Bukan pilih *salah satu*', { size: 64, w: 900, fill: C.ink, hl: ORANGE });
  s += choiceCard(280, 680, 0.95, 'Nabung', BLUE, rooster(0, 30, 0.75) + umbrella(0, -90, 0.5) + T(0, 190, 'jaga-jaga', { size: 46, w: 900, fill: BLUE }), back(ap(t, at(9, 'nabung'), 0.45)));
  s += choiceCard(800, 680, 0.95, 'Investasi', GREEN, plant(0, 70, 0.55, 1) + T(0, 190, 'tumbuh', { size: 46, w: 900, fill: GREEN }), back(ap(t, at(9, 'investasi'), 0.45)));
  s += dimas(540, 1435, 0.55, { pose: t > at(9, 'tumbuh') ? 'arms_up' : 'stand', mood: 'happy', t: lt });
  return s;
}, { disc: true });

// K — CTA
add(CL[10].s - 0.6, (lt) => {
  const t = lt + CL[10].s - 0.6; let s = bg('gradTitle');
  const p = back(ap(t, CL[10].s - 0.3, 0.5));
  if (p > 0) s += G(card(-470, -250, 940, 500) + T(0, -170, 'Kolom komentar', { size: 34, w: 600, fill: '#7a7066' }) +
    T(0, -85, 'Kamu di langkah', { size: 54, w: 900, fill: BLUE }) + T(0, -20, 'yang mana?', { size: 54, w: 900, fill: BLUE }) +
    T(0, 90, 'Apa yang bikin ragu', { size: 44, w: 800, fill: C.ink }) + T(0, 145, 'mulai investasi?', { size: 44, w: 800, fill: C.ink }), `translate(540 590) scale(${p})`);
  s += popT(t, at(10, 'ceritakan'), 540, 960, 'Ceritakan Pengalaman mu', { size: 72, w: 900, fill: ORANGE });
  s += dimas(540, 1420, 0.8, { pose: 'wave', mood: 'happy', t: lt });
  return s;
}, { disc: true });

S.sort((a, b) => a.start - b.start);
S.forEach((sc, i) => sc.end = i < S.length - 1 ? S[i + 1].start : TOTAL);
const FADE = 0.28;
