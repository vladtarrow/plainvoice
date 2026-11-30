import { atStart, B, E, words } from '../text';
import type { LanguagePack } from '../types';

/**
 * Italian. Catalogue: skills/plainvoice-it/tells.md.
 * Weights: 3 = near-certain machine habit, 2 = clear tell, 1 = weak alone (often with minCount).
 * No defaultVariant: it-CH vocabulary is only flagged when --variant it-IT is given, or when a text mixes both.
 */

/** Every "a b" combination of two phrase lists (verb + object). */
const cross = (a: string[], b: string[]): string[] => a.flatMap((x) => b.map((y) => `${x} ${y}`));
const re = (src: string, flags = 'iu'): RegExp => new RegExp(src, flags);

const IT_VARIANTS = ['it-IT', 'it-SM', 'it-VA'];

const ROLE_VERBS = ['svolge', 'svolgono', 'svolgere', 'svolgendo', 'riveste', 'rivestono', 'rivestire', 'ricopre', 'ricoprono', 'ricoprire', 'assume', 'assumono', 'assumere'];
const ROLE_ADJ = ['fondamentale', 'cruciale', 'chiave', 'centrale', 'determinante', 'essenziale', 'decisivo', 'strategico', 'di primo piano', 'primario', 'significativo'];

const PROCEED = ['procedere', 'procede', 'procederà', 'procederemo', 'procediamo', 'si procede', 'si procederà', 'provvedere', 'provvede', 'provvederà', 'provvederemo', 'provvediamo'];

const SUPPORT = ['supportare', 'supportato', 'supportata', 'supportati', 'supportate', 'supportiamo', 'supporta', 'supportano', 'supportando'];
const PEOPLE = ['il team', 'i colleghi', 'le colleghe', 'i clienti', 'il cliente', 'i dipendenti', 'gli utenti', 'le persone', 'gli studenti', 'le famiglie', 'la squadra', 'i collaboratori', 'le aziende', 'le imprese', 'i ragazzi', 'i pazienti'];
const IMPLEMENT = ['implementare', 'implementato', 'implementata', 'implementati', 'implementate', 'implementiamo', 'implementa', 'implementano', 'implementando', 'implementazione di'];
const PLANS = ['strategie', 'una strategia', 'la strategia', 'nuove strategie', 'il cambiamento', 'cambiamenti', 'misure', 'le misure', 'nuove misure', 'politiche', 'azioni', 'il nuovo processo', 'nuovi processi', 'buone pratiche', 'soluzioni', 'iniziative', 'un piano', 'il piano', 'la riforma', 'riforme'];
const ADDRESS = ['indirizzare', 'indirizzato', 'indirizzata', 'indirizziamo', 'indirizza', 'indirizzando'];
const ISSUES = ['il problema', 'un problema', 'i problemi', 'la questione', 'le questioni', 'la criticità', 'le criticità', 'le sfide', 'le esigenze'];

