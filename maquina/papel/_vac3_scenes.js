// ---------- scenes (Vacinas v3: gancho, virada, ritmo; transições com chicote e mudança de ambiente) ----------
document.querySelector('defs').insertAdjacentHTML('beforeend','<filter id="mb" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur id="mbB" stdDeviation="0 0"/></filter><filter id="mb2" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur id="mbB2" stdDeviation="0 0"/></filter>');
function reset(){show('dim',0);['overlay','qm','thoughts'].forEach(i=>{const e=$(i);if(e)e.innerHTML=''});show('seatB',1);show('nurseW',1);tf('chair','');tf('seatB','');tf('nurseT','translate(470 1560)');show('nrSyr',1);face('sbb','calm');adultFace('nr','calm');
  $('cam').removeAttribute('filter');$('overlay').removeAttribute('filter');tf('overlay','')}
// chicote (whip pan): borrão horizontal que some em ~.35 s
function whip(el,t,t0,dir=1,d=.38){const k=(t-t0)/d;if(k<0||k>=1){return 0}const v=(1-eo(k));const f=$(el==='cam'?'mbB':'mbB2');f.setAttribute('stdDeviation',`${(60*v).toFixed(1)} 0`);$(el).setAttribute('filter',el==='cam'?'url(#mb)':'url(#mb2)');return v*dir}
// soquinho de câmera no começo de cada frase (ritmo)
const punch=(t,P)=>{let k=1;P.forEach(p=>{if(t>=p&&t<p+.28)k=Math.max(k,1+.06*(1-eo((t-p)/.28)))});return k};
function camP(keys,t,P,dx=0){camAt(keys,t);if(dx||P){const z=CAM[2]*punch(t,P||[]);tf('cam',`translate(${540+dx} 960) scale(${z}) translate(${-CAM[0]} ${-CAM[1]})`);CAM=[CAM[0],CAM[1],z]}}
const bob=t=>tf('seatB',`translate(0 ${(Math.sin(t*2.2)*3).toFixed(1)})`);
const VI={
 syringe:(x,y,c=BLUEP)=>`<g transform="rotate(-35 ${x} ${y})">${C(rR(x-40,y-12,64,24,6,.5),'#fff','',.5)}${PATH(rR(x-36,y-8,36,16,4,.3),c)}${C(rR(x+24,y-16,10,32,3,.3),INK,'',.3)}${C(rR(x+34,y-5,24,10,3,.3),'#8D97A8','',.3)}${L(`M${x-40} ${y} L${x-62} ${y}`,'#8D97A8',3)}</g>`,
 three:(x,y)=>VI.syringe(x-34,y+6)+VI.syringe(x,y-8,'#E8A3A0')+VI.syringe(x+34,y+6,KEY),
 shield:(x,y)=>C(rP([[x,y-46],[x+38,y-30],[x+34,y+14],[x,y+44],[x-34,y+14],[x-38,y-30]],.8),TEALT,'',.6)+L(`M${x-14} ${y} l10 12 l20 -24`,'#fff',7),
 breast:(x,y)=>C(rC(x+10,y,34,.8),MUST,'',.6)+C(rC(x-20,y+6,22,.6),BSKIN,'',.5)+L(`M${x-28} ${y+4} q5 4 10 0`,INK,3)+IC.heart(x+28,y-36,'#E8A3A0'),
 drop:(x,y)=>C(rP([[x,y-40],[x+24,y-2],[x+26,y+14],[x,y+34],[x-26,y+14],[x-24,y-2]],.6),'#7FC4E8','',.6)+PATH(rE(x-8,y+4,6,9,.3),'#fff','opacity=".8"'),
 redspot:(x,y)=>C(rE(x,y,46,26,.8,-10),BSKIN,'',.6)+PATH(rC(x,y,14,.4),'#E05A4E','opacity=".7"')+PATH(rC(x,y,6,.3),'#C9443E'),
 ouch:(x,y)=>C(rC(x-10,y,32,.8),BSKIN,'',.6)+L(`M${x-22} ${y-4} l8 4 l-8 4 M${x+2} ${y-4} l-8 4 l8 4`,INK,3)+L(`M${x+30} ${y-22} l12 -8 M${x+34} ${y-4} l14 0`,CORAL,5),
 kid:(x,y)=>C(rC(x,y-44,20,.5),BSKIN,'',.5)+L(`M${x} ${y-24} L${x-4} ${y+14}`,TEALT,14)+L(`M${x-4} ${y+12} l-18 30 M${x-4} ${y+12} l20 26 l10 -4`,INK,7)+L(`M${x-2} ${y-14} l-22 12 M${x-2} ${y-14} l22 -10`,INK,6),
 measles:(x,y)=>C(rC(x,y,40,.8),BSKIN,'',.6)+[[-16,-12],[14,-16],[-4,4],[20,8],[-20,14],[6,22]].map(([a,b])=>PATH(rC(x+a,y+b,5,.3),'#D9534A')).join('')+L(`M${x-14} ${y-2} l6 0 M${x+8} ${y-2} l6 0`,INK,3)+L(`M${x-10} ${y+26} q10 -8 20 0`,INK,3),
 cert:(x,y,ok=1)=>C(rR(x-48,y-36,96,72,6,.6),'#FFFDF6','',.6)+L(`M${x-34} ${y-18} L${x+20} ${y-18} M${x-34} ${y-4} L${x+30} ${y-4} M${x-34} ${y+10} L${x+6} ${y+10}`,'#B9C3C6',4)+C(rC(x+30,y+22,15,.4),ok?KEY:'#C9C3B6','',.5)+L(`M${x+24} ${y+34} l-6 16 M${x+36} ${y+34} l6 16`,ok?KEY:'#C9C3B6',6),
 torn:(x,y)=>`<g transform="rotate(-8 ${x-26} ${y})">${C(rP([[x-48,y-36],[x-2,y-36],[x+6,y-20],[x-4,y-4],[x+4,y+12],[x-6,y+36],[x-48,y+36]],.6),'#FFFDF6','',.6)}</g><g transform="translate(14 6) rotate(9 ${x+26} ${y})">${C(rP([[x+2,y-36],[x+48,y-36],[x+48,y+36],[x-2,y+36],[x+8,y+12],[x,y-4],[x+10,y-20]],.6),'#FFFDF6','',.6)}</g>`,
 steth:(x,y)=>L(`M${x-26} ${y-34} Q${x-30} ${y+10} ${x} ${y+12} Q${x+30} ${y+10} ${x+26} ${y-34}`,INK,6)+L(`M${x} ${y+12} Q${x+4} ${y+34} ${x+26} ${y+34}`,INK,6)+C(rC(x+32,y+32,12,.4),'#B8C2D6','',.5),
};
function lockCard(x,y,s,open=0,shake=0){const r=shake?Math.sin(shake*40)*6*Math.min(1,shake):0;
  return `<g transform="translate(${x} ${y}) rotate(${r.toFixed(1)}) scale(${s})">${cached('lkc',()=>C(rR(-170,-120,340,240,26,1.5),PAPER,'',1.3))}
   <g transform="translate(0 ${(-40*open).toFixed(1)}) rotate(${(-28*open).toFixed(1)} 34 -20)">${cached('lks',()=>L('M-34 -20 L-34 -50 Q-34 -86 0 -86 Q34 -86 34 -50 L34 -20','#8D97A8',16))}</g>
   ${cached('lkb',()=>C(rR(-58,-24,116,90,14,1),KEY,'',1)+PATH(rC(0,12,11,.3),INK)+PATH(rR(-4,14,8,24,3,.2),INK))}
   <text x="0" y="104" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="38" fill="${INK}" opacity="${1-open}">o segredo</text></g>`}
