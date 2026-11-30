import { describe, expect, test } from 'bun:test';
import { check } from '../src/engine';
import { findings, fixture, ids, pack, testRuleCases, type RuleCase } from './helpers';

const L = 'es';

describe('es fixtures', () => {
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
    expect(at('es.formatting.title-case')).toEqual([1]);
    expect(at('es.phrases.era-opener')).toEqual([3]);
    expect(at('es.phrases.importance-announcement')).toEqual([5, 13]);
    expect(at('es.structures.staged-reveal')).toEqual([5]);
    expect(at('es.punctuation.english-dash')).toEqual([7]);
    expect(at('es.formatting.bold-lead-list')).toEqual([9]);
    expect(at('es.phrases.chatbot-leftover')).toEqual([19]);
  });
});

const CASES: RuleCase[] = [
  // phrases
  { rule: 'es.phrases.era-opener', hit: 'En la era digital, la privacidad importa.', miss: 'Hoy hay menos pobreza extrema que en 1990.' },
  { rule: 'es.phrases.importance-announcement', hit: 'Cabe destacar que la oferta termina el viernes.', miss: 'La oferta termina el viernes.' },
  { rule: 'es.phrases.crucial-role', hit: 'La logística juega un papel crucial en el comercio electrónico.', miss: 'Desempeña el papel de Yerma en la obra.' },
  { rule: 'es.phrases.filler-certainty', hit: 'Sin lugar a dudas, es la mejor opción.', miss: 'Es la mejor opción para equipos pequeños.' },
  { rule: 'es.phrases.wrap-up', hit: 'En definitiva, planificar ahorra disgustos.', miss: 'Lo resumió en definitiva como un error.' },
  { rule: 'es.phrases.immersion', hit: 'Hoy nos sumergimos en el fascinante mundo de las hojas de cálculo.', miss: 'Hoy hablamos de hojas de cálculo.' },
  { rule: 'es.phrases.unlock-potential', hit: 'Lleva tu negocio al siguiente nivel.', miss: 'Haz crecer tu negocio.' },
  { rule: 'es.phrases.buzzwords', hit: 'Una solución integral que se integra sin fisuras.', miss: 'Una solución integral.' },
  { rule: 'es.phrases.vague-quantity', hit: 'Ofrecemos una amplia gama de servicios.', miss: 'Ofrecemos diseño web y alojamiento.' },
  { rule: 'es.phrases.puffery', hit: 'La feria es un testimonio de la diversidad de la ciudad.', miss: 'La feria muestra la diversidad de la ciudad.' },
  { rule: 'es.phrases.connectors', hit: 'Asimismo, exporta informes. En este sentido, gusta mucho.', miss: 'Asimismo, exporta informes.' },
  { rule: 'es.phrases.tour-guide', hit: 'En este artículo exploraremos cinco formas de ahorrar.', miss: 'Estas son cinco formas de ahorrar.' },
  { rule: 'es.phrases.chatbot-leftover', hit: 'Espero que esto te sea útil.', miss: 'Esto te será útil en el paso 3.' },
  { rule: 'es.phrases.chatbot-leftover', hit: '¡Claro! Aquí tienes el correo revisado.' },
  { rule: 'es.phrases.template-courtesy', hit: 'No dudes en contactarnos si tienes preguntas.', miss: 'Si tienes preguntas, escríbenos.' },
  { rule: 'es.phrases.intensifiers', hit: 'Es increíblemente rápido, extremadamente fiable y verdaderamente barato.', miss: 'Es increíblemente rápido.' },
  { rule: 'es.phrases.poster-moral', hit: 'Abrirá en 2027. El futuro es prometedor.', miss: 'Abrirá en 2027.' },
  // structures
  { rule: 'es.structures.not-only', hit: 'El curso no solo enseña a programar, sino que también fomenta el razonamiento.', miss: 'No solo eso.' },
  { rule: 'es.structures.staged-reveal', hit: 'Cambiamos de proveedor. ¿El resultado? Menos devoluciones.', miss: 'Desde que cambiamos de proveedor, hay menos devoluciones.' },
  { rule: 'es.structures.staged-reveal', hit: '¿Alguna vez te has preguntado por qué se marchita tu planta?' },
  { rule: 'es.structures.ya-sea-que', hit: 'Ya sea que seas estudiante o profesional, esta guía es para ti.', miss: 'Puedes venir ya sea en tren o en autobús.' },
  { rule: 'es.structures.gerund-tail', hit: 'Abrió en 2018, expandiéndose después a cinco países.', miss: 'Abrió en 2018 y después se expandió a cinco países.' },
  { rule: 'es.structures.periphrastic-passive', hit: 'El estudio fue realizado por la universidad y fue publicado por la revista.', miss: 'El estudio fue realizado por la universidad.' },
  { rule: 'es.structures.nominalization', hit: 'Se va a realizar la implementación del sistema.', miss: 'Vamos a implementar el sistema.' },
  { rule: 'es.structures.nominalization', hit: 'Se procederá a revisar los contratos.' },
  { rule: 'es.structures.calques', hit: 'Esta propuesta hace mucho sentido para el equipo.', miss: 'Esta propuesta tiene mucho sentido para el equipo.' },
  { rule: 'es.structures.calques', hit: 'Eventualmente, el equipo realizó que fallaba.' },
  { rule: 'es.structures.prepositional-calques', hit: 'A nivel de ventas, y en base a los datos, mejoramos.', miss: 'Está a nivel del mar.' },
  { rule: 'es.structures.basado-en', hit: 'Somos una startup basada en Bogotá.', miss: 'Una película basada en hechos reales.' },
  { rule: 'es.structures.needless-possessive', hit: 'Levanta tu mano si estás de acuerdo.', miss: 'Levanta la mano si estás de acuerdo.' },
  { rule: 'es.structures.el-mismo', hit: 'Descargue el informe y revise los anexos del mismo.', miss: 'Llegamos el mismo día del mismo mes del año.' },
  { rule: 'es.structures.intro-infinitive', hit: 'Por último, recordar que la inscripción es gratuita.', miss: 'Por último, la inscripción es gratuita.' },
  { rule: 'es.structures.que-galicado', hit: 'Fue en 2019 que fundamos el taller.', miss: 'Fundamos el taller en 2019.' },
  { rule: 'es.structures.triads', hit: 'Rápido, seguro y eficiente. Claro, breve y directo. Ágil, simple y moderno.', miss: 'Rápido, seguro y eficiente.' },
  // rhythm
  { rule: 'es.rhythm.staccato', hit: 'Nuestro plan es distinto. Sin permanencia. Sin letra pequeña.', miss: 'Nuestro plan no tiene permanencia ni letra pequeña.' },
  { rule: 'es.rhythm.staccato', hit: 'Nuestro soporte es así. Cercano. Humano. Eficaz.' },
  // punctuation
  { rule: 'es.punctuation.missing-opening-mark', hit: 'Quieres saber más? Visita la web.', miss: '¿Quieres saber más? Visita la web.' },
  { rule: 'es.punctuation.missing-opening-mark', hit: 'Ya está aquí la versión nueva!', miss: 'Si no funciona, ¿qué hago?' },
  { rule: 'es.punctuation.english-dash', hit: 'El informe—que llegó tarde—tenía errores.', miss: 'El informe —que llegó tarde— tenía errores.' },
  { rule: 'es.punctuation.hyphen-as-dash', hit: 'Solo hay una forma de mejorar - practicar cada día.', miss: 'Es un acuerdo franco-alemán.' },
  { rule: 'es.punctuation.serial-comma', hit: 'Trabajamos con madera, metal, y vidrio.', miss: 'Trabajamos con madera, metal y vidrio.' },
  { rule: 'es.punctuation.capital-after-colon', hit: 'Lo mejor: Es gratis. Mi consejo: Empieza hoy.', miss: 'Lo mejor: es gratis. Mi consejo: empieza hoy.' },
  { rule: 'es.punctuation.capitalised-dates', hit: 'La reunión es el Martes 3 de Junio.', miss: 'La reunión es el martes 3 de junio en la Plaza de Mayo.' },
  { rule: 'es.punctuation.capitalised-dates', hit: 'Atendemos en Inglés y en Español.' },
  { rule: 'es.punctuation.foreign-spacing', hit: 'Atención : el plazo cierra mañana.', miss: 'Atención: el plazo cierra mañana.' },
  { rule: 'es.punctuation.ellipsis', hit: 'Incluye plantillas, informes, etc...', miss: 'Incluye plantillas, informes, etc.' },
  // register
  { rule: 'es.register.tu-usted', hit: 'Puedes cambiar la contraseña. Si tienes dudas, escríbenos. Si lo prefiere, llámenos.', miss: 'Puedes cambiar la contraseña. Si lo prefieres, llámanos.' },
  { rule: 'es.register.vos-tu', hit: 'Si querés probarlo, podés registrarte. ¿Tienes dudas?', miss: 'Si querés probarlo, podés registrarte. ¿Tenés dudas?' },
  { rule: 'es.register.vos-tu', hit: '¿Tienes dudas?', variant: 'es-AR' },
  { rule: 'es.register.vosotros-ustedes', hit: 'Os enviaremos la confirmación y podréis cambiar la fecha; ustedes elegirán.', miss: 'Os enviaremos la confirmación y podréis cambiar la fecha.' },
  { rule: 'es.register.vosotros-ustedes', hit: 'Podréis reservar desde la app.', variant: 'es-MX' },
  { rule: 'es.register.servile', hit: 'Lamentamos profundamente las molestias.', miss: 'Sentimos las molestias.' },
  { rule: 'es.register.hedge-stack', hit: 'Este cambio podría posiblemente mejorar los resultados.', miss: 'Este cambio podría mejorar los resultados.' },
  { rule: 'es.register.template-empathy', hit: 'Entiendo perfectamente tu frustración.', miss: 'Siento lo ocurrido; entiendo que es frustrante.' },
  { rule: 'es.register.bureaucratese', hit: 'Por medio de la presente te informo de que no hay reunión.', miss: 'Te escribo para avisarte de que no hay reunión.' },
  { rule: 'es.register.hype', hit: 'Una experiencia sin precedentes que cambiará tu vida.', miss: 'El robot cambia la forma de cocinar.' },
  { rule: 'es.register.announcement-gush', hit: 'Me complace anunciar que abrimos oficina en Quito.', miss: 'Abrimos oficina en Quito.' },
  // quotes
  { rule: 'es.quotes.systems', hit: 'Lo llamó «un error», luego «un fallo» y después un "malentendido".', miss: 'Me dijo: «Eso no es “urgente”, es para ayer».' },
  { rule: 'es.quotes.systems', hit: 'Lo llamó “un error”.', variant: 'es-ES' },
  { rule: 'es.quotes.punctuation-inside', hit: 'El director lo calificó de “un éxito.”', miss: 'El director lo calificó de “un éxito”.' },
  { rule: 'es.quotes.inner-spaces', hit: 'Lo llamó « un error » sin pensarlo.', miss: 'Lo llamó «un error» sin pensarlo.' },
  { rule: 'es.quotes.same-mark-nesting', hit: 'Escribió: «el lema era «menos es más»».', miss: 'Escribió: «el lema era “menos es más”».' },
  // variants
  { rule: 'es.variants.vocabulary', hit: 'Descarga la app en el celular. Úsala desde el celular o desde el móvil de tu pareja.', miss: 'Descarga la app en el celular y actívala cuando manejes.' },
  { rule: 'es.variants.vocabulary', hit: 'Descarga la app en el celular.', variant: 'es-ES' },
  { rule: 'es.variants.coger', hit: 'Coge el carrito y ve a la caja 3.', miss: 'Toma el carrito y ve a la caja 3.', variant: 'es-MX' },
  { rule: 'es.variants.americas-interface', hit: 'Para entrar, presione el botón verde.', miss: 'Para entrar, pulsa el botón verde.', variant: 'es-ES' },
  { rule: 'es.variants.number-format', hit: 'Tenemos 1,200 clientes y un 3.5 % de bajas.', miss: 'Tenemos 1200 clientes y un 3,5 % de bajas.', variant: 'es-ES' },
  // formatting
  { rule: 'es.formatting.closing-heading', hit: '## Conclusión\n\nEso es todo.', miss: '## Resultados\n\nEso es todo.' },
  { rule: 'es.formatting.guide-heading', hit: '# Huertos urbanos: todo lo que necesitas saber', miss: '# Huertos urbanos en balcones pequeños' },
  { rule: 'es.formatting.hashtag-stack', hit: 'Gracias a todos.\n\n#Liderazgo #Diseño #Mentoría', miss: 'Gracias a todos.\n\n#Mentoría #Diseño' },
];

