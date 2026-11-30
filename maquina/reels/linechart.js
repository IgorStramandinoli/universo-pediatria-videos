// line chart scene: pts in data units; x in [x0,x1], y in [0,ymax]
function lineChart({title,xlabel,xticks,pts,x0,x1,ymax,marks=[],note,dur=8,color=YEL,fill='#FFF1C2'}){
  const L=150,R=930,T=640,B=1180;
  const X=x=>L+(x-x0)/(x1-x0)*(R-L), Y=y=>B-y/ymax*(B-T);
  // smooth path through points (Catmull-Rom → Bezier)
  const P=pts.map(([x,y])=>[X(x),Y(y)]);
  let d=`M${P[0][0]} ${P[0][1]}`;
  for(let i=0;i<P.length-1;i++){const p0=P[i-1]||P[i],p1=P[i],p2=P[i+1],p3=P[i+2]||p2;
    d+=` C${p1[0]+(p2[0]-p0[0])/6} ${p1[1]+(p2[1]-p0[1])/6} ${p2[0]-(p3[0]-p1[0])/6} ${p2[1]-(p3[1]-p1[1])/6} ${p2[0]} ${p2[1]}`;}
  const area=d+` L${P[P.length-1][0]} ${B} L${P[0][0]} ${B}Z`;
  let s=A(0,txt(title,{y:400,size:68}));
  s+=A(0.3,`<g><line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="${NAVY}" stroke-width="5" stroke-linecap="round"/>
    ${xticks.map(([v,l])=>`<line x1="${X(v)}" y1="${B}" x2="${X(v)}" y2="${B+16}" stroke="${MUTED}" stroke-width="4"/><text x="${X(v)}" y="${B+60}" text-anchor="middle" class="m" font-size="34" fill="${MUTED}">${l}</text>`).join('')}
    <text x="${(L+R)/2}" y="${B+120}" text-anchor="middle" class="m" font-size="36" fill="${MUTED}">${xlabel}</text>
    <clipPath id="lcClip"><rect id="lcClipR" x="${L}" y="${T-80}" width="0" height="${B-T+90}"/></clipPath>
    <g clip-path="url(#lcClip)"><path d="${area}" fill="${fill}"/><path d="${d}" stroke="${color}" stroke-width="14" fill="none" stroke-linecap="round"/></g>
    <circle id="lcDot" r="20" fill="${color}" stroke="#fff" stroke-width="6"/></g>`);
  marks.forEach((m,i)=>{s+=A(m.t0,`<g>${m.dashed?`<line x1="${X(m.x)}" y1="${T-20}" x2="${X(m.x)}" y2="${B}" stroke="${m.color||CORAL}" stroke-width="5" stroke-dasharray="14 12"/>`:''}
    ${txt(m.label,{x:m.lx!=null?m.lx:X(m.x)+(m.dx||18),y:m.ly!=null?m.ly:T-10,size:38,cls:'b',fill:m.color||CORAL,anchor:m.anchor||'start',lh:1.15})}</g>`)});
  if(note)s+=A(dur-3.2,txt(note,{y:1440,size:50,cls:'m',fill:TEAL}));
  const len=R-L;
  return {svg:s,dur,up:t=>{const p=eo((t-0.6)/2.8);$('lcClipR').setAttribute('width',len*p+12);
    const xx=x0+(x1-x0)*p;let yy=0;for(let i=0;i<pts.length-1;i++){if(xx>=pts[i][0]&&xx<=pts[i+1][0]){const q=(xx-pts[i][0])/(pts[i+1][0]-pts[i][0]);yy=lerp(pts[i][1],pts[i+1][1],q)}}
    const dot=$('lcDot');dot.setAttribute('cx',X(xx));dot.setAttribute('cy',Y(yy));dot.setAttribute('opacity',clamp((t-0.6)/0.2)*eo((dur-t)/0.3));}};
}