function badgeMS(x,y,a=1){return `<g transform="translate(${x} ${y})" opacity="${a}">${cached('bms',()=>C(rR(-200,-30,400,60,30,1),'#FFFFFF','',.8))}<text x="0" y="12" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="30" fill="${TEALT}">Ministério da Saúde</text></g>`}
function stamp(x,y,txt,t,t0,col=TEALT,rot=-8,fs=96){const p=t<t0?0:clamp((t-t0)/.22);if(p<=0)return '';const k=1+1.2*(1-eo(p));const w=txt.length*fs*.62+80;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k.toFixed(3)})" opacity="${p}">${C(rR(-w/2,-fs*.75,w,fs*1.4,20,1.2),col,'',1.2)}<text x="0" y="${fs*.32}" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="${fs}" fill="#fff">${txt}</text></g>`}
function hearts(t,x,y,t0){let s='';for(let i=0;i<5;i++){const tt=(t-t0-i*.35);if(tt<0)continue;const k=(tt%1.8)/1.8;s+=`<g opacity="${(1-k).toFixed(2)}" transform="translate(${x+Math.sin(tt*3+i)*30+(i-2)*26} ${y-k*220}) scale(${.6+.4*k})">${IC.heart(0,0,'#F09B78')}</g>`}return s}
function dotsSVG(){return ''}
const SC=[];
// 0 · GANCHO
SC.push({dur:5,caps:[['Existe um jeito de fazer a vacina do seu bebê doer menos.',['Existe um *jeito*','de fazer a vacina','do seu bebê','*doer menos*.']],['E ele já está com você.',['E ele *já está*','*com você*.']]],
 run(t,P,E,D){const c0=CT(this,0,P,E);bob(t);const w=whip('cam',t,0,1);
  camP([[0,700,1130,2.6],[P[1]-.1,730,1120,2.0],[P[1]+.25,800,1060,1.55],[D,810,1050,1.45]],t,P,w*500);
  tf('nurseT',`translate(${lerp(250,470,eo(t/1.6)).toFixed(1)} 1560)`);
  face('sbb',t>c0[3]-.2&&t<P[1]?'cry':'calm');let ov='';
  if(t>c0[3]&&t<P[1]+.3){const a=1-clamp((t-P[1]-.05)/.25);ov+=`<rect width="1080" height="1920" fill="#fff" opacity="${(.7*(1-clamp((t-c0[3])/.18))).toFixed(2)}"/>`;ov+=`<g opacity="${a}">${stamp(540,560,'doer menos?',t,c0[3],CORAL,-6,92)}</g>`}
  if(t>P[1]){const p=pop(t,P[1]+.15);ov+=lockCard(540,520,p,0,clamp((t-P[1]-.5)/2))+`<text x="720" y="430" font-family="Poppins" font-weight="800" font-size="90" fill="${KEY}" opacity="${p}" transform="rotate(12 720 430)">?</text>`}
  $('overlay').innerHTML=ov}});