describe('es rules', () => {
  testRuleCases(L, CASES);
});

describe('es built-in checks', () => {
  test('uniform sentence lengths', () => {
    const t = 'La aplicación permite gestionar tareas de forma sencilla. El panel muestra el progreso del equipo cada día. Las notificaciones avisan de los plazos más próximos. El calendario reúne todas las reuniones de la semana.';
    expect(ids(t, L)).toContain('es.rhythm.uniform-sentences');
    expect(ids('Se rompió. Pasamos la tarde entera del martes averiguando que una opción de configuración había cambiado durante la actualización. Ya está. El arreglo va en la 2.3.1.', L)).not.toContain('es.rhythm.uniform-sentences');
  });
  test('repeated openers', () => {
    expect(ids('Esto ahorra tiempo. Esto reduce errores. Esto gusta a todos. Luego descansamos.', L)).toContain('es.rhythm.repeated-openers');
  });
  test('connector chains', () => {
    expect(ids('Sin embargo, es lento. Además, es caro. Por lo tanto, lo dejamos. Era mayo.', L)).toContain('es.rhythm.connector-chain');
  });
  test('dash habit flags the English dash, not the Spanish raya', () => {
    expect(ids('Funciona—casi siempre. La API — la antigua — es lenta. Arreglos—pronto.', L)).toContain('es.punctuation.dash-habit');
    expect(ids('La herramienta —gratuita y abierta— funciona sin conexión. —Ya voy —dijo Ana—. Luego —ya de noche— cerramos la tienda.', L)).not.toContain('es.punctuation.dash-habit');
  });
  test('exclamations', () => {
    expect(ids('¡Genial! ¡Increíble! ¡Por fin! Listo.', L)).toContain('es.punctuation.exclamations');
  });
  test('bold sprinkled through prose', () => {
    expect(ids('Una herramienta **rápida**, **barata**, **sencilla** y **segura**.', L)).toContain('es.formatting.bold-sprinkle');
  });
  test('bold-label lists', () => {
    expect(ids('- **Planificación:** organiza.\n- **Prioridades:** céntrate.\n- **Descansos:** para.', L)).toContain('es.formatting.bold-lead-list');
  });
  test('emoji bullets', () => {
    expect(ids('- 🚀 Rapidez\n- ✅ Seguridad', L)).toContain('es.formatting.emoji-bullets');
    expect(ids('- Rapidez\n- Seguridad', L)).not.toContain('es.formatting.emoji-bullets');
  });
  test('English title case in headings', () => {
    expect(ids('## Ventajas De Trabajar Con Nosotros', L)).toContain('es.formatting.title-case');
    expect(ids('## Ventajas de trabajar con nosotros', L)).not.toContain('es.formatting.title-case');
    expect(ids('## Novedades de Panadería Olmo', L)).not.toContain('es.formatting.title-case');
  });
});

