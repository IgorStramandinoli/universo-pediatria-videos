"""Põe a cena do gancho no primeiro quadro do vídeo, para servir de capa no Instagram, Facebook e TikTok.
Uso: python3 capa.py <video.mp4> [segundos=3.5]  (sobrescreve o arquivo; o áudio não muda)."""
import subprocess, sys, os, tempfile
src = sys.argv[1]; t = float(sys.argv[2]) if len(sys.argv) > 2 else 3.5
d = tempfile.mkdtemp(); still = os.path.join(d, "capa.png"); tmp = os.path.join(d, "out.mp4")
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", str(t), "-i", src, "-frames:v", "1", still], check=True)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", src, "-i", still, "-filter_complex",
                "[0:v][1:v]overlay=0:0:enable='lt(t,0.07)',format=yuv420p", "-c:v", "libx264", "-crf", "18",
                "-preset", "veryfast", "-c:a", "copy", "-movflags", "+faststart", tmp], check=True)
os.replace(tmp, src); print("capa OK", src, t)