// 1 · A DÚVIDA
SC.push({dur:9,caps:[['Já te conto. Antes, a dúvida de sempre no posto:',['*Já te conto*.','Antes, a *dúvida*','de sempre no posto:']],['Tudo isso no mesmo dia? Não é demais pra ele?',['Tudo isso','no *mesmo dia*?','Não é *demais*|pra ele?']],['Não é. Pelo Ministério da Saúde, duas ou mais vacinas no mesmo dia não fazem mal.',['*Não é*.','Pelo *Ministério da Saúde*,','duas ou mais vacinas','no mesmo dia','*não fazem mal*.']]],
 run(t,P,E,D){bob(t);const w=whip('cam',t,0,-1);const c2=CT(this,2,P,E);
  camP([[0,540,960,1],[P[1]-.2,560,1000,1.05],[P[1]+.3,850,980,2.3],[P[2]-.1,840,990,2.4],[P[2]+.3,620,1060,1.25],[D,620,1060,1.3]],t,P,w*-600);
  let ov='';const lk=t<P[0]+.7?lerp(1,.45,eo((t-P[0])/.6)):.45;const lx=t<P[0]+.7?lerp(540,870,eo((t-P[0])/.6)):870,ly=t<P[0]+.7?lerp(520,330,eo((t-P[0])/.6)):330;
  ov+=lockCard(lx,ly,lk,0,0);
  if(t>P[1]&&t<P[2]+.2){const a=1-clamp((t-P[2])/.2);const p=pop(t,P[1]+.1);
    ov+=`<g opacity="${a}" transform="translate(420 600) scale(${p})">${cached('thb',()=>C(rE(0,0,250,160,2),PAPER,'',1.2)+C(rC(170,170,26,.6),PAPER,'',.8)+C(rC(210,220,14,.4),PAPER,'',.6))}${VI.three(-40,-10)}<text x="110" y="30" font-family="Poppins" font-weight="800" font-size="110" fill="${CORAL}">?</text></g>`}
  if(t>P[2]){show('dim',.35*clamp((t-P[2])/.3));ov+=stamp(540,560,'NÃO É',t,P[2],TEALT,-7,110);
    ov+=cards(t,[[540,870,c2[2],VI.three,'2 ou mais vacinas|no mesmo dia','ok',c2[4]]],{w:520,h:300,fs:38});
    if(t>c2[1])ov+=badgeMS(540,1080,clamp((t-c2[1])/.3))}
  $('overlay').innerHTML=ov}});