describe('es variants', () => {
  test('without a variant, only the minority vocabulary is flagged', () => {
    const f = findings('El ordenador nuevo y el ordenador viejo. Y un celular.', L).filter((x) => x.rule === 'es.variants.vocabulary');
    expect(f.map((x) => x.text)).toEqual(['celular']);
  });
  test('a selected variant flags the other side even when it is the majority', () => {
    const f = findings('El ordenador nuevo y el ordenador viejo. Y un celular.', L, 'es-MX').filter((x) => x.rule === 'es.variants.vocabulary');
    expect(f.map((x) => x.text)).toEqual(['ordenador', 'ordenador']);
  });
  test('variant-only rules stay off without that variant', () => {
    expect(ids('Coge el tren de las ocho.', L)).not.toContain('es.variants.coger');
    expect(ids('Coge el tren de las ocho.', L, 'es-ES')).not.toContain('es.variants.coger');
    expect(ids('Coge el tren de las ocho.', L, 'es-AR')).toContain('es.variants.coger');
    expect(ids('Tenemos 1,200 clientes.', L, 'es-MX')).not.toContain('es.variants.number-format');
  });
  test('nested “” inside «» is not a mixed system', () => {
    expect(ids('Dijo: «No es “urgente”». Luego añadió: «Mañana».', L, 'es-ES')).not.toContain('es.quotes.systems');
  });
});
