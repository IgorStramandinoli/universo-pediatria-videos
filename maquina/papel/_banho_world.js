// ---------- world: banheiro ----------
const WATER='#9ED6E8',TILE='#DCEFF0',TILE2='#C9E3E6',TUB='#F7FAFB',TUB2='#D9E6EA',DUCK='#F7D154';
let world='';
world+=P(rR(-400,-400,1880,1560,0,1),TILE);
{let g='';for(let x=-400;x<1480;x+=96)g+=`M${x} -400 L${x} 1160 `;for(let y=-400;y<1160;y+=96)g+=`M-400 ${y} L1480 ${y} `;world+=`<path d="${g}" stroke="${TILE2}" stroke-width="5" fill="none"/>`}
world+=P(rR(-400,1150,1880,900,0,1.2),FLOOR);{let g='';for(let x=-400;x<1480;x+=120)g+=`M${x} 1150 L${x} 1920 `;for(let y=1150;y<1920;y+=120)g+=`M-400 ${y} L1480 ${y} `;world+=`<path d="${g}" stroke="${PLANK}" stroke-width="4" fill="none" opacity=".6"/>`}
// espelho e luminária
world+=C(rR(250,360,440,360,24,1.2),FRAME)+P(rR(272,382,396,316,16,1),'#E8F4F7')+L('M320 430 L400 400 M330 480 L450 430','#FFFFFF',10,'opacity=".7"');
world+=G('glowB',`<circle cx="470" cy="330" r="420" fill="url(#warm)"/>`,'opacity=".6"');
// porta
world+=doorSet();
// gancho e toalha
world+=C(rR(830,560,70,22,8,.5),'#9AA6A6')+G('towel',C(rR(800,575,130,250,14,1),'#F09B78')+L('M800 640 L930 640 M800 760 L930 760','#FFFDF6',8),'opacity="0"');
// bancada
world+=C(rR(110,1040,760,52,10,1),'#F2ECE1')+C(rR(140,1092,700,400,10,1.2),WOOD)+L('M490 1110 L490 1470','#7A5236',5)+L('M462 1250 L462 1320 M518 1250 L518 1320','#C9A86A',8);
// banheira do bebê com o Tutu
world+=G('tub',
  C('M175 975 Q190 1085 470 1092 Q750 1085 765 975 Z',TUB,'',1)+P(rE(470,975,292,78,1.2),TUB2)+
  G('tbBody',C(rE(470,985,92,78,.8),BSKIN,'',.8)+G('tbArmL',L('M395 960 Q350 975 330 1000',BSKIN,30)+C(rC(326,1004,18,.4),BSKIN,'',.4))+G('tbArmR',L('M545 960 Q590 975 612 995',BSKIN,30)+C(rC(616,998,18,.4),BSKIN,'',.4))+babyHead('tb',470,868,64))+
  `<path d="M180 975 Q190 1080 470 1088 Q750 1080 760 975 Q620 1010 470 1006 Q320 1010 180 975 Z" fill="${WATER}" opacity=".85"/>`+
  `<ellipse cx="470" cy="975" rx="285" ry="34" fill="${WATER}" opacity=".9"/>`+
  G('ripple',L('M260 968 q20 -8 40 0 q20 8 40 0 M600 972 q20 -8 40 0 q20 8 40 0','#FFFFFF',4,'opacity=".8"'))+
  G('duck',C(rE(668,960,38,24,.6),DUCK,'',.6)+C(rC(690,934,18,.5),DUCK,'',.5)+P('M706 932 l18 4 l-18 6 Z','#F09B78')+P(rC(694,930,3,.2),INK))+
  C('M175 975 Q470 1015 765 975 Q760 990 750 995 Q470 1035 190 995 Q180 990 175 975 Z',TUB,'',.8));
// marca da cintura e termômetro (aparecem nas cenas)
world+=G('waist',L('M150 960 L790 960',CORAL,6,'stroke-dasharray="18 12"'),'opacity="0"');
world+=G('thermo',C(rR(700,880,28,120,14,.6),'#FFFFFF','',.6)+P(rR(708,940,12,52,6,.3),CORAL)+C(rC(714,1004,22,.5),CORAL,'',.5),'opacity="0"');
// balde e bacia no chão
world+=G('bkt',C('M110 1330 L250 1330 L232 1470 L128 1470 Z','#7EC3AC','',.8)+L('M115 1330 Q180 1250 245 1330','#5A6B6E',6)+P(rE(180,1330,70,14,.4),WATER)+
  C('M300 1420 Q300 1480 400 1480 Q500 1480 500 1420 Z','#F09B78','',.8)+P(rE(400,1420,100,18,.4),WATER),'opacity="0"');
world+=G('momStand',adult('ms',{pose:'down'}));
world+=G('momDoor',adult('md',{pose:'down'}));
world+=G('qm','');world+=G('thoughts','');