// 2 · A VIRADA (mudança de ambiente: linha do tempo)
const TLX=[0,820,1640],TLY=700;
function timeline(t,off,st){ // st: estados por marco {a:0..1}
  let s=`<g transform="translate(${(540-off).toFixed(1)} 0)">`;
  s+=cached('tlr',()=>L(`M-700 ${TLY} L2400 ${TLY}`,'#CFE8DE',10,'stroke-dasharray="2 26" opacity=".7"'));
  const fs=(i)=>st[i]||0;
  // 1989
  if(fs(0)>0){const p=back(clamp(fs(0)));s+=`<g transform="translate(${TLX[0]} ${TLY}) scale(${p*1.22})">${C(rC(0,0,28,.6),KEY,'',.8)}<text x="0" y="-190" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="130" fill="#fff">1989</text>${cached('m0',()=>C(rR(-230,70,460,330,24,1.4),PAPER,'',1.2))}${VI.kid(0,200)}<text x="0" y="330" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="34" fill="${INK}">paralisia infantil</text><text x="0" y="372" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="30" fill="${TEALT}">último caso no Brasil</text>${fs(0)>1.3?`<g transform="translate(196 104) scale(${back(clamp((fs(0)-1.3)/.4))*1.4})">${IC.check(0,0)}</g>`:''}</g>`}
  // 2019
  if(fs(1)>0){const p=back(clamp(fs(1)));const bars=[150,118,86,58].map((h,i)=>{const g=clamp(fs(1)*1.6-i*.25);return PATH(rR(-110+i*58,170-h*g,40,h*g+.1,6,.2),i<2?'#7EC3AC':'#F09B78')}).join('');
    s+=`<g transform="translate(${TLX[1]} ${TLY}) scale(${p*1.22})">${C(rC(0,0,28,.6),CORAL,'',.8)}<text x="0" y="-190" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="130" fill="#fff">2019</text>${cached('m1',()=>C(rR(-260,70,520,360,24,1.4),PAPER,'',1.2))}
      <g transform="translate(-70 30)">${bars}${fs(1)>.8?L('M-110 70 L60 150','#D9534A',8)+L('M44 124 L62 152 L30 156','#D9534A',8):''}</g>${fs(1)>1?`<g transform="translate(130 200) scale(${back(clamp((fs(1)-1)/.4))})">${VI.measles(0,0)}</g>`:''}
      <text x="0" y="340" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="34" fill="${INK}">${fs(1)>2.2?'perdeu o título':'vacinação caiu'}</text><text x="0" y="382" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="30" fill="#D9534A">sarampo voltou</text>
      ${fs(1)>2.2?`<g transform="translate(0 -40) scale(${back(clamp((fs(1)-2.2)/.4))})">${VI.torn(0,0)}${X2(70,-50)}</g>`:''}</g>`}
  // 2024
  if(fs(2)>0){const p=back(clamp(fs(2)));s+=`<g transform="translate(${TLX[2]} ${TLY}) scale(${p*1.22})">${C(rC(0,0,28,.6),KEY,'',.8)}<text x="0" y="-190" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="130" fill="#fff">2024</text>${cached('m2',()=>C(rR(-230,70,460,330,24,1.4),PAPER,'',1.2))}<g transform="translate(0 200) scale(1.6)">${VI.cert(0,0,1)}</g><text x="0" y="350" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="34" fill="${INK}">país livre de novo</text>${fs(2)>.6?`<g transform="translate(196 104) scale(${back(clamp((fs(2)-.6)/.4))*1.4})">${IC.check(0,0)}</g>`:''}
      ${fs(2)>.6?[...Array(14)].map((_,i)=>{const k=clamp((fs(2)-.6)/1.4);const a=i*2.4;return `<rect x="${(Math.cos(a)*260*k).toFixed(0)}" y="${(Math.sin(a)*200*k-120+k*k*160).toFixed(0)}" width="14" height="22" rx="3" fill="${['#F2D36A','#F09B78','#7EC3AC'][i%3]}" opacity="${1-k*.6}" transform="rotate(${i*40+k*300} ${(Math.cos(a)*260*k).toFixed(0)} ${(Math.sin(a)*200*k-120+k*k*160).toFixed(0)})"/>`}).join(''):''}</g>`}
  return s+'</g>'}
