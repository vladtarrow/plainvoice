# Catálogo de marcas de IA em português

Cada entrada descreve um padrão de texto gerado por modelo, explica por que ele chama atenção, mostra o que um redator cuidadoso faz no lugar e diz quando o padrão é normal. Uma ocorrência isolada raramente prova alguma coisa; o sinal é o acúmulo de marcas de categorias diferentes no mesmo trecho. Quando a marca vale só para uma variante, a entrada indica (pt-BR ou pt-PT); exemplos sem indicação seguem a norma brasileira.

<a id="phrases"></a>

## Frases feitas

### Abertura de época

- **Padrão:** “No mundo atual”, “Nos dias de hoje”, “Na era digital”, “Em um mundo cada vez mais conectado”, “Num mundo em constante transformação”, “No cenário atual”, “Vivemos em uma era em que…”, “Com o avanço da tecnologia”
- **Por que chama atenção:** situa o texto numa época genérica antes de dizer qualquer coisa. O leitor não ganha informação e reconhece a fórmula na primeira linha.
- **Em vez disso:** comece pelo fato ou pelo dado que vem logo depois da fórmula.
- **Exemplo:** ✗ No mundo atual, em que tudo está conectado, quatro em cada dez pequenas empresas já sofreram ataques de phishing. → ✓ Quatro em cada dez pequenas empresas já sofreram ataques de phishing.
- **Aceitável quando:** a comparação entre épocas é o assunto (“Nos anos 1990, ninguém pagava contas pelo telefone; hoje, …”).
- **Regra do verificador:** `pt.phrases.opening-epoch`

### Anúncio de importância

- **Padrão:** “É importante ressaltar que”, “É importante destacar”, “É importante salientar”, “Vale ressaltar que”, “Vale destacar”, “Vale lembrar que”, “Cabe ressaltar”, “Convém salientar”, “Importa referir que” (pt-PT), “Refira-se que” (pt-PT), “Não podemos esquecer que”
- **Por que chama atenção:** anuncia que algo importa em vez de mostrar por quê; em resposta de modelo, aparece várias vezes por página.
- **Em vez disso:** apague o anúncio e deixe a frase. Se ela precisa de peso, dê o motivo ou ponha-a no início do parágrafo.
- **Exemplo:** ✗ Vale ressaltar que o prazo de inscrição termina em 15 de abril. → ✓ As inscrições terminam em 15 de abril.
- **Aceitável quando:** aparece uma vez para corrigir uma leitura provável (“Vale lembrar que a regra não se aplica a contratos antigos”).
- **Regra do verificador:** `pt.phrases.importance-announcement`

### Papel crucial

- **Padrão:** “desempenha um papel crucial”, “tem um papel fundamental”, “exerce um papel essencial”, “é peça-chave”, “é de suma importância”, “é um pilar”, “torna-se imprescindível”
- **Por que chama atenção:** a fórmula liga qualquer coisa a qualquer coisa; “papel” e o adjetivo de grau máximo ocupam o lugar da relação real.
- **Em vez disso:** diga o que a coisa faz, com o verbo próprio, usando o que o texto já informa.
- **Exemplo:** ✗ O síndico desempenha um papel fundamental na gestão do condomínio, sendo responsável por contratar fornecedores e prestar contas. → ✓ O síndico contrata os fornecedores e presta contas do condomínio.
- **Aceitável quando:** “papel” é literal (teatro, organograma) ou a importância relativa é o ponto e vem justificada.
- **Regra do verificador:** `pt.phrases.crucial-role`

### Verbos da moda

- **Padrão:** “alavancar”, “potencializar”, “impulsionar”, “otimizar”, “fomentar”, “maximizar”, “catalisar”, “revolucionar”, “transformar a forma como”, “elevar a outro patamar”, “levar ao próximo nível”
- **Por que chama atenção:** são verbos de apresentação comercial, vagos por natureza; o leitor não sabe o que muda nem quanto.
- **Em vez disso:** use o verbo concreto (aumentar, cortar, acelerar, reunir) e, se o texto tiver o dado, a medida.
- **Exemplo:** ✗ A integração com o estoque vai alavancar as vendas, permitindo responder pedidos em até 2 horas. → ✓ Com a integração ao estoque, a equipe passa a responder pedidos em até 2 horas.
- **Aceitável quando:** “alavancar” em finanças (alavancagem) e “otimizar” em matemática ou engenharia, onde têm sentido técnico.
- **Regra do verificador:** `pt.phrases.buzz-verbs`

### Jornadas e mergulhos

- **Padrão:** “mergulhar em”, “um mergulho profundo”, “jornada”, “embarcar nesta jornada”, “trilhar o caminho”, “navegar pelo universo de”, “desvendar os segredos de”, “uma viagem pelo mundo de”
- **Por que chama atenção:** transforma leitura e processo em aventura; “mergulho” e “jornada” viraram muletas de marketing traduzido.
- **Em vez disso:** diga o que o texto ou o processo faz: explica, compara, ensina, acompanha.
- **Exemplo:** ✗ Neste e-book, vamos mergulhar no universo da contabilidade para MEIs. → ✓ Este e-book explica a contabilidade do MEI.
- **Aceitável quando:** há viagem ou mergulho de verdade, ou “jornada do cliente” é termo técnico combinado na equipe.
- **Regra do verificador:** `pt.phrases.journey-dive`

### Potencial desbloqueado

- **Padrão:** “desbloquear o potencial”, “liberar todo o seu potencial”, “a chave para o sucesso”, “o segredo está em”, “abrir portas para”, “pavimentar o caminho para”
- **Por que chama atenção:** promete um resultado escondido sem dizer qual; vem de autoajuda e de anúncio em inglês (“unlock”).
- **Em vez disso:** nomeie o resultado e a condição, se o texto os tiver.
- **Exemplo:** ✗ Dominar planilhas é a chave para desbloquear o seu potencial: quem usa tabela dinâmica economiza horas por semana. → ✓ Quem usa tabela dinâmica economiza horas por semana.
- **Aceitável quando:** “desbloquear” é literal (aparelho, conta, fase de jogo).
- **Regra do verificador:** `pt.phrases.unlock-potential`

### Adjetivos inflados

- **Padrão:** “robusto”, “abrangente”, “inovador”, “dinâmico”, “holístico”, “disruptivo”, “de ponta”, “sem precedentes”, “de excelência”, “eficaz e eficiente”, “fascinante”, “vibrante”
- **Por que chama atenção:** são elogios que cabem em qualquer produto, cidade ou relatório; em grupo, denunciam texto sem apuração.
- **Em vez disso:** troque o adjetivo pela característica que o justificaria, se o texto a tiver; se não tiver, corte.
- **Exemplo:** ✗ Um sistema robusto e inovador, que aguenta 5 mil acessos simultâneos. → ✓ Um sistema que aguenta 5 mil acessos simultâneos.
- **Aceitável quando:** o termo é técnico (“estimador robusto” em estatística; “abrangente” num contrato que define escopo).
- **Regra do verificador:** `pt.phrases.inflated-adjectives`

### Um verdadeiro marco

- **Padrão:** “um verdadeiro divisor de águas”, “uma verdadeira revolução”, “um verdadeiro marco”, “uma verdadeira aula de”, “um autêntico tesouro” (frequente em pt-PT), “um divisor de águas”
- **Por que chama atenção:** “verdadeiro” só acrescenta ênfase, e a metáfora que vem depois é sempre a mesma.
- **Em vez disso:** corte “verdadeiro” e veja se a metáfora se sustenta; quase sempre a frase melhora com o fato que motivou o elogio.
- **Exemplo:** ✗ A nova lei, que garante seguro contra acidentes aos entregadores, é um verdadeiro divisor de águas. → ✓ A nova lei garante seguro contra acidentes aos entregadores.
- **Aceitável quando:** o contraste entre aparência e realidade é o assunto (“um verdadeiro advogado, não um estagiário”).
- **Regra do verificador:** `pt.phrases.true-landmark`

### Intensificadores vazios

