"""folha.py <slug> [cenas] : gancho no início + cada cena no fim, folhas grandes"""
import sys,os,io
from playwright.sync_api import sync_playwright
from PIL import Image
for slug in sys.argv[1].split(','):
    sel=[int(x) for x in sys.argv[2].split(',')] if len(sys.argv)>2 else None
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]);pg=b.new_page(viewport={"width":1080,"height":1920})
        msgs=[];pg.on("console",lambda m:msgs.append(m.text));pg.on("pageerror",lambda e:msgs.append("ERR "+str(e)))
        pg.goto("file:///home/claude/dyn/"+slug+"_dinamico.html");pg.wait_for_timeout(500)
        D=pg.evaluate("DUR");pts=([(0,.05),(0,1.4)] if not sel else [])+[(i,D[i]-.25) for i in (sel or range(len(D)))]
        ims=[]
        for si,t in pts:
            pg.evaluate(f"seek({si},{t})");ims.append(Image.open(io.BytesIO(pg.screenshot(type="jpeg",quality=85))).resize((400,711)).crop((0,60,400,711)))
        print(slug,round(sum(D),1),msgs);b.close()
    for part in range(0,len(ims),8):
        g=ims[part:part+8];c=min(4,len(g));r=(len(g)+c-1)//c;sh=Image.new('RGB',(c*400,r*651),'white')
        for i,im in enumerate(g):sh.paste(im,((i%c)*400,(i//c)*651))
        sh.save(f'/tmp/f_{slug}_{part//8}.jpg',quality=85)
