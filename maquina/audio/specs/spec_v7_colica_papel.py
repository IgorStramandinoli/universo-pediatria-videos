PAGE = '/home/claude/papel/colica_papel.html'
OUT = '/home/claude/final/v7_colica_papel.mp4'
FILM = '/home/claude/audio/film_narr.py'
VOICE_FILE = '/home/claude/voice_in/lv_v7.mp3'
COVER_T = 3.8
_T = [['Todo dia, no mesmo horário, ele chora e nada acalma.', 'É cólica?'],
 ['O choro do bebê aumenta nas primeiras semanas,', 'tem pico por volta de seis semanas,', 'e costuma passar até os três ou quatro meses.'],
 ['A regra dos três:', 'três horas de choro por dia,', 'três dias na semana,', 'por três semanas.', 'Mas nem todo choro forte é cólica: o pediatra precisa avaliar.'],
 ['O que ajuda:', 'descarte o básico: fome, fralda, frio ou calor.', 'Colo, balanço suave e ambiente calmo.', 'Gotinhas ou dieta nova, só com orientação do pediatra.', 'E se você estiver no limite, nunca sacuda o bebê. Deixe ele seguro no berço e respire.'],
 ['Procure o pediatra se, além do choro, ele tiver febre,', 'vômitos ou sangue nas fezes,', 'ou recusar mamar e não ganhar peso.'],
 ['E cuide de quem cuida.', 'Cólica cansa a família inteira. Reveze e peça ajuda.'],
 ['Na dúvida, consulte o pediatra.', 'Envie para uma amiga que tem um bebê em casa,', 'e siga o Universo Pediatria.']]
SCENES = [[(x, k) for k, x in enumerate(s)] for s in _T]
MUSIC = 'lullaby'
