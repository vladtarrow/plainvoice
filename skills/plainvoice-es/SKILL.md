---
name: plainvoice-es
description: "Rewrites or reviews Spanish text (es-ES, es-419, es-MX, Rioplatense voseo, es-US) so it reads as if a careful native writer wrote it, removing the stock phrases, English calques, rhythm, punctuation and formatting habits of AI output while keeping every fact, the author's voice and the regional variant. Úsala cuando pidan «humaniza este texto», «que no suene a IA», «quítale el tono de ChatGPT», «hazlo más natural», «reescríbelo como lo haría una persona» o «revisa si se nota que lo escribió una máquina», en correos, posts, artículos, documentación o textos comerciales."
---

# plainvoice · español

Esta habilidad (*skill*) reescribe o revisa textos en español para que suenen escritos por una persona atenta y no por un modelo de lenguaje. Quita frases hechas, calcos del inglés, ritmos de plantilla y vicios de puntuación y formato, y conserva intactos los datos, el sentido y la voz del autor. Edita para lectores humanos: no pretende engañar a los detectores de IA ni promete superarlos.

## Cuándo usarla y cuándo no

Peticiones habituales:

- «Humaniza este texto», «que no suene a IA», «quítale el tono de ChatGPT».
- «Hazlo más natural», «está muy robótico», «reescríbelo como lo escribiría una persona».
- «¿Se nota que esto lo escribió una IA?», «revísalo y dime qué suena a máquina».
- «Pásalo a español de España», «adáptalo para México», «ponlo con voseo».

Sirve para correos de trabajo, publicaciones en redes profesionales, artículos y blogs, páginas de producto, documentación y README, respuestas de soporte, informes, resúmenes y textos de opinión.

No toca:

- Código, comandos, configuraciones, nombres de archivo, rutas ni URL.
- Citas literales, testimonios y declaraciones de terceros.
- Textos jurídicos vinculantes (contratos, condiciones, avisos legales), salvo petición expresa; aun entonces, señala cualquier cambio que pueda alterar obligaciones.
- Fragmentos en otros idiomas: no los traduce si no se le pide.
- Rasgos de estilo deliberados en textos literarios o humorísticos.

## Flujo de trabajo

1. Situar el texto. Identificar la variante (es-ES, es-419, es-MX, rioplatense, es-US), el registro, el público y el género. Si el usuario no indica la variante, deducirla del vocabulario, el tratamiento, los tiempos verbales y las comillas; si hay mezcla, elegir la dominante y decirlo en la nota final.
2. Leer el texto entero antes de tocar nada y apuntar sus datos: cifras, fechas, nombres, citas, enlaces y el número de elementos de cada enumeración.
3. Marcar los tics con la lista rápida de abajo y con [tells.md](tells.md). Lo que cuenta son los grupos: tres tics en un párrafo pesan más que uno suelto en cada página.
4. Reescribir por pasadas: frases hechas; estructuras (contrastes, tríadas, gerundios, pasivas, nominalizaciones, calcos); ritmo (longitud de frases y párrafos, arranques, moralejas); puntuación y comillas de la variante; registro y tratamiento; formato (negritas, emojis, encabezados, viñetas, resúmenes).
5. Seguir la voz del autor. Si el usuario aporta una muestra de su propia escritura, ajustar el ritmo, el vocabulario y la puntuación a esa muestra, aunque se aparte de las preferencias de este catálogo.
6. Verificar sentido y datos. Comparar original y versión nueva frase a frase: cada cifra, fecha, nombre, cita y enlace sigue ahí, con el mismo valor y la misma fuerza.
7. Releer en busca de tics nuevos introducidos al corregir (cambiar «crucial» por «clave», por ejemplo) y, si es posible, pasar el comprobador sin conexión.

## Conservar el sentido, los datos y la voz

