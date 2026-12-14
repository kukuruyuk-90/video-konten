const fs = require('fs'); const d = __dirname; const V = '/home/user/naskah-35tahun/video';
let lib = fs.readFileSync(V + '/lib.js', 'utf8').replace('const W = 1920, H = 1080;', 'const W = 1080, H = 1920;');
const js = lib + '\nconst TL=' + fs.readFileSync(d + '/reel_timeline.json', 'utf8') + ';\n' + fs.readFileSync(d + '/scenes_cover.js', 'utf8');
const defs = fs.readFileSync(V + '/defs.svg.txt', 'utf8');
const subs = fs.readFileSync(d + '/reel_subs.json', 'utf8');
const bh = fs.readFileSync(V + '/build_html.js', 'utf8');
const gradeSrc = bh.slice(bh.indexOf('const _cm={};'), bh.indexOf('function subSVG')).split(String.fromCharCode(92, 92)).join(String.fromCharCode(92));
const html = `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:#000;overflow:hidden}svg{display:block}</style></head><body>
<svg id="root" xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${defs.replace(/width="1960" height="1120"/g, 'width="1120" height="1960"')}<g id="stage"></g></svg>
<script>${js}
const SUBS=${subs};
${gradeSrc}
function subSVG(t){
  let g=null; for(const x of SUBS){ if(x.s<=t && t<x.e){g=x;break;} } if(!g) return '';
  const pop=Math.min(1,(t-g.s)/0.12); const sc=0.92+0.08*pop;
  let act=-1; g.w.forEach((w,i)=>{ if(t>=w[1]-0.04) act=i; });
  const spans=g.w.map((w,i)=>'<tspan fill="'+(i===act?'#ffd23f':'#ffffff')+'">'+esc(w[0])+'</tspan>').join(' ');
  const chars=g.w.reduce((n,w)=>n+w[0].length+1,-1); const fit=Math.min(1, 860/(chars*74*0.6));
  return '<g transform="translate(540 1550) scale('+(sc*fit).toFixed(3)+')"><text x="0" y="0" font-family="Inter, sans-serif" font-size="74" font-weight="900" text-anchor="middle" paint-order="stroke" stroke="#141414" stroke-width="14" stroke-linejoin="round" word-spacing="12">'+spans+'</text></g>';
}
const PAPER='<image href="/home/user/naskah-35tahun/video/paper.png" x="0" y="0" width="1080" height="1920" preserveAspectRatio="none" opacity="0.3" style="mix-blend-mode:overlay"/>';
function frameSVG(t){
  let out=''; const k=Math.floor(t*4)%4;
  for(let i=0;i<S.length;i++){const sc=S[i]; if(t<sc.start) break;
    const nxt=S[i+1]; const vu = nxt? nxt.start+FADE : TOTAL; if(t>=vu) continue;
    const lt=t-sc.start, d=sc.end-sc.start; const op=i===0?1:clamp((t-sc.start)/FADE);
    const z=1+0.05*ease(lt/Math.max(d,1));
    out+='<g opacity="'+op.toFixed(3)+'" transform="translate(540 960) scale('+z.toFixed(4)+') translate(-540 -960)"><g transform="translate(540 960) scale(1.012) translate(-540 -960)"><g filter="url(#wob'+k+')">'+grade(sc.fn(lt,d))+'</g></g></g>';
  }
  out+=PAPER+'<rect width="1080" height="1920" fill="url(#vig)" opacity="0.22"/>';
  const cur=S.filter(s=>s.start<=t).pop();
  if(cur && !cur.noHeader){ const hp=clamp((t-cur.start)/0.3); const prev=S[S.indexOf(cur)-1]; const fade=(prev&&prev.noHeader)?hp:1; out+='<g opacity="'+fade.toFixed(3)+'">'+header(cur)+'</g>'; }
  if(cur && cur.disc){ const dp=clamp((t-cur.start)/0.4); const prev=S[S.indexOf(cur)-1]; const f=(prev&&prev.disc)?1:dp; out+='<g opacity="'+f.toFixed(3)+'"><rect x="70" y="1752" width="940" height="96" rx="48" fill="rgba(250,247,240,0.86)"/><text x="540" y="1792" font-family="Inter, sans-serif" font-size="25" font-weight="600" fill="#5E584E" text-anchor="middle">Konten ini hanya edukasi, bukan ajakan atau rekomendasi investasi.</text><text x="540" y="1826" font-family="Inter, sans-serif" font-size="25" font-weight="600" fill="#5E584E" text-anchor="middle">Lakukan riset mandiri sebelum mengambil keputusan keuangan.</text></g>'; }
  if(!(cur && cur.noSub)) out+=subSVG(t);
  if(t>TOTAL-0.5) out+='<rect width="1080" height="1920" fill="#000" opacity="'+clamp((t-(TOTAL-0.5))/0.5).toFixed(3)+'"/>';
  return out;
}
window.renderAt=t=>{document.getElementById('stage').innerHTML=frameSVG(t);};
</script></body></html>`;
fs.writeFileSync(d + '/cover.html', html); console.log('ok', html.length);
