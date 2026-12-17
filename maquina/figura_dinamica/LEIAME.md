# Estilo Figura Dinâmica

Nome dado pelo Igor em 04/12/2026. Aprovado no Reel da Dengue (`v13_dengue_dinamico.html`).
Referência de ritmo e acabamento: Reels de @conscious.parent.lessons. Os personagens são os nossos (a mãe de coque e o Tutu).

É um motor próprio (`motor_dinamico.js`), não uma camada sobre o papel: o ritmo e a câmera fazem parte do estilo.

## Como é
- Ilustração vetorial chapada com contorno escuro, fundo creme com listras verticais, chão de madeira; paleta teal, salmão, rosa, creme e azul-marinho.
- Uma frase do roteiro por cena: corte a cada 2–4 s, com chicote desfocado (`inDir`: R, L, U, D ou Z de zoom) e flash curto no corte.
- Legenda karaokê: 2–3 palavras por vez numa pílula branca; a palavra falada acende numa caixinha salmão. Palavras entre `~til~` ficam em coral (alerta).
- Câmera viva: empurra devagar o tempo todo, dá punch-in no que está sendo falado (`keys`), treme nos alertas (`shakes`) e dá um soquinho de zoom em cada coisa que entra (`kicks`).
- Tudo que entra pula com overshoot (`PG`), com balões de "?" e "!!!", linhas de ênfase (`burst`), brilhos (`sparkle`) e personagens que balançam.
- Som: whoosh nos cortes, pop em cada coisa que entra, "tum" nas tremidas, gerados automaticamente a partir da página.
- Fala rápida: pausas de 0,12 s entre as frases e voz acelerada (`SPEED = 1.12`, vale também para a voz da Lívia).

## Como fazer um vídeo novo
1. `bash maquina/setup.sh` (copia esta pasta para `/home/claude/dyn`).
2. Copie `v13_dengue_dinamico.html` para `/home/claude/dyn/<slug>_figura.html` e troque o array `SC`: uma cena por frase, com `caps` (a frase exata do roteiro), `draw(t,c)` e `cam`. `c.w(0,i)` é o instante da palavra `i` da frase, para sincronizar o que entra com o que é falado.
3. Fotos de conferência: `python3 shoot.py <página> /tmp/folha.jpg 0:1.5 3:2.0 ...` (cena:segundo).
4. Spec em `specs/` (veja `spec_v13_dengue_dinamico.py`): `SCENES` = uma frase por cena, `VOICE_FILE` com o MP3 da Lívia (frases separadas por ~1 s de pausa), `SPEED`, `MUSIC`, `COVER_T`.
5. `python3 narrate_dyn.py specs/spec_<slug>.py` (usa `film_narr.py`, `music.py` e `capa.py` de `/home/claude/audio`). Sem `VOICE_FILE`, sai uma prévia com voz sintética.

Peças prontas no motor: `mom` (poses stand, relief, shock, chin, hold, point, wave; `sit:true` na poltrona), `babySit`, `babyLie`, `bundle`, `room`, `crib`, `armchair`, ícones em `IC` (termômetro, mosquito, vírus, gota, vômito, fralda, manchas, tubo de exame, copo, remédio, calendário, posto, PS, sono, barriga, pulmões, coração, estetoscópio etc.), `card`, `pill`, `bubble`, `thought`, `spiky`, `check`, `cross`, `bigX`.

## Capa (desde 11/12/2026)
Molde: @codigodamae (papel recortado como o nosso; os Reels de 11 a 37 mil views têm mãe e bebê grandes no terço de cima,
1 palavra enorme no meio e uma linha curta acima). Os de menos views têm muito texto ou personagem pequeno e longe.
**Regra do Igor (16/12/2026): o fundo da capa muda conforme o tema.** Ele reprovou as capas antigas porque 15 de 17 tinham a mesma
parede azul e a mãe em pé na mesma pose. O que fica: personagens grandes no alto e a letra grande amarela na frente.
- Escolha o lugar pelo assunto, em `cenarios_capa.js` (objeto `CN`): alimentação = `cozinha`, `jantar` ou `feira`+`banca`; vacina = `posto` ou
  `rua`; recém-nascido = `maternidade`; troca e umbigo = `trocadorLugar`; sono = `quartoBebe`, `quartoNoite` ou `quartoCasal`; banho = `banheiro`;
  sala = `salaSofa`, `salaTV` ou `salaVo` (casa da vó); fora de casa = `quintal`, `parque`, `varanda`, `rua`, `carro`.
- Não repita lugar nem cor de fundo das 6 capas anteriores: gere a `_grade.jpg` e olhe antes de aprovar. Se o lugar já apareceu há pouco, mude
  a cor e os móveis (`wall`, `pad`, `cort`...) ou crie uma função nova em `cenarios_capa.js`.
- Varie a pose: colo, sentada, cadeirão, berço, banheira, trocador.
- Confira os detalhes que uma pediatra notaria: bebê com menos de 6 meses não senta sozinho; bebê dormindo fica de barriga para cima, sem coberta,
  travesseiro nem bichinho (`CN.dorme`), a não ser que o vídeo seja sobre esse erro; no trocador, o adulto mantém a mão no bebê (`CN.braco`).
- Para a mãe com o bebê no colo, use `CN.mae` e `CN.avo`: no `mom` do motor, o braço tapa o rosto do bebê.
- `capas.py`: uma entrada por Reel (mais novo no topo). `l1` = linha pequena, `l2` = palavra grande, tirados do gancho
  do roteiro aprovado; `draw` = a cena da capa, com um lugar e as peças de `CN`; `y` = altura do título; `selo` = idade, só se o roteiro disser.
- `python3 capa_reel.py capas.py <slug>` gera `/home/claude/final/capas/<slug>.jpg` (1080×1920) e, com várias,
  `_grade.jpg` (recorte 3:4 da grade do perfil). Título no meio (y=1080) para caber no recorte 3:4 e longe dos botões do Reels.
- Na spec, `CAPA = '<slug>'`: o `narrate_dyn.py` gera a capa e põe no primeiro quadro (vira a capa padrão no Facebook e no TikTok).
- Suba o JPG em `capas/<slug>.jpg` na raiz do repositório: a publicação no Instagram manda `cover_url` com ele.
- Fonte do título: Fredoka (licença OFL) em `fontes/`.
