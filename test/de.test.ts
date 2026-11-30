import { describe, expect, test } from 'bun:test';
import { check } from '../src/engine';
import { findings, fixture, ids, pack, testRuleCases, type RuleCase } from './helpers';

const L = 'de';

describe('de fixtures', () => {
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
    expect(at('de.formatting.title-case')).toEqual([1]);
    expect(at('de.phrases.opening-world')).toEqual([3, 3]);
    expect(at('de.structures.impersonal-passive')).toEqual([5]);
    expect(at('de.phrases.importance-announcement')).toEqual([7]);
    expect(at('de.punctuation.em-dash')).toEqual([7]);
    expect(at('de.formatting.emoji-bullets')).toEqual([11, 12, 13]);
    expect(at('de.register.du-sie-mix')).toEqual([15]);
    expect(at('de.phrases.chatbot-leftover')).toEqual([17]);
  });
});

const CASES: RuleCase[] = [
  // phrases
  { rule: 'de.phrases.opening-world', hit: 'In der heutigen schnelllebigen Welt zählt jede Minute.', miss: 'Heute hat das Team die Version 2 veröffentlicht.' },
  { rule: 'de.phrases.opening-world', hit: 'In der heutigen vernetzten Arbeitswelt braucht man Pausen.' },
  { rule: 'de.phrases.importance-announcement', hit: 'Es ist wichtig zu beachten, dass die Frist am 31. März endet.', miss: 'Die Frist endet am 31. März.' },
  { rule: 'de.phrases.crucial-role', hit: 'Das Material spielt eine entscheidende Rolle.', miss: 'Vom Material hängt ab, wie lange das Dach dicht bleibt.' },
  { rule: 'de.phrases.crucial-role', hit: 'Die Pflege ist von zentraler Bedeutung.' },
  { rule: 'de.phrases.dive-in', hit: 'Tauchen wir ein in die Welt der Steuern.', miss: 'Im Sommer tauchen wir gern im See.' },
  { rule: 'de.phrases.buzzwords', hit: 'Eine nahtlose und ganzheitliche Lösung.', miss: 'Eine nahtlose Strumpfhose.' },
  { rule: 'de.phrases.next-level', hit: 'So heben Sie Ihre Vorträge auf das nächste Level.', miss: 'Der Aufzug fährt in die nächste Etage.' },
  { rule: 'de.phrases.next-level', hit: 'Entfalten Sie das volle Potenzial Ihres Gartens.' },
  { rule: 'de.phrases.journey', hit: 'Wir begleiten Sie auf Ihrer Reise zur papierlosen Buchhaltung.', miss: 'Die Reise nach Lissabon dauerte drei Tage.' },
  { rule: 'de.phrases.enthusiasm', hit: 'Ein spannendes Buch mit faszinierenden Bildern.', miss: 'Ein spannendes Buch über Brücken, das ich im Urlaub gelesen habe und das jeder Ingenieur kennen sollte, weil es die Statik so klar erklärt wie kein anderes und dabei ohne Formeln auskommt, die man erst nachschlagen muss.' },
  { rule: 'de.phrases.connectors', hit: 'Darüber hinaus ist die App schnell. Zudem kostet sie nichts.', miss: 'Die App ist schnell und kostet nichts.' },
  { rule: 'de.phrases.intensifiers', hit: 'Das ist äußerst wichtig, absolut sicher und definitiv günstig.', miss: 'Das ist absolut sicher.' },
  { rule: 'de.phrases.praise-filler', hit: 'Gute Frage! Das Limit liegt bei 10 MB.', miss: 'Das Limit liegt bei 10 MB.' },
  { rule: 'de.phrases.wrap-up', hit: 'Zusammenfassend lässt sich sagen, dass Lüften hilft.', miss: 'Lüften hilft, weil die Feuchtigkeit sinkt.' },
  { rule: 'de.phrases.wrap-up', hit: 'Kurz gesagt: Der Plan geht auf.' },
  { rule: 'de.phrases.chatbot-leftover', hit: 'Gerne! Hier ist ein Entwurf für Ihre Einladung.', miss: 'Hier ist der Eingang zur Werkstatt.' },
  { rule: 'de.phrases.chatbot-leftover', hit: 'Ich hoffe, das hilft dir weiter!' },
  { rule: 'de.phrases.outlook-closer', hit: 'Man darf gespannt sein, wie es weitergeht.', miss: 'Der Stadtrat entscheidet im Mai.' },
  // structures
  { rule: 'de.structures.calques', hit: 'Am Ende des Tages macht es Sinn, umzustellen.', miss: 'Letztlich ist es sinnvoll, umzustellen.' },
  { rule: 'de.structures.calques', hit: 'Ich hoffe, diese E-Mail erreicht Sie wohlbehalten.' },
  { rule: 'de.structures.in-year', hit: 'In 2025 stieg der Umsatz.', miss: 'Im Jahr 2025 stieg der Umsatz, in 2000 Metern Höhe schneite es.' },
  { rule: 'de.structures.not-only', hit: 'Nicht nur leise, sondern auch sparsam. Nicht nur schnell, sondern auch günstig.', miss: 'Das Gerät ist nicht nur leise, sondern auch sparsam.' },
  { rule: 'de.structures.contrast-frame', hit: 'Es geht nicht um Technik. Es geht um Menschen.', miss: 'Die Einführung scheiterte an fehlender Schulung, nicht an der Software.' },
  { rule: 'de.structures.contrast-frame', hit: 'Das ist kein Trend – das ist ein Wandel.' },
  { rule: 'de.structures.triads', hit: 'Effizient, sicher und zukunftsfähig. Planen, umsetzen und optimieren. Kompetenz, Leidenschaft und Zuverlässigkeit.', miss: 'Wir haben Standorte in Köln, Bonn und Aachen.' },
  { rule: 'de.structures.egal-ob', hit: 'Egal, ob Sie Einsteiger oder Profi sind, diese Kamera begeistert.', miss: 'Die Kamera hat einen Automatikmodus und volle manuelle Steuerung.' },
  { rule: 'de.structures.rhetorical-question', hit: 'Warum ist das wichtig? Ganz einfach: Zeit ist Geld.', miss: 'Jede Stunde Stillstand kostet rund 4.000 Euro.' },
  { rule: 'de.structures.rhetorical-question', hit: 'Kennen Sie das? Der Drucker streikt.' },
  { rule: 'de.structures.staged-reveal', hit: 'Und genau hier kommt unser Tool ins Spiel.', miss: 'Unser Tool übernimmt diesen Abgleich.' },
  { rule: 'de.structures.staged-reveal', hit: 'Wir haben den Parser neu geschrieben. Das Ergebnis? Doppelte Geschwindigkeit.' },
  { rule: 'de.structures.nominal-phrases', hit: 'Im Rahmen der Umsetzung erfolgt die Durchführung durch das Team.', miss: 'Das Team setzt den Plan im März um.' },
  { rule: 'de.structures.nominal-density', hit: 'Die Bewertung der Planung erfordert die Prüfung der Umsetzung, die Sicherung der Qualität und die Steigerung der Wirksamkeit bei der Abstimmung.', miss: 'Wir prüfen jede Woche, ob die Fristen eingehalten werden.' },
  { rule: 'de.structures.function-verbs', hit: 'Die Methode kommt zur Anwendung, wenn wir eine Anpassung vornehmen.', miss: 'Ab Juni gilt die neue Methode.' },
  { rule: 'de.structures.passive-density', hit: 'Daten werden erfasst. Sie werden geprüft. Dann wird gelöscht, was erledigt wurde. Alles wurde dokumentiert.', miss: 'Wir erfassen die Daten und prüfen sie. Dann löschen wir, was erledigt ist.' },
  { rule: 'de.structures.impersonal-passive', hit: 'Es wird empfohlen, die Datei zu sichern.', miss: 'Wir empfehlen, die Datei zu sichern.' },
  { rule: 'de.structures.dies-opener', hit: 'Die App speichert offline. Dies ermöglicht es Nutzern, ohne Netz zu arbeiten. Dies führt zu weniger Ärger.', miss: 'Die App speichert offline, man kann also auch ohne Netz arbeiten.' },
  { rule: 'de.structures.appended-interpretation', hit: 'Der Umsatz stieg um 12 Prozent, was die Stärke unserer Strategie unterstreicht.', miss: 'Der Umsatz stieg um 12 Prozent.' },
  { rule: 'de.structures.genitive-chain', hit: 'Ziel ist die Verbesserung der Qualität der Betreuung der Kunden.', miss: 'Ziel ist, Kunden besser zu betreuen.' },
  { rule: 'de.structures.lets', hit: 'Werfen wir einen genaueren Blick auf die Zahlen.', miss: 'Die Zahlen stehen unten.' },
  // rhythm
  { rule: 'de.rhythm.moral-closer', hit: 'Der Kurs dauert sechs Wochen. Und das ist erst der Anfang.', miss: 'Der Kurs dauert sechs Wochen und endet mit einer Probeprüfung.' },
  { rule: 'de.rhythm.colon-labels', hit: 'Das Problem: zu viele Mails. Die Folge: Stress. Unsere Lösung: ein Filter.', miss: 'Das Problem: zu viele Mails.' },
  // punctuation
  { rule: 'de.punctuation.em-dash', hit: 'Die Lösung—einfach und schnell—überzeugt.', miss: 'Die Lösung – einfach und schnell – überzeugt.' },
  { rule: 'de.punctuation.english-number-format', hit: 'Am 03/15/2025 um 10am steigt der Preis um 3.5 Prozent.', miss: 'Am 15.03.2025 um 10 Uhr steigt der Preis um 3,5 Prozent.' },
  { rule: 'de.punctuation.unit-spacing', hit: 'Das kostet 50€ und spart 20%.', miss: 'Das kostet 50 € und spart 20 %.' },
  { rule: 'de.punctuation.space-before-mark', hit: 'Wichtig : Warum ?', miss: 'Wichtig: Warum?' },
  { rule: 'de.punctuation.space-before-mark', hit: 'Achtung ! Das Netz fällt aus.', miss: 'Wichtig ist vor allem `poolSize`: der Wert.' },
  { rule: 'de.punctuation.missing-comma-dass', hit: 'Wir hoffen dass Sie zufrieden sind.', miss: 'Wir hoffen, dass Sie zufrieden sind, ohne dass es teuer wird.' },
  { rule: 'de.punctuation.ellipsis-suspense', hit: 'Und dann … passierte es. Wir warteten … und warteten.', miss: 'Er schrieb: „Wir kommen […] später.“' },
  // register
  { rule: 'de.register.du-sie-mix', hit: 'Laden Sie die App herunter und leg los. Hast du Fragen, schreib uns. Dein Team.', miss: 'Laden Sie die App herunter und legen Sie los. Bei Fragen schreiben Sie uns.' },
  { rule: 'de.register.capitalized-du', hit: 'Hier findest Du alles für Deinen Garten.', miss: 'Hier findest du alles für deinen Garten.' },
  { rule: 'de.register.servility', hit: 'Zögern Sie nicht, uns jederzeit zu kontaktieren.', miss: 'Bei Fragen erreichen Sie mich unter 0711 48 22 90.' },
  { rule: 'de.register.hedge-stack', hit: 'Das könnte unter Umständen zu Verzögerungen führen.', miss: 'Das könnte zu Verzögerungen führen.' },
  { rule: 'de.register.ad-tone', hit: 'Erleben Sie Kaffeegenuss mit Leidenschaft.', miss: 'Mit dem Update erfassen Sie Arbeitszeiten auch am Handy.' },
  { rule: 'de.register.false-intimacy', hit: 'Hand aufs Herz: Wer liebt schon Steuererklärungen?', miss: 'Die Steuererklärung schieben viele bis Juli auf.' },
  { rule: 'de.register.announcement-gush', hit: 'Ich freue mich riesig, euch mitteilen zu können, dass ich wechsle.', miss: 'Ab Februar arbeite ich bei der Fahrwerk AG.' },
  // quotes
  { rule: 'de.quotes.straight-double', hit: 'Das Projekt heißt "Nordlicht".', miss: 'Das Projekt heißt „Nordlicht“.' },
  { rule: 'de.quotes.english-curly', hit: 'Sie nannte es “mutig”.', miss: 'Sie nannte es „mutig“ und ging.' },
  { rule: 'de.quotes.mismatched', hit: 'Sie nannte es „mutig” und ging.', miss: 'Sie nannte es „mutig“ und ging.' },
  { rule: 'de.quotes.spaced-guillemets', hit: '« Wir bleiben », sagte die Gemeinderätin.', miss: '«Wir bleiben», sagte die Gemeinderätin.' },
  { rule: 'de.quotes.de-ch-style', hit: 'Er sagte „ja“, dann „nein“ und später «vielleicht».', miss: 'Er sagte „ja“ und dann „nein“.' },
  { rule: 'de.quotes.de-ch-style', hit: 'Er sagte „ja“.', variant: 'de-CH' },
  { rule: 'de.quotes.genitive-apostrophe', hit: "Wir sitzen in Peter's Café.", miss: 'Wir sitzen in Peters Café. Wie geht’s dir?' },
  // variants
  { rule: 'de.variants.eszett-ch', hit: 'Freundliche Grüße aus der Bahnhofstraße', miss: 'Freundliche Grüsse aus der Bahnhofstrasse', variant: 'de-CH' },
  { rule: 'de.variants.januar-jaenner', hit: 'Die Messe ist im Jänner, die Tagung im Jänner, der Ball im Januar.', miss: 'Die Messe ist im Jänner, die Tagung im Februar.' },
  { rule: 'de.variants.januar-jaenner', hit: 'Die Messe findet heuer im Januar statt.', variant: 'de-AT' },
  { rule: 'de.variants.at-vocabulary', hit: 'Ein Sackerl Paradeiser und eine Tüte Semmeln.', miss: 'Ein Sackerl Paradeiser und zwei Semmeln.' },
  { rule: 'de.variants.at-vocabulary', hit: 'Eine Tüte Tomaten, bitte.', variant: 'de-AT' },
  { rule: 'de.variants.ch-vocabulary', hit: 'Grillen Sie am Wochenende? Parken Sie gratis vor dem Laden.', miss: 'Grillieren Sie am Wochenende? Parkieren Sie gratis vor dem Laden.', variant: 'de-CH' },
  { rule: 'de.variants.ch-vocabulary', hit: 'Mit dem Velo zum Laden, dort parkieren und dann mit dem Fahrrad weiter, das Velo bleibt.' },
  { rule: 'de.variants.ch-money', hit: 'Das Abo kostet 1.200,00 CHF pro Jahr.', miss: 'Das Abo kostet CHF 1’200.– pro Jahr.', variant: 'de-CH' },
  { rule: 'de.variants.perfect-sein-haben', hit: 'Ich habe zwei Stunden im Café gesessen.', miss: 'Ich bin zwei Stunden im Café gesessen.', variant: 'de-AT' },
  { rule: 'de.variants.perfect-sein-haben', hit: 'Wir sind lange gesessen, und ich bin oft gestanden, aber du hast nur gesessen.' },
  // formatting
  { rule: 'de.formatting.split-compounds', hit: 'Unser Kunden Service hilft bei der Software Installation.', miss: 'Unser Kundenservice hilft bei der Softwareinstallation.' },
  { rule: 'de.formatting.split-compounds', hit: 'Unser Onlineshop ist KI gestützt, schreiben Sie eine E Mail.' },
  { rule: 'de.formatting.summary-heading', hit: '## Fazit\n\nGute Planung hilft.', miss: '## Ergebnisse\n\nGute Planung hilft.' },
];

