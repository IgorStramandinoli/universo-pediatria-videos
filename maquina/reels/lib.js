// Shared animation library for Universo Pediatria reels (1080x1920, deterministic seek(si,t))
const NAVY='#1E2B4A', CORAL='#F0674F', TEAL='#2A9D8F', SKIN='#F7CFAE', ONESIE='#8FD3C8', MUTED='#6E768C',
      PURPLE='#8E6BBF', YEL='#F2B705', BLUE='#7CC6F2', CREAM='#FFF6EC', PEACH='#FFE3D3', MINT='#DEF1EE', ROSE='#FDE4DE';
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const eo=x=>{x=clamp(x);return 1-Math.pow(1-x,3)};
const ei=x=>{x=clamp(x);return x*x*x};
const back=x=>{x=clamp(x);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const lerp=(a,b,t)=>a+(b-a)*t;
const $=id=>document.getElementById(id);
const blinkAt=(t,times)=>{for(const b of times){const d=Math.abs(t-b);if(d<0.12)return 1-d/0.12}return 0};

// ---------- frame ----------
document.body.innerHTML=`<svg id="root" width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg" style="display:block;font-family:Poppins,sans-serif">
<style>.b{font-weight:700}.m{font-weight:500}.r{font-weight:400}</style>
<defs><radialGradient id="shieldG" cx="50%" cy="50%" r="50%"><stop offset="70%" stop-color="${TEAL}" stop-opacity="0.05"/><stop offset="100%" stop-color="${TEAL}" stop-opacity="0.35"/></radialGradient></defs>
<rect width="1080" height="1920" fill="${CREAM}"/>
<circle cx="980" cy="100" r="360" fill="${PEACH}"/><circle cx="30" cy="1830" r="330" fill="${MINT}"/>
<rect x="96" y="196" width="864" height="8" rx="4" fill="#ECE0D4"/><rect id="prog" x="96" y="196" width="8" height="8" rx="4" fill="${CORAL}"/>
<g id="scenes"></g></svg>`;
document.body.style.margin='0';

// ---------- text + anim wrappers ----------
function txt(lines,{x=96,y,size,cls='b',fill=NAVY,lh=1.18,anchor='start'}){
  return `<text x="${x}" y="${y}" font-size="${size}" class="${cls}" fill="${fill}" text-anchor="${anchor}">`+
    lines.map((l,i)=>`<tspan x="${x}" dy="${i?size*lh:0}">${l}</tspan>`).join('')+`</text>`;}
function A(t0,inner,kind='fade',cx=540,cy=960){return `<g class="anim" data-t0="${t0}" data-k="${kind}" data-cx="${cx}" data-cy="${cy}">${inner}</g>`}
function bob(inner,cx,cy,k=0){return `<g class="bob" data-cx="${cx}" data-cy="${cy}" data-k="${k}">${inner}</g>`}
function okBadge(x,y){return `<circle cx="${x}" cy="${y}" r="22" fill="${TEAL}"/><path d="M${x-10} ${y} l7 8 l13 -15" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}
function noBadge(x,y,r=22){return `<circle cx="${x}" cy="${y}" r="${r}" fill="${CORAL}"/><path d="M${x-r*.36} ${y-r*.36} l${r*.72} ${r*.72} m0 ${-r*.72} l${-r*.72} ${r*.72}" stroke="#fff" stroke-width="${r*.27}" stroke-linecap="round"/>`}
function pill(x,y,w,h,label,{fill=CORAL,size=46,color='#fff'}={}){return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="${fill}"/><text x="${x+w/2}" y="${y+h/2+size*0.36}" text-anchor="middle" class="b" font-size="${size}" fill="${color}">${label}</text>`}

// ---------- characters ----------
function baby(id){ return `
<g id="${id}">
  <ellipse cx="-70" cy="335" rx="62" ry="44" fill="${ONESIE}"/><ellipse cx="70" cy="335" rx="62" ry="44" fill="${ONESIE}"/>
  <circle cx="-118" cy="350" r="26" fill="${SKIN}"/><circle cx="118" cy="350" r="26" fill="${SKIN}"/>
  <path d="M-110 110 Q-150 330 -60 335 L60 335 Q150 330 110 110 Q0 70 -110 110Z" fill="${ONESIE}"/>
  <circle cx="0" cy="190" r="7" fill="#fff" opacity=".8"/><circle cx="0" cy="230" r="7" fill="#fff" opacity=".8"/>
  <g id="${id}_armL"><ellipse cx="-140" cy="190" rx="36" ry="72" transform="rotate(25 -140 190)" fill="${ONESIE}"/><circle cx="-168" cy="250" r="28" fill="${SKIN}"/></g>
  <g id="${id}_armR"><ellipse cx="140" cy="190" rx="36" ry="72" transform="rotate(-25 140 190)" fill="${ONESIE}"/><circle cx="168" cy="250" r="28" fill="${SKIN}"/></g>
  <circle cx="-120" cy="10" r="28" fill="${SKIN}"/><circle cx="120" cy="10" r="28" fill="${SKIN}"/>
  <circle id="${id}_head" cx="0" cy="0" r="122" fill="${SKIN}"/>
  <circle id="${id}_flush" cx="0" cy="0" r="122" fill="#FF6B57" opacity="0"/>
  <path d="M-12 -120 Q8 -165 40 -128" stroke="#6B4430" stroke-width="11" fill="none" stroke-linecap="round"/>
  <ellipse id="${id}_eyeL" cx="-42" cy="-2" rx="12" ry="16" fill="${NAVY}"/><ellipse id="${id}_eyeR" cx="42" cy="-2" rx="12" ry="16" fill="${NAVY}"/>
  <circle id="${id}_ckL" cx="-74" cy="40" r="22" fill="#FF8A80" opacity=".55"/><circle id="${id}_ckR" cx="74" cy="40" r="22" fill="#FF8A80" opacity=".55"/>
  <path id="${id}_mouth" d="M-28 50 Q0 78 28 50" stroke="${NAVY}" stroke-width="8" fill="none" stroke-linecap="round"/>
  <g id="${id}_tears" opacity="0"><path d="M-48 18 q-8 22 0 30 q8 -8 0 -30Z" fill="${BLUE}"/><path d="M48 18 q-8 22 0 30 q8 -8 0 -30Z" fill="${BLUE}"/></g>
  <ellipse id="${id}_cry" cx="0" cy="62" rx="0" ry="0" fill="${NAVY}"/>
  <path id="${id}_drop" d="M110 -70 Q122 -48 110 -36 Q98 -48 110 -70Z" fill="${BLUE}" opacity="0"/>
</g>`;}
function setBaby(id,{x,y,s=1,blink=0,flush=0,sad=0,drop=-1,armWave=0,cry=0,tint=null,rot=0}){
  const g=$(id); g.setAttribute('transform',`translate(${x} ${y}) rotate(${rot}) scale(${s})`);
  ['eyeL','eyeR'].forEach(e=>$(id+'_'+e).setAttribute('ry',16*(1-0.9*Math.max(blink,cry))));
  const fl=$(id+'_flush'); fl.setAttribute('opacity',(tint?0.45:0.28)*flush); fl.setAttribute('fill',tint||'#FF6B57');
  ['ckL','ckR'].forEach(e=>$(id+'_'+e).setAttribute('opacity',0.55+0.45*flush));
  $(id+'_mouth').setAttribute('d',`M-28 ${lerp(50,64,sad)} Q0 ${lerp(78,40,sad)} 28 ${lerp(50,64,sad)}`);
  $(id+'_mouth').setAttribute('opacity',1-cry);
  $(id+'_cry').setAttribute('rx',26*cry); $(id+'_cry').setAttribute('ry',20*cry);
  $(id+'_tears').setAttribute('opacity',cry);
  const d=$(id+'_drop');
  if(drop<0){d.setAttribute('opacity',0)}else{d.setAttribute('opacity',drop<0.8?1:clamp((1-drop)*5));d.setAttribute('transform',`translate(0 ${drop*60})`)}
  $(id+'_armR').setAttribute('transform',`rotate(${-armWave*40} 120 140)`);
}
// side-view baby lying, head at origin, body to the right. face up when rot=0.
function sideBaby(id,{faceDown=false}={}){
  const eye=faceDown?'':`<path d="M-18 -8 q10 8 20 0" stroke="${NAVY}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="-30" cy="16" r="12" fill="#FF8A80" opacity=".6"/>`;
  return `<g id="${id}">
  <ellipse cx="200" cy="18" rx="56" ry="26" fill="${ONESIE}"/><circle cx="252" cy="18" r="20" fill="${SKIN}"/>
  <ellipse cx="110" cy="10" rx="100" ry="56" fill="${ONESIE}"/>
  <ellipse cx="96" cy="-34" rx="22" ry="44" transform="rotate(-60 96 -34)" fill="${ONESIE}"/><circle cx="62" cy="-62" r="17" fill="${SKIN}"/>
  <circle cx="0" cy="0" r="66" fill="${SKIN}"/><circle cx="18" cy="-6" r="16" fill="${SKIN}" stroke="#E9B894" stroke-width="3"/>
  <path d="M-30 -60 Q-10 -84 14 -64" stroke="#6B4430" stroke-width="8" fill="none" stroke-linecap="round"/>${eye}
</g>`;}

// ---------- icons (cx,cy) ~ 120px ----------
const IC={
 bottle:(cx,cy)=>`<rect x="${cx-22}" y="${cy-18}" width="44" height="58" rx="14" fill="#fff" stroke="${NAVY}" stroke-width="5"/><rect x="${cx-22}" y="${cy+8}" width="44" height="32" rx="10" fill="#FFF7E0"/><rect x="${cx-26}" y="${cy-28}" width="52" height="14" rx="6" fill="${TEAL}"/><path d="M${cx-10} ${cy-28} Q${cx} ${cy-58} ${cx+10} ${cy-28}Z" fill="#F7C59F"/>`,
 tshirt:(cx,cy)=>`<path d="M${cx-20} ${cy-36} L${cx-48} ${cy-22} L${cx-38} ${cy} L${cx-26} ${cy-6} L${cx-26} ${cy+38} L${cx+26} ${cy+38} L${cx+26} ${cy-6} L${cx+38} ${cy} L${cx+48} ${cy-22} L${cx+20} ${cy-36} Q${cx} ${cy-20} ${cx-20} ${cy-36}Z" fill="${ONESIE}" stroke="${NAVY}" stroke-width="4" stroke-linejoin="round"/>`,
 calendar:(n)=>(cx,cy)=>`<rect x="${cx-38}" y="${cy-30}" width="76" height="68" rx="12" fill="#fff" stroke="${NAVY}" stroke-width="5"/><rect x="${cx-38}" y="${cy-30}" width="76" height="20" rx="8" fill="${CORAL}"/><text x="${cx}" y="${cy+30}" text-anchor="middle" class="b" font-size="${String(n).length>2?24:34}" fill="${NAVY}">${n}</text>`,
 phone:(label)=>(cx,cy)=>`<rect x="${cx-30}" y="${cy-50}" width="60" height="100" rx="12" fill="${NAVY}"/><rect x="${cx-24}" y="${cy-40}" width="48" height="74" rx="6" fill="${MINT}"/><text x="${cx}" y="${cy+8}" text-anchor="middle" class="b" font-size="22" fill="${CORAL}">${label}</text>`,
 honey:(cx,cy)=>`<rect x="${cx-40}" y="${cy-30}" width="80" height="74" rx="22" fill="#F6B93B" stroke="${NAVY}" stroke-width="5"/><rect x="${cx-30}" y="${cy-48}" width="60" height="20" rx="6" fill="#C97B2A" stroke="${NAVY}" stroke-width="5"/><text x="${cx}" y="${cy+18}" text-anchor="middle" class="b" font-size="26" fill="${NAVY}">MEL</text>`,
 sugar:(cx,cy)=>`<rect x="${cx-46}" y="${cy-6}" width="42" height="42" rx="6" fill="#fff" stroke="${NAVY}" stroke-width="4"/><rect x="${cx+2}" y="${cy-6}" width="42" height="42" rx="6" fill="#fff" stroke="${NAVY}" stroke-width="4"/><rect x="${cx-22}" y="${cy-48}" width="42" height="42" rx="6" fill="#fff" stroke="${NAVY}" stroke-width="4"/>`,
 cookie:(cx,cy)=>`<circle cx="${cx}" cy="${cy}" r="44" fill="#D9A066" stroke="${NAVY}" stroke-width="4"/>${[[-16,-14],[14,-8],[-4,16],[20,18]].map(([a,b])=>`<circle cx="${cx+a}" cy="${cy+b}" r="7" fill="#6B4430"/>`).join('')}`,
 juice:(cx,cy)=>`<rect x="${cx-30}" y="${cy-36}" width="60" height="80" rx="8" fill="#FFB347" stroke="${NAVY}" stroke-width="4"/><rect x="${cx+6}" y="${cy-60}" width="8" height="30" rx="3" fill="${CORAL}"/><circle cx="${cx}" cy="${cy+6}" r="16" fill="#fff" opacity=".7"/>`,
 salt:(cx,cy)=>`<path d="M${cx-30} ${cy-20} L${cx+30} ${cy-20} L${cx+24} ${cy+44} L${cx-24} ${cy+44}Z" fill="#fff" stroke="${NAVY}" stroke-width="5"/><path d="M${cx-30} ${cy-20} Q${cx} ${cy-62} ${cx+30} ${cy-20}Z" fill="#B8C2D6" stroke="${NAVY}" stroke-width="5"/><circle cx="${cx-8}" cy="${cy-34}" r="4" fill="${NAVY}"/><circle cx="${cx+8}" cy="${cy-30}" r="4" fill="${NAVY}"/><text x="${cx}" y="${cy+24}" text-anchor="middle" class="b" font-size="26" fill="${NAVY}">S</text>`,
 herbs:(cx,cy)=>`<path d="M${cx} ${cy+44} Q${cx-4} ${cy} ${cx} ${cy-40}" stroke="#3E8E41" stroke-width="6" fill="none"/>${[[-1,-30],[1,-14],[-1,2],[1,18]].map(([s,dy])=>`<ellipse cx="${cx+s*20}" cy="${cy+dy}" rx="20" ry="10" transform="rotate(${s*-30} ${cx+s*20} ${cy+dy})" fill="#66BB6A"/>`).join('')}<circle cx="${cx+34}" cy="${cy+30}" r="16" fill="#F5E6CC" stroke="${NAVY}" stroke-width="3"/>`,
 book:(cx,cy)=>`<path d="M${cx} ${cy-30} Q${cx-30} ${cy-44} ${cx-54} ${cy-34} L${cx-54} ${cy+34} Q${cx-30} ${cy+24} ${cx} ${cy+38}Z" fill="#fff" stroke="${NAVY}" stroke-width="4"/><path d="M${cx} ${cy-30} Q${cx+30} ${cy-44} ${cx+54} ${cy-34} L${cx+54} ${cy+34} Q${cx+30} ${cy+24} ${cx} ${cy+38}Z" fill="${PEACH}" stroke="${NAVY}" stroke-width="4"/>`,
 music:(cx,cy)=>`<path d="M${cx-14} ${cy+24} V${cy-34} L${cx+30} ${cy-44} V${cy+14}" stroke="${NAVY}" stroke-width="7" fill="none"/><ellipse cx="${cx-24}" cy="${cy+26}" rx="16" ry="12" fill="${TEAL}"/><ellipse cx="${cx+20}" cy="${cy+16}" rx="16" ry="12" fill="${TEAL}"/>`,
 blocks:(cx,cy)=>`<rect x="${cx-48}" y="${cy}" width="44" height="44" rx="6" fill="${CORAL}"/><rect x="${cx+4}" y="${cy}" width="44" height="44" rx="6" fill="${BLUE}"/><rect x="${cx-22}" y="${cy-46}" width="44" height="44" rx="6" fill="${YEL}"/><text x="${cx}" y="${cy-14}" text-anchor="middle" class="b" font-size="28" fill="#fff">A</text>`,
 screen:(cx,cy)=>`<rect x="${cx-34}" y="${cy-52}" width="68" height="104" rx="12" fill="${NAVY}"/><rect x="${cx-28}" y="${cy-42}" width="56" height="78" rx="6" fill="#9AD3F5"/><circle cx="${cx}" cy="${cy-4}" r="14" fill="${YEL}"/>`,
 plate:(cx,cy)=>`<circle cx="${cx}" cy="${cy}" r="48" fill="#fff" stroke="${NAVY}" stroke-width="4"/><circle cx="${cx-14}" cy="${cy-6}" r="14" fill="#F4A261"/><circle cx="${cx+14}" cy="${cy+10}" r="12" fill="#66BB6A"/><circle cx="${cx+10}" cy="${cy-16}" r="9" fill="#E9C46A"/>`,
 moon:(cx,cy)=>`<path d="M${cx+10} ${cy-44} A44 44 0 1 0 ${cx+40} ${cy+24} A34 34 0 1 1 ${cx+10} ${cy-44}Z" fill="${YEL}"/>`,
 hug:(cx,cy)=>`<path d="M${cx} ${cy+38} C${cx-60} ${cy-4} ${cx-40} ${cy-56} ${cx} ${cy-24} C${cx+40} ${cy-56} ${cx+60} ${cy-4} ${cx} ${cy+38}Z" fill="${CORAL}"/>`,
 mattress:(cx,cy)=>`<rect x="${cx-56}" y="${cy-10}" width="112" height="36" rx="10" fill="#fff" stroke="${NAVY}" stroke-width="4"/><path d="M${cx-46} ${cy-10} v36 M${cx+46} ${cy-10} v36" stroke="${BLUE}" stroke-width="4"/><path d="M${cx-60} ${cy+40} h120" stroke="${NAVY}" stroke-width="5" stroke-linecap="round"/>`,
 pillow:(cx,cy)=>`<path d="M${cx-50} ${cy-24} Q${cx} ${cy-40} ${cx+50} ${cy-24} Q${cx+60} ${cy} ${cx+50} ${cy+24} Q${cx} ${cy+40} ${cx-50} ${cy+24} Q${cx-60} ${cy} ${cx-50} ${cy-24}Z" fill="#fff" stroke="${NAVY}" stroke-width="4"/>`,
 bear:(cx,cy)=>`<circle cx="${cx-28}" cy="${cy-30}" r="16" fill="#C98B5B"/><circle cx="${cx+28}" cy="${cy-30}" r="16" fill="#C98B5B"/><circle cx="${cx}" cy="${cy}" r="40" fill="#C98B5B"/><ellipse cx="${cx}" cy="${cy+12}" rx="18" ry="13" fill="#F1D3B3"/><circle cx="${cx-13}" cy="${cy-6}" r="5" fill="${NAVY}"/><circle cx="${cx+13}" cy="${cy-6}" r="5" fill="${NAVY}"/><circle cx="${cx}" cy="${cy+8}" r="5" fill="${NAVY}"/>`,
 blanket:(cx,cy)=>`<path d="M${cx-54} ${cy-30} L${cx+54} ${cy-30} L${cx+44} ${cy+34} Q${cx} ${cy+20} ${cx-44} ${cy+34}Z" fill="#B39DDB" stroke="${NAVY}" stroke-width="4"/><path d="M${cx-30} ${cy-30} l-6 56 M${cx} ${cy-30} v50 M${cx+30} ${cy-30} l6 56" stroke="#fff" stroke-width="4" opacity=".7"/>`,
 thermo:(cx,cy)=>`<rect x="${cx-14}" y="${cy-50}" width="28" height="76" rx="14" fill="#fff" stroke="${NAVY}" stroke-width="5"/><rect x="${cx-6}" y="${cy-20}" width="12" height="46" rx="6" fill="${CORAL}"/><circle cx="${cx}" cy="${cy+32}" r="22" fill="${CORAL}" stroke="${NAVY}" stroke-width="5"/>`,
 blood:(cx,cy)=>`<path d="M${cx} ${cy-44} Q${cx+36} ${cy+4} ${cx} ${cy+38} Q${cx-36} ${cy+4} ${cx} ${cy-44}Z" fill="#D64545"/>`,
 vomit:(cx,cy)=>`<circle cx="${cx-10}" cy="${cy}" r="40" fill="${SKIN}"/><ellipse cx="${cx+14}" cy="${cy+12}" rx="12" ry="9" fill="${NAVY}"/><path d="M${cx+22} ${cy+16} q30 10 36 34" stroke="#9CCC65" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M${cx-30} ${cy-8} q8 -6 16 0" stroke="${NAVY}" stroke-width="4" fill="none"/>`,
 scale:(cx,cy)=>`<rect x="${cx-54}" y="${cy-10}" width="108" height="46" rx="14" fill="#fff" stroke="${NAVY}" stroke-width="5"/><path d="M${cx-26} ${cy-10} A26 26 0 0 1 ${cx+26} ${cy-10}" stroke="${NAVY}" stroke-width="5" fill="${MINT}"/><path d="M${cx} ${cy-10} l12 -16" stroke="${CORAL}" stroke-width="5" stroke-linecap="round"/><path d="M${cx-10} ${cy+16} l10 10 l10 -10" stroke="${CORAL}" stroke-width="5" fill="none"/>`,
 diaper:(cx,cy)=>`<path d="M${cx-54} ${cy-24} L${cx+54} ${cy-24} L${cx+40} ${cy+6} Q${cx} ${cy+50} ${cx-40} ${cy+6}Z" fill="#fff" stroke="${NAVY}" stroke-width="5"/><rect x="${cx-54}" y="${cy-32}" width="108" height="14" rx="6" fill="${BLUE}"/>`,
 clock:(h)=>(cx,cy)=>`<circle cx="${cx}" cy="${cy}" r="48" fill="#fff" stroke="${NAVY}" stroke-width="6"/><path d="M${cx} ${cy} v-32 M${cx} ${cy} l22 12" stroke="${NAVY}" stroke-width="6" stroke-linecap="round"/><text x="${cx}" y="${cy+82}" text-anchor="middle" class="b" font-size="30" fill="${CORAL}">${h||''}</text>`,
 breath:(cx,cy)=>`<circle cx="${cx-6}" cy="${cy}" r="40" fill="${SKIN}"/><ellipse cx="${cx+20}" cy="${cy+12}" rx="7" ry="5" fill="${NAVY}"/><path d="M${cx+40} ${cy} q14 -10 28 0 M${cx+44} ${cy+16} q14 -10 28 0" stroke="${BLUE}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
 lungs:(cx,cy)=>`<path d="M${cx-8} ${cy-50} L${cx-8} ${cy-10} Q${cx-30} ${cy-40} ${cx-56} ${cy-20} Q${cx-80} ${cy+30} ${cx-58} ${cy+56} Q${cx-20} ${cy+60} ${cx-14} ${cy+10}Z" fill="${CORAL}"/><path d="M${cx+8} ${cy-50} L${cx+8} ${cy-10} Q${cx+30} ${cy-40} ${cx+56} ${cy-20} Q${cx+80} ${cy+30} ${cx+58} ${cy+56} Q${cx+20} ${cy+60} ${cx+14} ${cy+10}Z" fill="${CORAL}"/><rect x="${cx-6}" y="${cy-70}" width="12" height="30" rx="6" fill="${CORAL}"/>`,
 sleepy:(cx,cy)=>`<circle cx="${cx-10}" cy="${cy+6}" r="50" fill="${SKIN}"/><path d="M${cx-34} ${cy} q10 8 20 0 M${cx-4} ${cy} q10 8 20 0" stroke="${NAVY}" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${cx+40}" y="${cy-30}" class="b" font-size="34" fill="${TEAL}">z</text>`,
 yellowFace:(cx,cy)=>`<circle cx="${cx}" cy="${cy}" r="48" fill="#F3D26B"/><path d="M${cx-22} ${cy-4} q8 6 16 0 M${cx+6} ${cy-4} q8 6 16 0" stroke="${NAVY}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${cx-12} ${cy+18} q12 8 24 0" stroke="${NAVY}" stroke-width="4" fill="none"/>`,
 sun:(cx,cy)=>`<circle cx="${cx}" cy="${cy}" r="28" fill="${YEL}"/>${[...Array(8)].map((_,k)=>{const a=k*Math.PI/4;return `<line x1="${cx+Math.cos(a)*38}" y1="${cy+Math.sin(a)*38}" x2="${cx+Math.cos(a)*52}" y2="${cy+Math.sin(a)*52}" stroke="${YEL}" stroke-width="7" stroke-linecap="round"/>`}).join('')}`,
 breast:(cx,cy)=>`<circle cx="${cx-4}" cy="${cy}" r="46" fill="${PEACH}" stroke="${CORAL}" stroke-width="4"/><circle cx="${cx-30}" cy="${cy-8}" r="20" fill="${SKIN}"/><path d="M${cx+10} ${cy+10} C${cx-20} ${cy+40} ${cx+40} ${cy+40} ${cx+20} ${cy+10}" fill="${CORAL}" opacity=".7"/>`,
 stool:(color)=>(cx,cy)=>`<rect x="${cx-42}" y="${cy-42}" width="84" height="84" rx="18" fill="${color}" stroke="${NAVY}" stroke-width="4"/>`,
 handsUp:(cx,cy)=>`<circle cx="${cx}" cy="${cy}" r="44" fill="${ROSE}"/><text x="${cx}" y="${cy+18}" text-anchor="middle" class="b" font-size="52" fill="${CORAL}">!</text>`,
 noShake:(cx,cy)=>`<circle cx="${cx}" cy="${cy+4}" r="32" fill="${SKIN}"/><path d="M${cx-56} ${cy-10} q-10 14 0 28 M${cx+56} ${cy-10} q10 14 0 28" stroke="${CORAL}" stroke-width="6" fill="none" stroke-linecap="round"/>`,
 finger:(cx,cy)=>`<rect x="${cx-12}" y="${cy-50}" width="24" height="70" rx="12" fill="${SKIN}" stroke="${NAVY}" stroke-width="4"/><circle cx="${cx}" cy="${cy+34}" r="22" fill="${SKIN}" stroke="${NAVY}" stroke-width="4"/>`,
 belly:(cx,cy)=>`<ellipse cx="${cx}" cy="${cy}" rx="46" ry="40" fill="${ONESIE}" stroke="${NAVY}" stroke-width="4"/><circle cx="${cx}" cy="${cy+4}" r="5" fill="${NAVY}"/><path d="M${cx-30} ${cy-44} l60 0" stroke="${CORAL}" stroke-width="0"/>`,
 cpr:(cx,cy)=>`<path d="M${cx} ${cy+38} C${cx-60} ${cy-4} ${cx-40} ${cy-56} ${cx} ${cy-24} C${cx+40} ${cy-56} ${cx+60} ${cy-4} ${cx} ${cy+38}Z" fill="${CORAL}"/><path d="M${cx-34} ${cy-4} h18 l8 -16 l12 30 l8 -14 h22" stroke="#fff" stroke-width="5" fill="none" stroke-linejoin="round"/>`,
 cough:(cx,cy)=>`<circle cx="${cx-10}" cy="${cy}" r="42" fill="${SKIN}"/><ellipse cx="${cx+14}" cy="${cy+14}" rx="12" ry="12" fill="${NAVY}"/><path d="M${cx+36} ${cy+2} l18 -8 M${cx+38} ${cy+16} l22 0 M${cx+36} ${cy+30} l18 8" stroke="${TEAL}" stroke-width="6" stroke-linecap="round"/>`,
 rollover:(cx,cy)=>`<path d="M${cx-40} ${cy+10} A42 42 0 1 1 ${cx+30} ${cy+28}" stroke="${TEAL}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M${cx+30} ${cy+28} l-2 -26 M${cx+30} ${cy+28} l-24 -4" stroke="${TEAL}" stroke-width="8" stroke-linecap="round"/>`,
 room:(cx,cy)=>`<rect x="${cx-56}" y="${cy-6}" width="62" height="40" rx="8" fill="#fff" stroke="${NAVY}" stroke-width="4"/><rect x="${cx+16}" y="${cy+2}" width="40" height="32" rx="6" fill="${MINT}" stroke="${NAVY}" stroke-width="4"/><path d="M${cx+16} ${cy-10} v12 M${cx+56} ${cy-10} v12" stroke="${NAVY}" stroke-width="4"/>`,
};

// ---------- generic scenes ----------
// checklist rows: {icon, l1, l2, kind:'ok'|'no'|'warn'}
function checklist({title,rows,dur=9,step=1.15,y0=560,gap=150,titleColor=NAVY}){
  let s=A(0,txt(title,{y:380,size:70,fill:titleColor}));
  rows.forEach((r,i)=>{const y=y0+i*gap,cx=160,cy=y+60;
    const bg=r.kind==='no'?ROSE:(r.kind==='warn'?'#FFF1C2':MINT), c2=r.kind==='no'?CORAL:(r.kind==='warn'?'#B98300':TEAL);
    s+=A(0.6+i*step,`<g>${bob(`<circle cx="${cx}" cy="${cy}" r="62" fill="${bg}"/>${r.icon(cx,cy)}`,cx,cy,i)}${r.kind==='ok'?okBadge(cx+48,cy-46):(r.kind==='no'?noBadge(cx+48,cy-46):'')}
    <text x="252" y="${r.l2?cy-8:cy+14}" class="b" font-size="42" fill="${NAVY}">${r.l1}</text>${r.l2?`<text x="252" y="${cy+44}" class="m" font-size="38" fill="${c2}">${r.l2}</text>`:''}</g>`,'pop',cx,cy);});
  return {svg:s,up:()=>{},dur};
}
// alert list with hero baby: items [[l1,l2]]
function alertList({title,sub,items,banner,dur=8,babyState={blink:0.65,flush:0.6,sad:1},heroY=740,itemY=1000,gap=150,heroS=0.62}){
  let s=A(0,txt(title,{y:380,size:70}));
  if(sub)s+=A(0.5,txt([sub],{y:560,size:44,cls:'m',fill:MUTED}));
  s+=A(0.6,baby('bbAL'),'pop',540,heroY+60);
  items.forEach((r,i)=>{const y=itemY+i*gap;
    s+=A(1.3+i*0.8,`<g><rect x="96" y="${y}" width="864" height="128" rx="34" fill="#fff" stroke="#F3D9CC" stroke-width="4"/><circle cx="166" cy="${y+64}" r="34" fill="${ROSE}"/><text x="166" y="${y+80}" text-anchor="middle" class="b" font-size="44" fill="${CORAL}">!</text>
    <text x="228" y="${r[1]?y+56:y+78}" class="b" font-size="40" fill="${NAVY}">${r[0]}</text>${r[1]?`<text x="228" y="${y+104}" class="m" font-size="38" fill="${NAVY}">${r[1]}</text>`:''}</g>`,'pop',528,y+64);});
  if(banner){const by=itemY+items.length*gap+10;s+=A(1.3+items.length*0.8+0.6,`<g>${pill(96,by,864,104,banner,{size:46})}</g>`,'pop',528,by+52);}
  return {svg:s,up:t=>setBaby('bbAL',Object.assign({x:540,y:heroY+Math.sin(t*1.5)*4,s:heroS},babyState)),dur};
}
// grid of 6 cards: items {icon, lbl:[..]}
function grid({title,items,dur=10.5,step=1.05,titleColor=CORAL}){
  const CW=420,CH=290,GX=[96,540],GY=[540,860,1180];
  let s=A(0,txt(title,{y:380,size:70,fill:titleColor}));
  items.forEach((it,i)=>{const gx=GX[i%2],gy=GY[Math.floor(i/2)],cx=gx+CW/2;
    s+=A(0.9+i*step,`<g><rect x="${gx}" y="${gy}" width="${CW}" height="${CH}" rx="36" fill="#fff" stroke="#F3D9CC" stroke-width="4"/>${bob(it.icon(cx,gy+100),cx,gy+100,i)}${txt(it.lbl,{x:cx,y:gy+215,size:it.lbl.length>1?34:38,cls:'m',anchor:'middle',lh:1.15})}</g>`,'pop',cx,gy+CH/2);});
  return {svg:s,up:()=>{},dur};
}
// horizontal bar chart: bars {label, value, max, color, vlabel}
function bars({title,sub,data,dur=7,note,y0=640,gap=230}){
  let s=A(0,txt(title,{y:380,size:66}));
  if(sub)s+=A(0.4,txt(sub,{y:560,size:40,cls:'m',fill:MUTED}));
  data.forEach((d,i)=>{const y=y0+i*gap;
    s+=A(0.6+i*0.5,`<g><text x="96" y="${y}" class="b" font-size="44" fill="${NAVY}">${d.label}</text>
      <rect x="96" y="${y+30}" width="864" height="86" rx="43" fill="#ECE0D4"/>
      <rect id="bar${i}" x="96" y="${y+30}" width="0" height="86" rx="43" fill="${d.color}"/>
      <text id="bv${i}" x="120" y="${y+88}" class="b" font-size="44" fill="${d.value>0?'#fff':NAVY}"></text></g>`);});
  if(note)s+=A(0.8+data.length*0.5+0.8,txt(note,{y:y0+data.length*gap+40,size:40,cls:'m',fill:TEAL}));
  const off=1+(sub?1:0);
  return {svg:s,dur,up:t=>{const els=document.querySelectorAll('#scenes .anim');data.forEach((d,i)=>{const st=els[off+i]?(+els[off+i].dataset.t0)+0.3:0.9+i*0.5;const p=eo((t-st)/1.2);const w=d.value>0?Math.max(86,864*d.value/d.max*p):0;
    const b=$('bar'+i);if(b)b.setAttribute('width',w);const v=$('bv'+i);if(v){v.textContent=p>0.05?(typeof d.vlabel==='function'?d.vlabel(p):d.vlabel):'';
      if(d.value>0)v.setAttribute('x',96+Math.max(86,864*d.value/d.max*p)-30),v.setAttribute('text-anchor','end');else v.setAttribute('x',130);}})}};
}
// ending scene: headline + phone + share + follow + source
function ending({head=['Na dúvida,','consulte o pediatra.'],source='Fonte: Sociedade Brasileira de Pediatria.',dur=6.2,phoneLabel=null}){
  const screen=phoneLabel?`<text x="540" y="840" text-anchor="middle" class="b" font-size="64" fill="${CORAL}">${phoneLabel}</text>`:
   `<circle cx="540" cy="770" r="42" fill="${SKIN}"/><path d="M500 760 Q540 690 580 760" fill="#6B4430"/><circle cx="527" cy="772" r="5" fill="${NAVY}"/><circle cx="553" cy="772" r="5" fill="${NAVY}"/><path d="M528 790 Q540 800 552 790" stroke="${NAVY}" stroke-width="4" fill="none"/><path d="M506 812 Q540 860 574 812 L590 880 L490 880Z" fill="#fff"/><path d="M518 830 Q520 870 540 870" stroke="${TEAL}" stroke-width="5" fill="none"/>`;
  const svg=`${A(0,txt(head,{y:400,size:76}))}
${A(0.2,`<g id="endPhone"><rect x="440" y="640" width="200" height="380" rx="36" fill="${NAVY}"/><rect x="456" y="676" width="168" height="290" rx="16" fill="${MINT}"/>${screen}<rect x="478" y="905" width="124" height="40" rx="20" fill="${TEAL}"/><circle cx="540" cy="992" r="12" fill="#fff" opacity=".6"/></g>`,'pop',540,830)}
<g>${[0,1,2].map(k=>`<path class="wv" data-k="${k}" d="" stroke="${CORAL}" stroke-width="8" fill="none" stroke-linecap="round"/>`).join('')}</g>
${A(1.8,`<g><rect x="96" y="1080" width="864" height="190" rx="48" fill="${CORAL}"/><g id="plane"><path d="M150 1150 L250 1112 L222 1214 L196 1180Z" fill="#fff"/><path d="M196 1180 L250 1112 L188 1170Z" fill="#FFD2C8"/></g>
  <text x="290" y="1162" class="b" font-size="46" fill="#fff">Envie para sua amiga</text><text x="290" y="1222" class="b" font-size="46" fill="#fff">que tem um bebê em casa</text></g>`,'pop',528,1175)}
${A(2.8,`<g><g id="follow"><circle cx="150" cy="1360" r="50" fill="${TEAL}"/><path d="M150 1334 v52 M124 1360 h52" stroke="#fff" stroke-width="10" stroke-linecap="round"/></g>
  <text x="228" y="1346" class="m" font-size="42" fill="${NAVY}">Siga <tspan class="b" fill="${TEAL}">@universo.pediatria</tspan></text><text x="228" y="1400" class="m" font-size="42" fill="${NAVY}">para aprender mais</text></g>`,'pop',528,1360)}
${A(3.4,txt([source,'Conteúdo educativo, não substitui consulta.'],{y:1478,size:32,cls:'r',fill:MUTED}))}`;
  return {svg,dur,up:t=>{const ring=t>0.5&&t<2.6;$('endPhone').setAttribute('transform',`rotate(${ring?Math.sin(t*40)*6:0} 540 830)`);
    document.querySelectorAll('.wv').forEach(w=>{const k=+w.dataset.k;const p=((t*1.2+k/3)%1);const r=140+p*90;
      w.setAttribute('d',`M${540-r} ${830-r*0.6} A${r} ${r} 0 0 0 ${540-r} ${830+r*0.6} M${540+r} ${830-r*0.6} A${r} ${r} 0 0 1 ${540+r} ${830+r*0.6}`);w.setAttribute('opacity',ring?(1-p)*0.8:0)});
    const pl=$('plane');if(pl)pl.setAttribute('transform',`translate(${Math.sin(t*4)*6} ${-Math.abs(Math.sin(t*4))*8})`);
    const fo=$('follow');if(fo){const k=1+0.08*Math.max(0,Math.sin((t-2.8)*6));fo.setAttribute('transform',`translate(150 1360) scale(${k}) translate(-150 -1360)`)}}};
}

// ---------- engine ----------
let SCENES=[], DUR=[], cur=-1;
function setScenes(list){SCENES=list;DUR=list.map(s=>s.dur);if(window.NARR)window.NARR.forEach((n,i)=>{if(n&&n.dur)DUR[i]=n.dur});window.DUR=DUR;}
function seek(si,t){
  if(si!==cur){$('scenes').innerHTML=SCENES[si].svg;cur=si;const N=(window.NARR||[])[si];if(N&&N.t0){const els=[...document.querySelectorAll('#scenes .anim')];for(const k in N.t0)if(els[k])els[k].dataset.t0=N.t0[k];}}
  const total=DUR.reduce((a,b)=>a+b,0), before=DUR.slice(0,si).reduce((a,b)=>a+b,0);
  $('prog').setAttribute('width',Math.max(8,864*(before+t)/total));
  SCENES[si].up(t);
  const out=eo((DUR[si]-t)/0.3);
  document.querySelectorAll('#scenes .anim').forEach(g=>{const t0=+g.dataset.t0,k=g.dataset.k;
    if(k==='pop'){const p=clamp((t-t0)/0.5);const s=back(p);const cx=+g.dataset.cx,cy=+g.dataset.cy;
      g.setAttribute('transform',`translate(${cx} ${cy}) scale(${Math.max(0.001,s)}) translate(${-cx} ${-cy})`);g.setAttribute('opacity',clamp(p*3)*out);}
    else{const p=eo((t-t0)/0.45);g.setAttribute('transform',`translate(0 ${46*(1-p)})`);g.setAttribute('opacity',p*out);}});
  document.querySelectorAll('#scenes .bob').forEach(g=>{const k=+g.dataset.k,cx=+g.dataset.cx,cy=+g.dataset.cy;const s=1+0.05*Math.sin(t*4+k);
    g.setAttribute('transform',`translate(${cx} ${cy}) scale(${s}) rotate(${Math.sin(t*3+k)*3}) translate(${-cx} ${-cy})`)});
  document.querySelectorAll('#scenes .free').forEach(v=>v.setAttribute('opacity',(+v.getAttribute('opacity')||0)*out));
}
window.seek=seek;
