// ===== 2D flat-illustration helpers (SVG strings) =====
const W = 1920, H = 1080;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, p) => a + (b - a) * p;
const ease = p => { p = clamp(p); return p * p * (3 - 2 * p); };
const eo = p => 1 - Math.pow(1 - clamp(p), 3);
const ap = (lt, at, d = 0.5) => eo((lt - at) / d);          // appear progress 0..1
const back = p => { p = clamp(p); const c = 1.7; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const INK = '#2e2a26', HERO = '#2f3d5a';
const OLS = ` stroke="${INK}" stroke-width="3.4" vector-effect="non-scaling-stroke" stroke-linejoin="round"`;
function olOK(fill, o, area) { return o.ol !== false && o.stroke === undefined && fill && fill !== 'none' && !String(fill).startsWith('url') && !String(fill).startsWith('rgba') && (o.op === undefined || o.op >= 0.9) && area > 300; }
const C = {
  ink: '#2e2a26', night: '#1b2040', night2: '#2c3366', dawn1: '#f6c28b', dawn2: '#f9e0c0',
  wall: '#efe2d0', wall2: '#e3cfb8', floor: '#c9a882', amber: '#f2a541', coral: '#e76f51',
  teal: '#2a9d8f', blue: '#3d5a80', sky: '#98c1d9', cream: '#fdf6ec', red: '#d64545', green: '#43aa8b',
  skin: '#c98c5a', skinD: '#b07548', hair: '#1f1f2e', gray: '#8d99ae', white: '#ffffff', paper: '#fffaf0'
};

function attrs(o) { let s = ''; for (const k in o) if (o[k] !== undefined && o[k] !== null) s += ` ${k}="${o[k]}"`; return s; }
const R = (x, y, w, h, fill, o = {}) => `<rect${attrs({ x, y, width: w, height: h, fill, rx: o.rx, opacity: o.op, stroke: o.stroke, 'stroke-width': o.sw, transform: o.tr })}${olOK(fill, o, (w >= W && h >= H) ? 0 : w * h) ? OLS : ''}/>`;
const Ci = (cx, cy, r, fill, o = {}) => `<circle${attrs({ cx, cy, r, fill, opacity: o.op, stroke: o.stroke, 'stroke-width': o.sw })}${olOK(fill, o, r * r * 3.14) ? OLS : ''}/>`;
const E = (cx, cy, rx, ry, fill, o = {}) => `<ellipse${attrs({ cx, cy, rx, ry, fill, opacity: o.op, stroke: o.stroke, 'stroke-width': o.sw, transform: o.tr })}${olOK(fill, o, rx * ry * 3.14) ? OLS : ''}/>`;
const P = (d, fill, o = {}) => olOK(fill, o, 1000) ? `<path${attrs({ d, fill, opacity: o.op, transform: o.tr })}${OLS}/>` : `<path${attrs({ d, fill, opacity: o.op, stroke: o.stroke, 'stroke-width': o.sw, 'stroke-linecap': o.cap || 'round', 'stroke-linejoin': 'round', transform: o.tr, 'stroke-dasharray': o.dash })}/>`;
const L = (x1, y1, x2, y2, stroke, sw, o = {}) => `<line${attrs({ x1, y1, x2, y2, stroke, 'stroke-width': sw, 'stroke-linecap': 'round', opacity: o.op, 'stroke-dasharray': o.dash })}/>`;
const G = (inner, tr = '', op = 1) => `<g${attrs({ transform: tr || undefined, opacity: op < 1 ? +op.toFixed(3) : undefined })}>${inner}</g>`;

// text with \n line breaks; size px; anchor start|middle|end
function T(x, y, s, o = {}) {
  const size = o.size || 48, lh = o.lh || 1.22, lines = String(s).split('\n');
  const fill = o.fill || C.ink, w = o.w || 700, anchor = o.anchor || 'middle';
  let spans = lines.map((ln, i) => `<tspan x="${x}" dy="${i === 0 ? 0 : size * lh}">${richText(ln, o.hl || C.amber)}</tspan>`).join('');
  const stroke = o.outline ? ` paint-order="stroke" stroke="${o.outline}" stroke-width="${o.osw || size * 0.16}" stroke-linejoin="round"` : '';
  return `<text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}"${o.op !== undefined ? ` opacity="${(+o.op).toFixed(3)}"` : ''}${o.ls ? ` letter-spacing="${o.ls}"` : ''}${o.italic ? ' font-style="italic"' : ''}${stroke}>${spans}</text>`;
}
// *word* => highlighted
function richText(s, hl) { return esc(s).replace(/\*([^*]+)\*/g, `<tspan fill="${hl}">$1</tspan>`); }
// wrap text to max chars per line
function wrap(s, n) { const w = s.split(' '); const out = []; let cur = ''; for (const x of w) { if ((cur + ' ' + x).trim().length > n) { out.push(cur.trim()); cur = x; } else cur += ' ' + x; } if (cur.trim()) out.push(cur.trim()); return out.join('\n'); }
// typewriter
const typed = (s, p) => s.slice(0, Math.round(s.length * clamp(p)));

// pop-in text: rises + fades
function popT(lt, at, x, y, s, o = {}) { const p = ap(lt, at, o.d || 0.6); if (p <= 0) return ''; return G(T(x, y + (1 - p) * 30, s, o), '', p); }
// caption banner (lower third style)
function caption(lt, at, s, o = {}) {
  if (!o.force) return '';
  const p = ap(lt, at, 0.5); if (p <= 0) return '';
  const out = o.until !== undefined ? 1 - ap(lt, o.until, 0.4) : 1; if (out <= 0) return '';
  const size = o.size || 46; const lines = s.split('\n'); const maxl = Math.max(...lines.map(l => l.replace(/\*/g, '').length));
  const bw = Math.min(1700, maxl * size * 0.56 + 90), bh = lines.length * size * 1.25 + 46;
  const y = o.y || 900;
  return G(R(W / 2 - bw / 2, y - bh / 2, bw, bh, o.bg || 'rgba(20,22,40,0.82)', { rx: 22 }) +
    T(W / 2, y - bh / 2 + 23 + size * 0.95, s, { size, fill: o.fill || '#fff', w: 700, hl: o.hl || C.amber }), `translate(0 ${(1 - p) * 24})`, p * out);
}

// ---- backgrounds ----
const bg = (id) => R(0, 0, W, H, `url(#${id})`);
const solid = (c) => R(0, 0, W, H, c);
function vignette(a = 0.45) { return R(0, 0, W, H, 'url(#vig)', { op: a }); }
function grain() { return ''; }

// ---- character ----
function blinkF(t, seed = 0) { const ph = ((t + seed * 1.37) % 3.9); return ph < 0.13 ? 0.12 : 1; }
const POSES = {
  stand: { aL: [[-62, -320], [-74, -240], [-76, -165]], aR: [[62, -320], [74, -240], [76, -165]], lL: [[-24, -170], [-25, -85], [-27, -6]], lR: [[24, -170], [25, -85], [27, -6]] },
  phone: { aL: [[-62, -320], [-70, -235], [-20, -262]], aR: [[62, -320], [70, -235], [20, -262]], lL: [[-24, -170], [-25, -85], [-27, -6]], lR: [[24, -170], [25, -85], [27, -6]] },
  sit: { aL: [[-62, -320], [-74, -245], [-40, -190]], aR: [[62, -320], [74, -245], [40, -190]], lL: [[-26, -170], [-40, -150], [-44, -40]], lR: [[26, -170], [40, -150], [44, -40]] },
  slump: { aL: [[-60, -315], [-66, -240], [-30, -180]], aR: [[60, -315], [66, -240], [30, -180]], lL: [[-26, -170], [-40, -150], [-44, -40]], lR: [[26, -170], [40, -150], [44, -40]] },
  desk: { aL: [[-62, -320], [-90, -250], [-50, -215]], aR: [[62, -320], [90, -250], [50, -215]], lL: [[-26, -170], [-40, -150], [-44, -40]], lR: [[26, -170], [40, -150], [44, -40]] },
  arms_up: { aL: [[-62, -320], [-110, -390], [-130, -470]], aR: [[62, -320], [110, -390], [130, -470]], lL: [[-24, -170], [-25, -85], [-27, -6]], lR: [[24, -170], [25, -85], [27, -6]] },
  ride: { aL: [[-10, -322], [45, -262], [92, -252]], aR: [[10, -322], [55, -262], [100, -252]], lL: [[-8, -170], [58, -150], [50, -62]], lR: [[8, -170], [62, -148], [56, -62]] },
  carry: { aL: [[-62, -320], [-80, -380], [-55, -440]], aR: [[62, -320], [80, -380], [55, -440]], lL: [[-24, -170], [-25, -85], [-27, -6]], lR: [[24, -170], [25, -85], [27, -6]] },
  wave: { aL: [[-62, -320], [-74, -240], [-76, -165]], aR: [[62, -320], [120, -360], [140, -450]], lL: [[-24, -170], [-25, -85], [-27, -6]], lR: [[24, -170], [25, -85], [27, -6]] },
};
function walkPose(t, amp = 1, spd = 1.5) {
  const ph = Math.sin(t * Math.PI * 2 * spd) * amp;
  const lift = (v) => Math.max(0, v) * 14;
  return {
    aL: [[-62, -320], [-74 - 18 * ph, -240], [-76 - 40 * ph, -170]], aR: [[62, -320], [74 + 18 * ph, -240], [76 + 40 * ph, -170]],
    lL: [[-22, -170], [-22 + 22 * ph, -88], [-24 + 46 * ph, -6 - lift(ph)]], lR: [[22, -170], [22 - 22 * ph, -88], [24 - 46 * ph, -6 - lift(-ph)]],
    bob: Math.abs(Math.sin(t * Math.PI * 2 * spd)) * 7 * amp
  };
}
function jogPose(t) {
  const ph = Math.sin(t * Math.PI * 2 * 2.2);
  return {
    aL: [[-62, -320], [-80 - 20 * ph, -262], [-48 - 34 * ph, -232]], aR: [[62, -320], [80 + 20 * ph, -262], [48 + 34 * ph, -232]],
    lL: [[-22, -170], [-22 + 34 * ph, -95], [-30 + 50 * ph, -12 - Math.max(0, ph) * 30]], lR: [[22, -170], [22 - 34 * ph, -95], [30 - 50 * ph, -12 - Math.max(0, -ph) * 30]],
    bob: Math.abs(Math.sin(t * Math.PI * 2 * 2.2)) * 14
  };
}
function limb(pts, color, w) { const [a, b, c] = pts; const d = `M${a[0]} ${a[1]} Q${b[0]} ${b[1]} ${c[0]} ${c[1]}`; return P(d, 'none', { stroke: INK, sw: w + 7 }) + P(d, 'none', { stroke: color, sw: w }); }

function head(o) {
  const { mood = 'neutral', t = 0, seed = 0, skin = C.skin, hair = C.hair, hijab = null, glasses = false, look = 0, eyes = null, helmet = null, stubble = true, hairStyle = 0 } = o;
  const bl = eyes === 'closed' ? 0.1 : blinkF(t, seed);
  let s = '';
  if (hijab) s += P('M-70 0 C-74 -70 -40 -86 0 -86 C40 -86 74 -70 70 0 C68 50 96 80 110 120 L-110 120 C-96 80 -68 50 -70 0 Z', hijab);
  else s += Ci(-51, 6, 12, skin) + Ci(51, 6, 12, skin);
  s += hijab ? E(0, 4, 47, 52, skin) : Ci(0, 0, 52, skin);
  if (stubble && !hijab) s += P('M-46 14 C-40 52 -18 60 0 60 C18 60 40 52 46 14 C34 34 18 40 0 40 C-18 40 -34 34 -46 14 Z', '#3a2618', { op: 0.13 });
  if (hijab) s += P('M-48 -20 C-40 -56 40 -56 48 -20 C34 -44 -34 -44 -48 -20 Z', hijab) + P('M-44 -24 C-30 -46 30 -46 44 -24', 'none', { stroke: 'rgba(0,0,0,0.15)', sw: 4 });
  else if (hairStyle === 1) s += P('M-55 -2 C-62 -58 -24 -82 8 -76 C44 -72 64 -44 55 -2 C50 -30 36 -44 10 -48 C-10 -36 -36 -34 -55 -2 Z', hair);
  else s += P('M-55 -4 C-60 -60 -20 -80 10 -74 C46 -70 64 -40 55 -4 C48 -26 30 -40 4 -42 C-20 -40 -40 -30 -55 -4 Z', hair);
  const lx = look * 6;
  const ey = 6;
  s += E(-19 + lx, ey, 5.5, 7.5 * bl, '#1b1b28') + E(19 + lx, ey, 5.5, 7.5 * bl, '#1b1b28');
  const browC = hijab ? '#3b2a20' : hair;
  if (mood === 'sad' || mood === 'worried') s += P('M-31 -10 L-11 -16 M31 -10 L11 -16', 'none', { stroke: browC, sw: 5 });
  else if (mood === 'happy' || mood === 'smile') s += P('M-30 -13 Q-20 -20 -10 -14 M30 -13 Q20 -20 10 -14', 'none', { stroke: browC, sw: 5 });
  else s += P('M-30 -14 L-10 -14 M30 -14 L10 -14', 'none', { stroke: browC, sw: 5 });
  const m = { sad: 'M-13 34 Q0 25 13 34', worried: 'M-12 33 Q-4 28 4 31 T13 30', happy: 'M-16 26 Q0 42 16 26', smile: 'M-13 28 Q0 37 13 28', awkward: 'M-13 31 Q-2 36 13 26', neutral: 'M-10 31 L10 31', open: 'M-10 28 Q0 44 10 28 Z' }[mood] || 'M-10 31 L10 31';
  s += P(m, mood === 'open' ? '#7a3b2e' : 'none', { stroke: '#6b3a2a', sw: 4.5 });
  if (mood === 'happy') s += E(-30, 22, 9, 5, '#e07a5f', { op: 0.35 }) + E(30, 22, 9, 5, '#e07a5f', { op: 0.35 });
  if (glasses) s += Ci(-19, 6, 13, 'none', { stroke: '#222', sw: 3.5 }) + Ci(19, 6, 13, 'none', { stroke: '#222', sw: 3.5 }) + L(-6, 6, 6, 6, '#222', 3.5);
  if (helmet) s += P('M-62 6 C-66 -70 66 -70 62 6 L50 6 C50 -30 -50 -30 -50 6 Z', helmet) + P('M-62 -6 C-60 -60 60 -60 62 -6', 'none', { stroke: 'rgba(255,255,255,0.25)', sw: 6 }) + R(-52, -8, 104, 10, '#222', { rx: 5, op: 0.85 });
  return s;
}

function person(x, y, s, o = {}) {
  const shirt = o.shirt || HERO, pants = o.pants || '#5a4a3c', skin = o.skin || C.skin;
  let pose = typeof o.pose === 'object' ? o.pose : (POSES[o.pose || 'stand']);
  const bob = (pose.bob || 0) + (o.breathe ? Math.sin((o.t || 0) * 2) * 2 : 0);
  let out = '';
  // legs
  if (!o.noLegs) {
    out += limb(pose.lL, pants, 38) + limb(pose.lR, pants, 38);
    out += E(pose.lL[2][0] - 4, pose.lL[2][1] + 4, 26, 12, o.shoe || '#22222e') + E(pose.lR[2][0] + 4, pose.lR[2][1] + 4, 26, 12, o.shoe || '#22222e');
  }
  let up = o.back || '';
  // torso
  up += P('M-62 -330 C-66 -260 -62 -200 -56 -160 L56 -160 C62 -200 66 -260 62 -330 C40 -350 -40 -350 -62 -330 Z', shirt);
  if (o.collar !== false) up += P('M-18 -344 L0 -318 L18 -344', 'none', { stroke: 'rgba(255,255,255,0.55)', sw: 5 });
  if (o.dress) up += P('M-56 -165 L-90 -20 L90 -20 L56 -165 Z', o.dress);
  // arms
  up += limb(pose.aL, shirt, 30) + limb(pose.aR, shirt, 30);
  up += Ci(pose.aL[2][0], pose.aL[2][1], 15, skin) + Ci(pose.aR[2][0], pose.aR[2][1], 15, skin);
  if (o.holdPhone) up += G(R(-34, -330, 68, 116, '#1d1d28', { rx: 10 }) + R(-28, -323, 56, 100, o.phoneGlow || '#6fa8dc', { rx: 6, op: 0.9 }), '');
  // neck + head
  up += R(-14, -372, 28, 36, skin, { rx: 8 });
  const hx = (o.headX || 0), hy = -402 + (o.headY || 0);
  up += G(head({ ...o, skin }), `translate(${hx} ${hy}) rotate(${o.tilt || 0})`);
  if (o.extra) up += o.extra;
  out += G(up, `translate(0 ${bob})`);
  return G(out, `translate(${x} ${y}) scale(${o.flip ? -s : s} ${s})`);
}

// ---- props ----
function phoneBody(x, y, sc, screen, o = {}) {
  // local frame: 500x980, centered; screen clip id phoneclip (-230,-450,460,900)
  const s = R(-250, -490, 500, 980, '#16161f', { rx: 56 }) + R(-236, -476, 472, 952, '#262633', { rx: 46 }) +
    `<g clip-path="url(#phoneclip)">${R(-230, -450, 460, 900, o.screenBg || '#f4f5f9')}${screen}</g>` + R(-60, -468, 120, 22, '#16161f', { rx: 11 });
  return G(s, `translate(${x} ${y}) scale(${sc}) rotate(${o.rot || 0})`);
}
function bubble(x, y, w, text, o = {}) {
  const size = o.size || 26; const lines = text.split('\n'); const h = lines.length * size * 1.3 + 30 + (o.extraH || 0);
  const fill = o.fill || '#fff';
  let s = R(x, y, w, h, fill, { rx: 22 });
  if (o.tail === 'left') s += P(`M${x + 6} ${y + h - 26} L${x - 14} ${y + h + 4} L${x + 34} ${y + h - 8} Z`, fill);
  if (o.tail === 'right') s += P(`M${x + w - 6} ${y + h - 26} L${x + w + 14} ${y + h + 4} L${x + w - 34} ${y + h - 8} Z`, fill);
  if (o.name) s += T(x + 20, y - 10, o.name, { size: 20, w: 700, fill: o.nameC || C.teal, anchor: 'start' });
  s += T(x + 20, y + 15 + size * 0.95 + (o.extraH || 0), text, { size, w: o.w || 500, fill: o.tc || C.ink, anchor: 'start', lh: 1.3 });
  return s;
}
function speech(x, y, text, o = {}) { // big comic speech bubble, centered at x,y
  const size = o.size || 44; const lines = text.split('\n'); const maxl = Math.max(...lines.map(l => l.length));
  const w = maxl * size * 0.56 + 70, h = lines.length * size * 1.25 + 44; const fill = o.fill || '#fff';
  let s = R(x - w / 2, y - h / 2, w, h, fill, { rx: 30, stroke: o.stroke || 'none', sw: o.sw || 0 });
  const tx = o.tailX !== undefined ? o.tailX : 0, ty = o.tailY !== undefined ? o.tailY : 70;
  s += P(`M${x - 22 + tx * 0.2} ${y + h / 2 - 4} L${x + tx} ${y + h / 2 + ty} L${x + 26 + tx * 0.2} ${y + h / 2 - 4} Z`, fill);
  s += T(x, y - h / 2 + 22 + size * 0.95, text, { size, w: 700, fill: o.tc || C.ink });
  return s;
}
function thought(x, y, text, o = {}) {
  const size = o.size || 42; const lines = text.split('\n'); const maxl = Math.max(...lines.map(l => l.length));
  const w = maxl * size * 0.55 + 90, h = lines.length * size * 1.25 + 60; const fill = o.fill || '#fff';
  let s = '';
  // cloud bumps
  const n = Math.max(6, Math.round(w / 70));
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; s += E(x + Math.cos(a) * w * 0.46, y + Math.sin(a) * h * 0.42, 70, 52, fill); }
  s += E(x, y, w / 2, h / 2, fill);
  s += Ci(x - w * 0.18, y + h / 2 + 40, 20, fill) + Ci(x - w * 0.26, y + h / 2 + 80, 12, fill);
  s += T(x, y - h / 2 + 30 + size * 0.9, text, { size, w: 700, fill: o.tc || C.ink });
  return s;
}
function clock(x, y, r, hh, mm, o = {}) {
  let s = Ci(x, y, r, o.face || '#fff', { stroke: o.rim || C.ink, sw: r * 0.1 });
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; s += L(x + Math.sin(a) * r * 0.78, y - Math.cos(a) * r * 0.78, x + Math.sin(a) * r * 0.88, y - Math.cos(a) * r * 0.88, C.ink, r * 0.04); }
  const am = mm / 60 * Math.PI * 2, ah = (hh % 12 + mm / 60) / 12 * Math.PI * 2;
  s += L(x, y, x + Math.sin(ah) * r * 0.5, y - Math.cos(ah) * r * 0.5, C.ink, r * 0.09) + L(x, y, x + Math.sin(am) * r * 0.75, y - Math.cos(am) * r * 0.75, C.ink, r * 0.06) + Ci(x, y, r * 0.07, C.coral);
  return s;
}
function windowFrame(x, y, w, h, sky, o = {}) {
  let s = R(x - 14, y - 14, w + 28, h + 28, o.frame || '#f7f1e6', { rx: 8 }) + R(x, y, w, h, sky);
  if (o.inner) s += o.inner;
  s += R(x + w / 2 - 7, y, 14, h, o.frame || '#f7f1e6') + R(x, y + h / 2 - 7, w, 14, o.frame || '#f7f1e6');
  if (o.curtain) s += P(`M${x - 40} ${y - 30} C${x + 30} ${y + h * 0.3} ${x - 10} ${y + h * 0.7} ${x + 20} ${y + h + 30} L${x - 40} ${y + h + 30} Z`, o.curtain) + P(`M${x + w + 40} ${y - 30} C${x + w - 30} ${y + h * 0.3} ${x + w + 10} ${y + h * 0.7} ${x + w - 20} ${y + h + 30} L${x + w + 40} ${y + h + 30} Z`, o.curtain);
  return s;
}
function bed(x, y, o = {}) { // x,y = left-bottom; width 760
  let s = R(x, y - 60, 760, 60, '#8c6a4f', { rx: 10 }) + R(x - 10, y - 250, 40, 250, '#7a5a41', { rx: 10 }) + R(x, y - 140, 760, 90, '#f3ece0', { rx: 20 });
  s += R(x + 40, y - 190, 190, 70, '#ffffff', { rx: 30 });
  if (o.blanket !== false) s += P(`M${x + 210} ${y - 120} C${x + 300} ${y - 210} ${x + 600} ${y - 200} ${x + 770} ${y - 150} L${x + 770} ${y - 60} L${x + 200} ${y - 60} Z`, o.blanketC || '#7fa7c9');
  return s;
}
function lyingHead(x, y, o = {}) { return G(head({ ...o, stubble: true }), `translate(${x} ${y}) rotate(-80) scale(0.9)`); }
function nightstand(x, y, o = {}) { return R(x, y - 150, 150, 150, '#9c7a5b', { rx: 8 }) + R(x + 10, y - 110, 130, 8, '#7d5f45') + Ci(x + 75, y - 70, 7, '#e6c79c'); }
function lamp(x, y, on = true) { return R(x - 6, y - 90, 12, 90, '#6d5a4b') + P(`M${x - 45} ${y - 90} L${x - 28} ${y - 150} L${x + 28} ${y - 150} L${x + 45} ${y - 90} Z`, on ? '#ffd98a' : '#d8c3a5'); }
function vibrate(x, y, t, on) { if (!on) return ''; const a = Math.sin(t * 60) * 4; return P(`M${x - 50} ${y - 20} q-10 20 0 40 M${x - 66} ${y - 30} q-14 30 0 60 M${x + 50} ${y - 20} q10 20 0 40 M${x + 66} ${y - 30} q14 30 0 60`, 'none', { stroke: C.coral, sw: 5, tr: `translate(${a} 0)` }); }
function star(cx, cy, r, fill, o = {}) { let d = ''; for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1); } return P(d + 'Z', fill, o); }
function heartP(cx, cy, s, fill, o = {}) { return P(`M${cx} ${cy + s * 0.9} C${cx - s * 1.4} ${cy} ${cx - s * 0.9} ${cy - s * 1.0} ${cx} ${cy - s * 0.35} C${cx + s * 0.9} ${cy - s * 1.0} ${cx + s * 1.4} ${cy} ${cx} ${cy + s * 0.9} Z`, fill, o); }
function house(x, y, s, o = {}) { return G(R(-70, -60, 140, 100, o.wall || '#f4d35e') + P('M-90 -55 L0 -130 L90 -55 Z', o.roof || C.coral) + R(-18, -5, 36, 45, '#7a5a41') + R(-55, -35, 26, 26, '#bde0fe') + R(29, -35, 26, 26, '#bde0fe'), `translate(${x} ${y}) scale(${s})`); }
function checkMark(x, y, s, c = C.green) { return P(`M${x - s} ${y} L${x - s * 0.3} ${y + s * 0.7} L${x + s} ${y - s * 0.8}`, 'none', { stroke: c, sw: s * 0.32 }); }
function crossMark(x, y, s, c = C.red) { return P(`M${x - s} ${y - s} L${x + s} ${y + s} M${x + s} ${y - s} L${x - s} ${y + s}`, 'none', { stroke: c, sw: s * 0.3 }); }
function strike(x1, y, x2, p, c = C.red) { if (p <= 0) return ''; return L(x1, y, lerp(x1, x2, p), y, c, 8); }
function cloud(x, y, s, fill = '#fff', op = 1) { return G(E(0, 0, 70, 40, fill) + E(-50, 12, 50, 30, fill) + E(55, 10, 55, 32, fill) + E(10, -20, 50, 35, fill), `translate(${x} ${y}) scale(${s})`, op); }
function sun(x, y, r, c = '#ffd166') { return Ci(x, y, r * 1.6, c, { op: 0.18 }) + Ci(x, y, r * 1.25, c, { op: 0.3 }) + Ci(x, y, r, c); }
function smoke(x, y, t, p, op = 0.7) { let s = ''; for (let i = 0; i < 9; i++) { const q = ((t * 0.5 + i / 9) % 1); s += Ci(x - q * 520 * p, y - Math.sin(q * 3 + i) * 40 - q * 60, 30 + q * 90, '#8a8a8a', { op: op * (1 - q) * p }); } return s; }
function note(x, y, s, c) { return G(E(0, 0, 14, 10, c, { tr: 'rotate(-20)' }) + L(12, -2, 12, -50, c, 4) + P('M12 -50 Q30 -44 28 -28', 'none', { stroke: c, sw: 4 }), `translate(${x} ${y}) scale(${s})`); }
function trafficLight(x, y, state) { return R(x - 10, y, 20, 300, '#444') + R(x - 40, y - 190, 80, 200, '#2a2a2a', { rx: 16 }) + Ci(x, y - 150, 24, state === 'red' ? '#ff4d4d' : '#552222') + Ci(x, y - 90, 24, '#553f22') + Ci(x, y - 30, 24, state === 'green' ? '#4dff88' : '#225533') + (state === 'red' ? Ci(x, y - 150, 44, '#ff4d4d', { op: 0.25 }) : ''); }

