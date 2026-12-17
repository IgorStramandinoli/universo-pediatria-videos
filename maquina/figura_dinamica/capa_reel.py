"""Capa dos Reels (molde @codigodamae): o cenário do próprio vídeo, sem legenda, com os personagens grandes
e um título em dois níveis no meio do quadro (linha pequena clara + palavra grande amarela com contorno).

Uso:
  python3 capa_reel.py capas.py                 -> todas as capas de capas.py
  python3 capa_reel.py capas.py v12_banho       -> só uma
Saída: /home/claude/final/capas/<slug>.jpg (1080x1920) e /home/claude/final/capas/_grade.jpg (como fica no perfil).

Cada capa em capas.py (dict CAPAS[slug]):
  page   página do vídeo (v*_dinamico.html) ou de capa (capas_extra.html)
  cena, t  quadro de fundo (cena:segundo), sem legenda
  l1, l2   linha pequena e palavra grande (texto curto, tirado do gancho do roteiro aprovado)
  cam      opcional (x, y, zoom) para aproximar os personagens
  y        opcional, centro do título (padrão 1130: dentro do recorte 3:4 da grade)
  selo     opcional, etiqueta pequena (ex.: "1 mês"), só se o roteiro disser a idade
  draw     opcional: expressão JS que desenha a cena da capa com as peças da página (t = tempo)
  overlay  opcional, True para manter os elementos de overlay da cena (padrão: some)
"""
import sys, os, io, runpy
from playwright.sync_api import sync_playwright
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
FONT = os.path.join(HERE, 'fontes', 'fredoka-latin-700-normal.woff2')   # Fredoka (OFL), arredondada e grossa como a da referência
FONT6 = os.path.join(HERE, 'fontes', 'fredoka-latin-600-normal.woff2')
OUTD = '/home/claude/final/capas'

JS = r"""
(cfg)=>{
  drawCaption=()=>'';
  const sc=SC[cfg.cena];
  if(!cfg.overlay) sc.overlay=null;
  if(cfg.draw){ sc.draw=new Function('t','c','"use strict";return ('+cfg.draw+')'); sc.cam=null; }
  if(cfg.cam){const [x,y,z]=cfg.cam; sc.cam=()=>({x,y,z,r:0});}

  seek(cfg.cena,cfg.t);
  const NS='http://www.w3.org/2000/svg', svg=document.getElementById('v');
  const cy=cfg.y||1130;
  let defs=`<defs>
   <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1A8"/><stop offset=".45" stop-color="#FFD54A"/><stop offset="1" stop-color="#F3A21C"/></linearGradient>
   <radialGradient id="cband" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#0B0F1A" stop-opacity=".55"/><stop offset=".6" stop-color="#0B0F1A" stop-opacity=".28"/><stop offset="1" stop-color="#0B0F1A" stop-opacity="0"/></radialGradient>
  </defs>`;
  const g=document.createElementNS(NS,'g'); g.setAttribute('id','capa');
  g.innerHTML=defs+`<rect width="1080" height="1920" fill="#0B0F1A" opacity=".10"/><ellipse cx="540" cy="${cy}" rx="720" ry="330" fill="url(#cband)"/>`;
  svg.appendChild(g);
  // mede e ajusta a largura (máx. 980 px)
  function txt(s,size,fam,y,fill,stroke,sw,sh){
    const mk=(dx,dy,f,st,w,op)=>{const e=document.createElementNS(NS,'text');e.setAttribute('x',540+dx);e.setAttribute('y',y+dy);e.setAttribute('text-anchor','middle');
      e.setAttribute('font-family',fam);e.setAttribute('font-size',size);e.setAttribute('fill',f);if(st){e.setAttribute('stroke',st);e.setAttribute('stroke-width',w);e.setAttribute('stroke-linejoin','round');e.setAttribute('paint-order','stroke')}
      if(op!=null)e.setAttribute('opacity',op);e.textContent=s;g.appendChild(e);return e};
    const probe=mk(0,0,fill,stroke,sw);const w=probe.getComputedTextLength()+sw;probe.remove();
    if(w>980){size=size*980/w;}
    mk(0,sh,'#1A0E07',stroke?'#1A0E07':null,sw,.55);   // sombra
    const main=mk(0,0,fill,stroke,sw);
    return size}
  const s2=cfg.s2||200, s1=cfg.s1||88;
  // título: linha 1 acima, linha 2 grande; centro do bloco em cy
  const l2y=cy+ (cfg.l1? s2*.42 : s2*.35);
  const l1y=cy- s2*.50;
  if(cfg.l1) txt(cfg.l1,s1,'FredokaCapa6',l1y,'#FFF6E4','#2B1A10',20,7);
  txt(cfg.l2,s2,'FredokaCapa',l2y,'url(#cg)','#2B1A10',28,12);
  if(cfg.selo){const e=document.createElementNS(NS,'g');const w=cfg.selo.length*34+60;
    e.innerHTML=`<g transform="translate(${cfg.seloX||800} ${cfg.seloY||l1y-150}) rotate(-8)"><rect x="${-w/2+4}" y="-38" width="${w}" height="84" rx="20" fill="#1A0E07" opacity=".5"/><rect x="${-w/2}" y="-44" width="${w}" height="84" rx="20" fill="#FFD54A" stroke="#2B1A10" stroke-width="7"/><text x="0" y="16" text-anchor="middle" font-family="FredokaCapa" font-size="52" fill="#2B1A10">${cfg.selo}</text></g>`;g.appendChild(e)}
  return true}
"""

