import json
R=json.load(open('/home/claude/voice_in/roteiros.json'))
HEAD='''<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{margin:0;background:#000}</style></head><body>
<script>window.ESTILO='papel'</script>
<script src="motor_dinamico.js"></script>
<script src="icones2.js"></script>
<script src="comum.js"></script>
<script>
// ===== %s · modelo da Dengue (papel + Figura Dinâmica) · gancho duplo =====
// Uma frase do roteiro por cena. Texto = roteiro do doc, sem mudança.
%s
start();
</script></body></html>
'''
P={}
P['agua']=('v26_agua_cha','Reel Vó disse: água ou chazinho no calor?',r'''
GANCHO=['Até os 6 meses,','O QUE ELE PODE BEBER'];
const COZ=(t)=>kitchen({t,window:{x:390,y:470,w:300,h:260}});
const barriga=(t,k)=>babySit({t,face:'calm'})+`<clipPath id="bar"><path d="${ell(0,-112,62,66)}"/></clipPath>`+F(ell(0,-112,62,66),K.CREAM)+`<g clip-path="url(#bar)">`+F(`M-80 ${f1(-46-128*k+Math.sin(t*5)*3)}H80V0H-80Z`,'#C98A3E')+'</g>'+Ln(ell(0,-112,62,66),K.INK,5);
const SC=[
cena($0,{gancho:1,bg:COZ,who:(t,w)=>avo(270,FY,1,{t,pose:'point',face:'smile'})+mae(800,FY,1,{t,pose:'hold',face:t>=w(5)?'think':'calm',bface:'calm'}),
 it:[{i:-1,x:520,y:640,ic:IC.cha(0),r:112},{i:7,x:540,y:960,raw:t=>sol(0,0,.62,t)}],kick:[5],cam:c=>[[0,540,930,1.0],[c.w(0,5),530,840,1.08,.25]]}),
cena($1,{gancho:2,bg:COZ,who:(t)=>mae(300,FY,1,{t,pose:'hold',face:'smile',bface:'smile'}),
 it:[{i:1,x:560,y:600,raw:G('scale(1.15)',IC.cal('6'))+G('translate(0 108)',pill('meses',34))},{i:9,x:770,y:700,ic:IC.cup(),lb:'água',r:100},{i:9,d:.18,x:852,y:630,no:34},{i:11,x:770,y:1010,ic:IC.cha(0),lb:'chá',r:100},{i:11,d:.12,x:852,y:940,no:34}],shake:[11]}),
cena($2,{dir:'L',bg:COZ,who:(t)=>mae(280,FY,1,{t,pose:'hold',face:'smile',bface:'calm'}),
 it:[{i:1,x:740,y:760,raw:card(400,440,G('translate(0 -40) scale(2)',IC.milk())+G('translate(0 160)',pill('leite materno',38)))},{i:6,x:600,y:520,raw:G('scale(.75)',IC.tear()),bob:1},{i:6,d:.1,x:740,y:470,raw:G('scale(.95)',IC.tear()),bob:1},{i:6,d:.2,x:880,y:520,raw:G('scale(.75)',IC.tear()),bob:1},{i:10,x:930,y:960,ok:48}]}),
cena($3,{bg:t=>parque(t),who:(t,w)=>mae(330,FY,1,{t,pose:'hold',face:t>=w(3)?'smile':'worry',bface:t>=w(3)?'smile':'calm',bflush:true}),
 it:[{i:2,x:800,y:500,raw:t=>sol(0,0,1.05,t)},{i:5,x:770,y:820,ic:IC.mama(),lb:'peito',r:112},{i:6,x:770,y:1090,pill:'mais vezes',size:56,fill:K.TEALD}]}),
envieCena($4,[G('translate(0 16)',momHead(52)),'quem cuida dele',32],3,COZ),
cena($5,{bg:COZ,it:[{i:-1,x:540,y:820,raw:t=>G('scale(2.5)',IC.cha(t))},{i:4,x:800,y:560,q:1,rot:12,bob:1}],cam:c=>[[0,540,900,1.0],[c.w(0,4),600,800,1.1,.25]]}),
cena($6,{dir:'L',bg:COZ,it:[{i:-1,x:430,y:800,raw:t=>card(520,520,G('translate(8 10) scale(1.45)',IC.estomago(t,eo((t-.35)/1.1))))},{i:1,x:850,y:640,ic:IC.cha(0),lb:'barriga cheia',r:108,ls:36},{i:4,x:540,y:1130,pill:'sem alimentar',size:54,fill:K.CORAL}],shake:[4]}),
cena($7,{bg:t=>SALA({t}),it:[{i:1,x:280,y:760,ic:IC.mama(),lb:'mama menos',r:130},{i:2,x:440,y:640,raw:G('scale(.95)',IC.arrowDown(K.CORAL)),bob:1},{i:4,x:790,y:760,ic:IC.milk(),lb:'menos leite',r:130},{i:6,x:950,y:640,raw:G('scale(.95)',IC.arrowDown(K.CORAL)),bob:1},{i:3,x:540,y:770,raw:Ln('M-60 0H44M12 -34L50 0L12 34',K.YEL,18)}],shake:[6]}),
cena($8,{dir:'L',bg:t=>SALA({t}),it:[{i:1,x:540,y:470,pill:'bem hidratado?',size:54},...[0,1,2,3,4,5].map(k=>({i:2,d:k*.11,x:260+(k%3)*280,y:690+Math.floor(k/3)*240,ic:IC.xixi(),r:96,bob:.5})),{i:6,x:540,y:1120,pill:'6 ou mais, clarinhos',size:50,fill:K.TEALD},{i:8,x:900,y:1060,ok:44}]}),
cena($9,{bg:COZ,it:[{i:1,x:260,y:660,ic:IC.bottle(),lb:'fórmula',r:120},{i:4,x:800,y:680,raw:card(340,340,G('scale(1.6)',IC.steth()))},{i:7,x:540,y:930,ic:IC.cup(),lb:'água?',r:110}]}),
cena($10,{bg:t=>SALA({t}),tint:0,it:[{i:1,x:210,y:980,ic:G('scale(1)',IC.diaper()),lb:'pouco xixi',r:108,ring:K.CORAL,ls:36},{i:3,x:540,y:980,ic:IC.olhosFundos(),lb:'olhos fundos',r:108,ring:K.CORAL,ls:36},{i:6,x:870,y:980,ic:IC.naoMama(),lb:'não mama',r:108,ring:K.CORAL,ls:36},ps(8,540,590,1.15)],shake:[8]}),
duvida(COZ),
final($12,['Fontes: Ministério da Saúde (Guia Alimentar)','e Sociedade Brasileira de Pediatria'],COZ)];
''')
P['ceia']=('v27_ceia_natal','Reel Ceia de Natal: o que o bebê pode comer',r'''
GANCHO=['Na ceia do bebê,','O QUE FAZ ENGASGAR'];
const N=NATAL_COZ;
//MANOBRA
const SC=[
cena($0,{gancho:1,bg:N,who:(t,w)=>mae(210,FY,.95,{t,pose:'feed',face:'smile'})+G(`translate(440 ${FY-575}) rotate(-8)`,IC.spoon())+bebeMesa(620,t,{face:'smile'})+`<g transform="translate(1180 0) scale(-1 1)">`+avo(240,FY,.95,{t,pose:'feed',face:'smile'})+'</g>',
 it:[{i:5,x:800,y:860,raw:G('scale(1.15)',IC.uva()),bob:1}],kick:[2],cam:c=>[[0,560,930,1.0],[c.w(0,5),600,900,1.08,.3]]}),
cena($1,{gancho:2,bg:N,it:[{i:3,x:270,y:700,raw:G('scale(1.6)',IC.cal('6'))+G('translate(0 150)',pill('meses',42))},{i:7,x:760,y:690,raw:card(380,340,G('translate(0 -10) scale(1.7)',IC.plate()))},{i:9,x:760,y:930,pill:'comida da família',size:44},{i:10,x:760,y:1060,pill:'amassada',size:50,fill:K.TEALD},{i:10,d:.12,x:940,y:540,ok:46}]}),
cena($2,{dir:'L',bg:N,it:[{i:1,x:230,y:720,ic:IC.sugar(),lb:'açúcar',r:118},{i:1,d:.15,x:325,y:640,no:38},{i:3,x:540,y:960,ic:IC.honey(),lb:'mel',r:118},{i:3,d:.12,x:635,y:880,no:38},{i:6,x:850,y:720,ic:IC.snack(),lb:'ultraprocessado',r:118,ls:34},{i:6,d:.2,x:945,y:640,no:38}]}),
cena($3,{bg:N,who:(t,w)=>bebeMesa(540,t,{face:t>=w(4)?'shock':'calm'}),it:[{i:4,x:830,y:640,raw:t=>spiky(105,t,'!!!'),spin:20},{i:2,x:260,y:640,q:1,rot:-10,bob:1}],shake:[4],cam:c=>[[0,540,920,1.05],[c.w(0,4),560,820,1.16,.15]]}),
cena($4,{dir:'U',bg:N,it:[[0,IC.castanha(),'castanha',290,640],[1,IC.noz(),'nozes',790,640],[2,IC.pipoca(),'pipoca',290,1000],[4,IC.uva(),'uva inteira',790,1000]].flatMap(([i,g,l,x,y])=>[{i,x,y,ic:g,lb:l,r:124,ring:K.CORAL},{i,d:.16,x:x+104,y:y-92,no:38}])}),
cena($5,{bg:N,who:(t,w)=>bebeMesa(760,t,{face:'calm',prato:0}),it:[{i:0,x:260,y:640,pill:'redondos',size:50},{i:0,x:260,y:780,raw:G('scale(.8)',IC.uva())},{i:2,x:260,y:930,pill:'duros',size:50},{i:2,x:260,y:1060,raw:G('scale(.9)',IC.castanha())},{i:6,x:790,y:520,pill:'não mastiga bem',size:46,fill:K.CORAL}]}),
envieCena($6,[IC.pudim(),'quem faz a sobremesa',28],5,N),
cena($7,{bg:N,who:(t)=>mae(270,FY,1,{t,pose:'stand',face:'smile'})+bebeMesa(680,t,{face:'smile'}),it:[{i:2,x:700,y:400,pill:'sentado',size:46},{i:2,d:.12,x:850,y:370,ok:30},{i:4,x:660,y:515,pill:'pedaços pequenos',size:46},{i:4,d:.12,x:920,y:485,ok:30},{i:7,x:300,y:1130,pill:'você do lado',size:46},{i:7,d:.12,x:480,y:1100,ok:30}],cam:c=>[[0,520,900,1.0]]}),
cena($8,{dir:'L',bg:N,it:[{i:1,x:230,y:760,ic:G('translate(0 14) scale(.5)',dormindo(0,{face:'smile'})),lb:'deitado',r:130,is:1},{i:1,d:.12,x:335,y:660,no:40},{i:2,x:540,y:1020,ic:G('translate(0 78) scale(.42)',babySit({t:.3,face:'smile',arms:'up'}))+Ln('M-86 30H-58M-92 56H-62M58 30H86M62 56H92',K.INK,6),lb:'andando',r:130,is:1},{i:2,d:.12,x:645,y:920,no:40},{i:4,x:850,y:760,ic:babyHead(0,0,72,'cry',.4),lb:'chorando',r:130,is:1},{i:4,d:.12,x:955,y:660,no:40}]}),
cena($9,{bg:N,it:[{i:-1,x:540,y:800,raw:card(520,480,G('translate(0 -30) scale(2)',IC.tosse())),spin:0},{i:4,x:540,y:1120,pill:'deixe tossir',size:60,fill:K.TEALD},{i:4,d:.1,x:800,y:1090,ok:40}]}),
cena($10,{bg:N,tint:0,it:[{i:-1,x:540,y:760,raw:t=>card(900,600,'')},{i:3,x:0,y:0,raw:t=>G('translate(110 250) scale(.72)',S(rrp(1110,300,108,520,50),K.SWEAT2)+manobra(t)+G(`translate(600 ${f1(800-Math.abs(Math.sin(t*5))*46)}) rotate(-14)`,S(ell(0,0,52,24),K.SKIN)+limb('M40 -6Q330 -190 690 -284',44,K.SWEAT)))},{i:2,x:250,y:610,ic:IC.lungs(),lb:'não respira',r:92,ring:K.CORAL,ls:34},{i:7,x:540,y:1130,raw:G('scale(1.25)',IC.tel192())}],shake:[2,7]}),
duvida(N),
final($12,['Fontes: Sociedade Brasileira de Pediatria','e Ministério da Saúde (Guia Alimentar)'],N)];
''')
P['dianoite']=('v28_dia_pela_noite','Reel O bebê troca o dia pela noite',r'''
GANCHO=['Dormir à noite:','QUANDO ELE APRENDE?'];
const D=t=>QUARTO({t}),Nt=t=>QUARTO({t,night:true});
const bercoVazio=(x,t,inner)=>crib(x,FY,inner||'');
const D0=t=>room({t,rug:{x:540,w:420}});
const lampada=(x)=>`<radialGradient id="lz"><stop offset="0" stop-color="#FFD98A" stop-opacity=".6"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>`+Ln(`M${x} ${FY-30}V${FY-560}`,K.HAIR,14)+S(`M${x-80} ${FY-540}L${x-52} ${FY-680}H${x+52}L${x+80} ${FY-540}Z`,K.YEL)+S(ell(x,FY-20,64,16),K.HAIR)+`<circle cx="${x}" cy="${FY-600}" r="420" fill="url(#lz)"/>`;
const lua=S('M30 -66A70 70 0 1 0 66 34A54 54 0 1 1 30 -66Z',K.YEL);
const SC=[
cena($0,{gancho:1,bg:Nt,who:(t,w)=>bercoVazio(800,t)+mae(440,FY+20,1.2,{t,pose:'hold',face:t>=w(6)?'shock':'worry',bface:t>=w(6)?'smile':'sleep'}),
 it:[{i:6,x:800,y:640,raw:G('scale(1.2)',IC.digital('3:00'))},{i:8,x:190,y:640,raw:t=>sparkle(0,0,1.9,t,0,K.YEL)},{i:8,d:.1,x:130,y:860,raw:t=>sparkle(0,0,1.5,t,2,K.YEL)},{i:8,d:.2,x:440,y:820,raw:t=>sparkle(0,0,1.2,t,3,K.YEL)}],cam:c=>[[0,540,940,1.0],[c.w(0,7),500,860,1.08,.25]]}),
cena($1,{gancho:2,bg:D0,who:(t)=>'',it:[{i:6,x:250,y:700,raw:t=>S(circ(0,0,150),K.SKY)+sol(0,0,.62,t)},{i:7,x:540,y:700,q:'=',size:150,col:K.WHITE},{i:8,x:830,y:700,raw:S(circ(0,0,150),'#26305F')+G('scale(1.1)',lua)},{i:3,x:540,y:1000,raw:G('scale(1.35)',babyHead(0,0,84,'calm',.2))},{i:1,x:200,y:1080,pill:'é normal',size:50,fill:K.TEALD}]}),
cena($2,{dir:'L',bg:D,it:[{i:6,x:300,y:760,raw:G('scale(2.1)',IC.cal('2',K.TEAL))},{i:7,x:540,y:770,q:'ou',size:70,col:K.WHITE},{i:8,x:780,y:760,raw:G('scale(2.1)',IC.cal('3',K.TEAL))},{i:9,x:540,y:1010,pill:'meses',size:64}]}),
cena($3,{bg:D,who:(t)=>mae(420,FY,1.05,{t,pose:'chin',face:'think'}),it:[{i:2,x:760,y:620,q:1,rot:10,bob:1,size:190}]}),
cena($4,{bg:t=>SALA({t}),who:(t)=>mae(310,FY,1,{t,pose:'hold',face:'smile',bface:'smile'}),it:[{i:1,x:780,y:540,raw:t=>sol(0,0,.85,t)},{i:3,x:780,y:750,pill:'casa clara',size:50},{i:5,x:700,y:940,ic:IC.voiceLow(),lb:'sons',r:92},{i:7,x:910,y:940,ic:babyHead(0,0,66,'smile',1)+Ln('M-92 -20L-104 0L-92 20M92 -20L104 0L92 20',K.INK,6),lb:'movimento',r:92,ls:32}]}),
cena($5,{dir:'L',bg:t=>Nt(t)+lampada(880),who:(t)=>berco(400,t),it:[{i:1,x:560,y:560,raw:G('scale(1.15)',lua)},{i:3,x:820,y:700,pill:'luz fraca',size:50},{i:6,x:420,y:860,ic:IC.mute(),lb:'calmo',r:88}]}),
envieCena($6,[G('translate(-40 14)',momHead(44))+G('translate(50 14)',S(circ(0,0,46),K.SKIN)+S('M-48 -4Q-50 -54 0 -54Q50 -54 48 -4Q30 -30 0 -28Q-30 -30 -48 -4Z',K.HAIR)+F(circ(-15,2,5),K.INK)+F(circ(15,2,5),K.INK)+Ln('M-12 20Q0 28 12 20',K.INK,4)),'os dois',36],5,D),
cena($7,{bg:t=>Nt(t)+lampada(930),who:(t)=>armchair(420,FY,mae(420,FY,1,{t,pose:'hold',sit:true,face:'smile',bface:'calm'})),it:[{i:4,x:800,y:640,ic:IC.milk(),lb:'para mamar',r:108},{i:8,x:890,y:560,ok:40}]}),
cena($8,{bg:t=>Nt(t),who:(t,w)=>berco(700,t,{face:t>=w(4)?'sleep':'calm'})+mae(260,FY,1,{t,pose:'point',face:'smile'}),it:[{i:4,x:700,y:780,raw:G('scale(.9)',IC.heart()),bob:1}]}),
cena($9,{dir:'L',bg:D,it:[{i:1,x:540,y:490,pill:'a noite inteira?',size:56},{i:6,x:290,y:770,raw:G('scale(2.1)',IC.cal('6',K.TEAL))},{i:7,x:540,y:780,raw:Ln('M-70 0H56M20 -40L62 0L20 40',K.YEL,20)},{i:8,x:790,y:770,raw:G('scale(2.1)',IC.cal('9',K.TEAL))},{i:9,x:540,y:1030,pill:'meses, a maioria',size:54,fill:K.TEALD}]}),
cena($10,{bg:t=>Nt(t),who:(t)=>G('translate(-270 -760) scale(1.5)',berco(540,t)),it:[{i:5,x:540,y:560,pill:'barriga para cima',size:56,fill:K.TEALD},{i:7,x:880,y:500,ok:48}],cam:c=>[[0,540,960,.98]]}),
cena($11,{bg:t=>SALA({t}),tint:0,it:[{i:1,x:290,y:960,ic:IC.sleepy(),lb:'muito sonolento',r:128,ring:K.CORAL,ls:36},{i:3,x:790,y:960,ic:G('scale(.95)',babyHead(0,0,64,'sleep',1))+G('translate(64 -60)',cross(26)),lb:'não acorda fácil',r:128,ring:K.CORAL,ls:36},ps(6,540,590,1.15)],shake:[6]}),
duvida(D),
final($13,['Fontes: Sociedade Brasileira de Pediatria','e Ministério da Saúde (Caderneta da Criança)'],D)];
''')
P['cabeca']=('v29_bateu_cabeca','Reel Pronto-socorro ou espera? Caiu e bateu a cabeça',r'''
GANCHO=['Bateu a cabeça:','OS SINAIS DE PRONTO-SOCORRO'];
const B=t=>SALA({t});
const tutuGalo=(t,face)=>babySit({t,face})+S(circ(46,-392,20),K.CORAL)+burstArc(46,-396,32,-150,-30,4,t,16);
const SC=[
cena($0,{gancho:1,bg:B,who:(t,w)=>mae(290,FY,1,{t,pose:'shock',face:'shock'})+G(`translate(740 ${FY+6}) scale(1.5)`,tutuGalo(t,t>=w(7)?'sleep':'cry')),
 it:[{i:7,x:900,y:800,raw:TX(0,0,'Z',90,K.WHITE)+TX(54,-56,'z',60,K.WHITE),bob:1},{i:8,x:560,y:640,q:1,rot:8,size:190}],shake:[1]}),
cena($1,{gancho:2,bg:t=>QUARTO({t}),who:(t)=>G('translate(-216 -600) scale(1.4)',berco(540,t)),it:[{i:0,x:260,y:620,pill:'pode',size:70,fill:K.TEALD},{i:3,x:640,y:620,pill:'sem sinal de alerta',size:46},{i:8,x:910,y:560,ok:44}],cam:c=>[[0,540,950,.98]]}),
cena($2,{dir:'L',bg:t=>QUARTO({t}),it:[{i:-1,x:540,y:800,raw:t=>S(circ(0,0,230),K.WHITE)+Ln(circ(0,0,230),K.INK,14)+[...Array(12)].map((_,i)=>F(circ(Math.sin(i*Math.PI/6)*186,-Math.cos(i*Math.PI/6)*186,i%3?8:14),K.INK)).join('')+Ln(`M0 0L${f1(Math.sin(t*2.4)*150)} ${f1(-Math.cos(t*2.4)*150)}`,K.INK,14)+Ln('M0 0L70 60',K.INK,18)},{i:4,x:540,y:800,raw:bigX(210),spin:-30}],shake:[4]}),
cena($3,{bg:t=>QUARTO({t}),who:(t,w)=>mae(280,FY,1,{t,pose:'stand',face:'smile'})+G(`translate(730 ${FY+6}) scale(1.5)`,babySit({t,face:'smile',arms:t>=w(3)?'up':'down'})),it:[{i:1,x:720,y:540,raw:t=>sol(0,0,.75,t)},{i:5,x:930,y:700,ok:46}]}),
cena($4,{dir:'U',bg:B,tint:4,it:[ps(4,540,800,1.9),{i:2,x:540,y:1090,pill:'sinais de alerta',size:58,fill:K.CORAL}],shake:[4]}),
cena($5,{bg:B,tint:0,it:[{i:0,x:230,y:740,ic:IC.tonto(),lb:'desmaio',r:128,ring:K.CORAL},{i:1,x:540,y:1010,ic:IC.convulsao(),is:.95,lb:'convulsão',r:128,ring:K.CORAL},{i:4,x:850,y:740,ic:IC.vomit(),lb:'3 vômitos ou mais',r:128,ring:K.CORAL,ls:34},{i:4,d:.12,x:940,y:640,raw:S(circ(0,0,46),K.CORAL)+TX(0,20,'3+',50,K.WHITE)}]}),
cena($6,{dir:'L',bg:B,tint:0,it:[{i:-1,x:540,y:780,raw:card(520,480,G('translate(-30 10) scale(2.2)',IC.sleepy()))},{i:2,x:540,y:1110,pill:'difícil de acordar',size:56,fill:K.CORAL}],shake:[2]}),
cena($7,{bg:B,tint:0,it:[{i:-1,x:540,y:780,raw:card(560,500,G('translate(-8 14) scale(2.3)',IC.nariz()))},{i:5,x:300,y:1110,pill:'nariz',size:54,fill:K.CORAL},{i:8,x:760,y:1110,pill:'ouvido',size:54,fill:K.CORAL}],kick:[0,2]}),
cena($8,{dir:'L',bg:B,tint:0,it:[{i:1,x:540,y:480,pill:'no bebê',size:56},{i:2,x:230,y:760,ic:babyHead(0,0,68,'cry',.4),lb:'choro sem parar',r:126,ring:K.CORAL,ls:34,is:1.1},{i:6,x:850,y:760,ic:IC.naoMama(),lb:'não quer mamar',r:126,ring:K.CORAL,ls:34},{i:8,x:540,y:990,ic:IC.moleira(),lb:'moleira estufada',r:126,ring:K.CORAL,ls:34}]}),
envieCena($9,[G('translate(0 16)',momHead(52)),'quem fica com ele',32],3,B),
cena($10,{bg:B,tint:6,who:(t,w)=>S(rrp(330,FY-420,420,420,18),K.WHITE)+S(rrp(356,FY-380,368,150,12),K.STRIPE)+S(rrp(356,FY-206,368,150,12),K.STRIPE)+S(rrp(310,FY-470,460,70,34),K.MINT),
 it:[{i:3,x:870,y:FY-235,raw:Ln('M0 -235V235M-34 -200L0 -235L34 -200M-34 200L0 235L34 200',K.YEL,16)},{i:4,x:860,y:980,pill:'90 cm',size:64,fill:K.CORAL},{i:-1,x:540,y:900,raw:G('rotate(-24) scale(.9)',dormindo(0,{face:'shock'}))},{i:6,x:300,y:560,raw:G('scale(.95)',IC.hospital())}],shake:[0,6],cam:c=>[[0,560,940,1.0]]}),
cena($11,{bg:B,who:(t)=>mae(300,FY,1,{t,pose:'hold',face:'calm',bface:'smile'}),it:[{i:4,x:770,y:740,raw:G('scale(2)',IC.cal('2',K.TEAL))},{i:5,x:770,y:960,pill:'dias de olho',size:50}]}),
cena($12,{dir:'L',bg:B,it:[{i:-1,x:540,y:800,raw:card(560,520,G('translate(-20 20) scale(2.4)',IC.galo()))},{i:1,x:540,y:1120,pill:'compressa fria',size:60,fill:K.TEALD}]}),
duvida(B),
final($14,'Fonte: Sociedade Brasileira de Pediatria',B)];
''')
P['sol']=('v30_banho_de_sol','Reel Vó disse: banho de sol no bebê',r'''
GANCHO=['Antes dos 6 meses,','O QUE MUDOU?'];
const amarelo=(fn)=>{const k=[K.SKIN,K.SKIN2,K.BLUSH];[K.SKIN,K.SKIN2,K.BLUSH]=['#F2CE5A','#DDB23E','#E9A94A'];const r=fn();[K.SKIN,K.SKIN2,K.BLUSH]=k;return r};
const PQ=t=>parque(t),B=t=>SALA({t});
const guarda=(x,y,s)=>G(`translate(${x} ${y}) scale(${s})`,Ln('M0 -300V330',K.HAIR,16)+S('M-260 -260Q-240 -470 0 -480Q240 -470 260 -260Q200 -300 130 -262Q66 -300 0 -262Q-66 -300 -130 -262Q-200 -300 -260 -260Z',K.CORAL)+S('M-130 -262Q-100 -420 0 -480Q100 -420 130 -262Q66 -300 0 -262Q-66 -300 -130 -262Z',K.WHITE));
const SC=[
cena($0,{gancho:1,bg:t=>PQ(t)+sol(560,600,1.05,t),who:(t,w)=>avo(260,FY,1,{t,pose:'point',face:'smile'})+mae(800,FY,1,{t,pose:'hold',face:t>=w(7)?'think':'calm',bface:'calm'}),it:[{i:9,x:540,y:960,q:1,size:170,rot:8}],kick:[7],cam:c=>[[0,540,940,1.0],[c.w(0,7),550,860,1.07,.25]]}),
cena($1,{gancho:2,bg:PQ,it:[{i:2,x:270,y:860,raw:G('scale(1.9)',IC.cal('6'))+G('translate(0 170)',pill('meses',42))},{i:-1,x:740,y:820,raw:t=>sol(0,0,1.35,t)},{i:6,x:740,y:820,raw:bigX(170),spin:-30}],shake:[6]}),
cena($2,{dir:'L',bg:B,it:[{i:-1,x:540,y:770,raw:t=>card(520,500,amarelo(()=>G('scale(1)',babyHead(0,20,160,'calm',t))))},{i:3,x:540,y:470,pill:'amarelão',size:56,fill:K.YEL,col:K.INK},{i:6,x:850,y:960,raw:t=>sol(0,0,.7,t)},{i:8,x:850,y:960,raw:bigX(90),spin:-30},{i:8,x:420,y:1120,pill:'contraindicado',size:56,fill:K.CORAL}],shake:[8]}),
cena($3,{bg:B,it:[{i:-1,x:540,y:820,raw:t=>G('scale(2.6)',IC.vitD())},{i:3,x:820,y:560,q:1,rot:10,bob:1,size:180}]}),
cena($4,{dir:'L',bg:B,it:[{i:1,x:300,y:620,raw:card(300,300,G('scale(1.4)',IC.steth()))},{i:2,x:760,y:620,raw:card(300,300,G('scale(1.25)',IC.vitD()))},{i:3,x:540,y:960,raw:Ln('M-330 0H330',K.WHITE,20)},{i:5,x:220,y:960,raw:S(circ(0,0,30),K.TEAL)+G('translate(20 80)',pill('1ª semana',42))},{i:9,x:860,y:960,raw:S(circ(0,0,30),K.CORAL)+G('translate(0 80)',pill('2 anos',42))}]}),
envieCena($5,[(()=>{const a=[K.HAIR];K.HAIR='#E3E4E6';const g=momHead(52);K.HAIR=a[0];return G('translate(0 16)',g+Ln(circ(-18,4,14),K.INK,4)+Ln(circ(18,4,14),K.INK,4))})(),'a avó',38],3,B),
cena($6,{bg:t=>PQ(t)+sol(170,560,.6,t),who:(t,w)=>(t>=w(3)?PG(t,w(3),560,1140,guarda(0,0,1.15)):'')+mae(400,FY,1,{t,pose:'hold',face:'smile',bface:'smile'}),it:[{i:3,x:870,y:500,pill:'sombra',size:50},{i:4,x:890,y:700,ic:IC.onesie(),lb:'roupa',r:86},{i:6,x:890,y:940,ic:IC.chapeu(),lb:'chapéu',r:86}]}),
cena($7,{bg:B,it:[{i:-1,x:350,y:800,raw:card(440,520,G('scale(2.5)',IC.protetor()))},{i:4,x:800,y:660,raw:G('scale(1.5)',IC.cal('6'))},{i:4,x:800,y:820,pill:'antes dos 6 meses',size:36},{i:6,x:350,y:800,raw:bigX(150),spin:-30},{i:8,x:540,y:1130,pill:'não recomendado',size:54,fill:K.CORAL}],shake:[6]}),
cena($8,{dir:'L',bg:PQ,it:[{i:0,x:540,y:500,pill:'depois dos 6 meses',size:50},{i:4,x:300,y:820,ic:IC.onesie(),lb:'roupa',r:140},{i:4,d:.15,x:415,y:712,ok:40},{i:6,x:780,y:820,ic:IC.protetor(),lb:'protetor infantil',r:140,ls:36},{i:6,d:.15,x:895,y:712,ok:40}]}),
cena($9,{bg:t=>PQ(t),it:[{i:-1,x:540,y:620,raw:t=>sol(0,0,1.1,t)},{i:3,x:290,y:920,raw:G('scale(1.25)',IC.digital('10h'))},{i:6,x:540,y:925,raw:Ln('M-50 0H40M8 -32L46 0L8 32',K.WHITE,18)},{i:7,x:790,y:920,raw:G('scale(1.25)',IC.digital('15h'))},{i:8,x:540,y:1110,pill:'evite o sol',size:56,fill:K.CORAL}],shake:[1]}),
cena($10,{bg:B,it:[{i:-1,x:330,y:760,raw:t=>card(420,420,amarelo(()=>babyHead(0,14,128,'calm',t)))},{i:3,x:330,y:1040,pill:'amarelado',size:50,fill:K.YEL,col:K.INK},{i:6,x:780,y:760,raw:card(340,340,G('scale(1.6)',IC.steth()))},{i:6,d:.15,x:930,y:600,ok:44}]}),
duvida(B),
final($12,'Fonte: Sociedade Brasileira de Pediatria',B)];
''')
P['pilha']=('v31_pilha','Reel Pronto-socorro ou espera? Engoliu pilha',r'''
GANCHO=['Engoliu pilha?','O QUE FAZER AGORA'];
const B=NATAL_SALA,L=t=>SALA({t});
const corpo=(t,w)=>card(620,700,G('translate(-40 20)',S('M-190 330V120Q-190 20 -80 0V-60H80V0Q190 20 190 120V330Z',K.SKIN)+babyHead(0,-160,130,'sick',t)+Ln('M0 -70V180',K.PINK,44)+S('M-30 180Q-90 200 -76 260Q-50 310 20 296Q70 280 60 230Q50 180 20 180Z',K.PINK)+(t>=w(0)?burst(0,50,58,10,t,K.CORAL,24)+G('translate(0 50) scale(.72)',IC.pilhaBotao()):'')));
const SC=[
cena($0,{gancho:1,bg:B,who:(t,w)=>mae(240,FY,1,{t,pose:'shock',face:'shock'})+G(`translate(590 ${FY+6}) scale(1.5)`,babySit({t,face:'calm'})),it:[{i:-1,x:900,y:1560,raw:G('scale(1.3)',IC.carrinho(1))},{i:2,x:600,y:640,raw:G('scale(1.15)',IC.pilhaBotao())+G('translate(74 -70)',TX(0,30,'?',100,K.CORAL)),bob:1}],shake:[0],cam:c=>[[0,540,940,1.0],[c.w(0,2),560,900,1.08,.25]]}),
cena($1,{gancho:2,bg:L,tint:1,it:[ps(1,540,760,1.8),{i:3,x:540,y:1010,pill:'na hora',size:66,fill:K.CORAL},{i:4,x:540,y:1140,pill:'sem esperar sintoma',size:46}],shake:[1]}),
cena($2,{bg:L,who:(t)=>mae(400,FY,1.05,{t,pose:'chin',face:'worry'}),it:[{i:3,x:780,y:650,q:1,rot:10,bob:1,size:200}]}),
cena($3,{dir:'L',bg:L,tint:7,it:[{i:-9,at:.04,x:430,y:790,raw:null}].slice(1),who:(t,w)=>G('translate(410 800)',corpo(t,w)),fx:(t,w)=>(t>=w(10)?PG(t,w(10),880,640,S(circ(0,0,110),K.WHITE)+Ln(circ(0,0,110),K.CORAL,14)+TX(0,30,'2 h',84,K.CORAL)):'')+PG(t,w(2),880,870,pill('esôfago',44))+PG(t,w(7),600,1170,pill('lesão grave',54,K.CORAL,K.WHITE)),shake:[7],kick:[0,10]}),
cena($4,{bg:L,it:[{i:-1,x:540,y:790,raw:card(500,500,G('scale(2.4)',IC.vomit()))},{i:2,x:540,y:790,raw:bigX(180),spin:-30},{i:3,x:540,y:1120,pill:'não provoque vômito',size:52,fill:K.CORAL}],shake:[2]}),
cena($5,{dir:'L',bg:L,it:[{i:2,x:300,y:800,ic:IC.bottle(),lb:'leite',r:150},{i:2,d:.15,x:425,y:680,no:46},{i:5,x:780,y:800,ic:IC.cup(),lb:'outro líquido',r:150},{i:5,d:.15,x:905,y:680,no:46}]}),
cena($6,{bg:L,it:[{i:-1,x:540,y:800,raw:t=>card(560,500,babyHead(0,10,160,'shock',t)+limb(`M300 150Q200 130 ${f1(70+Math.sin(t*5)*14)} 96`,40,K.SKIN))},{i:7,x:540,y:800,raw:bigX(180),spin:-30}],shake:[7]}),
envieCena($7,[IC.carrinho(1),'brinquedo a pilha',34],6,B),
cena($8,{bg:L,who:(t)=>mae(290,FY,1,{t,pose:'chin',face:'think'})+G(`translate(740 ${FY+6}) scale(1.5)`,babySit({t,face:'calm'})),it:[{i:3,x:560,y:620,q:1,rot:8,bob:1,size:190}]}),
cena($9,{bg:L,tint:0,it:[{i:0,x:210,y:980,ic:IC.babando(),lb:'babando muito',r:112,ring:K.CORAL,ls:34},{i:2,x:540,y:980,ic:IC.vomit(),lb:'vomitando',r:112,ring:K.CORAL,ls:34},{i:5,x:870,y:980,ic:IC.engolir(),lb:'difícil engolir',r:112,ring:K.CORAL,ls:34},ps(6,540,600,1.15)],shake:[6]}),
cena($10,{dir:'L',bg:L,tint:5,it:[{i:1,x:540,y:780,raw:card(520,440,G('scale(2.3)',IC.imas()))},{i:5,x:540,y:1090,pill:'também é urgência',size:54,fill:K.CORAL}],shake:[5]}),
cena($11,{bg:B,it:[{i:2,x:290,y:740,ic:IC.carrinho(0),lb:'da idade dele',r:146,is:1.05},{i:7,x:700,y:940,ic:IC.selo(),lb:'selo do Inmetro',r:146},{i:9,x:820,y:820,ok:44}]}),
duvida(L),
final($13,['Fontes: Sociedade Brasileira de Pediatria','e Fundação Hospitalar de Minas Gerais (Fhemig)'],L)];
''')
P['leite']=('v32_leite_fraco','Reel Vó disse: seu leite é fraco',r'''
GANCHO=['Leite fraco?','COMO SABER SE ELE MAMA BEM'];
const Q=t=>QUARTO({t}),B=t=>SALA({t});
const copo=(c,c2,k,t)=>S('M-110 -170H110L88 190Q0 214 -88 190Z',K.WHITE)+`<clipPath id="cp${c2.slice(1)}"><path d="M-98 -160H98L78 182Q0 202 -78 182Z"/></clipPath><g clip-path="url(#cp${c2.slice(1)})">`+F(`M-130 ${f1(200-300*k+Math.sin(t*4)*4)}H130V220H-130Z`,c)+F(`M-130 ${f1(200-300*k+Math.sin(t*4)*4)}H130V${f1(216-300*k)}H-130Z`,c2)+'</g>'+Ln('M-110 -170H110L88 190Q0 214 -88 190Z',K.INK,6);
const SC=[
cena($0,{gancho:1,bg:Q,who:(t,w)=>armchair(380,FY,mae(380,FY,1,{t,pose:'hold',sit:true,face:t>=w(4)?'worry':'calm',bface:'calm'})),fx:(t,w)=>t>=w(4)?PG(t,w(4),850,FY,avo(0,0,.98,{t,pose:'point',face:'think'})):'',it:[{i:1,x:760,y:560,ic:IC.milk(),r:104}],cam:c=>[[0,540,940,1.0],[c.w(0,4),600,920,1.04,.3]]}),
cena($1,{gancho:2,bg:Q,it:[{i:-1,x:540,y:800,raw:card(520,420,G('translate(0 -10) scale(2.3)',IC.milk()))},{i:1,x:540,y:1060,pill:'leite fraco',size:56},{i:2,x:540,y:1060,raw:Ln('M-200 0H200',K.CORAL,16)},{i:3,x:790,y:600,raw:S(rrp(-150,-50,300,100,24),K.CORAL)+TX(0,20,'NÃO EXISTE',48,K.WHITE),rot:8,spin:10}],shake:[3]}),
cena($2,{dir:'L',bg:Q,who:(t)=>mae(400,FY,1.05,{t,pose:'chin',face:'think'}),it:[{i:3,x:780,y:640,q:1,rot:10,bob:1,size:200}]}),
cena($3,{bg:Q,it:[{i:1,x:540,y:490,pill:'começo da mamada',size:50},{i:-1,x:360,y:830,raw:t=>copo('#D8EAF3','#EAF5FA',eo(t/.9),t)},{i:4,x:780,y:720,ic:IC.tear(),lb:'mais água',r:116},{i:8,x:780,y:1040,pill:'mata a sede',size:50,fill:K.TEALD}]}),
cena($4,{dir:'L',bg:Q,it:[{i:1,x:540,y:490,pill:'fim da mamada',size:50},{i:-1,x:360,y:830,raw:t=>copo('#F6E2A8','#FBF0CF',eo(t/.9),t)},{i:4,x:780,y:720,ic:IC.drop(K.YEL),lb:'mais gordura',r:116},{i:9,x:780,y:1040,pill:'ajuda no peso',size:50,fill:K.TEALD}]}),
envieCena($5,[IC.mama(),'amiga que amamenta',28],5,Q),
cena($6,{bg:Q,who:(t)=>mae(330,FY,1.02,{t,pose:'hold',face:'think',bface:'smile'}),it:[{i:5,x:790,y:660,q:1,rot:10,bob:1,size:200}]}),
cena($7,{dir:'U',bg:B,it:[...[0,1,2,3,4,5].map(k=>({i:0,d:k*.1,x:200+(k%3)*200,y:560+Math.floor(k/3)*210,ic:IC.xixi(),r:84,bob:.5})),{i:4,x:400,y:960,pill:'6 ou mais por dia',size:48,fill:K.TEALD},{i:10,x:840,y:900,ic:IC.balanca(),lb:'ganho de peso',r:130,ls:34},{i:10,d:.15,x:940,y:790,ok:42}]}),
cena($8,{bg:Q,who:(t)=>mae(300,FY,1,{t,pose:'hold',face:'smile',bface:'calm'}),it:[{i:1,x:660,y:700,raw:S(circ(0,0,100),K.TEAL)+TX(0,36,'8',110,K.WHITE)},{i:2,x:785,y:705,q:'a',size:70,col:K.WHITE},{i:3,x:910,y:700,raw:S(circ(0,0,100),K.TEAL)+TX(0,36,'12',100,K.WHITE)},{i:5,x:785,y:880,pill:'vezes por dia',size:46},{i:8,x:785,y:1030,pill:'é normal',size:54,fill:K.TEALD}]}),
cena($9,{bg:Q,it:[{i:3,x:280,y:780,ic:IC.mama(),lb:'mama mais',r:140},{i:3,d:.15,x:440,y:640,raw:G('scale(1)',IC.arrowUp(K.GREEN)),bob:1},{i:4,x:540,y:790,raw:Ln('M-50 0H40M8 -32L46 0L8 32',K.YEL,18)},{i:5,x:800,y:780,ic:IC.milk(),lb:'mais leite',r:140},{i:5,d:.15,x:960,y:640,raw:G('scale(1)',IC.arrowUp(K.GREEN)),bob:1}]}),
cena($10,{dir:'L',bg:B,tint:0,it:[{i:2,x:290,y:980,ic:IC.balanca(),lb:'não ganha peso',r:126,ring:K.CORAL,ls:36},{i:2,d:.15,x:395,y:880,raw:G('scale(.7)',IC.arrowDown(K.CORAL))},{i:6,x:790,y:980,ic:IC.diaper(),lb:'pouco xixi',r:126,ring:K.CORAL,ls:36},{i:9,x:540,y:620,raw:card(340,320,G('scale(1.55)',IC.steth()))}],shake:[9]}),
duvida(Q),
final($12,['Fontes: Ministério da Saúde','e Sociedade Brasileira de Pediatria'],Q)];
''')
v2=open('v2_engasgo_dinamico.html').read().split('\n')
i0=next(i for i,l in enumerate(v2) if l.startswith('// bebê de lado'));i1=next(i for i,l in enumerate(v2) if l.startswith('function counter'))
MAN='\n'.join(v2[i0:i1])+'\nfunction manobra(t){return maneuver(t,{prone:true})}'
for k,(slug,tit,js) in P.items():
    fr=R[k]
    for i in range(len(fr)-1,-1,-1): js=js.replace('$%d,'%i,json.dumps(fr[i],ensure_ascii=False)+',')
    assert '$' not in js.replace('${',''), k
    if k=='ceia': js=js.replace('//MANOBRA',MAN)
    open(slug+'_dinamico.html','w').write(HEAD%(tit,js))
    print(slug,len(fr))
