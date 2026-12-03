// ESTILO TRAÇO: ilustração vetorial chapada, contorno escuro uniforme, paleta curta (verde-petróleo, menta, salmão, creme), sem textura nem sombra; letras arredondadas (Nunito); legenda em pílula clara com a palavra-chave numa caixinha salmão.
jit=a=>0;
const TI='#1F2D31';
const TPAL=['#1C4544','#28605D','#3E7C77','#7EC3AC','#B5DFCF','#F2ECE1','#DCD2C0','#F09B78','#D9765A','#F8CFAF','#E9B48E','#9A5A3A','#5E3A2A','#24333A','#F2D36A','#FFFFFF','#9AA6A6','#F5E04A'].map(h=>[h,_h2r(h)]);
const _qc={};
function qC(c){if(typeof c!=='string'||c[0]!=='#')return c;let h=c.length===4?'#'+[1,2,3].map(i=>c[i]+c[i]).join(''):c.slice(0,7);if(_qc[h])return _qc[h];
  const a=_h2r(h);let best=null,bd=1e9;for(const [hx,b] of TPAL){const rm=(a[0]+b[0])/2;const d=(2+rm/256)*(a[0]-b[0])**2+4*(a[1]-b[1])**2+(2+(255-rm)/256)*(a[2]-b[2])**2;if(d<bd){bd=d;best=hx}}return _qc[h]=best}
mapPal((c,n)=>{if(n==='INK')return TI;if(n==='KEY'||n==='TAG'||n==='MUST'||n==='SHEET'||n==='STAR')return '#F2D36A';if(n==='CORAL'||n==='WARN')return '#F09B78';
  if(n==='SKIN'||n==='BSKIN')return '#F8CFAF';if(n==='SKIN2')return '#E9B48E';if(n==='WALL'||n==='SKY')return '#1C4544';if(n==='WALL2')return '#1A3F3E';if(n==='FLOOR')return '#28605D';if(n==='PLANK')return '#235654';return qC(c)});
window.STYLE_BB=()=>{BSK='#F8CFAF';BSK2='#E9B48E'};
const _ol=`stroke="${TI}" stroke-width="4.5" vector-effect="non-scaling-stroke" stroke-linejoin="round"`;
C=(d,fill,ex='',sh=1)=>`<path d="${d}" fill="${qC(fill)}" ${sh>=.3?_ol:''} ${ex}/>`;
P=(d,fill,ex='')=>`<path d="${d}" fill="${qC(fill)}" ${ex}/>`;
PATH=P;
L=(d,c,w,ex='')=>`<path d="${d}" stroke="${c===INK?TI:qC(c)}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
window.LIMB_FN=(d,w,c)=>`<path d="${d}" stroke="${TI}" stroke-width="${w+9}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${qC(c)}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
window.STYLE_AFTER=()=>{$('gr1').setAttribute('opacity','0');$('gr2').setAttribute('opacity','0');$('vigR').setAttribute('opacity','.35');$('dim').setAttribute('fill','#173B3A');
  document.querySelector('defs').insertAdjacentHTML('beforeend',`<style>text,tspan{font-family:Nunito!important;font-weight:900!important}</style>`);
  // poeirinha de estrelas por cima do fundo escurecido (como no fundo verde-petróleo da referência)
  let d='';const r=mul(77);for(let i=0;i<70;i++){d+=`<circle cx="${(r()*1080).toFixed(0)}" cy="${(r()*1920).toFixed(0)}" r="${(1.5+r()*2.5).toFixed(1)}" fill="#CFE8DE" opacity="${(.25+r()*.4).toFixed(2)}"/>`}
  $('dim').insertAdjacentHTML('afterend',`<g id="dust" opacity="0">${d}</g>`);
  const sd=window.show;window.show=(id,v)=>{sd(id,v);if(id==='dim'){const e=$('dust');if(e)e.setAttribute('opacity',Math.min(1,v*1.8))}}};
const _cv=document.createElement('canvas').getContext('2d');
window.STYLE_CAP=(chunk,a)=>{const fs=60,lh=104,padX=30,gap=16;const lines=chunk.split('|');const y0=1390-(lines.length-1)*lh/2;_cv.font=`900 ${fs}px Nunito`;let out='';
  lines.forEach((ln,i)=>{const toks=[];ln.split(/(\*[^*]+\*|~[^~]+~)/).filter(Boolean).forEach(p=>{const k=p[0]==='*'?'k':(p[0]==='~'?'w':'n');(k==='n'?p:p.slice(1,-1)).split(' ').filter(Boolean).forEach(w=>{if(/^[.,;:!?…)]+$/.test(w)&&toks.length)toks.push([w,'p']);else toks.push([w,k])})});
    const ws=toks.map(([w])=>_cv.measureText(w).width);const gp=j=>j+1<toks.length&&toks[j+1][1]==='p'?(toks[j][1]==='n'?2:11):gap;const tw=ws.reduce((s,v,j)=>s+v+(j<toks.length-1?gp(j):0),0);const y=y0+i*lh;
    out+=`<rect x="${540-tw/2-padX}" y="${y-fs*.88}" width="${tw+2*padX}" height="${fs*1.42}" rx="22" fill="#EEF1EC" opacity=".96"/>`;
    let x=540-tw/2;toks.forEach(([w,k],j)=>{if(k==='k'||k==='w')out+=`<rect x="${x-10}" y="${y-fs*.74}" width="${ws[j]+20}" height="${fs*1.12}" rx="12" fill="${k==='k'?'#F09B78':'#E8604C'}"/>`;
      out+=`<text x="${x}" y="${y}" font-family="Nunito" font-weight="900" font-size="${fs}" fill="${k==='w'?'#FFFFFF':TI}">${w}</text>`;x+=ws[j]+gp(j)})});
  const s=0.94+0.06*eo(a/0.18);return `<g opacity="${clamp(a/0.12)}" transform="translate(540 1390) scale(${s}) translate(-540 -1390)">${out}</g>`};
