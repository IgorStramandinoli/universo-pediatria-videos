// ===== Universo Pediatria · Estilo Figura Dinâmica (nome dado pelo Igor em 04/12/2026; referência @conscious.parent.lessons) =====
// Ilustração vetorial chapada com contorno escuro, fundo creme listrado, legenda karaokê de 3 palavras
// (pílula branca, palavra falada numa caixinha salmão), câmera viva (empurra, dá punch-in, treme),
// chicote com desfoque entre as cenas, tudo que entra pula (overshoot), linhas de ênfase e brilhos.
// Determinístico: seek(cena, segundo). A página define SC (cenas) e chama start().
const W=1080,H=1920;
const K={INK:'#1E3440',CREAM:'#F7F2E8',STRIPE:'#EEE7DA',TEAL:'#6FA8A3',TEAL2:'#5E9792',TEALD:'#2E5E63',TEALDD:'#234A4F',
  PINK:'#EC9AA8',SAL:'#F4A374',SAL2:'#E58B5A',NAVY:'#26394B',SKIN:'#FAD5B8',SKIN2:'#EFBE99',BLUSH:'#F3A194',HAIR:'#6E432C',
  HAIR2:'#55321F',CORAL:'#E8604C',MINT:'#CDE4DE',SKY:'#D3E6EA',WHITE:'#FFFFFF',YEL:'#F6CF6A',WOOD:'#EDBB8A',WOOD2:'#DFA371',
  RED:'#E05A4F',GREEN:'#6DB38A',ONES:'#F5B9A9',ONES2:'#E9A08F',PLASMA:'#F5D56E',BLUEB:'#BFD9E0',GREY:'#9AA9AE',
  WALL:'#F7F2E8',SWEAT:'#6FA8A3',SWEAT2:'#5E9792',FRAMEW:'#FFFFFF',CAPBG:'#FFFFFF',CAPHI:'#F4A374'};
// ---------- acabamentos (camadas de estilo sobre este motor: mesmas cenas, mesmo ritmo) ----------
// window.ESTILO = 'papel' | 'traco' antes de carregar o motor. Sem nada: Estilo Figura Dinâmica.
const ESTILO=window.ESTILO||'figura';
if(ESTILO==='papel')Object.assign(K,{INK:'#1D2638',WALL:'#71849A',STRIPE:'#6A7D93',WOOD:'#8C6B52',WOOD2:'#7B5C46',SWEAT:'#C9A23A',SWEAT2:'#B48E2E',NAVY:'#2F4A78',
  HAIR:'#3A2A26',HAIR2:'#2A1E1B',SKIN:'#EBC4A0',SKIN2:'#D9AE88',ONES:'#8FC7BB',ONES2:'#7DB3A7',SAL:'#7FA48E',SAL2:'#6F937E',TEAL:'#4E8C8A',TEAL2:'#3F7C7A',
  TEALD:'#3F6E7A',TEALDD:'#2F5662',CREAM:'#F4EDE0',WHITE:'#F4EDE0',FRAMEW:'#E7E0D2',CORAL:'#D9655B',RED:'#D24E45',YEL:'#F7C948',SKY:'#9CC9E8',MINT:'#CFE3D6',BLUEB:'#9CC9E8',GREY:'#8A8F9C',GREEN:'#5FA37A'});
if(ESTILO==='traco')Object.assign(K,{INK:'#1F2D31',WALL:'#1C4544',STRIPE:'#1A3F3E',WOOD:'#28605D',WOOD2:'#235654',SWEAT:'#7EC3AC',SWEAT2:'#5FA893',NAVY:'#24333A',
  HAIR:'#5E3A2A',HAIR2:'#3E2519',SKIN:'#F8CFAF',SKIN2:'#E9B48E',ONES:'#F2D36A',ONES2:'#DDBB4E',SAL:'#F09B78',SAL2:'#D9765A',TEAL:'#3E7C77',TEAL2:'#336B66',
  TEALD:'#3E7C77',TEALDD:'#28605D',CREAM:'#F2ECE1',WHITE:'#F2ECE1',FRAMEW:'#F2ECE1',CORAL:'#E8604C',YEL:'#F2D36A',SKY:'#B5DFCF',MINT:'#B5DFCF',GREY:'#9AA6A6',CAPBG:'#EEF1EC',CAPHI:'#F09B78'});