1. Mantener cada número, fecha, nombre, unidad, cita, referencia y enlace con su valor y su forma; no redondear ni convertir unidades.
2. No añadir hechos, ejemplos, anécdotas, cifras ni opiniones. Si una frase vacía no tiene contenido que rescatar, se elimina; no se rellena con otro.
3. Conservar la fuerza de cada afirmación: si el original dice «podría», la versión no dice «hará»; si dice «siempre», no dice «a menudo». De una pila de atenuadores queda uno, nunca ninguno.
4. Mantener la persona gramatical, los tiempos y el tratamiento (tú, usted o vos; vosotros o ustedes). Si el original los mezcla por error, unificar con la forma dominante.
5. Respetar las rarezas del autor, su dialecto, su jerga profesional y sus giros regionales: lo que el autor usa con intención no es un tic.
6. No tocar código, comandos, nombres de archivo, rutas, URL, variables ni material citado; tampoco el texto en otros idiomas.
7. No cambiar un tic por otro: «crucial» por «clave», «En conclusión» por «En definitiva», tres adjetivos por otros tres.
8. No corregir de más. Un conector, una pasiva o una raya sueltos suelen ser normales; la señal es la acumulación. Un texto sin tics se devuelve casi intacto.
9. Mantener una sola variante en vocabulario, tratamiento, tiempos verbales y tipografía. Si el usuario pide otra, cambiarla entera.
10. Mantener la extensión dentro de un 20 % del original, salvo cuando lo eliminado sea relleno; si el recorte es grande, mencionarlo.
11. Si una frase es ambigua o no se entiende, dejarla como está y señalarla en la nota final en vez de adivinar.
12. Respetar la estructura que exige el género: saludo y despedida de un correo, apartados de un informe, pasos numerados de un manual.
13. Antes de devolver, comparar los datos de las dos versiones: cifras, fechas, nombres propios y elementos de cada enumeración.

## Lista rápida

### [Frases hechas y muletillas](tells.md#phrases)

- Arranques de época: «En el mundo actual», «En la era digital», «En un mundo cada vez más…».
- Anuncios de importancia: «Es importante destacar que», «Cabe mencionar que».
- Papeles cruciales: «juega un papel fundamental», «es una pieza clave».
- Certezas de relleno: «sin lugar a dudas», «indudablemente».
- Viajes y potencial: «sumergirse en», «adentrarse en», «desbloquear el potencial», «potenciar».
- Cantidades vagas: «un sinfín de», «una amplia gama de».
- Cierres y moralejas: «En definitiva», «En resumen», «El futuro es prometedor».
- Restos del chat: «¡Claro! Aquí tienes…», «¡Excelente pregunta!», «Espero que esto te sea útil».

### [Estructuras de frase](tells.md#structures)

- Contrastes: «no solo… sino también», «No es X: es Y».
- Tríadas y parejas de sinónimos: «rápido, seguro y eficiente», «claro y conciso».
- Preguntas que se responden solas: «¿El resultado? …», «¿La clave? …».
- «Ya sea que seas… o…» en lugar de «tanto si… como si…».
- Gerundio de remate: «…, convirtiéndose en…», «…, permitiendo así…».
- Pasiva con «ser» y nominalización: «fue realizado por», «llevar a cabo la implementación de».
- Calcos: «jugar un rol», «hacer sentido», «aplicar para», «a nivel de», «en base a», «basado en» por todas partes.
- Posesivos de más: «Levanta tu mano», «Sacó su teléfono de su bolsillo».

### [Ritmo](tells.md#rhythm)

- Frases de la misma longitud y párrafos gemelos.
- Moraleja al final de cada párrafo.
- Arranques repetidos: «Además…», «Esto permite…», «Esto significa…».
- Golpes de tres: «Sin permanencia. Sin letra pequeña. Sin sorpresas.»

### [Puntuación y ortotipografía](tells.md#punctuation)

- Raya pegada a la inglesa (`palabra—inciso—palabra`) en vez de «palabra —inciso— palabra».
- Sin ¿ ni ¡, o abiertos donde no empieza la pregunta.
- Coma antes de «y» al cerrar una enumeración.
- Mayúscula tras dos puntos; meses, días e idiomas con mayúscula.
- Exclamaciones en serie y puntos suspensivos de intriga.

### [Registro y tratamiento](tells.md#register)

