import { atStart, B, E, words } from '../text';
import type { LanguagePack } from '../types';

/**
 * German. Catalogue: skills/plainvoice-de/tells.md.
 * Weights: 3 = near-certain machine habit, 2 = clear tell, 1 = weak alone (often with minCount or per100).
 */

/** Words that mark the polite form mid-sentence (case-sensitive; sentence-initial „Sie“ is ambiguous). */
const SIE_FORMS = `(?:Sie|Ihnen|Ihr|Ihre|Ihren|Ihrem|Ihrer|Ihres)`;
const DU_UPPER = `(?:Du|Dich|Dir|Dein|Deine|Deinen|Deinem|Deiner|Deines|Euch|Euer|Eure|Euren|Eurem|Eurer)`;

const de: LanguagePack = {
  code: 'de',
  name: 'Deutsch',
  englishName: 'German',
  variants: ['de-DE', 'de-AT', 'de-CH'],
  units: 'words',
  abbreviations: [
    'bzw', 'usw', 'ca', 'ggf', 'evtl', 'inkl', 'exkl', 'zzgl', 'vgl', 'nr', 'str', 'd.h', 'u.a', 'z.b', 'z.t', 'u.u', 'o.ä', 'u.ä',
    's.o', 's.u', 'v.a', 'i.d.r', 'bspw', 'etc', 'sog', 'lt', 'gem', 'abs', 'tel', 'mio', 'mrd', 'jh', 'dr', 'prof', 'hr', 'hrn',
    'fr', 'min', 'max', 'allg', 'bzgl', 'einschl', 'zz', 'zzt',
  ],
  detect: {
    stopwords: ['der', 'die', 'das', 'und', 'ist', 'nicht', 'ein', 'eine', 'einen', 'einem', 'zu', 'den', 'dem', 'des', 'mit', 'von', 'sich', 'auf', 'für', 'im', 'auch', 'es', 'sie', 'wir', 'ich', 'du', 'aber', 'oder', 'wie', 'bei', 'nach', 'aus', 'noch', 'nur', 'werden', 'wird', 'sind', 'hat', 'haben', 'kann', 'dass', 'wenn', 'sehr', 'über'],
    hints: /[äöüß]|sch|ung(?![a-zäöü])|keit(?![a-z])|heit(?![a-z])/u,
  },
  rules: [
    // ── phrases ──────────────────────────────────────────────────────────────
    {
      id: 'de.phrases.opening-world',
      category: 'phrases',
      weight: 3,
      message: 'Einstieg mit der „heutigen Welt“ sagt nichts; mit der Sache, der Zahl oder dem Problem beginnen.',
      patterns: [
        words([
          'in der heutigen schnelllebigen welt', 'in der heutigen digitalen welt', 'in der heutigen digitalen zeit', 'in der heutigen zeit',
          'in der heutigen welt', 'in unserer heutigen gesellschaft', 'in zeiten der digitalisierung', 'in einer welt, in der',
          'in einer zunehmend digitalen', 'im digitalen zeitalter', 'heutzutage mehr denn je', 'wichtiger denn je',
        ]),
        new RegExp(`${B}in\\s+der\\s+heutigen\\s+(?:[\\p{L}-]+\\s+){0,2}(?:Welt|Zeit|Gesellschaft|Arbeitswelt|Geschäftswelt|Ära)${E}`, 'iu'),
      ],
    },
    {
      id: 'de.phrases.importance-announcement',
      category: 'phrases',
      weight: 3,
      message: 'Die Ankündigung ersetzt die Aussage; den Inhalt direkt sagen.',
      patterns: [
        words([
          'es ist wichtig zu beachten', 'es ist wichtig, zu beachten', 'es ist wichtig zu betonen', 'es ist wichtig zu erwähnen',
          'es ist wichtig zu verstehen', 'es ist wichtig zu wissen', 'es ist erwähnenswert', 'es sei darauf hingewiesen',
          'es sollte beachtet werden', 'es gilt zu beachten', 'hierbei gilt es zu berücksichtigen', 'nicht zu vergessen ist',
          'es ist zu beachten', 'es ist unerlässlich',
        ]),
      ],
    },
    {
      id: 'de.phrases.crucial-role',
      category: 'phrases',
      weight: 2,
      message: '„Spielt eine entscheidende Rolle“ behauptet Wichtigkeit, ohne die Wirkung zu nennen; sagen, was es bewirkt.',
      patterns: [
        new RegExp(`${B}(?:spielt|spielen|spielte|spielten)\\s+(?:dabei\\s+|hier\\s+|hierbei\\s+)?eine\\s+(?:entscheidende|zentrale|wichtige|wesentliche|maßgebliche|tragende|bedeutende|immer\\s+größere)\\s+Rolle${E}`, 'iu'),
        new RegExp(`${B}eine\\s+(?:entscheidende|zentrale|wesentliche|maßgebliche)\\s+Rolle\\s+(?:dabei\\s+|hier\\s+)?(?:spielt|spielen)${E}`, 'iu'),
        words(['kommt eine schlüsselrolle zu', 'ist von zentraler bedeutung', 'ist von entscheidender bedeutung', 'sind von zentraler bedeutung']),
      ],
    },
    {
      id: 'de.phrases.dive-in',
      category: 'phrases',
      weight: 2,
      message: 'Das Bild vom Eintauchen kündigt nur an; die Ankündigung streichen und anfangen.',
      patterns: [
        words([
          'tauchen wir ein', 'tauchen wir tiefer ein', 'tauchen sie ein', 'tauche ein', 'taucht ein in', 'tauchen ein in',
          'in die welt … eintauchen', 'tief … eintauchen', 'tauchen … tief … ein', 'einen tiefen einblick', 'ein tiefer einblick',
        ]),
      ],
    },
    {
      id: 'de.phrases.buzzwords',
      category: 'phrases',
      weight: 1,
      minCount: 2,
      message: 'Beraterwort ohne Inhalt; sagen, was konkret angepasst, verbunden oder neu ist.',
      patterns: [
        words([
          'nahtlos*', 'maßgeschneidert*', 'massgeschneidert*', 'ganzheitlich*', 'mehrwert', 'mehrwerte', 'innovativ*',
          'zukunftsweisend*', 'zukunftsfähig*', 'passgenau*', 'synergie*', 'gamechanger', 'game-changer', 'state of the art',
          'best practice', 'best practices', 'agil*',
        ]),
      ],
    },
    {
      id: 'de.phrases.next-level',
      category: 'phrases',
      weight: 2,
      message: 'Steigerungsbild ohne Maß; die messbare Veränderung nennen oder den Satz streichen.',
      patterns: [
        words([
          'auf das nächste level', 'aufs nächste level', 'auf ein neues level', 'auf ein ganz neues level', 'auf einem völlig neuen level',
          'auf einem neuen level', 'volle* potenzial*', 'volle* potential*', 'potenzial entfalt*', 'potential entfalt*',
          'potenzial … entfalt*', 'potenzial voll ausschöpf*', 'neue maßstäbe', 'neue massstäbe', 'wachstum beflügel*',
        ]),
      ],
    },
    {
      id: 'de.phrases.journey',
      category: 'phrases',
      weight: 2,
      message: 'Die „Reise“ als Bild für ein gewöhnliches Vorhaben ist abgenutzt; das Vorhaben beim Namen nennen.',
      patterns: [
        words([
          'auf dieser reise', 'auf ihrer reise zu*', 'auf deiner reise zu*', 'auf eurer reise zu*', 'ihre reise zur', 'deine reise zur',
          'teil unserer reise', 'teil dieser reise', 'die reise hat gerade erst begonnen', 'eine unglaubliche reise', 'eine spannende reise',
          'begleiten sie uns auf', 'begleite uns auf', 'reise zu mehr', 'wohin die reise geht',
        ]),
      ],
    },
    {
      id: 'de.phrases.enthusiasm',
      category: 'phrases',
      weight: 1,
      minCount: 2,
      per100: 0.5,
      message: 'Begeisterungswort statt Begründung; zeigen, was neu oder ungewöhnlich ist.',
      patterns: [words(['spannend*', 'faszinierend*', 'beeindruckend*', 'bahnbrechend*', 'revolutionär*', 'unglaublich*', 'meilenstein'])],
    },
    {
      id: 'de.phrases.connectors',
      category: 'phrases',
      weight: 1,
      minCount: 2,
      message: 'Leerer Übergang am Satzanfang; weglassen oder die echte Beziehung nennen (deshalb, trotzdem, dafür).',
      patterns: [words(['darüber hinaus', 'des weiteren', 'ferner', 'zudem', 'nicht zuletzt', 'last but not least', 'in diesem zusammenhang'], { start: true })],
    },
    {
      id: 'de.phrases.intensifiers',
      category: 'phrases',
      weight: 1,
      minCount: 3,
      message: 'Gehäufte Verstärker schwächen die Aussage; streichen oder durch eine Größe ersetzen.',
      patterns: [words(['äußerst', 'äusserst', 'absolut', 'definitiv', 'enorm*', 'signifikant*', 'überaus', 'zweifellos', 'zweifelsohne', 'durchaus'])],
    },
    {
      id: 'de.phrases.praise-filler',
      category: 'phrases',
      weight: 3,
      message: 'Pauschales Lob vor der Antwort wirkt mechanisch; einmal knapp danken und dann antworten.',
      patterns: [
        words([
          'gute frage', 'tolle frage', 'super frage', 'was für eine tolle frage', 'ihr anliegen ist uns sehr wichtig', 'ihr anliegen ist uns wichtig',
          'dein anliegen ist uns wichtig', 'für ihre wertvolle', 'für deine wertvolle', 'wir schätzen ihr feedback sehr', 'ihre zufriedenheit liegt uns am herzen',
        ]),
      ],
    },
    {
      id: 'de.phrases.wrap-up',
      category: 'phrases',
      weight: 2,
      message: 'Zusammenfassende Schlussformel wiederholt nur; mit dem letzten neuen Gedanken enden.',
      patterns: [
        words(
          [
            'zusammenfassend lässt sich sagen', 'zusammenfassend lässt sich festhalten', 'abschließend lässt sich sagen', 'abschließend lässt sich festhalten',
            'zusammenfassend', 'alles in allem', 'kurz gesagt', 'kurzum', 'unterm strich', 'fazit:',
          ],
          { start: true },
        ),
      ],
    },
    {
      id: 'de.phrases.chatbot-leftover',
      category: 'phrases',
      weight: 3,
      message: 'Rest aus dem Chatfenster, der nicht zum Text gehört; restlos löschen.',
      patterns: [
        words([
          'gerne! hier ist', 'gern! hier ist', 'natürlich! hier ist', 'klar! hier ist', 'hier ist eine überarbeitete version', 'hier ist ein entwurf',
          'hier ist eine verbesserte version', 'hier ist der überarbeitete text', 'ich hoffe, das hilft', 'ich hoffe, dies hilft', 'hoffe, das hilft',
          'lass mich wissen, wenn du weitere fragen hast', 'lassen sie mich wissen, wenn sie weitere fragen haben', 'als ki-modell', 'als ki-sprachmodell',
          'als sprachmodell', 'soll ich den text', 'soll ich die e-mail', 'möchtest du, dass ich', 'möchten sie, dass ich',
        ]),
      ],
    },
    {
      id: 'de.phrases.outlook-closer',
      category: 'phrases',
      weight: 2,
      message: 'Schlusssatz, der zu jedem Thema passt; mit einer konkreten Frist, Station oder offenen Frage enden.',
      patterns: [
        words([
          'man darf gespannt sein', 'die zukunft bleibt spannend', 'es bleibt spannend', 'eines ist sicher', 'die möglichkeiten sind grenzenlos',
          'die möglichkeiten sind endlos', 'packen wir es an', "packen wir's an",
        ]),
      ],
    },

    // ── structures ───────────────────────────────────────────────────────────
    {
      id: 'de.structures.calques',
      category: 'structures',
      weight: 2,
      message: 'Lehnübersetzung aus dem Englischen; „ist sinnvoll“, „letztlich“, „etwas bewirken“ oder „klären“ schreiben.',
      patterns: [
        words([
          'macht sinn', 'machen sinn', 'machte sinn', 'macht keinen sinn', 'macht absolut sinn', 'macht durchaus sinn', 'macht es sinn',
          'am ende des tages', 'einen unterschied machen', 'einen großen unterschied machen', 'macht einen unterschied', 'macht den unterschied',
          'fragen adressieren', 'probleme adressieren', 'erreicht sie wohlbehalten', 'erreicht dich wohlbehalten',
        ]),
      ],
    },
    {
      id: 'de.structures.in-year',
      category: 'structures',
      weight: 2,
      message: '„in 2025“ ist dem Englischen nachgebildet; „2025“ oder „im Jahr 2025“ schreiben.',
      patterns: [new RegExp(`${B}in\\s+(?:19|20)\\d{2}(?![\\p{L}\\p{N}.,])(?!\\s+\\p{Lu})`, 'iu')],
    },
    {
      id: 'de.structures.not-only',
      category: 'structures',
      weight: 2,
      minCount: 2,
      message: '„Nicht nur …, sondern auch …“ als Gewohnheit; beide Punkte einfach mit „und“ nennen.',
      patterns: [words(['nicht nur … sondern'])],
    },
    {
      id: 'de.structures.contrast-frame',
      category: 'structures',
      weight: 2,
      message: 'Kontrast gegen eine Meinung, die niemand vertreten hat; die eigene Aussage direkt behaupten und begründen.',
      patterns: [
        new RegExp(`${B}es\\s+geht\\s+nicht\\s+(?:nur\\s+)?um\\s+[^.!?\\n]{1,60}[.!?]\\s+es\\s+geht\\s+um${E}`, 'iu'),
        new RegExp(`${B}(?:das|es)\\s+ist\\s+kein(?:e|en)?\\s+[^.!?\\n–—]{1,40}?\\s*[–—]\\s*(?:das|es)\\s+ist${E}`, 'iu'),
      ],
    },
    {
      id: 'de.structures.triads',
      category: 'structures',
      weight: 1,
      minCount: 3,
      per100: 1.2,
      message: 'Dreierreihen als Reflex; nur die Glieder behalten, die sich belegen lassen.',
      patterns: [new RegExp(`${B}[\\p{L}-]{3,},\\s+[\\p{L}-]{3,}\\s+und\\s+[\\p{L}-]{3,}${E}`, 'u')],
    },
    {
      id: 'de.structures.egal-ob',
      category: 'structures',
      weight: 2,
      message: '„Egal, ob Sie … oder …“ soll alle ansprechen und erreicht niemanden; die Zielgruppe nennen oder den Einschub streichen.',
      patterns: [
        new RegExp(`${B}(?:egal|ganz\\s+gleich|unabhängig\\s+davon),?\\s+ob\\s+(?:Sie|du|ihr)\\s+[^.!?\\n]{1,80}?\\s+oder${E}`, 'iu'),
        words(['ob jung oder alt', 'ob anfänger oder profi', 'ob einsteiger oder profi', 'ob start-up oder konzern']),
      ],
    },
    {
      id: 'de.structures.rhetorical-question',
      category: 'structures',
      weight: 2,
      message: 'Der Text stellt sich selbst eine Frage und beantwortet sie sofort; die Antwort als Aussage schreiben.',
      patterns: [
        new RegExp(`\\?\\s+(?:Ganz\\s+einfach|Ganz\\s+klar|Ganz\\s+simpel|Die\\s+Antwort\\s+ist\\s+einfach)[:!.,]`, 'u'),
        words(['was bedeutet das konkret?', 'was bedeutet das für sie?', 'was bedeutet das für dich?', 'was heißt das konkret?', 'kennen sie das?', 'kennst du das?'], { start: true }),
      ],
    },
    {
      id: 'de.structures.staged-reveal',
      category: 'structures',
      weight: 2,
      message: 'Inszenierte Enthüllung ohne Anlass; den Inhalt ohne Trommelwirbel nennen.',
      patterns: [
        words(['die antwort ist überraschend einfach', 'die antwort ist einfach', 'die lösung ist einfach', 'und genau hier kommt', 'genau hier kommt', 'hier ist der clou', 'und das beste:', 'das beste:', 'die gute nachricht:'], { start: true }),
        words(['das ergebnis?', 'die lösung?', 'das geheimnis?', 'die antwort?', 'das geheimnis:'], { start: true }),
        words(['kommt … ins spiel', 'kommen … ins spiel']),
      ],
    },
    {
      id: 'de.structures.nominal-phrases',
      category: 'structures',
      weight: 1,
      minCount: 2,
      message: 'Nominalstil versteckt Handelnde und Verben; das Verb zurückholen und sagen, wer handelt.',
      patterns: [
        words([
          'im rahmen der', 'im rahmen des', 'im rahmen von', 'zur sicherstellung', 'die durchführung', 'der durchführung', 'nach der erfolgreichen durchführung',
          'unter berücksichtigung', 'zwecks', 'seitens', 'zur gewährleistung', 'die gewährleistung', 'die ermöglichung', 'zur optimierung',
          'die fertigstellung', 'erfolgt über', 'erfolgt durch', 'erfolgt mittels',
        ]),
      ],
    },
    {
      id: 'de.structures.nominal-density',
      category: 'structures',
      weight: 1,
      minCount: 6,
      per100: 7,
      message: 'Sehr viele Hauptwörter auf -ung, -keit und -heit; einige davon in Verben zurückverwandeln.',
      patterns: [new RegExp(`${B}\\p{Lu}\\p{Ll}+(?:ung|ungen|keit|keiten|heit|heiten)${E}`, 'u')],
    },
    {
      id: 'de.structures.function-verbs',
      category: 'structures',
      weight: 1,
      minCount: 2,
      message: 'Funktionsverbgefüge statt klarem Verb; „anwenden“, „einsetzen“, „erwägen“ oder „unterstützen“ schreiben.',
      patterns: [
        words([
          'zur anwendung kommen', 'zur anwendung kommt', 'kommt zur anwendung', 'kommen zur anwendung', 'zum einsatz kommen', 'kommt zum einsatz',
          'kommen zum einsatz', 'zum einsatz bringen', 'in erwägung ziehen', 'in erwägung gezogen', 'unterstützung leisten', 'in kenntnis setzen',
          'in kenntnis gesetzt', 'eine anpassung vornehmen', 'eine optimierung vornehmen', 'eine prüfung vornehmen', 'zur durchführung bringen',
        ]),
      ],
    },
    {
      id: 'de.structures.passive-density',
      category: 'structures',
      weight: 1,
      minCount: 5,
      per100: 3,
      message: 'Viele Passivformen dicht hintereinander; Handelnde nennen und ins Aktiv setzen.',
      patterns: [words(['wird', 'werden', 'wurde', 'wurden', 'worden'])],
    },
    {
      id: 'de.structures.impersonal-passive',
      category: 'structures',
      weight: 2,
      message: 'Unpersönliche Passivformel; sagen, wer empfiehlt oder wer etwas festgestellt hat.',
      patterns: [
        words([
          'es wird empfohlen', 'es kann festgestellt werden', 'es konnte festgestellt werden', 'es wurde festgestellt', 'es lässt sich feststellen',
          'es ist festzustellen', 'es wird darauf hingewiesen', 'es wurde beschlossen', 'darüber hinaus wurde ermittelt', 'wurde ermittelt, dass',
        ]),
      ],
    },
    {
      id: 'de.structures.dies-opener',
      category: 'structures',
      weight: 1,
      minCount: 2,
      message: 'Satzanfang mit „Dies ermöglicht“ und Ähnlichem; die Sätze verbinden oder das Subjekt nennen.',
      patterns: [
        atStart('Dies(?:es)?\\s+(?:ermöglicht|führt|stellt|sorgt|bedeutet|zeigt|unterstreicht|gewährleistet|trägt|schafft)(?![\\p{L}])'),
        words(['dadurch wird gewährleistet', 'dies ermöglicht es']),
      ],
    },
    {
      id: 'de.structures.appended-interpretation',
      category: 'structures',
      weight: 2,
      message: 'Angehängte Deutung bewertet die Tatsache mit austauschbaren Worten; die Tatsache allein stehen lassen.',
      patterns: [
        words(['was zeigt, wie wichtig', 'was … unterstreicht', 'was die bedeutung … verdeutlicht', 'diese ergebnisse unterstreichen', 'und genau das macht den unterschied', 'genau das macht den unterschied']),
      ],
    },
    {
      id: 'de.structures.genitive-chain',
      category: 'structures',
      weight: 1,
      message: 'Drei Genitive hintereinander; ein Verb einsetzen oder ein gebräuchliches Kompositum bilden.',
      patterns: [new RegExp(`${B}(?:der|des)\\s+\\p{Lu}\\p{Ll}+\\s+(?:der|des)\\s+\\p{Lu}\\p{Ll}+\\s+(?:der|des)\\s+\\p{Lu}\\p{Ll}+${E}`, 'u')],
    },
    {
      id: 'de.structures.lets',
      category: 'structures',
      weight: 2,
      message: 'Ankündigung eines gemeinsamen Blicks statt Inhalt; gleich mit dem Inhalt anfangen.',
      patterns: [
        words([
          'lassen sie uns gemeinsam', 'lass uns gemeinsam', 'lasst uns gemeinsam', 'werfen wir einen genaueren blick', 'werfen wir einen näheren blick',
          'werfen wir einen blick', 'schauen wir uns … genauer an', 'sehen wir uns … genauer an', 'in diesem artikel erfahren sie', 'in diesem beitrag erfahren sie',
          'in diesem artikel zeigen wir', 'in diesem artikel tauchen wir',
        ]),
      ],
    },

    // ── rhythm ───────────────────────────────────────────────────────────────
    {
      id: 'de.rhythm.moral-closer',
      category: 'rhythm',
      weight: 2,
      message: 'Merksatz am Absatzende, der den Schluss vorwegnimmt; den Absatz mit der letzten Information enden lassen.',
      patterns: [
        words([
          'und das ist erst der anfang', 'so einfach kann es sein', 'so einfach ist das', 'am ende zählt nur eines', 'denn am ende zählt nur eines',
          'zählt nur eines', 'und das beste daran', 'qualität zahlt sich eben aus', 'qualität zahlt sich aus',
        ]),
      ],
    },
    {
      id: 'de.rhythm.colon-labels',
      category: 'rhythm',
      weight: 1,
      minCount: 3,
      message: 'Folientakt aus kurzer Ankündigung und Doppelpunkt; ganze Sätze mit Verb schreiben.',
      patterns: [atStart('(?:Das|Die|Der|Unser|Unsere|Ihr|Ihre|Mein|Meine)\\s+\\p{L}+:(?=\\s)')],
    },

    // ── punctuation ──────────────────────────────────────────────────────────
    {
      id: 'de.punctuation.em-dash',
      category: 'punctuation',
      weight: 2,
      message: 'Geviertstrich (—) ist englische Typografie; im Deutschen den Halbgeviertstrich mit Leerzeichen ( – ) oder ein Komma setzen.',
      patterns: [/(?<=[\p{L}\p{N}])—(?=[\p{L}\p{N}])/u, /(?<=[\p{L}\p{N},.])[ \t]—[ \t](?=[\p{L}\p{N}])/u],
    },
    {
      id: 'de.punctuation.english-number-format',
      category: 'punctuation',
      weight: 2,
      message: 'Englisches Zahlen-, Datums- oder Zeitformat; Dezimalkomma, „12.03.2025“ und „10 Uhr“ verwenden.',
      exceptVariants: ['de-CH'],
      patterns: [
        /(?<![\p{N}.,])\d+\.\d{1,2}[ \t]?(?:%|Prozent)/u,
        /(?<![\p{N}/])\d{1,2}\/\d{1,2}\/(?:\d{4}|\d{2})(?![\p{N}/])/u,
        /(?<![\p{L}\p{N}])\d{1,2}(?::\d{2})?(?:am|pm|a\.m\.|p\.m\.)(?![\p{L}])/iu,
      ],
    },
    {
      id: 'de.punctuation.unit-spacing',
      category: 'punctuation',
      weight: 1,
      minCount: 2,
      message: 'Prozent- und Eurozeichen ohne Leerzeichen oder vor der Zahl; „20 %“ und „50 €“ schreiben.',
      patterns: [/(?<=\d)[%€](?![\p{L}])/u, /€[ \t]?\d/u],
    },
    {
      id: 'de.punctuation.space-before-mark',
      category: 'punctuation',
      weight: 2,
      message: 'Leerzeichen vor Doppelpunkt, Fragezeichen oder Ausrufezeichen ist französisch; das Zeichen direkt anhängen.',
      // Exactly one space: blanked inline code leaves a longer run of spaces before the mark.
      patterns: [/(?<=\p{L})[ \t  ][?!:;](?=\s|$)/u],
    },
    {
      id: 'de.punctuation.missing-comma-dass',
      category: 'punctuation',
      weight: 1,
      message: 'Vor „dass“ fehlt das Komma; den Nebensatz mit Komma abtrennen.',
      patterns: [
        /(?<=\p{L})(?<!(?<![\p{L}])(?:so|ohne|als|statt|anstatt|außer|ausser|bis|nur|und|oder|aber|sondern|also|jedoch|zumal|kaum|vorausgesetzt|angenommen|gesetzt|sodass|ob|weil|wenn|nicht))[ \t]+dass(?![\p{L}])/iu,
      ],
    },
    {
      id: 'de.punctuation.ellipsis-suspense',
      category: 'punctuation',
      weight: 1,
      minCount: 2,
      message: 'Auslassungspunkte als Spannungsmittel; Punkt oder Komma setzen und „[…]“ nur für echte Auslassungen nutzen.',
      patterns: [/(?<!\[)(?:\.\.\.|…)(?!\])(?=[ \t]+\p{Ll})/u],
    },

    // ── register ─────────────────────────────────────────────────────────────
    {
      kind: 'mix',
      id: 'de.register.du-sie-mix',
      category: 'register',
      weight: 2,
      message: 'Anrede gemischt: {side} hier, sonst {other}; eine Anrede durchziehen, auch bei Possessiva und Imperativen.',
      sides: [
        {
          label: 'Sie',
          patterns: [
            new RegExp(`(?<=[\\p{Ll},][ \\t]{1,3})${SIE_FORMS}${E}`, 'u'),
            new RegExp(`${B}Ihnen${E}`, 'u'),
          ],
        },
        { label: 'du', patterns: [words(['du', 'dich', 'dir', 'dein', 'deine', 'deinen', 'deinem', 'deiner', 'deines', 'euch', 'euer', 'eure', 'euren', 'eurem', 'eurer'])] },
      ],
    },
    {
      id: 'de.register.capitalized-du',
      category: 'register',
      weight: 1,
      minCount: 2,
      message: 'Großgeschriebenes „Du“ oder „Dein“ gehört in Briefe, nicht in Web- und Werbetexte; dort klein schreiben.',
      patterns: [new RegExp(`(?<=[\\p{Ll},][ \\t]{1,3})${DU_UPPER}${E}`, 'u')],
    },
    {
      id: 'de.register.servility',
      category: 'register',
      weight: 2,
      message: 'Gestapelte Höflichkeit klingt leer; einmal höflich sein, dann konkret werden (Telefonnummer, Frist, Person).',
      patterns: [
        words([
          'zögern sie nicht', 'zögere nicht', 'zögert nicht', 'stehen wir ihnen jederzeit gerne zur verfügung', 'stehen wir ihnen jederzeit zur verfügung',
          'stehe ich ihnen jederzeit gerne zur verfügung', 'stehen wir ihnen gerne zur verfügung', 'für etwaige unannehmlichkeiten', 'wir entschuldigen uns vielmals',
          'es wäre uns eine freude', 'es wäre mir eine freude', 'ich hoffe, diese e-mail erreicht sie', 'ich hoffe, diese nachricht erreicht sie',
          'wir verstehen vollkommen', 'wir verstehen voll und ganz',
        ]),
      ],
    },
    {
      id: 'de.register.hedge-stack',
      category: 'register',
      weight: 2,
      message: 'Mehrere Einschränkungen übereinander; eine behalten, die stimmt, und den Grad der Unsicherheit nicht ändern.',
      patterns: [
        words([
          'möglicherweise unter umständen', 'unter umständen möglicherweise', 'eventuell möglicherweise', 'möglicherweise eventuell', 'könnte unter umständen',
          'könnte möglicherweise', 'könnte eventuell', 'könnte gegebenenfalls', 'tendenziell eher', 'grundsätzlich in der regel', 'in gewisser weise eventuell',
          'durchaus denkbar, dass gegebenenfalls', 'gegebenenfalls eventuell', 'unter umständen eventuell', 'möglicherweise … könnte', 'vielleicht … möglicherweise',
        ]),
      ],
    },
    {
      id: 'de.register.ad-tone',
      category: 'register',
      weight: 1,
      minCount: 2,
      message: 'Prospektsprache im Text; sachlich beschreiben, was geschieht.',
      patterns: [
        words([
          'erleben sie', 'entdecken sie', 'entdecke', 'revolutioniert die art', 'revolutionieren die art', 'ihr partner für', 'ihr zuverlässiger partner',
          'mit leidenschaft', 'mit herzblut', 'lassen sie sich begeistern', 'lass dich begeistern', 'kaffeegenuss', 'genuss pur',
        ]),
      ],
    },
    {
      id: 'de.register.false-intimacy',
      category: 'register',
      weight: 2,
      message: 'Behauptete Nähe vor dem Inhalt; Nähe mit eigener Erfahrung oder der konkreten Lage herstellen.',
      patterns: [words(['hand aufs herz', 'seien wir ehrlich', 'mal ehrlich', 'wir alle kennen das', 'wer kennt das nicht', 'kennen wir alle', 'wir alle wissen'])],
    },
    {
      id: 'de.register.announcement-gush',
      category: 'register',
      weight: 2,
      message: 'Aufgedrehte Ankündigung; die Nachricht selbst in den ersten Satz stellen.',
      patterns: [
        words([
          'große neuigkeiten', 'grosse neuigkeiten', 'tolle neuigkeiten', 'wir haben tolle neuigkeiten', 'ich freue mich riesig', 'freue* … mitteilen zu können',
          'freue* … bekannt zu geben', 'freue* … bekanntzugeben', 'stolz … verkünden', 'ich kann es kaum erwarten',
        ]),
      ],
    },

    // ── quotes ───────────────────────────────────────────────────────────────
    {
      id: 'de.quotes.straight-double',
      category: 'quotes',
      weight: 2,
      message: 'Gerade Anführungszeichen im deutschen Text; „…“ (in der Schweiz «…») setzen.',
      patterns: [/(?<![\p{L}\p{N}="])"[^"\n]{1,200}"(?![\p{L}\p{N}])/u],
    },
    {
      id: 'de.quotes.english-curly',
      category: 'quotes',
      weight: 2,
      message: 'Englische Anführungszeichen “…”; im Deutschen öffnet das Zeichen unten: „…“.',
      patterns: [/(?<![\p{L}\p{N}.,;:!?…)\]„])“[^“”„\n]{1,200}?[”“]/u, /(?<![\p{L}\p{N}])‘[^‘’‚\n]{1,60}’(?![\p{L}])/u],
    },
    {
      id: 'de.quotes.mismatched',
      category: 'quotes',
      weight: 2,
      message: 'Öffnendes und schließendes Anführungszeichen passen nicht zusammen; „…“ vollständig setzen.',
      patterns: [/„[^“”"„\n]{1,200}?[”"]/u],
    },
    {
      id: 'de.quotes.spaced-guillemets',
      category: 'quotes',
      weight: 1,
      message: 'Guillemets mit Leerzeichen sind französisch; im Deutschen und in der Schweiz ohne Leerzeichen setzen: «…».',
      patterns: [/«[ \t  ][^»\n]{1,200}?[ \t  ]»/u],
    },
    {
      kind: 'mix',
      id: 'de.quotes.de-ch-style',
      category: 'quotes',
      weight: 2,
      message: 'Anführungszeichen gemischt: {side} hier, sonst {other}; eine Konvention pro Text, in der Schweiz «…».',
      sides: [
        { label: '„…“ oder »…«', variants: ['de-DE', 'de-AT'], patterns: [/„[^“„\n]{1,200}“/u, /»[^«»\n]{1,200}«/u] },
        { label: '«…»', variants: ['de-CH'], patterns: [/«[^«»\n]{1,200}»/u] },
      ],
    },
    {
      id: 'de.quotes.genitive-apostrophe',
      category: 'quotes',
      weight: 1,
      message: 'Englischer Genitiv-Apostroph; „Peters Café“ schreiben, den Apostroph nur nach s, ß, x oder z.',
      patterns: [new RegExp(`${B}\\p{Lu}\\p{Ll}+['’]s(?=[ \\t]+\\p{Lu})`, 'u')],
    },

    // ── variants ─────────────────────────────────────────────────────────────
    {
      id: 'de.variants.eszett-ch',
      category: 'variants',
      weight: 2,
      variants: ['de-CH'],
      message: 'In der Schweiz gibt es kein ß; durchgehend ss schreiben („Strasse“, „gross“).',
      patterns: [/ß/u],
    },
    {
      kind: 'mix',
      id: 'de.variants.januar-jaenner',
      category: 'variants',
      weight: 2,
      message: 'Monatsname gemischt: {side} hier, sonst {other}; in Österreich „Jänner“, sonst „Januar“ durchziehen.',
      sides: [
        { label: 'Jänner', variants: ['de-AT'], patterns: [words(['jänner'])] },
        { label: 'Januar', variants: ['de-DE', 'de-CH'], patterns: [words(['januar'])] },
      ],
    },
    {
      kind: 'mix',
      id: 'de.variants.at-vocabulary',
      category: 'variants',
      weight: 2,
      message: 'Wortschatz gemischt: {side} hier, sonst {other}; bei einer Variante bleiben.',
      sides: [
        {
          label: 'österreichisch',
          variants: ['de-AT'],
          patterns: [words(['paradeiser', 'erdäpfel', 'erdapfel', 'sackerl', 'schlagobers', 'obers', 'semmel', 'semmeln', 'topfen', 'marille', 'marillen', 'karfiol', 'kren', 'heuer', 'matura', 'gehsteig'])],
        },
        {
          label: 'bundesdeutsch',
          variants: ['de-DE'],
          patterns: [words(['tomate', 'tomaten', 'kartoffel', 'kartoffeln', 'tüte', 'tüten', 'sahne', 'brötchen', 'quark', 'aprikose', 'aprikosen', 'blumenkohl', 'meerrettich', 'abitur', 'bürgersteig'])],
        },
      ],
    },
    {
      kind: 'mix',
      id: 'de.variants.ch-vocabulary',
      category: 'variants',
      weight: 2,
      message: 'Wortschatz gemischt: {side} hier, sonst {other}; für die Schweiz „Velo“, „parkieren“, „grillieren“ durchziehen.',
      sides: [
        {
          label: 'schweizerisch',
          variants: ['de-CH'],
          patterns: [words(['velo', 'velos', 'velofahr*', 'parkieren', 'parkiert', 'parkierte', 'parkierten', 'grillieren', 'grilliert', 'grillierte', 'natel', 'trottoir', 'znüni', 'zvieri', 'rüebli', 'poulet', 'perron', 'billett'])],
        },
        {
          label: 'nicht schweizerisch',
          variants: ['de-DE', 'de-AT'],
          patterns: [words(['fahrrad', 'fahrräder', 'fahrrads', 'parken', 'parkt', 'parkte', 'geparkt', 'grillen', 'grillt', 'gegrillt', 'bürgersteig', 'gehsteig', 'bahnsteig', 'fahrkarte', 'hähnchen'])],
        },
      ],
    },
    {
      id: 'de.variants.ch-money',
      category: 'variants',
      weight: 2,
      variants: ['de-CH'],
      message: 'Frankenbeträge stehen in der Schweiz mit Punkt und oft Apostroph; „CHF 1’200.50“ oder „Fr. 12.50“ schreiben.',
      patterns: [/(?:CHF|Fr\.)[ \t ]?\d[\d.'’]*,\d{2}/u, /\d[\d.'’]*,\d{2}[ \t ]?(?:CHF|Fr\.|Franken)/u, /\d(?:[ \t ]?)€|€[ \t ]?\d/u],
    },
    {
      kind: 'mix',
      id: 'de.variants.perfect-sein-haben',
      category: 'variants',
      weight: 1,
      message: 'Perfekt von „sitzen“ und „stehen“ gemischt: {side} hier, sonst {other}; im Süden mit „sein“, im Norden mit „haben“.',
      sides: [
        {
          label: 'sein-Perfekt',
          variants: ['de-AT', 'de-CH'],
          patterns: [new RegExp(`${B}(?:bin|bist|ist|sind|seid|war|waren)(?:\\s+[\\p{L}\\p{N}]+){0,4}\\s+(?:gesessen|gestanden)${E}`, 'iu')],
        },
        {
          label: 'haben-Perfekt',
          variants: ['de-DE'],
          patterns: [new RegExp(`${B}(?:habe|hast|hat|haben|habt|hatte|hatten)(?:\\s+[\\p{L}\\p{N}]+){0,4}\\s+gesessen${E}`, 'iu')],
        },
      ],
    },

    // ── formatting ───────────────────────────────────────────────────────────
    {
      id: 'de.formatting.split-compounds',
      category: 'formatting',
      weight: 2,
      message: 'Zusammensetzung mit Leerzeichen nach englischem Muster; zusammen oder mit Bindestrich schreiben („Kundenservice“, „KI-gestützt“).',
      patterns: [
        new RegExp(
          `${B}(?:Kunden|Software|Marketing|Daten|Sicherheits|Team|Online|Konfigurations|Produkt|Support|Business|Content|Netzwerk|Benutzer|Unternehmens|Qualitäts|Projekt)[ \\t]+(?:Service|Entwicklung|Strategie|Schutz|Update|Meeting|Shop|Management|Manager|Verzeichnis|Datei|Plan|Analyse|Prozess|Center|Bereich|Kampagne|Konto|Lösung|Installation)${E}`,
          'u',
        ),
        new RegExp(`${B}(?:KI|IT|EU|PDF|USB)[ \\t]+(?:gestützt|basiert|gesteuert|generiert|gestützte|basierte|gesteuerte|generierte)\\p{L}*${E}`, 'u'),
        new RegExp(`${B}E[ \\t]Mail\\p{L}*${E}`, 'u'),
      ],
    },
    {
      id: 'de.formatting.summary-heading',
      category: 'formatting',
      weight: 2,
      message: 'Abschließende Zusammenfassung als eigener Block wiederholt nur; weglassen oder bei langen Berichten an den Anfang stellen.',
      patterns: [
        /^[ \t]*#{1,6}[ \t]+(?:Fazit|Zusammenfassung|Schlussfolgerung|Abschließende Gedanken|Die wichtigsten Punkte(?: auf einen Blick)?|Das Wichtigste in Kürze|Key Takeaways)[ \t]*:?[ \t]*$/imu,
        /^[ \t]*(?:Fazit|Zusammenfassung|Die wichtigsten Punkte auf einen Blick):[ \t]*$/imu,
      ],
    },
  ],
  checks: {
    rhythm: { message: '{count} Sätze hintereinander mit ähnlicher Länge ({min}–{max} Wörter); kurze und lange Sätze mischen.' },
    paragraphs: { message: '{count} Absätze hintereinander mit fast gleichem Umfang; die Länge nach dem Gewicht des Inhalts richten.' },
    openers: { message: '{count} Sätze hintereinander beginnen mit „{word}“; Zeit, Ort oder Objekt nach vorn stellen.' },
    transitions: {
      message: '{count} von {total} Sätzen beginnen hier mit einem Bindewort ({list}); nur die behalten, die die Logik braucht.',
      words: words([
        'darüber hinaus', 'des weiteren', 'zudem', 'außerdem', 'ausserdem', 'ferner', 'folglich', 'somit', 'daher', 'deshalb', 'dennoch', 'jedoch',
        'allerdings', 'gleichzeitig', 'zusätzlich', 'abschließend', 'zusammenfassend', 'nicht zuletzt', 'in diesem zusammenhang', 'insgesamt',
        'letztendlich', 'schließlich', 'erstens', 'zweitens', 'drittens',
      ]),
    },
    dashes: {
      message: '{count} Gedankenstriche auf {units} Wörter; die meisten durch Komma, Punkt oder Klammer ersetzen und keinen englischen Geviertstrich verwenden.',
      pattern: /—|(?<=\S)[ \t]?--[ \t]?(?=\S)|[ \t]–[ \t]/u,
      per100: 1.2,
    },
    exclamations: { message: '{count} Ausrufezeichen auf {units} Wörter; in Sachtexten den Punkt setzen.' },
    bold: { message: '{count}-mal Fettdruck auf {units} Wörter; nur das hervorheben, was beim Überfliegen nicht fehlen darf.' },
    boldLead: { message: '{count} Listenpunkte hintereinander beginnen mit einem fetten Etikett; schlichte Sätze lesen sich besser.' },
    emoji: { message: 'Emoji als Aufzählungszeichen oder Schmuck; Wörter oder eine schlichte Liste verwenden.' },
    titleCase: {
      message: 'Englische Großschreibung in der Überschrift; nur das erste Wort und Substantive großschreiben.',
      smallWords: [
        'der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einen', 'einem', 'einer', 'eines', 'und', 'oder', 'aber', 'für', 'mit', 'von',
        'zu', 'zum', 'zur', 'im', 'in', 'am', 'an', 'auf', 'aus', 'bei', 'nach', 'über', 'unter', 'vor', 'durch', 'gegen', 'ohne', 'um', 'bis',
        'als', 'wie', 'so', 'ist', 'sind', 'wird', 'werden', 'hat', 'haben', 'sich', 'nicht', 'auch', 'noch', 'nur', 'mehr', 'sehr', 'vom', 'beim',
        'ins', 'ans', 'aufs', 'dass', 'ob', 'wenn', 'weil', 'sollten', 'können', 'müssen', 'unsere', 'unser', 'mein', 'meine', 'dein', 'deine',
      ],
    },
  },
};

export default de;
