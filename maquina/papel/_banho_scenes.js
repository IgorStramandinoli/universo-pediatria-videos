// ---------- scenes (Banho do bebê, estilo traço, com chicote entre cenas) ----------
document.querySelector('defs').insertAdjacentHTML('beforeend','<filter id="mb" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur id="mbB" stdDeviation="0 0"/></filter><filter id="mb2" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur id="mbB2" stdDeviation="0 0"/></filter>');
function dotsSVG(){return ''}
function reset(){show('dim',0);$('overlay').innerHTML='';$('qm').innerHTML='';$('thoughts').innerHTML='';
  ['momStand','momDoor','towel','waist','thermo','bkt'].forEach(i=>show(i,0));face('tb','calm');tf('tbArmL','');tf('tbArmR','');tf('duck','');tf('ripple','');
  $('cam').removeAttribute('filter');$('overlay').removeAttribute('filter');tf('overlay','')}
function whip(el,t,t0,dir=1,d=.38){const k=(t-t0)/d;if(k<0||k>=1)return 0;const v=1-eo(k);$(el==='cam'?'mbB':'mbB2').setAttribute('stdDeviation',`${(60*v).toFixed(1)} 0`);$(el).setAttribute('filter',el==='cam'?'url(#mb)':'url(#mb2)');return v*dir}
const punch=(t,P)=>{let k=1;(P||[]).forEach(p=>{if(t>=p&&t<p+.28)k=Math.max(k,1+.06*(1-eo((t-p)/.28)))});return k};
function camP(keys,t,P,dx=0){camAt(keys,t);const z=CAM[2]*punch(t,P);tf('cam',`translate(${540+dx} 960) scale(${z}) translate(${-CAM[0]} ${-CAM[1]})`);CAM=[CAM[0],CAM[1],z]}
const SAL='#F09B78';
function stamp(x,y,txt,t,t0,col=TEALT,rot=-8,fs=96){const p=t<t0?0:clamp((t-t0)/.22);if(p<=0)return '';const k=1+1.2*(1-eo(p));const w=txt.length*fs*.62+80;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k.toFixed(3)})" opacity="${p}">${C(rR(-w/2,-fs*.75,w,fs*1.4,20,1.2),col,'',1.2)}<text x="0" y="${fs*.32}" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="${fs}" fill="#fff">${txt}</text></g>`}
const X2=(x,y)=>C(rC(x,y,20,.4),CORAL,'',.5)+L(`M${x-8} ${y-8} L${x+8} ${y+8} M${x+8} ${y-8} L${x-8} ${y+8}`,'#fff',5);
function card(x,y,t,t0,inner,lab,{w=290,h=240,mark=null,mt=0,rot=2,sub=''}={}){const p=pop(t,t0);if(p<=0)return '';
  return `<g transform="translate(${x} ${y+Math.sin(t*2+x)*3}) rotate(${rot}) scale(${p})">${C(rR(-w/2,-h/2,w,h,20,1.3),PAPER,'',1.1)}<g transform="translate(0 ${-h*.14})">${inner}</g><text x="0" y="${h/2-(sub?54:28)}" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="32" fill="${INK}">${lab}</text>${sub?`<text x="0" y="${h/2-20}" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="26" fill="${TEALT}">${sub}</text>`:''}${mark&&t>mt?`<g transform="translate(${w/2-24} ${-h/2+24}) scale(${back((t-mt)/.35)})">${mark==='ok'?IC.check(0,0):X2(0,0)}</g>`:''}</g>`}
