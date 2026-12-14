const fs = require('fs'); const d = __dirname;
const js = fs.readFileSync(d + '/lib.js', 'utf8') + '\n' + fs.readFileSync(d + '/mascot.js', 'utf8') + '\n' + fs.readFileSync(d + '/scenes.js', 'utf8');
const defs = fs.readFileSync(d + '/defs.svg.txt', 'utf8');
const subs = fs.readFileSync(d + '/subs.json', 'utf8');
const html = `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:#000;overflow:hidden}svg{display:block}</style></head><body>
<svg id="root" xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">${defs}<g id="stage"></g></svg>
<script>${js}
const SUBS=${subs};
// ---- sepia/cream color grade (applied to scenes, not to mascot or subtitles) ----
const _cm={};
function gradeHex(h){
  if(_cm[h]) return _cm[h];
  if(h.toLowerCase()==='#2f3d5a') return _cm[h]='#2f3d58';
  if(h.toLowerCase()==='#2563eb') return _cm[h]='#2563eb';
  let x=h.slice(1); if(x.length===3) x=x.split('').map(c=>c+c).join('');
  let r=parseInt(x.slice(0,2),16)/255,g=parseInt(x.slice(2,4),16)/255,b=parseInt(x.slice(4,6),16)/255;
  const mx=Math.max(r,g,b),mn=Math.min(r,g,b); let hh=0,s=0,l=(mx+mn)/2;
  if(mx!==mn){const dd=mx-mn; s=l>0.5?dd/(2-mx-mn):dd/(mx+mn); hh=mx===r?(g-b)/dd+(g<b?6:0):mx===g?(b-r)/dd+2:(r-g)/dd+4; hh/=6;}
  let hd=hh*360;
  s=s*0.55; l=0.05+l*0.9;
  const q=l<0.5?l*(1+s):l+s-l*s,p=2*l-q;
  const f=(t)=>{t=(t+1)%1; return t<1/6?p+(q-p)*6*t:t<1/2?q:t<2/3?p+(q-p)*(2/3-t)*6:p;};
  let R=f(hd/360+1/3),G=f(hd/360),B=f(hd/360-1/3);
  // warm cream tint
  R=R*0.9+0.1*0.93; G=G*0.9+0.1*0.86; B=B*0.9+0.1*0.72;
  const o='#'+[R,G,B].map(v=>Math.round(Math.max(0,Math.min(1,v))*255).toString(16).padStart(2,'0')).join('');
  return _cm[h]=o;
}
function grade(svg){ return svg.replace(/#[0-9a-fA-F]{6}(?![0-9a-fA-F])/g,gradeHex).replace(/#[0-9a-fA-F]{3}(?![0-9a-zA-Z])/g,gradeHex).replace(/rgba\\(255,255,255,/g,'rgba(250,242,228,'); }
(function(){const df=document.querySelector('defs'); df.innerHTML=df.innerHTML.replace(/stop-color="(#[0-9a-fA-F]{3,6})"/g,(m,c)=>'stop-color="'+gradeHex(c)+'"');})();
function subSVG(t){
  let g=null; for(const x of SUBS){ if(x.s<=t && t<x.e){g=x;break;} } if(!g) return '';
  const pop=Math.min(1,(t-g.s)/0.12); const sc=0.92+0.08*pop;
  let act=-1; g.w.forEach((w,i)=>{ if(t>=w[1]-0.04) act=i; });
  const spans=g.w.map((w,i)=>'<tspan fill="'+(i===act?'#ffd23f':'#ffffff')+'">'+esc(w[0])+'</tspan>').join(' ');
  return '<g transform="translate(960 965) scale('+sc.toFixed(3)+')"><text x="0" y="0" font-family="Inter, sans-serif" font-size="82" font-weight="900" text-anchor="middle" paint-order="stroke" stroke="#141414" stroke-width="15" stroke-linejoin="round" word-spacing="14" letter-spacing="0.5">'+spans+'</text></g>';
}
const PAPER='<image href="paper.png" x="0" y="0" width="1920" height="1080" opacity="0.3" style="mix-blend-mode:overlay"/>';
function frameSVG(t){
  let out=''; const k=Math.floor(t*4)%4;
  for(let i=0;i<S.length;i++){const sc=S[i]; if(t<sc.start) break;
    const nxt=S[i+1]; const visibleUntil = nxt? nxt.start+FADE : TOTAL;
    if(t>=visibleUntil) continue;
    const lt=t-sc.start, d=sc.end-sc.start;
    const op = i===0?1:clamp((t-sc.start)/FADE);
    const z=1+0.06*ease(lt/Math.max(d,1));
    MLAYER=[]; const body=sc.fn(lt,d); const ml=MLAYER.join(''); MLAYER=null;
    out+='<g opacity="'+op.toFixed(3)+'" transform="translate(960 540) scale('+z.toFixed(4)+') translate(-960 -540)"><g transform="translate(960 540) scale(1.012) translate(-960 -540)"><g filter="url(#wob'+k+')">'+grade(body)+'</g></g>'+ml+'</g>';
  }
  out+=PAPER+'<rect width="1920" height="1080" fill="url(#vig)" opacity="0.26"/>';
  const cur=S.filter(s=>s.start<=t).pop();
  if(!(cur && cur.noSub)) out+=subSVG(t);
  if(t>TOTAL-1.6) out+='<rect width="1920" height="1080" fill="#000" opacity="'+clamp((t-(TOTAL-1.6))/1.4).toFixed(3)+'"/>';
  const fin=clamp(t/0.8); if(fin<1) out+='<rect width="1920" height="1080" fill="#000" opacity="'+(1-fin).toFixed(3)+'"/>';
  return out;
}
window.renderAt=t=>{document.getElementById('stage').innerHTML=frameSVG(t);};
window.renderThumb=()=>{MLAYER=[]; const bb=thumbnail(); const ml=MLAYER.join(''); MLAYER=null; document.getElementById('stage').innerHTML=bb+ml;};
</script></body></html>`;
fs.writeFileSync(d + '/page.html', html); console.log('ok', html.length);
