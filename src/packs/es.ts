import { atStart, words } from '../text';
import type { LanguagePack } from '../types';

/**
 * Spanish. Catalogue: skills/plainvoice-es/tells.md.
 * Weights: 3 = near-certain machine habit, 2 = clear tell, 1 = weak alone (often with minCount).
 */

const AMERICAS = ['es-419', 'es-MX', 'es-AR', 'es-CO', 'es-CL', 'es-PE', 'es-US'];
const MONTHS = 'Enero|Febrero|Marzo|Abril|Mayo|Junio|Julio|Agosto|Septiembre|Setiembre|Octubre|Noviembre|Diciembre';
const DAYS = 'Lunes|Martes|Miércoles|Jueves|Viernes|Sábado|Domingo';
const LANGS = 'Español|Inglés|Francés|Portugués|Alemán|Italiano|Catalán|Gallego|Euskera|Chino|Japonés';
const NL = '(?![\\p{L}])';

/** «juega un papel crucial» and its relatives, built from verbs × nouns × adjectives. */
const ROLE = (() => {
  const verbs = ['juega', 'juegan', 'jugar', 'jugando', 'desempeña', 'desempeñan', 'desempeñar', 'cumple', 'cumplen'];
  const nouns = ['papel', 'rol'];
  const adjs = ['crucial', 'fundamental', 'clave', 'esencial', 'vital', 'importante', 'decisivo', 'central', 'primordial', 'determinante'];
  const out: string[] = [];
  for (const v of verbs) for (const n of nouns) for (const a of adjs) out.push(`${v} un ${n} ${a}`, `${v} un ${a} ${n}`);
  return out;
})();

