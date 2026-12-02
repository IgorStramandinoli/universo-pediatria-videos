PAGE = '/home/claude/papel/v8_vacinas_papel.html'
OUT = '/home/claude/final/previa_v8_vacinas_papel.mp4'
FILM = '/home/claude/audio/film_narr.py'
VOICE_FILE = None
COVER_T = 2.5
_T = [['O Tutu perguntou: por que eu tomo tanta vacina no primeiro ano?', 'Pode tomar várias no mesmo dia?', 'E se der febre?'],
 ['A vacina ensina o corpo a se defender de doenças que podem ser graves.', 'O calendário começa logo ao nascer.', 'Depois, aos dois, três, quatro, cinco, seis, sete, nove e doze meses.', 'Seguir as datas ajuda o corpo a responder melhor.', 'E várias vacinas no mesmo dia não fazem mal.'],
 ['Na hora da picada, se puder, amamente.', 'Depois, febre, vermelhidão e dor no local são esperadas.', 'Costumam passar em dois a três dias.', 'A bê cê gê forma um caroçinho em três a quatro semanas.', 'Não esprema nem cubra: só água e sabão.'],
 ['Procure atendimento se ele chorar sem consolo por mais de três horas.', 'Se ficar pálido, molinho e sem responder.', 'Se tiver convulsão.', 'Ou placas na pele e rosto inchado logo após a vacina.'],
 ['Atrasou uma dose? Procure a unidade de saúde para colocar em dia.'],
 ['Na dúvida, consulte o pediatra.', 'Envie este vídeo para uma amiga que tem um bebê em casa, e siga o Universo Pediatria para aprender mais.']]
SCENES = [[(x, k) for k, x in enumerate(s)] for s in _T]
HOLD = {4: (0, 4.5)}
MUSIC = 'bright'
