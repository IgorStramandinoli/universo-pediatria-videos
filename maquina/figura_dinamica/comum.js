// ===== Peças comuns dos Reels v26 a v32 (gancho duplo) · carregar depois de motor_dinamico.js e icones2.js =====
// Uma frase do roteiro por cena. cena(cap,{...}) monta a cena; GANCHO = cartão da tela (2º gancho), fixo 3 s.
function iconCard(icon,label,r=100,o={}){return S(circ(4,8,r),K.INK,'opacity=".16" stroke="none"')+S(circ(0,0,r),o.fill||K.WHITE)+(o.ring?S(circ(0,0,r-8),'none',`stroke="${o.ring}" stroke-width="10"`)+Ln(circ(0,0,r-8),o.ring,10):'')+G(`scale(${o.is||r/105})`,icon)+(label?G(`translate(0 ${r+44})`,pill(label,o.ls||38)):'')}
function alertTint(t){return `<rect x="-1200" y="-900" width="3500" height="4100" fill="${K.CORAL}" opacity="${(.10+.07*Math.sin(t*9)).toFixed(3)}"/>`}
const noite=()=>`<rect x="-1200" y="-900" width="3500" height="4100" fill="#0E1633" opacity=".42"/>`;
const ins=(g,add)=>g.replace(/<\/g>$/,()=>add+'</g>');
// mãe com o rosto do bebê sempre visível no colo
function mae(x,y,s,o={}){let g=mom(o);if(o.pose==='hold')g=ins(g,babyHead((o.bx??-10)-96,(o.by??-575)-70,60,o.bface||'calm',o.t,{flush:o.bflush}));return G(`translate(${x} ${y}) scale(${s})`,g)}
function avo(x,y,s,o={}){const k=[K.HAIR,K.HAIR2,K.SWEAT,K.SWEAT2];K.HAIR='#E3E4E6';K.HAIR2='#8E9599';K.SWEAT='#C8667C';K.SWEAT2='#A94F65';let g=mom(o);const ey=-766+Math.sin((o.t||0)*2.2)*2.5;
  g=ins(g,Ln(circ(-27,ey,21),K.INK,5)+Ln(circ(27,ey,21),K.INK,5)+Ln(`M-6 ${ey}H6`,K.INK,5));[K.HAIR,K.HAIR2,K.SWEAT,K.SWEAT2]=k;if(o.pose==='hold')g=ins(g,babyHead(-106,-645,60,o.bface||'calm',o.t));return G(`translate(${x} ${y}) scale(${s})`,g)}
// ---------- lugares ----------
const SALA=o=>room(Object.assign({window:{x:110,y:430,w:290,h:320},shelf:{x:740,y:560},rug:{x:540,w:420}},o||{}));
const QUARTO=o=>room(Object.assign({window:{x:110,y:430,w:290,h:320,night:o&&o.night},rug:{x:540,w:420}},o||{}))+(o&&o.night?noite():'');
function arvore(x,fy,s,t){let g=S(rrp(-22,-70,44,70,6),K.HAIR);[[-150,-70,150],[-120,-190,120],[-86,-300,90]].forEach(([a,b,c])=>{g+=S(`M${a} ${b}H${-a}L0 ${b-190}Z`,'#4C8C63')});
  [[-80,-100],[60,-120],[0,-160],[-50,-220],[50,-240],[-6,-300],[20,-380]].forEach(([a,b],i)=>{g+=F(circ(a,b,12+(Math.sin(t*5+i)>0?3:0)),[K.CORAL,K.YEL,K.SKY][i%3])});
  g+=S('M0 -540l16 34l38 4l-28 26l8 38l-34 -20l-34 20l8 -38l-28 -26l38 -4Z',K.YEL);return G(`translate(${x} ${fy}) scale(${s})`,g)}
