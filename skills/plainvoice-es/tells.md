# Catálogo de tics de la prosa automática en español

Este catálogo recoge los rasgos que más delatan un texto en español generado por un modelo de lenguaje y publicado sin revisar. Ningún rasgo aislado prueba nada: lo que delata es la acumulación de varios en pocas líneas, así que conviene leer el texto entero antes de corregir.

Cada entrada da el patrón con variantes reales, explica por qué chirría, propone lo que haría un buen redactor y, cuando procede, dice en qué casos el uso es normal. En los ejemplos, ✗ marca el texto de partida y ✓ la versión corregida; ninguna corrección añade datos. Las muestras se citan entre comillas angulares con su puntuación original, punto final incluido, salvo en la sección de comillas, donde van sin enmarcar para no mezclar signos.

<a id="phrases"></a>
## Frases hechas y muletillas

### Arranques de época

- **Patrón:** «En el mundo actual», «En la era digital», «En un mundo cada vez más conectado / globalizado / competitivo», «En el vertiginoso mundo de…», «Hoy en día, más que nunca», «En los tiempos que corren», «No es ningún secreto que»
- **Por qué se nota:** sitúa el tema en una época genérica antes de decir nada; el lector puede saltarse la frase sin perder información.
- **En su lugar:** empezar por el hecho, el caso o la tesis.
- **Ejemplo:** ✗ «En el mundo actual, cada vez más empresas trabajan en remoto.» → ✓ «Cada vez más empresas trabajan en remoto.»
- **Admisible cuando:** la época es el contenido; un texto que compara 1990 con el presente necesita decir «hoy».
- **Regla del comprobador:** `es.phrases.era-opener`

### Anuncios de importancia

- **Patrón:** «Es importante destacar que», «Es importante señalar que», «Es importante tener en cuenta que», «Cabe destacar que», «Cabe mencionar que», «Vale la pena mencionar que», «Es fundamental entender que», «No hay que olvidar que»
- **Por qué se nota:** anuncia que algo importa en vez de mostrarlo, y en un texto generado aparece varias veces por página.
- **En su lugar:** decir la cosa. Si de verdad merece relieve, colocarla al principio del párrafo o explicar qué pasa si se ignora.
- **Ejemplo:** ✗ «Cabe destacar que la oferta termina el viernes.» → ✓ «La oferta termina el viernes.»
- **Admisible cuando:** aparece una vez en un texto largo para algo que el lector podría pasar por alto («conviene recordar que el plazo es improrrogable»).
- **Regla del comprobador:** `es.phrases.importance-announcement`

### Papeles cruciales

- **Patrón:** «juega un papel crucial», «juega un papel fundamental», «desempeña un papel clave», «juega un rol importante», «es una pieza clave», «se ha convertido en un pilar de», «es la piedra angular de»
- **Por qué se nota:** atribuye importancia sin decir qué hace la cosa; el adjetivo cambia, el molde no.
- **En su lugar:** nombrar la función concreta que el propio texto menciona: qué decide, qué sostiene, qué cambia.
- **Ejemplo:** ✗ «La logística juega un papel crucial en el comercio electrónico, ya que determina los plazos de entrega.» → ✓ «En el comercio electrónico, la logística determina los plazos de entrega.»
- **Admisible cuando:** el papel es literal, en teatro o cine («desempeña el papel de Yerma»).
- **Regla del comprobador:** `es.phrases.crucial-role`

### Certezas de relleno

- **Patrón:** «sin lugar a dudas», «sin duda alguna», «indudablemente», «no cabe duda de que», «es innegable que», «está claro que», «definitivamente» con el valor de ‘sin duda’
- **Por qué se nota:** refuerza afirmaciones que no lo necesitan; acumulado, suena a folleto.
- **En su lugar:** quitar el refuerzo. Si la afirmación necesita apoyo, acercar el dato que ya figura en el texto.
- **Ejemplo:** ✗ «Sin lugar a dudas, es la mejor opción para equipos pequeños.» → ✓ «Es la mejor opción para equipos pequeños.»
- **Admisible cuando:** el autor responde a una duda planteada justo antes, o «definitivamente» significa ‘de forma definitiva’ («se mudó definitivamente a Lima»).
- **Regla del comprobador:** `es.phrases.filler-certainty`

### Cierres de recapitulación

- **Patrón:** «En definitiva», «En resumen», «En conclusión», «En síntesis», «Para concluir», «En última instancia», «En pocas palabras», «Al final del día»
- **Por qué se nota:** el modelo cierra casi todo con un resumen, incluso textos de tres párrafos que el lector acaba de leer; «al final del día» calca *at the end of the day*.
- **En su lugar:** terminar con la última idea nueva o con lo que el lector tiene que hacer.
- **Ejemplo:** ✗ «En definitiva, planificar el presupuesto con tiempo te ahorrará disgustos.» (tras tres párrafos que ya lo dicen) → ✓ se suprime la frase.
- **Admisible cuando:** informes, tesis y artículos largos, donde la conclusión es una sección esperada; «al final del día» con su sentido literal, ‘al terminar la jornada’.
- **Regla del comprobador:** `es.phrases.wrap-up`

### Inmersiones y viajes

- **Patrón:** «sumergirse en», «adentrarse en», «zambullirse en», «explorar el fascinante mundo de», «descubrir los secretos de», «emprender un viaje», «navegar por las complejidades de»
- **Por qué se nota:** aplica metáforas de exploración a cualquier tema, de la contabilidad al yogur.
- **En su lugar:** el verbo literal: «leer», «aprender», «explicar», «estudiar», «ver».
- **Ejemplo:** ✗ «Hoy nos sumergimos en el fascinante mundo de las hojas de cálculo.» → ✓ «Hoy hablamos de hojas de cálculo.»
- **Admisible cuando:** el sentido es literal (buceo, espeleología) o el texto es narrativo y la imagen está trabajada.
- **Regla del comprobador:** `es.phrases.immersion`

### Potencial y siguiente nivel

- **Patrón:** «desbloquear el potencial de», «liberar todo tu potencial», «llevar al siguiente nivel», «elevar tu experiencia», «potenciar», «impulsar», «sacar el máximo partido»
- **Por qué se nota:** promete sin contenido; «potenciar» e «impulsar» ocupan el lugar de cualquier verbo concreto.
- **En su lugar:** decir qué mejora y cuánto, si el texto lo sabe; si no, un verbo llano: «mejorar», «ayudar a», «aumentar».
- **Ejemplo:** ✗ «Potencia tu productividad y lleva tu negocio al siguiente nivel.» → ✓ «Trabaja más rápido y haz crecer tu negocio.»
- **Admisible cuando:** «potenciar» tiene sentido técnico (un fármaco que potencia el efecto de otro) o «sacar partido» aparece una vez en registro coloquial.
- **Regla del comprobador:** `es.phrases.unlock-potential`, `es.phrases.buzzwords`

### Cantidades infladas

- **Patrón:** «un sinfín de», «una amplia gama de», «una gran variedad de», «un amplio abanico de», «una infinidad de», «multitud de», «innumerables»
- **Por qué se nota:** cuantificadores vagos que inflan cualquier lista, a menudo seguidos de dos o tres elementos.
- **En su lugar:** dar el número si el texto lo tiene, o enumerar sin adorno.
- **Ejemplo:** ✗ «Ofrecemos una amplia gama de servicios: diseño web y alojamiento.» → ✓ «Ofrecemos diseño web y alojamiento.»
- **Admisible cuando:** la cantidad es enorme y el número exacto no importa («multitud de especies de insectos»).
- **Regla del comprobador:** `es.phrases.vague-quantity`

### Elogios de folleto

- **Patrón:** «una herramienta poderosa», «un recurso invaluable», «una solución innovadora», «de vanguardia», «revolucionario», «fascinante», «vibrante», «un rico tapiz de», «es un testimonio de»
- **Por qué se nota:** el adjetivo valora sin informar; «rico tapiz» y «testimonio de» calcan *rich tapestry* y *testament to*.
- **En su lugar:** poner el rasgo que justifica el elogio, si figura en el texto; si no figura, quitar el elogio.
- **Ejemplo:** ✗ «La feria es un testimonio vibrante de la rica diversidad cultural de la ciudad.» → ✓ «La feria muestra la diversidad cultural de la ciudad.»
- **Admisible cuando:** reseñas y críticas, donde valorar es el propósito y el adjetivo llega con razones.
- **Regla del comprobador:** `es.phrases.puffery`

### Conectores de relleno