- **Padrão:** “extremamente”, “altamente”, “incrivelmente”, “verdadeiramente”, “significativamente”, “profundamente”, “definitivamente”, “sem dúvida alguma”, “absolutamente”
- **Por que chama atenção:** o advérbio de grau entra em quase toda frase e perde a força; “definitivamente” no sentido de “com certeza” ainda decalca “definitely”.
- **Em vez disso:** corte o advérbio ou ponha o número. “Definitivamente” só no sentido de “para sempre”.
- **Exemplo:** ✗ O processo ficou significativamente mais rápido e caiu de 10 para 4 dias. → ✓ O processo caiu de 10 para 4 dias.
- **Aceitável quando:** “significativamente” tem sentido estatístico e o teste está descrito; “altamente” em termos fixos (“altamente inflamável”).
- **Regra do verificador:** `pt.phrases.intensifiers`

### Transições de manual

- **Padrão:** “Além disso”, “Adicionalmente”, “Ademais”, “Outrossim”, “Nesse sentido”, “Nesse contexto”, “Dessa forma”, “Desta forma”, “Sendo assim”, “Diante disso”, “Com isso em mente”
- **Por que chama atenção:** o modelo põe um conector no início de quase toda frase, mesmo quando a relação lógica é óbvia ou não existe.
- **Em vez disso:** tire o conector e veja se a ligação continua clara; quase sempre continua. Fique com os que marcam causa, contraste ou concessão, e varie a posição (“A equipe, porém, …”).
- **Exemplo:** ✗ O app é gratuito. Além disso, funciona offline. Dessa forma, você pode usá-lo em qualquer lugar. → ✓ O app é gratuito e funciona offline, em qualquer lugar.
- **Aceitável quando:** aparece uma ou duas vezes num texto longo, ligando blocos de argumento.
- **Regra do verificador:** `pt.phrases.connectors`, `pt.rhythm.connector-chain`

### Fechos de redação escolar

- **Padrão:** “Em suma”, “Em resumo”, “Em conclusão”, “Concluindo”, “Resumindo”, “Por fim”, “Por último, mas não menos importante”, “Em última análise”, “No fim das contas”, “Portanto, fica claro que”
- **Por que chama atenção:** anuncia uma conclusão que repete o que acabou de ser dito; lembra redação de vestibular (ou de exame nacional, em Portugal).
- **Em vez disso:** termine na última informação nova ou numa consequência que o leitor ainda não leu. Se a conclusão é necessária, escreva-a sem rótulo.
- **Exemplo:** ✗ (depois de dois parágrafos sobre a troca de fornecedor) Em suma, a mudança trouxe economia e agilidade. → ✓ (corte: os parágrafos anteriores já diziam isso)
- **Aceitável quando:** “Por fim” fecha uma enumeração de passos; “Em resumo” abre o resumo pedido de um documento longo.
- **Regra do verificador:** `pt.phrases.wrap-up`

### Restos de chatbot na abertura

- **Padrão:** “Claro! Aqui está…”, “Com certeza!”, “Ótima pergunta!”, “Excelente pergunta!”, “Que ideia incrível!”, “Aqui está uma versão revisada”, “Segue abaixo o texto solicitado”, “Claro, aqui tem…” (pt-PT), “Com todo o gosto!” (pt-PT), “Como modelo de linguagem…”
- **Por que chama atenção:** é a fala do assistente para quem pediu, ou um elogio ao pedido, e não parte do texto; colada num e-mail ou post, denuncia a origem na hora.
- **Em vez disso:** apague tudo o que vem antes da primeira linha do texto em si.
- **Exemplo:** ✗ Claro! Aqui está o convite reescrito: Prezados, … → ✓ Prezados, …
- **Aceitável quando:** a peça é a resposta de uma conversa real, em que “Claro!” responde a um pedido.
- **Regra do verificador:** `pt.phrases.chatbot-opening`

### Restos de chatbot no fechamento

- **Padrão:** “Espero que isso ajude!”, “Espero ter ajudado”, “Se precisar de mais alguma coisa, é só falar”, “Fique à vontade para…”, “Sinta-se à vontade para…”, “Posso ajudar em mais alguma coisa?”, “Quer que eu…?”, “Me avise se quiser ajustes”, “Diga-me se precisar de mais alguma coisa” (pt-PT)
- **Por que chama atenção:** é a oferta de ajuda do assistente que sobra no fim; “sinta-se à vontade” ainda decalca “feel free”.
- **Em vez disso:** corte. Se o texto precisa de um convite a contato, escreva-o para o leitor real, com o canal que o texto já indica.
- **Exemplo:** ✗ …até sexta. Espero que isso ajude! Se quiser, posso deixar o tom mais formal. → ✓ …até sexta.
- **Regra do verificador:** `pt.phrases.chatbot-closing`

### Metadiscurso de conteúdo para buscador

- **Padrão:** “Neste artigo, vamos explorar”, “Neste post, você vai descobrir”, “A seguir, veremos”, “Confira a seguir”, “Pensando nisso, preparamos”, “Vamos lá?”, “guia completo”, “tudo o que você precisa saber sobre”, “Acompanhe!”
- **Por que chama atenção:** o texto fala de si mesmo em vez de começar; “Pensando nisso, preparamos um guia completo” é o selo do conteúdo feito para busca.
- **Em vez disso:** entre no assunto. Se o leitor precisa saber o que vem, uma frase com o conteúdo real basta (“Este texto compara três planos de saúde”).
- **Exemplo:** ✗ Pensando nisso, preparamos um guia completo com tudo o que você precisa saber sobre o IPVA 2026. Confira! → ✓ Este guia explica o IPVA 2026.
- **Aceitável quando:** manuais e teses que precisam de um parágrafo de roteiro.
- **Regra do verificador:** `pt.phrases.seo-metadiscourse`, `pt.formatting.guide-heading`

### Falsas revelações

- **Padrão:** “Não é segredo que”, “Não é de hoje que”, “Não é à toa que”, “Você sabia que…?”, “Imagine a seguinte situação:”, “E se eu te dissesse que…?”
- **Por que chama atenção:** finge que o leitor está prestes a descobrir algo, e o que vem depois costuma ser óbvio.
- **Em vez disso:** diga o fato. Se ele surpreende, a surpresa aparece sozinha.
- **Exemplo:** ✗ Não é segredo que o café é a bebida mais consumida no escritório. → ✓ O café é a bebida mais consumida no escritório.
- **Aceitável quando:** “Não é à toa que” liga uma consequência à causa que acabou de ser explicada.
- **Regra do verificador:** `pt.phrases.false-reveal`

### Substantivos de cenário

- **Padrão:** “cenário”, “ecossistema”, “panorama”, “universo”, “o mundo do/da…”, “no contexto de”, “no âmbito de”
- **Por que chama atenção:** são substantivos de enchimento que criam um lugar abstrato para o assunto (“no cenário do e-commerce”, “no universo dos investimentos”).
- **Em vez disso:** corte e fale do assunto direto (“no e-commerce”, “em investimentos”).
- **Exemplo:** ✗ No atual cenário do mercado imobiliário, os juros altos afastam compradores. → ✓ Os juros altos afastam compradores de imóveis.
- **Aceitável quando:** “ecossistema” em biologia; “âmbito” em texto jurídico que delimita competências.
- **Regra do verificador:** `pt.phrases.scenario-nouns`

<a id="structures"></a>

## Estruturas de frase

### Não apenas…, mas também…

- **Padrão:** “não apenas X, mas também Y”, “não só X, como também Y”, “não somente X, mas sim Y”, “tanto X quanto Y” repetido no mesmo texto
- **Por que chama atenção:** o par correlativo dá ar de argumento a uma simples soma de itens, e o modelo o usa em série.
- **Em vez disso:** junte com “e” ou separe em duas frases; guarde a construção para quando Y surpreende depois de X.
- **Exemplo:** ✗ O curso não apenas ensina técnicas de venda, mas também ajuda a desenvolver a confiança. → ✓ O curso ensina técnicas de venda e ajuda a ganhar confiança.
- **Aceitável quando:** Y é inesperado e a ênfase é o ponto (“não só pagou a multa como devolveu o dinheiro aos clientes”).
- **Regra do verificador:** `pt.structures.not-only-but-also`

### Negar o que ninguém disse

- **Padrão:** “Não é X, é Y”, “Não se trata de X, mas de Y”, “Não é só sobre X, é sobre Y”, “Mais do que um X, um Y”, “X não é um custo; é um investimento”
- **Por que chama atenção:** rebate uma ideia que o texto não apresentou, para soar profundo; “é sobre” ainda decalca “it's about”.
- **Em vez disso:** afirme Y diretamente. Mantenha o contraste só se alguém de fato defende X.
- **Exemplo:** ✗ Mais do que um aplicativo de corrida, o Passo Certo é um companheiro de treino: monta planilhas e avisa a hora de descansar. → ✓ O Passo Certo monta planilhas de corrida e avisa a hora de descansar.
- **Aceitável quando:** corrige um equívoco comum que o texto acabou de citar.
- **Regra do verificador:** `pt.structures.not-x-but-y`

