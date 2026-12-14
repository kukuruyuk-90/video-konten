// ---- properti 30 Des ----
const GOLD = '#F2C14E';
function receipt(x, y, s, rot = 0, txt = 'SEWA') {
  return G(P('M-90 -120 L90 -120 L90 110 L70 126 L50 110 L30 126 L10 110 L-10 126 L-30 110 L-50 126 L-70 110 L-90 126 Z', '#FFFDF6') +
    T(0, -78, 'KUITANSI', { size: 26, w: 900, fill: '#7a7066', ls: 2 }) + L(-60, -50, 60, -50, '#C9C0B0', 4) +
    T(0, -4, txt, { size: 40, w: 900, fill: BLUE }) + L(-60, 34, 40, 34, '#C9C0B0', 5) + L(-60, 62, 20, 62, '#C9C0B0', 5), `translate(${x} ${y}) rotate(${rot}) scale(${s})`);
}
function trashBin(x, y, s) {
  return G(P('M-80 -90 L80 -90 L64 110 L-64 110 Z', '#8DA0B5') + R(-94, -116, 188, 30, '#6F8296', { rx: 10 }) +
    L(-34, -60, -28, 80, '#6F8296', 7) + L(0, -60, 0, 80, '#6F8296', 7) + L(34, -60, 28, 80, '#6F8296', 7), `translate(${x} ${y}) scale(${s})`);
}
function rentHouse(x, y, s, sign = true) {
  let h = bigHouse(0, 0, 1);
  if (sign) h += L(230, 70, 230, -60, '#6B4A35', 8) + G(R(-110, -46, 220, 92, '#fff', { rx: 10 }) + T(0, 10, 'DIKONTRAKKAN', { size: 22, w: 900, fill: RED }), 'translate(230 -100) rotate(-4)');
  return G(h, `translate(${x} ${y}) scale(${s})`);
}
function keyIcon(x, y, s, op = 1) {
  return G(Ci(-50, 0, 34, GOLD, { stroke: C.ink, sw: 5 }) + Ci(-50, 0, 12, '#FFF3C4', { stroke: C.ink, sw: 4 }) + R(-18, -10, 110, 20, GOLD, { stroke: C.ink, sw: 5 }) +
    R(60, 8, 14, 22, GOLD, { stroke: C.ink, sw: 4 }) + R(80, 8, 12, 16, GOLD, { stroke: C.ink, sw: 4 }), `translate(${x} ${y}) scale(${s})`, op);
}
function infoRow(t, t0, y, label, val, col) {
  const p = back(ap(t, t0, 0.45)); if (p <= 0) return '';
  return G(card(-440, -70, 880, 140) + T(-390, 16, label, { size: 42, w: 700, fill: '#5E584E', anchor: 'start' }) + T(390, 18, val, { size: 52, w: 900, fill: col, anchor: 'end' }), `translate(540 ${y}) scale(${p})`);
}
function hbar(x, y, w, col, label, val, p = 1) {
  if (p <= 0) return ''; const ww = Math.max(20, w * ease(clamp(p)));
  return T(x, y - 50, label, { size: 40, w: 800, fill: '#5E584E', anchor: 'start' }) + R(x, y - 30, ww, 90, col, { rx: 18 }) +
    (p > 0.7 ? T(x + ww - 24, y + 32, val, { size: 44, w: 900, fill: '#fff', anchor: 'end' }) : '');
}
function bridge(x1, x2, y, p) {
  if (p <= 0) return ''; const xe = lerp(x1, x2, ease(clamp(p)));
  let s = P(`M${x1} ${y} Q${(x1 + x2) / 2} ${y - 160} ${x2} ${y}`, 'none', { stroke: '#8c6a4f', sw: 22 });
  for (let i = 0; i <= 8; i++) { const q = i / 8, xx = lerp(x1, x2, q); if (xx > xe) break; const yy = y - 320 * q * (1 - q); s += L(xx, yy, xx, yy + 70, '#8c6a4f', 8); }
  return G(s, '', clamp(p * 2));
}
function shopBag(x, y, s) {
  return G(P('M-70 -60 L70 -60 L84 90 L-84 90 Z', '#E8894B') + P('M-34 -60 C-34 -120 34 -120 34 -60', 'none', { stroke: C.ink, sw: 8 }) + T(0, 34, 'SALE', { size: 40, w: 900, fill: '#fff' }), `translate(${x} ${y}) scale(${s})`);
}
function coffee(x, y, s) {
  return G(P('M-50 -60 L50 -60 L38 70 L-38 70 Z', '#fff') + R(-58, -84, 116, 28, '#6B4A35', { rx: 10 }) + R(-46, -20, 92, 40, '#C98C5A', { ol: false }) + L(-4, -84, 14, -130, C.ink, 7), `translate(${x} ${y}) scale(${s})`);
}