- **Patrón:** «Además,», «Asimismo,», «Por otro lado,», «En este sentido,», «En este contexto,», «Dicho esto,», «Con esto en mente,», «De esta manera,» al comienzo de casi cada párrafo
- **Por qué se nota:** el conector no une nada; aparece por costumbre, uno por párrafo. «Dicho esto» y «con esto en mente» calcan *that said* y *with this in mind*.
- **En su lugar:** quitar los que no expresan una relación real; cuando la hay (causa, contraste, suma), usar el conector exacto y no repetirlo.
- **Ejemplo:** ✗ «Asimismo, la app permite exportar informes. En este sentido, los usuarios destacan esta función.» → ✓ «La app también exporta informes, una función que los usuarios destacan.»
- **Admisible cuando:** marca una relación real y aparece de vez en cuando; «por otro lado» después de «por un lado» es la pareja normal.
- **Regla del comprobador:** `es.phrases.connectors`, `es.rhythm.connector-chain`

### Anuncios de recorrido

- **Patrón:** «En este artículo exploraremos», «A lo largo de este artículo», «A continuación, te presentamos», «Veamos en detalle», «Sin más preámbulos», «Echemos un vistazo a», «Exploremos juntos», «¡Empecemos!»
- **Por qué se nota:** describe el texto en vez de empezarlo; en piezas breves ocupa medio párrafo.
- **En su lugar:** empezar por el primer punto. Si hay que orientar al lector, una frase que diga qué sabrá hacer al terminar.
- **Ejemplo:** ✗ «En este artículo exploraremos cinco formas de ahorrar en la factura de electricidad. ¡Empecemos!» → ✓ «Estas son cinco formas de ahorrar en la factura de electricidad.»
- **Admisible cuando:** manuales, tesis y guías largas, donde la introducción orienta de verdad.
- **Regla del comprobador:** `es.phrases.tour-guide`

### Moralejas de póster

- **Patrón:** «El futuro es prometedor», «El futuro ya está aquí», «Las posibilidades son infinitas», «El límite lo pones tú», «Solo el tiempo lo dirá», «El momento es ahora», «Juntos podemos lograrlo»
- **Por qué se nota:** frase de taza motivacional que podría cerrar cualquier texto.
- **En su lugar:** cerrar con el último dato, una consecuencia o una instrucción.
- **Ejemplo:** ✗ «La nueva línea de metro abrirá en 2027. Sin duda, el futuro de la movilidad es prometedor.» → ✓ «La nueva línea de metro abrirá en 2027.»
- **Admisible cuando:** discursos, brindis y arengas, donde el tono inspirador es el género.
- **Regla del comprobador:** `es.phrases.poster-moral`

### Restos del chat

- **Patrón:** «¡Claro! Aquí tienes…», «¡Por supuesto!», «¡Excelente pregunta!», «Espero que esto te sea útil», «Si tienes alguna otra pregunta, no dudes en preguntar», «¿Quieres que lo adapte a otro tono?», «Como modelo de lenguaje…», «Aquí tienes una versión mejorada:»
- **Por qué se nota:** son restos de la conversación con el asistente; pegados en un correo o un post, delatan el origen al instante.
- **En su lugar:** borrarlos siempre, junto con los marcadores sin rellenar: «[Nombre]», «[Empresa]», «XX/XX/XXXX».
- **Ejemplo:** ✗ «¡Claro! Aquí tienes el correo: Hola, Marta: …» → ✓ «Hola, Marta: …»
- **Admisible cuando:** nunca en el texto final; solo si el texto cita a propósito una conversación con un asistente.
- **Regla del comprobador:** `es.phrases.chatbot-leftover`

### Saludos y despedidas de plantilla

- **Patrón:** «Espero que este correo te encuentre bien», «No dudes en contactarnos», «Siéntete libre de escribirnos», «Estamos aquí para ayudarte», «Quedamos a tu entera disposición para cualquier duda o consulta», «Gracias de antemano por tu comprensión», «Te deseamos un excelente día»
- **Por qué se nota:** se apilan dos o tres al principio y al final del mensaje; «Espero que este correo te encuentre bien» calca *I hope this email finds you well* y «siéntete libre de», *feel free to*.
- **En su lugar:** una sola fórmula, la que use el autor o la casa: «Si tienes dudas, responde a este correo».
- **Ejemplo:** ✗ «No dudes en contactarnos si tienes alguna pregunta. ¡Estamos aquí para ayudarte!» → ✓ «Si tienes alguna pregunta, escríbenos.»
- **Admisible cuando:** cartas formales, donde «Quedo a su disposición» es la despedida corriente; el problema es la pila, no la fórmula.
- **Regla del comprobador:** `es.phrases.template-courtesy`

### Intensificadores de serie

- **Patrón:** «realmente», «verdaderamente», «increíblemente», «extremadamente», «sumamente», «altamente eficaz», «significativamente», «drásticamente», «de manera significativa»
- **Por qué se nota:** el modelo refuerza casi cada adjetivo; «altamente» y «significativamente» calcan *highly* y *significantly*.
- **En su lugar:** quitar el adverbio o sustituirlo por uno corriente («muy», «mucho», «bastante») que conserve la fuerza de la afirmación.
- **Ejemplo:** ✗ «Es una herramienta increíblemente intuitiva que reduce significativamente los errores.» → ✓ «Es una herramienta intuitiva que reduce mucho los errores.»
- **Admisible cuando:** «significativamente» tiene valor estadístico o «altamente» forma parte de una fórmula fija («altamente inflamable»).
- **Regla del comprobador:** `es.phrases.intensifiers`

### Jerga de presentación comercial

- **Patrón:** «sinergia», «ecosistema», «holístico», «solución integral», «robusto», «escalable», «disruptivo», «experiencia fluida», «sin fisuras», «propuesta de valor», «poner en valor», «apostar por»
- **Por qué se nota:** vocabulario de diapositiva aplicado a cualquier cosa; «sin fisuras» calca *seamless*.
- **En su lugar:** el término concreto: qué se conecta con qué, cuánta carga aguanta, qué se vende.
- **Ejemplo:** ✗ «Ofrecemos una solución integral y escalable que se integra sin fisuras en tu ecosistema.» → ✓ «Funciona con las herramientas que ya usas y crece con tu equipo.»
- **Admisible cuando:** la palabra es técnica en su campo: «ecosistema» en biología, «escalable» en arquitectura de sistemas, «apostar» cuando hay dinero en juego.
- **Regla del comprobador:** `es.phrases.buzzwords`

<a id="structures"></a>
## Estructuras de frase

### Contraste de doble tiempo

- **Patrón:** «no solo… sino también…», «No se trata solo de X, sino de Y», «No es X: es Y», «X no es solo un producto, es una forma de vida», «Más que una app, una comunidad»
- **Por qué se nota:** desmiente algo que nadie ha dicho para presentar lo que sí es; el modelo lo repite hasta en textos de cien palabras.
- **En su lugar:** afirmar directamente lo segundo, o unir ambas cosas con «y» si las dos son ciertas.
- **Ejemplo:** ✗ «El curso no solo enseña a programar, sino que también fomenta el pensamiento crítico.» → ✓ «El curso enseña a programar y a razonar con método.»
- **Admisible cuando:** el texto corrige de verdad una idea previa del lector, y solo una vez.
- **Regla del comprobador:** `es.structures.not-only`

### Tríadas automáticas

- **Patrón:** tres adjetivos, sustantivos o verbos seguidos: «rápido, seguro y eficiente», «innovar, crecer y transformar», «claridad, confianza y compromiso», tres viñetas por sección
- **Por qué se nota:** el número tres aparece aunque el contenido tenga dos elementos o cuatro; el tercero suele ser el más vago.
- **En su lugar:** tantos elementos como haya; si el tercero no añade nada, quitarlo.
- **Ejemplo:** ✗ «Una plataforma ágil, intuitiva y poderosa.» → ✓ «Una plataforma ágil e intuitiva.» (el texto no dice en qué consiste lo de «poderosa»)
- **Admisible cuando:** hay de verdad tres cosas y cada una significa algo distinto.
- **Regla del comprobador:** `es.structures.triads`

### Parejas de sinónimos

- **Patrón:** «claro y conciso», «eficaz y eficiente», «sencillo e intuitivo», «único y exclusivo», «dudas o consultas», «de forma rápida y sencilla», «de manera ágil y eficaz»
- **Por qué se nota:** dos palabras que dicen casi lo mismo, a menudo dentro de una perífrasis «de manera / de forma + adjetivo».
- **En su lugar:** elegir la palabra exacta; cambiar la perífrasis por un adverbio o por nada.
- **Ejemplo:** ✗ «Gestiona tus facturas de forma rápida y sencilla.» → ✓ «Gestiona tus facturas en pocos minutos.» (si el texto lo afirma) o «Gestiona tus facturas fácilmente.»
- **Admisible cuando:** la pareja es una fórmula fija del derecho o del ritual («sano y salvo», «usos y costumbres»).

