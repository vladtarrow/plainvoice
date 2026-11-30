import { describe, expect, test } from 'bun:test';
import { check } from '../src/engine';
import { findings, fixture, ids, pack, testRuleCases, type RuleCase } from './helpers';

const L = 'it';

describe('it fixtures', () => {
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

  test('the code block in the human fixture is not checked', () => {
    const text = fixture(L, 'human.md');
    expect(text).toContain('gioca un ruolo fondamentale');
    expect(ids(text, L)).not.toContain('it.phrases.key-role');
  });

  test('findings point at the right lines', () => {
    const f = findings(fixture(L, 'ai.md'), L);
    const at = (rule: string) => f.filter((x) => x.rule === rule).map((x) => x.line);
    expect(at('it.formatting.title-case')).toEqual([1]);
    expect(at('it.phrases.opening-world')).toEqual([3]);
    expect(at('it.punctuation.english-dash')).toEqual([3, 3]);
    expect(at('it.phrases.importance-frame')).toEqual([5]);
    expect(at('it.structures.gerund-tail')).toEqual([5, 5]);
    expect(at('it.structures.staged-reveal')).toEqual([7]);
    expect(at('it.formatting.bold-lead-list')).toEqual([11]);
    expect(at('it.phrases.chatbot-leftover')).toEqual([17]);
  });
});