function pill(x,y,txt,p,col=SAL,fs=42){const w=txt.length*fs*.6+70;return `<g transform="translate(${x} ${y}) scale(${p})">${C(rR(-w/2,-fs*.9,w,fs*1.8,fs*.9,1),col,'',.8)}<text x="0" y="${fs*.34}" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="${fs}" fill="${INK}">${txt}</text></g>`}
const BI={
 towel:(x,y)=>C(rR(x-40,y-30,80,60,8,.5),SAL,'',.5)+L(`M${x-40} ${y-8} L${x+40} ${y-8}`,'#fff',5),
 diaper:(x,y)=>IC.diaper(x,y),
 shirt:(x,y)=>C(`M${x-36} ${y-24} L${x-14} ${y-34} Q${x} ${y-24} ${x+14} ${y-34} L${x+36} ${y-24} L${x+26} ${y-6} L${x+20} ${y-10} L${x+20} ${y+30} L${x-20} ${y+30} L${x-20} ${y-10} L${x-26} ${y-6} Z`,'#7EC3AC','',.5),
 thermo:(x,y)=>C(rR(x-10,y-40,20,64,10,.4),'#fff','',.4)+P(rR(x-5,y-10,10,30,5,.2),CORAL)+C(rC(x,y+30,16,.4),CORAL,'',.4),
 ring:(x,y)=>C(rE(x,y,44,30,.6),'#F7D154','',.6)+P(rE(x,y,22,13,.4),PAPER),
 pillow:(x,y)=>C(rR(x-46,y-26,92,52,18,.6),'#B5DFCF','',.6),
 bucket:(x,y)=>C(`M${x-30} ${y-26} L${x+30} ${y-26} L${x+22} ${y+30} L${x-22} ${y+30} Z`,'#7EC3AC','',.5)+L(`M${x-28} ${y-26} Q${x} ${y-62} ${x+28} ${y-26}`,'#5A6B6E',4),
 basin:(x,y)=>C(`M${x-46} ${y-10} Q${x-46} ${y+26} ${x} ${y+26} Q${x+46} ${y+26} ${x+46} ${y-10} Z`,SAL,'',.5),
 phone:(x,y)=>C(rR(x-24,y-42,48,84,10,.6),INK,'',.5)+PATH(rR(x-18,y-32,36,58,4,.3),'#7EC3AC'),
 ruler:(x,y)=>C(rR(x-14,y-46,28,92,4,.5),'#F7D154','',.5)+[0,1,2,3,4].map(i=>L(`M${x-14} ${y-36+i*18} l12 0`,INK,3)).join(''),
 clock:(x,y)=>C(rC(x,y,36,.6),'#fff','',.6)+L(`M${x} ${y} L${x} ${y-24} M${x} ${y} L${x+16} ${y+6}`,INK,5),
 mute:(x,y)=>C(`M${x-30} ${y-12} L${x-14} ${y-12} L${x+6} ${y-30} L${x+6} ${y+30} L${x-14} ${y+12} L${x-30} ${y+12} Z`,'#9AA6A6','',.5)+L(`M${x+18} ${y-14} L${x+42} ${y+14} M${x+42} ${y-14} L${x+18} ${y+14}`,CORAL,6),
};
function splash(t,k=1){tf('tbArmL',`rotate(${Math.sin(t*6)*8*k} 395 960)`);tf('tbArmR',`rotate(${-Math.sin(t*6+1)*8*k} 545 960)`);tf('ripple',`translate(${Math.sin(t*2)*6} 0)`);tf('duck',`translate(${Math.sin(t*1.3)*14} ${Math.sin(t*2.6)*3}) rotate(${Math.sin(t*2)*4} 668 960)`)}
const CT=(sc,k,P,E)=>chunkTimes(null,sc.caps[k][1],P[k],E[k]);
const SC=[];
// 0 · GANCHO
SC.push({dur:6,caps:[['Tem um perigo escondido na hora do banho do seu bebê?',['Tem um *perigo*|*escondido*','na hora do banho','do seu bebê?']]],
 run(t,P,E,D){splash(t);face('tb','calm');const c0=CT(this,0,P,E);const P1=Math.max(E[0]-.4,c0[2]+.6);let ov='';
  camP([[0,470,900,2.6],[P1,470,905,2.3],[D,480,940,1.9]],t,P);
  [[260,420,'?','#E8604C',c0[0]+.2],[800,380,'?',KEY,c0[0]+.45],[540,300,'?','#7EC3AC',c0[1]]].forEach(([x,y,q,col,t0],i)=>{const p=pop(t,t0);if(p<=0)return;
    ov+=`<g transform="translate(${x} ${y+Math.sin(t*3+i)*8}) rotate(${(i-1)*12}) scale(${p})"><text x="0" y="0" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="130" fill="${col}">${q}</text></g>`});
  if(t>c0[1])ov+=stamp(540,560,'PERIGO ESCONDIDO?',t,c0[1]+.1,'#E8604C',-5,70);
  $('overlay').innerHTML=ov}});