### Tríades automáticas

- **Padrão:** três adjetivos ou substantivos em série (“rápido, seguro e eficiente”, “inovação, qualidade e compromisso”), três orações paralelas seguidas, três marcadores com o mesmo molde
- **Por que chama atenção:** o modelo agrupa de três em três por hábito, mesmo quando só há um item real ou quando há cinco.
- **Em vez disso:** conte os itens que o texto sustenta. Um adjetivo preciso vale mais que três genéricos; dois itens podem ficar dois.
- **Exemplo:** ✗ Nosso atendimento é ágil, humanizado e eficiente: respondemos em até 1 hora, sempre com uma pessoa do outro lado. → ✓ Respondemos em até 1 hora, e quem responde é uma pessoa.
- **Aceitável quando:** os três itens são distintos e todos têm conteúdo (“arroz, feijão e farinha”).
- **Regra do verificador:** `pt.structures.triads`

### Seja você… ou…

- **Padrão:** “Seja você um iniciante ou um profissional experiente”, “Seja para trabalhar ou para estudar”, “Quer seja estudante, quer seja profissional” (pt-PT), “Não importa se você é X ou Y”
- **Por que chama atenção:** amplia o público para todo mundo e não diz nada; é abertura típica de página de produto e de tutorial gerado.
- **Em vez disso:** diga para quem o produto é, se houver um público definido, ou corte.
- **Exemplo:** ✗ Seja você um iniciante ou um especialista, o Pincel Pro se adapta, com modo básico e modo avançado. → ✓ O Pincel Pro tem modo básico e modo avançado.
- **Regra do verificador:** `pt.structures.whether-you`

### Pergunta que o próprio texto responde

- **Padrão:** “O resultado? …”, “A resposta? …”, “O segredo? …”, “Mas afinal, o que é…?”, “Já se perguntou por que…?”, “E por que isso importa?”, “E o melhor: …”, “Mas não para por aí.”
- **Por que chama atenção:** o texto pergunta e responde a si mesmo para criar suspense onde não há; em série, o leitor enxerga o roteiro de copy de rede social.
- **Em vez disso:** diga o resultado na mesma frase que a causa; troque a pergunta de seção por afirmação ou por subtítulo informativo.
- **Exemplo:** ✗ Trocamos as lâmpadas do galpão por LED. O resultado? Uma conta de luz 30% menor. → ✓ Trocamos as lâmpadas do galpão por LED, e a conta de luz caiu 30%.
- **Aceitável quando:** a pergunta é a do leitor real (FAQ), ou abre uma vez um texto de opinião.
- **Regra do verificador:** `pt.structures.staged-reveal`

### Gerúndio de comentário no fim

- **Padrão:** “…, garantindo mais segurança”, “…, proporcionando uma experiência única”, “…, contribuindo para um futuro mais sustentável”, “…, reforçando o compromisso com…”, “…, evidenciando a importância de…”, “…, consolidando-se como referência”
- **Por que chama atenção:** a oração reduzida no fim pendura um julgamento vago no fato e quase sempre exagera o alcance dele; é uma das marcas mais frequentes do português gerado.
- **Em vez disso:** corte o comentário ou transforme-o em frase própria, com sujeito e verbo, se trouxer informação.
- **Exemplo:** ✗ A prefeitura instalou 40 bebedouros na orla, reforçando seu compromisso com o bem-estar da população. → ✓ A prefeitura instalou 40 bebedouros na orla.
- **Aceitável quando:** o gerúndio indica modo ou simultaneidade (“saiu correndo”, “respondeu sorrindo”).
- **Regra do verificador:** `pt.structures.gerund-tail`

### Verbo-suporte e nominalização

- **Padrão:** “realizar a análise de”, “efetuar o pagamento”, “fazer a implementação”, “promover a melhoria de”, “proceder à verificação” (pt-PT), “realizar o login”, “a realização de”, “a utilização de”
- **Por que chama atenção:** troca um verbo simples por verbo genérico mais substantivo e alonga a frase sem acrescentar nada.
- **Em vez disso:** use o verbo do substantivo: analisar, pagar, implementar, melhorar, verificar, entrar.
- **Exemplo:** ✗ Após a realização do cadastro, efetue o pagamento da primeira parcela. → ✓ Depois de se cadastrar, pague a primeira parcela.
- **Aceitável quando:** o substantivo é o assunto da frase (“a análise levou dois meses”) ou a área usa a forma consagrada (“lavrar uma escritura”).
- **Regra do verificador:** `pt.structures.support-verb`

### Impessoal e passiva em excesso

- **Padrão:** “É possível perceber que”, “Pode-se observar que”, “Observa-se que”, “Nota-se que”, “Foi realizada uma pesquisa”, “São oferecidos diversos benefícios”, “É feita a análise”
- **Por que chama atenção:** esconde quem faz o quê e põe moldura de laudo em frases simples; o leitor tem de procurar o agente.
- **Em vez disso:** ponha o sujeito real na frente. Sem sujeito conhecido, a passiva fica, mas uma por parágrafo basta.
- **Exemplo:** ✗ Foi realizada uma pesquisa com os clientes, e observou-se que 70% preferem pagar com boleto. → ✓ Numa pesquisa com clientes, 70% disseram preferir o boleto.
- **Aceitável quando:** texto científico em que o agente não importa (“as amostras foram centrifugadas”).
- **Regra do verificador:** `pt.structures.impersonal-frame`

### Quando se trata de

- **Padrão:** “Quando se trata de X”, “Quando o assunto é X”, “Em se tratando de X”, “No que diz respeito a X”, “No que se refere a X”
- **Por que chama atenção:** abre a frase com uma moldura de tópico decalcada de “when it comes to”, e o modelo a repete a cada parágrafo.
- **Em vez disso:** comece pelo próprio tópico, como sujeito.
- **Exemplo:** ✗ Quando se trata de segurança, o modelo novo tem seis airbags. → ✓ O modelo novo tem seis airbags.
- **Aceitável quando:** marca a troca de assunto num texto longo.
- **Regra do verificador:** `pt.structures.when-it-comes`

### Decalques de verbo do inglês

- **Padrão:** “aplicar para uma vaga” (candidatar-se a), “endereçar um problema” (tratar, resolver), “suportar a equipe” (apoiar), “realizar que” (perceber, dar-se conta), “eventualmente” no sentido de “com o tempo” ou “por fim” (eventually), “assumir que” (supor), “atualmente” no sentido de “na verdade” (actually), “performar” (ter desempenho), “reportar” no sentido de relatar
- **Por que chama atenção:** são falsos cognatos herdados do inglês. Em português, “eventualmente” quer dizer “possivelmente, de vez em quando”, e “realizar” quer dizer “fazer, concretizar”; o leitor atento lê outro sentido.
- **Em vez disso:** use o verbo português do sentido pretendido.
- **Exemplo:** ✗ Eventualmente, a equipe realizou que precisava endereçar o problema do estoque. → ✓ Com o tempo, a equipe percebeu que precisava resolver o problema do estoque.
- **Aceitável quando:** “suportar” no sentido técnico de compatibilidade (“suporta Python 3.12”), já corrente na documentação brasileira; “assumir” no sentido de tomar para si (“assumir a culpa”); “eventualmente” no sentido português.
- **Regra do verificador:** `pt.structures.verb-calques`

### Falsos amigos de substantivo e adjetivo

- **Padrão:** “compreensivo” por abrangente (comprehensive), “audiência” por público (audience), “mandatório” por obrigatório, “randômico” por aleatório, “providenciar” por fornecer (provide), “sensível” por sensato (sensible), “excitante” por empolgante, “massivo” por enorme, “no final do dia” por afinal (at the end of the day)
- **Por que chama atenção:** a palavra existe em português, mas com outro sentido ou outro registro; denuncia tradução literal.
- **Em vez disso:** escolha o termo português do sentido certo.
- **Exemplo:** ✗ Preparamos um relatório compreensivo para a nossa audiência. → ✓ Preparamos um relatório completo para o nosso público.
- **Aceitável quando:** “audiência” na medição de TV ou no tribunal; “randômico” no jargão de computação, se o autor o usa.
- **Regra do verificador:** `pt.structures.false-friends`

