PAGE = '/home/claude/papel/v8_vacinas3_traco.html'
OUT = '/home/claude/final/v8_vacinas.mp4'
FILM = '/home/claude/audio/film_narr.py'
VOICE_FILE = '/home/claude/voice_in/lv_vacinas.wav'
COVER_T = 3.0
_T = [['Existe um jeito de fazer a vacina do seu bebê doer menos.', 'E ele já está com você.'],
 ['Já te conto. Antes, a dúvida de sempre no posto:', 'Tudo isso no mesmo dia? Não é demais pra ele?', 'Não é. Pelo Ministério da Saúde, duas ou mais vacinas no mesmo dia não fazem mal.'],
 ['E sabe por que vale cada picada?', 'O último caso de paralisia infantil no Brasil foi em mil novecentos e oitenta e nove.', 'Já o sarampo voltou quando a vacinação caiu.', 'O Brasil perdeu o título de país livre da doença, e só reconquistou em dois mil e vinte e quatro.'],
 ['Agora, o segredo do começo: o peito.', 'O Ministério da Saúde recomenda amamentar logo antes e durante a picada.', 'Se tiver gotinha no mesmo dia, a ordem é: primeiro a gotinha, depois o peito, depois a picada.'],
 ['Febre, vermelhidão e dor no local podem aparecer, e costumam passar em dois a três dias.', 'Qual vacina mais te deixou apreensiva? Comente aqui para ajudar outras mães.', 'Se algo te preocupar, consulte o pediatra.'],
 ['Curta, manda este vídeo pra quem tem vacina marcada esta semana, e siga o Universo Pediatria.']]
SCENES = [[(x, k) for k, x in enumerate(s)] for s in _T]
HOLD = {4: (0, 1.0), 5: (0, 2.0)}
MUSIC = 'bright'
