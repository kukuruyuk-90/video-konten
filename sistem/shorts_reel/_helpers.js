// ===== Shorts 9:16 — "Ngontrak itu buang uang? Belum tentu" (30 Des) =====
const TOTAL = TL.total, CL = TL.clips;
const nrm = s => s.toLowerCase().replace(/[^\w-]/g, '');
function at(i, word, occ = 0) { const w = nrm(word); let k = 0; for (const x of CL[i].w) { if (nrm(x[0]).startsWith(w)) { if (k === occ) return x[1]; k++; } } return CL[i].s; }
const S = []; const add = (start, fn, opt = {}) => S.push({ start, fn, ...opt });
function header(c) {
  return Ci(92, 112, 11, '#2563eb', { ol: false }) + T(114, 124, 'JAGO INVEST', { size: 34, w: 800, fill: c && c.light ? '#ffffff' : C.ink, anchor: 'start', ls: 1 });
}
const cut = i => CL[i].s - 0.16;
const BLUE = '#2563eb', ORANGE = '#E8894B', GREEN = '#43aa8b', TEALC = '#2a9d8f', GREY = '#7a8aa3', RED = '#D2554A', NAVY = '#38435E';

// ---- Raka: rambut belah samping, kacamata, kemeja biru, ransel merah bata ----
const RHAIR = '#1E1A18';
function raka(x, y, s, o = {}) {
  const bk = R(-80, -348, 160, 178, '#B85A3B', { rx: 30 });
  const ex = P('M-44 -342 C-50 -290 -54 -230 -56 -176', 'none', { stroke: '#8E3B28', sw: 13 }) + P('M44 -342 C50 -290 54 -230 56 -176', 'none', { stroke: '#8E3B28', sw: 13 });
  return person(x, y, s, { shirt: '#3E7CB1', pants: '#4A4038', hair: RHAIR, hairStyle: 1, glasses: true, stubble: false, back: bk, extra: ex, ...o });
}
// ---- celengan ayam jago (lokal 300x300, pusat 150,150) ----
const SW6 = `stroke="${C.ink}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
const RBODY = '#E07B3C', RRED = '#D2554A', RYEL = '#F2C14E', RGRN = '#5E9B6D';
const ROOSTER_MK = `<ellipse cx="150" cy="290" rx="100" ry="8" fill="rgba(0,0,0,.12)"/>` +
  `<path d="M92 212 C 30 200, 5 150, 14 108 C 45 140, 72 172, 108 196 Z" fill="${RGRN}" ${SW6}/>` +
  `<path d="M96 204 C 40 170, 22 112, 46 58 C 70 100, 92 140, 114 184 Z" fill="${RRED}" ${SW6}/>` +
  `<path d="M104 196 C 66 150, 66 92, 94 44 C 110 90, 120 140, 124 182 Z" fill="${RYEL}" ${SW6}/>` +
  `<rect x="96" y="262" width="122" height="24" rx="8" fill="#B85A2B" ${SW6}/>` +
  `<path d="M70 215 C 70 150, 150 140, 200 160 C 240 175, 262 210, 246 246 C 230 276, 110 280, 86 260 C 72 250, 70 235, 70 215 Z" fill="${RBODY}" ${SW6}/>` +
  `<path d="M112 210 C 138 182, 190 186, 206 216 C 182 242, 138 242, 112 210 Z" fill="${RYEL}" ${SW6}/>` +
  `<path d="M130 212 C 150 200, 172 202, 188 216" fill="none" stroke="${RGRN}" stroke-width="6" stroke-linecap="round"/>` +
  `<path d="M136 224 C 154 216, 172 218, 184 228" fill="none" stroke="${RRED}" stroke-width="6" stroke-linecap="round"/>` +
  [[96, 238], [226, 238], [160, 258], [118, 254], [202, 256]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#FFF6E5" stroke="${C.ink}" stroke-width="3"/>`).join('') +
  `<circle cx="208" cy="64" r="14" fill="${RRED}" ${SW6}/><circle cx="227" cy="57" r="15" fill="${RRED}" ${SW6}/><circle cx="246" cy="66" r="13" fill="${RRED}" ${SW6}/>` +
  `<path d="M184 186 C 178 140, 192 108, 222 100 L 248 118 C 232 140, 228 168, 238 196 Z" fill="${RBODY}" ${SW6}/>` +
  `<circle cx="228" cy="96" r="34" fill="${RBODY}" ${SW6}/>` +
  `<path d="M190 182 C 196 168, 214 166, 228 176" fill="none" stroke="${RYEL}" stroke-width="6" stroke-linecap="round"/>` +
  `<path d="M258 86 L 286 97 L 258 108 Z" fill="${RYEL}" ${SW6}/>` +
  `<path d="M250 112 C 262 114, 266 132, 256 140 C 245 134, 244 120, 250 112 Z" fill="${RRED}" ${SW6}/>` +
  `<circle cx="238" cy="88" r="9" fill="#fff" stroke="${C.ink}" stroke-width="4"/><circle cx="240" cy="88" r="4" fill="${C.ink}"/>` +
  `<rect x="128" y="160" width="46" height="11" rx="5" fill="${C.ink}" transform="rotate(-6 151 165)"/>`;