SC.push({dur:14,caps:[['E sabe por que vale cada picada?',['E sabe por que','vale *cada picada*?']],['O último caso de paralisia infantil no Brasil foi em mil novecentos e oitenta e nove.',['O *último caso*','de *paralisia infantil*','no Brasil','foi em *1989*.']],['Já o sarampo voltou quando a vacinação caiu.',['Já o *sarampo* voltou','quando a vacinação|~caiu~.']],['O Brasil perdeu o título de país livre da doença, e só reconquistou em dois mil e vinte e quatro.',['O Brasil ~perdeu o título~','de país livre da doença,','e só *reconquistou*','em *2024*.']]],
 run(t,P,E,D){bob(t);const c3=CT(this,3,P,E);const tc=P[1]-.35;let ov='';
  if(t<tc){const w=whip('cam',t,0,1);camP([[0,620,1200,1.6],[tc,575,1225,3.2]],t,[P[0]],w*500);
    ov+=lockCard(870,330,.45,0,0)}
  else{show('dim',1);
    let off;const k1=P[2],k2=c3[2]-.2;
    if(t<k1)off=TLX[0];else if(t<k1+.55)off=lerp(TLX[0],TLX[1],eio((t-k1)/.55));else if(t<k2)off=TLX[1];else off=lerp(TLX[1],TLX[2],eio(clamp((t-k2)/.55)));
    const st=[clamp((t-tc-.15)/.5)+(t>P[1]+1.2?1.4:0),t>k1?(t-k1)/.6+(t>c3[0]?2.3:0)*(t<c3[0]?0:1):0,t>k2+.3?(t-k2-.3)/.5:0];
    st[1]=t>k1?Math.min(2.1,(t-k1)/.6)+(t>c3[0]+.2?.2+Math.min(.6,(t-c3[0]-.2)):0):0;
    const wv=whip('overlay',t,tc,1);
    ov+=`<g transform="translate(${(wv*300).toFixed(1)} 0)">${timeline(t,off,st)}</g>`;
    if(t<tc+.2)ov+=`<rect width="1080" height="1920" fill="#173B3A" opacity="${1-clamp((t-tc)/.2)}"/>`}
  $('overlay').innerHTML=ov}});
