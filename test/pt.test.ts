import { describe, expect, test } from 'bun:test';
import { check } from '../src/engine';
import { findings, fixture, ids, pack, testRuleCases, type RuleCase } from './helpers';

const L = 'pt';

describe('pt fixtures', () => {
  test('the AI-style fixture scores low, with tells in several categories', () => {
    const r = check(fixture(L, 'ai.md'), pack(L));
    expect(r.score).toBeLessThan(40);
    expect(Object.values(r.byCategory).filter((n) => n > 0).length).toBeGreaterThanOrEqual(4);
  });

  test('the human fixture reads human', () => {
    const r = check(fixture(L, 'human.md'), pack(L));
    expect(r.score).toBeGreaterThanOrEqual(85);
    expect(r.findings.length).toBeLessThanOrEqual(1);
  });

  test('findings point at the right lines', () => {
    const f = findings(fixture(L, 'ai.md'), L);
    const at = (rule: string) => f.filter((x) => x.rule === rule).map((x) => x.line);
    expect(at('pt.phrases.opening-epoch')).toEqual([3]);
    expect(at('pt.phrases.importance-announcement')).toEqual([5]);
    expect(at('pt.structures.staged-reveal')).toEqual([3, 3, 15]);
    expect(at('pt.structures.gerundismo')).toEqual([15]);
    expect(at('pt.formatting.bold-lead-list')).toEqual([11]);
    expect(at('pt.formatting.closing-heading')).toEqual([17]);
    expect(at('pt.phrases.chatbot-closing')).toEqual([19, 21]);
    expect(at('pt.formatting.title-case')).toEqual([1]);
  });
});

