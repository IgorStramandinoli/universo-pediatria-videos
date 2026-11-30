import sys, os, subprocess
from playwright.sync_api import sync_playwright

FPS = 30
HERE = os.path.dirname(os.path.abspath(__file__))
mode, outdir = sys.argv[1], sys.argv[2]
os.makedirs(outdir, exist_ok=True)

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1080, "height": 1920})
    pg.goto("file://" + os.path.join(HERE, "reel.html"))
    pg.wait_for_timeout(500)
    dur = pg.evaluate("DUR")
    if mode == "stills":
        for si, t in [(0, 3.6), (1, 1.95), (2, 3.5), (3, 3.0), (4, 9.5), (5, 1.0), (5, 4.0)]:
            pg.evaluate(f"seek({si},{t})")
            pg.screenshot(path=os.path.join(outdir, f"st_{si}_{t}.jpg"), type="jpeg", quality=92)
    else:
        sel = range(len(dur)) if len(sys.argv) < 4 else [int(x) for x in sys.argv[3].split(",")]
        for si in sel:
            n = round(dur[si] * FPS)
            tmp = os.path.join(outdir, f"s{si}.tmp.mp4")
            ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-",
                                   "-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-r", str(FPS), tmp], stdin=subprocess.PIPE)
            for k in range(n):
                pg.evaluate(f"seek({si},{k / FPS})")
                ff.stdin.write(pg.screenshot(type="jpeg", quality=92))
            ff.stdin.close()
            if ff.wait() == 0:
                os.replace(tmp, os.path.join(outdir, f"s{si}.mp4"))
            print("scene", si, "done", flush=True)
        with open(os.path.join(outdir, "list.txt"), "w") as f:
            for si in range(len(dur)):
                f.write(f"file 's{si}.mp4'\n")
    b.close()