// A — judul (1 detik pertama); juga cover (gaya 3: Versus)
add(0, (lt) => {
  let s = bg('gradTitle');
  s += Ci(92, 112, 13, BLUE, { ol: false }) + T(118, 126, 'JAGO INVEST', { size: 38, w: 800, fill: C.ink, anchor: 'start', ls: 1 });
  if (typeof COVER !== 'undefined') {
    s += T(540, 330, 'Ngontrak itu', { size: 104, w: 900, fill: '#161412', ls: -4 });
    s += T(540, 450, 'buang uang?', { size: 104, w: 900, fill: '#161412', ls: -4 });
    s += G(card(-220, -250, 440, 500) + R(-220, -250, 440, 110, BLUE, { rx: 26, ol: false }) + R(-220, -170, 440, 30, BLUE, { ol: false }) + T(0, -172, 'SEWA', { size: 64, w: 900, fill: '#fff' }) + receipt(0, 60, 1.25, -6), 'translate(285 820)');
    s += G(card(-220, -250, 440, 500) + R(-220, -250, 440, 110, RED, { rx: 26, ol: false }) + R(-220, -170, 440, 30, RED, { ol: false }) + T(0, -172, 'BUNGA KPR', { size: 56, w: 900, fill: '#fff' }) + bigHouse(0, 120, 0.62) + T(0, -50, '%', { size: 110, w: 900, fill: RED }), 'translate(795 820)');
    s += Ci(540, 820, 70, '#fff', { stroke: C.ink, sw: 6 }) + T(540, 848, 'VS', { size: 60, w: 900, fill: C.ink });
    s += R(160, 1110, 760, 150, C.ink, { rx: 34, ol: false }) + T(540, 1212, 'Belum tentu', { size: 96, w: 900, fill: '#fff', ls: -2 });
    s += raka(540, 1760, 1.0, { pose: 'stand', mood: 'worried', look: 0, t: 0.5 });
  } else {
    s += T(60, 330, 'Ngontrak itu', { size: 96, w: 900, fill: '#161412', anchor: 'start', ls: -3 });
    s += T(60, 440, 'buang uang?', { size: 96, w: 900, fill: '#161412', anchor: 'start', ls: -3 });
    s += R(44, 490, 700, 170, BLUE, { rx: 34, ol: false }) + T(80, 612, 'Belum tentu', { size: 100, w: 900, fill: '#fff', anchor: 'start', ls: -2 });
    s += raka(540, 1435, 0.9, { pose: 'stand', mood: 'smile', t: 0 });
  }
  return s;
}, { noHeader: true, noSub: true });

// A2 — hook: kuitansi dibuang? → belum tentu
add(1.0, (lt) => {
  const t = lt + 1.0; let s = bg('gradHope');
  s += trashBin(760, 900, 1.3);
  const q = clamp((t - 1.0) / 0.7);
  s += q < 1 ? receipt(lerp(300, 760, ease(q)), lerp(600, 760, q) - Math.sin(q * Math.PI) * 200, 1.1, q * 300) : '';
  s += popT(t, 1.0, 540, 360, 'Buang uang?', { size: 96, w: 900, fill: RED });
  s += stamp(540, 560, 'BELUM TENTU', GREEN, back(ap(t, at(0, 'belum'), 0.4)), -6, 70);
  const ok = t > at(0, 'belum');
  s += raka(300, 1435, 0.6, { pose: ok ? 'arms_up' : 'stand', mood: ok ? 'happy' : 'worried', t: lt });
  return s;
}, { disc: true });

