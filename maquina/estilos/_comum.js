// ---- utilidades comuns aos estilos ----
const _h2r=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const _r2h=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mixC=(h,t,k)=>{const a=_h2r(h),b=_h2r(t);return _r2h(a.map((v,i)=>v+(b[i]-v)*k))};
const satC=(h,k)=>{const a=_h2r(h);const m=(a[0]+a[1]+a[2])/3;return _r2h(a.map(v=>m+(v-m)*k))};
const PAL='WALL,WALL2,FLOOR,PLANK,RUGR,RUGC,SKY,MOON,STAR,HILL1,HILL2,CURT,CURT2,ROD,FRAME,CRIB,CRIB2,SHEET,WOOD,WOOD2,DOORO,SKIN,SKIN2,HAIR,MUST,SKIRT,SHOE,TEALT,PANTS,BSKIN,ONES,CURL,TAG,INK,PAPER,PAPER2,CORAL,KEY,WARN,BLUEP'.split(',');
function mapPal(f){PAL.forEach(n=>{const v=eval(n);eval(n+'=f(v,n)')})}
function capCustom(chunk,a,o){const lines=chunk.split('|');const fs=o.fs||58,lh=o.lh||72;const y0=1390-(lines.length-1)*lh/2;
  const body=lines.map((ln,i)=>{const parts=ln.split(/(\*[^*]+\*|~[^~]+~)/).filter(Boolean).map(p=>{
      if(p[0]==='*')return `<tspan fill="${o.key}">${p.slice(1,-1)}</tspan>`;if(p[0]==='~')return `<tspan fill="${o.warn}">${p.slice(1,-1)}</tspan>`;return `<tspan>${p}</tspan>`}).join('');
    return `<text x="540" y="${y0+i*lh}" text-anchor="middle" font-family="${o.font}" font-weight="${o.weight||700}" font-size="${fs}" fill="${o.fill}" stroke="${o.stroke}" stroke-width="${o.sw||12}" stroke-linejoin="round" paint-order="stroke" ${o.ex||''}>${parts}</text>`}).join('');
  const s=0.92+0.08*eo(a/0.18);return `<g opacity="${clamp(a/0.12)}" transform="translate(540 1390) scale(${s}) translate(-540 -1390)">${body}</g>`}