describe('de rules', () => {
  testRuleCases(L, CASES);
});

describe('de built-in checks', () => {
  test('uniform sentence lengths', () => {
    const t = 'Die Software wertet Ihre Daten in Echtzeit aus. Sie erkennt Muster in allen Ihren Daten. Sie liefert Ihnen klare Empfehlungen für morgen. Die Plattform verbindet viele gängige Dienste.';
    expect(ids(t, L)).toContain('de.rhythm.uniform-sentences');
    expect(ids('Es brach. Wir haben den ganzen Dienstagnachmittag gesucht, bis klar war, dass beim Update ein Schalter umgesprungen war. Jetzt läuft es. Der Patch ist in 2.3.1.', L)).not.toContain('de.rhythm.uniform-sentences');
  });
  test('repeated openers', () => {
    expect(ids('Wir planen. Wir bauen. Wir liefern. Dann ruhen wir.', L)).toContain('de.rhythm.repeated-openers');
  });
  test('connector chains', () => {
    expect(ids('Jedoch ist es langsam. Außerdem ist es teuer. Deshalb haben wir aufgehört. Es war Mai.', L)).toContain('de.rhythm.connector-chain');
  });
  test('dash habit', () => {
    expect(ids('Es geht — meistens. Die API — die alte — ist langsam. Fixes — bald.', L)).toContain('de.punctuation.dash-habit');
    expect(ids('Es geht – meistens. Der Rest dieses langen Absatzes kommt ohne Striche aus und erzählt noch eine ganze Weile von anderen Dingen, mit vielen weiteren Wörtern.', L)).not.toContain('de.punctuation.dash-habit');
  });
  test('exclamations', () => {
    expect(ids('Toll! Super! Wahnsinn! Fertig.', L)).toContain('de.punctuation.exclamations');
  });
  test('bold sprinkled through prose', () => {
    expect(ids('Ein **schnelles**, **günstiges**, **einfaches** und **sicheres** Werkzeug.', L)).toContain('de.formatting.bold-sprinkle');
  });
  test('bold labels in lists', () => {
    expect(ids('- **Flexibilität:** Sie arbeiten, wann Sie wollen.\n- **Effizienz:** Alles geht schneller.\n- **Sicherheit:** Daten bleiben geschützt.', L)).toContain('de.formatting.bold-lead-list');
  });
  test('emoji bullets', () => {
    expect(ids('- 🚀 Schnell\n- ✅ Sicher', L)).toContain('de.formatting.emoji-bullets');
    expect(ids('- Schnell\n- Sicher', L)).not.toContain('de.formatting.emoji-bullets');
  });
  test('English title case in headings, but not German nouns', () => {
    expect(ids('## Warum Ihr Team Einen Klaren Plan Braucht', L)).toContain('de.formatting.title-case');
    expect(ids('## Warum Ihr Team einen klaren Plan braucht', L)).not.toContain('de.formatting.title-case');
    expect(ids('## Neue Regeln für Mieter und Vermieter', L)).not.toContain('de.formatting.title-case');
  });
});

