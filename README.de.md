[English](README.md) | [简体中文](README.zh-CN.md) | [Español](README.es.md) | **Deutsch** | [Français](README.fr.md) | [Italiano](README.it.md) | [Português](README.pt-BR.md)

# plainvoice

plainvoice lässt KI-Texte in sieben Sprachen menschlich klingen: pro Sprache ein Agent-Skill, der die KI-Spuren genau dieser Sprache kennt, und dazu ein Offline-Checker, der sie zeilengenau markiert.

[![Lizenz: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![CI](https://github.com/vladtarrow/plainvoice/actions/workflows/ci.yml/badge.svg)](https://github.com/vladtarrow/plainvoice/actions/workflows/ci.yml)

![Ausgabe des Checkers für einen maschinell geschriebenen Produkttext und für seine Neufassung](docs/demo.svg)

Echte Ausgabe des Checkers für [docs/demo/before.md](docs/demo/before.md) und [docs/demo/after.md](docs/demo/after.md). Das Bild wird mit `bun run demo` aus diesen Dateien neu erzeugt.

## Schnellstart

Installiere die Skills für deinen Agenten (Claude Code, Codex, Cursor, OpenCode und andere Agenten, die Agent Skills lesen können):

```bash
npx skills add vladtarrow/plainvoice
```

Sag dem Agenten dann in deiner Sprache, was er tun soll, zum Beispiel „humanize docs/launch-post.md“, «quítale el tono de IA a este correo» oder 帮我把这段话的 AI 味去掉. Er wählt den passenden Skill selbst aus.

So prüfst du Dateien ohne Agenten (offline, ohne API-Schlüssel, ab Node.js 20):

```bash
npx -y github:vladtarrow/plainvoice check README.md docs/
```

Die Befehle lauten in der Windows PowerShell genauso wie in den Shells unter macOS oder Linux.

### Weitere Installationswege

Nur eine Sprache, zum Beispiel Französisch:

```bash
npx skills add vladtarrow/plainvoice --skill plainvoice-fr
```

Als Claude-Code-Plugin mit allen sieben Skills:

```text
/plugin marketplace add vladtarrow/plainvoice
/plugin install plainvoice@plainvoice
```

## Funktionen

- Sieben Skills, jeder in seiner eigenen Sprache geschrieben: Englisch, Chinesisch, Spanisch, Deutsch, Französisch, Italienisch und Portugiesisch. Keiner davon ist aus einer englischen Liste übersetzt. Spanische Lehnübersetzungen, das französische Leerzeichen vor `; : ! ?`, deutsche „Anführungszeichen“, vollbreite chinesische Satzzeichen und 翻译腔 haben jeweils eigene Einträge.
- Regionale Varianten: en-US und en-GB, es-ES und es-419, pt-BR und pt-PT, de-DE, de-AT und de-CH, fr-FR, fr-BE, fr-CH und fr-CA, it-IT und it-CH, zh-CN, zh-TW und zh-HK. Die Skills achten auf Rechtschreibung, Wortschatz, Anführungszeichen und Anredeformen und bleiben innerhalb eines Textes bei einer Variante. Der Checker meldet, wenn ein Text Varianten mischt.
- Am Sinn ändert sich nichts. Jeder Skill folgt denselben Regeln: alle Zahlen, Namen, Datumsangaben, Zitate und Links behalten; keine Fakten oder Anekdoten hinzufügen; Relativierungen so stark oder schwach lassen, wie sie waren; die Anrede und die Eigenheiten des Originals bewahren; keine KI-Spur gegen eine andere eintauschen.
- Neun neu geschriebene Vorher-nachher-Beispiele pro Sprache: der Einstieg in einen Blogartikel, ein Landingpage-Text, eine berufliche E-Mail, ein Post im LinkedIn-Stil, ein README-Absatz, eine Support-Antwort, die Zusammenfassung eines Berichts, ein Meinungsbeitrag und ein Paar in zwei regionalen Varianten.
- Ein Offline-Checker, der jeden Treffer mit Zeile und Spalte meldet, eine Punktzahl von 0 bis 100 vergibt, Text, JSON oder GitHub-Annotationen ausgibt und mit `--fail-under` einen CI-Job fehlschlagen lassen kann. Er braucht kein Modell, keinen Netzzugang und keine Laufzeitabhängigkeiten. Jeder Skill bringt eine eigene Kopie mit, damit der Agent einen Entwurf vor und nach dem Umschreiben messen kann.
- Markdown-Unterstützung: Der Checker überspringt Code, Frontmatter, URLs, Linkziele und HTML sowie alles zwischen `<!-- plainvoice-disable -->` und `<!-- plainvoice-enable -->`.

## So funktioniert es

### Die Skills

Jeder Skill besteht aus drei Dateien. `SKILL.md` enthält den Arbeitsablauf (klären, für wen der Text gedacht ist und in welcher Variante er stehen soll; die KI-Spuren markieren; in mehreren Durchgängen umschreiben; die Fakten abgleichen; noch einmal prüfen), die Regeln, mit denen Sinn und Tonfall erhalten bleiben, und eine kurze Checkliste. `tells.md` ist der vollständige Katalog in acht Abschnitten: Floskeln, Satzmuster, Rhythmus, Zeichensetzung, Stilebene, Anführungszeichen, regionale Varianten und Formatierung. `examples.md` enthält die Vorher-nachher-Paare. Der Agent liest die beiden langen Dateien nur, wenn er sie braucht. Ein Skill belegt deshalb kaum Platz im Kontext, solange er nicht im Einsatz ist.

Wenn du dem Agenten eine Textprobe von dir gibst, weisen die Skills ihn an, so zu schreiben, wie die Probe klingt: Satzlänge, Wortwahl, Zeichensetzung.

### Der Checker

1. Er liest die Datei und blendet alles aus, was kein Fließtext ist (Code, Frontmatter, URLs, HTML), ohne dass sich die Zeilennummern verschieben.
2. Er prüft den Text mit den Musterregeln der Sprache (Floskeln, Lehnübersetzungen, Gewohnheiten bei der Zeichensetzung) und mit ihren Mischregeln, die anschlagen, wenn ein Text zwei Konventionen mischt: amerikanische und britische Schreibweise, `tú` und `usted`, `« »` und `" "`, vereinfachte und traditionelle Schriftzeichen.
3. Er untersucht das Dokument als Ganzes auf fast gleich lange Sätze in einem Absatz, wiederholte Satzanfänge, Ketten von Überleitungswörtern, zu viele Gedankenstriche oder Ausrufezeichen, eingestreuten Fettdruck, Emojis als Aufzählungszeichen und englische Großschreibung in Überschriften (Title Case) bei Sprachen, denen sie fremd ist.
4. Er vergibt Punkte nach der Formel `100 × e^(−d/8)`, wobei `d` die gewichtete Zahl der Treffer auf 100 Wörter ist. Jede Regel zählt höchstens dreimal, in langen Texten öfter. 100 bedeutet, dass nichts gefunden wurde; unter 40 wirkt der Text maschinell.

Der Checker erkennt die Sprache jeder Datei an häufigen Wörtern und an der Schreibweise. Mit `--lang` und `--variant` gibst du Sprache und Variante selbst vor.

```text
plainvoice check <file|dir|glob|-> [--lang en|zh|es|de|fr|it|pt|auto] [--variant es-419]
                 [--format text|json|github] [--fail-under 80] [--min-weight 2]
plainvoice rules --lang de
```

Um Pull-Requests zu prüfen, füge einem GitHub-Actions-Workflow diesen Schritt hinzu:

```yaml
- run: npx -y github:vladtarrow/plainvoice check docs/ --format github --fail-under 70
```

Oder nimm die Action, die dieselben Funde im Pull Request markiert:

```yaml
- uses: vladtarrow/plainvoice@v0.1.1
  with:
    paths: docs/ README.md
    min-score: 70
```

## Vergleich

| | plainvoice | [blader/humanizer](https://github.com/blader/humanizer) | [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | [hardikpandya/stop-slop](https://github.com/hardikpandya/stop-slop) | [petergyang/no-ai-slop](https://github.com/petergyang/no-ai-slop) | [yanstd888/humanizer-lint](https://github.com/yanstd888/humanizer-lint) |
|---|---|---|---|---|---|---|
| Typ | 7 Skills und ein Checker | Skill | Skill | Skill | Skill | Linter und Skill |
| Sprachen | en, zh, es, de, fr, it, pt, jeweils direkt in der Sprache geschrieben | Englisch | Chinesisch | Englisch | Englisch | Wortlisten für en, id, es, ms, fr, de, pt, zh |
| Regionale Varianten | ja | nicht angegeben | nicht angegeben | nicht angegeben | nicht angegeben | nicht angegeben |
| Offline-Checker | ja, mit Zeilennummern und Punktzahl; auch in jedem Skill enthalten | nein | nein | nein | nein | ja, mit Zeilennummern und Punktzahl |
| Lizenz | MIT | MIT | MIT | MIT | MIT | MIT |
| Sterne (Stand 2026-11-30) | neu | 75.062 | 24.037 | 19.314 | 13.889 | 117 |

Wenn du nur in einer Sprache schreibst, passt vielleicht ein Skill, der auf diese Sprache spezialisiert ist: [marmbiz/humanizer-de](https://github.com/marmbiz/humanizer-de) (Deutsch, mit optionalen Prüfskripten in Python), [carlosafjr-dev/humanizer-br](https://github.com/carlosafjr-dev/humanizer-br) (brasilianisches Portugiesisch), [ilyautov/humanizer-ru](https://github.com/ilyautov/humanizer-ru) (Russisch), [gonta223/humanizer-ja](https://github.com/gonta223/humanizer-ja) (Japanisch) und [IsaacEryn/humanizer-ko](https://github.com/IsaacEryn/humanizer-ko) (Koreanisch).

## Häufige Fragen

**Kommen Texte damit an KI-Detektoren vorbei?** Nein. Dafür ist plainvoice nicht gebaut, und wir testen es nicht mit Detektoren: Die Skills überarbeiten Texte für menschliche Leser und streichen die Marotten, die beim Lesen auffallen und auf Dauer nerven. Wenn deine Schule oder dein Arbeitgeber verlangt, dass du KI-Hilfe offenlegst, dann leg sie offen.

**Ist der Checker ein KI-Detektor?** Nein. Er zählt Schreibgewohnheiten, und auch Menschen schreiben „zusammenfassend“. Ein einzelner Treffer sagt wenig, eine Häufung schon mehr – deshalb hängt die Punktzahl von der Dichte ab.

**Was ist mit dem Datenschutz?** Der Checker läuft auf deinem Rechner, liest nur die Dateien, die du ihm übergibst, und greift nicht aufs Netzwerk zu. Wenn dein Agent einen Skill verwendet, geht der Text wie bei jedem Prompt an den Modellanbieter, mit dem dein Agent ohnehin arbeitet. Details stehen in [SECURITY.md](SECURITY.md).

**Wo liegen die Grenzen?** Der Checker sucht Muster und zählt; verstehen kann er den Text nicht. Er schlägt auch bei manchen Texten an, die völlig in Ordnung sind (Dialoge, Gedichte, wörtliche Rede, „robust“ in einem Statistik-Paper), und übersieht KI-Spuren, die man nur über den Inhalt erkennt, etwa eine erfundene Statistik oder einen Absatz, der nichts aussagt. Texte unter 60 Wörtern bewertet er so, als hätten sie 60. Bei chinesischen Texten gelten je 1,6 Zeichen als ein Wort.

**Wie schalte ich eine Regel stumm?** Setze eine Passage zwischen `<!-- plainvoice-disable -->` und `<!-- plainvoice-enable -->`, schreibe `<!-- plainvoice-disable-next-line -->` über eine Zeile oder blende schwache Hinweise mit `--min-weight 2` aus.

**Warum sieben Skills statt eines einzigen?** Ein Agent lädt nur den Skill für die Sprache, um die es gerade geht, und jeden Skill können Muttersprachler für Muttersprachler schreiben.

**Funktioniert das unter Windows?** Ja. Die CI läuft unter Windows, Linux und macOS, und der Checker löst `*` und `**` selbst auf, weil PowerShell das dem Programm überlässt.

## Mitmachen

Am meisten helfen Korrekturen von Muttersprachlern: eine KI-Spur, die wir übersehen haben, ein Fehlalarm, ein Beispiel, das falsch klingt. Wie du beiträgst, steht in [CONTRIBUTING.md](CONTRIBUTING.md); wie du eine Sprache hinzufügst, beschreibt [docs/adding-a-language.md](docs/adding-a-language.md).

## Lizenz

[MIT](LICENSE), © 2026 Vladyslav Tarasenko.

## Danksagung

- [blader/humanizer](https://github.com/blader/humanizer) von Siqi Chen (MIT) hat uns auf die Idee gebracht, mit einem Agent-Skill die Anzeichen von KI-Texten zu entfernen. plainvoice übernimmt keinen Text daraus; jeder Katalog in diesem Projekt ist von Grund auf in seiner eigenen Sprache entstanden.
- humanizer stützt sich auf die Wikipedia-Seite [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing), die das WikiProject AI Cleanup pflegt.
- [yanstd888/humanizer-lint](https://github.com/yanstd888/humanizer-lint) ist ein ähnlicher Offline-Linter und einen Blick wert.
