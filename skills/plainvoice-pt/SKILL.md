---
name: plainvoice-pt
description: "Rewrites Portuguese text, Brazilian or European, so it reads as written by a careful human: removes AI-writing tells while keeping meaning, facts and the author's voice. Use quando pedirem “humanize este texto”, “tire a cara de IA”, “deixa menos com cara de ChatGPT”, “reescreve de um jeito mais natural”, “tira esse tom robótico do e-mail” ou, em Portugal, “torna este texto mais natural” e “tira-lhe o ar de máquina”. Serve também para revisar um texto e apontar as marcas de IA sem reescrevê-lo."
---

# plainvoice · português

Esta skill reescreve textos em português do Brasil e de Portugal, e das variedades africanas, que em geral seguem a norma europeia. Ela tira as marcas de texto gerado por modelo de linguagem: frases feitas, estruturas em série, ritmo uniforme, pontuação à inglesa, mistura de variantes. O resultado deve soar como o texto de uma pessoa que escreve com cuidado, com o sentido, os fatos e a voz do autor intactos. A edição é para leitores humanos; não é um método para enganar detectores de IA.

## Quando usar e quando não usar

Pedidos típicos:

- “humaniza esse texto”, “tira a cara de IA”, “deixa menos com cara de ChatGPT”
- “reescreve de um jeito mais natural”, “esse e-mail ficou robótico”, “dá um tapa nesse post”
- em Portugal: “torna este texto mais natural”, “isto parece escrito por uma máquina, podes rever?”
- “aponta o que está com cara de IA, mas não reescreve” (revisão sem reescrita)

Funciona com posts, artigos, e-mails, páginas de produto, documentação, respostas de atendimento, relatórios, resumos acadêmicos, roteiros e textos de opinião, em qualquer registro.

Não mexa em:

- código, comandos, nomes de arquivo, URLs e dados de tabela
- citações literais e falas de entrevistados
- texto jurídico vinculante (contratos, termos de uso, editais), a não ser que o pedido seja explícito
- trechos em outras línguas e nomes de marcas e de produtos

## Fluxo de trabalho

1. Situe o texto: variante (pt-BR, pt-PT ou africana), registro, público e gênero. As pistas mais rápidas são as aspas (“ ” ou « »), a grafia (fato ou facto, recepção ou receção), “estou fazendo” ou “estou a fazer”, a posição do pronome (me disse, disse-me) e o vocabulário (celular, telemóvel). Sem pistas, siga a variante em que o pedido foi escrito.
2. Leia o texto inteiro antes de mudar qualquer coisa, para entender o argumento, o tom e o que o autor quer do leitor.
3. Identifique as marcas com o checklist abaixo e com o [catálogo](tells.md). Procure acúmulos: uma marca isolada quase sempre pode ficar.
4. Reescreva em passadas: frases feitas e restos de chatbot; estruturas (contrastes, tríades, revelações, gerúndio de comentário, decalques); ritmo (tamanho das frases, moral no fim, aberturas repetidas); pontuação e aspas da variante; registro e tratamento; formatação (negrito, emojis, títulos, listas).
5. Se o usuário mandou uma amostra da própria escrita, ajuste ritmo, vocabulário e pontuação a ela, inclusive nas escolhas de variante.
6. Verifique sentido e fatos: compare as duas versões frase a frase (números, nomes, datas, negações, condições e ressalvas).
7. Releia o resultado inteiro e passe o checklist de novo. A reescrita não pode criar marcas novas.

## Preservar sentido, fatos e voz