### Possessivos e pronomes sujeito em excesso

- **Padrão:** “Digite sua senha e clique em seu nome”, “Ele lavou suas mãos”, “Nós acreditamos que nós podemos…”, “Você pode… Você também pode…”, “seu/sua” em quase toda frase
- **Por que chama atenção:** o português omite o possessivo quando o dono é óbvio e o sujeito quando o verbo já o indica; a repetição vem de “your”, “you” e “we”.
- **Em vez disso:** corte o possessivo que o contexto já dá e o pronome que a conjugação já marca.
- **Exemplo:** ✗ Você pode alterar sua foto de perfil em suas configurações. → ✓ Você pode trocar a foto de perfil nas configurações.
- **Aceitável quando:** o possessivo desfaz ambiguidade (“pegou o carro dela, não o seu”) ou o pronome marca contraste (“eu pago, você escolhe”).

### Gerundismo e futuro com “irá” (pt-BR)

- **Padrão:** “vou estar enviando”, “vamos estar analisando”, “ele vai estar retornando”, “pode estar verificando”; “irá receber”, “o sistema irá gerar”, “iremos analisar” em frase após frase
- **Por que chama atenção:** o gerundismo é o futuro de telemarketing, criticado há décadas no Brasil; “irá + infinitivo” traduz “will” de forma mecânica. Na fala se usa “vai + infinitivo”; no texto formal, o futuro simples.
- **Em vez disso:** “vou enviar”, “vamos analisar”, “ele retorna amanhã”; “você recebe”, “o sistema gera”, ou “receberá” em registro formal.
- **Exemplo:** ✗ Vamos estar encaminhando o seu pedido, e você irá receber a resposta por e-mail. → ✓ Vamos encaminhar o seu pedido, e você recebe a resposta por e-mail.
- **Aceitável quando:** a ação vai estar em curso num momento futuro (“amanhã às 10h vou estar dando aula”), ou é um “irá” isolado, que é correto.
- **Regra do verificador:** `pt.structures.gerundismo`, `pt.structures.ira-future`

<a id="rhythm"></a>

## Ritmo

### Frases do mesmo tamanho

- **Padrão:** parágrafos em que todas as frases têm entre 15 e 25 palavras e o mesmo desenho: sujeito, verbo, complemento, oração no fim
- **Por que chama atenção:** a prosa humana alterna frases curtas e longas; a regularidade cansa e soa a texto montado.
- **Em vez disso:** varie. Junte duas frases curtas, quebre uma longa, deixe uma frase de quatro palavras quando o conteúdo pedir.
- **Exemplo:** ✗ O evento reuniu 300 pessoas no auditório da universidade. As palestras trataram de inovação no setor agrícola. Os participantes elogiaram a organização dos debates. → ✓ O evento reuniu 300 pessoas no auditório da universidade para discutir inovação no setor agrícola. Os participantes elogiaram a organização.
- **Aceitável quando:** instruções passo a passo, em que a regularidade ajuda.
- **Regra do verificador:** `pt.rhythm.uniform-sentences`

### Parágrafos simétricos

- **Padrão:** todos os parágrafos com três ou quatro frases, cada um aberto por frase-tópico e fechado por avaliação; seções com o mesmo número de parágrafos e de itens
- **Por que chama atenção:** quem escreve dá mais espaço ao que importa; a simetria mostra que o molde veio antes do conteúdo.
- **Em vez disso:** deixe o tamanho seguir o assunto: um parágrafo de uma frase, outro de seis.
- **Exemplo:** ✗ três parágrafos de quatro frases, cada um terminando com “…, o que faz toda a diferença.” → ✓ um parágrafo longo com o argumento principal e um curto com a exceção
- **Regra do verificador:** `pt.rhythm.uniform-paragraphs`

### Moral no fim do parágrafo

- **Padrão:** “…, e isso faz toda a diferença.”, “Afinal, …”, “E isso é só o começo.”, “Porque, no fim, o que importa é…”, “Isso mostra como…”
- **Por que chama atenção:** cada parágrafo termina explicando ao leitor o que ele acabou de ler.
- **Em vez disso:** termine o parágrafo na informação e confie no leitor.
- **Exemplo:** ✗ A padaria passou a abrir às 6h. Agora os clientes tomam café antes do trabalho. E isso faz toda a diferença. → ✓ A padaria passou a abrir às 6h, e agora os clientes tomam café antes do trabalho.
- **Aceitável quando:** no fim de um texto de opinião, uma vez, com uma ideia que ainda não tinha aparecido.
- **Regra do verificador:** `pt.rhythm.moral-tail`

### Aberturas repetidas

- **Padrão:** frases ou parágrafos seguidos que começam com a mesma palavra ou o mesmo conector (“Além disso… Além disso…”, “Isso… Isso…”, “A empresa… A empresa…”, “Você… Você…”)
- **Por que chama atenção:** o modelo repete o arranque que funcionou na frase anterior; lido em sequência, vira ladainha.
- **Em vez disso:** comece pelo elemento mais informativo de cada frase; troque o sujeito repetido por pronome ou por sujeito oculto.
- **Exemplo:** ✗ A empresa cresceu 20%. A empresa contratou 15 pessoas. A empresa abriu uma filial em Natal. → ✓ A empresa cresceu 20%, contratou 15 pessoas e abriu uma filial em Natal.
- **Aceitável quando:** a anáfora é recurso deliberado de discurso ou de poema.
- **Regra do verificador:** `pt.rhythm.repeated-openers`

### Frase de efeito curta

- **Padrão:** frase de uma a três palavras depois de uma longa: “Simples assim.”, “Ponto.”, “Sem rodeios.”, “E funciona.”, “Pense nisso.”
- **Por que chama atenção:** o golpe aparece em todo parágrafo e perde o efeito; é tique de post de rede social.
- **Em vez disso:** no máximo uma vez por texto, e só se a frase curta disser algo.
- **Exemplo:** ✗ Organizamos as notas fiscais por cliente, com busca por CNPJ. Simples assim. → ✓ Organizamos as notas fiscais por cliente, com busca por CNPJ.
- **Regra do verificador:** `pt.rhythm.punchline`

### Palavra-chave martelada

- **Padrão:** o mesmo termo de busca em quase todas as frases (“marketing digital” seis vezes em dois parágrafos), sem pronome nem forma curta
- **Por que chama atenção:** é marca de texto escrito para buscador, e o modelo aprendeu com milhões deles.
- **Em vez disso:** depois da primeira menção, use pronome, sujeito oculto ou uma forma curta (“a estratégia”, “o tema”).
- **Exemplo:** ✗ O marketing digital ajuda pequenas lojas. Com o marketing digital, a loja aparece nas buscas. Investir em marketing digital custa pouco. → ✓ O marketing digital ajuda pequenas lojas a aparecer nas buscas, e custa pouco.
- **Aceitável quando:** em texto técnico, o termo exato precisa se repetir para não haver ambiguidade.

<a id="punctuation"></a>

## Pontuação

### Travessão à inglesa

- **Padrão:** travessão colado às palavras (“atrasou—de novo—por falta de peças”), travessão em quase toda frase, travessão no lugar de dois-pontos ou de vírgula, hífen solto fazendo papel de travessão (“o prazo - e o custo - subiram”)
- **Por que chama atenção:** o travessão existe em português, mas com espaço dos dois lados e uso contido (incisos, diálogo); o travessão colado e frequente é hábito do inglês.
- **Em vez disso:** vírgula, parênteses ou dois-pontos. Quando o inciso pede travessão, ponha espaço antes e depois (“o prazo — ao contrário do custo — caiu”); em Portugal também se usa a meia-risca com espaços (“o prazo – ao contrário do custo – caiu”).
- **Exemplo:** ✗ A entrega atrasou—de novo—por falta de peças. → ✓ A entrega atrasou de novo por falta de peças.
- **Aceitável quando:** o travessão abre fala de personagem ou marca um inciso, com espaços, uma ou duas vezes por página.
- **Regra do verificador:** `pt.punctuation.unspaced-dash`, `pt.punctuation.dash-habit`

### Dois-pontos de suspense

