# Questão real desenhada — PM-SP 2023, questão 26

Versão atual: **mais demonstração gráfica e menos texto**, 60 segundos, 1080 × 1920, 30 fps. A narração mantém o convite para resolver e a leitura completa da questão real. A imagem mostra personagens, quantidades, operações e a repartição dos salgadinhos; títulos explicativos e legendas corridas foram retirados por solicitação do responsável.

A [legenda completa em SRT](legendas/questao26-visual.srt) fica separada para uso opcional. O vídeo não foi publicado no Instagram.

## Fonte e conferência

- Vunesp, PMES2303, Soldado PM de 2ª Classe, nível médio, aplicação em **17/09/2023**, caderno 001, questão 26, página 8.
- [Caderno consultado](https://github.com/joaopaulojpfds0-maker/pmsp-provas/blob/main/provas/prova-2023-09.pdf#page=8). Texto e alternativas conferidos visualmente. O JSON mantém a transcrição; a narração lê os números por extenso.
- [Gabarito definitivo, versão 1, Comunicado DP-024/321/23](https://documento.vunesp.com.br/documento/stream/NTA5MDA4OA%3d%3d): **B — 9**. [Registro documental e hash](../../questoes/fontes/pmsp-2023-gabarito-definitivo.json).
- Resolução própria: 18 × 12 = 216; 216 ÷ 24 = 9. Conferência: 24 × 9 = 216. As demais alternativas não preservam o total: 24 × 10 = 240; 24 × 8 = 192; 24 × 7 = 168; 24 × 6 = 144.

PDFs de terceiros, modelos de voz e arquivos locais de trabalho ficam fora do Git. A licença de reprodução comercial do caderno não foi identificada; o projeto não redistribui seu PDF nem atribui licença própria ao texto da banca.

## Construção do motion

`roteiro.json` mantém os tempos e a narração. `src/questao.json` contém os dados verificados. A versão visual está em `src/GraphicVideo.tsx`, com desenhos próprios de `Illustrations.tsx`.

- A cena da festa é desenhada durante a leitura: primeiro as 18 pessoas, depois o prato de 12 salgadinhos, e então os seis convidados extras.
- A bandeja representa exatamente **216 símbolos**, em 18 colunas por 12 fileiras. As dimensões da grade substituem as frases de explicação.
- Os mesmos **216 símbolos são repartidos em 24 pratos, com nove em cada**. Cada símbolo mantém sua identidade no movimento. Não se trata de uma simulação física de comida voando, e sim de um diagrama de distribuição.
- Um dos 24 pratos é ampliado, com seu participante, para conferir as três fileiras de três. Os outros pratos perdem destaque durante a aproximação.
- A comparação final usa duas pequenas plateias, com 18 e 24 pessoas, e pratos com 12 e 9 salgadinhos. O gabarito aparece como `B · 9`.
- Entradas com desaceleração, enquadramento suave e transições por cortina com rastro e o mesmo símbolo de salgadinho. O corte é coberto pelo movimento.
- Narração em português, trilha e efeitos próprios preservados. Sem legenda corrida queimada; a versão SRT tem os mesmos tempos da síntese.
- A referência [Dgxv-UQBBbZ](https://www.instagram.com/reel/Dgxv-UQBBbZ/) foi observada no navegador na produção inicial: personagens 2D arredondados, cenários coloridos e objetos demonstrando a fala. Nenhum frame, áudio ou personagem foi copiado.

Foram aplicadas as skills do banco do responsável: `gancho-video`, `motion-interface` e as instruções oficiais de Remotion. A composição segue a preferência expressa por menos texto. Não há publicação, métricas ou gancho vencedor.

## Rodar e exportar

Node.js 20+ e npm. FFmpeg e Chromium são usados na exportação/conferência deste workspace.

```sh
npm ci
npm run typecheck
npm run render -- --browser-executable=/usr/bin/chromium
```

O navegador incluído no Remotion também pode ser usado em ambientes que consigam baixá-lo. Aqui o download desse navegador retornou HTTP 403; a exportação utiliza o Chromium instalado.

```sh
npm exec -- remotion still src/index.ts Capa-Grafica out/capa-visual.png --browser-executable=/usr/bin/chromium
```

A composição principal é `Festa-Grafica`, exportada para `out/questao26-visual.mp4`. A versão anterior, com mais texto, está preservada em `Festa-Questao26` e pode ser exportada com `npm run render:leitura`. O áudio final já está em `public/audio/`; não é necessário instalar o sintetizador para renderizar. `Gancho-B` e `Gancho-C` preservam opções anteriores para exploração; a entrega atual usa o gancho de leitura aprovado em conversa. MP4s e folhas de conferência ficam em `out/`, ignorado no Git.

## Regenerar a voz e o som

A voz é sintética, Piper `pt_BR-faber-medium`, sem imitação de uma pessoa solicitada. [Modelo](https://huggingface.co/rhasspy/piper-voices/tree/main/pt/pt_BR/faber/medium). O model card informa dataset CC0 em [OHF-Voice/voice-datasets](https://github.com/OHF-Voice/voice-datasets), 22.050 Hz, e ajuste sobre Hi-Fi TTS reader 92, Cori Samuel. Essa descrição não equivale a atribuir CC0 a todos os componentes do modelo. Instalar o modelo `.onnx` e seu `.onnx.json` fora do Git.

Em um ambiente Python separado, instalar `piper-tts`, `onnx` e `numpy`. `scripts/voz.py` usa o alinhamento por fonemas do Piper; o modelo é carregado em memória com alinhamento.

```sh
PIPER_MODEL=/caminho/pt_BR-faber-medium.onnx python scripts/voz.py
python scripts/audio.py
```

A mistura busca −14 LUFS e pico verdadeiro até −1,5 dBTP. A reprodução em Remotion compensa em −3 dB a conversão de mono para estéreo. `src/captions.json` é gerado junto com ela. Fontes DejaVu Sans acompanham sua licença em `public/fonts/LICENSE.txt`. Para repetir a conferência de quadros, instalar também Pillow e executar `python scripts/conferir_video.py` após a exportação. [Registro da validação](VALIDACAO.md).