function rooster(x, y, s, op = 1) { return G(ROOSTER_MK, `translate(${x} ${y}) scale(${s}) translate(-150 -150)`, op); }
function coin(x, y, r = 40, label = 'Rp') {
  return Ci(x, y + 5, r, '#C9962E', { stroke: C.ink, sw: 4 }) + Ci(x, y, r, '#F2C14E', { stroke: C.ink, sw: 4 }) + Ci(x, y, r * 0.72, 'none', { stroke: '#D9A63A', sw: 4 }) +
    T(x, y + r * 0.3, label, { size: r * 0.8, w: 900, fill: '#B9862A' });
}
// koin jatuh ke lubang celengan (pusat celengan x,y skala s), mulai t0
function coinDrop(t, t0, x, y, s) {
  const p = clamp((t - t0) / 0.7); if (p <= 0 || p >= 1) return '';
  const hx = x + 1 * s, hy = y + 15 * s; const yy = lerp(hy - 300 * s, hy + 8 * s, ease(p));
  return coin(hx, yy, 30 * s);
}
function pill(x, y, txt, col, size = 40, p = 1, rot = 0) {
  const w = txt.length * size * 0.56 + 70;
  return G(R(-w / 2, -size * 1.15, w, size * 2.3, col, { rx: size * 1.15 }) + T(0, size * 0.36, txt, { size, w: 800, fill: '#fff' }), `translate(${x} ${y}) rotate(${rot}) scale(${p})`);
}
function calendar(x, y, s, head, val, col) {
  return G(card(-150, -150, 300, 300) + R(-150, -150, 300, 80, col, { rx: 26, ol: false }) + R(-150, -100, 300, 30, col, { ol: false }) +
    T(0, -97, head, { size: 34, w: 900, fill: '#fff' }) + T(0, 90, val, { size: 130, w: 900, fill: C.ink }), `translate(${x} ${y}) scale(${s})`);
}

function checkCard(t, t0, y, txt, col = GREEN) {
  const p = back(ap(t, t0, 0.45)); if (p <= 0) return '';
  return G(card(-440, -75, 880, 150) + T(-380, 16, txt, { size: 50, w: 800, fill: C.ink, anchor: 'start' }) + checkMark(370, 0, 34 * clamp((t - t0 - 0.2) / 0.3), col), `translate(540 ${y}) scale(${p})`);
}
function bigHouse(x, y, s) {
  return G(R(-150, -130, 300, 200, '#E8894B') + P('M-190 -120 L0 -280 L190 -120 Z', RED) + R(-36, -10, 72, 80, '#7a5a41') + R(-118, -80, 56, 56, '#bde0fe') + R(62, -80, 56, 56, '#bde0fe'), `translate(${x} ${y}) scale(${s})`);
}
function tag(x, y, txt, col, p = 1, rot = -6) {
  const w = txt.length * 30 + 80;
  return G(P(`M0 0 L40 -50 L${w} -50 L${w} 50 L40 50 Z`, '#fff') + Ci(34, 0, 9, 'none', { stroke: C.ink, sw: 4 }) + T(w / 2 + 22, 20, txt, { size: 54, w: 900, fill: col }), `translate(${x} ${y}) rotate(${rot}) scale(${p})`);
}
function door(x, y, s, col, n, open = 0) {
  let d = R(-70, -120, 140, 240, '#6B4A35', { rx: 8 });
  if (open > 0) d += R(-58, -108, 116, 228, '#FFF3C4') + P(`M-58 -108 L${-58 + 116 * (1 - open * 0.7)} -96 L${-58 + 116 * (1 - open * 0.7)} 108 L-58 120 Z`, col);
  else d += R(-58, -108, 116, 228, col) + Ci(38, 6, 7, '#F2C14E');
  d += Ci(0, -150, 26, '#fff', { stroke: C.ink, sw: 4 }) + T(0, -140, String(n), { size: 30, w: 900, fill: C.ink });
  return G(d, `translate(${x} ${y}) scale(${s})`);
}