### Preguntas retóricas y revelaciones escenificadas

- **Patrón:** «¿Alguna vez te has preguntado…?», «Imagina un mundo en el que…», «¿El resultado? …», «¿La clave? …», «¿Lo mejor? …», «¿Por qué? Porque…», «¿Cómo funciona? Muy sencillo:», «La respuesta es simple:», «Y aquí viene lo interesante:»
- **Por qué se nota:** el texto se hace preguntas que nadie ha planteado para responderlas en la línea siguiente y fabricar un suspense que el contenido no tiene; es un recurso de redes trasladado a cualquier género.
- **En su lugar:** dar la información en una frase declarativa y empezar por la respuesta o por el caso.
- **Ejemplo:** ✗ «Cambiamos el proveedor de envíos. ¿El resultado? Un 30 % menos de devoluciones.» → ✓ «Desde que cambiamos el proveedor de envíos, las devoluciones han bajado un 30 %.»
- **Admisible cuando:** una sola pregunta que el lector sí se hace, en divulgación, en un post o en una charla.
- **Regla del comprobador:** `es.structures.staged-reveal`

### «Ya sea que…» de traducción

- **Patrón:** «Ya sea que seas principiante o experto», «Ya sea que busques… o…», «Ya sea que estés en casa o en la oficina»
- **Por qué se nota:** calca *whether you're… or…*; en español la oración subordinada con «ya sea que» suena a doblaje.
- **En su lugar:** «Tanto si eres principiante como si tienes experiencia», «Seas principiante o experto», «Da igual que estés en casa o en la oficina».
- **Ejemplo:** ✗ «Ya sea que seas estudiante o profesional, esta guía es para ti.» → ✓ «Esta guía sirve tanto a estudiantes como a profesionales.»
- **Admisible cuando:** «ya sea» va con sustantivos o complementos, sin «que»: «ya sea en tren o en autobús» es español corriente.
- **Regla del comprobador:** `es.structures.ya-sea-que`

### Gerundios de remate

- **Patrón:** «…, convirtiéndose en el más vendido», «…, permitiendo así…», «…, garantizando…», «…, consolidándose como…», «…, lo que permite…», «…, lo cual demuestra…»
- **Por qué se nota:** la norma censura el gerundio de posterioridad (una acción que ocurre después o que es consecuencia de la principal), y la cadena de remates al final de cada frase es marca de estilo automático.
- **En su lugar:** dos oraciones, o un verbo conjugado con «y»: «se lanzó en 2020 y se convirtió en…».
- **Ejemplo:** ✗ «La empresa abrió su primera tienda en 2018, expandiéndose después a cinco países.» → ✓ «La empresa abrió su primera tienda en 2018 y después se expandió a cinco países.»
- **Admisible cuando:** el gerundio expresa simultaneidad o modo («salió corriendo», «trabaja escuchando música»); un «lo que permite» aislado tampoco es problema.
- **Regla del comprobador:** `es.structures.gerund-tail`

### Pasiva perifrástica

- **Patrón:** «fue realizado por», «fue desarrollado por el equipo», «ha sido diseñado para», «es utilizado por millones de personas», «serán enviados en las próximas horas»
- **Por qué se nota:** el español prefiere la voz activa o la pasiva refleja; la pasiva con «ser» en serie suena a traducción del inglés.
- **En su lugar:** voz activa cuando se sabe quién actúa; pasiva refleja («se enviarán») cuando no importa.
- **Ejemplo:** ✗ «El estudio fue realizado por la Universidad de Valdeolmos y fue publicado en 2023.» → ✓ «La Universidad de Valdeolmos hizo el estudio y lo publicó en 2023.»
- **Admisible cuando:** el agente es desconocido o irrelevante y la pasiva refleja resulta ambigua; textos jurídicos y científicos con convención propia.
- **Regla del comprobador:** `es.structures.periphrastic-passive`

### Nominalización y verbos comodín

- **Patrón:** «realizar la implementación de», «llevar a cabo una evaluación», «proceder a la apertura de», «hacer entrega de», «efectuar el pago», «la puesta en marcha de», «la toma de decisiones»
- **Por qué se nota:** convierte el verbo en sustantivo y lo cuelga de un verbo vacío («realizar», «llevar a cabo», «efectuar»); alarga la frase y la vuelve burocrática.
- **En su lugar:** el verbo pleno: «implementar», «evaluar», «abrir», «entregar», «pagar», «decidir».
- **Ejemplo:** ✗ «Se procederá a la realización de una revisión de los contratos.» → ✓ «Se revisarán los contratos.»
- **Admisible cuando:** el sustantivo es el tema («la toma de decisiones en equipos remotos» como título de un estudio).
- **Regla del comprobador:** `es.structures.nominalization`

### Calcos de verbo y sustantivo

- **Patrón:** «jugar un rol», «tomar lugar», «hacer sentido», «hacer la diferencia», «tomar ventaja de», «tomar acción», «dar soporte»
- **Por qué se nota:** traducen palabra por palabra *play a role*, *take place*, *make sense*, *make a difference*, *take advantage of*, *take action*.
- **En su lugar:** «desempeñar una función» o «influir», «tener lugar» o «celebrarse», «tener sentido», «marcar la diferencia», «aprovechar», «actuar», «ofrecer asistencia».
- **Ejemplo:** ✗ «Esta propuesta hace mucho sentido para el equipo.» → ✓ «Esta propuesta tiene mucho sentido para el equipo.»
- **Admisible cuando:** citas de habla real en es-US, donde «hacer sentido» forma parte de la voz del hablante.
- **Regla del comprobador:** `es.structures.calques`

### Calcos preposicionales

- **Patrón:** «a nivel de» sin niveles reales («a nivel de ventas», «a nivel personal»), «en base a», «en orden a», «en términos de», «a través de» para cualquier medio
- **Por qué se nota:** muletillas de informe que la norma desaconseja o que calcan *in terms of* y *in order to*; el modelo las usa en casi todas las frases.
- **En su lugar:** «en ventas», «en lo personal», «según», «a partir de» o «con base en», «para», «en cuanto a», «con», «mediante», «por».
- **Ejemplo:** ✗ «A nivel de ventas, en base a los datos del trimestre, hubo mejoras en términos de margen.» → ✓ «Según los datos del trimestre, las ventas mejoraron su margen.»
- **Admisible cuando:** hay niveles de verdad («a nivel del mar», «a nivel de usuario frente a nivel de administrador»).
- **Regla del comprobador:** `es.structures.prepositional-calques`

### «Basado en» por todas partes

- **Patrón:** «un enfoque basado en datos», «software basado en la nube», «una dieta basada en plantas», «una empresa basada en Madrid»
- **Por qué se nota:** traduce *based* en cualquier contexto; «basada en Madrid» por *based in Madrid* es calco directo.
- **En su lugar:** «que parte de los datos», «en la nube», «vegetal», «con sede en Madrid»; o reformular con el verbo que corresponda.
- **Ejemplo:** ✗ «Somos una startup basada en Bogotá con un modelo basado en suscripciones.» → ✓ «Somos una startup con sede en Bogotá que vende por suscripción.»
- **Admisible cuando:** «basado en» significa ‘que toma como base’ y aparece una vez: «una película basada en hechos reales».
- **Regla del comprobador:** `es.structures.basado-en`

### Falsos amigos

- **Patrón:** «aplicar para un puesto», «remover un archivo», «eventualmente» por ‘finalmente’, «asumir» por ‘suponer’, «realizar» por ‘darse cuenta’, «soportar un formato», «evidencia» por ‘pruebas’
- **Por qué se nota:** la palabra existe en español con otro sentido; el texto parece traducido y a veces dice otra cosa («eventualmente» es ‘quizá, de vez en cuando’).
- **En su lugar:** «solicitar» o «postularse», «quitar» o «eliminar», «al final» o «con el tiempo», «suponer», «darse cuenta», «admitir» o «ser compatible con», «pruebas».
- **Ejemplo:** ✗ «Eventualmente, el equipo realizó que la app no soportaba archivos PDF.» → ✓ «Con el tiempo, el equipo se dio cuenta de que la app no admitía archivos PDF.»
- **Admisible cuando:** el uso ya es jerga asentada en el gremio y en la variante: «soportar» en informática, «aplicar» en el español de EE. UU. coloquial, «evidencia» en contextos científicos y jurídicos de América.
- **Regla del comprobador:** `es.structures.calques`

