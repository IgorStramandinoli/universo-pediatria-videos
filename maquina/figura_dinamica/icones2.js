// Peças extras do Estilo Figura Dinâmica (cozinha, alimentação, alergia). Carregar depois do motor_dinamico.js.
Object.assign(IC,{
  honey(){return S('M-52 -30Q-56 70 0 74Q56 70 52 -30Z',K.YEL)+S(rrp(-58,-52,116,26,10),K.SAL2)+F('M-40 10Q0 24 40 10',K.WHITE,'opacity=".35"')+S(rrp(-34,-6,68,40,8),K.CREAM)+TX(0,24,'MEL',24)+Ln('M30 -70L70 -120',K.HAIR,10)+S(ell(76,-128,16,12),K.SAL2)},
  sugar(){return [[-36,10],[30,10],[-3,-46]].map(([x,y])=>S(rrp(x-30,y-30,60,60,8),K.WHITE)+F(circ(x-10,y-10,4),K.STRIPE)+F(circ(x+10,y+8,4),K.STRIPE)).join('')},
  cookie(){return S(circ(0,-14,52),'#9A5A3A')+S(rrp(-56,-6,112,22,10),K.WHITE)+S(circ(0,24,52),'#9A5A3A','opacity=".0"')+S('M-52 28A52 30 0 0 0 52 28Z','#9A5A3A')+[[-20,-30],[16,-36],[0,-12]].map(([x,y])=>F(circ(x,y,5),'#6E3F28')).join('')},
  juice(){return S('M-40 -50H40V70H-40Z',K.SAL)+S('M-40 -50L-20 -70H20L40 -50Z',K.WHITE)+Ln('M14 -70L28 -110',K.INK,8)+S(circ(0,12,26),K.YEL)+F(circ(-8,6,8),K.WHITE,'opacity=".6"')},
  candy(){return S(ell(0,0,46,32),K.PINK)+S('M-46 0L-80 -26L-76 26Z',K.PINK)+S('M46 0L80 -26L76 26Z',K.PINK)+Ln('M-20 -24Q0 0 -16 28M10 -30Q28 0 14 30',K.WHITE,6)},
  salt(noTxt){return S('M-36 -40H36L44 70H-44Z',K.WHITE)+S('M-36 -40Q0 -90 36 -40Z',K.GREY)+[[-10,-62],[0,-70],[10,-62]].map(([x,y])=>F(circ(x,y,4),K.INK)).join('')+(noTxt?'':TX(0,40,'SAL',28))},
  herbs(){return Ln('M0 60V-20M0 10L-36 -30M0 -10L36 -50M0 30L34 -6',K.TEALD,8)+[[-40,-36,-30],[38,-56,30],[36,-10,40],[0,-36,0]].map(([x,y,r])=>S(ell(x,y,22,12),K.GREEN,`transform="rotate(${r} ${x} ${y})"`)).join('')},
  garlic(){return S('M0 -62Q20 -30 46 0Q56 50 0 58Q-56 50 -46 0Q-20 -30 0 -62Z',K.WHITE)+Ln('M0 -30Q-12 20 0 56M0 -30Q14 20 22 52M0 -30Q-14 20 -22 52',K.STRIPE,4)+Ln('M0 -62V-80',K.GREEN,6)},
  onion(){return S('M0 -60Q30 -30 52 10Q56 60 0 62Q-56 60 -52 10Q-30 -30 0 -60Z','#C98BB0')+Ln('M0 -40Q-26 10 -10 58M0 -40Q26 10 10 58',K.WHITE,4,'opacity=".6"')+Ln('M0 -60L-6 -84M0 -60L8 -86',K.GREEN,6)},
  milk(){return IC.drop(K.WHITE)+G('translate(0 22) scale(.32)',IC.heart(K.PINK))},
  plate(){return S(ell(0,20,86,40),K.WHITE)+S(ell(0,14,60,24),K.CREAM)+F(ell(-10,8,40,16),K.SAL)+F(ell(20,12,22,10),K.GREEN)+Ln('M70 -60L40 20',K.GREY,10)+Ln('M64 -72V-52M74 -70L70 -50M84 -66L76 -48',K.GREY,5)},
  blender(){return S('M-40 -70H40L30 30H-30Z',K.SKY,'opacity=".9"')+S(rrp(-46,-86,92,20,8),K.INK)+S(rrp(-48,30,96,50,12),K.GREY)+F(circ(0,56,8),K.WHITE)+Ln('M-14 0L14 -10',K.INK,5)},
  snack(){return S('M-46 -66L46 -66L40 66L-40 66Z',K.CORAL)+Ln('M-46 -66L-36 -56L-26 -66L-16 -56L-6 -66L4 -56L14 -66L24 -56L34 -66L46 -66',K.INK,4)+S(circ(0,4,24),K.YEL)+TX(0,50,'!!!',22,K.WHITE)},
  soda(){return S(rrp(-34,-64,68,128,18),K.RED)+S(rrp(-34,-64,68,18,8),K.GREY)+Ln('M-34 0Q0 -20 34 0',K.WHITE,8)},
  bacteria(){let s='';for(let i=0;i<3;i++){const x=(i-1)*40,y=(i%2)*26-10,r=(i-1)*25;s+=S(rrp(x-16,y-44,32,88,16),K.GREEN,`transform="rotate(${r} ${x} ${y})"`)+F(circ(x,y-12,5),'#4E8E66')+F(circ(x+4,y+14,5),'#4E8E66')}return s},
  tongue(){return S('M-50 -40Q0 -60 50 -40Q60 40 0 64Q-60 40 -50 -40Z',K.PINK)+Ln('M0 -40V30',K.BLUSH,5)+[[-22,-10],[22,-6],[-14,24],[18,28]].map(([x,y])=>F(circ(x,y,5),'#F7C1C9')).join('')},
  swollen(){return S(ell(0,6,64,58),K.SKIN)+S(ell(-24,24,22,18),K.CORAL,'opacity=".55" stroke="none"')+S(ell(24,24,22,18),K.CORAL,'opacity=".55" stroke="none"')+Ln('M-30 -8H-12M12 -8H30',K.INK,5)+S(ell(0,34,12,8),'#7A2E3A')},
  itch(){return IC.spots()+Ln('M62 -40l14 -10M70 -20l18 -4M64 0l16 6',K.INK,5)},
  spoon(){return Ln('M0 0L70 -40',K.GREY,9)+S(ell(86,-50,20,13),K.GREY,'transform="rotate(-30 86 -50)"')},
  bowl(food=K.SAL){return S('M-70 -10Q-66 50 0 54Q66 50 70 -10Z',K.SKY)+S(ell(0,-10,70,16),food)}
});
function kitchen(o={}){let s=room(Object.assign({window:{x:390,y:300,w:300,h:300}},o));const fy=o.fy||FY;
  s+=S(rrp(-400,fy-420,1880,400,0),K.WOOD2)+S(rrp(-420,fy-440,1920,34,10),K.CREAM);
  for(let x=-380;x<1500;x+=220)s+=S(rrp(x,fy-390,200,360,10),K.WOOD)+S(rrp(x+150,fy-260,14,60,7),K.CREAM);
  s+=S(rrp(860,fy-560,70,120,12),K.MINT)+S(rrp(950,fy-530,60,90,12),K.SAL)+S(rrp(120,fy-540,90,100,16),K.YEL)+G(`translate(215 ${fy-490}) scale(.5)`,IC.herbs());
  return s}
