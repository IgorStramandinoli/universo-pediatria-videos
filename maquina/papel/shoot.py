import sys,os
from playwright.sync_api import sync_playwright
page=os.path.abspath(sys.argv[1]); pts=[tuple(map(float,x.split(':'))) for x in sys.argv[2:]]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); pg=b.new_page(viewport={"width":1080,"height":1920})
    msgs=[]; pg.on("console",lambda m:msgs.append(m.text)); pg.on("pageerror",lambda e:msgs.append("ERR "+str(e)))
    pg.goto("file://"+page); pg.wait_for_timeout(600)
    for si,t in pts:
        pg.evaluate(f"seek({int(si)},{t})"); pg.screenshot(path=f"st_{int(si)}_{t}.jpg",type="jpeg",quality=85)
    print("\n".join(msgs)); b.close()
