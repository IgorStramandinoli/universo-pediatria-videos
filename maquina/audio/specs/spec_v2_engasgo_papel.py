PAGE = '/home/claude/papel/engasgo_papel.html'
OUT = '/home/claude/final/v2_engasgo_papel.mp4'
FILM = '/home/claude/audio/film_narr.py'
VOICE_FILE = '/home/claude/voice_in/lv_v2.mp3'
COVER_T = 2.0
HOLD = {3: (1, 4.0), 4: (1, 4.0)}
_T = [['Seu bebê engasgou, e não chora, não tosse.', 'Você tem segundos.'], ['Se ele tosse ou chora com força,', 'deixe tossir e observe. A tosse é a melhor defesa.'], ['Não sai som e ele não respira?', 'Peça para alguém ligar cento e noventa e dois e comece já.'], ['Primeiro: de bruços no seu antebraço, apoiando o queixo, com a cabeça mais baixa.', 'Cinco tapas firmes entre as escápulas.'], ['Depois, vire o bebê de barriga para cima.', 'Cinco compressões no centro do peito.'], ['Repita: cinco tapas e cinco compressões, até o objeto sair.', 'Saiu? Leve ao médico mesmo assim.'], ['E atenção:', 'não aperte a barriga de bebê menor de um ano.', 'Não tente tirar com o dedo o que você não está vendo.', 'Se ele desmaiar, ligue cento e noventa e dois e inicie a reanimação.', 'E treine antes de precisar.'], ['Salve o cento e noventa e dois e treine a manobra.', 'Envie para uma amiga que tem um bebê em casa,', 'e siga o Universo Pediatria.']]
SCENES = [[(x, k) for k, x in enumerate(s)] for s in _T]