- **Padrão:** “O segredo: consistência.”, “O motivo: …”, “Resultado: …”, “A conclusão é simples: …”, dois-pontos em quase toda frase
- **Por que chama atenção:** cria uma pausa de anúncio antes de algo banal; em série, o texto parece sequência de slides.
- **Em vez disso:** escreva a frase com verbo (“O segredo é a consistência.”) ou corte a preparação.
- **Exemplo:** ✗ A safra caiu 12%. O motivo: a falta de chuva. → ✓ A safra caiu 12% por falta de chuva.
- **Aceitável quando:** antes de enumeração, citação, explicação ou exemplo, que é o uso normal.

### Maiúscula depois de dois-pontos

- **Padrão:** “Atenção: Os prazos mudaram”, “Dica: Use o filtro”, “Resultado: Mais vendas”
- **Por que chama atenção:** em português, depois de dois-pontos vem minúscula, salvo nome próprio, citação ou início de fala; a maiúscula vem do inglês.
- **Em vez disso:** minúscula depois dos dois-pontos.
- **Exemplo:** ✗ Importante: Os boletos vencem no dia 10. → ✓ Importante: os boletos vencem no dia 10.
- **Aceitável quando:** vem nome próprio ou citação direta, ou o documento adota maiúscula no início de cada item de lista.
- **Regra do verificador:** `pt.punctuation.colon-capital`

### Exclamações em série

- **Padrão:** “Incrível!”, “Vamos lá!”, “Não perca!”, “Confira!”, uma exclamação por parágrafo, “!!”
- **Por que chama atenção:** entusiasmo fabricado; em texto profissional, uma exclamação por texto já é muito.
- **Em vez disso:** tire a exclamação e deixe o conteúdo convencer.
- **Exemplo:** ✗ As inscrições estão abertas! Garanta já a sua vaga! → ✓ As inscrições estão abertas.
- **Aceitável quando:** cumprimento ou agradecimento em mensagem informal (“Obrigada!”) e fala de personagem.
- **Regra do verificador:** `pt.punctuation.exclamations`

### Reticências de suspense

- **Padrão:** “E então…”, “Mas há um porém…”, “Mas nem tudo foram flores…”, reticências no fim de títulos e de frases afirmativas
- **Por que chama atenção:** pausa dramática sem drama; em texto informativo, sugere um mistério que não existe.
- **Em vez disso:** termine a frase com ponto e diga o que aconteceu.
- **Exemplo:** ✗ Mas nem tudo foram flores… o fornecedor atrasou a entrega. → ✓ O fornecedor, porém, atrasou a entrega.
- **Aceitável quando:** fala interrompida em diálogo, ou “(…)” marcando corte em citação.
- **Regra do verificador:** `pt.punctuation.ellipsis-suspense`

### Vírgula antes do “e” final

- **Padrão:** “maçãs, peras, e uvas”, “rápido, seguro, e barato”, vírgula antes do último item de uma enumeração simples
- **Por que chama atenção:** é a vírgula serial do inglês; em português, numa enumeração simples, o “e” já separa o último item.
- **Em vez disso:** tire a vírgula antes do “e” final.
- **Exemplo:** ✗ O kit traz caneca, caderno, e caneta. → ✓ O kit traz caneca, caderno e caneta.
- **Aceitável quando:** o “e” liga orações com sujeitos diferentes (“Ana pagou, e o irmão reclamou”) ou há polissíndeto intencional (“e chora, e ri, e grita”).
- **Regra do verificador:** `pt.punctuation.serial-comma`

### Ponto e vírgula decorativo

- **Padrão:** ponto e vírgula em texto curto e informal entre frases que pediam ponto (“O app é leve; funciona bem; e é grátis.”), ponto e vírgula antes de “no entanto” em toda frase
- **Por que chama atenção:** fora de enumerações longas e de textos técnicos, o ponto e vírgula é raro no português corrente; o modelo o usa para parecer elaborado.
- **Em vez disso:** ponto ou vírgula.
- **Exemplo:** ✗ A reunião foi curta; no entanto, foi produtiva. → ✓ A reunião foi curta, mas produtiva.
- **Aceitável quando:** separa itens de enumeração que já têm vírgulas, ou alíneas de texto normativo.

### Números, datas, moedas e ordinais em formato inglês

- **Padrão:** “3.5 milhões”, “1,200 clientes”, “$50”, “€20” com o símbolo antes em pt-PT, “novembro 30”, “10:00 AM”, “1°” com o sinal de grau no lugar do indicador ordinal
- **Por que chama atenção:** o português usa vírgula decimal e ponto (ou espaço, em pt-PT) para milhar, a ordem é dia, mês, ano, e o ordinal leva “º” ou “ª”, não o sinal de grau.
- **Em vez disso:** “3,5 milhões”, “1.200 clientes” (em pt-PT também “1200” ou “1 200”), “R$ 50,00” ou “US$ 50”, “20 €” ou “20 euros”, “30 de novembro”, “10h” ou “10:00”, “1º” (pt-BR) ou “1.º” (pt-PT).
- **Exemplo:** ✗ O faturamento chegou a R$3.5 milhões em novembro 30. → ✓ O faturamento chegou a R$ 3,5 milhões em 30 de novembro.
- **Aceitável quando:** o dado está dentro de código, planilha exportada ou citação literal.
- **Regra do verificador:** `pt.punctuation.english-numbers`

<a id="register"></a>

## Registro e formalidade

### Tratamento misturado

- **Padrão:** “você” com “teu/tua/te” no mesmo texto formal; imperativo de “você” com imperativo de “tu” (“Baixe o app e depois clica em Entrar”); “o senhor” no primeiro parágrafo e “você” no segundo; “vocês” e “vós” juntos
- **Por que chama atenção:** quem escreve para um público escolhe um tratamento e o mantém; a mistura num texto revisado denuncia montagem.
- **Em vez disso:** escolha o tratamento pelo público e pela variante e mantenha-o em pronomes, possessivos e verbos.
- **Exemplo:** ✗ Você pode cancelar quando quiser; basta acessares a tua conta. → ✓ Você pode cancelar quando quiser; basta acessar a sua conta.
- **Aceitável quando:** em pt-BR informal, “você” com “te” (“você sabe que eu te ajudo”) é normal na fala e em mensagens; não corrija em diálogo nem em texto coloquial.
- **Regra do verificador:** `pt.register.address-mix`

### Burocratês

- **Padrão:** “o mesmo/a mesma” como pronome (“verifique se o mesmo está parado”), “a nível de”, “no que tange a”, “no que concerne a”, “haja vista”, “face ao exposto”, “venho por meio deste”, “segue em anexo”, “conforme supracitado”, “efetuar”, “proceder a”
- **Por que chama atenção:** é registro de ofício aplicado a qualquer texto; o modelo recorre a ele quando quer parecer formal.
- **Em vez disso:** pronome comum (ele, ela, isso), “sobre”, “em relação a”, “por isso”, “anexo”, verbo simples.
- **Exemplo:** ✗ Recebemos o seu currículo e informamos que o mesmo será analisado a nível de diretoria. → ✓ Recebemos o seu currículo, e a diretoria vai analisá-lo.
- **Aceitável quando:** ofício, petição ou ata, se o destinatário espera esse registro; “ao nível de” no sentido literal (“ao nível do mar”).
- **Regra do verificador:** `pt.register.bureaucratese`

### Corporativês

- **Padrão:** “agregar valor”, “entregar resultados”, “soluções inovadoras”, “foco no cliente”, “sinergia”, “alinhamento estratégico”, “stakeholders”, “mindset”, “ressignificar”, “protagonismo”, “engajamento”
- **Por que chama atenção:** jargão de apresentação espalhado em textos que não são de empresa; muitas abstrações e quase nenhum substantivo concreto.
- **Em vez disso:** diga o que a equipe faz e para quem, com os verbos e números que o texto tem.
- **Exemplo:** ✗ Nossa missão é agregar valor aos hospitais por meio de soluções inovadoras em folha de pagamento. → ✓ Fazemos software de folha de pagamento para hospitais.
- **Aceitável quando:** o texto é interno, para quem usa esses termos com sentido preciso, ou o autor os usa na própria voz.
- **Regra do verificador:** `pt.register.corporate`

### Hype e autoajuda