function pisca(t,y=390){let s=Ln(`M-100 ${y-40}Q180 ${y+50} 420 ${y-20}Q700 ${y+60} 1180 ${y-30}`,K.INK,5);for(let i=0;i<11;i++){const x=-40+i*112;const yy=y+(i%2?16:-2)+14;s+=F(circ(x,yy,13),[K.YEL,K.CORAL,K.GREEN,K.SKY][(i+Math.floor(t*3))%4])}return s}
const NATAL_COZ=(t)=>kitchen({t,window:{x:390,y:470,w:300,h:260}})+pisca(t);
const NATAL_SALA=(t)=>room({t,window:{x:110,y:430,w:290,h:320},rug:{x:540,w:420}})+arvore(905,FY,1.15,t);
function parque(t){let s=F('M-1200 -900H2300V1300H-1200Z','#9CC9E8')+F(ell(230,470+Math.sin(t)*4,120,38),K.WHITE)+F(ell(280,440,70,40),K.WHITE)+F(ell(760,560,90,28),K.WHITE);
  s+=F('M-1200 1180Q-200 980 340 1120Q760 980 2300 1180V1600H-1200Z','#7FB98A')+F('M-1200 1330Q300 1240 2300 1330V3200H-1200Z','#6AA577');
  s+=G('translate(930 1350)',S('M-34 0Q-14 -200 -30 -360H36Q20 -200 40 0Z','#7B5C46')+S(circ(0,-470,150),'#4C8C63')+S(circ(-100,-400,95),'#5B9C72')+S(circ(104,-410,100),'#5B9C72'));return s}
