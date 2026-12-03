# Catálogo de estilos · Universo Pediatria

Cada estilo é uma camada aplicada sobre o motor papel (`maquina/papel/`): as cenas, a câmera, os personagens, a legenda e o tempo continuam iguais. Muda o acabamento: bordas, sombra, textura, cores e fonte da legenda. Por isso **qualquer vídeo pode ser montado em qualquer estilo**.

Como pedir: "faz no estilo <nome>". Sem dizer nada, vale o padrão.

| Estilo | Status | Como é | Ficha |
|---|---|---|---|
| **papel** | **padrão** (desde 02/12/2026) | papel recortado: bordas de tesoura, sombra de colagem, textura de cartolina, cores apagadas, vinheta | `ficha_papel.jpg` |
| revista | em teste | recorte de revista: borda branca grossa de tesoura, retícula de impressão, sombra dura, fundo pardo, legenda em "carta de sequestro" (cada palavra num papel e numa fonte) | `ficha_revista.jpg` |
| giz | em teste | giz de cera: cores vivas de desenho de criança, preenchimento riscado com falhas de cera, contorno grosso e tremido, papel branco, legenda manuscrita | `ficha_giz.jpg` |
| massinha | em teste | massinha de modelar: formas lisas e gordinhas com brilho em cima e sombra embaixo, sombra macia, sem textura de papel | `ficha_massinha.jpg` |
| aquarela | em teste | aquarela: tinta clara e transparente em camadas, bordas que vazam e acumulam pigmento, papel de aquarela, legenda com serifa | `ficha_aquarela.jpg` |
| traco | em teste (Igor gostou, 03/12/2026) | traço limpo: ilustração vetorial chapada, contorno escuro uniforme, paleta curta (verde-petróleo, menta, salmão, creme), sem textura nem sombra, fundo verde-petróleo com poeirinha de estrelas; letra arredondada Nunito; legenda em pílula clara com a palavra-chave numa caixinha salmão. Referência: @conscious.parent.lessons. Precisa da fonte Nunito (`fontes/`, instalada pelo `setup.sh`) | `ficha_traco.jpg` |

## Como aplicar

1. Monte a página do vídeo no motor papel, como sempre (`maquina/papel/LEIAME.md`).
2. `python3 maquina/estilos/aplicar_estilo.py /home/claude/papel/<pagina>_papel.html <estilo> /home/claude/papel/<pagina>_<estilo>.html`
3. Na spec, aponte `PAGE` para a página com o estilo e rode `narrate.py` normalmente.

## Como criar um estilo novo

Crie `estilo_<nome>.js` nesta pasta. Ele pode trocar:
- a paleta, com `mapPal((cor, nome) => nova_cor)` ou atribuindo direto (`WALL='#...'`);
- o recorte, com `jit`;
- o desenho de cada peça, com `C(d, fill, ex, sh)`;
- os braços e as pernas do bebê grande, com `window.LIMB_FN`;
- a textura, a vinheta e os filtros, com `window.STYLE_AFTER`;
- a legenda, com `window.STYLE_CAP` (use `capCustom`);
- a pele do bebê grande, com `window.STYLE_BB` (roda logo depois de `BSK` ser definido).

Teste num trecho, olhe as fotos de conferência e acrescente uma linha nesta tabela.