- **Padrão:** “revolucionário”, “o melhor do mercado”, “nunca foi tão fácil”, “que vai mudar a sua vida”, “imperdível”, “sem igual”, “resultados extraordinários”; e o tom de coach: “Saia da sua zona de conforto”, “Acredite no seu potencial”, “O sucesso é uma jornada, não um destino”, “Lembre-se:”
- **Por que chama atenção:** afirma o máximo sem prova, ou dá um conselho motivacional que ninguém pediu; o leitor desconta tudo o que vem depois.
- **Em vez disso:** troque o superlativo pelo fato que o texto já tem (prazo, preço, número de clientes) ou baixe o tom; corte a frase motivacional.
- **Exemplo:** ✗ Um método revolucionário que vai mudar a sua relação com o dinheiro: quatro planilhas para organizar as contas do mês. → ✓ Um método para organizar as contas do mês em quatro planilhas.
- **Aceitável quando:** é citação de cliente ou de crítico, com autoria, ou peça publicitária em que o cliente pediu esse tom.
- **Regra do verificador:** `pt.register.hype`, `pt.register.coach`

### Servilismo

- **Padrão:** “Ficamos muito felizes com o seu contato”, “Agradecemos imensamente”, “Lamentamos profundamente qualquer inconveniente”, “Sua satisfação é nossa prioridade”, “Estamos à inteira disposição”, “Seu feedback é muito valioso para nós”, “Entendemos perfeitamente a sua frustração”
- **Por que chama atenção:** a cortesia vem em camadas e antes da informação; o cliente lê três frases até saber o que aconteceu.
- **Em vez disso:** um agradecimento ou pedido de desculpas curto, depois a informação e o próximo passo.
- **Exemplo:** ✗ Agradecemos imensamente o seu contato e lamentamos profundamente o ocorrido. → ✓ Obrigado pelo contato, e desculpe o transtorno.
- **Aceitável quando:** a falha foi grave e o cliente precisa de um pedido de desculpas explícito; aí, uma frase sincera e específica.
- **Regra do verificador:** `pt.register.servility`

### Ressalvas empilhadas

- **Padrão:** “pode potencialmente”, “talvez possa”, “de certa forma, em alguma medida”, “geralmente tende a”, “é possível que possa haver”, “pode, eventualmente, vir a”
- **Por que chama atenção:** duas ou três ressalvas na mesma afirmação; o leitor não sabe o que o autor afirma.
- **Em vez disso:** uma ressalva só, no grau que o autor quer. Se o original tem dúvida, a dúvida fica.
- **Exemplo:** ✗ O novo horário pode potencialmente reduzir, em alguma medida, as filas. → ✓ O novo horário pode reduzir as filas.
- **Aceitável quando:** a incerteza tem duas fontes que precisam ser ditas (“os dados são preliminares e a amostra é pequena”).
- **Regra do verificador:** `pt.register.hedge-stack`

### Falso equilíbrio

- **Padrão:** “Há quem defenda X, e há quem prefira Y”, “Ambos os lados têm argumentos válidos”, “Não existe resposta certa”, “Cada caso é um caso”, “Tudo depende do contexto”, “Há prós e contras”
- **Por que chama atenção:** o modelo evita posição mesmo em texto de opinião ou quando o pedido era uma recomendação.
- **Em vez disso:** mantenha a posição que o autor tomou no resto do texto. Se ele não tomou, não invente uma: deixe os fatos de cada lado, sem a fórmula.
- **Exemplo:** ✗ Há quem prefira o plano anual, 15% mais barato, e há quem prefira o mensal, que pode ser cancelado a qualquer momento; ambos têm vantagens. → ✓ O plano anual sai 15% mais barato. O mensal pode ser cancelado a qualquer momento.
- **Aceitável quando:** o texto é um comparativo neutro por encomenda, como um parecer técnico.
- **Regra do verificador:** `pt.register.false-balance`

<a id="quotes"></a>

## Aspas

As duas normas usam aspas diferentes, mas o mesmo critério de pontuação: o sinal fica dentro das aspas quando pertence ao trecho citado.

| Convenção | pt-BR | pt-PT (e, em geral, países africanos e Timor-Leste) |
|---|---|---|
| Aspas primárias | “ ” | « » (as “ ” também aparecem, sobretudo na imprensa e na web) |
| Aspas dentro de aspas | ‘ ’ | “ ” dentro de « »; num terceiro nível, ‘ ’ |
| Espaço junto às aspas | nenhum: “texto” | nenhum: «texto» (diferente do francês) |
| Pontuação final | dentro, se pertence à citação (Disse: “Volto já.”); fora, se a citação é parte da frase (Chamou o plano de “ousado”.) | mesmo critério; com frase completa citada, há variação entre jornais |
| Diálogo em ficção | travessão no início da fala | travessão no início da fala |
| Palavra estrangeira, título de obra | itálico | itálico |

### Aspas retas

- **Padrão:** "texto" com as aspas retas da máquina de escrever, ou 'texto' com apóstrofos retos, em texto corrido
- **Por que chama atenção:** é a saída crua de modelo e de teclado sem correção automática; texto editado usa aspas curvas (“ ”) ou angulares (« »).
- **Em vez disso:** troque pelas aspas da variante.
- **Exemplo:** ✗ O cliente chamou o serviço de "impecável". → ✓ O cliente chamou o serviço de “impecável”.
- **Aceitável quando:** dentro de código, JSON, comandos, CSV ou em sistemas que não aceitam aspas curvas.
- **Regra do verificador:** `pt.quotes.straight-quotes`

### Aspas de outra variante ou misturadas

- **Padrão:** « » num texto brasileiro; “ ” e « » alternando no mesmo texto português; aspas simples como primárias (‘assim’) em qualquer variante
- **Por que chama atenção:** quem revisa escolhe um sistema e o mantém; a mistura indica trechos colados de fontes diferentes.
- **Em vez disso:** pt-BR: “ ” e, dentro delas, ‘ ’. pt-PT: « » e, dentro delas, “ ”. Se o veículo português usa “ ” como primárias, siga o veículo sem misturar.
- **Exemplo:** ✗ (pt-BR) “O prazo é «improrrogável»”, disse a diretora. → ✓ “O prazo é ‘improrrogável’”, disse a diretora.
- **Aceitável quando:** o veículo tem norma própria; há jornais portugueses que usam “ ” como primárias.
- **Regra do verificador:** `pt.quotes.curly-vs-angle`

### Pontuação sempre dentro das aspas

- **Padrão:** vírgula e ponto antes de fechar as aspas mesmo quando não pertencem à citação, à americana: chamou o plano de “ousado,” e saiu
- **Por que chama atenção:** em português, a pontuação fica dentro só quando faz parte do trecho citado; a regra americana é decalque.
- **Em vez disso:** pergunte se o sinal pertence à fala citada; se não pertence, vai fora.
- **Exemplo:** ✗ Ela chamou o projeto de “ambicioso,” mas aprovou o orçamento. → ✓ Ela chamou o projeto de “ambicioso”, mas aprovou o orçamento.
- **Aceitável quando:** a citação é uma frase completa e o ponto final é dela (Disse: “Volto amanhã.”).
- **Regra do verificador:** `pt.quotes.comma-inside`

### Aspas de destaque

- **Padrão:** palavras comuns entre aspas para dar ênfase: o “segredo”, uma “experiência” completa, o chamado “novo normal”, aspas em todo termo técnico
- **Por que chama atenção:** o leitor lê ironia onde o autor queria ênfase; em série, o texto parece desconfiar de si mesmo.
- **Em vez disso:** tire as aspas; termo estrangeiro vai em itálico; ironia, se for o caso, uma vez e com contexto.
- **Exemplo:** ✗ Nossa “missão” é oferecer um atendimento “humanizado”. → ✓ Nossa missão é oferecer um atendimento humanizado.
- **Aceitável quando:** a palavra é citada como palavra (o termo “gerundismo”) ou a ironia é intencional.

### Diálogo entre aspas

- **Padrão:** falas de personagem em ficção ou crônica marcadas com aspas à inglesa: “Vamos?”, perguntou ela. “Agora não”, respondeu ele.
- **Por que chama atenção:** a prosa em português marca o diálogo com travessão no início da fala, em parágrafo próprio.
- **Em vez disso:** “— Vamos? — perguntou ela.” e, em novo parágrafo, “— Agora não — respondeu ele.”
- **Exemplo:** ✗ “Já pagou a conta?”, perguntou a mãe. → ✓ — Já pagou a conta? — perguntou a mãe.
- **Aceitável quando:** reportagem que cita fala real (aí as aspas são a norma) ou autor que escolhe aspas por estilo.
- **Regra do verificador:** `pt.quotes.dialogue-quotes`

<a id="variants"></a>

## Variantes regionais

