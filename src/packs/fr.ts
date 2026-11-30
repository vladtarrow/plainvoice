import { atStart, words } from '../text';
import type { LanguagePack } from '../types';

/**
 * French. Catalogue: skills/plainvoice-fr/tells.md.
 * Weights: 3 = near-certain machine habit, 2 = clear tell, 1 = weak alone (with minCount or per100).
 * Messages follow French typography: U+00A0 before « : » and inside « », U+202F before ; ! ?
 */
const fr: LanguagePack = {
  code: 'fr',
  name: 'Français',
  englishName: 'French',
  variants: ['fr-FR', 'fr-BE', 'fr-CH', 'fr-CA'],
  defaultVariant: 'fr-FR',
  units: 'words',
  abbreviations: [
    'm', 'mm', 'mme', 'mmes', 'mlle', 'mlles', 'dr', 'pr', 'etc', 'cf', 'env', 'ex', 'p', 'pp', 'av', 'apr', 'j.-c', 'no', 'st', 'ste', 'art', 'al',
    'chap', 'fig', 'vol', 'éd', 'coll', 'min', 'max', 'tél', 'hab', 'ht', 'ttc', 'cie', 'réf', 'ann', 'suiv',
  ],
  detect: {
    stopwords: ['le', 'la', 'les', 'des', 'du', 'et', 'est', 'que', 'qui', 'un', 'une', 'en', 'dans', 'pour', 'pas', 'ne', 'sur', 'au', 'aux', 'avec', 'ce', 'ces', 'il', 'elle', 'nous', 'vous', 'ils', 'sont', 'mais', 'ou', 'par', 'plus', 'son', 'sa', 'ses', 'leur', 'cette', 'été', 'être', 'fait', 'comme', 'tout'],
    hints: /[çœ]|(?<![\p{L}])(?:qu|l|d|j|n|c|s)['’]\p{L}|eau(?!\p{L})|eux(?!\p{L})/u,
  },
  rules: [
    // ── phrases ──────────────────────────────────────────────────────────────
    {
      id: 'fr.phrases.epoch-opener',
      category: 'phrases',
      weight: 3,
      message: 'Ouverture sur l\'époque qui ne dit rien : commencez par le fait ou la situation précise.',
      patterns: [
        words([
          "dans le monde d'aujourd'hui", 'dans le monde actuel', "à l'ère du numérique", "à l'ère du digital", "à l'heure du tout-numérique",
          "à l'heure du numérique", 'dans un monde en constante évolution', 'dans un monde en perpétuelle évolution', 'dans un monde en pleine mutation',
          'dans un monde de plus en plus', 'dans un contexte en pleine mutation', 'dans un contexte en constante évolution', 'dans un contexte marqué par',
          'dans le paysage actuel', 'dans un paysage en constante évolution', 'dans un environnement en constante évolution',
        ]),
      ],
    },
    {
      id: 'fr.phrases.importance-announcement',
      category: 'phrases',
      weight: 3,
      message: 'Formule qui annonce qu\'une chose est importante au lieu de la dire : supprimez-la et énoncez le fait.',
      patterns: [
        words([
          'il est important de noter', 'il est important de souligner', 'il est important de rappeler', 'il est important de comprendre',
          'il est essentiel de noter', 'il est essentiel de comprendre', 'il est essentiel de souligner', 'il est crucial de', 'il convient de noter',
          'il convient de souligner', 'il convient de rappeler', 'il est à noter que', 'il va sans dire', 'soulignons que', 'notons que',
        ]),
      ],
    },
    {
      id: 'fr.phrases.crucial-role',
      category: 'phrases',
      weight: 3,
      message: '« Joue un rôle crucial » et ses cousins gonflent sans informer : dites ce que la chose fait.',
      patterns: [
        /(?<![\p{L}])jou(?:e|es|ent|ait|aient|era|eront|ant|é|er)\s+un\s+rôle\s+(?:crucial|clé|clef|essentiel|central|déterminant|majeur|primordial|fondamental|capital|prépondérant|important)(?![\p{L}])/iu,
        words([
          'occupe une place centrale', 'occupent une place centrale', 'occupe une place de plus en plus centrale', 'revêt une importance capitale',
          'revêt une importance particulière', 'constitue un levier', 'constituent un levier', 'représente un enjeu majeur', 'représentent un enjeu majeur',
        ]),
      ],
    },
    {
      id: 'fr.phrases.dive-in',
      category: 'phrases',
      weight: 2,
      message: 'Annonce de plan ou invitation à « plonger » (calque de « dive into ») : entrez directement dans le sujet.',
      patterns: [
        words([
          'plongeons dans', 'plongeons au cœur', 'plongeons maintenant', 'plongeons ensemble', "plongez dans l'univers", "plonger dans l'univers",
          'se plonger dans', 'explorons ensemble', 'découvrons ensemble', 'dans cet article, nous allons', 'dans cet article, nous verrons',
          'sans plus attendre',
        ]),
      ],
    },
    {
      id: 'fr.phrases.inflating-adjectives',
      category: 'phrases',
      weight: 1,
      minCount: 2,
      message: 'Adjectif ou adverbe qui gonfle la phrase (« {match} ») : retirez-le ou donnez le détail qui justifie l\'éloge.',
      patterns: [
        words([
          'véritable', 'véritables', 'véritablement', 'incontournable', 'incontournables', 'sans précédent', 'hors du commun', 'révolutionnaire',
          'révolutionnaires', 'incroyablement', 'résolument', 'absolument', 'fascinant', 'fascinante', 'captivant', 'captivante', 'à couper le souffle',
          'époustouflant*', 'riche en enseignements', 'de précieux conseils', 'une ressource précieuse',
        ]),
      ],
    },
    {
      id: 'fr.phrases.promise-verbs',
      category: 'phrases',
      weight: 2,
      message: 'Verbe de promesse marketing (« {match} ») : dites ce qui change, de combien et pour qui.',
      patterns: [
        words([
          'révolutionnez', 'révolutionner', 'révolutionne', 'révolutionnera', 'booster', 'boostez', 'booste', 'boostent', 'boosté*',
          'libérez tout', 'libérer tout le potentiel', 'libérer le potentiel', 'libère le potentiel', 'libérez le potentiel', 'tout le potentiel de',
          'décuplez', 'décupler', 'propulsez', 'propulser votre', 'redéfinir les codes', 'redéfinit les codes', 'sublimez',
        ]),
      ],
    },
    {
      id: 'fr.phrases.heart-of',
      category: 'phrases',
      weight: 1,
      minCount: 2,
      message: '« Au cœur de » répété : nommez le lieu ou l\'acteur, ou écrivez « au centre de ».',
      patterns: [words(['au cœur de', 'au cœur du', 'au cœur des', "au cœur d'", 'au coeur de', 'au coeur du', 'au coeur des'])],
    },
    {
      id: 'fr.phrases.filler-metaphors',
      category: 'phrases',
      weight: 2,
      message: 'Métaphore de remplissage, souvent calquée de l\'anglais (« {match} ») : nommez la chose réelle.',
      patterns: [
        words([
          'niché au cœur', 'nichée au cœur', 'niché au coeur', 'nichée au coeur', 'paysage numérique', 'le paysage actuel', 'riche tapisserie',
          'tapisserie de', 'naviguer dans la complexité', 'naviguer dans les méandres', 'écrin de verdure', 'à la croisée des chemins',
          "l'écosystème des", 'un écosystème de',
        ]),
      ],
    },
    {
      id: 'fr.phrases.coach-calques',
      category: 'phrases',
      weight: 2,
      message: 'Vocabulaire de coach traduit de l\'anglais (« {match} ») : écrivez « accepter », « améliorer », « parcours », ou dites ce qui change.',
      patterns: [
        words([
          'embrasser le changement', 'embrassez le changement', 'embrasse le changement', 'déverrouillez', 'déverrouiller votre', 'déverrouiller le',
          'élevez votre', 'élever votre expérience', 'élevez l\'expérience', 'la meilleure version de vous-même', 'la meilleure version de soi-même',
          'faire une différence', 'fait une différence', "état d'esprit de croissance", 'sortez de votre zone de confort',
        ]),
      ],
    },
    {
      id: 'fr.phrases.connectors',
      category: 'phrases',
      weight: 1,
      minCount: 2,
      message: 'Connecteur de dissertation en tête de phrase (« {match} ») : la plupart des phrases n\'en ont pas besoin.',
      patterns: [
        words(['de plus', 'en outre', 'par ailleurs', 'qui plus est', 'de surcroît', 'au-delà de cet aspect', 'en effet', 'concrètement', 'dès lors', 'dans cette optique', 'dans ce contexte'], { start: true }),
        words(["mais ce n'est pas tout", "et ce n'est pas tout"]),
      ],
    },
    {
      id: 'fr.phrases.wrap-up',
      category: 'phrases',
      weight: 2,
      message: 'Formule de conclusion qui annonce un résumé : finissez sur la dernière information utile.',
      patterns: [
        words(['en conclusion', 'pour conclure', 'en somme', 'en définitive', 'en résumé', 'pour résumer', 'au final', 'somme toute'], { start: true }),
        words(["vous l'aurez compris", "vous l'avez compris", "tu l'auras compris"]),
      ],
    },
    {
      id: 'fr.phrases.call-to-action',
      category: 'phrases',
      weight: 2,
      message: 'Chute ou appel à l\'action passe-partout (« {match} ») : donnez l\'action précise, ou arrêtez-vous.',
      patterns: [
        words([
          "n'hésitez pas à", "n'hésitez pas", "n'hésite pas à", "n'hésitez surtout pas", "qu'attendez-vous", "il ne vous reste plus qu'à",
          'lancez-vous', 'à vous de jouer', "l'avenir s'annonce prometteur", "seul l'avenir nous le dira",
        ]),
      ],
    },
    {
      id: 'fr.phrases.chatbot-leftover',
      category: 'phrases',
      weight: 3,
      message: 'Reste de conversation avec un assistant : supprimez-le.',
      patterns: [
        words([
          "j'espère que cela vous aide", "j'espère que cela vous sera utile", "j'espère que ces informations vous seront utiles", "j'espère que ça t'aide",
          "j'espère que cela t'aide", 'excellente question', 'très bonne question', 'voici une version révisée', 'voici une version améliorée',
          'voici le texte réécrit', 'voici votre texte', "en tant qu'ia", 'en tant que modèle de langage', 'souhaitez-vous que je', 'voulez-vous que je',
          '[votre nom]', '[nom de l\'entreprise]', '[prénom]',
        ]),
        atStart(`(?:Bien\\s+sûr|Absolument|Certainement|Avec\\s+plaisir)\\s*!\\s+Voici`, 'iu'),
      ],
    },
    {
      id: 'fr.phrases.email-calque',
      category: 'phrases',
      weight: 3,
      message: '« Ce message vous trouve bien » calque « this email finds you well » : entrez dans le sujet dès la première ligne.',
      patterns: [words(["j'espère que ce message vous trouve", "j'espère que ce mail vous trouve", "j'espère que ce courriel vous trouve", "j'espère que ce message te trouve"])],
    },
    {
      id: 'fr.phrases.experience-promise',
      category: 'phrases',
      weight: 1,
      minCount: 2,
      message: 'Promesse d\'expérience sans fonction (« {match} ») : dites ce que fait le produit.',
      patterns: [
        words([
          'expérience fluide', 'une expérience unique', 'en toute sérénité', 'en toute simplicité', "en un clin d'œil", "un jeu d'enfant", 'clé en main',
          'alliant performance et', 'le meilleur des deux mondes', "tranquillité d'esprit", 'synchronisation fluide',
        ]),
      ],
    },
    {
      id: 'fr.phrases.post-opener',
      category: 'phrases',
      weight: 2,
      message: 'Ouverture de publication de réseau social (« {match} ») : commencez par la nouvelle elle-même.',
      patterns: [
        words([
          'je suis ravi de vous annoncer', 'je suis ravie de vous annoncer', 'je suis fier de partager', 'je suis fière de partager',
          'je suis fier de vous annoncer', 'je suis fière de vous annoncer', 'je suis excité de', 'je suis excitée de', 'nous sommes ravis de vous annoncer',
          'nous sommes fiers de vous annoncer', 'nous sommes excités de', 'grande nouvelle', 'petite réflexion du jour',
        ]),
      ],
    },

    // ── structures ───────────────────────────────────────────────────────────
    {
      id: 'fr.structures.not-x-but-y',
      category: 'structures',
      weight: 3,
      message: 'Contraste mis en scène (« ce n\'est pas X, c\'est Y ») : affirmez Y directement.',
      patterns: [
        /(?<![\p{L}])(?:ce|cela|ça)\s+n['’](?:est|était)\s+pas\s+(?:qu['’]une?|un|une|seulement|simplement|juste|uniquement)\s[^.!?\n]{1,80}?[,;:—–]\s*(?:c['’]est|il\s+s['’]agit)(?![\p{L}])/iu,
        /(?<![\p{L}])n['’](?:est|était)\s+pas\s+(?:qu['’]une?|un\s+simple|une\s+simple|seulement|juste)\s[^.!?\n]{1,60}?[.!]\s+C['’]est(?![\p{L}])/u,
        words(["plus qu'un simple", "plus qu'une simple", "il ne s'agit pas seulement de", "il ne s'agit pas simplement de", "loin d'être un simple", "n'est pas une option, c'est"]),
      ],
    },
    {
      id: 'fr.structures.not-only',
      category: 'structures',
      weight: 2,
      message: '« Non seulement… mais aussi » pour deux éléments ordinaires : reliez-les par « et ».',
      patterns: [words(['non seulement … mais aussi', 'non seulement … mais également', 'non seulement … mais encore'])],
    },
    {
      id: 'fr.structures.whether-you-are',
      category: 'structures',
      weight: 2,
      message: '« Que vous soyez X ou Y » s\'adresse à tout le monde : nommez le public réel ou supprimez.',
      patterns: [
        /(?<![\p{L}])que\s+(?:vous\s+soyez|tu\s+sois)\s[^.!?\n]{1,60}?\sou\s/iu,
        words(["qu'il s'agisse de … ou de", "qu'il s'agisse de … ou d'", 'que ce soit pour … ou pour']),
      ],
    },
    {
      id: 'fr.structures.staged-reveal',
      category: 'structures',
      weight: 3,
      message: 'Révélation mise en scène (« Le résultat ? ») : écrivez directement la phrase qui donne l\'information.',
      patterns: [
        atStart(`(?:Et\\s+)?(?:le|la)\\s+(?:résultat|raison|secret|clé|solution|réponse|problème|bonne\\s+nouvelle|vraie\\s+question|preuve|verdict|conséquence)\\s*\\?`, 'iu'),
        atStart(`Pourquoi\\s*\\?\\s+Parce\\s+que`, 'iu'),
        atStart(`Et\\s+le\\s+meilleur\\s+dans\\s+tout\\s+ça\\s*\\?`, 'iu'),
      ],
    },
    {
      id: 'fr.structures.rhetorical-opener',
      category: 'structures',
      weight: 2,
      message: 'Question rhétorique d\'accroche (« {match} ») : posez la situation ou répondez directement.',
      patterns: [
        words(['vous êtes-vous déjà demandé', 'vous êtes vous déjà demandé', 'vous vous êtes déjà demandé', 'imaginez un monde', 'imaginez un instant', 'et si je vous disais'], { start: true }),
        atStart(`Et\\s+si\\s+[^.!?\\n]{2,80}?\\s*\\?`, 'iu'),
      ],
    },
    {
      id: 'fr.structures.participle-tail',
      category: 'structures',
      weight: 2,
      message: 'Queue de phrase qui commente (« {match} ») : coupez-la ou faites-en une phrase avec un vrai sujet.',
      patterns: [
        /,\s+(?:permettant\s+ainsi|offrant\s+ainsi|contribuant\s+ainsi|renforçant\s+ainsi|garantissant\s+ainsi|favorisant\s+ainsi|soulignant\s+ainsi|réduisant\s+ainsi|témoignant\s+(?:ainsi\s+)?d|ce\s+qui\s+permet(?:tra)?\s+(?:ainsi\s+)?d|ce\s+qui\s+en\s+fait\s+une?)/iu,
      ],
    },
    {
      id: 'fr.structures.nominalisation',
      category: 'structures',
      weight: 1,
      minCount: 2,
      message: 'Nominalisation qui cache l\'action (« {match} ») : revenez au verbe et à un sujet.',
      patterns: [words(['la mise en place de', "la mise en place d'", 'la mise en œuvre de', 'la prise en compte de', 'procéder à la', 'procéder au', 'effectuer une analyse', 'réaliser une analyse', "l'amélioration de la qualité"])],
    },
    {
      id: 'fr.structures.agentless-passive',
      category: 'structures',
      weight: 1,
      minCount: 2,
      message: 'Passif ou impersonnel sans agent (« {match} ») : dites qui agit, ou passez à l\'actif.',
      patterns: [
        words([
          'il a été décidé', 'il a été convenu', 'une attention particulière a été portée', 'des mesures ont été mises en place', 'il est demandé aux',
          'il est recommandé de', 'il est conseillé de', 'il a été constaté',
        ]),
      ],
    },
    {
      id: 'fr.structures.ainsi-que',
      category: 'structures',
      weight: 1,
      minCount: 2,
      per100: 0.8,
      message: '« Ainsi que » à la place de « et », encore et encore : écrivez « et ».',
      patterns: [words(['ainsi que'])],
    },
    {
      id: 'fr.structures.ceremonial-links',
      category: 'structures',
      weight: 1,
      minCount: 2,
      message: 'Liaison de cérémonie (« {match} ») : dites la conséquence une fois, ou laissez l\'ordre des phrases parler.',
      patterns: [
        words([
          "c'est pourquoi", "c'est la raison pour laquelle", "c'est dans cette optique que", "c'est dans ce contexte que", "c'est dans cet esprit que",
          "ce qui fait la différence, c'est", "tout l'enjeu est là",
        ]),
      ],
    },
    {
      id: 'fr.structures.anglicisms',
      category: 'structures',
      weight: 2,
      message: 'Calque de l\'anglais (« {match} ») : préférez « avoir du sens », « traiter », « toucher », « lancer », « chargé de » ou « chaque jour ».',
      patterns: [
        words([
          'faire sens', 'fait sens', 'font sens', 'faisait sens', 'adresser un problème', 'adresser le problème', 'adresser ce problème', 'adresser les enjeux',
          'adresser cette question', 'impacter', 'impacte', 'impactent', 'impacté', 'impactée', 'impactés', 'impactées', 'initier un projet',
          'initier le projet', 'initier une démarche', 'initié un groupe', 'être en charge de', 'est en charge de', 'sont en charge de', 'en charge du dossier',
          'appliquer pour un poste', "mettre l'emphase", "met l'emphase", 'sur une base quotidienne', 'sur une base régulière', 'sur une base hebdomadaire',
          'délivrer de la valeur',
        ]),
      ],
    },
    {
      id: 'fr.structures.method-calques',
      category: 'structures',
      weight: 2,
      message: 'Consigne ou liaison calquée de l\'anglais (« {match} ») : écrivez la consigne simplement (« Vérifiez que… », « N\'oubliez pas que… »).',
      patterns: [
        words([
          "gardez à l'esprit", "garde à l'esprit", "gardez en tête que", 'assurez-vous de', "assurez-vous d'", 'assure-toi de', 'à la fin de la journée',
          "c'est là qu'intervient", "c'est là qu'interviennent", "c'est là qu'entre en jeu", "c'est là que … entre en jeu",
        ]),
      ],
    },
    {
      id: 'fr.structures.triads',
      category: 'structures',
      weight: 1,
      minCount: 3,
      per100: 0.6,
      message: 'Énumérations de trois, encore et encore : gardez les éléments qui informent, deux ou quatre conviennent aussi.',
      patterns: [/(?<![\p{L}\p{N}-])\p{L}[\p{Ll}'’-]{2,},\s+\p{Ll}[\p{Ll}'’-]{2,},?\s+(?:et|ou)\s+\p{Ll}[\p{Ll}'’-]{2,}(?![\p{L}\p{N}])/u],
    },

    // ── rhythm ───────────────────────────────────────────────────────────────
    {
      id: 'fr.rhythm.nominal-fragments',
      category: 'rhythm',
      weight: 2,
      message: 'Phrases sans verbe en rafale (« Pas de X. Pas de Y. ») : écrivez une phrase qui relie les éléments.',
      patterns: [
        atStart(`(?:Pas|Plus|Moins|Zéro)\\s+de\\s+[^.!?\\n]{1,30}\\.\\s+(?:Pas|Plus|Moins|Zéro)\\s+d`, 'iu'),
        atStart(`Juste\\s+[^.!?\\n]{1,30}\\.\\s+Juste\\s`, 'iu'),
      ],
    },
    {
      id: 'fr.rhythm.moral-tail',
      category: 'rhythm',
      weight: 2,
      message: 'Morale de fin de paragraphe (« {match} ») : arrêtez-vous sur la dernière information.',
      patterns: [
        words([
          "et c'est là toute la différence", "c'est là toute la différence", 'et ça change tout', 'et cela change tout', 'rien que ça',
          'une évolution qui ne fait que commencer', 'une belle façon de', 'affaire à suivre', 'un atout précieux pour l\'avenir',
        ]),
      ],
    },

    // ── punctuation ──────────────────────────────────────────────────────────
    {
      id: 'fr.punctuation.no-space-colon',
      category: 'punctuation',
      weight: 2,
      exceptVariants: ['fr-CH'],
      message: 'Deux-points collé au mot, à l\'anglaise (« {match} ») : mettez une espace insécable avant.',
      patterns: [/(?<=[\p{L}\p{N}»)\]]):(?=\s|$)/u],
    },
    {
      id: 'fr.punctuation.no-space-high',
      category: 'punctuation',
      weight: 2,
      variants: ['fr-FR', 'fr-BE'],
      message: 'Point-virgule, point d\'exclamation ou d\'interrogation collé au mot : mettez une espace fine insécable avant.',
      patterns: [/(?<=[\p{L}\p{N}»)\]])[;!?](?=[\s»)\]"”!?]|$)/u],
    },
    {
      id: 'fr.punctuation.ca-space-high',
      category: 'punctuation',
      weight: 1,
      variants: ['fr-CA'],
      message: 'Espace avant le point-virgule, le point d\'exclamation ou d\'interrogation, à la française : au Québec, on colle ces signes au mot (ou on met une espace fine).',
      patterns: [/(?<=[\p{L}\p{N}»)])[  ][;!?]/u],
    },
    {
      id: 'fr.punctuation.em-dash-unspaced',
      category: 'punctuation',
      weight: 2,
      message: 'Tiret cadratin collé, à l\'anglaise (« {match} ») : utilisez des virgules, des parenthèses ou un tiret espacé.',
      patterns: [/(?<=[\p{L}\p{N}])—(?=[\p{L}\p{N}])/u],
    },
    {
      id: 'fr.punctuation.colon-announcement',
      category: 'punctuation',
      weight: 2,
      message: 'Deux-points d\'annonce en roulement de tambour (« {match} ») : écrivez la phrase entière.',
      patterns: [
        new RegExp(
          `${words([
            'le constat est clair', 'le constat est sans appel', 'le bilan est sans appel', 'une chose est sûre', 'la réponse est simple', 'la raison est simple',
            'le principe est simple', "c'est simple", 'le verdict', 'notre promesse', 'spoiler',
          ]).source}\\s*:`,
          'iu',
        ),
      ],
    },
    {
      id: 'fr.punctuation.serial-comma',
      category: 'punctuation',
      weight: 1,
      minCount: 2,
      message: 'Virgule avant le « et » final d\'une énumération, à l\'anglaise : supprimez-la.',
      patterns: [/(?<=\p{L}),[ \t ]+[^,.;:!?\n]{1,40},[ \t]+et[ \t]+/u],
    },
    {
      id: 'fr.punctuation.number-format',
      category: 'punctuation',
      weight: 2,
      message: 'Format de nombre à l\'anglaise (« {match} ») : virgule décimale, heures en « h », abréviations françaises (M., Mme).',
      patterns: [
        /(?<![\p{N}.,])\p{N}{1,3}\.\p{N}{1,2}(?=\s*(?:millions?|milliards?|%|€|euros?|km|kg|heures?|ans)(?![\p{L}]))/u,
        /(?<![\p{N}])\p{N}{1,2}:\p{N}{2}\s?(?:AM|PM|am|pm)(?![\p{L}])/u,
        /(?<![\p{L}\p{N}])\p{N}+(?:st|nd|rd|th)(?![\p{L}])/u,
        /(?<![\p{L}])(?:Mr|Mrs|Mme)\.(?=\s+\p{Lu})/u,
      ],
    },
    {
      id: 'fr.punctuation.currency-position',
      category: 'punctuation',
      weight: 2,
      message: 'Symbole monétaire placé à l\'anglaise ou collé (« {match} ») : écrivez « 15 € », « 25 $ ».',
      patterns: [/[€$]\s?\p{N}/u, /(?<=\p{N})[€$]/u],
    },
    {
      id: 'fr.punctuation.etc-ellipsis',
      category: 'punctuation',
      weight: 2,
      message: '« etc. » redoublé (« etc... », ou après « notamment ») : « etc. » seul suffit, et jamais après « notamment ».',
      patterns: [/(?<![\p{L}])etc(?:\.{2,}|…)/iu, /(?<![\p{L}])notamment[^.!?\n]{1,120}?etc\./iu],
    },
    {
      kind: 'mix',
      id: 'fr.punctuation.apostrophes',
      category: 'punctuation',
      weight: 1,
      message: 'Apostrophes droites et courbes mélangées ; ce texte utilise surtout {other} : gardez-en une seule.',
      sides: [
        { label: 'l\'apostrophe courbe ’', patterns: [/(?<=\p{L})’(?=\p{L})/u] },
        { label: 'l\'apostrophe droite \'', patterns: [/(?<=\p{L})'(?=\p{L})/u] },
      ],
    },

    // ── register ─────────────────────────────────────────────────────────────
    {
      kind: 'mix',
      id: 'fr.register.tu-vous',
      category: 'register',
      weight: 2,
      message: 'Tutoiement et vouvoiement mélangés ({side} ici, {other} ailleurs) : gardez une seule forme d\'adresse.',
      sides: [
        {
          label: 'tu',
          patterns: [words(['tu', 'toi', 'ta', 'tes', 'te', 'ton compte', 'ton mot de passe', 'ton profil', 'ton avis']), /(?<![\p{L}])t['’](?=\p{L})/iu],
        },
        {
          label: 'vous',
          patterns: [/(?<![\p{L}])vous(?!\s+(?:tous|toutes|deux|trois|autres)(?![\p{L}]))(?![\p{L}])/iu, words(['votre', 'vos'])],
        },
      ],
    },
    {
      id: 'fr.register.corporate',
      category: 'register',
      weight: 1,
      minCount: 2,
      message: 'Jargon d\'entreprise (« {match} ») : dites qui fait quoi, et pour qui.',
      patterns: [
        words([
          "s'inscrit dans une démarche", "s'inscrire dans une démarche", 'dans une logique de', 'monter en compétences', 'montée en compétences',
          'création de valeur', 'force de proposition', 'solutions sur mesure', 'accompagner nos clients', 'accompagnons nos clients', 'nous vous accompagnons',
          'vous accompagne dans', 'répondre à vos besoins', "s'adapte à vos besoins",
        ]),
      ],
    },
    {
      id: 'fr.register.servility',
      category: 'register',
      weight: 2,
      message: 'Formule de contrition ou de servilité (« {match} ») : un merci ou une excuse suffit, puis les faits.',
      patterns: [
        words([
          'nous vous remercions infiniment', 'remercier chaleureusement', 'nous comprenons parfaitement votre frustration', 'je comprends parfaitement votre frustration',
          'nos plus sincères excuses', 'la gêne occasionnée', 'votre satisfaction est notre priorité', 'notre priorité absolue',
        ]),
      ],
    },
    {
      id: 'fr.register.hedge-stack',
      category: 'register',
      weight: 2,
      message: 'Précautions empilées (« {match} ») : gardez-en une, au niveau de certitude réel.',
      patterns: [words(['pourrait potentiellement', 'pourraient potentiellement', 'peut potentiellement', 'pourrait éventuellement', 'pourrait peut-être', 'il se pourrait que … peut-être', 'semblerait potentiellement'])],
    },
    {
      id: 'fr.register.cheerful-bad-news',
      category: 'register',
      weight: 2,
      message: 'Ton joyeux pour une mauvaise nouvelle (« {match} ») : annoncez-la de façon neutre et directe.',
      patterns: [/(?<![\p{L}])(?:le\s+plaisir\s+de\s+vous\s+(?:informer|annoncer)|bonne\s+nouvelle)[^.!?\n]{0,80}?(?:retard|retardée?s?|refusée?s?|annulée?s?|augment|hausse|suppression|fermeture)/iu],
    },
    {
      id: 'fr.register.mixed-closing',
      category: 'register',
      weight: 2,
      message: 'Ouverture familière et clôture de lettre officielle dans le même message : accordez les deux à la relation.',
      patterns: [/(?<![\p{L}])(?:Hello|Coucou|Salut)(?![\p{L}])[\s\S]{0,600}?(?:veuillez\s+agréer|je\s+vous\s+prie\s+d['’]agréer|salutations\s+distinguées)/iu],
    },
    {
      kind: 'mix',
      id: 'fr.register.inclusive-mix',
      category: 'register',
      weight: 1,
      message: 'Écriture inclusive incohérente ({side} ici, {other} ailleurs) : appliquez un seul système dans tout le texte.',
      sides: [
        { label: 'le point médian', patterns: [/(?<=\p{Ll})·(?=\p{Ll})/u] },
        { label: 'les parenthèses', patterns: [/(?<=\p{Ll})\((?:e|es|ne|nes|le|les|rice|rices|euse|euses|ère|ères)\)/u] },
        { label: 'la barre oblique', patterns: [/(?<=\p{Ll})\/(?:e|es|ne|nes)(?![\p{L}])/u] },
      ],
    },

    // ── quotes ───────────────────────────────────────────────────────────────
    {
      id: 'fr.quotes.english-quotes',
      category: 'quotes',
      weight: 2,
      message: 'Guillemets anglais dans un texte français (« {match} ») : utilisez « … », et “…” seulement à l\'intérieur.',
      patterns: [/(?<![\p{L}\p{N}])"[^"\n]{1,200}"(?![\p{L}\p{N}])/u, /(?<!«[^»\n]{0,300})“[^”\n]{1,200}”/u],
    },
    {
      id: 'fr.quotes.no-space-guillemets',
      category: 'quotes',
      weight: 2,
      exceptVariants: ['fr-CH'],
      message: 'Chevrons collés au texte : mettez une espace insécable à l\'intérieur, « comme ceci ».',
      patterns: [/«(?!\s)|(?<!\s)»/u],
    },
    {
      id: 'fr.quotes.english-punctuation',
      category: 'quotes',
      weight: 2,
      message: 'Ponctuation placée à l\'anglaise autour des guillemets (« {match} ») : la virgule va dehors, et jamais deux points finaux.',
      patterns: [/,\s*»/u, /\.\s*»\s*\./u],
    },

    // ── variants ─────────────────────────────────────────────────────────────
    {
      kind: 'mix',
      id: 'fr.variants.fr-ca-vocabulary',
      category: 'variants',
      weight: 2,
      message: 'Vocabulaire de deux variantes ({side} ici, {other} ailleurs) : tenez le lexique d\'une seule variante.',
      sides: [
        {
          label: 'fr-FR',
          patterns: [words(['week-end', 'week-ends', 'weekend', 'weekends', 'mail', 'mails', 'e-mail', 'e-mails', 'parking', 'newsletter', 'newsletters', 'faire du shopping', 'faire les magasins', 'podcast', 'podcasts', 'smartphone'])],
        },
        {
          label: 'fr-CA',
          variants: ['fr-CA'],
          patterns: [words(['fin de semaine', 'fins de semaine', 'courriel', 'courriels', 'magasiner', 'magasinage', 'cellulaire', 'infolettre', 'infolettres', 'balado', 'balados', 'clavardage', 'clavarder', 'pourriel', 'pourriels'])],
        },
      ],
    },
    {
      kind: 'mix',
      id: 'fr.variants.numbers-70-90',
      category: 'variants',
      weight: 2,
      message: 'Nombres d\'une autre variante (« {match} », {side}) : écrivez les chiffres ou la forme de {other}.',
      sides: [
        { label: 'septante et nonante', variants: ['fr-BE', 'fr-CH'], patterns: [words(['septante', 'septante-*', 'nonante', 'nonante-*', 'huitante', 'octante'])] },
        { label: 'soixante-dix et quatre-vingt-dix', variants: ['fr-FR', 'fr-CA'], patterns: [words(['soixante-dix', 'soixante-onze', 'soixante-douze', 'quatre-vingt-dix', 'quatre-vingt-onze', 'quatre-vingt-douze'])] },
      ],
    },
    {
      id: 'fr.variants.huitante-belgium',
      category: 'variants',
      weight: 2,
      variants: ['fr-BE'],
      message: '« Huitante » est suisse : en Belgique, on dit « quatre-vingts ».',
      patterns: [words(['huitante', 'octante'])],
    },
    {
      id: 'fr.variants.meals',
      category: 'variants',
      weight: 2,
      variants: ['fr-BE', 'fr-CH', 'fr-CA'],
      message: 'Repas nommé à la française (« {match} ») : en Belgique, en Suisse et au Québec, le repas de midi est le dîner.',
      patterns: [/(?<![\p{L}])déjeuner[^.!?\n]{0,40}?(?:midi|12\s?h)/iu],
    },
    {
      id: 'fr.variants.be-ch-words',
      category: 'variants',
      weight: 1,
      variants: ['fr-FR', 'fr-CA'],
      message: 'Belgicisme ou helvétisme dans un texte de France ou du Québec (« {match} ») : prenez le terme de la variante visée.',
      patterns: [words(['endéans', 'postposer', 'postposé', 'postposée', 'postposés', 'natel', 'natels', 'agender', 'agendé', 'agendée', 'place de travail', 'places de travail'])],
    },
    {
      kind: 'mix',
      id: 'fr.variants.spelling-1990',
      category: 'variants',
      weight: 1,
      message: 'Orthographe traditionnelle et rectifiée mélangées ({side} ici, {other} ailleurs) : une seule graphie par texte.',
      sides: [
        {
          label: 'l\'orthographe traditionnelle',
          patterns: [words(['événement', 'événements', 'connaître', 'reconnaître', 'paraître', 'apparaître', 'oignon', 'oignons', 'maîtrise', 'maîtriser', 'coût', 'coûts', 'coûte', 'goût', 'août', 'boîte', 'boîtes', 'chaîne', 'chaînes'])],
        },
        {
          label: 'l\'orthographe rectifiée',
          patterns: [words(['évènement', 'évènements', 'connaitre', 'reconnaitre', 'paraitre', 'apparaitre', 'ognon', 'ognons', 'maitrise', 'maitriser', 'cout', 'couts', 'coute', 'gout', 'aout', 'boite', 'boites', 'chaine', 'chaines'])],
        },
      ],
    },

    // ── formatting ───────────────────────────────────────────────────────────
    {
      id: 'fr.formatting.formula-title',
      category: 'formatting',
      weight: 2,
      message: 'Titre-formule (« le guide complet », « tout ce qu\'il faut savoir ») : un titre qui dit ce que le texte apprend suffit.',
      patterns: [/(?<=^[ \t]{0,3}#{1,6}[ \t]+)[^:\n]{2,60}:[ \t ]*(?:le\s+guide\s+(?:complet|ultime|définitif|pratique)|tout\s+ce\s+qu['’]il\s+faut\s+savoir|tout\s+ce\s+que\s+vous\s+devez\s+savoir|enjeux,\s+défis|les\s+clés\s+pour)/imu],
    },
    {
      id: 'fr.formatting.summary-heading',
      category: 'formatting',
      weight: 2,
      message: 'Section finale de récapitulatif : si le texte a déjà tout dit, supprimez-la.',
      patterns: [/(?<=^[ \t]{0,3}#{1,6}[ \t]+)(?:En\s+résumé|Ce\s+qu['’]il\s+faut\s+retenir|Pour\s+conclure|Le\s+mot\s+de\s+la\s+fin|En\s+bref|TL;?DR|Points\s+clés\s+à\s+retenir)[ \t]*:?[ \t]*$/imu],
    },
    {
      id: 'fr.formatting.english-capitals',
      category: 'formatting',
      weight: 2,
      message: 'Majuscule à l\'anglaise (« {match} ») : en français, mois, jours, langues et adjectifs de nationalité prennent une minuscule.',
      patterns: [
        /(?<=\p{N}(?:er)?[  ]+)(?:Janvier|Février|Mars|Avril|Mai|Juin|Juillet|Août|Septembre|Octobre|Novembre|Décembre)(?![\p{L}])/u,
        /(?<=(?:le|ce|du|au|prochain|dernier)[  ]+)(?:Lundi|Mardi|Mercredi|Jeudi|Vendredi|Samedi|Dimanche)(?![\p{L}])/u,
        /(?<=(?:^|[  ])en[  ]+)(?:Anglais|Français|Allemand|Espagnol|Italien|Portugais|Chinois|Néerlandais)(?![\p{L}])/u,
        /(?<=\p{Ll}{4}[  ]+)(?:Français|Française|Françaises|Suisses?|Belges?|Québécois|Québécoises?|Italiens?|Italiennes?|Allemands?|Allemandes?|Espagnols?|Espagnoles?|Européens?|Européennes?|Américains?|Américaines?)(?![\p{L}])/u,
      ],
    },
  ],
  checks: {
    rhythm: { message: '{count} phrases d\'affilée de longueur voisine ({min} à {max} mots) : alternez phrases courtes et longues.' },
    paragraphs: { message: '{count} paragraphes d\'affilée presque de même taille : laissez la longueur suivre le contenu.' },
    openers: { message: '{count} phrases d\'affilée commencent par « {word} » : variez les attaques.' },
    transitions: {
      message: '{count} phrases sur {total} ouvrent ici par un connecteur ({list}) : gardez seulement ceux que la logique demande.',
      words: words([
        'de plus', 'en outre', 'par ailleurs', 'qui plus est', 'de surcroît', 'ainsi', 'en effet', 'cependant', 'toutefois', 'néanmoins', 'par conséquent',
        'dès lors', 'enfin', "tout d'abord", 'ensuite', 'concrètement', 'en conclusion', 'en somme', 'finalement', "d'une part", "d'autre part",
        'dans ce contexte', 'dans cette optique', 'en définitive', 'pour conclure',
      ]),
    },
    dashes: {
      message: '{count} tirets d\'incise en {units} mots : des virgules ou des parenthèses suffisent le plus souvent.',
      pattern: /(?<=[\p{L}\p{N}])—(?=[\p{L}\p{N}])|(?<=\S)[ \t ][—–][ \t ](?=\S)/u,
      minCount: 3,
      per100: 0.8,
    },
    exclamations: { message: '{count} points d\'exclamation en {units} mots : gardez-en un au plus.' },
    bold: { message: 'Gras employé {count} fois en {units} mots : réservez-le à la seule chose que le lecteur ne doit pas manquer.' },
    boldLead: { message: '{count} puces d\'affilée commencent par un label en gras : des phrases simples se lisent souvent mieux.' },
    emoji: { message: 'Émojis en guise de puces ou de décor : employez des mots, ou une liste simple.' },
    titleCase: {
      message: 'Majuscules de titre à l\'anglaise : en français, seuls le premier mot et les noms propres prennent la majuscule.',
      smallWords: [
        'le', 'la', 'les', 'l', 'un', 'une', 'des', 'du', 'de', 'd', 'et', 'ou', 'à', 'au', 'aux', 'en', 'dans', 'par', 'pour', 'sur', 'sous', 'avec', 'sans',
        'vers', 'chez', 'entre', 'que', 'qui', 'ne', 'pas', 'son', 'sa', 'ses', 'votre', 'vos', 'notre', 'nos', 'mon', 'ma', 'mes', 'ce', 'cette', 'ces',
        'se', 'est', 'sont', 'comme', 'plus',
      ],
      contentRatio: 0.75,
    },
  },
};

export default fr;
