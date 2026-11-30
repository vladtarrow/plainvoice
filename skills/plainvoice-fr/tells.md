# Catalogue des tics d'écriture IA en français

Ce catalogue décrit, en huit familles, les tics qui font reconnaître un texte français écrit par une machine. Un tic isolé ne prouve rien : on cherche les grappes, et chaque fiche dit quand la tournure reste normale. Les motifs entre « » se lisent tels quels (apostrophe droite ou courbe, « … » pour une suite variable) ; les différences entre fr-FR, fr-BE, fr-CH et fr-CA sont signalées quand la règle change.

<a id="phrases"></a>
## Formules toutes faites

### Ouverture sur l'époque
- **Motif :** « Dans le monde d'aujourd'hui », « Dans le monde actuel », « De nos jours », « À l'ère du numérique », « À l'heure du tout-numérique », « Dans un monde en constante évolution », « Dans un monde de plus en plus connecté », « Dans un contexte en pleine mutation »
- **Pourquoi ça se voit :** La première phrase situe le sujet dans une époque floue au lieu de dire quelque chose. C'est l'attaque par défaut des modèles, quel que soit le thème.
- **À la place :** Ouvrir sur le fait, la situation ou la question précise du texte.
- **Exemple :** ✗ « À l'ère du numérique, la cybersécurité est devenue une priorité pour les PME. » → ✓ « La cybersécurité est devenue une priorité pour les PME. »
- **Acceptable quand :** le texte compare vraiment deux époques (« De nos jours, le trajet prend deux heures ; en 1950, il en fallait six. »).
- **Règle du vérificateur :** `fr.phrases.epoch-opener`

### Annonce de plan et invitation à « plonger »
- **Motif :** « Dans cet article, nous allons explorer… », « Dans cet article, nous verrons… », « Plongeons dans… », « Plongeons au cœur de… », « Se plonger dans… », « Explorons ensemble… », « Découvrons ensemble… », « Sans plus attendre, … »
- **Pourquoi ça se voit :** Le texte décrit ce qu'il va faire au lieu de le faire. « Plonger dans » calque *dive into*, « Sans plus attendre » calque *without further ado*.
- **À la place :** Entrer dans le sujet dès la première phrase ; si un plan sert le lecteur, le donner en une phrase sobre.
- **Exemple :** ✗ « Dans cet article, nous allons explorer ensemble les trois étapes de la fermentation du kombucha. » → ✓ « Le kombucha fermente en trois étapes. »
- **Acceptable quand :** un mémoire ou un rapport long annonce son plan, une fois, dans l'introduction.
- **Règle du vérificateur :** `fr.phrases.dive-in`

### Signalement d'importance
- **Motif :** « Il est important de noter que », « Il est important de souligner que », « Il convient de noter que », « Il est à noter que », « Il est essentiel de comprendre que », « Notons que », « Rappelons que », « Il va sans dire que »
- **Pourquoi ça se voit :** La formule promet une information de poids et retarde de six mots une phrase qui se suffit. Répétée à chaque paragraphe, elle ne hiérarchise plus rien.
- **À la place :** Supprimer la formule et énoncer le fait ; placer l'information qui compte le plus en tête ou en fin de paragraphe.
- **Exemple :** ✗ « Il est important de noter que l'offre expire le 31 janvier. » → ✓ « L'offre expire le 31 janvier. »
- **Acceptable quand :** « Rappelons que » ramène, dans un texte long, un fait établi plus haut.
- **Règle du vérificateur :** `fr.phrases.importance-announcement`

### Verbes de rôle et d'importance
- **Motif :** « joue un rôle crucial / clé / essentiel / central / déterminant dans », « occupe une place centrale », « revêt une importance capitale », « constitue un levier majeur », « représente un enjeu majeur », « s'impose comme un acteur incontournable »
- **Pourquoi ça se voit :** Ces tournures affirment qu'une chose compte sans dire ce qu'elle fait. Elles servent de verbe passe-partout dans les textes générés.
- **À la place :** Écrire l'action réelle : ce que la chose produit, empêche, coûte ou mesure.
- **Exemple :** ✗ « Le thermostat joue un rôle clé dans la réduction de la facture de chauffage. » → ✓ « Le thermostat réduit la facture de chauffage. »
- **Acceptable quand :** le rôle est pris au sens propre (théâtre, organigramme) ou le texte compare explicitement plusieurs facteurs.
- **Règle du vérificateur :** `fr.phrases.crucial-role`

### « Véritable », « incontournable » et superlatifs d'appoint
- **Motif :** « un véritable atout », « une véritable révolution », « un véritable levier », « incontournable », « un incontournable », « sans précédent », « de pointe », « hors du commun »
- **Pourquoi ça se voit :** « Véritable » gonfle un nom qui ne demandait rien, et « incontournable » qualifie aussi bien un logiciel qu'un fromage. Le lecteur n'y croit plus dès la deuxième occurrence.
- **À la place :** Retirer l'adjectif, ou le remplacer par le trait concret qui justifie l'éloge si la source le donne.
- **Exemple :** ✗ « Ce carnet est un véritable atout pour réviser. » → ✓ « Ce carnet aide à réviser. »
- **Acceptable quand :** « véritable » au sens propre (« du cuir véritable ») ; « incontournable » pour un passage obligé réel (« une étape incontournable de la procédure »).
- **Règle du vérificateur :** `fr.phrases.inflating-adjectives`

