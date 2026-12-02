PAGE = '/home/claude/papel/sono_papel.html'
OUT = '/home/claude/final/v3_sono_papel.mp4'
FILM = '/home/claude/audio/film_narr.py'
VOICE_FILE = '/home/claude/voice_in/lv_v3.mp3'
COVER_T = 1.2
_T = [['O berço mais lindo do Pinterest pode ser o menos seguro.', 'Berço seguro é berço vazio.'],
 ['Até um ano, o bebê dorme sempre de barriga para cima.', 'De lado, não. De bruços, também não.', 'Vale para toda soneca.'],
 ['Dormir no quarto dos pais, mas no próprio berço,', 'reduz pela metade o risco de morte súbita.', 'O ideal é até os seis meses, de preferência até um ano.'],
 ['O berço seguro tem:', 'colchão firme, com lençol bem preso;', 'nada solto: sem travesseiro, protetor, manta ou pelúcia;', 'roupa sem exagero e cabeça descoberta;', 'e fica perto de você, mas nunca na mesma cama.'],
 ['E se ele já rola sozinho?', 'Coloque de barriga para cima e deixe.', 'Tem refluxo? Barriga para cima também.', 'Dormiu no colo ou no sofá? Leve para o berço.'],
 ['Na dúvida, consulte o pediatra.', 'Envie para uma amiga que tem um bebê em casa,', 'e siga o Universo Pediatria.']]
SCENES = [[(x, k) for k, x in enumerate(s)] for s in _T]
MUSIC = 'lullaby'
