[English](README.md) | [简体中文](README.zh-CN.md) | [Español](README.es.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [Italiano](README.it.md) | **Português**

# plainvoice

Faça textos escritos por IA soarem humanos em sete idiomas: uma skill de agente para cada idioma, que conhece as marcas de IA típicas daquela língua, e um verificador offline que mostra em que linha cada uma aparece.

[![Licença: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![CI](https://github.com/vladtarrow/plainvoice/actions/workflows/ci.yml/badge.svg)](https://github.com/vladtarrow/plainvoice/actions/workflows/ci.yml)

![Saída do verificador para um texto promocional escrito por máquina e para a versão reescrita](docs/demo.svg)

Saída real do verificador para [docs/demo/before.md](docs/demo/before.md) e [docs/demo/after.md](docs/demo/after.md). O comando `bun run demo` refaz a imagem a partir desses arquivos.

## Início rápido

Adicione as skills ao seu agente (Claude Code, Codex, Cursor, OpenCode e outros agentes compatíveis com Agent Skills):

```bash
npx skills add vladtarrow/plainvoice
```

Depois, é só pedir no seu idioma, como “humanize docs/launch-post.md”, «quítale el tono de IA a este correo» ou 帮我把这段话的 AI 味去掉. O agente escolhe a skill certa.

Para verificar arquivos sem um agente (offline, sem chave de API, com Node.js 20 ou superior):

```bash
npx -y github:vladtarrow/plainvoice check README.md docs/
```

Os comandos são os mesmos no Windows PowerShell e nos shells do macOS ou do Linux.

### Outras formas de instalar

Só um idioma, por exemplo o francês:

```bash
npx skills add vladtarrow/plainvoice --skill plainvoice-fr
```

Como plugin do Claude Code, com as sete skills:

```text
/plugin marketplace add vladtarrow/plainvoice
/plugin install plainvoice@plainvoice
```

## Recursos

- Sete skills, cada uma escrita no próprio idioma: inglês, chinês, espanhol, alemão, francês, italiano e português. Nenhuma é tradução de uma lista em inglês. Os decalques no espanhol, o espaço que o francês põe antes de `; : ! ?`, as aspas alemãs „Anführungszeichen“, a pontuação de largura total do chinês e o 翻译腔 têm entradas próprias.
- Variantes regionais: en-US e en-GB, es-ES e es-419, pt-BR e pt-PT, de-DE, de-AT e de-CH, fr-FR, fr-BE, fr-CH e fr-CA, it-IT e it-CH, zh-CN, zh-TW e zh-HK. As skills cuidam de ortografia, vocabulário, aspas e formas de tratamento, e mantêm o texto numa única variante; o verificador aponta quando há mistura.
- O sentido não muda. Todas as skills seguem as mesmas regras: manter todos os números, nomes, datas, citações e links; não acrescentar fatos nem histórias; não deixar as ressalvas mais fortes nem mais fracas do que eram; manter a forma de tratamento e as manias do autor; não trocar uma marca de IA por outra.
- Nove exemplos inéditos de antes e depois por idioma: a abertura de um post de blog, o texto de uma landing page, um e-mail de trabalho, um post no estilo do LinkedIn, um parágrafo de README, uma resposta do suporte, o resumo de um relatório, um artigo de opinião e um par em duas variantes regionais.
- Um verificador offline que mostra a linha e a coluna de cada ocorrência, dá uma nota de 0 a 100, gera saída em texto, em JSON ou como anotações do GitHub, e pode fazer um job de CI falhar com `--fail-under`. Não precisa de modelo, de rede nem de dependências em tempo de execução. Cada skill traz uma cópia própria, então o agente consegue medir o rascunho antes e depois de reescrevê-lo.
- Suporte a Markdown: o verificador ignora código, front matter, URLs, destinos de links e HTML, além de tudo o que estiver entre `<!-- plainvoice-disable -->` e `<!-- plainvoice-enable -->`.

## Como funciona

### As skills

Cada skill tem três arquivos. O `SKILL.md` traz o fluxo de trabalho (identificar o público e a variante do texto; apontar as marcas; reescrever em várias passadas; conferir os fatos; verificar de novo), as regras para preservar o sentido e a voz, e um checklist curto. O `tells.md` é o catálogo completo, em oito seções: frases feitas, estruturas de frase, ritmo, pontuação, registro, aspas, variantes regionais e formatação. Os pares de antes e depois ficam no `examples.md`. Como o agente só lê os dois arquivos longos quando precisa deles, uma skill ocupa pouco contexto até ser usada.

Se você der ao agente uma amostra da sua escrita, as skills pedem que ele reproduza o jeito dela: tamanho das frases, escolha de palavras, pontuação.

### O verificador

1. Lê o arquivo e deixa em branco tudo o que não é prosa (código, front matter, URLs, HTML), sem alterar a numeração das linhas.
2. Aplica as regras de padrões do idioma (frases feitas, decalques, hábitos de pontuação) e as regras de mistura, que detectam duas convenções no mesmo texto: grafia americana e britânica, `tú` e `usted`, `« »` e `" "`, caracteres simplificados e tradicionais.
3. Faz verificações no documento inteiro: frases de tamanho quase igual no mesmo parágrafo, inícios de frase repetidos, encadeamento de conectivos, excesso de travessões ou de pontos de exclamação, negrito salpicado pelo texto, emojis como marcadores de lista e o Title Case do inglês em títulos, nos idiomas que não têm esse costume.
4. Calcula a nota: `100 × e^(−d/8)`, em que `d` é o número ponderado de ocorrências a cada 100 palavras. Cada regra conta no máximo três vezes; em textos longos, esse limite sobe. Nota 100 significa que nada foi encontrado; abaixo de 40, o texto parece escrito por máquina.

O idioma é detectado arquivo por arquivo, a partir das palavras mais comuns e da grafia. As opções `--lang` e `--variant` substituem o valor detectado.

```text
plainvoice check <file|dir|glob|-> [--lang en|zh|es|de|fr|it|pt|auto] [--variant es-419]
                 [--format text|json|github] [--fail-under 80] [--min-weight 2]
plainvoice rules --lang de
```

Para verificar pull requests, adicione uma etapa a um workflow do GitHub Actions:

```yaml
- run: npx -y github:vladtarrow/plainvoice check docs/ --format github --fail-under 70
```

Ou use a Action, que marca os mesmos pontos no pull request:

```yaml
- uses: vladtarrow/plainvoice@v0.1.1
  with:
    paths: docs/ README.md
    min-score: 70
```

## Comparação

| | plainvoice | [blader/humanizer](https://github.com/blader/humanizer) | [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | [hardikpandya/stop-slop](https://github.com/hardikpandya/stop-slop) | [petergyang/no-ai-slop](https://github.com/petergyang/no-ai-slop) | [yanstd888/humanizer-lint](https://github.com/yanstd888/humanizer-lint) |
|---|---|---|---|---|---|---|
| O que é | 7 skills e um verificador | skill | skill | skill | skill | linter e skill |
| Idiomas | en, zh, es, de, fr, it, pt, cada um escrito diretamente no idioma | inglês | chinês | inglês | inglês | listas de palavras para en, id, es, ms, fr, de, pt, zh |
| Variantes regionais | sim | não informado | não informado | não informado | não informado | não informado |
| Verificador offline | sim, com números de linha e nota; também dentro de cada skill | não | não | não | não | sim, com números de linha e nota |
| Licença | MIT | MIT | MIT | MIT | MIT | MIT |
| Estrelas em 2026-11-30 | novo | 75.062 | 24.037 | 19.314 | 13.889 | 117 |

Se você escreve em um idioma só, uma skill dedicada a ele pode ser uma boa escolha: [marmbiz/humanizer-de](https://github.com/marmbiz/humanizer-de) (alemão, com scripts opcionais de auditoria em Python), [carlosafjr-dev/humanizer-br](https://github.com/carlosafjr-dev/humanizer-br) (português do Brasil), [ilyautov/humanizer-ru](https://github.com/ilyautov/humanizer-ru) (russo), [gonta223/humanizer-ja](https://github.com/gonta223/humanizer-ja) (japonês) e [IsaacEryn/humanizer-ko](https://github.com/IsaacEryn/humanizer-ko) (coreano).

## Perguntas frequentes

**Isso faz o texto passar pelos detectores de IA?** Não. O plainvoice não foi feito para isso, e não fazemos testes com detectores: as skills editam o texto pensando em leitores humanos e tiram os hábitos que esses leitores notam e que os cansam. Se a sua escola ou o seu empregador pedir que você declare o uso de IA, declare.

**O verificador é um detector de IA?** Não. Ele conta hábitos de escrita, e gente de verdade também escreve “em resumo”. Uma ocorrência isolada diz pouco; várias juntas dizem mais, e é por isso que a nota depende da densidade.

**E a privacidade?** O verificador roda na sua máquina, lê só os arquivos que você passar e não faz chamadas de rede. Quando o seu agente usa uma skill, o texto vai para o provedor de modelo que ele já usa, como acontece com qualquer prompt. Veja o [SECURITY.md](SECURITY.md).

**Quais são as limitações?** O verificador trabalha com padrões e contagens, sem entender o texto. Ele aponta alguns trechos que estão bons (diálogo, poesia, falas citadas, “robusto” num artigo de estatística) e deixa passar marcas que exigem entender o sentido, como uma estatística inventada ou um parágrafo que não diz nada. Textos com menos de 60 palavras recebem nota como se tivessem 60. Em chinês, cada 1,6 caractere conta como uma palavra.

**Como faço para silenciar uma regra?** Coloque o trecho entre `<!-- plainvoice-disable -->` e `<!-- plainvoice-enable -->`, ponha `<!-- plainvoice-disable-next-line -->` logo acima da linha ou esconda os indícios fracos com `--min-weight 2`.

**Por que sete skills em vez de uma?** O agente carrega só a skill do idioma do texto, e cada skill pode ser escrita por falantes daquele idioma e para eles.

**Funciona no Windows?** Sim. A CI roda no Windows, no Linux e no macOS, e o próprio verificador expande `*` e `**`, porque o PowerShell deixa isso a cargo do programa.

## Como contribuir

O que mais ajuda são correções de falantes nativos: uma marca de IA que deixamos passar, um falso positivo, um exemplo que soa errado. Veja o [CONTRIBUTING.md](CONTRIBUTING.md) e, para adicionar um idioma, o [docs/adding-a-language.md](docs/adding-a-language.md).

## Licença

[MIT](LICENSE), © 2026 Vladyslav Tarasenko.

## Créditos

- O [blader/humanizer](https://github.com/blader/humanizer), de Siqi Chen (MIT), nos deu a ideia de uma skill de agente que tira do texto os sinais de escrita de IA. O plainvoice não copia nenhum trecho dele; cada catálogo deste projeto foi escrito do zero, direto no seu idioma.
- O humanizer se baseia na página [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) da Wikipédia em inglês, mantida pelo WikiProject AI Cleanup.
- O [yanstd888/humanizer-lint](https://github.com/yanstd888/humanizer-lint) é um linter offline parecido, que vale a pena conhecer.