### Verbes de promesse marketing
- **Motif :** « révolutionner », « booster », « libérer le potentiel de », « libérez tout votre potentiel », « décupler », « propulser », « transformer en profondeur », « redéfinir les codes », « sublimer »
- **Pourquoi ça se voit :** Ces verbes promettent un bouleversement sans le décrire ; « booster » et « libérer le potentiel » viennent tout droit du marketing anglophone.
- **À la place :** Dire ce qui change, de combien et pour qui ; à défaut de mesure, prendre le verbe simple (« accélérer », « améliorer », « augmenter »).
- **Exemple :** ✗ « Notre outil booste la vitesse de vos imports de 40 %. » → ✓ « Notre outil accélère vos imports de 40 %. »
- **Acceptable quand :** « révolutionner » pour une rupture historique (« l'imprimerie a révolutionné la diffusion des textes ») ; « sublimer » en cuisine, avec mesure.
- **Règle du vérificateur :** `fr.phrases.promise-verbs`

### Métaphores de remplissage : cœur, paysage, écosystème
- **Motif :** « au cœur de », « niché au cœur de », « placer l'humain au cœur de », « le paysage numérique », « l'écosystème des start-up », « une riche tapisserie de cultures », « naviguer dans la complexité de », « un écrin de verdure »
- **Pourquoi ça se voit :** Ces images ne montrent rien ; « paysage », « tapisserie » et « naviguer » calquent *landscape*, *tapestry* et *navigate*. Dans les fiches de voyage générées, « niché au cœur de » revient sans cesse.
- **À la place :** Nommer le lieu, l'acteur ou la difficulté ; « au centre de », ou rien, suffit le plus souvent.
- **Exemple :** ✗ « Niché au cœur du Vercors, ce gîte vous accueille dans un écrin de verdure. » → ✓ « Ce gîte du Vercors est entouré de verdure. »
- **Acceptable quand :** « au cœur de » au sens géographique (« au cœur de la vieille ville »), une fois.
- **Règle du vérificateur :** `fr.phrases.heart-of`, `fr.phrases.filler-metaphors`

### Vocabulaire de coach traduit de l'anglais
- **Motif :** « embrasser le changement », « déverrouiller votre potentiel », « élever votre expérience », « votre voyage vers… », « la meilleure version de vous-même », « faire une différence », « un état d'esprit de croissance »
- **Pourquoi ça se voit :** Ce sont des transpositions mot à mot de *embrace change*, *unlock*, *elevate*, *journey*, *make a difference* ou *growth mindset* ; « embrasser » et « élever » n'ont pas ce sens en français.
- **À la place :** « accepter le changement », « accéder à », « améliorer », « votre parcours » ou « votre démarche », « changer les choses » ; ou dire précisément ce qui change.
- **Exemple :** ✗ « Embrassez le changement et élevez l'expérience de vos clients. » → ✓ « Acceptez le changement et améliorez l'expérience de vos clients. »
- **Acceptable quand :** le texte cite une méthode ou un auteur qui emploie ce vocabulaire.
- **Règle du vérificateur :** `fr.phrases.coach-calques`

### Transitions d'ajout empilées
- **Motif :** « De plus », « En outre », « Par ailleurs », « Qui plus est », « De surcroît », « Au-delà de cet aspect », « Mais ce n'est pas tout », « Et ce n'est pas tout ! »
- **Pourquoi ça se voit :** Chaque phrase est rattachée à la précédente par un connecteur d'ajout, et le paragraphe devient une liste déguisée. « Mais ce n'est pas tout » annonce souvent un détail mineur.
- **À la place :** Supprimer la plupart des connecteurs, l'ordre des phrases suffit ; garder « et », « mais » ou « aussi » quand le lien n'est pas évident.
- **Exemple :** ✗ « De plus, le bâtiment est desservi par le tram. En outre, il dispose d'un parking. » → ✓ « Le bâtiment est desservi par le tram et dispose d'un parking. »
- **Acceptable quand :** un seul connecteur de ce type dans un texte de plusieurs paragraphes.
- **Règle du vérificateur :** `fr.phrases.connectors`, `fr.rhythm.connector-chain`

### « En effet », « Concrètement », « Ainsi » en tête de phrase
- **Motif :** « En effet, … », « Concrètement, … », « Ainsi, … », « Dès lors, … », « Dans ce contexte, … », « Dans cette optique, … »
- **Pourquoi ça se voit :** « En effet » devrait confirmer ou justifier ce qui précède ; dans un texte généré, il ouvre n'importe quelle phrase explicative. « Concrètement » annonce souvent une phrase aussi abstraite que la précédente.
- **À la place :** Supprimer le connecteur, ou l'employer pour ce qu'il veut dire : « en effet » pour une cause ou une preuve, « ainsi » pour une conséquence réelle.
- **Exemple :** ✗ « Notre équipe compte douze personnes. En effet, nous travaillons avec des clients dans toute l'Europe. » → ✓ « Notre équipe compte douze personnes et travaille avec des clients dans toute l'Europe. »
- **Acceptable quand :** « en effet » introduit vraiment la cause ou la preuve de la phrase précédente.
- **Règle du vérificateur :** `fr.phrases.connectors`

### Formules de conclusion
- **Motif :** « En conclusion, », « En somme, », « En définitive, », « Pour conclure, », « En résumé, », « Pour résumer, », « Au final, », « Vous l'aurez compris, … »
- **Pourquoi ça se voit :** Le dernier paragraphe annonce qu'il conclut, puis répète ce que le lecteur vient de lire. « Vous l'aurez compris » suppose qu'il fallait l'aider.
- **À la place :** Finir sur l'information la plus utile, une conséquence ou une décision ; couper le paragraphe s'il ne fait que résumer un texte court.
- **Exemple :** ✗ « En somme, le télétravail présente des avantages et des inconvénients qu'il convient de peser. » → ✓ supprimer la phrase : les deux paragraphes précédents ont déjà fait la pesée.
- **Acceptable quand :** un rapport, un mémoire ou une dissertation exige une conclusion formelle ; même là, une seule formule suffit.
- **Règle du vérificateur :** `fr.phrases.wrap-up`, `fr.formatting.summary-heading`

### Chutes et appels à l'action passe-partout
- **Motif :** « N'hésitez pas à… », « N'hésitez surtout pas », « Alors, qu'attendez-vous ? », « À vous de jouer ! », « Il ne vous reste plus qu'à… », « Lancez-vous ! », « Une chose est sûre : … », « L'avenir s'annonce prometteur »
- **Pourquoi ça se voit :** Le texte se termine par une injonction ou une prophétie qui pourrait clore n'importe quel autre texte.
- **À la place :** Donner l'action précise et le moyen de la faire, ou s'arrêter une fois l'information donnée.
- **Exemple :** ✗ « N'hésitez pas à nous contacter pour toute question ! » → ✓ « Pour toute question, contactez-nous. »
- **Acceptable quand :** « N'hésitez pas » une fois, quand le lecteur pourrait vraiment hésiter (relancer un supérieur, signaler une erreur).
- **Règle du vérificateur :** `fr.phrases.call-to-action`

### Restes de conversation avec un assistant
- **Motif :** « Bien sûr ! Voici… », « Voici une version révisée de votre texte : », « Excellente question ! », « Absolument ! », « J'espère que cela vous aide ! », « J'espère que ces informations vous seront utiles », « Souhaitez-vous que je développe… ? », « En tant qu'IA, … », « [Votre nom] », « [Nom de l'entreprise] »
- **Pourquoi ça se voit :** Ces phrases appartiennent à l'échange avec l'outil, pas au texte final ; collées dans un courriel ou une page, elles signent l'origine.
- **À la place :** Les supprimer, crochets à remplir compris ; si un crochet reste vide faute d'information, le signaler à l'auteur au lieu d'inventer.
- **Exemple :** ✗ « Bien sûr ! Voici votre courriel : Bonjour [Prénom], … » → ✓ « Bonjour, … », avec une note à l'auteur : prénom manquant.
- **Règle du vérificateur :** `fr.phrases.chatbot-leftover`

### Formules de courriel calquées ou empilées
- **Motif :** « J'espère que ce message vous trouve bien », « J'espère que vous allez bien » en ouverture systématique, « Je me permets de revenir vers vous », « Je reste à votre entière disposition pour toute information complémentaire », « Dans l'attente de votre retour », « Merci d'avance pour votre compréhension »
- **Pourquoi ça se voit :** « Ce message vous trouve bien » traduit *I hope this email finds you well* et n'existe pas en français. Les autres formules sont humaines, mais le modèle les enchaîne toutes dans le même message.
- **À la place :** Une formule d'ouverture au plus, une de clôture au plus ; aller au but dès la deuxième ligne.
- **Exemple :** ✗ « J'espère que ce message vous trouve bien. Je me permets de revenir vers vous concernant le devis. » → ✓ « Je vous écris au sujet du devis. »
- **Acceptable quand :** « Je reste à votre disposition » seul, à la fin d'un courriel administratif.
- **Règle du vérificateur :** `fr.phrases.email-calque`