// B — anggapan: bayar kontrakan = buang uang, rumahnya bukan milikmu
add(cut(1), (lt) => {
  const t = lt + cut(1); let s = bg('gradHopeWarm');
  s += popT(t, CL[1].s, 540, 290, '"Ngontrak = *buang uang*"', { size: 60, w: 900, fill: C.ink, hl: RED });
  s += rentHouse(430, 820, 1.15);
  for (let i = 0; i < 4; i++) { const p = back(ap(t, at(1, 'bayar') + i * 0.25, 0.35)); if (p > 0) s += G(receipt(0, 0, 0.55, -10 + i * 7), `translate(${860 - i * 8} ${1120 - i * 28}) scale(${p})`); }
  const pk = clamp((t - at(1, 'milikmu')) / 0.5);
  if (pk > 0) { s += keyIcon(300, 1130, 1.1, 1 - 0.6 * pk) + crossMark(330, 1130, 46 * pk, RED); s += popT(t, at(1, 'milikmu'), 560, 1260, 'bukan milikmu', { size: 46, w: 900, fill: RED }); }
  s += raka(150, 1435, 0.45, { pose: 'stand', mood: t > at(1, 'buang') ? 'sad' : 'open', t: lt });
  return s;
}, { disc: true });

// C — KPR juga punya biaya yang tidak jadi rumah: bunga
add(cut(2), (lt) => {
  const t = lt + cut(2); let s = bg('gradPaper');
  const ph = back(ap(t, at(2, 'kpr'), 0.45));
  if (ph > 0) s += G(bigHouse(0, 0, 1.1) + pill(0, -400, 'KPR', NAVY, 48), `translate(540 780) scale(${ph})`);
  for (let i = 0; i < 8; i++) {
    const st = at(2, 'biaya') + i * 0.22; const q = clamp((t - st) / 0.7); if (q <= 0) continue;
    const toBunga = t > at(2, 'yang') && i % 2 === 1;
    if (q < 1) s += coin(lerp(180, toBunga ? 900 : 540, ease(q)), lerp(1150, toBunga ? 460 : 820, ease(q)), 26);
  }
  const pb = back(ap(t, at(2, 'bunga'), 0.45));
  if (pb > 0) s += G(Ci(0, 0, 90, RED) + T(0, 30, '%', { size: 100, w: 900, fill: '#fff' }) + T(0, 150, 'Bunga', { size: 54, w: 900, fill: RED }), `translate(880 420) scale(${pb})`);
  s += popT(t, at(2, 'tidak'), 540, 1200, 'Biaya yang tidak jadi rumah', { size: 52, w: 900, fill: C.ink });
  return s;
}, { disc: true });

// D — contoh pinjaman: Rp270 jt, 20 tahun, bunga ilustrasi 10%
add(cut(3), (lt) => {
  const t = lt + cut(3); let s = bg('gradHopeWarm');
  s += popT(t, CL[3].s, 540, 300, 'Contoh KPR', { size: 66, w: 900, fill: NAVY });
  s += infoRow(t, at(3, 'dua'), 520, 'Pinjaman', 'Rp270 jt', BLUE);
  s += infoRow(t, at(3, 'selama'), 700, 'Tenor', '20 tahun', C.ink);
  s += infoRow(t, at(3, 'ilustrasi'), 880, 'Bunga (ilustrasi)', '10%/tahun', RED);
  s += raka(860, 1435, 0.45, { pose: 'phone', mood: 'open', t: lt });
  return s;
}, { disc: true });

// E — bunganya saja ±Rp355 jt
add(cut(4), (lt) => {
  const t = lt + cut(4); let s = bg('gradPaper');
  s += popT(t, CL[4].s, 540, 300, 'Yang kamu bayar', { size: 60, w: 900, fill: C.ink });
  const x0 = 120, W0 = 840, tot = 625;
  const w1 = W0 * 270 / tot, w2 = W0 * 355 / tot;
  s += G(R(x0, 520, w1, 200, '#9DB7E8', { rx: 18 }) + T(x0 + w1 / 2, 610, 'Pokok', { size: 40, w: 800, fill: C.ink }) + T(x0 + w1 / 2, 670, 'Rp270 jt', { size: 50, w: 900, fill: BLUE }), '', clamp((t - CL[4].s) / 0.4));
  const pb = clamp((t - at(4, 'sekitar')) / 0.7);
  if (pb > 0) {
    const lift = 60 * ease(clamp((t - at(4, 'juta')) / 0.6));
    s += G(R(0, 0, w2 * ease(pb), 200, RED, { rx: 18 }) + (pb > 0.8 ? T(w2 / 2, 90, 'Bunga', { size: 40, w: 800, fill: '#fff' }) + T(w2 / 2, 150, '±Rp355 jt', { size: 50, w: 900, fill: '#fff' }) : ''), `translate(${x0 + w1 + 6} ${520 - lift})`);
  }
  s += G(bigHouse(0, 0, 0.6), 'translate(260 1010)') + T(260, 1150, 'jadi rumah', { size: 40, w: 800, fill: BLUE });
  const pn = back(ap(t, at(4, 'juta'), 0.4)); if (pn > 0) s += G(T(0, 0, 'tidak jadi', { size: 44, w: 900, fill: RED }) + T(0, 56, 'tembok rumah', { size: 44, w: 900, fill: RED }), `translate(720 1000) scale(${pn})`);
  return s;
}, { disc: true });

