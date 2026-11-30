"""Usage: film.py <page.html> <outdir> stills|full [scene,list]"""
import sys, os, subprocess
from playwright.sync_api import sync_playwright
from PIL import Image

FPS = 30
page, outdir, mode = os.path.abspath(sys.argv[1]), sys.argv[2], sys.argv[3]
os.makedirs(outdir, exist_ok=True)
name = os.path.splitext(os.path.basename(page))[0]

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1080, "height": 1920})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto("file://" + page)
    pg.wait_for_timeout(500)
    dur = pg.evaluate("DUR")
    if mode == "stills":
        ims = []
        for si, d in enumerate(dur):
            pg.evaluate(f"seek({si},{d - 0.6})")
            path = os.path.join(outdir, f"{name}_st{si}.jpg")
            pg.screenshot(path=path, type="jpeg", quality=85)
            ims.append(Image.open(path).resize((270, 480)))
        cols = 5
        rows = (len(ims) + cols - 1) // cols
        sheet = Image.new("RGB", (270 * cols, 480 * rows), "white")
        for i, im in enumerate(ims):
            sheet.paste(im, ((i % cols) * 270, (i // cols) * 480))
        sheet.save(os.path.join(outdir, f"{name}_sheet.jpg"))
        print("durations", dur, "total", round(sum(dur), 1), "errors", errs)
    else:
        sel = range(len(dur)) if len(sys.argv) < 5 else [int(x) for x in sys.argv[4].split(",")]
        for si in sel:
            n = round(dur[si] * FPS)
            tmp = os.path.join(outdir, f"{name}_s{si}.tmp.mp4")
            ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-",
                                   "-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-r", str(FPS), tmp], stdin=subprocess.PIPE)
            for k in range(n):
                pg.evaluate(f"seek({si},{k / FPS})")
                ff.stdin.write(pg.screenshot(type="jpeg", quality=92))
            ff.stdin.close()
            if ff.wait() == 0:
                os.replace(tmp, os.path.join(outdir, f"{name}_s{si}.mp4"))
        lst = os.path.join(outdir, f"{name}_list.txt")
        with open(lst, "w") as f:
            for si in range(len(dur)):
                f.write(f"file '{name}_s{si}.mp4'\n")
        final = os.path.join(outdir, f"{name}.mp4")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", final], check=True)
        print("done", final, round(sum(dur), 1), "s", "errors", errs)
    b.close()