function highChair(x,fy,baby='',tray=''){let s='';const sy=fy-520;
  s+=Ln(`M${x-120} ${fy}L${x-60} ${sy}M${x+120} ${fy}L${x+60} ${sy}`,K.INK,26)+Ln(`M${x-120} ${fy}L${x-60} ${sy}M${x+120} ${fy}L${x+60} ${sy}`,K.CREAM,16);
  s+=S(rrp(x-130,sy-330,260,340,60),K.CREAM)+S(rrp(x-110,sy-300,220,300,50),K.SAL);
  s+=baby;
  s+=S(rrp(x-190,sy-70,380,56,24),K.CREAM)+tray;return s}
if(typeof tickCam==='undefined')var tickCam=(keys,o)=>(t,c)=>camAt(t,keys(c),o?o(c):{});
Object.assign(IC,{
  snow(){let s='';for(let i=0;i<3;i++){const a=i*60;s+=Ln(`M0 -60V60M-10 -48L0 -36L10 -48M-10 48L0 36L10 48`,K.SKY,10,`transform="rotate(${a})"`)}return Ln('M0 -60V60',K.INK,1,'opacity="0"')+s+S(circ(0,0,12),K.WHITE)},
  sun(){let s='';for(let i=0;i<8;i++){const a=i*Math.PI/4;s+=Ln(`M${f1(Math.cos(a)*52)} ${f1(Math.sin(a)*52)}L${f1(Math.cos(a)*72)} ${f1(Math.sin(a)*72)}`,K.SAL,10)}return s+S(circ(0,0,40),K.YEL)},
  phone(){return S(rrp(-40,-70,80,140,16),K.NAVY)+S(rrp(-32,-56,64,104,8),K.SKY)+F(circ(0,58,5),K.WHITE)},
  door(open=0){return S(rrp(-70,-130,140,260,8),K.WOOD2)+S(`M-60 -120L${f1(-60+100*(1-open*.6))} ${f1(-120+open*10)}V${f1(120-open*10)}L-60 120Z`,K.WOOD)+F(circ(-60+100*(1-open*.6)-16,0,8),K.YEL)},
  battery(level=1){const c=level>.5?K.GREEN:level>.2?K.YEL:K.CORAL;return S(rrp(-70,-36,140,72,12),K.WHITE)+S(rrp(70,-14,14,28,4),K.WHITE)+F(rrp(-60,-26,Math.max(4,120*level),52,6),c)},
  digital(txt='3:00'){return S(rrp(-120,-60,240,120,20),K.NAVY)+TX(0,26,txt,72,K.CORAL)},
  voiceLow(){return S('M-60 -24H-30L0 -52V52L-30 24H-60Z',K.SKY)+Ln('M20 -16Q34 0 20 16',K.INK,6)},
  breath(){return S(circ(0,0,56),K.MINT)+Ln('M-30 0Q-15 -18 0 0Q15 18 30 0',K.TEAL,8)},
  timer(p=0){return S(circ(0,0,70),K.WHITE)+`<path d="M0 0L0 -60A60 60 0 ${p>.5?1:0} 1 ${f1(Math.sin(p*6.283)*60)} ${f1(-Math.cos(p*6.283)*60)}Z" fill="${K.MINT}"/>`+S(rrp(-12,-92,24,18,6),K.GREY)+Ln(`M0 0L${f1(Math.sin(p*6.283)*50)} ${f1(-Math.cos(p*6.283)*50)}`,K.INK,6)},
  shield(){return S('M0 -96L84 -66Q84 48 0 100Q-84 48 -84 -66Z',K.MINT)},
  cloud(){return S('M-90 30Q-120 30 -110 0Q-110 -40 -60 -40Q-40 -80 10 -70Q60 -90 80 -40Q120 -40 112 0Q120 30 90 30Z',K.GREY)}
});
function nightTint(){return `<rect x="-1200" y="-900" width="3500" height="4100" fill="#0B1222" opacity=".38"/>`}
function momHead(r=60){return S(circ(0,-r*1.15,r*.5),K.HAIR)+S(circ(0,0,r),K.SKIN)+S(`M${-r*1.05} ${r*.08}Q${-r*1.15} ${-r*1.12} 0 ${-r*1.15}Q${r*1.15} ${-r*1.12} ${r*1.05} ${r*.08}Q${r*.9} ${-r*.5} ${r*.4} ${-r*.6}Q0 ${-r*.4} ${-r*.58} ${-r*.66}Q${-r*.9} ${-r*.4} ${-r*1.05} ${r*.08}Z`,K.HAIR)+F(circ(-r*.35,r*.06,r*.09),K.INK)+F(circ(r*.35,r*.06,r*.09),K.INK)+Ln(`M${-r*.18} ${r*.42}Q0 ${r*.56} ${r*.18} ${r*.42}`,K.INK,4)}
Object.assign(IC,{
  towel(){return S(rrp(-70,-60,140,120,14),K.SAL)+Ln('M-70 30H70',K.WHITE,10)+Ln('M-70 44H70',K.SAL2,6)},
  onesie(){return S('M-40 -60H40L70 -30L50 -10L40 -20V60Q0 70 -40 60V-20L-50 -10L-70 -30Z',K.MINT)+F(ell(0,-58,16,8),K.WHITE)},
  ruler(lv=0){let s=S(rrp(-30,-110,60,220,8),K.YEL);for(let i=0;i<10;i++)s+=Ln(`M-30 ${-90+i*20}H${i%2?-14:0}`,K.INK,4);return s},
  mute(){return IC.voiceLow()+Ln('M20 -24L52 24M52 -24L20 24',K.CORAL,9)},
  neckFloat(){return S(circ(0,0,62),K.YEL)+S(circ(0,0,30),K.CREAM)+Ln('M-62 0H-30M30 0H62',K.SAL,10)},
  cushion(){return S('M-80 20Q-80 -40 -20 -40Q40 -50 80 -10Q90 40 30 50H-50Q-80 50 -80 20Z',K.PINK)+Ln('M-50 0Q0 -20 50 0',K.WHITE,6)},
  bucket(){return S('M-56 -40H56L44 70H-44Z',K.TEAL)+S(ell(0,-40,56,14),K.SKY)+Ln('M-56 -40Q0 -110 56 -40',K.INK,6)},
  basin(){return S('M-90 -10Q-80 50 0 54Q80 50 90 -10Z',K.SAL)+S(ell(0,-10,90,20),K.SKY)},
  tub(){return S('M-200 -60Q-190 80 0 90Q190 80 200 -60Z',K.WHITE)+S(rrp(-210,-76,420,30,14),K.WHITE)}
});
function bathroom(o={}){let s=room(Object.assign({wall:K.SKY,stripe:'rgba(255,255,255,.25)'},o));const fy=o.fy||FY;
  let g='';for(let y=fy-640;y<fy;y+=80)g+=`M-1200 ${y}H2300`;for(let x=-1200;x<2300;x+=80)g+=`M${x} ${fy-640}V${fy}`;s+=F(`M-1200 ${fy-640}H2300V${fy}H-1200Z`,K.WHITE,'opacity=".55"')+Ln(g,K.STRIPE,3);
  s+=S(rrp(860,500,180,14,7),K.GREY)+G('translate(950 580) scale(.9)',IC.towel());return s}