// 1 · O MINUTINHO
SC.push({dur:10,caps:[['Água pronta, bebê na banheira.',['*Água pronta*,','bebê na *banheira*.']],['Aí você lembra da toalha.',['Aí você lembra','da *toalha*.']],['É só um minutinho, ali do lado.',['É só um *minutinho*,','ali do lado.']],['É nesse minutinho que mora o perigo.',['É nesse minutinho','que mora o ~perigo~.']]],
 run(t,P,E,D){splash(t);let ov='';const w=whip('cam',t,0,1);
  camP([[0,560,1000,1.15],[P[2],560,1000,1.1],[P[3]-.1,540,980,1.05],[P[3]+.3,470,960,1.9],[D,470,960,2.0]],t,P,w*600);
  if(t<P[2]){show('momStand',1);tf('momStand','translate(820 1488)');adultFace('ms','calm')}
  else if(t<P[3]+.2){show('momDoor',1);const k=eo(clamp((t-P[2])/1.4));tf('momDoor',`translate(${lerp(820,1180,k)} 1488)`);adultFace('md','calm')}
  if(t>P[1]){const [x,y]=toScr(820,700);const p=pop(t,P[1]+.1);const a=t<P[3]?1:1-clamp((t-P[3])/.3);ov+=`<g opacity="${a}" transform="translate(${x-150} ${y-260}) scale(${p})">${C(rE(0,0,140,100,1.2),PAPER,'',1)}${C(rC(110,110,20,.5),PAPER,'',.6)}${C(rC(140,150,12,.4),PAPER,'',.5)}<g transform="scale(1.6)">${BI.towel(0,0)}</g></g>`}
  if(t>P[2]&&t<P[3]+.2){const ct=CT(this,2,P,E);const k=clamp((t-ct[0]-.2)/(E[2]-P[2]));ov+=`<g transform="translate(540 430) scale(${pop(t,P[2]+.1)})">${C(rC(0,0,120,1.3),PAPER,'',1)}<circle r="96" fill="none" stroke="#DCD2C0" stroke-width="18"/><circle r="96" fill="none" stroke="${SAL}" stroke-width="18" stroke-dasharray="${(k*603).toFixed(0)} 700" transform="rotate(-90)" stroke-linecap="round"/><text y="16" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="44" fill="${INK}">1 min</text></g>`}
  if(t>P[3]){face('tb','calm');const r=clamp((t-P[3]-.2)/.5);const [x,y]=toScr(470,975);ov+=`<ellipse cx="${x}" cy="${y-40}" rx="${330*r*CAM[2]/1.9}" ry="${200*r*CAM[2]/1.9}" fill="none" stroke="#E8604C" stroke-width="10" stroke-dasharray="26 16"/>`+stamp(540,430,'O PERIGO',t,P[3]+.4,'#E8604C',-6,96)}
  $('overlay').innerHTML=ov}});
