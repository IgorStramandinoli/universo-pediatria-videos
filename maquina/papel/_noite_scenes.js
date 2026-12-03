// ---------- scenes (Madrugada: a sua calma acalma o bebê) ----------
document.querySelector('defs').insertAdjacentHTML('beforeend','<filter id="mb" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur id="mbB" stdDeviation="0 0"/></filter><filter id="mb2" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur id="mbB2" stdDeviation="0 0"/></filter><filter id="glo" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>');
function dotsSVG(){return ''}
function reset(){
  show('dim',0);$('overlay').innerHTML='';$('qm').innerHTML='';$('thoughts').innerHTML='';
  ['momDoor','momStand','momHold','parHold','seatB','seatM','breath','flySheets','cbShake','cbZ','lampGlow'].forEach(i=>show(i,0));show('cbLegs',1);
  show('cb',1);show('tagW',0);face('cb','cry');tf('cb','');tf('cbLegs','');tf('cbArm','');tf('chair','');show('sky',1);show('skyDay',0);show('moonG',1);show('sunG',0);
  for(let i=0;i<7;i++)show('cx'+i,0);$('cflip').innerHTML='';$('cw').innerHTML='';
  $('cam').removeAttribute('filter');$('overlay').removeAttribute('filter');tf('overlay','');clockHands(91.5,18)}
function whip(el,t,t0,dir=1,d=.38){const k=(t-t0)/d;if(k<0||k>=1)return 0;const v=1-eo(k);$(el==='cam'?'mbB':'mbB2').setAttribute('stdDeviation',`${(60*v).toFixed(1)} 0`);$(el).setAttribute('filter',el==='cam'?'url(#mb)':'url(#mb2)');return v*dir}
const punch=(t,P)=>{let k=1;(P||[]).forEach(p=>{if(t>=p&&t<p+.28)k=Math.max(k,1+.06*(1-eo((t-p)/.28)))});return k};
function camP(keys,t,P,dx=0){camAt(keys,t);const z=CAM[2]*punch(t,P);tf('cam',`translate(${540+dx} 960) scale(${z}) translate(${-CAM[0]} ${-CAM[1]})`);CAM=[CAM[0],CAM[1],z]}
const SAL='#F09B78';
function stamp(x,y,txt,t,t0,col=TEALT,rot=-8,fs=96){const p=t<t0?0:clamp((t-t0)/.22);if(p<=0)return '';const k=1+1.2*(1-eo(p));const w=txt.length*fs*.62+80;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k.toFixed(3)})" opacity="${p}">${C(rR(-w/2,-fs*.75,w,fs*1.4,20,1.2),col,'',1.2)}<text x="0" y="${fs*.32}" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="${fs}" fill="#fff">${txt}</text></g>`}
function digi(txt,x,y,fs,a=1){return `<g opacity="${a}"><text x="${x}" y="${y}" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="${fs}" fill="${SAL}" filter="url(#glo)" opacity=".8">${txt}</text><text x="${x}" y="${y}" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="${fs}" fill="${SAL}">${txt}</text></g>`}
function pill(x,y,txt,p,col=SAL){const w=txt.length*26+70;return `<g transform="translate(${x} ${y}) scale(${p})">${C(rR(-w/2,-38,w,76,38,1),col,'',.8)}<text x="0" y="14" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="42" fill="${INK}">${txt}</text></g>`}
function wave(x0,y0,len,A,n,ph,smooth=0,col=SAL,w=8,a=1){let d='';const N=smooth?90:n*2;for(let i=0;i<=N;i++){const u=i/N;const x=x0+u*len;let y;
  if(smooth)y=y0+Math.sin(u*n*Math.PI*2+ph)*A;else y=y0+(i%2?-A:A)*(i===0||i===N?0:1)*(0.7+0.3*Math.sin(ph+i));d+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}
  return `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${a}"/>`}