const CASES: RuleCase[] = [
  // phrases
  { rule: 'pt.phrases.opening-epoch', hit: 'No mundo atual, a segurança preocupa as empresas.', miss: 'Quatro em cada dez empresas já sofreram ataques.' },
  { rule: 'pt.phrases.opening-epoch', hit: 'Num mundo em constante transformação, tudo muda.' },
  { rule: 'pt.phrases.importance-announcement', hit: 'Vale ressaltar que o prazo termina em abril.', miss: 'As inscrições terminam em abril.' },
  { rule: 'pt.phrases.importance-announcement', hit: 'Importa referir que a loja fecha ao domingo.' },
  { rule: 'pt.phrases.crucial-role', hit: 'O síndico desempenha um papel fundamental na gestão.', miss: 'O síndico contrata os fornecedores.' },
  { rule: 'pt.phrases.crucial-role', hit: 'A água é de suma importância.' },
  { rule: 'pt.phrases.buzz-verbs', hit: 'A ferramenta vai alavancar as vendas e potencializar a equipe.', miss: 'A ferramenta vai alavancar as vendas.' },
  { rule: 'pt.phrases.journey-dive', hit: 'Neste e-book, vamos mergulhar no universo da contabilidade.', miss: 'Mergulhamos no mar de Ubatuba ao meio-dia.' },
  { rule: 'pt.phrases.unlock-potential', hit: 'Desbloqueie o seu potencial com o curso.', miss: 'Desbloqueie o celular com a senha.' },
  { rule: 'pt.phrases.inflated-adjectives', hit: 'Um sistema robusto e inovador.', miss: 'Um sistema inovador.' },
  { rule: 'pt.phrases.true-landmark', hit: 'A lei é um verdadeiro divisor de águas.', miss: 'A lei garante seguro aos entregadores.' },
  { rule: 'pt.phrases.intensifiers', hit: 'Ficou extremamente rápido, incrivelmente leve e absolutamente estável.', miss: 'Ficou extremamente rápido.' },
  { rule: 'pt.phrases.connectors', hit: 'O app é grátis. Além disso, funciona offline. Dessa forma, serve a todos.', miss: 'O app é grátis. Além disso, funciona offline.' },
  { rule: 'pt.phrases.wrap-up', hit: 'Em suma, a mudança trouxe economia.', miss: 'A mudança trouxe economia.' },
  { rule: 'pt.phrases.chatbot-opening', hit: 'Claro! Aqui está o convite reescrito.', miss: 'Claro que vou ao jantar.' },
  { rule: 'pt.phrases.chatbot-opening', hit: 'Ótima pergunta! O limite é 10 MB.' },
  { rule: 'pt.phrases.chatbot-closing', hit: 'Até sexta. Espero que isso ajude!', miss: 'Até sexta.' },
  { rule: 'pt.phrases.chatbot-closing', hit: 'Não hesite em nos procurar.' },
  { rule: 'pt.phrases.seo-metadiscourse', hit: 'Pensando nisso, preparamos um guia completo.', miss: 'Este texto compara três planos de saúde.' },
  { rule: 'pt.phrases.false-reveal', hit: 'Não é segredo que o café é a bebida preferida.', miss: 'Não é à toa que o café acabou.' },
  { rule: 'pt.phrases.scenario-nouns', hit: 'No cenário atual do varejo e no ecossistema de startups, tudo muda.', miss: 'O cenário da peça era uma cozinha.' },
  // structures
  { rule: 'pt.structures.not-only-but-also', hit: 'O curso não apenas ensina vendas, mas também dá confiança.', miss: 'O curso ensina vendas e dá confiança.' },
  { rule: 'pt.structures.not-x-but-y', hit: 'Não se trata apenas de dinheiro.', miss: 'Trata-se de dinheiro.' },
  { rule: 'pt.structures.not-x-but-y', hit: 'Resiliência não é uma opção, é uma necessidade.' },
  { rule: 'pt.structures.not-x-but-y', hit: 'Mais do que um aplicativo, o Passo Certo é um companheiro.' },
  { rule: 'pt.structures.whether-you', hit: 'Seja você um iniciante ou um especialista, serve.', miss: 'Seja você mesmo na entrevista.' },
  { rule: 'pt.structures.staged-reveal', hit: 'Trocamos as lâmpadas. O resultado? Conta 30% menor.', miss: 'Trocamos as lâmpadas, e o resultado foi uma conta 30% menor.' },
  { rule: 'pt.structures.staged-reveal', hit: 'Mas afinal, o que é capital de giro?' },
  { rule: 'pt.structures.gerund-tail', hit: 'A prefeitura instalou 40 bebedouros, reforçando seu compromisso.', miss: 'A prefeitura instalou 40 bebedouros.' },
  { rule: 'pt.structures.support-verb', hit: 'Após a realização do cadastro, efetue o pagamento.', miss: 'Depois de se cadastrar, pague.' },
  { rule: 'pt.structures.impersonal-frame', hit: 'Observa-se que caiu. Nota-se que subiu.', miss: 'Observa-se que caiu.' },
  { rule: 'pt.structures.when-it-comes', hit: 'Quando se trata de segurança, o carro tem seis airbags.', miss: 'O carro tem seis airbags.' },
  { rule: 'pt.structures.verb-calques', hit: 'Ela vai aplicar para a vaga e endereçar o problema.', miss: 'Ela vai se candidatar à vaga e resolver o problema.' },
  { rule: 'pt.structures.false-friends', hit: 'Preparamos um relatório compreensivo para a nossa audiência.', miss: 'Preparamos um relatório completo para o nosso público.' },
  { rule: 'pt.structures.gerundismo', hit: 'Vamos estar encaminhando o seu pedido.', miss: 'Vamos encaminhar o seu pedido.' },
  { rule: 'pt.structures.gerundismo', hit: 'O aplicativo estará passando por manutenção.' },
  { rule: 'pt.structures.ira-future', hit: 'Você irá receber o código e irá confirmar.', miss: 'Você irá receber o código.' },
  { rule: 'pt.structures.triads', hit: 'É rápido, seguro e eficiente. É simples, leve e bonito. É claro, direto e honesto.', miss: 'É rápido, seguro e eficiente.' },
  // rhythm
  { rule: 'pt.rhythm.punchline', hit: 'Organizamos as notas por cliente. Simples assim.', miss: 'Não é tão simples assim.' },
  { rule: 'pt.rhythm.moral-tail', hit: 'A padaria abre às 6h. E isso faz toda a diferença.', miss: 'A padaria abre às 6h.' },
  // punctuation
  { rule: 'pt.punctuation.unspaced-dash', hit: 'A entrega atrasou—de novo—por falta de peças.', miss: 'O prazo — ao contrário do custo — caiu.' },
  { rule: 'pt.punctuation.colon-capital', hit: 'Atenção: Os prazos mudaram. Dica: Use o filtro.', miss: 'Atenção: os prazos mudaram. Dica: use o filtro.' },
  { rule: 'pt.punctuation.serial-comma', hit: 'O kit traz caneca, caderno, e caneta.', miss: 'O kit traz caneca, caderno e caneta.' },
  { rule: 'pt.punctuation.english-numbers', hit: 'O faturamento chegou a 3.5 milhões.', miss: 'O faturamento chegou a 3,5 milhões.' },
  { rule: 'pt.punctuation.english-numbers', hit: 'A reunião é em novembro 30 às 10:00 AM.', miss: 'A reunião é em 30 de novembro às 10h.' },
  { rule: 'pt.punctuation.english-numbers', hit: 'Custa $50 e ficou em 1° lugar.', miss: 'Custa US$ 50 e ficou em 1º lugar.' },
  { rule: 'pt.punctuation.ellipsis-suspense', hit: 'E então… ninguém veio. Esperamos… nada.', miss: 'Esperamos a resposta (…) até sexta.' },
  // register
  { rule: 'pt.register.address-mix', hit: 'Você pode cancelar quando quiser, e você paga só o mês; basta acessar a tua conta.', miss: 'Você pode cancelar quando quiser; basta acessar a sua conta.' },
  { rule: 'pt.register.bureaucratese', hit: 'O currículo será analisado a nível de diretoria.', miss: 'A diretoria vai analisar o currículo ao nível da gerência.' },
  { rule: 'pt.register.bureaucratese', hit: 'Verifique se o elevador parou; o mesmo está em manutenção.' },
  { rule: 'pt.register.corporate', hit: 'Queremos agregar valor e gerar sinergia.', miss: 'Fazemos folha de pagamento para hospitais.' },
  { rule: 'pt.register.hype', hit: 'Um método revolucionário que vai mudar a sua vida.', miss: 'Um método com quatro planilhas.' },
  { rule: 'pt.register.coach', hit: 'Saia da sua zona de conforto hoje.', miss: 'Saia pela porta lateral.' },
  { rule: 'pt.register.servility', hit: 'Lamentamos profundamente qualquer inconveniente.', miss: 'Desculpe o transtorno.' },
  { rule: 'pt.register.hedge-stack', hit: 'O horário pode potencialmente reduzir as filas.', miss: 'O horário pode reduzir as filas.' },
  { rule: 'pt.register.false-balance', hit: 'Os dois planos servem. Ambos os lados têm argumentos válidos.', miss: 'O plano anual sai 15% mais barato.' },
  // quotes
  { rule: 'pt.quotes.curly-vs-angle', hit: 'Disse “sim”, depois “não”, e por fim «talvez».', miss: 'Disse “sim” e depois “não”.' },
  { rule: 'pt.quotes.curly-vs-angle', hit: 'Ele disse «sim».', variant: 'pt-BR', miss: 'Ele disse “sim”.' },
  { rule: 'pt.quotes.curly-vs-angle', hit: 'Ele disse “sim”.', variant: 'pt-PT', miss: 'Ele disse «o prazo é “improrrogável”».' },
  { rule: 'pt.quotes.straight-quotes', hit: 'O cliente chamou o serviço de "impecável".', miss: 'O cliente chamou o serviço de “impecável”.' },
  { rule: 'pt.quotes.comma-inside', hit: 'Chamou o projeto de “ambicioso,” mas aprovou.', miss: 'Chamou o projeto de “ambicioso”, mas aprovou.' },
  { rule: 'pt.quotes.dialogue-quotes', hit: '“Vamos?”, perguntou ela. “Agora não”, respondeu ele.', miss: '— Vamos? — perguntou ela.' },
  // variants
  { rule: 'pt.variants.br-pt-vocabulary', hit: 'O utilizador abriu o ficheiro no ecrã do celular.', miss: 'O utilizador abriu o ficheiro no ecrã.' },
  { rule: 'pt.variants.br-pt-vocabulary', hit: 'O usuário abriu o arquivo.', variant: 'pt-PT', miss: 'O utilizador abriu o ficheiro.' },
  { rule: 'pt.variants.br-pt-vocabulary', hit: 'Descarregue o ficheiro.', variant: 'pt-BR', miss: 'Baixe o arquivo no celular.' },
  { rule: 'pt.variants.br-pt-spelling', hit: 'O fenómeno tem impacto econômico e gênero definido.', miss: 'O fenômeno tem impacto econômico.' },
  { rule: 'pt.variants.br-pt-spelling', hit: 'Entre em contato.', variant: 'pt-AO', miss: 'Entre em contacto.' },
  { rule: 'pt.variants.progressive', hit: 'Estamos a trabalhar nisso e estou a rever o texto, mas está carregando.', miss: 'Estamos a trabalhar nisso e estou a rever o texto.' },
  { rule: 'pt.variants.progressive', hit: 'A equipa está analisando o pedido.', variant: 'pt-PT', miss: 'A equipa está a analisar o pedido.' },
  { rule: 'pt.variants.pt-proclisis', hit: 'Se tiver dúvidas, nos contacte.', variant: 'pt-PT', miss: 'Se tiver dúvidas, contacte-nos.' },
  { rule: 'pt.variants.pt-proclisis', hit: 'Ele me disse que vinha. Me ligue amanhã.', variant: 'pt-PT', miss: 'Ele não me disse que vinha. Ligue-me amanhã.' },
  { rule: 'pt.variants.br-mesoclisis', hit: 'Enviar-lhe-emos o contrato.', variant: 'pt-BR', miss: 'Vamos enviar o contrato a você.' },
  { rule: 'pt.variants.bilhao-pt', hit: 'O fundo gere 3 bilhões de euros.', variant: 'pt-PT', miss: 'O fundo gere 3 mil milhões de euros.' },
  { rule: 'pt.variants.pre-agreement-spelling', hit: 'O projecto entra em vigor amanhã.', miss: 'O projeto entra em vigor amanhã.' },
  { rule: 'pt.variants.pre-agreement-spelling', hit: 'Tive uma idéia para o vôo.' },
  { rule: 'pt.variants.possessive-article', hit: 'Confirme seu e-mail e atualize seus dados.', variant: 'pt-PT', miss: 'Confirme o seu e-mail e atualize os seus dados.' },
  // formatting
  { rule: 'pt.formatting.closing-heading', hit: '## Conclusão\n\nO plano funciona.', miss: '## Resultados\n\nO plano funciona.' },
  { rule: 'pt.formatting.guide-heading', hit: '# IPVA 2026: guia completo\n\nTexto.', miss: '# Como pagar o IPVA 2026\n\nTexto.' },
  { rule: 'pt.formatting.hashtag-stack', hit: 'Bom dia.\n\n#liderança #gestão #sucesso #carreira', miss: 'Bom dia.\n\n#liderança #gestão' },
  { rule: 'pt.formatting.engagement-cta', hit: 'O que você acha? Comenta aqui embaixo!', miss: 'O que você acha?' },
];