### Posesivos innecesarios

- **Patrón:** «Levanta tu mano», «Lávate tus manos», «Cierra tus ojos», «Sacó su teléfono de su bolsillo», «Tu salud y tu bienestar son nuestra prioridad»
- **Por qué se nota:** el español usa el artículo con partes del cuerpo, prendas y objetos cuyo dueño ya está claro; el posesivo repetido es inglés.
- **En su lugar:** artículo o nada: «Levanta la mano», «Lávate las manos», «Sacó el teléfono del bolsillo».
- **Ejemplo:** ✗ «Introduce tu correo y tu contraseña, y pulsa tu botón de acceso.» → ✓ «Introduce tu correo y la contraseña, y pulsa el botón de acceso.»
- **Admisible cuando:** el posesivo distingue dueños («mi bicicleta, no la tuya») o da énfasis afectivo.
- **Regla del comprobador:** `es.structures.needless-possessive`

### «El mismo» como pronombre

- **Patrón:** «Revise el contrato y firme el mismo», «las conclusiones del mismo», «antes de usar el producto, lea las instrucciones del mismo», «la misma» referido a algo ya nombrado
- **Por qué se nota:** uso burocrático que la norma desaconseja; en textos generados aparece para evitar repetir el sustantivo.
- **En su lugar:** un pronombre normal («fírmelo»), un posesivo («sus instrucciones») o nada.
- **Ejemplo:** ✗ «Descargue el informe y revise los anexos del mismo.» → ✓ «Descargue el informe y revise sus anexos.»
- **Admisible cuando:** «mismo» tiene valor de identidad o énfasis: «el mismo día», «lo hizo ella misma».
- **Regla del comprobador:** `es.structures.el-mismo`

### Infinitivo de arranque

- **Patrón:** «Por último, destacar que…», «Señalar también que…», «Decir que…», «Recordar que el plazo…» como oración independiente
- **Por qué se nota:** el infinitivo sin verbo principal es un vicio de la radio y de las actas que la norma censura; el modelo lo copia en cierres y resúmenes.
- **En su lugar:** un verbo conjugado o nada: «Por último, el plazo termina el día 15».
- **Ejemplo:** ✗ «Por último, recordar que la inscripción es gratuita.» → ✓ «Por último, la inscripción es gratuita.»
- **Admisible cuando:** el infinitivo depende de algo elíptico pero claro, como en un titular («Cómo pedir la beca») o una instrucción («No fumar»).
- **Regla del comprobador:** `es.structures.intro-infinitive`

### «Es por eso que» y el «que» galicado

- **Patrón:** «Es por eso que elegimos…», «Es por esto que…», «Fue en 2019 que nació la idea», «Es aquí que entra en juego…»
- **Por qué se nota:** estructura enfática con «que» donde la norma pide «por lo que», «cuando», «donde»; el modelo la usa como transición fija.
- **En su lugar:** «Por eso elegimos…», «La idea nació en 2019», «Aquí entra…».
- **Ejemplo:** ✗ «Fue en 2019 que fundamos Talleres Brisa.» → ✓ «Fundamos Talleres Brisa en 2019.»
- **Admisible cuando:** «es por eso que» aparece en habla de es-419, donde está muy extendido; en un texto editado conviene la forma simple.
- **Regla del comprobador:** `es.structures.que-galicado`

<a id="rhythm"></a>
## Ritmo

### Frases cortadas por el mismo patrón

- **Patrón:** casi todas las oraciones miden entre 15 y 25 palabras y siguen el orden sujeto, verbo, complemento, con una subordinada al final
- **Por qué se nota:** la prosa humana alterna frases de cuatro palabras con otras de cuarenta; la uniformidad produce un zumbido que el lector nota aunque no sepa nombrarlo.
- **En su lugar:** fundir dos frases que dicen lo mismo, partir la más larga, dejar alguna muy corta donde haya que subrayar.
- **Ejemplo:** ✗ «La aplicación permite gestionar tareas de forma sencilla. El panel muestra el progreso del equipo en tiempo real. Las notificaciones avisan de los plazos más próximos.» → ✓ «Con la aplicación, gestionar tareas es sencillo. El panel muestra en tiempo real cómo avanza el equipo y, cuando se acerca un plazo, avisa.»
- **Admisible cuando:** instrucciones paso a paso, donde la regularidad ayuda a seguir el orden.
- **Regla del comprobador:** `es.rhythm.uniform-sentences`

### Párrafos gemelos

- **Patrón:** todos los párrafos tienen tres o cuatro frases y el mismo esquema: afirmación, explicación, consecuencia
- **Por qué se nota:** el texto parece rellenar una plantilla; ningún párrafo pesa más que otro, aunque las ideas no valgan lo mismo.
- **En su lugar:** dar más espacio a lo importante y despachar en una línea lo secundario; unir párrafos que tratan lo mismo.
- **Ejemplo:** ✗ cinco párrafos de tres frases sobre cinco ventajas de igual peso → ✓ dos párrafos sobre la ventaja principal y una frase que reúne las otras cuatro.
- **Admisible cuando:** fichas, glosarios y comparativas, donde la simetría es deliberada.
- **Regla del comprobador:** `es.rhythm.uniform-paragraphs`

### La moraleja de cada párrafo

- **Patrón:** el párrafo termina con una frase sentenciosa que repite su idea: «Al fin y al cabo, la tecnología está al servicio de las personas», «Porque cuidar de tu equipo es cuidar de tu negocio», «Y eso marca la diferencia»
- **Por qué se nota:** el lector ya entendió; el cierre sentencioso, repetido párrafo tras párrafo, suena a sermón.
- **En su lugar:** terminar el párrafo con el último dato o enlazar con el siguiente.
- **Ejemplo:** ✗ «…el seguro cubre la rotura de pantalla. Porque tu tranquilidad no tiene precio.» → ✓ «…el seguro cubre la rotura de pantalla.»
- **Admisible cuando:** una sola vez, en el párrafo final de un texto de opinión.

### Arranques repetidos

- **Patrón:** varios párrafos o frases seguidas empiezan igual: «Además…», «Esto…» («Esto permite…», «Esto significa…», «Esto demuestra…»), el mismo sujeto («La plataforma…, La plataforma…») o el mismo imperativo en cada viñeta
- **Por qué se nota:** la repetición del primer elemento es lo primero que capta un ojo que recorre la página.
- **En su lugar:** variar el arranque cambiando el orden de la frase, unir frases o sustituir el «Esto» por el sustantivo concreto.
- **Ejemplo:** ✗ «Esto permite ahorrar tiempo. Esto también reduce errores.» → ✓ «Así se ahorra tiempo y se cometen menos errores.»
- **Admisible cuando:** la anáfora es un recurso buscado en un discurso o un poema.
- **Regla del comprobador:** `es.rhythm.repeated-openers`

### Golpes de tres

- **Patrón:** fragmentos nominales seguidos de punto: «Sin permanencia. Sin letra pequeña. Sin sorpresas.», «Rápido. Seguro. Tuyo.», «Más ventas. Menos esfuerzo.»
- **Por qué se nota:** el eslogan entrecortado se cuela en correos, informes y documentación, donde no pinta nada.
- **En su lugar:** una frase completa que una los elementos con sus nexos.
- **Ejemplo:** ✗ «Nuestro plan es distinto. Sin permanencia. Sin letra pequeña.» → ✓ «Nuestro plan es distinto: no tiene permanencia ni letra pequeña.»
- **Admisible cuando:** el texto es un eslogan o un anuncio y el golpe aparece una vez.
- **Regla del comprobador:** `es.rhythm.staccato`

### Párrafos de una sola línea

- **Patrón:** cada frase forma un párrafo propio, con línea en blanco entre ellas, durante todo el texto
- **Por qué se nota:** es el formato de las publicaciones virales en redes profesionales; en un artículo o un correo trocea el razonamiento.
- **En su lugar:** agrupar las frases por idea en párrafos de dos a cinco oraciones.
- **Ejemplo:** ✗ «Hace un año dejé mi trabajo. ¶ No fue fácil. ¶ Pero aprendí algo.» (¶ marca un párrafo nuevo) → ✓ «Hace un año dejé mi trabajo. No fue fácil, pero aprendí algo.»
- **Admisible cuando:** una o dos líneas aisladas para dar peso a una frase concreta.

<a id="punctuation"></a>
## Puntuación y ortotipografía

### Raya pegada a la inglesa