def render(slug, cfg, pg):
    page = os.path.abspath(cfg['page'])
    pg.goto('file://' + page); pg.wait_for_timeout(500)
    lib = os.path.join(os.path.dirname(page), 'cenarios_capa.js')
    if os.path.exists(lib): pg.add_script_tag(path=lib)   # lugares das capas (CN.*)
    pg.add_style_tag(content=f"@font-face{{font-family:FredokaCapa;src:url(file://{FONT})}}@font-face{{font-family:FredokaCapa6;src:url(file://{FONT6})}}")
    pg.evaluate("document.fonts.load('200px FredokaCapa').then(()=>document.fonts.load('88px FredokaCapa6'))"); pg.wait_for_timeout(250)
    c = dict(cfg); c.pop('page', None)
    pg.evaluate(JS, c); pg.wait_for_timeout(120)
    im = Image.open(io.BytesIO(pg.screenshot(type='png'))).convert('RGB')
    out = os.path.join(OUTD, slug + '.jpg'); im.save(out, quality=90)
    return out, im

def main():
    capas = runpy.run_path(sys.argv[1])['CAPAS']; only = sys.argv[2:]
    for o in only:
        if o not in capas: sys.exit(f'capa {o} não está em {sys.argv[1]}')
    os.makedirs(OUTD, exist_ok=True); ims = []
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = b.new_page(viewport={'width': 1080, 'height': 1920})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        for slug, cfg in capas.items():
            if only and slug not in only: continue
            out, im = render(slug, cfg, pg); ims.append(im); print('capa', out)
        b.close()
        if errs: print('ERROS:', *errs, sep='\n')
    # grade do perfil: 3 colunas, recorte 3:4 central (como a grade principal do Instagram)
    if len(ims) > 1:
        tw, th = 360, 480; cols = 3; rows = (len(ims) + 2) // 3
        g = Image.new('RGB', (cols * tw + 8, rows * th + (rows - 1) * 4), 'white')
        for i, im in enumerate(ims):
            crop = im.crop((0, 240, 1080, 1680)).resize((tw, th))
            g.paste(crop, ((i % 3) * (tw + 4), (i // 3) * (th + 4)))
        g.save(os.path.join(OUTD, '_grade.jpg'), quality=85); print('grade', os.path.join(OUTD, '_grade.jpg'))

if __name__ == '__main__':
    main()