const FONT='Nunito';
// ---------- util ----------
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), lerp=(a,b,k)=>a+(b-a)*k;
const eo=x=>1-Math.pow(1-clamp(x),3), ei=x=>Math.pow(clamp(x),3), eio=x=>{x=clamp(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const back=x=>{x=clamp(x);const c1=2.2,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const f1=x=>Math.round(x*10)/10;
let REC=null; // gravador de eventos para os efeitos sonoros
function pop(t,t0,d=.34){if(REC&&isFinite(t0))REC.push(['pop',t0]);return t<t0?0:back((t-t0)/d)}
function fadeIn(t,t0,d=.2){return clamp((t-t0)/d)}
function noise(t,s){return Math.sin(t*37.1+s)*.6+Math.sin(t*61.7+s*2.3)*.4}
// ---------- desenho ----------
const SW=5;
let S=(d,f,ex='')=>`<path d="${d}" fill="${f}" ${ex} stroke="${K.INK}" stroke-width="${SW}" stroke-linejoin="round" stroke-linecap="round"/>`;
const F=(d,f,ex='')=>`<path d="${d}" ${ex} fill="${f}"/>`;
const Ln=(d,c=K.INK,w=SW,ex='')=>`<path d="${d}" ${ex} stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
let limb=(d,w,f)=>Ln(d,K.INK,w+SW*2)+Ln(d,f,w);
if(ESTILO==='papel'){S=(d,f,ex='')=>(f==='none'||/stroke="none"/.test(ex)?'':`<path d="${d}" fill="#0E1526" opacity=".22" transform="translate(3 5)"/>`)+(f==='none'?`<path d="${d}" fill="none" ${ex} stroke="${K.INK}" stroke-width="${SW}"/>`:`<path d="${d}" fill="${f}" ${ex}/>`);
  limb=(d,w,f)=>`<path d="${d}" stroke="#0E1526" stroke-width="${w}" opacity=".22" fill="none" stroke-linecap="round" transform="translate(3 5)"/>`+Ln(d,f,w)}
const ell=(cx,cy,rx,ry)=>`M${f1(cx-rx)} ${f1(cy)}a${f1(rx)} ${f1(ry)} 0 1 0 ${f1(2*rx)} 0a${f1(rx)} ${f1(ry)} 0 1 0 ${f1(-2*rx)} 0Z`;
const circ=(cx,cy,r)=>ell(cx,cy,r,r);
const rrp=(x,y,w,h,r)=>{r=Math.min(r,w/2,h/2);return `M${f1(x+r)} ${f1(y)}H${f1(x+w-r)}Q${f1(x+w)} ${f1(y)} ${f1(x+w)} ${f1(y+r)}V${f1(y+h-r)}Q${f1(x+w)} ${f1(y+h)} ${f1(x+w-r)} ${f1(y+h)}H${f1(x+r)}Q${f1(x)} ${f1(y+h)} ${f1(x)} ${f1(y+h-r)}V${f1(y+r)}Q${f1(x)} ${f1(y)} ${f1(x+r)} ${f1(y)}Z`};
const G=(tr,inner,ex='')=>`<g transform="${tr}" ${ex}>${inner}</g>`;
const TX=(x,y,s,size,fill=K.INK,anchor='middle',ex='')=>`<text x="${f1(x)}" y="${f1(y)}" font-family="${FONT}" font-weight="900" font-size="${size}" fill="${fill}" text-anchor="${anchor}" ${ex}>${s}</text>`;
// grupo que pula: escala com overshoot em torno de (x,y)
function PG(t,t0,x,y,inner,o={}){const k=pop(t,t0,o.d||.34);if(k<=0)return '';const rot=(o.rot||0)+(o.spin?(1-clamp((t-t0)/.3))*o.spin:0);
  const bob=o.bob?Math.sin((t-t0)*o.bob*6.28)*(o.bobA||6):0;
  return `<g transform="translate(${f1(x)} ${f1(y+bob)}) rotate(${f1(rot)}) scale(${(k*(o.s||1)).toFixed(3)})" opacity="${clamp((t-t0)/.08)}">${inner}</g>`}
// ---------- efeitos ----------
function burst(x,y,r,n,t,c=K.INK,len=34){let s='';const fl=Math.floor(t*9)%2;for(let i=0;i<n;i++){const a=(i/n)*Math.PI*2+(fl?.12:0)-Math.PI/2;
  const r0=r+(fl?6:0),l=len*(fl?.85:1);s+=Ln(`M${f1(x+Math.cos(a)*r0)} ${f1(y+Math.sin(a)*r0)}L${f1(x+Math.cos(a)*(r0+l))} ${f1(y+Math.sin(a)*(r0+l))}`,c,6)}return s}
function burstArc(x,y,r,a0,a1,n,t,len=34){let s='';const fl=Math.floor(t*9)%2;for(let i=0;i<n;i++){const a=(a0+(a1-a0)*i/(n-1))*Math.PI/180;const r0=r+(fl?7:0),l=len*(fl?.8:1);
  s+=Ln(`M${f1(x+Math.cos(a)*r0)} ${f1(y+Math.sin(a)*r0)}L${f1(x+Math.cos(a)*(r0+l))} ${f1(y+Math.sin(a)*(r0+l))}`,K.INK,6)}return s}
function sparkle(x,y,s,t,ph=0,c=K.WHITE){const k=.55+.45*Math.sin(t*7+ph);const r=26*s*k,q=r*.28;
  return S(`M${f1(x)} ${f1(y-r)}Q${f1(x+q)} ${f1(y-q)} ${f1(x+r)} ${f1(y)}Q${f1(x+q)} ${f1(y+q)} ${f1(x)} ${f1(y+r)}Q${f1(x-q)} ${f1(y+q)} ${f1(x-r)} ${f1(y)}Q${f1(x-q)} ${f1(y-q)} ${f1(x)} ${f1(y-r)}Z`,c,'stroke-width="3.5"')}
function spiky(r,t,txt='!!!',fill=K.BLUEB){let pts=[];const n=11;for(let i=0;i<n*2;i++){const a=i/(n*2)*Math.PI*2+.15;const rr=(i%2?r*.72:r)*(1+.04*Math.sin(t*20+i));pts.push([Math.cos(a)*rr*1.25,Math.sin(a)*rr])}
  return S('M'+pts.map(p=>f1(p[0])+' '+f1(p[1])).join('L')+'Z',fill)+TX(0,r*.32,txt,r*.95,K.INK,'middle','letter-spacing="6"')}
function bubble(w,h,inner,tail='bl',fill=K.WHITE){const tl={bl:`M${-w*.28} ${h/2-4}L${-w*.42} ${h/2+46}L${-w*.1} ${h/2-4}`,br:`M${w*.1} ${h/2-4}L${w*.42} ${h/2+46}L${w*.28} ${h/2-4}`,
  b:`M${-w*.08} ${h/2-4}L${0} ${h/2+50}L${w*.1} ${h/2-4}`}[tail]||'';
  return S(rrp(-w/2,-h/2,w,h,h*.48)+tl,fill)+inner}
function thought(w,h,inner,dir=-1){return S(circ(dir*w*.42,h/2+40,16),K.WHITE)+S(circ(dir*w*.52,h/2+80,10),K.WHITE)+S(ell(0,0,w/2,h/2),K.WHITE)+inner}
function check(r=34){return S(circ(0,0,r),K.GREEN)+Ln(`M${-r*.45} ${r*.02}L${-r*.1} ${r*.36}L${r*.48} ${-r*.34}`,K.WHITE,r*.26)}
function cross(r=34,c=K.CORAL){return S(circ(0,0,r),c)+Ln(`M${-r*.38} ${-r*.38}L${r*.38} ${r*.38}M${r*.38} ${-r*.38}L${-r*.38} ${r*.38}`,K.WHITE,r*.26)}
function bigX(s=200,c=K.CORAL){return Ln(`M${-s} ${-s}L${s} ${s}M${s} ${-s}L${-s} ${s}`,K.INK,s*.34)+Ln(`M${-s} ${-s}L${s} ${s}M${s} ${-s}L${-s} ${s}`,c,s*.22)}
function pill(txt,size=44,fill=K.WHITE,col=K.INK){const w=measure(txt,size)+size*1.1,h=size*1.55;return S(rrp(-w/2,-h/2,w,h,h/2),fill)+TX(0,size*.35,txt,size,col)}
function card(w,h,inner,mark){return S(rrp(-w/2+6,-h/2+10,w,h,34),K.INK,'opacity=".18" stroke="none"')+S(rrp(-w/2,-h/2,w,h,34),K.WHITE)+inner+(mark?G(`translate(${w/2-20} ${-h/2+20})`,mark):'')}
const _cv=document.createElement('canvas').getContext('2d');
function measure(s,size,fam){_cv.font=fam==='P'?`700 ${size}px Poppins`:`900 ${size}px ${FONT}`;return _cv.measureText(s).width}
// ---------- ícones (centrados em 0,0; ~ 120 px) ----------
const IC={
  thermo(level=.8,col=K.RED){const top=-80,bot=46;const y=lerp(bot,top,level);return S(rrp(-20,-96,40,150,20),K.WHITE)+S(circ(0,62,30),col)+F(rrp(-9,y,18,bot-y+20,9),col)+[0,1,2,3].map(i=>Ln(`M8 ${-70+i*28}L20 ${-70+i*28}`,K.INK,4)).join('')},
  arrowDown(c=K.TEAL){return S('M-22 -60H22V0H52L0 58L-52 0H-22Z',c)},
  arrowUp(c=K.CORAL){return S('M-22 60H22V0H52L0 -58L-52 0H-22Z',c)},
  tear(){return S('M0 -60Q44 0 40 22A40 40 0 1 1 -40 22Q-44 0 0 -60Z',K.BLUEB)+F(ell(-14,16,9,14),K.WHITE,'opacity=".8"')},
  drop(c=K.RED){return S('M0 -62Q46 0 42 24A42 42 0 1 1 -42 24Q-46 0 0 -62Z',c)+F(ell(-15,16,9,14),K.WHITE,'opacity=".6"')},
  angry(){let s=S('M-60 -10L-36 -30L-40 -62L-8 -44L14 -70L26 -38L62 -44L46 -10L70 14L38 24L44 60L12 42L-8 70L-22 38L-58 50L-44 16Z',K.CORAL);return s+Ln('M-18 -6L-4 4M18 -6L4 4',K.INK,6)},
  bottle(){return S(rrp(-34,-30,68,100,22),K.WHITE)+S(rrp(-26,-52,52,26,8),K.SAL)+S('M-14 -52Q0 -96 14 -52Z',K.YEL)+F(rrp(-26,10,52,52,14),'#FFF3D6')+Ln('M-20 0H-6M-20 20H-6',K.INK,4)},
  virus(){let s='';for(let i=0;i<8;i++){const a=i/8*Math.PI*2;s+=Ln(`M${f1(Math.cos(a)*44)} ${f1(Math.sin(a)*44)}L${f1(Math.cos(a)*66)} ${f1(Math.sin(a)*66)}`,K.INK,8)+S(circ(Math.cos(a)*68,Math.sin(a)*68,11),K.GREEN)}
    return s+S(circ(0,0,48),'#9BD0A6')+F(circ(-14,-10,8),'#6DB38A')+F(circ(16,12,10),'#6DB38A')},
  mosquito(t=0){const fl=Math.sin(t*60)*.5+.5;let s='';
    s+=S(ell(-26,-30-fl*6,34,14),K.WHITE,'opacity=".85" transform="rotate(-25 -26 -30)"')+S(ell(20,-34-fl*6,34,14),K.WHITE,'opacity=".85" transform="rotate(20 20 -34)"');
    s+=Ln('M-30 10L-60 52M-10 14L-20 60M14 12L30 60M30 6L66 44',K.INK,4);
    s+=S(ell(-20,0,46,16),K.NAVY)+[-48,-32,-16].map(x=>Ln(`M${x} -14L${x+4} 14`,K.WHITE,5)).join('');
    s+=S(circ(32,-4,17),K.NAVY)+F(circ(38,-9,5),K.WHITE)+Ln('M46 2L80 14',K.INK,4);return s},
  vomit(){return S(circ(0,-8,52),'#CFE6B8')+Ln('M-22 -22L-10 -16M22 -22L10 -16',K.INK,5)+S('M-18 16Q0 4 18 16Q26 40 10 64Q0 52 -10 64Q-26 40 -18 16Z','#A8CF7A')},
  diaper(){return S('M-62 -34H62Q60 30 20 50H-20Q-60 30 -62 -34Z',K.WHITE)+S(rrp(-62,-44,124,22,10),K.SKY)+F(circ(-40,-33,6),K.TEAL)+F(circ(40,-33,6),K.TEAL)},
  spots(){return S(circ(0,0,58),K.SKIN)+[[-20,-18,10],[18,-24,8],[24,12,11],[-14,20,9],[-34,4,6],[2,-2,7],[38,-6,6]].map(([x,y,r])=>F(circ(x,y,r),K.RED)).join('')},
  tube(){return G('rotate(-18)',S('M-26 -84H26V50A26 26 0 0 1 -26 50Z',K.WHITE)+F('M-21 -10H21V50A21 21 0 0 1 -21 50Z',K.RED)+S(rrp(-34,-100,68,24,8),K.TEAL))},
  cup(){return S('M-50 -50H50L40 58Q0 70 -40 58Z',K.WHITE)+F('M-44 -16H44L38 52Q0 62 -38 52Z',K.SKY)+Ln('M-50 -50H50',K.INK,6)+S('M6 -96L26 -96L18 -50L10 -50Z',K.SAL)},
  pills(){return S(rrp(-44,-40,88,100,16),K.SAL)+S(rrp(-50,-70,100,34,10),K.WHITE)+S(rrp(-26,-6,52,40,8),K.WHITE)+Ln('M-10 14H10M0 4V24',K.CORAL,6)},
  cal(n='',hi){return S(rrp(-62,-56,124,118,16),K.WHITE)+S(rrp(-62,-56,124,32,14),hi||K.CORAL)+F(circ(-30,-58,7),K.INK)+F(circ(30,-58,7),K.INK)+TX(0,40,n,52)},
  clinic(){return S(rrp(-80,-50,160,120,10),K.WHITE)+S('M-92 -48L0 -110L92 -48Z',K.SKY)+S(rrp(-20,24,40,46,6),K.TEAL)+F('M-14 -32H14V-14H32V14H14V32H-14V14H-32V-14H-14Z',K.CORAL,'transform="translate(0 -18) scale(.8)"')},
  sleepy(){return S(circ(0,0,56),K.SKIN)+Ln('M-30 0Q-20 8 -10 0M10 0Q20 8 30 0',K.INK,5)+F(ell(0,26,9,6),K.INK)+TX(56,-38,'Z',40)+TX(84,-70,'z',30)},
  belly(){return S('M-56 -50Q-70 30 -20 62H20Q70 30 56 -50Z',K.SKIN)+F(circ(0,14,6),K.INK)+S('M-6 -70L-26 -20H-4L-18 22L26 -34H2L14 -70Z',K.YEL)},
  lungs(){return S('M-10 -40Q-60 -60 -66 20Q-66 60 -14 52Z',K.PINK)+S('M10 -40Q60 -60 66 20Q66 60 14 52Z',K.PINK)+Ln('M0 -70V-20M0 -30L-14 -10M0 -30L14 -10',K.INK,6)+Ln('M78 -30H104M82 0H112M78 30H100',K.INK,5)},
  diaperDown(){return G('translate(-20 0)',IC.diaper())+G('translate(74 4) scale(.5)',IC.arrowDown(K.CORAL))},
  comment(){return S('M-80 -56H80Q96 -56 96 -40V24Q96 40 80 40H-20L-52 72L-46 40H-80Q-96 40 -96 24V-40Q-96 -56 -80 -56Z',K.WHITE)},
  heart(c=K.CORAL){return S('M0 50C-70 0 -70 -56 -30 -56C-12 -56 0 -40 0 -30C0 -40 12 -56 30 -56C70 -56 70 0 0 50Z',c)},
  send(){return S('M-56 -10L56 -54L20 56L4 10Z',K.SKY)+Ln('M4 10L56 -54',K.INK,4)},
  plus(){return S(circ(0,0,50),K.TEAL)+Ln('M-22 0H22M0 -22V22',K.WHITE,12)},
  steth(){return Ln('M-40 -60Q-50 10 0 24Q50 10 40 -60',K.NAVY,10)+Ln('M0 24Q4 60 40 64Q70 64 70 36',K.NAVY,10)+S(circ(70,30,20),K.GREY)+F(circ(-40,-62,8),K.INK)+F(circ(40,-62,8),K.INK)},
  hospital(){return S(rrp(-120,-80,240,160,14),K.WHITE)+S(rrp(-120,-80,240,46,12),K.CORAL)+TX(0,-46,'PS',34,K.WHITE)+F('M-14 -32H14V-14H32V14H14V32H-14V14H-32V-14H-14Z',K.CORAL,'transform="translate(0 30) scale(.9)"')}
};
// ---------- personagens ----------
// Tutu (bebê): rosto
function babyHead(cx,cy,r,face='calm',t=0,o={}){let s='';
  s+=S(circ(cx-r*.95,cy+r*.05,r*.2),K.SKIN)+S(circ(cx+r*.95,cy+r*.05,r*.2),K.SKIN)+S(circ(cx,cy,r),K.SKIN);
  s+=Ln(`M${f1(cx-r*.15)} ${f1(cy-r*.98)}Q${f1(cx+r*.2)} ${f1(cy-r*1.5)} ${f1(cx+r*.48)} ${f1(cy-r*1.1)}Q${f1(cx+r*.6)} ${f1(cy-r*.86)} ${f1(cx+r*.36)} ${f1(cy-r*.86)}`,K.HAIR,r*.13);
  const ey=cy-r*.04,ex=r*.36,bl=o.flush?K.CORAL:K.BLUSH,bo=o.flush?.85:.7;
  s+=F(ell(cx-r*.6,cy+r*.32,r*.2,r*.13),bl,`opacity="${bo}"`)+F(ell(cx+r*.6,cy+r*.32,r*.2,r*.13),bl,`opacity="${bo}"`);
  const blink=(o.blink!==false)&&((t*1000)%3100<110);
  if(face==='sleep'||(blink&&face!=='cry'&&face!=='sick')){s+=Ln(`M${f1(cx-ex-r*.13)} ${f1(ey)}Q${f1(cx-ex)} ${f1(ey+r*.13)} ${f1(cx-ex+r*.13)} ${f1(ey)}M${f1(cx+ex-r*.13)} ${f1(ey)}Q${f1(cx+ex)} ${f1(ey+r*.13)} ${f1(cx+ex+r*.13)} ${f1(ey)}`,K.INK,r*.06)}
  else if(face==='cry'){s+=Ln(`M${f1(cx-ex-r*.14)} ${f1(ey-r*.1)}L${f1(cx-ex+r*.1)} ${f1(ey)}L${f1(cx-ex-r*.14)} ${f1(ey+r*.1)}M${f1(cx+ex+r*.14)} ${f1(ey-r*.1)}L${f1(cx+ex-r*.1)} ${f1(ey)}L${f1(cx+ex+r*.14)} ${f1(ey+r*.1)}`,K.INK,r*.07)}
  else if(face==='sick'){s+=Ln(`M${f1(cx-ex-r*.13)} ${f1(ey+r*.02)}H${f1(cx-ex+r*.13)}M${f1(cx+ex-r*.13)} ${f1(ey+r*.02)}H${f1(cx+ex+r*.13)}`,K.INK,r*.06)+Ln(`M${f1(cx-ex-r*.14)} ${f1(ey-r*.16)}L${f1(cx-ex+r*.12)} ${f1(ey-r*.2)}M${f1(cx+ex+r*.14)} ${f1(ey-r*.16)}L${f1(cx+ex-r*.12)} ${f1(ey-r*.2)}`,K.INK,r*.04)}
  else if(face==='shock'){s+=S(circ(cx-ex,ey,r*.13),K.WHITE)+F(circ(cx-ex,ey,r*.07),K.INK)+S(circ(cx+ex,ey,r*.13),K.WHITE)+F(circ(cx+ex,ey,r*.07),K.INK)}
  else {s+=F(circ(cx-ex,ey,r*.085),K.INK)+F(circ(cx+ex,ey,r*.085),K.INK)+F(circ(cx-ex+r*.03,ey-r*.03,r*.03),K.WHITE)+F(circ(cx+ex+r*.03,ey-r*.03,r*.03),K.WHITE)}
  const my=cy+r*.42;
  if(face==='cry'){const op=.7+.3*Math.sin(t*14);s+=S(ell(cx,my+r*.06,r*.22,r*.16*op+r*.04),'#7A2E3A')+F(ell(cx,my+r*.14,r*.1,r*.05),'#E2747A');
    const tk=(t*1.6)%1;s+=F(`M${f1(cx-ex)} ${f1(ey+r*.12)}Q${f1(cx-ex-r*.14)} ${f1(ey+r*.5)} ${f1(cx-ex-r*.06)} ${f1(ey+r*.7)}`,'none')+Ln(`M${f1(cx-ex)} ${f1(ey+r*.12)}L${f1(cx-ex-r*.04)} ${f1(ey+r*.12+r*.5*tk)}`,K.BLUEB,r*.07)+Ln(`M${f1(cx+ex)} ${f1(ey+r*.12)}L${f1(cx+ex+r*.04)} ${f1(ey+r*.12+r*.5*((tk+.4)%1))}`,K.BLUEB,r*.07)}
  else if(face==='sick')s+=Ln(`M${f1(cx-r*.16)} ${f1(my+r*.06)}Q${f1(cx)} ${f1(my-r*.04)} ${f1(cx+r*.16)} ${f1(my+r*.06)}`,K.INK,r*.055);
  else if(face==='shock')s+=S(ell(cx,my+r*.04,r*.1,r*.12),'#7A2E3A');
  else if(face==='smile')s+=S(`M${f1(cx-r*.2)} ${f1(my-r*.04)}Q${f1(cx)} ${f1(my+r*.24)} ${f1(cx+r*.2)} ${f1(my-r*.04)}Z`,'#7A2E3A');
  else if(face!=='sleep')s+=Ln(`M${f1(cx-r*.13)} ${f1(my)}Q${f1(cx)} ${f1(my+r*.1)} ${f1(cx+r*.13)} ${f1(my)}`,K.INK,r*.055);
  else s+=F(ell(cx,my,r*.06,r*.04),K.INK);
  if(o.sweat){const k=(t*.8)%1;s+=S(`M${f1(cx+r*.78)} ${f1(cy-r*.5+k*r*.3)}q${f1(r*.1)} ${f1(r*.14)} 0 ${f1(r*.24)}q${f1(-r*.1)} ${f1(-r*.1)} 0 ${f1(-r*.24)}Z`,K.BLUEB,'stroke-width="3"')}
  if(o.spots){const sp=[[-.5,.1],[.55,.05],[-.3,.62],[.42,.6],[.05,-.45],[-.62,-.3],[.68,-.28]];sp.slice(0,Math.ceil(o.spots*sp.length)).forEach(([x,y],i)=>{const k=clamp(o.spots*sp.length-i);s+=F(circ(cx+x*r,cy+y*r,r*.075*k),K.RED,'opacity=".85"')})}
  return s}
// Tutu sentado de frente; origem no chão, centro
function babySit(o={}){const t=o.t||0,face=o.face||'calm',arms=o.arms||'down';let s='';const r=108;const hy=-300+Math.sin(t*3)*3;
  s+=S(ell(-58,-34,54,36),K.ONES)+S(ell(58,-34,54,36),K.ONES)+S(ell(-92,-26,26,22),K.SKIN)+S(ell(92,-26,26,22),K.SKIN);
  const wav=Math.sin(t*5)*8;
  const aL=arms==='up'?`M-78 -170Q-140 -230 -150 -${300+wav}`:`M-78 -170Q-128 -120 -118 -${70-wav*.3}`,aR=arms==='up'?`M78 -170Q140 -230 150 -${300-wav}`:`M78 -170Q128 -120 118 -${70+wav*.3}`;
  s+=limb(aL,40,K.ONES)+limb(aR,40,K.ONES);
  s+=S('M-92 -40Q-100 -150 -70 -196Q0 -214 70 -196Q100 -150 92 -40Q0 -20 -92 -40Z',K.ONES)+Ln('M-40 -120Q0 -110 40 -120',K.ONES2,5);
  if(o.spots)[[-50,-150],[40,-90],[60,-160],[-30,-70]].slice(0,Math.ceil(o.spots*4)).forEach(([x,y])=>{s+=F(circ(x,y,9),K.RED,'opacity=".85"')});
  const hx=arms==='up'?150:118,hyy=arms==='up'?-(300+wav):-(70-wav*.3);
  s+=S(circ(-hx,hyy,24),K.SKIN)+S(circ(hx,arms==='up'?-(300-wav):-(70+wav*.3),24),K.SKIN);
  s+=babyHead(0,hy,r,face,t,{flush:o.flush,sweat:o.sweat,spots:o.spots});return s}
// Tutu deitado (berço): cabeça à esquerda
function babyLie(o={}){const t=o.t||0;const br=Math.sin(t*2.4)*4;
  return S(rrp(-200,-40,180,70,30),K.WHITE)+S(`M-120 ${-30-br}Q-40 ${-90-br} 60 ${-70-br}Q170 ${-60-br} 200 0Q40 30 -130 20Z`,K.SAL)+Ln(`M-40 ${-50-br}Q20 ${-40-br} 80 ${-50-br}`,K.SAL2,5)+babyHead(-140,-50,62,o.face||'sleep',t,{flush:o.flush})}
// Tutu embrulhado (no colo)
function bundle(o={}){const t=o.t||0;return S('M-120 10Q-130 -70 -40 -84Q70 -96 120 -40Q140 30 60 56Q-60 80 -120 10Z',K.MINT)+Ln('M-60 -20Q0 0 60 -30',K.TEAL2,5)+babyHead(-96,-70,58,o.face||'calm',t,{flush:o.flush})}
// Mãe: origem nos pés. poses: stand relief shock chin hold point. face: calm relief shock worry think smile
function mom(o={}){const t=o.t||0,face=o.face||'calm',pose=o.pose||'stand',sit=o.sit;let s='';const br=Math.sin(t*2.2)*2.5;
  // pernas
  if(sit){s+=S(rrp(-104,-410,208,84,30),K.NAVY)+S(rrp(-90,-344,64,300,26),K.NAVY)+S(rrp(26,-344,64,300,26),K.NAVY)+S(ell(-62,-26,50,26),K.WHITE)+S(ell(62,-26,50,26),K.WHITE)}
  else{s+=S('M-66 -400L-62 -40H-10L-4 -400Z',K.NAVY)+S('M4 -400L10 -40H62L66 -400Z',K.NAVY)+S(ell(-42,-24,44,24),K.WHITE)+S(ell(42,-24,44,24),K.WHITE)}
  const hy=-770+br;
  // coque atrás
  s+=S(circ(0,hy-92,40),K.HAIR);
  s+=S(rrp(-22,-712+br,44,70,10),K.SKIN);
  s+=S(`M-104 ${-600+br}Q-108 ${-652+br} -62 ${-660+br}H62Q108 ${-652+br} 104 ${-600+br}L100 -386Q0 -370 -100 -386Z`,K.SWEAT)+Ln(`M-30 ${-660+br}Q0 ${-636+br} 30 ${-660+br}`,K.SWEAT2,5);
  const sh=[-98,-636+br],shr=[98,-636+br];
  const P={stand:[[-132,-520],[-128,-400],[132,-520],[128,-400]],relief:[[-132,-520],[-128,-400],[120,-520],[30,-560]],
    shock:[[-160,-610],[-62,-742],[160,-610],[62,-742]],chin:[[-110,-500],[34,-470],[124,-560],[20,-694]],
    hold:[[-140,-470],[60,-470],[130,-540],[-40,-540]],point:[[-132,-520],[-128,-400],[176,-660],[200,-830]],feed:[[-132,-520],[-128,-400],[170,-540],[250,-600]],wave:[[-132,-520],[-128,-400],[170,-640],[176,-800+Math.sin(t*8)*20]]}[pose];
  let bund='';if(pose==='hold'||o.baby)bund=G(`translate(${o.bx??-10} ${o.by??-575})`,bundle({t,face:o.bface||'calm',flush:o.bflush}));
  const arm=(a,e,h)=>limb(`M${a[0]} ${a[1]}Q${e[0]} ${e[1]} ${h[0]} ${h[1]}`,46,K.SWEAT)+S(circ(h[0],h[1],23),K.SKIN);
  if(pose==='hold'){s+=arm(shr,P[2],P[3]);s+=bund;s+=arm(sh,P[0],P[1])}
  else{s+=arm(sh,P[0],P[1]);s+=arm(shr,P[2],P[3])}
  // cabeça
  s+=S(circ(-74,hy+8,15),K.SKIN)+S(circ(74,hy+8,15),K.SKIN)+S(circ(0,hy,76),K.SKIN);
  s+=S(`M-80 ${hy+6}Q-88 ${hy-86} 0 ${hy-88}Q88 ${hy-86} 80 ${hy+6}Q70 ${hy-38} 30 ${hy-46}Q-10 ${hy-30} -44 ${hy-50}Q-70 ${hy-30} -80 ${hy+6}Z`,K.HAIR);
  const ey=hy+4,ex=27;let fc='';
  const blink=(t*1000)%3700<120&&face!=='relief';
  if(face==='relief'||blink)fc+=Ln(`M${-ex-11} ${ey}Q${-ex} ${ey+9} ${-ex+11} ${ey}M${ex-11} ${ey}Q${ex} ${ey+9} ${ex+11} ${ey}`,K.INK,5);
  else if(face==='shock')fc+=S(circ(-ex,ey,13),K.WHITE)+F(circ(-ex,ey,6),K.INK)+S(circ(ex,ey,13),K.WHITE)+F(circ(ex,ey,6),K.INK);
  else if(face==='think')fc+=F(circ(-ex-4,ey-3,6.5),K.INK)+F(circ(ex-4,ey-3,6.5),K.INK);
  else fc+=F(circ(-ex,ey,6.5),K.INK)+F(circ(ex,ey,6.5),K.INK);
  if(face==='worry'||face==='shock')fc+=Ln(`M${-ex-14} ${ey-22}L${-ex+10} ${ey-30}M${ex+14} ${ey-22}L${ex-10} ${ey-30}`,K.HAIR2,5);
  else if(face==='think')fc+=Ln(`M${-ex-14} ${ey-28}Q${-ex} ${ey-36} ${-ex+12} ${ey-28}M${ex-12} ${ey-20}L${ex+14} ${ey-22}`,K.HAIR2,5);
  else fc+=Ln(`M${-ex-12} ${ey-24}Q${-ex} ${ey-30} ${-ex+12} ${ey-24}M${ex-12} ${ey-24}Q${ex} ${ey-30} ${ex+12} ${ey-24}`,K.HAIR2,5);
  fc+=F(ell(-46,ey+24,14,9),K.BLUSH,'opacity=".75"')+F(ell(46,ey+24,14,9),K.BLUSH,'opacity=".75"');
  const my=hy+38;
  if(face==='shock')fc+=S(ell(0,my+4,13,17),'#7A2E3A');
  else if(face==='relief'||face==='smile')fc+=S(`M-18 ${my-4}Q0 ${my+18} 18 ${my-4}Z`,'#7A2E3A');
  else if(face==='worry')fc+=Ln(`M-14 ${my+4}Q-6 ${my-2} 0 ${my+3}Q6 ${my+8} 14 ${my+2}`,K.INK,4.5);
  else if(face==='think')fc+=Ln(`M-4 ${my+2}L16 ${my-2}`,K.INK,4.5);
  else fc+=Ln(`M-12 ${my}Q0 ${my+8} 12 ${my}`,K.INK,4.5);
  s+=fc;
  // mãos por cima do rosto (choque/queixo)
  if(pose==='shock')s+=S(circ(P[1][0],P[1][1],23),K.SKIN)+S(circ(P[3][0],P[3][1],23),K.SKIN);
  if(pose==='chin')s+=S(circ(P[3][0],P[3][1],23),K.SKIN);
  return `<g transform="rotate(${(Math.sin(t*1.7)*1.3).toFixed(2)})">${s}</g>`}
// ---------- cenários ----------
const FY=1520;
function room(o={}){let s='';const fy=o.fy||FY;
  s+=F(`M-1200 -900H2300V${fy}H-1200Z`,o.wall||K.WALL);
  let st='';for(let x=-1200;x<2300;x+=84)st+=`M${x} -900h40V${fy}h-40Z`;s+=F(st,o.stripe||K.STRIPE);
  if(ESTILO==='traco'){let d='';let a=77;const r=()=>{a=(a*16807)%2147483647;return a/2147483647};for(let i=0;i<120;i++)d+=`<circle cx="${(-600+r()*2300).toFixed(0)}" cy="${(-600+r()*(fy+500)).toFixed(0)}" r="${(1.5+r()*3).toFixed(1)}" fill="#CFE8DE" opacity="${(.25+r()*.4).toFixed(2)}"/>`;s+=d}
  if(o.window){const {x,y,w,h,night}=o.window;s+=S(rrp(x-14,y-14,w+28,h+28,10),K.FRAMEW)+S(rrp(x,y,w,h,6),night?'#2F4E66':K.SKY);
    if(!night)s+=F(ell(x+w*.3,y+h*.3,46,20),K.WHITE)+F(ell(x+w*.38,y+h*.26,30,20),K.WHITE)+F(`M${x} ${y+h}V${y+h*.72}Q${x+w*.3} ${y+h*.6} ${x+w*.6} ${y+h*.7}Q${x+w*.85} ${y+h*.62} ${x+w} ${y+h*.68}V${y+h}Z`,'#A8CFB4');
    else s+=F(circ(x+w*.7,y+h*.28,34),K.YEL);
    s+=Ln(`M${x+w/2} ${y}V${y+h}M${x} ${y+h/2}H${x+w}`,K.WHITE,12)+Ln(`M${x+w/2} ${y}V${y+h}M${x} ${y+h/2}H${x+w}`,K.INK,3);
    s+=S(rrp(x-70,y-40,w+140,18,9),K.HAIR)+S(`M${x-60} ${y-30}H${x+40}Q${x+20} ${y+h*.5} ${x+60} ${y+h+60}H${x-60}Z`,K.SAL)+S(`M${x+w+60} ${y-30}H${x+w-40}Q${x+w-20} ${y+h*.5} ${x+w-60} ${y+h+60}H${x+w+60}Z`,K.SAL)}
  if(o.clock){const {x,y}=o.clock;s+=S(circ(x,y,62),K.WHITE)+S(circ(x,y,62),'none','stroke-width="9"');for(let i=0;i<12;i++){const a=i*Math.PI/6;s+=F(circ(x+Math.cos(a)*46,y+Math.sin(a)*46,i%3?3:5),K.INK)}
    const tt=(o.t||0)*.6;s+=Ln(`M${x} ${y}L${f1(x+Math.sin(tt)*36)} ${f1(y-Math.cos(tt)*36)}`,K.INK,6)+Ln(`M${x} ${y}L${x+22} ${y+10}`,K.INK,7)+F(circ(x,y,6),K.INK)}
  if(o.frame){const {x,y}=o.frame;s+=S(rrp(x,y,150,190,8),K.WHITE)+S(rrp(x+18,y+18,114,154,4),K.MINT)+S(`M${x+18} ${y+172}L${x+60} ${y+110}L${x+90} ${y+140}L${x+132} ${y+90}V${y+172}Z`,K.TEAL)+F(circ(x+48,y+60,14),K.YEL)}
  if(o.shelf){const {x,y}=o.shelf;s+=S(rrp(x,y,220,22,6),K.WOOD2)+S(`M${x+30} ${y}L${x+38} ${y-70}H${x+92}L${x+100} ${y}Z`,K.SAL)+Ln(`M${x+65} ${y-70}Q${x+40} ${y-130} ${x+20} ${y-150}M${x+65} ${y-70}Q${x+70} ${y-150} ${x+100} ${y-170}M${x+65} ${y-70}Q${x+100} ${y-110} ${x+130} ${y-118}`,K.TEALD,8)+S(rrp(x+140,y-90,50,90,8),K.TEAL)}
  s+=F(`M-1200 ${fy}H2300V3200H-1200Z`,o.floor||K.WOOD);
  let pl='';for(let i=0;i<9;i++)pl+=`M-1200 ${fy+50+i*70}H2300`;s+=Ln(pl,K.WOOD2,5,'stroke-dasharray="60 26"');
  s+=S(`M-1220 ${fy-24}H2320V${fy+6}H-1220Z`,K.WHITE);
  if(o.rug){const {x,w}=o.rug;s+=S(ell(x,fy+150,w,70),K.TEAL)+F(ell(x,fy+150,w-40,46),K.MINT)}
  return s}
function crib(x,fy,inner=''){let s='';const w=520,top=fy-420;
  s+=S(rrp(x-w/2,top,26,420,10),K.WHITE)+S(rrp(x+w/2-26,top,26,420,10),K.WHITE);
  s+=S(rrp(x-w/2+20,fy-250,w-40,40,14),K.MINT);
  s+=inner;
  let b='';for(let i=1;i<9;i++){const bx=x-w/2+i*w/9;b+=S(rrp(bx-7,top+30,14,250,7),K.WHITE)}s+=b;
  s+=S(rrp(x-w/2,top+10,w,30,14),K.WHITE)+S(rrp(x-w/2,fy-150,w,46,14),K.WHITE)+S(rrp(x-w/2+10,fy-110,22,110,8),K.WHITE)+S(rrp(x+w/2-32,fy-110,22,110,8),K.WHITE);
  return s}
function armchair(x,fy,front=''){let s='';
  s+=S(rrp(x-300,fy-760,600,520,120),K.TEALD)+S(rrp(x-250,fy-420,500,200,40),K.TEAL2);
  s+=front;
  s+=S(rrp(x-340,fy-500,130,330,60),K.TEALD)+S(rrp(x+210,fy-500,130,330,60),K.TEALD)+S(rrp(x-330,fy-220,660,90,30),K.TEALD);
  s+=S(rrp(x-300,fy-140,30,140,10),K.HAIR)+S(rrp(x+270,fy-140,30,140,10),K.HAIR);return s}
// ---------- legenda karaokê ----------
const CAP={size:64,y:1330};
function tokens(str){const out=[];str.split(' ').filter(Boolean).forEach(w=>{let alert=false;if(/~/.test(w)){alert=true;w=w.replace(/~/g,'')}out.push({w,alert})});return out}
function chunks(toks){const cs=[];let cur=[];toks.forEach((tk,i)=>{cur.push(i);const left=toks.length-i-1;if(cur.length===3||/[,.?!:]$/.test(tk.w)||(cur.length===2&&left===2&&!/[,.?!:]$/.test(toks[i+1].w)&&false)){cs.push(cur);cur=[]}});if(cur.length)cs.push(cur);
  // evita pedaço de 1 palavra solta no fim
  for(let i=1;i<cs.length;i++)if(cs[i].length===1&&cs[i-1].length===3&&!/[,.?!:]$/.test(toks[cs[i-1][2]].w)){cs[i].unshift(cs[i-1].pop())}
  return cs}
function wordTimes(toks,P,D){const wts=toks.map(tk=>tk.w.replace(/[^\wÀ-ÿ]/g,'').length+1.6+(/[,:]$/.test(tk.w)?2.2:0));const tot=wts.reduce((a,b)=>a+b,0);let c=0;return wts.map(w=>{const t=P+D*.96*c/tot;c+=w;return t})}
function drawCaption(t,sc,tm){let cur=null;
  sc.caps.forEach((str,p)=>{if(tm.P[p]==null)return;const toks=tokens(str),wt=wordTimes(toks,tm.P[p],tm.D[p]);chunks(toks).forEach(ci=>{const cs=wt[ci[0]];if(t>=cs-.02)cur={toks,wt,ci,cs,p}})});
  if(!cur)return '';const {toks,wt,ci,cs}=cur;const size=sc.capSize||CAP.size;const y=sc.capY??CAP.y;
  const ws=ci.map(i=>measure(toks[i].w,size,ESTILO==='papel'?'P':''));const gap=size*.3;const tw=ws.reduce((a,b)=>a+b,0)+gap*(ci.length-1);
  let act=-1;ci.forEach((i,j)=>{if(t>=wt[i]-.02)act=j});
  const k=clamp((t-cs)/.12);let s='';
  if(ESTILO==='papel'){let x=540-tw/2;ci.forEach((i,j)=>{const al=toks[i].alert;const on=j<=act;const col=j===act?(al?'#FF8A6B':'#F7C948'):(al&&on?'#FF8A6B':'#FFFFFF');
      s+=`<text x="${f1(x)}" y="${y}" font-family="Poppins" font-weight="700" font-size="${size}" fill="${col}" stroke="#141B2B" stroke-width="13" stroke-linejoin="round" paint-order="stroke">${toks[i].w}</text>`;x+=ws[j]+gap});
    const sc2=.9+.1*back(k);return `<g opacity="${k}" transform="translate(540 ${y}) scale(${sc2.toFixed(3)}) translate(-540 ${-y+(1-k)*16})">${s}</g>`}
  s+=F(rrp(540-tw/2-30,y-size*1.0+8,tw+60,size*1.5,size*.42),K.INK,'opacity=".14"');
  s+=F(rrp(540-tw/2-30,y-size*1.0,tw+60,size*1.5,size*.42),K.CAPBG);
  let x=540-tw/2;ci.forEach((i,j)=>{const al=toks[i].alert;if(j===act){const pk=clamp((t-wt[i])/.1);s+=F(rrp(x-10,y-size*.86,ws[j]+20,size*1.18,14),al?K.CORAL:K.CAPHI,`opacity="${.6+.4*pk}"`)}
    s+=TX(x,y,toks[i].w,size,(j===act&&al)?K.WHITE:(al?K.CORAL:K.INK),'start');x+=ws[j]+gap});
  const sc2=.9+.1*back(k);return `<g opacity="${k}" transform="translate(540 ${y}) scale(${sc2.toFixed(3)}) translate(-540 ${-y+(1-k)*16})">${s}</g>`}
// ---------- tempo ----------
const LEAD=.08,GAP=.12,TAIL=.22;
let TM=[],DUR=[];
function estDur(str){return str.split(' ').length*.31+.25}
function buildTiming(){TM=SC.map((sc,si)=>{const n=window.NARR&&window.NARR[si];const P=[],D=[];
  if(n){sc.caps.forEach((c,p)=>{P.push(n.t0[String(p)]);D.push((n.d&&n.d[p])||estDur(c))});return {P,D,dur:n.dur}}
  let t=LEAD;sc.caps.forEach(c=>{P.push(t);const d=estDur(c);D.push(d);t+=d+GAP});return {P,D,dur:t-GAP+TAIL+(sc.hold||0)}});DUR=TM.map(x=>Math.round(x.dur*100)/100)}
// ---------- câmera ----------
// keys: [[t, x, y, z, d(trans)]] ; shakes: [[t, amp]] ; kicks: [t,...]
function camAt(t,keys,o={}){let c={x:540,y:960,z:1,r:0};if(keys&&keys.length){c={x:keys[0][1],y:keys[0][2],z:keys[0][3],r:0};
  for(let i=1;i<keys.length;i++){const [kt,x,y,z,d=.22]=keys[i];if(t<kt)break;const k=eio((t-kt)/d);c={x:lerp(c.x,x,k),y:lerp(c.y,y,k),z:lerp(c.z,z,k),r:0}}}
  c.z*=1+(o.push??.018)*t;
  (o.kicks||[]).forEach(kt=>{if(isFinite(kt)&&t>=kt)c.z*=1+.05*Math.exp(-(t-kt)*9)});
  let sx=0,sy=0,sr=0;(o.shakes||[]).forEach(([st,a])=>{if(REC&&isFinite(st))REC.push(['hit',st]);if(t>=st){const e=a*Math.exp(-(t-st)*7);sx+=e*noise(t,1);sy+=e*noise(t,4);sr+=e*.05*noise(t,9)}});
  c.x+=sx;c.y+=sy;c.r+=sr;return c}
// ---------- quadro ----------
let SVG;
function frame(si,t){const sc=SC[si],tm=TM[si];const ctx={t,dur:tm.dur,P:p=>tm.P[p],E:p=>tm.P[p]+tm.D[p],
  w:(p,i)=>{const toks=tokens(sc.caps[p]);return wordTimes(toks,tm.P[p],tm.D[p])[Math.min(i,toks.length-1)]}};
  const world=sc.draw(t,ctx);let cam=sc.cam?sc.cam(t,ctx):{x:540,y:960,z:1,r:0};
  // transições: chicote de entrada e saída
  let ox=0,oy=0,blur=0,zz=1;const WI=.2,WO=.12;const dir=sc.inDir||'R';
  if(si>0&&t<WI){const k=1-eo(t/WI);if(dir==='Z'){zz=1+k*.9;blur=k*14}else{const m=k*900;if(dir==='R')ox=m;else if(dir==='L')ox=-m;else if(dir==='D')oy=m;else oy=-m;blur=k*40}}
  const nx=SC[si+1];if(nx&&t>tm.dur-WO){const k=ei((t-(tm.dur-WO))/WO);const d2=nx.inDir||'R';if(d2==='Z'){zz*=1+k*.5;blur=Math.max(blur,k*10)}else{const m=k*700;if(d2==='R')ox-=m;else if(d2==='L')ox+=m;else if(d2==='D')oy-=m;else oy+=m;blur=Math.max(blur,k*36)}}
  const horiz=(dir==='R'||dir==='L'),bx=(t<WI?(horiz?blur:0):((nx&&['R','L'].includes(nx.inDir||'R'))?blur:0)),by=blur-bx;
  const filt=blur>.5?`filter="url(#mb)"`:'';
  const tr=`translate(${f1(540+ox)} ${f1(960+oy)}) rotate(${(cam.r||0).toFixed(3)}) scale(${(cam.z*zz).toFixed(4)}) translate(${f1(-cam.x)} ${f1(-cam.y)})`;
  let s=`<defs><filter id="mb" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${f1(dir==='Z'?blur:(bx>0?bx:0))} ${f1(dir==='Z'?blur:(by>0?by:0))}"/></filter></defs>`;
  s+=`<rect width="1080" height="1920" fill="${K.WALL}"/>`;
  if(ESTILO==='papel'){s+=`<defs><filter id="cut" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter><radialGradient id="vig" cx="50%" cy="46%" r="75%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#0A0F1C" stop-opacity=".5"/></radialGradient></defs>`;
    s+=`<g ${filt}><g filter="url(#cut)"><g transform="${tr}">${world}</g></g></g>`;
    s+=`<image href="grain.png" x="0" y="0" width="1080" height="1920" style="mix-blend-mode:overlay"/><image href="grain.png" x="0" y="0" width="1080" height="1920" style="mix-blend-mode:soft-light" opacity=".5"/><rect width="1080" height="1920" fill="url(#vig)"/>`}
  else s+=`<g ${filt}><g transform="${tr}">${world}</g></g>`;
  if(sc.overlay)s+=sc.overlay(t,ctx);
  s+=drawCaption(t,sc,tm);
  // flash branco no início de cada cena (o "corte seco" da referência)
  if(si>0&&t<.06)s+=`<rect width="1080" height="1920" fill="#fff" opacity="${(1-t/.06)*.35}"/>`;
  return s}
function seek(si,t){SVG.innerHTML=frame(si,t)}
// eventos de som (tempo absoluto): whoosh no começo de cada cena, pop em cada coisa que pula, tum em cada tremida
function SFX(){const ev=[];let acc=0;SC.forEach((sc,si)=>{if(si>0)ev.push(['whoosh',acc-.08]);REC=[];const tm=TM[si];
  for(let k=0;k<=8;k++){try{frame(si,tm.dur*k/8)}catch(e){}}const seen=new Set();REC.forEach(([ty,tt])=>{const key=ty+Math.round(tt*20);if(!seen.has(key)&&tt>=0&&tt<tm.dur){seen.add(key);ev.push([ty,acc+tt])}});REC=null;acc+=tm.dur});return ev}
function start(){document.body.innerHTML='<svg id="v" xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"></svg>';SVG=document.getElementById('v');buildTiming();window.DUR=DUR;seek(0,0)}