const it: LanguagePack = {
  code: 'it',
  name: 'Italiano',
  englishName: 'Italian',
  variants: ['it-IT', 'it-CH', 'it-SM', 'it-VA'],
  units: 'words',
  abbreviations: [
    'sig', 'sigg', 'dott', 'prof', 'avv', 'ing', 'arch', 'geom', 'rag', 'egr', 'gent', 'spett', 'ecc', 'pag', 'pagg', 'cfr', 'es',
    'p.es', 'ca', 'nr', 'tel', 'fr', 'art', 'artt', 'cap', 'vol', 'rif', 'all', 'cit', 'ed', 's.p.a', 's.r.l', 'ss', 'segg',
  ],
  detect: {
    stopwords: ['il', 'lo', 'la', 'i', 'gli', 'le', 'di', 'del', 'della', 'dei', 'degli', 'delle', 'che', 'e', 'è', 'un', 'una', 'uno', 'per', 'in', 'con', 'non', 'si', 'da', 'al', 'alla', 'sono', 'ma', 'come', 'più', 'anche', 'questo', 'questa', 'nel', 'nella', 'sul', 'perché', 'già', 'tra', 'ha', 'hanno', 'essere', 'molto'],
    hints: /zion[ei](?!\p{L})|(?<![\p{L}])gli(?!\p{L})|(?<![\p{L}])(?:dell|nell|all|sull|dall)['’]|ità(?!\p{L})|più|può|perché/u,
  },
  rules: [
    // ── phrases ──────────────────────────────────────────────────────────────
    {
      id: 'it.phrases.opening-world',
      category: 'phrases',
      weight: 3,
      message: 'Apertura sul mondo di oggi, buona per qualsiasi argomento: comincia dal fatto.',
      patterns: [
        words([
          'nel mondo di oggi', 'nel mondo odierno', 'nel mondo attuale', "nell'era digitale", "nell'era moderna", "nell'epoca attuale",
          "nell'epoca odierna", "nell'odierno panorama", "nell'attuale panorama", 'nel panorama attuale', 'nel panorama odierno',
          'in un mondo sempre più', 'in un mondo in continua evoluzione', 'in un mondo in costante evoluzione',
          'in un panorama in continua evoluzione', 'in un contesto in continua evoluzione', 'in un mercato in continua evoluzione',
          'nel frenetico mondo', 'oggi più che mai', "viviamo in un'epoca", 'viviamo in un mondo',
        ]),
      ],
    },
    {
      id: 'it.phrases.importance-frame',
      category: 'phrases',
      weight: 3,
      message: 'Cornice che dichiara importanza o certezza invece di mostrarla: togli la cornice e lascia il fatto.',
      patterns: [
        words([
          'è importante sottolineare', 'è importante notare', 'è importante ricordare', 'è importante evidenziare', 'è importante precisare',
          "e' importante sottolineare", "e' importante notare", 'è fondamentale sottolineare', 'è fondamentale ricordare',
          'è bene sottolineare', 'vale la pena sottolineare', 'vale la pena ricordare', 'vale la pena notare', 'vale la pena evidenziare',
          'occorre precisare che', 'occorre sottolineare che', 'non bisogna dimenticare che', 'va sottolineato che', 'va evidenziato che',
          'va da sé che', 'è doveroso sottolineare', 'giova ricordare', 'senza ombra di dubbio', 'è innegabile che', 'è innegabile come',
          'è indubbio che',
        ]),
      ],
    },
    {
      id: 'it.phrases.key-role',
      category: 'phrases',
      weight: 3,
      message: 'Il «ruolo fondamentale» dice che una cosa conta senza dire come: scrivi che effetto ha, con un verbo.',
      patterns: [words(['gioc* un ruolo', ...cross(ROLE_VERBS, ROLE_ADJ.map((a) => `un ruolo ${a}`))])],
    },
    {
      id: 'it.phrases.importance-adjectives',
      category: 'phrases',
      weight: 1,
      minCount: 3,
      per100: 0.5,
      message: 'Aggettivi di importanza a grappoli: tienine uno dove è vero e per il resto scrivi la conseguenza.',
      patterns: [words(['fondamentale', 'fondamentali', 'cruciale', 'cruciali', 'essenziale', 'essenziali', 'imprescindibile', 'imprescindibili', 'determinante', 'determinanti', 'strategico', 'strategica', 'strategici', 'strategiche'])],
    },
    {
      id: 'it.phrases.vero-e-proprio',
      category: 'phrases',
      weight: 2,
      message: '«Un vero e proprio» gonfia una metafora: toglilo, e se la metafora non regge da sola, scrivi la cosa.',
      patterns: [words(['un vero e proprio', 'una vera e propria', 'veri e propri', 'vere e proprie'])],
    },
    {
      id: 'it.phrases.stock-imagery',
      category: 'phrases',
      weight: 2,
      message: 'Immagine da comunicato o da dépliant: descrivi quello che c’è (luogo, piatto, funzione, prezzo).',
      patterns: [
        words([
          'una marcia in più', 'un tassello fondamentale', 'una pietra miliare', 'la chiave di volta', 'a portata di clic', 'a portata di click',
          'incastonato tra', 'incastonata tra', 'incastonato nel', 'incastonata nel', 'incastonato nella', 'incastonata nella', 'cuore pulsante',
          'connubio perfetto', 'tra tradizione e innovazione', 'un mix unico', 'un mix perfetto', 'sapori autentici',
          "un'esperienza indimenticabile", 'eccellenze del territorio', 'perla nascosta', 'gemma nascosta', 'scrigno di tesori',
          'angolo di paradiso',
        ]),
      ],
    },
    {
      id: 'it.phrases.dive-journey',
      category: 'phrases',
      weight: 2,
      message: 'Tuffi, viaggi e scoperte applicati a un argomento qualsiasi: comincia dal contenuto.',
      patterns: [
        words([
          'immergiamoci', 'immergersi nel mondo', "immergersi nell'universo", 'tuffiamoci', 'tuffarsi nel mondo', 'addentriamoci',
          'esploriamo insieme', 'scopriamo insieme', 'un viaggio alla scoperta', 'svelare i segreti', 'sveliamo i segreti',
          "nell'affascinante mondo", 'nel mondo affascinante', "l'affascinante mondo",
        ]),
      ],
    },
    {
      id: 'it.phrases.unlock-potential',
      category: 'phrases',
      weight: 2,
      message: 'Promessa di trasformazione senza contenuto: scrivi che cosa cambia, per chi e di quanto.',
      patterns: [
        words([
          'sblocc* il potenziale', 'sblocc* il pieno potenziale', 'sblocc* tutto il potenziale', 'liber* il potenziale',
          'liber* il pieno potenziale', 'liber* tutto il potenziale', 'esprimere tutto il potenziale', 'al livello successivo',
          'al prossimo livello', 'cambi* le regole del gioco', 'rivoluzion* il modo in cui', 'rivoluziona il tuo', 'rivoluziona la tua',
          'rivoluzionerà il',
        ]),
      ],
    },
    {
      id: 'it.phrases.corporate-buzzwords',
      category: 'phrases',
      weight: 1,
      minCount: 2,
      message: 'Gergo aziendale che si attacca a tutto: sostituiscilo con il dato che lo giustifica, o toglilo.',
      patterns: [
        words([
          'a 360 gradi', 'a trecentosessanta gradi', 'a tutto tondo', 'valore aggiunto', 'approccio olistico', 'sinergia', 'sinergie',
          'sinergico', 'sinergica', 'ecosistema', 'soluzioni innovative', 'soluzione innovativa', "all'avanguardia", 'eccellenza',
          'sfide e opportunità', 'best practice', 'best practices', 'know-how', 'mindset', 'game changer', 'win-win', 'cambio di paradigma',
        ]),
      ],
    },
    {
      id: 'it.phrases.vague-quantity',
      category: 'phrases',
      weight: 1,
      minCount: 2,
      message: 'Quantità vaga al posto di un numero: scrivi il numero, o usa una parola semplice come «molti».',
      patterns: [
        words([
          'una vasta gamma di', "un'ampia gamma di", "un'ampia varietà di", 'una vasta scelta di', "un'ampia scelta di",
          'una vasta selezione di', 'molteplici', 'svariati', 'svariate', 'una miriade di', 'una pluralità di', 'una moltitudine di',
          'innumerevoli',
        ]),
      ],
    },
    {
      id: 'it.phrases.content-announcement',
      category: 'phrases',
      weight: 2,
      message: 'Annuncio del contenuto invece del contenuto: parti dalla prima informazione utile.',
      patterns: [
        words([
          'in questo articolo vedremo', 'in questo articolo scopriremo', 'in questo articolo esploreremo', 'in questo articolo analizzeremo',
          'in questo articolo andremo', 'in questo articolo parleremo', 'in questa guida vedremo', 'in questa guida completa',
          'guida completa', 'guida definitiva', "tutto quello che c'è da sapere", "tutto ciò che c'è da sapere",
          'tutto quello che devi sapere', 'tutto ciò che devi sapere', 'tutto quello che bisogna sapere', 'vediamo insieme',
          'facciamo chiarezza', 'andiamo con ordine', 'partiamo dalle basi',
        ]),
      ],
    },
    {
      id: 'it.phrases.connectors',
      category: 'phrases',
      weight: 1,
      minCount: 2,
      per100: 0.4,
      message: 'Connettivo da tema scolastico in apertura di frase: quasi sempre il nesso si capisce senza.',
      patterns: [
        words(['inoltre', 'in aggiunta', 'oltre a ciò', 'allo stesso tempo', "d'altra parte", 'detto questo', 'non da ultimo', 'last but not least', 'in primo luogo', 'in secondo luogo', 'parallelamente'], { start: true }),
      ],
    },
    {
      id: 'it.phrases.wrap-up',
      category: 'phrases',
      weight: 2,
      message: 'Chiusura che annuncia la fine e riassume: chiudi sull’ultima informazione o sul passo successivo.',
      patterns: [
        words(['in conclusione', 'in sintesi', 'per concludere', 'in definitiva', 'tirando le somme', 'alla luce di quanto detto', 'alla luce di quanto esposto', 'alla luce di quanto visto', 'alla fine dei conti', 'ricapitolando', 'riassumendo', 'in poche parole', 'in ultima analisi', 'insomma'], { start: true }),
      ],
    },
    {
      id: 'it.phrases.chatbot-leftover',
      category: 'phrases',
      weight: 3,
      message: 'Residuo della risposta di un assistente: cancellalo.',
      patterns: [
        atStart(String.raw`(?:Certo|Certamente|Assolutamente|Volentieri|Perfetto|Ottimo)!\s+(?:Ecco|Di\s+seguito|Qui\s+sotto)`),
        words([
          'ottima domanda', 'bella domanda', 'ecco a te', 'ecco la versione rivista', 'ecco una versione rivista', 'ecco una versione migliorata',
          'ecco una versione riscritta', 'ecco il testo riscritto', 'ecco una bozza', 'ecco una possibile versione',
          'spero che questo ti sia utile', 'spero che ti sia utile', 'spero ti sia utile', 'spero che questo sia utile',
          'spero che questa risposta ti sia utile', 'spero di esserti stato utile', 'spero di esserti stata utile',
          'spero che queste informazioni ti siano utili', 'spero che queste informazioni siano utili', 'fammi sapere se hai bisogno',
          'fammi sapere se vuoi', 'sono qui per aiutarti', 'posso aiutarti in altro modo', 'posso aiutarti con altro',
          'come modello linguistico', 'in quanto modello linguistico', 'come intelligenza artificiale', 'in quanto intelligenza artificiale',
        ]),
      ],
    },
    {
      id: 'it.phrases.cta',
      category: 'phrases',
      weight: 2,
      message: 'Invito da televendita: fuori dalla pubblicità toglilo, dentro basta un invito preciso.',
      patterns: [
        words(["non perdere l'occasione", 'non lasciarti sfuggire', 'cosa aspetti', 'che cosa aspetti', 'provalo subito', 'provala subito', 'scoprilo subito', 'scoprila subito', 'scopri subito', 'dì addio', "di' addio", 'dai il benvenuto', 'ma non è tutto']),
      ],
    },

    // ── structures ───────────────────────────────────────────────────────────
    {
      id: 'it.structures.non-solo-ma-anche',
      category: 'structures',
      weight: 2,
      minCount: 2,
      message: '«Non solo… ma anche…» a ripetizione trasforma ogni somma in una sorpresa: usa «e», o tieni solo la cosa che conta.',
      patterns: [words(['non solo … ma anche', 'non soltanto … ma anche', 'non solo … bensì', 'non soltanto … bensì', 'non solo … ma pure', 'non solo … ma soprattutto'])],
    },
    {
      id: 'it.structures.not-x-but-y',
      category: 'structures',
      weight: 3,
      message: 'Contrasto con un’obiezione che nessuno ha fatto («non è X: è Y»): afferma Y e basta.',
      patterns: [
        re(String.raw`${B}non\s+(?:è|sono|era|erano)\s+(?:solo|soltanto|solamente|semplicemente)\s+[^.!?\n]{1,60}?[,:;—–]\s*(?:ma\s+)?(?:è|sono|era|erano|si\s+tratta)${E}`),
        re(String.raw`${B}non\s+si\s+tratta\s+(?:solo\s+|soltanto\s+|semplicemente\s+|più\s+)?di\s+[^.!?\n]{1,60}?[,;:—–]?\s+(?:ma|bensì)\s+(?:(?:di|del|dello|della|dei|degli|delle)${E}|dell['’])`),
        re(String.raw`${B}non\s+(?:è|sono)\s+(?:un|una|uno)\s+(?:lusso|optional|opzione|formalità|dettaglio|capriccio|accessorio)\s*[,:;—–]\s*(?:ma\s+)?(?:è|sono)${E}`),
        atStart(String.raw`Più\s+che\s+(?:un['’]|(?:un|una|uno)\s+)[^,.!?\n]{1,40},\s+(?:un['’]|(?:un|una|uno)\s)`),
      ],
    },
    {
      id: 'it.structures.triads',
      category: 'structures',
      weight: 1,
      minCount: 3,
      per100: 0.6,
      message: 'Terne di aggettivi o di nomi a ripetizione: tieni gli elementi che dicono qualcosa, anche se sono due.',
      patterns: [re(String.raw`(?<![\p{L}\p{N}'’-])\p{L}[\p{Ll}'’-]{2,},\s+\p{Ll}[\p{Ll}'’-]{2,},?\s+(?:e|ed|o)\s+\p{Ll}[\p{Ll}'’-]{2,}(?![\p{L}\p{N}])`, 'u')],
    },
    {
      id: 'it.structures.staged-reveal',
      category: 'structures',
      weight: 3,
      message: 'Rivelazione a domanda («Il risultato? …»): scrivi il risultato nella frase.',
      patterns: [
        atStart(String.raw`(?:E\s+|Ma\s+)?(?:Il|La|Lo|I|Le|Gli|L['’])\s*(?:risultato|risultati|segreto|motivo|problema|bello|trucco|punto|risposta|verità|soluzione|novità|vantaggio|vantaggi|obiettivo|effetto|conclusione|morale|differenza|chiave|prezzo|costo)\s*\?`),
        atStart(String.raw`Perché\s+(?:è|sono)\s+(?:così\s+)?(?:importante|importanti|fondamentale|fondamentali|utile|utili|cruciale|cruciali)\s*\?\s+Perché`),
        words(['cosa significa per te', 'che cosa significa per te', 'cosa vuol dire per te', 'che cosa vuol dire per te', 'cosa significa tutto questo']),
      ],
    },
    {
      id: 'it.structures.whether-you',
      category: 'structures',
      weight: 2,
      message: '«Che tu sia… o…» parla a tutti e a nessuno: scrivi per chi è il testo, o togli la formula.',
      patterns: [
        re(String.raw`${B}(?:che|sia\s+che)\s+tu\s+(?:sia|stia|abbia|voglia|faccia|cerchi|preferisca|lavori|viva)\s+[^.!?\n]{1,60}?\s+o\s+`),
        words(['che si tratti di … o di'], { start: true }),
        words(['dai più piccoli ai più grandi', 'dai principianti agli esperti', 'dai neofiti agli esperti', 'dai principianti ai professionisti']),
      ],
    },
    {
      id: 'it.structures.gerund-tail',
      category: 'structures',
      weight: 2,
      message: 'Coda al gerundio che attacca un beneficio vago al fatto: tagliala, o fanne una frase con il suo soggetto.',
      patterns: [
        re(String.raw`,\s+(?:così\s+)?(?:garantendo|contribuendo|permettendo|consentendo|rendendo|offrendo|favorendo|promuovendo|assicurando|evidenziando|sottolineando|dimostrando|testimoniando|confermando|rafforzando|aprendo\s+la\s+strada|ponendo\s+le\s+basi|segnando)${E}`),
        re(String.raw`,\s+(?:a\s+testimonianza|a\s+dimostrazione|il\s+che\s+(?:dimostra|conferma|sottolinea|evidenzia|testimonia|rende))${E}`),
      ],
    },
    {
      id: 'it.structures.nominal-style',
      category: 'structures',
      weight: 1,
      minCount: 2,
      message: 'Stile nominale da circolare («procedere alla verifica»): usa il verbo pieno («verificare»).',
      patterns: [
        words(cross(PROCEED, ['al', 'alla', 'allo', 'alle', 'ai', 'agli'])),
        re(String.raw`${B}(?:procedere|procede|procederà|procederemo|procediamo|provvedere|provvede|provvederà|provvederemo|provvediamo)\s+all['’](?=\p{L})`),
        words([
          'effettu* una verifica', 'effettu* un controllo', 'effettu* i controlli', 'effettu* il pagamento', 'effettu* un pagamento',
          'effettu* un acquisto', "effettu* l'acquisto", "effettu* un'analisi", "effettu* l'analisi", 'effettu* una prenotazione',
          "effettu* l'ordine", "effettu* l'accesso", "effettu* l'iscrizione", 'effettu* la registrazione', 'effettuazione',
          'porre in essere', 'messa in atto', 'dare luogo a', 'dà luogo a',
        ]),
      ],
    },
    {
      id: 'it.structures.effettuato-passive',
      category: 'structures',
      weight: 2,
      message: 'Passivo con «viene effettuato» che nasconde chi agisce: usa la forma attiva con il soggetto vero.',
      patterns: [
        words([
          'viene effettuat*', 'vengono effettuat*', 'verrà effettuat*', 'verranno effettuat*', 'veniva effettuat*', 'venivano effettuat*',
          'viene messo a disposizione', 'viene messa a disposizione', 'vengono messi a disposizione', 'vengono messe a disposizione',
          'verrà messo a disposizione', 'verrà messa a disposizione',
        ]),
      ],
    },
    {
      id: 'it.structures.andare-a',
      category: 'structures',
      weight: 2,
      message: '«Andare a» più infinito senza movimento («andiamo a vedere»): usa il verbo semplice («vediamo»).',
      patterns: [
        re(String.raw`${B}(?:andiamo|andremo|andrò|andrete|andate|vado|va|vanno|andando|andrà|andranno|andava|andavano|andare)\s+ad?\s+(?:vedere|analizzare|scoprire|esaminare|approfondire|spiegare|illustrare|esplorare|definire|impattare|incidere|influire|migliorare|regolare|modificare|sostituire|integrare|ottimizzare|configurare|implementare|toccare|individuare|elencare|presentare|descrivere|trattare|valutare|considerare|risolvere|colpire|ridurre|aumentare|potenziare|completare|arricchire|semplificare)${E}`),
      ],
    },
    {
      id: 'it.structures.piuttosto-che-or',
      category: 'structures',
      weight: 2,
      message: '«Piuttosto che» usato come «o»: significa «anziché»; per un’alternativa scrivi «o» oppure «sia… sia…».',
      patterns: [
        re(String.raw`${B}piuttosto\s+che${E}[^.!?\n]{1,60}?${B}piuttosto\s+che${E}`),
        re(String.raw`${B}(?:puoi|potete|può|possono|si\s+può|si\s+possono|è\s+possibile|scegliere\s+tra|scegli\s+tra)${E}[^.!?\n]{1,60}?${B}piuttosto\s+che${E}`),
      ],
    },
    {
      id: 'it.structures.english-calques',
      category: 'structures',
      weight: 2,
      message: 'Calco dall’inglese («fa senso», «alla fine della giornata»): usa la forma italiana («ha senso», «in fin dei conti»).',
      patterns: [
        re(String.raw`${B}(?<!(?:mi|ti|gli|le|ci|vi)\s)(?:fa|fanno|fare|faceva|farebbe|farà)\s+senso${E}`),
        words([
          'spero che questa email ti trovi bene', 'spero che questa mail ti trovi bene', 'spero che questa e-mail ti trovi bene',
          'spero che questo messaggio ti trovi bene', 'spero che questa email la trovi bene', 'spero che questa mail la trovi bene',
          'spero che questa email vi trovi bene', 'assolutamente sì', 'decisioni informate', 'una decisione informata', 'scelte informate',
          'sulla stessa pagina', 'altamente raccomandat*', 'altamente consigliat*',
        ]),
        words(['alla fine della giornata,'], { start: true }),
      ],
    },
    {
      id: 'it.structures.false-friends',
      category: 'structures',
      weight: 2,
      message: 'Falso amico dall’inglese («ho realizzato che», «supportare il team», «implementare strategie»): usa «ho capito», «aiutare», «attuare».',
      patterns: [
        re(String.raw`${B}(?:ho|hai|ha|abbiamo|avete|hanno|aver|avere|avendo|avevo|aveva)\s+realizzato\s+(?:che|quanto|come|di\s+(?:aver|avere|essere))${E}`),
        re(String.raw`${B}(?:realizzare|realizzo|realizzi|realizza|realizziamo|realizzando)\s+(?:che|quanto)${E}`),
        words([...cross(SUPPORT, PEOPLE), 'va supportato', 'va supportata', 'vanno supportati', 'vanno supportate', 'andava supportato', 'andava supportata', 'andavano supportati']),
        words(cross(IMPLEMENT, PLANS)),
        words(['in modo consistente', 'in maniera consistente', ...cross(ADDRESS, ISSUES)]),
      ],
    },
    {
      id: 'it.structures.vague-sources',
      category: 'structures',
      weight: 2,
      message: 'Fonte senza nome («numerosi studi dimostrano»): nomina la fonte se il testo la dà, altrimenti segnalala senza inventarla.',
      patterns: [
        words([
          'numerosi studi dimostr*', 'numerosi studi hanno dimostrato', 'numerosi studi confermano', 'diversi studi dimostr*',
          'diversi studi hanno dimostrato', 'molti studi dimostr*', 'studi recenti dimostr*', 'recenti studi dimostr*',
          'diverse ricerche dimostr*', 'numerose ricerche dimostr*', 'numerose ricerche confermano', 'diverse ricerche suggeriscono',
          'numerosi studi suggeriscono', 'gli esperti concordano', 'gli esperti sono concordi', 'la scienza dimostra',
          'è scientificamente provato', 'è scientificamente dimostrato', 'secondo molti esperti', 'molti esperti ritengono',
        ]),
      ],
    },

    // ── rhythm ───────────────────────────────────────────────────────────────
    {
      id: 'it.rhythm.moral-closer',
      category: 'rhythm',
      weight: 2,
      message: 'Morale di repertorio in fondo al paragrafo: chiudi sull’ultimo fatto e togli il commento.',
      patterns: [
        words([
          'e questo fa tutta la differenza', 'e questo fa la differenza', 'ed è questo che fa la differenza', 'un dettaglio non da poco',
          'un dettaglio da non sottovalutare', 'un aspetto da non sottovalutare', 'un aspetto da non trascurare',
          'un elemento da non sottovalutare', 'ed è proprio questo il punto', 'e questo cambia tutto', 'perché, alla fine, è questo che conta',
          'alla fine, è questo che conta', 'ed è questo che conta',
        ]),
      ],
    },
    {
      id: 'it.rhythm.adjective-pairs',
      category: 'rhythm',
      weight: 1,
      minCount: 2,
      message: 'Coppie fisse di aggettivi una dopo l’altra: scegli l’aggettivo più preciso e tieni il secondo solo se aggiunge qualcosa.',
      patterns: [
        words([
          'semplice e intuitiv*', 'semplici e intuitiv*', 'facile e intuitiv*', 'rapido ed efficace', 'rapida ed efficace', 'rapidi ed efficaci',
          'veloce ed efficace', 'veloci ed efficaci', 'semplice ed efficace', 'semplici ed efficaci', 'chiaro e conciso', 'chiara e concisa',
          'chiari e concisi', 'moderno e funzionale', 'moderna e funzionale', 'moderni e funzionali', 'sicuro e affidabile',
          'sicura e affidabile', 'sicuri e affidabili', 'pratico e veloce', 'pratica e veloce', 'facile e veloce', 'semplice e veloce',
          'efficace ed efficiente', 'efficiente ed efficace', 'snello e flessibile', 'snella e flessibile', 'unico e irripetibile',
          'unica e irripetibile', 'innovativo e sostenibile', 'innovativa e sostenibile', 'facile e immediato', 'semplice e immediato',
        ]),
      ],
    },

    // ── punctuation ──────────────────────────────────────────────────────────
    {
      id: 'it.punctuation.apostrophe-for-accent',
      category: 'punctuation',
      weight: 2,
      message: "Apostrofo al posto dell’accento («E'», «perche'»): scrivi «È», «perché», «più».",
      patterns: [
        re(String.raw`(?<![\p{L}\p{M}\p{N}_'’])E['’](?=[ \t]+\p{L})`, 'u'),
        words([
          "perche'", "poiche'", "affinche'", "benche'", "finche'", "piu'", "gia'", "cosi'", "pero'", "puo'", "citta'", "universita'",
          "attivita'", "qualita'", "possibilita'", "societa'", "verita'", "liberta'", "realta'", "novita'", "eta'", "meta'", "lunedi'",
          "martedi'", "mercoledi'", "giovedi'", "venerdi'", "virtu'", "caffe'", "c'e'",
        ]),
      ],
    },
    {
      id: 'it.punctuation.apostrophe-errors',
      category: 'punctuation',
      weight: 2,
      message: "Apostrofo sbagliato o mancante («pò», «qual'è», «un'altro»): scrivi «po'», «qual è», «un altro».",
      patterns: [
        words(['pò']),
        re(String.raw`${B}un\s+po(?![\p{L}\p{M}\p{N}_'’])`),
        words(["qual'è", "qual'era", "qual'erano"]),
        re(String.raw`${B}un['’](?:altro|amico|uomo|anno|esempio|errore|ufficio|articolo|evento|obiettivo|ordine|utente|indirizzo|aspetto|accordo|elemento|ospite|incontro|intervento|investimento|impegno|orario|ambiente|aiuto|attimo|istante|ingrediente|episodio|abbonamento|allegato|aggiornamento)${E}`),
      ],
    },
    {
      id: 'it.punctuation.accent-errors',
      category: 'punctuation',
      weight: 2,
      message: 'Accento sbagliato («perchè», «nè», «fà», «quì»): scrivi «perché», «né», «fa», «qui».',
      patterns: [
        words([
          'perchè', 'poichè', 'affinchè', 'benchè', 'finchè', 'sicchè', 'purchè', 'giacchè', 'cosicchè', 'nè', 'sè', 'trentatrè', 'ventitrè',
          'quarantatrè', 'cinquantatrè', 'fà', 'stà', 'sò', 'và', 'quà', 'quì', 'blù', 'dì addio', 'dì di sì', 'dì la verità', 'dì la tua', 'dì basta',
        ]),
      ],
    },
    {
      id: 'it.punctuation.english-dash',
      category: 'punctuation',
      weight: 2,
      message: 'Lineetta lunga attaccata alle parole, all’inglese: usa virgole o parentesi, o la lineetta media con gli spazi.',
      patterns: [re(String.raw`(?<=[\p{L}\p{N}])—(?=[\p{L}\p{N}])`, 'u')],
    },
    {
      id: 'it.punctuation.oxford-comma',
      category: 'punctuation',
      weight: 2,
      message: 'Virgola prima della «e» finale di un elenco, all’inglese: in italiano l’elenco si chiude senza virgola.',
      patterns: [re(String.raw`(?<![\p{L}\p{N}'’-])[\p{L}'’-]+,\s+[\p{L}'’-]+(?:\s+[\p{L}'’-]+)?,\s+(?:e|ed|o|od|oppure)\s+[\p{L}'’-]+(?:\s+[\p{L}'’-]+)?(?=\s*[.;:!?)]|\s*$)`, 'u')],
    },
    {
      id: 'it.punctuation.dramatic-colon',
      category: 'punctuation',
      weight: 2,
      message: 'Due punti a effetto prima della risposta («Il motivo è semplice: …»): scrivi la risposta e basta.',
      patterns: [
        re(String.raw`${B}(?:il\s+motivo\s+è\s+semplice|la\s+risposta\s+è\s+semplice|la\s+ragione\s+è\s+semplice|il\s+segreto\s+è\s+semplice|una\s+cosa\s+è\s+certa|ecco\s+la\s+verità|la\s+verità\s+è\s+(?:una|semplice)|la\s+parola\s+d['’]ordine\s+è(?:\s+una)?|il\s+punto\s+è\s+questo|la\s+chiave\s+è\s+una|la\s+regola\s+è\s+una)\s*:`),
      ],
    },
    {
      id: 'it.punctuation.ellipsis-suspense',
      category: 'punctuation',
      weight: 1,
      minCount: 2,
      message: 'Puntini di sospensione per creare attesa: chiudi la frase con il punto e scrivi la cosa.',
      patterns: [re(String.raw`(?<=\p{L})(?:\.\.\.|…)(?=\s+\p{L})`, 'u')],
    },
    {
      id: 'it.punctuation.space-before',
      category: 'punctuation',
      weight: 2,
      message: 'Spazio prima di «?», «!», «:» o «;», alla francese: in italiano il segno va attaccato alla parola.',
      patterns: [re(String.raw`(?<=[\p{L}\p{N}»”)])[   ][?!;:](?=\s|$)`, 'u')],
    },
    {
      id: 'it.punctuation.english-numbers',
      category: 'punctuation',
      weight: 2,
      message: 'Numero od orario in formato inglese («1,250,000», «3.5%», «7:30 PM»): usa «1.250.000», «3,5%», «19.30».',
      patterns: [
        re(String.raw`(?<![\p{N}.,])\d{1,3}(?:,\d{3}){2,}(?![\p{N}])`, 'u'),
        re(String.raw`(?<![\p{N}.,])\d{1,3},\d{3}\.\d{1,2}(?![\p{N}])`, 'u'),
        re(String.raw`(?<![\p{N}])\d{1,2}(?::\d{2})?\s?(?:AM|PM|A\.M\.|P\.M\.)(?![\p{L}])`, 'u'),
        re(String.raw`(?<![\p{N}.,])\d+\.\d+\s?%`, 'u'),
      ],
    },
    {
      kind: 'mix',
      id: 'it.punctuation.apostrophe-mix',
      category: 'punctuation',
      weight: 1,
      message: 'Apostrofi dritti e tipografici mescolati: qui {side}, nel resto del testo {other}; usane uno solo.',
      sides: [
        { label: 'apostrofo tipografico ’', patterns: [/(?<=\p{L})’(?=\p{L})/u] },
        { label: "apostrofo dritto '", patterns: [/(?<=\p{L})'(?=\p{L})/u] },
      ],
    },

    // ── register ─────────────────────────────────────────────────────────────
    {
      kind: 'mix',
      id: 'it.register.address-mix',
      category: 'register',
      weight: 2,
      message: 'Forma di cortesia mescolata: qui {side}, nel resto del testo {other}; scegline una per pronomi, verbi e possessivi.',
      sides: [
        {
          label: 'tu',
          patterns: [words(['tu', 'ti', 'tuo', 'tua', 'tuoi', 'tue', 'hai', 'puoi', 'vuoi', 'devi', 'per te', 'a te', 'con te', 'contattaci', 'scrivici', 'chiamaci', 'non esitare', 'iscriviti', 'scopri'])],
        },
        {
          label: 'Lei',
          patterns: [
            /(?<=[\p{Ll}\p{N},;:]\s|\p{Ll})(?:Lei|La|Le|Sua|Suo|Suoi|Sue)(?![\p{L}\p{M}\p{N}_])(?!\s+\p{Lu})/u,
            words(['la ringraziamo', 'le ricordiamo', 'le comunichiamo', 'la invitiamo', 'la preghiamo', 'le scriviamo', 'la informiamo', 'la contatteremo', 'le invieremo', 'le rimborseremo', 'non esiti', 'ci contatti', 'ci scriva', 'si rivolga']),
          ],
        },
        {
          label: 'voi',
          patterns: [words(['vi ricordiamo', 'vi informiamo', 'vi aspettiamo', 'vi invitiamo', 'vi chiediamo', 'vi ringraziamo', 'vi scriviamo', 'vi auguriamo', 'vi scrivo', 'vi chiedo', 'vostro', 'vostra', 'vostri', 'vostre', 'contattateci', 'scriveteci', 'chiamateci', 'potete', 'avete', 'siete', 'non esitate', 'iscrivetevi'])],
        },
      ],
    },
    {
      id: 'it.register.courtesy-pronoun-case',
      category: 'register',
      weight: 2,
      message: 'Pronome di cortesia nel caso sbagliato: si ringrazia qualcuno («La ringraziamo»), si comunica a qualcuno («Le comunichiamo»).',
      patterns: [words(['Le ringraziamo', 'Le ringrazio', 'La comunichiamo', 'La comunico', 'La ricordiamo', 'La ricordo', 'Le invitiamo', 'Le preghiamo', 'Le informiamo', 'La chiediamo', 'La scriviamo', 'La rispondiamo'], { case: true })],
    },
    {
      id: 'it.register.servility',
      category: 'register',
      weight: 2,
      message: 'Formule di servizio accumulate: basta una scusa, se serve, e il passo concreto (chi fa che cosa, entro quando).',
      patterns: [
        words([
          'resto a completa disposizione', 'resto a sua completa disposizione', 'resto a tua completa disposizione',
          'restiamo a completa disposizione', 'restiamo a sua completa disposizione', 'rimango a completa disposizione',
          'rimaniamo a completa disposizione', 'per qualsiasi chiarimento o necessità', 'non esiti a contattarci', 'non esitare a contattarci',
          'non esitate a contattarci', 'non esiti a contattarmi', 'non esitare a contattarmi', 'non esitate a contattarmi',
          'non esitare a chiedere', 'saremo lieti di assisterla', 'saremo lieti di aiutarti', 'saremo lieti di aiutarla',
          'ci scusiamo sinceramente per il disagio', 'disagio arrecato', 'la ringraziamo per la pazienza e la comprensione',
          'grazie per la pazienza e la comprensione', 'la sua soddisfazione è la nostra priorità',
          'la sua soddisfazione è la nostra massima priorità', 'la tua soddisfazione è la nostra priorità', 'il suo feedback è prezioso',
          'il tuo feedback è prezioso', 'comprendiamo perfettamente la sua frustrazione', 'comprendiamo perfettamente il suo disagio',
          'comprendiamo perfettamente la tua frustrazione',
        ]),
      ],
    },
    {
      id: 'it.register.hype',
      category: 'register',
      weight: 1,
      minCount: 2,
      message: 'Enfasi da spot in un testo che informa: metti il dato al posto dell’aggettivo, o togli l’aggettivo.',
      patterns: [words(['rivoluzionari*', 'senza precedenti', 'straordinari*', 'incredibil*', 'unico nel suo genere', 'unica nel suo genere', 'impareggiabil*', 'ineguagliabil*', 'strepitos*', 'sensazional*', 'mozzafiato', 'emozioni uniche', 'esperienza unica'])],
    },
    {
      id: 'it.register.hedge-stack',
      category: 'register',
      weight: 2,
      message: 'Cautele accatastate sulla stessa affermazione: tienine una sola, della stessa forza.',
      patterns: [
        words([
          'potrebbe potenzialmente', 'potrebbero potenzialmente', 'può potenzialmente', 'possono potenzialmente', 'potenzialmente potrebbe',
          'potenzialmente potrebbero', 'potrebbe eventualmente', 'potrebbero eventualmente', 'potrebbe forse', 'potrebbero forse',
          'forse potrebbe', 'forse potrebbero', 'in linea di massima tendenzialmente', 'tendenzialmente potrebbe',
          'sembrerebbe in qualche modo', 'potrebbe in una certa misura', 'potrebbe in qualche modo', 'non è da escludere che possa',
          'non si può escludere che possa', 'può variare a seconda di diversi fattori', 'dipende da diversi fattori',
          'dipende da molti fattori', 'dipende da numerosi fattori',
        ]),
      ],
    },
    {
      id: 'it.register.bureaucratese',
      category: 'register',
      weight: 1,
      minCount: 2,
      per100: 0.5,
      message: 'Burocratese fuori da un atto amministrativo («a livello di», «in sede di», «la problematica»): scrivi la frase diretta.',
      patterns: [
        words([
          "in un'ottica di", "nell'ottica di", "nell'ambito di", 'a livello di', 'per quanto concerne', 'in merito a', 'in merito al',
          'in merito alla', 'in merito ai', 'in sede di', 'si fa presente che', 'al fine di', 'la problematica', 'le problematiche',
          'la tematica', 'le tematiche', 'le tempistiche', 'la tempistica', 'in riferimento a', 'con riferimento a', 'con la presente',
        ]),
      ],
    },
    {
      id: 'it.register.announcement-gush',
      category: 'register',
      weight: 2,
      message: 'Entusiasmo tradotto da LinkedIn («Sono entusiasta di annunciare»): metti la notizia nella prima frase.',
      patterns: [
        words([
          'sono entusiasta di annunciare', 'sono entusiasta di condividere', 'sono entusiasta di comunicare', 'sono entusiasta di annunciarvi',
          'siamo entusiasti di annunciare', 'siamo entusiasti di condividere', 'sono felice di annunciare', 'sono felice di condividere',
          'sono felicissimo di annunciare', 'sono felicissima di annunciare', 'sono orgoglioso di annunciare', 'sono orgogliosa di annunciare',
          'siamo orgogliosi di annunciare', 'sono emozionato di annunciare', 'sono emozionata di annunciare', 'super felice di',
          'inizia un nuovo capitolo', 'un nuovo capitolo inizia', 'il viaggio continua', 'grato per questo percorso', 'grata per questo percorso',
        ]),
      ],
    },

    // ── quotes ───────────────────────────────────────────────────────────────
    {
      kind: 'mix',
      id: 'it.quotes.quote-style-mix',
      category: 'quotes',
      weight: 2,
      message: 'Sistemi di virgolette mescolati: qui {side}, nel resto del testo {other}; usane uno solo (le alte annidate nei caporali vanno bene).',
      sides: [
        { label: 'caporali «»', patterns: [/(?<!“[^”\n]{0,200})«[^»\n]{1,200}»/u] },
        { label: 'virgolette alte “”', patterns: [/(?<!«[^»\n]{0,200})“[^”\n]{1,200}”/u] },
        { label: 'virgolette dritte "', patterns: [/(?<![«“][^»”\n]{0,200})(?<![\p{L}\p{N}])"[^"\n]{1,200}"(?![\p{L}\p{N}])/u] },
      ],
    },
    {
      id: 'it.quotes.foreign-guillemets',
      category: 'quotes',
      weight: 2,
      message: 'Caporali alla francese o alla tedesca («« così »», »così«): in italiano si scrive «così», senza spazi e con le punte verso l’esterno.',
      patterns: [
        /«[   ]+(?=[\p{L}\p{N}])/u,
        /(?<=[\p{L}\p{N}.!?…])[   ]+»/u,
        /»[\p{L}\p{N}][^«»\n]{0,120}«/u,
      ],
    },
    {
      id: 'it.quotes.punctuation-inside',
      category: 'quotes',
      weight: 2,
      message: 'Virgola o punto della frase dentro le virgolette, all’americana: in italiano la punteggiatura della frase va fuori.',
      patterns: [/(?<=\p{L}),[»”"](?=\s)/u, /(?<=\p{L})\.[»”](?=[ \t]+\p{Ll})/u],
    },
    {
      id: 'it.quotes.cosiddetto-quotes',
      category: 'quotes',
      weight: 2,
      message: '«Cosiddetto» più virgolette segna la distanza due volte: tieni uno dei due.',
      patterns: [re(String.raw`${B}cosiddett[oaie]\s+[«“"‘']`)],
    },
    {
      id: 'it.quotes.foreign-words-quoted',
      category: 'quotes',
      weight: 1,
      minCount: 2,
      message: 'Parola straniera d’uso comune tra virgolette: lasciala in tondo o mettila in corsivo, sempre allo stesso modo.',
      patterns: [
        /[«“"](?:brand|team|call|meeting|smart|smart\s+working|feedback|business|marketing|manager|leader|leadership|startup|start-up|community|engagement|mindset|know-how|target|budget|trend|social|post|online|deadline|break|coach|coaching|network|networking|follow-up|briefing|workshop|webinar|tool|device|cloud|password|login|link|mission|vision|competitor|performance|skill|soft\s+skill)[»”"]/iu,
      ],
    },

    // ── variants ─────────────────────────────────────────────────────────────
    {
      kind: 'mix',
      id: 'it.variants.ch-it-vocabulary',
      category: 'variants',
      weight: 2,
      message: 'Lessico di due varianti nello stesso testo: qui {side}, nel resto {other}; tieni quello del destinatario.',
      sides: [
        {
          label: 'it-CH',
          variants: ['it-CH'],
          patterns: [words(['natel', 'licenza di condurre', 'licenza di guida', 'autopostale', 'autopostali', 'autosilo', 'classatore', 'classatori', 'riservazione', 'riservazioni', 'fa stato', 'fanno stato', 'in azione fino', 'prezzo azione', 'prezzi azione', 'articoli in azione', 'posteggio', 'posteggi'])],
        },
        {
          label: 'it-IT',
          variants: IT_VARIANTS,
          patterns: [words(['patente di guida', 'parcheggio multipiano', 'parcheggi multipiano', 'raccoglitore ad anelli', 'raccoglitori ad anelli', 'fa fede', 'fanno fede', 'telefonino', 'telefonini', 'corriera', 'corriere di linea'])],
        },
      ],
    },
    {
      kind: 'mix',
      id: 'it.variants.natel-cellulare',
      category: 'variants',
      weight: 1,
      exceptVariants: IT_VARIANTS,
      message: '«Natel» e «cellulare» alternati nello stesso testo: qui {side}, altrove {other}; scegline uno.',
      sides: [
        { label: 'natel', patterns: [words(['natel'])] },
        { label: 'cellulare', patterns: [words(['cellulare', 'cellulari'])] },
      ],
    },
    {
      id: 'it.variants.ch-amount-format',
      category: 'variants',
      weight: 2,
      variants: ['it-CH'],
      message: "Importo in franchi con il formato d’Italia («CHF 1.250,00»): in Svizzera si scrive «CHF 1'250.00» o «fr. 1'250.–».",
      patterns: [
        /(?<![\p{L}])(?:CHF|[Ff]r\.)\s?\d{1,3}(?:\.\d{3})+(?:,\d{2})?(?![\p{N}])/u,
        /(?<![\p{L}])(?:CHF|[Ff]r\.)\s?\d+,\d{2}(?![\p{N}])/u,
        /(?<![\p{N}.,])\d{1,3}(?:\.\d{3})*,\d{2}\s?(?:CHF|franchi)(?![\p{L}])/u,
      ],
    },
    {
      kind: 'mix',
      id: 'it.variants.date-format',
      category: 'variants',
      weight: 1,
      message: 'Date in cifre in due formati: qui {side}, nel resto {other}; in Italia si usa la barra, in Svizzera il punto.',
      sides: [
        { label: 'date con la barra (12/03/2025)', variants: IT_VARIANTS, patterns: [/(?<![\p{N}/])(?:0?[1-9]|[12]\d|3[01])\/(?:0[1-9]|1[0-2])(?:\/(?:19|20)?\d{2})?(?![\p{N}/])/u] },
        { label: 'date con il punto (12.03.2025)', variants: ['it-CH'], patterns: [/(?<![\p{N}.])(?:0?[1-9]|[12]\d|3[01])\.(?:0?[1-9]|1[0-2])\.(?:19|20)\d{2}(?![\p{N}])/u] },
      ],
    },
    {
      id: 'it.variants.wrong-institutions',
      category: 'variants',
      weight: 2,
      message: 'Ente italiano applicato alla Svizzera («Regione Ticino», «Provincia di Lugano»): in Svizzera ci sono Cantoni e Comuni.',
      patterns: [words(['Regione Ticino', 'Provincia di Lugano', 'Provincia del Ticino', 'Regione dei Grigioni', 'Regione Grigioni', 'Provincia di Bellinzona', 'Provincia di Locarno', 'Provincia di Mendrisio', 'Provincia di Coira'], { case: true })],
    },

    // ── formatting ───────────────────────────────────────────────────────────
    {
      id: 'it.formatting.closing-heading',
      category: 'formatting',
      weight: 2,
      message: 'Sezione finale di riepilogo in un testo che ha già detto tutto: toglila, o metti il sommario in testa.',
      patterns: [/(?<=^[ \t]{0,3}#{1,6}[ \t]+)(?:Conclusione|Punti\s+chiave|Considerazioni\s+finali|Riflessioni\s+finali|Pensieri\s+finali|Riepilogo|Da\s+ricordare)[ \t]*:?[ \t]*$/imu],
    },
    {
      id: 'it.formatting.english-capitals',
      category: 'formatting',
      weight: 2,
      minCount: 2,
      message: 'Maiuscola all’inglese su mesi, giorni, lingue o nazionalità: in italiano si scrivono minuscoli.',
      patterns: [
        /(?<=[\p{Ll}\p{N},]\s)(?:Gennaio|Febbraio|Marzo|Aprile|Maggio|Giugno|Luglio|Agosto|Settembre|Ottobre|Novembre|Dicembre|Lunedì|Martedì|Mercoledì|Giovedì|Venerdì|Sabato|Domenica)(?![\p{L}])/u,
        /(?<=(?<![\p{L}])(?:(?:in|di)\s|(?:dall|all|dell|nell)['’]))(?:Italiano|Inglese|Tedesco|Francese|Spagnolo|Portoghese|Cinese|Giapponese)(?![\p{L}])/u,
        /(?<=\p{Ll}\s)(?:Italiani|Italiane|Svizzeri|Tedeschi|Francesi|Spagnoli)(?![\p{L}])/u,
      ],
    },
  ],
  checks: {
    rhythm: { message: '{count} frasi di fila della stessa lunghezza ({min}–{max} parole): alterna frasi brevi e lunghe.' },
    paragraphs: { message: '{count} paragrafi di fila quasi della stessa misura: lascia che la lunghezza segua il contenuto.' },
    openers: { message: '{count} frasi di fila cominciano con «{word}»: cambia l’attacco o unisci le frasi.' },
    transitions: {
      message: '{count} frasi su {total} aprono con un connettivo ({list}): tieni solo quelli che servono al ragionamento.',
      words: words([
        'inoltre', 'infatti', 'pertanto', 'quindi', 'dunque', 'perciò', 'tuttavia', 'di conseguenza', "d'altra parte", "d'altro canto",
        'in aggiunta', 'oltre a ciò', 'allo stesso tempo', 'parallelamente', 'non da ultimo', 'detto questo', 'in primo luogo',
        'in secondo luogo', 'in terzo luogo', 'innanzitutto', 'infine', 'successivamente', 'ciononostante', 'nonostante ciò',
        'in particolare', 'nello specifico', 'in sintesi', 'in conclusione', 'insomma', 'per questo motivo', 'per questa ragione',
      ]),
    },
    dashes: {
      message: '{count} lineette lunghe in {units} parole: per gli incisi usa virgole o parentesi, o la lineetta media con gli spazi, e con parsimonia.',
      pattern: /(?<=\s)—(?=\s)|(?<=\S)[ \t]?--[ \t]?(?=\S)/u,
      per100: 0.8,
    },
    exclamations: { message: '{count} punti esclamativi in {units} parole: usa il punto fermo e tieni l’esclamativo per un’esclamazione vera.' },
    bold: { message: 'Grassetto usato {count} volte in {units} parole: nella prosa toglilo, o tienilo per l’unica cosa che il lettore non deve perdere.' },
    boldLead: { message: '{count} voci di elenco di fila aprono con un titoletto in grassetto: se è un ragionamento, torna alla prosa.' },
    emoji: { message: 'Emoji come punti elenco o decorazione: in un testo professionale usa trattini, numeri o parole.' },
    titleCase: {
      message: 'Titolo con le iniziali maiuscole all’inglese: in italiano la maiuscola va solo alla prima parola e ai nomi propri.',
      smallWords: [
        'il', 'lo', 'la', 'i', 'gli', 'le', 'l', 'un', 'uno', 'una', 'di', 'a', 'da', 'in', 'con', 'su', 'per', 'tra', 'fra', 'del', 'dello',
        'della', 'dei', 'degli', 'delle', 'al', 'allo', 'alla', 'ai', 'agli', 'alle', 'dal', 'dallo', 'dalla', 'dai', 'dagli', 'dalle', 'nel',
        'nello', 'nella', 'nei', 'negli', 'nelle', 'sul', 'sullo', 'sulla', 'sui', 'sugli', 'sulle', 'col', 'coi', 'e', 'ed', 'o', 'od', 'ma',
        'che', 'se', 'né', 'non', 'come', 'più',
      ],
      contentRatio: 0.75,
    },
  },
};

export default it;
