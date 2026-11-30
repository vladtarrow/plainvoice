[English](README.md) | [简体中文](README.zh-CN.md) | [Español](README.es.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | **Italiano** | [Português](README.pt-BR.md)

# plainvoice

Fai sembrare umani i testi scritti dall'IA, in sette lingue: per ogni lingua una skill per agenti che ne conosce i segnali tipici, più un checker offline che li indica riga per riga.

[![Licenza: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![CI](https://github.com/vladtarrow/plainvoice/actions/workflows/ci.yml/badge.svg)](https://github.com/vladtarrow/plainvoice/actions/workflows/ci.yml)

![Output del checker su un breve testo promozionale scritto da una macchina e sulla sua riscrittura](docs/demo.svg)

Output reale del checker su [docs/demo/before.md](docs/demo/before.md) e [docs/demo/after.md](docs/demo/after.md). L'immagine viene rigenerata da questi file con `bun run demo`.

## Avvio rapido

Aggiungi le skill al tuo agente (Claude Code, Codex, Cursor, OpenCode e gli altri agenti che leggono le Agent Skills):

```bash
npx skills add vladtarrow/plainvoice
```

Poi chiedi nella tua lingua, per esempio «humanize docs/launch-post.md», «quítale el tono de IA a este correo» o 帮我把这段话的 AI 味去掉. L'agente sceglie la skill giusta.

Per controllare i file senza un agente (offline, nessuna chiave API, Node.js 20 o superiore):

```bash
npx -y github:vladtarrow/plainvoice check README.md docs/
```

I comandi sono gli stessi in Windows PowerShell e nelle shell di macOS o Linux.

### Altri metodi di installazione

Una sola lingua, per esempio il francese:

```bash
npx skills add vladtarrow/plainvoice --skill plainvoice-fr
```

Come plugin di Claude Code, con tutte e sette le skill:

```text
/plugin marketplace add vladtarrow/plainvoice
/plugin install plainvoice@plainvoice
```

## Funzionalità

- Sette skill, ognuna scritta nella propria lingua: inglese, cinese, spagnolo, tedesco, francese, italiano e portoghese. Nessuna è la traduzione di un elenco inglese. I calchi dello spagnolo, lo spazio che il francese mette prima di `; : ! ?`, le „Anführungszeichen“ tedesche, la punteggiatura cinese a larghezza intera e il 翻译腔 hanno ciascuno le proprie voci.
- Varianti regionali: en-US ed en-GB, es-ES ed es-419, pt-BR e pt-PT, de-DE, de-AT e de-CH, fr-FR, fr-BE, fr-CH e fr-CA, it-IT e it-CH, zh-CN, zh-TW e zh-HK. Le skill tengono conto dell'ortografia, del lessico, delle virgolette e del modo di rivolgersi al lettore, e mantengono il testo in una sola variante; il checker segnala quando le varianti si mescolano.
- Il significato non si tocca. Tutte le skill seguono le stesse regole: conservare ogni numero, nome, data, citazione e link; non aggiungere fatti né aneddoti; non rendere le affermazioni più nette né più caute; mantenere i vezzi dell'autore e il suo modo di rivolgersi al lettore; non sostituire un segnale con un altro.
- Nove esempi prima/dopo per lingua, scritti da zero: l'inizio di un articolo di blog, il testo di una landing page, un'email di lavoro, un post in stile LinkedIn, un paragrafo di un README, una risposta dell'assistenza clienti, la sintesi di un report, un articolo d'opinione e una coppia in due varianti regionali.
- Un checker offline che riporta ogni avviso con riga e colonna, assegna un punteggio da 0 a 100, stampa il risultato come testo, JSON o annotazioni di GitHub e può far fallire un job di CI con `--fail-under`. Non gli servono né un modello né la rete, e non ha dipendenze a runtime. Ogni skill ne include una copia, così l'agente può misurare una bozza prima e dopo la riscrittura.
- Gestione del Markdown: il checker ignora codice, front matter, URL, destinazioni dei link e HTML, oltre a tutto ciò che sta tra `<!-- plainvoice-disable -->` e `<!-- plainvoice-enable -->`.

## Come funziona

### Le skill

Ogni skill ha tre file. `SKILL.md` contiene il flusso di lavoro (capire a chi è rivolto il testo e in quale variante; individuare i segnali; riscrivere in più passate; confrontare i fatti; ricontrollare), le regole per non alterare il significato e la voce dell'autore, e una breve checklist. `tells.md` è il catalogo completo, in otto sezioni: frasi fatte, strutture sintattiche, ritmo, punteggiatura, registro, virgolette, varianti regionali e formattazione. `examples.md` raccoglie le coppie prima/dopo. L'agente legge i due file lunghi solo quando gli servono, quindi una skill occupa poco contesto finché non viene usata.

Se dai all'agente un tuo testo come esempio, le skill gli chiedono di seguirne lo stile: lunghezza delle frasi, scelta delle parole, punteggiatura.

### Il checker

1. Legge il file e cancella tutto ciò che non è prosa (codice, front matter, URL, HTML), lasciando intatti i numeri di riga.
2. Applica le regole della lingua basate su pattern (frasi fatte, calchi, abitudini di punteggiatura) e le regole di coerenza, che si accorgono se nello stesso testo convivono due convenzioni: grafia statunitense e britannica, `tú` e `usted`, `« »` e `" "`, caratteri semplificati e tradizionali.
3. Esegue i controlli a livello di documento: frasi di lunghezza quasi identica nello stesso paragrafo, inizi di frase ripetuti, catene di connettivi, troppe lineette o troppi punti esclamativi, grassetto a pioggia, emoji al posto dei punti elenco e il Title Case all'inglese nei titoli, nelle lingue a cui è estraneo.
4. Assegna un punteggio al testo: `100 × e^(−d/8)`, dove `d` è il numero ponderato di avvisi ogni 100 parole. Ogni regola conta al massimo tre volte, o di più nei testi lunghi. 100 significa che non è stato trovato nulla; sotto i 40 il testo sembra scritto da una macchina.

La lingua viene rilevata file per file in base alle parole comuni e all'ortografia. `--lang` e `--variant` hanno la precedenza sul rilevamento automatico.

```text
plainvoice check <file|dir|glob|-> [--lang en|zh|es|de|fr|it|pt|auto] [--variant es-419]
                 [--format text|json|github] [--fail-under 80] [--min-weight 2]
plainvoice rules --lang de
```

Per controllare le pull request, aggiungi uno step a un workflow di GitHub Actions:

```yaml
- run: npx -y github:vladtarrow/plainvoice check docs/ --format github --fail-under 70
```

Oppure usa la Action, che segnala gli stessi punti nella pull request:

```yaml
- uses: vladtarrow/plainvoice@v0.1.1
  with:
    paths: docs/ README.md
    min-score: 70
```

## Confronto

| | plainvoice | [blader/humanizer](https://github.com/blader/humanizer) | [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | [hardikpandya/stop-slop](https://github.com/hardikpandya/stop-slop) | [petergyang/no-ai-slop](https://github.com/petergyang/no-ai-slop) | [yanstd888/humanizer-lint](https://github.com/yanstd888/humanizer-lint) |
|---|---|---|---|---|---|---|
| Che cos'è | 7 skill e un checker | skill | skill | skill | skill | linter e skill |
| Lingue | en, zh, es, de, fr, it, pt, ogni skill scritta nella sua lingua | inglese | cinese | inglese | inglese | elenchi di parole per en, id, es, ms, fr, de, pt, zh |
| Varianti regionali | sì | non indicato | non indicato | non indicato | non indicato | non indicato |
| Checker offline | sì, con numeri di riga e punteggio; presente anche in ogni skill | no | no | no | no | sì, con numeri di riga e punteggio |
| Licenza | MIT | MIT | MIT | MIT | MIT | MIT |
| Stelle al 2026-11-30 | nuovo | 75.062 | 24.037 | 19.314 | 13.889 | 117 |

Se scrivi in una sola lingua, potrebbe fare al caso tuo una skill dedicata: [marmbiz/humanizer-de](https://github.com/marmbiz/humanizer-de) (tedesco, con script Python opzionali di verifica), [carlosafjr-dev/humanizer-br](https://github.com/carlosafjr-dev/humanizer-br) (portoghese brasiliano), [ilyautov/humanizer-ru](https://github.com/ilyautov/humanizer-ru) (russo), [gonta223/humanizer-ja](https://github.com/gonta223/humanizer-ja) (giapponese) e [IsaacEryn/humanizer-ko](https://github.com/IsaacEryn/humanizer-ko) (coreano).

## Domande frequenti

**Serve ad aggirare i rilevatori di IA?** No. Non è pensato per questo e non facciamo test con i rilevatori: le skill rivedono il testo per chi lo leggerà e tolgono le abitudini che i lettori notano e che alla lunga li stancano. Se la tua scuola o il tuo datore di lavoro ti chiede di dichiarare l'uso dell'IA, dichiaralo.

**Il checker è un rilevatore di IA?** No. Conta abitudini di scrittura, e anche le persone scrivono «in conclusione». Un caso isolato dice poco; un gruppo di casi dice di più, ed è per questo che il punteggio dipende dalla densità.

**E la privacy?** Il checker gira sul tuo computer, legge solo i file che gli passi e non fa chiamate di rete. Quando il tuo agente usa una skill, il testo va al provider del modello che usa già, come qualsiasi altro prompt. Vedi [SECURITY.md](SECURITY.md).

**Quali sono i limiti?** Il checker si basa su pattern e conteggi, non sulla comprensione del testo. Segnala anche testi che vanno bene (dialoghi, poesie, citazioni, «robusto» in un articolo di statistica) e non coglie i segnali che richiedono di capire il senso, come una statistica inventata o un paragrafo che non dice nulla. I testi con meno di 60 parole vengono valutati come se ne avessero 60. Per il cinese, la lunghezza si conta in parole equivalenti di 1,6 caratteri.

**Come faccio a silenziare una regola?** Racchiudi un passaggio tra `<!-- plainvoice-disable -->` e `<!-- plainvoice-enable -->`, metti `<!-- plainvoice-disable-next-line -->` sopra una riga, oppure nascondi gli avvisi deboli con `--min-weight 2`.

**Perché sette skill e non una sola?** L'agente carica solo la skill della lingua in questione, e ogni skill può essere scritta da chi parla quella lingua, per chi la parla.

**Funziona su Windows?** Sì. La CI gira su Windows, Linux e macOS, e il checker espande da sé `*` e `**`, perché PowerShell lascia questo compito al programma.

## Contribuire

Ci aiutano soprattutto le correzioni dei madrelingua: un segnale che ci è sfuggito, un falso positivo, un esempio che suona male. Leggi [CONTRIBUTING.md](CONTRIBUTING.md) e, per aggiungere una lingua, [docs/adding-a-language.md](docs/adding-a-language.md).

## Licenza

[MIT](LICENSE), © 2026 Vladyslav Tarasenko.

## Riconoscimenti

- [blader/humanizer](https://github.com/blader/humanizer) di Siqi Chen (MIT) ci ha dato l'idea di una skill per agenti che toglie da un testo i segni della scrittura generata dall'IA. plainvoice non ne copia nemmeno una riga; i cataloghi di questo repository sono stati scritti da zero, ciascuno nella propria lingua.
- humanizer si basa sulla pagina di Wikipedia [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing), curata dal WikiProject AI Cleanup.
- [yanstd888/humanizer-lint](https://github.com/yanstd888/humanizer-lint) è un linter offline simile e merita un'occhiata.
