"""Narrated + music render.
Usage: narrate.py <spec_module> ; spec defines PAGE, OUT, FILM (film script path), SCENES = [ [ (text, anim_index_or_None), ... ], ... ]
"""
import sys, os, json, subprocess, importlib.util, wave
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from music import make_music, make_pad, make_warm, make_bright, make_lullaby, make_focus

SR = 48000
VOICE = "/home/claude/tts/pt-br-edresson-low.onnx"
LEAD, GAP, TAIL = 0.3, 0.2, 0.8

spec_path = sys.argv[1]
sp = importlib.util.spec_from_file_location("spec", spec_path); spec = importlib.util.module_from_spec(sp); sp.loader.exec_module(spec)
work = os.path.join(os.path.dirname(spec.OUT), "narrE_" + os.path.splitext(os.path.basename(spec.OUT))[0]); os.makedirs(work, exist_ok=True)

def tts(text, path):
    if not os.path.exists(path):
        subprocess.run([sys.executable, "-m", "piper", "-m", VOICE, "-f", path, "--length-scale", "0.82", "--sentence-silence", "0"],
                       input=text.encode(), check=True, stderr=subprocess.DEVNULL)
    with wave.open(path) as w:
        a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768; sr = w.getframerate()
    # trim silence
    idx = np.where(np.abs(a) > 0.01)[0]
    if len(idx): a = a[max(0, idx[0] - int(0.02 * sr)): idx[-1] + int(0.05 * sr)]
    # resample to SR (linear)
    x = np.linspace(0, len(a) - 1, int(len(a) * SR / sr)); return np.interp(x, np.arange(len(a)), a).astype(np.float32)

# base durations from page
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"]); pg = b.new_page()
    pg.goto("file://" + os.path.abspath(spec.PAGE)); pg.wait_for_timeout(300); base = pg.evaluate("DUR"); b.close()
assert len(base) == len(spec.SCENES), (len(base), len(spec.SCENES))

def split_voice(path, n):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"], capture_output=True, check=True).stdout
    a = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    win = int(0.02 * SR); fr = np.sqrt(np.convolve(a * a, np.ones(win) / win, mode="same"))[::win]
    for min_gap in (0.75, 0.65, 0.55, 0.85, 0.45, 0.95):
        for thr in (0.012, 0.008, 0.018, 0.005, 0.025):
            voiced = fr > thr; segs = []; start = None; quiet = 0
            for i, v in enumerate(voiced):
                if v:
                    if start is None: start = i
                    quiet = 0; end = i
                elif start is not None:
                    quiet += 1
                    if quiet * 0.02 >= min_gap: segs.append((start, end)); start = None
            if start is not None: segs.append((start, end))
            segs = [s for s in segs if (s[1] - s[0]) * 0.02 > 0.25]
            if len(segs) == n:
                print("split ok gap", min_gap, "thr", thr)
                return [a[max(0, s0 * win - int(0.04 * SR)): (s1 + 1) * win + int(0.08 * SR)] for s0, s1 in segs]
    raise SystemExit(f"split failed: could not find {n} phrases (last try found {len(segs)})")

VOICE_FILE = getattr(spec, "VOICE_FILE", None)
n_phr = sum(len(s) for s in spec.SCENES)
ext = split_voice(VOICE_FILE, n_phr) if VOICE_FILE else None
ext_i = 0
narr, clips, t_scene = [], [], 0.0
for si, segs in enumerate(spec.SCENES):
    t = LEAD; t0 = {}
    for k, (text, anim) in enumerate(segs):
        if ext is not None:
            a = ext[ext_i]; ext_i += 1
        else:
            a = tts(text, os.path.join(work, f"s{si}_{k}.wav"))
        if anim is not None:
            for ai in (anim if isinstance(anim, (list, tuple)) else [anim]):
                t0[str(ai)] = round(max(0.0, t - 0.15), 3)
        clips.append((t_scene + t, a)); t += len(a) / SR + GAP
    dur = max(base[si], t - GAP + TAIL)
    hold = getattr(spec, "HOLD", {}).get(si)
    if hold and str(hold[0]) in t0: dur = max(dur, t0[str(hold[0])] + hold[1])
    dur = round(dur, 2)
    narr.append({"dur": dur, "t0": t0}); t_scene += dur
total = t_scene
json.dump(narr, open(os.path.join(work, "narr.json"), "w"))

# voice track
voice = np.zeros(int(total * SR) + SR, np.float32)
for st, a in clips:
    i = int(st * SR); voice[i:i + len(a)] += a
voice = voice[:int(total * SR)]
voice /= (np.max(np.abs(voice)) + 1e-9); voice *= 0.92
# music with ducking
_trk = getattr(spec, 'MUSIC', 'warm')  # warm | bright | lullaby | focus, same loudness under the voice
mus = {'warm': make_warm, 'bright': make_bright, 'lullaby': make_lullaby, 'focus': make_focus}[_trk](total, SR) * {'warm': 0.13, 'bright': 0.116, 'lullaby': 0.080, 'focus': 0.106}[_trk]
env = np.convolve((np.abs(voice) > 0.02).astype(np.float32), np.ones(int(0.25 * SR)) / int(0.25 * SR), mode="same")
duck = 1 - 0.45 * np.clip(env * 3, 0, 1)
mix = voice + mus * duck
mix /= max(1.0, np.max(np.abs(mix)) / 0.98)
wav_path = os.path.join(work, "mix.wav")
with wave.open(wav_path, "w") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())

# film with overrides
env_js = "window.NARR=" + json.dumps(narr) + ";"
silent = os.path.join(work, "silent.mp4"); stamp = os.path.join(work, "filmed.json")
import hashlib; page_sig = env_js + "/*" + hashlib.sha1(open(spec.PAGE, "rb").read()).hexdigest() + "*/"
if not (os.path.exists(silent) and os.path.exists(stamp) and open(stamp).read() == page_sig):
    subprocess.run([sys.executable, spec.FILM, spec.PAGE, work, env_js], check=True)
    open(stamp, "w").write(page_sig)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", silent, "-i", wav_path, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-shortest", spec.OUT], check=True)
subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), "capa.py"), spec.OUT, str(getattr(spec, "COVER_T", 3.5))], check=True)
print("OK", spec.OUT, round(total, 1), "s")
