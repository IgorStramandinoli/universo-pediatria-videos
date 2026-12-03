PAGE = '/home/claude/papel/banho_traco.html'
OUT = '/home/claude/final/v12_banho.mp4'
FILM = '/home/claude/audio/film_narr.py'
VOICE_FILE = '/home/claude/voice_in/lv_banho2.wav'
COVER_T = 2.0
_T = [['Tem um perigo escondido na hora do banho do seu bebê?'],
 ['Água pronta, bebê na banheira.', 'Aí você lembra da toalha.', 'É só um minutinho, ali do lado.', 'É nesse minutinho que mora o perigo.'],
 ['A Sociedade Brasileira de Pediatria alerta:', 'Uma criança pode se afogar em cinco a oito centímetros de água.', 'Em apenas trinta segundos.', 'E sem barulho: o bebê não consegue gritar.'],
 ['Antes, deixe tudo à mão: toalha, fralda e roupa.', 'Meça a água: trinta e sete a trinta e sete e meio graus.', 'Água só até a cintura do bebê.', 'Fique a um braço de distância.', 'Nunca deixe o bebê sozinho, nem por um instante.'],
 ['Boia de pescoço e almofada de banho?', 'Não há evidência a favor: evite.', 'Balde e bacia com água: fora do alcance.'],
 ['Se acontecer um acidente, peça ajuda e ligue cento e noventa e dois, o Samu.', 'Ou cento e noventa e três, os Bombeiros.'],
 ['Tem algum objeto que você acha perigoso na hora do banho? Comente aqui para ajudar outras mães.', 'Na dúvida, consulte o pediatra.', 'Curta, envie este vídeo para uma amiga que tem um bebê em casa, e siga o Universo Pediatria para aprender mais.']]
SCENES = [[(x, k) for k, x in enumerate(s)] for s in _T]
HOLD = {1: (3, 0.6), 6: (2, 1.5)}
MUSIC = 'warm'