function sol(x,y,s,t){let g='';for(let i=0;i<10;i++){const a=i*Math.PI/5+t*.4;g+=Ln(`M${f1(Math.cos(a)*112)} ${f1(Math.sin(a)*112)}L${f1(Math.cos(a)*148)} ${f1(Math.sin(a)*148)}`,K.YEL,14)}return G(`translate(${x} ${y}) scale(${s})`,g+S(circ(0,0,92),K.YEL))}
// berço vazio e seguro com o Tutu de barriga para cima
function dormindo(t,o={}){const m=K.ONES,m2=K.ONES2,br=Math.sin(t*2.4)*3;return limb('M-70 -34Q-90 -80 -56 -104',32,m)+S(circ(-50,-110,18),K.SKIN)+limb('M90 -6Q140 -50 180 -8',40,m)+S(`M-110 20Q-126 ${-46-br} -40 ${-58-br}Q50 ${-68-br} 100 ${-38-br}Q130 -8 108 24Z`,m)+limb('M86 10Q136 -20 172 20',40,m)+Ln(`M-26 ${-56-br}Q-14 -14 -20 22`,m2,5)+babyHead(-166,-26,68,o.face||'sleep',t,{flush:o.flush})}
const berco=(x,t,o={})=>crib(x,FY,G(`translate(${x+20} ${FY-262}) scale(.95)`,dormindo(t,o)));
// ---------- desenhos novos ----------
Object.assign(IC,{
  cha(t=0){const v=Math.sin(t*4)*6;return S('M44 -20Q88 -24 84 14Q80 44 36 40','none')+Ln('M44 -16Q84 -18 80 14Q76 38 38 36',K.WHITE,14)+S('M-60 -34H52Q50 56 14 62H-22Q-58 56 -60 -34Z',K.SAL2)+S(ell(-4,-34,56,13),'#C98A3E')+Ln(`M-30 -62Q${-42+v} -82 -30 -100M0 -62Q${12+v} -84 0 -106M28 -62Q${16+v} -80 28 -98`,K.WHITE,7)+Ln('M-44 -30L-74 8',K.WHITE,4)+S(rrp(-92,6,34,38,4),K.YEL)},
  xixi(){return G('translate(0 -8)',IC.diaper())+G('translate(0 12) scale(.34)',IC.drop('#F5D87A'))},
  castanha(){return S('M-56 20Q-64 -44 -6 -52Q52 -50 58 6Q40 56 -8 50Q-40 50 -56 20Z','#C08A55')+Ln('M-38 10Q-30 -26 6 -30',K.WHITE,6,'opacity=".5"')},
  noz(){return S(ell(0,0,54,60),'#A9743F')+Ln('M0 -58V58M-30 -36Q-10 -20 -30 0Q-10 20 -28 38M30 -36Q10 -20 30 0Q10 20 28 38','#7B5230',6)},
  pipoca(){return S('M-46 -10H46L34 74H-34Z',K.WHITE)+F('M-30 -8H-12L-10 72H-24ZM12 -8H30L24 72H10Z',K.CORAL)+[[-34,-26,24],[0,-38,28],[34,-26,24],[-14,-60,20],[18,-60,20]].map(([x,y,r])=>S(circ(x,y,r),'#FBEFC8')).join('')},
  uva(){return Ln('M0 -80V-50',K.HAIR,8)+S(ell(26,-70,26,14),K.GREEN,'transform="rotate(-18 26 -70)"')+[[-34,-34],[0,-38],[34,-34],[-18,-6],[18,-6],[0,24],[-36,-2],[36,-2],[-16,30],[16,30],[0,54]].map(([x,y])=>S(circ(x,y,20),'#8A5A9E')+F(circ(x-6,y-7,5),K.WHITE,'opacity=".45"')).join('')},
  pilhaBotao(){return S(circ(4,8,58),'#8A93A0')+S(circ(0,0,58),'#C7CDD6')+Ln(circ(0,0,44),'#8A93A0',5)+Ln('M-14 0H14M0 -14V14',K.INK,9)},
  carrinho(aberto=1){return S('M-110 10Q-110 -20 -70 -24L-40 -64H36L64 -24Q108 -20 108 10V34H-110Z',K.CORAL)+S('M-30 -54H-2V-26H-52Z',K.SKY)+S('M10 -54H30L50 -26H10Z',K.SKY)+S(circ(-62,38,26),K.INK)+F(circ(-62,38,11),K.WHITE)+S(circ(62,38,26),K.INK)+F(circ(62,38,11),K.WHITE)+(aberto?S(rrp(-26,-14,52,32,6),K.INK)+Ln('M-16 2H16',K.GREY,4):'')},
  imas(){const h=(x,r)=>G(`translate(${x} 0) rotate(${r})`,Ln('M-28 40V-6A28 28 0 0 1 28 -6V40',K.CORAL,24)+Ln('M-28 32V44M28 32V44','#9AA3B0',24));return h(-44,-12)+h(44,12)},
  balanca(){return S(rrp(-74,16,148,50,14),K.TEAL)+S(rrp(-66,-2,132,22,10),K.WHITE)+S(circ(0,42,19),K.WHITE)+Ln('M0 42L8 30',K.CORAL,5)+G('translate(0 -42) scale(.5)',babyHead(0,0,74,'smile',1))},
  nariz(){return babyHead(0,0,72,'sick',.2)+Ln('M-7 10Q0 16 7 10',K.SKIN2,4)+S('M6 12Q16 27 6 32Q-4 27 6 12Z',K.RED)+S('M82 16Q96 38 82 46Q68 38 82 16Z',K.SKY)},
  moleira(){return S('M-44 -44Q0 -108 44 -44Z',K.SKIN)+babyHead(0,10,66,'cry',1.2)+Ln('M-58 -64L-74 -80M0 -100V-120M58 -64L74 -80',K.CORAL,8)},
  olhosFundos(){return babyHead(0,0,70,'sick',1)+F(ell(-25,10,17,8),'#8B6F8E','opacity=".55"')+F(ell(25,10,17,8),'#8B6F8E','opacity=".55"')},
  naoMama(){return G('translate(-22 8) scale(.8)',babyHead(0,0,66,'sick',1))+G('translate(54 -10) scale(.6)',IC.milk())},
  babando(){return babyHead(0,-6,70,'sick',1)+S('M-6 34Q-12 66 -2 78Q12 66 6 34Z',K.SKY)+S('M16 34Q14 52 20 60Q28 52 24 34Z',K.SKY)},
  engolir(){return S('M-50 -70H30Q52 -40 34 -10L38 76H-46Z',K.SKIN)+Ln('M-6 -20V70',K.CORAL,20)+S(circ(-6,20,18),'#C7CDD6')+Ln('M-40 20H-30M18 20H30',K.INK,6)},
  convulsao(){return babyHead(0,0,66,'sick',1)+Ln('M-92 -30l-16 14l16 14l-16 14M92 -30l16 14l-16 14l16 14',K.CORAL,8)},
  tonto(){return IC.sleepy()+G('translate(0 0)',Ln('M-70 40Q-90 60 -70 76',K.INK,5))},
  galo(){return babyHead(0,10,66,'calm',1)+S(circ(30,-56,20),K.CORAL)+G('translate(62 -66) scale(.52)',S(rrp(-50,-40,100,80,18),K.SKY)+IC.snow())},
  protetor(){return S('M-34 -40H34L26 70H-26Z',K.YEL)+S(rrp(-24,-72,48,34,8),K.CORAL)+G('translate(0 14) scale(.34)',IC.sun())},
  chapeu(){return S('M-46 10Q-46 -52 0 -54Q46 -52 46 10Z',K.YEL)+S(ell(0,12,86,20),K.YEL)+Ln('M-45 0Q0 14 45 0',K.CORAL,12)},
  vitD(){return S(rrp(-38,-30,76,100,14),'#A9743F')+S(rrp(-30,0,60,50,8),K.WHITE)+TX(0,40,'D',44,K.CORAL)+S(rrp(-20,-62,40,34,8),K.INK)+S('M-12 -96Q0 -120 12 -96V-62H-12Z',K.CORAL)},
  selo(){return S('M0 -70L18 -54L42 -58L48 -34L70 -22L60 0L70 22L48 34L42 58L18 54L0 70L-18 54L-42 58L-48 34L-70 22L-60 0L-70 -22L-48 -34L-42 -58L-18 -54Z',K.GREEN)+S(circ(0,0,44),K.WHITE)+Ln('M-20 2L-5 18L22 -14',K.GREEN,12)},
  carrinhoBebe(){return S('M-70 -10Q-70 -80 6 -80V-10Z',K.TEAL)+S('M-76 -10H70Q66 40 10 42H-30Q-72 40 -76 -10Z',K.SAL)+Ln('M66 -10L96 -56H112',K.INK,9)+S(circ(-44,62,19),K.INK)+S(circ(36,62,19),K.INK)+F(circ(-44,62,8),K.WHITE)+F(circ(36,62,8),K.WHITE)},
  mama(){return S('M-82 -46Q-60 -84 -22 -80Q14 -60 4 -10Q-2 40 -14 78Q-60 70 -82 30Z',K.SWEAT)+babyHead(24,4,50,'sleep',.2)+G('translate(62 -58) scale(.3)',IC.heart())},
  milk(){return S(circ(0,0,66),'#A9CFE6')+G('translate(0 -2) scale(.92)',S('M0 -62Q44 -8 40 20A40 40 0 0 1 -40 20Q-44 -8 0 -62Z','#FFFFFF')+G('translate(0 20) scale(.32)',IC.heart(K.PINK)))},
  sleepy(){return babyHead(0,8,64,'sleep',.2)+TX(60,-40,'Z',44,K.INK)+TX(88,-74,'z',30,K.INK)},
  vomit(){return babyHead(0,0,68,'sick',.2)+S('M-13 30Q-18 62 -24 78Q-10 90 0 80Q12 92 22 78Q16 60 12 30Z','#A9C46C')},
  estomago(t=0,k=1){const p='M-34 -150V-96Q-30 -70 -74 -50Q-150 -10 -136 60Q-116 130 -20 128Q96 122 118 40Q128 -40 66 -62Q22 -74 18 -100V-150Z';return S(p,'#F0A9A6')+`<clipPath id="est"><path d="${p}"/></clipPath><g clip-path="url(#est)">`+F(`M-170 ${f1(130-190*k+Math.sin(t*5)*4)}Q-60 ${f1(116-190*k-Math.sin(t*5)*4)} 0 ${f1(130-190*k)}T170 ${f1(130-190*k)}V150H-170Z`,'#C98A3E')+'</g>'+Ln(p,K.INK,6)},
  pudim(){return S(ell(0,52,92,16),K.SKY)+S('M-62 48L-46 -34H46L62 48Q0 62 -62 48Z','#F2D28A')+S('M-50 -14L-46 -36Q0 -52 46 -36L50 -14Q38 10 26 -8Q12 14 0 -6Q-14 16 -26 -8Q-40 8 -50 -14Z','#A9632E')},
  tel192(){return S(rrp(-84,-50,168,100,24),K.CORAL)+TX(0,26,'192',72,K.WHITE)},
  tosse(){return babyHead(-12,0,64,'shock',1)+Ln('M62 10H92M60 30L88 44M60 -10L88 -24',K.INK,7)}
});
const bebeMesa=(x,t,o={})=>{const sy=FY-520;return highChair(x,FY,G(`translate(${x} ${sy}) scale(.9)`,babySit({t,face:o.face||'calm',arms:o.arms,flush:o.flush})),o.prato===0?'':G(`translate(${x-60} ${sy-62}) scale(1)`,o.prato||IC.plate()))};
// ---------- montagem das cenas ----------
// item: {i:palavra, x,y, ic,lb,r,ring,ls | pill,size,fill,col | raw | ok | no | q, rot, spin, bob}
function item(t,w,a){const t0=a.at??(a.i===-1?-9:w(a.i)+(a.d||0));let g;
  if(a.ic)g=iconCard(a.ic,a.lb,a.r||104,{ring:a.ring,ls:a.ls,is:a.is,fill:a.bg});
  else if(a.pill)g=pill(a.pill,a.size||50,a.fill||K.WHITE,a.col||(a.fill?K.WHITE:K.INK));
  else if(a.ok)g=check(a.ok===true?44:a.ok);else if(a.no)g=cross(a.no===true?44:a.no);
  else if(a.q)g=TX(0,0,(a.q===true||a.q===1)?'?':a.q,a.size||150,a.col||K.CORAL);else g=typeof a.raw==='function'?a.raw(t,t0):a.raw;
  return PG(t,t0,a.x,a.y,g,{bob:a.bob??(a.ic?.7:0),bobA:5,rot:a.rot,spin:a.spin,s:a.s})}
