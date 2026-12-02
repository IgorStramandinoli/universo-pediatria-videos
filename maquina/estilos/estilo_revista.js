// ESTILO RECORTE DE REVISTA: peças com borda branca grossa de tesoura, retícula de impressão, sombra dura, fundo de papel pardo e legenda em "carta de sequestro".
mapPal((c,n)=>n==='INK'?c:satC(c,1.35));
jit=a=>(RR()*2-1)*a*2.8;
C=(d,fill,ex='',sh=1)=>(sh?`<path d="${d}" fill="#141414" opacity="${0.38*sh}" transform="translate(${7*sh} ${10*sh})"/>`:'')+`<path d="${d}" fill="#FDFBF5" stroke="#FDFBF5" stroke-width="${sh?18:8}" stroke-linejoin="round" ${ex}/><path d="${d}" fill="${fill}" ${ex}/><path d="${d}" fill="url(#ht)" style="mix-blend-mode:multiply" opacity=".42" ${ex}/>`;
window.LIMB_FN=(d,w,c)=>`<path d="${d}" stroke="#FDFBF5" stroke-width="${w+18}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="url(#ht)" stroke-width="${w}" fill="none" stroke-linecap="round" style="mix-blend-mode:multiply" opacity=".42"/>`;
window.STYLE_AFTER=()=>{document.querySelector('defs').insertAdjacentHTML('beforeend',`<pattern id="ht" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(22)"><circle cx="6" cy="6" r="2.8" fill="#000"/></pattern>`);$('gr1').setAttribute('opacity','.85');$('gr2').setAttribute('opacity','.4');$('vigR').setAttribute('opacity','.35');$('dim').setAttribute('fill','#B8946A');
  $('overlay').insertAdjacentHTML('beforebegin','<g id="tapes"></g>')};
const RFONTS=[['Anton',400,.46],['Archivo Black',400,.64],['Lora',700,.56],['Bitter',800,.58],['Poppins',700,.6]];
window.STYLE_CAP=(chunk,a)=>{const lines=chunk.split('|');const fs=62,lh=100;const y0=1390-(lines.length-1)*lh/2;let out='';
  lines.forEach((ln,i)=>{const toks=[];ln.split(/(\*[^*]+\*|~[^~]+~)/).filter(Boolean).forEach(p=>{const kind=p[0]==='*'?'k':(p[0]==='~'?'w':'n');const txt=kind==='n'?p:p.slice(1,-1);txt.split(' ').filter(Boolean).forEach(w=>toks.push([w,kind]))});
    const items=toks.map(([w,k],j)=>{let hsh=0;for(const ch of w)hsh=(hsh*31+ch.charCodeAt(0))%997;const f=RFONTS[(hsh+j)%RFONTS.length];const wd=w.length*fs*f[2]+30;
      const bg=k==='k'?'#F7D84A':(k==='w'?'#E0503F':['#FDFBF5','#FDFBF5','#1E1E1E','#F4C7C3','#CFE6F2'][(hsh+i)%5]);const col=(k==='w'||bg==='#1E1E1E')?'#FFFFFF':'#1E1E1E';return {w,f,wd,bg,col,rot:((hsh%9)-4)*1.3}});
    const tot=items.reduce((s,it)=>s+it.wd+10,-10);let x=540-tot/2;const y=y0+i*lh;
    items.forEach(it=>{const cx=x+it.wd/2;out+=`<g transform="translate(${cx} ${y-18}) rotate(${it.rot})"><rect x="${-it.wd/2+4}" y="-38" width="${it.wd}" height="82" fill="#000" opacity=".35"/><rect x="${-it.wd/2}" y="-44" width="${it.wd}" height="82" fill="${it.bg}"/><text x="0" y="20" text-anchor="middle" font-family="${it.f[0]}" font-weight="${it.f[1]}" font-size="${fs}" fill="${it.col}">${it.w}</text></g>`;x+=it.wd+10})});
  const s=0.92+0.08*eo(a/0.18);return `<g opacity="${clamp(a/0.12)}" transform="translate(540 1390) scale(${s}) translate(-540 -1390)">${out}</g>`};
