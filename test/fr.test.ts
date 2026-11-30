import { describe, expect, test } from 'bun:test';
import { check } from '../src/engine';
import { findings, fixture, ids, pack, testRuleCases, type RuleCase } from './helpers';

const L = 'fr';
/** No-break space (before « : » and inside « »). */
const N = ' ';
/** Narrow no-break space (before ; ! ?). */
const T = ' ';

describe('fr fixtures', () => {
  test('the AI-style fixture scores low, with tells in several categories', () => {
    const r = check(fixture(L, 'ai.md'), pack(L));
    expect(r.score).toBeLessThan(40);
    expect(Object.values(r.byCategory).filter((n) => n > 0).length).toBeGreaterThanOrEqual(5);
  });

  test('the human fixture reads human', () => {
    const r = check(fixture(L, 'human.md'), pack(L));
    expect(r.score).toBeGreaterThanOrEqual(85);
    expect(r.findings.length).toBeLessThanOrEqual(1);
  });

  test('findings point at the right lines', () => {
    const f = findings(fixture(L, 'ai.md'), L);
    const at = (rule: string) => f.filter((x) => x.rule === rule).map((x) => x.line);
    expect(at('fr.formatting.title-case')).toEqual([1]);
    expect(at('fr.phrases.epoch-opener')).toEqual([3]);
    expect(at('fr.punctuation.no-space-high')).toEqual([5]);
    expect(at('fr.structures.staged-reveal')).toEqual([9]);
    expect(at('fr.formatting.bold-lead-list')).toEqual([13]);
    expect(at('fr.punctuation.em-dash-unspaced')).toEqual([17]);
    expect(at('fr.phrases.chatbot-leftover')).toEqual([23]);
  });
});