- **Patrón:** «La herramienta—gratuita y abierta—funciona sin conexión», «Tres planes—básico, pro y empresa—para elegir», raya con espacio a ambos lados en un inciso: «la app — gratuita — funciona»
- **Por qué se nota:** en español la raya de apertura va separada de la palabra anterior y pegada al inciso; la de cierre, pegada al inciso y separada de lo que sigue. La raya sin espacios es convención inglesa.
- **En su lugar:** «La herramienta —gratuita y abierta— funciona sin conexión». La coma o el punto van detrás de la raya de cierre, que se escribe también cuando el inciso termina la oración: «pagó la cuenta —toda—.» En diálogo: «—Ya voy —dijo Ana.»
- **Ejemplo:** ✗ «El informe—que llegó tarde—tenía errores.» → ✓ «El informe, que llegó tarde, tenía errores.» o «El informe —que llegó tarde— tenía errores.»
- **Admisible cuando:** nunca en prosa editada; en código, nombres de archivo y texto citado de otro idioma, se respeta el original.
- **Regla del comprobador:** `es.punctuation.english-dash`, `es.punctuation.dash-habit`

### La raya como comodín

- **Patrón:** una raya por párrafo para cualquier pausa; guion corto o semirraya con espacios en lugar de raya («precio – y calidad», «rápido - y barato»); raya en lugar de los dos puntos que introducen una explicación
- **Por qué se nota:** el modelo abusa de la raya, y la semirraya (–) y el guion (-) no son rayas: el guion une palabras y la semirraya, intervalos («1990–1995»).
- **En su lugar:** coma, paréntesis o dos puntos, según la relación; la raya solo para incisos con más independencia que una coma, y no en cada párrafo.
- **Ejemplo:** ✗ «Solo hay una forma de mejorar – practicar cada día.» → ✓ «Solo hay una forma de mejorar: practicar cada día.»
- **Admisible cuando:** el autor usa rayas con frecuencia y las escribe bien; es su estilo y se conserva.
- **Regla del comprobador:** `es.punctuation.dash-habit`, `es.punctuation.hyphen-as-dash`

### Signos de apertura ausentes o fuera de sitio

- **Patrón:** «Que opinas?», «Increíble!», «Tienes dudas? Escríbenos», «¿Si no funciona, qué hago?», «¡Hola!!»
- **Por qué se nota:** el español abre preguntas y exclamaciones con ¿ y ¡, donde empieza la pregunta y no necesariamente al principio de la oración; los interrogativos llevan tilde (qué, cómo, cuándo).
- **En su lugar:** «¿Qué opinas?», «¡Increíble!», «Si no funciona, ¿qué hago?».
- **Ejemplo:** ✗ «Quieres saber mas? Visita nuestra web!» → ✓ «¿Quieres saber más? Visita nuestra web.»
- **Admisible cuando:** el autor escribe chats o mensajes informales sin signos de apertura y se trata de citarlo tal cual.
- **Regla del comprobador:** `es.punctuation.missing-opening-mark`

### Coma antes de «y» en las enumeraciones

- **Patrón:** «rápido, seguro, y eficiente», «Madrid, Lima, y Bogotá», «diseño, desarrollo, o soporte»
- **Por qué se nota:** la coma serial (*Oxford comma*) es inglesa; en español la enumeración se cierra con «y» u «o» sin coma.
- **En su lugar:** «rápido, seguro y eficiente».
- **Ejemplo:** ✗ «Trabajamos con madera, metal, y vidrio.» → ✓ «Trabajamos con madera, metal y vidrio.»
- **Admisible cuando:** la coma cierra un inciso o separa oraciones distintas («Compró pan, leche y huevos, y volvió a casa»), la «y» tiene valor adversativo o va antes de «etc.» (que sí lleva coma).
- **Regla del comprobador:** `es.punctuation.serial-comma`

### Mayúscula y teatro tras los dos puntos

- **Patrón:** «Lo mejor de todo: Es gratis.», «Mi consejo: Empieza hoy.», dos puntos de efecto en casi cada párrafo («La razón es simple: …», «Una cosa está clara: …»)
- **Por qué se nota:** tras los dos puntos el español sigue en minúscula; y la frase partida en anuncio y revelación repetida cansa.
- **En su lugar:** minúscula tras los dos puntos y, la mayoría de las veces, una frase sin anuncio.
- **Ejemplo:** ✗ «La razón es simple: Nadie lo había probado.» → ✓ «La razón es simple: nadie lo había probado.» o, mejor, «Nadie lo había probado.»
- **Admisible cuando:** van mayúsculas tras el saludo de una carta («Querida Ana:» y salto de línea), al empezar una cita literal («dijo: “Mañana”») y en fórmulas como «EXPONE:» o «CERTIFICA:».
- **Regla del comprobador:** `es.punctuation.capital-after-colon`

### Exclamaciones en serie

- **Patrón:** «¡Descubre nuestra nueva colección! ¡Inscríbete ya! ¡No te lo pierdas!», «¡¡Increíble!!», cierre de cada párrafo con exclamación
- **Por qué se nota:** el entusiasmo constante suena a anuncio de teletienda y resta valor a la única exclamación que podría importar.
- **En su lugar:** frases declarativas; como mucho, una exclamación por texto.
- **Ejemplo:** ✗ «¡Ya está aquí la versión 3.0! ¡Te va a encantar!» → ✓ «Ya está disponible la versión 3.0.»
- **Admisible cuando:** saludos y felicitaciones («¡Enhorabuena!»), diálogo y mensajes informales.
- **Regla del comprobador:** `es.punctuation.exclamations`

### Puntos suspensivos de intriga

- **Patrón:** «Y eso no es todo…», «Pero hay más...», «…y mucho más», «etc...», espacio antes de los puntos («palabra …») o dos puntos en lugar de tres («palabra..»)
- **Por qué se nota:** el suspense fingido sustituye al contenido; «etc.» y los puntos suspensivos dicen lo mismo y no se acumulan.
- **En su lugar:** dar el dato que se anuncia o cortar la frase; tres puntos pegados a la palabra anterior, o el carácter «…».
- **Ejemplo:** ✗ «Incluye plantillas, informes, etc...» → ✓ «Incluye plantillas, informes, etc.»
- **Admisible cuando:** enumeraciones abiertas, omisiones en citas marcadas con «[…]» y diálogos con titubeo.
- **Regla del comprobador:** `es.punctuation.ellipsis`

### Mayúsculas a la inglesa

- **Patrón:** «el 15 de Marzo», «el próximo Lunes», «hablamos Español», «los usuarios Mexicanos», «nuestro Director Comercial», sustantivos comunes con mayúscula de énfasis («la Ciberseguridad», «el Cliente»)
- **Por qué se nota:** en español van con minúscula los meses, los días, los idiomas, los gentilicios y, por lo general, los cargos; la mayúscula de énfasis es inglesa o publicitaria.
- **En su lugar:** «el 15 de marzo», «el próximo lunes», «hablamos español», «los usuarios mexicanos», «nuestro director comercial».
- **Ejemplo:** ✗ «La reunión es el Martes 3 de Junio.» → ✓ «La reunión es el martes 3 de junio.»
- **Admisible cuando:** el mes o el día forman parte de un nombre propio («Primero de Mayo» como festividad, «calle Doce de Octubre»), al principio de oración o en el nombre oficial de una institución.
- **Regla del comprobador:** `es.punctuation.capitalised-dates`

### Espacios de otras lenguas

- **Patrón:** espacio antes de ?, !, : o ; («¿Qué quieres ?», «Nota : …»), espacios dentro de las comillas angulares (« texto »), doble espacio entre frases
- **Por qué se nota:** es la tipografía francesa o el rastro de una plantilla; en español esos signos van pegados a la palabra que los precede, y las comillas, al texto que encierran.
- **En su lugar:** «¿Qué quieres?», «Nota: …», «texto» entre comillas sin espacios interiores.
- **Ejemplo:** ✗ «Atención : el plazo cierra mañana !» → ✓ «Atención: el plazo cierra mañana.»
- **Admisible cuando:** en código y en citas de texto francés, se respeta el original.
- **Regla del comprobador:** `es.punctuation.foreign-spacing`, `es.quotes.inner-spaces`

<a id="register"></a>
## Registro y tratamiento

### Tú y usted en el mismo texto

- **Patrón:** «Puedes cambiar la contraseña… Si usted lo prefiere…», «tu cuenta» y «su contraseña» en la misma frase, imperativos de tú («descarga») junto a imperativos de usted («seleccione»)
- **Por qué se nota:** el modelo cambia de tratamiento entre párrafos, o entre el cuerpo y la despedida; además, «su» queda ambiguo cuando el resto del texto tutea.
- **En su lugar:** elegir un tratamiento según la variante y el público, y mantenerlo en verbos, pronombres y posesivos.
- **Ejemplo:** ✗ «Puedes cambiar tu contraseña desde el perfil. Si lo prefiere, también puede llamarnos.» → ✓ «Puedes cambiar tu contraseña desde el perfil o, si lo prefieres, llamarnos.»
- **Admisible cuando:** el texto reproduce un diálogo entre personas que se tratan de forma distinta.
- **Regla del comprobador:** `es.register.tu-usted`