// 2 · POUCA ÁGUA
SC.push({dur:12,caps:[['A Sociedade Brasileira de Pediatria alerta:',['A *Sociedade Brasileira*|*de Pediatria* alerta:']],['Uma criança pode se afogar em cinco a oito centímetros de água.',['Uma criança pode','~se afogar~','em *cinco a oito*|*centímetros* de água.']],['Em apenas trinta segundos.',['Em apenas','~trinta segundos~.']],['E sem barulho: o bebê não consegue gritar.',['E *sem barulho*:','o bebê não consegue|*gritar*.']]],
 run(t,P,E,D){splash(t,.5);show('dim',.55);let ov='';const w=whip('cam',t,0,-1);const c1=CT(this,1,P,E);
  camP([[0,470,1010,1.7],[P[1],470,1010,1.9],[P[2],470,1010,2.0],[D,470,1000,1.8]],t,P,w*-600);
  ov+=pill(540,240,'Sociedade Brasileira de Pediatria',pop(t,.2),'#FFFDF6',36);
  if(t>P[1])ov+=card(lerp(540,290,eo(clamp((t-P[2])/.4))),440,t,c1[2]-.1,`<g transform="scale(1.7)">${BI.ruler(0,0)}</g>`,'5 a 8 cm',{w:400,h:270,rot:-2,sub:'de água'});
  if(t>P[2]){ov+=card(790,450,t,P[2]+.1,`<g transform="scale(1.7)">${BI.clock(0,0)}</g>`,'30 segundos',{w:380,h:270,rot:3})}
  if(t>P[3]){ov=`<g opacity="${1-clamp((t-P[3])/.3)}">${ov}</g>`+card(540,440,t,P[3]+.1,`<g transform="scale(1.8)">${BI.mute(0,0)}</g>`,'sem barulho',{w:420,h:280,rot:-2,mark:'no',mt:P[3]+.7})}
  $('overlay').innerHTML=ov}});
// 3 · ANTES DO BANHO
SC.push({dur:16,caps:[['Antes, deixe tudo à mão: toalha, fralda e roupa.',['Antes, deixe','*tudo à mão*:','*toalha*, *fralda*|e *roupa*.']],['Meça a água: trinta e sete a trinta e sete e meio graus.',['*Meça a água*:','*37 a 37,5 graus*.']],['Água só até a cintura do bebê.',['Água só até','a *cintura* do bebê.']],['Fique a um braço de distância.',['Fique a *um braço*|*de distância*.']],['Nunca deixe o bebê sozinho, nem por um instante.',['~Nunca~ deixe o bebê','~sozinho~,','nem por um instante.']]],
 run(t,P,E,D){splash(t);let ov='';const w=whip('cam',t,0,1);const c0=CT(this,0,P,E);show('towel',1);
  camP([[0,560,1000,1.1],[P[1]-.1,560,1000,1.1],[P[1]+.3,640,950,1.9],[P[2]-.1,640,950,1.9],[P[2]+.3,470,960,1.7],[P[3]-.1,470,960,1.6],[P[3]+.3,620,1100,1.15],[D,600,1100,1.2]],t,P,w*600);
  if(t<P[1]+.2){const a=1-clamp((t-P[1])/.2);ov+=`<g opacity="${a}">`+card(200,560,t,c0[2],BI.towel(0,0),'toalha',{w:260,h:220,mark:'ok',mt:c0[2]+.4,rot:-3})+card(540,540,t,c0[2]+.35,`<g transform="scale(1.2)">${BI.diaper(0,0)}</g>`,'fralda',{w:260,h:220,mark:'ok',mt:c0[2]+.75})+card(880,560,t,c0[2]+.7,BI.shirt(0,0),'roupa',{w:260,h:220,mark:'ok',mt:c0[2]+1.1,rot:3})+'</g>'}
  if(t>P[1]&&t<P[2]+.2){show('thermo',1);ov+=pill(540,420,'37 a 37,5 °C',pop(t,P[1]+.4),KEY,60)}
  if(t>P[2]&&t<P[3]+.2){show('waist',clamp((t-P[2]-.2)/.3));ov+=pill(540,420,'até a cintura',pop(t,P[2]+.3),KEY,56)}
  if(t>P[3]){show('momStand',1);tf('momStand','translate(800 1488)');adultFace('ms','calm');const [mx,my]=toScr(740,1080),[bx,by]=toScr(560,1000);
    ov+=`<path d="M${mx} ${my} L${bx} ${by}" stroke="${KEY}" stroke-width="8" stroke-dasharray="14 10" opacity="${clamp((t-P[3]-.3)/.3)}"/>`;
    if(t<P[4])ov+=pill(540,420,'1 braço de distância',pop(t,P[3]+.3),KEY,50);
    else ov+=stamp(540,430,'SOZINHO? NUNCA',t,P[4]+.05,'#E8604C',-5,72)}
  $('overlay').innerHTML=ov}});