const CASES: RuleCase[] = [
  // phrases
  { rule: 'fr.phrases.epoch-opener', hit: "À l'ère du numérique, la cybersécurité est une priorité.", miss: 'La cybersécurité est une priorité pour les PME.' },
  { rule: 'fr.phrases.epoch-opener', hit: 'Dans un monde en constante évolution, tout change.' },
  { rule: 'fr.phrases.importance-announcement', hit: "Il est important de noter que l'offre expire le 31 janvier.", miss: "L'offre expire le 31 janvier, il est important de le savoir." },
  { rule: 'fr.phrases.crucial-role', hit: 'Le thermostat joue un rôle clé dans la facture.', miss: 'Il joue le rôle du méchant dans la pièce.' },
  { rule: 'fr.phrases.crucial-role', hit: 'Les abeilles jouent un rôle essentiel.' },
  { rule: 'fr.phrases.dive-in', hit: 'Plongeons ensemble dans la fermentation.', miss: 'Le plongeur a plongé à dix mètres.' },
  { rule: 'fr.phrases.inflating-adjectives', hit: 'Un véritable atout et un outil incontournable.', miss: 'Du cuir véritable.' },
  { rule: 'fr.phrases.promise-verbs', hit: 'Boostez votre productivité.', miss: 'Accélérez vos imports de 40 %.' },
  { rule: 'fr.phrases.promise-verbs', hit: 'Libérez tout le potentiel de votre équipe.' },
  { rule: 'fr.phrases.heart-of', hit: 'Au cœur de la ville, au cœur des débats.', miss: 'Au cœur de la vieille ville.' },
  { rule: 'fr.phrases.filler-metaphors', hit: 'Niché au cœur du Vercors, ce gîte vous attend.', miss: 'Ce gîte du Vercors vous attend.' },
  { rule: 'fr.phrases.coach-calques', hit: 'Embrassez le changement dès aujourd’hui.', miss: 'Acceptez le changement dès aujourd’hui.' },
  { rule: 'fr.phrases.connectors', hit: 'De plus, il est rapide. En outre, il est léger.', miss: 'Il est rapide. Il est aussi léger.' },
  { rule: 'fr.phrases.wrap-up', hit: 'En conclusion, le plan fonctionne.', miss: 'Le plan fonctionne, sans conclusion hâtive.' },
  { rule: 'fr.phrases.wrap-up', hit: "Vous l'aurez compris, tout est prêt." },
  { rule: 'fr.phrases.call-to-action', hit: "N'hésitez pas à nous contacter.", miss: 'Pour toute question, contactez-nous.' },
  { rule: 'fr.phrases.chatbot-leftover', hit: "J'espère que cela vous aide.", miss: 'Cela aide à la troisième étape.' },
  { rule: 'fr.phrases.chatbot-leftover', hit: `Bien sûr${T}! Voici le texte.` },
  { rule: 'fr.phrases.chatbot-leftover', hit: 'Bonjour [Prénom], voici le devis.' },
  { rule: 'fr.phrases.email-calque', hit: "J'espère que ce message vous trouve bien.", miss: "J'espère que vous avez reçu le message." },
  { rule: 'fr.phrases.experience-promise', hit: 'Une expérience fluide, en toute sérénité.', miss: 'Une facture se crée en deux minutes.' },
  { rule: 'fr.phrases.post-opener', hit: "Je suis excitée de vous annoncer que je rejoins l'équipe.", miss: "Je rejoins l'équipe de Vellane." },

  // structures
  { rule: 'fr.structures.not-x-but-y', hit: "Ce n'est pas un simple outil, c'est un partenaire.", miss: "Ce n'est pas cher, et il marche." },
  { rule: 'fr.structures.not-x-but-y', hit: "Ce n'est pas qu'un programme. C'est une aventure." },
  { rule: 'fr.structures.not-x-but-y', hit: "Plus qu'un simple agenda, Rendevo vous suit." },
  { rule: 'fr.structures.not-only', hit: 'Ce vélo est non seulement léger, mais aussi robuste.', miss: 'Ce vélo est léger et robuste.' },
  { rule: 'fr.structures.whether-you-are', hit: 'Que vous soyez débutant ou confirmé, la formation vous convient.', miss: 'Que vous veniez demain me ferait plaisir.' },
  { rule: 'fr.structures.staged-reveal', hit: `Nous avons changé le parseur. Le résultat${T}? Deux fois plus rapide.`, miss: 'Nous avons changé le parseur et il va deux fois plus vite.' },
  { rule: 'fr.structures.staged-reveal', hit: `Pourquoi${T}? Parce que le prix baisse.` },
  { rule: 'fr.structures.rhetorical-opener', hit: `Vous êtes-vous déjà demandé pourquoi le pain lève${T}?`, miss: 'Le pain lève grâce à la levure.' },
  { rule: 'fr.structures.rhetorical-opener', hit: `Et si la voiture n'était plus indispensable${T}?` },
  { rule: 'fr.structures.participle-tail', hit: 'Le logiciel classe les courriels, permettant ainsi aux agents de gagner une heure.', miss: 'Le logiciel classe les courriels. Les agents gagnent une heure.' },
  { rule: 'fr.structures.nominalisation', hit: 'La mise en place de suivis et la prise en compte de la demande.', miss: 'La mise en place du suivi commence lundi.' },
  { rule: 'fr.structures.agentless-passive', hit: 'Il a été décidé de reporter. Il est recommandé de patienter.', miss: 'Il a été décidé de reporter la réunion.' },
  { rule: 'fr.structures.ainsi-que', hit: 'Les horaires ainsi que les tarifs ainsi que les accès.', miss: 'Le maire, ainsi que ses adjoints, était présent ce soir-là.' },
  { rule: 'fr.structures.ceremonial-links', hit: "C'est pourquoi nous agissons. C'est dans ce contexte que nous avançons.", miss: "C'est pourquoi nous agissons." },
  { rule: 'fr.structures.anglicisms', hit: 'Cette idée fait sens pour adresser ce problème.', miss: 'Cette idée a du sens pour régler ce problème.' },
  { rule: 'fr.structures.anglicisms', hit: 'La hausse va impacter nos marges.' },
  { rule: 'fr.structures.method-calques', hit: "Gardez à l'esprit que la mise à jour prend dix minutes.", miss: "N'oubliez pas que la mise à jour prend dix minutes." },
  { rule: 'fr.structures.method-calques', hit: "C'est là qu'intervient Rendevo." },
  {
    rule: 'fr.structures.triads',
    hit: 'Simple, rapide et efficace. Clair, net et précis. Beau, solide et durable.',
    miss: 'Simple, rapide et efficace.',
  },

  // rhythm
  { rule: 'fr.rhythm.nominal-fragments', hit: 'Pas de frais cachés. Pas d’engagement. Juste des résultats.', miss: 'Il n’y a pas de frais cachés ni d’engagement.' },
  { rule: 'fr.rhythm.moral-tail', hit: "Le quartier compte trois librairies, et c'est là toute la différence.", miss: 'Le quartier compte trois librairies.' },

  // punctuation
  { rule: 'fr.punctuation.no-space-colon', hit: 'Attention: le délai expire.', miss: `Attention${N}: le délai expire à 12:30.` },
  { rule: 'fr.punctuation.no-space-high', hit: 'Le dossier est-il complet?', miss: `Le dossier est-il complet${T}?` },
  { rule: 'fr.punctuation.ca-space-high', hit: `Le bureau ferme à 17${N}h ; la ligne reste ouverte.`, miss: `Le bureau ferme à 17${N}h; la ligne reste ouverte.`, variant: 'fr-CA' },
  { rule: 'fr.punctuation.em-dash-unspaced', hit: 'Le projet—lancé en mai—a du retard.', miss: 'Le projet, lancé en mai, a du retard.' },
  { rule: 'fr.punctuation.colon-announcement', hit: `Le constat est clair${N}: il faut agir.`, miss: 'Il faut agir avant mars.' },
  { rule: 'fr.punctuation.serial-comma', hit: 'Une pompe, deux leviers, et une rustine. Un sac, deux gourdes, et un casque.', miss: 'Une pompe, deux leviers et une rustine.' },
  { rule: 'fr.punctuation.number-format', hit: `Le chiffre atteint 3.5 millions d'euros.`, miss: `Le chiffre atteint 3,5 millions d'euros en version 2.5.` },
  { rule: 'fr.punctuation.number-format', hit: 'Rendez-vous à 2:30 PM.' },
  { rule: 'fr.punctuation.currency-position', hit: 'Le billet coûte €50.', miss: `Le billet coûte 50${N}€.` },
  { rule: 'fr.punctuation.currency-position', hit: 'Le billet coûte 25$.', variant: 'fr-CA' },
  { rule: 'fr.punctuation.etc-ellipsis', hit: 'Des vis, des clous, etc...', miss: 'Des vis, des clous, etc.' },
  { rule: 'fr.punctuation.etc-ellipsis', hit: 'Vous trouverez notamment des vis, des clous, etc.' },
  { rule: 'fr.punctuation.apostrophes', hit: "L'atelier ouvre à l’heure prévue et l'équipe aussi.", miss: "L'atelier ouvre à l'heure prévue." },

  // register
  { rule: 'fr.register.tu-vous', hit: 'Découvrez nos offres et crée ton compte. Vous pouvez aussi nous écrire.', miss: 'Crée ton compte et découvre nos offres.' },
  { rule: 'fr.register.tu-vous', hit: 'Tu es invité. Tu peux venir. Vous verrez la salle.', miss: 'Tu es invité. Tu viens avec eux. Vous deux, venez tôt.' },
  { rule: 'fr.register.corporate', hit: "Nous vous accompagnons dans une logique de création de valeur.", miss: 'Nous aidons les PME à passer au numérique.' },
  { rule: 'fr.register.servility', hit: 'Nous vous présentons nos plus sincères excuses pour la gêne occasionnée.', miss: 'Toutes nos excuses pour ce retard.' },
  { rule: 'fr.register.hedge-stack', hit: 'Ce traitement pourrait potentiellement réduire les symptômes.', miss: 'Ce traitement pourrait réduire les symptômes.' },
  { rule: 'fr.register.cheerful-bad-news', hit: `Bonne nouvelle${N}: nos tarifs augmentent de 5${N}% au 1er janvier.`, miss: `Nos tarifs augmentent de 5${N}% au 1er janvier.` },
  {
    rule: 'fr.register.mixed-closing',
    hit: 'Hello Marc, voici le planning. Veuillez agréer, Monsieur, mes salutations distinguées.',
    miss: 'Bonjour Marc, voici le planning. Veuillez agréer, Monsieur, mes salutations distinguées.',
  },
  { rule: 'fr.register.inclusive-mix', hit: 'Les participant·es et les inscrit(e)s, puis les étudiant·es.', miss: 'Les participant·es et les inscrit·es.' },

  // quotes
  { rule: 'fr.quotes.english-quotes', hit: 'Le maire parle d\'un projet "ambitieux".', miss: `Le maire parle d'un projet «${N}ambitieux${N}».` },
  { rule: 'fr.quotes.english-quotes', hit: 'Il a dit “oui”.', miss: `Il a dit${N}: «${N}Le mot “oui” suffit.${N}»` },
  { rule: 'fr.quotes.no-space-guillemets', hit: 'Il a répondu «non».', miss: `Il a répondu «${N}non${N}».` },
  { rule: 'fr.quotes.english-punctuation', hit: `«${N}Prêt,${N}» dit-il.`, miss: `«${N}Prêt${N}», dit-il.` },

  // variants
  { rule: 'fr.variants.fr-ca-vocabulary', hit: 'Écrivez-nous par courriel avant le week-end, par courriel seulement.', miss: 'Écrivez-nous par courriel avant la fin de semaine.' },
  { rule: 'fr.variants.fr-ca-vocabulary', hit: 'Envoyez-nous un mail avant le week-end.', miss: 'Envoyez-nous un courriel avant la fin de semaine.', variant: 'fr-CA' },
  { rule: 'fr.variants.numbers-70-90', hit: 'Septante participants sont venus.', miss: 'Soixante-dix participants sont venus.' },
  { rule: 'fr.variants.numbers-70-90', hit: 'Soixante-dix participants sont venus.', miss: 'Septante participants sont venus.', variant: 'fr-BE' },
  { rule: 'fr.variants.huitante-belgium', hit: 'Huitante personnes ont voté.', miss: 'Quatre-vingts personnes ont voté.', variant: 'fr-BE' },
  { rule: 'fr.variants.meals', hit: 'Le déjeuner est servi à midi.', miss: 'Le dîner est servi à midi.', variant: 'fr-CA' },
  { rule: 'fr.variants.be-ch-words', hit: 'Merci de répondre endéans les huit jours.', miss: 'Merci de répondre dans les huit jours.' },
  { rule: 'fr.variants.spelling-1990', hit: "L'évènement aura lieu dans la salle des événements, l'événement attendu.", miss: "L'événement aura lieu dans la salle des événements." },

  // formatting
  { rule: 'fr.formatting.formula-title', hit: `# Compost en appartement${N}: le guide complet`, miss: '# Faire son compost en appartement' },
  { rule: 'fr.formatting.summary-heading', hit: '## En résumé', miss: '## Résultats' },
  { rule: 'fr.formatting.english-capitals', hit: 'Réunion le 3 Février avec nos partenaires Suisses.', miss: 'Réunion le 3 février avec les Suisses.' },
  { rule: 'fr.formatting.english-capitals', hit: 'Le cours a lieu en Anglais.' },
];