const CASES: RuleCase[] = [
  // phrases
  { rule: 'it.phrases.opening-world', hit: 'Nel mondo di oggi, la sicurezza informatica riguarda anche le piccole imprese.', miss: 'Oggi il negozio apre alle nove.' },
  { rule: 'it.phrases.opening-world', hit: "Nell'era digitale tutto cambia in fretta." },
  { rule: 'it.phrases.importance-frame', hit: 'È importante sottolineare che le iscrizioni chiudono il 15 maggio.', miss: 'Le iscrizioni chiudono il 15 maggio.' },
  { rule: 'it.phrases.importance-frame', hit: 'Senza ombra di dubbio il treno è più comodo.' },
  { rule: 'it.phrases.key-role', hit: "L'umidità gioca un ruolo cruciale nella conservazione dei libri.", miss: 'Marta ha il ruolo di coordinatrice del progetto.' },
  { rule: 'it.phrases.key-role', hit: 'La scuola riveste un ruolo fondamentale nel quartiere.' },
  { rule: 'it.phrases.importance-adjectives', hit: 'Il dato è fondamentale. La verifica è cruciale. Il controllo è essenziale.', miss: 'Il dato è fondamentale per il calcolo.' },
  { rule: 'it.phrases.vero-e-proprio', hit: 'La fiera è diventata un vero e proprio punto di riferimento.', miss: 'La fiera è diventata un punto di riferimento.' },
  { rule: 'it.phrases.stock-imagery', hit: 'Incastonato tra le colline, il borgo offre sapori autentici.', miss: 'Il borgo è sulle colline, a 400 metri.' },
  { rule: 'it.phrases.dive-journey', hit: "Tuffiamoci insieme nell'affascinante mondo del caffè.", miss: 'Ci siamo tuffati dal molo alle sei.' },
  { rule: 'it.phrases.unlock-potential', hit: 'Con Ordina+ sblocchi il pieno potenziale del tuo magazzino.', miss: "Con Ordina+ l'inventario si aggiorna ogni ora." },
  { rule: 'it.phrases.corporate-buzzwords', hit: 'Una consulenza a 360 gradi con un vero valore aggiunto.', miss: "L'IVA è l'imposta sul valore aggiunto." },
  { rule: 'it.phrases.vague-quantity', hit: 'Offriamo una vasta gamma di servizi e molteplici soluzioni.', miss: 'Offriamo dodici servizi.' },
  { rule: 'it.phrases.content-announcement', hit: "In questo articolo vedremo tutto quello che c'è da sapere sul bonus.", miss: 'Il bonus vale fino a 5.000 euro.' },
  { rule: 'it.phrases.connectors', hit: 'Inoltre, il pacchetto include la colazione. Inoltre, il parcheggio è gratuito.', miss: 'Il pacchetto include la colazione e il parcheggio.' },
  { rule: 'it.phrases.wrap-up', hit: 'In conclusione, il piano funziona.', miss: 'Il piano funziona.' },
  { rule: 'it.phrases.wrap-up', hit: 'Insomma, ha senso aspettare.' },
  { rule: 'it.phrases.chatbot-leftover', hit: 'Certo! Ecco una bozza per la newsletter.', miss: 'Ecco il programma della giornata.' },
  { rule: 'it.phrases.chatbot-leftover', hit: 'La consegna è prevista entro venerdì. Spero che questo ti sia utile!' },
  { rule: 'it.phrases.cta', hit: 'Cosa aspetti? Prenota il tuo posto.', miss: 'Prenota entro il 30 aprile.' },
  { rule: 'it.phrases.cta', hit: 'Dì addio alle code.' },

  // structures
  { rule: 'it.structures.non-solo-ma-anche', hit: 'Il corso non solo insegna a programmare, ma anche a lavorare in gruppo. Il libro non solo spiega, ma anche diverte.', miss: 'Il corso non solo insegna a programmare, ma anche a lavorare in gruppo.' },
  { rule: 'it.structures.not-x-but-y', hit: "Non è solo un'app per le note: è il tuo secondo cervello.", miss: "È un'app per prendere note." },
  { rule: 'it.structures.not-x-but-y', hit: 'Non si tratta di risparmiare, ma di scegliere meglio.' },
  { rule: 'it.structures.not-x-but-y', hit: 'La revisione non è una formalità: è il momento in cui si trovano gli errori.' },
  { rule: 'it.structures.not-x-but-y', hit: 'Più che un prodotto, uno stile di vita.' },
  { rule: 'it.structures.triads', hit: 'Semplice, veloce e sicuro. Chiaro, utile e onesto. Pratico, leggero e robusto.', miss: 'Semplice, veloce e sicuro.' },
  { rule: 'it.structures.staged-reveal', hit: 'Abbiamo cambiato fornitore. Il risultato? Bollette più basse del 18%.', miss: 'Da quando abbiamo cambiato fornitore, le bollette sono più basse del 18%.' },
  { rule: 'it.structures.staged-reveal', hit: 'Perché è importante? Perché riduce i costi.' },
  { rule: 'it.structures.whether-you', hit: 'Che tu sia un principiante o un esperto, il corso fa per te.', miss: 'Il corso è adatto sia a chi comincia sia ai professionisti.' },
  { rule: 'it.structures.gerund-tail', hit: 'Il Comune ha installato venti panchine, contribuendo così a rendere il parco più accogliente.', miss: 'Ha risolto il guasto sostituendo il fusibile.' },
  { rule: 'it.structures.nominal-style', hit: "Si procederà alla verifica dei contatori e si provvederà all'invio delle bollette.", miss: 'Verificheremo i contatori e invieremo le bollette.' },
  { rule: 'it.structures.effettuato-passive', hit: 'Il ritiro dei pacchi viene effettuato dal corriere ogni martedì.', miss: 'Il corriere ritira i pacchi ogni martedì.' },
  { rule: 'it.structures.andare-a', hit: 'Nel prossimo paragrafo andiamo a vedere come la tariffa va a incidere sui costi.', miss: 'Vado a prendere i bambini a scuola.' },
  { rule: 'it.structures.piuttosto-che-or', hit: 'Puoi pagare con carta piuttosto che con bonifico.', miss: 'Preferisco aspettare piuttosto che pagare il doppio.' },
  { rule: 'it.structures.piuttosto-che-or', hit: 'Va bene il treno piuttosto che il pullman piuttosto che la bici.' },
  { rule: 'it.structures.english-calques', hit: 'Alla fine della giornata, fa senso aspettare la nuova versione.', miss: 'Il sangue mi fa senso.' },
  { rule: 'it.structures.english-calques', hit: 'Spero che questa email ti trovi bene.' },
  { rule: 'it.structures.false-friends', hit: 'Ho realizzato che il team andava supportato.', miss: 'Abbiamo realizzato un ponte sul fiume.' },
  { rule: 'it.structures.false-friends', hit: 'Dobbiamo implementare strategie nuove per la scuola.', miss: 'Dobbiamo implementare una nuova API.' },
  { rule: 'it.structures.vague-sources', hit: 'Numerosi studi dimostrano che leggere prima di dormire aiuta.', miss: 'Uno studio del 2021 su 300 persone indica che leggere aiuta.' },

  // rhythm
  { rule: 'it.rhythm.moral-closer', hit: "Il treno impiega 52 minuti, l'auto 90. E questo fa tutta la differenza.", miss: "Il treno impiega 52 minuti, l'auto 90." },
  { rule: 'it.rhythm.adjective-pairs', hit: "Un'interfaccia semplice e intuitiva, con un design moderno e funzionale.", miss: "Un'interfaccia semplice e intuitiva." },

  // punctuation
  { rule: 'it.punctuation.apostrophe-for-accent', hit: "E' un po' presto per dirlo.", miss: "È un po' presto per dirlo." },
  { rule: 'it.punctuation.apostrophe-for-accent', hit: "Non so perche' sia successo." },
  { rule: 'it.punctuation.apostrophe-errors', hit: 'Aspetta un pò.', miss: "Aspetta un po'." },
  { rule: 'it.punctuation.apostrophe-errors', hit: "Qual'è il problema?", miss: 'Qual è il problema?' },
  { rule: 'it.punctuation.apostrophe-errors', hit: "Serve un'altro giorno.", miss: "Serve un'altra settimana." },
  { rule: 'it.punctuation.accent-errors', hit: 'Non so perchè il treno è fermo.', miss: 'Non so perché il treno è fermo.' },
  { rule: 'it.punctuation.accent-errors', hit: 'Lui non fà nulla e resta quì.' },
  { rule: 'it.punctuation.english-dash', hit: 'Il preventivo—valido trenta giorni—include il trasporto.', miss: 'Il preventivo – valido trenta giorni – include il trasporto.' },
  { rule: 'it.punctuation.oxford-comma', hit: 'Il kit comprende il caricatore, il cavo, e la custodia.', miss: 'Il kit comprende il caricatore, il cavo e la custodia.' },
  { rule: 'it.punctuation.dramatic-colon', hit: 'Il motivo è semplice: i costi sono saliti.', miss: 'I costi sono saliti: più 12% in un anno.' },
  { rule: 'it.punctuation.ellipsis-suspense', hit: 'E poi… il silenzio. Ma aspetta… il meglio deve arrivare.', miss: 'Il caricamento è in corso...' },
  { rule: 'it.punctuation.space-before', hit: 'Quando parte la promozione ? Lunedì.', miss: 'Quando parte la promozione? Lunedì.' },
  { rule: 'it.punctuation.space-before', hit: 'Nota : il bando chiude a marzo.', miss: '**Nota**: il bando chiude a marzo.' },
  { rule: 'it.punctuation.english-numbers', hit: "L'evento inizia alle 7:30 PM.", miss: "L'evento inizia alle 19.30." },
  { rule: 'it.punctuation.english-numbers', hit: 'Il fatturato è di 1,250,000 euro e cresce del 3.5%.', miss: 'Il fatturato è di 1.250.000 euro e cresce del 3,5%.' },
  { rule: 'it.punctuation.apostrophe-mix', hit: "L'ufficio è chiuso, ma l’archivio e l’ingresso restano aperti.", miss: 'L’ufficio è chiuso, l’archivio è aperto.' },

  // register
  { rule: 'it.register.address-mix', hit: 'Gentile cliente, ti ricordiamo che può ritirare il Suo ordine. La ringraziamo.', miss: 'Gentile cliente, Le ricordiamo che può ritirare il Suo ordine.' },
  { rule: 'it.register.address-mix', hit: 'Scopri la nuova app: contattateci per una prova e avrete il primo mese gratis.', miss: 'Il museo di La Spezia apre alle dieci.' },
  { rule: 'it.register.courtesy-pronoun-case', hit: 'Gentile signora, Le ringraziamo per la richiesta.', miss: 'Gentile signora, La ringraziamo per la richiesta.' },
  { rule: 'it.register.servility', hit: 'Non esiti a contattarci: resto a completa disposizione per qualsiasi chiarimento.', miss: 'Per domande, risponda a questa mail.' },
  { rule: 'it.register.hype', hit: 'Un sistema rivoluzionario con prestazioni straordinarie.', miss: 'Un sistema con copie ogni 15 minuti.' },
  { rule: 'it.register.hedge-stack', hit: 'Il farmaco potrebbe potenzialmente ridurre i sintomi.', miss: 'Il farmaco potrebbe ridurre i sintomi.' },
  { rule: 'it.register.bureaucratese', hit: 'A livello di costi, si fa presente che il canone aumenterà.', miss: 'Al rinnovo il canone aumenterà.' },
  { rule: 'it.register.announcement-gush', hit: 'Sono entusiasta di annunciare che da lunedì lavoro in Cantieri Sorbi.', miss: 'Da lunedì lavoro in Cantieri Sorbi.' },

  // quotes
  { rule: 'it.quotes.quote-style-mix', hit: 'Ha parlato di «svolta», di «rilancio» e di "anno decisivo".', miss: 'Ha parlato di «svolta» e di «anno decisivo».' },
  { rule: 'it.quotes.quote-style-mix', hit: 'Disse “sì” e “no”, poi «forse».', miss: 'Il titolo è «Il libro “perduto”», non altro.' },
  { rule: 'it.quotes.foreign-guillemets', hit: 'La Cancelleria parla di « semplificazione ».', miss: 'La Cancelleria parla di «semplificazione».' },
  { rule: 'it.quotes.foreign-guillemets', hit: 'Lo chiamano »progetto« da anni.' },
  { rule: 'it.quotes.punctuation-inside', hit: 'Ha parlato di «crescita,» poi ha cambiato tema.', miss: 'Ha parlato di «crescita», poi ha cambiato tema.' },
  { rule: 'it.quotes.cosiddetto-quotes', hit: 'Il cosiddetto «metodo Ronchi» promette molto.', miss: 'Il cosiddetto metodo Ronchi promette molto.' },
  { rule: 'it.quotes.foreign-words-quoted', hit: 'Il "team" ha fatto una "call" con il cliente.', miss: 'Il team ha fatto una call con il cliente.' },

  // variants
  { rule: 'it.variants.ch-it-vocabulary', hit: 'Serve la licenza di condurre; la patente di guida italiana vale un anno. Il posteggio è gratuito.', miss: 'Serve la licenza di condurre e il posteggio è gratuito.' },
  { rule: 'it.variants.ch-it-vocabulary', hit: 'Il natel è in carica.', miss: 'Il cellulare è in carica.', variant: 'it-IT' },
  { rule: 'it.variants.ch-it-vocabulary', hit: 'Serve la patente di guida.', miss: 'Serve la licenza di condurre.', variant: 'it-CH' },
  { rule: 'it.variants.natel-cellulare', hit: 'Il natel è in azione; chi compra un cellulare online ritira il cellulare il giorno dopo.', miss: 'Il natel è in carica e il natel di riserva anche.' },
  { rule: 'it.variants.ch-amount-format', hit: 'Quota: CHF 1.250,00 entro aprile.', miss: "Quota: CHF 1'250.00 entro aprile.", variant: 'it-CH' },
  { rule: 'it.variants.date-format', hit: 'Consegna il 12/03/2025, ritiro il 14.03.2025 e pagamento il 20/03/2025.', miss: 'Consegna il 12/03/2025 e ritiro il 14/03/2025.' },
  { rule: 'it.variants.date-format', hit: 'Iscrizioni entro il 31/03.', miss: 'Iscrizioni entro il 31.03.2025.', variant: 'it-CH' },
  { rule: 'it.variants.wrong-institutions', hit: 'La Regione Ticino ha approvato il contributo.', miss: 'Il Cantone Ticino ha approvato il contributo.' },

  // formatting
  { rule: 'it.formatting.closing-heading', hit: '## Conclusione', miss: '## Risultati' },
  { rule: 'it.formatting.english-capitals', hit: 'Il corso di Tedesco inizia Martedì 4 Febbraio.', miss: 'Il corso di tedesco inizia martedì 4 febbraio.' },
];

