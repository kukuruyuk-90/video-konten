// =====================================================================
// Engine: membangun DOM adegan dari window.VIDEO lalu menyediakan
// window.seek(t) yang menggambar keadaan frame pada detik t (deterministik).
// =====================================================================
(function () {
  const V = window.VIDEO;
  const W = V.width, H = V.height;
  const BR = V.brand;
  window.__ctx = { W, H, brand: BR, format: V.format };
  const stage = document.getElementById('stage');
  stage.style.width = W + 'px';
  stage.style.height = H + 'px';
  if (V.viewScale && V.viewScale !== 1) {
    stage.style.transform = `scale(${V.viewScale})`;
    stage.style.transformOrigin = '0 0';
  }

  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const E = {
    out: (p) => 1 - Math.pow(1 - p, 3),
    inout: (p) => (p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2),
    back: (p) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); },
    lin: (p) => p,
  };
  const pos = (v, full) => (typeof v === 'string' && v.trim().endsWith('%') ? parseFloat(v) / 100 * full : Number(v ?? 0));
  const BG = Object.assign({
    cream: '#EFEBE2', mint: '#E8F2EA', night: '#2A2E3D', navy: '#272B45', pink: '#F5E9EA', sky: '#E3ECF3',
    peach: '#F6E7D6', sand: '#EADFCB', lavender: '#ECE8F3', white: '#F7F5F0',
  }, BR.backgrounds || {});

  // ---------- lapisan global: filter "boil", tekstur kertas, vignette ----------
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  defs.setAttribute('width', 0); defs.setAttribute('height', 0);
  defs.style.position = 'absolute';
  const BOIL_N = 3;
  const boilAmt = V.boil ?? 3.2;
  defs.innerHTML = Array.from({ length: BOIL_N }, (_, i) => `
    <filter id="boil${i}" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="2" seed="${i * 7 + 3}" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="${boilAmt}" xChannelSelector="R" yChannelSelector="G"/>
    </filter>`).join('');
  document.body.appendChild(defs);

  const scenesRoot = document.createElement('div');
  scenesRoot.className = 'layer'; scenesRoot.style.zIndex = '0';
  stage.appendChild(scenesRoot);

  const paper = document.createElement('div');
  paper.className = 'layer paper';
  stage.appendChild(paper);
  const vig = document.createElement('div');
  vig.className = 'layer vignette';
  stage.appendChild(vig);

  // label brand & disclaimer
  let lab = null;
  if (BR.label) {
    const b = document.createElement('div'); lab = b;
    b.className = 'brand-label';
    const s = BR.labelSize || (H > W ? 38 : 30);
    b.style.cssText = `left:${H > W ? 70 : 60}px;top:${H > W ? 62 : 46}px;font-size:${s}px`;
    b.innerHTML = `<span class="dot" style="width:${s * .6}px;height:${s * .6}px;background:${BR.colors.blue}"></span>${BR.name}`;
    stage.appendChild(b);
  }
  let disc = null;
  if (BR.disclaimer) {
    disc = document.createElement('div');
    disc.className = 'disclaimer';
    disc.textContent = BR.disclaimer;
    stage.appendChild(disc);
  }

  // ------------------------------- bangun adegan ------------------------------
  const scenes = V.scenes.map((sc, si) => {
    const el = document.createElement('div');
    el.className = 'scene';
    const bg = sc.bg || 'cream';
    el.style.background = BG[bg] || bg;
    const cam = document.createElement('div');
    cam.className = 'cam';
    el.appendChild(cam);
    scenesRoot.appendChild(el);
    const els = (sc.elements || []).map((e, ei) => {
      let r;
      try { r = window.renderComponent(e.type, e, window.__ctx); }
      catch (err) { r = { anchor: 'center', html: `<div style="background:#f33;color:#fff;font:700 24px Inter;padding:10px">${err.message}</div>` }; }
      const o = document.createElement('div');
      o.className = 'el';
      const inner = document.createElement('div');
      inner.className = 'inner';
      inner.innerHTML = r.html;
      const a = e.anchor || r.anchor || 'center';
      inner.style.transform = a === 'bottom' ? 'translate(-50%,-100%)' : a === 'top-left' ? 'none' : a === 'top' ? 'translate(-50%,0)' : a === 'left' ? 'translate(0,-50%)' : a === 'right' ? 'translate(-100%,-50%)' : 'translate(-50%,-50%)';
      o.appendChild(inner);
      const isText = ['text', 'title_box', 'endcard'].includes(e.type);
      const boil = false; // boil dimatikan total (permintaan pengguna)
      cam.appendChild(o);
      const P = r.pos || [pos(e.x, W), pos(e.y, H)];
      return {
        e, o, inner, boil,
        x: r.pos ? P[0] : pos(e.x, W),
        y: r.pos ? P[1] : pos(e.y, H),
        steps: [...inner.querySelectorAll('[data-step]')].sort((a, b) => a.dataset.step - b.dataset.step),
        osc: [...inner.querySelectorAll('[data-osc]')].map((n) => ({ n, a: n.dataset.osc.split(' ').map(Number) })),
        blink: [...inner.querySelectorAll('[data-blink]')],
        draws: [...inner.querySelectorAll('.draw')],
        fadeDraws: [...inner.querySelectorAll('.fade-draw')],
        counts: [...inner.querySelectorAll('[data-count]')].map((n) => ({ n, from: +n.dataset.from, to: +n.dataset.to, pre: n.dataset.prefix || '', suf: n.dataset.suffix || '', dec: +(n.dataset.dec || 0) })),
        types: [...inner.querySelectorAll('[data-type]')].map((n) => ({ n, full: n.innerHTML, text: n.textContent })),
        seed: ei * 1.37 + si,
      };
    });
    els.forEach((x) => x.draws.forEach((d) => { d.style.strokeDasharray = '1 1'; }));
    return { sc, el, cam, els, start: sc.start, dur: sc.dur };
  });

  // ---------------------------------- subtitle ---------------------------------
  const cap = document.createElement('div');
  cap.className = 'captions';
  const CP = BR.caption || {};
  const capSize = CP.size || (H > W ? 84 : 84);
  cap.style.cssText = `top:${(CP.y ?? (H > W ? 0.795 : 0.875)) * H}px;font-size:${capSize}px`;
  stage.appendChild(cap);
  let capIdx = -2, capWords = [];
  function buildCaption(c) {
    cap.innerHTML = '';
    const line = document.createElement('div');
    line.className = 'cap-line';
    capWords = c.words.map((w) => {
      const s = document.createElement('span');
      s.className = 'cw';
      s.innerHTML = `<span class="st">${w.text}</span><span class="fi">${w.text}</span>`;
      line.appendChild(s);
      return { s, fi: s.querySelector('.fi'), w };
    });
    cap.appendChild(line);
  }
  function drawCaptions(t) {
    if (!V.captions || !V.captions.length || V.mode === 'thumb') return;
    let k = -1;
    for (let i = 0; i < V.captions.length; i++) { if (t >= V.captions[i].start && t < V.captions[i].end) { k = i; break; } }
    if (k !== capIdx) { capIdx = k; if (k >= 0) buildCaption(V.captions[k]); else cap.innerHTML = ''; }
    if (k < 0) return;
    const c = V.captions[k];
    const p = clamp((t - c.start) / 0.12);
    cap.firstChild.style.transform = `scale(${0.9 + 0.1 * E.out(p)})`;
    cap.firstChild.style.opacity = p;
    let active = -1;
    capWords.forEach((cw, i) => { if (t >= cw.w.start - 0.02) active = i; });
    capWords.forEach((cw, i) => {
      const on = i === active;
      cw.fi.style.color = on ? (CP.active || '#FDD241') : (CP.fill || '#FFFFFF');
      cw.s.style.transform = on ? 'scale(1.04)' : 'none';
    });
  }

  // -------------------------------- animasi elemen -----------------------------
  function animEl(x, lt, sdur) {
    const e = x.e;
    const at = e.at ?? 0;
    const inA = e.in || 'pop';
    const id = e.inDur ?? (inA === 'draw' ? 1.2 : inA === 'type' ? Math.max(.6, (x.types[0]?.text.length || 20) * .035) : .5);
    const p = inA === 'none' ? 1 : clamp((lt - at) / id);
    let op = 1, dx = 0, dy = 0, sc = 1, sx = 1, sy = 1, rot = e.rot || 0;
    if (lt < at && inA !== 'none') op = 0;
    const eo = E.out(p);
    switch (inA) {
      case 'pop': sc = 0.55 + 0.45 * E.back(p); op *= clamp(p * 3); break;
      case 'fade': op *= p; break;
      case 'up': dy = (1 - eo) * 70; op *= p; break;
      case 'down': dy = -(1 - eo) * 70; op *= p; break;
      case 'left': dx = -(1 - eo) * (e.dist || 220); op *= clamp(p * 2); break;
      case 'right': dx = (1 - eo) * (e.dist || 220); op *= clamp(p * 2); break;
      case 'grow': sy = eo; break;
      case 'growx': sx = eo; break;
      case 'zoom': sc = 1.6 - 0.6 * eo; op *= p; break;
      case 'drop': dy = -(1 - E.back(p)) * 300; op *= clamp(p * 4); break;
      default: break;
    }
    // gerak (move): [{to:[x,y], at, dur}]
    let bx = x.x, by = x.y;
    let moving = false;
    if (e.move) {
      for (const m of e.move) {
        const mp = clamp((lt - m.at) / (m.dur || 1));
        const tx = pos(m.to[0], W), ty = pos(m.to[1], H);
        if (lt >= m.at) { const k = E[m.ease || 'inout'](mp); bx = bx + (tx - bx) * k; by = by + (ty - by) * k; if (mp < 1) moving = true; }
      }
    }
    // loop terus-menerus
    const T = lt + x.seed;
    switch (e.loop) {
      case 'bob': dy += Math.sin(T * 2 * Math.PI * .5) * 6; break;
      case 'float': dy += Math.sin(T * 1.3) * 12; rot += Math.sin(T * .9) * 2; break;
      case 'pulse': sc *= 1 + .035 * Math.sin(T * 2 * Math.PI * .8); break;
      case 'sway': rot += Math.sin(T * 1.6) * 4; break;
      case 'spin': rot += lt * (e.speed || 60); break;
      case 'shake': dx += Math.sin(T * 50) * 4; break;
      case 'fall': { const sp = e.speed || 260; const span = H + 300; dy += ((lt * sp + x.seed * 173) % span) - (by + 150); rot += lt * 90; break; }
      default: break;
    }
    if (e.pulseAt != null) { const q = clamp((lt - e.pulseAt) / .45); if (q > 0 && q < 1) sc *= 1 + .14 * Math.sin(q * Math.PI); }
    if (e.shakeAt != null) { const q = clamp((lt - e.shakeAt) / .5); if (q > 0 && q < 1) dx += Math.sin(q * 40) * 10 * (1 - q); }
    // keluar
    if (e.outAt != null) {
      const q = clamp((lt - e.outAt) / (e.outDur || .4));
      if (e.out === 'pop') sc *= 1 - E.out(q) * .5;
      if (e.out === 'left') dx -= E.inout(q) * W * .6;
      if (e.out === 'right') dx += E.inout(q) * W * .6;
      if (e.out === 'up') dy -= E.inout(q) * 120;
      op *= 1 - q;
    }
    const s = (e.scale || 1) * sc;
    const flip = e.flip ? -1 : 1;
    x.o.style.opacity = op;
    x.o.style.transform = `translate(${bx + dx}px,${by + dy}px) rotate(${rot}deg) scale(${s * sx * flip},${s * sy})`;
    x.o.style.filter = x.boil && op > 0 ? `url(#boil${Math.floor(lt * (V.boilFps || 8)) % BOIL_N})` : 'none';
    x.o.style.zIndex = e.z || 0;

    // sub-langkah bertahap
    if (x.steps.length) {
      x.steps.forEach((n, k) => {
        const st = (e.steps && e.steps[k] != null) ? e.steps[k] : at + (e.stepStart ?? .15) + k * (e.stepEvery ?? .5);
        const q = clamp((lt - st) / .38);
        const eq = E.out(q);
        n.style.opacity = q;
        if (n.hasAttribute('data-grow')) {
          n.style.transformOrigin = '50% 100%'; n.style.transformBox = 'fill-box';
          n.style.transform = `scaleY(${eq})`;
        } else {
          n.style.transform = `translateY(${(1 - eq) * 24}px) scale(${0.92 + 0.08 * E.back(q)})`;
          n.style.transformBox = 'fill-box'; n.style.transformOrigin = '50% 50%';
        }
      });
    }
    // garis tergambar
    if (x.draws.length) {
      const dp = inA === 'draw' ? E.inout(p) : clamp((lt - at - (e.drawDelay || 0)) / (e.drawDur || 1.4));
      x.draws.forEach((d) => { d.style.strokeDashoffset = 1 - E.inout(dp); });
      x.fadeDraws.forEach((d) => { d.style.opacity = clamp((dp - .7) / .3); });
    }
    // berayun
    x.osc.forEach(({ n, a }) => {
      const [amp, f, cx, cy, ph] = a;
      const r = n.hasAttribute('data-spin') ? lt * amp * f : amp * Math.sin(2 * Math.PI * (f * lt + (ph || 0)));
      if (n.hasAttribute('data-walkonly') && !moving) return;
      n.setAttribute('transform', `rotate(${r.toFixed(2)} ${cx} ${cy})`);
    });
    // kedip
    x.blink.forEach((n) => {
      const ph = (lt + x.seed * 0.7) % 3.4;
      const k = ph < .12 ? .15 : 1;
      n.style.transformBox = 'fill-box'; n.style.transformOrigin = '50% 50%';
      n.style.transform = `scaleY(${k})`;
    });
    // hitung naik
    x.counts.forEach((c) => {
      const cp = E.out(clamp((lt - at - (e.countDelay ?? .1)) / (e.countDur || 1.4)));
      const v = c.from + (c.to - c.from) * cp;
      c.n.textContent = c.pre + v.toLocaleString('id-ID', { minimumFractionDigits: c.dec, maximumFractionDigits: c.dec }) + c.suf;
    });
    // ketik
    x.types.forEach((ty) => {
      const n = Math.floor(clamp((lt - at) / id) * ty.text.length);
      if (ty._n === n) return; ty._n = n;
      ty.n.textContent = ty.text.slice(0, n);
      if (n >= ty.text.length) ty.n.innerHTML = ty.full;
    });
  }

  // ------------------------------------ seek -----------------------------------
  const XF = V.crossfade ?? 0.35;
  window.seek = function (t) {
    for (let i = 0; i < scenes.length; i++) {
      const S = scenes[i];
      const lt = t - S.start;
      const next = scenes[i + 1];
      const tr = S.sc.transition || 'fade';
      const endVis = next ? S.dur + ((next.sc.transition || 'fade') === 'cut' ? 0 : XF) : Infinity;
      const vis = lt >= 0 && lt < endVis;
      S.el.style.display = vis ? 'block' : 'none';
      if (!vis) continue;
      let op = 1, tx = 0;
      if (i > 0 && tr !== 'cut' && lt < XF) {
        const q = E.inout(clamp(lt / XF));
        if (tr === 'slide') tx = (1 - q) * W * 0.25;
        op = q;
      }
      S.el.style.opacity = op;
      S.el.style.zIndex = i;
      const z = S.sc.zoom ? 1 + (S.sc.zoom - 1) * E.inout(clamp(lt / S.dur)) : 1;
      S.cam.style.transform = `translateX(${tx}px) scale(${z})`;
      if (S.sc.focus) S.cam.style.transformOrigin = `${S.sc.focus[0]} ${S.sc.focus[1]}`;
      S.els.forEach((x) => animEl(x, lt, S.dur));
    }
    if (lab) { const cs = scenes.find((S) => t >= S.start && t < S.start + S.dur); lab.style.color = cs && ['night', 'navy'].includes(cs.sc.bg) ? '#FFFFFF' : ''; }
    if (disc) disc.style.opacity = scenes.find((S) => t >= S.start && t < S.start + S.dur)?.sc.disclaimer ? .75 : 0;
    drawCaptions(t);
  };

  document.fonts.ready.then(() => {
    window.seek(V.mode === 'thumb' ? 99 : 0);
    requestAnimationFrame(() => requestAnimationFrame(() => { window.__ready = true; }));
    setTimeout(() => { window.__ready = true; }, 250);
  });
})();