describe('fr rules', () => {
  testRuleCases(L, CASES);
});

describe('fr built-in checks', () => {
  test('uniform sentence lengths', () => {
    const t = "L'outil aide les équipes à partager leurs fichiers. Il garde aussi la trace de chaque modification. Les membres peuvent commenter chaque document facilement. La plateforme se connecte à de nombreux services.";
    expect(ids(t, L)).toContain('fr.rhythm.uniform-sentences');
    expect(ids("Ça a cassé. Nous avons passé tout le mardi après-midi à découvrir qu'une option avait changé pendant la mise à jour. C'est réparé. Le correctif est dans la 2.3.1.", L)).not.toContain('fr.rhythm.uniform-sentences');
  });
  test('repeated openers', () => {
    expect(ids('Nous livrons. Nous reprenons. Nous facturons. Puis on souffle.', L)).toContain('fr.rhythm.repeated-openers');
  });
  test('connector chains', () => {
    expect(ids("Cependant, c'est lent. De plus, c'est cher. Par conséquent, nous arrêtons. C'était en mai.", L)).toContain('fr.rhythm.connector-chain');
  });
  test('dash habit', () => {
    const t = 'Ça marche – en gros. L’API – l’ancienne – est lente. Les correctifs – bientôt.';
    expect(ids(t, L)).toContain('fr.punctuation.dash-habit');
    expect(ids('Ça marche – en gros. Le reste de ce long paragraphe ne contient aucun tiret et parle longuement de tout autre chose, avec beaucoup de mots en plus.', L)).not.toContain('fr.punctuation.dash-habit');
  });
  test('exclamations', () => {
    expect(ids(`Super${T}! Génial${T}! Bravo${T}! Fini.`, L)).toContain('fr.punctuation.exclamations');
  });
  test('bold sprinkled through prose', () => {
    expect(ids('Un outil **rapide**, **léger**, **simple** et **sûr**.', L)).toContain('fr.formatting.bold-sprinkle');
  });
  test('bold labels opening every bullet', () => {
    expect(ids(`- **Coût${N}:** le loyer baisse.\n- **Accès${N}:** le tram passe.\n- **Espace${N}:** 40 m² de plus.`, L)).toContain('fr.formatting.bold-lead-list');
  });
  test('emoji bullets', () => {
    expect(ids('- 🚀 Rapide\n- ✅ Sûr', L)).toContain('fr.formatting.emoji-bullets');
    expect(ids('- Rapide\n- Sûr', L)).not.toContain('fr.formatting.emoji-bullets');
  });
  test('title case in headings', () => {
    expect(ids('# Les 5 Meilleures Astuces Pour Bien Dormir', L)).toContain('fr.formatting.title-case');
    expect(ids('# Les 5 meilleures astuces pour bien dormir à Paris', L)).not.toContain('fr.formatting.title-case');
  });
});

