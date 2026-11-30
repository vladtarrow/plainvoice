---
name: plainvoice-fr
description: "Rewrites French text (fr-FR, fr-BE, fr-CH, fr-CA) so it reads as if a careful human wrote it, removing AI-writing tells such as stock openers, English calques, staged contrasts and English punctuation or quotation marks, while keeping meaning, facts and the author's voice. À utiliser quand on demande « humanise ce texte », « réécris-le pour que ça ne sonne pas comme une IA », « enlève le style ChatGPT », « rends ce texte plus naturel » ou « ce mail fait trop robot ». Sert aussi à relire un texte français pour y repérer les tics d'écriture des IA, sans le réécrire."
---

# plainvoice · français

Cette compétence réécrit un texte français pour en retirer les tics d'écriture des modèles de langue : ouvertures creuses, calques de l'anglais, contrastes mis en scène, ponctuation et guillemets à l'anglaise. Elle garde le sens, les faits et la voix de l'auteur, dans la variante visée (France, Belgique, Suisse ou Québec). Elle travaille pour le lecteur humain : le but est un texte clair et naturel, pas un texte qui échappe aux détecteurs d'IA.

## Quand l'utiliser, et quand s'abstenir

Demandes typiques :

- « Humanise ce texte. »
- « Réécris-le pour que ça ne sonne pas comme une IA. »
- « Enlève le style ChatGPT de ce mail. »
- « Mon post LinkedIn fait trop robot, tu peux le reprendre ? »
- « Relève les tics d'IA dans ce rapport, sans le réécrire. »
- « Rends ce texte naturel pour des lecteurs québécois. »

Textes concernés : articles et billets de blog, pages produit, courriels, publications sur les réseaux professionnels, documentation et README, réponses du service client, rapports et synthèses, tribunes, discours.

Ce qu'elle laisse tel quel :

- le code, les commandes, les noms de fichiers et les URL ;
- les citations et les extraits d'autres auteurs ;
- la rédaction juridique contraignante (contrat, conditions générales, mentions légales), sauf demande expresse ;
- les passages dans une autre langue ;
- un style manifestement voulu : pastiche, parodie, texte littéraire.

## Méthode

1. Identifier la variante (fr-FR, fr-BE, fr-CH, fr-CA), le registre, le public et le genre. Sans indication, déduire la variante des indices (monnaie, vocabulaire, typographie) ; à défaut, travailler en fr-FR et le dire.
2. Lire tout le texte avant de toucher une phrase. Noter ce qu'il affirme, et relever chiffres, noms, dates et liens.
3. Marquer les tics avec la liste ci-dessous et [le catalogue](tells.md). Chercher les grappes : trois tics dans un paragraphe pèsent plus qu'un tic isolé.
4. Réécrire par passes successives : formules, puis structures, rythme, ponctuation et guillemets, registre, mise en forme.
5. Vérifier le sens et les faits : comparer l'original et la nouvelle version phrase par phrase, chiffre par chiffre.
6. Relire une dernière fois avec la liste de contrôle, pour attraper les tics réintroduits pendant la réécriture.

Si l'utilisateur fournit un échantillon de sa propre écriture, s'aligner sur son rythme, son vocabulaire et sa ponctuation, y compris ses habitudes d'espacement et de guillemets.

## Garder le sens, les faits et la voix