O português tem duas normas escritas de referência, a brasileira e a europeia. Angola, Moçambique, Cabo Verde, Guiné-Bissau, São Tomé e Príncipe e Timor-Leste seguem, em geral, a norma europeia na escrita, com vocabulário próprio que não deve ser tratado como erro (machimbombo, bué, candongueiro). O Acordo Ortográfico de 1990 vale no Brasil e em Portugal; nos países africanos a adoção é desigual (Angola, por exemplo, não o ratificou), e a grafia anterior ainda aparece com frequência.

| Traço | pt-BR | pt-PT |
|---|---|---|
| Aspas | “ ” | « » |
| Consoantes mudas (AO1990) | recepção, percepção, aspecto, contato, fato | receção, perceção, aspeto, contacto, facto |
| Acento antes de m ou n | econômico, gênero, Antônio, fenômeno, bebê | económico, género, António, fenómeno, bebé |
| Outras grafias | conosco, câmera, Moscou, Irã | connosco, câmara, Moscovo, Irão |
| Ação em curso | estou fazendo | estou a fazer |
| Pronome átono | ele me disse, se trata de | ele disse-me, trata-se de |
| Artigo com possessivo | opcional: meu carro, o meu carro | quase obrigatório: o meu carro |
| Pretérito, 1.ª pessoa do plural (-ar) | falamos | falámos (acento facultativo pelo AO1990, mas usual) |
| Tratamento | você (neutro), o senhor/a senhora (formal), tu em algumas regiões | tu (próximo), verbo na 3.ª pessoa sem pronome ou o senhor/a senhora (cortês); “você” pode soar distante |
| 10⁹ | bilhão | mil milhões (bilião é 10¹²) |
| Rua e transporte | ônibus, trem, metrô, pedestre, carteira de motorista | autocarro, comboio, metro, peão, carta de condução |
| Telefone e tela | celular, tela | telemóvel, ecrã |
| Informática | usuário, arquivo, baixar, salvar, mouse, senha, aplicativo | utilizador, ficheiro, descarregar, guardar, rato, palavra-passe, aplicação |
| Trabalho | equipe, registro, faturamento | equipa, registo, faturação |
| Casa e comida | café da manhã, geladeira, banheiro, xícara, sorvete, cardápio | pequeno-almoço, frigorífico, casa de banho, chávena, gelado, ementa |
| Mesma palavra, outro sentido | fato (acontecimento), terno (roupa), rapariga (ofensivo) | facto (acontecimento), fato (roupa), rapariga (moça) |
| Fecho de e-mail | Atenciosamente, Abraços | Com os melhores cumprimentos, Cumprimentos |

### Vocabulário das duas normas no mesmo texto

- **Padrão:** “usuário” e “ecrã” juntos; “celular” num texto com “equipa” e “registo”; “arquivo” e “ficheiro” alternando; “baixar” ou “time” (por equipa) num texto português; “telemóvel” num texto brasileiro
- **Por que chama atenção:** o modelo viu muito mais português do Brasil do que de Portugal e mistura os vocabulários quando o pedido é pt-PT; o contrário também acontece, com menos frequência.
- **Em vez disso:** fixe a variante pelo pedido, pelo público ou pelo próprio texto e uniformize com a tabela acima.
- **Exemplo:** ✗ (pt-PT) Descarregue o ficheiro e abra-o no seu celular. → ✓ Descarregue o ficheiro e abra-o no seu telemóvel.
- **Aceitável quando:** é nome de produto ou de botão que o cliente usa assim, citado como tal.
- **Regra do verificador:** `pt.variants.br-pt-vocabulary`

### Grafia e acentuação cruzadas

- **Padrão:** “econômico” e “facto” no mesmo texto; “receção” ou “fenómeno” num texto brasileiro; “Antônio” num texto português sobre um português; “contato” e “contacto” alternando
- **Por que chama atenção:** acentos e consoantes são as marcas mais visíveis da variante; misturados, mostram que ninguém revisou.
- **Em vez disso:** escolha a grafia da variante e aplique-a no texto todo; o vocabulário ortográfico oficial de cada país resolve as dúvidas.
- **Exemplo:** ✗ (pt-BR) O fenómeno tem impacto econômico. → ✓ O fenômeno tem impacto econômico.
- **Aceitável quando:** nome próprio mantém a grafia da pessoa ou da marca (“António Alves”, português, num texto brasileiro).
- **Regra do verificador:** `pt.variants.br-pt-spelling`

### Grafia anterior ao Acordo

- **Padrão:** pt-PT: “actual”, “acção”, “direcção”, “óptimo”, “projecto”, “Março” com maiúscula; pt-BR: “idéia”, “vôo”, “freqüente”, “lingüiça”, “auto-estima”, “pára” (verbo)
- **Por que chama atenção:** modelos treinados com texto antigo devolvem grafias revogadas, às vezes ao lado das novas no mesmo parágrafo.
- **Em vez disso:** aplique o AO1990: “atual”, “ação”, “direção”, “ótimo”, “projeto”, “março”; “ideia”, “voo”, “frequente”, “linguiça”, “autoestima”, “para”.
- **Exemplo:** ✗ (pt-PT) O projecto entra em vigor a 1 de Março. → ✓ O projeto entra em vigor a 1 de março.
- **Aceitável quando:** o autor ou o veículo rejeita o Acordo (há jornais e autores portugueses que mantêm a grafia antiga), o texto é de um país que não o aplica, ou é citação de texto antigo.
- **Regra do verificador:** `pt.variants.pre-agreement-spelling`

### Gerúndio e “estar a” trocados

- **Padrão:** pt-PT com gerúndio de ação em curso (“estamos trabalhando”, “está carregando”, “fico aguardando”); pt-BR com “estar a + infinitivo” (“estou a pensar”, “está a carregar”)
- **Por que chama atenção:** é a diferença gramatical mais frequente entre as normas, e o leitor de cada país a nota na primeira ocorrência.
- **Em vez disso:** pt-PT: “estamos a trabalhar”, “está a carregar”, “fico a aguardar”; pt-BR: “estamos trabalhando”, “está carregando”.
- **Exemplo:** ✗ (pt-PT) A equipa está analisando o seu pedido. → ✓ A equipa está a analisar o seu pedido.
- **Aceitável quando:** no Alentejo e no Algarve o gerúndio é normal, e em todo Portugal ele aparece com outros auxiliares (“vai fazendo”, “fui andando”).
- **Regra do verificador:** `pt.variants.progressive`

### Pronomes átonos fora do lugar

- **Padrão:** pt-PT com próclise em oração afirmativa sem palavra que a atraia (“Ele me disse”, “Se trata de”, “Nos avise”); texto brasileiro leve com ênclise e mesóclise rígidas (“Disse-me ele”, “enviar-lhe-emos”, “avisar-te-ei”)
- **Por que chama atenção:** em Portugal, a ênclise é a regra na oração afirmativa simples, e a próclise vem com “não”, “já”, “que”, “se” e afins; no Brasil, a próclise domina na escrita corrente e a mesóclise soa pomposa.
- **Em vez disso:** pt-PT: “Ele disse-me”, “Trata-se de”, “Avise-nos”, mas “Não me disse”, “que se trata”. pt-BR: “Ele me disse”, “Isso se resolve amanhã”; em texto formal, não comece a frase com pronome átono (“Envie-me o arquivo”, não “Me envie o arquivo”).
- **Exemplo:** ✗ (pt-PT) Se tiver dúvidas, nos contacte. → ✓ Se tiver dúvidas, contacte-nos.
- **Aceitável quando:** pt-BR informal começa frase com pronome (“Me liga amanhã”), o que é normal em mensagem e diálogo.
- **Regra do verificador:** `pt.variants.pt-proclisis`, `pt.variants.br-mesoclisis`

### Tratamento que não combina com a variante

- **Padrão:** “você” em atendimento ou carta formal portuguesa (“Você pode pagar na loja”); “tu” com conjugação de segunda pessoa num texto brasileiro para público nacional (“tu podes”, “descobre já”); “vós” em texto atual
- **Por que chama atenção:** em Portugal, “você” dirigido a um cliente pode soar seco; no Brasil, o “tu” conjugado soa português ou regional.
- **Em vez disso:** pt-PT cortês: verbo na 3.ª pessoa sem pronome (“Pode pagar na loja”), “o senhor/a senhora” ou o nome; pt-PT informal de marca jovem: “tu” (“Descobre já”). pt-BR: “você” e o imperativo correspondente (“Descubra”).
- **Exemplo:** ✗ (pt-PT) Você receberá a fatura por e-mail. → ✓ Receberá a fatura por e-mail.
- **Aceitável quando:** o texto brasileiro vem de região que usa “tu” (Rio Grande do Sul, parte do Norte e do Nordeste) e o autor escreve assim.

