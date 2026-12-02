# Formato "papel recortado" (padrão desde 02/12/2026)

Molde visual adotado pelo Igor em 02/12/2026, a partir do Reel de @aguiarsergiane: ilustração em papel recortado (textura e sombra), um cenário fixo por vídeo com câmera que se move, legenda grande com palavras-chave em amarelo (alerta em coral), barra de capítulos numerada no topo com cartão de título em cada capítulo, cartões de papel com ✓ e ✗, e o final com o cartão do perfil.

## Páginas

Cada página é um arquivo único (motor + cenário + cenas) que usa `grain.png` da mesma pasta.

| Página | Cenário | Vídeo |
|---|---|---|
| `colica_papel.html` | quarto à noite (berço, janela, poltrona, porta) | Cólica |
| `sono_papel.html` | quarto + cama dos pais + objetos do berço | Sono seguro |
| `ict_papel.html` | quarto (com bebê amarelado) | Icterícia |
| `alim_papel.html` | cozinha (prateleira com potes, cadeirão, mãe dando papinha) | Introdução alimentar |
| `engasgo_papel.html` | cozinha + painel de demonstração (tapas nas costas, compressões) | Engasgo |
| `v8_vacinas_papel.html` | sala de vacinação do posto (mural, carrinho, profissional de saúde, mãe com o bebê no colo) | Vacinas |

O cenário segue o tema: assunto de posto, consulta ou vacina vai para a sala de vacinação, e não para o quarto (pedido do Igor em 02/12).

## Como fazer um vídeo novo

1. Copie a página com o cenário mais parecido para `/home/claude/papel/<slug>_papel.html`.
2. Troque só o bloco entre `// ---------- scenes` e `// ---------- engine ----------`: o array `SC`, uma entrada por cena, com `caps` (uma frase do roteiro por item, quebrada em pedaços de legenda; `*palavra*` sai em amarelo, `~palavra~` em coral, `|` quebra a linha), `chapter` (número do capítulo na barra do topo) e `run(t,P,E,D)` (P e E são o início e o fim de cada frase, vindos da voz).
3. Troque a lista `const CH=[...]` (títulos dos capítulos) e, se mudar a quantidade, `NDOT`.
4. Fotos de conferência: `python3 shoot.py <página> <cena>:<segundo> ...` e olhe as imagens.
5. Spec: cada frase do roteiro vira `(texto, índice)`, com índice = posição da frase na cena (veja `spec_v7_colica_papel.py`). Rode `narrate.py` como sempre.

## Música de fundo

Cada vídeo tem a trilha que combina com o tema e o cenário (pedido do Igor em 02/12). Na spec, `MUSIC = '<trilha>'`; todas saem no mesmo volume, abaixo da voz.

| Trilha | Clima | Quando usar | Vídeos |
|---|---|---|---|
| `lullaby` | canção de ninar, caixinha de música lenta | sono, noite, quarto, choro | Sono, Cólica |
| `bright` | animada e leve | alimentação, vacina, marcos, rotina | Alimentação, Vacinas |
| `warm` | calma e acolhedora (a trilha original) | temas com sinais de alerta que não são emergência | Icterícia |
| `focus` | firme e serena, pulso constante | primeiros socorros e emergência | Engasgo |
