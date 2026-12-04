#!/bin/bash
# Prepara uma sessão nova para montar os Reels do @universo.pediatria.
# Uso: bash maquina/setup.sh   (a partir da raiz do clone)
set -e
R="$(cd "$(dirname "$0")" && pwd)"
mkdir -p /home/claude/papel /home/claude/reels /home/claude/audio/specs /home/claude/video2 /home/claude/final /home/claude/voice_in
cp "$R"/papel/* /home/claude/papel/
mkdir -p /home/claude/dyn && cp -r "$R"/figura_dinamica/* /home/claude/dyn/
cp "$R"/reels/* /home/claude/reels/
cp "$R"/audio/*.py /home/claude/audio/
cp "$R"/audio/specs/*.py /home/claude/audio/specs/
cp "$R"/video1/* /home/claude/video2/
python3 -c "import numpy, PIL, playwright" 2>/dev/null || pip install --break-system-packages -q numpy pillow playwright
command -v ffmpeg >/dev/null || { echo "FALTA ffmpeg"; exit 1; }
[ -x /usr/bin/google-chrome ] || { echo "FALTA /usr/bin/google-chrome"; exit 1; }
mkdir -p ~/.fonts && cp "$R"/estilos/fontes/*.ttf ~/.fonts/ 2>/dev/null && fc-cache -f >/dev/null 2>&1 || true
echo "Pronto: código em /home/claude/{papel,reels,audio,video2} (papel = formato atual; /home/claude/dyn = Estilo Figura Dinâmica); coloque os MP3 em /home/claude/voice_in; vídeos saem em /home/claude/final"