// 3 · O SEGREDO
SC.push({dur:12,caps:[['Agora, o segredo do começo: o peito.',['Agora, o *segredo*','do começo:','*o peito*.']],['O Ministério da Saúde recomenda amamentar logo antes e durante a picada.',['O *Ministério da Saúde*','recomenda *amamentar*','logo *antes*','e *durante* a picada.']],['Se tiver gotinha no mesmo dia, a ordem é: primeiro a gotinha, depois o peito, depois a picada.',['Se tiver *gotinha*|no mesmo dia,','a *ordem* é:','primeiro a *gotinha*,','depois o *peito*,','depois a *picada*.']]],
 run(t,P,E,D){bob(t);const c0=CT(this,0,P,E),c1=CT(this,1,P,E),c2=CT(this,2,P,E);const w=whip('cam',t,0,-1);let ov='';
  camP([[0,700,1080,1.3],[P[1]-.2,720,1080,1.35],[P[1]+.3,790,1110,2.1],[P[2]-.1,780,1110,2.2],[P[2]+.3,600,1080,1.2],[D,600,1080,1.25]],t,P,w*-600);
  face('sbb',t>P[1]?'sleep':'calm');
  if(t<P[1]+.2){show('dim',.45*(1-clamp((t-P[1])/.2)));const op=clamp((t-c0[2])/.35);const fly=eo(clamp(t/.5));
    ov+=`<g opacity="${1-clamp((t-P[1])/.2)}">${lockCard(lerp(870,540,fly),lerp(330,700,fly),lerp(.45,1.15,fly),op,t<c0[2]?clamp((t-c0[1])/.6):0)}`;
    if(op>0)ov+=`<g transform="translate(540 700) scale(${back(op)*2.2})">${VI.breast(0,-10)}</g>`+stamp(540,1000,'o peito',t,c0[2]+.15,TEALT,-5,92);ov+='</g>'}
  else if(t<P[2]){ov+=hearts(t,520,880,P[1]+.2);const p=pop(t,c1[1]);
    ov+=`<g transform="translate(540 470) rotate(-2) scale(${p})">${cached('adc',()=>C(rR(-300,-110,600,220,24,1.4),PAPER,'',1.2))}<text x="0" y="-12" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="52" fill="${INK}">amamentar</text><text x="0" y="56" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="44" fill="${TEALT}">${t>c1[3]?'antes e durante':'antes'}</text></g>`+badgeMS(540,300,clamp((t-c1[0])/.3))}
  else{show('dim',.5*clamp((t-P[2])/.25));
    const st=[[200,c2[2],VI.drop,'gotinha'],[540,c2[3],VI.breast,'peito'],[880,c2[4],VI.syringe,'picada']];
    st.forEach(([x,t0,fn,lab],i)=>{const p=pop(t,t0-.05);if(p<=0)return;
      ov+=`<g transform="translate(${x} 760) rotate(${i%2?2:-2}) scale(${p})">${cached('stc',()=>C(rR(-140,-150,280,300,22,1.4),PAPER,'',1.2))}${C(rC(-110,-120,34,.5),KEY,'',.6)}<text x="-110" y="-106" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="42" fill="${INK}">${i+1}</text>${fn(0,-20)}<text x="0" y="110" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="40" fill="${INK}">${lab}</text></g>`;
      if(i<2&&t>st[i+1][1]-.1)ov+=L(`M${x+150} 760 l36 0 m-14 -14 l14 14 l-14 14`,'#fff',8,`opacity="${clamp((t-st[i+1][1]+.1)/.2)}"`)});
    if(t>c2[1]&&t<c2[2]+.4)ov+=`<g opacity="${1-clamp((t-c2[2])/.4)}">${stamp(540,470,'a ordem',t,c2[1],CORAL,-5,90)}</g>`}
  $('overlay').innerHTML=ov}});
// 4 · DEPOIS DA VACINA (mudança de ambiente: fundo escuro, calendário)
SC.push({dur:9,caps:[['Febre, vermelhidão e dor no local podem aparecer, e costumam passar em dois a três dias.',['*Febre*, *vermelhidão*','e *dor no local*','podem aparecer,','e costumam passar','em *dois a três dias*.']],['Qual vacina mais te deixou apreensiva? Comente aqui para ajudar outras mães.',['Qual vacina','mais te deixou|*apreensiva*?','*Comente aqui*','para ajudar|outras mães.']],['Se algo te preocupar, consulte o pediatra.',['Se algo te *preocupar*,','*consulte o pediatra*.']]],
 run(t,P,E,D){bob(t);const c0=CT(this,0,P,E);let ov='';show('dim',1);camP([[0,620,1060,1.3],[D,620,1060,1.3]],t,null);
  const w=whip('overlay',t,0,1);let s='';
  s+=cards(t,[[220,560,c0[0]+.05,IC.thermo,'febre'],[540,560,c0[0]+.5,VI.redspot,'vermelhidão'],[860,560,c0[1]+.05,VI.ouch,'dor no local']],{w:290,h:250,fs:32});
  if(t>c0[3]-.1){const p=pop(t,c0[3]-.1);const day=t<c0[4]?1:(t<c0[4]+.5?2:3);
    s+=`<g transform="translate(540 960) rotate(-3) scale(${p})">${cached('calb',()=>C(rR(-170,-130,340,260,20,1.4),'#FFFFFF','',1.2)+PATH(rR(-170,-130,340,64,18,.6),CORAL))}<text x="0" y="-84" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="34" fill="#fff">dia</text><text x="0" y="90" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="150" fill="${INK}">${day}</text>${t>c0[4]+1?`<g transform="translate(150 -110) scale(${back(clamp((t-c0[4]-1)/.35))*1.5})">${IC.check(0,0)}</g>`:''}</g>`}
  if(t>P[1]&&t<P[2]+.2){const a=clamp((t-P[1])/.25),b=1-clamp((t-P[2])/.2);s=`<g opacity="${1-a}">${s}</g>`+`<g opacity="${b}" transform="translate(540 700) rotate(-3) scale(${pop(t,P[1]+.1)})">${cached('qv',()=>C(rR(-340,-170,680,340,40,1.5),PAPER,'',1.3)+C(rP([[-210,170],[-150,170],[-230,240]],.5),PAPER,'',1))}<text x="0" y="-40" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="60" fill="${INK}">Qual vacina</text><text x="0" y="40" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="60" fill="${INK}">te preocupou?</text><text x="0" y="115" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="38" fill="${TEALT}">comente aqui</text></g>`}
  if(t>P[2]){const a=clamp((t-P[2])/.25);s=(t>P[1]?'':`<g opacity="${1-a}">${s}</g>`)+`<g transform="translate(540 760) rotate(-2) scale(${pop(t,P[2]+.1)})">${cached('ped',()=>C(rR(-300,-200,600,400,26,1.5),PAPER,'',1.3))}<g transform="translate(0 -50) scale(2)">${VI.steth(0,0)}</g><text x="0" y="150" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="50" fill="${INK}">consulte o pediatra</text></g>`}
  ov+=`<g transform="translate(${(w*400).toFixed(1)} 0)">${s}</g>`;
  $('overlay').innerHTML=ov}});
