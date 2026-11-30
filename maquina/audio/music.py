"""Procedural, royalty-free light ukulele-style loop. make_music(seconds, sr) -> float32 mono array."""
import numpy as np

def _ks(freq, dur, sr, decay=0.996, bright=0.5, seed=0):
    n = int(dur * sr); p = max(2, int(sr / freq))
    rng = np.random.default_rng(seed)
    buf = rng.uniform(-1, 1, p) * bright + (1 - bright) * np.sin(np.linspace(0, 2 * np.pi, p, endpoint=False))
    out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]
        buf[i % p] = decay * 0.5 * (buf[i % p] + buf[(i + 1) % p])
    return out

def _env(n, sr, a=0.005, r=0.3):
    e = np.ones(n); ai = int(a * sr); ri = min(n, int(r * sr))
    if ai: e[:ai] = np.linspace(0, 1, ai)
    e[-ri:] *= np.linspace(1, 0, ri)
    return e

def make_music(seconds, sr=48000, bpm=100):
    beat = 60 / bpm; bar = 4 * beat
    N = int(seconds * sr) + sr
    mix = np.zeros(N)
    # C  G  Am F  (ukulele-ish voicings, Hz)
    note = lambda m: 440 * 2 ** ((m - 69) / 12)
    prog = [[60, 64, 67, 72], [59, 62, 67, 71], [57, 60, 64, 69], [57, 60, 65, 69]]
    bass = [48, 43, 45, 41]
    pluck_cache = {}
    def pluck(m, d, seed):
        k = (m, round(d, 3), seed % 3)
        if k not in pluck_cache:
            pluck_cache[k] = _ks(note(m), d, sr, decay=0.994, seed=seed) * _env(int(d * sr), sr, r=0.08)
        return pluck_cache[k]
    pattern = [0, 2, 1, 3, 2, 1, 3, 2]  # 8th-note arpeggio
    t = 0.0; b = 0
    while t < seconds + bar:
        ch = prog[b % 4]
        for j, idx in enumerate(pattern):
            st = int((t + j * beat / 2) * sr)
            if st >= N: continue
            s = pluck(ch[idx], beat * 1.2, b * 8 + j) * (0.55 if j % 2 else 0.75)
            e = min(N, st + len(s)); mix[st:e] += s[:e - st]
        # soft bass on beats 1 and 3
        for k in (0, 2):
            st = int((t + k * beat) * sr); d = int(beat * 1.6 * sr)
            if st >= N: continue
            tt = np.arange(d) / sr
            s = np.sin(2 * np.pi * note(bass[b % 4]) * tt) * np.exp(-tt * 3.0) * 0.5
            e = min(N, st + d); mix[st:e] += s[:e - st]
        # gentle shaker on off-beats
        for k in range(4):
            st = int((t + k * beat + beat / 2) * sr); d = int(0.06 * sr)
            if st >= N: continue
            s = np.random.default_rng(b * 4 + k).normal(0, 1, d) * np.linspace(1, 0, d) ** 2 * 0.05
            s = np.diff(np.concatenate([[0], s]))  # brighten
            e = min(N, st + d); mix[st:e] += s[:e - st]
        t += bar; b += 1
    mix = mix[:int(seconds * sr)]
    # fades
    fi, fo = int(0.6 * sr), int(1.8 * sr)
    mix[:fi] *= np.linspace(0, 1, fi); mix[-fo:] *= np.linspace(1, 0, fo)
    mix /= (np.max(np.abs(mix)) + 1e-9)
    return mix.astype(np.float32)