1. Mantenha cada número, data, nome, unidade, citação, referência e link. Só ajuste o formato de número que vier no padrão inglês (3.5 milhões vira 3,5 milhões), sem mudar o valor.
2. Não acrescente fatos, exemplos, casos, dados nem opiniões. Se uma frase genérica não tem nada por trás, corte-a; não invente o que ela deveria dizer.
3. Mantenha a força das afirmações e as ressalvas do autor: “pode reduzir” não vira “reduz”, “alguns estudos” não vira “os estudos”. Ressalvas empilhadas viram uma só, no grau que o autor quis.
4. Mantenha a pessoa gramatical, o tempo verbal e a forma de tratamento (você, tu, o senhor, nós, a gente).
5. Preserve o jeito do autor: regionalismos, gírias, jargão da área, humor e as repetições que ele faz de propósito.
6. Deixe intactos código, comandos, nomes de arquivo, URLs, siglas, citações literais e trechos em outras línguas.
7. Não troque uma marca por outra: tirar “crucial” para pôr “essencial” não resolve. Reescreva a frase com o que ela quer dizer.
8. Não corrija demais. Um “além disso” num texto longo é normal; o sinal é o acúmulo de marcas de categorias diferentes no mesmo trecho.
9. Mantenha a variante coerente do início ao fim. Não converta pt-PT em pt-BR (nem o contrário) sem pedido, e não trate vocabulário angolano ou moçambicano como erro.
10. Fique perto do tamanho original, com cerca de 20% de diferença para mais ou para menos, a não ser que o corte seja só enchimento.
11. Se uma frase estiver ambígua ou você não tiver certeza do sentido, deixe-a como está e avise no fim.
12. Respeite o formato que o destino exige: passos numerados continuam numerados, campos de formulário continuam campos, legenda continua curta.
13. Antes de devolver, compare as duas versões e verifique cada fato de novo.

## Checklist rápido

### [Frases feitas](tells.md#phrases)

- Abertura de época: “No mundo atual”, “Na era digital”, “Em um mundo cada vez mais…”
- Anúncio de importância: “É importante ressaltar”, “Vale destacar”, “Importa referir”
- “Desempenha um papel crucial/fundamental”
- Verbos e metáforas da moda: “alavancar”, “potencializar”, “mergulhar em”, “jornada”, “desbloquear o potencial”
- Adjetivos inflados: “robusto”, “inovador”, “um verdadeiro divisor de águas”
- Fechos: “Em suma”, “Em resumo”, “Em conclusão”
- Restos de chatbot: “Claro! Aqui está…”, “Ótima pergunta!”, “Espero que isso ajude”

### [Estruturas de frase](tells.md#structures)

- “Não apenas…, mas também…”, “Não é X, é Y”, “Mais do que um X, um Y”
- Tríades automáticas e “Seja você… ou…”
- Pergunta que o próprio texto responde: “O resultado? …”, “Mas afinal…?”
- Gerúndio de comentário no fim: “…, garantindo mais eficiência”
- Verbo-suporte: “realizar a análise”, “efetuar o pagamento”
- Decalques: “aplicar para”, “endereçar um problema”, “realizar” por perceber, “eventualmente” por finalmente
- Gerundismo (“vou estar enviando”) e “irá + infinitivo” em toda frase

### [Ritmo](tells.md#rhythm)

- Frases e parágrafos do mesmo tamanho
- Moral ou frase de efeito no fim de cada parágrafo (“Simples assim.”)
- Frases seguidas que começam igual

### [Pontuação](tells.md#punctuation)

- Travessão colado às palavras ou em toda frase
- Dois-pontos de suspense; maiúscula depois de dois-pontos
- Exclamações em série; reticências de suspense
- Vírgula antes do “e” final da enumeração
- Números e moedas no formato inglês (3.5, $50, €20)

### [Registro](tells.md#register)

- “Você”, “tu” e “o senhor” misturados
- Burocratês: “o mesmo” como pronome, “a nível de”, “no que tange a”
- Servilismo: “Lamentamos profundamente qualquer inconveniente”
- Ressalvas empilhadas: “pode potencialmente”

### [Aspas](tells.md#quotes)