// F — sewa dan bunga sama-sama biaya tempat tinggal
add(cut(5), (lt) => {
  const t = lt + cut(5); let s = bg('gradHope');
  const pa = back(ap(t, at(5, 'sewa'), 0.45)), pb = back(ap(t, at(5, 'bunga'), 0.45));
  if (pa > 0) s += G(card(-200, -200, 400, 400) + R(-200, -200, 400, 96, BLUE, { rx: 26, ol: false }) + R(-200, -130, 400, 26, BLUE, { ol: false }) + T(0, -136, 'Sewa', { size: 50, w: 900, fill: '#fff' }) + receipt(0, 60, 0.9, -6), `translate(280 640) scale(${pa})`);
  if (pb > 0) s += G(card(-200, -200, 400, 400) + R(-200, -200, 400, 96, RED, { rx: 26, ol: false }) + R(-200, -130, 400, 26, RED, { ol: false }) + T(0, -136, 'Bunga KPR', { size: 46, w: 900, fill: '#fff' }) + Ci(0, 60, 80, RED) + T(0, 92, '%', { size: 90, w: 900, fill: '#fff' }), `translate(800 640) scale(${pb})`);
  const pe = back(ap(t, at(5, 'sama-sama'), 0.4)); if (pe > 0) s += G(Ci(0, 0, 56, '#fff', { stroke: C.ink, sw: 6 }) + T(0, 26, '=', { size: 80, w: 900, fill: C.ink }), `translate(540 640) scale(${pe})`);
  s += stamp(540, 1000, 'BIAYA TEMPAT TINGGAL', NAVY, back(ap(t, at(5, 'biaya'), 0.4)), -4, 44);
  s += raka(540, 1435, 0.42, { pose: 'stand', mood: 'smile', t: lt });
  return s;
}, { disc: true });

// G — bedanya di selisih; cicilan ±Rp2,6 jt
add(cut(6), (lt) => {
  const t = lt + cut(6); let s = bg('gradPaper');
  s += popT(t, CL[6].s, 540, 300, 'Bedanya ada di *selisih*', { size: 62, w: 900, fill: C.ink, hl: ORANGE });
  s += hbar(120, 600, 840, RED, 'Cicilan KPR / bulan', '±Rp2,6 jt', clamp((t - at(6, 'dua')) / 0.7));
  s += raka(860, 1435, 0.45, { pose: 'stand', mood: 'open', t: lt });
  return s;
}, { disc: true });

// H — sewa misalnya Rp1,5 jt → selisih ±Rp1,1 jt
add(cut(7), (lt) => {
  const t = lt + cut(7); let s = bg('gradPaper');
  s += T(540, 300, 'Bedanya ada di selisih', { size: 62, w: 900, fill: C.ink });
  s += hbar(120, 600, 840, RED, 'Cicilan KPR / bulan', '±Rp2,6 jt', 1);
  const ws = 840 * 1.5 / 2.6;
  s += hbar(120, 860, ws, BLUE, 'Sewa (misalnya) / bulan', 'Rp1,5 jt', clamp((t - at(7, 'satu')) / 0.7));
  const pd = clamp((t - at(7, 'selisih')) / 0.6);
  if (pd > 0) {
    s += P(`M${120 + ws + 10} 830 L${960} 830 L${960} 920 L${120 + ws + 10} 920 Z`, 'none', { stroke: ORANGE, sw: 7, dash: '18 12' });
    s += G(T(0, 0, 'Selisih ±Rp1,1 jt', { size: 54, w: 900, fill: ORANGE }), `translate(${(120 + ws + 960) / 2 - 40} 1040) scale(${back(pd)})`);
    for (let i = 0; i < 3; i++) { const q = clamp((t - at(7, 'satu', 1) - i * 0.2) / 0.6); if (q > 0 && q < 1) s += coin(lerp(820, 820, q), lerp(880, 1200, ease(q)), 24); }
  }
  return s;
}, { disc: true });