// motorbike (side view, facing right). x,y = ground center
function motorbike(x, y, t, moving) {
  const spin = moving ? t * 720 : 0;
  const wheel = (wx) => G(Ci(0, 0, 62, '#222') + Ci(0, 0, 36, '#bbb') + L(-34, 0, 34, 0, '#888', 5) + L(0, -34, 0, 34, '#888', 5), `translate(${wx} -62) rotate(${spin})`);
  let s = wheel(-150) + wheel(165);
  s += P('M-170 -120 L-60 -150 L60 -150 L150 -180 L190 -120 L120 -100 L-120 -95 Z', C.red);
  s += P('M-110 -170 L40 -170 C55 -170 60 -160 55 -150 L-120 -150 Z', '#222');
  s += P('M150 -180 L130 -270', 'none', { stroke: '#333', sw: 12 }) + L(110, -272, 160, -272, '#222', 12) + R(150, -215, 30, 20, '#ffe08a', { rx: 6 });
  s += P('M-200 -110 L-130 -100', 'none', { stroke: '#666', sw: 14 });
  return G(s, `translate(${x} ${y})`);
}
function car(x, y, color, o = {}) {
  let s = P('M-330 -60 L-330 -140 C-320 -170 -280 -180 -240 -180 L-170 -260 C-150 -280 -120 -285 -80 -285 L120 -285 C160 -285 180 -275 200 -250 L260 -180 C310 -175 340 -160 345 -120 L345 -60 Z', color);
  s += P('M-150 -180 L-90 -262 L20 -262 L20 -180 Z', o.glass || '#9cc9e8') + P('M40 -180 L40 -262 L120 -262 C140 -262 150 -258 165 -240 L210 -180 Z', o.glass || '#9cc9e8');
  if (o.inner) s += o.inner;
  s += G(Ci(0, 0, 58, '#1f1f1f') + Ci(0, 0, 30, '#bbb'), 'translate(-200 -55)') + G(Ci(0, 0, 58, '#1f1f1f') + Ci(0, 0, 30, '#bbb'), 'translate(220 -55)');
  s += R(300, -140, 40, 22, '#ffe08a', { rx: 8 });
  return G(s, `translate(${x} ${y})`);
}
function bus(x, y, o = {}) {
  let s = R(-480, -420, 960, 380, o.color || '#2a9d8f', { rx: 30 });
  for (let i = 0; i < 6; i++) s += R(-440 + i * 140, -380, 110, 120, '#bfe3f0', { rx: 10 });
  s += R(-480, -230, 960, 24, '#fff', { op: 0.6 }) + G(Ci(0, 0, 60, '#1f1f1f') + Ci(0, 0, 28, '#bbb'), 'translate(-320 -40)') + G(Ci(0, 0, 60, '#1f1f1f') + Ci(0, 0, 28, '#bbb'), 'translate(320 -40)');
  s += R(-500, -90, 30, 18, '#555', { rx: 6 });
  return G(s, `translate(${x} ${y})`);
}
function cityRow(y, t, speed, color, seed = 1, hmin = 200, hmax = 420, winOp = 0) {
  let s = ''; const off = (t * speed) % 2400;
  for (let i = 0; i < 26; i++) {
    const r = Math.abs(Math.sin(i * 12.9898 * seed) * 43758.5453) % 1;
    const w = 110 + r * 90, h = hmin + r * (hmax - hmin); const bx = i * 160 - off;
    for (const k of [0, 2400]) {
      const xx = bx + k; if (xx < -250 || xx > W + 50) continue;
      s += R(xx, y - h, w, h, color);
      if (winOp > 0) for (let wy = y - h + 25; wy < y - 30; wy += 46) for (let wx = xx + 18; wx < xx + w - 25; wx += 34) { const rr = Math.abs(Math.sin((wx * 3.1 + wy * 7.7) * seed)) % 1; if (rr > 0.45) s += R(wx, wy, 16, 22, '#ffd98a', { op: winOp * (0.5 + rr * 0.5) }); }
    }
  }
  return s;
}
function calculator(x, y, s, disp, o = {}) {
  let r = R(-210, -330, 420, 660, '#3a3f58', { rx: 40 }) + R(-180, -300, 360, 150, '#cfe8d0', { rx: 16 });
  r += T(160, -205, disp, { size: o.dsize || 64, w: 800, fill: o.dc || '#1b3a2a', anchor: 'end' });
  if (o.sub) r += T(-160, -265, o.sub, { size: 24, w: 600, fill: '#1b3a2a', anchor: 'start' });
  const keys = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', '.', '=', '+'];
  keys.forEach((k, i) => { const cx = -135 + (i % 4) * 90, cy = -70 + Math.floor(i / 4) * 95; r += R(cx - 38, cy - 38, 76, 76, i % 4 === 3 ? C.amber : '#5b6180', { rx: 16 }) + T(cx, cy + 14, k, { size: 36, w: 700, fill: '#fff' }); });
  return G(r, `translate(${x} ${y}) scale(${s})`);
}
function card(x, y, w, h, o = {}) { return R(x + 8, y + 12, w, h, 'rgba(0,0,0,0.12)', { rx: o.rx || 26 }) + R(x, y, w, h, o.fill || '#fff', { rx: o.rx || 26 }); }
function icon(name, x, y, s, c = C.ink) {
  const ic = {
    ruler: R(-70, -18, 140, 36, '#f4d35e', { rx: 6 }) + [...Array(9)].map((_, i) => L(-60 + i * 15, -18, -60 + i * 15, i % 2 ? -4 : 4, C.ink, 3)).join(''),
    piggy: E(0, 0, 60, 45, '#f4a6b7') + Ci(55, -5, 18, '#f4a6b7') + Ci(62, -6, 4, '#c96') + Ci(25, -15, 5, C.ink) + R(-40, 35, 16, 24, '#f4a6b7', { rx: 6 }) + R(20, 35, 16, 24, '#f4a6b7', { rx: 6 }) + R(-14, -48, 28, 8, C.ink, { rx: 4 }),
    book: P('M-60 -40 L0 -30 L60 -40 L60 45 L0 55 L-60 45 Z', '#5b8def') + L(0, -30, 0, 55, '#2c4aa0', 4),
    heart: heartP(0, 0, 45, C.coral),
    steps: E(-25, 20, 16, 26, C.ink, { tr: 'rotate(-12 -25 20)' }) + E(25, -25, 16, 26, C.ink, { tr: 'rotate(12 25 -25)' }),
    calendar: R(-55, -50, 110, 100, '#fff', { rx: 12, stroke: C.ink, sw: 5 }) + R(-55, -50, 110, 28, C.coral, { rx: 10 }) + T(0, 36, '30', { size: 44, w: 800 }),
    coin: Ci(0, 0, 40, '#f2c14e', { stroke: '#c9962b', sw: 6 }) + T(0, 14, 'Rp', { size: 30, w: 800, fill: '#8a6416' }),
    hourglass: P('M-40 -60 L40 -60 L5 0 L40 60 L-40 60 L-5 0 Z', '#bde0fe', { stroke: C.ink, sw: 6 }) + P('M-25 -45 L25 -45 L0 -10 Z', '#f2c14e') + P('M-28 55 L28 55 L0 25 Z', '#f2c14e'),
    hospital: R(-60, -50, 120, 100, '#fff', { stroke: C.ink, sw: 5 }) + R(-12, -35, 24, 60, C.red) + R(-30, -17, 60, 24, C.red),
    phone: R(-30, -55, 60, 110, C.ink, { rx: 10 }) + R(-24, -47, 48, 90, '#8ecae6', { rx: 5 }),
    chain: E(-30, 0, 30, 18, 'none', { stroke: C.gray, sw: 9 }) + E(30, 0, 30, 18, 'none', { stroke: C.gray, sw: 9, tr: 'rotate(30 30 0)' }),
    env: R(-55, -38, 110, 76, '#fff', { rx: 8, stroke: C.ink, sw: 5 }) + P('M-55 -38 L0 8 L55 -38', 'none', { stroke: C.ink, sw: 5 }) + heartP(0, 18, 14, C.coral),
    cap: P('M-70 -10 L0 -40 L70 -10 L0 20 Z', C.ink) + P('M-40 5 L-40 35 C-20 50 20 50 40 35 L40 5 L0 20 Z', '#3b3e57') + L(60, -6, 60, 40, C.amber, 5),
    friends: Ci(-28, -30, 20, C.skin) + R(-50, -8, 44, 60, C.teal, { rx: 18 }) + Ci(28, -30, 20, C.skin) + R(6, -8, 44, 60, C.coral, { rx: 18 }) + L(-8, 10, 8, 10, C.skin, 10),
    bandage: heartP(0, 0, 45, '#f28482') + R(-50, -12, 100, 28, '#f6d6ad', { rx: 12, tr: 'rotate(-30)' }),
    hand: P('M-10 50 L-10 -10 C-10 -40 -40 -40 -40 -10 L-40 20 M-10 -10 L-10 -50 C-10 -70 20 -70 20 -50 L20 50', 'none', { stroke: C.skin, sw: 22 }) + R(-30, 30, 70, 40, C.skin, { rx: 14 }),
    briefcase: R(-55, -30, 110, 80, '#8c6a4f', { rx: 12 }) + R(-20, -48, 40, 22, 'none', { stroke: '#8c6a4f', sw: 8, rx: 6 }) + L(-55, 5, 55, 5, '#6d523d', 5),
    dress: P('M-18 -60 L18 -60 L22 -20 L60 60 L-60 60 L-22 -20 Z', '#fff', { stroke: C.ink, sw: 5 }) + P('M-22 -20 L22 -20', 'none', { stroke: C.amber, sw: 6 }),
    drumstick: E(-8, -12, 40, 30, '#d08c45', { tr: 'rotate(-35)' }) + L(18, 18, 48, 48, '#f3ead8', 14) + Ci(52, 44, 9, '#f3ead8') + Ci(44, 54, 9, '#f3ead8'),
    laptop: R(-60, -45, 120, 75, C.ink, { rx: 6 }) + R(-52, -38, 104, 60, '#8ecae6') + R(-75, 30, 150, 12, '#555', { rx: 6 }),
    star: star(0, 0, 50, C.amber),
  }[name] || '';
  return G(ic, `translate(${x} ${y}) scale(${s})`);
}