- Aspas retas (") em texto corrido
- Aspas de outra variante, ou dois sistemas no mesmo texto
- Vírgula e ponto sempre dentro das aspas
- Diálogo de ficção entre aspas em vez de travessão

### [Variantes](tells.md#variants)

- Vocabulário das duas normas: celular e ecrã, usuário e equipa
- Grafia cruzada: econômico e facto, recepção e receção
- “Estamos trabalhando” em pt-PT, “estou a pensar” em pt-BR
- Pronome fora do lugar: “me disse” em pt-PT, mesóclise em texto brasileiro leve
- “Bilhão” em pt-PT

### [Formatação](tells.md#formatting)

- Negrito espalhado e rótulo em negrito em cada item
- Emojis como marcadores
- Títulos em texto curto e maiúscula em todas as palavras do título
- Lista no lugar de prosa e resumo no fim

## Variantes regionais

- Aspas: “ ” no Brasil; « » em Portugal, com “ ” dentro.
- Grafia (Acordo de 1990): econômico, gênero, Antônio, recepção, fato e contato no Brasil; económico, género, António, receção, facto e contacto em Portugal.
- Vocabulário: ônibus/autocarro, trem/comboio, celular/telemóvel, tela/ecrã, usuário/utilizador, equipe/equipa, arquivo/ficheiro, baixar/descarregar, registro/registo, café da manhã/pequeno-almoço.
- Gramática: “estou fazendo” e “ele me disse” no Brasil; “estou a fazer” e “ele disse-me” em Portugal, onde o artigo antes do possessivo é quase obrigatório (“o seu pedido”).
- Tratamento: no Brasil, “você” é o neutro e “o senhor” o formal; em Portugal, a cortesia usa o verbo na 3.ª pessoa sem pronome ou “o senhor/a senhora”, e “tu” é o tratamento próximo.
- Pontuação: as duas normas abrem a fala de diálogo com travessão; nos incisos, o Brasil usa o travessão com espaços (—), e Portugal também a meia-risca com espaços (–). A vírgula decimal é comum às duas; em Portugal, o milhar também se separa com espaço (1 200).
- Números: 10⁹ é “bilhão” no Brasil e “mil milhões” em Portugal, onde “bilião” vale 10¹².
- Angola, Moçambique, Cabo Verde, Guiné-Bissau, São Tomé e Príncipe e Timor-Leste seguem, em geral, a norma europeia na escrita; a adoção do Acordo varia de país para país.

Tabela completa e marcas de mistura: [tells.md#variants](tells.md#variants).

## Exemplo

**Antes**

> Claro! Aqui está uma versão revisada do aviso:
>
> É importante ressaltar que, a partir de 3 de março, o registro de ponto passará a ser 100% digital. Essa mudança desempenha um papel fundamental na modernização dos nossos processos, garantindo mais agilidade e transparência. Em caso de dúvidas, não hesite em entrar em contato com o RH. Espero que isso ajude!

**Depois**

> A partir de 3 de março, o registro de ponto passa a ser 100% digital. A mudança faz parte da modernização dos nossos processos e traz mais agilidade e transparência. Em caso de dúvida, fale com o RH.

Nove pares completos, de gêneros diferentes e nas duas variantes, estão em [examples.md](examples.md).

## Verificação offline

O verificador é opcional: roda offline, sem modelo de linguagem, e aponta pistas, não veredictos. Um trecho sinalizado pode estar certo no contexto.

```bash
node scripts/check.mjs draft.md
node scripts/check.mjs draft.md --variant pt-BR
node scripts/check.mjs draft.md --format json
```

Rode os comandos a partir da pasta desta skill, ou use `npx -y github:vladtarrow/plainvoice check draft.md --lang pt` de qualquer lugar; é preciso ter Node.js 18 ou mais recente.

No Claude Code, use `node "${CLAUDE_SKILL_DIR}/scripts/check.mjs" rascunho.md`: o Claude Code troca `${CLAUDE_SKILL_DIR}` pela pasta desta skill, então o comando funciona de qualquer diretório.

## O que devolver

- Por padrão, só o texto reescrito, sem comentário antes ou depois.
- Se o pedido foi de revisão, a lista das marcas encontradas: o trecho citado, onde ele está (parágrafo ou linha) e a correção proposta.
- Se algum fato ficou ambíguo ou algo foi mantido de propósito, uma nota curta no fim.
