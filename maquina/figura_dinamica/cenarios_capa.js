// ===== Cenários das capas (regra do Igor, 16/12/2026): o fundo muda conforme o tema =====
// Uma função por lugar. Coordenadas de tela (1080x1920), sem zoom de câmera. O título ocupa y 950-1250;
// o recorte da grade do perfil vai de y 240 a 1680. Uso em capas.py: draw="CN.cozinha(t)+CN.mae(...)".
const CN=(()=>{
const R=(x,y,w,h,r,f,ex='')=>S(rrp(x,y,w,h,r||.1),f,ex), C=(x,y,r,f,ex='')=>S(circ(x,y,r),f,ex), E=(x,y,a,b,f,ex='')=>S(ell(x,y,a,b),f,ex);
const at=(x,y,s,inner,rot=0)=>G(`translate(${x} ${y}) rotate(${rot}) scale(${s})`,inner);
const all='M-200 -200H1280V2120H-200Z', cor=c=>F(all,c), veu=(c,o)=>F(all,c,`opacity="${o}"`);
const brilho=(x,y,r,c,o=.5)=>{const id='gl'+Math.round(x)+Math.round(y);return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`};
// ---------- papéis de parede e pisos ----------
const listras=(c,w=70,y1=1500)=>{let d='';for(let x=-200;x<1280;x+=w*2)d+=`M${x} -200h${w}V${y1}h${-w}Z`;return F(d,c)};
const grade=(c,fn,gx=150,gy=150,y1=1480)=>{let s='';let k=0;for(let y=60;y<y1;y+=gy,k++)for(let x=-40+(k%2)*gx/2;x<1150;x+=gx)s+=fn(x,y,c);return s};
const bolinhas=c=>grade(c,(x,y,c)=>F(circ(x,y,15),c),130,110);
const estrelas=c=>grade(c,(x,y,c)=>{let d='';for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?10:24;d+=(i?'L':'M')+f1(x+Math.cos(a)*r)+' '+f1(y+Math.sin(a)*r)}return F(d+'Z',c)},190,150);
const flores=(c,c2)=>grade(c,(x,y,c)=>[0,1,2,3,4].map(i=>F(circ(x+Math.cos(i*1.257)*17,y+Math.sin(i*1.257)*17,12),c)).join('')+F(circ(x,y,9),c2),170,150);
const nuvens=c=>grade(c,(x,y,c)=>F(ell(x,y,44,20),c)+F(ell(x-10,y-16,24,20),c)+F(ell(x+18,y-10,20,16),c),250,190);
const azulejo=(c,l,y0,y1,s=90)=>{let d='';for(let y=y0;y<=y1;y+=s)d+=`M-200 ${y}H1280`;for(let x=-180;x<1280;x+=s)d+=`M${x} ${y0}V${y1}`;return F(`M-200 ${y0}H1280V${y1}H-200Z`,c)+Ln(d,l,5)};
const chao=(y,c,c2,tipo='tabua')=>{let d='';if(tipo==='tabua')for(let i=1;i<7;i++)d+=`M-200 ${y+i*75}H1280`;
  if(tipo==='piso'){for(let i=1;i<6;i++)d+=`M-200 ${y+i*90}H1280`;for(let x=-900;x<2000;x+=170)d+=`M${540+(x-540)*.55} ${y}L${x} 2100`}
  return F(`M-200 ${y}H1280V2120H-200Z`,c)+Ln(d,c2,6)+(tipo==='grama'?'':R(-220,y-26,1520,32,0,'#FBF6EC'))};
// ---------- peças ----------
const ceu={dia:['#9FD3EA','#8CC79A'],tarde:['#F2A36B','#7A4B7E'],noite:['#1C2752','#141C3C'],quente:['#4A2A63','#2C1B45']};
const janela=(x,y,w,h,k='dia',cort='#E8836B')=>{const [a,b]=ceu[k];let s=R(x-18,y-18,w+36,h+36,10,'#FFFDF6')+F(rrp(x,y,w,h,4),a);
  if(k==='dia')s+=F(ell(x+w*.3,y+h*.28,w*.16,h*.06),'#fff')+F(ell(x+w*.4,y+h*.24,w*.12,h*.07),'#fff')+F(circ(x+w*.78,y+h*.22,w*.09),'#FFD75E');
  if(k==='tarde')s+=F(circ(x+w*.5,y+h*.62,w*.2),'#FFD75E')+F(rrp(x,y,w,h*.3,2),'#C96A7A','opacity=".45"');
  if(k==='noite'||k==='quente')s+=F(circ(x+w*.68,y+h*.27,w*.14),'#FFE08A')+[[.2,.2],[.35,.42],[.85,.55],[.15,.6],[.5,.13]].map(p=>F(circ(x+w*p[0],y+h*p[1],5),'#FFF3C4')).join('');
  s+=F(`M${x} ${y+h}V${y+h*.75}Q${x+w*.3} ${y+h*.62} ${x+w*.6} ${y+h*.74}Q${x+w*.85} ${y+h*.66} ${x+w} ${y+h*.72}V${y+h}Z`,b);
  s+=Ln(`M${x+w/2} ${y}V${y+h}M${x} ${y+h/2}H${x+w}`,'#FFFDF6',14);
  if(cort)s+=R(x-90,y-64,w+180,22,11,'#7A4E36')+S(`M${x-80} ${y-46}H${x+50}Q${x+24} ${y+h*.5} ${x-10} ${y+h+70}H${x-80}Z`,cort)+S(`M${x+w+80} ${y-46}H${x+w-50}Q${x+w-24} ${y+h*.5} ${x+w+10} ${y+h+70}H${x+w+80}Z`,cort);
  return s};
const quadro=(x,y,w,h,f,inner='')=>R(x,y,w,h,8,'#7A4E36')+R(x+14,y+14,w-28,h-28,4,f)+at(x+w/2,y+h/2,1,inner);
const vaso=(x,y,s=1,c='#C8674B')=>at(x,y,s,['M0 -60Q-90 -150 -120 -250','M0 -60Q-40 -200 -30 -320','M0 -60Q50 -190 70 -290','M0 -60Q90 -130 140 -200'].map(d=>Ln(d,'#3F7F5A',12)).join('')+[[-120,-250,-35],[-30,-320,-5],[70,-290,18],[140,-200,48],[-80,-180,-40],[45,-210,15]].map(([a,b,r])=>S(ell(a,b,26,58),'#5BA272',`transform="rotate(${r} ${a} ${b})"`)).join('')+S('M-70 -80H70L52 60H-52Z',c)+R(-80,-96,160,34,10,c));
const abajur=(x,y,s=1,luz=true)=>(luz?brilho(x,y-240*s,430*s,'#FFD27A',.75):'')+at(x,y,s,R(-10,-200,20,190,6,'#7A4E36')+E(0,-6,60,16,'#7A4E36')+S('M-90 -190L-56 -330H56L90 -190Z','#FFE3A0'));
const movel=(x,y,w,h,c,c2,n=2)=>{let s=R(x,y,w,h,12,c);for(let i=0;i<n;i++){const hh=(h-30)/n;s+=R(x+18,y+16+i*hh,w-36,hh-14,8,c2)+C(x+w/2,y+16+i*hh+hh/2-8,9,'#FFF3D6')}return s};
const berco=(x,y,s,inner,c='#FFFDF6',len='#F0B8C0')=>at(x,y,s,[...Array(9)].map((_,i)=>R(-262+i*62,-450,16,260,8,c,'opacity=".55"')).join('')+R(-330,-470,660,28,14,c)+R(-330,-470,30,470,10,c)+R(300,-470,30,470,10,c)+R(-310,-230,620,60,20,len)+inner+[...Array(9)].map((_,i)=>R(-262+i*62,-190,18,120,8,c)).join('')+R(-330,-215,660,36,16,c)+R(-330,-110,660,50,16,c));
const mobile=(x,y,s=1)=>at(x,y,s,Ln('M0 -300V-60M-150 -60H150M-150 -60V30M-50 -60V80M50 -60V30M150 -60V80','#7A4E36',8)+S('M-150 6l14 30h32l-26 20l10 32l-30 -18l-30 18l10 -32l-26 -20h32Z','#FFD75E')+C(-50,110,32,'#E8836B')+G('translate(50 60) scale(.5)',IC.heart('#EC7F92'))+S('M176 60a44 44 0 1 0 0 80a34 34 0 1 1 0 -80Z','#8FC7E8'));
const trocador=(x,y,w,c='#FFFDF6',c2='#E9D8C0',col='#8FD0C0')=>R(x,y,w,640,14,c)+[60,250,440].map(k=>R(x+24,y+k,w/2-36,170,10,c2)+R(x+w/2+12,y+k,w/2-36,170,10,c2)).join('')+[[.25,145],[.75,145],[.25,335],[.75,335],[.25,525],[.75,525]].map(p=>C(x+w*p[0],y+p[1],11,'#C8674B')).join('')+R(x-22,y-40,w+44,84,38,col);
// ---------- personagens ----------
const ins=(g,add)=>g.replace(/<\/g>$/,add+'</g>');
// mãe com o bebê no colo: redesenha a cabeça do bebê por cima do braço (no motor o braço tapa o rosto)
const mae=(x,y,s,o={})=>{o=Object.assign({t:.9,pose:'hold',face:'worry'},o);let g=mom(o);
  if(o.pose==='hold')g=ins(g,babyHead((o.bx??-10)-96,(o.by??-575)-70,o.br||62,o.bface||'calm',o.t,{flush:o.bflush}));return at(x,y,s,g)};
const avo=(x,y,s,o={})=>{const k=[K.HAIR,K.HAIR2,K.SWEAT,K.SWEAT2];K.HAIR='#E3E4E6';K.HAIR2='#8E9599';K.SWEAT='#D9768A';K.SWEAT2='#BF5F73';
  o=Object.assign({t:.9,pose:'hold',face:'think'},o);let g=mom(o);const ey=-770+Math.sin(o.t*2.2)*2.5+4;
  g=ins(g,C(-27,ey,22,'none','stroke-width="6"')+C(27,ey,22,'none','stroke-width="6"')+Ln(`M-5 ${ey}H5`,K.INK,6));[K.HAIR,K.HAIR2,K.SWEAT,K.SWEAT2]=k;
  if(o.pose==='hold')g=ins(g,babyHead((o.bx??-10)-96,(o.by??-575)-70,62,o.bface||'calm',o.t,{flush:o.bflush}));return at(x,y,s,g)};
const bebe=(x,y,s,o={})=>at(x,y,s,babySit(Object.assign({t:.9,face:'calm'},o)));
// bebê de barriga para cima no trocador, de fralda; coto: mostra o coto umbilical
const deitado=(x,y,s,o={})=>at(x,y,s,limb('M-120 -40Q-100 -120 -50 -150',44,K.SKIN)+C(-46,-156,26,K.SKIN)+limb('M120 0Q190 -90 250 -30',56,K.SKIN)+E(268,-24,24,38,K.SKIN)+S('M-170 40Q-190 -70 -60 -86Q60 -100 130 -60Q170 -20 140 44Z',K.SKIN)+limb('M120 20Q200 -30 236 40',56,K.SKIN)+E(252,46,24,36,K.SKIN)
  +(o.verm?F(ell(150,-10,60,50),'#E8604C','opacity=".6"'):'')+S('M40 -90Q110 -86 148 -44Q168 0 150 46H70Q30 0 40 -90Z','#FFFDF6')+R(66,-76,60,24,8,'#8FC7E8','transform="rotate(16 90 -64)"')
  +(o.coto?R(-26,-128,30,44,12,'#7A4A30')+R(-38,-116,54,18,6,'#5AA9D6'):'')+babyHead(-240,-40,100,o.face||'calm',.9,{flush:o.flush}));
// bebê de barriga para cima, de macacão, sem coberta nem travesseiro (sono seguro)
const dorme=(x,y,s,o={})=>{const m=o.mac||'#8FD0C0',m2=o.mac2||'#6DB8A6';return at(x,y,s,limb('M-110 -40Q-120 -110 -70 -140',44,m)+C(-62,-148,24,K.SKIN)+limb('M110 -10Q180 -90 240 -20',56,m)+S('M-160 30Q-180 -66 -60 -80Q60 -92 130 -54Q170 -16 140 34Z',m)+limb('M110 14Q180 -34 226 30',56,m)+Ln('M-40 -78Q-20 -20 -30 30',m2,6)+[-50,-22].map(v=>F(circ(-16,v,6),'#FFFDF6')).join('')+babyHead(-230,-36,96,o.face||'sleep',.9,{flush:o.flush}))};
// braço do adulto com a mão no bebê (no trocador, sempre uma mão nele)
const braco=(x1,y1,x2,y2,x3,y3,c)=>limb(`M${x1} ${y1}Q${x2} ${y2} ${x3} ${y3}`,66,c)+C(x3,y3,35,K.SKIN);
const cadeirao=(x,y,s,o={})=>at(x,y,s,highChair(0,0,G('translate(0 -520) scale(.95)',babySit(Object.assign({t:.9},o))),G('translate(-60 -580) scale(.95)',o.prato||IC.bowl(o.food||'#E8914F'))));
const cadeira=(x,y,s,c='#E8836B')=>at(x,y,s,R(-150,-640,300,330,50,c)+R(-170,-340,340,70,24,c)+R(-150,-280,26,280,8,'#7A4E36')+R(124,-280,26,280,8,'#7A4E36'));
const selo=(x,y,icon,r=105,c='#FFFDF6')=>F(circ(x+5,y+9,r),'#0E1526','opacity=".28"')+C(x,y,r,c)+at(x,y,r/100,icon);
const balao=(x,y,r,txt,c='#FFD75E')=>at(x,y,1,spiky(r,.9,txt,c));
// ---------- lugares ----------
const cozinha=(o={})=>{let s=cor(o.wall||'#F6E7C6')+azulejo(o.az||'#FFFDF6',o.rej||'#BFE0CF',560,1120,94);const a=o.arm||'#58A47F',b=o.arm2||'#7CC09C';
  s+=R(-40,120,330,380,12,a)+R(-16,146,136,328,8,b)+R(134,146,136,328,8,b)+C(104,400,11,'#FFF3D6')+C(150,400,11,'#FFF3D6');
  s+=R(800,120,330,380,12,a)+R(824,146,136,328,8,b)+C(944,400,11,'#FFF3D6')+R(974,146,136,328,8,b);
  s+=janela(420,180,250,290,'dia',null)+R(-60,1090,1200,40,8,'#FFFDF6')+R(-60,1130,1200,440,0,a);for(let i=0;i<5;i++)s+=R(-40+i*236,1156,212,380,10,b)+R(150+i*236,1300,14,80,7,'#FFF3D6');
  s+=R(850,960,150,130,16,'#D9573F')+R(830,950,190,24,10,'#B9452F')+C(925,940,14,'#B9452F');
  return s+chao(1570,'#E6C9A0','#CFAB7C','piso')};
const jantar=(o={})=>{let s=cor('#E2703F')+listras('#D9622F',46,1500)+quadro(720,260,260,220,'#FFE9C2',at(0,0,1,IC.herbs()));
  s+=Ln('M540 -50V170','#3B2418',10)+brilho(540,330,420,'#FFE08A',.7)+S('M400 300Q420 160 540 160Q660 160 680 300Z','#2F7F86')+E(540,302,140,18,'#FFE9A8');
  s+=chao(1480,'#8A4B2E','#743C23');return s};
const salaSofa=(o={})=>{let s=cor('#F3D9B8')+listras('#EFD0A8',60,1500)+janela(90,250,270,340,'dia','#D9573F');
  s+=quadro(760,250,220,270,'#8FC7E8',S('M-96 110L-30 -10L20 60L60 10L96 110Z','#5BA272'))+vaso(965,1130,1.15,'#E2703F')+abajur(130,1180,1.2);
  s+=chao(1500,'#B98058','#A06C46')+E(540,1700,620,110,'#D9573F')+E(540,1700,520,80,'#F2A36B');
  s+=R(60,860,960,520,90,'#1F8A8C')+R(130,1180,820,260,50,'#2BA3A3')+R(10,1060,190,460,80,'#187476')+R(880,1060,190,460,80,'#187476')+R(160,1000,190,190,40,'#FFD75E','transform="rotate(-10 255 1095)"');return s};
const salaTV=(o={})=>{let s=cor('#3B2F63')+listras('#443773',70,1500)+brilho(700,560,760,'#59D0F0',.65);
  s+=R(380,260,640,440,26,'#15182B')+F(rrp(404,284,592,392,12),'#59C9EE')+F('M404 676V560Q520 480 640 560Q780 470 996 570V676Z','#7BD36B')+C(890,370,46,'#FFE04D');
  s+=at(640,490,1,E(0,30,110,96,'#F28BB2')+C(-76,-60,38,'#F28BB2')+C(76,-60,38,'#F28BB2')+F(circ(-36,10,12),'#15182B')+F(circ(36,10,12),'#15182B')+S('M-40 50Q0 96 40 50Z','#7A2E3A'));
  s+=R(330,760,740,170,14,'#8A5A3C')+R(354,784,330,122,8,'#A9714B')+R(706,784,340,122,8,'#A9714B');
  s+=chao(1330,'#5B3B5E','#4C2F50')+E(540,1640,600,200,'#E8836B')+E(540,1640,500,160,'#F6B08E');return s};
const salaVo=(o={})=>{let s=cor('#7F9A4F')+flores('#97B164','#F3D06B');
  s+=quadro(80,260,230,280,'#FFF3D6',at(0,10,1,momHead(62)))+quadro(800,230,200,200,'#F6C6B0',at(0,0,.9,babyHead(0,0,62,'smile',.9)))+quadro(830,470,220,160,'#BFE0E8',at(0,0,.8,IC.heart('#D9573F')));
  s+=R(60,740,250,480,14,'#7A4527')+R(82,764,206,200,8,'#FFE9C2')+Ln('M185 864V800M185 864L220 890','#3B2418',10)+C(185,864,92,'none','stroke-width="8"')+R(150,1010,70,170,10,'#FFE9C2')+C(185,1130,28,'#FFC93C');
  s+=chao(1500,'#8A5535','#754527')+S('M240 1500V980Q240 800 420 800H760Q940 800 940 980V1500Z','#B5483E')+R(170,1220,180,340,70,'#9C3B33')+R(830,1220,180,340,70,'#9C3B33')+[0,1,2,3,4].map(i=>S(`M${400+i*70} 800a35 40 0 0 0 70 0Z`,'#FFFDF6')).join('');return s};
const quartoBebe=(o={})=>{let s=cor(o.wall||'#F4B9BE')+(o.pad||nuvens)(o.pc||'#FBD3D4')+janela(80,270,250,320,o.hora||'dia',o.cort||'#FFFDF6');
  return s+chao(1500,o.piso||'#E3B98D',o.piso2||'#CE9F70')+E(540,1720,560,130,o.tap||'#8FD0C0')+E(540,1720,450,94,o.tap2||'#C5E8DE')};
const quartoNoite=(o={})=>{let s=cor('#26305F')+estrelas('#33407A')+janela(650,240,320,400,'noite','#4B5AA6')+brilho(810,360,420,'#FFE7A0',.4);
  return s+chao(1500,'#3A3158','#2F2749')};
const quartoCasal=(o={})=>{const c=Object.assign({wall:'#8C4A7C',pc:'#995688',col:'#F2A36B',hora:'tarde',cort:'#F3C6A0',lua:false},o);let s=cor(c.wall)+listras(c.pc,90,1500)+janela(c.jx||90,250,300,380,c.hora,c.cort);
  s+=chao(1560,c.piso||'#6B3F52',c.piso2||'#5A3344');
  s+=R(40,860,1000,560,50,c.cab||'#5E2F3F')+R(130,960,330,180,60,'#FFFDF6')+R(620,960,330,180,60,'#FFFDF6')+S('M10 1180Q540 1110 1070 1180V1660H10Z',c.col)+S('M10 1180Q540 1110 1070 1180V1290Q540 1220 10 1290Z','#FFFDF6');return s};
const trocadorLugar=(o={})=>{let s=cor(o.wall||'#A9DCC3')+(o.pad||bolinhas)(o.pc||'#C3EAD6');
  s+=at(o.px||0,0,1,R(610,330,420,30,8,'#B98058')+[0,1,2].map(i=>R(640,284-i*46,150,44,14,'#FFFDF6')).join('')+at(880,272,.75,IC.bottle())+at(980,290,.6,IC.cushion()));
  return s+chao(1640,o.piso||'#D9A876',o.piso2||'#C39160')};
const banheiro=(o={})=>{let s=cor('#4DB6D6')+azulejo('#E9F8FB','#9AD5E4',620,1560,104)+R(-60,596,1200,34,8,'#FFFDF6');
  s+=R(90,170,290,360,140,'#FFFDF6')+F(rrp(116,196,238,308,118),'#BFEAF5')+Ln('M160 420L270 260M220 440L310 320','#FFFFFF',14);
  s+=R(690,330,330,20,8,'#8A97A5')+S('M730 340H900V640Q815 660 730 640Z','#FF9F5A')+Ln('M730 590H900','#FFFDF6',16)+at(975,450,.9,IC.sun?'':'');
  return s+chao(1560,'#2F86A6','#27728E','piso')};
const posto=(o={})=>{let s=cor('#E4F4EF')+F('M-200 900H1280V1500H-200Z','#57BFA8')+R(-60,880,1200,34,0,'#FFFDF6');
  s+=R(60,220,560,150,20,'#0F8F7C')+TX(340,318,'VACINAÇÃO',72,'#FFFDF6');
  s+=R(770,250,250,470,16,'#FFFDF6')+R(792,274,206,190,8,'#BFE6F2')+R(792,484,206,210,8,'#BFE6F2')+[0,1,2,3].map(i=>R(812+i*46,390,30,70,8,['#E8604C','#FFD75E','#5AA9D6','#7CC09C'][i])).join('')+[0,1,2,3].map(i=>R(812+i*46,616,30,70,8,['#5AA9D6','#7CC09C','#E8604C','#FFD75E'][i])).join('');
  s+=R(70,470,300,360,10,'#FFFDF6')+F(rrp(94,494,252,56,6),'#FFD75E')+Ln('M104 600H336M104 660H300M104 720H336M104 780H270','#9CCFC2',12);
  return s+chao(1500,'#CFE3E6','#B5D0D5','piso')};
const maternidade=(o={})=>{let s=cor('#CFE4F5')+F('M-200 -200H1280V200H-200Z','#FFFDF6')+janela(90,290,260,300,'dia',null);
  s+=R(400,280,640,60,12,'#8A97A5')+[0,1,2,3].map(i=>R(430+i*150,300,130,20,6,['#E8604C','#5BA272','#FFD75E','#5AA9D6'][i])).join('')+Ln('M940 340V520','#8A97A5',10)+R(890,500,100,140,20,'#EAF7FF')+F(rrp(900,560,80,70,12),'#FFD75E');
  s+=R(430,400,300,210,14,'#15294A')+Ln('M450 510H520L545 450L580 560L610 480L630 510H710','#6BE38B',9);
  return s+chao(1480,'#A9C3D6','#93B0C6','piso')};
const quintal=(o={})=>{let s=cor('#8FD3F0')+C(890,330,86,'#FFD640')+brilho(890,330,300,'#FFF1A8',.6)+F(ell(260,330,130,42),'#fff')+F(ell(310,296,80,48),'#fff');
  s+=F('M-200 760Q100 640 420 730Q760 620 1280 740V1200H-200Z','#4F9E63');for(let i=0;i<11;i++)s+=S(`M${-40+i*110} 1220V780L${6+i*110} 730L${52+i*110} 780V1220Z`,'#E9C79A');s+=R(-60,850,1200,34,6,'#D4AE7C')+R(-60,1080,1200,34,6,'#D4AE7C');
  s+=F('M-200 1180Q540 1120 1280 1180V2120H-200Z','#6DBB5E')+Ln('M60 1300l14 -40M86 1300l-6 -46M980 1290l14 -40M1006 1290l-6 -46M500 1780l14 -40M526 1780l-6 -46','#4F9E63',10);
  s+=at(215,1560,1,C(0,0,170,'#2A2D3A')+C(0,0,92,'#4FA9D6')+Ln('M-50 -10Q-20 -30 10 -10Q40 10 60 -8','#CFEFFF',8))+at(905,1560,1,S('M-120 -110H120L90 110H-90Z','#C8674B')+E(0,-110,122,30,'#4FA9D6')+Ln('M-60 -112Q-20 -124 20 -110','#CFEFFF',7));return s};
const parque=(o={})=>{let s=cor('#A6DDF5')+F(ell(770,300,150,46),'#fff')+F(ell(820,262,90,52),'#fff')+F(ell(120,520,110,34),'#fff')+F('M-200 800Q200 620 560 760Q900 640 1280 780V1300H-200Z','#8ED07F')+F('M-200 960Q400 840 1280 980V2120H-200Z','#62B45B');
  s+=S('M890 1120Q920 820 900 560H1010Q1000 820 1040 1120Z','#8A5A3C')+C(820,470,170,'#3F9B57')+C(1010,400,190,'#4BAA63')+C(930,560,150,'#58B96F')+[[800,430],[960,360],[900,560],[1040,500]].map(p=>C(p[0],p[1],20,'#E8604C')).join('');
  return s};
const toalha=()=>S('M40 1150H1040L1170 1960H-90Z','#FFFDF6')+[0,1,2,3,4].map(i=>F(`M${140+i*200} 1150H${240+i*200}L${130+i*252} 1960H${4+i*252}Z`,'#EC6B6B','opacity=".85"')).join('')+F('M20 1270H1060L1080 1390H0Z','#EC6B6B','opacity=".45"')+F('M-24 1530H1104L1126 1670H-46Z','#EC6B6B','opacity=".45"')+F('M-70 1830H1150L1170 1960H-90Z','#EC6B6B','opacity=".45"');
const carro=(o={})=>{let s=cor('#B9E3F5')+F('M-200 560Q300 420 700 540Q1000 460 1280 560V900H-200Z','#7CC27A')+F('M-200 760H1280V960H-200Z','#6B7280')+Ln('M-100 850H1200','#FFE04D',14,'stroke-dasharray="110 70"')+C(200,330,70,'#FFD640')+F(ell(760,310,130,38),'#fff');
  s+=S('M-200 -200H1280V250Q540 170 -200 250Z','#D9D3C7')+R(508,180,64,800,10,'#4A4E5C')+S('M-200 -200H60Q-10 400 20 1000H-200Z','#4A4E5C')+S('M1280 -200H1020Q1090 400 1060 1000H1280Z','#4A4E5C');
  s+=R(-60,930,1200,800,30,'#2F3340')+R(-20,900,540,820,90,'#C9574A')+R(560,900,540,820,90,'#C9574A')+Ln('M120 960V1640M380 960V1640M700 960V1640M960 960V1640','#A9443A',10)+R(-60,1560,1200,460,80,'#B54C40');return s};
const bancosFrente=()=>R(-60,1400,520,760,130,'#3A3F4E')+R(-20,1440,440,700,110,'#4A5063')+R(620,1400,520,760,130,'#3A3F4E')+R(660,1440,440,700,110,'#4A5063');
const bebeConforto=(x,y,s,inner='')=>at(x,y,s,Ln('M-190 -120Q0 -560 190 -120','#2F3340',30)+S('M-210 -300Q-230 60 -120 110H120Q230 60 210 -300Q120 -420 0 -420Q-120 -420 -210 -300Z','#2F7F9E')+S('M-150 -280Q-160 20 -90 60H90Q160 20 150 -280Q80 -360 0 -360Q-80 -360 -150 -280Z','#8FD0E4')+inner+Ln('M-70 -300L-20 -60M70 -300L20 -60','#2F3340',22)+R(-34,-80,68,56,12,'#E8604C'));
const feira=(o={})=>{let s=cor('#BFE6F2')+F('M-200 600H1280V1300H-200Z','#E9C79A')+R(-20,420,250,600,0,'#F2A36B')+R(240,480,230,540,0,'#7CC09C')+R(820,440,300,600,0,'#EC8FA0')+[[40,500],[130,500],[290,560],[370,560],[870,520],[980,520]].map(p=>R(p[0],p[1],60,90,6,'#FFF3D6')).join('');
  s+=R(20,330,26,1200,6,'#7A4E36')+R(1034,330,26,1200,6,'#7A4E36');for(let i=0;i<9;i++)s+=S(`M${-30+i*128} 190H${98+i*128}V380a64 60 0 0 1 -128 0Z`,i%2?'#FFFDF6':'#E8483F');s+=R(-40,150,1160,60,10,'#C9382F');
  return s+chao(1560,'#B9B3A6','#A39D90','piso')};
const banca=(o={})=>{let s=R(-30,1420,1140,620,10,'#9A6238')+Ln('M-30 1560H1110M-30 1690H1110M-30 1820H1110','#7F4E2A',8);
  const ovo=(x,y)=>E(x,y,58,72,(x+y)%3?'#F6D9BC':'#FFFDF6'),am=(x,y,r)=>at(x,y,1.45,S('M-46 0Q-46 -28 -20 -26Q0 -14 20 -26Q46 -28 46 0Q46 28 20 26Q0 14 -20 26Q-46 28 -46 0Z','#E0A660')+Ln('M-28 -8V8M28 -8V8M-12 -4V8','#B47A3A',5),r);
  s+=[0,1,2].map(i=>ovo(150+i*125,1330)).join('')+[0,1,2,3].map(i=>ovo(88+i*125,1400)).join('')+R(10,1420,520,130,16,'#D9A066');
  s+=[0,1,2].map(i=>am(690+i*125,1340,-20+i*37)).join('')+[0,1,2,3].map(i=>am(628+i*125,1400,i*31)).join('')+R(550,1420,520,130,16,'#D9A066');return s};
const varanda=(o={})=>{let s=cor('#FFB65C')+F('M-200 -200H1280V420H-200Z','#FFCF70','opacity=".7"')+brilho(260,400,460,'#FFF6C9',.95)+C(260,400,120,'#FFE04D')+[...Array(12)].map((_,i)=>{const a=i*Math.PI/6;return Ln(`M${f1(260+Math.cos(a)*150)} ${f1(400+Math.sin(a)*150)}L${f1(260+Math.cos(a)*195)} ${f1(400+Math.sin(a)*195)}`,'#FFF1A8',16)}).join('');
  s+=F('M-200 900Q60 600 330 800Q560 560 820 780Q1000 690 1280 820V1100H-200Z','#3E8E78')+F('M-200 960H1280V1140H-200Z','#3FA9CF');
  s+=R(-60,1030,1200,40,10,'#FFFDF6');for(let i=0;i<13;i++)s+=R(-30+i*92,1070,20,360,6,'#FFFDF6');s+=R(-60,1410,1200,34,8,'#FFFDF6');
  return s+F('M-200 1440H1280V2120H-200Z','#D97B4A')+Ln('M-200 1540H1280M-200 1660H1280M-200 1790H1280M150 1440L40 1920M420 1440L390 1920M680 1440L720 1920M940 1440L1060 1920','#C26538',7)};
const rua=(o={})=>{let s=cor('#8CCBEB')+F(ell(250,260,140,40),'#fff')+F(ell(300,226,80,46),'#fff')+R(330,330,800,1130,0,'#FFF6E3')+R(300,300,860,60,8,'#2F6FB5')+R(430,400,560,130,18,'#2F6FB5')+TX(710,487,'POSTO DE SAÚDE',60,'#FFFDF6');
  s+=R(800,620,250,840,10,'#8FC7E8')+Ln('M925 620V1460','#FFFDF6',14)+R(390,620,190,220,8,'#BFE6F2')+Ln('M485 620V840M390 730H580','#FFFDF6',12);
  s+=S('M60 1460Q80 1100 60 900H150Q140 1100 160 1460Z','#8A5A3C')+C(20,800,170,'#4BAA63')+C(190,760,150,'#58B96F')+C(100,640,160,'#3F9B57');
  return s+F('M-200 1450H1280V1600H-200Z','#D7D2C6')+Ln('M60 1450V1600M340 1450V1600M620 1450V1600M900 1450V1600','#BDB7A8',7)+F('M-200 1600H1280V2120H-200Z','#5B6170')+Ln('M-60 1760H1200','#FFFDF6',20,'stroke-dasharray="130 90"')};
const ventilador=(x,y,s=1)=>at(x,y,s,R(-12,60,24,340,6,'#8A97A5')+E(0,410,120,28,'#8A97A5')+C(0,0,150,'#EAF2F5')+[0,1,2].map(i=>S('M0 0Q-70 -60 -30 -125Q50 -120 0 0Z','#5AA9D6',`transform="rotate(${i*120+20})"`)).join('')+C(0,0,26,'#FFFDF6')+Ln('M-190 -70Q-240 0 -190 70M-220 -110Q-290 0 -220 110','#FFFDF6',9));
return {R,C,E,at,cor,veu,brilho,listras,bolinhas,estrelas,flores,nuvens,azulejo,chao,janela,quadro,vaso,abajur,movel,berco,mobile,trocador,mae,avo,bebe,deitado,dorme,braco,cadeirao,selo,balao,
  cozinha,jantar,salaSofa,salaTV,salaVo,quartoBebe,quartoNoite,quartoCasal,trocadorLugar,banheiro,posto,maternidade,quintal,parque,carro,bancosFrente,bebeConforto,toalha,cadeira,feira,banca,varanda,rua,ventilador};
})();
