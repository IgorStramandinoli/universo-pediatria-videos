# Capas dos Reels, do mais novo para o mais antigo (mesma ordem da grade do perfil).
# Título tirado do gancho do roteiro aprovado.
# REGRA DO IGOR (16/12/2026): o FUNDO muda conforme o tema, e nunca se repete entre capas vizinhas.
#   - Escolha o lugar em cenarios_capa.js (CN.*) pelo assunto: alimentação = cozinha, jantar ou feira; vacina = posto ou rua;
#     recém-nascido = maternidade; troca = trocador; sono = quarto; mosquito = quintal; passeio = parque, varanda ou carro.
#   - Compare com as 6 capas anteriores (a grade _grade.jpg): lugar E cor de fundo têm de ser diferentes.
#   - Varie também a pose: colo, cadeirão, berço, banheira, trocador, sentada. Nada de repetir "mãe em pé com o bebê no colo".
#   - O que fica: personagens grandes no alto e o título grande amarelo na frente.
P = '/home/claude/dyn/v17_umbigo_dinamico.html'
def c(l1, l2, draw, **k): return dict(page=P, cena=0, t=.9, l1=l1, l2=l2, draw=draw, **k)
def cp(slug, l1, l2, draw, **k): return dict(page='/home/claude/dyn/%s_dinamico.html' % slug, cena=0, t=.9, l1=l1, l2=l2, draw=draw, **k)
CAPAS = {
  # ---- 21 a 29/12/2026 (gancho duplo) ----
  'v26_agua_cha': cp('v26_agua_cha', 'Chazinho no calor', 'Pode dar?',
      "CN.cozinha(t)+CN.avo(270,1780,1.5,{t,pose:'point',face:'smile'})+CN.mae(800,1800,1.5,{t,pose:'hold',face:'think',bface:'calm'})+CN.at(560,560,1.5,IC.cha(.4))"),
  'v27_ceia_natal': cp('v27_ceia_natal', 'Ceia de Natal', 'O bebê pode?',
      "CN.cor('#1E5B47')+CN.listras('#256A53',60,1500)+pisca(.2,300)+CN.chao(1500,'#8A4B2E','#743C23')+arvore(150,1540,2.1,t)+CN.mae(400,1790,1.45,{t,pose:'feed',face:'smile'})+CN.cadeirao(770,1760,1.3,{face:'smile'})+CN.at(690,900,1.25,IC.uva())"),
  'v28_dia_pela_noite': cp('v28_dia_pela_noite', 'Ele troca o dia', 'Pela noite?',
      "CN.quartoNoite(t)+CN.abajur(130,1010,1.2)+CN.mae(480,1830,1.75,{t,pose:'hold',face:'shock',bface:'smile'})+CN.at(850,820,1.5,IC.digital('3:00'))+sparkle(110,560,2,t,0,K.YEL)", y=1200),
  'v29_bateu_cabeca': cp('v29_bateu_cabeca', 'Bateu a cabeça', 'Pode dormir?',
      "CN.quartoCasal({wall:'#1F8E86',pc:'#289B92',hora:'dia',cort:'#FFE3A0',cab:'#14625D',col:'#FFE3A0',piso:'#8A5535',piso2:'#754527',jx:420})+CN.mae(240,1800,1.5,{t,pose:'shock',face:'shock'})+CN.at(720,1800,2.5,babySit({t,face:'cry'})+S(circ(50,-392,22),K.CORAL)+burstArc(50,-396,36,-150,-30,4,t,16))", y=1440),
  'v30_banho_de_sol': cp('v30_banho_de_sol', 'Vó disse:', 'Banho de sol?',
      "CN.cor('#FFD45C')+CN.brilho(540,420,620,'#FFF6C9',.9)+sol(540,430,1.9,t)+F('M-200 1010Q200 880 560 990Q900 890 1280 1020V2120H-200Z','#4F9E63')+F('M-200 1330Q540 1250 1280 1330V2120H-200Z','#3F8A55')+CN.avo(250,1800,1.5,{t,pose:'point',face:'smile'})+CN.mae(810,1810,1.5,{t,pose:'hold',face:'worry',bface:'calm'})"),
  'v31_pilha': cp('v31_pilha', 'Sumiu a pilha', 'Engoliu?',
      "CN.cor('#5B3F94')+CN.listras('#664AA1',64,1500)+CN.janela(60,260,250,320,'tarde','#F6C667')+CN.chao(1480,'#3F2C63','#352454')+CN.E(540,1720,560,130,'#F6C667')+CN.E(540,1720,450,96,'#FBE0A0')+CN.mae(230,1780,1.45,{t,pose:'shock',face:'shock'})+CN.at(690,1790,2.35,babySit({t,face:'calm'}))+CN.at(860,470,2.1,IC.pilhaBotao())+CN.at(850,1640,1.5,IC.carrinho(1))", y=1400),
  'v32_leite_fraco': cp('v32_leite_fraco', 'Vó disse:', 'Leite fraco?',
      "CN.quartoBebe({t,wall:'#EE9DB0',pc:'#F3B0C0',cort:'#FFFDF6'})+CN.at(400,1700,1.5,armchair(0,0,''))+CN.mae(400,1720,1.5,{t,pose:'hold',sit:true,face:'worry',bface:'calm'})+CN.avo(890,1790,1.5,{t,pose:'chin',face:'think'})+CN.at(690,480,1.5,IC.milk())"),
  # ---- próximos (roteiros ainda "Para validar"; confira o título com o gancho aprovado antes de usar) ----
  'prox_diarreia': c('Diarreia no calor', 'Cortar a comida?',
      "CN.varanda(t)+CN.mae(300,1790,1.5,{t,pose:'chin',face:'think'})+CN.cadeirao(760,1760,1.22,{face:'sick'})"),
  'prox_bebe2meses': c('Com 2 meses, ele já', 'Puxa conversa',
      "CN.parque(t)+CN.mae(520,1830,1.7,{t,pose:'hold',face:'smile',bface:'smile'})+CN.toalha()+CN.at(170,560,1,bubble(230,170,G('translate(0 4) scale(.8)',IC.heart('#EC6B7F')),'br'))", y=1240),
  'prox_sonocalor': c('Noite quente', 'Com que roupa?',
      "CN.quartoCasal({wall:'#B8433F',pc:'#C24E47',hora:'quente',cort:'#F6C667',cab:'#6B2430',col:'#F6C667',jx:390})+CN.ventilador(190,560,1)+CN.mae(760,1800,1.5,{t,pose:'hold',face:'worry',bface:'sick',bflush:true})+G('translate(930 420) scale(1.1)',IC.onesie())"),
  'prox_colocarro': c('Viagem curta', 'Vai no colo?',
      "CN.carro(t)+CN.mae(270,1830,1.5,{t,pose:'hold',sit:true,face:'think',bface:'calm'})+CN.bebeConforto(800,1010,1.35)+CN.balao(800,360,80,'?')+CN.bancosFrente()"),
  'prox_ovoamendoim': c('Ovo e amendoim', 'Só com 1 ano?',
      "CN.feira(t)+CN.mae(540,1800,1.5,{t,pose:'hold',face:'think',bface:'smile'})+CN.banca(t)", y=1090),
  'prox_febrevacina': c('Febre da vacina', 'Tem hora?',
      "CN.rua(t)+CN.mae(300,1830,1.6,{t,pose:'hold',face:'worry',bface:'sick',bflush:true})+CN.selo(760,760,IC.thermo(),130)"),
  # ---- publicados ----
  'v17_umbigo': c('Vó disse:', 'Álcool no umbigo?',
      "CN.trocadorLugar({px:-570})+CN.avo(590,1620,1.45,{t,pose:'point',face:'think'})+CN.at(890,390,1.35,alc(8))+CN.trocador(70,1030,940)+CN.deitado(630,935,1.25,{coto:true})+CN.braco(455,700,420,790,560,860,'#D9768A')", y=1200),
  'v18_colo': c('Só dorme', 'No colo?',
      "CN.quartoNoite(t)+CN.abajur(960,1000,1.1)+CN.at(430,1700,1.5,armchair(0,0,mom({t,pose:'hold',sit:true,face:'worry',bface:'sleep'}).replace(/<\\/g>$/,babyHead(-106,-645,62,'sleep',t)+'</g>')))"),
  'v16_golfada': c('Golfada ou', 'Vômito?',
      "CN.salaSofa(t)+CN.mae(540,1800,1.6,{t,pose:'hold',face:'worry',bface:'sick'})+CN.selo(860,700,IC.vomit())"),
  'v20_bebe1mes': c('Bebê de 1 mês', 'Só mama e dorme?',
      "CN.quartoBebe({t})+CN.mobile(700,520,1.15)+CN.mae(250,1700,1.45,{t,pose:'stand',face:'smile'})+CN.berco(690,1470,1.15,CN.dorme(50,-255,1.08))", y=1400, selo='1 mês', seloX=860, seloY=860),
  'v15_assadura': c('Bebê vive', 'Assado?',
      "CN.trocadorLugar({wall:'#B9A3E0',pad:CN.listras,pc:'#C6B3E8',piso:'#8A6BB0',piso2:'#785A9C'})+CN.mae(560,1620,1.5,{t,pose:'stand',face:'worry'})+CN.trocador(70,1030,940,'#FFFDF6','#EADFF6','#FF9F5A')+CN.deitado(630,935,1.25,{face:'cry',verm:true})+CN.braco(700,680,830,790,690,850,K.SWEAT)+CN.selo(200,560,IC.diaper(),110)", y=1200),
  'v14_dentes': c('Vó disse:', 'Dente dá febre?',
      "CN.salaVo(t)+CN.avo(580,1800,1.6,{t,pose:'hold',face:'think',bface:'sick',bflush:true})"),
  'v2_engasgo': c('Bebê', 'Engasgou!',
      "CN.jantar(t)+CN.cadeirao(330,1760,1.25,{face:'shock',flush:true})+CN.mae(790,1790,1.5,{t,pose:'shock',face:'shock'})+CN.balao(140,560,70,'!!')"),
  'v7_colica': c('Chora todo dia?', 'É cólica?',
      "CN.quartoCasal()+CN.mae(660,1790,1.65,{t,pose:'hold',sit:true,face:'worry',bface:'cry'})"),
  'v8_vacinas': c('Vacina que', 'Dói menos',
      "CN.posto(t)+CN.cadeira(560,1760,1.55)+CN.mae(560,1780,1.6,{t,pose:'hold',sit:true,face:'smile',bface:'smile'})"),
  'v12_banho': c('O perigo da', 'Toalha',
      "CN.banheiro(t)+CN.mae(240,1780,1.45,{t,pose:'chin',face:'think'})+CN.at(690,1740,1.45,tubStand(0,0,G('translate(0 -370) scale(.9)',babySit({t,face:'smile',arms:'up'})),.5,t))"),
  'v11_madrugada': c('Chora às', '3 da manhã?',
      "CN.quartoNoite(t)+CN.mae(250,1720,1.45,{t,pose:'shock',face:'worry'})+CN.berco(690,1520,1.2,G('translate(0 -190) scale(1.3)',babySit({t,face:'cry',arms:'up'})))+CN.at(230,360,1.35,IC.digital('3:00'))", y=1400),
  'v4_alimentacao': c('Mel na', 'Papinha?',
      "CN.cozinha(t)+CN.mae(290,1790,1.5,{t,pose:'feed',face:'think'})+CN.at(665,890,1.5,IC.spoon())+CN.cadeirao(780,1760,1.22,{face:'smile'})+CN.at(560,610,1.2,IC.honey())"),
  'v13_dengue': c('Dengue no bebê', 'Febre baixou?',
      "CN.quintal(t)+CN.mae(540,1800,1.6,{t,pose:'hold',face:'worry',bface:'sick',bflush:true})+CN.at(230,560,1.7,IC.mosquito())+CN.at(880,640,1.1,IC.mosquito(),-14)"),
  'v6_ictericia': c('Bebê', 'Amarelinho?',
      "CN.maternidade(t)+(()=>{const k=[K.SKIN,K.SKIN2,K.BLUSH,K.SAL,K.SAL2];let m=CN.mae(270,1780,1.5,{t,pose:'chin',face:'worry'})+CN.R(400,820,650,260,40,'#A9D6EE');[K.SKIN,K.SKIN2,K.BLUSH,K.SAL,K.SAL2]=['#FFD23F','#DDB22E','#F2A23C','#FF9FB0','#E8839A'];m+=CN.dorme(750,1010,1.15,{face:'calm',mac:'#FFFDF6',mac2:'#D5E3EA'});[K.SKIN,K.SKIN2,K.BLUSH,K.SAL,K.SAL2]=k;return m+CN.R(380,1050,690,64,20,'#FFFDF6')+CN.R(440,1110,30,560,8,'#8A97A5')+CN.R(970,1110,30,560,8,'#8A97A5')+CN.R(420,1400,600,170,14,'#FFFDF6')})()", y=1270),
  'v3_sono': c('O berço mais lindo', 'É seguro?',
      "CN.quartoBebe({t,wall:'#E8C98F',pad:CN.estrelas,pc:'#F2DBAE',cort:'#5AA9D6',piso:'#9A6A48',piso2:'#85583A',tap:'#5AA9D6',tap2:'#9CD0EA'})+CN.mobile(640,520,1.1)+CN.berco(540,1470,1.5,CN.at(225,-285,1.1,CN.C(0,-60,52,'#A9714B')+CN.C(-40,-105,20,'#A9714B')+CN.C(40,-105,20,'#A9714B')+CN.C(0,-48,22,'#E3B98D')+F(circ(-18,-70,6),K.INK)+F(circ(18,-70,6),K.INK)+CN.E(0,30,56,60,'#A9714B'))+G('translate(-215 -300) scale(1.1)',IC.cushion())+G('translate(20 -250) scale(1.3)',babyLie({t,face:'sleep'})),'#FFFDF6','#EC7F92')", y=1400),
  'v5_telas': c('Desenho', 'Educativo?',
      "CN.salaTV(t)+CN.bebe(250,1080,1.75,{face:'shock'})"),
  'v1_febre': c('Termômetro em', '39 graus?',
      "CN.quartoCasal({wall:'#1F6E78',pc:'#24808A',hora:'noite',cort:'#E2703F',cab:'#8A4B2E',col:'#E2703F',piso:'#7A4527',piso2:'#683A20',jx:690})+CN.abajur(130,900,1.3)+CN.mae(420,1700,1.45,{t,pose:'shock',face:'shock'})+CN.R(-40,1120,1160,700,60,'#E2703F')+CN.dorme(720,1085,1.25,{face:'sick',flush:true})+CN.selo(905,790,IC.thermo(),115)", y=1300),
}