describe('fr variants', () => {
  test('fr-FR is the default, so the spacing rules run without --variant', () => {
    expect(check('Pourquoi?', pack(L)).variant).toBe('fr-FR');
    expect(ids('Pourquoi?', L)).toContain('fr.punctuation.no-space-high');
  });
  test('fr-CA: signs glued to the word are right, a space before them is flagged', () => {
    const glued = `Des questions? Écrivez-nous! Le bureau ouvre à 9${N}h.`;
    expect(ids(glued, L, 'fr-CA')).not.toContain('fr.punctuation.no-space-high');
    expect(ids(glued, L, 'fr-CA')).not.toContain('fr.punctuation.ca-space-high');
    expect(ids(`Des questions ? Écrivez-nous${N}!`, L, 'fr-CA')).toContain('fr.punctuation.ca-space-high');
    expect(ids('Attention: fermé.', L, 'fr-CA')).toContain('fr.punctuation.no-space-colon');
  });
  test('fr-CA flags France vocabulary even alone; fr-FR flags only a mix', () => {
    expect(ids('Bon week-end à tous.', L, 'fr-CA')).toContain('fr.variants.fr-ca-vocabulary');
    expect(ids('Bon week-end à tous.', L, 'fr-FR')).not.toContain('fr.variants.fr-ca-vocabulary');
    expect(ids('Écrivez-nous par courriel.', L, 'fr-FR')).not.toContain('fr.variants.fr-ca-vocabulary');
  });
  test('fr-CA: the noon meal is the dîner', () => {
    expect(ids('Le déjeuner est offert à partir de 12 h.', L, 'fr-CA')).toContain('fr.variants.meals');
    expect(ids('Le déjeuner est offert à partir de 12 h.', L, 'fr-FR')).not.toContain('fr.variants.meals');
  });
  test('fr-CH: guillemets and high signs may be glued', () => {
    const t = 'Le Conseil fédéral arrête: «La loi entre en vigueur.» Pourquoi? Parce que.';
    const r = ids(t, L, 'fr-CH');
    expect(r).not.toContain('fr.quotes.no-space-guillemets');
    expect(r).not.toContain('fr.punctuation.no-space-high');
    expect(r).not.toContain('fr.punctuation.no-space-colon');
  });
  test('fr-BE and fr-CH expect septante and nonante', () => {
    expect(ids('Nonante pour cent des places.', L, 'fr-BE')).not.toContain('fr.variants.numbers-70-90');
    expect(ids('Nonante pour cent des places.', L, 'fr-FR')).toContain('fr.variants.numbers-70-90');
    expect(ids('Huitante pour cent des places.', L, 'fr-CH')).not.toContain('fr.variants.huitante-belgium');
  });
});