### Vosotros, ustedes y sus posesivos

- **Patrón:** «Si queréis… ustedes pueden», «os enviaremos… podrán», «vuestro pedido» en un texto para América, «ustedes tenéis» en un texto neutro
- **Por qué se nota:** en España el plural informal es «vosotros» y «ustedes» es formal; en América «ustedes» sirve para todo y «vosotros» suena extranjero. La mezcla delata un texto sin variante decidida.
- **En su lugar:** es-ES informal: «vosotros», «os», «vuestro»; es-ES formal y todo es-419: «ustedes», «les», «su».
- **Ejemplo:** ✗ «Gracias por elegirnos. Os enviaremos la confirmación y ustedes podrán cambiar la fecha.» → ✓ es-ES: «Gracias por elegirnos. Os enviaremos la confirmación y podréis cambiar la fecha.» / es-419: «Gracias por elegirnos. Les enviaremos la confirmación y podrán cambiar la fecha.»
- **Admisible cuando:** el texto es de Canarias o del occidente andaluz, donde «ustedes» es también el plural de confianza; o el autor escribe así en su habla.
- **Regla del comprobador:** `es.register.vosotros-ustedes`

### Disculpas y gratitud en cascada

- **Patrón:** «Lamentamos profundamente cualquier inconveniente que esto haya podido ocasionarle», «Agradecemos enormemente su paciencia y comprensión», «Su satisfacción es nuestra máxima prioridad», «le recordamos amablemente», «le rogamos amablemente que»
- **Por qué se nota:** la cortesía se infla hasta la servidumbre; «amablemente» calca *kindly* y, aplicado a uno mismo, resulta raro.
- **En su lugar:** una disculpa breve y concreta, y la información; «le recordamos que» basta.
- **Ejemplo:** ✗ «Lamentamos profundamente cualquier inconveniente que esto haya podido ocasionarle y le agradecemos enormemente su paciencia y comprensión.» → ✓ «Sentimos las molestias y le agradecemos la paciencia.»
- **Admisible cuando:** el error es grave y el autor quiere una disculpa extensa; entonces se mantiene, pero sin fórmulas repetidas.
- **Regla del comprobador:** `es.register.servile`

### Bombo publicitario

- **Patrón:** «¡Prepárate para vivir una experiencia revolucionaria!», «el mejor del mercado», «único en su clase», «sin precedentes», «cambiará tu vida», «nunca antes visto»
- **Por qué se nota:** superlativos que nadie podría demostrar y que el lector descuenta de inmediato, en textos que no son anuncios.
- **En su lugar:** conservar la promesa central del autor, quitar el decorado y, si un superlativo parece imposible de sostener, dejarlo y avisar.
- **Ejemplo:** ✗ «¡Prepárate para vivir una experiencia revolucionaria! El nuevo robot de cocina cambiará para siempre tu forma de cocinar.» → ✓ «El nuevo robot de cocina cambiará para siempre tu forma de cocinar.»
- **Admisible cuando:** el encargo es publicidad y el cliente quiere ese tono; aun así, uno por pieza.
- **Regla del comprobador:** `es.register.hype`, `es.register.announcement-gush`

### Coberturas apiladas

- **Patrón:** «podría posiblemente», «en cierta medida, podría decirse que», «es posible que tal vez», «generalmente suele», «parece indicar que podría», «hasta cierto punto, quizá»
- **Por qué se nota:** dos o tres atenuadores para una sola afirmación; el texto no se compromete ni con su propia duda.
- **En su lugar:** una sola cobertura, la que exprese el grado de certeza del autor.
- **Ejemplo:** ✗ «Este cambio podría, en cierta medida, contribuir posiblemente a mejorar los resultados.» → ✓ «Este cambio podría mejorar los resultados.»
- **Admisible cuando:** textos científicos o jurídicos donde cada matiz tiene un sentido preciso («los datos sugieren», «en principio»).
- **Regla del comprobador:** `es.register.hedge-stack`

### Empatía de plantilla

- **Patrón:** «Entiendo perfectamente tu frustración», «Es totalmente comprensible que te sientas así», «Lamento mucho que estés pasando por esto», «Tu pregunta es muy válida», «¡Qué buena idea!»
- **Por qué se nota:** validación automática antes de cualquier respuesta, idéntica para una queja grave y para una duda menor.
- **En su lugar:** reconocer el problema en una frase concreta y pasar a la solución.
- **Ejemplo:** ✗ «Entiendo perfectamente tu frustración y es totalmente comprensible que te sientas así. Lamentamos mucho lo ocurrido.» → ✓ «Siento lo ocurrido; entiendo que es frustrante.»
- **Admisible cuando:** el mensaje responde a algo doloroso (un duelo, una enfermedad) y la empatía es el contenido.
- **Regla del comprobador:** `es.register.template-empathy`

### Burocratés fuera de sitio

- **Patrón:** «Por medio de la presente», «Sirva la presente para», «Me dirijo a usted con el fin de», «Adjunto le remito», «En relación con lo anteriormente expuesto», «Sin otro particular»
- **Por qué se nota:** fórmulas de oficio administrativo en un correo entre compañeros o en un mensaje a un cliente que escribe de tú.
- **En su lugar:** el registro del resto del texto: «Te escribo para…», «Te adjunto…».
- **Ejemplo:** ✗ «Por medio de la presente me dirijo a ti para informarte de que el viernes no habrá reunión.» → ✓ «Te escribo para avisarte de que el viernes no habrá reunión.»
- **Admisible cuando:** escritos oficiales, instancias y cartas a la administración, donde son la norma del género.
- **Regla del comprobador:** `es.register.bureaucratese`

### Desdoblamientos a medias

- **Patrón:** «los/as usuarios/as» en una frase y masculino genérico en la siguiente, «todos y todas» solo en el saludo, arroba o «x» añadidas por el modelo («usuari@s»)
- **Por qué se nota:** el modelo inserta o retira formas inclusivas sin criterio, y la incoherencia salta más que cualquiera de las dos opciones.
- **En su lugar:** seguir la elección del autor o de la casa en todo el texto; si no hay elección clara, preferir sustantivos colectivos o epicenos («las personas usuarias», «el equipo», «la plantilla»).
- **Ejemplo:** ✗ «Los/as usuarios/as registrados/as recibirán un aviso. Cada usuario podrá elegir su plan.» → ✓ «Las personas registradas recibirán un aviso y cada una podrá elegir su plan.»
- **Admisible cuando:** el autor usa desdoblamientos de forma sistemática; se conservan tal cual.

<a id="quotes"></a>
## Comillas

La norma académica recomienda en todas las variantes las comillas angulares como primer nivel, las inglesas como segundo y las simples como tercero: «Me dijo: “Eso no es ‘urgente’, es para ayer”». La tabla recoge el uso real.

| Variante | Primer nivel | Segundo y tercer nivel | Espacios interiores | Signos tras la cita |
|---|---|---|---|---|
| es-ES, edición cuidada | «…» | “…”, luego ‘…’ | ninguno | punto, coma y punto y coma fuera: «…». |
| es-ES, prensa digital y web | «…» o “…”, según el medio | “…” o ‘…’ | ninguno | fuera |
| es-419, prensa, empresa y web | “…” | ‘…’ | ninguno | fuera: “…”. |
| es-419, libros | «…» o “…”, según la editorial | “…”, ‘…’ | ninguno | fuera |
| es-MX | “…” | ‘…’ | ninguno | fuera |
| Rioplatense | “…” | ‘…’ | ninguno | fuera |
| es-US | “…” | ‘…’ | ninguno | fuera; el punto dentro es contagio del inglés |
| Código, datos y texto plano | "…" rectas | '…' | no aplica | lo que pida la sintaxis |

Los signos de interrogación y exclamación van dentro si pertenecen a la cita, y el punto de la oración se escribe igualmente fuera: «Me preguntó: “¿Vienes?”.» Las comillas simples tienen además un uso propio en textos lingüísticos: encierran significados («gafas» significa ‘anteojos’).

### Tres sistemas en un mismo texto

