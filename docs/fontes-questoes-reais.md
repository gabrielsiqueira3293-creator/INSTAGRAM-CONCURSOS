# Fontes de questões reais — primeira curadoria

Consulta em 10/12/2026. Público: concursos de nível médio; Matemática e Raciocínio Lógico. O banco principal usa questões reais. As resoluções e propostas de animação são novas.

## Fontes localizadas e verificações feitas

| Fonte | Conteúdo observado | Resultado da triagem |
|---|---|---|
| [PM-SP — acervo comunitário](https://github.com/joaopaulojpfds0-maker/pmsp-provas) | 16 arquivos de provas, de 2012 a 2023, listados no repositório. Foram baixados e lidos dois cadernos: prova-2023-02.pdf e prova-2023-09.pdf. | Melhor ponto de partida desta busca: cargo de Soldado PM de 2ª Classe, nível médio. A cópia de setembro contém o código PMES2303/001. Não há gabaritos listados no repositório. |
| [Vunesp — PMES2303](https://www.vunesp.com.br/PMES2303) | Página oficial da seleção e aba pública de documentos. | Confirma a seleção, o cargo e o código do concurso. Comunicado DP-024/321/23 localizado e conferido: gabarito definitivo, versão 1, aplicação em 17/09/2023. |
| [Acervo de provas TRT](https://github.com/drakkeygh/provas-concursos-trt) | Cadernos, gabaritos e justificativas de concursos FCC de 2017 a 2025. Foi lida uma prova de Analista Judiciário do TRT-11/2017, com Raciocínio Lógico-Matemático nas questões 16 em diante. | Fonte complementar. Não rotular esse cargo como nível médio. O gabarito consultado está digitalizado como imagem e ainda não foi conferido visualmente. |
| [API Enem](https://github.com/yunger7/enem-api) | README descreve API pública para provas e questões reais do Enem e indica a licença GPL-2.0 do software. | Alternativa para o projeto futuro de Enem, fora da primeira linha editorial. A licença do software não deve ser confundida com autorização geral sobre textos e imagens das provas. |
| [Inep — provas e gabaritos 2025](https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos/2025) | Página oficial lida; links diretos de provas e gabaritos identificados. | Fonte primária para um futuro projeto Enem. |
| [Painel de estudos](https://github.com/paulonaressi/painel-de-estudos) | Árvore consultada com JSONs do Enem e provas de vestibulares. | Fonte secundária para descoberta, sem auditoria de fidelidade, licença ou gabaritos item a item. Não é o banco inicial de concursos. |
| [Questões Vunesp](https://github.com/Erik-G07/questoes-vunesp) | Arquivos de Português, discursivas e lei seca. | Não atende ao foco inicial de Matemática/RLM. |
| [Coletor de provas](https://github.com/Onlytb/baixar_provas_e_gabaritos_concursos) | README descreve um coletor; os PDFs ficam no armazenamento local e fora do GitHub. | Ferramenta de catalogação, não um acervo de questões já disponível. Não foi executada. |

Outros resultados da busca eram geradores de perguntas ou projetos sobre Banco de Dados, sem acervo confirmado de questões matemáticas reais. Foram descartados para a primeira coleta.

Não foi identificado e validado nesta execução um Drive aberto com provas e gabaritos rastreáveis adequado ao banco inicial. A pesquisa não acessou contas privadas de Drive nem importou apostilas de procedência desconhecida.

## Seis questões reais candidatas

Todas pertencem à cópia do caderno PMES2303/001, com aplicação em 17/09/2023 confirmada pelo comunicado oficial. O número da questão e a página foram conferidos no PDF lido.

| Questão | Página do PDF | Tema | Resultado da nossa resolução | Situação |
|---|---|---|---|---|
| 21 | 7 | MMC, horários de ônibus | D — 15h40 | Gabarito definitivo conferido |
| 22 | 7 | Razão habitantes/policial | A — 301 habitantes | Gabarito definitivo conferido |
| 23 | 7 | Queda percentual | A — 9,0%, alternativa mais próxima | Gabarito definitivo conferido |
| 25 | 8 | Equação e quantidades de discos | D — 2 discos | Gabarito definitivo conferido |
| 26 | 8 | Divisão de uma quantidade fixa | B — 9 salgadinhos por pessoa | Gabarito definitivo conferido |
| 28 | 9 | Minutos e horas extras | C — 9h45 | Gabarito definitivo conferido |

As seis alternativas coincidem com o [gabarito definitivo oficial](https://documento.vunesp.com.br/documento/stream/NTA5MDA4OA%3d%3d), versão 1. [Registro da conferência](../questoes/fontes/pmsp-2023-gabarito-definitivo.json), com hash do documento consultado. A questão 26 também teve texto e alternativas conferidos visualmente na página 8; as outras cinco aguardam revisão da transcrição para produção. O documento oficial completo não é redistribuído neste repositório.

SHA-256 da cópia consultada: 75e7d4e033d1cedcd49e0fc1c83421a43423e56fcfb6907557521acf6bca9ccc.

## Organização para o novo repositório

O catálogo deve guardar banca, órgão, cargo, escolaridade, ano, concurso, caderno, número, página, endereço do original, hash da cópia, assunto, gabarito, situação de revisão e resolução nossa. Separar os arquivos originais consultados dos conteúdos que produzirmos.

O repositório de destino foi criado público. A versão pública deve priorizar fontes, metadados e comentários próprios. As cópias de PDFs de terceiros ficam no workspace; não foi identificada uma licença que permita sua redistribuição pública. Um arquivo estar acessível não significa que seu repositório possa relicenciar o texto da banca.

O banco principal contém somente referências de questões reais.
