PAGE = '/home/claude/papel/alim_papel.html'
OUT = '/home/claude/final/v4_alimentacao_papel.mp4'
FILM = '/home/claude/audio/film_narr.py'
VOICE_FILE = '/home/claude/voice_in/lv_v4.mp3'
COVER_T = 4.2
_T = [['Um pouquinho de mel na papinha do bebê?', 'Pode ser perigoso.'],
 ['Erro um: mel antes de um ano.', 'Tem risco de botulismo, uma doença grave.', 'Nem um pouquinho.'],
 ['Erro dois: açúcar antes dos dois anos.', 'Isso inclui bolacha recheada, suco adoçado e doces.', 'O paladar dele está se formando agora.'],
 ['Erro três: sal na papinha.', 'Tempere com cheiro-verde, alho, cebola e ervas.'],
 ['A linha do tempo:', 'até seis meses, só leite materno.', 'Aos seis meses, começa a comida de verdade.', 'Com um ano, o mel está liberado.', 'Depois dos dois anos, doces só de vez em quando.'],
 ['O que fazer:', 'comida de verdade, amassada, sem liquidificador.', 'O leite materno continua.', 'Recusou? É normal. Ofereça de novo outro dia.', 'E nada de ultraprocessados até os dois anos.'],
 ['Quando falar com o pediatra?', 'Se depois de um alimento novo aparecerem manchas ou coceira,', 'vômitos ou diarreia.', 'Inchaço no rosto ou falta de ar é emergência.'],
 ['Na dúvida, consulte o pediatra.', 'Envie para uma amiga que tem um bebê em casa,', 'e siga o Universo Pediatria.']]
SCENES = [[(x, k) for k, x in enumerate(s)] for s in _T]
MUSIC = 'bright'