// 4 · ACESSÓRIOS, BALDE E BACIA
SC.push({dur:10,caps:[['Boia de pescoço e almofada de banho?',['*Boia de pescoço*','e *almofada de banho*?']],['Não há evidência a favor: evite.',['Não há evidência|a favor:','~evite~.']],['Balde e bacia com água: fora do alcance.',['*Balde* e *bacia*|com água:','*fora do alcance*.']]],
 run(t,P,E,D){splash(t,.5);let ov='';const w=whip('overlay',t,0,-1);
  if(t<P[2]){show('dim',.6);camP([[0,470,980,1.5],[D,470,980,1.5]],t,P);
    let s=card(300,470,t,.15,`<g transform="scale(1.6)">${BI.ring(0,0)}</g>`,'boia de pescoço',{w:400,h:270,rot:-3,mark:'no',mt:P[1]+.3})+card(780,470,t,.6,`<g transform="scale(1.6)">${BI.pillow(0,0)}</g>`,'almofada de banho',{w:400,h:270,rot:3,mark:'no',mt:P[1]+.5});
    if(t>P[1])s+=stamp(540,240,'EVITE',t,CT(this,1,P,E)[1],'#E8604C',-5,96);
    ov+=`<g transform="translate(${(w*-400).toFixed(1)} 0)">${s}</g>`}
  else{show('bkt',1);const ww=whip('cam',t,P[2],1);camP([[P[2],320,1330,1.9],[D,320,1330,2.0]],t,P,ww*600);
    ov+=pill(540,420,'fora do alcance',pop(t,CT(this,2,P,E)[1]),KEY,58);
    const [x,y]=toScr(300,1400);ov+=`<g transform="translate(${x} ${y-360}) scale(${pop(t,P[2]+.5)})">${X2(-140,0)}${X2(140,0)}</g>`}
  $('overlay').innerHTML=ov}});
// 5 · SE ACONTECER
SC.push({dur:8,caps:[['Se acontecer um acidente, peça ajuda e ligue cento e noventa e dois, o Samu.',['Se acontecer|um acidente,','*peça ajuda* e ligue','~192~, o *Samu*.']],['Ou cento e noventa e três, os Bombeiros.',['Ou ~193~,','os *Bombeiros*.']]],
 run(t,P,E,D){show('dim',1);let ov='';camP([[0,470,980,1.4],[D,470,980,1.4]],t,null);const w=whip('overlay',t,0,1);const c0=CT(this,0,P,E);
  let s=`<g transform="translate(540 520) scale(${pop(t,.1)*1.7}) rotate(${t<c0[2]?Math.sin(t*30)*5:0})">${C(rC(0,0,70,1),PAPER,'',1)}${BI.phone(0,0)}</g>`;
  s+=card(300,860,t,c0[2],`<text x="0" y="20" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="96" fill="#E8604C">192</text>`,'Samu',{w:380,h:260,rot:-3});
  if(t>P[1])s+=card(780,880,t,P[1]+.1,`<text x="0" y="20" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="96" fill="#E8604C">193</text>`,'Bombeiros',{w:380,h:260,rot:3});
  ov+=`<g transform="translate(${(w*400).toFixed(1)} 0)">${s}</g>`;$('overlay').innerHTML=ov}});