### Artigo antes do possessivo

- **Padrão:** texto português sem artigo antes de possessivo (“Confirme seu e-mail”, “Altere sua palavra-passe”, “Seus dados foram guardados”)
- **Por que chama atenção:** em pt-PT o artigo é quase obrigatório (“o seu e-mail”); a falta dele é traço brasileiro.
- **Em vez disso:** pt-PT: “Confirme o seu e-mail”. Em pt-BR as duas formas são corretas; não acrescente artigos por sistema.
- **Exemplo:** ✗ (pt-PT) Atualize seus dados na área de cliente. → ✓ Atualize os seus dados na área de cliente.
- **Aceitável quando:** vocativos e fórmulas fixas (“Meu caro”, “Minha senhora”).
- **Regra do verificador:** `pt.variants.possessive-article`

### Bilhão em texto português

- **Padrão:** “bilhão”, “bilhões”, “trilhão” num texto pt-PT; “bilião” usado como 10⁹
- **Por que chama atenção:** em Portugal, 10⁹ é “mil milhões” e “bilião” é 10¹²; o “bilhão” brasileiro soa estrangeiro, e trocá-lo por “bilião” multiplica o valor por mil.
- **Em vez disso:** pt-PT: “3 mil milhões de euros”; pt-BR: “3 bilhões de reais”. Verifique o valor no original antes de mexer na palavra.
- **Exemplo:** ✗ (pt-PT) O fundo gere 3 bilhões de euros. → ✓ O fundo gere 3 mil milhões de euros.
- **Aceitável quando:** o texto é brasileiro, ou reproduz entre aspas um valor de fonte brasileira.
- **Regra do verificador:** `pt.variants.bilhao-pt`

<a id="formatting"></a>

## Formatação

### Negrito espalhado

- **Padrão:** várias palavras em negrito por parágrafo, frases inteiras em negrito, o nome do produto em negrito a cada menção
- **Por que chama atenção:** quando tudo é destaque, nada é; o leitor pula de negrito em negrito e perde o fio.
- **Em vez disso:** nenhum negrito em texto corrido curto; em documento longo, só no termo definido pela primeira vez ou num aviso que o leitor não pode perder.
- **Exemplo:** ✗ O **prazo final** para **envio dos documentos** é **10 de julho**. → ✓ O prazo para enviar os documentos termina em 10 de julho.
- **Aceitável quando:** manual ou documentação que marca nomes de botões e campos da interface.
- **Regra do verificador:** `pt.formatting.bold-sprinkle`

### Rótulo em negrito em cada item

- **Padrão:** listas em que todo item começa com rótulo em negrito e dois-pontos: “**Praticidade:** …”, “**Economia:** …”, “**Segurança:** …”
- **Por que chama atenção:** é o molde de resposta de assistente, e o rótulo repete o que a frase diz.
- **Em vez disso:** escreva a frase com o conteúdo, em prosa ou em lista simples.
- **Exemplo:** ✗ **Economia:** a assinatura custa R$ 19 por mês, metade do preço avulso. → ✓ A assinatura custa R$ 19 por mês, metade do preço avulso.
- **Aceitável quando:** glossários, fichas técnicas e listas de consulta em que o leitor procura pelo rótulo.
- **Regra do verificador:** `pt.formatting.bold-lead-list`

### Emojis como marcadores

- **Padrão:** ✅, 🚀, 💡, 👉, 🔥, 📌, ✨ no início de linhas ou de títulos; um emoji no fim de cada frase de um post
- **Por que chama atenção:** é a decoração padrão de post gerado; em e-mail e documento, tira a seriedade.
- **Em vez disso:** marcador simples ou prosa. Emoji só se o autor usa e o canal pede, e então um ou dois.
- **Exemplo:** ✗ 🚀 Lançamento: 🔥 desconto de 20% até domingo! → ✓ Lançamento com 20% de desconto até domingo.
- **Aceitável quando:** mensagens informais e posts de quem já escreve assim.
- **Regra do verificador:** `pt.formatting.emoji-bullets`, `pt.formatting.emoji`

### Títulos em texto curto

- **Padrão:** “## Introdução”, “## Conclusão”, “### Principais benefícios” numa resposta de 200 palavras, num e-mail ou numa mensagem; separadores (---) em texto que vai para aplicativo de mensagens ou e-mail
- **Por que chama atenção:** a estrutura de documento não cabe no gênero, e o markdown nem sempre é renderizado, então o leitor vê os “#”.
- **Em vez disso:** em e-mail e mensagem, parágrafos; em artigo, subtítulos informativos e só quando o texto é longo.
- **Exemplo:** ✗ ## Introdução / Olá, Marina, segue o orçamento. → ✓ Olá, Marina, segue o orçamento.
- **Aceitável quando:** documentação, relatório e artigo longo.

### Maiúsculas à inglesa

- **Padrão:** títulos com todas as palavras em maiúscula (“Como Montar Uma Horta Em Casa Em 5 Passos”); meses, dias da semana, idiomas e gentílicos com maiúscula no meio da frase (“Segunda-Feira”, “Março”, “Português”, “os Brasileiros”)
- **Por que chama atenção:** em português, título leva maiúscula só na primeira palavra e nos nomes próprios, e meses, dias, idiomas e gentílicos se escrevem com minúscula.
- **Em vez disso:** “Como montar uma horta em casa em 5 passos”; “segunda-feira”, “março”, “português”, “os brasileiros”.
- **Exemplo:** ✗ Novas Regras Para O Estacionamento Do Prédio → ✓ Novas regras para o estacionamento do prédio
- **Aceitável quando:** títulos de obras (o Acordo admite maiúscula nas palavras principais, como em “Memórias Póstumas de Brás Cubas”), nomes de instituições, eventos e leis.
- **Regra do verificador:** `pt.formatting.title-case`

### Lista no lugar de prosa

- **Padrão:** raciocínio, história ou argumento quebrado em marcadores; cada marcador uma frase completa com ponto; lista de um item só
- **Por que chama atenção:** a lista corta as ligações (porque, mas, então) que fazem o argumento, e o texto vira apresentação de slides.
- **Em vez disso:** prosa quando há causa, contraste ou sequência; lista só para itens paralelos que o leitor vai consultar (passos, requisitos, materiais).
- **Exemplo:** ✗ • O fornecedor atrasou. • Por isso, a obra parou. • Então, o prazo mudou. → ✓ O fornecedor atrasou, a obra parou e o prazo mudou.
- **Aceitável quando:** instruções passo a passo, checklists e especificações.

### Resumo no fim

- **Padrão:** seção final “Conclusão”, “Resumo”, “Principais pontos”, “TL;DR”, ou parágrafo que lista de novo o que o texto acabou de dizer
- **Por que chama atenção:** num texto curto, o leitor ainda lembra do que leu, e o resumo vira enchimento.
- **Em vez disso:** corte; se o texto é longo e o resumo ajuda, ponha-o no começo.
- **Exemplo:** ✗ (depois de três parágrafos) Resumindo: preço menor, entrega mais rápida e suporte melhor. → ✓ (corte)
- **Aceitável quando:** relatório ou documento longo com sumário executivo.
- **Regra do verificador:** `pt.formatting.closing-heading`

### Hashtags e chamadas empilhadas

- **Padrão:** cinco ou mais hashtags no fim do post (#inovação #liderança #sucesso #gratidão #carreira), “Comenta aqui embaixo! 👇”, “Salve este post”, “Marque um amigo”
- **Por que chama atenção:** é fórmula genérica para atrair comentários; o post parece escrito para o algoritmo, não para quem lê.
- **Em vez disso:** uma ou duas hashtags específicas, se o autor usa, e uma pergunta real no lugar do pedido de comentário.
- **Exemplo:** ✗ E você, o que acha? Comenta aqui! 👇 #liderança #gestão #sucesso #inovação #carreira → ✓ O que você acha?
- **Aceitável quando:** o perfil é de marca e segue uma regra de hashtags definida.
- **Regra do verificador:** `pt.formatting.hashtag-stack`, `pt.formatting.engagement-cta`
