# Instagram Concursos

Projeto de conteúdo para **Matemática e Raciocínio Lógico em concursos de nível médio**, com resolução de questões reais e explicações visuais em Remotion.

Objetivo de 2027: construir audiência com conteúdo útil, conhecer suas dificuldades e preparar produtos e campanhas de venda sustentáveis. Identidade utilizada nas artes: **Questão Desenhada**. O material foi preservado para uso em outra conta de Instagram, a ser escolhida pelo responsável; a conta de origem não será mais configurada nesta entrega.

## Comece aqui

- [Pesquisa e radar de concursos](docs/pesquisa.md): oportunidades para investigar, fontes e graus de confirmação.
- [Plano de 2027](docs/plano-2027.md): séries, produção, medição e entrada futura com anúncios.
- [Fontes de questões reais](docs/fontes-questoes-reais.md): acervos encontrados e resultado da triagem.
- [Primeiros 30 dias](planejamento/calendario-30-dias.csv): 22 Reels e 8 carrosséis planejados.
- [Métricas](planejamento/metricas.csv): modelo vazio para registrar resultados em 24 h, 72 h e D+7.
- [Catálogo inicial](questoes/pmsp-2023.json): seis questões reais identificadas por caderno, número e página, com resolução independente nossa.
- [Apresentação do Instagram](docs/apresentacao-instagram.md): nome, bio e categoria conferidos no perfil.
- [Artes dos destaques](producao/instagram/destaques/README.md): cinco aberturas de Stories, cinco capas distintas e instruções de organização.
- [Estado da montagem dos destaques](producao/instagram/destaques/publicacao.md): evidências de execução, separadas dos arquivos preparados.

## Estado atual

Pesquisa e planejamento feitos em 10/12/2026. O catálogo inicial referencia questões 21, 22, 23, 25, 26 e 28 do caderno PMES2303/001, Soldado PM de 2ª Classe, em cópia pública atribuída a setembro de 2023. A seleção foi localizada também na página oficial da Vunesp.

**Os gabaritos definitivos ainda precisam ser conferidos.** As respostas das resoluções locais não são apresentadas como gabaritos oficiais. As seis candidatas não estão liberadas para produção final. Os arquivos originais são acessados pelos links de origem; o repositório guarda referências e comentários próprios.

O calendário contém pautas, não resoluções prontas. A apresentação do Instagram foi aplicada e as artes institucionais dos destaques estão no diretório de produção; consultar seu registro de execução para o estado de publicação. Ainda não há vídeos de resolução renderizados, produto comercial completo, checkout, campanhas ou agendamentos. As métricas estão vazias porque não houve publicação medida.

## Fluxo de uma questão

1. Identificar prova, banca, cargo, escolaridade, ano, caderno e número.
2. Conferir o original, o gabarito definitivo e eventuais anulações ou retificações.
3. Registrar a fonte e as condições de reprodução; preservar enunciado e alternativas quando forem usados.
4. Escrever e verificar nossa resolução, incluindo por que as outras alternativas não servem.
5. Preparar cenas e renderizar em Remotion; conferir legibilidade e cada operação em vídeo.
6. Publicar quando o material estiver pronto e registrar o identificador do post para medição.

## Estrutura

```text
docs/             pesquisa, plano, fontes e PDFs dos documentos do projeto
planejamento/     calendário editorial e modelo de métricas
questoes/         catálogo rastreável de questões reais
scripts/          conferência dos dados e consulta do PDF de origem
producao/         próximo trabalho: template de resolução em Remotion
```

Para verificar o catálogo, com Python 3:

```sh
python3 scripts/conferir_catalogo.py
```

Para baixar a cópia de referência citada no catálogo para `.cache/`, conferindo seu hash:

```sh
python3 scripts/obter_prova_pmsp.py
```

Os métodos de pesquisa e modelagem foram orientados pelos pacotes motor-viral e lowticket-clone fornecidos pelo responsável pelo projeto. A coleta do Manifold não foi executada: não há ranking medido de Reels, CPM ou resultados de anúncios de concorrentes nesta entrega.