// I — selisih disisihkan untuk uang muka → jembatan menuju rumah
add(cut(8), (lt) => {
  const t = lt + cut(8); let s = bg('gradHope');
  const pr = back(ap(t, at(8, 'disisihkan'), 0.45));
  if (pr > 0) s += G(rooster(0, 0, 0.8) + T(0, 175, 'Uang muka', { size: 46, w: 900, fill: BLUE }), `translate(230 640) scale(${pr})`);
  for (let i = 0; i < 3; i++) s += coinDrop(t, at(8, 'disisihkan') + 0.2 + i * 0.3, 230, 640, 0.8);
  s += G(rentHouse(0, 0, 1, false), 'translate(850 1060) scale(0.75)');
  s += bridge(160, 730, 1150, clamp((t - at(8, 'jembatan')) / 0.8));
  const pw = clamp((t - at(8, 'jembatan')) / 2.0);
  const rx = lerp(200, 640, pw), rq = (rx - 160) / 570;
  s += raka(rx, 1150 - 320 * rq * (1 - rq), 0.45, { pose: pw > 0 && pw < 1 ? walkPose(t) : 'stand', mood: 'happy', t: lt });
  s += checkMark(940, 760, 44 * clamp((t - at(8, 'rumah')) / 0.3), GREEN);
  s += popT(t, at(8, 'jembatan'), 620, 400, 'Jembatan menuju *rumah*', { size: 58, w: 900, fill: C.ink, hl: GREEN });
  return s;
}, { disc: true });

// J — kalau habis untuk gaya hidup → baru terasa buang uang
add(cut(9), (lt) => {
  const t = lt + cut(9); let s = bg('gradHopeWarm');
  const pg = back(ap(t, at(9, 'gaya'), 0.45));
  if (pg > 0) s += G(shopBag(-150, 0, 1.2) + coffee(150, 10, 1.2), `translate(540 720) scale(${pg})`);
  for (let i = 0; i < 6; i++) { const q = clamp((t - at(9, 'habis') - i * 0.15) / 0.6); if (q > 0 && q < 1) s += G(coin(lerp(540, 540 + (i - 2.5) * 90, q), lerp(1080, 720, q), 22), '', 1 - q); }
  s += crossMark(820, 520, 46 * clamp((t - at(9, 'hidup')) / 0.3), RED);
  s += popT(t, at(9, 'barulah'), 540, 360, 'Barulah *buang uang*', { size: 64, w: 900, fill: C.ink, hl: RED });
  s += raka(220, 1435, 0.45, { pose: 'stand', mood: t > at(9, 'barulah') ? 'sad' : 'happy', t: lt });
  return s;
}, { disc: true });

// K — CTA
add(CL[10].s - 0.6, (lt) => {
  const t = lt + CL[10].s - 0.6; let s = bg('gradTitle');
  const p = back(ap(t, CL[10].s - 0.3, 0.5));
  if (p > 0) s += G(card(-470, -250, 940, 500) + T(0, -170, 'Kolom komentar', { size: 34, w: 600, fill: '#7a7066' }) +
    T(0, -70, 'Kamu ngontrak,', { size: 58, w: 900, fill: BLUE }) + T(0, 0, 'ngekos,', { size: 58, w: 900, fill: BLUE }) +
    T(0, 100, 'atau sudah mencicil', { size: 48, w: 800, fill: C.ink }) + T(0, 160, 'rumah?', { size: 48, w: 800, fill: C.ink }), `translate(540 590) scale(${p})`);
  s += popT(t, at(10, 'ceritakan'), 540, 960, 'Ceritakan Pengalaman mu', { size: 72, w: 900, fill: C.ink });
  s += raka(540, 1420, 0.8, { pose: 'wave', mood: 'happy', t: lt });
  return s;
}, { disc: true });

S.sort((a, b) => a.start - b.start);
S.forEach((sc, i) => sc.end = i < S.length - 1 ? S[i + 1].start : TOTAL);
const FADE = 0.28;