describe('it rules', () => {
  testRuleCases(L, CASES);
});

describe('it built-in checks', () => {
  test('uniform sentence lengths', () => {
    const t = 'Il servizio aiuta i team a condividere file. Il sistema registra ogni modifica fatta lì. Gli utenti commentano ogni documento in fretta. La piattaforma si collega a molti servizi.';
    expect(ids(t, L)).toContain('it.rhythm.uniform-sentences');
    expect(ids('Si è rotto. Abbiamo passato tutto il martedì pomeriggio a scoprire che durante l’aggiornamento era cambiata una sola opzione di configurazione. Ora va. La correzione è nella 2.3.1.', L)).not.toContain('it.rhythm.uniform-sentences');
  });
  test('uniform paragraphs', () => {
    const p = 'Il negozio apre alle nove e chiude alle sette. Il sabato resta aperto fino alle sei.';
    expect(ids([p, p, p, p].join('\n\n'), L)).toContain('it.rhythm.uniform-paragraphs');
  });
  test('repeated openers', () => {
    expect(ids('Noi pianifichiamo. Noi costruiamo. Noi consegniamo. Poi riposiamo.', L)).toContain('it.rhythm.repeated-openers');
  });
  test('connector chains', () => {
    expect(ids('Tuttavia, è lento. Pertanto, lo cambiamo. Infine, lo misuriamo. Era maggio.', L)).toContain('it.rhythm.connector-chain');
    expect(ids('È lento. Lo cambiamo, quindi. Lo misuriamo a maggio.', L)).not.toContain('it.rhythm.connector-chain');
  });
  test('dash habit: spaced em dashes count, Italian en dashes do not', () => {
    expect(ids('Funziona — quasi sempre. L’API — quella vecchia — è lenta. Le correzioni — presto.', L)).toContain('it.punctuation.dash-habit');
    expect(ids('Funziona – quasi sempre. L’API – quella vecchia – è lenta. Le correzioni – presto.', L)).not.toContain('it.punctuation.dash-habit');
  });
  test('exclamations', () => {
    expect(ids('Ottimo! Fantastico! Evviva! Fatto.', L)).toContain('it.punctuation.exclamations');
    expect(ids('Complimenti per la promozione! Ci vediamo lunedì.', L)).not.toContain('it.punctuation.exclamations');
  });
  test('bold sprinkled through prose', () => {
    expect(ids('Uno strumento **veloce**, **economico**, **semplice** e **sicuro**.', L)).toContain('it.formatting.bold-sprinkle');
  });
  test('bold-lead lists', () => {
    expect(ids('- **Costi:** più bassi.\n- **Tempi:** più rapidi.\n- **Qualità:** invariata.', L)).toContain('it.formatting.bold-lead-list');
    expect(ids('- costi più bassi\n- tempi più rapidi\n- stessa qualità', L)).not.toContain('it.formatting.bold-lead-list');
  });
  test('emoji bullets', () => {
    expect(ids('- 🚀 Veloce\n- ✅ Sicuro', L)).toContain('it.formatting.emoji-bullets');
    expect(ids('- Veloce\n- Sicuro', L)).not.toContain('it.formatting.emoji-bullets');
  });
  test('English Title Case in headings', () => {
    expect(ids('# Come Scegliere Il Miglior Mutuo Per La Tua Casa', L)).toContain('it.formatting.title-case');
    expect(ids('# Come scegliere il mutuo per la casa', L)).not.toContain('it.formatting.title-case');
    expect(ids('# Introduzione a Gomitolo', L)).not.toContain('it.formatting.title-case');
    expect(ids('## Il bando della Regione Lombardia per il 2025', L)).not.toContain('it.formatting.title-case');
  });
});

