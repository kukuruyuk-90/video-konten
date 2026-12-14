// ---- Dimas: rambut keriting, topi terbalik teal, kaus mustard (tanpa kerah) ----
function dimas(x, y, s, o = {}) {
  const HC = '#2B1D14';
  const ex = [[-58, -414, 10], [58, -414, 10], [-63, -398, 8], [63, -398, 8], [-48, -428, 9], [48, -428, 9]].map(([a, b, r]) => Ci(a, b, r, HC, { stroke: C.ink, sw: 3 })).join('') +
    P('M-55 -410 C-60 -474 60 -474 55 -410 C30 -422 -30 -422 -55 -410 Z', '#2a9d8f') +
    P('M44 -428 L96 -442 C102 -432 98 -420 88 -416 L50 -410 Z', '#23857a') + Ci(0, -463, 6, '#23857a', { stroke: C.ink, sw: 3 });
  return person(x, y, s, { shirt: '#E0A43C', pants: '#38435E', hair: HC, collar: false, extra: ex, ...o });
}
function priceTag(x, y, txt, col, p = 1, rot = -6, size = 54) {
  const w = txt.length * size * 0.68 + 100, hh = Math.max(56, size * 0.66);
  return G(P(`M0 0 L44 -${hh} L${w} -${hh} L${w} ${hh} L44 ${hh} Z`, '#fff') + Ci(36, 0, 10, 'none', { stroke: C.ink, sw: 4 }) + T(w / 2 + 24, size * 0.36, txt, { size, w: 900, fill: col }), `translate(${x} ${y}) rotate(${rot}) scale(${p})`);
}
function stamp(x, y, txt, col, p, rot = -8, size = 64) {
  if (p <= 0) return ''; const w = txt.length * size * 0.66 + 80;
  return G(R(-w / 2, -size * 1.05, w, size * 2.1, 'rgba(255,255,255,0.9)', { rx: 24, stroke: col, sw: 13 }) + T(0, size * 0.36, txt, { size, w: 900, fill: col }), `translate(${x} ${y}) rotate(${rot}) scale(${2 - p})`, Math.min(1, p));
}
function vitrine(x, y, s, tags = 0, t = 0) {
  let v = R(-250, 150, 500, 60, '#8c6a4f', { rx: 10 }) + R(-230, -230, 460, 380, 'rgba(189,224,254,0.35)', { rx: 18, stroke: C.ink, sw: 6 });
  v += R(-140, -120, 280, 200, '#F2C14E', { rx: 20 }) + T(0, -40, 'PASSIVE', { size: 46, w: 900, fill: C.ink }) + T(0, 20, 'INCOME', { size: 46, w: 900, fill: C.ink }) + coin(0, 56, 20);
  v += P('M-200 -200 L-150 -200 M-200 -200 L-200 -150', 'none', { stroke: '#fff', sw: 8, op: 0.8 });
  return G(v, `translate(${x} ${y}) scale(${s})`);
}
function hourglass(x, y, s, p = 0) {
  const top = 1 - clamp(p), bot = clamp(p);
  return G(R(-90, -150, 180, 22, '#8c6a4f', { rx: 8 }) + R(-90, 128, 180, 22, '#8c6a4f', { rx: 8 }) +
    P('M-70 -128 L70 -128 L10 0 L70 128 L-70 128 L-10 0 Z', 'rgba(189,224,254,0.6)', { stroke: C.ink, sw: 6 }) +
    P(`M${-60 * top} ${-118 + 100 * (1 - top)} L${60 * top} ${-118 + 100 * (1 - top)} L0 -6 Z`, '#F2C14E') +
    P(`M-62 120 L62 120 L${50 * (1 - bot) + 8} ${120 - 90 * bot} L${-50 * (1 - bot) - 8} ${120 - 90 * bot} Z`, '#F2C14E') + L(0, -6, 0, 118, '#F2C14E', 4), `translate(${x} ${y}) scale(${s})`);
}
function riskCard(t, t0, y, txt, ico) {
  const p = back(ap(t, t0, 0.45)); if (p <= 0) return '';
  return G(card(-440, -80, 880, 160) + G(ico, 'translate(-350 0)') + T(-260, 18, txt, { size: 50, w: 800, fill: C.ink, anchor: 'start' }) + crossMark(380, 0, 26 * clamp((t - t0 - 0.2) / 0.3), RED), `translate(540 ${y}) scale(${p})`);
}
const ICO_DOWN = R(-48, -48, 96, 96, '#fff', { rx: 14, stroke: C.ink, sw: 4 }) + P('M-34 -26 L-8 4 L8 -10 L34 28', 'none', { stroke: RED, sw: 8 }) + P('M20 30 L36 30 L36 14', 'none', { stroke: RED, sw: 8 });
const ICO_HOUSE = G(R(-40, -10, 80, 56, '#E8894B') + P('M-52 -6 L0 -50 L52 -6 Z', RED) + R(-12, 16, 24, 30, '#7a5a41'), '');
const ICO_SHOP = R(-46, -20, 92, 66, '#bde0fe') + P('M-52 -20 L-40 -48 L40 -48 L52 -20 Z', ORANGE) + R(-30, -4, 60, 22, '#fff', { rx: 4 }) + T(0, 13, 'TUTUP', { size: 16, w: 900, fill: RED });