// 6 · PERGUNTA E FINAL
SC.push({dur:14,caps:[['Tem algum objeto que você acha perigoso na hora do banho? Comente aqui para ajudar outras mães.',['Tem algum *objeto*','que você acha|*perigoso*','na hora do banho?','*Comente aqui*','para ajudar|outras mães.']],['Na dúvida, consulte o pediatra.',['Na dúvida,','*consulte o pediatra*.']],['Curta, envie este vídeo para uma amiga que tem um bebê em casa, e siga o Universo Pediatria para aprender mais.',['*Curta*, *envie* este vídeo','para uma amiga','que tem um bebê|em casa,','e *siga* o|*Universo Pediatria*','para aprender mais.']]],
 run(t,P,E,D){splash(t);face('tb',t>P[2]?'sleep':'calm');let ov='';const c0=CT(this,0,P,E),c=CT(this,2,P,E);
  if(t<P[1]){show('dim',.75);camP([[0,470,960,1.5],[D,470,960,1.5]],t,null);const w=whip('overlay',t,0,-1);
    let q=`<g transform="translate(540 600) rotate(-3) scale(${pop(t,.1)})">${C(rR(-350,-160,700,320,40,1.5),PAPER,'',1.3)}${C(rP([[-220,160],[-160,160],[-240,230]],.5),PAPER,'',1)}<text x="0" y="-40" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="56" fill="${INK}">Qual objeto do banho</text><text x="0" y="36" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="56" fill="${INK}">te dá medo?</text><text x="0" y="112" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="38" fill="${TEALT}">comente aqui</text></g>`;
    [[BI.ring,c0[1]],[BI.bucket,c0[1]+.3],[BI.basin,c0[1]+.6],[BI.pillow,c0[1]+.9]].forEach(([fn,t0],i)=>{const p=pop(t,t0);if(p<=0)return;q+=`<g transform="translate(${200+i*226} ${930+Math.sin(t*2+i)*6}) scale(${p})">${C(rC(0,0,72,1),'#FFFDF6','',.8)}<g transform="scale(1.15)">${fn(0,0)}</g></g>`});
    ov+=`<g transform="translate(${(w*-400).toFixed(1)} 0)">${q}</g>`}
  else if(t<P[2]){show('dim',.75);camP([[P[1],470,960,1.5],[D,470,960,1.5]],t,null);
    ov+=`<g transform="translate(540 700) rotate(-2) scale(${pop(t,P[1]+.1)})">${C(rR(-300,-200,600,400,26,1.5),PAPER,'',1.3)}<g transform="translate(0 -50) scale(2)">${IC.steth(0,0)}</g><text x="0" y="150" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="50" fill="${INK}">consulte o pediatra</text></g>`}
  else{camP([[P[2],470,940,1.9],[P[2]+1,500,960,1.2],[D,540,960,1]],t,null);const a=clamp((t-P[2]-.3)/.4);show('dim',.5*a);
    if(a>0){const k=back(clamp(a*1.1));ov=`<g transform="translate(540 760) rotate(-2) scale(${k})" opacity="${a}">${C(rR(-380,-260,760,520,22,2),PAPER,'',1.5)+PATH(rP([[-290,-70],[290,-76],[290,-62],[-290,-58]],1),KEY)}
    <text x="0" y="-80" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="68" fill="${INK}">Universo Pediatria</text>
    <text x="0" y="0" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="44" fill="${TEALT}">@universo.pediatria</text>
    <g transform="translate(-240 130)">${disc(0,0,62,IC.heart(0,0,'#fff'),'#E8604C')}</g><text x="-240" y="238" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="34" fill="${INK}">Curta</text>
    <g transform="translate(0 130) scale(${t>c[0]?1+0.12*Math.max(0,Math.sin((t-c[0])*5)):1})">${disc(0,0,62,IC.plane(0,0),CORAL)}</g><text x="0" y="238" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="34" fill="${INK}">Envie</text>
    <g transform="translate(240 130) scale(${t>c[3]?1+0.12*Math.max(0,Math.sin((t-c[3])*5)):1})">${disc(0,0,62,IC.plus(0,0),'#DDEFE9')}</g><text x="240" y="238" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="34" fill="${INK}">Siga</text></g>
    <text x="540" y="1090" text-anchor="middle" font-family="Poppins" font-weight="500" font-size="28" fill="${PAPER}" opacity="${a*.9}">Fonte: Sociedade Brasileira de Pediatria.</text><text x="540" y="1128" text-anchor="middle" font-family="Poppins" font-weight="500" font-size="28" fill="${PAPER}" opacity="${a*.9}">Conteúdo educativo, não substitui consulta.</text>`}}
  $('overlay').innerHTML=ov}});