describe('pt rules', () => {
  testRuleCases(L, CASES);
});

describe('pt built-in checks', () => {
  test('uniform sentence lengths', () => {
    const t = 'A ferramenta ajuda as equipes a trocar arquivos. Ela também registra cada mudança feita ali. Os usuários comentam em qualquer documento rapidamente. A plataforma se conecta a vários serviços comuns.';
    expect(ids(t, L)).toContain('pt.rhythm.uniform-sentences');
    expect(ids('Quebrou. Passamos a tarde inteira de terça descobrindo que uma opção de configuração tinha mudado durante a atualização. Resolvido. A correção está na 2.3.1.', L)).not.toContain('pt.rhythm.uniform-sentences');
  });
  test('repeated openers', () => {
    expect(ids('A empresa cresceu. A empresa contratou. A empresa abriu uma filial. Depois parou.', L)).toContain('pt.rhythm.repeated-openers');
  });
  test('connector chains', () => {
    expect(ids('No entanto, é lento. Além disso, é caro. Portanto, paramos. Era maio.', L)).toContain('pt.rhythm.connector-chain');
  });
  test('dash habit flags the English dash, not the spaced travessão', () => {
    expect(ids('Funciona—quase. A API—a antiga—é lenta. Correções—em breve.', L)).toContain('pt.punctuation.dash-habit');
    expect(ids('O prazo — ao contrário do custo — caiu. A API — a antiga — é lenta. E a nova — dizem — sai em maio.', L)).not.toContain('pt.punctuation.dash-habit');
  });
  test('exclamations', () => {
    expect(ids('Incrível! Vamos lá! Não perca! Pronto.', L)).toContain('pt.punctuation.exclamations');
  });
  test('bold sprinkled through prose', () => {
    expect(ids('Um app **rápido**, **barato**, **simples** e **seguro**.', L)).toContain('pt.formatting.bold-sprinkle');
  });
  test('bold lead list', () => {
    expect(ids('- **Economia:** custa pouco.\n- **Segurança:** é seguro.\n- **Praticidade:** é fácil.', L)).toContain('pt.formatting.bold-lead-list');
  });
  test('emoji bullets', () => {
    expect(ids('- 🚀 Rápido\n- ✅ Seguro', L)).toContain('pt.formatting.emoji-bullets');
    expect(ids('- Rápido\n- Seguro', L)).not.toContain('pt.formatting.emoji-bullets');
  });
  test('title case', () => {
    expect(ids('# Como Montar Uma Horta Em Casa Em Cinco Passos\n\nTexto.', L)).toContain('pt.formatting.title-case');
    expect(ids('# Como montar uma horta em casa em cinco passos\n\nTexto.', L)).not.toContain('pt.formatting.title-case');
  });
});