function heartP(x,y,s,col=SAL,a=1){return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${a}">${cached('hp'+col,()=>IC.heart(0,0,col))}</g>`}
function bubble(x,y,r,p,inner){return `<g transform="translate(${x} ${y}) scale(${p})">${C(rC(0,0,r,1.2),PAPER,'',1)}${inner}</g>`}
const NI={
 cup:(x,y)=>C(rR(x-26,y-24,44,50,8,.5),'#fff','',.5)+L(`M${x+18} ${y-10} q18 4 0 22`,INK,5)+L(`M${x-14} ${y-34} q-6 -10 2 -18 M${x} ${y-34} q-6 -10 2 -18`,'#9AA6A6',4),
 tangle:(x,y)=>L(`M${x-34} ${y} C${x-30} ${y-40} ${x+20} ${y-30} ${x+10} ${y} S${x-40} ${y+30} ${x-10} ${y+20} S${x+40} ${y-10} ${x+34} ${y+10}`,INK,4),
 battery:(x,y,lv)=>C(rR(x-46,y-24,86,48,8,.5),'#fff','',.5)+PATH(rR(x+40,y-10,10,20,3,.2),INK)+PATH(rR(x-40,y-18,74*lv,36,5,.2),lv<.3?'#E8604C':'#7EC3AC'),
 phone:(x,y)=>C(rR(x-24,y-42,48,84,10,.6),INK,'',.5)+PATH(rR(x-18,y-32,36,58,4,.3),'#7EC3AC')+PATH(rC(x,y+34,4,.2),'#fff'),
 back:(x,y)=>C(rE(x+10,y+8,52,20,.6),ONES,'',.5)+C(rC(x-46,y+4,20,.5),BSKIN,'',.5)+L(`M${x-54} ${y+2} q4 4 8 0 M${x-44} ${y+2} q4 4 8 0`,INK,2.5),
 crib:(x,y)=>C(rR(x-50,y-30,100,60,6,.5),'#FFFDF6','',.5)+[0,1,2,3,4].map(i=>L(`M${x-40+i*20} ${y-30} L${x-40+i*20} ${y+30}`,'#B9C3C6',3)).join(''),
 shake:(x,y)=>C(rC(x,y,26,.6),BSKIN,'',.5)+L(`M${x-48} ${y-18} q-12 18 0 36 M${x+48} ${y-18} q12 18 0 36 M${x-62} ${y-26} q-14 26 0 52 M${x+62} ${y-26} q14 26 0 52`,'#E8604C',5),
 voice:(x,y)=>wave(x-40,y,80,10,1.5,0,1,TEALT,6),
 lungs:(x,y)=>`<circle cx="${x}" cy="${y}" r="28" fill="none" stroke="${TEALT}" stroke-width="6"/><circle cx="${x}" cy="${y}" r="14" fill="${TEALT}" opacity=".5"/>`,
};
const momHead=x=>[x,878],momChest=x=>[x+6,1080];
function spot(t0a){const [x,y]=toScr(180,290);const r=78*CAM[2]+30;return `<path d="M0 0H1080V1920H0Z M${(x-r).toFixed(1)} ${y.toFixed(1)} a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(2*r).toFixed(1)} 0 a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(-2*r).toFixed(1)} 0Z" fill-rule="evenodd" fill="#0E2322" opacity=".93"/>`}
const SC=[];
// 0 · 3:03 (gancho)
SC.push({dur:8,caps:[['Seu bebê chora às três da manhã? Entenda!',['Seu bebê chora','às *três da manhã*?','*Entenda!*']],['Ele chora de novo, e você já tentou de tudo.',['Ele *chora de novo*,','e você já|*tentou de tudo*.']],['Aí a sua voz sai tremendo.',['Aí a sua voz','sai *tremendo*.']]],
 run(t,P,E,D){const c1=CT(this,1,P,E);const MX=720;show('lampGlow',.6);show('momHold',1);tf('momHold',`translate(${MX} 1488)`);show('cb',0);face('mhb','cry');adultFace('mh','tired');
  const tw=P[1]-.2;let ov='';
  if(t<tw){camP([[0,180,440,2.6],[tw,180,430,2.9]],t,null);clockHands(91.5,18);
    const a=clamp(t/.4);ov+=spot()+`<rect width="1080" height="1920" fill="#000" opacity="${(1-a).toFixed(2)}"/>`+digi('3:03',540,1050,230,a);
    const ce=CT(this,0,P,E);if(t>ce[2])ov+=stamp(540,1230,'ENTENDA!',t,ce[2],'#F09B78',-5,78)}
  else{const w=whip('cam',t,tw,1);
    camP([[tw,700,1060,1.7],[P[2]-.15,700,1050,1.6],[P[2]+.3,MX-40,930,2.7],[D,MX-40,935,2.85]],t,[P[1],P[2]],w*600);
    if(t<P[2]){const ic=[[NI.cup,c1[1]-.2],[IC.bottle,c1[1]+.05],[IC.diaper,c1[1]+.3],[IC.heart,c1[1]+.55]];
      ic.forEach(([fn,t0],i)=>{const p=pop(t,t0);if(p<=0)return;const ang=-160+i*46,R=360;const [cx,cy]=[540+Math.cos(ang*Math.PI/180)*R,820+Math.sin(ang*Math.PI/180)*R];
        ov+=bubble(cx,cy,84,p,`<g transform="scale(1.4)">${fn(0,0)}</g>`+(t>t0+.35?`<g transform="translate(42 -42) scale(${back(clamp((t-t0-.35)/.3))})">${C(rC(0,0,18,.4),'#E8604C','',.5)}${L('M-7 -7 L7 7 M7 -7 L-7 7','#fff',4)}</g>`:''))})}
    else{const [hx,hy]=toScr(MX-40,900);const A=26*(0.8+0.2*Math.sin(t*20));const k=clamp((t-P[2])/.5);
      ov+=`<g transform="translate(${hx-40} ${hy}) rotate(160)">${wave(0,0,420*k,A*1.3,7,t*14,0,SAL,11)}</g>`}}
  if(t<P[2]+.6)crying(t,1);
  $('overlay').innerHTML=ov}});
// 1 · A CULPA
SC.push({dur:9,caps:[['E vem a culpa: será que eu estou fazendo algo errado?',['E vem a *culpa*:','será que eu estou','fazendo algo *errado*?']],['Não está. O choro é normal para o bebê.',['*Não está*.','O choro é *normal*|para o bebê.']],['É o jeito dele de pedir: fome, frio, calor, fralda… ou só colo.',['É o jeito dele|de *pedir*:','*fome*, *frio*,|*calor*, *fralda*…','ou só *colo*.']]],
 run(t,P,E,D){const MX=720,c2=CT(this,2,P,E);show('lampGlow',.6);show('momHold',1);tf('momHold',`translate(${MX} 1488)`);show('cb',0);
  face('mhb',t<P[1]?'cry':'calm');adultFace('mh',t<P[1]+.3?'tired':'calm');const w=whip('cam',t,0,-1);
  camP([[0,MX,880,3.4],[P[1],MX,880,3.5],[P[1]+.35,MX-30,960,2.2],[P[2]-.1,MX-30,970,2.1],[P[2]+.3,MX-60,1000,1.5],[D,MX-60,1000,1.45]],t,P,w*-600);
  let ov='';
  if(t<P[1]+.15){const a=1-clamp((t-P[1])/.15);[[300,420,.55,'?'],[790,360,.75,'?'],[540,250,1.05,'errado?']].forEach(([x,y,t0,q],i)=>{const p=pop(t,P[0]+t0);if(p<=0)return;
      ov+=`<g opacity="${a}" transform="translate(${x} ${y+Math.sin(t*2+i)*6}) scale(${p})">${C(rE(0,0,q.length>1?190:70,70,1.2),PAPER,'',1)}<text x="0" y="22" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="${q.length>1?56:70}" fill="${q.length>1?INK:'#E8604C'}">${q}</text></g>`})}
  if(t>P[1]&&t<P[2]+.2)ov+=`<g opacity="${1-clamp((t-P[2])/.2)}">${stamp(540,560,'NÃO ESTÁ',t,P[1],TEALT,-6,100)}</g>`;
  if(t>P[2]){const it=[[IC.bottle,'fome',c2[1]],[IC.snow,'frio',c2[1]+.3],[IC.sun,'calor',c2[1]+.6],[IC.diaper,'fralda',c2[1]+.9],[IC.heart,'colo',c2[2]]];
    it.forEach(([fn,lab,t0],i)=>{const p=pop(t,t0);if(p<=0)return;const x=i<4?150+i*260:540,y=i<4?470:760,big=i===4;
      ov+=`<g transform="translate(${x} ${y+Math.sin(t*2+i)*4}) scale(${p*(big?1.35:1)})">${C(rC(0,0,82,1.2),big?'#FFF2EA':PAPER,'',1)}${fn(0,-10)}<text x="0" y="62" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="28" fill="${INK}">${lab}</text></g>`});
    if(t>c2[2])ov+=heartP(540,640,1,SAL,0)}
  $('overlay').innerHTML=ov}});
// 2 · O DETALHE: corregulação
SC.push({dur:14,caps:[['E tem um detalhe que muda tudo.',['E tem um *detalhe*','que *muda tudo*.']],['O bebê ainda não consegue se acalmar sozinho.',['O bebê *ainda não*|consegue','se acalmar *sozinho*.']],['Ele se acalma no seu colo, no seu peito, com você.',['Ele se acalma','no seu *colo*,','no seu *peito*,|*com você*.']],['Por isso, a sua calma faz parte do cuidado.',['Por isso, a *sua calma*','faz parte|do *cuidado*.']],['Voz baixa, respiração lenta, colo.',['*Voz baixa*,','*respiração lenta*,','*colo*.']]],
 run(t,P,E,D){const c4=CT(this,4,P,E);show('lampGlow',.7);let ov='';const MX=700;
  if(t<P[2]){show('momStand',1);tf('momStand','translate(700 1488)');adultFace('ms','tired');face('cb','cry');crying(t,.8);const w=whip('cam',t,0,1);
    camP([[0,560,1000,1.05],[P[0]+.6,560,1000,1.1],[P[1],330,1170,2.1],[P[2],320,1180,2.3]],t,P,w*600);
    if(t<P[1]){const p=pop(t,P[0]+.5);const [x,y]=toScr(700,820);ov+=`<g transform="translate(${x+70} ${y-80}) rotate(10) scale(${p})">${C(rC(0,0,56,1),KEY,'',1)}<text x="0" y="26" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="80" fill="${INK}">!</text></g>`}
    else{const [x,y]=toScr(330,1100);const b=1+.08*Math.sin(t*9);ov+=`<g transform="translate(${x} ${y-210}) scale(${b*pop(t,P[1]+.2)})">${cached('hgo',()=>L('M0 52 L-60 -4 Q-62 -50 -30 -56 Q-8 -58 0 -30 Q8 -58 30 -56 Q62 -50 60 -4 Z','#E8604C',9))}</g>`+pill(540,470,'sozinho?',pop(t,P[1]+.4),'#FFFDF6')}}
  else{show('momHold',1);tf('momHold',`translate(${MX} 1488)`);show('cb',0);adultFace('mh','calm');const calm=clamp((t-P[2])/(P[4]-P[2]));face('mhb',calm<.35?'cry':(calm<.8?'calm':'sleep'));
    const w=whip('cam',t,P[2],-1);camP([[P[2],MX-20,1010,1.9],[P[3],MX-20,1000,2.0],[P[4],MX-30,990,1.75],[D,MX-30,990,1.7]],t,P,w*-600);
    const [mx,my]=toScr(MX+6,1080),[bx,by]=toScr(MX-94,1032);const beat=1+.12*Math.max(0,Math.sin(t*(calm>.5?5:8)));
    const p1=pop(t,P[2]+.3),p2=pop(t,P[2]+.6);
    const cx=(mx+bx)/2,cy=Math.min(my,by)-330;
    if(p2>0){const k=clamp((t-P[2]-.6)/.6);ov+=`<path d="M${mx} ${my} Q${cx} ${cy} ${bx} ${by}" stroke="#FFFDF6" stroke-width="7" fill="none" stroke-dasharray="${(k*700).toFixed(0)} 900" stroke-linecap="round"/>`;
      for(let i=0;i<3;i++){const u=((t*.7+i/3)%1);const x=(1-u)*(1-u)*mx+2*u*(1-u)*cx+u*u*bx,y=(1-u)*(1-u)*my+2*u*(1-u)*cy+u*u*by;ov+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="10" fill="${SAL}" opacity="${k}"/>`}}
    if(t>P[3]){const r=((t-P[3])%1.2)/1.2;ov+=`<circle cx="${mx}" cy="${my}" r="${60+r*260}" fill="none" stroke="#FFFDF6" stroke-width="5" opacity="${(1-r)*.7}"/>`}
    ov+=heartP(mx,my,p1*beat*1.2)+heartP(bx,by,p2*beat);
    ov+=pill(540,330,'corregulação',pop(t,P[3]-.1));
    if(t>P[4]){const it=[[NI.voice,'voz baixa',c4[0]],[NI.lungs,'respiração lenta',c4[1]],[IC.heart,'colo',c4[2]]];
      it.forEach(([fn,lab,t0],i)=>{const p=pop(t,t0);if(p<=0)return;ov+=`<g transform="translate(${200+i*340} 560) rotate(${i%2?2:-2}) scale(${p})">${C(rR(-150,-80,300,160,22,1.2),PAPER,'',1)}${fn(0,-18)}<text x="0" y="56" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="30" fill="${INK}">${lab}</text></g>`})}}
  $('overlay').innerHTML=ov}});
// 3 · QUANDO A PACIÊNCIA ACABA
SC.push({dur:24,caps:[['Mas tem noite em que a paciência acaba. E isso não faz de você uma mãe ruim.',['Mas tem noite','em que a *paciência*|~acaba~.','E isso não faz de você','uma *mãe ruim*.']],['Coloque o bebê no berço, de barriga para cima, sem nada solto.',['Coloque o bebê|no *berço*,','de *barriga para cima*,','*sem nada solto*.']],['Saia do quarto, respire, ligue para alguém.',['*Saia do quarto*,','*respire*,','*ligue* para alguém.']],['Uns dez a quinze minutos, e ele fica seguro ali.',['Uns *dez a quinze*|*minutos*,','e ele fica|*seguro* ali.']],['Nunca sacuda o bebê: pode machucar o cérebro dele.',['~Nunca sacuda~|~o bebê~:','pode machucar','o *cérebro* dele.']],['Mais calma, volte e pegue ele de novo.',['Mais *calma*,','*volte* e pegue|ele de novo.']]],
 run(t,P,E,D){const c0=CT(this,0,P,E);show('lampGlow',.6);let ov='';
  if(t<P[1]){const tw=1.3;
    if(t<tw){camP([[0,180,440,2.6],[tw,180,430,2.9]],t,null);clockHands(91.6,24);ov+=spot()+digi('3:04',540,1050,230,1)}
    else{const w=whip('cam',t,tw,1);show('momHold',1);tf('momHold','translate(720 1488)');show('cb',0);face('mhb','cry');adultFace('mh','tired');crying(t,1);
      camP([[tw,690,960,2.3],[P[1],690,960,2.4]],t,[c0[2]],w*600);
      const lv=Math.max(.06,1-clamp((t-tw)/(c0[2]-tw)));ov+=`<g transform="translate(540 300) scale(${pop(t,tw+.1)*3})">${NI.battery(0,0,lv)}</g>`+`<text x="540" y="440" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="48" fill="#FFFDF6" opacity="${clamp((t-tw-.2)/.3)}">paciência</text>`;
      if(t>c0[2])ov+=heartP(820,620,pop(t,c0[2]+.1)*1.6)}}
  else if(t<P[2]){show('momStand',1);tf('momStand','translate(640 1488)');adultFace('ms','tired');face('cb','cry');crying(t,.7);const w=whip('cam',t,P[1],-1);
    camP([[P[1],400,1150,1.7],[P[2],400,1150,1.75]],t,P,w*-600);const c1=CT(this,1,P,E);
    ov+=`<g transform="translate(540 440)">${[[NI.crib,'no berço',c1[0]+.1],[NI.back,'barriga para cima',c1[1]],[NI.crib,'sem nada solto',c1[2]]].map(([fn,lab,t0],i)=>{const p=pop(t,t0);if(p<=0)return '';return `<g transform="translate(${(i-1)*330} 0) rotate(${i%2?2:-2}) scale(${p})">${C(rR(-150,-110,300,220,22,1.2),PAPER,'',1)}${fn(0,-25)}<text x="0" y="74" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="28" fill="${INK}">${lab}</text>${t>t0+.4?`<g transform="translate(120 -82) scale(${back(clamp((t-t0-.4)/.3))})">${IC.check(0,0)}</g>`:''}</g>`}).join('')}</g>`}
  else if(t<P[4]){const c2=CT(this,2,P,E),c3=CT(this,3,P,E);face('cb','cry');crying(t,t<P[3]?.6:.4);
    if(t<P[3]){show('momDoor',1);const k=eo(clamp((t-P[2])/1.4));tf('momDoor',`translate(${lerp(640,1030,k)} 1488) scale(.98)`);adultFace('md','tired');
      camP([[P[2],540,960,1],[P[3],560,980,1.05]],t,P);show('dim',.25);
      if(t>c2[1]){const r=.5+.5*Math.sin((t-c2[1])*2.6);ov+=`<g transform="translate(330 520)" opacity="${clamp((t-c2[1])/.3)}"><circle r="${70+r*60}" fill="#7EC3AC" opacity=".25"/><circle r="${70+r*60}" fill="none" stroke="#7EC3AC" stroke-width="6"/><text y="14" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="40" fill="#FFFDF6">respire</text></g>`}
      if(t>c2[2])ov+=`<g transform="translate(760 520) rotate(${Math.sin(t*30)*6}) scale(${pop(t,c2[2])*1.6})">${C(rC(0,0,70,1),PAPER,'',1)}${NI.phone(0,0)}</g>`}
    else{camP([[P[3],330,1170,2.2],[P[4],330,1170,2.35]],t,P);const k=clamp((t-P[3]-.2)/(E[3]-P[3]-.3));
      ov+=`<g transform="translate(540 470) scale(${pop(t,P[3]+.05)})">${C(rC(0,0,150,1.4),PAPER,'',1.2)}<circle r="118" fill="none" stroke="#DCD2C0" stroke-width="22"/><circle r="118" fill="none" stroke="${TEALT}" stroke-width="22" stroke-dasharray="${(k*741).toFixed(0)} 800" transform="rotate(-90)" stroke-linecap="round"/><text y="0" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="56" fill="${INK}">10–15</text><text y="46" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="32" fill="${INK}">min</text></g>`;
      if(t>c3[1])ov+=pill(540,720,'seguro',pop(t,c3[1]+.1),'#7EC3AC')}}
  else if(t<P[5]){show('momHold',1);tf('momHold','translate(720 1488)');show('cb',0);face('mhb','calm');adultFace('mh','calm');show('dim',.86);
    camP([[P[4],690,980,1.9],[P[5],690,980,2]],t,P);const c4=CT(this,4,P,E);
    ov+=stamp(540,430,'NUNCA SACUDA',t,P[4]+.05,'#E8604C',-6,88)+`<g transform="translate(540 700) scale(${pop(t,P[4]+.35)*1.6})">${C(rC(0,0,110,1.2),PAPER,'',1)}${NI.shake(0,0)}</g>`;
    if(t>P[4]+.6)ov+=`<g transform="translate(540 700) scale(${back(clamp((t-P[4]-.6)/.3))*1.6})">${L('M-70 -70 L70 70 M70 -70 L-70 70','#E8604C',12)}</g>`}
  else{show('momHold',1);tf('momHold','translate(720 1488)');show('cb',0);face('mhb','sleep');adultFace('mh','calm');const w=whip('cam',t,P[5],1);
    camP([[P[5],690,1000,1.6],[D,700,990,1.8]],t,P,w*600);ov+=hearts(t,540,880,P[5]+.3)}
  $('overlay').innerHTML=ov}});
function hearts(t,x,y,t0){let s='';for(let i=0;i<5;i++){const tt=(t-t0-i*.35);if(tt<0)continue;const k=(tt%1.8)/1.8;s+=`<g opacity="${(1-k).toFixed(2)}" transform="translate(${x+Math.sin(tt*3+i)*30+(i-2)*26} ${y-k*220}) scale(${.8+.5*k})">${IC.heart(0,0,SAL)}</g>`}return s}
// 4 · FIM
SC.push({dur:12,caps:[['Comente aqui o horário da noite em que o seu bebê sempre acorda.',['*Comente aqui*','o horário da noite','em que o seu bebê|*sempre acorda*.']],['Se o choro não passar ou parecer diferente do normal, consulte o pediatra.',['Se o choro|*não passar*','ou parecer *diferente*|do normal,','*consulte o pediatra*.']],['Curta, manda para quem está passando as madrugadas com um bebê, e siga o Universo Pediatria.',['*Curta*, *manda* para quem','está passando|as *madrugadas*','com um bebê,','e *siga* o|*Universo Pediatria*.']]],
 run(t,P,E,D){const c0=CT(this,1,P,E);let ov='';
  if(t<P[1]){show('dim',1);camP([[0,620,1060,1.3],[D,620,1060,1.3]],t,null);const wq=whip('overlay',t,0,1);const ct=CT(this,0,P,E);const hrs=['23:40','1:15','3:03','4:30'];
    let q=`<g transform="translate(540 640) rotate(-3) scale(${pop(t,.1)})">${C(rR(-330,-150,660,300,40,1.5),PAPER,'',1.3)}<text x="0" y="-30" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="64" fill="${INK}">Que horas</text><text x="0" y="50" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="64" fill="${INK}">ele acorda?</text>${C(rP([[-200,150],[-150,150],[-215,215]],.5),PAPER,'',1)}</g>`;
    hrs.forEach((h,i)=>{const p=pop(t,ct[1]+i*.35);if(p<=0)return;q+=`<g transform="translate(${200+i*230} ${950+Math.sin(t*2+i)*6}) scale(${p})">${C(rR(-95,-48,190,96,48,1),i===2?SAL:'#FFFDF6','',.8)}<text x="0" y="18" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="48" fill="${INK}">${h}</text></g>`});
    ov+=`<g transform="translate(${(wq*400).toFixed(1)} 0)">${q}</g>`}
  else if(t<P[2]){show('dim',1);camP([[0,620,1060,1.3],[D,620,1060,1.3]],t,null);const wv=whip('overlay',t,P[1],1);
    let s='';const tc=c0[2]-.1;
    if(t<tc){const clk=t<c0[1]?'12:30':'4:15';s+=digi(clk,540,820,230,1)+`<g opacity=".35">${digi(t<c0[1]?'2:10':'5:40',540,1080,90,1)}</g>`}
    else s+=`<g transform="translate(540 760) rotate(-2) scale(${pop(t,tc)})">${cached('ped',()=>C(rR(-300,-200,600,400,26,1.5),PAPER,'',1.3))}<g transform="translate(0 -50) scale(2)">${IC.steth(0,0)}</g><text x="0" y="150" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="50" fill="${INK}">consulte o pediatra</text></g>`;
    ov+=`<g transform="translate(${(wv*400).toFixed(1)} 0)">${s}</g>`}
  else{show('lampGlow',.6);show('momHold',1);tf('momHold','translate(720 1488)');show('cb',0);face('mhb','sleep');adultFace('mh','calm');camP([[P[2],700,1000,1.7],[P[2]+1,620,980,1.2],[D,540,960,1]],t,null);
    const a=clamp((t-P[2]-.3)/.4);show('dim',.5*a);const c=CT(this,2,P,E);
    if(a>0){const k=back(clamp(a*1.1));ov=`<g transform="translate(540 760) rotate(-2) scale(${k})" opacity="${a}">${cached('endc',()=>C(rR(-380,-260,760,520,22,2),PAPER,'',1.5)+PATH(rP([[-290,-70],[290,-76],[290,-62],[-290,-58]],1),KEY))}
    <text x="0" y="-80" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="68" fill="${INK}">Universo Pediatria</text>
    <text x="0" y="0" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="44" fill="${TEALT}">universo.pediatria</text>
    <g transform="translate(-240 130) scale(${t>c[0]?1+0.12*Math.max(0,Math.sin((t-c[0])*5)):1})">${cached('lk',()=>disc(0,0,62,IC.heart(0,0,'#fff'),'#E8604C'))}</g><text x="-240" y="238" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="34" fill="${INK}">Curta</text><g transform="translate(0 130) scale(${t>c[0]+.4?1+0.12*Math.max(0,Math.sin((t-c[0]-.4)*5)):1})">${cached('pl',()=>disc(0,0,62,IC.plane(0,0),CORAL))}</g><text x="0" y="238" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="34" fill="${INK}">Envie</text>
    <g transform="translate(240 130) scale(${t>c[3]?1+0.12*Math.max(0,Math.sin((t-c[3])*5)):1})">${cached('pu',()=>disc(0,0,62,IC.plus(0,0),'#DDEFE9'))}</g><text x="240" y="238" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="34" fill="${INK}">Siga</text></g>
    <text x="540" y="1090" text-anchor="middle" font-family="Poppins" font-weight="500" font-size="28" fill="${PAPER}" opacity="${a*.9}">Fontes: Ministério da Saúde (Caderneta da Criança), SBP e AAP.</text><text x="540" y="1128" text-anchor="middle" font-family="Poppins" font-weight="500" font-size="28" fill="${PAPER}" opacity="${a*.9}">Conteúdo educativo, não substitui consulta.</text>`}}
  $('overlay').innerHTML=ov}});