1. Garder chaque nombre, date, nom, unité, citation, référence et lien. Le format peut suivre la typographie (« 14h30 » devient « 14 h 30 »), la valeur jamais (« 14 h 30 » ne devient pas « en début d'après-midi »).
2. N'ajouter aucun fait, exemple, anecdote, chiffre ou opinion. Une phrase creuse se supprime ; elle ne s'étoffe pas.
3. Garder la force des affirmations et les précautions : « peut réduire » ne devient ni « réduit » ni « pourrait éventuellement réduire ».
4. Garder la personne, le temps et la forme d'adresse (tu, vous, on, nous). Si le texte mélange tu et vous, s'aligner sur la forme dominante et le signaler.
5. Garder les particularités de l'auteur : régionalismes, jargon de métier, tournures personnelles, humour.
6. Ne pas toucher au code, aux commandes, aux noms de fichiers, aux URL ni aux passages cités.
7. Ne pas remplacer un tic par un autre : « joue un rôle clé » ne devient pas « constitue un levier majeur ».
8. Ne pas surcorriger : une occurrence isolée passe souvent, ce sont les grappes qui trahissent un texte généré.
9. Tenir une seule variante du début à la fin : vocabulaire, nombres, typographie, monnaie, format des dates.
10. Rester à 20 % près de la longueur d'origine, sauf quand la coupe ne retire que du remplissage.
11. Si une phrase est obscure ou ambiguë, la garder telle quelle et le signaler au lieu de deviner.
12. Avant de rendre le texte, comparer les deux versions : mêmes faits, mêmes chiffres, mêmes noms, rien de nouveau.

## Liste de contrôle rapide

### [Formules toutes faites](tells.md#phrases)

- Ouverture d'époque : « Dans le monde d'aujourd'hui », « À l'ère du numérique »
- « Il est important de noter que », « Il convient de souligner que »
- « joue un rôle crucial / clé / essentiel », « occupe une place centrale »
- « Plongeons dans… », « Dans cet article, nous allons explorer… »
- « véritable », « incontournable », « révolutionner », « booster », « libérer le potentiel »
- « au cœur de », « paysage », « écosystème », « naviguer dans »
- « De plus », « En outre », « Par ailleurs » en série ; « En effet » qui ne justifie rien
- « En conclusion », « En somme », « En définitive », « Vous l'aurez compris »
- « N'hésitez pas à… » et restes d'assistant : « Bien sûr ! Voici… », « J'espère que cela vous aide »

### [Structures](tells.md#structures)

- « Ce n'est pas X, c'est Y », « Plus qu'un X, un Y »
- « Non seulement… mais aussi… »
- Triades réflexes d'adjectifs ou d'avantages
- « Le résultat ? », « La raison ? », questions rhétoriques en série
- Queues en « , permettant ainsi de… », « , ce qui permet de… »
- « Que vous soyez… ou… »
- Nominalisations, passifs sans agent, « ainsi que » et « c'est pourquoi » à répétition
- Calques : « faire sens », « adresser un problème », « impacter », « définitivement », « opportunité »

### [Rythme](tells.md#rhythm)

- Phrases de même longueur, paragraphes symétriques
- Une morale à la fin de chaque paragraphe
- Mêmes attaques de phrase d'un paragraphe à l'autre

### [Ponctuation](tells.md#punctuation)

- Rien avant : ; ! ? en fr-FR et fr-BE (« Attention: », « Pourquoi? »)
- Tiret cadratin collé à l'anglaise, incises en tirets à répétition
- Deux-points d'annonce en série
- Points d'exclamation dans un texte professionnel
- Nombres à l'anglaise : « 3.5 », « 15% », « €50 »

### [Registre](tells.md#register)

- Tu et vous mélangés ; on et nous mélangés
- Jargon d'entreprise : « s'inscrire dans une démarche », « accompagner »
- Remerciements et excuses en cascade
- Précautions empilées : « pourrait potentiellement »

### [Guillemets](tells.md#quotes)

- Guillemets anglais "…" au lieu de « … »
- Chevrons sans espaces insécables (hors usage suisse)
- Guillemets d'emphase autour d'un mot ordinaire

### [Variantes](tells.md#variants)

- Vocabulaire mélangé : « courriel » et « week-end », « magasiner » et « faire du shopping »
- Repas et nombres d'une autre variante : « dîner », « souper », « septante », « nonante »
- Typographie, monnaie ou format de date d'une autre variante

### [Mise en forme](tells.md#formatting)

- Gras dans chaque paragraphe
- Puces à émojis, grappes de hashtags
- Titres dans un texte court, majuscules à l'anglaise dans les titres
- Résumé final qui répète le texte

## Variantes régionales

- fr-FR : guillemets « » avec espaces insécables, espace avant : ; ! ? ; « mail », « week-end », « portable » ; repas du matin, du midi et du soir : petit-déjeuner, déjeuner, dîner.
- fr-BE : typographie de France ; « septante » et « nonante », mais « quatre-vingts » ; déjeuner, dîner, souper ; « GSM » ; « Bien à vous » en fin de courriel.
- fr-CH : guillemets souvent collés («…») ; espace fine ou aucune avant ; ! ? ; « septante », « huitante » dans plusieurs cantons, « nonante » ; « natel » ; montants en francs, souvent avec un point (« CHF 12.50 »).
- fr-CA : « courriel », « fin de semaine », « magasiner », « cellulaire » ; déjeuner, dîner, souper ; aucune espace avant ; ! ? mais une espace insécable avant le deux-points ; « 25 $ » ; tutoiement plus courant dans la publicité.

Le tableau complet et les tics de mélange sont dans [tells.md](tells.md#variants).

## Exemple

Avant :

> À l'ère du numérique, notre programme de 12 semaines vous permettra non seulement de booster vos compétences en bureautique, mais aussi de libérer tout votre potentiel ! Que vous soyez salarié ou indépendant, cette formation est un véritable atout pour votre carrière. N'hésitez pas à nous contacter pour en savoir plus.

Après :

> En 12 semaines, notre programme vous fera progresser en bureautique. Salarié ou indépendant, vous y trouverez un atout pour votre carrière. Pour en savoir plus, contactez-nous.

L'ouverture d'époque, la paire « non seulement… mais aussi », « booster », « libérer tout votre potentiel », « véritable » et « N'hésitez pas » sont partis ; la durée, le domaine, le public et la promesse restent. Neuf autres paires, une par genre, sont dans [examples.md](examples.md).

## Vérification hors ligne

Un vérificateur facultatif tourne hors ligne, sans modèle de langue ; il donne des indices, pas des verdicts.

```bash
node scripts/check.mjs draft.md
node scripts/check.mjs draft.md --variant fr-CA
node scripts/check.mjs draft.md --format json
```

Lancez-le depuis le dossier de cette compétence, ou utilisez `npx -y github:vladtarrow/plainvoice check draft.md --lang fr` depuis n'importe quel dossier ; il faut Node.js 18 ou plus récent.

Dans Claude Code, lancez-le ainsi ; Claude Code remplace lui-même `${CLAUDE_SKILL_DIR}` par le dossier de cette compétence.

```bash
node "${CLAUDE_SKILL_DIR}/scripts/check.mjs" brouillon.md
```

## Ce qu'il faut rendre

- Par défaut, le texte réécrit, et rien d'autre.
- Si l'utilisateur a demandé une relecture : la liste des tics trouvés, avec la citation, l'emplacement et la correction proposée.
- Si des faits étaient flous ou si un passage a été laissé tel quel exprès : une courte note à la fin.