describe('pt variants', () => {
  test('one-sided text is quiet without a variant', () => {
    expect(ids('O usuário abriu o arquivo no celular.', L)).not.toContain('pt.variants.br-pt-vocabulary');
    expect(ids('O utilizador abriu o ficheiro no telemóvel.', L)).not.toContain('pt.variants.br-pt-vocabulary');
  });
  test('the selected variant flags the other side', () => {
    expect(ids('O utilizador abriu o ficheiro no telemóvel.', L, 'pt-BR')).toContain('pt.variants.br-pt-vocabulary');
    expect(ids('O utilizador abriu o ficheiro no telemóvel.', L, 'pt-PT')).not.toContain('pt.variants.br-pt-vocabulary');
  });
  test('African variants follow the European side', () => {
    expect(ids('O usuário entrou em contato.', L, 'pt-MZ')).toContain('pt.variants.br-pt-vocabulary');
    expect(ids('O utilizador entrou em contacto.', L, 'pt-MZ')).toEqual([]);
  });
  test('European-only rules stay off for pt-BR and without a variant', () => {
    const t = 'O fundo gere 3 bilhões. Me ligue amanhã.';
    expect(ids(t, L)).not.toContain('pt.variants.bilhao-pt');
    expect(ids(t, L, 'pt-BR')).not.toContain('pt.variants.pt-proclisis');
    expect(ids(t, L, 'pt-PT')).toContain('pt.variants.pt-proclisis');
  });
});