describe('it variants', () => {
  const swiss = 'Per il corso serve la licenza di condurre. Il posteggio davanti alla sede è gratuito.';
  const italian = 'Per il corso serve la patente di guida. Il parcheggio multipiano è a due passi.';

  test('Swiss vocabulary is quiet without a variant and flagged for it-IT', () => {
    expect(ids(swiss, L)).not.toContain('it.variants.ch-it-vocabulary');
    expect(findings(swiss, L, 'it-IT').filter((f) => f.rule === 'it.variants.ch-it-vocabulary').map((f) => f.text)).toEqual(['licenza di condurre', 'posteggio']);
    expect(ids(swiss, L, 'it-CH')).not.toContain('it.variants.ch-it-vocabulary');
  });

  test('Italian vocabulary is flagged for it-CH, with the sides named', () => {
    const f = findings(italian, L, 'it-CH').filter((x) => x.rule === 'it.variants.ch-it-vocabulary');
    expect(f.map((x) => x.text)).toEqual(['patente di guida', 'parcheggio multipiano']);
    expect(f[0]?.message).toContain('it-IT');
    expect(f[0]?.message).toContain('it-CH');
    expect(ids(italian, L, 'it-IT')).not.toContain('it.variants.ch-it-vocabulary');
  });

  test('San Marino and the Vatican count as Italian usage', () => {
    expect(ids(swiss, L, 'it-SM')).toContain('it.variants.ch-it-vocabulary');
    expect(ids(swiss, L, 'it-VA')).toContain('it.variants.ch-it-vocabulary');
  });

  test('franc amounts in the Italian format are only flagged for it-CH', () => {
    const t = 'La quota è di CHF 1.250,00 e si paga entro marzo.';
    expect(ids(t, L, 'it-CH')).toContain('it.variants.ch-amount-format');
    expect(ids(t, L)).not.toContain('it.variants.ch-amount-format');
    expect(ids(t, L, 'it-IT')).not.toContain('it.variants.ch-amount-format');
  });

  test('date formats follow the variant', () => {
    expect(ids('Il corso parte il 07.04.2025.', L, 'it-IT')).toContain('it.variants.date-format');
    expect(ids('Il corso parte il 07/04/2025.', L, 'it-CH')).toContain('it.variants.date-format');
    expect(ids('Il corso parte il 07/04/2025.', L)).not.toContain('it.variants.date-format');
  });

  test('natel and cellulare are a consistency check outside Italy', () => {
    const t = 'Il natel è carico; il cellulare di riserva no, e nemmeno l’altro cellulare.';
    expect(ids(t, L)).toContain('it.variants.natel-cellulare');
    expect(ids(t, L, 'it-CH')).toContain('it.variants.natel-cellulare');
    expect(ids(t, L, 'it-IT')).not.toContain('it.variants.natel-cellulare');
  });
});