let GANCHO=null; // ['linha 1','LINHA 2']
function cartaoGancho(t,dim){const [a,b]=GANCHO;const k=1-clamp((t-dim)/.18);if(k<=0)return '';const s1=measure(a,50),s2=measure(b,70);const z2=Math.min(70,70*900/s2),w=Math.max(s1,s2*z2/70)+90;
  return `<g transform="translate(540 330) scale(${(.9+.1*k).toFixed(3)})" opacity="${k.toFixed(2)}" filter="url(#cut)">`+S(rrp(-w/2+6,-98,w,212,30),K.INK,'opacity=".25"')+S(rrp(-w/2,-108,w,212,30),K.WHITE)+TX(0,-30,a,50,K.INK)+TX(0,58,b,z2,K.CORAL)+'</g>'}
function cena(cap,o={}){return {caps:[cap],inDir:o.dir||'R',hold:o.hold,
  overlay:o.gancho?((t)=>cartaoGancho(t,o.gancho===1?99:3-DUR[0])):null,
  draw(t,c){const w=i=>c.w(0,i);let s=o.bg?o.bg(t,w):SALA({t});if(o.tint!=null&&t>=(o.tint===0?0:w(o.tint)))s+=alertTint(t);
    if(o.who)s+=o.who(t,w);(o.it||[]).forEach(a=>{s+=item(t,w,a)});if(o.fx)s+=o.fx(t,w);return s},
  cam:tickCam(c=>o.cam?o.cam(c):[[0,540,930,1.0]],c=>({kicks:[...(o.it||[]).filter(a=>a.i>=0).map(a=>c.w(0,a.i)),...(o.kick||[]).map(i=>c.w(0,i))],shakes:(o.shake||[]).map(i=>[c.w(0,i),22])}))}}
