[English](README.md) | [简体中文](README.zh-CN.md) | **Español** | [Deutsch](README.de.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Português](README.pt-BR.md)

# plainvoice

Haz que el texto escrito por IA suene humano en siete idiomas: una skill para agentes por idioma, que conoce los tics que delatan a la IA en esa lengua, y un verificador que funciona sin conexión y te dice en qué línea aparece cada uno.

[![Licencia: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![CI](https://github.com/vladtarrow/plainvoice/actions/workflows/ci.yml/badge.svg)](https://github.com/vladtarrow/plainvoice/actions/workflows/ci.yml)

![Salida del verificador para un texto promocional escrito por una máquina y para su versión reescrita](docs/demo.svg)

Salida real del verificador al analizar [docs/demo/before.md](docs/demo/before.md) y [docs/demo/after.md](docs/demo/after.md). La imagen se regenera a partir de esos archivos con `bun run demo`.

## Inicio rápido

Añade las skills a tu agente (Claude Code, Codex, Cursor, OpenCode y otros agentes compatibles con Agent Skills):

```bash
npx skills add vladtarrow/plainvoice
```

Después, pídeselo en tu idioma, por ejemplo «humanize docs/launch-post.md», «quítale el tono de IA a este correo» o 帮我把这段话的 AI 味去掉. El agente elige la skill que corresponde.

Para revisar archivos sin agente (sin conexión ni clave de API, con Node.js 20 o posterior):

```bash
npx -y github:vladtarrow/plainvoice check README.md docs/
```

Los comandos son los mismos en Windows PowerShell y en las terminales de macOS o Linux.

### Otras formas de instalarlo

Un solo idioma, por ejemplo el francés:

```bash
npx skills add vladtarrow/plainvoice --skill plainvoice-fr
```

Como plugin de Claude Code, con las siete skills:

```text
/plugin marketplace add vladtarrow/plainvoice
/plugin install plainvoice@plainvoice
```

## Características

- Siete skills, cada una escrita en su propio idioma: inglés, chino, español, alemán, francés, italiano y portugués. Ninguna es la traducción de una lista en inglés. Los calcos en español, el espacio que el francés pone antes de `; : ! ?`, las „Anführungszeichen“ alemanas, la puntuación de ancho completo del chino y el 翻译腔 tienen sus propias entradas.
- Variantes regionales: en-US y en-GB, es-ES y es-419, pt-BR y pt-PT, de-DE, de-AT y de-CH, fr-FR, fr-BE, fr-CH y fr-CA, it-IT e it-CH, zh-CN, zh-TW y zh-HK. Las skills tienen en cuenta la ortografía, el vocabulario, las comillas y las formas de tratamiento, y mantienen cada texto en una sola variante; el verificador señala las mezclas.
- El sentido no cambia. Todas las skills siguen las mismas reglas: conservar cada cifra, nombre, fecha, cita y enlace; no añadir datos ni anécdotas; mantener el grado de cautela de cada afirmación; respetar la forma de tratamiento del autor y sus manías; no cambiar un tic por otro.
- Nueve ejemplos de antes y después por idioma, escritos desde cero: el comienzo de una entrada de blog, el texto de una landing page, un correo de trabajo, una publicación al estilo de LinkedIn, un párrafo de un README, una respuesta de soporte, el resumen de un informe, un artículo de opinión y un ejemplo en dos variantes regionales.
- Un verificador sin conexión que indica la línea y la columna de cada aviso, da una puntuación de 0 a 100, presenta los resultados como texto, JSON o anotaciones de GitHub y puede hacer fallar un trabajo de CI con `--fail-under`. No necesita ningún modelo ni acceso a la red, y no tiene dependencias en tiempo de ejecución. Cada skill lleva su propia copia, así que el agente puede medir un borrador antes y después de reescribirlo.
- Compatibilidad con Markdown: el verificador ignora el código, el front matter, las URL, los destinos de los enlaces y el HTML, además de todo lo que haya entre `<!-- plainvoice-disable -->` y `<!-- plainvoice-enable -->`.

## Cómo funciona

### Las skills

Cada skill tiene tres archivos. `SKILL.md` contiene el flujo de trabajo (averiguar a quién se dirige el texto y en qué variante; marcar los tics; reescribir en varias pasadas; cotejar los datos; volver a revisar), las reglas para conservar el sentido y la voz, y una lista de comprobación breve. `tells.md` es el catálogo completo, en ocho secciones: frases hechas, estructuras de frase, ritmo, puntuación, registro, comillas, variantes regionales y formato. `examples.md` reúne los pares de antes y después. El agente solo lee los dos archivos largos cuando los necesita; por eso una skill apenas ocupa contexto hasta que se usa.

Si le das al agente un texto tuyo como muestra, las skills le piden que imite cómo suena: la longitud de las frases, la elección de palabras, la puntuación.

### El verificador

1. Lee el archivo y deja en blanco todo lo que no es prosa (código, front matter, URL, HTML), sin alterar los números de línea.
2. Aplica las reglas de patrones del idioma (frases hechas, calcos, hábitos de puntuación) y sus reglas de mezcla, que detectan dos convenciones en un mismo texto: ortografía estadounidense y británica, `tú` y `usted`, `« »` y `" "`, caracteres simplificados y tradicionales.
3. Revisa el documento en conjunto: frases de longitud casi idéntica en un mismo párrafo, frases que empiezan siempre igual, cadenas de conectores, exceso de rayas o de signos de exclamación, negritas salpicadas por el texto, viñetas con emojis y títulos con mayúscula en cada palabra, al estilo inglés, en idiomas donde eso resulta ajeno.
4. Puntúa el texto: `100 × e^(−d/8)`, donde `d` es el número ponderado de avisos por cada 100 palabras. Cada regla cuenta como máximo tres veces, o más en textos largos. Un 100 significa que no hay ningún aviso; por debajo de 40, el texto parece escrito por una máquina.

El idioma se detecta en cada archivo a partir de las palabras más comunes y la ortografía. `--lang` y `--variant` tienen prioridad sobre esa detección.

```text
plainvoice check <file|dir|glob|-> [--lang en|zh|es|de|fr|it|pt|auto] [--variant es-419]
                 [--format text|json|github] [--fail-under 80] [--min-weight 2]
plainvoice rules --lang de
```

Para revisar las pull requests, añade un paso a un flujo de trabajo de GitHub Actions:

```yaml
- run: npx -y github:vladtarrow/plainvoice check docs/ --format github --fail-under 70
```

O usa la Action, que marca los mismos hallazgos en el pull request:

```yaml
- uses: vladtarrow/plainvoice@v0.1.1
  with:
    paths: docs/ README.md
    min-score: 70
```

## Comparación

| | plainvoice | [blader/humanizer](https://github.com/blader/humanizer) | [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | [hardikpandya/stop-slop](https://github.com/hardikpandya/stop-slop) | [petergyang/no-ai-slop](https://github.com/petergyang/no-ai-slop) | [yanstd888/humanizer-lint](https://github.com/yanstd888/humanizer-lint) |
|---|---|---|---|---|---|---|
| Qué es | 7 skills y un verificador | skill | skill | skill | skill | linter y skill |
| Idiomas | en, zh, es, de, fr, it, pt, escritos directamente en cada idioma | inglés | chino | inglés | inglés | listas de palabras para en, id, es, ms, fr, de, pt, zh |
| Variantes regionales | sí | no se indica | no se indica | no se indica | no se indica | no se indica |
| Verificador sin conexión | sí, con números de línea y puntuación; también dentro de cada skill | no | no | no | no | sí, con números de línea y puntuación |
| Licencia | MIT | MIT | MIT | MIT | MIT | MIT |
| Estrellas el 2026-11-30 | nuevo | 75,062 | 24,037 | 19,314 | 13,889 | 117 |

Si solo escribes en un idioma, puede que te convenga una skill específica: [marmbiz/humanizer-de](https://github.com/marmbiz/humanizer-de) (alemán, con scripts opcionales de auditoría en Python), [carlosafjr-dev/humanizer-br](https://github.com/carlosafjr-dev/humanizer-br) (portugués de Brasil), [ilyautov/humanizer-ru](https://github.com/ilyautov/humanizer-ru) (ruso), [gonta223/humanizer-ja](https://github.com/gonta223/humanizer-ja) (japonés) e [IsaacEryn/humanizer-ko](https://github.com/IsaacEryn/humanizer-ko) (coreano).

## Preguntas frecuentes

**¿Sirve para burlar los detectores de IA?** No. No está pensado para eso y no lo probamos con detectores: las skills corrigen el texto pensando en lectores humanos y eliminan los hábitos que esos lectores notan y de los que acaban cansándose. Si en clase o en el trabajo te piden que declares el uso de IA, decláralo.

**¿El verificador es un detector de IA?** No. Cuenta hábitos de escritura, y la gente también escribe «en conclusión». Una coincidencia aislada dice poco; varias juntas dicen más, y por eso la puntuación depende de la densidad.

**¿Y la privacidad?** El verificador se ejecuta en tu equipo, solo lee los archivos que le pasas y no hace ninguna llamada de red. Cuando tu agente usa una skill, el texto llega al proveedor de modelos con el que ya trabaja, como cualquier otro prompt. Tienes más detalles en [SECURITY.md](SECURITY.md).

**¿Qué límites tiene?** El verificador se basa en patrones y recuentos; no entiende el texto. Marca algunos textos que están bien (diálogos, poesía, citas textuales, «robusto» en un artículo de estadística) y se le escapan los tics que exigen entender el sentido, como una estadística inventada o un párrafo que no dice nada. Los textos de menos de 60 palabras se puntúan como si tuvieran 60. En chino, la longitud se mide contando una palabra por cada 1.6 caracteres.

**¿Cómo silencio una regla?** Encierra un fragmento entre `<!-- plainvoice-disable -->` y `<!-- plainvoice-enable -->`, pon `<!-- plainvoice-disable-next-line -->` encima de una línea u oculta los avisos de poco peso con `--min-weight 2`.

**¿Por qué siete skills y no una?** El agente solo carga la skill del idioma que necesita en ese momento, y cada una puede estar escrita por y para hablantes de esa lengua.

**¿Funciona en Windows?** Sí. La CI se ejecuta en Windows, Linux y macOS, y el verificador expande `*` y `**` por su cuenta, porque PowerShell deja esa tarea al programa.

## Contribuir

Lo que más ayuda son las correcciones de hablantes nativos: un tic que falta en el catálogo, un falso positivo, un ejemplo que no suena natural. Consulta [CONTRIBUTING.md](CONTRIBUTING.md) y, si quieres añadir un idioma, [docs/adding-a-language.md](docs/adding-a-language.md).

## Licencia

[MIT](LICENSE), © 2026 Vladyslav Tarasenko.

## Créditos

- [blader/humanizer](https://github.com/blader/humanizer), de Siqi Chen (MIT), nos dio la idea de una skill para agentes que borra de un texto las huellas de la IA. plainvoice no copia nada de su texto; cada catálogo de este proyecto está escrito desde cero en su propio idioma.
- humanizer se basa en la página [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) de Wikipedia, que mantiene el WikiProject AI Cleanup.
- [yanstd888/humanizer-lint](https://github.com/yanstd888/humanizer-lint) es un linter parecido que también funciona sin conexión, y vale la pena echarle un vistazo.
