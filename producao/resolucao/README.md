# Questão real desenhada — PM-SP 2023, questão 26

Vídeo educativo independente, 60 segundos, 1080 × 1920, 30 fps. O convite inicial é “Vamos resolver essa questão real de concurso?”. Durante a leitura integral do enunciado e das cinco alternativas, os personagens e objetos são construídos; depois vêm a multiplicação, a divisão e a conferência da resposta.

## Fonte e conferência

- Vunesp, PMES2303, Soldado PM de 2ª Classe, nível médio, aplicação em **17/09/2023**, caderno 001, questão 26, página 8.
- [Caderno consultado](https://github.com/joaopaulojpfds0-maker/pmsp-provas/blob/main/provas/prova-2023-09.pdf#page=8). Texto e alternativas conferidos visualmente. O JSON mantém a transcrição; a narração lê os números por extenso.
- [Gabarito definitivo, versão 1, Comunicado DP-024/321/23](https://documento.vunesp.com.br/documento/stream/NTA5MDA4OA%3d%3d): **B — 9**. [Registro documental e hash](../../questoes/fontes/pmsp-2023-gabarito-definitivo.json).
- Resolução própria: 18 × 12 = 216; 216 ÷ 24 = 9. Conferência: 24 × 9 = 216. As demais alternativas não preservam o total: 24 × 10 = 240; 24 × 8 = 192; 24 × 7 = 168; 24 × 6 = 144.

PDFs de terceiros, modelos de voz e arquivos locais de trabalho ficam fora do Git. A licença de reprodução comercial do caderno não foi identificada; o projeto não redistribui seu PDF nem atribui licença própria ao texto da banca.

## Construção do motion

`roteiro.json` é a fonte dos tempos das cenas e da narração. `src/questao.json` contém os dados verificados. Desenhos SVG próprios em `Illustrations.tsx`; Remotion dirige a animação por quadro.

- Personagens com chão e sombra; entradas dos seis convidados extras separadas das dezoito pessoas previstas.
- Traçados e preenchimentos progressivos. Bandeja com **216 símbolos**, em 18 colunas e 12 fileiras, construída por partes de 180 e 36.
- Deslocamento por uma seta até nove posições no prato, em três fileiras de três. É um diagrama de distribuição, não uma simulação física de comida voando.
- Recuo suave da câmera, pequenas aproximações e entradas com desaceleração. Transições com cortina azul, rastro e o mesmo símbolo de salgadinho; o corte ocorre quando a cortina cobre a tela.
- Narração em português, trilha e efeitos sintetizados próprios. Legendas alinhadas pelos fonemas da mesma síntese; a ligação “para que” recebe um destaque conjunto.
- A referência [Dgxv-UQBBbZ](https://www.instagram.com/reel/Dgxv-UQBBbZ/) foi vista no navegador: personagens 2D arredondados, cenários coloridos e objetos demonstrando a fala. Nenhum frame, áudio ou personagem foi copiado.

Foram aplicadas as skills do banco do responsável: `gancho-video`, `motion-interface` e as instruções oficiais de Remotion. A proposta do gancho de leitura segue a orientação explícita do responsável; a nota heurística do banco não é previsão de retenção. Não há publicação, métricas ou gancho vencedor.

## Rodar e exportar

Node.js 20+ e npm. FFmpeg e Chromium são usados na exportação/conferência deste workspace.

```sh
npm ci
npm run typecheck
npm run render -- --browser-executable=/usr/bin/chromium
```

O navegador incluído no Remotion também pode ser usado em ambientes que consigam baixá-lo. Aqui o download desse navegador retornou HTTP 403; a exportação utiliza o Chromium instalado.

```sh
npm exec -- remotion still src/index.ts Capa-Questao26 out/capa-questao26.png --browser-executable=/usr/bin/chromium
```

A composição principal é `Festa-Questao26`. O áudio final já está em `public/audio/`; não é necessário instalar o sintetizador para renderizar. `Gancho-B` e `Gancho-C` preservam opções anteriores para exploração; a entrega atual usa o gancho de leitura aprovado em conversa. MP4s e folhas de conferência ficam em `out/`, ignorado no Git.

## Regenerar a voz e o som

A voz é sintética, Piper `pt_BR-faber-medium`, sem imitação de uma pessoa solicitada. [Modelo](https://huggingface.co/rhasspy/piper-voices/tree/main/pt/pt_BR/faber/medium). O model card informa dataset CC0 em [OHF-Voice/voice-datasets](https://github.com/OHF-Voice/voice-datasets), 22.050 Hz, e ajuste sobre Hi-Fi TTS reader 92, Cori Samuel. Essa descrição não equivale a atribuir CC0 a todos os componentes do modelo. Instalar o modelo `.onnx` e seu `.onnx.json` fora do Git.

Em um ambiente Python separado, instalar `piper-tts`, `onnx` e `numpy`. `scripts/voz.py` usa o alinhamento por fonemas do Piper; o modelo é carregado em memória com alinhamento.

```sh
PIPER_MODEL=/caminho/pt_BR-faber-medium.onnx python scripts/voz.py
python scripts/audio.py
```

A mistura busca −14 LUFS e pico verdadeiro até −1,5 dBTP. A reprodução em Remotion compensa em −3 dB a conversão de mono para estéreo. `src/captions.json` é gerado junto com ela. Fontes DejaVu Sans acompanham sua licença em `public/fonts/LICENSE.txt`. Para repetir a conferência de quadros, instalar também Pillow e executar `python scripts/conferir_video.py` após a exportação. [Registro da validação](VALIDACAO.md).
