import { B, E, atStart, words } from '../text';
import type { LanguagePack } from '../types';

/**
 * Portuguese. Catalogue: skills/plainvoice-pt/tells.md.
 * Weights: 3 = near-certain machine habit, 2 = clear tell, 1 = weak alone (often with minCount).
 * pt-BR and pt-PT conventions are handled by mix rules; pt-AO and pt-MZ follow the European side.
 */
const PT_SIDE = ['pt-PT', 'pt-AO', 'pt-MZ'];
const GERUND = '\\p{L}{2,}(?:ando|endo|indo)';

const pt: LanguagePack = {
  code: 'pt',
  name: 'Português',
  englishName: 'Portuguese',
  variants: ['pt-BR', 'pt-PT', 'pt-AO', 'pt-MZ'],
  units: 'words',
  abbreviations: [
    'sr', 'sra', 'srs', 'srta', 'dr', 'dra', 'drs', 'prof', 'profa', 'pág', 'págs', 'ex', 'exmo', 'exma', 'eng', 'av', 'n.º', 'nº',
    'cia', 'ltda', 'tel', 'obs', 'séc', 'cap', 'art', 'arts', 'fl', 'fls', 'depto', 'aprox',
  ],
  detect: {
    stopwords: ['o', 'a', 'os', 'as', 'do', 'da', 'dos', 'das', 'que', 'e', 'em', 'no', 'na', 'um', 'uma', 'para', 'com', 'não', 'por', 'mais', 'se', 'é', 'como', 'mas', 'foi', 'ao', 'ele', 'à', 'seu', 'sua', 'ou', 'quando', 'muito', 'já', 'também', 'só', 'pelo', 'pela', 'até', 'isso', 'você', 'está', 'são', 'ser', 'tem'],
    hints: /ção|ções|[ãõ]|lh|nh/u,
  },
  rules: [
    // ── phrases ──────────────────────────────────────────────────────────────
    {
      id: 'pt.phrases.opening-epoch',
      category: 'phrases',
      weight: 3,
      message: 'Abertura de época que não informa nada; comece pelo fato ou pelo dado.',
      patterns: [
        words([
          'no mundo atual', 'nos dias de hoje', 'na era digital', 'em um mundo cada vez mais', 'num mundo cada vez mais',
          'em um mundo em constante', 'num mundo em constante', 'no cenário atual', 'no atual cenário', 'vivemos em uma era',
          'vivemos numa era', 'em uma era dominada por', 'numa era dominada por', 'com o avanço da tecnologia',
        ]),
      ],
    },
    {
      id: 'pt.phrases.importance-announcement',
      category: 'phrases',
      weight: 3,
      message: 'Anuncia que algo importa em vez de dizê-lo; apague o anúncio e deixe a frase.',
      patterns: [
        words([
          'é importante ressaltar', 'é importante destacar', 'é importante salientar', 'é importante notar', 'é importante lembrar',
          'é importante frisar', 'é fundamental lembrar', 'vale ressaltar', 'vale destacar', 'vale salientar', 'vale lembrar que',
          'cabe ressaltar', 'cabe destacar', 'convém salientar', 'importa referir', 'refira-se que', 'não podemos esquecer que',
        ]),
      ],
    },
    {
      id: 'pt.phrases.crucial-role',
      category: 'phrases',
      weight: 3,
      message: '“Desempenha um papel crucial” infla a frase; diga o que a coisa faz.',
      patterns: [
        new RegExp(
          `${B}(?:desempenh|exerc|cumpr)\\p{L}*\\s+(?:um\\s+)?papel\\s+(?:crucial|fundamental|essencial|vital|decisivo|central|primordial|importante)${E}`,
          'iu',
        ),
        words(['tem um papel fundamental', 'tem um papel crucial', 'têm um papel fundamental', 'de suma importância', 'é peça-chave']),
      ],
    },
    {
      id: 'pt.phrases.buzz-verbs',
      category: 'phrases',
      weight: 1,
      minCount: 2,
      message: 'Verbo de apresentação comercial; use o verbo concreto (aumentar, cortar, reunir) e a medida.',
      patterns: [words(['alavanc*', 'potencializ*', 'impulsion*', 'maximiz*', 'catalis*', 'fomentar', 'fomenta', 'fomentam'])],
    },
    {
      id: 'pt.phrases.journey-dive',
      category: 'phrases',
      weight: 2,
      message: 'Metáfora de jornada ou mergulho para um processo comum; diga o que o texto explica.',
      patterns: [
        words([
          'vamos mergulhar', 'mergulhar no universo', 'mergulhar no mundo', 'mergulho profundo', 'mergulhar fundo', 'mergulhe de cabeça',
          'embarcar nesta jornada', 'embarcar nessa jornada', 'embarque nesta jornada', 'embarcar numa jornada', 'embarcar em uma jornada',
          'nesta jornada', 'nessa jornada', 'sua jornada', 'jornada mais transformadora', 'desvendar os segredos', 'navegar pelo universo',
          'trilhar o caminho',
        ]),
      ],
    },
    {
      id: 'pt.phrases.unlock-potential',
      category: 'phrases',
      weight: 2,
      message: 'Promessa de potencial escondido; nomeie o resultado e a condição.',
      patterns: [
        words([
          'desbloquear o potencial', 'desbloquear todo o potencial', 'desbloqueie o seu potencial', 'desbloqueie seu potencial',
          'liberar todo o potencial', 'liberar todo o seu potencial', 'a chave para o sucesso', 'o segredo do sucesso', 'levar ao próximo nível',
          'leve ao próximo nível', 'para o próximo nível', 'elevar a outro patamar', 'pavimentar o caminho',
        ]),
      ],
    },
    {
      id: 'pt.phrases.inflated-adjectives',
      category: 'phrases',
      weight: 1,
      minCount: 2,
      message: 'Adjetivo de vitrine que cabe em qualquer produto; troque pela característica que o justifica ou corte.',
      patterns: [words(['robust*', 'inovador', 'inovadora', 'inovadores', 'inovadoras', 'holístic*', 'disruptiv*', 'de ponta', 'sem precedentes', 'de excelência', 'eficaz e eficiente', 'vibrante', 'vibrantes', 'fascinante', 'fascinantes'])],
    },
    {
      id: 'pt.phrases.true-landmark',
      category: 'phrases',
      weight: 2,
      message: '“Um verdadeiro…” só acrescenta ênfase; corte e fique com o fato que motivou o elogio.',
      patterns: [words(['um verdadeiro divisor', 'uma verdadeira revolução', 'um verdadeiro marco', 'uma verdadeira aula', 'um verdadeiro parceiro', 'um verdadeiro laboratório', 'um autêntico tesouro', 'divisor de águas'])],
    },
    {
      id: 'pt.phrases.intensifiers',
      category: 'phrases',
      weight: 1,
      minCount: 3,
      message: 'Advérbios de grau empilhados; corte-os ou ponha o número.',
      patterns: [words(['extremamente', 'incrivelmente', 'verdadeiramente', 'significativamente', 'profundamente', 'definitivamente', 'absolutamente', 'sem dúvida alguma', 'altamente'])],
    },
    {
      id: 'pt.phrases.connectors',
      category: 'phrases',
      weight: 1,
      minCount: 2,
      message: 'Conector de manual no início da frase; quase sempre a ligação fica clara sem ele.',
      patterns: [
        words(
          ['além disso', 'adicionalmente', 'ademais', 'outrossim', 'nesse sentido', 'neste sentido', 'nesse contexto', 'neste contexto', 'dessa forma', 'desta forma', 'sendo assim', 'diante disso', 'com isso em mente', 'paralelamente'],
          { start: true },
        ),
      ],
    },
    {
      id: 'pt.phrases.wrap-up',
      category: 'phrases',
      weight: 2,
      message: 'Fecho de redação escolar que repete o texto; termine na última informação nova.',
      patterns: [words(['em suma', 'em resumo', 'em conclusão', 'concluindo', 'resumindo', 'por último, mas não menos importante', 'em última análise', 'no fim das contas', 'portanto, fica claro'], { start: true })],
    },
    {
      id: 'pt.phrases.chatbot-opening',
      category: 'phrases',
      weight: 3,
      message: 'Fala de assistente colada no texto; apague tudo antes da primeira linha do texto em si.',
      patterns: [
        words([
          'claro! aqui está', 'claro, aqui está', 'com certeza! aqui está', 'aqui está uma versão', 'aqui está o texto', 'segue abaixo o texto',
          'ótima pergunta', 'excelente pergunta', 'que ótima pergunta', 'como modelo de linguagem', 'como uma ia', 'claro! aqui tem',
          'claro, aqui tem', 'com todo o gosto!',
        ]),
      ],
    },
    {
      id: 'pt.phrases.chatbot-closing',
      category: 'phrases',
      weight: 3,
      message: 'Oferta de ajuda do assistente que sobrou no fim; corte ou escreva o contato real.',
      patterns: [
        words([
          'espero que isso ajude', 'espero que isto ajude', 'espero ter ajudado', 'espero que tenha ajudado', 'se precisar de mais alguma coisa, é só',
          'posso ajudar em mais alguma coisa', 'posso ajudar com mais alguma coisa', 'sinta-se à vontade para', 'me avise se quiser',
          'diga-me se precisar', 'não hesite em', 'não hesitem em',
        ]),
      ],
    },
    {
      id: 'pt.phrases.seo-metadiscourse',
      category: 'phrases',
      weight: 2,
      message: 'O texto fala de si mesmo em vez de começar; entre direto no assunto.',
      patterns: [
        words([
          'neste artigo, vamos', 'neste artigo vamos', 'neste post, você vai', 'neste post você vai', 'pensando nisso, preparamos',
          'pensando nisso,', 'confira a seguir', 'guia completo', 'tudo o que você precisa saber', 'tudo que você precisa saber', 'vamos lá?',
          'acompanhe!',
        ]),
      ],
    },
    {
      id: 'pt.phrases.false-reveal',
      category: 'phrases',
      weight: 2,
      message: 'Falsa revelação antes de um fato comum; diga o fato.',
      patterns: [words(['não é segredo que', 'não é de hoje que', 'você sabia que', 'imagine a seguinte situação', 'e se eu te dissesse', 'mas nem tudo foram flores', 'mas nem tudo são flores'])],
    },
    {
      id: 'pt.phrases.scenario-nouns',
      category: 'phrases',
      weight: 1,
      minCount: 2,
      message: 'Substantivo de enchimento (cenário, ecossistema, universo); fale do assunto direto.',
      patterns: [words(['no cenário', 'neste cenário', 'nesse cenário', 'no atual cenário', 'ecossistema', 'no universo do', 'no universo da', 'no universo dos', 'no universo das', 'no panorama'])],
    },

    // ── structures ───────────────────────────────────────────────────────────
    {
      id: 'pt.structures.not-only-but-also',
      category: 'structures',
      weight: 2,
      message: '“Não apenas…, mas também…” dá ar de argumento a uma soma; junte com “e”.',
      patterns: [
        words([
          'não apenas … mas também', 'não só … como também', 'não só … mas também', 'não somente … mas também', 'não apenas … como também',
          'não apenas … mas sim', 'não é apenas … mas também', 'não é só … mas também',
        ]),
      ],
    },
    {
      id: 'pt.structures.not-x-but-y',
      category: 'structures',
      weight: 2,
      message: 'Nega uma ideia que ninguém defendeu para soar profundo; afirme diretamente.',
      patterns: [
        words(['não se trata apenas de', 'não se trata só de', 'não se trata somente de', 'não é só sobre', 'não é apenas sobre', 'não é sobre … é sobre']),
        new RegExp(`${B}não é (?:(?:apenas|só|somente)\\s)?(?:um|uma)\\s[^.;\\n]{1,50}[,;—–]\\s*é (?:um|uma)${E}`, 'iu'),
        atStart('mais do que (?:um|uma) [^.,;\\n]{1,40}, [^.;\\n]{0,40}(?:é|são) (?:um|uma)(?![\\p{L}])', 'iu'),
      ],
    },
    {
      id: 'pt.structures.whether-you',
      category: 'structures',
      weight: 2,
      message: '“Seja você… ou…” amplia o público para todo mundo; diga para quem é ou corte.',
      patterns: [words(['seja você um', 'seja você uma', 'quer seja … quer seja', 'seja para … ou para', 'não importa se você é'])],
    },
    {
      id: 'pt.structures.staged-reveal',
      category: 'structures',
      weight: 3,
      message: 'Pergunta que o próprio texto responde, para criar suspense; diga o resultado junto da causa.',
      patterns: [
        atStart('(?:o resultado|a resposta|o segredo|a solução|o motivo|a diferença)\\?', 'iu'),
        words(['mas afinal,', 'já se perguntou', 'e por que isso importa', 'e o melhor:', 'mas não para por aí', 'a resposta é simples', 'a resposta é: sim']),
      ],
    },
    {
      id: 'pt.structures.gerund-tail',
      category: 'structures',
      weight: 2,
      message: 'Gerúndio de comentário pendurado no fim da frase; corte-o ou faça dele uma frase com sujeito.',
      patterns: [/,\s+(?:garantindo|proporcionando|contribuindo|reforçando|evidenciando|consolidando|promovendo|fortalecendo|potencializando|impulsionando|assegurando|demonstrando)(?![\p{L}])/iu],
    },
    {
      id: 'pt.structures.support-verb',
      category: 'structures',
      weight: 1,
      minCount: 2,
      message: 'Verbo-suporte com substantivo (“realizar a análise”); use o verbo simples.',
      patterns: [
        words([
          'realizar a análise', 'realizar o pagamento', 'efetuar o pagamento', 'efetue o pagamento', 'realizar o login', 'realizar login',
          'efetuar o login', 'efetuar login', 'realizar o cadastro', 'a realização do', 'a realização da', 'proceder à', 'fazer a implementação',
          'promover a melhoria', 'realizar o envio', 'realize o envio', 'efetuar a compra',
        ]),
      ],
    },
    {
      id: 'pt.structures.impersonal-frame',
      category: 'structures',
      weight: 1,
      minCount: 2,
      message: 'Moldura impessoal de laudo; ponha o sujeito real na frente.',
      patterns: [words(['é possível perceber que', 'é possível observar que', 'é possível notar que', 'pode-se observar que', 'pode-se perceber que', 'observa-se que', 'nota-se que', 'percebe-se que'])],
    },
    {
      id: 'pt.structures.when-it-comes',
      category: 'structures',
      weight: 2,
      message: '“Quando se trata de” decalca “when it comes to”; comece pelo próprio assunto.',
      patterns: [words(['quando se trata de', 'quando o assunto é', 'em se tratando de'])],
    },
    {
      id: 'pt.structures.verb-calques',
      category: 'structures',
      weight: 2,
      message: 'Decalque de verbo do inglês; use o verbo português (candidatar-se, resolver, perceber).',
      patterns: [
        words([
          'aplicar para a vaga', 'aplicar para uma vaga', 'aplicar para vagas', 'aplicou para a vaga', 'endereçar o problema', 'endereçar um problema',
          'endereçar essa questão', 'endereçar a questão', 'endereçar os desafios', 'realizou que', 'realizei que', 'performar', 'performou',
        ]),
      ],
    },
    {
      id: 'pt.structures.false-friends',
      category: 'structures',
      weight: 2,
      message: 'Falso amigo do inglês; use o termo português (completo, obrigatório, aleatório, público).',
      patterns: [
        words([
          'relatório compreensivo', 'guia compreensivo', 'análise compreensiva', 'visão compreensiva', 'abordagem compreensiva', 'mandatório',
          'mandatória', 'mandatórios', 'mandatórias', 'randômico', 'randômica', 'randômicos', 'randômicas', 'nossa audiência', 'sua audiência',
        ]),
      ],
    },
    {
      id: 'pt.structures.gerundismo',
      category: 'structures',
      weight: 3,
      message: 'Gerundismo de telemarketing (“vou estar enviando”); escreva “vou enviar” ou o futuro simples.',
      patterns: [
        new RegExp(`${B}(?:vou|vai|vamos|vão|irei|irá|iremos|irão|posso|pode|podemos|podem|poderá|poderemos)\\s+estar\\s+${GERUND}${E}`, 'iu'),
        new RegExp(`${B}(?:estarei|estaremos|estará|estarão)\\s+${GERUND}${E}`, 'iu'),
      ],
    },
    {
      id: 'pt.structures.ira-future',
      category: 'structures',
      weight: 1,
      minCount: 2,
      message: '“Irá + infinitivo” em série traduz “will”; use “vai”, o presente ou o futuro simples.',
      patterns: [new RegExp(`${B}(?:irá|iremos|irão)\\s+\\p{L}{2,}r${E}`, 'iu')],
    },
    {
      id: 'pt.structures.triads',
      category: 'structures',
      weight: 1,
      minCount: 3,
      per100: 1.2,
      message: 'Tríades em série (“rápido, seguro e eficiente”); conte os itens que o texto sustenta.',
      patterns: [new RegExp(`${B}\\p{L}{4,},\\s\\p{L}{4,}\\s+e\\s+\\p{L}{4,}${E}`, 'u')],
    },

    // ── rhythm ───────────────────────────────────────────────────────────────
    {
      id: 'pt.rhythm.punchline',
      category: 'rhythm',
      weight: 2,
      message: 'Frase de efeito curta depois do conteúdo; corte, a informação já estava dita.',
      patterns: [atStart('(?:simples assim|sem rodeios|pense nisso|e funciona|fica a dica|ponto final)[.!]', 'iu')],
    },
    {
      id: 'pt.rhythm.moral-tail',
      category: 'rhythm',
      weight: 2,
      message: 'Moral no fim do parágrafo explicando o que o leitor acabou de ler; termine na informação.',
      patterns: [words(['isso faz toda a diferença', 'o que faz toda a diferença', 'e isso é só o começo', 'e isso é apenas o começo'])],
    },

    // ── punctuation ──────────────────────────────────────────────────────────
    {
      id: 'pt.punctuation.unspaced-dash',
      category: 'punctuation',
      weight: 2,
      message: 'Travessão colado às palavras, à inglesa; use vírgula ou parênteses, ou ponha espaço dos dois lados.',
      patterns: [/(?<=\p{L})—(?=\p{L})/u],
    },
    {
      id: 'pt.punctuation.colon-capital',
      category: 'punctuation',
      weight: 1,
      minCount: 2,
      message: 'Maiúscula depois de dois-pontos, à inglesa; em português segue minúscula.',
      patterns: [/(?<=\p{Ll}):[ \t]+(?:Os|As|O|A|Um|Uma|Use|Mais|Menos|Este|Esta|Isso|Isto|Você|Seu|Sua|Seus|Suas|Não|Basta|Clique|Faça)(?![\p{L}])/u],
    },
    {
      id: 'pt.punctuation.serial-comma',
      category: 'punctuation',
      weight: 1,
      message: 'Vírgula antes do “e” final da enumeração, à inglesa; tire a vírgula.',
      patterns: [/,[ \t][\p{L}-]{2,30},[ \t]e[ \t][\p{L}-]{2,30}(?=[.;:!?)]|$)/mu],
    },
    {
      id: 'pt.punctuation.english-numbers',
      category: 'punctuation',
      weight: 2,
      message: 'Número, data ou moeda no formato inglês; use vírgula decimal, “R$ 50”, “20 €”, “30 de novembro”, “1º”.',
      patterns: [
        /(?<![\p{L}\p{N}.,])\d{1,3}\.\d{1,2}(?=\s+(?:milhões|milhão|mil|bilhões|bilhão|por cento)(?![\p{L}]))/iu,
        /(?<![\p{L}$])\$\s?\d/u,
        /€\s?\d/u,
        /(?<![\p{N}])\d{1,2}:\d{2}\s?(?:AM|PM|am|pm)(?![\p{L}])/u,
        /(?<![\p{N}])\d°(?=\s+\p{Ll})/u,
        /(?<![\p{L}])(?:janeiro|fevereiro|março|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)\s+\d{1,2}(?![\p{N}:h])/iu,
      ],
    },
    {
      id: 'pt.punctuation.ellipsis-suspense',
      category: 'punctuation',
      weight: 1,
      minCount: 2,
      message: 'Reticências de suspense no meio da frase; termine com ponto e diga o que aconteceu.',
      patterns: [/(?<=\p{L})(?:\.\.\.|…)(?=\s+\p{Ll})/u],
    },

    // ── register ─────────────────────────────────────────────────────────────
    {
      kind: 'mix',
      id: 'pt.register.address-mix',
      category: 'register',
      weight: 2,
      message: 'Tratamento misturado: “{match}” ({side}) num texto que usa {other}; mantenha um só.',
      sides: [
        { label: 'você', patterns: [words(['você'])] },
        { label: 'tu', patterns: [words(['tu', 'teu', 'tua', 'teus', 'tuas', 'contigo'])] },
      ],
    },
    {
      id: 'pt.register.bureaucratese',
      category: 'register',
      weight: 2,
      message: 'Burocratês de ofício; use pronome comum, “sobre” ou o verbo simples.',
      patterns: [
        words([
          'a nível de', 'no que tange', 'no que concerne', 'haja vista', 'face ao exposto', 'venho por meio deste', 'venho por meio desta',
          'vimos por meio deste', 'conforme supracitado', 'supracitad*', 'segue em anexo',
        ]),
        new RegExp(`${B}(?:o mesmo|a mesma)\\s+(?:será|foi|está|encontra-se|se encontra|deverá|poderá)${E}`, 'iu'),
      ],
    },
    {
      id: 'pt.register.corporate',
      category: 'register',
      weight: 1,
      minCount: 2,
      message: 'Corporativês abstrato; diga o que a equipe faz e para quem.',
      patterns: [words(['agregar valor', 'agrega valor', 'entregar resultados', 'soluções inovadoras', 'foco no cliente', 'sinergia', 'sinergias', 'alinhamento estratégico', 'stakeholders', 'mindset', 'ressignific*', 'protagonismo', 'engajamento'])],
    },
    {
      id: 'pt.register.hype',
      category: 'register',
      weight: 2,
      message: 'Superlativo sem prova; troque pelo fato que o texto tem ou baixe o tom.',
      patterns: [
        words([
          'método revolucionário', 'produto revolucionário', 'solução revolucionária', 'tecnologia revolucionária', 'o melhor do mercado',
          'nunca foi tão fácil', 'que vai mudar a sua vida', 'que vai mudar sua vida', 'imperdível', 'sem igual', 'resultados extraordinários',
          'solução definitiva', 'a solução perfeita',
        ]),
      ],
    },
    {
      id: 'pt.register.coach',
      category: 'register',
      weight: 2,
      message: 'Frase de coach no meio do texto; corte ou troque por um conselho prático.',
      patterns: [words(['saia da sua zona de conforto', 'sair da zona de conforto', 'acredite no seu potencial', 'o sucesso é uma jornada', 'não um destino', 'lembre-se:'])],
    },
    {
      id: 'pt.register.servility',
      category: 'register',
      weight: 2,
      message: 'Cortesia em camadas antes da informação; uma desculpa curta e o próximo passo bastam.',
      patterns: [
        words([
          'lamentamos profundamente', 'agradecemos imensamente', 'sua satisfação é nossa prioridade', 'a sua satisfação é a nossa prioridade',
          'estamos à inteira disposição', 'estamos à total disposição', 'totalmente à disposição', 'entendemos perfeitamente a sua frustração',
          'entendemos perfeitamente sua frustração', 'qualquer inconveniente', 'ficamos muito felizes com o seu contato', 'seu feedback é muito valioso',
        ]),
      ],
    },
    {
      id: 'pt.register.hedge-stack',
      category: 'register',
      weight: 2,
      message: 'Ressalvas empilhadas; deixe uma só, no grau que o autor quer.',
      patterns: [words(['pode potencialmente', 'podem potencialmente', 'pode, potencialmente', 'talvez possa', 'talvez possam', 'geralmente tende', 'é possível que possa', 'pode eventualmente vir a', 'pode, eventualmente, vir a', 'em certa medida, de alguma forma'])],
    },
    {
      id: 'pt.register.false-balance',
      category: 'register',
      weight: 2,
      message: 'Falso equilíbrio que evita posição; mantenha a posição do autor ou deixe os fatos de cada lado.',
      patterns: [words(['ambos os lados têm argumentos válidos', 'os dois lados têm argumentos válidos', 'existem prós e contras', 'não existe resposta certa', 'cada caso é um caso', 'tudo depende do contexto'])],
    },

    // ── quotes ───────────────────────────────────────────────────────────────
    {
      kind: 'mix',
      id: 'pt.quotes.curly-vs-angle',
      category: 'quotes',
      weight: 2,
      message: 'Aspas {side} num texto que usa {other}; no Brasil “ ”, em Portugal « » (com “ ” dentro).',
      sides: [
        { label: '“ ”', variants: ['pt-BR'], patterns: [/(?<!«[^»\n]{0,200})“[^”\n]{1,200}”/u] },
        { label: '« »', variants: PT_SIDE, patterns: [/«[^»\n]{1,200}»/u] },
      ],
    },
    {
      id: 'pt.quotes.straight-quotes',
      category: 'quotes',
      weight: 1,
      message: 'Aspas retas de máquina de escrever; use “ ” (pt-BR) ou « » (pt-PT).',
      patterns: [/(?<![\p{L}\p{N}=])"[^"\n]{1,120}"(?![\p{L}\p{N}])/u],
    },
    {
      id: 'pt.quotes.comma-inside',
      category: 'quotes',
      weight: 1,
      message: 'Vírgula antes de fechar as aspas, à americana; em português ela vai fora se não pertence à citação.',
      patterns: [/(?<=\p{L}),(?=[”»])/u],
    },
    {
      id: 'pt.quotes.dialogue-quotes',
      category: 'quotes',
      weight: 1,
      minCount: 2,
      message: 'Diálogo marcado com aspas à inglesa; na prosa em português a fala abre com travessão.',
      patterns: [/[”"»]\s?,\s?(?:perguntou|respondeu|disse|gritou|murmurou|explicou|retrucou)(?![\p{L}])/iu],
    },

    // ── variants ─────────────────────────────────────────────────────────────
    {
      kind: 'mix',
      id: 'pt.variants.br-pt-vocabulary',
      category: 'variants',
      weight: 2,
      message: 'Vocabulário misturado: “{match}” é {side}, e o resto do texto é {other}.',
      sides: [
        {
          label: 'pt-BR',
          variants: ['pt-BR'],
          patterns: [
            words([
              'ônibus', 'celular', 'celulares', 'usuário', 'usuários', 'usuária', 'usuárias', 'equipe', 'equipes', 'café da manhã', 'geladeira',
              'banheiro', 'xícara', 'trem', 'trens', 'metrô', 'carteira de motorista', 'cardápio', 'aplicativo', 'aplicativos', 'tela', 'telas',
            ]),
          ],
        },
        {
          label: 'pt-PT',
          variants: PT_SIDE,
          patterns: [
            words([
              'autocarro', 'autocarros', 'telemóvel', 'telemóveis', 'ecrã', 'ecrãs', 'utilizador', 'utilizadores', 'utilizadora', 'equipa', 'equipas',
              'pequeno-almoço', 'frigorífico', 'casa de banho', 'chávena', 'comboio', 'comboios', 'carta de condução', 'ementa', 'ficheiro',
              'ficheiros', 'descarregar', 'descarregue', 'palavra-passe',
            ]),
          ],
        },
      ],
    },
    {
      kind: 'mix',
      id: 'pt.variants.br-pt-spelling',
      category: 'variants',
      weight: 2,
      message: 'Grafia misturada: “{match}” segue a norma {side}, e o resto do texto a {other}.',
      sides: [
        {
          label: 'pt-BR',
          variants: ['pt-BR'],
          patterns: [
            words([
              'econômic*', 'gênero', 'gêneros', 'Antônio', 'fenômeno', 'fenômenos', 'recepção', 'percepção', 'concepção', 'aspecto', 'aspectos',
              'contato', 'contatos', 'conosco', 'registro', 'registros', 'acadêmic*', 'bebê', 'tênis', 'cômodo', 'incômodo', 'Amazônia', 'câmera',
            ]),
          ],
        },
        {
          label: 'pt-PT',
          variants: PT_SIDE,
          patterns: [
            words([
              'económic*', 'género', 'géneros', 'António', 'fenómeno', 'fenómenos', 'receção', 'perceção', 'conceção', 'aspeto', 'aspetos',
              'contacto', 'contactos', 'connosco', 'registo', 'registos', 'académic*', 'bebé', 'ténis', 'cómodo', 'incómodo', 'Amazónia',
            ]),
          ],
        },
      ],
    },
    {
      kind: 'mix',
      id: 'pt.variants.progressive',
      category: 'variants',
      weight: 2,
      message: 'Ação em curso misturada: “{match}” é {side}, e o resto do texto é {other} (pt-BR “estou fazendo”, pt-PT “estou a fazer”).',
      sides: [
        {
          label: 'pt-BR',
          variants: ['pt-BR'],
          patterns: [new RegExp(`${B}(?:estou|está|estamos|estão|estava|estavam|estará|estarei|estaremos|fico|ficamos)\\s+${GERUND}${E}`, 'iu')],
        },
        {
          label: 'pt-PT',
          variants: PT_SIDE,
          patterns: [new RegExp(`${B}(?:estou|está|estamos|estão|estava|estavam|estará|estarei|estaremos|fico|ficamos)\\s+a\\s+\\p{L}{2,}(?:ar|er|ir)${E}`, 'iu')],
        },
      ],
    },
    {
      id: 'pt.variants.pt-proclisis',
      category: 'variants',
      weight: 2,
      variants: PT_SIDE,
      message: 'Próclise à brasileira num texto europeu; em pt-PT escreva “disse-me”, “trata-se”, “contacte-nos”.',
      patterns: [
        atStart('(?:me|te|lhe|lhes)\\s+\\p{L}{2,}|se\\s+(?:trata|tornou|torna|encontra|chama)(?![\\p{L}])|nos\\s+(?:avise|contacte|contate|envie|diga|ligue|escreva)(?![\\p{L}])', 'iu'),
        new RegExp(`${B}(?:ele|ela|eles|elas|você|eu)\\s+(?:me|te|lhe|nos)\\s+(?:disse|deu|pediu|enviou|mandou|contou|ligou|falou|explicou|perguntou)${E}`, 'iu'),
        new RegExp(`,\\s+(?:nos|me)\\s+(?:contacte|contate|avise|envie|diga|ligue)${E}`, 'iu'),
      ],
    },
    {
      id: 'pt.variants.br-mesoclisis',
      category: 'variants',
      weight: 1,
      variants: ['pt-BR'],
      message: 'Mesóclise num texto brasileiro soa pomposa; prefira “vamos enviar a você” ou “lhe enviaremos”.',
      patterns: [/\p{L}{2,}-(?:lhe|lhes|me|te|se|nos|vos|o|a|os|as)-(?:ei|ás|á|emos|eis|ão|ia|ias|íamos|íeis|iam)(?![\p{L}])/u],
    },
    {
      id: 'pt.variants.bilhao-pt',
      category: 'variants',
      weight: 2,
      variants: PT_SIDE,
      message: '“Bilhão” é brasileiro; em pt-PT escreva “mil milhões” (e “bilião” vale 10¹²).',
      patterns: [words(['bilhão', 'bilhões', 'trilhão', 'trilhões'])],
    },
    {
      id: 'pt.variants.pre-agreement-spelling',
      category: 'variants',
      weight: 2,
      message: 'Grafia anterior ao Acordo de 1990; escreva “ideia”, “voo”, “frequente”, “atual”, “ação”, “ótimo”, “projeto”.',
      patterns: [
        words([
          'idéia', 'idéias', 'vôo', 'vôos', 'freqüente*', 'lingüiça', 'conseqüência*', 'agüentar', 'tranqüil*', 'auto-estima', 'pára-quedas',
          'actual', 'actualmente', 'acção', 'acções', 'direcção', 'óptimo', 'óptima', 'projecto', 'projectos', 'objectivo', 'objectivos',
          'colecção', 'facturação', 'factura',
        ]),
      ],
    },
    {
      id: 'pt.variants.possessive-article',
      category: 'variants',
      weight: 1,
      minCount: 2,
      variants: PT_SIDE,
      message: 'Possessivo sem artigo, à brasileira; em pt-PT escreva “o seu”, “a sua”.',
      patterns: [new RegExp(`${B}(?:confirme|altere|atualize|verifique|introduza|insira|aceda|guarde|consulte|acompanhe)\\s+(?:seu|sua|seus|suas)${E}`, 'iu')],
    },

    // ── formatting ───────────────────────────────────────────────────────────
    {
      id: 'pt.formatting.closing-heading',
      category: 'formatting',
      weight: 2,
      message: 'Seção de fechamento que repete o texto; se os pontos já foram ditos, corte.',
      patterns: [/(?<=^[ \t]{0,3}#{1,6}[ \t]+)(?:conclusão|considerações finais|em resumo|resumindo|principais pontos|pontos-chave|principais conclusões|tl;?dr)[ \t]*:?[ \t]*$/imu],
    },
    {
      id: 'pt.formatting.guide-heading',
      category: 'formatting',
      weight: 2,
      message: 'Título de “guia completo” feito para buscador; um título simples sobre o assunto basta.',
      patterns: [/(?<=^[ \t]{0,3}#{1,6}[ \t]+)[^\n]{0,60}?(?:guia completo|guia definitivo|tudo o que você precisa saber|tudo que você precisa saber)/imu],
    },
    {
      id: 'pt.formatting.hashtag-stack',
      category: 'formatting',
      weight: 2,
      message: 'Hashtags empilhadas no fim do post; uma ou duas específicas bastam.',
      patterns: [/(?<![\p{L}\p{N}#])(?:#[\p{L}\p{N}_]{2,40}[ \t]+){3,8}#[\p{L}\p{N}_]{2,40}/u],
    },
    {
      id: 'pt.formatting.engagement-cta',
      category: 'formatting',
      weight: 2,
      message: 'Pedido genérico de comentário; troque por uma pergunta real ou corte.',
      patterns: [words(['comenta aqui', 'comente aqui', 'deixe seu comentário', 'deixe o seu comentário', 'salve este post', 'marque um amigo', 'compartilhe com quem', 'me conta nos comentários', 'conta aqui nos comentários'])],
    },
  ],
  checks: {
    rhythm: { message: '{count} frases seguidas com tamanho parecido ({min}–{max} palavras); alterne frases curtas e longas.' },
    paragraphs: { message: '{count} parágrafos seguidos quase do mesmo tamanho; deixe o tamanho seguir o assunto.' },
    openers: { message: '{count} frases seguidas começam com “{word}”; varie o começo das frases.' },
    transitions: {
      message: '{count} de {total} frases deste parágrafo abrem com conector ({list}); fique só com os que a lógica pede.',
      words: words([
        'além disso', 'adicionalmente', 'ademais', 'outrossim', 'no entanto', 'contudo', 'todavia', 'portanto', 'dessa forma', 'desta forma',
        'nesse sentido', 'neste sentido', 'por outro lado', 'por fim', 'em seguida', 'primeiramente', 'em primeiro lugar', 'sendo assim',
        'consequentemente', 'paralelamente', 'em suma', 'em resumo', 'finalmente', 'diante disso',
      ]),
    },
    dashes: {
      message: '{count} travessões colados às palavras em {units} palavras, à inglesa; use vírgulas ou parênteses, ou o travessão com espaços.',
      pattern: /(?<=\S)—|—(?=\S)/u,
      minCount: 2,
      per100: 0.5,
    },
    exclamations: { message: '{count} pontos de exclamação em {units} palavras; deixe no máximo um.' },
    bold: { message: 'Negrito usado {count} vezes em {units} palavras; guarde-o para o único aviso que o leitor não pode perder.' },
    boldLead: { message: '{count} itens seguidos abrem com rótulo em negrito; frases simples costumam ler melhor.' },
    emoji: { message: 'Emoji como marcador ou enfeite; use palavras ou uma lista simples.' },
    titleCase: {
      message: 'Título com maiúscula em todas as palavras, à inglesa; em português só a primeira palavra e os nomes próprios.',
      smallWords: [
        'o', 'a', 'os', 'as', 'um', 'uma', 'uns', 'umas', 'de', 'do', 'da', 'dos', 'das', 'em', 'no', 'na', 'nos', 'nas', 'por', 'pelo', 'pela',
        'pelos', 'pelas', 'para', 'pra', 'com', 'sem', 'sob', 'sobre', 'e', 'ou', 'mas', 'que', 'se', 'ao', 'aos', 'à', 'às', 'num', 'numa', 'entre',
        'até', 'como',
      ],
      contentRatio: 0.75,
    },
  },
};

export default pt;
