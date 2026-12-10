# Conferência da primeira resolução

Consulta e produção em 10/12/2026. O vídeo não foi publicado no Instagram.

- Enunciado e alternativas da questão 26 conferidos visualmente no caderno PMES2303/001, página 8. Quantidades 18, 12 e 24 preservadas; leitura integral durante a construção da cena.
- Alternativa B conferida no gabarito definitivo, versão 1, Comunicado DP-024/321/23. As seis questões do catálogo tiveram respostas independentes comparadas ao documento.
- Cálculos, continuidade dos tempos e legendas dentro das respectivas cenas conferidos. Tipagem TypeScript aprovada.
- Folhas de quadros extraídas do MP4 efetivamente renderizado: começo, meio e fim de cada cena; um quadro antes, no corte e depois de cada transição. Verificados desenhos, plateia, quantidade de símbolos, enquadramento, leitura e continuidade.
- A revisão encontrou e corrigiu um bloco de legenda com três linhas. Os blocos agora usam até quatro unidades e 34 caracteres para preservar a área de leitura. Os 120 blocos das três opções de áudio foram medidos com a fonte real: máximo de duas linhas.
- A conversão automática de mono para estéreo somava 3 dB na medição de loudness; compensada em `Audio` para manter a mistura final próxima de −14 LUFS.
- Capa conferida separadamente, com todos os desenhos completos. Sem marca/arroba não aprovada.

O script `scripts/conferir_video.py` verifica duração, dimensões, taxa de quadros, codecs, áudio e gera as folhas e o SHA-256 em `out/conferencia-final/`. Esse diretório e os MP4s ficam fora do Git.

MP4 final: 60,011 s, 1.800 quadros, H.264 1080 × 1920 a 30 fps, áudio AAC estéreo. Medição no MP4: **−14,66 LUFS**, pico verdadeiro **−4,46 dBTP**, LRA 3,6 LU. [Hash e registro técnico](entrega.json).
