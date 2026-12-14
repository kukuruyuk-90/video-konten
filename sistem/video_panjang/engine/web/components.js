// =====================================================================
// Pustaka komponen ilustrasi 2D gaya "Jago Invest".
// Setiap komponen: (props, ctx) => { html, anchor }
//   anchor: 'bottom' (x,y = titik tengah bawah), 'center', 'top-left', 'top'
// Semua ukuran dalam piksel desain (frame 1920x1080 atau 1080x1920).
// Sub-elemen bisa diberi atribut animasi yang dibaca engine:
//   data-step="n"   -> muncul bertahap (pakai "steps"/"stepEvery" di elemen)
//   data-osc="amp freq cx cy phase" -> berayun (rotate) terus-menerus
//   data-blink      -> berkedip
//   class="draw"    -> garis tergambar mengikuti progres animasi masuk "draw"
//   data-count      -> angka berhitung naik
// =====================================================================
(function () {
  const INK = '#2B2A33';
  const SW = 4;
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // teks kaya: *kata* = warna aksen, ~~kata~~ = coret
  const rich = (s, accent) => esc(s)
    .replace(/~~(.+?)~~/g, '<s class="strike">$1</s>')
    .replace(/\*(.+?)\*/g, `<span style="color:${accent}">$1</span>`)
    .replace(/\n/g, '<br>');
  const svg = (w, h, inner, ox = 0, oy = 0) =>
    `<svg width="${w}" height="${h}" viewBox="${-ox} ${-oy} ${w} ${h}" overflow="visible" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round">${inner}</svg>`;
  const limb = (x1, y1, x2, y2, color, w = 26, extra = '') =>
    `<g ${extra}><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="${w + 8}" stroke-linecap="round"/>` +
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/></g>`;
  const C = (k, d) => (window.VIDEO && window.VIDEO.brand.colors[k]) || d;

  // ------------------------------------------------------------------ PERSON
  function person(p) {
    const skin = p.skin || '#EDCBAD';
    const shirt = p.shirt || '#38435E';
    const pants = p.pants || '#4A4E63';
    const hair = p.hair || '#2F3448';
    const mood = p.mood || 'happy';
    const pose = p.pose || 'stand';
    const sit = pose === 'sit';
    const up = sit ? 55 : 0; // tubuh turun saat duduk
    const walk = !!p.walk;
    let s = '';
    // kaki
    if (sit) {
      s += `<rect x="-36" y="-105" width="28" height="98" rx="10" fill="${pants}" stroke="${INK}" stroke-width="${SW}"/>`;
      s += `<rect x="8" y="-105" width="28" height="98" rx="10" fill="${pants}" stroke="${INK}" stroke-width="${SW}"/>`;
      s += `<ellipse cx="-24" cy="-108" rx="26" ry="20" fill="${pants}" stroke="${INK}" stroke-width="${SW}"/>`;
      s += `<ellipse cx="24" cy="-108" rx="26" ry="20" fill="${pants}" stroke="${INK}" stroke-width="${SW}"/>`;
    } else {
      const oscL = walk ? `data-osc="16 1.6 -20 -150 0"` : '';
      const oscR = walk ? `data-osc="16 1.6 20 -150 0.5"` : '';
      s += `<g ${oscL}><rect x="-34" y="-152" width="28" height="142" rx="9" fill="${pants}" stroke="${INK}" stroke-width="${SW}"/><ellipse cx="-24" cy="-9" rx="22" ry="10" fill="${INK}"/></g>`;
      s += `<g ${oscR}><rect x="6" y="-152" width="28" height="142" rx="9" fill="${pants}" stroke="${INK}" stroke-width="${SW}"/><ellipse cx="24" cy="-9" rx="22" ry="10" fill="${INK}"/></g>`;
    }
    if (sit) {
      s += `<ellipse cx="-24" cy="-9" rx="22" ry="10" fill="${INK}"/><ellipse cx="24" cy="-9" rx="22" ry="10" fill="${INK}"/>`;
    }
    let u = '';
    // leher + badan
    u += `<rect x="-11" y="-300" width="22" height="22" fill="${skin}" stroke="${INK}" stroke-width="${SW}"/>`;
    u += `<rect x="-58" y="-286" width="116" height="152" rx="32" fill="${shirt}" stroke="${INK}" stroke-width="${SW}"/>`;
    if (p.tshirt) u += `<path d="M-20,-285 Q0,-266 20,-285" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
    else if (p.hairStyle !== 'hijab') u += `<polygon points="-16,-285 16,-285 0,-262" fill="#F4F1EA" stroke="${INK}" stroke-width="3"/>`;
    if (p.lanyard) u += `<path d="M-22,-284 L-4,-222 M22,-284 L4,-222" fill="none" stroke="${p.lanyard}" stroke-width="6" stroke-linecap="round"/><rect x="-17" y="-226" width="34" height="42" rx="5" fill="#FFFFFF" stroke="${INK}" stroke-width="3"/><rect x="-10" y="-218" width="20" height="12" rx="3" fill="${p.lanyard}"/><line x1="-10" y1="-198" x2="10" y2="-198" stroke="${INK}" stroke-width="3"/>`;
    if (p.bag) u += `<path d="M-40,-284 L46,-168" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M-40,-284 L46,-168" fill="none" stroke="${p.bag}" stroke-width="6" stroke-linecap="round"/><rect x="26" y="-182" width="58" height="46" rx="9" fill="${p.bag}" stroke="${INK}" stroke-width="${SW}"/><path d="M26,-166 L84,-166" stroke="${INK}" stroke-width="3"/><circle cx="55" cy="-158" r="4" fill="#F2C14E" stroke="${INK}" stroke-width="2"/>`;
    // lengan
    const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="${skin}" stroke="${INK}" stroke-width="${SW}"/>`;
    const L = (x2, y2, extra = '') => limb(-64, -266, x2, y2, shirt, 26, extra) ;
    const R = (x2, y2, extra = '') => limb(64, -266, x2, y2, shirt, 26, extra);
    if (pose === 'hold_phone') {
      u += limb(-64, -266, -70, -205, shirt) + limb(-70, -205, -18, -222, shirt);
      u += limb(64, -266, 70, -205, shirt) + limb(70, -205, 18, -222, shirt);
      u += `<rect x="-22" y="-268" width="44" height="70" rx="7" fill="${INK}"/><rect x="-16" y="-262" width="32" height="56" rx="4" fill="#9CC3E6"/>`;
      u += hand(-16, -220) + hand(16, -220);
    } else if (pose === 'arms_up') {
      u += `<g data-osc="4 1.2 -64 -266 0">${L(-112, -390)}${hand(-112, -390)}</g>`;
      u += `<g data-osc="4 1.2 64 -266 0.5">${R(112, -390)}${hand(112, -390)}</g>`;
    } else if (pose === 'wave') {
      u += L(-72, -160) + hand(-72, -158);
      u += `<g data-osc="14 1.4 64 -266 0">${R(118, -372)}${hand(118, -374)}</g>`;
    } else if (pose === 'point') {
      u += L(-72, -160) + hand(-72, -158);
      u += R(170, -262) + hand(172, -262);
    } else if (pose === 'shrug') {
      u += limb(-64, -266, -112, -205, shirt) + limb(-112, -205, -126, -268, shirt) + hand(-126, -270);
      u += limb(64, -266, 112, -205, shirt) + limb(112, -205, 126, -268, shirt) + hand(126, -270);
    } else if (pose === 'think') {
      u += L(-72, -160) + hand(-72, -158);
      u += limb(64, -266, 74, -200, shirt) + limb(74, -200, 26, -312, shirt) + hand(24, -312);
    } else {
      const oL = walk ? `data-osc="12 1.6 -64 -266 0.5"` : '';
      const oR = walk ? `data-osc="12 1.6 64 -266 0"` : '';
      u += `<g ${oL}>${L(-74, -162)}${hand(-74, -158)}</g>`;
      u += `<g ${oR}>${R(74, -162)}${hand(74, -158)}</g>`;
    }
    // kepala
    let head = '';
    if (p.hairStyle === 'hijab') {
      const hj = p.hijab || '#8E5BB5';
      head += `<path d="M-62,-336 C-62,-412 62,-412 62,-336 L74,-268 C40,-250 -40,-250 -74,-268 Z" fill="${hj}" stroke="${INK}" stroke-width="${SW}"/>`;
      head += `<ellipse cx="0" cy="-334" rx="40" ry="44" fill="${skin}" stroke="${INK}" stroke-width="${SW}"/>`;
    } else {
      if (p.hairStyle === 'long') head += `<path d="M-54,-345 C-60,-300 -62,-270 -48,-258 L48,-258 C62,-270 60,-300 54,-345 Z" fill="${hair}" stroke="${INK}" stroke-width="${SW}"/>`;
      if (p.hairStyle === 'ponytail') head += `<path d="M34,-372 C78,-372 92,-330 84,-286 C80,-262 66,-250 58,-246 C66,-276 64,-306 40,-338 Z" fill="${hair}" stroke="${INK}" stroke-width="${SW}"/><ellipse cx="44" cy="-366" rx="9" ry="12" fill="${p.tie || '#E8894B'}" stroke="${INK}" stroke-width="3" transform="rotate(-30 44 -366)"/>`;
      head += `<circle cx="-49" cy="-334" r="11" fill="${skin}" stroke="${INK}" stroke-width="${SW}"/><circle cx="49" cy="-334" r="11" fill="${skin}" stroke="${INK}" stroke-width="${SW}"/>`;
      head += `<circle cx="0" cy="-340" r="48" fill="${skin}" stroke="${INK}" stroke-width="${SW}"/>`;
      if (p.hairStyle === 'bald') {
        // tanpa rambut
      } else if (p.hairStyle === 'long' || p.hairStyle === 'bun' || p.hairStyle === 'ponytail') {
        head += `<path d="M-50,-336 C-54,-402 54,-402 50,-336 C34,-372 -20,-378 -50,-336 Z" fill="${hair}" stroke="${INK}" stroke-width="${SW}"/>`;
        if (p.hairStyle === 'bun') head += `<circle cx="0" cy="-396" r="20" fill="${hair}" stroke="${INK}" stroke-width="${SW}"/>`;
      } else if (p.hairStyle === 'curly') {
        head += `<path d="M-50,-336 C-54,-400 54,-400 50,-336 C38,-360 -38,-360 -50,-336 Z" fill="${hair}" stroke="${INK}" stroke-width="${SW}"/>`;
        for (const [cx, cy, r] of [[-47, -344, 9], [-42, -362, 10], [-29, -377, 11], [-11, -386, 11], [8, -387, 11], [26, -380, 11], [40, -366, 10], [47, -348, 9]])
          head += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${hair}" stroke="${INK}" stroke-width="${SW * 0.8}"/>`;
        head += `<path d="M-26,-364 q5,-7 10,0 M-4,-368 q5,-7 10,0 M16,-364 q5,-7 10,0" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" opacity=".55"/>`;
      } else if (p.hairStyle === 'side') {
        head += `<path d="M-50,-336 C-56,-404 56,-406 50,-336 C46,-354 30,-370 -4,-366 C-24,-363 -40,-352 -50,-336 Z" fill="${hair}" stroke="${INK}" stroke-width="${SW}"/>`;
        head += `<path d="M14,-392 C18,-380 22,-372 30,-364" fill="none" stroke="#5A607A" stroke-width="3" stroke-linecap="round"/>`;
      } else {
        head += `<path d="M-50,-336 C-54,-400 54,-400 50,-336 C38,-360 -38,-360 -50,-336 Z" fill="${hair}" stroke="${INK}" stroke-width="${SW}"/>`;
      }
      if (p.cap) head += `<path d="M-52,-358 C-52,-416 52,-416 52,-358 Z" fill="${p.cap}" stroke="${INK}" stroke-width="${SW}"/><path d="M14,-362 L80,-362 C80,-353 46,-350 14,-353 Z" fill="${p.cap}" stroke="${INK}" stroke-width="${SW}"/><circle cx="0" cy="-410" r="6" fill="${p.cap}" stroke="${INK}" stroke-width="3"/>`;
    }
    // wajah
    const ey = -336;
    head += `<g data-blink><circle cx="-17" cy="${ey}" r="5.5" fill="${INK}"/><circle cx="17" cy="${ey}" r="5.5" fill="${INK}"/></g>`;
    if (p.blush !== false && mood !== 'sad') head += `<ellipse cx="-31" cy="-317" rx="10" ry="7" fill="#EBA89C" opacity=".8"/><ellipse cx="31" cy="-317" rx="10" ry="7" fill="#EBA89C" opacity=".8"/>`;
    if (p.mustache) head += `<path d="M-15,-322 C-8,-328 -2,-326 0,-322 C2,-326 8,-328 15,-322 C8,-318 2,-320 0,-322 C-2,-320 -8,-318 -15,-322 Z" fill="${hair}" stroke="${INK}" stroke-width="2"/>`;
    if (p.fringe) head += `<path d="M-38,-362 C-26,-380 26,-380 38,-362 C24,-370 8,-372 0,-364 C-8,-372 -24,-370 -38,-362 Z" fill="${p.fringe}" stroke="${INK}" stroke-width="3"/>`;
    if (p.wrinkles) head += `<g fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" opacity=".55"><path d="M-36,-340 l-7,-4 M-36,-332 l-7,3 M36,-340 l7,-4 M36,-332 l7,3"/><path d="M-14,-356 q14,-5 28,0"/><path d="M-26,-312 q4,6 8,8 M26,-312 q-4,6 -8,8"/></g>`;
    if (p.glasses) head += `<g fill="none" stroke="${INK}" stroke-width="3.5"><circle cx="-17" cy="${ey}" r="14"/><circle cx="17" cy="${ey}" r="14"/><line x1="-3" y1="${ey}" x2="3" y2="${ey}"/></g>`;
    const mouth = {
      happy: `<path d="M-13,-318 Q0,-305 13,-318" fill="none" stroke="${INK}" stroke-width="4"/>`,
      grin: `<path d="M-17,-320 Q0,-296 17,-320 Z" fill="#8A3F3F" stroke="${INK}" stroke-width="3.5"/>`,
      neutral: `<line x1="-10" y1="-314" x2="10" y2="-314" stroke="${INK}" stroke-width="4"/>`,
      sad: `<path d="M-12,-308 Q0,-318 12,-308" fill="none" stroke="${INK}" stroke-width="4"/>` +
        `<path d="M-28,-352 L-9,-358 M28,-352 L9,-358" stroke="${INK}" stroke-width="4"/>`,
      worried: `<path d="M-11,-311 Q-5,-315 0,-311 Q5,-307 11,-311" fill="none" stroke="${INK}" stroke-width="4"/>` +
        `<path d="M-28,-352 L-9,-358 M28,-352 L9,-358" stroke="${INK}" stroke-width="4"/>`,
      shock: `<ellipse cx="0" cy="-311" rx="8" ry="10" fill="${INK}"/>` +
        `<path d="M-28,-360 L-9,-362 M28,-360 L9,-362" stroke="${INK}" stroke-width="4"/>`,
    };
    head += mouth[mood] || mouth.happy;
    const body = `<g transform="translate(0,${up})">${u}${head}</g>`;
    const inner = `<g>${s}${body}</g>`;
    return { html: svg(300, 440, inner, 150, 430), anchor: 'bottom', box: [300, 440, 150, 430] };
  }

  // ---------------------------------------------------------------- CALENDAR
  function calendar(p) {
    const w = p.w || 240, h = p.h || 250, hc = p.color || '#D9826F';
    const hh = Math.round(h * 0.27);
    return {
      anchor: 'center',
      html: `<div class="cmp" style="width:${w}px;height:${h}px;background:#F6F2EA;border:${SW}px solid ${INK};border-radius:22px;overflow:hidden;box-shadow:0 8px 0 rgba(0,0,0,.08)">
        <div style="height:${hh}px;background:${hc};border-bottom:${SW}px solid ${INK};display:flex;align-items:center;justify-content:center;color:#fff;font:800 ${Math.round(hh * 0.42)}px Inter;letter-spacing:.08em">${esc(p.header ?? 'HARI INI')}</div>
        <div style="height:${h - hh - 8}px;display:flex;align-items:center;justify-content:center;font:900 ${Math.round(h * 0.5)}px 'Inter Display';color:${INK};letter-spacing:-.02em" ${p.count ? `data-count data-from="${p.count[0]}" data-to="${p.count[1]}"` : ''}>${esc(p.value ?? '1')}</div></div>`,
    };
  }

  // ------------------------------------------------------------------- PHONE
  function phone(p) {
    const w = p.w || 330, h = p.h || 620;
    const msgs = (p.messages || []).map((m, i) => `
      <div data-step="${i}" style="margin:0 0 14px 0;max-width:86%;${m.me ? 'margin-left:auto;background:#DCF3D9;' : 'background:#fff;'}border:3px solid ${INK};border-radius:16px;padding:10px 12px;font:600 17px/1.3 Inter;color:${INK}">
        ${m.name ? `<div style="font:700 14px Inter;color:${m.color || '#3E8E6E'};margin-bottom:4px">${esc(m.name)}</div>` : ''}
        ${m.image ? `<div style="background:#F3EEE4;border:2px solid ${INK};border-radius:10px;height:110px;display:flex;align-items:flex-end;justify-content:center;margin-bottom:8px;overflow:hidden">${render(m.image, { scale: 0.42 }).html}</div>` : ''}
        ${rich(m.text, C('blue', '#2563EA'))}</div>`).join('');
    return {
      anchor: 'center',
      html: `<div class="cmp" style="width:${w}px;height:${h}px;background:${INK};border-radius:44px;padding:14px;box-sizing:border-box">
        <div style="width:100%;height:100%;background:#EDEAE2;border-radius:32px;overflow:hidden;display:flex;flex-direction:column">
          <div style="background:${p.color || '#4E9A7F'};padding:16px 16px 12px;display:flex;align-items:center;gap:10px;color:#fff">
            <div style="width:34px;height:34px;border-radius:50%;background:#fff;border:2px solid ${INK}"></div>
            <div><div style="font:800 18px Inter">${esc(p.title || 'Grup Alumni')}</div><div style="font:500 13px Inter;opacity:.85">${esc(p.subtitle || '126 anggota')}</div></div></div>
          <div style="flex:1;padding:16px 14px;overflow:hidden">${msgs}</div>
          <div style="margin:0 12px 14px;display:flex;gap:8px;align-items:center">
            <div style="flex:1;height:36px;border:3px solid ${INK};border-radius:18px;background:#fff;font:500 14px/30px Inter;color:#888;padding-left:12px" data-type-target>${esc(p.input || 'Ketik pesan')}</div>
            <div style="width:36px;height:36px;border-radius:50%;background:${p.color || '#4E9A7F'};border:3px solid ${INK}"></div></div>
        </div></div>`,
    };
  }

  // ------------------------------------------------------- BUBBLES & LABELS
  function bubble(p) {
    const w = p.w || 340, h = p.h || Math.round(w * 0.55);
    const kind = p.kind || 'thought';
    let shape;
    if (kind === 'thought') {
      const E = [[.3, .55, .26, .36], [.52, .36, .3, .34], [.74, .55, .25, .34], [.5, .7, .32, .28], [.5, .55, .38, .3]];
      const el = (f, extra) => E.map(([cx, cy, rx, ry]) => `<ellipse cx="${w * cx}" cy="${h * cy}" rx="${w * rx}" ry="${h * ry}" ${extra}/>`).join('');
      shape = svg(w, h + 70, `
        <g fill="${INK}" stroke="${INK}" stroke-width="${SW * 2}">${el()}</g>
        <g fill="#fff">${el()}</g>
        <g fill="#fff" stroke="${INK}" stroke-width="${SW}"><circle cx="${w * .34}" cy="${h + 18}" r="16"/><circle cx="${w * .26}" cy="${h + 52}" r="9"/></g>`);
    } else {
      shape = svg(w, h + 40, `<path d="M24,0 H${w - 24} Q${w},0 ${w},24 V${h - 24} Q${w},${h} ${w - 24},${h} H${w * .36} L${w * .22},${h + 36} L${w * .24},${h} H24 Q0,${h} 0,${h - 24} V24 Q0,0 24,0 Z" fill="#fff" stroke="${INK}" stroke-width="${SW}"/>`);
    }
    return {
      anchor: 'center',
      html: `<div class="cmp" style="position:relative;width:${w}px;height:${h}px">${shape}
        <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 ${kind === 'thought' ? w * .16 : w * .07}px;font:700 ${p.size || 30}px/1.2 Inter;color:${INK}" ${p.typing ? 'data-type' : ''}>${rich(p.text, C('blue'))}</div></div>`,
    };
  }

  function pill(p) {
    const bg = p.color || '#fff', fg = p.textColor || (bg === '#fff' || bg === '#FFFFFF' ? INK : '#fff');
    return {
      anchor: 'center',
      html: `<div class="cmp" style="display:inline-block;white-space:nowrap;background:${bg};color:${fg};border:${p.border === false ? 0 : 3}px solid ${INK};border-radius:999px;padding:${(p.size || 24) * .35}px ${(p.size || 24) * .9}px;font:800 ${p.size || 24}px Inter;box-shadow:0 5px 0 rgba(0,0,0,.10)">${rich(p.text, C('blue'))}</div>`,
    };
  }

  function card(p) {
    const w = p.w || 340;
    const icon = p.icon ? `<div style="display:flex;justify-content:center;align-items:flex-end;height:${p.iconH || 130}px;margin-bottom:10px">${render(p.icon.type, p.icon).html}</div>` : '';
    return {
      anchor: 'center',
      html: `<div class="cmp" style="width:${w}px;box-sizing:border-box;background:${p.bg || '#FBF8F2'};border:${SW}px solid ${INK};border-radius:22px;padding:22px 24px;text-align:center;box-shadow:0 8px 0 rgba(0,0,0,.10)">
        ${p.title ? `<div style="font:600 ${p.titleSize || 22}px Inter;color:#5E5A55;margin-bottom:6px">${rich(p.title, C('blue'))}</div>` : ''}
        ${icon}
        ${p.value ? `<div style="font:800 ${p.valueSize || 40}px 'Inter Display';color:${p.color || C('blue', '#2563EA')};letter-spacing:-.01em" ${p.count ? `data-count data-from="${p.count[0]}" data-to="${p.count[1]}" data-prefix="${p.count[2] || ''}" data-suffix="${p.count[3] || ''}"` : ''}>${rich(p.value, C('blue'))}</div>` : ''}
        ${p.caption ? `<div style="font:700 ${p.captionSize || 20}px Inter;color:${INK};margin-top:8px">${rich(p.caption, C('blue'))}</div>` : ''}
      </div>`,
    };
  }

  // -------------------------------------------------------------------- TEXT
  function text(p) {
    const size = p.size || 56;
    const fam = p.display ? "'Inter Display'" : 'Inter';
    const glow = p.glow ? `text-shadow:0 0 28px ${p.glow}, 0 0 6px ${p.glow};` : '';
    const countAttr = p.count ? `data-count data-from="${p.count[0]}" data-to="${p.count[1]}" data-prefix="${esc(p.count[2] || '')}" data-suffix="${esc(p.count[3] || '')}" data-dec="${p.count[4] || 0}"` : '';
    return {
      anchor: p.anchor || 'center',
      html: `<div class="cmp txt" style="width:${p.w ? p.w + 'px' : 'max-content'};max-width:${p.maxW || 1600}px;text-align:${p.align || 'center'};font-family:${fam};font-weight:${p.weight || 800};font-size:${size}px;line-height:${p.lh || 1.18};letter-spacing:${p.tracking ?? (size > 70 ? '-0.02em' : '-0.005em')};color:${p.color || '#2E2B28'};${glow}" ${p.typing ? 'data-type' : ''} ${countAttr}>${rich(p.text, p.accent || C('gold', '#E0A43C'))}</div>`,
    };
  }

  // Judul hook: baris hitam + kotak biru (seperti thumbnail).
  function title_box(p) {
    const w = p.w || 1000;
    const hs = p.headingSize || 80, bs = p.boxSize || 100;
    return {
      anchor: p.anchor || 'top-left',
      html: `<div class="cmp" style="width:${w}px">
        ${p.heading ? `<div data-step="0" style="font:900 ${hs}px/1.1 'Inter Display';letter-spacing:-.035em;color:#151412;margin:0 0 ${hs * .32}px ${p.inset ?? bs * .4}px">${rich(p.heading, C('blue'))}</div>` : ''}
        <div data-step="1" style="display:${p.fit ? 'inline-block' : 'block'};background:${p.color || C('blue', '#2563EA')};color:#fff;border-radius:${bs * .3}px;padding:${bs * .3}px ${bs * .4}px ${bs * .34}px;font:900 ${bs}px/1.12 'Inter Display';letter-spacing:-.035em">${rich(p.box, '#FDD241')}</div>
      </div>`,
    };
  }

  // ---------------------------------------------------------------- PROPS
  function bed(p) {
    const w = p.w || 560;
    return {
      anchor: 'bottom', html: svg(w, 200, `
      <g stroke="${INK}" stroke-width="${SW}">
        <rect x="0" y="0" width="26" height="190" rx="8" fill="#8B6A55"/>
        <rect x="14" y="120" width="${w - 20}" height="52" rx="8" fill="#8B6A55"/>
        <rect x="24" y="80" width="${w - 30}" height="58" rx="18" fill="#F3F0EA"/>
        <rect x="50" y="48" width="${w * .26}" height="46" rx="20" fill="#fff"/>
        <rect x="${w - 30}" y="150" width="20" height="44" rx="5" fill="#8B6A55"/>
        <rect x="18" y="150" width="20" height="44" rx="5" fill="#8B6A55"/></g>`, 0, 0),
    };
  }

  function windowC(p) {
    const w = p.w || 380, h = p.h || 300;
    const sky = p.sky || 'day';
    const g = {
      day: ['#BFE0F5', '#E6F3FB'], sunset: ['#7C8DB5', '#F6B98A'], night: ['#1E2340', '#3A3F6B'], dusk: ['#5A5F8F', '#E9A07A'],
    }[sky] || ['#BFE0F5', '#E6F3FB'];
    const id = 'g' + Math.random().toString(36).slice(2, 8);
    let city = '';
    if (p.city !== false) {
      const cc = sky === 'night' ? '#4B4F8A' : '#9DB6D6';
      const bs = [[.06, .45], [.2, .3], [.33, .55], [.5, .38], [.63, .6], [.8, .42]];
      city = bs.map(([x, hh]) => `<rect x="${x * w}" y="${h * (1 - hh)}" width="${w * .12}" height="${h * hh}" fill="${cc}" stroke="${INK}" stroke-width="2.5"/>`).join('');
      if (sky === 'night') city += bs.map(([x, hh]) => `<rect x="${x * w + 10}" y="${h * (1 - hh) + 14}" width="8" height="10" fill="#F5D97A"/>`).join('');
    }
    const orb = sky === 'night' ? `<circle cx="${w * .78}" cy="${h * .25}" r="22" fill="#F6EFC8" stroke="${INK}" stroke-width="3"/>` :
      sky === 'sunset' || sky === 'dusk' ? `<circle cx="${w * .55}" cy="${h * .72}" r="40" fill="#F7C873" stroke="${INK}" stroke-width="3"/>` : '';
    const curt = p.curtains ? `<path d="M-30,-10 L10,-10 L-6,${h + 14} L-40,${h + 14} Z" fill="#9AA9BF" stroke="${INK}" stroke-width="${SW}"/><path d="M${w + 30},-10 L${w - 10},-10 L${w + 6},${h + 14} L${w + 40},${h + 14} Z" fill="#9AA9BF" stroke="${INK}" stroke-width="${SW}"/>` : '';
    return {
      anchor: 'center', html: svg(w + 90, h + 40, `
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g[0]}"/><stop offset="1" stop-color="${g[1]}"/></linearGradient>
      <clipPath id="c${id}"><rect x="0" y="0" width="${w}" height="${h}"/></clipPath></defs>
      <rect x="-12" y="-12" width="${w + 24}" height="${h + 24}" fill="#F6F2EA" stroke="${INK}" stroke-width="${SW}"/>
      <g clip-path="url(#c${id})"><rect x="0" y="0" width="${w}" height="${h}" fill="url(#${id})"/>${orb}${city}</g>
      <rect x="0" y="0" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="${SW}"/>
      <line x1="${w / 2}" y1="0" x2="${w / 2}" y2="${h}" stroke="#F6F2EA" stroke-width="12"/><line x1="${w / 2}" y1="0" x2="${w / 2}" y2="${h}" stroke="${INK}" stroke-width="2"/>
      ${p.cross ? `<line x1="0" y1="${h * .45}" x2="${w}" y2="${h * .45}" stroke="#F6F2EA" stroke-width="10"/>` : ''}${curt}`, 45, 20),
    };
  }

  function desk(p) {
    const w = p.w || 320;
    return { anchor: 'bottom', html: svg(w, 170, `<g stroke="${INK}" stroke-width="${SW}" fill="#B98A62"><rect x="0" y="0" width="${w}" height="22" rx="6"/><rect x="16" y="22" width="16" height="146"/><rect x="${w - 32}" y="22" width="16" height="146"/></g>`) };
  }
  function laptop(p) {
    const on = p.screen || '#8EC1EE';
    return { anchor: 'bottom', html: svg(200, 150, `<g stroke="${INK}" stroke-width="${SW}"><rect x="30" y="0" width="140" height="100" rx="8" fill="#3B3F4C"/><rect x="40" y="10" width="120" height="80" rx="4" fill="${on}"/><path d="M10,128 L30,100 L170,100 L190,128 Z" fill="#C7CCD6"/><rect x="4" y="126" width="192" height="14" rx="5" fill="#9DA3AF"/></g>`, 0, 0) };
  }
  function monitor(p) {
    return { anchor: 'bottom', html: svg(220, 200, `<g stroke="${INK}" stroke-width="${SW}"><rect x="0" y="0" width="220" height="140" rx="10" fill="#3B3F4C"/><rect x="12" y="12" width="196" height="116" rx="4" fill="${p.screen || '#8EC1EE'}"/><rect x="96" y="140" width="28" height="40" fill="#9DA3AF"/><rect x="60" y="178" width="100" height="16" rx="6" fill="#9DA3AF"/></g>`) };
  }
  function plant(p) {
    return { anchor: 'bottom', html: svg(150, 220, `<g stroke="${INK}" stroke-width="${SW}">
      <path d="M75,140 C40,110 20,60 30,10 C60,40 78,90 75,140Z" fill="#6FAA63"/>
      <path d="M75,140 C110,110 130,60 122,16 C92,44 72,90 75,140Z" fill="#7DBA6E"/>
      <path d="M75,140 C70,90 74,40 75,0 C82,40 84,90 75,140Z" fill="#5E9A55"/>
      <path d="M38,138 H112 L102,214 H48 Z" fill="${p.pot || '#D9773F'}"/></g>`, 0, 0) };
  }
  function clock(p) {
    return { anchor: 'center', html: svg(100, 100, `<circle cx="50" cy="50" r="42" fill="#fff" stroke="${INK}" stroke-width="${SW}"/><g stroke="${INK}" stroke-width="5"><line x1="50" y1="50" x2="50" y2="24" data-osc="360 0.08 50 50 0" data-spin/><line x1="50" y1="50" x2="68" y2="58"/></g>`) };
  }
  function shelf(p) {
    const cols = ['#5E7FB8', '#D2554A', '#E9B949', '#6FAA63', '#8E6BB5'];
    let b = ''; let x = 20;
    for (let i = 0; i < (p.items || 5); i++) { const h = 40 + (i * 13) % 30; b += `<rect x="${x}" y="${80 - h}" width="28" height="${h}" fill="${cols[i % cols.length]}" stroke="${INK}" stroke-width="3"/>`; x += 34; }
    return { anchor: 'center', html: svg(x + 30, 100, `${b}<rect x="0" y="80" width="${x + 20}" height="14" rx="4" fill="#B98A62" stroke="${INK}" stroke-width="${SW}"/>`) };
  }
  function house(p) {
    const w = p.w || 300, body = p.color || '#E8955B', roof = p.roof || '#C9553F';
    return { anchor: 'bottom', html: svg(w, w * .9, `<g stroke="${INK}" stroke-width="${SW}">
      <rect x="${w * .12}" y="${w * .38}" width="${w * .76}" height="${w * .5}" fill="${body}"/>
      <path d="M${w * .02},${w * .42} L${w * .5},${w * .04} L${w * .98},${w * .42} Z" fill="${roof}"/>
      <rect x="${w * .42}" y="${w * .6}" width="${w * .17}" height="${w * .28}" fill="#7A4E33"/>
      <rect x="${w * .2}" y="${w * .52}" width="${w * .15}" height="${w * .13}" fill="#BFE0F5"/>
      <rect x="${w * .65}" y="${w * .52}" width="${w * .15}" height="${w * .13}" fill="#BFE0F5"/></g>`) };
  }
  function building(p) {
    const w = p.w || 420, h = p.h || 380, floors = p.floors || 4, cols = p.cols || 6;
    let win = '';
    for (let r = 0; r < floors; r++) for (let c = 0; c < cols; c++) {
      win += `<rect x="${20 + c * (w - 40) / cols + 6}" y="${70 + r * (h - 160) / floors}" width="${(w - 40) / cols - 12}" height="${(h - 160) / floors - 18}" fill="#7FA8E0" stroke="${INK}" stroke-width="2.5"/>`;
    }
    return { anchor: 'bottom', html: svg(w, h, `<rect x="0" y="0" width="${w}" height="${h}" fill="#E6E9EF" stroke="${INK}" stroke-width="${SW}"/>
      ${p.label ? `<rect x="${w * .3}" y="12" width="${w * .4}" height="38" fill="#D8DCE5" stroke="${INK}" stroke-width="3"/><text x="${w / 2}" y="39" text-anchor="middle" font-family="Inter" font-weight="800" font-size="22" fill="${INK}">${esc(p.label)}</text>` : ''}
      ${win}<rect x="${w * .4}" y="${h - 80}" width="${w * .2}" height="80" fill="#5D6E8A" stroke="${INK}" stroke-width="${SW}"/>`) };
  }
  function tree(p) {
    const s = p.color || '#6FAA63';
    return { anchor: 'bottom', html: svg(120, 190, `<g stroke="${INK}" stroke-width="${SW}"><rect x="52" y="100" width="16" height="88" fill="#8B6A55"/><circle cx="60" cy="62" r="54" fill="${s}"/></g>`) };
  }
  function sun(p) {
    return { anchor: 'center', html: `<div class="cmp" style="position:relative;width:${(p.r || 60) * 4}px;height:${(p.r || 60) * 4}px;display:flex;align-items:center;justify-content:center"><div style="position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle, rgba(253,206,99,.55) 0%, rgba(253,206,99,0) 65%)"></div>${svg((p.r || 60) * 2 + 8, (p.r || 60) * 2 + 8, `<circle cx="${(p.r || 60) + 4}" cy="${(p.r || 60) + 4}" r="${p.r || 60}" fill="${p.color || '#F6A23C'}" stroke="${INK}" stroke-width="${SW}"/>`)}</div>` };
  }
  function cloud(p) {
    return { anchor: 'center', html: svg(160, 80, `<path d="M30,70 C5,70 5,40 28,38 C30,15 62,8 76,28 C88,8 124,12 124,38 C150,38 152,70 128,70 Z" fill="#fff" stroke="${INK}" stroke-width="${SW}"/>`) };
  }
  function coin(p) {
    const r = p.r || 34;
    return { anchor: 'center', html: svg(r * 2 + 10, r * 2 + 10, `<circle cx="${r + 5}" cy="${r + 8}" r="${r}" fill="#C9962E" stroke="${INK}" stroke-width="3"/><circle cx="${r + 5}" cy="${r + 4}" r="${r}" fill="#F2C14E" stroke="${INK}" stroke-width="3"/><circle cx="${r + 5}" cy="${r + 4}" r="${r * .72}" fill="none" stroke="#D9A63A" stroke-width="3"/><text x="${r + 5}" y="${r + 4 + r * .3}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="${r * .8}" fill="#B9862A">${esc(p.label ?? 'Rp')}</text>`) };
  }
  function coins(p) {
    let s = ''; const n = p.stacks || 3;
    for (let k = 0; k < n; k++) {
      const x = 50 + k * 90, hgt = (p.heights || [5, 8, 4])[k % 3];
      for (let i = 0; i < hgt; i++) {
        const y = 230 - i * 16 - (k % 2) * 10;
        s += `<g data-step="${k * 20 + i}"><ellipse cx="${x}" cy="${y + 8}" rx="40" ry="14" fill="#C9962E" stroke="${INK}" stroke-width="3"/><ellipse cx="${x}" cy="${y}" rx="40" ry="14" fill="#F2C14E" stroke="${INK}" stroke-width="3"/></g>`;
      }
    }
    return { anchor: 'bottom', html: svg(n * 90 + 20, 260, s) };
  }
  function banknote(p) {
    const w = p.w || 200;
    return { anchor: 'center', html: svg(w, w * .5, `<rect x="0" y="0" width="${w}" height="${w * .5}" rx="10" fill="${p.color || '#7CC08A'}" stroke="${INK}" stroke-width="${SW}"/><rect x="12" y="12" width="${w - 24}" height="${w * .5 - 24}" rx="6" fill="none" stroke="#3F7D4E" stroke-width="3"/><circle cx="${w / 2}" cy="${w * .25}" r="${w * .12}" fill="#A8D9B2" stroke="#3F7D4E" stroke-width="3"/><text x="${w / 2}" y="${w * .25 + w * .045}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="${w * .11}" fill="#3F7D4E">Rp</text>`) };
  }
  function book(p) {
    const c = p.color || '#D8BE7E';
    return { anchor: 'center', html: `<div class="cmp" style="text-align:center">${svg(230, 250, `<g stroke="${INK}" stroke-width="${SW}"><path d="M10,20 L110,36 L110,240 L10,224 Z" fill="${c}"/><path d="M220,20 L120,36 L120,240 L220,224 Z" fill="${c}"/><path d="M110,36 Q115,30 120,36 L120,240 Q115,246 110,240 Z" fill="${c}"/></g>
      <text x="62" y="110" text-anchor="middle" font-family="Inter" font-weight="800" font-size="24" fill="${INK}">${esc(p.label || 'Bab')}</text>
      <text x="62" y="170" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="64" fill="${INK}">${esc(p.number || '3')}</text>`)}
      ${p.caption ? `<div style="font:700 24px Inter;color:${INK};margin-top:10px">${esc(p.caption)}</div>` : ''}</div>` };
  }
  function icon(p) {
    const s = p.size || 120, c = p.color;
    const shapes = {
      x: `<g stroke="${INK}" stroke-width="22"><line x1="15" y1="15" x2="105" y2="105"/><line x1="105" y1="15" x2="15" y2="105"/></g><g stroke="${c || '#D2554A'}" stroke-width="13"><line x1="15" y1="15" x2="105" y2="105"/><line x1="105" y1="15" x2="15" y2="105"/></g>`,
      check: `<path d="M14,64 L46,96 L106,24" fill="none" stroke="${INK}" stroke-width="22"/><path d="M14,64 L46,96 L106,24" fill="none" stroke="${c || '#4FA36A'}" stroke-width="12"/>`,
      heart: `<path d="M60,104 C20,76 6,52 14,32 C24,8 52,10 60,32 C68,10 96,8 106,32 C114,52 100,76 60,104Z" fill="${c || '#E8778A'}" stroke="${INK}" stroke-width="${SW}"/>`,
      sparkle: `<path d="M60,4 C66,44 76,54 116,60 C76,66 66,76 60,116 C54,76 44,66 4,60 C44,54 54,44 60,4Z" fill="${c || '#F6D46B'}" stroke="${INK}" stroke-width="${SW}"/>`,
      arrow_up: `<path d="M60,8 L108,60 L78,60 L78,112 L42,112 L42,60 L12,60 Z" fill="${c || '#4FA36A'}" stroke="${INK}" stroke-width="${SW}"/>`,
      arrow_down: `<path d="M60,112 L108,60 L78,60 L78,8 L42,8 L42,60 L12,60 Z" fill="${c || '#D2554A'}" stroke="${INK}" stroke-width="${SW}"/>`,
      arrow_right: `<path d="M112,60 L60,12 L60,42 L8,42 L8,78 L60,78 L60,108 Z" fill="${c || C('blue', '#2563EA')}" stroke="${INK}" stroke-width="${SW}"/>`,
      question: `<circle cx="60" cy="60" r="54" fill="${c || '#F6D46B'}" stroke="${INK}" stroke-width="${SW}"/><text x="60" y="84" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="72" fill="${INK}">?</text>`,
      warning: `<path d="M60,8 L114,108 L6,108 Z" fill="${c || '#F6C44B'}" stroke="${INK}" stroke-width="${SW}"/><text x="60" y="96" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="64" fill="${INK}">!</text>`,
      lock: `<path d="M34,54 V38 C34,8 86,8 86,38 V54" fill="none" stroke="${INK}" stroke-width="12"/><rect x="20" y="52" width="80" height="62" rx="10" fill="${c || '#F2C14E'}" stroke="${INK}" stroke-width="${SW}"/>`,
      shield: `<path d="M60,6 L106,22 V58 C106,88 84,106 60,114 C36,106 14,88 14,58 V22 Z" fill="${c || '#6FA0D8'}" stroke="${INK}" stroke-width="${SW}"/><path d="M38,60 L54,76 L84,42" fill="none" stroke="#fff" stroke-width="9"/>`,
      chart_up: `<rect x="6" y="6" width="108" height="108" rx="14" fill="#fff" stroke="${INK}" stroke-width="${SW}"/><polyline points="20,92 46,66 64,78 100,30" fill="none" stroke="${c || '#4FA36A'}" stroke-width="9"/>`,
      card: `<rect x="6" y="24" width="108" height="72" rx="10" fill="${c || '#3F4F7A'}" stroke="${INK}" stroke-width="${SW}"/><rect x="18" y="44" width="22" height="16" rx="3" fill="#F2C14E" stroke="${INK}" stroke-width="2"/>`,
      cart: `<path d="M8,20 H28 L40,82 H98 L110,36 H34" fill="none" stroke="${INK}" stroke-width="8"/><circle cx="48" cy="100" r="10" fill="${INK}"/><circle cx="92" cy="100" r="10" fill="${INK}"/>`,
      car: `<path d="M10,80 L20,50 C24,40 30,36 40,36 H80 C90,36 96,40 100,50 L110,80 Z" fill="${c || '#D2554A'}" stroke="${INK}" stroke-width="${SW}"/><circle cx="34" cy="86" r="14" fill="${INK}"/><circle cx="86" cy="86" r="14" fill="${INK}"/>`,
      bulb: `<path d="M60,8 C30,8 16,32 20,54 C24,72 38,78 40,94 H80 C82,78 96,72 100,54 C104,32 90,8 60,8Z" fill="${c || '#F6D46B'}" stroke="${INK}" stroke-width="${SW}"/><rect x="42" y="94" width="36" height="18" rx="5" fill="#B9BEC8" stroke="${INK}" stroke-width="${SW}"/>`,
      piggy: `<ellipse cx="60" cy="64" rx="48" ry="36" fill="${c || '#F2A7B5'}" stroke="${INK}" stroke-width="${SW}"/><circle cx="96" cy="62" r="12" fill="#E8899A" stroke="${INK}" stroke-width="3"/><rect x="48" y="26" width="26" height="6" rx="3" fill="${INK}"/><rect x="30" y="92" width="12" height="18" fill="${c || '#F2A7B5'}" stroke="${INK}" stroke-width="3"/><rect x="76" y="92" width="12" height="18" fill="${c || '#F2A7B5'}" stroke="${INK}" stroke-width="3"/><circle cx="78" cy="54" r="4" fill="${INK}"/>`,
      phone: `<rect x="34" y="6" width="52" height="108" rx="10" fill="${INK}"/><rect x="40" y="16" width="40" height="84" rx="4" fill="${c || '#9CC3E6'}"/>`,
      earphone: `<path d="M24,70 V56 C24,20 96,20 96,56 V70" fill="none" stroke="${INK}" stroke-width="10"/><rect x="12" y="62" width="26" height="40" rx="10" fill="${c || '#8E6BB5'}" stroke="${INK}" stroke-width="${SW}"/><rect x="82" y="62" width="26" height="40" rx="10" fill="${c || '#8E6BB5'}" stroke="${INK}" stroke-width="${SW}"/>`,
      shoe: `<path d="M8,84 L14,48 C30,52 40,58 52,50 L70,62 C90,70 108,72 112,86 Z" fill="${c || '#D2554A'}" stroke="${INK}" stroke-width="${SW}"/><rect x="8" y="84" width="104" height="12" rx="5" fill="#fff" stroke="${INK}" stroke-width="3"/>`,
      pot: `<path d="M18,50 H102 L94,104 H26 Z" fill="${c || '#4B4E5A'}" stroke="${INK}" stroke-width="${SW}"/><rect x="10" y="42" width="100" height="12" rx="5" fill="${c || '#4B4E5A'}" stroke="${INK}" stroke-width="${SW}"/><path d="M42,30 Q36,20 42,10 M60,30 Q54,20 60,10 M78,30 Q72,20 78,10" fill="none" stroke="${INK}" stroke-width="4"/>`,
      gold: `<path d="M14,96 L28,52 H92 L106,96 Z" fill="${c || '#F2C14E'}" stroke="${INK}" stroke-width="${SW}"/><path d="M34,52 L40,30 H80 L86,52" fill="#F7D57A" stroke="${INK}" stroke-width="${SW}"/>`,
      wallet: `<rect x="8" y="30" width="104" height="72" rx="12" fill="${c || '#8B6A55'}" stroke="${INK}" stroke-width="${SW}"/><rect x="70" y="52" width="42" height="28" rx="8" fill="#B98A62" stroke="${INK}" stroke-width="${SW}"/><circle cx="84" cy="66" r="5" fill="${INK}"/>`,
      footprints: `<g fill="${c || '#4B4540'}"><ellipse cx="38" cy="96" rx="11" ry="17"/><ellipse cx="80" cy="68" rx="11" ry="17"/><ellipse cx="38" cy="40" rx="11" ry="17"/><ellipse cx="80" cy="14" rx="11" ry="17"/></g>`,
    };
    return { anchor: 'center', html: svg(s, s, `<g transform="scale(${s / 120})">${shapes[p.name] || shapes.question}</g>`) };
  }

  // ------------------------------------------------------------- DATA VIZ
  function bar_split(p) {
    const w = p.w || 1000, h = p.h || 110;
    const total = p.segments.reduce((a, s) => a + s.value, 0);
    const segs = p.segments.map((s, i) => `<div data-step="${i}" style="width:${s.value / total * 100}%;height:100%;background:${s.color || '#C9D4DF'};border:${SW}px solid ${INK};border-radius:14px;display:flex;align-items:center;justify-content:center;box-sizing:border-box;font:800 ${p.size || 38}px Inter;color:${s.textColor || '#fff'}">${esc(s.label)}</div>`).join('');
    return {
      anchor: 'center', html: `<div class="cmp" style="width:${w}px">${p.title ? `<div style="text-align:center;font:800 ${p.titleSize || 38}px Inter;color:${INK};margin-bottom:22px">${rich(p.title, C('blue'))}</div>` : ''}
      <div style="display:flex;height:${h}px;gap:0">${segs}</div></div>`,
    };
  }

  function bars(p) {
    const w = p.w || 700, h = p.h || 420;
    const max = Math.max(...p.items.map((i) => i.value));
    const bw = w / p.items.length;
    const cols = p.items.map((it, i) => `<div data-step="${i}" data-grow style="position:absolute;left:${i * bw + bw * .06}px;bottom:0;width:${bw * .88}px;height:${it.value / max * h}px;background:${it.color || '#5E87C9'};border:${SW}px solid ${INK};border-radius:8px 8px 0 0;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;padding-top:14px;font:800 ${p.size || 24}px Inter;color:#fff;text-align:center">${esc(it.label || '')}${it.valueLabel ? `<div style="font-size:.8em;opacity:.9">${esc(it.valueLabel)}</div>` : ''}</div>`).join('');
    return { anchor: 'bottom', html: `<div class="cmp" style="position:relative;width:${w}px;height:${h}px">${cols}</div>` };
  }

  function line_chart(p) {
    const w = p.w || 900, h = p.h || 480, pad = 50;
    const iw = w - pad * 2, ih = h - pad * 2;
    const all = p.series.flatMap((s) => s.points);
    const max = p.max ?? Math.max(...all), min = p.min ?? Math.min(0, ...all);
    const sx = (i, n) => pad + (i / (n - 1)) * iw;
    const sy = (v) => pad + ih - ((v - min) / (max - min || 1)) * ih;
    let paths = '';
    p.series.forEach((s, k) => {
      const n = s.points.length;
      const d = s.points.map((v, i) => `${i ? 'L' : 'M'}${sx(i, n).toFixed(1)},${sy(v).toFixed(1)}`).join(' ');
      if (s.area) paths += `<path d="${d} L${sx(n - 1, n)},${pad + ih} L${pad},${pad + ih} Z" fill="${s.color || '#4FA36A'}" opacity=".18" class="fade-draw"/>`;
      paths += `<path class="draw" pathLength="1" d="${d}" fill="none" stroke="${s.color || '#D2554A'}" stroke-width="${s.width || 7}"/>`;
      if (s.label) { const lv = s.points[n - 1]; paths += `<text class="fade-draw" x="${sx(n - 1, n) + 10}" y="${sy(lv) + 8}" font-family="Inter" font-weight="800" font-size="22" fill="${s.color || '#D2554A'}">${esc(s.label)}</text>`; }
    });
    const xl = (p.xLabels || []).map((l, i, a) => `<text x="${sx(i, a.length)}" y="${h - 12}" text-anchor="middle" font-family="Inter" font-weight="600" font-size="20" fill="#5E5A55">${esc(l)}</text>`).join('');
    return {
      anchor: 'center', html: `<div class="cmp" style="position:relative;width:${w}px;height:${h}px;background:#FBF8F2;border:${SW}px solid ${INK};border-radius:18px;box-shadow:0 8px 0 rgba(0,0,0,.08)">
      ${p.title ? `<div style="position:absolute;left:24px;top:16px;font:700 24px Inter;color:${INK}">${esc(p.title)}</div>` : ''}
      ${svg(w, h, `<line x1="${pad}" y1="${pad + ih}" x2="${pad + iw}" y2="${pad + ih}" stroke="${INK}" stroke-width="3"/>${paths}${xl}`)}</div>`,
    };
  }

  function timeline(p) {
    const w = p.w || 900, min = p.min ?? 0, max = p.max ?? 75, step = p.step ?? 15;
    const X = (v) => 20 + (v - min) / (max - min) * (w - 40);
    let t = `<line x1="20" y1="60" x2="${w - 20}" y2="60" stroke="${INK}" stroke-width="5"/>`;
    for (let v = min; v <= max; v += step) t += `<line x1="${X(v)}" y1="48" x2="${X(v)}" y2="72" stroke="${INK}" stroke-width="4"/><text x="${X(v)}" y="108" text-anchor="middle" font-family="Inter" font-weight="700" font-size="26" fill="${INK}">${v}</text>`;
    if (p.fill != null) t += `<line class="draw" pathLength="1" x1="20" y1="60" x2="${X(p.fill)}" y2="60" stroke="${p.fillColor || '#4E9A7F'}" stroke-width="10"/>`;
    if (p.dashed) t += `<line x1="${X(p.dashed.value)}" y1="20" x2="${X(p.dashed.value)}" y2="80" stroke="#D2554A" stroke-width="3" stroke-dasharray="8 7"/><text x="${X(p.dashed.value)}" y="140" text-anchor="middle" font-family="Inter" font-weight="600" font-size="22" fill="#D2554A">${esc(p.dashed.label || '')}</text>`;
    return { anchor: 'center', html: svg(w, 160, t, 0, 0) };
  }

  function checklist(p) {
    const w = p.w || 900;
    const rows = p.items.map((it, i) => `<div data-step="${i}" style="display:flex;align-items:center;gap:18px;background:#FBF8F2;border:3px solid ${INK};border-radius:14px;padding:14px 18px;margin-bottom:14px;font:700 ${p.size || 28}px Inter;color:${INK}">
      <div style="flex:none;width:${(p.size || 28) * 1.4}px;height:${(p.size || 28) * 1.4}px;border-radius:50%;background:${(p.colors || [])[i] || ['#4E9A7F', '#5E87C9', '#8E6BB5', '#E8894B', '#D2554A'][i % 5]};color:#fff;border:3px solid ${INK};display:flex;align-items:center;justify-content:center;font:800 ${(p.size || 28) * .8}px Inter">${i + 1}</div>
      <div style="flex:1">${rich(it, C('blue'))}</div>${p.check !== false ? icon({ name: 'check', size: (p.size || 28) * 1.5 }).html : ''}</div>`).join('');
    return { anchor: 'center', html: `<div class="cmp" style="width:${w}px">${p.title ? `<div style="text-align:center;font:900 ${(p.size || 28) * 1.3}px 'Inter Display';color:${INK};margin-bottom:22px;letter-spacing:-.01em">${rich(p.title, C('blue'))}</div>` : ''}${rows}</div>` };
  }

  function rows(p) {
    const w = p.w || 520;
    const r = p.items.map((it, i) => `<div data-step="${i}" style="display:flex;justify-content:space-between;border:2.5px solid ${INK};border-radius:8px;background:#fff;padding:8px 14px;margin-bottom:10px;font:600 22px Inter;color:${INK}"><span>${esc(it.label)}</span><span style="font-weight:800;color:${it.color || (String(it.value).trim().startsWith('-') ? '#C0453B' : '#3E8E5E')}">${esc(it.value)}</span></div>`).join('');
    return { anchor: 'center', html: `<div class="cmp" style="width:${w}px;background:#F6F2EA;border:${SW}px solid ${INK};border-radius:16px;padding:20px 22px 12px;box-shadow:0 8px 0 rgba(0,0,0,.1)">${p.title ? `<div style="text-align:center;font:800 26px Inter;color:${INK};margin-bottom:16px;letter-spacing:.02em">${esc(p.title)}</div>` : ''}${r}</div>` };
  }

  function stack(p) {
    // tumpukan blok (mis. cicilan menumpuk)
    const w = p.w || 320, bh = p.bh || 60;
    const it = p.items.map((t, i) => `<div data-step="${i}" style="width:${w}px;height:${bh}px;box-sizing:border-box;margin-top:6px;background:${(p.colors || [])[i] || p.color || '#C0453B'};border:3px solid ${INK};border-radius:8px;display:flex;align-items:center;justify-content:center;font:800 ${p.size || 22}px Inter;color:#fff">${esc(t)}</div>`).reverse().join('');
    return { anchor: 'bottom', html: `<div class="cmp" style="display:flex;flex-direction:column">${it}</div>` };
  }

  // -------------------------------------------------- PEMANDANGAN / LANTAI
  function floor(p, ctx) {
    const W = ctx.W, H = ctx.H, y = p.y ?? ctx.H * .72;
    const col = p.color || '#C9AE93';
    let deco = '';
    if (p.style === 'wainscot') {
      const n = Math.ceil(W / 160);
      for (let i = 0; i <= n; i++) deco += `<line x1="${i * 160}" y1="0" x2="${i * 160}" y2="${H - y}" stroke="${INK}" stroke-width="3"/>`;
      deco = `<rect x="0" y="0" width="${W}" height="${H - y}" fill="${p.color || '#D2B48F'}"/><line x1="0" y1="0" x2="${W}" y2="0" stroke="${INK}" stroke-width="${SW}"/>${deco}`;
    } else if (p.style === 'grass') {
      deco = `<rect x="0" y="0" width="${W}" height="${H - y}" fill="${p.color || '#8FBF6A'}"/><line x1="0" y1="0" x2="${W}" y2="0" stroke="${INK}" stroke-width="${SW}"/>`;
    } else if (p.style === 'road') {
      deco = `<rect x="0" y="0" width="${W}" height="${(H - y) * .25}" fill="#8FBF6A"/><rect x="0" y="${(H - y) * .25}" width="${W}" height="${(H - y)}" fill="#8C8F98"/><line x1="0" y1="${(H - y) * .25}" x2="${W}" y2="${(H - y) * .25}" stroke="${INK}" stroke-width="${SW}"/>` +
        Array.from({ length: Math.ceil(W / 220) }, (_, i) => `<rect x="${i * 220 + 40}" y="${(H - y) * .6}" width="120" height="12" rx="6" fill="#F4F1EA"/>`).join('');
    } else {
      deco = `<rect x="0" y="0" width="${W}" height="${H - y}" fill="${col}"/><line x1="0" y1="0" x2="${W}" y2="0" stroke="${INK}" stroke-width="${SW}"/>`;
    }
    return { anchor: 'top-left', html: svg(W, H - y, deco), pos: [0, y] };
  }

  function landscape(p, ctx) {
    // pegunungan + jalan berliku (adegan "hidup = perjalanan")
    const W = ctx.W, H = ctx.H, v = H > W;
    const hy = v ? H * .42 : H * .38;
    const road = v
      ? `M${W * .1},${H * .8} C${W * .6},${H * .8} ${W * .75},${H * .7} ${W * .5},${H * .64} C${W * .2},${H * .58} ${W * .3},${H * .52} ${W * .62},${H * .5} C${W * .8},${H * .48} ${W * .7},${H * .44} ${W * .6},${H * .42}`
      : `M${W * .05},${H * .95} C${W * .45},${H * .9} ${W * .55},${H * .78} ${W * .4},${H * .7} C${W * .25},${H * .62} ${W * .4},${H * .52} ${W * .62},${H * .5} C${W * .78},${H * .48} ${W * .72},${H * .42} ${W * .66},${H * .4}`;
    const id = 'ls' + Math.random().toString(36).slice(2, 7);
    return {
      anchor: 'top-left', pos: [0, 0], html: svg(W, H, `
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#AFC6D6"/><stop offset="1" stop-color="#E9E4D2"/></linearGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#${id})"/>
      <path d="M${-W * .1},${hy + 120} L${W * .25},${hy - 160} L${W * .5},${hy + 40} L${W * .72},${hy - 200} L${W * 1.1},${hy + 80} V${H} H${-W * .1} Z" fill="#8FB59A" stroke="${INK}" stroke-width="${SW}"/>
      <path d="M${-W * .1},${hy + 200} C${W * .3},${hy + 60} ${W * .6},${hy + 160} ${W * 1.1},${hy + 40} V${H} H${-W * .1} Z" fill="#7FA870" stroke="${INK}" stroke-width="${SW}"/>
      <path d="${road}" fill="none" stroke="${INK}" stroke-width="${v ? 46 : 52}" class="draw" pathLength="1"/>
      <path d="${road}" fill="none" stroke="#EFE8D6" stroke-width="${v ? 36 : 42}" class="draw" pathLength="1"/>`),
    };
  }

  function skyline(p, ctx) {
    const W = ctx.W, H = ctx.H, base = p.y ?? H;
    const cols = ['#E6C9AE', '#EED6BF', '#E2C2A4', '#F0DCC8'];
    let b = ''; let x = -20, i = 0;
    while (x < W) { const w = 120 + (i * 37) % 70, h = (p.min || 220) + (i * 97) % (p.var || 260); b += `<rect data-step="${i}" data-grow x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${cols[i % 4]}" stroke="${INK}" stroke-width="3"/>`; x += w + 8; i++; }
    return { anchor: 'top-left', pos: [0, 0], html: svg(W, H, b) };
  }

  function spotlight(p) {
    const r = p.r || 180;
    return { anchor: 'center', html: `<div class="cmp" style="width:${r * 2}px;height:${r * 2}px;border-radius:50%;background:${p.color || 'radial-gradient(circle, rgba(253,206,99,.55), rgba(253,206,99,0) 70%)'};${p.ring ? `border:3px solid ${INK};` : ''}"></div>` };
  }
  function circle(p) {
    const r = p.r || 200;
    return { anchor: 'center', html: `<div class="cmp" style="width:${r * 2}px;height:${r * 2}px;border-radius:50%;background:${p.color || '#33376F'};border:${p.stroke === false ? 0 : 3}px solid ${INK};box-sizing:border-box;${p.inner ? `box-shadow:inset 0 0 0 ${r * .25}px ${p.inner}` : ''}"></div>` };
  }
  function rect(p) {
    return { anchor: p.anchor || 'center', html: `<div class="cmp" style="width:${p.w || 200}px;height:${p.h || 100}px;background:${p.color || '#fff'};border:${p.stroke === false ? 0 : SW}px solid ${INK};border-radius:${p.r ?? 14}px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font:800 ${p.size || 32}px Inter;color:${p.textColor || '#fff'};text-align:center">${rich(p.text || '', '#FDD241')}</div>` };
  }
  function endcard(p, ctx) {
    return {
      anchor: 'center', html: `<div class="cmp" style="text-align:center">
      <div style="display:flex;align-items:center;justify-content:center;gap:18px;font:800 ${p.size || 56}px Inter;color:${INK};letter-spacing:.01em"><span style="width:${(p.size || 56) * .5}px;height:${(p.size || 56) * .5}px;border-radius:50%;background:${C('blue', '#2563EA')};display:inline-block"></span>${esc(ctx.brand.name)}</div>
      <div data-step="0" style="font:600 ${(p.size || 56) * .5}px Inter;color:#4A4640;margin-top:22px">${esc(p.text || 'Follow untuk konten seperti ini')}</div>
      ${p.sub ? `<div data-step="1" style="font:500 ${(p.size || 56) * .4}px Inter;color:#9A948A;margin-top:18px">${esc(p.sub)}</div>` : ''}</div>`,
    };
  }
  function image(p) {
    return { anchor: p.anchor || 'center', html: `<img class="cmp" src="${p.src}" style="width:${p.w ? p.w + 'px' : 'auto'};height:${p.h ? p.h + 'px' : 'auto'};display:block">` };
  }
  function rawsvg(p) {
    return { anchor: p.anchor || 'center', html: svg(p.w || 200, p.h || 200, p.markup || '') };
  }
  function group(p, ctx) {
    // kumpulan komponen dengan posisi relatif (dx,dy) dalam satu elemen
    const w = p.w || 600, h = p.h || 400;
    const inner = (p.children || []).map((c) => {
      const r = render(c.type, c, ctx);
      const a = r.anchor;
      const tr = a === 'bottom' ? 'translate(-50%,-100%)' : a === 'top-left' ? 'none' : a === 'top' ? 'translate(-50%,0)' : 'translate(-50%,-50%)';
      return `<div style="position:absolute;left:${c.dx || 0}px;top:${c.dy || 0}px;transform:${tr} scale(${c.scale || 1});transform-origin:${a === 'bottom' ? '50% 100%' : '50% 50%'}">${r.html}</div>`;
    }).join('');
    return { anchor: p.anchor || 'center', html: `<div class="cmp" style="position:relative;width:${w}px;height:${h}px">${inner}</div>` };
  }

  const REG = {
    person, calendar, phone, bubble, pill, card, text, title_box, bed, window: windowC, desk, laptop, monitor, plant, clock, shelf,
    house, building, tree, sun, cloud, coin, coins, banknote, book, icon, bar_split, bars, line_chart, timeline, checklist, rows,
    stack, floor, landscape, skyline, spotlight, circle, rect, endcard, image, svg: rawsvg, group,
  };
  function render(type, props, ctx) {
    const f = REG[type];
    if (!f) throw new Error('Komponen tidak dikenal: ' + type);
    return f(props || {}, ctx || window.__ctx || { W: 1920, H: 1080, brand: { name: '' } });
  }
  window.COMPONENTS = REG;
  window.renderComponent = render;
})();