function tubStand(x,fy,baby='',water=.5,t=0){let s='';const ty=fy-430;
  s+=Ln(`M${x-150} ${fy}L${x-110} ${ty+40}M${x+150} ${fy}L${x+110} ${ty+40}`,K.INK,22)+Ln(`M${x-150} ${fy}L${x-110} ${ty+40}M${x+150} ${fy}L${x+110} ${ty+40}`,K.GREY,12);
  s+=S(`M${x-200} ${ty-60}Q${x-190} ${ty+80} ${x} ${ty+90}Q${x+190} ${ty+80} ${x+200} ${ty-60}Z`,K.WHITE);
  s+=baby;
  const wy=ty+40-water*120;s+=F(`M${x-185} ${wy}Q${x-90} ${f1(wy-10+Math.sin(t*3)*6)} ${x} ${wy}Q${x+90} ${f1(wy+10-Math.sin(t*3)*6)} ${x+185} ${wy}L${x+170} ${ty+60}Q${x} ${ty+86} ${x-170} ${ty+60}Z`,K.SKY,'opacity=".8"');
  for(let i=0;i<5;i++){const p=(t*.4+i/5)%1;s+=S(circ(x-150+i*70,wy-10-p*60,8+i%3*3),K.WHITE,`opacity="${1-p}" stroke-width="3"`)}
  s+=S(rrp(x-210,ty-76,420,30,14),K.WHITE);return s}
