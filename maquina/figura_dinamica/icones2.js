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