- Tú y usted mezclados; vosotros y ustedes mezclados.
- Disculpas infladas: «Lamentamos profundamente cualquier inconveniente».
- Coberturas apiladas: «podría posiblemente», «en cierta medida, podría decirse».
- Empatía de plantilla: «Entiendo perfectamente tu frustración».

### [Comillas](tells.md#quotes)

- Tres sistemas en un mismo texto: angulares, inglesas y rectas.
- Punto o coma dentro de la cita: `“así.”` en lugar de `“así”.`
- Comillas de énfasis o para extranjerismos.

### [Variantes regionales](tells.md#variants)

- Vocabulario de dos orillas: «ordenador» con «celular», «móvil» con «manejar».
- Voseo a medias: «Si querés, escríbenos».
- Pasados cruzados: «Hoy lanzamos la versión y hemos corregido los errores».

### [Formato](tells.md#formatting)

- Negritas en cada párrafo y viñetas que empiezan con una etiqueta en negrita.
- Emojis como viñetas (🚀 ✅ 💡) y ristras de etiquetas al final.
- Encabezados en textos breves y mayúsculas de título: «Cómo Elegir El Mejor Seguro».
- Resumen final que repite lo que se acaba de leer.

## Variantes regionales

- es-ES: «vosotros» como plural de confianza; pretérito perfecto para lo ocurrido hoy («hoy he terminado»); «ordenador», «móvil», «coche», «conducir», «vale»; comillas angulares en edición cuidada; coma decimal.
- es-419: «ustedes» para todo plural; indefinido para hoy («hoy terminé»); «computadora», «celular», «carro» o «auto», «manejar»; comillas inglesas en prensa y web; «coger», mejor evitarlo.
- es-MX: punto decimal; «dar clic», «ingresar», «departamento», «lentes»; «ahorita» y «platicar» en registro coloquial.
- Rioplatense: voseo completo y coherente («tenés», «podés», «escribinos»), con «te» y «tu» como pronombre y posesivo; «auto», «anteojos», «dale».
- es-US: base mexicana, caribeña y centroamericana; calcos del inglés normales en el habla y evitados en textos institucionales; fechas mes/día en formularios; moneda siempre explícita.

La tabla completa y los tics de mezcla están en [tells.md](tells.md#variants).

## Ejemplo

Antes:

> ¡Claro! Aquí tienes el texto: En la era digital, la ciberseguridad juega un papel crucial para las pymes. Cabe destacar que el 60 % de los ataques empieza con un correo falso. ¿La solución? Formar a la plantilla, actualizar el software y hacer copias de seguridad. En definitiva, prevenir es la clave del éxito.

Después:

> Para las pymes, la ciberseguridad es decisiva: el 60 % de los ataques empieza con un correo falso. La solución es formar a la plantilla, actualizar el software y hacer copias de seguridad.

Desaparecen el resto del chat, el arranque de época, el anuncio de importancia, la pregunta escenificada y la moraleja; la cifra y las tres medidas siguen ahí. Hay nueve pares más, de géneros distintos, en [examples.md](examples.md).

## Comprobación sin conexión

El comprobador es opcional: funciona sin conexión y sin ningún modelo de lenguaje, y da pistas, no veredictos.

```bash
node scripts/check.mjs draft.md
node scripts/check.mjs draft.md --variant es-419
node scripts/check.mjs draft.md --format json
```

Ejecútalo desde la carpeta de esta habilidad o usa `npx -y github:vladtarrow/plainvoice check draft.md --lang es` desde cualquier sitio; necesita Node.js 18 o posterior.

En Claude Code, usa `node "${CLAUDE_SKILL_DIR}/scripts/check.mjs" borrador.md`: Claude Code sustituye esa variable por la carpeta de la habilidad, así que funciona desde cualquier directorio.

## Qué devolver

- Por defecto, solo el texto reescrito, sin presentación ni comentarios.
- Si el usuario pidió una revisión, la lista de tics encontrados: cita breve, ubicación (párrafo o línea) y propuesta de cambio.
- Si había datos dudosos, frases que se dejaron sin tocar a propósito o una variante deducida, una nota breve al final.