const es: LanguagePack = {
  code: 'es',
  name: 'Español',
  englishName: 'Spanish',
  variants: ['es-ES', 'es-419', 'es-MX', 'es-AR', 'es-CO', 'es-CL', 'es-PE', 'es-US'],
  units: 'words',
  abbreviations: [
    'sr', 'sra', 'srta', 'sres', 'sras', 'ud', 'uds', 'vd', 'vds', 'ej', 'pág', 'págs', 'núm', 'nro', 'dr', 'dra', 'lic', 'ing', 'arq',
    'prof', 'profa', 'etc', 'aprox', 'av', 'avda', 'tel', 'máx', 'mín', 'cap', 'vol', 'dpto', 'depto', 'admón', 'cía', 'gral', 'ee', 'uu',
  ],
  detect: {
    stopwords: ['el', 'la', 'los', 'las', 'del', 'que', 'y', 'en', 'un', 'una', 'por', 'con', 'para', 'es', 'se', 'no', 'su', 'al', 'lo', 'como', 'más', 'pero', 'sus', 'le', 'ya', 'este', 'esta', 'también', 'muy', 'sin', 'sobre', 'hay', 'donde', 'cuando', 'porque', 'está', 'son', 'ser', 'tiene', 'pueden'],
    hints: /[ñ¿¡]|ción|ciones/u,
  },
  rules: [
    // ── phrases ──────────────────────────────────────────────────────────────
    {
      id: 'es.phrases.era-opener',
      category: 'phrases',
      weight: 3,
      message: 'Arranque de época que no dice nada («{match}»); empieza por el hecho o la tesis.',
      patterns: [
        words([
          'en el mundo actual', 'en la era digital', 'en la era de la información', 'en un mundo cada vez más', 'en el vertiginoso mundo de',
          'en el dinámico mundo de', 'en el cambiante mundo de', 'en los tiempos que corren', 'hoy más que nunca', 'no es ningún secreto que',
          'en el contexto actual de', 'en la sociedad actual', 'en el panorama actual', 'vivimos en una época en la que',
        ]),
      ],
    },
    {
      id: 'es.phrases.importance-announcement',
      category: 'phrases',
      weight: 3,
      message: '«{match}» anuncia que algo importa en vez de decirlo; quita el marco y di el hecho.',
      patterns: [
        words([
          'es importante destacar', 'es importante señalar', 'es importante tener en cuenta', 'es importante mencionar', 'es importante recordar',
          'es importante resaltar', 'es importante subrayar', 'cabe destacar', 'cabe mencionar', 'cabe señalar', 'cabe resaltar', 'cabe subrayar',
          'vale la pena mencionar', 'vale la pena destacar', 'vale la pena señalar', 'es fundamental entender', 'es crucial entender',
          'es esencial entender', 'no hay que olvidar que', 'conviene subrayar que',
        ]),
      ],
    },
    {
      id: 'es.phrases.crucial-role',
      category: 'phrases',
      weight: 3,
      message: '«{match}» atribuye importancia sin decir qué hace la cosa; nombra su función concreta.',
      patterns: [words([...ROLE, 'es una pieza clave', 'son una pieza clave', 'la piedra angular de', 'se ha convertido en un pilar'])],
    },
    {
      id: 'es.phrases.filler-certainty',
      category: 'phrases',
      weight: 2,
      message: 'Refuerzo de certeza innecesario («{match}»); quítalo y deja que el dato sostenga la frase.',
      patterns: [words(['sin lugar a dudas', 'sin lugar a duda', 'sin duda alguna', 'indudablemente', 'no cabe duda de que', 'es innegable que'])],
    },
    {
      id: 'es.phrases.wrap-up',
      category: 'phrases',
      weight: 2,
      message: 'Cierre de recapitulación («{match}»); termina con la última idea nueva o con lo que hay que hacer.',
      patterns: [
        words(['en definitiva', 'en resumen', 'en conclusión', 'en síntesis', 'para concluir', 'en última instancia', 'en pocas palabras', 'al final del día', 'resumiendo'], { start: true }),
      ],
    },
    {
      id: 'es.phrases.immersion',
      category: 'phrases',
      weight: 3,
      message: 'Metáfora de exploración para cualquier tema («{match}»); usa el verbo literal: explicar, ver, aprender.',
      patterns: [
        words([
          'sumergirnos en', 'sumergirse en', 'sumérgete en', 'nos sumergimos en', 'sumerjámonos en', 'adentrarnos en', 'adentrémonos en', 'adéntrate en',
          'nos adentramos en', 'zambullirnos en', 'el fascinante mundo de', 'explorar el mundo de', 'descubre los secretos de', 'descubrir los secretos de',
          'emprender un viaje', 'emprende un viaje', 'navegar por las complejidades', 'navegar las complejidades',
        ]),
      ],
    },
    {
      id: 'es.phrases.unlock-potential',
      category: 'phrases',
      weight: 2,
      message: 'Promesa sin contenido («{match}»); di qué mejora y cuánto, o usa un verbo llano.',
      patterns: [
        words([
          'desbloquear el potencial', 'desbloquea el potencial', 'desbloquea todo tu potencial', 'desbloquear todo el potencial', 'liberar todo el potencial',
          'libera todo tu potencial', 'liberar tu potencial', 'al siguiente nivel', 'al próximo nivel', 'eleva tu experiencia', 'elevar tu experiencia',
        ]),
      ],
    },
    {
      id: 'es.phrases.buzzwords',
      category: 'phrases',
      weight: 1,
      minCount: 2,
      message: 'Jerga de presentación comercial («{match}»); cámbiala por el rasgo concreto o quítala.',
      patterns: [
        words([
          'potenciar', 'potenciando', 'potencia tu', 'potencia tus', 'potencie su', 'sinergia', 'sinergias', 'holístico', 'holística', 'sin fisuras',
          'solución integral', 'soluciones integrales', 'experiencia fluida', 'propuesta de valor', 'disruptivo', 'disruptiva', 'de vanguardia',
          'de última generación', 'empoderar', 'empoderando', 'poner en valor', 'innovador', 'innovadora', 'revolucionario', 'revolucionaria',
        ]),
      ],
    },
    {
      id: 'es.phrases.vague-quantity',
      category: 'phrases',
      weight: 2,
      message: 'Cuantificador inflado («{match}»); da el número o enumera sin adorno.',
      patterns: [words(['un sinfín de', 'una amplia gama de', 'una amplia variedad de', 'una gran variedad de', 'un amplio abanico de', 'una infinidad de', 'un sinnúmero de'])],
    },
    {
      id: 'es.phrases.puffery',
      category: 'phrases',
      weight: 2,
      message: 'Elogio de folleto o calco («{match}»); pon el rasgo que lo justifica o quítalo.',
      patterns: [
        words([
          'una herramienta poderosa', 'una poderosa herramienta', 'herramienta poderosa y', 'un recurso invaluable', 'un rico tapiz', 'el rico tapiz',
          'es un testimonio de', 'un testimonio vibrante', 'son un testimonio de', 'un faro de', 'una verdadera joya',
        ]),
      ],
    },
    {
      id: 'es.phrases.connectors',
      category: 'phrases',
      weight: 1,
      minCount: 2,
      message: 'Conector de relleno a principio de frase («{match}»); quítalo si no expresa una relación real.',
      patterns: [words(['asimismo', 'en este sentido', 'en este contexto', 'dicho esto', 'con esto en mente', 'teniendo esto en cuenta', 'por consiguiente', 'de esta manera'], { start: true })],
    },
    {
      id: 'es.phrases.tour-guide',
      category: 'phrases',
      weight: 2,
      message: 'Anuncio del recorrido («{match}»); empieza directamente por el primer punto.',
      patterns: [
        words([
          'en este artículo exploraremos', 'en este artículo, exploraremos', 'en este artículo vamos a', 'en este artículo, vamos a', 'a lo largo de este artículo',
          'a continuación, te presentamos', 'a continuación te presentamos', 'sin más preámbulos', 'echemos un vistazo', 'exploremos juntos',
          '¡empecemos!', '¡comencemos!', 'veamos en detalle',
        ]),
      ],
    },
    {
      id: 'es.phrases.chatbot-leftover',
      category: 'phrases',
      weight: 3,
      message: 'Resto de la conversación con el asistente («{match}»); bórralo.',
      patterns: [
        words([
          'espero que esto te sea útil', 'espero que esto le sea útil', 'espero que te sea útil', 'espero que esta información te sea útil',
          'espero que esta información le sea útil', 'espero que te haya sido útil', 'excelente pregunta', 'gran pregunta', 'como modelo de lenguaje',
          'como inteligencia artificial', 'aquí tienes una versión', 'aquí tienes el texto', 'aquí tienes el correo', 'aquí tienes la versión',
          'si tienes alguna otra pregunta', 'si tiene alguna otra pregunta', '¿quieres que lo adapte', 'hasta mi fecha de corte',
        ]),
        atStart('¡(?:Claro|Por supuesto|Desde luego|Con gusto)!\\s+Aquí'),
      ],
    },
    {
      id: 'es.phrases.template-courtesy',
      category: 'phrases',
      weight: 2,
      message: 'Fórmula de plantilla o calco de cortesía («{match}»); deja una sola despedida, la del autor.',
      patterns: [
        words([
          'espero que este correo te encuentre bien', 'espero que este correo le encuentre bien', 'espero que este mensaje te encuentre bien',
          'no dudes en contactarnos', 'no dudes en contactarme', 'no dudes en escribirnos', 'no dudes en preguntar', 'no dude en contactarnos',
          'no dude en ponerse en contacto', 'siéntete libre de', 'siéntase libre de', 'estamos aquí para ayudarte', 'quedamos a tu entera disposición',
          'quedo a tu entera disposición', 'quedamos a su entera disposición', 'te deseamos un excelente día', 'que tengas un excelente día',
        ]),
      ],
    },
    {
      id: 'es.phrases.intensifiers',
      category: 'phrases',
      weight: 1,
      minCount: 3,
      message: 'Intensificadores en serie («{match}»); quita el adverbio o usa uno corriente.',
      patterns: [words(['increíblemente', 'extremadamente', 'verdaderamente', 'sumamente', 'significativamente', 'drásticamente', 'de manera significativa', 'altamente', 'realmente'])],
    },
    {
      id: 'es.phrases.poster-moral',
      category: 'phrases',
      weight: 3,
      message: 'Moraleja de póster («{match}»); cierra con un dato, una consecuencia o una instrucción.',
      patterns: [
        words([
          'el futuro es prometedor', 'el futuro ya está aquí', 'las posibilidades son infinitas', 'el límite lo pones tú', 'solo el tiempo lo dirá',
          'sólo el tiempo lo dirá', 'el momento es ahora', 'juntos podemos lograrlo', 'y eso marca la diferencia', 'y eso lo cambia todo', 'es la clave del éxito',
        ]),
      ],
    },
    // ── structures ───────────────────────────────────────────────────────────
    {
      id: 'es.structures.not-only',
      category: 'structures',
      weight: 2,
      message: 'Contraste de doble tiempo («{match}»); afirma lo segundo o une ambas cosas con «y».',
      patterns: [
        words(['no solo … sino', 'no sólo … sino', 'no se trata solo de … sino', 'no se trata de … sino de', 'no se trata de … se trata de', 'no es solo un … es un', 'no es solo una … es una', 'no es solo un … es tu', 'no es solo una … es tu']),
      ],
    },
    {
      id: 'es.structures.staged-reveal',
      category: 'structures',
      weight: 3,
      message: 'Pregunta retórica o revelación escenificada («{match}»); da la información en una frase declarativa.',
      patterns: [
        atStart('¿(?:El resultado|La clave|Lo mejor|El secreto|La solución|La respuesta|El truco|Lo peor|La razón|El problema|La buena noticia)\\?'),
        atStart('¿(?:Por qué|Cómo funciona)\\?\\s+(?:Porque|Muy sencillo|Fácil|Simple)'),
        words(['¿alguna vez te has preguntado', '¿alguna vez se ha preguntado', 'imagina un mundo', '¿qué pasaría si te dijera', '¿te suena familiar?', 'la respuesta es simple:', 'la respuesta es sencilla:', 'y aquí viene lo interesante']),
      ],
    },
    {
      id: 'es.structures.ya-sea-que',
      category: 'structures',
      weight: 2,
      message: '«Ya sea que…» calca *whether you…*; escribe «tanto si… como si…» o «seas… o…».',
      patterns: [words(['ya sea que'])],
    },
    {
      id: 'es.structures.gerund-tail',
      category: 'structures',
      weight: 2,
      message: 'Gerundio de remate tras coma («{match}»); usa un verbo conjugado con «y» o una oración nueva.',
      patterns: [
        /,\s+(?:convirtiéndose|consolidándose|posicionándose|permitiendo|garantizando|contribuyendo|evidenciando|demostrando|reflejando|subrayando|generando|impulsando|fomentando|potenciando|expandiéndose|logrando)(?![\p{L}])/iu,
      ],
    },
    {
      id: 'es.structures.periphrastic-passive',
      category: 'structures',
      weight: 1,
      minCount: 2,
      message: 'Pasiva con «ser» («{match}»); usa la voz activa o la pasiva refleja («se publicó»).',
      patterns: [/(?<![\p{L}])(?:fue|fueron|ha\s+sido|han\s+sido|será|serán|es|son)\s+\p{Ll}{3,20}(?:ado|ido|ada|ida|ados|idos|adas|idas)\s+por(?![\p{L}])/iu],
    },
    {
      id: 'es.structures.nominalization',
      category: 'structures',
      weight: 2,
      message: 'Verbo comodín más sustantivo («{match}»); usa el verbo pleno (revisar, pagar, evaluar).',
      patterns: [
        /(?<![\p{L}])(?:realiz\p{Ll}{0,8}|llev\p{Ll}{0,8}\s+a\s+cabo|efectu\p{Ll}{0,8}|proced\p{Ll}{0,8}\s+a)\s+(?:la|el|una|un)\s+\p{Ll}{2,20}(?:ción|ciones|miento|mientos|aje)(?![\p{L}])/iu,
        words(['hacer entrega de', 'hacemos entrega de', 'se ha procedido a', 'se procederá a', 'se procedió a']),
      ],
    },
    {
      id: 'es.structures.calques',
      category: 'structures',
      weight: 2,
      message: 'Calco del inglés («{match}»); usa la forma española: desempeñar una función, tener sentido, solicitar, darse cuenta.',
      patterns: [
        words([
          'jugar un rol', 'juega un rol', 'juegan un rol', 'jugando un rol', 'hacer sentido', 'hace sentido', 'hacen sentido', 'hace mucho sentido',
          'tomar lugar', 'toma lugar', 'tomó lugar', 'tomará lugar', 'hacer la diferencia', 'hace la diferencia', 'tomar acción', 'tomar ventaja de',
          'aplicar para un', 'aplicar para una', 'aplicó para un', 'aplica para un puesto', 'aplicar a un puesto', 'realizó que', 'realicé que', 'realizaron que',
          'realizamos que', 'al final del día',
        ]),
      ],
    },
    {
      id: 'es.structures.prepositional-calques',
      category: 'structures',
      weight: 1,
      minCount: 2,
      message: 'Muletilla preposicional («{match}»); escribe «en», «según», «para» o «en cuanto a».',
      patterns: [words(['a nivel de', 'en base a', 'en orden a', 'en términos de'])],
    },
    {
      id: 'es.structures.basado-en',
      category: 'structures',
      weight: 2,
      message: '«{match}» traduce *based*; escribe «con sede en», «en la nube», «a partir de datos».',
      patterns: [
        /(?<![\p{L}])basad[oa]s?\s+en\s+(?=\p{Lu})/u,
        words(['basado en datos', 'basada en datos', 'basados en datos', 'basado en la nube', 'basada en la nube', 'basado en plantas', 'basada en plantas', 'basada en suscripciones', 'basado en suscripciones']),
      ],
    },
    {
      id: 'es.structures.needless-possessive',
      category: 'structures',
      weight: 2,
      message: 'Posesivo innecesario («{match}»); con partes del cuerpo y objetos de dueño claro, usa el artículo.',
      patterns: [words(['levanta tu mano', 'levantar tu mano', 'lávate tus manos', 'lava tus manos', 'cierra tus ojos', 'abre tus ojos', 'abre tu boca', 'su teléfono de su bolsillo', 'de su bolsillo', 'pulsa tu botón'])],
    },
    {
      id: 'es.structures.el-mismo',
      category: 'structures',
      weight: 2,
      message: '«{match}» como pronombre es burocrático; usa un pronombre, un posesivo o nada.',
      patterns: [/(?<![\p{L}])(?:del|al|de\s+la|a\s+la|de\s+los|de\s+las)\s+mism[oa]s?(?=\s*[.,;:)])/iu],
    },
    {
      id: 'es.structures.intro-infinitive',
      category: 'structures',
      weight: 2,
      message: 'Infinitivo sin verbo principal («{match}»); conjuga el verbo o di directamente el hecho.',
      patterns: [
        atStart('(?:Por último|Finalmente|Para terminar|Por otra parte|Por otro lado),\\s+(?:destacar|señalar|recordar|decir|mencionar|añadir|indicar|comentar|subrayar)\\s+que'),
        atStart('(?:Destacar|Señalar|Recordar|Mencionar|Añadir|Indicar|Subrayar)\\s+(?:también|además)\\s+que'),
      ],
    },
    {
      id: 'es.structures.que-galicado',
      category: 'structures',
      weight: 1,
      message: 'Estructura enfática con «que» («{match}»); escribe «por eso», «cuando» o «donde».',
      patterns: [words(['es por eso que', 'es por esto que', 'es por ello que', 'es aquí que', 'es así que']), /(?<![\p{L}])fue\s+en\s+\d{4}\s+que(?![\p{L}])/iu],
    },
    {
      id: 'es.structures.triads',
      category: 'structures',
      weight: 1,
      minCount: 3,
      per100: 0.6,
      message: 'Tríadas una y otra vez; deja los elementos que informan, dos o cuatro también valen.',
      patterns: [/(?<![\p{L}\p{N}-])\p{L}\p{Ll}{2,20},\s+\p{Ll}{3,20},?\s+(?:y|e|o|u)\s+\p{Ll}{3,20}(?![\p{L}\p{N}])/u],
    },
    // ── rhythm ───────────────────────────────────────────────────────────────
    {
      id: 'es.rhythm.staccato',
      category: 'rhythm',
      weight: 2,
      message: 'Golpes sueltos de eslogan («{match}»); une los elementos en una frase completa.',
      patterns: [
        atStart('Sin\\s+\\p{L}{2,20}(?:\\s+\\p{L}{2,20}){0,2}\\.\\s+Sin\\s+\\p{L}{2,20}'),
        atStart('Más\\s+\\p{L}{2,20}\\.\\s+Menos\\s+\\p{L}{2,20}'),
        atStart('\\p{Lu}\\p{Ll}{2,15}\\.\\s+\\p{Lu}\\p{Ll}{2,15}\\.\\s+\\p{Lu}\\p{Ll}{2,15}\\.(?=\\s|$)'),
      ],
    },
    // ── punctuation ──────────────────────────────────────────────────────────
    {
      id: 'es.punctuation.missing-opening-mark',
      category: 'punctuation',
      weight: 2,
      message: 'Falta el signo de apertura («{match}»); el español abre con ¿ y ¡ donde empieza la pregunta o la exclamación.',
      patterns: [atStart('(?<![¿¡])[^¿¡?!.\\n]{1,120}?[?!]')],
    },
    {
      id: 'es.punctuation.english-dash',
      category: 'punctuation',
      weight: 2,
      message: 'Raya pegada a la inglesa («{match}»); en español: «palabra —inciso— palabra», o una coma.',
      patterns: [/(?<=[\p{L}\p{N}])—(?=[\p{L}\p{N}])/u],
    },
    {
      id: 'es.punctuation.hyphen-as-dash',
      category: 'punctuation',
      weight: 1,
      message: 'Guion o semirraya usados como raya («{match}»); usa dos puntos, coma o la raya «—».',
      patterns: [/(?<=\p{L}[,.]?)[ \t][-–][ \t](?=\p{L})/u],
    },
    {
      id: 'es.punctuation.serial-comma',
      category: 'punctuation',
      weight: 2,
      message: 'Coma serial antes de «y» u «o» («{match}»); en español la enumeración se cierra sin coma.',
      patterns: [/(?<![\p{L}])\p{L}{2,20}(?:\s\p{L}{2,20})?,\s\p{L}{2,20}(?:\s\p{L}{2,20})?,\s(?:y|e|o|u)\s\p{L}{2,20}/u],
    },
    {
      id: 'es.punctuation.capital-after-colon',
      category: 'punctuation',
      weight: 1,
      minCount: 2,
      message: 'Mayúscula tras dos puntos («{match}»); en español se sigue en minúscula, salvo citas y saludos.',
      patterns: [/(?<!^[ \t]*(?:#{1,6}|[Aa]sunto)[^\n]*)(?<=\p{Ll}): \p{Lu}\p{Ll}+/mu],
    },
    {
      id: 'es.punctuation.capitalised-dates',
      category: 'punctuation',
      weight: 2,
      message: 'Mayúscula a la inglesa («{match}»); meses, días e idiomas van en minúscula.',
      patterns: [
        new RegExp(`(?<=(?:\\d{1,2}\\s+de|en|entre|hasta|desde|(?:${MONTHS})\\s+y)\\s+)(?:${MONTHS})${NL}`, 'u'),
        new RegExp(`(?<=(?:el|del|al|los|próximo|este|cada|hasta\\s+el)\\s+)(?:${DAYS})${NL}`, 'u'),
        new RegExp(`(?<=(?:en|hablamos|habla|hablan|idioma|al|del|traducir\\s+al)\\s+)(?:${LANGS})${NL}`, 'u'),
      ],
    },
    {
      id: 'es.punctuation.foreign-spacing',
      category: 'punctuation',
      weight: 2,
      message: 'Espacio antes del signo («{match}»); en español ?, !, : y ; van pegados a la palabra.',
      patterns: [/(?<=\p{L}) [?!:;](?=\s|$)/u],
    },
    {
      id: 'es.punctuation.ellipsis',
      category: 'punctuation',
      weight: 1,
      message: 'Puntos suspensivos mal usados («{match}»); «etc.» no los lleva y van pegados a la palabra.',
      patterns: [/(?<![\p{L}])etc(?:\.{2,}|…)/iu, /(?<=\p{L}) (?:\.\.\.|…)(?=\s|$)/u, words(['y eso no es todo…', 'y eso no es todo...', 'pero hay más…', 'pero hay más...'])],
    },
    // ── register ─────────────────────────────────────────────────────────────
    {
      kind: 'mix',
      id: 'es.register.tu-usted',
      category: 'register',
      weight: 2,
      message: 'Tratamiento mezclado: {side} aquí, {other} en el resto del texto; elige uno y mantenlo.',
      sides: [
        {
          label: 'tú',
          patterns: [
            words([
              'puedes', 'tienes', 'quieres', 'necesitas', 'prefieres', 'deseas', 'contigo', 'escríbenos', 'llámanos', 'envíame', 'dímelo', 'te agradecería',
              'si te parece', 'tus comentarios', 'te adjunto', 'tu cuenta', 'entrenes', 'tendrás', 'podrás',
            ]),
          ],
        },
        {
          label: 'usted',
          patterns: [
            words([
              'usted', 'le agradecería', 'no dude', 'póngase', 'contáctenos', 'escríbanos', 'llámenos', 'si lo desea', 'si lo prefiere', 'si usted',
              'sus comentarios', 'le adjunto', 'le enviaremos',
            ]),
          ],
        },
      ],
    },
    {
      kind: 'mix',
      id: 'es.register.vos-tu',
      category: 'register',
      weight: 2,
      message: 'Voseo a medias: {side} aquí, {other} en el resto; en un texto rioplatense, voseo completo.',
      sides: [
        { label: 'vos', variants: ['es-AR'], patterns: [words(['querés', 'podés', 'tenés', 'sabés', 'preferís', 'escribinos', 'consultá', 'registrate', 'mirá', 'fijate', 'decime', 'necesitás', 'contanos', 'llamanos'])] },
        { label: 'tú', patterns: [words(['quieres', 'puedes', 'tienes', 'sabes', 'prefieres', 'escríbenos', 'regístrate', 'fíjate', 'dime', 'necesitas', 'cuéntanos', 'llámanos'])] },
      ],
    },
    {
      kind: 'mix',
      id: 'es.register.vosotros-ustedes',
      category: 'register',
      weight: 2,
      message: 'Plural mezclado: {side} aquí, {other} en el resto; en España, vosotros para el trato de confianza, en América, ustedes.',
      sides: [
        {
          label: 'vosotros',
          variants: ['es-ES'],
          patterns: [
            words(['vosotros', 'vosotras', 'vuestro', 'vuestra', 'vuestros', 'vuestras', 'os esperamos', 'os enviaremos', 'os invitamos', 'os animamos']),
            /(?<![\p{L}])\p{L}{2,15}(?:áis|éis)(?![\p{L}])/u,
          ],
        },
        { label: 'ustedes', variants: AMERICAS, patterns: [words(['ustedes', 'los esperamos', 'les enviaremos', 'las esperamos'])] },
      ],
    },
    {
      id: 'es.register.servile',
      category: 'register',
      weight: 2,
      message: 'Cortesía inflada («{match}»); una disculpa breve y concreta basta.',
      patterns: [
        words([
          'lamentamos profundamente', 'lamentamos sinceramente', 'cualquier inconveniente que esto', 'agradecemos enormemente', 'le recordamos amablemente',
          'te recordamos amablemente', 'le rogamos amablemente', 'les recordamos amablemente', 'su satisfacción es nuestra máxima prioridad',
          'tu satisfacción es nuestra máxima prioridad', 'su satisfacción es nuestra prioridad', 'tu satisfacción es nuestra prioridad',
        ]),
      ],
    },
    {
      id: 'es.register.hedge-stack',
      category: 'register',
      weight: 2,
      message: 'Atenuadores apilados («{match}»); deja uno, el que exprese la certeza real.',
      patterns: [
        words([
          'podría posiblemente', 'podrían posiblemente', 'podría sugerir posiblemente', 'podrían sugerir posiblemente', 'es posible que tal vez',
          'es posible que quizás', 'quizás tal vez', 'tal vez quizás', 'generalmente suele', 'generalmente suelen', 'en cierta medida, podría',
          'hasta cierto punto, quizá', 'parece indicar que podría',
        ]),
      ],
    },
    {
      id: 'es.register.template-empathy',
      category: 'register',
      weight: 2,
      message: 'Empatía de plantilla («{match}»); reconoce el problema en una frase concreta y pasa a la solución.',
      patterns: [
        words([
          'entiendo perfectamente tu frustración', 'entendemos perfectamente tu frustración', 'entiendo perfectamente su frustración',
          'entendemos perfectamente su frustración', 'es totalmente comprensible que', 'es completamente comprensible que', 'tu pregunta es muy válida',
          'es completamente normal sentirse así',
        ]),
      ],
    },
    {
      id: 'es.register.bureaucratese',
      category: 'register',
      weight: 2,
      message: 'Fórmula de oficio administrativo («{match}»); usa el registro del resto del texto: «Te escribo para…».',
      patterns: [words(['por medio de la presente', 'sirva la presente', 'me dirijo a usted con el fin de', 'me dirijo a ti', 'adjunto le remito', 'sin otro particular', 'en relación con lo anteriormente expuesto'])],
    },
    {
      id: 'es.register.hype',
      category: 'register',
      weight: 2,
      message: 'Bombo publicitario («{match}»); conserva la promesa y quita el decorado.',
      patterns: [words(['¡prepárate para', 'prepárate para vivir', 'sin precedentes', 'cambiará tu vida', 'cambiará tu forma de', 'único en su clase', 'nunca antes visto', 'el mejor del mercado', 'tendencia imparable'])],
    },
    {
      id: 'es.register.announcement-gush',
      category: 'register',
      weight: 2,
      message: 'Arranque efusivo de anuncio («{match}»); empieza por la noticia.',
      patterns: [
        words([
          'quiero compartir con ustedes', 'quiero compartir con vosotros', 'quiero compartir contigo', 'me complace anunciar', 'me complace informarte',
          'me complace informarle', 'me complace compartir', 'estoy emocionado de anunciar', 'estoy emocionada de anunciar', 'nos complace anunciar',
          'estamos encantados de anunciar', 'me tiene increíblemente emocionada', 'me tiene increíblemente emocionado',
        ]),
      ],
    },
    // ── quotes ───────────────────────────────────────────────────────────────
    {
      kind: 'mix',
      id: 'es.quotes.systems',
      category: 'quotes',
      weight: 1,
      message: 'Comillas mezcladas: {side} aquí, {other} en el resto del texto; usa un solo sistema.',
      sides: [
        { label: 'angulares «»', variants: ['es-ES'], patterns: [/«[^»\n]{1,200}»/u] },
        { label: 'inglesas “”', patterns: [/(?<!«[^»\n]{0,200})“[^”\n]{1,200}”/u] },
        { label: 'rectas ""', patterns: [/(?<![\p{L}\p{N}])"[^"\n]{1,200}"(?![\p{L}\p{N}])/u] },
      ],
    },
    {
      id: 'es.quotes.punctuation-inside',
      category: 'quotes',
      weight: 2,
      message: 'Punto o coma dentro de la cita («{match}»); en español van después de la comilla de cierre.',
      patterns: [/(?<=\p{L})[.,](?=[”»])/u],
    },
    {
      id: 'es.quotes.inner-spaces',
      category: 'quotes',
      weight: 2,
      message: 'Espacios dentro de las comillas angulares («{match}»); en español las comillas van pegadas al texto.',
      patterns: [/«[  ]+(?=\S)|(?<=\S)[  ]+»/u],
    },
    {
      id: 'es.quotes.same-mark-nesting',
      category: 'quotes',
      weight: 2,
      message: 'Comillas del mismo tipo anidadas; el orden es «“‘’”».',
      patterns: [/«[^»\n]{0,200}«/u],
    },
    // ── variants ─────────────────────────────────────────────────────────────
    {
      kind: 'mix',
      id: 'es.variants.vocabulary',
      category: 'variants',
      weight: 2,
      message: 'Vocabulario de dos variantes: {side} aquí, {other} en el resto del texto; pasa todo a una.',
      sides: [
        {
          label: 'es-ES',
          variants: ['es-ES'],
          patterns: [
            words([
              'ordenador', 'ordenadores', 'ordenador portátil', 'el móvil', 'tu móvil', 'del móvil', 'al móvil', 'vuestro móvil', 'su móvil', 'coche', 'coches',
              'conducir', 'conduzcas', 'conduces', 'aparcar', 'aparcamiento', 'zumo', 'gafas', 'patata', 'patatas', 'melocotón',
            ]),
          ],
        },
        {
          label: 'es-419',
          variants: AMERICAS,
          patterns: [
            words([
              'computadora', 'computadoras', 'computador', 'celular', 'celulares', 'manejar', 'manejes', 'manejas', 'estacionar', 'estacionamiento', 'jugo',
              'anteojos', 'laptop', 'durazno', 'platicar', 'ahorita', 'carro', 'carros',
            ]),
          ],
        },
      ],
    },
    {
      id: 'es.variants.coger',
      category: 'variants',
      weight: 2,
      variants: AMERICAS,
      message: '«{match}» es vulgar en buena parte de América; escribe «tomar» o «agarrar».',
      patterns: [words(['coger', 'coge', 'coges', 'cogí', 'cogió', 'cogemos', 'cogimos', 'cogiendo', 'cójalo', 'cógelo'])],
    },
    {
      id: 'es.variants.americas-interface',
      category: 'variants',
      weight: 1,
      variants: ['es-ES'],
      message: '«{match}» suena americano en un texto para España; escribe «inicia sesión», «entra» o «pulsa».',
      patterns: [words(['ingrese a', 'ingresa a', 'ingresar a su cuenta', 'ingresar a tu cuenta', 'presione el botón', 'presiona el botón', 'da clic', 'dar clic', 'dé clic'])],
    },
    {
      id: 'es.variants.number-format',
      category: 'variants',
      weight: 1,
      variants: ['es-ES', 'es-AR', 'es-CO', 'es-CL'],
      message: 'Número con formato inglés («{match}»); en esta variante la coma es decimal: 3,5 y 1200 o 1.200.',
      patterns: [/(?<![\p{N}.,])\d{1,3},\d{3}(?![\p{N},])/u, /(?<![\p{N}.,])\d+\.\d{1,2}(?=\s?%)/u],
    },
    // ── formatting ───────────────────────────────────────────────────────────
    {
      id: 'es.formatting.closing-heading',
      category: 'formatting',
      weight: 2,
      message: 'Sección final de relleno; si el texto ya dijo lo importante, quítala.',
      patterns: [/(?<=^[ \t]{0,3}#{1,6}[ \t]+)(?:En resumen|Conclusión|Conclusiones|Puntos clave|Ideas clave|Reflexiones finales|Para terminar|TL;?DR)[ \t]*:?[ \t]*$/imu],
    },
    {
      id: 'es.formatting.guide-heading',
      category: 'formatting',
      weight: 2,
      message: 'Título de plantilla («{match}»); basta un título llano que nombre el tema.',
      patterns: [/(?<=^[ \t]{0,3}#{1,6}[ \t]+[^\n]{0,60}?)(?:todo lo que necesitas saber|guía completa|guía definitiva|la guía definitiva)(?![\p{L}])/imu],
    },
    {
      id: 'es.formatting.hashtag-stack',
      category: 'formatting',
      weight: 1,
      message: 'Ristra de etiquetas al final; deja, como mucho, las dos que el autor usaría.',
      patterns: [/(?<![\p{L}\p{N}#])#\p{L}[\p{L}\p{N}_]{1,30}[ \t]+#\p{L}[\p{L}\p{N}_]{1,30}[ \t]+#\p{L}[\p{L}\p{N}_]{1,30}/u],
    },
  ],
  checks: {
    rhythm: { message: '{count} frases seguidas de longitud parecida ({min}–{max} palabras); alterna frases cortas y largas.' },
    paragraphs: { message: '{count} párrafos seguidos casi del mismo tamaño; deja que la extensión siga al contenido.' },
    openers: { message: '{count} frases seguidas empiezan por «{word}»; varía el arranque.' },
    transitions: {
      message: '{count} de {total} frases de este párrafo empiezan con un conector ({list}); deja solo los que pide la lógica.',
      words: words([
        'además', 'asimismo', 'sin embargo', 'no obstante', 'por otro lado', 'por otra parte', 'en este sentido', 'en este contexto', 'por lo tanto',
        'por consiguiente', 'en consecuencia', 'de esta manera', 'de este modo', 'dicho esto', 'finalmente', 'por último', 'en definitiva', 'en resumen',
        'en conclusión', 'igualmente', 'del mismo modo', 'por ende', 'así pues',
      ]),
    },
    dashes: {
      message: '{count} rayas a la inglesa en {units} palabras; en español la raya va «palabra —inciso— palabra», y casi siempre basta una coma.',
      pattern: /(?<=[\p{L}\p{N}])—(?=[\p{L}\p{N}])|(?<=\S)[ \t][—–][ \t](?=\S)/u,
      minCount: 2,
      per100: 0.5,
    },
    exclamations: { message: '{count} exclamaciones en {units} palabras; deja una como mucho.' },
    bold: { message: 'Negrita {count} veces en {units} palabras; resérvala para lo único que el lector no debe saltarse.' },
    boldLead: { message: '{count} elementos seguidos empiezan con una etiqueta en negrita; a menudo se leen mejor como frases llanas.' },
    emoji: { message: 'Emojis como viñetas o adorno; usa palabras o una lista normal.' },
    titleCase: {
      message: 'Mayúsculas de título a la inglesa; en español solo llevan mayúscula la primera palabra y los nombres propios.',
      smallWords: [
        'a', 'al', 'ante', 'bajo', 'con', 'contra', 'de', 'del', 'desde', 'e', 'el', 'en', 'entre', 'hacia', 'hasta', 'la', 'las', 'lo', 'los', 'ni', 'o',
        'para', 'por', 'que', 'se', 'según', 'sin', 'sobre', 'su', 'sus', 'tu', 'tus', 'mi', 'mis', 'u', 'un', 'una', 'unos', 'unas', 'y', 'es', 'como', 'más',
      ],
      contentRatio: 0.75,
    },
  },
};

export default es;