- **Patrón:** «» en un párrafo, “” en otro y "" rectas en el siguiente; aperturas angulares con cierres ingleses («texto”)
- **Por qué se nota:** el modelo copia las comillas de cada fuente o de cada tramo de su entrenamiento; un editor humano unifica.
- **En su lugar:** un sistema por texto, el de la variante o el de la casa, con el orden de anidamiento correcto.
- **Ejemplo:** ✗ Lo llamó «un error» y después habló de un "malentendido". → ✓ Lo llamó «un error» y después habló de un «malentendido». (En un texto con comillas inglesas, “un error” y “malentendido”).
- **Admisible cuando:** se cita un documento que usa otro sistema y la cita es literal.
- **Regla del comprobador:** `es.quotes.systems`

### Comillas rectas en prosa editada

- **Patrón:** "texto" y 'texto' con los caracteres del teclado en un artículo, un informe o una web
- **Por qué se nota:** las rectas son de máquina de escribir y de código; en prosa publicada dan aspecto de borrador.
- **En su lugar:** comillas tipográficas de la variante.
- **Ejemplo:** ✗ "La reunión fue 'productiva'", dijo. → ✓ «La reunión fue “productiva”», dijo.
- **Admisible cuando:** código, comandos, JSON, CSV, mensajes de chat y cualquier sitio donde el carácter recto sea sintaxis.
- **Regla del comprobador:** `es.quotes.systems`

### Punto o coma dentro de la cita

- **Patrón:** `“un éxito.”`, `«muy pronto,»`, `«ya lo sé;»`, `“¿Vienes?”` sin punto detrás cuando la oración termina ahí
- **Por qué se nota:** el orden inglés (puntuación dentro de las comillas) es el error de comillas más frecuente en español traducido o generado.
- **En su lugar:** punto, coma, punto y coma y dos puntos después de la comilla de cierre.
- **Ejemplo:** ✗ El director lo calificó de “un éxito.” → ✓ El director lo calificó de “un éxito”.
- **Admisible cuando:** nunca en español editado; en citas en inglés dentro de un texto español se puede respetar la puntuación original del fragmento.
- **Regla del comprobador:** `es.quotes.punctuation-inside`

### Anidamiento al revés o repetido

- **Patrón:** `«… «…» …»` (angulares dentro de angulares), `“… “…” …”`, `“… «…» …”` en un texto que usa angulares como primer nivel, rectas en medio de tipográficas
- **Por qué se nota:** el orden `«“‘’”»` existe para que el lector sepa dónde empieza y termina cada cita; repetir el mismo signo o invertir el orden lo confunde.
- **En su lugar:** `«…“…‘…’…”…»` en es-ES cuidado; `“…‘…’…”` en el uso americano.
- **Ejemplo:** ✗ Escribió: «el lema era «menos es más»». → ✓ Escribió: «el lema era “menos es más”».
- **Admisible cuando:** el sistema de la casa es otro pero coherente, por ejemplo “” y luego ‘’ en todo el texto.
- **Regla del comprobador:** `es.quotes.same-mark-nesting`

### Comillas de énfasis y para extranjerismos

- **Patrón:** «nuestro equipo “experto”», «un servicio “premium”», «el llamado “engagement”», comillas para resaltar palabras corrientes
- **Por qué se nota:** las comillas de énfasis se leen como ironía («experto», entre comillas, sugiere que no lo es); los extranjerismos crudos van en cursiva según la norma.
- **En su lugar:** sin comillas para el énfasis; cursiva para el extranjerismo crudo (*engagement*) o, mejor, la palabra española si existe («la interacción»).
- **Ejemplo:** ✗ «Ofrecemos un trato “personalizado” y un “feedback” constante.» → ✓ «Ofrecemos un trato personalizado y comentarios constantes.»
- **Admisible cuando:** la ironía es intencionada o se cita la palabra de otro («lo que él llama “éxito”»).

<a id="variants"></a>
## Variantes regionales

Ninguna variante es más correcta que otra. El fallo típico del texto generado no es elegir mal, sino no elegir: mezcla rasgos de varias en un mismo párrafo.

| Rasgo | es-ES | es-419 general | es-MX | Rioplatense | es-US |
|---|---|---|---|---|---|
| Tú de confianza | tú | tú | tú | vos: tenés, podés, mirá | tú |
| Plural de confianza | vosotros (os, vuestro) | ustedes | ustedes | ustedes | ustedes |
| Pasado de hoy | «hoy he terminado» | «hoy terminé» | «hoy terminé» | «hoy terminé» | «hoy terminé» |
| Comillas habituales | «» | “” | “” | “” | “” |
| Separador decimal | coma: 3,5 | según el país | punto: 3.5 | coma: 3,5 | punto: 3.5 |
| Equipo informático | ordenador | computadora (computador en Chile y Colombia) | computadora | computadora | computadora |
| Teléfono | móvil | celular | celular | celular | celular |
| Vehículo | coche | carro, auto | coche, carro, auto | auto | carro |
| Llevar el vehículo | conducir | manejar | manejar | manejar | manejar |
| Asentir | vale, de acuerdo | está bien, de acuerdo | de acuerdo; sale, va (coloquial) | dale, de acuerdo | okey, está bien |
| Bebida de fruta | zumo | jugo | jugo | jugo | jugo |
| Lentes graduadas | gafas | lentes, anteojos | lentes | anteojos | lentes |
| Vivienda en un edificio | piso | departamento, apartamento | departamento | departamento | apartamento |
| Dejar el vehículo | aparcar | estacionar, parquear | estacionar | estacionar | parquear, estacionar |
| Interfaz | pulsar, iniciar sesión | presionar, ingresar | dar clic, ingresar | hacer clic, ingresar | hacer clic, ingresar |
| «coger» | neutro: «coger el tren» | evitar: vulgar en buena parte de América | evitar | evitar | evitar |
| Fechas | 30/11/2026 | 30/11/2026 | 30/11/2026 | 30/11/2026 | 30/11/2026; 11/30/2026 en formularios de EE. UU. |

El voseo rioplatense es la forma normal de la publicidad y la conversación en Argentina y Uruguay; los textos formales usan «usted». También hay voseo en Centroamérica, con usos propios en cada país. En es-US conviven el español de origen mexicano, caribeño y centroamericano con calcos del inglés que en el habla son normales («aplicar para», «llamar para atrás»); en textos institucionales se prefieren las formas generales.

### Vocabulario de dos orillas

- **Patrón:** «ordenador» y «computadora» en el mismo texto, «móvil» junto a «manejar», «coche» y «carro» alternando, «vale» en un texto para México, «ahorita» o «platicar» en uno para España
- **Por qué se nota:** el modelo no fija la variante y cada frase sale de una fuente distinta; el lector nativo lo detecta en la primera palabra ajena.
- **En su lugar:** decidir la variante a partir del texto, del público o de lo que pida el usuario, y pasar todo el vocabulario a ella.
- **Ejemplo:** ✗ «Descarga la app en tu móvil y, cuando manejes, actívala desde el celular.» → ✓ es-ES: «Descarga la app en el móvil y actívala cuando conduzcas.» / es-419: «Descarga la app en el celular y actívala cuando manejes.»
- **Admisible cuando:** el texto habla de la propia variación o cita a hablantes de varios países.
- **Regla del comprobador:** `es.variants.vocabulary`

### Voseo a medias

- **Patrón:** «Si querés, escríbenos», «¿Tienes dudas? Consultá la guía», «vos podés… tu cuenta… ¿sabes?», imperativos de tú y de vos en la misma lista
- **Por qué se nota:** un texto rioplatense alterna presentes de vos con imperativos de tú; en Argentina eso suena a traducción hecha fuera.
- **En su lugar:** voseo completo y coherente: «Si querés, escribinos», «¿Tenés dudas? Consultá la guía». El pronombre átono y el posesivo siguen siendo «te» y «tu».
- **Ejemplo:** ✗ «Si querés probarlo, regístrate y elegí tu plan.» → ✓ «Si querés probarlo, registrate y elegí tu plan.»
- **Admisible cuando:** el autor mezcla a propósito, como hacen muchos hablantes en el chat; en la negación, «no te preocupes» es tan rioplatense como «no te preocupés».
- **Regla del comprobador:** `es.register.vos-tu`

### Pasados cruzados

- **Patrón:** en es-ES, «Esta mañana hablé con el cliente y he enviado la propuesta»; en es-419, «Hoy he terminado el informe» en un texto que en lo demás usa el indefinido
- **Por qué se nota:** en el español peninsular general, lo ocurrido hoy va en pretérito perfecto («he terminado»); en América, en indefinido («terminé»). La mezcla dentro de un mismo texto delata la falta de variante.
- **En su lugar:** es-ES: «Esta mañana he hablado con el cliente y he enviado la propuesta»; es-419: «Hoy terminé el informe».
- **Ejemplo:** ✗ «Hoy lanzamos la versión 2.1 y hemos corregido 14 errores.» → ✓ es-ES: «Hoy hemos lanzado la versión 2.1 y hemos corregido 14 errores.» / es-419: «Hoy lanzamos la versión 2.1 y corregimos 14 errores.»
- **Admisible cuando:** el autor es de Galicia, Asturias, León o Canarias, donde el indefinido para hoy es habitual; se respeta su uso.

