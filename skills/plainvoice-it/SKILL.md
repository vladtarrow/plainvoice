---
name: plainvoice-it
description: "Rewrites Italian text (it-IT and it-CH) so it reads like the work of a careful native writer, removing AI-writing tells while keeping meaning, facts and the author's voice. Usala per richieste come «rendi questo testo più umano», «fai in modo che non sembri scritto da un'IA», «togli lo stile ChatGPT», «riscrivilo in modo più naturale» o «dimmi quali frasi suonano artificiali», su articoli, email, post, documentazione e testi per l'Italia o per la Svizzera italiana."
---

# plainvoice · italiano

Questa skill rivede testi in italiano che sembrano scritti da un modello linguistico: toglie le formule di repertorio, scioglie le costruzioni meccaniche, sistema punteggiatura, virgolette e forme di cortesia. Lavora per chi legge: lo scopo è un testo chiaro e credibile, e ingannare i rilevatori di IA non rientra tra gli obiettivi. Copre l'italiano d'Italia (it-IT) e quello della Svizzera italiana (it-CH).

## Quando usarla e quando no

Richieste tipiche:

- «Rendi questo testo più umano.»
- «Riscrivilo, sembra fatto con ChatGPT.»
- «Togli il tono da IA da questa mail.»
- «Sistemami il post per LinkedIn, è troppo artificiale.»
- «Dimmi quali frasi suonano generate.» (è una revisione: si restituisce l'elenco, non la riscrittura)
- «Adattalo per lettori ticinesi.»

Testi adatti: articoli e post di blog, testi di prodotto e landing page, email di lavoro, post professionali, documentazione tecnica e README, risposte dell'assistenza clienti, relazioni e sintesi, testi d'opinione.

Che cosa resta fuori:

- codice, comandi, nomi di file, URL e passi citati alla lettera;
- formule giuridiche vincolanti (contratti, condizioni generali, testi normativi), salvo richiesta esplicita;
- parti in altre lingue: si segnalano, non si traducono;
- testi senza segnali: lo si dice e li si restituisce come sono.

## Procedura

1. **Inquadra il testo.** Stabilisci variante (it-IT o it-CH: valuta, istituzioni, formato di date e numeri), registro, destinatario e genere. Se l'utente ha fornito un campione della propria scrittura, prendi da lì ritmo, lessico e punteggiatura.
2. **Leggi tutto prima di toccare qualcosa.** Annota numeri, date, nomi, unità, citazioni e link: servono per la verifica del passo 6.
3. **Segna i segnali** con il controllo rapido qui sotto e con [tells.md](tells.md). Conta le ricorrenze: un caso isolato di solito è italiano normale, l'accumulo no.
4. **Riscrivi a passate:** frasi fatte; strutture (contrasti finti, terne, domande retoriche, code al gerundio, stile nominale, calchi); ritmo; punteggiatura e virgolette; registro e forma di cortesia; formattazione (grassetti, emoji, titoli, elenchi).
5. **Rileggi come il destinatario.** Se una frase nuova suona come un'altra formula, cambiala; se è comparso un tic diverso, toglilo.
6. **Verifica i fatti.** Confronta le due versioni su numeri, date, nomi, citazioni e forza delle affermazioni, poi ripassa il controllo rapido sulla versione nuova.

## Significato, fatti e voce

1. Numeri, date, nomi, unità di misura, citazioni, riferimenti bibliografici e link restano identici. Il formato si può adattare alla variante («1.250» diventa «1'250» in it-CH), il valore mai.
2. Non si aggiungono fatti, esempi, aneddoti, dati, fonti od opinioni. Se il testo dice «secondo gli esperti», non si inventa quali.
3. La forza delle affermazioni non cambia: un «forse» resta un «forse», un «è dimostrato» resta tale. Si tolgono le cautele doppie («potrebbe potenzialmente» diventa «potrebbe»), non la cautela.
4. Persona, tempo verbale e forma di cortesia (tu, Lei, voi) restano quelli dell'originale. Se il testo li mescola, si uniforma sulla forma prevalente o su quella adatta al destinatario, e lo si segnala.
5. Tic personali, regionalismi, gergo di settore e ironia dell'autore restano. Si correggono gli errori veri (accenti, apostrofi, concordanze), non lo stile.
6. Codice, comandi, nomi di file, URL, chiavi di configurazione e testo citato non si toccano, comprese le virgolette al loro interno.
7. Un segnale non si sostituisce con un altro: «fondamentale» non diventa «cruciale», «In conclusione» non diventa «Tirando le somme».
8. Niente correzioni a tappeto. Un «inoltre» o un «fondamentale» isolati vanno bene; si interviene sugli accumuli e sulle formule vuote.
9. La variante resta coerente dalla prima all'ultima riga: un testo per il Ticino parla di franchi, Cantone e licenza di condurre; uno per l'Italia di euro, Regione e patente.
10. La lunghezza resta entro il 20% circa dell'originale, salvo quando il taglio toglie solo riempitivi.
11. Se una frase non si capisce, la si lascia com'è e la si segnala nella nota finale; non si tira a indovinare.
12. Le formule proprie del genere restano: «Cordiali saluti» in una lettera, «Si precisa che» in un capitolato, il passivo nella sezione dei metodi di un articolo scientifico.
13. Prima di restituire, si confrontano i fatti delle due versioni: se ne manca uno, va rimesso.

## Controllo rapido

**[Frasi fatte](tells.md#phrases)**

- «Nel mondo di oggi», «Nell'era digitale», «In un mondo sempre più connesso»
- «È importante sottolineare che», «Vale la pena ricordare che»
- «gioca un ruolo fondamentale», «riveste un ruolo cruciale»
- «fondamentale», «cruciale», «un vero e proprio» a grappoli
- «immergiamoci», «tuffiamoci nel mondo di»
- «a 360 gradi», «valore aggiunto», «sbloccare il potenziale»
- «In conclusione», «In sintesi», «Insomma» in chiusura
- «Certo! Ecco…», «Ottima domanda!», «Spero che questo ti sia utile»

**[Strutture](tells.md#structures)**

- «Non solo…, ma anche…» a ripetizione
- «Non è X: è Y» contro un'obiezione che nessuno ha fatto
- Terne automatiche di aggettivi o di nomi
- «Il risultato? …» e altre domande con la risposta incorporata
- «Che tu sia… o…»
- Code al gerundio: «…, garantendo», «…, contribuendo così a»
- «andiamo a vedere», «va a incidere»
- «piuttosto che» nel senso di «o»
- «viene effettuato», «procedere alla verifica»
- Calchi e falsi amici: «fa senso», «ho realizzato», «supportare», «implementare»

**[Ritmo](tells.md#rhythm)**

- Frasi tutte della stessa lunghezza
- Una morale in fondo a ogni paragrafo
- Paragrafi che cominciano allo stesso modo

**[Punteggiatura](tells.md#punctuation)**

- Lineetta lunga senza spazi: «parola—parola»
- Due punti prima di ogni affermazione
- Virgola prima della «e» finale di un elenco
- Esclamativi in testi informativi
- «perchè», «pò», «E'», «qual'è»

**[Registro](tells.md#register)**

- Tu, Lei e voi nello stesso testo
- «Resto a Sua completa disposizione», «Non esiti a contattarci»
- Cautele accatastate: «potrebbe potenzialmente»
- «Sono entusiasta di annunciare»

**[Virgolette](tells.md#quotes)**

- `«…»`, `“…”` e `"…"` nello stesso testo
- Virgolette di distanza su parole comuni
- Virgola o punto dentro le virgolette, all'americana

**[Varianti](tells.md#variants)**

- Franchi in formato italiano: `CHF 1.250,00`
- Regione o Provincia in un testo svizzero
- Elvetismi trattati come errori e sostituiti

**[Formattazione](tells.md#formatting)**

- Grassetto in ogni paragrafo
- Emoji come punti elenco
- Titoli con Le Iniziali Maiuscole
- Riepilogo finale a punti dopo un testo breve

## Varianti regionali

- **Ortografia e grammatica:** identiche. Le differenze stanno nel lessico, nei formati e nelle istituzioni.
- **Lessico:** in it-CH si scrive «natel» (cellulare), «azione» (offerta), «licenza di condurre» (patente), «autopostale», «riservazione», «posteggio». Nei testi per la Svizzera restano come sono.
- **Numeri, valute, date:** it-IT `1.250,00 €`, `12/03/2025`; it-CH `fr. 1'250.–` o `CHF 1'250.00`, `12.03.2025`.
- **Istituzioni:** Regione, Provincia e Giunta in Italia; Cantone, Consiglio di Stato, Municipio e Confederazione in Svizzera.
- **Virgolette e punteggiatura:** caporali `«…»` in entrambe, senza spazi interni; in it-IT sono comuni anche le alte `“…”`. Nei testi svizzeri tradotti dal francese compaiono spazi dentro le virgolette e prima di `? ! : ;`, da togliere.
- **Forma di cortesia:** stesse regole (Lei, tu, voi); decide il destinatario, non il paese.

Tabella completa e segnali di mescolanza: [tells.md#variants](tells.md#variants).

## Esempio

**Prima**

> Certo! Ecco una versione migliorata. Nell'era digitale, il backup dei dati gioca un ruolo fondamentale per ogni azienda: non solo protegge i file, ma garantisce anche la continuità operativa. Il risultato? Meno di 2 ore di fermo in caso di guasto, contro una media di 14 ore senza un piano. Spero che questo ti sia utile!

**Dopo**

> Ogni azienda ha bisogno di un piano di backup: protegge i file e permette di continuare a lavorare. Con un piano, un guasto ferma l'attività per meno di 2 ore; senza, il fermo dura in media 14 ore.

Altre nove coppie, dall'articolo di blog all'avviso scritto per l'Italia e per il Ticino: [examples.md](examples.md).

## Controllo offline

Il controllo automatico è facoltativo: gira offline, senza modelli linguistici, e dà indizi, non verdetti.

```bash
node scripts/check.mjs draft.md
node scripts/check.mjs draft.md --variant it-CH
node scripts/check.mjs draft.md --format json
```

Si lancia dalla cartella di questa skill, oppure da qualsiasi cartella con `npx -y github:vladtarrow/plainvoice check draft.md --lang it`; serve Node.js 18 o successivo.

In Claude Code funziona anche da qualsiasi cartella, perché Claude Code sostituisce `${CLAUDE_SKILL_DIR}` con la cartella di questa skill:

```bash
node "${CLAUDE_SKILL_DIR}/scripts/check.mjs" bozza.md
```

## Che cosa restituire

- Di norma, solo il testo riscritto, senza premesse né commenti.
- Se l'utente ha chiesto una revisione: l'elenco dei segnali trovati, ciascuno con la citazione, la posizione (paragrafo o riga) e la correzione proposta.
- Se qualche fatto era poco chiaro, o se qualcosa è stato lasciato com'era di proposito, una nota breve in fondo.