// item grande de PS com linhas de ênfase
const ps=(i,x=540,y=560,s=1.25)=>({i,x,y,raw:(t)=>burst(0,0,205,16,t,K.CORAL,36)+G(`scale(${s})`,IC.hospital()),spin:-8});
const envieCena=(cap,quem,iQuem,bg,o={})=>cena(cap,{dir:'L',bg,who:(t,w)=>mae(300,FY,1,{t,pose:'wave',face:'smile'}),it:[{i:0,x:760,y:560,ic:IC.send(),lb:'envie',r:110},{i:iQuem,x:760,y:930,raw:card(330,300,G('translate(0 -26) scale(1.15)',quem[0])+G('translate(0 108)',pill(quem[1],quem[2]||34))),...o}],fx:(t,w)=>t>=w(iQuem)?G('translate(905 800)',check(38)):''});
const duvida=(bg)=>cena('Na dúvida, consulte o pediatra.',{bg,who:(t,w)=>mae(350,FY,1,{t,pose:'hold',face:t>=w(2)?'smile':'think',bface:'smile'}),it:[{i:1,x:580,y:560,q:1,rot:10,bob:1},{i:2,x:800,y:680,raw:card(320,320,G('scale(1.5)',IC.steth()))},{i:4,x:945,y:530,ok:46}],cam:c=>[[0,500,920,1.03],[c.w(0,2),640,840,1.1,.25]]});
function final(cap,fonte,bg){return {caps:[cap],inDir:'U',hold:2.2,
  draw(t,c){const w=i=>c.w(0,i);let s=bg?bg(t):room({t});s+=PG(t,.05,540,820,card(900,680,''),{d:.3});
    s+=PG(t,.18,540,650,S(circ(0,0,124),K.TEAL)+S(circ(0,0,104),K.CREAM)+babyHead(0,16,72,'smile',t,{blink:true}));
    s+=PG(t,.3,540,850,TX(0,0,'Universo Pediatria',70)+TX(0,56,'@universo.pediatria',38,K.GREY));
    const btn=(x,t0,icon,lab,fill)=>{const tap=t0+.32;const pk=t>=tap?1-.12*Math.sin(clamp((t-tap)/.25)*Math.PI):1;return PG(t,t0,x,996,G(`scale(${pk.toFixed(3)})`,S(rrp(-136,-56,272,112,56),fill)+G('translate(-66 0) scale(.44)',icon)+TX(28,16,lab,46,K.WHITE)))};
    s+=btn(380,w(0),IC.heart(K.WHITE),'Curta',K.CORAL)+btn(700,w(2),IC.plus(),'Siga',K.TEAL);
    if(t>=w(5))s+=sparkle(150,560,1.2,t)+sparkle(930,580,1,t,2)+sparkle(880,1190,.9,t,4)+sparkle(200,1170,.8,t,1);
    const f=[].concat(fonte);f.forEach((l,i)=>{s+=PG(t,.4,540,1104+i*36,TX(0,0,l,29,K.NAVY))});return s},
  cam:tickCam(c=>[[0,540,900,1.0]],c=>({kicks:[c.w(0,0),c.w(0,2)],push:.008}))}}
