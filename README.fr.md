[English](README.md) | [简体中文](README.zh-CN.md) | [Español](README.es.md) | [Deutsch](README.de.md) | **Français** | [Italiano](README.it.md) | [Português](README.pt-BR.md)

# plainvoice

Rendez plus humains les textes écrits par une IA, en sept langues : une skill d'agent par langue, qui connaît les tics propres à cette langue, et un vérificateur hors connexion qui les signale, numéro de ligne à l'appui.

[![Licence MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![CI](https://github.com/vladtarrow/plainvoice/actions/workflows/ci.yml/badge.svg)](https://github.com/vladtarrow/plainvoice/actions/workflows/ci.yml)

![Sortie du vérificateur pour un court texte promotionnel écrit par une machine, puis pour sa réécriture](docs/demo.svg)

Sortie réelle du vérificateur pour [docs/demo/before.md](docs/demo/before.md) et [docs/demo/after.md](docs/demo/after.md). La commande `bun run demo` régénère l'image à partir de ces fichiers.

## Démarrage rapide

Ajoutez les skills à votre agent (Claude Code, Codex, Cursor, OpenCode et tout autre agent compatible avec les Agent Skills) :

```bash
npx skills add vladtarrow/plainvoice
```

Il suffit ensuite de demander dans votre langue, par exemple « humanize docs/launch-post.md », « quítale el tono de IA a este correo » ou 帮我把这段话的 AI 味去掉. L'agent choisit la skill qui correspond.

Pour vérifier des fichiers sans passer par un agent (hors connexion, sans clé d'API, avec Node.js 20 ou une version plus récente) :

```bash
npx -y github:vladtarrow/plainvoice check README.md docs/
```

Les commandes sont les mêmes dans Windows PowerShell et dans les shells de macOS ou de Linux.

### Autres façons d'installer

Une seule langue, par exemple le français :

```bash
npx skills add vladtarrow/plainvoice --skill plainvoice-fr
```

Sous forme de plugin Claude Code, avec les sept skills :

```text
/plugin marketplace add vladtarrow/plainvoice
/plugin install plainvoice@plainvoice
```

## Fonctionnalités

- Sept skills, chacune écrite dans sa propre langue : anglais, chinois, espagnol, allemand, français, italien et portugais. Aucune n'est la traduction d'une liste anglaise. Les calques en espagnol, l'espace avant `; : ! ?` en français, les „Anführungszeichen“ de l'allemand, la ponctuation chinoise pleine chasse et le 翻译腔 ont chacun leurs propres entrées.
- Variantes régionales : en-US et en-GB, es-ES et es-419, pt-BR et pt-PT, de-DE, de-AT et de-CH, fr-FR, fr-BE, fr-CH et fr-CA, it-IT et it-CH, zh-CN, zh-TW et zh-HK. Les skills couvrent l'orthographe, le vocabulaire, les guillemets et la façon de s'adresser au lecteur, et s'en tiennent à une seule variante par texte ; le vérificateur signale les mélanges.
- Le sens ne change pas. Toutes les skills suivent les mêmes règles : conserver tous les chiffres, noms, dates, citations et liens ; n'ajouter ni fait ni anecdote ; garder le même degré de prudence ; respecter les particularités de l'auteur et sa façon de s'adresser au lecteur ; ne pas remplacer un tic par un autre.
- Neuf exemples avant/après inédits par langue : le début d'un article de blog, le texte d'une page de présentation, un e-mail professionnel, une publication façon LinkedIn, un paragraphe de README, une réponse du support client, la synthèse d'un rapport, une tribune et une paire déclinée en deux variantes régionales.
- Un vérificateur hors connexion qui signale chaque tic avec sa ligne et sa colonne, attribue une note de 0 à 100, affiche ses résultats en texte, en JSON ou sous forme d'annotations GitHub, et peut faire échouer un job de CI avec `--fail-under`. Il n'a besoin ni de modèle, ni de réseau, ni de dépendances d'exécution. Chaque skill en contient une copie, ce qui permet à l'agent de mesurer un brouillon avant et après la réécriture.
- Prise en charge du Markdown : le vérificateur ignore le code, le front matter, les URL, les cibles des liens et le HTML, ainsi que tout ce qui se trouve entre `<!-- plainvoice-disable -->` et `<!-- plainvoice-enable -->`.

## Fonctionnement

### Les skills

Chaque skill comprend trois fichiers. `SKILL.md` contient la marche à suivre (déterminer pour qui le texte est écrit et dans quelle variante ; repérer les tics ; réécrire par passes successives ; comparer les faits ; vérifier de nouveau), les règles qui préservent le sens et la voix de l'auteur, et une courte liste de contrôle. `tells.md` est le catalogue complet, en huit sections : formules toutes faites, structures de phrase, rythme, ponctuation, registre, guillemets, variantes régionales et mise en forme. `examples.md` réunit les paires avant/après. L'agent ne lit les deux longs fichiers qu'en cas de besoin, si bien qu'une skill occupe peu de place dans le contexte tant qu'elle ne sert pas.

Si vous donnez à l'agent un échantillon de vos propres textes, les skills lui demandent d'en imiter le style : longueur des phrases, choix des mots, ponctuation.

### Le vérificateur

1. Il lit le fichier et masque tout ce qui n'est pas de la prose (code, front matter, URL, HTML), sans toucher aux numéros de ligne.
2. Il cherche les motifs propres à la langue (formules toutes faites, calques, habitudes de ponctuation) et applique ses règles de mélange, qui repèrent deux conventions dans un même texte : orthographe américaine et britannique, `tú` et `usted`, `« »` et `" "`, caractères simplifiés et traditionnels.
3. Il effectue des vérifications sur l'ensemble du document : phrases de longueur presque identique dans un même paragraphe, débuts de phrase répétés, enchaînements de connecteurs, excès de tirets ou de points d'exclamation, gras éparpillé dans le texte, emojis en guise de puces et titres avec une majuscule à chaque mot, à l'anglaise, dans les langues où cet usage est étranger.
4. Il calcule la note du texte : `100 × e^(−d/8)`, où `d` est le nombre pondéré de signalements pour 100 mots. Chaque règle compte au plus trois fois, davantage dans les textes longs. 100 signifie que rien n'a été relevé ; en dessous de 40, le texte sent la machine.

La langue est détectée fichier par fichier, d'après les mots courants et l'orthographe. Les options `--lang` et `--variant` prennent le pas sur cette détection.

```text
plainvoice check <file|dir|glob|-> [--lang en|zh|es|de|fr|it|pt|auto] [--variant es-419]
                 [--format text|json|github] [--fail-under 80] [--min-weight 2]
plainvoice rules --lang de
```

Pour vérifier les pull requests, ajoutez une étape à un workflow GitHub Actions :

```yaml
- run: npx -y github:vladtarrow/plainvoice check docs/ --format github --fail-under 70
```

Ou utilisez l’Action, qui signale les mêmes points dans la pull request :

```yaml
- uses: vladtarrow/plainvoice@v0.1.1
  with:
    paths: docs/ README.md
    min-score: 70
```

## Comparaison

| | plainvoice | [blader/humanizer](https://github.com/blader/humanizer) | [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | [hardikpandya/stop-slop](https://github.com/hardikpandya/stop-slop) | [petergyang/no-ai-slop](https://github.com/petergyang/no-ai-slop) | [yanstd888/humanizer-lint](https://github.com/yanstd888/humanizer-lint) |
|---|---|---|---|---|---|---|
| Type | 7 skills et un vérificateur | skill | skill | skill | skill | linter et skill |
| Langues | en, zh, es, de, fr, it, pt, chacune rédigée directement dans sa langue | anglais | chinois | anglais | anglais | listes de mots pour en, id, es, ms, fr, de, pt, zh |
| Variantes régionales | oui | non précisé | non précisé | non précisé | non précisé | non précisé |
| Vérificateur hors connexion | oui, avec numéros de ligne et note ; également inclus dans chaque skill | non | non | non | non | oui, avec numéros de ligne et note |
| Licence | MIT | MIT | MIT | MIT | MIT | MIT |
| Étoiles au 2026-11-30 | nouveau | 75,062 | 24,037 | 19,314 | 13,889 | 117 |

Si vous écrivez dans une seule langue, une skill spécialisée peut vous convenir : [marmbiz/humanizer-de](https://github.com/marmbiz/humanizer-de) (allemand, avec des scripts d'audit Python facultatifs), [carlosafjr-dev/humanizer-br](https://github.com/carlosafjr-dev/humanizer-br) (portugais du Brésil), [ilyautov/humanizer-ru](https://github.com/ilyautov/humanizer-ru) (russe), [gonta223/humanizer-ja](https://github.com/gonta223/humanizer-ja) (japonais) et [IsaacEryn/humanizer-ko](https://github.com/IsaacEryn/humanizer-ko) (coréen).

## Questions fréquentes

**Est-ce que plainvoice permet de déjouer les détecteurs d'IA ?** Non. Ce n'est pas son but, et nous ne le testons pas sur des détecteurs : les skills retravaillent le texte pour des lecteurs humains et suppriment les habitudes que ces lecteurs remarquent et qui finissent par les lasser. Si votre école ou votre employeur vous demande de déclarer l'aide d'une IA, déclarez-la.

**Le vérificateur est-il un détecteur d'IA ?** Non. Il compte des habitudes d'écriture, et il arrive aussi aux humains d'écrire « en conclusion ». Une occurrence isolée ne veut pas dire grand-chose ; une accumulation en dit plus, c'est pourquoi la note dépend de la densité.

**Et la confidentialité ?** Le vérificateur tourne sur votre machine, ne lit que les fichiers que vous lui indiquez et ne fait aucun appel réseau. Quand votre agent se sert d'une skill, le texte est envoyé au fournisseur du modèle qu'il utilise déjà, comme pour n'importe quelle requête. Voir [SECURITY.md](SECURITY.md).

**Quelles sont les limites ?** Le vérificateur repose sur des motifs et des comptages, pas sur la compréhension du texte. Il signale parfois des passages tout à fait corrects (dialogues, poésie, citations, « robuste » dans un article de statistique) et passe à côté des tics qu'on ne repère qu'en saisissant le sens, comme une statistique inventée ou un paragraphe qui ne dit rien. Les textes de moins de 60 mots sont notés comme s'ils en comptaient 60. En chinois, la longueur se compte en équivalents-mots de 1,6 caractère.

**Comment désactiver une règle ?** Encadrez un passage par `<!-- plainvoice-disable -->` et `<!-- plainvoice-enable -->`, placez `<!-- plainvoice-disable-next-line -->` au-dessus d'une ligne, ou masquez les signalements de faible poids avec `--min-weight 2`.

**Pourquoi sept skills plutôt qu'une seule ?** Un agent ne charge que la skill de la langue concernée, et chaque skill peut être écrite par et pour des locuteurs de cette langue.

**Est-ce compatible avec Windows ?** Oui. La CI s'exécute sous Windows, Linux et macOS. Le vérificateur interprète lui-même `*` et `**`, car PowerShell les transmet tels quels au programme.

## Contribuer

Les corrections de locuteurs natifs sont les plus utiles : un tic qui nous a échappé, un faux positif, un exemple qui ne sonne pas juste. Voir [CONTRIBUTING.md](CONTRIBUTING.md) et, pour ajouter une langue, [docs/adding-a-language.md](docs/adding-a-language.md).

## Licence

[MIT](LICENSE), © 2026 Vladyslav Tarasenko.

## Remerciements

- [blader/humanizer](https://github.com/blader/humanizer), de Siqi Chen (MIT), nous a donné l'idée d'une skill d'agent qui gomme les signes de l'écriture par IA. plainvoice ne lui emprunte aucun texte ; chaque catalogue a été écrit de zéro, dans sa propre langue.
- humanizer s'appuie sur la page [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) de Wikipédia en anglais, tenue à jour par le WikiProject AI Cleanup.
- [yanstd888/humanizer-lint](https://github.com/yanstd888/humanizer-lint) est un linter hors connexion du même genre, qui mérite un coup d'œil.