// 5 · CHAMADA
SC.push({dur:5,caps:[['Curta, manda este vídeo pra quem tem vacina marcada esta semana, e siga o Universo Pediatria.',['*Curta*, *manda* este vídeo','pra quem tem vacina','*marcada esta semana*,','e *siga* o|*Universo Pediatria*.']]],
 run(t,P,E,D){bob(t);const w=whip('cam',t,0,-1);camP([[0,780,1100,1.7],[1,700,1060,1.3],[D,540,960,1]],t,null,w*-600);face('sbb','sleep');const c=CT(this,0,P,E);
  const a=clamp((t-.5)/.4);show('dim',.5*a);
  if(a>0){const k=back(clamp(a*1.1));let s=`<g transform="translate(540 760) rotate(-2) scale(${k})" opacity="${a}">${cached('endc',()=>C(rR(-380,-260,760,520,22,2),PAPER,'',1.5)+PATH(rP([[-290,-70],[290,-76],[290,-62],[-290,-58]],1),KEY))}
    <text x="0" y="-80" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="68" fill="${INK}">Universo Pediatria</text>
    <text x="0" y="0" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="44" fill="${TEALT}">@universo.pediatria</text>
    <g transform="translate(-240 130) scale(${t>c[0]?1+0.12*Math.max(0,Math.sin((t-c[0])*5)):1})">${cached('lk',()=>disc(0,0,62,IC.heart(0,0,'#fff'),'#E8604C'))}</g><text x="-240" y="238" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="34" fill="${INK}">Curta</text><g transform="translate(0 130) scale(${t>c[0]+.4?1+0.12*Math.max(0,Math.sin((t-c[0]-.4)*5)):1})">${cached('pl',()=>disc(0,0,62,IC.plane(0,0),CORAL))}</g><text x="0" y="238" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="34" fill="${INK}">Envie</text>
    <g transform="translate(240 130) scale(${t>c[3]?1+0.12*Math.max(0,Math.sin((t-c[3])*5)):1})">${cached('pu',()=>disc(0,0,62,IC.plus(0,0),'#DDEFE9'))}</g><text x="240" y="238" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="34" fill="${INK}">Siga</text></g>`;
    s+=`<text x="540" y="1090" text-anchor="middle" font-family="Poppins" font-weight="500" font-size="28" fill="${PAPER}" opacity="${a*.9}">Fontes: Ministério da Saúde e OPAS.</text><text x="540" y="1128" text-anchor="middle" font-family="Poppins" font-weight="500" font-size="28" fill="${PAPER}" opacity="${a*.9}">Conteúdo educativo, não substitui consulta.</text>`;
    $('overlay').innerHTML=s}}});
