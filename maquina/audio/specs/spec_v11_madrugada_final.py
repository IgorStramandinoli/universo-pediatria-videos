PAGE = '/home/claude/papel/noite_traco.html'
OUT = '/home/claude/final/v11_madrugada.mp4'
FILM = '/home/claude/audio/film_narr.py'
VOICE_FILE = '/home/claude/voice_in/lv_madrugada.wav'
COVER_T = 0.9
_T = [['Seu bebê chora às três da manhã? Entenda!', 'Ele chora de novo, e você já tentou de tudo.', 'Aí a sua voz sai tremendo.'],
 ['E vem a culpa: será que eu estou fazendo algo errado?', 'Não está. O choro é normal para o bebê.', 'É o jeito dele de pedir: fome, frio, calor, fralda… ou só colo.'],
 ['E tem um detalhe que muda tudo.', 'O bebê ainda não consegue se acalmar sozinho.', 'Ele se acalma no seu colo, no seu peito, com você.', 'Por isso, a sua calma faz parte do cuidado.', 'Voz baixa, respiração lenta, colo.'],
 ['Mas tem noite em que a paciência acaba. E isso não faz de você uma mãe ruim.', 'Coloque o bebê no berço, de barriga para cima, sem nada solto.', 'Saia do quarto, respire, ligue para alguém.', 'Uns dez a quinze minutos, e ele fica seguro ali.', 'Nunca sacuda o bebê: pode machucar o cérebro dele.', 'Mais calma, volte e pegue ele de novo.'],
 ['Comente aqui o horário da noite em que o seu bebê sempre acorda.', 'Se o choro não passar ou parecer diferente do normal, consulte o pediatra.', 'Curta, manda para quem está passando as madrugadas com um bebê, e siga o Universo Pediatria.']]
SCENES = [[(x, k) for k, x in enumerate(s)] for s in _T]
HOLD = {0: (0, 0.5), 3: (0, 0.5), 4: (2, 2.0)}
MUSIC = 'lullaby'