describe('de variants', () => {
  test('ß is only flagged for de-CH', () => {
    expect(ids('Grüße aus der Straße', L, 'de-CH')).toContain('de.variants.eszett-ch');
    expect(ids('Grüße aus der Straße', L, 'de-DE')).not.toContain('de.variants.eszett-ch');
    expect(ids('Grüße aus der Straße', L)).not.toContain('de.variants.eszett-ch');
  });
  test('Swiss quotes are expected in de-CH, German ones elsewhere', () => {
    expect(ids('Er sagte «ja».', L, 'de-DE')).toContain('de.quotes.de-ch-style');
    expect(ids('Er sagte «ja».', L, 'de-CH')).not.toContain('de.quotes.de-ch-style');
    expect(ids('Er sagte „ja“.', L, 'de-AT')).not.toContain('de.quotes.de-ch-style');
  });
  test('Swiss money format is checked only for de-CH; German number format is not', () => {
    expect(ids('Preis: CHF 12,50.', L, 'de-CH')).toContain('de.variants.ch-money');
    expect(ids('Preis: 12,50 €.', L, 'de-DE')).not.toContain('de.variants.ch-money');
    expect(ids('Wachstum um 3.5 Prozent.', L, 'de-CH')).not.toContain('de.punctuation.english-number-format');
  });
  test('Austrian vocabulary is expected in de-AT', () => {
    expect(ids('Ein Sackerl Paradeiser.', L, 'de-AT')).not.toContain('de.variants.at-vocabulary');
    expect(ids('Ein Sackerl Paradeiser.', L, 'de-DE')).toContain('de.variants.at-vocabulary');
  });
  test('sentence-initial „Sie“ does not count as polite address', () => {
    expect(ids('Sie kam spät. Hast du sie gesehen? Dein Bruder wusste es.', L)).not.toContain('de.register.du-sie-mix');
  });
});