### Español neutro de ninguna parte

- **Patrón:** «Ingrese a su cuenta y presione el botón» en una app para España; «Pulsa en el enlace y accede a tu perfil de usuario» en una para México; «usted» rígido en una marca joven que tutea en todo lo demás
- **Por qué se nota:** el registro de doblaje o de manual traducido no suena a ningún país; en España, además, «ingresar» se entiende como ‘meter dinero’ o ‘internar en un hospital’.
- **En su lugar:** es-ES: «Inicia sesión y pulsa el botón»; es-MX: «Ingresa a tu cuenta y da clic en el botón»; es-419 general: «Ingresa a tu cuenta y haz clic en el botón».
- **Ejemplo:** ✗ «Para ingresar, presione el botón verde.» (app para España) → ✓ «Para entrar, pulsa el botón verde.»
- **Admisible cuando:** el encargo pide un neutro internacional (doblaje, manuales para varios mercados); entonces se busca el término menos marcado y se mantiene.
- **Regla del comprobador:** `es.variants.americas-interface`

### Palabras que cambian de sentido al cruzar

- **Patrón:** «coger el autobús» en un texto para América; «pararse» por ‘ponerse de pie’ en España (allí es ‘detenerse’); «torta» (pastel en el Cono Sur, sándwich en México); «carro» (en España, el del supermercado); «guagua» (autobús en Canarias y el Caribe, bebé en Chile y los Andes)
- **Por qué se nota:** la frase es correcta en una variante y chocante, cómica o vulgar en otra; el modelo no tiene en cuenta al lector.
- **En su lugar:** la palabra de la variante del texto («tomar el autobús», «ponerse de pie») o una general si el público es mixto.
- **Ejemplo:** ✗ «Coge el carrito y ve a la caja 3.» (texto para México) → ✓ «Toma el carrito y ve a la caja 3.»
- **Admisible cuando:** el texto y su público son de la misma variante que la palabra.
- **Regla del comprobador:** `es.variants.coger`

### Números, fechas y monedas de otra variante

- **Patrón:** «3.5 %» y «1,200 clientes» en un texto para España; «12/05/2026» sin aclarar si es mayo o diciembre en un texto para EE. UU.; «$» sin especificar en un texto que circula entre México, Argentina y EE. UU.
- **Por qué se nota:** el modelo copia el formato inglés o el de otra variante; con el signo «$» puede cambiar el importe real (peso mexicano, peso argentino o dólar).
- **En su lugar:** el formato de la variante (es-ES: «3,5 %», «1200 clientes»; es-MX: «3.5 %», «1,200 clientes»); el código de moneda (USD, MXN, ARS) cuando haya ambigüedad; la fecha con el mes en letra si el público es mixto.
- **Ejemplo:** ✗ «El plan cuesta $15 al mes.» (texto para Argentina y México a la vez) → ✓ «El plan cuesta 15 USD al mes.» (solo si el original se refiere a dólares; si no consta, se pregunta)
- **Admisible cuando:** la casa tiene un libro de estilo con otro criterio; se sigue el libro.
- **Regla del comprobador:** `es.variants.number-format`

<a id="formatting"></a>
## Formato

### Negritas en cada párrafo

- **Patrón:** dos o tres expresiones en negrita por párrafo, negrita en frases enteras, viñetas que empiezan todas con `**Etiqueta:**`
- **Por qué se nota:** si todo se resalta, nada destaca; el texto parece una diapositiva o un resumen escolar.
- **En su lugar:** quitar casi todas; dejar, como mucho, una por sección para un término que el lector deba encontrar al volver.
- **Ejemplo:** ✗ `La **seguridad** es nuestra **prioridad absoluta** y trabajamos con **cifrado de extremo a extremo**.` → ✓ `La seguridad es nuestra prioridad y trabajamos con cifrado de extremo a extremo.`
- **Admisible cuando:** advertencias en documentación técnica, términos definidos en un glosario o interfaces donde la negrita indica un botón.
- **Regla del comprobador:** `es.formatting.bold-sprinkle`, `es.formatting.bold-lead-list`

### Emojis y almohadillas como adorno

- **Patrón:** viñetas que empiezan por 🚀, ✅, 💡, 🔥, 👉; un emoji en cada encabezado; cierre con tres o más etiquetas (`#Innovación #Liderazgo #Éxito`)
- **Por qué se nota:** decoración de plantilla de redes trasladada a correos, informes y documentación.
- **En su lugar:** viñetas normales o prosa; en redes, los emojis y etiquetas que el autor use de verdad, sin ponerlos en cada línea.
- **Ejemplo:** ✗ `🚀 Rapidez ✅ Seguridad 💡 Innovación` → ✓ «Es rápido, seguro e innovador.»
- **Admisible cuando:** el autor los usa así en sus propias publicaciones, o el canal lo pide (un aviso interno en un chat de equipo).
- **Regla del comprobador:** `es.formatting.emoji-bullets`, `es.formatting.emoji`, `es.formatting.hashtag-stack`

### Encabezados en textos breves

- **Patrón:** `## Introducción`, `## Desarrollo`, `## Conclusión` en un correo de 200 palabras o en un post; un encabezado por cada párrafo
- **Por qué se nota:** el modelo estructura todo como un artículo de ayuda, aunque el texto se lea de una vez.
- **En su lugar:** párrafos bien ordenados; encabezados solo si el texto es largo y el lector va a buscar una parte concreta.
- **Ejemplo:** ✗ un correo con `## Contexto`, `## Propuesta` y `## Próximos pasos` de dos líneas cada uno → ✓ tres párrafos sin encabezados.
- **Admisible cuando:** documentación, informes largos, preguntas frecuentes y cualquier texto que se consulta en lugar de leerse.
- **Regla del comprobador:** `es.formatting.guide-heading`

### Mayúsculas de título a la inglesa

- **Patrón:** «Cómo Elegir El Mejor Seguro Para Tu Hogar», «Guía Completa De Marketing Digital», «Nuestros Servicios», botones como «Enviar Solicitud»
- **Por qué se nota:** en español los títulos y encabezados llevan mayúscula solo en la primera palabra y en los nombres propios.
- **En su lugar:** «Cómo elegir el mejor seguro para tu hogar», «Guía completa de marketing digital», «Enviar solicitud».
- **Ejemplo:** ✗ `## Ventajas De Trabajar Con Nosotros` → ✓ `## Ventajas de trabajar con nosotros`
- **Admisible cuando:** el encabezado contiene nombres propios o de marca («Novedades de Panadería Olmo»), o títulos de publicaciones periódicas («El Diario de Valdeolmos»).
- **Regla del comprobador:** `es.formatting.title-case`

### Viñetas para lo que es prosa

- **Patrón:** un razonamiento troceado en viñetas de fragmentos, listas anidadas para tres ideas, cada viñeta con la misma longitud y la misma estructura
- **Por qué se nota:** la lista elimina los nexos (porque, aunque, así que) que hacen comprensible un argumento.
- **En su lugar:** prosa cuando hay causa, contraste o secuencia; listas para pasos, requisitos o elementos paralelos.
- **Ejemplo:** ✗ `- Mayor alcance` / `- Menos costes` / `- Mejor imagen` como argumento de un correo → ✓ «Así llegaríamos a más clientes, gastaríamos menos y la marca saldría reforzada.»
- **Admisible cuando:** el contenido es de verdad una lista: ingredientes, pasos, requisitos, opciones.

### Resúmenes que repiten el texto

- **Patrón:** sección final `## En resumen` o `## Puntos clave` con viñetas que repiten los párrafos; «TL;DR» al principio y al final; una conclusión que copia la introducción
- **Por qué se nota:** el lector acaba de leer lo mismo; en textos breves, el resumen duplica la extensión sin añadir nada.
- **En su lugar:** quitar el resumen en textos breves; en los largos, un resumen al principio que no repita frases literales.
- **Ejemplo:** ✗ un post de 300 palabras que termina con `**Puntos clave:**` y cuatro viñetas → ✓ el post termina en su último párrafo.
- **Admisible cuando:** informes ejecutivos, artículos científicos y documentación larga, donde el resumen es parte del género.
- **Regla del comprobador:** `es.formatting.closing-heading`