def make_pad(seconds, sr=48000):
    """Soft ambient pad: slow-swelling sustained chords, no percussion or plucks."""
    note = lambda m: 440 * 2 ** ((m - 69) / 12)
    prog = [[48, 55, 60, 64], [45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59]]  # C Am F G
    ch_len = 4.8; fade = 2.0
    N = int(seconds * sr); mix = np.zeros(N + int(ch_len * sr * 2))
    t = 0.0; i = 0
    while t < seconds:
        n = int((ch_len + fade) * sr); tt = np.arange(n) / sr
        env = np.minimum(1, tt / fade) * np.minimum(1, (ch_len + fade - tt) / fade)
        chord = np.zeros(n)
        for k, m in enumerate(prog[i % 4]):
            f = note(m)
            vib = 1 + 0.002 * np.sin(2 * np.pi * (0.2 + 0.05 * k) * tt)
            ph = 2 * np.pi * f * np.cumsum(vib) / sr
            chord += (np.sin(ph) + 0.25 * np.sin(2 * ph) + 0.08 * np.sin(3 * ph)) * (0.9 if k == 0 else 0.6)
        st = int(t * sr); mix[st:st + n] += chord * env
        t += ch_len; i += 1
    mix = mix[:N]
    # gentle low-pass (moving average) to soften
    k = int(sr / 1800); mix = np.convolve(mix, np.ones(k) / k, mode="same")
    fi, fo = int(1.5 * sr), int(2.5 * sr)
    mix[:fi] *= np.linspace(0, 1, fi); mix[-fo:] *= np.linspace(1, 0, fo)
    return (mix / (np.max(np.abs(mix)) + 1e-9)).astype(np.float32)

def make_warm(seconds, sr=48000, bpm=90):
    """Warm, hopeful bed for parenting content: soft piano chords + gentle music-box melody, major key, no percussion."""
    note = lambda m: 440 * 2 ** ((m - 69) / 12)
    beat = 60 / bpm; bar = 4 * beat
    N = int(seconds * sr); mix = np.zeros(N + int(4 * sr))
    def add(sig, t):
        st = int(t * sr)
        if st >= len(mix): return
        e = min(len(mix), st + len(sig)); mix[st:e] += sig[:e - st]
    def piano(m, dur, vel):
        n = int(dur * sr); tt = np.arange(n) / sr; f = note(m)
        env = np.minimum(1, tt / 0.012) * np.exp(-tt * 1.6)
        return vel * env * (np.sin(2*np.pi*f*tt) + 0.35*np.sin(4*np.pi*f*tt)*np.exp(-tt*3) + 0.12*np.sin(6*np.pi*f*tt)*np.exp(-tt*5))
    def bell(m, vel):
        n = int(1.6 * sr); tt = np.arange(n) / sr; f = note(m)
        env = np.minimum(1, tt / 0.004) * np.exp(-tt * 2.6)
        return vel * env * (np.sin(2*np.pi*f*tt) + 0.22*np.sin(2*np.pi*2*f*tt)*np.exp(-tt*4) + 0.08*np.sin(2*np.pi*3*f*tt)*np.exp(-tt*7))
    # I - V - vi - IV in C major, bright voicings
    chords = [[60, 64, 67], [59, 62, 67], [57, 60, 64], [57, 60, 65]]
    bass = [48, 43, 45, 41]
    # 8-bar music-box melody (beat offsets, midi); rests leave room for the voice
    mel = [[(0,76),(1,79),(2,81),(3,79)], [(0,74),(2,79)], [(0,76),(1,72),(2,74)], [(0,72),(2,77),(3,76)],
           [(0,76),(1,79),(2,84),(3,81)], [(0,79),(2,74)], [(0,76),(1,79),(2,81)], [(0,79),(2,77),(3,76)]]
    t = 0.0; b = 0
    while t < seconds:
        c = chords[b % 4]
        for k in (0, 2):  # soft chord on beats 1 and 3
            for m in c: add(piano(m, 2.4, 0.22 if k == 0 else 0.15), t + k * beat + 0.01 * c.index(m))
        add(piano(bass[b % 4], 3.0, 0.32), t)
        for off, m in mel[b % 8]: add(bell(m, 0.30), t + off * beat)
        t += bar; b += 1
    mix = mix[:N]
    k = int(sr / 4000); mix = np.convolve(mix, np.ones(k) / k, mode="same")
    fi, fo = int(0.8 * sr), int(2.2 * sr)
    mix[:fi] *= np.linspace(0, 1, fi); mix[-fo:] *= np.linspace(1, 0, fo)
    return (mix / (np.max(np.abs(mix)) + 1e-9)).astype(np.float32)