### Éloges vides et intensifs
- **Motif :** « absolument », « véritablement », « incroyablement », « résolument » (« résolument tourné vers l'avenir »), « profondément », « de précieux conseils », « fascinant », « captivant », « à couper le souffle », « riche en enseignements »
- **Pourquoi ça se voit :** Les intensifs se posent sur des phrases qui n'en demandaient pas, et l'éloge décrit l'effet (« fascinant ») au lieu de l'objet.
- **À la place :** Retirer l'adverbe ; remplacer l'éloge par le détail qui le justifie, si la source le donne.
- **Exemple :** ✗ « Ce reportage absolument captivant offre de précieux conseils aux jeunes parents. » → ✓ « Ce reportage donne des conseils aux jeunes parents. »
- **Acceptable quand :** l'auteur parle en son nom d'un goût personnel (« ce livre m'a fasciné »).
- **Règle du vérificateur :** `fr.phrases.inflating-adjectives`

### Promesses d'« expérience » et de « solution »
- **Motif :** « une expérience fluide », « en toute sérénité », « en toute simplicité », « en un clin d'œil », « un jeu d'enfant », « une solution clé en main », « alliant performance et élégance », « le meilleur des deux mondes »
- **Pourquoi ça se voit :** Ces formules décrivent un ressenti promis plutôt qu'une fonction, et se retrouvent à l'identique sur des produits sans rapport.
- **À la place :** Dire ce que fait le produit, en combien de temps, et ce que l'utilisateur n'a plus à faire.
- **Exemple :** ✗ « Créez vos factures en un clin d'œil et en toute sérénité : deux minutes suffisent. » → ✓ « Une facture se crée en deux minutes. »
- **Règle du vérificateur :** `fr.phrases.experience-promise`

### Ouvertures de publication professionnelle
- **Motif :** « Je suis ravi(e) de vous annoncer », « Je suis fier / fière de partager », « Je suis excité(e) de… », « Grande nouvelle ! », « Petite réflexion du jour », « Ce que X m'a appris sur Y »
- **Pourquoi ça se voit :** Ces formules ouvrent un grand nombre de publications générées pour les réseaux professionnels. « Excité de » calque *excited to* et sonne faux, voire équivoque, en français.
- **À la place :** Commencer par la nouvelle elle-même ; « J'ai le plaisir de… » ou un simple verbe (« Je rejoins… ») suffisent.
- **Exemple :** ✗ « Je suis excitée de vous annoncer que je rejoins l'équipe de Vellane ! » → ✓ « Je rejoins l'équipe de Vellane. »
- **Acceptable quand :** « ravi » ou « fier » une fois, quand l'auteur l'est vraiment et que la nouvelle suit aussitôt.
- **Règle du vérificateur :** `fr.phrases.post-opener`

<a id="structures"></a>
## Structures de phrase

### « Ce n'est pas X, c'est Y »
- **Motif :** « Ce n'est pas un simple outil, c'est un partenaire », « Il ne s'agit pas seulement de X, mais de Y », « Plus qu'un X, un Y », « X n'est pas une option, c'est une nécessité », « Loin d'être un gadget, X… »
- **Pourquoi ça se voit :** La phrase réfute une idée que personne n'a avancée pour grandir la seconde. Les modèles en placent plusieurs par texte, souvent en ouverture ou en chute de paragraphe.
- **À la place :** Affirmer Y directement ; garder l'opposition seulement si quelqu'un soutient vraiment X.
- **Exemple :** ✗ « Le compost n'est pas une contrainte, c'est une ressource. » → ✓ « Le compost est une ressource. »
- **Acceptable quand :** le texte corrige une idée reçue qu'il cite explicitement.
- **Règle du vérificateur :** `fr.structures.not-x-but-y`

### « Non seulement… mais aussi… »
- **Motif :** « non seulement… mais aussi… », « non seulement… mais également… », « non seulement… mais encore… », « à la fois… et… »
- **Pourquoi ça se voit :** La coordination d'insistance relie deux éléments banals, et revient plusieurs fois dans le même texte.
- **À la place :** « et », ou deux phrases.
- **Exemple :** ✗ « Ce vélo est non seulement léger, mais aussi robuste. » → ✓ « Ce vélo est léger et robuste. »
- **Acceptable quand :** une fois, quand le second élément surprend vraiment.
- **Règle du vérificateur :** `fr.structures.not-only`

### Triades réflexes
- **Motif :** « simple, rapide et efficace », « innovation, performance et durabilité », « Tout d'abord… Ensuite… Enfin… », « Que ce soit pour X, Y ou Z », « Pas de frais cachés. Pas d'engagement. Juste des résultats. »
- **Pourquoi ça se voit :** Le modèle groupe par trois par réflexe, adjectifs comme paragraphes, quelle que soit la matière.
- **À la place :** Garder le nombre d'éléments que le contenu justifie, deux ou quatre s'il le faut, et retirer l'adjectif qui n'apporte rien.
- **Exemple :** ✗ « L'atelier est convivial, accessible et enrichissant : il est ouvert à tous, gratuit et dure deux heures. » → ✓ « L'atelier est gratuit, ouvert à tous et dure deux heures. »
- **Acceptable quand :** il y a réellement trois éléments.
- **Règle du vérificateur :** `fr.structures.triads`, `fr.rhythm.nominal-fragments`

### Révélation mise en scène
- **Motif :** « Le résultat ? … », « La raison ? … », « Le secret ? … », « La clé ? … », « Pourquoi ? Parce que… », « Mieux encore : … », « Et le meilleur dans tout ça ? … », « La réponse est simple : … »
- **Pourquoi ça se voit :** Une fausse question et sa réponse créent un suspense que le contenu n'a pas ; répété, le procédé signe les publicités et les publications générées.
- **À la place :** Écrire directement la phrase qui contient l'information.
- **Exemple :** ✗ « Le résultat ? Une baisse de 30 % des retours produits. » → ✓ « Les retours produits ont baissé de 30 %. »
- **Acceptable quand :** une fois, à l'oral ou en publicité, pour un résultat réellement inattendu.
- **Règle du vérificateur :** `fr.structures.staged-reveal`

### Questions rhétoriques en série
- **Motif :** « Vous êtes-vous déjà demandé… ? », « Et si… ? », « Mais comment y parvenir ? », « Quels outils choisir ? Par où commencer ? »
- **Pourquoi ça se voit :** Le texte pose les questions qu'il va lui-même résoudre et simule un dialogue avec un lecteur absent.
- **À la place :** Répondre directement, ou dire en une phrase ce que le texte va traiter.
- **Exemple :** ✗ « Pourquoi votre pain ne lève-t-il pas ? La réponse est simple : la pièce est trop froide. » → ✓ « Si votre pain ne lève pas, c'est que la pièce est trop froide. »
- **Acceptable quand :** une question dans un titre ou un discours, et les entrées d'une FAQ.
- **Règle du vérificateur :** `fr.structures.rhetorical-opener`

### Queues de phrase au participe
- **Motif :** « , permettant ainsi de… », « , ce qui permet de… », « , offrant ainsi… », « , contribuant ainsi à… », « , renforçant ainsi… », « , témoignant de… », « , ce qui en fait un… »
- **Pourquoi ça se voit :** La phrase se prolonge par un participe ou un « ce qui » qui ajoute un bénéfice ou un commentaire ; le français généré place cette queue dans presque chaque paragraphe.
- **À la place :** Couper la queue si elle répète ; sinon en faire une phrase avec un vrai sujet.
- **Exemple :** ✗ « Le logiciel classe les courriels automatiquement, permettant ainsi aux agents de gagner une heure par jour. » → ✓ « Le logiciel classe les courriels automatiquement. Les agents gagnent une heure par jour. »
- **Acceptable quand :** une seule fois, quand la conséquence est l'information principale.
- **Règle du vérificateur :** `fr.structures.participle-tail`

### Nominalisations en chaîne
- **Motif :** « la mise en place de », « la mise en œuvre de », « la prise en compte de », « procéder à la vérification de », « effectuer une analyse de », « l'amélioration de la qualité de la prise en charge »
- **Pourquoi ça se voit :** L'action disparaît dans un nom et les « de » s'empilent : on ne sait plus qui agit.
- **À la place :** Revenir au verbe et à un sujet : « vérifier », « analyser », « nous mettrons en place ».
- **Exemple :** ✗ « La mise en place d'un suivi permettra l'amélioration de la qualité de la prise en charge des patients. » → ✓ « Avec un suivi, les patients seront mieux pris en charge. »
- **Acceptable quand :** titres, tableaux et intitulés administratifs (« Mise en œuvre du plan »).
- **Règle du vérificateur :** `fr.structures.nominalisation`

### Passifs et impersonnels empilés
- **Motif :** « Il a été décidé que », « Une attention particulière a été portée à », « Des mesures ont été mises en place », « Il est recommandé de », « Il est demandé aux participants de »
- **Pourquoi ça se voit :** Personne n'agit ; le lecteur ne sait ni qui a décidé ni qui doit faire quoi. Le français courant préfère l'actif ou « on ».
- **À la place :** Nommer l'agent si la source le donne ; sinon « on », l'actif ou l'impératif.
- **Exemple :** ✗ « Il est demandé aux participants de bien vouloir se présenter à l'accueil. » → ✓ « Les participants se présentent à l'accueil. »
- **Acceptable quand :** l'agent est inconnu ou sans intérêt (« Le pont a été construit en 1890 »).
- **Règle du vérificateur :** `fr.structures.agentless-passive`

### « Ainsi que », « c'est pourquoi » et mises en relief de cérémonie
- **Motif :** « ainsi que » à la place de « et », « c'est pourquoi », « c'est la raison pour laquelle », « c'est dans cette optique que », « c'est dans ce contexte que », « Ce qui fait la différence, c'est… »
- **Pourquoi ça se voit :** « Ainsi que » remplace « et » dans chaque énumération, et « c'est pourquoi » relie des phrases sans lien causal fort. Les tournures en « c'est… que » donnent un ton de discours officiel.
- **À la place :** « et » ; une conséquence dite une fois, avec « donc » si nécessaire ; la phrase sans mise en relief.
- **Exemple :** ✗ « Le guide présente les horaires ainsi que les tarifs ainsi que les accès. » → ✓ « Le guide présente les horaires, les tarifs et les accès. »
- **Acceptable quand :** « ainsi que » une fois pour rattacher un élément secondaire, notamment pour l'accord (« Le maire, ainsi que ses adjoints, était présent »).
- **Règle du vérificateur :** `fr.structures.ainsi-que`, `fr.structures.ceremonial-links`

### « Que vous soyez… ou… » et fausses étendues
- **Motif :** « Que vous soyez débutant ou expert », « Que vous soyez un particulier ou une entreprise », « Qu'il s'agisse de… ou de… », « Que ce soit pour… ou pour… », « des PME aux grands groupes », « du débutant à l'expert »
- **Pourquoi ça se voit :** La formule étend le public à tout le monde et ne dit rien ; l'étendue « de X à Y » fait de même.
- **À la place :** Nommer le public réel si la source le donne ; sinon supprimer.
- **Exemple :** ✗ « Que vous soyez débutant ou confirmé, cette formation s'adapte à votre niveau. » → ✓ « La formation s'adapte à votre niveau. »
- **Acceptable quand :** les deux publics sont traités différemment, et le texte le détaille.
- **Règle du vérificateur :** `fr.structures.whether-you-are`

### Faux amis de sens
- **Motif :** « définitivement » pour *certainement*, « éventuellement » pour *finalement*, « actuellement » pour *en fait*, « opportunité » pour *occasion*, « supporter » pour *soutenir*, « réaliser » pour *se rendre compte*, « délivrer » pour *livrer, fournir*
- **Pourquoi ça se voit :** Le mot existe en français, mais avec un autre sens ; le lecteur bute, ou comprend de travers (« éventuellement » veut dire *peut-être*).
- **À la place :** « sans aucun doute », « finalement », « en fait », « occasion », « soutenir » (« prendre en charge » en informatique), « se rendre compte », « livrer » ou « fournir ».
- **Exemple :** ✗ « C'est définitivement une opportunité à saisir. » → ✓ « C'est sans aucun doute une occasion à saisir. »
- **Acceptable quand :** « opportunité » au sens de caractère opportun (« l'opportunité d'une réforme »), « supporter » au sens d'endurer, « réaliser » au sens de faire (« réaliser un film »).
- **Règle du vérificateur :** `fr.structures.anglicisms`

### Verbes et locutions calqués
- **Motif :** « adresser un problème », « impacter », « initier un projet », « faire sens », « être en charge de », « prendre place » pour *avoir lieu*, « appliquer pour un poste », « mettre l'emphase sur »
- **Pourquoi ça se voit :** Ce sont des constructions anglaises habillées de mots français ; certaines circulent dans les entreprises, mais leur accumulation signale une traduction.
- **À la place :** « traiter » ou « régler », « toucher » ou « avoir un effet sur », « lancer », « avoir du sens », « être chargé de », « avoir lieu », « postuler à », « mettre l'accent sur ».
- **Exemple :** ✗ « Pour adresser ce problème, nous avons initié un groupe de travail en charge du dossier. » → ✓ « Pour régler ce problème, nous avons lancé un groupe de travail chargé du dossier. »
- **Acceptable quand :** l'auteur emploie ce vocabulaire de façon constante dans ses propres textes : c'est sa voix, pas un tic de machine.
- **Règle du vérificateur :** `fr.structures.anglicisms`

### Consignes et liaisons calquées
- **Motif :** « Gardez à l'esprit que », « Assurez-vous de… », « en termes de », « sur une base quotidienne », « à la fin de la journée » pour *au bout du compte*, « C'est là qu'intervient X », « C'est là que X entre en jeu »
- **Pourquoi ça se voit :** Traductions de *keep in mind*, *make sure to*, *in terms of*, *on a daily basis*, *at the end of the day* et *this is where X comes in*, très fréquentes dans les tutoriels et la documentation générés.
- **À la place :** « N'oubliez pas que » ou rien, « Vérifiez que », « en matière de » ou « pour ce qui est de », « chaque jour », « au bout du compte », « X sert à… ».
- **Exemple :** ✗ « Assurez-vous de redémarrer le service. Gardez à l'esprit que la mise à jour prend dix minutes. » → ✓ « Redémarrez le service. La mise à jour prend dix minutes. »
- **Règle du vérificateur :** `fr.structures.method-calques`, `fr.structures.anglicisms`

<a id="rhythm"></a>
## Rythme

### Phrases de longueur uniforme
- **Motif :** des paragraphes où toutes les phrases font de 15 à 25 mots et suivent le même moule sujet, verbe, complément, sans phrase courte ni phrase longue (repérage : faible écart type de la longueur des phrases dans un paragraphe)
- **Pourquoi ça se voit :** Un auteur humain alterne phrases brèves et phrases amples ; la régularité donne au texte un débit de machine.
- **À la place :** Casser le moule : une phrase courte pour le fait principal, une plus longue pour l'explication.
- **Exemple :** ✗ « Le marché couvert ouvre à 7 heures du mardi au dimanche. Les producteurs locaux y vendent fruits, légumes et fromages. Le parking voisin offre deux heures gratuites aux clients. » → ✓ « Le marché couvert ouvre à 7 heures, du mardi au dimanche. Les producteurs locaux y vendent fruits, légumes et fromages, et les clients ont droit à deux heures gratuites au parking voisin. »
- **Règle du vérificateur :** `fr.rhythm.uniform-sentences`

### Paragraphes symétriques
- **Motif :** des paragraphes de même taille, bâtis sur le même plan (affirmation, explication, conséquence), souvent au nombre de trois ou de cinq
- **Pourquoi ça se voit :** La symétrie trahit un gabarit ; un vrai raisonnement donne des paragraphes inégaux, parce que les idées n'ont pas toutes le même poids.
- **À la place :** Laisser chaque idée prendre la place qu'elle mérite : fusionner deux paragraphes minces, développer celui qui porte l'argument.
- **Exemple :** ✗ trois paragraphes de trois phrases, chacun ouvert par un avantage et fermé par un bénéfice → ✓ un paragraphe pour l'avantage décisif, une phrase pour les deux autres.
- **Règle du vérificateur :** `fr.rhythm.uniform-paragraphs`

### La morale en fin de paragraphe
- **Motif :** « … et c'est là toute la différence. », « Un atout précieux pour l'avenir. », « Une évolution qui ne fait que commencer. », « Preuve que… », « Une belle façon de… », « De quoi… »
- **Pourquoi ça se voit :** Chaque paragraphe se referme sur une phrase générale qui commente ce qu'il vient de dire, souvent une phrase sans verbe.
- **À la place :** Arrêter le paragraphe sur sa dernière information ; si la morale porte l'avis de l'auteur, la garder une fois, à la fin du texte.
- **Exemple :** ✗ « Le quartier compte désormais trois librairies. Preuve que la lecture a encore de beaux jours devant elle. » → ✓ « Le quartier compte désormais trois librairies. »
- **Acceptable quand :** une chute unique, à la fin d'une chronique ou d'un billet d'humeur.
- **Règle du vérificateur :** `fr.rhythm.moral-tail`

### Attaques répétées
- **Motif :** phrases ou paragraphes successifs ouverts par le même mot ou le même moule : « Cette approche… Cette méthode… Cette solution… », « Nous… Nous… Nous… », « Tout d'abord, … Ensuite, … Enfin, … » dans chaque section (repérage : même premier mot sur trois phrases consécutives)
- **Pourquoi ça se voit :** Le texte avance par blocs juxtaposés, sans variation d'entrée ; l'oreille l'entend dès la troisième occurrence.
- **À la place :** Varier l'entrée (complément en tête, autre sujet) ou fusionner deux phrases.
- **Exemple :** ✗ « Nous livrons en 48 heures. Nous reprenons les invendus. Nous facturons au mois. » → ✓ « Nous livrons en 48 heures et reprenons les invendus. La facturation est mensuelle. »
- **Acceptable quand :** l'anaphore est voulue, dans un discours ou un slogan.
- **Règle du vérificateur :** `fr.rhythm.repeated-openers`

### Paragraphes d'une ligne pour l'effet
- **Motif :** une phrase isolée entre deux sauts de ligne pour créer un choc (« Et ça change tout. », « Spoiler : non. », « Rien que ça. », « Le constat est sans appel. ») ; un retour à la ligne après chaque phrase
- **Pourquoi ça se voit :** Le découpage imite la mise en page des publications virales ; sur un texte entier, il hache la lecture et grossit des idées ordinaires.
- **À la place :** Regrouper les phrases en paragraphes ; garder au plus une ligne isolée, pour l'idée qui le mérite.
- **Exemple :** ✗ « J'ai quitté mon poste. / Sans plan B. / Et ça a tout changé. » → ✓ « J'ai quitté mon poste sans plan B, et ça a tout changé. »
- **Acceptable quand :** la publication courte d'un auteur qui écrit ainsi d'habitude.

### Phrases nominales en rafale
- **Motif :** « Une équipe soudée. Des clients fidèles. Un pari réussi. », « Moins de stress. Plus de temps. », « Un lieu unique, une ambiance chaleureuse, une cuisine généreuse. »
- **Pourquoi ça se voit :** Les phrases sans verbe enchaînées en série remplacent l'explication par une cadence de slogan.
- **À la place :** Une phrase avec un verbe qui dit ce qui relie ces éléments.
- **Exemple :** ✗ « Moins de paperasse. Plus de temps pour vos patients. » → ✓ « Vous passez moins de temps sur la paperasse et plus avec vos patients. »
- **Acceptable quand :** une accroche publicitaire de deux ou trois mots, isolée.
- **Règle du vérificateur :** `fr.rhythm.nominal-fragments`

<a id="punctuation"></a>
## Ponctuation

### Rien avant : ; ! ? (habitude anglaise)
- **Motif :** « Attention: », « Pourquoi? », « Bravo! », « trois options; la première… » (repérage : lettre, chiffre ou guillemet collé à `:` `;` `!` `?`, hors URL, heure, ratio et code)
- **Pourquoi ça se voit :** En France et en Belgique, ces quatre signes demandent une espace avant ; un texte qui les colle partout a été pensé en anglais ou produit sans relecture.
- **À la place :** Une espace insécable (U+00A0) avant le deux-points, une espace fine insécable (U+202F) avant ; ! ? (l'insécable ordinaire est admise) ; voir les variantes pour la Suisse et le Québec.
- **Exemple :** ✗ « Rappel: le dossier est-il complet? » → ✓ « Rappel : le dossier est-il complet ? »
- **Acceptable quand :** fr-CA et fr-CH devant ; ! ? (aucune espace, ou une fine) ; adresses web, heures au format `12:30`, code.
- **Règle du vérificateur :** `fr.punctuation.no-space-colon`, `fr.punctuation.no-space-high`

### Espacement incohérent ou sécable
- **Motif :** dans un même texte, « Pourquoi ? » à côté de « Comment? », ou des chevrons tantôt espacés, tantôt collés ; une espace ordinaire (U+0020) avant `:` `;` `!` `?` ou à l'intérieur des guillemets
- **Pourquoi ça se voit :** Le mélange vient de morceaux générés séparément ou d'un collage ; l'espace sécable laisse le signe partir seul à la ligne suivante, qui commence alors par un point d'interrogation ou un guillemet fermant.
- **À la place :** Une seule convention dans tout le texte, avec des espaces insécables.
- **Exemple :** ✗ `Pourquoi ? Comment? Où ?` (espaces ordinaires ou absentes) → ✓ `Pourquoi ? Comment ? Où ?`
- **Acceptable quand :** un courriel ou un message court où personne ne verra la coupure ; à corriger pour toute publication.

### Tiret cadratin à l'anglaise
- **Motif :** « mot—mot » sans espaces ; plusieurs incises entre tirets dans le même paragraphe ; un tiret pour amener une explication (« Une seule règle — la simplicité. ») (repérage : lettre collée de part et d'autre de `—`, ou plus d'une paire de tirets par paragraphe)
- **Pourquoi ça se voit :** Le tiret collé est une convention anglaise, et la profusion d'incises en tirets est un tic des modèles dans toutes les langues. Le français marque l'incise par des virgules, des parenthèses ou un tiret espacé.
- **À la place :** Des virgules, des parenthèses, un deux-points ou deux phrases ; si un tiret s'impose, le demi-cadratin « – » entouré d'espaces (ou le cadratin espacé, selon la maison).
- **Exemple :** ✗ « Le projet—lancé en mai—a déjà trois mois de retard. » → ✓ « Le projet, lancé en mai, a déjà trois mois de retard. »
- **Acceptable quand :** le tiret de dialogue en début de réplique (« — Tu viens ? »), les listes, une incise isolée correctement espacée.
- **Règle du vérificateur :** `fr.punctuation.em-dash-unspaced`, `fr.punctuation.dash-habit`

### Deux-points d'annonce en série
- **Motif :** « Le constat est clair : … », « Notre mission : … », « Au programme : … », « Une chose est sûre : … », « La raison est simple : … », « Le principe : … », plus d'un deux-points d'annonce par paragraphe
- **Pourquoi ça se voit :** Le deux-points sert de roulement de tambour avant une information ordinaire ; répété, il transforme le texte en suite de slogans.
- **À la place :** Écrire la phrase entière ; garder le deux-points pour une énumération, une citation ou une vraie explication.
- **Exemple :** ✗ « Notre mission : simplifier vos démarches. Notre promesse : une réponse sous 24 h. » → ✓ « Nous voulons simplifier vos démarches et promettons une réponse sous 24 h. »
- **Acceptable quand :** un titre de presse (« Pollen : les précautions à prendre »), une fiche, un programme.
- **Règle du vérificateur :** `fr.punctuation.colon-announcement`

### Points d'exclamation dans un texte professionnel
- **Motif :** « Bonne lecture ! », « À très vite ! », « Inscrivez-vous dès maintenant ! », « Merci pour votre confiance ! », plusieurs « ! » dans un courriel ou une fiche produit, « !! »
- **Pourquoi ça se voit :** Le point d'exclamation simule l'enthousiasme ; dans un texte de travail, il donne un ton de publicité.
- **À la place :** Un point. Garder une exclamation si l'auteur écrit ainsi et que le canal s'y prête.
- **Exemple :** ✗ « Votre commande est confirmée ! Elle sera expédiée demain ! » → ✓ « Votre commande est confirmée. Elle sera expédiée demain. »
- **Acceptable quand :** une vraie exclamation (« Bravo à toute l'équipe ! ») dans un message entre collègues.
- **Règle du vérificateur :** `fr.punctuation.exclamations`

### Virgule avant le « et » final
- **Motif :** « rapide, simple, et efficace », « les horaires, les tarifs, et les accès » (repérage : `, et ` qui clôt une énumération simple)
- **Pourquoi ça se voit :** La virgule de série est une convention fréquente en anglais ; en français, une énumération simple n'en prend pas avant le dernier « et ».
- **À la place :** « rapide, simple et efficace ».
- **Exemple :** ✗ « Le kit contient une pompe, deux leviers, et une rustine. » → ✓ « Le kit contient une pompe, deux leviers et une rustine. »
- **Acceptable quand :** le « et » relie deux propositions aux sujets différents, ou l'énumération répète « et » à dessein.
- **Règle du vérificateur :** `fr.punctuation.serial-comma`

### Nombres, unités et symboles à l'anglaise
- **Motif :** « 3.5 millions » pour *3,5* ; « 12,000 » pour *12 000* ; « 15% » pour *15 %* ; « €50 », « $25 » pour *50 €*, *25 $* ; « 2:30 PM » pour *14 h 30* ; « 1st », « 2ème » pour *1er*, *2e* ; « Mr. », « Mme. » pour *M.*, *Mme*
- **Pourquoi ça se voit :** Ces formats suivent les conventions anglaises ; un modèle qui traduit ou mélange des sources les laisse passer.
- **À la place :** Virgule décimale, espace fine insécable pour les milliers, espace insécable avant `%` et avant le symbole monétaire placé après le nombre, heures en « h », abréviations françaises.
- **Exemple :** ✗ « Le chiffre d'affaires atteint €3.5 millions, en hausse de 12%. » → ✓ « Le chiffre d'affaires atteint 3,5 millions d'euros, en hausse de 12 %. »
- **Acceptable quand :** le code, les numéros de version (« v2.5 »), les montants suisses (« CHF 12.50 »), les formats ISO de la documentation technique.
- **Règle du vérificateur :** `fr.punctuation.number-format`, `fr.punctuation.currency-position`

### Points de suspension et « etc. »
- **Motif :** « ... » en trois points, « etc... », « etc. » après « comme » ou « notamment », points de suspension de suspense en fin de phrase (« Et pourtant… », « La suite va vous surprendre… »)
- **Pourquoi ça se voit :** « etc. » contient déjà l'idée de suite, et « comme » ou « notamment » annoncent déjà une liste ouverte ; les suspensions dramatiques miment l'oral publicitaire.
- **À la place :** « etc. » seul, jamais après « notamment » ; une phrase terminée par un point.
- **Exemple :** ✗ « Vous trouverez notamment des outils, des vis, des clous, etc... » → ✓ « Vous trouverez notamment des outils, des vis et des clous. »
- **Acceptable quand :** une citation tronquée (« […] »), ou une énumération vraiment ouverte, sans « notamment ».
- **Règle du vérificateur :** `fr.punctuation.etc-ellipsis`

### Apostrophes droites et courbes mélangées
- **Motif :** « l'équipe » et « l’équipe » dans le même texte (repérage : présence simultanée de `'` et `’` hors code)
- **Pourquoi ça se voit :** Le mélange trahit des morceaux d'origines différentes, sortie d'outil d'un côté, saisie au clavier de l'autre.
- **À la place :** Une seule apostrophe dans tout le texte, celle de l'auteur ou de la publication.
- **Exemple :** ✗ « L'atelier ouvre à l’heure prévue. » → ✓ « L'atelier ouvre à l'heure prévue. »
- **Règle du vérificateur :** `fr.punctuation.apostrophes`

<a id="register"></a>
## Registre et ton

### Tu et vous mélangés
- **Motif :** « Découvrez notre offre… Tu peux t'inscrire dès aujourd'hui », « Clique ici et découvrez », « votre compte… ton mot de passe »
- **Pourquoi ça se voit :** Le modèle hésite entre le vouvoiement par défaut et le tutoiement des marques ; le lecteur ne sait plus à qui on parle.
- **À la place :** Reprendre la forme de la source ou de la marque et la tenir partout, impératifs et possessifs compris. Au Québec, le tutoiement est plus courant en publicité ; il ne justifie pas le mélange.
- **Exemple :** ✗ « Crée ton compte et découvrez nos offres. » → ✓ « Crée ton compte et découvre nos offres. »
- **Règle du vérificateur :** `fr.register.tu-vous`

### On et nous mélangés
- **Motif :** « Nous avons lancé le projet en mars. On a vite vu que… », « On vous accompagne… Nous restons à votre écoute »
- **Pourquoi ça se voit :** Les deux pronoms désignent le même groupe dans le même paragraphe, signe de passages rédigés séparément.
- **À la place :** « nous » pour un texte soutenu ou institutionnel, « on » pour un ton parlé ; un seul des deux pour le même groupe.
- **Exemple :** ✗ « Nous avons testé trois fournisseurs, et on a retenu le moins cher. » → ✓ « Nous avons testé trois fournisseurs et retenu le moins cher. »
- **Acceptable quand :** « on » au sens général (« on dit souvent que… ») à côté d'un « nous » qui désigne l'équipe.

### Jargon d'entreprise
- **Motif :** « s'inscrire dans une démarche de », « dans une logique de », « monter en compétences », « accompagner nos clients dans leur transformation », « des solutions sur mesure », « la création de valeur », « être force de proposition », « répondre aux besoins »
- **Pourquoi ça se voit :** Ces expressions décrivent une posture au lieu d'une action ; empilées, elles donnent un texte que n'importe quelle entreprise pourrait signer.
- **À la place :** Dire qui fait quoi, et pour qui.
- **Exemple :** ✗ « Notre cabinet accompagne les PME dans leur démarche de transformation numérique. » → ✓ « Notre cabinet aide les PME à passer au numérique. »
- **Acceptable quand :** un document interne où ces termes ont un sens précis (une « démarche qualité » certifiée, par exemple).
- **Règle du vérificateur :** `fr.register.corporate`

### Enthousiasme hors de propos
- **Motif :** « Bonne nouvelle : … » pour annoncer une hausse de prix, « Nous avons le plaisir de vous informer que votre demande a été refusée », « Super ! » en réponse à une réclamation
- **Pourquoi ça se voit :** Le ton joyeux par défaut ne s'ajuste pas au contenu ; le lecteur y lit de l'indifférence, voire de l'ironie.
- **À la place :** Un ton neutre et direct pour les mauvaises nouvelles ; l'enthousiasme pour les bonnes, s'il y en a.
- **Exemple :** ✗ « Bonne nouvelle : nos tarifs augmentent de 5 % au 1er janvier ! » → ✓ « Nos tarifs augmentent de 5 % au 1er janvier. »
- **Règle du vérificateur :** `fr.register.cheerful-bad-news`

### Servilité et excuses en cascade
- **Motif :** « Nous vous remercions infiniment pour votre patience », « Nous comprenons parfaitement votre frustration », « Nous vous présentons nos plus sincères excuses pour la gêne occasionnée », « Votre satisfaction est notre priorité absolue », « Je vous prie de bien vouloir… »
- **Pourquoi ça se voit :** Les formules de contrition s'enchaînent avant l'information ; le client cherche la réponse sous plusieurs couches de politesse.
- **À la place :** Un merci ou une excuse, puis les faits et la réponse apportée.
- **Exemple :** ✗ « Nous vous remercions infiniment pour votre patience et vous prions d'accepter nos plus sincères excuses. Votre colis arrivera jeudi. » → ✓ « Merci pour votre patience, et toutes nos excuses : votre colis arrivera jeudi. »
- **Règle du vérificateur :** `fr.register.servility`

### Précautions empilées
- **Motif :** « pourrait potentiellement », « il se pourrait que… peut-être », « dans une certaine mesure », « en quelque sorte », « il semblerait que », « a priori », « relativement » devant chaque adjectif
- **Pourquoi ça se voit :** Les réserves s'additionnent jusqu'à vider la phrase ; deux précautions sur le même verbe ne la rendent pas plus prudente.
- **À la place :** Une précaution par idée, à la mesure de la certitude de la source.
- **Exemple :** ✗ « Ce traitement pourrait potentiellement réduire, dans une certaine mesure, les symptômes. » → ✓ « Ce traitement pourrait réduire en partie les symptômes. »
- **Acceptable quand :** un texte scientifique qui distingue des degrés d'incertitude ; le conditionnel journalistique (« le suspect aurait avoué »), qui est une convention.
- **Règle du vérificateur :** `fr.register.hedge-stack`

### Registres mélangés dans un courriel
- **Motif :** « Hello Marc ! … Veuillez agréer, Monsieur, l'expression de mes salutations distinguées », « Coucou à tous » suivi de « Je vous prie de croire… », une formule de lettre administrative au bas d'un message instantané
- **Pourquoi ça se voit :** L'ouverture et la clôture viennent de modèles différents ; le message ne sait pas quelle relation il suppose.
- **À la place :** Accorder l'ouverture et la clôture à la relation : « Bonjour Marc » et « Bien à vous » ou « Cordialement » entre collègues, la formule complète pour un courrier officiel. En Suisse, « Meilleures salutations » est courant ; en Belgique, « Bien à vous ».
- **Exemple :** ✗ « Hello Marc ! Voici le planning. Je vous prie d'agréer mes salutations distinguées. » → ✓ « Bonjour Marc, voici le planning. Bien à vous. »
- **Acceptable quand :** un auteur qui joue volontairement du contraste, dans un message entre proches.
- **Règle du vérificateur :** `fr.register.mixed-closing`

### Écriture inclusive incohérente
- **Motif :** « les étudiant·es », puis « les étudiants et étudiantes », puis « les étudiants » dans le même texte ; point médian, parenthèses (« étudiant(e)s ») et barre oblique (« étudiant/e/s ») mélangés
- **Pourquoi ça se voit :** Le modèle change de système d'un paragraphe à l'autre, parfois d'une phrase à l'autre.
- **À la place :** Reprendre le système de l'auteur ou de la publication et l'appliquer partout ; au Québec, les doublets complets et les termes épicènes (« la population étudiante ») sont l'usage recommandé.
- **Exemple :** ✗ « Les participant·es recevront un badge ; les participants et participantes inscrits avant lundi auront un repas. » → ✓ « Les participant·es recevront un badge ; les participant·es inscrit·es avant lundi auront un repas. »
- **Acceptable quand :** un texte qui n'adopte aucun système, mais de façon constante.
- **Règle du vérificateur :** `fr.register.inclusive-mix`

<a id="quotes"></a>
## Guillemets

Conventions courantes par variante :

| Variante | Guillemets principaux | Guillemets imbriqués | Espaces à l'intérieur | Ponctuation finale |
|---|---|---|---|---|
| fr-FR | « … » | “…” | insécable (U+00A0) ou fine insécable (U+202F) | dans les guillemets si la citation est une phrase complète introduite par un deux-points, dehors pour un fragment ; jamais deux points finaux |
| fr-BE | « … » | “…” | comme fr-FR | comme fr-FR |
| fr-CH | «…», souvent collés | ‹…› ou “…” | souvent aucune, parfois une fine | comme fr-FR |
| fr-CA | « … » | “…” | insécable | comme fr-FR |

### Guillemets anglais ou mélangés
- **Motif :** "mot" ou “mot” comme guillemets principaux dans un texte courant ; « » dans un paragraphe, " " dans le suivant (repérage : `"` hors code, ou deux styles de guillemets dans le même texte)
- **Pourquoi ça se voit :** Les guillemets droits sont ceux du clavier et de l'anglais ; le mélange trahit des fragments assemblés.
- **À la place :** « … » partout, et “…” pour une citation dans la citation.
- **Exemple :** ✗ Le maire parle d'un projet "ambitieux". → ✓ Le maire parle d'un projet « ambitieux ».
- **Acceptable quand :** le code, le JSON, les commandes ; un SMS ou une messagerie où les chevrons sont pénibles à saisir.
- **Règle du vérificateur :** `fr.quotes.english-quotes`

### Chevrons sans espaces (hors Suisse)
- **Motif :** «mot» collés, ou espacés d'un seul côté (« mot»), dans un texte destiné à la France, à la Belgique ou au Québec
- **Pourquoi ça se voit :** La règle veut une espace insécable de chaque côté, à l'intérieur ; les chevrons collés viennent souvent d'un outil qui a remplacé les guillemets anglais sans ajouter les espaces.
- **À la place :** « mot », avec U+00A0 ou U+202F.
- **Exemple :** ✗ Il a répondu «non». → ✓ Il a répondu « non ».
- **Acceptable quand :** fr-CH, où la presse et l'administration collent souvent les guillemets ; un texte suisse qui les espace n'est pas fautif pour autant.
- **Règle du vérificateur :** `fr.quotes.no-space-guillemets`

### Guillemets d'emphase
- **Motif :** une solution « intelligente », notre « secret », un suivi « personnalisé » : des guillemets autour d'un mot ordinaire pour le souligner
- **Pourquoi ça se voit :** En français, les guillemets autour d'un mot signalent une citation ou une distance ; employés pour souligner, ils suggèrent une ironie que l'auteur ne voulait pas.
- **À la place :** Retirer les guillemets ou reformuler ; l'italique pour un mot cité en tant que mot.
- **Exemple :** ✗ Nos conseillers vous proposent un suivi « personnalisé ». → ✓ Nos conseillers vous proposent un suivi personnalisé.
- **Acceptable quand :** la distance est voulue et lisible (un terme que l'auteur cite pour le contester), ou le mot est réellement emprunté à quelqu'un.

### Ponctuation placée à l'anglaise
- **Motif :** point ou virgule avant le guillemet fermant pour un fragment (il parle d'une « erreur. »), double point final (« Je viendrai. ».), virgule à l'intérieur ("prêt," dit-il)
- **Pourquoi ça se voit :** L'anglais américain place la ponctuation dans les guillemets ; le français la place selon la nature de la citation.
- **À la place :** Fragment intégré, ponctuation dehors : il parle d'une « erreur ». Phrase complète après un deux-points, point dedans et rien dehors : Il a dit : « Je viendrai. »
- **Exemple :** ✗ Elle évoque un « malentendu. » → ✓ Elle évoque un « malentendu ».
- **Règle du vérificateur :** `fr.quotes.english-punctuation`

### Titres d'œuvres entre guillemets
- **Motif :** le roman "Les Hirondelles", le journal « L'Écho des Plateaux », l'album "Nuits blanches", entre guillemets dans un texte qui dispose de l'italique
- **Pourquoi ça se voit :** La typographie française met en italique les titres de livres, de journaux, de films et d'albums ; les guillemets vont aux parties d'une œuvre ou d'une publication (article, chapitre, poème).
- **À la place :** *Les Hirondelles*, *L'Écho des Plateaux*, *Nuits blanches*.
- **Exemple :** ✗ J'ai relu "Les Hirondelles" cet été. → ✓ J'ai relu *Les Hirondelles* cet été.
- **Acceptable quand :** un texte brut sans italique (SMS, champ de formulaire, certains courriels) : les guillemets « » prennent alors le relais.

<a id="variants"></a>
## Variantes régionales

Usages les plus courants dans les textes professionnels ; l'usage réel varie selon les régions et les maisons d'édition.

| Trait | fr-FR | fr-BE | fr-CH | fr-CA |
|---|---|---|---|---|
| Espace avant `:` | insécable | insécable | insécable, fine ou aucune | insécable |
| Espace avant `;` `!` `?` | fine insécable (ou insécable) | fine insécable (ou insécable) | fine ou aucune | aucune (ou fine) |
| Guillemets | « » espacés | « » espacés | «» souvent collés | « » espacés |
| 70, 80, 90 | soixante-dix, quatre-vingts, quatre-vingt-dix | septante, quatre-vingts, nonante | septante, huitante (Vaud, Valais, Fribourg) ou quatre-vingts, nonante | soixante-dix, quatre-vingts, quatre-vingt-dix |
| Repas du matin, du midi, du soir | petit-déjeuner, déjeuner, dîner | déjeuner, dîner, souper | déjeuner, dîner, souper | déjeuner, dîner, souper |
| Samedi et dimanche | week-end | week-end | week-end | fin de semaine |
| Message électronique | mail, e-mail ; courriel dans l'administration | mail, courriel | mail, e-mail, courriel | courriel |
| Téléphone mobile | portable | GSM | natel, portable | cellulaire, cell |
| Faire des achats | faire les magasins, faire du shopping | faire les magasins, faire du shopping | faire les magasins, faire du shopping | magasiner |
| Lettre d'information, podcast | newsletter, podcast | newsletter, podcast | newsletter, podcast | infolettre, balado |
| Montant | 1 250,50 € | 1 250,50 € | CHF 1'250.50 ou 1250,50 francs | 1 250,50 $ |
| Date en chiffres | 30/11/2026 | 30/11/2026 | 30.11.2026 ou 30/11/2026 | 2026-11-30 (format recommandé par l'OQLF) |
| Fin de courriel | Cordialement, Bien à vous | Bien à vous, Cordialement | Meilleures salutations, Cordialement | Cordialement, Salutations, Bonne journée |
| Publicité grand public | vous, tu chez certaines marques | vous surtout | vous surtout | tu fréquent |

### Vocabulaire de France dans un texte québécois, et l'inverse
- **Motif :** « week-end », « mail », « portable », « parking », « faire du shopping », « newsletter » dans un texte fr-CA ; « magasiner », « cellulaire », « infolettre », « fin de semaine » pour samedi-dimanche dans un texte fr-FR ; les deux séries dans le même texte
- **Pourquoi ça se voit :** Les modèles écrivent par défaut un français de France, puis plaquent quelques mots québécois ; le mélange ne correspond à aucun lecteur réel. En France, « en fin de semaine » désigne plutôt le jeudi ou le vendredi.
- **À la place :** Le lexique de la variante cible, tenu d'un bout à l'autre : « fin de semaine », « courriel », « cellulaire », « stationnement », « magasiner », « infolettre » pour le Québec.
- **Exemple :** ✗ (fr-CA) « Envoyez-nous un courriel avant le week-end. » → ✓ « Envoyez-nous un courriel avant la fin de semaine. »
- **Acceptable quand :** un texte destiné à plusieurs pays qui choisit un terme neutre (« samedi et dimanche ») et s'y tient.
- **Règle du vérificateur :** `fr.variants.fr-ca-vocabulary`

### Repas décalés
- **Motif :** « déjeuner » pour le repas de midi dans un texte belge, suisse ou québécois ; « dîner » pour le repas du soir dans ces mêmes textes ; « souper » dans un texte fr-FR courant
- **Pourquoi ça se voit :** En Belgique, en Suisse et au Québec, on déjeune le matin, on dîne à midi et on soupe le soir ; un « déjeuner offert à 12 h » sonne faux, et un « dîner à 19 h » brouille l'horaire.
- **À la place :** Le système de la variante ; pour un public mixte, « repas de midi » ou « repas du soir ».
- **Exemple :** ✗ (fr-CA) « Le déjeuner est servi à 12 h. » → ✓ « Le dîner est servi à 12 h. »
- **Règle du vérificateur :** `fr.variants.meals`

### Nombres de la mauvaise variante
- **Motif :** « septante » ou « nonante » dans un texte fr-FR ou fr-CA ; « soixante-dix » et « septante » dans le même texte ; « huitante » dans un texte belge, où l'on dit « quatre-vingts »
- **Pourquoi ça se voit :** Un modèle qui régionalise remplace parfois tous les nombres, y compris ceux que la région n'emploie pas, ou ne le fait qu'à moitié.
- **À la place :** Les chiffres, ou la forme de la variante ; jamais les deux systèmes ensemble.
- **Exemple :** ✗ (fr-BE) « Septante participants, dont quatre-vingt-dix pour cent de bénévoles. » → ✓ « Septante participants, dont nonante pour cent de bénévoles. »
- **Acceptable quand :** une citation, ou un texte suisse où « huitante » et « quatre-vingts » coexistent selon les cantons.
- **Règle du vérificateur :** `fr.variants.numbers-70-90`, `fr.variants.huitante-belgium`

### Typographie d'une autre variante
- **Motif :** espace avant ; ! ? dans un texte québécois (« Merci ! » au lieu de « Merci! ») ; « Merci! » collé dans un texte de France ; chevrons collés en fr-FR ; chevrons tantôt collés, tantôt espacés dans un texte suisse
- **Pourquoi ça se voit :** La typographie se règle souvent en dernier, par un outil ou un correcteur réglé pour une autre région, et les normes finissent par se mélanger.
- **À la place :** La norme de la variante cible, appliquée partout ; pour le Québec, aucune espace (ou une fine) avant ; ! ? et une insécable avant le deux-points, selon les recommandations de l'OQLF.
- **Exemple :** ✗ (fr-CA) « Le bureau ferme à 17 h ; la ligne reste ouverte. » → ✓ « Le bureau ferme à 17 h; la ligne reste ouverte. »
- **Règle du vérificateur :** `fr.punctuation.ca-space-high`, `fr.punctuation.no-space-high`, `fr.quotes.no-space-guillemets`

### Monnaie, dates et heures hors variante
- **Motif :** « $25 » ou « 25$ » pour un lecteur québécois ; « CHF 1,250.50 » à l'anglaise ; « 11/30/2026 » à l'américaine ; « 2:30 PM » dans n'importe quelle variante
- **Pourquoi ça se voit :** Les formats viennent de la langue source ou d'un outil mal réglé, et le lecteur doit convertir.
- **À la place :** « 25 $ » au Québec, « CHF 1'250.50 » ou « 1250,50 francs » en Suisse, « 30 novembre 2026 » dans le texte courant et « 2026-11-30 » dans un formulaire québécois, « 14 h 30 » partout.
- **Exemple :** ✗ (fr-CA) « Le billet coûte $25. » → ✓ « Le billet coûte 25 $. »
- **Acceptable quand :** le code, les tableaux techniques et les formats imposés par un logiciel.
- **Règle du vérificateur :** `fr.punctuation.currency-position`, `fr.punctuation.number-format`

### Régionalismes de façade
- **Motif :** un texte professionnel truffé de marqueurs plaqués : « tabarnak », « pantoute », « char » ou « blonde » dans une fiche québécoise ; « une fois » en fin de phrase pour faire belge ; « huitante » et « natel » à chaque paragraphe pour faire suisse
- **Pourquoi ça se voit :** Le modèle confond variante et caricature ; un lecteur de la région y lit de la moquerie.
- **À la place :** Le standard de la variante (vocabulaire, typographie, formats), sans pittoresque ; les régionalismes de l'auteur restent, aucun n'est ajouté.
- **Exemple :** ✗ (fr-BE) « Venez découvrir notre nouvelle boutique, une fois ! » → ✓ « Venez découvrir notre nouvelle boutique. »

### Belgicismes et helvétismes égarés ou effacés
- **Motif :** fr-BE : « endéans » (dans un délai de), « postposer » (reporter), « farde » (chemise, classeur), « bourgmestre », « échevin », « auditoire » ; fr-CH : « natel », « votation », « place de travail » (emploi), « agender » (fixer une date) ; présents dans un texte fr-FR, ou « corrigés » en français de France dans un texte belge ou suisse
- **Pourquoi ça se voit :** Dans un sens, le texte trahit une source non adaptée ; dans l'autre, la réécriture efface la voix de l'auteur et le vocabulaire institutionnel de son pays.
- **À la place :** Les garder dans leur variante ; dans un texte fr-FR, prendre le terme de France (« dans un délai de », « reporter », « chemise »).
- **Exemple :** ✗ (fr-FR) « Merci de répondre endéans les huit jours. » → ✓ « Merci de répondre dans les huit jours. »
- **Acceptable quand :** le texte nomme une institution belge ou suisse : « bourgmestre » et « votation » n'ont pas d'équivalent exact.
- **Règle du vérificateur :** `fr.variants.be-ch-words`

### Orthographe traditionnelle et rectifiée mélangées
- **Motif :** « événement » et « évènement », « connaître » et « connaitre », « oignon » et « ognon », « week-end » et « weekend » dans le même texte
- **Pourquoi ça se voit :** Les deux orthographes sont admises depuis les rectifications de 1990, mais un auteur en choisit une ; le mélange signale des morceaux d'origines différentes.
- **À la place :** Une seule graphie par mot dans tout le texte, celle de l'auteur ou de la publication.
- **Exemple :** ✗ « L'évènement aura lieu dans la salle des événements. » → ✓ « L'événement aura lieu dans la salle des événements. »
- **Règle du vérificateur :** `fr.variants.spelling-1990`

<a id="formatting"></a>
## Mise en forme

### Gras partout
- **Motif :** plusieurs expressions en gras par paragraphe, un label en gras au début de chaque puce (« **Gain de temps :** … »), des chiffres en gras dans un courriel
- **Pourquoi ça se voit :** Le gras devient un surligneur passé sur tout le texte ; plus rien ne ressort.
- **À la place :** Pas de gras dans un courriel ou un article courant ; dans une page, une seule mise en relief pour ce que le lecteur ne doit pas manquer (une date limite, un avertissement).
- **Exemple :** ✗ « Notre **équipe** vous répond **sous 24 h**, **7 jours sur 7**. » → ✓ « Notre équipe vous répond sous 24 h, 7 jours sur 7. »
- **Acceptable quand :** les noms d'éléments d'interface dans une documentation (« cliquez sur **Enregistrer** »).
- **Règle du vérificateur :** `fr.formatting.bold-sprinkle`

### Puces à émojis et grappes de hashtags
- **Motif :** 🚀 ✅ 💡 👉 🔥 ✨ 📌 en tête de ligne ou de titre, « 👉 Lien en commentaire », une rangée finale de hashtags (#Innovation #Leadership #IA)
- **Pourquoi ça se voit :** Les émojis remplacent la ponctuation et la hiérarchie, et les hashtags génériques n'aident personne à trouver le texte.
- **À la place :** Des tirets ou de la prose ; un ou deux hashtags précis si la plateforme s'en sert ; des émojis seulement si l'auteur en met lui-même.
- **Exemple :** ✗ « ✅ Livraison offerte 🚚 ✅ Retours gratuits 🔁 » → ✓ « Livraison et retours gratuits. »
- **Acceptable quand :** la publication informelle d'un auteur qui écrit avec des émojis.
- **Règle du vérificateur :** `fr.formatting.emoji-bullets`, `fr.formatting.emoji`

### Titres dans un texte court
- **Motif :** « ## Introduction », « ## Contexte », « ## Conclusion » dans un courriel ou une publication de moins de 300 mots ; un titre par paragraphe
- **Pourquoi ça se voit :** Le modèle structure tout comme un rapport ; dans un texte court, les titres coupent la lecture sans aider à s'orienter.
- **À la place :** Aucun intertitre sous quelques centaines de mots ; un objet clair pour un courriel.
- **Exemple :** ✗ un courriel de quatre paragraphes titrés « Contexte », « Proposition », « Prochaines étapes » → ✓ les mêmes paragraphes sans titres, et un objet qui résume la proposition.

### Majuscules à l'anglaise dans les titres
- **Motif :** « Les 5 Meilleures Astuces Pour Bien Dormir », « Guide Complet De La Rénovation », une majuscule à chaque mot d'un titre ou d'un intertitre (repérage : plus de deux mots à majuscule initiale dans un titre, hors noms propres et sigles)
- **Pourquoi ça se voit :** C'est la convention des titres anglais ; en français, seuls le premier mot et les noms propres prennent la majuscule.
- **À la place :** « Les 5 meilleures astuces pour bien dormir ».
- **Exemple :** ✗ « Comment Choisir Son Vélo Électrique » → ✓ « Comment choisir son vélo électrique »
- **Acceptable quand :** les titres d'œuvres, qui suivent leurs propres règles (*Le Petit Prince*), et les noms de marque.
- **Règle du vérificateur :** `fr.formatting.title-case`

### Majuscules aux mois, jours, langues et adjectifs de nationalité
- **Motif :** « le 12 Mars », « Lundi prochain » en milieu de phrase, « en Anglais », « la cuisine Italienne », « les entreprises Françaises »
- **Pourquoi ça se voit :** L'anglais met une majuscule à ces mots, le français non ; l'erreur revient dans les textes traduits ou générés.
- **À la place :** Minuscule pour les mois, les jours, les langues et les adjectifs ; majuscule pour le nom des habitants (« les Belges », « une Québécoise »).
- **Exemple :** ✗ « Réunion le Mardi 3 Février avec nos partenaires Suisses. » → ✓ « Réunion le mardi 3 février avec nos partenaires suisses. »
- **Règle du vérificateur :** `fr.formatting.english-capitals`

### Listes à puces à la place du raisonnement
- **Motif :** un argument découpé en puces de même longueur, chacune ouverte par un label en gras et un deux-points ; des puces qui contiennent des phrases liées par « car » ou « donc »
- **Pourquoi ça se voit :** La liste supprime les liens logiques ; le lecteur reçoit des affirmations juxtaposées au lieu d'un raisonnement.
- **À la place :** Un paragraphe qui relie les idées ; la liste pour une vraie énumération (étapes, pièces, conditions).
- **Exemple :** ✗ « - **Coût :** le loyer baisse. - **Accès :** le tram passe devant. - **Espace :** 40 m² de plus. » → ✓ « Le loyer baisse, on gagne 40 m² et le tram passe devant. »
- **Règle du vérificateur :** `fr.formatting.bold-lead-list`

### Récapitulatif final et titres-formules
- **Motif :** un encadré « En résumé » ou « Ce qu'il faut retenir » qui répète en puces un texte de 400 mots ; « TL;DR » ; titres-formules : « X : le guide complet », « X : tout ce que vous devez savoir », « X : enjeux, défis et perspectives »
- **Pourquoi ça se voit :** Le récapitulatif double un texte que le lecteur vient de finir, et les titres-formules s'appliquent à n'importe quel sujet.
- **À la place :** Supprimer le résumé d'un texte court ; un titre qui dit ce que le texte apprend ou montre.
- **Exemple :** ✗ « Compost en appartement : le guide complet » → ✓ « Faire son compost en appartement »
- **Acceptable quand :** un rapport long, où une synthèse en tête aide le lecteur pressé.
- **Règle du vérificateur :** `fr.formatting.summary-heading`, `fr.formatting.formula-title`
